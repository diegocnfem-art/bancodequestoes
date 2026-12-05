import { readFileSync } from 'node:fs';
import { validarTodas } from '../src/validacao.js';

const arq = process.argv[2] || 'dados/questoes.json';
const lista = JSON.parse(readFileSync(arq, 'utf8'));
const rel = validarTodas(lista);
let nErros = 0, nAvisos = 0;
for (const r of rel) {
  r.erros.forEach(e => { nErros++; console.log(`✖ #${r.id}: ${e}`); });
  r.avisos.forEach(a => { nAvisos++; console.log(`⚠ #${r.id}: ${a}`); });
}
console.log(`\n${lista.length} questões · ${nErros} erro(s) · ${nAvisos} aviso(s)`);
process.exit(nErros ? 1 : 0);
