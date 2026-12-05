// Converte o CSV exportado da aba Banco_Questoes para dados/questoes.json.
// Uso: node scripts/importar-csv.js caminho/Banco_Questoes.csv
import { readFileSync, writeFileSync } from 'node:fs';
import { csvParaQuestoes } from '../src/importar.js';

const arq = process.argv[2];
if (!arq) { console.error('Uso: node scripts/importar-csv.js arquivo.csv'); process.exit(1); }
const lista = csvParaQuestoes(readFileSync(arq, 'utf8'));
writeFileSync('dados/questoes.json', JSON.stringify(lista, null, 1) + '\n');
console.log(`${lista.length} questões importadas para dados/questoes.json`);
