> **🌐 Canonical repository is on GitHub** — [`codecloud-dev/moxsh-suite`](https://mox-site.pages.dev/go?r=moxsh-suite) is the single source of truth: please file all issues and pull requests there. The [Gitee mirror](https://gitee.com/codecloud-dev/moxsh-suite) is a read-only copy synced every 2 hours on a schedule (manual trigger also supported), no longer on every push.

<p align="center"><img src="assets/logo.svg" width="128" alt="MoX"/></p>


# moxsh · monorepo

<p align="center">
  <a href="https://github.com/codecloud-dev/moxsh-suite"><img src="https://img.shields.io/badge/MoX_Series-%E8%B5%84%E4%BA%A7%E6%80%BB%E5%85%A5%E5%8F%A3-8a7bff?style=for-the-badge&logo=github&logoColor=white" alt="MoX Series: 资产总入口"></a>
  <a href="https://github.com/codecloud-dev/moxsh-suite/blob/master/README.md"><img src="https://img.shields.io/badge/monorepo-%E5%AD%90%E6%A8%A1%E5%9D%97-14181A?style=for-the-badge&logo=git&logoColor=F05032" alt="monorepo: 子模块"></a>
  <a href="https://github.com/codecloud-dev/moxsh-suite/blob/master/README.md"><img src="https://img.shields.io/badge/docs-%E8%AE%BE%E8%AE%A1_%2F_%E8%A7%84%E8%8C%83-14181A?style=for-the-badge&logo=gitbook&logoColor=2088FF" alt="docs: 设计 / 规范"></a>
  <a href="https://github.com/codecloud-dev/moxsh-suite/blob/master/CHANGELOG.md"><img src="https://img.shields.io/badge/version-1.0.1.0001-14181A?style=for-the-badge&logo=github&logoColor=37d5d3" alt="version: 1.0.1.0001"></a>
  <a href="https://github.com/codecloud-dev/moxsh-suite/blob/master/README.md"><img src="https://img.shields.io/badge/docs-%E4%B8%AD_%2F_EN-14181A?style=for-the-badge&logo=gitbook&logoColor=ff7ac3" alt="docs: 中 / EN"></a>
</p>

<p align="center">
  <a href="https://github.com/codecloud-dev/moxsh-suite/actions/workflows/check-pins.yml"><img src="https://img.shields.io/github/actions/workflow/status/codecloud-dev/moxsh-suite/check-pins.yml?branch=master&style=flat-square&label=CI" alt="CI"></a>
  <a href="https://github.com/codecloud-dev/moxsh-suite/blob/master/LICENSE"><img src="https://img.shields.io/github/license/codecloud-dev/moxsh-suite?style=flat-square&color=37d5d3" alt="License"></a>
  <a href="https://github.com/codecloud-dev/moxsh-suite/stargazers"><img src="https://img.shields.io/github/stars/codecloud-dev/moxsh-suite?style=flat-square&color=ff7ac3" alt="Stars"></a>
  <a href="https://github.com/codecloud-dev/moxsh-suite/commits/master"><img src="https://img.shields.io/github/last-commit/codecloud-dev/moxsh-suite?style=flat-square&color=8a7bff" alt="Last commit"></a>
  <a href="https://github.com/codecloud-dev/moxsh-suite"><img src="https://img.shields.io/badge/submodules-app_%2F_site-ff7ac3?style=flat-square" alt="submodules: app / site"></a>
  <a href="https://github.com/codecloud-dev/moxsh-suite/pulls"><img src="https://img.shields.io/badge/PRs-welcome-8a7bff?style=flat-square&logo=github&logoColor=white" alt="PRs welcome"></a>
</p>

<p align="center"><a href="README.md">中文</a> · <b>English</b></p>

> **moxsh** —— a mobile Linux terminal that is fully independent from Termux, fully Termux-compatible, faster, and **all-glass UI across the whole App**.

This repo is the **asset hub** of the moxsh family: it gathers the scattered real-device source, website, design prototypes, docs and specs in one place, clearly organized into five blocks.

<p align="center"><img src="assets/demo.svg" width="760" alt="moxsh-suite animation: terminal / plugin / core / website modules float around the central mox logo"></p>

<p align="center"><b>⭐ If moxsh is useful to you, please give it a <a href="https://mox-site.pages.dev/go?r=moxsh-suite">Star</a> — it helps more developers discover this mobile Linux terminal!</b></p>



## 🐛 Welcome to roast me

> This is an early-stage project — **bugs exist, and probably plenty of them.** I'm not pretending it's perfect.
> Every pitfall you hit and every gripe you have is a chance to help make it better.

- 💥 Crashed / black screen / won't run? → [File a bug report](https://mox-site.pages.dev/go?r=moxsh-suite&p=issues)
- 💡 Want a feature? → [Open a feature request](https://mox-site.pages.dev/go?r=moxsh-suite&p=issues)
- 🗯️ Just want to rant or nitpick? → Issues are welcome too, label it whatever 😄

I read every issue and fix what I can, fast. Let's grow this from "runs" to "delightful" 💪

<p align="center">💛 Found it useful? <a href="https://afdian.com/a/cloudharbor">Buy the author a coffee on AfDian</a> — CN payments (WeChat / Alipay) supported, the biggest encouragement for an indie dev.</p>

<p align="center"><img src="assets/afdian-qr.jpg" width="200" alt="Afdian sponsorship QR code"></p>

<details>
<summary>📑 Contents</summary>

- [🗃️ Repo topology](#repo-topology)
- [🔗 Pinned submodule versions](#pinned-submodule-versions)
- [📑 Directory navigation](#directory-navigation)
- [🚀 Quick start](#quick-start)
- [🌐 Try it online](#try-it-online)
- [📊 Key assets at a glance](#key-assets-at-a-glance)
- [🔹 Build & contribute](#build--contribute)
- [📜 License](#license)

</details>

## 🗃️ Repo topology

```text
moxsh-suite  (this repo / monorepo, default branch master)
├── app/    → git submodule → codecloud-dev/moxsh-terminal   (Android real-device source)
├── site/   → git submodule → codecloud-dev/mox-site          (website + online experience)
├── design/ (real files)  UI prototype HTML + automated regression tests
├── docs/   (real files)  design / study notes, acceptance reports
└── spec/   (real files)  plugin manifest JSON spec (Schema + multiple examples)
```

`app` (`codecloud-dev/moxsh-terminal`) is **public**; `site` (`codecloud-dev/mox-site`) is **private**.
Both use `main` as their default branch (this monorepo itself uses `master`).

> `site` is a private submodule and cannot be fetched by anonymous visitors or CI;
> it is a maintainer-local pointer. The quick start below initializes only the public
> `app` submodule, so it will not fail on `site`.

## 🔗 Pinned submodule versions

<!-- SUBMODULE_PINS:BEGIN 由 scripts/sync-submodule-pins.mjs 自动生成，请勿手改 -->
| Submodule | Repo | Pinned commit (real gitlink) |
| --- | --- | --- |
| `app` | `codecloud-dev/moxsh-terminal` | `27c74da`（[view commit](https://github.com/codecloud-dev/moxsh-terminal/tree/27c74dafe53148f7ab173ef3e79b207e301052f7)） |
| `site` | `codecloud-dev/mox-site` | `fc9a35e`（[view commit](https://github.com/codecloud-dev/mox-site/tree/fc9a35eed1cf2918ba45a4d5d1154c69ee8a05ac)） |

> Generated by `scripts/sync-submodule-pins.mjs` from `git ls-tree HEAD`; CI (`check-pins.yml`)
> enforces this on every push / PR. Manual edits fail CI. After bumping a submodule, re-run
> `node scripts/sync-submodule-pins.mjs` (both READMEs are updated together).
<!-- SUBMODULE_PINS:END -->

> **2026-11-11 correction**: the hand-written pins `709cd64` / `bcdc62b` were stale — the real
> gitlinks had moved to `6daa15f` / `918b51f`. Both READMEs are now generated from
> `git ls-tree HEAD` by `scripts/sync-submodule-pins.mjs` and enforced by `check-pins.yml`
> on every push / PR. Manual edits fail CI.

After bumping a submodule, re-run `node scripts/sync-submodule-pins.mjs` (updates both READMEs).

If the new commit changes `versionName`, **also update `moxsh-terminal`'s version in
`compat-matrix.json`**: `check-compat-matrix.mjs` compares it with the real
`app/moxsh/app/build.gradle.kts` at the pinned commit and fails the PR on mismatch.
CI first checks out the public `app` submodule with `git submodule update --init --depth 1 app`;
the private `site` submodule is never checked out.
This repo ships no binary; under the new version rule it is marked `1.0.1.0001` (tag `v1.0.1.0001`) for this docs/CI contract upgrade. Four-segment versions live in tags / Releases / CHANGELOG; npm semver rejects four segments and this repo has no top-level `package.json`. The matrix currently carries the `2026-12-18` and `2026-12-20` lines; last verified `2026-12-20`. The newest batch, `2026-12-20 full-suite four-segment version extension`, registers target versions for 11 repos. `mox-llm-studio` is a fully self-developed, embedded, zero-third-party-dependency inference engine (not a small model) and is included as a major-change repo (`.0100`); the only excluded repo is the uncloned small-model repo `molecule-lm`.

## 📑 Directory navigation

| Path | Content |
|---|---|
| `app/moxsh/ui/` | Self-built Canvas terminal renderer, liquid-glass component library (`Glass.kt` / `MoxshTokens.kt` / `MoxshComponents.kt`) |
| `app/moxsh/plugins/plugin-distro/` | Graphical container-management quartet (distro manager / package manager / resource monitor / onboarding) |
| `app/moxsh/plugins/plugin-ai/` | AI assistant (multi-model + skills + Agent tools) |
| `site/` | Static website + online experience page (`experience.html` embeds `prototype.html`) |
| `design/moxsh-ui-mockup.html` | Main interaction prototype (also the source of `site/prototype.html`) |
| `design/tests/test_ui.js` | Playwright prototype regression (33 assertions / 0 errors, runs in CI) |
| `docs/` | Podroid UI study notes, acceptance reports |
| `spec/plugin-manifest.schema.json` | Plugin manifest Draft 2020-12 JSON Schema (41 top-level fields) |
| `spec/examples/` | Five real examples: OSS-free / closed-free / closed-paid (donation) / subscription / system-builtin |

## 🚀 Quick start

```bash
git clone https://github.com/codecloud-dev/moxsh-suite.git
cd moxsh-suite
git submodule update --init app          # pull the public app submodule only
```

> `site` is a private submodule and is not needed by most users; maintainers with access
> can run `git submodule update --init site`. Using `--recursive` directly fails on `site`
> with `Repository not found`.

**Proxy clone (mainland China / restricted networks)**: set `insteadOf` before `clone` so git auto-routes through the `ghproxy` mirror:

```bash
git config --global url."https://ghproxy.net/https://github.com/".insteadOf "https://github.com/"
```

## 🌐 Try it online

The website is deployed on GitHub Pages (source: `mox-site`'s `main` branch root):

- Online experience: <https://mox-site.pages.dev/experience.html>
- Website home: <https://mox-site.pages.dev/>

Local preview: open `site/index.html`, or `design/moxsh-ui-mockup.html`, directly in a browser.

## 📊 Key assets at a glance

### 🎨 design/ — UI prototype

- `moxsh-ui-mockup.html` —— **main prototype**: full-app liquid glass; bottom three keys (terminal / categories / settings); **session drawer** (Termux-style: env-color dots / long-press rename / exit-code red strikethrough / new); **beginner-friendly graphical container-management quartet** (distro manager / graphical package manager / resource monitor / onboarding); control center (volume + key summon, follows finger); AI assistant config screen.
- `tests/test_ui.js` —— Playwright regression, **33 assertions**: five theme switches, three view tabs, terminal commands, session drawer & swipe gestures, AI panel, control center / shortcuts, glass-opacity slider, scroll-to-collapse header; 0 console errors. Run automatically in CI via `.github/workflows/design-ui-test.yml` with pinned `playwright@1.58.1`.

### 🧩 spec/ — plugin manifest spec

- `plugin-manifest.schema.json` —— Draft 2020-12 JSON Schema, 41 top-level fields, 19 reusable definitions.
- `README.md` —— spec docs (identity / OSS vs closed / pricing & licensing / donation / compatibility / distribution / entrypoints / permissions / dependencies / capabilities / settings / signing).
- `examples/` —— five real examples (OSS-free / closed-free / closed-paid(donation) / subscription(AI) / system-builtin), all passing `ajv` validation.

### 🗃️ app/ — real-device source (sub-repo)

- `moxsh/ui/` —— self-built Canvas terminal renderer, liquid-glass component library.
- `plugin-distro/` —— graphical container-management quartet (Compose screens).
- `plugin-ai/` —— AI assistant (model接入 + skill system + Agent tools).

## 🔹 Build & contribute

- **App build / release**: see the `app` sub-repo `README.md` (needs Android SDK / NDK / Rust toolchain).
- **Website changes**: see the `site` sub-repo; GitHub Pages auto-builds after pushing `main`.
- **This repo's job**: only to gather assets and specs. After a submodule evolves, advance it in its own repo, then bump the gitlink here and commit.

### Local verification (same commands as CI)

```bash
node scripts/check-submodule-pins.mjs           # README pins == real gitlinks
node scripts/check-compat-matrix.mjs            # structure + real version at pinned commit
node scripts/check-manifest-schema.mjs          # manifest spec self-consistency / schema parity
python3 .github/scripts/check_secrets.py --self-test   # rules / placeholders / scan dirs
python3 .github/scripts/check_secrets.py         # whole-repo secret scan (incl. .github/)
node design/tests/test_ui.js                    # needs playwright@1.58.1 + chromium
```

The first three node checks run via `check-pins.yml`, the two secret scans via `secret-scan.yml`; UI assertions run via
`design-ui-test.yml`; `pages.yml` only publishes `pages/` and never touches private submodules.
There is no top-level `package.json`: playwright is installed temporarily by the UI workflow
and never enters the dependency tree.

## 📜 License

Each sub-repo ships its own `LICENSE`; assets gathered here follow the respective sub-repo's license.

---

moxsh · a Linux terminal on your phone that feels as smooth as iOS.
