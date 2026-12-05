// Migração única (05/12/2026): reposiciona colunas deslocadas nas questões 229, 231, 238, 240, 241 e 242 e cria a alternativa E.
import { readFileSync, writeFileSync } from 'node:fs';
const q = JSON.parse(readFileSync('dados/questoes.json', 'utf8'));
const NOVA_E = { 229: 'científico.', 231: 'tristeza.', 238: '16', 240: '90', 241: '14 algarismos.', 242: '20.000.000.000' };
const EXTRA = {
  238: ' Atenção: 6 ÷ 3/4 = 8 (alternativa B), mas o gabarito cadastrado é D (12); confirmar com a prova.',
  240: ' Atenção: a explicação calcula 36, mas o gabarito oficial cadastrado é D (120); confirmar com a prova.'
};
const out = [];
for (const [id, e] of Object.entries(NOVA_E)) {
  const x = q[id - 1]; if (x.id !== Number(id)) throw new Error('ID fora de posição: ' + id);
  const o = x.opcoes;
  x.textoApoio = x.pergunta;       // o texto de contexto estava na coluna Pergunta
  x.pergunta = o.A;                // o enunciado estava na coluna da alternativa A
  x.opcoes = { A: o.B, B: o.C, C: o.D, D: o.E, E: e };
  x.revisao = 'Colunas estavam deslocadas (corrigido); alternativa E criada — conferir.' + (EXTRA[id] || '');
  out.push({ id: x.id, row: x.id + 1, values: [x.textoApoio, x.pergunta, x.opcoes.A, x.opcoes.B, x.opcoes.C, x.opcoes.D, x.opcoes.E] });
}
writeFileSync('dados/questoes.json', JSON.stringify(q, null, 1) + '\n');
console.log(JSON.stringify(out));
