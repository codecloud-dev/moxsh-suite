#!/usr/bin/env node
// moxsuite —— 插件开发工具链（零依赖，node 直接跑）。对标 vsce package / yo code。
//
// 	moxsuite init <插件id> [目录]   # 生成插件模板（manifest + 示例 + CI 配置）
// 	moxsuite pack <插件目录> [-o 输出.mox]  # 打包为 .mox（manifest + 代码 → zip 风格归档后交给签名工具）
// 	moxsuite doctor                  # 体检：空间/架构/网络/依赖/版本，输出可贴 issue
//
// 说明：.mox 包用 tar 风格打包（复用系统 tar，零 npm 依赖），产物再由
// moxsh-plugins/scripts/signing.mjs 签名。App 侧按签名清单验签后安装。

import { readFileSync, writeFileSync, existsSync, mkdirSync, statSync, readdirSync } from 'node:fs';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join, resolve, basename } from 'node:path';
import os from 'node:os';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const [cmd, ...args] = process.argv.slice(2);

function cmdInit() {
  const id = args[0];
  if (!id || !/^[A-Za-z0-9._-]+$/.test(id)) {
    console.error('用法: moxsuite init <插件id(字母数字._-)> [目录]');
    process.exit(1);
  }
  const dir = resolve(args[1] ?? `./${id}`);
  if (existsSync(dir)) { console.error(`目录已存在: ${dir}`); process.exit(1); }
  mkdirSync(join(dir, 'src'), { recursive: true });
  mkdirSync(join(dir, '.github', 'workflows'), { recursive: true });

  const manifest = {
    schemaVersion: '1.0',
    id,
    name: id,
    version: '0.1.0',
    author: 'your-name',
    license: 'MIT',
    visibility: 'public',
    type: 'plugin',
    description: `${id} 插件（由 moxsuite init 生成）`,
    minAppVersion: '0.6.0',
    compatibility: { minAppVersion: '0.6.0' },
    distribution: { type: 'free' },
    entrypoints: { screen: 'src/main.js' },
    permissions: [],
  };
  writeFileSync(join(dir, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
  writeFileSync(join(dir, 'src', 'main.js'),
    `// ${id} 插件入口\nexport function activate(ctx) {\n  ctx.log.info('${id}: activated');\n  return { name: '${id}' };\n}\n`);
  writeFileSync(join(dir, 'README.md'),
    `# ${id}\n\n由 \`moxsuite init\` 生成的插件模板。\n\n- 改 \`manifest.json\` 的元数据与权限\n- 在 \`src/main.js\` 实现 activate()\n- \`moxsuite pack .\` 打包 → 用 signing.mjs 签名 → 提交 catalog.json\n`);
  writeFileSync(join(dir, '.github', 'workflows', 'check.yml'),
    `name: check\non: [push, pull_request]\njobs:\n  validate:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: node --check src/main.js\n      - run: node -e "JSON.parse(require('fs').readFileSync('manifest.json'))"\n`);
  console.log(`✓ 脚手架已生成: ${dir}`);
  console.log('  下一步: 改 manifest.json → moxsuite pack <目录> → signing.mjs sign');
}

function cmdPack() {
  const dir = resolve(args[0] ?? '.');
  if (!existsSync(join(dir, 'manifest.json'))) {
    console.error(`✗ ${dir} 下没有 manifest.json`);
    process.exit(1);
  }
  let manifest;
  try { manifest = JSON.parse(readFileSync(join(dir, 'manifest.json'), 'utf8')); }
  catch (e) { console.error(`✗ manifest.json 非法: ${e.message}`); process.exit(1); }
  for (const k of ['id', 'name', 'version']) {
    if (!manifest[k]) { console.error(`✗ manifest.json 缺 ${k}`); process.exit(1); }
  }
  const outIdx = args.indexOf('-o');
  const out = resolve(outIdx >= 0 ? args[outIdx + 1] : `${manifest.id}-${manifest.version}.mox`);
  // tar 归档：manifest + src，排除 node_modules/.git
  const tmp = join(os.tmpdir(), `moxpack-${process.pid}`);
  mkdirSync(tmp, { recursive: true });
  try {
    execFileSync('tar', ['-czf', out, '-C', dir, 'manifest.json', 'src'], { stdio: 'pipe' });
    const size = statSync(out).size;
    console.log(`✓ 打包完成: ${out} (${size} bytes)`);
    console.log('  接着: node moxsh-plugins/scripts/signing.mjs sign <包> <私钥> <keyId> <发布者>');
  } catch (e) {
    console.error(`✗ 打包失败: ${e.stderr?.toString() || e.message}`);
    process.exit(1);
  }
}

function cmdDoctor() {
  const lines = ['# mox doctor 体检报告', ''];
  const kv = (k, v) => lines.push(`- **${k}**: ${v}`);
  kv('时间', new Date().toISOString());
  kv('平台', `${os.platform()} ${os.release()} (${os.arch()})`);
  kv('Node', process.version);
  kv('CPU', `${os.cpus()[0]?.model ?? '?'} × ${os.cpus().length}`);
  const freeMb = Math.round(os.freemem() / 1024 / 1024);
  const totalMb = Math.round(os.totalmem() / 1024 / 1024);
  kv('内存', `${freeMb} MB 可用 / ${totalMb} MB 总`);
  try {
    const st = statSync(root);
    kv('工作区', `${root} (inode ${st.ino})`);
  } catch {}
  // 依赖版本：从各仓 package.json / Cargo.toml 抓取关键版本
  const repos = ['agent-core', 'moxwebgpu', 'moxsh-plugins', 'moxsh-suite'];
  for (const r of repos) {
    const p = join(root, '..', r, 'package.json');
    if (existsSync(p)) {
      try {
        const j = JSON.parse(readFileSync(p, 'utf8'));
        kv(r, `v${j.version}`);
      } catch {}
    }
  }
  // 网络探测（可选，2s 超时）
  const net = spawnSync('getent', ['hosts', 'github.com'], { encoding: 'utf8', timeout: 2000 });
  kv('DNS(github.com)', net.status === 0 ? '解析正常' : '解析失败/离线');
  // locale
  kv('Locale', process.env.LANG || process.env.LC_ALL || '(未设置)');
  lines.push('', '> 把以上内容粘贴到 issue 即可。');
  console.log(lines.join('\n'));
}

function cmdErrorCode() {
  const code = args[0];
  const table = JSON.parse(readFileSync(join(root, 'spec', 'error-codes.json'), 'utf8'));
  const base = table.baseUrl.replace(/\/$/, '');
  if (!code) {
    console.log('错误码表：');
    for (const e of table.codes) console.log(`  ${e.code.padEnd(10)} ${e.title}`);
    return;
  }
  const hit = table.codes.find((e) => e.code.toUpperCase() === code.toUpperCase());
  if (!hit) { console.error(`✗ 未知错误码 ${code}`); process.exit(1); }
  const url = `${base}?r=${hit.repo}&p=${hit.page}`;
  console.log(`${hit.code} · ${hit.title}`);
  console.log(hit.message);
  console.log(`说明页: ${url}`);
  if (hit.hint) console.log(`建议: ${hit.hint}`);
}

function cmdCheckPermissions() {
  const manifest = JSON.parse(readFileSync(join(root, 'spec', 'plugin-manifest.schema.json'), 'utf8'));
  const risk = JSON.parse(readFileSync(join(root, 'spec', 'permission-risk.json'), 'utf8'));
  const allowed = new Set(manifest.$defs.permission.properties.name.enum);
  const covered = new Set(Object.keys(risk.risk));
  let bad = 0;
  for (const p of allowed) {
    if (!covered.has(p)) { console.error(`✗ 权限 ${p} 未在 permission-risk.json 分级`); bad++; }
  }
  for (const p of covered) {
    if (!allowed.has(p) && !['widget.home', 'theming'].includes(p)) {
      console.error(`✗ 风险表含未知权限 ${p}（不在 manifest 枚举里）`); bad++;
    }
  }
  // 高危权限必须都在 officialOnly 或标记为 high
  for (const p of risk.officialOnly) {
    if (risk.risk[p] !== 'high') { console.error(`✗ officialOnly 权限 ${p} 未标为 high`); bad++; }
  }
  if (bad) { console.error(`\n✗ 权限风险表校验失败：${bad} 处`); process.exit(1); }
  console.log(`✓ 权限风险表校验通过（${allowed.size} 项权限全部分级；${risk.officialOnly.length} 项仅官方签名可申请）`);
}

switch (cmd) {
  case 'init': cmdInit(); break;
  case 'pack': cmdPack(); break;
  case 'doctor': cmdDoctor(); break;
  case 'error-code': cmdErrorCode(); break;
  case 'check-permissions': cmdCheckPermissions(); break;
  default:
    console.log('用法: moxsuite <init|pack|doctor|error-code|check-permissions> [参数...]');
}
