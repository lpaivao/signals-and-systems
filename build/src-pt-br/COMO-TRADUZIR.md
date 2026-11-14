# Como traduzir um arquivo para a edição pt-BR

Cada arquivo desta pasta é uma cópia completa do arquivo de mesmo nome em `build/src/`, com o texto
para o leitor traduzido. `node build/build.js pt-br` usa a cópia daqui no lugar do original e gera
`dist/Sinais_e_Sistemas.html`. Os arquivos em inglês em `build/src/` nunca são alterados.

Leia antes: `GLOSSARIO.md` (nesta pasta). Um termo em inglês tem uma única tradução no curso todo.

## Passo a passo

1. Copie o original: `cp build/src/<arquivo> build/src-pt-br/<arquivo>`.
2. Traduza na cópia, **uma string de cada vez**, com edições exatas. Nunca faça busca e troca em
   massa (regex, sed) no arquivo: ponto e vírgula, barras invertidas e aspas têm papéis diferentes
   em JavaScript e em TeX.
3. Ao terminar: `node --check build/src-pt-br/<arquivo>` e `node build/build.js pt-br`.
4. Registre a versão do original de que a tradução partiu: `node build/i18n.js mark pt-br <arquivo>`.

## O que se traduz

- Todo texto que o leitor vê: `title`, `nav`, `eyebrow`, `text`, `html`, `caption`, `head`, `stem`,
  `parts`, `sol`, `err`, `ask` (`choices`, `why`), `objective`, cartões de revisão, rótulos e
  mensagens dos laboratórios, `aria-label`, `title=` e `alt=` em HTML.
- Palavras dentro de `\text{...}` em TeX (rótulos de eixo, `\underbrace{...}_{\text{nome}}`).
  Mantenha as barras duplicadas do JavaScript (`'\\text{amplitude}'`).
- `keywords:` (usadas na busca): troque por palavras-chave em português, minúsculas. A busca da
  edição pt-BR ignora acentos, então não é preciso repetir a palavra com e sem acento. Mantenha os
  símbolos.
- Programas (páginas de código): comentários, textos impressos (`fprintf`, `disp`, `print`,
  títulos e rótulos de gráfico), `title`, `what`, `try`. Atualize `out` para ficar **exatamente** igual
  ao que o programa traduzido imprime. Não mude nomes de variáveis, funções nem números.

## O que NÃO se traduz

- Matemática: nada dentro de `$...$`, `$$...$$` ou rótulos TeX muda, exceto palavras em `\text{}`.
  Símbolos, sinais, limites, coeficientes e o ponto decimal ficam como estão.
- Identificadores: `id`, chaves de objeto, `key`, `module`, `t:` (tipo de bloco), `kind`, classes CSS,
  atributos `data-*`, nomes de laboratórios (`A`, `B`, …), nomes de arquivos de imagem.
- Strings usadas como lógica no código (comparações, `switch`, chaves de estado). Na dúvida, procure
  onde a string é usada antes de traduzir.
- Comentários de código (`/* ... */`, `//`) em arquivos `.js`: ficam em inglês, para que a
  comparação com o original continue legível.
- `src:` e `budget:` (internos, não aparecem para o aluno) e qualquer referência ao livro (`OW ...`).

## Títulos das soluções e dos cartões

As soluções são separadas em cartões pelos títulos em negrito. Use exatamente estas formas:

| Inglês | Português |
| --- | --- |
| `<b>Given.</b>` | `<b>Dados.</b>` |
| `<b>Find.</b>` | `<b>Pedido.</b>` |
| `<b>Method.</b>` | `<b>Método.</b>` |
| `<b>Solution.</b>`, `<b>Solution — (i).</b>` | `<b>Solução.</b>`, `<b>Solução — (i).</b>` |
| `<b>Check.</b>` | `<b>Verificação.</b>` |
| `<b>Contrast with discrete time.</b>` | `<b>Contraste com o tempo discreto.</b>` |
| `head:'Given'` | `head:'Dados'` |
| `Key result · …` | `Resultado-chave · …` |

## Texto que também é valor lógico

Num laboratório, a mesma palavra pode aparecer na tela e servir de valor no código (`kind==='even'`,
`value=` de um `<option>`, chave de estado). Nesse caso, mantenha o valor e traduza só o rótulo
exibido, por exemplo com um mapa: `${({even:'par',odd:'ímpar'})[kind]}`. Veja `70_labs.js` e
`75_labs_m1.js` traduzidos como referência.

## Conferir as páginas de código

`CODE_SRC=src-pt-br python verify/code_check.py` roda os programas Python dos arquivos de código
traduzidos e compara com `out`. O MATLAB só é verificado se estiver instalado. Se o Matplotlib não
estiver instalado, a verificação falha na importação; nesse caso, use um substituto vazio do
Matplotlib no `PYTHONPATH` (só para conferir os números impressos).

## Referência de estilo

O Módulo 1 traduzido (`82_scenes_m1.js`, `92_drill_m1.js`, `75_labs_m1.js`, `76_code_m1.js`) é a
referência para os outros módulos, como o Módulo 1 é a referência do curso original.

## Estilo

- Português do Brasil, registro técnico da edição brasileira do Oppenheim. Enunciados no imperativo
  ("Calcule", "Determine", "Esboce"). Texto corrido impessoal ou na primeira pessoa do plural.
- Fidelidade: não acrescente nem remova conteúdo, exemplo, passo ou ressalva. Traduza o sentido,
  não palavra por palavra.
- Frases curtas, uma ideia por frase (regra R4 do original). Português tende a ficar 15–25% mais
  longo; nos slides, prefira a forma mais curta que preserve o sentido.
- Não use expressões que revelem o processo de produção ("no PDF", "na fonte", "traduzido de").
- Tipografia: aspas “ ”, travessão — como no original, `&ndash;` e `&mdash;` mantidos.
