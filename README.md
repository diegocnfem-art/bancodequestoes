# Banco de Questões

Fonte de dados das questões do Simulado. Os dados ficam em **`dados/questoes.json`** (versionado no Git);
o resto são ferramentas para validar, consultar e editar.

## Estrutura
| Caminho | Função |
|---|---|
| `dados/questoes.json` | Todas as questões (fonte da verdade). |
| `index.html` | Editor web (GitHub Pages): buscar, editar, validar, pré-visualizar e salvar. |
| `src/validacao.js` | Regras de validação (usadas no editor e nos scripts). |
| `scripts/importar-csv.js` | Planilha (CSV da aba `Banco_Questoes`) → `questoes.json`. |
| `scripts/exportar-csv.js` | `questoes.json` → `dist/Banco_Questoes.csv` (volta para a planilha). |
| `scripts/validar.js` | Relatório de erros/avisos (sai com código 1 se houver erro). |
| `scripts/build-sqlite.js` | Gera `dist/banco.sqlite` para consultas SQL. |

## Comandos (Node 22+)
```bash
node scripts/importar-csv.js Banco_Questoes.csv   # importa da planilha
node scripts/validar.js                           # valida tudo
node scripts/build-sqlite.js                      # cria dist/banco.sqlite
node scripts/exportar-csv.js                      # cria dist/Banco_Questoes.csv
```

## Formato de cada questão
```json
{ "id": 238, "materia": "Matemática", "textoApoio": "", "pergunta": "…",
  "opcoes": { "A": "", "B": "", "C": "", "D": "", "E": "" }, "resposta": "C",
  "instituicao": "CBMDF", "ano": "2024", "serie": "6º Ano",
  "explicacao": "", "imagemUrl": "", "mapaMentalUrl": "", "revisao": "" }
```
`revisao` guarda pendências (ex.: erro reportado). Vazio = sem pendência.

## Padrões do banco
- **Sempre 5 alternativas (A a E).** Questões Certo/Errado também usam 5.
- **IDs sequenciais** (1, 2, 3…), na ordem do banco. A renumeração de 05/12/2026 está em `dados/mapa-ids.json` (ID antigo → novo); o script usado está em `scripts/_padronizar_2026-12.js`.
- `revisao` marca alternativas criadas na padronização, para conferir.

## Regras de validação
**Erros** (a questão não deveria ir ao simulado): pergunta vazia, alternativas A e B vazias, lacunas entre alternativas, gabarito fora de A–E ou apontando para alternativa vazia, ID inválido/duplicado.
**Avisos**: sem série, sem explicação, alternativas repetidas, enunciado cita figura sem `imagemUrl`, itens numerados na mesma linha.

## Editor online
Publicado pelo GitHub Pages. Para **salvar no GitHub** pelo navegador, crie um token de acesso fino
(*Settings → Developer settings → Fine-grained tokens*), restrito a este repositório, permissão *Contents: Read and write*,
e cole em **⚙ GitHub** no editor. O token fica só no `localStorage` do navegador. Nunca o coloque em arquivos do repositório.
Sem token, use **Baixar JSON** e faça o commit manualmente.

## Aviso
Este repositório é público: o gabarito e as explicações ficam visíveis a qualquer pessoa.
