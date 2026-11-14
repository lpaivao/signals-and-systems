/* ==========================================================================
   Module 3 — Linear Time-Invariant Systems  [Source: 14–21]
   ========================================================================== */
(function(){
const P = PLOT, C = P.COL;
const disc=(f,a,b)=>{const o=[];for(let n=Math.ceil(a);n<=b;n++)o.push([n,f(n)]);return o;};
const convDT=(x,h,n,lo,hi)=>{let s=0;for(let k=lo;k<=hi;k++)s+=x(k)*h(n-k);return s;};
const num=v=>String(Math.round(v*100)/100);
const yCt2=t=> t<0?0 : t<1?0.5*t*t : t<2?t-0.5 : t<3?(-0.5*t*t+t+1.5) : 0;
const cl=u=>Math.max(0,Math.min(1,u));
/* a group drawn at an opacity: the faint given signal on a sketch slide, or a
   state fading in or out while a figure plays between frames */
const fade=(a,o,f)=>{ if(o<=0) return; a.raw(`<g opacity="${o.toFixed(3)}">`); f(); a.raw('</g>'); };
/* the invisible data area a sketch is drawn in */
const skArea=a=>a.raw(`<rect class="sk-area" x="${a.x0}" y="${a.y1}" width="${a.x1-a.x0}" height="${a.y0-a.y1}" fill="none"/>`);

/* module-opening figure: y = x * h, computed rather than drawn by hand */
const x3f=n=>[1,2,1][n]||0, h3f=n=>n>=0&&n<=3?Math.pow(0.5,n):0;
const x3=[x3f,'x[n]','#7FC3CE',[-0.3,2.4],.2],
      h3=[h3f,'h[n]','#E3B45E',[-0.3,1.25],.7],
      y3=[n=>convDT(x3f,h3f,n,0,2),'y[n]=(x*h)[n]','#8FBF8A',[-0.3,3.1],1.3];

/* ---- everyday systems, one gallery slide at the end of each teaching
       section. The traces are schematic; each keeps the feature its section
       is about. A figure with two traces carries its legend as a third entry. */
const EXO = o => Object.assign({w:520,h:250,pad:{l:60,r:26,t:24,b:40},ytarget:3}, o);
function realGallery(cfg){
  return { id:cfg.id, module:'M3', nav:cfg.nav, title:cfg.title, src:cfg.src,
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

/* one heartbeat, repeated every 0.8 s on the gallery of section 3.2 */
const ecgBeat = t => { const u=((t%0.8)+0.8)%0.8, g=(c,w,a)=>a*Math.exp(-(((u-c)/w)**2));
  return g(0.16,0.035,0.15)-g(0.285,0.008,0.12)+g(0.30,0.011,1.1)-g(0.318,0.01,0.25)+g(0.52,0.05,0.3); };

const REAL_IMPULSE = realGallery({ id:'m3-real-impulse', nav:'Respostas ao impulso ao nosso redor',
  title:'Respostas ao Impulso ao Nosso Redor', eyebrow:'Módulo 3 · Resposta ao impulso', src:'pp. 14–15',
  objective:'Reconhecer respostas ao impulso em sistemas que os alunos encontram todo dia.',
  keywords:'exemplos resposta ao impulso carro suspensao buraco filtro RC media movel eco',
  photos:[['m3_pothole','A roda de um carro caindo num buraco','Um buraco é uma entrada curta e brusca; a carroceria responde com sua resposta ao impulso.']],
  figs:[
    [()=>{ const a=P.Axes(EXO({xr:[0,3],yr:[-2,4],xlabel:'t\\;(\\text{s})',ylabel:'y(t)\\;(\\text{cm})',xstep:1}));
      a.curve(t=>5*Math.exp(-2*t)*Math.sin(2*Math.PI*t),{color:C.h,n:900});
      return a.svg(); }, 'A roda de um carro cai num buraco: $y(t)=5\\,e^{-2t}\\sin(2\\pi t)$ cm.'],
    [()=>{ const a=P.Axes(EXO({xr:[-1,5],yr:[-0.2,1.3],xlabel:'t\\;(\\text{ms})',ylabel:'h(t)\\;(1/\\text{ms})',xstep:1}));
      a.curve(t=>t>=0?Math.exp(-t):0,{color:C.h,n:900});
      return a.svg(); }, 'Um filtro passa-baixas RC, $RC=1$ ms: $h(t)=\\tfrac{1}{RC}\\,e^{-t/RC}\\,u(t)$.'],
    [()=>{ const a=P.Axes(EXO({xr:[-2,8],yr:[-0.05,0.5],xlabel:'n\\;(\\text{dia})',ylabel:'h[n]',xstep:2}));
      a.stem(disc(n=>(n>=0&&n<=2)?1/3:0,-2,8),{color:C.h});
      return a.svg(); }, 'Uma média de três dias: $h[n]=\\tfrac13$ para $n=0,1,2$.'],
    [()=>{ const a=P.Axes(EXO({xr:[-2,34],yr:[-0.1,1.3],xlabel:'n\\;(\\text{ms})',ylabel:'h[n]',xstep:10}));
      a.stem(disc(n=>(n>=0&&n%10===0)?Math.pow(0.5,n/10):0,-2,34),{color:C.h,r:3});
      return a.svg(); }, 'Um eco a cada 10 ms com metade do nível: $h[n]=\\sum_{m\\ge0}0.5^{m}\\,\\delta[n-10m]$.']
  ],
  notes:[
    {t:'note', kind:'def', head:'Um experimento por sistema', html:'Uma batida, um clique ou um pulso curto de tensão é quase um impulso. A saída registrada é então quase $h$.'},
    {t:'note', kind:'warn', head:'Curto o bastante', html:'Um pulso age como impulso quando é muito mais curto que a resposta que produz.'}
  ]});

const REAL_CONVSUM = realGallery({ id:'m3-real-convsum', nav:'Somas de convolução ao nosso redor',
  title:'Somas de Convolução ao Nosso Redor', eyebrow:'Módulo 3 · A soma de convolução', src:'pp. 15–17',
  objective:'Reconhecer uma saída formada por cópias deslocadas de uma única resposta.',
  keywords:'exemplos media movel temperatura eco cliques passos ponte ECG batimento cardiaco copias',
  photos:[['m3_footbridge','Pessoas atravessando uma passarela','Cada passo faz o tabuleiro vibrar; o movimento é a soma de respostas deslocadas.']],
  figs:[
    [()=>{ const x=n=>n<5?10:20;
      const a=P.Axes(EXO({xr:[-1,12],yr:[0,24],xlabel:'n\\;(\\text{dia})',ylabel:'y[n]\\;(^{\\circ}\\text{C})',xstep:2}));
      a.stem(disc(n=>(x(n)+x(n-1)+x(n-2))/3,-1,12),{color:C.out,r:3});
      return a.svg(); }, 'Um salto de 10 °C para 20 °C, com média de três dias: $y[n]=\\tfrac13\\sum_{k=0}^{2}x[n-k]$.'],
    [()=>{ const a=P.Axes(EXO({xr:[-2,26],yr:[-0.1,1.3],xlabel:'n\\;(\\text{ms})',ylabel:'y[n]',xstep:5}));
      a.stem(disc(n=>(n===0||n===15)?1:(n===6||n===21)?0.5:0,-2,26),{color:C.out,r:3});
      return a.svg(); }, 'Dois cliques passando pelo eco $h[n]=\\delta[n]+0.5\\,\\delta[n-6]$: $y[n]=h[n]+h[n-15]$.'],
    [()=>{ const h=t=>t>=0?Math.exp(-t)*Math.sin(4*Math.PI*t):0;
      const a=P.Axes(EXO({xr:[0,4],yr:[-1.5,1.8],xlabel:'t\\;(\\text{s})',ylabel:'y(t)\\;(\\text{mm})',xstep:1}));
      a.curve(t=>h(t)+h(t-0.5)+h(t-1)+h(t-1.5),{color:C.out,n:1400});
      return a.svg(); }, 'Quatro passos numa ponte: $y(t)=\\sum_{k=0}^{3}h(t-0.5k)$, com $h(t)=e^{-t}\\sin(4\\pi t)\\,u(t)$.'],
    [()=>{ const a=P.Axes(EXO({xr:[0,3.2],yr:[-0.5,1.4],xlabel:'t\\;(\\text{s})',ylabel:'v(t)\\;(\\text{mV})',xstep:0.8}));
      a.curve(ecgBeat,{color:C.out,n:1600});
      return a.svg(); }, 'Um ECG repete um batimento cardíaco $p(t)$: $v(t)=\\sum_{k}p(t-0.8k)$.']
  ],
  notes:[
    {t:'note', kind:'def', head:'Cópias deslocadas', html:'Cada saída é uma soma de cópias deslocadas e ponderadas de uma única resposta, uma cópia para cada amostra da entrada.'},
    {t:'note', kind:'warn', head:'Poucos termos', html:'Uma média móvel ou um eco usa só algumas amostras passadas, então cada soma de saída tem poucos termos.'}
  ]});

/* the rain rate behind the hourly totals, and its integral over one hour */
const rainRate = t => t>0 ? 6*(t/3)*Math.exp(1-t/3) : 0;
const hourTotal = n => { const N=200, d=1/N; let s=0;
  for(let i=0;i<=N;i++) s += (i===0||i===N?1:(i%2?4:2))*rainRate(n-1+i*d);
  return s*d/3; };

const REAL_CONVINT = realGallery({ id:'m3-real-convint', nav:'Integrais de convolução ao nosso redor',
  title:'Integrais de Convolução ao Nosso Redor', eyebrow:'Módulo 3 · A integral de convolução', src:'pp. 17–20',
  objective:'Reconhecer uma saída que é uma área móvel e ponderada da entrada.',
  keywords:'exemplos termometro atraso pulso RC pluviometro total horario borda borrada integral movel',
  figs:[
    [()=>{ const a=P.Axes(EXO({xr:[0,60],yr:[15,42],xlabel:'t\\;(\\text{s})',ylabel:'T(t)\\;(^{\\circ}\\text{C})',xstep:10}));
      a.curve(()=>30,{color:C.in,dash:'9 6'});
      a.curve(t=>20+10*(1-Math.exp(-t/10)),{color:C.out});
      return a.svg(); }, 'Um termômetro atrasa em relação ao ar: $y(t)=20+10\\bigl(1-e^{-t/10}\\bigr)$ °C para $t\\ge0$.',
      [['in','$x(t)$',true],['out','$y(t)$']]],
    [()=>{ const v=t=>t<0?0:t<1?5*(1-Math.exp(-t)):5*(1-Math.exp(-1))*Math.exp(-(t-1));
      const a=P.Axes(EXO({xr:[-0.5,5],yr:[-0.5,7],xlabel:'t\\;(\\text{ms})',ylabel:'v(t)\\;(\\text{V})',xstep:1}));
      a.curve(t=>(t>=0&&t<1)?5:0,{color:C.in,dash:'9 6',n:1200});
      a.curve(v,{color:C.out,n:1200});
      return a.svg(); }, 'Um pulso de 1 ms num circuito RC: $v_C(t)=5\\bigl(1-e^{-t}\\bigr)$ para $t<1$, depois um decaimento.',
      [['in','$v_s(t)$',true],['out','$v_C(t)$']]],
    [()=>{ const a=P.Axes(EXO({xr:[0,16],yr:[0,7.5],xlabel:'n\\;(\\text{h})',ylabel:'r[n]\\;(\\text{mm})',xstep:4}));
      a.stem(disc(n=>n>=1?hourTotal(n):0,0,16),{color:C.out,r:3});
      return a.svg(); }, 'Chuva total por hora a partir da intensidade $\\rho(t)$: $r[n]=\\int_{n-1}^{n}\\rho(t)\\,\\d t$.'],
    [()=>{ const a=P.Axes(EXO({xr:[-3,3],yr:[-0.2,1.9],xlabel:'s\\;(\\text{mm})',ylabel:'b(s)',xstep:1}));
      a.curve(s=>s>=0?1:0,{color:C.in,dash:'9 6',n:1200});
      a.curve(s=>s<-1?0:s<1?(s+1)/2:1,{color:C.out,n:1200});
      return a.svg(); }, 'Uma lente borra uma borda nítida: $b(s)=\\tfrac{s+1}{2}$ em $-1<s<1$.',
      [['in','$u(s)$',true],['out','$b(s)$']]]
  ],
  notes:[
    {t:'note', kind:'def', head:'Uma área em cada instante', html:'Cada valor da saída é uma área: a entrada, ponderada por $h(t-\\tau)$, integrada em $\\tau$.'},
    {t:'note', kind:'warn', head:'Resposta larga, saída suave', html:'Uma resposta ao impulso larga faz a média numa janela longa, então variações rápidas da entrada são suavizadas.'}
  ]});

const REAL_PROPS = realGallery({ id:'m3-real-props', nav:'Interconexões ao nosso redor',
  title:'Interconexões ao Nosso Redor', eyebrow:'Módulo 3 · Propriedades dos sistemas LIT', src:'pp. 20–21',
  objective:'Ver cascatas, caminhos em paralelo e estabilidade em sistemas do dia a dia.',
  keywords:'exemplos cascata estagios RC multipercurso radio reflexao media movel realimentacao microfonia estavel instavel',
  figs:[
    [()=>{ const a=P.Axes(EXO({xr:[-0.5,6],yr:[-0.05,0.5],xlabel:'t\\;(\\text{ms})',ylabel:'h(t)\\;(1/\\text{ms})',xstep:1}));
      a.curve(t=>t>=0?t*Math.exp(-t):0,{color:C.h,n:900});
      return a.svg(); }, 'Dois estágios RC em cascata: $h(t)=e^{-t}u(t)*e^{-t}u(t)=t\\,e^{-t}u(t)$.'],
    [()=>{ const a=P.Axes(EXO({xr:[-0.5,5],yr:[-0.1,1.35],xlabel:'t\\;(\\mu\\text{s})',ylabel:'h(t)',xstep:1}));
      a.impulse(1,1,{color:C.h}); a.impulse(3,0.5,{color:C.h});
      return a.svg(); }, 'Um caminho direto e uma reflexão em paralelo: $h(t)=\\delta(t-1)+0.5\\,\\delta(t-3)$.'],
    [()=>{ const a=P.Axes(EXO({xr:[-1,20],yr:[-0.02,0.25],xlabel:'n\\;(\\text{s})',ylabel:'h[n]',xstep:5}));
      a.stem(disc(n=>n>=0?0.2*Math.pow(0.8,n):0,-1,20),{color:C.out,r:3});
      return a.svg(); }, 'Um suavizador estável: $h[n]=0.2\\,(0.8)^{n}u[n]$, e $\\sum_n|h[n]|=1$.'],
    [()=>{ const a=P.Axes(EXO({xr:[-1,30],yr:[0,10.5],xlabel:'n\\;(\\text{ms})',ylabel:'h[n]',xstep:10}));
      a.stem(disc(n=>n>=0?Math.pow(1.08,n):0,-1,29),{color:C.err,r:2.6});
      return a.svg(); }, 'Microfonia por realimentação: $h[n]=(1.08)^{n}u[n]$ cresce, então $\\sum_n|h[n]|$ diverge.']
  ],
  notes:[
    {t:'note', kind:'def', head:'Blocos se combinam', html:'Uma cascata convolui suas respostas ao impulso. Caminhos em paralelo as somam.'},
    {t:'note', kind:'warn', head:'Estável ou não', html:'Uma resposta ao impulso que decai tem soma de $|h|$ finita. Uma que cresce, como a microfonia, não tem.'}
  ]});

const REAL_DIFFEQ = realGallery({ id:'m3-real-diffeq', nav:'Recursões ao nosso redor',
  title:'Recursões ao Nosso Redor', eyebrow:'Módulo 3 · Equações de diferenças e diferenciais', src:'—',
  objective:'Reconhecer sistemas cuja saída é atualizada a partir do próprio último valor.',
  keywords:'exemplos poupanca juros sensor suavizacao carga RC carro arrasto recursao realimentacao primeira ordem',
  figs:[
    [()=>{ const a=P.Axes(EXO({xr:[-1,36],yr:[0,4400],xlabel:'n\\;(\\text{mês})',ylabel:'y[n]\\;(\\text{EUR})',xstep:12}));
      a.stem(disc(n=>n>=0?20000*(Math.pow(1.005,n+1)-1):0,-1,35),{color:C.out,r:2.2});
      return a.svg(); }, 'Um depósito de 100 EUR por mês a juros de 0.5 %: $y[n]=1.005\\,y[n-1]+100\\,u[n]$.'],
    [()=>{ const a=P.Axes(EXO({xr:[-1,20],yr:[0,29],xlabel:'n\\;(\\text{s})',ylabel:'y[n]\\;(^{\\circ}\\text{C})',xstep:5}));
      a.stem(disc(n=>n>=0?25*(1-Math.pow(0.8,n+1)):0,-1,20),{color:C.out,r:3});
      return a.svg(); }, 'Um mostrador suaviza uma leitura que salta para 25 °C: $y[n]=0.8\\,y[n-1]+0.2\\,x[n]$.'],
    [()=>{ const a=P.Axes(EXO({xr:[-0.5,5],yr:[-0.5,6.5],xlabel:'t\\;(\\text{ms})',ylabel:'v_C(t)\\;(\\text{V})',xstep:1}));
      a.curve(t=>t>=0?5:0,{color:C.in,dash:'9 6',n:1200});
      a.curve(t=>t>=0?5*(1-Math.exp(-t)):0,{color:C.out,n:1200});
      return a.svg(); }, 'Um circuito RC ligado em $t=0$: $\\frac{\\d v_C}{\\d t}+v_C=5\\,u(t)$ com $t$ em ms, logo $v_C(t)=5\\bigl(1-e^{-t}\\bigr)$ V.',
      [['in','$v_s(t)$',true],['out','$v_C(t)$']]],
    [()=>{ const a=P.Axes(EXO({xr:[-2,40],yr:[-2,34],xlabel:'t\\;(\\text{s})',ylabel:'v(t)\\;(\\text{m/s})',xstep:10}));
      a.curve(t=>t>=0?30*(1-Math.exp(-t/10)):0,{color:C.out,n:1200});
      return a.svg(); }, 'Um carro arranca contra o arrasto: $10\\,\\frac{\\d v}{\\d t}+v=30\\,u(t)$, logo $v(t)=30\\bigl(1-e^{-t/10}\\bigr)$ m/s.']
  ],
  notes:[
    {t:'note', kind:'def', head:'Uma regra, aplicada adiante', html:'Cada saída é atualizada a partir do próprio último valor e da nova entrada. A regra é uma equação de diferenças ou uma equação diferencial.'},
    {t:'note', kind:'warn', head:'A realimentação pode crescer', html:'O saldo cresce sem limite, porque seu ganho de realimentação é $1.005>1$. Os outros três se estabilizam num nível final.'}
  ]});

/* Small sketches for the summary and project cards. Both pages are navy, so
   they are drawn in the dark-page signal tints. */
const G = (()=>{
  const sv = b => `<svg viewBox="0 0 92 44">${b}</svg>`;
  const ln = (d,c,w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w||2}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const dot = (x,y,c) => `<circle cx="${x}" cy="${y}" r="2.4" fill="${c}"/>`;
  const st = (x,y,c,base) => ln(`M${x} ${base||40} V${y}`,c,1.8)+dot(x,y,c);
  const AX='rgba(239,231,216,.30)', CY='#4FBECE', GR='#82C27B', RD='#E8785F', VI='#AC99DC', AM='#E5B255';
  return {
    imp:    sv(ln('M1 40 H91',AX,1)+st(10,8,CY)+ln('M20 24 H32 M28 20 L32 24 L28 28',AX,1.4)
               +[0,1,2,3,4,5].map(i=>st(42+i*9,40-30*Math.pow(0.72,i),AM)).join('')),
    rep:    sv(ln('M1 40 H91',AX,1)+[[14,22],[30,8],[46,22],[62,8]].map(([x,y],i)=>st(x,y,i===1?VI:CY)).join('')),
    sum:    sv(ln('M1 40 H91',AX,1)+[[10,30],[24,14],[38,14],[52,14],[66,22]].map(([x,y])=>st(x,y,GR)).join('')),
    integ:  sv(ln('M1 40 H91',AX,1)+`<path d="M30 40 L30 24 Q46 8 62 20 L62 40 Z" fill="${GR}" fill-opacity=".30"/>`
               +ln('M2 38 Q18 36 30 24 Q46 8 62 20 T90 36',GR,1.8)),
    flip:   sv(ln('M1 40 H91 M46 4 V42',AX,1)+st(54,10,AM)+st(62,22,AM)+st(70,32,AM)
               +st(38,10,VI)+st(30,22,VI)+st(22,32,VI)),
    cases:  sv(ln('M1 40 H91',AX,1)+ln('M4 40 Q20 40 30 22 T56 12 T88 40',GR,1.8)
               +ln('M30 4 V42 M56 4 V42',RD,1.2)),
    check:  sv(ln('M22 24 L34 36 L56 10',GR,2.6)+ln('M64 30 H88',AX,1.2)),
    inter:  sv(ln('M2 14 H12 M30 14 H40 M58 14 H70 M2 32 H90',AX,1.3)
               +`<rect x="12" y="8" width="18" height="12" fill="none" stroke="${AM}" stroke-width="1.6"/>`
               +`<rect x="40" y="8" width="18" height="12" fill="none" stroke="${AM}" stroke-width="1.6"/>`
               +`<rect x="70" y="26" width="18" height="12" fill="none" stroke="${AM}" stroke-width="1.6"/>`),
    caus:   sv(ln('M1 40 H91',AX,1)+ln('M40 4 V42',RD,1.6)+[0,1,2,3,4].map(i=>st(48+i*9,40-30*Math.pow(0.7,i),AM)).join('')),
    stab:   sv(ln('M1 40 H91',AX,1)+[0,1,2,3,4,5,6].map(i=>st(8+i*12,40-30*Math.pow(0.65,i),GR)).join('')),
    recur:  sv(ln('M2 16 H35 M47 16 H90 M72 16 V28 M62 34 H41 V22',AX,1.3)
               +`<circle cx="41" cy="16" r="6" fill="none" stroke="${CY}" stroke-width="1.6"/>`
               +`<rect x="62" y="28" width="20" height="12" fill="none" stroke="${AM}" stroke-width="1.6"/>`),
    clap:   sv(ln('M1 23 H91',AX,1)+ln('M'+[...Array(86)].map((_,k)=>{ const x=4+k;
               return x+','+(23-17*Math.exp(-k/22)*Math.sin(k*1.9)*Math.cos(k*0.7)).toFixed(1); }).join('L'),AM,1.3)),
    smooth: sv(ln('M'+[...Array(86)].map((_,k)=>(4+k)+','+(24-8*Math.sin(k/9)-5*Math.sin(k*1.7)).toFixed(1)).join('L'),CY,1.1)
               +ln('M'+[...Array(86)].map((_,k)=>(4+k)+','+(24-8*Math.sin((k-3)/9)).toFixed(1)).join('L'),GR,2)),
    inverse:sv(ln('M2 22 H12 M32 22 H42 M62 22 H74',AX,1.3)
               +`<rect x="12" y="15" width="20" height="14" fill="none" stroke="${AM}" stroke-width="1.6"/>`
               +`<rect x="42" y="15" width="20" height="14" fill="none" stroke="${VI}" stroke-width="1.6"/>`
               +st(84,8,CY,36)+ln('M76 36 H91',AX,1)),
    loops:  sv(ln('M28 8 L14 22 L28 36 M64 8 L78 22 L64 36',AM,2)+ln('M52 6 L40 38',CY,1.6))
  };
})();

const SC = [

{ id:'m3-open', module:'M3', nav:'Abertura do Módulo 3', title:'Sistemas Lineares Invariantes no Tempo', src:'pp. 14–21',
  dark:true, keywords:'modulo 3 LIT convolucao resposta ao impulso visao geral', steps:0, blocks:[
  {t:'eyebrow', text:'Módulo 3 · Sistemas Lineares Invariantes no Tempo', src:'pp. 14–21'},
  {t:'title', level:1, text:'Sistemas Lineares Invariantes no Tempo'},
  {t:'lede', text:'Este módulo desenvolve um modo direto de obter a saída de um sistema linear invariante no tempo. Tal sistema fica totalmente descrito por sua resposta a um único impulso unitário. A convolução usa então essa resposta para obter a saída para qualquer entrada.'},
  {t:'cols', ratio:'c-6-6', left:[
    {t:'raw', html:`<div style="margin-top:20px">
      <div style="font-family:var(--mono);font-size:12.5px;letter-spacing:.14em;color:var(--slate);margin-bottom:10px">O MÓDULO INTEIRO, EM DUAS LINHAS</div></div>`},
    {t:'eq', tex:'y[n]=\\sum_{k=-\\infty}^{\\infty}x[k]\\,h[n-k]', label:'Soma de convolução'},
    {t:'eq', tex:'y(t)=\\int_{-\\infty}^{\\infty}x(\\tau)\\,h(t-\\tau)\\,\\d\\tau', label:'Integral de convolução'},
    {t:'note', kind:'err', head:'Verifique o sistema antes de usar a convolução', html:'<span style="color:var(--graphite)">A convolução dá a saída do sistema só quando o sistema é linear e invariante no tempo. Se alguma dessas propriedades falhar, o resultado da convolução não é a saída desse sistema.</span>'}
  ], right:[
    /* x[n] and h[n] rise first, then their convolution y[n] rises under them,
       on the same n axis. Each signal has its own panel, so no stem hides
       another. The motion is the stem() anim of the other module openings. */
    {t:'grid', cols:1, gap:'14px', items:[x3,h3,y3].map(([f,lab,col,yr,d])=>[{t:'fig', svg:()=>{
      const a=P.Axes({w:520,h:124,xr:[-1,9],yr,grid:false,xlabel:'n',ylabel:lab,xnameDrop:32*P.labelScale(),
        chrome:{axis:'rgba(239,231,216,.34)',tick:'#9EACB9',name:'#E6E2D9'},
        pad:{l:46,r:30,t:14,b:28},xstep:2,ytarget:2});
      a.stem(disc(f,-1,8),{color:col,r:4.5,width:2,anim:{delay:d,step:.1,tip:true}});
      return a.svg(); }}])}
  ]}
]},

/* ======================================================= 3.1 impulse response */

{ id:'m3-impulse', module:'M3', nav:'Resposta ao impulso', title:'Resposta ao Impulso', src:'p. 14',
  objective:'Definir h e explicar por que um único experimento descreve todo um sistema LIT.',
  keywords:'resposta ao impulso h[n] h(t) impulso unitario caracterizacao LIT', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 3 · Resposta ao impulso', src:'p. 14'},
  {t:'title', text:'Resposta ao Impulso'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      /* δ[n] rises, a pulse carries it into the system box, the box lights,
         and h[n] comes out under it one sample at a time. The cycle repeats;
         with reduced motion and on paper the finished state is drawn. The
         height a grown figure is handed sets the output plot; the input plot
         and the box keep their size. */
      const H=Math.max(P.hOverride||400,360); P.hOverride=null;
      const W=560, HO=H-170, BX=324, BY=48, BW=132, BH=72, BC=BX+BW/2, WY=BY+BH/2;
      const at=(x,y,w,h,svg)=>svg.replace('<svg ',`<svg x="${x}" y="${y}" width="${w}" height="${h}" overflow="visible" `);
      const ai=P.Axes({w:236,h:180,xr:[-2,2],yr:[-0.3,1.4],xlabel:'n',ylabel:'x[n]',pad:{l:44,r:22,t:22,b:34},xtarget:5,ytarget:2});
      ai.stem(disc(()=>0,-2,-1).concat(disc(()=>0,1,2)),{color:C.in});
      ai.raw(`<g class="ir-in" style="transform-origin:${ai.sx(0).toFixed(1)}px ${ai.sy(0).toFixed(1)}px">`);
      ai.stem([[0,1]],{color:C.in}); ai.raw('</g>');
      const ao=P.Axes({w:W,h:HO,xr:[-2,9],yr:[-0.3,1.4],xlabel:'n',ylabel:'y[n]',pad:{l:50,r:24,t:26,b:34},xtarget:11,ytarget:3});
      ao.stem(disc(()=>0,-2,0),{color:C.h});
      disc(n=>Math.pow(0.8,n-1),1,9).forEach(([n,v],i)=>{
        ao.raw(`<g class="ir-out" style="--i:${i};transform-origin:${ao.sx(n).toFixed(1)}px ${ao.sy(0).toFixed(1)}px">`);
        ao.stem([[n,v]],{color:C.h}); ao.raw('</g>'); });
      const bl=P.blocks({w:W,h:H,items:[
        {t:'arrow',x1:250,y1:WY,x2:BX,y2:WY,label:'\\delta[n]',tex:true,color:C.in},
        {t:'box',x:BX,y:BY,w:BW,h:BH,label:'Sistema LIT'}]});
      const oy=BY+BH, oe=H-HO+14;
      return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" font-family="Inter,-apple-system,sans-serif"
        style="--ir-ink:${C.ink};--ir-h:${C.h}">
        ${at(0,0,236,180,ai.svg())}${at(0,H-HO,W,HO,ao.svg())}${bl}
        <rect class="ir-box" x="${BX}" y="${BY}" width="${BW}" height="${BH}" rx="2" fill="none" stroke="${C.ink}" stroke-width="1.6"/>
        <line x1="${BC}" y1="${oy}" x2="${BC}" y2="${oe-8}" stroke="${C.h}" stroke-width="1.5"/>
        <path d="M${BC},${oe} l-4.5,-9 h9 Z" fill="${C.h}"/>
        ${P.texName('y[n]=h[n]',{xLeft:BC+12, baseline:oy+(oe-oy)/2+6, size:15, color:C.h, figW:W})}
        <circle class="ir-pulse-in" cx="250" cy="${WY}" r="6" fill="${C.in}" style="--dx:${BX-250}px"/>
        <circle class="ir-pulse-out" cx="${BC}" cy="${oy}" r="6" fill="${C.h}" style="--dy:${oe-oy}px"/>
      </svg>`; },
      caption:'A amostra unitária $\\delta[n]$ entra no sistema em $n=0$. A saída responde um passo depois, e essa resposta se extingue.'},
  ], right:[
    {t:'note', kind:'def', head:'Definição', html:'A resposta ao impulso $h[n]$ é a saída quando a entrada é o impulso unitário $\\delta[n]$. Em tempo contínuo, $\\delta(t)$ dá $h(t)$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'ok', head:'Por que uma resposta basta', html:'A invariância no tempo dá a resposta a cada impulso deslocado. A linearidade dá então a resposta a qualquer soma ponderada deles, e todo sinal é uma soma assim.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'warn', head:'Só para sistemas LIT', html:'Para um sistema que não é LIT, o impulso dá um par entrada–saída e nada mais.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'Um sistema LIT tem resposta ao impulso $h[n]$. A entrada é $\\delta[n-3]$.<div class="nsep"></div>Qual é a saída?',
        ask:{key:'m3-impulse', choices:['$h[n-3]$','$h[n+3]$','$3\\,h[n]$'], answer:0,
          why:'Invariância no tempo: atrasar a entrada de 3 atrasa a saída de 3.'}}]}
  ]}
]},

{ id:'m3-representation', module:'M3', nav:'Propriedade de representação', title:'Todo Sinal É uma Soma de Impulsos', src:'pp. 14–15',
  objective:'Deduzir a propriedade de representação a partir da propriedade de amostragem.',
  keywords:'propriedade de representacao impulsos ponderados deslocados soma delta amostragem', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 3 · Resposta ao impulso', src:'pp. 14–15'},
  {t:'title', text:'Todo Sinal É uma Soma de Impulsos'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$x[n]$','$x[0]\\,\\delta[n]$','$+\\,x[1]\\,\\delta[n-1]$','$+\\,x[2]\\,\\delta[n-2]$','$+\\,x[3]\\,\\delta[n-3]$']},
      svg:v=>{
      /* Frame 0 is x[n]. Going to frame 1 lowers every sample but n = 0, which
         is x[0]δ[n]; from there the term m rises while the frame runs from m
         to m+1 and keeps the violet of the current term until the next one
         starts. Frame 4 shows x[n] with the last term, x[3]δ[n-3], in violet. */
      const xs=[1,2,1,2];
      const a=P.Axes({w:560,h:380,xr:[-2,6],yr:[-0.3,2.9],xlabel:'n',ylabel:'x[n]',pad:{l:48,r:24,t:20,b:34},xtarget:9,ytarget:3});
      const k=v?v.frame:0, done=k<=1e-9;
      const cur=done?-1:k<=1?0:Math.ceil(k-1e-9)-1;
      a.stem(disc(()=>0,-2,6),{color:C.in});
      for(let m=0;m<=3;m++){
        const f=m===0?1:k<=1?1-k:cl(k-m);
        if(f<=0) continue;
        a.stem([[m,xs[m]*f]],{color:m===cur?C.mid:C.in});
      }
      if(cur>=0) a.note(cur===0?0.12:cur,2.6,'x['+cur+']\\,\\delta[n'+(cur?'-'+cur:'')+']',{anchor:cur===0?'start':'middle',color:C.mid,fs:15,tex:true});
      return a.svg(); },
      caption:'Avance pelos quadros. Cada amostra de $x[n]$ é um impulso, ponderado pelo valor dessa amostra.'},
    {t:'legend', items:[['in','$x[n]$'],['mid','$x[k]\\,\\delta[n-k]$']]}
  ], right:[
    {t:'eq', side:true, tex:'x[n]\\,\\delta[n-k]=x[k]\\,\\delta[n-k]', label:'Amostragem',
      note:'O produto mantém uma amostra, em $n=k$, com peso $x[k]$.'},
    {t:'reveal', at:1, items:[
      {t:'eq', key:true, tex:'x[n]=x[n]\\underbrace{\\sum_{k=-\\infty}^{\\infty}\\delta[n-k]}_{=\\,1}=\\sum_{k=-\\infty}^{\\infty}x[k]\\,\\delta[n-k]', label:'Propriedade de representação',
        note:'A soma dos impulsos deslocados vale 1 em todo $n$, porque só o termo $k=n$ é não nulo. A amostragem transforma cada $x[n]\\,\\delta[n-k]$ em $x[k]\\,\\delta[n-k]$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x[n]=3\\,\\delta[n+1]-\\delta[n-2]$.<div class="nsep"></div>Quanto vale $x[-1]$?',
        ask:{key:'m3-representation', choices:['$3$','$-1$','$0$'], answer:0,
          why:'Em $n=-1$ só o termo $3\\,\\delta[n+1]$ é não nulo, e seu peso é 3.'}}]}
  ]}
]},

REAL_IMPULSE,

{ id:'m3-lab-m', module:'M3', nav:'Laboratório {lab} · Caixa-preta', title:'Laboratório {lab} — Resposta ao Impulso de uma Caixa-Preta', src:'pp. 14–15',
  objective:'Medir h com um único impulso e, a partir dela, prever outras saídas.',
  slide:true, keywords:'laboratorio resposta ao impulso caixa-preta caixa preta superposicao previsao LIT', steps:0, blocks:[
  {t:'eyebrow', text:'Laboratório interativo', src:'pp. 14–15'},
  {t:'title', text:'Laboratório {lab} · Resposta ao Impulso'},
  {t:'lab', id:'M'}
]},

{ id:'m3-code-impulse', module:'M3', nav:'Código · Resposta ao impulso', title:'Resposta ao Impulso em Código', src:'pp. 14–15',
  objective:'Medir uma resposta ao impulso e prever saídas a partir dela em MATLAB e em Python, e prever cada resultado antes de executar.',
  keywords:'codigo matlab python resposta ao impulso superposicao representacao LIT executar',
  slide:true, steps:0, budget:'a code page: the program draws its own figure', blocks:[
  {t:'eyebrow', text:'Módulo 3 · Resposta ao impulso em código', src:'pp. 14–15'},
  {t:'title', text:'Resposta ao Impulso em Código'},
  {t:'raw', html:()=>CODEBANK.page('m3-code-impulse')}
]},

/* ===================================================== 3.2 the convolution sum */

{ id:'m3-convsum', module:'M3', nav:'A soma de convolução', title:'Dedução da Soma de Convolução', src:'p. 15',
  objective:'Deduzir a soma de convolução e indicar onde cada propriedade LIT é usada.',
  keywords:'soma de convolucao deducao linearidade invariancia no tempo aditividade homogeneidade', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 3 · A soma de convolução', src:'p. 15'},
  {t:'title', text:'Dedução da Soma de Convolução'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const rows=[
        ['\\delta[n]','h[n]','definição'],
        ['\\delta[n-k]','h[n-k]','invariância no tempo'],
        ['x[k]\\,\\delta[n-k]','x[k]\\,h[n-k]','homogeneidade'],
        ['\\sum_k x[k]\\,\\delta[n-k]','\\sum_k x[k]\\,h[n-k]','aditividade']];
      const items=[];
      rows.forEach(([i,o,p],j)=>{ const y=66+j*100;
        items.push({t:'text',x:14,y:y+6,label:i,anchor:'start',tex:true,fs:16,color:C.in},
          {t:'arrow',x1:196,y1:y,x2:246,y2:y},{t:'box',x:246,y:y-24,w:70,h:48,label:'S',tex:true},
          {t:'arrow',x1:316,y1:y,x2:366,y2:y},
          {t:'text',x:376,y:y+6,label:o,anchor:'start',tex:true,fs:16,color:j===3?C.out:C.h},
          {t:'text',x:281,y:y-36,label:p,fs:13,color:C.slate}); });
      return P.blocks({w:560,h:400,items}); },
      caption:'Cada linha aplica uma propriedade à linha de cima. A última linha é a soma de convolução.'}
  ], right:[
    {t:'eq', tex:'\\begin{aligned}y[n]&=S\\Bigl\\{\\sum_{k}x[k]\\,\\delta[n-k]\\Bigr\\}\\\\&=\\sum_{k}S\\bigl\\{x[k]\\,\\delta[n-k]\\bigr\\}&&\\text{aditividade}\\\\&=\\sum_{k}x[k]\\,S\\bigl\\{\\delta[n-k]\\bigr\\}&&\\text{homogeneidade}\\\\&=\\sum_{k}x[k]\\,h[n-k]&&\\text{invariância no tempo}\\end{aligned}', label:'Aplique o sistema'},
    {t:'reveal', at:1, items:[
      {t:'eq', key:true, result:true, tex:'y[n]=\\sum_{k=-\\infty}^{\\infty}x[k]\\,h[n-k]=x[n]*h[n]', label:'Resultado-chave · Soma de convolução',
        note:'O símbolo $*$ denota convolução. Ela dá a saída só quando o sistema é LIT.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'Um sistema é linear mas não invariante no tempo, e $\\delta[n]$ dá $h[n]$.<div class="nsep"></div>$x[n]*h[n]$ dá sua saída?',
        ask:{key:'m3-convsum', choices:['Sim','Não'], answer:1,
          why:'O passo $\\delta[n-k]\\to h[n-k]$ exige invariância no tempo.'}}]}
  ]}
]},

{ id:'m3-convsum-b', module:'M3', nav:'Qualquer sinal pode ser refletido', title:'Qualquer Sinal Pode Ser Refletido', src:'p. 15',
  objective:'Mostrar, por uma troca de índice, que qualquer dos fatores pode ser o deslocado e refletido.',
  keywords:'convolucao comutativa forma equivalente troca de indice m=n-k', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 3 · A soma de convolução', src:'p. 15'},
  {t:'title', text:'Qualquer Sinal Pode Ser Refletido'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$x[n]$','$h[n]$','reflita $x$: $x[3-m]$','reflita $h$: $h[3-k]$']},
      svg:v=>{
      /* x = {1,2,1,2} on the upper axes, h = {1,0.6,0.3} on the lower ones.
         Frame 1 adds h. Frame 2 mirrors x about 1.5, which is x[3-m]. Frame 3
         puts x back and mirrors h instead, which is h[3-k]. Either way the
         products at n = 3 are 2, 0.6 and 0.6. */
      const xs=[1,2,1,2], hs=[1,0.6,0.3], k=v?v.frame:0, i=Math.round(k);
      const fx=k<=2?cl(k-1):1-cl(k-2), fh=cl(k-2), idx=['n','n','m','k'][i];
      const H=P.hOverride||380, h=H/2; P.hOverride=null;
      const ax=(yr,name)=>P.Axes({w:560,h,xr:[-1.5,5.5],yr,xlabel:idx,ylabel:'\\text{amplitude}',pad:{l:50,r:24,t:14,b:30},xstep:1,ytarget:3});
      const tag=(a,y,names,col)=>{ const j=Math.min(3,Math.floor(k)), fr=k-j;
        fade(a,1-fr,()=>a.note(5.4,y,names[j],{anchor:'end',color:col,fs:16,tex:true}));
        if(j<3) fade(a,fr,()=>a.note(5.4,y,names[j+1],{anchor:'end',color:col,fs:16,tex:true})); };
      const top=ax([-0.3,2.7]);
      xs.forEach((val,j)=>top.stem([[j*(1-2*fx)+3*fx,val]],{color:C.in}));
      tag(top,2.45,['x[n]','x[n]','x[3-m]','x[k]'],C.in);
      const bot=ax([-0.2,1.6]);
      fade(bot,cl(k),()=>{ hs.forEach((val,j)=>bot.stem([[j*(1-2*fh)+3*fh,val]],{color:C.h}));
        tag(bot,1.42,['h[n]','h[n]','h[m]','h[3-k]'],C.h); });
      fade(bot,Math.min(cl(k-1),cl(2.6-k)*1.67),()=>bot.note(5.4,1.12,'2+0.6+0.6=3.2',{anchor:'end',color:C.out,fs:15,tex:true}));
      fade(bot,cl(k-2.4)*1.67,()=>bot.note(5.4,1.12,'0.6+0.6+2=3.2',{anchor:'end',color:C.out,fs:15,tex:true}));
      return `<svg viewBox="0 0 560 ${H}" xmlns="http://www.w3.org/2000/svg" role="img">`
        + top.svg().replace('<svg ',`<svg x="0" y="0" width="560" height="${h}" `)
        + bot.svg().replace('<svg ',`<svg x="0" y="${h}" width="560" height="${h}" `) + '</svg>'; },
      caption:'Avance pelos quadros. Refletindo $x$ ou $h$, as amostras que se encontram dão os mesmos produtos, então as duas somas dão $y[3]=3.2$.'}
  ], right:[
    {t:'eq', tex:'\\begin{aligned}\\sum_{k}x[k]\\,h[n-k]&=\\sum_{m}x[n-m]\\,h[n-(n-m)]\\\\&=\\sum_{m}h[m]\\,x[n-m]=h[n]*x[n]\\end{aligned}', label:'Troque o índice',
      note:'Faça $m=n-k$. Quando $k$ percorre todos os inteiros, $m$ também percorre.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'warn', head:'Escolha a reflexão mais fácil', html:'Reflita o sinal cujo suporte dá os limites mais simples. A saída é a mesma.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$h[n]=\\delta[n-2]$.<div class="nsep"></div>Quanto vale $x[n]*h[n]$?',
        ask:{key:'m3-convsum-b', choices:['$x[n-2]$','$x[n+2]$','$x[2-n]$'], answer:0,
          why:'Em $\\sum_m h[m]\\,x[n-m]$ só $m=2$ sobrevive, o que deixa $x[n-2]$.'}}]}
  ]}
]},

{ id:'m3-steps', module:'M3', nav:'Refletir, deslocar, multiplicar, somar', title:'Refletir, Deslocar, Multiplicar, Somar', src:'p. 15',
  objective:'Nomear o procedimento e explicar o papel da reflexão.',
  keywords:'refletir deslocar multiplicar somar passos da convolucao procedimento correlacao reflexao', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 3 · A soma de convolução', src:'p. 15'},
  {t:'title', text:'Refletir, Deslocar, Multiplicar, Somar'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$h[n]$','renomeie: $h[k]$','reflita: $h[-k]$','desloque: $h[1-k]$','desloque: $h[2-k]$','desloque: $h[3-k]$']},
      svg:v=>{
      /* Frame 0 is h[n]. Frame 1 renames the index n as k: the samples stay
         where they are. Frame 2 mirrors every sample about k = 0. Frames 3 to 5
         move the mirrored samples right by n = 1, 2, 3. */
      const hs=[1,0.6,0.3], k=v?v.frame:0, f=cl(k-1), s=Math.max(0,Math.min(3,k-2)), sn=Math.round(s);
      const a=P.Axes({w:560,h:380,xr:[-4,6],yr:[-0.25,1.45],xlabel:k<0.5?'n':'k',ylabel:'\\text{amplitude}',pad:{l:50,r:24,t:20,b:34},xtarget:11,ytarget:3});
      hs.forEach((val,j)=>a.stem([[j*(1-2*f)+s,val]],{color:C.h}));
      fade(a,Math.min(cl(k),cl(2-k)),()=>{
        a.note(-3.8,1.3,'n\\;\\to\\;k',{anchor:'start',color:C.coral,fs:16,tex:true});
        a.note(-3.8,1.19,'\\text{mesmas amostras, novo nome de índice}',{anchor:'start',color:C.coral,fs:14,tex:true}); });
      if(k>2) fade(a,cl(k-2),()=>{ a.vline(s,{color:C.coral,dash:'4 4'});
        a.note(s+0.15,1.18,`k=n=${sn}`,{anchor:'start',color:C.coral,fs:15,tex:true}); });
      const names=['h[n]','h[k]','h[-k]','h[1-k]','h[2-k]','h[3-k]'], i=Math.min(5,Math.floor(k)), fr=k-i;
      fade(a,1-fr,()=>a.note(5.7,1.33,names[i],{anchor:'end',color:C.h,fs:16,tex:true}));
      if(i<5) fade(a,fr,()=>a.note(5.7,1.33,names[i+1],{anchor:'end',color:C.h,fs:16,tex:true}));
      return a.svg(); },
      caption:'Renomear $n$ como $k$ não move nada. Um $h$ assimétrico mostra a reflexão. Após cada deslocamento, a amostra $h[0]$ fica em $k=n$.'}
  ], right:[
    {t:'note', kind:'def', head:'Método', html:'<ol class="steps"><li>Renomeie $n$ como $k$ e depois reflita: $h[k]\\to h[-k]$.</li><li>Desloque: mova de $n$ para obter $h[n-k]$.</li><li>Multiplique por $x[k]$ e some em $k$.</li><li>Repita para cada $n$.</li></ol>'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'warn', head:'Leia o argumento', html:'Em $h[n-k]$ a variável é $k$. A amostra $h[0]$ fica onde $n-k=0$, isto é, em $k=n$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'err', head:'Não pule a reflexão', html:'Sem a reflexão, a soma $\\sum_k x[k]\\,h[k-n]$ é uma correlação, não uma convolução. Um $h$ simétrico esconde esse erro.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$h[k]=\\{1,\\,0.6,\\,0.3\\}$ em $k=0,1,2$, e $n=3$.<div class="nsep"></div>Onde fica a amostra $0.3$ de $h[n-k]$?',
        ask:{key:'m3-steps', choices:['$k=1$','$k=3$','$k=5$'], answer:0,
          why:'$h[3-k]=h[2]=0.3$ quando $3-k=2$, isto é, em $k=1$.'}}]}
  ]}
]},

{ id:'m3-ex-dt1', module:'M3', nav:'Exemplo resolvido · sequências finitas', title:'Convolução como Soma de Cópias', src:'pp. 15–16',
  objective:'Escrever a convolução de duas sequências finitas como soma de cópias deslocadas de h.',
  keywords:'exemplo convolucao sequencias finitas superposicao respostas ao impulso deslocadas copias', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 3 · Exemplo resolvido', src:'pp. 15–16'},
  {t:'title', text:'Convolução como Soma de Cópias'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$x[n]$','$x[0]\\,h[n]$','$+\\,2h[n-1]$','$\\text{soma de }2$','$+\\,h[n-2]$','$\\text{soma de }3$','$+\\,2h[n-3]$','$y[n]$']},
      svg:v=>{
      /* Frame 0 is the input, frame 1 the first copy. Each later copy takes two
         frames: it rises alone in violet over the faded sum so far, then the
         next frame adds it in and the green sum returns to full strength. */
      const xs=[1,2,1,2], h=n=>(n===0||n===1)?1:0, k=v?v.frame:0, LO=0.25;
      const a=P.Axes({w:560,h:380,xr:[-1,6],yr:[-0.3,3.9],xlabel:'n',ylabel:'\\text{amplitude}',pad:{l:48,r:24,t:20,b:34},xtarget:8,ytarget:3});
      const nz=f=>disc(f,-1,6).filter(p=>p[1]>1e-9);
      const copy=(j,s)=>nz(n=>s*xs[j]*h(n-j));
      const tag=j=>a.note(j+1.15,xs[j],['h[n]','2h[n-1]','h[n-2]','2h[n-3]'][j],{anchor:'start',color:C.mid,fs:16,tex:true});
      const sum=(m,t)=>nz(n=>{ let s=0; for(let j=0;j<m;j++) s+=xs[j]*h(n-j); return s+t*xs[m]*h(n-m); });
      fade(a,1-cl(k),()=>a.stem(disc(n=>(n>=0&&n<=3)?xs[n]:0,-1,6),{color:C.in}));
      if(k>0&&k<=1){ a.stem(copy(0,cl(k)),{color:C.mid}); fade(a,cl(k),()=>tag(0)); }
      else if(k>1){
        const seg=Math.min(6,Math.ceil(k-1e-9)-1), j=Math.ceil(seg/2), t=cl(k-seg);
        if(seg%2){
          if(j===1){ fade(a,1-t,()=>{ a.stem(copy(0,1),{color:C.mid}); tag(0); }); fade(a,LO*t,()=>a.stem(sum(1,0),{color:C.out})); }
          else fade(a,1-(1-LO)*t,()=>a.stem(sum(j,0),{color:C.out}));
          a.stem(copy(j,t),{color:C.mid}); fade(a,t,()=>tag(j));
        } else {
          fade(a,1-t,()=>{ a.stem(copy(j,1),{color:C.mid}); tag(j); });
          fade(a,LO+(1-LO)*t,()=>a.stem(sum(j,t),{color:C.out}));
        }
      }
      return a.svg(); },
      caption:'Avance pelos quadros. Cada amostra de $x$ soma uma cópia de $h$, atrasada até essa amostra e escalada por seu valor; o quadro seguinte a soma ao total.'},
    {t:'legend', items:[['in','$x[n]$'],['mid','$\\text{nova cópia}$'],['out','$\\text{soma até aqui}$']]}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$x[n]=\\{1,2,1,2\\}$ em $n=0,\\dots,3$ e $h[n]=\\{1,1\\}$ em $n=0,1$.<div class="nsep"></div>Quantas cópias deslocadas de $h$ formam $y[n]$?',
      ask:{key:'m3-ex-dt1', choices:['$2$','$4$','$5$'], answer:1}},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Método', html:'Escreva a soma termo a termo. Só $k=0,1,2,3$ têm $x[k]\\neq0$, então restam quatro termos.'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', tex:'\\begin{aligned}y[n]&=\\sum_{k}x[k]\\,h[n-k]\\\\&=x[0]h[n]+x[1]h[n-1]+x[2]h[n-2]+x[3]h[n-3]\\\\&=h[n]+2h[n-1]+h[n-2]+2h[n-3]\\\\&=\\delta[n]+3\\delta[n-1]+3\\delta[n-2]+3\\delta[n-3]+2\\delta[n-4]\\end{aligned}', label:'Expanda a soma'}]}
  ]}
]},

{ id:'m3-ex-dt2', module:'M3', nav:'Exemplo resolvido · geométrica', title:'Duas Sequências Infinitas', src:'pp. 16–17',
  objective:'Montar o exemplo geométrico e dividi-lo em dois casos pela sobreposição.',
  keywords:'serie geometrica convolucao u[n] (1/2)^n divisao em casos sobreposicao suporte', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 3 · Exemplo resolvido', src:'pp. 16–17'},
  {t:'title', text:'Duas Sequências Infinitas'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$x[n]$','renomeie: $x[k]$','$u[k]$','reflita: $u[-k]$','desloque: $u[-2-k]$','desloque: $u[-k]$','desloque: $u[1-k]$','desloque: $u[2-k]$','desloque: $u[3-k]$','desloque: $u[4-k]$','desloque: $u[5-k]$','$y[n]$']},
      svg:v=>{
      /* Frame 0 is x[n]; frame 1 renames n as k. Frame 2 adds h[k] = u[k] and
         frame 3 mirrors it about k = 0. From frame 4 the flipped step sits at
         n = -2, 0, 1, ..., 5; the samples of x[k] under it turn green and are
         summed. The last frame keeps only y[n], which rises toward 2. */
      const k=v?v.frame:0, f=cl(k-2), S=[0,0,0,0,-2,0,1,2,3,4,5,5], L=11;
      const i=Math.min(L,Math.floor(k)), fr=k-i, s=S[i]+(i<L?(S[i+1]-S[i])*fr:0), sn=S[Math.round(k)];
      const a=P.Axes({w:560,h:380,xr:[-9,8],yr:[-0.2,2.8],xlabel:k<0.5||k>10.5?'n':'k',ylabel:'\\text{amplitude}',pad:{l:48,r:24,t:20,b:34},xtarget:9,ytarget:3});
      const xk=m=>m>=0?Math.pow(0.5,m):0, g=1-cl(k-10);
      /* the overlap 0 <= k <= n, where x[k] h[n-k] is not zero */
      if(k>3&&s>-0.5) fade(a,g*cl(k-3),()=>{
        a.rect(-0.45,0,s+0.45,1.18,{fill:'rgba(74,122,70,.26)'});
        a.note(-8.8,1.45,'\\text{sombreado: }x[k]\\,h[n-k]\\neq0',{anchor:'start',color:C.out,fs:15,tex:true}); });
      fade(a,g*cl(k-1),()=>{
        const hp=[]; for(let j=0;j<=17;j++){ const p=j*(1-2*f)+s; if(p>=-9.01&&p<=8.01) hp.push([p,1]); }
        a.stem(hp,{color:C.h,r:6.5,width:1.4}); });
      const on=cl(k-3);
      fade(a,g,()=>{
        a.stem(disc(m=>on>0.5&&m>=0&&m<=sn?0:xk(m),-9,8),{color:C.in});
        if(on>0.5) a.stem(disc(m=>m>=0&&m<=sn?xk(m):0,-9,8),{color:C.out,r:3.4}); });
      if(k>3) fade(a,g*on,()=>{ a.poly([[s,-0.2],[s,1.3]],{color:C.coral,dash:'4 4',width:1});
        a.note(s+0.15,1.12,'k=n',{anchor:'start',color:C.coral,fs:15,tex:true}); });
      fade(a,cl(k-10),()=>{ a.hline(2,{color:C.coral,dash:'3 5'});
        a.stem(disc(n=>n>=0?2-Math.pow(0.5,n):0,-9,8),{color:C.out,r:3});
        a.note(-8.8,2.2,'y[n]\\to 2',{anchor:'start',color:C.coral,fs:16,tex:true}); });
      const names=['x[n]','x[k]','u[k]','u[-k]','u[-2-k]','u[-k]','u[1-k]','u[2-k]','u[3-k]','u[4-k]','u[5-k]',''];
      /* each shift writes y[n] from the sum: the overlap sets the limits, then
         the terms are added */
      const Y=(n,last)=>[`y[${n}]=\\sum_k x[k]\\,u[${n}-k]`,`=\\sum_{k=0}^{${n}}\\left(\\tfrac12\\right)^k`,last];
      const ys=[[],[],[],[],['y[-2]=\\sum_k x[k]\\,u[-2-k]','=0\\quad(\\text{sem sobreposição})'],Y(0,'=1'),Y(1,'=1+\\tfrac12=1.5'),Y(2,'=1.5+\\tfrac14=1.75'),
        Y(3,'=1.75+\\tfrac18=1.875'),Y(4,'=1.875+\\tfrac1{16}=1.9375'),Y(5,'=1.9375+\\tfrac1{32}=1.96875'),[]];
      const lab=(q,al)=>fade(a,al,()=>{
        if(names[q]) a.note(-8.8,2.6,names[q],{anchor:'start',color:q<2?C.in:C.h,fs:16,tex:true});
        ys[q].forEach((t,r)=>a.note(-8.8+(r?0.6:0),2.34-0.26*r,t,{anchor:'start',color:C.out,fs:16,tex:true})); });
      lab(i,1-fr); if(i<L) lab(i+1,fr);
      return a.svg(); },
      caption:'Renomeie, reflita e deslize o degrau. $u[n-k]$ vale 1 para $k\\le n$. As amostras verdes de $x[k]$ ficam sob ele, e sua soma é $y[n]$. O último quadro mostra só $y[n]$.'},
    {t:'legend', items:[['in','$x[k]$'],['h','$h[n-k]=u[n-k]$'],['out','$y[n]$']]}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$x[n]=\\left(\\tfrac12\\right)^{n}u[n]$ e $h[n]=u[n]$.<div class="nsep"></div>Quando $n\\to\\infty$, de que valor $y[n]$ se aproxima?',
      ask:{key:'m3-ex-dt2', choices:['$1$','$2$','$\\infty$'], answer:1}},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Método', html:'<ol class="steps"><li>$u[k]$ mantém só $k\\ge0$.</li><li>$u[n-k]$ mantém só $k\\le n$.</li><li>Divida pelo sinal algébrico de $n$.</li></ol>'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', tex:'x[k]\\,h[n-k]=0\\ \\text{ para todo }k\\quad\\Rightarrow\\quad y[n]=0', label:'Caso I · $n<0$',
        note:'Nenhum $k$ satisfaz ao mesmo tempo $k\\ge0$ e $k\\le n<0$.'}]},
    {t:'reveal', at:3, items:[
      {t:'eq', tex:'y[n]=\\sum_{k=-\\infty}^{\\infty}x[k]\\,h[n-k]=\\sum_{k=0}^{n}\\left(\\tfrac12\\right)^{k}', label:'Caso II · $n\\ge0$',
        note:'$x[k]\\,h[n-k]=\\left(\\tfrac12\\right)^{k}$ em $0\\le k\\le n$, onde os dois degraus valem 1, e $0$ nos demais pontos.'}]}
  ]}
]},

{ id:'m3-ex-dt2-b', module:'M3', nav:'Exemplo resolvido · a soma geométrica', title:'Soma da Série Geométrica', src:'pp. 16–17',
  objective:'Calcular a soma geométrica finita e verificar o resultado.',
  keywords:'soma geometrica finita razao acumulador soma cumulativa limite verificacao', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 3 · Exemplo resolvido', src:'pp. 16–17'},
  {t:'title', text:'Soma da Série Geométrica'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, sketch:{label:'Esboce $y[n]$ nos eixos e depois confira.'}, svg:()=>{
      const a=P.Axes({w:560,h:380,xr:[-2,11],yr:[-0.2,2.5],xlabel:'n',ylabel:'y[n]',pad:{l:48,r:24,t:20,b:34},xtarget:8,ytarget:3});
      skArea(a);
      fade(a,0.35,()=>a.stem(disc(n=>n>=0?Math.pow(0.5,n):0,-2,11),{color:C.ink}));
      /* in projector mode the label is wider than the gap between stems, so it moves left of the vertical axis */
      if(P.labelScale()>1) a.note(-0.3,0.6,'x[n]',{anchor:'end',color:C.ink,fs:15,tex:true});
      else a.note(1.2,0.75,'x[n]',{anchor:'start',color:C.ink,fs:15,tex:true});
      a.raw('<g class="sk-key">');
      a.hline(2,{color:C.coral,dash:'3 5'});
      a.stem(disc(n=>n>=0?2-Math.pow(0.5,n):0,-2,11),{color:C.out,r:3});
      a.note(10.7,2.2,'y[n]\\to 2',{anchor:'end',color:C.coral,fs:15,tex:true});
      a.raw('</g>');
      return a.svg(); },
      caption:'As hastes claras são $x[n]$. A saída é a soma cumulativa da entrada. Esboce-a e depois mostre a resposta.'}
  ], right:[
    {t:'eq', side:true, tex:'\\sum_{k=m}^{n}a\\,r^{k}=\\frac{a\\bigl(r^{m}-r^{n+1}\\bigr)}{1-r}', label:'Soma geométrica finita',
      note:'Basta que $r\\neq1$.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\begin{aligned}y[n]&=\\frac{1-\\left(\\tfrac12\\right)^{n+1}}{1-\\tfrac12}\\\\&=2-2\\left(\\tfrac12\\right)^{n+1}\\\\&=2-\\left(\\tfrac12\\right)^{n}\\end{aligned}', label:'Caso II, calculado',
        note:'Aqui $a=1$, $m=0$ e $r=\\tfrac12$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'ok', head:'Solução e verificação', html:'$y[n]=\\left(2-\\left(\\tfrac12\\right)^{n}\\right)u[n]$. Em $n=0$ dá $1=x[0]h[0]$, e $y[n]\\to2$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'warn', head:'O acumulador', html:'$h[n]=u[n]$ forma a soma cumulativa da entrada. Esta entrada tem soma finita, mas o acumulador continua não sendo estável no sentido BIBO.'}]}
  ]}
]},

REAL_CONVSUM,

{ id:'m3-lab-e', module:'M3', nav:'Laboratório {lab} · Soma de convolução', title:'Laboratório {lab} — Soma de Convolução, Passo a Passo', src:'pp. 15–17',
  objective:'Refletir, deslocar, multiplicar e somar em três casos de tempo discreto.',
  slide:true, keywords:'laboratorio soma de convolucao refletir deslocar multiplicar somar', steps:0, blocks:[
  {t:'eyebrow', text:'Laboratório interativo', src:'pp. 15–17'},
  {t:'title', text:'Laboratório {lab} · Soma de Convolução'},
  {t:'lab', id:'E'}
]},

{ id:'m3-code-convsum', module:'M3', nav:'Código · Soma de convolução', title:'Soma de Convolução em Código', src:'pp. 15–17',
  objective:'Calcular somas de convolução em MATLAB e em Python, e prever cada resultado antes de executar.',
  keywords:'codigo matlab python conv convolve refletir deslocar multiplicar somar geometrica correlacao executar',
  slide:true, steps:0, budget:'a code page: the program draws its own figure', blocks:[
  {t:'eyebrow', text:'Módulo 3 · A soma de convolução em código', src:'pp. 15–17'},
  {t:'title', text:'Soma de Convolução em Código'},
  {t:'raw', html:()=>CODEBANK.page('m3-code-convsum')}
]},

/* ================================================ 3.3 the convolution integral */

{ id:'m3-convint', module:'M3', nav:'A integral de convolução', title:'Dedução da Integral de Convolução', src:'pp. 17–18',
  objective:'Transpor a dedução da soma de convolução para o tempo contínuo.',
  keywords:'integral de convolucao tempo continuo peneiramento pulsos estreitos deducao', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 3 · A integral de convolução', src:'pp. 17–18'},
  {t:'title', text:'Dedução da Integral de Convolução'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$x(\\tau)$','$\\Delta=1$','$\\Delta=0.5$','$\\Delta=0.25$','$\\Delta=0.1$','$\\Delta=0.05$','$\\Delta=0.02$']},
      svg:v=>{
      /* Frame 0 is x(τ). Frames 1–6 cover it with pulses of width Δ whose
         height is the value of x at the left edge; between two frames the two
         pulse trains cross-fade. */
      const x=t=>t>0?2.2*t*Math.exp(-t):0, k=v?v.frame:0;
      const a=P.Axes({w:560,h:380,xr:[-1,7],yr:[-0.1,1.1],xlabel:'\\tau',ylabel:'\\text{amplitude}',pad:{l:50,r:24,t:20,b:34},xtarget:9,ytarget:3});
      const train=D=>{ const pts=[[0,0]]; for(let t=0;t<7-1e-9;t+=D){ pts.push([t,x(t)],[Math.min(t+D,7),x(t)]); }
        pts.push([7,0]); a.area(t=>x(Math.floor(t/D+1e-9)*D),0,7,{n:2400,color:'rgba(106,90,146,.16)'});
        a.poly(pts,{color:C.mid,width:1.6}); };
      const lo=Math.floor(k), w=k-lo, Ds=[0,1,0.5,0.25,0.1,0.05,0.02];
      if(lo>=1) fade(a,1-w,()=>train(Ds[lo]));
      if(lo+1<=6&&w>0) fade(a,w,()=>train(Ds[lo+1]));
      a.curve(x,{color:C.in,n:900});
      return a.svg(); },
      caption:'Cada pulso tem área $x(k\\Delta)\\,\\Delta$. Quando $\\Delta\\to0$, os pulsos se tornam impulsos de peso $x(\\tau)\\,\\d\\tau$.'},
    {t:'legend', items:[['in','$x(\\tau)$'],['mid','$\\text{pulsos de largura }\\Delta$']]}
  ], right:[
    {t:'eq', tex:'x(t)=\\int_{-\\infty}^{\\infty}x(\\tau)\\,\\delta(t-\\tau)\\,\\d\\tau', label:'Represente a entrada',
      note:'É o peneiramento com os nomes trocados, e $\\delta(\\tau-t)=\\delta(t-\\tau)$.'},
    {t:'reveal', at:1, items:[
      {t:'eq', key:true, tex:'\\begin{aligned}y(t)&=\\int x(\\tau)\\,S\\bigl\\{\\delta(t-\\tau)\\bigr\\}\\,\\d\\tau\\\\&=\\int_{-\\infty}^{\\infty}x(\\tau)\\,h(t-\\tau)\\,\\d\\tau=x(t)*h(t)\\end{aligned}', label:'Integral de convolução',
        note:'Aplique $S$ aos dois lados. A linearidade leva a integral e o peso $x(\\tau)$ para fora de $S$. A invariância no tempo dá $h(t-\\tau)$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$h(t)=\\delta(t-2)$.<div class="nsep"></div>Quanto vale $x(t)*h(t)$?',
        ask:{key:'m3-convint', choices:['$x(t-2)$','$x(t+2)$','$x(2)$'], answer:0,
          why:'O peneiramento mantém só $\\tau=t-2$, então o sistema é um atraso de 2.'}}]}
  ]}
]},

{ id:'m3-convint-b', module:'M3', nav:'A segunda forma', title:'A Segunda Forma da Integral', src:'pp. 17–18',
  objective:'Deduzir a segunda forma por substituição e montar um argumento refletido na ordem certa.',
  keywords:'integral de convolucao comutativa substituicao sigma reflexao deslocamento delta(-t+5)', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 3 · A integral de convolução', src:'pp. 17–18'},
  {t:'title', text:'A Segunda Forma da Integral'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$v(t)=\\delta(t+5)$','$v(-t)=\\delta(-t+5)$']},
      svg:v=>{
      /* the reversal mirrors the impulse about t = 0, from -5 to +5 */
      const f=cl(v?v.frame:0), p=-5*(1-2*f);
      const a=P.Axes({w:560,h:380,xr:[-8,8],yr:[-0.25,1.5],xlabel:'t',ylabel:'\\text{amplitude}',pad:{l:48,r:24,t:20,b:34},xtarget:9,ytarget:3});
      a.impulse(p,1,{color:C.mid,labelText:'1'});
      a.note(p,1.3,f<0.5?'\\delta(t+5)':'\\delta(-t+5)',{anchor:'middle',color:C.mid,fs:16,tex:true});
      return a.svg(); },
      caption:'Primeiro desloque, depois reflita. O impulso de $\\delta(-t+5)$ fica em $t=+5$, não em $t=-5$.'}
  ], right:[
    {t:'eq', tex:'\\begin{aligned}\\int_{-\\infty}^{\\infty}x(\\tau)\\,h(t-\\tau)\\,\\d\\tau&=\\int_{+\\infty}^{-\\infty}x(t-\\sigma)\\,h(\\sigma)\\,(-\\d\\sigma)\\\\&=\\int_{-\\infty}^{\\infty}h(\\sigma)\\,x(t-\\sigma)\\,\\d\\sigma\\end{aligned}', label:'Substitua $\\sigma=t-\\tau$',
      note:'Os limites se invertem, e $\\d\\tau=-\\d\\sigma$ os desinverte. Logo $x*h=h*x$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'warn', head:'Desloque, depois reflita', html:'Para $\\delta(-t+5)$, forme primeiro $v(t)=\\delta(t+5)$ e depois $v(-t)$. Escrever os dois passos evita um erro de sinal algébrico nos limites.<div class="nsep"></div>O impulso é par, $\\delta(-t)=\\delta(t)$, logo $\\delta(-t+5)=\\delta\\bigl(-(t-5)\\bigr)=\\delta(t-5)$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'O impulso $\\delta(3-t)$.<div class="nsep"></div>Onde ele está?',
        ask:{key:'m3-convint-b', choices:['$t=3$','$t=-3$'], answer:0,
          why:'O argumento $3-t$ é zero em $t=3$.'}}]}
  ]}
]},

{ id:'m3-ex-ct1', module:'M3', nav:'Exemplo resolvido · limites pela sobreposição', title:'Limites pela Sobreposição', src:'pp. 18–19',
  objective:'Ler na sobreposição os limites dos dois casos do exemplo da exponencial e do degrau.',
  keywords:'convolucao continua exemplo e^{2t}u(-t) u(t-3) casos limites sobreposicao', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 3 · Exemplo resolvido', src:'pp. 18–19'},
  {t:'title', text:'Limites pela Sobreposição'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$h(\\tau)=u(\\tau-3)$','desloque: $h(t+\\tau)$','escale: $h(t-\\tau)$']},
      live:{controls:[{k:'t', label:'$t$', min:-2, max:6, step:0.25, v:1.5, frame:2, show:v=>'$'+num(v)+'$'}]},
      svg:v=>{
      /* Frame 0 is h(tau)=u(tau-3), edge at tau=3. Frame 1 shifts it to
         h(t+tau): the edge moves to tau=3-t. Frame 2 scales tau by -1, which
         mirrors it about tau=0 into h(t-tau): the edge lands at tau=t-3, the
         step now points left, and the slider moves it. */
      const k=v&&v.frame!=null?v.frame:2, t=v?v.t:1.5, sh=cl(k)*t, g=1-2*cl(k-1);
      const e=(3-sh)*g, hi=Math.min(0,e);
      const a=P.Axes({w:560,h:430,xr:[-5,7],yr:[-0.62,1.4],xlabel:'\\tau',ylabel:'\\text{amplitude}',pad:{l:50,r:24,t:96,b:34},xtarget:7,yticksOverride:[1]});
      if(k>1) fade(a,cl(k-1),()=>a.area(z=>z<=hi?Math.exp(2*z):0,-5,hi,{color:'rgba(74,122,70,.22)'}));
      /* In the shift frame the range of integration is drawn under the axis,
         from -infinity (the arrow) to the end of the overlap, min(0, t-3), and
         the integral is written out with the same limits. */
      if(k>1) fade(a,cl(k-1),()=>{
        const up=e<0?'t-3':'0', Y=a.sy(-0.34), L=a.sx(-4.9), R=a.sx(hi), w=1.6;
        a.raw(`<path d="M${L.toFixed(2)},${Y.toFixed(2)} H${R.toFixed(2)} M${R.toFixed(2)},${(Y-6).toFixed(2)} v12" fill="none" stroke="${C.out}" stroke-width="${w}"/>`);
        a.raw(`<path d="M${(L-2).toFixed(2)},${Y.toFixed(2)} l9,-4.5 l0,9 Z" fill="${C.out}"/>`);
        a.raw(`<line x1="${R.toFixed(2)}" y1="${a.sy(0).toFixed(2)}" x2="${R.toFixed(2)}" y2="${(Y-6).toFixed(2)}" stroke="${C.out}" stroke-width="1" stroke-dasharray="3 3"/>`);
        a.note(-4.9,-0.52,'-\\infty',{anchor:'start',color:C.out,fs:15,tex:true});
        a.note(hi,-0.52,up,{anchor:e<0?'middle':'start',dx:e<0?0:6,color:C.out,fs:15,tex:true});
        a.note(-4.6,1.4,'\\displaystyle y(t)=\\int_{-\\infty}^{\\infty}x(\\tau)\\,h(t-\\tau)\\,\\d\\tau=\\int_{-\\infty}^{'+up+'}e^{2\\tau}\\cdot 1\\,\\d\\tau',{anchor:'start',dy:-54,color:C.ink,fs:16,tex:true});
      });
      a.curve(z=>z<=0?Math.exp(2*z):0,{color:C.in,n:1200});
      a.curve(z=>(g>=0 ? z>=e : z<=e)?1:0,{color:C.h,n:1200});
      /* the edge marker keeps its old height, clear of the formula and the range */
      a.raw(`<line x1="${a.sx(e).toFixed(2)}" y1="${a.sy(1.4).toFixed(2)}" x2="${a.sx(e).toFixed(2)}" y2="${a.sy(-0.1).toFixed(2)}" stroke="${C.coral}" stroke-width="1" stroke-dasharray="4 4" opacity=".8"/>`);
      const names=['\\tau=3','\\tau=3-t','\\tau=t-3'], i=Math.min(2,Math.floor(k)), fr=k-i;
      /* the label sits on the side of the edge away from the amplitude axis */
      const rt=e>0||e<=-3, lab=(s,o)=>fade(a,o,()=>a.note(rt?e+0.15:e-0.15,1.25,s,{anchor:rt?'start':'end',color:C.coral,fs:15,tex:true}));
      lab(names[i],1-fr); if(i<2) lab(names[i+1],fr);
      return a.svg(); },
      caption:'Desloque $h(\\tau)$ para $h(t+\\tau)$, escale $\\tau$ por $-1$ para obter $h(t-\\tau)$, depois arraste $t$ e observe a borda $\\tau=t-3$. A área sombreada é $y(t)$.'},
    {t:'legend', items:[['in','$x(\\tau)$'],['h','$h(\\tau)$']]}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$x(t)=e^{2t}u(-t)$ e $h(t)=u(t-3)$.<div class="nsep"></div>Em que $t$ muda o limite superior da integral?',
      ask:{key:'m3-ex-ct1', choices:['$t=0$','$t=3$','$t=-3$'], answer:1}},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Método', html:'<ol class="steps"><li>$x(\\tau)\\neq0$ para $\\tau\\le0$.</li><li>$h(t-\\tau)\\neq0$ para $\\tau\\le t-3$.</li><li>A sobreposição termina em $\\min(0,\\,t-3)$.</li></ol>'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', tex:'y(t)=\\int_{-\\infty}^{t-3}e^{2\\tau}\\,\\d\\tau=\\Bigl[\\tfrac12e^{2\\tau}\\Bigr]_{-\\infty}^{t-3}=\\tfrac12e^{2(t-3)}', label:'Caso I · $t<3$'}]},
    {t:'reveal', at:3, items:[
      {t:'eq', tex:'y(t)=\\int_{-\\infty}^{0}e^{2\\tau}\\,\\d\\tau=\\Bigl[\\tfrac12e^{2\\tau}\\Bigr]_{-\\infty}^{0}=\\tfrac12', label:'Caso II · $t>3$'}]}
  ]}
]},

{ id:'m3-ex-ct1-b', module:'M3', nav:'Exemplo resolvido · os dois ramos', title:'Juntando os Dois Ramos', src:'pp. 18–19',
  objective:'Juntar os dois casos numa única resposta e verificá-la.',
  keywords:'convolucao continua solucao continuidade valor final integrador atrasado', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 3 · Exemplo resolvido', src:'pp. 18–19'},
  {t:'title', text:'Juntando os Dois Ramos'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, sketch:{label:'Esboce $y(t)$ nos eixos e depois confira.'}, svg:()=>{
      const a=P.Axes({w:560,h:380,xr:[-3,7],yr:[-0.1,1.2],xlabel:'t',ylabel:'y(t)',pad:{l:50,r:24,t:20,b:34},xtarget:11,ytarget:3});
      skArea(a);
      a.curve(t=>t<=0?Math.exp(2*t):0,{color:C.ink,opacity:.35,dash:'6 5',n:1200});
      a.note(P.labelScale()>1?-0.65:-0.2,1.05,'x(t)',{anchor:'end',color:C.ink,fs:15,tex:true});   /* clear of the tick number 1 when larger */
      a.raw('<g class="sk-key">');
      a.curve(t=>t<3?0.5*Math.exp(2*(t-3)):0.5,{color:C.out,n:1200});
      a.point(3,0.5,{color:C.coral});
      a.note(6.7,0.62,'y(t)',{anchor:'end',color:C.out,fs:15,tex:true});
      a.raw('</g>');
      return a.svg(); },
      caption:'A curva tracejada é $x(t)$. Esboce $y(t)$ a partir dos dois casos e depois mostre a resposta.'}
  ], right:[
    {t:'eq', tex:'y(t)=\\begin{cases}\\tfrac12\\,e^{2(t-3)},& t<3\\\\[2pt] \\tfrac12,& t>3\\end{cases}', label:'Solução'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Verificação', html:'Os dois ramos dão $\\tfrac12$ em $t=3$. O valor final é a área de $x$: $\\int_{-\\infty}^{0}e^{2\\tau}\\,\\d\\tau=\\tfrac12$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'warn', head:'Um integrador atrasado', html:'O degrau atrasado acumula a área de $x$ até $t-3$. Depois de $t=3$ ele contém toda a área, então a saída fica em $\\tfrac12$.'}]}
  ]}
]},

{ id:'m3-ex-ct2', module:'M3', nav:'Exemplo resolvido · uma janela móvel', title:'Uma Janela Percorrendo uma Rampa', src:'pp. 19–20',
  objective:'Montar o exemplo do retângulo e da rampa e achar cada fronteira entre casos.',
  keywords:'convolucao por partes retangulo rampa janela fronteiras casos', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 3 · Exemplo resolvido', src:'pp. 19–20'},
  {t:'title', text:'Uma Janela Percorrendo uma Rampa'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'t', label:'$t$', min:-0.5, max:3.5, step:0.05, v:1.5, show:v=>'$'+num(v)+'$'}]},
      svg:v=>{
      const t=v?v.t:1.5, lo=Math.max(0,t-1), hi=Math.min(2,t);
      const a=P.Axes({w:560,h:380,xr:[-1.5,4],yr:[-0.15,2.4],xlabel:'\\tau',ylabel:'\\text{amplitude}',pad:{l:50,r:24,t:20,b:34},xtarget:7,ytarget:3});
      if(hi>lo) a.area(z=>z,lo,hi,{color:'rgba(74,122,70,.22)'});
      a.curve(z=>(z>0&&z<2)?z:0,{color:C.h,n:1200});
      a.curve(z=>(z>t-1&&z<t)?1:0,{color:C.in,n:1200});
      return a.svg(); },
      caption:'Arraste $t$. A janela $t-1<\\tau<t$ percorre a rampa, e a área sombreada é $y(t)$.'},
    {t:'legend', items:[['h','$h(\\tau)$'],['in','$x(t-\\tau)$']]}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$x(t)=1$ em $0<t<1$ e $h(t)=t$ em $0<t<2$, ambos zero nos demais pontos.<div class="nsep"></div>Em que $t$ $y(t)$ é máximo?',
      ask:{key:'m3-ex-ct2', choices:['$t=1$','$t=2$','$t=3$'], answer:1}},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Método', html:'Use $y(t)=\\int h(\\tau)\\,x(t-\\tau)\\,\\d\\tau$ e reflita o retângulo. Seu suporte é a janela $t-1<\\tau<t$.'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', tex:'\\begin{aligned}t-1=0&\\;\\Rightarrow\\;t=1, & t=0&\\;\\Rightarrow\\;t=0\\\\t-1=2&\\;\\Rightarrow\\;t=3, & t=2&\\;\\Rightarrow\\;t=2\\end{aligned}', label:'Fronteiras entre casos',
        note:'Iguale cada borda móvel a cada borda fixa. Os valores $t=0,1,2,3$ dão cinco casos.'}]}
  ]}
]},

{ id:'m3-ex-ct2-b', module:'M3', nav:'Exemplo resolvido · cinco casos', title:'Os Cinco Casos', src:'pp. 19–20',
  objective:'Calcular a integral em cada caso do exemplo do retângulo e da rampa.',
  keywords:'convolucao por partes cinco casos integral limites primitiva', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 3 · Exemplo resolvido', src:'pp. 19–20'},
  {t:'title', text:'Os Cinco Casos'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$t<0$','$0<t<1$','$1<t<2$','$2<t<3$','$t>3$']},
      svg:v=>{
      const k=v?v.frame:0, T=[-0.3,0.6,1.55,2.5,3.6], j=Math.min(3,Math.floor(k)), t=T[j]+(T[j+1]-T[j])*(k-j), lo=Math.max(0,t-1), hi=Math.min(2,t);
      const a=P.Axes({w:560,h:470,xr:[-1.5,4],yr:[-0.75,2.4],xlabel:'\\tau',ylabel:'\\text{amplitude}',pad:{l:50,r:24,t:96,b:34},xtarget:7,ytarget:3,yticksOverride:[1,2]});
      if(hi>lo) a.area(z=>z,lo,hi,{color:'rgba(74,122,70,.22)'});
      a.curve(z=>(z>0&&z<2)?z:0,{color:C.h,n:1200});
      a.curve(z=>(z>t-1&&z<t)?1:0,{color:C.in,n:1200});
      /* The two moving edges of the window are marked under the axis, and the
         case condition above the plot compares them with the ramp's edges 0 and 2. */
      [[t-1,'t-1'],[t,'t']].forEach(([z,s])=>{
        a.raw(`<line x1="${a.sx(z).toFixed(2)}" y1="${a.sy(0).toFixed(2)}" x2="${a.sx(z).toFixed(2)}" y2="${a.sy(P.labelScale()>1?-0.34:-0.42).toFixed(2)}" stroke="${C.in}" stroke-width="1" stroke-dasharray="3 3"/>`);
        a.note(z,-0.62,s,{anchor:'middle',color:C.in,fs:15,tex:true}); });
      const conds=['t<0\\;\\Rightarrow\\;\\text{sem sobreposição}','t>0\\;\\text{e}\\;t-1<0\\;\\Rightarrow\\;0<t<1','t-1>0\\;\\text{e}\\;t<2\\;\\Rightarrow\\;1<t<2','t-1<2\\;\\text{e}\\;t>2\\;\\Rightarrow\\;2<t<3','t-1>2\\;\\Rightarrow\\;t>3\\;\\;(\\text{sem sobreposição})'];
      const i=Math.min(4,Math.floor(k)), fr=k-i, cond=(s,o)=>fade(a,o,()=>a.note(-1.4,2.4,s,{anchor:'start',dy:-62,color:C.ink,fs:16,tex:true}));
      cond(conds[i],1-fr); if(i<4) cond(conds[i+1],fr);
      return a.svg(); },
      caption:'Avance pelos cinco casos. Compare as bordas da janela, $t-1$ e $t$, com as bordas da rampa, $0$ e $2$. A região sombreada é o intervalo de integração.'},
    {t:'legend', items:[['h','$h(\\tau)$'],['in','$x(t-\\tau)$']]}
  ], right:[
    {t:'note', kind:'def', head:'Sem sobreposição', html:'Para $t<0$ e para $t>3$ a janela não alcança a rampa, então $y(t)=0$.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'y(t)=\\int_{0}^{t}\\tau\\,\\d\\tau=\\Bigl[\\tfrac12\\tau^{2}\\Bigr]_{0}^{t}=\\tfrac12t^{2}', label:'Caso II · $0<t<1$'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', tex:'\\begin{aligned}y(t)&=\\int_{t-1}^{t}\\tau\\,\\d\\tau=\\tfrac12t^{2}-\\tfrac12(t-1)^{2}\\\\&=t-\\tfrac12\\end{aligned}', label:'Caso III · $1<t<2$'}]},
    {t:'reveal', at:3, items:[
      {t:'eq', tex:'\\begin{aligned}y(t)&=\\int_{t-1}^{2}\\tau\\,\\d\\tau=2-\\tfrac12(t-1)^{2}\\\\&=-\\tfrac12t^{2}+t+\\tfrac32\\end{aligned}', label:'Caso IV · $2<t<3$'}]}
  ]}
]},

{ id:'m3-ex-ct2-c', module:'M3', nav:'Exemplo resolvido · o resultado', title:'Juntando os Cinco Casos', src:'pp. 19–20',
  objective:'Juntar os cinco casos e verificar continuidade, suporte e área.',
  keywords:'convolucao por partes solucao continuidade suporte area integral movel', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 3 · Exemplo resolvido', src:'pp. 19–20'},
  {t:'title', text:'Juntando os Cinco Casos'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'t', label:'$t$', min:-0.5, max:3.5, step:0.05, v:2, show:v=>'$'+num(v)+'$'}]},
      svg:v=>{
      const t=v?v.t:2, y=yCt2(t);
      const a=P.Axes({w:560,h:380,xr:[-0.5,3.6],yr:[-0.15,2.3],xlabel:'t',ylabel:'y(t)',pad:{l:50,r:24,t:20,b:34},xtarget:9,ytarget:3});
      a.curve(yCt2,{color:C.out,n:1400});
      /* The data cursor: guides from both axes to the point (t, y(t)); its value sits in the free top-right corner. */
      const seg=(x1,y1,x2,y2)=>a.raw(`<line x1="${a.sx(x1).toFixed(2)}" y1="${a.sy(y1).toFixed(2)}" x2="${a.sx(x2).toFixed(2)}" y2="${a.sy(y2).toFixed(2)}" stroke="${C.coral}" stroke-width="1" stroke-dasharray="3 3"/>`);
      seg(t,0,t,y); seg(0,y,t,y);
      a.point(t,y,{color:C.coral});
      a.note(3.5,2.1,'y('+num(t)+')='+num(y),{anchor:'end',color:C.coral,fs:16,tex:true});
      return a.svg(); },
      caption:'Arraste $t$. O cursor lê o valor de $y(t)$ em cada um dos cinco trechos.'}
  ], right:[
    {t:'eq', tex:'y(t)=\\begin{cases}0,&t<0\\\\ \\tfrac12t^{2},&0<t<1\\\\ t-\\tfrac12,&1<t<2\\\\ -\\tfrac12t^{2}+t+\\tfrac32,&2<t<3\\\\ 0,&t>3\\end{cases}', label:'Solução'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Verificação', html:'Os ramos coincidem em $t=1,2,3$, onde dão $\\tfrac12$, $\\tfrac32$ e $0$. As áreas somam $\\tfrac16+1+\\tfrac56=2=\\bigl(\\int x\\bigr)\\bigl(\\int h\\bigr)$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'warn', head:'Uma integral móvel', html:'Um retângulo de largura unitária acumula um segundo da entrada. A saída sobe enquanto a janela se preenche e desce quando a janela deixa a rampa.'},
      {t:'instr', head:'Exercício', html:'Repita com $x(t)=1$ em $0<t<3$ e o mesmo $h$. A janela agora é <em>mais larga</em> que a rampa, o que muda o caso do meio. Isso testa se a lista de fronteiras foi entendida, e não decorada.'}]}
  ]}
]},

REAL_CONVINT,

{ id:'m3-lab-n', module:'M3', nav:'Laboratório {lab} · Integral de convolução', title:'Laboratório {lab} — Integral de Convolução, Passo a Passo', src:'pp. 17–20',
  objective:'Ver a sobreposição definir os limites da integral de convolução.',
  slide:true, keywords:'laboratorio integral de convolucao sobreposicao limites casos', steps:0, blocks:[
  {t:'eyebrow', text:'Laboratório interativo', src:'pp. 17–20'},
  {t:'title', text:'Laboratório {lab} · Integral de Convolução'},
  {t:'lab', id:'N'}
]},

{ id:'m3-code-convint', module:'M3', nav:'Código · Integral de convolução', title:'Integral de Convolução em Código', src:'pp. 17–20',
  objective:'Aproximar integrais de convolução por somas em MATLAB e em Python, e prever cada resultado antes de executar.',
  keywords:'codigo matlab python integral de convolucao soma de riemann passo regra da area executar',
  slide:true, steps:0, budget:'a code page: the program draws its own figure', blocks:[
  {t:'eyebrow', text:'Módulo 3 · A integral de convolução em código', src:'pp. 17–20'},
  {t:'title', text:'Integral de Convolução em Código'},
  {t:'raw', html:()=>CODEBANK.page('m3-code-convint')}
]},

/* ================================================== 3.4 properties of convolution */

{ id:'m3-props', module:'M3', nav:'Comutativa e distributiva', title:'Propriedades Comutativa e Distributiva', src:'p. 20',
  objective:'Enunciar as propriedades comutativa e distributiva e ler a segunda como uma conexão em paralelo.',
  keywords:'comutativa distributiva paralelo interconexao soma de respostas ao impulso', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 3 · Propriedades da convolução', src:'p. 20'},
  {t:'title', text:'Propriedades Comutativa e Distributiva'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>P.blocks({w:560,h:400,items:[
      {t:'arrow',x1:20,y1:110,x2:110,y2:110},
      {t:'line',d:'M110 110 v-55 h40 M110 110 v55 h40'},
      {t:'box',x:150,y:33,w:120,h:44,label:'h_1',tex:true},{t:'box',x:150,y:143,w:120,h:44,label:'h_2',tex:true},
      {t:'line',d:'M270 55 h70 v41 M270 165 h70 v-41'},
      {t:'sum',x:340,y:110},
      {t:'arrow',x1:354,y1:110,x2:450,y2:110},
      {t:'text',x:60,y:96,label:'x',tex:true,fs:17},{t:'text',x:410,y:96,label:'y',tex:true,fs:17},
      {t:'text',x:280,y:240,label:'\\equiv',tex:true,fs:26},
      {t:'arrow',x1:60,y1:320,x2:190,y2:320},
      {t:'box',x:190,y:296,w:150,h:48,label:'h_1+h_2',tex:true},
      {t:'arrow',x1:340,y1:320,x2:470,y2:320},
      {t:'text',x:120,y:306,label:'x',tex:true,fs:17},{t:'text',x:410,y:306,label:'y',tex:true,fs:17}
    ]}), caption:'Dois sistemas em paralelo, com as saídas somadas, agem como um único sistema com resposta ao impulso $h_1+h_2$.'}
  ], right:[
    {t:'eq', side:true, tex:'x*h=h*x', label:'Comutativa',
      note:'A entrada e a resposta ao impulso têm o mesmo papel na álgebra.'},
    {t:'reveal', at:1, items:[
      {t:'eq', key:true, tex:'\\begin{aligned}x*(h_1+h_2)&=\\sum_k x[k]\\bigl(h_1[n-k]+h_2[n-k]\\bigr)\\\\&=x*h_1+x*h_2\\end{aligned}', label:'Distributiva',
        note:'Separe a soma termo a termo. O mesmo passo vale para a integral.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$h_1[n]=\\delta[n]$ e $h_2[n]=\\delta[n-1]$ estão ligados em paralelo.<div class="nsep"></div>Qual é a resposta ao impulso combinada?',
        ask:{key:'m3-props', choices:['$\\delta[n]+\\delta[n-1]$','$\\delta[n-1]$','$\\delta[n]\\,\\delta[n-1]$'], answer:0,
          why:'Caminhos em paralelo somam suas respostas ao impulso.'}}]}
  ]}
]},

{ id:'m3-props-b', module:'M3', nav:'Cascatas e inversos', title:'Cascatas e Sistemas Inversos', src:'pp. 20–21',
  objective:'Enunciar a propriedade associativa, lê-la como uma cascata e definir o sistema inverso.',
  keywords:'associativa cascata serie interconexao ordem sistema inverso h*g=delta', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 3 · Propriedades da convolução', src:'pp. 20–21'},
  {t:'title', text:'Cascatas e Sistemas Inversos'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>P.blocks({w:560,h:420,items:[
      {t:'arrow',x1:20,y1:110,x2:110,y2:110},{t:'box',x:110,y:86,w:100,h:48,label:'h_1',tex:true},
      {t:'arrow',x1:210,y1:110,x2:300,y2:110},{t:'box',x:300,y:86,w:100,h:48,label:'h_2',tex:true},
      {t:'arrow',x1:400,y1:110,x2:490,y2:110},
      {t:'text',x:60,y:96,label:'x',tex:true,fs:17},{t:'text',x:255,y:96,label:'w',tex:true,fs:17},{t:'text',x:450,y:96,label:'y',tex:true,fs:17},
      {t:'text',x:280,y:220,label:'\\equiv',tex:true,fs:26},
      {t:'arrow',x1:60,y1:320,x2:190,y2:320},
      {t:'box',x:190,y:296,w:150,h:48,label:'h_1*h_2',tex:true},
      {t:'arrow',x1:340,y1:320,x2:470,y2:320},
      {t:'text',x:120,y:306,label:'x',tex:true,fs:17},{t:'text',x:410,y:306,label:'y',tex:true,fs:17}
    ]}), caption:'Dois sistemas em cascata agem como um único sistema com resposta ao impulso $h_1*h_2$.'}
  ], right:[
    {t:'eq', key:true, tex:'x*(h_1*h_2)=(x*h_1)*h_2', label:'Associativa',
      note:'Junto com a comutatividade, a ordem de dois sistemas LIT em cascata não importa.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'err', head:'Só sistemas LIT', html:'Um amplificador que satura seguido de um filtro não é o filtro seguido do amplificador. Trocar a ordem exige que os dois sistemas sejam LIT.'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', side:true, tex:'h*g=\\delta', label:'Sistema inverso',
        note:'$g$ desfaz $h$: a cascata devolve a entrada inalterada.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$h_1[n]=\\delta[n]-\\delta[n-1]$ e $h_2[n]=u[n]$ estão em cascata.<div class="nsep"></div>Quanto vale $h_1*h_2$?',
        ask:{key:'m3-props-b', choices:['$\\delta[n]$','$u[n]$','$\\delta[n-1]$'], answer:0,
          why:'$u[n]-u[n-1]=\\delta[n]$, então os dois sistemas são inversos um do outro.'}}]}
  ]}
]},

{ id:'m3-lti-props', module:'M3', nav:'Memória e causalidade a partir de h', title:'Memória e Causalidade a partir de h', src:'p. 21',
  objective:'Dar os testes na resposta ao impulso para um sistema LIT sem memória e para um causal.',
  keywords:'LIT sem memoria causal resposta ao impulso criterio h=a delta h=0 para n<0', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 3 · Propriedades dos sistemas LIT', src:'p. 21'},
  {t:'title', text:'Memória e Causalidade a partir de $h$'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=P.Axes({w:560,h:380,xr:[-6,9],yr:[-0.3,1.5],xlabel:'n',ylabel:'h[n]',pad:{l:50,r:24,t:20,b:34},xtarget:8,ytarget:3});
      a.rect(-6,-0.3,-0.5,1.5,{fill:'rgba(166,59,42,.08)'});
      a.stem(disc(n=>n>=0?Math.pow(0.7,n):0,-6,9),{color:C.h});
      a.note(-3.25,1.25,'\\text{zero para um }h\\text{ causal}',{anchor:'middle',color:C.err,fs:15,tex:true});
      return a.svg(); },
      caption:'$h[n]=0.7^{\\,n}u[n]$ é zero para todo $n<0$, então o sistema é causal. Ele não é sem memória.'}
  ], right:[
    {t:'eq', tex:'y[n]=\\sum_k x[k]\\,a\\,\\delta[n-k]=a\\,x[n]', label:'Sem memória · $h[n]=a\\,\\delta[n]$',
      note:'Um $h$ não nulo fora de $n=0$ lê outro instante. Em tempo contínuo o teste é $h(t)=a\\,\\delta(t)$.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\begin{aligned}y[n]&=\\sum_{k=0}^{\\infty}h[k]\\,x[n-k]\\\\&=h[0]x[n]+h[1]x[n-1]+\\cdots\\end{aligned}', label:'Causal · $h[n]=0$ para $n<0$',
        note:'Todo índice de entrada $n-k$ é no máximo $n$. Em tempo contínuo o teste é $h(t)=0$ para $t<0$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$h[n]=\\delta[n+1]$.<div class="nsep"></div>O sistema é causal?',
        ask:{key:'m3-lti-props', choices:['Causal','Não causal'], answer:1,
          why:'$h[-1]=1\\neq0$. A saída é $y[n]=x[n+1]$, uma amostra futura.'}}]}
  ]}
]},

{ id:'m3-lti-stable', module:'M3', nav:'Estabilidade a partir de h', title:'Estabilidade a partir de h', src:'p. 21',
  objective:'Enunciar o teste de estabilidade em h e provar que ele é suficiente.',
  keywords:'estavel BIBO absolutamente somavel integravel desigualdade triangular suficiencia estabilidade', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 3 · Propriedades dos sistemas LIT', src:'p. 21'},
  {t:'title', text:'Estabilidade a partir de $h$'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=P.Axes({w:560,h:380,xr:[-1,12],yr:[0,18],xlabel:'N',ylabel:'S_N',pad:{l:52,r:24,t:20,b:34},xtarget:8,ytarget:4});
      a.stem(disc(N=>N+1,0,12),{color:C.err,r:3});
      a.stem(disc(N=>(1-Math.pow(0.7,N+1))/0.3,0,12),{color:C.out});
      a.hline(10/3,{color:C.coral,dash:'4 4'});
      a.note(1.5,4.25,'\\tfrac{10}{3}',{anchor:'middle',color:C.coral,fs:16,tex:true});
      return a.svg(); },
      caption:'As somas parciais $S_N=\\sum_{k=0}^{N}|h[k]|$ de $0.7^{\\,k}$ se estabilizam em $10/3$. As de $u[k]$ crescem sem limite.'},
    {t:'legend', items:[['out','$h=0.7^{\\,n}u[n]$'],['err','$h=u[n]$']]}
  ], right:[
    {t:'eq', key:true, side:true, tex:'\\sum_{k=-\\infty}^{\\infty}\\bigl|h[k]\\bigr|<\\infty', label:'Estável (BIBO) · o teste',
      note:'$h$ deve ser absolutamente somável. Em tempo contínuo, $\\int|h(t)|\\,\\d t<\\infty$.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\begin{aligned}|y[n]|&=\\Bigl|\\sum_k h[k]\\,x[n-k]\\Bigr|\\\\&\\le\\sum_k|h[k]|\\,|x[n-k]|\\\\&\\le B\\sum_k|h[k]|<\\infty\\end{aligned}', label:'Por que basta',
        note:'A desigualdade triangular dá a segunda linha, e $|x|\\le B$ dá a terceira.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$h[n]=\\left(-\\tfrac12\\right)^{n}u[n]$.<div class="nsep"></div>O sistema é estável no sentido BIBO?',
        ask:{key:'m3-lti-stable', choices:['Estável','Não estável'], answer:0,
          why:'$\\sum_{n\\ge0}\\left(\\tfrac12\\right)^{n}=2<\\infty$.'}}]}
  ]}
]},

REAL_PROPS,

{ id:'m3-lab-o', module:'M3', nav:'Laboratório {lab} · Propriedades a partir de h', title:'Laboratório {lab} — Propriedades do Sistema a partir de h', src:'p. 21',
  objective:'Prever memória, causalidade e estabilidade a partir da resposta ao impulso.',
  slide:true, keywords:'laboratorio resposta ao impulso sem memoria causal estavel absolutamente somavel', steps:0, blocks:[
  {t:'eyebrow', text:'Laboratório interativo', src:'p. 21'},
  {t:'title', text:'Laboratório {lab} · Propriedades a partir de $h$'},
  {t:'lab', id:'O'}
]},

{ id:'m3-code-props', module:'M3', nav:'Código · Propriedades', title:'Propriedades da Convolução em Código', src:'pp. 20–21',
  objective:'Verificar a comutatividade, as conexões em paralelo e em cascata e a estabilidade em MATLAB e em Python, e prever cada resultado antes de executar.',
  keywords:'codigo matlab python comutativa paralelo cascata inverso estabilidade somas parciais executar',
  slide:true, steps:0, budget:'a code page: the program draws its own figure', blocks:[
  {t:'eyebrow', text:'Módulo 3 · Propriedades em código', src:'pp. 20–21'},
  {t:'title', text:'Propriedades da Convolução em Código'},
  {t:'raw', html:()=>CODEBANK.page('m3-code-props')}
]},

/* ========================== 3.5 difference and differential equations */

{ id:'m3-diffeq', module:'M3', nav:'Equações de diferenças', title:'Um Sistema Dado por uma Equação de Diferenças', src:'—',
  objective:'Ler uma equação de diferenças linear com coeficientes constantes como um sistema, enunciar o repouso inicial e obter h por recursão.',
  keywords:'equacao de diferencas linear coeficientes constantes recursao repouso inicial causal LIT resposta ao impulso iterar', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 3 · Equações de diferenças e diferenciais', src:'—'},
  {t:'title', text:'Um Sistema Dado por uma Equação de Diferenças'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$h[n]=\\left(\\tfrac12\\right)^{n}u[n]$','$h[0]=\\tfrac12\\,h[-1]+1$','$h[1]=\\tfrac12\\,h[0]$','$h[2]=\\tfrac12\\,h[1]$','$h[3]=\\tfrac12\\,h[2]$']},
      svg:v=>{
      /* Frame 0 is the whole impulse response. Frame k (k >= 1) computes
         h[k-1]: the new sample is violet, the one it is computed from keeps
         the h colour, the samples not yet computed are faint. */
      const k=v?Math.round(v.frame):0, cur=k-1, h=n=>n>=0?Math.pow(0.5,n):0;
      const a=P.Axes({w:560,h:380,xr:[-2.5,8.5],yr:[-0.15,1.35],xlabel:'n',ylabel:'h[n]',pad:{l:50,r:24,t:20,b:34},xtarget:11,ytarget:3});
      if(k===0){ a.stem(disc(h,-2,8),{color:C.h}); return a.svg(); }
      fade(a,0.3,()=>a.stem(disc(n=>n>cur?h(n):0,cur+1,8),{color:C.h}));
      a.stem(disc(h,-2,cur-1),{color:C.h});
      a.stem([[cur,h(cur)]],{color:C.mid});
      a.note(cur,h(cur)+0.13,cur===0?'1':'\\tfrac12\\,h['+(cur-1)+']',{anchor:'middle',color:C.mid,fs:15,tex:true});
      return a.svg(); },
      caption:'Avance pelos quadros. Em repouso inicial, $h[-1]=0$, e cada nova amostra é metade da anterior.'},
    {t:'legend', items:[['h','$h[n]$'],['mid','$\\text{amostra sendo calculada}$']]}
  ], right:[
    {t:'eq', tex:'\\sum_{k=0}^{N}a_k\\,y[n-k]=\\sum_{k=0}^{M}b_k\\,x[n-k]', label:'Equação de diferenças',
      note:'A saída em $n$ usa saídas e entradas anteriores, então também é preciso uma condição de partida.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Repouso inicial', html:'Se $x[n]=0$ para $n<n_0$, tome $y[n]=0$ para $n<n_0$. Então o sistema é causal e LIT. Um início não nulo dá uma saída sem entrada, o que um sistema linear não pode fazer.'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', tex:'\\begin{aligned}h[n]&=\\tfrac12\\,h[n-1]+\\delta[n]\\\\h[0]&=\\tfrac12\\cdot0+1=1\\\\h[1]&=\\tfrac12\\cdot1+0=\\tfrac12\\\\h[n]&=\\left(\\tfrac12\\right)^{n},\\quad n\\ge0\\end{aligned}', label:'Resposta ao impulso por recursão',
        note:'Ponha $x=\\delta$ em $y[n]=\\tfrac12\\,y[n-1]+x[n]$ e parta de $h[-1]=0$. Para $n\\ge1$ cada passo divide a última amostra por dois.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$y[n]=-\\tfrac12\\,y[n-1]+x[n]$, em repouso inicial.<div class="nsep"></div>Quanto vale $h[2]$?',
        ask:{key:'m3-diffeq', choices:['$\\tfrac14$','$-\\tfrac14$','$-\\tfrac12$'], answer:0,
          why:'$h[0]=1$, $h[1]=-\\tfrac12$ e $h[2]=-\\tfrac12\\cdot\\left(-\\tfrac12\\right)=\\tfrac14$.'}}]}
  ]}
]},

{ id:'m3-fir-iir', module:'M3', nav:'Não recursivas e recursivas', title:'Equações Não Recursivas e Recursivas', src:'—',
  objective:'Distinguir uma resposta ao impulso finita de uma infinita pela forma da equação de diferenças.',
  keywords:'nao recursiva recursiva FIR IIR resposta ao impulso finita infinita realimentacao coeficientes estabilidade |a|<1', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 3 · Equações de diferenças e diferenciais', src:'—'},
  {t:'title', text:'Equações Não Recursivas e Recursivas'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$h[n]=\\tfrac13\\bigl(\\delta[n]+\\delta[n-1]+\\delta[n-2]\\bigr)$','$h[n]=0.2\\,(0.8)^{n}u[n]$']},
      svg:v=>{
      /* frame 0 is the three-sample average; going to frame 1 lowers it and
         raises the recursive smoother, whose samples never end */
      const f=cl(v?v.frame:0);
      const a=P.Axes({w:560,h:380,xr:[-2.5,16.5],yr:[-0.05,0.45],xlabel:'n',ylabel:'h[n]',pad:{l:56,r:24,t:20,b:34},xtarget:10,ytarget:3});
      if(f<1) fade(a,1-f,()=>a.stem(disc(n=>(n>=0&&n<=2)?1/3:0,-2,16),{color:C.h}));
      if(f>0) fade(a,f,()=>a.stem(disc(n=>n>=0?0.2*Math.pow(0.8,n):0,-2,16),{color:C.out}));
      return a.svg(); },
      caption:'As duas fazem a média da entrada. A não recursiva para após três amostras. A recursiva realimenta sua saída e nunca para.'},
    {t:'legend', items:[['h','$\\text{não recursiva}$'],['out','$\\text{recursiva}$']]}
  ], right:[
    {t:'eq', tex:'y[n]=\\sum_{k=0}^{M}b_k\\,x[n-k]\\quad\\Rightarrow\\quad h[n]=b_n', label:'Não recursiva · $h$ finita',
      note:'Ponha $x=\\delta$: cada termo $b_k\\,\\delta[n-k]$ coloca $b_k$ em $n=k$. Logo $h$ tem no máximo $M+1$ amostras, uma resposta ao impulso finita (FIR).'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'y[n]=a\\,y[n-1]+b\\,x[n]\\quad\\Rightarrow\\quad h[n]=b\\,a^{n}u[n]', label:'Recursiva · $h$ infinita',
        note:'A saída é realimentada, então um impulso continua produzindo amostras: uma resposta ao impulso infinita (IIR). Ela é estável no sentido BIBO exatamente quando $|a|<1$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$y[n]=x[n]+2\\,x[n-1]-x[n-3]$.<div class="nsep"></div>Quantas amostras não nulas $h[n]$ tem?',
        ask:{key:'m3-fir-iir', choices:['$3$','$4$','infinitas'], answer:0,
          why:'$h[n]=\\delta[n]+2\\,\\delta[n-1]-\\delta[n-3]$, e $h[2]=0$.'}}]}
  ]}
]},

{ id:'m3-blockdiag', module:'M3', nav:'Diagramas de blocos', title:'Diagramas de Blocos', src:'—',
  objective:'Desenhar uma equação de diferenças de primeira ordem com um somador, um ganho e um atraso de uma amostra, e ler a equação de volta.',
  keywords:'diagrama de blocos somador ganho atraso de uma amostra atrasador D realimentacao primeira ordem integrador tempo continuo acumulador', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 3 · Equações de diferenças e diferenciais', src:'—'},
  {t:'title', text:'Diagramas de Blocos'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$\\text{o laço}$','$n=0$','$n=1$','$n=2$','$n=3$','$n=4$']},
      svg:v=>{
      /* x[n] -> gain b -> adder -> y[n]; y is tapped, delayed by D, scaled by a
         and fed back into the adder. The blocks helper draws right-pointing
         arrows only, so the three heads of the feedback path are added here.
         Frame 0 names the signals on the wires. Frame k >= 1 runs one pass of
         the loop at n = k-1 with x = delta, b = 1, a = 1/2, writes the numbers
         on the wires, and adds y[n] to the stem plot under the diagram. */
      const k=v?Math.round(v.frame):0, n=k-1, run=k>=1;
      const fr=q=>q===1?'1':q===0?'0':'\\tfrac{1}{'+Math.round(1/q)+'}';
      const yv=m=>m>=0?Math.pow(0.5,m):0, xv=m=>m===0?1:0;
      const ink=C.ink, head=d=>`<path d="${d}" fill="${ink}"/>`;
      const lab=(x,y,sym,num,o)=>Object.assign({t:'text',x,y,label:run?num:sym,tex:true,fs:15},
        run?{color:C.coral}:{}, o||{});
      const top=P.blocks({w:560,h:270,items:[
        {t:'arrow',x1:30,y1:110,x2:110,y2:110},{t:'box',x:110,y:86,w:60,h:48,label:run?'b=1':'b',tex:true},
        {t:'arrow',x1:170,y1:110,x2:236,y2:110},{t:'sum',x:250,y:110},
        {t:'arrow',x1:264,y1:110,x2:536,y2:110},
        {t:'line',d:'M420,110 V191'},{t:'box',x:390,y:200,w:60,h:48,label:'D',tex:true},
        {t:'line',d:'M390,224 H289'},{t:'box',x:220,y:200,w:60,h:48,label:run?'\\tfrac12':'a',tex:true},
        {t:'line',d:'M250,200 V133'},
        lab(62,94,'x[n]','x['+n+']='+fr(xv(n)),{fs:17}),
        lab(203,94,'b\\,x[n]',fr(xv(n))),
        lab(480,94,'y[n]','y['+n+']='+fr(yv(n)),{fs:17}),
        lab(340,212,'y[n-1]','y['+(n-1)+']='+fr(yv(n-1))),
        lab(262,170,'a\\,y[n-1]',fr(yv(n-1)/2),{anchor:'start'})
      ]}).replace('</svg>', head('M420,200 l-4.5,-9 h9 Z')+head('M280,224 l9,-4.5 v9 Z')+head('M250,124 l-4.5,9 h9 Z')
        +`<circle cx="420" cy="110" r="3.5" fill="${ink}"/></svg>`);
      const a=P.Axes({w:560,h:170,xr:[-1.5,6.5],yr:[-0.15,1.3],xlabel:'n',ylabel:'y[n]',pad:{l:50,r:24,t:14,b:30},xstep:1,ytarget:2});
      if(!run) a.stem(disc(yv,-1,6),{color:C.out});
      else { a.stem(disc(m=>m<n?yv(m):0,-1,6),{color:C.out}); a.stem([[n,yv(n)]],{color:C.coral}); }
      return top+a.svg(); },
      caption:'Avance pelos quadros: uma passagem pelo laço por amostra, com $x[n]=\\delta[n]$, $b=1$ e $a=\\tfrac12$. O atrasador $D$ entrega sua entrada uma amostra depois.'}
  ], right:[
    {t:'eq', tex:'y[n]=\\underbrace{b\\,x[n]}_{\\text{caminho direto}}+\\underbrace{a\\,y[n-1]}_{\\text{realimentação}}', label:'Leia o diagrama',
      note:'A saída do somador é $y[n]$. O atraso a retém por uma amostra, e o ganho $a$ a devolve ao somador.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Três blocos bastam', html:'Toda equação de diferenças linear com coeficientes constantes pode ser desenhada com somadores, ganhos e atrasos de uma amostra. O diagrama também é um programa: uma passagem pelo laço por amostra.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'warn', head:'Em tempo contínuo', html:'Um integrador ocupa o lugar do atraso. Para $y^{\\prime}(t)=b\\,x(t)-a\\,y(t)$, a entrada do integrador é $b\\,x-a\\,y$ e sua saída é $y$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'No diagrama, $b=1$ e $a=1$.<div class="nsep"></div>O que o sistema calcula?',
        ask:{key:'m3-blockdiag', choices:['uma soma cumulativa','um atraso de uma amostra','um ganho de 2'], answer:0,
          why:'$y[n]=y[n-1]+x[n]$ soma cada nova entrada ao total acumulado, logo $h[n]=u[n]$.'}}]}
  ]}
]},

{ id:'m3-diffeq-ct', module:'M3', nav:'Equações diferenciais', title:'Uma Equação Diferencial de Primeira Ordem', src:'—',
  objective:'Obter as respostas ao impulso e ao degrau de uma equação diferencial de primeira ordem em repouso inicial e verificá-las por substituição.',
  keywords:'equacao diferencial primeira ordem repouso inicial resposta ao impulso exponencial resposta ao degrau verificacao substituicao RC', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 3 · Equações de diferenças e diferenciais', src:'—'},
  {t:'title', text:'Uma Equação Diferencial de Primeira Ordem'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'a', label:'$a$', min:1, max:4, step:0.5, v:2, show:v=>'$'+num(v)+'$'}]},
      svg:v=>{
      const c=v?v.a:2;
      const a=P.Axes({w:560,h:380,xr:[-0.5,3.2],yr:[-0.08,1.18],xlabel:'t',ylabel:'\\text{amplitude}',pad:{l:50,r:24,t:20,b:34},xtarget:8,ytarget:3});
      a.hline(1/c,{color:C.coral,dash:'4 4'});
      a.curve(t=>t>=0?Math.exp(-c*t):0,{color:C.h,n:1200});
      a.curve(t=>t>=0?(1-Math.exp(-c*t))/c:0,{color:C.out,n:1200});
      return a.svg(); },
      caption:'Arraste $a$ em $y^{\\prime}+a\\,y=x$: $h(t)=e^{-at}u(t)$ decai mais depressa, e $s(t)$ se estabiliza mais baixo, em $1/a$. Os cartões usam $a=2$.'},
    {t:'legend', items:[['h','$h(t)=e^{-at}u(t)$'],['out','$s(t)$']]}
  ], right:[
    {t:'eq', tex:'\\frac{\\d y(t)}{\\d t}+2\\,y(t)=x(t)', label:'Equação diferencial · repouso inicial',
      note:'Repouso inicial: se $x(t)=0$ para $t<t_0$, então $y(t)=0$ para $t<t_0$. Como em tempo discreto, isso torna o sistema causal e LIT.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\begin{aligned}h(t)&=e^{-2t}u(t)\\\\\\frac{\\d h}{\\d t}&=-2e^{-2t}u(t)+e^{-2t}\\delta(t)\\\\&=-2\\,h(t)+\\delta(t)\\end{aligned}', label:'Verificação · $x=\\delta$',
        note:'Regra do produto e, depois, a propriedade de amostragem $e^{-2t}\\delta(t)=\\delta(t)$. Logo $h^{\\prime}+2h=\\delta$, com $h=0$ para $t<0$.'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', tex:'s(t)=\\int_{0}^{t}e^{-2\\tau}\\,\\d\\tau=\\Bigl[-\\tfrac12e^{-2\\tau}\\Bigr]_{0}^{t}=\\tfrac12\\bigl(1-e^{-2t}\\bigr),\\quad t>0', label:'Resposta ao degrau',
        note:'Integre $h$. O Módulo 5 reencontra este sistema a partir de sua resposta em frequência.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$y^{\\prime}(t)+5\\,y(t)=x(t)$, em repouso inicial.<div class="nsep"></div>Quanto vale $h(t)$?',
        ask:{key:'m3-diffeq-ct', choices:['$e^{-5t}u(t)$','$e^{5t}u(t)$','$5\\,e^{-t}u(t)$'], answer:0,
          why:'A mesma verificação, com 2 trocado por 5, dá $h^{\\prime}+5h=\\delta$.'}}]}
  ]}
]},

REAL_DIFFEQ,

{ id:'m3-lab-t', module:'M3', nav:'Laboratório {lab} · Recursão', title:'Laboratório {lab} — Uma Equação de Diferenças, Passo a Passo', src:'—',
  objective:'Executar uma recursão de primeira ordem a partir do repouso inicial, compará-la com a convolução por h e ver onde ela se torna instável.',
  slide:true, keywords:'laboratorio equacao de diferencas recursao repouso inicial ganho de realimentacao convolucao estavel instavel', steps:0, blocks:[
  {t:'eyebrow', text:'Laboratório interativo', src:'—'},
  {t:'title', text:'Laboratório {lab} · Recursão'},
  {t:'lab', id:'T'}
]},

{ id:'m3-code-diffeq', module:'M3', nav:'Código · Equações de diferenças', title:'Equações de Diferenças em Código', src:'—',
  objective:'Executar uma equação de diferenças como um laço, compará-la com a convolução e aproximar uma equação diferencial por pequenos passos, em MATLAB e em Python.',
  keywords:'codigo matlab python recursao laco resposta ao impulso resposta ao degrau convolucao euler equacao diferencial executar',
  slide:true, steps:0, budget:'a code page: the program draws its own figure', blocks:[
  {t:'eyebrow', text:'Módulo 3 · Equações de diferenças em código', src:'—'},
  {t:'title', text:'Equações de Diferenças em Código'},
  {t:'raw', html:()=>CODEBANK.page('m3-code-diffeq')}
]},

/* ================================================================ 3.6 summary */

{ id:'m3-quick', module:'M3', nav:'Verificação rápida', title:'Verificação rápida', src:'pp. 14–21',
  objective:'Verificar as ideias do módulo com doze previsões curtas.',
  keywords:'verificacao rapida prever resposta ao impulso convolucao suporte area reflexao cascata causal estavel sem memoria',
  budget:'A set of twelve prediction cards; the questions carry no figure.',
  slide:true, steps:0, blocks:[
  {t:'eyebrow', text:'Módulo 3 · Verificação rápida', src:'pp. 14–21'},
  {t:'title', text:'Verificação Rápida'},
  {t:'grid', cols:4, gap:'22px 20px', style:'flex:1;grid-auto-rows:1fr;padding-bottom:8px', items:[
    [{t:'note', kind:'def', head:'Resposta ao impulso', html:'A resposta ao impulso de $y[n]=x[n]-x[n-1]$ é',
      ask:{key:'m3-qc0', choices:['$\\delta[n]-\\delta[n-1]$','$u[n]$','$\\delta[n]$'], answer:0,
        why:'Ponha $x[n]=\\delta[n]$ na regra.'}}],
    [{t:'note', kind:'def', head:'LIT', html:'A convolução com $h$ dá a saída de',
      ask:{key:'m3-qc1', choices:['todo sistema linear','todo sistema LIT','todo sistema causal'], answer:1,
        why:'A dedução usa a linearidade e a invariância no tempo.'}}],
    [{t:'note', kind:'def', head:'Comprimento', html:'Quantas amostras tem $\\{1,2,3\\}*\\{1,1,1,1\\}$?',
      ask:{key:'m3-qc2', choices:['$4$','$6$','$7$'], answer:1,
        why:'Os comprimentos dão $3+4-1=6$.'}}],
    [{t:'note', kind:'def', head:'Regra da soma', html:'Se $\\sum_n x[n]=3$ e $\\sum_n h[n]=4$, então $\\sum_n y[n]$ vale',
      ask:{key:'m3-qc3', choices:['$7$','$12$','$1$'], answer:1,
        why:'As somas se multiplicam: $3\\times4=12$.'}}],
    [{t:'note', kind:'def', head:'A reflexão', html:'Esquecer de refletir $h$ calcula',
      ask:{key:'m3-qc4', choices:['a convolução','a correlação cruzada'], answer:1,
        why:'$\\sum_k x[k]\\,h[k-n]$ é a correlação cruzada de $x$ e $h$.'}}],
    [{t:'note', kind:'def', head:'Suporte', html:'$x$ é não nulo em $[0,2]$ e $h$ em $[1,4]$. Então $y$ é não nulo em',
      ask:{key:'m3-qc5', choices:['$[1,4]$','$[1,6]$','$[0,6]$'], answer:1,
        why:'Os suportes se somam: $[0+1,\\,2+4]=[1,6]$.'}}],
    [{t:'note', kind:'def', head:'Área', html:'$x(t)=u(t)-u(t-2)$ convoluído consigo mesmo tem área',
      ask:{key:'m3-qc6', choices:['$2$','$4$','$8$'], answer:1,
        why:'As áreas se multiplicam: $2\\times2=4$.'}}],
    [{t:'note', kind:'def', head:'Dois degraus', html:'$u(t)*u(t)$ é igual a',
      ask:{key:'m3-qc7', choices:['$u(t)$','$t\\,u(t)$','$\\delta(t)$'], answer:1,
        why:'Para $t>0$ a integral é $\\int_0^t 1\\,\\d\\tau=t$.'}}],
    [{t:'note', kind:'def', head:'Cascata', html:'Trocar a ordem de dois sistemas LIT em cascata dá',
      ask:{key:'m3-qc8', choices:['o mesmo sistema','um sistema diferente'], answer:0,
        why:'$h_1*h_2=h_2*h_1$.'}}],
    [{t:'note', kind:'def', head:'Memória', html:'Um sistema LIT com $h[n]=3\\,\\delta[n]$ é',
      ask:{key:'m3-qc9', choices:['sem memória','um sistema com memória'], answer:0,
        why:'É o ganho $y[n]=3\\,x[n]$.'}}],
    [{t:'note', kind:'def', head:'Causalidade', html:'$h(t)=e^{-t}u(t+1)$ é',
      ask:{key:'m3-qc10', choices:['causal','não causal'], answer:1,
        why:'$h(-0.5)=e^{0.5}\\neq0$.'}}],
    [{t:'note', kind:'def', head:'Estabilidade', html:'$h[n]=u[n]-u[n-10]$ é',
      ask:{key:'m3-qc11', choices:['estável no sentido BIBO','não estável no sentido BIBO'], answer:0,
        why:'$\\sum_n|h[n]|=10<\\infty$.'}}]
  ]}
]},

{ id:'m3-synth', module:'M3', nav:'Síntese do Módulo 3', title:'Módulo 3 — o que levar adiante', src:'pp. 14–21',
  dark:true, objective:'Consolidar o módulo e abrir a porta para o domínio da frequência.',
  keywords:'sintese resumo revisao modulo 3 resposta ao impulso convolucao propriedades autofuncao previa', steps:1, blocks:[
  {t:'eyebrow', text:'Módulo 3 · Síntese', src:'pp. 14–21'},
  {t:'title', text:'Revisão do Módulo 3'},
  /* Ten results as prompts, in the order of the module: the student answers
     each one, then opens the card. The sketch on each card is the picture to
     remember. */
  {t:'raw', html:()=>RECALL.deck('m3', [
    {q:'O que é a resposta ao impulso?', glyph:G.imp,
     a:'<b>Resposta ao impulso.</b> A saída $h$ quando a entrada é $\\delta[n]$, ou $\\delta(t)$.'},
    {q:'Como se escreve uma sequência com impulsos?', glyph:G.rep,
     a:'$x[n]=\\sum_k x[k]\\,\\delta[n-k]$: uma soma de impulsos, cada um ponderado por uma amostra.'},
    {q:'O que é a soma de convolução?', glyph:G.sum,
     a:'$y[n]=\\sum_k x[k]\\,h[n-k]$. Ela dá a saída apenas de um sistema LIT.'},
    {q:'O que é a integral de convolução?', glyph:G.integ,
     a:'$y(t)=\\int x(\\tau)\\,h(t-\\tau)\\,\\d\\tau$, a partir dos mesmos três passos LIT.'},
    {q:'Como se monta $h[n-k]$?', glyph:G.flip,
     a:'<b>Reflita, depois desloque.</b> Sua amostra $h[0]$ fica em $k=n$. Sem a reflexão, a soma é uma correlação.'},
    {q:'Como se encontram os casos?', glyph:G.cases,
     a:'Iguale cada borda móvel a cada borda fixa. Liste todas as fronteiras antes de integrar.'},
    {q:'Quais três verificações fecham uma convolução?', glyph:G.check,
     a:'Continuidade em cada fronteira. Os suportes se somam. As áreas, ou somas, se multiplicam.'},
    {q:'Paralelo e cascata', glyph:G.inter,
     a:'<b>Paralelo:</b> $h_1+h_2$. <b>Cascata:</b> $h_1*h_2$, em qualquer ordem, só para sistemas LIT.'},
    {q:'Sem memória e causal', glyph:G.caus,
     a:'<b>Sem memória</b> se e somente se $h=a\\,\\delta$. <b>Causal</b> se e somente se $h=0$ para tempo negativo.'},
    {q:'Estável (BIBO)', glyph:G.stab,
     a:'<b>Estável no sentido BIBO</b> se e somente se $\\sum_k|h[k]|<\\infty$, ou $\\int|h(t)|\\,\\d t<\\infty$.'},
    {q:'Quando uma equação de diferenças dá um sistema LIT?', glyph:G.recur,
     a:'<b>Em repouso inicial.</b> Então ela é causal e LIT, e $y[n]=a\\,y[n-1]+x[n]$ tem $h[n]=a^{n}u[n]$.'}
  ], {cols:2})},
  {t:'reveal', at:1, items:[
    {t:'note', kind:'ok', head:'Onde começa o Módulo 4', html:'<span style="color:var(--graphite)">Ponha $x(t)=e^{j\\omega t}$ na integral de convolução: $y(t)=e^{j\\omega t}\\int h(\\tau)\\,e^{-j\\omega\\tau}\\,\\d\\tau$. A saída é a entrada vezes um número, então uma exponencial complexa passa por um sistema LIT sem mudar de forma.</span>'}]}
]},

/* Four optional projects for students who want to try the module on their own
   computer. They carry no grade and no code: each card gives an aim, what it
   practises, a few steps and what to look for. The briefs state no numerical
   answer, so they need no line in verify/. */
{ id:'m3-projects', module:'M3', nav:'Projetos para experimentar', title:'Projetos para Experimentar', src:'pp. 14–21',
  dark:true, objective:'Oferecer quatro projetos opcionais que aplicam a convolução a sinais gravados e calculados.',
  keywords:'projetos matlab python sala resposta ao impulso reverberacao media movel suavizacao inverso eco convolucao lacos',
  steps:0, blocks:[
  {t:'eyebrow', text:'Módulo 3 · Projetos', src:'pp. 14–21'},
  {t:'title', text:'Projetos para Experimentar'},
  {t:'raw', html:()=>PROJECTS.deck('m3', [
    {title:'Meça uma sala com uma palma', glyph:G.clap,
     aim:'Gravar a resposta ao impulso de uma sala e usá-la para acrescentar essa sala a uma gravação seca.',
     learn:['Um som curto como impulso aproximado.',
            'Convolução com um $h$ medido.',
            'Como o comprimento de $h$ é ouvido como reverberação.'],
     steps:['Bata uma palma numa sala silenciosa e grave um segundo. Corte a gravação a partir da palma e chame-a de $h[n]$.',
            'Grave uma frase curta perto do microfone, numa sala pequena e abafada. Chame-a de $x[n]$.',
            'Calcule $y=x*h$ e reproduza. Normalize $y$ para que sua maior amostra seja 1.',
            'Repita com uma palma numa escada ou num banheiro.'],
     look:'A voz parece se mudar para a sala da palma. Um $h$ mais longo dá uma cauda mais longa após cada palavra.'},
    {title:'Suavize um registro ruidoso', glyph:G.smooth,
     aim:'Comparar médias móveis de comprimentos diferentes em dados diários.',
     learn:['Uma média móvel como convolução com um $h$ curto.',
            'O compromisso entre suavização e atraso.',
            'Por que uma média centrada não é causal.'],
     steps:['Tome um ano de temperaturas diárias ou de contagens diárias de passos, $x[n]$.',
            'Convolua com $h[n]=\\tfrac1L$ em $n=0,\\dots,L-1$ para $L=3$, $7$ e $30$.',
            'Trace $x$ e as três saídas nos mesmos eixos.',
            'Desloque a saída com $L=7$ 3 dias para trás e compare.'],
     look:'Uma janela mais longa dá uma saída mais suave, que fica atrasada em relação aos dados. A saída deslocada se alinha, mas precisa de três dias de dados futuros.'},
    {title:'Desfaça um eco', glyph:G.inverse,
     aim:'Construir o inverso de um eco e testar quando ele é estável.',
     learn:['O sistema inverso, $h*g=\\delta$.',
            'Um inverso obtido como série geométrica de impulsos.',
            'Por que um inverso pode não ser estável.'],
     steps:['Seja $h[n]=\\delta[n]+a\\,\\delta[n-D]$ com $D=2000$ amostras e $a=0.5$.',
            'Tome $g[n]=\\sum_{m\\ge0}(-a)^{m}\\,\\delta[n-mD]$, truncada após 20 termos.',
            'Compare $h*g$ com $\\delta[n]$ e depois aplique $h$ e em seguida $g$ a uma gravação.',
            'Repita com $a=1.5$.'],
     look:'Para $a=0.5$ o eco desaparece. Para $a=1.5$ os termos de $g$ crescem, $\\sum|g|$ diverge e a saída explode.'},
    {title:'Escreva sua própria convolução', glyph:G.loops,
     aim:'Escrever a convolução com dois laços e compará-la com a função pronta.',
     learn:['Refletir, deslocar, multiplicar e somar em código.',
            'A regra do comprimento $N_x+N_h-1$.',
            'Como o custo cresce com os comprimentos.'],
     steps:['Escreva uma função que percorra $n$ e $k$ em laços e devolva $\\sum_k x[k]\\,h[n-k]$.',
            'Compare-a com a convolução pronta em sequências aleatórias de vários comprimentos.',
            'Meça o tempo das duas para comprimentos 100, 1000 e 10000.',
            'Trace o tempo em função do produto dos dois comprimentos.'],
     look:'Os resultados coincidem até o erro de arredondamento. O tempo do laço cresce com o produto dos comprimentos.'}
  ])}
]}
];
window.SCENES_M3 = SC;
})();
