<!--
  Ghi chú bảo trì (không hiển thị trên profile):
  - Banner + thẻ dự án là SVG tĩnh trong assets/, sinh từ scripts/build-assets.mjs.
    Sửa dữ liệu trong script rồi chạy: node scripts/build-assets.mjs
  - Thẻ "GitHub pulse" và con rắn contribution do workflow .github/workflows/profile-assets.yml
    sinh mỗi ngày và đẩy lên branch `output`. Lần đầu: vào tab Actions > Profile assets > Run workflow.
-->

<a href="https://github.com/rickymta">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="assets/banner-light.svg">
    <img alt="QuanDH: software engineer building .NET backends and Rust + Tauri desktop apps" src="assets/banner-dark.svg" width="100%">
  </picture>
</a>

<p align="center">
  <img alt="Profile views" src="https://komarev.com/ghpvc/?username=rickymta&color=ff7a3d&style=flat-square&label=profile%20views">
  <a href="https://github.com/rickymta?tab=repositories"><img alt="Stars" src="https://img.shields.io/github/stars/rickymta?affiliations=OWNER&style=flat-square&color=ff9a3c&labelColor=555&logo=github&logoColor=white"></a>
  <a href="https://github.com/rickymta?tab=followers"><img alt="Followers" src="https://img.shields.io/github/followers/rickymta?style=flat-square&color=ffd166&labelColor=555&logo=github&logoColor=white"></a>
</p>

### Xin chào 👋 I'm Quan, a software engineer from Vietnam 🇻🇳

By day I build **.NET backends**: services with clean boundaries, DDD, EF Core and a lot of SQL.
By night I build **desktop apps in Rust + Tauri**, small and fast tools I want to use every day,
which slowly turned into a whole family of `*-studio` apps.

```csharp
public sealed record Engineer
{
    public string   Handle   => "rickymta";
    public string[] Day      => ["C#", ".NET", "EF Core", "SQL Server", "PostgreSQL", "Docker"];
    public string[] Night    => ["Rust", "Tauri 2", "React", "TypeScript"];
    public string[] Enjoys   => ["Domain-Driven Design", "microservices", "fast native tools"];
    public string   Learning => "中文 (HSK), so I built an app for it";
    public string   Motto    => "If I use it every day, I'd rather build it myself.";
}
```

## 🧰 The `*-studio` suite

Desktop apps for Windows, macOS and Linux. Rust core, Tauri 2 shell, React + TypeScript UI.

<p align="center">
  <a href="https://github.com/rickymta/ssh-studio"><img src="assets/cards/ssh-studio.svg" width="48%" alt="SSH Studio: SSH terminals, SFTP files and SSH keys in one workspace"></a>
  <a href="https://github.com/rickymta/git-studio"><img src="assets/cards/git-studio.svg" width="48%" alt="GitStudio: a fast, visual Git client"></a>
  <a href="https://github.com/rickymta/curl-studio"><img src="assets/cards/curl-studio.svg" width="48%" alt="CurlStudio: API client and load-testing studio"></a>
  <a href="https://github.com/rickymta/dbstudio"><img src="assets/cards/dbstudio.svg" width="48%" alt="DBStudio: one desktop tool for many databases"></a>
  <a href="https://github.com/rickymta/mail-studio"><img src="assets/cards/mail-studio.svg" width="48%" alt="MailStudio: desktop mail for many accounts"></a>
  <a href="https://github.com/rickymta/pos-studio"><img src="assets/cards/pos-studio.svg" width="48%" alt="POS Studio: point of sale for grocery stores"></a>
  <a href="https://github.com/rickymta/auto-click-studio"><img src="assets/cards/auto-click-studio.svg" width="48%" alt="AutoClick Studio: background auto clicker for Windows"></a>
  <a href="https://github.com/rickymta/deck-studio"><img src="assets/cards/deck-studio.svg" width="48%" alt="Deck Studio: work in progress"></a>
</p>

## 🏗️ Backend & platform work

| Project | What it is | Stack |
|---|---|---|
| [volcanion-auth-ddd](https://github.com/rickymta/volcanion-auth-ddd) | Authentication service designed with Domain-Driven Design | C# · .NET |
| [volcanion-identity](https://github.com/rickymta/volcanion-identity) · [volcanion-core](https://github.com/rickymta/volcanion-core) | Identity service and the shared core library behind the Volcanion services | C# · .NET |
| [volcanion-chatbot-kafka](https://github.com/rickymta/volcanion-chatbot-kafka) | Chatbot backend with messaging over Kafka | C# · Kafka |
| [volcanion-smart-otp](https://github.com/rickymta/volcanion-smart-otp) · [app](https://github.com/rickymta/volcanion-smart-otp-app) | Smart OTP server and its companion app | C# · TypeScript |
| [volcanion.hrm-backend](https://github.com/rickymta/volcanion.hrm-backend) | HR management backend | C# · .NET |
| [ledger-service](https://github.com/rickymta/ledger-service) | Ledger service | C# · .NET |
| [gaea-ekyc-v2](https://github.com/rickymta/gaea-ekyc-v2) · [volcanion-face-identified](https://github.com/rickymta/volcanion-face-identified) | eKYC identity verification and face recognition | Python |
| [chthon-shortlink](https://github.com/rickymta/chthon-shortlink) | URL shortener | Go |

## 🎲 Side quests

- ♟️ [monarch-chess](https://github.com/rickymta/monarch-chess) and [billionare-chess](https://github.com/rickymta/billionare-chess) ([client](https://github.com/rickymta/billionare-chess-client)): chess games, in TypeScript and C#.
- 🀄 [chinese-study](https://github.com/rickymta/chinese-study): vocabulary, grammar and HSK lessons with spaced repetition.
- 💬 [zalo-chat-assistant](https://github.com/rickymta/zalo-chat-assistant): a Zalo chat assistant powered by Claude, as an Electron app.

## ⚡ Tech stack

<p align="center">
  <img src="https://skillicons.dev/icons?i=cs,dotnet,rust,tauri,ts,react,nextjs,angular,py,go,postgres,mysql,mongodb,redis,kafka,docker,linux,git&perline=9" alt="C#, .NET, Rust, Tauri, TypeScript, React, Next.js, Angular, Python, Go, PostgreSQL, MySQL, MongoDB, Redis, Kafka, Docker, Linux, Git">
</p>

## 📈 Activity

<p align="center">
  <img src="https://raw.githubusercontent.com/rickymta/rickymta/output/stats.svg" width="100%" alt="GitHub stats for rickymta: contributions, streaks, stars, repositories, top languages and activity by weekday">
</p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/rickymta/rickymta/output/snake-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/rickymta/rickymta/output/snake-light.svg">
  <img alt="A snake eating the contribution graph" src="https://raw.githubusercontent.com/rickymta/rickymta/output/snake-dark.svg" width="100%">
</picture>

<!--
## 📫 Connect

Bỏ comment và điền link của bạn:
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/<your-id>)
[![Email](https://img.shields.io/badge/Email-ff7a3d?style=for-the-badge&logo=gmail&logoColor=white)](mailto:<your-email>)
-->

<p align="center"><sub>Banner, cards and stats are generated by scripts in this repo · refreshed daily by GitHub Actions</sub></p>
