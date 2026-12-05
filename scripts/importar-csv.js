// Converte o CSV exportado da aba Banco_Questoes (Arquivo > Fazer download > CSV) para dados/questoes.json.
// Uso: node scripts/importar-csv.js caminho/Banco_Questoes.csv
import { readFileSync, writeFileSync } from 'node:fs';
import { lerCSV } from '../src/csv.js';

const arq = process.argv[2];
if (!arq) { console.error('Uso: node scripts/importar-csv.js arquivo.csv'); process.exit(1); }
const [cab, ...linhas] = lerCSV(readFileSync(arq, 'utf8'));
const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').trim().toLowerCase();
const idx = Object.fromEntries(cab.map((c, i) => [norm(c), i]));
const get = (l, k) => (l[idx[k]] ?? '').trim();

const lista = linhas.map(l => ({
  id: Number(get(l, 'id')),
  materia: get(l, 'materia'),
  textoApoio: get(l, 'texto_apoio'),
  pergunta: get(l, 'pergunta'),
  opcoes: { A: get(l, 'opcao_a'), B: get(l, 'opcao_b'), C: get(l, 'opcao_c'), D: get(l, 'opcao_d'), E: get(l, 'opcao_e') },
  resposta: get(l, 'resposta_correta').toUpperCase(),
  instituicao: get(l, 'instituicao'),
  ano: get(l, 'ano'),
  serie: get(l, 'serie'),
  explicacao: get(l, 'explicacao'),
  imagemUrl: get(l, 'imagem_url'),
  mapaMentalUrl: get(l, 'mapa_mental_url'),
  revisao: ''
})).filter(q => q.id);

writeFileSync('dados/questoes.json', JSON.stringify(lista, null, 1) + '\n');
console.log(`${lista.length} questões importadas para dados/questoes.json`);
