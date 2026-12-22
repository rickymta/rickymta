// Sinh banner và thẻ dự án (SVG tĩnh) cho README profile.
// Chạy lại sau khi sửa dữ liệu bên dưới:  node scripts/build-assets.mjs
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = (p, s) => {
  const f = join(root, p);
  mkdirSync(dirname(f), { recursive: true });
  writeFileSync(f, s.trim() + "\n");
  console.log("wrote", p);
};

const SANS = "'Segoe UI', Ubuntu, 'Helvetica Neue', Arial, sans-serif";
const MONO = "'JetBrains Mono', 'Cascadia Code', Consolas, 'Courier New', monospace";
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Bộ sinh số giả ngẫu nhiên cố định để banner build lại vẫn y hệt.
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

// ---------------------------------------------------------------- banner
const TERMINAL = [
  ["ssh-studio", "terminal + SFTP + keys"],
  ["git-studio", "visual git client"],
  ["curl-studio", "API & load testing"],
  ["db-studio", "12 database engines"],
  ["mail-studio", "multi-account mail"],
  ["pos-studio", "point of sale, offline-first"],
];
const PILLS = ["C# · .NET", "Rust · Tauri", "TypeScript · React", "DDD · Microservices"];

function banner(theme) {
  const dark = theme === "dark";
  const c = dark
    ? { bg1: "#0b0f14", bg2: "#140d0a", grid: "#ffffff", gridOp: 0.035, text: "#e6edf3", muted: "#9198a1", pill: "#ffffff0d", pillStroke: "#ffffff1f" }
    : { bg1: "#ffffff", bg2: "#fff4ec", grid: "#1f2328", gridOp: 0.05, text: "#1f2328", muted: "#59636e", pill: "#ff6b350f", pillStroke: "#ff6b3540" };

  const embers = Array.from({ length: 22 }, (_, i) => {
    const x = Math.round(40 + rnd() * 1120);
    const r = (1 + rnd() * 2.2).toFixed(1);
    const dur = (6 + rnd() * 7).toFixed(1);
    const delay = (-rnd() * 12).toFixed(1);
    const fill = ["#ff6b35", "#ff9a3c", "#ffd166"][i % 3];
    return `<circle class="ember" cx="${x}" cy="410" r="${r}" fill="${fill}" style="animation-duration:${dur}s;animation-delay:${delay}s"/>`;
  }).join("\n    ");

  let px = 70;
  const pills = PILLS.map((t) => {
    const w = Math.round(t.length * 7.2 + 28);
    const g = `<g transform="translate(${px} 252)"><rect width="${w}" height="34" rx="17" fill="${c.pill}" stroke="${c.pillStroke}"/><text x="${w / 2}" y="22" text-anchor="middle" class="pill">${esc(t)}</text></g>`;
    px += w + 10;
    return g;
  }).join("\n    ");

  const lines = TERMINAL.map(([name, what], i) => {
    const y = 128 + i * 28;
    return `<g class="line" style="animation-delay:${(0.5 + i * 0.35).toFixed(2)}s"><text x="26" y="${y}" class="mono"><tspan fill="#3fb950">✓</tspan> <tspan fill="#ffb37a">${esc(name.padEnd(12, " "))}</tspan><tspan fill="#9198a1">${esc(what)}</tspan></text></g>`;
  }).join("\n      ");
  const cursorDelay = (0.5 + TERMINAL.length * 0.35).toFixed(2);
  const cursorY = 128 + TERMINAL.length * 28;

  return `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="400" viewBox="0 0 1200 400" role="img" aria-label="QuanDH (rickymta): software engineer building .NET backends and Rust + Tauri desktop apps">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c.bg1}"/><stop offset="1" stop-color="${c.bg2}"/></linearGradient>
    <linearGradient id="ember" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ff5f2e"/><stop offset=".55" stop-color="#ff9a3c"/><stop offset="1" stop-color="#ffd166"/></linearGradient>
    <radialGradient id="glow"><stop offset="0" stop-color="#ff6b35" stop-opacity="${dark ? 0.35 : 0.22}"/><stop offset="1" stop-color="#ff6b35" stop-opacity="0"/></radialGradient>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="${c.grid}" stroke-opacity="${c.gridOp}"/></pattern>
    <clipPath id="frame"><rect width="1200" height="400" rx="22"/></clipPath>
  </defs>
  <style>
    .mono { font: 15px ${MONO}; }
    .pill { font: 600 14px ${SANS}; fill: ${c.text}; }
    .ember { animation: rise linear infinite; opacity: 0; }
    @keyframes rise { 0% { transform: translateY(0); opacity: 0 } 15% { opacity: .9 } 100% { transform: translateY(-430px); opacity: 0 } }
    .line { opacity: 0; animation: show .35s ease-out forwards; }
    @keyframes show { from { opacity: 0; transform: translateX(-6px) } to { opacity: 1; transform: none } }
    .cursor { animation: blink 1s steps(1) infinite; }
    @keyframes blink { 50% { opacity: 0 } }
    .sheen { animation: sheen 5s ease-in-out infinite; }
    @keyframes sheen { 0%,100% { opacity: .55 } 50% { opacity: 1 } }
    @media (prefers-reduced-motion: reduce) { .ember { display: none } .line { animation: none; opacity: 1 } .cursor, .sheen { animation: none } }
  </style>
  <g clip-path="url(#frame)">
    <rect width="1200" height="400" fill="url(#bg)"/>
    <rect width="1200" height="400" fill="url(#grid)"/>
    <circle cx="1020" cy="40" r="360" fill="url(#glow)"/>
    <circle cx="120" cy="420" r="260" fill="url(#glow)"/>
    ${embers}
  </g>
  <rect x=".5" y=".5" width="1199" height="399" rx="21.5" fill="none" stroke="${dark ? "#ffffff14" : "#1f232814"}"/>

  <text x="70" y="96" class="mono" fill="${c.muted}"><tspan fill="#ff6b35">~/rickymta</tspan> ❯ whoami</text>
  <text x="66" y="178" font-family="${SANS}" font-size="76" font-weight="800" fill="url(#ember)" letter-spacing="-1.5">QuanDH</text>
  <text x="70" y="224" font-family="${SANS}" font-size="23" fill="${c.text}">Software engineer · .NET backends &amp; Rust desktop apps</text>
    ${pills}
  <rect class="sheen" x="70" y="318" width="64" height="3" rx="1.5" fill="url(#ember)"/>
  <text x="70" y="350" class="mono" fill="${c.muted}">building the *-studio suite, one Tauri app at a time</text>

  <g transform="translate(700 50)">
    <rect width="440" height="300" rx="14" fill="#0d1117" stroke="#30363d"/>
    <path d="M0 14a14 14 0 0 1 14-14h412a14 14 0 0 1 14 14v26H0z" fill="#161b22"/>
    <circle cx="22" cy="20" r="5.5" fill="#ff5f57"/><circle cx="40" cy="20" r="5.5" fill="#febc2e"/><circle cx="58" cy="20" r="5.5" fill="#28c840"/>
    <text x="220" y="25" text-anchor="middle" font-family="${MONO}" font-size="12" fill="#6e7681">rickymta@studio: ~</text>
    <text x="26" y="84" class="mono" fill="#e6edf3"><tspan fill="#ff6b35">❯</tspan> studio --list</text>
      ${lines}
    <g class="line" style="animation-delay:${cursorDelay}s"><text x="26" y="${cursorY + 10}" class="mono" fill="#e6edf3"><tspan fill="#ff6b35">❯</tspan></text><rect class="cursor" x="44" y="${cursorY - 3}" width="9" height="17" fill="#ffb37a"/></g>
  </g>
</svg>`;
}

// ---------------------------------------------------------------- thẻ dự án
const ICONS = {
  terminal: `<path d="M5 8l5 4-5 4M12 17h7" />`,
  git: `<circle cx="7" cy="6" r="2"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="9" r="2"/><path d="M7 8v8M17 11c0 3-4 3-8.5 5"/>`,
  bolt: `<path d="M13 3L5 14h6l-1 7 8-11h-6z"/>`,
  db: `<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"/>`,
  mail: `<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3.5 7l8.5 6 8.5-6"/>`,
  receipt: `<path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6M9 16h3"/>`,
  cursor: `<path d="M6 4l12 6-5 1.6L11 17z"/><path d="M15 15l4 4"/>`,
  deck: `<rect x="4" y="9" width="16" height="11" rx="2"/><path d="M6 6h12M8 3h8"/>`,
};

export const PROJECTS = [
  { repo: "ssh-studio", title: "SSH Studio", icon: "terminal", accent: ["#2dd4bf", "#0e7490"], desc: "SSH terminals, SFTP files and SSH keys for all your servers, in one fast workspace.", stack: ["Rust", "Tauri 2", "React", "MIT"] },
  { repo: "git-studio", title: "GitStudio", icon: "git", accent: ["#ff7a3d", "#c2410c"], desc: "A fast, visual Git client: history graph, line-by-line staging, conflict resolution and PR review.", stack: ["Rust", "Tauri 2", "TypeScript", "MIT"] },
  { repo: "curl-studio", title: "CurlStudio", icon: "bolt", accent: ["#facc15", "#ca8a04"], desc: "API client in the spirit of Postman, plus a load-testing studio borrowing from JMeter and k6.", stack: ["Rust", "Tauri 2", "React 19", "MIT"] },
  { repo: "dbstudio", title: "DBStudio", icon: "db", accent: ["#60a5fa", "#1d4ed8"], desc: "One desktop tool for PostgreSQL, MySQL, SQL Server, Oracle, MongoDB, Redis, ClickHouse and more.", stack: ["Rust", "Tauri 2", "React", "12 engines"] },
  { repo: "mail-studio", title: "MailStudio", icon: "mail", accent: ["#f472b6", "#be185d"], desc: "Desktop mail for many accounts and providers: Gmail, Outlook, iCloud and any IMAP/SMTP server.", stack: ["Rust", "Tauri 2", "TypeScript"] },
  { repo: "pos-studio", title: "POS Studio", icon: "receipt", accent: ["#4ade80", "#15803d"], desc: "Point-of-sale app for grocery stores, with a local API and failover between shop machines.", stack: ["Rust", "Tauri 2", "Offline-first"] },
  { repo: "auto-click-studio", title: "AutoClick Studio", icon: "cursor", accent: ["#a78bfa", "#6d28d9"], desc: "Auto clicker for Windows that can click inside a background window without moving your mouse.", stack: ["Rust", "Tauri 2", "Windows"] },
  { repo: "deck-studio", title: "Deck Studio", icon: "deck", accent: ["#fb923c", "#9a3412"], desc: "The newest member of the suite. Work in progress, follow the repo to see where it goes.", stack: ["Rust", "WIP"] },
];

function wrap(text, max) {
  const lines = [""];
  for (const w of text.split(" ")) {
    const cur = lines[lines.length - 1];
    if ((cur + " " + w).trim().length > max) lines.push(w);
    else lines[lines.length - 1] = (cur + " " + w).trim();
  }
  return lines;
}

function card(p) {
  const [a1, a2] = p.accent;
  const desc = wrap(p.desc, 54).slice(0, 2)
    .map((l, i) => `<text x="120" y="${88 + i * 22}" font-family="${SANS}" font-size="15" fill="#9198a1">${esc(l)}</text>`).join("\n  ");
  let x = 120;
  const chips = p.stack.map((s) => {
    const w = Math.round(s.length * 7.4 + 22);
    const g = `<g transform="translate(${x} 128)"><rect width="${w}" height="24" rx="12" fill="${a1}1a" stroke="${a1}55"/><text x="${w / 2}" y="16.5" text-anchor="middle" font-family="${SANS}" font-size="12" font-weight="600" fill="${a1}">${esc(s)}</text></g>`;
    x += w + 8;
    return g;
  }).join("\n  ");
  return `
<svg xmlns="http://www.w3.org/2000/svg" width="600" height="176" viewBox="0 0 600 176" role="img" aria-label="${esc(p.title)}: ${esc(p.desc)}">
  <defs>
    <linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a1}"/><stop offset="1" stop-color="${a2}"/></linearGradient>
    <radialGradient id="g" cx="0" cy="0" r="1"><stop offset="0" stop-color="${a1}" stop-opacity=".16"/><stop offset="1" stop-color="${a1}" stop-opacity="0"/></radialGradient>
  </defs>
  <rect x=".5" y=".5" width="599" height="175" rx="16" fill="#0d1117" stroke="#30363d"/>
  <rect x="1" y="1" width="598" height="174" rx="15.5" fill="url(#g)"/>
  <rect x="28" y="30" width="68" height="68" rx="18" fill="url(#a)"/>
  <g transform="translate(38 40) scale(2)" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${ICONS[p.icon]}</g>
  <text x="120" y="58" font-family="${SANS}" font-size="24" font-weight="700" fill="#e6edf3">${esc(p.title)}</text>
  <text x="572" y="56" text-anchor="end" font-family="${MONO}" font-size="12" fill="#6e7681">rickymta/${esc(p.repo)} ↗</text>
  ${desc}
  ${chips}
</svg>`;
}

// Chỉ ghi file khi chạy trực tiếp, không ghi khi script khác import PROJECTS.
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  out("assets/banner-dark.svg", banner("dark"));
  seed = 7;
  out("assets/banner-light.svg", banner("light"));
  for (const p of PROJECTS) out(`assets/cards/${p.repo}.svg`, card(p));
}
