// Copie les builds navigateur des bibliothèques dans node_modules/.vendor (lancé après npm install).
import { mkdirSync, copyFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const nm = fileURLToPath(new URL('../node_modules/', import.meta.url));
mkdirSync(nm + '.vendor', { recursive: true });
for (const [from, to] of [
  ['vue/dist/vue.global.prod.js', 'vue.global.prod.js'],
  ['react/umd/react.production.min.js', 'react.production.min.js'],
  ['react-dom/umd/react-dom.production.min.js', 'react-dom.production.min.js'],
  ['sql.js/dist/sql-wasm.js', 'sql-wasm.js'],
  ['sql.js/dist/sql-wasm.wasm', 'sql-wasm.wasm']
]) copyFileSync(nm + from, nm + '.vendor/' + to);
console.log('bibliothèques prêtes');
