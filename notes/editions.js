/* Builds the three document editions that sit beside the lecture notes.

   All three are generated from the content the artifact already carries — the
   exam drills, the glossary and the conventions manifest — so a question id
   means the same thing in every edition, and nothing here is a second copy of
   anything that would have to be kept in step by hand.

     Student_Workbook.html    every question, no answers and no solutions
     Instructor_Solutions.html every question with its full solution, plus provenance
     Formula_Reference.html   the conventions, the summary of formulas, the glossary
     PDF_VERSIONS.md          the version history of the PDFs, as a table

   The renderer, the stylesheet and the KaTeX build are the ones the lecture notes
   use, so the four documents are one typographic family.

     cd notes && node editions.js     ->  ../dist/*.html
     cd build && node pw.js ../notes/topdf.js   renders every one of them to PDF   */
const fs = require('fs'), path = require('path');
/* `node editions.js pt-br` builds the translated workbook and formula reference:
   a file in build/src-pt-br/ or notes/src-pt-br/ takes the place of the English
   one, and T(en, pt) picks the fixed text. With no argument, everything as before. */
const LOCALE = process.argv[2] || '';
if (LOCALE && LOCALE !== 'pt-br') throw new Error('unknown locale ' + LOCALE);
const PT = LOCALE === 'pt-br';
const T = (en, pt) => PT ? pt : en;
const tr = (dir, p) => { const q = PT && path.join(dir.replace(/src$/, 'src-' + LOCALE), p);
  return q && fs.existsSync(q) ? q : path.join(dir, p); };
const S = p => fs.readFileSync(PT ? tr(path.join(__dirname, 'src'), p.replace(/^src\//, '')) : path.join(__dirname, p), 'utf8');
const B = path.join(__dirname, '..', 'build', 'src');
const R = p => fs.readFileSync(tr(B, p), 'utf8');
const g = s => s.replace(/<\/script>/gi, '<\\/script>');

/* the exam drills and the glossary, loaded the way the artifact loads them */
const DRILL_FILES = fs.readdirSync(B).filter(f => /^9[2-8]_drill_m\d\.js$/.test(f)).sort();

const doc = (title, builder, extra = '') => `<!DOCTYPE html><html lang="${T('en','pt-BR')}"><head><meta charset="utf-8">
<meta name="author" content="Hüseyin Uğur Yıldız"><meta name="license" content="Course content: CC BY-NC-SA 4.0; software: MIT License">
<title>${title}</title>
<style>${R('20_katex.css')}</style>
<style>${S('src/notes.css')}</style>
<style>
.qcard{ break-inside:avoid; margin:0 0 13pt; }
.qcard .qh{ font-family:var(--mono); font-size:8.2pt; letter-spacing:.16em; text-transform:uppercase;
  color:var(--slate); margin-bottom:3pt; }
/* The frame must not rewrite the mathematics a type name carries: uppercase
   would turn a_k into A_K and the tracking would pull an expression apart
   glyph by glyph. Both are reset inside the typeset subtree. */
.qcard .qh .katex{ text-transform:none; letter-spacing:normal; font-size:1.05em; }
.qcard .opts{ margin:5pt 0 0 0; padding:0; list-style:none; }
.qcard .opts li{ margin:2.5pt 0 2.5pt 14pt; text-indent:-14pt; }
.qcard .opts li b{ font-family:var(--mono); font-size:8.6pt; color:var(--slate); }
.qcard .key{ border-left:2px solid var(--accent); padding-left:8pt; margin-top:6pt; }
.qcard .why{ margin-top:4pt; }
.workspace{ border:1px dashed var(--rule2); height:58pt; margin-top:6pt; border-radius:2px; }
/* The worked solution as information cards, the print form of the artifact's
   slide card: a tinted panel with a coloured left edge and a filled tab. */
.qcard.sol{ break-inside:auto; }
.qcard.sol > .qh, .qcard.sol > p, .qcard.sol > .opts{ break-after:avoid; }
.sblk{ --c:var(--slate); margin:8pt 0 0; break-inside:avoid; }
.sblk.ok{ --c:var(--out); } .sblk.warn{ --c:#8A5E12; } .sblk.err{ --c:var(--err); }
.sblk > .tab{ display:inline-block; padding:1.6pt 7pt 1.4pt; background:var(--c); color:#fff;
  border-radius:2px 2px 0 0; font-family:var(--mono); font-size:7.4pt; font-weight:600;
  letter-spacing:.12em; text-transform:uppercase; white-space:nowrap; line-height:1.35; }
.sblk > .tab .katex{ text-transform:none; letter-spacing:normal; }
.scard{ padding:7pt 10pt 6pt; border:0.6pt solid var(--rule2); border-left:2.2pt solid var(--c);
  border-radius:0 2px 2px 2px; background:color-mix(in srgb, var(--c) 4%, #fff); }
.sblk.err .scard{ background:color-mix(in srgb, var(--err) 7%, #fff); }
.scard .nsep{ height:0; border-top:0.6pt solid var(--rule2); margin:5pt 0 4pt; }
.scard .fig, .scard figure{ margin-bottom:0; }
</style></head><body><div id="doc"></div>
<script>${g(R('30_katex.js'))}</script>
<script>${g(R('60_plot.js'))}</script>
<script>${g(S('src/render.js'))}</script>
<script>${g(R('80_content_core.js'))}</script>
${DRILL_FILES.map(f => `<script>${g(R(f))}</script>`).join('\n')}
${extra}
<script>${builder}</script>
</body></html>`;

const MODULE_TITLE = `const MT = Object.fromEntries(CONTENT.MODULES.map(m=>[m.id,m.title]));`;
const GROUP = `const BY = {};
  CONTENT.DRILL.forEach(q=>{ (BY[q.module] = BY[q.module] || []).push(q); });
  const MODS = CONTENT.MODULES.map(m=>m.id).filter(id=>BY[id]);`;

/* ---------------------------------------------------------------- workbook */
const workbook = `
${MODULE_TITLE}${GROUP}
const B = [
 {t:'cover', kicker:'${T('Signals and Systems','Sinais e Sistemas')}', text:'${T('Signals, Systems and<br>Frequency-Domain Analysis','Sinais, Sistemas e<br>Análise no Domínio da Frequência')}', sub:'${T('Student Workbook','Caderno do Aluno')}', foot:CONTENT.DRILL.length + '${T(' questions &middot; Modules 1&ndash;7',' exercícios &middot; Módulos 1&ndash;7')}'},
 {t:'page'},
 {t:'h1', text:'${T('Contents','Sumário')}', rule:false},
 {t:'p', lead:true, text:'${T('Every question in the course, with no answer and no solution. Work each one on the page, then check it against the artifact or against the instructor edition.','Todos os exercícios do curso, sem resposta e sem solução. Resolva cada um na página e depois confira com o material interativo, que traz a solução detalhada.')}'},
 {t:'toc', items: MODS.map(id=>[id.replace('M',''), MT[id], BY[id].length + '${T(' questions',' exercícios')}'])},
 {t:'h3', text:'${T('How to use it','Como usar')}'},
 {t:'p', text:'${T('The questions are in the order the course meets them, and each has a stable question number. Only the statement and its lettered parts are printed; the reasoning stays for you to supply. The question numbers are shared with every other edition, so D5-04 is the same question in the artifact, in this workbook and in the instructor solutions.','Os exercícios seguem a ordem em que o curso trata os assuntos, e cada um tem um número fixo. Só o enunciado e as partes com letra são impressos; o raciocínio fica por sua conta. Os números são os mesmos em todas as edições: D5-04 é o mesmo exercício no material interativo e neste caderno.')}'},
 {t:'page'}
];
MODS.forEach((id,i)=>{
  B.push({t:'h1', num:'${T('MODULE ','MÓDULO ')}' + id.replace('M',''), text: MT[id]});
  B.push({t:'p', lead:true, text:${PT
    ? "BY[id].length + ' exercícios sobre ' + MT[id].charAt(0).toLowerCase() + MT[id].slice(1) + '. Escreva o raciocínio no espaço abaixo de cada um.'"
    : "BY[id].length + ' questions on ' + MT[id].toLowerCase() + '. Write your reasoning in the space under each one.'"}});
  BY[id].forEach(q=>{
    B.push({t:'raw', html:'<div class="qcard"><div class="qh">' + q.id + '</div>'});
    B.push({t:'p', text:q.stem});
    if(q.figure) B.push({t:'fig', svg:q.figure});
    B.push({t:'raw', html:'<ul class="opts">' + (q.parts||[]).map((o,k)=>
      '<li><b>' + 'abcde'[k] + ')</b>&nbsp; ' + renderInline(o) + '</li>').join('') + '</ul>'});
    B.push({t:'raw', html:'<div class="workspace"></div></div>'});
  });
  if(i < MODS.length-1) B.push({t:'page'});
});
B.push({t:'colophon', doc:'${T('Student Workbook','Caderno do Aluno')}'});
renderNotes(B, document.getElementById('doc'));`;

/* The worked solution is one string of <b>Head.</b> sections (R7). It is
   printed as cards, as the artifact draws it: Given with Find under a hairline,
   Method, one green card per solved part, Check, and the common error. */
function solParts(sol){
  const parts = [];
  sol.split(/(?:<br>)?<b>(Given|Find|Method|Solution(?: — [^<]*)?|Check|Contrast with discrete time)\.<\/b>\s*/)
    .forEach((s,i,a)=>{ if(i%2) parts.push({head:s, html:a[i+1].replace(/(<br>\s*)+$/,'')}); });
  return parts;
}

/* ------------------------------------------------------ instructor solutions */
const solutions = `
${solParts.toString()}
const card = (kind, head, html) => '<div class="sblk ' + kind + '"><span class="tab">' + renderInline(head) + '</span><div class="scard">' + renderInline(html);
${MODULE_TITLE}${GROUP}
const B = [
 {t:'cover', kicker:'Signals and Systems', text:'Signals, Systems and<br>Frequency-Domain Analysis', sub:'Instructor Solutions', foot:'Instructor edition'},
 {t:'page'},
 {t:'h1', text:'Contents', rule:false},
 {t:'p', lead:true, text:'Every question with its worked solution, the error it is built to catch, and a teaching note. Not for distribution to students.'},
 {t:'box', kind:'warn', hd:'Instructor edition', html:'This document prints the worked solution and the source pages behind every question. The student workbook contains the same questions with none of it. Question ids are shared, so a number quoted in class resolves in either document.'},
 {t:'toc', items: MODS.map(id=>[id.replace('M',''), MT[id], BY[id].length + ' questions'])},
 {t:'page'}
];
MODS.forEach((id,i)=>{
  B.push({t:'h1', num:'MODULE ' + id.replace('M',''), text: MT[id]});
  BY[id].forEach(q=>{
    B.push({t:'raw', html:'<div class="qcard sol"><div class="qh">' + q.id +
      (q.src ? ' &middot; ref ' + q.src : '') + '</div>'});
    B.push({t:'p', text:q.stem});
    if(q.figure) B.push({t:'fig', svg:q.figure});
    B.push({t:'raw', html:'<ul class="opts">' + (q.parts||[]).map((o,k)=>
      '<li><b>' + 'abcde'[k] + ')</b>&nbsp; ' + renderInline(o) + '</li>').join('') + '</ul>'});
    const parts = solParts(q.sol||'');
    const lastOk = parts.map(p=>p.head.startsWith('Solution')).lastIndexOf(true);
    B.push({t:'raw', html:card('def','Given', parts.filter(p=>p.head==='Given'||p.head==='Find').map(p=>p.html).join('<div class="nsep"></div>')) + '</div></div>'});
    parts.forEach((p,k)=>{
      if(p.head==='Given'||p.head==='Find') return;
      const kind = p.head.startsWith('Solution') ? 'ok' : p.head==='Contrast with discrete time' ? 'warn' : 'def';
      B.push({t:'raw', html:card(kind, p.head, p.html)});
      if(k===lastOk && q.figSol) B.push({t:'fig', svg:q.figSol});
      B.push({t:'raw', html:'</div></div>'});
    });
    if(q.err) B.push({t:'raw', html:card('err','Common error', q.err) + '</div></div>'});
    if(q.teach) B.push({t:'raw', html:'<div class="why"><b>Teaching note.</b> ' + renderInline(q.teach) + '</div>'});
    B.push({t:'raw', html:'</div>'});
  });
  if(i < MODS.length-1) B.push({t:'page'});
});
B.push({t:'colophon', doc:'Instructor Solutions'});
renderNotes(B, document.getElementById('doc'));`;

/* -------------------------------------------------------- formula reference */
const reference = `
const B = [
 {t:'cover', kicker:'${T('Signals and Systems','Sinais e Sistemas')}', text:'${T('Signals, Systems and<br>Frequency-Domain Analysis','Sinais, Sistemas e<br>Análise no Domínio da Frequência')}', sub:'${T('Formula and Notation Reference','Formulário e Notação')}', foot:'${T('Conventions &middot; formulas &middot; notation','Convenções &middot; fórmulas &middot; notação')}'},
 {t:'page'},
 {t:'h1', text:'${T('Contents','Sumário')}', rule:false},
 {t:'p', lead:true, text:'${T('The conventions used throughout the course, every formula it establishes, and every symbol it defines. Nothing here is derived; the derivations are in the lecture notes.','As convenções usadas em todo o curso, todas as fórmulas que ele estabelece e todos os símbolos que ele define. Nada aqui é deduzido; as deduções estão nas notas de aula.')}'},
 {t:'toc', items:[['1','${T('Conventions','Convenções')}','${T('Units, brackets, the imaginary unit, sinc, sampling, and the two transform pairs.','Unidades, parênteses e colchetes, a unidade imaginária, sinc, amostragem e os dois pares de transformadas.')}',''],
   ['2','${T('Summary of formulas','Resumo das fórmulas')}','${T('Everything the course establishes, in the order it establishes it.','Tudo o que o curso estabelece, na ordem em que estabelece.')}',''],
   ['3','${T('Notation','Notação')}','${T('Every symbol the course defines.','Todos os símbolos que o curso define.')}','']]},
 {t:'h3', text:'${T('How to read it','Como ler')}'},
 {t:'p', text:'${T('Part 1 states the conventions and the two transform pairs. Part 2 is the summary of formulas, in the order the course establishes them. Part 3 defines every symbol. Nothing here is derived: where a result needs an argument, the argument is in the lecture notes chapter named beside it.','A Parte 1 enuncia as convenções e os dois pares de transformadas. A Parte 2 é o resumo das fórmulas, na ordem em que o curso as estabelece. A Parte 3 define cada símbolo. Nada aqui é deduzido: quando um resultado precisa de um argumento, o argumento está no capítulo das notas de aula indicado ao lado.')}'},
 {t:'page'},
 {t:'h1', num:'${T('PART 1','PARTE 1')}', text:'${T('Conventions','Convenções')}'},
 {t:'p', lead:true, text:'${T('These hold everywhere in the course, without local variation. Where a result depends on one of them, it is restated at that point rather than assumed.','Valem em todo o curso, sem variação local. Quando um resultado depende de uma delas, ela é repetida naquele ponto em vez de ser pressuposta.')}'},
 {t:'table', head:['${T('Convention','Convenção')}','${T('Statement','Enunciado')}'], rows:${PT ? `[
   ['Energia e potência','Normalizadas: a resistência é tomada como $1\\\\ \\\\Omega$, então a potência instantânea é $|x|^{2}$ e a energia é sua integral ou soma.'],
   ['Unidade imaginária','$j$, com $j^{2}=-1$.'],
   ['Frequência angular','$\\\\omega$ em rad/s no tempo contínuo e em rad/amostra no tempo discreto. Uma frequência em hertz é indicada como tal, e $\\\\omega=2\\\\pi f$.'],
   ['Parênteses e colchetes','Parênteses para o tempo contínuo, $x(t)$. Colchetes para o tempo discreto, $x[n]$, com $n$ inteiro.'],
   ['Convolução','$*$. Aplica-se apenas a sistemas lineares e invariantes no tempo.'],
   ['sinc','Não normalizada, $\\\\operatorname{sinc}(\\\\theta)=\\\\sin\\\\theta/\\\\theta$, com zeros em $\\\\theta=\\\\pm k\\\\pi$. A convenção é repetida onde a sinc aparece.'],
   ['Amostragem','$\\\\omega_s=2\\\\pi/T$ rad/s e $f_s=1/T$ Hz. O teorema da amostragem é enunciado com desigualdade estrita, $\\\\omega_s>2\\\\omega_M$.']
 ]},
 {t:'eqbox', cap:'O par da transformada de Fourier de tempo contínuo',
  tex:['X(j\\\\omega)=\\\\int_{-\\\\infty}^{\\\\infty}x(t)e^{-j\\\\omega t}\\\\,dt',
       'x(t)=\\\\frac{1}{2\\\\pi}\\\\int_{-\\\\infty}^{\\\\infty}X(j\\\\omega)e^{j\\\\omega t}\\\\,d\\\\omega'],
  after:'A primeira é a equação de análise e a segunda, a equação de síntese. O fator $\\\\frac{1}{2\\\\pi}$ pertence à síntese.'},
 {t:'eqbox', cap:'O par da transformada de Fourier de tempo discreto',
  tex:['X(e^{j\\\\omega})=\\\\sum_{n=-\\\\infty}^{\\\\infty}x[n]e^{-j\\\\omega n}',
       'x[n]=\\\\frac{1}{2\\\\pi}\\\\int_{2\\\\pi}X(e^{j\\\\omega})e^{j\\\\omega n}\\\\,d\\\\omega'],
  after:'A integral de síntese percorre um período, porque o espectro se repete a cada $2\\\\pi$.'},
 {t:'page'},
 {t:'h1', num:'PARTE 2', text:'Resumo das fórmulas'},
 {t:'p', lead:true, text:'Tudo o que o curso estabelece, na ordem em que estabelece.'}` : `[
   ['Energy and power','Normalised: the resistance is taken as $1\\\\ \\\\Omega$, so instantaneous power is $|x|^{2}$ and energy is its integral or sum.'],
   ['Imaginary unit','$j$, with $j^{2}=-1$.'],
   ['Angular frequency','$\\\\omega$ in rad/s in continuous time and rad/sample in discrete time. A frequency in hertz is written out as such, and $\\\\omega=2\\\\pi f$.'],
   ['Brackets','Round brackets for continuous time, $x(t)$. Square brackets for discrete time, $x[n]$, where $n$ is an integer.'],
   ['Convolution','$*$. It applies only to systems that are both linear and time invariant.'],
   ['sinc','Unnormalised, $\\\\operatorname{sinc}(\\\\theta)=\\\\sin\\\\theta/\\\\theta$, with zeros at $\\\\theta=\\\\pm k\\\\pi$. The convention is restated wherever sinc is used.'],
   ['Sampling','$\\\\omega_s=2\\\\pi/T$ rad/s and $f_s=1/T$ Hz. The sampling theorem is stated with a strict inequality, $\\\\omega_s>2\\\\omega_M$.']
 ]},
 {t:'eqbox', cap:'The continuous-time Fourier transform pair',
  tex:['X(j\\\\omega)=\\\\int_{-\\\\infty}^{\\\\infty}x(t)e^{-j\\\\omega t}\\\\,dt',
       'x(t)=\\\\frac{1}{2\\\\pi}\\\\int_{-\\\\infty}^{\\\\infty}X(j\\\\omega)e^{j\\\\omega t}\\\\,d\\\\omega'],
  after:'The first is the analysis equation and the second the synthesis equation. The factor $\\\\frac{1}{2\\\\pi}$ belongs to synthesis.'},
 {t:'eqbox', cap:'The discrete-time Fourier transform pair',
  tex:['X(e^{j\\\\omega})=\\\\sum_{n=-\\\\infty}^{\\\\infty}x[n]e^{-j\\\\omega n}',
       'x[n]=\\\\frac{1}{2\\\\pi}\\\\int_{2\\\\pi}X(e^{j\\\\omega})e^{j\\\\omega n}\\\\,d\\\\omega'],
  after:'The synthesis integral runs over one period, because the spectrum repeats every $2\\\\pi$.'},
 {t:'page'},
 {t:'h1', num:'PART 2', text:'Summary of formulas'},
 {t:'p', lead:true, text:'Everything the course establishes, in the order it establishes it.'}`}
];
/* Appendix A of the lecture notes is this part, verbatim: one source, not two. */
const APP = CA.slice(CA.findIndex(b=>b.t==='h1' && /${T('APPENDIX','APÊNDICE')}/.test(b.num||'')) + 1);
B.push.apply(B, APP.filter(b=>b.t!=='title'));
B.push({t:'page'});
B.push({t:'h1', num:'${T('PART 3','PARTE 3')}', text:'${T('Notation','Notação')}'});
B.push({t:'p', lead:true, text:'${T('Every symbol the course defines, with the chapter that defines it. A symbol is never reused for a second meaning.','Todos os símbolos que o curso define, com o capítulo que os define. Nenhum símbolo é reutilizado com um segundo significado.')}'});
B.push({t:'table', head:['${T('Symbol','Símbolo')}','${T('Meaning','Significado')}'], rows: Object.keys(CONTENT.GLOSS).map(k=>{
  const e = CONTENT.GLOSS[k];
  return ['$' + (e.s||'').replace(/\\$/g,'') + '$', e.d||''];
})});
B.push({t:'colophon', doc:'${T('Formula and Notation Reference','Formulário e Notação')}'});
renderNotes(B, document.getElementById('doc'));`;

const OUT = path.join(__dirname, '..', 'dist');
fs.mkdirSync(OUT, { recursive: true });
const write = (name, html) => {
  fs.writeFileSync(path.join(OUT, name), html);
  console.log(name.padEnd(30), (html.length / 1048576).toFixed(2) + ' MB');
};
if (PT) {
  /* the pt-BR edition publishes the workbook and the formula reference; the
     instructor solutions and the version table stay with the English edition */
  write('Caderno_do_Aluno.html', doc('Sinais e Sistemas — Caderno do Aluno', workbook));
  write('Formulario.html', doc('Sinais e Sistemas — Formulário e Notação', reference,
    `<script>${g(S('src/ca.js'))}</script>`));
  return;
}
write('Student_Workbook.html', doc('Signals and Systems — Student Workbook', workbook));
write('Instructor_Solutions.html', doc('Signals and Systems — Instructor Solutions', solutions));
write('Formula_Reference.html', doc('Signals and Systems — Formula and Notation Reference', reference,
  `<script>${g(S('src/ca.js'))}</script>`));

/* The version history of the PDFs, as a table beside them. The rows are read
   from DOC_HISTORY in render.js, the list each PDF prints on its last page, so
   the two cannot disagree. */
const HIST = require('vm').runInNewContext(
  S('src/render.js').match(/window\.DOC_HISTORY\s*=\s*(\[[\s\S]*?\]);/)[1]);
write('PDF_VERSIONS.md', '# PDF version history\n\n' +
  'Applies to Lecture_Notes.pdf, Student_Workbook.pdf, Instructor_Solutions.pdf and Formula_Reference.pdf. Newest first.\n\n' +
  '| Version | Date | Description |\n| --- | --- | --- |\n' +
  HIST.map(r => '| ' + r.join(' | ') + ' |').join('\n') + '\n');
