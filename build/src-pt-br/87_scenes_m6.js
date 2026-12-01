/* ==========================================================================
   Module 6 — Discrete-Time Fourier Transform  [Source: 64–79]
   ========================================================================== */
(function(){
const P = PLOT, C = P.COL;
const PI = Math.PI;

/* stems over an integer range */
const D = (f,a,b)=>{const o=[];for(let n=Math.ceil(a);n<=b;n++)o.push([n,f(n)]);return o;};

/* A frequency axis is read in multiples of pi, so every spectrum in this module
   carries its tick row that way. A tick number is part of the scale of the
   frame rather than of the running mathematics, so it stays plain text; every
   axis name, annotation and bracket label around it is typeset. */
const piTick = v => {
  const r = v/PI;
  if(Math.abs(r) < 1e-9) return '0';
  for(const den of [1,2,3,4,6,8,12]){
    const num = r*den;
    if(Math.abs(num-Math.round(num)) < 1e-7){
      const k = Math.round(num), sg = k<0?'-':'', m = Math.abs(k);
      const head = m===1 ? 'π' : m+'π';
      return den===1 ? sg+head : sg+head+'/'+den;
    }
  }
  return P.fmt(v,2);
};
/* ticks at every `step` radians across the drawn range */
const wTicks = (lo,hi,step) => { const o=[];
  for(let k=Math.ceil(lo/step-1e-9); k<=hi/step+1e-9; k++) o.push(k*step); return o; };

/* Every spectrum in this module is drawn over more than one period of 2*pi, and
   the period itself is marked on the figure. That is the subject of the module,
   not a decoration: it is the one property that separates this transform from
   the continuous-time one.
   The name of the dependent variable is laid out above the data area, anchored on
   the zero line — which on a symmetric frequency axis is the middle of the figure.
   The bracket is therefore drawn without a label and the words are set to the left
   of it, so the two never share a column. */
const markPeriod = (a, v, o) => {
  o = o || {};
  const lo = o.lo!=null ? o.lo : -PI, hi = o.hi!=null ? o.hi : PI;
  a.vline(lo,{color:C.coral,opacity:.5}); a.vline(hi,{color:C.coral,opacity:.5});
  a.span(lo,hi,v,'',{color:C.coral});
  /* a slide or a laboratory sets the name of the dependent variable at the
     upper-left edge, where the enlarged words of projector mode reach it;
     there the name goes back to the zero line, clear of the words */
  if(P.labelScale() > 1) a.o.ynameAtAxis = true;
  a.note(lo,v,'\\text{um período},\\;2\\pi',{tex:true,color:C.coral,fs:13,anchor:'end',dx:-8,dy:-3});
  return a;
};
/* A frequency tick is crossed by the data whenever the quantity drawn changes
   sign, because the tick row sits on the zero line. Those figures label the axis
   at the two ends of the marked period only; the dashed period markers carry the
   rest of the scale. */
const wPi = v => Math.abs(Math.abs(v)-PI) < 1e-9 ? piTick(v) : '';

/* ---- the transforms this module derives, as functions of omega ---- */
/* rectangular pulse, 1 on |n| <= N1: the Dirichlet kernel */
const dirich = (w,N1)=>{ const s=Math.sin(w/2);
  return Math.abs(s) < 1e-9 ? 2*N1+1 : Math.sin(w*(N1+0.5))/s; };
/* a^n u[n] */
const geoRe = (w,a)=>1-a*Math.cos(w), geoIm = (w,a)=>a*Math.sin(w);
const geoMag = (w,a)=>1/Math.sqrt(1-2*a*Math.cos(w)+a*a);
const geoPh  = (w,a)=>-Math.atan2(geoIm(w,a), geoRe(w,a));
/* a^{|n|} */
const twoSide = (w,a)=>(1-a*a)/(1-2*a*Math.cos(w)+a*a);
/* the ideal low-pass spectrum, periodic by 2*pi */
const wrap = w => w - 2*PI*Math.round(w/(2*PI));
const lpf = (w,W)=>Math.abs(wrap(w)) <= W ? 1 : 0;
/* its inverse transform */
const lpfInv = (n,W)=> n===0 ? W/PI : Math.sin(W*n)/(PI*n);
/* one copy of the convolution of two rectangular bands, scaled by 1/2pi, and
   the periodic convolution that adds every copy of it */
const rectConv = (w,W1,W2)=>{ const lo=Math.max(w-W1,-W2), hi=Math.min(w+W1,W2);
  return hi>lo ? (hi-lo)/(2*PI) : 0; };
const perConv = (w,W1,W2)=>{ let s=0;
  for(let k=-3;k<=3;k++) s += rectConv(w-2*PI*k,W1,W2); return s; };
/* discrete-time square-wave series coefficients */
const dtRect = (k,N,N1)=>{ const r=k/N;
  if(Math.abs(r-Math.round(r)) < 1e-12) return (2*N1+1)/N;
  return Math.sin(2*PI*k*(N1+0.5)/N)/(N*Math.sin(PI*k/N)); };

Object.assign(CONTENT.GLOSS, {
  Xejw:{ s:'X(e^{j\\omega})', d:'Transformada de Fourier de tempo discreto da sequência $x[n]$. É uma função contínua de $\\omega$ e se repete a cada $2\\pi$.', go:'m6-pair' },
  dtftper:{ s:'2\\pi\\text{-periodicidade}', d:'$X(e^{j(\\omega+2\\pi)})=X(e^{j\\omega})$ para toda sequência, porque $e^{-j2\\pi n}=1$ em todo inteiro $n$.', go:'m6-periodic' },
  dirk:{ s:'\\frac{\\sin(\\omega(N_1+\\frac12))}{\\sin(\\omega/2)}', d:'Núcleo de Dirichlet: a transformada do pulso retangular que vale $1$ em $-N_1\\le n\\le N_1$. É real e muda de sinal algébrico.', go:'m6-ex-rect' },
  pconv:{ s:'\\circledast', d:'Convolução periódica: uma integral sobre um período de $2\\pi$, não sobre todas as frequências. É o que a propriedade da multiplicação produz em tempo discreto.', go:'m6-mult' },
  zsub:{ s:'z=e^{-j\\omega}', d:'Uma variável algébrica nomeada, usada para aplicar frações parciais a uma transformada de tempo discreto. Substituir um valor em $z$ é álgebra em $z$, não uma avaliação da grandeza de módulo unitário $e^{-j\\omega}$.', go:'m6-conv' },
  expan:{ s:'x_{(k)}[n]', d:'Expansão no tempo de $x[n]$ por um fator inteiro $k$: $x[n/k]$ quando $n$ é múltiplo de $k$, e zero caso contrário.', go:'m6-expansion' }
});

const cl = u=>Math.max(0,Math.min(1,u));
/* a group drawn at an opacity: the faint given signal on a sketch slide, or a
   state fading in or out while a figure plays between frames */
const fade=(a,o,f)=>{ if(o<=0) return; a.raw(`<g opacity="${o.toFixed(3)}">`); f(); a.raw('</g>'); };
/* the invisible data area a sketch is drawn in */
const skArea=a=>a.raw(`<rect class="sk-area" x="${a.x0}" y="${a.y1}" width="${a.x1-a.x0}" height="${a.y0-a.y1}" fill="none"/>`);
/* the standard slide axes: one figure in the left column of a 5:7 slide.
   A spectrum drawn about the origin puts its tick numbers on the left edge
   (yticksLeft), so they do not sit on the central peak. */
const AX = o => P.Axes(Object.assign({w:560,h:380,pad:{l:52,r:24,t:20,b:34},xtarget:7,ytarget:3,yticksLeft:true}, o));
/* the same axes for a spectrum over omega, with the tick row in multiples of pi */
const AXW = (lo,hi,step,o) => AX(Object.assign({xr:[lo,hi],xlabel:'\\omega',xticksOverride:wTicks(lo,hi,step),xtickfmt:piTick}, o));
/* In projector mode the enlarged name of the independent variable, set below
   the zero line, reaches data that runs down to the lower edge. Such a figure
   is laid out to measure the zero line, then again with the name dropped just
   below the data area; the room the name takes moves the zero line, so the
   layout is repeated until it settles. mk is the axes maker, o its options. */
const nameBelow = (mk, o) => {
  if(P.labelScale() <= 1) return mk(o);
  const D = 26*P.labelScale();
  let a = mk(Object.assign({}, o, {xnameDrop:0}));
  for(let k=0; k<3; k++) a = mk(Object.assign({}, o, {xnameDrop:(a.y0 - a.sy(0)) + D}));
  return a;
};

/* ---- everyday signals, one gallery slide at the end of each teaching
       section. The traces are schematic; each keeps the feature its section
       is about. A figure with two traces carries its legend as a third entry. */
const EXO = o => Object.assign({w:520,h:250,pad:{l:60,r:26,t:24,b:40},ytarget:3}, o);
function realGallery(cfg){
  return { id:cfg.id, module:'M6', nav:cfg.nav, title:cfg.title, src:cfg.src,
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
  return { id:cfg.id, module:'M6', nav:'Laboratório {lab} · '+cfg.nav, title:'Laboratório {lab} — '+cfg.title, src:cfg.src,
    objective:cfg.objective, slide:true, keywords:cfg.keywords, steps:0, blocks:[
    {t:'eyebrow', text:'Laboratório interativo', src:cfg.src},
    {t:'title', text:'Laboratório {lab} · '+cfg.nav},
    {t:'lab', id:cfg.lab}
  ]};
}
/* a code page: the programs of one section, paged one at a time */
function codeScene(cfg){
  return { id:cfg.id, module:'M6', nav:'Código · '+cfg.nav, title:cfg.title, src:cfg.src,
    objective:cfg.objective, keywords:cfg.keywords,
    slide:true, steps:0, budget:'a code page: the program draws its own figure', blocks:[
    {t:'eyebrow', text:'Módulo 6 · '+cfg.eyebrow, src:cfg.src},
    {t:'title', text:cfg.title},
    {t:'raw', html:()=>CODEBANK.page(cfg.id)}
  ]};
}

/* Helpers that belong to one section only. Each section keeps its own between
   its markers. */
/* <m6-s1-helpers> */
/* Two panels in one figure: the upper one takes the fraction `fr` of the
   height. Each builder takes a height and returns an svg; the two are placed
   as nested svgs. A grown figure hands its height through P.hOverride, which
   is taken here and split, so neither panel claims the whole of it. */
const s1Stack = (H0, fr, top, bot)=>{
  const H = P.hOverride || H0, h1 = Math.round(H*fr), h2 = H - h1; P.hOverride = null;
  return `<svg viewBox="0 0 560 ${H}" xmlns="http://www.w3.org/2000/svg" role="img">`
    + top(h1).replace('<svg ',`<svg x="0" y="0" width="560" height="${h1}" `)
    + bot(h2).replace('<svg ',`<svg x="0" y="${h1}" width="560" height="${h2}" `) + '</svg>'; };
/* The same, side by side: the left panel is `wl` wide, both take the full
   height. */
const s1Side = (H0, wl, left, right)=>{
  const H = P.hOverride || H0; P.hOverride = null;
  return `<svg viewBox="0 0 560 ${H}" xmlns="http://www.w3.org/2000/svg" role="img">`
    + left(wl, H).replace('<svg ',`<svg x="0" y="0" width="${wl}" height="${H}" `)
    + right(560-wl, H).replace('<svg ',`<svg x="${wl}" y="0" width="${560-wl}" height="${H}" `) + '</svg>'; };

/* The unit circle and the samples cos(wn), stepped in n (frames) with w on a
   slider. The renderer hands a figure with frames only {frame}, so the slider
   value is read from the block itself, where the renderer keeps it.
   Frame 0 is the printed figure: all nine samples, the point at n = 0.
   Frame m >= 1 is n = m-1; between two frames the point turns by w, eased,
   and a red ring turns by w + 2pi, one extra full turn, to the same place. */
const s1NMAX = 8;
function s1CircleSvg(v, b){
  const f = v && v.frame!=null ? v.frame : 0;
  const w = ((b.live && b.live.v) ? b.live.v.w : 0.25)*PI;
  const t = Math.max(0, f-1);                    /* n, running continuously */
  const dim = k => k===0 ? 1 : (f<=1 ? 1-0.72*f : 0.28+0.72*cl(t-k+1));
  const th = w*t, tg = (w+2*PI)*t, moving = Math.abs(t-Math.round(t)) > 0.02;
  return s1Side(380, 250, (wd,h)=>{
    const base = {w:wd, h, pad:{l:14,r:20,t:16,b:24}, xlabel:'\\operatorname{Re}', ylabel:'\\operatorname{Im}',
      xticksOverride:[], yticksOverride:[], yticksLeft:false, ynameAtAxis:true, grid:false};
    /* one scale on both axes, the circle centred in the data area */
    const a0 = AX(Object.assign({xr:[-1.3,1.3], yr:[-1.3,1.3]}, base));
    const dw = a0.x1-a0.x0, dh = a0.y0-a0.y1, s = Math.min(dw, dh)/2.8;
    const a = AX(Object.assign({xr:[-dw/2/s,dw/2/s], yr:[-dh/2/s,dh/2/s]}, base));
    const R = a.sx(1)-a.sx(0);
    a.raw(`<circle cx="${a.sx(0).toFixed(2)}" cy="${a.sy(0).toFixed(2)}" r="${R.toFixed(2)}" fill="none" stroke="${C.axis}" stroke-width="1.6"/>`);
    a.note(1,0,'1',{tex:true,anchor:'start',dx:11,dy:22,color:C.muted,fs:14});
    a.note(-1,0,'-1',{tex:true,anchor:'end',dx:-9,dy:22,color:C.muted,fs:14});
    /* the turn w between n = 0 and n = 1 */
    if(w > 1e-6){
      const arc=[]; for(let i=0;i<=60;i++){ const q=w*i/60; arc.push([0.3*Math.cos(q),0.3*Math.sin(q)]); }
      a.poly(arc,{color:C.coral,width:1.6});
      /* beside the imaginary axis the label moves off it */
      const side = Math.abs(Math.cos(w/2)) < 0.3;
      if(w >= 0.2*PI) a.note(0.52*Math.cos(w/2),0.52*Math.sin(w/2),'\\omega',{tex:true,anchor:side?'start':'middle',dx:side?8:0,color:C.coral,fs:17,dy:4});
    }
    /* the nine points e^{jwk}; the ones not yet reached are hollow */
    for(let k=s1NMAX;k>=0;k--){ const o=dim(k), X=a.sx(Math.cos(w*k)), Y=a.sy(Math.sin(w*k));
      a.raw(`<circle cx="${X.toFixed(2)}" cy="${Y.toFixed(2)}" r="4.2" fill="${o>0.99?C.in:'none'}" stroke="${C.in}" stroke-width="1.6" opacity="${Math.max(o,0.45).toFixed(3)}"/>`); }
    /* the real part, cos(wn), dropped onto the real axis */
    const cx=Math.cos(th), cy=Math.sin(th);
    if(Math.abs(cy) > 0.02) a.poly([[cx,cy],[cx,0]],{color:C.coral,width:1.4,dash:'4 4'});
    a.point(cx,0,{color:C.coral,r:4.6});
    if(moving) a.poly([[0,0],[Math.cos(tg),Math.sin(tg)]],{color:C.err,width:1.6,dash:'5 4'});
    a.poly([[0,0],[cx,cy]],{color:C.in,width:2.4});
    a.point(cx,cy,{color:C.in,r:6.4});
    a.raw(`<circle cx="${a.sx(Math.cos(tg)).toFixed(2)}" cy="${a.sy(Math.sin(tg)).toFixed(2)}" r="10.5" fill="none" stroke="${C.err}" stroke-width="2.2"/>`);
    return a.svg(); }, (wd,h)=>{
    /* the top of the range is left free for the legend */
    const a = AX({w:wd, h, pad:{l:44,r:20,t:16,b:28}, xr:[-0.6,s1NMAX+0.6], yr:[-1.3,2.1], xlabel:'n', ylabel:'\\cos(\\omega n)',
      xticksOverride:D(n=>n,0,s1NMAX).map(p=>p[0]), yticksOverride:[-1,0,1]});
    for(let k=0;k<=s1NMAX;k++) fade(a,dim(k),()=>a.stem([[k,Math.cos(w*k)]],{color:C.in,showZero:true}));
    /* the sample the point stands on, once it has arrived */
    const nr=Math.round(t), o=f<1 ? 1 : cl(1-4*Math.abs(t-nr));
    fade(a,o,()=>a.point(nr,Math.cos(w*nr),{color:C.coral,r:5.4}));
    return a.svg(); });
}
const s1Circle = {t:'fig', frame:true, grow:true,
  frames:{labels:['as nove amostras, $n=0,\\dots,8$','$n=0$: o ponto começa em $1$','$n=1$: girou $\\omega$']
    .concat(D(n=>n,2,s1NMAX).map(p=>'$n='+p[0]+'$: girou $'+p[0]+'\\omega$'))},
  live:{controls:[{k:'w', label:'$\\omega/\\pi$', min:0, max:2, step:0.05, v:0.25, show:v=>'$'+(Math.round(v*100)/100)+'$'}]},
  svg:v=>s1CircleSvg(v, s1Circle),
  caption:'O ponto $e^{j\\omega n}$ gira $\\omega$ a cada passo. Sua parte real, projetada no eixo, é a haste $\\cos(\\omega n)$ à direita. Clique em Próximo para avançar $n$; mova $\\omega$ para mudar o giro.'};

/* The short sequence of the DFT slides and the two-cosine record. Each
   magnitude is the analysis sum itself, evaluated at w. */
const s1Mag = (x, w)=>{ let re=0, im=0;
  for(let n=0;n<x.length;n++){ re += x[n]*Math.cos(w*n); im -= x[n]*Math.sin(w*n); }
  return Math.hypot(re, im); };
const s1W1 = 0.3*PI, s1W2 = 0.4*PI;
const s1Rec = L => D(n=>Math.cos(s1W1*n)+Math.cos(s1W2*n),0,L-1).map(p=>p[1]);
/* DFT values drawn as stems at w_k = 2pi k/N across the drawn range; the
   ones with 0 <= k <= N-1 are strong, their repeats faint */
const s1DftStems = (a, N, mag, lo, hi, r)=>{
  const strong=[], faint=[];
  for(let k=Math.ceil(lo*N/(2*PI)-1e-9); k<=Math.floor(hi*N/(2*PI)+1e-9); k++){
    const wk=2*PI*k/N, m=mag(wk), p=[wk, m<1e-9 ? 0 : m];
    (k>=0 && k<N ? strong : faint).push(p); }
  fade(a,0.4,()=>a.stem(faint,{color:C.in,r}));
  a.stem(strong,{color:C.in,r});
};
/* </m6-s1-helpers> */

/* <m6-s2-helpers> */
/* Sound. A sequence is played at s2FS = 8000 samples per second, so omega = pi
   is 4 kHz; between samples the sound is joined by straight lines. Each press
   computes the whole sequence once. The noise comes from a seeded generator
   (mulberry32), so a press plays the same sound every time and the build stays
   reproducible. Sections 6.2 and 6.6 use these. */
const s2FS = 8000;
const s2rand = seed => () => { seed = (seed + 0x6D2B79F5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
/* N samples of white noise, uniform on [-1, 1] */
const s2noise = (N, seed) => { const r = s2rand(seed), x = new Float64Array(N);
  for(let i=0;i<N;i++) x[i] = 2*r()-1;
  return x; };
/* the sequence as a function of seconds, for fig.listen */
const s2play = y => t => { const u = t*s2FS, i = Math.floor(u), r = u-i;
  return i+1 < y.length ? (1-r)*y[i] + r*y[i+1] : (y[y.length-1] || 0); };
/* y[n] = a y[n-1] + x[n], from rest: the impulse response is a^n u[n] */
const s2first = (x, a) => { const y = new Float64Array(x.length); let p = 0;
  for(let i=0;i<x.length;i++){ p = a*p + x[i]; y[i] = p; }
  return y; };
/* noise that holds only |omega| <= W: a sum of K cosines, one at a random
   frequency in each of K equal slices of (0, W), each with a random phase.
   Each cosine is advanced by rotating a unit phasor, so no cosine is called
   inside the loop. */
const s2band = (N, W, seed) => { const r = s2rand(seed), y = new Float64Array(N), K = 300;
  for(let k=0;k<K;k++){ const w = W*(k + r())/K, ph = 2*PI*r();
    let c = Math.cos(ph), s = Math.sin(ph); const cw = Math.cos(w), sw = Math.sin(w);
    for(let n=0;n<N;n++){ y[n] += c; const c2 = c*cw - s*sw; s = s*cw + c*sw; c = c2; } }
  return y; };
/* </m6-s2-helpers> */

/* <m6-s3-helpers> */
/* impulses of weight wt at w0 + 2*pi*k, every copy strictly inside (-3pi, 3pi);
   one on the edge of the frame would sit on the tick rule */
const s3train = (a, w0, wt, o) => {
  for(let k=Math.ceil((-3*PI-w0)/(2*PI)); w0+2*PI*k < 3*PI-1e-6; k++)
    if(w0+2*PI*k > -3*PI+1e-6) a.impulse(w0+2*PI*k, wt, Object.assign({label:false}, o)); };
/* the spectrum axes of this section: three periods, ticks at multiples of pi */
const s3SP = (yr, o) => AXW(-3*PI, 3*PI, PI, Object.assign({yr, ylabel:'X(e^{j\\omega})'}, o));
/* the periodic square wave: 1 on |n| <= N1 in each period N */
const s3sq = (n,N,N1) => { const m = n - N*Math.round(n/N); return Math.abs(m) <= N1 ? 1 : 0; };
/* the unit-sample train: 1 at every multiple of N */
const s3imp = (n,N) => (((n % N) + N) % N) === 0 ? 1 : 0;
/* the square-wave line spectrum: weight 2*pi*a_k at 2*pi*k/N, strictly inside (-3pi, 3pi) */
const s3sqLines = (a, N, N1, o) => {
  const K = Math.floor(1.5*N);
  for(let k=-K; k<=K; k++){ const v = 2*PI*dtRect(k,N,N1);
    if(Math.abs(v) > 1e-9 && Math.abs(k/N) < 1.5-1e-9) a.impulse(2*PI*k/N, v, Object.assign({color:C.in, label:false}, o)); } };
/* </m6-s3-helpers> */

/* <m6-s4-helpers> */
/* Section 6.4: a spectrum over three periods with the tick row in multiples
   of pi, the phase wrapped into (-pi, pi], and the one-sided exponential
   a^n u[n] that most of the section's figures use. */
const s4AX = o => AXW(-3*PI,3*PI,PI,o);
const s4wrap = v => v - 2*PI*Math.round(v/(2*PI));
const bGeoS4 = (n,a) => n>=0 ? Math.pow(a,n) : 0;
/* </m6-s4-helpers> */

/* <m6-s5-helpers> */
/* A half-width in multiples of pi, read from a slider in eighths of pi, as TeX */
const s5Frac = v => { let n=Math.round(v*8), d=8;
  while(n%2===0 && d>1){ n/=2; d/=2; }
  const head = n===1 ? '\\pi' : n+'\\pi';
  return d===1 ? head : head+'/'+d; };
/* The period of a sampled-audio spectrum drawn against frequency in kHz: the
   same marks as markPeriod, with the period named in kHz to the right of the
   bracket, clear of the tick numbers on the left edge */
const s5PeriodKHz = (a, v, half) => {
  a.vline(-half,{color:C.coral,opacity:.5}); a.vline(half,{color:C.coral,opacity:.5});
  a.span(-half,half,v,'',{color:C.coral});
  a.note(half,v,'\\text{período},\\;'+(2*half)+'\\ \\text{kHz}',{tex:true,color:C.coral,fs:13,anchor:'start',dx:8,dy:-3});
  return a; };
/* the named algebraic variable is introduced on the worked example */
Object.assign(CONTENT.GLOSS, { zsub: Object.assign({}, CONTENT.GLOSS.zsub, { go:'m6-conv-ex' }) });
/* Two panels in one figure, the upper over the lower. A grown or redrawn figure hands its height
   through P.hOverride, which is taken here and split, so neither panel claims
   the whole of it. Two panels carry two sets of axis names and tick rows, which
   grow with the label scale of lecture mode, so lecture mode takes its own base
   height H0 and its own share r of the upper panel, each [normal, lecture]. */
const s5Stack = (H0, r, top, bot) => {
  const L = P.labelScale() > 1 ? 1 : 0, H = P.hOverride || H0[L]; P.hOverride = null;
  const h1 = Math.round(H*r[L]), h2 = H - h1;
  return `<svg viewBox="0 0 560 ${H}" xmlns="http://www.w3.org/2000/svg" role="img">`
    + top(h1).replace('<svg ', `<svg x="0" y="0" width="560" height="${h1}" `)
    + bot(h2).replace('<svg ', `<svg x="0" y="${h1}" width="560" height="${h2}" `) + '</svg>'; };
/* a value given in multiples of pi, as TeX: 0.25 -> \pi/4 */
const s5PiTex = v => {
  if(Math.abs(v) < 1e-9) return '0';
  for(const d of [1,2,3,4,6,8,12,16,24,32]){ const x = v*d;
    if(Math.abs(x-Math.round(x)) < 1e-7){ const k = Math.round(x), m = Math.abs(k);
      const head = m===1 ? '\\pi' : m+'\\pi';
      return (k<0?'-':'') + (d===1 ? head : head+'/'+d); } }
  return v.toFixed(2)+'\\pi'; };
/* |X(e^{jw})| of a finite record x[0..], placed so that x[0] sits at n = n0 */
const s5Mag = (x, w, n0) => { let re = 0, im = 0; n0 = n0||0;
  for(let i=0;i<x.length;i++){ const p = w*(n0+i); re += x[i]*Math.cos(p); im -= x[i]*Math.sin(p); }
  return Math.hypot(re, im); };
/* the Hann window of length L, sin^2(pi n / L) on 0 <= n <= L-1 */
const s5Hann = (n, L) => (n<0 || n>L-1) ? 0 : Math.pow(Math.sin(PI*n/L), 2);
/* the record of the window slides: a strong cosine and one 40 dB weaker */
const S5L = 32, S5W1 = PI/4, S5W2 = 21*PI/32, S5A2 = 0.01;
/* the sequence of the spectrogram slide: four notes of 48 samples, each one
   tone from a low group and one from a high group, in multiples of pi */
const S5NOTES = [[0.15,0.55],[0.35,0.80],[0.15,0.80],[0.35,0.55]], S5SEG = 48, S5N = 192, S5HOP = 8;
const s5Tones = n => { if(n<0 || n>=S5N) return 0;
  const [a,b] = S5NOTES[Math.floor(n/S5SEG)]; return Math.cos(a*PI*n) + Math.cos(b*PI*n); };
/* one column of the spectrogram: |X_m| in dB against the peak of a full note,
   at `rows` frequencies across 0 <= w <= pi */
const s5Column = (m, rows) => {
  const x = []; for(let i=0;i<S5L;i++) x.push(s5Tones(m+i)*s5Hann(i,S5L));
  const ref = S5L/4, o = [];
  for(let r=0;r<rows;r++) o.push(20*Math.log10(Math.max(s5Mag(x,(r+0.5)*PI/rows,m)/ref, 1e-9)));
  return o; };
/* </m6-s5-helpers> */

/* <m6-s6-helpers> */
/* The echo slide. Its sounds are played at s2FS = 8000 samples per second
   (6.2 helpers) with a delay of s6D = 2000 samples, 0.25 s; the figure draws
   D = 3 so that the teeth of the comb can be seen. */
const s6D = 2000;
/* a plucked note: three harmonics of 440 Hz under the envelope e^{-14t}, N samples */
const s6pluck = N => { const x = new Float64Array(N);
  for(let i=0;i<N;i++){ const t = i/s2FS;
    x[i] = Math.exp(-14*t)*(Math.sin(2*PI*440*t) + 0.5*Math.sin(4*PI*440*t) + 0.25*Math.sin(6*PI*440*t)); }
  return x; };
/* the echo y[n] = x[n] + al x[n-D] */
const s6echo = (x, al, D) => x.map((v,n) => v + (n >= D ? al*x[n-D] : 0));
/* the recursion that removes it, w[n] = y[n] - al w[n-D], from rest */
const s6undo = (y, al, D) => { const w = new Float64Array(y.length);
  for(let n=0;n<y.length;n++) w[n] = y[n] - (n >= D ? al*w[n-D] : 0);
  return w; };
/* </m6-s6-helpers> */

/* Small sketches for the summary and project cards. Both pages are navy, so
   they are drawn in the dark-page signal tints. */
/* <m6-s7-helpers> */
const G = (()=>{
  const sv = b => `<svg viewBox="0 0 92 44">${b}</svg>`;
  const ln = (d,c,w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w||2}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const dot = (x,y,c) => `<circle cx="${x}" cy="${y}" r="2.4" fill="${c}"/>`;
  const st = (x,y,c,base) => ln(`M${x} ${base||40} V${y}`,c,1.8)+dot(x,y,c);
  const tr = (f,c,w,x0,x1) => ln('M'+[...Array(Math.round((x1||90)-(x0||2))+1)].map((_,i)=>{ const x=(x0||2)+i; return x+','+f(x).toFixed(1); }).join('L'),c,w||1.8);
  const imp = (x,y,c) => ln(`M${x} 40 V${y}`,c,1.8)+`<path d="M${x} ${y-2} l-3,6 h6 Z" fill="${c}"/>`;
  const box = (x,y,w,h,c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${c}" stroke-width="1.6"/>`;
  const AX='rgba(239,231,216,.30)', CY='#4FBECE', GR='#82C27B', RD='#E8785F', VI='#AC99DC', AM='#E5B255';
  /* one period of a spectrum is 30 units wide: x = 46 is omega = 0 and the
     copies sit at x = 16 and x = 76 */
  const per = u => { const p=((u-46)%30+45)%30-15; return p; };
  const bump = (x,h) => 40-h/(1+Math.pow(per(x)/4,2));
  const dir = x => { const w=per(x)*Math.PI/15, s=Math.sin(w/2); return Math.abs(s)<1e-6 ? 5 : Math.sin(2.5*w)/s; };
  return {
    limit:  sv(ln('M1 40 H91',AX,1)+tr(x=>40-30/(1+Math.pow((x-46)/9,2)),VI,1.2)+[-4,-3,-2,-1,0,1,2,3,4].map(k=>st(46+k*9,40-30/(1+k*k),CY)).join('')),
    pair:   sv(ln('M1 36 H40 M50 36 H91',AX,1)+[0,1,2,3,4,5].map(k=>st(6+k*6,36-22*Math.pow(0.6,k),CY,36)).join('')+tr(x=>36-22*(0.4/Math.sqrt(1-1.2*Math.cos((x-70)*Math.PI/10)+0.36))/1.0,GR,1.6,50,90)),
    period: sv(ln('M1 40 H91',AX,1)+tr(x=>bump(x,28),AM,1.8)+ln('M31 6 V42 M61 6 V42',RD,1)+ln('M31 8 H61',RD,1.2)),
    expo:   sv(ln('M1 40 H91',AX,1)+[0,1,2,3,4,5,6,7,8,9,10].map(k=>st(8+k*8,40-30*Math.pow(0.7,k),CY)).join('')),
    dirich: sv(ln('M1 26 H91',AX,1)+tr(x=>26-3.6*dir(x),AM,1.6)),
    lines:  sv(ln('M1 40 H91',AX,1)+[-6,-5,-4,-3,-2,-1,0,1,2,3,4,5,6].map(k=>imp(46+k*6.5,[30,12,20,12][((k%4)+4)%4],CY)).join('')),
    shift:  sv(ln('M1 22 H91 M46 4 V42',AX,1)+ln('M8 6 L84 38',VI,1.8)),
    conv:   sv(ln('M2 22 H24 M54 22 H70',AX,1.3)+box(24,12,30,20,AM)+[0,1,2,3].map(k=>st(4+k*5,22-8*Math.pow(0.6,k),CY,22)).join('')+[0,1,2,3].map(k=>st(74+k*5,22-6*Math.pow(0.8,k),GR,22)).join('')),
    energy: sv(ln('M1 40 H91',AX,1)+`<path d="M31 40 ${[...Array(31)].map((_,i)=>'L'+(31+i)+' '+bump(31+i,30).toFixed(1)).join(' ')} L61 40 Z" fill="${AM}" fill-opacity=".35"/>`
               +tr(x=>bump(x,30),AM,1.6)),
    diffeq: sv(ln('M1 40 H91',AX,1)+[0,1,2,3,4,5,6,7,8,9,10].map(k=>st(8+k*8,40-14*(4*Math.pow(0.5,k)-2*Math.pow(0.25,k)),AM)).join('')),
    ema:    sv(ln('M1 40 H91',AX,1)+[...Array(15)].map((_,k)=>st(6+k*6,40-(8+k*1.3+[5,-4,6,-3,2,-5,4,-2,5,-4,3,-3,6,-2,4][k]),CY)).join('')+tr(x=>40-(8+(x-6)*1.3/6),GR,1.8,6,90)),
    beep:   sv(ln('M1 22 H91',AX,1)+[...Array(21)].map((_,k)=>st(6+k*4,22-14*Math.cos(Math.PI*k/4),CY,22)).join('')),
    echo:   sv(ln('M1 40 H40 M50 40 H91',AX,1)+st(12,10,CY)+st(26,25,CY)+tr(x=>40-8-16*Math.abs(1+0.5*Math.cos((x-50)*Math.PI/10))/1.5,AM,1.6,50,90)),
    cascade:sv(ln('M2 22 H14 M34 22 H46 M66 22 H78',AX,1.3)+box(14,12,20,20,AM)+box(46,12,20,20,AM)+[0,1,2].map(k=>st(80+k*5,22-14*(k+1)*Math.pow(0.5,k)/1.5,GR,22)).join(''))
  };
})();
/* </m6-s7-helpers> */

const SC = [


/* ============================================================ opening ==== */
{ id:'m6-open', module:'M6', nav:'Abertura do Módulo 6', title:'Transformada de Fourier de Tempo Discreto', src:'pp. 64–79',
  dark:true, keywords:'modulo 6 transformada de fourier de tempo discreto TFTD DTFT periodica 2pi visao geral aperiodica sequencia', steps:0, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Transformada de Fourier de Tempo Discreto', src:'pp. 64–79'},
  {t:'title', level:1, text:'A Transformada de Fourier de Tempo Discreto'},
  {t:'lede', text:'A transformada de Fourier de tempo discreto descreve o conteúdo de frequência de uma sequência aperiódica. Seu espectro é uma função contínua da frequência, mas se repete a cada $2\\pi$. Este módulo desenvolve a transformada e usa essa periodicidade em cada propriedade.'},
  {t:'cols', ratio:'c-6-6', left:[
    {t:'raw', html:`<div style="margin-top:16px">
      <div style="font-family:var(--mono);font-size:12.5px;letter-spacing:.14em;color:var(--slate);margin-bottom:10px">O MÓDULO INTEIRO, EM DUAS LINHAS</div></div>`},
    {t:'eq', tex:'X(e^{j\\omega})=\\sum_{n=-\\infty}^{\\infty}x[n]\\,e^{-j\\omega n}', label:'Análise'},
    {t:'eq', tex:'x[n]=\\frac{1}{2\\pi}\\int_{2\\pi}X(e^{j\\omega})\\,e^{j\\omega n}\\,\\d\\omega', label:'Síntese'},
    {t:'note', kind:'ok', head:'Por que a segunda linha tem intervalo finito', html:'<span style="color:var(--graphite)">O espectro se repete a cada $2\\pi$, então não traz informação fora de um período. Integrar sobre um período recupera a sequência inteira; integrar sobre todas as frequências contaria a mesma informação repetidas vezes.</span>'}
  ], right:[
    /* Four spectra over three periods. The canvas is narrower than the
       column, so the traces read at back-row size on the navy page. */
    {t:'fig', svg:()=>{
      const a=P.Axes({w:520,h:330,xr:[-3*PI,3*PI],yr:[-0.55,4.6],grid:false,zeroAxes:false,arrows:false,
        pad:{l:14,r:14,t:14,b:14},xticksOverride:[],yticksOverride:[]});
      a.curve(w=>twoSide(w,0.6)*0.62+3.0,{color:'#7FC3CE',width:2.4,n:2400,anim:{delay:0,sweep:'#D9F3F7'}});
      a.curve(w=>dirich(wrap(w),2)*0.16+1.85,{color:'#AC99DC',width:2.2,n:2400,anim:{delay:.35,sweep:'#E6DEF7'}});
      a.curve(w=>geoMag(w,0.7)*0.30+0.75,{color:'#E5B255',width:2.2,n:2400,anim:{delay:.7,sweep:'#F7E6C2'}});
      a.curve(w=>lpf(w,PI/2)*0.55-0.15,{color:'#8FBF8A',width:2.4,n:4000,anim:{delay:1.05,sweep:'#E4F4E1'}});
      for(const m of [-3,-1,1,3]) a.vline(m*PI,{color:'#6D7F8C',dash:'2 6',opacity:.7});
      return a.svg(); },
      caption:'Quatro sequências diferentes, quatro espectros diferentes, uma propriedade em comum: cada figura se repete a cada $2\\pi$ ao longo do eixo de frequência.'}
  ]}
]},

/* <m6-s1> ============================================ 6.1 building the transform */

{ id:'m6-derive', module:'M6', nav:'Replicação periódica', title:'Replicação Periódica de uma Sequência', src:'p. 64',
  objective:'Construir a replicação periódica de uma sequência de suporte finito e enunciar a condição de que ela precisa.',
  keywords:'replicacao periodica suporte finito N > 2N1 aperiodica deducao serie de fourier discreta extensao', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Construção da transformada', src:'p. 64'},
  {t:'title', text:'Replicação Periódica de uma Sequência'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$x[n]$: um pulso','$\\tilde{x}[n]$ com $N=9$','$\\tilde{x}[n]$ com $N=4$: sobreposição']},
      svg:v=>{
      /* frame 0 is the pulse; frame 1 brings in the copies at N = 9; frame 2
         packs them at N = 4, where neighbouring copies overlap and add */
      const f=v?v.frame:0;
      const near=cl(f)*(1-cl(f-1)), far=cl(f-1);
      const a=AX({xr:[-13,13],yr:[-0.3,2.75],xlabel:'n',ylabel:'\\tilde{x}[n]',yticksOverride:[0,1,2],xtarget:9});
      const rep=(n,N)=>{ let s=0; for(let r=-8;r<=8;r++) if(Math.abs(n-r*N)<=2) s+=1; return s; };
      fade(a,1-far,()=>{ a.stem(D(n=>Math.abs(n)<=2?1:0,-2,2),{color:C.in});
        a.span(-2,2,1.3,'',{color:C.coral});
        a.note(2.6,1.3,'2N_1+1\\;\\text{amostras}',{color:C.coral,tex:true,fs:15}); });
      fade(a,near,()=>{ a.stem(D(n=>Math.abs(n)>2?rep(n,9):NaN,-13,13).filter(p=>isFinite(p[1])),{color:C.mid,showZero:true});
        a.span(0,9,1.75,'N=9',{color:C.coral,tex:true,fs:15}); });
      fade(a,far,()=>{ a.stem(D(n=>rep(n,4),-13,13),{color:C.err});
        a.span(0,4,2.35,'N=4',{color:C.err,tex:true,fs:15}); });
      return a.svg(); },
      caption:'O pulso vale $1$ em $|n|\\le N_1$ com $N_1=2$, e $0$ nos demais pontos. Com $N=9$ as cópias ficam separadas. Com $N=4$ elas se sobrepõem e se somam.'}
  ], right:[
    {t:'eq', tex:'\\tilde{x}[n]=\\sum_{r=-\\infty}^{\\infty}x[n-rN],\\qquad \\tilde{x}[n+N]=\\tilde{x}[n]', label:'Replicação periódica',
      note:'Aqui $x[n]=0$ para $|n|>N_1$. As cópias se repetem a cada $N$ amostras, então a série do Módulo 4 se aplica a $\\tilde{x}$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'warn', head:'Condição necessária', html:'As cópias não podem se sobrepor, então $N>2N_1$. Assim, $\\tilde{x}[n]=x[n]$ para $-N_1\\le n\\le N_1$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'ok', head:'O limite', html:'Faça $N$ crescer com $x$ fixo. As cópias se afastam, e $\\tilde{x}[n]\\to x[n]$ em todo $n$ quando $N\\to\\infty$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'Uma sequência é nula fora de $|n|\\le3$. Ela é repetida a cada $N$ amostras.<div class="nsep"></div>Qual período mantém as cópias separadas?',
        ask:{key:'m6-derive', choices:['$N=4$','$N=6$','$N=9$'], answer:2,
          why:'As cópias só ficam separadas para $N>2N_1=6$.'}}]}
  ]}
]},

{ id:'m6-dtfs-link', module:'M6', nav:'Coeficientes como amostras', title:'Coeficientes da SFTD como Amostras', src:'p. 64',
  objective:'Mostrar que N·a_k é uma única função de ω, amostrada em múltiplos de ω₀ = 2π/N.',
  keywords:'serie de fourier discreta SFTD equacao de analise expoente negativo envoltoria amostras a_k N a_k espacamento', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Construção da transformada', src:'p. 64'},
  {t:'title', text:'Coeficientes da SFTD como Amostras'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'N', label:'$N$', min:5, max:40, step:1, v:9, show:v=>'$'+v+'$'}]},
      svg:v=>{
      const N=v?v.N:9, w0=2*PI/N, st=[];
      const a=AXW(-2.2*PI,2.2*PI,PI,{yr:[-1.9,8.2],ylabel:'Na_k',yticksOverride:[0,2,4]});
      a.curve(w=>dirich(w,2),{color:C.mid,width:1.8,dash:'7 6',n:2400});
      for(let k=-Math.floor(2*PI/w0+1e-9);k<=Math.floor(2*PI/w0+1e-9);k++) st.push([k*w0, N*dtRect(k,N,2)]);
      a.stem(st,{color:C.in,r:N>20?2.6:3.6,showZero:true});
      markPeriod(a,6.3);
      return a.svg(); },
      caption:'As hastes são $Na_k$ para o pulso com $N_1=2$, repetido a cada $N$ amostras. Mova $N$: as hastes se adensam sobre uma única curva.'},
    {t:'legend', items:[['in','$Na_k$'],['mid','$X(e^{j\\omega})$',true]]}
  ], right:[
    {t:'eq', tex:'a_k=\\frac{1}{N}\\sum_{n=\\langle N\\rangle}\\tilde{x}[n]\\,e^{-jk\\omega_0n}=\\frac{1}{N}\\sum_{n=-\\infty}^{\\infty}x[n]\\,e^{-jk\\omega_0n}',
      note:'Some sobre o período que contém $|n|\\le N_1$. Nele $\\tilde{x}=x$, e $x=0$ fora dele, então a soma se estende a todo $n$.'},
    {t:'reveal', at:1, items:[
      {t:'eq', key:true, tex:'X(e^{j\\omega})=\\sum_{n=-\\infty}^{\\infty}x[n]\\,e^{-j\\omega n}\\quad\\Longrightarrow\\quad N\\,a_k=X(e^{jk\\omega_0})', label:'Os coeficientes são amostras',
        note:'{{sym:Xejw|$X(e^{j\\omega})$}} é definida para todo $\\omega$ real e não depende de $N$. Um $N$ maior só torna menor o espaçamento $\\omega_0=2\\pi/N$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'O pulso tem $N_1=2$ e período $N=10$.<div class="nsep"></div>Quanto vale $10\\,a_0$?',
        ask:{key:'m6-dtfs-link', choices:['$5$','$0.5$','$10$'], answer:0,
          why:'$10\\,a_0=X(e^{j0})=2N_1+1=5$, o mesmo para qualquer período.'}}]}
  ]}
]},

{ id:'m6-limit', module:'M6', nav:'A soma vira integral', title:'O Limite da SFTD para a TFTD', src:'pp. 64–65',
  objective:'Levar a soma de síntese ao limite e obter explicitamente o fator 1/2π e o intervalo de um período.',
  keywords:'limite N infinito soma de riemann integral 2pi omega0 tende a zero sintese deducao um periodo', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Construção da transformada', src:'pp. 64–65'},
  {t:'title', text:'O Limite da SFTD para a TFTD'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'N', label:'$N$', min:5, max:40, step:1, v:9, show:v=>'$'+v+'$'}]},
      svg:v=>{
      /* N strips of width w0 = 2pi/N, centred on k*w0, cover one period */
      const N=v?v.N:9, w0=2*PI/N, k0=-Math.floor((N-1)/2);
      const a=AXW(-2.2*PI,2.2*PI,PI,{yr:[-1.9,8.2],ylabel:'X(e^{j\\omega})',yticksOverride:[0,2,4]});
      for(let k=k0;k<k0+N;k++){ const wv=k*w0;
        a.rect(wv-w0/2,0,wv+w0/2,dirich(wv,2),{fill:C.in+'2E',stroke:C.in,width:N>20?0.6:1}); }
      a.curve(w=>dirich(w,2),{color:C.mid,width:2.4,n:2400});
      markPeriod(a,6.3);
      return a.svg(); },
      caption:'Cada faixa tem altura $X(e^{jk\\omega_0})$ e largura $\\omega_0$; juntas, elas são a soma em $n=0$. $N$ faixas cobrem um período. Mova $N$: elas preenchem a área sob a curva.'},
    {t:'legend', items:[['in','$X(e^{jk\\omega_0})\\,\\omega_0$'],['mid','$X(e^{j\\omega})$']]}
  ], right:[
    {t:'eq', tex:'\\begin{aligned}\\tilde{x}[n]&=\\sum_{k=\\langle N\\rangle}\\frac{1}{N}\\,X(e^{jk\\omega_0})\\,e^{jk\\omega_0n}\\\\&=\\frac{1}{2\\pi}\\sum_{k=\\langle N\\rangle}X(e^{jk\\omega_0})\\,e^{jk\\omega_0n}\\,\\omega_0\\end{aligned}',
      label:'Substitua $a_k=\\tfrac{1}{N}X(e^{jk\\omega_0})$ e depois $\\tfrac{1}{N}=\\tfrac{\\omega_0}{2\\pi}$',
      note:'Esta é a soma de síntese do Módulo 4, exata para todo $N$. Suas $N$ faixas de largura $\\omega_0$ cobrem $N\\omega_0=2\\pi$.'},
    {t:'reveal', at:1, items:[
      {t:'eq', key:true, tex:'x[n]=\\frac{1}{2\\pi}\\int_{2\\pi}X(e^{j\\omega})\\,e^{j\\omega n}\\,\\d\\omega', label:'Faça $N\\to\\infty$: a equação de síntese',
        note:'$\\tilde{x}\\to x$, e a largura $\\omega_0$ se torna $\\d\\omega$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'Um estudante integra a equação de síntese de $-2\\pi$ a $2\\pi$.<div class="nsep"></div>A que o resultado é igual?',
        ask:{key:'m6-limit', choices:['$x[n]$','$2x[n]$','$x[n]/2$'], answer:1,
          why:'O intervalo contém dois períodos, então cada um é contado duas vezes.'}}]}
  ]}
]},

{ id:'m6-pair', module:'M6', nav:'Análise e síntese', title:'Análise e Síntese da TFTD', src:'p. 65',
  objective:'Nomear corretamente as duas equações e dizer o que as distingue do par de tempo contínuo.',
  keywords:'TFTD DTFT par equacao de analise sintese nomes transformada inversa sentido um periodo 1/2pi', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Construção da transformada', src:'p. 65'},
  {t:'title', text:'Análise e Síntese da TFTD'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>P.blocks({w:560,h:380,items:[
      {t:'box',x:24,y:70,w:176,h:74,label:'x[n]',tex:true,fs:22,color:C.in},
      {t:'box',x:360,y:70,w:176,h:74,label:'X(e^{j\\omega})',tex:true,fs:22,color:C.mid},
      {t:'arrow',x1:200,y1:92,x2:360,y2:92,label:'\\text{análise}',tex:true,color:C.coral},
      {t:'line',d:'M360,124 L210,124',color:C.slate},
      {t:'line',d:'M200,124 l10,-5 v10 Z',color:C.slate},
      {t:'text',x:280,y:160,label:'\\text{síntese}',tex:true,fs:17,color:C.slate},
      {t:'text',x:280,y:250,label:'\\text{soma sobre todo }n\\;\\Rightarrow\\;\\text{uma função de }\\omega',tex:true,fs:17,color:C.coral},
      {t:'text',x:280,y:310,label:'\\text{integral sobre }2\\pi\\;\\Rightarrow\\;\\text{uma sequência em }n',tex:true,fs:17,color:C.slate}
    ]}), caption:'O par é escrito $x[n]\\leftrightarrow X(e^{j\\omega})$. Cada equação elimina a variável sobre a qual soma ou integra.'}
  ], right:[
    {t:'eq', tex:'X(e^{j\\omega})=\\sum_{n=-\\infty}^{\\infty}x[n]\\,e^{-j\\omega n}', label:'Análise · a TFTD',
      note:'Entra uma sequência; sai um espectro.'},
    {t:'eq', tex:'x[n]=\\frac{1}{2\\pi}\\int_{2\\pi}X(e^{j\\omega})\\,e^{j\\omega n}\\,\\d\\omega', label:'Síntese · a TFTD inversa',
      note:'Entra um espectro; sai uma sequência.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'warn', head:'Não é o par de tempo contínuo', html:'A integral cobre só um período. $X(e^{j\\omega})$ é uma função de $e^{j\\omega}$, então se repete a cada $2\\pi$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'Um estudante escreve $x[n]=\\int_{-\\infty}^{\\infty}X(e^{j\\omega})\\,e^{j\\omega n}\\,\\d\\omega$.<div class="nsep"></div>Quantos erros a linha contém?',
        ask:{key:'m6-pair', choices:['nenhum','um','dois'], answer:2,
          why:'Falta o fator $1/2\\pi$, e o intervalo deve ser um período de comprimento $2\\pi$.'}}]}
  ]}
]},

{ id:'m6-pair-b', module:'M6', nav:'Condições de existência', title:'Existência da TFTD', src:'p. 65',
  objective:'Enunciar quando a soma de análise converge e por que o suporte finito não é necessário.',
  keywords:'convergencia absolutamente somavel energia finita media quadratica existencia condicao suficiente suporte finito', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Construção da transformada', src:'p. 65'},
  {t:'title', text:'Existência da TFTD'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$(0.8)^{n}u[n]$: absolutamente somável','$\\sin(\\pi n/2)/(\\pi n)$: só energia finita']},
      svg:v=>{
      /* one sequence for each case, cross-faded */
      const f=cl(v?v.frame:0);
      if(f<0.5){
        const a=AX({xr:[-4,16],yr:[-0.25,1.2],xlabel:'n',ylabel:'x[n]',yticksOverride:[0,0.5,1],xtarget:6});
        fade(a,1-2*f,()=>a.stem(D(n=>n<0?0:Math.pow(0.8,n),-4,16),{color:C.in}));
        return a.svg();
      }
      /* the samples are zero at every even n, so the tick numbers sit there,
         clear of the negative stems at odd n */
      const a=AX({xr:[-16,16],yr:[-0.25,0.62],xlabel:'n',ylabel:'x[n]',yticksOverride:[0,0.25,0.5],xticksOverride:[-12,-8,-4,4,8,12]});
      fade(a,2*f-1,()=>a.stem(D(n=>lpfInv(n,PI/2),-16,16),{color:C.in}));
      return a.svg(); },
      caption:'Para $(0.8)^{n}u[n]$, os módulos somam $5$. As amostras $\\sin(\\pi n/2)/(\\pi n)$ decaem como $1/|n|$: seus quadrados somam $0.5$, e seus módulos não têm soma finita.'}
  ], right:[
    {t:'eq', side:true, tex:'\\sum_{n=-\\infty}^{\\infty}|x[n]|<\\infty', label:'Condição suficiente',
      note:'Então a soma converge em todo $\\omega$, e $X(e^{j\\omega})$ é contínua.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'warn', head:'Energia finita é mais fraca', html:'Se apenas $\\sum|x[n]|^{2}<\\infty$, a soma converge em média quadrática: a energia do erro tende a zero. A transformada pode então ter saltos.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'ok', head:'O suporte finito não é necessário', html:'O suporte finito só servia para manter as cópias separadas na construção. O par vale sempre que a soma de análise converge.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x[n]=(0.5)^{n}u[n]$.<div class="nsep"></div>Quanto vale $\\sum_{n}|x[n]|$?',
        ask:{key:'m6-pair-b', choices:['$2$','$1$','$\\infty$'], answer:0,
          why:'Uma série geométrica de razão $0.5$ soma $1/(1-0.5)=2$, então a transformada existe.'}}]}
  ]}
]},

{ id:'m6-periodic', module:'M6', nav:'Periodicidade da TFTD', title:'Periodicidade da TFTD', src:'p. 65',
  objective:'Demonstrar a periodicidade de período 2π e contrastá-la com o caso de tempo contínuo.',
  keywords:'periodicidade 2pi demonstracao e^{-j2pi n}=1 inteiro contraste tempo continuo nao periodica', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Construção da transformada', src:'p. 65'},
  {t:'title', text:'Periodicidade da TFTD'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'w', label:'$\\omega/\\pi$', min:-1, max:1, step:0.05, v:0.3, show:v=>'$'+(Math.round(v*100)/100)+'$'}]},
      svg:v=>{
      /* one value of the spectrum, read at omega and at omega +- 2pi */
      const w=(v?v.w:0.3)*PI, X=dirich(w,2);
      const a=AXW(-3*PI,3*PI,PI,{yr:[-1.9,8.2],ylabel:'X(e^{j\\omega})',yticksOverride:[0,2,4]});
      a.curve(w=>dirich(w,2),{color:C.in,n:4000});
      a.hline(X,{color:C.mid,opacity:.6});
      for(const m of [-1,0,1]) a.point(w+2*PI*m,X,{color:C.mid});
      markPeriod(a,6.3);
      return a.svg(); },
      caption:'O espectro do pulso com $N_1=2$, em três períodos. Mova $\\omega$: os três pontos marcados, em $\\omega$ e $\\omega\\pm2\\pi$, sempre têm o mesmo valor.'},
    {t:'legend', items:[['in','$X(e^{j\\omega})$'],['mid','$X$ em $\\omega$ e $\\omega\\pm2\\pi$']]}
  ], right:[
    {t:'eq', key:true, result:true, tex:'\\begin{aligned}X(e^{j(\\omega+2\\pi)})&=\\sum_{n=-\\infty}^{\\infty}x[n]\\,e^{-j(\\omega+2\\pi)n}\\\\&=\\sum_{n=-\\infty}^{\\infty}x[n]\\,e^{-j\\omega n}\\,\\underbrace{e^{-j2\\pi n}}_{=\\,1}=X(e^{j\\omega})\\end{aligned}',
      label:'Resultado-chave · periodicidade $2\\pi$',
      note:'O índice de tempo $n$ é inteiro, então $e^{-j2\\pi n}=1$ em todo termo.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'warn', head:'Não em tempo contínuo', html:'Lá, $e^{-j2\\pi t}$ só vale $1$ em $t$ inteiro, então $X(j\\omega)$ não precisa se repetir.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'ok', head:'Um período contém tudo', html:'Qualquer intervalo de comprimento $2\\pi$ contém todo o $X$. Este módulo desenha mais de um período para que a repetição fique à vista.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$X(e^{j\\omega})=3$ em $\\omega=\\pi/4$.<div class="nsep"></div>Quanto vale $X(e^{j\\omega})$ em $\\omega=-7\\pi/4$?',
        ask:{key:'m6-periodic', choices:['$3$','$-3$','$0$'], answer:0,
          why:'$-7\\pi/4=\\pi/4-2\\pi$, e a transformada se repete a cada $2\\pi$.'}}]}
  ]}
]},

{ id:'m6-periodic-b', module:'M6', nav:'Frequência em tempo discreto', title:'Frequência em Tempo Discreto', src:'p. 65',
  objective:'Explicar por que uma sequência não distingue ω de ω + 2π, e onde ficam as altas frequências.',
  keywords:'frequencia tempo discreto e^{j omega n} omega mais 2pi mesmas amostras alta frequencia perto de pi (-1)^n', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Construção da transformada', src:'p. 65'},
  {t:'title', text:'Frequência em Tempo Discreto'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$1+\\cos(0.4t)$ pelas amostras','$1+\\cos((0.4+2\\pi)t)$ pelas mesmas amostras']},
      svg:v=>{
      /* the offset keeps every trace above the zero line, so the tick row
         under it is never crossed */
      const f=cl(v?v.frame:0);
      const a=AX({xr:[-8,8],yr:[-0.3,3.3],xlabel:'n',ylabel:'x[n]',yticksOverride:[0,1,2],xtarget:9});
      a.curve(t=>1+Math.cos(0.4*t),{color:C.in,width:1.6,dash:'9 6',n:1200});
      fade(a,f,()=>a.curve(t=>1+Math.cos((0.4+2*PI)*t),{color:C.err,width:1.4,dash:'5 4',n:3000}));
      a.stem(D(n=>1+Math.cos(0.4*n),-8,8),{color:C.in,showZero:true});
      return a.svg(); },
      caption:'As hastes são $x[n]=1+\\cos(0.4n)$. As curvas de frequência $0.4$ e $0.4+2\\pi$ passam por todas as hastes, então a sequência não consegue distingui-las.'},
    {t:'legend', items:[['in','$1+\\cos(0.4t)$',true],['err','$1+\\cos((0.4+2\\pi)t)$',true]]}
  ], right:[
    {t:'eq', tex:'e^{j(\\omega+2\\pi)n}=e^{j\\omega n}\\,\\underbrace{e^{j2\\pi n}}_{=\\,1}=e^{j\\omega n}', label:'Mesmas amostras',
      note:'Uma sequência só é vista em $n$ inteiro. Então $\\omega$ e $\\omega+2\\pi$ dão a mesma sequência.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'warn', head:'Alta e baixa frequência', html:'As baixas frequências ficam perto de $\\omega=0$ e de suas cópias em múltiplos de $2\\pi$. As altas frequências ficam perto de $\\omega=\\pm\\pi$; a sequência mais rápida é $e^{j\\pi n}=(-1)^{n}$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'Três sequências: $\\cos(0.2\\pi n)$, $\\cos(1.9\\pi n)$ e $\\cos(0.9\\pi n)$.<div class="nsep"></div>Qual delas muda mais rápido de uma amostra para a seguinte?',
        ask:{key:'m6-periodic-b', choices:['$\\cos(0.2\\pi n)$','$\\cos(1.9\\pi n)$','$\\cos(0.9\\pi n)$'], answer:2,
          why:'$1.9\\pi$ equivale a $-0.1\\pi$ após um deslocamento de $2\\pi$; só $0.9\\pi$ fica perto de $\\pm\\pi$.'}}]}
  ]}
]},

{ id:'m6-circle', module:'M6', nav:'Frequência no círculo unitário', title:'Frequência no Círculo Unitário', src:'p. 65',
  objective:'Ver uma frequência de tempo discreto como o giro de um ponto no círculo unitário, e ler por que ω, ω + 2π e 2π − ω parecem iguais.',
  keywords:'circulo unitario e^{j omega n} rotacao giro angulo por amostra cos(omega n) parte real omega mais 2pi aliasing 2pi menos omega (-1)^n mais rapida pi animacao', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Construção da transformada', src:'p. 65'},
  {t:'title', text:'Frequência no Círculo Unitário'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    s1Circle,
    {t:'legend', items:[['in','$e^{j\\omega n}$, $\\cos(\\omega n)$'],['err','$e^{j(\\omega+2\\pi)n}$']]}
  ], right:[
    {t:'eq', tex:'e^{j\\omega(n+1)}=e^{j\\omega n}\\,e^{j\\omega}', label:'Um passo, um giro',
      note:'Cada passo multiplica por $e^{j\\omega}$, então o ponto gira $\\omega$. O anel vermelho gira $\\omega+2\\pi$, uma volta completa a mais, e cai no mesmo ponto.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'warn', head:'Mais rápida em $\\omega=\\pi$', html:'Faça $\\omega/\\pi=1$. O ponto salta entre $1$ e $-1$, então as hastes são $(-1)^{n}$. Nenhuma sequência muda mais rápido.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'ok', head:'$\\omega$ e $2\\pi-\\omega$', html:'Faça $\\omega/\\pi=0.25$, depois $1.75$. O ponto gira no outro sentido, mas sua parte real é a mesma, então as hastes não mudam.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'Um ponto gira $3\\pi/2$ a cada passo.<div class="nsep"></div>Que giro menor dá as mesmas hastes $\\cos(\\omega n)$?',
        ask:{key:'m6-circle', choices:['$\\pi/2$','$3\\pi/4$','$\\pi$'], answer:0,
          why:'$2\\pi-3\\pi/2=\\pi/2$: o ponto gira $\\pi/2$ no outro sentido, e sua parte real é a mesma.'}}]}
  ]}
]},

{ id:'m6-dft', module:'M6', nav:'Amostras da transformada', title:'A Transformada Discreta de Fourier',
  objective:'Definir a DFT como N amostras igualmente espaçadas da TFTD de uma sequência curta, e relacioná-la aos coeficientes da série de sua extensão periódica.',
  keywords:'DFT transformada discreta de fourier fft amostras da TFTD DTFT omega_k 2 pi k / N N pontos X[k] = N a_k extensao periodica sequencia curta quatro uns', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Construção da transformada'},
  {t:'title', text:'A Transformada Discreta de Fourier'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'N', label:'$N$', min:4, max:32, step:1, v:8, show:v=>'$'+v+'$'}]},
      svg:v=>{
      const N=v?v.N:8, x=[1,1,1,1], mag=w=>s1Mag(x,w);
      const a=AXW(-1.25*PI,2.25*PI,PI/2,{yr:[0,6.4],ylabel:'|X(e^{j\\omega})|',yticksOverride:[0,2,4]});
      a.curve(mag,{color:C.mid,width:1.8,dash:'7 6',n:2400});
      s1DftStems(a,N,mag,-1.25*PI,2.25*PI,N>16?2.8:3.8);
      markPeriod(a,4.7,{lo:0,hi:2*PI});
      return a.svg(); },
      caption:'Quatro uns, $x[n]=1$ para $0\\le n\\le3$. As hastes são $|X[k]|$ em $\\omega_k=2\\pi k/N$: fortes para $k=0,\\dots,N-1$, esmaecidas onde se repetem. Mova $N$: as hastes continuam sobre a curva.'},
    {t:'legend', items:[['in','$|X[k]|$'],['mid','$|X(e^{j\\omega})|$',true]]}
  ], right:[
    {t:'eq', key:true, tex:'X[k]=X(e^{j2\\pi k/N})=\\sum_{n=0}^{N-1}x[n]\\,e^{-j2\\pi kn/N}', label:'A DFT · $N$ amostras da TFTD',
      note:'Isso vale quando $x[n]$ é nula fora de $0\\le n\\le N-1$. A função fft calcula esses $N$ números, $k=0,\\dots,N-1$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Os mesmos números da série', html:'Repita $x[n]$ a cada $N$ amostras. Seus coeficientes da série são $a_k=X[k]/N$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'warn', head:'Amostras de menos', html:'Faça $N=4$. As hastes dão $4,0,0,0$: caem sobre os zeros da curva e escondem sua forma.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'Cinco uns, $x[n]=1$ para $0\\le n\\le4$, e $N=5$.<div class="nsep"></div>Quantos dos cinco valores $X[k]$ são nulos?',
        ask:{key:'m6-dft', choices:['$0$','$1$','$4$'], answer:2,
          why:'Para $k=1,\\dots,4$, os pontos $2\\pi k/5$ são zeros da curva; só $X[0]=5$ não é nulo.'}}]}
  ]}
]},

{ id:'m6-dft-b', module:'M6', nav:'Preenchimento com zeros · pontos, não detalhe', title:'Preenchimento com Zeros e Resolução',
  objective:'Ver que o preenchimento com zeros só amostra a mesma TFTD com mais densidade, enquanto um registro mais longo estreita seus picos e separa duas frequências próximas.',
  keywords:'preenchimento com zeros zero padding DFT resolucao comprimento do registro L comprimento preenchido N dois cossenos proximos largura do pico 4 pi / L mais pontos nao mais detalhe', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Construção da transformada'},
  {t:'title', text:'Preenchimento com Zeros e Resolução'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'L', label:'$L$', min:8, max:48, step:1, v:12, show:v=>'$'+v+'$'},
        {k:'Z', label:'$N-L$', min:0, max:64, step:4, v:36, show:v=>'$'+v+'$'}]},
      svg:v=>{
      const L=v?v.L:12, Z=v?v.Z:36, N=L+Z, x=s1Rec(L), mag=w=>s1Mag(x,w)/L;
      return s1Stack(405, 0.58, h=>{
        const a=AXW(-1.25*PI,2.25*PI,PI/2,{h,pad:{l:52,r:24,t:16,b:28},xnameDrop:42,yr:[0,1.3],ylabel:'|X(e^{j\\omega})|/L',yticksOverride:[0,0.5,1]});
        a.curve(mag,{color:C.mid,width:1.8,dash:'7 6',n:2400});
        s1DftStems(a,N,mag,-1.25*PI,2.25*PI,N>40?2.3:3.2);
        markPeriod(a,1.0,{lo:0,hi:2*PI});
        return a.svg(); }, h=>{
        const a=AX({h,pad:{l:52,r:24,t:14,b:26},xr:[-2,114],yr:[-2.3,2.9],xlabel:'n',ylabel:'x[n]',
          yticksOverride:[-2,0,2],xticksOverride:[20,40,60,80,100]});
        a.stem(D(n=>n<L?x[n]:0,0,N-1),{color:C.in,r:2.6});
        if(Z>=16) a.span(L,N-1,2.45,'\\text{zeros}',{color:C.coral,tex:true,fs:15});
        return a.svg(); }); },
      caption:'O registro $\\cos(0.3\\pi n)+\\cos(0.4\\pi n)$ tem $L$ amostras, seguidas de zeros até $N$. Mais zeros dão mais hastes sobre a mesma curva; um registro mais longo muda a curva.'},
    {t:'legend', items:[['in','$|X[k]|/L$'],['mid','$|X(e^{j\\omega})|/L$',true]]}
  ], right:[
    {t:'note', kind:'warn', head:'Preenchimento com zeros', html:'Zeros acrescentados ao registro aumentam $N$. As hastes se aproximam, mas continuam sobre a mesma curva.'},
    {t:'reveal', at:1, items:[
      {t:'eq', side:true, tex:'\\Delta\\omega=\\frac{4\\pi}{L}', label:'Largura de um pico',
        note:'Um cosseno dá um pico com essa largura entre seus primeiros zeros. Só mais sinal o torna mais estreito.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'ok', head:'Dois picos', html:'Os cossenos estão separados por $0.1\\pi$. Com $L=12$, cada pico tem largura $\\pi/3$ e os dois se fundem. Com $L=40$, cada um tem largura $0.1\\pi$ e eles ficam separados.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'Os mesmos dois cossenos. Registro A: $L=10$, preenchido até $N=128$. Registro B: $L=30$, sem preenchimento.<div class="nsep"></div>Em qual curva $|X(e^{j\\omega})|$ há dois picos separados?',
        ask:{key:'m6-dft-b', choices:['só A','só B','ambos'], answer:1,
          why:'O preenchimento só acrescenta hastes à mesma curva. O registro mais longo estreita os picos, e eles se separam.'}}]}
  ]}
]},

realGallery({ id:'m6-real-transform', nav:'Registros únicos ao nosso redor',
  title:'Sequências Únicas ao Nosso Redor', eyebrow:'Módulo 6 · Construção da transformada', src:'pp. 64–65',
  objective:'Ver registros do dia a dia que acontecem uma vez: eles param ou se extinguem, e nunca se repetem.',
  keywords:'exemplos crachas de conferencia downloads corrente de raio cha esfriando evento unico aperiodico absolutamente somavel',
  figs:[
    [()=>{ const a=P.Axes(EXO({xr:[-2,9],yr:[0,520],xlabel:'n\\;(\\text{dia})',ylabel:'b[n]',xstep:2,yticksOverride:[0,200,400]}));
      a.stem(D(n=>(n>=0&&n<=4)?400:0,-2,9),{color:C.in,r:3});
      return a.svg(); }, 'Crachás lidos a cada dia numa conferência de cinco dias: $b[n]=400$ para $0\\le n\\le4$.'],
    [()=>{ const a=P.Axes(EXO({xr:[-10,200],yr:[0,26],xlabel:'t\\;(\\mu\\text{s})',ylabel:'i(t)\\;(\\text{kA})',xstep:50}));
      a.curve(t=>t<0?0:30*(Math.exp(-t/50)-Math.exp(-t/5)),{color:C.in,n:2400});
      return a.svg(); }, 'A corrente de uma descarga de raio: $i(t)=30\\,(e^{-t/50}-e^{-t/5})\\,u(t)$ kA, $t$ em $\\mu$s.'],
    [()=>{ const a=P.Axes(EXO({xr:[-1,12],yr:[0,5600],xlabel:'n\\;(\\text{dia})',ylabel:'d[n]',xstep:2,yticksOverride:[0,2500,5000]}));
      a.stem(D(n=>n<0?0:5000*Math.pow(0.6,n),0,11),{color:C.in,r:3});
      return a.svg(); }, 'Downloads a cada dia após a atualização de um aplicativo: $d[n]=5000\\,(0.6)^{n}u[n]$.'],
    [()=>{ const a=P.Axes(EXO({xr:[-5,60],yr:[0,70],xlabel:'t\\;(\\text{min})',ylabel:'\\Delta\\theta(t)\\;(^{\\circ}\\text{C})',xstep:15}));
      a.curve(t=>t<0?0:60*Math.exp(-t/15),{color:C.in,n:2400});
      return a.svg(); }, 'Uma xícara de chá esfriando, com sua temperatura acima da do ambiente: $\\Delta\\theta(t)=60\\,e^{-t/15}u(t)$ °C, $t$ em min.']
  ],
  notes:[
    {t:'note', kind:'def', head:'Acontece uma vez', html:'Nenhum desses registros se repete. Cada um para ou se extingue, então as duas sequências são absolutamente somáveis: $\\sum b[n]=2000$ e $\\sum d[n]=12500$.'},
    {t:'note', kind:'warn', head:'Por que isso importa', html:'Um registro que acontece uma vez é o limite de um registro periódico cujo período $N$ cresce. Seu espectro é contínuo em $\\omega$ e, para uma sequência, se repete a cada $2\\pi$.'}
  ]}),

labScene({ id:'m6-lab-i1', lab:'I1', nav:'Da série à transformada', title:'Do Espectro de Raias à TFTD', src:'pp. 64–65',
  objective:'Fazer crescer o período de uma sequência replicada e ver N·a_k se fechar sobre a transformada em mais de um período.',
  keywords:'laboratorio periodo N cresce coeficientes amostras envoltoria TFTD DTFT limite soma de riemann sintese periodica 2pi' }),

codeScene({ id:'m6-code-transform', nav:'Construção da transformada', title:'A TFTD em Código', src:'pp. 64–65', eyebrow:'Construção da transformada em código',
  objective:'Construir a TFTD como o limite de uma série em MATLAB e em Python, e prever cada resultado antes de executar.',
  keywords:'codigo matlab python TFTD dtft limite coeficientes amostras soma de analise sintese riemann periodicidade executar' }),

/* </m6-s1> */

/* <m6-s2> ============================================ 6.2 the standard pairs */


/* ============================================================ shifted sample */
{ id:'m6-ex-shift', module:'M6', nav:'Exemplo resolvido · amostra deslocada', title:'Transformada de um Impulso Deslocado', src:'p. 65',
  objective:'Transformar uma amostra unitária deslocada e ler a fase linear na figura.',
  keywords:'exemplo resolvido amostra unitaria delta deslocada transformada fase linear dente de serra dobra valor principal magnitude um', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Exemplo resolvido', src:'p. 65'},
  {t:'title', text:'Transformada de um Impulso Deslocado'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$-3\\omega$: o ângulo como uma reta','$\\angle X(e^{j\\omega})$: dobrado em $(-\\pi,\\pi]$']},
      svg:v=>{
      /* n0 = 3: the straight phase line -3w is folded, piece by piece, into
         its principal value in (-pi, pi] */
      const f=cl(v?v.frame:0);
      const a=AXW(-3*PI,3*PI,PI,{yr:[-4.4,6.6],ylabel:'\\angle X(e^{j\\omega})\\;(\\text{rad})',xtickfmt:wPi,
        yticksOverride:[-PI,PI],ytickfmt:v=>v.toFixed(2)});
      a.curve(w=>-3*w,{color:C.in,width:1.6,dash:'9 6',n:600});
      a.curve(w=>{ const u=-3*w, r=wrap(u);
        return f>0 && Math.abs(Math.abs(r)-PI)<0.05 ? NaN : (1-f)*u+f*r; },{color:C.mid,n:6000});
      markPeriod(a,4.2);
      return a.svg(); },
      caption:'A fase de $e^{-j3\\omega}$, a transformada de $\\delta[n-3]$, em três períodos. O quadro 2 dobra a reta $-3\\omega$ em $(-\\pi,\\pi]$, o que dá o dente de serra.'},
    {t:'legend', items:[['in','$-3\\omega$',true],['mid','$\\angle X(e^{j\\omega})$']]}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$x[n]=\\delta[n-n_0]$, uma amostra unitária no índice inteiro $n_0$.<div class="nsep"></div>Quanto vale $|X(e^{j\\omega})|$?',
      ask:{key:'m6-ex-shift', choices:['$1$','$n_0$','$|n_0\\omega|$'], answer:0}},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Método', html:'<ol class="steps"><li>Coloque a sequência na soma de análise.</li><li>Mantenha o único termo em que $\\delta[n-n_0]$ não é nulo.</li></ol>'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', key:true, tex:'X(e^{j\\omega})=\\sum_{n=-\\infty}^{\\infty}\\delta[n-n_0]\\,e^{-j\\omega n}=e^{-j\\omega n_0}', label:'Solução',
        note:'Todo termo com $n\\neq n_0$ é nulo. Então $|X(e^{j\\omega})|=1$ e $\\angle X(e^{j\\omega})=-n_0\\omega$. Em $n_0=0$, a transformada é $1$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'warn', head:'Valor principal', html:'Um gráfico de fase mostra o ângulo em $(-\\pi,\\pi]$. A reta $-n_0\\omega$ cai $2\\pi$ a cada $2\\pi/|n_0|$ em $\\omega$, e cada queda é dobrada de volta, então o gráfico é um dente de serra de período $2\\pi/|n_0|$.'}]}
  ]}
]},

/* ============================================================ a^n u[n] */
{ id:'m6-ex-anun', module:'M6', nav:'Exemplo resolvido · exponencial unilateral', title:'Transformada de $a^{n}u[n]$', src:'p. 66',
  objective:'Transformar a^n u[n] e enunciar a condição de que a soma geométrica precisa.',
  keywords:'exemplo resolvido a^n u[n] serie geometrica convergencia |a|<1 exponencial unilateral transformada', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Exemplo resolvido', src:'p. 66'},
  {t:'title', text:'Transformada de $a^{n}u[n]$'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'a', label:'$a$', min:-0.9, max:0.9, step:0.05, v:0.5, show:v=>'$'+(+v.toFixed(2))+'$'}]},
      svg:v=>{
      const av=v?v.a:0.5;
      const a=AX({xr:[-4,16],yr:[-1.1,1.3],xlabel:'n',ylabel:'x[n]',yticksOverride:[-1,-0.5,0.5,1]});
      a.stem(D(n=>n>=0?Math.pow(av,n):0,-4,16),{color:C.in,showZero:true});
      return a.svg(); },
      caption:'A sequência $a^{n}u[n]$. Ela vale $1$ em $n=0$ e decai quando $|a|<1$. Um $a$ negativo faz o sinal algébrico alternar.'}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$x[n]=a^{n}u[n]$, com $a$ uma constante real.<div class="nsep"></div>Para quais $a$ existe $X(e^{j\\omega})$?',
      ask:{key:'m6-ex-anun', choices:['$|a|<1$','$a>0$','todo $a$'], answer:0}},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Método', html:'<ol class="steps"><li>O degrau faz $x[n]=0$ para $n<0$, então a soma começa em $n=0$.</li><li>Escreva cada termo como potência de uma única razão $r$ e some a série.</li></ol>'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', tex:'X(e^{j\\omega})=\\sum_{n=0}^{\\infty}a^{n}e^{-j\\omega n}=\\sum_{n=0}^{\\infty}\\bigl(\\underbrace{ae^{-j\\omega}}_{r}\\bigr)^{n}', label:'A soma',
        note:'$|r|=|a|$, e uma série geométrica infinita só converge para $|r|<1$.'}]},
    {t:'reveal', at:3, items:[
      {t:'eq', key:true, tex:'a^{n}u[n]\\;\\longleftrightarrow\\;\\frac{1}{1-ae^{-j\\omega}},\\qquad |a|<1', label:'Solução',
        note:'A soma de $r^{n}$ a partir de $n=0$ é $1/(1-r)$.'}]}
  ]}
]},

{ id:'m6-ex-anun-b', module:'M6', nav:'Exponencial unilateral · a magnitude', title:'Magnitude da Transformada de $a^{n}u[n]$', src:'pp. 66–67',
  objective:'Deduzir a magnitude de 1/(1−a e^{−jω}) e seus valores máximo e mínimo em forma fechada.',
  keywords:'magnitude extremos 1/(1-a) 1/(1+a) forma fechada cos omega denominador a negativo', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Exemplo resolvido', src:'pp. 66–67'},
  {t:'title', text:'Magnitude da Transformada de $a^{n}u[n]$'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'a', label:'$a$', min:-0.9, max:0.9, step:0.05, v:0.5, show:v=>'$'+(+v.toFixed(2))+'$'}]},
      listen:{items:[
          {label:'Tocar o ruído $x[n]$', sound:()=>({f:s2play(s2noise(12000,62)), dur:1.5})},
          {label:'Tocar $y[n]$', sound:v=>({f:s2play(s2first(s2noise(12000,62),v.a)), dur:1.5})}]},
      svg:v=>{
      const av=v?v.a:0.5, m=Math.abs(av), hi=1/(1-m), lo=1/(1+m);
      const a=AXW(-3*PI,3*PI,PI,{h:306,yr:[-0.14*hi,1.42*hi],ylabel:'|X(e^{j\\omega})|',pad:{l:76,r:24,t:20,b:34},
        yticksOverride:m<0.01?[1]:[lo,hi],ytickfmt:v=>''+(+v.toFixed(4))});
      if(m>=0.01){ a.hline(hi,{color:C.coral,opacity:.6}); a.hline(lo,{color:C.coral,opacity:.6}); }
      a.curve(w=>geoMag(w,av),{color:C.in,n:3000});
      markPeriod(a,1.22*hi);
      return a.svg(); },
      caption:'$|X(e^{j\\omega})|$ em três períodos. As linhas-guia são $1/(1-|a|)$ e $1/(1+|a|)$, e a curva toca as duas em todo período. A $8000$ amostras por segundo ($\\omega=\\pi$ corresponde a $4$ kHz), o ruído que passa por $y[n]=a\\,y[n-1]+x[n]$ soa abafado para $a>0$ e chiado para $a<0$.'}
  ], right:[
    {t:'eq', tex:'|X(e^{j\\omega})|=\\frac{1}{|1-a\\cos\\omega+ja\\sin\\omega|}=\\frac{1}{\\sqrt{1-2a\\cos\\omega+a^{2}}}', label:'Magnitude',
      note:'Use $e^{-j\\omega}=\\cos\\omega-j\\sin\\omega$. Então $(1-a\\cos\\omega)^{2}+a^{2}\\sin^{2}\\omega=1-2a\\cos\\omega+a^{2}$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'ok', head:'Maior e menor valor', html:'A raiz vale $|1-a|$ em $\\omega=0$ e $|1+a|$ em $\\omega=\\pm\\pi$. Então $|X|$ vai de $1/(1+|a|)$ a $1/(1-|a|)$: de $\\tfrac23$ a $2$ para $a=\\tfrac12$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x[n]=a^{n}u[n]$ com $a=\\tfrac18$.<div class="nsep"></div>Qual é o maior valor de $|X(e^{j\\omega})|$?',
        ask:{key:'m6-ex-anun-b', choices:['$8/7$','$8/9$','$1$'], answer:0,
          why:'Em $\\omega=0$, $|X|=1/(1-\\tfrac18)=8/7\\approx1.1429$.'}}]}
  ]}
]},

{ id:'m6-ex-anun-c', module:'M6', nav:'Exponencial unilateral · a fase', title:'Fase da Transformada de $a^{n}u[n]$', src:'pp. 66–67',
  objective:'Obter a maior fase de 1/(1−a e^{−jω}) a partir do círculo descrito por seu denominador.',
  keywords:'fase arctan maior fase arcsen arcsin a tangente circulo denominador plano complexo geometria', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Exemplo resolvido', src:'pp. 66–67'},
  {t:'title', text:'Fase da Transformada de $a^{n}u[n]$'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'w', label:'$\\omega/\\pi$', min:-1, max:1, step:0.01, v:0.33, show:v=>'$'+(+v.toFixed(2))+'$'}]},
      svg:v=>{
      /* the denominator 1 - a e^{-jw} for a = 1/2: a circle of radius a about 1 */
      const w=(v?v.w:0.33)*PI, A=0.5;
      const a=AX({xr:[-0.3,1.9],yr:[-0.8,0.8],xlabel:'\\operatorname{Re}',ylabel:'\\operatorname{Im}',
        xticksOverride:[1],yticksOverride:[-0.5,0.5],yticksLeft:false});
      const pts=[]; for(let i=0;i<=400;i++){ const u=-PI+2*PI*i/400; pts.push([geoRe(u,A),geoIm(u,A)]); }
      a.poly(pts,{color:C.mid});
      const tx=1-A*A, ty=A*Math.sqrt(1-A*A);
      a.poly([[0,0],[1.45*tx,1.45*ty]],{color:C.coral,width:1.5,dash:'5 5'});
      a.note(1.45*tx+0.03,1.45*ty,'\\arcsin a',{tex:true,color:C.coral,fs:15});
      a.poly([[0,0],[geoRe(w,A),geoIm(w,A)]],{color:C.in});
      a.point(geoRe(w,A),geoIm(w,A),{color:C.in,r:4.6});
      a.point(1,0,{color:C.muted,r:3.4});
      return a.svg(); },
      caption:'O denominador $1-ae^{-j\\omega}$ para $a=\\tfrac12$: um círculo de raio $a$ em torno de $1$. A fase de $X$ é menos o ângulo do raio ciano. O raio tracejado tangencia o círculo, e seu ângulo é o maior.'},
    {t:'legend', items:[['mid','$1-ae^{-j\\omega}$'],['in','$\\text{raio em }\\omega$']]}
  ], right:[
    {t:'eq', tex:'\\angle X(e^{j\\omega})=-\\angle\\bigl(1-ae^{-j\\omega}\\bigr)=-\\arctan\\frac{a\\sin\\omega}{1-a\\cos\\omega}', label:'Fase',
      note:'O ângulo de $1/D$ é menos o ângulo de $D$. Para $|a|<1$, a parte real $1-a\\cos\\omega$ é positiva, então o arco tangente dá o ângulo diretamente.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'ok', head:'Maior fase', html:'O maior ângulo está no raio que tangencia o círculo. Esse triângulo retângulo tem hipotenusa $1$ e cateto oposto $|a|$, então $\\max|\\angle X|=\\arcsin|a|$, onde $\\cos\\omega=a$. Para $a=\\tfrac12$: $\\pi/6=0.5236$ rad, em $\\omega=\\pm\\pi/3$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x[n]=a^{n}u[n]$ com $a=\\tfrac18$.<div class="nsep"></div>Qual é o maior valor de $|\\angle X(e^{j\\omega})|$?',
        ask:{key:'m6-ex-anun-c', choices:['$\\arcsin\\tfrac18$','$\\arctan\\tfrac18$','$\\pi/8$'], answer:0,
          why:'O raio tangente dá $\\arcsin\\tfrac18=0.1253$ rad, onde $\\cos\\omega=\\tfrac18$.'}}]}
  ]}
]},

/* ============================================================ a^{|n|} */
{ id:'m6-ex-absn', module:'M6', nav:'Exemplo resolvido · exponencial bilateral', title:'Transformada de $a^{|n|}$', src:'p. 67',
  objective:'Transformar a^{|n|} dividindo a soma em n = 0.',
  keywords:'exponencial bilateral a^{|n|} dividir a soma serie geometrica sequencia par', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Exemplo resolvido', src:'p. 67'},
  {t:'title', text:'Transformada de $a^{|n|}$'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'a', label:'$a$', min:0.05, max:0.9, step:0.05, v:0.5, show:v=>'$'+(+v.toFixed(2))+'$'}]},
      svg:v=>{
      const av=v?v.a:0.5;
      const a=AX({xr:[-10,10],yr:[-0.18,1.3],xlabel:'n',ylabel:'x[n]',yticksOverride:[0.5,1]});
      a.stem(D(n=>Math.pow(av,Math.abs(n)),-10,10),{color:C.in,showZero:true});
      return a.svg(); },
      caption:'A sequência $a^{|n|}$ para $0<a<1$. Ela é par em torno de $n=0$ e decai dos dois lados.'}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$x[n]=a^{|n|}$, com $|a|<1$.<div class="nsep"></div>$X(e^{j\\omega})$ é real?',
      ask:{key:'m6-ex-absn', choices:['sim','não'], answer:0}},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Método', html:'<ol class="steps"><li>Divida a soma em $n=0$, onde $|n|$ muda de fórmula.</li><li>Some cada metade.</li></ol>'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', tex:'X(e^{j\\omega})=\\sum_{n=0}^{\\infty}a^{n}e^{-j\\omega n}+\\sum_{n=-\\infty}^{-1}a^{-n}e^{-j\\omega n}', label:'Duas metades',
        note:'Para $n\\le-1$, $|n|=-n$. Faça $m=-n$, de $1$ a $\\infty$.'}]},
    {t:'reveal', at:3, items:[
      {t:'eq', tex:'X(e^{j\\omega})=\\frac{1}{1-ae^{-j\\omega}}+\\frac{ae^{j\\omega}}{1-ae^{j\\omega}}', label:'Cada metade somada',
        note:'Razões $ae^{\\mp j\\omega}$, de módulo $|a|<1$. A partir de $m=1$, a soma é $r/(1-r)$.'}]}
  ]}
]},

{ id:'m6-ex-absn-b', module:'M6', nav:'Exponencial bilateral · o espectro', title:'Espectro de $a^{|n|}$', src:'p. 67',
  objective:'Combinar as duas metades numa única transformada real e positiva e obter seus extremos.',
  keywords:'exponencial bilateral espectro real positivo extremos (1+a)/(1-a) (1-a)/(1+a) denominador comum', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Exemplo resolvido', src:'p. 67'},
  {t:'title', text:'Espectro de $a^{|n|}$'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'a', label:'$a$', min:0.05, max:0.9, step:0.05, v:0.5, show:v=>'$'+(+v.toFixed(2))+'$'}]},
      svg:v=>{
      const av=v?v.a:0.5, hi=(1+av)/(1-av), lo=(1-av)/(1+av);
      const a=AXW(-3*PI,3*PI,PI,{yr:[-0.14*hi,1.42*hi],ylabel:'X(e^{j\\omega})',pad:{l:76,r:24,t:20,b:34},
        yticksOverride:[lo,hi],ytickfmt:v=>''+(+v.toFixed(4))});
      a.hline(hi,{color:C.coral,opacity:.6}); a.hline(lo,{color:C.coral,opacity:.6});
      a.curve(w=>twoSide(w,av),{color:C.in,n:3000});
      markPeriod(a,1.22*hi);
      return a.svg(); },
      caption:'$X(e^{j\\omega})$ em três períodos. Ela é real e nunca chega a zero. As linhas-guia são $(1+a)/(1-a)$ e $(1-a)/(1+a)$.'}
  ], right:[
    {t:'eq', tex:'\\begin{aligned}(1-ae^{-j\\omega})(1-ae^{j\\omega})&=1-2a\\cos\\omega+a^{2}\\\\(1-ae^{j\\omega})+ae^{j\\omega}(1-ae^{-j\\omega})&=1-a^{2}\\end{aligned}', label:'Denominador comum',
      note:'Expanda cada produto e use $e^{j\\omega}+e^{-j\\omega}=2\\cos\\omega$.'},
    {t:'reveal', at:1, items:[
      {t:'eq', key:true, tex:'a^{|n|}\\;\\longleftrightarrow\\;\\frac{1-a^{2}}{1-2a\\cos\\omega+a^{2}},\\qquad |a|<1', label:'Solução',
        note:'As partes imaginárias se cancelam. O denominador é $|1-ae^{-j\\omega}|^{2}>0$ e $1-a^{2}>0$, então a transformada é real e positiva.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'ok', head:'Maior e menor valor', html:'Para $0<a<1$: em $\\omega=0$, $\\frac{1-a^{2}}{(1-a)^{2}}=\\frac{1+a}{1-a}$; em $\\omega=\\pm\\pi$, $\\frac{1-a}{1+a}$. Para $a=\\tfrac12$, esses valores são $3$ e $\\tfrac13$.'}]}
  ]}
]},

/* ============================================================ rectangular pulse */
{ id:'m6-ex-rect', module:'M6', nav:'Exemplo resolvido · pulso retangular', title:'Transformada de uma Sequência Retangular', src:'p. 67',
  objective:'Montar a soma geométrica finita da sequência retangular e enunciar a única condição de que ela precisa.',
  keywords:'pulso retangular soma geometrica finita r diferente de 1 2N1+1 termos condicao', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Exemplo resolvido', src:'p. 67'},
  {t:'title', text:'Transformada de uma Sequência Retangular'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=AX({xr:[-9,9],yr:[-0.2,1.5],xlabel:'n',ylabel:'x[n]',yticksOverride:[1]});
      a.stem(D(n=>Math.abs(n)<=2?1:0,-9,9),{color:C.in,showZero:true});
      a.span(-2,2,1.2,'',{color:C.slate});
      a.note(2.5,1.2,'2N_1+1=5',{tex:true,color:C.slate,fs:15});
      return a.svg(); },
      caption:'A sequência retangular para $N_1=2$: cinco amostras de altura $1$, de $n=-2$ a $n=2$.'}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$x[n]=1$ para $-N_1\\le n\\le N_1$ e $0$ nos demais pontos.<div class="nsep"></div>Quanto vale $X(e^{j0})$?',
      ask:{key:'m6-ex-rect', choices:['$2N_1+1$','$2N_1$','$1$'], answer:0}},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Método', html:'<ol class="steps"><li>Some as $2N_1+1$ potências de $r=e^{-j\\omega}$ como uma soma geométrica finita.</li><li>Equilibre os expoentes para que as duas pontas virem senos.</li></ol>'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', side:true, tex:'\\sum_{n=p}^{q}r^{n}=\\frac{r^{p}-r^{q+1}}{1-r},\\quad r\\neq1', label:'Soma geométrica finita',
        note:'Só a divisão pode falhar. Aqui $|r|=1$, então exigir $|r|<1$ excluiria todo $\\omega$.'}]},
    {t:'reveal', at:3, items:[
      {t:'eq', tex:'X(e^{j\\omega})=\\sum_{n=-N_1}^{N_1}e^{-j\\omega n}=\\frac{e^{j\\omega N_1}-e^{-j\\omega(N_1+1)}}{1-e^{-j\\omega}}', label:'A soma',
        note:'Aqui $p=-N_1$, $q=N_1$ e $r=e^{-j\\omega}$.'}]}
  ]}
]},

{ id:'m6-ex-rect-b', module:'M6', nav:'Pulso retangular · o núcleo', title:'O Núcleo de Dirichlet', src:'p. 67',
  objective:'Equilibrar os expoentes para chegar ao núcleo de Dirichlet e tratar os pontos em que a fórmula dá 0/0.',
  keywords:'nucleo de dirichlet equilibrar expoentes 2j sen sin pontos excluidos 0/0 2N1+1 transformada real', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Exemplo resolvido', src:'p. 67'},
  {t:'title', text:'O Núcleo de Dirichlet'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=AXW(-3*PI,3*PI,PI,{yr:[-2.0,7.2],ylabel:'X(e^{j\\omega})',
        yticksOverride:[-1.25,5],ytickfmt:v=>''+v});
      a.curve(w=>dirich(wrap(w),2),{color:C.in,n:5000});
      for(const k of [-1,0,1]) a.point(2*PI*k,5,{color:C.coral,r:4.4});
      markPeriod(a,6.2);
      return a.svg(); },
      caption:'O núcleo de Dirichlet para $N_1=2$, em três períodos. Os picos marcados valem $2N_1+1=5$; o menor valor é $-1.25$.'}
  ], right:[
    {t:'eq', tex:'\\frac{e^{j\\omega N_1}-e^{-j\\omega(N_1+1)}}{1-e^{-j\\omega}}\\cdot\\frac{e^{j\\omega/2}}{e^{j\\omega/2}}=\\frac{e^{j\\omega(N_1+\\frac12)}-e^{-j\\omega(N_1+\\frac12)}}{e^{j\\omega/2}-e^{-j\\omega/2}}', label:'Equilibre os expoentes',
      note:'Cada parêntese agora é $e^{j\\theta}-e^{-j\\theta}=2j\\sin\\theta$: $\\theta=\\omega(N_1+\\tfrac12)$ em cima e $\\theta=\\omega/2$ embaixo.'},
    {t:'reveal', at:1, items:[
      {t:'eq', key:true, tex:'X(e^{j\\omega})=\\frac{\\sin\\bigl(\\omega(N_1+\\frac12)\\bigr)}{\\sin(\\omega/2)}', label:'Solução',
        note:'Os fatores $2j$ se cancelam, então a transformada é real. Essa razão é o <b>núcleo de Dirichlet</b>.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Onde $r=1$', html:'Em $\\omega=0,\\pm2\\pi,\\dots$ a fórmula dá $0/0$. Volte à soma: todo termo vale $1$, então $X=2N_1+1$, que é $5$ para $N_1=2$.'}]}
  ]}
]},

{ id:'m6-ex-rect-c', module:'M6', nav:'Pulso retangular · leitura', title:'Leitura do Núcleo de Dirichlet', src:'p. 67',
  objective:'Localizar os zeros do núcleo de Dirichlet e comparar duas larguras de pulso.',
  keywords:'nucleo de dirichlet zeros 2 pi k/(2N1+1) largura do lobulo principal nao e sinc periodico pulso mais largo lobulo mais estreito', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Os pares básicos', src:'p. 67'},
  {t:'title', text:'Leitura do Núcleo de Dirichlet'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$N_1=2$: pico $5$, primeiro zero $2\\pi/5$','$N_1=4$: pico $9$, primeiro zero $2\\pi/9$']},
      svg:v=>{
      const f=cl(v?v.frame:0);
      const a=AXW(-3*PI,3*PI,PI,{yr:[-3.2,12.4],ylabel:'X(e^{j\\omega})',
        yticksOverride:[5,9],ytickfmt:v=>''+v});
      fade(a,1-f,()=>{ a.curve(w=>dirich(wrap(w),2),{color:C.in,n:5000});
        a.point(2*PI/5,0,{color:C.err,r:4.4}); a.point(-2*PI/5,0,{color:C.err,r:4.4}); });
      fade(a,f,()=>{ a.curve(w=>dirich(wrap(w),4),{color:C.out,n:6000});
        a.point(2*PI/9,0,{color:C.err,r:4.4}); a.point(-2*PI/9,0,{color:C.err,r:4.4}); });
      markPeriod(a,10.9);
      return a.svg(); },
      caption:'O núcleo para $N_1=2$ e para $N_1=4$. Em vermelho, o primeiro zero de cada lado de $\\omega=0$. Os dois se repetem a cada $2\\pi$.'}
  ], right:[
    {t:'eq', tex:'\\omega=\\frac{2\\pi k}{2N_1+1},\\qquad k\\ \\text{não múltiplo de}\\ 2N_1+1', label:'Zeros',
      note:'O numerador se anula onde $\\omega(N_1+\\tfrac12)=\\pi k$. Quando $k$ é múltiplo de $2N_1+1$, $\\omega$ é múltiplo de $2\\pi$ e o valor é o pico $2N_1+1$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'warn', head:'Não é uma sinc', html:'O denominador é $\\sin(\\omega/2)$, não $\\omega/2$. Uma razão de dois senos se repete a cada $2\\pi$. A sinc não normalizada, $\\sin\\theta/\\theta$, decai e nunca se repete.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'ok', head:'Pulso mais largo, lóbulo mais estreito', html:'De $N_1=2$ para $N_1=4$, o pico sobe de $5$ para $9$, e o primeiro zero se aproxima, de $2\\pi/5$ para $2\\pi/9$. O período continua $2\\pi$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'Uma sequência retangular com $N_1=3$.<div class="nsep"></div>Onde fica o primeiro zero de $X(e^{j\\omega})$ com $\\omega>0$?',
        ask:{key:'m6-ex-rect-c', choices:['$2\\pi/7$','$\\pi/3$','$2\\pi/3$'], answer:0,
          why:'Os zeros ficam em $2\\pi k/(2N_1+1)$, e $2N_1+1=7$.'}}]}
  ]}
]},

/* ============================================================ real vs zero phase */
{ id:'m6-phase-real', module:'M6', nav:'Real não é fase nula', title:'Espectros Reais e Fase Nula', src:'p. 67',
  objective:'Distinguir real de não negativo e dar a fase de um espectro real que muda de sinal algébrico.',
  keywords:'espectro real fase zero ou pi concepcao errada magnitude valor absoluto dirichlet negativo mudanca de sinal', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Os pares básicos', src:'p. 67'},
  {t:'title', text:'Espectros Reais e Fase Nula'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$X(e^{j\\omega})$: real, muda de sinal algébrico','$|X(e^{j\\omega})|$: os lóbulos negativos rebatidos para cima']},
      svg:v=>{
      /* the Dirichlet kernel for N1 = 2 turns into its magnitude */
      const f=cl(v?v.frame:0), X=w=>dirich(wrap(w),2);
      const g=w=>{ const x=X(w); return x<0 ? (1-2*f)*x : x; };
      const a=AXW(-3*PI,3*PI,PI,{yr:[-2.0,7.9],ylabel:f<0.5?'X(e^{j\\omega})':'|X(e^{j\\omega})|',
        yticksOverride:[-1.25,1.25,5],ytickfmt:v=>''+v});
      a.curve(w=>X(w)>=0?g(w):NaN,{color:C.in,n:6000});
      a.curve(w=>X(w)<0?g(w):NaN,{color:C.err,n:6000});
      markPeriod(a,6.0);
      return a.svg(); },
      caption:'O núcleo para $N_1=2$. Em vermelho, os lóbulos em que $X<0$: ali o ângulo é $\\pi$. Tomar a magnitude os rebate para cima do eixo.'},
    {t:'legend', items:[['in','$X\\ge0$'],['err','$X<0$']]}
  ], right:[
    {t:'note', kind:'err', head:'A afirmação a rejeitar', html:'“$X(e^{j\\omega})$ é real, então $\\angle X(e^{j\\omega})=0$.” Ser real diz que a parte imaginária é zero. O ângulo depende do sinal algébrico, e ser real não fixa esse sinal.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'X\\ \\text{real}:\\qquad \\angle X=\\begin{cases}0,&X>0\\\\ \\pi,&X<0\\end{cases}\\qquad |X|=\\begin{cases}X,&X\\ge0\\\\ -X,&X<0\\end{cases}', label:'O que ser real garante',
        note:'O núcleo de Dirichlet é real e negativo em parte de cada período. Para $N_1=2$, seu menor valor é $-1.25$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'ok', head:'Contraste', html:'A transformada de $a^{|n|}$ é real <b>e</b> positiva, então ali $|X|=X$ e $\\angle X=0$. A positividade dá fase nula; ser real, sozinho, não dá.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'Para $N_1=2$, o núcleo em $\\omega=0.6\\pi$ vale $-1.236$.<div class="nsep"></div>Quanto vale $\\angle X(e^{j\\omega})$ em $\\omega=0.6\\pi$?',
        ask:{key:'m6-phase-real', choices:['$\\pi$','$0$','$-1.236$ rad'], answer:0,
          why:'Um número real negativo tem ângulo $\\pi$.'}}]}
  ]}
]},

/* ============================================================ ideal low-pass */
{ id:'m6-ex-lpf', module:'M6', nav:'Exemplo resolvido · passa-baixas ideal', title:'Transformada Inversa de uma Banda Passa-Baixas Ideal', src:'p. 68',
  objective:'Inverter o espectro passa-baixas ideal de tempo discreto sobre um período.',
  keywords:'passa-baixas ideal passa baixas transformada inversa integral de sintese um periodo sin(Wn)/(pi n) W/pi frequencia de corte', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Exemplo resolvido', src:'p. 68'},
  {t:'title', text:'Transformada Inversa de uma Banda Passa-Baixas Ideal'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'W', label:'$W/\\pi$', min:0.1, max:1, step:0.05, v:0.25, show:v=>'$'+(+v.toFixed(2))+'$'}]},
      listen:{items:[
          {label:'Tocar o ruído', sound:()=>({f:s2play(s2noise(12000,68)), dur:1.5})},
          {label:'Tocar a banda $|\\omega|\\le W$', sound:v=>({f:s2play(s2band(12000,v.W*PI,68)), dur:1.5})}]},
      svg:v=>{
      const W=(v?v.W:0.25)*PI;
      const a=AXW(-3*PI,3*PI,PI,{h:350,yr:[-0.28,1.72],ylabel:'X(e^{j\\omega})',yticksOverride:[1]});
      a.curve(w=>lpf(w,W),{color:C.in,n:8000});
      markPeriod(a,1.38);
      return a.svg(); },
      caption:'O espectro passa-baixas ideal, $1$ em $|\\omega|\\le W$ em cada período, desenhado em três períodos. A banda se repete; ela não para em $\\pm\\pi$. A $8000$ amostras por segundo, $\\omega=\\pi$ corresponde a $4$ kHz e a banda mantém o ruído abaixo de $4W/\\pi$ kHz.'}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$X(e^{j\\omega})=1$ para $|\\omega|\\le W$ e $0$ para $W<|\\omega|\\le\\pi$, repetido a cada $2\\pi$.<div class="nsep"></div>Quanto vale $x[0]$?',
      ask:{key:'m6-ex-lpf', choices:['$W/\\pi$','$2W$','$1$'], answer:0}},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Método', html:'<ol class="steps"><li>Use a integral de síntese sobre o período $-\\pi\\le\\omega\\le\\pi$.</li><li>Integre $e^{j\\omega n}$ apenas sobre a banda $|\\omega|\\le W$.</li></ol>'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', tex:'x[n]=\\frac{1}{2\\pi}\\int_{-W}^{W}e^{j\\omega n}\\,\\d\\omega=\\frac{1}{2\\pi}\\left[\\frac{e^{j\\omega n}}{jn}\\right]_{-W}^{W}=\\frac{1}{2\\pi}\\cdot\\frac{e^{jWn}-e^{-jWn}}{jn}', label:'A integral',
        note:'Para $n\\neq0$. Em $n=0$, a integral vale $2W$, então $x[0]=W/\\pi$.'}]},
    {t:'reveal', at:3, items:[
      {t:'eq', key:true, tex:'x[n]=\\frac{\\sin(Wn)}{\\pi n},\\qquad x[0]=\\frac{W}{\\pi}', label:'Solução',
        note:'Use $e^{j\\theta}-e^{-j\\theta}=2j\\sin\\theta$ com $\\theta=Wn$.'}]}
  ]}
]},

{ id:'m6-ex-lpf-b', module:'M6', nav:'Passa-baixas ideal · a sequência', title:'A Sequência Passa-Baixas Ideal', src:'p. 68',
  objective:'Escrever a sequência passa-baixas com a sinc do curso, conferir seu fator multiplicativo e relacionar a largura da banda ao comprimento.',
  keywords:'sequencia passa-baixas ideal passa baixas sinc nao normalizada convencao W/pi fator largura de banda decaimento delta', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Os pares básicos', src:'p. 68'},
  {t:'title', text:'A Sequência Passa-Baixas Ideal'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'W', label:'$W/\\pi$', min:0.1, max:1, step:0.05, v:0.25, show:v=>'$'+(+v.toFixed(2))+'$'}]},
      svg:v=>{
      const k=v?v.W:0.25, W=k*PI;
      const a=AX({xr:[-16,16],yr:[-0.3*k-0.03,1.3*k],xlabel:'n',ylabel:'x[n]',
        yticksOverride:[k],ytickfmt:v=>''+(+v.toFixed(4))});
      a.stem(D(n=>lpfInv(n,W),-16,16),{color:C.in,showZero:true});
      a.point(0,k,{color:C.coral,r:4.4});
      return a.svg(); },
      caption:'$x[n]=\\sin(Wn)/(\\pi n)$. A amostra marcada é $x[0]=W/\\pi$. Alargue a banda, e a sequência fica mais curta.'}
  ], right:[
    {t:'note', kind:'def', head:'Convenção da sinc', html:'Com a sinc não normalizada, $\\operatorname{sinc}\\theta=\\sin\\theta/\\theta$, a mesma sequência é $x[n]=\\frac{W}{\\pi}\\operatorname{sinc}(Wn)$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'err', head:'Um $\\pi$ perdido', html:'$\\sin(Wn)/n$ perde o $\\pi$ e fica $\\pi$ vezes grande demais. Para $W=\\pi/4$, $x[1]=0.225079$, não $0.707107$. Confira $x[0]$: deve ser igual a $W/\\pi$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'ok', head:'Banda e comprimento', html:'Uma banda estreita dá uma sequência que decai devagar, e uma banda larga, uma sequência curta. Em $W=\\pi$, a banda preenche o período e $x[n]=\\delta[n]$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'Uma banda passa-baixas ideal com $W=\\pi/2$.<div class="nsep"></div>Quanto vale $x[2]$?',
        ask:{key:'m6-ex-lpf-b', choices:['$0$','$1/(2\\pi)$','$1/2$'], answer:0,
          why:'$x[2]=\\sin(\\pi)/(2\\pi)=0$.'}}]}
  ]}
]},

realGallery({ id:'m6-real-pairs', nav:'Pares básicos ao nosso redor',
  title:'Pares Básicos ao Nosso Redor', eyebrow:'Módulo 6 · Os pares básicos', src:'pp. 65–68',
  objective:'Encontrar as sequências básicas desta seção em registros do dia a dia.',
  keywords:'exemplos descarga de capacitor medidor chuva janela farois de carro sensor bilateral contador geiger clique amostra unitaria',
  figs:[
    [()=>{ const a=P.Axes(EXO({xr:[-3,15],yr:[0,6.2],xlabel:'n\\;(\\text{ms})',ylabel:'v[n]\\;(\\text{V})',xstep:3,yticksLeft:true}));
      a.stem(D(n=>n>=0?5*Math.pow(0.8,n):0,-2,14),{color:C.in,r:3});
      return a.svg(); }, 'Um capacitor descarregando, lido por um medidor uma vez por milissegundo: $v[n]=5(0.8)^{n}u[n]$ V.'],
    [()=>{ const a=P.Axes(EXO({xr:[-6,6],yr:[0,5.2],xlabel:'n\\;(\\text{h})',ylabel:'r[n]\\;(\\text{mm})',xstep:2,yticksLeft:true}));
      a.stem(D(n=>Math.abs(n)<=2?4:0,-6,6),{color:C.in,r:3});
      return a.svg(); }, 'Chuva em cada hora de uma tempestade de cinco horas: $r[n]=4$ mm para $|n|\\le2$.'],
    [()=>{ const a=P.Axes(EXO({xr:[-5,5],yr:[-15,245],xlabel:'t\\;(\\text{s})',ylabel:'L(t)\\;(\\text{lx})',yticksLeft:true}));
      a.curve(t=>200*Math.exp(-Math.abs(t)),{color:C.in,n:2400});
      return a.svg(); }, 'A luz num sensor à beira da estrada quando um carro passa em $t=0$: $L(t)=200e^{-|t|}$ lx.'],
    [()=>{ const a=P.Axes(EXO({xr:[-2,9],yr:[0,1.3],xlabel:'n\\;(\\text{s})',ylabel:'c[n]\\;(\\text{contagens})',xstep:2,yticksOverride:[1],yticksLeft:true}));
      a.stem(D(n=>n===3?1:0,-2,9),{color:C.in,r:3});
      return a.svg(); }, 'Um contador Geiger registra um clique no segundo $3$: $c[n]=\\delta[n-3]$.']
  ],
  notes:[
    {t:'note', kind:'def', head:'Quatro formas básicas', html:'Um decaimento unilateral, uma janela, um decaimento bilateral e um evento único. Lida em passos inteiros, cada uma tem uma transformada desta seção, e cada transformada se repete a cada $2\\pi$.'},
    {t:'note', kind:'warn', head:'Por que isso importa', html:'A maioria dos problemas parte de um desses pares. Uma propriedade então o transforma na transformada necessária.'}
  ]}),

labScene({ id:'m6-lab-i', lab:'I', nav:'Pares Básicos', title:'Explorador de Pares Básicos', src:'pp. 65–68',
  objective:'Mudar um parâmetro de uma sequência básica e acompanhar sua transformada em três períodos.',
  keywords:'laboratorio TFTD DTFT pares basicos amostra unitaria amostra deslocada janela retangular dirichlet exponencial bilateral passa-baixas ideal periodicidade' }),

codeScene({ id:'m6-code-pairs', nav:'Pares básicos', title:'Pares Básicos em Código', src:'pp. 65–68', eyebrow:'Pares básicos em código',
  objective:'Calcular numericamente os pares básicos da TFTD em MATLAB e em Python, e prever cada resultado antes de executar.',
  keywords:'codigo matlab python TFTD dtft pares amostra deslocada exponencial retangular dirichlet passa-baixas ideal executar' }),


/* </m6-s2> */

/* <m6-s3> ============================================ 6.3 periodic sequences */


/* ============================================================ complex exponential */
{ id:'m6-cexp', module:'M6', nav:'Transformada de uma exponencial complexa', title:'Transformada de uma Exponencial Complexa', src:'p. 68',
  objective:'Enunciar e demonstrar a transformada em trem de impulsos de uma exponencial complexa de tempo discreto.',
  keywords:'exponencial complexa trem de impulsos 2pi delta transformada copias periodicas peneiramento peso altura sintese', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Sequências periódicas', src:'p. 68'},
  {t:'title', text:'Transformada de uma Exponencial Complexa'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'w', label:'$\\omega_0/\\pi$', min:-1, max:3, step:0.25, v:0.25, show:v=>'$'+v+'$'}]},
      svg:v=>{
      const w0=(v?v.w:0.25)*PI;
      const a=s3SP([-0.9,8.6],{yticksOverride:[0,2*PI],ytickfmt:piTick});
      s3train(a,w0,2*PI,{color:C.in});
      markPeriod(a,7.6);
      return a.svg(); },
      caption:'Peso $2\\pi$ em $\\omega_0+2\\pi k$ para todo inteiro $k$; a altura da seta é o peso. Mova $\\omega_0$: um deslocamento de $2\\pi$ leva o trem sobre si mesmo.'}
  ], right:[
    {t:'eq', tex:'e^{j\\omega_0 n}\\;\\longleftrightarrow\\;\\sum_{k=-\\infty}^{\\infty}2\\pi\\,\\delta(\\omega-\\omega_0-2\\pi k)', label:'Par de transformadas',
      note:'A soma $\\sum_n|e^{j\\omega_0 n}|$ diverge, então a transformada é um trem de impulsos. Ela se repete a cada $2\\pi$ porque $e^{j(\\omega_0+2\\pi)n}=e^{j\\omega_0 n}$.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi}2\\pi\\,\\delta(\\omega-\\omega_0)\\,e^{j\\omega n}\\,\\d\\omega=e^{j\\omega_0 n}', label:'Verificação pela equação de síntese',
        note:'Integre sobre $-\\pi<\\omega\\le\\pi$ com $\\omega_0$ dentro do intervalo. Só o impulso $k=0$ fica ali, e o peneiramento faz $\\omega=\\omega_0$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x[n]=3e^{j(\\pi/2)n}$.<div class="nsep"></div>Que peso cada impulso carrega?',
        ask:{key:'m6-cexp', choices:['$6\\pi$','$3$','$2\\pi$'], answer:0,
          why:'O fator $3$ multiplica o par, então cada peso é $3\\cdot2\\pi=6\\pi$.'}}]}
  ]}
]},

/* ============================================================ periodic sequences */
{ id:'m6-dt-periodic', module:'M6', nav:'Transformada de uma sequência periódica', title:'Transformada de uma Sequência Periódica', src:'pp. 68–69',
  objective:'Transformar uma série de Fourier de tempo discreto num trem de impulsos de peso 2π a_k.',
  keywords:'sequencia periodica espectro de impulsos 2pi a_k delta harmonicas N impulsos por periodo serie termo a termo', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Sequências periódicas', src:'pp. 68–69'},
  {t:'title', text:'Transformada de uma Sequência Periódica'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$x[n]$: período $N=4$','$X(e^{j\\omega})$: pesos $2\\pi a_k$']},
      svg:v=>{
      /* x[n] = 1 + cos(pi n/2) + (1/4)(-1)^n, so a_0..a_3 = 1, 1/2, 1/4, 1/2 */
      const f=cl(v?v.frame:0), ak=[1,0.5,0.25,0.5];
      if(f<0.5){
        const a=AX({xr:[-9,13],yr:[-0.4,3.1],xlabel:'n',ylabel:'x[n]',yticksOverride:[0,1,2],xtarget:8});
        fade(a,1-2*f,()=>{
          a.stem(D(n=>1+Math.cos(PI*n/2)+0.25*(n%2===0?1:-1),-9,13),{color:C.in});
          a.span(0,4,2.65,'N=4',{tex:true,color:C.coral}); });
        return a.svg();
      }
      const a=s3SP([-0.9,8.6],{yticksOverride:[0,PI/2,PI,2*PI],ytickfmt:piTick});
      fade(a,2*f-1,()=>{
        for(let k=-5;k<=5;k++) a.impulse(k*PI/2,2*PI*ak[((k%4)+4)%4],{color:C.in,label:false});
        markPeriod(a,7.6); });
      return a.svg(); },
      caption:'$x[n]=1+\\cos(\\pi n/2)+\\tfrac14(-1)^n$ tem $N=4$ e $a_0,a_1,a_2,a_3=1,\\tfrac12,\\tfrac14,\\tfrac12$. Sua transformada tem quatro impulsos em cada período, espaçados de $\\pi/2$, com pesos $2\\pi$, $\\pi$, $\\pi/2$, $\\pi$.'}
  ], right:[
    {t:'eq', tex:'\\begin{aligned}x[n]&=\\sum_{k=0}^{N-1}a_k\\,e^{jk(2\\pi/N)n}\\\\X(e^{j\\omega})&=\\sum_{k=0}^{N-1}a_k\\sum_{l=-\\infty}^{\\infty}2\\pi\\,\\delta\\!\\left(\\omega-\\frac{2\\pi(k+lN)}{N}\\right)\\end{aligned}', label:'Transforme a série termo a termo',
      note:'Linearidade, e o par do slide anterior com $\\omega_0=2\\pi k/N$ para cada termo.'},
    {t:'reveal', at:1, items:[
      {t:'eq', key:true, result:true, tex:'X(e^{j\\omega})=\\sum_{k=-\\infty}^{\\infty}2\\pi a_k\\,\\delta\\!\\left(\\omega-\\frac{2\\pi k}{N}\\right)', label:'Resultado-chave · Transformada de uma sequência periódica',
        note:'Faça $m=k+lN$ e use $a_{k+lN}=a_k$: uma única soma sobre todo $m$, renomeado $k$. Os impulsos ficam espaçados de $2\\pi/N$, $N$ por período.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'Uma sequência tem período $N=6$.<div class="nsep"></div>Qual é o espaçamento entre os impulsos de sua transformada?',
        ask:{key:'m6-dt-periodic', choices:['$\\pi/3$','$\\pi/6$','$6$'], answer:0,
          why:'O espaçamento é $2\\pi/N=2\\pi/6=\\pi/3$.'}}]}
  ]}
]},

{ id:'m6-dt-periodic-b', module:'M6', nav:'Sequências cosseno e seno', title:'Sequências Cosseno e Seno', src:'pp. 68–69',
  objective:'Transformar uma sequência cosseno e uma sequência seno, mantendo os dois sinais algébricos da frequência.',
  keywords:'cosseno seno sequencia transformada impulsos pi pi/j imaginaria impar os dois sinais da frequencia euler', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Sequências periódicas', src:'pp. 68–69'},
  {t:'title', text:'Sequências Cosseno e Seno'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$\\cos(\\pi n/4)$: pesos $\\pi$','$\\sin(\\pi n/4)$: pesos $\\mp j\\pi$']},
      svg:v=>{
      const f=cl(v?v.frame:0);
      if(f<0.5){
        const a=s3SP([-0.9,4.9],{yticksOverride:[0,PI],ytickfmt:piTick});
        fade(a,1-2*f,()=>{
          for(const s of [1,-1]) s3train(a,s*PI/4,PI,{color:C.in});
          markPeriod(a,4.25); });
        return a.svg();
      }
      const a=s3SP([-4.6,4.9],{ylabel:'\\operatorname{Im}\\{X(e^{j\\omega})\\}',yticksOverride:[-PI,PI],ytickfmt:piTick,xtickfmt:wPi});
      fade(a,2*f-1,()=>{
        for(const s of [1,-1]) s3train(a,s*PI/4,-s*PI,{color:C.in});
        markPeriod(a,4.25); });
      return a.svg(); },
      caption:'Para $\\cos(\\pi n/4)$: peso $\\pi$ em $\\pm\\pi/4$ e em cada cópia a $2\\pi$ de distância. Para $\\sin(\\pi n/4)$: $-j\\pi$ em $\\pi/4$ e $+j\\pi$ em $-\\pi/4$, desenhados como a parte imaginária.'}
  ], right:[
    {t:'eq', tex:'\\begin{aligned}\\cos\\omega_0 n&=\\tfrac12e^{j\\omega_0n}+\\tfrac12e^{-j\\omega_0n}\\\\&\\longleftrightarrow\\;\\underbrace{\\tfrac12\\cdot2\\pi}_{\\pi}\\sum_{k=-\\infty}^{\\infty}\\bigl[\\delta(\\omega-\\omega_0-2\\pi k)+\\delta(\\omega+\\omega_0-2\\pi k)\\bigr]\\end{aligned}', label:'Cosseno'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\sin\\omega_0 n\\;\\longleftrightarrow\\;\\frac{\\pi}{j}\\sum_{k=-\\infty}^{\\infty}\\bigl[\\delta(\\omega-\\omega_0-2\\pi k)-\\delta(\\omega+\\omega_0-2\\pi k)\\bigr]', label:'Seno',
        note:'Os mesmos passos com $\\tfrac{1}{2j}$: o peso $\\pi/j=-j\\pi$ é imaginário.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'err', head:'Mantenha os dois sinais da frequência', html:'Sem seu par em $-\\omega_0$, o impulso em $+\\omega_0$ dá $\\tfrac12e^{j\\omega_0n}$, uma sequência complexa.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x[n]=3\\cos(\\pi n/3)$.<div class="nsep"></div>Qual peso fica em $\\omega=\\pi/3$?',
        ask:{key:'m6-dt-periodic-b', choices:['$3\\pi$','$6\\pi$','$3/2$'], answer:0,
          why:'O par do cosseno dá $\\pi$, e a amplitude $3$ o torna $3\\pi$.'}}]}
  ]}
]},

/* ============================================================ square wave */
{ id:'m6-sqwave', module:'M6', nav:'Onda quadrada periódica', title:'Espectro de Raias de uma Onda Quadrada', src:'p. 69',
  objective:'Calcular os pesos dos impulsos da onda quadrada e desenhá-los diferentes, com seus sinais algébricos.',
  keywords:'onda quadrada periódica coeficientes pesos dos impulsos diferentes negativo zero N=10 N1=2 dirichlet', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Sequências periódicas', src:'p. 69'},
  {t:'title', text:'Espectro de Raias de uma Onda Quadrada'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$x[n]$: $N=10$, $N_1=2$','$X(e^{j\\omega})$: pesos $2\\pi a_k$']},
      svg:v=>{
      const f=cl(v?v.frame:0);
      if(f<0.5){
        const a=AX({xr:[-13,23],yr:[-0.3,1.55],xlabel:'n',ylabel:'x[n]',yticksOverride:[0,1],xtarget:8});
        fade(a,1-2*f,()=>{
          a.stem(D(n=>s3sq(n,10,2),-13,23),{color:C.in});
          a.span(0,10,1.3,'N=10',{tex:true,color:C.coral}); });
        return a.svg();
      }
      const a=s3SP([-1.3,4.3],{yticksOverride:[-0.7766,2.0333,PI],ytickfmt:v=>v.toFixed(2),xtickfmt:wPi});
      fade(a,2*f-1,()=>{ s3sqLines(a,10,2); markPeriod(a,3.75); });
      return a.svg(); },
      caption:'A onda quadrada vale $1$ em $|n|\\le2$ em cada período de $10$. No seu espectro, os pesos em $\\pm2\\pi/5$ e $\\pm4\\pi/5$ são nulos, e as setas em $\\pm3\\pi/5$ apontam para baixo.'}
  ], right:[
    {t:'eq', tex:'a_k=\\frac{1}{N}\\,\\frac{\\sin\\bigl(2\\pi k(N_1+\\frac12)/N\\bigr)}{\\sin(\\pi k/N)},\\qquad a_0=\\frac{2N_1+1}{N}', label:'Coeficientes da série',
      note:'Obtidos no Módulo 4. A forma de $a_0$ vale sempre que $N$ divide $k$.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\begin{aligned}2\\pi a_0&=2\\pi\\cdot\\tfrac{5}{10}=\\pi=3.1416\\\\2\\pi a_{\\pm1}&=2.0333,\\qquad 2\\pi a_{\\pm3}=-0.7766\\end{aligned}', label:'Pesos dos impulsos · $N=10$, $N_1=2$',
        note:'Os pesos em $k=\\pm2,\\pm4$ são nulos, e $2\\pi a_5=0.6283$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'warn', head:'Desenhe os pesos como eles são', html:'Os pesos diferem, alguns são nulos, e um peso negativo aponta para baixo.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'A mesma onda com $N_1=3$, ainda com $N=10$.<div class="nsep"></div>Qual peso fica em $\\omega=0$?',
        ask:{key:'m6-sqwave', choices:['$7\\pi/5$','$\\pi$','$7\\pi/10$'], answer:0,
          why:'$2\\pi a_0=2\\pi\\cdot7/10=7\\pi/5$.'}}]}
  ]}
]},

{ id:'m6-sqwave-b', module:'M6', nav:'Onda quadrada · um período maior', title:'Onda Quadrada com Período Maior', src:'p. 69',
  objective:'Ver os pesos da onda quadrada como amostras de uma única envoltória, que diminuem como 1/N.',
  keywords:'onda quadrada período maior envoltória núcleo de dirichlet amostras pesos diminuem 1/N espaçamento 2pi/N', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Sequências periódicas', src:'p. 69'},
  {t:'title', text:'Onda Quadrada com Período Maior'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'N', label:'$N$', min:10, max:40, step:1, v:10, show:v=>'$'+v+'$'}]},
      svg:v=>{
      const N=v?v.N:10;
      const a=s3SP([-1.0,4.8],{yticksOverride:[0,1,2,3],ytickfmt:v=>String(v),xtickfmt:wPi});
      a.curve(w=>2*PI*dirich(wrap(w),2)/N,{color:C.mid,width:1.6,dash:'7 6',n:4000});
      s3sqLines(a,N,2,{width:N>24?1.5:2.1});
      markPeriod(a,3.9);
      return a.svg(); },
      caption:'$N_1=2$. Mova $N$: os impulsos se aproximam e diminuem, e continuam sobre uma única curva tracejada.'},
    {t:'legend', items:[['in','$2\\pi a_k$'],['mid','$\\text{envoltória}$',true]]}
  ], right:[
    {t:'eq', tex:'2\\pi a_k=\\frac{2\\pi}{N}\\,\\underbrace{\\frac{\\sin\\bigl(\\omega(N_1+\\frac12)\\bigr)}{\\sin(\\omega/2)}}_{\\text{envoltória}}\\Bigg|_{\\omega=2\\pi k/N}', label:'Pesos sobre uma única curva',
      note:'Substitua $\\omega=2\\pi k/N$ na envoltória e a fórmula dos coeficientes reaparece. A envoltória é a transformada de um único pulso, igual a $1$ em $|n|\\le N_1$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'warn', head:'Quando $N$ cresce', html:'O espaçamento $2\\pi/N$ e cada peso diminuem como $1/N$. A envoltória mantém sua forma.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$N_1=2$ e $N=50$.<div class="nsep"></div>Qual peso fica em $\\omega=0$?',
        ask:{key:'m6-sqwave-b', choices:['$\\pi/5$','$\\pi$','$2\\pi/5$'], answer:0,
          why:'$2\\pi a_0=2\\pi\\cdot5/50=\\pi/5$.'}}]}
  ]}
]},

/* ============================================================ impulse train */
{ id:'m6-ex-imptrain', module:'M6', nav:'Exemplo resolvido · trem de impulsos', title:'Transformada de um Trem de Impulsos', src:'p. 70',
  objective:'Calcular a transformada do trem de amostras unitárias, mantendo o índice da soma separado do índice da sequência.',
  keywords:'trem de impulsos delta[n-mN] coeficientes 1/N transformada 2pi/N índice variável de soma exemplo resolvido', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Exemplo resolvido', src:'p. 70'},
  {t:'title', text:'Transformada de um Trem de Impulsos'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$x[n]$: $N=5$','$X(e^{j\\omega})$: peso $2\\pi/5$']},
      svg:v=>{
      const f=cl(v?v.frame:0);
      if(f<0.5){
        const a=AX({xr:[-12,13],yr:[-0.3,1.5],xlabel:'n',ylabel:'x[n]',yticksOverride:[0,1],xtarget:8});
        fade(a,1-2*f,()=>{
          a.stem(D(n=>s3imp(n,5),-12,13),{color:C.in});
          a.span(0,5,1.25,'N=5',{tex:true,color:C.coral}); });
        return a.svg();
      }
      const a=s3SP([-0.35,1.95],{yticksOverride:[0,2*PI/5],ytickfmt:v=>v.toFixed(4)});
      fade(a,2*f-1,()=>{
        for(let k=-7;k<=7;k++) a.impulse(2*PI*k/5,2*PI/5,{color:C.in,label:false});
        markPeriod(a,1.65); });
      return a.svg(); },
      caption:'Uma amostra unitária a cada $5$ índices, e sua transformada: impulsos de peso $2\\pi/5$, espaçados de $2\\pi/5$, cinco por período.'}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$x[n]=\\sum_{m=-\\infty}^{\\infty}\\delta[n-mN]$, uma amostra unitária a cada $N$ índices. Determine $a_k$ e $X(e^{j\\omega})$.<div class="nsep"></div>Se $N$ dobra, o peso de cada impulso',
      ask:{key:'m6-ex-imptrain', choices:['cai pela metade','dobra','não muda'], answer:0}},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Método', html:'<ol class="steps"><li>Calcule $a_k$ em $0\\le n\\le N-1$, onde só $x[0]=1$ é não nulo.</li><li>Use $X(e^{j\\omega})=\\sum_k2\\pi a_k\\,\\delta(\\omega-2\\pi k/N)$.</li></ol>'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', tex:'a_k=\\frac{1}{N}\\sum_{n=0}^{N-1}x[n]\\,e^{-jk(2\\pi/N)n}=\\frac{1}{N}\\,x[0]\\,e^{0}=\\frac{1}{N}', label:'Coeficientes'}]},
    {t:'reveal', at:3, items:[
      {t:'eq', key:true, tex:'X(e^{j\\omega})=\\frac{2\\pi}{N}\\sum_{k=-\\infty}^{\\infty}\\delta\\!\\left(\\omega-\\frac{2\\pi k}{N}\\right)', label:'Solução',
        note:'Todo peso vale $2\\pi a_k=2\\pi/N$, que é $1.2566$ para $N=5$.'}]}
  ]}
]},

{ id:'m6-ex-imptrain-b', module:'M6', nav:'Trem de impulsos · pesos e espaçamento', title:'Pesos e Espaçamento do Trem de Impulsos', src:'p. 70',
  objective:'Ler os pesos e o espaçamento da transformada do trem de impulsos quando N muda.',
  keywords:'trem de impulsos peso espaçamento 2pi/N esparso denso verificação soma dos pesos 2pi conflito de índices erro comum', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Exemplo resolvido', src:'p. 70'},
  {t:'title', text:'Pesos e Espaçamento do Trem de Impulsos'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'N', label:'$N$', min:3, max:16, step:1, v:5, show:v=>'$'+v+'$'}]},
      svg:v=>{
      const N=v?v.N:5;
      const a=s3SP([-0.35,2.75],{yticksOverride:[0,2*PI/N],ytickfmt:v=>v.toFixed(4),pad:{l:P.labelScale()>1?78:52,r:24,t:20,b:34}});
      for(let k=-Math.ceil(1.5*N)+1;k<=Math.ceil(1.5*N)-1;k++) a.impulse(2*PI*k/N,2*PI/N,{color:C.in,label:false,width:N>10?1.6:2.1});
      markPeriod(a,2.4);
      return a.svg(); },
      caption:'A transformada de uma amostra unitária a cada $N$ índices. Mova $N$: os impulsos ficam mais próximos e mais baixos, e cada período contém $N$ deles.'}
  ], right:[
    {t:'eq', tex:'\\frac{2\\pi}{5}=1.2566,\\qquad\\frac{2\\pi}{10}=0.6283,\\qquad\\frac{2\\pi}{15}=0.4189', label:'Pesos',
      note:'Um trem mais esparso no tempo dá um trem mais denso na frequência, com impulsos menores.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Verificação', html:'Um período contém $N$ impulsos de peso $2\\pi/N$, então eles somam $2\\pi$ para todo $N$. A equação de síntese em $n=0$ pede exatamente $2\\pi\\,x[0]=2\\pi$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'err', head:'Erro comum', html:'Escrever o trem como $\\sum_n\\delta[n-nN]$. Assim $n$ tem duas funções na mesma linha; as cópias precisam de um índice próprio.'}]}
  ]}
]},

/* ============================================================ two cosines */
{ id:'m6-ex-cos', module:'M6', nav:'Exemplo resolvido · dois cossenos', title:'Levando uma Frequência ao Intervalo Principal', src:'pp. 70–71',
  objective:'Levar duas frequências fora do intervalo para um único período antes de posicionar os impulsos.',
  keywords:'exemplo resolvido dois cossenos 5pi/3 7pi/4 levar frequência ao intervalo pi/3 pi/4 mesmas amostras', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Exemplo resolvido', src:'pp. 70–71'},
  {t:'title', text:'Levando uma Frequência ao Intervalo Principal'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$2\\cos(5\\pi n/3)$ sobre uma curva rápida','as mesmas hastes sobre $2\\cos(\\pi t/3)$','$\\cos(7\\pi n/4)$ sobre uma curva rápida','as mesmas hastes sobre $\\cos(\\pi t/4)$']},
      svg:v=>{
      /* each term drawn with a fast guide curve at its given frequency, then
         a slow one at the reduced frequency; the stems never move */
      const f=Math.max(0,Math.min(3,v?v.frame:0));
      const T=[{A:2,w:5*PI/3,r:PI/3,lab:'x_1[n]'},{A:1,w:7*PI/4,r:PI/4,lab:'x_2[n]'}];
      const i=f<1.5?0:1, s=T[i], g=f-2*i;
      const a=AX({xr:[-9,9],yr:[-2.6,2.9],xlabel:'n',ylabel:s.lab,yticksOverride:[-2,-1,1,2],xticksOverride:i===0?[-6,6]:[-8,8]});
      const o=i===0 ? 1-cl(4*(f-1.25)) : cl(4*(f-1.5));
      fade(a,o*(1-cl(g)),()=>a.curve(t=>s.A*Math.cos(s.w*t),{color:C.muted,width:1.3,dash:'4 5',n:3000}));
      fade(a,o*cl(g),()=>a.curve(t=>s.A*Math.cos(s.r*t),{color:C.mid,width:1.8,dash:'7 6',n:1500}));
      fade(a,o,()=>a.stem(D(n=>s.A*Math.cos(s.w*n),-9,9),{color:C.in}));
      return a.svg(); },
      caption:'As curvas tracejadas são guias que passam pelas amostras, não sinais. Cada conjunto de hastes está sobre a curva rápida e sobre a lenta.'}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$x[n]=2\\cos\\!\\left(\\tfrac{5\\pi}{3}n\\right)+\\cos\\!\\left(\\tfrac{7\\pi}{4}n\\right)$. Determine $X(e^{j\\omega})$.<div class="nsep"></div>Em $-\\pi<\\omega\\le\\pi$, os impulsos do primeiro termo ficam em',
      ask:{key:'m6-ex-cos', choices:['$\\pm\\pi/3$','$\\pm5\\pi/3$','$\\pm2\\pi/3$'], answer:0}},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Método', html:'<ol class="steps"><li>Subtraia $2\\pi$ para levar cada frequência a $-\\pi<\\omega\\le\\pi$.</li><li>Aplique o par do cosseno a cada termo.</li></ol>'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', tex:'\\cos\\!\\left(\\tfrac{5\\pi}{3}n\\right)=\\cos\\!\\left(2\\pi n-\\tfrac{\\pi}{3}n\\right)=\\cos\\!\\left(-\\tfrac{\\pi}{3}n\\right)=\\cos\\!\\left(\\tfrac{\\pi}{3}n\\right)', label:'Leve a primeira frequência ao intervalo',
        note:'Escreva $\\tfrac{5\\pi}{3}=2\\pi-\\tfrac{\\pi}{3}$. O termo $2\\pi n$ é um número inteiro de voltas, e o cosseno é par.'}]},
    {t:'reveal', at:3, items:[
      {t:'eq', tex:'\\cos\\!\\left(\\tfrac{7\\pi}{4}n\\right)=\\cos\\!\\left(2\\pi n-\\tfrac{\\pi}{4}n\\right)=\\cos\\!\\left(\\tfrac{\\pi}{4}n\\right)', label:'Leve a segunda frequência ao intervalo',
        note:'Os mesmos dois passos, com $\\tfrac{7\\pi}{4}=2\\pi-\\tfrac{\\pi}{4}$.'}]}
  ]}
]},

{ id:'m6-ex-cos-c', module:'M6', nav:'Dois cossenos · o espectro', title:'Espectro de Raias de Dois Cossenos', src:'pp. 70–71',
  objective:'Posicionar os impulsos de dois cossenos levados ao intervalo, com seus pesos e todas as cópias a cada 2π.',
  keywords:'dois cossenos espectro solução peso 2pi pi impulsos pi/3 pi/4 cópias a cada 2pi real par', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Exemplo resolvido', src:'pp. 70–71'},
  {t:'title', text:'Espectro de Raias de Dois Cossenos'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['os dois termos','$2\\cos(5\\pi n/3)$: peso $2\\pi$','$\\cos(7\\pi n/4)$: peso $\\pi$']},
      svg:v=>{
      const f=Math.max(0,Math.min(2,v?v.frame:0));
      const oA=1-cl(f-1), oB=f<=1 ? 1-f : f-1;
      const a=s3SP([-0.9,8.6],{yticksOverride:[0,PI,2*PI],ytickfmt:piTick});
      fade(a,oA,()=>{ for(const s of [1,-1]) s3train(a,s*PI/3,2*PI,{color:C.in}); });
      fade(a,oB,()=>{ for(const s of [1,-1]) s3train(a,s*PI/4,PI,{color:C.in}); });
      markPeriod(a,7.6);
      return a.svg(); },
      caption:'O espectro em três períodos. As setas altas têm peso $2\\pi$ em $\\pm\\pi/3$, as baixas $\\pi$ em $\\pm\\pi/4$, e cada padrão se repete a cada $2\\pi$.'}
  ], right:[
    {t:'eq', key:true, tex:'\\begin{aligned}X(e^{j\\omega})={}&2\\pi\\sum_{k=-\\infty}^{\\infty}\\Bigl[\\delta\\bigl(\\omega-\\tfrac{\\pi}{3}-2\\pi k\\bigr)+\\delta\\bigl(\\omega+\\tfrac{\\pi}{3}-2\\pi k\\bigr)\\Bigr]\\\\&+\\pi\\sum_{k=-\\infty}^{\\infty}\\Bigl[\\delta\\bigl(\\omega-\\tfrac{\\pi}{4}-2\\pi k\\bigr)+\\delta\\bigl(\\omega+\\tfrac{\\pi}{4}-2\\pi k\\bigr)\\Bigr]\\end{aligned}', label:'Solução',
      note:'O par do cosseno dá peso $\\pi$. A amplitude $2$ do primeiro termo o dobra para $2\\pi$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Verificação', html:'$x[n]$ é real e par, então $X(e^{j\\omega})$ tem de ser real e par. Cada impulso em $+\\omega$ tem um par de mesmo peso em $-\\omega$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'err', head:'Erro comum', html:'Desenhar impulsos só em $\\pm5\\pi/3$ e $\\pm7\\pi/4$. Em $-\\pi<\\omega\\le\\pi$ eles ficam em $\\pm\\pi/3$ e $\\pm\\pi/4$, e toda cópia a $2\\pi$ de distância faz parte da resposta.'}]}
  ]}
]},

{ id:'m6-ex-cos-b', module:'M6', nav:'Dois cossenos · o período fundamental', title:'Período Fundamental de Dois Cossenos', src:'p. 71',
  objective:'Aplicar a regra do período fundamental em tempo discreto a dois cossenos e à sua soma.',
  keywords:'período fundamental tempo discreto N0 = 2pi m / omega0 menor inteiro m MMC LCM 6 8 24 racional', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Exemplo resolvido', src:'p. 71'},
  {t:'title', text:'Período Fundamental de Dois Cossenos'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$x_1[n]=2\\cos(5\\pi n/3)$: $N_0=6$','$x_2[n]=\\cos(7\\pi n/4)$: $N_0=8$','$x[n]=x_1[n]+x_2[n]$: $N_0=24$']},
      svg:v=>{
      const f=Math.max(0,Math.min(2,v?v.frame:0));
      const x1=n=>2*Math.cos(5*PI*n/3), x2=n=>Math.cos(7*PI*n/4);
      const S=[[x1,6,'x_1[n]'],[x2,8,'x_2[n]'],[n=>x1(n)+x2(n),24,'x[n]']];
      const o=[1-cl(f), cl(f)*(1-cl(f-1)), cl(f-1)];
      const a=AX({xr:[-3,27],yr:[-3.4,4.4],xlabel:'n',ylabel:S[Math.round(f)][2],yticksOverride:[-3,-2,-1,1,2,3],xticksOverride:Math.round(f)===1?[8,16,24]:[6,12,18,24]});
      S.forEach(([g,N],i)=>fade(a,o[i],()=>{
        a.stem(D(g,-3,27),{color:C.in});
        a.span(0,N,3.75,'N_0='+N,{tex:true,color:C.coral}); }));
      return a.svg(); },
      caption:'Cada termo se repete com seu próprio período. A soma só se repete quando os dois termos se repetem, depois de $24$ amostras e não antes.'}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'O mesmo $x[n]=2\\cos\\!\\left(\\tfrac{5\\pi}{3}n\\right)+\\cos\\!\\left(\\tfrac{7\\pi}{4}n\\right)$.<div class="nsep"></div>Qual é seu período fundamental?',
      ask:{key:'m6-ex-cos-b', choices:['$24$','$48$','$14$'], answer:0}},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'N_0=\\frac{2\\pi}{\\omega_0}\\,m', label:'Período fundamental, tempo discreto',
        note:'$m$ é o menor inteiro positivo que torna $N_0$ inteiro. Esse $m$ não existe quando $\\omega_0/2\\pi$ é irracional.'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', tex:'\\begin{aligned}\\omega_0=\\tfrac{5\\pi}{3}:&\\quad\\tfrac{2\\pi}{\\omega_0}=\\tfrac{6}{5},\\;\\;m=5,\\;\\;N_0=6\\\\\\omega_0=\\tfrac{7\\pi}{4}:&\\quad\\tfrac{2\\pi}{\\omega_0}=\\tfrac{8}{7},\\;\\;m=7,\\;\\;N_0=8\\end{aligned}', label:'Cada termo'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'ok', head:'Solução', html:'A soma se repete quando os dois termos se repetem, em $\\operatorname{LCM}(6,8)=24$. Como $24/6=4$ e $24/8=3$ não têm fator comum, nada menor funciona.<span class="val"><b>$N_0=24$</b><small>período fundamental</small></span>'}]}
  ]}
]},

/* ============================================================ closing the section */
realGallery({ id:'m6-real-periodic', nav:'Sequências periódicas ao nosso redor',
  title:'Sequências Periódicas ao Nosso Redor', eyebrow:'Módulo 6 · Sequências periódicas', src:'pp. 68–71',
  objective:'Ver registros do dia a dia que se repetem e cujos espectros são trens de impulsos.',
  keywords:'exemplos carga elétrica horária metrônomo trem de cliques tom amostrado luz piscando sequência periódica espectro de impulsos',
  figs:[
    [()=>{ const a=P.Axes(EXO({xr:[-1,49],yr:[0,1.9],xlabel:'n\\;(\\text{h})',ylabel:'P[n]\\;(\\text{kW})',xstep:12}));
      a.stem(D(n=>1+0.6*Math.cos(2*PI*(n-19)/24),0,48),{color:C.in,r:2.6});
      return a.svg(); }, 'A carga elétrica de uma casa, lida a cada hora: $P[n]=1+0.6\\cos(2\\pi(n-19)/24)$ kW, período $N=24$.'],
    [()=>{ const a=P.Axes(EXO({xr:[-1,31],yr:[0,1.35],xlabel:'n\\;(0.1\\,\\text{s})',ylabel:'m[n]\\;(\\text{V})',xstep:5,yticksOverride:[0,1]}));
      a.stem(D(n=>s3imp(n,5),0,30),{color:C.in,r:3});
      return a.svg(); }, 'Um metrônomo a $120$ batidas por minuto, amostrado a cada $0.1$ s: $m[n]=\\sum_{k}\\delta[n-5k]$ V, período $N=5$.'],
    [()=>{ const a=P.Axes(EXO({xr:[-1,25],yr:[-0.7,0.7],xlabel:'n\\;(0.125\\,\\text{ms})',ylabel:'v[n]\\;(\\text{V})',xstep:8,yticksOverride:[-0.5,0,0.5]}));
      a.stem(D(n=>0.5*Math.cos(PI*n/4),0,24),{color:C.in,r:3});
      return a.svg(); }, 'Um tom de $1$ kHz amostrado a $8$ kHz: $v[n]=0.5\\cos(\\pi n/4)$ V, período $N=8$.'],
    [()=>{ const a=P.Axes(EXO({xr:[0,2],yr:[-0.2,1.35],xlabel:'t\\;(\\text{s})',ylabel:'b(t)\\;(\\text{W})',xstep:0.5,yticksOverride:[0,1]}));
      a.curve(t=>((t%0.5)+0.5)%0.5<0.2?1:0,{color:C.in,n:2400});
      return a.svg(); }, 'Uma luz de bicicleta piscando duas vezes por segundo: $b(t)=1$ W nos primeiros $0.2$ s de cada $0.5$ s.']
  ],
  notes:[
    {t:'note', kind:'def', head:'Ele se repete', html:'Cada registro se repete com um período fixo: $N$ amostras para uma sequência, $T$ segundos para a luz. Seu espectro é um trem de impulsos, espaçados de $2\\pi/N$ para uma sequência.'},
    {t:'note', kind:'warn', head:'Por que isso importa', html:'O espaçamento dos impulsos dá o período. Seus pesos, $2\\pi a_k$, dão a forma de um período.'}
  ]}),

labScene({ id:'m6-lab-i3', lab:'I3', nav:'Sequências periódicas', title:'Sequências Periódicas e Seus Espectros de Impulsos', src:'pp. 68–71',
  objective:'Escolher uma sequência periódica, ler seus pesos dos impulsos 2π a_k em 2πk/N e levar uma frequência a um único período.',
  keywords:'laboratório sequência periódica exponencial complexa cosseno onda quadrada trem de impulsos pesos dos impulsos 2 pi a_k levar frequência ao intervalo período' }),

codeScene({ id:'m6-code-periodic', nav:'Sequências periódicas', title:'Sequências Periódicas em Código', src:'pp. 68–71', eyebrow:'Sequências periódicas em código',
  objective:'Calcular os pesos dos impulsos de sequências periódicas em MATLAB e em Python, e prever cada resultado antes de executá-lo.',
  keywords:'código matlab python sequência periódica pesos dos impulsos onda quadrada trem de impulsos levar frequência ao intervalo período fundamental executar' }),


/* </m6-s3> */

/* <m6-s4> ============================================ 6.4 properties */

/* ============================================================ linearity and time shift */
{ id:'m6-props-1', module:'M6', nav:'Propriedades · linearidade, deslocamento no tempo', title:'Linearidade e Deslocamento no Tempo', src:'p. 72',
  objective:'Enunciar a linearidade e demonstrar a propriedade de deslocamento no tempo por uma mudança de índice.',
  keywords:'linearidade deslocamento no tempo atraso fase linear e^{-j omega n0} magnitude inalterada demonstração mudança de índice', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Propriedades', src:'p. 72'},
  {t:'title', text:'Linearidade e Deslocamento no Tempo'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'n0', label:'$n_0$', min:-3, max:3, step:1, v:2, show:v=>'$'+v+'$'}]},
      svg:v=>{
      const n0=v?v.n0:2;
      const a=s4AX({yr:[-4.9,6.2],ylabel:'\\angle X(e^{j\\omega})\\;(\\text{rad})',yticksOverride:[-PI,0,PI],ytickfmt:piTick,xtickfmt:wPi});
      a.curve(w=>s4wrap(geoPh(w,0.5)),{color:C.in,dash:'9 6',n:3000});
      a.curve(w=>s4wrap(geoPh(w,0.5)-n0*w),{color:C.out,n:6000});
      markPeriod(a,4.7);
      return a.svg(); },
      caption:'A fase de $x[n]=(0.5)^{n}u[n]$ e do seu atraso $x[n-n_0]$. O atraso soma $-\\omega n_0$, rebatido para $(-\\pi,\\pi]$; a magnitude não muda.'},
    {t:'legend', items:[['in','$\\angle X(e^{j\\omega})$',true],['out','$\\angle X(e^{j\\omega})-\\omega n_0$']]}
  ], right:[
    {t:'eq', tex:'a\\,x_1[n]+b\\,x_2[n]\\;\\longleftrightarrow\\;a\\,X_1(e^{j\\omega})+b\\,X_2(e^{j\\omega})', label:'Linearidade',
      note:'A equação de análise é uma soma, e uma soma é linear.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\sum_{n}x[n-n_0]\\,e^{-j\\omega n}=\\sum_{m}x[m]\\,e^{-j\\omega(m+n_0)}=e^{-j\\omega n_0}X(e^{j\\omega})', label:'Faça $m=n-n_0$',
        note:'$m$ percorre todos os inteiros quando $n$ percorre, então os limites não mudam.'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', key:true, tex:'x[n-n_0]\\;\\longleftrightarrow\\;e^{-j\\omega n_0}X(e^{j\\omega})', label:'Deslocamento no tempo',
        note:'$|e^{-j\\omega n_0}|=1$, então $|X|$ não muda. A fase ganha $-\\omega n_0$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x[n]\\leftrightarrow X(e^{j\\omega})$ e $y[n]=x[n-2]$.<div class="nsep"></div>Quanto vale $\\angle Y(e^{j0.5})-\\angle X(e^{j0.5})$?',
        ask:{key:'m6-props-1', choices:['$-1$ rad','$+1$ rad','$0$'], answer:0,
          why:'O atraso soma $-\\omega n_0=-0.5\\cdot2=-1$ rad em $\\omega=0.5$.'}}]}
  ]}
]},

/* ============================================================ frequency shift */
{ id:'m6-props-1-b', module:'M6', nav:'Propriedades · deslocamento na frequência', title:'Deslocamento na Frequência', src:'p. 72',
  objective:'Demonstrar a propriedade de deslocamento na frequência e ver um espectro deslocado dar a volta no período.',
  keywords:'deslocamento na frequência modulação e^{j omega0 n} X(e^{j(omega-omega0)}) periódico volta (-1)^n', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Propriedades', src:'p. 72'},
  {t:'title', text:'Deslocamento na Frequência'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'k', label:'$\\omega_0/\\pi$', min:-1, max:1, step:0.25, v:0.5, show:v=>'$'+v+'$'}]},
      svg:v=>{
      const w0=(v?v.k:0.5)*PI;
      const a=s4AX({yr:[-0.35,3.6],ylabel:'|X(e^{j\\omega})|',yticksOverride:[0,1,2]});
      a.curve(w=>geoMag(w,0.5),{color:C.in,dash:'9 6',n:3000});
      a.curve(w=>geoMag(w-w0,0.5),{color:C.out,n:3000});
      markPeriod(a,2.45);
      return a.svg(); },
      caption:'A magnitude de $(0.5)^{n}u[n]$, e depois da multiplicação por $e^{j\\omega_0n}$. Cada cópia se desloca de $\\omega_0$.'},
    {t:'legend', items:[['in','$|X(e^{j\\omega})|$',true],['out','$|X(e^{j(\\omega-\\omega_0)})|$']]}
  ], right:[
    {t:'eq', key:true, tex:'e^{j\\omega_0 n}x[n]\\;\\longleftrightarrow\\;X\\bigl(e^{j(\\omega-\\omega_0)}\\bigr)', label:'Deslocamento na frequência',
      note:'O fator é $e^{+j\\omega_0n}$, uma sequência de frequência fixa $\\omega_0$.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\sum_{n}e^{j\\omega_0n}x[n]\\,e^{-j\\omega n}=\\sum_{n}x[n]\\,e^{-j(\\omega-\\omega_0)n}=X\\bigl(e^{j(\\omega-\\omega_0)}\\bigr)', label:'Demonstração',
        note:'Junte as duas exponenciais. O resultado é a soma de análise em $\\omega-\\omega_0$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'warn', head:'O deslocamento dá a volta', html:'Um pico empurrado além de $\\omega=\\pi$ volta a entrar em $-\\pi$, porque o espectro se repete a cada $2\\pi$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$|X(e^{j\\omega})|$ é máximo em $\\omega=0$ em $-\\pi<\\omega\\le\\pi$, e $y[n]=(-1)^{n}x[n]$.<div class="nsep"></div>Onde $|Y(e^{j\\omega})|$ é máximo nesse período?',
        ask:{key:'m6-props-1-b', choices:['$\\omega=\\pi$','$\\omega=0$','$\\omega=\\pi/2$'], answer:0,
          why:'$(-1)^{n}=e^{j\\pi n}$, então o pico se desloca de $\\omega_0=\\pi$.'}}]}
  ]}
]},

/* ============================================================ conjugation and symmetry */
{ id:'m6-props-2', module:'M6', nav:'Propriedades · conjugação e simetria', title:'Conjugação e Simetria Espectral', src:'pp. 72–73',
  objective:'Enunciar a propriedade de conjugação e deduzir a simetria da transformada de uma sequência real.',
  keywords:'conjugação simetria conjugada sequência real parte real par parte imaginária ímpar magnitude fase meio período', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Propriedades', src:'pp. 72–73'},
  {t:'title', text:'Conjugação e Simetria Espectral'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=s4AX({yr:[-0.9,3.6],ylabel:'\\text{espectro}',yticksOverride:[-0.5,0,1,2],ytickfmt:v=>String(v),xtickfmt:wPi});
      a.curve(w=>(1-0.5*Math.cos(w))/(1-Math.cos(w)+0.25),{color:C.in,n:3000});
      a.curve(w=>-0.5*Math.sin(w)/(1-Math.cos(w)+0.25),{color:C.mid,n:3000});
      markPeriod(a,2.45);
      return a.svg(); },
      caption:'A transformada da sequência real $(0.5)^{n}u[n]$. Sua parte real é par em $\\omega$ e sua parte imaginária é ímpar, em torno de $0$ e de cada múltiplo de $2\\pi$.'},
    {t:'legend', items:[['in','$\\operatorname{Re}\\{X(e^{j\\omega})\\}$'],['mid','$\\operatorname{Im}\\{X(e^{j\\omega})\\}$']]}
  ], right:[
    {t:'eq', tex:'x^{*}[n]\\;\\longleftrightarrow\\;X^{*}(e^{-j\\omega})', label:'Conjugação',
      note:'Conjugar a soma de análise troca o sinal algébrico de $j$ em cada termo.'},
    {t:'reveal', at:1, items:[
      {t:'eq', key:true, tex:'x[n]\\ \\text{real}\\quad\\Longrightarrow\\quad X(e^{-j\\omega})=X^{*}(e^{j\\omega})', label:'Simetria conjugada',
        note:'Faça $x^{*}=x$. Assim $\\operatorname{Re}\\{X\\}$ e $|X|$ são pares; $\\operatorname{Im}\\{X\\}$ e $\\angle X$ são ímpares.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'ok', head:'Meio período basta', html:'Para uma sequência real, os valores em $0\\le\\omega\\le\\pi$ determinam os valores em $-\\pi\\le\\omega<0$. Uma sequência complexa precisa do período inteiro.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x[n]$ é real e $X(e^{j0.4})=1.2-0.5j$.<div class="nsep"></div>Quanto vale $X\\bigl(e^{j(2\\pi-0.4)}\\bigr)$?',
        ask:{key:'m6-props-2', choices:['$1.2+0.5j$','$1.2-0.5j$','$-1.2+0.5j$'], answer:0,
          why:'O período o torna $X(e^{-j0.4})$, e a simetria conjugada torna isso $X^{*}(e^{j0.4})$.'}}]}
  ]}
]},

/* ============================================================ time reversal */
{ id:'m6-props-2-b', module:'M6', nav:'Propriedades · reflexão no tempo', title:'Reflexão no Tempo', src:'pp. 72–73',
  objective:'Demonstrar a propriedade de reflexão no tempo e ler o que ela faz com a magnitude e a fase.',
  keywords:'reflexão no tempo x[-n] X(e^{-j omega}) espelho mudança de índice sequência real fase com sinal trocado', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Propriedades', src:'pp. 72–73'},
  {t:'title', text:'Reflexão no Tempo'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$x[n]=(0.5)^{n}u[n]$','$x[-n]$']},
      svg:v=>{
      const f=cl(v?v.frame:0);
      const a=AX({xr:[-8.5,8.5],yr:[-0.2,1.3],xlabel:'n',ylabel:'\\text{valor}',yticksOverride:[0,0.5,1],ytickfmt:v=>String(v),xtarget:9});
      fade(a,1-f,()=>a.stem(D(n=>bGeoS4(n,0.5),-8,8),{color:C.in}));
      fade(a,f,()=>a.stem(D(n=>bGeoS4(-n,0.5),-8,8),{color:C.out}));
      return a.svg(); },
      caption:'Uma sequência unilateral e sua reflexão. Cada amostra mantém seu valor e passa de $n$ para $-n$.'}
  ], right:[
    {t:'eq', tex:'\\sum_{n}x[-n]\\,e^{-j\\omega n}=\\sum_{m}x[m]\\,e^{-j(-\\omega)m}=X(e^{-j\\omega})', label:'Faça $m=-n$',
      note:'$m$ percorre todos os inteiros quando $n$ percorre, então esta é a soma de análise em $-\\omega$.'},
    {t:'reveal', at:1, items:[
      {t:'eq', key:true, tex:'x[-n]\\;\\longleftrightarrow\\;X(e^{-j\\omega})', label:'Reflexão no tempo',
        note:'Para $x$ real, $X(e^{-j\\omega})=X^{*}(e^{j\\omega})$: a magnitude se mantém e a fase troca de sinal algébrico.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'warn', head:'Uma sequência par', html:'Se $x[-n]=x[n]$, a reflexão não muda nada, então $X(e^{-j\\omega})=X(e^{j\\omega})$: a transformada é par em $\\omega$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x[n]=\\delta[n]+2\\delta[n-1]$, então $X(e^{j\\omega})=1+2e^{-j\\omega}$.<div class="nsep"></div>Qual é a transformada de $x[-n]$?',
        ask:{key:'m6-props-2-b', choices:['$1+2e^{j\\omega}$','$1+2e^{-j\\omega}$','$1-2e^{-j\\omega}$'], answer:0,
          why:'$x[-n]=\\delta[n]+2\\delta[n+1]$, cuja transformada é $X(e^{-j\\omega})$.'}}]}
  ]}
]},

/* ============================================================ even and odd parts */
{ id:'m6-props-evenodd', module:'M6', nav:'Propriedades · partes par e ímpar', title:'Partes Par e Ímpar', src:'p. 73',
  objective:'Relacionar as partes par e ímpar de uma sequência real com as partes real e imaginária de sua transformada.',
  keywords:'par ímpar decomposição sequência real par transformada real real ímpar puramente imaginária Ev Od parte real parte imaginária', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Propriedades', src:'p. 73'},
  {t:'title', text:'Partes Par e Ímpar'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$x[n]=(0.6)^{n}u[n]$','$\\Ev\\{x[n]\\}$','$\\Od\\{x[n]\\}$']},
      svg:v=>{
      const f=v?v.frame:0, x=n=>bGeoS4(n,0.6);
      const a=AX({xr:[-8.5,8.5],yr:[-0.65,1.3],xlabel:'n',ylabel:'\\text{valor}',yticksOverride:[-0.5,0,0.5,1],ytickfmt:v=>String(v),xtarget:9});
      fade(a,1-cl(f),()=>a.stem(D(x,-8,8),{color:C.in}));
      fade(a,cl(f)*(1-cl(f-1)),()=>a.stem(D(n=>0.5*(x(n)+x(-n)),-8,8),{color:C.mid}));
      fade(a,cl(f-1),()=>a.stem(D(n=>0.5*(x(n)-x(-n)),-8,8),{color:C.out}));
      return a.svg(); },
      caption:'Uma sequência unilateral e as duas partes em que ela se divide. A parte par vale $1$ em $n=0$, onde as duas metades se encontram; a parte ímpar vale $0$ ali.'}
  ], right:[
    {t:'eq', key:true, tex:'\\begin{aligned}\\Ev\\{x[n]\\}&\\;\\longleftrightarrow\\;\\operatorname{Re}\\{X(e^{j\\omega})\\}\\\\\\Od\\{x[n]\\}&\\;\\longleftrightarrow\\;j\\operatorname{Im}\\{X(e^{j\\omega})\\}\\end{aligned}', label:'Para $x$ real'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\Ev\\{x\\}=\\tfrac12\\bigl(x[n]+x[-n]\\bigr)\\;\\longleftrightarrow\\;\\tfrac12\\bigl[X+X^{*}\\bigr]=\\operatorname{Re}\\{X\\}', label:'Demonstração',
        note:'A linearidade e a reflexão no tempo dão $\\tfrac12[X(e^{j\\omega})+X(e^{-j\\omega})]$, e um $x$ real tem $X(e^{-j\\omega})=X^{*}(e^{j\\omega})$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'ok', head:'Dois casos especiais', html:'Uma sequência real e par tem transformada real e par. Uma sequência real e ímpar tem transformada imaginária e ímpar.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x[n]=\\delta[n+1]-\\delta[n-1]$, que é real e ímpar.<div class="nsep"></div>Quanto vale $X(e^{j\\pi/2})$?',
        ask:{key:'m6-props-evenodd', choices:['$2j$','$2$','$0$'], answer:0,
          why:'$X(e^{j\\omega})=e^{j\\omega}-e^{-j\\omega}=2j\\sin\\omega$, que vale $2j$ em $\\omega=\\pi/2$.'}}]}
  ]}
]},

{ id:'m6-props-evenodd-b', module:'M6', nav:'Exemplo resolvido · parte par', title:'Parte Par de uma Sequência Unilateral', src:'p. 73',
  objective:'Calcular termo a termo a transformada da parte par de a^n u[n] e recuperar a parte real de sua transformada.',
  keywords:'exemplo resolvido parte par a^n u[n] a^{|n|} delta sobreposição parte real 1 - a cos omega', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Exemplo resolvido', src:'p. 73'},
  {t:'title', text:'Parte Par de uma Sequência Unilateral'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=s4AX({yr:[-0.4,3.4],ylabel:'\\operatorname{Re}\\{X(e^{j\\omega})\\}',yticksOverride:[0,0.625,2.5],ytickfmt:v=>String(v),pad:{l:P.labelScale()>1?70:52,r:24,t:20,b:34}});
      a.curve(w=>(1-0.6*Math.cos(w))/(1-1.2*Math.cos(w)+0.36),{color:C.mid,n:3000});
      markPeriod(a,2.95);
      return a.svg(); },
      caption:'$\\operatorname{Re}\\{X(e^{j\\omega})\\}$ para $a=0.6$: par em $\\omega$, $2.5$ em $\\omega=0$ e $0.625$ em $\\omega=\\pm\\pi$.'}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$x[n]=a^{n}u[n]$, $0<a<1$, então $X(e^{j\\omega})=1/(1-ae^{-j\\omega})$. Determine a transformada de $\\Ev\\{x\\}$.<div class="nsep"></div>Quanto vale $\\Ev\\{x[n]\\}$ em $n=0$?',
      ask:{key:'m6-props-evenodd-b', choices:['$1$','$\\tfrac12$','$2$'], answer:0}},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\Ev\\{x[n]\\}=\\tfrac12\\bigl(a^{n}u[n]+a^{-n}u[-n]\\bigr)=\\tfrac12a^{|n|}+\\tfrac12\\delta[n]', label:'Parte par',
        note:'As duas metades se sobrepõem em $n=0$, onde a soma é $\\tfrac12+\\tfrac12=1$.'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', tex:'\\tfrac12\\cdot\\frac{1-a^{2}}{1-2a\\cos\\omega+a^{2}}+\\tfrac12=\\frac{(1-a^{2})+(1-2a\\cos\\omega+a^{2})}{2\\,(1-2a\\cos\\omega+a^{2})}', label:'Transformada termo a termo',
        note:'Use $a^{|n|}\\leftrightarrow(1-a^{2})/(1-2a\\cos\\omega+a^{2})$ e $\\delta[n]\\leftrightarrow1$.'}]},
    {t:'reveal', at:3, items:[
      {t:'eq', key:true, tex:'\\frac{2-2a\\cos\\omega}{2\\,(1-2a\\cos\\omega+a^{2})}=\\frac{1-a\\cos\\omega}{1-2a\\cos\\omega+a^{2}}=\\operatorname{Re}\\{X(e^{j\\omega})\\}', label:'Solução',
        note:'Verificação: em $\\omega=0$ os dois lados valem $1/(1-a)$.'}]}
  ]}
]},

/* ============================================================ time expansion */
{ id:'m6-expansion', module:'M6', nav:'Propriedades · expansão no tempo', title:'Expansão no Tempo', src:'p. 72',
  objective:'Definir a expansão no tempo de uma sequência e demonstrar sua propriedade por uma mudança de índice.',
  keywords:'expansão no tempo x_(k)[n] inserção de zeros X(e^{jk omega}) demonstração mudança de índice', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Propriedades', src:'p. 72'},
  {t:'title', text:'Expansão no Tempo'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$y[n]$','$y_{(2)}[n]$','$y_{(3)}[n]$']},
      svg:v=>{
      const f=v?v.frame:0, y=n=>(n>=0&&n<=4)?1:0, yk=(n,k)=>(n%k===0)?y(n/k):0;
      const a=AX({xr:[-1.5,13.5],yr:[-0.2,1.3],xlabel:'n',ylabel:'\\text{valor}',yticksOverride:[0,1],xtarget:8});
      fade(a,1-cl(f),()=>a.stem(D(n=>yk(n,1),-1,13),{color:C.in}));
      fade(a,cl(f)*(1-cl(f-1)),()=>a.stem(D(n=>yk(n,2),-1,13),{color:C.mid}));
      fade(a,cl(f-1),()=>a.stem(D(n=>yk(n,3),-1,13),{color:C.out}));
      return a.svg(); },
      caption:'O pulso de cinco pontos $y[n]$ e suas expansões por $k=2$ e $k=3$. Os mesmos cinco valores, com $k-1$ zeros entre cada par.'}
  ], right:[
    {t:'note', kind:'def', head:'Expansão por $k$', html:'Para um inteiro $k\\ge1$, {{sym:expan|$x_{(k)}[n]$}} é $x[n/k]$ quando $n$ é múltiplo de $k$, e $0$ caso contrário.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\sum_{n}x_{(k)}[n]\\,e^{-j\\omega n}=\\sum_{r}x[r]\\,e^{-j\\omega kr}=X\\bigl(e^{jk\\omega}\\bigr)', label:'Faça $n=rk$',
        note:'Só $n=rk$ contribui, e ali $x_{(k)}[rk]=x[r]$.'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', key:true, tex:'x_{(k)}[n]\\;\\longleftrightarrow\\;X\\bigl(e^{jk\\omega}\\bigr)', label:'Expansão no tempo'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x[n]=1$ em $0\\le n\\le2$ e $0$ nos demais pontos.<div class="nsep"></div>Onde fica a última amostra não nula de $x_{(2)}[n]$?',
        ask:{key:'m6-expansion', choices:['$n=4$','$n=5$','$n=2$'], answer:0,
          why:'A amostra $x[2]$ passa para $n=2\\cdot2=4$.'}}]}
  ]}
]},

{ id:'m6-expansion-c', module:'M6', nav:'Expansão no tempo · o espectro', title:'A Expansão Comprime o Espectro', src:'p. 72',
  objective:'Ler o período da transformada de uma sequência expandida na sua fórmula e na sua figura.',
  keywords:'expansão no tempo espectro período 2 pi / k cópias comprimido energia inalterada altura', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Propriedades', src:'p. 72'},
  {t:'title', text:'A Expansão Comprime o Espectro'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$k=1$: período $2\\pi$','$k=2$: período $\\pi$','$k=3$: período $2\\pi/3$']},
      svg:v=>{
      const f=v?v.frame:0;
      const a=s4AX({yr:[-0.6,7.0],ylabel:'|Y_{(k)}(e^{j\\omega})|',yticksOverride:[0,1,5]});
      [[1,C.in,1-cl(f)],[2,C.mid,cl(f)*(1-cl(f-1))],[3,C.out,cl(f-1)]].forEach(([k,col,o])=>fade(a,o,()=>
        a.curve(w=>Math.abs(dirich(wrap(k*w),2)),{color:col,n:9000})));
      markPeriod(a,6.0);
      return a.svg(); },
      caption:'$|Y_{(k)}(e^{j\\omega})|=|Y(e^{jk\\omega})|$ para o pulso de cinco pontos. Cada pico tem altura $5$, e um período de $2\\pi$ contém $k$ cópias.'}
  ], right:[
    {t:'eq', tex:'X\\bigl(e^{jk(\\omega+2\\pi/k)}\\bigr)=X\\bigl(e^{jk\\omega+j2\\pi}\\bigr)=X\\bigl(e^{jk\\omega}\\bigr)', label:'Período $2\\pi/k$',
      note:'Assim $X(e^{jk\\omega})$ se repete a cada $2\\pi/k$: o eixo da frequência é comprimido por $k$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'ok', head:'Mesma altura, mesma energia', html:'Os zeros inseridos não somam energia, então $x_{(k)}$ tem a energia de $x$. Cada cópia mantém a altura do pico original.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$X(e^{j\\omega})$ tem um pico em $-\\pi<\\omega\\le\\pi$, em $\\omega=0$.<div class="nsep"></div>Quantos picos a transformada de $x_{(4)}[n]$ tem nesse período?',
        ask:{key:'m6-expansion-c', choices:['$4$','$1$','$2$'], answer:0,
          why:'Os picos ficam nos múltiplos de $2\\pi/4$: $-\\pi/2$, $0$, $\\pi/2$ e $\\pi$.'}}]}
  ]}
]},

{ id:'m6-expansion-b', module:'M6', nav:'Exemplo resolvido · uma expansão', title:'Exemplo de Expansão no Tempo', src:'p. 72',
  objective:'Construir uma transformada a partir de um pulso com um deslocamento, uma expansão e uma soma ponderada.',
  keywords:'exemplo resolvido pulso de cinco pontos deslocar expandir construir sin(5 omega)/sin(omega) 15', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Exemplo resolvido', src:'p. 72'},
  {t:'title', text:'Exemplo de Expansão no Tempo'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$|G(e^{j\\omega})|$','$|Y_{(2)}(e^{j\\omega})|$','$|X(e^{j\\omega})|$']},
      svg:v=>{
      const f=v?v.frame:0;
      const a=s4AX({yr:[-1.2,20.5],ylabel:'\\text{magnitude}',yticksOverride:[0,5,15]});
      fade(a,1-cl(f),()=>a.curve(w=>Math.abs(dirich(wrap(w),2)),{color:C.in,n:6000}));
      fade(a,cl(f)*(1-cl(f-1)),()=>a.curve(w=>Math.abs(dirich(wrap(2*w),2)),{color:C.mid,n:9000}));
      fade(a,cl(f-1),()=>a.curve(w=>Math.sqrt(5+4*Math.cos(w))*Math.abs(dirich(wrap(2*w),2)),{color:C.out,n:9000}));
      markPeriod(a,17.6);
      return a.svg(); },
      caption:'O pulso, sua expansão deslocada e a sequência construída. O pico cresce de $5$ para $3\\cdot5=15$ em $\\omega=0$.'}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$g[n]=1$ em $|n|\\le2$ tem $G(e^{j\\omega})=\\sin(5\\omega/2)/\\sin(\\omega/2)$. Sejam $y[n]=g[n-2]$ e $x[n]=y_{(2)}[n]+2y_{(2)}[n-1]$.<div class="nsep"></div>Quanto vale $|X(e^{j0})|$?',
      ask:{key:'m6-expansion-b', choices:['$15$','$5$','$10$'], answer:0}},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Método', html:'<ol class="steps"><li>Desloque $g$ de $2$ e depois expanda por $k=2$.</li><li>Some uma cópia atrasada de $1$, com peso $2$.</li></ol>'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', tex:'\\begin{aligned}Y(e^{j\\omega})&=e^{-j2\\omega}\\,G(e^{j\\omega})\\\\Y_{(2)}(e^{j\\omega})&=Y(e^{j2\\omega})=e^{-j4\\omega}\\,\\frac{\\sin(5\\omega)}{\\sin\\omega}\\end{aligned}', label:'Deslocar, depois expandir'}]},
    {t:'reveal', at:3, items:[
      {t:'eq', key:true, tex:'X(e^{j\\omega})=\\bigl(1+2e^{-j\\omega}\\bigr)\\,e^{-j4\\omega}\\,\\frac{\\sin(5\\omega)}{\\sin\\omega}', label:'Solução',
        note:'Verificação: em $\\omega=0$, $|1+2|\\cdot5=15=5+2\\cdot5$, a soma das amostras.'}]}
  ]}
]},

{ id:'m6-expansion-d', module:'M6', nav:'Expansão · o denominador', title:'Denominador da Transformada do Pulso', src:'p. 72',
  objective:'Distinguir a transformada do pulso da transformada de sua expansão pelo argumento do denominador.',
  keywords:'erro comum denominador sin(omega/2) sin(omega) polo em pi Dirichlet expansão argumento dobrado', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Exemplo resolvido', src:'p. 72'},
  {t:'title', text:'Denominador da Transformada do Pulso'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=nameBelow(s4AX,{yr:[-2.6,8.6],ylabel:'\\text{valor}',yticksOverride:[-1,0,1,5]});
      a.curve(w=>dirich(wrap(w),2),{color:C.in,n:6000});
      a.curve(w=>{ const s=Math.sin(w); return Math.abs(s)<1e-3?NaN:Math.sin(2.5*w)/s; },{color:C.err,dash:'9 6',n:9000});
      markPeriod(a,6.6);
      return a.svg(); },
      caption:'O $G(e^{j\\omega})$ correto vale $1$ em $\\omega=\\pm\\pi$. A forma errada vai ao infinito ali, e nem sequer se repete a cada $2\\pi$.'},
    {t:'legend', items:[['in','$\\dfrac{\\sin(5\\omega/2)}{\\sin(\\omega/2)}$'],['err','$\\dfrac{\\sin(5\\omega/2)}{\\sin\\omega}$',true]]}
  ], right:[
    {t:'note', kind:'err', head:'Erro comum', html:'Escrever $\\sin\\omega$ no denominador põe um polo em $\\omega=\\pi$, onde $G(e^{j\\pi})=1$. Em $\\omega=\\pi/2$ ela dá $-0.7071$, contra o valor correto $-1.0000$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'ok', head:'Onde o argumento dobrou', html:'$\\sin(5\\omega)/\\sin\\omega$ é $G$ com $\\omega$ substituído por $2\\omega$. Ela está certa para $y_{(2)}$ e errada para $g$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$G(e^{j\\omega})=\\dfrac{\\sin(5\\omega/2)}{\\sin(\\omega/2)}$.<div class="nsep"></div>Quanto vale $G(e^{j\\pi})$?',
        ask:{key:'m6-expansion-d', choices:['$1$','$5$','$-1$'], answer:0,
          why:'$\\sin(5\\pi/2)/\\sin(\\pi/2)=1$, e também $\\sum_{n=-2}^{2}(-1)^{n}=1$.'}}]}
  ]}
]},

/* ============================================================ first difference */
{ id:'m6-props-3', module:'M6', nav:'Propriedades · primeira diferença', title:'Primeira Diferença', src:'pp. 72–73',
  objective:'Nomear corretamente a primeira diferença e deduzir sua transformada a partir do deslocamento no tempo.',
  keywords:'primeira diferença diferença não é diferenciação 1 - e^{-j omega} 2|sin(omega/2)| passa-altas', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Propriedades', src:'pp. 72–73'},
  {t:'title', text:'Primeira Diferença'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=s4AX({yr:[-0.3,3.0],ylabel:'|1-e^{-j\\omega}|',yticksOverride:[0,1,2]});
      a.curve(w=>2*Math.abs(Math.sin(w/2)),{color:C.h,n:4000});
      markPeriod(a,2.5);
      return a.svg(); },
      caption:'O fator que uma primeira diferença aplica, $|1-e^{-j\\omega}|=2|\\sin(\\omega/2)|$: nulo em $\\omega=0$ e máximo em $\\omega=\\pm\\pi$.'}
  ], right:[
    {t:'note', kind:'err', head:'Não é uma derivada', html:'$x[n]-x[n-1]$ é a <b>primeira diferença</b>. Uma sequência não tem valores entre $n$ e $n+1$, então não há limite a tomar.'},
    {t:'reveal', at:1, items:[
      {t:'eq', key:true, tex:'x[n]-x[n-1]\\;\\longleftrightarrow\\;\\bigl(1-e^{-j\\omega}\\bigr)X(e^{j\\omega})', label:'Primeira diferença',
        note:'Linearidade e deslocamento no tempo: $x[n-1]\\leftrightarrow e^{-j\\omega}X(e^{j\\omega})$, depois subtraia.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'warn', head:'Leitura', html:'O fator vale $0$ em $\\omega=0$ e $2$ em $\\omega=\\pm\\pi$. Uma primeira diferença remove a média e realça as variações mais rápidas.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$y[n]=x[n]-x[n-1]$ e $X(e^{j\\pi})=0.5$.<div class="nsep"></div>Quanto vale $Y(e^{j\\pi})$?',
        ask:{key:'m6-props-3', choices:['$1$','$0$','$0.5$'], answer:0,
          why:'$1-e^{-j\\pi}=2$, então $Y(e^{j\\pi})=2\\cdot0.5=1$.'}}]}
  ]}
]},

{ id:'m6-props-3-b', module:'M6', nav:'Propriedades · acumulação', title:'Acumulação', src:'pp. 72–73',
  objective:'Enunciar a propriedade de acumulação com seu trem de impulsos e mostrar de onde o trem vem.',
  keywords:'acumulação soma cumulativa trem de impulsos pi X(e^{j0}) convolução com u[n] inverso da primeira diferença', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Propriedades', src:'pp. 72–73'},
  {t:'title', text:'Acumulação'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$x[n]=(0.5)^{n}u[n]$','$\\sum_{m=-\\infty}^{n}x[m]$']},
      svg:v=>{
      const f=cl(v?v.frame:0);
      const a=AX({xr:[-3.5,12.5],yr:[-0.2,2.5],xlabel:'n',ylabel:'\\text{valor}',yticksOverride:[0,1,2],xtarget:8});
      fade(a,1-f,()=>a.stem(D(n=>bGeoS4(n,0.5),-3,12),{color:C.in}));
      fade(a,f,()=>{ a.hline(2,{color:C.muted}); a.stem(D(n=>n<0?0:2-Math.pow(0.5,n),-3,12),{color:C.out}); });
      return a.svg(); },
      caption:'Uma sequência e sua soma cumulativa. A soma se estabiliza em $\\sum_n x[n]=X(e^{j0})=2$, uma constante que a primeira diferença não enxerga.'}
  ], right:[
    {t:'eq', key:true, tex:'\\sum_{m=-\\infty}^{n}x[m]\\;\\longleftrightarrow\\;\\frac{X(e^{j\\omega})}{1-e^{-j\\omega}}+\\pi X(e^{j0})\\sum_{k=-\\infty}^{\\infty}\\delta(\\omega-2\\pi k)', label:'Acumulação'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\sum_{m=-\\infty}^{n}x[m]=x[n]*u[n],\\qquad u[n]\\;\\longleftrightarrow\\;\\frac{1}{1-e^{-j\\omega}}+\\pi\\sum_{k}\\delta(\\omega-2\\pi k)', label:'Demonstração',
        note:'As transformadas de uma convolução se multiplicam (Seção 6.5). Cada impulso retém só $X(e^{j2\\pi k})=X(e^{j0})$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'warn', head:'Mantenha o trem de impulsos', html:'A soma cumulativa se estabiliza em $X(e^{j0})=\\sum_n x[n]$. Uma constante tem um impulso em cada múltiplo de $2\\pi$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x[n]=(0.75)^{n}u[n]$.<div class="nsep"></div>Qual peso tem cada impulso na transformada de sua soma cumulativa?',
        ask:{key:'m6-props-3-b', choices:['$4\\pi$','$\\pi$','$4$'], answer:0,
          why:'$X(e^{j0})=1/(1-0.75)=4$, então $\\pi X(e^{j0})=4\\pi$.'}}]}
  ]}
]},

{ id:'m6-props-3-c', module:'M6', nav:'Propriedades · diferenciação na frequência', title:'Diferenciação na Frequência', src:'pp. 72–73',
  objective:'Demonstrar a propriedade de diferenciação na frequência e usá-la para calcular a transformada de n a^n u[n].',
  keywords:'diferenciação na frequência n x[n] j dX/domega derivada omega contínuo n a^n u[n] fator repetido', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Propriedades', src:'pp. 72–73'},
  {t:'title', text:'Diferenciação na Frequência'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$(0.7)^{n}u[n]$','$n\\,(0.7)^{n}u[n]$']},
      svg:v=>{
      const f=cl(v?v.frame:0);
      const a=AX({xr:[-2.5,14.5],yr:[-0.15,1.3],xlabel:'n',ylabel:'\\text{valor}',yticksOverride:[0,0.5,1],ytickfmt:v=>String(v),xtarget:8});
      fade(a,1-f,()=>a.stem(D(n=>bGeoS4(n,0.7),-2,14),{color:C.in}));
      fade(a,f,()=>a.stem(D(n=>n*bGeoS4(n,0.7),-2,14),{color:C.out}));
      return a.svg(); },
      caption:'Multiplicar por $n$ zera a amostra em $n=0$ e eleva as seguintes.'}
  ], right:[
    {t:'eq', tex:'\\frac{\\d X(e^{j\\omega})}{\\d\\omega}=\\sum_{n}(-jn)\\,x[n]\\,e^{-j\\omega n}', label:'Derive a soma de análise',
      note:'Só $e^{-j\\omega n}$ depende de $\\omega$, e $\\omega$ é contínuo: é uma derivada de fato.'},
    {t:'reveal', at:1, items:[
      {t:'eq', key:true, tex:'n\\,x[n]\\;\\longleftrightarrow\\;j\\,\\frac{\\d X(e^{j\\omega})}{\\d\\omega}', label:'Diferenciação na frequência'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', tex:'n\\,a^{n}u[n]\\;\\longleftrightarrow\\;j\\cdot\\frac{-jae^{-j\\omega}}{(1-ae^{-j\\omega})^{2}}=\\frac{ae^{-j\\omega}}{(1-ae^{-j\\omega})^{2}}', label:'Aplique a $a^{n}u[n]$',
        note:'Multiplique por $j$, já que $j\\cdot(-j)=1$, e derive $1/(1-ae^{-j\\omega})$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x[n]=n\\,(0.5)^{n}u[n]$.<div class="nsep"></div>Quanto vale $X(e^{j0})$?',
        ask:{key:'m6-props-3-c', choices:['$2$','$1$','$4$'], answer:0,
          why:'$a/(1-a)^{2}=0.5/0.25=2$, e também $\\sum_n n\\,(0.5)^{n}=2$.'}}]}
  ]}
]},

/* ============================================================ Parseval */
{ id:'m6-parseval', module:'M6', nav:'Parseval', title:'Relação de Parseval', src:'p. 73',
  objective:'Demonstrar a relação de Parseval para a TFTD e fixar seu intervalo de integração e seu fator.',
  keywords:'parseval energia espectro de densidade |X|^2 um período 1/2pi demonstração troca soma integral', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Propriedades', src:'p. 73'},
  {t:'title', text:'Relação de Parseval'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=s4AX({yr:[-0.5,5.6],ylabel:'|X(e^{j\\omega})|^{2}',yticksOverride:[0,1,2,3,4]});
      a.area(w=>geoMag(w,0.5)**2,-PI,PI,{color:C.in+'29',n:900});
      a.curve(w=>geoMag(w,0.5)**2,{color:C.in,n:4000});
      markPeriod(a,4.7);
      return a.svg(); },
      caption:'O espectro de densidade de energia de $(0.5)^{n}u[n]$. A área sombreada em um período, dividida por $2\\pi$, é a energia $4/3$.'}
  ], right:[
    {t:'eq', key:true, tex:'\\sum_{n=-\\infty}^{\\infty}|x[n]|^{2}=\\frac{1}{2\\pi}\\int_{2\\pi}|X(e^{j\\omega})|^{2}\\,\\d\\omega', label:'Relação de Parseval'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\begin{aligned}\\sum_{n}x[n]\\,x^{*}[n]&=\\sum_{n}x[n]\\,\\frac{1}{2\\pi}\\int_{2\\pi}X^{*}(e^{j\\omega})\\,e^{-j\\omega n}\\,\\d\\omega\\\\&=\\frac{1}{2\\pi}\\int_{2\\pi}X^{*}(e^{j\\omega})\\,X(e^{j\\omega})\\,\\d\\omega\\end{aligned}', label:'Demonstração',
        note:'Escreva $|x|^{2}=x\\,x^{*}$, use a síntese para $x^{*}$ e troque a soma com a integral.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'warn', head:'Um período, e mantenha $1/2\\pi$', html:'Sobre todo $\\omega$ a integral diverge. Sem $1/2\\pi$ ela dá $2\\pi$ vezes a energia.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x[n]=\\delta[n]+\\delta[n-1]$.<div class="nsep"></div>Quanto vale $\\tfrac{1}{2\\pi}\\int_{-\\pi}^{\\pi}|X(e^{j\\omega})|^{2}\\,\\d\\omega$?',
        ask:{key:'m6-parseval', choices:['$2$','$4\\pi$','$1$'], answer:0,
          why:'Ela é igual à energia, $1^{2}+1^{2}=2$.'}}]}
  ]}
]},

{ id:'m6-parseval-b', module:'M6', nav:'Parseval · os dois domínios', title:'Energia nos Dois Domínios', src:'p. 73',
  objective:'Calcular a energia de duas sequências como uma soma e como uma integral em um período.',
  keywords:'parseval verificação a^n u[n] 4/3 pulso retangular 5 energia dois domínios síntese em n = 0', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Propriedades', src:'p. 73'},
  {t:'title', text:'Energia nos Dois Domínios'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$(0.5)^{n}u[n]$: energia $4/3$','$\\text{pulso},\\;N_1=2$: energia $5$']},
      svg:v=>{
      const f=cl(v?v.frame:0), top=5.6+f*(31-5.6);
      const a=s4AX({yr:[-0.1*top,top],ylabel:'|X(e^{j\\omega})|^{2}',ytarget:3});
      fade(a,1-f,()=>{ a.area(w=>geoMag(w,0.5)**2,-PI,PI,{color:C.in+'29',n:900}); a.curve(w=>geoMag(w,0.5)**2,{color:C.in,n:4000}); });
      fade(a,f,()=>{ a.area(w=>dirich(wrap(w),2)**2,-PI,PI,{color:C.h+'29',n:900}); a.curve(w=>dirich(wrap(w),2)**2,{color:C.h,n:6000}); });
      markPeriod(a,0.84*top);
      return a.svg(); },
      caption:'Os dois espectros de densidade de energia. Cada área sombreada em um período, dividida por $2\\pi$, é a energia da sequência.'}
  ], right:[
    {t:'eq', tex:'\\begin{aligned}\\sum_{n\\ge0}\\bigl(\\tfrac14\\bigr)^{n}&=\\frac{1}{1-\\frac14}=\\frac43\\\\\\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi}\\frac{\\d\\omega}{1-2a\\cos\\omega+a^{2}}&=\\frac{1}{1-a^{2}}=\\frac43\\end{aligned}', label:'Verificação 1 · $(0.5)^{n}u[n]$',
      note:'O integrando é $\\tfrac{1}{1-a^{2}}$ vezes a transformada de $a^{|n|}$; a síntese em $n=0$ dá $1$.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\sum_{n=-2}^{2}1^{2}=5,\\qquad \\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi}\\Bigl|\\sum_{n=-2}^{2}e^{-j\\omega n}\\Bigr|^{2}\\d\\omega=5', label:'Verificação 2 · pulso, $N_1=2$',
        note:'Dos termos $e^{-j\\omega(n-m)}$, só os $5$ com $m=n$ sobrevivem à integral em um período.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x[n]=(0.8)^{n}u[n]$.<div class="nsep"></div>Qual é sua energia?',
        ask:{key:'m6-parseval-b', choices:['$2.78$','$5$','$1.25$'], answer:0,
          why:'$\\sum_{n\\ge0}(0.64)^{n}=1/(1-0.64)=2.78$.'}}]}
  ]}
]},

/* ============================================================ duality */
{ id:'m6-duality', module:'M6', nav:'Dualidade', title:'Dualidade', src:'p. 77',
  objective:'Descartar uma dualidade dentro do par da TFTD e enunciar a dualidade da série de tempo discreto.',
  keywords:'dualidade SFTD DTFS autodual sem dualidade na TFTD DTFT soma integral trem de impulsos coeficientes 1/N x[-k]', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Dualidade', src:'p. 77'},
  {t:'title', text:'Dualidade'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$x[n]$: trem de impulsos, $N=8$','$a_k=1/8$ para todo $k$']},
      svg:v=>{
      const f=cl(v?v.frame:0);
      const a=AX({xr:[-10.5,10.5],yr:[-0.15,1.3],xlabel:f<0.5?'n':'k',ylabel:'\\text{valor}',yticksOverride:[0,0.125,1],ytickfmt:v=>String(v),xtarget:8,pad:{l:P.labelScale()>1?70:52,r:24,t:20,b:34}});
      fade(a,1-f,()=>a.stem(D(n=>((n%8)+8)%8===0?1:0,-10,10),{color:C.in}));
      fade(a,f,()=>a.stem(D(()=>1/8,-10,10),{color:C.mid}));
      return a.svg(); },
      caption:'Um trem de impulsos de período $N=8$ e seus coeficientes da série, todos iguais a $1/8$. Lida como sequência, a constante $1/8$ tem como coeficientes o trem, multiplicado por $1/8$.'}
  ], right:[
    {t:'note', kind:'err', head:'Não há dualidade dentro do par da TFTD', html:'A análise é uma soma sobre $n$ inteiro; a síntese é uma integral sobre $\\omega$ contínuo. Nenhuma troca de nomes transforma uma na outra.'},
    {t:'reveal', at:1, items:[
      {t:'eq', key:true, tex:'x[n]\\;\\longleftrightarrow\\;a_k\\quad\\Longrightarrow\\quad a[n]\\;\\longleftrightarrow\\;\\frac{1}{N}\\,x[-k]', label:'Dualidade da série de tempo discreto',
        note:'Os dois domínios são discretos e os dois têm período $N$, então os coeficientes podem ser lidos como uma sequência.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x[n]=1$ para todo $n$, com $N=4$, então $a_0=1$ e $a_1=a_2=a_3=0$.<div class="nsep"></div>Quais são os coeficientes da série da sequência $a[n]$?',
        ask:{key:'m6-duality', choices:['$\\tfrac14$ para todo $k$','$1$ para todo $k$','$1$ só em $k=0$'], answer:0,
          why:'A dualidade dá $\\tfrac14x[-k]=\\tfrac14$ em todo $k$.'}}]}
  ]}
]},

{ id:'m6-duality-b', module:'M6', nav:'Dualidade · a transformada como série', title:'A Transformada como Série de Fourier', src:'p. 77',
  objective:'Ler a transformada de uma sequência como uma série de Fourier de tempo contínuo em omega e verificá-la numa faixa.',
  keywords:'dualidade TFTD DTFT série de Fourier de tempo contínuo coeficientes a_k = x[-k] onda quadrada em omega sin(k pi/2)/(k pi)', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Dualidade', src:'p. 77'},
  {t:'title', text:'A Transformada como Série de Fourier'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=s4AX({yr:[-0.3,1.75],ylabel:'X(e^{j\\omega})',yticksOverride:[0,1]});
      a.curve(w=>lpf(w,PI/2),{color:C.in,n:9000});
      markPeriod(a,1.35);
      return a.svg(); },
      caption:'Uma onda quadrada $2\\pi$-periódica em $\\omega$: vale $1$ em $|\\omega|\\le\\pi/2$ em cada período. Leia-a como um sinal na variável $\\omega$.'}
  ], right:[
    {t:'eq', key:true, tex:'X(e^{j\\omega})=\\sum_{n}x[n]\\,e^{-j\\omega n}=\\sum_{k}\\underbrace{x[-k]}_{a_k}\\,e^{jk\\omega}', label:'Uma série em $\\omega$',
      note:'Faça $k=-n$: uma série de Fourier de período $2\\pi$ com $a_k=x[-k]$.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'a_k=\\frac{1}{2\\pi}\\int_{-\\pi/2}^{\\pi/2}e^{-jk\\omega}\\,\\d\\omega=\\frac{1}{2\\pi}\\cdot\\frac{2\\sin(k\\pi/2)}{k}=\\frac{\\sin(k\\pi/2)}{k\\pi}', label:'Seus coeficientes',
        note:'$a_0=0.5$, $a_1=0.3183$, $a_2=0$, $a_3=-0.1061$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'ok', head:'Os mesmos números', html:'A transformada inversa da faixa é $x[n]=\\sin(\\pi n/2)/(\\pi n)$, a mesma lista: $a_k=x[-k]=x[k]$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$X(e^{j\\omega})=3e^{-j2\\omega}$, lida como uma função $2\\pi$-periódica de $\\omega$.<div class="nsep"></div>Qual coeficiente da série não é nulo?',
        ask:{key:'m6-duality-b', choices:['$a_{-2}=3$','$a_{2}=3$','$a_{0}=3$'], answer:0,
          why:'$x[n]=3\\delta[n-2]$, então $a_k=x[-k]$ vale $3$ em $k=-2$.'}}]}
  ]}
]},

/* ============================================================ closing the section */
realGallery({ id:'m6-real-props', nav:'Propriedades ao nosso redor',
  title:'Propriedades ao Nosso Redor', eyebrow:'Módulo 6 · Propriedades', src:'pp. 72–77',
  objective:'Reconhecer um atraso, uma reflexão, uma expansão e uma energia em registros do dia a dia.',
  keywords:'exemplos atraso de entrega reprodução invertida tambor inserção de zeros sobreamostragem sensor de toque energia propriedades',
  figs:[
    [()=>{ const o=n=>400*Math.exp(-Math.pow(n-5,2)/8);
      const a=P.Axes(EXO({xr:[-0.5,14.5],yr:[0,520],xlabel:'n\\;(\\text{dia})',ylabel:'\\text{pacotes}',xstep:2,yticksOverride:[0,200,400]}));
      a.stem(D(o,0,14),{color:C.in,r:2.6});
      a.stem(D(n=>o(n-2),0,14),{color:C.out,r:2.6});
      return a.svg(); }, 'Pedidos $o[n]=400e^{-(n-5)^{2}/8}$ a cada dia, entregues dois dias depois: $d[n]=o[n-2]$.',
      [['in','$o[n]$'],['out','$d[n]$']]],
    [()=>{ const p=t=>t<0?0:Math.exp(-t/25)*Math.sin(2*PI*0.06*t);
      const a=P.Axes(EXO({xr:[-120,120],yr:[-1.2,1.7],xlabel:'t\\;(\\text{ms})',ylabel:'p\\;(\\text{Pa})',xstep:40}));
      a.curve(p,{color:C.in,n:3000});
      a.curve(t=>p(-t),{color:C.out,n:3000});
      return a.svg(); }, 'Uma batida de tambor $p(t)=e^{-t/25}\\sin(2\\pi\\,0.06\\,t)$, $t\\ge0$ em ms, tocada de trás para frente: $p(-t)$.',
      [['out','$p(-t)$'],['in','$p(t)$']], 'tl'],
    [()=>{ const a=nameBelow(o=>P.Axes(EXO(o)),{xr:[-0.5,24.5],yr:[-1.2,1.5],xlabel:'n\\;(\\text{amostra a }16\\text{ kHz})',ylabel:'\\text{amplitude}',xstep:4});
      a.stem(D(n=>n%2===0?Math.cos(PI*n/8):0,0,24),{color:C.out,r:2.6});
      return a.svg(); }, 'Uma gravação a $8$ kHz com um zero depois de cada amostra, para $16$ kHz: $x_{(2)}[n]$, $x[m]=\\cos(\\pi m/4)$.'],
    [()=>{ const v=n=>bGeoS4(n,0.7);
      const a=P.Axes(EXO({xr:[-0.5,12.5],yr:[0,1.3],xlabel:'n\\;(\\text{amostra})',ylabel:'\\text{V},\\;\\text{V}^{2}',xstep:2,yticksOverride:[0,0.5,1],ytickfmt:v=>String(v)}));
      a.stem(D(v,0,12),{color:C.in,r:2.6});
      a.stem(D(n=>v(n)**2,0,12),{color:C.mid,r:2.6});
      return a.svg(); }, 'Um toque num sensor de toque, $v[n]=(0.7)^{n}u[n]$ V. Sua energia é $\\sum_n v[n]^{2}=1/(1-0.49)=1.96$.',
      [['in','$v[n]$'],['mid','$v[n]^{2}$']]]
  ],
  notes:[
    {t:'note', kind:'def', head:'Uma operação, uma regra', html:'Um atraso, uma reflexão e uma expansão mudam a transformada, cada um, de um modo fixo. A relação de Parseval dá a energia a partir de qualquer um dos domínios.'},
    {t:'note', kind:'warn', head:'Por que isso importa', html:'Conhecida a regra, uma única transformada serve para toda cópia atrasada, refletida ou expandida de um registro.'}
  ]}),

labScene({ id:'m6-lab-i4', lab:'I4', nav:'Propriedades da transformada', title:'Uma Operação, Uma Regra Espectral', src:'pp. 72–73',
  objective:'Aplicar uma operação a uma sequência e ler o que ela faz com a magnitude, a fase e o período de sua transformada.',
  keywords:'laboratório propriedades deslocamento no tempo deslocamento na frequência reflexão conjugação expansão no tempo primeira diferença magnitude fase parseval' }),

codeScene({ id:'m6-code-props', nav:'Propriedades', title:'Propriedades em Código', src:'pp. 72–73', eyebrow:'Propriedades em código',
  objective:'Verificar numericamente propriedades da transformada de sequências em MATLAB e em Python, e prever cada resultado antes de executá-lo.',
  keywords:'código matlab python propriedades deslocamento no tempo expansão primeira diferença parseval energia executar' }),


/* </m6-s4> */

/* <m6-s5> ============================================ 6.5 convolution and multiplication */


/* ============================================================ convolution */
{ id:'m6-conv', module:'M6', nav:'Propriedade da convolução', title:'Propriedade da Convolução', src:'p. 73',
  objective:'Enunciar e demonstrar a propriedade da convolução para sequências.',
  keywords:'propriedade da convolução Y = X H resposta em frequência LIT demonstração troca de somas discreto periódico produto', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Convolução e multiplicação', src:'p. 73'},
  {t:'title', text:'Propriedade da Convolução'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>P.blocks({w:560,h:380,items:[
      {t:'arrow',x1:20,y1:110,x2:170,y2:110},
      {t:'box',x:170,y:76,w:140,h:68,label:'h[n]',tex:true,fs:21,color:C.h},
      {t:'arrow',x1:310,y1:110,x2:540,y2:110},
      {t:'text',x:95,y:90,label:'x[n]',tex:true,fs:18,color:C.in},
      {t:'text',x:425,y:90,label:'x[n]*h[n]',tex:true,fs:18,color:C.out},
      {t:'arrow',x1:20,y1:280,x2:170,y2:280},
      {t:'box',x:170,y:246,w:140,h:68,label:'H(e^{j\\omega})',tex:true,fs:21,color:C.h},
      {t:'arrow',x1:310,y1:280,x2:540,y2:280},
      {t:'text',x:95,y:260,label:'X(e^{j\\omega})',tex:true,fs:18,color:C.in},
      {t:'text',x:425,y:260,label:'X(e^{j\\omega})H(e^{j\\omega})',tex:true,fs:18,color:C.out},
      {t:'text',x:280,y:195,label:'\\text{o mesmo sistema, visto duas vezes}',tex:true,fs:15,color:C.slate}
    ]}), caption:'Um sistema no tempo e na frequência: uma soma de convolução se torna um único produto em cada frequência.'}
  ], right:[
    {t:'eq', key:true, tex:'y[n]=x[n]*h[n]\\;\\longleftrightarrow\\;Y(e^{j\\omega})=X(e^{j\\omega})\\,H(e^{j\\omega})', label:'Propriedade da convolução',
      note:'$h$ é a resposta ao impulso e $H(e^{j\\omega})$ é a resposta em frequência.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\begin{aligned}Y(e^{j\\omega})&=\\sum_{n}\\Bigl(\\sum_{k}x[k]\\,h[n-k]\\Bigr)e^{-j\\omega n}=\\sum_{k}x[k]\\sum_{n}h[n-k]\\,e^{-j\\omega n}\\\\&=\\sum_{k}x[k]\\,e^{-j\\omega k}H(e^{j\\omega})=X(e^{j\\omega})H(e^{j\\omega})\\end{aligned}', label:'Demonstração',
        note:'Troque a ordem das somas. A soma interna é $h$ deslocado de $k$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'warn', head:'O produto também se repete', html:'$X$ e $H$ se repetem a cada $2\\pi$, então $Y$ também: um período, $-\\pi<\\omega\\le\\pi$, basta.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$X(e^{j\\pi/2})=2$ e $H(e^{j\\pi/2})=0.4$.<div class="nsep"></div>Quanto vale $Y(e^{j5\\pi/2})$?',
        ask:{key:'m6-conv', choices:['$0.8$','$0$','$2.4$'], answer:0,
          why:'$5\\pi/2=\\pi/2+2\\pi$ e $Y$ se repete a cada $2\\pi$, então $Y=2\\cdot0.4=0.8$.'}}]}
  ]}
]},

{ id:'m6-conv-b', module:'M6', nav:'Magnitudes e fases', title:'Magnitudes se Multiplicam, Fases se Somam', src:'p. 73',
  objective:'Ler a propriedade da convolução como um produto de magnitudes e uma soma de fases.',
  keywords:'produto de magnitudes soma de fases |Y| = |X||H| angle Y = angle X + angle H a=1/2 b=1/4 periódico', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Convolução e multiplicação', src:'p. 73'},
  {t:'title', text:'Magnitudes se Multiplicam, Fases se Somam'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$|X(e^{j\\omega})|$ e $|H(e^{j\\omega})|$','$|Y(e^{j\\omega})|=|X(e^{j\\omega})|\\,|H(e^{j\\omega})|$','$\\angle Y(e^{j\\omega})=\\angle X(e^{j\\omega})+\\angle H(e^{j\\omega})$']},
      svg:v=>{
      const f=v?v.frame:0;
      if(f<1.5){
        const a=AXW(-3*PI,3*PI,PI,{yr:[-0.3,4.3],ylabel:'\\text{magnitude}',yticksOverride:[0,1,2],ytickfmt:v=>String(v)});
        markPeriod(a,3.2);
        fade(a,f<=1?1:cl(1-2*(f-1)),()=>{
          a.curve(w=>geoMag(w,0.5),{color:C.in,n:3000});
          a.curve(w=>geoMag(w,0.25),{color:C.h,n:3000,dash:'9 6'});
          fade(a,cl(f),()=>a.curve(w=>geoMag(w,0.5)*geoMag(w,0.25),{color:C.out,n:3000})); });
        return a.svg(); }
      const a=AXW(-3*PI,3*PI,PI,{yr:[-1.0,1.5],ylabel:'\\text{fase}\\;(\\text{rad})',xtickfmt:wPi,yticksOverride:[-0.5,0,0.5],ytickfmt:v=>String(v)});
      markPeriod(a,1.12);
      fade(a,cl(2*(f-1.5)),()=>{
        a.curve(w=>geoPh(w,0.5),{color:C.in,n:3000});
        a.curve(w=>geoPh(w,0.25),{color:C.h,n:3000,dash:'9 6'});
        a.curve(w=>geoPh(w,0.5)+geoPh(w,0.25),{color:C.out,n:3000}); });
      return a.svg(); },
      caption:'Para $x[n]=(\\tfrac12)^{n}u[n]$ e $h[n]=(\\tfrac14)^{n}u[n]$, em três períodos.'},
    {t:'legend', items:[['in','entrada $X$'],['h','sistema $H$',true],['out','saída $Y$']]}
  ], right:[
    {t:'eq', tex:'|Y(e^{j\\omega})|=|X(e^{j\\omega})|\\,|H(e^{j\\omega})|,\\qquad \\angle Y(e^{j\\omega})=\\angle X(e^{j\\omega})+\\angle H(e^{j\\omega})', label:'Magnitude e fase',
      note:'Um produto de números complexos multiplica as magnitudes e soma os ângulos.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'|Y(e^{j0})|=\\frac{1}{1-\\frac12}\\cdot\\frac{1}{1-\\frac14}=2\\cdot\\frac43=\\frac83\\approx2.667', label:'Em $\\omega=0$',
        note:'Em $\\omega=0$, $e^{-j\\omega}=1$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'err', head:'Sem barras em volta de uma equação', html:'$|Y=XH|$ põe barras em volta de uma equação, o que não é uma operação. Escreva as duas linhas separadamente.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'Os mesmos $x[n]$ e $h[n]$.<div class="nsep"></div>Quanto vale $|Y(e^{j\\pi})|$?',
        ask:{key:'m6-conv-b', choices:['$8/15\\approx0.533$','$8/3\\approx2.667$','$0$'], answer:0,
          why:'Em $\\omega=\\pi$, $e^{-j\\pi}=-1$: $|X|=1/(1+\\tfrac12)=\\tfrac23$ e $|H|=1/(1+\\tfrac14)=\\tfrac45$.'}}]}
  ]}
]},

{ id:'m6-conv-ex', module:'M6', nav:'Exemplo resolvido · duas exponenciais', title:'Convolução de Duas Sequências Exponenciais', src:'p. 73',
  objective:'Multiplicar duas transformadas e decompor o produto em frações parciais numa variável nomeada.',
  keywords:'exemplo resolvido convolução a^n u[n] b^n u[n] frações parciais z = e^{-j omega} encobrimento coeficientes', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Exemplo resolvido', src:'p. 73'},
  {t:'title', text:'Convolução de Duas Sequências Exponenciais'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$x[n]=(\\tfrac12)^{n}u[n]$','$h[n]=(\\tfrac14)^{n}u[n]$','$y[n]=x[n]*h[n]$']},
      svg:v=>{
      const f=v?v.frame:0;
      const a=AX({xr:[-3.5,12.5],yr:[-0.15,1.3],xlabel:'n',ylabel:'\\text{amplitude}',yticksOverride:[0,0.5,1],ytickfmt:v=>String(v),xtarget:8});
      const x=n=>n<0?0:Math.pow(0.5,n), h=n=>n<0?0:Math.pow(0.25,n),
            y=n=>n<0?0:(Math.pow(0.5,n+1)-Math.pow(0.25,n+1))/0.25;
      fade(a,cl(1-f),()=>a.stem(D(x,-3,12),{color:C.in}));
      fade(a,cl(1-Math.abs(f-1)),()=>a.stem(D(h,-3,12),{color:C.h}));
      fade(a,cl(f-1),()=>a.stem(D(y,-3,12),{color:C.out}));
      return a.svg(); },
      caption:'As duas sequências para $a=\\tfrac12$ e $b=\\tfrac14$, e depois sua convolução.'},
    {t:'legend', items:[['in','$x[n]$'],['h','$h[n]$'],['out','$y[n]$']]}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$x[n]=a^{n}u[n]$ e $h[n]=b^{n}u[n]$, com $|a|<1$, $|b|<1$ e $a\\neq b$.<div class="nsep"></div>Quanto vale $y[0]$?',
      ask:{key:'m6-conv-ex', choices:['$1$','$0$','$a+b$'], answer:0}},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Método', html:'<ol class="steps"><li>Multiplique as transformadas e nomeie {{sym:zsub|$z=e^{-j\\omega}$}}. Fazer $z=1/a$ depois é álgebra apenas em $z$.</li><li>Decomponha em frações parciais e inverta cada termo.</li></ol>'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', tex:'Y(e^{j\\omega})=\\frac{1}{(1-a\\underbrace{e^{-j\\omega}}_{z})(1-b\\,e^{-j\\omega})}=\\frac{1}{(1-az)(1-bz)}=\\frac{A}{1-az}+\\frac{B}{1-bz}', label:'Passo 1 · Produto'}]},
    {t:'reveal', at:3, items:[
      {t:'eq', tex:'A=\\frac{1}{1-b/a}=\\frac{a}{a-b},\\qquad B=\\frac{1}{1-a/b}=-\\frac{b}{a-b}', label:'Passo 2 · Encobrimento',
        note:'Encubra $1-az$ e faça $z=1/a$; encubra $1-bz$ e faça $z=1/b$.'}]}
  ]}
]},

{ id:'m6-conv-ex-b', module:'M6', nav:'Duas exponenciais · a saída', title:'Saída das Duas Exponenciais', src:'p. 73',
  objective:'Inverter as frações parciais, verificar as primeiras amostras e enunciar a condição a ≠ b.',
  keywords:'solução (a^{n+1}-b^{n+1})/(a-b) verificação y[1]=0.75 convolução direta a diferente de b u[n]', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Exemplo resolvido', src:'p. 73'},
  {t:'title', text:'Saída das Duas Exponenciais'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'b', label:'$b$', min:0.05, max:0.45, step:0.05, v:0.25, show:v=>'$'+v.toFixed(2)+'$'}]},
      svg:v=>{
      const b=v?v.b:0.25, aa=0.5;
      const a=AX({xr:[-3.5,12.5],yr:[-0.15,1.3],xlabel:'n',ylabel:'y[n]',yticksOverride:[0,0.5,1],ytickfmt:v=>String(v),xtarget:8});
      a.stem(D(n=>n<0?0:(Math.pow(aa,n+1)-Math.pow(b,n+1))/(aa-b),-3,12),{color:C.out});
      return a.svg(); },
      caption:'A saída para $a=\\tfrac12$. Todo $b$ dá $y[0]=1$, e a cauda decai como a sequência mais lenta, $(\\tfrac12)^{n}$.'}
  ], right:[
    {t:'eq', key:true, tex:'y[n]=\\frac{1}{a-b}\\Bigl[a^{\\,n+1}-b^{\\,n+1}\\Bigr]u[n]', label:'Solução',
      note:'Inverta cada termo e agrupe: $Aa^{n}+Bb^{n}=\\dfrac{a^{n+1}-b^{n+1}}{a-b}$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Verificação', html:'Para $a=\\tfrac12$, $b=\\tfrac14$ a fórmula dá $y[0]=1$, $y[1]=0.75$, $y[2]=0.4375$. Diretamente, $y[1]=x[0]h[1]+x[1]h[0]=\\tfrac14+\\tfrac12=0.75$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'warn', head:'A condição $a\\neq b$', html:'Os dois coeficientes dividem por $a-b$. Em $a=b$ os dois fatores são iguais, e um slide adiante neste módulo deduz o par que substitui esta expansão.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'err', head:'Escreva $u[n]$ sempre', html:'Uma sequência unilateral é $(\\tfrac12)^{n}u[n]$, nunca $(\\tfrac12)^{n}$. Sem o degrau, ela cresce sem limite quando $n\\to-\\infty$ e não tem transformada.'}]}
  ]}
]},

/* ============================================================ ideal filters */
{ id:'m6-conv-lpf', module:'M6', nav:'Exemplo resolvido · filtros em cascata', title:'Cascata de Filtros Passa-Baixas Ideais', src:'p. 74',
  objective:'Multiplicar duas respostas ideais, inverter o produto e verificar a amostra central.',
  keywords:'passa-baixas ideal cascata faixa mais estreita produto sin(pi n/4)/(pi n) y[0]=1/4 borda da faixa semiaberta', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Exemplo resolvido', src:'p. 74'},
  {t:'title', text:'Cascata de Filtros Passa-Baixas Ideais'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$H_1(e^{j\\omega})$ e $H_2(e^{j\\omega})$','$H=H_1H_2$','$y[n]$']},
      svg:v=>{
      const f=v?v.frame:0;
      if(f<1.5){
        const a=AXW(-3*PI,3*PI,PI,{yr:[-0.2,1.9],ylabel:'\\text{resposta em frequência}',yticksOverride:[0,1],ytickfmt:v=>String(v)});
        markPeriod(a,1.24);
        fade(a,f<=1?1:cl(1-2*(f-1)),()=>{
          fade(a,cl(1-0.6*f),()=>{ a.curve(w=>lpf(w,PI/2),{color:C.h,n:8000,dash:'9 6'});
            a.curve(w=>lpf(w,PI/4),{color:C.h,n:8000}); });
          fade(a,cl(f),()=>{ a.area(w=>lpf(w,PI/4),-3*PI,3*PI,{color:C.out+'29',n:4000});
            a.curve(w=>lpf(w,PI/4),{color:C.out,n:8000}); }); });
        return a.svg(); }
      const a=AX({xr:[-16.5,16.5],yr:[-0.1,0.34],xlabel:'n',ylabel:'y[n]',yticksOverride:[0,0.1,0.25],ytickfmt:v=>String(v),xtarget:8});
      fade(a,cl(2*(f-1.5)),()=>a.stem(D(n=>lpfInv(n,PI/4),-16,16),{color:C.out}));
      return a.svg(); },
      caption:'As frequências de corte são $\\pi/2$ (tracejada) e $\\pi/4$. Só sobrevive a faixa que os dois filtros deixam passar, e ela se repete a cada $2\\pi$.'},
    {t:'legend', items:[['h','$H_1(e^{j\\omega})$',true],['h','$H_2(e^{j\\omega})$'],['out','$H(e^{j\\omega})$ e $y[n]$']]}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$H_1$ é passa-baixas ideal com frequência de corte $\\pi/2$ e $H_2$ é passa-baixas ideal com frequência de corte $\\pi/4$, em cascata. A entrada é $x[n]=\\delta[n]$.<div class="nsep"></div>Quanto vale $y[0]$?',
      ask:{key:'m6-conv-lpf', choices:['$1/4$','$1/2$','$1/8$'], answer:0}},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Método', html:'Multiplique as duas respostas e depois inverta com o par do passa-baixas ideal. Cada faixa vale $1$ para $|\\omega|\\le W$ e $0$ para $W<|\\omega|\\le\\pi$: a borda pertence a um só ramo.'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', key:true, tex:'H(e^{j\\omega})=\\begin{cases}1,&|\\omega|\\le\\pi/4\\\\0,&\\pi/4<|\\omega|\\le\\pi\\end{cases}\\qquad y[n]=\\frac{\\sin(\\pi n/4)}{\\pi n}', label:'Solução'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Verificação', html:'$y[0]=\\tfrac{1}{2\\pi}\\int_{-\\pi}^{\\pi}H\\,\\d\\omega=\\tfrac{\\pi/2}{2\\pi}=\\tfrac14$, o limite de $\\sin(\\pi n/4)/(\\pi n)$ em $n=0$. O produto é comutativo, então a ordem dos filtros não importa.'}]}
  ]}
]},

{ id:'m6-conv-lpf-b', module:'M6', nav:'Exemplo resolvido · um espectro em degraus', title:'Filtragem de um Espectro em Degraus', src:'p. 74',
  objective:'Decompor um espectro de saída em degraus em faixas ideais empilhadas e escrever a sequência.',
  keywords:'espectro em degraus faixas empilhadas passa-baixas ideal produto forma fechada y[0]=3/4 sin(pi n/2) sin(pi n/4)', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Exemplo resolvido', src:'p. 74'},
  {t:'title', text:'Filtragem de um Espectro em Degraus'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$X(e^{j\\omega})$ e $H(e^{j\\omega})$','$Y=XH$','$y[n]$']},
      svg:v=>{
      const f=v?v.frame:0;
      if(f<1.5){
        const a=AXW(-3*PI,3*PI,PI,{yr:[-0.3,3.6],ylabel:'\\text{espectro}',yticksOverride:[0,1,2],ytickfmt:v=>String(v)});
        markPeriod(a,2.45);
        fade(a,f<=1?1:cl(1-2*(f-1)),()=>{
          fade(a,cl(1-0.65*f),()=>{ a.curve(w=>lpf(w,3*PI/4)+lpf(w,PI/4),{color:C.in,n:9000});
            a.curve(w=>lpf(w,PI/2),{color:C.h,n:9000,dash:'9 6'}); });
          fade(a,cl(f),()=>{ a.area(w=>lpf(w,PI/2)+lpf(w,PI/4),-3*PI,3*PI,{color:C.out+'29',n:4000});
            a.curve(w=>lpf(w,PI/2)+lpf(w,PI/4),{color:C.out,n:9000}); }); });
        return a.svg(); }
      const a=AX({xr:[-16.5,16.5],yr:[-0.25,0.95],xlabel:'n',ylabel:'y[n]',yticksOverride:[0,0.25,0.75],ytickfmt:v=>String(v),xtarget:8});
      fade(a,cl(2*(f-1.5)),()=>a.stem(D(n=>lpfInv(n,PI/2)+lpfInv(n,PI/4),-16,16),{color:C.out}));
      return a.svg(); },
      caption:'O filtro mantém o degrau interno de $X$ e corta o degrau externo em $\\pi/2$.'},
    {t:'legend', items:[['in','$X(e^{j\\omega})$'],['h','$H(e^{j\\omega})$',true],['out','$Y(e^{j\\omega})$ e $y[n]$']]}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$X=2$ em $|\\omega|\\le\\pi/4$, $1$ em $\\pi/4<|\\omega|\\le3\\pi/4$, $0$ até $\\pi$; $H$ é passa-baixas ideal, com frequência de corte $\\pi/2$.<div class="nsep"></div>Quanto vale $y[0]$?',
      ask:{key:'m6-conv-lpf-b', choices:['$3/4$','$1$','$1/2$'], answer:0}},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Método', html:'<ol class="steps"><li>Multiplique: $Y=2$ em $|\\omega|\\le\\pi/4$, $1$ em $\\pi/4<|\\omega|\\le\\pi/2$, $0$ até $\\pi$.</li><li>Leia $Y$ como uma faixa de altura 1 até $\\pi/2$ mais uma faixa de altura 1 até $\\pi/4$.</li><li>Inverta cada faixa e some.</li></ol>'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', key:true, tex:'y[n]=\\frac{\\sin(\\pi n/2)}{\\pi n}+\\frac{\\sin(\\pi n/4)}{\\pi n}', label:'Solução'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Verificação', html:'$y[0]=\\tfrac12+\\tfrac14=\\tfrac34$. A área de um período de $Y$ é $2\\cdot\\tfrac{\\pi}{2}+1\\cdot\\tfrac{\\pi}{2}=\\tfrac{3\\pi}{2}$, e $\\tfrac{3\\pi/2}{2\\pi}=\\tfrac34$.'}]}
  ]}
]},

/* ============================================================ multiplication */
{ id:'m6-mult', module:'M6', nav:'Propriedade da multiplicação', title:'Propriedade da Multiplicação', src:'p. 75',
  objective:'Enunciar a propriedade da multiplicação com a convolução periódica sobre um período.',
  keywords:'propriedade da multiplicação convolução periódica um período 2pi 1/2pi integral sobreposição área z[0]', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Convolução e multiplicação', src:'p. 75'},
  {t:'title', text:'Propriedade da Multiplicação'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'w', label:'$\\omega$', min:-1, max:1, step:0.05, v:0, show:v=>'$'+v.toFixed(2)+'\\pi,\\;Z(e^{j\\omega})='+perConv(v*PI,3*PI/4,PI/2).toFixed(3)+'$'}]},
      svg:v=>{
      const w0=(v?v.w:0)*PI;
      const a=AXW(-3*PI,3*PI,PI,{xlabel:'\\theta',yr:[-0.25,1.9],ylabel:'\\text{espectro}',yticksOverride:[0,1],ytickfmt:v=>String(v)});
      const Xf=t=>lpf(t,3*PI/4), Yf=t=>lpf(w0-t,PI/2);
      a.area(t=>Xf(t)*Yf(t),-PI,PI,{color:C.out+'40',n:2400});
      a.curve(Xf,{color:C.in,n:9000});
      a.curve(Yf,{color:C.h,n:9000,dash:'9 6'});
      markPeriod(a,1.25);
      return a.svg(); },
      caption:'$X$ tem meia largura $3\\pi/4$ e $Y$ meia largura $\\pi/2$. Para cada $\\omega$, $Z(e^{j\\omega})$ é a área sombreada dentro de um período, dividida por $2\\pi$.'},
    {t:'legend', items:[['in','$X(e^{j\\theta})$'],['h','$Y(e^{j(\\omega-\\theta)})$',true],['out','produto em um período']]}
  ], right:[
    {t:'eq', key:true, tex:'z[n]=x[n]\\,y[n]\\;\\longleftrightarrow\\;Z(e^{j\\omega})=\\frac{1}{2\\pi}\\int_{2\\pi}X(e^{j\\theta})\\,Y\\bigl(e^{j(\\omega-\\theta)}\\bigr)\\,\\d\\theta', label:'Propriedade da multiplicação',
      note:'Esta é a {{sym:pconv|convolução periódica}}, $X\\circledast Y$: a integral cobre um período de $2\\pi$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'err', head:'Um período, não a reta inteira', html:'Os dois fatores se repetem a cada $2\\pi$. Uma integral sobre todo $\\theta$ contaria a mesma sobreposição uma vez em cada período e divergiria.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'warn', head:'Leitura da figura', html:'Desloque $Y$ até $\\omega$, multiplique por $X$ em um período e divida a área por $2\\pi$. Em $\\omega=0$ a sobreposição tem largura $\\pi$, então $Z(e^{j0})=\\tfrac12$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x[0]=2$ e $y[0]=0.5$.<div class="nsep"></div>Quanto vale $\\frac{1}{2\\pi}\\int_{2\\pi}Z(e^{j\\omega})\\,\\d\\omega$?',
        ask:{key:'m6-mult', choices:['$1$','$2.5$','$2\\pi$'], answer:0,
          why:'Pela equação de síntese em $n=0$, vale $z[0]=x[0]\\,y[0]=1$.'}}]}
  ]}
]},

{ id:'m6-mult-scrub', module:'M6', nav:'Convolução periódica · passo a passo', title:'Convolução Periódica, Passo a Passo', src:'p. 75',
  objective:'Acompanhar a convolução periódica uma frequência de cada vez: deslocar, multiplicar em um período, tomar a área.',
  keywords:'convolução periódica passo a passo controle deslizante traçado sobreposição área um período Z se repete a cada 2pi faixas 3pi/4 pi/2', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Convolução e multiplicação', src:'p. 75'},
  {t:'title', text:'Convolução Periódica, Passo a Passo'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'w', label:'$\\omega$', min:-3, max:3, step:1/16, v:0.5,
        show:v=>'$'+s5PiTex(v)+',\\;Z(e^{j\\omega})='+perConv(v*PI,3*PI/4,PI/2).toFixed(3)+'$'}]},
      svg:v=>{
      const w0=(v?v.w:0.5)*PI, Zf=w=>perConv(w,3*PI/4,PI/2);
      return s5Stack([400,416], [0.56,0.56], h=>{
        const a=AXW(-3*PI,3*PI,PI,{h,xlabel:'\\theta',yr:[-0.2,P.labelScale()>1?1.9:1.6],ylabel:'\\text{espectro}',yticksOverride:[0,1],ytickfmt:v=>String(v)});
        const Xf=t=>lpf(t,3*PI/4), Yf=t=>lpf(w0-t,PI/2);
        a.area(t=>Xf(t)*Yf(t),-PI,PI,{color:C.out+'40',n:2400});
        a.curve(Xf,{color:C.in,n:9000});
        a.curve(Yf,{color:C.h,n:9000,dash:'9 6'});
        markPeriod(a,1.38);
        return a.svg(); }, h=>{
        const a=AXW(-3*PI,3*PI,PI,{h,yr:[-0.08,0.8],ylabel:'Z(e^{j\\omega})',yticksOverride:P.labelScale()>1?[0.5]:[0.25,0.5],ytickfmt:v=>String(v)});
        markPeriod(a,0.68);
        fade(a,.28,()=>a.curve(Zf,{color:C.out,n:6000}));
        a.curve(w=>w<=w0+1e-9?Zf(w):NaN,{color:C.out,n:6000});
        a.vline(w0,{color:C.muted,opacity:.6});
        a.point(w0,Zf(w0),{color:C.out,ring:C.plate,r:5.2});
        return a.svg(); }); },
      caption:'$X$ tem meia largura $3\\pi/4$ e $Y$ meia largura $\\pi/2$. Arraste $\\omega$: a sobreposição sombreada, dividida por $2\\pi$, é o ponto que traça $Z(e^{j\\omega})$.'},
    {t:'legend', items:[['in','$X(e^{j\\theta})$'],['h','$Y(e^{j(\\omega-\\theta)})$',true]]}
  ], right:[
    {t:'note', kind:'warn', head:'Dois painéis, um controle', html:'O painel superior é o integrando em um $\\omega$. Sua área sombreada dividida por $2\\pi$ é um valor de $Z$, o ponto no painel inferior.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'Z\\bigl(e^{j(\\omega+2\\pi)}\\bigr)=Z(e^{j\\omega})', label:'O traçado se repete',
        note:'Mover $\\omega$ de $2\\pi$ move $Y$ um período inteiro, então a sobreposição não muda.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$X$ mantém meia largura $3\\pi/4$; $Y$ é estreitado para meia largura $\\pi/4$.<div class="nsep"></div>Quanto vale $Z(e^{j0})$?',
        ask:{key:'m6-mult-scrub', choices:['$1/4$','$1/2$','$1/8$'], answer:0,
          why:'Em $\\omega=0$ a faixa de $Y$ fica dentro de $X$, então a sobreposição tem largura $\\pi/2$ e $Z=\\frac{\\pi/2}{2\\pi}=\\tfrac14$.'}}]}
  ]}
]},

{ id:'m6-mult-b', module:'M6', nav:'Exemplo resolvido · a sobreposição', title:'Sobreposição Espectral numa Borda de Faixa', src:'pp. 75–76',
  objective:'Convoluir duas faixas em um período, somar a cópia que cruza a fronteira e verificar com z[0].',
  keywords:'convolução periódica sobreposição trapézio 1/8 mais 1/8 = 1/4 borda da faixa verificação z[0]=0.375 esboço', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Exemplo resolvido', src:'pp. 75–76'},
  {t:'title', text:'Sobreposição Espectral numa Borda de Faixa'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, sketch:{label:'Esboce $Z(e^{j\\omega})$ nos eixos e depois confira.'}, svg:()=>{
      const a=AXW(-3*PI,3*PI,PI,{yr:[-0.3,1.9],ylabel:'\\text{espectro}',yticksOverride:[0,0.25,0.5,1],ytickfmt:v=>String(v)});
      skArea(a);
      fade(a,.4,()=>{ a.curve(w=>lpf(w,3*PI/4),{color:C.in,n:9000,dash:'9 6'});
        a.curve(w=>lpf(w,PI/2),{color:C.h,n:9000,dash:'4 5'}); });
      markPeriod(a,1.22);
      a.raw('<g class="sk-key">');
      for(let k=-2;k<=2;k++) a.curve(w=>rectConv(w-2*PI*k,3*PI/4,PI/2),{color:C.mid,n:4000,width:1.4,dash:'4 5'});
      a.curve(w=>perConv(w,3*PI/4,PI/2),{color:C.out,n:6000});
      a.raw('</g>');
      return a.svg(); },
      caption:'As faixas claras são $X$ e $Y$. Esboce $Z$ em três períodos e depois mostre a resposta.'},
    {t:'legend', items:[['in','$X(e^{j\\omega})$',true],['h','$Y(e^{j\\omega})$',true],['mid','uma cópia',true],['out','$Z(e^{j\\omega})$']]}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$x[n]=\\dfrac{\\sin(3\\pi n/4)}{\\pi n}$ e $y[n]=\\dfrac{\\sin(\\pi n/2)}{\\pi n}$: faixas de altura 1 e meias larguras $3\\pi/4$ e $\\pi/2$.<div class="nsep"></div>Determine $Z(e^{j\\omega})$ para $z[n]=x[n]\\,y[n]$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Método', html:'<ol class="steps"><li>Convolua as duas faixas como se estivessem numa reta: um trapézio, plano em $\\tfrac{\\pi}{2\\pi}=\\tfrac12$ em $|\\omega|\\le\\pi/4$ e nulo a partir de $|\\omega|=5\\pi/4$.</li><li>$5\\pi/4>\\pi$, então as cópias centradas em $\\pm2\\pi$ entram neste período. Some-as.</li></ol>'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', key:true, tex:'Z(e^{j0})=\\tfrac12,\\quad Z(e^{j3\\pi/4})=\\tfrac14,\\quad Z(e^{j\\pi})=\\underbrace{\\tfrac18}_{\\text{própria cópia}}+\\underbrace{\\tfrac18}_{\\text{cópia seguinte}}=\\tfrac14', label:'Solução',
        note:'$Z$ cai em linha reta de $\\tfrac12$ em $\\pi/4$ até $\\tfrac14$ em $3\\pi/4$, e depois fica em $\\tfrac14$ através de $\\pm\\pi$, onde duas cópias se encontram.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Verificação', html:'$\\tfrac{1}{2\\pi}\\int_{-\\pi}^{\\pi}Z\\,\\d\\omega=0.375$, e a equação de síntese em $n=0$ exige $z[0]=x[0]\\,y[0]=\\tfrac34\\cdot\\tfrac12=0.375$.'}]}
  ]}
]},

{ id:'m6-mult-c', module:'M6', nav:'Multiplicação · quando as cópias se encontram', title:'Quando as Cópias se Sobrepõem', src:'pp. 75–76',
  objective:'Dizer quando a convolução periódica e a convolução comum coincidem, e distinguir esta sobreposição do aliasing.',
  keywords:'convolução periódica convolução comum coincidem triângulo preenche um período W_X + W_Y > pi sobreposição não é aliasing', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Convolução e multiplicação', src:'pp. 75–76'},
  {t:'title', text:'Quando as Cópias se Sobrepõem'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'wy', label:'$W_Y$', min:0.125, max:0.75, step:0.125, v:0.5, show:v=>'$'+s5Frac(v)+'$'}]},
      svg:v=>{
      const Wx=PI/2, Wy=(v?v.wy:0.5)*PI;
      const a=AXW(-3*PI,3*PI,PI,{yr:[-0.08,0.95],ylabel:'Z(e^{j\\omega})',yticksOverride:[0,0.25,0.5],ytickfmt:v=>String(v)});
      markPeriod(a,0.7);
      for(let k=-2;k<=2;k++) a.curve(w=>rectConv(w-2*PI*k,Wx,Wy),{color:C.mid,n:4000,width:1.4,dash:'4 5'});
      a.curve(w=>perConv(w,Wx,Wy),{color:C.out,n:6000});
      return a.svg(); },
      caption:'Faixas de meia largura $W_X=\\pi/2$ e $W_Y$. Em $W_Y=\\pi/2$ cada cópia é um triângulo de pico $\\tfrac12$ que termina exatamente em $\\pm\\pi$.'},
    {t:'legend', items:[['mid','uma cópia',true],['out','$Z(e^{j\\omega})$']]}
  ], right:[
    {t:'note', kind:'ok', head:'Quando a convolução comum basta', html:'Se cada cópia termina dentro de seu próprio período, a convolução periódica e a comum dão os mesmos valores nesse período.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\text{as cópias se sobrepõem}\\iff W_X+W_Y>\\pi', label:'Condição de sobreposição',
        note:'Cada cópia se estende $W_X+W_Y$ para cada lado do seu centro; os centros estão a $2\\pi$ de distância.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'warn', head:'O que isto não é', html:'Esta sobreposição ocorre entre cópias de um espectro periódico, e pode acontecer em qualquer produto de sequências. O Módulo 7 tem outra sobreposição, entre cópias criadas pela amostragem; só essa é aliasing.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$X$ tem meia largura $\\pi/4$ e $Y$ tem meia largura $\\pi/2$.<div class="nsep"></div>As cópias de $Z$ se sobrepõem?',
        ask:{key:'m6-mult-c', choices:['Não','Sim'], answer:0,
          why:'Cada cópia termina em $\\pi/4+\\pi/2=3\\pi/4$, que é menor que $\\pi$.'}}]}
  ]}
]},

/* ============================================================ modulation */
{ id:'m6-mult-ex', module:'M6', nav:'Exemplo resolvido · modulação', title:'Modulação em Tempo Discreto', src:'p. 76',
  objective:'Levar um período de um trem de impulsos a uma convolução periódica e aplicar o peneiramento.',
  keywords:'modulação cosseno portadora trem de impulsos um período peneiramento pi/3 convolução periódica comutativa', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Exemplo resolvido', src:'p. 76'},
  {t:'title', text:'Modulação em Tempo Discreto'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$X(e^{j\\omega})$','$Y(e^{j\\omega})$: impulsos em $\\pm\\pi/3$']},
      svg:v=>{
      const f=cl(v?v.frame:0);
      const a=AXW(-3*PI,3*PI,PI,{yr:[-0.3,5.3],ylabel:'\\text{espectro}',yticksOverride:[0,1,PI],ytickfmt:piTick});
      markPeriod(a,3.75);
      fade(a,1-0.6*f,()=>a.curve(w=>lpf(w,PI/4),{color:C.in,n:9000}));
      fade(a,f,()=>{ for(let k=-2;k<=2;k++) for(const s of [1,-1]){ const w=s*PI/3+2*PI*k;
        if(Math.abs(w)<=3*PI) a.impulse(w,PI,{color:C.h,label:false}); } });
      return a.svg(); },
      caption:'A faixa de meia largura $\\pi/4$ e depois a transformada de $\\cos(\\pi n/3)$: impulsos de peso $\\pi$. Só dois deles ficam dentro do período marcado.'},
    {t:'legend', items:[['in','$X(e^{j\\omega})$'],['h','$Y(e^{j\\omega})$']]}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$X(e^{j\\omega})=1$ em $|\\omega|\\le\\pi/4$, $0$ até $\\pi$; $y[n]=\\cos(\\pi n/3)$.<div class="nsep"></div>Onde fica a faixa superior de $Z$ para $z[n]=x[n]\\,y[n]$?',
      ask:{key:'m6-mult-ex', choices:['$\\pi/12\\le\\omega\\le7\\pi/12$','$\\pi/3\\le\\omega\\le7\\pi/12$','$|\\omega|\\le7\\pi/12$'], answer:0}},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Método', html:'Escreva $Y$ como um trem de impulsos, mantenha os dois que estão dentro de um período e aplique o peneiramento. Cada impulso posiciona uma cópia de $X$.'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', tex:'Y(e^{j\\omega})=\\pi\\sum_{l=-\\infty}^{\\infty}\\Bigl[\\delta\\bigl(\\omega-\\tfrac{\\pi}{3}-2\\pi l\\bigr)+\\delta\\bigl(\\omega+\\tfrac{\\pi}{3}-2\\pi l\\bigr)\\Bigr]', label:'Passo 1 · A portadora',
        note:'Em um período só resta $l=0$: peso $\\pi$ em $\\theta=\\pm\\pi/3$.'}]},
    {t:'reveal', at:3, items:[
      {t:'eq', tex:'\\begin{aligned}Z(e^{j\\omega})&=\\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi}Y(e^{j\\theta})\\,X\\bigl(e^{j(\\omega-\\theta)}\\bigr)\\,\\d\\theta\\\\&=\\frac{\\pi}{2\\pi}\\Bigl[X\\bigl(e^{j(\\omega-\\frac{\\pi}{3})}\\bigr)+X\\bigl(e^{j(\\omega+\\frac{\\pi}{3})}\\bigr)\\Bigr]\\end{aligned}', label:'Passo 2 · Peneiramento',
        note:'A convolução periódica é comutativa, então $Y$ pode vir primeiro.'}]}
  ]}
]},

{ id:'m6-mult-ex-b', module:'M6', nav:'Modulação · o espectro', title:'Espectro da Sequência Modulada', src:'p. 76',
  objective:'Calcular as bordas das faixas do espectro modulado e verificá-las com z[0].',
  keywords:'espectro modulado bordas das faixas pi/12 7pi/12 meia altura verificação z[0]=1/4 sobreposição perto de 0 e pi esboço', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Exemplo resolvido', src:'p. 76'},
  {t:'title', text:'Espectro da Sequência Modulada'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, sketch:{label:'Esboce $Z(e^{j\\omega})$ nos eixos e depois confira.'}, svg:()=>{
      const a=nameBelow(o=>AXW(-3*PI,3*PI,PI,o),{yr:[-0.3,1.6],ylabel:'\\text{espectro}',yticksOverride:[0,0.5,1],ytickfmt:v=>String(v)});
      skArea(a);
      fade(a,.4,()=>a.curve(w=>lpf(w,PI/4),{color:C.in,n:9000,dash:'9 6'}));
      markPeriod(a,1.22);
      a.raw('<g class="sk-key">');
      a.curve(w=>0.5*lpf(w-PI/3,PI/4)+0.5*lpf(w+PI/3,PI/4),{color:C.out,n:12000});
      a.raw('</g>');
      return a.svg(); },
      caption:'A faixa esmaecida é $X$. Esboce $Z$ para $\\omega_0=\\pi/3$ em três períodos e depois mostre a resposta.'},
    {t:'legend', items:[['in','$X(e^{j\\omega})$',true],['out','$Z(e^{j\\omega})$']]}
  ], right:[
    {t:'eq', key:true, tex:'Z(e^{j\\omega})=\\tfrac12X\\bigl(e^{j(\\omega-\\omega_0)}\\bigr)+\\tfrac12X\\bigl(e^{j(\\omega+\\omega_0)}\\bigr)', label:'Solução',
      note:'O fator $\\tfrac{1}{2\\pi}\\cdot\\pi=\\tfrac12$ define a altura de cada cópia.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\frac{\\pi}{3}-\\frac{\\pi}{4}=\\frac{\\pi}{12},\\qquad \\frac{\\pi}{3}+\\frac{\\pi}{4}=\\frac{7\\pi}{12}', label:'Bordas das faixas',
        note:'A cópia espelhada cobre $-7\\pi/12\\le\\omega\\le-\\pi/12$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Verificação', html:'$z[0]=x[0]\\cos0=\\tfrac14$. Por $Z$: duas faixas de altura $\\tfrac12$ e largura $\\tfrac{\\pi}{2}$ têm área $\\tfrac{\\pi}{2}$, e $\\tfrac{\\pi/2}{2\\pi}=\\tfrac14$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'warn', head:'Onde as cópias se encontram', html:'As cópias só ficam separadas para $\\pi/4\\le\\omega_0\\le3\\pi/4$. Um $\\omega_0$ menor faz com que se sobreponham em $\\omega=0$; um maior faz com que se sobreponham em $\\omega=\\pm\\pi$, com as cópias do período seguinte.'}]}
  ]}
]},

/* ============================================================ windows */
{ id:'m6-leak', module:'M6', nav:'Vazamento · um cosseno por uma janela', title:'Um Cosseno Visto por uma Janela',
  objective:'Ver um cosseno mantido por L amostras transformar cada raia espectral num lóbulo principal de largura 4π/L com lóbulos laterais.',
  keywords:'vazamento espectral janela retangular registro finito cosseno nucleo de dirichlet lobulo principal 4pi/L lobulos laterais propriedade da multiplicacao', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Convolução e multiplicação'},
  {t:'title', text:'Um Cosseno Visto por uma Janela'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[
        {k:'w', label:'$\\omega_0$', min:1/8, max:7/8, step:1/16, v:1/4, show:v=>'$'+s5PiTex(v)+'$'},
        {k:'L', label:'$L$', min:8, max:32, step:1, v:16, show:v=>'$'+v+'$'}]},
      svg:v=>{
      const w0=(v?v.w:0.25)*PI, L=v?v.L:16;
      const x=[]; for(let n=0;n<L;n++) x.push(Math.cos(w0*n));
      return s5Stack([380,414], [0.36,0.48], h=>{
        const a=nameBelow(AX,{h,xr:[-4.5,36.5],yr:[-1.35,1.35],xlabel:'n',ylabel:'x[n]',yticksOverride:[-1,0,1],ytickfmt:v=>String(v),xtarget:8});
        fade(a,.25,()=>a.stem(D(n=>n>=0&&n<L?NaN:Math.cos(w0*n),-4,36).filter(p=>isFinite(p[1])),{color:C.in,r:2.6}));
        a.stem(D(n=>Math.cos(w0*n),0,L-1),{color:C.in,r:3});
        return a.svg(); }, h=>{
        const a=AXW(-3*PI,3*PI,PI,{h,yr:[-0.1,1.45],ylabel:'\\tfrac{2}{L}\\,|X(e^{j\\omega})|',yticksOverride:[0,0.5,1],ytickfmt:v=>String(v)});
        for(let k=-1;k<=1;k++) for(const s of [1,-1]) a.poly([[s*w0+2*PI*k,0],[s*w0+2*PI*k,1.15]],{color:C.in,width:1,dash:'3 4'});
        markPeriod(a,1.3);
        a.curve(w=>2/L*s5Mag(x,w),{color:C.out,n:3600});
        return a.svg(); }); },
      caption:'O painel de cima mantém $L$ amostras de $\\cos(\\omega_0 n)$; as esmaecidas são descartadas. As linhas tracejadas marcam $\\pm\\omega_0$, onde o cosseno sem fim tem seus impulsos.'}
  ], right:[
    {t:'eq', tex:'X(e^{j\\omega})=\\tfrac12\\,W\\bigl(e^{j(\\omega-\\omega_0)}\\bigr)+\\tfrac12\\,W\\bigl(e^{j(\\omega+\\omega_0)}\\bigr)', label:'Janela vezes cosseno',
      note:'Aqui $x[n]=\\cos(\\omega_0 n)\\,w[n]$, com $w[n]=1$ para $0\\le n\\le L-1$. Pela propriedade da multiplicação, cada raia do cosseno vira uma cópia da transformada $W$ da janela.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'warn', head:'Uma raia vira um lóbulo', html:'$|W(e^{j\\omega})|=\\bigl|\\sin(\\omega L/2)/\\sin(\\omega/2)\\bigr|$ chega a zero pela primeira vez em $\\omega=\\pm2\\pi/L$, então cada raia se espalha num lóbulo principal de largura $4\\pi/L$. Seus lóbulos laterais vazam para todas as outras frequências.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'Um cosseno é mantido por $L=16$ amostras.<div class="nsep"></div>O que acontece com seu lóbulo principal quando $L=32$?',
        ask:{key:'m6-leak', choices:['Fica com metade da largura','Fica com o dobro da largura','Mantém a largura'], answer:0,
          why:'A largura é $4\\pi/L$: $\\pi/4$ para $L=16$ e $\\pi/8$ para $L=32$.'}}]}
  ]}
]},

{ id:'m6-leak-b', module:'M6', nav:'Vazamento · uma janela mais suave', title:'Uma Janela Mais Suave',
  objective:'Comparar a janela retangular e a janela de Hann num registro que contém um cosseno forte e um fraco.',
  keywords:'janela de hann janela retangular vazamento espectral lobulos laterais dB lobulo principal 8pi/L -13 dB -31 dB cosseno fraco escondido analise espectral', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Convolução e multiplicação'},
  {t:'title', text:'Uma Janela Mais Suave'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['Janela retangular','Janela de Hann']},
      svg:v=>{
      const f=cl(v?v.frame:0), L=S5L;
      const win=n=>(n<0||n>L-1)?0:(1-f)+f*s5Hann(n,L);
      const xr=n=>Math.cos(S5W1*n)+S5A2*Math.cos(S5W2*n);
      const x=[]; for(let n=0;n<L;n++) x.push(xr(n)*win(n));
      let pk=0; for(let i=0;i<=400;i++) pk=Math.max(pk,s5Mag(x,S5W1+(i-200)*PI/6400));
      const FL=100, dB=w=>Math.max(20*Math.log10(Math.max(s5Mag(x,w)/pk,1e-12)),-FL)+FL;
      return s5Stack([380,414], [0.34,0.42], h=>{
        const a=AX({h,xr:[-2.5,52.5],yr:[-1.35,1.35],xlabel:'n',ylabel:'x[n]\\,w[n]',yticksOverride:[-1,0,1],ytickfmt:v=>String(v),xtarget:8});
        a.curve(win,{color:C.h,n:1400,dash:'9 6'}); a.curve(t=>-win(t),{color:C.h,n:1400,dash:'9 6'});
        a.stem(D(n=>xr(n)*win(n),-2,52),{color:C.in,r:2.6});
        return a.svg(); }, h=>{
        const a=AXW(-2*PI,2*PI,PI/2,{h,yr:[-4,114],ylabel:'|X(e^{j\\omega})|\\;(\\text{dB})',yticksOverride:P.labelScale()>1?[20,60,100]:[20,40,60,80,100],ytickfmt:v=>String(v-FL)});
        markPeriod(a,108);
        a.curve(dB,{color:C.out,n:5200,width:1.8});
        a.poly([[S5W2,0],[S5W2,87]],{color:C.muted,width:1,dash:'3 4'});
        return a.svg(); }); },
      caption:'$x[n]=\\cos(\\pi n/4)+0.01\\cos(21\\pi n/32)$ mantido por $L=32$ amostras, em dB em relação ao pico forte. A linha tracejada marca $\\omega_2=21\\pi/32$.'},
    {t:'legend', items:[['in','$x[n]\\,w[n]$'],['h','$\\pm w[n]$',true]]}
  ], right:[
    {t:'note', kind:'warn', head:'Um cosseno fraco se esconde', html:'O segundo cosseno é $40$ dB mais fraco que o primeiro. Sob a janela retangular, seu pico fica abaixo dos lóbulos laterais do cosseno forte, perto de $-21$ dB.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'ok', head:'O que a janela de Hann troca', html:'<div class="cmp"><div><span class="cmp-h">Retangular</span>Lóbulo principal de largura $4\\pi/L$. Maior lóbulo lateral em cerca de $-13$ dB.</div><div><span class="cmp-h">Hann</span>$w[n]=\\sin^2(\\pi n/L)$. Lóbulo principal de largura $8\\pi/L$. Maior lóbulo lateral em cerca de $-31$ dB.</div></div>'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'O cosseno fraco fica $10$ vezes mais fraco, $-60$ dB.<div class="nsep"></div>A janela de Hann ainda o mostra?',
        ask:{key:'m6-leak-b', choices:['Não','Sim'], answer:0,
          why:'Perto de $\\omega_2$, os lóbulos laterais de Hann do cosseno forte chegam a cerca de $-54$ dB, acima de $-60$ dB.'}}]}
  ]}
]},

/* ============================================================ spectrogram */
{ id:'m6-stft', module:'M6', nav:'Espectro ao longo do tempo', title:'Espectro ao Longo do Tempo',
  objective:'Construir um espectrograma uma coluna por vez: deslizar uma janela ao longo da sequência e tomar a magnitude da TFTD de cada trecho.',
  keywords:'espectrograma transformada de fourier de tempo curto janela deslizar coluna mapa tempo frequencia pares de tons notas hann', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Convolução e multiplicação'},
  {t:'title', text:'Espectro ao Longo do Tempo'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'m', label:'$m$', min:0, max:S5N-S5L, step:S5HOP, v:S5N-S5L, show:v=>'$n='+v+'\\ldots'+(v+S5L-1)+'$'}]},
      svg:v=>{
      const m=v?v.m:S5N-S5L, ROWS=48;
      return s5Stack([380,414], [0.38,0.47], h=>{
        const a=AX({h,xr:[-4,S5N+4],yr:[-2.4,2.4],xlabel:'n',ylabel:'x[n]',yticksOverride:[-2,0,2],ytickfmt:v=>String(v),xtarget:8});
        for(let k=1;k<4;k++) a.vline(k*S5SEG-0.5,{color:C.muted,opacity:.55});
        a.under(`<rect x="${a.sx(m-0.5).toFixed(2)}" y="${a.y1}" width="${(a.sx(m+S5L-0.5)-a.sx(m-0.5)).toFixed(2)}" height="${a.y0-a.y1}" fill="${C.h}" fill-opacity=".14"/>`);
        fade(a,.3,()=>a.stem(D(n=>n>=m&&n<m+S5L?NaN:s5Tones(n),0,S5N-1).filter(p=>isFinite(p[1])),{color:C.in,r:1.3,width:1}));
        a.stem(D(s5Tones,m,m+S5L-1),{color:C.in,r:1.6,width:1.2});
        a.curve(t=>t<m-0.5||t>m+S5L-0.5?NaN:2*s5Hann(t-m,S5L),{color:C.h,n:1600,dash:'9 6'});
        return a.svg(); }, h=>{
        const a=AX({h,xr:[-4,S5N+4],yr:[0,PI],xlabel:'n',ylabel:'\\omega',yticksOverride:[0,PI/4,PI/2,3*PI/4,PI],ytickfmt:piTick,xtarget:8,yticksLeft:false,grid:false});
        const cells=[];
        for(let mm=0;mm<=m;mm+=S5HOP){ const col=s5Column(mm,ROWS), c=mm+S5L/2;
          const xa=a.sx(c-S5HOP/2), xb=a.sx(c+S5HOP/2);
          col.forEach((d,r)=>{ const op=cl(1+d/30); if(op<=0.02) return;
            const ya=a.sy((r+1)*PI/ROWS), yb=a.sy(r*PI/ROWS);
            cells.push(`<rect x="${xa.toFixed(2)}" y="${ya.toFixed(2)}" width="${(xb-xa).toFixed(2)}" height="${(yb-ya).toFixed(2)}" fill="${C.in}" fill-opacity="${op.toFixed(3)}"/>`); }); }
        a.under('<g shape-rendering="crispEdges">'+cells.join('')+'</g>');
        for(let k=1;k<4;k++) a.vline(k*S5SEG-0.5,{color:C.muted,opacity:.55});
        const c=m+S5L/2;
        a.rect(c-S5HOP/2,0,c+S5HOP/2,PI,{stroke:C.h,width:2});
        return a.svg(); }); },
      caption:'Quatro notas de $48$ amostras, cada uma um par de tons, vistas pela janela sombreada. Cor mais forte é magnitude maior, numa faixa de $30$ dB.'}
  ], right:[
    {t:'eq', tex:'X_m(e^{j\\omega})=\\sum_{n=m}^{m+L-1}x[n]\\,w[n-m]\\,e^{-j\\omega n}', label:'Uma coluna',
      note:'A coluna $m$ é $|X_m(e^{j\\omega})|$, para uma janela de Hann com $L=32$. Ela é par em $\\omega$ e se repete a cada $2\\pi$, então basta $0\\le\\omega\\le\\pi$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'warn', head:'Lendo o mapa', html:'O tempo corre para a direita e a frequência para cima. Cada nota aparece como duas faixas, uma para cada um de seus tons. Uma janela que abrange duas notas dá uma coluna borrada.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'As mesmas notas, vistas por uma janela de Hann com $L=64$.<div class="nsep"></div>O que acontece com o mapa?',
        ask:{key:'m6-stft', choices:['Faixas mais estreitas, mais borrão','Faixas mais largas, menos borrão','Nada muda'], answer:0,
          why:'O lóbulo principal $8\\pi/L$ fica com metade da largura, mas uma janela de $64$ amostras abrange uma troca de nota em mais colunas.'}}]}
  ]}
]},

realGallery({ id:'m6-real-conv', nav:'Filtros e produtos ao nosso redor',
  title:'Filtros e Produtos ao Nosso Redor', eyebrow:'Módulo 6 · Convolução e multiplicação', src:'pp. 73–76',
  objective:'Reconhecer convolução e multiplicação de sequências em sinais do dia a dia.',
  keywords:'exemplos media movel eletricidade eco audio filtro cascata chopper amplificador convolucao multiplicacao',
  figs:[
    [()=>{ const x=n=>12+3*Math.sin(2*PI*n/7)+1.6*Math.sin(2.3*n+1)+1.1*Math.cos(1.7*n);
      const y=n=>{ let s=0; for(let k=0;k<7;k++) s+=x(n-k); return s/7; };
      const a=P.Axes(EXO({xr:[-1,29],xlabel:'n\\;(\\text{dia})',ylabel:'\\text{energia}\\;(\\text{kWh})',xstep:7,yr:[0,27]}));
      a.stem(D(x,0,28),{color:C.in,r:2.4});
      a.stem(D(y,0,28),{color:C.out,r:2.6});
      return a.svg(); }, 'Consumo diário de eletricidade e sua média de $7$ dias $y[n]=\\tfrac17\\sum_{k=0}^{6}x[n-k]$: uma convolução.',
      [['in','$x[n]$'],['out','$y[n]$']]],
    [()=>{ const x=n=>n<0?0:Math.pow(0.7,n)*Math.cos(1.2*n);
      const a=P.Axes(EXO({xr:[-1,25],yr:[-1.0,1.35],xlabel:'n\\;(\\text{ms})',ylabel:'y[n]',xstep:5}));
      a.stem(D(n=>x(n)+0.6*x(n-10),0,24),{color:C.out,r:2.4});
      return a.svg(); }, 'Uma palma $x[n]=0.7^{n}\\cos(1.2n)\\,u[n]$ e seu eco $10\\ \\text{ms}$ depois: $y[n]=x[n]+0.6\\,x[n-10]$.'],
    [()=>{ const H=f=>{ const w=2*PI*f/8; return 0.5/Math.sqrt(1.25-Math.cos(w))*Math.abs(Math.cos(w/2)); };
      const a=P.Axes(EXO({xr:[-12,12],yr:[-0.1,1.5],xlabel:'f\\;(\\text{kHz})',ylabel:'|H|',xstep:4,yticksLeft:true}));
      s5PeriodKHz(a,1.2,4);
      a.curve(H,{color:C.h,n:2400});
      return a.svg(); }, 'Dois suavizadores em cascata a $8\\ \\text{kHz}$: $|H|=|H_1|\\,|H_2|$, $H_1=\\tfrac{0.5}{1-0.5e^{-j\\omega}}$, $H_2=\\tfrac{1+e^{-j\\omega}}{2}$, $\\omega=\\tfrac{2\\pi f}{8}$.'],
    [()=>{ const x=t=>4+Math.sin(2*PI*t/24);
      const a=P.Axes(EXO({xr:[-1,25],xlabel:'n\\;(\\text{ms})',ylabel:'v[n]\\;(\\text{mV})',xstep:4,yr:[-6.2,8.4]}));
      a.curve(x,{color:C.in,dash:'9 6',n:600}); a.curve(t=>-x(t),{color:C.in,dash:'9 6',n:600});
      a.stem(D(n=>x(n)*Math.cos(PI*n),0,24),{color:C.out,r:2.4});
      return a.svg(); }, 'Um chopper inverte uma amostra sim, outra não, da tensão de um sensor $x[n]=4+\\sin(2\\pi n/24)$: $v[n]=x[n]\\cos(\\pi n)$.',
      [['in','$\\pm x[n]$',true],['out','$v[n]$']]]
  ],
  notes:[
    {t:'note', kind:'def', head:'Duas operações', html:'Uma média, um eco e uma cascata de filtros fazem convolução no tempo. Um chopper multiplica no tempo.'},
    {t:'note', kind:'warn', head:'Por que isso importa', html:'O chopper move a faixa de $x$ para $\\omega=\\pi$, ao lado da cópia do período vizinho.'}
  ]}),

labScene({ id:'m6-lab-i5', lab:'I5', nav:'Filtragem e modulação', title:'Produtos e Convolução Periódica', src:'pp. 73–76',
  objective:'Filtrar ou modular uma sequência e ver o produto ou a convolução periódica se formar ao longo de vários períodos.',
  keywords:'laboratorio convolucao multiplicacao filtro ideal primeira ordem modulacao portadora cos convolucao periodica sobreposicao copias' }),

codeScene({ id:'m6-code-conv', nav:'Convolução e multiplicação', title:'Convolução e Multiplicação em Código', src:'pp. 73–76', eyebrow:'Convolução e multiplicação em código',
  objective:'Verificar as propriedades da convolução e da multiplicação para sequências em MATLAB e em Python, e prever cada resultado antes de executar.',
  keywords:'codigo matlab python convolucao sequencias exponenciais passa-baixas ideal convolucao periodica modulacao executar' }),


/* </m6-s5> */

/* <m6-s6> ============================================ 6.6 difference equations */


/* ============================================================ frequency response */
{ id:'m6-freqresp', module:'M6', nav:'Equações de diferenças', title:'Resposta em Frequência a partir de uma Equação de Diferenças', src:'pp. 77–78',
  objective:'Transformar uma equação de diferenças linear com coeficientes constantes numa razão de polinômios em e^{-jω}.',
  keywords:'equacao de diferencas resposta em frequencia razao polinomios e^{-j omega k} LCCDE coeficientes constantes causal estavel', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Equações de diferenças', src:'pp. 77–78'},
  {t:'title', text:'Resposta em Frequência a partir de uma Equação de Diferenças'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>P.blocks({w:560,h:380,items:[
      {t:'arrow',x1:14,y1:110,x2:150,y2:110,color:C.in},
      {t:'text',x:80,y:86,label:'X(e^{j\\omega})',tex:true,fs:16,color:C.in},
      {t:'box',x:150,y:36,w:260,h:148,label:'\\dfrac{\\sum_k b_k e^{-j\\omega k}}{\\sum_k a_k e^{-j\\omega k}}',tex:true,fs:17},
      {t:'arrow',x1:410,y1:110,x2:546,y2:110,color:C.out},
      {t:'text',x:478,y:86,label:'Y(e^{j\\omega})',tex:true,fs:16,color:C.out},
      {t:'text',x:280,y:P.labelScale()>1?216:206,label:'\\text{uma razão de polinômios em }e^{-j\\omega}',tex:true,fs:15,color:C.slate},
      {t:'box',x:20,y:262,w:170,h:66,label:'H(e^{j\\omega})',tex:true,fs:18},
      {t:'arrow',x1:190,y1:295,x2:370,y2:295,label:'\\text{frações parciais}',tex:true,color:C.coral},
      {t:'box',x:370,y:262,w:170,h:66,label:'h[n]',tex:true,fs:19,color:C.h},
      {t:'text',x:280,y:364,label:'\\text{cada termo se inverte com }a^{n}u[n]\\leftrightarrow\\tfrac{1}{1-ae^{-j\\omega}}',tex:true,fs:14,color:C.slate}
    ]}), caption:'A recursão vira um único fator algébrico. As frações parciais dão então a resposta ao impulso.'}
  ], right:[
    {t:'eq', tex:'\\sum\\nolimits_{k=0}^{N}a_k\\,y[n-k]=\\sum\\nolimits_{k=0}^{M}b_k\\,x[n-k]', label:'Linear, coeficientes constantes'},
    {t:'reveal', at:1, items:[
      {t:'eq', key:true, tex:'\\begin{aligned}Y(e^{j\\omega})\\sum\\nolimits_{k=0}^{N}a_ke^{-j\\omega k}&=X(e^{j\\omega})\\sum\\nolimits_{k=0}^{M}b_ke^{-j\\omega k}\\\\ H(e^{j\\omega})=\\frac{Y(e^{j\\omega})}{X(e^{j\\omega})}&=\\frac{\\sum_{k=0}^{M}b_ke^{-j\\omega k}}{\\sum_{k=0}^{N}a_ke^{-j\\omega k}}\\end{aligned}', label:'Resposta em frequência',
        note:'Tome a TFTD dos dois lados. Um deslocamento de $k$ amostras vira o fator $e^{-j\\omega k}$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Quando $H(e^{j\\omega})$ existe', html:'Só para um sistema estável, $\\sum_n|h[n]|<\\infty$. Aqui todo fator tem $|a|<1$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$y[n]-\\tfrac12y[n-1]=x[n]+x[n-1]$.<div class="nsep"></div>Quanto vale $H(e^{j\\pi})$?',
        ask:{key:'m6-freqresp', choices:['$0$','$4$','$4/3$'], answer:0,
          why:'Em $\\omega=\\pi$, $e^{-j\\pi}=-1$, então o numerador $1+e^{-j\\pi}$ é $0$.'}}]}
  ]}
]},

{ id:'m6-ex-diff', module:'M6', nav:'Exemplo resolvido · segunda ordem', title:'Equação de Diferenças de Segunda Ordem', src:'p. 78',
  objective:'Ler a resposta em frequência de uma recursão de segunda ordem, fatorá-la e separá-la em frações parciais.',
  keywords:'exemplo resolvido segunda ordem equacao de diferencas fatorar fracoes parciais A=4 B=-2 encobrimento', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Exemplo resolvido', src:'p. 78'},
  {t:'title', text:'Equação de Diferenças de Segunda Ordem'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=AXW(-3*PI,3*PI,PI,{pad:{l:84,r:24,t:20,b:34},yr:[-0.75,7.6],ylabel:'|H(e^{j\\omega})|',
        yticksOverride:[1.0667,5.3333],ytickfmt:v=>v.toFixed(4)});
      a.curve(w=>2*geoMag(w,0.5)*geoMag(w,0.25),{color:C.h,n:4000});
      markPeriod(a,6.7);
      return a.svg(); },
      caption:'A magnitude da resposta em frequência em três períodos. Ela é máxima em $\\omega=0$ e mínima em $\\omega=\\pm\\pi$: uma recursão passa-baixas.'}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'O sistema causal $y[n]-\\tfrac34y[n-1]+\\tfrac18y[n-2]=2x[n]$. Determine $H(e^{j\\omega})$ e $h[n]$.<div class="nsep"></div>Quanto vale $h[0]$?',
      ask:{key:'m6-ex-diff', choices:['$2$','$4$','$0$'], answer:0}},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Método', html:'<ol class="steps"><li>Leia $H(e^{j\\omega})$ nos coeficientes e fatore o denominador.</li><li>Separe-a em frações parciais em $z=e^{-j\\omega}$, um nome para a álgebra.</li></ol>'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', tex:'H(e^{j\\omega})=\\frac{2}{1-\\tfrac34e^{-j\\omega}+\\tfrac18e^{-j2\\omega}}=\\frac{2}{\\bigl(1-\\tfrac12e^{-j\\omega}\\bigr)\\bigl(1-\\tfrac14e^{-j\\omega}\\bigr)}', label:'Passo 1 · Leia e fatore',
        note:'Verificação: $\\tfrac12+\\tfrac14=\\tfrac34$ e $\\tfrac12\\cdot\\tfrac14=\\tfrac18$.'}]},
    {t:'reveal', at:3, items:[
      {t:'eq', tex:'\\begin{gathered}\\frac{2}{\\bigl(1-\\tfrac12z\\bigr)\\bigl(1-\\tfrac14z\\bigr)}=\\frac{A}{1-\\tfrac12z}+\\frac{B}{1-\\tfrac14z}\\\\ A=\\frac{2}{1-\\tfrac14z}\\Big|_{z=2}=\\frac{2}{1-\\tfrac12}=4,\\qquad B=\\frac{2}{1-\\tfrac12z}\\Big|_{z=4}=\\frac{2}{1-2}=-2\\end{gathered}',
        label:'Passo 2 · Frações parciais',
        note:'Encubra um fator e tome $z$ no ponto em que ele se anula.'}]}
  ]}
]},

{ id:'m6-ex-diff-c', module:'M6', nav:'Segunda ordem · a resposta ao impulso', title:'Resposta ao Impulso do Exemplo', src:'p. 78',
  objective:'Inverter as frações parciais para obter a resposta ao impulso e verificá-la na recursão.',
  keywords:'exemplo resolvido resposta ao impulso h[n] 4 (1/2)^n - 2 (1/4)^n verificacao recursao estavel passa-baixas', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Exemplo resolvido', src:'p. 78'},
  {t:'title', text:'Resposta ao Impulso do Exemplo'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$h[n]$','$4(\\tfrac12)^{n}u[n]$ e $-2(\\tfrac14)^{n}u[n]$']},
      svg:v=>{
      const f=cl(v?v.frame:0);
      const a=AX({pad:{l:84,r:24,t:20,b:34},xr:[-3,14],yr:[-2.5,4.6],xlabel:'n',ylabel:'h[n]',yticksOverride:[-2,0,0.875,2,4],
        ytickfmt:v=>String(v),xtarget:8});
      const h=n=>n<0?0:4*Math.pow(0.5,n)-2*Math.pow(0.25,n);
      fade(a,1-0.75*f,()=>a.stem(D(h,-3,14),{color:C.h,showZero:true}));
      fade(a,f,()=>{
        a.stem(D(n=>n<0?0:4*Math.pow(0.5,n),0,14).map(([n,y])=>[n-0.22,y]),{color:C.mid});
        a.stem(D(n=>n<0?0:-2*Math.pow(0.25,n),0,14).map(([n,y])=>[n+0.22,y]),{color:C.in}); });
      return a.svg(); },
      caption:'A resposta ao impulso e, no segundo quadro, os dois termos que a compõem. A soma deles começa em $h[0]=2$.'},
    {t:'legend', items:[['h','$h[n]$'],['mid','$4(\\tfrac12)^{n}u[n]$'],['in','$-2(\\tfrac14)^{n}u[n]$']]}
  ], right:[
    {t:'eq', key:true, tex:'h[n]=4\\left(\\tfrac12\\right)^{n}u[n]-2\\left(\\tfrac14\\right)^{n}u[n]', label:'Solução',
      note:'Cada fração se inverte com $a^{n}u[n]\\leftrightarrow\\frac{1}{1-ae^{-j\\omega}}$, $|a|<1$.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\begin{aligned}h[0]&=4-2=2\\\\ h[1]-\\tfrac34h[0]&=1.5-1.5=0\\\\ h[2]-\\tfrac34h[1]+\\tfrac18h[0]&=0.875-1.125+0.25=0\\end{aligned}',
        label:'Verificação · a recursão com $x[n]=\\delta[n]$',
        note:'Pela solução, $h[1]=2-0.5=1.5$ e $h[2]=1-0.125=0.875$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'warn', head:'Leitura', html:'Os dois fatores têm $|a|<1$, então os dois termos decaem e o sistema é estável. $|H|$ cai de $5.3333$ em $\\omega=0$ para $1.0667$ em $\\omega=\\pm\\pi$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$y[n]-\\tfrac56y[n-1]+\\tfrac16y[n-2]=x[n]$.<div class="nsep"></div>Quais exponenciais compõem $h[n]$?',
        ask:{key:'m6-ex-diff-c', choices:['$(\\tfrac12)^{n}$ e $(\\tfrac13)^{n}$','$(\\tfrac56)^{n}$ e $(\\tfrac16)^{n}$','$(\\tfrac12)^{n}$ e $(\\tfrac16)^{n}$'], answer:0,
          why:'$\\tfrac12+\\tfrac13=\\tfrac56$ e $\\tfrac12\\cdot\\tfrac13=\\tfrac16$.'}}]}
  ]}
]},

/* ============================================================ repeated pole */
{ id:'m6-ex-pair', module:'M6', nav:'O par do polo repetido', title:'Par de Transformadas do Polo Repetido', src:'p. 79',
  objective:'Deduzir (n+1)a^n u[n] derivando o par da exponencial em relação a a.',
  keywords:'polo repetido par (n+1)a^n u[n] 1/(1-a e^{-j omega})^2 derivar em relacao a a deslocar o indice', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Equações de diferenças', src:'p. 79'},
  {t:'title', text:'Par de Transformadas do Polo Repetido'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'a', label:'$a$', min:0.1, max:0.8, step:0.05, v:0.25, show:v=>'$'+(+v).toFixed(2)+'$'}]},
      listen:{items:[
          {label:'Tocar um estágio', sound:v=>({f:s2play(s2first(s2noise(12000,79),v.a)), dur:1.5})},
          {label:'Tocar dois estágios', sound:v=>({f:s2play(s2first(s2first(s2noise(12000,79),v.a),v.a)), dur:1.5})}]},
      svg:v=>{
      const av=v?+v.a:0.25, s=D(n=>n<0?0:(n+1)*Math.pow(av,n),-3,20);
      const pk=Math.max(...s.map(p=>p[1]));
      const a=AX({h:320,xr:[-3,20],yr:[-0.12*pk,1.3*pk],xlabel:'n',ylabel:'(n+1)a^{n}u[n]',xtarget:8});
      a.stem(s,{color:C.mid,showZero:true});
      return a.svg(); },
      caption:'Um fator repetido exige esta sequência, $(n+1)a^{n}u[n]$. O fator $n+1$ eleva as primeiras amostras; o decaimento $a^{n}$ vence depois. Mova $a$. Dois estágios de $y[n]=a\\,y[n-1]+x[n]$ têm esta resposta ao impulso; a $8000$ amostras por segundo, um ruído passado por dois estágios soa mais abafado que por um.'}
  ], right:[
    {t:'eq', tex:'\\sum_{n=0}^{\\infty}a^{n}e^{-j\\omega n}=\\frac{1}{1-ae^{-j\\omega}},\\qquad |a|<1', label:'Início · o par da exponencial'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\sum_{n=1}^{\\infty}n\\,a^{n-1}e^{-j\\omega n}=\\frac{e^{-j\\omega}}{\\bigl(1-ae^{-j\\omega}\\bigr)^{2}}', label:'Passo 1 · Derive em relação a $a$',
        note:'$\\omega$ fica fixo. O termo $n=0$ não depende de $a$ e desaparece.'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', tex:'\\sum_{m=0}^{\\infty}(m+1)\\,a^{m}e^{-j\\omega m}=\\frac{1}{\\bigl(1-ae^{-j\\omega}\\bigr)^{2}}', label:'Passo 2 · Desloque o índice',
        note:'Faça $m=n-1$. Então $e^{-j\\omega n}=e^{-j\\omega}e^{-j\\omega m}$, e $e^{-j\\omega}$ se cancela dos dois lados.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'A sequência $(n+1)\\left(\\tfrac12\\right)^{n}u[n]$.<div class="nsep"></div>Quanto vale $X(e^{j0})$?',
        ask:{key:'m6-ex-pair', choices:['$4$','$2$','$\\tfrac14$'], answer:0,
          why:'$1/(1-\\tfrac12)^{2}=4$, a soma das amostras.'}}]}
  ]}
]},

{ id:'m6-ex-pair-b', module:'M6', nav:'Polo repetido · lendo o par', title:'Leitura do Par do Polo Repetido', src:'p. 79',
  objective:'Enunciar o par do polo repetido e justificar seu expoente e seu sinal algébrico.',
  keywords:'polo repetido par expoente 2 sinal menos erro comum 16/9 0.64 sinal trocado espectro', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Equações de diferenças', src:'p. 79'},
  {t:'title', text:'Leitura do Par do Polo Repetido'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['o par, $a=\\tfrac14$','com o sinal algébrico trocado']},
      svg:v=>{
      const f=cl(v?v.frame:0);
      const a=AXW(-3*PI,3*PI,PI,{pad:{l:84,r:24,t:20,b:34},yr:[-0.3,2.75],ylabel:'|X(e^{j\\omega})|',
        yticksOverride:[0.64,1.7778],ytickfmt:v=>v.toFixed(4)});
      a.curve(w=>geoMag(w,0.25)**2,{color:C.in,n:4000});
      fade(a,f,()=>a.curve(w=>1/(1+2*0.25*Math.cos(w)+0.0625),{color:C.err,n:4000,dash:'9 6'}));
      markPeriod(a,2.08);
      return a.svg(); },
      caption:'O espectro correto tem seu pico em $\\omega=0$. Um sinal algébrico trocado leva o pico para $\\omega=\\pm\\pi$; em $\\omega=0$ os dois diferem por um fator de $2.78$.'},
    {t:'legend', items:[['in','$1/(1-\\tfrac14e^{-j\\omega})^{2}$'],['err','$1/(1+\\tfrac14e^{-j\\omega})^{2}$',true]]}
  ], right:[
    {t:'eq', key:true, result:true, tex:'(n+1)a^{n}u[n]\\;\\longleftrightarrow\\;\\frac{1}{\\bigl(1-ae^{-j\\omega}\\bigr)^{2}},\\qquad |a|<1', label:'Resultado-chave · Par do polo repetido'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'ok', head:'De onde vêm os detalhes', html:'O expoente é $2$ porque uma derivada de $(1-ae^{-j\\omega})^{-1}$ dá o quadrado. O sinal algébrico continua negativo porque derivar em relação a $a$ não o muda.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'err', head:'Erro comum', html:'Escrever $(1+ae^{-j\\omega})^{2}$ ou $(1-ae^{-j\\omega})^{n}$. Em $\\omega=0$ com $a=\\tfrac14$, o par dá $\\tfrac{16}{9}=1.7778=\\sum_{n\\ge0}(n+1)(\\tfrac14)^{n}$, e um sinal de mais dá $0.64$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'O par com $a=-\\tfrac12$.<div class="nsep"></div>Onde, em $-\\pi<\\omega\\le\\pi$, $|X(e^{j\\omega})|$ é máximo?',
        ask:{key:'m6-ex-pair-b', choices:['$\\omega=0$','$\\omega=\\pi$','$\\omega=\\pi/2$'], answer:1,
          why:'Em $\\omega=\\pi$, $1+\\tfrac12e^{-j\\omega}=\\tfrac12$ é mínimo, então ali $|X|=4$.'}}]}
  ]}
]},

{ id:'m6-ex-diff-b', module:'M6', nav:'Exemplo resolvido · a saída', title:'Saída de um Sistema com Polo Repetido', src:'p. 79',
  objective:'Multiplicar as transformadas da entrada e do sistema e expandir uma transformada com um fator repetido.',
  keywords:'exemplo resolvido saida polo repetido fracoes parciais A=-4 B=-2 C=8 Y=HX z=0', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Exemplo resolvido', src:'p. 79'},
  {t:'title', text:'Saída de um Sistema com Polo Repetido'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=AXW(-3*PI,3*PI,PI,{pad:{l:84,r:24,t:20,b:34},yr:[-0.95,10.2],ylabel:'|Y(e^{j\\omega})|',
        yticksOverride:[0.8533,7.1111],ytickfmt:v=>v.toFixed(4)});
      a.curve(w=>2*geoMag(w,0.5)*geoMag(w,0.25)**2,{color:C.out,n:4000});
      markPeriod(a,8.9);
      return a.svg(); },
      caption:'O espectro da saída em três períodos. Ele é máximo em $\\omega=0$, onde vale $7.1111$, e mínimo em $\\omega=\\pm\\pi$, onde vale $0.8533$.'}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'O sistema do exemplo, com entrada $x[n]=\\left(\\tfrac14\\right)^{n}u[n]$. Determine $y[n]$.<div class="nsep"></div>Em quantos termos $Y$ se separa?',
      ask:{key:'m6-ex-diff-b', choices:['$3$','$2$','$4$'], answer:0}},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\begin{aligned}Y&=\\frac{2}{\\bigl(1-\\tfrac12z\\bigr)\\bigl(1-\\tfrac14z\\bigr)}\\cdot\\frac{1}{1-\\tfrac14z}=\\frac{2}{\\bigl(1-\\tfrac12z\\bigr)\\bigl(1-\\tfrac14z\\bigr)^{2}}\\\\ &=\\frac{A}{1-\\tfrac14z}+\\frac{B}{\\bigl(1-\\tfrac14z\\bigr)^{2}}+\\frac{C}{1-\\tfrac12z}\\end{aligned}',
        label:'Método · $Y=HX$ com $z=e^{-j\\omega}$',
        note:'O fator $1-\\tfrac14z$ agora aparece duas vezes.'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', tex:'\\begin{aligned}C&=\\frac{2}{\\bigl(1-\\tfrac14z\\bigr)^{2}}\\Big|_{z=2}=\\frac{2}{(\\tfrac12)^{2}}=8\\\\ B&=\\frac{2}{1-\\tfrac12z}\\Big|_{z=4}=\\frac{2}{1-2}=-2\\\\ A&=2-B-C=2+2-8=-4\\end{aligned}',
        label:'Passo 1 · Os coeficientes',
        note:'O encobrimento dá $C$ e $B$. Fazer $z=0$ na identidade dá $2=A+B+C$.'}]}
  ]}
]},

{ id:'m6-ex-diff-b2', module:'M6', nav:'Exemplo resolvido · a sequência de saída', title:'Sequência de Saída e sua Verificação', src:'p. 79',
  objective:'Montar a saída com o par do polo repetido e verificá-la por convolução direta.',
  keywords:'exemplo resolvido sequencia de saida y[n] polo repetido par verificacao convolucao y[0]=2 y[1]=2 decaimento', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Exemplo resolvido', src:'p. 79'},
  {t:'title', text:'Sequência de Saída e sua Verificação'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=AX({pad:{l:84,r:24,t:20,b:34},xr:[-3,16],yr:[-0.3,2.6],xlabel:'n',ylabel:'y[n]',xtarget:8,
        yticksOverride:[0,0.8125,1.375,2],ytickfmt:v=>String(v)});
      const y=n=>n<0?0:-4*Math.pow(0.25,n)-2*(n+1)*Math.pow(0.25,n)+8*Math.pow(0.5,n);
      a.stem(D(y,-3,16),{color:C.out,showZero:true});
      return a.svg(); },
      caption:'A saída. Ela vale $2$ em $n=0$ e em $n=1$ e depois decai como $\\left(\\tfrac12\\right)^{n}$, o fator mais lento.'}
  ], right:[
    {t:'eq', key:true, tex:'y[n]=-4\\left(\\tfrac14\\right)^{n}u[n]-2(n+1)\\left(\\tfrac14\\right)^{n}u[n]+8\\left(\\tfrac12\\right)^{n}u[n]', label:'Solução',
      note:'O termo do meio se inverte com o par do polo repetido.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'ok', head:'Verificação', html:'A solução dá $y[0]=-4-2+8=2$ e $y[1]=-1-1+4=2$. Diretamente, $y[0]=h[0]x[0]=2$ e $y[1]=h[0]x[1]+h[1]x[0]=0.5+1.5=2$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'warn', head:'Leitura', html:'O fator mais lento, $\\tfrac12$, define o decaimento: depois de algumas amostras, só resta $8(\\tfrac12)^{n}$. Sem o par do polo repetido, o termo do meio não poderia ser invertido.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'O mesmo sistema com entrada $x[n]=\\left(\\tfrac13\\right)^{n}u[n]$.<div class="nsep"></div>De quais frações parciais $Y$ precisa?',
        ask:{key:'m6-ex-diff-b2', choices:['três termos simples','um termo ao quadrado','dois termos simples'], answer:0,
          why:'$\\tfrac13$ difere dos dois fatores do sistema, $\\tfrac12$ e $\\tfrac14$, então cada fator aparece uma vez.'}}]}
  ]}
]},

/* ============================================================ an echo */
{ id:'m6-echo', module:'M6', nav:'Ouvindo um eco', title:'Ouvindo um Eco e Removendo-o', src:'pp. 77–78',
  objective:'Ouvir um eco, ver sua resposta em frequência como um pente e removê-lo com uma recursão que é estável para |α|<1.',
  keywords:'eco atraso pente resposta em frequencia alfa D remover eco sistema inverso recursao estavel som ouvir nota dedilhada',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Equações de diferenças', src:'pp. 77–78'},
  {t:'title', text:'Ouvindo um Eco e Removendo-o'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'al', label:'$\\alpha$', min:0.1, max:0.8, step:0.05, v:0.5, show:v=>'$'+(+v.toFixed(2))+'$'}]},
      listen:{items:[
          {label:'Tocar $x[n]$', sound:()=>({f:s2play(s6pluck(8000)), dur:1})},
          {label:'Tocar $y[n]$', sound:v=>({f:s2play(s6echo(s6pluck(8000),v.al,s6D)), dur:1})},
          {label:'Tocar $w[n]$', sound:v=>({f:s2play(s6undo(s6echo(s6pluck(8000),v.al,s6D),v.al,s6D)), dur:1})}]},
      svg:v=>{
      /* D = 3 in the figure: |1 + al e^{-j w D}| and its reciprocal */
      const al=v?v.al:0.5, E=w=>Math.sqrt(1+2*al*Math.cos(3*w)+al*al), top=1/(1-al);
      const ticks=[1-al,1+al].concat(top-(1+al) > 0.14*top ? [top] : []);
      const a=AXW(-3*PI,3*PI,PI,{h:340,yr:[-0.12*top,1.36*top],ylabel:'|H(e^{j\\omega})|',
        yticksOverride:ticks,ytickfmt:v=>''+(+v.toFixed(4))});
      a.curve(E,{color:C.h,n:4000});
      a.curve(w=>1/E(w),{color:C.out,n:4000});
      markPeriod(a,1.2*top);
      return a.svg(); },
      caption:'O eco e a recursão que o remove, para $D=3$, em três períodos; em todo $\\omega$ o produto dos dois valores é $1$. Os sons são uma nota dedilhada $x[n]$, seu eco $y[n]$ e a saída $w[n]$, a $8000$ amostras por segundo com $D=2000$, um atraso de $0.25$ s.'},
    {t:'legend', items:[['h','$|1+\\alpha e^{-j\\omega D}|$'],['out','$1/|1+\\alpha e^{-j\\omega D}|$']]}
  ], right:[
    {t:'eq', tex:'y[n]=x[n]+\\alpha\\,x[n-D]', label:'Eco',
      note:'Uma cópia multiplicada por $\\alpha$ chega $D$ amostras depois. Sua resposta $1+\\alpha e^{-j\\omega D}$ oscila entre $1-\\alpha$ e $1+\\alpha$, $D$ vezes em cada período.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'w[n]=y[n]-\\alpha\\,w[n-D]', label:'Removendo o eco',
        note:'Sua resposta é $1/(1+\\alpha e^{-j\\omega D})$, então ela devolve $x[n]$. Ela só é estável para $|\\alpha|<1$, quando sua resposta ao impulso $(-\\alpha)^{k}$ em $n=kD$ decai.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'Um eco com $\\alpha=0.8$.<div class="nsep"></div>Quais são o maior e o menor valor de $|1+\\alpha e^{-j\\omega D}|$?',
        ask:{key:'m6-echo', choices:['$1.8$ e $0.2$','$1.8$ e $0$','$1.64$ e $0.36$'], answer:0,
          why:'Os dois termos somam $1.8$ onde $e^{-j\\omega D}=1$ e deixam $0.2$ onde $e^{-j\\omega D}=-1$.'}}]}
  ]}
]},

realGallery({ id:'m6-real-diffeq', nav:'Equações de diferenças ao nosso redor',
  title:'Equações de Diferenças ao Nosso Redor', eyebrow:'Módulo 6 · Equações de diferenças', src:'pp. 77–79',
  objective:'Reconhecer recursões de primeira ordem em sequências do dia a dia e ler seu fator a.',
  keywords:'exemplos poupanca juros media movel exponencial cha esfriando leituras por minuto clube socios recursao polo',
  figs:[
    [()=>{ const a=P.Axes(EXO({xr:[-1,20],yr:[0,3000],xlabel:'n\\;(\\text{anos})',ylabel:'b[n]\\;(\\$)',xstep:5,yticksOverride:[0,1000,2000,3000]}));
      a.stem(D(n=>1000*Math.pow(1.05,n),0,20),{color:C.out,r:2.6});
      return a.svg(); }, 'Poupança a $5\\%$ ao ano: $b[n]=1.05\\,b[n-1]$, então $b[n]=1000(1.05)^{n}$.'],
    [()=>{ const a=P.Axes(EXO({xr:[-6,20],yr:[0,36],xlabel:'n\\;(\\text{s})',ylabel:'y[n]\\;(^{\\circ}\\text{C})',xstep:5,yticksOverride:[0,10,20,30],yticksLeft:true}));
      a.hline(30,{color:C.muted});
      a.stem(D(n=>n<0?20:30-10*Math.pow(0.8,n+1),-5,20),{color:C.out,r:2.6});
      return a.svg(); }, 'Um sensor suavizado por $y[n]=0.8\\,y[n-1]+0.2\\,x[n]$ depois de um salto para $30^{\\circ}$C: $y[n]=30-10(0.8)^{n+1}$.'],
    [()=>{ const a=P.Axes(EXO({xr:[-0.5,15],yr:[0,100],xlabel:'t\\;(\\text{min})',ylabel:'T\\;(^{\\circ}\\text{C})',xstep:5,yticksOverride:[0,22,50,90]}));
      a.curve(t=>t<0?NaN:22+68*Math.exp(-0.1625*t),{color:C.in,n:1200,dash:'9 6'});
      a.stem(D(n=>22+68*Math.pow(0.85,n),0,15),{color:C.out,r:2.6});
      return a.svg(); }, 'Chá lido a cada minuto: $T[n]=0.85\\,T[n-1]+3.3$, sobre $T(t)=22+68e^{-0.1625t}$.',
      [['in','$T(t)$',true],['out','$T[n]$']]],
    [()=>{ const a=P.Axes(EXO({xr:[-1,20],yr:[0,1150],xlabel:'n\\;(\\text{anos})',ylabel:'p[n]\\;(\\text{sócios})',xstep:5,yticksOverride:[0,500,1000]}));
      a.stem(D(n=>1000*(1-Math.pow(0.7,n+1)),0,20),{color:C.out,r:2.6});
      a.hline(1000,{color:C.muted});
      return a.svg(); }, 'Sócios de um clube: $p[n]=0.7\\,p[n-1]+300$, então $p[n]=1000(1-0.7^{n+1})$.']
  ],
  notes:[
    {t:'note', kind:'def', head:'Uma recursão, um fator', html:'Cada sequência obedece a uma recursão de primeira ordem $y[n]=a\\,y[n-1]+b\\,x[n]$. O fator $a$ define a rapidez com que ela cresce ou se acomoda.'},
    {t:'note', kind:'warn', head:'Por que isso importa', html:'O saldo da poupança tem $a=1.05>1$: ele cresce sem limite e não tem TFTD. As outras três têm $|a|<1$, então suas respostas em frequência existem.'}
  ]}),

labScene({ id:'m6-lab-i6', lab:'I6', nav:'Equações de diferenças', title:'Uma Equação de Diferenças e sua Resposta', src:'pp. 77–79',
  objective:'Posicionar os dois fatores de uma recursão de segunda ordem, escolher uma entrada e ler juntas a resposta em frequência, a resposta ao impulso e a saída.',
  keywords:'laboratorio equacao de diferencas raio do polo resposta em frequencia periodica resposta ao impulso fracoes parciais saida fator repetido' }),

codeScene({ id:'m6-code-diffeq', nav:'Equações de diferenças', title:'Equações de Diferenças em Código', src:'pp. 77–79', eyebrow:'Equações de diferenças em código',
  objective:'Executar equações de diferenças, suas respostas em frequência e suas frações parciais em MATLAB e em Python, e prever cada resultado antes de executar.',
  keywords:'codigo matlab python equacao de diferencas recursao resposta em frequencia fracoes parciais polo repetido saida executar' }),


/* </m6-s6> */

/* <m6-s7> ============================================ 6.7 summary */


/* ============================================================ summary */
{ id:'m6-tables', module:'M6', nav:'Resumo das propriedades', title:'Resumo das Propriedades da TFTD', src:'p. 76',
  objective:'Reunir todas as propriedades da transformada de Fourier de tempo discreto para consulta.',
  keywords:'resumo tabela propriedades lista referencia linearidade deslocamento expansao convolucao multiplicacao acumulacao primeira diferenca simetria parseval periodicidade',
  budget:'A reference table of properties in two columns, with one closing note.',
  slide:true, steps:1, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Referência', src:'p. 76'},
  {t:'title', text:'Resumo das Propriedades da TFTD'},
  {t:'cols', ratio:'c-6-6', left:[
    {t:'sub', text:'Operações sobre a sequência'},
    {t:'wex', rows:[
      ['Linearidade','$ax_1[n]+bx_2[n]\\;\\leftrightarrow\\;aX_1(e^{j\\omega})+bX_2(e^{j\\omega})$'],
      ['Deslocamento no tempo','$x[n-n_0]\\;\\leftrightarrow\\;e^{-j\\omega n_0}X(e^{j\\omega})$'],
      ['Deslocamento na frequência','$e^{j\\omega_0n}x[n]\\;\\leftrightarrow\\;X\\bigl(e^{j(\\omega-\\omega_0)}\\bigr)$'],
      ['Conjugação','$x^{*}[n]\\;\\leftrightarrow\\;X^{*}(e^{-j\\omega})$'],
      ['Reflexão no tempo','$x[-n]\\;\\leftrightarrow\\;X(e^{-j\\omega})$'],
      ['Expansão no tempo','$x_{(k)}[n]\\;\\leftrightarrow\\;X(e^{jk\\omega})$'],
      ['Convolução','$x[n]*h[n]\\;\\leftrightarrow\\;X(e^{j\\omega})H(e^{j\\omega})$'],
      ['Multiplicação','$x[n]y[n]\\;\\leftrightarrow\\;\\frac{1}{2\\pi}\\int_{2\\pi}X(e^{j\\theta})Y\\bigl(e^{j(\\omega-\\theta)}\\bigr)\\,\\d\\theta$']
    ]}
  ], right:[
    {t:'sub', text:'Periodicidade, somas, simetria e energia'},
    {t:'wex', rows:[
      ['Periodicidade','$X\\bigl(e^{j(\\omega+2\\pi)}\\bigr)=X(e^{j\\omega})$ para toda sequência'],
      ['Primeira diferença','$x[n]-x[n-1]\\;\\leftrightarrow\\;(1-e^{-j\\omega})X(e^{j\\omega})$'],
      ['Acumulação','$\\sum_{m=-\\infty}^{n}x[m]\\;\\leftrightarrow\\;\\frac{X(e^{j\\omega})}{1-e^{-j\\omega}}+\\pi X(e^{j0})\\sum_k\\delta(\\omega-2\\pi k)$'],
      ['Diferenciação na frequência','$n\\,x[n]\\;\\leftrightarrow\\;j\\,\\d X(e^{j\\omega})/\\d\\omega$'],
      ['Sequência real','$X(e^{-j\\omega})=X^{*}(e^{j\\omega})$: $|X|$ par, $\\angle X$ ímpar'],
      ['Real e par','$X(e^{j\\omega})$ real e par'],
      ['Real e ímpar','$X(e^{j\\omega})$ puramente imaginária e ímpar'],
      ['Partes par e ímpar','$\\Ev\\{x\\}\\leftrightarrow\\operatorname{Re}\\{X\\}$, $\\Od\\{x\\}\\leftrightarrow j\\operatorname{Im}\\{X\\}$'],
      ['Parseval','$\\sum_n|x[n]|^{2}=\\frac{1}{2\\pi}\\int_{2\\pi}|X(e^{j\\omega})|^{2}\\,\\d\\omega$']
    ]}
  ]},
  {t:'reveal', at:1, items:[
    {t:'note', kind:'warn', head:'Linhas com uma condição', html:'<b>Acumulação</b> mantém $\\pi X(e^{j0})\\sum_k\\delta(\\omega-2\\pi k)$ sempre que $\\sum_nx[n]\\neq0$. <b>Multiplicação</b> e <b>Parseval</b> integram sobre um único período de $2\\pi$, porque todo espectro aqui se repete com esse período.'}]}
]},

{ id:'m6-pairs', module:'M6', nav:'Pares de transformadas', title:'Pares da TFTD', src:'p. 76',
  objective:'Reunir todos os pares de transformadas de tempo discreto padrão que o curso usa.',
  keywords:'pares de transformadas tabela referencia amostra unitaria degrau exponencial polo repetido retangular dirichlet passa-baixas trem de impulsos cosseno seno sinc convencao',
  budget:'A reference table of pairs in two columns, with one closing note.',
  slide:true, steps:1, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Referência', src:'p. 76'},
  {t:'title', text:'Pares da TFTD'},
  {t:'cols', ratio:'c-6-6', left:[
    {t:'sub', text:'Sequências aperiódicas'},
    {t:'wex', rows:[
      ['Amostra unitária','$\\delta[n]\\;\\leftrightarrow\\;1$'],
      ['Amostra deslocada','$\\delta[n-n_0]\\;\\leftrightarrow\\;e^{-j\\omega n_0}$'],
      ['Degrau unitário','$u[n]\\;\\leftrightarrow\\;\\frac{1}{1-e^{-j\\omega}}+\\pi\\sum_k\\delta(\\omega-2\\pi k)$'],
      ['Exponencial unilateral','$a^{n}u[n]\\;\\leftrightarrow\\;\\frac{1}{1-ae^{-j\\omega}}$, $|a|<1$'],
      ['Polo repetido','$(n+1)a^{n}u[n]\\;\\leftrightarrow\\;\\frac{1}{(1-ae^{-j\\omega})^{2}}$, $|a|<1$'],
      ['Polo de ordem $r$','$\\frac{(n+r-1)!}{n!\\,(r-1)!}a^{n}u[n]\\;\\leftrightarrow\\;\\frac{1}{(1-ae^{-j\\omega})^{r}}$, $|a|<1$'],
      ['Exponencial bilateral','$a^{|n|}\\;\\leftrightarrow\\;\\frac{1-a^{2}}{1-2a\\cos\\omega+a^{2}}$, $|a|<1$'],
      ['Pulso retangular','$1$ em $|n|\\le N_1\\;\\leftrightarrow\\;\\frac{\\sin(\\omega(N_1+\\frac12))}{\\sin(\\omega/2)}$'],
      ['Banda passa-baixas ideal','$\\frac{\\sin(Wn)}{\\pi n}\\;\\leftrightarrow\\;1$ em $|\\omega|\\le W$, $0$ em $W<|\\omega|\\le\\pi$, $0<W<\\pi$']
    ]}
  ], right:[
    {t:'sub', text:'Sequências periódicas e trens de impulsos'},
    {t:'wex', rows:[
      ['Constante','$1\\;\\leftrightarrow\\;2\\pi\\sum_k\\delta(\\omega-2\\pi k)$'],
      ['Exponencial complexa','$e^{j\\omega_0n}\\;\\leftrightarrow\\;2\\pi\\sum_k\\delta(\\omega-\\omega_0-2\\pi k)$'],
      ['Cosseno','$\\cos(\\omega_0n)\\;\\leftrightarrow\\;\\pi\\sum_k\\bigl[\\delta(\\omega-\\omega_0-2\\pi k)+\\delta(\\omega+\\omega_0-2\\pi k)\\bigr]$'],
      ['Seno','$\\sin(\\omega_0n)\\;\\leftrightarrow\\;\\frac{\\pi}{j}\\sum_k\\bigl[\\delta(\\omega-\\omega_0-2\\pi k)-\\delta(\\omega+\\omega_0-2\\pi k)\\bigr]$'],
      ['Qualquer sequência periódica','$\\sum_{k=\\langle N\\rangle}a_ke^{jk(2\\pi/N)n}\\;\\leftrightarrow\\;2\\pi\\sum_k a_k\\delta\\bigl(\\omega-\\frac{2\\pi k}{N}\\bigr)$'],
      ['Trem de impulsos','$\\sum_k\\delta[n-kN]\\;\\leftrightarrow\\;\\frac{2\\pi}{N}\\sum_k\\delta\\bigl(\\omega-\\frac{2\\pi k}{N}\\bigr)$']
    ]}
  ]},
  {t:'reveal', at:1, items:[
    {t:'note', kind:'warn', head:'Para usar com a tabela', html:'Todo espectro se repete a cada $2\\pi$: cada soma em $k$ percorre todos os inteiros e põe uma cópia em cada período, e $a_{k+N}=a_k$. Os pares exponenciais exigem $|a|<1$. Escrita com uma sinc, a sequência passa-baixas é $\\frac{W}{\\pi}\\operatorname{sinc}(Wn)$, com $\\operatorname{sinc}(\\theta)=\\sin\\theta/\\theta$.'}]}
]},

{ id:'m6-quick', module:'M6', nav:'Verificação rápida', title:'Verificação rápida', src:'pp. 64–79',
  objective:'Verificar as ideias do módulo com doze previsões curtas.',
  keywords:'verificacao rapida prever periodicidade degrau unitario exponencial pulso passa-baixas cosseno trem de impulsos real par parseval convolucao expansao recursao',
  budget:'A set of twelve prediction cards; the questions carry no figure.',
  slide:true, steps:0, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Verificação rápida', src:'pp. 64–79'},
  {t:'title', text:'Verificação Rápida'},
  {t:'grid', cols:4, gap:'22px 20px', style:'flex:1;grid-auto-rows:1fr;padding-bottom:8px', items:[
    [{t:'note', kind:'def', head:'Periodicidade', html:'$X(e^{j0.3})=2-j$. Então $X\\bigl(e^{j(0.3+2\\pi)}\\bigr)$ é',
      ask:{key:'m6-qc0', choices:['$2-j$','$2+j$','$0$'], answer:0,
        why:'O período é $2\\pi$.'}}],
    [{t:'note', kind:'def', head:'Degrau unitário', html:'$u[n]$ tem impulsos espectrais de peso',
      ask:{key:'m6-qc1', choices:['$\\pi$','$2\\pi$','$1$'], answer:0,
        why:'A média $\\tfrac12$ dá $2\\pi\\cdot\\tfrac12$.'}}],
    [{t:'note', kind:'def', head:'Exponencial', html:'$x[n]=(0.2)^{n}u[n]$. Então $X(e^{j0})$ é',
      ask:{key:'m6-qc2', choices:['$1.25$','$0.8$','$5$'], answer:0,
        why:'$1/(1-0.2)=1.25$.'}}],
    [{t:'note', kind:'def', head:'Pulso', html:'$x[n]=1$ em $|n|\\le4$. Então $X(e^{j0})$ é',
      ask:{key:'m6-qc3', choices:['$9$','$4$','$8$'], answer:0,
        why:'$X(e^{j0})=\\sum_nx[n]$.'}}],
    [{t:'note', kind:'def', head:'Passa-baixas', html:'$\\sin(\\pi n/5)/(\\pi n)$ tem seu primeiro zero em $n=$',
      ask:{key:'m6-qc4', choices:['$5$','$1$','$10$'], answer:0,
        why:'Ali $\\pi n/5=\\pi$.'}}],
    [{t:'note', kind:'def', head:'Cosseno', html:'$\\cos(\\tfrac{9\\pi}{5}n)$ tem impulsos em $(-\\pi,\\pi]$ em $\\pm$',
      ask:{key:'m6-qc5', choices:['$\\pi/5$','$9\\pi/5$','$4\\pi/5$'], answer:0,
        why:'$\\tfrac{9\\pi}{5}-2\\pi=-\\tfrac{\\pi}{5}$.'}}],
    [{t:'note', kind:'def', head:'Trem de impulsos', html:'$\\sum_k\\delta[n-5k]$ tem impulsos de peso',
      ask:{key:'m6-qc6', choices:['$2\\pi/5$','$5$','$1/5$'], answer:0,
        why:'$2\\pi/N$ com $N=5$.'}}],
    [{t:'note', kind:'def', head:'Real e par', html:'$x[n]$ é real e par. Então $\\operatorname{Im}X(e^{j\\omega})$ é',
      ask:{key:'m6-qc7', choices:['$0$','$|X|$','$X$'], answer:0,
        why:'$x$ real e par dá $X$ real.'}}],
    [{t:'note', kind:'def', head:'Parseval', html:'$x[n]=2\\delta[n]-\\delta[n-2]$. Então $\\frac{1}{2\\pi}\\int_{2\\pi}|X|^{2}\\,\\d\\omega$ é',
      ask:{key:'m6-qc8', choices:['$5$','$1$','$3$'], answer:0,
        why:'$\\sum_n|x[n]|^{2}=4+1$.'}}],
    [{t:'note', kind:'def', head:'Convolução', html:'$X(e^{j0})=4$ e $H(e^{j0})=0.5$. Então $Y(e^{j0})$ é',
      ask:{key:'m6-qc9', choices:['$2$','$4.5$','$8$'], answer:0,
        why:'$Y=XH$ em todo $\\omega$.'}}],
    [{t:'note', kind:'def', head:'Expansão', html:'$X(e^{j3\\omega})$ se repete em $\\omega$ a cada',
      ask:{key:'m6-qc10', choices:['$2\\pi/3$','$2\\pi$','$6\\pi$'], answer:0,
        why:'$3\\omega$ precisa variar $2\\pi$.'}}],
    [{t:'note', kind:'def', head:'Recursão', html:'$y[n]-0.6\\,y[n-1]=x[n]$. Então $H(e^{j0})$ é',
      ask:{key:'m6-qc11', choices:['$2.5$','$1.6$','$0.4$'], answer:0,
        why:'$1/(1-0.6)=2.5$.'}}]
  ]}
]},

{ id:'m6-synth', module:'M6', nav:'Síntese do Módulo 6', title:'Módulo 6 — o que levar adiante', src:'pp. 64–79',
  dark:true, objective:'Consolidar o módulo e abrir a porta para a amostragem.',
  keywords:'sintese resumo modulo 6 TFTD DTFT periodicidade pares propriedades convolucao multiplicacao parseval equacao de diferencas proximo passo amostragem', steps:1, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Síntese', src:'pp. 64–79'},
  {t:'title', text:'Revisão do Módulo 6'},
  /* Ten results as prompts, in the order of the module: the student answers
     each one, then opens the card. The sketch on each card is the picture to
     remember. */
  {t:'raw', html:()=>RECALL.deck('m6', [
    {q:'De onde vem a TFTD?', glyph:G.limit,
     a:'Repita uma sequência finita com período $N$ e deixe $N$ crescer. $Na_k$ amostra uma única função de $\\omega$, e no limite essa função é $X(e^{j\\omega})$.'},
    {q:'Quais são as equações de análise e de síntese?', glyph:G.pair,
     a:'$X(e^{j\\omega})=\\sum_nx[n]e^{-j\\omega n}$ e $x[n]=\\frac{1}{2\\pi}\\int_{2\\pi}X(e^{j\\omega})e^{j\\omega n}\\,\\d\\omega$.'},
    {q:'Por que toda TFTD se repete?', glyph:G.period,
     a:'$e^{-j2\\pi n}=1$ em todo inteiro $n$, então $X\\bigl(e^{j(\\omega+2\\pi)}\\bigr)=X(e^{j\\omega})$. Um período contém toda a informação.'},
    {q:'A exponencial unilateral', glyph:G.expo,
     a:'$a^{n}u[n]\\leftrightarrow\\frac{1}{1-ae^{-j\\omega}}$, só para $|a|<1$.'},
    {q:'O pulso retangular', glyph:G.dirich,
     a:'$1$ em $|n|\\le N_1$ dá $\\frac{\\sin(\\omega(N_1+\\frac12))}{\\sin(\\omega/2)}$: real, periódica e com trocas de sinal.'},
    {q:'Uma sequência periódica', glyph:G.lines,
     a:'Impulsos de peso $2\\pi a_k$ em $\\omega=2\\pi k/N$ para todo inteiro $k$. Os pesos se repetem a cada $N$, então a figura se repete a cada $2\\pi$.'},
    {q:'Um atraso', glyph:G.shift,
     a:'$x[n-n_0]\\leftrightarrow e^{-j\\omega n_0}X(e^{j\\omega})$: a magnitude se mantém, a fase ganha $-\\omega n_0$.'},
    {q:'Convolução e multiplicação', glyph:G.conv,
     a:'$x*h\\leftrightarrow XH$. $xy\\leftrightarrow\\frac{1}{2\\pi}\\int_{2\\pi}X(e^{j\\theta})Y\\bigl(e^{j(\\omega-\\theta)}\\bigr)\\,\\d\\theta$, uma convolução periódica.'},
    {q:'Relação de Parseval', glyph:G.energy,
     a:'$\\sum_n|x[n]|^{2}=\\frac{1}{2\\pi}\\int_{2\\pi}|X(e^{j\\omega})|^{2}\\,\\d\\omega$, com $R=1\\,\\Omega$.'},
    {q:'Uma equação de diferenças', glyph:G.diffeq,
     a:'$H(e^{j\\omega})$ é uma razão de polinômios em $e^{-j\\omega}$. As frações parciais e os pares dão $h[n]$; um fator repetido exige $(n+1)a^{n}u[n]$.'}
  ], {cols:2})},
  {t:'reveal', at:1, items:[
    {t:'note', kind:'ok', head:'Onde começa o Módulo 7', html:'<span style="color:var(--graphite)">Muitas sequências são amostras de um sinal de tempo contínuo, $x[n]=x(nT)$. O Módulo 7 relaciona os dois espectros e diz quando as amostras bastam para reconstruir $x(t)$.</span>'}]}
]},

/* Four optional projects for students who want to try the module on their own
   computer. They carry no grade and no code: each card gives an aim, what it
   practises, a few steps and what to look for. The briefs state no numerical
   answer beyond ones checked in verify/. */
{ id:'m6-projects', module:'M6', nav:'Projetos para experimentar', title:'Projetos para Experimentar', src:'pp. 64–79',
  dark:true, objective:'Oferecer quatro projetos opcionais que usam a transformada de Fourier de tempo discreto em dados de sensor, tons, ecos e recursões.',
  keywords:'projetos matlab python media movel suavizacao bipe espectro eco sistema inverso cascata polo repetido',
  steps:0, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Projetos', src:'pp. 64–79'},
  {t:'title', text:'Projetos para Experimentar'},
  {t:'raw', html:()=>PROJECTS.deck('m6', [
    {title:'Suavização de uma leitura ruidosa', glyph:G.ema,
     aim:'Medir como uma média móvel exponencial remove ruído rápido.',
     learn:['Uma recursão de primeira ordem como filtro.',
            '$H(e^{j\\omega})$ lido em $\\omega=0$ e em $\\omega=\\pi$.',
            'Por que a saída suavizada fica atrasada em relação à entrada.'],
     steps:['Registre um sensor uma vez por segundo, ou gere uma rampa lenta mais ruído aleatório.',
            'Aplique $y[n]=0.9\\,y[n-1]+0.1\\,x[n]$ a esses dados.',
            'Trace $|H(e^{j\\omega})|=0.1/|1-0.9e^{-j\\omega}|$ de $-3\\pi$ a $3\\pi$.',
            'Experimente $0.5$ e $0.98$ no lugar de $0.9$.'],
     look:'$H(e^{j0})=1$, então a parte lenta passa inalterada. Em $\\omega=\\pi$, $|H|=0.1/1.9\\approx0.053$. Um fator maior suaviza mais e atrasa mais.'},
    {title:'O espectro de um bipe curto', glyph:G.beep,
     aim:'Ver como a duração de um tom define a largura de seu pico espectral.',
     learn:['A TFTD de uma sequência finita.',
            'Periodicidade: a figura se repete a cada $2\\pi$.',
            'Duração contra largura, como no pulso retangular.'],
     steps:['Gere $x[n]=\\cos(\\pi n/4)$ para $0\\le n<N$ com $N=32$.',
            'Calcule $X(e^{j\\omega})=\\sum_nx[n]e^{-j\\omega n}$ numa grade fina de $-3\\pi$ a $3\\pi$.',
            'Trace $|X|$ e marque cada período.',
            'Repita com $N=128$.'],
     look:'Picos em $\\omega=\\pm\\pi/4$ em todo período, de altura $N/2$: $16$, depois $64$. Quatro vezes a duração dá um pico quatro vezes mais estreito.'},
    {title:'Como desfazer um eco', glyph:G.echo,
     aim:'Remover um eco de uma amostra com uma recursão.',
     learn:['Um sistema lido a partir de sua resposta ao impulso.',
            'Um sistema inverso como equação de diferenças.',
            'Por que o inverso exige $|a|<1$.'],
     steps:['Passe uma gravação curta por $h[n]=\\delta[n]+0.5\\,\\delta[n-1]$ para obter $v[n]$.',
            'Execute $y[n]=-0.5\\,y[n-1]+v[n]$.',
            'Compare $y[n]$ com a gravação.',
            'Trace $|1+0.5e^{-j\\omega}|$ e seu recíproco em três períodos.'],
     look:'A gravação volta exatamente. $|H|$ oscila entre $0.5$ e $1.5$, o inverso entre $2/3$ e $2$. Sua resposta ao impulso $(-0.5)^{n}u[n]$ decai porque $|-0.5|<1$. A Seção 6.6, Ouvindo um Eco e Removendo-o, toca os mesmos dois sistemas com um eco audível.'},
    {title:'Dois estágios idênticos', glyph:G.cascade,
     aim:'Verificar o par do polo repetido executando dois estágios de primeira ordem em sequência.',
     learn:['Uma cascata como convolução.',
            'O par $(n+1)a^{n}u[n]\\leftrightarrow1/(1-ae^{-j\\omega})^{2}$.',
            'Uma soma de amostras como a transformada em $\\omega=0$.'],
     steps:['Execute $w[n]=0.8\\,w[n-1]+\\delta[n]$, depois $y[n]=0.8\\,y[n-1]+w[n]$.',
            'Compare $y[n]$ com $(n+1)(0.8)^{n}$.',
            'Some $y[n]$ ao longo de $200$ amostras.',
            'Calcule $1/(1-0.8e^{-j\\omega})^{2}$ em $\\omega=0$.'],
     look:'As duas sequências coincidem amostra por amostra. A soma e o valor em $\\omega=0$ são ambos $25$.'}
  ])}
]}


/* </m6-s7> */
];

window.SCENES_M6 = SC;
})();
