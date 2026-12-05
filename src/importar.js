// Converte o texto de um CSV da aba Banco_Questoes em uma lista de questões (formato do questoes.json).
import { lerCSV } from './csv.js';

export function csvParaQuestoes(texto) {
  const [cab, ...linhas] = lerCSV(texto);
  const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').trim().toLowerCase();
  const idx = Object.fromEntries(cab.map((c, i) => [norm(c), i]));
  const get = (l, k) => (l[idx[k]] ?? '').trim();
  return linhas.map(l => ({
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
}
