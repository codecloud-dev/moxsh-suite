#!/usr/bin/env node
// 兼容矩阵守门：结构合法 + 已 checkout 的 app 子模块版本与矩阵声明一致。
import { readFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { ROOT } from './submodule-pins.mjs';

let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('  ✗ ' + m); } };
const m = JSON.parse(readFileSync(join(ROOT, 'compat-matrix.json'), 'utf8'));

ok(m.schemaVersion === '1.0', 'schemaVersion 应为 1.0');
ok(/^\d{4}-\d{2}-\d{2}$/.test(m.generatedAt ?? ''), 'generatedAt 应为 YYYY-MM-DD');
ok(Array.isArray(m.releaseLines) && m.releaseLines.length > 0, 'releaseLines 为空');
ok(typeof m.limitation === 'string' && m.limitation.length > 0, '必须如实写明 limitation（不得假装跨仓实时）');

// 只有「最新批次」才可用当前 checkout 的 app 子模块做版本核对；历史批次是
// 当时的版本快照，本就该保留旧值，用今天的 pin 去核对必然误报。取 generatedAt
// 最大者作为最新批次（与数组顺序无关）。
const latestGeneratedAt = m.releaseLines.reduce(
  (max, l) => (l.generatedAt > max ? l.generatedAt : max), '',
);

for (const line of m.releaseLines ?? []) {
  ok(typeof line.line === 'string' && line.line.length > 0, 'releaseLine 缺 line 名称');
  ok(/^\d{4}-\d{2}-\d{2}$/.test(line.generatedAt ?? ''), `${line.line} 的 generatedAt 应为 YYYY-MM-DD`);
  ok(Array.isArray(line.components) && line.components.length > 0, `${line.line} 缺 components`);
  for (const c of line.components ?? []) {
    ok(!!c.repo && !!c.version && !!c.source, `${line.line} 有 component 缺 repo/version/source`);
  }
  // 每个批次都必须覆盖这六个被共同验证的组件，防止更新矩阵时漏行。
  const repos = new Set((line.components ?? []).map((c) => c.repo));
  for (const need of ['codecloud-dev/moxsh-terminal', 'codecloud-dev/moxsh-proot',
                      'codecloud-dev/moxwebgpu', 'codecloud-dev/agent-core',
                      'codecloud-dev/moxsh-plugins', 'codecloud-dev/Fenestra']) {
    ok(repos.has(need), `${line.line} 缺组件 ${need}`);
  }
  const term = (line.components ?? []).find((c) => c.repo === 'codecloud-dev/moxsh-terminal');
  ok(!!term, `${line.line} 缺 moxsh-terminal 版本声明`);
  // 真实核对：app 子模块已 checkout 时，读它的 build.gradle.kts 比对，不靠人写。
  // 前提：app 必须正好停在本仓 gitlink 指向的提交。否则比的是开发者本地任意
  // checkout（如 main HEAD）的版本，会把「子模块没更新」误判成「矩阵写错了」。
  const gradle = join(ROOT, 'app', 'moxsh', 'app', 'build.gradle.kts');
  const isLatest = line.generatedAt === latestGeneratedAt;
  // 四段式版本是跨仓发布「目标版本」（以 tag / Release 为准），不是某个仓库
  // 构建文件里的三段 versionName；拿目标版本去核对源码真值必然误报，故跳过。
  const fourSegmentTarget = /\.\d{4}$/.test(term?.version ?? '');
  if (term && isLatest && fourSegmentTarget) {
    console.log(`  · ${line.line} 声明四段式目标版本 ${term.version}，跳过与构建文件三段 versionName 的核对（目标版本以 tag / Release 为准）`);
  } else if (term && isLatest && existsSync(gradle)) {
    let atPin = false;
    try {
      const tree = execFileSync('git', ['ls-tree', 'HEAD', 'app'], { cwd: ROOT, encoding: 'utf8' });
      const want = tree.match(/^160000 commit ([0-9a-f]{40})/)?.[1];
      const got = execFileSync('git', ['-C', join(ROOT, 'app'), 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
      atPin = !!want && got === want;
      ok(atPin, `app 子模块处于 ${got.slice(0, 7)}，并非本仓 pin 的 ${(want ?? '').slice(0, 7)}；` +
        '版本核对结果不可信，请先 git submodule update --init app（不是矩阵写错）');
    } catch (e) {
      ok(false, '无法确认 app 子模块是否处于 gitlink pin：' + e.message.trim());
    }
    if (atPin) {
      const txt = readFileSync(gradle, 'utf8');
      const hit = txt.match(/versionName\s*=\s*"([^"]+)"/);
      ok(!!hit, 'app 子模块 build.gradle.kts 找不到 versionName');
      if (hit) ok(hit[1] === term.version,
        `矩阵声明 moxsh-terminal=${term.version}，但 pin 的 app 子模块 versionName=${hit[1]}（请更新 compat-matrix.json）`);
    }
  } else if (term && isLatest && !existsSync(gradle)) {
    console.log('  · app 子模块未 checkout，跳过本地版本核对（CI 仅校验结构）');
  }
  // 历史批次（非最新）只做结构校验，不用当前 pin 核对版本——那是当时的快照。
}

console.log(`\n结果：${pass} 通过 / ${fail} 失败`);
process.exit(fail ? 1 : 0);
