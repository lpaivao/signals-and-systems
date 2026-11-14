# Edição pt-BR — andamento

Branch: `pt-br`. `main` é espelho do repositório do professor (huguryildiz/signals-and-systems).
Escopo desta etapa: Módulos 0 a 3 (até Sistemas LIT), a interface e as notas de aula dos capítulos 1 a 3.
Os Módulos 4 a 7 ficam em inglês dentro da edição pt-BR, com aviso nos créditos.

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
cd build && node pw.js ../notes/topdf.js pt-br  # dist/Notas_de_Aula.pdf
cd build && ARTIFACT=Sinais_e_Sistemas.html node pw.js qa.js   # qualquer verificação de navegador
CODE_SRC=src-pt-br python verify/code_check.py  # programas Python traduzidos
```

Nesta máquina: `PW_PATH` aponta para um Playwright de outro projeto
(`C:/Users/lucas/Documents/dellys-gerenciamento/node_modules/playwright`); o Matplotlib não está
instalado, então o `code_check.py` precisa de um substituto vazio do Matplotlib no `PYTHONPATH`.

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

Verificações na edição pt-BR (2026-11-13): mathscan 0/526; seccheck sem problemas (525 com endereço,
489 com âncora); qa 0 erros, 0 estouros, 16 densas (15 no original; nova: `m2-stable`, legível);
code_check Python 41/41 (MATLAB não verificado); PDF das notas 292 páginas, 0 erros de KaTeX,
414 referências de página, nenhum resto de TeX no texto.

## Pendências

- Revisão humana do português, começando pelo Módulo 1.
- Crédito de tradução nos créditos (nome de quem traduziu).
- Conferir no original o `err` do exercício D3-12 ("...lies to the *right* of $t-2$..."), que parece
  estranho como matemática. Foi traduzido como está; se for erro, avisar o professor numa issue.
- Caderno do aluno e formulário em pt-BR: `notes/editions.js` tem os textos fixos no próprio código;
  precisa de um mecanismo de idioma (ou uma cópia) antes de gerar `Caderno_do_Aluno.pdf`.
- Separador decimal: hoje é o ponto, como no original.
- Duas glosas acrescentadas nas notas (`c23.js`): "do inglês *finite/infinite impulse response*" ao
  lado de FIR e IIR. Remover se a tradução tiver de ser estritamente literal.
- Issue no repositório do professor antes da PR.

## Publicação (Vercel)

- O `main` do fork agora tem a edição pt-BR, e o `vercel.json` do fork constrói o site pt-BR
  (`node web/build-site.js pt-br`). O Vercel só publica o `main` (`git.deploymentEnabled`).
- A capa pt-BR é `web/index-pt-br.html`, sem o contador de visitas do professor.
- Para a PR ao professor: não incluir a mudança no `vercel.json`, que é específica deste fork.
