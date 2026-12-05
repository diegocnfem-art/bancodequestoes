// Gera dist/Banco_Questoes.csv no mesmo formato da planilha (para colar/importar de volta no Google Sheets).
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { escreverCSV } from '../src/csv.js';

const lista = JSON.parse(readFileSync('dados/questoes.json', 'utf8'));
const cab = ['ID','Materia','Texto_Apoio','Pergunta','Opcao_A','Opcao_B','Opcao_C','Opcao_D','Opcao_E','Resposta_Correta','Instituição','Ano','Serie','Explicacao','Imagem_URL','Mapa_Mental_URL'];
const linhas = lista.map(q => [q.id,q.materia,q.textoApoio,q.pergunta,q.opcoes.A,q.opcoes.B,q.opcoes.C,q.opcoes.D,q.opcoes.E,q.resposta,q.instituicao,q.ano,q.serie,q.explicacao,q.imagemUrl,q.mapaMentalUrl]);
mkdirSync('dist', { recursive: true });
writeFileSync('dist/Banco_Questoes.csv', escreverCSV([cab, ...linhas]));
console.log(`dist/Banco_Questoes.csv gerado com ${lista.length} questões.`);
