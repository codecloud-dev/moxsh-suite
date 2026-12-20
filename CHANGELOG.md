# 更新日志 · moxsh-suite

> 格式基于 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/)，版本号遵循[语义化版本](https://semver.org/lang/zh-CN/)。

本文件记录**显著的**用户可见变更。琐碎的排版、内部重构、CI 微调不单独列条目；完整逐笔记录请看 [提交历史](../../commits/master) 与 [Releases](../../releases)。

## [1.0.1.0001] - 2026-12-20

> 版本规则升级：在现有版本后追加第四段 4 位小数，按改动规模分级（大改 `.0100` / 小改 `.0001`）。本仓为小改仓，`1.0.1 → 1.0.1.0001`，tag `v1.0.1.0001`。本仓不产二进制；npm semver 不接受四段，且本仓无顶层 `package.json`，四段版本以 tag / Release / CHANGELOG 为准。

### 变更

- 兼容矩阵新增 `2026-12-20 全仓版本四段式扩展批次`，登记 11 个仓库目标版本：terminal `1.3.0.0100` / proot `0.10.4.0100` / plugins `1.4.0.0100` / Fenestra `0.3.2.0100` / mox-llm-studio `0.4.0.0100` / agent-core `1.3.3.0001` / moxwebgpu `1.3.3.0001` / mox-id `0.1.6.0001` / pdf-lib-plus `1.21.1.0001` / suite `1.0.1.0001` / mox-site 文档同步。
- 纠正长期沿用的误述：`mox-llm-studio` 是**完全自研、内置、零三方依赖的推理引擎**（多设备计算 + Q8/Q4 量化 + OpenAI 兼容服务），不是小模型，按大改仓 `.0100` 纳入；本批次真正排除的是未克隆的小模型仓 `molecule-lm`。
- README 中英版本徽章 `1.0.1 → 1.0.1.0001`，矩阵批次说明同步到 2026-12-20，并说明四段版本与三段构建文件的关系。
- `scripts/check-compat-matrix.mjs`：四段式目标版本不再拿去和构建文件里的三段 `versionName` 核对（那必然误报），改以 tag / Release 为准；真跑 `check-compat-matrix.mjs` **145 通过 / 0 失败**、`check-submodule-pins.mjs` EXIT=0。

## 2026-12-11

- 兼容矩阵新增 `2026-12-11 真修与安卓实跑批次`：terminal `1.2.2` / plugins `1.3.0` / proot `0.10.3` / agent-core `1.3.2` / Fenestra `0.3.1`（core `0.2.2`）/ mox-id `0.1.5` / moxwebgpu `1.3.2` / pdf-lib-plus `1.21.0`；顶层 `generatedAt` 同步到 12-11。版本取自各仓真实构建文件，小模型仓 `mox-llm-studio` 按要求排除。
- 矩阵明确区分「源码升级」与「从最新源码重建的 Android 产物」：终端 APK 修复 JNI 导出与 C++ 运行库链接，Fenestra APK 在 core 改动后重建；旧包不再作为新版本依据。
- `node scripts/check-compat-matrix.mjs` EXIT=0：**85 通过 / 0 失败**。

## 2026-12-10

- 兼容矩阵新增 `2026-12-10 dsh 式可替换插件批次`：terminal `1.2.2` / plugins `1.2.0` / proot `0.10.2` / agent-core `1.3.1` / Fenestra `0.3.1` / mox-id `0.1.4` / moxwebgpu `1.3.1` / pdf-lib-plus `1.20.1`；顶层 `generatedAt` 同步到 12-10。版本取自各仓真实构建文件，小模型仓 `mox-llm-studio` 按要求排除。
- `app` 子模块 bump 到 terminal `27c74da`（官方能力 Bundle 化 + Consumer 接线），`site` gitlink bump 到官网 `fc9a35e`（dsh Bundle 模型中英文档同步）；两份 README 的 pin 区块由脚本重新生成。
- 插件规范叙述同步：官方功能是 `bundle.official` 默认插槽而非不可替换内核，`kernel.*` 不保留，唯一信任锚为 `market.official`；插件目录 50 项，其中 6 项真实替换官方插槽。

**真跑命令与退出码**（2026-12-10）：

- `node scripts/check-submodule-pins.mjs` EXIT=0：两份 README 与 gitlink 一致。
- `node scripts/check-compat-matrix.mjs` EXIT=0：新批次与历史批次结构校验通过，pin 处终端版本真值一致。
- `node scripts/check-manifest-schema.mjs` EXIT=0：插件清单规范自洽。

## 2026-12-05

- 兼容矩阵新增 12-05 批次：terminal `1.1.0` / Fenestra `0.2.2` / proot `0.9.4` / gpu `1.2.1` / agent-core `1.2.1` / plugins `1.1.0`；顶层 `generatedAt` 同步到 12-05。版本取自各仓真实构建文件，Fenestra 改用 `package.json` 的真实版本。
- `spec/plugin-manifest.schema.json` 校齐：`integrity` 的 checksum / signature `value` 补 `minLength:1`，semver 正则字面与插件仓库一致；新增 `scripts/check-manifest-schema.mjs` 守门并纳入 `check-pins.yml`。
- `check-compat-matrix.mjs` 增强：每条 releaseLine 校验 `generatedAt` 格式，并要求覆盖 terminal / proot / gpu / agent-core / plugins / Fenestra 六个组件，防止更新矩阵时漏行。
- 子模块 pin 核验：`git submodule status` 真实取 `app` 5b59054 / `site` 918b51f，中英 README pin 区块与 gitlink 一致；`site` 未检出，不把工作树残留当 pin。
- 索引页核验：Fenestra 卡片已在位；clone 指引明确只初始化公开的 `app`，不拉私有 `site`；版本编排说明的矩阵核对日期更新到 2026-12-05。
- README / README.en 本地校验命令清单补 `check-manifest-schema.mjs`，并纠正各命令所属 workflow 的表述。

**真跑命令与退出码**（2026-12-05）：

- `node scripts/check-submodule-pins.mjs` EXIT=0：两份 README 与 gitlink 一致。
- `node scripts/check-compat-matrix.mjs` EXIT=0：**48 通过 / 0 失败**。
- `node scripts/check-manifest-schema.mjs` EXIT=0：**36 通过 / 0 失败**。

## 2026-11-21

- 兼容矩阵更新到本批次真实版本：terminal `1.0.3` / proot `0.9.3` / gpu `1.1.5` / agent-core `1.1.3` / plugins `1.0.5` / Fenestra `0.1.2`。
- 索引页补 Fenestra 卡片，并把矩阵最后核对日期直接写在页面上，避免用户误以为矩阵实时更新。
- `app` 子模块 bump 到 terminal `397081d`（含插件商店可用性修复）。
- `app` 子模块 bump 到 terminal `0bf3585`（公开注释与文档表述精简）。

## [1.0.1] - 2026-11-19

> 本仓不产二进制；`1.0.1` 只标识本次文档 / CI 契约升级，组件版本仍以 `compat-matrix.json` 与 gitlink 为准。

### 修复

- **UI 回归测试此前从未真正跑过**：`design/tests/test_ui.js` 把被测页硬编码成
  `file:///workspace/moxsh-ui-5styles.html`，在任何新 clone / CI runner 上都必然
  `ERR_FILE_NOT_FOUND`（真跑 EXIT=1）。改为按脚本自身位置解析 `design/moxsh-ui-5styles.html`；
  修正后真跑 **33/33 断言通过、0 JS 错误**。
- **secret-scan 存在 `.github/` 目录盲区**：`.github/scripts/check_secrets.py` 同时用
  `EXCLUDE_DIRS` 显式含 `'.github'` 和 `not d.startswith('.git')` 双重排除整个 `.github/`，
  workflow 里写死令牌也扫不到。现只排除真正的 `.git/`，扫描脚本自身仍跳过；
  在 `.github/workflows/` 植入 `ghp_…` 令牌真跑 **EXIT=1 命中**，干净仓 **EXIT=0**。
- **兼容矩阵的真实版本核对在 CI 从未执行**：`check-pins.yml` 用 `submodules: false`，
  `check-compat-matrix.mjs` 的「读 app 子模块 build.gradle.kts 核对」分支永远走不到
  （本地 17 项 vs CI 15 项）。现只检出 public 的 `app` 子模块（`--depth 1`，private 的 `site` 仍不拉），
  CI 校验增至 **17 项**。
- **矩阵核对会误判子模块 drift**：此前只要开发者本地 `app` 停在别的提交，版本比对失败就报
  「请更新 compat-matrix.json」，把「子模块没更新」说成「矩阵写错」。现先校验 `app` 的 HEAD
  是否等于本仓 gitlink，不是就直接报「请先 git submodule update --init app」；
  drift 到 `2b1b63e`（versionName 1.0.0）时真跑 **EXIT=1** 且给出准确诊断。

### 新增

- `design-ui-test.yml`：把 UI 原型回归接入 CI，固定 `playwright@1.58.1` + chromium，
  只在 `design/**` 变更时触发；不引入顶层 `package.json` / `package-lock.json`。
- `check_secrets.py --self-test` 增加目录守门回归：临时建 `.github/workflows/leak.yml` 与
  `.git/config`，断言前者被扫描、后者被排除，防止盲区再次引入。

### 变更 / 文档

- README / README.en 同步：版本徽章 `1.0.0 → 1.0.1`；修正 `tests/test_ui.js` 覆盖描述
  （原写「终端 10 行 / 四件套 4 卡 / 2 入口」与实际 33 条断言不符）；新增「本地校验」命令清单；
  bump 子模块时补上同步 `compat-matrix.json` 版本的提示；删除过时的「未接入 CI」表述。

**真跑命令与退出码**（2026-11-19，Node 22.13.1 / Python 3.11.1）：
`node design/tests/test_ui.js`=0（33/33）、`python3 .github/scripts/check_secrets.py --self-test`=0、
`python3 .github/scripts/check_secrets.py`=0、`node scripts/check-submodule-pins.mjs`=0、
`node scripts/check-compat-matrix.mjs`=0（18 项，含新增 pin 一致性校验）。

## [Unreleased]

> 尚未发布的改动合并后写在这里，发布时归入对应版本段落。

### 新增 (2026-11-28)

- **moxsuite 工具链**（`scripts/moxsuite.mjs`，零依赖）：`init <id>` 生成插件脚手架（manifest + 示例 + CI）、`pack <目录>` 打包 `.mox` 归档、`doctor` 输出可贴 issue 的体检报告（平台/架构/内存/依赖版本/DNS/locale）、`error-code <码>` 查询统一错误码与官网短链、`check-permissions` 校验权限风险表一致性。
- **规范补齐**：`spec/error-codes.json` 统一全家桶错误码（GPU 丢失/计算图环/额度熔断/插件签名失败/版本撤销/版本地板/终端内核/容器启动），复用官网 `/go` 短链；`spec/permission-risk.json` 给 20 项权限做 low/medium/high 风险分级、sandbox 默认最小权限、3 项仅官方签名可申请、热加载事件协议。

### 文档 / 依赖维护 (2026-11-14)

- **docs**：复核双语文档与治理文件完整性（README / README.en / CONTRIBUTING / SECURITY / CODE_OF_CONDUCT / LICENSE / CHANGELOG 均齐全且彼此一致）；修正 Gitee 镜像同步频率描述——由「每小时」更正为「每 2 小时 + 手动触发」，与 `gitee-mirror.yml` 实际的 `cron: '23 */2 * * *'` 一致。
- **chore**：运行仓库自带 Node 校验脚本 `scripts/check-submodule-pins.mjs` 与 `scripts/check-compat-matrix.mjs`，结果全部通过（pin 与真实 gitlink 一致、兼容矩阵结构 15 项校验通过）；`spec/*.json` 与 `spec/examples/*.json` 语法校验通过，schema「41 顶层字段 / 19 复用定义」声明属实。
- **chore**：本仓无前端构建、无顶层 `package.json`、无 npm 第三方依赖（脚本仅用 Node 内置模块），故无 `npm ci` / 依赖升级 / `npm audit` 可跑；当时版本徽章为 `1.0.0`（2026-11-19 已在 `1.0.1` 段落升级；UI 测试现由独立 workflow 临时安装固定版本 playwright，不改本条结论）。

## 历史版本

历史变更请看 [Releases 页面](../../releases)；本文件自 2026-11-11 起统一维护，此前条目不再补录，避免与发布记录产生两个互相矛盾的版本来源。

---

**条目写法**：`### 新增` / `### 修复` / `### 变更` / `### 移除` / `### 安全`，每条一句话说清「用户能感知到什么变化」，涉及破坏性变更必须以 **`BREAKING`** 开头标出。
