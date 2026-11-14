/* ==========================================================================
   Closing synthesis and conventions
   ========================================================================== */
(function(){
const P = PLOT, C = P.COL;

const SC = [

{ id:'end-synth', module:'Synthesis', nav:'Síntese final', title:'Uma única linha de raciocínio', src:'pp. 2–88',
  objective:'Resumir como se ligam sinais, sistemas LIT, transformadas e amostragem.',
  keywords:'sintese final fio condutor convolucao fourier transformada amostragem', steps:2, blocks:[
  {t:'eyebrow', text:'Síntese · Módulos 0–7', src:'pp. 2–88'},
  {t:'title', text:'As Ligações entre as Ideias Principais'},
  {t:'cols', ratio:'c-7-5', left:[
    {t:'fig', svg:()=>{
      const W=1080,H=545,g=[];
      const steps=[
        ['Um sinal é uma função','x(t),\\;x[n]'],
        ['Ele se decompõe em impulsos','x[n]=\\sum_k x[k]\\,\\delta[n-k]'],
        ['Um sistema leva sinais em sinais','y=S\\{x\\}'],
        ['Linear e invariante no tempo','\\text{as duas que importam}'],
        ['então uma função o descreve','h(t),\\;h[n]'],
        ['e uma operação calcula a saída','y=x*h'],
        ['Uma exponencial passa sem mudar de forma','e^{st}\\to H(s)\\,e^{st}'],
        ['então decompomos em exponenciais','\\text{série, depois transformada}'],
        ['e a convolução vira um produto','Y=X\\cdot H'],
        ['A amostragem replica o espectro','X_p=\\tfrac{1}{T}\\sum_k X\\bigl(j(\\omega-k\\omega_s)\\bigr)']
      ];
      steps.forEach((s,i)=>{
        const y=34+i*50;
        g.push(`<line x1="34" y1="${y-16}" x2="${W-20}" y2="${y-16}" stroke="${C.grid}"/>`);
        g.push(`<text x="0" y="${y+3}" font-size="12" font-family="ui-monospace,monospace" letter-spacing="1.6" fill="${C.slate}">${i<9?'0':''}${i+1}</text>`);
        g.push(`<text x="46" y="${y+4}" font-size="19" font-family="Georgia,serif" fill="${C.ink}">${s[0]}</text>`);
        g.push(P.texName(s[1],{xRight:W-20, baseline:y+4, size:15.5, color:C.coral, figW:W}));
        if(i<steps.length-1) g.push(`<line x1="12" y1="${y+12}" x2="12" y2="${y+32}" stroke="${C.ruleStrong}" stroke-width="1" stroke-dasharray="1 5"/>`);
      });
      return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="Inter,-apple-system,sans-serif">${g.join('')}</svg>`;
    }}
  ], right:[
    {t:'sub', text:'Como escolher o domínio'},
    {t:'body', html:`<p>Use o <b>domínio do tempo</b> quando a entrada é curta ou definida por partes, quando se pede um único valor da saída, ou quando o sistema não é LIT e a convolução não se aplica.</p>
      <p>Use o <b>domínio da frequência</b> quando a entrada é periódica ou longa, quando a pergunta é quais componentes de frequência permanecem, ou quando a convolução no tempo exigiria mais de uns três casos. Use a série de Fourier para um sinal periódico e a transformada de Fourier para um sinal aperiódico. Use colchetes quando o tempo é discreto.</p>`},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'warn', head:'Equívocos a evitar', html:'Confundir energia com potência · aplicar deslocamento e mudança de escala na ordem errada · supor que toda senoide de tempo discreto é periódica · classificar um sistema sem um teste formal · esquecer a reflexão na convolução · chamar a transformada direta de “síntese” · perder o $2\\pi$ do peso de um impulso · desenhar o espectro de tempo discreto em um só período · tomar a replicação e o aliasing como um mesmo evento.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'ok', head:'Resultado central', html:'Uma única resposta ao impulso descreve completamente um sistema linear invariante no tempo. A saída é calculada pela convolução com $h$ no tempo ou pela multiplicação por $H$ na frequência. A série e a transformada de Fourier dão a representação em frequência, e o teorema da amostragem diz quando as amostras discretas a preservam.'}]}
  ]}
]},

{ id:'end-conventions', module:'Synthesis', nav:'Convenções e símbolos', title:'Convenções usadas em todo o curso', src:'—',
  objective:'Reunir num só lugar as convenções de que o leitor precisa.',
  keywords:'convencoes notacao sinc transformada energia normalizada unidade imaginaria', steps:0, blocks:[
  {t:'eyebrow', text:'Referência'},
  {t:'title', text:'Convenções e Símbolos do Curso'},
  {t:'cols', ratio:'c-6-6', left:[
    {t:'wex', rows:[
      ['Energia e potência','Normalizadas: a resistência é tomada como $1\\ \\Omega$, então a potência é $|x|^{2}$ e a energia é sua integral ou soma.'],
      ['Unidade imaginária','$j$, com $j^{2}=-1$.'],
      ['Frequência angular','$\\omega$ em rad/s no tempo contínuo e em rad/amostra no tempo discreto. A frequência em hertz é escrita por extenso quando usada.'],
      ['Parênteses e colchetes','Parênteses para o tempo contínuo, $x(t)$. Colchetes para o tempo discreto, $x[n]$, com $n$ inteiro.'],
      ['Convolução','$*$. Aplica-se apenas a sistemas lineares e invariantes no tempo.']
    ]}
  ], right:[
    {t:'sub', text:'Transformadas (usadas a partir do Módulo 4)'},
    {t:'eq', size:'sm', tex:'X(j\\omega)=\\int_{-\\infty}^{\\infty}x(t)e^{-j\\omega t}\\,\\d t,\\qquad x(t)=\\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}X(j\\omega)e^{j\\omega t}\\,\\d\\omega'},
    {t:'eq', size:'sm', tex:'X(e^{j\\omega})=\\sum_{n=-\\infty}^{\\infty}x[n]e^{-j\\omega n},\\qquad x[n]=\\frac{1}{2\\pi}\\int_{2\\pi}X(e^{j\\omega})e^{j\\omega n}\\,\\d\\omega'},
    {t:'note', kind:'def', head:'sinc', html:'Não normalizada: $\\operatorname{sinc}(\\theta)=\\dfrac{\\sin\\theta}{\\theta}$. A convenção é repetida onde a sinc aparece.'},
    {t:'note', kind:'def', head:'Amostragem', html:'Uma taxa é angular, a menos que seja dada em hertz: $\\omega_s=2\\pi/T$ rad/s e $f_s=1/T$ Hz. O teorema da amostragem é enunciado com desigualdade estrita, $\\omega_s>2\\omega_M$.'},
    {t:'instr', head:'INSTRUCTOR-ONLY · provenance', html:'Artifact v1.8 — Modules 0–7, twelve laboratories, and 210 open-ended practice questions, D1–D7, thirty to a module. The contents carries a chapter, section and scene address for every scene, and an anchor into the course textbook where a counterpart exists; both are declared once in 89_sections.js and checked by seccheck.js. Every module closes with its questions, one to a screen. Every number a solution states in its Check step is re-derived independently: 913 checks over the drills, 50 over Modules 1 to 3 and 26 over the Fourier properties of Modules 4 to 6. Source pages 2–88 are mapped scene by scene in the coverage matrix. Confirmed issues in the source material are recorded as A-09 … A-104 in the continuous ledger, and each one is stated in the artifact at the point where it occurs, in the artifact\'s own voice. Coverage matrix, traceability and the ledger are held outside the student build.'}
  ]}
]}

];
window.SCENES_END = SC;
})();
