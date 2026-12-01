/* ==========================================================================
   Module 7 — Sampling and Aliasing  [Source: 80–88]
   ========================================================================== */
(function(){
const P = PLOT, C = P.COL, PI = Math.PI;

/* ---------- helpers shared by the figures of this module ---------- */

/* stems over an integer range */
const D = (f,a,b)=>{const o=[];for(let n=Math.ceil(a);n<=b;n++)o.push([n,f(n)]);return o;};

/* A frequency axis is read in multiples of pi. A tick number is part of the
   scale of the frame rather than of the running mathematics, so it stays plain
   text; every axis name, annotation and bracket label around it is typeset. */
const piTick = v => {
  const r = v/PI;
  if(Math.abs(r) < 1e-9) return '0';
  for(const den of [1,2,3,4,5,6]){
    const num = r*den;
    if(Math.abs(num-Math.round(num)) < 1e-7){
      const k = Math.round(num), sg = k<0?'-':'', m = Math.abs(k);
      const head = m===1 ? 'π' : m+'π';
      return den===1 ? sg+head : sg+head+'/'+den;
    }
  }
  return P.fmt(v,2);
};
/* the same reading for the large rates of the worked examples, where the
   multiple of pi runs into the thousands */
const kpiTick = v => {
  const r = Math.round(v/PI);
  return r===0 ? '0' : (r<0?'-':'') + Math.abs(r) + 'π';
};
const KP = v => v*PI;
/* ticks at every `step` radians across the drawn range */
const wTicks = (lo,hi,step)=>{ const o=[];
  for(let k=Math.ceil(lo/step-1e-9); k<=hi/step+1e-9; k++) o.push(k*step); return o; };

/* The running band-limited signal of the module: x(t) = (sin(pi t)/(pi t))^2.
   Its transform is a triangle of peak 1 reaching zero at |w| = 2 pi, so the
   highest angular frequency it carries is wM = 2 pi rad/s. */
const xB = t=>{ const u=PI*t; return Math.abs(u)<1e-9 ? 1 : Math.pow(Math.sin(u)/u,2); };
const WM = 2*PI;

/* one triangular copy: peak `pk` at the centre, zero at a distance `wm`.
   Outside its own band the value is undefined rather than zero, so a copy drawn
   on its own shows exactly the interval it occupies and nothing else. */
const tri  = (w,wm,pk)=> Math.abs(w)<=wm ? pk*(1-Math.abs(w)/wm) : NaN;
const tri0 = (w,wm,pk)=> Math.abs(w)<=wm ? pk*(1-Math.abs(w)/wm) : 0;
/* the replicated spectrum: every copy, added */
const rep = (w,wm,pk,ws,K)=>{ let s=0; for(let k=-K;k<=K;k++) s+=tri0(w-k*ws,wm,pk); return s; };

/* samples of a continuous signal over a window, as [t, x(t)] pairs */
const samp = (f,T,a,b)=>{ const o=[]; for(let n=Math.ceil(a/T);n<=b/T;n++) o.push([n*T,f(n*T)]); return o; };

/* Colours for the copies. The baseband is the signal itself, so it keeps the
   input colour; the copies are intermediate objects. Red is reserved for the
   overlap and is used for nothing else in this module. */
const KCOL = k => k===0 ? C.in : (Math.abs(k)===1 ? C.mid : C.slate);

Object.assign(CONTENT.GLOSS, {
  Tsamp:{ s:'T', d:'Período de amostragem: o tempo entre duas amostras consecutivas, em segundos.', go:'m7-sampler' },
  ws:{ s:'\\omega_s', d:'Frequência angular de amostragem, $\\omega_s=2\\pi/T$, em radianos por segundo. Não é a frequência de amostragem em hertz.', go:'m7-rates' },
  fs:{ s:'f_s', d:'Frequência de amostragem, $f_s=1/T$, em hertz. Conta amostras por segundo, e $\\omega_s=2\\pi f_s$.', go:'m7-rates' },
  wM:{ s:'\\omega_M', d:'Maior frequência angular presente num sinal de banda limitada: $X(j\\omega)=0$ para $|\\omega|>\\omega_M$.', go:'m7-theorem' },
  wc:{ s:'\\omega_c', d:'Frequência de corte do filtro de reconstrução, em rad/s. Deve satisfazer $\\omega_M<\\omega_c<\\omega_s-\\omega_M$.', go:'m7-recon' },
  pt:{ s:'p(t)', d:'Trem de impulsos de período $T$, usado como função de amostragem.', go:'m7-sampler' },
  xp:{ s:'x_p(t)', d:'Sinal amostrado por trem de impulsos: um impulso em cada $nT$, de peso $x(nT)$.', go:'m7-sampler' },
  xr:{ s:'x_r(t)', d:'Saída do filtro de reconstrução. É igual a $x(t)$ só quando o teorema da amostragem é satisfeito.', go:'m7-recon' },
  replica:{ s:'\\text{cópia}', d:'Uma cópia de $X(j\\omega)$ centrada num múltiplo de $\\omega_s$ no espectro amostrado. As cópias aparecem em qualquer taxa de amostragem.', go:'m7-replicas' },
  alias:{ s:'\\text{aliasing}', d:'A sobreposição de cópias vizinhas. Só ocorre quando $\\omega_s<2\\omega_M$, e nenhum filtro consegue desfazê-la.', go:'m7-aliasing' },
  guard:{ s:'\\omega_s-2\\omega_M', d:'Banda de guarda: o intervalo vazio entre o topo da banda base e a base da primeira cópia.', go:'m7-three' },
  zoh:{ s:'H_0(j\\omega)', d:'Resposta em frequência do retentor de ordem zero, que retém cada amostra até a chegada da seguinte.', go:'m7-zoh' },
  foh:{ s:'H_1(j\\omega)', d:'Resposta em frequência do retentor de primeira ordem, que liga amostras consecutivas por uma reta.', go:'m7-foh' }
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
  return { id:cfg.id, module:'M7', nav:cfg.nav, title:cfg.title, src:cfg.src,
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
  return { id:cfg.id, module:'M7', nav:'Laboratório {lab} · '+cfg.nav, title:'Laboratório {lab} — '+cfg.title, src:cfg.src,
    objective:cfg.objective, slide:true, keywords:cfg.keywords, steps:0, blocks:[
    {t:'eyebrow', text:'Laboratório interativo', src:cfg.src},
    {t:'title', text:'Laboratório {lab} · '+cfg.nav},
    {t:'lab', id:cfg.lab}
  ]};
}
/* a code page: the programs of one section, paged one at a time */
function codeScene(cfg){
  return { id:cfg.id, module:'M7', nav:'Código · '+cfg.nav, title:cfg.title, src:cfg.src,
    objective:cfg.objective, keywords:cfg.keywords,
    slide:true, steps:0, budget:'a code page: the program draws its own figure', blocks:[
    {t:'eyebrow', text:'Módulo 7 · '+cfg.eyebrow, src:cfg.src},
    {t:'title', text:cfg.title},
    {t:'raw', html:()=>CODEBANK.page(cfg.id)}
  ]};
}

/* Helpers that belong to one section only. Each section keeps its own between
   its markers. */
/* <m7-s1-helpers> */
/* Two panels in one figure: the upper one takes the fraction `fr` of the
   height. Each builder takes a height and returns an svg; the two are placed
   as nested svgs. A grown figure hands its height through P.hOverride, which
   is taken here and split, so neither panel claims the whole of it. */
const s1Stack = (H0, fr, top, bot)=>{
  const H = P.hOverride || H0, h1 = Math.round(H*fr), h2 = H - h1; P.hOverride = null;
  return `<svg viewBox="0 0 560 ${H}" xmlns="http://www.w3.org/2000/svg" role="img">`
    + top(h1).replace('<svg ',`<svg x="0" y="0" width="560" height="${h1}" `)
    + bot(h2).replace('<svg ',`<svg x="0" y="${h1}" width="560" height="${h2}" `) + '</svg>'; };
/* An impulse of zero weight is no impulse at all, so it is not drawn: an
   arrow of zero length would still show its head pointing down. */
const s1Imp = (a,t,wt,col)=>{ if(Math.abs(wt) > 0.012) a.impulse(t,wt,{color:col,label:false}); };
/* a number for a figure label: an integer stays an integer, otherwise d places */
const s1Num = (v,d)=>{ const r=Math.round(v); return Math.abs(v-r)<1e-9 ? String(r) : v.toFixed(d); };
/* a multiple of pi as TeX: 1 -> \pi, 0 -> 0, 2.5 -> 2.5\pi */
const s1Pi = v=>{ const s=s1Num(v,2); return s==='0' ? '0' : s==='1' ? '\\pi' : s==='-1' ? '-\\pi' : s+'\\pi'; };
/* the copies of the running spectrum, each drawn on its own: the baseband in
   the input colour, every other copy in the intermediate colour */
const s1Copies = (a,ws,pk,K,o)=>{ o=o||{};
  for(let k=-K;k<=K;k++) a.curve(w=>tri(w-k*ws,WM,pk),
    Object.assign({color:k===0?C.in:C.mid, n:1400}, o)); };
/* </m7-s1-helpers> */
/* <m7-s2-helpers> */
/* A multiple of pi as TeX, for slider readouts: 2.6 -> 2.6\pi, 1 -> \pi */
const s2Pi = v => { const r = Math.round(v*100)/100;
  if(Math.abs(r) < 1e-9) return '0';
  const m = Math.abs(r), head = Math.abs(m-1) < 1e-9 ? '\\pi' : (+m.toFixed(2))+'\\pi';
  return (r<0?'-':'')+head; };
/* A signal colour as a translucent wash, rgba, so that a label resting on
   the wash reads as sitting on a plate rather than on a trace */
const s2Wash = (c, a) => { const n = parseInt(c.slice(1), 16);
  return `rgba(${n>>16&255},${n>>8&255},${n&255},${a})`; };
/* Is w inside an overlap of two neighbouring copies of the triangle of
   half-width wm replicated every ws? Valid for ws >= wm, where at most two
   copies meet. The overlap in each period runs from ws - wm to wm. */
const s2InOv = (w,ws,wm) => { if(ws >= 2*wm - 1e-9) return false;
  const r = w - Math.floor(w/ws)*ws; return r >= ws-wm-1e-9 && r <= wm+1e-9; };
/* The replicated triangle drawn the way this section reads it: every copy
   solid in its own colour where it stands alone, thin and dashed inside an
   overlap, and there the stored sum in the aliasing colour over a red wash.
   The baseband keeps the input colour; every other copy is violet. */
const s2Copies = (a, ws, pk, K, wm) => {
  wm = wm || WM;
  const ov = w => s2InOv(w, ws, wm);
  if(ws < 2*wm - 1e-9) for(let k=-K-1;k<=K;k++)
    a.area(w=>rep(w,wm,pk,ws,K+1), (k+1)*ws-wm, k*ws+wm, {color:s2Wash(C.err,.22), n:120});
  for(let k=-K;k<=K;k++){
    const col = k ? C.mid : C.in;
    a.curve(w=> ov(w) ? NaN : tri(w-k*ws,wm,pk), {color:col, n:1600});
    a.curve(w=> ov(w) ? tri(w-k*ws,wm,pk) : NaN, {color:col, n:1600, width:1.4, dash:'4 4'});
  }
  a.curve(w=> ov(w) ? rep(w,wm,pk,ws,K+1) : NaN, {color:C.err, n:2400, width:2.6});
  return a; };
/* Two panels in one figure, the upper over the lower, as on the Module 6
   scrubber slides. A grown or redrawn figure hands its height through
   P.hOverride, which is taken here and split between the panels. Lecture
   mode takes its own base height and its own share of the upper panel,
   each given as [normal, lecture]. */
const s2Stack = (H0, r, top, bot) => {
  const L = P.labelScale() > 1 ? 1 : 0, H = P.hOverride || H0[L]; P.hOverride = null;
  const h1 = Math.round(H*r[L]), h2 = H - h1;
  return `<svg viewBox="0 0 560 ${H}" xmlns="http://www.w3.org/2000/svg" role="img">`
    + top(h1).replace('<svg ', `<svg x="0" y="0" width="560" height="${h1}" `)
    + bot(h2).replace('<svg ', `<svg x="0" y="${h1}" width="560" height="${h2}" `) + '</svg>'; };
/* The band-edge sine of the boundary example, sampled at fs hertz and held
   until the next sample. A sample that is zero up to rounding is set to
   zero, so a sampler that sees only zeros plays silence rather than the
   rounding error made loud. */
const s2Held = fs => t => { const n = Math.floor(t*fs + 1e-9), v = Math.sin(4000*PI*n/fs);
  return Math.abs(v) < 1e-9 ? 0 : v; };
/* ms tick numbers for a time axis in seconds */
const s2ms = d => v => Math.abs(v) < 1e-12 ? '0' : (v*1000).toFixed(d);
/* Band-pass sampling. The band fills 8 pi < |w| < 10 pi rad/s, width
   B = 2 pi, so its lower edge is 4B. Its shape is a leaning triangle, zero at
   both edges and highest 0.7 of the way up, so a copy of the positive band
   and a copy of the negative band can be told apart. */
const S2BL = 8*PI, S2BH = 10*PI, S2BB = 2*PI;
const s2Lean = u => u<=1e-9 || u>=1-1e-9 ? NaN : (u<0.7 ? u/0.7 : (1-u)/0.3);
/* copy k of the positive band (s = 1) or of the negative band (s = -1) */
const s2BpCopy = (w, ws, k, s) => { const c = w - k*ws; return s2Lean(((s>0 ? c : -c) - S2BL)/S2BB); };
/* the copies that reach the drawn range [-span, span] */
const s2BpK = (ws, span) => Math.ceil((span + S2BH)/ws) + 1;
/* how many copies are non-zero at w: two or more is an overlap */
const s2BpN = (w, ws, K) => { let n=0;
  for(let k=-K;k<=K;k++) for(const s of [1,-1]) if(isFinite(s2BpCopy(w,ws,k,s))) n++; return n; };
const s2BpSum = (w, ws, K) => { let y=0;
  for(let k=-K;k<=K;k++) for(const s of [1,-1]){ const v=s2BpCopy(w,ws,k,s); if(isFinite(v)) y+=v; } return y; };
/* The verdict at the rate ws: 1 apart, 0 touching, -1 overlapping. Taken
   modulo ws, a copy of the positive band starts at a and a copy of the
   negative band at b; both are B wide, so they fit when the shorter way
   round from one start to the other is at least B. */
const s2BpVerdict = ws => { if(ws < 2*S2BB - 1e-9) return -1;
  const m = x => x - Math.floor(x/ws)*ws, d = m(m(-S2BH) - m(S2BL)), g = Math.min(d, ws-d) - S2BB;
  return g > 1e-9 ? 1 : (g > -1e-9 ? 0 : -1); };
/* the rates at which the copies fit, in multiples of pi: the point 4 pi,
   then four windows, the last running on past the slider */
const S2BPW = [[4,4],[5,16/3],[20/3,8],[10,16],[20,23]];
/* </m7-s2-helpers> */
/* <m7-s3-helpers> */
/* Section 7.3. The unnormalised sinc, sinc(theta) = sin(theta)/theta, used by
   every interpolation kernel of the section. */
const s3sinc = u => Math.abs(u) < 1e-9 ? 1 : Math.sin(u)/u;
/* the kernel of the ideal filter with gain T and cutoff wc: T sin(wc t)/(pi t) */
const s3h = (t,T,wc) => Math.abs(t) < 1e-12 ? T*wc/PI : T*Math.sin(wc*t)/(PI*t);
/* zero-order hold of f with period T: the sample at the start of each
   interval, held until the next one */
const s3zoh = (f,T) => t => f(Math.floor(t/T + 1e-9)*T);
/* the staircase and the straight lines through the samples of f over [a, b],
   as polyline points */
const s3stair = (f,T,a,b) => { const o=[];
  for(let n=Math.floor(a/T)-1; n*T<=b+1e-9; n++){ const y=f(n*T); o.push([n*T,y],[(n+1)*T,y]); }
  return o; };
const s3lines = (f,T,a,b) => { const o=[];
  for(let n=Math.floor(a/T)-1; (n-1)*T<=b+1e-9; n++) o.push([n*T,f(n*T)]);
  return o; };
/* the magnitudes of the zero-order hold and of the first-order hold */
const s3H0 = (w,T) => Math.abs(w) < 1e-9 ? T : Math.abs(2*Math.sin(w*T/2)/w);
const s3H1 = (w,T) => Math.abs(w) < 1e-9 ? T : Math.pow(Math.sin(w*T/2)/(w/2),2)/T;
/* the tone of the listening slide, in hertz */
const S3F0 = 300;
const s3tone = t => Math.cos(2*PI*S3F0*t);
/* </m7-s3-helpers> */
/* <m7-s4-helpers> */
/* Section 7.4, aliasing in practice.
   The frequency a sampled tone comes back at: the distance from f0 to the
   nearest multiple of fs, which lies in [0, fs/2]. floor(x + 1/2) rounds a
   tie up, the same rule the code pages use in both languages. */
const s4fold = (f0,fs)=>Math.abs(f0 - fs*Math.floor(f0/fs+0.5));
/* The rotation a camera shows, signed, in turns per second: the turn between
   two frames, taken the short way round, times the frame rate. */
const s4seen = (r,fs)=>{ const u=r/fs; return (u-Math.floor(u+0.5))*fs; };
/* A number for a figure note: at most two decimals, no trailing zeros. */
const s4n = (v,d)=>String(+v.toFixed(d==null?2:d));
/* The lines of a sum of cosines after sampling at ws, drawn over |w| < span.
   A cosine at w0 puts a line at every k*ws +- w0. Before the filter (o.pre)
   the baseband lines are cyan and the copies violet; after it, a line inside
   |w| < ws/2 is kept: cyan when it is the signal's own line (k = 0), red when
   a copy brought it; every rejected line is grey. o.copies fades the copies,
   o.box the dashed filter. */
function s4lines(a, ws, comps, span, o){
  o = o||{};
  const wc = ws/2, K = Math.ceil((span+Math.max(...comps))/ws)+1;
  for(let k=-K;k<=K;k++) for(const w0 of comps) for(const s of [1,-1]){
    const pos = k*ws+s*w0; if(Math.abs(pos) > span-1e-9) continue;
    const keep = Math.abs(pos) < wc-1e-9;
    const col = o.pre ? (k===0 ? C.in : C.mid) : (keep ? (k===0 ? C.in : C.err) : C.muted);
    fade(a, k===0 ? 1 : (o.copies==null ? 1 : o.copies), ()=>a.impulse(pos,1,{color:col,label:false}));
  }
  fade(a, o.box==null ? 1 : o.box, ()=>a.rect(-wc,0,wc,1.25,{stroke:C.h,dash:'6 4',width:1.6}));
}
/* Two panels in one figure, one above the other: the upper takes the fraction
   `fr` of the height. A grown figure hands its height through P.hOverride,
   which is taken here and split, so neither panel claims the whole of it. */
const s4Stack = (H0, fr, top, bot)=>{
  const H = P.hOverride || H0, h1 = Math.round(H*fr), h2 = H - h1; P.hOverride = null;
  return `<svg viewBox="0 0 560 ${H}" xmlns="http://www.w3.org/2000/svg" role="img">`
    + top(h1).replace('<svg ',`<svg x="0" y="0" width="560" height="${h1}" `)
    + bot(h2).replace('<svg ',`<svg x="0" y="${h1}" width="560" height="${h2}" `) + '</svg>'; };
/* A strip of stripes drawn from a brightness b(x) in [0, 1], between the
   heights ya and yb: dark where b is small. `px` gives the width of one
   piece, so the same call draws a fine pattern or the pixels of a grid. */
const s4strip = (a, b, xa, xb, px, ya, yb)=>{
  for(let x=xa; x<xb-1e-9; x+=px){ const v=b(x+px/2), d=Math.max(0,Math.min(1,1-v));
    if(d>0.004) a.raw(`<rect x="${a.sx(x).toFixed(2)}" y="${a.sy(yb).toFixed(2)}" width="${(a.sx(Math.min(x+px,xb))-a.sx(x)+0.3).toFixed(2)}" height="${(a.sy(ya)-a.sy(yb)).toFixed(2)}" fill="${C.ink}" fill-opacity="${d.toFixed(3)}"/>`); }
  a.raw(`<rect x="${a.sx(xa).toFixed(2)}" y="${a.sy(yb).toFixed(2)}" width="${(a.sx(xb)-a.sx(xa)).toFixed(2)}" height="${(a.sy(ya)-a.sy(yb)).toFixed(2)}" fill="none" stroke="${C.axis}" stroke-width="1.2"/>`);
};
/* Bars of period q: dark on the first half of every period, from xa to xb. */
const s4bars = (a, q, xa, xb, ya, yb)=>{
  for(let x=xa; x<xb-1e-9; x+=q){ const e=Math.min(x+q/2, xb);
    a.raw(`<rect x="${a.sx(x).toFixed(2)}" y="${a.sy(yb).toFixed(2)}" width="${(a.sx(e)-a.sx(x)).toFixed(2)}" height="${(a.sy(ya)-a.sy(yb)).toFixed(2)}" fill="${C.ink}"/>`); }
};
/* The anti-aliasing example: a triangular spectrum of peak 1 that reaches
   zero at 3 pi rad/s, sampled at ws = 4 pi rad/s. The filter H_AA keeps
   |w| < wa; the reconstruction keeps |w| < ws/2 = 2 pi with gain T, so the
   recovered spectrum is the sum of the filtered copies inside that band. */
const s4AAB = 3*PI, s4AAWS = 4*PI;
const s4X  = w => tri0(w, s4AAB, 1);
const s4Y  = (w,wa) => Math.abs(w) < wa ? s4X(w) : 0;
const s4Xr = (w,wa) => { if(Math.abs(w) >= s4AAWS/2) return 0; let s=0;
  for(let k=-2;k<=2;k++) s += s4Y(w-k*s4AAWS, wa); return s; };
/* error energy (1/2pi) * integral |X - X_r|^2 dw, by the midpoint rule */
const s4Err = wa => { const N=6000, lo=-s4AAB, h=2*s4AAB/N; let s=0;
  for(let i=0;i<N;i++){ const w=lo+(i+0.5)*h, d=s4X(w)-s4Xr(w,wa); s+=d*d; }
  return s*h/(2*PI); };
/* the spoke of the wagon wheel: 9 turns a second, 10 frames a second */
const s4R = 9, s4FS = 10;
/* Hearing aliasing with a chirp. x(t) = cos(2 pi 1000 t^2): its frequency
   f(t) = 2000 t Hz rises from 0 to 6 kHz in 3 s. It is sampled at 4 kHz. */
const S4CFS = 4000, S4CD = 3;
const s4chirp = t => Math.cos(2*PI*1000*t*t);
/* The samples played back through the ideal low-pass filter of cutoff fs/2:
   x_r(t) = sum_n x[n] sinc(pi (fs t - n)), sinc(theta) = sin(theta)/theta.
   The sum keeps 32 terms on each side under the taper (1 - (d/L)^2)^2, and
   sin(pi (u - n)) = (-1)^n sin(pi u) saves a sine a term. */
const s4Recon = (x, fs, dur) => {
  const L = 32, N = Math.ceil(dur*fs), xs = new Float64Array(N+1);
  for(let n=0;n<=N;n++) xs[n] = x(n/fs);
  return t => { const u = t*fs, r = Math.round(u);
    if(Math.abs(u-r) < 1e-9) return r>=0 && r<=N ? xs[r] : 0;
    const s = Math.sin(PI*u), n0 = Math.floor(u); let y = 0;
    for(let n=Math.max(0,n0-L+1); n<=Math.min(N,n0+L); n++){ const d = u-n;
      const q = 1-(d/L)*(d/L); y += xs[n]*q*q*((n&1) ? -s : s)/(PI*d); }
    return y; }; };
/* Why 44.1 kHz. The anti-aliasing filter passes 0 to 20 kHz and falls in a
   straight line to its stop level at 20 + D kHz. A flat input leaves it with
   the shape of the filter; sampling at fs puts a copy of that at every k fs. */
const s4Trap = (c, D) => [[c-20-D,0],[c-20,1],[c+20,1],[c+20+D,0]];
const s4AAf = (f, D) => { const a = Math.abs(f); return a <= 20 ? 1 : (a >= 20+D ? 0 : (20+D-a)/D); };
/* </m7-s4-helpers> */
/* <m7-s5-helpers> */
/* Section 7.5, discrete-time processing of continuous-time signals.
   Both frequencies appear together here, so this section writes omega for
   continuous-time frequency in rad/s and Omega for discrete-time frequency
   in rad/sample, with Omega = omega T. The worked chain uses the running
   signal (w_M = 2 pi rad/s) and T = 0.25 s, so Omega = pi is omega = 4 pi. */
const S5T = 0.25;
/* Two panels in one figure, the upper over the lower. A grown or redrawn
   figure hands its height through P.hOverride, which is taken here and split.
   Lecture mode takes its own base height and share, each [normal, lecture]. */
const s5Stack = (H0, r, top, bot) => {
  const L = P.labelScale() > 1 ? 1 : 0, H = P.hOverride || H0[L]; P.hOverride = null;
  const h1 = Math.round(H*r[L]), h2 = H - h1;
  return `<svg viewBox="0 0 560 ${H}" xmlns="http://www.w3.org/2000/svg" role="img">`
    + top(h1).replace('<svg ', `<svg x="0" y="0" width="560" height="${h1}" `)
    + bot(h2).replace('<svg ', `<svg x="0" y="${h1}" width="560" height="${h2}" `) + '</svg>'; };
/* The period of a discrete-time spectrum: dashed marks at -pi and pi and a
   bracket between them, named to the left of -pi, where a legend in the
   upper right corner never sits. */
const s5Period = (a, v, txt) => {
  a.vline(-PI,{color:C.coral,opacity:.5}); a.vline(PI,{color:C.coral,opacity:.5});
  a.span(-PI,PI,v,'',{color:C.coral});
  a.note(-PI,v,txt||'\\text{um período},\\;2\\pi',{tex:true,color:C.coral,fs:13,anchor:'end',dx:-8,dy:-3});
  return a; };
/* the tick numbers of an axis drawn in Omega but read in omega = Omega/T */
const s5wTick = v => piTick(v/S5T);
/* One triangular copy of peak 1 and half-width h, centred at c; the sum of
   the copies centred at every multiple of 2 pi; and whether a point lies
   where two copies meet. */
const s5Tri = (x,c,h) => Math.abs(x-c) < h ? 1-Math.abs(x-c)/h : 0;
const s5Sum = (x,h) => { let s=0; for(let k=-4;k<=4;k++) s+=s5Tri(x,2*PI*k,h); return s; };
const s5Ov  = (x,h) => { let m=0; for(let k=-4;k<=4;k++) if(s5Tri(x,2*PI*k,h) > 1e-9) m++; return m > 1; };
/* The chain as a block diagram, drawn `h` tall. The stage that the frame is
   at is outlined in coral: 0 the input, 1 the C/D converter, 2 the
   discrete-time system, 3 the D/C converter. */
const s5Chain = (h, stage) => {
  const cy = Math.round(h*0.40), bh = 46, by = cy - bh/2;
  const box = (x,w,label,i) => ({t:'box', x, y:by, w, h:bh, label, tex:true, fs:16, color: stage===i ? C.coral : C.ink});
  const arr = (x1,x2,label,i) => ({t:'arrow', x1, y1:cy, x2, y2:cy, label, tex:true, color: stage===i ? C.coral : C.ink});
  return P.blocks({w:560, h, items:[
    arr(4,74,'x_c(t)',0), box(74,70,'\\text{C/D}',1), arr(144,212,'x_d[n]',-1),
    box(212,136,'H_d(e^{j\\Omega})',2), arr(348,416,'y_d[n]',-1), box(416,70,'\\text{D/C}',3),
    arr(486,556,'y_c(t)',-1),
    {t:'text', x:109, y:by+bh+26, label:'T', tex:true, fs:15},
    {t:'text', x:451, y:by+bh+26, label:'T', tex:true, fs:15}]}); };
/* The three-point average of the equivalent-system slide:
   y_d[n] = x_d[n+1]/4 + x_d[n]/2 + x_d[n-1]/4, so H_d = (1 + cos Omega)/2. */
const s5Avg = W => 0.5*(1+Math.cos(W));
/* The quantizer of a converter with B bits over the range -1 to 1: 2^B levels
   a step D = 2/2^B apart, at +-D/2, +-3D/2, ...; each value goes to the level
   of its step, and the two end levels take everything beyond them. */
const s5Q = (x,B) => { const D = 2/Math.pow(2,B), q = D*(Math.floor(x/D)+0.5);
  return Math.max(-1+D/2, Math.min(1-D/2, q)); };
/* The signal-to-noise ratio in dB measured on 200 000 samples of a full-scale
   sine whose frequency is not a simple fraction of the rate. */
const s5SnrM = (()=>{ const memo = {};
  return B => { if(memo[B] != null) return memo[B];
    let ps = 0, pe = 0;
    for(let n=0;n<200000;n++){ const x = Math.sin(2*PI*0.0123456789*n), e = s5Q(x,B)-x; ps += x*x; pe += e*e; }
    return (memo[B] = 10*Math.log10(ps/pe)); }; })();
/* the half-sample-delay input, t in ms: band-limited to 320 Hz, sampled at 1 kHz */
const s5Xh = t => Math.sin(2*PI*0.15*t) + 0.5*Math.cos(2*PI*0.32*t);
/* the unnormalised sinc, sinc(theta) = sin(theta)/theta */
const s5Sinc = u => Math.abs(u) < 1e-9 ? 1 : Math.sin(u)/u;
/* the frequency a sampled tone comes back at, in [0, fs/2] */
const s5fold = (f0,fs) => Math.abs(f0 - fs*Math.floor(f0/fs+0.5));
/* a number for a figure note: at most d decimals, no trailing zeros */
const s5n = (v,d) => String(+v.toFixed(d==null?2:d));
/* </m7-s5-helpers> */
/* <m7-s6-helpers> */
/* Section 7.6, sampling a sequence: decimation and interpolation.
   Every spectrum here is a discrete-time transform, so it is drawn over more
   than one period of 2 pi and the period is marked, as in Module 6. The words
   of the bracket sit to the left of it, so they never share a column with the
   name of the vertical axis. */
const s6Period = (a, v) => {
  a.vline(-PI,{color:C.coral,opacity:.5}); a.vline(PI,{color:C.coral,opacity:.5});
  a.span(-PI,PI,v,'',{color:C.coral});
  a.note(-PI,v,'\\text{um período},\\;2\\pi',{tex:true,color:C.coral,fs:13,anchor:'end',dx:-8,dy:-3});
  return a; };
/* the spectrum axes of the section: -3 pi to 3 pi, a tick at every pi */
const s6AX = o => AXW(-3*PI,3*PI,PI,o);
/* the frequency taken into one period, -pi to pi */
const s6wrap = w => w - 2*PI*Math.round(w/(2*PI));
/* The running sequence x[n] = (sin(pi n/8)/(pi n/8))^2, with the value 1 at
   n = 0. Its transform is a triangle of peak 8 that reaches zero at |w| = pi/4
   and repeats every 2 pi, so its band edge is wM = pi/4. */
const s6x = n => { const u = PI*n/8; return Math.abs(u) < 1e-12 ? 1 : Math.pow(Math.sin(u)/u, 2); };
const S6W = PI/4, S6PK = 8;
/* one triangle of the periodic spectrum, centred at c (and at every c + 2 pi m),
   of half-width W and peak pk; undefined outside its band, so a copy drawn on
   its own shows only the interval it occupies */
const s6tri = (w,c,W,pk) => { const u = Math.abs(s6wrap(w-c)); return u < W ? pk*(1-u/W) : NaN; };
const s6tri0 = (w,c,W,pk) => { const v = s6tri(w,c,W,pk); return isFinite(v) ? v : 0; };
/* The sampled spectrum (1/N) sum_k X(e^{j(w - 2 pi k/N)}), copy by copy. The
   copy k = 0 is X/N itself and keeps the input colour; the others are violet.
   Where two copies meet, their sum is drawn in the aliasing colour over a red
   wash. `s` stretches the frequency axis (decimation, s = N), and `o.h`
   changes the height of every copy. */
const s6Copies = (a, N, W, pk, s, o) => {
  o = o||{}; s = s||1;
  const h = o.h!=null ? o.h : pk/N, K = N;
  const n0 = w => { let c=0; for(let k=0;k<K;k++) if(s6tri0(w/s,2*PI*k/N,W,h)>1e-12) c++; return c; };
  const sum = w => { let v=0; for(let k=0;k<K;k++) v += s6tri0(w/s,2*PI*k/N,W,h); return v; };
  if(W > PI/N + 1e-9)
    a.area(w => n0(w)>=2 ? sum(w) : 0, -3*PI, 3*PI, {color:s6Wash(C.err,.22), n:1600});
  for(let k=0;k<K;k++)
    a.curve(w => s6tri(w/s,2*PI*k/N,W,h), {color:k?C.mid:C.in, n:2400, width:(W>PI/N+1e-9)?1.6:2.4});
  if(W > PI/N + 1e-9)
    a.curve(w => n0(w)>=2 ? sum(w) : NaN, {color:C.err, n:2400, width:2.6});
  return a; };
/* a signal colour as a translucent wash, rgba */
const s6Wash = (c, al) => { const n = parseInt(c.slice(1), 16);
  return `rgba(${n>>16&255},${n>>8&255},${n&255},${al})`; };
/* the tone mixture of the listening slides: 500 Hz and 3 kHz sampled at
   8 kHz, so w1 = pi/8 and w2 = 3 pi/4 rad/sample */
const S6W1 = PI/8, S6W2 = 3*PI/4;
const s6cos = f => t => Math.cos(2*PI*f*t);
/* the lines of a line spectrum at every w0 + 2 pi m in the drawn range */
const s6lines = (a, w0, ht, col) => { for(let m=-3;m<=3;m++) for(const sg of [1,-1]){
  const p = sg*w0 + 2*PI*m; if(Math.abs(p) <= 3*PI+1e-9) a.impulse(p, ht, {color:col, label:false}); } };
/* a filter band of height ht on |wrap(w)| < wc, in every period */
const s6band = (a, wc, ht) => { for(let m=-1;m<=1;m++){
  const lo = Math.max(-3*PI, 2*PI*m-wc), hi = Math.min(3*PI, 2*PI*m+wc);
  a.rect(lo, 0, hi, ht, {stroke:C.h, dash:'6 4', width:1.6}); } };
/* the stems of f over the integer range [lo, hi], each at position pos(n) */
const s6stems = (a, f, lo, hi, col, pos, r) => a.stem(D(f,lo,hi).filter(p=>isFinite(p[1])).map(([n,v])=>[pos?pos(n):n, v]), {color:col, r:r||4});
/* </m7-s6-helpers> */
/* <m7-s7-helpers> */
/* Small sketches for the summary and project cards. Both pages are navy, so
   they are drawn in the dark-page signal tints: cyan the signal, violet the
   samples and the copies, amber a filter or a hold, green an output, red an
   overlap or an alias. */
const G7 = (()=>{
  const sv = b => `<svg viewBox="0 0 92 44">${b}</svg>`;
  const ln = (d,c,w,dash) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w||2}" stroke-linecap="round" stroke-linejoin="round"${dash?` stroke-dasharray="${dash}"`:''}/>`;
  const dot = (x,y,c) => `<circle cx="${x}" cy="${y.toFixed(1)}" r="2.3" fill="${c}"/>`;
  const st = (x,y,c,base) => ln(`M${x} ${base||40} V${y.toFixed(1)}`,c,1.6)+dot(x,y,c);
  const tr = (f,c,w,x0,x1,dash) => { const a=x0==null?2:x0, b=x1==null?90:x1, o=[];
    for(let x=a;x<=b+1e-9;x+=0.5){ const y=f(x); if(isFinite(y)) o.push((o.length?'L':'M')+x+','+y.toFixed(1)); }
    return ln(o.join(''),c,w||1.8,dash); };
  const imp = (x,y,c,base) => ln(`M${x} ${base||40} V${y+3}`,c,1.6)+`<path d="M${x} ${y-2} l-3,6 h6 Z" fill="${c}"/>`;
  const box = (x,y,w,h,c,dash) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${c}" stroke-width="1.5"${dash?` stroke-dasharray="${dash}"`:''}/>`;
  const AX='rgba(239,231,216,.30)', MK='rgba(239,231,216,.70)', CY='#4FBECE', GR='#82C27B', RD='#E8785F', VI='#AC99DC', AM='#E5B255';
  /* a triangular copy centred at c, half-width h, peak height p above y = 40 */
  const tri = (c,h,p) => x => Math.abs(x-c)<=h ? 40-p*(1-Math.abs(x-c)/h) : NaN;
  const tri0 = (c,h,p) => x => Math.abs(x-c)<=h ? p*(1-Math.abs(x-c)/h) : 0;
  const snc = u => Math.abs(u)<1e-9 ? 1 : Math.sin(Math.PI*u)/(Math.PI*u);
  /* the smooth signal of the reconstruction sketches, sampled every 12 units */
  const sig = x => 24-11*Math.sin((x-4)/12)-4*Math.cos((x-4)/7);
  const XS = [6,18,30,42,54,66,78,90];
  const stair = XS.map((x,i)=> (i?'L':'M')+x+','+sig(x).toFixed(1)+' H'+Math.min(x+12,90)).join(' ');
  return {
    samp:   sv(ln('M1 40 H91',AX,1)+tr(x=>40-30*Math.pow(snc((x-46)/22),2),CY,1.2)+[-5,-4,-3,-2,-1,0,1,2,3,4,5].map(k=>st(46+k*8,40-30*Math.pow(snc(k*8/22),2),VI)).join('')),
    copies: sv(ln('M1 40 H91',AX,1)+tr(tri(46,11,26),CY,1.9)+tr(tri(16,11,26),VI,1.9)+tr(tri(76,11,26),VI,1.9)),
    guard:  sv(ln('M1 40 H91',AX,1)+tr(tri(30,12,26),CY,1.9)+tr(tri(62,12,26),VI,1.9)+ln('M42 30 V26 H50 V30',MK,1.3)),
    alias:  sv(ln('M1 40 H91',AX,1)+tr(tri(46,15,20),CY,1.2,null,null,'3 3')+tr(tri(26,15,20),VI,1.2,null,null,'3 3')+tr(tri(66,15,20),VI,1.2,null,null,'3 3')
               +tr(x=>{ const s=tri0(46,15,20)(x)+tri0(26,15,20)(x)+tri0(66,15,20)(x); return s>0.01 ? 40-s : NaN; },RD,2,12,80)),
    theorem:sv(ln('M1 40 H91',AX,1)+tr(tri(46,10,24),CY,1.9)+tr(tri(14,10,24),VI,1.9)+tr(tri(78,10,24),VI,1.9)+box(30,8,32,32,AM,'4 3')),
    interp: sv(ln('M1 24 H91',AX,1)+XS.map(xk=>tr(x=>24-(24-sig(xk))*snc((x-xk)/12),AX,1,Math.max(2,xk-26),Math.min(90,xk+26))).join('')
               +tr(sig,GR,1.9)+XS.map(x=>dot(x,sig(x),VI)).join('')),
    zoh:    sv(tr(sig,CY,1.2,2,90,'3 3')+ln(stair,GR,1.9)+XS.map(x=>dot(x,sig(x),VI)).join('')),
    foh:    sv(tr(sig,CY,1.2,2,90,'3 3')+ln(XS.map((x,i)=>(i?'L':'M')+x+','+sig(x).toFixed(1)).join(' '),GR,1.9)+XS.map(x=>dot(x,sig(x),VI)).join('')),
    alcos:  sv(ln('M1 22 H91',AX,1)+tr(x=>22-15*Math.cos(2*Math.PI*0.9*(x-6)/8),CY,1,2,90)+tr(x=>22-15*Math.cos(2*Math.PI*0.1*(x-6)/8),RD,2)
               +[0,1,2,3,4,5,6,7,8,9,10].map(k=>dot(6+k*8,22-15*Math.cos(2*Math.PI*0.1*k),VI)).join('')),
    /* a signal, its samples, a digital system, the output */
    dtproc: sv(ln('M1 40 H91',AX,1)+tr(x=>26-9*Math.sin(x/5),CY,1.8,2,20)+[26,32,38].map(x=>st(x,26-9*Math.sin(x/5),VI)).join('')
               +box(45,12,18,20,AM)+ln('M40 22 H45 M63 22 H68',MK,1.2)+tr(x=>26-7*Math.sin((x-70)/5),GR,1.8,70,90)),
    /* a sine whose samples snap to the levels of a coarse grid */
    quant:  sv([4,10,16,28,34,40].map(y=>ln(`M1 ${y} H91`,AX,0.8,'2 3')).join('')+ln('M1 22 H91',AX,1)
               +tr(x=>22-17*Math.sin((x-2)/88*2*Math.PI),CY,1.2,2,90,'3 3')
               +[6,14,22,30,38,46,54,62,70,78,86].map(x=>st(x,22+6*Math.round(-17*Math.sin((x-2)/88*2*Math.PI)/6),VI,22)).join('')),
    /* every third sample kept */
    decim:  sv(ln('M1 40 H91',AX,1)+[...Array(13)].map((_,k)=>{ const x=4+7*k, y=26-11*Math.cos((x-4)/13);
               return k%3 ? ln(`M${x} 40 V${y.toFixed(1)}`,CY,1.2)+`<circle cx="${x}" cy="${y.toFixed(1)}" r="1.6" fill="${CY}"/>` : st(x,y,GR); }).join('')),
    /* project cards */
    tone:   sv(ln('M1 40 H91',AX,1)+ln('M52 4 V42',AM,1.3,'3 3')+imp(72,10,CY)+imp(32,10,RD)+ln('M70 6 C62 0, 42 0, 34 6',MK,1.1,'2 3')),
    moire:  sv([...Array(46)].map((_,i)=>{ const x=2+i*1.95, o=0.15+0.8*Math.pow(Math.cos(Math.PI*(x-2)/88*2),2);
               return `<path d="M${x.toFixed(2)} 5 V39" stroke="${CY}" stroke-width="1.1" stroke-opacity="${o.toFixed(2)}"/>`; }).join('')),
    wheel:  sv(`<circle cx="46" cy="22" r="16" fill="none" stroke="${MK}" stroke-width="1.4"/>`+ln('M46 22 L57 11',CY,2.2)+dot(46,22,CY)
               +ln('M29 16 A18 18 0 0 1 40 5',RD,1.8)+`<path d="M27 21 l-2.2,-7.4 l6.8,1.6 Z" fill="${RD}"/>`),
    dac:    sv(tr(sig,GR,1.9)+ln(stair,AM,1.5)+XS.map(x=>dot(x,sig(x),VI)).join('')),
    /* the measured SNR against the number of bits, on a line of about 6 dB a bit */
    bits:   sv(ln('M6 4 V40 H91',AX,1)+ln('M10 36 L88 6',MK,1.2,'3 3')+[0,1,2,3,4,5,6].map(k=>dot(14+12*k,34.5-4.6*k+(k<2?1.6-0.8*k:0),GR)).join(''))
  };
})();
/* </m7-s7-helpers> */

const SC = [

/* ------------------------------------------------------------------ opening */
{ id:'m7-open', module:'M7', nav:'Abertura do Módulo 7', title:'Amostragem e Aliasing', src:'pp. 80–88',
  dark:true, keywords:'modulo módulo 7 amostragem aliasing nyquist replicacao replicação reconstrucao reconstrução visao visão geral', steps:0, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Amostragem e Aliasing', src:'pp. 80–88'},
  {t:'title', level:1, text:'Amostragem e Aliasing'},
  {t:'lede', text:'A amostragem guarda o valor de um sinal a cada $T$ segundos e descarta os valores entre esses instantes. Este módulo dá a condição para a recuperação exata e mostra como o sinal muda quando essa condição falha.'},
  {t:'cols', ratio:'c-5-7', left:[
    {t:'raw', html:`<div style="margin-top:16px">
      <div style="font-family:var(--mono);font-size:12.5px;letter-spacing:.14em;color:var(--slate);margin-bottom:10px">O MÓDULO INTEIRO, EM DUAS LINHAS</div></div>`},
    {t:'eq', tex:'X_p(j\\omega)=\\frac{1}{T}\\sum_{k=-\\infty}^{\\infty}X\\bigl(j(\\omega-k\\omega_s)\\bigr)', label:'A amostragem replica o espectro'},
    {t:'eq', tex:'\\omega_s>2\\omega_M\\;\\Longrightarrow\\;x(t)\\ \\text{é recuperável}', label:'e as cópias ficam separadas'},
    {t:'note', kind:'ok', head:'Duas palavras que não são a mesma coisa', html:'<span style="color:var(--graphite)">A amostragem sempre gera <b>cópias</b>. Cópias que se alcançam <b>se sobrepõem</b>, e só essa sobreposição é aliasing. Manter as duas ideias separadas é a maior parte deste módulo.</span>'}
  ], right:[
    {t:'fig', svg:()=>{
      const a=P.Axes({w:820,h:430,xr:[-8.5*PI,8.5*PI],yr:[-0.3,4.9],grid:false,zeroAxes:false,arrows:false,
        pad:{l:20,r:20,t:20,b:20},xticksOverride:[],yticksOverride:[]});
      /* three rates, one above the other: apart, touching, overlapping */
      [[6*PI,3.4],[4*PI,1.75],[2.8*PI,0.1]].forEach(([ws,base],i)=>{
        const pk=1.05;
        for(let k=-3;k<=3;k++)
          a.curve(w=>{ const v=tri(w-k*ws,WM,pk); return isFinite(v)? v+base : NaN; },
            {color:k===0?'#7FC3CE':(Math.abs(k)===1?'#AC99DC':C.slate),width:i===2?1.3:2.2,dash:i===2?'4 4':null,n:1400,anim:i===2?null:{delay:i*.6}});
        if(i===2) a.curve(w=>{ const v=rep(w,WM,pk,ws,4); return v>0.002? v+base : NaN; },{color:'#E8785F',width:2.6,n:1800,anim:{delay:1.4,sweep:'#FFD9CE'}});
      });
      return a.svg(); }}
  ]}
]},

/* <m7-s1> ============================================ 7.1 the sampler and the sampled spectrum */

/* ---------------------------------------------------------------- sampler */
{ id:'m7-sampler', module:'M7', nav:'O amostrador', title:'Amostragem Ideal por Trem de Impulsos', src:'p. 80',
  objective:'Modelar a amostragem como multiplicação por um trem de impulsos e obter o peso de cada impulso pela propriedade de amostragem.',
  keywords:'trem de impulsos amostragem p(t) x_p(t) multiplicacao multiplicação peneiramento peso da amostra nT', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 7 · O amostrador', src:'p. 80'},
  {t:'title', text:'Amostragem Ideal por Trem de Impulsos'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$x(t)$: o sinal','$p(t)$: um impulso a cada $T$','$x_p(t)=x(t)\\,p(t)$']},
      svg:v=>{
      /* frame 0 is the signal; frame 1 brings in the impulse train; frame 2
         shrinks every impulse from weight 1 to x(nT) */
      const f=v?v.frame:0, T=0.25, u1=cl(f), u2=cl(f-1);
      const a=AX({h:340,xr:[-2.2,2.2],yr:[-0.15,1.45],xlabel:'t\\;[\\text{s}]',
        ylabel:f<0.5?'x(t)':(f<1.5?'x(t),\\;p(t)':'x_p(t)'),yticksOverride:[0,0.5,1],xtarget:9});
      fade(a,1-u2,()=>a.curve(xB,{color:C.in,n:1600}));
      fade(a,u2,()=>a.curve(xB,{color:C.in,width:1.3,dash:'4 5',n:1600}));
      const hts=D(n=>1+u2*(xB(n*T)-1),-8,8);
      fade(a,u1*(1-u2),()=>hts.forEach(([n,h])=>s1Imp(a,n*T,h,C.h)));
      fade(a,u2,()=>hts.forEach(([n,h])=>s1Imp(a,n*T,h,C.mid)));
      return a.svg(); },
      caption:'O sinal $x(t)=\\bigl(\\sin(\\pi t)/(\\pi t)\\bigr)^{2}$ e um trem de impulsos com $T=0.25$ s. Avance: cada impulso encolhe até o valor de $x$ no seu próprio instante.'},
    {t:'legend', items:[['in','$x(t)$'],['h','$p(t)$'],['mid','$x_p(t)$']]}
  ], right:[
    {t:'eq', tex:'p(t)=\\sum_{n=-\\infty}^{\\infty}\\delta(t-nT),\\qquad x_p(t)=x(t)\\,p(t)', label:'Amostragem por trem de impulsos',
      note:'O amostrador multiplica $x(t)$ pelo {{sym:pt|trem de impulsos}} de período {{sym:Tsamp|$T$}}.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'x_p(t)=\\sum_{n}x(t)\\,\\delta(t-nT)=\\sum_{n}x(nT)\\,\\delta(t-nT)',
        label:'Cada impulso guarda um valor',
        note:'Substitua $p(t)$ e aplique a propriedade de amostragem: $x(t)\\delta(t-nT)=x(nT)\\delta(t-nT)$, pois o impulso é zero exceto em $t=nT$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x(t)=\\cos(2\\pi t)$ é amostrado com $T=0.25$ s.<div class="nsep"></div>Que peso tem o impulso em $t=0.5$ s?',
        ask:{key:'m7-sampler', choices:['$-1$','$0$','$1$'], answer:0,
          why:'O peso é $x(0.5)=\\cos(\\pi)=-1$, então essa seta aponta para baixo.'}}]}
  ]}
]},

{ id:'m7-sampler-b', module:'M7', nav:'Amostras como sequência', title:'Amostras como Sequência', src:'p. 80',
  objective:'Ler os pesos do sinal amostrado como uma sequência x_p[n] = x(nT) e ver como T os espalha no tempo.',
  keywords:'sinal amostrado sequencia sequência x_p[n] = x(nT) peso do impulso altura da seta periodo período de amostragem', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 7 · O amostrador', src:'p. 80'},
  {t:'title', text:'Amostras como Sequência'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'T', label:'$T$', min:0.1, max:0.5, step:0.05, v:0.25, show:v=>'$'+v.toFixed(2)+'\\ \\text{s}$'}]},
      svg:v=>{
      const T=v?v.T:0.25, N=Math.floor(2.2/T+1e-9);
      return s1Stack(370, P.labelScale()>1 ? 0.56 : 0.5, h=>{
        const a=AX({h,pad:{l:52,r:24,t:16,b:28},xnameDrop:P.labelScale()>1?72:54,xr:[-2.2,2.2],yr:[-0.15,1.3],xlabel:'t\\;[\\text{s}]',ylabel:'x_p(t)',yticksOverride:[0,1],xtarget:9});
        a.curve(xB,{color:C.in,width:1.3,dash:'4 5',n:1600});
        D(n=>xB(n*T),-N,N).forEach(([n,x])=>s1Imp(a,n*T,x,C.mid));
        return a.svg(); }, h=>{
        const a=AX({h,pad:{l:52,r:24,t:16,b:28},xnameDrop:54,xr:[-N-0.8,N+0.8],yr:[-0.15,1.3],xlabel:'n',ylabel:'x_p[n]',yticksOverride:[0,1],xtarget:9});
        a.stem(D(n=>xB(n*T),-N,N),{color:C.mid,r:N>12?2.6:3.4});
        return a.svg(); }); },
      caption:'Em cima: as setas de $x_p(t)$ em função de $t$. Embaixo: os mesmos pesos como sequência em função de $n$. Mova $T$: as setas se espalham no tempo, e a sequência guarda um número para cada seta.'},
    {t:'legend', items:[['in','$x(t)$',true],['mid','$x_p(t)$ e $x_p[n]$']]}
  ], right:[
    {t:'note', kind:'def', head:'Como se desenha um impulso', html:'A altura de uma seta é o seu <b>peso</b>, não um valor de função. A seta em $t=nT$ chega a $x(nT)$, então as pontas das setas traçam $x(t)$.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'x_p[n]=x(nT),\\qquad n=0,\\pm1,\\pm2,\\dots', label:'A sequência de amostras',
        note:'O amostrador guarda só esses números. O resto do módulo pergunta quando eles bastam para reconstruir {{sym:xp|$x(t)$}}.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x(t)=\\bigl(\\sin(\\pi t)/(\\pi t)\\bigr)^{2}$ é amostrado com $T=0.2$ s.<div class="nsep"></div>Qual é a primeira amostra depois de $n=0$ que vale zero?',
        ask:{key:'m7-sampler-b', choices:['$x_p[1]$','$x_p[2]$','$x_p[5]$'], answer:2,
          why:'$x(t)$ se anula pela primeira vez em $t=1$ s, e $nT=1$ dá $n=5$.'}}]}
  ]}
]},

/* ------------------------------------------------------------------ rates */
{ id:'m7-rates', module:'M7', nav:'Taxa em rad/s e em hertz', title:'Taxa de Amostragem em Radianos e em Hertz', src:'p. 81',
  objective:'Distinguir a frequência angular de amostragem, em rad/s, da frequência de amostragem, em hertz.',
  keywords:'frequencia frequência de amostragem angular rad/s hertz omega_s f_s 2 pi conversao conversão unidades amostras por segundo', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Notação', src:'p. 81'},
  {t:'title', text:'Taxa de Amostragem em Radianos e em Hertz'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'T', label:'$T$', min:0.1, max:1, step:0.05, v:0.25, show:v=>'$'+v.toFixed(2)+'\\ \\text{ms}$'}]},
      svg:v=>{
      /* T in milliseconds: omega_s = 2 pi / T = (2000/T) pi rad/s, f_s = 1000/T Hz */
      const Tm=v?v.T:0.25;
      const a=AX({h:340,xr:[-0.15,2.1],yr:[-1.35,3.2],xlabel:'t\\;[\\text{ms}]',ylabel:'\\cos(\\omega_s t)',
        yticksOverride:[-1,0,1],xticksOverride:[0.5,1,1.5,2]});
      a.curve(t=>Math.cos(2*PI*t/Tm),{color:C.in,n:2400});
      for(let n=0;n*Tm<=2.05;n++) a.impulse(n*Tm,1,{color:C.h,label:false});
      a.note(0.07,2.62,'\\omega_s='+s1Num(2000/Tm,1)+'\\pi\\ \\text{rad/s}',{tex:true,anchor:'start',color:C.ink,fs:17});
      a.note(0.07,1.92,'f_s='+s1Num(1000/Tm,1)+'\\ \\text{Hz}',{tex:true,anchor:'start',color:C.ink,fs:17});
      return a.svg(); },
      caption:'$\\cos(\\omega_s t)$ percorre $2\\pi$ rad a cada período $T$. Mova $T$: cabem menos amostras em $2$ ms, e as duas taxas caem.'},
    {t:'legend', items:[['in','$\\cos(\\omega_s t)$'],['h','$p(t)$']]}
  ], right:[
    {t:'eq', tex:'\\omega_s=\\frac{2\\pi}{T}\\ \\left[\\frac{\\text{rad}}{\\text{s}}\\right],\\qquad f_s=\\frac{1}{T}\\ [\\text{Hz}],\\qquad \\omega_s=2\\pi f_s',
      label:'Taxa de amostragem, nas duas leituras',
      note:'{{sym:ws|$\\omega_s$}} é uma taxa <b>angular</b>. {{sym:fs|$f_s$}} conta amostras por segundo.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'err', head:'O fator $2\\pi$', html:'$T=0.25$ ms dá $\\omega_s=8000\\pi$ rad/s e $f_s=4000$ Hz. Ler $2\\pi/T$ em hertz erra por um fator $2\\pi$. Verificação: $\\omega_sT=2\\pi$, $f_sT=1$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'ok', head:'O mesmo vale para o sinal', html:'$\\omega_M$ rad/s corresponde a $f_M=\\omega_M/2\\pi$ Hz. Aqui os espectros são desenhados em função de $\\omega$, em rad/s.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'Um sensor colhe $200$ amostras por segundo.<div class="nsep"></div>Quanto vale $\\omega_s$?',
        ask:{key:'m7-rates', choices:['$200$ rad/s','$400\\pi$ rad/s','$100/\\pi$ rad/s'], answer:1,
          why:'$f_s=200$ Hz, então $\\omega_s=2\\pi f_s=400\\pi$ rad/s.'}}]}
  ]}
]},

/* ------------------------------------------------- the frequency-domain law */
{ id:'m7-freq', module:'M7', nav:'Transformada do trem de impulsos', title:'Transformada do Trem de Impulsos', src:'p. 80',
  objective:'Escrever o espectro amostrado como uma convolução e dar a transformada do trem de impulsos.',
  keywords:'propriedade da multiplicacao multiplicação convolucao convolução trem de impulsos transformada P(jw) 2pi/T espacamento espaçamento omega_s deducao dedução', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 7 · O espectro amostrado', src:'p. 80'},
  {t:'title', text:'Transformada do Trem de Impulsos'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'T', label:'$T$', min:0.25, max:1, step:0.05, v:0.4, show:v=>'$'+v.toFixed(2)+'\\ \\text{s}$'}]},
      svg:v=>{
      const T=v?v.T:0.4, ws=2*PI/T;
      return s1Stack(370, P.labelScale()>1 ? 0.5 : 0.42, h=>{
        const a=AX({h,pad:{l:52,r:24,t:16,b:28},xnameDrop:P.labelScale()>1?72:54,xr:[-2.2,2.2],yr:[-0.15,1.35],xlabel:'t\\;[\\text{s}]',ylabel:'p(t)',yticksOverride:[0,1],xtarget:9});
        for(let n=-Math.floor(2.2/T+1e-9);n*T<=2.2+1e-9;n++) a.impulse(n*T,1,{color:C.h,label:false});
        return a.svg(); }, h=>{
        const a=AXW(-20*PI,20*PI,8*PI,{h,pad:{l:52,r:24,t:16,b:28},xnameDrop:54,yr:[-1.2,34],ylabel:'P(j\\omega)',yticksOverride:[0,10,20]});
        for(let k=-Math.floor(20*PI/ws+1e-9);k*ws<=20*PI+1e-9;k++) a.impulse(k*ws,ws,{color:C.h,label:false});
        /* in projector mode the enlarged words reach the name P(jw) at the upper-left
           edge, so they go to the upper right */
        const R=P.labelScale()>1;
        a.note(R?18.8*PI:-18.8*PI,30,'\\text{peso}\\;\\tfrac{2\\pi}{T}='+s1Pi(2/T),{tex:true,anchor:R?'end':'start',color:C.h,fs:15});
        return a.svg(); }); },
      caption:'Em cima: $p(t)$, peso $1$ a cada $T$ segundos. Embaixo: $P(j\\omega)$, peso $2\\pi/T$ a cada $\\omega_s$. Mova $T$: amostras mais próximas afastam os impulsos de $P$ e os tornam mais altos.'}
  ], right:[
    {t:'eq', tex:'X_p(j\\omega)=\\frac{1}{2\\pi}\\bigl[X(j\\omega)*P(j\\omega)\\bigr]', label:'Passo 1 · Propriedade da multiplicação',
      note:'$x_p=x\\,p$. Multiplicação no tempo é convolução na frequência, com o fator $1/2\\pi$ do par de transformadas.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'P(j\\omega)=\\frac{2\\pi}{T}\\sum_{k=-\\infty}^{\\infty}\\delta(\\omega-k\\omega_s),\\qquad \\omega_s=\\frac{2\\pi}{T}', label:'Passo 2 · Transformada do trem de impulsos',
        note:'Espaçamento $T$ no tempo dá espaçamento $\\omega_s$ na frequência. Todo impulso tem peso $2\\pi/T$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'O período de amostragem é $T=0.1$ s.<div class="nsep"></div>Qual é a distância entre os impulsos de $P(j\\omega)$?',
        ask:{key:'m7-freq', choices:['$0.1$ rad/s','$10$ rad/s','$20\\pi$ rad/s'], answer:2,
          why:'$\\omega_s=2\\pi/T=2\\pi/0.1=20\\pi$ rad/s.'}}]}
  ]}
]},

{ id:'m7-freq-b', module:'M7', nav:'O espectro amostrado', title:'Espectro de um Sinal Amostrado', src:'p. 81',
  objective:'Efetuar a convolução com o trem de impulsos e explicar o fator 1/T.',
  keywords:'convolucao convolução impulso deslocado peneiramento theta copias cópias 1/T espectro amostrado X_p deducao dedução replicas cópias', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 7 · O espectro amostrado', src:'p. 81'},
  {t:'title', text:'Espectro de um Sinal Amostrado'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$X(j\\omega)$: o sinal','$k=0$: multiplicada por $1/T$','$k=\\pm1$: deslocadas de $\\pm\\omega_s$','$k=\\pm2$: deslocadas de $\\pm2\\omega_s$']},
      svg:v=>{
      /* T = 0.4 s, so omega_s = 5 pi rad/s and 1/T = 2.5. Frame 1 lifts the
         baseband to 1/T; frames 2 and 3 slide the copies out to k omega_s. */
      const f=v?v.frame:0, ws=5*PI, pk=2.5, u0=cl(f), u1=cl(f-1), u2=cl(f-2);
      const a=AXW(-11*PI,11*PI,5*PI,{h:340,yr:[-0.25,4.0],ylabel:'X_p(j\\omega)',yticksOverride:[0,1,2]});
      if(f>1) for(const s of [-1,1]) fade(a,cl(3*u1),()=>a.curve(w=>tri(w-s*ws*u1,WM,pk),{color:C.mid,n:1400}));
      if(f>2) for(const s of [-1,1]) fade(a,cl(3*u2),()=>a.curve(w=>tri(w-s*ws*(1+u2),WM,pk),{color:C.mid,n:1400}));
      a.curve(w=>tri(w,WM,1+1.5*u0),{color:C.in,n:1400});
      fade(a,u0,()=>a.note(0.45*PI,2.62,'\\tfrac{1}{T}=2.5',{tex:true,anchor:'start',color:C.in,fs:15}));
      return a.svg(); },
      caption:'Aqui $T=0.4$ s, então $\\omega_s=5\\pi$ rad/s e $1/T=2.5$. Avance: cada impulso de $P$ coloca uma cópia de $X$, multiplicada por $1/T$. O filtro de reconstrução, mais adiante, tem ganho $T$ para desfazer esse fator.'},
    {t:'legend', items:[['in','$k=0$'],['mid','$k\\neq0$']]}
  ], right:[
    {t:'eq', tex:'\\begin{aligned}X_p(j\\omega)&=\\frac{1}{2\\pi}\\int X(j\\theta)\\,P\\bigl(j(\\omega-\\theta)\\bigr)\\,\\d\\theta\\\\&=\\frac{1}{2\\pi}\\cdot\\frac{2\\pi}{T}\\sum_{k}\\int X(j\\theta)\\,\\delta\\bigl(\\theta-(\\omega-k\\omega_s)\\bigr)\\,\\d\\theta\\end{aligned}',
      label:'Passo 3 · Convolução com cada impulso',
      note:'Substitua o Passo 2 e troque $\\sum$ e $\\int$ (sobre todo $\\theta$); $\\delta$ é par.'},
    {t:'reveal', at:1, items:[
      {t:'eq', result:true, tex:'X_p(j\\omega)=\\frac{1}{T}\\sum_{k=-\\infty}^{\\infty}X\\bigl(j(\\omega-k\\omega_s)\\bigr)', label:'Resultado-chave · Espectro do sinal amostrado',
        note:'O peneiramento toma $X$ em $\\theta=\\omega-k\\omega_s$: cada cópia é $X$ vezes $1/T$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$X(j0)=2$, $T=0.05$ s, e as cópias não se sobrepõem.<div class="nsep"></div>Quanto vale $X_p(j0)$?',
        ask:{key:'m7-freq-b', choices:['$2$','$0.1$','$40$'], answer:2,
          why:'Só a cópia $k=0$ alcança $\\omega=0$, então $X_p(j0)=X(j0)/T=2/0.05=40$.'}}]}
  ]}
]},

/* --------------------------------------------------------------- replicas */
{ id:'m7-replicas', module:'M7', nav:'Replicação', title:'Replicação do Espectro', src:'p. 81',
  objective:'Estabelecer que as cópias aparecem em qualquer taxa, distinguir a banda base das cópias e ver como T as desloca e muda sua escala.',
  keywords:'replicacao replicação replicas cópias copias cópias banda base indice índice k incondicional qualquer taxa espacamento espaçamento altura 1/T espectro', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 7 · O espectro amostrado', src:'p. 81'},
  {t:'title', text:'Replicação do Espectro'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'T', label:'$T$', min:0.25, max:0.48, step:0.01, v:0.4, show:v=>'$'+v.toFixed(2)+'\\ \\text{s}$'}]},
      svg:v=>{
      const T=v?v.T:0.4, ws=2*PI/T, pk=1/T;
      const a=AXW(-13*PI,13*PI,4*PI,{h:340,yr:[-0.3,7.2],ylabel:'X_p(j\\omega)',yticksOverride:[0,2,4]});
      s1Copies(a,ws,pk,3);
      /* the baseband label sits a row higher, right of the vertical axis, so
         it never meets the label of a copy however close the copies come */
      a.note(0,pk+1.15,'k=0',{tex:true,anchor:'start',dx:9,color:C.in,fs:14});
      for(const k of [-1,1]) a.note(k*ws,pk+0.32,'k='+k,{tex:true,anchor:'middle',color:C.mid,fs:14});
      return a.svg(); },
      caption:'O espectro amostrado de $x(t)=\\bigl(\\sin(\\pi t)/(\\pi t)\\bigr)^{2}$. Mova $T$: uma amostragem mais lenta aproxima as cópias e as encolhe; nenhuma desaparece.'},
    {t:'legend', items:[['in','$k=0$'],['mid','$k\\neq0$']]}
  ], right:[
    {t:'note', kind:'def', head:'Nomes das partes', html:'Para qualquer $T$, o termo $k=0$, $X(j\\omega)/T$, é a <b>banda base</b>. Os termos $k=\\pm1,\\pm2,\\dots$ são as <b>{{sym:replica|cópias}}</b>, centradas em $k\\omega_s$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'err', head:'O centro não é a primeira cópia', html:'A banda base é $k=0$, não uma cópia. Chamá-la de primeira cópia desloca de um todas as contagens seguintes.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'warn', head:'O que $T$ muda', html:'<div class="cmp"><div><span class="cmp-h">Espaçamento</span>$\\omega_s=2\\pi/T$. Um amostrador mais lento aproxima as cópias.</div><div><span class="cmp-h">Altura</span>$1/T$. Um amostrador mais lento deixa cada cópia mais baixa.</div></div>'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'O período de amostragem $T$ cai pela metade.<div class="nsep"></div>O que acontece com as cópias?',
        ask:{key:'m7-replicas', choices:['$2\\times$ mais afastadas, $2\\times$ mais altas','$2\\times$ mais afastadas, mesma altura','mais próximas, mais baixas'], answer:0,
          why:'Tanto o espaçamento $2\\pi/T$ quanto a altura $1/T$ dobram.'}}]}
  ]}
]},

/* ----------------------------------------------------------- the three cases */
{ id:'m7-three', module:'M7', nav:'Taxa de amostragem e banda de guarda', title:'Taxa de Amostragem e Banda de Guarda', src:'p. 81',
  objective:'Comparar três taxas de amostragem pela largura do intervalo entre cópias vizinhas.',
  keywords:'sobreamostragem critica crítica nyquist subamostragem banda de guarda intervalo omega_s 2 omega_M tres três casos encostar sobreposicao sobreposição', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Três taxas', src:'p. 81'},
  {t:'title', text:'Taxa de Amostragem e Banda de Guarda'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['sobreamostragem, $\\omega_s=5\\pi$','a taxa de Nyquist, $\\omega_s=4\\pi$','subamostragem, $\\omega_s=3\\pi$']},
      svg:v=>{
      /* omega_s falls from 5 pi to 3 pi across the frames; 1/T = omega_s/2pi */
      const f=v?v.frame:0, ws=(5-Math.min(2,Math.max(0,f)))*PI, pk=ws/(2*PI), gap=ws-2*WM;
      const a=AXW(-8*PI,8*PI,2*PI,{h:340,yr:[-0.25,5.0],ylabel:'X_p(j\\omega)',yticksOverride:[0,1,2]});
      if(gap < -1e-6){
        s1Copies(a,ws,pk,3,{width:1.4,dash:'4 4'});
        a.curve(w=>rep(w,WM,pk,ws,4),{color:C.err,width:2.6,n:1800});
      } else {
        s1Copies(a,ws,pk,3);
        if(gap > 0.2*PI) a.span(WM,ws-WM,pk+0.45,'\\omega_s-2\\omega_M='+s1Pi(gap/PI),{color:C.out,fs:14,tex:true});
        else { a.vline(WM,{color:C.coral}); a.vline(-WM,{color:C.coral}); }
      }
      return a.svg(); },
      caption:'O espectro de $x(t)=\\bigl(\\sin(\\pi t)/(\\pi t)\\bigr)^{2}$, com $\\omega_M=2\\pi$ rad/s. Avance: diminuir $\\omega_s$ aproxima as cópias, e nenhuma delas desaparece.'},
    {t:'legend', at:'tl', items:[['in','$k=0$'],['mid','$k\\neq0$'],['err','$\\text{soma das cópias}$']]}
  ], right:[
    {t:'eq', tex:'\\underbrace{(\\omega_s-\\omega_M)}_{\\text{início da cópia }k=1}-\\underbrace{\\omega_M}_{\\text{fim da banda base}}=\\omega_s-2\\omega_M',
      label:'Banda de guarda', note:'A cópia em $k=1$ ocupa $|\\omega-\\omega_s|\\le\\omega_M$. {{sym:guard|O intervalo}} pode ser positivo, nulo ou negativo.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Três casos', html:'$\\omega_s>2\\omega_M$: sobreamostragem; as cópias ficam separadas.<br>$\\omega_s=2\\omega_M$: a taxa de Nyquist; elas se encostam em $\\pm\\omega_M$.<br>$\\omega_s<2\\omega_M$: subamostragem; elas se sobrepõem e se somam.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'err', head:'Encostar já é tarde demais', html:'Em $\\omega_s=2\\omega_M$, uma borda de filtro em $\\omega_M$ descarta uma componente ali ou pega a borda da cópia seguinte. Portanto $\\omega_s>2\\omega_M$, estritamente.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$\\omega_M=3\\pi$ rad/s e $\\omega_s=8\\pi$ rad/s.<div class="nsep"></div>Qual é a largura da banda de guarda?',
        ask:{key:'m7-three', choices:['$2\\pi$ rad/s','$5\\pi$ rad/s','$-2\\pi$ rad/s'], answer:0,
          why:'$\\omega_s-2\\omega_M=8\\pi-6\\pi=2\\pi$ rad/s.'}}]}
  ]}
]},

realGallery({ id:'m7-real-sampler', nav:'Amostragem ao nosso redor',
  title:'Amostragem ao Nosso Redor', eyebrow:'Módulo 7 · O amostrador', src:'pp. 80–81',
  objective:'Ver amostradores do dia a dia: uma grandeza contínua lida a uma taxa fixa.',
  keywords:'exemplos forno termometro termômetro uma vez por minuto audio áudio 44.1 kHz ECG 500 amostras por segundo filme 24 quadros por segundo taxa de amostragem',
  figs:[
    [()=>{ const a=P.Axes(EXO({xr:[-1,21],yr:[0,270],xlabel:'t\\;(\\text{min})',ylabel:'\\theta(t)\\;(^{\\circ}\\text{C})',xstep:5,yticksOverride:[0,100,200]}));
      a.curve(t=>t<0?NaN:20+160*Math.exp(-t/8),{color:C.in,n:800});
      a.stem(D(n=>20+160*Math.exp(-n/8),0,20),{color:C.mid,r:2.6});
      return a.svg(); }, 'Um forno esfriando, registrado uma vez por minuto: $\\theta(t)=20+160\\,e^{-t/8}$ °C, $t$ em min.',
      [['in','$\\theta(t)$'],['mid','$\\theta(nT)$']]],
    [()=>{ const a=P.Axes(EXO({xr:[-0.02,0.52],yr:[-26,52],xticksOverride:[0.1,0.2,0.5],xlabel:'t\\;(\\text{ms})',ylabel:'v(t)\\;(\\text{mV})',xstep:0.1,yticksOverride:[-20,0,20]}));
      a.curve(t=>20*Math.sin(4*PI*t),{color:C.in,n:800});
      a.stem(D(n=>20*Math.sin(4*PI*n/44.1),0,22).map(([n,x])=>[n/44.1,x]),{color:C.mid,r:2.4});
      return a.svg(); }, 'Um tom de $2$ kHz amostrado a $f_s=44.1$ kHz: $v(t)=20\\sin(4\\pi t)$ mV, $t$ em ms.',
      [['in','$v(t)$'],['mid','$v(nT)$']]],
    [()=>{ const a=P.Axes(EXO({xr:[-2,82],yr:[-0.15,2.1],xlabel:'t\\;(\\text{ms})',ylabel:'v(t)\\;(\\text{mV})',xstep:20,yticksOverride:[0,0.5,1]}));
      const ecg=t=>1.2*Math.exp(-Math.pow((t-40)/8,2));
      a.curve(ecg,{color:C.in,n:800});
      a.stem(D(n=>ecg(2*n),0,40).map(([n,x])=>[2*n,x]),{color:C.mid,r:2.2});
      return a.svg(); }, 'Um batimento de ECG a $500$ amostras/s ($T=2$ ms): $v(t)=1.2\\,e^{-((t-40)/8)^{2}}$ mV, $t$ em ms.',
      [['in','$v(t)$'],['mid','$v(nT)$']]],
    [()=>{ const a=P.Axes(EXO({xr:[-0.03,1.03],yr:[-26,52],xticksOverride:[0.25,0.5,1],xlabel:'t\\;(\\text{s})',ylabel:'\\theta(t)\\;(^{\\circ})',xstep:0.25,yticksOverride:[-20,0,20]}));
      a.curve(t=>20*Math.sin(2*PI*t),{color:C.in,n:800});
      a.stem(D(n=>20*Math.sin(2*PI*n/24),0,24).map(([n,x])=>[n/24,x]),{color:C.mid,r:2.4});
      return a.svg(); }, 'Um pêndulo filmado a $24$ quadros/s: $\\theta(t)=20\\sin(2\\pi t)$ graus, $t$ em s.',
      [['in','$\\theta(t)$'],['mid','$\\theta(nT)$']]]
  ],
  notes:[
    {t:'note', kind:'def', head:'Cada um guarda $x(nT)$', html:'As quatro taxas são $1/60$ Hz, $44\\,100$ Hz, $500$ Hz e $24$ Hz. Entre dois instantes, o amostrador não registra nada.'},
    {t:'note', kind:'warn', head:'Amostras por variação', html:'O tom recebe cerca de $22$ amostras por ciclo, e o pêndulo $24$ por oscilação. A Seção 7.2 encontra a menor taxa que ainda preserva $x(t)$.'}
  ]}),

labScene({ id:'m7-lab-j1', lab:'J1', nav:'O Amostrador nos Dois Domínios', title:'Amostragem no Tempo e na Frequência', src:'pp. 80–81',
  objective:'Mover o período de amostragem e ver os impulsos amostrarem x(t) no tempo enquanto as cópias de X(jω), cada uma com altura 1/T, deslizam na frequência.',
  keywords:'laboratorio laboratório periodo período de amostragem T trem de impulsos x_p(t) copias cópias espectro omega_s f_s 1/T banda de guarda triangulo triângulo retangulo retângulo' }),

codeScene({ id:'m7-code-sampler', nav:'O amostrador', title:'O Amostrador em Código', src:'pp. 80–81', eyebrow:'O amostrador em código',
  objective:'Amostrar um sinal, converter sua taxa e construir seu espectro amostrado em MATLAB e em Python, prevendo cada resultado antes de executar.',
  keywords:'codigo código matlab python amostragem x(nT) omega_s f_s espectro amostrado copias cópias 1/T banda de guarda executar' }),

/* </m7-s1> */

/* <m7-s2> ============================================ 7.2 aliasing and the sampling theorem */

/* --------------------------------------------------------------- aliasing */
{ id:'m7-aliasing', module:'M7', nav:'Aliasing', title:'Aliasing', src:'pp. 81, 86',
  objective:'Definir aliasing como a sobreposição das cópias e ver a sobreposição crescer à medida que a taxa cai.',
  keywords:'aliasing sobreposicao sobreposição copias cópias replicas cópias controle deslizante taxa de amostragem omega_s taxa de nyquist 2 omega_M definicao definição replicacao replicação em qualquer taxa',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Aliasing e o teorema da amostragem', src:'pp. 81, 86'},
  {t:'title', text:'Aliasing'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'ws', label:'$\\omega_s$', min:2, max:5, step:0.1, v:2.6, show:v=>'$'+s2Pi(v)+'\\ \\text{rad/s}$'}]},
      svg:v=>{
      const ws=(v?v.ws:2.6)*PI, pk=ws/(2*PI);
      const a=AXW(-6*PI,6*PI,2*PI,{xlabel:'\\omega\\;[\\text{rad/s}]',yr:[-0.3,4.2],ylabel:'X_p(j\\omega)',
        yticksOverride:[1,2],ytickfmt:v=>String(v)});
      s2Copies(a,ws,pk,Math.ceil(6*PI/ws)+1);
      return a.svg(); },
      caption:'$x(t)=\\bigl(\\tfrac{\\sin\\pi t}{\\pi t}\\bigr)^{2}$, então $\\omega_M=2\\pi$ rad/s; cada cópia tem altura $1/T=\\omega_s/2\\pi$. Diminua $\\omega_s$ e veja a sobreposição em vermelho crescer.'},
    {t:'legend', items:[['in','banda base'],['mid','cópias'],['err','soma na sobreposição']]}
  ], right:[
    {t:'note', kind:'def', head:'Definição', html:'<b>{{sym:alias|Aliasing}}</b> é a sobreposição de cópias vizinhas em $X_p(j\\omega)$. A banda base termina em $\\omega_M$ e a cópia $k=1$ começa em $\\omega_s-\\omega_M$, então elas se sobrepõem exatamente quando $\\omega_s<2\\omega_M$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'err', head:'Cópias não são aliasing', html:'$X_p(j\\omega)=\\frac{1}{T}\\sum_kX\\bigl(j(\\omega-k\\omega_s)\\bigr)$ vale em qualquer taxa, então o espectro também é replicado abaixo da taxa de Nyquist. O que muda ali é que as cópias se sobrepõem.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'O mesmo sinal, $\\omega_M=2\\pi$ rad/s, amostrado a $\\omega_s=3.5\\pi$ rad/s.<div class="nsep"></div>Qual é a largura de cada região de sobreposição?',
        ask:{key:'m7-aliasing', choices:['$0.5\\pi$ rad/s','$1.5\\pi$ rad/s','$3.5\\pi$ rad/s'], answer:0,
          why:'A sobreposição vai de $\\omega_s-\\omega_M=1.5\\pi$ até $\\omega_M=2\\pi$, uma largura de $2\\omega_M-\\omega_s=0.5\\pi$.'}}]}
  ]}
]},

{ id:'m7-aliasing-b', module:'M7', nav:'O aliasing não se desfaz', title:'Por que o Aliasing Não Pode Ser Desfeito', src:'pp. 81, 86',
  objective:'Mostrar que o amostrador guarda uma única soma na sobreposição, de modo que nenhum filtro consegue separar as duas contribuições.',
  keywords:'aliasing irreversivel irreversível soma sobreposicao sobreposição desejada intrusa filtro nao não separa prevencao prevenção filtro anti-aliasing aumentar a taxa',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Aliasing e o teorema da amostragem', src:'pp. 81, 86'},
  {t:'title', text:'Por que o Aliasing Não Pode Ser Desfeito'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['duas contribuições','o que o amostrador guarda: a soma das duas']},
      svg:v=>{
      const f=cl(v?v.frame:0), ws=2.6*PI, pk=1.3, ov=w=>s2InOv(w,ws,WM);
      const a=AXW(-2.4*PI,2.4*PI,PI,{xlabel:'\\omega\\;[\\text{rad/s}]',yr:[-0.2,1.75],ylabel:'X_p(j\\omega)',
        yticksOverride:[0.65,1.3],ytickfmt:v=>String(v)});
      a.area(w=>rep(w,WM,pk,ws,2),ws-WM,WM,{color:s2Wash(C.err,.22),n:120});
      a.area(w=>rep(w,WM,pk,ws,2),-WM,WM-ws,{color:s2Wash(C.err,.22),n:120});
      fade(a,1-0.7*f,()=>{ for(let k=-1;k<=1;k++)
        a.curve(w=>tri(w-k*ws,WM,pk),{color:k?C.mid:C.in,n:1600,width:1.6,dash:f>0.02?'4 4':null}); });
      fade(a,f,()=>{
        for(let k=-1;k<=1;k++) a.curve(w=>ov(w)?NaN:tri(w-k*ws,WM,pk),{color:k?C.mid:C.in,n:1600});
        a.curve(w=>ov(w)?rep(w,WM,pk,ws,2):NaN,{color:C.err,n:1600,width:2.6}); });
      return a.svg(); },
      caption:'Perto da banda base, com $\\omega_s=2.6\\pi$ rad/s. Dentro dos intervalos vermelhos, a banda base e uma cópia contribuem juntas; o amostrador guarda só a soma das duas.'},
    {t:'legend', items:[['in','banda base'],['mid','cópias $k=\\pm1$'],['err','soma guardada']]}
  ], right:[
    {t:'eq', tex:'X_p(j\\omega)=\\frac{1}{T}\\Bigl[\\,\\underbrace{X(j\\omega)}_{\\text{desejada}}+\\underbrace{X\\bigl(j(\\omega-\\omega_s)\\bigr)}_{\\text{intrusa}}\\,\\Bigr]', label:'Um número, duas contribuições',
      note:'Um filtro mantém ou remove intervalos inteiros de $\\omega$. Ele não consegue separar um valor guardado nos dois números que o formaram.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'ok', head:'O único remédio é a prevenção', html:'Aumente $\\omega_s$ acima de $2\\omega_M$, ou remova as altas frequências de $x(t)$ <b>antes</b> do amostrador. A segunda opção é o filtro anti-aliasing, mais adiante neste módulo.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'O mesmo sinal, $\\omega_M=2\\pi$ rad/s, amostrado a $\\omega_s=3.4\\pi$ rad/s.<div class="nsep"></div>Onde $X_p(j\\omega)$ ainda é igual a $\\frac{1}{T}X(j\\omega)$ sozinho?',
        ask:{key:'m7-aliasing-b', choices:['$|\\omega|<1.4\\pi$','$|\\omega|<2\\pi$','$|\\omega|<0.6\\pi$'], answer:0,
          why:'A cópia mais próxima começa em $\\omega_s-\\omega_M=3.4\\pi-2\\pi=1.4\\pi$.'}}]}
  ]}
]},

/* ---------------------------------------------------------------- theorem */
{ id:'m7-theorem', module:'M7', nav:'O teorema da amostragem', title:'O Teorema da Amostragem', src:'p. 82',
  objective:'Enunciar o teorema da amostragem com sua hipótese e mover a frequência de corte do filtro de reconstrução ao longo do intervalo admissível.',
  keywords:'teorema da amostragem taxa de nyquist banda limitada desigualdade estrita intervalo de corte omega_c ganho T recuperavel recuperável controle deslizante',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Aliasing e o teorema da amostragem', src:'p. 82'},
  {t:'title', text:'O Teorema da Amostragem'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'wc', label:'$\\omega_c$', min:1, max:5, step:0.1, v:3, show:v=>{
        const e = Math.abs(v-2)<1e-9 || Math.abs(v-4)<1e-9;
        const t = e ? 'no limite' : v<2 ? 'corta a banda base' : (v>4 ? 'deixa passar uma cópia' : 'recupera $x(t)$');
        return '$'+s2Pi(v)+'$ · '+t; }}]},
      svg:v=>{
      const ws=6*PI, pk=3, wc=(v?v.wc:3)*PI;
      const a=AXW(-9*PI,9*PI,2*PI,{xlabel:'\\omega\\;[\\text{rad/s}]',yr:[-0.3,4.3],ylabel:'X_p(j\\omega)',
        yticksOverride:[3],ytickfmt:v=>String(v)});
      a.area(w=>rep(w,WM,pk,ws,2),-wc,wc,{color:s2Wash(C.out,.25),n:900});
      for(let k=-1;k<=1;k++) a.curve(w=>tri(w-k*ws,WM,pk),{color:k?C.mid:C.in,n:1600});
      a.rect(-wc,0,wc,3.45,{stroke:C.h,dash:'7 5',width:2});
      a.span(WM,ws-WM,3.85,'\\omega_c',{color:C.coral,fs:14,tex:true});
      return a.svg(); },
      caption:'$\\omega_M=2\\pi$ e $\\omega_s=6\\pi$ rad/s. A caixa âmbar é o filtro passa-baixas de ganho $T$, a área verde é o que ele deixa passar, e o colchete coral marca os $\\omega_c$ admissíveis.'},
    {t:'legend', items:[['in','banda base'],['mid','cópias']]}
  ], right:[
    {t:'eq', key:true, result:true, tex:'\\begin{aligned}&X(j\\omega)=0\\ \\text{para}\\ |\\omega|>\\omega_M\\ \\text{e}\\ \\omega_s>2\\omega_M\\\\&\\Longrightarrow\\ x(t)\\ \\text{é determinado por}\\ x(nT),\\ n=0,\\pm1,\\pm2,\\ldots\\end{aligned}', label:'Resultado-chave · Teorema da amostragem',
      note:'Recuperação: passe $x_p(t)$ por um filtro passa-baixas ideal de ganho $T$ e frequência de corte $\\omega_M<\\omega_c<\\omega_s-\\omega_M$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Taxa de Nyquist', html:'$2\\omega_M$ é a <b>taxa de Nyquist</b> do sinal, e $\\omega_s$ deve ficar estritamente acima dela. Sem limite de banda não existe $\\omega_M$, e o teorema não diz nada.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$\\omega_M=2\\pi$ rad/s e $\\omega_s=7\\pi$ rad/s.<div class="nsep"></div>Qual frequência de corte recupera $x(t)$?',
        ask:{key:'m7-theorem', choices:['$\\omega_c=4\\pi$','$\\omega_c=1.5\\pi$','$\\omega_c=5.5\\pi$'], answer:0,
          why:'O intervalo é $2\\pi<\\omega_c<7\\pi-2\\pi=5\\pi$, e só $4\\pi$ está dentro dele.'}}]}
  ]}
]},

{ id:'m7-theorem-b', module:'M7', nav:'Por que a desigualdade é estrita', title:'Por que a Desigualdade É Estrita', src:'p. 82',
  objective:'Mostrar que o intervalo da frequência de corte se fecha quando a taxa cai até a taxa de Nyquist, de modo que o teorema exige uma desigualdade estrita.',
  keywords:'desigualdade estrita taxa de nyquist intervalo vazio corte omega_M omega_s - omega_M banda de guarda regra de projeto banda de transicao transição',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Aliasing e o teorema da amostragem', src:'p. 82'},
  {t:'title', text:'Por que a Desigualdade É Estrita'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$\\omega_s=6\\pi$','$\\omega_s=5\\pi$','$\\omega_s=4\\pi=2\\omega_M$']},
      svg:v=>{
      const f=v?v.frame:0, ws=(6-f)*PI, pk=ws/(2*PI), g=ws-2*WM;
      const a=AXW(-9*PI,9*PI,2*PI,{xlabel:'\\omega\\;[\\text{rad/s}]',yr:[-0.3,4.3],ylabel:'X_p(j\\omega)',
        yticksOverride:[2,3],ytickfmt:v=>String(v)});
      for(let k=-2;k<=2;k++) a.curve(w=>tri(w-k*ws,WM,pk),{color:k?C.mid:C.in,n:1600});
      if(g > 0.05*PI) a.span(WM,ws-WM,3.75,'\\omega_c',{color:C.coral,fs:13,tex:true});
      else { a.vline(WM,{color:C.coral,width:2,dash:'4 3',opacity:1});
        a.note(WM+0.35*PI,3.7,'\\omega_M=\\omega_s-\\omega_M',{anchor:'start',color:C.coral,fs:13,tex:true}); }
      return a.svg(); },
      caption:'O colchete coral é o intervalo onde $\\omega_c$ pode ficar. Quando $\\omega_s$ cai até $2\\omega_M=4\\pi$ rad/s, ele se reduz a nada.'},
    {t:'legend', items:[['in','banda base'],['mid','cópias']]}
  ], right:[
    {t:'eq', tex:'\\omega_M<\\omega_c<\\underbrace{2\\omega_M-\\omega_M}_{\\omega_s-\\omega_M}=\\omega_M', label:'Faça $\\omega_s=2\\omega_M$',
      note:'Nenhum $\\omega_c$ satisfaz $\\omega_M<\\omega_c<\\omega_M$, então não existe filtro na própria taxa de Nyquist.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'err', head:'Não $\\omega_s\\ge2\\omega_M$', html:'Com $\\ge$, o teorema prometeria um filtro que sua própria condição de corte exclui. Um filtro real também precisa de espaço para passar da banda de passagem à de rejeição, então escolha uma banda de guarda acima de $2\\omega_M$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$\\omega_M=2\\pi$ rad/s, e o filtro precisa de um intervalo de pelo menos $\\pi$ rad/s.<div class="nsep"></div>Qual é o menor $\\omega_s$ utilizável?',
        ask:{key:'m7-theorem-b', choices:['$5\\pi$ rad/s','$4\\pi$ rad/s','$4.5\\pi$ rad/s'], answer:0,
          why:'O intervalo é $\\omega_s-2\\omega_M$, e $\\omega_s-4\\pi\\ge\\pi$ dá $\\omega_s\\ge5\\pi$.'}}]}
  ]}
]},

/* -------------------------------------------------------- the boundary case */
{ id:'m7-boundary', module:'M7', nav:'O limite não é seguro', title:'O Limite da Taxa de Nyquist', src:'p. 82',
  objective:'Mostrar no espectro que um seno na borda da banda se cancela quando o sinal é amostrado exatamente na taxa de Nyquist.',
  keywords:'limite de nyquist contraexemplo seno cancelamento borda da banda 4000 pi copia cópia k=1 raias se cancelam taxa critica crítica',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Exemplo resolvido', src:'p. 82'},
  {t:'title', text:'O Limite da Taxa de Nyquist'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['o termo em seno, $k=0$','as cópias $k=\\pm1$ se deslocam de $\\omega_s$ para dentro','a soma em $\\pm4000\\pi$']},
      svg:v=>{
      const f=v?v.frame:0, sh=cl(f)*KP(8000), gone=cl(f-1), h=1.15;
      const a=AX({xr:[-KP(10000),KP(10000)],yr:[-1.75,1.75],xlabel:'\\omega\\;[\\text{rad/s}]',ylabel:'j\\,X_p(j\\omega)',
        ytarget:3,yticksOverride:[],xticksOverride:[-KP(8000),KP(8000)],xtickfmt:kpiTick});
      a.note(KP(4000),-0.42,'4000\\pi',{anchor:'start',dx:10,color:C.muted,fs:13,tex:true});
      a.note(-KP(4000),0.3,'-4000\\pi',{anchor:'end',dx:-10,color:C.muted,fs:13,tex:true});
      const imp=(w,y,col)=>{ if(Math.abs(w)<=KP(10000)) a.impulse(w,y,{color:col,label:false}); };
      /* the baseband pair and the two copies that carry a line onto it */
      fade(a,1-0.75*gone,()=>{ imp(KP(4000),h,C.in); imp(-KP(4000),-h,C.in);
        if(f>0.02){ imp(-KP(4000)+sh,-h,C.mid); imp(KP(4000)+sh,h,C.mid);
          imp(KP(4000)-sh,h,C.mid); imp(-KP(4000)-sh,-h,C.mid); } });
      if(gone>0.02){
        fade(a,gone,()=>{
          a.point(KP(4000),0,{color:C.coral,r:6}); a.point(-KP(4000),0,{color:C.coral,r:6});
          a.note(KP(4000)+KP(350),0.62,'0',{anchor:'start',color:C.coral,fs:15,tex:true});
          a.note(-KP(4000)+KP(350),-0.9,'0',{anchor:'start',color:C.coral,fs:15,tex:true}); }); }
      return a.svg(); },
      caption:'Só o termo em seno é desenhado, multiplicado por $j$. A cópia $k=1$ leva uma raia de sinal algébrico oposto até $+4000\\pi$, e $k=-1$ faz o mesmo em $-4000\\pi$.'},
    {t:'legend', items:[['in','banda base'],['mid','cópias $k=\\pm1$']]}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$x(t)=1+\\cos(2000\\pi t)+\\sin(4000\\pi t)$, então $\\omega_M=4000\\pi$ rad/s. Ele é amostrado exatamente a $\\omega_s=2\\omega_M=8000\\pi$ rad/s, $T=0.25$ ms.<div class="nsep"></div>O que resta do termo em seno depois da amostragem?',
      ask:{key:'m7-boundary', choices:['Nada','Metade dele','Ele inteiro'], answer:0}},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\underbrace{\\tfrac{1}{T}\\cdot\\tfrac{\\pi}{j}=\\tfrac{4000\\pi}{j}}_{k=0}\\qquad\\underbrace{\\tfrac{1}{T}\\cdot\\bigl(-\\tfrac{\\pi}{j}\\bigr)=-\\tfrac{4000\\pi}{j}}_{k=1,\\ \\text{vinda de}\\ -4000\\pi}', label:'Passo 1 · Duas raias em $\\omega=4000\\pi$',
        note:'O seno dá $\\frac{\\pi}{j}$ em $+4000\\pi$ e $-\\frac{\\pi}{j}$ em $-4000\\pi$. A cópia $k=1$ desloca a segunda raia de $8000\\pi$.'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', key:true, tex:'\\frac{4000\\pi}{j}-\\frac{4000\\pi}{j}=0', label:'Passo 2 · A soma das duas',
        note:'O mesmo acontece em $\\omega=-4000\\pi$. O termo em seno não aparece no sinal amostrado.'}]}
  ]}
]},

{ id:'m7-boundary-b', module:'M7', nav:'Amostras nos zeros', title:'Amostras Tomadas nos Zeros', src:'p. 82',
  objective:'Ver e ouvir cada amostra do seno da borda da banda cair numa passagem por zero, e corrigir isso com uma banda de guarda.',
  keywords:'limite seno cruzamentos por zero sin(pi n) = 0 banda de guarda 1000 pi 9000 pi 222.2 us controle deslizante som amostras retidas cosseno sobrevive',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Exemplo resolvido', src:'p. 82'},
  {t:'title', text:'Amostras Tomadas nos Zeros'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'ws', label:'$\\omega_s$', min:8, max:10, step:0.25, v:8, show:v=>'$'+Math.round(v*1000)+'\\pi\\ \\text{rad/s}$'}]},
      listen:{items:[
        {label:'Tocar o tom', sound:()=>({f:t=>Math.sin(4000*PI*t), dur:1})},
        {label:'Tocar as amostras', sound:v=>({f:s2Held(500*v.ws), dur:1})}]},
      svg:v=>{
      const ws=(v?v.ws:8)*KP(1000), T=2*PI/ws;
      const a=AX({xr:[0,0.0016],yr:[-1.45,1.6],xlabel:'t\\;[\\text{ms}]',ylabel:'x(t)',
        xtarget:5,ytarget:3,yticksOverride:[-1,1],ytickfmt:v=>String(v),xticksOverride:[0.000375,0.000875,0.001375],xtickfmt:s2ms(3)});
      a.curve(t=>Math.sin(4000*PI*t),{color:C.in,n:1600,dash:'9 6'});
      a.stem(samp(t=>{ const y=Math.sin(4000*PI*t); return Math.abs(y)<1e-9?0:y; },T,0,0.0016+1e-12),{color:C.mid,r:4.5,showZero:true});
      return a.svg(); },
      caption:'O tom de $2$ kHz na borda da banda e suas amostras. Em $\\omega_s=8000\\pi$, cada amostra cai numa passagem por zero, e as amostras tocam silêncio.'},
    {t:'legend', items:[['in','$\\sin(4000\\pi t)$',true],['mid','amostras']]}
  ], right:[
    {t:'eq', tex:'\\sin(4000\\pi\\,nT)=\\sin\\Bigl(4000\\pi\\cdot\\frac{n}{4000}\\Bigr)=\\sin(\\pi n)=0', label:'Toda amostra é zero',
      note:'Com $T=1/4000$ s, isso vale para todo inteiro $n$. Um amostrador não consegue registrar um termo que nunca vê.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'ok', head:'A correção: uma banda de guarda', html:'Some $\\omega_g=1000\\pi$ rad/s: $\\omega_s=9000\\pi$ rad/s, $T=1/4500$ s $\\approx222.2\\ \\mu\\text{s}$, e $4000\\pi<\\omega_c<5000\\pi$ não é vazio.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'O seno é trocado por $\\cos(4000\\pi t)$, amostrado com o mesmo $\\omega_s=8000\\pi$ rad/s.<div class="nsep"></div>Quais são suas amostras?',
        ask:{key:'m7-boundary-b', choices:['$+1$ e $-1$ alternados','Todas zero','Todas $+1$'], answer:0,
          why:'$\\cos(4000\\pi n/4000)=\\cos(\\pi n)=(-1)^{n}$: o cosseno sobrevive onde o seno se anula, então não se pode confiar na taxa limite.'}}]}
  ]}
]},

/* --------------------------------------------------- the three-rate example */
{ id:'m7-ex-rates', module:'M7', nav:'Exemplo resolvido · três taxas', title:'Amostragem com Três Taxas', src:'p. 82',
  objective:'Calcular a taxa, a banda de guarda e a altura das cópias para três períodos de amostragem do mesmo sinal.',
  keywords:'exemplo resolvido T1 T2 T3 0.40 0.50 2/3 banda de guarda altura da replica cópia sobreamostragem subamostragem limite quadros',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Exemplo resolvido', src:'p. 82'},
  {t:'title', text:'Amostragem com Três Taxas'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$T_1=0.40$ s','$T_2=0.50$ s','$T_3=2/3$ s']},
      svg:v=>{
      const f=Math.max(0,Math.min(2,v?v.frame:0)), T=f<=1 ? 0.4+0.1*f : 0.5+(f-1)/6;
      const ws=2*PI/T, pk=1/T, g=ws-2*WM;
      const a=AXW(-8*PI,8*PI,2*PI,{xlabel:'\\omega\\;[\\text{rad/s}]',yr:[-0.3,3.3],ylabel:'X_p(j\\omega)',
        yticksOverride:[1,2],ytickfmt:v=>String(v)});
      s2Copies(a,ws,pk,4);
      if(g > 0.05*PI) a.span(WM,ws-WM,2.95,'\\text{guarda}',{color:C.coral,fs:13,tex:true});
      return a.svg(); },
      caption:'Um sinal com três períodos. À medida que $T$ cresce, as cópias se aproximam e encolhem, pois cada uma tem altura $1/T$.'},
    {t:'legend', items:[['in','banda base'],['mid','cópias'],['err','sobreposição']]}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$x(t)=\\bigl(\\tfrac{\\sin\\pi t}{\\pi t}\\bigr)^{2}$: um espectro triangular de pico 1 com $\\omega_M=2\\pi$ rad/s. Períodos $T_1=0.40$ s, $T_2=0.50$ s, $T_3=2/3$ s.<div class="nsep"></div>Qual período permite recuperar $x(t)$?',
      ask:{key:'m7-ex-rates', choices:['Só $T_1$','$T_1$ e $T_2$','Os três'], answer:0}},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Método', html:'<ol class="steps"><li>Taxa: $\\omega_s=2\\pi/T$.</li><li>Banda de guarda: $\\omega_s-2\\omega_M$, que deve ser positiva.</li><li>Altura das cópias: $1/T$ vezes o pico de $X$.</li></ol>'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', key:true, tex:'\\begin{aligned}T_1&:\\ \\omega_s=5\\pi,\\ \\text{guarda}=+\\pi,\\ 1/T_1=2.5\\\\T_2&:\\ \\omega_s=4\\pi,\\ \\text{guarda}=0,\\ 1/T_2=2\\\\T_3&:\\ \\omega_s=3\\pi,\\ \\text{guarda}=-\\pi,\\ 1/T_3=1.5\\end{aligned}', label:'Solução',
        note:'Só $T_1$ é seguro. $T_2$ fica no limite, e em $T_3$ as cópias se sobrepõem em $\\pi$ rad/s.'}]}
  ]}
]},

{ id:'m7-ex-rates-b', module:'M7', nav:'Três taxas · a verificação', title:'Taxa em Função do Período', src:'p. 82',
  objective:'Verificar as três taxas com omega_s T = 2 pi e comparar cada período com a taxa de Nyquist numa só curva.',
  keywords:'verificacao verificação omega_s T = 2 pi hiperbole hipérbole taxa em funcao função do periodo período reta de nyquist 4 pi altura e espacamento espaçamento variam juntos',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Exemplo resolvido', src:'p. 82'},
  {t:'title', text:'Taxa em Função do Período'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=AX({xr:[0,0.9],yr:[0,10.5*PI],xlabel:'T\\;[\\text{s}]',ylabel:'\\omega_s\\;[\\text{rad/s}]',yticksLeft:false,
        xticksOverride:[0.2,0.4,0.6,0.8],xtickfmt:v=>v.toFixed(1),yticksOverride:[2*PI,4*PI,6*PI,8*PI,10*PI],ytickfmt:piTick});
      a.rect(0,4*PI,0.9,10.5*PI,{fill:s2Wash(C.out,.11)});
      a.hline(4*PI,{color:C.coral,width:1.6,dash:'6 4',opacity:1});
      a.note(0.88,4.35*PI,'2\\omega_M=4\\pi',{anchor:'end',color:C.coral,fs:14,tex:true});
      a.curve(T=>T<0.19?NaN:2*PI/T,{color:C.in,n:900});
      [[0.4,'T_1',C.out],[0.5,'T_2',C.coral],[2/3,'T_3',C.err]].forEach(([T,l,c])=>{
        a.point(T,2*PI/T,{color:c,r:6,ring:C.plate});
        a.note(T+0.025,2*PI/T+(T>0.6?-1.1:0.45)*PI,l,{anchor:'start',color:c,fs:15,tex:true,dy:T>0.6&&P.labelScale()>1?10:0}); });
      return a.svg(); },
      caption:'$\\omega_s=2\\pi/T$ em função de $T$. Um período é seguro enquanto seu ponto fica acima da reta coral, na faixa verde.'}
  ], right:[
    {t:'note', kind:'def', head:'Verificação', html:'$\\omega_sT=2\\pi$ em cada linha: $5\\pi\\times0.4=2\\pi$, $4\\pi\\times0.5=2\\pi$, $3\\pi\\times\\tfrac23=2\\pi$. A curva é esse produto mantido em $2\\pi$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'warn', head:'Altura e espaçamento variam juntos', html:'De $T_1$ a $T_3$, o espaçamento cai de $5\\pi$ para $3\\pi$ e a altura de $2.5$ para $1.5$. Um esboço com a mesma altura em todas as taxas esconde metade do que a amostragem faz.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'O mesmo sinal é amostrado com $T=0.25$ s.<div class="nsep"></div>Qual é a largura da banda de guarda?',
        ask:{key:'m7-ex-rates-b', choices:['$4\\pi$ rad/s','$2\\pi$ rad/s','$0$'], answer:0,
          why:'$\\omega_s=2\\pi/0.25=8\\pi$ rad/s, e $8\\pi-4\\pi=4\\pi$.'}}]}
  ]}
]},

/* ------------------------------------------------------ example, part (a) */
{ id:'m7-ex-73a', module:'M7', nav:'Exemplo resolvido · um espectro de raias', title:'Espectro de um Sinal de Raias', src:'p. 82',
  objective:'Construir o espectro de uma constante mais um cosseno mais um seno, termo a termo, com as posições e os pesos exatos dos impulsos.',
  keywords:'exemplo resolvido espectro de raias pesos dos impulsos constante cosseno seno 2000 pi 4000 pi largura de banda quadros',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Exemplo resolvido', src:'p. 82'},
  {t:'title', text:'Espectro de um Sinal de Raias'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$1$','$+\\cos(2000\\pi t)$','$+\\sin(4000\\pi t)$']},
      svg:v=>{
      const f=v?v.frame:0, c1=cl(f), c2=cl(f-1);
      const a=AX({xr:[-KP(5200),KP(5200)],yr:[-1.6,2.7],xlabel:'\\omega\\;[\\text{rad/s}]',ylabel:'X(j\\omega)',
        ytarget:3,yticksOverride:[],xticksOverride:[-KP(2000),0,KP(2000),KP(4000)],xtickfmt:kpiTick});
      a.note(-KP(4000),0.3,'-4000\\pi',{anchor:'middle',color:C.muted,fs:13,tex:true});
      a.impulse(0,2,{color:C.in,labelText:'2π'});
      if(c1>0.02){ a.impulse(KP(2000),c1,{color:C.in,labelText:'π',label:c1>0.98?undefined:false});
        a.impulse(-KP(2000),c1,{color:C.in,labelText:'π',label:c1>0.98?undefined:false}); }
      if(c2>0.02){ a.impulse(KP(4000),c2,{color:C.mid,labelText:'π/j',label:c2>0.98?undefined:false});
        a.impulse(-KP(4000),-c2,{color:C.mid,labelText:'-π/j',label:c2>0.98?undefined:false}); }
      return a.svg(); },
      caption:'O espectro, um termo de cada vez. O par violeta é imaginário, desenhado para cima para $+\\pi/j$ e para baixo para $-\\pi/j$.'},
    {t:'legend', items:[['in','pesos reais'],['mid','pesos imaginários']]}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$x(t)=1+\\cos(2000\\pi t)+\\sin(4000\\pi t)$.<div class="nsep"></div>Quanto vale $\\omega_M$, a maior frequência angular presente em $x(t)$?',
      ask:{key:'m7-ex-73a', choices:['$2000\\pi$ rad/s','$4000\\pi$ rad/s','$8000\\pi$ rad/s'], answer:1}},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Método', html:'Transforme termo a termo com três pares conhecidos:<ol class="steps"><li>$1\\leftrightarrow2\\pi\\delta(\\omega)$</li><li>$\\cos(\\omega_0t)\\leftrightarrow\\pi[\\delta(\\omega-\\omega_0)+\\delta(\\omega+\\omega_0)]$</li><li>$\\sin(\\omega_0t)\\leftrightarrow\\frac{\\pi}{j}[\\delta(\\omega-\\omega_0)-\\delta(\\omega+\\omega_0)]$</li></ol>'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', key:true, tex:'\\begin{aligned}X(j\\omega)&=2\\pi\\delta(\\omega)+\\pi\\bigl[\\delta(\\omega-2000\\pi)+\\delta(\\omega+2000\\pi)\\bigr]\\\\&\\quad+\\frac{\\pi}{j}\\bigl[\\delta(\\omega-4000\\pi)-\\delta(\\omega+4000\\pi)\\bigr]\\end{aligned}', label:'Solução',
        note:'Cinco impulsos. Os mais distantes da origem ficam em $\\pm4000\\pi$, então $\\omega_M=4000\\pi$ rad/s.'}]}
  ]}
]},

{ id:'m7-ex-73a-b', module:'M7', nav:'Espectro de raias · a taxa de Nyquist', title:'Largura de Banda e Taxa de Nyquist', src:'p. 82',
  objective:'Ler a largura de banda e a taxa de Nyquist no espectro de raias, em rad/s e em hertz, e verificar a transformada invertendo-a.',
  keywords:'largura de banda taxa de nyquist 8000 pi rad/s 4000 Hz f_M 2000 Hz verificacao verificação transformada inversa impulso funcao função de omega',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Exemplo resolvido', src:'p. 82'},
  {t:'title', text:'Largura de Banda e Taxa de Nyquist'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=AX({xr:[0,0.002],yr:[-1.6,3.4],xlabel:'t\\;[\\text{ms}]',ylabel:'x(t)',
        xtarget:5,ytarget:3,yticksLeft:false,xticksOverride:[0.00025,0.00075,0.00125,0.00175],xtickfmt:s2ms(2),yticksOverride:[-1,0,1,2,3],ytickfmt:v=>String(v)});
      a.curve(t=>1+Math.cos(2000*PI*t)+Math.sin(4000*PI*t),{color:C.in,n:2400});
      a.span(0,0.001,3.05,'1\\ \\text{ms}',{color:C.coral,fs:13,tex:true});
      return a.svg(); },
      caption:'O sinal se repete a cada 1 ms. Seu termo mais rápido, $\\sin(4000\\pi t)$, oscila a $2000$ Hz.'}
  ], right:[
    {t:'eq', key:true, tex:'\\begin{aligned}\\omega_M&=4000\\pi\\ \\text{rad/s},&f_M&=2000\\ \\text{Hz}\\\\2\\omega_M&=8000\\pi\\ \\text{rad/s},&2f_M&=4000\\ \\text{Hz}\\end{aligned}', label:'Largura de banda e taxa de Nyquist',
      note:'Divida por $2\\pi$ para passar de rad/s a hertz. Qualquer taxa que funcione deve ficar estritamente acima de $8000\\pi$ rad/s.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Verificação', html:'Inverta os impulsos com $\\frac{1}{2\\pi}\\int X(j\\omega)e^{j\\omega t}\\d\\omega$: $\\frac{2\\pi}{2\\pi}=1$, $\\frac{\\pi}{2\\pi}\\,2\\cos(2000\\pi t)$ e $\\frac{\\pi}{2\\pi j}\\,2j\\sin(4000\\pi t)$ devolvem $x(t)$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'O termo em seno passa a ser $\\sin(6000\\pi t)$.<div class="nsep"></div>Qual é agora a taxa de Nyquist?',
        ask:{key:'m7-ex-73a-b', choices:['$12000\\pi$ rad/s','$8000\\pi$ rad/s','$6000\\pi$ rad/s'], answer:0,
          why:'A raia mais distante passa para $6000\\pi$, então $2\\omega_M=12000\\pi$ rad/s.'}}]}
  ]}
]},

/* ------------------------------------------------------ example, part (b) */
{ id:'m7-ex-73b', module:'M7', nav:'Exemplo resolvido · o período', title:'Período de Amostragem na Taxa de Nyquist', src:'p. 83',
  objective:'Calcular o período de amostragem na taxa de Nyquist de um sinal sinc de banda limitada e ver suas cópias se encostarem.',
  keywords:'periodo período de amostragem taxa de nyquist sinc retangulo retângulo 4000 pi 0.25 ms altura das copias cópias 1/T = 4000 encostam quadros',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Exemplo resolvido', src:'p. 83'},
  {t:'title', text:'Período de Amostragem na Taxa de Nyquist'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$X(j\\omega)$','$X_p(j\\omega)$ com $\\omega_s=8000\\pi$']},
      svg:v=>{
      const f=cl(v?v.frame:0), W=KP(4000), ws=KP(8000);
      const box=(c,col,dash)=>a.poly([[c-W,0],[c-W,1],[c+W,1],[c+W,0]],{color:col,dash});
      const a=AX({xr:[-KP(13000),KP(13000)],yr:[-0.15,1.45],xlabel:'\\omega\\;[\\text{rad/s}]',ylabel:f<0.5?'X(j\\omega)':'X_p(j\\omega)',
        ytarget:3,yticksOverride:[1],ytickfmt:()=>f<0.5?'1':'4000',
        xticksOverride:[-KP(8000),-KP(4000),0,KP(4000),KP(8000)],xtickfmt:kpiTick});
      box(0,C.in);
      fade(a,f,()=>{ box(ws,C.mid,'8 5'); box(-ws,C.mid,'8 5'); });
      return a.svg(); },
      caption:'O retângulo de altura 1 em $|\\omega|\\le4000\\pi$ e depois suas cópias na taxa de Nyquist. Cada uma tem altura $1/T=4000$, e as vizinhas se encostam em $\\pm4000\\pi$.'},
    {t:'legend', items:[['in','banda base'],['mid','cópias',true]]}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$x(t)=\\dfrac{\\sin(4000\\pi t)}{\\pi t}$, cuja transformada vale 1 em $|\\omega|\\le4000\\pi$ e 0 fora disso.<div class="nsep"></div>Quanto vale $T$ na taxa de Nyquist?',
      ask:{key:'m7-ex-73b', choices:['$0.25$ ms','$0.25$ s','$39.8\\ \\mu\\text{s}$'], answer:0}},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Método', html:'<ol class="steps"><li>O retângulo termina em $\\omega_M=4000\\pi$, então $\\omega_s=2\\omega_M=8000\\pi$ rad/s.</li><li>$T=2\\pi/\\omega_s$; depois verifique $\\omega_sT=2\\pi$.</li></ol>'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', key:true, tex:'\\begin{aligned}T&=\\frac{2\\pi}{\\omega_s}=\\frac{2\\pi}{8000\\pi}=\\frac{1}{4000}\\ \\text{s}\\\\&=2.5\\times10^{-4}\\ \\text{s}=0.25\\ \\text{ms}\\end{aligned}', label:'Solução',
        note:'Em hertz, a taxa é $f_s=1/T=4000$ Hz, e cada cópia é multiplicada por $1/T=4000$.'}]}
  ]}
]},

{ id:'m7-ex-73b-b', module:'M7', nav:'O período · três verificações', title:'Verificação do Período de Amostragem', src:'p. 83',
  objective:'Justificar um período de amostragem com três verificações independentes e detectar o fator 1000.',
  keywords:'verificacao verificação omega_s T = 2 pi fator 1000 milissegundos segundos 1/T escala da replica cópia dobrar a taxa reduz o periodo período a metade',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Exemplo resolvido', src:'p. 83'},
  {t:'title', text:'Verificação do Período de Amostragem'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$T=0.25$ ms','$T=0.25$ s']},
      svg:v=>{
      const f=cl(v?v.frame:0);
      const a=AX({xr:[0,0.002],yr:[-1.3,2.9],xlabel:'t\\;[\\text{ms}]',ylabel:'p(t)',
        xtarget:5,ytarget:3,yticksOverride:[],xticksOverride:[0.0005,0.001,0.0015,0.002],xtickfmt:s2ms(1)});
      a.curve(t=>Math.cos(4000*PI*t),{color:C.in,n:1600,dash:'9 6'});
      a.impulse(0,1.2,{color:C.mid,label:false});
      fade(a,1-f,()=>{ for(let n=1;n<=8;n++) a.impulse(n*0.00025,1.2,{color:C.mid,label:false}); });
      if(f>0.02) fade(a,f,()=>a.note(0.00196,1.3,'\\text{próxima amostra em}\\ t=250\\ \\text{ms}\\;\\rightarrow',{anchor:'end',color:C.coral,fs:14,tex:true}));
      return a.svg(); },
      caption:'Instantes de amostragem diante de um tom de $2000$ Hz, $\\cos(4000\\pi t)$. Com $T=0.25$ s, o instante seguinte chega $500$ ciclos do tom depois.'},
    {t:'legend', items:[['mid','$p(t)$'],['in','$\\cos(4000\\pi t)$',true]]}
  ], right:[
    {t:'note', kind:'err', head:'Um quarto de milissegundo', html:'Cancelar o $\\pi$ mas não o mil dá $0.25$ s. São quatro amostras por segundo para um sinal que contém $2000$ Hz, e todo número seguinte erra por um fator 1000.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Verificação', html:'<ol class="steps"><li>$\\omega_sT=8000\\pi\\times2.5\\times10^{-4}=2\\pi$; com $0.25$ s dá $2000\\pi$.</li><li>Escala das cópias $1/T=4000$; com $0.25$ s seria $4$.</li><li>Com $16000\\pi$ rad/s, $T=125\\ \\mu\\text{s}$, exatamente metade de $0.25$ ms.</li></ol>'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'Um sinal é amostrado a $\\omega_s=12000\\pi$ rad/s.<div class="nsep"></div>Quanto vale $T$?',
        ask:{key:'m7-ex-73b-b', choices:['$166.7\\ \\mu\\text{s}$','$0.1667$ s','$26.5\\ \\mu\\text{s}$'], answer:0,
          why:'$T=2\\pi/12000\\pi=1/6000$ s $\\approx166.7\\ \\mu\\text{s}$, e $\\omega_sT=2\\pi$.'}}]}
  ]}
]},

/* ------------------------------------------------------ example, part (c) */
{ id:'m7-ex-73c', module:'M7', nav:'Exemplo resolvido · um espectro triangular', title:'Área e Pico de um Espectro Triangular', src:'p. 83',
  objective:'Construir o espectro triangular de uma sinc ao quadrado como a convolução de dois retângulos, e distinguir sua área do seu pico.',
  keywords:'espectro triangular elevar ao quadrado convolucao convolução retangulos retângulos deslizar sobreposicao sobreposição area área 8000 pi pico 4000 dividir por 2 pi controle deslizante',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Exemplo resolvido', src:'p. 83'},
  {t:'title', text:'Área e Pico de um Espectro Triangular'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'w', label:'$\\omega$', min:-10, max:10, step:0.5, v:-4,
        show:v=>'$'+(v===0?'0':(v<0?'-':'')+Math.abs(v)*1000+'\\pi')+',\\;X(j\\omega)='+Math.round(Math.max(0,8000-Math.abs(v)*1000)/2)+'$'}]},
      svg:v=>{
      const w0=(v?v.w:-4)*KP(1000), W=KP(4000), R=t=>Math.abs(t)<=W?1:0, X=w=>Math.max(0,KP(8000)-Math.abs(w))/(2*PI);
      const XT=[-KP(8000),0,KP(8000)];
      return s2Stack([400,416],[0.5,0.52], h=>{
        const a=AX({h,xr:[-KP(13000),KP(13000)],yr:[-0.2,1.6],xlabel:'\\theta',ylabel:'R(j\\theta),\\ R\\bigl(j(\\omega-\\theta)\\bigr)',
          ytarget:3,yticksOverride:[1],ytickfmt:v=>String(v),xticksOverride:XT,xtickfmt:kpiTick});
        a.area(t=>R(t)*R(w0-t),-KP(13000),KP(13000),{color:s2Wash(C.out,.25),n:1600});
        a.poly([[-W,0],[-W,1],[W,1],[W,0]],{color:C.in});
        a.poly([[w0-W,0],[w0-W,1],[w0+W,1],[w0+W,0]],{color:C.h,dash:'9 6'});
        return a.svg(); }, h=>{
        const a=AX({h,xr:[-KP(13000),KP(13000)],yr:[-300,5600],xlabel:'\\omega\\;[\\text{rad/s}]',ylabel:'X(j\\omega)',
          ytarget:3,yticksOverride:[2000],ytickfmt:v=>String(v),xticksOverride:XT,xtickfmt:kpiTick});
        a.curve(w=>w<=w0+1e-6?X(w):NaN,{color:C.out,n:1600});
        a.vline(w0,{color:C.muted,opacity:.6});
        a.point(w0,X(w0),{color:C.out,ring:C.plate,r:5.2});
        return a.svg(); }); },
      caption:'Deslize $R\\bigl(j(\\omega-\\theta)\\bigr)$ sobre $R(j\\theta)$. A área verde de sobreposição, dividida por $2\\pi$, é o ponto que traça $X(j\\omega)$.'},
    {t:'legend', items:[['in','$R(j\\theta)$'],['h','$R\\bigl(j(\\omega-\\theta)\\bigr)$',true],['out','$X(j\\omega)$']]}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$x(t)=\\bigl(\\sin(4000\\pi t)/\\pi t\\bigr)^{2}$, o quadrado do sinal cuja transformada $R(j\\omega)$ vale 1 em $|\\omega|\\le4000\\pi$.<div class="nsep"></div>Qual é o pico de $X(j\\omega)$?',
      ask:{key:'m7-ex-73c', choices:['$4000$','$8000\\pi$','$1$'], answer:0}},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Método', html:'Elevar ao quadrado no tempo convolui na frequência: $X(j\\omega)=\\frac{1}{2\\pi}\\,[R*R](\\omega)$, um triângulo cujo pico fica no deslocamento zero.'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', key:true, tex:'\\begin{aligned}A&=[R*R](0)=\\int_{-4000\\pi}^{4000\\pi}(1)(1)\\,\\d\\tau=8000\\pi\\\\X_{\\max}&=X(j0)=\\frac{A}{2\\pi}=\\frac{8000\\pi}{2\\pi}=4000\\end{aligned}', label:'Passo 1 · Área, depois pico',
        note:'$A$ é uma área e $X_{\\max}$ é uma altura; $2\\pi$ separa as duas. Toda fórmula seguinte usa $X_{\\max}$, nunca $A$.'}]}
  ]}
]},

{ id:'m7-ex-73c-b', module:'M7', nav:'Espectro triangular · as cópias', title:'Altura de uma Cópia Espectral', src:'p. 83',
  objective:'Calcular a largura de banda, o período de Nyquist e a altura de uma cópia, e conferi-los com a parte anterior.',
  keywords:'largura de banda 8000 pi taxa de nyquist 16000 pi periodo 125 us altura da replica 3.2e7 X_max / T verificacao metade do periodo',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Exemplo resolvido', src:'p. 83'},
  {t:'title', text:'Altura de uma Cópia Espectral'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const ws=KP(16000), pk=3.2e7;
      const a=AX({xr:[-KP(34000),KP(34000)],yr:[-2.4e6,4.3e7],xlabel:'\\omega\\;[\\text{rad/s}]',ylabel:'X_p(j\\omega)\\;[\\times10^{7}]',
        ytarget:3,yticksOverride:[1e7,2e7,3.2e7],ytickfmt:v=>String(+(v/1e7).toFixed(1)),
        xticksOverride:[-KP(32000),-KP(16000),0,KP(16000),KP(32000)],xtickfmt:kpiTick});
      for(let k=-2;k<=2;k++) a.curve(w=>tri(w-k*ws,KP(8000),pk),{color:k?C.mid:C.in,n:1600});
      return a.svg(); },
      caption:'As cópias na taxa de Nyquist $\\omega_s=16000\\pi$ rad/s. Cada uma tem altura $3.2\\times10^{7}$, e as vizinhas apenas se tocam.'},
    {t:'legend', items:[['in','banda base'],['mid','cópias']]}
  ], right:[
    {t:'eq', key:true, tex:'\\begin{aligned}\\omega_M&=2\\times4000\\pi=8000\\pi\\ \\text{rad/s}\\\\2\\omega_M&=16000\\pi\\ \\text{rad/s},\\quad T=\\frac{2\\pi}{16000\\pi}=125\\ \\mu\\text{s}\\\\X_{\\max}/T&=4000\\times8000=3.2\\times10^{7}\\end{aligned}', label:'Solução',
      note:'O triângulo chega a zero no dobro da meia largura do retângulo.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Verificação', html:'A largura de banda é o dobro da do sinal sinc, então o período deve ser a metade: $125\\ \\mu\\text{s}$ contra $0.25$ ms. Além disso, $\\omega_sT=16000\\pi\\times1.25\\times10^{-4}=2\\pi$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'O mesmo sinal é amostrado com $\\omega_s=32000\\pi$ rad/s.<div class="nsep"></div>Qual é a altura de cada cópia?',
        ask:{key:'m7-ex-73c-b', choices:['$6.4\\times10^{7}$','$3.2\\times10^{7}$','$1.6\\times10^{7}$'], answer:0,
          why:'$T=2\\pi/32000\\pi=1/16000$ s, então $X_{\\max}/T=4000\\times16000=6.4\\times10^{7}$.'}}]}
  ]}
]},

/* ------------------------------------------------------- band-pass sampling */
{ id:'m7-bandpass', module:'M7', nav:'Amostragem passa-faixa', title:'Amostragem Passa-Faixa', src:'—',
  objective:'Amostrar uma banda estreita, distante de zero, bem abaixo do dobro de sua frequência mais alta, porque as cópias cabem nos intervalos vazios.',
  keywords:'amostragem passa-faixa banda estreita 8 pi 10 pi largura B taxa 2B 4 pi replicas cabem intervalos janelas abaixo de 2 omega_H controle deslizante',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Aliasing e o teorema da amostragem', src:'—'},
  {t:'title', text:'Amostragem Passa-Faixa'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'ws', label:'$\\omega_s$', min:3, max:22, step:0.1, v:4, show:v=>{
        const r=s2BpVerdict(v*PI);
        return '$'+s2Pi(v)+'$ · '+(r>0 ? 'cópias separadas' : r<0 ? 'cópias se sobrepõem' : 'cópias se tocam'); }}]},
      svg:v=>{
      const ws=(v?v.ws:4)*PI, span=12*PI, K=s2BpK(ws,span), L=P.labelScale()>1 ? 1 : 0;
      return s2Stack([360,340],[0.64,0.62], h=>{
        const a=AXW(-span,span,4*PI,{h,xlabel:'\\omega\\;[\\text{rad/s}]',yr:[-0.15,L?3:2.45],ylabel:'T\\,X_p(j\\omega)',
          yticksOverride:[1],ytickfmt:v=>String(v)});
        /* the intervals where two copies meet */
        const N=2400, ov=[]; let st=null;
        for(let i=0;i<=N;i++){ const w=-span+2*span*i/N, o=s2BpN(w,ws,K)>=2;
          if(o && st===null) st=w;
          if((!o || i===N) && st!==null){ ov.push([st,w]); st=null; } }
        const inOv = w => ov.some(([p,q])=>w>=p && w<=q);
        ov.forEach(([p,q])=>a.area(w=>s2BpSum(w,ws,K),p,q,{color:s2Wash(C.err,.22),n:60}));
        for(let k=-K;k<=K;k++) for(const s of [1,-1]){
          const col = k ? C.mid : C.in;
          a.curve(w=>inOv(w) ? NaN : s2BpCopy(w,ws,k,s),{color:col,n:2400});
          if(ov.length) a.curve(w=>inOv(w) ? s2BpCopy(w,ws,k,s) : NaN,{color:col,n:2400,width:1.4,dash:'4 4'});
        }
        if(ov.length) a.curve(w=>inOv(w) ? s2BpSum(w,ws,K) : NaN,{color:C.err,n:2400,width:2.6});
        return a.svg(); }, h=>{
        /* the rates: green where the copies fit, red where they overlap */
        const a=AX({h,xr:[2*PI,23*PI],yr:[0,1],xlabel:'\\omega_s\\;[\\text{rad/s}]',grid:false,yticksLeft:false,
          yticksOverride:[],xticksOverride:[4*PI,8*PI,12*PI,16*PI,20*PI],xtickfmt:piTick,pad:{l:52,r:24,t:14,b:34}});
        a.rect(3*PI,0.28,22*PI,0.72,{fill:s2Wash(C.err,.2)});
        S2BPW.forEach(([p,q])=>{ const lo=p*PI, hi=Math.min(q,22)*PI, e=hi-lo<1e-9 ? 0.07*PI : 0;
          a.rect(lo-e,0.28,hi+e,0.72,{fill:s2Wash(C.out,.62)}); });
        a.poly([[ws,0.12],[ws,0.88]],{color:C.coral,width:2.6});
        a.point(ws,0.5,{color:C.coral,r:6.5,ring:C.plate});
        return a.svg(); }); },
      caption:'Uma banda em $8\\pi<|\\omega|<10\\pi$ rad/s, desenhada multiplicada por $T$. Abaixo, todas as taxas do controle deslizante: verde onde as cópias cabem, vermelho onde se sobrepõem. Mova $\\omega_s$.'},
    {t:'legend', items:[['in','a banda'],['mid','cópias'],['err','soma na sobreposição']]}
  ], right:[
    {t:'eq', label:'Onde as cópias caem em $\\omega_s=2B=4\\pi$', tex:'\\begin{aligned}8\\pi<\\omega<10\\pi\\;&\\xrightarrow{\\;-2\\omega_s\\;}\\;0<\\omega<2\\pi\\\\-10\\pi<\\omega<-8\\pi\\;&\\xrightarrow{\\;+3\\omega_s\\;}\\;2\\pi<\\omega<4\\pi\\end{aligned}',
      note:'A banda tem largura $B=2\\pi$ e começa em $4B$. Em $2B$, as cópias de suas duas metades se alternam e preenchem o eixo. Assim, um filtro passa-faixa de ganho $T$ na banda devolve $x(t)$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'warn', head:'Mais rápido nem sempre é mais seguro', html:'As cópias só cabem em $4\\pi$, de $5\\pi$ a $5.33\\pi$, de $6.67\\pi$ a $8\\pi$, de $10\\pi$ a $16\\pi$, e de $2\\omega_H=20\\pi$ para cima. Então $7\\pi$ funciona e $9\\pi$ não. Na borda de uma janela, as cópias se tocam.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'A banda sobe para $12\\pi<|\\omega|<14\\pi$ rad/s, começando em $6B$.<div class="nsep"></div>Qual é a menor taxa em que as cópias cabem?',
        ask:{key:'m7-bandpass', choices:['$4\\pi$ rad/s','$28\\pi$ rad/s','$12\\pi$ rad/s'], answer:0,
          why:'A borda inferior é de novo um múltiplo inteiro de $B=2\\pi$, então em $2B=4\\pi$ as duas metades se alternam; abaixo de $2B$, duas bandas de largura $B$ não cabem num só espaçamento.'}}]}
  ]}
]},

/* ------------------------------------------------ everyday signals, lab, code */
realGallery({ id:'m7-real-nyquist', nav:'Taxas de amostragem ao nosso redor',
  title:'Taxas de Amostragem ao Nosso Redor', eyebrow:'Módulo 7 · Aliasing e o teorema da amostragem', src:'pp. 81–82',
  objective:'Reconhecer o teste de Nyquist nas taxas de amostragem de aparelhos do dia a dia.',
  keywords:'exemplos telefone 8 kHz 3.4 kHz audio de cd 44.1 kHz 20 kHz frequencia cardiaca relogio registrador de temperatura taxa de nyquist banda de guarda',
  figs:[
    [()=>{ const x=t=>0.7*Math.cos(PI*t)+0.3*Math.cos(6.8*PI*t);
      const a=P.Axes(EXO({xr:[0,2.05],yr:[-1.3,2.9],xlabel:'t\\;(\\text{ms})',ylabel:'x(t)',xticksOverride:[0,0.5,1,1.5,2],xtickfmt:v=>String(v),yticksOverride:[-1,0,1],ytickfmt:v=>String(v)}));
      a.curve(x,{color:C.in,dash:'9 6',n:900});
      a.stem(samp(x,1/8,0,2.0001),{color:C.mid,r:3});
      return a.svg(); }, 'Voz ao telefone, abaixo de $3.4$ kHz: $x(t)=0.7\\cos(\\pi t)+0.3\\cos(6.8\\pi t)$, $t$ em ms.',
      [['in','$x(t)$',true],['mid','$x(n/8)$']]],
    [()=>{ const x=t=>Math.cos(40*PI*t);
      const a=nameBelow(o=>P.Axes(EXO(o)),{xr:[0,0.255],yr:[-1.3,2.9],xlabel:'t\\;(\\text{ms})',ylabel:'x(t)',xticksOverride:[0,0.05,0.1,0.15,0.2,0.25],xtickfmt:v=>String(+v.toFixed(2)),yticksOverride:[-1,0,1],ytickfmt:v=>String(v)});
      a.curve(x,{color:C.in,dash:'9 6',n:1200});
      a.stem(samp(x,1/44.1,0,0.2501),{color:C.mid,r:3});
      return a.svg(); }, 'O tom mais alto que um CD preserva, $20$ kHz: $x(t)=\\cos(40\\pi t)$, $t$ em ms.',
      [['in','$x(t)$',true],['mid','$x(n/44.1)$']]],
    [()=>{ const a=P.Axes(EXO({xr:[-0.5,30.5],yr:[-6.5,7],xlabel:'n\\;(\\text{s})',ylabel:'h[n]-72\\;(\\text{bpm})',xstep:5,yticksOverride:[-5,0,5],ytickfmt:v=>String(v)}));
      a.stem(D(n=>5*Math.cos(0.4*PI*n),0,30),{color:C.in,r:2.8});
      return a.svg(); }, 'Frequência cardíaca num relógio, oscilando com a respiração: $h[n]=72+5\\cos(0.4\\pi n)$ bpm.'],
    [()=>{ const th=t=>3*Math.cos(PI*(t-15)/12);
      const a=P.Axes(EXO({xr:[-0.5,24.5],yr:[-4,8.4],xlabel:'t\\;(\\text{h})',ylabel:'\\theta-21\\;(^{\\circ}\\text{C})',xstep:6,yticksOverride:[-3,0,3],ytickfmt:v=>String(v)}));
      a.curve(th,{color:C.in,dash:'9 6',n:600});
      a.stem(D(th,0,24),{color:C.mid,r:2.6});
      return a.svg(); }, 'Temperatura ambiente: $\\theta(t)=21+3\\cos\\bigl(\\pi(t-15)/12\\bigr)$ °C, $t$ em h.',
      [['in','$\\theta(t)-21$',true],['mid','amostras de hora em hora']]]
  ],
  notes:[
    {t:'note', kind:'def', head:'Um teste, quatro taxas', html:'Cada aparelho amostra acima do dobro de sua frequência mais alta: um telefone a $8$ kHz contra $3.4$ kHz, um CD a $44.1$ kHz contra $20$ kHz, um relógio a $1$ Hz contra $0.2$ Hz, um registrador uma vez por hora contra um ciclo por dia.'},
    {t:'note', kind:'warn', head:'Espaço para um filtro real', html:'As margens não são nulas: $8>6.8$ kHz e $44.1>40$ kHz. A banda de guarda dá a um filtro real espaço para fazer o corte.'}
  ]}),

labScene({ id:'m7-lab-j2', lab:'J2', nav:'O teste de Nyquist', title:'Cópias Separadas, se Tocando ou Sobrepostas', src:'pp. 81–82',
  objective:'Deslizar a taxa de amostragem e observar as cópias de um espectro de banda limitada se separarem, se tocarem e se sobreporem.',
  keywords:'laboratorio teste de nyquist taxa de amostragem controle deslizante triangulo espectro de raias sobreposicao largura banda de guarda conclusao separadas se tocando sobrepostas' }),

codeScene({ id:'m7-code-nyquist', nav:'O teste de Nyquist', title:'O Teste de Nyquist em Código', src:'pp. 82–83', eyebrow:'O teste de Nyquist em código',
  objective:'Calcular taxas de amostragem, bandas de guarda, períodos de Nyquist e alturas de cópias em MATLAB e em Python, e prever cada resultado antes de executar o programa.',
  keywords:'codigo matlab python taxa de nyquist periodo de amostragem banda de guarda largura da sobreposicao fronteira seno amostras nulas espectro triangular pico janelas da amostragem passa-faixa' }),

/* </m7-s2> */

/* <m7-s3> ============================================ 7.3 reconstruction */

/* --------------------------------------------------------- reconstruction */
{ id:'m7-recon', module:'M7', nav:'Reconstrução', title:'Filtro de Reconstrução Ideal', src:'p. 83',
  objective:'Especificar o filtro de reconstrução e justificar seu ganho e sua frequência de corte.',
  keywords:'reconstrucao filtro passa-baixas ideal ganho T frequencia de corte omega_c banda base replicas banda de guarda', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Reconstrução', src:'p. 83'},
  {t:'title', text:'Filtro de Reconstrução Ideal'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$X_p(j\\omega)$: cópias de altura $1/T=3$','$H_r(j\\omega)$: ganho $T$ em $|\\omega|<3\\pi$','$X_r(j\\omega)=X(j\\omega)$: altura $1$']},
      svg:v=>{
      /* frame 0: the sampled spectrum; frame 1: the filter window; frame 2:
         the neighbours are gone and the baseband is multiplied by T */
      const f=v?v.frame:0, ws=6*PI, box=cl(f), out=cl(f-1), pk=3-2*out;
      const a=AXW(-9*PI,9*PI,3*PI,{h:330,yr:[-0.3,5.9],ylabel:out>0.5?'X_r(j\\omega)':'X_p(j\\omega)',yticksOverride:[1,3]});
      fade(a,1-out,()=>{
        for(const k of [-1,1]) a.curve(w=>tri(w-k*ws,WM,3),{color:C.mid,n:1400});
        a.curve(w=>tri(w,WM,pk),{color:C.in,n:1400}); });
      fade(a,out,()=>a.curve(w=>tri(w,WM,pk),{color:C.out,width:2.8,n:1400}));
      fade(a,box,()=>a.rect(-3*PI,0,3*PI,3.6,{stroke:C.h,dash:'7 5',width:2}));
      return a.svg(); },
      caption:'$x(t)=\\bigl(\\sin(\\pi t)/(\\pi t)\\bigr)^2$ tem $\\omega_M=2\\pi$ rad/s. Com $T=1/3$ s, $\\omega_s=6\\pi$ rad/s e cada cópia tem altura $3$.'},
    {t:'legend', items:[['in','$X(j\\omega)/T$'],['mid','cópias em $\\pm\\omega_s$'],['h','$H_r(j\\omega)$',true],['out','$X_r(j\\omega)$']]}
  ], right:[
    {t:'eq', tex:'H_r(j\\omega)=\\begin{cases}T,&|\\omega|<\\omega_c\\\\[2pt]0,&|\\omega|>\\omega_c\\end{cases}\\qquad \\omega_M<\\omega_c<\\omega_s-\\omega_M',
      label:'Filtro de reconstrução ideal',
      note:'A frequência de corte {{sym:wc|$\\omega_c$}} fica na banda de guarda.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'X_r(j\\omega)=H_r(j\\omega)\\,X_p(j\\omega)=T\\cdot\\tfrac{1}{T}\\,X(j\\omega)=X(j\\omega)', label:'Por que o ganho é $T$',
        note:'Só a cópia em banda base $X(j\\omega)/T$ fica em $|\\omega|<\\omega_c$, então $x_r(t)=x(t)$, se as cópias não se sobrepõem.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'err', head:'Erro comum', html:'Ganho $1$ devolve $x(t)/T$, não $x(t)$, e o erro muda com $T$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x(t)$ tem $\\omega_M=2\\pi$ rad/s e é amostrado com $\\omega_s=10\\pi$ rad/s.<div class="nsep"></div>Qual frequência de corte recupera $x(t)$?',
        ask:{key:'m7-recon', choices:['$\\omega_c=\\pi$ rad/s','$\\omega_c=5\\pi$ rad/s','$\\omega_c=9\\pi$ rad/s'], answer:1,
          why:'A frequência de corte deve ficar em $2\\pi<\\omega_c<10\\pi-2\\pi=8\\pi$ rad/s.'}}]}
  ]}
]},

{ id:'m7-recon-b', module:'M7', nav:'A cadeia no tempo', title:'Amostragem e Reconstrução no Tempo', src:'p. 85',
  objective:'Acompanhar um sinal pelo amostrador e pelo filtro de reconstrução, e nomear cada etapa.',
  keywords:'cadeia de reconstrucao amostrador trem de impulsos x_p x_r dominio do tempo saida do filtro nomes', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Reconstrução', src:'p. 85'},
  {t:'title', text:'Amostragem e Reconstrução no Tempo'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$x(t)$: o sinal','$x_p(t)$: impulsos de peso $x(nT)$','$x_r(t)$: a saída do filtro']},
      svg:v=>{
      const f=v?v.frame:0, T=0.25, s1=cl(f), s2=cl(f-1);
      const a=AX({h:330,xr:[-2,2],yr:[-0.3,1.6],xlabel:'t\\;[\\text{s}]',ylabel:'x(t),\\;x_p(t),\\;x_r(t)',yticksOverride:[0,0.5,1]});
      a.curve(xB,{color:C.in,width:s1>0.5?1.5:2.4,dash:s1>0.5?'9 6':null,n:1000});
      fade(a,s1*(1-0.55*s2),()=>{ for(let n=-8;n<=8;n++){ const y=xB(n*T);
        if(y>0.02) a.impulse(n*T,y,{color:C.mid,label:false}); } });
      fade(a,s2,()=>a.curve(t=>{ let s=0; for(let n=-60;n<=60;n++) s+=xB(n*T)*s3sinc(PI*(t-n*T)/T); return s; },
        {color:C.out,width:2.6,n:800}));
      return a.svg(); },
      caption:'O mesmo $x(t)$ com $T=0.25$ s. O filtro, com $\\omega_c=\\pi/T=4\\pi$ rad/s, devolve uma curva que fica sobre $x(t)$.'},
    {t:'legend', items:[['in','$x(t)$',true],['mid','$x_p(t)$'],['out','$x_r(t)$']]}
  ], right:[
    {t:'note', kind:'def', head:'A cadeia', html:'<ol class="steps"><li>O amostrador transforma $x(t)$ em {{sym:xp|$x_p(t)$}}.</li><li>O filtro $H_r(j\\omega)$ transforma $x_p(t)$ em {{sym:xr|$x_r(t)$}}.</li></ol>'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'x_p(t)=\\sum_{n=-\\infty}^{\\infty}x(nT)\\,\\delta(t-nT)', label:'A saída do amostrador',
        note:'Um trem de impulsos de período $T$, ponderado pelas amostras.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'err', head:'Dê nomes distintos aos sinais', html:'Um diagrama que chama a saída do amostrador de $x_r(t)$ pulou o filtro.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'Observe o ponto a meio caminho entre duas amostras, em $t=nT+T/2$.<div class="nsep"></div>Quanto vale $x_p(t)$ ali?',
        ask:{key:'m7-recon-b', choices:['$0$','$x(nT)$','$\\tfrac12\\bigl[x(nT)+x((n+1)T)\\bigr]$'], answer:0,
          why:'Um trem de impulsos é nulo entre seus impulsos. Só a saída do filtro tem valor ali.'}}]}
  ]}
]},

/* ------------------------------------------------------------ interpolation */
{ id:'m7-interp', module:'M7', nav:'Interpolação de banda limitada', title:'Interpolação de Banda Limitada', src:'pp. 85–86',
  objective:'Escrever a saída do filtro como uma soma de núcleos deslocados, um para cada amostra.',
  keywords:'interpolacao de banda limitada nucleo soma sinc deslocada convolucao trem de impulsos amostras', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Interpolação', src:'pp. 85–86'},
  {t:'title', text:'Interpolação de Banda Limitada'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['as amostras $x(nT)$, $T=0.25$ s','$n=0$: o núcleo $x(0)\\,h_{LP}(t)$','acrescente $n=\\pm1$','acrescente $n=\\pm2$','acrescente $n=\\pm3$','todos os termos: $x_r(t)$']},
      svg:v=>{
      /* each press brings in the kernels of one more pair of samples; the
         last frame brings in all the rest */
      const f=v?v.frame:0, T=0.25, wc=PI/T;
      const wt=n=>cl(f-Math.min(Math.abs(n),4));
      const a=AX({h:330,xr:[-1.5,1.5],yr:[-0.35,1.55],xlabel:'t\\;[\\text{s}]',ylabel:'x(t),\\;x_r(t)',yticksOverride:[0,0.5,1]});
      a.curve(xB,{color:C.in,width:1.5,dash:'9 6',n:900});
      for(let n=-6;n<=6;n++){ const y=xB(n*T), o=wt(n); if(y<1e-6||o<=0) continue;
        fade(a,o,()=>a.curve(t=>y*s3sinc(wc*(t-n*T)),{color:C.h,width:1.5,n:700})); }
      fade(a,cl(f),()=>a.curve(t=>{ let s=0;
        for(let n=-40;n<=40;n++){ const o=wt(n); if(o>0) s+=o*xB(n*T)*s3sinc(wc*(t-n*T)); }
        return s; },{color:C.out,width:2.8,n:800}));
      a.stem(D(n=>xB(n*T),-6,6).map(p=>[p[0]*T,p[1]]).filter(p=>p[1]>1e-6),{color:C.mid,r:4});
      return a.svg(); },
      caption:'Cada amostra soma seu núcleo $x(nT)\\operatorname{sinc}\\bigl(\\pi(t-nT)/T\\bigr)$, em que $\\operatorname{sinc}\\theta=\\sin\\theta/\\theta$. A soma cresce até cobrir a curva tracejada $x(t)$.'},
    {t:'legend', items:[['in','$x(t)$',true],['mid','$x(nT)$'],['h','$x(nT)\\,h_{LP}(t-nT)$'],['out','$\\text{soma}$']]}
  ], right:[
    {t:'eq', tex:'\\begin{aligned}x_r(t)&=x_p(t)*h_{LP}(t)=\\Bigl[\\sum_{n}x(nT)\\,\\delta(t-nT)\\Bigr]*h_{LP}(t)\\\\&=\\sum_{n}x(nT)\\,\\bigl[\\delta(t-nT)*h_{LP}(t)\\bigr]\\end{aligned}',
      label:'Filtrar é convoluir com $h_{LP}(t)$'},
    {t:'reveal', at:1, items:[
      {t:'eq', result:true, tex:'x_r(t)=\\sum_{n=-\\infty}^{\\infty}x(nT)\\,h_{LP}(t-nT)', label:'Resultado-chave · Interpolação de banda limitada',
        note:'$h_{LP}(t)$ é a resposta ao impulso do filtro, e $\\delta(t-nT)*h_{LP}(t)=h_{LP}(t-nT)$: um núcleo por amostra, multiplicado por ela.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'Uma falha dobra uma amostra: $x(0)$ passa a $2x(0)$.<div class="nsep"></div>Como $x_r(t)$ muda?',
        ask:{key:'m7-interp', choices:['$x(0)\\,h_{LP}(t)$ é somado','Todos os núcleos dobram','Só $x_r(0)$ muda'], answer:0,
          why:'A soma é linear nas amostras. A mudança é $x(0)\\,h_{LP}(t)$, e ela se espalha por todo $t$.'}}]}
  ]}
]},

{ id:'m7-interp-b', module:'M7', nav:'O núcleo de interpolação', title:'O Núcleo de Interpolação', src:'p. 85',
  objective:'Deduzir o núcleo do filtro ideal, relembrar a convenção da sinc e ver por que a frequência de corte pi/T é especial.',
  keywords:'nucleo de interpolacao h_LP transformada inversa sinc nao normalizada omega_c pi sobre T instantes de amostragem zero', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Interpolação', src:'p. 85'},
  {t:'title', text:'O Núcleo de Interpolação'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'c', label:'$\\omega_c$', min:0.5, max:2, step:0.05, v:1, show:v=>'$'+(+v).toFixed(2)+'\\,\\pi/T$'}]},
      svg:v=>{
      /* drawn against t/T, so T = 1; the peak is T wc / pi = c */
      const c=v?v.c:1;
      const a=AX({h:330,xr:[-4.4,4.4],yr:[-0.55,2.3],xlabel:'t/T',ylabel:'h_{LP}(t)',yticksOverride:[0,1,2]});
      a.curve(u=>s3h(u,1,c*PI),{color:C.h,n:1600});
      for(let m=-4;m<=4;m++) a.point(m,s3h(m,1,c*PI),{color:C.coral,r:4.5});
      return a.svg(); },
      caption:'O núcleo $T\\sin(\\omega_c t)/(\\pi t)$ em função de $t/T$, com seus valores marcados nos instantes de amostragem. Mova $\\omega_c$: só em $\\omega_c=\\pi/T$ ele vale $1$ em $t=0$ e $0$ em todos os outros instantes.'}
  ], right:[
    {t:'eq', tex:'\\begin{aligned}h_{LP}(t)&=\\frac{1}{2\\pi}\\int_{-\\omega_c}^{\\omega_c}T\\,e^{j\\omega t}\\,\\d\\omega=\\frac{T}{2\\pi}\\left[\\frac{e^{j\\omega t}}{jt}\\right]_{-\\omega_c}^{\\omega_c}\\\\&=\\frac{T}{\\pi t}\\cdot\\frac{e^{j\\omega_ct}-e^{-j\\omega_ct}}{2j}=\\frac{T\\sin(\\omega_ct)}{\\pi t}\\end{aligned}',
      label:'O núcleo',
      note:'Use $e^{j\\theta}-e^{-j\\theta}=2j\\sin\\theta$. Em $t=0$, a integral dá $h_{LP}(0)=T\\omega_c/\\pi$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'A escolha $\\omega_c=\\pi/T$', html:'$\\pi/T=\\omega_s/2$ é o ponto médio de $\\omega_M<\\omega_c<\\omega_s-\\omega_M$. Então $h_{LP}(t)=\\operatorname{sinc}(\\pi t/T)$, com a sinc não normalizada $\\operatorname{sinc}\\theta=\\sin\\theta/\\theta$: $1$ em $t=0$, $0$ em todos os outros $t=mT$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'A frequência de corte sobe para $\\omega_c=1.5\\pi/T$.<div class="nsep"></div>Quanto vale $h_{LP}(0)$?',
        ask:{key:'m7-interp-b', choices:['$1$','$1.5$','$1.5\\,T$'], answer:1,
          why:'$h_{LP}(0)=T\\omega_c/\\pi=T\\cdot1.5\\pi/(\\pi T)=1.5$.'}}]}
  ]}
]},

{ id:'m7-interp-c', module:'M7', nav:'O núcleo · um pi esquecido', title:'Mantenha o Pi Dentro do Seno', src:'p. 85',
  objective:'Ver por que o núcleo deve ser sinc(pi t/T) e o que um núcleo sem o pi faz com as amostras.',
  keywords:'nucleo de interpolacao sinc nao normalizada pi esquecido erro comum instantes de amostragem zeros vazamento', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Interpolação', src:'p. 85'},
  {t:'title', text:'Mantenha o $\\pi$ Dentro do Seno'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['o núcleo $\\operatorname{sinc}(\\pi t/T)$','sem o $\\pi$: $\\sin(t/T)/(\\pi t/T)$']},
      svg:v=>{
      /* drawn against t/T, so T = 1 */
      const f=cl(v?v.frame:0), bad=u=>Math.abs(u)<1e-9 ? 1/PI : Math.sin(u)/(PI*u);
      const a=AX({h:330,xr:[-4.4,4.4],yr:[-0.42,1.45],xlabel:'t/T',ylabel:'\\text{núcleo}',yticksOverride:[0,0.5,1]});
      a.curve(u=>s3sinc(PI*u),{color:C.h,n:1600});
      for(let m=-4;m<=4;m++) a.point(m,m===0?1:0,{color:C.coral,r:4.5});
      fade(a,f,()=>{ a.curve(bad,{color:C.err,width:2.6,n:1600});
        for(let m=-4;m<=4;m++) a.point(m,bad(m),{color:C.err,r:4.5}); });
      return a.svg(); },
      caption:'O núcleo com $\\omega_c=\\pi/T$, em âmbar, vale $1$ no próprio instante e $0$ em todos os outros. Sem o $\\pi$, em vermelho, ele erra todos os instantes marcados.'},
    {t:'legend', items:[['h','$\\operatorname{sinc}(\\pi t/T)$'],['err','$\\sin(t/T)/(\\pi t/T)$']]}
  ], right:[
    {t:'eq', tex:'\\operatorname{sinc}\\Bigl(\\frac{\\pi t}{T}\\Bigr)=\\frac{\\sin(\\pi t/T)}{\\pi t/T}\\qquad\\text{contra}\\qquad\\frac{\\sin(t/T)}{\\pi t/T}',
      label:'Dois núcleos, uma letra de diferença',
      note:'Aqui $\\operatorname{sinc}\\theta=\\sin\\theta/\\theta$. O primeiro se anula em $t=mT$, $m\\neq0$; o segundo, em $t=m\\pi T$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'err', head:'Erro comum', html:'Com $T=1$, o núcleo em $t=1$ vale $\\sin(\\pi)/\\pi=0$. Sem o $\\pi$, ele vale $\\sin(1)/\\pi=0.267849$, e essa amostra vaza para a vizinha.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'O $\\pi$ foi esquecido e $T=1$.<div class="nsep"></div>Quanto vale o núcleo errado em $t=0$?',
        ask:{key:'m7-interp-c', choices:['$1/\\pi\\approx0.318$','$1$','$0$'], answer:0,
          why:'Perto de $t=0$, $\\sin t\\approx t$, então $\\sin(t)/(\\pi t)\\to1/\\pi$.'}}]}
  ]}
]},

/* ------------------------------------------------------- the zero-order hold */
{ id:'m7-zoh', module:'M7', nav:'O retentor de ordem zero', title:'Retentor de Ordem Zero', src:'pp. 83–84',
  objective:'Descrever o retentor de ordem zero e observar sua escada se aproximar do sinal quando o período diminui.',
  keywords:'retentor de ordem zero escada h_0 conversor pratico reter cada amostra aproximacao periodo', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Reconstrução na prática', src:'pp. 83–84'},
  {t:'title', text:'Retentor de Ordem Zero'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'T', label:'$T$', min:0.05, max:0.5, step:0.05, v:0.5, show:v=>'$'+(+v).toFixed(2)+'$ s'}]},
      svg:v=>{
      const T=v?v.T:0.5;
      const a=AX({h:330,xr:[-2.5,2.5],yr:[-0.25,1.6],xlabel:'t\\;[\\text{s}]',ylabel:'x(t),\\;x_0(t)',yticksOverride:[0,0.5,1]});
      a.curve(xB,{color:C.in,width:1.6,dash:'9 6',n:1000});
      a.poly(s3stair(xB,T,-2.5,2.5),{color:C.out,width:2.6});
      if(T>0.12) for(let n=Math.ceil(-2.5/T-1e-9);n*T<=2.5+1e-9;n++) a.point(n*T,xB(n*T),{color:C.mid,r:3.8});
      return a.svg(); },
      caption:'A curva tracejada $x(t)$ e a saída do retentor $x_0(t)$. Mova $T$: os patamares encurtam e a escada se aproxima de $x(t)$. O conversor de um tocador de música produz uma escada assim.'},
    {t:'legend', items:[['in','$x(t)$',true],['mid','$x(nT)$'],['out','$x_0(t)$']]}
  ], right:[
    {t:'note', kind:'def', head:'Por que reter', html:'$h_{LP}(t)$ começa antes de $t=0$ e nunca termina, então não pode ser construído. Em vez disso, um conversor retém cada amostra.'},
    {t:'eq', tex:'h_0(t)=\\begin{cases}1,&0\\le t<T\\\\[2pt]0,&\\text{caso contrário}\\end{cases}\\qquad x_0(t)=x(nT),\\;\\;nT\\le t<(n+1)T',
      label:'Retentor de ordem zero',
      note:'Cada impulso $x(nT)\\,\\delta(t-nT)$ vira um retângulo de altura $x(nT)$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'err', head:'Um retentor não é uma reconstrução', html:'A escada não é $x(t)$. Seu erro diminui com $T$, mas não é nulo.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$T$ cai à metade, de $0.2$ s para $0.1$ s.<div class="nsep"></div>O que acontece com a maior distância entre $x_0(t)$ e $x(t)$?',
        ask:{key:'m7-zoh', choices:['Cai mais ou menos à metade','Fica igual','Cai mais ou menos a um quarto'], answer:0,
          why:'Ao longo de um patamar, um sinal suave varia cerca de $|x\'(t)|\\,T$, então a maior distância é proporcional a $T$.'}}]}
  ]}
]},

{ id:'m7-zoh-b', module:'M7', nav:'Retentor · resposta em frequência', title:'Resposta em Frequência do Retentor', src:'p. 83',
  objective:'Deduzir a resposta em frequência do retentor de ordem zero e compará-la com o filtro ideal.',
  keywords:'retentor de ordem zero resposta em frequencia H_0 sinc atraso T/2 queda vazamento magnitude', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Reconstrução na prática', src:'p. 83'},
  {t:'title', text:'Resposta em Frequência do Retentor'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$|H_0(j\\omega)|$ com $T=0.5$ s','comparado ao filtro ideal: queda e vazamento']},
      svg:v=>{
      const f=cl(v?v.frame:0), T=0.5, e=PI/T;
      const a=AXW(-10*PI,10*PI,4*PI,{h:330,yr:[-0.05,0.8],ylabel:'|H_0(j\\omega)|',yticksOverride:[0.25,0.5]});
      fade(a,f,()=>{
        a.area(()=>T,-e,e,{color:C.h+'22'});
        a.rect(-e,0,e,T,{stroke:C.h,dash:'7 5',width:2});
        a.area(w=>s3H0(w,T),e,10*PI,{color:C.err+'40'});
        a.area(w=>s3H0(w,T),-10*PI,-e,{color:C.err+'40'}); });
      a.curve(w=>s3H0(w,T),{color:C.h,n:2000});
      return a.svg(); },
      caption:'Com $T=0.5$ s, $\\omega_s=4\\pi$ rad/s. O filtro ideal é plano, com valor $T$, até $\\omega_s/2=2\\pi$ e nulo além disso. O retentor cai dentro dessa banda e vaza fora dela.'},
    {t:'legend', items:[['h','$|H_0(j\\omega)|$'],['h','ideal, ganho $T$',true],['err','vazamento']]}
  ], right:[
    {t:'eq', tex:'\\begin{aligned}H_0(j\\omega)&=\\int_{0}^{T}e^{-j\\omega t}\\,\\d t=\\frac{1-e^{-j\\omega T}}{j\\omega}\\\\&=e^{-j\\omega T/2}\\,\\frac{e^{j\\omega T/2}-e^{-j\\omega T/2}}{j\\omega}=e^{-j\\omega T/2}\\,\\frac{2\\sin(\\omega T/2)}{\\omega}\\end{aligned}',
      label:'Resposta em frequência do retentor',
      note:'Ponha $e^{-j\\omega T/2}$ em evidência e depois use $e^{j\\theta}-e^{-j\\theta}=2j\\sin\\theta$. O fator $e^{-j\\omega T/2}$ é um atraso de $T/2$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'warn', head:'Lendo $|H_0|$', html:'Em $\\omega=0$, {{sym:zoh|$|H_0|$}} vale $T$, o ganho de que o filtro ideal precisa. Dentro da banda, ele cai: em $\\omega_s/2$ vale $2T/\\pi\\approx0.64\\,T$. Fora da banda, é pequeno, mas não nulo, então partes das cópias permanecem.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'O retentor usa $T=0.1$ s.<div class="nsep"></div>Onde fica o primeiro zero de $|H_0(j\\omega)|$ para $\\omega>0$?',
        ask:{key:'m7-zoh-b', choices:['$20\\pi$ rad/s','$10\\pi$ rad/s','$\\pi/10$ rad/s'], answer:0,
          why:'$\\sin(\\omega T/2)=0$ pela primeira vez em $\\omega T/2=\\pi$, então $\\omega=2\\pi/T=\\omega_s=20\\pi$ rad/s.'}}]}
  ]}
]},

{ id:'m7-zoh-hear', module:'M7', nav:'Retentor · ouvindo', title:'Ouvindo o Retentor', src:'pp. 83–84',
  objective:'Ouvir as cópias que um retentor de ordem zero deixa num tom e prever seu nível a partir da resposta do retentor.',
  keywords:'retentor de ordem zero som tom zumbido replicas f_s nivel f0/(fs-f0) conversor de audio ouvir', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Reconstrução na prática', src:'pp. 83–84'},
  {t:'title', text:'Ouvindo o Retentor'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'fs', label:'$f_s$', min:1000, max:8000, step:500, v:2000, show:v=>'$'+v+'$ Hz'}]},
      listen:{items:[
          {label:'Tocar $x(t)$', sound:()=>({f:s3tone, dur:1.5})},
          {label:'Tocar $x_0(t)$', sound:v=>({f:s3zoh(s3tone,1/v.fs), dur:1.5})}]},
      svg:v=>{
      /* time in milliseconds */
      const fs=v?v.fs:2000, T=1000/fs, x=t=>s3tone(t/1000);
      const a=AX({h:330,xr:[0,10],yr:[-1.3,2.15],xlabel:'t\\;[\\text{ms}]',ylabel:'x(t),\\;x_0(t)',yticksOverride:[-1,0,1]});
      a.curve(x,{color:C.in,width:1.6,dash:'9 6',n:1200});
      a.poly(s3stair(x,T,0,10).slice(2),{color:C.out,width:2.4});
      return a.svg(); },
      caption:'Um tom de $300$ Hz, $x(t)=\\cos(2\\pi\\,300\\,t)$, ao longo de $10$ ms, e a saída do retentor com $f_s$ amostras por segundo. Toque os dois, depois mova $f_s$ e toque de novo.'},
    {t:'legend', items:[['in','$x(t)$',true],['out','$x_0(t)$']]}
  ], right:[
    {t:'note', kind:'def', head:'O que se ouve', html:'$x(t)$ é um tom puro. A saída do retentor também carrega cópias dele perto de $f_s\\pm300$ Hz, $2f_s\\pm300$ Hz, e assim por diante. Elas soam como um zumbido sobre o tom.'},
    {t:'eq', tex:'\\frac{|H_0(j2\\pi(f_s-f_0))|}{|H_0(j2\\pi f_0)|}=\\frac{f_0}{f_s-f_0}', label:'Nível da primeira cópia',
      note:'Com $\\omega=2\\pi f$, $|H_0|=|\\sin(\\pi f/f_s)|/(\\pi f)$, e $\\sin(\\pi-\\theta)=\\sin\\theta$. Em $f_s=2000$ Hz, a cópia em $1700$ Hz tem $300/1700\\approx0.18$ do nível do tom.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'warn', head:'Aumente a taxa', html:'Uma $f_s$ maior leva as cópias para cima e as enfraquece. O zumbido sobe de altura e desaparece aos poucos.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'O tom continua em $f_0=300$ Hz e $f_s$ sobe para $8000$ Hz.<div class="nsep"></div>Qual é o nível da primeira cópia, relativo ao tom?',
        ask:{key:'m7-zoh-hear', choices:['Cerca de $0.04$','Cerca de $0.18$','Exatamente $0$'], answer:0,
          why:'$f_0/(f_s-f_0)=300/7700\\approx0.039$.'}}]}
  ]}
]},

{ id:'m7-zoh-c', module:'M7', nav:'Retentor · o compensador', title:'Compensando o Retentor', src:'p. 83',
  objective:'Deduzir o filtro que transformaria o retentor numa reconstrução ideal, e ver por que ele é difícil de construir.',
  keywords:'compensador H_r = H/H_0 retentor de ordem zero reforco pi/2 avanco no tempo equalizador', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Reconstrução na prática', src:'p. 83'},
  {t:'title', text:'Compensando o Retentor'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$|H_0(j\\omega)|$ e o alvo $|H(j\\omega)|$','$|H_r(j\\omega)|=|H(j\\omega)|/|H_0(j\\omega)|$','$|H_0(j\\omega)|\\,|H_r(j\\omega)|=|H(j\\omega)|$']},
      svg:v=>{
      const f=v?v.frame:0, T=0.5, e=PI/T;
      const box=[[-4*PI,0],[-e,0],[-e,T],[e,T],[e,0],[4*PI,0]];
      const a=AXW(-4*PI,4*PI,2*PI,{h:330,yr:[-0.08,2.6],ylabel:'\\text{magnitude}',yticksOverride:[0.5,1,1.5]});
      a.poly(box,{color:C.h,width:1.8,dash:'7 5'});
      a.curve(w=>s3H0(w,T),{color:C.h,n:1600});
      fade(a,cl(f),()=>{ a.curve(w=>Math.abs(w)<e ? T/s3H0(w,T) : NaN,{color:C.mid,n:1600});
        a.hline(PI/2,{color:C.mid,opacity:.55});
        a.note(2.6*PI,PI/2,'\\pi/2',{tex:true,color:C.mid,anchor:'start',dy:-8,fs:15}); });
      fade(a,cl(f-1),()=>a.poly(box,{color:C.out,width:3}));
      return a.svg(); },
      caption:'$T=0.5$ s. O alvo é ganho $T$ até $\\omega_s/2=2\\pi$ rad/s. O compensador ergue o retentor, que cai, até uma banda plana.'},
    {t:'legend', items:[['h','$|H_0(j\\omega)|$'],['h','alvo $|H(j\\omega)|$',true],['mid','$|H_r(j\\omega)|$'],['out','$|H_0|\\,|H_r|$']]}
  ], right:[
    {t:'eq', tex:'H_0(j\\omega)\\,H_r(j\\omega)=H(j\\omega)\\;\\Longrightarrow\\;H_r(j\\omega)=\\frac{H(j\\omega)}{H_0(j\\omega)}=\\frac{e^{j\\omega T/2}\\,H(j\\omega)\\,\\omega}{2\\sin(\\omega T/2)}',
      label:'O compensador',
      note:'O retentor seguido de $H_r$ deve agir como o $H$ ideal. Divida por $H_0=e^{-j\\omega T/2}\\,2\\sin(\\omega T/2)/\\omega$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'ok', head:'Quanto reforço', html:'Com ganho $T$ até $\\pi/T$, $|H_r|=T\\omega/\\bigl(2\\sin(\\omega T/2)\\bigr)$ sobe de $1$ a $\\pi/2\\approx1.57$ na borda.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'warn', head:'Difícil de construir', html:'$e^{j\\omega T/2}$ é um avanço no tempo e $H$ é ideal. Os conversores aproximam $H_r$ ou usam a saída do retentor como ela está.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'A banda fica mais estreita: o alvo $H$ agora termina em $\\omega_c=\\omega_s/4$.<div class="nsep"></div>Qual é o maior reforço de que $|H_r|$ precisa agora?',
        ask:{key:'m7-zoh-c', choices:['Menos que $\\pi/2$','Exatamente $\\pi/2$','Mais que $\\pi/2$'], answer:0,
          why:'$|H_0|$ cai menos numa banda mais estreita. Em $\\omega=\\omega_s/4$, o reforço é $\\pi/(2\\sqrt2)\\approx1.11$.'}}]}
  ]}
]},

/* ------------------------------------------------------ the first-order hold */
{ id:'m7-foh', module:'M7', nav:'O retentor de primeira ordem', title:'Retentor de Primeira Ordem', src:'p. 84',
  objective:'Ligar as amostras por retas e observar o resultado se aproximar do sinal quando o período diminui.',
  keywords:'retentor de primeira ordem interpolacao linear retas amostras periodo aproximacao', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Reconstrução na prática', src:'p. 84'},
  {t:'title', text:'Retentor de Primeira Ordem'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'T', label:'$T$', min:0.05, max:0.5, step:0.05, v:0.5, show:v=>'$'+(+v).toFixed(2)+'$ s'}]},
      svg:v=>{
      const T=v?v.T:0.5;
      const a=AX({h:330,xr:[-2.5,2.5],yr:[-0.25,1.6],xlabel:'t\\;[\\text{s}]',ylabel:'x(t),\\;x_1(t)',yticksOverride:[0,0.5,1]});
      a.curve(xB,{color:C.in,width:1.6,dash:'9 6',n:1000});
      a.poly(s3lines(xB,T,-2.5,2.5),{color:C.out,width:2.6});
      if(T>0.12) for(let n=Math.ceil(-2.5/T-1e-9);n*T<=2.5+1e-9;n++) a.point(n*T,xB(n*T),{color:C.mid,r:3.8});
      return a.svg(); },
      caption:'As amostras de $x(t)$ ligadas por retas. Mova $T$: as retas se aproximam de $x(t)$ mais depressa que a escada. Um gráfico que liga os valores de uma tabela com uma régua faz o mesmo.'},
    {t:'legend', items:[['in','$x(t)$',true],['mid','$x(nT)$'],['out','$x_1(t)$']]}
  ], right:[
    {t:'note', kind:'def', head:'Retas', html:'O retentor de primeira ordem liga amostras consecutivas por uma reta. Ele também é chamado de interpolação linear.'},
    {t:'eq', tex:'x_1(t)=x(nT)+\\frac{t-nT}{T}\\bigl[x((n+1)T)-x(nT)\\bigr],\\quad nT\\le t<(n+1)T',
      label:'Retentor de primeira ordem',
      note:'A saída $x_1(t)$ vale $x(nT)$ em $t=nT$ e $x((n+1)T)$ em $t=(n+1)T$, e é uma reta entre esses instantes.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'warn', head:'Temporização', html:'Entre $nT$ e $(n+1)T$, a reta precisa da próxima amostra $x((n+1)T)$. Um sistema real espera por ela, então sua saída é $x_1(t)$ atrasada de $T$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$T$ cai à metade, de $0.2$ s para $0.1$ s.<div class="nsep"></div>O que acontece com a maior distância entre $x_1(t)$ e $x(t)$?',
        ask:{key:'m7-foh', choices:['Cai mais ou menos a um quarto','Cai mais ou menos à metade','Fica igual'], answer:0,
          why:'Uma reta por duas amostras se afasta de uma curva suave cerca de $|x\'\'(t)|\\,T^2/8$, então a distância é proporcional a $T^2$.'}}]}
  ]}
]},

{ id:'m7-foh-b', module:'M7', nav:'Retentor de primeira ordem · o triângulo', title:'Resposta ao Impulso do Retentor de Primeira Ordem', src:'p. 84',
  objective:'Construir a resposta ao impulso triangular do retentor de primeira ordem como a convolução de dois retângulos.',
  keywords:'retentor de primeira ordem triangulo h_1 convolucao dois retangulos g*g pico T sobreposicao', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Reconstrução na prática', src:'p. 84'},
  {t:'title', text:'Resposta ao Impulso do Retentor de Primeira Ordem'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$g(t)$: $1$ em $|t|\\le T/2$','$(g*g)(t)$: um triângulo de pico $T$','$h_1(t)=(g*g)(t)/T$: pico $1$']},
      svg:v=>{
      const f=v?v.frame:0, T=0.5, g1=cl(f), g2=cl(f-1), pk=g1*T+g2*(1-T);
      const trg=t=>Math.abs(t)<=T ? pk*(1-Math.abs(t)/T) : 0;
      const a=AX({h:330,xr:[-0.9,0.9],yr:[-0.2,1.55],xlabel:'t\\;[\\text{s}]',ylabel:'g(t),\\;h_1(t)',
        yticksOverride:[0,0.5,1],xticksOverride:[-0.5,-0.25,0,0.25,0.5]});
      fade(a,1-0.6*g1,()=>a.poly([[-0.9,0],[-T/2,0],[-T/2,1],[T/2,1],[T/2,0],[0.9,0]],{color:C.mid}));
      fade(a,g1*(1-g2),()=>a.curve(trg,{color:C.mid,width:2.4,dash:'8 5',n:600}));
      fade(a,g2,()=>a.curve(trg,{color:C.h,width:2.8,n:600}));
      return a.svg(); },
      caption:'Com $T=0.5$ s. $g$ convoluída consigo mesma é um triângulo de pico $T$; dividida por $T$, é $h_1$, de pico $1$. O eixo é o tempo.'},
    {t:'legend', items:[['mid','$g(t)$'],['mid','$(g*g)(t)$',true],['h','$h_1(t)$']]}
  ], right:[
    {t:'eq', tex:'h_1(t)=\\frac{1}{T}\\,(g*g)(t),\\qquad g(t)=\\begin{cases}1,&|t|\\le T/2\\\\[2pt]0,&\\text{caso contrário}\\end{cases}',
      label:'Construída a partir do retângulo do retentor',
      note:'$g$ é o retângulo do retentor, centrado em $t=0$.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'(g*g)(t)=\\int_{-\\infty}^{\\infty}g(\\tau)\\,g(t-\\tau)\\,\\d\\tau=\\begin{cases}T-|t|,&|t|\\le T\\\\[2pt]0,&|t|>T\\end{cases}',
        label:'A convolução',
        note:'Para $0\\le t\\le T$, os retângulos se sobrepõem em $[t-T/2,\\,T/2]$, de comprimento $T-t$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'ok', head:'Por que isso liga as amostras', html:'Por simetria, $h_1(t)=1-|t|/T$. Núcleos vizinhos $x(nT)\\,h_1(t-nT)$ somam-se e formam a reta entre suas amostras.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'O retentor usa $T=0.2$ s.<div class="nsep"></div>Quanto vale $h_1(t)$ em $t=0.1$ s?',
        ask:{key:'m7-foh-b', choices:['$0.5$','$0.1$','$1$'], answer:0,
          why:'$h_1(t)=1-|t|/T=1-0.1/0.2=0.5$.'}}]}
  ]}
]},

{ id:'m7-foh-c', module:'M7', nav:'Dois retentores comparados', title:'Dois Retentores Comparados', src:'pp. 84–85',
  objective:'Deduzir a resposta em frequência do retentor de primeira ordem e comparar os dois retentores dentro e fora da banda.',
  keywords:'retentor de primeira ordem resposta em frequencia H_1 sinc ao quadrado retentor de ordem zero comparacao 1/omega 1/omega^2 queda', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Reconstrução na prática', src:'pp. 84–85'},
  {t:'title', text:'Dois Retentores Comparados'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$|H_0(j\\omega)|$, $T=0.5$ s','$H_1(j\\omega)$ ao lado']},
      svg:v=>{
      const f=cl(v?v.frame:0), T=0.5;
      const a=AXW(-10*PI,10*PI,4*PI,{h:330,yr:[-0.04,0.8],ylabel:'|H_0(j\\omega)|,\\;H_1(j\\omega)',yticksOverride:[0.25,0.5]});
      a.vline(-PI/T,{color:C.muted,opacity:.6}); a.vline(PI/T,{color:C.muted,opacity:.6});
      a.curve(w=>s3H0(w,T),{color:C.h,width:1.9,dash:'8 5',n:2000});
      fade(a,f,()=>a.curve(w=>s3H1(w,T),{color:C.h,width:2.8,n:2000}));
      return a.svg(); },
      caption:'Os dois retentores com $T=0.5$ s, então a borda da banda $\\omega_s/2$ fica em $\\pm2\\pi$ rad/s, marcada. Os dois começam em $T$. O retentor de primeira ordem cai mais depressa dos dois lados da borda.'},
    {t:'legend', items:[['h','$|H_0(j\\omega)|$',true],['h','$H_1(j\\omega)$']]}
  ], right:[
    {t:'eq', tex:'G(j\\omega)=\\frac{2\\sin(\\omega T/2)}{\\omega}\\;\\Longrightarrow\\;H_1(j\\omega)=\\frac{1}{T}\\,G^{2}(j\\omega)=\\frac{1}{T}\\left[\\frac{\\sin(\\omega T/2)}{\\omega/2}\\right]^{2}',
      label:'Resposta em frequência do retentor de primeira ordem',
      note:'$G=\\int_{-T/2}^{T/2}e^{-j\\omega t}\\,\\d t$ é centrada em $t=0$, então não tem fator de atraso. Convolução no tempo é produto na frequência, então {{sym:foh|$H_1$}} é real, $H_1\\ge0$ e $H_1(0)=T$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'warn', head:'Dois retentores', html:'<div class="cmp"><div><span class="cmp-h">Ordem zero</span>Cai como $1/\\omega$ e deixa saltos. $|H_0|=0.64\\,T$ em $\\omega_s/2$.</div><div><span class="cmp-h">Primeira ordem</span>Cai como $1/\\omega^{2}$, sem saltos. $H_1=0.41\\,T$ em $\\omega_s/2$: uma queda maior.</div></div>'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'Os dois retentores usam $T=0.5$ s.<div class="nsep"></div>Em $\\omega=6\\pi$ rad/s, qual resposta é maior?',
        ask:{key:'m7-foh-c', choices:['$|H_0(j6\\pi)|$','$H_1(j6\\pi)$','São iguais'], answer:0,
          why:'$|H_0(j6\\pi)|=1/(3\\pi)\\approx0.106$ e $H_1(j6\\pi)=2/(9\\pi^2)\\approx0.023$.'}}]}
  ]}
]},

/* ------------------------------------------------------ perfect reconstruction */
{ id:'m7-perfect', module:'M7', nav:'Condições para a reconstrução exata', title:'Condições para a Reconstrução Exata', src:'p. 85',
  objective:'Relembrar a hipótese de banda limitada e mostrar o que acontece quando ela falha.',
  keywords:'hipotese de banda limitada reconstrucao perfeita pulso retangular sem banda limitada anti-aliasing', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 7 · A hipótese', src:'p. 85'},
  {t:'title', text:'Condições para a Reconstrução Exata'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$x(t)$: $1$ em $|t|\\le0.5$ s','$|X(j\\omega)|=|2\\sin(\\omega/2)/\\omega|$','$|X_p(j\\omega)|$ com $T=0.25$ s']},
      svg:v=>{
      const f=v?v.frame:0;
      if(f<0.5){
        const a=AX({h:330,xr:[-1.6,1.6],yr:[-0.2,1.45],xlabel:'t\\;[\\text{s}]',ylabel:'x(t)',yticksOverride:[0,1]});
        fade(a,1-2*cl(f),()=>a.curve(t=>Math.abs(t)<=0.5?1:0,{color:C.in,n:2400}));
        return a.svg(); }
      const g=w=>Math.abs(w)<1e-9 ? 1 : 2*Math.sin(w*0.5)/w;
      if(f<1.5){
        const a=AXW(-16*PI,16*PI,8*PI,{h:330,yr:[-0.05,1.35],ylabel:'|X(j\\omega)|',yticksOverride:[0.5,1]});
        fade(a,Math.min(2*f-1,3-2*f),()=>a.curve(w=>Math.abs(g(w)),{color:C.in,n:3000}));
        return a.svg(); }
      const a=AXW(-16*PI,16*PI,8*PI,{h:330,yr:[-0.2,5.4],ylabel:'|X_p(j\\omega)|',yticksOverride:[2,4]});
      fade(a,2*f-3,()=>a.curve(w=>{ let s=0; for(let k=-6;k<=6;k++) s+=4*g(w-k*8*PI); return Math.abs(s); },{color:C.err,width:2.4,n:3000}));
      return a.svg(); },
      caption:'Um pulso retangular é nulo fora de um intervalo finito de tempo. Sua transformada nunca fica nula de vez. Amostrado com $T=0.25$ s, as caudas de todas as cópias se somam em toda parte.'}
  ], right:[
    {t:'note', kind:'def', head:'Três condições', html:'<b>Banda limitada:</b> $X(j\\omega)=0$ para $|\\omega|>\\omega_M$.<br><b>Taxa:</b> $\\omega_s>2\\omega_M$.<br><b>Filtro:</b> ganho $T$, frequência de corte $\\omega_M<\\omega_c<\\omega_s-\\omega_M$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'err', head:'Um pulso de duração finita nunca tem banda limitada', html:'Um pulso retangular de largura $2T_1$ tem $X(j\\omega)=2\\sin(\\omega T_1)/\\omega$. A transformada cruza o zero, mas nunca é nula num intervalo inteiro, então nenhuma taxa mantém as cópias separadas.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'ok', head:'O que se faz em vez disso', html:'Primeiro, um filtro remove o que fica acima do $\\omega_M$ escolhido. O sinal filtrado é então recuperado exatamente; o original, não.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'Dois sinais: $\\cos(10\\pi t)$ e um pulso retangular de largura $0.2$ s.<div class="nsep"></div>Qual deles uma taxa alta o bastante recupera exatamente?',
        ask:{key:'m7-perfect', choices:['O cosseno','O pulso','Os dois'], answer:0,
          why:'O cosseno tem $\\omega_M=10\\pi$ rad/s, então qualquer $\\omega_s>20\\pi$ rad/s serve. O pulso não tem $\\omega_M$.'}}]}
  ]}
]},

/* ----------------------------------------------------------- around us */
realGallery({ id:'m7-real-recon', nav:'Reconstrução ao nosso redor',
  title:'Reconstrução ao Nosso Redor', eyebrow:'Módulo 7 · Reconstrução', src:'pp. 83–86',
  objective:'Reconhecer um retentor, retas e um filtro de suavização em aparelhos do dia a dia.',
  keywords:'exemplos conversor escada tocador de musica dimmer de led grafico de temperatura retas telefone filtro de suavizacao',
  figs:[
    [()=>{ const T=1/16, x=t=>Math.sin(2*PI*t);
      const a=nameBelow(o=>P.Axes(EXO(o)),{xr:[0,2],yr:[-1.35,2.2],xlabel:'t\\;(\\text{ms})',ylabel:'v\\;(\\text{V})',xstep:0.5,yticksOverride:[-1,0,1]});
      a.curve(x,{color:C.in,dash:'9 6',width:1.6,n:600});
      a.poly(s3stair(x,T,0,2).slice(2),{color:C.out,width:2.2});
      return a.svg(); }, 'Um tocador de música retém cada amostra de um tom de $1$ kHz por $T=62.5\\ \\mu\\text{s}$: $v(t)=\\sin(2\\pi\\,1000\\,nT)$.',
      [['in','$x(t)$',true],['out','$v(t)$']]],
    [()=>{ const b=n=>100*(1-Math.pow(0.7,n));
      const a=P.Axes(EXO({xr:[-0.05,1.5],yr:[0,185],xlabel:'t\\;(\\text{s})',ylabel:'\\text{brilho}\\;(\\%)',xstep:0.5,yticksOverride:[0,50,100]}));
      const st=[]; for(let n=0;n<15;n++) st.push([n*0.1,b(n)],[(n+1)*0.1,b(n)]);
      a.poly(st,{color:C.out,width:2.2});
      a.stem(D(b,0,14).map(p=>[p[0]*0.1,p[1]]),{color:C.mid,r:3});
      return a.svg(); }, 'Um dimmer envia $b[n]=100\\,(1-0.7^{n})\\,\\%$ a cada $0.1$ s, e o LED retém esse valor: $L(t)=b[n]$.',
      [['mid','$b[n]$'],['out','$L(t)$']]],
    [()=>{ const th=t=>18+6*Math.sin(2*PI*(t-9)/24);
      const a=P.Axes(EXO({xr:[-0.5,24.5],yr:[0,38],xlabel:'t\\;(\\text{h})',ylabel:'\\theta\\;(^{\\circ}\\text{C})',xstep:6,yticksOverride:[0,10,20,30]}));
      const pts=[]; for(let n=0;n<=8;n++) pts.push([3*n,th(3*n)]);
      a.poly(pts,{color:C.out,width:2.2});
      a.stem(pts,{color:C.mid,r:3.2});
      return a.svg(); }, 'Leituras a cada $3$ h, $\\theta[n]=18+6\\sin\\bigl(2\\pi(3n-9)/24\\bigr)\\ ^{\\circ}\\text{C}$, ligadas por retas.',
      [['mid','$\\theta[n]$'],['out','ligadas por retas']]],
    [()=>{ const T=1/8, x=t=>Math.sin(2*PI*t);
      const a=nameBelow(o=>P.Axes(EXO(o)),{xr:[0,2],yr:[-1.35,2.2],xlabel:'t\\;(\\text{ms})',ylabel:'y(t)\\;(\\text{V})',xstep:0.5,yticksOverride:[-1,0,1]});
      a.curve(x,{color:C.out,width:2.4,n:600});
      a.stem(D(n=>x(n*T),0,16).map(p=>[p[0]*T,p[1]]),{color:C.mid,r:3});
      return a.svg(); }, 'Um telefone filtra amostras espaçadas de $T=125\\ \\mu\\text{s}$: $y(t)=\\sum_n x(nT)\\operatorname{sinc}\\bigl(\\pi(t-nT)/T\\bigr)=\\sin(2\\pi\\,1000\\,t)$.',
      [['mid','$x(nT)$'],['out','$y(t)$']]]
  ],
  notes:[
    {t:'note', kind:'def', head:'Quatro caminhos de volta', html:'Um conversor retém, um gráfico liga por retas, um telefone filtra com o núcleo $\\operatorname{sinc}\\theta=\\sin\\theta/\\theta$. Cada um transforma amostras de volta num sinal contínuo.'},
    {t:'note', kind:'warn', head:'Por que isso importa', html:'Só o filtro de suavização pode devolver o sinal exatamente. Um retentor deixa degraus, e as retas deixam vértices.'}
  ]}),

labScene({ id:'m7-lab-j', lab:'J', nav:'Reconstrução', title:'Reconstruindo um Sinal a partir de Suas Amostras', src:'pp. 83–86',
  objective:'Reconstruir um sinal amostrado com o filtro ideal, um retentor de ordem zero ou um retentor de primeira ordem, a uma taxa acima, igual ou abaixo da taxa de Nyquist, e ler o erro.',
  keywords:'laboratorio reconstrucao filtro ideal retentor de ordem zero retentor de primeira ordem sobreamostragem critica subamostragem erro rms' }),

codeScene({ id:'m7-code-recon', nav:'Reconstrução', title:'Reconstrução em Código', src:'pp. 83–86', eyebrow:'Reconstrução em código',
  objective:'Reconstruir um sinal amostrado por interpolação e pelos dois retentores em MATLAB e em Python, e prever cada resultado antes de executar o programa.',
  keywords:'codigo matlab python interpolacao sinc retentor de ordem zero retentor de primeira ordem resposta em frequencia executar' }),

/* </m7-s3> */

/* <m7-s4> ============================================ 7.4 aliasing in practice */

/* --------------------------------------------------------- aliasing of a cosine */
{ id:'m7-alias-cos', module:'M7', nav:'Aliasing de um cosseno amostrado', title:'Aliasing de um Cosseno Amostrado', src:'p. 86',
  objective:'Acompanhar um único cosseno em três taxas e identificar a raia que sobrevive.',
  keywords:'cosseno tres taxas raia que sobrevive omega_s menos omega_0 frequencia mais baixa hipotese da frequencia de corte replicas filtro quadros',
  slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 7 · A frequência de aliasing', src:'p. 86'},
  {t:'title', text:'Aliasing de um Cosseno Amostrado'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$\\omega_s=6\\omega_0$: a raia em $\\omega_0$ é mantida','$\\omega_s=3\\omega_0$: a raia em $\\omega_0$ é mantida','$\\omega_s=1.5\\omega_0$: uma raia em $0.5\\omega_0$ é mantida']},
      svg:v=>{
      /* the rate falls from 6 w0 to 3 w0 to 1.5 w0 as the frame runs; the
         copies slide in and the filter narrows with it */
      const f=Math.max(0,Math.min(2,v?v.frame:0)), w0=2*PI, span=7.5*w0;
      const r = f<=1 ? 6-3*f : 3-1.5*(f-1);
      const a=AXW(-span,span,4*PI,{yr:[-0.3,2.5],xlabel:'\\omega\\;[\\text{rad/s}]',ylabel:'X_p(j\\omega)',yticksOverride:[]});
      s4lines(a, r*w0, [w0], span);
      return a.svg(); },
      caption:'Aqui $\\omega_0=2\\pi$ rad/s. Clique em Próximo para baixar a taxa: as cópias se aproximam e o filtro se estreita. As raias cinza são rejeitadas.'},
    {t:'legend', items:[['in','mantida, de $X(j\\omega)$'],['err','mantida, de uma cópia'],['h','filtro, $|\\omega|<\\omega_s/2$',true]]}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$x(t)=\\cos(\\omega_0t)$, então $X(j\\omega)=\\pi\\delta(\\omega-\\omega_0)+\\pi\\delta(\\omega+\\omega_0)$. A frequência de corte do filtro é $\\omega_c=\\omega_s/2$.<div class="nsep"></div>Em $\\omega_s=1.5\\omega_0$, qual frequência sai?',
      ask:{key:'m7-alias-cos', choices:['$\\omega_0$','$0.5\\omega_0$','$1.5\\omega_0$'], answer:1}},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Método', html:'<ol class="steps"><li>A amostragem põe uma raia em cada $k\\omega_s\\pm\\omega_0$.</li><li>O filtro mantém as raias com $|\\omega|<\\omega_c$.</li><li>As raias mantidas são a saída.</li></ol>'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', label:'Solução · três taxas', tex:'\\begin{aligned}\\omega_s=6\\omega_0:&\\;\\;\\omega_c=3\\omega_0,\\;\\;\\text{mantidas }\\pm\\omega_0&&\\Rightarrow\\;x_r(t)=\\cos(\\omega_0t)\\\\\\omega_s=3\\omega_0:&\\;\\;\\omega_c=1.5\\omega_0,\\;\\;\\text{mantidas }\\pm\\omega_0&&\\Rightarrow\\;x_r(t)=\\cos(\\omega_0t)\\\\\\omega_s=1.5\\omega_0:&\\;\\;\\omega_c=0.75\\omega_0,\\;\\;\\text{mantidas }\\pm0.5\\omega_0&&\\Rightarrow\\;x_r(t)=\\cos(0.5\\omega_0t)\\end{aligned}'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'warn', head:'A frequência original foi removida', html:'Em $\\omega_s=1.5\\omega_0$, a raia em $\\omega_0$ fica fora do filtro. A raia em $\\omega_s-\\omega_0=0.5\\omega_0$ vem da cópia $k=1$ e fica dentro.'}]}
  ]}
]},

/* ------------------------------------------------ the alias frequency, heard */
{ id:'m7-alias-cos-b', module:'M7', nav:'A frequência de aliasing', title:'A Frequência de Aliasing', src:'p. 86',
  objective:'Levar um tom para além da metade da taxa de amostragem, ver a curva que passa pelas amostras cair para a frequência de aliasing e ouvir os dois.',
  keywords:'frequencia de aliasing tom khz controle deslizante som ouvir f_s menos f_0 caso subamostrado identidade de uma frequencia mais baixa',
  slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 7 · A frequência de aliasing', src:'p. 86'},
  {t:'title', text:'A Frequência de Aliasing'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'f', label:'$f_0$', min:0.5, max:5.5, step:0.1, v:4, show:v=>'$'+s4n(v,1)+'$ kHz'}]},
      listen:{items:[
        {label:'Tocar $x(t)$', sound:v=>({f:t=>Math.cos(2*PI*1000*v.f*t), dur:1.2})},
        {label:'Tocar $x_r(t)$', sound:v=>({f:t=>Math.cos(2*PI*1000*s4fold(v.f,6)*t), dur:1.2})}]},
      svg:v=>{
      /* t in ms and f in kHz, so 2 pi f t needs no factor; f_s = 6 kHz */
      const f0=v?v.f:4, fs=6, fa=s4fold(f0,fs);
      const a=AX({xr:[-0.05,2.05],yr:[-1.4,2.7],xlabel:'t\\;[\\text{ms}]',ylabel:'x(t),\\;x_r(t)',
        yticksOverride:[-1,0,1],xticksOverride:[0,0.5,1,1.5,2]});
      a.curve(t=>Math.cos(2*PI*f0*t),{color:C.in,width:1.5,dash:'5 5',n:3000});
      a.curve(t=>Math.cos(2*PI*fa*t),{color:C.err,width:2.4,n:1500});
      samp(t=>Math.cos(2*PI*f0*t),1/fs,-0.05,2.05).forEach(p=>a.point(p[0],p[1],{color:C.mid,r:5}));
      a.note(0,2.0,'x_r\\ \\text{em}\\ '+s4n(fa,1)+'\\;\\text{kHz}',{tex:true,anchor:'start',dx:14,color:C.err,fs:15});
      return a.svg(); },
      caption:'Amostras com $f_s=6$ kHz. Mova $f_0$ para além de $3$ kHz: a curva vermelha que passa pelas mesmas amostras cai para $f_s-f_0$. Um apito de $4$ kHz gravado assim é reproduzido em $2$ kHz.'},
    {t:'legend', items:[['in','$x(t)$',true],['err','$x_r(t)$'],['mid','$x(nT)$']]}
  ], right:[
    {t:'eq', key:true, label:'O caso subamostrado', tex:'\\begin{aligned}X_r(j\\omega)&=\\pi\\delta\\bigl(\\omega-(\\omega_s-\\omega_0)\\bigr)+\\pi\\delta\\bigl(\\omega+(\\omega_s-\\omega_0)\\bigr)\\\\\\Longrightarrow\\;x_r(t)&=\\cos\\bigl((\\omega_s-\\omega_0)t\\bigr)\\end{aligned}',
      note:'Isso vale para $\\omega_s/2<\\omega_0<\\omega_s$. Cada impulso é escrito como função de $\\omega$; $\\pi\\delta(\\omega_s-\\omega_0)$ seria uma constante e não localizaria nada.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'warn', head:'Nada nas amostras o denuncia', html:'A saída é um cosseno limpo na frequência errada. As amostras de $\\cos(\\omega_0t)$ e de $\\cos\\bigl((\\omega_s-\\omega_0)t\\bigr)$ são os mesmos números.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'ok', head:'A frequência de aliasing', html:'Em hertz, o tom volta em $|f_0-kf_s|$, com o inteiro $k$ que o leva para $0\\le f\\le f_s/2$. É a única raia que o filtro mantém.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$f_s=6$ kHz. Um tom em $f_0=5$ kHz é amostrado e filtrado.<div class="nsep"></div>Qual tom sai?',
        ask:{key:'m7-alias-cos-b', choices:['$1$ kHz','$5$ kHz','$11$ kHz'], answer:0,
          why:'$|5-6|=1$ kHz é a única raia dentro de $|f|<3$ kHz.'}}]}
  ]}
]},

/* ------------------------------------------------ a rising tone, heard folding */
{ id:'m7-chirp', module:'M7', nav:'Ouvindo o aliasing com um chirp', title:'Ouvindo o Aliasing com um Chirp', src:'—',
  objective:'Ouvir um tom que sobe continuamente, amostrado a uma taxa fixa, e ver a altura ouvida se dobrar na metade da taxa de amostragem.',
  keywords:'chirp varredura tom crescente frequencia num instante 2000 t Hz 6 kHz amostrado 4 kHz dobramento zigue-zague altura ouvida cai som ouvir controle deslizante',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 7 · A frequência de aliasing', src:'—'},
  {t:'title', text:'Ouvindo o Aliasing com um Chirp'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'t', label:'$t$', min:0, max:3, step:0.05, v:1.5,
        show:v=>'$'+s4n(v,2)+'$ s · tom $'+s4n(2*v,1)+'$ kHz, ouvido $'+s4n(s4fold(2*v,4),1)+'$ kHz'}]},
      listen:{items:[
        {label:'Tocar $x(t)$', sound:()=>({f:s4chirp, dur:S4CD})},
        {label:'Tocar $x_r(t)$', sound:()=>({f:s4Recon(s4chirp,S4CFS,S4CD), dur:S4CD})}]},
      svg:v=>{
      /* t in s and f in kHz: the tone is at 2t kHz, heard at its fold */
      const t0=v?v.t:1.5, fa=t=>s4fold(2*t,4);
      const a=AX({xr:[0,3.1],yr:[0,8.2],xlabel:'t\\;[\\text{s}]',ylabel:'f\\;[\\text{kHz}]',yticksLeft:false,
        xticksOverride:[0,1,2,3],xtickfmt:v=>String(v),yticksOverride:[2,4,6],ytickfmt:v=>String(v)});
      a.rect(0,0,3.1,2,{fill:s2Wash(C.out,.13)});
      a.hline(2,{color:C.coral,width:1.6,dash:'6 4',opacity:1});
      a.hline(4,{color:C.muted,width:1.2,dash:'6 4',opacity:.9});
      a.note(2,2.45,'f_s/2',{anchor:'middle',color:C.coral,fs:15,tex:true});
      a.note(0.08,4.45,'f_s',{anchor:'start',color:C.muted,fs:15,tex:true});
      a.curve(t=>t<=3+1e-9 ? 2*t : NaN,{color:C.in,width:1.8,dash:'9 6',n:620});
      a.curve(t=>t<=3+1e-9 ? fa(t) : NaN,{color:C.err,width:2.6,n:1240});
      a.point(t0,2*t0,{color:C.in,r:6,ring:C.plate});
      a.point(t0,fa(t0),{color:C.err,r:6,ring:C.plate});
      return a.svg(); },
      caption:'O tom sobe $2$ kHz a cada segundo e é amostrado com $f_s=4$ kHz. A linha vermelha é a altura que sai: ela se dobra em $f_s/2$ e volta a descer. A faixa verde é o que o filtro mantém.'},
    {t:'legend', at:'tl', items:[['in','o tom, $f(t)$',true],['err','ouvido, de $x_r(t)$']]}
  ], right:[
    {t:'eq', label:'Um tom que sobe', tex:'\\begin{aligned}x(t)&=\\cos\\bigl(2\\pi\\cdot1000\\,t^{2}\\bigr)\\\\f(t)&=\\frac{1}{2\\pi}\\,\\frac{d}{dt}\\bigl(2\\pi\\cdot1000\\,t^{2}\\bigr)=2000\\,t\\ \\text{Hz}\\end{aligned}',
      note:'A frequência num instante é a taxa de variação da fase, dividida por $2\\pi$. Em $3$ s, ela sobe de $0$ a $6$ kHz.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'warn', head:'O que sai', html:'Cada instante segue a regra do dobramento $|f-kf_s|$. A altura ouvida sobe até $2\\ \\text{kHz}$ em $t=1\\ \\text{s},$ cai a $0$ em $t=2\\ \\text{s},$ onde $f=f_s$, e então sobe de novo.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'O mesmo chirp é amostrado agora com $f_s=3$ kHz.<div class="nsep"></div>Que altura se ouve em $t=2$ s?',
        ask:{key:'m7-chirp', choices:['$1$ kHz','$4$ kHz','$2$ kHz'], answer:0,
          why:'Em $t=2$ s, o tom está em $4$ kHz, e $|4-3|=1$ kHz fica dentro de $0$ a $1.5$ kHz.'}}]}
  ]}
]},

/* ------------------------------------------------------ the p.87 style example */
{ id:'m7-ex-alias', module:'M7', nav:'Exemplo resolvido · três períodos', title:'Aliasing em Três Períodos de Amostragem', src:'p. 87',
  objective:'Testar três períodos de amostragem contra a taxa de Nyquist do sinal que de fato está sendo amostrado.',
  keywords:'exemplo resolvido cos(2 pi t) tres periodos conclusao comparacao largura de banda taxa de nyquist 4 pi aliasing cos(pi t)',
  slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Exemplo resolvido', src:'p. 87'},
  {t:'title', text:'Aliasing em Três Períodos de Amostragem'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$T_1=1/4$ s: $\\omega_s=8\\pi$ rad/s','$T_2=1/3$ s: $\\omega_s=6\\pi$ rad/s','$T_3=2/3$ s: $\\omega_s=3\\pi$ rad/s']},
      svg:v=>{
      /* the period grows from T1 to T2 to T3 as the frame runs; the red curve
         is the lowest-frequency cosine through the samples */
      const f=Math.max(0,Math.min(2,v?v.frame:0)), Ts=[1/4,1/3,2/3];
      const T = f<=1 ? Ts[0]+(Ts[1]-Ts[0])*f : Ts[1]+(Ts[2]-Ts[1])*(f-1), fr=s4fold(1,1/T);
      const a=AX({xr:[-0.05,3.05],yr:[-1.4,2.7],xlabel:'t\\;[\\text{s}]',ylabel:'x(t),\\;x_r(t)',
        yticksOverride:[-1,0,1],xticksOverride:[0,1,2,3]});
      a.curve(t=>Math.cos(2*PI*t),{color:C.in,width:1.5,dash:'5 5',n:2400});
      a.curve(t=>Math.cos(2*PI*fr*t),{color:C.err,width:2.4,n:2400});
      samp(t=>Math.cos(2*PI*t),T,-0.05,3.05).forEach(p=>a.point(p[0],p[1],{color:C.mid,r:5}));
      return a.svg(); },
      caption:'Os pontos são as amostras, e a curva vermelha é o que o filtro devolve. Clique em Próximo para aumentar $T$.'},
    {t:'legend', items:[['in','$x(t)=\\cos(2\\pi t)$',true],['err','$x_r(t)$'],['mid','$x(nT)$']]}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$x(t)=\\cos(2\\pi t)$, $\\omega_M=2\\pi$ rad/s, amostrado com $T_1=\\tfrac14$, $T_2=\\tfrac13$, $T_3=\\tfrac23$ s; $\\omega_c=\\omega_s/2$.<div class="nsep"></div>Quais períodos recuperam $x(t)$?',
      ask:{key:'m7-ex-alias', choices:['os três','$T_1$ e $T_2$','só $T_1$'], answer:1}},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Método', html:'<ol class="steps"><li>Calcule $\\omega_s=2\\pi/T$.</li><li>Compare-a com a taxa de Nyquist $2\\omega_M=4\\pi$ rad/s.</li><li>Se o teste falhar, encontre a raia dentro de $|\\omega|<\\omega_s/2$.</li></ol>'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', label:'Solução', tex:'\\begin{aligned}T_1=\\tfrac14:&\\;\\;\\omega_s=8\\pi>4\\pi\\;\\checkmark,&&\\omega_c=4\\pi,&&x_r(t)=\\cos(2\\pi t)\\\\T_2=\\tfrac13:&\\;\\;\\omega_s=6\\pi>4\\pi\\;\\checkmark,&&\\omega_c=3\\pi,&&x_r(t)=\\cos(2\\pi t)\\\\T_3=\\tfrac23:&\\;\\;\\omega_s=3\\pi<4\\pi\\;\\times,&&\\omega_c=1.5\\pi,&&x_r(t)=\\cos(\\pi t)\\end{aligned}'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'err', head:'Erro comum', html:'Usar a taxa de Nyquist de outro sinal. Contra $6\\pi$, a segunda linha vira a fronteira $6\\pi\\ge6\\pi$, que o teorema exclui.'}]}
  ]}
]},

{ id:'m7-ex-alias-b', module:'M7', nav:'Três períodos · a frequência de aliasing', title:'A Frequência de Aliasing em $T_3=2/3$ s', src:'p. 87',
  objective:'Localizar a raia que sobrevive no período subamostrado e conferi-la com as amostras.',
  keywords:'raia de aliasing omega_s menos omega_0 pi dentro frequencia de corte 1.5 pi verificacao amostras cos(4 pi n/3) cos(2 pi n/3) mesmos numeros',
  slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Exemplo resolvido', src:'p. 87'},
  {t:'title', text:'A Frequência de Aliasing em $T_3=2/3$ s'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const span=5.5*PI;
      const a=AXW(-span,span,PI,{yr:[-0.3,2.4],xlabel:'\\omega\\;[\\text{rad/s}]',ylabel:'X_p(j\\omega)',yticksOverride:[]});
      s4lines(a, 3*PI, [2*PI], span);
      return a.svg(); },
      caption:'As raias após a amostragem em $T_3$, com $\\omega_s=3\\pi$ rad/s. Só o par em $\\pm\\pi$ fica dentro do filtro, e ele vem das cópias. As raias cinza são rejeitadas.'},
    {t:'legend', items:[['err','mantida, de uma cópia'],['h','filtro, $|\\omega|<1.5\\pi$',true]]}
  ], right:[
    {t:'eq', label:'A frequência de aliasing', tex:'\\omega_s-\\omega_0=3\\pi-2\\pi=\\pi<\\omega_c=1.5\\pi',
      note:'A raia da banda base em $2\\pi$ é removida; a raia da cópia é mantida.'},
    {t:'reveal', at:1, items:[
      {t:'eq', label:'Verificação · as amostras coincidem', tex:'\\begin{aligned}\\cos(2\\pi nT_3)&=\\cos\\bigl(\\tfrac{4\\pi n}{3}\\bigr)=\\cos\\bigl(2\\pi n-\\tfrac{2\\pi n}{3}\\bigr)\\\\&=\\cos\\bigl(\\tfrac{2\\pi n}{3}\\bigr)=\\cos(\\pi nT_3)\\end{aligned}',
        note:'$2\\pi n$ é um número inteiro de voltas; o cosseno é par.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'ok', head:'O que as amostras não revelam', html:'As amostras de $\\cos(2\\pi t)$ e $\\cos(\\pi t)$ são os mesmos números. O filtro devolve o de menor frequência.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$\\cos(2\\pi t)$ é amostrado com $T=0.8$ s, então $\\omega_s=2.5\\pi$ rad/s.<div class="nsep"></div>O que o filtro devolve?',
        ask:{key:'m7-ex-alias-b', choices:['$\\cos(0.5\\pi t)$','$\\cos(2\\pi t)$','$\\cos(4.5\\pi t)$'], answer:0,
          why:'$2\\pi$ fica fora de $\\omega_c=1.25\\pi$; a raia da cópia em $2.5\\pi-2\\pi=0.5\\pi$ fica dentro.'}}]}
  ]}
]},

/* ------------------------------------------------------------ two components */
{ id:'m7-hw-alias', module:'M7', nav:'Exemplo resolvido · aliasing parcial', title:'Aliasing Parcial de Dois Cossenos', src:'p. 87',
  objective:'Amostrar um sinal de duas componentes abaixo de sua taxa de Nyquist e identificar as duas raias que sobrevivem.',
  keywords:'duas componentes cos(pi t) cos(3 pi t) T = 2/5 omega_s 5 pi frequencia de corte 2.5 pi banda base raias da replica aliasing 2 pi quadros',
  slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Exemplo resolvido', src:'p. 87'},
  {t:'title', text:'Aliasing Parcial de Dois Cossenos'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$X(j\\omega)$: raias em $\\pm\\pi$ e $\\pm3\\pi$','a amostragem em $\\omega_s=5\\pi$ acrescenta as cópias','o filtro mantém $|\\omega|<2.5\\pi$']},
      svg:v=>{
      const f=Math.max(0,Math.min(2,v?v.frame:0)), ws=5*PI, span=5.5*PI;
      const a=AXW(-span,span,PI,{yr:[-0.3,2.9],xlabel:'\\omega\\;[\\text{rad/s}]',ylabel:'X_p(j\\omega)',yticksOverride:[]});
      fade(a,1-cl(f-1),()=>s4lines(a,ws,[PI,3*PI],span,{pre:true,copies:cl(f),box:0}));
      fade(a,cl(f-1),()=>s4lines(a,ws,[PI,3*PI],span));
      return a.svg(); },
      caption:'Os dois cossenos são amostrados com $T=2/5$ s. Clique em Próximo para acrescentar as cópias e depois o filtro. As raias cinza são rejeitadas.'},
    {t:'legend', items:[['in','$X(j\\omega)$'],['mid','cópias'],['err','cópia mantida'],['h','filtro',true]]}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$x(t)=\\cos(\\pi t)+\\cos(3\\pi t)$, então $\\omega_M=3\\pi$ e a taxa de Nyquist é $6\\pi$ rad/s. Ele é amostrado com $T=2/5$ s.<div class="nsep"></div>Quais frequências $x_r(t)$ contém?',
      ask:{key:'m7-hw-alias', choices:['$\\pi$ e $3\\pi$','$\\pi$ e $2\\pi$','só $\\pi$'], answer:1}},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Método', html:'<ol class="steps"><li>$\\omega_s=2\\pi/T=5\\pi<6\\pi$, então ocorre aliasing.</li><li>A frequência de corte é $\\omega_c=\\omega_s/2=2.5\\pi$.</li><li>Liste as raias dentro de $|\\omega|<2.5\\pi$.</li></ol>'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'warn', head:'Quais raias sobrevivem', html:'<div class="cmp"><div><span class="cmp-h">Banda base</span>$\\pi$ fica dentro e é mantida. $3\\pi$ fica fora e é removida.</div><div><span class="cmp-h">Cópias</span>$\\omega_s-3\\pi=2\\pi$ fica dentro e é mantida. $\\omega_s-\\pi=4\\pi$ é removida.</div></div>'}]},
    {t:'reveal', at:3, items:[
      {t:'eq', label:'Solução · espectro recuperado', tex:'\\begin{aligned}X_r(j\\omega)={}&\\pi\\bigl[\\delta(\\omega-\\pi)+\\delta(\\omega+\\pi)\\bigr]\\\\&+\\pi\\bigl[\\delta(\\omega-2\\pi)+\\delta(\\omega+2\\pi)\\bigr]\\end{aligned}'}]}
  ]}
]},

{ id:'m7-hw-alias-b', module:'M7', nav:'Aliasing parcial · o sinal recuperado', title:'Sinal Recuperado de Dois Cossenos', src:'p. 87',
  objective:'Inverter o espectro recuperado, conferi-lo com as amostras e dizer qual componente mudou de lugar.',
  keywords:'transformada inversa x_r(t) cos(pi t) + cos(2 pi t) verificacao amostras cos(6 pi n/5) cos(4 pi n/5) identificar cada componente',
  slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Exemplo resolvido', src:'p. 87'},
  {t:'title', text:'Sinal Recuperado de Dois Cossenos'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$x(t)$ e suas amostras, $T=2/5$ s','$x_r(t)$ pelas mesmas amostras']},
      svg:v=>{
      const f=cl(v?v.frame:0);
      const a=AX({xr:[-0.05,4.05],yr:[-2.4,3.9],xlabel:'t\\;[\\text{s}]',ylabel:'x(t),\\;x_r(t)',
        yticksOverride:[-2,0,2],xticksOverride:[0,1,2,3,4]});
      a.curve(t=>Math.cos(PI*t)+Math.cos(3*PI*t),{color:C.in,width:1.6,dash:'5 5',n:2600});
      fade(a,f,()=>a.curve(t=>Math.cos(PI*t)+Math.cos(2*PI*t),{color:C.err,width:2.4,n:2600}));
      samp(t=>Math.cos(PI*t)+Math.cos(3*PI*t),0.4,-0.05,4.05).forEach(p=>a.point(p[0],p[1],{color:C.mid,r:5}));
      return a.svg(); },
      caption:'Clique em Próximo: a curva vermelha $x_r(t)$, o que o filtro devolve, passa pelas mesmas amostras.'},
    {t:'legend', items:[['in','$x(t)$',true],['err','$x_r(t)$'],['mid','$x(nT)$']]}
  ], right:[
    {t:'eq', key:true, label:'Sinal recuperado', tex:'X_r(j\\omega)\\;\\xrightarrow{\\ \\mathcal{F}^{-1}\\ }\\;x_r(t)=\\cos(\\pi t)+\\cos(2\\pi t)',
      note:'Transformada inversa: cada par $\\pi[\\delta(\\omega-a)+\\delta(\\omega+a)]$ devolve $\\cos(at)$.'},
    {t:'reveal', at:1, items:[
      {t:'eq', label:'Verificação · amostras com $T=2/5$ s', tex:'\\begin{aligned}\\cos(3\\pi nT)&=\\cos\\bigl(\\tfrac{6\\pi n}{5}\\bigr)=\\cos\\bigl(2\\pi n-\\tfrac{4\\pi n}{5}\\bigr)\\\\&=\\cos\\bigl(\\tfrac{4\\pi n}{5}\\bigr)=\\cos(2\\pi nT)\\end{aligned}'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'err', head:'Erro comum', html:'Dizer apenas que ocorreu aliasing. $\\cos(\\pi t)$ mantém sua frequência; $\\cos(3\\pi t)$ volta em $\\omega_s-3\\pi=2\\pi$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'Agora $T=1/2$ s, então $\\omega_s=4\\pi$ rad/s.<div class="nsep"></div>O que o filtro devolve?',
        ask:{key:'m7-hw-alias-b', choices:['$2\\cos(\\pi t)$','$\\cos(\\pi t)+\\cos(2\\pi t)$','$\\cos(\\pi t)$'], answer:0,
          why:'A raia da cópia em $4\\pi-3\\pi=\\pi$ cai sobre a raia mantida em $\\pi$, então as duas se somam.'}}]}
  ]}
]},

/* ---------------------------------------------------------- anti-aliasing */
{ id:'m7-antialias', module:'M7', nav:'O filtro anti-aliasing', title:'Filtragem Anti-Aliasing', src:'p. 88',
  objective:'Colocar o filtro anti-aliasing antes do amostrador e ver, enquanto sua frequência de corte se move, que ω_s/2 dá o menor erro.',
  keywords:'filtro anti-aliasing antes do amostrador ordem cadeia frequencia de corte controle deslizante energia do erro cai a metade sem banda limitada espectro triangular',
  slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Projeto', src:'p. 88'},
  {t:'title', text:'Filtragem Anti-Aliasing'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'wa', label:'$\\omega_a$', min:1, max:3, step:0.1, v:3, show:v=>'$'+s4n(v,1)+'\\pi$'}]},
      svg:v=>{
      /* X reaches 3 pi, past ws/2 = 2 pi; H_AA keeps |w| < wa */
      const wa=(v?v.wa:3)*PI, span=6.5*PI;
      const a=AXW(-span,span,2*PI,{yr:[-0.1,2.3],xlabel:'\\omega\\;[\\text{rad/s}]',ylabel:'\\text{espectros}',yticksOverride:[0,1]});
      /* the error: between X and X_r, red */
      const pts=[]; for(let i=0;i<=900;i++){ const w=-s4AAB+2*s4AAB*i/900; pts.push([w,s4X(w)]); }
      for(let i=900;i>=0;i--){ const w=-s4AAB+2*s4AAB*i/900; pts.push([w,s4Xr(w,wa)]); }
      a.raw(`<path d="M${pts.map(p=>a.sx(p[0]).toFixed(2)+','+a.sy(p[1]).toFixed(2)).join('L')}Z" fill="${C.err}" fill-opacity=".30" stroke="none"/>`);
      for(const k of [-1,1]) a.curve(w=>{ const y=s4Y(w-k*s4AAWS,wa); return y>0 ? y : NaN; },{color:C.mid,width:1.6,n:1800});
      a.curve(s4X,{color:C.in,width:1.8,dash:'7 6',n:1800});
      a.curve(w=>Math.abs(w)<s4AAWS/2 ? s4Xr(w,wa) : NaN,{color:C.out,width:2.4,n:1800});
      a.rect(-wa,0,wa,1.2,{stroke:C.h,dash:'6 4',width:1.6});
      a.note(-span+0.3*PI,1.95,'\\text{energia do erro}\\;'+s4Err(wa).toFixed(3),{tex:true,anchor:'start',color:C.err,fs:15});
      return a.svg(); },
      caption:'$X(j\\omega)$ chega a $3\\pi$, além de $\\omega_s/2=2\\pi$ para $\\omega_s=4\\pi$. Mova a frequência de corte $\\omega_a$ de $H_{AA}$. O vermelho marca o erro.'},
    {t:'legend', items:[['in','$X(j\\omega)$',true],['mid','cópias'],['out','$X_r(j\\omega)$'],['h','$H_{AA}(j\\omega)$',true]]}
  ], right:[
    {t:'eq', label:'A cadeia', tex:'x(t)\\to\\boxed{H_{AA}(j\\omega)}\\to\\boxed{\\text{amostrador}}\\to\\boxed{H_r(j\\omega)}\\to x_r(t)',
      note:'$H_{AA}$ remove tudo acima de $\\omega_s/2$ antes do amostrador. Nenhum sinal real tem banda estritamente limitada.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'err', head:'Coloque o filtro antes do amostrador', html:'Depois da amostragem, uma frequência dobrada cai sobre o conteúdo desejado. Nenhum filtro posterior consegue separá-los.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'ok', head:'O que se ganha com o filtro', html:'Mova $\\omega_a$ de $3\\pi$ para $2\\pi$: a parte dobrada desaparece, e a energia do erro cai à metade.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'O mesmo sinal e a mesma taxa. A frequência de corte de $H_{AA}$ é fixada em $\\omega_a=\\pi$.<div class="nsep"></div>Comparada com a de $\\omega_a=2\\pi$, a energia do erro é',
        ask:{key:'m7-antialias', choices:['maior','menor','a mesma'], answer:0,
          why:'Uma frequência de corte abaixo de $\\omega_s/2$ também remove conteúdo desejado, e não restava parte dobrada para remover.'}}]}
  ]}
]},

{ id:'m7-antialias-b', module:'M7', nav:'Anti-aliasing · dois cossenos', title:'Anti-Aliasing para Dois Cossenos', src:'p. 88',
  objective:'Comparar o erro quadrático médio com e sem o filtro anti-aliasing para o sinal de dois cossenos.',
  keywords:'sinal de erro erro quadratico medio um periodo 2 s termo cruzado produto em soma filtrado antes cai a metade 1 1/2',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Projeto', src:'p. 88'},
  {t:'title', text:'Anti-Aliasing para Dois Cossenos'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=AX({xr:[-0.05,4.05],yr:[-2.3,4.0],xlabel:'t\\;[\\text{s}]',ylabel:'e(t)',
        yticksOverride:[-2,-1,0,1,2],xticksOverride:[0,1,2,3,4]});
      a.curve(t=>Math.cos(3*PI*t)-Math.cos(2*PI*t),{color:C.err,width:2.4,n:2600});
      a.curve(t=>Math.cos(3*PI*t),{color:C.out,width:2.2,n:2600});
      return a.svg(); },
      caption:'Os dois erros $e(t)=x(t)-x_r(t)$. Ambos se repetem a cada $2$ s.'},
    {t:'legend', items:[['err','sem filtro'],['out','filtrado antes']]}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$\\cos(\\pi t)+\\cos(3\\pi t)$ com $T=2/5$ s; um passa-baixas em $2.5\\pi$ rad/s pode vir antes.<div class="nsep"></div>Com o filtro, o erro quadrático médio',
      ask:{key:'m7-antialias-b', choices:['cai à metade','dobra','não muda'], answer:0}},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Os dois erros', html:'<div class="cmp"><div><span class="cmp-h">Sem filtro</span>$3\\pi$ volta em $2\\pi$: $e=\\cos3\\pi t-\\cos2\\pi t$.</div><div><span class="cmp-h">Filtrado antes</span>$\\cos(\\pi t)$ volta exatamente: $e=\\cos3\\pi t$.</div></div>'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', label:'Solução · erro quadrático médio em $2$ s', tex:'\\begin{aligned}\\overline{e^{2}}\\big|_{\\text{sem filtro}}&=\\overline{\\cos^{2}3\\pi t}+\\overline{\\cos^{2}2\\pi t}-\\overline{\\cos\\pi t+\\cos5\\pi t}\\\\&=\\tfrac12+\\tfrac12-0=1\\\\\\overline{e^{2}}\\big|_{\\text{filtrado}}&=\\overline{\\cos^{2}3\\pi t}=\\tfrac12\\end{aligned}',
        note:'$2\\cos A\\cos B=\\cos(A-B)+\\cos(A+B)$; ciclos inteiros têm média $0$.'}]}
  ]}
]},

/* -------------------------------------------- the transition band, 44.1 kHz */
{ id:'m7-aa-band', module:'M7', nav:'Por que 44.1 kHz', title:'Por que 44.1 kHz', src:'—',
  objective:'Encontrar a menor taxa de amostragem que um filtro anti-aliasing real permite, a partir da largura de sua banda de transição.',
  keywords:'44.1 kHz audio de cd audicao 20 kHz banda de transicao filtro anti-aliasing real nivel de rejeicao sobreposicao da replica taxa minima 40 + 2 Delta controle deslizante',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Projeto', src:'—'},
  {t:'title', text:'Por que 44.1 kHz'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'D', label:'$\\Delta$', min:0, max:5, step:0.05, v:2.05,
        show:v=>'$'+s4n(v,2)+'$ kHz · exige $f_s\\ge'+s4n(40+2*v,2)+'$ kHz'}]},
      svg:v=>{
      /* f in kHz; the copies are those of the CD rate, fs = 44.1 kHz */
      const D=v?v.D:2.05, fs=44.1, lo=fs-20-D, hi=20+D;
      const a=AX({xr:[-26,54],yr:[-0.12,2.1],xlabel:'f\\;[\\text{kHz}]',ylabel:'\\text{espectro}',
        xticksOverride:[-20,0,20,44.1],xtickfmt:v=>String(v),yticksOverride:[1],ytickfmt:v=>String(v)});
      /* the baseband and the copy at fs overlap on lo < |f| < hi */
      if(hi-lo > 1e-9) for(const s of [1,-1])
        a.area(f=>s4AAf(f,D)+s4AAf(f-s*fs,D), s>0?lo:-hi, s>0?hi:-lo, {color:s2Wash(C.err,.24),n:80});
      for(let k=-1;k<=1;k++) a.poly(s4Trap(k*fs,D),{color:k ? C.mid : C.in});
      if(hi-lo > 1e-9) a.curve(f=>Math.abs(f)>lo && Math.abs(f)<hi ? s4AAf(f,D)+s4AAf(f-Math.sign(f)*fs,D) : NaN,{color:C.err,width:2.6,n:1600});
      a.vline(fs/2,{color:C.coral,width:1.6,dash:'5 4',opacity:1});
      a.note(fs/2,1.3,'f_s/2',{anchor:'start',dx:8,color:C.coral,fs:15,tex:true});
      return a.svg(); },
      caption:'Uma entrada plana após $H_{AA}$, com suas cópias na taxa do CD, $f_s=44.1$ kHz. O filtro cai até seu nível de rejeição ao longo de $\\Delta$. Mova $\\Delta$ para além de $2.05$ kHz e as cópias se sobrepõem.'},
    {t:'legend', at:'tl', items:[['in','após $H_{AA}$'],['mid','cópias'],['err','sobreposição']]}
  ], right:[
    {t:'note', kind:'def', head:'Um filtro real', html:'A audição termina perto de $20$ kHz, então $H_{AA}$ deixa passar de $0$ a $20$ kHz. Um filtro real não pode cair de uma vez: ele precisa de uma largura $\\Delta$ para cair até seu nível de rejeição em $20+\\Delta$ kHz.'},
    {t:'reveal', at:1, items:[
      {t:'eq', key:true, label:'A cópia começa onde o filtro já rejeita', tex:'\\begin{aligned}f_s-(20+\\Delta)&\\ge20+\\Delta\\\\\\Longrightarrow\\;f_s&\\ge2(20+\\Delta)=40+2\\Delta\\ \\text{kHz}\\end{aligned}',
        note:'A cópia em $f_s$ começa a subir em $f_s-(20+\\Delta)$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'Um filtro mais barato precisa de $\\Delta=3$ kHz para chegar ao seu nível de rejeição.<div class="nsep"></div>Qual é a menor taxa que ele permite?',
        ask:{key:'m7-aa-band', choices:['$46$ kHz','$43$ kHz','$44.1$ kHz'], answer:0,
          why:'$f_s\\ge2(20+3)=46$ kHz; em $44.1$ kHz, suas cópias se sobreporiam.'}}]}
  ]}
]},

{ id:'m7-aa-band-b', module:'M7', nav:'Por que 44.1 kHz · três taxas', title:'A Banda de Transição de Três Taxas', src:'—',
  objective:'Ler a largura de transição que 40, 44.1 e 48 kHz deixam para um filtro anti-aliasing real.',
  keywords:'40 kHz 44.1 kHz cd 48 kHz cinema video largura de transicao 2.05 kHz 22.05 kHz 4 kHz filtro ideal telefone 8 kHz 3.4 kHz quadros',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Projeto', src:'—'},
  {t:'title', text:'A Banda de Transição de Três Taxas'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$40$ kHz: $\\Delta=0$','$44.1$ kHz, o CD: $\\Delta=2.05$ kHz','$48$ kHz: $\\Delta=4$ kHz']},
      svg:v=>{
      const f=Math.max(0,Math.min(2,v?v.frame:0)), D=f<=1 ? 2.05*f : 2.05+1.95*(f-1);
      const a=AX({xr:[0,5.25],yr:[38,51.5],xlabel:'\\Delta\\;[\\text{kHz}]',ylabel:'\\text{menor}\\ f_s\\;[\\text{kHz}]',yticksLeft:false,
        xticksOverride:[0,1,2,3,4,5],xtickfmt:v=>String(v),yticksOverride:[40,44.1,48],ytickfmt:v=>String(v)});
      [40,44.1,48].forEach(r=>a.hline(r,{color:r===44.1 ? C.coral : C.muted,width:1.3,dash:'6 4',opacity:.9}));
      a.note(0.12,44.1,'\\text{CD}',{anchor:'start',dy:-12,color:C.coral,fs:15,tex:true});
      a.curve(d=>40+2*d,{color:C.in,n:200});
      a.poly([[D,38],[D,40+2*D]],{color:C.coral,width:1.4});
      a.point(D,40+2*D,{color:C.coral,r:6.5,ring:C.plate});
      return a.svg(); },
      caption:'A menor taxa $f_s=40+2\\Delta$ kHz para cada largura de transição $\\Delta$. Clique em Próximo para passar de $40$ a $44.1$ e a $48$ kHz.'},
  ], right:[
    {t:'eq', label:'A largura que uma taxa deixa', tex:'\\begin{aligned}\\Delta&=\\tfrac{f_s}{2}-20\\\\f_s=44.1:\\;\\;\\Delta&=22.05-20=2.05\\ \\text{kHz}\\\\f_s=48:\\;\\;\\Delta&=24-20=4\\ \\text{kHz}\\end{aligned}',
      note:'Resolva $f_s=2(20+\\Delta)$ para $\\Delta$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'ok', head:'Três taxas em uso', html:'$40$ kHz exigiria $\\Delta=0$, um filtro que nenhum circuito consegue realizar. Os $44.1$ kHz do CD deixam $2.05$ kHz, de $20$ a $22.05$ kHz. Os $48$ kHz do som de cinema e vídeo deixam $4$ kHz.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'Uma linha telefônica mantém a voz até $3.4$ kHz e amostra a $8$ kHz.<div class="nsep"></div>Qual pode ser a largura da banda de transição de seu filtro?',
        ask:{key:'m7-aa-band-b', choices:['$0.6$ kHz','$4.6$ kHz','$1.2$ kHz'], answer:0,
          why:'$\\Delta=\\tfrac{8}{2}-3.4=0.6$ kHz.'}}]}
  ]}
]},

/* --------------------------------------------------------- temporal aliasing */
{ id:'m7-temporal', module:'M7', nav:'Aliasing no tempo', title:'Uma Roda que Gira para Trás', src:'p. 88',
  objective:'Aplicar a regra do aliasing a um raio que gira, observado quadro a quadro, incluindo o sentido de rotação.',
  keywords:'aliasing temporal roda de carroca estroboscopico quadros por segundo rotacao para tras exponencial complexa frequencia negativa quadros',
  slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Aliasing fora de um circuito', src:'p. 88'},
  {t:'title', text:'Uma Roda que Gira para Trás'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['quadro $0$: o raio no topo'].concat([1,2,3,4,5].map(n=>
        'quadro $'+n+'$: $'+s4n(0.9*n,1)+'$ '+(n===1?'volta':'voltas')+' à frente; vê-se $'+s4n(0.1*n,1)+'$ para trás'))},
      svg:v=>{
      /* one scale on both axes; the wheel of radius 1 sits in the middle */
      const f=Math.max(0,Math.min(5,v?v.frame:0)), H=P.hOverride||380; P.hOverride=null;
      const base={h:H,pad:{l:14,r:14,t:14,b:14},grid:false,zeroAxes:false,arrows:false,xticksOverride:[],yticksOverride:[],yticksLeft:false};
      const a0=AX(Object.assign({xr:[-1,1],yr:[-1,1]},base));
      const dw=a0.x1-a0.x0, dh=a0.y0-a0.y1, s=dh/2.9;
      const a=AX(Object.assign({h:H,xr:[-dw/2/s,dw/2/s],yr:[-dh/2/s,dh/2/s]},base));
      const R=a.sx(1)-a.sx(0), cx=a.sx(0), cy=a.sy(0), P2=(r,t)=>[r*Math.cos(t),r*Math.sin(t)];
      a.raw(`<circle cx="${cx.toFixed(2)}" cy="${cy.toFixed(2)}" r="${R.toFixed(2)}" fill="none" stroke="${C.axis}" stroke-width="3"/>`);
      a.raw(`<circle cx="${cx.toFixed(2)}" cy="${cy.toFixed(2)}" r="${(0.07*R).toFixed(2)}" fill="${C.axis}"/>`);
      const n=Math.floor(f+1e-6), th=PI/2+2*PI*(s4R/s4FS)*f, moving=f-n>0.02;
      /* the motion the film shows: 0.1 turn back per frame, in red */
      if(n>=1){ const arc=[]; for(let i=0;i<=60;i++) arc.push(P2(0.72,PI/2-2*PI*0.1*n*i/60));
        a.poly(arc,{color:C.err,width:2.6}); }
      /* while the spoke turns between frames, the true path, faint */
      if(moving){ const arc=[], t0=PI/2+2*PI*(s4R/s4FS)*n; for(let i=0;i<=80;i++) arc.push(P2(0.5,t0+(th-t0)*i/80));
        fade(a,0.55,()=>a.poly(arc,{color:C.in,width:1.8,dash:'5 4'})); }
      /* where each frame found the spoke */
      for(let k=0;k<=n;k++){ const t=PI/2-2*PI*0.1*k, q=P2(1,t);
        a.point(q[0],q[1],{color:C.mid,r:7});
        a.note(1.2*Math.cos(t),1.2*Math.sin(t),String(k),{tex:true,anchor:'middle',dy:5,color:C.muted,fs:15}); }
      const tip=P2(0.93,th);
      a.poly([[0,0],tip],{color:C.in,width:4});
      a.point(tip[0],tip[1],{color:C.in,r:6});
      return a.svg(); },
      caption:'O raio ciano gira $0.9$ de volta entre quadros. Os pontos violeta marcam onde cada quadro o encontra; o arco vermelho é o movimento que o filme mostra.'}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'Um raio marcado gira a $9$ rotações por segundo. Uma câmera registra $10$ quadros por segundo.<div class="nsep"></div>O que a gravação mostra?',
      ask:{key:'m7-temporal', choices:['$9$ rot/s para a frente','$1$ rot/s para a frente','$1$ rot/s para trás'], answer:2}},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Método', html:'A ponta do raio é $e^{j\\theta(t)}$ com $\\theta(t)=2\\pi(9)t$: uma raia em $\\omega_0=18\\pi$ rad/s. A câmera amostra a $f_s=10$ Hz, então $\\omega_s=20\\pi$ rad/s.'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', label:'Solução', tex:'\\omega_s=20\\pi<2\\omega_0=36\\pi\\;\\Longrightarrow\\;\\omega_0-\\omega_s=-2\\pi\\ \\text{rad/s}',
        note:'A raia mantida está em $-2\\pi$ rad/s: $1$ rotação por segundo, e o sinal de menos indica o sentido oposto.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'warn', head:'Quadro a quadro', html:'Entre quadros, o raio gira $9/10$ de volta. O olho lê isso como $1/10$ de volta para trás, porque toma o caminho mais curto.'}]}
  ]}
]},

{ id:'m7-temporal-b', module:'M7', nav:'Aliasing no tempo · a taxa de quadros', title:'Taxa de Quadros e Rotação Aparente', src:'p. 88',
  objective:'Mudar a taxa de quadros da câmera e ler a rotação que os quadros mostram.',
  keywords:'taxa de quadros controle deslizante rotacao aparente parado estroboscopio lampada estroboscopica camera mais rapida 20 quadros por segundo verificacao amostras',
  slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Aliasing fora de um circuito', src:'p. 88'},
  {t:'title', text:'Taxa de Quadros e Rotação Aparente'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'fs', label:'$f_s$', min:5, max:30, step:0.5, v:10, show:v=>'$'+s4n(v,1)+'$ quadros/s'}]},
      svg:v=>{
      const fs=v?v.fs:10, fa=s4fold(s4R,fs), sn=s4seen(s4R,fs), half=Math.abs(Math.abs(sn)-fs/2)<1e-9;
      const a=AX({xr:[-0.03,1.03],yr:[-1.4,2.8],xlabel:'t\\;[\\text{s}]',ylabel:'\\cos\\theta(t)',
        yticksOverride:[-1,0,1],xticksOverride:[0,0.25,0.5,0.75,1]});
      a.curve(t=>Math.cos(2*PI*s4R*t),{color:C.in,width:1.4,dash:'5 5',n:3000});
      a.curve(t=>Math.cos(2*PI*fa*t),{color:C.err,width:2.4,n:2000});
      samp(t=>Math.cos(2*PI*s4R*t),1/fs,-0.03,1.03).forEach(p=>a.point(p[0],p[1],{color:C.mid,r:5}));
      const txt = Math.abs(sn)<1e-9 ? '\\text{visto: parado}'
        : '\\text{visto: }'+s4n(Math.abs(sn),2)+'\\;\\text{rot/s}'+(half?'\\text{, em qualquer sentido}':(sn<0?'\\text{, para trás}':'\\text{, para a frente}'));
      a.note(0,2.2,txt,{tex:true,anchor:'start',dx:14,color:C.err,fs:15});
      return a.svg(); },
      caption:'O raio dá $9$ voltas por segundo. Mova a taxa de quadros: a $9$ quadros por segundo ele fica parado, e acima de $18$ gira no sentido certo.'},
    {t:'legend', items:[['in','$\\cos\\theta(t)$',true],['err','visto'],['mid','quadros']]}
  ], right:[
    {t:'eq', label:'Verificação · os quadros coincidem', tex:'\\cos\\bigl(18\\pi\\tfrac{n}{10}\\bigr)=\\cos\\bigl(2\\pi n-\\tfrac{2\\pi n}{10}\\bigr)=\\cos\\bigl(\\tfrac{2\\pi n}{10}\\bigr)',
      note:'Esta é a sequência que uma rotação de $1$ Hz dá a $10$ quadros por segundo.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'warn', head:'Uma câmera mais rápida', html:'A $20$ quadros por segundo, $\\omega_s=40\\pi>36\\pi$. O filme mostra $9$ rot/s no sentido certo.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'ok', head:'Nada aqui é novo', html:'Uma câmera é um amostrador com $T=1/f_s$, e uma lâmpada estroboscópica é o mesmo dispositivo feito de luz. O que se vê segue a regra deste módulo, aplicada a um ângulo.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'Um ventilador gira a $25$ rot/s. Uma câmera registra $24$ quadros por segundo.<div class="nsep"></div>O que a gravação mostra?',
        ask:{key:'m7-temporal-b', choices:['$1$ rot/s para a frente','$1$ rot/s para trás','$25$ rot/s para a frente'], answer:0,
          why:'A cada quadro, o ventilador gira $1\\tfrac{1}{24}$ volta, vista como $\\tfrac{1}{24}$ de volta para a frente: $25-24=1$ rot/s.'}}]}
  ]}
]},

/* ---------------------------------------------------------- spatial aliasing */
{ id:'m7-spatial', module:'M7', nav:'Aliasing no espaço', title:'Aliasing Espacial', src:'p. 88',
  objective:'Aplicar a regra do aliasing a um padrão de listras registrado numa grade regular de pontos.',
  keywords:'aliasing espacial listras ciclos por milimetro pixels grade 10 por mm padrao registrado 1 ciclo/mm controle deslizante',
  slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Aliasing fora de um circuito', src:'p. 88'},
  {t:'title', text:'Aliasing Espacial'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'fx', label:'$f_x$', min:1, max:19, step:0.5, v:9, show:v=>'$'+s4n(v,1)+'$ ciclos/mm'}]},
      svg:v=>{
      /* 10 grid points per millimetre, over 2 mm */
      const fx=v?v.fx:9, fa=s4fold(fx,10), b=x=>0.5+0.5*Math.cos(2*PI*fx*x), br=x=>0.5+0.5*Math.cos(2*PI*fa*x);
      const pad={l:96,r:24,t:20,b:34}, xr=[-0.05,2.05];
      return s4Stack(400, 0.66, h=>{
        const a=AX({h,pad,xr,yr:[-0.15,2.05],xlabel:'x\\;[\\text{mm}]',ylabel:'\\text{brilho}',
          yticksOverride:[0,0.5,1],xticksOverride:[0,0.5,1,1.5,2]});
        a.curve(b,{color:C.in,width:1.3,n:4000});
        a.curve(br,{color:C.err,width:2.4,n:1500});
        samp(b,0.1,-0.05,2.05).forEach(p=>a.point(p[0],p[1],{color:C.mid,r:4.4}));
        a.note(0,1.62,'\\text{registrado: }'+s4n(fa,1)+'\\;\\text{'+(Math.abs(fa-1)<1e-9?'ciclo':'ciclos')+'/mm}',{tex:true,anchor:'start',dx:14,color:C.err,fs:15});
        return a.svg(); }, h=>{
        const a=AX({h,pad:{l:96,r:24,t:8,b:8},xr,yr:[0,1],grid:false,zeroAxes:false,arrows:false,xticksOverride:[],yticksOverride:[],yticksLeft:false});
        s4strip(a,b,-0.05,2.05,0.0035,0.55,0.95);
        s4strip(a,x=>b(0.1*Math.round(x/0.1)),-0.05,2.05,0.1,0.05,0.45);
        a.note(-0.05,0.75,'\\text{objeto}',{tex:true,anchor:'end',dx:-10,dy:4,color:C.muted,fs:14});
        a.note(-0.05,0.25,'\\text{pixels}',{tex:true,anchor:'end',dx:-10,dy:4,color:C.muted,fs:14});
        return a.svg(); }); },
      caption:'Uma grade de $10$ pontos por milímetro registra listras de $f_x$ ciclos por milímetro. Abaixo: as listras e os pixels que a grade guarda. Mova $f_x$ para além de $5$.'},
    {t:'legend', items:[['in','o objeto'],['mid','pontos da grade'],['err','registrado']]}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'Listras de $9$ ciclos por milímetro são registradas numa grade de $10$ pontos por milímetro.<div class="nsep"></div>Que padrão a grade registra?',
      ask:{key:'m7-spatial', choices:['$9$ ciclos/mm','$1$ ciclo/mm','$19$ ciclos/mm'], answer:1}},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Método', html:'A posição toma o lugar do tempo. O padrão tem $9$ ciclos/mm e a grade toma $10$ amostras/mm, então vale a mesma comparação, com milímetros no lugar de segundos.'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', label:'Solução', tex:'2\\times9=18>10\\;\\Longrightarrow\\;\\text{registrado em }|10-9|=1\\ \\text{ciclo/mm}',
        note:'Um padrão fino é registrado como um padrão grosso. As faixas grossas estão nas amostras, não no objeto.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'warn', head:'Por que parece real', html:'As faixas são suaves e regulares, e nada as denuncia como falsas. A solução é a mesma usada no tempo: borrar levemente o detalhe antes do registro, não depois.'}]}
  ]}
]},

{ id:'m7-spatial-b', module:'M7', nav:'Aliasing no espaço · moiré', title:'Moiré: Dois Padrões Sobrepostos', src:'p. 88',
  objective:'Calcular o período de batimento de dois padrões de listras sobrepostos e relacioná-lo com uma grade de pixels.',
  keywords:'moire batimento dois padroes de listras 1.0 mm 1.1 mm frequencias espaciais diferenca 11 mm controle deslizante grade de pixels tela fotografada',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Aliasing fora de um circuito', src:'p. 88'},
  {t:'title', text:'Moiré: Dois Padrões Sobrepostos'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'p', label:'$p$', min:1.05, max:1.3, step:0.01, v:1.1, show:v=>'$'+s4n(v,2)+'$ mm'}]},
      svg:v=>{
      const p=v?v.p:1.1, Pb=p/(p-1);
      const a=AX({xr:[0,24],yr:[0,4.6],xlabel:'x\\;[\\text{mm}]',grid:false,yticksOverride:[],yticksLeft:false,
        xticksOverride:[0,4,8,12,16,20,24],pad:{l:104,r:24,t:20,b:34}});
      s4bars(a,1.0,0,24,2.75,3.55); s4bars(a,p,0,24,2.75,3.55);
      s4bars(a,1.0,0,24,1.55,2.35);
      s4bars(a,p,0,24,0.35,1.15);
      if(Pb<=24) a.span(0,Pb,3.9,'P='+s4n(Pb,1)+'\\;\\text{mm}',{tex:true,color:C.coral,fs:15});
      a.note(0,3.15,'\\text{ambos}',{tex:true,anchor:'end',dx:-12,dy:4,color:C.muted,fs:14});
      a.note(0,1.95,'1.0\\;\\text{mm}',{tex:true,anchor:'end',dx:-12,dy:4,color:C.muted,fs:14});
      a.note(0,0.75,s4n(p,2)+'\\;\\text{mm}',{tex:true,anchor:'end',dx:-12,dy:4,color:C.muted,fs:14});
      return a.svg(); },
      caption:'Listras de período $1.0$ mm e de período $p$, sozinhas e sobrepostas. A sobreposição é escura onde as barras discordam, e isso se repete a cada $P$. Mova $p$.'}
  ], right:[
    {t:'eq', key:true, label:'O período de batimento', tex:'\\begin{aligned}f_1&=\\tfrac{1}{1.0}=1.000,\\quad f_2=\\tfrac{1}{1.1}=0.909\\ \\text{ciclos/mm}\\\\P&=\\frac{1}{f_1-f_2}=\\frac{1}{1-\\tfrac{1}{1.1}}=\\frac{1.1}{0.1}=11\\ \\text{mm}\\end{aligned}',
      note:'Duas frequências espaciais próximas produzem batimento na diferença entre elas, como dois tons próximos.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'ok', head:'A grade é um dos dois padrões', html:'Dois padrões regulares produzem batimento sem amostrador algum. Quando uma imagem é registrada, a grade de pixels é um deles: é o moiré numa tela fotografada.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'Listras de período $1.0$ mm ficam sobre listras de período $1.25$ mm.<div class="nsep"></div>Qual é a distância entre as faixas escuras do batimento?',
        ask:{key:'m7-spatial-b', choices:['$5$ mm','$0.25$ mm','$2.25$ mm'], answer:0,
          why:'$f_2=1/1.25=0.8$ ciclo/mm, então $P=1/(1-0.8)=5$ mm.'}}]}
  ]}
]},

/* ============================================================ closing the section */
realGallery({ id:'m7-real-alias', nav:'Aliasing ao nosso redor',
  title:'Aliasing ao Nosso Redor', eyebrow:'Módulo 7 · Aliasing na prática', src:'pp. 86–88',
  objective:'Reconhecer gravações do dia a dia em que uma frequência acima da metade da taxa aparece como uma frequência menor.',
  keywords:'exemplos roda carro vídeo para trás camisa listrada foto faixas lâmpada fluorescente cintilação 100 Hz 24 quadros tom 7 kHz amostrado 8 kHz aliasing',
  figs:[
    [()=>{ const a=P.Axes(EXO({xr:[-0.6,11.6],yr:[-0.2,3.4],xlabel:'n\\;(\\text{quadro})',ylabel:'\\phi[n]\\;(\\text{rad})',xstep:2,yticksOverride:[0,1,2,3]}));
      /* the angle the frame shows, measured backwards from the start */
      a.stem(D(n=>{ const u=23*n/24; return -2*PI*(u-Math.floor(u+0.5)); },0,11),{color:C.in,r:3,showZero:true});
      return a.svg(); }, 'Uma roda a $23$ voltas/s, filmada a $24$ quadros/s, recua $\\phi[n]=2\\pi n/24$ rad.'],
    [()=>{ const a=P.Axes(EXO({xr:[-0.03,2.03],yr:[-0.1,1.75],xlabel:'x\\;(\\text{cm})',ylabel:'b\\;(\\text{norm.})',xstep:0.5,yticksOverride:[0,0.5,1]}));
      a.curve(x=>0.5+0.5*Math.cos(2*PI*x),{color:C.err,width:2,dash:'7 5',n:1200});
      a.stem(D(n=>0.5+0.5*Math.cos(2*PI*9*n/10),0,20).map(p=>[p[0]/10,p[1]]),{color:C.in,r:3});
      return a.svg(); }, 'Uma camisa com $9$ listras/cm, a $10$ pixels/cm: $b[n]=0.5+0.5\\cos(2\\pi\\cdot9n/10)$.',
      [['in','$b[n]$'],['err','faixas vistas',true]]],
    [()=>{ const a=P.Axes(EXO({xr:[-0.02,1.02],yr:[-0.1,1.75],xlabel:'t\\;(\\text{s})',ylabel:'\\ell\\;(\\text{norm.})',xstep:0.25,yticksOverride:[0,0.5,1]}));
      a.curve(t=>0.5-0.5*Math.cos(2*PI*4*t),{color:C.err,width:2,dash:'7 5',n:1200});
      a.stem(D(n=>0.5-0.5*Math.cos(2*PI*100*n/24),0,24).map(p=>[p[0]/24,p[1]]),{color:C.in,r:3});
      return a.svg(); }, 'A cintilação de $100$ Hz de uma lâmpada a $24$ quadros/s: $\\ell[n]=0.5-0.5\\cos(2\\pi\\cdot100\\,n/24)$.',
      [['in','$\\ell[n]$'],['err','$4$ Hz vistos',true]]],
    [()=>{ const a=P.Axes(EXO({xr:[-0.05,2.05],yr:[-1.3,2.3],xlabel:'t\\;(\\text{ms})',ylabel:'v\\;(\\text{V})',xticksOverride:[0.25,0.75,1.25,1.75],yticksOverride:[-1,0,1]}));
      a.curve(t=>Math.cos(2*PI*t),{color:C.err,width:2,dash:'7 5',n:1200});
      a.stem(D(n=>Math.cos(2*PI*7*n/8),0,16).map(p=>[p[0]/8,p[1]]),{color:C.in,r:3,showZero:true});
      return a.svg(); }, 'Um tom de $7$ kHz a $8$ kHz: $v[n]=\\cos(2\\pi\\cdot7n/8)=\\cos(2\\pi n/8)$ V.',
      [['in','$v[n]$'],['err','$1$ kHz ouvido',true]]]
  ],
  notes:[
    {t:'note', kind:'def', head:'Uma regra', html:'Cada registro é amostrado abaixo do dobro de sua frequência, então $f$ aparece em $|f-kf_s|\\le f_s/2$: $1$ volta/s para trás, $1$ faixa/cm, $4$ Hz, $1$ kHz.'},
    {t:'note', kind:'warn', head:'Por que isso importa', html:'A frequência falsa parece tão real quanto a verdadeira. Só uma taxa maior, ou um filtro antes do amostrador, a evita.'}
  ]}),

labScene({ id:'m7-lab-j4', lab:'J4', nav:'Dobramento de um tom', title:'O Dobramento de um Tom Amostrado', src:'pp. 86–88',
  objective:'Mover um tom e a taxa de amostragem, ver o tom se dobrar para o intervalo de 0 a f_s/2, ouvir o tom e o que sai, e ligar um filtro anti-aliasing.',
  keywords:'laboratório diagrama de dobramento frequência aparente aliasing tom kHz taxa de amostragem filtro anti-aliasing som zigue-zague' }),

codeScene({ id:'m7-code-alias', nav:'Aliasing na prática', title:'Aliasing em Código', src:'pp. 86–88', eyebrow:'Aliasing na prática em código',
  objective:'Calcular frequências de aliasing, raias recuperadas, potências de erro e a rotação aparente de uma roda em MATLAB e em Python, e prever cada resultado antes de executar.',
  keywords:'código matlab python frequência de aliasing dobramento três períodos dois cossenos anti-aliasing erro roda de carroça executar' }),

/* </m7-s4> */

/* <m7-s5> ============================================ 7.5 discrete-time processing of continuous-time signals */

/* ------------------------------------------------------------- the chain */
{ id:'m7-dtproc', module:'M7', nav:'A cadeia de processamento', title:'Processando um Sinal como Números', src:'—',
  objective:'Acompanhar um sinal de banda limitada por um conversor C/D, um sistema de tempo discreto e um conversor D/C, e ler seu espectro em cada estágio.',
  keywords:'processamento em tempo discreto sinal de tempo contínuo C/D D/C conversor cadeia x_d[n] = x_c(nT) espectro estágio rad/s rad/amostra notação Omega quadros',
  slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Processamento em tempo discreto', src:'—'},
  {t:'title', text:'Processando um Sinal como Números'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$X_c(j\\omega)$: a entrada, em rad/s','C/D amostra: uma cópia a cada $\\omega_s$',
        'C/D renomeia o eixo: $\\Omega=\\omega T$','$H_d(e^{j\\Omega})$ mantém $|\\Omega|<\\pi/4$','D/C mantém $|\\omega|<\\omega_s/2$: $Y_c(j\\omega)$']},
      svg:v=>{
      /* frame 0 the input; 1 the copies of the sampler; 2 the same drawing
         read in Omega; 3 the digital low-pass; 4 back in rad/s. Every
         spectrum is drawn at peak 1: the copies carry the factor 1/T, so
         the stages that hold them are drawn times T. */
      const f=Math.max(0,Math.min(4,v?v.frame:0)), u1=cl(f), u2=cl(f-1), u3=cl(f-2), u4=cl(f-3);
      const hM=WM*S5T, Wc=PI/4, dt=f>=1.5 && f<3.5;
      const stage = f<0.5 ? 0 : f<2.5 ? 1 : f<3.5 ? 2 : 3;
      const ylab = f<0.5 ? 'X_c(j\\omega)' : f<1.5 ? 'T\\,X_p(j\\omega)' : f<2.5 ? 'T\\,X_d(e^{j\\Omega})' : f<3.5 ? 'T\\,Y_d(e^{j\\Omega})' : 'Y_c(j\\omega)';
      return s5Stack([390,400],[0.7,0.66], h=>{
        const a=AX({h,xr:[-3*PI,3*PI],yr:[-0.25,2.2],yticksOverride:[1],ytickfmt:()=>'1',
          xlabel: dt ? '\\Omega\\;[\\text{rad/amostra}]' : '\\omega\\;[\\text{rad/s}]', ylabel:ylab,
          xticksOverride:wTicks(-3*PI,3*PI,PI), xtickfmt: dt ? piTick : s5wTick});
        /* the copies: in from frame 1, out again in frame 4 */
        fade(a,u1*(1-u4),()=>{ for(const k of [-1,1]) a.curve(W=>{ const y=s5Tri(W,2*PI*k,hM); return y>0?y:NaN; },{color:C.mid,n:1400,width:u3>0.02?1.5:2.2}); });
        a.curve(W=>{ const y=s5Tri(W,0,hM); return y>0?y:NaN; },{color:C.in,n:1400,width:u3>0.02?1.5:2.2,dash:u4>0.5?'6 5':null});
        fade(a,u2*(1-u4),()=>s5Period(a,1.4));
        /* the digital filter, periodic, and what it keeps */
        fade(a,u3*(1-u4),()=>{ for(const k of [-1,0,1]) a.rect(2*PI*k-Wc,0,2*PI*k+Wc,1,{stroke:C.h,dash:'6 4',width:1.8}); });
        fade(a,u3*(1-u4),()=>{ for(const k of [-1,1]) a.curve(W=>Math.abs(W-2*PI*k)<Wc ? s5Tri(W,2*PI*k,hM) : NaN,{color:C.out,width:3.2,n:1400}); });
        fade(a,u3,()=>a.curve(W=>Math.abs(W)<Wc ? s5Tri(W,0,hM) : NaN,{color:C.out,width:3.2,n:1400}));
        /* D/C: the band it keeps, |omega| < omega_s/2 */
        fade(a,u4,()=>{ a.vline(-PI,{color:C.muted}); a.vline(PI,{color:C.muted});
          a.note(-PI,1.4,'|\\omega|<\\omega_s/2',{tex:true,color:C.muted,fs:13,anchor:'end',dx:-8,dy:-3}); });
        return a.svg(); }, h=>s5Chain(h,stage)); },
      caption:'O sinal de referência, $\\omega_M=2\\pi$ rad/s, com $T=0.25$ s e um passa-baixas digital. Cada espectro é desenhado com pico $1$. Clique em Próximo.'},
    {t:'legend', items:[['in','$k=0$'],['mid','cópias'],['h','$H_d(e^{j\\Omega})$',true],['out','parte mantida']]}
  ], right:[
    {t:'note', kind:'def', head:'Duas variáveis de frequência', html:'<div class="cmp"><div><span class="cmp-h">Tempo contínuo</span>$\\omega$ em rad/s, com $X_c(j\\omega)$.</div><div><span class="cmp-h">Tempo discreto</span>$\\Omega$ em rad/amostra, com $X_d(e^{j\\Omega})=\\sum_n x_d[n]e^{-j\\Omega n}$.</div></div>'},
    {t:'reveal', at:1, items:[
      {t:'eq', label:'Os dois conversores', tex:'x_d[n]=x_c(nT),\\qquad y_c(nT)=y_d[n]',
        note:'C/D guarda as amostras. D/C reconstrói o sinal de banda limitada que passa por elas, como na Seção 7.3.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'warn', head:'Um único passo faz o trabalho', html:'Só $H_d(e^{j\\Omega})$ muda o espectro. Os conversores amostram e reconstroem.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$y_d[n]=x_d[n]$, uma entrada de banda limitada e $\\omega_s>2\\omega_M$.<div class="nsep"></div>Quanto vale $y_c(t)$?',
        ask:{key:'m7-dtproc', choices:['$x_c(t)$','$x_c(t-T)$','$x_c(nT)$'], answer:0,
          why:'Amostragem seguida de reconstrução ideal devolve $x_c(t)$.'}}]}
  ]}
]},

/* ------------------------------------------------------- the frequency map */
{ id:'m7-dtproc-map', module:'M7', nav:'De rad/s para rad/amostra', title:'De Radianos por Segundo para Radianos por Amostra', src:'—',
  objective:'Ver o mapeamento de frequência Omega = omega T expandir o espectro das amostras quando T muda, com uma cópia a cada 2π.',
  keywords:'mapeamento de frequência Omega = omega T rad/amostra rad/s periódico 2 pi borda da banda Omega_M = omega_M T sobreposição controle deslizante período de amostragem',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Processamento em tempo discreto', src:'—'},
  {t:'title', text:'De Radianos por Segundo para Radianos por Amostra'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'T', label:'$T$', min:0.1, max:0.7, step:0.01, v:0.25, show:v=>'$'+v.toFixed(2)+'$ s'}]},
      svg:v=>{
      const T=v?v.T:0.25, hM=WM*T, ov=hM>PI+1e-9;
      const a=AX({xr:[-3*PI,3*PI],yr:[-0.25,2.2],yticksOverride:[1],ytickfmt:()=>'1',
        xlabel:'\\Omega\\;[\\text{rad/amostra}]',ylabel:'T\\,X_d(e^{j\\Omega})',xticksOverride:wTicks(-3*PI,3*PI,PI),xtickfmt:piTick});
      for(let k=-3;k<=3;k++) a.curve(W=>{ const y=s5Tri(W,2*PI*k,hM); return y>0 && !s5Ov(W,hM) ? y : NaN; },{color:k?C.mid:C.in,n:1800});
      if(ov){ for(let k=-3;k<=3;k++) a.curve(W=>{ const y=s5Tri(W,2*PI*k,hM); return y>0 && s5Ov(W,hM) ? y : NaN; },{color:k?C.mid:C.in,n:1800,width:1.3,dash:'4 4'});
        a.curve(W=>s5Ov(W,hM) ? s5Sum(W,hM) : NaN,{color:C.err,n:2400,width:2.6}); }
      s5Period(a,1.35);
      a.note(-3*PI,1.85,'\\Omega_M=\\omega_MT='+s5n(2*T,2)+'\\pi',{tex:true,color:ov?C.err:C.muted,fs:15,anchor:'start',dx:14,dy:-3});
      return a.svg(); },
      caption:'O sinal de referência, $\\omega_M=2\\pi$ rad/s, amostrado a cada $T$ e desenhado multiplicado por $T$ em função de $\\Omega$. Leve $T$ além de $0.5$ s: $\\Omega_M$ passa de $\\pi$.'},
    {t:'legend', items:[['in','cópia $k=0$'],['mid','cópias $k\\neq0$'],['err','soma na sobreposição']]}
  ], right:[
    {t:'eq', label:'Mapeamento de frequência', tex:'\\underbrace{\\Omega}_{\\text{rad/amostra}}=\\underbrace{\\omega}_{\\text{rad/s}}\\;T',
      note:'$T$ é dado em segundos por amostra. Assim $\\omega_s=2\\pi/T$ cai em $\\Omega=2\\pi$, e $\\omega_s/2$ em $\\Omega=\\pi$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'ok', head:'A borda da banda', html:'$\\omega_M$ cai em $\\Omega_M=\\omega_MT$. As cópias ficam separadas enquanto $\\Omega_M<\\pi$, que é de novo $\\omega_s>2\\omega_M$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'O sinal de referência, $\\omega_M=2\\pi$ rad/s, é amostrado com $T=0.2$ s.<div class="nsep"></div>Onde cai a borda da sua banda?',
        ask:{key:'m7-dtproc-map', choices:['$\\Omega_M=0.4\\pi$','$\\Omega_M=2\\pi$','$\\Omega_M=10\\pi$'], answer:0,
          why:'$\\Omega_M=\\omega_MT=2\\pi\\cdot0.2=0.4\\pi$.'}}]}
  ]}
]},

{ id:'m7-dtproc-map-b', module:'M7', nav:'O espectro das amostras', title:'Espectro da Sequência de Amostras', src:'—',
  objective:'Deduzir X_d(e^{jΩ}) da transformada do sinal amostrado por trem de impulsos pela mudança de variável ω = Ω/T.',
  keywords:'espectro de x_d[n] X_d(e^{j Omega}) = X_p(j Omega/T) = (1/T) sum X_c(j(Omega - 2 pi k)/T) trem de impulsos para sequência normalização do tempo quadros',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Processamento em tempo discreto', src:'—'},
  {t:'title', text:'Espectro da Sequência de Amostras'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$x_p(t)$: impulsos a cada $T=0.25$ s','$x_d[n]$: os mesmos pesos, um por inteiro $n$']},
      svg:v=>{
      /* the t axis is relabelled n = t/T: the same heights, one step apart */
      const f=cl(v?v.frame:0), sq=f>=0.5;
      const a=AX({h:360,xr:[-2.2,2.2],yr:[-0.15,1.4],xlabel: sq ? 'n' : 't\\;[\\text{s}]', ylabel: sq ? 'x_d[n]' : 'x_p(t)',
        yticksOverride:[0.5,1],ytickfmt:v=>String(v),xticksOverride:[-2,-1,0,1,2].map(x=>x),
        xtickfmt: sq ? (x=>String(Math.round(x/S5T))) : (x=>String(x))});
      a.curve(xB,{color:C.in,width:1.3,dash:'4 5',n:1600});
      fade(a,1-f,()=>D(n=>xB(n*S5T),-8,8).forEach(([n,y])=>{ if(y>0.012) a.impulse(n*S5T,y,{color:C.mid,label:false}); }));
      fade(a,f,()=>a.stem(D(n=>xB(n*S5T),-8,8).map(([n,y])=>[n*S5T,Math.abs(y)<1e-9?0:y]),{color:C.mid,r:5}));
      return a.svg(); },
      caption:'O sinal de referência $x_c(t)$, tracejado. Clique em Próximo: os impulsos viram uma sequência, e $t=nT$ vira o inteiro $n$.'},
    {t:'legend', items:[['in','$x_c(t)$',true],['mid','$x_p(t)$, depois $x_d[n]$']]}
  ], right:[
    {t:'eq', label:'Passo 1 · Duas somas', tex:'\\begin{aligned}X_p(j\\omega)&=\\sum_n x_c(nT)\\,e^{-j\\omega nT}\\\\X_d(e^{j\\Omega})&=\\sum_n x_c(nT)\\,e^{-j\\Omega n}\\end{aligned}',
      note:'$\\delta(t-nT)$ tem transformada $e^{-j\\omega nT}$; a segunda linha é a TFTD de $x_d[n]$.'},
    {t:'reveal', at:1, items:[
      {t:'eq', key:true, label:'Passo 2 · Faça $\\omega=\\Omega/T$', tex:'\\begin{aligned}X_d(e^{j\\Omega})&=X_p\\bigl(j\\tfrac{\\Omega}{T}\\bigr)=\\frac{1}{T}\\sum_k X_c\\Bigl(j\\bigl(\\tfrac{\\Omega}{T}-k\\omega_s\\bigr)\\Bigr)\\\\&=\\frac{1}{T}\\sum_k X_c\\Bigl(j\\,\\frac{\\Omega-2\\pi k}{T}\\Bigr)\\end{aligned}',
        note:'O espectro amostrado da Seção 7.1, depois $k\\omega_sT=2\\pi k$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'O mesmo sinal é amostrado com $T=0.5$ s.<div class="nsep"></div>Em que $\\Omega$ fica a cópia $k=1$?',
        ask:{key:'m7-dtproc-map-b', choices:['$2\\pi$','$4\\pi$','$\\pi$'], answer:0,
          why:'$\\omega_sT=2\\pi$ para todo $T$.'}}]}
  ]}
]},

/* ----------------------------------------------- the equivalent system */
{ id:'m7-dtproc-eq', module:'M7', nav:'O sistema equivalente', title:'O Sistema Equivalente de Tempo Contínuo', src:'—',
  objective:'Mostrar que a cadeia age sobre uma entrada de banda limitada como um único sistema LIT de tempo contínuo, H_eff(jω) = H_d(e^{jωT}) dentro da banda.',
  keywords:'sistema equivalente de tempo contínuo H_eff(j omega) = H_d(e^{j omega T}) banda |omega| < omega_s/2 média de três pontos (1 + cos Omega)/2 invariante no tempo banda limitada quadros',
  slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Processamento em tempo discreto', src:'—'},
  {t:'title', text:'O Sistema Equivalente de Tempo Contínuo'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$H_d(e^{j\\Omega})$: período $2\\pi$','renomeie o eixo: $\\omega=\\Omega/T$','D/C mantém $|\\omega|<\\omega_s/2$: $H_{\\text{eff}}(j\\omega)$']},
      svg:v=>{
      const f=Math.max(0,Math.min(2,v?v.frame:0)), u2=cl(f-1), dt=f<0.5;
      const a=AX({h:350,xr:[-3*PI,3*PI],yr:[-0.25,1.75],yticksOverride:[0.5,1],ytickfmt:v=>String(v),
        xlabel: dt ? '\\Omega\\;[\\text{rad/amostra}]' : '\\omega\\;[\\text{rad/s}]',
        ylabel: f<0.5 ? '|H_d(e^{j\\Omega})|' : f<1.5 ? '|H_d(e^{j\\omega T})|' : '|H_{\\text{eff}}(j\\omega)|',
        xticksOverride:wTicks(-3*PI,3*PI,PI), xtickfmt: dt ? piTick : s5wTick});
      /* inside the band the response stays; outside, it fades to a grey
         dashed trace, and H_eff is zero there */
      a.curve(W=>Math.abs(W)<=PI ? s5Avg(W) : NaN,{color:C.h,n:900});
      fade(a,1-u2,()=>a.curve(W=>Math.abs(W)>=PI ? s5Avg(W) : NaN,{color:C.h,n:1800}));
      fade(a,u2,()=>{ a.curve(W=>Math.abs(W)>=PI ? s5Avg(W) : NaN,{color:C.muted,n:1800,width:1.3,dash:'4 4'});
        a.poly([[-3*PI,0],[-PI,0]],{color:C.h}); a.poly([[PI,0],[3*PI,0]],{color:C.h}); });
      fade(a,1-u2,()=>s5Period(a,1.35));
      fade(a,u2,()=>s5Period(a,1.35,'|\\omega|<\\omega_s/2=4\\pi'));
      return a.svg(); },
      caption:'A média de três pontos $y_d[n]=\\tfrac14x_d[n+1]+\\tfrac12x_d[n]+\\tfrac14x_d[n-1]$ tem $H_d(e^{j\\Omega})=\\tfrac12(1+\\cos\\Omega)$. Aqui $T=0.25$ s. Clique em Próximo.'}
  ], right:[
    {t:'eq', key:true, result:true, label:'Resultado-chave · Sistema equivalente', tex:'H_{\\text{eff}}(j\\omega)=\\begin{cases}H_d\\bigl(e^{j\\omega T}\\bigr),&|\\omega|<\\omega_s/2\\\\0,&|\\omega|>\\omega_s/2\\end{cases}',
      note:'Para toda entrada com $X_c(j\\omega)=0$ em $|\\omega|>\\omega_s/2$.'},
    {t:'reveal', at:1, items:[
      {t:'eq', label:'Por quê · siga a banda', tex:'\\begin{aligned}Y_c(j\\omega)&=T\\,Y_d(e^{j\\omega T})=T\\,H_d(e^{j\\omega T})\\,X_d(e^{j\\omega T})\\\\&=T\\,H_d(e^{j\\omega T})\\cdot\\tfrac{1}{T}X_c(j\\omega)=H_d(e^{j\\omega T})\\,X_c(j\\omega)\\end{aligned}',
        note:'D/C tem ganho $T$ e mantém $|\\omega|<\\omega_s/2$, onde só está a cópia $k=0$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'warn', head:'Só para entradas de banda limitada', html:'Caso contrário, a cadeia nem sequer é invariante no tempo: um pulso curto pode cair entre duas amostras.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'A mesma média, $T=0.25$ s, então $\\omega_s/2=4\\pi$ rad/s.<div class="nsep"></div>Quanto vale $|H_{\\text{eff}}(j\\omega)|$ em $\\omega=6\\pi$ rad/s?',
        ask:{key:'m7-dtproc-eq', choices:['$0$','$0.5$','$1$'], answer:0,
          why:'$6\\pi>\\omega_s/2=4\\pi$: D/C remove essa frequência.'}}]}
  ]}
]},

{ id:'m7-dtproc-eq-b', module:'M7', nav:'Corte digital em hertz', title:'Frequência de Corte Digital em Hertz', src:'—',
  objective:'Converter a frequência de corte de um filtro passa-baixas digital para hertz e vê-la mudar com a taxa de amostragem.',
  keywords:'passa-baixas digital frequência de corte Omega_c = pi/4 corte equivalente omega_c = Omega_c / T f_c = Omega_c f_s / 2 pi hertz taxa de amostragem controle deslizante 8 kHz 44.1 kHz',
  slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Processamento em tempo discreto', src:'—'},
  {t:'title', text:'Frequência de Corte Digital em Hertz'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'fs', label:'$f_s$', min:4, max:48, step:0.5, v:8, show:v=>'$'+s5n(v,1)+'$ kHz'}]},
      svg:v=>{
      /* f in kHz; the digital filter keeps |Omega| < pi/4, so f_c = f_s/8 */
      const fs=v?v.fs:8, fc=fs/8, F=26;
      const a=AX({xr:[-F,F],yr:[-0.2,1.75],yticksOverride:[1],ytickfmt:()=>'1',
        xlabel:'f\\;[\\text{kHz}]',ylabel:'|H_{\\text{eff}}(j2\\pi f)|',xticksOverride:[-24,-16,-8,0,8,16,24]});
      /* the copies of the digital filter that D/C removes, faint */
      for(let k=-8;k<=8;k++) if(k && Math.abs(k*fs)-fc < F) a.rect(k*fs-fc,0,k*fs+fc,1,{stroke:C.muted,dash:'4 4',width:1.2});
      /* the band D/C keeps, |f| < fs/2, marked by short dashes that stop
         below the note */
      for(const e of [-fs/2,fs/2]) if(Math.abs(e) < F) a.poly([[e,0],[e,1.2]],{color:C.muted,width:1.4,dash:'3 4'});
      a.poly([[-F,0],[-fc,0],[-fc,1],[fc,1],[fc,0],[F,0]],{color:C.h,width:2.6});
      a.note(-F,1.45,'f_c=f_s/8='+s5n(fc,3)+'\\;\\text{kHz}',{tex:true,anchor:'start',dx:14,color:C.coral,fs:15});
      return a.svg(); },
      caption:'Um passa-baixas digital com $\\Omega_c=\\pi/4$, lido em hertz. Em cinza: $\\pm f_s/2$ e as cópias que o D/C remove. Mova $f_s$.'}
  ], right:[
    {t:'eq', label:'A frequência de corte em rad/s e em Hz', tex:'\\omega_c=\\frac{\\Omega_c}{T}=\\Omega_c\\,f_s,\\qquad f_c=\\frac{\\omega_c}{2\\pi}=\\frac{\\Omega_c}{2\\pi}\\,f_s',
      note:'O filtro guarda só $\\Omega_c$. A taxa de amostragem decide onde ele atua.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'ok', head:'Solução · $\\Omega_c=\\pi/4$', html:'Em $f_s=8$ kHz, $\\omega_c=\\tfrac{\\pi}{4}\\cdot8000=2000\\pi$ rad/s e $f_c=1$ kHz. Em $44.1$ kHz, o mesmo filtro corta em $5.5125$ kHz.<span class="val"><b>$f_c=f_s/8$</b><small>para $\\Omega_c=\\pi/4$</small></span>'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'warn', head:'Mesmos números, outro filtro', html:'Uma placa de som que muda sua taxa leva junto toda frequência de corte. Um filtro digital é projetado para a taxa em que roda.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'Um passa-baixas digital mantém $|\\Omega|<\\pi/2$ e roda em $f_s=16$ kHz.<div class="nsep"></div>Qual é sua frequência de corte em hertz?',
        ask:{key:'m7-dtproc-eq-b', choices:['$4$ kHz','$8$ kHz','$2$ kHz'], answer:0,
          why:'$f_c=\\tfrac{\\Omega_c}{2\\pi}f_s=\\tfrac14\\cdot16=4$ kHz.'}}]}
  ]}
]},

/* ------------------------------------------------ the digital differentiator */
{ id:'m7-diff', module:'M7', nav:'Diferenciador digital', title:'Diferenciador Digital', src:'—',
  objective:'Encontrar o filtro de tempo discreto que diferencia um sinal de banda limitada e ver sua resposta se repetir a cada 2π.',
  keywords:'diferenciador digital banda limitada H_eff = j omega H_d(e^{j Omega}) = j Omega / T rampa magnitude pi/T repetição periódica fase mais menos pi/2 quadros',
  slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Processamento em tempo discreto', src:'—'},
  {t:'title', text:'Diferenciador Digital'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$|H_{\\text{eff}}(j\\omega)|=|\\omega|$ em $|\\omega|<\\omega_s/2$','renomeie o eixo: $|H_d(e^{j\\Omega})|=|\\Omega|/T$','$H_d(e^{j\\Omega})$ se repete a cada $2\\pi$']},
      svg:v=>{
      /* T = 0.25 s: the ramp reaches pi/T = 4 pi at the band edge */
      const f=Math.max(0,Math.min(2,v?v.frame:0)), u2=cl(f-1), dt=f>=0.5, top=PI/S5T;
      const a=AX({xr:[-3*PI,3*PI],yr:[-0.12*top,1.62*top],yticksOverride:[],
        xlabel: dt ? '\\Omega\\;[\\text{rad/amostra}]' : '\\omega\\;[\\text{rad/s}]',
        ylabel: dt ? '|H_d(e^{j\\Omega})|' : '|H_{\\text{eff}}(j\\omega)|',
        xticksOverride:wTicks(-3*PI,3*PI,PI), xtickfmt: dt ? piTick : s5wTick});
      a.curve(W=>Math.abs(W)<=PI ? Math.abs(W)/S5T : NaN,{color:C.h,n:900});
      fade(a,1-u2,()=>{ a.poly([[-3*PI,0],[-PI,0]],{color:C.h}); a.poly([[PI,0],[3*PI,0]],{color:C.h}); });
      fade(a,u2,()=>{ a.curve(W=>{ const r=W-2*PI*Math.round(W/(2*PI)); return Math.abs(W)>=PI ? Math.abs(r)/S5T : NaN; },{color:C.h,n:1800});
        s5Period(a,1.3*top); });
      a.note(PI,top,dt?'\\pi/T':'4\\pi',{tex:true,anchor:'middle',dy:-16,color:C.muted,fs:14});
      return a.svg(); },
      caption:'A magnitude do diferenciador para $T=0.25$ s. Ela sobe em rampa até $\\pi/T=4\\pi$ na borda da banda. Clique em Próximo para lê-la em $\\Omega$ e deixá-la se repetir.'}
  ], right:[
    {t:'eq', label:'Diferenciador de banda limitada', tex:'H_{\\text{eff}}(j\\omega)=\\begin{cases}j\\omega,&|\\omega|<\\omega_s/2\\\\0,&|\\omega|>\\omega_s/2\\end{cases}',
      note:'$j\\omega X_c(j\\omega)$ é a transformada de $dx_c/dt$.'},
    {t:'reveal', at:1, items:[
      {t:'eq', label:'Passo · leia em $\\Omega$', tex:'H_d(e^{j\\Omega})=H_{\\text{eff}}\\bigl(j\\tfrac{\\Omega}{T}\\bigr)=j\\,\\frac{\\Omega}{T},\\qquad|\\Omega|<\\pi',
        note:'O resultado-chave lido de trás para frente. Fora de $|\\Omega|<\\pi$, a resposta se repete a cada $2\\pi$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'warn', head:'Um salto na borda da banda', html:'A resposta vai de $j\\pi/T$ a $-j\\pi/T$ em $\\Omega=\\pi$. A magnitude é uma rampa; a fase é $\\pm\\pi/2$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'O mesmo diferenciador, $T=0.25$ s.<div class="nsep"></div>Quanto vale $|H_d(e^{j\\Omega})|$ em $\\Omega=\\pi/2$?',
        ask:{key:'m7-diff', choices:['$2\\pi$','$\\pi/2$','$8\\pi$'], answer:0,
          why:'$|\\Omega|/T=(\\pi/2)/0.25=2\\pi$.'}}]}
  ]}
]},

{ id:'m7-diff-b', module:'M7', nav:'Diferenciador · um tom', title:'O Diferenciador Aplicado a um Tom', src:'—',
  objective:'Passar um tom pelo diferenciador digital e ver a saída virar a derivada abaixo da metade da taxa e a derivada do tom dobrado acima dela.',
  keywords:'diferenciador tom cos(omega_0 t) saída -omega_0 sin(omega_0 t) amplitude 2 pi f_0 controle deslizante amostragem 1 kHz aliasing acima de f_s/2 frequência errada tamanho errado',
  slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Processamento em tempo discreto', src:'—'},
  {t:'title', text:'O Diferenciador Aplicado a um Tom'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'f0', label:'$f_0$', min:50, max:950, step:10, v:100, show:v=>'$'+v+'$ Hz'}]},
      svg:v=>{
      /* t in ms and f in kHz, so a derivative is per ms; f_s = 1 kHz */
      /* a tone exactly at f_s/2 sits on the band edge: the chain is not
         defined there, and nothing is drawn as its output */
      const f0=(v?v.f0:100)/1000, edge=Math.abs(f0-0.5)<1e-9, fa=s5fold(f0,1), wa=edge?0:2*PI*fa, al=f0>0.5+1e-9;
      const a=AX({xr:[-0.2,10.2],yr:[-3.6,7.4],yticksOverride:[-3,-1,0,1,3],ytickfmt:v=>String(v),
        xlabel:'t\\;[\\text{ms}]',ylabel:'x_c(t),\\;y_c(t)',xticksOverride:[0,2,4,6,8,10]});
      a.curve(t=>Math.cos(2*PI*f0*t),{color:C.in,width:1.5,dash:'5 5',n:3000});
      a.curve(t=>-wa*Math.sin(wa*t),{color:C.out,width:2.4,n:2000});
      for(let n=0;n<=10;n++) a.point(n,-wa*Math.sin(wa*n),{color:C.out,r:5});
      a.note(-0.2,5.9,edge?'\\text{na borda da banda: não definida}':al?'\\text{derivada do tom dobrado em }'+Math.round(fa*1000)+'\\;\\text{Hz}':'\\text{pico }2\\pi f_0='+s5n(wa,2)+'\\;\\text{ms}^{-1}',
        {tex:true,anchor:'start',dx:14,color:al||edge?C.err:C.out,fs:15});
      return a.svg(); },
      caption:'O tom $x_c(t)=\\cos(2\\pi f_0t)$ passando pelo diferenciador em $f_s=1$ kHz, com $y_c$ por ms. Leve $f_0$ além de $500$ Hz.'},
    {t:'legend', items:[['in','$x_c(t)$',true],['out','$y_c(t)$ e $y_d[n]$']]}
  ], right:[
    {t:'eq', label:'Um tom pela cadeia', tex:'\\begin{aligned}x_d[n]&=\\cos(\\Omega_0n),\\qquad\\Omega_0=\\omega_0T\\\\y_d[n]&=\\tfrac{\\Omega_0}{T}\\cos\\bigl(\\Omega_0n+\\tfrac{\\pi}{2}\\bigr)=-\\omega_0\\sin(\\omega_0nT)\\end{aligned}',
      note:'O ganho é $\\Omega_0/T=\\omega_0$ e a fase, $\\pi/2$. D/C devolve $-\\omega_0\\sin(\\omega_0t)=dx_c/dt$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Verificação · $f_0=100$ Hz', html:'$\\omega_0=200\\pi\\approx628.3$ rad/s: a saída tem pico de $0.628$ por ms, como no gráfico.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'err', head:'Acima de $f_s/2$', html:'Acima de $500$ Hz, o tom primeiro se dobra para $f_s-f_0$. A saída é a derivada do tom dobrado.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$f_s=1$ kHz e um tom em $f_0=700$ Hz.<div class="nsep"></div>Que pico $y_c(t)$ atinge?',
        ask:{key:'m7-diff-b', choices:['$2\\pi\\cdot300\\ \\text{s}^{-1}$','$2\\pi\\cdot700\\ \\text{s}^{-1}$','$0$'], answer:0,
          why:'O filtro diferencia o tom dobrado de $300$ Hz.'}}]}
  ]}
]},

/* ------------------------------------------------------ half-sample delay */
{ id:'m7-halfdelay', module:'M7', nav:'Atraso de meia amostra', title:'Atraso de Meia Amostra', src:'—',
  objective:'Atrasar um sinal de banda limitada em meio período de amostragem com um filtro de tempo discreto e ver as novas amostras caírem entre as antigas.',
  keywords:'atraso de meia amostra H_d(e^{j Omega}) = e^{-j Omega/2} atraso T/2 interpolação de banda limitada pontos médios y_d[n] = x_c(nT - T/2) quadros fase linear',
  slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Processamento em tempo discreto', src:'—'},
  {t:'title', text:'Atraso de Meia Amostra'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$x_d[n]=x_c(nT)$','a curva lida no meio, em $(n-\\tfrac12)T$','$y_d[n]$ em $nT$: $y_c(t)=x_c(t-T/2)$']},
      svg:v=>{
      /* T = 1 ms; the new samples appear at the midpoints, then the curve and
         they move right by T/2 together */
      const f=Math.max(0,Math.min(2,v?v.frame:0)), u1=cl(f), u2=cl(f-1), sh=0.5*u2;
      const a=AX({xr:[-0.6,8.6],yr:[-1.9,3.3],yticksOverride:[-1,0,1],ytickfmt:v=>String(v),
        xlabel:'t\\;[\\text{ms}]',ylabel:'x_c(t),\\;y_c(t)',xticksOverride:[0,2,4,6,8]});
      a.curve(s5Xh,{color:C.in,width:1.5,dash:'5 5',n:1600});
      fade(a,u2,()=>a.curve(t=>s5Xh(t-sh),{color:C.out,n:1600}));
      fade(a,1-0.65*u2,()=>a.stem(D(n=>s5Xh(n),0,8),{color:C.mid,r:5}));
      fade(a,u1,()=>a.stem(D(n=>s5Xh(n-0.5),0,9).map(([n,y])=>[n-0.5+sh,y]),{color:C.out,r:5}));
      return a.svg(); },
      caption:'$x_c(t)=\\sin(2\\pi\\,0.15t)+0.5\\cos(2\\pi\\,0.32t)$, com $t$ em ms, amostrado com $T=1$ ms. Clique em Próximo: as novas amostras são a curva lida entre as antigas.'},
    {t:'legend', items:[['in','$x_c(t)$',true],['mid','$x_d[n]$'],['out','$y_d[n]$, $y_c(t)$']]}
  ], right:[
    {t:'eq', label:'Atraso de $T/2$', tex:'\\begin{aligned}H_{\\text{eff}}(j\\omega)&=e^{-j\\omega T/2},\\quad|\\omega|<\\omega_s/2\\\\\\Longrightarrow\\;H_d(e^{j\\Omega})&=e^{-j\\frac{\\Omega}{T}\\cdot\\frac{T}{2}}=e^{-j\\Omega/2},\\quad|\\Omega|<\\pi\\end{aligned}',
      note:'Um atraso $\\Delta$ multiplica a transformada por $e^{-j\\omega\\Delta}$; aqui $\\Delta=T/2$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'warn', head:'$x_d[n-\\tfrac12]$ não existe', html:'Uma sequência não tem valor em $n-\\tfrac12$. $y_d[n]$ é a curva que passa pelas amostras, lida meio passo antes: $x_c(nT-T/2)$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'ok', head:'Ganho e fase', html:'$|H_d|=1$, e a fase $-\\Omega/2$ é uma reta: toda frequência é atrasada em meia amostra.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$T=1$ ms e $x_c(t)=\\cos(2\\pi\\cdot250\\,t)$, com $t$ em segundos.<div class="nsep"></div>Quanto vale $y_d[0]$?',
        ask:{key:'m7-halfdelay', choices:['$0.707$','$1$','$0$'], answer:0,
          why:'$y_d[0]=x_c(-T/2)=\\cos(-\\pi/4)\\approx0.707$.'}}]}
  ]}
]},

{ id:'m7-halfdelay-b', module:'M7', nav:'Atraso de meia amostra · resposta ao impulso', title:'Resposta ao Impulso do Atraso de Meia Amostra', src:'—',
  objective:'Encontrar a resposta ao impulso do atraso de meia amostra a partir de uma entrada sinc e ver por que ela usa todas as amostras.',
  keywords:'atraso de meia amostra resposta ao impulso h[n] = sin(pi(n - 1/2))/(pi(n - 1/2)) sinc deslocada meia amostra toda amostra não nula decai 1/n quadros',
  slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Processamento em tempo discreto', src:'—'},
  {t:'title', text:'Resposta ao Impulso do Atraso de Meia Amostra'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['o núcleo nos inteiros: só $n=0$ é não nulo','deslocado de meia amostra: todo $n$ tem um valor']},
      svg:v=>{
      const s=0.5*cl(v?v.frame:0);
      const a=AX({h:350,xr:[-5.6,6.6],yr:[-0.45,1.55],yticksOverride:[0,0.5,1],ytickfmt:v=>String(v),
        xlabel:'n',ylabel:'h[n]',xticksOverride:[-4,-2,0,2,4,6]});
      a.curve(t=>s5Sinc(PI*(t-s)),{color:C.mid,width:1.5,dash:'6 5',n:1600});
      a.stem(D(n=>{ const y=s5Sinc(PI*(n-s)); return Math.abs(y)<1e-9?0:y; },-5,6),{color:C.h,r:5});
      return a.svg(); },
      caption:'As hastes são $\\operatorname{sinc}\\bigl(\\pi(n-s)\\bigr)$, com $\\operatorname{sinc}(\\theta)=\\sin\\theta/\\theta$. Clique em Próximo para mover $s$ de $0$ a $\\tfrac12$.'},
    {t:'legend', items:[['h','$h[n]$'],['mid','$\\operatorname{sinc}\\bigl(\\pi(t-s)\\bigr)$',true]]}
  ], right:[
    {t:'eq', label:'Uma entrada sinc', tex:'x_c(t)=\\frac{\\sin(\\pi t/T)}{\\pi t}\\;\\Longrightarrow\\;x_d[n]=\\frac{\\sin(\\pi n)}{\\pi nT}=\\frac{1}{T}\\,\\delta[n]',
      note:'$\\sin(\\pi n)=0$ para $n\\neq0$ e $x_c(0)=1/T$; a banda é $|\\omega|<\\pi/T$.'},
    {t:'reveal', at:1, items:[
      {t:'eq', label:'Resposta ao impulso', tex:'h[n]=T\\,y_d[n]=T\\,x_c\\bigl(nT-\\tfrac{T}{2}\\bigr)=\\frac{\\sin\\bigl(\\pi(n-\\frac12)\\bigr)}{\\pi(n-\\frac12)}',
        note:'A entrada é $\\tfrac1T\\delta[n]$, então a saída é $\\tfrac1Th[n]$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'warn', head:'Todas as amostras são usadas', html:'$\\sin\\bigl(\\pi(n-\\tfrac12)\\bigr)=(-1)^{n+1}$, então $h[n]=(-1)^{n+1}/\\bigl(\\pi(n-\\tfrac12)\\bigr)$: nunca se anula e decai apenas como $1/n$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'A mesma $h[n]$.<div class="nsep"></div>Como $h[1]$ se compara com $h[0]$?',
        ask:{key:'m7-halfdelay-b', choices:['São iguais','$h[1]=0$','$h[1]=-h[0]$'], answer:0,
          why:'$h[0]=\\tfrac{-1}{-\\pi/2}=\\tfrac{2}{\\pi}=\\tfrac{1}{\\pi/2}=h[1]$.'}}]}
  ]}
]},

/* ------------------------------------------------------------ quantization */
{ id:'m7-quant', module:'M7', nav:'Quantização', title:'Quantização', src:'—',
  objective:'Ver um conversor arredondar cada amostra para um de 2^B níveis e ler o tamanho do erro de arredondamento a partir do passo.',
  keywords:'quantização bits B níveis 2^B passo Delta = 2/2^B arredondamento erro no máximo Delta/2 escada conversor analógico-digital controle deslizante',
  slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Quantização', src:'—'},
  {t:'title', text:'Quantização'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'B', label:'$B$', min:1, max:8, step:1, v:3, show:v=>'$'+v+'$ '+(v===1?'bit':'bits')}]},
      svg:v=>{
      /* one cycle of a 1 kHz sine, t in ms, sampled 16 times a cycle; the
         staircase is the whole curve rounded, which shows the levels a
         sample can take; the error is drawn at the samples */
      const B=v?v.B:3, L=Math.pow(2,B), Dl=2/L, x=t=>Math.sin(2*PI*t);
      const dTex = Math.abs(+Dl.toFixed(4)-Dl)<1e-12 ? '='+s5n(Dl,4) : '\\approx'+s5n(Dl,4);
      const pad={l:74,r:24,t:20,b:34};
      return s5Stack([380,400],[0.6,0.6], h=>{
        const a=nameBelow(AX,{h,pad,xr:[-0.02,1.02],yr:[-1.25,2.55],yticksOverride:[-1,0,1],ytickfmt:v=>String(v),
          xlabel:'t\\;[\\text{ms}]',ylabel:'x(t),\\;Q\\bigl(x(t)\\bigr)',xticksOverride:[0,0.25,0.5,0.75,1]});
        if(B<=4) for(let i=0;i<L;i++) a.hline(-1+Dl*(i+0.5),{color:C.muted,opacity:.45});
        a.curve(x,{color:C.in,width:1.5,dash:'5 5',n:1600});
        a.curve(t=>s5Q(x(t),B),{color:C.out,width:2.4,n:3200});
        for(let n=0;n<=16;n++) a.point(n/16,s5Q(x(n/16),B),{color:C.mid,r:4.6});
        a.note(-0.02,1.95,L+'\\;\\text{níveis},\\;\\Delta'+dTex,{tex:true,anchor:'start',dx:14,color:C.coral,fs:15});
        return a.svg(); }, h=>{
        const a=AX({h,pad,xr:[-0.02,1.02],yr:[-0.8*Dl,0.8*Dl],yticksOverride:[-Dl/2,Dl/2],ytickfmt:v=>s5n(v,4),
          xlabel:'t\\;[\\text{ms}]',ylabel:'e[n]',xticksOverride:[0,0.25,0.5,0.75,1]});
        a.hline(Dl/2,{color:C.err,opacity:.6}); a.hline(-Dl/2,{color:C.err,opacity:.6});
        a.stem(D(n=>s5Q(x(n/16),B)-x(n/16),0,16).map(([n,e])=>[n/16,e]),{color:C.err,r:4});
        return a.svg(); }); },
      caption:'Uma senoide de $1$ kHz em fundo de escala, $x(t)=\\sin(2\\pi t)$ com $t$ em ms, e suas amostras arredondadas para $2^{B}$ níveis. Embaixo, o erro $e[n]=x_q[n]-x[n]$. Mova $B$.'},
    {t:'legend', items:[['in','$x(t)$',true],['out','$Q\\bigl(x(t)\\bigr)$'],['mid','$x_q[n]$'],['err','$e[n]$']]}
  ], right:[
    {t:'note', kind:'def', head:'O que um conversor real acrescenta', html:'Um conversor C/D com $B$ bits arredonda cada amostra para um de $2^{B}$ níveis. O resultado $x_q[n]$ é um número que o computador pode armazenar.'},
    {t:'reveal', at:1, items:[
      {t:'eq', label:'Passo e erro', tex:'\\Delta=\\frac{2}{2^{B}},\\qquad|e[n]|=\\bigl|x_q[n]-x[n]\\bigr|\\le\\frac{\\Delta}{2}',
        note:'Para uma faixa de $-1$ a $1$. Um bit a mais divide $\\Delta$ pela metade, e com ele o maior erro.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'warn', head:'Uma segunda perda, além do aliasing', html:'O arredondamento não pode ser desfeito, e nenhuma taxa de amostragem o elimina. Só mais bits o tornam menor.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'Um conversor tem $B=4$ bits na faixa de $-1$ a $1$.<div class="nsep"></div>Qual é o maior erro de arredondamento?',
        ask:{key:'m7-quant', choices:['$1/16$','$1/8$','$1/4$'], answer:0,
          why:'$\\Delta=2/2^{4}=1/8$, então $|e|\\le\\Delta/2=1/16$.'}}]}
  ]}
]},

{ id:'m7-quant-b', module:'M7', nav:'Cerca de 6 dB por bit', title:'Cerca de Seis Decibéis por Bit', src:'—',
  objective:'Deduzir a relação sinal-ruído de uma senoide quantizada em fundo de escala, conferi-la com valores medidos e ouvir 3, 8 e 16 bits.',
  keywords:'relação sinal-ruído SNR 6.02 B + 1.76 dB por bit ruído de quantização potência Delta^2/12 senoide em fundo de escala 3 bits 8 bits 16 bits CD som ouvir',
  slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Quantização', src:'—'},
  {t:'title', text:'Cerca de Seis Decibéis por Bit'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      listen:{items:[
        {label:'Tocar $3$ bits', sound:()=>({f:t=>s5Q(Math.sin(2*PI*440*t),3), dur:1.2})},
        {label:'Tocar $8$ bits', sound:()=>({f:t=>s5Q(Math.sin(2*PI*440*t),8), dur:1.2})},
        {label:'Tocar $16$ bits', sound:()=>({f:t=>s5Q(Math.sin(2*PI*440*t),16), dur:1.2})}]},
      svg:()=>{
      const a=AX({xr:[0,17],yr:[0,128],yticksOverride:[0,20,40,60,80,100],ytickfmt:v=>String(v),yticksLeft:false,
        xlabel:'B\\;[\\text{bits}]',ylabel:'\\text{SNR}\\;[\\text{dB}]',xticksOverride:[1,4,8,12,16]});
      a.curve(B=>6.02*B+1.76,{color:C.mid,width:1.8,dash:'7 5',n:200});
      for(let B=1;B<=16;B++) a.point(B,s5SnrM(B),{color:C.out,r:[3,8,16].includes(B)?6.5:4.2});
      for(const B of [3,8,16]) a.note(B,s5SnrM(B),'B='+B,{tex:true,anchor:'end',dx:-14,dy:-12,color:C.out,fs:14});
      return a.svg(); },
      caption:'Pontos: a SNR medida numa senoide amostrada em fundo de escala. Tracejado: a regra. Toque um tom de $440$ Hz com $3$, $8$ e $16$ bits.'},
    {t:'legend', at:'tl', items:[['out','medida'],['mid','$6.02B+1.76$',true]]}
  ], right:[
    {t:'eq', label:'Passo 1 · Potência do ruído', tex:'\\overline{e^{2}}=\\frac{1}{\\Delta}\\int_{-\\Delta/2}^{\\Delta/2}e^{2}\\,de=\\frac{1}{\\Delta}\\Bigl[\\frac{e^{3}}{3}\\Bigr]_{-\\Delta/2}^{\\Delta/2}=\\frac{1}{\\Delta}\\cdot\\frac{\\Delta^{3}}{12}=\\frac{\\Delta^{2}}{12}',
      note:'O erro é tomado como uniformemente distribuído em $\\pm\\Delta/2$.'},
    {t:'reveal', at:1, items:[
      {t:'eq', label:'Passo 2 · Relação sinal-ruído', tex:'\\begin{aligned}\\text{SNR}&=10\\log_{10}\\frac{1/2}{\\Delta^{2}/12}=10\\log_{10}\\frac{6}{\\Delta^{2}}=10\\log_{10}\\bigl(1.5\\cdot2^{2B}\\bigr)\\\\&=10\\log_{10}1.5+20B\\log_{10}2\\approx6.02B+1.76\\ \\text{dB}\\end{aligned}',
        note:'Uma senoide em fundo de escala tem potência $1/2$, e $\\Delta^{2}=4/2^{2B}$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'ok', head:'Verificação · os três sons', html:'$19.8$ dB com $3$ bits, $49.9$ com $8$, $98.1$ com $16$, o formato do CD. A partir de $3$ bits, os pontos ficam dentro de $1$ dB.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'Um conversor passa de $12$ para $14$ bits.<div class="nsep"></div>Em quanto, aproximadamente, a SNR aumenta?',
        ask:{key:'m7-quant-b', choices:['$12$ dB','$2$ dB','$6$ dB'], answer:0,
          why:'Dois bits somam $2\\times6.02\\approx12$ dB.'}}]}
  ]}
]},

/* ============================================================ closing the section */
realGallery({ id:'m7-real-dtproc', nav:'Processamento digital ao nosso redor',
  title:'Processamento Digital ao Nosso Redor', eyebrow:'Módulo 7 · Processamento em tempo discreto', src:'—',
  objective:'Reconhecer aparelhos do dia a dia que amostram um sinal, processam os números e convertem de volta.',
  keywords:'exemplos telefone zumbido 50 Hz 8 kHz equalizador graves 48 kHz ABS sensor de velocidade da roda média móvel 400 Hz câmera nitidez borda pixels',
  figs:[
    [()=>{ const a=nameBelow(o=>P.Axes(EXO(o)),{xr:[-0.05,2.55],yr:[-1.5,3.4],xlabel:'t\\;(\\text{ms})',ylabel:'v\\;(\\text{V})',xticksOverride:[0.5,1,1.5,2],yticksOverride:[-1,0,1]});
      a.curve(t=>Math.sin(2*PI*0.8*t)+0.8*Math.sin(2*PI*0.05*t),{color:C.in,width:1.6,dash:'6 5',n:1200});
      a.stem(D(n=>Math.sin(2*PI*800*n/8000),0,20).map(([n,y])=>[n/8,Math.abs(y)<1e-9?0:y]),{color:C.out,r:3});
      return a.svg(); }, 'Um telefone a $8$ kHz remove o zumbido de $50$ Hz: $y[n]=\\sin(2\\pi\\,800n/8000)$ V.',
      [['in','$x(t)$, com zumbido',true],['out','$y[n]$']]],
    [()=>{ const a=P.Axes(EXO({xr:[-0.2,10.2],yr:[-3.4,6.6],xlabel:'t\\;(\\text{ms})',ylabel:'v\\;(\\text{V})',xstep:2,yticksOverride:[-2,0,2]}));
      a.curve(t=>Math.cos(2*PI*0.1*t)+Math.cos(2*PI*t),{color:C.in,width:1.6,dash:'6 5',n:1600});
      a.curve(t=>2*Math.cos(2*PI*0.1*t)+Math.cos(2*PI*t),{color:C.out,n:1600});
      return a.svg(); }, 'Um equalizador a $48$ kHz dobra os graves: $y(t)=2\\cos(2\\pi\\,100t)+\\cos(2\\pi\\,1000t)$.',
      [['in','$x(t)$',true],['out','$y(t)$']]],
    [()=>{ const a=P.Axes(EXO({xr:[-0.001,0.051],yr:[17.8,24.8],xlabel:'t\\;(\\text{s})',ylabel:'v\\;(\\text{m/s})',xticksOverride:[0.01,0.02,0.03,0.04,0.05],yticksOverride:[18,20,22]}));
      const sp=t=>20-8*t+1.5*Math.sin(2*PI*100*t);
      a.curve(sp,{color:C.in,width:1.6,n:1200});
      for(let n=3;n<=20;n++){ const t=n*0.0025; let q=0; for(let k=0;k<4;k++) q+=sp(t-k*0.0025); a.point(t,q/4,{color:C.out,r:3.8}); }
      return a.svg(); }, 'Um sensor de roda do ABS a $400$ Hz: $y[n]=\\tfrac14\\sum_{k=0}^{3}v[n-k]$ remove a ondulação de $100$ Hz.',
      [['in','$v(t)$'],['out','$y[n]$']]],
    [()=>{ const a=P.Axes(EXO({xr:[-0.6,16.6],yr:[-0.3,1.9],xlabel:'n\\;(\\text{pixel})',ylabel:'b\\;(\\text{norm.})',xstep:4,yticksOverride:[0,0.5,1]}));
      const b=x=>0.5+0.5*Math.tanh((x-8)/2.5);
      a.curve(b,{color:C.in,width:1.6,dash:'6 5',n:800});
      a.stem(D(n=>5*b(n)-2*(b(n-1)+b(n+1)),0,16),{color:C.out,r:3});
      return a.svg(); }, 'Uma câmera realça uma borda suave $b$: $y[n]=5b[n]-2\\bigl(b[n-1]+b[n+1]\\bigr)$.',
      [['in','$b$, borda suave',true],['out','$y[n]$']]]
  ],
  notes:[
    {t:'note', kind:'def', head:'Amostrar, calcular, converter de volta', html:'Cada aparelho lê seu sinal a uma taxa fixa: $8$ kHz, $48$ kHz, $400$ Hz, uma amostra por pixel. O processamento é aritmética sobre os números.'},
    {t:'note', kind:'warn', head:'A taxa define a frequência', html:'A média de quatro amostras tem zeros em $\\Omega=\\pi/2$ e $\\pi$. Em $f_s=400$ Hz, eles correspondem a $100$ e $200$ Hz, então ela remove a ondulação de $100$ Hz.'}
  ]}),

labScene({ id:'m7-lab-j5', lab:'J5', nav:'A cadeia completa', title:'Processamento em Tempo Discreto de Ponta a Ponta', src:'—',
  objective:'Escolher dois tons de entrada, uma taxa de amostragem e um filtro digital, e acompanhar o espectro da entrada, pelo filtro de tempo discreto, até a saída, com a frequência de corte equivalente em rad/s e Hz.',
  keywords:'laboratório cadeia C/D D/C passa-baixas digital frequência de corte Omega_c diferenciador atraso de meia amostra corte equivalente rad/s Hz banda limitada aviso aliasing' }),

codeScene({ id:'m7-code-dtproc', nav:'Processamento em tempo discreto', title:'Processamento em Tempo Discreto em Código', src:'—', eyebrow:'Processamento em tempo discreto em código',
  objective:'Mapear frequências para rad/amostra, executar um passa-baixas digital, um diferenciador e um atraso de meia amostra, e medir o ruído de quantização em MATLAB e em Python, prevendo cada resultado antes.',
  keywords:'código matlab python mapeamento de frequência Omega = omega T passa-baixas digital fft diferenciador atraso de meia amostra quantização SNR 6.02 B + 1.76 executar' }),

/* </m7-s5> */

/* <m7-s6> ============================================ 7.6 sampling a sequence: decimation and interpolation */

/* ------------------------------------------------------- sampling a sequence */
{ id:'m7-dtsamp', module:'M7', nav:'Amostragem de uma sequência', title:'Amostragem de uma Sequência', src:'—',
  objective:'Amostrar uma sequência multiplicando-a por um trem de impulsos unitários de período N, e ver quais valores sobrevivem.',
  keywords:'amostragem em tempo discreto sequência p[n] trem de impulsos unitários período N x_p[n] multiplicação zeros entre amostras',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Amostragem de uma sequência', src:'—'},
  {t:'title', text:'Amostragem de uma Sequência'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$x[n]$: a sequência','$p[n]$: o valor um a cada $N=3$ amostras','$x_p[n]=x[n]\\,p[n]$']},
      svg:v=>{
      /* frame 1 brings in the train; frame 2 shrinks each unit sample to x[n]
         and sets every value between the marks to zero */
      const f=v?v.frame:0, N=3, u1=cl(f), u2=cl(f-1);
      const on = n => ((n%N)+N)%N===0;
      const a=AX({h:340,xr:[-12.6,12.6],yr:[-0.2,1.45],xlabel:'n',
        ylabel:f<0.5?'x[n]':(f<1.5?'x[n],\\;p[n]':'x_p[n]'),yticksOverride:[0,0.5,1],xticksOverride:[-12,-9,-6,-3,0,3,6,9,12]});
      /* the values between the marks shrink to zero */
      fade(a,1,()=>s6stems(a,n=>on(n)?NaN:s6x(n)*(1-u2),-12,12,u2>0.98?C.mid:C.in));
      fade(a,1-u2,()=>s6stems(a,n=>on(n)?s6x(n):NaN,-12,12,C.in));
      /* the unit samples at the marks, shrinking to the value of x there */
      fade(a,u1*(1-u2),()=>s6stems(a,n=>on(n)?1+(s6x(n)-1)*u2:NaN,-12,12,C.h));
      fade(a,u2,()=>s6stems(a,n=>on(n)?1+(s6x(n)-1)*u2:NaN,-12,12,C.mid));
      return a.svg(); },
      caption:'A sequência $x[n]=\\bigl(\\sin(\\pi n/8)/(\\pi n/8)\\bigr)^{2}$, com $x[0]=1$, e o valor um a cada $N=3$ amostras. Clique em Próximo: os valores entre as marcas viram zero.'},
    {t:'legend', items:[['in','$x[n]$'],['h','$p[n]$'],['mid','$x_p[n]$']]}
  ], right:[
    {t:'eq', tex:'p[n]=\\sum_{k=-\\infty}^{\\infty}\\delta[n-kN],\\qquad x_p[n]=x[n]\\,p[n]', label:'Amostragem de uma sequência',
      note:'O amostrador multiplica $x[n]$ por um impulso unitário a cada $N$ amostras. O inteiro $N$ é o período de amostragem.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'x_p[n]=\\sum_{k}x[kN]\\,\\delta[n-kN]=\\begin{cases}x[n], & n=kN\\\\ 0, & \\text{caso contrário}\\end{cases}',
        label:'O que sobrevive',
        note:'$x[n]\\,\\delta[n-kN]=x[kN]\\,\\delta[n-kN]$, porque $\\delta[n-kN]$ é zero exceto em $n=kN$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x[n]=(0.5)^{|n|}$ é amostrada com $N=3$.<div class="nsep"></div>Quanto vale $x_p[4]$?',
        ask:{key:'m7-dtsamp', choices:['$0$','$(0.5)^{4}$','$(0.5)^{3}$'], answer:0,
          why:'$4$ não é múltiplo de $3$, então o amostrador faz $x_p[4]=0$.'}}]}
  ]}
]},

{ id:'m7-dtsamp-b', module:'M7', nav:'O espectro amostrado de uma sequência', title:'Espectro de uma Sequência Amostrada', src:'—',
  objective:'Montar a transformada de uma sequência amostrada a partir do par do trem de impulsos e da propriedade da multiplicação do Módulo 6.',
  keywords:'espectro da sequência amostrada P(e^{jw}) trem de impulsos 2 pi/N propriedade da multiplicação convolução periódica cópias 1/N omega_s',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Amostragem de uma sequência', src:'—'},
  {t:'title', text:'Espectro de uma Sequência Amostrada'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$X(e^{j\\omega})$: pico $8$','$k=0$: escalada por $1/N$','$k=1$: deslocada de $\\omega_s=2\\pi/3$','$k=2$: deslocada de $2\\omega_s$']},
      svg:v=>{
      /* N = 3. Frame 1 lowers the baseband to 8/3; frames 2 and 3 slide the
         copies k = 1 and k = 2 out to k*2pi/3. Every copy repeats every 2 pi. */
      const f=v?v.frame:0, N=3, u0=cl(f), u1=cl(f-1), u2=cl(f-2), ws=2*PI/N;
      const a=s6AX({h:330,yr:[-0.6,12.4],ylabel:f<0.5?'X(e^{j\\omega})':'X_p(e^{j\\omega})',yticksOverride:[0,8/3,8],
        ytickfmt:y=>y<1e-9?'0':(y>7?'8':'8/3')});
      if(f>1) fade(a,cl(3*u1),()=>a.curve(w=>s6tri(w,ws*u1,S6W,S6PK/N),{color:C.mid,n:2400}));
      if(f>2) fade(a,cl(3*u2),()=>a.curve(w=>s6tri(w,ws*(1+u2),S6W,S6PK/N),{color:C.mid,n:2400}));
      a.curve(w=>s6tri(w,0,S6W,S6PK*(1-(1-1/N)*u0)),{color:C.in,n:2400});
      s6Period(a,10.1);
      return a.svg(); },
      caption:'A sequência de referência tem um triângulo de pico $8$ que chega a zero em $\\omega_M=\\pi/4$. Com $N=3$, clique em Próximo: cada impulso de $P(e^{j\\omega})$ num período posiciona uma cópia, escalada por $1/3$.'},
    {t:'legend', items:[['in','$k=0$'],['mid','$k=1,2$']]}
  ], right:[
    {t:'eq', tex:'P(e^{j\\omega})=\\frac{2\\pi}{N}\\sum_{k=-\\infty}^{\\infty}\\delta(\\omega-k\\omega_s),\\qquad\\omega_s=\\frac{2\\pi}{N}',
      label:'Passo 1 · A sequência de amostragem',
      note:'Este é o par do trem de impulsos do Módulo 6. Um período de $2\\pi$ contém os $N$ impulsos $k=0,1,\\dots,N-1$.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'X_p(e^{j\\omega})=\\frac{1}{2\\pi}\\int_{0}^{2\\pi}P(e^{j\\theta})\\,X\\bigl(e^{j(\\omega-\\theta)}\\bigr)\\,\\d\\theta',
        label:'Passo 2 · Multiplicar no tempo, convoluir em um período',
        note:'A propriedade da multiplicação do Módulo 6: $x_p[n]=x[n]\\,p[n]$ vira uma convolução periódica em um período de $2\\pi$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'Tome $N=4$ no Passo 1.<div class="nsep"></div>Que peso tem cada impulso de $P(e^{j\\omega})$?',
        ask:{key:'m7-dtsamp-b', choices:['$\\pi/2$','$2\\pi$','$1/4$'], answer:0,
          why:'O peso é $2\\pi/N=2\\pi/4=\\pi/2$, e um período contém quatro deles.'}}]}
  ]}
]},

{ id:'m7-dtsamp-c', module:'M7', nav:'Cópias e aliasing', title:'As Cópias, e Quando se Sobrepõem', src:'—',
  objective:'Concluir a dedução do espectro amostrado e então mover N e achar o maior valor para o qual as cópias ficam separadas.',
  keywords:'aliasing tempo discreto período de amostragem N controle deslizante borda da banda omega_M pi/N condição sobreposição cópias 2 pi/N',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Amostragem de uma sequência', src:'—'},
  {t:'title', text:'As Cópias, e Quando se Sobrepõem'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'N', label:'$N$', min:2, max:6, step:1, v:3, show:v=>'$'+v+'$'}]},
      svg:v=>{
      const N=v?Math.round(v.N):3, over=S6W>PI/N+1e-9, edge=Math.abs(S6W-PI/N)<1e-9;
      const a=s6AX({h:320,yr:[-0.35,7.4],ylabel:'X_p(e^{j\\omega})',yticksOverride:[0,8/N],
        ytickfmt:y=>y<1e-9?'0':'8/'+N});
      s6Copies(a,N,S6W,S6PK);
      s6Period(a,5.0);
      a.note(-3*PI,6.5,'\\omega_M=\\tfrac{\\pi}{4}\\;'+(over?'>':(edge?'=':'<'))+'\\;\\tfrac{\\pi}{N}=\\tfrac{\\pi}{'+N+'}',{tex:true,
        anchor:'start',dx:12,color:over?C.err:C.muted,fs:15});
      return a.svg(); },
      caption:'As cópias da sequência de referência, $\\omega_M=\\pi/4$, com altura $8/N$. Mova $N$: em $N=4$ as cópias apenas se tocam, e a partir de $N=5$ elas se sobrepõem.'},
    {t:'legend', items:[['in','$k=0$'],['mid','$k\\neq0$'],['err','sobreposição']]}
  ], right:[
    {t:'eq', result:true, tex:'\\begin{aligned}X_p(e^{j\\omega})&=\\frac{1}{N}\\sum_{k=0}^{N-1}\\int_{0}^{2\\pi}\\delta(\\theta-k\\omega_s)\\,X\\bigl(e^{j(\\omega-\\theta)}\\bigr)\\,\\d\\theta\\\\&=\\frac{1}{N}\\sum_{k=0}^{N-1}X\\bigl(e^{j(\\omega-k\\omega_s)}\\bigr)\\end{aligned}',
      label:'Resultado-chave · Espectro de uma sequência amostrada',
      note:'Passo 3: substitua o Passo 1 no Passo 2, $\\tfrac{1}{2\\pi}\\cdot\\tfrac{2\\pi}{N}=\\tfrac{1}{N}$, e aplique o peneiramento em $\\theta=k\\omega_s$.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\omega_s>2\\omega_M\\;\\Longleftrightarrow\\;\\frac{2\\pi}{N}>2\\omega_M\\;\\Longleftrightarrow\\;\\omega_M<\\frac{\\pi}{N}',
        label:'Sem aliasing',
        note:'As cópias ficam a $2\\pi/N$ umas das outras e se estendem até $\\omega_M$ de cada lado.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'Uma sequência tem $X(e^{j\\omega})=0$ para $2\\pi/7\\le|\\omega|\\le\\pi$.<div class="nsep"></div>Qual é o maior $N$ sem aliasing?',
        ask:{key:'m7-dtsamp-c', choices:['$3$','$4$','$7$'], answer:0,
          why:'$2\\pi/7<\\pi/N$ exige $N<3.5$, então $N=3$.'}}]}
  ]}
]},

{ id:'m7-dtsamp-rec', module:'M7', nav:'Recuperação da sequência', title:'Recuperação da Sequência', src:'—',
  objective:'Recuperar uma sequência amostrada com um filtro passa-baixas ideal de tempo discreto de ganho N e frequência de corte pi/N.',
  keywords:'recuperação reconstrução passa-baixas ideal tempo discreto ganho N frequência de corte pi/N omega_s/2 cópias removidas X_r',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Amostragem de uma sequência', src:'—'},
  {t:'title', text:'Recuperação da Sequência'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$X_p(e^{j\\omega})$: cópias de altura $8/3$','$H(e^{j\\omega})$: ganho $3$ em $|\\omega|<\\pi/3$','$X_r(e^{j\\omega})=X(e^{j\\omega})$: altura $8$']},
      svg:v=>{
      /* N = 3: the filter comes in, removes the copies k = 1, 2 and lifts the
         baseband from 8/3 to 8 */
      const f=v?v.frame:0, N=3, u1=cl(f), u2=cl(f-1), ws=2*PI/N;
      const a=s6AX({yr:[-0.6,14],ylabel:'\\text{espectros}',yticksOverride:[0,8/3,8],
        ytickfmt:y=>y<1e-9?'0':(y>7?'8':'8/3')});
      fade(a,1-u2,()=>{ for(const k of [1,2]) a.curve(w=>s6tri(w,k*ws,S6W,S6PK/N),{color:C.mid,n:2400}); });
      const pk=S6PK/N+(S6PK-S6PK/N)*u2;
      fade(a,1-u2,()=>a.curve(w=>s6tri(w,0,S6W,pk),{color:C.in,n:2400}));
      fade(a,u2,()=>a.curve(w=>s6tri(w,0,S6W,pk),{color:C.out,n:2400}));
      fade(a,u1,()=>{ s6band(a,PI/N,N); a.note(PI/N,N,'N='+N,{tex:true,anchor:'start',dx:6,dy:-6,color:C.h,fs:14}); });
      s6Period(a,11.2);
      return a.svg(); },
      caption:'Aqui $N=3$. Clique em Próximo: o passa-baixas mantém $|\\omega|<\\pi/3$ em cada período, remove as cópias, e seu ganho $3$ restaura a altura $8$.'},
    {t:'legend', items:[['in','$k=0$'],['mid','$k\\neq0$'],['h','$H(e^{j\\omega})$',true],['out','$X_r(e^{j\\omega})$']]}
  ], right:[
    {t:'eq', tex:'H(e^{j\\omega})=\\begin{cases}N, & |\\omega|<\\omega_c\\\\ 0, & \\omega_c<|\\omega|\\le\\pi\\end{cases},\\qquad\\omega_M<\\omega_c<\\omega_s-\\omega_M',
      label:'O filtro de recuperação',
      note:'Ele se repete a cada $2\\pi$, como toda resposta em frequência de tempo discreto. Sem aliasing, $\\omega_c=\\pi/N=\\omega_s/2$ sempre fica nesse intervalo.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'ok', head:'Por que o ganho é $N$', html:'Cada cópia carrega o fator $1/N$. O ganho $N$ o desfaz, então $X_r(e^{j\\omega})=X(e^{j\\omega})$ e $x_r[n]=x[n]$ para todo $n$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'A sequência de referência, $\\omega_M=\\pi/4$, é amostrada com $N=2$.<div class="nsep"></div>Qual frequência de corte a recupera?',
        ask:{key:'m7-dtsamp-rec', choices:['$\\omega_c=\\pi/2$','$\\omega_c=\\pi/8$','$\\omega_c=7\\pi/8$'], answer:0,
          why:'É preciso $\\pi/4<\\omega_c<\\pi-\\pi/4=3\\pi/4$, e só $\\pi/2$ fica nesse intervalo.'}}]}
  ]}
]},

/* ------------------------------------------------------------------ decimation */
{ id:'m7-decim', module:'M7', nav:'Dizimação', title:'Dizimação', src:'—',
  objective:'Formar a sequência dizimada mantendo cada N-ésimo valor da sequência amostrada e fechando as lacunas.',
  keywords:'dizimação redução da taxa de amostragem downsampling x_b[n] = x_p[nN] = x[nN] manter cada N-ésima amostra descartar zeros taxa cai por N',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Dizimação', src:'—'},
  {t:'title', text:'Dizimação'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$x[n]$','$x_p[n]$: zeros entre as amostras','$x_b[n]=x_p[nN]$: os zeros removidos']},
      svg:v=>{
      /* N = 3: frame 1 zeros the values between the marks; frame 2 moves the
         sample at n = 3m to n = m and lets the zeros go */
      const f=v?v.frame:0, N=3, u1=cl(f), u2=cl(f-1);
      const on = n => ((n%N)+N)%N===0;
      const a=AX({h:340,xr:[-12.6,12.6],yr:[-0.2,1.45],xlabel:'n',
        ylabel:f<0.5?'x[n]':(f<1.5?'x_p[n]':'x_b[n]'),yticksOverride:[0,0.5,1],xticksOverride:[-12,-9,-6,-3,0,3,6,9,12]});
      fade(a,1-u2,()=>s6stems(a,n=>on(n)?NaN:s6x(n)*(1-u1),-12,12,u1>0.98?C.mid:C.in));
      const col=u2>0.5?C.out:(u1>0.5?C.mid:C.in);
      s6stems(a,n=>on(n)?s6x(n):NaN,-12,12,col,n=>n*(1-u2)+(n/N)*u2);
      return a.svg(); },
      caption:'A sequência de referência, com $N=3$. Clique em Próximo: os valores entre as marcas viram zero, depois os zeros são removidos e as amostras mantidas se juntam.'},
    {t:'legend', items:[['in','$x[n]$'],['mid','$x_p[n]$'],['out','$x_b[n]$']]}
  ], right:[
    {t:'eq', tex:'x_b[n]=x_p[nN]=x[nN]', label:'Dizimação por $N$',
      note:'Mantenha cada $N$-ésimo valor e feche as lacunas. Os zeros de $x_p[n]$ não carregam nada, então armazená-los desperdiça memória.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'warn', head:'Redução da taxa de amostragem', html:'Se $x[n]$ contém amostras de $x(t)$ tomadas a cada $T$, então $x_b[n]$ contém amostras tomadas a cada $NT$. A taxa de amostragem cai pelo fator $N$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x[n]=n$ para $0\\le n\\le11$, e $N=4$.<div class="nsep"></div>Quanto vale $x_b[2]$?',
        ask:{key:'m7-decim', choices:['$8$','$2$','$6$'], answer:0,
          why:'$x_b[2]=x[2\\cdot4]=x[8]=8$.'}}]}
  ]}
]},

{ id:'m7-decim-b', module:'M7', nav:'Dizimação · o espectro', title:'A Dizimação Expande o Espectro', src:'—',
  objective:'Deduzir X_b(e^{jw}) = X_p(e^{jw/N}) por uma mudança de índice e ver o espectro amostrado se expandir por N.',
  keywords:'espectro da dizimação expansão X_b(e^{jw}) = X_p(e^{jw/N}) mudança de índice n = kN borda da banda N omega_M período 2 pi',
  slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Dizimação', src:'—'},
  {t:'title', text:'A Dizimação Expande o Espectro'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$X_p(e^{j\\omega})$ com $N=3$','$X_b(e^{j\\omega})=X_p(e^{j\\omega/3})$: expandido por $3$']},
      svg:v=>{
      /* the frequency axis of X_p is stretched from 1 to N as the frame runs */
      const f=v?v.frame:0, N=3, s=1+(N-1)*cl(f);
      const a=s6AX({h:320,yr:[-0.2,4.3],ylabel:f<0.5?'X_p(e^{j\\omega})':'X_b(e^{j\\omega})',yticksOverride:[0,8/3],
        ytickfmt:y=>y<1e-9?'0':'8/3'});
      s6Copies(a,N,S6W,S6PK,s);
      s6Period(a,3.3);
      return a.svg(); },
      caption:'Clique em Próximo para dizimar a sequência de referência por $N=3$. As cópias em $2\\pi/3$ e $4\\pi/3$ vão para $2\\pi$ e $4\\pi$; a banda $\\pi/4$ se alarga para $3\\pi/4$.'},
    {t:'legend', items:[['in','$k=0$'],['mid','$k=1,2$']]}
  ], right:[
    {t:'eq', tex:'X_b(e^{j\\omega})=\\sum_{k}x_b[k]\\,e^{-j\\omega k}=\\sum_{k}x_p[kN]\\,e^{-j\\omega k}',
      label:'Passo 1 · A definição',
      note:'Substitua $x_b[k]=x_p[kN]$ na definição.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\sum_{k}x_p[kN]\\,e^{-j(\\omega/N)kN}=\\sum_{n}x_p[n]\\,e^{-j(\\omega/N)n}',
        label:'Passo 2 · Faça $n=kN$',
        note:'$\\omega k=(\\omega/N)(kN)$; os outros termos de $x_p[n]$ são nulos.'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', key:true, tex:'X_b(e^{j\\omega})=X_p\\bigl(e^{j\\omega/N}\\bigr)', label:'A dizimação expande o espectro',
        note:'Uma borda da banda $\\omega_M$ vai para $N\\omega_M$; o período continua $2\\pi$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'A sequência de referência, $\\omega_M=\\pi/4$, é dizimada com $N=2$.<div class="nsep"></div>Onde fica a borda da banda de $X_b(e^{j\\omega})$?',
        ask:{key:'m7-decim-b', choices:['$\\pi/2$','$\\pi/8$','$\\pi/4$'], answer:0,
          why:'$N\\omega_M=2\\cdot\\pi/4=\\pi/2$.'}}]}
  ]}
]},

{ id:'m7-decim-c', module:'M7', nav:'Dizimação · o pré-filtro', title:'Filtre Antes de Dizimar', src:'—',
  objective:'Ver e ouvir por que uma sequência passa por um filtro passa-baixas em pi/N antes de ser dizimada.',
  keywords:'dizimação pré-filtro anti-aliasing passa-baixas pi/N mistura de tons 500 Hz 3 kHz 8 kHz aliasing 1 kHz som ouvir',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Dizimação', src:'—'},
  {t:'title', text:'Filtre Antes de Dizimar'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$X(e^{j\\omega})$','$\\downarrow2$ sem filtro','passa-baixas primeiro, depois $\\downarrow2$']},
      listen:{items:[
        {label:'Tocar $x[n]$', sound:()=>({f:t=>s6cos(500)(t)+s6cos(3000)(t), dur:1.2})},
        {label:'Sem filtro', sound:()=>({f:t=>s6cos(500)(t)+s6cos(1000)(t), dur:1.2})},
        {label:'Filtrado', sound:()=>({f:s6cos(500), dur:1.2})}]},
      svg:v=>{
      /* frame 1 stretches every line by 2 and lets the copies shifted by 2 pi
         fade in; the 3 pi/4 line turns red, since 3 pi/2 is -pi/2 in the next
         period. Frame 2 removes it, as the low-pass would before the sampler. */
      const f=v?v.frame:0, u=cl(f), g=cl(f-1), s=1+u;
      const a=s6AX({h:300,yr:[-0.3,2.4],ylabel:f<0.5?'X(e^{j\\omega})':'X_b(e^{j\\omega})',yticksOverride:[]});
      fade(a,1-u,()=>s6band(a,PI/2,1.3));
      const put=(w0,col,op)=>fade(a,op,()=>{ for(let m=-4;m<=4;m++) for(const sg of [1,-1]){
        const p0=sg*w0+2*PI*m, p=p0*s;
        if(Math.abs(p)<=3*PI+1e-9) a.impulse(p,1,{color:col,label:false});
        /* the copy of the decimator, one period of the input to the side */
        const q=(p0+PI)*s; if(u>0.02 && Math.abs(q)<=3*PI+1e-9) fade(a,u,()=>a.impulse(q,1,{color:col,label:false})); } });
      put(S6W1,C.in,1-g); put(S6W1,C.out,g);
      put(S6W2,C.in,1-u); put(S6W2,C.err,u*(1-g));
      s6Period(a,1.95);
      return a.svg(); },
      caption:'$500$ Hz e $3$ kHz a $8$ kHz: $x[n]=\\cos(\\pi n/8)+\\cos(3\\pi n/4)$. Clique em Próximo para dizimar por $2$; cada botão toca na sua própria taxa.'},
    {t:'legend', items:[['in','tons de $x[n]$'],['err','tom dobrado de $3$ kHz'],['out','após o filtro'],['h','$|\\omega|<\\pi/2$',true]]}
  ], right:[
    {t:'eq', tex:'x[n]\\to\\boxed{H_d(e^{j\\omega})}\\to\\boxed{\\downarrow N}\\to x_b[n],\\qquad H_d=\\begin{cases}1, & |\\omega|<\\pi/N\\\\ 0, & \\text{caso contrário}\\end{cases}',
      label:'Dizimar com pré-filtro',
      note:'Depois do passa-baixas, a borda da banda fica no máximo em $\\pi/N$, então a expansão por $N$ a mantém dentro de $|\\omega|\\le\\pi$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'err', head:'O filtro vem primeiro', html:'Aqui $2\\cdot3\\pi/4=3\\pi/2$, que é $-\\pi/2$ no período seguinte: o tom de $3$ kHz é ouvido em $1$ kHz. Depois do dizimador, nenhum filtro consegue separá-lo do conteúdo desejado.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'A mesma mistura a $8$ kHz é dizimada com $N=4$ e sem filtro.<div class="nsep"></div>Qual tom mantém sua altura?',
        ask:{key:'m7-decim-c', choices:['$500$ Hz','$3$ kHz','nenhum dos dois'], answer:0,
          why:'A nova taxa é $2$ kHz. Só $500$ Hz fica dentro: $4\\cdot\\pi/8=\\pi/2<\\pi$, enquanto $4\\cdot3\\pi/4=3\\pi$.'}}]}
  ]}
]},

/* --------------------------------------------------------------- interpolation */
{ id:'m7-upsamp', module:'M7', nav:'Interpolação', title:'Interpolação: Zeros e Depois um Filtro', src:'—',
  objective:'Aumentar a taxa de uma sequência inserindo N - 1 zeros entre suas amostras e preenchendo-os com um filtro passa-baixas.',
  keywords:'interpolação upsampling aumento da taxa inserir zeros expansão no tempo x_(N)[n] passa-baixas preencher amostras mantidas y[kN] = x_b[k] taxa sobe por N',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Interpolação', src:'—'},
  {t:'title', text:'Interpolação: Zeros e Depois um Filtro'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$x_b[n]$: as amostras','$x_{(3)}[n]$: dois zeros em cada lacuna','$y[n]$: os zeros preenchidos']},
      svg:v=>{
      /* N = 3: frame 1 moves the sample at n = m out to n = 3m and puts zeros
         between; frame 2 grows each zero to the band-limited value */
      const f=v?v.frame:0, N=3, u1=cl(f), u2=cl(f-1);
      const on = n => ((n%N)+N)%N===0, y = n => s6x(n/N);
      const a=AX({h:340,xr:[-18.6,18.6],yr:[-0.2,1.45],xlabel:'n',
        ylabel:f<0.5?'x_b[n]':(f<1.5?'x_{(3)}[n]':'y[n]'),yticksOverride:[0,0.5,1],xticksOverride:[-18,-12,-6,0,6,12,18]});
      if(u1>0.98) s6stems(a,n=>on(n)?NaN:y(n)*u2,-18,18,u2>0.02?C.out:C.mid,null,3.6);
      s6stems(a,n=>s6x(n),-6,6,u1>0.5?C.mid:C.in,n=>n*(1+(N-1)*u1),4.6);
      return a.svg(); },
      caption:'As amostras $x_b[n]=\\bigl(\\sin(\\pi n/8)/(\\pi n/8)\\bigr)^{2}$ e $N=3$. Clique em Próximo: dois zeros entram em cada lacuna, e o passa-baixas os preenche. As amostras mantidas não se movem.'},
    {t:'legend', items:[['in','$x_b[n]$'],['mid','$x_{(3)}[n]$'],['out','novos valores de $y[n]$']]}
  ], right:[
    {t:'eq', tex:'x_{(N)}[n]=\\begin{cases}x_b[n/N], & n=0,\\pm N,\\pm2N,\\dots\\\\ 0, & \\text{caso contrário}\\end{cases}',
      label:'Passo 1 · Insira $N-1$ zeros',
      note:'Esta é a {{sym:expan|expansão no tempo}} do Módulo 6, com a transformada $X_b\\bigl(e^{jN\\omega}\\bigr)$.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'y[n]=\\bigl(x_{(N)}*h\\bigr)[n],\\qquad H(e^{j\\omega})=\\begin{cases}N, & |\\omega|<\\pi/N\\\\ 0, & \\pi/N<|\\omega|\\le\\pi\\end{cases}',
        label:'Passo 2 · Filtre',
        note:'O passa-baixas preenche cada zero. Sua resposta ao impulso vale $1$ em $n=0$ e $0$ nos outros múltiplos de $N$, então $y[kN]=x_b[k]$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'Uma sequência é interpolada com $N=4$.<div class="nsep"></div>Quantos zeros entram entre duas amostras vizinhas?',
        ask:{key:'m7-upsamp', choices:['$3$','$4$','$1$'], answer:0,
          why:'$N-1=3$ zeros preenchem cada lacuna, então a taxa fica multiplicada por $4$.'}}]}
  ]}
]},

{ id:'m7-upsamp-b', module:'M7', nav:'Interpolação · imagens', title:'Imagens, e o Filtro que as Remove', src:'—',
  objective:'Ver e ouvir as imagens que a inserção de zeros cria e removê-las com um filtro passa-baixas de ganho N e frequência de corte pi/N.',
  keywords:'interpolação imagens X(e^{jNw}) período 2 pi/N espectro comprimido passa-baixas ganho N frequência de corte pi/N tom 500 Hz 3.5 kHz som',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Interpolação', src:'—'},
  {t:'title', text:'Imagens, e o Filtro que as Remove'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$X_b(e^{j\\omega})$','$X_b(e^{j2\\omega})$: imagens','o passa-baixas, ganho $2$']},
      listen:{items:[
        {label:'Tocar $x_b[n]$', sound:()=>({f:s6cos(500), dur:1.2})},
        {label:'Com zeros', sound:()=>({f:t=>0.5*s6cos(500)(t)+0.5*s6cos(3500)(t), dur:1.2})},
        {label:'Filtrado', sound:()=>({f:s6cos(500), dur:1.2})}]},
      svg:v=>{
      /* frame 1 compresses the axis by 2: a line at pi/4 + 2 pi m moves to
         pi/8 + pi m, and the ones with m odd are images. Frame 2 brings in the
         filter, removes the images and doubles what is kept. */
      const f=v?v.frame:0, u=cl(f), g=cl(f-1), s=1+u;
      const a=s6AX({h:300,yr:[-0.3,3.3],ylabel:f<0.5?'X_b(e^{j\\omega})':'X_{(2)}(e^{j\\omega})',yticksOverride:[]});
      fade(a,g,()=>s6band(a,PI/2,2));
      for(let m=-5;m<=5;m++) for(const sg of [1,-1]){
        const p=(sg*PI/4+2*PI*m)/s; if(Math.abs(p)>3*PI+1e-9) continue;
        const img=Math.abs(m)%2===1, h=1/s;
        if(img){ fade(a,1-u,()=>a.impulse(p,h,{color:C.in,label:false}));
                 fade(a,u*(1-g),()=>a.impulse(p,h,{color:C.err,label:false})); }
        else { fade(a,1-g,()=>a.impulse(p,h,{color:C.in,label:false}));
               fade(a,g,()=>a.impulse(p,h*(1+g),{color:C.out,label:false})); }
      }
      s6Period(a,2.45);
      return a.svg(); },
      caption:'$500$ Hz a $4$ kHz, $x_b[n]=\\cos(\\pi n/4)$, interpolado por $N=2$. As imagens em $\\pm7\\pi/8$ soam como um assobio de $3.5$ kHz.'},
    {t:'legend', items:[['in','$x_b[n]$'],['err','imagem'],['out','mantido'],['h','$H(e^{j\\omega})$',true]]}
  ], right:[
    {t:'eq', tex:'x_{(N)}[n]\\;\\longleftrightarrow\\;X_b\\bigl(e^{jN\\omega}\\bigr),\\qquad\\text{período }\\frac{2\\pi}{N}',
      label:'As imagens',
      note:'Um período de $2\\pi$ agora contém $N$ cópias: a desejada em $\\omega=0$ e $N-1$ imagens centradas em $2\\pi k/N$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'ok', head:'O filtro', html:'Um passa-baixas de ganho $N$ e frequência de corte $\\pi/N$ mantém a cópia em $\\omega=0$ e remove as imagens. O ganho mantém as amostras antigas em seus valores.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x_b[n]=\\cos(\\pi n/4)$ é interpolada com $N=4$ e sem filtro.<div class="nsep"></div>Quantas cópias do tom um período de $2\\pi$ contém?',
        ask:{key:'m7-upsamp-b', choices:['$4$','$1$','$2$'], answer:0,
          why:'O espectro se repete a cada $2\\pi/4$, então um período contém a cópia desejada e $3$ imagens.'}}]}
  ]}
]},

/* ------------------------------------------------------------ rational factor */
{ id:'m7-rational', module:'M7', nav:'Mudança de taxa por L/M', title:'Mudança de Taxa por $L/M$', src:'—',
  objective:'Mudar a taxa de uma sequência por um fator racional: aumentar por L, um filtro passa-baixas, reduzir por M.',
  keywords:'mudança de taxa racional L/M upsampling filtro downsampling 48 kHz 44.1 kHz 147/160 máximo divisor comum 300 frequência de corte min pi/L pi/M',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Mudança de taxa', src:'—'},
  {t:'title', text:'Mudança de Taxa por $L/M$'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$x[n]$: uma amostra por unidade','$\\uparrow3$: dois zeros em cada lacuna','o passa-baixas preenche as lacunas','$\\downarrow2$: mantém uma a cada duas']},
      svg:v=>{
      /* L = 3, M = 2 on one time axis measured in units of the old sample
         spacing: x[n] = cos(pi n/5) at t = n, the fine sequence at t = n/3,
         the output y[m] = cos(2 pi m/15) at t = 2m/3 */
      const f=v?v.frame:0, u1=cl(f), u2=cl(f-1), u3=cl(f-2);
      const a=AX({h:340,xr:[-0.4,10.4],yr:[-1.35,2.3],xlabel:'t/T',ylabel:f<2.5?'\\text{amostras}':'y[m]',
        yticksOverride:[-1,0,1],xticksOverride:[0,2,4,6,8,10]});
      a.curve(t=>Math.cos(PI*t/5),{color:C.in,width:1.3,dash:'5 5',n:800});
      const fine = D(i=>i,0,30);
      /* the new points: zero after the insertion, filled by the filter */
      fade(a,u1,()=>{ const keepOut=i=>i%2===0;
        fine.forEach(([i])=>{ if(i%3===0) return;
          const val=Math.cos(PI*i/15)*u2, col=u3>0.5?(keepOut(i)?C.out:C.mid):C.mid, op=u3>0 && !keepOut(i) ? 1-u3 : 1;
          fade(a,op,()=>a.stem([[i/3,val]],{color:col,r:3.8})); }); });
      /* the old samples: they stay, and those at even i are kept by the down-sampler */
      fine.forEach(([i])=>{ if(i%3) return;
        const col=u3>0.5?(i%2===0?C.out:C.mid):(u1>0.5?C.mid:C.in), op=u3>0 && i%2 ? 1-u3 : 1;
        fade(a,op,()=>a.stem([[i/3,Math.cos(PI*i/15)]],{color:col,r:4.4})); });
      return a.svg(); },
      caption:'$x[n]=\\cos(\\pi n/5)$ está sobre a curva tracejada, e $L/M=3/2$. Clique em Próximo: aumente por $3$, preencha e então mantenha um valor a cada dois. A saída tem $3$ amostras a cada $2$ unidades de tempo.'},
    {t:'legend', items:[['in','$x[n]$'],['mid','após $\\uparrow3$ e o filtro'],['out','$y[m]$']]}
  ], right:[
    {t:'eq', tex:'x[n]\\to\\boxed{\\uparrow L}\\to\\boxed{H,\\ \\text{ganho }L,\\ \\omega_c=\\min\\bigl(\\tfrac{\\pi}{L},\\tfrac{\\pi}{M}\\bigr)}\\to\\boxed{\\downarrow M}\\to y[m]',
      label:'Aumente por $L$, filtre, reduza por $M$',
      note:'A taxa muda por $L/M$. Um único filtro faz os dois trabalhos: remove as imagens de $\\uparrow L$ e evita o aliasing de $\\downarrow M$.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\frac{44100}{48000}=\\frac{44100/300}{48000/300}=\\frac{147}{160}\\;\\Longrightarrow\\;L=147,\\;M=160',
        label:'De $48$ kHz para $44.1$ kHz',
        note:'$300$ é o máximo divisor comum. O filtro roda a $48\\cdot147=7056$ kHz com frequência de corte $\\pi/160$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'Uma gravação de $44.1$ kHz é convertida para $48$ kHz.<div class="nsep"></div>Que razão $L/M$ ela usa?',
        ask:{key:'m7-rational', choices:['$160/147$','$147/160$','$48/44$'], answer:0,
          why:'A taxa sobe por $48000/44100=160/147$: aumenta por $160$ e reduz por $147$.'}}]}
  ]}
]},

/* ============================================================ closing the section */
realGallery({ id:'m7-real-rate', nav:'Mudanças de taxa ao nosso redor',
  title:'Mudanças de Taxa ao Nosso Redor', eyebrow:'Módulo 7 · Dizimação e interpolação', src:'—',
  objective:'Reconhecer aparelhos do dia a dia que reduzem ou aumentam a taxa de uma sequência, cada um com seu filtro.',
  keywords:'exemplos reamostragem de áudio 48 kHz 44.1 kHz miniatura foto pixels câmera lenta interpolação de quadros registrador de dados uma leitura a cada dez média',
  figs:[
    [()=>{ const a=P.Axes(EXO({xr:[-0.02,1.02],yr:[-1.3,2.3],xlabel:'t\\;(\\text{ms})',ylabel:'v\\;(\\text{V})',xticksOverride:[0,0.25,0.5,0.75,1],yticksOverride:[-1,0,1]}));
      a.curve(t=>Math.cos(2*PI*t),{color:C.in,width:1.6,dash:'7 5',n:600});
      a.stem(D(n=>Math.cos(2*PI*1000*n/44100),0,44).map(p=>[p[0]*1000/44100,p[1]]),{color:C.out,r:2.6,showZero:true});
      return a.svg(); }, 'Um tom de $1$ kHz levado para $44.1$ kHz: $v[n]=\\cos(2\\pi\\cdot1000\\,n/44100)$ V.',
      [['in','$v(t)$',true],['out','$v[n]$']]],
    [()=>{ const b=x=>0.5+0.25*Math.cos(2*PI*x/32)+0.15*Math.cos(2*PI*x/3);
      const a=P.Axes(EXO({xr:[-0.8,32.8],yr:[-0.05,1.5],xlabel:'x\\;(\\text{pixel})',ylabel:'b\\;(\\text{norm.})',xticksOverride:[0,8,16,24,32],yticksOverride:[0,0.5,1]}));
      a.stem(D(i=>b(i),0,31),{color:C.in,r:2.2,width:1.3});
      a.stem(D(m=>(b(4*m)+b(4*m+1)+b(4*m+2)+b(4*m+3))/4,0,7).map(p=>[4*p[0]+1.5,p[1]]),{color:C.out,r:4,width:2.4});
      return a.svg(); }, 'Um pixel da miniatura é a média de quatro: $b_t[m]=\\tfrac14\\sum_{i=0}^{3}b[4m+i]$.',
      [['in','$b[x]$'],['out','$b_t[m]$']]],
    [()=>{ const h=t=>1.2-4.9*t*t;
      const a=P.Axes(EXO({xr:[-0.01,0.43],yr:[-0.1,1.85],xlabel:'t\\;(\\text{s})',ylabel:'h\\;(\\text{m})',xticksOverride:[0,0.1,0.2,0.3,0.4],yticksOverride:[0,0.5,1]}));
      a.stem(D(n=>h(n/120),0,48).filter(p=>p[0]%4).map(p=>[p[0]/120,p[1]]),{color:C.out,r:2.2,width:1.3});
      a.stem(D(n=>h(n/30),0,12).map(p=>[p[0]/30,p[1]]),{color:C.in,r:3.6});
      return a.svg(); }, 'Câmera lenta, de $30$ para $120$ quadros/s: $h[n]=1.2-4.9\\,(n/120)^{2}$ m.',
      [['in','filmado'],['out','gerado']]],
    [()=>{ const th=n=>1.2+0.8*Math.sin(2*PI*n/200)+0.5*Math.cos(2*PI*0.37*n);
      const a=P.Axes(EXO({xr:[-1.5,101.5],yr:[-0.3,3.5],xlabel:'t\\;(\\text{s})',ylabel:'\\theta\\;(^{\\circ}\\text{C})',xticksOverride:[0,20,40,60,80,100],yticksOverride:[0,1,2]}));
      a.stem(D(th,0,99),{color:C.in,r:1.5,width:0.9});
      a.stem(D(m=>{ let s=0; for(let i=0;i<10;i++) s+=th(10*m+i); return s/10; },0,9).map(p=>[10*p[0]+4.5,p[1]]),{color:C.out,r:4,width:2.4});
      return a.svg(); }, 'Um registrador guarda a média de dez leituras: $\\theta_{10}[m]=\\tfrac{1}{10}\\sum_{i=0}^{9}\\theta[10m+i]$.',
      [['in','$\\theta[n]$'],['out','$\\theta_{10}[m]$']]]
  ],
  notes:[
    {t:'note', kind:'def', head:'Uma operação, um filtro', html:'Cada aparelho muda a taxa de uma sequência: por $147/160$, $1/4$, $4$ e $1/10$. Cada um tem um passa-baixas ao lado: a média sobre as amostras descartadas, ou o preenchimento entre as novas. Aqui $\\theta$ é a elevação acima de $20^{\\circ}$C.'},
    {t:'note', kind:'warn', head:'Por que o filtro importa', html:'Sem a média, as listras finas da foto e a oscilação rápida da leitura voltariam como padrões falsos e grosseiros. Isso é aliasing, uma sequência de cada vez.'}
  ]}),

labScene({ id:'m7-lab-j6', lab:'J6', nav:'Dizimação e interpolação', title:'Dizimação e Interpolação', src:'—',
  objective:'Escolher uma sequência e um fator N, dizimá-la ou interpolá-la com o filtro ligado ou desligado, e ler a nova borda da banda e a conclusão.',
  keywords:'laboratório dizimar interpolar fator N filtro ligado desligado borda da banda aliasing imagens espectro período tempo sequência triângulo dois tons' }),

codeScene({ id:'m7-code-rate', nav:'Dizimação e interpolação', title:'Dizimação e Interpolação em Código', src:'—', eyebrow:'Dizimação e interpolação em código',
  objective:'Amostrar, dizimar, interpolar e mudar a taxa de uma sequência em MATLAB e em Python, e prever cada resultado antes de executar.',
  keywords:'código matlab python sequência amostrada dizimar pré-filtro aliasing interpolar imagens mudança de taxa racional 147/160 executar' }),

/* </m7-s6> */

/* <m7-s7> ============================================ 7.7 summary */

/* ============================================================ summary */
{ id:'m7-tables', module:'M7', nav:'Resumo de resultados', title:'Resumo dos Resultados de Amostragem', src:'pp. 80–88',
  objective:'Reunir os resultados de amostragem, reconstrução e aliasing do módulo para consulta.',
  keywords:'resumo tabela referência amostrador taxas espectro amostrado banda de guarda teorema nyquist amostragem passa-faixa filtro de reconstrução interpolação retentor de ordem zero retentor de primeira ordem aliasing chirp anti-aliasing banda de transição 44.1 kHz',
  budget:'A reference table of results in two columns, with one closing note.',
  slide:true, steps:1, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Referência', src:'pp. 80–88'},
  {t:'title', text:'Resumo dos Resultados de Amostragem'},
  {t:'cols', ratio:'c-6-6', left:[
    {t:'sub', text:'Amostragem e o teorema'},
    {t:'wex', rows:[
      ['Amostrador','$x_p(t)=x(t)\\sum_n\\delta(t-nT)=\\sum_nx(nT)\\,\\delta(t-nT)$'],
      ['Taxas','$\\omega_s=2\\pi/T$ em rad/s, $f_s=1/T$ em Hz, $\\omega_s=2\\pi f_s$'],
      ['Espectro amostrado','$X_p(j\\omega)=\\frac{1}{T}\\sum_kX\\bigl(j(\\omega-k\\omega_s)\\bigr)$ em qualquer taxa'],
      ['Banda de guarda','$\\omega_s-2\\omega_M$: positiva, nula na taxa de Nyquist, negativa quando as cópias se sobrepõem'],
      ['Teorema da amostragem','$X(j\\omega)=0$ para $|\\omega|>\\omega_M$ e $\\omega_s>2\\omega_M$: as amostras $x(nT)$ determinam $x(t)$'],
      ['Taxa de Nyquist','$2\\omega_M$ rad/s; a taxa deve ficar estritamente acima dela'],
      ['Amostragem passa-faixa','$\\omega_L<|\\omega|<\\omega_L+B$ com $\\omega_L$ múltiplo inteiro de $B$: as cópias se encaixam em $\\omega_s=2B$']
    ]}
  ], right:[
    {t:'sub', text:'Reconstrução e aliasing'},
    {t:'wex', rows:[
      ['Filtro ideal','$H_r(j\\omega)=T$ para $|\\omega|<\\omega_c$, $0$ para $|\\omega|>\\omega_c$, com $\\omega_M<\\omega_c<\\omega_s-\\omega_M$'],
      ['Interpolação','$x_r(t)=\\sum_nx(nT)\\,\\frac{T\\sin(\\omega_c(t-nT))}{\\pi(t-nT)}$'],
      ['Retentor de ordem zero','$H_0(j\\omega)=e^{-j\\omega T/2}\\,\\frac{2\\sin(\\omega T/2)}{\\omega}$, com $H_0(j0)=T$'],
      ['Retentor de primeira ordem','$H_1(j\\omega)=\\frac{1}{T}\\bigl[\\frac{\\sin(\\omega T/2)}{\\omega/2}\\bigr]^{2}$, com $H_1(j0)=T$'],
      ['Aliasing de um cosseno','$\\frac{\\omega_s}{2}<\\omega_0<\\omega_s$ e $\\omega_c=\\frac{\\omega_s}{2}$: $x_r(t)=\\cos\\bigl((\\omega_s-\\omega_0)t\\bigr)$'],
      ['Chirp','$\\cos\\phi(t)$: frequência $f=\\frac{1}{2\\pi}\\frac{d\\phi}{dt}$ em cada instante, ouvida no dobramento $|f-kf_s|<f_s/2$'],
      ['Anti-aliasing','Um passa-baixas com frequência de corte $\\omega_s/2$, colocado antes do amostrador'],
      ['Banda de transição','Um filtro real que passa $|f|<f_M$ e rejeita acima de $f_M+\\Delta$ exige $f_s\\ge2(f_M+\\Delta)$']
    ]}
  ]},
  {t:'reveal', at:1, items:[
    {t:'note', kind:'warn', head:'Linhas com condição', html:'O <b>teorema</b> exige um $x(t)$ de banda limitada, e um sinal de duração finita nunca é. Com $\\omega_c=\\pi/T$, o núcleo da <b>interpolação</b> é $\\operatorname{sinc}(\\pi t/T)$, onde $\\operatorname{sinc}(\\theta)=\\sin\\theta/\\theta$.'}]}
]},

{ id:'m7-tables-b', module:'M7', nav:'Resumo de resultados · tempo discreto', title:'Resumo dos Resultados em Tempo Discreto', src:'—',
  objective:'Reunir os resultados sobre o processamento de amostras e a mudança de taxa de uma sequência para consulta.',
  keywords:'resumo tabela referência conversor C/D D/C mapeamento de frequência Omega = omega T rad/amostra sistema equivalente corte digital diferenciador atraso de meia amostra quantização passo SNR 6 dB por bit amostragem de uma sequência dizimação pré-filtro interpolação imagens mudança de taxa L/M',
  budget:'A reference table of results in two columns, with one closing note.',
  slide:true, steps:1, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Referência', src:'—'},
  {t:'title', text:'Resumo dos Resultados em Tempo Discreto'},
  {t:'cols', ratio:'c-6-6', left:[
    {t:'sub', text:'Processamento das amostras'},
    {t:'wex', rows:[
      ['Conversores','$x_d[n]=x_c(nT)$ no C/D, $y_c(nT)=y_d[n]$ no D/C'],
      ['Mapeamento de frequência','$\\Omega=\\omega T$ em rad/amostra, então $\\omega_s$ cai em $2\\pi$'],
      ['Espectro de $x_d[n]$','$X_d(e^{j\\Omega})=\\frac{1}{T}\\sum_kX_c\\bigl(j\\,\\frac{\\Omega-2\\pi k}{T}\\bigr)$'],
      ['Sistema equivalente','$H_{\\text{eff}}(j\\omega)=H_d(e^{j\\omega T})$ para $|\\omega|<\\omega_s/2$, $0$ acima'],
      ['Corte digital','$f_c=\\frac{\\Omega_c}{2\\pi}f_s$ em Hz: muda com $f_s$'],
      ['Diferenciador','$H_d(e^{j\\Omega})=j\\Omega/T$ para $|\\Omega|<\\pi$'],
      ['Atraso de meia amostra','$H_d(e^{j\\Omega})=e^{-j\\Omega/2}$, $h[n]=\\frac{\\sin(\\pi(n-1/2))}{\\pi(n-1/2)}$'],
      ['Quantização','$B$ bits de $-1$ a $1$: $\\Delta=2/2^{B}$, $|e[n]|\\le\\Delta/2$, potência do ruído $\\Delta^{2}/12$'],
      ['Relação sinal-ruído','$\\text{SNR}\\approx6.02B+1.76$ dB para uma senoide em fundo de escala']
    ]}
  ], right:[
    {t:'sub', text:'Mudança da taxa de uma sequência'},
    {t:'wex', rows:[
      ['Amostragem','$x_p[n]=x[n]\\sum_k\\delta[n-kN]$: $x[n]$ em $n=kN$, $0$ nos demais pontos'],
      ['Seu espectro','$X_p(e^{j\\omega})=\\frac{1}{N}\\sum_{k=0}^{N-1}X\\bigl(e^{j(\\omega-k\\omega_s)}\\bigr)$, $\\omega_s=2\\pi/N$'],
      ['Sem aliasing','$\\omega_M<\\pi/N$, isto é, $\\omega_s>2\\omega_M$'],
      ['Recuperação','Um passa-baixas de ganho $N$ com $\\omega_M<\\omega_c<\\omega_s-\\omega_M$'],
      ['Dizimação','$x_b[n]=x[nN]$ e $X_b(e^{j\\omega})=X_p(e^{j\\omega/N})$'],
      ['Pré-filtro','Um passa-baixas com frequência de corte $\\pi/N$, colocado antes de $\\downarrow N$'],
      ['Interpolação','$N-1$ zeros dão $X_b(e^{jN\\omega})$; depois, um passa-baixas de ganho $N$ e frequência de corte $\\pi/N$'],
      ['Taxa $L/M$','$\\uparrow L$, um passa-baixas de ganho $L$ e frequência de corte $\\min(\\pi/L,\\pi/M)$, depois $\\downarrow M$']
    ]}
  ]},
  {t:'reveal', at:1, items:[
    {t:'note', kind:'warn', head:'Leia a variável de frequência', html:'À esquerda, $\\omega$ está em rad/s e $\\Omega$ em rad/amostra; o <b>sistema equivalente</b> exige uma entrada de banda limitada e $\\omega_s>2\\omega_M$. À direita, $\\omega$ é a frequência de uma sequência, em rad/amostra, e todo espectro se repete a cada $2\\pi$.'}]}
]},

{ id:'m7-quick', module:'M7', nav:'Verificação rápida', title:'Verificação rápida', src:'pp. 80–88',
  objective:'Verificar as ideias do módulo com doze previsões curtas, duas de cada seção de ensino.',
  keywords:'verificação rápida prever frequência de amostragem hertz rad/s altura da cópia 1/T taxa de nyquist fronteira frequência de corte retentor de ordem zero aliasing roda corte digital hertz bits SNR dizimação borda da banda mudança de taxa L/M passa-baixas',
  budget:'A set of twelve prediction cards; the questions carry no figure.',
  slide:true, steps:0, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Verificação rápida', src:'pp. 80–88'},
  {t:'title', text:'Verificação Rápida'},
  {t:'grid', cols:4, gap:'22px 20px', style:'flex:1;grid-auto-rows:1fr;padding-bottom:8px', items:[
    [{t:'note', kind:'def', head:'Unidades', html:'$T=0.1$ ms. Em hertz, a frequência de amostragem $f_s$ é',
      ask:{key:'m7-qc0', choices:['$20000\\pi$','$10000$','$1000$'], answer:1,
        why:'$f_s=1/T$ em hertz.'}}],
    [{t:'note', kind:'def', head:'Altura da cópia', html:'$X(j\\omega)$ tem pico $1$ e $T=0.2$ s. Cada cópia em $X_p(j\\omega)$ tem pico',
      ask:{key:'m7-qc1', choices:['$0.2$','$1$','$5$'], answer:2,
        why:'Cada cópia é escalada por $1/T$.'}}],
    [{t:'note', kind:'def', head:'Taxa de Nyquist', html:'Em rad/s, a taxa de Nyquist de $\\cos(300\\pi t)+\\cos(700\\pi t)$ é',
      ask:{key:'m7-qc2', choices:['$1000\\pi$','$1400\\pi$','$700\\pi$'], answer:1,
        why:'O dobro de $700\\pi$.'}}],
    [{t:'note', kind:'def', head:'Fronteira', html:'$\\sin(50\\pi t)$ é amostrado exatamente em $\\omega_s=100\\pi$ rad/s. Cada amostra vale',
      ask:{key:'m7-qc3', choices:['$0$','$1$','$\\pm1$ alternadamente'], answer:0,
        why:'Cada amostra é $\\sin(\\pi n)=0$.'}}],
    [{t:'note', kind:'def', head:'Frequência de corte', html:'$\\omega_M=3\\pi$ e $\\omega_s=10\\pi$ rad/s. Uma frequência de corte $\\omega_c$ que funciona é',
      ask:{key:'m7-qc4', choices:['$2\\pi$','$5\\pi$','$8\\pi$'], answer:1,
        why:'É preciso $3\\pi<\\omega_c<7\\pi$.'}}],
    [{t:'note', kind:'def', head:'Retentor de ordem zero', html:'$T=1$ ms. Em rad/s, $|H_0(j\\omega)|$ se anula pela primeira vez em',
      ask:{key:'m7-qc5', choices:['$1000\\pi$','$1000$','$2000\\pi$'], answer:2,
        why:'O primeiro zero fica em $\\omega_s$.'}}],
    [{t:'note', kind:'def', head:'Aliasing', html:'$\\cos(10\\pi t)$, $\\omega_s=16\\pi$ rad/s, $\\omega_c=8\\pi$. A saída é $\\cos(\\omega t)$ com $\\omega=$',
      ask:{key:'m7-qc6', choices:['$10\\pi$','$6\\pi$','$26\\pi$'], answer:1,
        why:'$16\\pi-10\\pi=6\\pi<8\\pi$.'}}],
    [{t:'note', kind:'def', head:'Roda', html:'Uma roda gira a $23$ voltas/s, filmada a $24$ quadros/s. No filme, sua velocidade em voltas/s é',
      ask:{key:'m7-qc7', choices:['$23$','$1$','$-1$'], answer:2,
        why:'Ela gira para trás: $23-24$.'}}],
    [{t:'note', kind:'def', head:'Corte digital', html:'Um passa-baixas digital mantém $|\\Omega|<\\pi/3$ em $f_s=48$ kHz. Em kHz, sua frequência de corte é',
      ask:{key:'m7-qc8', choices:['$8$','$16$','$24$'], answer:0,
        why:'$f_c=\\tfrac{\\Omega_c}{2\\pi}f_s=\\tfrac16\\cdot48$ kHz.'}}],
    [{t:'note', kind:'def', head:'Bits', html:'Uma senoide em fundo de escala é arredondada para $B=10$ bits. Em dB, sua SNR é cerca de',
      ask:{key:'m7-qc9', choices:['$31$','$62$','$124$'], answer:1,
        why:'$6.02\\cdot10+1.76\\approx62$ dB.'}}],
    [{t:'note', kind:'def', head:'Dizimação', html:'A dizimação por $N=3$ leva a borda da banda $\\omega_M=\\pi/8$ de uma sequência para',
      ask:{key:'m7-qc10', choices:['$\\pi/24$','$\\pi/8$','$3\\pi/8$'], answer:2,
        why:'É $N\\omega_M$.'}}],
    [{t:'note', kind:'def', head:'Mudança de taxa', html:'$32$ kHz vira $48$ kHz com $L=3$, $M=2$. A frequência de corte do passa-baixas é',
      ask:{key:'m7-qc11', choices:['$\\pi/3$','$\\pi/2$','$2\\pi/3$'], answer:0,
        why:'É $\\min(\\pi/L,\\pi/M)$.'}}]
  ]}
]},

{ id:'m7-synth', module:'M7', nav:'Síntese do Módulo 7', title:'Módulo 7 — o que levar adiante', src:'pp. 80–88',
  dark:true, objective:'Consolidar o módulo e conduzir à síntese final do curso.',
  keywords:'síntese resumo módulo 7 amostragem trem de impulsos taxas replicação banda de guarda aliasing teorema reconstrução interpolação retentor de ordem zero retentor de primeira ordem processamento em tempo discreto sistema equivalente quantização bits dizimação interpolação mudança de taxa', steps:1, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Síntese', src:'pp. 80–88'},
  {t:'title', text:'Revisão do Módulo 7'},
  /* Twelve results as prompts, in the order of the module: the student
     answers each one, then opens the card. The sketch on each card is the
     picture to remember. */
  {t:'raw', html:()=>RECALL.deck('m7', [
    {q:'O que um amostrador ideal produz?', glyph:G7.samp,
     a:'$x_p(t)=\\sum_nx(nT)\\,\\delta(t-nT)$: um impulso em cada $nT$, com peso $x(nT)$. A taxa é $\\omega_s=2\\pi/T$ rad/s, ou $f_s=1/T$ Hz.'},
    {q:'O espectro das amostras', glyph:G7.copies,
     a:'$X_p(j\\omega)=\\frac{1}{T}\\sum_kX\\bigl(j(\\omega-k\\omega_s)\\bigr)$: uma cópia em cada múltiplo de $\\omega_s$, escalada por $1/T$, em qualquer taxa.'},
    {q:'A banda de guarda', glyph:G7.guard,
     a:'O intervalo $\\omega_s-2\\omega_M$ entre a banda base e a primeira cópia. Ele é positivo, nulo na taxa de Nyquist, ou negativo.'},
    {q:'O que é aliasing?', glyph:G7.alias,
     a:'Cópias vizinhas se sobrepõem, o que só ocorre quando $\\omega_s<2\\omega_M$. Nenhum filtro depois do amostrador o desfaz; um passa-baixas antes dele o evita.'},
    {q:'O teorema da amostragem', glyph:G7.theorem,
     a:'Se $X(j\\omega)=0$ para $|\\omega|>\\omega_M$ e $\\omega_s>2\\omega_M$, as amostras determinam $x(t)$. A igualdade não basta.'},
    {q:'Reconstrução ideal', glyph:G7.interp,
     a:'Um passa-baixas de ganho $T$ com $\\omega_M<\\omega_c<\\omega_s-\\omega_M$. No tempo, $x_r(t)=\\sum_nx(nT)\\,\\frac{T\\sin(\\omega_c(t-nT))}{\\pi(t-nT)}$.'},
    {q:'O retentor de ordem zero', glyph:G7.zoh,
     a:'Ele retém cada amostra por $T$. $H_0(j\\omega)=e^{-j\\omega T/2}\\,\\frac{2\\sin(\\omega T/2)}{\\omega}$ vale $T$ em $\\omega=0$, cai dentro da banda e vaza fora dela.'},
    {q:'O retentor de primeira ordem', glyph:G7.foh,
     a:'Ele liga as amostras por retas. $H_1(j\\omega)=\\frac{1}{T}\\bigl[\\frac{\\sin(\\omega T/2)}{\\omega/2}\\bigr]^{2}$ decai como $1/\\omega^{2}$, e a saída fica atrasada de $T$.'},
    {q:'Um cosseno amostrado devagar demais', glyph:G7.alcos,
     a:'Para $\\frac{\\omega_s}{2}<\\omega_0<\\omega_s$ e $\\omega_c=\\frac{\\omega_s}{2}$, $\\cos(\\omega_0t)$ volta como $\\cos\\bigl((\\omega_s-\\omega_0)t\\bigr)$. Uma roda num filme e listras numa grade de pixels seguem a mesma regra.'},
    {q:'Processando amostras com números', glyph:G7.dtproc,
     a:'Para uma entrada de banda limitada e $\\omega_s>2\\omega_M$, C/D, $H_d$ e D/C agem como $H_{\\text{eff}}(j\\omega)=H_d(e^{j\\omega T})$ para $|\\omega|<\\omega_s/2$, e $0$ acima.'},
    {q:'Arredondando para $B$ bits', glyph:G7.quant,
     a:'De $-1$ a $1$, o passo é $\\Delta=2/2^{B}$ e o erro é no máximo $\\Delta/2$. Uma senoide em fundo de escala obtém $\\text{SNR}\\approx6.02B+1.76$ dB.'},
    {q:'Mudando a taxa de uma sequência', glyph:G7.decim,
     a:'A dizimação mantém $x[nN]$ depois de um passa-baixas com frequência de corte $\\pi/N$. A interpolação insere $N-1$ zeros e depois aplica um passa-baixas de ganho $N$ e frequência de corte $\\pi/N$.'}
  ], {cols:2})},
  {t:'reveal', at:1, items:[
    {t:'note', kind:'ok', head:'Depois do Módulo 7', html:'<span style="color:var(--graphite)">A síntese final junta os sete módulos numa só cadeia: sinais, sistemas LIT e convolução, as transformadas, e a amostragem como ponte entre o tempo contínuo e o tempo discreto.</span>'}]}
]},

/* Five optional projects for students who want to try the module on their own
   computer. They carry no grade and no code: each card gives an aim, what it
   practises, a few steps and what to look for. The briefs state no numerical
   answer beyond ones checked in verify/. */
{ id:'m7-projects', module:'M7', nav:'Projetos para experimentar', title:'Projetos para Experimentar', src:'pp. 80–88',
  dark:true, objective:'Oferecer cinco projetos opcionais que mostram amostragem e aliasing no som, em imagens, em filmes e num conversor, e a quantização no som.',
  keywords:'projetos matlab python áudio reamostrar dizimar aliasing tom moiré listras câmera roda ventilador taxa de quadros retentor de ordem zero dac escada sinc interpolação quantização bits SNR 6 dB por bit',
  steps:0, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Projetos', src:'pp. 80–88'},
  {t:'title', text:'Projetos para Experimentar'},
  {t:'raw', html:()=>PROJECTS.deck('m7', [
    {title:'Ouvir um tom mudar de altura', glyph:G7.tone,
     aim:'Ouvir o aliasing: reduzir a taxa de amostragem de um tom e escutá-lo passar para outra altura.',
     learn:['Uma taxa de amostragem em Hz e sua metade, $f_s/2$.',
            'Por que um tom acima de $f_s/2$ volta abaixo dela.',
            'Ler uma altura num espectro.'],
     steps:['Gere um segundo de $\\cos(2\\pi\\cdot11000\\,t)$ a $48$ kHz.',
            'Mantenha uma amostra a cada três. A nova taxa é $16$ kHz.',
            'Toque as duas versões, cada uma na sua taxa, e trace a magnitude de suas FFTs.',
            'Repita com um tom de $6$ kHz.'],
     look:'O tom de $11$ kHz volta em $16-11=5$ kHz. O tom de $6$ kHz fica abaixo de $f_s/2=8$ kHz e mantém sua altura.'},
    {title:'Moiré de listras finas', glyph:G7.moire,
     aim:'Ver o aliasing espacial: registrar listras finas numa grade grossa e ver surgirem faixas largas.',
     learn:['Posição no lugar do tempo, ciclos/mm no lugar de Hz.',
            'A frequência dobrada de um padrão: $|f_s-f_0|$.',
            'Desfocar antes de amostrar, como filtro anti-aliasing.'],
     steps:['Fotografe uma camisa listrada ou uma tela fina, afastando-se até surgirem faixas largas.',
            'No computador, gere $s(x)=\\cos(2\\pi\\cdot19\\,x)$ com $x$ em mm, numa grade fina ao longo de $5$ mm.',
            'Mantenha um ponto a cada $0.05$ mm, isto é, $20$ amostras/mm, e trace-os.',
            'Calcule a média de $s(x)$ em cada célula de $0.05$ mm antes de manter um ponto, e trace de novo.'],
     look:'Os pontos mantidos traçam uma faixa por milímetro: $20-19=1$ ciclo/mm. Com a média antes, as faixas encolhem para cerca de $5\\,\\%$ de sua profundidade.'},
    {title:'Uma roda que gira para trás', glyph:G7.wheel,
     aim:'Filmar uma roda ou um ventilador girando e explicar o movimento que o vídeo mostra.',
     learn:['Uma câmera como amostrador com $T=1/f_s$.',
            'A rotação como um sinal de ângulo em função do tempo.',
            'Tomar o caminho mais curto entre um quadro e o seguinte.'],
     steps:['Cole uma tira de fita numa pá de ventilador ou numa roda de bicicleta e filme-a a $30$ quadros/s.',
            'Mude a velocidade devagar e anote quando a fita parece parar ou girar para trás.',
            'No computador, trace o ângulo da fita uma vez por quadro para $28$, $30$ e $32$ voltas/s.',
            'Reduza cada variação de ângulo a meia volta para um lado ou para o outro.'],
     look:'A $28$ voltas/s, a fita parece girar para trás a $2$ voltas/s. A $30$ voltas/s ela fica parada, e a $32$ voltas/s gira para a frente a $2$ voltas/s.'},
    {title:'Uma escada contra o ideal', glyph:G7.dac,
     aim:'Construir a saída de um conversor com retentor de ordem zero e compará-la com a reconstrução ideal.',
     learn:['O retentor de ordem zero como filtro com ganho $T$ em $\\omega=0$.',
            'A soma de interpolação com $\\operatorname{sinc}(\\theta)=\\sin\\theta/\\theta$.',
            'O erro de um retentor, medido como um número.'],
     steps:['Amostre $x(t)=\\cos(2\\pi t)$ a cada $T=0.1$ s, para $|n|\\le200$.',
            'Retenha cada amostra por $T$ numa grade fina de tempo para formar a escada.',
            'Forme $\\sum_nx(nT)\\operatorname{sinc}\\bigl(\\pi(t-nT)/T\\bigr)$ para $|t|\\le1$ s.',
            'Meça o erro RMS de cada um em relação a $x(t)$ e depois repita com $T=0.05$ s.'],
     look:'A soma de sincs fica a menos de $10^{-4}$ do cosseno. A escada fica atrasada de $T/2$ e tem erro RMS perto de $0.25$; reduzir $T$ à metade reduz o erro à metade, para cerca de $0.13$.'},
    {title:'Ouvir os bits', glyph:G7.bits,
     aim:'Ouvir e medir a quantização: arredondar um tom para cada vez menos bits e acompanhar o ruído.',
     learn:['O passo $\\Delta$ e o maior erro, $\\Delta/2$.',
            'A relação sinal-ruído em dB.',
            'Por que cada bit a mais soma cerca de $6$ dB.'],
     steps:['Gere dois segundos de $x[n]=\\sin(2\\pi\\cdot441\\,n/8000)$, um tom amostrado a $8$ kHz.',
            'Arredonde-o para $B$ bits de $-1$ a $1$: com $\\Delta=2/2^{B}$, tome $\\Delta\\bigl(\\lfloor x[n]/\\Delta\\rfloor+\\tfrac12\\bigr)$, mantido entre $-1+\\Delta/2$ e $1-\\Delta/2$.',
            'Toque o resultado para $B=8$, $4$ e $2$, e trace o erro $x_q[n]-x[n]$ de cada um.',
            'Meça $10\\log_{10}\\bigl(\\sum x^{2}/\\sum(x_q-x)^{2}\\bigr)$ para $B=2$ a $12$ e trace-o junto com $6.02B+1.76$ dB.'],
     look:'A partir de $3$ bits, a SNR medida fica a menos de $1$ dB de $6.02B+1.76$: cada bit soma cerca de $6$ dB. Com $8$ bits, ela fica perto de $50$ dB.'}
  ])}
]}

/* </m7-s7> */
];
window.SCENES_M7 = SC;
})();
