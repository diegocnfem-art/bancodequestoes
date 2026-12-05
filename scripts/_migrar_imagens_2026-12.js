// Migração única (05/12/2026): aponta Imagem_URL e Mapa_Mental_URL para as cópias em imagens/ deste repositório.
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
const BASE = 'https://diegocnfem-art.github.io/bancodequestoes/imagens/';
const arquivos = [];
(function varrer(dir, rel = '') { for (const n of readdirSync(dir)) { const p = join(dir, n); statSync(p).isDirectory() ? varrer(p, rel + n + '/') : arquivos.push(rel + n); } })('imagens');
const porNome = new Map(arquivos.map(a => [a.split('/').pop(), a]));
const q = JSON.parse(readFileSync('dados/questoes.json', 'utf8'));
let trocadas = 0; const faltando = [];
const novo = (u, id) => {
  if (!u) return u;
  const nome = decodeURIComponent(u.split('/').pop());
  const rel = porNome.get(nome);
  if (!rel) { faltando.push(id + ': ' + u); return u; }
  trocadas++;
  return BASE + rel.split('/').map(encodeURIComponent).join('/');
};
for (const x of q) { x.imagemUrl = novo(x.imagemUrl, x.id); x.mapaMentalUrl = novo(x.mapaMentalUrl, x.id); }
writeFileSync('dados/questoes.json', JSON.stringify(q, null, 1) + '\n');
console.log(trocadas + ' URLs trocadas; sem arquivo correspondente:', faltando);
