/* ==========================================================================
   Module 5 — Continuous-Time Fourier Transform  [Source: 42–63]
   ========================================================================== */
(function(){
const P = PLOT, C = P.COL;
const PI = Math.PI;

/* stems over an integer range */
const D = (f,a,b)=>{const o=[];for(let n=Math.ceil(a);n<=b;n++)o.push([n,f(n)]);return o;};
/* the convention of this module: sinc(theta) = sin(theta)/theta */
const sincU = x => Math.abs(x)<1e-9 ? 1 : Math.sin(x)/x;
/* the aperiodic rectangular pulse: 1 on |t| < T1 */
const rectp = (t,T1)=> Math.abs(t)<T1 ? 1 : 0;
/* its periodic extension of period T */
const rectPer = (t,T,T1)=>{ const u = t - T*Math.round(t/T); return Math.abs(u)<T1 ? 1 : 0; };
/* the transform of that pulse, and its value at the origin */
const rectFT = (w,T1)=> 2*T1*sincU(w*T1);
/* the coefficients of the periodic extension */
const aSq = (k,T,T1)=> k===0 ? 2*T1/T : Math.sin(2*PI*k*T1/T)/(PI*k);
/* the ideal low-pass pair, the other way round */
const lpfTime = (t,W)=> (W/PI)*sincU(W*t);
/* the sine integral Si(x), the integral of sin(u)/u from 0 to x: Simpson's
   rule near the origin, the asymptotic series beyond x = 12 */
const Si = x=>{
  if(x<0) return -Si(-x);
  if(x>12){ const x2=x*x;
    return PI/2-Math.cos(x)/x*(1-2/x2+24/(x2*x2))-Math.sin(x)/x2*(1-6/x2+120/(x2*x2)); }
  const n=80, h=x/n; let s=1+sincU(x);
  for(let i=1;i<n;i++) s+=(i%2?4:2)*sincU(i*h);
  return s*h/3; };

const cl = u=>Math.max(0,Math.min(1,u));
/* a group drawn at an opacity: the faint given signal on a sketch slide, or a
   state fading in or out while a figure plays between frames */
const fade=(a,o,f)=>{ if(o<=0) return; a.raw(`<g opacity="${o.toFixed(3)}">`); f(); a.raw('</g>'); };
/* the invisible data area a sketch is drawn in */
const skArea=a=>a.raw(`<rect class="sk-area" x="${a.x0}" y="${a.y1}" width="${a.x1-a.x0}" height="${a.y0-a.y1}" fill="none"/>`);
/* the standard slide axes: one figure in the left column of a 5:7 slide */
/* Most figures here are spectra drawn about the origin, where the tick numbers
   would sit on the central peak, so the numbers stand at the left edge. */
const AX = o => P.Axes(Object.assign({w:560,h:380,pad:{l:52,r:24,t:20,b:34},xtarget:7,ytarget:3,yticksLeft:true}, o));

/* ---- everyday signals, one gallery slide at the end of each teaching
       section. The traces are schematic; each keeps the feature its section
       is about. A figure with two traces carries its legend as a third entry. */
/* In projector mode the labels are larger, and an axis name that Axes sets
   inside the data area (the zero line lies inside the range) meets the curves.
   A figure that asks for it (dropX) sets the name under the data area there:
   the lower margin is made what the name needs, and the drop, which Axes
   measures from the zero line, is solved for that margin. */
const dropX = o => {
  const L = P.labelScale(), ya = o.yr[0], yb = o.yr[1];
  if(!o.dropX || L <= 1 || !o.xlabel || !(ya <= 0 && yb >= 0)) return o;
  const h0 = P.hOverride, t = P.Axes(o); P.hOverride = h0;   /* the drawn height and top margin */
  const NB = 26*L, G = 0.8*NB + 2, Pb = Math.max((o.pad||{}).b || 40, G + 0.42*NB + 1), f = -ya/(yb - ya);
  return Object.assign({}, o, {pad:Object.assign({}, o.pad||{}, {b:Pb}), xnameDrop:G + f*(t.H - t.y1 - Pb)});
};
const EXO = o => dropX(Object.assign({w:520,h:250,pad:{l:60,r:26,t:24,b:40},ytarget:3}, o));
function realGallery(cfg){
  return { id:cfg.id, module:'M5', nav:cfg.nav, title:cfg.title, src:cfg.src,
    objective:cfg.objective, keywords:cfg.keywords,
    budget:cfg.budget||'A gallery of four everyday signals; each figure is one example.',
    slide:true, steps:cfg.notes.length-1, blocks:[
    {t:'eyebrow', text:cfg.eyebrow, src:cfg.src},
    {t:'title', text:cfg.title},
    {t:'cols', ratio:'c-8-4', fill:true, left:[
      {t:'grid', cols:2, gap:'18px 22px', items:cfg.figs.map(([svg,cap,lg,at])=>
        [{t:'fig', frame:true, svg, caption:cap}].concat(lg?[Object.assign({t:'legend', items:lg}, at?{at}:{})]:[]))}
    ], right:cfg.notes.map((n,i)=>i ? {t:'reveal', at:i, items:[n]} : n)}
  ]};
}
/* a laboratory scene: the title, then the laboratory itself */
function labScene(cfg){
  return { id:cfg.id, module:'M5', nav:'Laboratório {lab} · '+cfg.nav, title:'Laboratório {lab} — '+cfg.title, src:cfg.src,
    objective:cfg.objective, slide:true, keywords:cfg.keywords, steps:0, blocks:[
    {t:'eyebrow', text:'Laboratório interativo', src:cfg.src},
    {t:'title', text:'Laboratório {lab} · '+cfg.nav},
    {t:'lab', id:cfg.lab}
  ]};
}
/* a code page: the programs of one section, paged one at a time */
function codeScene(cfg){
  return { id:cfg.id, module:'M5', nav:'Código · '+cfg.nav, title:cfg.title, src:cfg.src,
    objective:cfg.objective, keywords:cfg.keywords,
    slide:true, steps:0, budget:'a code page: the program draws its own figure', blocks:[
    {t:'eyebrow', text:'Módulo 5 · '+cfg.eyebrow, src:cfg.src},
    {t:'title', text:cfg.title},
    {t:'raw', html:()=>CODEBANK.page(cfg.id)}
  ]};
}

Object.assign(CONTENT.GLOSS, {
  Xjw:{ s:'X(j\\omega)', d:'Transformada de Fourier de tempo contínuo de $x(t)$. É uma função complexa da frequência angular real $\\omega$, em rad/s. A letra $X$ é reservada para um sinal; $H$ é reservada para um sistema.', go:'m5-pair' },
  sincf:{ s:'\\operatorname{sinc}(\\theta)', d:'Sinc não normalizada: $\\operatorname{sinc}(\\theta)=\\sin\\theta/\\theta$, com $\\operatorname{sinc}(0)=1$ e zeros em $\\theta=\\pm\\pi,\\;\\pm2\\pi,\\;\\ldots$ Este curso não usa outra convenção.', go:'m5-rect-sinc' },
  Wband:{ s:'W', d:'Borda de uma banda passa-baixas ideal, em rad/s: a transformada vale $1$ para $|\\omega|<W$ e $0$ além disso.', go:'m5-sinc-rect' },
  wc:{ s:'\\omega_c', d:'Frequência angular da portadora de um sinal modulado em amplitude, em rad/s.', go:'m5-am' }
});

/* Small sketches for the summary and project cards. Both pages are navy, so
   they are drawn in the dark-page signal tints. */
const G = (()=>{
  const sv = b => `<svg viewBox="0 0 92 44">${b}</svg>`;
  const ln = (d,c,w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w||2}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const dot = (x,y,c) => `<circle cx="${x}" cy="${y}" r="2.4" fill="${c}"/>`;
  const st = (x,y,c,base) => ln(`M${x} ${base||40} V${y}`,c,1.8)+dot(x,y,c);
  const tr = (f,c,w,x0,x1) => ln('M'+[...Array(Math.round((x1||90)-(x0||2))+1)].map((_,i)=>{ const x=(x0||2)+i; return x+','+f(x).toFixed(1); }).join('L'),c,w||1.8);
  const imp = (x,y,c) => ln(`M${x} 40 V${y}`,c,1.8)+`<path d="M${x} ${y-2} l-3,6 h6 Z" fill="${c}"/>`;
  const box = (x,y,w,h,c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${c}" stroke-width="1.6"/>`;
  const AX='rgba(239,231,216,.30)', CY='#4FBECE', GR='#82C27B', RD='#E8785F', VI='#AC99DC', AM='#E5B255';
  const sc = u => Math.abs(u)<1e-6 ? 1 : Math.sin(u)/u;
  return {
    limit:  sv(ln('M1 40 H91',AX,1)+tr(x=>40-30*sc((x-46)/5),VI,1.2)+[-6,-4,-2,0,2,4,6].map(k=>st(46+k*6,40-30*sc(k*6/5),CY)).join('')),
    pair:   sv(ln('M1 30 H40 M52 30 H91',AX,1)+ln('M6 30 H14 V10 H30 V30 H38',CY,1.8)+tr(x=>30-18*sc((x-71)/3),GR,1.8,52,90)),
    exist:  sv(ln('M1 40 H91',AX,1)+tr(x=>40-30*Math.exp(-Math.abs(x-46)/8),RD,1.8)),
    sinc:   sv(ln('M1 30 H91',AX,1)+tr(x=>30-24*sc((x-46)/4),AM,1.8)),
    inverse:sv(ln('M1 40 H40 M52 40 H91',AX,1)+ln('M6 40 H18 V6 H26 V40 H38',CY,1.8)+tr(x=>40-12*Math.abs(sc((x-71)/9)),GR,1.8,52,90)),
    lines:  sv(ln('M1 40 H91',AX,1)+[-4,-3,-2,-1,0,1,2,3,4].map(k=>imp(46+k*10,40-(k===0?30:Math.abs(40*Math.sin(Math.PI*k/2)/(Math.PI*k))+4),k===0?AM:CY)).join('')),
    shift:  sv(ln('M1 22 H91 M46 4 V42',AX,1)+ln('M8 6 L84 38',VI,1.8)),
    conv:   sv(ln('M2 22 H24 M54 22 H70',AX,1.3)+box(24,12,30,20,AM)+tr(x=>22-8*Math.sin(x/2),CY,1.2,2,22)+tr(x=>22-4*Math.sin(x/5),GR,1.6,72,90)),
    energy: sv(ln('M1 40 H91',AX,1)+`<path d="M2 40 ${[...Array(89)].map((_,i)=>'L'+(2+i)+' '+(40-30/(1+Math.pow((i-44)/8,2))).toFixed(1)).join(' ')} L90 40 Z" fill="${AM}" fill-opacity=".35"/>`
               +tr(x=>40-30/(1+Math.pow((x-46)/8,2)),AM,1.6)),
    ode:    sv(ln('M1 40 H91',AX,1)+tr(x=>{ const t=(x-6)/12; return x<6?40:40-80*t*Math.exp(-t)/2.1; },GR,1.8)),
    clap:   sv(ln('M1 22 H91',AX,1)+tr(x=>{ const t=x-10; return t<0?22:22-16*Math.exp(-t/8)*Math.sin(t*1.4); },CY,1.4)),
    radio:  sv(tr(x=>22-12*(1+0.5*Math.cos(x/10)),AX,1)+tr(x=>22-12*(1+0.5*Math.cos(x/10))*Math.cos(x*1.3)/1.5,GR,1.3)),
    echo:   sv(ln('M1 40 H91',AX,1)+imp(20,8,CY)+imp(60,24,VI)),
    rc:     sv(ln('M1 40 H91',AX,1)+ln('M4 40 H14 V8 H90',AX,1.2)+tr(x=>x<14?40:40-32*(1-Math.exp(-(x-14)/12)),GR,1.8))
  };
})();

const SC = [

{ id:'m5-open', module:'M5', nav:'Abertura do Módulo 5', title:'Transformada de Fourier de Tempo Contínuo', src:'pp. 42–63',
  dark:true, keywords:'modulo módulo 5 transformada de fourier aperiodico aperiódico TFTC visao visão geral envoltoria envoltória espectro', steps:0, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Transformada de Fourier de tempo contínuo', src:'pp. 42–63'},
  {t:'title', level:1, text:'A Transformada de Fourier de Tempo Contínuo'},
  {t:'lede', text:'A transformada de Fourier descreve um sinal que não se repete por uma função contínua da frequência. Repita o sinal com um período e deixe o período crescer. As harmônicas se aproximam, e os coeficientes da série de Fourier se fecham sobre uma única curva: a transformada.'},
  {t:'cols', ratio:'c-6-6', left:[
    {t:'raw', html:`<div style="margin-top:16px">
      <div style="font-family:var(--mono);font-size:12.5px;letter-spacing:.14em;color:var(--slate);margin-bottom:10px">O MÓDULO INTEIRO, EM DUAS LINHAS</div></div>`},
    {t:'eq', tex:'X(j\\omega)=\\int_{-\\infty}^{\\infty}x(t)\\,e^{-j\\omega t}\\,\\d t', label:'Análise'},
    {t:'eq', tex:'x(t)=\\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}X(j\\omega)\\,e^{j\\omega t}\\,\\d\\omega', label:'Síntese'},
    {t:'note', kind:'ok', head:'Para que serve a transformada', html:'<span style="color:var(--graphite)">A convolução no tempo se torna multiplicação na frequência, para todo sinal que tem transformada. A resposta em frequência continua dizendo o que um sistema LIT faz com cada frequência.</span>'}
  ], right:[
    /* One envelope, sampled ever more finely as the period grows: T = 4, 8
       and 24. The canvas is narrower than the column, so the traces read at
       back-row size on the navy page. */
    {t:'fig', svg:()=>{
      const a=P.Axes({w:520,h:330,xr:[-9,9],yr:[-0.6,7.2],grid:false,zeroAxes:false,arrows:false,
        pad:{l:14,r:14,t:14,b:14},xticksOverride:[],yticksOverride:[]});
      a.curve(w=>rectFT(w,1)*0.55+5.4,{color:'#7FC3CE',width:2.4,n:1600,anim:{delay:0,sweep:'#D9F3F7'}});
      [[4,'#AC99DC',3.4,.5,.07],[8,'#E5B255',1.6,.9,.035]].forEach(([T,col,base,dl,sp])=>{
        const st=[]; const w0=2*PI/T;
        for(let k=-Math.floor(9/w0);k<=Math.floor(9/w0);k++) st.push([k*w0, 2*PI*aSq(k,T,1)*0.55]);
        a.curve(w=>rectFT(w,1)*0.55+base,{color:col,width:1.1,dash:'3 5',opacity:.5,n:1200});
        a.stem(st.map(([x,y])=>[x,y+base]),{color:col,r:3.2,width:1.7,showZero:true,anim:{delay:dl,step:sp,tip:true}});
      });
      const stf=[]; const w0f=2*PI/24;
      for(let k=-Math.floor(9/w0f);k<=Math.floor(9/w0f);k++) stf.push([k*w0f, 2*PI*aSq(k,24,1)*0.55]);
      a.stem(stf,{color:'#8FBF8A',r:1.8,width:1.1,showZero:true,anim:{delay:1.3,step:.015,tip:true}});
      a.curve(w=>rectFT(w,1)*0.55,{color:'#8FBF8A',width:2.2,n:1600,anim:{delay:1.8,sweep:'#E4F4E1'}});
      return a.svg(); }}
  ]}
]},

/* ======================================================= 5.1 from series to transform */

{ id:'m5-derive-1', module:'M5', nav:'Extensão periódica', title:'Extensão Periódica de um Pulso', src:'pp. 42–43',
  objective:'Construir a extensão periódica de um pulso e enunciar a condição de que a construção precisa.',
  keywords:'aperiodico aperiódico extensao extensão periodica periódica suporte T > 2T1 limite periodo período cresce deducao dedução', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Da série à transformada', src:'pp. 42–43'},
  {t:'title', text:'Extensão Periódica de um Pulso'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$x(t)$: um pulso','$\\tilde{x}(t)$ com $T=5T_1$','$\\tilde{x}(t)$ com $T=14T_1$']},
      svg:v=>{
      /* frame 0 is the pulse; frame 1 brings in the copies at T = 5, frame 2
         moves them out to T = 14 */
      const f=v?v.frame:0;
      const a=AX({xr:[-16,16],yr:[-0.3,1.75],xlabel:'t',ylabel:'\\tilde{x}(t)',yticksOverride:[0,1],xtarget:9});
      a.curve(t=>rectp(t,1),{color:C.in,n:3000});
      const near=cl(f)*(1-cl(f-1)), far=cl(f-1);
      fade(a,near,()=>{ a.curve(t=>Math.abs(t)>2?rectPer(t,5,1):NaN,{color:C.mid,n:3000});
        a.span(0,5,1.42,'T=5T_1',{color:C.coral,tex:true,fs:15}); });
      fade(a,far,()=>{ a.curve(t=>Math.abs(t)>2?rectPer(t,14,1):NaN,{color:C.mid,n:3000});
        a.span(0,14,1.42,'T=14T_1',{color:C.coral,tex:true,fs:15}); });
      a.span(-1,1,1.12,'2T_1',{color:C.coral,tex:true,fs:15});
      return a.svg(); },
      caption:'O pulso vale $1$ em $|t|<T_1$, com $T_1=1$. Suas cópias o repetem a cada $T$ segundos. Dentro de $|t|<T_1$ os dois sinais coincidem.'}
  ], right:[
    {t:'eq', tex:'\\tilde{x}(t)=\\sum_{m=-\\infty}^{\\infty}x(t-mT),\\qquad \\tilde{x}(t+T)=\\tilde{x}(t)', label:'Extensão periódica',
      note:'A extensão é periódica, então a série de Fourier do Módulo 4 se aplica a ela.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'warn', head:'Condição necessária', html:'As cópias não podem se sobrepor, então $T>2T_1$. O sinal fixa $T_1$. Só o período $T$ fica à nossa escolha.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'ok', head:'O limite', html:'Deixe $T$ crescer com o pulso central fixo. As cópias se afastam, e $\\tilde{x}(t)\\to x(t)$ em todo $t$ quando $T\\to\\infty$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'Um pulso com $T_1=2$ s se repete a cada $T$ segundos.<div class="nsep"></div>Qual período mantém as cópias separadas?',
        ask:{key:'m5-derive-1', choices:['$T=2$ s','$T=3$ s','$T=6$ s'], answer:2,
          why:'As cópias só ficam separadas para $T>2T_1=4$ s.'}}]}
  ]}
]},

{ id:'m5-derive-2', module:'M5', nav:'Coeficientes como amostras', title:'Coeficientes como Amostras de uma Curva', src:'p. 43',
  objective:'Mostrar que T·a_k é uma única função de ω, amostrada nos múltiplos de ω₀.',
  keywords:'envoltoria envoltória amostras T a_k espacamento espaçamento omega_0 deducao dedução coeficientes curva', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Da série à transformada', src:'p. 43'},
  {t:'title', text:'Coeficientes como Amostras de uma Curva'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'T', label:'$T/T_1$', min:3, max:24, step:1, v:4, show:v=>'$'+v+'$'}]},
      svg:v=>{
      const T=v?v.T:4, w0=2*PI/T, st=[];
      const a=AX({xr:[-10,10],yr:[-0.9,2.6],xlabel:'\\omega\\;(\\text{rad/s})',xpi:PI,ylabel:'Ta_k',yticksOverride:[0,1,2]});
      a.curve(w=>rectFT(w,1),{color:C.mid,width:1.8,dash:'7 6',n:1400});
      for(let k=-Math.floor(10/w0);k<=Math.floor(10/w0);k++) st.push([k*w0, T*aSq(k,T,1)]);
      a.stem(st,{color:C.in,r:T>12?2.6:3.6,showZero:true});
      return a.svg(); },
      caption:'As hastes são $Ta_k$ do trem de pulsos com $T_1=1$. Mova $T$: as hastes se aproximam sobre uma única curva.'},
    {t:'legend', items:[['in','$Ta_k$'],['mid','$X(j\\omega)$',true]]}
  ], right:[
    {t:'eq', tex:'a_k=\\frac{1}{T}\\int_{-T/2}^{T/2}\\tilde{x}(t)\\,e^{-jk\\omega_0t}\\,\\d t=\\frac{1}{T}\\int_{-\\infty}^{\\infty}x(t)\\,e^{-jk\\omega_0t}\\,\\d t',
      note:'Dentro de um período $\\tilde{x}=x$, e $x=0$ fora de $|t|<T_1$. Então os limites se abrem para todo o tempo.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'X(j\\omega)=\\int_{-\\infty}^{\\infty}x(t)\\,e^{-j\\omega t}\\,\\d t', label:'Troque $k\\omega_0$ por $\\omega$',
        note:'{{sym:Xjw|$X(j\\omega)$}} é definida para todo $\\omega$ real, não só nas harmônicas.'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', key:true, tex:'T\\,a_k=X(jk\\omega_0),\\qquad \\omega_0=\\frac{2\\pi}{T}', label:'Os coeficientes são amostras',
        note:'A curva $X$ não depende de $T$. Um $T$ maior só torna o espaçamento $\\omega_0$ menor.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'O trem de pulsos tem $T_1=1$ e período $T=8$.<div class="nsep"></div>Quanto vale $8a_0$?',
        ask:{key:'m5-derive-2', choices:['$2$','$0.25$','$16$'], answer:0,
          why:'$8a_0=X(j0)=2T_1=2$, o mesmo valor para qualquer período.'}}]}
  ]}
]},

{ id:'m5-derive-3', module:'M5', nav:'A soma vira uma integral', title:'De uma Soma a uma Integral', src:'pp. 43–44',
  objective:'Levar a soma de síntese ao limite e fazer aparecer o 1/2π de forma explícita.',
  keywords:'limite soma integral d omega fator 2 pi sintese síntese riemann deducao dedução', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Da série à transformada', src:'pp. 43–44'},
  {t:'title', text:'De uma Soma a uma Integral'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'T', label:'$T/T_1$', min:3, max:24, step:1, v:6, show:v=>'$'+v+'$'}]},
      svg:v=>{
      const T=v?v.T:6, w0=2*PI/T;
      const a=AX({xr:[-9,9],yr:[-0.85,2.6],xlabel:'\\omega\\;(\\text{rad/s})',xpi:PI,ylabel:'X(j\\omega)',yticksOverride:[0,1,2]});
      for(let k=-Math.floor(9/w0);k<=Math.floor(9/w0);k++){
        const wv=k*w0, hv=rectFT(wv,1);
        a.rect(wv-w0/2,0,wv+w0/2,hv,{fill:C.in+'2E',stroke:C.in,width:1});
      }
      a.curve(w=>rectFT(w,1),{color:C.mid,width:2.4,n:1400});
      return a.svg(); },
      caption:'Cada faixa tem altura $X(jk\\omega_0)$ e largura $\\omega_0$. Mova $T$: à medida que a largura diminui, as faixas preenchem a área sob a curva.'},
    {t:'legend', items:[['in','$X(jk\\omega_0)\\,\\omega_0$'],['mid','$X(j\\omega)$']]}
  ], right:[
    {t:'eq', tex:'\\tilde{x}(t)=\\sum_{k=-\\infty}^{\\infty}a_k\\,e^{jk\\omega_0t}=\\sum_{k=-\\infty}^{\\infty}\\frac{1}{T}\\,X(jk\\omega_0)\\,e^{jk\\omega_0t}',
      note:'Substitua $a_k=\\tfrac{1}{T}X(jk\\omega_0)$ na equação de síntese do Módulo 4.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\tilde{x}(t)=\\frac{1}{2\\pi}\\sum_{k=-\\infty}^{\\infty}X(jk\\omega_0)\\,e^{jk\\omega_0t}\\,\\omega_0', label:'Escreva $1/T=\\omega_0/2\\pi$',
        note:'Isto é exato. Cada termo agora carrega a largura $\\omega_0$, então a soma é uma soma de Riemann.'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', key:true, tex:'x(t)=\\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}X(j\\omega)\\,e^{j\\omega t}\\,\\d\\omega', label:'Faça $T\\to\\infty$: a equação de síntese',
        note:'$\\tilde{x}\\to x$, a largura $\\omega_0$ vira $\\d\\omega$, e a soma vira uma integral. O $1/2\\pi$ veio de $1/T=\\omega_0/2\\pi$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'Um aluno omite o $1/2\\pi$ da equação de síntese.<div class="nsep"></div>Qual o tamanho do sinal reconstruído?',
        ask:{key:'m5-derive-3', choices:['$2\\pi$ vezes maior','$2\\pi$ vezes menor','correto'], answer:0,
          why:'Sem o fator, todo valor de $x(t)$ fica multiplicado por $2\\pi$.'}}]}
  ]}
]},

{ id:'m5-pair', module:'M5', nav:'Análise e síntese', title:'O Par de Transformadas de Fourier', src:'p. 44',
  objective:'Nomear corretamente as duas equações e dizer o que cada uma faz.',
  keywords:'equacao equação de analise análise sintese síntese par transformada direta inversa sentido nomenclatura', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Da série à transformada', src:'p. 44'},
  {t:'title', text:'O Par de Transformadas de Fourier'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>P.blocks({w:560,h:380,items:[
      {t:'box',x:24,y:70,w:176,h:74,label:'x(t)',tex:true,fs:22,color:C.in},
      {t:'box',x:360,y:70,w:176,h:74,label:'X(j\\omega)',tex:true,fs:22,color:C.mid},
      {t:'arrow',x1:200,y1:92,x2:360,y2:92,label:'\\text{análise}',tex:true,color:C.coral},
      {t:'line',d:'M360,124 L210,124',color:C.slate},
      {t:'line',d:'M200,124 l10,-5 v10 Z',color:C.slate},
      {t:'text',x:280,y:160,label:'\\text{síntese}',tex:true,fs:17,color:C.slate},
      {t:'text',x:280,y:250,label:'\\text{integre em }t\\;\\Rightarrow\\;\\text{uma função de }\\omega',tex:true,fs:17,color:C.coral},
      {t:'text',x:280,y:310,label:'\\text{integre em }\\omega\\;\\Rightarrow\\;\\text{uma função de }t',tex:true,fs:17,color:C.slate}
    ]}), caption:'O par é escrito $x(t)\\leftrightarrow X(j\\omega)$. Cada equação elimina a variável em que integra.'}
  ], right:[
    {t:'eq', tex:'X(j\\omega)=\\int_{-\\infty}^{\\infty}x(t)\\,e^{-j\\omega t}\\,\\d t', label:'Análise · a transformada de Fourier',
      note:'Entra um sinal e sai um espectro. O expoente leva o sinal de menos.'},
    {t:'eq', tex:'x(t)=\\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}X(j\\omega)\\,e^{j\\omega t}\\,\\d\\omega', label:'Síntese · a transformada inversa',
      note:'Entra um espectro e sai um sinal. O expoente é positivo, e o $1/2\\pi$ fica aqui.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'warn', head:'Minúscula e maiúscula', html:'A letra minúscula nomeia o sinal e recebe $t$. A letra maiúscula nomeia seu espectro e recebe $j\\omega$. $X$ é o espectro de um sinal; $H$ é a resposta de um sistema.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'Um aluno escreve $x(t)=\\int_{-\\infty}^{\\infty}X(j\\omega)\\,e^{-j\\omega t}\\,\\d\\omega$.<div class="nsep"></div>Quantos erros a linha contém?',
        ask:{key:'m5-pair', choices:['nenhum','um','dois'], answer:2,
          why:'Falta o fator $1/2\\pi$, e o expoente deve ser $+j\\omega t$.'}}]}
  ]}
]},

{ id:'m5-exist', module:'M5', nav:'Condições de existência', title:'Existência da Transformada', src:'p. 44',
  objective:'Enunciar separadamente as duas condições de existência e mostrar que nenhuma implica a outra.',
  keywords:'existencia existência quadrado integravel integrável dirichlet absolutamente integravel integrável condicoes condições suficientes necessarias necessárias', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Da série à transformada', src:'p. 44'},
  {t:'title', text:'Existência da Transformada'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$\\sin t/t$: energia finita, área infinita','$1/\\sqrt{t}$ em $0<t<1$: área finita, energia infinita']},
      svg:v=>{
      /* the two counterexamples, one on each frame, cross-faded */
      const f=cl(v?v.frame:0);
      if(f<0.5){
        const a=AX({xr:[-22,22],yr:[-0.4,1.3],xlabel:'t',ylabel:'x(t)',xtarget:9});
        fade(a,1-2*f,()=>a.curve(t=>sincU(t),{color:C.in,n:3000}));
        return a.svg();
      }
      const a=AX({xr:[-0.3,1.5],yr:[-0.8,7.5],xlabel:'t',ylabel:'x(t)',xtarget:6,ytarget:4});
      fade(a,2*f-1,()=>{ a.area(t=>(t>0.018&&t<1)?1/Math.sqrt(t):0,0.018,1,{color:C.err+'24'});
        a.curve(t=>(t>0.018&&t<1)?1/Math.sqrt(t):(t<=0||t>=1?0:NaN),{color:C.err,n:3000}); });
      return a.svg(); },
      caption:'$\\sin t/t$ decai como $1/|t|$: seu quadrado é integrável e seu módulo não é. $1/\\sqrt{t}$ tem área $2$, mas seu quadrado $1/t$ não tem área finita.'}
  ], right:[
    {t:'note', kind:'def', head:'Condição A · energia finita', html:'Se $\\int_{-\\infty}^{\\infty}|x(t)|^{2}\\,\\d t<\\infty$, então $X(j\\omega)$ existe.'},
    {t:'note', kind:'def', head:'Condição B · Dirichlet', html:'Se $\\int_{-\\infty}^{\\infty}|x(t)|\\,\\d t<\\infty$, e $x$ tem um número finito de extremos e de saltos finitos em todo intervalo finito, então $X(j\\omega)$ existe.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'err', head:'Unidas por “ou”', html:'Cada condição basta sozinha, e nenhuma implica a outra. A figura mostra um sinal para cada caso.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x(t)=e^{-2t}u(t)$.<div class="nsep"></div>Que condições ele satisfaz?',
        ask:{key:'m5-exist', choices:['só A','só B','ambas'], answer:2,
          why:'Sua área é $1/2$ e sua energia é $1/4$. As duas são finitas.'}}]}
  ]}
]},

{ id:'m5-gibbs', module:'M5', nav:'Convergência num salto', title:'Convergência num Salto', src:'p. 44',
  objective:'Mostrar o que a integral de síntese dá num salto quando é cortada numa borda da banda W.',
  keywords:'fenomeno fenômeno de gibbs convergencia convergência salto descontinuidade ponto medio médio sobressinal 1.09 integral de sintese síntese truncada ondulacoes ondulações energia do erro', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Da série à transformada', src:'p. 44'},
  {t:'title', text:'Convergência num Salto'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'W', label:'$W$', min:4, max:60, step:1, v:12, show:v=>'$'+v+'$ rad/s'}]},
      svg:v=>{
      const W=v?v.W:12;
      const a=AX({xr:[-2.5,2.5],yr:[-0.3,1.45],xlabel:'t\\;(\\text{s})',ylabel:'\\text{amplitude}',yticksOverride:[0,0.5,1],xtarget:6});
      a.hline(1.0895,{color:C.coral});
      a.note(-2.4,1.0895,'1.09',{tex:true,fs:15,color:C.coral,dy:-12});
      a.curve(t=>rectp(t,1),{color:C.in,dash:'9 6',n:2400});
      a.curve(t=>(Si(W*(t+1))-Si(W*(t-1)))/PI,{color:C.out,n:3000});
      return a.svg(); },
      caption:'Aumente $W$: as ondulações se concentram junto aos saltos em $t=\\pm1$, e o primeiro pico se estabiliza perto de $1.09$.'},
    {t:'legend', items:[['in','$x(t)$',true],['out','$x_W(t)$']]}
  ], right:[
    {t:'eq', tex:'x_W(t)=\\frac{1}{2\\pi}\\int_{-W}^{W}\\frac{2\\sin\\omega}{\\omega}\\,e^{j\\omega t}\\,\\d\\omega', label:'Corte a integral de síntese',
      note:'$x(t)=1$ para $|t|<1$ e $0$ nos demais pontos, então $X(j\\omega)=2\\sin\\omega/\\omega$. Só a banda $|\\omega|<W$ é mantida.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'ok', head:'O que converge', html:'Quando $W\\to\\infty$, $x_W(t)\\to x(t)$ em todo $t$, exceto $t=\\pm1$. Num salto, tende a $\\tfrac12$, o ponto médio do salto. A energia do erro $x-x_W$ tende a $0$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'warn', head:'O sobressinal não diminui', html:'Perto de cada salto, o primeiro pico tende a cerca de $1.09$ à medida que $W$ cresce. Um $W$ maior só aproxima o pico do salto, a cerca de $\\pi/W$ dele. As somas parciais de uma série de Fourier se comportam da mesma forma.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'A borda da banda sobe de $W=20$ para $W=200$ rad/s.<div class="nsep"></div>Qual é agora o maior valor de $x_W(t)$?',
        ask:{key:'m5-gibbs', choices:['cerca de $1.09$','cerca de $1.009$','exatamente $1$'], answer:0,
          why:'Para $W$ grande a altura do pico tende a cerca de $1.09$; só a distância até o salto diminui.'}}]}
  ]}
]},

{ id:'m5-limit', module:'M5', nav:'Transformadas que são impulsos', title:'Transformadas no Limite', src:'pp. 44–45',
  objective:'Explicar em que sentido uma constante ou um sinal periódico tem transformada.',
  keywords:'sentido de limite espectro impulsivo constante periodico periódico exponencial complexa generalizada', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Da série à transformada', src:'pp. 44–45'},
  {t:'title', text:'Transformadas no Limite'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'a', label:'$a$', min:0.1, max:1.5, step:0.05, v:1, show:v=>'$'+(Math.round(v*100)/100)+'$'}]},
      svg:v=>{
      const av=v?v.a:1;
      const a=AX({xr:[-6,6],yr:[-1.5,21],xlabel:'\\omega\\;(\\text{rad/s})',xpi:PI/2,ylabel:'X(j\\omega)',yticksOverride:[0,5,10,15,20]});
      a.area(w=>2*av/(av*av+w*w),-6,6,{color:C.in+'24',n:900});
      a.curve(w=>2*av/(av*av+w*w),{color:C.in,n:2400});
      return a.svg(); },
      caption:'A transformada de $e^{-a|t|}$ é $2a/(a^{2}+\\omega^{2})$. Diminua $a$: a curva fica alta e estreita, e sua área continua $2\\pi$.'}
  ], right:[
    {t:'note', kind:'def', head:'Nenhuma condição vale', html:'Uma constante, uma exponencial complexa e um sinal periódico têm energia infinita e área infinita. Mesmo assim, cada um tem um espectro.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'e^{-a|t|}\\;\\longleftrightarrow\\;\\frac{2a}{a^{2}+\\omega^{2}}\\quad\\xrightarrow{\\;a\\to0\\;}\\quad 1\\;\\longleftrightarrow\\;2\\pi\\delta(\\omega)', label:'Tome um limite',
        note:'O sinal se achata até a constante $1$. A curva mantém área $2\\pi$ enquanto se estreita, então seu limite é um impulso de peso $2\\pi$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'ok', head:'Existe no sentido de limite', html:'Esta transformada é um impulso. Como $\\delta(t)$, ela é definida pelo que faz dentro de uma integral. Todas as propriedades deste módulo continuam valendo para ela.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$X(j\\omega)=2a/(a^{2}+\\omega^{2})$ com $a=0.5$.<div class="nsep"></div>Quanto vale o pico $X(j0)$?',
        ask:{key:'m5-limit', choices:['$4$','$2$','$1$'], answer:0,
          why:'$X(j0)=2a/a^{2}=2/a=4$.'}}]}
  ]}
]},

realGallery({ id:'m5-real-transform', nav:'Eventos únicos ao nosso redor',
  title:'Eventos Únicos ao Nosso Redor', eyebrow:'Módulo 5 · Da série à transformada', src:'pp. 42–45',
  objective:'Ver sinais do dia a dia que acontecem uma vez e nunca se repetem.',
  keywords:'exemplos flash de camera câmera palma tempestade chuva evento unico único aperiodico aperiódico energia finita espectro continuo contínuo',
  figs:[
    [()=>{ const a=P.Axes(EXO({xr:[-2,2],yr:[-0.2,1.3],xlabel:'t\\;(\\text{ms})',ylabel:'I(t)\\;(\\text{kcd})',yticksOverride:[0,1],yticksLeft:true}));
      a.curve(t=>Math.abs(t)<0.5?1:0,{color:C.in,n:2400});
      return a.svg(); }, 'Um flash de câmera, um único pulso de luz: $I(t)=1$ kcd para $|t|<0.5$ ms.'],
    [()=>{ const a=P.Axes(EXO({xr:[-2,20],yr:[-1.1,1.1],xlabel:'t\\;(\\text{ms})',ylabel:'p(t)\\;(\\text{Pa})',xstep:5}));
      a.curve(t=>t<0?0:Math.exp(-t/4)*Math.sin(2*PI*0.4*t),{color:C.in,n:2400});
      return a.svg(); }, 'Uma palma: $p(t)=e^{-t/4}\\sin(2\\pi\\,0.4\\,t)\\,u(t)$ Pa, com $t$ em ms.'],
    [()=>{ const a=P.Axes(EXO({xr:[-1,12],yr:[0,34],xlabel:'n\\;(\\text{dia})',ylabel:'r[n]\\;(\\text{mm})',xstep:2}));
      a.stem(D(n=>30*Math.pow(0.5,n),0,11),{color:C.in,r:3});
      return a.svg(); }, 'Chuva de uma tempestade: $r[n]=30(0.5)^{n}u[n]$ mm no dia $n$.'],
    [()=>{ const a=P.Axes(EXO({xr:[-1,25],yr:[0,1100],xlabel:'n\\;(\\text{h})',ylabel:'v[n]',xstep:6}));
      a.stem(D(n=>(n>=8&&n<=16)?1000-250*Math.abs(n-12):0,0,24),{color:C.in,r:3});
      return a.svg(); }, 'Visitantes por hora numa feira de um dia: $v[n]=1000-250|n-12|$ para $8\\le n\\le16$.']
  ],
  notes:[
    {t:'note', kind:'def', head:'Acontece uma vez', html:'Nenhum destes sinais se repete. Cada um tem energia finita, e seu espectro é uma função contínua da frequência, não um conjunto de raias.'},
    {t:'note', kind:'warn', head:'Por que isso importa', html:'Um sinal que acontece uma vez é o limite de um trem de pulsos cujo período cresce. Então a série de Fourier do Módulo 4 ainda o descreve, com o espaçamento entre as raias reduzido a zero.'}
  ]}),

labScene({ id:'m5-lab-u', lab:'U', nav:'Da série à transformada', title:'Do Espectro de Raias à Transformada', src:'pp. 42–44',
  objective:'Deixar crescer o período de um trem de pulsos e observar os coeficientes escalados se fecharem sobre a transformada.',
  keywords:'laboratorio laboratório periodo período cresce coeficientes amostras envoltoria envoltória transformada limite soma de riemann sintese síntese' }),

codeScene({ id:'m5-code-transform', nav:'Da série à transformada', title:'A Transformada em Código', src:'pp. 42–45', eyebrow:'Da série à transformada em código',
  objective:'Construir a transformada como limite de uma série em MATLAB e em Python, e prever cada resultado antes de executar.',
  keywords:'codigo código matlab python transformada de fourier limite coeficientes amostras integral de analise análise numerica numérica executar' }),


/* ======================================================= 5.2 the standard pairs */

{ id:'m5-ex-delta', module:'M5', nav:'Exemplo resolvido · o impulso', title:'Transformada de um Impulso', src:'p. 44',
  objective:'Transformar δ(t) e δ(t−t₀) e ler a magnitude e a fase.',
  keywords:'exemplo resolvido impulso delta peneiramento espectro plano fase linear deslocamento', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Exemplo resolvido', src:'p. 44'},
  {t:'title', text:'Transformada de um Impulso'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$\\delta(t)$: fase $0$','$\\delta(t-t_0)$: fase $-\\omega t_0$']},
      svg:v=>{
      /* the phase line turns from slope 0 to slope -t0 = -1 */
      const f=cl(v?v.frame:0);
      const a=AX({xr:[-3,3],yr:[-3.6,3.6],xlabel:'\\omega\\;(\\text{rad/s})',xpi:PI/4,ylabel:'\\angle X(j\\omega)\\;(\\text{rad})',yticksOverride:[-3,-2,-1,1,2,3]});
      a.curve(w=>-f*w,{color:C.mid,n:600});
      return a.svg(); },
      caption:'A fase da transformada, com $t_0=1$ s. A magnitude vale $1$ em todas as frequências nos dois casos.'}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$x(t)=\\delta(t)$, e depois $x(t)=\\delta(t-t_0)$ com $t_0$ um instante fixo.<div class="nsep"></div>Quanto vale $|X(j\\omega)|$ para o impulso deslocado?',
      ask:{key:'m5-ex-delta', choices:['$1$','$t_0$','$e^{-t_0}$'], answer:0}},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Método', html:'<ol class="steps"><li>Substitua o sinal na equação de análise.</li><li>Use a propriedade de peneiramento do Módulo 1.</li></ol>'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', key:true, tex:'\\begin{aligned}\\mathcal{F}\\{\\delta(t)\\}&=\\int_{-\\infty}^{\\infty}\\delta(t)\\,e^{-j\\omega t}\\,\\d t=e^{-j\\omega\\cdot0}=1\\\\\\mathcal{F}\\{\\delta(t-t_0)\\}&=e^{-j\\omega t_0}\\end{aligned}', label:'Solução',
        note:'O peneiramento calcula $e^{-j\\omega t}$ no instante do impulso. $|e^{-j\\omega t_0}|=1$, e a fase é $-\\omega t_0$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'warn', head:'O que um deslocamento faz', html:'Deslocar um sinal no tempo não muda nenhuma magnitude. Gira cada componente de frequência por um ângulo proporcional à sua frequência.'}]}
  ]}
]},

{ id:'m5-ex-expw', module:'M5', nav:'Exemplo resolvido · uma única frequência', title:'Transformada de uma Exponencial Complexa', src:'p. 45',
  objective:'Inverter 2πδ(ω−ω₀) e mostrar por que o 2π faz parte da resposta.',
  keywords:'exemplo resolvido transformada inversa impulso na frequencia frequência exponencial complexa peso 2 pi', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Exemplo resolvido', src:'p. 45'},
  {t:'title', text:'Transformada de uma Exponencial Complexa'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=AX({xr:[-3,3],yr:[-0.5,8.2],xlabel:'\\omega\\;(\\text{rad/s})',xpi:PI/4,ylabel:'X(j\\omega)',yticksOverride:[0,2,4,6]});
      a.impulse(1,2*PI,{color:C.in,labelText:'6.28'});
      return a.svg(); },
      caption:'Um impulso em $\\omega_0=1$ rad/s, de peso $2\\pi$. O espectro é zero em todas as outras frequências.'}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$X(j\\omega)=2\\pi\\,\\delta(\\omega-\\omega_0)$.<div class="nsep"></div>Quanto vale $|x(t)|$?',
      ask:{key:'m5-ex-expw', choices:['$1$','$2\\pi$','$1/2\\pi$'], answer:0}},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Método', html:'<ol class="steps"><li>Substitua o espectro na equação de síntese.</li><li>Aplique o peneiramento, desta vez na variável $\\omega$.</li></ol>'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', key:true, tex:'x(t)=\\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}2\\pi\\,\\delta(\\omega-\\omega_0)\\,e^{j\\omega t}\\,\\d\\omega=e^{j\\omega_0t}', label:'Solução',
        note:'O $2\\pi$ do peso cancela o $1/2\\pi$ da síntese. Então $e^{j\\omega_0t}\\leftrightarrow2\\pi\\delta(\\omega-\\omega_0)$ e, em $\\omega_0=0$, $1\\leftrightarrow2\\pi\\delta(\\omega)$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'err', head:'Um impulso de peso 1', html:'$X(j\\omega)=\\delta(\\omega-\\omega_0)$ dá $\\tfrac{1}{2\\pi}e^{j\\omega_0t}$, não uma exponencial unitária. O fator define a amplitude.'}]}
  ]}
]},

{ id:'m5-ex-exp', module:'M5', nav:'Exemplo resolvido · exponencial unilateral', title:'Transformada da Exponencial Unilateral', src:'p. 45',
  objective:'Transformar a exponencial decrescente e dizer onde a > 0 é necessário.',
  keywords:'exemplo resolvido exponencial unilateral decaimento 1/(a+jw) condicao condição de convergencia convergência', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Exemplo resolvido', src:'p. 45'},
  {t:'title', text:'Transformada da Exponencial Unilateral'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'a', label:'$a$', min:0.2, max:5, step:0.1, v:1, show:v=>'$'+(Math.round(v*10)/10)+'$'}]},
      svg:v=>{
      const av=v?v.a:1;
      const a=AX({xr:[-1,8],yr:[-0.15,1.3],xlabel:'t\\;(\\text{s})',ylabel:'x(t)',yticksOverride:[0,0.5,1]});
      a.curve(t=>t<0?0:Math.exp(-av*t),{color:C.in,n:2400});
      return a.svg(); },
      caption:'O sinal $e^{-at}u(t)$. Começa em $1$ e decai mais rápido para um $a$ maior.'}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$x(t)=e^{-at}u(t)$, com $a$ uma constante real.<div class="nsep"></div>Para quais $a$ existe $X(j\\omega)$?',
      ask:{key:'m5-ex-exp', choices:['$a>0$','$a\\ge0$','todo $a$'], answer:0}},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Método', html:'<ol class="steps"><li>O degrau faz $x=0$ para $t<0$, então integre de $0$ a $\\infty$.</li><li>Calcule a primitiva nos dois limites.</li></ol>'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', tex:'X(j\\omega)=\\int_{0}^{\\infty}e^{-(a+j\\omega)t}\\,\\d t=\\left[\\frac{-e^{-(a+j\\omega)t}}{a+j\\omega}\\right]_{0}^{\\infty}=0-\\frac{-1}{a+j\\omega}', label:'A integral',
        note:'$|e^{-j\\omega t}|=1$, então o limite superior é decidido por $e^{-at}$. Ele tende a $0$ só quando $a>0$.'}]},
    {t:'reveal', at:3, items:[
      {t:'eq', key:true, tex:'e^{-at}u(t)\\;\\longleftrightarrow\\;\\frac{1}{a+j\\omega},\\qquad a>0', label:'Solução',
        note:'Para $a\\le0$ a integral não converge. Escreva $a>0$ junto com o resultado sempre.'}]}
  ]}
]},

{ id:'m5-ex-exp-b', module:'M5', nav:'Exponencial · a magnitude', title:'Magnitude da Transformada da Exponencial', src:'p. 45',
  objective:'Ler a magnitude de 1/(a+jω) e conferir seu pico.',
  keywords:'espectro de magnitude 1/sqrt(a^2+w^2) pico 1/a taxa de decaimento largura', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Exemplo resolvido', src:'p. 45'},
  {t:'title', text:'Magnitude da Transformada da Exponencial'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'a', label:'$a$', min:0.2, max:5, step:0.1, v:1, show:v=>'$'+(Math.round(v*10)/10)+'$'}]},
      svg:v=>{
      const av=v?v.a:1;
      const a=AX({xr:[-6,6],yr:[-0.25,5.4],xlabel:'\\omega\\;(\\text{rad/s})',xpi:PI/2,ylabel:'|X(j\\omega)|',yticksOverride:[0,1,2,3,4,5]});
      a.curve(w=>1/Math.hypot(av,w),{color:C.in,n:1600});
      a.point(0,1/av,{color:C.coral,r:4.4});
      return a.svg(); },
      caption:'$|X(j\\omega)|$ para $e^{-at}u(t)$. O ponto marcado é o pico $1/a$. Diminua $a$ e a curva fica alta e estreita.'}
  ], right:[
    {t:'eq', tex:'|X(j\\omega)|=\\frac{1}{|a+j\\omega|}=\\frac{1}{\\sqrt{a^{2}+\\omega^{2}}}', label:'Magnitude',
      note:'O maior valor está em $\\omega=0$, onde $|X(j0)|=1/a$. A curva cai a zero à medida que $|\\omega|$ cresce.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Verificação', html:'Para $a=0.2$, $1$ e $5$ o pico $1/a$ vale $5$, $1$ e $0.2$. Leve o controle a cada valor e leia o pico.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'warn', head:'Leitura', html:'Um $a$ pequeno decai devagar no tempo e dá um espectro alto e estreito. Um $a$ grande decai rápido e dá um espectro baixo e largo.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x(t)=e^{-2t}u(t)$.<div class="nsep"></div>Quanto vale $|X(j2)|$?',
        ask:{key:'m5-ex-exp-b', choices:['$1/(2\\sqrt2)$','$1/4$','$1/2$'], answer:0,
          why:'$|X(j2)|=1/\\sqrt{4+4}=1/(2\\sqrt2)\\approx0.354$.'}}]}
  ]}
]},

{ id:'m5-ex-exp-phase', module:'M5', nav:'Exponencial · a fase', title:'Fase da Transformada da Exponencial', src:'p. 45',
  objective:'Deduzir a fase com seu sinal de menos e conferi-la com o gráfico.',
  keywords:'fase arctan sinal de menos angulo ângulo de um quociente erro de subtracao subtração exemplo resolvido', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Exemplo resolvido', src:'p. 45'},
  {t:'title', text:'Fase da Transformada da Exponencial'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'a', label:'$a$', min:0.2, max:5, step:0.1, v:1, show:v=>'$'+(Math.round(v*10)/10)+'$'}]},
      svg:v=>{
      const av=v?v.a:1;
      const a=AX({xr:[-8,8],yr:[-1.9,1.9],xlabel:'\\omega\\;(\\text{rad/s})',xpi:PI,ylabel:'\\angle X(j\\omega)\\;(\\text{rad})',
        yticksOverride:[-1.5708,-0.7854,0.7854,1.5708],ytickfmt:v=>v.toFixed(2)});
      a.curve(w=>-Math.atan(w/av),{color:C.in,n:1600});
      a.point(1,-Math.atan(1/av),{color:C.coral,r:4.4});
      return a.svg(); },
      caption:'A fase de $1/(a+j\\omega)$ cai de $+\\pi/2$ a $-\\pi/2$. Uma curva crescente seria $+\\tan^{-1}(\\omega/a)$, a fase de $a+j\\omega$. O ponto marca $\\omega=1$.'}
  ], right:[
    {t:'eq', tex:'\\angle X(j\\omega)=\\angle1-\\angle(a+j\\omega)=0-\\tan^{-1}\\!\\left(\\frac{\\omega}{a}\\right)', label:'Ângulo de um quociente',
      note:'O ângulo de um quociente é o ângulo do numerador menos o ângulo do denominador. Escreva os dois, mesmo quando um deles é zero.'},
    {t:'reveal', at:1, items:[
      {t:'eq', key:true, tex:'\\angle X(j\\omega)=-\\tan^{-1}\\!\\left(\\frac{\\omega}{a}\\right)', label:'Solução'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'err', head:'O sinal de menos perdido', html:'$\\tan^{-1}(\\omega/a)$ sozinho é a fase de $a+j\\omega$, não de seu inverso. Em $a=1$, $\\omega=1$ a fase é $-\\pi/4$, não $+\\pi/4$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$a=1$ e $\\omega=\\sqrt3$ rad/s.<div class="nsep"></div>Quanto vale $\\angle X(j\\omega)$?',
        ask:{key:'m5-ex-exp-phase', choices:['$-\\pi/3$','$+\\pi/3$','$-\\pi/6$'], answer:0,
          why:'$\\tan^{-1}\\sqrt3=\\pi/3$, e o inverso leva o sinal de menos.'}}]}
  ]}
]},

{ id:'m5-ex-twosided', module:'M5', nav:'Exemplo resolvido · exponencial bilateral', title:'Transformada da Exponencial Bilateral', src:'p. 46',
  objective:'Transformar a exponencial bilateral e relacionar a simetria par a uma transformada real.',
  keywords:'exemplo resolvido exponencial bilateral sinal par transformada real 2a/(a^2+w^2)', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Exemplo resolvido', src:'p. 46'},
  {t:'title', text:'Transformada da Exponencial Bilateral'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=AX({xr:[-6,6],yr:[-0.3,4.6],xlabel:'\\omega\\;(\\text{rad/s})',xpi:PI/2,ylabel:'X(j\\omega)',yticksOverride:[0,0.4,2,4]});
      [[0.5,C.in],[1,C.mid],[5,C.out]].forEach(([av,col])=>{
        a.curve(w=>2*av/(av*av+w*w),{color:col,n:2400}); a.point(0,2/av,{color:C.coral,r:4}); });
      return a.svg(); },
      caption:'A transformada para $a=0.5$, $1$ e $5$. Os picos marcados são $X(j0)=2/a$: $4$, $2$ e $0.4$.'},
    {t:'legend', items:[['in','$a=0.5$'],['mid','$a=1$'],['out','$a=5$']]}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$x(t)=e^{-a|t|}$ com $a>0$.<div class="nsep"></div>$X(j\\omega)$ é real?',
      ask:{key:'m5-ex-twosided', choices:['sim','não'], answer:0}},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Método', html:'<ol class="steps"><li>Divida a integral em $t=0$, onde $|t|$ muda de fórmula.</li><li>Integre cada metade e depois some as duas frações.</li></ol>'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', tex:'X(j\\omega)=\\int_{-\\infty}^{0}e^{at}e^{-j\\omega t}\\,\\d t+\\int_{0}^{\\infty}e^{-at}e^{-j\\omega t}\\,\\d t=\\frac{1}{a-j\\omega}+\\frac{1}{a+j\\omega}', label:'Duas metades',
        note:'Na metade esquerda $|t|=-t$, então o expoente é $+at$.'}]},
    {t:'reveal', at:3, items:[
      {t:'eq', key:true, tex:'e^{-a|t|}\\;\\longleftrightarrow\\;\\frac{2a}{a^{2}+\\omega^{2}},\\qquad a>0', label:'Solução',
        note:'As partes imaginárias se cancelam. Um sinal real e par tem transformada real e par.'}]}
  ]}
]},

{ id:'m5-rect-sinc', module:'M5', nav:'Pulso retangular', title:'Transformada do Pulso Retangular', src:'pp. 46–47',
  objective:'Transformar o pulso retangular e escrever o resultado com a convenção de sinc do curso.',
  keywords:'pulso retangular sinc nao não normalizada convencao convenção 2 T1 sin(wT1)/w exemplo resolvido', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Exemplo resolvido', src:'pp. 46–47'},
  {t:'title', text:'Transformada do Pulso Retangular'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'T1', label:'$T_1$', min:0.25, max:3, step:0.25, v:1, show:v=>'$'+v+'$ s'}]},
      svg:v=>{
      const T1=v?v.T1:1;
      const a=AX({xr:[-12,12],yr:[-1.6,6.4],xlabel:'\\omega\\;(\\text{rad/s})',xpi:PI,ylabel:'X(j\\omega)',yticksOverride:[-1,0,2,4,6]});
      a.curve(w=>rectFT(w,T1),{color:C.in,n:2400});
      a.point(0,2*T1,{color:C.coral,r:4.4});
      return a.svg(); },
      caption:'$X(j\\omega)$ para o pulso de meia largura $T_1$. O ponto marca o pico $2T_1$. Os lóbulos laterais são negativos alternadamente.'}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$x(t)=1$ para $|t|<T_1$ e $0$ caso contrário.<div class="nsep"></div>Quanto vale $X(j0)$?',
      ask:{key:'m5-rect-sinc', choices:['$2T_1$','$T_1$','$1$'], answer:0}},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Método', html:'<ol class="steps"><li>Integre $e^{-j\\omega t}$ de $-T_1$ a $T_1$.</li><li>Use $e^{j\\theta}-e^{-j\\theta}=2j\\sin\\theta$.</li></ol>'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', tex:'X(j\\omega)=\\int_{-T_1}^{T_1}e^{-j\\omega t}\\,\\d t=\\left[\\frac{e^{-j\\omega t}}{-j\\omega}\\right]_{-T_1}^{T_1}=\\frac{e^{j\\omega T_1}-e^{-j\\omega T_1}}{j\\omega}', label:'A integral'}]},
    {t:'reveal', at:3, items:[
      {t:'eq', key:true, tex:'X(j\\omega)=\\frac{2\\sin(\\omega T_1)}{\\omega}=2T_1\\operatorname{sinc}(\\omega T_1)', label:'Solução',
        note:'O $j$ se cancela, então a transformada é real. Aqui $\\operatorname{sinc}(\\theta)=\\sin\\theta/\\theta$, e $X(j0)=2T_1$ por l’Hôpital.'}]}
  ]}
]},

{ id:'m5-rect-sinc-b', module:'M5', nav:'A convenção da sinc', title:'A Convenção da Sinc', src:'pp. 46–47',
  objective:'Fixar a sinc não normalizada usada no curso e distingui-la da normalizada.',
  keywords:'sinc convencao convenção nao não normalizada normalizada zeros inteiros multiplos múltiplos de pi argumento', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Os pares básicos', src:'pp. 46–47'},
  {t:'title', text:'A Convenção da Sinc'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=AX({xr:[-10,10],yr:[-0.4,1.3],xlabel:'\\theta',xpi:PI,ylabel:'\\text{valor}',yticksOverride:[0,0.5,1]});
      a.curve(th=>sincU(th),{color:C.in,n:2400});
      a.curve(th=>sincU(PI*th),{color:C.mid,dash:'9 6',n:2400});
      return a.svg(); },
      caption:'As duas convenções no mesmo eixo. A sinc do curso é zero em $\\theta=\\pm\\pi,\\pm2\\pi,\\dots$; a normalizada é zero nos inteiros não nulos.'},
    {t:'legend', items:[['in','$\\operatorname{sinc}(\\theta)=\\sin\\theta/\\theta$'],['mid','$\\sin(\\pi\\theta)/(\\pi\\theta)$',true]]}
  ], right:[
    {t:'note', kind:'def', head:'Neste curso', html:'$\\operatorname{sinc}(\\theta)=\\sin\\theta/\\theta$, a sinc <b>não normalizada</b>, com $\\operatorname{sinc}(0)=1$. O par do pulso fica $2T_1\\operatorname{sinc}(\\omega T_1)$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'warn', head:'A outra convenção', html:'Programas e muitos livros usam $\\sin(\\pi\\theta)/(\\pi\\theta)$. Ali o mesmo par é escrito com o argumento $\\omega T_1/\\pi$. Nunca copie um argumento de uma convenção para a outra.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Verificação', html:'$X(j0)=2T_1$. Para $T_1=1$, $5$ e $10$ o pico vale $2$, $10$ e $20$, em qualquer das convenções.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'A sinc normalizada, $\\sin(\\pi\\theta)/(\\pi\\theta)$.<div class="nsep"></div>Onde está seu primeiro zero positivo?',
        ask:{key:'m5-rect-sinc-b', choices:['$\\theta=1$','$\\theta=\\pi$','$\\theta=1/\\pi$'], answer:0,
          why:'$\\sin(\\pi\\theta)$ se anula pela primeira vez em $\\pi\\theta=\\pi$, isto é, $\\theta=1$.'}}]}
  ]}
]},

{ id:'m5-rect-zeros', module:'M5', nav:'Zeros do espectro sinc', title:'Zeros do Espectro Sinc', src:'pp. 46–47',
  objective:'Enunciar o conjunto de zeros com a origem excluída e justificar a exclusão.',
  keywords:'cruzamentos por zero k pi sobre T1 excluir origem lhopital lóbulo lobulo principal lóbulo lobulo lateral', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Os pares básicos', src:'pp. 46–47'},
  {t:'title', text:'Zeros do Espectro Sinc'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=AX({xr:[-13,13],yr:[-0.75,2.5],xlabel:'\\omega\\;(\\text{rad/s})',xpi:PI,ylabel:'X(j\\omega)',yticksOverride:[0,1,2]});
      a.curve(w=>rectFT(w,1),{color:C.in,n:2400});
      for(let k=1;k<=4;k++){ a.point(k*PI,0,{color:C.err,r:4}); a.point(-k*PI,0,{color:C.err,r:4}); }
      a.point(0,2,{color:C.coral,r:4.6});
      a.point(4.493409,rectFT(4.493409,1),{color:C.mid,r:4.2});
      a.span(-PI,PI,2.28,'',{color:C.coral});
      a.note(PI+0.4,2.28,'\\text{lóbulo principal}',{anchor:'start',color:C.coral,fs:15,tex:true});
      return a.svg(); },
      caption:'$T_1=1$. O vermelho marca os zeros em $\\pm\\pi,\\pm2\\pi,\\dots$ A origem é o pico $2$, não um zero. O ponto violeta é o primeiro lóbulo lateral, $-0.434$.'}
  ], right:[
    {t:'eq', key:true, tex:'\\omega=\\pm\\frac{\\pi}{T_1}k,\\qquad k=1,2,3,\\dots', label:'Cruzamentos por zero',
      note:'Resolva $\\sin(\\omega T_1)=0$ onde o denominador $\\omega$ não é zero.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'err', head:'A origem não é um zero', html:'Em $\\omega=0$ a fórmula dá $0/0$. O limite é $2T_1$, o maior valor. Escrever $k\\in\\mathbb{Z}$ chama o pico de zero.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'ok', head:'Lóbulo principal e lóbulos laterais', html:'O lóbulo principal $|\\omega|<\\pi/T_1$ tem largura $2\\pi/T_1$. Os lóbulos laterais alternam de sinal algébrico e diminuem como $1/|\\omega|$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'Um pulso com $T_1=0.5$ s.<div class="nsep"></div>Onde está o primeiro zero de $X(j\\omega)$?',
        ask:{key:'m5-rect-zeros', choices:['$2\\pi$ rad/s','$\\pi/2$ rad/s','$\\pi$ rad/s'], answer:0,
          why:'O primeiro zero está em $\\pi/T_1=2\\pi$ rad/s.'}}]}
  ]}
]},

{ id:'m5-sinc-rect', module:'M5', nav:'O par passa-baixas ideal', title:'O Par Passa-Baixas Ideal', src:'pp. 47–48',
  objective:'Inverter uma banda passa-baixas ideal e ler seu pico no domínio do tempo.',
  keywords:'passa-baixas ideal banda W sin(Wt)/(pi t) pico W/pi par transformada inversa', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Exemplo resolvido', src:'pp. 47–48'},
  {t:'title', text:'O Par Passa-Baixas Ideal'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'k', label:'$W/\\pi$', min:0.5, max:2, step:0.25, v:1, show:v=>'$'+v+'$'}]},
      svg:v=>{
      const W=(v?v.k:1)*PI;
      const a=AX({xr:[-6,6],yr:[-0.55,2.3],xlabel:'t\\;(\\text{s})',ylabel:'x(t)',yticksOverride:[0,0.5,1,1.5,2]});
      a.curve(t=>lpfTime(t,W),{color:C.in,n:2400});
      a.point(0,W/PI,{color:C.coral,r:4.4});
      return a.svg(); },
      caption:'$x(t)=\\sin(Wt)/(\\pi t)$. O ponto marca o pico $W/\\pi$. O sinal oscila dos dois lados da origem indefinidamente.'}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$X(j\\omega)=1$ para $|\\omega|<W$ e $0$ caso contrário: a <b>banda passa-baixas ideal</b>, com borda da banda {{sym:Wband|$W$}} em rad/s.<div class="nsep"></div>Quanto vale $x(0)$?',
      ask:{key:'m5-sinc-rect', choices:['$W/\\pi$','$2W$','$1$'], answer:0}},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Método', html:'<ol class="steps"><li>Use a equação de síntese, com $1/2\\pi$ na frente.</li><li>Integre $e^{j\\omega t}$ de $-W$ a $W$.</li></ol>'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', key:true, tex:'x(t)=\\frac{1}{2\\pi}\\int_{-W}^{W}e^{j\\omega t}\\,\\d\\omega=\\frac{1}{2\\pi}\\cdot\\frac{e^{jWt}-e^{-jWt}}{jt}=\\frac{\\sin(Wt)}{\\pi t}', label:'Solução',
        note:'Com $\\operatorname{sinc}(\\theta)=\\sin\\theta/\\theta$ isto é $\\tfrac{W}{\\pi}\\operatorname{sinc}(Wt)$. Seus zeros estão em $t=\\pm\\pi k/W$, $k=1,2,\\dots$'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'ok', head:'Um enunciado, duas vezes', html:'Um retângulo num domínio é uma sinc no outro, qualquer que seja o domínio de partida. A Seção 5.4 dá a isso o nome de dualidade.'}]}
  ]}
]},

{ id:'m5-inverse-rel', module:'M5', nav:'Estreito no tempo, largo na frequência', title:'Duração e Largura de Banda', src:'p. 48',
  objective:'Enunciar a relação inversa como uma afirmação de mudança de escala, com a medida de largura de banda nomeada.',
  keywords:'relacao relação inversa duracao duração largura de banda produto mudanca mudança de escala familia família primeiro nulo medida', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Os pares básicos', src:'p. 48'},
  {t:'title', text:'Duração e Largura de Banda'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$T_1=1$: primeiro nulo em $\\pi$','$T_1=1/4$: primeiro nulo em $4\\pi$']},
      svg:v=>{
      const f=cl(v?v.frame:0);
      const a=AX({xr:[-16,16],yr:[-0.6,2.4],xlabel:'\\omega\\;(\\text{rad/s})',xpi:PI,ylabel:'X(j\\omega)',yticksOverride:[0,0.5,1,2]});
      fade(a,1-f,()=>{ a.curve(w=>rectFT(w,1),{color:C.in,n:2400}); a.point(PI,0,{color:C.err,r:4.4}); });
      fade(a,f,()=>{ a.curve(w=>rectFT(w,0.25),{color:C.out,n:2400}); a.point(4*PI,0,{color:C.err,r:4.4}); });
      return a.svg(); },
      caption:'O pulso fica quatro vezes mais estreito. Seu espectro fica quatro vezes mais largo e quatro vezes mais baixo. O vermelho marca o primeiro nulo.'}
  ], right:[
    {t:'note', kind:'def', head:'Nomeie a medida', html:'Tome a <b>largura de banda até o primeiro nulo</b>, $\\text{BW}=\\pi/T_1$ rad/s, e a duração total $T=2T_1$.'},
    {t:'reveal', at:1, items:[
      {t:'eq', key:true, tex:'T\\times\\text{BW}=2T_1\\cdot\\frac{\\pi}{T_1}=2\\pi', label:'Para este pulso, em qualquer largura',
        note:'$T_1=1$: $2\\times\\pi$. $T_1=1/4$: $0.5\\times4\\pi$. O produto é o mesmo.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'err', head:'Não é uma constante para todas as formas', html:'O produto é fixo dentro de uma mesma forma. Um pulso triangular de mesma duração tem o primeiro nulo em $2\\pi/T_1$, então seu produto é $4\\pi$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'A meia largura $T_1$ do pulso cai à metade.<div class="nsep"></div>O que acontece com a largura de banda até o primeiro nulo?',
        ask:{key:'m5-inverse-rel', choices:['dobra','cai à metade','não muda'], answer:0,
          why:'$\\text{BW}=\\pi/T_1$, então reduzir $T_1$ à metade a dobra.'}}]}
  ]}
]},

{ id:'m5-bandlimit', module:'M5', nav:'Duração e limitação de banda', title:'Limitação no Tempo e Limitação de Banda', src:'p. 48',
  objective:'Separar a afirmação verdadeira sobre duração finita da recíproca falsa.',
  keywords:'banda limitada duracao duração finita implicacao implicação contraexemplo reciproca recíproca falsa', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Os pares básicos', src:'p. 48'},
  {t:'title', text:'Limitação no Tempo e Limitação de Banda'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$\\text{pulso}$: duração finita','$e^{-|t|}$: duração infinita']},
      svg:v=>{
      const f=cl(v?v.frame:0);
      const a=AX({xr:[-40,40],yr:[-0.8,2.4],xlabel:'\\omega\\;(\\text{rad/s})',xpi:4*PI,ylabel:'X(j\\omega)',yticksOverride:[0,1,2]});
      fade(a,1-f,()=>a.curve(w=>rectFT(w,1),{color:C.in,n:4000}));
      fade(a,f,()=>a.curve(w=>2/(1+w*w),{color:C.err,n:4000}));
      return a.svg(); },
      caption:'O pulso de duração $2$ s tem espectro não nulo em frequências arbitrariamente altas. $e^{-|t|}$ dura indefinidamente, e seu espectro também nunca é zero.'}
  ], right:[
    {t:'note', kind:'def', head:'De banda limitada', html:'Um sinal é <b>de banda limitada</b> quando $X(j\\omega)=0$ para todo $|\\omega|>W$, para algum $W$ finito. Ser pequeno não basta; o espectro tem de ser exatamente zero.'},
    {t:'reveal', at:1, items:[
      {t:'eq', key:true, tex:'\\text{duração finita}\\;\\Longrightarrow\\;\\text{banda não limitada}', label:'O teorema',
        note:'No outro sentido: um sinal de banda limitada não pode ter duração finita.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'err', head:'A recíproca é falsa', html:'Duração infinita não garante banda finita. $e^{-|t|}$ tem $X(j\\omega)=2/(1+\\omega^{2})$, que vale $2\\times10^{-12}$ em $\\omega=10^{6}$: pequeno, não zero.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x(t)=\\sin(3t)/(\\pi t)$.<div class="nsep"></div>$x$ é de banda limitada?',
        ask:{key:'m5-bandlimit', choices:['sim','não'], answer:0,
          why:'Sua transformada vale $1$ para $|\\omega|<3$ e $0$ além disso.'}}]}
  ]}
]},

realGallery({ id:'m5-real-pairs', nav:'Pares padrão ao nosso redor',
  title:'Pares Básicos ao Nosso Redor', eyebrow:'Módulo 5 · Os pares básicos', src:'pp. 44–48',
  objective:'Encontrar as formas padrão de transformada em sinais do dia a dia.',
  keywords:'exemplos descarga de capacitor pulso de radar janela de media média movel móvel anomalia de temperatura exponencial pulso bilateral',
  figs:[
    [()=>{ const a=P.Axes(EXO({xr:[-1,10],yr:[-20,340],xlabel:'t\\;(\\text{ms})',ylabel:'v(t)\\;(\\text{V})',xstep:2}));
      a.curve(t=>t<0?0:300*Math.exp(-t/2),{color:C.in,n:2400});
      return a.svg(); }, 'O capacitor de um flash se descarregando: $v(t)=300e^{-t/2}u(t)$ V, com $t$ em ms.'],
    [()=>{ const a=P.Axes(EXO({xr:[-3,3],yr:[-0.2,1.3],xlabel:'t\\;(\\mu\\text{s})',ylabel:'e(t)',yticksOverride:[0,1],yticksLeft:true}));
      a.curve(t=>Math.abs(t)<1?1:0,{color:C.in,n:2400});
      return a.svg(); }, 'A envoltória de um pulso de radar: $e(t)=1$ para $|t|<1$ µs.'],
    [()=>{ const a=P.Axes(EXO({xr:[-3,9],yr:[0,0.3],xlabel:'n\\;(\\text{dia})',ylabel:'h[n]',xstep:2,yticksLeft:true}));
      a.stem(D(n=>(n>=0&&n<=4)?0.2:0,-2,8),{color:C.in,r:3});
      return a.svg(); }, 'Uma janela de média móvel de cinco dias: $h[n]=0.2$ para $0\\le n\\le4$.'],
    [()=>{ const a=P.Axes(EXO({xr:[-9,9],yr:[0,7],xlabel:'n\\;(\\text{dia})',ylabel:'d[n]\\;(^{\\circ}\\text{C})',xstep:3,yticksLeft:true}));
      a.stem(D(n=>6*Math.pow(0.7,Math.abs(n)),-8,8),{color:C.in,r:3});
      return a.svg(); }, 'Temperatura acima do normal em torno de um pico de calor: $d[n]=6(0.7)^{|n|}$ °C.']
  ],
  notes:[
    {t:'note', kind:'def', head:'Quatro formas padrão', html:'Um decaimento unilateral, um pulso e um decaimento bilateral aparecem em toda parte. Suas transformadas são os pares desta seção.'},
    {t:'note', kind:'warn', head:'Por que isso importa', html:'A maioria dos problemas parte de um destes pares. Uma propriedade então o transforma na transformada procurada.'}
  ]}),

labScene({ id:'m5-lab-h', lab:'H', nav:'Tempo e frequência', title:'Explorador de Tempo e Frequência', src:'pp. 45–48',
  objective:'Mudar a largura ou a taxa de decaimento de um sinal padrão e observar sua transformada.',
  keywords:'laboratorio laboratório TFTC explorador tempo frequencia frequência largura largura de banda pulso exponencial sinc pares' }),

codeScene({ id:'m5-code-pairs', nav:'Pares padrão', title:'Pares Básicos em Código', src:'pp. 44–48', eyebrow:'Pares padrão em código',
  objective:'Calcular numericamente pares de transformadas padrão em MATLAB e em Python, e prever cada resultado antes de executar.',
  keywords:'codigo código matlab python pares de transformadas exponencial pulso retangular sinc zeros fase executar' }),


/* ======================================================= 5.3 periodic signals */

{ id:'m5-periodic', module:'M5', nav:'Transformada de um sinal periódico', title:'Transformada de um Sinal Periódico', src:'p. 49',
  objective:'Deduzir o trem de impulsos na frequência a partir da série de Fourier.',
  keywords:'sinal periodico periódico transformada trem de impulsos 2 pi a_k harmonicas harmônicas serie série como transformada', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Sinais periódicos', src:'p. 49'},
  {t:'title', text:'Transformada de um Sinal Periódico'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$x(t)$: período $T_0=8$ s','$X(j\\omega)$: pesos $2\\pi a_k$']},
      svg:v=>{
      /* the rectangular wave with T1 = 1, T0 = 8, then its line spectrum */
      const f=cl(v?v.frame:0);
      if(f<0.5){
        const a=AX({xr:[-12,12],yr:[-0.3,1.5],xlabel:'t\\;(\\text{s})',ylabel:'x(t)',yticksOverride:[0,1],xtarget:7});
        fade(a,1-2*f,()=>a.curve(t=>rectPer(t,8,1),{color:C.in,n:3000}));
        return a.svg();
      }
      const w0=2*PI/8;
      const a=AX({xr:[-6,6],yr:[-0.6,1.95],xlabel:'\\omega\\;(\\text{rad/s})',xpi:PI/2,ylabel:'X(j\\omega)',yticksOverride:[0,0.5,1,1.5]});
      fade(a,2*f-1,()=>{
        a.curve(w=>w0*rectFT(w,1),{color:C.mid,width:1.6,dash:'7 6',n:1200});
        for(let k=-7;k<=7;k++){ const wt=2*PI*aSq(k,8,1); if(Math.abs(wt)<1e-9) continue;
          a.impulse(k*w0,wt,{color:C.in,label:false}); } });
      return a.svg(); },
      caption:'A onda retangular com $T_1=1$ e sua transformada: impulsos em $k\\omega_0$, $\\omega_0=\\pi/4$. A curva tracejada é a envoltória sobre a qual ficam os pesos.'}
  ], right:[
    {t:'eq', tex:'x(t)=\\sum_{k=-\\infty}^{\\infty}a_k\\,e^{jk\\omega_0t}\\;\\longrightarrow\\;X(j\\omega)=\\sum_{k=-\\infty}^{\\infty}a_k\\cdot2\\pi\\,\\delta(\\omega-k\\omega_0)', label:'Transforme a série termo a termo',
      note:'Linearidade, e o par $e^{j\\omega_0t}\\leftrightarrow2\\pi\\delta(\\omega-\\omega_0)$ para cada termo.'},
    {t:'reveal', at:1, items:[
      {t:'eq', key:true, tex:'X(j\\omega)=\\sum_{k=-\\infty}^{\\infty}2\\pi a_k\\,\\delta(\\omega-k\\omega_0),\\qquad \\omega_0=\\frac{2\\pi}{T_0}', label:'Transformada de um sinal periódico',
        note:'Impulsos nas harmônicas $k\\omega_0$. O impulso em $k\\omega_0$ tem peso $2\\pi a_k$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'err', head:'O peso é $2\\pi a_k$', html:'$a_k$ é um coeficiente da série de Fourier. $2\\pi a_k$ é a área do impulso em $k\\omega_0$. Dar $a_k$ como a transformada perde o $2\\pi$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x(t)=3$, uma constante.<div class="nsep"></div>Que peso tem seu impulso em $\\omega=0$?',
        ask:{key:'m5-periodic', choices:['$6\\pi$','$3$','$3/2\\pi$'], answer:0,
          why:'$a_0=3$, então o peso é $2\\pi a_0=6\\pi$.'}}]}
  ]}
]},

{ id:'m5-ex-square', module:'M5', nav:'Exemplo resolvido · onda quadrada', title:'Espectro de Raias de uma Onda Quadrada', src:'p. 49',
  objective:'Calcular os pesos dos impulsos para três períodos e ler corretamente o espaçamento.',
  keywords:'exemplo resolvido onda quadrada periodica periódica pesos dos impulsos espacamento espaçamento tres três periodos períodos envoltoria envoltória', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Exemplo resolvido', src:'p. 49'},
  {t:'title', text:'Espectro de Raias de uma Onda Quadrada'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$T=8T_1$','$T=16T_1$','$T=32T_1$']},
      svg:v=>{
      const f=v?v.frame:0;
      const a=AX({xr:[-4,4],yr:[-0.65,1.85],xlabel:'\\omega\\;(\\text{rad/s})',xpi:PI/2,ylabel:'X(j\\omega)',yticksOverride:[0,0.5,1,1.5]});
      [[8,1-cl(f)],[16,cl(f)*(1-cl(f-1))],[32,cl(f-1)]].forEach(([T,o])=>fade(a,o,()=>{
        const w0=2*PI/T;
        for(let k=-Math.floor(4/w0);k<=Math.floor(4/w0);k++){ const wt=2*PI*aSq(k,T,1); if(Math.abs(wt)<1e-9) continue;
          a.impulse(k*w0,wt,{color:C.in,label:false}); } }));
      return a.svg(); },
      caption:'$T_1=1$. Para $T=8T_1$ os impulsos em $k=\\pm5,\\pm6,\\pm7$ apontam para baixo e os em $\\pm4,\\pm8$ se anulam. Um gráfico de $|a_k|$ esconderia as duas coisas.'}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'A onda retangular do Módulo 4, igual a $1$ em $|t|<T_1$ em cada período $T$, com $T_1=1$.<div class="nsep"></div>O que acontece com o peso em $\\omega=0$ quando $T$ dobra?',
      ask:{key:'m5-ex-square', choices:['cai à metade','dobra','não muda'], answer:0}},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Método', html:'<ol class="steps"><li>Tome os $a_k$ da onda retangular do Módulo 4.</li><li>Multiplique por $2\\pi$ e coloque um impulso em cada $k\\omega_0$.</li></ol>'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', tex:'a_0=\\frac{2T_1}{T},\\quad a_k=\\frac{\\sin(k\\omega_0T_1)}{\\pi k}\\;\\;\\Longrightarrow\\;\\; 2\\pi a_k=\\frac{2\\sin(k\\omega_0T_1)}{k}', label:'Pesos dos impulsos',
        note:'O $\\pi$ de $a_k$ se cancela com o $2\\pi$.'}]},
    {t:'reveal', at:3, items:[
      {t:'eq', key:true, tex:'\\begin{aligned}T=8T_1:&\\;\\;\\omega_0=\\pi/4,\\;\\;2\\pi a_0=1.5708\\\\T=16T_1:&\\;\\;\\omega_0=\\pi/8,\\;\\;2\\pi a_0=0.7854\\\\T=32T_1:&\\;\\;\\omega_0=\\pi/16,\\;\\;2\\pi a_0=0.3927\\end{aligned}', label:'Solução',
        note:'Cada vez que $T$ dobra, o espaçamento e os pesos caem à metade. A envoltória $2\\sin(\\omega T_1)/\\omega$, escalada por $\\omega_0$, mantém sua forma.'}]}
  ]}
]},

{ id:'m5-ex-sinus', module:'M5', nav:'Exemplo resolvido · um cosseno', title:'Espectro de Raias de um Cosseno', src:'p. 50',
  objective:'Transformar um cosseno e manter as duas metades do par.',
  keywords:'exemplo resolvido cosseno impulsos frequencia frequência negativa par euler sinal real', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Exemplo resolvido', src:'p. 50'},
  {t:'title', text:'Espectro de Raias de um Cosseno'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=AX({pad:{l:P.labelScale()>1?74:52,r:24,t:20,b:34},xr:[-14,14],yr:[-1.4,15.5],xlabel:'\\omega\\;(\\text{rad/s})',xpi:PI,ylabel:'X(j\\omega)',yticksOverride:[0,4,8,12.566],ytickfmt:v=>v===12.566?'12.57':String(v)});
      a.impulse(3*PI,4*PI,{color:C.in,labelText:'12.57'});
      a.impulse(-3*PI,4*PI,{color:C.in,labelText:'12.57'});
      return a.svg(); },
      caption:'A transformada de $4\\cos(3\\pi t)$: dois impulsos de peso $4\\pi\\approx12.57$, em $\\omega=\\pm3\\pi$.'}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$x(t)=4\\cos(3\\pi t)$.<div class="nsep"></div>Quantos impulsos tem $X(j\\omega)$?',
      ask:{key:'m5-ex-sinus', choices:['um','dois','quatro'], answer:1}},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Método', html:'<ol class="steps"><li>Escreva o cosseno com a relação de Euler.</li><li>Transforme cada exponencial com $e^{j\\omega_0t}\\leftrightarrow2\\pi\\delta(\\omega-\\omega_0)$.</li></ol>'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', tex:'4\\cos(3\\pi t)=2e^{j3\\pi t}+2e^{-j3\\pi t}', label:'Relação de Euler'}]},
    {t:'reveal', at:3, items:[
      {t:'eq', key:true, tex:'\\mathcal{F}\\{4\\cos(3\\pi t)\\}=4\\pi\\,\\delta(\\omega-3\\pi)+4\\pi\\,\\delta(\\omega+3\\pi)', label:'Solução',
        note:'Cada exponencial dá $2\\cdot2\\pi=4\\pi$. Os dois argumentos diferem no sinal algébrico: um impulso em $+3\\pi$, outro em $-3\\pi$.'}]}
  ]}
]},

{ id:'m5-ex-sinus-c', module:'M5', nav:'Exemplo resolvido · um seno', title:'Espectro de Raias de um Seno', src:'p. 50',
  objective:'Transformar um seno e ler seus pesos imaginários e ímpares.',
  keywords:'exemplo resolvido seno pesos imaginarios imaginários impar ímpar frequencia frequência negativa simetria conjugada', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Exemplo resolvido', src:'p. 50'},
  {t:'title', text:'Espectro de Raias de um Seno'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=AX({pad:{l:P.labelScale()>1?74:52,r:24,t:20,b:34},xr:[-18,18],yr:[-22,22],xlabel:'\\omega\\;(\\text{rad/s})',xpi:PI,xtickfmt:v=>Math.abs(Math.abs(v)-4*PI)<1e-9?'':P.piTick(v),ylabel:'\\operatorname{Im}\\{X(j\\omega)\\}',yticksOverride:[-18.85,-10,10,18.85],ytickfmt:v=>Math.abs(v)>18?(v<0?'-18.85':'18.85'):String(v)});
      a.impulse(4*PI,-6*PI,{color:C.in,label:false});
      a.impulse(-4*PI,6*PI,{color:C.in,label:false});
      return a.svg(); },
      caption:'A parte imaginária da transformada de $6\\sin(4\\pi t)$: $-6\\pi$ em $+4\\pi$ e $+6\\pi$ em $-4\\pi$. A parte real é zero.'}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$x(t)=6\\sin(4\\pi t)$.<div class="nsep"></div>Os pesos dos impulsos são reais ou imaginários?',
      ask:{key:'m5-ex-sinus-c', choices:['imaginários','reais'], answer:0}},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'6\\sin(4\\pi t)=\\frac{6}{2j}\\,e^{j4\\pi t}-\\frac{6}{2j}\\,e^{-j4\\pi t}', label:'Relação de Euler'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', key:true, tex:'\\mathcal{F}\\{6\\sin(4\\pi t)\\}=\\frac{6\\pi}{j}\\,\\delta(\\omega-4\\pi)-\\frac{6\\pi}{j}\\,\\delta(\\omega+4\\pi)', label:'Solução',
        note:'$6\\pi/j=-j6\\pi$: um peso imaginário de módulo $6\\pi\\approx18.85$, com sinais algébricos opostos nos dois lados.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'err', head:'Mantenha as duas frequências, positiva e negativa', html:'Um sinal real tem $X(-j\\omega)=X^{*}(j\\omega)$. Um espectro só com o impulso em $+4\\pi$ pertence a um sinal complexo.'}]}
  ]}
]},

{ id:'m5-ex-sinus-b', module:'M5', nav:'Exemplo resolvido · um sinal misto', title:'Espectro de Raias de um Sinal Misto', src:'p. 50',
  objective:'Montar um espectro a partir de três termos e mostrá-lo em magnitude e fase.',
  keywords:'exemplo resolvido tres três componentes constante cosseno seno magnitude fase espectro complexo', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Exemplo resolvido', src:'p. 50'},
  {t:'title', text:'Espectro de Raias de um Sinal Misto'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$|X(j\\omega)|$: par','$\\angle X(j\\omega)$: ímpar']},
      svg:v=>{
      const f=cl(v?v.frame:0);
      if(f<0.5){
        const a=AX({pad:{l:P.labelScale()>1?74:52,r:24,t:20,b:34},xr:[-16,16],yr:[-3,36],xlabel:'\\omega\\;(\\text{rad/s})',xpi:PI,ylabel:'|X(j\\omega)|',yticksOverride:[12.566,18.850,31.416],ytickfmt:v=>v.toFixed(2)});
        fade(a,1-2*f,()=>{
          a.impulse(0,10*PI,{color:C.in,label:false});
          [3*PI,-3*PI].forEach(w=>a.impulse(w,4*PI,{color:C.in,label:false}));
          [4*PI,-4*PI].forEach(w=>a.impulse(w,6*PI,{color:C.in,label:false})); });
        return a.svg();
      }
      const a=AX({xr:[-16,16],yr:[-2.1,2.1],xlabel:'\\omega\\;(\\text{rad/s})',xpi:PI,xtickfmt:v=>Math.abs(Math.abs(v)-4*PI)<1e-9?'':P.piTick(v),ylabel:'\\angle X(j\\omega)\\;(\\text{rad})',yticksOverride:[-1.5708,1.5708],ytickfmt:v=>v.toFixed(2)});
      fade(a,2*f-1,()=>a.stem([[-4*PI,PI/2],[-3*PI,0],[0,0],[3*PI,0],[4*PI,-PI/2]],{color:C.mid,r:4.4,showZero:true}));
      return a.svg(); },
      caption:'$x(t)=5+4\\cos(3\\pi t)+6\\sin(4\\pi t)$. A magnitude não distingue o cosseno do seno; a fase distingue.'}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$x(t)=5+4\\cos(3\\pi t)+6\\sin(4\\pi t)$.<div class="nsep"></div>Que peso fica em $\\omega=0$?',
      ask:{key:'m5-ex-sinus-b', choices:['$10\\pi$','$5$','$5\\pi$'], answer:0}},
    {t:'reveal', at:1, items:[
      {t:'eq', key:true, tex:'\\begin{aligned}X(j\\omega)={}&10\\pi\\,\\delta(\\omega)+4\\pi\\,\\delta(\\omega-3\\pi)+4\\pi\\,\\delta(\\omega+3\\pi)\\\\&+\\frac{6\\pi}{j}\\,\\delta(\\omega-4\\pi)-\\frac{6\\pi}{j}\\,\\delta(\\omega+4\\pi)\\end{aligned}', label:'Solução · por linearidade',
        note:'A constante dá $5\\cdot2\\pi\\,\\delta(\\omega)=10\\pi\\,\\delta(\\omega)$, de peso $31.42$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'warn', head:'Dois painéis para um espectro complexo', html:'Três pesos são reais e dois são imaginários. Desenhe magnitude e fase, ou partes real e imaginária, e diga qual dos dois pares usou.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Verificação', html:'O sinal é real, então $|X|$ tem de ser par e $\\angle X$ ímpar. A fase é $-\\pi/2$ em $+4\\pi$ e $+\\pi/2$ em $-4\\pi$, porque $1/j=-j$.'}]}
  ]}
]},

{ id:'m5-ex-imptrain', module:'M5', nav:'Exemplo resolvido · trem de impulsos', title:'Transformada de um Trem de Impulsos', src:'p. 50',
  objective:'Transformar o trem de impulsos periódico e enunciar a regra do espaçamento recíproco.',
  keywords:'trem de impulsos transformada 2 pi sobre T espacamento espaçamento peso reciproco recíproco previa prévia da amostragem', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Exemplo resolvido', src:'p. 50'},
  {t:'title', text:'Transformada de um Trem de Impulsos'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$T=1$ s: espaçamento e peso $2\\pi$','$T=2$ s: espaçamento e peso $\\pi$']},
      svg:v=>{
      const f=cl(v?v.frame:0);
      const a=AX({xr:[-16,16],yr:[-0.8,8.2],xlabel:'\\omega\\;(\\text{rad/s})',xpi:PI,ylabel:'X(j\\omega)',yticksOverride:[0,3.1416,6.2832],ytickfmt:v=>v.toFixed(2)});
      fade(a,1-f,()=>{ for(let k=-2;k<=2;k++) a.impulse(k*2*PI,2*PI,{color:C.in,label:false}); });
      fade(a,f,()=>{ for(let k=-5;k<=5;k++) a.impulse(k*PI,PI,{color:C.out,label:false}); });
      return a.svg(); },
      caption:'Afaste os impulsos no tempo para o dobro da distância, e na frequência eles ficam duas vezes mais próximos e com metade da altura.'}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$x(t)=\\sum_{k}\\delta(t-kT)$, um impulso unitário a cada $T$ segundos.<div class="nsep"></div>Se $T$ dobra, o espaçamento em $X(j\\omega)$',
      ask:{key:'m5-ex-imptrain', choices:['cai à metade','dobra','fica igual'], answer:0}},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Método', html:'<ol class="steps"><li>Calcule $a_k$ num período que contenha exatamente um impulso.</li><li>Use $X(j\\omega)=\\sum_k2\\pi a_k\\,\\delta(\\omega-k\\omega_0)$.</li></ol>'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', tex:'a_k=\\frac{1}{T}\\int_{-T/2}^{T/2}\\delta(t)\\,e^{-jk\\omega_0t}\\,\\d t=\\frac{1}{T}\\quad\\text{para todo }k', label:'Coeficientes',
        note:'Só o impulso em $t=0$ está no intervalo, e o peneiramento dá $e^{0}=1$.'}]},
    {t:'reveal', at:3, items:[
      {t:'eq', key:true, tex:'\\sum_{k=-\\infty}^{\\infty}\\delta(t-kT)\\;\\longleftrightarrow\\;\\frac{2\\pi}{T}\\sum_{k=-\\infty}^{\\infty}\\delta\\!\\left(\\omega-\\frac{2\\pi k}{T}\\right)', label:'Solução',
        note:'O peso $2\\pi a_k$ e o espaçamento $\\omega_0$ são o mesmo número, $2\\pi/T$: $6.28$ para $T=1$ e $3.14$ para $T=2$.'}]}
  ]}
]},

realGallery({ id:'m5-real-periodic', nav:'Espectros de raias ao nosso redor',
  title:'Espectros de Raias ao Nosso Redor', eyebrow:'Módulo 5 · Sinais periódicos', src:'pp. 49–50',
  objective:'Ver sinais do dia a dia que se repetem e cujos espectros são raias.',
  keywords:'exemplos tensao tensão da rede sinal de clock horas de luz do dia padrao padrão semanal periodico periódico espectro de raias harmonicas harmônicas',
  figs:[
    [()=>{ const a=P.Axes(EXO({xr:[0,60],yr:[-400,400],xlabel:'t\\;(\\text{ms})',ylabel:'v(t)\\;(\\text{V})',xstep:20}));
      a.curve(t=>325*Math.cos(2*PI*0.05*t),{color:C.in,n:1200});
      return a.svg(); }, 'Tensão da rede: $v(t)=325\\cos(2\\pi\\,0.05\\,t)$ V, com $t$ em ms, isto é, $50$ Hz.'],
    [()=>{ const a=P.Axes(EXO({xr:[0,4],yr:[-0.4,4.2],xlabel:'t\\;(\\text{ms})',ylabel:'c(t)\\;(\\text{V})',xstep:1}));
      a.curve(t=>((t%1)+1)%1<0.5?3.3:0,{color:C.in,n:2400});
      return a.svg(); }, 'Uma linha de clock: $c(t)=3.3$ V na primeira metade de cada período de $1$ ms, $0$ na segunda.'],
    [()=>{ const a=P.Axes(EXO({xr:[-1,25],yr:[0,17],xlabel:'n\\;(\\text{mês})',ylabel:'d[n]\\;(\\text{h})',xstep:6}));
      a.stem(D(n=>12+3.5*Math.cos(2*PI*n/12),0,24),{color:C.in,r:3});
      return a.svg(); }, 'Horas de luz do dia, com o mês $n$ contado a partir de junho: $d[n]=12+3.5\\cos(2\\pi n/12)$.'],
    [()=>{ const a=P.Axes(EXO({xr:[-2,22],yr:[0,950],xlabel:'n\\;(\\text{dia})',ylabel:'p[n]',xstep:7}));
      a.stem(D(n=>(n%7)<5?800:300,0,20),{color:C.in,r:3});
      return a.svg(); }, 'Passageiros de ônibus por dia: $p[n]=800$ nos dias úteis e $300$ nos fins de semana, período $7$.']
  ],
  notes:[
    {t:'note', kind:'def', head:'Ele se repete', html:'Cada sinal se repete com um período fixo $T_0$. Seu espectro é um trem de impulsos nos múltiplos de $2\\pi/T_0$.'},
    {t:'note', kind:'warn', head:'Por que isso importa', html:'Raias num espectro revelam uma repetição no tempo. O espaçamento entre as raias dá o período.'}
  ]}),

labScene({ id:'m5-lab-v', lab:'V', nav:'Espectros de raias', title:'Um Sinal Periódico e Seu Trem de Impulsos', src:'pp. 49–50',
  objective:'Construir a transformada de um sinal periódico a partir de seus coeficientes de Fourier e ler o peso de cada impulso.',
  keywords:'laboratorio laboratório sinal periodico periódico espectro de raias pesos dos impulsos 2 pi a_k harmonicas harmônicas cosseno seno trem de impulsos' }),

codeScene({ id:'m5-code-periodic', nav:'Sinais periódicos', title:'Espectros de Raias em Código', src:'pp. 49–50', eyebrow:'Sinais periódicos em código',
  objective:'Calcular os pesos dos impulsos de sinais periódicos em MATLAB e em Python, e prever cada resultado antes de executar.',
  keywords:'codigo código matlab python sinal periodico periódico pesos dos impulsos espectro de raias onda quadrada cosseno executar' }),


/* ======================================================= 5.4 properties */

{ id:'m5-props-1', module:'M5', nav:'Propriedades · linearidade, deslocamento no tempo', title:'Linearidade e Deslocamento no Tempo', src:'p. 51',
  objective:'Enunciar e demonstrar as duas propriedades que não exigem ferramenta nova.',
  keywords:'propriedades linearidade deslocamento no tempo fase linear demonstracao demonstração magnitude inalterada', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Propriedades', src:'p. 51'},
  {t:'title', text:'Linearidade e Deslocamento no Tempo'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'t0', label:'$t_0$', min:-3, max:3, step:0.5, v:3, show:v=>'$'+v+'$ s'}]},
      svg:v=>{
      const t0=v?v.t0:3;
      const a=AX({xr:[-3,3],yr:[-10.5,10.5],xlabel:'\\omega\\;(\\text{rad/s})',xpi:PI/4,ylabel:'\\angle e^{-j\\omega t_0}\\;(\\text{rad})',yticksOverride:[-9,-6,-3,3,6,9]});
      a.curve(w=>-t0*w,{color:C.out,n:400});
      return a.svg(); },
      caption:'A fase que um atraso de $t_0$ acrescenta, $-\\omega t_0$: uma reta de inclinação $-t_0$. A magnitude de $e^{-j\\omega t_0}$ vale $1$ em todas as frequências.'}
  ], right:[
    {t:'eq', tex:'a\\,x_1(t)+b\\,x_2(t)\\;\\longleftrightarrow\\;a\\,X_1(j\\omega)+b\\,X_2(j\\omega)', label:'Linearidade',
      note:'A equação de análise é uma integral, e a integração é linear.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\int_{-\\infty}^{\\infty}x(t-t_0)\\,e^{-j\\omega t}\\,\\d t=\\int_{-\\infty}^{\\infty}x(\\tau)\\,e^{-j\\omega(\\tau+t_0)}\\,\\d\\tau=e^{-j\\omega t_0}X(j\\omega)', label:'Faça $\\tau=t-t_0$',
        note:'$\\d t=\\d\\tau$, e os limites infinitos não se movem.'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', key:true, tex:'x(t-t_0)\\;\\longleftrightarrow\\;e^{-j\\omega t_0}\\,X(j\\omega)', label:'Deslocamento no tempo',
        note:'$|X|$ não muda. A fase ganha $-\\omega t_0$: um atraso é uma fase linear.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x(t)\\leftrightarrow X(j\\omega)$ e $y(t)=x(t-2)$.<div class="nsep"></div>Quanto vale $\\angle Y(j1)-\\angle X(j1)$?',
        ask:{key:'m5-props-1', choices:['$-2$ rad','$+2$ rad','$0$'], answer:0,
          why:'O atraso acrescenta $-\\omega t_0=-1\\cdot2=-2$ rad em $\\omega=1$.'}}]}
  ]}
]},

{ id:'m5-props-shift-ex', module:'M5', nav:'Exemplo resolvido · uma soma deslocada', title:'Exemplo de Deslocamento no Tempo e Linearidade', src:'p. 51',
  objective:'Aplicar juntas a linearidade e o deslocamento e conferir o valor na origem.',
  keywords:'exemplo resolvido pulsos deslocados soma linearidade X(j0) verificacao verificação da area área escada', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Exemplo resolvido', src:'p. 51'},
  {t:'title', text:'Exemplo de Deslocamento no Tempo e Linearidade'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=AX({xr:[-1,8],yr:[-0.35,3.7],xlabel:'t\\;(\\text{s})',ylabel:'x_3(t)',yticksOverride:[0,1,2,3],xtarget:9});
      a.area(t=>2*rectp(t-4,2)+rectp(t-3,1),-1,8,{color:C.in+'24',n:900});
      a.curve(t=>2*rectp(t-4,2)+rectp(t-3,1),{color:C.in,n:3000});
      return a.svg(); },
      caption:'$x_3(t)$ vale $3$ em $2<t<4$ e $2$ em $4<t<6$. A área sombreada é $10$.'}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$x_1(t)=1$ em $|t|<2$ e $x_2(t)=1$ em $|t|<1$, ambos zero nos demais pontos. $x_3(t)=2x_1(t-4)+x_2(t-3)$.<div class="nsep"></div>Quanto vale $X_3(j0)$?',
      ask:{key:'m5-props-shift-ex', choices:['$10$','$6$','$3$'], answer:0}},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Método', html:'<ol class="steps"><li>Transforme cada pulso com o par $2\\sin(\\omega T_1)/\\omega$.</li><li>Desloque cada um e depois some pela linearidade.</li></ol>'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', key:true, tex:'X_3(j\\omega)=2e^{-j4\\omega}\\,\\frac{2\\sin(2\\omega)}{\\omega}+e^{-j3\\omega}\\,\\frac{2\\sin\\omega}{\\omega}', label:'Solução',
        note:'$X_1(j\\omega)=2\\sin(2\\omega)/\\omega$ e $X_2(j\\omega)=2\\sin\\omega/\\omega$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Verificação', html:'$X(j0)=\\int x(t)\\,\\d t$, a área. $X_3(j0)=2\\cdot4+2=10$. Pelo gráfico, $3\\cdot2+2\\cdot2=10$.'}]}
  ]}
]},

{ id:'m5-props-freq', module:'M5', nav:'Propriedades · deslocamento na frequência', title:'Deslocamento na Frequência', src:'p. 52',
  objective:'Demonstrar a propriedade de deslocamento na frequência a partir da expressão que a propriedade enuncia.',
  keywords:'deslocamento na frequencia frequência modulacao modulação e^{jw0t} banda se desloca demonstracao demonstração operando nucleo núcleo', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Propriedades', src:'p. 52'},
  {t:'title', text:'Deslocamento na Frequência'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'k', label:'$\\omega_0/\\pi$', min:-2, max:2, step:0.5, v:2, show:v=>'$'+v+'$'}]},
      svg:v=>{
      const w0=(v?v.k:2)*PI;
      const a=AX({xr:[-16,16],yr:[-0.25,1.45],xlabel:'\\omega\\;(\\text{rad/s})',xpi:PI,ylabel:'\\text{espectro}',yticksOverride:[0,1]});
      a.curve(w=>Math.abs(w)<2*PI?1:0,{color:C.in,dash:'9 6',n:3000});
      a.curve(w=>Math.abs(w-w0)<2*PI?1:0,{color:C.out,n:3000});
      return a.svg(); },
      caption:'A banda $Y(j\\omega)=1$ em $|\\omega|<2\\pi$, e a banda depois da multiplicação por $e^{j\\omega_0t}$. A banda inteira se desloca de $\\omega_0$.'},
    {t:'legend', items:[['in','$Y(j\\omega)$',true],['out','$Y\\bigl(j(\\omega-\\omega_0)\\bigr)$']]}
  ], right:[
    {t:'eq', key:true, tex:'e^{j\\omega_0t}\\,x(t)\\;\\longleftrightarrow\\;X\\bigl(j(\\omega-\\omega_0)\\bigr)', label:'Deslocamento na frequência',
      note:'O operando é $e^{+j\\omega_0t}$, uma exponencial no tempo com frequência fixa $\\omega_0$.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\int_{-\\infty}^{\\infty}e^{j\\omega_0t}x(t)\\,e^{-j\\omega t}\\,\\d t=\\int_{-\\infty}^{\\infty}x(t)\\,e^{-j(\\omega-\\omega_0)t}\\,\\d t=X\\bigl(j(\\omega-\\omega_0)\\bigr)', label:'Demonstração',
        note:'Junte as duas exponenciais. O resultado é a integral de análise em $\\omega-\\omega_0$; não é preciso substituição.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'err', head:'Não é o núcleo do deslocamento no tempo', html:'O deslocamento no tempo multiplica o espectro por $e^{-j\\omega t_0}$, com um instante fixo $t_0$. Começar esta demonstração por esse núcleo demonstra outra afirmação.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$Y(j\\omega)=1$ em $|\\omega|<2\\pi$, e $z(t)=e^{j\\pi t}y(t)$.<div class="nsep"></div>Onde fica a banda de $Z(j\\omega)$?',
        ask:{key:'m5-props-freq', choices:['$-\\pi<\\omega<3\\pi$','$-3\\pi<\\omega<\\pi$','$|\\omega|<2\\pi$'], answer:0,
          why:'$\\omega_0=\\pi$ desloca a banda $\\pi$ para a direita.'}}]}
  ]}
]},

{ id:'m5-props-conj', module:'M5', nav:'Propriedades · conjugação e simetria', title:'Conjugação e Simetria Espectral', src:'pp. 52–53',
  objective:'Deduzir a simetria conjugada de um sinal real e suas consequências de simetria par e ímpar.',
  keywords:'conjugacao conjugação simetria conjugada sinal real par impar ímpar hermitiana magnitude fase', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Propriedades', src:'pp. 52–53'},
  {t:'title', text:'Conjugação e Simetria Espectral'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=AX({xr:[-13,13],yr:[-0.8,2.5],xlabel:'\\omega\\;(\\text{rad/s})',xpi:PI,ylabel:'\\text{espectro}',yticksOverride:[0,1,2]});
      a.curve(w=>Math.abs(rectFT(w,1)),{color:C.mid,dash:'9 6',n:2400});
      a.curve(w=>rectFT(w,1),{color:C.in,n:2400});
      return a.svg(); },
      caption:'A transformada do pulso é real e é negativa em lóbulos laterais alternados. Ali $|X|=-X$ e a fase é $\\pi$, não $0$.'},
    {t:'legend', items:[['in','$X(j\\omega)$'],['mid','$|X(j\\omega)|$',true]]}
  ], right:[
    {t:'eq', tex:'x^{*}(t)\\;\\longleftrightarrow\\;X^{*}(-j\\omega)', label:'Conjugação',
      note:'Conjugar a integral de análise troca o sinal algébrico de $j$ em toda parte.'},
    {t:'reveal', at:1, items:[
      {t:'eq', key:true, tex:'x(t)\\ \\text{real}\\quad\\Longrightarrow\\quad X(-j\\omega)=X^{*}(j\\omega)', label:'Simetria conjugada',
        note:'Então $\\operatorname{Re}\\{X\\}$ e $|X|$ são pares; $\\operatorname{Im}\\{X\\}$ e $\\angle X$ são ímpares. Um $x$ real e par tem $X$ real e par.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'warn', head:'Real não é fase nula', html:'Onde uma transformada real é negativa, sua fase é $\\pi$. Só uma transformada real e não negativa tem fase nula em toda parte.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x(t)$ é real e $X(j2)=3-4j$.<div class="nsep"></div>Quanto vale $X(-j2)$?',
        ask:{key:'m5-props-conj', choices:['$3+4j$','$3-4j$','$-3+4j$'], answer:0,
          why:'Um sinal real tem $X(-j\\omega)=X^{*}(j\\omega)$.'}}]}
  ]}
]},

{ id:'m5-props-evenodd', module:'M5', nav:'Propriedades · partes par e ímpar', title:'Partes Par e Ímpar', src:'p. 53',
  objective:'Relacionar as partes par e ímpar de um sinal real às partes real e imaginária de sua transformada.',
  keywords:'simetria real par transformada real impar ímpar puramente imaginaria imaginária decomposicao decomposição par impar ímpar Ev Od parte real parte imaginaria imaginária', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Propriedades', src:'p. 53'},
  {t:'title', text:'Partes Par e Ímpar'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=AX({xr:[-3.2,3.2],yr:[-0.65,1.3],xlabel:'t\\;(\\text{s})',ylabel:'\\text{amplitude}',ytarget:4});
      a.curve(t=>t>0?Math.exp(-t):0,{color:C.in,n:3000});
      a.curve(t=>0.5*Math.exp(-Math.abs(t)),{color:C.mid,n:3000,dash:'9 6'});
      a.curve(t=>0.5*Math.sign(t)*Math.exp(-Math.abs(t)),{color:C.out,n:3000});
      return a.svg(); },
      caption:'$x(t)=e^{-t}u(t)$ e as duas partes em que se decompõe: uma parte par e uma parte ímpar.'},
    {t:'legend', at:'tl', items:[['in','$x(t)$'],['mid','$\\Ev\\{x\\}$',true],['out','$\\Od\\{x\\}$']]}
  ], right:[
    {t:'eq', key:true, tex:'\\Ev\\{x(t)\\}\\;\\longleftrightarrow\\;\\operatorname{Re}\\{X(j\\omega)\\},\\qquad \\Od\\{x(t)\\}\\;\\longleftrightarrow\\;j\\operatorname{Im}\\{X(j\\omega)\\}', label:'Para um $x$ real'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\Ev\\{x\\}=\\tfrac12\\bigl[x(t)+x(-t)\\bigr]\\;\\longleftrightarrow\\;\\tfrac12\\bigl[X+X^{*}\\bigr]=\\operatorname{Re}\\{X\\}', label:'Demonstração',
        note:'A linearidade e a reflexão no tempo dão $\\tfrac12[X(j\\omega)+X(-j\\omega)]$, e para um sinal real $X(-j\\omega)=X^{*}(j\\omega)$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'ok', head:'Um caso resolvido', html:'Para $e^{-at}u(t)$ a parte par $\\tfrac12e^{-a|t|}$ tem transformada $a/(a^{2}+\\omega^{2})=\\operatorname{Re}\\{1/(a+j\\omega)\\}$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x(t)$ é real e ímpar.<div class="nsep"></div>Que tipo de função é $X(j\\omega)$?',
        ask:{key:'m5-props-evenodd', choices:['imaginária e ímpar','real e par','real e ímpar'], answer:0,
          why:'Sua parte par é zero, então $X=j\\operatorname{Im}\\{X\\}$, e $\\operatorname{Im}\\{X\\}$ é ímpar.'}}]}
  ]}
]},

{ id:'m5-props-dfreq', module:'M5', nav:'Propriedades · diferenciação na frequência', title:'Diferenciação na Frequência', src:'p. 53',
  objective:'Demonstrar a propriedade de diferenciação na frequência e usá-la para transformar t e^{-at}u(t).',
  keywords:'diferenciacao diferenciação na frequencia frequência t x(t) j dX/dw polo duplo t e^{-at} u(t)', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Propriedades', src:'p. 53'},
  {t:'title', text:'Diferenciação na Frequência'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=AX({xr:[-0.5,7],yr:[-0.1,1.2],xlabel:'t\\;(\\text{s})',ylabel:'\\text{amplitude}',yticksOverride:[0,0.37,0.5,1],ytickfmt:v=>String(v)});
      a.curve(t=>t<0?0:Math.exp(-t),{color:C.in,dash:'9 6',n:2000});
      a.curve(t=>t<0?0:t*Math.exp(-t),{color:C.out,n:2000});
      a.point(1,Math.exp(-1),{color:C.coral,r:4.2});
      return a.svg(); },
      caption:'Multiplicar $e^{-t}u(t)$ por $t$ dá um sinal que começa em $0$ e tem pico em $t=1$, onde vale $e^{-1}\\approx0.37$.'},
    {t:'legend', items:[['in','$e^{-t}u(t)$',true],['out','$t\\,e^{-t}u(t)$']]}
  ], right:[
    {t:'eq', tex:'\\frac{\\d X}{\\d\\omega}=\\int_{-\\infty}^{\\infty}(-jt)\\,x(t)\\,e^{-j\\omega t}\\,\\d t', label:'Derive a integral de análise',
      note:'Só $e^{-j\\omega t}$ depende de $\\omega$, e sua derivada é $-jt\\,e^{-j\\omega t}$.'},
    {t:'reveal', at:1, items:[
      {t:'eq', key:true, tex:'t\\,x(t)\\;\\longleftrightarrow\\;j\\,\\frac{\\d}{\\d\\omega}X(j\\omega)', label:'Diferenciação na frequência',
        note:'Multiplique os dois lados por $j$, já que $j\\cdot(-j)=1$.'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', tex:'t\\,e^{-at}u(t)\\;\\longleftrightarrow\\;j\\,\\frac{\\d}{\\d\\omega}\\,\\frac{1}{a+j\\omega}=j\\cdot\\frac{-j}{(a+j\\omega)^{2}}=\\frac{1}{(a+j\\omega)^{2}}', label:'Aplique a $e^{-at}u(t)$'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x(t)=t\\,e^{-t}u(t)$.<div class="nsep"></div>Quanto vale $X(j0)$?',
        ask:{key:'m5-props-dfreq', choices:['$1$','$0$','$1/2$'], answer:0,
          why:'$1/(1+j0)^{2}=1$, e a área $\\int_0^\\infty t\\,e^{-t}\\,\\d t$ é $1$.'}}]}
  ]}
]},

{ id:'m5-props-diff', module:'M5', nav:'Propriedades · diferenciação', title:'Diferenciação no Tempo', src:'p. 53',
  objective:'Demonstrar corretamente a propriedade de diferenciação e expor o passo que os alunos repetem.',
  keywords:'propriedade de diferenciacao diferenciação jw X variavel variável de integracao integração passo falso sob a integral', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Propriedades', src:'p. 53'},
  {t:'title', text:'Diferenciação no Tempo'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=AX({xr:[-6,6],yr:[-1.5,2.0],xlabel:'\\omega\\;(\\text{rad/s})',xpi:PI/2,ylabel:'\\text{espectro}',ytarget:4});
      a.curve(w=>Math.sqrt(PI)*Math.exp(-w*w/4),{color:C.in,n:1600});
      a.curve(w=>w*Math.sqrt(PI)*Math.exp(-w*w/4),{color:C.out,n:1600});
      return a.svg(); },
      caption:'Para $x(t)=e^{-t^{2}}$: seu espectro e a parte imaginária do espectro de $\\d x/\\d t$. O fator $j\\omega$ remove as baixas frequências e eleva as altas.'},
    {t:'legend', at:'tl', items:[['in','$X(j\\omega)$'],['out','$\\operatorname{Im}\\{j\\omega X(j\\omega)\\}$']]}
  ], right:[
    {t:'eq', tex:'\\frac{\\d x}{\\d t}=\\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}X(j\\omega)\\,\\frac{\\partial}{\\partial t}e^{j\\omega t}\\,\\d\\omega=\\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}\\bigl[j\\omega X(j\\omega)\\bigr]e^{j\\omega t}\\,\\d\\omega', label:'Derive a integral de síntese',
      note:'Só $e^{j\\omega t}$ depende de $t$. O lado direito é a integral de síntese de $j\\omega X(j\\omega)$.'},
    {t:'reveal', at:1, items:[
      {t:'eq', key:true, tex:'\\frac{\\d x}{\\d t}\\;\\longleftrightarrow\\;j\\omega\\,X(j\\omega),\\qquad \\frac{\\d^{n}x}{\\d t^{n}}\\;\\longleftrightarrow\\;(j\\omega)^{n}X(j\\omega)', label:'Diferenciação',
        note:'Uma equação diferencial se torna uma equação algébrica em $j\\omega$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'err', head:'Não misture os domínios', html:'$\\d x/\\d t=j\\omega\\,x(t)$ é falso: $\\omega$ é a variável de integração, não uma constante do sinal. Para $e^{-t^{2}}$ em $t=1$, $\\d x/\\d t=-0.7358$, enquanto $j3\\,x(1)=1.1036j$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x(t)\\leftrightarrow X(j\\omega)$ com $X(j2)=0.5$.<div class="nsep"></div>Quanto vale a transformada de $\\d x/\\d t$ em $\\omega=2$?',
        ask:{key:'m5-props-diff', choices:['$j$','$1$','$0.25$'], answer:0,
          why:'$j\\omega X(j\\omega)=j2\\cdot0.5=j$.'}}]}
  ]}
]},

{ id:'m5-step', module:'M5', nav:'Exemplo resolvido · o degrau unitário', title:'Transformada do Degrau Unitário', src:'p. 53',
  objective:'Deduzir a transformada do degrau unitário a partir da função sinal e de sua média.',
  keywords:'degrau unitario unitário transformada funcao função sinal sgn media média um meio pi delta 1 sobre j omega limite e^{-a|t|} impar ímpar', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Propriedades', src:'p. 53'},
  {t:'title', text:'Transformada do Degrau Unitário'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'a', label:'$a$', min:0.05, max:2, step:0.05, v:0.5, show:v=>'$'+(Math.round(v*100)/100)+'$'}]},
      svg:v=>{
      const av=v?v.a:0.5;
      const a=AX({xr:[-6,6],yr:[-1.5,2.1],xlabel:'t\\;(\\text{s})',ylabel:'\\text{amplitude}',yticksOverride:[-1,1],xtarget:7});
      a.curve(t=>Math.sign(t),{color:C.mid,dash:'9 6',n:2400});
      a.curve(t=>Math.exp(-av*Math.abs(t))*Math.sign(t),{color:C.in,n:2400});
      return a.svg(); },
      caption:'Ao diminuir $a$, $e^{-a|t|}\\operatorname{sgn}(t)$ se aproxima de $\\operatorname{sgn}(t)$, que vale $1$ para $t>0$ e $-1$ para $t<0$.'},
    {t:'legend', at:'tl', items:[['in','$e^{-a|t|}\\operatorname{sgn}(t)$'],['mid','$\\operatorname{sgn}(t)$',true]]}
  ], right:[
    {t:'eq', tex:'e^{-a|t|}\\operatorname{sgn}(t)\\;\\longleftrightarrow\\;\\frac{1}{a+j\\omega}-\\frac{1}{a-j\\omega}=\\frac{-2j\\omega}{a^{2}+\\omega^{2}}\\;\\xrightarrow{\\;a\\to0\\;}\\;\\frac{2}{j\\omega}', label:'Passo 1 · A função sinal',
      note:'Divida a integral de análise em $t=0$ e use $e^{-at}u(t)\\leftrightarrow1/(a+j\\omega)$ de cada lado. Em $\\omega=0$ o valor é $0$ para todo $a$, então nenhum impulso aparece.'},
    {t:'reveal', at:1, items:[
      {t:'eq', key:true, tex:'u(t)=\\underbrace{\\tfrac12}_{\\text{média}}+\\underbrace{\\tfrac12\\operatorname{sgn}(t)}_{\\text{parte ímpar}}\\;\\longleftrightarrow\\;\\pi\\delta(\\omega)+\\frac{1}{j\\omega}', label:'Passo 2 · Some a média',
        note:'A constante $\\tfrac12$ dá $\\tfrac12\\cdot2\\pi\\delta(\\omega)$. A parte ímpar dá $\\tfrac12\\cdot2/(j\\omega)$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Verificação', html:'$\\d u/\\d t=\\delta(t)$, cuja transformada é $1$. A diferenciação multiplica por $j\\omega$: $j\\omega\\cdot\\dfrac{1}{j\\omega}=1$, e $\\omega\\,\\delta(\\omega)=0$ elimina o impulso.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$u(-t)=\\tfrac12-\\tfrac12\\operatorname{sgn}(t)$.<div class="nsep"></div>Qual é a sua transformada?',
        ask:{key:'m5-step', choices:['$\\pi\\delta(\\omega)-\\dfrac{1}{j\\omega}$','$-\\pi\\delta(\\omega)+\\dfrac{1}{j\\omega}$','$\\dfrac{1}{j\\omega}$'], answer:0,
          why:'A média continua sendo $\\tfrac12$; só a parte ímpar troca de sinal.'}}]}
  ]}
]},

{ id:'m5-props-int', module:'M5', nav:'Propriedades · integração', title:'Integração no Tempo', src:'p. 53',
  objective:'Enunciar a propriedade de integração com seu termo de impulso e mostrar de onde vem esse termo.',
  keywords:'propriedade de integração integral cumulativa impulso na origem pi X(0) delta omega termo cc área média nula', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Propriedades', src:'p. 53'},
  {t:'title', text:'Integração no Tempo'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$\\text{área }1$: estabiliza em $1$','$\\text{área }0$: volta a $0$']},
      svg:v=>{
      const f=cl(v?v.frame:0);
      const a=AX({xr:[-1,4],yr:[-1.35,1.5],xlabel:'t\\;(\\text{s})',ylabel:'\\text{amplitude}',yticksOverride:[-1,1],xtarget:6});
      fade(a,1-f,()=>{ a.curve(t=>(t>0&&t<1)?1:0,{color:C.in,dash:'9 6',n:2600});
        a.curve(t=>t<=0?0:(t<1?t:1),{color:C.out,n:2600}); });
      fade(a,f,()=>{ a.curve(t=>(t>0&&t<1)?1:((t>=1&&t<2)?-1:0),{color:C.in,dash:'9 6',n:2600});
        a.curve(t=>t<=0?0:(t<1?t:(t<2?2-t:0)),{color:C.out,n:2600}); });
      return a.svg(); },
      caption:'Um pulso e sua integral cumulativa. Com área $1$, a integral se estabiliza numa constante, o que exige um impulso em $\\omega=0$. Com área $0$, isso não ocorre.'},
    {t:'legend', items:[['in','$x(t)$',true],['out','$\\int_{-\\infty}^{t}x(\\tau)\\,\\d\\tau$']]}
  ], right:[
    {t:'eq', key:true, tex:'\\int_{-\\infty}^{t}x(\\tau)\\,\\d\\tau\\;\\longleftrightarrow\\;\\frac{X(j\\omega)}{j\\omega}+\\pi X(0)\\,\\delta(\\omega)', label:'Integração'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'x(t)*u(t)\\;\\longleftrightarrow\\;X(j\\omega)\\left[\\frac{1}{j\\omega}+\\pi\\delta(\\omega)\\right]=\\frac{X(j\\omega)}{j\\omega}+\\pi X(0)\\,\\delta(\\omega)', label:'Demonstração',
        note:'A integral cumulativa é $x*u$, e $u(t)\\leftrightarrow\\tfrac{1}{j\\omega}+\\pi\\delta(\\omega)$. As transformadas se multiplicam (Seção 5.5), e $\\delta(\\omega)$ retém só $X(0)$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'err', head:'Mantenha o termo de impulso', html:'$X(0)=\\int x(t)\\,\\d t$, a área. Quando ela não é zero, a integral cumulativa se estabiliza numa constante, e uma constante tem um impulso em $\\omega=0$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x(t)=1$ em $0<t<2$ e $0$ nos demais pontos.<div class="nsep"></div>Que peso tem o termo de impulso?',
        ask:{key:'m5-props-int', choices:['$2\\pi$','$\\pi$','$0$'], answer:0,
          why:'$X(0)=2$, a área, então $\\pi X(0)=2\\pi$.'}}]}
  ]}
]},

{ id:'m5-props-deriv-ex', module:'M5', nav:'Exemplo resolvido · transformada por diferenciação', title:'Transformada por Diferenciação', src:'p. 53',
  objective:'Determinar a transformada de um trapézio derivando-o para obter dois pulsos.',
  keywords:'exemplo resolvido trapézio derivar pulsos propriedade de integração G(0) área 3 linear por partes', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Exemplo resolvido', src:'p. 53'},
  {t:'title', text:'Transformada por Diferenciação'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$x(t)$: um trapézio','$g(t)=\\d x/\\d t$: dois pulsos']},
      svg:v=>{
      const f=cl(v?v.frame:0);
      const a=AX({xr:[-3,3],yr:[-1.5,2.1],xlabel:'t\\;(\\text{s})',ylabel:'\\text{amplitude}',yticksOverride:[-1,1],xtarget:7});
      const x=t=>{ const u=Math.abs(t); return u<1?1:(u<2?2-u:0); };
      const g=t=>[-2,-1,1,2].some(c=>Math.abs(t-c)<0.004)?NaN:((t>-2&&t<-1)?1:((t>1&&t<2)?-1:0));
      fade(a,1-f,()=>a.curve(x,{color:C.in,n:2400}));
      fade(a,f,()=>{ a.curve(x,{color:C.in,dash:'9 6',n:2400}); a.curve(g,{color:C.mid,n:3000}); });
      return a.svg(); },
      caption:'As rampas viram pulsos de altura $\\pm1$; as partes planas viram $0$. Pulsos têm transformada conhecida.'},
    {t:'legend', items:[['in','$x(t)$'],['mid','$g(t)$']]}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$x(t)=1$ para $|t|\\le1$, $2-|t|$ para $1<|t|<2$, $0$ nos demais pontos. Determine $X(j\\omega)$.<div class="nsep"></div>Quanto vale $G(j0)$, a área de $g$?',
      ask:{key:'m5-props-deriv-ex', choices:['$0$','$3$','$2$'], answer:0}},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Método', html:'<ol class="steps"><li>Derive: $g=1$ em $(-2,-1)$ e $-1$ em $(1,2)$.</li><li>Transforme $g$ com o pulso de largura unitária $\\leftrightarrow2\\sin(\\omega/2)/\\omega$ e o deslocamento no tempo.</li><li>Integre de volta: $X=G/(j\\omega)+\\pi G(0)\\delta(\\omega)$, e $G(0)=0$.</li></ol>'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', key:true, tex:'\\begin{aligned}G(j\\omega)&=\\bigl(e^{j1.5\\omega}-e^{-j1.5\\omega}\\bigr)\\frac{2\\sin(\\omega/2)}{\\omega}=\\frac{4j\\sin(1.5\\omega)\\sin(\\omega/2)}{\\omega}\\\\X(j\\omega)&=\\frac{G(j\\omega)}{j\\omega}=\\frac{4\\sin(1.5\\omega)\\sin(\\omega/2)}{\\omega^{2}}\\end{aligned}', label:'Solução',
        note:'O pulso centrado em $-1.5$ traz $e^{j1.5\\omega}$, o centrado em $1.5$ traz $-e^{-j1.5\\omega}$, e $e^{j\\theta}-e^{-j\\theta}=2j\\sin\\theta$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Verificação', html:'Para $\\omega$ pequeno, $\\sin(1.5\\omega)\\approx1.5\\omega$ e $\\sin(\\omega/2)\\approx\\omega/2$, então $X(j0)=4\\cdot1.5\\cdot0.5=3$. O trapézio tem área $\\tfrac12(2+4)\\cdot1=3$. $X$ é real e par, como $x$.'}]}
  ]}
]},

{ id:'m5-props-scale', module:'M5', nav:'Propriedades · mudança de escala no tempo', title:'Mudança de Escala no Tempo', src:'p. 53',
  objective:'Demonstrar a propriedade de mudança de escala para um fator positivo e ler o que ela faz com um espectro.',
  keywords:'mudança de escala no tempo 1/|a| substituição comprimir expandir espectro largura altura', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Propriedades', src:'p. 53'},
  {t:'title', text:'Mudança de Escala no Tempo'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'a', label:'$a$', min:0.5, max:3, step:0.25, v:2, show:v=>'$'+v+'$'}]},
      svg:v=>{
      const av=v?v.a:2;
      const a=AX({xr:[-13,13],yr:[-1.0,4.4],xlabel:'\\omega\\;(\\text{rad/s})',xpi:PI,ylabel:'\\text{espectro}',yticksOverride:[0,1,2,3,4]});
      a.curve(w=>rectFT(w,1),{color:C.in,dash:'9 6',n:2400});
      a.curve(w=>rectFT(w/av,1)/av,{color:C.out,n:2400});
      return a.svg(); },
      caption:'O pulso de meia largura $1$ e a transformada de $x(at)$. Para $a>1$, o espectro fica $a$ vezes mais largo, e sua altura é multiplicada por $1/a$.'},
    {t:'legend', items:[['in','$X(j\\omega)$',true],['out','$\\tfrac{1}{a}X(j\\omega/a)$']]}
  ], right:[
    {t:'eq', key:true, tex:'x(at)\\;\\longleftrightarrow\\;\\frac{1}{|a|}\\,X\\!\\left(j\\frac{\\omega}{a}\\right),\\qquad a\\neq0', label:'Mudança de escala no tempo',
      note:'O módulo fica em $a$ no fator, não no argumento.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\int_{-\\infty}^{\\infty}x(at)\\,e^{-j\\omega t}\\,\\d t=\\frac{1}{a}\\int_{-\\infty}^{\\infty}x(\\tau)\\,e^{-j(\\omega/a)\\tau}\\,\\d\\tau=\\frac{1}{a}\\,X\\!\\left(j\\frac{\\omega}{a}\\right)', label:'Demonstração para $a>0$',
        note:'Faça $\\tau=at$, então $\\d t=\\d\\tau/a$. Para $a>0$, os limites mantêm a ordem, e $1/a=1/|a|$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'warn', head:'Leitura', html:'Comprima um sinal no tempo e seu espectro se alarga. Expanda-o e o espectro se estreita. É a relação inversa da Seção 5.2.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x(t)\\leftrightarrow X(j\\omega)$ com $X(j0)=6$.<div class="nsep"></div>Quanto vale a transformada de $x(3t)$ em $\\omega=0$?',
        ask:{key:'m5-props-scale', choices:['$2$','$18$','$6$'], answer:0,
          why:'$\\tfrac13X(j0)=2$: a área de $x(3t)$ é um terço da área de $x$.'}}]}
  ]}
]},

{ id:'m5-props-scale-b', module:'M5', nav:'Propriedades · um fator negativo', title:'Mudança de Escala por um Fator Negativo', src:'p. 53',
  objective:'Demonstrar a propriedade de mudança de escala para um fator negativo sem contar a reflexão duas vezes.',
  keywords:'mudança de escala no tempo a negativo reflexão limites substituição controle do sinal algébrico demonstração reflexão no tempo', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Propriedades', src:'p. 53'},
  {t:'title', text:'Mudança de Escala por um Fator Negativo'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=AX({xr:[-5,5],yr:[-0.15,1.3],xlabel:'t\\;(\\text{s})',ylabel:'\\text{amplitude}',yticksOverride:[0,0.5,1]});
      a.curve(t=>t<0?0:Math.exp(-t),{color:C.in,dash:'9 6',n:2400});
      a.curve(t=>t>0?0:Math.exp(t),{color:C.out,n:2400});
      return a.svg(); },
      caption:'$x(t)=e^{-t}u(t)$ e sua reflexão $x(-t)$, o caso $a=-1$.'},
    {t:'legend', items:[['in','$x(t)$',true],['out','$x(-t)$']]}
  ], right:[
    {t:'eq', tex:'\\frac{1}{a}\\int_{+\\infty}^{-\\infty}x(\\tau)\\,e^{-j(\\omega/a)\\tau}\\,\\d\\tau=-\\frac{1}{a}\\int_{-\\infty}^{\\infty}x(\\tau)\\,e^{-j(\\omega/a)\\tau}\\,\\d\\tau=\\frac{1}{|a|}\\,X\\!\\left(j\\frac{\\omega}{a}\\right)', label:'Demonstração para $a<0$',
      note:'Com $\\tau=at$ e $a<0$, $t\\to-\\infty$ leva a $\\tau\\to+\\infty$. Trocar os limites custa um sinal de menos, e $-1/a=1/|a|$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'err', head:'Contar a reflexão duas vezes', html:'Inverter os limites <b>e</b> escrever um $-1$ extra aplica a correção duas vezes. O resultado, $-\\tfrac{1}{|a|}X(j\\omega/a)$, está errado. Faça a reflexão uma vez só.'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', key:true, tex:'x(-t)\\;\\longleftrightarrow\\;X(-j\\omega)', label:'Reflexão no tempo, $a=-1$'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x(t)=e^{-t}u(t)\\leftrightarrow1/(1+j\\omega)$.<div class="nsep"></div>Qual é a transformada de $x(-t)$?',
        ask:{key:'m5-props-scale-b', choices:['$1/(1-j\\omega)$','$-1/(1+j\\omega)$','$1/(1+j\\omega)$'], answer:0,
          why:'$X(-j\\omega)=1/(1-j\\omega)$.'}}]}
  ]}
]},

{ id:'m5-props-scale-ex', module:'M5', nav:'Exemplo resolvido · mudança de escala de uma banda', title:'Exemplo de Mudança de Escala no Tempo', src:'p. 53',
  objective:'Aplicar a propriedade de mudança de escala nos dois sentidos e conferir alturas e larguras.',
  keywords:'exemplo resolvido mudança de escala banda altura largura área invariante 2 e 0.5', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Exemplo resolvido', src:'p. 53'},
  {t:'title', text:'Exemplo de Mudança de Escala no Tempo'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$x(0.5t)$: altura $2$ em $|\\omega|<\\pi$','$x(t)$: altura $1$ em $|\\omega|<2\\pi$','$x(2t)$: altura $0.5$ em $|\\omega|<4\\pi$']},
      svg:v=>{
      const f=v?v.frame:0;
      const a=AX({xr:[-16,16],yr:[-0.3,2.5],xlabel:'\\omega\\;(\\text{rad/s})',xpi:PI,ylabel:'\\text{espectro}',yticksOverride:[0,0.5,1,2]});
      [[PI,2,C.in,1-cl(f)],[2*PI,1,C.mid,cl(f)*(1-cl(f-1))],[4*PI,0.5,C.out,cl(f-1)]].forEach(([W,H,col,o])=>fade(a,o,()=>{
        a.area(w=>Math.abs(w)<W?H:0,-16,16,{color:col+'29',n:900});
        a.curve(w=>Math.abs(w)<W?H:0,{color:col,n:3000}); }));
      return a.svg(); },
      caption:'Os três espectros. Cada área sombreada vale $4\\pi$.'}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$X(j\\omega)=1$ em $|\\omega|<2\\pi$ e $0$ nos demais pontos.<div class="nsep"></div>Onde fica a borda da banda da transformada de $x(2t)$?',
      ask:{key:'m5-props-scale-ex', choices:['$4\\pi$','$\\pi$','$2\\pi$'], answer:0}},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Método', html:'Aplique $x(at)\\leftrightarrow\\tfrac{1}{|a|}X(j\\omega/a)$ uma vez para $a=0.5$ e outra para $a=2$.'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', key:true, tex:'\\begin{aligned}x(0.5t)&\\;\\longleftrightarrow\\;2X(j2\\omega)=2\\ \\text{em}\\ |\\omega|<\\pi\\\\x(2t)&\\;\\longleftrightarrow\\;0.5X(j\\omega/2)=0.5\\ \\text{em}\\ |\\omega|<4\\pi\\end{aligned}', label:'Solução',
        note:'$|2\\omega|<2\\pi$ é $|\\omega|<\\pi$, e $|\\omega/2|<2\\pi$ é $|\\omega|<4\\pi$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Verificação', html:'As áreas são $2\\cdot2\\pi$, $1\\cdot4\\pi$ e $0.5\\cdot8\\pi$, todas iguais a $4\\pi$. Como $\\int X\\,\\d\\omega=2\\pi x(0)$, a mudança de escala no tempo não altera $x(0)$.'}]}
  ]}
]},

{ id:'m5-duality', module:'M5', nav:'Dualidade', title:'Dualidade', src:'p. 54',
  objective:'Enunciar e demonstrar a dualidade com o argumento correto no lado direito.',
  keywords:'dualidade X(t) 2 pi x(-w) demonstração troca dos nomes das variáveis simetria do par', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Propriedades', src:'p. 54'},
  {t:'title', text:'Dualidade'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>P.blocks({w:560,h:380,items:[
      {t:'box',x:20,y:60,w:170,h:66,label:'x(t)',tex:true,fs:21,color:C.in},
      {t:'box',x:370,y:60,w:170,h:66,label:'X(j\\omega)',tex:true,fs:21,color:C.mid},
      {t:'arrow',x1:190,y1:93,x2:370,y2:93,label:'\\mathcal{F}',tex:true,color:C.coral},
      {t:'box',x:20,y:250,w:170,h:66,label:'X(t)',tex:true,fs:21,color:C.mid},
      {t:'box',x:370,y:250,w:170,h:66,label:'2\\pi x(-\\omega)',tex:true,fs:21,color:C.in},
      {t:'arrow',x1:190,y1:283,x2:370,y2:283,label:'\\mathcal{F}',tex:true,color:C.coral},
      {t:'line',d:'M105,126 L105,250',color:C.slate},
      {t:'line',d:'M455,126 L455,250',color:C.slate},
      {t:'text',x:118,y:194,anchor:'start',label:'\\text{lido como sinal}',tex:true,fs:15,color:C.slate},
      {t:'text',x:442,y:194,anchor:'end',label:'\\text{refletido, vezes }2\\pi',tex:true,fs:15,color:C.slate}
    ]}), caption:'Leia o primeiro par uma segunda vez, com os papéis dos domínios trocados.'}
  ], right:[
    {t:'eq', key:true, tex:'x(t)\\;\\longleftrightarrow\\;X(j\\omega)\\quad\\Longrightarrow\\quad X(t)\\;\\longleftrightarrow\\;2\\pi\\,x(-\\omega)', label:'Dualidade',
      note:'O argumento é $-\\omega$, um número real, não $-j\\omega$: $x$ designa um sinal.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'2\\pi\\,x(\\omega)=\\int_{-\\infty}^{\\infty}X(jt)\\,e^{j\\omega t}\\,\\d t\\;\\;\\Longrightarrow\\;\\;2\\pi\\,x(-\\omega)=\\int_{-\\infty}^{\\infty}X(jt)\\,e^{-j\\omega t}\\,\\d t', label:'Demonstração',
        note:'Troque os nomes $t$ e $\\omega$ na equação de síntese e depois substitua $\\omega$ por $-\\omega$. O lado direito é a integral de análise de $X(t)$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'ok', head:'Para que serve a dualidade', html:'Cada par dá um segundo par sem custo. O deslocamento no tempo e o deslocamento na frequência são uma regra lida duas vezes.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$e^{-|t|}\\leftrightarrow\\dfrac{2}{1+\\omega^{2}}$.<div class="nsep"></div>Qual é a transformada de $\\dfrac{2}{1+t^{2}}$?',
        ask:{key:'m5-duality', choices:['$2\\pi e^{-|\\omega|}$','$e^{-|\\omega|}$','$2\\pi e^{-\\omega}$'], answer:0,
          why:'A dualidade dá $2\\pi x(-\\omega)=2\\pi e^{-|\\omega|}$.'}}]}
  ]}
]},

{ id:'m5-duality-ex', module:'M5', nav:'Exemplo resolvido · dualidade', title:'Exemplo de Dualidade', src:'pp. 54–55',
  objective:'Usar a dualidade no pulso retangular e confirmar o resultado de forma independente.',
  keywords:'exemplo resolvido dualidade retângulo sinc nos dois sentidos 2 pi banda verificação', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Exemplo resolvido', src:'pp. 54–55'},
  {t:'title', text:'Exemplo de Dualidade'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=AX({xr:[-6,6],yr:[-0.6,7.6],xlabel:'\\omega\\;(\\text{rad/s})',xpi:PI/2,ylabel:'X_2(j\\omega)',yticksOverride:[0,3.1416,6.2832],ytickfmt:v=>v.toFixed(2)});
      a.area(w=>Math.abs(w)<PI?2*PI:0,-6,6,{color:C.out+'29',n:900});
      a.curve(w=>Math.abs(w)<PI?2*PI:0,{color:C.out,n:3000});
      return a.svg(); },
      caption:'A transformada de $x_2(t)=2\\sin(Wt)/t$ para $W=\\pi$: uma banda de altura $2\\pi$ em $|\\omega|<W$.'}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$x_1(t)=1$ em $|t|<W$, então $X_1(j\\omega)=2\\sin(W\\omega)/\\omega$.<div class="nsep"></div>Que altura tem a transformada de $x_2(t)=2\\sin(Wt)/t$?',
      ask:{key:'m5-duality-ex', choices:['$2\\pi$','$1$','$2W$'], answer:0}},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'X_2(j\\omega)=2\\pi\\,x_1(-\\omega)=\\begin{cases}2\\pi,&|\\omega|<W\\\\0,&|\\omega|>W\\end{cases}', label:'Caminho 1 · dualidade',
        note:'$x_2$ é $X_1$ lido no tempo. $x_1$ é par, então a reflexão não muda nada.'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', key:true, tex:'\\frac{1}{2\\pi}\\int_{-W}^{W}2\\pi\\,e^{j\\omega t}\\,\\d\\omega=\\frac{e^{jWt}-e^{-jWt}}{jt}=\\frac{2\\sin(Wt)}{t}', label:'Caminho 2 · síntese',
        note:'A banda devolve $x_2$, então o par vale sem usar a dualidade.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Verificação', html:'$X_2(j0)=2\\pi$ para todo $W$. No tempo, $x_2(0)=2W$ pela regra de l’Hôpital. Com $\\operatorname{sinc}(\\theta)=\\sin\\theta/\\theta$, $x_2(t)=2W\\operatorname{sinc}(Wt)$.'}]}
  ]}
]},

{ id:'m5-parseval', module:'M5', nav:'Parseval', title:'Relação de Parseval', src:'p. 55',
  objective:'Demonstrar a relação de Parseval e fixar a normalização sob a qual a energia é medida.',
  keywords:'parseval energia densidade espectral R = 1 ohm normalizada demonstração troca das integrais', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Propriedades', src:'p. 55'},
  {t:'title', text:'Relação de Parseval'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=AX({xr:[-8,8],yr:[-0.1,1.25],xlabel:'\\omega\\;(\\text{rad/s})',xpi:PI,ylabel:'|X(j\\omega)|^{2}',yticksOverride:[0,0.5,1]});
      a.area(w=>1/(1+w*w),-8,8,{color:C.mid+'29',n:900});
      a.curve(w=>1/(1+w*w),{color:C.mid,n:2400});
      return a.svg(); },
      caption:'A densidade espectral de energia de $e^{-t}u(t)$, $|X(j\\omega)|^{2}=1/(1+\\omega^{2})$. A energia é sua área dividida por $2\\pi$.'}
  ], right:[
    {t:'note', kind:'def', head:'Energia normalizada', html:'Todo sinal é uma tensão sobre $R=1\\,\\Omega$. A potência é $|x(t)|^{2}$, e a energia é sua integral, em joules.'},
    {t:'reveal', at:1, items:[
      {t:'eq', key:true, tex:'E_{\\infty}=\\int_{-\\infty}^{\\infty}|x(t)|^{2}\\,\\d t=\\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}|X(j\\omega)|^{2}\\,\\d\\omega', label:'Relação de Parseval',
        note:'O $1/2\\pi$ fica do lado da frequência, como na equação de síntese.'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', tex:'\\int|x|^{2}\\d t=\\int x(t)\\left[\\frac{1}{2\\pi}\\int X^{*}(j\\omega)e^{-j\\omega t}\\d\\omega\\right]\\d t=\\frac{1}{2\\pi}\\int X^{*}(j\\omega)\\,X(j\\omega)\\,\\d\\omega', label:'Demonstração',
        note:'Escreva $|x|^{2}=x\\,x^{*}$, substitua o conjugado da síntese e troque a ordem das duas integrais.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x(t)=e^{-2t}u(t)$.<div class="nsep"></div>Qual é a sua energia?',
        ask:{key:'m5-parseval', choices:['$0.25$ J','$0.5$ J','$1$ J'], answer:0,
          why:'$\\int_0^\\infty e^{-4t}\\,\\d t=1/4$ J, em qualquer um dos domínios.'}}]}
  ]}
]},

{ id:'m5-parseval-b', module:'M5', nav:'Parseval · nos dois domínios', title:'Energia nos Dois Domínios', src:'p. 55',
  objective:'Calcular a energia da exponencial unilateral no tempo e na frequência.',
  keywords:'parseval verificação exponencial unilateral energia 1/(2a) integral arctan dois domínios', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Propriedades', src:'p. 55'},
  {t:'title', text:'Energia nos Dois Domínios'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=AX({xr:[-1,5],yr:[-0.1,1.25],xlabel:'t\\;(\\text{s})',ylabel:'|x(t)|^{2}',yticksOverride:[0,0.5,1]});
      a.area(t=>t<0?0:Math.exp(-2*t),0,5,{color:C.in+'29',n:900});
      a.curve(t=>t<0?0:Math.exp(-2*t),{color:C.in,n:2400});
      return a.svg(); },
      caption:'$|x(t)|^{2}=e^{-2t}u(t)$ para $a=1$. Sua área é $0.5$ J, igual a $\\tfrac{1}{2\\pi}$ vezes a área do slide anterior.'}
  ], right:[
    {t:'eq', tex:'E_{\\infty}=\\int_{0}^{\\infty}e^{-2at}\\,\\d t=\\left[\\frac{e^{-2at}}{-2a}\\right]_{0}^{\\infty}=\\frac{1}{2a}', label:'Domínio do tempo'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'E_{\\infty}=\\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}\\frac{\\d\\omega}{a^{2}+\\omega^{2}}=\\frac{1}{2\\pi}\\cdot\\frac{1}{a}\\int_{-\\infty}^{\\infty}\\frac{\\d u}{1+u^{2}}=\\frac{1}{2\\pi}\\cdot\\frac{\\pi}{a}=\\frac{1}{2a}', label:'Domínio da frequência',
        note:'Faça $u=\\omega/a$, então $\\d\\omega=a\\,\\d u$. A última integral é $[\\tan^{-1}u]_{-\\infty}^{\\infty}=\\pi$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'warn', head:'O passo que se usa', html:'A demonstração precisa de $|x|^{2}=x\\,x^{*}$, que é $x^{2}$ para um sinal real. Sem o $1/2\\pi$, o segundo caminho daria $2\\pi$ vezes o valor correto.'}]}
  ]}
]},

{ id:'m5-parseval-ex', module:'M5', nav:'Exemplo resolvido · Parseval', title:'Exemplo da Relação de Parseval', src:'p. 55',
  objective:'Calcular uma energia no domínio da frequência e confirmar o pico no domínio do tempo.',
  keywords:'exemplo resolvido parseval duas bandas energia 10 joules pico 6 eleve a altura ao quadrado', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Exemplo resolvido', src:'p. 55'},
  {t:'title', text:'Exemplo da Relação de Parseval'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$X_3(j\\omega)$','$|X_3(j\\omega)|^{2}$: área $20\\pi$']},
      svg:v=>{
      const f=cl(v?v.frame:0);
      const a=AX({xr:[-16,16],yr:[-0.4,4.6],xlabel:'\\omega\\;(\\text{rad/s})',xpi:PI,ylabel:'\\text{espectro}',yticksOverride:[0,1,2,4]});
      const X=w=>Math.abs(w)<2*PI?2:(Math.abs(w)<4*PI?1:0);
      fade(a,1-f,()=>{ a.area(X,-16,16,{color:C.mid+'29',n:1200}); a.curve(X,{color:C.mid,n:4000}); });
      fade(a,f,()=>{ a.area(w=>X(w)*X(w),-16,16,{color:C.out+'29',n:1200}); a.curve(w=>X(w)*X(w),{color:C.out,n:4000}); });
      return a.svg(); },
      caption:'O espectro e, depois, o seu quadrado. A energia é a área sob o quadrado, dividida por $2\\pi$.'}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$X_3(j\\omega)=2$ em $|\\omega|<2\\pi$, $1$ em $2\\pi<|\\omega|<4\\pi$, $0$ além disso, com $R=1\\,\\Omega$.<div class="nsep"></div>Qual é a energia de $x_3$?',
      ask:{key:'m5-parseval-ex', choices:['$10$ J','$6$ J','$20\\pi$ J'], answer:0}},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'E_{\\infty}=\\frac{1}{2\\pi}\\Bigl[\\underbrace{1\\cdot2\\pi}_{-4\\pi<\\omega<-2\\pi}+\\underbrace{4\\cdot4\\pi}_{|\\omega|<2\\pi}+\\underbrace{1\\cdot2\\pi}_{2\\pi<\\omega<4\\pi}\\Bigr]', label:'Soma de retângulos'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', key:true, tex:'E_{\\infty}=\\frac{20\\pi}{2\\pi}=10\\ \\text{J}', label:'Solução'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'warn', head:'Eleve a altura ao quadrado', html:'As alturas sem elevar ao quadrado dão $\\tfrac{1}{2\\pi}[2\\cdot4\\pi+1\\cdot4\\pi]=6$. Isso não é a energia; é o pico $x_3(0)$.'}]}
  ]}
]},

realGallery({ id:'m5-real-props', nav:'Propriedades ao nosso redor',
  title:'Propriedades ao Nosso Redor', eyebrow:'Módulo 5 · Propriedades', src:'pp. 51–55',
  objective:'Reconhecer um atraso, uma mudança de velocidade e uma diferença em sinais do dia a dia.',
  keywords:'exemplos eco atraso fita velocidade dobrada mudança de escala série defasada primeira diferença propriedades',
  figs:[
    [()=>{ const a=P.Axes(EXO({xr:[-5,60],yr:[-1.1,1.4],xlabel:'t\\;(\\text{ms})',ylabel:'p(t)\\;(\\text{Pa})',xstep:10}));
      a.curve(t=>t<0?0:Math.exp(-t/6)*Math.sin(2*PI*0.25*t),{color:C.in,n:3000});
      a.curve(t=>t<40?0:0.5*Math.exp(-(t-40)/6)*Math.sin(2*PI*0.25*(t-40)),{color:C.out,n:3000});
      return a.svg(); }, 'Um estalo e seu eco numa parede: $p(t)+0.5\\,p(t-40)$, com $t$ em ms.',
      [['in','$p(t)$'],['out','$0.5\\,p(t-40)$']]],
    [()=>{ const a=P.Axes(EXO({dropX:true,xr:[0,20],yr:[-1.2,1.6],xlabel:'t\\;(\\text{ms})',ylabel:'s(t)',xstep:5}));
      a.curve(t=>Math.sin(2*PI*0.1*t),{color:C.in,dash:'9 6',n:1600});
      a.curve(t=>Math.sin(2*PI*0.2*t),{color:C.out,n:1600});
      return a.svg(); }, 'Uma gravação tocada em velocidade dobrada: $s(2t)$ com $s(t)=\\sin(2\\pi\\,0.1\\,t)$, $t$ em ms.',
      [['in','$s(t)$',true],['out','$s(2t)$']]],
    [()=>{ const a=P.Axes(EXO({xr:[-1,30],yr:[0,560],xlabel:'n\\;(\\text{dia})',ylabel:'\\text{contagem}',xstep:7}));
      a.stem(D(n=>500*Math.exp(-Math.pow((n-10)/4,2)),0,29),{color:C.in,r:2.6});
      a.stem(D(n=>n<7?0:100*Math.exp(-Math.pow((n-17)/4,2)),0,29),{color:C.out,r:2.6});
      return a.svg(); }, 'As internações hospitalares seguem os casos novos uma semana depois: $h[n]=0.2\\,c[n-7]$.',
      [['in','$c[n]$'],['out','$h[n]$']]],
    [()=>{ const d=[0,40,25,0,60,35,50,0,45,30,55,20,0,65,40], o=[]; d.reduce((s,v,i)=>(o[i]=s+v),0);
      const a=P.Axes(EXO({xr:[-0.5,15],yr:[0,560],xlabel:'n\\;(\\text{dia})',ylabel:'\\text{km}',xstep:2}));
      a.stem(o.map((v,n)=>[n,v]),{color:C.in,r:2.6});
      a.stem(d.map((v,n)=>[n,v]),{color:C.out,r:2.6});
      return a.svg(); }, 'A leitura do hodômetro de um carro a cada noite, $o[n]$, e a distância percorrida naquele dia, $o[n]-o[n-1]$.',
      [['in','$o[n]$'],['out','$o[n]-o[n-1]$']], 'tl']
  ],
  notes:[
    {t:'note', kind:'def', head:'Uma operação, uma regra', html:'Um atraso, uma mudança de velocidade e uma diferença atuam, cada um, de modo fixo sobre o espectro.'},
    {t:'note', kind:'warn', head:'Por que isso importa', html:'Conhecida a regra, uma transformada serve à família inteira: todo eco, toda velocidade de reprodução.'}
  ]}),

labScene({ id:'m5-lab-w', lab:'W', nav:'Propriedades da transformada', title:'Uma Operação, Uma Regra Espectral', src:'pp. 51–55',
  objective:'Aplicar uma operação a um pulso e ler o que ela faz com a magnitude e a fase da transformada.',
  keywords:'laboratório propriedades deslocamento no tempo deslocamento na frequência mudança de escala diferenciação magnitude fase parseval' }),

codeScene({ id:'m5-code-props', nav:'Propriedades', title:'Propriedades em Código', src:'pp. 51–55', eyebrow:'Propriedades em código',
  objective:'Verificar numericamente propriedades da transformada em MATLAB e em Python, e prever cada resultado antes de executar o programa.',
  keywords:'código matlab python propriedades deslocamento mudança de escala dualidade parseval energia executar' }),


/* ======================================================= 5.5 convolution and multiplication */

{ id:'m5-conv', module:'M5', nav:'Propriedade da convolução', title:'Propriedade da Convolução', src:'p. 56',
  objective:'Enunciar e demonstrar a propriedade da convolução com um conjunto coerente de símbolos.',
  keywords:'propriedade da convolução multiplicação resposta em frequência lit demonstração premissa símbolos', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Propriedades', src:'p. 56'},
  {t:'title', text:'Propriedade da Convolução'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>P.blocks({w:560,h:380,items:[
      {t:'arrow',x1:20,y1:100,x2:200,y2:100},
      {t:'box',x:200,y:66,w:160,h:68,label:'h(t)',tex:true,fs:21,color:C.h},
      {t:'arrow',x1:360,y1:100,x2:540,y2:100},
      {t:'text',x:110,y:82,label:'x(t)',tex:true,fs:18,color:C.in},
      {t:'text',x:450,y:82,label:'x(t)*h(t)',tex:true,fs:18,color:C.out},
      {t:'arrow',x1:20,y1:270,x2:200,y2:270},
      {t:'box',x:200,y:236,w:160,h:68,label:'H(j\\omega)',tex:true,fs:21,color:C.h},
      {t:'arrow',x1:360,y1:270,x2:540,y2:270},
      {t:'text',x:110,y:252,label:'X(j\\omega)',tex:true,fs:18,color:C.in},
      {t:'text',x:450,y:252,label:'X(j\\omega)H(j\\omega)',tex:true,fs:18,color:C.out},
      {t:'text',x:280,y:190,label:'\\text{o mesmo sistema, visto duas vezes}',tex:true,fs:15,color:C.slate}
    ]}), caption:'Um sistema no tempo e o mesmo sistema na frequência. Só muda a operação entre a entrada e a saída.'}
  ], right:[
    {t:'eq', key:true, tex:'y(t)=x(t)*h(t)\\;\\longleftrightarrow\\;Y(j\\omega)=X(j\\omega)\\,H(j\\omega)', label:'Propriedade da convolução',
      note:'$x$ é a entrada, $h$ a resposta ao impulso, $y$ a saída. {{sym:Hjw|$H(j\\omega)$}} é a resposta em frequência do sistema.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'Y(j\\omega)=\\int x(\\tau)\\left[\\int h(t-\\tau)e^{-j\\omega t}\\d t\\right]\\d\\tau=\\int x(\\tau)\\,e^{-j\\omega\\tau}H(j\\omega)\\,\\d\\tau=X(j\\omega)H(j\\omega)', label:'Demonstração',
        note:'Ponha a convolução dentro da integral de análise e troque a ordem. O colchete interno é o deslocamento no tempo aplicado a $h$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'warn', head:'Mantenha as letras separadas', html:'Há três sinais em jogo: a entrada $x$, a resposta ao impulso $h$ e a saída $y$. Usar $y$ ao mesmo tempo para um segundo sinal livre e para a saída faz o enunciado se referir a si mesmo.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$X(j0)=4$ e $H(j0)=0.5$.<div class="nsep"></div>Quanto vale $Y(j0)$?',
        ask:{key:'m5-conv', choices:['$2$','$4.5$','$8$'], answer:0,
          why:'$Y(j0)=X(j0)H(j0)=4\\cdot0.5=2$.'}}]}
  ]}
]},

{ id:'m5-systems', module:'M5', nav:'Três sistemas simples', title:'Atraso, Diferenciador, Integrador', src:'p. 56',
  objective:'Ler a resposta em frequência de um atraso, de um diferenciador e de um integrador a partir das propriedades.',
  keywords:'resposta em frequência atraso diferenciador integrador e^{-j omega t0} j omega 1 sobre j omega magnitude altas frequências ruído', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Convolução e multiplicação', src:'p. 56'},
  {t:'title', text:'Atraso, Diferenciador, Integrador'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['atraso: $|H(j\\omega)|=1$','diferenciador: $|H(j\\omega)|=|\\omega|$','integrador: $|H(j\\omega)|=1/|\\omega|$ e $\\pi\\delta(\\omega)$']},
      svg:v=>{
      const f=v?v.frame:0;
      const a=AX({xr:[-4,4],yr:[-0.2,4.4],xlabel:'\\omega\\;(\\text{rad/s})',xpi:PI/2,ylabel:'|H(j\\omega)|',yticksOverride:[1,2,3,4]});
      const o=k=>1-cl(Math.abs(f-k));
      fade(a,o(0),()=>a.curve(()=>1,{color:C.h,n:400}));
      fade(a,o(1),()=>a.curve(w=>Math.abs(w),{color:C.h,n:1200}));
      fade(a,o(2),()=>{ a.curve(w=>Math.abs(w)<0.02?NaN:1/Math.abs(w),{color:C.h,n:4000});
        a.impulse(0,PI,{color:C.h,label:false}); });
      return a.svg(); },
      caption:'O atraso passa todas as frequências com ganho $1$. O diferenciador realça as altas frequências; o integrador realça as baixas e tem um impulso de peso $\\pi$ em $\\omega=0$.'}
  ], right:[
    {t:'eq', tex:'\\begin{aligned}y(t)&=x(t-t_0)&&\\longleftrightarrow\\quad H(j\\omega)=e^{-j\\omega t_0}\\\\ y(t)&=\\frac{\\d x}{\\d t}&&\\longleftrightarrow\\quad H(j\\omega)=j\\omega\\\\ y(t)&=\\int_{-\\infty}^{t}x(\\tau)\\,\\d\\tau&&\\longleftrightarrow\\quad H(j\\omega)=\\frac{1}{j\\omega}+\\pi\\delta(\\omega)\\end{aligned}', label:'Leia H a partir de uma propriedade',
      note:'Cada sistema é uma operação deste módulo: um deslocamento, uma derivada, uma integral cumulativa. Sua propriedade dá $Y=HX$ diretamente.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'warn', head:'O que a magnitude diz', html:'Um atraso muda só a fase, de $-\\omega t_0$. Um diferenciador multiplica cada frequência por $|\\omega|$, então também amplifica o ruído de alta frequência. Um integrador faz o contrário.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x(t)=\\cos(2t)$ é a entrada do diferenciador.<div class="nsep"></div>Qual é a amplitude da saída?',
        ask:{key:'m5-systems', choices:['$2$','$1$','$0.5$'], answer:0,
          why:'$|H(j2)|=|j2|=2$; a saída é $-2\\sin(2t)$.'}}]}
  ]}
]},

{ id:'m5-conv-ex', module:'M5', nav:'Exemplo resolvido · duas exponenciais', title:'Convolução de Duas Exponenciais', src:'p. 57',
  objective:'Resolver um problema LIT por transformada e frações parciais, e conferir o pico.',
  keywords:'exemplo resolvido lit duas exponenciais frações parciais método de heaviside pico log 2 um quarto', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Exemplo resolvido', src:'p. 57'},
  {t:'title', text:'Convolução de Duas Exponenciais'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$x(t)$ e $h(t)$','$y(t)=x(t)*h(t)$']},
      svg:v=>{
      const f=cl(v?v.frame:0);
      const a=AX({xr:[-0.9,6],yr:[-0.1,1.2],xlabel:'t\\;(\\text{s})',ylabel:'\\text{amplitude}',yticksOverride:[0,0.25,0.5,1],ytickfmt:v=>String(v)});
      fade(a,1-f,()=>{ a.curve(t=>t<0?0:Math.exp(-t),{color:C.in,n:2000});
        a.curve(t=>t<0?0:Math.exp(-2*t),{color:C.h,n:2000}); });
      fade(a,f,()=>{ a.curve(t=>t<0?0:Math.exp(-t),{color:C.in,dash:'9 6',n:2000});
        a.curve(t=>t<0?0:Math.exp(-t)-Math.exp(-2*t),{color:C.out,n:2000});
        a.point(Math.log(2),0.25,{color:C.coral,r:4.2}); });
      return a.svg(); },
      caption:'Para $a=1$, $b=2$. A saída começa em $0$ e atinge o pico $0.25$ em $t=\\ln2\\approx0.693$ s.'},
    {t:'legend', items:[['in','$x(t)$'],['h','$h(t)$'],['out','$y(t)$']]}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$x(t)=e^{-at}u(t)$ e $h(t)=e^{-bt}u(t)$, com $a,b>0$ e $a\\neq b$.<div class="nsep"></div>Quanto vale $y(0)$?',
      ask:{key:'m5-conv-ex', choices:['$0$','$1$','$1/(a+b)$'], answer:0}},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Método', html:'<ol class="steps"><li>Multiplique: $Y=\\dfrac{1}{(a+j\\omega)(b+j\\omega)}=\\dfrac{A}{a+j\\omega}+\\dfrac{B}{b+j\\omega}$.</li><li>Método de Heaviside: multiplique por $(a+j\\omega)$ e faça $j\\omega=-a$. Assim, $A=\\dfrac{1}{b-a}$ e $B=-A$.</li></ol>'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', key:true, tex:'y(t)=\\frac{e^{-at}-e^{-bt}}{b-a}\\,u(t)', label:'Solução',
        note:'Cada termo se inverte com $e^{-ct}u(t)\\leftrightarrow1/(c+j\\omega)$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Verificação', html:'$y(0)=0$: dois sinais causais não se sobrepõem em $t=0$. Para $a=1$, $b=2$, $y\'(t)=0$ em $t=\\ln2$, onde $y=\\tfrac12-\\tfrac14=0.25$.'}]}
  ]}
]},

{ id:'m5-conv-ex-b', module:'M5', nav:'Duas exponenciais · os espectros', title:'Espectros das Duas Exponenciais', src:'p. 57',
  objective:'Ler a propriedade da convolução como um produto de magnitudes em cada frequência.',
  keywords:'produto de magnitudes |X| |H| |Y| valor cc 0.5 frequência a frequência verificação', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Exemplo resolvido', src:'p. 57'},
  {t:'title', text:'Espectros das Duas Exponenciais'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=AX({xr:[-6,6],yr:[-0.1,1.25],xlabel:'\\omega\\;(\\text{rad/s})',xpi:PI/2,ylabel:'\\text{magnitude}',yticksOverride:[0,0.5,1]});
      a.curve(w=>1/Math.hypot(1,w),{color:C.in,n:1600});
      a.curve(w=>1/Math.hypot(2,w),{color:C.h,n:1600});
      a.curve(w=>1/(Math.hypot(1,w)*Math.hypot(2,w)),{color:C.out,n:1600});
      return a.svg(); },
      caption:'Em cada $\\omega$, a magnitude da saída é o produto das outras duas. Em $\\omega=0$: $1\\times0.5=0.5$.'},
    {t:'legend', items:[['in','$|X(j\\omega)|$'],['h','$|H(j\\omega)|$'],['out','$|Y(j\\omega)|$']]}
  ], right:[
    {t:'eq', tex:'|X(j\\omega)|=\\frac{1}{\\sqrt{1+\\omega^{2}}},\\qquad |H(j\\omega)|=\\frac{1}{\\sqrt{4+\\omega^{2}}}', label:'Para $a=1$, $b=2$'},
    {t:'reveal', at:1, items:[
      {t:'eq', key:true, tex:'|Y(j\\omega)|=|X(j\\omega)|\\,|H(j\\omega)|=\\frac{1}{\\sqrt{(1+\\omega^{2})(4+\\omega^{2})}}', label:'O produto',
        note:'As fases se somam do mesmo modo: $\\angle Y=\\angle X+\\angle H$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$a=1$ e $b=2$.<div class="nsep"></div>Quanto vale $|Y(j1)|$?',
        ask:{key:'m5-conv-ex-b', choices:['$1/\\sqrt{10}\\approx0.316$','$0.5$','$1/\\sqrt{2}\\approx0.707$'], answer:0,
          why:'$|X(j1)|=1/\\sqrt2$ e $|H(j1)|=1/\\sqrt5$, então o produto é $1/\\sqrt{10}$.'}}]}
  ]}
]},

{ id:'m5-conv-lpf', module:'M5', nav:'Exemplo resolvido · filtros em cascata', title:'Cascata de Filtros Passa-Baixas Ideais', src:'p. 58',
  objective:'Multiplicar duas bandas ideais e ler os três picos no domínio do tempo.',
  keywords:'exemplo resolvido passa-baixas ideal cascata a banda mais estreita prevalece picos 8 6 12', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Exemplo resolvido', src:'p. 58'},
  {t:'title', text:'Cascata de Filtros Passa-Baixas Ideais'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$X(j\\omega)$ e $H(j\\omega)$','$Y(j\\omega)=X(j\\omega)H(j\\omega)$']},
      svg:v=>{
      const f=cl(v?v.frame:0);
      const a=AX({xr:[-16,16],yr:[-0.6,7.2],xlabel:'\\omega\\;(\\text{rad/s})',xpi:PI,ylabel:'\\text{espectro}',yticksOverride:[0,2,3,6]});
      fade(a,1-f,()=>{ a.curve(w=>Math.abs(w)<=4*PI?2:0,{color:C.in,n:3000});
        a.curve(w=>Math.abs(w)<=2*PI?3:0,{color:C.h,n:3000,dash:'9 6'}); });
      fade(a,f,()=>{ a.area(w=>Math.abs(w)<=2*PI?6:0,-16,16,{color:C.out+'29',n:900});
        a.curve(w=>Math.abs(w)<=2*PI?6:0,{color:C.out,n:3000}); });
      return a.svg(); },
      caption:'Fora de $|\\omega|\\le2\\pi$ o sistema é zero, então o produto é zero ali. Dentro, vale $2\\times3=6$.'},
    {t:'legend', items:[['in','$X(j\\omega)$'],['h','$H(j\\omega)$',true],['out','$Y(j\\omega)$']]}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$X(j\\omega)=2$ em $|\\omega|\\le4\\pi$ e $H(j\\omega)=3$ em $|\\omega|\\le2\\pi$, ambos nulos fora disso.<div class="nsep"></div>Que altura tem $Y(j\\omega)$?',
      ask:{key:'m5-conv-lpf', choices:['$6$','$5$','$3$'], answer:0}},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Método', html:'Multiplique os espectros frequência a frequência e depois inverta com o par $A$ em $|\\omega|<W$ $\\leftrightarrow A\\sin(Wt)/(\\pi t)$.'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', key:true, tex:'Y(j\\omega)=\\begin{cases}6,&|\\omega|\\le2\\pi\\\\0,&|\\omega|>2\\pi\\end{cases}\\qquad y(t)=\\frac{6\\sin(2\\pi t)}{\\pi t}', label:'Solução'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Verificação', html:'Cada pico é a área de sua banda dividida por $2\\pi$: $x(0)=2\\cdot8\\pi/2\\pi=8$, $h(0)=6$, $y(0)=6\\cdot4\\pi/2\\pi=12$. A saída é o sinal mais alto, porque o pico conta a área, não a altura.'}]}
  ]}
]},

{ id:'m5-mult', module:'M5', nav:'Propriedade da multiplicação', title:'Propriedade da Multiplicação', src:'p. 58',
  objective:'Enunciar a dual da propriedade da convolução e situar o seu 1/2π.',
  keywords:'propriedade da multiplicação convolução na frequência 1/2 pi dualidade janelamento larguras de banda se somam', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Propriedades', src:'p. 58'},
  {t:'title', text:'Propriedade da Multiplicação'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$X(j\\omega)=Y(j\\omega)$: uma banda de meia largura $2\\pi$','$Z(j\\omega)=\\tfrac{1}{2\\pi}X*Y$: um triângulo']},
      svg:v=>{
      const f=cl(v?v.frame:0);
      const a=AX({xr:[-16,16],yr:[-0.3,2.5],xlabel:'\\omega\\;(\\text{rad/s})',xpi:PI,ylabel:'\\text{espectro}',yticksOverride:[0,1,2]});
      const tri=w=>Math.abs(w)<4*PI ? 2*(1-Math.abs(w)/(4*PI)) : 0;
      fade(a,1-f,()=>{ a.curve(w=>Math.abs(w)<2*PI?1:0,{color:C.in,n:3000}); });
      fade(a,f,()=>{ a.curve(w=>Math.abs(w)<2*PI?1:0,{color:C.in,dash:'9 6',n:3000});
        a.area(tri,-16,16,{color:C.out+'29',n:900}); a.curve(tri,{color:C.out,n:2400}); });
      return a.svg(); },
      caption:'Duas bandas de meia largura $2\\pi$, convoluídas, dão um triângulo de meia largura $4\\pi$ e ápice $2$.'}
  ], right:[
    {t:'eq', key:true, tex:'z(t)=x(t)\\,y(t)\\;\\longleftrightarrow\\;Z(j\\omega)=\\frac{1}{2\\pi}\\,X(j\\omega)*Y(j\\omega)', label:'Propriedade da multiplicação',
      note:'A convolução é na frequência: $X*Y=\\int X(j\\theta)\\,Y\\bigl(j(\\omega-\\theta)\\bigr)\\,\\d\\theta$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'err', head:'O $1/2\\pi$ fica aqui', html:'A convolução no tempo não tem fator; a convolução na frequência tem $1/2\\pi$. Sem ele, a forma fica certa, mas a altura fica $2\\pi$ vezes maior.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'ok', head:'O que ela modela', html:'Chaveamento, modulação por uma portadora e janelamento são todos produtos no tempo. As larguras se somam: bandas de meias larguras $B_1$ e $B_2$ dão meia largura $B_1+B_2$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$X$ tem meia largura $\\pi$ e $Y$ tem meia largura $3\\pi$.<div class="nsep"></div>Que meia largura tem o espectro de $x(t)y(t)$?',
        ask:{key:'m5-mult', choices:['$4\\pi$','$3\\pi$','$2\\pi$'], answer:0,
          why:'A convolução soma as meias larguras: $\\pi+3\\pi=4\\pi$.'}}]}
  ]}
]},

{ id:'m5-am', module:'M5', nav:'Modulação em amplitude', title:'Modulação em Amplitude', src:'p. 59',
  objective:'Deduzir o espectro DSB-SC e nomear as duas cópias.',
  keywords:'modulação em amplitude dsb-sc portadora bandas laterais duas cópias meia altura cosseno', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Aplicação', src:'p. 59'},
  {t:'title', text:'Modulação em Amplitude'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$X(j\\omega)$','$Z(j\\omega)$: duas cópias com metade da altura']},
      svg:v=>{
      const f=cl(v?v.frame:0);
      const a=AX({xr:[-20,20],yr:[-0.2,1.4],xlabel:'\\omega\\;(\\text{rad/s})',xpi:2*PI,ylabel:'\\text{espectro}',yticksOverride:[0,0.5,1]});
      const tri=(w,c)=>Math.max(0,1-Math.abs(w-c)/(2*PI));
      fade(a,1-f,()=>{ a.area(w=>tri(w,0),-20,20,{color:C.in+'29',n:900}); a.curve(w=>tri(w,0),{color:C.in,n:2400}); });
      fade(a,f,()=>{ const z=w=>0.5*tri(w,4*PI)+0.5*tri(w,-4*PI);
        a.area(z,-20,20,{color:C.out+'29',n:900}); a.curve(z,{color:C.out,n:2400});
        a.vline(4*PI,{color:C.err}); a.vline(-4*PI,{color:C.err}); });
      return a.svg(); },
      caption:'Um espectro triangular de meia largura $2\\pi$ e, depois, o mesmo espectro após a multiplicação por $\\cos(4\\pi t)$. As linhas tracejadas marcam $\\pm\\omega_c$.'}
  ], right:[
    {t:'eq', tex:'\\cos(\\omega_ct)\\;\\longleftrightarrow\\;\\pi\\delta(\\omega-\\omega_c)+\\pi\\delta(\\omega+\\omega_c)', label:'A portadora',
      note:'{{sym:wc|$\\omega_c$}} é a frequência da portadora. Dois impulsos significam duas cópias.'},
    {t:'reveal', at:1, items:[
      {t:'eq', key:true, tex:'x(t)\\cos(\\omega_ct)\\;\\longleftrightarrow\\;\\tfrac12X\\bigl(j(\\omega-\\omega_c)\\bigr)+\\tfrac12X\\bigl(j(\\omega+\\omega_c)\\bigr)', label:'Banda lateral dupla com portadora suprimida',
        note:'O $1/2\\pi$ da propriedade e o $\\pi$ de cada impulso dão o $\\tfrac12$ em cada cópia.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'err', head:'Duas cópias, não um espectro deslocado', html:'O espectro é duplicado, não deslocado: uma cópia em $+\\omega_c$ e outra em $-\\omega_c$, cada uma com metade da altura. “O sinal sobe até a portadora” perde a segunda cópia e o fator $\\tfrac12$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$X(j0)=1$ e a portadora é $\\cos(10\\pi t)$.<div class="nsep"></div>Quanto vale $Z(j10\\pi)$?',
        ask:{key:'m5-am', choices:['$0.5$','$1$','$0.25$'], answer:0,
          why:'A cópia centrada em $10\\pi$ é $\\tfrac12X$, então seu pico é $\\tfrac12X(j0)=0.5$.'}}]}
  ]}
]},

{ id:'m5-am-b', module:'M5', nav:'Exemplo resolvido · um cosseno modulado', title:'Modulação de um Cosseno', src:'p. 59',
  objective:'Modular um cosseno por dois caminhos e localizar as bandas laterais.',
  keywords:'exemplo resolvido cosseno modulado bandas laterais produto em soma 3 pi 5 pi portadora suprimida impulsos', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Exemplo resolvido', src:'p. 59'},
  {t:'title', text:'Modulação de um Cosseno'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$X(j\\omega)$: peso $\\pi$ em $\\pm\\pi$','$Z(j\\omega)$: peso $\\pi/2$ em $\\pm3\\pi$, $\\pm5\\pi$']},
      svg:v=>{
      const f=cl(v?v.frame:0);
      const a=AX({xr:[-20,20],yr:[-0.35,4.0],xlabel:'\\omega\\;(\\text{rad/s})',xpi:2*PI,ylabel:'\\text{espectro}',yticksOverride:[1.5708,3.1416],ytickfmt:v=>v.toFixed(2)});
      fade(a,1-f,()=>{ [PI,-PI].forEach(w=>a.impulse(w,PI,{color:C.in,label:false})); });
      fade(a,f,()=>{ [3*PI,5*PI,-3*PI,-5*PI].forEach(w=>a.impulse(w,PI/2,{color:C.out,label:false}));
        a.vline(4*PI,{color:C.err}); a.vline(-4*PI,{color:C.err}); });
      return a.svg(); },
      caption:'Antes e depois da modulação. Não há nada em $\\pm\\omega_c=\\pm4\\pi$, as linhas tracejadas.'}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$x(t)=\\cos(\\pi t)$ e a portadora é $\\cos(4\\pi t)$.<div class="nsep"></div>Onde ficam os impulsos de $Z(j\\omega)$ para $\\omega>0$?',
      ask:{key:'m5-am-b', choices:['$3\\pi$ e $5\\pi$','$4\\pi$','$\\pi$ e $4\\pi$'], answer:0}},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\cos(\\pi t)\\cos(4\\pi t)=\\tfrac12\\cos(3\\pi t)+\\tfrac12\\cos(5\\pi t)', label:'Caminho 1 · produto em soma',
        note:'Cada $\\tfrac12\\cos$ dá impulsos de peso $\\tfrac{\\pi}{2}$ nas suas frequências $\\pm$.'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', key:true, tex:'Z(j\\omega)=\\tfrac{\\pi}{2}\\bigl[\\delta(\\omega\\mp3\\pi)+\\delta(\\omega\\mp5\\pi)\\bigr]', label:'Caminho 2 · a propriedade',
        note:'Divida por dois os dois impulsos de $X$ e centre as cópias em $\\pm4\\pi$: posições $4\\pi\\pm\\pi$ e $-4\\pi\\pm\\pi$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Verificação', html:'Os dois caminhos dão quatro impulsos de peso $\\pi/2\\approx1.5708$. A própria frequência da portadora não carrega nada: só as bandas laterais são transmitidas.'}]}
  ]}
]},

{ id:'m5-am-sinc', module:'M5', nav:'Modulação de uma banda', title:'Modulação de um Sinal de Banda Limitada', src:'p. 60',
  objective:'Levar uma banda até uma portadora e ler as bordas da banda.',
  keywords:'modulação banda limitada sinc cópias bordas da banda 2 pi 6 pi meia altura demodulação', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Exemplo resolvido', src:'p. 60'},
  {t:'title', text:'Modulação de um Sinal de Banda Limitada'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$z(t)$ no tempo','$Z(j\\omega)$: duas bandas de altura $0.5$']},
      svg:v=>{
      const f=cl(v?v.frame:0);
      if(f<0.5){
        const a=AX({xr:[-1.6,1.6],yr:[-2.6,2.6],xlabel:'t\\;(\\text{s})',ylabel:'z(t)',yticksOverride:[-2,2]});
        fade(a,1-2*f,()=>{ a.curve(t=>lpfTime(t,2*PI),{color:C.in,dash:'9 6',n:2400});
          a.curve(t=>-lpfTime(t,2*PI),{color:C.in,dash:'9 6',n:2400});
          a.curve(t=>lpfTime(t,2*PI)*Math.cos(4*PI*t),{color:C.out,n:6000}); });
        return a.svg(); }
      const a=AX({xr:[-26,26],yr:[-0.15,1.3],xlabel:'\\omega\\;(\\text{rad/s})',xpi:2*PI,ylabel:'Z(j\\omega)',yticksOverride:[0.5,1]});
      fade(a,2*f-1,()=>{ const z=w=>((Math.abs(w-4*PI)<2*PI)?0.5:0)+((Math.abs(w+4*PI)<2*PI)?0.5:0);
        a.area(z,-26,26,{color:C.out+'29',n:900}); a.curve(z,{color:C.out,n:4000});
        a.vline(4*PI,{color:C.err}); a.vline(-4*PI,{color:C.err}); });
      return a.svg(); },
      caption:'A portadora preenche uma envoltória $\\pm x(t)$. Na frequência: duas cópias em $2\\pi\\le|\\omega|\\le6\\pi$.'}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$x(t)=\\dfrac{\\sin(2\\pi t)}{\\pi t}$, então $X(j\\omega)=1$ em $|\\omega|<2\\pi$, e $z(t)=x(t)\\cos(4\\pi t)$.<div class="nsep"></div>Onde fica a banda superior de $Z(j\\omega)$?',
      ask:{key:'m5-am-sinc', choices:['$2\\pi\\le\\omega\\le6\\pi$','$4\\pi\\le\\omega\\le6\\pi$','$|\\omega|\\le6\\pi$'], answer:0}},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Método', html:'Duas cópias de $X$ com metade da altura, centradas em $+4\\pi$ e $-4\\pi$. A superior vai de $4\\pi-2\\pi$ a $4\\pi+2\\pi$.'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', key:true, tex:'Z(j\\omega)=0.5\\quad\\text{em}\\quad 2\\pi\\le|\\omega|\\le6\\pi,\\qquad 0\\ \\text{nos demais pontos}', label:'Solução',
        note:'Cada cópia tem largura $4\\pi$, a mesma de $X$. Juntas, ocupam $8\\pi$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Verificação', html:'Multiplique $z$ pela portadora de novo: um par de cópias volta à origem e soma $X/2$. Um filtro passa-baixas em $|\\omega|<2\\pi$ recupera $x$, a menos do fator $\\tfrac12$.'}]}
  ]}
]},

{ id:'m5-am-overlap', module:'M5', nav:'Sobreposição espectral na modulação', title:'Sobreposição Espectral na Modulação', src:'p. 60',
  objective:'Resolver o caso em que as duas cópias se encontram, e distinguir replicação de sobreposição.',
  keywords:'sobreposição cópias colidem portadora baixa demais banda base soma 0.5 mais 0.5 prévia da amostragem', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Exemplo resolvido', src:'p. 60'},
  {t:'title', text:'Sobreposição Espectral na Modulação'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$X(j\\omega)$','as duas cópias','sua soma $Z(j\\omega)$']},
      svg:v=>{
      const f=v?v.frame:0;
      const a=AX({xr:[-20,20],yr:[-0.15,1.4],xlabel:'\\omega\\;(\\text{rad/s})',xpi:2*PI,ylabel:'\\text{espectro}',yticksOverride:[0.5,1]});
      const B=w=>(Math.abs(w)>=PI&&Math.abs(w)<=3*PI)?1:0;
      const up=w=>0.5*B(w-2*PI), dn=w=>0.5*B(w+2*PI);
      fade(a,1-cl(f),()=>{ a.area(B,-20,20,{color:C.in+'29',n:1200}); a.curve(B,{color:C.in,n:4000}); });
      fade(a,cl(f)*(1-cl(f-1)),()=>{ a.curve(up,{color:C.mid,n:4000}); a.curve(dn,{color:C.h,n:4000,dash:'9 6'}); });
      fade(a,cl(f-1),()=>{ const z=w=>up(w)+dn(w);
        a.area(z,-20,20,{color:C.out+'29',n:1200}); a.curve(z,{color:C.out,n:4000}); });
      return a.svg(); },
      caption:'Em torno da origem, as duas cópias caem no mesmo trecho e se somam: $0.5+0.5=1$.'}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$X(j\\omega)=1$ em $\\pi\\le|\\omega|\\le3\\pi$, e $z(t)=x(t)\\cos(2\\pi t)$.<div class="nsep"></div>Quanto vale $Z(j0)$?',
      ask:{key:'m5-am-overlap', choices:['$1$','$0.5$','$0$'], answer:0}},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Método', html:'<ol class="steps"><li>Desloque $X$ para cima de $2\\pi$: conteúdo em $-\\pi\\le\\omega\\le\\pi$ e $3\\pi\\le\\omega\\le5\\pi$.</li><li>Desloque-o para baixo de $2\\pi$: $-5\\pi\\le\\omega\\le-3\\pi$ e, de novo, $-\\pi\\le\\omega\\le\\pi$. Divida ambos por dois.</li></ol>'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', key:true, tex:'Z(j\\omega)=\\begin{cases}1,&|\\omega|\\le\\pi\\\\0.5,&3\\pi\\le|\\omega|\\le5\\pi\\\\0,&\\text{nos demais pontos}\\end{cases}', label:'Solução'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'warn', head:'Cópias e sobreposição são eventos diferentes', html:'Cópias aparecem com qualquer portadora e não causam dano. A sobreposição só ocorre quando a portadora é baixa o bastante para as cópias se encontrarem; depois de somadas, elas não podem ser separadas. A amostragem levanta a mesma questão.'}]}
  ]}
]},

{ id:'m5-demod', module:'M5', nav:'Demodulação síncrona', title:'Demodulação Síncrona', src:'p. 60',
  objective:'Recuperar uma mensagem modulada com uma segunda multiplicação e um filtro passa-baixas.',
  keywords:'demodulação síncrona receptor cosseno ao quadrado metade da mensagem cópias em 2 omega_c passa-baixas ganho 2 frequência de corte fase da portadora', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Convolução e multiplicação', src:'p. 60'},
  {t:'title', text:'Demodulação Síncrona'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$Z(j\\omega)$ no receptor','$Y(j\\omega)$ após a segunda multiplicação','o filtro passa-baixas devolve $X(j\\omega)$']},
      svg:v=>{
      const f=v?v.frame:0;
      const a=AX({xr:[-46,46],yr:[-0.15,2.4],xlabel:'\\omega\\;(\\text{rad/s})',xpi:6*PI,ylabel:'\\text{espectro}',yticksOverride:[0.5,1,2]});
      const tri=(w,c,h)=>h*Math.max(0,1-Math.abs(w-c)/(2*PI));
      const Z=w=>tri(w,6*PI,0.5)+tri(w,-6*PI,0.5);
      const Y=w=>tri(w,0,0.5)+tri(w,12*PI,0.25)+tri(w,-12*PI,0.25);
      const o=k=>1-cl(Math.abs(f-k));
      fade(a,o(0),()=>{ a.area(Z,-46,46,{color:C.in+'29',n:1600}); a.curve(Z,{color:C.in,n:4000}); });
      fade(a,o(1),()=>{ a.area(Y,-46,46,{color:C.mid+'29',n:1600}); a.curve(Y,{color:C.mid,n:4000}); });
      fade(a,o(2),()=>{ a.curve(Y,{color:C.mid,dash:'9 6',n:4000});
        a.rect(-4*PI,0,4*PI,2,{stroke:C.h,dash:'7 5',width:2});
        a.area(w=>tri(w,0,1),-46,46,{color:C.out+'29',n:1600}); a.curve(w=>tri(w,0,1),{color:C.out,n:4000}); });
      return a.svg(); },
      caption:'Aqui $W=2\\pi$ e $\\omega_c=6\\pi$. As cópias em $\\pm12\\pi$ ficam bem fora do filtro, uma caixa tracejada de ganho $2$ em $|\\omega|<4\\pi$.'}
  ], right:[
    {t:'eq', tex:'y(t)=z(t)\\cos(\\omega_c t)=x(t)\\cos^{2}(\\omega_c t)=\\tfrac12x(t)+\\tfrac12x(t)\\cos(2\\omega_c t)', label:'Multiplique pela portadora de novo',
      note:'Chega $z(t)=x(t)\\cos(\\omega_c t)$, com $X(j\\omega)=0$ para $|\\omega|>W$. Use $\\cos^{2}\\theta=\\tfrac12(1+\\cos2\\theta)$.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'Y(j\\omega)=\\tfrac12X(j\\omega)+\\tfrac14X\\bigl(j(\\omega-2\\omega_c)\\bigr)+\\tfrac14X\\bigl(j(\\omega+2\\omega_c)\\bigr)', label:'Na frequência',
        note:'Um filtro passa-baixas de ganho $2$, com frequência de corte entre $W$ e $2\\omega_c-W$, retém $\\tfrac12X$ e devolve $x(t)$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'warn', head:'Por que “síncrona”', html:'O receptor precisa da portadora com a fase certa. Com $\\cos(\\omega_c t+\\phi)$, o filtro devolve $x(t)\\cos\\phi$, e em $\\phi=\\pi/2$ não sobra nada.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$W=3\\pi$ e $\\omega_c=5\\pi$ rad/s.<div class="nsep"></div>Qual é a maior frequência de corte que o filtro passa-baixas pode ter?',
        ask:{key:'m5-demod', choices:['$7\\pi$','$5\\pi$','$3\\pi$'], answer:0,
          why:'A cópia inferior começa em $2\\omega_c-W=10\\pi-3\\pi=7\\pi$.'}}]}
  ]}
]},

{ id:'m5-tune', module:'M5', nav:'Um filtro passa-faixa sintonizável', title:'Filtro Passa-Faixa com Centro Sintonizável', src:'p. 60',
  objective:'Construir um filtro passa-faixa cujo centro se move com a frequência de um oscilador.',
  keywords:'filtro passa-faixa sintonizável frequência central variável exponencial complexa deslocamento passa-baixas fixo oscilador sintonia', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Convolução e multiplicação', src:'p. 60'},
  {t:'title', text:'Filtro Passa-Faixa com Centro Sintonizável'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$X(j\\omega)$ e a banda perto de $\\omega_c$','deslocado para baixo de $\\omega_c$: o filtro passa-baixas fixo','deslocado de volta: $Y(j\\omega)$']},
      svg:v=>{
      const f=v?v.frame:0;
      const wc=12, w0=3;
      const a=AX({xr:[-26,26],yr:[-0.15,1.5],xlabel:'\\omega\\;(\\text{rad/s})',xpi:2*PI,ylabel:'\\text{espectro}',yticksOverride:[0.5,1]});
      const X=w=>1/(1+Math.pow(w/10,2));
      const Wf=w=>X(w+wc);
      const Y=w=>Math.abs(w-wc)<w0?X(w):0;
      const o=k=>1-cl(Math.abs(f-k));
      fade(a,o(0),()=>{ a.area(X,wc-w0,wc+w0,{color:C.in+'29',n:600}); a.curve(X,{color:C.in,n:3000}); });
      fade(a,o(1),()=>{ a.area(Wf,-w0,w0,{color:C.mid+'29',n:600}); a.curve(Wf,{color:C.mid,n:3000});
        a.rect(-w0,0,w0,1.2,{stroke:C.h,dash:'7 5',width:2}); });
      fade(a,o(2),()=>{ a.curve(X,{color:C.in,dash:'9 6',n:3000});
        a.area(Y,-26,26,{color:C.out+'29',n:1600}); a.curve(Y,{color:C.out,n:4000}); });
      return a.svg(); },
      caption:'Aqui $\\omega_c=12$ e $\\omega_0=3$ rad/s. Só a parte de $X$ em $9<\\omega<15$ chega à saída.'}
  ], right:[
    {t:'eq', tex:'x(t)\\;\\xrightarrow{\\;\\times\\,e^{-j\\omega_c t}\\;}\\;\\boxed{H_{\\text{lp}}}\\;\\xrightarrow{\\;\\times\\,e^{j\\omega_c t}\\;}\\;y(t)', label:'O sistema',
      note:'$H_{\\text{lp}}$ é um filtro passa-baixas ideal fixo: ganho $1$ para $|\\omega|<\\omega_0$. Só a frequência do oscilador, $\\omega_c$, é ajustada.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\begin{aligned}&\\text{desloque para baixo:}&&X\\bigl(j(\\omega+\\omega_c)\\bigr)\\\\&\\text{filtre:}&&H_{\\text{lp}}(j\\omega)\\,X\\bigl(j(\\omega+\\omega_c)\\bigr)\\\\&\\text{desloque de volta:}&&Y(j\\omega)=H_{\\text{lp}}\\bigl(j(\\omega-\\omega_c)\\bigr)\\,X(j\\omega)\\end{aligned}', label:'Acompanhe o espectro',
        note:'Cada multiplicação por $e^{\\pm j\\omega_c t}$ é um deslocamento na frequência. No total, $Y=X$ em $|\\omega-\\omega_c|<\\omega_0$ e $0$ nos demais pontos.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'warn', head:'Uma banda só', html:'A banda perto de $-\\omega_c$ não passa. Então $Y$ não tem simetria conjugada, e $y(t)$ é complexo mesmo quando $x(t)$ é real.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$\\omega_0=1$ rad/s, e o oscilador está ajustado em $\\omega_c=8$ rad/s.<div class="nsep"></div>Que banda passa?',
        ask:{key:'m5-tune', choices:['$7<\\omega<9$','$-1<\\omega<1$','$8<\\omega<9$'], answer:0,
          why:'A banda de passagem é $|\\omega-\\omega_c|<\\omega_0$: centrada em $8$, de largura $2$.'}}]}
  ]}
]},

{ id:'m5-sinc2', module:'M5', nav:'Produtos de sincs', title:'Quadrado de uma Sinc', src:'p. 61',
  objective:'Convoluir uma banda consigo mesma e ler o triângulo e seu pico.',
  keywords:'sinc ao quadrado triângulo convolução de retângulos ápice 2 pico 4 largura de banda dobra', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Exemplo resolvido', src:'p. 61'},
  {t:'title', text:'Quadrado de uma Sinc'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$x(t)$ e $x^{2}(t)$','$Z(j\\omega)$: ápice $2$ em $|\\omega|\\le4\\pi$']},
      svg:v=>{
      const f=cl(v?v.frame:0);
      if(f<0.5){
        const a=AX({xr:[-1.6,1.6],yr:[-0.8,4.6],xlabel:'t\\;(\\text{s})',ylabel:'\\text{amplitude}',yticksOverride:[2,4]});
        fade(a,1-2*f,()=>{ a.curve(t=>lpfTime(t,2*PI),{color:C.in,dash:'9 6',n:2400});
          a.curve(t=>Math.pow(lpfTime(t,2*PI),2),{color:C.out,n:2400}); });
        return a.svg(); }
      const a=AX({xr:[-16,16],yr:[-0.2,2.5],xlabel:'\\omega\\;(\\text{rad/s})',xpi:PI,ylabel:'Z(j\\omega)',yticksOverride:[1,2]});
      fade(a,2*f-1,()=>{ const tri=w=>Math.abs(w)<4*PI?2*(1-Math.abs(w)/(4*PI)):0;
        a.area(tri,-16,16,{color:C.out+'29',n:900}); a.curve(tri,{color:C.out,n:2400}); });
      return a.svg(); },
      caption:'O sinal tem pico $2$, e seu quadrado, pico $4$. O espectro do quadrado é um triângulo duas vezes mais largo que $X$.'}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$x(t)=\\dfrac{\\sin(2\\pi t)}{\\pi t}$, então $X(j\\omega)=1$ em $|\\omega|<2\\pi$, e $z(t)=x^{2}(t)$.<div class="nsep"></div>Quanto vale $Z(j0)$?',
      ask:{key:'m5-sinc2', choices:['$2$','$4\\pi$','$1$'], answer:0}},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Método', html:'A multiplicação no tempo é convolução na frequência, com $\\tfrac{1}{2\\pi}$. Uma banda convoluída consigo mesma é um triângulo de ápice $2A^{2}\\omega_0=4\\pi$ em $|\\omega|\\le4\\pi$.'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', key:true, tex:'Z(j\\omega)=\\frac{1}{2\\pi}\\,(X*X)(j\\omega)=2\\left(1-\\frac{|\\omega|}{4\\pi}\\right),\\quad |\\omega|\\le4\\pi', label:'Solução'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Verificação', html:'$z(0)=x(0)^{2}=4$. Pela transformada, $\\tfrac{1}{2\\pi}\\int Z\\,\\d\\omega=\\tfrac{1}{2\\pi}\\cdot\\tfrac12\\cdot8\\pi\\cdot2=4$.'}]}
  ]}
]},

{ id:'m5-sinc2-b', module:'M5', nav:'Duas bandas de larguras diferentes', title:'Produto de Duas Bandas Diferentes', src:'p. 61',
  objective:'Convoluir duas bandas de larguras diferentes e explicar o patamar do trapézio.',
  keywords:'trapézio larguras de banda diferentes patamar topo plano convolução de retângulos pico 8', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Exemplo resolvido', src:'p. 61'},
  {t:'title', text:'Produto de Duas Bandas Diferentes'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'w2', label:'$\\omega_2/\\pi$', min:2, max:5, step:0.5, v:4, show:v=>'$'+v+'$'}]},
      svg:v=>{
      const w1=2*PI, w2=(v?v.w2:4)*PI, lo=Math.abs(w2-w1), hi=w1+w2;
      const trap=w=>{ const aw=Math.abs(w); if(aw<=lo) return 2; if(aw>=hi) return 0; return 2*(hi-aw)/(hi-lo); };
      const a=AX({xr:[-24,24],yr:[-0.2,2.6],xlabel:'\\omega\\;(\\text{rad/s})',xpi:2*PI,ylabel:'Z(j\\omega)',yticksOverride:[1,2]});
      a.area(trap,-24,24,{color:C.mid+'29',n:900}); a.curve(trap,{color:C.mid,n:3000});
      return a.svg(); },
      caption:'Bandas de meia largura $\\omega_1=2\\pi$ e $\\omega_2$. O patamar fica em $|\\omega|\\le\\omega_2-\\omega_1$, e a borda, em $\\omega_1+\\omega_2$.'}
  ], right:[
    {t:'eq', key:true, tex:'Z(j\\omega)=\\frac{1}{2\\pi}(X_1*X_2)(j\\omega)=2\\ \\text{em}\\ |\\omega|\\le2\\pi,\\qquad 0\\ \\text{além de}\\ 6\\pi', label:'Meias larguras $2\\pi$ e $4\\pi$',
      note:'As duas bandas têm altura $1$. A altura do patamar é $\\tfrac{1}{2\\pi}\\cdot4\\pi=2$, a largura total da banda mais estreita dividida por $2\\pi$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'ok', head:'Por que há um patamar', html:'Enquanto a banda estreita desliza inteiramente dentro da larga, a área de sobreposição não muda. O patamar tem meia largura $\\omega_2-\\omega_1$ e vira um ponto quando as larguras são iguais: de novo o triângulo.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x_1(0)=2$ e $x_2(0)=4$.<div class="nsep"></div>Qual é o pico de $x_1(t)x_2(t)$?',
        ask:{key:'m5-sinc2-b', choices:['$8$','$6$','$2$'], answer:0,
          why:'$x_1(0)x_2(0)=8$, que é também a área do trapézio dividida por $2\\pi$.'}}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'warn', head:'Lendo a área', html:'O trapézio tem área $\\tfrac12(4\\pi+12\\pi)\\cdot2=16\\pi$, e $16\\pi/2\\pi=8$.'}]}
  ]}
]},

realGallery({ id:'m5-real-conv', nav:'Produtos e filtros ao nosso redor',
  title:'Produtos e Filtros ao Nosso Redor', eyebrow:'Módulo 5 · Convolução e multiplicação', src:'pp. 56–61',
  objective:'Reconhecer a convolução e a multiplicação em sinais do dia a dia.',
  keywords:'exemplos rádio am filtro rc pulso janela tom média móvel temperatura convolução multiplicação',
  figs:[
    [()=>{ const a=P.Axes(EXO({xr:[0,1.5],yr:[-1.8,2.2],xlabel:'t\\;(\\text{ms})',ylabel:'s(t)',xstep:0.5}));
      a.curve(t=>1+0.5*Math.cos(2*PI*t),{color:C.in,dash:'9 6',n:800});
      a.curve(t=>-(1+0.5*Math.cos(2*PI*t)),{color:C.in,dash:'9 6',n:800});
      a.curve(t=>(1+0.5*Math.cos(2*PI*t))*Math.cos(20*PI*t),{color:C.out,n:4000});
      return a.svg(); }, 'Uma transmissão AM: um tom de $1$ kHz viaja numa portadora de $10$ kHz, $[1+0.5\\cos(2\\pi t)]\\cos(20\\pi t)$, com $t$ em ms.',
      [['in','envoltória',true],['out','$s(t)$']]],
    [()=>{ const tau=0.3, k=1-Math.exp(-1/tau);
      const a=P.Axes(EXO({xr:[-0.3,3],yr:[-0.2,1.4],xlabel:'t\\;(\\text{ms})',ylabel:'v(t)\\;(\\text{V})',xstep:0.5}));
      a.curve(t=>(t>0&&t<1)?1:0,{color:C.in,dash:'9 6',n:2400});
      a.curve(t=>t<=0?0:(t<1?1-Math.exp(-t/tau):k*Math.exp(-(t-1)/tau)),{color:C.out,n:2400});
      return a.svg(); }, 'Um pulso de $1$ ms passando por um filtro RC com $\\tau=0.3$ ms: a saída é o pulso convoluído com $h(t)$.',
      [['in','entrada',true],['out','saída']]],
    [()=>{ const a=P.Axes(EXO({xr:[-0.02,0.14],yr:[-1.3,1.6],xlabel:'t\\;(\\text{s})',ylabel:'x(t)',xstep:0.04}));
      a.curve(t=>(t>0&&t<0.1)?1:0,{color:C.in,dash:'9 6',n:2400});
      a.curve(t=>(t>0&&t<0.1)?Math.cos(2*PI*50*t):0,{color:C.out,n:4000});
      return a.svg(); }, 'Um tom de $50$ Hz gravado durante $0.1$ s: o tom vezes um pulso. Seu espectro é uma sinc em $\\pm50$ Hz.',
      [['in','janela',true],['out','gravação']]],
    [()=>{ const x=n=>15+5*Math.sin(2*PI*n/30)+2*Math.sin(2.7*n)+1.5*Math.cos(1.9*n);
      const y=n=>{ let s=0; for(let k=0;k<7;k++) s+=x(n-k); return s/7; };
      const a=P.Axes(EXO({xr:[-1,30],yr:[0,26],xlabel:'n\\;(\\text{dia})',ylabel:'^{\\circ}\\text{C}',xstep:7}));
      a.stem(D(x,0,29),{color:C.in,r:2.4});
      a.curve(t=>y(Math.round(t)),{color:C.out,n:600});
      return a.svg(); }, 'A temperatura diária e sua média de $7$ dias, $y[n]=\\tfrac17\\sum_{k=0}^{6}x[n-k]$: uma convolução com sete pesos iguais.',
      [['in','$x[n]$'],['out','$y[n]$']]]
  ],
  notes:[
    {t:'note', kind:'def', head:'Duas operações', html:'Um filtro convolui; uma portadora ou uma janela multiplica. Cada uma vira a outra operação na frequência.'},
    {t:'note', kind:'warn', head:'Por que isso importa', html:'O efeito de um filtro é um produto de espectros, e uma janela de gravação espalha cada raia numa sinc.'}
  ]}),

labScene({ id:'m5-lab-x', lab:'X', nav:'Produtos e modulação', title:'Filtragem e Modulação na Frequência', src:'pp. 56–61',
  objective:'Filtrar ou modular um sinal e ver o produto ou as cópias se formarem na frequência.',
  keywords:'laboratório convolução multiplicação filtro modulação portadora cópias sobreposição produto' }),

codeScene({ id:'m5-code-conv', nav:'Convolução e multiplicação', title:'Convolução e Modulação em Código', src:'pp. 56–61', eyebrow:'Convolução e modulação em código',
  objective:'Verificar numericamente as propriedades da convolução e da multiplicação em MATLAB e em Python, e prever cada resultado antes de executar o programa.',
  keywords:'código matlab python convolução multiplicação modulação sinc ao quadrado executar' }),


/* ======================================================= 5.6 differential equations */

{ id:'m5-diffeq', module:'M5', nav:'Sistemas a partir de uma equação diferencial', title:'Resposta em Frequência a partir de uma Equação Diferencial', src:'p. 62',
  objective:'Transformar uma equação diferencial linear com coeficientes constantes em H(jω) e dizer quando H existe.',
  keywords:'equação diferencial coeficientes constantes resposta em frequência H(jw) racional estabilidade absolutamente integrável', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Sistemas', src:'p. 62'},
  {t:'title', text:'Resposta em Frequência a partir de uma Equação Diferencial'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    /* in projector mode the boxes are widened so the larger labels fit inside them */
    {t:'fig', frame:true, grow:true, svg:()=>{ const L=P.labelScale()>1, bw=L?250:210, lx=L?5:20, rx=L?305:330;
      return P.blocks({w:560,h:380,items:[
      {t:'box',x:lx,y:50,w:bw,h:70,label:'\\text{equação diferencial}',tex:true,fs:16},
      {t:'arrow',x1:lx+bw,y1:85,x2:rx,y2:85,label:'\\mathcal{F}',tex:true,color:C.coral},
      {t:'box',x:rx,y:50,w:bw,h:70,label:'\\text{álgebra em }j\\omega',tex:true,fs:16},
      {t:'box',x:rx,y:250,w:bw,h:70,label:'H(j\\omega)=\\tfrac{B(j\\omega)}{A(j\\omega)}',tex:true,fs:17,color:C.h},
      {t:'arrow',x1:rx+bw/2,y1:120,x2:rx+bw/2,y2:250,color:C.slate},
      {t:'box',x:lx,y:250,w:bw,h:70,label:'h(t)',tex:true,fs:19,color:C.h},
      {t:'arrow',x1:rx,y1:285,x2:lx+bw,y2:285,color:C.slate},
      {t:'text',x:280,y:350,label:'\\text{frações parciais, depois a tabela}',tex:true,fs:14,color:C.slate}
    ]}); }, caption:'O caminho desta seção: transformar a equação, ler $H(j\\omega)$ e invertê-la termo a termo.'}
  ], right:[
    {t:'eq', tex:'\\sum_{k=0}^{N}a_k\\frac{\\d^{k}y(t)}{\\d t^{k}}=\\sum_{k=0}^{M}b_k\\frac{\\d^{k}x(t)}{\\d t^{k}}', label:'Linear, com coeficientes constantes'},
    {t:'reveal', at:1, items:[
      {t:'eq', key:true, tex:'H(j\\omega)=\\frac{Y(j\\omega)}{X(j\\omega)}=\\frac{\\sum_{k=0}^{M}b_k(j\\omega)^{k}}{\\sum_{k=0}^{N}a_k(j\\omega)^{k}}', label:'Resposta em frequência',
        note:'Cada $\\d^{k}/\\d t^{k}$ vira $(j\\omega)^{k}$. Os coeficientes dão dois polinômios em $j\\omega$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Quando $H(j\\omega)$ existe', html:'Quando $h$ é absolutamente integrável, $\\int|h(t)|\\,\\d t<\\infty$. Para um sistema LIT, isso é a estabilidade no sentido BIBO (entrada limitada, saída limitada): um sistema instável não tem resposta em frequência.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$\\dfrac{\\d^{2}y}{\\d t^{2}}+4\\dfrac{\\d y}{\\d t}+3y=\\dfrac{\\d x}{\\d t}+2x$.<div class="nsep"></div>Quanto vale $H(j0)$?',
        ask:{key:'m5-diffeq', choices:['$2/3$','$1/3$','$2$'], answer:0,
          why:'$H(j\\omega)=\\dfrac{j\\omega+2}{(j\\omega)^{2}+4j\\omega+3}$, então $H(j0)=2/3$.'}}]}
  ]}
]},

{ id:'m5-diffeq-ex', module:'M5', nav:'Exemplo resolvido · polos simples', title:'Frações Parciais com Polos Distintos', src:'p. 63',
  objective:'Inverter uma H racional com polos distintos e conferir o resultado.',
  keywords:'exemplo resolvido frações parciais polos simples método de heaviside resposta ao impulso meio meio', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Exemplo resolvido', src:'p. 63'},
  {t:'title', text:'Frações Parciais com Polos Distintos'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const h=t=>t<0?0:0.5*Math.exp(-t)+0.5*Math.exp(-3*t);
      const a=AX({xr:[-0.5,6],yr:[-0.1,1.2],xlabel:'t\\;(\\text{s})',ylabel:'h(t)',yticksOverride:[0,0.5,1]});
      a.area(h,0,6,{color:C.h+'29',n:900});
      a.curve(h,{color:C.h,n:2400});
      a.point(0,1,{color:C.coral,r:4.2});
      return a.svg(); },
      caption:'A resposta ao impulso. Ela começa em $1$, e sua área é $2/3$.'}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$H(j\\omega)=\\dfrac{j\\omega+2}{(j\\omega+1)(j\\omega+3)}$, da equação do slide anterior.<div class="nsep"></div>Quanto vale $h(0^{+})$?',
      ask:{key:'m5-diffeq-ex', choices:['$1$','$2/3$','$0$'], answer:0}},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Método', html:'<ol class="steps"><li>Escreva $s=j\\omega$ para a álgebra: $\\dfrac{s+2}{(s+1)(s+3)}=\\dfrac{A}{s+1}+\\dfrac{B}{s+3}$.</li><li>Método de Heaviside: $A=\\dfrac{s+2}{s+3}\\Big|_{s=-1}=\\dfrac12$ e $B=\\dfrac{s+2}{s+1}\\Big|_{s=-3}=\\dfrac12$.</li></ol>'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', key:true, tex:'h(t)=\\left[\\tfrac12e^{-t}+\\tfrac12e^{-3t}\\right]u(t)', label:'Solução',
        note:'Cada fração se inverte com $e^{-ct}u(t)\\leftrightarrow1/(c+j\\omega)$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Verificação', html:'$H(j0)=2/3$, e $\\int_0^\\infty h\\,\\d t=\\tfrac12+\\tfrac16=\\tfrac23$. $h(0^{+})=\\tfrac12+\\tfrac12=1$. $h$ é absolutamente integrável, então o sistema é estável.'}]}
  ]}
]},

{ id:'m5-diffeq-ex-b', module:'M5', nav:'Polos simples · a resposta em frequência', title:'Resposta em Frequência do Exemplo', src:'p. 63',
  objective:'Traçar a magnitude e a fase do exemplo e lê-las em baixa e em alta frequência.',
  keywords:'magnitude fase resposta em frequência 2/3 passa-baixas alta frequência 1/omega fase ímpar', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Exemplo resolvido', src:'p. 63'},
  {t:'title', text:'Resposta em Frequência do Exemplo'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$|H(j\\omega)|$','$\\angle H(j\\omega)$']},
      svg:v=>{
      const f=cl(v?v.frame:0);
      if(f<0.5){
        const a=AX({xr:[-10,10],yr:[-0.08,0.8],xlabel:'\\omega\\;(\\text{rad/s})',xpi:PI,ylabel:'|H(j\\omega)|',yticksOverride:[0.3333,0.6667],ytickfmt:v=>v.toFixed(2)});
        fade(a,1-2*f,()=>{ a.curve(w=>Math.hypot(2,w)/(Math.hypot(1,w)*Math.hypot(3,w)),{color:C.h,n:2000}); a.point(0,2/3,{color:C.coral,r:4.2}); });
        return a.svg(); }
      const a=AX({xr:[-10,10],yr:[-1.7,1.7],xlabel:'\\omega\\;(\\text{rad/s})',xpi:PI,ylabel:'\\angle H(j\\omega)\\;(\\text{rad})',yticksOverride:[-1.5708,-0.7854,0.7854,1.5708],ytickfmt:v=>v.toFixed(2)});
      fade(a,2*f-1,()=>{ a.curve(w=>Math.atan2(w,2)-Math.atan2(w,1)-Math.atan2(w,3),{color:C.mid,n:2000}); });
      return a.svg(); },
      caption:'A magnitude tem pico $0.667$ em $\\omega=0$. A fase é ímpar, como exige um $h$ real.'}
  ], right:[
    {t:'eq', tex:'|H(j\\omega)|=\\frac{\\sqrt{4+\\omega^{2}}}{\\sqrt{1+\\omega^{2}}\\,\\sqrt{9+\\omega^{2}}},\\qquad \\angle H=\\tan^{-1}\\tfrac{\\omega}{2}-\\tan^{-1}\\omega-\\tan^{-1}\\tfrac{\\omega}{3}', label:'Magnitude e fase'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'ok', head:'Lendo os extremos', html:'Em $\\omega=0$, o sistema deixa passar $2/3$ de uma constante. Para $\\omega$ grande, o numerador tem um fator e o denominador, dois, então $|H|$ cai como $1/\\omega$ e a fase tende a $-\\pi/2$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'A mesma $H(j\\omega)$ em $\\omega=100$ rad/s.<div class="nsep"></div>Aproximadamente quanto vale $|H(j100)|$?',
        ask:{key:'m5-diffeq-ex-b', choices:['$0.01$','$0.67$','$0.0001$'], answer:0,
          why:'Para $\\omega$ grande, $|H|\\approx\\omega/\\omega^{2}=1/\\omega=0.01$.'}}]}
  ]}
]},

{ id:'m5-partial', module:'M5', nav:'Polos repetidos', title:'Frações Parciais com Polos Repetidos', src:'p. 63',
  objective:'Enunciar a regra das frações parciais para polos repetidos e mostrar por que o método de Heaviside falha nesse caso.',
  keywords:'polo repetido multiplicidade derivada frações parciais método de heaviside falha fórmula', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Técnica', src:'p. 63'},
  {t:'title', text:'Frações Parciais com Polos Repetidos'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=AX({xr:[-1,8],yr:[-0.1,1.2],xlabel:'t\\;(\\text{s})',ylabel:'\\text{amplitude}',yticksOverride:[0,0.37,1],ytickfmt:v=>String(v)});
      a.curve(t=>t<0?0:Math.exp(-t),{color:C.in,dash:'9 6',n:2000});
      a.curve(t=>t<0?0:t*Math.exp(-t),{color:C.out,n:2000});
      a.point(1,Math.exp(-1),{color:C.coral,r:4.2});
      return a.svg(); },
      caption:'Um polo simples e um polo duplo em $a=1$. O polo duplo começa em $0$ e tem pico em $t=1/a$.'},
    {t:'legend', items:[['in','$e^{-at}u(t)\\leftrightarrow\\frac{1}{s+a}$',true],['out','$t\\,e^{-at}u(t)\\leftrightarrow\\frac{1}{(s+a)^{2}}$']]}
  ], right:[
    {t:'eq', tex:'\\frac{N(s)}{(s-\\lambda)^{m}Q(s)}=\\frac{c_{m}}{(s-\\lambda)^{m}}+\\dots+\\frac{c_{1}}{s-\\lambda}+(\\text{termos de }Q)', label:'Um termo por potência',
      note:'Aqui, $s=j\\omega$ é só um nome para a álgebra.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'err', head:'Por que o método de Heaviside falha', html:'Multiplique por $(s-\\lambda)$ e um fator sobra no denominador, então $s=\\lambda$ divide por zero. Multiplique por $(s-\\lambda)^{m}$ e só o coeficiente mais alto, $c_m$, sai.'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', key:true, tex:'c_{m-k}=\\frac{1}{k!}\\,\\frac{\\d^{k}}{\\d s^{k}}\\Bigl[(s-\\lambda)^{m}F(s)\\Bigr]_{s=\\lambda},\\qquad k=0,\\dots,m-1', label:'Regra dos polos repetidos',
        note:'$k=0$ é o método de Heaviside. Cada derivada dá mais um coeficiente.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$F(j\\omega)=\\dfrac{1}{(j\\omega+2)^{2}}$.<div class="nsep"></div>Qual é a sua transformada inversa?',
        ask:{key:'m5-partial', choices:['$t\\,e^{-2t}u(t)$','$e^{-2t}u(t)$','$e^{-4t}u(t)$'], answer:0,
          why:'Um polo duplo traz um fator $t$: $t\\,e^{-at}u(t)\\leftrightarrow1/(a+j\\omega)^{2}$.'}}]}
  ]}
]},

{ id:'m5-diffeq-b', module:'M5', nav:'Exemplo resolvido · um polo repetido', title:'Exemplo com Polo Repetido', src:'p. 63',
  objective:'Resolver um problema LIT completo com um polo duplo pela regra da derivada.',
  keywords:'exemplo resolvido polo repetido polo duplo coeficientes um quarto meio menos um quarto regra da derivada', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Exemplo resolvido', src:'p. 63'},
  {t:'title', text:'Exemplo com Polo Repetido'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=AX({xr:[-0.4,7],yr:[-0.1,1.2],xlabel:'t\\;(\\text{s})',ylabel:'\\text{amplitude}',yticksOverride:[0,0.5,1]});
      a.curve(t=>t<0?0:Math.exp(-t),{color:C.in,dash:'9 6',n:2000});
      a.curve(t=>t<0?0:t*Math.exp(-t),{color:C.mid,n:2000});
      a.curve(t=>t<0?0:Math.exp(-3*t),{color:C.h,n:2000});
      return a.svg(); },
      caption:'Os três termos que os coeficientes multiplicam. Só $t\\,e^{-t}$ começa em zero, e ele vem do polo duplo.'},
    {t:'legend', items:[['in','$e^{-t}$',true],['mid','$t\\,e^{-t}$'],['h','$e^{-3t}$']]}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$H(j\\omega)=\\dfrac{j\\omega+2}{(j\\omega+1)(j\\omega+3)}$ e $x(t)=e^{-t}u(t)$.<div class="nsep"></div>Em quantos termos $Y$ se decompõe?',
      ask:{key:'m5-diffeq-b', choices:['$3$','$2$','$4$'], answer:0}},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'Y=\\frac{s+2}{(s+1)^{2}(s+3)}=\\frac{A}{s+1}+\\frac{B}{(s+1)^{2}}+\\frac{C}{s+3}', label:'Método · $Y=XH$ com $s=j\\omega$',
        note:'O polo da entrada coincide com um polo do sistema, então $s=-1$ agora é um polo duplo.'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', key:true, tex:'B=\\frac{s+2}{s+3}\\Big|_{-1}=\\frac12,\\quad A=\\frac{\\d}{\\d s}\\frac{s+2}{s+3}\\Big|_{-1}=\\frac{1}{(s+3)^{2}}\\Big|_{-1}=\\frac14,\\quad C=\\frac{s+2}{(s+1)^{2}}\\Big|_{-3}=-\\frac14', label:'Solução · os coeficientes'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'warn', head:'Não perca o sinal de menos', html:'$C$ é negativo. Ele se perde com mais facilidade na linha em que as três frações são escritas juntas.'}]}
  ]}
]},

{ id:'m5-diffeq-b2', module:'M5', nav:'Exemplo resolvido · a verificação', title:'Verificação pelo Valor Inicial', src:'p. 63',
  objective:'Montar a saída e usar y(0)=0 para detectar um sinal algébrico perdido.',
  keywords:'exemplo resolvido convolução causal começa em zero verificação sinal algébrico perdido candidatas comparar', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Exemplo resolvido', src:'p. 63'},
  {t:'title', text:'Verificação pelo Valor Inicial'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$y(t)$ com $C=-\\tfrac14$','o sinal algébrico errado, $C=+\\tfrac14$']},
      svg:v=>{
      const f=cl(v?v.frame:0);
      const a=AX({xr:[-0.4,5],yr:[-0.08,0.62],xlabel:'t\\;(\\text{s})',ylabel:'y(t)',yticksOverride:[0,0.25,0.5]});
      a.curve(t=>t<0?0:0.25*Math.exp(-t)+0.5*t*Math.exp(-t)-0.25*Math.exp(-3*t),{color:C.out,n:2400});
      a.point(0,0,{color:C.coral,r:4.2});
      fade(a,f,()=>{ a.curve(t=>t<0?0:0.25*Math.exp(-t)+0.5*t*Math.exp(-t)+0.25*Math.exp(-3*t),{color:C.err,dash:'9 6',n:2400});
        a.point(0,0.5,{color:C.err,r:4.2}); });
      return a.svg(); },
      caption:'As duas candidatas diferem de $0.5$ em $t=0$ e de cerca de $0.001$ em $t=2$.'},
    {t:'legend', items:[['out','$C=-\\tfrac14$'],['err','$C=+\\tfrac14$',true]]}
  ], right:[
    {t:'eq', key:true, tex:'y(t)=\\left[\\tfrac14e^{-t}+\\tfrac12t\\,e^{-t}-\\tfrac14e^{-3t}\\right]u(t)', label:'Solução',
      note:'Invertida com $\\frac{1}{s+a}\\leftrightarrow e^{-at}u(t)$ e $\\frac{1}{(s+a)^{2}}\\leftrightarrow t\\,e^{-at}u(t)$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'ok', head:'A verificação', html:'$y=x*h$ com $x$ e $h$ causais, então $y(0)=0$. A resposta dá $\\tfrac14+0-\\tfrac14=0$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'warn', head:'Por que esta verificação', html:'Em $t=2$, as candidatas valem $0.1685$ e $0.1698$; comparar as curvas ali decide pouco. Em $t=0$, elas diferem de $0.5$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'A resposta montada com $C=+\\tfrac14$.<div class="nsep"></div>Quanto ela dá em $t=0$?',
        ask:{key:'m5-diffeq-b2', choices:['$0.5$','$0$','$0.25$'], answer:0,
          why:'$\\tfrac14+0+\\tfrac14=0.5$, o que uma convolução de dois sinais causais não pode dar.'}}]}
  ]}
]},

realGallery({ id:'m5-real-diffeq', nav:'Equações diferenciais ao nosso redor',
  title:'Equações Diferenciais ao Nosso Redor', eyebrow:'Módulo 5 · Sistemas', src:'pp. 62–63',
  objective:'Reconhecer sistemas de primeira e de segunda ordem em sinais do dia a dia.',
  keywords:'exemplos circuito rc carga termômetro suspensão de carro café esfriando primeira ordem segunda ordem',
  figs:[
    [()=>{ const a=P.Axes(EXO({xr:[-0.5,5],yr:[-0.6,6],xlabel:'t\\;(\\text{ms})',ylabel:'v(t)\\;(\\text{V})',xstep:1}));
      a.curve(t=>t<0?0:5*(1-Math.exp(-t)),{color:C.out,n:1600});
      return a.svg(); }, 'Um capacitor se carregando até $5$ V através de um resistor, $\\tau=RC=1$ ms: $v(t)=5(1-e^{-t})$, $t$ em ms.'],
    [()=>{ const a=P.Axes(EXO({xr:[0,60],yr:[15,40],xlabel:'t\\;(\\text{s})',ylabel:'T(t)\\;(^{\\circ}\\text{C})',xstep:10}));
      a.curve(t=>20+17*(1-Math.exp(-t/10)),{color:C.out,n:1600});
      return a.svg(); }, 'Um termômetro colocado sob a língua: $T(t)=20+17(1-e^{-t/10})$, subindo em direção a $37^{\\circ}$C.'],
    [()=>{ const a=P.Axes(EXO({xr:[-0.3,4],yr:[-4,5],xlabel:'t\\;(\\text{s})',ylabel:'y(t)\\;(\\text{cm})',xstep:1}));
      a.curve(t=>t<0?0:4*Math.exp(-1.5*t)*Math.cos(2*PI*t),{color:C.out,n:2400});
      return a.svg(); }, 'A carroceria de um carro após uma lombada, um sistema de segunda ordem: $y(t)=4e^{-1.5t}\\cos(2\\pi t)$ cm.'],
    [()=>{ const a=P.Axes(EXO({xr:[-1,30],yr:[0,90],xlabel:'n\\;(\\text{min})',ylabel:'T[n]\\;(^{\\circ}\\text{C})',xstep:5}));
      a.stem(D(n=>20+60*Math.pow(0.9,n),0,30),{color:C.in,r:2.4});
      return a.svg(); }, 'Um café esfriando, lido uma vez por minuto: $T[n]=20+60(0.9)^{n}$, de $80^{\\circ}$C em direção à temperatura ambiente.']
  ],
  notes:[
    {t:'note', kind:'def', head:'Uma equação, uma resposta', html:'Cada curva é a resposta de uma equação diferencial ou de diferenças de ordem baixa. Seus polos definem a rapidez com que ela se estabiliza e se ela oscila.'},
    {t:'note', kind:'warn', head:'Por que isso importa', html:'A equação dá $H(j\\omega)$ por álgebra; as frações parciais dão, então, a resposta.'}
  ]}),

labScene({ id:'m5-lab-y', lab:'Y', nav:'Equações diferenciais', title:'Uma Equação Diferencial e Sua Resposta', src:'pp. 62–63',
  objective:'Ajustar os coeficientes de um sistema de segunda ordem e ler juntas a sua resposta em frequência e a sua resposta ao impulso.',
  keywords:'laboratório equação diferencial resposta em frequência polos frações parciais resposta ao impulso amortecimento' }),

codeScene({ id:'m5-code-diffeq', nav:'Equações diferenciais', title:'Equações Diferenciais em Código', src:'pp. 62–63', eyebrow:'Equações diferenciais em código',
  objective:'Transformar equações diferenciais em respostas em frequência e ao impulso em MATLAB e em Python, e prever cada resultado antes de executar o programa.',
  keywords:'código matlab python equação diferencial resposta em frequência frações parciais resposta ao impulso executar' }),


/* ======================================================= 5.7 summary */

{ id:'m5-tables', module:'M5', nav:'Resumo das propriedades', title:'Resumo das Propriedades da TFTC', src:'p. 62',
  objective:'Reunir todas as propriedades da transformada de Fourier de tempo contínuo para consulta.',
  keywords:'resumo tabela propriedades referência lista linearidade deslocamento mudança de escala convolução integração simetria parseval dualidade',
  budget:'A reference table of properties in two columns, with one closing note.',
  slide:true, steps:1, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Referência', src:'p. 62'},
  {t:'title', text:'Resumo das Propriedades da TFTC'},
  {t:'cols', ratio:'c-6-6', left:[
    {t:'sub', text:'Operações sobre o sinal'},
    {t:'wex', rows:[
      ['Linearidade','$ax_1(t)+bx_2(t)\\;\\leftrightarrow\\;aX_1(j\\omega)+bX_2(j\\omega)$'],
      ['Deslocamento no tempo','$x(t-t_0)\\;\\leftrightarrow\\;e^{-j\\omega t_0}X(j\\omega)$'],
      ['Deslocamento na frequência','$e^{j\\omega_0t}x(t)\\;\\leftrightarrow\\;X\\bigl(j(\\omega-\\omega_0)\\bigr)$'],
      ['Conjugação','$x^{*}(t)\\;\\leftrightarrow\\;X^{*}(-j\\omega)$'],
      ['Reflexão no tempo','$x(-t)\\;\\leftrightarrow\\;X(-j\\omega)$'],
      ['Mudança de escala','$x(at)\\;\\leftrightarrow\\;\\frac{1}{|a|}X(j\\omega/a)$'],
      ['Convolução','$x(t)*h(t)\\;\\leftrightarrow\\;X(j\\omega)H(j\\omega)$'],
      ['Multiplicação','$x(t)y(t)\\;\\leftrightarrow\\;\\frac{1}{2\\pi}X(j\\omega)*Y(j\\omega)$'],
      ['Dualidade','$X(t)\\;\\leftrightarrow\\;2\\pi x(-\\omega)$']
    ]}
  ], right:[
    {t:'sub', text:'Cálculo, simetria e energia'},
    {t:'wex', rows:[
      ['Diferenciação','$\\d^{n}x/\\d t^{n}\\;\\leftrightarrow\\;(j\\omega)^{n}X(j\\omega)$'],
      ['Integração','$\\int_{-\\infty}^{t}x(\\tau)\\,\\d\\tau\\;\\leftrightarrow\\;\\frac{X(j\\omega)}{j\\omega}+\\pi X(0)\\delta(\\omega)$'],
      ['Diferenciação na frequência','$t\\,x(t)\\;\\leftrightarrow\\;j\\,\\d X(j\\omega)/\\d\\omega$'],
      ['Sinal real','$X(-j\\omega)=X^{*}(j\\omega)$: $|X|$ par, $\\angle X$ ímpar'],
      ['Real e par','$X(j\\omega)$ real e par'],
      ['Real e ímpar','$X(j\\omega)$ puramente imaginária e ímpar'],
      ['Partes par e ímpar','$\\Ev\\{x\\}\\leftrightarrow\\operatorname{Re}\\{X\\}$, $\\Od\\{x\\}\\leftrightarrow j\\operatorname{Im}\\{X\\}$'],
      ['Parseval','$\\int|x(t)|^{2}\\,\\d t=\\frac{1}{2\\pi}\\int|X(j\\omega)|^{2}\\,\\d\\omega$']
    ]}
  ]},
  {t:'reveal', at:1, items:[
    {t:'note', kind:'warn', head:'Duas linhas com uma condição', html:'<b>Integração</b> mantém $\\pi X(0)\\delta(\\omega)$ sempre que o sinal tem área não nula. <b>Mudança de escala</b> traz $1/|a|$, com o módulo, então uma reflexão conta uma vez só. Confira cada resposta em $\\omega=0$ comparando-a com a área.'}]}
]},

{ id:'m5-pairs', module:'M5', nav:'Pares de transformadas', title:'Pares da TFTC', src:'p. 62',
  objective:'Reunir todos os pares básicos de transformadas de tempo contínuo usados no curso.',
  keywords:'pares de transformadas tabela referência impulso degrau exponencial retangular sinc trem de impulsos periódico onda quadrada convenção da sinc',
  budget:'A reference table of pairs in two columns, with one closing note.',
  slide:true, steps:1, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Referência', src:'p. 62'},
  {t:'title', text:'Pares da TFTC'},
  {t:'cols', ratio:'c-6-6', left:[
    {t:'sub', text:'Sinais aperiódicos'},
    {t:'wex', rows:[
      ['Impulso','$\\delta(t)\\;\\leftrightarrow\\;1$'],
      ['Impulso deslocado','$\\delta(t-t_0)\\;\\leftrightarrow\\;e^{-j\\omega t_0}$'],
      ['Degrau unitário','$u(t)\\;\\leftrightarrow\\;\\frac{1}{j\\omega}+\\pi\\delta(\\omega)$'],
      ['Exponencial unilateral','$e^{-at}u(t)\\;\\leftrightarrow\\;\\frac{1}{a+j\\omega}$, $a>0$'],
      ['Polo repetido','$\\frac{t^{n-1}}{(n-1)!}e^{-at}u(t)\\;\\leftrightarrow\\;\\frac{1}{(a+j\\omega)^{n}}$, $a>0$'],
      ['Exponencial bilateral','$e^{-a|t|}\\;\\leftrightarrow\\;\\frac{2a}{a^{2}+\\omega^{2}}$, $a>0$'],
      ['Pulso retangular','$1$ em $|t|<T_1\\;\\leftrightarrow\\;\\frac{2\\sin(\\omega T_1)}{\\omega}=2T_1\\operatorname{sinc}(\\omega T_1)$'],
      ['Banda passa-baixas ideal','$\\frac{\\sin(Wt)}{\\pi t}\\;\\leftrightarrow\\;1$ em $|\\omega|<W$']
    ]}
  ], right:[
    {t:'sub', text:'Sinais periódicos e trens de impulsos'},
    {t:'wex', rows:[
      ['Constante','$1\\;\\leftrightarrow\\;2\\pi\\delta(\\omega)$'],
      ['Exponencial complexa','$e^{j\\omega_0t}\\;\\leftrightarrow\\;2\\pi\\delta(\\omega-\\omega_0)$'],
      ['Cosseno','$\\cos(\\omega_0t)\\;\\leftrightarrow\\;\\pi\\delta(\\omega-\\omega_0)+\\pi\\delta(\\omega+\\omega_0)$'],
      ['Seno','$\\sin(\\omega_0t)\\;\\leftrightarrow\\;\\frac{\\pi}{j}\\delta(\\omega-\\omega_0)-\\frac{\\pi}{j}\\delta(\\omega+\\omega_0)$'],
      ['Qualquer sinal periódico','$\\sum_k a_ke^{jk\\omega_0t}\\;\\leftrightarrow\\;\\sum_k 2\\pi a_k\\delta(\\omega-k\\omega_0)$'],
      ['Onda quadrada','$\\sum_k\\frac{2\\sin(k\\omega_0T_1)}{k}\\delta(\\omega-k\\omega_0)$'],
      ['Trem de impulsos','$\\sum_k\\delta(t-kT)\\;\\leftrightarrow\\;\\frac{2\\pi}{T}\\sum_k\\delta\\bigl(\\omega-\\frac{2\\pi k}{T}\\bigr)$']
    ]}
  ]},
  {t:'reveal', at:1, items:[
    {t:'note', kind:'warn', head:'Leve junto com a tabela', html:'Toda sinc aqui é não normalizada, $\\operatorname{sinc}(\\theta)=\\sin\\theta/\\theta$; uma tabela na convenção normalizada divide o argumento por $\\pi$. Os pares exponenciais só valem para $a>0$.'}]}
]},

{ id:'m5-quick', module:'M5', nav:'Verificação rápida', title:'Verificação rápida', src:'pp. 42–63',
  objective:'Verificar as ideias do módulo com doze previsões curtas.',
  keywords:'verificação rápida prever impulso área exponencial zero da sinc cosseno deslocamento mudança de escala sinal real parseval convolução modulação equação diferencial',
  budget:'A set of twelve prediction cards; the questions carry no figure.',
  slide:true, steps:0, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Verificação rápida', src:'pp. 42–63'},
  {t:'title', text:'Verificação Rápida'},
  {t:'grid', cols:4, gap:'22px 20px', style:'flex:1;grid-auto-rows:1fr;padding-bottom:8px', items:[
    [{t:'note', kind:'def', head:'Impulso', html:'A transformada de $\\delta(t)$ é',
      ask:{key:'m5-qc0', choices:['$1$','$2\\pi\\delta(\\omega)$','$0$'], answer:0,
        why:'A propriedade de peneiramento dá $e^{-j\\omega\\cdot0}=1$ em todo $\\omega$.'}}],
    [{t:'note', kind:'def', head:'Área', html:'$x(t)=1$ em $|t|<3$. Então $X(j0)$ vale',
      ask:{key:'m5-qc1', choices:['$6$','$3$','$1$'], answer:0,
        why:'$X(j0)$ é a área do sinal.'}}],
    [{t:'note', kind:'def', head:'Exponencial', html:'$x(t)=e^{-2t}u(t)$. Então $|X(j0)|$ vale',
      ask:{key:'m5-qc2', choices:['$0.5$','$2$','$1$'], answer:0,
        why:'$X(j\\omega)=1/(2+j\\omega)$.'}}],
    [{t:'note', kind:'def', head:'Primeiro zero', html:'$2\\sin(\\omega T_1)/\\omega$ com $T_1=0.5$ se anula pela primeira vez em',
      ask:{key:'m5-qc3', choices:['$2\\pi$','$\\pi$','$0.5$'], answer:0,
        why:'Os zeros ficam em $\\omega T_1=\\pi$, então $\\omega=\\pi/T_1$.'}}],
    [{t:'note', kind:'def', head:'Cosseno', html:'$\\cos(3t)$ tem impulsos em $\\pm3$ de peso',
      ask:{key:'m5-qc4', choices:['$\\pi$','$\\tfrac12$','$2\\pi$'], answer:0,
        why:'$a_{\\pm1}=\\tfrac12$, e cada peso é $2\\pi a_k$.'}}],
    [{t:'note', kind:'def', head:'Atraso', html:'Atrasar um sinal muda $|X(j\\omega)|$?',
      ask:{key:'m5-qc5', choices:['não','sim'], answer:0,
        why:'O fator $e^{-j\\omega t_0}$ tem magnitude $1$.'}}],
    [{t:'note', kind:'def', head:'Mudança de escala', html:'$X$ é nula além de $W$. A transformada de $x(2t)$ é nula além de',
      ask:{key:'m5-qc6', choices:['$2W$','$W/2$','$W$'], answer:0,
        why:'Comprimir o tempo alarga o espectro pelo mesmo fator.'}}],
    [{t:'note', kind:'def', head:'Sinal real', html:'$x$ é real e $X(j1)=2+j$. Então $X(-j1)$ vale',
      ask:{key:'m5-qc7', choices:['$2-j$','$2+j$','$-2-j$'], answer:0,
        why:'Um sinal real tem $X(-j\\omega)=X^{*}(j\\omega)$.'}}],
    [{t:'note', kind:'def', head:'Energia', html:'$x(t)=e^{-t}u(t)$ tem energia',
      ask:{key:'m5-qc8', choices:['$0.5$ J','$1$ J','$2\\pi$ J'], answer:0,
        why:'$\\int_0^\\infty e^{-2t}\\,\\d t=\\tfrac12$.'}}],
    [{t:'note', kind:'def', head:'Convolução', html:'$X(j0)=3$ e $H(j0)=2$. Então $Y(j0)$ vale',
      ask:{key:'m5-qc9', choices:['$6$','$5$','$1.5$'], answer:0,
        why:'$Y=XH$ em cada frequência.'}}],
    [{t:'note', kind:'def', head:'Modulação', html:'$X(j0)=2$. Multiplicado por uma portadora, cada cópia tem pico',
      ask:{key:'m5-qc10', choices:['$1$','$2$','$4$'], answer:0,
        why:'Cada cópia é $\\tfrac12X$.'}}],
    [{t:'note', kind:'def', head:'Equação', html:'$\\d y/\\d t+2y=x$. Então $H(j0)$ vale',
      ask:{key:'m5-qc11', choices:['$0.5$','$2$','$1$'], answer:0,
        why:'$H(j\\omega)=1/(j\\omega+2)$.'}}]
  ]}
]},

{ id:'m5-synth', module:'M5', nav:'Síntese do Módulo 5', title:'Módulo 5 — o que levar adiante', src:'pp. 42–63',
  dark:true, objective:'Consolidar o módulo e abrir caminho para a transformada de tempo discreto.',
  keywords:'síntese resumo revisão módulo 5 transformada de fourier pares propriedades convolução modulação parseval equação diferencial prévia tftd', steps:1, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Síntese', src:'pp. 42–63'},
  {t:'title', text:'Revisão do Módulo 5'},
  /* Ten results as prompts, in the order of the module: the student answers
     each one, then opens the card. The sketch on each card is the picture to
     remember. */
  {t:'raw', html:()=>RECALL.deck('m5', [
    {q:'De onde vem a transformada?', glyph:G.limit,
     a:'Deixe crescer o período de um trem de pulsos. $T a_k$ amostra uma envoltória e, no limite, a envoltória é $X(j\\omega)$.'},
    {q:'Quais são as equações de análise e de síntese?', glyph:G.pair,
     a:'$X(j\\omega)=\\int x(t)e^{-j\\omega t}\\,\\d t$ e $x(t)=\\frac{1}{2\\pi}\\int X(j\\omega)e^{j\\omega t}\\,\\d\\omega$.'},
    {q:'Quais sinais têm transformada?', glyph:G.exist,
     a:'Os absolutamente integráveis, com um número finito de extremos e de descontinuidades. Constantes e senoides têm transformada no limite, como impulsos.'},
    {q:'O pulso retangular', glyph:G.sinc,
     a:'$1$ em $|t|<T_1$ dá $2\\sin(\\omega T_1)/\\omega=2T_1\\operatorname{sinc}(\\omega T_1)$, com $\\operatorname{sinc}(\\theta)=\\sin\\theta/\\theta$.'},
    {q:'Duração e largura de banda', glyph:G.inverse,
     a:'Estreito no tempo é largo na frequência. A mudança de escala por $a$ dá $\\frac{1}{|a|}X(j\\omega/a)$.'},
    {q:'Um sinal periódico', glyph:G.lines,
     a:'Impulsos de peso $2\\pi a_k$ em $k\\omega_0$.'},
    {q:'Um atraso', glyph:G.shift,
     a:'$e^{-j\\omega t_0}$: a magnitude se mantém, e a fase ganha $-\\omega t_0$.'},
    {q:'Convolução e multiplicação', glyph:G.conv,
     a:'$x*h\\leftrightarrow XH$. $xy\\leftrightarrow\\frac{1}{2\\pi}X*Y$. Uma portadora gera duas cópias com metade da altura.'},
    {q:'Relação de Parseval', glyph:G.energy,
     a:'$\\int|x|^{2}\\,\\d t=\\frac{1}{2\\pi}\\int|X|^{2}\\,\\d\\omega$, com $R=1\\,\\Omega$.'},
    {q:'Uma equação diferencial', glyph:G.ode,
     a:'$H(j\\omega)$ é uma razão de polinômios em $j\\omega$. As frações parciais e a tabela dão $h(t)$.'}
  ], {cols:2})},
  {t:'reveal', at:1, items:[
    {t:'note', kind:'ok', head:'Onde começa o Módulo 6', html:'<span style="color:var(--graphite)">A mesma ideia para uma sequência. A soma de análise sobre $n$ dá um espectro $X(e^{j\\omega})$ que é contínuo em $\\omega$ e se repete a cada $2\\pi$.</span>'}]}
]},

/* Four optional projects for students who want to try the module on their own
   computer. They carry no grade and no code: each card gives an aim, what it
   practises, a few steps and what to look for. The briefs state no numerical
   answer beyond ones checked in verify/. */
{ id:'m5-projects', module:'M5', nav:'Projetos para experimentar', title:'Projetos para Experimentar', src:'pp. 42–63',
  dark:true, objective:'Oferecer quatro projetos opcionais que aplicam a transformada de Fourier a sons, ao rádio e a circuitos.',
  keywords:'projetos matlab python palma espectro duração largura de banda rádio am modulação eco pente circuito rc resposta em frequência',
  steps:0, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Projetos', src:'pp. 42–63'},
  {t:'title', text:'Projetos para Experimentar'},
  {t:'raw', html:()=>PROJECTS.deck('m5', [
    {title:'Sons curtos, espectros largos', glyph:G.clap,
     aim:'Medir como a duração de um som define a largura de seu espectro.',
     learn:['A integral de análise como uma soma sobre amostras.',
            'A relação inversa entre duração e largura de banda.',
            'Por que um estalo curto soa brilhante.'],
     steps:['Grave uma palma e um assobio longo a $44.1$ kHz.',
            'Recorte cada um e aproxime $X(j\\omega)$ pela FFT multiplicada pelo espaçamento entre amostras.',
            'Trace $|X|$ em dB em função da frequência em Hz para os dois.',
            'Estime a duração e a largura de banda de cada um e compare os produtos.'],
     look:'A palma dura milissegundos e se espalha por quilo-hertz. O assobio dura mais e fica numa banda estreita.'},
    {title:'Um rádio AM em software', glyph:G.radio,
     aim:'Modular um som numa portadora, observar as cópias e recuperar o som.',
     learn:['A multiplicação por um cosseno como duas cópias com metade da altura.',
            'A demodulação por uma segunda multiplicação.',
            'O que a sobreposição faz quando a portadora é baixa demais.'],
     steps:['Tome um trecho de fala a $48$ kHz e filtre-o com um passa-baixas em $4$ kHz.',
            'Multiplique por $\\cos(2\\pi\\cdot10\\,000\\,t)$ e trace o espectro.',
            'Multiplique pela portadora de novo e filtre com um passa-baixas em $4$ kHz. Ouça.',
            'Repita com uma portadora de $3$ kHz.'],
     look:'Duas cópias em $\\pm10$ kHz, cada uma com metade da altura. A fala recuperada tem metade da amplitude. Em $3$ kHz, as cópias se sobrepõem e a fala fica ininteligível.'},
    {title:'O espectro de um eco', glyph:G.echo,
     aim:'Determinar a resposta em frequência de um único eco e ouvir o seu pente.',
     learn:['O deslocamento no tempo como um fator de fase.',
            'Um sistema lido diretamente de sua resposta ao impulso.',
            'A ondulação da magnitude causada pela soma de dois percursos.'],
     steps:['Tome $h(t)=\\delta(t)+0.5\\,\\delta(t-T)$ com $T=5$ ms.',
            'Escreva $H(j\\omega)=1+0.5e^{-j\\omega T}$ e trace $|H|$ de $0$ a $2$ kHz.',
            'Passe ruído branco pelo eco e ouça.',
            'Mude $T$ e observe o espaçamento da ondulação.'],
     look:'$|H|$ oscila entre $0.5$ e $1.5$, com picos a cada $1/T=200$ Hz. Um atraso maior aproxima as ondulações.'},
    {title:'Um circuito RC, de três modos', glyph:G.rc,
     aim:'Obter a resposta de um passa-baixas RC a partir de sua equação diferencial e conferi-la.',
     learn:['$H(j\\omega)$ a partir de uma equação diferencial.',
            'A resposta ao impulso pela tabela.',
            'Uma resposta ao degrau simulada no tempo.'],
     steps:['Escreva $RC\\,\\d y/\\d t+y=x$ com $R=1$ k$\\Omega$ e $C=1\\,\\mu$F.',
            'Forme $H(j\\omega)$ e trace $|H|$ e $\\angle H$.',
            'Inverta para obter $h(t)$ e simule a resposta ao degrau com um passo de tempo pequeno.',
            'Meça $|H|$ em $\\omega=1/RC$.'],
     look:'$|H|=1/\\sqrt2\\approx0.707$ e $\\angle H=-\\pi/4$ em $\\omega=1/RC=1000$ rad/s. A resposta ao degrau atinge $63\\%$ em $t=RC=1$ ms.'}
  ])}
]}

];
window.SCENES_M5 = SC;
})();
