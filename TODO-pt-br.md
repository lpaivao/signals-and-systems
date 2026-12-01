# Edição pt-BR — andamento

Branch: `pt-br`. `main` é espelho do repositório do professor (huguryildiz/signals-and-systems).
Escopo: o curso inteiro. Módulos 0 a 3, a interface e as notas dos capítulos 1 a 3 desde 2026-11-13;
Módulos 4 a 7, as notas dos capítulos 4 a 7, o Apêndice A, o caderno do aluno e o formulário desde 2026-11-30.

## Como funciona

- `build/src-pt-br/` e `notes/src-pt-br/` guardam cópias traduzidas de arquivos de `build/src/` e
  `notes/src/`. Cada build usa a cópia quando ela existe e o original quando não existe.
- Instruções: `build/src-pt-br/COMO-TRADUZIR.md`. Termos: `build/src-pt-br/GLOSSARIO.md`.
- `node build/i18n.js status pt-br` mostra quais traduções ficaram desatualizadas depois de uma
  atualização do original; `diff` mostra o que mudou no inglês; `mark` registra a tradução em dia.

## Comandos

```bash
node build/build.js pt-br                       # dist/Sinais_e_Sistemas.html
cd notes && node build.js pt-br                 # dist/Notas_de_Aula.html
cd notes && node editions.js pt-br              # dist/Caderno_do_Aluno.html, dist/Formulario.html
cd build && node pw.js ../notes/topdf.js pt-br  # Notas_de_Aula.pdf, Caderno_do_Aluno.pdf, Formulario.pdf
cd build && ARTIFACT=Sinais_e_Sistemas.html node pw.js qa.js   # qualquer verificação de navegador
CODE_SRC=src-pt-br python verify/code_check.py  # programas Python traduzidos
```

Nesta máquina: `PW_PATH` aponta para um Playwright de outro projeto
(`C:/Users/lucas/Documents/dellys-gerenciamento/node_modules/playwright`). O Matplotlib agora está
instalado (3.11), então o `code_check.py` roda sem substituto. O `pypdfium2` está instalado e serve para
rasterizar páginas de PDF (não há `pdftoppm`).

## Estado (2026-11-13)

| Parte | Estado |
| --- | --- |
| Interface (`00_head.html`, `99_tail.html`, `40_core.js`, `90_app.js`) | traduzida |
| Notação, módulos, propriedades, catálogo do Lab 2.3 (`80_content_core.js`) | traduzido |
| Títulos de capítulos e seções, todos os módulos (`89_sections.js`) | traduzido |
| Síntese final (`91_scenes_end.js`) | traduzida (nota só do professor em inglês) |
| Módulo 0 (`81`) | traduzido |
| Módulo 1 (`82`, `92`, `75_labs`, `76_code`) | traduzido |
| Módulo 2 (`83`, `93`, `78_code`) | traduzido |
| Módulo 3 (`84`, `94`, `79_code`, `79_labs`) | traduzido |
| Laboratórios A–D (`70_labs.js`) | traduzidos |
| Notas, parte inicial e capítulos 1–3 (`notes/src-pt-br/c1.js`, `c23.js`, `render.js`) | traduzidas |
| Módulo 4 (`85`, `95`, `71_code`, `71_labs`) | traduzido (2026-11-30) |
| Módulo 5 (`86`, `96`, `72_code`, `72_labs*`) | traduzido (2026-11-30) |
| Módulo 6 (`87`, `97`, `73_code`, `73_labs*`) | traduzido (2026-11-30) |
| Módulo 7 (`88`, `98`, `74_code`, `74_labs*`) | traduzido (2026-11-30) |
| Notas, capítulos 4–7 e Apêndice A (`c4.js` … `c7.js`, `ca.js`) | traduzidas (2026-11-30) |
| Caderno do aluno e formulário (`notes/editions.js pt-br`) | gerados em pt-BR; PDFs impressos (2026-12-01) |

Verificações na edição pt-BR (2026-11-13): mathscan 0/526; seccheck sem problemas (525 com endereço,
489 com âncora); qa 0 erros, 0 estouros, 16 densas (15 no original; nova: `m2-stable`, legível);
code_check Python 41/41 (MATLAB não verificado); PDF das notas 292 páginas, 0 erros de KaTeX,
414 referências de página, nenhum resto de TeX no texto.

Verificações após M4–M7 (2026-11-30): mathscan 0/526; seccheck sem problemas (525 com endereço, 489 com
âncora); qa 0 erros, 0 estouros, 17 densas (15 no original; novas em relação ao original: `m2-stable` e
`m7-quick`, esta no piso 0.82 como as outras verificações rápidas); labtest sem erros (as leituras dos
laboratórios de M4–M7 são iguais às do original; D e O mostram `arguments=0` e a busca dá 1 resultado
porque o próprio teste procura palavras em inglês); labwalk --smoke sem problemas (102 estados);
textclash 2 colisões, ambas no Módulo 1 (`m1-shift`, `m1-shift-dt`, rótulo "atraso: …"), anteriores a
M4–M7 e legíveis na captura; code_check Python 142/142 (MATLAB não verificado).

PDFs pt-BR (2026-12-01): Notas de Aula 297 páginas (286 no inglês), Caderno do Aluno 96 (96),
Formulário 14 (14); 0 erros de KaTeX, nenhum erro de página, 414/7/12 referências de página; `pdftotext`
sem par `$…$`, sem macro TeX solta e sem página quase vazia; texto dentro das mesmas margens do inglês;
todas as páginas vistas em imagem. A frase de abertura da Parte 1 do formulário foi encurtada para
uma linha, senão o quadro da DTFT ia sozinho para uma página nova. Miniaturas `wb_*_pt.jpg` e
`fr_*_pt.jpg` (mesmas páginas do inglês: caderno p. 8, formulário p. 3) ligadas em
`web/index-pt-br.html`; `SKIP_PYODIDE=1 node web/build-site.js pt-br` monta o site com os 3 PDFs.

A tradução de M4–M7 foi feita por agentes em paralelo, linha por linha, com um verificador estrutural
(código fora das strings idêntico, matemática idêntica, mesmas tags HTML, mesmo número de linhas).
Depois, os termos escolhidos fora do glossário foram unificados (cópia, sobressinal, borda da banda,
pares básicos, regra do encobrimento, “Clique em Próximo”) e registrados no `GLOSSARIO.md`. “Harmônico”
virou “harmônica” em todo o curso, como no livro.

## Pendências

- Revisão humana do português dos Módulos 4–7 (feita por agentes, sem revisão humana).
- `build/src-pt-br/PROBLEMAS-NO-ORIGINAL.md`: 140 possíveis problemas no original relatados pelos
  agentes, sem verificação. Conferir antes de abrir a issue.

- Revisão humana do português, começando pelo Módulo 1.
- Crédito de tradução nos créditos (nome de quem traduziu).
- Conferir no original o `err` do exercício D3-12 ("...lies to the *right* of $t-2$..."), que parece
  estranho como matemática. Foi traduzido como está; se for erro, avisar o professor numa issue.
- Separador decimal: hoje é o ponto, como no original.
- Duas glosas acrescentadas nas notas (`c23.js`): "do inglês *finite/infinite impulse response*" ao
  lado de FIR e IIR. Remover se a tradução tiver de ser estritamente literal.
- Issue no repositório do professor antes da PR.

## Publicação (Vercel)

- O `main` do fork agora tem a edição pt-BR, e o `vercel.json` do fork constrói o site pt-BR
  (`node web/build-site.js pt-br`). O Vercel só publica o `main` (`git.deploymentEnabled`).
- A capa pt-BR é `web/index-pt-br.html`, sem o contador de visitas do professor.
- Para a PR ao professor: não incluir a mudança no `vercel.json`, que é específica deste fork.
