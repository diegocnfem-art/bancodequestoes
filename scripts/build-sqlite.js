// Gera dist/banco.sqlite a partir de dados/questoes.json (usa o SQLite embutido do Node 22+).
import { readFileSync, mkdirSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { serieNumero } from '../src/validacao.js';

const lista = JSON.parse(readFileSync('dados/questoes.json', 'utf8'));
mkdirSync('dist', { recursive: true });
const db = new DatabaseSync('dist/banco.sqlite');
db.exec(`
  DROP TABLE IF EXISTS questoes;
  CREATE TABLE questoes (
    id INTEGER PRIMARY KEY, materia TEXT, texto_apoio TEXT, pergunta TEXT,
    opcao_a TEXT, opcao_b TEXT, opcao_c TEXT, opcao_d TEXT, opcao_e TEXT,
    resposta TEXT, instituicao TEXT, ano TEXT, serie TEXT, serie_num INTEGER,
    explicacao TEXT, imagem_url TEXT, mapa_mental_url TEXT, revisao TEXT
  );
  CREATE INDEX idx_materia ON questoes(materia);
  CREATE INDEX idx_serie ON questoes(serie_num);
  CREATE INDEX idx_instituicao ON questoes(instituicao);
`);
const ins = db.prepare(`INSERT INTO questoes VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`);
const v = x => (x ?? '') === '' ? null : String(x);
for (const q of lista) {
  const o = q.opcoes || {};
  ins.run(q.id, v(q.materia), v(q.textoApoio), v(q.pergunta), v(o.A), v(o.B), v(o.C), v(o.D), v(o.E),
    v(q.resposta), v(q.instituicao), v(q.ano), v(q.serie), serieNumero(q.serie),
    v(q.explicacao), v(q.imagemUrl), v(q.mapaMentalUrl), v(q.revisao));
}
console.log(`dist/banco.sqlite gerado com ${lista.length} questões.`);
db.close();
