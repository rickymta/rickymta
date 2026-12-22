// Sinh thẻ "GitHub pulse" (SVG) từ GraphQL API — chạy trong GitHub Actions mỗi ngày.
//   GITHUB_TOKEN=... node scripts/build-stats.mjs rickymta dist/stats.svg
//   node scripts/build-stats.mjs rickymta dist/stats.svg --sample   (dữ liệu giả để xem bố cục)
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const [login = "rickymta", outFile = "dist/stats.svg"] = process.argv.slice(2).filter((a) => !a.startsWith("--"));
const SAMPLE = process.argv.includes("--sample");

// Ngôn ngữ "phụ" (đánh dấu, cấu hình, script build) — bỏ khỏi thống kê để tỉ lệ phản ánh code thật.
const IGNORED = new Set(["HTML", "CSS", "SCSS", "Less", "Dockerfile", "Shell", "PowerShell", "Batchfile", "Makefile", "Procfile", "Smarty"]);
const TOP_LANGS = 7;

const SANS = "'Segoe UI', Ubuntu, 'Helvetica Neue', Arial, sans-serif";
const MONO = "'JetBrains Mono', 'Cascadia Code', Consolas, monospace";
const INK = { strong: "#e6edf3", body: "#c9d1d9", muted: "#9198a1", faint: "#6e7681" };
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const fmt = (n) => n.toLocaleString("en-US");

const QUERY = `query($login: String!) {
  user(login: $login) {
    repositories(first: 100, ownerAffiliations: OWNER, isFork: false, privacy: PUBLIC) {
      totalCount
      nodes { stargazerCount languages(first: 10, orderBy: {field: SIZE, direction: DESC}) { edges { size node { name color } } } }
    }
    contributionsCollection { contributionCalendar { totalContributions weeks { contributionDays { date weekday contributionCount } } } }
  }
}`;

async function load() {
  if (SAMPLE) return sample();
  const token = process.env.GITHUB_TOKEN;
  if (!token) throw new Error("Thiếu GITHUB_TOKEN (hoặc chạy với --sample).");
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { authorization: `bearer ${token}`, "content-type": "application/json", "user-agent": "profile-stats" },
    body: JSON.stringify({ query: QUERY, variables: { login } }),
  });
  const json = await res.json();
  if (!res.ok || json.errors) throw new Error(`GraphQL lỗi: ${res.status} ${JSON.stringify(json.errors ?? json)}`);
  return json.data.user;
}

// Dữ liệu giả, chỉ để xem bố cục cục bộ; thẻ sinh ra ghi rõ "SAMPLE DATA".
function sample() {
  let s = 3;
  const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const weeks = [];
  const start = new Date(Date.UTC(2025, 11, 21));
  for (let w = 0; w < 53; w++) {
    const days = [];
    for (let d = 0; d < 7; d++) {
      const date = new Date(start.getTime() + (w * 7 + d) * 864e5);
      days.push({ date: date.toISOString().slice(0, 10), weekday: d, contributionCount: r() < 0.25 ? 0 : Math.round(r() * (d === 0 || d === 6 ? 6 : 14)) });
    }
    weeks.push({ contributionDays: days });
  }
  const lang = (name, color, size) => ({ size, node: { name, color } });
  return {
    repositories: {
      totalCount: 56,
      nodes: [
        { stargazerCount: 1, languages: { edges: [lang("C#", "#178600", 900000), lang("TypeScript", "#3178c6", 200000)] } },
        { stargazerCount: 1, languages: { edges: [lang("Rust", "#dea584", 1100000), lang("TypeScript", "#3178c6", 700000), lang("HTML", "#e34c26", 90000)] } },
        { stargazerCount: 0, languages: { edges: [lang("Python", "#3572A5", 160000), lang("Go", "#00ADD8", 40000), lang("JavaScript", "#f1e05a", 120000), lang("PHP", "#4F5D95", 60000)] } },
      ],
    },
    contributionsCollection: { contributionCalendar: { totalContributions: 0, weeks } },
  };
}

function summarize(user) {
  const repos = user.repositories.nodes;
  const stars = repos.reduce((a, r) => a + r.stargazerCount, 0);

  const bytes = new Map();
  for (const r of repos)
    for (const { size, node } of r.languages.edges) {
      if (IGNORED.has(node.name)) continue;
      const cur = bytes.get(node.name) ?? { size: 0, color: node.color ?? "#8b949e" };
      cur.size += size;
      bytes.set(node.name, cur);
    }
  const total = [...bytes.values()].reduce((a, b) => a + b.size, 0) || 1;
  const sorted = [...bytes.entries()].sort((a, b) => b[1].size - a[1].size);
  const langs = sorted.slice(0, TOP_LANGS).map(([name, v]) => ({ name, color: v.color, pct: (v.size / total) * 100 }));
  const otherPct = sorted.slice(TOP_LANGS).reduce((a, [, v]) => a + v.size, 0) / total * 100;
  if (otherPct >= 0.1) langs.push({ name: "Other", color: "#6e7681", pct: otherPct });

  const days = user.contributionsCollection.contributionCalendar.weeks.flatMap((w) => w.contributionDays)
    .sort((a, b) => a.date.localeCompare(b.date));
  const totalContrib = days.reduce((a, d) => a + d.contributionCount, 0);

  let longest = 0, run = 0;
  for (const d of days) { run = d.contributionCount > 0 ? run + 1 : 0; longest = Math.max(longest, run); }
  // Chuỗi hiện tại: hôm nay chưa có đóng góp thì vẫn tính từ hôm qua (ngày chưa kết thúc).
  let i = days.length - 1;
  if (i >= 0 && days[i].contributionCount === 0) i--;
  let current = 0;
  for (; i >= 0 && days[i].contributionCount > 0; i--) current++;

  const weekday = Array(7).fill(0);
  for (const d of days) weekday[d.weekday] += d.contributionCount;

  return { stars, repoCount: user.repositories.totalCount, langs, totalContrib, longest, current, weekday };
}

function render(s) {
  const W = 1200, H = 344, PAD = 32;
  const today = new Date().toISOString().slice(0, 10);
  const parts = [];

  // Tiêu đề
  parts.push(`<text x="${PAD}" y="46" font-family="${SANS}" font-size="20" font-weight="700" fill="${INK.strong}">GitHub pulse</text>`);
  parts.push(`<text x="${W - PAD}" y="46" text-anchor="end" font-family="${MONO}" font-size="12" fill="${INK.faint}">${SAMPLE ? "SAMPLE DATA · " : ""}last 12 months · updated ${today}</text>`);

  // Ô số liệu
  const tiles = [
    [fmt(s.totalContrib), "contributions"],
    [`${s.current}d`, "current streak"],
    [`${s.longest}d`, "longest streak"],
    [fmt(s.stars), "stars earned"],
    [fmt(s.repoCount), "public repos"],
  ];
  const tw = (W - PAD * 2 - 12 * (tiles.length - 1)) / tiles.length;
  tiles.forEach(([v, label], k) => {
    const x = PAD + k * (tw + 12);
    parts.push(`<g transform="translate(${x.toFixed(1)} 68)"><rect width="${tw.toFixed(1)}" height="96" rx="12" fill="#161b22" stroke="#21262d"/><rect x="18" y="18" width="22" height="3" rx="1.5" fill="url(#ember)"/><text x="18" y="60" font-family="${SANS}" font-size="32" font-weight="700" fill="${INK.strong}">${esc(v)}</text><text x="18" y="82" font-family="${SANS}" font-size="13" fill="${INK.muted}">${esc(label)}</text></g>`);
  });

  // Ngôn ngữ: một thanh xếp chồng, khe 2px giữa các đoạn, chú thích có tên + phần trăm.
  const LX = PAD, LW = 640, LY = 214;
  parts.push(`<text x="${LX}" y="200" font-family="${SANS}" font-size="14" font-weight="600" fill="${INK.body}">Top languages <tspan fill="${INK.faint}" font-weight="400">· by code size in public repos</tspan></text>`);
  const gaps = Math.max(0, s.langs.length - 1) * 2;
  let x = LX;
  const segs = s.langs.map((l) => {
    const w = Math.max(2, (l.pct / 100) * (LW - gaps));
    const r = `<rect x="${x.toFixed(1)}" y="${LY}" width="${w.toFixed(1)}" height="12" fill="${l.color}"><title>${esc(l.name)} ${l.pct.toFixed(1)}%</title></rect>`;
    x += w + 2;
    return r;
  }).join("");
  parts.push(`<clipPath id="bar"><rect x="${LX}" y="${LY}" width="${LW}" height="12" rx="6"/></clipPath><g clip-path="url(#bar)">${segs}</g>`);
  s.langs.forEach((l, k) => {
    const col = k % 4, row = Math.floor(k / 4);
    const gx = LX + col * 162, gy = 256 + row * 30;
    parts.push(`<circle cx="${gx + 6}" cy="${gy - 4}" r="5" fill="${l.color}"/><text x="${gx + 18}" y="${gy}" font-family="${SANS}" font-size="13" fill="${INK.body}">${esc(l.name)} <tspan fill="${INK.faint}">${l.pct.toFixed(1)}%</tspan></text>`);
  });

  // Theo thứ trong tuần: một chuỗi, một màu, chỉ ghi số trên cột cao nhất.
  const BX = 736, BW = W - PAD - BX, base = 306, maxH = 70;
  const names = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const order = [1, 2, 3, 4, 5, 6, 0];
  const max = Math.max(1, ...s.weekday);
  const peak = s.weekday.indexOf(Math.max(...s.weekday));
  parts.push(`<text x="${BX}" y="200" font-family="${SANS}" font-size="14" font-weight="600" fill="${INK.body}">By weekday <tspan fill="${INK.faint}" font-weight="400">· busiest: ${names[peak]}</tspan></text>`);
  parts.push(`<line x1="${BX}" y1="${base + 0.5}" x2="${BX + BW}" y2="${base + 0.5}" stroke="#30363d"/>`);
  const slot = BW / 7, bw = Math.min(36, slot - 14);
  order.forEach((d, k) => {
    const h = Math.max(2, (s.weekday[d] / max) * maxH);
    const bx = BX + k * slot + (slot - bw) / 2;
    const fill = d === peak ? "#ff7a3d" : "#ff7a3d99";
    // Cột bo 4px ở đầu dữ liệu, đáy vuông trên đường nền.
    parts.push(`<path d="M${bx.toFixed(1)} ${base}v${-(h - 4).toFixed(1)}a4 4 0 0 1 4 -4h${(bw - 8).toFixed(1)}a4 4 0 0 1 4 4v${(h - 4).toFixed(1)}z" fill="${fill}"><title>${names[d]}: ${fmt(s.weekday[d])}</title></path>`);
    parts.push(`<text x="${(bx + bw / 2).toFixed(1)}" y="${base + 20}" text-anchor="middle" font-family="${SANS}" font-size="12" fill="${d === peak ? INK.body : INK.faint}">${names[d]}</text>`);
    if (d === peak) parts.push(`<text x="${(bx + bw / 2).toFixed(1)}" y="${(base - h - 8).toFixed(1)}" text-anchor="middle" font-family="${SANS}" font-size="12" font-weight="600" fill="${INK.body}">${fmt(s.weekday[d])}</text>`);
  });

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="GitHub stats for ${esc(login)}: ${fmt(s.totalContrib)} contributions in the last 12 months, current streak ${s.current} days, longest ${s.longest} days, ${fmt(s.stars)} stars, ${fmt(s.repoCount)} public repos. Top languages: ${s.langs.map((l) => `${l.name} ${l.pct.toFixed(0)}%`).join(", ")}.">
  <defs><linearGradient id="ember" x1="0" x2="1"><stop offset="0" stop-color="#ff5f2e"/><stop offset="1" stop-color="#ffd166"/></linearGradient></defs>
  <rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="16" fill="#0d1117" stroke="#30363d"/>
  ${parts.join("\n  ")}
</svg>
`;
}

const data = summarize(await load());
mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, render(data));
console.log(`wrote ${outFile}`, JSON.stringify({ ...data, weekday: data.weekday.join(",") }));
