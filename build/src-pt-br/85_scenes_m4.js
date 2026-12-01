/* ==========================================================================
   Module 4 — Fourier Series  [Source: 22–41]
   ========================================================================== */
(function(){
const P = PLOT, C = P.COL;

/* stems over an integer range */
const D = (f,a,b)=>{const o=[];for(let n=Math.ceil(a);n<=b;n++)o.push([n,f(n)]);return o;};
const cl = u=>Math.max(0,Math.min(1,u));
/* Axes with one unit the same length on both axes, for figures in the complex
   plane (the same helper as in Module 1) */
const eqAxes=o=>{ const h=P.hOverride||o.h, q=Object.assign({},o,{h});
  const pr=P.Axes(q), k=(pr.x1-pr.x0)/(pr.y0-pr.y1), c=(o.xr[0]+o.xr[1])/2, half=(o.yr[1]-o.yr[0])*k/2;
  return P.Axes(Object.assign(q,{xr:[c-half,c+half]})); };
const num =v=>String(Math.round(v*100)/100);
/* a group drawn at an opacity: the faint given signal on a sketch slide, or a
   state fading in or out while a figure plays between frames */
const fade=(a,o,f)=>{ if(o<=0) return; a.raw(`<g opacity="${o.toFixed(3)}">`); f(); a.raw('</g>'); };
/* the invisible data area a sketch is drawn in */
const skArea=a=>a.raw(`<rect class="sk-area" x="${a.x0}" y="${a.y1}" width="${a.x1-a.x0}" height="${a.y0-a.y1}" fill="none"/>`);
/* the standard slide axes: one figure in the left column of a 5:7 slide */
/* In projector mode the labels are larger, and an axis name that Axes sets
   inside the data area (the zero line lies inside the range) meets the curves,
   the sketch frame or the lower axis line. A figure that asks for it (dropX)
   sets the name under the data area there: the lower margin is made what the
   name needs, and the drop, which Axes measures from the zero line, is solved
   for that margin. Normal mode is left as it is. */
const dropX = o => {
  const L = P.labelScale(), ya = o.yr[0], yb = o.yr[1];
  if(!o.dropX || L <= 1 || !o.xlabel || !(ya <= 0 && yb >= 0)) return o;
  const h0 = P.hOverride, t = P.Axes(o); P.hOverride = h0;   /* the drawn height and top margin */
  const NB = 26*L, G = NB + 2, Pb = Math.max((o.pad||{}).b || 40, G + 0.42*NB + 1), f = -ya/(yb - ya);
  return Object.assign({}, o, {pad:Object.assign({}, o.pad||{}, {b:Pb}), xnameDrop:G + f*(t.H - t.y1 - Pb)});
};
const AX = o => P.Axes(dropX(Object.assign({w:560,h:380,pad:{l:52,r:24,t:20,b:34},xtarget:7,ytarget:3,texTicks:true}, o)));
/* two axes in one figure, the upper panel over the lower one. Each builder
   takes a height and returns an svg; the halves are placed as nested svgs. A
   grown figure hands its height through P.hOverride, which is taken here and
   split, so that neither panel claims the whole of it. */
const stack2 = (top,bot,share=0.5)=>{
  const H = P.hOverride || 380, h = H*share, h2 = H-h; P.hOverride = null;
  return `<svg viewBox="0 0 560 ${H}" xmlns="http://www.w3.org/2000/svg" role="img">`
    + top(h).replace('<svg ',`<svg x="0" y="0" width="560" height="${h}" `)
    + bot(h2).replace('<svg ',`<svg x="0" y="${h}" width="560" height="${h2}" `) + '</svg>'; };

/* the periodic rectangular wave of this module: 1 on |t| < T1, zero to T/2 */
const rectWave = (t,T,T1)=>{ let u = t - T*Math.round(t/T); return Math.abs(u) < T1 ? 1 : 0; };
/* its partial sum, built from the coefficients this module derives */
const rectPS = (t,N,T,T1)=>{ let s = 2*T1/T;
  for(let k=1;k<=N;k++) s += 2*Math.sin(2*Math.PI*k*T1/T)/(Math.PI*k)*Math.cos(2*Math.PI*k*t/T);
  return s; };
/* the sawtooth of this module: x(t) = t on -T/2 < t < T/2, repeated */
const sawWave = (t,T)=>{ let u = t - T*Math.round(t/T); return u; };
const sawPS = (t,N,T)=>{ let s = 0;
  for(let k=1;k<=N;k++) s += -(T/(k*Math.PI))*Math.cos(k*Math.PI)*Math.sin(2*Math.PI*k*t/T);
  return s; };
/* discrete-time rectangular wave coefficients, both branches */
const dtRect = (k,N,N1)=>{ const r = k/N;
  if(Math.abs(r - Math.round(r)) < 1e-12) return (2*N1+1)/N;
  return Math.sin(2*Math.PI*k*(N1+0.5)/N)/(N*Math.sin(Math.PI*k/N)); };
/* coefficients of the rectangular wave with T0 = 4 T1 */
const aq = k=>k===0?0.5:Math.sin(Math.PI*k/2)/(Math.PI*k);
/* coefficients of the discrete sawtooth x[n] = n on -5..5, N = 11: a_k = -j S(k) */
const sawS = k=>{ let s=0; for(let m=1;m<=5;m++) s+=(2*m/11)*Math.sin(2*Math.PI*k*m/11); return s; };

Object.assign(CONTENT.GLOSS, {
  ak:{ s:'a_k', d:'Coeficiente da série de Fourier de índice harmônico $k$. É um número complexo: $|a_k|$ é a amplitude da $k$-ésima harmônica e $\\angle a_k$ é sua fase.', go:'m4-fs-synth' },
  bk:{ s:'b_k', d:'Coeficiente da série de Fourier da saída de um sistema linear invariante no tempo, $b_k=a_kH(jk\\omega_0)$.', go:'m4-lti' },
  Hs:{ s:'H(s)', d:'Autovalor de um sistema linear invariante no tempo de tempo contínuo para a autofunção $e^{st}$.', go:'m4-eigen-ct' },
  Hz:{ s:'H(z)', d:'Autovalor de um sistema linear invariante no tempo de tempo discreto para a autofunção $z^{n}$.', go:'m4-eigen-dt' },
  Hjw:{ s:'H(j\\omega)', d:'Resposta em frequência de um sistema de tempo contínuo, $H(s)$ calculada em $s=j\\omega$. Indica o que o sistema faz com a exponencial complexa de frequência angular $\\omega$ rad/s.', go:'m4-lti' },
  Hejw:{ s:'H(e^{j\\omega})', d:'Resposta em frequência de um sistema de tempo discreto, $H(z)$ calculada em $z=e^{j\\omega}$. É periódica em $\\omega$, com período $2\\pi$.', go:'m4-dt-filt' },
  eigen:{ s:'\\text{autofunção}', d:'Um sinal que um sistema devolve com a forma inalterada, multiplicado por uma constante. Para todo sistema linear invariante no tempo, as exponenciais complexas são as autofunções.', go:'m4-eigen-ct' },
  mse:{ s:'\\text{MSE}', d:'Erro quadrático médio entre um sinal e uma série de Fourier truncada, calculado como média sobre um período.', go:'m4-howmany' }
});

/* ---- everyday signals, one gallery slide at the end of each teaching
       section. The traces are schematic; each keeps the feature its section
       is about. A figure with two traces carries its legend as a third entry. */
const EXO = o => dropX(Object.assign({w:520,h:250,pad:{l:60,r:26,t:24,b:40},ytarget:3}, o));
function realGallery(cfg){
  return { id:cfg.id, module:'M4', nav:cfg.nav, title:cfg.title, src:cfg.src,
    objective:cfg.objective, keywords:cfg.keywords,
    budget:cfg.budget||'A gallery of four everyday signals; each figure is one example.',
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
/* a laboratory scene: the title, then the laboratory itself */
function labScene(cfg){
  return { id:cfg.id, module:'M4', nav:'Laboratório {lab} · '+cfg.nav, title:'Laboratório {lab} — '+cfg.title, src:cfg.src,
    objective:cfg.objective, slide:true, keywords:cfg.keywords, steps:0, blocks:[
    {t:'eyebrow', text:'Laboratório interativo', src:cfg.src},
    {t:'title', text:'Laboratório {lab} · '+cfg.nav},
    {t:'lab', id:cfg.lab}
  ]};
}
/* a code page: the programs of one section, paged one at a time */
function codeScene(cfg){
  return { id:cfg.id, module:'M4', nav:'Código · '+cfg.nav, title:cfg.title, src:cfg.src,
    objective:cfg.objective, keywords:cfg.keywords,
    slide:true, steps:0, budget:'a code page: the program draws its own figure', blocks:[
    {t:'eyebrow', text:'Módulo 4 · '+cfg.eyebrow, src:cfg.src},
    {t:'title', text:cfg.title},
    {t:'raw', html:()=>CODEBANK.page(cfg.id)}
  ]};
}

/* Small sketches for the summary and project cards. Both pages are navy, so
   they are drawn in the dark-page signal tints. */
const G = (()=>{
  const sv = b => `<svg viewBox="0 0 92 44">${b}</svg>`;
  const ln = (d,c,w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w||2}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const dot = (x,y,c) => `<circle cx="${x}" cy="${y}" r="2.4" fill="${c}"/>`;
  const st = (x,y,c,base) => ln(`M${x} ${base||40} V${y}`,c,1.8)+dot(x,y,c);
  const tr = (f,c,w,x0,x1) => ln('M'+[...Array(Math.round((x1||90)-(x0||2))+1)].map((_,i)=>{ const x=(x0||2)+i; return x+','+f(x).toFixed(1); }).join('L'),c,w||1.8);
  const box = (x,y,w,h,c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${c}" stroke-width="1.6"/>`;
  const AX='rgba(239,231,216,.30)', CY='#4FBECE', GR='#82C27B', RD='#E8785F', VI='#AC99DC', AM='#E5B255';
  const sq = x=>{ const u=((x-2)%28+28)%28; return u<14?10:34; };
  return {
    eigen:  sv(tr(x=>22-10*Math.sin(x/4),CY,1.6,2,24)+ln('M26 22 H32',AX,1.3)+box(33,13,24,18,AM)+ln('M58 22 H64',AX,1.3)
               +tr(x=>22-6*Math.sin(x/4-1),GR,1.6,66,90)),
    synth:  sv(tr(x=>24-6*Math.sin(x/7),CY,1.2)+tr(x=>24-3*Math.sin(3*x/7),VI,1.2)+tr(x=>24-6*Math.sin(x/7)-3*Math.sin(3*x/7),GR,2)),
    probe:  sv(ln('M1 24 H91',AX,1)+`<path d="M2 24 ${[...Array(89)].map((_,i)=>'L'+(2+i)+' '+(24-14*Math.pow(Math.sin((2+i)/7),2)).toFixed(1)).join(' ')} L90 24 Z" fill="${AM}" fill-opacity=".35"/>`
               +tr(x=>24-14*Math.pow(Math.sin(x/7),2),AM,1.6)),
    exist:  sv(ln('M1 40 H91',AX,1)+tr(x=>40-30/(1+Math.pow((x-46)/5,2)),RD,1.6)),
    rect:   sv(ln('M1 40 H91',AX,1)+[-4,-3,-2,-1,0,1,2,3,4].map(k=>st(46+k*10,40-(k===0?28:Math.abs(56*Math.sin(Math.PI*k/2)/(Math.PI*k))),k%2?CY:AX)).join('')),
    gibbs:  sv(ln('M1 34 H91',AX,1)+tr(sq,AX,1.2)+tr(x=>{ let s=22; for(let k=1;k<=15;k+=2) s-=12*4/Math.PI*Math.sin(2*Math.PI*k*(x-2)/28)/k*1; return Math.max(4,Math.min(42,s)); },GR,1.4)),
    dtfs:   sv(ln('M1 40 H91',AX,1)+[...Array(12)].map((_,i)=>st(6+i*7.5,40-[26,18,8,4,8,18][i%6],i<6?CY:VI)).join('')),
    sym:    sv(ln('M1 40 H91 M46 4 V42',AX,1)+[1,2,3,4].map(k=>st(46+k*9,40-28/k,CY)+st(46-k*9,40-28/k,CY)).join('')+st(46,6,AM)),
    power:  sv(ln('M1 40 H91',AX,1)+[[14,6],[26,16],[38,24],[50,29],[62,32],[74,34]].map(([x,y])=>`<rect x="${x-4}" y="${y}" width="8" height="${40-y}" fill="${AM}" fill-opacity=".55"/>`).join('')),
    lti:    sv(ln('M2 22 H22 M50 22 H70',AX,1.3)+box(22,12,28,20,AM)+st(76,8,GR,36)+st(84,20,GR,36)+st(10,8,CY,36)+st(16,12,CY,36)),
    pair:   sv(ln('M1 22 H91',AX,1)+tr(x=>22-7*Math.cos(x/6+0.5),RD,1.2)+tr(x=>22-14*Math.cos(x/6+0.5),GR,2)),
    tone:   sv(ln('M1 22 H91',AX,1)+tr(x=>{ let s=22; for(let k=1;k<=5;k+=2) s-=16/k*Math.sin(k*x/7); return s; },CY,1.6)),
    note:   sv(ln('M1 40 H91',AX,1)+[30,14,22,10,26,18,32,28].map((y,i)=>st(10+i*10,y,AM)).join('')),
    filt:   sv(tr(sq,AX,1.3)+tr(x=>{ const u=((x-2)%28+28)%28; return u<14 ? 34-24*(1-Math.exp(-u/4))+ (0) : 10+24*(1-Math.exp(-(u-14)/4)); },GR,1.8)),
    week:   sv(ln('M1 40 H91',AX,1)+[...Array(14)].map((_,i)=>st(5+i*6.4,40-(20+10*Math.cos(2*Math.PI*i/7)),i<7?CY:VI)).join(''))
  };
})();

const SC = [

{ id:'m4-open', module:'M4', nav:'Abertura do Módulo 4', title:'Série de Fourier', src:'pp. 22–41',
  dark:true, keywords:'modulo 4 serie de fourier harmonicas autofuncao visao geral periodico', steps:0, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Série de Fourier', src:'pp. 22–41'},
  {t:'title', level:1, text:'Série de Fourier'},
  {t:'lede', text:'A série de Fourier é usada para determinar a resposta de um sistema LIT a um sinal periódico. Um sistema LIT devolve cada exponencial complexa com a mesma forma e a multiplica por um único número complexo. Depois que um sinal periódico é escrito como uma soma dessas exponenciais, a convolução se torna uma multiplicação para cada harmônica.'},
  {t:'cols', ratio:'c-6-6', left:[
    {t:'raw', html:`<div style="margin-top:16px">
      <div style="font-family:var(--mono);font-size:12.5px;letter-spacing:.14em;color:var(--slate);margin-bottom:10px">O MÓDULO INTEIRO, EM DUAS LINHAS</div></div>`},
    {t:'eq', tex:'x(t)=\\sum_{k=-\\infty}^{\\infty}a_k\\,e^{jk\\omega_0 t}', label:'Síntese'},
    {t:'eq', tex:'a_k=\\frac{1}{T_0}\\int_{T_0}x(t)\\,e^{-jk\\omega_0 t}\\,\\d t', label:'Análise'},
    {t:'note', kind:'ok', head:'Propósito da representação', html:'<span style="color:var(--graphite)">A resposta em frequência indica como o sistema altera cada frequência. Multiplique cada coeficiente da entrada pelo valor da resposta em frequência na sua harmônica para obter o coeficiente da saída.</span>'}
  ], right:[
    /* A rectangular wave, then its partial sums with 1, 5 and 25 harmonics,
       drawn in one after another. The canvas is narrower than the column, so
       the traces read at back-row size on the navy page. */
    {t:'fig', svg:()=>{
      const a=P.Axes({w:520,h:330,xr:[-4,4],yr:[-0.35,4.1],grid:false,zeroAxes:false,arrows:false,
        pad:{l:14,r:14,t:14,b:14},xticksOverride:[],yticksOverride:[]});
      a.curve(t=>rectWave(t,4,1)+3,{color:'#7FC3CE',width:2.4,n:2400,anim:{delay:0,sweep:'#D9F3F7'}});
      a.curve(t=>rectPS(t,1,4,1)+2,{color:'#AC99DC',width:2.2,anim:{delay:.4}});
      a.curve(t=>rectPS(t,5,4,1)+1,{color:'#E5B255',width:2.2,anim:{delay:.8}});
      a.curve(t=>rectPS(t,25,4,1),{color:'#8FBF8A',width:2.2,n:2400,anim:{delay:1.2,sweep:'#E4F4E1'}});
      return a.svg(); }}
  ]}
]},

/* ======================================================= 4.1 the eigenfunction property */

{ id:'m4-objective', module:'M4', nav:'O objetivo deste módulo', title:'O Objetivo deste Módulo', src:'p. 22',
  objective:'Enunciar as duas propriedades que a família de sinais deste módulo deve ter.',
  keywords:'objetivo familia de sinais mudanca de escala combinacao linear LIT fator de escala', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 4 · A propriedade de autofunção', src:'p. 22'},
  {t:'title', text:'O Objetivo deste Módulo'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>P.blocks({w:760,h:570,items:[
      {t:'text',x:20,y:60,label:'Um sinal da família',fs:15,anchor:'start'},
      {t:'arrow',x1:258,y1:160,x2:316,y2:160,color:C.in},{t:'box',x:316,y:105,w:80,h:110,label:'S',tex:true,fs:20},
      {t:'arrow',x1:396,y1:160,x2:450,y2:160,color:C.out},
      {t:'text',x:250,y:167,label:'x_k(t)',tex:true,fs:20,anchor:'end',color:C.in},
      {t:'text',x:458,y:167,label:'\\lambda_k\\,x_k(t)',tex:true,fs:20,anchor:'start',color:C.out},
      {t:'text',x:20,y:320,label:'A combinação',fs:15,anchor:'start'},
      {t:'arrow',x1:258,y1:420,x2:316,y2:420,color:C.in},{t:'box',x:316,y:365,w:80,h:110,label:'S',tex:true,fs:20},
      {t:'arrow',x1:396,y1:420,x2:450,y2:420,color:C.out},
      {t:'text',x:250,y:427,label:'x(t)=\\sum_{k}a_k\\,x_k(t)',tex:true,fs:20,anchor:'end',color:C.in},
      {t:'text',x:458,y:427,label:'y(t)=\\sum_{k}a_k\\lambda_k\\,x_k(t)',tex:true,fs:20,anchor:'start',color:C.out}
    ]}), caption:'As duas propriedades permitem determinar a saída gerada por $x(t)$. Cada $x_k(t)$ permanece, e seu coeficiente $a_k$ é multiplicado por $\\lambda_k$.'}
  ], right:[
    {t:'note', kind:'def', head:'Objetivo', html:'Identificar uma família de sinais $\\{x_k(t)\\}$ com as duas propriedades abaixo.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'x_k(t)\\xrightarrow{\\quad S\\quad}\\lambda_k\\,x_k(t)', label:'Propriedade 1 · Apenas mudança de escala',
        note:'Todo sinal da família passa por qualquer sistema LIT apenas com uma mudança de escala. $\\lambda_k$ é um fator de escala.'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', tex:'x(t)=\\sum_{k=-\\infty}^{\\infty}a_k\\,x_k(t)', label:'Propriedade 2 · Combinação linear',
        note:'“Qualquer” sinal pode ser representado como uma “combinação linear” de sinais da família. Neste módulo, a família é $x_k(t)=e^{jk\\omega_0 t}$ e $x(t)$ é periódico.'}]}
  ]}
]},

{ id:'m4-eigen-ct', module:'M4', nav:'Autofunções · tempo contínuo', title:'Autofunções de Tempo Contínuo', src:'p. 22',
  objective:'Deduzir a propriedade de autofunção em tempo contínuo e nomear o autovalor.',
  keywords:'autofuncao autovalor exponencial complexa H(s) funcao de transferencia resposta em frequencia continuo', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 4 · A propriedade de autofunção', src:'p. 22'},
  {t:'title', text:'Autofunções de Tempo Contínuo'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    /* the output is written as two labels so each factor gets its own leader:
       H(s) to the eigenvalue, e^{st} to the eigenfunction */
    {t:'fig', frame:true, grow:true, svg:()=>P.blocks({w:700,h:520,items:[
      {t:'arrow',x1:66,y1:200,x2:140,y2:200,color:C.in},
      {t:'text',x:58,y:207,label:'e^{st}',tex:true,fs:26,anchor:'end',color:C.in},
      {t:'box',x:140,y:135,w:130,h:130,label:'h(t)',tex:true,fs:24},
      {t:'arrow',x1:270,y1:200,x2:344,y2:200,color:C.out},
      {t:'text',x:400,y:207,label:'H(s)',tex:true,fs:26,color:C.out},
      {t:'text',x:484,y:207,label:'e^{st}',tex:true,fs:26,color:C.in},
      {t:'line',d:'M400,156 V90',color:C.out},
      {t:'text',x:400,y:74,label:'constante complexa',fs:18,color:C.out},
      {t:'line',d:'M484,244 V320',color:C.in},
      {t:'arrow',x1:484,y1:320,x2:510,y2:320,color:C.in},
      {t:'text',x:518,y:326,label:'autofunção',fs:18,anchor:'start',color:C.in},
      {t:'line',d:'M400,244 V430',color:C.out},
      {t:'arrow',x1:400,y1:430,x2:510,y2:430,color:C.out},
      {t:'text',x:518,y:426,label:'autovalor',fs:18,anchor:'start',color:C.out},
      {t:'text',x:518,y:452,label:'independente do tempo',fs:15,anchor:'start',color:C.out}
    ]}),
      caption:'O sistema LIT com resposta ao impulso $h(t)$ devolve $e^{st}$ multiplicada por uma única constante complexa. A forma do sinal não muda.'}
  ], right:[
    {t:'note', kind:'def', head:'Autofunção', html:'Um sinal é uma <b>{{sym:eigen|autofunção}}</b> de um sistema quando a saída é o mesmo sinal multiplicado por uma constante. A constante é o <b>autovalor</b>.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\begin{aligned}y(t)&=h(t)*x(t)=\\int_{-\\infty}^{\\infty}h(\\tau)\\,x(t-\\tau)\\,\\d\\tau\\\\&=\\int_{-\\infty}^{\\infty}h(\\tau)\\,e^{s(t-\\tau)}\\,\\d\\tau=\\underbrace{\\left[\\int_{-\\infty}^{\\infty}h(\\tau)\\,e^{-s\\tau}\\,\\d\\tau\\right]}_{H(s)}e^{st}\\\\&=H(s)\\,e^{st}=H(s)\\,x(t)\\end{aligned}', label:'Substitua $x(t)=e^{st}$, $s$ complexo, na integral de convolução',
        note:'$e^{st}$ não depende de $\\tau$, então sai da integral. O que resta depende apenas de $s$.'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', key:true, tex:'\\begin{aligned}H(s)&=\\int_{-\\infty}^{\\infty}h(\\tau)\\,e^{-s\\tau}\\,\\d\\tau\\\\H(j\\omega)&=H(s)\\big|_{s=j\\omega}=\\int_{-\\infty}^{\\infty}h(\\tau)\\,e^{-j\\omega\\tau}\\,\\d\\tau\\end{aligned}', label:'Função de transferência e resposta em frequência',
        note:'$H(s)$ é a <b>função de transferência</b> do sistema. Para $s=j\\omega$, $\\omega$ real, a entrada é a exponencial complexa periódica $e^{j\\omega t}$, e $H(j\\omega)$ é a <b>resposta em frequência</b>: a transformada de Fourier de tempo contínuo de $h(t)$.'}]}
  ]}
]},

{ id:'m4-eigen-dt', module:'M4', nav:'Autofunções · tempo discreto', title:'Autofunções de Tempo Discreto', src:'p. 23',
  objective:'Deduzir a propriedade de autofunção em tempo discreto, nomear o autovalor e chegar à resposta em frequência.',
  keywords:'autofuncao discreta z^n autovalor H(z) funcao de transferencia resposta em frequencia transformada de fourier de tempo discreto sequencia', slide:true, steps:1, blocks:[
  {t:'eyebrow', text:'Módulo 4 · A propriedade de autofunção', src:'p. 23'},
  {t:'title', text:'Autofunções de Tempo Discreto'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>P.blocks({w:700,h:520,items:[
      {t:'arrow',x1:66,y1:200,x2:140,y2:200,color:C.in},
      {t:'text',x:58,y:207,label:'z^{n}',tex:true,fs:26,anchor:'end',color:C.in},
      {t:'box',x:140,y:135,w:130,h:130,label:'h[n]',tex:true,fs:24},
      {t:'arrow',x1:270,y1:200,x2:344,y2:200,color:C.out},
      {t:'text',x:400,y:207,label:'H(z)',tex:true,fs:26,color:C.out},
      {t:'text',x:484,y:207,label:'z^{n}',tex:true,fs:26,color:C.in},
      {t:'line',d:'M400,156 V90',color:C.out},
      {t:'text',x:400,y:74,label:'constante complexa',fs:18,color:C.out},
      {t:'line',d:'M484,244 V320',color:C.in},
      {t:'arrow',x1:484,y1:320,x2:510,y2:320,color:C.in},
      {t:'text',x:518,y:326,label:'autofunção',fs:18,anchor:'start',color:C.in},
      {t:'line',d:'M400,244 V430',color:C.out},
      {t:'arrow',x1:400,y1:430,x2:510,y2:430,color:C.out},
      {t:'text',x:518,y:426,label:'autovalor',fs:18,anchor:'start',color:C.out},
      {t:'text',x:518,y:426+26*P.labelScale(),label:'\\text{independente de }n',tex:true,fs:15,anchor:'start',color:C.out}
    ]}),
      caption:'O sistema LIT com resposta ao impulso $h[n]$ devolve $z^{n}$ multiplicada por uma única constante complexa. A forma da sequência não muda.'}
  ], right:[
    {t:'eq', tex:'\\begin{aligned}y[n]&=h[n]*x[n]=\\sum_{k=-\\infty}^{\\infty}h[k]\\,x[n-k]\\\\&=\\sum_{k=-\\infty}^{\\infty}h[k]\\,z^{\\,n-k}=z^{n}\\underbrace{\\sum_{k=-\\infty}^{\\infty}h[k]\\,z^{-k}}_{H(z)}=H(z)\\,z^{n}\\end{aligned}', label:'Substitua $x[n]=z^{n}$, $z\\in\\mathbb{C}$, na soma de convolução',
      note:'$z^{n}$ não depende de $k$, então sai da soma.'},
    {t:'reveal', at:1, items:[
      {t:'eq', key:true, tex:'\\begin{aligned}H(z)&=\\sum_{k=-\\infty}^{\\infty}h[k]\\,z^{-k}\\\\H(e^{j\\omega})&=H(z)\\big|_{z=e^{j\\omega}}=\\sum_{k=-\\infty}^{\\infty}h[k]\\,e^{-j\\omega k}\\end{aligned}', label:'Função de transferência e resposta em frequência',
        note:'$H(z)$ é a <b>função de transferência</b> do sistema. Para $z=e^{j\\omega}$, $\\omega$ real, a entrada é $e^{j\\omega n}$ e $H(e^{j\\omega})$ é a <b>resposta em frequência</b>, a transformada de Fourier de tempo discreto de $h[n]$. Ela se repete a cada $2\\pi$ em $\\omega$.'}]}
  ]}
]},

{ id:'m4-eigen-sum', module:'M4', nav:'Autofunções · lado a lado', title:'Tempo Contínuo e Discreto Lado a Lado', src:'pp. 22–23',
  objective:'Colocar lado a lado os resultados de autofunção em tempo contínuo e em tempo discreto.',
  keywords:'resumo autofuncao e^{st} z^n funcao de transferencia H(s) H(z) resposta em frequencia H(jw) H(e^jw) transformada de fourier comparacao', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 4 · A propriedade de autofunção', src:'pp. 22–23'},
  {t:'title', text:'Tempo Contínuo e Discreto Lado a Lado'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const row=(y0,head,xin,sys,out,cond)=>[
        {t:'text',x:20,y:y0,label:head,fs:15,anchor:'start'},
        {t:'arrow',x1:120,y1:y0+110,x2:200,y2:y0+110,color:C.in},
        {t:'text',x:110,y:y0+117,label:xin,tex:true,fs:24,anchor:'end',color:C.in},
        {t:'box',x:200,y:y0+55,w:130,h:110,label:sys,tex:true,fs:22},
        {t:'arrow',x1:330,y1:y0+110,x2:410,y2:y0+110,color:C.out},
        {t:'text',x:420,y:y0+117,label:out,tex:true,fs:24,anchor:'start',color:C.out},
        {t:'text',x:265,y:y0+205,label:cond,tex:true,fs:18,color:C.mid}];
      return P.blocks({w:700,h:540,items:[
        ...row(40,'Tempo contínuo','e^{st}','h(t)','H(s)\\,e^{st}','s=j\\omega'),
        {t:'line',d:'M20,282 H680',color:C.grid},
        ...row(310,'Tempo discreto','z^{n}','h[n]','H(z)\\,z^{n}','z=e^{j\\omega}')]}); },
      caption:'O mesmo enunciado duas vezes. Um sistema LIT devolve sua autofunção multiplicada por um único número complexo. Para $s=j\\omega$ e $z=e^{j\\omega}$, esse número é a resposta em frequência.'}
  ], right:[
    {t:'note', kind:'def', head:'Função de transferência', html:'<div class="cmp"><div><span class="cmp-h">Tempo contínuo</span>$\\displaystyle H(s)=\\int_{-\\infty}^{\\infty}h(\\tau)\\,e^{-s\\tau}\\,\\d\\tau$</div><div><span class="cmp-h">Tempo discreto</span>$\\displaystyle H(z)=\\sum_{k=-\\infty}^{\\infty}h[k]\\,z^{-k}$</div></div><div class="nsep"></div>O autovalor para a entrada $e^{st}$ ou $z^{n}$, com $s$ e $z$ complexos.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'ok', head:'Resposta em frequência', html:'<div class="cmp"><div><span class="cmp-h">Tempo contínuo</span>Substitua $s=j\\omega$:<br>$\\displaystyle H(j\\omega)=\\int_{-\\infty}^{\\infty}h(\\tau)\\,e^{-j\\omega\\tau}\\,\\d\\tau$<br>A transformada de Fourier de tempo contínuo de $h(t)$.</div><div><span class="cmp-h">Tempo discreto</span>Substitua $z=e^{j\\omega}$:<br>$\\displaystyle H(e^{j\\omega})=\\sum_{k=-\\infty}^{\\infty}h[k]\\,e^{-j\\omega k}$<br>A transformada de Fourier de tempo discreto de $h[n]$. Período $2\\pi$ em $\\omega$.</div></div>'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'Um sistema LIT de tempo discreto tem $h[n]=\\delta[n-1]$.<div class="nsep"></div>Quanto vale $H(e^{j\\omega})$?',
        ask:{key:'m4-eigen-sum', choices:['$e^{-j\\omega}$','$e^{j\\omega}$','$1$'], answer:0,
          why:'Só o termo $k=1$ sobra na soma: $H(e^{j\\omega})=1\\cdot e^{-j\\omega\\cdot1}=e^{-j\\omega}$.'}}]}
  ]}
]},

{ id:'m4-eigen-why', module:'M4', nav:'Autofunções na análise LIT', title:'Autofunções na Análise LIT', src:'p. 24',
  objective:'Mostrar que uma combinação linear de autofunções dispensa a convolução.',
  keywords:'combinacao linear superposicao autovalor sem convolucao multiplicacao', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 4 · A propriedade de autofunção', src:'p. 24'},
  {t:'title', text:'Autofunções na Análise LIT'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const items=[];
      [1,2,3].forEach((i,j)=>{ const y=74+j*116;
        items.push({t:'text',x:12,y:y+6,label:'a_'+i+'e^{s_'+i+'t}',anchor:'start',tex:true,fs:16,color:C.in},
          {t:'arrow',x1:112,y1:y,x2:196,y2:y},{t:'box',x:196,y:y-22,w:96,h:44,label:'H(s)',tex:true},
          {t:'arrow',x1:292,y1:y,x2:368,y2:y},
          {t:'text',x:378,y:y+6,label:'a_'+i+'H(s_'+i+')e^{s_'+i+'t}',anchor:'start',tex:true,fs:16,color:C.out}); });
      return P.blocks({w:560,h:380,items}); },
      caption:'Cada exponencial passa pelo sistema separadamente. A superposição então soma as três saídas.'}
  ], right:[
    {t:'eq', key:true, tex:'\\begin{aligned}x(t)&=\\sum_{k}a_k\\,e^{s_kt}&&\\longrightarrow\\quad y(t)=\\sum_{k}a_k\\,H(s_k)\\,e^{s_kt}\\\\[6pt] x[n]&=\\sum_{k}a_k\\,z_k^{\\,n}&&\\longrightarrow\\quad y[n]=\\sum_{k}a_k\\,H(z_k)\\,z_k^{\\,n}\\end{aligned}', label:'Superposição de autofunções',
      note:'A linearidade faz cada termo passar separadamente. A propriedade de autofunção o multiplica por $H(s_k)$ em tempo contínuo e por $H(z_k)$ em tempo discreto.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'ok', head:'Sem convolução', html:'Uma vez que $x$ é uma soma de exponenciais, a saída exige uma multiplicação para cada termo.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'A próxima tarefa', html:'Escrever $x$ como uma soma de exponenciais complexas. Para um sinal periódico, o restante deste módulo faz exatamente isso.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x(t)=2e^{jt}+e^{j3t}$, com $H(j1)=0.5$ e $H(j3)=0$.<div class="nsep"></div>Quanto vale $y(t)$?',
        ask:{key:'m4-eigen-why', choices:['$e^{jt}$','$2e^{jt}$','$e^{jt}+e^{j3t}$'], answer:0,
          why:'$2\\cdot0.5\\,e^{jt}+1\\cdot0\\cdot e^{j3t}=e^{jt}$.'}}]}
  ]}
]},

{ id:'m4-eigen-ex', module:'M4', nav:'Exemplo resolvido · um atraso puro', title:'Atraso Puro como Exemplo de Autofunção', src:'pp. 24–25',
  objective:'Determinar o autovalor de um atraso puro e aplicá-lo a uma exponencial complexa.',
  keywords:'exemplo resolvido atraso y(t)=x(t-3) peneiramento autovalor e^{-3s} exponencial complexa', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Exemplo resolvido', src:'pp. 24–25'},
  {t:'title', text:'Atraso Puro como Exemplo de Autofunção'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
      {t:'fig', frame:true, grow:true,
        frames:{labels:['$x(1)=e^{j2}$','$\\times\\,H(j2)=e^{-j6}$','$y(1)=e^{-j4}$']},
        svg:v=>{
        /* the input at t=1 s, then multiplication by H(j2)=e^{-j6} played as a
           clockwise turn of 6 rad, then the output on the same circle */
        const fr=v?v.frame:0, p=cl(fr), q=cl(fr-1), th0=2, th=th0-6*p;
        const a=eqAxes({w:560,h:300,xr:[-1.5,1.5],yr:[-1.3,1.3],xlabel:'\\operatorname{Re}',ylabel:'\\operatorname{Im}',pad:{l:52,r:24,t:22,b:34},xtarget:7,ytarget:5,xtickfmt:()=>'',ytickfmt:()=>''});
        const circ=[]; for(let i=0;i<=120;i++){ const u=2*Math.PI*i/120; circ.push([Math.cos(u),Math.sin(u)]); }
        a.poly(circ,{color:C.muted,width:1.2,dash:'4 5'});
        /* every label sits in the side margins, clear of the circle */
        a.note(1.15,0.7,'|z|=1',{anchor:'start',color:C.muted,fs:14,tex:true});
        if(p>0){ const sp=[]; for(let i=0;i<=90;i++){ const u=p*i/90; sp.push([(0.55-0.2*u)*Math.cos(th0-6*u),(0.55-0.2*u)*Math.sin(th0-6*u)]); }
          a.poly(sp,{color:C.coral,width:1.8});
          a.note(-1.15,-0.7,'-6\\ \\text{rad, sentido horário}',{anchor:'end',color:C.coral,fs:14,tex:true}); }
        fade(a,1-0.6*q,()=>{ a.poly([[0,0],[Math.cos(th0),Math.sin(th0)]],{color:C.in,width:2.6}); a.point(Math.cos(th0),Math.sin(th0),{color:C.in});
          a.note(-1.15,0.95,'x(1)=e^{j2}',{anchor:'end',color:C.in,fs:15,tex:true}); });
        if(p>0){ a.poly([[0,0],[Math.cos(th),Math.sin(th)]],{color:p<1?C.mid:C.out,width:2.6}); a.point(Math.cos(th),Math.sin(th),{color:p<1?C.mid:C.out}); }
        fade(a,q,()=>a.note(-1.15,0.2,'y(1)=e^{-j4}',{anchor:'end',color:C.out,fs:15,tex:true}));
        return a.svg(); },
        caption:'A entrada em $t=1$ s, depois o produto por $H(j2)=e^{-j6}$. O ponto gira $-6$ rad e permanece no círculo unitário, porque $|H(j2)|=1$.'}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'Um sistema LIT com $y(t)=x(t-3)$ e entrada $x(t)=e^{j2t}$.<div class="nsep"></div><b>Determine</b> $y(t)$ pelo método da autofunção.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\begin{aligned}h(t)&=\\delta(t-3)\\\\H(s)&=\\int_{-\\infty}^{\\infty}h(\\tau)\\,e^{-s\\tau}\\,\\d\\tau=\\int_{-\\infty}^{\\infty}\\delta(\\tau-3)\\,e^{-s\\tau}\\,\\d\\tau=e^{-3s}\\end{aligned}', label:'Resposta ao impulso e função de transferência',
        note:'Substitua $x(t)=\\delta(t)$ na regra para obter $h(t)$. O último passo é a propriedade de peneiramento do Módulo 1.'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', tex:'e^{j2t}\\;\\longrightarrow\\;H(j2)\\,e^{j2t}=e^{-3(j2)}\\,e^{j2t}=e^{j2(t-3)}', label:'Solução · aqui $s=j2$'}]},
    {t:'reveal', at:3, items:[
      {t:'eq', tex:'y(t)=x(t-3)=e^{j2(t-3)}', label:'Verificação pela regra entrada–saída',
        note:'Os dois métodos dão a mesma saída.'}]}
  ]}
]},

{ id:'m4-eigen-ex-b', module:'M4', nav:'Exemplo resolvido · dois cossenos', title:'Dois Cossenos pelo Atraso', src:'pp. 24–25',
  objective:'Expandir dois cossenos em exponenciais, aplicar o autovalor a cada uma e conferir com a regra.',
  keywords:'exemplo resolvido atraso cosseno expansao de euler autovalor cada termo verificacao', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Exemplo resolvido', src:'pp. 24–25'},
  {t:'title', text:'Dois Cossenos pelo Atraso'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$x(t)=\\cos 4t+\\cos 7t$','$y(t)=x(t-3)$']},
      svg:v=>{
      /* one signal at full strength, the other faded; Next swaps them. The
         peak at t=0 reappears at t=3 in the output. */
      const f=cl(v?v.frame:0), xf=t=>Math.cos(4*t)+Math.cos(7*t);
      const a=AX({xr:[-2,8],yr:[-2.4,2.9],xlabel:'t',ylabel:'\\text{amplitude}',xtarget:11});
      fade(a,1-0.85*f,()=>{ a.curve(xf,{color:C.in,n:2400}); a.point(0,2,{color:C.in}); });
      fade(a,0.15+0.85*f,()=>{ a.curve(t=>xf(t-3),{color:C.out,n:2400}); a.point(3,2,{color:C.out}); });
      fade(a,f,()=>a.span(0,3,2.55,'3\\ \\text{s}',{color:C.coral,fs:15,tex:true}));
      return a.svg(); },
      caption:'Avance da entrada para a saída. A saída é a entrada deslocada 3 s para a direita: o pico em $t=0$ agora está em $t=3$.'}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'O mesmo sistema LIT: $y(t)=x(t-3)$, $H(s)=e^{-3s}$.<br>A entrada é $x(t)=\\cos 4t+\\cos 7t$.<div class="nsep"></div><b>Determine</b> $y(t)$ pelo método da autofunção.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'x(t)=\\tfrac12e^{j4t}+\\tfrac12e^{-j4t}+\\tfrac12e^{j7t}+\\tfrac12e^{-j7t}', label:'Expanda $x(t)$ com a relação de Euler',
        note:'Quatro autofunções $e^{st}$, com $s=\\pm j4$ e $s=\\pm j7$.'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', tex:'\\begin{aligned}y(t)&=H(s)\\,x(t)\\quad\\text{para cada termo } e^{st}\\\\&=\\tfrac12H(j4)e^{j4t}+\\tfrac12H(-j4)e^{-j4t}+\\tfrac12H(j7)e^{j7t}+\\tfrac12H(-j7)e^{-j7t}\\\\&=\\tfrac12e^{-j12}e^{j4t}+\\tfrac12e^{j12}e^{-j4t}+\\tfrac12e^{-j21}e^{j7t}+\\tfrac12e^{j21}e^{-j7t}\\\\&=\\underbrace{\\tfrac12e^{j4(t-3)}+\\tfrac12e^{-j4(t-3)}}_{\\cos(4(t-3))}+\\underbrace{\\tfrac12e^{j7(t-3)}+\\tfrac12e^{-j7(t-3)}}_{\\cos(7(t-3))}\\\\&=\\cos\\bigl(4(t-3)\\bigr)+\\cos\\bigl(7(t-3)\\bigr)\\end{aligned}', label:'Solução · multiplique cada termo pelo seu próprio $H(s)$',
        note:'Verificação: a regra $y(t)=x(t-3)$ dá a mesma saída diretamente.'}]}
  ]}
]},

realGallery({ id:'m4-real-eigen', nav:'Autofunções ao nosso redor',
  title:'Autofunções ao Nosso Redor', eyebrow:'Módulo 4 · A propriedade de autofunção', src:'pp. 22–25',
  objective:'Ver senoides manterem sua frequência ao passar por sistemas LIT do dia a dia.',
  keywords:'exemplos senoide rede eletrica filtro RC alto-falante atraso media movel primeira diferenca mesma frequencia',
  figs:[
    [()=>{ const a=P.Axes(EXO({xr:[0,40],yr:[-400,560],xlabel:'t\\;(\\text{ms})',ylabel:'v(t)\\;(\\text{V})',xstep:10}));
      a.curve(t=>325*Math.cos(2*Math.PI*0.05*t),{color:C.in,dash:'9 6',n:900});
      a.curve(t=>325/Math.SQRT2*Math.cos(2*Math.PI*0.05*t-Math.PI/4),{color:C.out,n:900});
      return a.svg(); }, 'A rede elétrica passando por um filtro RC com $RC=3.18$ ms: $230\\cos(2\\pi\\,50\\,t-\\pi/4)$ V.',
      [['in','$v_s(t)$',true],['out','$v_C(t)$']]],
    [()=>{ const a=P.Axes(EXO({dropX:true,xr:[0,30],yr:[-1.3,1.9],xlabel:'t\\;(\\text{ms})',ylabel:'p(t)\\;(\\text{Pa})',xstep:10}));
      a.curve(t=>Math.sin(2*Math.PI*0.1*t),{color:C.in,dash:'9 6',n:900});
      a.curve(t=>Math.sin(2*Math.PI*0.1*(t-2.9)),{color:C.out,n:900});
      return a.svg(); }, 'Um tom de 100 Hz chega a 1 m do alto-falante com $2.9$ ms de atraso.',
      [['in','$\\text{no cone}$',true],['out','$\\text{a 1 m}$']]],
    [()=>{ const a=P.Axes(EXO({xr:[-1,48],yr:[0,24],xlabel:'n\\;(\\text{h})',ylabel:'y[n]\\;(^{\\circ}\\text{C})',xstep:12}));
      a.stem(D(n=>15+5*0.977283*Math.cos(2*Math.PI*(n-1)/24),0,48),{color:C.out,r:2.6});
      return a.svg(); }, 'Temperatura horária passando por uma média de 3 horas: amplitude $5\\to4.89$, com uma hora de atraso.'],
    [()=>{ const a=P.Axes(EXO({xr:[-1,25],yr:[-1.1,1.1],xlabel:'n\\;(\\text{amostra})',ylabel:'y[n]',xstep:8}));
      a.stem(D(n=>2*Math.sin(Math.PI/8)*Math.cos(Math.PI*n/4+3*Math.PI/8),0,24),{color:C.out,r:3});
      return a.svg(); }, '$\\cos(\\pi n/4)$ passando por $x[n]-x[n-1]$: $0.765\\cos(\\pi n/4+3\\pi/8)$.']
  ],
  notes:[
    {t:'note', kind:'def', head:'Mesma frequência na saída', html:'Cada sistema devolve uma senoide na frequência da entrada. Só a amplitude e a fase mudam.'},
    {t:'note', kind:'warn', head:'Por que isso importa', html:'A senoide é a única entrada cuja forma um sistema LIT preserva. Assim, um número complexo em cada frequência descreve o sistema inteiro.'}
  ]}),

labScene({ id:'m4-lab-p', lab:'P', nav:'Autofunções', title:'Uma Exponencial Passando por um Sistema LIT', src:'pp. 22–25',
  objective:'Enviar uma exponencial complexa por quatro sistemas LIT e ler o autovalor na saída.',
  keywords:'laboratorio autofuncao autovalor resposta em frequencia atraso passa-baixas media diferenca ganho fase' }),

codeScene({ id:'m4-code-eigen', nav:'Autofunções', title:'Autofunções em Código', src:'pp. 22–25', eyebrow:'Autofunções em código',
  objective:'Enviar exponenciais complexas por sistemas LIT em MATLAB e em Python, e prever cada resultado antes de executar o programa.',
  keywords:'codigo matlab python autofuncao autovalor atraso passa-baixas resposta em frequencia executar' }),


/* ======================================================= 4.2 synthesis and analysis */

{ id:'m4-fs-exist', module:'M4', nav:'Condições para a representação em série', title:'Condições para a Representação em Série de Fourier', src:'pp. 25–26',
  objective:'Enunciar as três condições de Dirichlet e mostrar um sinal que viola cada uma.',
  keywords:'condicoes de dirichlet absolutamente integravel variacao limitada descontinuidades existencia convergencia', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Síntese e análise', src:'pp. 25–26'},
  {t:'title', text:'Condições para a Representação em Série de Fourier'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$1/t$: a condição 1 falha','$\\sin(2\\pi/t)$: a condição 2 falha','$\\text{degraus que caem à metade}$: a condição 3 falha']},
      svg:v=>{
      /* three signals of period 1, 1 and 4 on one set of axes; between two
         frames one fades out and the next fades in */
      const k=v?v.frame:0, lo=Math.floor(k), w=k-lo;
      const sig=[
        t=>{const u=t-Math.floor(t); return u<1e-4?NaN:1/u;},
        t=>{const u=t-Math.floor(t); return u<1e-4?0:Math.sin(2*Math.PI/u);},
        t=>{ let u=t-4*Math.floor(t/4), h=1, wd=2;
             for(let i=0;i<12;i++){ if(u<wd) return h; h/=2; u-=wd; wd/=2; } return 0; }];
      const a=AX({xr:[0,4.2],yr:[-1.4,3.3],xlabel:'t',ylabel:'x(t)',xtarget:5});
      const draw=i=>a.curve(sig[i],{color:C.err,n:6000});
      fade(a,1-w,()=>draw(lo));
      if(w>0&&lo<2) fade(a,w,()=>draw(lo+1));
      return a.svg(); },
      caption:'Percorra três sinais periódicos. Cada um satisfaz as condições anteriores e viola uma.'}
  ], right:[
    {t:'note', kind:'def', head:'Condições de Dirichlet', html:'Seja $x(t)=x(t+T_0)$ para todo $t$.<br>1. $\\int_{T_0}|x(t)|\\,\\d t<\\infty$.<br>2. Um número finito de máximos e mínimos em qualquer intervalo finito.<br>3. Um número finito de saltos em qualquer intervalo finito, cada um de tamanho finito.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'ok', head:'Suficientes, não necessárias', html:'Um sinal que satisfaz as três tem série de Fourier. A série é igual a $x(t)$ onde $x$ é contínuo, e ao ponto médio do salto onde não é.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'warn', head:'Todo sinal deste módulo as satisfaz', html:'Ondas quadradas, ondas dente de serra, trens de impulsos e somas de senoides satisfazem as três. Os contraexemplos mostram o que cada condição testa.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'Uma onda quadrada salta duas vezes em cada período.<div class="nsep"></div>Ela satisfaz as três condições?',
        ask:{key:'m4-fs-exist', choices:['Sim','Não'], answer:0,
          why:'Sua área em um período é finita, ela não oscila e tem dois saltos finitos em cada período.'}}]}
  ]}
]},

{ id:'m4-fs-synth', module:'M4', nav:'Equação de síntese', title:'Síntese da Série de Fourier', src:'pp. 26–27',
  objective:'Enunciar a equação de síntese e determinar o período fundamental de uma soma de senoides.',
  keywords:'equacao de sintese componente harmonica a_k euler frequencia fundamental periodo fundamental MMC LCM exemplo resolvido', slide:true, steps:3,
  budget:'The derivation of T_0 takes the place of the figure; five cards, as the worked solution is written.', blocks:[
  {t:'eyebrow', text:'Módulo 4 · Síntese e análise', src:'pp. 26–27'},
  {t:'title', text:'Síntese da Série de Fourier'},
  {t:'cols', ratio:'c-5-7', left:[
    {t:'eq', key:true, tex:'x(t)=\\sum_{k=-\\infty}^{\\infty}a_k\\,e^{jk\\omega_0 t},\\qquad \\omega_0=\\frac{2\\pi}{T_0}', label:'Equação de síntese',
      note:'$e^{jk\\omega_0t}$ é a $k$-ésima <b>harmônica</b>. Os números complexos {{sym:ak|$a_k$}} são os coeficientes da série de Fourier.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x(t)=1+\\tfrac12\\cos(2\\pi t)+\\sin(3\\pi t)$.<div class="nsep"></div>Quanto vale $\\omega_0$?',
        ask:{key:'m4-fs-synth', choices:['$\\pi$ rad/s','$2\\pi$ rad/s','$3\\pi$ rad/s'], answer:0}}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Método', html:'<ol class="steps"><li>Determine $T_0$ e depois $\\omega_0=2\\pi/T_0$.</li><li>Escreva cada termo com as relações de Euler.</li><li>Compare cada expoente com $jk\\omega_0t$ e leia o valor de $k$.</li></ol>'}]}
  ], right:[
    {t:'reveal', at:2, items:[
      {t:'eq', tex:'\\begin{aligned}1&:\\quad T=\\frac{2\\pi}{0}\\ \\rightarrow\\ \\infty\\quad(\\text{descartado})\\\\[6pt] \\cos(2\\pi t)&:\\quad T_1=\\frac{2\\pi}{2\\pi}=1\\ \\text{s}\\\\[6pt] \\sin(3\\pi t)&:\\quad T_2=\\frac{2\\pi}{3\\pi}=\\frac23\\ \\text{s}\\end{aligned}', label:'Solução · período de cada termo',
        note:'Um termo $\\cos(\\omega t)$ ou $\\sin(\\omega t)$ tem período $2\\pi/\\omega$. A constante tem $\\omega=0$ e nenhum período finito, então não limita $T_0$.'}]},
    {t:'reveal', at:3, items:[
      {t:'eq', tex:'\\begin{aligned}T_0&=\\operatorname{LCM}\\!\\left(1,\\tfrac23\\right)=\\operatorname{LCM}\\!\\left(\\tfrac33,\\tfrac23\\right)\\\\[6pt]&=\\frac{\\operatorname{LCM}(3,2)}{3}=\\frac{6}{3}=2\\ \\text{s}\\\\[6pt] \\omega_0&=\\frac{2\\pi}{T_0}=\\frac{2\\pi}{2}=\\pi\\ \\text{rad/s}\\end{aligned}', label:'Solução · mínimo múltiplo comum',
        note:'Com o denominador comum $3$, tome o mínimo múltiplo comum dos numeradores. Verificação: $2\\div1=2$ e $2\\div\\tfrac23=3$ são números inteiros.'}]}
  ]}
]},

{ id:'m4-fs-synth-b', module:'M4', nav:'Síntese · os coeficientes', title:'Leitura dos Coeficientes', src:'pp. 26–27',
  objective:'Associar cada exponencial à sua harmônica e ler as magnitudes e as fases.',
  keywords:'coeficientes magnitude fase a_0 media euler comparar expoente sinal real simetria', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Exemplo resolvido', src:'pp. 26–27'},
  {t:'title', text:'Leitura dos Coeficientes'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{ms:1800,labels:['$|a_k|$','$\\angle a_k$','$a_0=1$','$a_2=\\tfrac14$','$a_{-2}=\\tfrac14$','$a_3=\\tfrac{1}{2j}$','$a_{-3}=-\\tfrac{1}{2j}$']},
      svg:v=>{
      const fr=v?v.frame:0;
      if(fr<=1){ const f=Math.round(fr);
        if(!f){ const a=AX({yticksLeft:true,xr:[-4.5,4.5],yr:[-0.15,1.3],xlabel:'k',ylabel:'|a_k|',xtarget:9});
          a.stem(D(k=>k===0?1:(Math.abs(k)===2?0.25:(Math.abs(k)===3?0.5:0)),-4,4),{color:C.in,showZero:true});
          return a.svg(); }
        const a=AX({yticksLeft:true,xr:[-4.5,4.5],yr:[-2.1,2.1],xlabel:'k',ylabel:'\\angle a_k\\;(\\text{rad})',xtarget:9,
          yticksOverride:[-Math.PI/2,0,Math.PI/2],ytickfmt:P.piTick});
        a.stem(D(k=>k===3?-Math.PI/2:(k===-3?Math.PI/2:0),-4,4),{color:C.mid,showZero:true});
        return a.svg(); }
      /* The coefficients in the complex plane, one a frame. Each starts at
         angle 0 with length |a_k| and turns counterclockwise to its angle, so
         a_3 sweeps 3pi/2, the same point as -pi/2. Earlier ones stay faint. */
      const COEF=[
        {n:'a_0',m:1,th:0,z:'1',mt:'1',at:'0',lx:1.06,ly:0.14,la:'start'},
        {n:'a_{2}',m:0.25,th:0,z:'\\tfrac14',mt:'\\tfrac14',at:'0',lx:0.25,ly:0.17,la:'middle'},
        {n:'a_{-2}',m:0.25,th:0,z:'\\tfrac14',mt:'\\tfrac14',at:'0',lx:0.25,ly:0.17,la:'middle'},
        {n:'a_3',m:0.5,th:3*Math.PI/2,z:'\\tfrac{1}{2j}=-\\tfrac{j}{2}',mt:'\\tfrac12',at:'-\\tfrac{\\pi}{2}',lx:0.1,ly:-0.5,la:'start',
          arc:'\\tfrac{3\\pi}{2}\\equiv-\\tfrac{\\pi}{2}',ax:-0.82,ay:-0.98,aa:'end'},
        {n:'a_{-3}',m:0.5,th:Math.PI/2,z:'-\\tfrac{1}{2j}=\\tfrac{j}{2}',mt:'\\tfrac12',at:'\\tfrac{\\pi}{2}',lx:0.1,ly:0.5,la:'start',
          arc:'\\tfrac{\\pi}{2}',ax:0.76,ay:0.76,aa:'start'}];
      const PI=Math.PI, idx=Math.min(Math.ceil(fr)-2,COEF.length-1), p=cl(fr-1-idx), c=COEF[idx];
      const a=eqAxes({w:560,h:380,xr:[-2.05,2.05],yr:[-1.35,1.35],xlabel:'\\operatorname{Re}',ylabel:'\\operatorname{Im}',
        pad:{l:40,r:24,t:22,b:34},xtarget:7,ytarget:5,xtickfmt:()=>'',ytickfmt:()=>''});
      const arc=(rad,t0,t1,o)=>{ const pts=[]; for(let i=0;i<=60;i++){ const t=t0+(t1-t0)*i/60; pts.push([rad*Math.cos(t),rad*Math.sin(t)]); } a.poly(pts,o); };
      arc(1,0,2*PI,{color:C.muted,width:1.2,dash:'4 5'});
      a.note(0.76,-1.0,'|z|=1',{anchor:'start',color:C.muted,fs:14,tex:true});
      /* the coefficients already placed */
      COEF.slice(0,idx).forEach(d=>{ if(idx===2&&d.n==='a_{2}') return;
        fade(a,0.5,()=>{ a.point(d.m*Math.cos(d.th),d.m*Math.sin(d.th),{color:C.in});
          const pm=idx>2&&d.n==='a_{2}';
          if(d.n==='a_{-2}') return;
          a.note(d.lx,d.ly,pm?'a_{\\pm2}':d.n,{anchor:d.la,color:C.in,fs:14,tex:true}); }); });
      /* the current one: grow along angle 0, then turn counterclockwise */
      const g=cl(p/(c.th?0.25:1)), r=cl((p-0.25)/0.75), t=c.th*r, m=c.m*g;
      if(c.th&&r>0){ arc(0.72,0,t,{color:C.coral,width:2});
        if(t>0.1){ const X=Math.cos(t),Y=Math.sin(t),R=0.72;
          a.poly([[R*X+0.09*Y+0.05*X,R*Y-0.09*X+0.05*Y],[R*X,R*Y],[R*X+0.09*Y-0.05*X,R*Y-0.09*X-0.05*Y]],{color:C.coral,width:2}); } }
      if(m>0){ a.poly([[0,0],[m*Math.cos(t),m*Math.sin(t)]],{color:C.out,width:3}); a.point(m*Math.cos(t),m*Math.sin(t),{color:C.out}); }
      fade(a,cl((p-0.8)/0.2),()=>{
        a.note(c.lx,c.ly,c.pmn||c.n,{anchor:c.la,color:C.out,fs:15,tex:true});
        if(c.arc) a.note(c.ax,c.ay,c.arc,{anchor:c.aa,color:C.coral,fs:14,tex:true});
        a.note(-2,1.17,c.n+'='+c.z,{anchor:'start',color:C.out,fs:15,tex:true});
        a.note(-2,0.84,'|'+c.n+'|='+c.mt,{anchor:'start',color:C.out,fs:15,tex:true});
        a.note(-2,0.51,'\\angle '+c.n+'='+c.at,{anchor:'start',color:C.out,fs:15,tex:true}); });
      return a.svg(); },
      caption:'Avance para as fases e depois posicione cada coeficiente. Ele começa no ângulo $0$ com comprimento $|a_k|$ e gira no sentido anti-horário até seu ângulo. Girar $\\tfrac{3\\pi}{2}$ termina no mesmo ponto que girar $-\\tfrac{\\pi}{2}$, então $\\angle a_3=-\\tfrac{\\pi}{2}$.'}
  ], right:[
    {t:'eq', tex:'\\begin{aligned}x(t)&=1+\\tfrac12\\cos(2\\omega_0t)+\\sin(3\\omega_0t)\\\\[6pt]&=1+\\tfrac12\\cdot\\tfrac12\\bigl(e^{j2\\omega_0t}+e^{-j2\\omega_0t}\\bigr)+\\tfrac{1}{2j}\\bigl(e^{j3\\omega_0t}-e^{-j3\\omega_0t}\\bigr)\\\\[6pt]&=\\underbrace{1}_{\\htmlClass{kc}{k=0}}+\\underbrace{\\tfrac14e^{j2\\omega_0t}}_{\\htmlClass{kc}{k=2}}+\\underbrace{\\tfrac14e^{-j2\\omega_0t}}_{\\htmlClass{kc}{k=-2}}\\\\[8pt]&\\quad+\\underbrace{\\tfrac{1}{2j}e^{j3\\omega_0t}}_{\\htmlClass{kc}{k=3}}\\,\\underbrace{-\\tfrac{1}{2j}e^{-j3\\omega_0t}}_{\\htmlClass{kc}{k=-3}}\\end{aligned}', label:'Expanda com Euler e compare cada expoente',
      note:'Com $\\omega_0=\\pi$: $2\\pi t=2\\omega_0t$ e $3\\pi t=3\\omega_0t$. Então $\\cos\\theta=\\tfrac12(e^{j\\theta}+e^{-j\\theta})$ e $\\sin\\theta=\\tfrac{1}{2j}(e^{j\\theta}-e^{-j\\theta})$.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'a_0=1,\\quad a_{\\pm2}=\\tfrac14,\\quad a_3=\\tfrac{1}{2j},\\quad a_{-3}=-\\tfrac{1}{2j},\\quad a_k=0\\ \\text{caso contrário}', label:'Solução'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'err', head:'A constante é uma harmônica', html:'A constante $1$ é o termo $k=0$, $1\\cdot e^{j0\\omega_0t}$. Então $a_0=1$, e não $0$. Ela é a média de $x$ em um período.'}]},
    {t:'reveal', at:3, items:[
      {t:'eq', tex:'\\begin{aligned}|a_{\\pm3}|&=\\frac{|{\\pm1}|}{|2j|}=\\frac12\\\\[4pt]\\angle a_3&=\\angle1-\\angle2j=0-\\tfrac{\\pi}{2}=-\\tfrac{\\pi}{2}\\\\[4pt]\\angle a_{-3}&=\\angle(-1)-\\angle2j=\\pi-\\tfrac{\\pi}{2}=\\tfrac{\\pi}{2}\\end{aligned}', label:'Verificação · magnitude e fase de $a_{\\pm3}$',
        note:'As magnitudes são pares em $k$ e as fases, ímpares, como para qualquer $x$ real.'}]}
  ]}
]},

{ id:'m4-period', module:'M4', nav:'Período fundamental de uma soma', title:'Período Fundamental de uma Soma de Sinais', src:'pp. 26–27, 38',
  objective:'Dar a regra do período fundamental de uma soma de sinais periódicos.',
  keywords:'periodo fundamental minimo multiplo comum MMC MDC LCM GCD periodos racionais soma de senoides', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Síntese e análise', src:'pp. 26–27, 38'},
  {t:'title', text:'Período Fundamental de uma Soma de Sinais'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$T_1=3$ s','$T_2=4$ s','Soma, $T_0=12$ s']},
      svg:v=>{
      /* one component at full strength, the other faded; Next swaps them, then
         the components give way to their sum and the axes open to two periods */
      const fr=v?v.frame:0, f=cl(fr), g=cl(fr-1), mix=(p,q)=>p+(q-p)*g;
      const a=AX({xr:[-0.4,mix(13.4,27)],yr:[mix(-1.3,-2.9),mix(2.4,4)],xlabel:'t\\;(\\text{s})',ylabel:'\\text{amplitude}',xticksOverride:g>0?[12,24]:f<0.5?[3,6,9,12]:[4,8,12]});
      a.vline(12,{color:C.coral});
      fade(a,g,()=>a.vline(24,{color:C.coral}));
      fade(a,(1-0.85*f)*(1-g),()=>{ a.curve(t=>Math.cos(2*Math.PI*t/3),{color:C.in,n:1200}); if(f<0.5) a.span(0,3,1.6,'T_1=3',{color:C.in,fs:15,tex:true}); });
      fade(a,(0.15+0.85*f)*(1-g),()=>{ a.curve(t=>Math.cos(2*Math.PI*t/4),{color:C.mid,n:1200}); if(f>=0.5) a.span(0,4,1.6,'T_2=4',{color:C.mid,fs:15,tex:true}); });
      fade(a,g,()=>{ a.curve(t=>Math.cos(2*Math.PI*t/3)+Math.cos(2*Math.PI*t/4),{color:C.out,n:1600});
        a.span(0,12,-2.4,'T_0=12',{color:C.out,fs:15,tex:true}); a.span(12,24,-2.4,'T_0=12',{color:C.out,fs:15,tex:true}); });
      return a.svg(); },
      caption:'Avance pelas componentes, de períodos $3$ s e $4$ s, até a soma. A soma se repete pela primeira vez após $12$ s: quatro ciclos da primeira e três da segunda.'},
    {t:'legend', items:[['in','$T_1=3$ s'],['mid','$T_2=4$ s'],['out','Soma']]}
  ], right:[
    {t:'note', kind:'def', head:'Quando uma soma é periódica', html:'Uma soma é periódica quando o período de cada componente é um múltiplo racional de todos os outros. Seu período $T_0$ é o menor tempo positivo que é múltiplo inteiro do período de cada componente.'},
    {t:'reveal', at:1, items:[
      {t:'eq', key:true, tex:'T_0=\\operatorname{LCM}\\!\\left(\\frac{p_1}{q_1},\\frac{p_2}{q_2},\\dots\\right)=\\frac{\\operatorname{LCM}(p_1,p_2,\\dots)}{\\operatorname{GCD}(q_1,q_2,\\dots)}', label:'Período de uma soma',
        note:'Escreva antes cada período como fração irredutível. Um termo constante não tem período e é descartado.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'warn', head:'Nem sempre um inteiro', html:'Os períodos $\\tfrac35$ s e $\\tfrac85$ s dão $T_0=\\operatorname{LCM}(3,8)/\\operatorname{GCD}(5,5)=\\tfrac{24}{5}$ s.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'Duas componentes têm períodos $\\tfrac12$ s e $\\tfrac13$ s.<div class="nsep"></div>Quanto vale $T_0$?',
        ask:{key:'m4-period', choices:['$1$ s','$\\tfrac16$ s','$\\tfrac56$ s'], answer:0,
          why:'$\\operatorname{LCM}(1,1)/\\operatorname{GCD}(2,3)=1/1=1$: dois ciclos da primeira e três da segunda.'}}]}
  ]}
]},

{ id:'m4-period-ex', module:'M4', nav:'Período de uma soma · exemplos', title:'Exemplos de Período Fundamental', src:'pp. 26–27, 38',
  objective:'Aplicar a regra do período a três somas e conferir a resposta por divisão.',
  keywords:'periodo exemplos MMC MDC LCM GCD 24/5 8/3 verificacao por divisao periodo comum menor', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Síntese e análise', src:'pp. 26–27, 38'},
  {t:'title', text:'Exemplos de Período Fundamental'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=AX({xr:[-0.1,3],yr:[-2.4,3.3],xlabel:'t',ylabel:'\\text{soma}',xtarget:7});
      a.curve(t=>Math.cos(2*Math.PI*t/(2/9))+Math.cos(2*Math.PI*t/(8/21)),{color:C.out,n:4000});
      a.vline(0,{color:C.coral}); a.vline(8/3,{color:C.coral});
      a.span(0,8/3,2.8,'T_0=8/3',{color:C.coral,fs:15,tex:true});
      return a.svg(); },
      caption:'Dois cossenos de períodos $2/9$ s e $8/21$ s, somados. A soma se repete pela primeira vez após $8/3$ s: doze ciclos do primeiro e sete do segundo.'}
  ], right:[
    {t:'eq', tex:'\\begin{aligned}1,\\ \\tfrac23&:\\ \\frac{\\operatorname{LCM}(1,2)}{\\operatorname{GCD}(1,3)}=2\\\\ \\tfrac35,\\ \\tfrac85&:\\ \\frac{\\operatorname{LCM}(3,8)}{\\operatorname{GCD}(5,5)}=\\tfrac{24}{5}\\\\ 2,\\ 1,\\ \\tfrac23&:\\ \\frac{\\operatorname{LCM}(2,1,2)}{\\operatorname{GCD}(1,1,3)}=2\\end{aligned}', label:'Três somas, períodos em segundos'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'err', head:'Divida pelo GCD', html:'Para $\\tfrac29$ e $\\tfrac{8}{21}$, a regra dá $\\operatorname{LCM}(2,8)/\\operatorname{GCD}(9,21)=\\tfrac83$. Dividir por $\\operatorname{LCM}(9,21)=63$ dá $\\tfrac{8}{63}$, que não é múltiplo de nenhum dos dois períodos.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Verificação', html:'$\\tfrac83\\div\\tfrac29=12$ e $\\tfrac83\\div\\tfrac{8}{21}=7$. Ambos são inteiros e $\\gcd(12,7)=1$, então $\\tfrac83$ s é o menor período comum.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'Duas componentes têm períodos $\\tfrac43$ s e $\\tfrac25$ s.<div class="nsep"></div>Quanto vale $T_0$?',
        ask:{key:'m4-period-ex', choices:['$4$ s','$\\tfrac{4}{15}$ s','$2$ s'], answer:0,
          why:'$\\operatorname{LCM}(4,2)/\\operatorname{GCD}(3,5)=4/1=4$, e $4\\div\\tfrac43=3$, $4\\div\\tfrac25=10$.'}}]}
  ]}
]},

{ id:'m4-period-ex-b', module:'M4', nav:'Exemplo resolvido · uma soma com fases', title:'Uma Soma com Fases', src:'pp. 26–27',
  objective:'Determinar o período fundamental e os índices harmônicos de uma soma de senoides com fases.',
  keywords:'exemplo resolvido periodo fundamental MMC LCM 24/5 deslocamento de fase indice harmonico 8 e 3 omega_0 5pi/12', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Exemplo resolvido', src:'pp. 26–27'},
  {t:'title', text:'Uma Soma com Fases'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=AX({xr:[-5,5],yr:[-10,14.5],xlabel:'t',ylabel:'x(t)',xtarget:11});
      a.curve(t=>3+5*Math.cos(10*Math.PI/3*t+Math.PI/4)+4*Math.sin(5*Math.PI/4*t-Math.PI/5),{color:C.in,n:3000});
      a.span(0,4.8,13,'T_0=24/5',{color:C.coral,fs:15,tex:true});
      return a.svg(); },
      caption:'Uma constante e duas senoides com fases. A soma se repete a cada $24/5$ s.'}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$x(t)=3+5\\cos\\!\\left(\\tfrac{10\\pi}{3}t+\\tfrac{\\pi}{4}\\right)+4\\sin\\!\\left(\\tfrac{5\\pi}{4}t-\\tfrac{\\pi}{5}\\right)$.<div class="nsep"></div>Quanto vale $\\omega_0$?',
      ask:{key:'m4-period-ex-b', choices:['$\\tfrac{5\\pi}{12}$ rad/s','$\\tfrac{5\\pi}{4}$ rad/s','$\\tfrac{10\\pi}{3}$ rad/s'], answer:0,
        why:'Os períodos $\\tfrac35$ s e $\\tfrac85$ s dão $T_0=\\tfrac{24}{5}$ s, então $\\omega_0=2\\pi/T_0=\\tfrac{5\\pi}{12}$ rad/s.'}},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\begin{aligned}T_1&=\\frac{2\\pi}{10\\pi/3}=\\frac35\\ \\text{s},\\qquad T_2=\\frac{2\\pi}{5\\pi/4}=\\frac85\\ \\text{s}\\\\[6pt] T_0&=\\operatorname{LCM}\\!\\left(\\tfrac35,\\tfrac85\\right)=\\frac{\\operatorname{LCM}(3,8)}{5}=\\frac{24}{5}\\ \\text{s}\\\\[6pt] \\omega_0&=\\frac{2\\pi}{T_0}=\\frac{2\\pi}{24/5}=\\frac{5\\pi}{12}\\ \\text{rad/s}\\end{aligned}', label:'Solução · período fundamental',
        note:'A constante é descartada. Então $\\tfrac{10\\pi}{3}=8\\omega_0$ e $\\tfrac{5\\pi}{4}=3\\omega_0$.'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', tex:'x(t)=3+5\\cos\\!\\left(8\\omega_0t+\\tfrac{\\pi}{4}\\right)+4\\sin\\!\\left(3\\omega_0t-\\tfrac{\\pi}{5}\\right),\\qquad \\omega_0=\\tfrac{5\\pi}{12}', label:'Solução · em harmônicas de $\\omega_0$',
        note:'As fases não alteram os períodos. Elas entram apenas nos coeficientes, no próximo slide.'}]}
  ]}
]},

{ id:'m4-period-ex-c', module:'M4', nav:'Exemplo resolvido · seus coeficientes', title:'Coeficientes de uma Soma com Fases', src:'pp. 26–27',
  objective:'Expandir a soma com Euler, ler cada coeficiente complexo e traçar a magnitude e a fase.',
  keywords:'exemplo resolvido expansao de euler coeficientes complexos magnitude fase a_8 a_3 7pi/10 simetria conjugada', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Exemplo resolvido', src:'pp. 26–27'},
  {t:'title', text:'Coeficientes de uma Soma com Fases'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$|a_k|$','$\\angle a_k$']},
      svg:v=>{
      const f=v?Math.round(v.frame):0;
      if(!f){ const a=AX({yticksLeft:true,xr:[-9.5,9.5],yr:[-0.3,3.4],xlabel:'k',ylabel:'|a_k|',xtarget:10});
        a.stem(D(k=>k===0?3:(Math.abs(k)===8?2.5:(Math.abs(k)===3?2:0)),-9,9),{color:C.in,showZero:true});
        return a.svg(); }
      const a=AX({yticksLeft:true,xr:[-9.5,9.5],yr:[-3.6,3.6],xlabel:'k',ylabel:'\\angle a_k\\;(\\text{rad})',xtarget:10,
        yticksOverride:[-Math.PI,-Math.PI/2,0,Math.PI/2,Math.PI],ytickfmt:P.piTick});
      a.stem(D(k=>k===8?Math.PI/4:k===-8?-Math.PI/4:k===3?-7*Math.PI/10:k===-3?7*Math.PI/10:0,-9,9),{color:C.mid,showZero:true});
      return a.svg(); },
      caption:'Avance para as fases. Só $k=0$, $\\pm3$ e $\\pm8$ têm coeficiente.'}
  ], right:[
      {t:'eq', tex:'\\begin{aligned}x(t)&=3+5\\cos\\!\\left(8\\omega_0t+\\tfrac{\\pi}{4}\\right)+4\\sin\\!\\left(3\\omega_0t-\\tfrac{\\pi}{5}\\right)\\\\[6pt]&=\\underbrace{3}_{a_0}+\\underbrace{\\tfrac52e^{j\\pi/4}}_{a_8}e^{j8\\omega_0t}+\\underbrace{\\tfrac52e^{-j\\pi/4}}_{a_{-8}}e^{-j8\\omega_0t}\\\\[2pt]&\\quad+\\underbrace{\\tfrac{4}{2j}e^{-j\\pi/5}}_{a_3}e^{j3\\omega_0t}\\underbrace{-\\tfrac{4}{2j}e^{j\\pi/5}}_{a_{-3}}e^{-j3\\omega_0t}\\end{aligned}', label:'Expanda com Euler e compare cada expoente',
        note:'Cada fase acompanha sua exponencial: $e^{j(8\\omega_0t+\\pi/4)}=e^{j\\pi/4}e^{j8\\omega_0t}$.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\begin{aligned}a_{\\pm8}&=\\tfrac52e^{\\pm j\\pi/4}\\\\[4pt] a_3&=\\tfrac{4}{2j}e^{-j\\pi/5}=2e^{-j\\pi/2}e^{-j\\pi/5}=2e^{-j7\\pi/10},\\qquad a_{-3}=2e^{j7\\pi/10}\\end{aligned}', label:'Solução · magnitude e fase',
        note:'Use $\\tfrac1j=e^{-j\\pi/2}$. Então $|a_0|=3$, $|a_{\\pm8}|=\\tfrac52$, $|a_{\\pm3}|=2$, $\\angle a_{\\pm8}=\\pm\\tfrac{\\pi}{4}$ e $\\angle a_{\\pm3}=\\mp\\tfrac{7\\pi}{10}$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Verificação', html:'$a_{-3}=a_3^{*}$ e $a_{-8}=a_8^{*}$. As magnitudes são pares em $k$ e as fases, ímpares, como para qualquer $x$ real. Todos os outros $a_k$ são nulos.'}]}
  ]}
]},

{ id:'m4-fs-coef', module:'M4', nav:'Equações de síntese e análise', title:'Síntese e Análise da Série de Fourier', src:'pp. 26–28',
  objective:'Enunciar juntas as equações de síntese e de análise e ver o que cada uma faz com um sinal.',
  keywords:'equacao de sintese equacao de analise par coeficientes integral em um periodo sinal algebrico do expoente harmonicas somar multiplicar area media acumulada', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Síntese e análise', src:'pp. 26–28'},
  {t:'title', text:'Síntese e Análise da Série de Fourier'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{ms:2600,labels:['Síntese: $a_0$','Síntese: acrescente $k=\\pm1$','Síntese: acrescente $k=\\pm3$','Análise: calcule $a_0$','Análise: calcule $a_{\\pm1}$','Análise: calcule $a_{\\pm2}$','Análise: calcule $a_{\\pm3}$']},
      svg:v=>{
      /* x(t) = 1 + 2cos(2 pi t) + cos(6 pi t), T0 = 1. Frames 0-2 add the terms.
         Frames 3-6 take x apart: the trace turns into x cos(k w0 t), then the
         area fills across one period while the stem follows the running value. */
      const fr=v?v.frame:0, W=2*Math.PI, A=[1,1,0,0.5];
      const X=t=>1+2*Math.cos(W*t)+Math.cos(3*W*t);
      /* the time numbers sit in a row of their own under the data: on the zero line the traces would cross them */
      const LOW=P.labelScale()>1?-4.6:-3.5;
      const top=h=>{ const a=AX({h,pad:{l:52,r:24,t:34,b:30},yticksLeft:true,xr:[-1.14,1.05],yr:[LOW,4.5],xlabel:'t',ylabel:'\\text{amplitude}',xticksOverride:[-1,-0.5,0.5,1],xtickfmt:()=>'',yticksOverride:[-2,2,4]});
        [[-1,'-1'],[-0.5,'-\\tfrac12'],[0.5,'\\tfrac12'],[1,'1']].forEach(([t,l])=>a.note(t,LOW+0.3,l,{anchor:'middle',color:C.muted,fs:14,tex:true})); return a; };
      const bot=h=>AX({h,pad:{l:52,r:24,t:30,b:30},yticksLeft:true,xr:[-4.5,4.5],yr:[-0.4,1.2],xlabel:'k',ylabel:'a_k',xtarget:9,ytarget:2});
      const pm=(k,y)=>k?[[-k,y],[k,y]]:[[0,y]];
      /* an earlier term fades once the next one comes in */
      const FAINT=0.18, old=l=>1-(1-FAINT)*cl(fr-l);
      if(fr<=2){ const n=Math.floor(fr), p=fr-n, g=i=>i<n?1:(i===n?p:0);
        /* g(i): how much of harmonic number i (k = 1, 3) is in the sum so far */
        const K=[1,3], AMP=[2,1], S=t=>1+K.reduce((s,k,i)=>s+g(i)*AMP[i]*Math.cos(k*W*t),0);
        return stack2(h=>{ const a=top(h);
          K.forEach((k,i)=>{ if(g(i)>0) fade(a,0.85*(1-cl(fr-i-1)),()=>a.curve(t=>AMP[i]*Math.cos(k*W*t),{color:i?C.mid:C.h,dash:'5 4',n:900})); });
          a.curve(S,{color:C.in,n:1200});
          a.note(1.05,5.2,fr>1?'1+2\\cos(2\\pi t)+\\cos(6\\pi t)':(fr>0?'1+2\\cos(2\\pi t)':'1'),{anchor:'end',color:C.in,fs:15,tex:true});
          return a.svg(); }, h=>{ const b=bot(h);
          b.stem(D(()=>0,-4,4).filter(([k])=>![0,1,3].includes(Math.abs(k))),{color:C.out});
          fade(b,old(0),()=>b.stem([[0,1]],{color:C.out}));
          if(g(0)>0) fade(b,old(1),()=>b.stem(pm(1,g(0)),{color:C.out}));
          if(g(1)>0) b.stem(pm(3,0.5*g(1)),{color:C.out});
          return b.svg(); }, P.labelScale()>1?0.55:0.58); }
      const k=Math.min(Math.ceil(fr)-3,3), p=cl(fr-(k+2)), m=cl(p/0.3), u=-0.5+cl((p-0.3)/0.7);
      const G=t=>X(t)*Math.cos(k*W*t), R=t=>X(t)*(1-m+m*Math.cos(k*W*t));
      let run=0; const N=240; for(let i=0;i<N;i++){ const t=-0.5+(u+0.5)*(i+0.5)/N; run+=G(t)*(u+0.5)/N; }
      const done=p>=0.999, name=k?'a_{\\pm'+k+'}':'a_0', fin=['1','1','0','\\tfrac12'][k];
      return stack2(h=>{ const a=top(h);
        [-0.5,0.5].forEach(t=>a.poly([[t,-2.6],[t,4.5]],{color:C.coral,dash:'4 4',width:1}));
        if(u>-0.5){ a.area(t=>Math.max(G(t),0),-0.5,u,{color:'rgba(74,122,70,.30)',n:400}); a.area(t=>Math.min(G(t),0),-0.5,u,{color:'rgba(192,80,50,.30)',n:400});
          if(!done) a.poly([[u,-2.6],[u,4.5]],{color:C.coral,dash:'2 3',width:1}); }
        a.curve(R,{color:C.out,n:1400});
        a.note(1.05,5.2,k?'x(t)\\cos('+(k>1?k:'')+'\\omega_0t)':'x(t)\\cdot1',{anchor:'end',color:C.out,fs:15,tex:true});
        return a.svg(); }, h=>{ const b=bot(h);
        if(k===0&&m<1){ fade(b,FAINT*(1-m),()=>b.stem(pm(0,1).concat(pm(1,1)),{color:C.out})); fade(b,1-m,()=>b.stem(pm(3,0.5),{color:C.out})); }
        const rest=[]; for(let n=-4;n<=4;n++) if(Math.abs(n)>k) rest.push([n,0]);
        b.stem(rest,{color:C.muted});
        for(let i=0;i<k;i++) fade(b,i===k-1?1-(1-FAINT)*m:FAINT,()=>b.stem(pm(i,A[i]),{color:C.out,showZero:true}));
        b.stem(pm(k,done?A[k]:run),{color:C.coral,showZero:true});
        b.note(4.5,1.42,done?name+'='+fin:'\\frac{1}{T_0}\\int_{-T_0/2}^{t}=\\,'+run.toFixed(2),{anchor:'end',color:C.coral,fs:15,tex:true});
        return b.svg(); }, P.labelScale()>1?0.55:0.58); },
      caption:'A síntese soma harmônicas. A análise multiplica $x$ por uma harmônica; a área em um período, dividida por $T_0=1$, é $a_k$. Como $x$ é real e par, a parte cosseno de $e^{-jk\\omega_0t}$ sozinha dá $a_k$.'}
  ], right:[
    {t:'eq', key:true, tex:'x(t)=\\sum_{k=-\\infty}^{\\infty}a_k\\,e^{jk\\omega_0 t},\\qquad \\omega_0=\\frac{2\\pi}{T_0}', label:'Equação de síntese',
      note:'Construa $x$ a partir de suas harmônicas, cada uma ponderada por {{sym:ak|$a_k$}}.'},
    {t:'reveal', at:1, items:[
      {t:'eq', key:true, tex:'a_k=\\frac{1}{T_0}\\int_{T_0}x(t)\\,e^{-jk\\omega_0 t}\\,\\d t', label:'Equação de análise',
        note:'Determine cada $a_k$ a partir de $x$. $\\int_{T_0}$ indica a integral sobre qualquer período. Ao contrário da leitura direta, isso funciona quando $x$ não é uma soma finita de senoides.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'warn', head:'Só o sinal algébrico muda', html:'A síntese usa $e^{+jk\\omega_0t}$ e a análise usa $e^{-jk\\omega_0t}$, com o mesmo $\\omega_0$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x(t)=e^{j3\\omega_0t}$.<div class="nsep"></div>Para qual $k$ se tem $a_k\\neq0$?',
        ask:{key:'m4-fs-coef', choices:['apenas $k=3$','apenas $k=-3$','todo $k$'], answer:0,
          why:'O sinal é a única harmônica $k=3$, então $a_3=1$ e todos os outros $a_k$ valem $0$.'}}]}
  ]}
]},

{ id:'m4-dc', module:'M4', nav:'O termo CC', title:'O Coeficiente CC', src:'p. 29',
  objective:'Interpretar a₀ como o valor médio em um período.',
  keywords:'termo CC componente CC a_0 valor medio frequencia zero media em um periodo', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Síntese e análise', src:'p. 29'},
  {t:'title', text:'O Coeficiente CC'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{ms:1900,labels:['$\\text{um período, }T_0=2$','$\\text{a área sob }x(t)$','$\\text{divida por }T_0$','$\\text{dente de serra: a área}$','$\\text{dente de serra: divida por }T_0$']},
      svg:v=>{
      /* a_0 as an integral over one period [-1,1]: a sweep fills the area, then
         the fill flattens to height a_0 over the same width, which keeps the area
         because the shape moves linearly. The sawtooth areas -1/2 and +1/2 cancel. */
      const fr=v?v.frame:0, g=cl((fr-2)/0.2), saw=g>0;
      const tauR=-1+2*cl(fr), tauS=-1+2*cl((fr-2.2)/0.8), tau=saw?tauS:tauR, sR=cl(fr-1), sS=cl(fr-3), s=saw?sS:sR;
      const X=t=>rectWave(t,2,0.5), Z=t=>sawWave(t,2), a0=saw?0:0.5;
      const a=AX({yticksLeft:true,xr:[-2.2,2.2],yr:[-1.3,1.75],xlabel:'t',ylabel:'x(t)',xticksOverride:[-2,-1.5,-0.5,0.5,1.5,2]});
      const lv=(x,t)=>(1-s)*x(t)+s*a0, edge=(t,o)=>a.poly([[t,-1.15],[t,1.2]],o);
      fade(a,1-g,()=>{ a.area(t=>(1-sR)*X(t)+sR*0.5,-1,tauR,{color:'rgba(20,112,127,.24)',n:800}); a.curve(X,{color:C.in,n:3000}); });
      if(saw) fade(a,g,()=>{
        a.area(t=>lv(Z,t),-1,Math.min(tau,0),{color:'rgba(179,74,40,.26)',n:400});
        if(tau>0) a.area(t=>lv(Z,t),0,tau,{color:'rgba(20,112,127,.24)',n:400});
        a.curve(Z,{color:C.in,n:3000});
        fade(a,cl((tau+0.3)/0.3)*(1-s),()=>a.note(-0.75,-0.45,'-\\tfrac12',{anchor:'middle',color:C.coral,fs:14,tex:true}));
        fade(a,cl((tau-0.7)/0.3)*(1-s),()=>a.note(0.62,0.3,'+\\tfrac12',{anchor:'middle',color:C.in,fs:14,tex:true})); });
      edge(-1,{color:C.coral,dash:'4 4',width:1.4}); edge(1,{color:C.coral,dash:'4 4',width:1.4});
      a.span(-1,1,-1.15,''); a.note(0.5,-1.02,'T_0=2',{anchor:'middle',color:C.coral,fs:14,tex:true});
      const sweeping=(fr>0&&fr<1)||(fr>2.2&&fr<3);
      if(sweeping) edge(tau,{color:C.mid,width:1.8});
      /* running integral, then the division */
      const run=saw?(tau*tau-1)/2:Math.max(0,Math.min(tau,0.5)+0.5);
      if(fr>0&&s===0&&(!saw||fr>2.2)) a.note(-2.1,1.4,'\\int_{-1}^{'+(tau>=1?'1':'t')+'}x(\\tau)\\,\\mathrm{d}\\tau='+num(Math.abs(run)<0.005?0:run),{anchor:'start',color:C.mid,fs:15,tex:true});
      if(s>0) fade(a,s,()=>{
        a.hline(a0,{color:C.coral,dash:'4 5'});
        a.note(-2.1,1.4,saw?'a_0=\\tfrac12\\left(-\\tfrac12+\\tfrac12\\right)=0':'a_0=\\tfrac12\\cdot1=\\tfrac12',{anchor:'start',color:C.coral,fs:15,tex:true});
        a.note(2.1,saw?0.62:-0.72,saw?'a_0=0':'a_0=\\tfrac12',{anchor:'end',color:C.coral,fs:15,tex:true}); });
      return a.svg(); },
      caption:'Percorra a integral. A área sombreada é $\\int_{T_0}x(t)\\,\\d t$. Dividir por $T_0$ a espalha num nível de mesma área, e essa altura é $a_0$. O dente de serra tem áreas $-\\tfrac12$ e $+\\tfrac12$, que se cancelam, então $a_0=0$.'}
  ], right:[
    {t:'eq', key:true, tex:'a_0=\\frac{1}{T_0}\\int_{T_0}x(t)\\,\\d t', label:'Coeficiente CC',
      note:'Faça $k=0$ na equação de análise, de modo que $e^{0}=1$. $a_0$ é a média de $x$ em um período.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'ok', head:'Leia a média primeiro', html:'Determine a média pelo gráfico antes de qualquer outro coeficiente. Uma fórmula para $a_k$ precisa concordar com ela em $k=0$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'warn', head:'A frequência zero é uma harmônica', html:'O termo $k=0$ é a constante $a_0$. Descartá-lo desloca a reconstrução inteira pelo valor médio.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x(t)=3+\\cos 2t$.<div class="nsep"></div>Quanto vale $a_0$?',
        ask:{key:'m4-dc', choices:['$3$','$4$','$0$'], answer:0,
          why:'O cosseno tem média zero em um período, então a média de $x$ é $3$.'}}]}
  ]}
]},

realGallery({ id:'m4-real-harmonics', nav:'Harmônicas ao nosso redor',
  title:'Harmônicas ao Nosso Redor', eyebrow:'Módulo 4 · Síntese e análise', src:'pp. 26–29',
  objective:'Ver sinais periódicos do dia a dia como somas de harmônicas de uma única fundamental.',
  keywords:'exemplos corda de violao corrente de retificador temperatura mensal demanda de eletricidade harmonicas periodo fundamental',
  photos:[['m4_string','Um dedo dedilhando uma corda de violão','Uma corda dedilhada vibra na sua frequência fundamental e em múltiplos inteiros dela.']],
  figs:[
    [()=>{ const a=P.Axes(EXO({xr:[0,30],yr:[-2,2.3],xlabel:'t\\;(\\text{ms})',ylabel:'p(t)\\;(\\text{Pa})',xstep:10}));
      a.curve(t=>Math.sin(2*Math.PI*0.11*t)+0.5*Math.sin(2*Math.PI*0.22*t)+0.3*Math.sin(2*Math.PI*0.33*t),{color:C.in,n:1500});
      return a.svg(); }, 'Uma corda de violão em 110 Hz: harmônicas em 220 e 330 Hz, com amplitudes $0.5$ e $0.3$.'],
    [()=>{ const a=P.Axes(EXO({xr:[0,40],yr:[-1.3,1.3],xlabel:'t\\;(\\text{ms})',ylabel:'i(t)\\;(\\text{A})',xstep:10}));
      a.curve(t=>Math.sin(2*Math.PI*0.05*t)+0.3*Math.sin(2*Math.PI*0.15*t)+0.1*Math.sin(2*Math.PI*0.25*t),{color:C.in,n:1500});
      return a.svg(); }, 'Corrente de um retificador ligado à rede: harmônicas ímpares de 50 Hz, com amplitudes $1$, $0.3$ e $0.1$ A.'],
    [()=>{ const a=P.Axes(EXO({xr:[-1,36],yr:[0,24],xlabel:'n\\;(\\text{mês})',ylabel:'T[n]\\;(^{\\circ}\\text{C})',xstep:12}));
      a.stem(D(n=>12-8*Math.cos(2*Math.PI*n/12),0,36),{color:C.in,r:3});
      return a.svg(); }, 'Temperatura média mensal, $12-8\\cos(2\\pi n/12)$ °C: período de 12 meses.'],
    [()=>{ const a=P.Axes(EXO({xr:[-1,48],yr:[0,45],xlabel:'n\\;(\\text{h})',ylabel:'d[n]\\;(\\text{GW})',xstep:12}));
      a.stem(D(n=>30-6*Math.cos(2*Math.PI*n/24)-4*Math.cos(4*Math.PI*n/24),0,48),{color:C.in,r:2.6});
      return a.svg(); }, 'Demanda horária de eletricidade: duas harmônicas de um período de 24 horas, em GW.']
  ],
  notes:[
    {t:'note', kind:'def', head:'Uma única fundamental', html:'Cada sinal se repete com período $T_0$. Toda componente é um múltiplo inteiro de $\\omega_0=2\\pi/T_0$.'},
    {t:'note', kind:'warn', head:'Os coeficientes distinguem as fontes', html:'Dois instrumentos tocando a mesma nota têm o mesmo $\\omega_0$, mas $a_k$ diferentes. Por isso soam diferentes.'}
  ]}),

labScene({ id:'m4-lab-q', lab:'Q', nav:'Sonda de análise', title:'A Integral de Análise como Sonda', src:'pp. 26–29',
  objective:'Multiplicar um sinal periódico por uma harmônica e ler seu coeficiente na área em um período.',
  keywords:'laboratorio equacao de analise ortogonalidade sonda harmonica coeficiente area um periodo' }),

codeScene({ id:'m4-code-synth', nav:'Síntese e análise', title:'Síntese e Análise em Código', src:'pp. 26–29', eyebrow:'Síntese e análise em código',
  objective:'Construir sinais periódicos a partir dos coeficientes e recuperar os coeficientes em MATLAB e em Python, e prever cada resultado antes de executar o programa.',
  keywords:'codigo matlab python sintese analise coeficientes periodo ortogonalidade executar' }),


/* ======================================================= 4.3 series worked out */

{ id:'m4-rect', module:'M4', nav:'Onda retangular · a integral', title:'Coeficientes da Onda Retangular', src:'p. 29',
  objective:'Montar a integral de análise da onda retangular periódica para k ≠ 0.',
  keywords:'onda retangular periodica trem de pulsos coeficientes integral de analise limites seno', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Exemplo resolvido', src:'p. 29'},
  {t:'title', text:'Coeficientes da Onda Retangular'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=AX({yticksLeft:true,xr:[-5,5],yr:[-0.3,1.9],xlabel:'t',ylabel:'x(t)',
        xticksOverride:[-4,-2,-1,1,2,4],xtickTeX:true,
        xtickfmt:v=>({'-4':'-T_0','-2':'-T_0/2','-1':'-T_1','1':'T_1','2':'T_0/2','4':'T_0'})[v]});
      a.curve(t=>rectWave(t,4,1),{color:C.in,n:3000});
      a.vline(-1,{color:C.coral,dash:'4 4',from:0}); a.vline(1,{color:C.coral,dash:'4 4',from:0});
      a.span(-1,1,1.5,'2T_1',{color:C.coral,fs:15,tex:true});
      return a.svg(); },
      caption:'A onda, desenhada para $T_0=4T_1$. Dentro do período $-T_0/2<t<T_0/2$, ela vale 1 apenas em $-T_1<t<T_1$.'}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$x(t)=1$ para $|t|<T_1$ e $x(t)=0$ para $T_1<|t|<T_0/2$, repetido com período $T_0$.<div class="nsep"></div>Quanto vale $a_0$?',
      ask:{key:'m4-rect', choices:['$2T_1/T_0$','$T_1/T_0$','$1$'], answer:0}},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Método', html:'<ol class="steps"><li>Integre em $-T_0/2<t<T_0/2$.</li><li>$x=1$ apenas em $-T_1<t<T_1$, então esses são os limites.</li><li>Trate $k=0$ separadamente: a primitiva divide por $k$.</li></ol>'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', tex:'\\begin{aligned}a_k&=\\frac{1}{T_0}\\int_{-T_0/2}^{T_0/2}x(t)\\,e^{-jk\\omega_0t}\\,\\d t\\\\&=\\frac{1}{T_0}\\int_{-T_1}^{T_1}e^{-jk\\omega_0t}\\,\\d t\\end{aligned}', label:'Monte a integral, $k\\neq0$',
        note:'Fora de $-T_1<t<T_1$, o sinal é 0 e não contribui. Dentro, $x(t)=1$.'}]}
  ]}
]},

{ id:'m4-rect-eval', module:'M4', nav:'Onda retangular · o cálculo', title:'Cálculo da Integral da Onda Retangular', src:'p. 29',
  objective:'Calcular a integral da onda retangular para k ≠ 0, um passo de cada vez.',
  keywords:'onda retangular integral primitiva limites euler seno calcular deducao', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Exemplo resolvido', src:'p. 29'},
  {t:'title', text:'Cálculo da Integral da Onda Retangular'},
  {t:'cols', ratio:'c-6-6', left:[
    {t:'eq', tex:'\\begin{aligned}a_k&=\\frac{1}{T_0}\\left[\\frac{e^{-jk\\omega_0t}}{-jk\\omega_0}\\right]_{-T_1}^{T_1}\\\\[8pt]&=\\frac{-1}{jk\\omega_0T_0}\\left[e^{-jk\\omega_0t}\\right]_{-T_1}^{T_1}\\end{aligned}', label:'1. Tome a primitiva',
      note:'O fator $-jk\\omega_0$ não é zero, porque $k\\neq0$.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\begin{aligned}a_k&=\\frac{-1}{jk\\omega_0T_0}\\left[e^{-jk\\omega_0T_1}-e^{jk\\omega_0T_1}\\right]\\\\[8pt]&=\\frac{1}{jk\\omega_0T_0}\\left[e^{jk\\omega_0T_1}-e^{-jk\\omega_0T_1}\\right]\\end{aligned}', label:'2. Aplique os limites',
        note:'Escreva o valor em $T_1$ menos o valor em $-T_1$. O fator $-1$ então troca a ordem dos dois termos.'}]}
  ], right:[
    {t:'reveal', at:2, items:[
      {t:'eq', tex:'\\begin{aligned}a_k&=\\frac{2}{k\\omega_0T_0}\\cdot\\frac{e^{jk\\omega_0T_1}-e^{-jk\\omega_0T_1}}{2j}\\\\[8pt]&=\\frac{2\\sin(k\\omega_0T_1)}{k\\omega_0T_0}\\end{aligned}', label:'3. Multiplique e divida por 2',
        note:'A relação de Euler é $\\sin\\theta=\\dfrac{e^{j\\theta}-e^{-j\\theta}}{2j}$. Aqui $\\theta=k\\omega_0T_1$.'}]},
    {t:'reveal', at:3, items:[
      {t:'eq', tex:'\\begin{aligned}a_k&=\\frac{2\\sin(2\\pi kT_1/T_0)}{2\\pi k}\\\\[8pt]&=\\frac{\\sin(2\\pi kT_1/T_0)}{\\pi k}\\end{aligned}', label:'4. Substitua $\\omega_0=2\\pi/T_0$',
        note:'Isso dá $k\\omega_0T_0=2\\pi k$ no denominador e $k\\omega_0T_1=2\\pi kT_1/T_0$ dentro do seno.'}]}
  ]}
]},

{ id:'m4-rect-b', module:'M4', nav:'Onda retangular · o resultado', title:'Solução da Onda Retangular', src:'p. 29',
  objective:'Enunciar os dois ramos dos coeficientes da onda retangular e conferi-los.',
  keywords:'onda retangular coeficientes dois ramos k=0 ciclo de trabalho real par zeros harmonicas pares', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Exemplo resolvido', src:'p. 29'},
  {t:'title', text:'Solução da Onda Retangular'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=AX({yticksLeft:true,xr:[-12.5,12.5],yr:[-0.2,0.62],xlabel:'k',ylabel:'a_k',xtarget:9,ytarget:4});
      a.stem(D(aq,-12,12),{color:C.in,showZero:true});
      return a.svg(); },
      caption:'Os coeficientes para $T_0=4T_1$. Eles são reais, então não é preciso traçar a fase: uma haste negativa corresponde a uma fase de $\\pi$.'}
  ], right:[
    {t:'eq', tex:'a_k=\\begin{cases}\\dfrac{2T_1}{T_0},&k=0\\\\[10pt]\\dfrac{\\sin(2\\pi kT_1/T_0)}{\\pi k},&k\\neq0\\end{cases}', label:'Solução',
      note:'$a_0=\\frac{1}{T_0}\\int_{-T_1}^{T_1}1\\,\\d t=\\frac{2T_1}{T_0}$: a fração de cada período que o pulso ocupa.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Verificação', html:'Quando $k\\to0$, $\\sin\\theta/\\theta\\to1$, então o segundo ramo tende a $2T_1/T_0$. Além disso, $x$ é real e par, então todo $a_k$ é real e par em $k$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'warn', head:'Ciclo de trabalho de metade, sem harmônicas pares', html:'Para $T_0=4T_1$, $a_k=\\sin(\\pi k/2)/(\\pi k)$. Ele é zero em todo $k\\neq0$ par, porque $\\sin$ de um múltiplo inteiro de $\\pi$ é zero.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$T_0=4T_1$.<div class="nsep"></div>Quanto vale $a_1$?',
        ask:{key:'m4-rect-b', choices:['$1/\\pi$','$1/(2\\pi)$','$0$'], answer:0,
          why:'$a_1=\\sin(\\pi/2)/\\pi=1/\\pi\\approx0.318$.'}}]}
  ]}
]},

{ id:'m4-rect-sample', module:'M4', nav:'Onda retangular · envoltória', title:'Envoltória Espectral da Onda Retangular', src:'p. 29',
  objective:'Separar a envoltória contínua das amostras dela que são os coeficientes.',
  keywords:'envoltoria sinc amostragem espacamento das harmonicas 2 pi / T0 periodo maior ciclo de trabalho', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Séries resolvidas', src:'p. 29'},
  {t:'title', text:'Envoltória Espectral da Onda Retangular'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$T_0=4T_1$','$T_0=8T_1$','$T_0=16T_1$','$T_0=32T_1$','$T_0=64T_1$']},
      svg:v=>{
      /* a_k against k, T1 = 1. The y axis follows a_0 = 2/T0, so each period is
         read at its own scale; a step fades one set of stems into the next. */
      const f=v?v.frame:0, i=Math.floor(f), u=f-i, ms=[4,8,16,32,64];
      const top=2/(4*Math.pow(2,f)), n=ms[Math.round(f)];
      const a=AX({yticksLeft:true,xr:[-33,33],yr:[-0.42*top,1.25*top],xlabel:'k',ylabel:'a_k',
        xticksOverride:[-30,-20,-10,10,20,30],xtickfmt:()=>'',yticksOverride:[0,2/n],ytickfmt:t=>t?'1/'+(n/2):'0'});
      const one=T0=>{ const pts=[], z=T0/2, dy=z===2?-30:-12; /* T0=4T1: above the tip at k=5 */
        for(let k=-30;k<=30;k++) pts.push([k,k===0?2/T0:Math.sin(2*Math.PI*k/T0)/(Math.PI*k)]);
        a.stem(pts,{color:C.in,r:3.2,showZero:true});
        if(z<=30){ a.stem([[-z,0],[z,0]],{color:C.coral,r:4,showZero:true});
          a.note(z,0,String(z),{tex:true,anchor:'start',fs:15,dx:2,dy,color:C.coral});
          a.note(-z,0,String(-z),{tex:true,anchor:'end',fs:15,dx:-2,dy,color:C.coral}); } };
      fade(a,1-u,()=>one(ms[i]));
      if(u>0) fade(a,u,()=>one(ms[i+1]));
      /* the k numbers sit under the lowest stems, not on the zero line they would cross */
      [-30,-20,-10,10,20,30].forEach(k=>a.note(k,-0.42*top,String(k),{tex:true,anchor:'middle',fs:14,dy:-4}));
      return a.svg(); },
      caption:'O mesmo pulso com um período maior a cada passo. O primeiro zero de $a_k$, marcado em coral, fica em $k=T_0/(2T_1)$. Para $T_0=64T_1$, ele está em $k=32$, fora desta faixa.'}
  ], right:[
    {t:'eq', key:true, tex:'E(\\omega)=\\int_{-T_1}^{T_1}e^{-j\\omega t}\\,\\d t=\\frac{2\\sin(\\omega T_1)}{\\omega}=2T_1\\operatorname{sinc}(\\omega T_1)', label:'Envoltória',
      note:'Aqui $\\operatorname{sinc}(\\theta)=\\sin\\theta/\\theta$, a sinc não normalizada. $E$ depende apenas de um pulso, não de $T_0$.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'a_k=\\frac{1}{T_0}\\,E(k\\omega_0)=\\frac{1}{T_0}\\cdot\\frac{2\\sin(k\\omega_0T_1)}{k\\omega_0}=\\frac{\\sin(2\\pi kT_1/T_0)}{\\pi k}', label:'Amostre-a nas harmônicas'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'ok', head:'Um período maior', html:'Mantenha o pulso e aumente $T_0$. A envoltória não muda. O espaçamento das amostras, $\\omega_0=2\\pi/T_0$, diminui, então mais amostras cabem antes do primeiro zero, em $\\omega=\\pi/T_1$. Cada amostra é multiplicada por $1/T_0$. O Módulo 5 toma esse limite.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'O pulso se mantém e $T_0$ dobra.<div class="nsep"></div>O que acontece com $a_0$?',
        ask:{key:'m4-rect-sample', choices:['Cai à metade','Dobra','Não muda'], answer:0,
          why:'$a_0=2T_1/T_0$, e $T_0$ está no denominador.'}}]}
  ]}
]},

{ id:'m4-howmany', module:'M4', nav:'Truncamento das harmônicas', title:'Erro de Truncamento e Número de Harmônicas', src:'p. 30',
  objective:'Definir a série truncada e o erro quadrático médio, e ver como o erro diminui.',
  keywords:'truncamento soma parcial erro quadratico medio MSE convergencia harmonicas mantidas', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Séries resolvidas', src:'p. 30'},
  {t:'title', text:'Erro de Truncamento e Número de Harmônicas'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'N', label:'$N$', min:1, max:41, step:2, v:3, show:v=>'$'+v+'$'}]},
      svg:v=>{
      const N=v?v.N:3;
      const a=AX({yticksLeft:true,xr:[-6,6],yr:[-0.4,1.9],xlabel:'t',ylabel:'\\text{amplitude}',xtarget:13});
      a.curve(t=>rectWave(t,4,1),{color:C.in,dash:'9 6',n:3000});
      a.curve(t=>rectPS(t,N,4,1),{color:C.out,n:3000});
      return a.svg(); },
      caption:'Arraste $N$. A soma parcial $x_N$ da onda com $T_0=4T_1$ se aproxima de $x$, mas a ondulação junto a cada salto permanece.'},
    {t:'legend', items:[['in','$x(t)$',true],['out','$x_N(t)$']]}
  ], right:[
    {t:'eq', tex:'x_N(t)=\\sum_{k=-N}^{N}a_k\\,e^{jk\\omega_0t}', label:'Série truncada',
      note:'Mantenha os $2N+1$ coeficientes mais próximos da frequência zero e descarte o resto.'},
    {t:'reveal', at:1, items:[
      {t:'eq', key:true, tex:'\\text{MSE}=\\frac{1}{T_0}\\int_{T_0}\\bigl|x(t)-x_N(t)\\bigr|^{2}\\,\\d t', label:'Erro quadrático médio',
        note:'{{sym:mse|Erro quadrático médio}}: eleve o erro ao quadrado e depois calcule sua média em um período.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'ok', head:'O erro para $T_0=4T_1$', html:'MSE $=0.025$ em $N=3$, $0.010$ em $N=9$, $0.004$ em $N=27$ e $0.001$ em $N=81$. Ele tende a zero quando $N\\to\\infty$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'Para esta onda, $|a_k|$ decai como $1/k$.<div class="nsep"></div>Para $N$ grande, o que acontece com o MSE quando $N$ dobra?',
        ask:{key:'m4-howmany', choices:['Cai mais ou menos à metade','Cai mais ou menos a um quarto','Nada'], answer:0,
          why:'O MSE é a potência descartada $\\sum_{|k|>N}|a_k|^{2}$. Com $|a_k|^{2}\\sim1/k^{2}$, essa cauda decai como $1/N$.'}}]}
  ]}
]},

{ id:'m4-howmany-b', module:'M4', nav:'O fenômeno de Gibbs', title:'O Fenômeno de Gibbs', src:'p. 30',
  objective:'Descrever o sobressinal de Gibbs junto a um salto e distingui-lo do erro quadrático médio.',
  keywords:'fenomeno de gibbs sobressinal 9 por cento salto oscilacao convergencia na media largura diminui', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Séries resolvidas', src:'p. 30'},
  {t:'title', text:'O Fenômeno de Gibbs'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$N=9$','$N=27$','$N=81$']},
      svg:v=>{
      const k=v?v.frame:0, lo=Math.floor(k), w=k-lo, Ns=[9,27,81];
      const a=AX({dropX:true,xr:[0.4,1.6],yr:[-0.25,1.4],xlabel:'t',ylabel:'\\text{amplitude}',xtarget:7});
      a.curve(t=>rectWave(t,4,1),{color:C.in,dash:'9 6',n:3000});
      fade(a,1-w,()=>a.curve(t=>rectPS(t,Ns[lo],4,1),{color:C.out,n:4000}));
      if(w>0&&lo<2) fade(a,w,()=>a.curve(t=>rectPS(t,Ns[lo+1],4,1),{color:C.out,n:4000}));
      a.hline(1.0895,{color:C.coral,dash:'4 5'});
      a.note(1.58,1.2,'\\text{cerca de }9\\%\\text{ do salto}',{anchor:'end',color:C.coral,fs:15,tex:true});
      return a.svg(); },
      caption:'O salto em $t=1$, ampliado. Mais harmônicas comprimem a ondulação em direção ao salto, mas seu pico continua perto de $1.09$.'},
    {t:'legend', items:[['in','$x(t)$',true],['out','$x_N(t)$']], at:'tl'}
  ], right:[
    {t:'note', kind:'err', head:'O sobressinal permanece', html:'Perto de um salto, a soma parcial ultrapassa o valor em cerca de $9\\%$ do salto. O sobressinal não diminui quando $N$ cresce.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'ok', head:'O que diminui é a largura', html:'A ondulação se concentra numa faixa mais estreita em torno do salto. Por isso o erro quadrático médio ainda tende a zero, enquanto o maior erro não.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Convergência na média', html:'Se $x(t)$ tem energia finita em um período, $\\int_{T_0}|x(t)|^2\\,\\d t<\\infty$, a série converge na média: $\\text{MSE}\\to0$. Isso não garante um erro pequeno em todo $t$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'Uma onda quadrada salta de $0$ para $2$.<div class="nsep"></div>Até que altura, aproximadamente, $x_{81}$ chega junto ao salto?',
        ask:{key:'m4-howmany-b', choices:['$2.18$','$2.02$','$2.00$'], answer:0,
          why:'O sobressinal é cerca de $9\\%$ do salto $2$, ou seja, cerca de $0.18$.'}}]}
  ]}
]},

{ id:'m4-saw', module:'M4', nav:'Onda dente de serra', title:'Série de Fourier de uma Onda Dente de Serra', src:'pp. 30–31',
  objective:'Montar os coeficientes do dente de serra com integração por partes.',
  keywords:'onda dente de serra coeficientes integracao por partes sinal impar deducao', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Exemplo resolvido', src:'pp. 30–31'},
  {t:'title', text:'Série de Fourier de uma Onda Dente de Serra'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=AX({yticksLeft:true,xr:[-1.7,1.7],yr:[-0.8,1.15],xlabel:'t',ylabel:'\\text{amplitude}',xtarget:7});
      a.curve(t=>sawWave(t,1),{color:C.in,dash:'9 6',n:4000});
      a.curve(t=>sawPS(t,9,1),{color:C.out,n:4000});
      return a.svg(); },
      caption:'O dente de serra para $T_0=1$ e sua soma parcial com $N=9$. O mesmo sobressinal aparece junto a cada salto.'},
    {t:'legend', items:[['in','$x(t)$',true],['out','$x_9(t)$']]}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$x(t)=t$ para $-T_0/2<t<T_0/2$, repetido com período $T_0$.<div class="nsep"></div>Quanto vale $a_0$?',
      ask:{key:'m4-saw', choices:['$0$','$T_0/2$','$T_0/4$'], answer:0}},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'a_0=\\frac{1}{T_0}\\int_{-T_0/2}^{T_0/2}t\\,\\d t=\\frac{1}{T_0}\\left[\\frac{t^{2}}{2}\\right]_{-T_0/2}^{T_0/2}=\\frac{1}{T_0}\\left(\\frac{T_0^{2}}{8}-\\frac{T_0^{2}}{8}\\right)=0', label:'O termo $k=0$'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', side:true, tex:'\\int t\\,e^{at}\\,\\d t=\\frac{(at-1)\\,e^{at}}{a^{2}}', label:'Integração por partes',
        note:'Confira derivando o lado direito.'}]},
    {t:'reveal', at:3, items:[
      {t:'eq', tex:'a_k=\\frac{1}{T_0}\\int_{-T_0/2}^{T_0/2}t\\,e^{-jk\\omega_0t}\\,\\d t=\\frac{1}{T_0}\\,\\frac{1}{(-jk\\omega_0)^{2}}\\Bigl[(-jk\\omega_0t-1)\\,e^{-jk\\omega_0t}\\Bigr]_{-T_0/2}^{T_0/2}', label:'Aplique-a com $a=-jk\\omega_0$, $k\\neq0$'}]}
  ]}
]},

{ id:'m4-saw-b', module:'M4', nav:'Dente de serra · resultado', title:'Coeficientes do Dente de Serra e Simetria', src:'p. 31',
  objective:'Calcular os coeficientes do dente de serra e ler neles a simetria de um sinal ímpar.',
  keywords:'dente de serra resultado puramente imaginario magnitude 0.159 fase alternada simetria real impar', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Exemplo resolvido', src:'p. 31'},
  {t:'title', text:'Coeficientes do Dente de Serra e Simetria'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$|a_k|$','$\\angle a_k$']},
      svg:v=>{
      const f=v?Math.round(v.frame):0;
      if(!f){ const a=AX({yticksLeft:true,xr:[-10.5,10.5],yr:[-0.02,0.2],xlabel:'k',ylabel:'|a_k|',xtarget:9,ytarget:4});
        a.stem(D(k=>k===0?0:1/(2*Math.abs(k)*Math.PI),-10,10),{color:C.in,showZero:true});
        return a.svg(); }
      const a=AX({yticksLeft:true,xr:[-10.5,10.5],yr:[-2.1,2.1],xlabel:'k',ylabel:'\\angle a_k\\;(\\text{rad})',xtarget:9,
        yticksOverride:[-Math.PI/2,0,Math.PI/2],ytickfmt:P.piTick});
      a.stem(D(k=>k===0?0:(Math.pow(-1,k)/k>0?Math.PI/2:-Math.PI/2),-10,10),{color:C.mid,showZero:true});
      return a.svg(); },
      caption:'$T_0=1$. As magnitudes decaem como $1/|k|$ a partir de $0.159$ em $k=\\pm1$. Toda fase é $\\pm\\pi/2$.'}
  ], right:[
    {t:'eq', tex:'\\begin{aligned}a_k&=\\frac{-1}{T_0k^{2}\\omega_0^{2}}\\Bigl[(-jk\\pi-1)(-1)^{k}-(jk\\pi-1)(-1)^{k}\\Bigr]\\\\&=\\frac{2jk\\pi(-1)^{k}}{T_0k^{2}\\omega_0^{2}}=\\frac{jT_0(-1)^{k}}{2k\\pi}\\end{aligned}', label:'Calcule em $t=\\pm T_0/2$',
      note:'Ali, $-jk\\omega_0t=\\mp jk\\pi$ e $e^{\\mp jk\\pi}=(-1)^{k}$. Então $\\omega_0^{2}=4\\pi^{2}/T_0^{2}$.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'a_k=\\begin{cases}0,&k=0\\\\[6pt]\\dfrac{jT_0(-1)^{k}}{2k\\pi},&k\\neq0\\end{cases}', label:'Solução'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Magnitude e fase', html:'$|a_k|=\\dfrac{T_0}{2\\pi|k|}$, então para $T_0=1$ o maior é $|a_{\\pm1}|=\\tfrac{1}{2\\pi}\\approx0.159$. Cada $a_k$ é puramente imaginário, então sua fase é $+\\pi/2$ ou $-\\pi/2$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'ok', head:'Verifique a simetria', html:'$x$ é real, então $a_{-k}=a_k^{*}$. $x$ é ímpar, então $a_{-k}=-a_k$. Juntas, essas relações dão $a_k^{*}=-a_k$: não há parte real, como a fórmula mostra.'}]}
  ]}
]},

{ id:'m4-imptrain', module:'M4', nav:'Trem de impulsos', title:'Série de Fourier de um Trem de Impulsos', src:'p. 31',
  objective:'Calcular os coeficientes do trem de impulsos e ler o espectro plano.',
  keywords:'trem de impulsos periodico delta pente propriedade de peneiramento espectro plano a_k = 1/T0', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Exemplo resolvido', src:'p. 31'},
  {t:'title', text:'Série de Fourier de um Trem de Impulsos'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$x(t)$','$a_k$']},
      svg:v=>{
      const f=v?Math.round(v.frame):0;
      if(!f){ const a=AX({yticksLeft:true,xr:[-3.5,3.5],yr:[-0.25,1.55],xlabel:'t',ylabel:'x(t)',xtarget:8,ytarget:2});
        [-3,-2,-1,0,1,2,3].forEach(m=>a.impulse(m,1,{color:C.in,labelText:'1'}));
        return a.svg(); }
      const a=AX({yticksLeft:true,xr:[-9.5,9.5],yr:[-0.25,1.55],xlabel:'k',ylabel:'a_k',xtarget:9,ytarget:2});
      a.stem(D(()=>1,-9,9),{color:C.mid});
      return a.svg(); },
      caption:'$T_0=1$. Cada seta é um impulso de peso 1. Avance para os coeficientes.'}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$x(t)=\\sum_{m=-\\infty}^{\\infty}\\delta(t-mT_0)$.<div class="nsep"></div>Quanto vale $a_0$?',
      ask:{key:'m4-imptrain', choices:['$1/T_0$','$0$','$T_0$'], answer:0}},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Método', html:'Integre em $-T_0/2<t<T_0/2$. Só o impulso em $t=0$ está nesse intervalo, então a propriedade de peneiramento do Módulo 1 resolve a integral.'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', tex:'\\begin{aligned}a_k&=\\frac{1}{T_0}\\int_{-T_0/2}^{T_0/2}\\delta(t)\\,e^{-jk\\omega_0t}\\,\\d t\\\\&=\\frac{1}{T_0}\\,e^{-jk\\omega_0t}\\Big|_{t=0}=\\frac{1}{T_0}\\quad\\text{para todo }k\\end{aligned}', label:'Solução',
        note:'Propriedade de peneiramento: $\\int_{-a}^{a}\\delta(t)\\,f(t)\\,\\d t=f(0)$ para $a>0$. Aqui $f(t)=e^{-jk\\omega_0t}$, então $f(0)=1$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'ok', head:'Um espectro plano', html:'Toda harmônica tem o mesmo coeficiente e fase zero. Em $t=0$, todas se somam; nos demais pontos, se cancelam. O Módulo 7 usa esse par na amostragem.'}]}
  ]}
]},

realGallery({ id:'m4-real-series', nav:'Séries de Fourier ao nosso redor',
  title:'Séries de Fourier ao Nosso Redor', eyebrow:'Módulo 4 · Séries resolvidas', src:'pp. 29–31',
  objective:'Reconhecer ondas de pulsos, rampas e trens de impulsos em dispositivos do dia a dia.',
  keywords:'exemplos LED dimerizacao largura de pulso PWM osciloscopio varredura dente de serra metronomo cliques trem de impulsos seta pisca-pisca',
  photos:[['m4_led','Uma fita de LED com brilho fraco sob uma prateleira de cozinha','Um LED com brilho reduzido é ligado e desligado mais rápido do que o olho consegue acompanhar.']],
  figs:[
    [()=>{ const a=P.Axes(EXO({xr:[0,4],yr:[-0.5,6.5],xlabel:'t\\;(\\text{ms})',ylabel:'v(t)\\;(\\text{V})',xstep:1}));
      a.curve(t=>{ const u=t-Math.floor(t); return u<0.25?5:0; },{color:C.in,n:2400});
      a.hline(1.25,{color:C.coral,dash:'4 5'});
      return a.svg(); }, 'Uma onda PWM de 1 kHz reduz o brilho de um LED: 5 V durante um quarto do período, então $a_0=1.25$ V.'],
    [()=>{ const a=P.Axes(EXO({xr:[-3,3],yr:[-6.5,6.5],xlabel:'t\\;(\\text{ms})',ylabel:'v(t)\\;(\\text{V})',xstep:1}));
      a.curve(t=>5*sawWave(t,2),{color:C.in,n:2400});
      return a.svg(); }, 'A varredura de um osciloscópio, $5t$ V em $-1<t<1$ ms: o dente de serra desta seção.'],
    [()=>{ const a=P.Axes(EXO({xr:[-0.3,3.2],yr:[-0.2,1.5],xlabel:'t\\;(\\text{s})',ylabel:'c(t)',xstep:0.5}));
      [0,0.5,1,1.5,2,2.5,3].forEach(m=>a.impulse(m,1,{color:C.in}));
      return a.svg(); }, 'Um metrônomo a 120 batidas por minuto: cliques a cada $0.5$ s, então $a_k=2$.'],
    [()=>{ const a=P.Axes(EXO({xr:[-1,32],yr:[-0.1,1.4],xlabel:'n\\;(0.1\\,\\text{s})',ylabel:'\\ell[n]',xstep:8}));
      a.stem(D(n=>(((n%8)+8)%8)<4?1:0,0,31),{color:C.in,r:3,showZero:true});
      return a.svg(); }, 'A seta de um carro lida a cada $0.1$ s, acesa em 4 de 8 amostras: $a_0=\\tfrac12$.']
  ],
  notes:[
    {t:'note', kind:'def', head:'O ciclo de trabalho é a média', html:'Uma onda de pulsos que fica ligada durante uma fração $D$ de cada período tem $a_0=D$ vezes sua altura.'},
    {t:'note', kind:'warn', head:'Bordas abruptas exigem muitas harmônicas', html:'Um salto faz $|a_k|$ decair apenas como $1/k$. Por isso uma onda de pulsos tem harmônicas altas fortes.'}
  ]}),

labScene({ id:'m4-lab-f', lab:'F', nav:'Reconstrução', title:'Estúdio de Reconstrução por Série de Fourier', src:'pp. 29–31',
  objective:'Comparar uma soma parcial com a forma de onda e medir o sobressinal de Gibbs.',
  keywords:'laboratório reconstrução soma parcial harmônicas erro quadrático médio gibbs sobressinal onda quadrada dente de serra triangular trem de impulsos' }),

codeScene({ id:'m4-code-series', nav:'Séries resolvidas', title:'Série de Fourier em Código', src:'pp. 29–31', eyebrow:'Séries resolvidas em código',
  objective:'Calcular os coeficientes e as somas parciais da onda retangular, do dente de serra e do trem de impulsos em MATLAB e em Python, e prever cada resultado antes de executar o programa.',
  keywords:'código matlab python onda retangular dente de serra trem de impulsos soma parcial gibbs erro quadrático médio executar' }),


/* ======================================================= 4.4 the discrete-time series */

{ id:'m4-dtfs', module:'M4', nav:'Série de tempo discreto', title:'Série de Fourier de Tempo Discreto', src:'p. 32',
  objective:'Enunciar o par da série de Fourier de tempo discreto e entender por que ele é finito.',
  keywords:'sftd série de fourier tempo discreto síntese análise soma finita N coeficientes', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 4 · A série de tempo discreto', src:'p. 32'},
  {t:'title', text:'Série de Fourier de Tempo Discreto'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=AX({yticksLeft:true,xr:[-9,17],yr:[-1.6,1.9],xlabel:'n',ylabel:'x[n]',xtarget:9});
      a.stem(D(n=>Math.cos(2*Math.PI*n/8)+0.4*Math.sin(4*Math.PI*n/8),-9,17),{color:C.in,r:3.2});
      a.vline(0,{color:C.coral,dash:'4 4'}); a.vline(8,{color:C.coral,dash:'4 4'});
      a.span(0,8,1.6,'N=8',{color:C.coral,fs:15,tex:true});
      return a.svg(); },
      caption:'$x[n]=\\cos(2\\pi n/8)+0.4\\sin(4\\pi n/8)$, com um período de $N=8$ marcado.'}
  ], right:[
    {t:'eq', tex:'x[n]=\\sum_{k=\\langle N\\rangle}a_k\\,e^{jk(2\\pi/N)n}', label:'Síntese',
      note:'$x[n]=x[n+N]$ para todo $n$, e $\\omega_0=2\\pi/N$ rad/amostra.'},
    {t:'reveal', at:1, items:[
      {t:'eq', key:true, tex:'a_k=\\frac{1}{N}\\sum_{n=\\langle N\\rangle}x[n]\\,e^{-jk(2\\pi/N)n}', label:'Análise',
        note:'$\\langle N\\rangle$ indica quaisquer $N$ valores consecutivos do índice. As duas somas são finitas.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'ok', head:'Exata e finita', html:'$N$ números descrevem a sequência, e $N$ termos a reconstroem. Não há limite nem questão de convergência.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'Uma sequência tem período $N=8$.<div class="nsep"></div>Quantos coeficientes distintos ela pode ter?',
        ask:{key:'m4-dtfs', choices:['$8$','$16$','infinitos'], answer:0,
          why:'A soma de síntese percorre um período de $k$, então $8$ coeficientes reconstroem todas as amostras.'}}]}
  ]}
]},

{ id:'m4-dtfs-b', module:'M4', nav:'Coeficientes periódicos', title:'Os Coeficientes se Repetem', src:'p. 32',
  objective:'Demonstrar que os coeficientes de tempo discreto se repetem com período N, e por que o tempo contínuo não tem essa regra.',
  keywords:'coeficientes periódicos a_{k+N}=a_k demonstração índice inteiro e^{-j2 pi n}=1 tempo contínuo difere', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 4 · A série de tempo discreto', src:'p. 32'},
  {t:'title', text:'Os Coeficientes se Repetem'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=AX({yticksLeft:true,xr:[-9,17],yr:[-0.08,0.72],xlabel:'k',ylabel:'|a_k|',xtarget:9,ytarget:4});
      const mag=k=>{ const m=((k%8)+8)%8; return (m===1||m===7)?0.5:((m===2||m===6)?0.2:0); };
      a.stem(D(mag,-9,17),{color:C.mid,r:3.2,showZero:true});
      a.vline(-0.5,{color:C.coral,dash:'4 4'}); a.vline(7.5,{color:C.coral,dash:'4 4'});
      a.span(-0.5,7.5,0.62,'\\text{um período de }k',{color:C.coral,fs:15,tex:true});
      return a.svg(); },
      caption:'As magnitudes dos coeficientes da sequência do slide anterior. O padrão se repete a cada 8 passos em $k$.'}
  ], right:[
    {t:'eq', key:true, tex:'a_{k+N}=a_k', label:'Os coeficientes são periódicos em $k$'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'a_{k+N}=\\frac{1}{N}\\sum_{n=\\langle N\\rangle}x[n]\\,e^{-jk(2\\pi/N)n}\\underbrace{e^{-j2\\pi n}}_{=\\,1}=a_k', label:'Demonstração',
        note:'Substitua $k$ por $k+N$ na soma de análise. O fator extra vale $1$ porque $n$ é inteiro.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'err', head:'Não vale em tempo contínuo', html:'O mesmo passo em tempo contínuo dá $e^{-j2\\pi t}$, que não vale $1$ entre os inteiros. Os coeficientes de tempo contínuo não se repetem.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$N=8$ e $a_3=0.2j$.<div class="nsep"></div>Quanto vale $a_{11}$?',
        ask:{key:'m4-dtfs-b', choices:['$0.2j$','$-0.2j$','$0$'], answer:0,
          why:'$11=3+8$, então $a_{11}=a_3$.'}}]}
  ]}
]},

{ id:'m4-dtfs-ex', module:'M4', nav:'Exemplo em tempo discreto · o período', title:'Uma Soma de Duas Sequências', src:'p. 32',
  objective:'Determinar o período da soma de uma sequência seno com uma sequência cosseno, e a harmônica de cada uma.',
  keywords:'exemplo discreto período mmc 24 índice da harmônica período inteiro senoide sequência', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Exemplo resolvido', src:'p. 32'},
  {t:'title', text:'Uma Soma de Duas Sequências'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const f=n=>Math.sin(5*Math.PI*n/6)+Math.cos(3*Math.PI*n/4+Math.PI/5);
      const a=AX({yticksLeft:true,xr:[-26,26],yr:[-2.3,2.9],xlabel:'n',ylabel:'x[n]',xtarget:9});
      a.stem(D(f,-26,26),{color:C.in,r:2.6});
      return a.svg(); },
      caption:'Duas senoides somadas. Conte as amostras até o padrão voltar.'}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$x[n]=\\sin\\!\\left(\\tfrac{5\\pi}{6}n\\right)+\\cos\\!\\left(\\tfrac{3\\pi}{4}n+\\tfrac{\\pi}{5}\\right)$.<div class="nsep"></div>Qual é o período fundamental?',
      ask:{key:'m4-dtfs-ex', choices:['$24$','$12$','$8$'], answer:0}},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Método', html:'<ol class="steps"><li>Uma senoide de frequência $\\omega$ se repete após $N=(2\\pi/\\omega)\\,m$ amostras, para o menor $m$ que torna $N$ inteiro.</li><li>Tome o mínimo múltiplo comum dos dois períodos.</li></ol>'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', tex:'\\begin{aligned}\\omega=\\tfrac{5\\pi}{6}&:\\ N=\\tfrac{12}{5}m,\\ m=5\\ \\Rightarrow\\ N=12\\\\ \\omega=\\tfrac{3\\pi}{4}&:\\ N=\\tfrac{8}{3}m,\\ m=3\\ \\Rightarrow\\ N=8\\\\ N_0&=\\operatorname{LCM}(12,8)=24\\end{aligned}', label:'Períodos das componentes'}]},
    {t:'reveal', at:3, items:[
      {t:'eq', tex:'\\omega_0=\\frac{2\\pi}{24},\\qquad \\frac{5\\pi}{6}=10\\,\\omega_0,\\qquad \\frac{3\\pi}{4}=9\\,\\omega_0', label:'Índices das harmônicas',
        note:'Cada frequência componente é um múltiplo inteiro de $\\omega_0$, então cada uma é uma harmônica de uma mesma série.'}]}
  ]}
]},

{ id:'m4-dtfs-ex-b', module:'M4', nav:'Exemplo em tempo discreto · os coeficientes', title:'Os Coeficientes da Soma', src:'p. 32',
  objective:'Ler os coeficientes de tempo discreto na expansão de Euler e verificar a simetria.',
  keywords:'exemplo discreto coeficientes euler a_9 a_10 magnitude fase simetria conjugada', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Exemplo resolvido', src:'p. 32'},
  {t:'title', text:'Os Coeficientes da Soma'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$|a_k|$','$\\angle a_k$']},
      svg:v=>{
      const f=v?Math.round(v.frame):0;
      if(!f){ const a=AX({yticksLeft:true,xr:[-12.5,12.5],yr:[-0.06,0.66],xlabel:'k',ylabel:'|a_k|',xtarget:9,ytarget:4});
        a.stem(D(k=>(Math.abs(k)===9||Math.abs(k)===10)?0.5:0,-12,12),{color:C.in,r:3,showZero:true});
        return a.svg(); }
      const a=AX({yticksLeft:true,xr:[-12.5,12.5],yr:[-2.1,2.1],xlabel:'k',ylabel:'\\angle a_k\\;(\\text{rad})',xtarget:9,
        yticksOverride:[-Math.PI/2,0,Math.PI/2],ytickfmt:P.piTick});
      a.stem(D(k=>k===9?Math.PI/5:(k===-9?-Math.PI/5:(k===10?-Math.PI/2:(k===-10?Math.PI/2:0))),-12,12),{color:C.mid,r:3,showZero:true});
      return a.svg(); },
      caption:'Um período dos coeficientes, $-12\\le k\\le11$, e $k=12\\equiv-12$. Fora dele, as mesmas hastes se repetem a cada 24.'}
  ], right:[
    {t:'eq', tex:'\\begin{aligned}x[n]&=\\tfrac{1}{2j}e^{j10\\omega_0n}-\\tfrac{1}{2j}e^{-j10\\omega_0n}\\\\&\\quad+\\tfrac12e^{j\\pi/5}e^{j9\\omega_0n}+\\tfrac12e^{-j\\pi/5}e^{-j9\\omega_0n}\\end{aligned}', label:'Expanda com as relações de Euler'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'a_{10}=\\tfrac{1}{2j},\\quad a_{-10}=-\\tfrac{1}{2j},\\quad a_{9}=\\tfrac12e^{j\\pi/5},\\quad a_{-9}=\\tfrac12e^{-j\\pi/5}', label:'Solução',
        note:'Todos os outros coeficientes de um período são nulos, e $a_k=a_{k+24}$ dá todos os demais.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Verificação', html:'$x$ é real, então $a_{-k}=a_k^{*}$. As quatro magnitudes valem $\\tfrac12$. As fases são $\\angle a_{\\pm9}=\\pm\\pi/5$ e $\\angle a_{\\pm10}=\\mp\\pi/2$: ímpares em $k$.'}]}
  ]}
]},

{ id:'m4-dt-square', module:'M4', nav:'Onda quadrada TD · a soma', title:'Coeficientes da Onda Quadrada de Tempo Discreto', src:'p. 33',
  objective:'Escrever os coeficientes da onda quadrada discreta como uma soma geométrica finita e enunciar sua condição.',
  keywords:'onda retangular discreta soma geométrica finita r != 1 condição círculo unitário', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Exemplo resolvido', src:'p. 33'},
  {t:'title', text:'Coeficientes da Onda Quadrada de Tempo Discreto'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$x[n]$: $N=10$, $N_1=2$','$\\text{a razão }r=e^{-jk2\\pi/10}$']},
      svg:v=>{
      const f=v?Math.round(v.frame):0;
      if(!f){ const a=AX({yticksLeft:true,xr:[-16,16],yr:[-0.25,1.8],xlabel:'n',ylabel:'x[n]',xtarget:9,ytarget:2});
        a.stem(D(n=>{const m=n-10*Math.round(n/10); return Math.abs(m)<=2?1:0;},-16,16),{color:C.in,r:3,showZero:true});
        a.span(8,12,1.35,'2N_1+1',{color:C.coral,fs:15,tex:true});
        return a.svg(); }
      /* the unit circle is drawn round: the horizontal range is set from the
         shape of the data area, which the column decides */
      const a0=AX({yticksLeft:true,xr:[-1.6,1.6],yr:[-1.4,1.4]}), r=(a0.x1-a0.x0)/(a0.y0-a0.y1);
      const a=AX({yticksLeft:true,h:a0.H,xr:[-1.4*r,1.4*r],yr:[-1.4,1.4],xlabel:'\\operatorname{Re}\\{r\\}',ylabel:'\\operatorname{Im}\\{r\\}',xtarget:5});
      a.curve(x=>Math.sqrt(Math.max(0,1-x*x)),{color:C.muted,width:1.2,dash:'4 4',n:800});
      a.curve(x=>-Math.sqrt(Math.max(0,1-x*x)),{color:C.muted,width:1.2,dash:'4 4',n:800});
      for(let k=0;k<10;k++){ const th=-2*Math.PI*k/10; a.point(Math.cos(th),Math.sin(th),{color:k===0?C.err:C.in,r:5}); }
      a.note(1.12,0.2,'r=1\\text{ em }k=0',{anchor:'start',color:C.err,fs:15,tex:true});
      return a.svg(); },
      caption:'Cinco uns e cinco zeros em cada período. Avance para os dez valores da razão: todos têm $|r|=1$, e só $k=0$ dá $r=1$.'}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$x[n]=1$ para $|n|\\le N_1$ e $x[n]=0$ para $N_1<|n|\\le N/2$, com período $N$.<div class="nsep"></div>Quanto vale $a_0$?',
      ask:{key:'m4-dt-square', choices:['$(2N_1+1)/N$','$2N_1/N$','$N_1/N$'], answer:0}},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Método', html:'Some sobre um período. $x=1$ só para $-N_1\\le n\\le N_1$, então $a_k=\\frac1N\\sum_{n=-N_1}^{N_1}r^{\\,n}$, uma soma geométrica finita com $r=e^{-jk2\\pi/N}$.'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', side:true, tex:'\\sum_{n=m}^{p}r^{\\,n}=\\frac{r^{m}-r^{\\,p+1}}{1-r}', label:'Soma geométrica finita',
        note:'Uma soma finita só exige $r\\neq1$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'err', head:'Aqui $|r|=1$', html:'$r$ está no círculo unitário para todo $k$, então a regra $|r|<1$ de uma soma infinita não se aplica. A soma finita só falha onde $r=1$, em $k=0,\\pm N,\\dots$'}]}
  ]}
]},

{ id:'m4-dt-square-b', module:'M4', nav:'Onda quadrada TD · o resultado', title:'Solução da Onda Quadrada de Tempo Discreto', src:'pp. 33–34',
  objective:'Calcular a soma geométrica, colocá-la em forma simétrica e enunciar os dois ramos.',
  keywords:'coeficientes onda quadrada discreta soma geométrica forma simétrica razão de senos dois ramos (2N1+1)/N', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Exemplo resolvido', src:'pp. 33–34'},
  {t:'title', text:'Solução da Onda Quadrada de Tempo Discreto'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=AX({yticksLeft:true,xr:[-15.5,15.5],yr:[-0.2,0.66],xlabel:'k',ylabel:'a_k',xtarget:9,ytarget:4});
      a.stem(D(k=>dtRect(k,10,2),-15,15),{color:C.in,r:3,showZero:true});
      return a.svg(); },
      caption:'Os coeficientes para $N=10$ e $N_1=2$. O pico $a_0=0.5$ volta em $k=\\pm10$.'}
  ], right:[
    {t:'eq', tex:'\\sum_{n=-N_1}^{N_1}r^{\\,n}=\\frac{r^{-N_1}-r^{\\,N_1+1}}{1-r}=\\frac{e^{+jk\\frac{2\\pi}{N}N_1}-e^{-jk\\frac{2\\pi}{N}(N_1+1)}}{1-e^{-jk\\frac{2\\pi}{N}}}', label:'Aplique com $m=-N_1$, $p=N_1$',
      note:'O limite inferior é $-N_1$, então o primeiro expoente é <b>positivo</b>.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\frac{e^{-jk\\pi/N}\\cdot2j\\sin\\bigl(\\tfrac{2\\pi k}{N}(N_1+\\tfrac12)\\bigr)}{e^{-jk\\pi/N}\\cdot2j\\sin\\bigl(\\tfrac{\\pi k}{N}\\bigr)}', label:'Ponha $e^{-jk\\pi/N}$ em evidência no numerador e no denominador',
        note:'Cada parêntese restante é $e^{j\\theta}-e^{-j\\theta}=2j\\sin\\theta$. Os fatores comuns se cancelam.'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', tex:'a_k=\\begin{cases}\\dfrac{2N_1+1}{N},&k=0,\\pm N,\\pm2N,\\dots\\\\[12pt]\\dfrac{\\sin\\bigl(\\tfrac{2\\pi k}{N}(N_1+\\tfrac12)\\bigr)}{N\\sin(\\pi k/N)},&\\text{caso contrário}\\end{cases}', label:'Solução'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Verificação', html:'Em $r=1$, cada um dos $2N_1+1$ termos vale $1$. Isso dá a média, $a_0=(2\\cdot2+1)/10=0.5$ para $N=10$, $N_1=2$.'}]}
  ]}
]},

{ id:'m4-dt-square-c', module:'M4', nav:'Onda quadrada TD · leitura do resultado', title:'Lendo o Espectro Discreto', src:'pp. 33–34',
  objective:'Ler como N e N₁ moldam os coeficientes e por que a reconstrução é exata.',
  keywords:'onda quadrada discreta espectro período N largura N1 reconstrução exata sem gibbs', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 4 · A série de tempo discreto', src:'pp. 33–34'},
  {t:'title', text:'Lendo o Espectro Discreto'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$N=10$','$N=20$','$N=30$']},
      svg:v=>{
      const k=v?v.frame:0, lo=Math.floor(k), w=k-lo, Ns=[10,20,30];
      const a=AX({yticksLeft:true,xr:[-46.5,46.5],yr:[-0.2,0.66],xlabel:'k',ylabel:'a_k',xtarget:9,ytarget:4});
      fade(a,1-w,()=>a.stem(D(q=>dtRect(q,Ns[lo],2),-45,45),{color:C.in,r:2.2,showZero:true}));
      if(w>0&&lo<2) fade(a,w,()=>a.stem(D(q=>dtRect(q,Ns[lo+1],2),-45,45),{color:C.in,r:2.2,showZero:true}));
      return a.svg(); },
      caption:'$N_1=2$ em todos. Cada pico vale $5/N$ e se repete a cada $N$ em $k$.'}
  ], right:[
    {t:'note', kind:'ok', head:'O que cada parâmetro faz', html:'Os $2N_1+1$ uns definem a altura e a largura de cada lóbulo. O período $N$ define a distância entre os picos repetidos e multiplica todos os coeficientes por $1/N$.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'x[n]=\\sum_{k=\\langle N\\rangle}a_k\\,e^{jk(2\\pi/N)n}', label:'Reconstrua com todos os $N$ coeficientes',
        note:'Com todos os $N$ termos, cada amostra cai exatamente em $1$ ou $0$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'ok', head:'Sem fenômeno de Gibbs', html:'A soma tem $N$ termos e termina. Nada é truncado, então não há sobressinal que se recuse a diminuir.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$N=12$ e $N_1=1$.<div class="nsep"></div>Quanto vale $a_0$?',
        ask:{key:'m4-dt-square-c', choices:['$\\tfrac14$','$\\tfrac{1}{12}$','$\\tfrac16$'], answer:0,
          why:'$a_0=(2\\cdot1+1)/12=\\tfrac{3}{12}=\\tfrac14$.'}}]}
  ]}
]},

{ id:'m4-dt-saw', module:'M4', nav:'Dente de serra TD · pares de termos', title:'Série do Dente de Serra de Tempo Discreto', src:'pp. 34–35',
  objective:'Calcular os coeficientes de uma sequência ímpar de período 11 agrupando os termos em pares.',
  keywords:'dente de serra discreto N=11 sequência ímpar pares de termos soma de senos puramente imaginário', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Exemplo resolvido', src:'pp. 34–35'},
  {t:'title', text:'Série do Dente de Serra de Tempo Discreto'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=AX({yticksLeft:true,xr:[-17.8,17.8],yr:[-6.4,7.4],xlabel:'n',ylabel:'x[n]',xtarget:9});
      a.stem(D(n=>n-11*Math.round(n/11),-17,17),{color:C.in,r:3,showZero:true});
      a.span(6,16,6.6,'N=11',{color:C.coral,fs:15,tex:true});
      return a.svg(); },
      caption:'Uma rampa de $-5$ a $5$, repetida a cada 11 amostras.'}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$x[n]=n$ para $-5\\le n\\le5$, repetido com período $N=11$.<div class="nsep"></div>Quanto vale $a_0$?',
      ask:{key:'m4-dt-saw', choices:['$0$','$5/11$','$1$'], answer:0}},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Método', html:'A sequência é ímpar. Junte o termo em $n$ com o termo em $-n$ antes de expandir qualquer coisa.'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', tex:'n\\,e^{-jk\\omega_0n}+(-n)\\,e^{jk\\omega_0n}=-n\\bigl(e^{jk\\omega_0n}-e^{-jk\\omega_0n}\\bigr)=-2jn\\sin(k\\omega_0n)', label:'Junte os termos em $n$ e $-n$',
        note:'Aqui $\\omega_0=2\\pi/11$. O termo $n=0$ não contribui.'}]},
    {t:'reveal', at:3, items:[
      {t:'eq', tex:'a_k=\\frac{1}{11}\\sum_{m=1}^{5}\\bigl(-2jm\\sin(k\\omega_0m)\\bigr)=-\\frac{2j}{11}\\sum_{m=1}^{5}m\\sin\\!\\left(\\frac{2\\pi km}{11}\\right)', label:'Solução'}]}
  ]}
]},

{ id:'m4-dt-saw-b', module:'M4', nav:'Dente de serra TD · leitura do resultado', title:'Lendo os Coeficientes do Dente de Serra', src:'pp. 34–35',
  objective:'Ler a estrutura, o maior valor e a periodicidade dos coeficientes do dente de serra.',
  keywords:'dente de serra discreto puramente imaginário maior coeficiente 1.7747 periódico k ímpar', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Exemplo resolvido', src:'pp. 34–35'},
  {t:'title', text:'Lendo os Coeficientes do Dente de Serra'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$|a_k|$','$\\angle a_k$']},
      svg:v=>{
      const f=v?Math.round(v.frame):0;
      if(!f){ const a=AX({yticksLeft:true,xr:[-17.5,17.5],yr:[-0.15,2.1],xlabel:'k',ylabel:'|a_k|',xtarget:9,ytarget:4});
        a.stem(D(k=>Math.abs(sawS(k)),-17,17),{color:C.in,r:2.8,showZero:true});
        return a.svg(); }
      const a=AX({yticksLeft:true,xr:[-17.5,17.5],yr:[-2.1,2.1],xlabel:'k',ylabel:'\\angle a_k\\;(\\text{rad})',xtarget:9,
        yticksOverride:[-Math.PI/2,0,Math.PI/2],ytickfmt:P.piTick});
      a.stem(D(k=>Math.abs(sawS(k))<1e-9?0:(sawS(k)>0?-Math.PI/2:Math.PI/2),-17,17),{color:C.mid,r:2.8,showZero:true});
      return a.svg(); },
      caption:'A maior magnitude fica em $k=\\pm1$ e volta a cada 11. Só ocorrem duas fases.'}
  ], right:[
    {t:'note', kind:'def', head:'Puramente imaginários', html:'$x$ é real e ímpar, então todo $a_k$ é puramente imaginário. Cada fase é $+\\pi/2$ ou $-\\pi/2$, e basta acompanhar o sinal algébrico.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'ok', head:'Maior coeficiente', html:'<span class="val"><b>$|a_{\\pm1}|=1.7747$</b><small>e de novo em $k=\\pm10,\\pm12,\\dots$</small></span>'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'warn', head:'Onze números', html:'$a_{k+11}=a_k$, então os onze coeficientes de $k=-5$ a $k=5$ são a resposta completa.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$a_1=-1.7747j$.<div class="nsep"></div>Quanto vale $a_{-1}$?',
        ask:{key:'m4-dt-saw-b', choices:['$1.7747j$','$-1.7747j$','$0$'], answer:0,
          why:'$x$ é ímpar, então $a_{-k}=-a_k$.'}}]}
  ]}
]},

realGallery({ id:'m4-real-dtfs', nav:'Sequências periódicas ao nosso redor',
  title:'Sequências Periódicas ao Nosso Redor', eyebrow:'Módulo 4 · A série de tempo discreto', src:'pp. 32–35',
  objective:'Reconhecer sequências do dia a dia que se repetem após um número inteiro de amostras.',
  keywords:'exemplos visitantes semanais semáforo energia solar temperatura horária amostras sequência periódica N',
  figs:[
    [()=>{ const a=P.Axes(EXO({xr:[-0.6,28],yr:[0,220],xlabel:'n\\;(\\text{dia})',ylabel:'v[n]',xstep:7}));
      a.stem(D(n=>140+50*Math.cos(2*Math.PI*(n-5)/7),0,27),{color:C.in,r:3});
      return a.svg(); }, 'Visitantes diários de um café, $140+50\\cos\\bigl(2\\pi(n-5)/7\\bigr)$: período $N=7$.'],
    [()=>{ const a=P.Axes(EXO({xr:[-1,36],yr:[-0.1,1.4],xlabel:'n\\;(10\\,\\text{s})',ylabel:'g[n]',xstep:9}));
      a.stem(D(n=>(((n%9)+9)%9)<4?1:0,0,35),{color:C.in,r:3,showZero:true});
      return a.svg(); }, 'Um semáforo lido a cada 10 s, verde em 4 de 9 amostras: $a_0=\\tfrac49$.'],
    [()=>{ const a=P.Axes(EXO({xr:[-1,72],yr:[0,6],xlabel:'n\\;(\\text{h})',ylabel:'p[n]\\;(\\text{kW})',xstep:24}));
      a.stem(D(n=>Math.max(0,5*Math.sin(2*Math.PI*(n-6)/24)),0,71),{color:C.in,r:2.2});
      return a.svg(); }, 'Potência solar horária ao longo de três dias, nula à noite: período $N=24$.'],
    [()=>{ const a=P.Axes(EXO({xr:[0,48],yr:[0,38],ystep:10,xlabel:'t\\;(\\text{h})',ylabel:'T\\;(^{\\circ}\\text{C})',xstep:12}));
      const T=t=>15+5*Math.cos(2*Math.PI*(t-15)/24);
      a.curve(T,{color:C.in,dash:'9 6',n:900});
      a.stem(D(T,0,48),{color:C.mid,r:2.4});
      return a.svg(); }, 'Temperatura do ar lida a cada hora: um ciclo diário dá $N=24$.',
      [['in','$T(t)$',true],['mid','$T[n]$']]]
  ],
  notes:[
    {t:'note', kind:'def', head:'N números', html:'Um período de $N$ amostras fixa uma sequência periódica, e $N$ coeficientes a descrevem.'},
    {t:'note', kind:'warn', head:'Um número inteiro de amostras', html:'Uma sequência só se repete após um número inteiro de amostras. Um ciclo diário lido a cada hora tem $N=24$.'}
  ]}),

labScene({ id:'m4-lab-r', lab:'R', nav:'Série de tempo discreto', title:'Uma Sequência Periódica e Seus N Coeficientes', src:'pp. 32–35',
  objective:'Mudar o período e a largura do pulso de uma onda quadrada discreta e reconstruí-la exatamente a partir de seus coeficientes.',
  keywords:'laboratório série de fourier tempo discreto onda quadrada coeficientes periódicos reconstrução exata' }),

codeScene({ id:'m4-code-dtfs', nav:'Série de tempo discreto', title:'Série de Tempo Discreto em Código', src:'pp. 32–35', eyebrow:'Série de tempo discreto em código',
  objective:'Calcular os coeficientes da série de Fourier de tempo discreto em MATLAB e em Python, e prever cada resultado antes de executar o programa.',
  keywords:'código matlab python série de fourier tempo discreto coeficientes onda quadrada periódica dente de serra executar' }),


/* ======================================================= 4.5 properties of the series */

{ id:'m4-props-1', module:'M4', nav:'Propriedades · linearidade, deslocamento', title:'Linearidade e Deslocamento no Tempo', src:'p. 35',
  objective:'Enunciar e demonstrar a linearidade e a propriedade de deslocamento no tempo da série de Fourier.',
  keywords:'propriedade de linearidade deslocamento no tempo demonstração mudança de variável fator de fase', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Propriedades', src:'p. 35'},
  {t:'title', text:'Linearidade e Deslocamento no Tempo'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$x(t)$','$x(t-t_0)$']},
      svg:v=>{
      const k=v?v.frame:0;
      const a=AX({yticksLeft:true,xr:[-2.2,2.2],yr:[-0.35,1.6],xlabel:'t',ylabel:'\\text{amplitude}',ytarget:2});
      fade(a,1-0.6*k,()=>a.curve(t=>rectWave(t,2,0.5),{color:C.in,n:3000,dash:k>0?'6 5':null}));
      if(k>0) fade(a,k,()=>a.curve(t=>rectWave(t-0.4,2,0.5),{color:C.out,n:3000}));
      if(k>0.5) fade(a,2*k-1,()=>a.span(0,0.4,1.3,'t_0',{color:C.coral,fs:15,tex:true}));
      return a.svg(); },
      caption:'Uma onda retangular com $T_0=2$, e a mesma onda atrasada de $t_0=0.4$.'}
  ], right:[
    {t:'eq', tex:'A\\,x_1(t)+B\\,x_2(t)\\;\\longleftrightarrow\\;A\\,a_k+B\\,b_k', label:'Linearidade',
      note:'$x\\leftrightarrow a_k$ associa um sinal periódico a seus coeficientes. A mesma regra vale para sequências.'},
    {t:'reveal', at:1, items:[
      {t:'eq', key:true, tex:'x(t-t_0)\\;\\longleftrightarrow\\;a_k\\,e^{-jk\\omega_0t_0},\\qquad x[n-n_0]\\;\\longleftrightarrow\\;a_k\\,e^{-jk\\omega_0n_0}', label:'Deslocamento no tempo'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', tex:'\\frac{1}{T_0}\\int_{T_0}x(t-t_0)e^{-jk\\omega_0t}\\,\\d t=\\frac{1}{T_0}\\int_{T_0}x(\\tau)e^{-jk\\omega_0(\\tau+t_0)}\\,\\d\\tau=e^{-jk\\omega_0t_0}\\,a_k', label:'Demonstração',
        note:'Substitua $\\tau=t-t_0$. O fator $e^{-jk\\omega_0t_0}$ não depende de $\\tau$ e sai da integral.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x(t)$ tem período $T_0$ e é atrasado de $t_0=T_0/2$.<div class="nsep"></div>Em que se transforma $a_1$?',
        ask:{key:'m4-props-1', choices:['$-a_1$','$a_1$','$ja_1$'], answer:0,
          why:'$e^{-j\\omega_0T_0/2}=e^{-j\\pi}=-1$.'}}]}
  ]}
]},

{ id:'m4-props-1b', module:'M4', nav:'Propriedades · o que um deslocamento muda', title:'O que um Deslocamento Muda', src:'p. 35',
  objective:'Ver que um atraso mantém todas as magnitudes e muda cada fase em proporção ao índice da harmônica.',
  keywords:'deslocamento no tempo magnitude inalterada mudança de fase linear em k atraso gráfico de fase', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Propriedades', src:'p. 35'},
  {t:'title', text:'O que um Deslocamento Muda'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$|a_k|=|b_k|$','$\\angle b_k-\\angle a_k$']},
      svg:v=>{
      const f=v?Math.round(v.frame):0;
      if(!f){ const a=AX({yticksLeft:true,xr:[-8.5,8.5],yr:[-0.06,0.62],xlabel:'k',ylabel:'|a_k|',xtarget:9,ytarget:4});
        a.stem(D(k=>Math.abs(aq(k)),-8,8),{color:C.in,r:3.2,showZero:true});
        return a.svg(); }
      const a=AX({yticksLeft:true,xr:[-8.5,8.5],yr:[-3.6,3.6],xlabel:'k',ylabel:'\\angle b_k-\\angle a_k\\;(\\text{rad})',xtarget:9,
        yticksOverride:[-Math.PI,0,Math.PI],ytickfmt:P.piTick});
      a.stem(D(k=>{ let p=-0.4*Math.PI*k; while(p>Math.PI+1e-9)p-=2*Math.PI; while(p<-Math.PI-1e-9)p+=2*Math.PI; return Math.abs(aq(k))<1e-12?0:p; },-8,8),{color:C.mid,r:3.2,showZero:true});
      return a.svg(); },
      caption:'A onda do slide anterior, $T_0=2$ e $t_0=0.4$. Avance para a mudança de fase, desenhada em $[-\\pi,\\pi]$. Onde $a_k=0$, não há fase a mudar.'}
  ], right:[
    {t:'note', kind:'ok', head:'As magnitudes ficam', html:'$|e^{-jk\\omega_0t_0}|=1$, então $|b_k|=|a_k|$ para todo $k$. Só a fase muda, de $-k\\omega_0t_0$: em proporção a $k$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'warn', head:'O gráfico de magnitude esconde o deslocamento', html:'Um sinal e sua cópia atrasada têm o mesmo gráfico de magnitude. Tudo o que os distingue está na fase.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$T_0=2$ e $t_0=0.4$.<div class="nsep"></div>Quanto vale $\\angle b_1-\\angle a_1$?',
        ask:{key:'m4-props-1b', choices:['$-0.4\\pi$','$0.4\\pi$','$0$'], answer:0,
          why:'$\\omega_0=\\pi$, então $-k\\omega_0t_0=-1\\cdot\\pi\\cdot0.4=-0.4\\pi$.'}}]}
  ]}
]},

{ id:'m4-props-2', module:'M4', nav:'Propriedades · reflexão, conjugação', title:'Reflexão no Tempo e Conjugação', src:'p. 36',
  objective:'Enunciar a reflexão no tempo e a conjugação, e ler a simetria de sinais reais, pares e ímpares.',
  keywords:'reflexão no tempo conjugação real par ímpar puramente imaginário simetria coeficientes', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Propriedades', src:'p. 36'},
  {t:'title', text:'Reflexão no Tempo e Conjugação'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$\\text{sinal real e par }x:\\ a_k$','$\\text{sinal real e ímpar }x:\\ \\operatorname{Im}\\{a_k\\}$']},
      svg:v=>{
      const f=v?Math.round(v.frame):0;
      if(!f){ const a=AX({yticksLeft:true,xr:[-8.5,8.5],yr:[-0.25,0.62],xlabel:'k',ylabel:'a_k',xtarget:9,ytarget:4});
        a.stem(D(aq,-8,8),{color:C.in,r:3.2,showZero:true});
        return a.svg(); }
      const a=AX({yticksLeft:true,xr:[-8.5,8.5],yr:[-0.2,0.2],xlabel:'k',ylabel:'\\operatorname{Im}\\{a_k\\}',xtarget:9,ytarget:4});
      a.stem(D(k=>k===0?0:Math.pow(-1,k)/(2*Math.PI*k),-8,8),{color:C.err,r:3.2,showZero:true});
      return a.svg(); },
      caption:'A onda retangular com $T_0=4T_1$ tem coeficientes reais e pares. Avance para o dente de serra com $T_0=1$: puramente imaginários e ímpares.'}
  ], right:[
    {t:'eq', tex:'x(-t)\\;\\longleftrightarrow\\;a_{-k},\\qquad x^{*}(t)\\;\\longleftrightarrow\\;a_{-k}^{*}', label:'Reflexão e conjugação',
      note:'As mesmas duas regras valem para $x[-n]$ e $x^{*}[n]$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'ok', head:'Três casos', html:'<b>Real:</b> $a_{-k}=a_k^{*}$.<br><b>Real e par:</b> os $a_k$ são reais e pares.<br><b>Real e ímpar:</b> os $a_k$ são puramente imaginários e ímpares.'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', tex:'a_{-k}=a_k^{*}\\ \\text{e}\\ a_{-k}=-a_k\\;\\Rightarrow\\;a_k^{*}=-a_k\\;\\Rightarrow\\;\\operatorname{Re}\\{a_k\\}=0', label:'Demonstração do caso ímpar'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x(t)$ é real e par.<div class="nsep"></div>Ele pode ter $a_2=0.1+0.2j$?',
        ask:{key:'m4-props-2', choices:['Não','Sim','Só se $a_{-2}=a_2$'], answer:0,
          why:'Um sinal real e par tem coeficientes reais. $0.1+0.2j$ não é real.'}}]}
  ]}
]},

{ id:'m4-props-evenodd', module:'M4', nav:'Propriedades · partes par e ímpar', title:'Partes Par e Ímpar de um Sinal Real', src:'p. 36',
  objective:'Associar as partes par e ímpar de um sinal real às partes real e imaginária de seus coeficientes.',
  keywords:'parte par parte ímpar parte real parte imaginária coeficientes sinal real decomposição Ev Od', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Propriedades', src:'p. 36'},
  {t:'title', text:'Partes Par e Ímpar de um Sinal Real'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$x(t)$','$\\Ev\\{x(t)\\}\\leftrightarrow\\operatorname{Re}\\{a_k\\}$','$\\Od\\{x(t)\\}\\leftrightarrow j\\operatorname{Im}\\{a_k\\}$']},
      svg:v=>{
      const f=v?Math.round(v.frame):0;
      if(!f){ const a=AX({yticksLeft:true,xr:[-2.2,2.2],yr:[-0.35,1.4],xlabel:'t',ylabel:'x(t)',ytarget:2});
        a.curve(t=>rectWave(t-0.4,2,0.5),{color:C.in,n:3000});
        return a.svg(); }
      if(f===1){ const a=AX({yticksLeft:true,xr:[-8.5,8.5],yr:[-0.35,0.62],xlabel:'k',ylabel:'\\operatorname{Re}\\{a_k\\}',xtarget:9,ytarget:4});
        a.stem(D(k=>aq(k)*Math.cos(0.4*Math.PI*k),-8,8),{color:C.mid,r:3.2,showZero:true});
        return a.svg(); }
      const a=AX({yticksLeft:true,xr:[-8.5,8.5],yr:[-0.35,0.35],xlabel:'k',ylabel:'\\operatorname{Im}\\{a_k\\}',xtarget:9,ytarget:4});
      a.stem(D(k=>-aq(k)*Math.sin(0.4*Math.PI*k),-8,8),{color:C.err,r:3.2,showZero:true});
      return a.svg(); },
      caption:'A onda retangular atrasada de $0.4$: real, mas nem par nem ímpar. Suas partes reais são pares em $k$, e as imaginárias, ímpares.'}
  ], right:[
    {t:'eq', key:true, tex:'\\Ev\\{x\\}\\;\\longleftrightarrow\\;\\operatorname{Re}\\{a_k\\},\\qquad \\Od\\{x\\}\\;\\longleftrightarrow\\;j\\operatorname{Im}\\{a_k\\}', label:'Para $x$ real'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\Ev\\{x\\}=\\tfrac12\\bigl[x(t)+x(-t)\\bigr]\\;\\longleftrightarrow\\;\\tfrac12\\bigl(a_k+a_{-k}\\bigr)=\\tfrac12\\bigl(a_k+a_k^{*}\\bigr)=\\operatorname{Re}\\{a_k\\}', label:'Demonstração',
        note:'A linearidade e a reflexão no tempo dão o passo do meio; $a_{-k}=a_k^{*}$ porque $x$ é real. A parte ímpar dá $\\tfrac12(a_k-a_k^{*})=j\\operatorname{Im}\\{a_k\\}$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'ok', head:'Metade do trabalho', html:'Para um sinal real, os coeficientes em $k$ negativo não trazem nada novo. Calcule $k\\ge0$ e tome o conjugado.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x(t)$ é real e $a_1=0.3-0.4j$.<div class="nsep"></div>Qual é o coeficiente de $\\Od\\{x(t)\\}$ em $k=1$?',
        ask:{key:'m4-props-evenodd', choices:['$-0.4j$','$0.3$','$-0.4$'], answer:0,
          why:'A parte ímpar fica com $j\\operatorname{Im}\\{a_1\\}=j(-0.4)=-0.4j$.'}}]}
  ]}
]},

{ id:'m4-props-freq', module:'M4', nav:'Propriedades · deslocamento na frequência, escala', title:'Deslocamento na Frequência e Mudança de Escala no Tempo', src:'p. 36',
  objective:'Enunciar a propriedade de deslocamento na frequência e o que a mudança de escala em tempo contínuo muda e não muda.',
  keywords:'deslocamento na frequência multiplicar por harmônica deslocamento do índice mudança de escala no tempo período muda coeficientes inalterados', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Propriedades', src:'p. 36'},
  {t:'title', text:'Deslocamento na Frequência e Mudança de Escala no Tempo'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$x(t)$, $T_0=2$','$x(2t)$, $T_0=1$']},
      svg:v=>{
      const k=v?v.frame:0;
      const a=AX({yticksLeft:true,xr:[-2.2,2.2],yr:[-0.35,1.4],xlabel:'t',ylabel:'\\text{amplitude}',ytarget:2});
      fade(a,1-k,()=>a.curve(t=>rectWave(t,2,0.5),{color:C.in,n:3000}));
      if(k>0) fade(a,k,()=>a.curve(t=>rectWave(2*t,2,0.5),{color:C.out,n:3000}));
      return a.svg(); },
      caption:'A mudança de escala por $\\alpha=2$ divide o período por dois e dobra $\\omega_0$.'}
  ], right:[
    {t:'eq', key:true, tex:'e^{jM\\omega_0t}x(t)\\;\\longleftrightarrow\\;a_{k-M}', label:'Deslocamento na frequência',
      note:'$M$ é inteiro, então o produto mantém o período $T_0$. Toda a sequência de coeficientes se desloca $M$ posições.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'e^{jM\\omega_0t}\\sum_{\\ell}a_\\ell e^{j\\ell\\omega_0t}=\\sum_{\\ell}a_\\ell e^{j(\\ell+M)\\omega_0t}=\\sum_{k}a_{k-M}e^{jk\\omega_0t}', label:'Demonstração',
        note:'Renomeie $k=\\ell+M$.'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', tex:'x(\\alpha t),\\ \\alpha>0\\;\\longleftrightarrow\\;a_k,\\quad\\text{com }\\omega_0\\to\\alpha\\omega_0', label:'Mudança de escala no tempo',
        note:'Cada $a_k$ mantém seu valor e passa para a frequência $k\\alpha\\omega_0$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x(t)$ tem $a_3=0.3$.<div class="nsep"></div>Qual é o coeficiente de $x(2t)$ em $k=3$?',
        ask:{key:'m4-props-freq', choices:['$0.3$','$0.6$','$0.15$'], answer:0,
          why:'A mudança de escala altera a frequência de cada harmônica, não o seu coeficiente.'}}]}
  ]}
]},

{ id:'m4-props-scale', module:'M4', nav:'Propriedades · expansão em tempo discreto', title:'Expandindo uma Sequência', src:'p. 36',
  objective:'Demonstrar que inserir zeros numa sequência periódica divide seus coeficientes por m.',
  keywords:'mudança de escala tempo discreto expansão inserção de zeros x_(m) período mN coeficientes divididos por m demonstração', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Propriedades', src:'p. 36'},
  {t:'title', text:'Expandindo uma Sequência'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$x[n]$, $N=4$','$x_{(3)}[n]$, $N=12$']},
      svg:v=>{
      const f=v?Math.round(v.frame):0, seq=[1,0.5,0,0.5];
      const a=AX({xr:[-1,25],yr:[-0.15,1.3],xlabel:'n',ylabel:f?'x_{(3)}[n]':'x[n]',xtarget:9,ytarget:2});
      if(!f) a.stem(D(n=>seq[((n%4)+4)%4],0,24),{color:C.in,r:3.2,showZero:true});
      else a.stem(D(n=>n%3===0?seq[(n/3)%4]:0,0,24),{color:C.out,r:3.2,showZero:true});
      return a.svg(); },
      caption:'Todas as amostras são mantidas, e dois zeros seguem cada uma. O período cresce de $4$ para $12$.'}
  ], right:[
    {t:'eq', key:true, tex:'x_{(m)}[n]=\\begin{cases}x[n/m],&n\\text{ múltiplo de }m\\\\[2pt]0,&\\text{caso contrário}\\end{cases}\\;\\longleftrightarrow\\;\\frac{1}{m}\\,a_k', label:'Mudança de escala no tempo, tempo discreto',
      note:'$m$ é um inteiro positivo. A nova sequência tem período $mN$.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'b_k=\\frac{1}{mN}\\sum_{n=\\langle mN\\rangle}x_{(m)}[n]\\,e^{-jk\\frac{2\\pi}{mN}n}\\;\\overset{n=mr}{=}\\;\\frac{1}{mN}\\sum_{r=\\langle N\\rangle}x[r]\\,e^{-jk\\frac{2\\pi}{N}r}=\\frac{a_k}{m}', label:'Demonstração',
        note:'Só $n=mr$ contribui, e há $N$ dessas amostras num período de $mN$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'warn', head:'Diferente do tempo contínuo', html:'$x(\\alpha t)$ mantém seus coeficientes. $x_{(m)}[n]$ os divide por $m$, porque as mesmas amostras entram numa média sobre $m$ vezes mais pontos.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x[n]=1,0$ repetido, então $N=2$, é expandido com $m=3$.<div class="nsep"></div>Quanto vale $a_0$ do resultado?',
        ask:{key:'m4-props-scale', choices:['$\\tfrac16$','$\\tfrac12$','$\\tfrac13$'], answer:0,
          why:'$a_0=\\tfrac12$ antes, e $\\tfrac12\\cdot\\tfrac13=\\tfrac16$. Verificação: um $1$ em seis amostras.'}}]}
  ]}
]},

{ id:'m4-props-conv', module:'M4', nav:'Propriedades · convolução periódica', title:'Convolução Periódica', src:'p. 36',
  objective:'Enunciar a convolução periódica e o fator T₀ ou N à frente do produto dos coeficientes.',
  keywords:'convolução periódica integral sobre um período T a_k b_k N a_k b_k fator onda triangular verificação da média', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Propriedades', src:'p. 36'},
  {t:'title', text:'Convolução Periódica'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$x(t)$','$y(t)=\\int_{T_0}x(\\tau)x(t-\\tau)\\,\\d\\tau$']},
      svg:v=>{
      const k=v?v.frame:0;
      const a=AX({yticksLeft:true,xr:[-2.2,2.2],yr:[-0.3,1.4],xlabel:'t',ylabel:'\\text{amplitude}',ytarget:2});
      fade(a,1-0.6*k,()=>a.curve(t=>rectWave(t,2,0.5),{color:C.in,n:3000,dash:k>0?'6 5':null}));
      if(k>0) fade(a,k,()=>a.curve(t=>{ const u=t-2*Math.round(t/2); return 1-Math.abs(u); },{color:C.out,n:3000}));
      return a.svg(); },
      caption:'A onda retangular com $T_0=2$ e $T_1=0.5$, convoluída consigo mesma sobre um período: uma onda triangular com pico $1$.'}
  ], right:[
    {t:'eq', key:true, tex:'\\int_{T_0}x(\\tau)\\,y(t-\\tau)\\,\\d\\tau\\;\\longleftrightarrow\\;T_0\\,a_k\\,b_k', label:'Tempo contínuo',
      note:'Uma integral sobre todo o tempo não convergiria. Um período basta, e o resultado tem período $T_0$.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\sum_{r=\\langle N\\rangle}x[r]\\,y[n-r]\\;\\longleftrightarrow\\;N\\,a_k\\,b_k', label:'Tempo discreto'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'err', head:'Mantenha o fator', html:'O resultado é $T_0a_kb_k$, não $a_kb_k$. Sem $T_0$, a forma fica certa e o tamanho fica errado.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'A onda à esquerda tem $T_0=2$ e $a_0=0.5$.<div class="nsep"></div>Qual é a média de $y(t)$?',
        ask:{key:'m4-props-conv', choices:['$0.5$','$0.25$','$1$'], answer:0,
          why:'A média é o coeficiente em $k=0$: $T_0a_0^{2}=2\\cdot0.25=0.5$. O triângulo da figura tem área $1$ num período de $2$.'}}]}
  ]}
]},

{ id:'m4-props-mult', module:'M4', nav:'Propriedades · multiplicação', title:'Multiplicando Dois Sinais', src:'pp. 36–37',
  objective:'Enunciar a propriedade da multiplicação e a soma sobre um período em tempo discreto.',
  keywords:'propriedade da multiplicação convolução dos coeficientes convolução periódica intervalo da soma cosseno ao quadrado', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Propriedades', src:'pp. 36–37'},
  {t:'title', text:'Multiplicando Dois Sinais'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$a_\\ell$ de $\\cos(\\omega_0t)$','$\\text{coeficientes de }\\cos^{2}(\\omega_0t)$']},
      svg:v=>{
      const k=v?v.frame:0, lo=Math.floor(k), w=k-lo;
      const c1=q=>Math.abs(q)===1?0.5:0, c2=q=>q===0?0.5:(Math.abs(q)===2?0.25:0);
      const a=AX({yticksLeft:true,xr:[-4.5,4.5],yr:[-0.06,0.66],xlabel:'k',ylabel:'\\text{coeficiente}',xtarget:9,ytarget:4});
      fade(a,1-w,()=>a.stem(D(lo?c2:c1,-4,4),{color:lo?C.out:C.in,r:3.4,showZero:true}));
      if(w>0&&!lo) fade(a,w,()=>a.stem(D(c2,-4,4),{color:C.out,r:3.4,showZero:true}));
      return a.svg(); },
      caption:'$\\cos(\\omega_0t)$ tem $a_{\\pm1}=\\tfrac12$. Avance para o produto: o par convoluído consigo mesmo.'}
  ], right:[
    {t:'eq', key:true, tex:'x(t)\\,y(t)\\;\\longleftrightarrow\\;\\sum_{\\ell=-\\infty}^{\\infty}a_\\ell\\,b_{k-\\ell}', label:'Tempo contínuo',
      note:'Os índices $\\ell$ e $k-\\ell$ somam $k$: uma convolução das duas sequências de coeficientes.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'x[n]\\,y[n]\\;\\longleftrightarrow\\;\\sum_{\\ell=\\langle N\\rangle}a_\\ell\\,b_{k-\\ell}', label:'Tempo discreto'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'err', head:'Um período de $\\ell$', html:'Os coeficientes de tempo discreto se repetem a cada $N$. Uma soma sobre todos os $\\ell$ somaria os mesmos $N$ produtos de novo e de novo, e divergiria.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x(t)=\\cos^{2}(\\omega_0t)$.<div class="nsep"></div>Quanto vale $a_0$?',
        ask:{key:'m4-props-mult', choices:['$\\tfrac12$','$1$','$0$'], answer:0,
          why:'$a_0=\\sum_\\ell a_\\ell a_{-\\ell}=\\tfrac12\\cdot\\tfrac12+\\tfrac12\\cdot\\tfrac12=\\tfrac12$. Verificação: $\\cos^{2}=\\tfrac12+\\tfrac12\\cos(2\\omega_0t)$.'}}]}
  ]}
]},

{ id:'m4-props-calc', module:'M4', nav:'Propriedades · diferenciação, integração', title:'Diferenciação e Integração', src:'p. 37',
  objective:'Enunciar as propriedades de diferenciação e de integração e quando a integral é periódica.',
  keywords:'diferenciação jk omega0 integração dividir por jk omega0 a0 nulo condição de média nula rampa deriva', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Propriedades', src:'p. 37'},
  {t:'title', text:'Diferenciação e Integração'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$x(t)$ e $a_0$','$\\int_0^{t}x\\,\\d\\tau$','$\\int_0^{t}(x-a_0)\\,\\d\\tau$']},
      svg:v=>{
      const f=v?Math.round(v.frame):0;
      const tri=t=>{ const u=t-2*Math.round(t/2); return Math.abs(u)<0.5 ? 0.5*u : (u>0 ? 0.25-0.5*(u-0.5) : -0.25-0.5*(u+0.5)); };
      const a=AX({xr:[-0.2,4.2],yr:[-0.5,2.4],xlabel:'t',ylabel:'\\text{amplitude}',ytarget:4});
      if(f===0){ a.curve(t=>rectWave(t,2,0.5),{color:C.in,n:3000});
        a.hline(0.5,{color:C.coral,dash:'4 5'}); a.note(P.labelScale()>1?3:4.1,0.68,'a_0=0.5',{anchor:P.labelScale()>1?'middle':'end',color:C.coral,fs:15,tex:true}); }
      if(f===1) a.curve(t=>tri(t)+0.5*t,{color:C.err,n:3000});
      if(f===2) a.curve(tri,{color:C.out,n:3000});
      return a.svg(); },
      caption:'A onda retangular com $T_0=2$ tem média $0.5$. Sua integral sobe sem parar. Sem a média, a integral é um triângulo periódico.'}
  ], right:[
    {t:'eq', key:true, tex:'\\frac{\\d x(t)}{\\d t}\\;\\longleftrightarrow\\;jk\\omega_0\\,a_k', label:'Diferenciação',
      note:'Derive a equação de síntese termo a termo. O fator cresce com $k$, então as harmônicas altas crescem.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\int_{-\\infty}^{t}x(\\tau)\\,\\d\\tau\\;\\longleftrightarrow\\;\\frac{a_k}{jk\\omega_0},\\qquad\\text{só se }a_0=0', label:'Integração'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'err', head:'Se $a_0\\neq0$', html:'A integral da média é a rampa $a_0t$, que não é periódica. Remova a média, integre o restante e depois some $a_0t$ de volta.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x(t)=\\sin(\\pi t)$.<div class="nsep"></div>Qual é o coeficiente de $\\d x/\\d t$ em $k=1$?',
        ask:{key:'m4-props-calc', choices:['$\\pi/2$','$\\pi/(2j)$','$1/(2j)$'], answer:0,
          why:'$a_1=\\tfrac{1}{2j}$ e $\\omega_0=\\pi$, então $jk\\omega_0a_1=j\\pi\\cdot\\tfrac{1}{2j}=\\tfrac{\\pi}{2}$. Verificação: $\\d x/\\d t=\\pi\\cos(\\pi t)$.'}}]}
  ]}
]},

{ id:'m4-props-dt-calc', module:'M4', nav:'Propriedades · diferença, soma cumulativa', title:'Primeira Diferença e Soma Cumulativa', src:'p. 37',
  objective:'Enunciar as propriedades da primeira diferença e da soma cumulativa, com a mesma condição de média nula.',
  keywords:'primeira diferença soma cumulativa acumulação tempo discreto a0 nulo condição deriva periódico', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Propriedades', src:'p. 37'},
  {t:'title', text:'Primeira Diferença e Soma Cumulativa'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$x[n]=1,1,-1,-1,\\dots$','$x[n]=1,1,1,-1,\\dots$']},
      svg:v=>{
      const f=v?Math.round(v.frame):0, seq=f?[1,1,1,-1]:[1,1,-1,-1];
      const a=AX({xr:[-0.8,16.8],yr:[-0.6,9.5],xlabel:'n',ylabel:'s[n]',xtarget:9,ytarget:4});
      a.stem(D(n=>{ let s=0; for(let r=0;r<=n;r++) s+=seq[r%4]; return s; },0,16),{color:f?C.err:C.out,r:3.2,showZero:true});
      return a.svg(); },
      caption:'A soma cumulativa $s[n]=\\sum_{r=0}^{n}x[r]$. Com média nula, ela se repete a cada $4$. Com média $\\tfrac12$, ela sobe $Na_0=2$ a cada período.'}
  ], right:[
    {t:'eq', key:true, tex:'x[n]-x[n-1]\\;\\longleftrightarrow\\;\\bigl(1-e^{-jk(2\\pi/N)}\\bigr)\\,a_k', label:'Primeira diferença',
      note:'Linearidade e deslocamento no tempo de uma amostra.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\sum_{r=-\\infty}^{n}x[r]\\;\\longleftrightarrow\\;\\frac{a_k}{1-e^{-jk(2\\pi/N)}},\\qquad\\text{só se }a_0=0', label:'Soma cumulativa'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'err', head:'Mesma condição, mesmo motivo', html:'Se $a_0\\neq0$, cada período soma $Na_0$ ao total, então a soma nunca se repete.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x[n]$ é periódico.<div class="nsep"></div>Qual é o coeficiente de $x[n]-x[n-1]$ em $k=0$?',
        ask:{key:'m4-props-dt-calc', choices:['$0$','$a_0$','$2a_0$'], answer:0,
          why:'Em $k=0$, o fator é $1-e^{0}=0$. A diferença de uma sequência periódica tem média nula.'}}]}
  ]}
]},

{ id:'m4-parseval', module:'M4', nav:'Parseval', title:'Relação de Parseval', src:'p. 37',
  objective:'Enunciar a relação de Parseval nos dois domínios e lê-la como potência por harmônica.',
  keywords:'relação de parseval potência média por harmônica balanço de energia', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Propriedades', src:'p. 37'},
  {t:'title', text:'Relação de Parseval'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=AX({yticksLeft:true,xr:[-12.5,12.5],yr:[-0.02,0.3],xlabel:'k',ylabel:'|a_k|^{2}',xtarget:9,ytarget:4});
      a.stem(D(k=>aq(k)*aq(k),-12,12),{color:C.in,r:3,showZero:true});
      return a.svg(); },
      caption:'Potência por harmônica da onda retangular com $T_0=4T_1$. As hastes somam $0.5$, a potência média da onda.'}
  ], right:[
    {t:'eq', key:true, tex:'\\frac{1}{T_0}\\int_{T_0}|x(t)|^{2}\\,\\d t=\\sum_{k=-\\infty}^{\\infty}|a_k|^{2},\\qquad \\frac{1}{N}\\sum_{n=\\langle N\\rangle}|x[n]|^{2}=\\sum_{k=\\langle N\\rangle}|a_k|^{2}', label:'Relação de Parseval'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'ok', head:'Como ler', html:'O lado esquerdo é a potência média num período, sobre $1\\,\\Omega$. $|a_k|^{2}$ é a potência levada só pela harmônica $k$, e as parcelas somam o total.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x(t)=2\\cos(\\omega_0t)$.<div class="nsep"></div>Qual é a sua potência média?',
        ask:{key:'m4-parseval', choices:['$2$','$4$','$1$'], answer:0,
          why:'$a_{\\pm1}=1$, então $|a_1|^{2}+|a_{-1}|^{2}=2$. Verificação: $\\tfrac{1}{T_0}\\int4\\cos^{2}=2$.'}}]}
  ]}
]},

{ id:'m4-parseval-b', module:'M4', nav:'Parseval · potência retida', title:'Potência Retida pela Soma Parcial', src:'p. 37',
  objective:'Verificar a relação de Parseval em duas ondas e usá-la para medir o erro de truncamento.',
  keywords:'verificação de parseval onda retangular dente de serra potência retida truncamento erro quadrático médio cauda', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Propriedades', src:'p. 37'},
  {t:'title', text:'Potência Retida pela Soma Parcial'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=AX({xr:[-0.8,20.8],yr:[0,0.66],xlabel:'N',ylabel:'\\text{potência retida}',xtarget:6,ytarget:4});
      const kept=N=>{ let s=0.25; for(let k=1;k<=N;k++) s+=2*aq(k)*aq(k); return s; };
      a.hline(0.5,{color:C.coral,dash:'4 5'});
      a.stem(D(kept,0,20),{color:C.out,r:3});
      a.note(20.5,0.56,'\\text{total }0.5',{anchor:'end',color:C.coral,fs:15,tex:true});
      return a.svg(); },
      caption:'Potência nas harmônicas $|k|\\le N$ da onda retangular com $T_0=4T_1$. Ela só chega a $0.5$ no limite.'}
  ], right:[
    {t:'eq', tex:'\\begin{aligned}\\text{retangular, }T_0=4T_1&:\\ 0.25+2\\!\\!\\sum_{k\\ \\text{ímpar}>0}\\frac{1}{\\pi^{2}k^{2}}=0.25+0.25=0.5\\\\ \\text{dente de serra, }T_0=1&:\\ 2\\sum_{k\\ge1}\\frac{1}{4\\pi^{2}k^{2}}=\\frac{1}{2\\pi^{2}}\\cdot\\frac{\\pi^{2}}{6}=\\frac{1}{12}\\end{aligned}', label:'Duas verificações',
      note:'As potências calculadas no tempo são $2T_1/T_0=0.5$ e $\\int_{-1/2}^{1/2}t^{2}\\,\\d t=\\tfrac{1}{12}$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'ok', head:'Erro de truncamento', html:'Manter $|k|\\le N$ descarta $\\sum_{|k|>N}|a_k|^{2}$. Essa cauda é exatamente o erro quadrático médio da soma parcial.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'A onda retangular com $T_0=4T_1$ tem potência $0.5$ e $a_0=0.5$.<div class="nsep"></div>Que fração da potência está no termo constante?',
        ask:{key:'m4-parseval-b', choices:['$\\tfrac12$','$\\tfrac14$','$1$'], answer:0,
          why:'$a_0^{2}=0.25$, e $0.25/0.5=\\tfrac12$.'}}]}
  ]}
]},

realGallery({ id:'m4-real-props', nav:'Propriedades ao nosso redor',
  title:'Propriedades ao Nosso Redor', eyebrow:'Módulo 4 · Propriedades', src:'pp. 35–37',
  objective:'Reconhecer as propriedades da série em sinais do dia a dia.',
  keywords:'exemplos atraso eco fase rádio am deslocamento na frequência rede elétrica parseval carga de capacitor integração média',
  figs:[
    [()=>{ const a=P.Axes(EXO({xr:[0,10],yr:[-2.2,3.4],xlabel:'t\\;(\\text{ms})',ylabel:'\\text{amplitude}',xstep:2}));
      const s=t=>Math.sin(2*Math.PI*0.2*t)+0.5*Math.sin(2*Math.PI*0.6*t);
      a.curve(s,{color:C.in,n:900}); a.curve(t=>s(t-1),{color:C.out,dash:'8 5',n:900});
      return a.svg(); }, 'Um sinal de dois tons e sua cópia $1$ ms depois: os mesmos $|a_k|$, fases novas.',
      [['in','$x(t)$'],['out','$x(t-t_0)$',true]]],
    [()=>{ const a=P.Axes(EXO({dropX:true,xr:[0,2],yr:[-1.8,3],xlabel:'t\\;(\\text{ms})',ylabel:'\\text{amplitude}',xstep:0.5}));
      const m=t=>1+0.5*Math.cos(2*Math.PI*t);
      a.curve(t=>m(t)*Math.cos(2*Math.PI*10*t),{color:C.in,n:1600}); a.curve(m,{color:C.out,dash:'8 5',n:400});
      return a.svg(); }, 'AM: a portadora $\\cos(10\\omega_0t)$ leva cada coeficiente da envoltória para $k\\pm10$.',
      [['in','$x(t)$'],['out','envoltória',true]]],
    [()=>{ const a=P.Axes(EXO({xr:[0,40],yr:[-400,640],xlabel:'t\\;(\\text{ms})',ylabel:'v\\;(\\text{V})',xstep:10,ystep:200}));
      a.curve(t=>230*Math.SQRT2*Math.cos(2*Math.PI*0.05*t),{color:C.in,n:900}); a.hline(230,{color:C.out,dash:'8 5'});
      return a.svg(); }, 'Tensão da rede elétrica: Parseval dá $2|a_1|^{2}=230^{2}$ V², então $230$ V eficazes.',
      [['in','$v(t)$'],['out','$230$ V eficazes',true]]],
    [()=>{ const a=P.Axes(EXO({xr:[0,8],yr:[-0.3,5],xlabel:'t\\;(\\text{ms})',ylabel:'v_C\\;(\\text{V})',xstep:2}));
      const tri=t=>{ const u=t-2*Math.round(t/2); return Math.abs(u)<0.5 ? 0.5*u : (u>0 ? 0.25-0.5*(u-0.5) : -0.25-0.5*(u+0.5)); };
      a.curve(t=>tri(t)+0.5*t,{color:C.in,n:1600});
      return a.svg(); }, 'Uma corrente com média $0.5$ mA carrega um capacitor: a integral da média é uma rampa.']
  ],
  notes:[
    {t:'note', kind:'def', head:'Uma regra por operação', html:'Um atraso vira uma fase, um produto vira um deslocamento dos coeficientes, a potência vira $\\sum|a_k|^{2}$.'},
    {t:'note', kind:'warn', head:'Confira a média primeiro', html:'Antes de integrar ou somar um sinal periódico, olhe $a_0$. Se não for nulo, parte da resposta é uma rampa.'}
  ]}),

labScene({ id:'m4-lab-s', lab:'S', nav:'Propriedades da série', title:'Uma Operação, uma Regra para os Coeficientes', src:'pp. 35–37',
  objective:'Aplicar um deslocamento no tempo, uma reflexão, um deslocamento na frequência ou uma mudança de escala a uma onda periódica e observar seus coeficientes mudarem.',
  keywords:'laboratório propriedades da série de fourier deslocamento no tempo reflexão deslocamento na frequência mudança de escala magnitude fase' }),

codeScene({ id:'m4-code-props', nav:'Propriedades', title:'Propriedades em Código', src:'pp. 35–37', eyebrow:'Propriedades em código',
  objective:'Verificar numericamente as propriedades da série em MATLAB e em Python, e prever cada resultado antes de executar o programa.',
  keywords:'código matlab python propriedades da série de fourier deslocamento no tempo parseval convolução verificação executar' }),


/* ======================================================= 4.6 periodic inputs to LTI systems */

{ id:'m4-lti', module:'M4', nav:'Série num sistema LIT', title:'Entradas Periódicas em Sistemas LIT', src:'pp. 37–38',
  objective:'Deduzir b_k = a_k H(jkω₀): um produto por harmônica.',
  keywords:'resposta em frequência b_k = a_k H(jk omega0) um produto por harmônica entrada periódica sistema LIT', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Entradas periódicas em sistemas LIT', src:'pp. 37–38'},
  {t:'title', text:'Entradas Periódicas em Sistemas LIT'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const items=[], R=[['a_{-1}e^{-j\\omega_0t}','b_{-1}e^{-j\\omega_0t}'],['a_0','a_0H(0)'],['a_1e^{j\\omega_0t}','b_1e^{j\\omega_0t}']];
      R.forEach(([u,w],j)=>{ const y=74+j*116;
        items.push({t:'text',x:10,y:y+6,label:u,anchor:'start',tex:true,fs:16,color:C.in},
          {t:'arrow',x1:142,y1:y,x2:206,y2:y},{t:'box',x:206,y:y-22,w:110,h:44,label:'H(j\\omega)',tex:true},
          {t:'arrow',x1:316,y1:y,x2:372,y2:y},
          {t:'text',x:382,y:y+6,label:w,anchor:'start',tex:true,fs:16,color:C.out}); });
      return P.blocks({w:560,h:380,items}); },
      caption:'Cada harmônica é uma autofunção, então passa sozinha e sai multiplicada por $H$ na sua própria frequência.'}
  ], right:[
    {t:'eq', key:true, result:true, tex:'y(t)=\\sum_{k=-\\infty}^{\\infty}\\underbrace{a_k\\,H(jk\\omega_0)}_{b_k}\\,e^{jk\\omega_0t}', label:'Resultado-chave · Entrada periódica',
      note:'{{sym:bk|$b_k=a_kH(jk\\omega_0)$}}. A saída tem o período da entrada.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'y[n]=\\sum_{k=\\langle N\\rangle}a_k\\,H(e^{jk\\omega_0})\\,e^{jk\\omega_0n}', label:'Tempo discreto'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Produto complexo', html:'As magnitudes se multiplicam e as fases se somam: $|b_k|=|a_k|\\,|H(jk\\omega_0)|$ e $\\angle b_k=\\angle a_k+\\angle H(jk\\omega_0)$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$a_1=1$ e $H(j\\omega_0)=e^{-j\\pi/4}$.<div class="nsep"></div>Quanto vale $b_1$?',
        ask:{key:'m4-lti', choices:['$e^{-j\\pi/4}$','$1$','$e^{j\\pi/4}$'], answer:0,
          why:'$b_1=a_1H(j\\omega_0)=1\\cdot e^{-j\\pi/4}$.'}}]}
  ]}
]},

{ id:'m4-pairing', module:'M4', nav:'Síntese de uma saída real', title:'Síntese de uma Saída Real', src:'p. 38',
  objective:'Recompor uma saída real a partir de pares conjugados, com o fator dois e a fase do índice positivo.',
  keywords:'par conjugado recomposição fator dois convenção de fase saída real índice positivo', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Entradas periódicas em sistemas LIT', src:'p. 38'},
  {t:'title', text:'Síntese de uma Saída Real'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=AX({xr:[0,4],yr:[-1.6,2.3],xlabel:'t',ylabel:'\\text{amplitude}',xtarget:8});
      a.curve(t=>0.6*Math.cos(Math.PI*t+0.5),{color:C.err,dash:'8 5',n:1600});
      a.curve(t=>1.2*Math.cos(Math.PI*t+0.5),{color:C.out,n:1600});
      return a.svg(); },
      caption:'$b_1=0.6e^{j0.5}$ com $\\omega_0=\\pi$. O par $k=\\pm1$ soma um cosseno de amplitude $1.2$. Um termo sozinho dá a metade.'},
    {t:'legend', items:[['out','$2|b_1|\\cos(\\pi t+0.5)$'],['err','$|b_1|\\cos(\\pi t+0.5)$',true]]}
  ], right:[
    {t:'eq', key:true, tex:'b_ke^{jk\\omega_0t}+b_{-k}e^{-jk\\omega_0t}=2|b_k|\\cos\\bigl(k\\omega_0t+\\angle b_k\\bigr)', label:'Recomposição por pares conjugados',
      note:'Para $x$ real e $h$ real, $b_{-k}=b_k^{*}$.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'y(t)=b_0+\\sum_{k=1}^{\\infty}2|b_k|\\cos\\bigl(k\\omega_0t+\\angle b_k\\bigr)', label:'Forma real da saída',
        note:'$b_0$ não tem par e fica sozinho, sem o fator dois.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'err', head:'Dois deslizes', html:'Usar $|b_k|$ divide toda amplitude por dois. Usar $\\angle b_{-k}$ inverte toda fase. Tome $2|b_k|$ e $\\angle b_k$ com $k>0$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$b_1=0.2e^{j0.5}$ e $b_{-1}=0.2e^{-j0.5}$.<div class="nsep"></div>Qual é a amplitude do cosseno em $\\omega_0$ em $y(t)$?',
        ask:{key:'m4-pairing', choices:['$0.4$','$0.2$','$0.1$'], answer:0,
          why:'$2|b_1|=2\\cdot0.2=0.4$, com fase $+0.5$.'}}]}
  ]}
]},

{ id:'m4-lpf', module:'M4', nav:'Exemplo resolvido · passa-baixas', title:'Filtragem Passa-Baixas de Primeira Ordem', src:'pp. 38–39',
  objective:'Montar o exemplo passa-baixas: resposta em frequência, período e coeficientes da entrada.',
  keywords:'filtragem passa-baixas exemplo e^{-t}u(t) H = 1/(1+j omega) período coeficientes harmônicas', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Exemplo resolvido', src:'pp. 38–39'},
  {t:'title', text:'Filtragem Passa-Baixas de Primeira Ordem'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=AX({xr:[0,12],yr:[0,1.25],xlabel:'\\omega\\;(\\text{rad/s})',ylabel:'|H(j\\omega)|',xtarget:7,ytarget:3,
        xticksOverride:[Math.PI,2*Math.PI,3*Math.PI],xtickfmt:P.piTick});
      const Hm=w=>1/Math.sqrt(1+w*w);
      a.curve(Hm,{color:C.h,n:900});
      [0,1,2,3].forEach(k=>a.point(k*Math.PI,Hm(k*Math.PI),{color:C.coral,r:5}));
      return a.svg(); },
      caption:'$|H(j\\omega)|$ com as quatro harmônicas da entrada marcadas em $k\\omega_0$, $\\omega_0=\\pi$.'}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$x(t)=1+\\cos(\\pi t)+\\sin(2\\pi t)+\\cos\\!\\left(3\\pi t+\\tfrac{\\pi}{3}\\right)$ na entrada de $h(t)=e^{-t}u(t)$. Determine $y(t)$.<div class="nsep"></div>Qual é a média de $y(t)$?',
      ask:{key:'m4-lpf', choices:['$1$','$0$','$\\tfrac12$'], answer:0}},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Método', html:'<ol class="steps"><li>Determine $H(j\\omega)$, $\\omega_0$ e os $a_k$.</li><li>Forme $b_k=a_kH(jk\\omega_0)$.</li><li>Recomponha em pares conjugados.</li></ol>'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', tex:'H(j\\omega)=\\int_0^{\\infty}e^{-t}e^{-j\\omega t}\\,\\d t=\\frac{1}{1+j\\omega}', label:'Resposta em frequência',
        note:'$|H|$ cai de $1$ em $\\omega=0$ em direção a $0$: um sistema passa-baixas. $H(0)=1$, então a média $a_0=1$ passa inalterada.'}]},
    {t:'reveal', at:3, items:[
      {t:'eq', tex:'T_0=2,\\ \\omega_0=\\pi:\\quad a_0=1,\\ \\ a_{\\pm1}=\\tfrac12,\\ \\ a_{\\pm2}=\\pm\\tfrac{1}{2j},\\ \\ a_{\\pm3}=\\tfrac12e^{\\pm j\\pi/3}', label:'Coeficientes da entrada',
        note:'Os períodos das componentes são $2$, $1$ e $\\tfrac23$ s, e os três dividem $T_0=2$.'}]}
  ]}
]},

{ id:'m4-lpf-b', module:'M4', nav:'Passa-baixas · a saída', title:'Saída do Passa-Baixas', src:'pp. 38–39',
  objective:'Formar os coeficientes da saída e montar a saída real do passa-baixas.',
  keywords:'saída passa-baixas coeficientes b_k amplitudes 0.303 0.157 0.106 fases pares esboço', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Exemplo resolvido', src:'pp. 38–39'},
  {t:'title', text:'Saída do Passa-Baixas'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, sketch:{label:'Esboce $y(t)$ nos eixos e depois confira.'}, svg:()=>{
      const a=AX({dropX:true,xr:[0,4],yr:[-1.5,4.2],xlabel:'t',ylabel:'\\text{amplitude}',xtarget:8});
      skArea(a);
      a.curve(t=>1+Math.cos(Math.PI*t)+Math.sin(2*Math.PI*t)+Math.cos(3*Math.PI*t+Math.PI/3),{color:C.ink,opacity:.35,dash:'6 5',n:1600});
      a.note(0.08,3.75,'x(t)',{anchor:'start',color:C.ink,fs:15,tex:true,dy:(P.labelScale()-1)*16});
      a.raw('<g class="sk-key">');
      a.curve(t=>1+0.303316*Math.cos(Math.PI*t-1.262627)+0.157177*Math.cos(2*Math.PI*t-2.983761)+0.105510*Math.cos(3*Math.PI*t-0.417840),{color:C.out,n:1600});
      a.note(3.92,3.75,'y(t)',{anchor:'end',color:C.out,fs:15,tex:true,dy:(P.labelScale()-1)*16});
      a.raw('</g>');
      return a.svg(); },
      caption:'A curva tracejada é $x(t)$. Esboce a saída: a média fica em $1$ e as oscilações rápidas diminuem.'}
  ], right:[
    {t:'eq', tex:'b_0=1,\\quad b_1=0.1517e^{-j1.263},\\quad b_2=0.0786e^{-j2.984},\\quad b_3=0.0528e^{-j0.418}', label:'Um produto por harmônica',
      note:'$b_1=\\tfrac12\\cdot\\tfrac{1}{1+j\\pi}$, $b_2=\\tfrac{1}{2j}\\cdot\\tfrac{1}{1+j2\\pi}$, $b_3=\\tfrac12e^{j\\pi/3}\\cdot\\tfrac{1}{1+j3\\pi}$.'},
    {t:'reveal', at:1, items:[
      {t:'eq', key:true, tex:'y(t)=1+0.303\\cos(\\pi t-1.263)+0.157\\cos(2\\pi t-2.984)+0.106\\cos(3\\pi t-0.418)', label:'Solução'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Verificação', html:'Cada amplitude é $2|b_k|$: $2\\cdot0.1517=0.303$. A média é $b_0=1$, já que $H(0)=1$. A terceira harmônica cai de $1$ para cerca de um décimo.'}]}
  ]}
]},

{ id:'m4-hpf', module:'M4', nav:'Exemplo resolvido · passa-altas', title:'Filtragem Passa-Altas de Primeira Ordem', src:'pp. 39–40',
  objective:'Repetir o cálculo com uma resposta passa-altas e ver a média ser removida.',
  keywords:'filtragem passa-altas j omega/(1+j omega) componente cc removida média nula coeficientes', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Exemplo resolvido', src:'pp. 39–40'},
  {t:'title', text:'Filtragem Passa-Altas de Primeira Ordem'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=AX({xr:[0,12],yr:[0,1.25],xlabel:'\\omega\\;(\\text{rad/s})',ylabel:'|H(j\\omega)|',xtarget:7,ytarget:3,
        xticksOverride:[Math.PI,2*Math.PI,3*Math.PI],xtickfmt:P.piTick});
      const Hm=w=>w/Math.sqrt(1+w*w);
      a.curve(Hm,{color:C.h,n:900});
      [0,1,2,3].forEach(k=>a.point(k*Math.PI,Hm(k*Math.PI),{color:C.coral,r:5}));
      return a.svg(); },
      caption:'$|H(j\\omega)|$ do sistema passa-altas, com as mesmas quatro harmônicas marcadas.'}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'O mesmo $x(t)$, agora na entrada de $H(j\\omega)=\\dfrac{j\\omega}{1+j\\omega}$. Determine $y(t)$.<div class="nsep"></div>Qual é a média de $y(t)$?',
      ask:{key:'m4-hpf', choices:['$0$','$1$','$\\tfrac12$'], answer:0}},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'|H(j\\omega)|=\\frac{|\\omega|}{\\sqrt{1+\\omega^{2}}},\\qquad \\angle H(j\\omega)=\\frac{\\pi}{2}\\operatorname{sgn}(\\omega)-\\arctan\\omega', label:'Resposta em frequência'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'ok', head:'A média é removida', html:'$H(0)=0$, então $b_0=a_0H(0)=0$ para qualquer entrada. Remover a média é o que um sistema passa-altas faz.'}]},
    {t:'reveal', at:3, items:[
      {t:'eq', tex:'b_0=0,\\quad b_1=0.4764e^{j0.308},\\quad b_2=0.4938e^{-j1.413},\\quad b_3=0.4972e^{j1.153}', label:'Um produto por harmônica',
        note:'Mesmo método de antes: $b_k=a_kH(jk\\pi)$.'}]}
  ]}
]},

{ id:'m4-hpf-b', module:'M4', nav:'Passa-altas · a saída', title:'Saída do Passa-Altas', src:'pp. 39–40',
  objective:'Montar a saída real do passa-altas e evitar os dois deslizes na formação dos pares.',
  keywords:'saída passa-altas amplitudes 0.953 0.988 0.994 fases índice positivo esboço', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Exemplo resolvido', src:'pp. 39–40'},
  {t:'title', text:'Saída do Passa-Altas'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, sketch:{label:'Esboce $y(t)$ nos eixos e depois confira.'}, svg:()=>{
      const a=AX({dropX:true,xr:[0,4],yr:[-2.8,4.2],xlabel:'t',ylabel:'\\text{amplitude}',xtarget:8});
      skArea(a);
      a.curve(t=>1+Math.cos(Math.PI*t)+Math.sin(2*Math.PI*t)+Math.cos(3*Math.PI*t+Math.PI/3),{color:C.ink,opacity:.35,dash:'6 5',n:1600});
      a.note(0.08,3.75,'x(t)',{anchor:'start',color:C.ink,fs:15,tex:true,dy:(P.labelScale()-1)*16});
      a.raw('<g class="sk-key">');
      a.curve(t=>0.952891*Math.cos(Math.PI*t+0.308169)+0.987573*Math.cos(2*Math.PI*t-1.412965)+0.994418*Math.cos(3*Math.PI*t+1.152956),{color:C.out,n:1600});
      a.note(3.92,3.75,'y(t)',{anchor:'end',color:C.out,fs:15,tex:true,dy:(P.labelScale()-1)*16});
      a.raw('</g>');
      return a.svg(); },
      caption:'A curva tracejada é $x(t)$. Esboce a saída: as harmônicas passam quase inalteradas e a média cai para $0$.'}
  ], right:[
    {t:'eq', key:true, tex:'y(t)=0.953\\cos(\\pi t+0.308)+0.988\\cos(2\\pi t-1.413)+0.994\\cos(3\\pi t+1.153)', label:'Solução',
      note:'Não há termo constante, porque $b_0=0$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'err', head:'Os dois deslizes juntos', html:'Amplitudes de $0.48$, $0.49$, $0.50$ indicam que falta o fator dois. Fases de $-0.308$, $+1.413$, $-1.153$ foram lidas em $b_{-k}$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Verificação', html:'$|H(jk\\pi)|$ é próximo de $1$ para $k=1,2,3$. Então $y$ deve parecer com $x$ sem a sua média de $1$, e parece.'}]}
  ]}
]},

{ id:'m4-ideal', module:'M4', nav:'Filtro passa-baixas ideal', title:'Filtragem Seletiva em Frequência Ideal', src:'—',
  objective:'Definir banda de passagem, banda de rejeição e corte, e ver que um filtro passa-baixas ideal devolve uma soma parcial da série da entrada.',
  keywords:'filtro passa-baixas ideal seletivo em frequência banda de passagem banda de rejeição frequência de corte soma parcial onda retangular gibbs', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Entradas periódicas em sistemas LIT', src:'—'},
  {t:'title', text:'Filtragem Seletiva em Frequência Ideal'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'wc', label:'$\\omega_c$', min:0.5, max:6.5, step:1, v:3.5, show:v=>'$'+v+'\\pi$ rad/s'}]},
      svg:v=>{
      const wc=v?v.wc:3.5, K=Math.floor(wc), ab=k=>Math.abs(aq(k));
      return stack2(h=>{
        const f=AX({h,pad:{l:52,r:24,t:16,b:30},yticksLeft:true,xr:[-6.6,6.6],yr:[0,1.35],xlabel:'\\omega\\;(\\text{rad/s})',ylabel:'H(j\\omega),\\ |a_k|',xstep:1,xtickfmt:v=>P.piTick(v*Math.PI),ytarget:2});
        f.poly([[-6.6,0],[-wc,0],[-wc,1],[wc,1],[wc,0],[6.6,0]],{color:C.h});
        f.stem(D(ab,-K,K),{color:C.out,r:4});
        if(K<6) f.stem(D(ab,-6,-K-1).concat(D(ab,K+1,6)),{color:C.err,r:4});
        return f.svg(); }, h=>{
        const g=AX({h,pad:{l:52,r:24,t:16,b:30},yticksLeft:true,xr:[-2,2],yr:[-0.35,1.55],xlabel:'t',ylabel:'\\text{amplitude}',xtarget:8,ytarget:2});
        g.curve(t=>rectWave(t,2,0.5),{color:C.ink,opacity:.35,dash:'6 5',n:3000});
        g.curve(t=>rectPS(t,K,2,0.5),{color:C.out,n:1600});
        g.note(1.4,1.42,'x(t)',{anchor:'end',color:C.ink,fs:15,tex:true});
        g.note(1.95,1.42,'y(t)',{anchor:'end',color:C.out,fs:15,tex:true});
        return g.svg(); }); },
      caption:'Uma onda retangular com $T_0=2$, então $\\omega_0=\\pi$. Arraste $\\omega_c$: as harmônicas dentro da banda de passagem passam inalteradas, as demais são removidas, e o painel de baixo mostra a soma parcial que elas formam.'}
  ], right:[
    {t:'eq', key:true, tex:'H(j\\omega)=\\begin{cases}1, & |\\omega|<\\omega_c\\\\ 0, & |\\omega|>\\omega_c\\end{cases}', label:'Filtro passa-baixas ideal',
      note:'$|\\omega|<\\omega_c$ é a banda de passagem, o resto é a banda de rejeição, e $\\omega_c$ é a frequência de corte. Um filtro real só pode se aproximar dessa forma.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'b_k=a_kH(jk\\omega_0)=\\begin{cases}a_k, & |k|\\omega_0<\\omega_c\\\\ 0, & |k|\\omega_0>\\omega_c\\end{cases}', label:'Entrada periódica',
        note:'A saída é uma soma parcial da série da entrada. Por isso, ao lado de cada salto, ela mostra a ondulação de Gibbs.'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', tex:'y(t)=\\frac12+\\frac{2}{\\pi}\\cos\\pi t-\\frac{2}{3\\pi}\\cos3\\pi t', label:'Onda retangular, $\\omega_c=3.5\\pi$',
        note:'$a_k=\\sin(k\\pi/2)/(k\\pi)$ passa para $|k|\\le3$, e $a_{\\pm2}=0$. Cada par dá $2a_k\\cos k\\pi t$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'A mesma onda, com o corte baixado para $\\omega_c=2.5\\pi$.<div class="nsep"></div>Quantos cossenos $y(t)$ contém além da constante?',
        ask:{key:'m4-ideal', choices:['$1$','$2$','$3$'], answer:0,
          why:'A banda de passagem mantém $|k|\\le2$, e $a_{\\pm2}=0$, então só resta $\\cos\\pi t$.'}}]}
  ]}
]},

{ id:'m4-shaping', module:'M4', nav:'Conformação em frequência · diferenciador', title:'Filtros Conformadores de Frequência', src:'—',
  objective:'Distinguir a conformação em frequência da seleção em frequência, e mostrar como um diferenciador realça as harmônicas altas.',
  keywords:'conformação em frequência filtro equalizador graves agudos diferenciador j omega harmônicas realçadas tamanho relativo', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Entradas periódicas em sistemas LIT', src:'—'},
  {t:'title', text:'Filtros Conformadores de Frequência'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$|H(j\\omega)|=|\\omega|$','$x(t)$','$y(t)=\\d x/\\d t$']},
      svg:v=>{
      const k=v?v.frame:0;
      if(k<0.5){ const a=AX({xr:[0,4],yr:[0,4.4],xlabel:'\\omega\\;(\\text{rad/s})',ylabel:'|H(j\\omega)|',xpi:Math.PI/4,ytarget:4});
        a.curve(w=>w,{color:C.h,n:200});
        a.point(1,1,{color:C.coral,r:5}); a.point(3,3,{color:C.coral,r:5});
        a.note(1.12,0.72,'k=1:\\ \\text{ganho }1',{anchor:'start',color:C.coral,fs:15,tex:true,dy:(P.labelScale()-1)*24});
        if(P.labelScale()>1) a.note(3.95,2.2,'k=3:\\ \\text{ganho }3',{anchor:'end',color:C.coral,fs:15,tex:true});   /* under the point, clear of the right edge */
        else a.note(3.12,2.72,'k=3:\\ \\text{ganho }3',{anchor:'start',color:C.coral,fs:15,tex:true});
        return a.svg(); }
      const f=cl(k-1);
      const a=AX({xr:[0,12.6],yr:[-1.6,1.9],xlabel:'t',ylabel:'\\text{amplitude}',xtarget:7});
      fade(a,1-f,()=>{ a.curve(t=>Math.cos(3*t)/9,{color:C.mid,dash:'3 5',n:1600});
        a.curve(t=>Math.cos(t)+Math.cos(3*t)/9,{color:C.in,n:1600});
        a.note(12.4,1.6,'x(t)',{anchor:'end',color:C.in,fs:15,tex:true}); });
      if(f>0) fade(a,f,()=>{ a.curve(t=>-Math.sin(3*t)/3,{color:C.mid,dash:'3 5',n:1600});
        a.curve(t=>-Math.sin(t)-Math.sin(3*t)/3,{color:C.out,n:1600});
        a.note(12.4,1.6,'y(t)',{anchor:'end',color:C.out,fs:15,tex:true}); });
      return a.svg(); },
      caption:'Avance pelo ganho, pela entrada e pela saída, com $\\omega_0=1$ rad/s. A curva pontilhada é a terceira harmônica: em relação à primeira, ela é três vezes maior em $y(t)$.'}
  ], right:[
    {t:'note', kind:'def', head:'Conformação em frequência', html:'Um filtro conformador de frequência muda o tamanho relativo das harmônicas, em vez de deixar passar ou rejeitar bandas inteiras. Um equalizador de áudio é um exemplo: ele aumenta ou diminui os graves e os agudos.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'H(j\\omega)=j\\omega\\quad\\Rightarrow\\quad b_k=jk\\omega_0\\,a_k', label:'Diferenciador',
        note:'Esta é a propriedade de diferenciação. O ganho $|k|\\omega_0$ cresce com $k$, então as harmônicas altas são realçadas.'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', tex:'x(t)=\\cos t+\\tfrac19\\cos3t\\quad\\Rightarrow\\quad y(t)=-\\sin t-\\tfrac13\\sin3t', label:'Exemplo, $\\omega_0=1$ rad/s',
        note:'A terceira harmônica vale $\\tfrac19$ da primeira na entrada e $\\tfrac13$ na saída. A razão cresceu por um fator $3$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x(t)=\\cos2\\pi t+\\cos4\\pi t$ na entrada de $H(j\\omega)=j\\omega$.<div class="nsep"></div>Em $y(t)$, qual é o tamanho da segunda harmônica em relação à primeira?',
        ask:{key:'m4-shaping', choices:['O dobro','Igual','A metade'], answer:0,
          why:'$|H|$ vale $4\\pi$ na segunda harmônica e $2\\pi$ na primeira, uma razão de $2$.'}}]}
  ]}
]},

{ id:'m4-dt-filt', module:'M4', nav:'Exemplo resolvido · passa-altas discreto', title:'Filtragem Passa-Altas de Tempo Discreto', src:'pp. 40–41',
  objective:'Filtrar um trem de impulsos de período 4 com um sistema passa-altas de dois coeficientes.',
  keywords:'filtragem discreta dois coeficientes primeira diferença trem de impulsos período 4 resposta em frequência passa-altas', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Exemplo resolvido', src:'pp. 40–41'},
  {t:'title', text:'Filtragem Passa-Altas de Tempo Discreto'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$x[n]$','$|H_1(e^{j\\omega})|$']},
      svg:v=>{
      const f=v?Math.round(v.frame):0;
      if(!f){ const a=AX({yticksLeft:true,xr:[-13,13],yr:[-0.2,1.35],xlabel:'n',ylabel:'x[n]',xtarget:9,ytarget:2});
        a.stem(D(n=>(((n%4)+4)%4===0)?1:0,-12,12),{color:C.in,r:3.2,showZero:true});
        return a.svg(); }
      const a=AX({yticksLeft:true,xr:[-Math.PI,Math.PI],yr:[0,1.25],xlabel:'\\omega\\;(\\text{rad/amostra})',ylabel:'|H_1(e^{j\\omega})|',xtarget:5,ytarget:3,
        xticksOverride:[-Math.PI,-Math.PI/2,Math.PI/2,Math.PI],xtickfmt:P.piTick});
      const Hm=w=>Math.abs(Math.sin(w/2));
      a.curve(Hm,{color:C.h,n:900});
      [-1,0,1,2].forEach(k=>a.point(k*Math.PI/2,Hm(k*Math.PI/2),{color:C.coral,r:5}));
      return a.svg(); },
      caption:'Um impulso a cada quatro amostras. Avance para a resposta, com as harmônicas $k\\omega_0$, $\\omega_0=\\pi/2$, marcadas.'}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$x[n]=\\sum_{m}\\delta[n-4m]$ na entrada de $h_1[n]=0.5\\delta[n]-0.5\\delta[n-1]$. Determine $y[n]$.<div class="nsep"></div>Qual é a média de $y[n]$?',
      ask:{key:'m4-dt-filt', choices:['$0$','$\\tfrac14$','$\\tfrac12$'], answer:0}},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'a_k=\\frac14\\sum_{n=0}^{3}x[n]\\,e^{-jk(\\pi/2)n}=\\frac14\\quad\\text{para todo }k', label:'Coeficientes da entrada',
        note:'Só $n=0$ tem amostra não nula num período. O espectro é plano.'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', tex:'H_1(e^{j\\omega})=0.5\\bigl(1-e^{-j\\omega}\\bigr)', label:'Resposta em frequência',
        note:'$|H_1|=0$ em $\\omega=0$ e $1$ em $\\omega=\\pi$: um sistema passa-altas.'}]},
    {t:'reveal', at:3, items:[
      {t:'eq', tex:'b_0=0,\\quad b_1=0.1768e^{j\\pi/4},\\quad b_2=0.25,\\quad b_{-1}=b_3=0.1768e^{-j\\pi/4}', label:'Um produto por harmônica'}]}
  ]}
]},

{ id:'m4-dt-filt-b', module:'M4', nav:'Passa-altas discreto · a saída', title:'Saída do Passa-Altas de Tempo Discreto', src:'pp. 40–41',
  objective:'Montar a saída de tempo discreto e verificá-la amostra por amostra.',
  keywords:'saída passa-altas discreto 0.354 cos pi n/2 + pi/4 0.25 (-1)^n termo N/2 verificação esboço', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Exemplo resolvido', src:'pp. 40–41'},
  {t:'title', text:'Saída do Passa-Altas de Tempo Discreto'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, sketch:{label:'Esboce $y[n]$ nos eixos e depois confira.'}, svg:()=>{
      const a=AX({yticksLeft:true,xr:[-13,13],yr:[-0.75,1.35],xlabel:'n',ylabel:'\\text{amplitude}',xtarget:9,ytarget:4});
      skArea(a);
      a.raw('<g opacity=".35">'); a.stem(D(n=>(((n%4)+4)%4===0)?1:0,-12,12),{color:C.ink,r:3}); a.raw('</g>');
      a.note(-12.6,1.18,'x[n]',{anchor:'start',color:C.ink,fs:15,tex:true});
      a.raw('<g class="sk-key">');
      a.stem(D(n=>0.353553*Math.cos(Math.PI*n/2+Math.PI/4)+0.25*Math.pow(-1,n),-12,12),{color:C.out,r:3.4,showZero:true});
      a.note(12.6,1.18,'y[n]',{anchor:'end',color:C.out,fs:15,tex:true});
      a.raw('</g>');
      return a.svg(); },
      caption:'As hastes claras são $x[n]$. Esboce a saída de $h_1$ e depois mostre a resposta.'}
  ], right:[
    {t:'eq', key:true, tex:'y[n]=0.354\\cos\\!\\left(\\frac{\\pi}{2}n+\\frac{\\pi}{4}\\right)+0.25(-1)^{n}', label:'Solução',
      note:'O par $k=\\pm1$ dá $2|b_1|=0.354$ com fase $+\\pi/4$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'warn', head:'O termo em $k=N/2$', html:'Com $N=4$, $k=2$ é o seu próprio par: $e^{j\\pi n}=(-1)^{n}$. Ele entra uma só vez, como $b_2(-1)^{n}$, sem o fator dois.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Verificação', html:'$y[n]=0.5x[n]-0.5x[n-1]$ transforma cada impulso em $0.5$ e depois $-0.5$. A fórmula dá $y[0]=0.25+0.25=0.5$, $y[1]=-0.25-0.25=-0.5$, $y[2]=y[3]=0$.'}]}
  ]}
]},

{ id:'m4-dt-filt-c', module:'M4', nav:'Exemplo resolvido · passa-baixas discreto', title:'Filtragem Passa-Baixas de Tempo Discreto', src:'p. 41',
  objective:'Repetir o cálculo discreto com a média de dois pontos e comparar os dois sistemas.',
  keywords:'passa-baixas discreto média de dois pontos trem de impulsos comparação componente cc mantida termo em pi removido', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Exemplo resolvido', src:'p. 41'},
  {t:'title', text:'Filtragem Passa-Baixas de Tempo Discreto'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$|H_2(e^{j\\omega})|$','$y[n]$']},
      svg:v=>{
      const f=v?Math.round(v.frame):0;
      if(!f){ const a=AX({yticksLeft:true,xr:[-Math.PI,Math.PI],yr:[0,1.25],xlabel:'\\omega\\;(\\text{rad/amostra})',ylabel:'|H_2(e^{j\\omega})|',xtarget:5,ytarget:3,
          xticksOverride:[-Math.PI,-Math.PI/2,Math.PI/2,Math.PI],xtickfmt:P.piTick});
        const Hm=w=>Math.abs(Math.cos(w/2));
        a.curve(Hm,{color:C.h,n:900});
        [-1,0,1,2].forEach(k=>a.point(k*Math.PI/2,Hm(k*Math.PI/2),{color:C.coral,r:5}));
        return a.svg(); }
      const a=AX({yticksLeft:true,xr:[-13,13],yr:[-0.2,0.75],xlabel:'n',ylabel:'y[n]',xtarget:9,ytarget:4});
      a.stem(D(n=>0.25+0.353553*Math.cos(Math.PI*n/2-Math.PI/4),-12,12),{color:C.out,r:3.2,showZero:true});
      return a.svg(); },
      caption:'A resposta passa-baixas com as harmônicas marcadas. Avance para a saída: cada impulso se espalha por duas amostras de $0.5$.'}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'O mesmo trem de impulsos na entrada de $h_2[n]=0.5\\delta[n]+0.5\\delta[n-1]$.<div class="nsep"></div>Quanto vale $b_2$?',
      ask:{key:'m4-dt-filt-c', choices:['$0$','$0.25$','$0.125$'], answer:0}},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'H_2(e^{j\\omega})=0.5\\bigl(1+e^{-j\\omega}\\bigr):\\quad b_0=0.25,\\ \\ b_1=0.1768e^{-j\\pi/4},\\ \\ b_2=\\tfrac14\\cdot0.5(1-1)=0', label:'Um produto por harmônica'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', key:true, tex:'y[n]=0.25+0.354\\cos\\!\\left(\\frac{\\pi}{2}n-\\frac{\\pi}{4}\\right)', label:'Solução'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'ok', head:'Compare', html:'O sistema passa-altas remove $b_0$ e mantém $b_2$. O sistema passa-baixas mantém $b_0$ e remove $b_2$. As duas respostas se repetem a cada $2\\pi$ em $\\omega$.'}]}
  ]}
]},

{ id:'m4-dt-rec', module:'M4', nav:'Filtro recursivo de tempo discreto', title:'Filtros Recursivos de Primeira Ordem', src:'—',
  objective:'Determinar a resposta em frequência de y[n] − a y[n−1] = x[n] e ler pelo sinal algébrico de a se ele é passa-baixas ou passa-altas.',
  keywords:'filtro recursivo primeira ordem equação de diferenças realimentação não recursivo resposta em frequência 1/(1 - a e^{-j omega}) passa-baixas passa-altas sinal algébrico de a', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Entradas periódicas em sistemas LIT', src:'—'},
  {t:'title', text:'Filtros Recursivos de Primeira Ordem'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'a', label:'$a$', min:-0.8, max:0.8, step:0.1, v:0.6, show:v=>'$'+num(v)+'$'}]},
      svg:v=>{
      const g=v?v.a:0.6;
      const a=AX({yticksLeft:true,xr:[-Math.PI,Math.PI],yr:[0,5.4],xlabel:'\\omega\\;(\\text{rad/amostra})',ylabel:'|H(e^{j\\omega})|',xtarget:5,ytarget:5,
        xticksOverride:[-Math.PI,-Math.PI/2,Math.PI/2,Math.PI],xtickfmt:P.piTick});
      const Hm=w=>1/Math.sqrt(1-2*g*Math.cos(w)+g*g);
      a.hline(1,{color:C.muted,dash:'4 5'});
      a.curve(Hm,{color:g<0?C.err:C.out,n:900});
      [-Math.PI,0,Math.PI].forEach(w=>a.point(w,Hm(w),{color:C.coral,r:5}));
      return a.svg(); },
      caption:'Arraste $a$. Para $a>0$, o ganho tem pico em $\\omega=0$: passa-baixas. Para $a<0$, o pico vai para $\\omega=\\pm\\pi$: passa-altas. Em $a=0$, todo ganho vale $1$, a linha tracejada.'}
  ], right:[
    {t:'eq', key:true, tex:'y[n]-a\\,y[n-1]=x[n],\\qquad |a|<1', label:'Filtro recursivo',
      note:'Cada saída usa a saída anterior, então o filtro é recursivo. Os filtros de dois coeficientes usavam só entradas: são não recursivos.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\begin{aligned}He^{j\\omega n}-a\\,He^{j\\omega(n-1)}&=e^{j\\omega n}\\\\H\\bigl(1-ae^{-j\\omega}\\bigr)&=1\\\\H(e^{j\\omega})&=\\frac{1}{1-ae^{-j\\omega}}\\end{aligned}', label:'Resposta em frequência',
        note:'Substitua $x[n]=e^{j\\omega n}$ e $y[n]=H(e^{j\\omega})e^{j\\omega n}$, e depois divida por $e^{j\\omega n}$. Com $|a|<1$, a resposta ao impulso $a^nu[n]$ é absolutamente somável, então o sistema é estável.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'ok', head:'Leia o sinal algébrico de $a$', html:'$H(e^{j0})=\\dfrac{1}{1-a}$ e $H(e^{j\\pi})=\\dfrac{1}{1+a}$. Com $a>0$, o ganho é máximo em $\\omega=0$: passa-baixas. Com $a<0$, ele é máximo em $\\omega=\\pi$: passa-altas.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'O filtro $y[n]-0.5\\,y[n-1]=x[n]$, então $a=0.5$.<div class="nsep"></div>Quanto vale o ganho $|H(e^{j\\pi})|$?',
        ask:{key:'m4-dt-rec', choices:['$\\tfrac23$','$2$','$\\tfrac12$'], answer:0,
          why:'$H(e^{j\\pi})=1/(1+0.5)=2/3$.'}}]}
  ]}
]},

{ id:'m4-dt-rec-b', module:'M4', nav:'Exemplo resolvido · filtro recursivo', title:'Filtragem Recursiva de um Trem de Impulsos', src:'—',
  objective:'Filtrar o trem de impulsos de período 4 com o filtro recursivo a = 0.5: ganhos e coeficientes da saída.',
  keywords:'filtro recursivo exemplo resolvido trem de impulsos período 4 a = 0.5 ganhos 2 2/3 coeficientes b_k', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Exemplo resolvido', src:'—'},
  {t:'title', text:'Filtragem Recursiva de um Trem de Impulsos'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$x[n]$','$|H(e^{j\\omega})|$','$|b_k|$']},
      svg:v=>{
      const f=v?Math.round(v.frame):0;
      if(!f){ const a=AX({yticksLeft:true,xr:[-13,13],yr:[-0.2,1.35],xlabel:'n',ylabel:'x[n]',xtarget:9,ytarget:2});
        a.stem(D(n=>(((n%4)+4)%4===0)?1:0,-12,12),{color:C.in,r:3.2,showZero:true});
        return a.svg(); }
      if(f===2){ const bm=[0.5,Math.sqrt(0.05),1/6,Math.sqrt(0.05)];
        const a=AX({yticksLeft:true,xr:[-6.6,6.6],yr:[0,0.65],xlabel:'k',ylabel:'|b_k|',xtarget:13,ytarget:3});
        a.stem(D(k=>bm[((k%4)+4)%4],-6,6),{color:C.out,r:4});
        a.note(0.45,0.56,'b_0=\\tfrac12',{anchor:'start',color:C.out,fs:15,tex:true});
        return a.svg(); }
      const a=AX({yticksLeft:true,xr:[-Math.PI,Math.PI],yr:[0,2.4],xlabel:'\\omega\\;(\\text{rad/amostra})',ylabel:'|H(e^{j\\omega})|',xtarget:5,ytarget:3,
        xticksOverride:[-Math.PI,-Math.PI/2,Math.PI/2,Math.PI],xtickfmt:P.piTick});
      const Hm=w=>1/Math.sqrt(1.25-Math.cos(w));
      a.curve(Hm,{color:C.h,n:900});
      [-1,0,1,2].forEach(k=>a.point(k*Math.PI/2,Hm(k*Math.PI/2),{color:C.coral,r:5}));
      return a.svg(); },
      caption:'Um impulso a cada quatro amostras. Avance para o ganho do filtro com $a=0.5$, com as harmônicas $k\\omega_0$, $\\omega_0=\\pi/2$, marcadas, e depois para os coeficientes da saída, que se repetem a cada $4$.'}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$x[n]=\\sum_{m}\\delta[n-4m]$ na entrada de $y[n]-0.5\\,y[n-1]=x[n]$. Determine $y[n]$.<div class="nsep"></div>Qual é a média de $y[n]$?',
      ask:{key:'m4-dt-rec-b', choices:['$\\tfrac12$','$\\tfrac14$','$2$'], answer:0}},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Método', html:'<ol class="steps"><li>Tome $a_k=\\tfrac14$ e $\\omega_0=\\pi/2$.</li><li>Calcule $H(e^{jk\\pi/2})$ para $k=0,1,2$.</li><li>Forme $b_k=a_kH(e^{jk\\pi/2})$.</li></ol>'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', tex:'H(e^{j0})=\\frac{1}{1-0.5}=2,\\quad H(e^{j\\pi/2})=\\frac{1}{1+0.5j},\\quad H(e^{j\\pi})=\\frac{1}{1+0.5}=\\tfrac23', label:'Ganhos nas harmônicas',
        note:'$e^{-j\\pi/2}=-j$, então $1-0.5e^{-j\\pi/2}=1+0.5j$. Além disso, $|1+0.5j|=\\sqrt{1.25}=1.118$ e $\\angle(1+0.5j)=\\arctan0.5=0.464$.'}]},
    {t:'reveal', at:3, items:[
      {t:'eq', tex:'b_0=\\tfrac12,\\quad b_1=\\frac{1/4}{1+0.5j}=0.2236e^{-j0.464},\\quad b_2=\\tfrac14\\cdot\\tfrac23=\\tfrac16', label:'Um produto por harmônica',
        note:'$b_{-1}=b_3=b_1^{*}$, já que $x[n]$ e o filtro são reais.'}]}
  ]}
]},

{ id:'m4-dt-rec-c', module:'M4', nav:'Filtro recursivo · a saída', title:'Saída do Filtro Recursivo', src:'—',
  objective:'Montar a saída do filtro recursivo e verificá-la com a equação de diferenças.',
  keywords:'saída filtro recursivo 0.447 cos pi n/2 - 0.464 1/6 (-1)^n verificação 16/15 cauda realimentação', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Exemplo resolvido', src:'—'},
  {t:'title', text:'Saída do Filtro Recursivo'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, sketch:{label:'Esboce $y[n]$ nos eixos e depois confira.'}, svg:()=>{
      const a=AX({dropX:true,yticksLeft:true,xr:[-13,13],yr:[-0.2,1.45],xlabel:'n',ylabel:'\\text{amplitude}',xtarget:9,ytarget:4});
      skArea(a);
      a.raw('<g opacity=".35">'); a.stem(D(n=>(((n%4)+4)%4===0)?1:0,-12,12),{color:C.ink,r:3}); a.raw('</g>');
      a.note(-12.6,1.3,'x[n]',{anchor:'start',color:C.ink,fs:15,tex:true,dy:(P.labelScale()-1)*16});
      a.raw('<g class="sk-key">');
      a.stem(D(n=>0.5+Math.sqrt(0.2)*Math.cos(Math.PI*n/2-Math.atan(0.5))+Math.pow(-1,n)/6,-12,12),{color:C.out,r:3.4,showZero:true});
      a.note(12.6,1.3,'y[n]',{anchor:'end',color:C.out,fs:15,tex:true,dy:(P.labelScale()-1)*16});
      a.raw('</g>');
      return a.svg(); },
      caption:'As hastes claras são $x[n]$. Esboce a saída do filtro recursivo e depois mostre a resposta.'}
  ], right:[
    {t:'eq', key:true, tex:'y[n]=\\tfrac12+0.447\\cos\\!\\left(\\frac{\\pi}{2}n-0.464\\right)+\\tfrac16(-1)^{n}', label:'Solução',
      note:'O par $k=\\pm1$ dá $2|b_1|=0.447$. O termo em $k=N/2=2$ entra uma só vez, como $b_2(-1)^n$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Verificação', html:'Dentro de um período, $y[1]=0.5y[0]$, $y[2]=0.25y[0]$, $y[3]=0.125y[0]$. Então $y[0]=1+0.5y[3]=1+0.0625y[0]$, o que dá $y[0]=16/15=1.067$. A fórmula dá $0.5+0.4+0.167=1.067$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'ok', head:'Compare', html:'Cada resposta de dois coeficientes terminava após duas amostras. Aqui cada impulso deixa uma cauda $0.5^{n}$ que chega ao período seguinte, porque a saída é realimentada.'}]}
  ]}
]},

realGallery({ id:'m4-real-lti', nav:'Sinais periódicos filtrados ao nosso redor',
  title:'Sinais Periódicos Filtrados ao Nosso Redor', eyebrow:'Módulo 4 · Entradas periódicas em sistemas LIT', src:'pp. 37–41',
  objective:'Ver o princípio de um produto por harmônica em ação em filtros do dia a dia.',
  keywords:'exemplos relógio passa-baixas RC capacitor de acoplamento bloqueador de cc média de dois pontos primeira diferença semanal ganho por harmônica',
  figs:[
    [()=>{ const a=P.Axes(EXO({xr:[0,3],yr:[-0.3,1.9],xlabel:'t\\;(\\text{ms})',ylabel:'v\\;(\\text{V})',xstep:1}));
      const w0=2*Math.PI, y=t=>{ let s=0.5; for(let k=1;k<=199;k+=2){ const ak=Math.sin(Math.PI*k/2)/(Math.PI*k), w=k*w0, Hm=1/Math.sqrt(1+w*w/(w0*w0)); s+=2*ak*Hm*Math.cos(w*t-Math.atan(w/w0)); } return s; };
      a.curve(t=>rectWave(t,1,0.25),{color:C.in,dash:'8 5',n:1200}); a.curve(y,{color:C.out,n:900});
      return a.svg(); }, 'Um sinal de relógio de 1 kHz num passa-baixas RC com corte em 1 kHz: ganhos $0.707$ e $0.316$.',
      [['in','$x(t)$',true],['out','$y(t)$']]],
    [()=>{ const a=P.Axes(EXO({xr:[0,60],yr:[-1.6,4.2],xlabel:'t\\;(\\text{ms})',ylabel:'v\\;(\\text{V})',xstep:20}));
      a.curve(t=>2+Math.cos(2*Math.PI*0.05*t),{color:C.in,dash:'8 5',n:900});
      a.curve(t=>0.995*Math.cos(2*Math.PI*0.05*t+0.0997),{color:C.out,n:900});
      return a.svg(); }, 'Um capacitor de acoplamento de 5 Hz remove o nível CC de 2 V e mantém $0.995$ dos 50 Hz.',
      [['in','$x(t)$',true],['out','$y(t)$']]],
    [()=>{ const a=P.Axes(EXO({dropX:true,xr:[-0.5,16.5],yr:[-4,6.5],xlabel:'n\\;(6\\,\\text{h})',ylabel:'T-20\\;(^{\\circ}\\text{C})',xstep:4}));
      a.stem(D(n=>3*Math.cos(Math.PI*n/2),0,16),{color:C.in,r:3});
      a.stem(D(n=>2.1213*Math.cos(Math.PI*n/2-Math.PI/4),0,16),{color:C.out,r:3});
      return a.svg(); }, 'Temperatura a cada 6 h, menos 20 °C, e sua média de dois pontos: $3\\to2.12$.',
      [['in','$x[n]$'],['out','$y[n]$']]],
    [()=>{ const a=P.Axes(EXO({xr:[-0.5,20.5],yr:[-14,18],xlabel:'n\\;(\\text{dia})',ylabel:'\\text{unidades}',xstep:7}));
      a.stem(D(n=>10*Math.cos(2*Math.PI*n/7),0,20),{color:C.in,r:3});
      a.stem(D(n=>8.678*Math.cos(2*Math.PI*n/7+5*Math.PI/14),0,20),{color:C.out,r:3});
      return a.svg(); }, 'Padrão semanal de vendas e sua variação diária: $10\\to8.68$, fase $+5\\pi/14$.',
      [['in','$x[n]$'],['out','$x[n]-x[n-1]$']]]
  ],
  notes:[
    {t:'note', kind:'def', head:'Um produto por harmônica', html:'Cada filtro aqui multiplica cada $a_k$ por $H$ em $k\\omega_0$. A frequência fica; a amplitude e a fase mudam.'},
    {t:'note', kind:'warn', head:'Olhe $H(0)$ primeiro', html:'$H(0)$ decide a média da saída: $1$ a mantém, $0$ a remove.'}
  ]}),

labScene({ id:'m4-lab-g', lab:'G', nav:'Filtragem', title:'Um Sinal Periódico num Filtro', src:'pp. 37–41',
  objective:'Aplicar um sinal periódico a um sistema passa-baixas ou passa-altas e observar cada harmônica ser multiplicada pela resposta em frequência.',
  keywords:'laboratório filtragem entrada periódica sistema LIT passa-baixas passa-altas resposta em frequência harmônicas saída' }),

codeScene({ id:'m4-code-lti', nav:'Entrada periódica, sistema LIT', title:'Filtragem em Código', src:'pp. 37–41', eyebrow:'Filtragem em código',
  objective:'Filtrar sinais periódicos harmônica por harmônica em MATLAB e em Python, e prever cada resultado antes de executar o programa.',
  keywords:'código matlab python filtragem entrada periódica resposta em frequência b_k = a_k H passa-baixas passa-altas executar' }),


/* ======================================================= 4.7 summary */

{ id:'m4-tables', module:'M4', nav:'Resumo das propriedades · tempo contínuo', title:'Propriedades da Série de Tempo Contínuo', src:'pp. 35–37',
  objective:'Reunir as propriedades da série de Fourier de tempo contínuo para consulta.',
  keywords:'resumo tabela propriedades consulta série de tempo contínuo coeficientes linearidade deslocamento mudança de escala convolução integração parseval',
  budget:'A reference table of properties in two columns, with one closing note.',
  slide:true, steps:1, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Consulta', src:'pp. 35–37'},
  {t:'title', text:'Propriedades da Série de Tempo Contínuo'},
  {t:'cols', ratio:'c-6-6', left:[
    {t:'sub', text:'Operações sobre o sinal'},
    {t:'wex', rows:[
      ['Linearidade','$Ax(t)+By(t)\\;\\leftrightarrow\\;Aa_k+Bb_k$'],
      ['Deslocamento no tempo','$x(t-t_0)\\;\\leftrightarrow\\;a_ke^{-jk\\omega_0t_0}$'],
      ['Deslocamento na frequência','$e^{jM\\omega_0t}x(t)\\;\\leftrightarrow\\;a_{k-M}$'],
      ['Conjugação','$x^{*}(t)\\;\\leftrightarrow\\;a_{-k}^{*}$'],
      ['Reflexão no tempo','$x(-t)\\;\\leftrightarrow\\;a_{-k}$'],
      ['Mudança de escala no tempo','$x(\\alpha t)\\;\\leftrightarrow\\;a_k$, período $T_0/\\alpha$'],
      ['Convolução periódica','$\\int_{T_0}x(\\tau)y(t-\\tau)\\,\\d\\tau\\;\\leftrightarrow\\;T_0a_kb_k$'],
      ['Multiplicação','$x(t)y(t)\\;\\leftrightarrow\\;\\sum_{\\ell}a_\\ell b_{k-\\ell}$']
    ]}
  ], right:[
    {t:'sub', text:'Cálculo, simetria e potência'},
    {t:'wex', rows:[
      ['Diferenciação','$\\d x/\\d t\\;\\leftrightarrow\\;jk\\omega_0a_k$'],
      ['Integração','$\\int_{-\\infty}^{t}x(\\tau)\\,\\d\\tau\\;\\leftrightarrow\\;a_k/(jk\\omega_0)$, só se $a_0=0$'],
      ['Sinal real','$a_{-k}=a_k^{*}$: $|a_k|$ par, $\\angle a_k$ ímpar'],
      ['Real e par','$a_k$ real e par'],
      ['Real e ímpar','$a_k$ puramente imaginário e ímpar'],
      ['Partes par e ímpar','$\\Ev\\{x\\}\\leftrightarrow\\operatorname{Re}\\{a_k\\}$, $\\Od\\{x\\}\\leftrightarrow j\\operatorname{Im}\\{a_k\\}$'],
      ['Parseval','$\\frac{1}{T_0}\\int_{T_0}|x(t)|^{2}\\,\\d t=\\sum_{k}|a_k|^{2}$']
    ]}
  ]},
  {t:'reveal', at:1, items:[
    {t:'note', kind:'ok', head:'Como usar', html:'Reconheça o sinal como um sinal conhecido com uma operação aplicada. Consulte os coeficientes conhecidos, aplique as linhas em ordem e confira $a_0$ com a média do sinal.'}]}
]},

{ id:'m4-tables-dt', module:'M4', nav:'Resumo das propriedades · tempo discreto', title:'Propriedades da Série de Tempo Discreto', src:'pp. 35–37',
  objective:'Reunir as propriedades da série de Fourier de tempo discreto e marcar onde elas diferem do tempo contínuo.',
  keywords:'resumo tabela propriedades consulta série de tempo discreto coeficientes primeira diferença soma cumulativa expansão coeficientes periódicos',
  budget:'A reference table of properties in two columns, with one closing note.',
  slide:true, steps:1, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Consulta', src:'pp. 35–37'},
  {t:'title', text:'Propriedades da Série de Tempo Discreto'},
  {t:'cols', ratio:'c-6-6', left:[
    {t:'sub', text:'Operações sobre a sequência'},
    {t:'wex', rows:[
      ['Linearidade','$Ax[n]+By[n]\\;\\leftrightarrow\\;Aa_k+Bb_k$'],
      ['Deslocamento no tempo','$x[n-n_0]\\;\\leftrightarrow\\;a_ke^{-jk(2\\pi/N)n_0}$'],
      ['Deslocamento na frequência','$e^{jM(2\\pi/N)n}x[n]\\;\\leftrightarrow\\;a_{k-M}$'],
      ['Conjugação','$x^{*}[n]\\;\\leftrightarrow\\;a_{-k}^{*}$'],
      ['Reflexão no tempo','$x[-n]\\;\\leftrightarrow\\;a_{-k}$'],
      ['Mudança de escala no tempo','$x_{(m)}[n]\\;\\leftrightarrow\\;a_k/m$, período $mN$'],
      ['Convolução periódica','$\\sum_{r=\\langle N\\rangle}x[r]y[n-r]\\;\\leftrightarrow\\;Na_kb_k$'],
      ['Multiplicação','$x[n]y[n]\\;\\leftrightarrow\\;\\sum_{\\ell=\\langle N\\rangle}a_\\ell b_{k-\\ell}$']
    ]}
  ], right:[
    {t:'sub', text:'Diferença, soma, simetria e potência'},
    {t:'wex', rows:[
      ['Primeira diferença','$x[n]-x[n-1]\\;\\leftrightarrow\\;\\bigl(1-e^{-jk(2\\pi/N)}\\bigr)a_k$'],
      ['Soma cumulativa','$\\sum_{r=-\\infty}^{n}x[r]\\;\\leftrightarrow\\;a_k/\\bigl(1-e^{-jk(2\\pi/N)}\\bigr)$, só se $a_0=0$'],
      ['Sinal real','$a_{-k}=a_k^{*}$: $|a_k|$ par, $\\angle a_k$ ímpar'],
      ['Real e par','$a_k$ real e par'],
      ['Real e ímpar','$a_k$ puramente imaginário e ímpar'],
      ['Partes par e ímpar','$\\Ev\\{x\\}\\leftrightarrow\\operatorname{Re}\\{a_k\\}$, $\\Od\\{x\\}\\leftrightarrow j\\operatorname{Im}\\{a_k\\}$'],
      ['Parseval','$\\frac{1}{N}\\sum_{n=\\langle N\\rangle}|x[n]|^{2}=\\sum_{k=\\langle N\\rangle}|a_k|^{2}$']
    ]}
  ]},
  {t:'reveal', at:1, items:[
    {t:'note', kind:'warn', head:'Onde o tempo discreto difere', html:'Os coeficientes se repetem, $a_{k+N}=a_k$. Por isso a multiplicação soma sobre um período, a mudança de escala traz $1/m$, e uma primeira diferença ocupa o lugar da derivada.'}]}
]},

/* ================================================================ 4.7 summary */

{ id:'m4-quick', module:'M4', nav:'Verificação rápida', title:'Verificação rápida', src:'pp. 22–41',
  objective:'Verificar as ideias do módulo com doze previsões curtas.',
  keywords:'verificacao rapida prever autofuncao periodo coeficientes simetria gibbs serie discreta deslocamento parseval filtro',
  budget:'A set of twelve prediction cards; the questions carry no figure.',
  slide:true, steps:0, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Verificação rápida', src:'pp. 22–41'},
  {t:'title', text:'Verificação Rápida'},
  {t:'grid', cols:4, gap:'22px 20px', style:'flex:1;grid-auto-rows:1fr;padding-bottom:8px', items:[
    [{t:'note', kind:'def', head:'Autofunção', html:'Qual entrada atravessa todo sistema LIT sem mudar de forma?',
      ask:{key:'m4-qc0', choices:['$e^{j5t}$','$\\cos 5t$','$u(t)$'], answer:0,
        why:'$e^{j5t}$ sai como $H(j5)\\,e^{j5t}$. Um cosseno pode mudar de fase e continuar sendo um cosseno, mas só a exponencial é uma autofunção.'}}],
    [{t:'note', kind:'def', head:'Período', html:'$x(t)=\\cos(2\\pi t)+\\sin(4\\pi t)$ tem período fundamental',
      ask:{key:'m4-qc1', choices:['$1$','$\\tfrac12$','$2$'], answer:0,
        why:'Os períodos são $1$ e $\\tfrac12$. Ambos cabem em $1$.'}}],
    [{t:'note', kind:'def', head:'A média', html:'$x(t)=1+\\cos(\\pi t)$ tem $a_0$ igual a',
      ask:{key:'m4-qc2', choices:['$1$','$2$','$\\tfrac12$'], answer:0,
        why:'$a_0$ é a média sobre um período.'}}],
    [{t:'note', kind:'def', head:'Sinal real', html:'$x$ é real e $a_2=1+j$. Então $a_{-2}$ é',
      ask:{key:'m4-qc3', choices:['$1-j$','$1+j$','$-1-j$'], answer:0,
        why:'Um sinal real tem $a_{-k}=a_k^{*}$.'}}],
    [{t:'note', kind:'def', head:'Simetria', html:'Um sinal real e ímpar tem coeficientes',
      ask:{key:'m4-qc4', choices:['puramente imaginários','reais','nulos'], answer:0,
        why:'Real dá $a_{-k}=a_k^{*}$; ímpar dá $a_{-k}=-a_k$.'}}],
    [{t:'note', kind:'def', head:'Decaimento', html:'Uma onda com um salto tem $|a_k|$ caindo como',
      ask:{key:'m4-qc5', choices:['$1/k$','$1/k^{2}$','$e^{-k}$'], answer:0,
        why:'A onda retangular e a dente de serra caem ambas como $1/k$.'}}],
    [{t:'note', kind:'def', head:'Gibbs', html:'Com mais termos, o sobressinal num salto',
      ask:{key:'m4-qc6', choices:['fica perto de $9\\%$','vai a $0$','cresce'], answer:0,
        why:'Ele fica mais estreito, mas continua em cerca de $9\\%$ do salto.'}}],
    [{t:'note', kind:'def', head:'Tempo discreto', html:'Uma sequência com $N=6$ tem quantos coeficientes distintos?',
      ask:{key:'m4-qc7', choices:['$6$','$12$','infinitos'], answer:0,
        why:'$a_{k+6}=a_k$.'}}],
    [{t:'note', kind:'def', head:'Atraso', html:'Atrasar um sinal periódico muda $|a_k|$?',
      ask:{key:'m4-qc8', choices:['não','sim'], answer:0,
        why:'O fator $e^{-jk\\omega_0t_0}$ tem magnitude $1$.'}}],
    [{t:'note', kind:'def', head:'Potência', html:'$x(t)=\\sqrt2\\cos(\\omega_0t)$ tem potência média',
      ask:{key:'m4-qc9', choices:['$1$','$2$','$\\sqrt2$'], answer:0,
        why:'$a_{\\pm1}=\\tfrac{\\sqrt2}{2}$, e $\\tfrac12+\\tfrac12=1$.'}}],
    [{t:'note', kind:'def', head:'Média na saída', html:'Um sistema LIT tem $H(0)=0$. A média da saída é',
      ask:{key:'m4-qc10', choices:['$0$','$a_0$','desconhecida'], answer:0,
        why:'$b_0=a_0H(0)=0$.'}}],
    [{t:'note', kind:'def', head:'Um produto', html:'$a_3=0.4$ e $H(j3\\omega_0)=0.5$. Então $b_3$ é',
      ask:{key:'m4-qc11', choices:['$0.2$','$0.9$','$0.8$'], answer:0,
        why:'$b_3=a_3H(j3\\omega_0)=0.4\\cdot0.5$.'}}]
  ]}
]},

{ id:'m4-synth', module:'M4', nav:'Síntese do Módulo 4', title:'Módulo 4 — o que levar adiante', src:'pp. 22–41',
  dark:true, objective:'Consolidar o módulo e abrir a porta para a transformada de Fourier.',
  keywords:'sintese resumo revisao modulo 4 serie de fourier autofuncao coeficientes propriedades LIT previa transformada', steps:1, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Síntese', src:'pp. 22–41'},
  {t:'title', text:'Revisão do Módulo 4'},
  /* Ten results as prompts, in the order of the module: the student answers
     each one, then opens the card. The sketch on each card is the picture to
     remember. */
  {t:'raw', html:()=>RECALL.deck('m4', [
    {q:'O que é uma autofunção de um sistema LIT?', glyph:G.eigen,
     a:'$e^{st}$ e $z^{n}$. A saída é a entrada vezes um número, $H(s)$ ou $H(z)$.'},
    {q:'O que é a equação de síntese?', glyph:G.synth,
     a:'$x(t)=\\sum_k a_k\\,e^{jk\\omega_0t}$ com $\\omega_0=2\\pi/T_0$: uma soma de harmônicas.'},
    {q:'O que é a equação de análise?', glyph:G.probe,
     a:'$a_k=\\frac{1}{T_0}\\int_{T_0}x(t)\\,e^{-jk\\omega_0t}\\,\\d t$. O termo $k=0$ é a média.'},
    {q:'Quais sinais têm série?', glyph:G.exist,
     a:'Os absolutamente integráveis em um período, com um número finito de extremos e de saltos. Num salto, a série dá o ponto médio.'},
    {q:'Coeficientes da onda retangular', glyph:G.rect,
     a:'$a_0=2T_1/T_0$ e $a_k=\\sin(k\\omega_0T_1)/(\\pi k)$: amostras de uma única envoltória.'},
    {q:'O fenômeno de Gibbs', glyph:G.gibbs,
     a:'Perto de um salto, uma soma parcial tem um sobressinal de cerca de $9\\%$ do salto. Mais termos o tornam mais estreito, não menor.'},
    {q:'A série de tempo discreto', glyph:G.dtfs,
     a:'$N$ coeficientes, $a_{k+N}=a_k$. As duas somas são finitas e reconstroem $x[n]$ exatamente.'},
    {q:'Simetria dos coeficientes', glyph:G.sym,
     a:'<b>Real:</b> $a_{-k}=a_k^{*}$. <b>Real e par:</b> reais. <b>Real e ímpar:</b> puramente imaginários.'},
    {q:'Relação de Parseval', glyph:G.power,
     a:'Potência média $=\\sum_k|a_k|^{2}$. Cada harmônica carrega $|a_k|^{2}$.'},
    {q:'Uma entrada periódica num sistema LIT', glyph:G.lti,
     a:'$b_k=a_kH(jk\\omega_0)$. Remonte como $b_0+\\sum_{k\\ge1}2|b_k|\\cos(k\\omega_0t+\\angle b_k)$.'}
  ], {cols:2})},
  {t:'reveal', at:1, items:[
    {t:'note', kind:'ok', head:'Onde começa o Módulo 5', html:'<span style="color:var(--graphite)">Mantenha um pulso e deixe $T_0$ crescer. As harmônicas $k\\omega_0$ se aglomeram e $T_0a_k$ traça a envoltória $E(\\omega)$. No limite, um sinal que não se repete tem um espectro contínuo: a transformada de Fourier.</span>'}]}
]},

/* Four optional projects for students who want to try the module on their own
   computer. They carry no grade and no code: each card gives an aim, what it
   practises, a few steps and what to look for. The briefs state no numerical
   answer beyond ones checked in verify/. */
{ id:'m4-projects', module:'M4', nav:'Projetos para experimentar', title:'Projetos para Experimentar', src:'pp. 22–41',
  dark:true, objective:'Oferecer quatro projetos opcionais que usam a série de Fourier em som, dados e filtros.',
  keywords:'projetos matlab python harmonicas onda quadrada som instrumento espectro filtro RC padrao semanal dados',
  steps:0, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Projetos', src:'pp. 22–41'},
  {t:'title', text:'Projetos para Experimentar'},
  {t:'raw', html:()=>PROJECTS.deck('m4', [
    {title:'Ouça uma onda quadrada sendo construída', glyph:G.tone,
     aim:'Construir uma onda quadrada a partir de suas harmônicas e ouvi-la mudar.',
     learn:['A equação de síntese como código.',
            'Como cada harmônica ímpar muda o som.',
            'O sobressinal de Gibbs numa soma parcial.'],
     steps:['Tome $f_0=220$ Hz e uma taxa de amostragem de $44.1$ kHz. Gere dois segundos de $\\sum_{k\\text{ ímpar}\\le K}\\frac{4}{\\pi k}\\sin(2\\pi kf_0t)$.',
            'Reproduza-a para $K=1$, $3$, $9$ e $31$.',
            'Trace um período de cada uma e marque o maior valor.',
            'Repita mantendo só as harmônicas pares.'],
     look:'O tom fica mais brilhante com $K$. O pico se estabiliza perto de $1.18$ em vez de $1$: o sobressinal de $9\\%$ de um salto de $2$.'},
    {title:'Meça as harmônicas de uma nota', glyph:G.note,
     aim:'Encontrar os coeficientes de Fourier de uma nota musical gravada.',
     learn:['A equação de análise em dados amostrados.',
            'Por que importa um número inteiro de períodos.',
            'Como o padrão de harmônicas difere entre instrumentos.'],
     steps:['Grave uma nota sustentada de um instrumento, ou da sua voz.',
            'Encontre o período pelo gráfico e corte exatamente dez períodos.',
            'Calcule $a_k$ para $k=0,\\dots,15$ como a média de $x(t)\\,e^{-jk\\omega_0t}$ no trecho cortado.',
            'Trace $|a_k|$ e compare dois instrumentos na mesma nota.'],
     look:'As hastes ficam em múltiplos inteiros de $f_0$. A mesma nota em dois instrumentos tem padrões de $|a_k|$ diferentes.'},
    {title:'Filtre um sinal de relógio', glyph:G.filt,
     aim:'Encontrar a saída de um passa-baixas RC para uma entrada em onda quadrada, harmônica por harmônica.',
     learn:['Um produto por harmônica, $b_k=a_kH(jk\\omega_0)$.',
            'A remontagem por pares conjugados.',
            'Uma verificação contra uma simulação no domínio do tempo.'],
     steps:['Tome uma onda quadrada de $0$ a $1$ V em $1$ kHz e $H(j\\omega)=1/(1+j\\omega RC)$.',
            'Calcule $b_k$ para $|k|\\le 51$ e reconstrua $y(t)$.',
            'Simule o mesmo circuito no tempo com um passo pequeno e compare.',
            'Repita com a frequência de corte em $300$ Hz e em $3$ kHz.'],
     look:'Os dois métodos concordam. Uma frequência de corte baixa arredonda as transições em exponenciais lentas; uma alta as mantém abruptas.'},
    {title:'Encontre o padrão semanal', glyph:G.week,
     aim:'Usar uma série de tempo discreto para separar um padrão semanal de dados diários.',
     learn:['A série de tempo discreto com $N=7$.',
            'O que $a_0$ e $|a_1|$ significam para dados reais.',
            'Remover uma harmônica de um registro.'],
     steps:['Tome um ano de dados diários: passos, vendas ou visitantes.',
            'Faça a média de todas as segundas-feiras, de todas as terças-feiras e assim por diante, para obter uma semana, $x[n]$ para $n=0,\\dots,6$.',
            'Calcule $a_0,\\dots,a_6$ e trace $|a_k|$.',
            'Subtraia o padrão semanal do ano e trace o que sobra.'],
     look:'$a_0$ é o dia médio. Um $|a_1|$ forte é um ciclo entre dias úteis e fim de semana. O que sobra após a subtração mostra as tendências mais lentas.'}
  ])}
]},


];
window.SCENES_M4 = SC;
})();
