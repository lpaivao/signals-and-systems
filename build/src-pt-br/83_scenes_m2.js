/* ==========================================================================
   Module 2 — Systems and Their Properties   [Source: 11–14]
   ========================================================================== */
(function(){
const P = PLOT, C = P.COL;
const disc=(f,a,b)=>{const o=[];for(let n=Math.ceil(a);n<=b;n++)o.push([n,f(n)]);return o;};
const num=v=>String(Math.round(v*100)/100);
/* A figure played in frames that highlights one group at a time: group g is
   fully drawn at frame g (and at frame 0, where every group is), faded
   otherwise, with the opacity eased between neighbouring frames. */
const groupOp=(k,g)=>{ const at=i=>(i===0||i===g)?1:0.18, i0=Math.floor(k), i1=Math.ceil(k);
  return at(i0)+(at(i1)-at(i0))*(k-i0); };
const inner=s=>s.replace(/^<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'');
/* A drawing placed at height y inside a larger figure, as a nested svg rather
   than a translated group, so its labels and lines share one coordinate frame.
   The inline size outweighs the figure.fig svg rule, which would stretch it. */
const place=(svg,y,w,h)=>svg.replace('<svg ',`<svg x="0" y="${y}" width="${w}" height="${h}" overflow="visible" style="width:${w}px;height:${h}px;overflow:visible" `);
const PJ=()=>P.labelScale()>1;
/* ---- everyday systems, one gallery slide at the end of the teaching
       sections. The traces are schematic; each keeps the property it shows.
       A figure with two traces carries its legend as a third entry. */
const EXO = o => Object.assign({w:520,h:250,pad:{l:60,r:26,t:24,b:40},ytarget:3}, o);
function realGallery(cfg){
  return { id:cfg.id, module:'M2', nav:cfg.nav, title:cfg.title, src:cfg.src,
    objective:cfg.objective, keywords:cfg.keywords,
    budget:cfg.budget||'A gallery of four everyday systems; each figure is one example.',
    slide:true, steps:cfg.notes.length-1, blocks:[
    {t:'eyebrow', text:cfg.eyebrow, src:cfg.src},
    {t:'title', text:cfg.title},
    {t:'cols', ratio:'c-8-4', fill:true, left:[
      {t:'grid', cols:2, gap:'18px 22px', items:cfg.figs.map(([svg,cap,lg])=>
        [{t:'fig', frame:true, svg, caption:cap}].concat(lg?[{t:'legend', items:lg}]:[]))}
    ], right:(cfg.photos ? [{t:'grid', cols:cfg.photos.length, gap:'12px 14px', items:cfg.photos.map(([k,alt,cap])=>
        [{t:'fig', svg:()=>`<img class="photo" src="${IMG[k]}" alt="${alt}">`, caption:cap}])}] : [])
      .concat(cfg.notes.map((n,i)=>i ? {t:'reveal', at:i, items:[n]} : n))}
  ]};
}

const REAL_SYSTEMS = realGallery({ id:'m2-real-systems', nav:'Sistemas ao nosso redor',
  title:'Sistemas ao Nosso Redor', eyebrow:'Módulo 2 · Sistemas na prática', src:'pp. 11–14',
  objective:'Associar as seis propriedades a sistemas que os alunos encontram todos os dias.',
  keywords:'exemplos circuito RC overdrive saturacao ceifamento poupanca conta eco memoria linear estavel',
  photos:[['m2_rc','Um resistor e um capacitor numa protoboard, com uma ponta de prova','Um circuito RC lembra o passado por meio do capacitor.'],['m2_overdrive','Um pedal de overdrive de guitarra no chão de um palco','Um pedal de overdrive ceifa o sinal da guitarra a cada instante.']],
  figs:[
    [()=>{ const a=P.Axes(EXO({xr:[-1,5],yr:[-0.8,9],xlabel:'t\\;(\\text{ms})',ylabel:'v(t)\\;(\\text{V})',xstep:1}));
      a.curve(t=>t>=0?5:0,{color:C.in,dash:'9 6'});
      a.curve(t=>t>=0?5*(1-Math.exp(-t)):0,{color:C.out});
      return a.svg(); }, 'Um circuito RC suaviza uma fonte chaveada, $v_C(t)=5\\,(1-e^{-t/\\tau})$: causal, com memória.',
      [['in','$v_s(t)$',true],['out','$v_C(t)$']]],
    [()=>{ const a=P.Axes(EXO({xr:[0,2],yr:[-2.4,3.6],xlabel:'t\\;(\\text{ms})',ylabel:'v(t)\\;(\\text{V})',xstep:0.5}));
      a.curve(t=>1.5*Math.sin(2*Math.PI*t),{color:C.in,dash:'9 6',n:900});
      a.curve(t=>Math.tanh(3*Math.sin(2*Math.PI*t)),{color:C.out,n:900});
      return a.svg(); }, 'Um overdrive de guitarra achata os picos, $y(t)=\\tanh\\bigl(2x(t)\\bigr)$: sem memória, não linear.',
      [['in','$x(t)$',true],['out','$y(t)$']]],
    [()=>{ const y=[]; let prev=0; for(let n=0;n<=24;n++){ prev=1.01*prev+100; y.push([n,prev]); }
      const a=P.Axes(EXO({xr:[-1,25],yr:[0,3400],xlabel:'n\\;(\\text{mês})',ylabel:'y[n]\\;(\\text{EUR})',xstep:6}));
      a.stem([[-1,0]].concat(y),{color:C.out,r:3});
      return a.svg(); }, 'Poupança com 1 % ao mês, $y[n]=1.01\\,y[n-1]+x[n]$: um depósito de 100 por mês cresce sem limite.'],
    [()=>{ const a=P.Axes(EXO({xr:[-2,14],yr:[-0.2,1.3],xlabel:'n\\;(\\text{ms})',ylabel:'y[n]\\;(\\text{V})',xstep:4}));
      a.stem(disc(n=>n===0?1:n===8?0.6:0,-2,14),{color:C.out});
      return a.svg(); }, 'Um eco digital transforma um clique em dois pulsos, $y[n]=x[n]+0.6\\,x[n-8]$: linear, invariante no tempo.']
  ],
  notes:[
    {t:'note', kind:'def', head:'Propriedades na prática', html:'O circuito RC e o eco são lineares e invariantes no tempo. O overdrive é sem memória, mas não é linear.'},
    {t:'note', kind:'warn', head:'Só aproximadamente', html:'Um amplificador só é linear até ceifar. Um circuito que esquenta é apenas quase invariante no tempo.'}
  ]});

/* Small sketches for the summary and project cards. Both pages are navy, so
   they are drawn in the dark-page signal tints. */
const G = (()=>{
  const sv = b => `<svg viewBox="0 0 92 44">${b}</svg>`;
  const ln = (d,c,w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w||2}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const AX='rgba(239,231,216,.30)', CY='#4FBECE', GR='#82C27B', RD='#E8785F', VI='#AC99DC', AM='#E5B255';
  const wave = (x0,x1,y0,amp,c,w) => ln('M'+[...Array(41)].map((_,k)=>{ const x=x0+(x1-x0)*k/40;
    return x.toFixed(1)+','+(y0-amp*Math.sin(Math.PI*k/10)).toFixed(1); }).join('L'),c,w);
  return {
    mem:    sv(ln('M1 16 H91 M1 38 H91',AX,1)+wave(2,90,16,9,CY,1.6)+wave(2,90,38,5,GR,1.6)
               +ln('M46 6 V42',AM,1.4)),
    inv:    sv(ln('M2 30 H8 V12 H20 V30',CY,1.6)+ln('M26 21 H36 M32 17 L36 21 L32 25',AX,1.4)
               +ln('M42 30 H48 V20 H54 V30',VI,1.6)+ln('M60 21 H70 M66 17 L70 21 L66 25',AX,1.4)+ln('M76 30 H80 V12 H90',CY,1.6)),
    caus:   sv(ln('M1 38 H91',AX,1)+ln('M2 30 Q14 8 28 26 T56 22',CY)+ln('M56 22 Q66 14 76 26 T90 20',AX,1.4)
               +ln('M56 4 V42',RD,1.6)),
    stab:   sv(ln('M1 8 H91 M1 38 H91',AM,1.2)+wave(2,90,23,11,GR,1.8)),
    lin:    sv(ln('M8 40 V4 M4 36 H88',AX,1)+ln('M8 36 L84 8',GR)+`<circle cx="46" cy="22" r="2.6" fill="${GR}"/>`),
    ti:     sv(ln('M1 36 H91',AX,1)+ln('M4 36 H10 V14 H22 V36',CY,1.6)+ln('M30 24 H48 M44 20 L48 24 L44 28',AX,1.4)
               +ln('M60 36 H66 V14 H78 V36 H90',GR,1.6)),
    proof:  sv(ln('M12 24 L22 34 L40 10',GR,2.4)+ln('M58 10 L80 34 M80 10 L58 34',RD,2.4)),
    imply:  sv(`<ellipse cx="46" cy="22" rx="40" ry="19" fill="none" stroke="${CY}" stroke-width="1.6"/>`
               +`<ellipse cx="34" cy="22" rx="17" ry="10" fill="none" stroke="${GR}" stroke-width="1.6"/>`),
    listen: sv(ln('M1 23 H91',AX,1)+wave(2,44,23,14,CY,1.4)+ln('M48 23 H56',AX,1.4)
               +ln('M'+[...Array(35)].map((_,k)=>{ const x=58+k; return x+','+(23-14*Math.tanh(2.5*Math.sin(Math.PI*k/8))).toFixed(1); }).join('L'),GR,1.4)),
    sat:    sv(ln('M46 4 V42 M2 23 H90',AX,1)+ln('M'+[...Array(89)].map((_,k)=>(2+k)+','+(23-17*Math.tanh((k-44)/14)).toFixed(1)).join('L'),GR)
               +ln('M30 39 L62 7',AX,1.2)),
    fade:   sv(ln('M1 23 H91',AX,1)+ln('M2 6 Q46 30 90 14 M2 40 Q46 16 90 32',AM,1.2)
               +ln('M'+[...Array(89)].map((_,k)=>(2+k)+','+(23-(12-7*Math.sin(k/14))*Math.sin(k/2.2)).toFixed(1)).join('L'),CY,1.4))
  };
})();

const SC = [

{ id:'m2-open', module:'M2', nav:'Abertura do Módulo 2', title:'Sistemas e Suas Propriedades', src:'pp. 11–14',
  dark:true, keywords:'modulo 2 sistemas propriedades visao geral', steps:0, blocks:[
  {t:'eyebrow', text:'Módulo 2 · Sistemas e Suas Propriedades', src:'pp. 11–14'},
  {t:'title', level:1, text:'Sistemas e Suas Propriedades'},
  {t:'lede', text:'Este módulo dá testes para memória, invertibilidade, causalidade, estabilidade, invariância no tempo e linearidade. Esses testes descrevem um sistema pelos seus sinais de entrada e de saída.'},
  {t:'raw', html:`<div style="display:grid;grid-template-columns:repeat(6,1fr);gap:22px;margin:auto 0;max-width:1500px">
    ${['Sem memória','Invertível','Causal','Estável (BIBO)','Invariante no tempo','Linear'].map((n,i)=>
      `<div class="mtf-fade" style="animation-delay:${(.2+i*.16).toFixed(2)}s;border-top:2px solid ${i>=4?'var(--coral)':'rgba(233,236,242,.35)'};padding-top:14px">
        <div style="font-family:var(--mono);font-size:12px;letter-spacing:.14em;color:var(--slate)">0${i+1}</div>
        <div style="font-family:var(--serif);font-size:25px;margin-top:6px;color:var(--ink)">${n}</div>
        ${i>=4?'<div style="font-size:14px;color:var(--terracotta);margin-top:8px">necessária para a convolução</div>':''}
      </div>`).join('')}
  </div>`},
  {t:'raw', html:'<div style="margin-top:auto"></div>'},
  {t:'note', kind:'warn', head:'Como decidir uma propriedade', html:'<span style="color:var(--graphite)">Para estabelecer uma propriedade, dê uma demonstração que valha para toda entrada. Para refutá-la, dê um contraexemplo explícito.</span>'}
]},

{ id:'m2-abstraction', module:'M2', nav:'Abstração entrada–saída', title:'A abstração entrada–saída', src:'p. 11',
  objective:'Definir um sistema como um mapeamento determinístico entre sinais.',
  keywords:'sistema caixa-preta deterministico entrada saida TC TD', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 2 · Abstração', src:'p. 11'},
  {t:'title', text:'Abstração Entrada–Saída'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>P.blocks({w:560,h:380,items:[
      {t:'arrow',x1:40,y1:110,x2:180,y2:110},{t:'box',x:180,y:65,w:200,h:90,label:'S',tex:true},
      {t:'arrow',x1:380,y1:110,x2:520,y2:110},
      {t:'text',x:110,y:94,label:'x(t)',tex:true,fs:18},{t:'text',x:450,y:94,label:'y(t)',tex:true,fs:18},
      {t:'arrow',x1:40,y1:280,x2:180,y2:280},{t:'box',x:180,y:235,w:200,h:90,label:'S',tex:true},
      {t:'arrow',x1:380,y1:280,x2:520,y2:280},
      {t:'text',x:110,y:264,label:'x[n]',tex:true,fs:18},{t:'text',x:450,y:264,label:'y[n]',tex:true,fs:18}
    ]}), caption:'O mesmo operador em tempo contínuo e em tempo discreto.'}
  ], right:[
    {t:'note', kind:'def', head:'Definição', html:'Um sistema transforma um sinal de entrada num sinal de saída. A mesma entrada sempre dá a mesma saída.'},
    {t:'reveal', at:1, items:[
      {t:'eq', key:true, tex:'y=S\\{x\\}', label:'O operador', note:'$S$ age sobre o sinal de entrada inteiro.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'warn', head:'Igualdade', html:'Dois sistemas são iguais quando dão a mesma saída para toda entrada. A construção pode ser diferente.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$S_1$ dobra a entrada com um amplificador. $S_2$ soma a entrada a si mesma.<div class="nsep"></div>$S_1$ e $S_2$ são o mesmo sistema?',
        ask:{key:'m2-abstraction', choices:['Sim','Não'], answer:0,
          why:'Os dois dão $y=2x$ para toda entrada, então são iguais, embora sejam construídos de modo diferente.'}}]}
  ]}
]},

{ id:'m2-models', module:'M2', nav:'Uma equação, muitos sistemas', title:'Uma Equação, Muitos Sistemas', src:'p. 11',
  objective:'Mostrar que sistemas físicos diferentes compartilham uma equação entrada–saída.',
  keywords:'circuito RC carro atrito poupanca primeira ordem equacao diferencial equacao de diferencas modelo idealizacao',
  slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 2 · Abstração', src:'p. 11'},
  {t:'title', text:'Uma Equação, Muitos Sistemas'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['Circuito RC','Carro','Uma equação']},
      svg:v=>{
      const k=v?v.frame:0, H=Math.max(P.hOverride||440,220), dy=((H-220)/2).toFixed(1); P.hOverride=null;
      const groups=[
        [{t:'arrow',x1:20,y1:110,x2:150,y2:110,label:'v_s(t)',tex:true},
         {t:'box',x:150,y:30,w:270,h:160,label:''},
         {t:'arrow',x1:420,y1:110,x2:545,y2:110,label:'v_C(t)',tex:true},
         {t:'line',d:'M195,94 V60 H235 l5,-8 l10,16 l10,-16 l10,16 l10,-16 l10,16 l5,-8 H370 V102 M352,102 H388 M352,118 H388 M370,118 V160 H195 V126'},
         {t:'line',d:'M195,94 a16,16 0 1,0 0.01,0 M190,104 h10 M195,99 v10 M190,118 h10'},
         {t:'text',x:265,y:87,label:'R',tex:true,fs:16},
         {t:'text',x:402,y:114,label:'C',tex:true,fs:16}],
        [{t:'arrow',x1:20,y1:110,x2:150,y2:110,label:'f(t)',tex:true},
         {t:'box',x:150,y:30,w:270,h:160,label:''},
         {t:'arrow',x1:420,y1:110,x2:545,y2:110,label:'v(t)',tex:true},
         {t:'box',x:225,y:75,w:120,h:52,label:'m',tex:true},
         {t:'dot',x:250,y:138,r:10},{t:'dot',x:320,y:138,r:10},
         {t:'line',d:'M175,149 H395'},
         {t:'arrow',x1:172,y1:101,x2:223,y2:101,label:'f',tex:true},
         /* the projector's larger v would sit on the box edge above the arrow, so it goes after the arrowhead */
         {t:'arrow',x1:290,y1:55,x2:345,y2:55,label:PJ()?'':'v',tex:true},
         ...(PJ()?[{t:'text',x:353,y:60,label:'v',tex:true,fs:15,anchor:'start'}]:[]),
         {t:'text',x:285,y:PJ()?180:173,label:'\\text{atrito }\\rho v',tex:true,fs:14}],
        [{t:'arrow',x1:20,y1:110,x2:150,y2:110,label:'x(t)',tex:true},
         {t:'box',x:150,y:60,w:270,h:100,label:'\\dfrac{dy}{dt}+a\\,y=b\\,x',tex:true,fs:18},
         {t:'arrow',x1:420,y1:110,x2:545,y2:110,label:'y(t)',tex:true}]
      ];
      // one system at a time; Next cross-fades to the following one
      const body=groups.map((items,i)=>`<g opacity="${Math.max(0,1-Math.abs(k-i)).toFixed(3)}">${place(P.blocks({w:560,h:220,items}),dy,560,220)}</g>`).join('');
      return `<svg viewBox="0 0 560 ${H}" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Inter,-apple-system,sans-serif">${body}</svg>`; },
      caption:'Um circuito RC e um carro, cada um desenhado dentro de uma caixa, vistos um de cada vez com Próximo. Vistas de fora, as duas caixas são a mesma caixa.'}
  ], right:[
    {t:'eq', tex:'\\begin{aligned}\\frac{dv_C(t)}{dt}+\\frac{1}{RC}\\,v_C(t)&=\\frac{1}{RC}\\,v_s(t)\\\\[10pt]\\frac{dv(t)}{dt}+\\frac{\\rho}{m}\\,v(t)&=\\frac{1}{m}\\,f(t)\\end{aligned}', label:'Dois sistemas',
      note:'Circuito RC: tensão $v_s$ na entrada, $v_C$ na saída. Carro de massa $m$: força $f$ na entrada, velocidade $v$ na saída, atrito $\\rho v$.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\begin{aligned}\\frac{dy(t)}{dt}+a\\,y(t)&=b\\,x(t)\\\\[10pt]y[n]+a\\,y[n-1]&=b\\,x[n]\\end{aligned}', label:'Uma forma',
        note:'Circuito RC: $a=b=1/RC$. Carro: $a=\\rho/m$, $b=1/m$. Uma conta de poupança tem a segunda linha. Um método serve para todo sistema de uma mesma forma.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'warn', head:'Um modelo tem limites', html:'A lei de Ohm e o atrito linear são idealizações. Uma análise só vale enquanto os sinais ficam na faixa em que o modelo é preciso.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'Uma conta de poupança com juros de 1 % ao mês: $y[n]=1.01\\,y[n-1]+x[n]$.<div class="nsep"></div>Escrita como $y[n]+a\\,y[n-1]=b\\,x[n]$, quanto vale $a$?',
        ask:{key:'m2-models', choices:['$-1.01$','$1.01$','$0.01$'], answer:0,
          why:'Passe $1.01\\,y[n-1]$ para a esquerda: $y[n]-1.01\\,y[n-1]=x[n]$, então $a=-1.01$ e $b=1$.'}}]}
  ]}
]},

{ id:'m2-interconnect', module:'M2', nav:'Interconexão de sistemas', title:'Interconexão de Sistemas', src:'p. 11',
  objective:'Definir as interconexões de sistemas em série, em paralelo e com realimentação.',
  keywords:'interconexao serie cascata paralelo realimentacao diagrama de blocos acumulador',
  slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 2 · Abstração', src:'p. 11'},
  {t:'title', text:'Interconexão de Sistemas'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['As três','Série','Paralelo','Realimentação']},
      svg:v=>{
      const k=v?v.frame:0, head=(x,y,d)=>`<path d="M${x},${y} ${d}" fill="${C.ink}"/>`;
      const tag=(y,txt,g)=>({t:'text',x:35,y,label:txt,fs:13,anchor:'start',color:Math.round(k)===g?C.coral:C.slate});
      const groups=[
        [[tag(26,'SÉRIE',1),
          {t:'arrow',x1:35,y1:78,x2:120,y2:78},{t:'box',x:120,y:52,w:100,h:52,label:'S_1',tex:true},
          {t:'arrow',x1:220,y1:78,x2:320,y2:78},{t:'box',x:320,y:52,w:100,h:52,label:'S_2',tex:true},
          {t:'arrow',x1:420,y1:78,x2:525,y2:78},
          {t:'text',x:70,y:62,label:'x',tex:true,fs:17},{t:'text',x:480,y:62,label:'y',tex:true,fs:17}], '', {t:'text',x:525,y:26,label:'y=S_2\\big(S_1(x)\\big)',tex:true,fs:15,anchor:'end',color:C.ink}],
        [[tag(146,'PARALELO',2),
          {t:'line',d:'M35 215 H90 M90 185 V245'},
          {t:'arrow',x1:90,y1:185,x2:200,y2:185},{t:'box',x:200,y:163,w:100,h:44,label:'S_1',tex:true},
          {t:'arrow',x1:90,y1:245,x2:200,y2:245},{t:'box',x:200,y:223,w:100,h:44,label:'S_2',tex:true},
          {t:'line',d:'M300 185 H410 V201 M300 245 H410 V229'},{t:'sum',x:410,y:215},
          {t:'arrow',x1:424,y1:215,x2:525,y2:215},
          {t:'text',x:58,y:199,label:'x',tex:true,fs:17},{t:'text',x:480,y:199,label:'y',tex:true,fs:17}],
         head(410,201,'l-4.5,-9 h9 Z')+head(410,229,'l-4.5,9 h9 Z'),
         {t:'text',x:525,y:146,label:'y=S_1(x)+S_2(x)',tex:true,fs:15,anchor:'end',color:C.ink}],
        [[tag(PJ()?292:296,'REALIMENTAÇÃO',3),
          {t:'arrow',x1:35,y1:345,x2:86,y2:345},{t:'sum',x:100,y:345},
          {t:'arrow',x1:114,y1:345,x2:200,y2:345},{t:'box',x:200,y:323,w:100,h:44,label:'S_1',tex:true},
          {t:'arrow',x1:300,y1:345,x2:525,y2:345},
          {t:'line',d:'M430 345 V402 H330 M250 402 H100 V359'},{t:'box',x:250,y:380,w:80,h:44,label:'S_2',tex:true},
          {t:'text',x:58,y:329,label:'x[n]',tex:true,fs:17},{t:'text',x:480,y:329,label:'y[n]',tex:true,fs:17},
          {t:'text',x:PJ()?156:175,y:388,label:'y[n-1]',tex:true,fs:15}],
         head(100,359,'l-4.5,9 h9 Z')+head(330,402,'l9,-4.5 v9 Z'),
         {t:'text',x:525,y:PJ()?292:296,label:'y[n]=x[n]+y[n-1]',tex:true,fs:15,anchor:'end',color:C.ink}]
      ];
      // each relation appears once Next reaches its connection, and stays
      const body=groups.map(([items,extra,eq],i)=>`<g opacity="${groupOp(k,i+1).toFixed(3)}">${inner(P.blocks({w:560,h:440,items}))}${extra}<g opacity="${Math.min(1,Math.max(0,k-i)).toFixed(3)}">${inner(P.blocks({w:560,h:440,items:[eq]}))}</g></g>`).join('');
      return `<svg viewBox="0 0 560 440" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Inter,-apple-system,sans-serif">${body}</svg>`; },
      caption:'Três maneiras de interconectar dois sistemas, vistas uma de cada vez com Próximo. O círculo soma os sinais que entram nele.'}
  ], right:[
    {t:'note', kind:'def', head:'Série e paralelo', html:'Numa interconexão em série, ou cascata, a saída de $S_1$ é a entrada de $S_2$. Numa interconexão em paralelo, os dois sistemas recebem a mesma entrada e suas saídas se somam.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'y[n]=x[n]+y[n-1]', label:'Realimentação',
        note:'A saída de $S_2$ volta e se soma à entrada. Com $S_1$ repassando a entrada e $S_2$ um atraso de uma amostra, a malha é o acumulador dos slides sobre memória.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'warn', head:'A ordem importa', html:'A ordem numa interconexão em série pode mudar o resultado. Elevar ao quadrado e depois dobrar dá $2x^2$. Dobrar e depois elevar ao quadrado dá $4x^2$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$S_1$: $y[n]=x[n-1]$, seguido em série por $S_2$: $y[n]=2\\,x[n]$.<div class="nsep"></div>Qual é a regra do conjunto?',
        ask:{key:'m2-interconnect', choices:['$y[n]=2\\,x[n-1]$','$y[n]=x[n-1]+2\\,x[n]$','$y[n]=2\\,x[n]$'], answer:0,
          why:'$S_1$ atrasa a entrada em uma amostra, e $S_2$ dobra o sinal atrasado.'}}]}
  ]}
]},

{ id:'m2-memory', module:'M2', nav:'Memória', title:'Sistemas sem memória e sistemas com memória', src:'p. 11',
  objective:'Definir sistema sem memória e testar a definição nos exemplos.',
  keywords:'sem memoria com memoria instantaneo resistor capacitor acumulador', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 2 · Propriedade 1', src:'p. 11'},
  {t:'title', text:'Sistemas sem Memória'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>P.blocks({w:560,h:420,items:[
      {t:'line',d:'M40 210 h70 l14 -28 l28 56 l28 -56 l28 56 l28 -56 l14 28 h70'},
      {t:'text',x:420,y:185,label:'v(t)=R\\,i(t)',fs:17,tex:true},
      {t:'text',x:420,y:235,label:'sem memória: saída e entrada agora',fs:13}
    ]}), caption:'Um resistor é sem memória. A tensão em $t$ usa a corrente em $t$.'}
  ], right:[
    {t:'note', kind:'def', head:'Critério', html:'Um sistema é sem memória se a saída no instante $t$, ou $n$, depende só da entrada nesse mesmo instante.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'ok', head:'Sem memória', html:'$y(t)=\\bigl[2x(t)-x^{2}(t)\\bigr]^{2}$ usa só $x(t)$. O sistema identidade $y[n]=x[n]$ é sem memória.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'err', head:'Com memória', html:'$y[n]=x[n-1]$ usa a entrada anterior. A saída em $n$ depende de $n-1$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$y(t)=x(t/2)$.<div class="nsep"></div>O sistema é sem memória?',
        ask:{key:'m2-memory', choices:['Sem memória','Com memória'], answer:1,
          why:'Em $t=2$ a saída usa $x(1)$, uma entrada em outro instante.'}}]}
  ]}
]},

{ id:'m2-memory-b', module:'M2', nav:'Acumulador', title:'A Realimentação Dá Memória', src:'p. 11',
  objective:'Mostrar que a realimentação da saída pode fazer um sistema lembrar sua entrada.',
  keywords:'acumulador realimentacao memoria soma', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 2 · Propriedade 1', src:'p. 11'},
  {t:'title', text:'A Realimentação Dá Memória'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'n', label:'$n$', min:-3, max:9, step:1, v:-3,
        show:v=>v<-2?'só a entrada':'$y['+v+']='+Math.min(Math.max(0,v+1),6)+'$'}]},
      svg:v=>{
      /* The slider runs the accumulator one sample at a time, as on the
         unbounded-output slide. At its left end only the input x[n] is drawn.
         At n the outputs up to n are drawn; the sample at n is the old level
         y[n-1] (dashed) with the piece x[n] stacked on it in the input colour.
         Past n=5 the input is 0 and y[n] only repeats y[n-1]. */
      const m=v?v.n:9;
      const a=P.Axes({w:590,h:360,xr:[-2,9],yr:[-0.4,9],xlabel:'n',ylabel:'\\text{amplitude}',pad:{l:50,r:24,t:20,b:34},xtarget:7,ystep:2});
      const X=n=>a.sx(n).toFixed(2), Y=u=>a.sy(u).toFixed(2);
      const x=n=>(n>=0&&n<=5)?1:0, y=n=>n<0?0:Math.min(n+1,6);
      a.raw(`<g opacity="${m<-2?1:0.35}">`); a.stem(disc(x,-2,9),{color:C.in}); a.raw('</g>');
      if(m>=-2){
        a.stem(disc(n=>n<m?y(n):y(n-1),-2,m),{color:C.h,r:3});
        if(m>=0){
          a.raw(`<line x1="${X(m-1)}" y1="${Y(y(m-1))}" x2="${X(m)}" y2="${Y(y(m-1))}" stroke="${C.h}" stroke-width="1.6" stroke-dasharray="5 4" opacity=".75"/>`);
          if(x(m)){
            a.raw(`<line x1="${X(m)}" y1="${Y(y(m-1))}" x2="${X(m)}" y2="${Y(y(m))}" stroke="${C.in}" stroke-width="3"/>`);
            a.raw(`<circle cx="${X(m)}" cy="${Y(y(m))}" r="4.6" fill="${C.in}"/>`);
          }
          const lab='y['+m+']=x['+m+']+y['+(m-1)+']='+y(m);
          if(m<4) a.note(m,y(m)+0.8,lab,{anchor:'middle',color:C.h,fs:15,tex:true});
          else a.note(m-0.5,y(m)+0.3,lab,{anchor:'end',color:C.h,fs:15,tex:true});
        }
      }
      return a.svg(); },
      caption:'Cada saída do acumulador carrega todas as entradas anteriores. Arraste $n$ para ver $y[n]$ construído uma amostra de cada vez.'},
    {t:'legend', items:[['in','$x[n]$'],['h','$y[n]$']]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'O acumulador está em repouso e $x[n]=\\delta[n]$.<div class="nsep"></div>Quanto vale $y[3]$?',
        ask:{key:'m2-memory-b', choices:['$0$','$1$','$3$'], answer:1,
          why:'O impulso entra uma vez e a realimentação o mantém, então $y[n]=u[n]$ e $y[3]=1$.'}}]}
  ], right:[
    {t:'eq', tex:'y[n]=x[n]+y[n-1]', label:'Realimentação'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'y[n-1]=x[n-1]+y[n-2]', label:'Troque $n$ por $n-1$', note:'A equação vale em todo instante. Ponha $n-1$ no lugar de $n$ e ela dá $y[n-1]$ em função de $x[n-1]$ e $y[n-2]$.'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', key:true, tex:'\\begin{aligned}y[n]&=x[n]+\\underbrace{y[n-1]}_{\\text{saída anterior}}\\\\&=x[n]+\\underbrace{x[n-1]+y[n-2]}_{y[n-1]}\\\\&=x[n]+x[n-1]+\\underbrace{x[n-2]+y[n-3]}_{y[n-2]}\\\\&=x[n]+x[n-1]+x[n-2]+\\cdots\\\\&=\\sum_{k=0}^{\\infty}x[n-k]\\end{aligned}', label:'O passado', note:'A saída usa $x[n-k]$ para todo $k\\ge 0$, então a realimentação dá memória ao sistema. Esta forma supõe repouso inicial.'}]}

  ]}
]},

{ id:'m2-invertible', module:'M2', nav:'Invertibilidade', title:'Invertibilidade', src:'pp. 11–12',
  objective:'Definir invertibilidade e mostrar as duas estratégias de demonstração.',
  keywords:'invertivel injetora formula de inversao contraexemplo entradas distintas', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 2 · Propriedade 2', src:'pp. 11–12'},
  {t:'title', text:'Invertibilidade'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>P.blocks({w:560,h:420,items:[
      {t:'line',d:'M105 210 m-70,0 a70,70 0 1,0 140,0 a70,70 0 1,0 -140,0'},
      {t:'line',d:'M455 210 m-70,0 a70,70 0 1,0 140,0 a70,70 0 1,0 -140,0'},
      {t:'text',x:105,y:95,label:'entradas',fs:14},{t:'text',x:455,y:95,label:'saídas',fs:14},
      {t:'line',d:'M105 180 C 210 150, 350 150, 455 180',color:C.in},
      {t:'line',d:'M105 240 C 210 270, 350 270, 455 240',color:C.out},
      {t:'dot',x:105,y:180,r:7,color:C.in},{t:'dot',x:455,y:180,r:7,color:C.in},
      {t:'dot',x:105,y:240,r:7,color:C.out},{t:'dot',x:455,y:240,r:7,color:C.out},
      {t:'text',x:93,y:PJ()?190:186,label:'x_1',fs:19,tex:true,color:C.in,anchor:'end'},{t:'text',x:93,y:246,label:'x_2',fs:19,tex:true,color:C.out,anchor:'end'},
      {t:'text',x:467,y:PJ()?190:186,label:'y_1',fs:19,tex:true,color:C.in,anchor:'start'},{t:'text',x:467,y:246,label:'y_2',fs:19,tex:true,color:C.out,anchor:'start'},
      {t:'text',x:280,y:138,label:'\\text{injetora}\\Rightarrow\\text{invertível}',fs:14,color:C.slate,tex:true}
    ]}), caption:'A invertibilidade é uma propriedade do mapeamento. Entradas distintas devem levar a saídas distintas.'}
  ], right:[
    {t:'note', kind:'def', head:'Critério', html:'Um sistema é invertível se entradas distintas produzem saídas distintas. O mapeamento é injetor.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'warn', head:'Dois métodos', html:'Para provar, recupere cada entrada a partir da sua saída. Para refutar, encontre duas entradas distintas com a mesma saída.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$y(t)=\\bigl[\\cos(t)+2\\bigr]x(t)$.<div class="nsep"></div>O sistema é invertível?',
        ask:{key:'m2-invertible', choices:['Invertível','Não invertível'], answer:0}}]},
    {t:'reveal', at:3, items:[
      {t:'eq', tex:'\\begin{aligned}-1&\\le\\cos(t)\\le1\\\\1&\\le\\cos(t)+2\\le3\\\\x(t)&=\\dfrac{y(t)}{\\cos(t)+2}\\end{aligned}', label:'Recupere a entrada',
        note:'O divisor nunca é zero, então o sistema é invertível.'}]}
  ]}
]},

{ id:'m2-invertible-b', module:'M2', nav:'Quadrado', title:'Elevar ao Quadrado Não É Invertível', src:'pp. 11–12',
  objective:'Refutar a invertibilidade com duas entradas que têm a mesma saída.',
  keywords:'quadrado contraexemplo sinal algebrico nao invertivel', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 2 · Propriedade 2', src:'pp. 11–12'},
  {t:'title', text:'Elevar ao Quadrado Não É Invertível'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>P.blocks({w:560,h:420,items:[
      {t:'line',d:'M115 210 m-95,0 a95,125 0 1,0 190,0 a95,125 0 1,0 -190,0'},
      {t:'line',d:'M445 210 m-95,0 a95,125 0 1,0 190,0 a95,125 0 1,0 -190,0'},
      {t:'text',x:115,y:62,label:'\\text{entradas}',fs:16,tex:true},{t:'text',x:445,y:62,label:'\\text{saídas}',fs:16,tex:true},
      {t:'line',d:'M184 165 L385 210',color:C.in},
      {t:'line',d:'M184 255 L385 210',color:C.mid},
      {t:'dot',x:184,y:165,r:7,color:C.in},{t:'dot',x:184,y:255,r:7,color:C.mid},
      {t:'dot',x:385,y:210,r:8,color:C.err},
      {t:'text',x:174,y:171,label:'x_1(t)=1',fs:17,tex:true,color:C.in,anchor:'end'},
      {t:'text',x:174,y:261,label:'x_2(t)=-1',fs:17,tex:true,color:C.mid,anchor:'end'},
      {t:'text',x:399,y:216,label:'y(t)=1',fs:19,tex:true,color:C.err,anchor:'start'}
    ]}),
      caption:'Duas entradas distintas levam a uma só saída, então elevar ao quadrado não é injetor nem invertível.'}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$y(t)=x^{2}(t)$.<div class="nsep"></div>O sistema é invertível?',
      ask:{key:'m2-invertible-b', choices:['Invertível','Não invertível'], answer:1}},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\begin{aligned}x_1(t)&=1&\\Longrightarrow\\quad S\\{x_1\\}&=1^2=1\\\\x_2(t)&=-1&\\Longrightarrow\\quad S\\{x_2\\}&=(-1)^2=1\\end{aligned}', label:'Duas entradas, uma saída',
        note:'As entradas são distintas, mas as saídas são iguais. O sinal algébrico se perde.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'err', head:'Não é um inverso', html:'$x(t)=\\sqrt{y(t)}$ guarda só uma das duas entradas. Um inverso deve recuperar a entrada verdadeira.'}]}
  ]}
]},

{ id:'m2-inverse', module:'M2', nav:'Sistemas inversos', title:'Sistemas Inversos', src:'pp. 11–12',
  objective:'Mostrar que um sistema invertível tem um inverso que o desfaz em série.',
  keywords:'sistema inverso cascata identidade acumulador primeira diferenca codificador decodificador',
  slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 2 · Propriedade 2', src:'pp. 11–12'},
  {t:'title', text:'Sistemas Inversos'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['entrada $x[n]$','acumular $n=0$','acumular $n=1$','acumular $n=2$',
        'acumular $n\\ge3$','diferença $n=0$','diferença $n=1$','diferença $n=2$',
        'diferença $n\\ge3$: $w[n]=x[n]$'], ms:700},
      svg:v=>{
      /* The chain on top, one line of working under it, the signal below. Frames
         1-4 build y[n]=y[n-1]+x[n] one sample at a time: the old level, then the
         piece x[n] stacked on it (dashed when x[n] is negative). Frames 5-8 take
         y[n]-y[n-1] one sample at a time: that piece slides down onto the axis and
         becomes w[n]. Frame 0 is the printed figure. */
      const k=v?v.frame:0, H=P.hOverride||420; P.hOverride=null;
      const xs=[0,0,1,1,1,0,0,0,0,0,0], n0=-2;                  /* x[n] for n = -2..8 */
      const ys=xs.map((_,i)=>xs.slice(0,i+1).reduce((p,q)=>p+q,0));
      const cl=u=>Math.max(0,Math.min(1,u));
      const stage=k<0.5?0:k<4.5?1:2, on=i=>stage===i;
      /* The label scale of a phone, a tablet in portrait and projector mode is 1.36, so each
         formula must fit its box at that size, not only at 1. */
      const top=P.blocks({w:560,h:140,items:[
        {t:'arrow',x1:12,y1:70,x2:60,y2:70,color:on(0)?C.coral:C.ink},
        {t:'box',x:60,y:35,w:202,h:70,label:'y[n]=\\sum_{k=-\\infty}^{n}x[k]',tex:true,fs:14,color:on(1)?C.coral:C.ink},
        {t:'arrow',x1:262,y1:70,x2:282,y2:70},
        {t:'box',x:282,y:35,w:226,h:70,label:'w[n]=y[n]-y[n-1]',tex:true,fs:14,color:on(2)?C.coral:C.ink},
        {t:'arrow',x1:508,y1:70,x2:552,y2:70},
        {t:'text',x:36,y:54,label:'x[n]',tex:true,fs:16},{t:'text',x:272,y:PJ()?28:22,label:'y[n]',tex:true,fs:16},
        {t:'text',x:530,y:PJ()?29:24,label:'w[n]',tex:true,fs:16}]});
      const work=['x[n]=\\delta[n]+\\delta[n-1]+\\delta[n-2]',
        'y[0]=\\sum_{k=-\\infty}^{0}x[k]=x[0]=1','y[1]=\\sum_{k=-\\infty}^{1}x[k]=x[0]+x[1]=1+1=2','y[2]=\\sum_{k=-\\infty}^{2}x[k]=x[0]+x[1]+x[2]=1+1+1=3',
        'y[n]=\\sum_{k=-\\infty}^{n}x[k]=x[0]+x[1]+x[2]=1+1+1=3,\\quad n\\ge3',
        'w[0]=y[0]-y[-1]=1-0=1','w[1]=y[1]-y[0]=2-1=1','w[2]=y[2]-y[1]=3-2=1',
        'w[n]=y[n]-y[n-1]=3-3=0,\\quad n\\ge3'];
      const r=Math.round(k), wop=cl(1.6-3.2*Math.abs(k-r));
      const line=P.blocks({w:560,h:200,items:[{t:'text',x:280,y:148,label:work[r],tex:true,fs:13,color:C.coral}]});
      const a=P.Axes({w:560,h:H,xr:[-2.5,8.5],yr:[-0.6,3.8],xlabel:'n',ylabel:['x[n]','y[n]','w[n]'][stage],
        pad:{l:50,r:24,t:196,b:34},xtarget:11,ystep:1});
      const X=n=>a.sx(n).toFixed(2), Y=u=>a.sy(u).toFixed(2), SW=3;
      const seg=(n,u0,u1,col,dash)=>a.raw(`<line x1="${X(n)}" y1="${Y(u0)}" x2="${X(n)}" y2="${Y(u1)}" stroke="${col}" stroke-width="${SW}"${dash?' stroke-dasharray="6 4"':''}/>`);
      const dot=(n,u,col)=>a.raw(`<circle cx="${X(n)}" cy="${Y(u)}" r="4.6" fill="${col}"/>`);
      const lvl=(n,u,col)=>a.raw(`<line x1="${X(n-1)}" y1="${Y(u)}" x2="${X(n)}" y2="${Y(u)}" stroke="${col}" stroke-width="1.6" stroke-dasharray="5 4" opacity=".75"/>`);
      /* the input: full strength in frame 0, a ghost afterwards */
      a.raw(`<g opacity="${(1-.72*cl(k)).toFixed(3)}">`); a.stem(xs.map((_,j)=>[n0+j,xs[j]]),{color:C.in}); a.raw('</g>');
      if(k>0){
        /* the accumulator: the samples reached so far */
        const yo=1-.5*cl(k-4);
        a.raw(`<g opacity="${yo.toFixed(3)}">`);
        a.stem([[-2,0],[-1,0]],{color:C.out});
        for(let n=0;n<=8;n++){
          const j=n+2, am=cl(k-Math.min(n,3)); if(am<=0) continue;
          const pv=ys[j-1], tp=pv+(ys[j]-pv)*am;
          seg(n,0,Math.min(pv,tp),C.out);
          if(Math.abs(tp-pv)>1e-9) seg(n,Math.min(pv,tp),Math.max(pv,tp),C.in,tp<pv);
          if(n>=1&&n<=2&&k<=n+1+1e-9&&k>n+1e-9) lvl(n,pv,C.out);
          dot(n,tp,C.out);
        }
        a.raw('</g>');
      }
      if(k>4){
        /* the first difference: the piece between y[n-1] and y[n] slides down to the axis */
        a.stem([[-2,0],[-1,0]],{color:C.mid});
        for(let n=0;n<=8;n++){
          const j=n+2, b=cl(k-4-Math.min(n,3)); if(b<=0) continue;
          const pv=ys[j-1], sh=b*pv;
          if(n>=1&&n<=2&&k<=n+5+1e-9&&k>n+4+1e-9) lvl(n,pv,C.out);
          seg(n,pv-sh,ys[j]-sh,C.mid);
          dot(n,ys[j]-sh,C.mid);
        }
      }
      return a.svg().replace(/<\/svg>\s*$/, inner(top)+`<g opacity="${wop.toFixed(3)}">`+inner(line)+'</g></svg>'); },
      caption:'Avance pela cadeia. O acumulador soma $x[n]$ à saída anterior. A primeira diferença o retira de novo, então $w[n]$ é igual a $x[n]$.'}
  ], right:[
    {t:'note', kind:'def', head:'Sistema inverso', html:'Um sistema invertível $S$ tem um sistema inverso. Colocado em série depois de $S$, o inverso devolve a entrada: $w=x$ para todo $x$.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\begin{aligned}y[n]-y[n-1]&=\\sum_{k=-\\infty}^{n}x[k]-\\sum_{k=-\\infty}^{n-1}x[k]\\\\&=x[n]\\end{aligned}', label:'Desfaça o acumulador',
        note:'Todo termo exceto $x[n]$ está nas duas somas e se cancela. A primeira diferença é o inverso do acumulador.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'warn', head:'Onde se usa', html:'Um codificador sem perdas deve ser invertível. O decodificador é o seu sistema inverso e recupera a mensagem exatamente.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$y(t)=3\\,x(t-2)$.<div class="nsep"></div>Qual sistema é o seu inverso?',
        ask:{key:'m2-inverse', choices:['$w(t)=\\tfrac{1}{3}\\,y(t+2)$','$w(t)=\\tfrac{1}{3}\\,y(t-2)$','$w(t)=3\\,y(t+2)$'], answer:0,
          why:'Avance 2 para desfazer o atraso e depois divida por 3: $\\tfrac{1}{3}\\,y(t+2)=\\tfrac{1}{3}\\cdot3\\,x(t)=x(t)$.'}}]}
  ]}
]},

{ id:'m2-causal', module:'M2', nav:'Causalidade', title:'Causalidade', src:'p. 12',
  objective:'Definir causalidade e dizer onde ela é necessária.',
  keywords:'causal nao causal futuro passado presente tempo real', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 2 · Propriedade 3', src:'p. 12'},
  {t:'title', text:'Causalidade'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=P.Axes({w:560,h:380,xr:[-5,5],yr:[-0.15,1.25],xlabel:'\\text{tempo em relação ao instante de saída}',ylabel:'\\text{acesso à entrada}',
        pad:{l:50,r:24,t:26,b:44},xtarget:11,ytarget:2,yticksOverride:[]});
      a.rect(-5,0,0,1,{fill:'rgba(74,122,70,.14)'});
      a.rect(0,0,5,1,{fill:'rgba(166,59,42,.13)'});
      a.vline(0,{color:C.coral,dash:'0',width:1.6,opacity:1});
      a.note(-2.5,0.6,'disponível para',{anchor:'middle',color:C.out,fs:15});
      a.note(-2.5,0.505,'um sistema causal',{anchor:'middle',color:C.out,fs:15});
      a.note(2.5,0.6,'proibido:',{anchor:'middle',color:C.err,fs:15});
      a.note(2.5,0.505,'o futuro',{anchor:'middle',color:C.err,fs:15});
      a.note(0,1.12,'agora',{anchor:'middle',color:C.coral,fs:14});
      return a.svg(); },
      caption:'Um sistema causal pode usar o passado e o presente. Não pode usar o futuro.'}
  ], right:[
    {t:'note', kind:'def', head:'Critério', html:'Um sistema é causal se a saída no instante $t$, ou $n$, depende só de entradas em instantes até $t$, isto é, do presente e do passado.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'warn', head:'Onde importa', html:'Um sistema que opera à medida que o sinal chega deve ser causal. Um programa que processa uma gravação armazenada pode usar amostras posteriores.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$y(t)=x(2t)$.<div class="nsep"></div>O sistema é causal?',
        ask:{key:'m2-causal', choices:['Causal','Não causal'], answer:1,
          why:'Em $t=1$ a saída usa $x(2)$, um valor futuro.'}}]}
  ]}
]},

{ id:'m2-causal-b', module:'M2', nav:'Causal e não causal', title:'Causal e Não Causal', src:'p. 12',
  objective:'Aplicar o teste de causalidade a cinco regras de sistema.',
  keywords:'causal futuro reflexao cosseno', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 2 · Propriedade 3', src:'p. 12'},
  {t:'title', text:'Causal e Não Causal'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=P.Axes({w:560,h:380,xr:[-4,4],yr:[-0.3,1.4],xlabel:'n',ylabel:'\\text{amplitude}',pad:{l:50,r:24,t:20,b:34},xtarget:9,ytarget:2});
      a.stem(disc(n=>n===1?1:0,-4,4),{color:C.in});
      a.stem(disc(n=>n===-1?1:0,-4,4),{color:C.err});
      a.raw(`<path d="M${a.sx(0.9)},${a.sy(1.05)} C ${a.sx(0.3)},${a.sy(1.32)} ${a.sx(-0.3)},${a.sy(1.32)} ${a.sx(-0.9)},${a.sy(1.05)}"
              fill="none" stroke="${C.err}" stroke-width="1.4" stroke-dasharray="4 3"/>`);
      return a.svg(); },
      caption:'$y[n]=x[-n]$: a saída em $n=-1$ lê a entrada em $n=1$.'},
    {t:'legend', items:[['in','$x[1]$'],['err','$y[-1]$']], at:'tl'}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$y[n]=x[-n]$.<div class="nsep"></div>O sistema é causal?',
      ask:{key:'m2-causal-b', choices:['Causal','Não causal'], answer:1}},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'y[-1]=x[-(-1)]=x[1]', label:'Reflexão',
        note:'A saída em $n=-1$ lê uma entrada futura, então o sistema não é causal.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'ok', head:'Causal', html:'$y[n]=x[n-1]$ e $\\displaystyle y(t)=\\int_{-\\infty}^{t}x(\\tau)\\,\\d\\tau$ usam só o passado. $y(t)=x(t)\\cos(t+1)$ usa só $x(t)$; o cosseno é uma função conhecida de $t$, não uma entrada futura.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'err', head:'Não causal', html:'$y[n]=x[n]+x[n+1]$ usa uma amostra futura.'}]}
  ]}
]},

{ id:'m2-stable', module:'M2', nav:'Estabilidade BIBO', title:'Estabilidade BIBO', src:'pp. 12–13',
  objective:'Definir sinal limitado e estabilidade BIBO, e demonstrá-la para um sistema.',
  keywords:'BIBO entrada limitada saida limitada estabilidade desigualdade triangular', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 2 · Propriedade 4', src:'pp. 12–13'},
  {t:'title', text:'Estabilidade BIBO'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['entrada $x(t)$','saída $y(t)$'], ms:900},
      svg:v=>{
      /* The system on top; below it the triangle x(t)=1-|t-1| on 0<=t<=2.
         Frame 0 draws x(t). Frame 1 fades x(t) to a dashed trace and brings in y(t):
         x(3t) is a narrow triangle on 0<=t<=2/3, and 2x^2(t-1) a curved bump of
         height 2 on 1<=t<=3. The two terms do not overlap. */
      const k=v?v.frame:0, H=P.hOverride||420; P.hOverride=null;
      const cl=u=>Math.max(0,Math.min(1,u)), b=cl(k);
      const top=P.blocks({w:560,h:130,items:[
        {t:'arrow',x1:35,y1:70,x2:170,y2:70,color:b<0.5?C.coral:C.ink},
        {t:'box',x:170,y:35,w:220,h:70,label:'2x^{2}(t-1)+x(3t)',tex:true,fs:16},
        {t:'arrow',x1:390,y1:70,x2:525,y2:70,color:b<0.5?C.ink:C.coral},
        {t:'text',x:102,y:54,label:'x(t)',tex:true,fs:18},
        {t:'text',x:458,y:54,label:'y(t)',tex:true,fs:18}]});
      const a=P.Axes({w:560,h:H,xr:[-1,4.5],yr:[-0.3,2.6],xlabel:'t',ylabel:'\\text{amplitude}',
        pad:{l:50,r:24,t:PJ()?158:150,b:34},xstep:1,ystep:1});
      const x=t=>(t>=0&&t<=2)?1-Math.abs(t-1):0;
      const y=t=>2*x(t-1)*x(t-1)+x(3*t);
      a.raw(`<g opacity="${b.toFixed(3)}">`);
      a.area(y,0,3,{color:'rgba(74,122,70,.14)'});
      a.curve(y,{color:C.out,n:1400});
      a.note(2,2.3,'y(t)',{anchor:'middle',color:C.out,fs:16,tex:true});
      a.raw('</g>');
      a.raw(`<g opacity="${(1-.45*b).toFixed(3)}">`);
      a.curve(x,{color:C.in,dash:b>0.5?'8 5':null,n:1400});
      a.note(PJ()?0.9:1.35,1.15,'x(t)',{anchor:PJ()?'end':'start',color:C.in,fs:16,tex:true});
      a.raw('</g>');
      return a.svg().replace(/<\/svg>\s*$/, inner(top)+'</svg>'); },
      caption:'Avance: primeiro a entrada $x(t)$, um triângulo de altura $1$, depois a saída. O termo $x(3t)$ dá um triângulo estreito em $0\\le t\\le\\tfrac{2}{3}$; o termo $2x^{2}(t-1)$ dá uma elevação de altura $2$ em $1\\le t\\le3$. Uma demonstração de estabilidade tem de valer para toda entrada que fique dentro de $B$.'},
  ], right:[
    {t:'note', kind:'def', head:'Estabilidade BIBO', html:'Um sinal é limitado se algum $B$ finito satisfaz $|x(t)|<B$ para todo $t$. Um sistema é estável no sentido BIBO se toda entrada limitada dá uma saída limitada.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Dados', html:'$y(t)=2x^{2}(t-1)+x(3t)$ e $|x(t)|<B$.<div class="nsep"></div>O sistema é estável no sentido BIBO?',
        ask:{key:'m2-stable', choices:['Estável','Não estável'], answer:0}}]},
    {t:'reveal', at:2, items:[
      {t:'eq', key:true, tex:'\\begin{aligned}|y(t)|&=|2x^{2}(t-1)+x(3t)|\\\\&\\le2|x(t-1)|^{2}+|x(3t)|\\\\&\\le2B^{2}+B<\\infty\\end{aligned}', label:'Limite a saída', note:'A desigualdade triangular dá a segunda linha. Um deslocamento ou uma mudança de escala de $x$ mantém $|x|<B$, o que dá a terceira.'}]}
  ]}
]},

{ id:'m2-stable-b', module:'M2', nav:'Acumulador instável', title:'Entrada Limitada, Saída Ilimitada', src:'pp. 12–13',
  objective:'Refutar a estabilidade com uma entrada limitada.',
  keywords:'acumulador BIBO contraexemplo n+1 instavel', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 2 · Propriedade 4', src:'pp. 12–13'},
  {t:'title', text:'Entrada Limitada, Saída Ilimitada'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'n', label:'$n$', min:-3, max:12, step:1, v:-3,
        show:v=>v<-2?'só a entrada':'$y['+v+']='+Math.max(0,v+1)+'$'}]},
      svg:v=>{
      /* The slider runs the accumulator one sample at a time. At its left end
         only the input u[n] is drawn. At n the outputs up to n are drawn. */
      const m=v?v.n:12;
      const a=P.Axes({w:560,h:380,xr:[-2,12],yr:[-1,18],xlabel:'n',ylabel:'\\text{amplitude}',pad:{l:52,r:24,t:20,b:34},xtarget:8,ytarget:4});
      const y=n=>n>=0?n+1:0;
      a.raw(`<g opacity="${m<-2?1:0.35}">`); a.stem(disc(n=>n>=0?1:0,-2,12),{color:C.in}); a.raw('</g>');
      if(m>=-2){
        a.stem(disc(y,-2,m),{color:C.err});
        if(m>=0){
          const lab='y['+m+']=\\displaystyle\\sum_{k=-\\infty}^{'+m+'}u[k]='+y(m);
          if(m<6) a.note(m+0.4,y(m)+1.8,lab,{anchor:'start',color:C.err,fs:15,tex:true});
          else a.note(m-0.5,y(m)+1.5,lab,{anchor:'end',color:C.err,fs:15,tex:true});
        }
      }
      return a.svg(); },
      caption:'Arraste $n$ para rodar o acumulador. Cada passo soma $u[n]=1$ à saída anterior, então $y[n]=n+1$ cresce sem limite enquanto a entrada nunca passa de 1.'},
    {t:'legend', items:[['in','$u[n]$'],['err','$y[n]$']]}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$y[n]=\\displaystyle\\sum_{k=-\\infty}^{n}x[k]$.<div class="nsep"></div>O acumulador é estável no sentido BIBO?',
      ask:{key:'m2-stable-b', choices:['Estável','Não estável'], answer:1}},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\begin{aligned}y[n]&=\\sum_{k=-\\infty}^{n}u[k]\\\\&=\\sum_{k=0}^{n}1\\\\&=n+1\\;\\longrightarrow\\;\\infty,\\qquad n\\ge0\\end{aligned}', label:'Entrada limitada, saída ilimitada',
        note:'A entrada satisfaz $|u[n]|\\le1$, mas a saída não tem limitante finito.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'warn', head:'Dois testes separados', html:'Causalidade e estabilidade são testes separados.<div class="cmp"><div><span class="cmp-h">Acumulador</span><span class="chips"><span class="chip yes">Causal</span><span class="chip no">Estável</span></span></div><div><span class="cmp-h">Reflexão no tempo</span><span class="chips"><span class="chip yes">Estável</span><span class="chip no">Causal</span></span></div></div>'}]}
  ]}
]},

{ id:'m2-ti', module:'M2', nav:'Invariância no tempo', title:'Invariância no tempo', src:'p. 13',
  objective:'Enunciar o teste como a comparação de dois sinais calculados e resolver um exemplo.',
  keywords:'invariancia no tempo teste de deslocamento dois caminhos seno exemplo resolvido', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 2 · Propriedade 5', src:'p. 13'},
  {t:'title', text:'Invariância no Tempo'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$x_1\\to y_1$','$x_2=x_1(t-t_0)\\to y_2$','Compare']},
      svg:v=>{
      /* Rows build up one per Next, worked for y(t)=sin(x(t)): the input and
         its output, the shifted input and its output, then the comparison of
         y2 with the shifted y1. */
      const k=v?v.frame:0, H=Math.max(P.hOverride||420,400), dy=((H-400)/2).toFixed(1); P.hOverride=null;
      const op=i=>Math.max(0,Math.min(1,k-i+1)).toFixed(3);
      const nm=(x,y,l)=>({t:'text',x,y:y-16,label:l,tex:true,fs:15,color:C.ink});
      const ex=(x,y,l,r)=>({t:'text',x,y:y+30+22*P.labelScale()*(r||0),label:l,tex:true,fs:14,color:C.coral});
      const row=y=>[{t:'arrow',x1:30,y1:y,x2:205,y2:y},{t:'box',x:205,y:y-32,w:150,h:64,label:'S',tex:true},
        {t:'arrow',x1:355,y1:y,x2:530,y2:y}];
      const r1=70, r2=205, r3=345;
      const groups=[
        [...row(r1),nm(117,r1,'x_1(t)'),nm(443,r1,'y_1(t)'),ex(443,r1,'=\\sin\\bigl(x_1(t)\\bigr)')],
        [...row(r2),nm(117,r2,'x_2(t)'),ex(117,r2,'=x_1(t-t_0)'),nm(443,r2,'y_2(t)'),
         ex(443,r2,'=\\sin\\bigl(x_2(t)\\bigr)'),ex(443,r2,'=\\sin\\bigl(x_1(t-t_0)\\bigr)',1)],
        [{t:'line',d:`M15,${r3-32} H545 V${r3+32} H15 Z`,color:C.coral},
         {t:'text',x:280,y:r3+4,label:'y_1(t-t_0)=\\sin\\bigl(x_1(t-t_0)\\bigr)=y_2(t)',tex:true,fs:16,color:C.coral}]];
      const body=groups.map((items,i)=>`<g opacity="${op(i)}">${place(P.blocks({w:560,h:400,items}),dy,560,400)}</g>`).join('');
      return `<svg viewBox="0 0 560 ${H}" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Inter,-apple-system,sans-serif">${body}</svg>`; },
      caption:'Resolvido para $y(t)=\\sin\\bigl(x(t)\\bigr)$. A entrada deslocada $x_2$ dá $y_2$, e $y_2$ é igual a $y_1$ deslocado de $t_0$, então o sistema é invariante no tempo.'}
  ], right:[
    {t:'note', kind:'def', head:'Critério', html:'Se $x_1(t)$ produz $y_1(t)$, então a entrada deslocada $x_2(t)=x_1(t-t_0)$ deve produzir $y_2(t)=y_1(t-t_0)$, para todo deslocamento $t_0$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Dados', html:'$y(t)=\\sin\\bigl(x(t)\\bigr)$.<div class="nsep"></div>O sistema é invariante no tempo?',
        ask:{key:'m2-ti', choices:['Invariante no tempo','Não invariante no tempo'], answer:0}}]},
    {t:'reveal', at:2, items:[
      {t:'eq', tex:'\\begin{aligned}x_2(t)&=x_1(t-t_0)\\\\y_2(t)&=\\sin(x_2(t))=\\sin(x_1(t-t_0))\\\\y_1(t-t_0)&=\\sin(x_1(t-t_0))\\\\y_2(t)&=y_1(t-t_0)\\end{aligned}', label:'Compare os dois caminhos',
        note:'Eles coincidem para toda entrada e todo deslocamento, então o sistema é invariante no tempo.'}]}
  ]}
]},

{ id:'m2-ti-b', module:'M2', nav:'Invariância no tempo · contraexemplo', title:'Onde a invariância no tempo falha', src:'p. 13',
  objective:'Resolver o contraexemplo n·x[n] e nomear o padrão por trás de cada falha.',
  keywords:'invariancia no tempo contraexemplo n x[n] variavel de tempo explicita independente da linearidade', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 2 · Propriedade 5', src:'p. 13'},
  {t:'title', text:'Contraexemplos de Invariância no Tempo'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    /* Three panels on one n axis: the common input, then the result of each
       path in the order of the cards on the right. The dashed line at n = 1
       is where the two results differ. */
    {t:'fig', frame:true, grow:true, svg:()=>{
      const H = P.hOverride || 420, h = Math.round(H/3); P.hOverride = null;
      const panel = (ylabel, f, col, tag)=>{
        const a=P.Axes({w:560,h,xr:[-3,4],yr:[-0.3,1.4],grid:false,xlabel:'n',ylabel,xnameDrop:PJ()?36:30,
          pad:{l:46,r:30,t:12,b:24},xticksOverride:[-3,-2,-1,0,1,2,3],yticksOverride:[0,1]});
        a.vline(1,{color:C.muted});
        a.stem(disc(f,-3,3),{color:col,r:4});
        if(tag) a.note(3.9,1.05,tag,{tex:true,color:col,fs:15,anchor:'end'});
        return a.svg(); };
      /* each panel is a nested svg; the inline size outweighs the
         figure.fig svg rule, which would stretch it to the whole figure */
      const place = (svg,y)=>svg.replace('<svg ',`<svg x="0" y="${y}" width="560" height="${h}" style="width:560px;height:${h}px" `);
      return `<svg viewBox="0 0 560 ${3*h}" xmlns="http://www.w3.org/2000/svg" role="img">`
        + place(panel('x_1[n]=\\delta[n]', n=>n===0?1:0, C.in, '\\text{entrada}'),0)
        + place(panel('y_1[n-1]=0', ()=>0, C.out, '\\text{caminho 2}'),h)
        + place(panel('y_2[n]=\\delta[n-1]', n=>n===1?1:0, C.err, '\\text{caminho 1}'),2*h)
        + '</svg>'; },
      caption:'O impulso $\\delta[n]$ está em $n=0$, onde o fator $n$ vale 0, então o caminho 2 dá zero em toda parte. O caminho 1 leva o impulso para $n=1$, onde o fator vale 1, então ele sobrevive. Os resultados diferem em $n=1$.'}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$y[n]=n\\,x[n]$.<div class="nsep"></div>O sistema é invariante no tempo?',
      ask:{key:'m2-ti-b', choices:['Invariante no tempo','Não invariante no tempo'], answer:1}},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\begin{aligned}x_1[n]&=\\delta[n]\\\\y_1[n]&=n\\delta[n]=0\\\\y_1[n-1]&=0\\end{aligned}', label:'Caminho 2 · desloque a saída'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', tex:'\\begin{aligned}x_2[n]&=\\delta[n-1]\\\\y_2[n]&=n\\delta[n-1]\\\\&=1\\cdot\\delta[n-1]=\\delta[n-1]\\neq0\\end{aligned}', label:'Caminho 1 · desloque a entrada',
        note:'Os caminhos discordam, então o sistema não é invariante no tempo. O $n$ explícito na regra não se move com a entrada.'}]}
  ]}
]},

{ id:'m2-ti-c', module:'M2', nav:'Invariância no tempo · mudança de escala', title:'A Mudança de Escala no Tempo Quebra a Invariância no Tempo', src:'p. 13',
  objective:'Mostrar que um argumento com mudança de escala quebra a invariância no tempo sem uma variável de tempo explícita.',
  keywords:'invariancia no tempo mudanca de escala no tempo compressao x(2t) reflexao contraexemplo dois caminhos',
  slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 2 · Propriedade 5', src:'p. 13'},
  {t:'title', text:'Mudança de Escala Quebra a Invariância no Tempo'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'t0', label:'$t_0$', min:0, max:3, step:0.25, v:2, show:v=>'$'+num(v)+'$ s'}]},
      svg:v=>{
      const t0=v?v.t0:2;
      const a=P.Axes({w:560,h:380,xr:[-2.5,4.5],yr:[-0.3,1.6],xlabel:'t\\;(\\text{s})',ylabel:'\\text{amplitude}',
        pad:{l:50,r:24,t:20,b:34},xstep:1,ytarget:2});
      const lo1=t0/2-1, hi1=t0/2+1, lo2=t0-1, hi2=t0+1;
      const p1=t=>(t>lo1&&t<hi1)?1:0, p2=t=>(t>lo2&&t<hi2)?1:0;
      a.area(p1,lo1,hi1,{color:'rgba(166,59,42,.12)'});
      a.area(p2,lo2,hi2,{color:'rgba(74,122,70,.14)'});
      a.curve(p1,{color:C.err,n:1400});
      a.curve(p2,{color:C.out,dash:'8 5',n:1400});
      return a.svg(); },
      caption:'Com $x_1(t)=1$ para $|t|<2$, o caminho 1 desloca o pulso de saída de $t_0/2$ e o caminho 2 de $t_0$. Em $t_0=2$ eles cobrem $0<t<2$ e $1<t<3$.'},
    {t:'legend', items:[['err','$y_2(t)$'],['out','$y_1(t-t_0)$',true]], at:'tl'}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$y(t)=x(2t)$.<div class="nsep"></div>O sistema é invariante no tempo?',
      ask:{key:'m2-ti-c', choices:['Invariante no tempo','Não invariante no tempo'], answer:1}},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\begin{aligned}x_2(t)&=x_1(t-t_0)\\\\y_2(t)&=x_2(2t)=x_1(2t-t_0)\\end{aligned}', label:'Caminho 1 · desloque a entrada'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', tex:'\\begin{aligned}y_1(t)&=x_1(2t)\\\\y_1(t-t_0)&=x_1\\bigl(2(t-t_0)\\bigr)=x_1(2t-2t_0)\\end{aligned}', label:'Caminho 2 · desloque a saída',
        note:'Os deslocamentos diferem, $t_0$ contra $2t_0$. O sistema não é invariante no tempo.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'warn', head:'Um segundo padrão', html:'A regra não tem $t$ explícito. A falha vem do argumento: uma mudança de escala como $x(2t)$ ou uma reflexão como $x[-n]$ altera o tamanho ou o sentido de todo deslocamento.'}]}
  ]}
]},

{ id:'m2-linear', module:'M2', nav:'Linearidade', title:'Linearidade', src:'p. 14',
  objective:'Enunciar a superposição e resolver um exemplo completo.',
  keywords:'linearidade superposicao aditividade homogeneidade escala termo cruzado', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 2 · Propriedade 6', src:'p. 14'},
  {t:'title', text:'Linearidade'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$x_1\\to y_1$','$x_2\\to y_2$','Superposição']},
      svg:v=>{
      const k=v?v.frame:0, H=Math.max(P.hOverride||440,400), dy=((H-400)/2).toFixed(1); P.hOverride=null;
      const row=(y,xin,yout)=>[
        {t:'arrow',x1:30,y1:y,x2:205,y2:y},{t:'box',x:205,y:y-32,w:150,h:64,label:'S',tex:true},
        {t:'arrow',x1:355,y1:y,x2:530,y2:y},
        {t:'text',x:117,y:y-16,label:xin,tex:true,fs:15},{t:'text',x:443,y:y-16,label:yout,tex:true,fs:15}];
      const groups=[
        row(70,'x_1(t)','y_1(t)'),
        row(190,'x_2(t)','y_2(t)'),
        [...row(330,'a\\,x_1(t)+b\\,x_2(t)','a\\,y_1(t)+b\\,y_2(t)'),
         {t:'line',d:'M15,276 H545 V384 H15 Z',color:C.coral}]
      ];
      // rows build up one per Next: the two known pairs, then the combined input
      const body=groups.map((items,i)=>`<g opacity="${Math.max(0,Math.min(1,k-i+1)).toFixed(3)}">${place(P.blocks({w:560,h:400,items}),dy,560,400)}</g>`).join('');
      return `<svg viewBox="0 0 560 ${H}" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Inter,-apple-system,sans-serif">${body}</svg>`; },
      caption:'$x_1$ dá $y_1$ e $x_2$ dá $y_2$. Num sistema linear, a entrada $a\\,x_1+b\\,x_2$ dá $a\\,y_1+b\\,y_2$.'}
  ], right:[
    {t:'eq', key:true, result:true, tex:'a\\,x_1+b\\,x_2\\;\\longrightarrow\\;a\\,y_1+b\\,y_2', label:'Resultado-chave · Superposição', note:'$a$ e $b$ são complexos. $x_1$ produz $y_1$ e $x_2$ produz $y_2$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Dados', html:'$y(t)=2\\pi\\,x(t)$.<div class="nsep"></div>O sistema é linear?',
        ask:{key:'m2-linear', choices:['Linear','Não linear'], answer:0}}]},
    {t:'reveal', at:2, items:[
      {t:'eq', tex:'\\begin{aligned}S\\{ax_1+bx_2\\}&=2\\pi(ax_1+bx_2)\\\\&=a(2\\pi x_1)+b(2\\pi x_2)\\\\&=a\\,y_1+b\\,y_2\\end{aligned}', label:'Aplique a superposição',
        note:'Os dois caminhos coincidem, então o sistema é linear.'}]}
  ]}
]},

{ id:'m2-linear-b', module:'M2', nav:'Um quadrado', title:'Uma Regra que Não É Linear', src:'p. 14',
  objective:'Mostrar que o quadrado da entrada não satisfaz a superposição.',
  keywords:'quadrado termo cruzado homogeneidade nao linear', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 2 · Propriedade 6', src:'p. 14'},
  {t:'title', text:'Uma Regra que Não É Linear'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$x_1\\to y_1$','$x_2\\to y_2$','Entrada combinada']},
      svg:v=>{
      const k=v?v.frame:0, H=Math.max(P.hOverride||440,400), dy=((H-400)/2).toFixed(1); P.hOverride=null;
      const row=(y,xin,yout)=>[
        {t:'arrow',x1:30,y1:y,x2:205,y2:y},{t:'box',x:205,y:y-32,w:150,h:64,label:'S',tex:true},
        {t:'arrow',x1:355,y1:y,x2:530,y2:y},
        {t:'text',x:117,y:y-16,label:xin,tex:true,fs:15},{t:'text',x:443,y:y-16,label:yout,tex:true,fs:15}];
      const groups=[
        row(60,'x_1[n]','x_1^2[2n]'),
        row(170,'x_2[n]','x_2^2[2n]'),
        [...row(300,'a\\,x_1+b\\,x_2','y_3[n]'),
         {t:'text',x:280,y:370,label:'y_3\\neq a\\,y_1+b\\,y_2',tex:true,fs:16,color:C.coral},
         {t:'line',d:'M15,246 H545 V390 H15 Z',color:C.coral}]
      ];
      // same three rows as the Linearity slide; the third one fails
      const body=groups.map((items,i)=>`<g opacity="${Math.max(0,Math.min(1,k-i+1)).toFixed(3)}">${place(P.blocks({w:560,h:400,items}),dy,560,400)}</g>`).join('');
      return `<svg viewBox="0 0 560 ${H}" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Inter,-apple-system,sans-serif">${body}</svg>`; },
      caption:'Cada entrada sozinha sai elevada ao quadrado. A entrada combinada sai como $(a\\,x_1[2n]+b\\,x_2[2n])^2$, que contém o termo cruzado $2ab\\,x_1[2n]x_2[2n]$.'}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$y[n]=\\bigl(x[2n]\\bigr)^{2}$.<div class="nsep"></div>O sistema é linear?',
      ask:{key:'m2-linear-b', choices:['Linear','Não linear'], answer:1}},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\begin{aligned}y_3[n]&=\\bigl(ax_1[2n]+bx_2[2n]\\bigr)^2\\\\&=a^2x_1^2[2n]+2ab\\,x_1[2n]x_2[2n]+b^2x_2^2[2n]\\end{aligned}', label:'Combine e depois aplique o sistema'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', tex:'a\\,y_1[n]+b\\,y_2[n]=a\\,x_1^2[2n]+b\\,x_2^2[2n]\\neq y_3[n]', label:'Aplique e depois combine',
        note:'Não há termo cruzado, e as potências de $a$ e $b$ diferem. O sistema não é linear.'}]}
  ]}
]},

{ id:'m2-workflow', module:'M2', nav:'Roteiro de classificação', title:'Um roteiro que você pode justificar', src:'pp. 11–14',
  objective:'Dar uma ordem de ataque repetível para classificar um sistema desconhecido.',
  keywords:'roteiro classificacao ordem estrategia lista de verificacao', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 2 · Método', src:'pp. 11–14'},
  {t:'title', text:'Roteiro de Classificação de Sistemas'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const rows=[
        ['y(t)=2\\pi x(t)',           [1,1,1,1,1,1]],
        ['y[n]=x[n-1]',               [0,1,1,1,1,1]],
        ['y(t)=x^{2}(t)',             [1,0,1,1,1,0]],
        ['y[n]=n\\,x[n]',             [1,0,1,0,0,1]],
        ['y[n]=\\sum_{k\\le n}x[k]',  [0,1,1,0,1,1]],
        ['y[n]=x[-n]',                [0,1,0,1,0,1]],
        ['y[n]=(x[2n])^{2}',          [0,0,0,1,0,0]]
      ];
      const cols=['mem','inv','caus','estab','IT','lin'];
      const W=560,H=470,x0=190,cw=60,rh=56;
      const g=[`<text x="8" y="30" font-size="13" fill="${C.slate}" font-family="ui-monospace,monospace" letter-spacing="1.4">SISTEMA</text>`];
      cols.forEach((c,i)=>g.push(`<text x="${x0+cw*i+cw/2}" y="30" font-size="12" fill="${C.slate}" text-anchor="middle" font-family="ui-monospace,monospace" letter-spacing="1.2">${c.toUpperCase()}</text>`));
      rows.forEach((r,j)=>{
        const y=74+rh*j;
        g.push(`<line x1="0" y1="${y-26}" x2="${W}" y2="${y-26}" stroke="${C.grid}"/>`);
        g.push(P.texName(r[0],{xLeft:8, baseline:y+12, size:14, color:C.ink, figW:x0-16}));
        r[1].forEach((v,i)=>g.push(`<text x="${x0+cw*i+cw/2}" y="${y+2}" dominant-baseline="central" font-size="16" text-anchor="middle"
          fill="${v?'#4A7A46':'#A63B2A'}">${v?'✓':'✗'}</text>`));
      });
      return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" font-family="Inter,-apple-system,sans-serif">${g.join('')}</svg>`;
    }, caption:'Cada coluna é uma propriedade. As linhas mostram por que os testes são separados.'}
  ], right:[
    {t:'note', kind:'def', head:'Método', html:'<ol class="steps"><li>Procure um $t$ ou $n$ explícito, ou um argumento com mudança de escala ou reflexão: teste a invariância no tempo.</li><li>Teste a linearidade com um escalar e uma soma.</li><li>Leia cada argumento da entrada para memória e causalidade.</li><li>Teste a estabilidade, depois a invertibilidade.</li></ol>'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'ok', head:'Uma implicação', html:'Ser sem memória implica ser causal. Um sistema causal não precisa ser estável, e um sistema linear não precisa ser invariante no tempo.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$y(t)=x(t)+1$.<div class="nsep"></div>Qual propriedade falha?',
        ask:{key:'m2-workflow', choices:['Linearidade','Invariância no tempo','Causalidade'], answer:0,
          why:'A entrada nula dá $y=1$, mas um sistema linear leva a entrada nula à saída nula.'}}]}
  ]}
]},

REAL_SYSTEMS,

{ id:'m2-lab-d', module:'M2', nav:'Laboratório {lab} · Verificador de propriedades', title:'Laboratório {lab} — Verificador de Propriedades de Sistemas', src:'pp. 11–14, 21',
  objective:'Prever as seis propriedades de treze sistemas e depois ler cada demonstração ou contraexemplo.',
  slide:true, keywords:'laboratorio sistema verificador de propriedades criterio contraexemplo interativo', steps:0, blocks:[
  {t:'eyebrow', text:'Laboratório interativo', src:'pp. 11–14, 21'},
  {t:'title', text:'Laboratório {lab} · Propriedades de Sistemas'},
  {t:'lede', text:'Primeiro responda sim ou não para cada propriedade. A demonstração ou o contraexemplo abre depois da sua resposta.'},
  {t:'lab', id:'D'}
]},

{ id:'m2-code-props', module:'M2', nav:'Código · Propriedades de sistemas', title:'Propriedades de Sistemas em Código', src:'pp. 11–14',
  objective:'Testar memória, estabilidade, invariância no tempo e linearidade em MATLAB e em Python, prevendo cada resultado antes de executar.',
  keywords:'codigo matlab python programa acumulador memoria estabilidade invariancia no tempo superposicao executar',
  slide:true, steps:0, budget:'a code page: the program draws its own figure', blocks:[
  {t:'eyebrow', text:'Módulo 2 · Propriedades de sistemas em código', src:'pp. 11–14'},
  {t:'title', text:'Propriedades de Sistemas em Código'},
  {t:'raw', html:()=>CODEBANK.page('m2-code-props')}
]},

{ id:'m2-quick', module:'M2', nav:'Verificação rápida', title:'Verificação rápida', src:'pp. 11–14',
  objective:'Verificar as seis propriedades com doze previsões curtas.',
  keywords:'verificacao rapida prever memoria invertivel causal estavel invariante no tempo linear LIT',
  budget:'A set of twelve prediction cards; the questions carry no figure.',
  slide:true, steps:0, blocks:[
  {t:'eyebrow', text:'Módulo 2 · Verificação rápida', src:'pp. 11–14'},
  {t:'title', text:'Verificação Rápida'},
  {t:'grid', cols:4, gap:'22px 20px', style:'flex:1;grid-auto-rows:1fr;padding-bottom:8px', items:[
    [{t:'note', kind:'def', head:'Memória', html:'$y[n]=x[n]+x[n-2]$ é',
      ask:{key:'m2-qc0', choices:['sem memória','um sistema com memória'], answer:1,
        why:'A saída em $n$ usa $x[n-2]$, uma amostra anterior.'}}],
    [{t:'note', kind:'def', head:'Memória', html:'Um sistema sem memória é sempre',
      ask:{key:'m2-qc1', choices:['causal','estável','linear'], answer:0,
        why:'Ele usa só a entrada presente, então nunca usa uma entrada futura.'}}],
    [{t:'note', kind:'def', head:'Invertibilidade', html:'$y(t)=3x(t)-1$ é',
      ask:{key:'m2-qc2', choices:['invertível','não invertível'], answer:0,
        why:'A entrada é recuperada como $x(t)=\\bigl(y(t)+1\\bigr)/3$.'}}],
    [{t:'note', kind:'def', head:'Invertibilidade', html:'$y[n]=x[2n]$ é',
      ask:{key:'m2-qc3', choices:['invertível','não invertível'], answer:1,
        why:'As amostras de índice ímpar nunca chegam à saída, então duas entradas que só diferem nelas dão a mesma saída.'}}],
    [{t:'note', kind:'def', head:'Causalidade', html:'$y[n]=\\sum_{k=n}^{\\infty}x[k]$ é',
      ask:{key:'m2-qc4', choices:['causal','não causal'], answer:1,
        why:'A soma usa $x[k]$ para $k>n$, que são amostras futuras.'}}],
    [{t:'note', kind:'def', head:'Causalidade', html:'$y(t)=\\int_{t-1}^{t+1}x(\\tau)\\,\\d\\tau$ é',
      ask:{key:'m2-qc5', choices:['causal','não causal'], answer:1,
        why:'A integral vai até $\\tau=t+1$, um segundo no futuro.'}}],
    [{t:'note', kind:'def', head:'Estabilidade', html:'$y(t)=e^{x(t)}$ é',
      ask:{key:'m2-qc6', choices:['estável (BIBO)','não estável (BIBO)'], answer:0,
        why:'Se $|x(t)|<B$, então $0<y(t)<e^{B}$.'}}],
    [{t:'note', kind:'def', head:'Estabilidade', html:'$y[n]=x[n]+x[n-1]+x[n-2]$ é',
      ask:{key:'m2-qc7', choices:['estável (BIBO)','não estável (BIBO)'], answer:0,
        why:'Se $|x[n]|<B$, então $|y[n]|<3B$ pela desigualdade triangular.'}}],
    [{t:'note', kind:'def', head:'Invariância no tempo', html:'$y(t)=x(t)+t$ é',
      ask:{key:'m2-qc8', choices:['invariante no tempo','não invariante no tempo'], answer:1,
        why:'A entrada $x(t-t_0)$ dá $x(t-t_0)+t$, mas $y(t-t_0)=x(t-t_0)+t-t_0$.'}}],
    [{t:'note', kind:'def', head:'Invariância no tempo', html:'$y[n]=x[n]\\,x[n-1]$ é',
      ask:{key:'m2-qc9', choices:['invariante no tempo','não invariante no tempo'], answer:0,
        why:'A regra não tem $n$ explícito, então os dois fatores se deslocam com a entrada.'}}],
    [{t:'note', kind:'def', head:'Linearidade', html:'$y(t)=t\\,x(t)$ é',
      ask:{key:'m2-qc10', choices:['linear','não linear'], answer:0,
        why:'$t\\,(ax_1+bx_2)=a\\,t\\,x_1+b\\,t\\,x_2$. É linear, mas não é invariante no tempo.'}}],
    [{t:'note', kind:'def', head:'LIT', html:'Qual sistema é linear e invariante no tempo?',
      ask:{key:'m2-qc11', choices:['$y(t)=x(t-2)$','$y(t)=x(2t)$','$y(t)=x^{2}(t)$'], answer:0,
        why:'Um atraso preserva somas e deslocamentos. $x(2t)$ não é invariante no tempo e $x^{2}(t)$ não é linear.'}}]
  ]}
]},

{ id:'m2-synth', module:'M2', nav:'Síntese do Módulo 2', title:'Módulo 2 — o que levar adiante', src:'pp. 11–14',
  dark:true, objective:'Consolidar as seis propriedades e motivar a restrição a sistemas LIT.',
  keywords:'sintese resumo revisao modulo 2 LIT motivacao', steps:1, blocks:[
  {t:'eyebrow', text:'Módulo 2 · Síntese', src:'pp. 11–14'},
  {t:'title', text:'Revisão do Módulo 2'},
  /* Eight results as prompts, in the order of the module: the student names
     the test, then opens the card. The sketch on each card is the picture to
     remember. */
  {t:'raw', html:()=>RECALL.deck('m2', [
    {q:'Sem memória', glyph:G.mem,
     a:'<b>Sem memória.</b> A saída em $t$ usa só a entrada no mesmo $t$.'},
    {q:'Invertível', glyph:G.inv,
     a:'<b>Invertível.</b> Entradas diferentes dão saídas diferentes, então a entrada pode ser recuperada a partir da saída.'},
    {q:'Causal', glyph:G.caus,
     a:'<b>Causal.</b> A saída em $t$ usa só $x(\\tau)$ para $\\tau\\le t$.'},
    {q:'Estável (BIBO)', glyph:G.stab,
     a:'<b>Estável (BIBO).</b> Toda entrada limitada dá uma saída limitada.'},
    {q:'Invariante no tempo', glyph:G.ti,
     a:'<b>Invariante no tempo.</b> $x(t-t_0)\\;\\to\\;y(t-t_0)$ para todo deslocamento $t_0$.'},
    {q:'Linear', glyph:G.lin,
     a:'<b>Linear.</b> $ax_1+bx_2\\;\\to\\;ay_1+by_2$ para todos $a$ e $b$.'},
    {tag:'Método', q:'Como se prova ou se refuta uma propriedade?', glyph:G.proof,
     a:'Uma demonstração deve valer para <b>toda</b> entrada. <b>Um</b> contraexemplo explícito refuta a propriedade.'},
    {tag:'Método', q:'Ser sem memória implica ser causal?', glyph:G.imply,
     a:'<b>Sim.</b> A recíproca é falsa: $y[n]=x[n-1]$ é causal e tem memória.'}
  ], {cols:2})},
  {t:'reveal', at:1, items:[
    {t:'note', kind:'ok', head:'A afirmação que o Módulo 3 demonstra', html:'<span style="color:var(--graphite)">Se um sistema é linear e invariante no tempo, sua resposta a <b>uma</b> entrada, o impulso unitário, determina sua resposta a <b>toda</b> entrada.</span>'}]}
]},

/* Four optional projects for students who want to try the module on their own
   computer. They carry no grade and no code: each card gives an aim, what it
   practises, a few steps and what to look for. The briefs state no numerical
   answer, so they need no line in verify/. */
{ id:'m2-projects', module:'M2', nav:'Projetos para experimentar', title:'Projetos para Experimentar', src:'pp. 11–14',
  dark:true, objective:'Oferecer quatro projetos opcionais que testam propriedades de sistemas em sinais gravados e calculados.',
  keywords:'projetos matlab python linearidade invariancia no tempo saturacao canal com desvanecimento verificador de propriedades',
  steps:0, blocks:[
  {t:'eyebrow', text:'Módulo 2 · Projetos', src:'pp. 11–14'},
  {t:'title', text:'Projetos para Experimentar'},
  {t:'raw', html:()=>PROJECTS.deck('m2', [
    {title:'Teste a superposição numa gravação', glyph:G.listen,
     aim:'Usar duas gravações para testar se um efeito sonoro é linear.',
     learn:['O teste de superposição com sinais reais.',
            'A diferença entre um efeito linear e um efeito de ceifamento.',
            'Como medir um erro pequeno entre dois sinais.'],
     steps:['Grave dois sons curtos $x_1[n]$ e $x_2[n]$ de mesma duração.',
            'Aplique um eco $y[n]=x[n]+0.5\\,x[n-4000]$ a $x_1$, a $x_2$ e a $x_1+x_2$. Compare $y_3$ com $y_1+y_2$.',
            'Repita com um ceifador que limita cada amostra a $\\pm0.3$.',
            'Toque $y_3$ e $y_1+y_2$ para o ceifador e ouça a diferença.'],
     look:'O eco passa no teste a menos do erro de arredondamento. O ceifador falha, e o erro é maior onde os dois sons se sobrepõem e são fortes.'},
    {title:'Escreva um verificador de propriedades', glyph:G.proof,
     aim:'Escrever um programa que procure contraexemplos para a linearidade e a invariância no tempo.',
     learn:['Os testes de dois caminhos escritos como código.',
            'Por que um teste com exemplos pode refutar uma propriedade, mas não pode prová-la.',
            'Entradas aleatórias como busca de contraexemplos.'],
     steps:['Escreva uma função que aplique a regra de um sistema a uma sequência, por exemplo $y[n]=n\\,x[n]$ ou $y[n]=x^{2}[n]$.',
            'Sorteie entradas $x_1$, $x_2$ e escalares $a$, $b$ aleatórios. Compare $S\\{ax_1+bx_2\\}$ com $aS\\{x_1\\}+bS\\{x_2\\}$.',
            'Desloque uma entrada aleatória de $n_0$ e compare os dois caminhos do teste de invariância no tempo.',
            'Execute os dois testes nos sistemas da tabela de classificação.'],
     look:'Um teste que falha é uma demonstração de que a propriedade falha. Um teste que passa em 1000 entradas é só um indício. Procure um sistema que passe em todo teste aleatório e mesmo assim não seja linear.'},
    {title:'Quão linear é um amplificador que satura?', glyph:G.sat,
     aim:'Medir quanto $y=\\tanh(x)$ se afasta de um sistema linear à medida que a entrada cresce.',
     learn:['Um sistema não linear que é quase linear para entradas pequenas.',
            'Uma aproximação linear em torno de um ponto de operação.',
            'Como enunciar a faixa em que uma aproximação vale.'],
     steps:['Tome $x(t)=A\\sin(2\\pi t)$ para várias amplitudes $A$ entre 0.01 e 3.',
            'Para cada $A$, calcule $y=\\tanh(x)$ e compare com a estimativa linear $y\\approx x$.',
            'Trace o maior erro em função de $A$ em eixos logarítmicos.',
            'Escolha o maior $A$ para o qual o erro fica abaixo de um por cento de $A$.'],
     look:'Para $A$ pequeno, o amplificador é linear com boa aproximação. O erro cresce depressa quando os picos chegam à parte plana de $\\tanh$.'},
    {title:'Um canal que muda com o tempo', glyph:G.fade,
     aim:'Ver por que um canal de rádio com desvanecimento é linear, mas não invariante no tempo.',
     learn:['Um sistema $y(t)=g(t)\\,x(t)$ com um ganho que varia devagar.',
            'O teste de invariância no tempo aplicado a um modelo real.',
            'Invariância no tempo num intervalo curto de tempo.'],
     steps:['Seja $g(t)=1+0.5\\cos(2\\pi\\,0.2\\,t)$ e $y(t)=g(t)\\,x(t)$.',
            'Verifique a linearidade com duas entradas e dois escalares.',
            'Aplique o teste de dois caminhos para a invariância no tempo com um pulso curto e deslocamentos $t_0=0.1$ s e $t_0=2$ s.',
            'Encontre o maior deslocamento para o qual os dois caminhos diferem menos de cinco por cento.'],
     look:'O canal passa no teste de linearidade para todo par. Falha no teste de invariância no tempo, mas só um pouco para deslocamentos curtos. Num intervalo curto, ele pode ser tratado como invariante no tempo.'}
  ])}
]}
];
window.SCENES_M2 = SC;
})();
