// Regras de validação compartilhadas entre o editor (navegador) e os scripts (Node).
export const MATERIAS = ['Língua Portuguesa', 'Matemática', 'Geografia', 'História', 'Ciências', 'Inglês'];
export const LETRAS = ['A', 'B', 'C', 'D', 'E'];

const RE_FIGURA = /\b(figura|fig\.|imagem|gr[aá]fico|tabela|mapa|ilustra[cç][aã]o|desenho|malha)\b/i;

export function serieNumero(s) {
  const m = String(s ?? '').match(/\d+/);
  const n = m ? Number(m[0]) : null;
  return n >= 1 && n <= 12 ? n : null;
}

/** Retorna { erros: [], avisos: [] }. Erros impedem a questão de aparecer no simulado. */
export function validarQuestao(q) {
  const erros = [], avisos = [];
  const txt = v => String(v ?? '').trim();

  if (!Number.isInteger(q.id) || q.id <= 0) erros.push('ID inválido (precisa ser inteiro positivo).');
  if (!txt(q.pergunta)) erros.push('Pergunta vazia.');
  if (!txt(q.materia)) erros.push('Matéria vazia.');
  else if (!MATERIAS.includes(txt(q.materia))) avisos.push(`Matéria fora do padrão: "${q.materia}".`);

  const o = q.opcoes || {};
  for (const l of ['A', 'B']) if (!txt(o[l])) erros.push(`Alternativa ${l} vazia.`); // C, D e E são opcionais (ex.: Certo/Errado tem só A e B)
  for (const l of ['C', 'D', 'E']) if (/^[-–—.]+$/.test(txt(o[l]))) avisos.push(`Alternativa ${l} é só um traço: deixe vazia.`);
  if (LETRAS.filter(l => txt(o[l])).length !== 5) avisos.push('Fora do padrão do banco: 5 alternativas (A a E).');
  const marcadas = LETRAS.filter(l => txt(o[l]));
  if (marcadas.length && marcadas.join('') !== LETRAS.slice(0, marcadas.length).join('')) erros.push('Alternativas fora de ordem: há lacuna entre as preenchidas (colunas deslocadas?).');

  const r = txt(q.resposta).toUpperCase();
  if (!LETRAS.includes(r)) erros.push('Gabarito precisa ser uma letra de A a E.');
  else if (!txt(o[r])) erros.push(`Gabarito ${r} aponta para uma alternativa vazia (colunas deslocadas?).`);

  if (!serieNumero(q.serie)) avisos.push('Série ausente ou sem número: a questão não entra nos filtros por série.');
  if (!txt(q.explicacao)) avisos.push('Sem explicação/resolução.');

  const preenchidas = LETRAS.map(l => txt(o[l]).toLowerCase()).filter(Boolean);
  if (new Set(preenchidas).size !== preenchidas.length) avisos.push('Há alternativas repetidas.');

  if (RE_FIGURA.test(`${q.pergunta} ${q.textoApoio}`) && !txt(q.imagemUrl))
    avisos.push('O enunciado cita figura/imagem/gráfico, mas Imagem_URL está vazia.');

  if (/\n/.test(txt(q.pergunta)) === false && /\b2\.\s/.test(txt(q.pergunta)) && /\b1\.\s/.test(txt(q.pergunta)))
    avisos.push('Itens numerados (1., 2., ...) na mesma linha: use quebras de linha.');

  return { erros, avisos };
}

/** Valida o conjunto: cada questão + IDs duplicados. */
export function validarTodas(lista) {
  const porId = new Map();
  const relatorio = [];
  for (const q of lista) {
    const r = validarQuestao(q);
    if (porId.has(q.id)) r.erros.push(`ID ${q.id} duplicado.`);
    porId.set(q.id, true);
    if (r.erros.length || r.avisos.length) relatorio.push({ id: q.id, ...r });
  }
  return relatorio;
}
