// Migração única (05/12/2026): padroniza 5 alternativas e renumera os IDs em sequência.
import { readFileSync, writeFileSync } from 'node:fs';
const q = JSON.parse(readFileSync('dados/questoes.json', 'utf8'));
const get = id => q.find(x => x.id === id);

// 1) Alternativa E nova (distrator) para as questões que tinham 4, ou traço em E
const E = {
  225: 'fortalece.', 226: 'substantivo, pronome, verbo, conjunção, adjetivo, adjetivo.', 227: 'contasse.',
  236: 'pajé, ferrugem, manjerição, penugem.', 238: '270°', 1079: 'boa', 1080: 'janela, bola, cavalo, mesa',
  1082: 'capa', 1083: 'Por quê você estava tão alegre?', 1084: 'relação de causa e consequência', 1085: 'adjetivo e verbo',
  1086: 'Somente linguagem sonora.', 1087: 'porque a avó queria surpreender a barata.', 1088: 'más e mas',
  1089: 'eu, me', 1090: 'porquê, por que, por quê, porque', 1091: 'Existem muitas formas de aprender.',
  1092: 'III e IV', 1093: 'Eles partiram ontem cedo.', 1094: 'mau, mal, mau, mal', 1095: 'será, mundo, envelhece',
  1096: 'mais, mais, mais', 1097: 'narrador observador / Instituto Botânico', 1098: 'pronome', 1099: '10\'47"',
  1100: 'Cinco unidades', 1101: 'Decágono', 1102: 'Subtrair 14', 1103: '330 kg',
  1104: 'Retângulos são quadriláteros que têm todos os lados de medidas diferentes.', 1105: '95 e 98',
  1106: 'paralelogramo', 1107: '4', 1108: '3, 5 e 7', 1109: '12h25min', 1110: '100', 1112: 'Pirâmide de base hexagonal',
  1113: 'Os grupos de alimentos devem ser consumidos apenas em uma refeição.',
  1114: 'O elemento neutro da adição é o número 1.', 1115: 'É uma figura espacial.', 1116: '24',
  1117: 'tra-ba-lhar, e-xa-me, ca-de-i-ra.', 1118: 'sol, pato, casa, bola', 1119: '15h40min', 1120: '20'
};
const NOTA = 'Alternativa E criada na padronização para 5 alternativas — conferir.';
for (const [id, txt] of Object.entries(E)) {
  const x = get(Number(id)); if (!x) throw new Error('ID ' + id + ' não existe');
  x.opcoes.E = txt; x.revisao = x.revisao ? x.revisao + ' | ' + NOTA : NOTA;
}
// 2) Certo/Errado (210, 211) -> 5 alternativas
for (const id of [210, 211]) {
  const x = get(id);
  x.opcoes = { A: 'Verdadeiro (C)', B: 'Falso (E)', C: 'Não há informações suficientes no texto para julgar o item.',
               D: 'Verdadeiro apenas em parte do que é afirmado.', E: 'Nenhuma das alternativas anteriores.' };
  x.revisao = 'Item Certo/Errado convertido para 5 alternativas (C, D e E criadas) — conferir.';
}
// 3) Renumeração sequencial: a questão de Português que estava com o ID 1138 volta para logo após a 128 (Matemática)
const ordem = [...q].sort((a, b) => a.id - b.id);
const cao = ordem.findIndex(x => x.id === 1138);
const [item] = ordem.splice(cao, 1);
ordem.splice(ordem.findIndex(x => x.id === 128) + 1, 0, item);
const mapa = {};
ordem.forEach((x, i) => { const novo = i + 1; if (x.id !== novo) mapa[x.id === 1138 ? '1138(Português, antes duplicada em 128)' : x.id] = novo; x.id = novo; });
writeFileSync('dados/questoes.json', JSON.stringify(ordem, null, 1) + '\n');
writeFileSync('dados/mapa-ids.json', JSON.stringify(mapa, null, 1) + '\n');
console.log(ordem.length + ' questões; ' + Object.keys(mapa).length + ' IDs alterados');
