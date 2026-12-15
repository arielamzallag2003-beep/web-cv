// Assemble le web-CV : node build/build.mjs
// 1. vérifie les données et calcule les chiffres (Python)
// 2. génère les couvertures des projets (Rust)
// 3. compile les modules WebAssembly (C, C++, assembleur WAT)
// 4. injecte le tout dans src/index.html et écrit dist/
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync, cpSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('..', import.meta.url));
const r = p => join(root, p);
const win = process.platform === 'win32';
const run = (cmd, args, opts = {}) => execFileSync(cmd, args, { cwd: root, stdio: ['pipe', 'pipe', 'inherit'], ...opts });
mkdirSync(r('build/out'), { recursive: true });
mkdirSync(r('dist/vendor'), { recursive: true });

// 1. Python
run(win ? 'python' : 'python3', ['scripts/check_and_stats.py', 'data/cv.json', 'build/out/stats.json'], { stdio: 'inherit' });
const stats = JSON.parse(readFileSync(r('build/out/stats.json'), 'utf8'));

// 2. Rust
const cv = JSON.parse(readFileSync(r('data/cv.json'), 'utf8'));
run('cargo', ['build', '--release', '-q', '--manifest-path', 'covers/Cargo.toml'], { stdio: 'inherit' });
const covers = JSON.parse(run(r('covers/target/release/covers' + (win ? '.exe' : '')), [], { input: cv.P.map(p => `${p.id}\t${p.cat}`).join('\n') }).toString());

// 3. WebAssembly
run('clang', ['--target=wasm32', '-O2', '-nostdlib', '-Wl,--no-entry', '-Wl,--export=query_ptr', '-Wl,--export=text_ptr', '-Wl,--export=score', '-Wl,--export-memory', '-o', 'build/out/search.wasm', 'wasm/search.c']);
run('clang++', ['--target=wasm32', '-O2', '-nostdlib', '-fno-exceptions', '-fno-rtti', '-fno-builtin', '-Wl,--no-entry', '-Wl,--export=masks', '-Wl,--export=cats', '-Wl,--export=set_count', '-Wl,--export=related', '-Wl,--export=__heap_base', '-Wl,--export-memory', '-o', 'build/out/related.wasm', 'wasm/related.cpp']);
const require = createRequire(r('package.json'));
const wabt = await require('wabt')();
const wat = wabt.parseWat('daily.wat', readFileSync(r('wasm/daily.wat'), 'utf8'));
wat.validate();
writeFileSync(r('build/out/daily.wasm'), Buffer.from(wat.toBinary({}).buffer));
const wasm = Object.fromEntries(['search', 'related', 'daily'].map(n => [n, readFileSync(r(`build/out/${n}.wasm`)).toString('base64')]));

// 4. assemblage
const sha = (process.env.GITHUB_SHA || (() => { try { return execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); } catch { return 'local'; } })()).slice(0, 7);
const build = { stats, covers, sha, date: new Date().toISOString().slice(0, 10), repo: process.env.GITHUB_REPOSITORY || '' };
const json = v => JSON.stringify(v).replace(/</g, '\\u003c');
let html = readFileSync(r('src/index.html'), 'utf8')
  .replace('@@DATA@@', () => json(cv))
  .replace('@@BUILD@@', () => json(build))
  .replace('@@WASM@@', () => json(wasm))
  .replace('@@APP@@', () => readFileSync(r('src/live.js'), 'utf8') + '\n' + readFileSync(r('src/app.js'), 'utf8'));
if (html.includes('@@')) throw new Error('marqueur non remplacé');
writeFileSync(r('dist/index.html'), html);
for (const f of ['vue.global.prod.js', 'react.production.min.js', 'react-dom.production.min.js', 'sql-wasm.js', 'sql-wasm.wasm'])
  copyFileSync(r(`node_modules/.vendor/${f}`), r(`dist/vendor/${f}`));
for (const f of ['manifest.webmanifest', 'icon.svg']) copyFileSync(r(`src/${f}`), r(`dist/${f}`));
if (existsSync(r('src/media'))) cpSync(r('src/media'), r('dist/media'), { recursive: true });
mkdirSync(r('dist/cv'), { recursive: true });
for (const f of ['CV_Ariel_Amzallag_Developpeur_FR.pdf', 'CV_Ariel_Amzallag_Developer_EN.pdf']) copyFileSync(r(`src/cv/${f}`), r(`dist/cv/${f}`));
console.log(`dist/index.html : ${(html.length / 1024).toFixed(0)} Ko · build ${sha}`);
