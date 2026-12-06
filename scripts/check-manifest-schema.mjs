#!/usr/bin/env node
// 插件清单规范自洽守门：schema 关键约束与插件仓库真实契约同构。
// 不依赖第三方 JSON Schema 引擎，只对可本机真跑的结构与正则做断言。
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const spec = JSON.parse(readFileSync(join(root, 'spec/plugin-manifest.schema.json'), 'utf8'));
let pass = 0, fail = 0;
const ok = (c, m) => { if (c) pass++; else { fail++; console.error('  ✗ ' + m); } };

console.log('=== 插件清单规范自洽校验 ===');
ok((spec.$schema ?? '').includes('draft/2020-12'), '$schema 应为 Draft 2020-12');
ok(spec.properties?.schemaVersion?.const === '1.0', 'schemaVersion const 应为 1.0');
for (const k of ['schemaVersion', 'id', 'name', 'version', 'author', 'license',
                 'visibility', 'compatibility', 'distribution', 'entrypoints']) {
  ok((spec.required ?? []).includes(k), `required 缺 ${k}`);
}
ok(spec.additionalProperties === false, '顶层 additionalProperties 应为 false');

const idPattern = spec.properties?.id?.pattern ?? '';
ok(idPattern.startsWith('^') && idPattern.endsWith('$'), 'id pattern 应完整锚定');
const idRe = new RegExp(idPattern);
ok(idRe.test('com.moxsh.plugin.hello'), 'id pattern 应接受反向域名示例');
ok(!idRe.test('com.moxsh.plugin.hello;junk'), 'id pattern 应拒绝尾部注入');
const semverRe = new RegExp(spec.properties?.version?.pattern ?? '(?!)');
ok(semverRe.test('1.2.3') && semverRe.test('2.0.0-beta.1'), 'semver pattern 应接受合法版本');
for (const bad of ['1.0.1garbage', '01.2.3', '1.0.1-', '1.0.1+']) {
  ok(!semverRe.test(bad), `semver pattern 不应接受 ${bad}`);
}

// integrity 与 moxsh-plugins/schema 的 $defs.integrity 同构（枚举、required、非空值）。
const defs = spec.$defs ?? {};
const checksum = defs.integrity?.properties?.checksum ?? {};
const signature = defs.integrity?.properties?.signature ?? {};
ok(['sha256', 'sha512'].every(a => (checksum.properties?.algo?.enum ?? []).includes(a)),
   'checksum.algo 枚举与插件仓库 schema 不一致');
ok(['ed25519', 'rsa-pss', 'ecdsa'].every(a => (signature.properties?.algo?.enum ?? []).includes(a)),
   'signature.algo 枚举与插件仓库 schema 不一致');
ok(checksum.properties?.value?.minLength === 1, 'checksum.value 缺 minLength:1（与插件仓库 schema 不一致）');
ok(signature.properties?.value?.minLength === 1, 'signature.value 缺 minLength:1（与插件仓库 schema 不一致）');
ok(checksum.additionalProperties === false && signature.additionalProperties === false,
   'integrity 子对象应拒绝未知字段');

const exDir = join(root, 'spec/examples');
for (const f of readdirSync(exDir).filter(x => x.endsWith('.json')).sort()) {
  const doc = JSON.parse(readFileSync(join(exDir, f), 'utf8'));
  ok((spec.required ?? []).every(k => doc[k] !== undefined), `示例 ${f} 缺 required 字段`);
  ok(idRe.test(doc.id ?? ''), `示例 ${f} 的 id 不符合规范`);
}

console.log(`\n结果：${pass} 通过 / ${fail} 失败`);
process.exit(fail ? 1 : 0);
