/* ==========================================================================
   Module 1 — Signal Foundations            [Source: 2–10]
   ========================================================================== */
(function(){
const P = PLOT, C = P.COL;
const disc=(f,a,b)=>{const o=[];for(let n=Math.ceil(a);n<=b;n++)o.push([n,f(n)]);return o;};
/* ---- everyday examples, one gallery slide at the end of each section. The
       traces are schematic; each keeps the feature the section is about. */
const EXO = o => Object.assign({w:520,h:250,pad:{l:60,r:26,t:24,b:40},ytarget:3}, o);
const ecgBeat = t => { const u=((t%0.8)+0.8)%0.8, g=(c,w,a)=>a*Math.exp(-(((u-c)/w)**2));
  return g(0.16,0.035,0.15)-g(0.285,0.008,0.12)+g(0.30,0.011,1.1)-g(0.318,0.01,0.25)+g(0.52,0.05,0.3); };
/* the slides whose captions run to three lines get a shorter plot, so the page
   does not lean on the fit-to-scene rescue in projector mode */
const EXS = o => EXO(Object.assign({h:205}, o));
/* Projector mode: when the data run down to the right-hand end of the x axis,
   the time-axis name, set a fixed drop under the zero line, lands on the trace.
   There the name is set under the data area instead, with the bottom margin
   widened to hold it; a throw-away pass finds where the zero line falls.
   Normal size is unchanged. */
const XLOW = o => {
  const L = P.labelScale();
  if(L <= 1 || !o.xlabel || o.xnameDrop != null || !(o.yr[0] < 0 && o.yr[1] > 0)) return o;
  const b = Object.assign({}, o);
  if(P.hOverride){ b.h = P.hOverride; P.hOverride = null; }
  const D = 26*L, pad = Object.assign({}, b.pad||{});
  pad.b = Math.max(pad.b||0, D + 0.42*26*L + 2);
  const t = P.Axes(Object.assign({}, b, {pad, xnameDrop:0}));
  return Object.assign(b, {pad, xnameDrop: D + t.y0 - t.sy(0)});
};
function realGallery(cfg){
  return { id:cfg.id, module:'M1', nav:cfg.nav, title:cfg.title, src:cfg.src,
    objective:cfg.objective, keywords:cfg.keywords,
    budget:cfg.budget||'A gallery of four everyday signals; each figure is one example.',
    slide:true, steps:cfg.notes.length-1, blocks:[
    {t:'eyebrow', text:cfg.eyebrow, src:cfg.src},
    {t:'title', text:cfg.title},
    {t:'cols', ratio:'c-8-4', fill:true, left:[
      {t:'grid', cols:2, gap:'18px 22px', items:cfg.figs.map(([svg,cap,listen])=>
        [Object.assign({t:'fig', frame:true, svg, caption:cap}, listen?{listen}:{})])}
    ], right:(cfg.photos ? [{t:'grid', cols:cfg.photos.length, gap:'12px 14px', items:cfg.photos.map(([k,alt,cap])=>
        [{t:'fig', svg:()=>`<img class="photo" src="${IMG[k]}" alt="${alt}">`, caption:cap}])}] : [])
      .concat(cfg.notes.map((n,i)=>i ? {t:'reveal', at:i, items:[n]} : n))}
  ]};
}

const REAL_ENERGY = realGallery({ id:'m1-real-energy', nav:'Energia e potência ao nosso redor',
  title:'Energia e Potência ao Nosso Redor', eyebrow:'Módulo 1 · Energia e potência', src:'pp. 2–3',
  objective:'Associar a classificação energia/potência a sinais que os alunos encontram todo dia.',
  keywords:'exemplos palma tensao tensão rede capacitor descarga chuva energia potencia potência',
  figs:[
    [()=>{ const a=P.Axes(EXO({xr:[0,60],yr:[-1.6,1.6],xlabel:'t\\;(\\text{ms})',ylabel:'p(t)',xstep:20}));
      a.curve(t=>Math.exp(-t/12)*(Math.sin(2*Math.PI*0.3*t)+0.5*Math.sin(2*Math.PI*0.55*t+1)),{color:C.in,n:1500});
      return a.svg(); }, 'Uma palma se extingue em poucas dezenas de milissegundos; por isso sua energia é finita.'],
    [()=>{ const a=P.Axes(EXO({xr:[0,60],yr:[-400,400],xlabel:'t\\;(\\text{ms})',ylabel:'v(t)\\;(\\text{V})',xstep:20}));
      a.curve(t=>325*Math.cos(2*Math.PI*0.05*t),{color:C.in,n:900});
      return a.svg(); }, 'A tensão da rede $325\\cos(2\\pi\\,50\\,t)$ nunca para: energia infinita, potência média finita.'],
    [()=>{ const a=P.Axes(EXO({xr:[0,5],yr:[0,6],xlabel:'t\\;(\\text{ms})',ylabel:'v(t)\\;(\\text{V})',xstep:1}));
      a.curve(t=>5*Math.exp(-t),{color:C.in});
      return a.svg(); }, 'Um capacitor se descarregando: $v(t)=5e^{-t/\\tau}$ para $t\\ge 0$ tem energia $25\\tau/2$.'],
    [()=>{ const r=[0,0,0,0,5,18,32,12,3,0,0,0,0,0,0];
      const a=P.Axes(EXO({xr:[0,14],yr:[0,36],xlabel:'n\\;(\\text{dia})',ylabel:'r[n]\\;(\\text{mm})',xstep:7}));
      a.stem(r.map((v,n)=>[n,v]),{color:C.mid});
      return a.svg(); }, 'Chuva diária durante uma tempestade: poucos dias não nulos, logo a soma dos quadrados é finita.']
  ],
  notes:[
    {t:'note', kind:'def', head:'Sinais de energia', html:'Uma palma, uma descarga ou uma única tempestade terminam. A energia total é finita e a potência média é zero.'},
    {t:'note', kind:'def', head:'Sinais de potência', html:'O zumbido da rede ou uma portadora de rádio continuam. A energia cresce sem limite, mas a energia por segundo se estabiliza numa potência média finita.'}
  ]});

const REAL_TRANSFORM = realGallery({ id:'m1-real-transform', nav:'Transformações ao nosso redor',
  title:'Transformações ao Nosso Redor', eyebrow:'Módulo 1 · Operações com sinais', src:'pp. 3–4',
  objective:'Reconhecer deslocamento, reflexão e mudança de escala em som e vídeo do dia a dia.',
  keywords:'exemplos trovao trovão atraso eco reproducao reprodução reversa velocidade dupla quadros dizimacao dizimação',
  photos:[['m1_thunder','Raio caindo ao longe sobre um campo aberto','O clarão nos alcança de imediato; o trovão chega depois, o mesmo som deslocado no tempo.']],
  figs:[
    [()=>{ const g=t=>t<0?NaN:Math.exp(-t/0.4)*Math.sin(2*Math.PI*6*t);
      const a=P.Axes(EXO({xr:[-0.5,5],yr:[-1.3,1.3],xlabel:'t\\;(\\text{s})',ylabel:'p(t)',xstep:1}));
      a.curve(g,{color:C.muted,dash:'5 4',n:900}); a.curve(t=>g(t-3),{color:C.in,n:900});
      a.note(0.25,1.05,'x(t)',{tex:true,color:C.muted}); a.note(3.25,1.05,'x(t-3)',{tex:true,color:C.in});
      return a.svg(); }, 'O trovão de um raio a 1 km chega cerca de 3 s após o clarão: $y(t)=x(t-3)$.'],
    [()=>{ const g=t=>t<0?NaN:Math.exp(-1.5*t)*Math.sin(2*Math.PI*5*t);
      const a=P.Axes(EXO({xr:[-2,2],yr:[-1.3,1.3],xlabel:'t\\;(\\text{s})',ylabel:'p(t)',xstep:1}));
      a.curve(g,{color:C.muted,dash:'5 4',n:900}); a.curve(t=>g(-t),{color:C.in,n:900});
      a.note(0.45,1.05,'x(t)',{tex:true,color:C.muted}); a.note(-1.5,1.05,'x(-t)',{tex:true,color:C.in});
      return a.svg(); }, 'Uma nota de piano tocada de trás para a frente: $x(-t)$ cresce devagar e para de repente.'],
    [()=>{ const g=t=>Math.exp(-(((t-2)/0.8)**2))*Math.sin(2*Math.PI*1.5*t);
      const a=P.Axes(EXO({xr:[0,4],yr:[-1.3,1.3],xlabel:'t\\;(\\text{s})',ylabel:'p(t)',xstep:1}));
      a.curve(g,{color:C.muted,dash:'5 4',n:900}); a.curve(t=>g(2*t),{color:C.in,n:900});
      a.note(2.75,1.05,'x(t)',{tex:true,color:C.muted}); a.note(0.35,1.05,'x(2t)',{tex:true,color:C.in});
      return a.svg(); }, 'Reprodução em velocidade dupla: $x(2t)$ dura metade do tempo e toda altura sonora dobra.'],
    [()=>{ const f=n=>Math.cos(2*Math.PI*n/16)+0.3*Math.sin(2*Math.PI*n/5);
      const a=P.Axes(XLOW(EXO({xr:[0,24],yr:[-1.5,1.5],xlabel:'n',ylabel:'\\text{valor do quadro}',xstep:8})));
      a.stem(disc(f,0,24),{color:C.muted}); a.stem(disc(n=>f(2*n),0,12),{color:C.mid});
      return a.svg(); }, 'Mantendo um quadro de vídeo a cada dois: hastes cinza são $x[n]$, hastes coloridas $x[2n]$.']
  ],
  notes:[
    {t:'note', kind:'def', head:'Deslocar, refletir, esticar', html:'Um atraso, uma fita tocada ao contrário e o avanço rápido são as três operações desta seção: $x(t-t_0)$, $x(-t)$ e $x(at)$.'},
    {t:'note', kind:'warn', head:'O tempo discreto descarta amostras', html:'$x[2n]$ descarta todas as amostras ímpares. Um vídeo em velocidade dupla descarta quadros do mesmo modo, e eles não podem ser recuperados.'}
  ]});

const REAL_PERIODIC = realGallery({ id:'m1-real-periodic', nav:'Sinais periódicos ao nosso redor',
  title:'Sinais Periódicos ao Nosso Redor', eyebrow:'Módulo 1 · Periodicidade', src:'p. 5',
  objective:'Mostrar a periodicidade como modelo de sinais que se repetem na prática.',
  keywords:'exemplos batimento cardiaco cardíaco rede mares temperatura mensal periodo período',
  photos:[['m1_tide','Estacas de um porto na maré baixa, com faixas da linha d’água','As faixas nas estacas marcam onde a maré volta, duas vezes por dia.']],
  figs:[
    [()=>{ const a=P.Axes(EXO({xr:[0,3.2],yr:[-0.4,1.5],xlabel:'t\\;(\\text{s})',ylabel:'v(t)\\;(\\text{mV})',xstep:0.8}));
      a.curve(ecgBeat,{color:C.in,n:1400}); a.span(1.1,1.9,1.35,'T\\approx 0.8\\;\\text{s}',{tex:true});
      return a.svg(); }, 'Um batimento cardíaco em repouso se repete a cada 0.8 s, aproximadamente. Um coração real é só quase periódico.'],
    [()=>{ const a=P.Axes(EXO({xr:[0,60],yr:[-400,480],xlabel:'t\\;(\\text{ms})',ylabel:'v(t)\\;(\\text{V})',xstep:20}));
      a.curve(t=>325*Math.cos(2*Math.PI*0.05*t),{color:C.in,n:900}); /* projector: the second period, clear of the grown axis name */
      const k=P.labelScale()>1?1:0; a.span(20*k,20*(k+1),380,'T=20\\;\\text{ms}',{tex:true});
      return a.svg(); }, 'A tensão da rede a 50 Hz se repete a cada 20 ms.'],
    [()=>{ const a=P.Axes(EXO({xr:[0,48],yr:[-2,2.4],xlabel:'t\\;(\\text{h})',ylabel:'h(t)\\;(\\text{m})',xstep:12}));
      a.curve(t=>1.5*Math.cos(2*Math.PI*t/12.42),{color:C.in}); const k=P.labelScale()>1?1:0; a.span(12.42*k,12.42*(k+1),1.9,'T\\approx 12.4\\;\\text{h}',{tex:true});
      return a.svg(); }, 'Nível do mar num porto: a maré se repete a cada 12.4 horas, aproximadamente.'],
    [()=>{ const a=P.Axes(EXO({xr:[0,36],yr:[0,34],xlabel:'n\\;(\\text{mês})',ylabel:'T[n]\\;(^\\circ\\text{C})',xstep:12}));
      a.stem(disc(n=>14-10*Math.cos(2*Math.PI*(n-0.5)/12),0,35),{color:C.mid}); a.span(12,24,31,'N=12',{tex:true});
      return a.svg(); }, 'Temperatura média mensal ao longo de três anos: período $N=12$ meses.']
  ],
  notes:[
    {t:'note', kind:'def', head:'Periódico na prática', html:'Batimentos cardíacos, a rede elétrica, as marés e as estações se repetem. O período $T$ ou $N$ é o tempo de uma repetição.'},
    {t:'note', kind:'warn', head:'Um modelo, não um fato', html:'Nenhum sinal real se repete exatamente ou para sempre. Um modelo periódico descreve um trecho longo comparado a um período.'}
  ]});

const REAL_IMPULSE = realGallery({ id:'m1-real-impulse', nav:'Impulsos e degraus ao nosso redor',
  title:'Impulsos e Degraus ao Nosso Redor', eyebrow:'Módulo 1 · Impulso e degrau', src:'pp. 6–7',
  objective:'Associar o degrau e o impulso ao chaveamento e a eventos curtos e intensos.',
  keywords:'exemplos chave interruptor bateria martelo batida deposito depósito assinatura degrau impulso',
  figs:[
    [()=>{ const a=P.Axes(EXO({xr:[-2,6],yr:[-1,15],xlabel:'t\\;(\\text{s})',ylabel:'v(t)\\;(\\text{V})',xstep:2}));
      a.curve(t=>t<0?0:NaN,{color:C.in}); a.curve(t=>t<0?NaN:12,{color:C.in});
      return a.svg(); }, 'Fechando uma chave sobre uma bateria de 12 V em $t=0$: $v(t)=12\\,u(t)$.'],
    [()=>{ const a=P.Axes(EXO({xr:[-5,5],yr:[0,1.25],xlabel:'t\\;(\\text{ms})',ylabel:'F(t)',xstep:5}));
      a.curve(t=>Math.exp(-((t/0.35)**2)),{color:C.in,n:1200});
      a.note(0.7,0.9,'F(t)\\approx I\\,\\delta(t)',{tex:true,color:C.in});
      return a.svg(); }, 'Uma martelada: uma força grande durante cerca de um milissegundo, modelada por um impulso de área $I$.'],
    [()=>{ const a=P.Axes(EXO({xr:[0,10],yr:[0,120],xlabel:'n\\;(\\text{mês})',ylabel:'x[n]',xstep:2}));
      a.stem(disc(n=>n===3?100:0,0,10),{color:C.mid});
      return a.svg(); }, 'Um único depósito de 100 no mês 3: $x[n]=100\\,\\delta[n-3]$.'],
    [()=>{ const a=P.Axes(EXO({xr:[0,10],yr:[0,12],xlabel:'n\\;(\\text{mês})',ylabel:'x[n]',xstep:2}));
      a.stem(disc(n=>n>=2?10:0,0,10),{color:C.mid});
      return a.svg(); }, 'Uma mensalidade de 10 a partir do mês 2: $x[n]=10\\,u[n-2]$.']
  ],
  notes:[
    {t:'note', kind:'def', head:'Degraus', html:'Algo que liga e permanece ligado: uma bateria, um aquecedor, uma nova mensalidade. O degrau unitário $u$ é a sua forma.'},
    {t:'note', kind:'def', head:'Impulsos', html:'Algo curto e intenso: uma batida, uma palma, um pagamento único. Quando só a área importa, nós o modelamos por $\\delta$ multiplicado por essa área.'}
  ]});

const REAL_CEXP = realGallery({ id:'m1-real-cexp', nav:'Exponenciais ao nosso redor',
  title:'Exponenciais ao Nosso Redor', eyebrow:'Módulo 1 · Exponenciais complexas', src:'pp. 7–9',
  objective:'Mostrar crescimento, decaimento e oscilação amortecida como exponenciais em sinais do dia a dia.',
  keywords:'exemplos resfriamento cafe café corda dedilhada poupanca poupança juros carro suspensao suspensão amortecida exponencial',
  figs:[
    [()=>{ const a=P.Axes(EXO({xr:[0,60],yr:[0,70],xlabel:'t\\;(\\text{min})',ylabel:'\\Delta T(t)\\;(^\\circ\\text{C})',xstep:20}));
      a.curve(t=>60*Math.exp(-t/15),{color:C.in});
      return a.svg(); }, 'Café esfriando: o excesso sobre a temperatura ambiente é $60\\,e^{-t/15}$.'],
    [()=>{ const a=P.Axes(EXO({xr:[0,1.5],yr:[-1.2,1.2],xlabel:'t\\;(\\text{s})',ylabel:'\\text{deslocamento}',xstep:0.5}));
      a.curve(t=>Math.exp(-t/0.35)*Math.cos(2*Math.PI*8*t),{color:C.in,n:1200});
      a.curve(t=>Math.exp(-t/0.35),{color:C.muted,dash:'4 4'}); a.curve(t=>-Math.exp(-t/0.35),{color:C.muted,dash:'4 4'});
      return a.svg(); }, 'Uma corda dedilhada: $e^{-t/\\tau}\\cos(\\omega_0 t)$, a parte real de $e^{(-1/\\tau+j\\omega_0)t}$.'],
    [()=>{ const a=P.Axes(EXO({xr:[0,20],yr:[0,3000],xlabel:'n\\;(\\text{ano})',ylabel:'x[n]',xstep:5}));
      a.stem(disc(n=>1000*1.05**n,0,20),{color:C.mid});
      return a.svg(); }, 'Uma poupança a 5 % ao ano cresce como $x[n]=1000\\,(1.05)^n$.'],
    [()=>{ const a=P.Axes(EXO({xr:[0,24],yr:[-1.2,1.2],xlabel:'n',ylabel:'x[n]',xstep:8}));
      a.stem(disc(n=>0.85**n*Math.cos(0.6*n),0,24),{color:C.mid});
      return a.svg(); }, 'A carroceria de um carro após um solavanco, amostrada: $x[n]=(0.85)^n\\cos(0.6\\,n)$.']
  ],
  notes:[
    {t:'note', kind:'def', head:'Exponenciais reais', html:'O resfriamento e a poupança seguem $Ce^{at}$ ou $C\\alpha^n$. O sinal de $a$, ou se $|\\alpha|$ passa de 1, decide entre crescimento e decaimento.'},
    {t:'note', kind:'def', head:'Exponenciais complexas', html:'Uma corda ou a mola de um carro oscila enquanto decai. Isso é a parte real de $Ce^{at}$ com $a=r+j\\omega_0$ e $r<0$.'}
  ]});

/* ---- a catalogue of common signals, section 1.7. Four gallery slides of the
       signals the later modules keep using. Each figure states its formula in
       the caption; where a signal can be heard, its button plays it. */
const rectP = t => Math.abs(t)<0.5 ? 1 : 0;
const triP  = t => Math.abs(t)<=1 ? 1-Math.abs(t) : 0;
const sincP = t => t===0 ? 1 : Math.sin(Math.PI*t)/(Math.PI*t);
const gaussP= t => Math.exp(-Math.PI*t*t);
/* the pulse p(t - t0) sets the loudness of a 440 Hz tone */
const toneIn = (p,t0,dur) => ({items:[{label:'Tocar como tom',
  sound:()=>({f:t=>p(t-t0)*Math.cos(2*Math.PI*440*t), dur})}]});
/* one period of each waveform, A = 1 and T0 = 1, repeated */
const fr = t => t-Math.floor(t);
const WAVE = {
  sine:  t => Math.sin(2*Math.PI*t),
  square:t => fr(t)<0.5 ? 1 : -1,
  tri:   t => { const u=fr(t+0.5)-0.5; return 1-4*Math.abs(u); },
  saw:   t => 2*fr(t)-1
};
const at220 = w => ({items:[{label:'Tocar a 220 Hz', sound:()=>({f:t=>w(220*t), dur:1.2})}]});
/* a fixed pseudo-random sequence in [-1,1], so the figure and the build are
   the same every time */
const hiss = i => { const s=Math.sin(i*12.9898+78.233)*43758.5453; return 2*(s-Math.floor(s))-1; };

const CAT_BLOCKS = realGallery({ id:'m1-cat-blocks', nav:'Degrau, rampa, função sinal, exponencial',
  title:'Blocos Básicos: Degrau, Rampa, Função Sinal e Exponencial', eyebrow:'Módulo 1 · Sinais comuns', src:'pp. 2–10',
  objective:'Nomear os quatro sinais elementares com que muitos outros são construídos, com suas fórmulas.',
  keywords:'catalogo catálogo sinais comuns degrau unitario unitário rampa funcao função sinal signum sgn exponencial unilateral blocos basicos básicos',
  budget:'A catalogue of four elementary signals; each figure carries its formula.',
  figs:[
    [()=>{ const a=P.Axes(EXO({xr:[-2,3],yr:[-0.3,1.4],xlabel:'t',ylabel:'u(t)',xstep:1}));
      a.curve(t=>t<0?0:1,{color:C.in,n:1000});
      return a.svg(); }, 'Degrau unitário: $u(t)=1$ para $t>0$ e $u(t)=0$ para $t<0$.'],
    [()=>{ const a=P.Axes(EXO({xr:[-2,3],yr:[-0.3,3.2],xlabel:'t',ylabel:'r(t)',xstep:1}));
      a.curve(t=>t<0?0:t,{color:C.in});
      return a.svg(); }, 'Rampa unitária: $r(t)=t\\,u(t)$. Sua inclinação é $1$ para $t>0$, logo $\\dfrac{\\d r}{\\d t}=u(t)$.'],
    [()=>{ const a=P.Axes(EXO({xr:[-2,3],yr:[-1.4,1.4],xlabel:'t',ylabel:'\\operatorname{sgn}(t)',xstep:1}));
      a.curve(t=>t<0?-1:1,{color:C.in,n:1000});
      return a.svg(); }, 'Função sinal: $\\operatorname{sgn}(t)=1$ para $t>0$ e $-1$ para $t<0$, logo $\\operatorname{sgn}(t)=2u(t)-1$ para $t\\ne0$.'],
    [()=>{ const a=P.Axes(EXO({xr:[-1,4],yr:[-0.2,1.3],xlabel:'t',ylabel:'x(t)',xstep:1}));
      a.curve(t=>t<0?0:Math.exp(-t),{color:C.in,n:1000});
      a.curve(t=>t<0?0:Math.exp(-2*t),{color:C.mid,n:1000,dash:'6 4'});
      a.note(1.05,0.52,'e^{-t}u(t)',{tex:true,color:C.in}); a.note(2.0,0.3,'e^{-2t}u(t)',{tex:true,color:C.mid});
      return a.svg(); }, 'Exponencial unilateral: $x(t)=e^{-at}u(t)$ com $a>0$. Sua energia é $1/(2a)$; um $a$ maior decai mais rápido.']
  ],
  notes:[
    {t:'note', kind:'def', head:'Por que estes quatro', html:'Muitos sinais são somas, deslocamentos e produtos dessas formas. Uma tensão ligada em $t_0$ é $V\\,u(t-t_0)$.'},
    {t:'note', kind:'def', head:'Como se relacionam', html:'A rampa é a integral acumulada do degrau: $r(t)=\\int_{-\\infty}^{t}u(\\tau)\\,\\d\\tau$. O degrau é a integral acumulada de $\\delta(t)$.'}
  ]});

const EXP = o => EXO(Object.assign({h:220}, o));
const CAT_PULSE = realGallery({ id:'m1-cat-pulse', nav:'Retângulo, triângulo, sinc, gaussiano',
  title:'Pulsos: Retângulo, Triângulo, Sinc e Gaussiano', eyebrow:'Módulo 1 · Sinais comuns', src:'pp. 2–10',
  objective:'Dar as fórmulas de quatro pulsos padrão e ouvir cada um moldar um tom.',
  keywords:'catalogo catálogo sinais comuns pulso rect retangulo retângulo triangulo triângulo tri sinc gaussiano janela energia tom som',
  budget:'A catalogue of four pulses; each figure carries its formula and a sound button.',
  figs:[
    [()=>{ const a=P.Axes(EXP({xr:[-2,2],yr:[-0.3,1.3],xlabel:'t',ylabel:'\\operatorname{rect}(t)',xstep:1}));
      a.curve(rectP,{color:C.in,n:1000});
      return a.svg(); }, 'Retângulo: $\\operatorname{rect}(t)=1$ para $|t|<\\tfrac12$ e $0$ para $|t|>\\tfrac12$. Energia $1$.',
      toneIn(rectP,0.75,1.5)],
    [()=>{ const a=P.Axes(EXP({xr:[-2,2],yr:[-0.3,1.3],xlabel:'t',ylabel:'\\operatorname{tri}(t)',xstep:1}));
      a.curve(triP,{color:C.in});
      return a.svg(); }, 'Triângulo: $\\operatorname{tri}(t)=1-|t|$ para $|t|\\le1$ e $0$ fora disso. Energia $2/3$.',
      toneIn(triP,1.2,2.4)],
    [()=>{ const a=P.Axes(EXP({xr:[-5,5],yr:[-0.4,1.2],xlabel:'t',ylabel:'x(t)',xstep:1}));
      a.hline(0,{color:C.muted});
      a.curve(sincP,{color:C.in,n:1000});
      return a.svg(); }, '$x(t)=\\operatorname{sinc}(\\pi t)$, com $\\operatorname{sinc}(\\theta)=\\sin\\theta/\\theta$. Pico $1$ em $t=0$; zeros em $t=\\pm1,\\pm2,\\dots$',
      toneIn(sincP,2,4)],
    [()=>{ const a=P.Axes(EXP({xr:[-2,2],yr:[-0.3,1.3],xlabel:'t',ylabel:'x(t)',xstep:1}));
      a.curve(gaussP,{color:C.in});
      return a.svg(); }, 'Gaussiano: $x(t)=e^{-\\pi t^2}$. É suave em todo ponto e sua área é $1$.',
      toneIn(gaussP,1,2)]
  ],
  notes:[
    {t:'note', kind:'def', head:'Ouvido como tom', html:'Cada botão toca $p(t-t_0)\\cos(2\\pi\\cdot440\\,t)$: o pulso define a intensidade de um tom de 440 Hz. Os saltos do retângulo soam como estalos; o gaussiano começa e termina suavemente.'},
    {t:'note', kind:'def', head:'Eles voltam', html:'O triângulo é o retângulo convoluído consigo mesmo (Módulo 3). O retângulo e o sinc formam um par de transformadas (Módulo 5).'}
  ]});

const CAT_WAVE = realGallery({ id:'m1-cat-wave', nav:'Senoidal, quadrada, triangular, dente de serra',
  title:'Formas de Onda Periódicas: Senoidal, Quadrada, Triangular e Dente de Serra', eyebrow:'Módulo 1 · Sinais comuns', src:'pp. 2–10',
  objective:'Dar um período de quatro formas de onda padrão com sua potência média, e ouvir que período igual significa altura igual.',
  keywords:'catalogo catálogo sinais comuns forma de onda periodica periódica senoide quadrada triangular dente de serra potencia potência media média altura timbre harmonicas harmônicas som',
  budget:'A catalogue of four periodic waveforms; each figure carries its formula and a sound button.',
  figs:[
    [()=>{ const a=P.Axes(XLOW(EXS({xr:[0,3],yr:[-1.4,1.4],xlabel:'t/T_0',ylabel:'x(t)/A',xstep:1})));
      a.curve(WAVE.sine,{color:C.in,n:900});
      return a.svg(); }, 'Senoide: $x(t)=A\\sin(2\\pi t/T_0)$. Potência média $A^2/2$.', at220(WAVE.sine)],
    [()=>{ const a=P.Axes(XLOW(EXS({xr:[0,3],yr:[-1.4,1.4],xlabel:'t/T_0',ylabel:'x(t)/A',xstep:1})));
      a.curve(WAVE.square,{color:C.in,n:1800});
      return a.svg(); }, 'Quadrada: $x(t)=A$ para $0\\le t<T_0/2$ e $-A$ para $T_0/2\\le t<T_0$. Potência média $A^2$.', at220(WAVE.square)],
    [()=>{ const a=P.Axes(XLOW(EXS({xr:[0,3],yr:[-1.4,1.4],xlabel:'t/T_0',ylabel:'x(t)/A',xstep:1})));
      a.curve(WAVE.tri,{color:C.in,n:900});
      return a.svg(); }, 'Triangular: $x(t)=A\\,(1-4|t|/T_0)$ para $|t|\\le T_0/2$. Potência média $A^2/3$.', at220(WAVE.tri)],
    [()=>{ const a=P.Axes(XLOW(EXS({xr:[0,3],yr:[-1.4,1.4],xlabel:'t/T_0',ylabel:'x(t)/A',xstep:1})));
      a.curve(WAVE.saw,{color:C.in,n:1800});
      return a.svg(); }, 'Dente de serra: $x(t)=A\\,(2t/T_0-1)$ para $0\\le t<T_0$. Potência média $A^2/3$.', at220(WAVE.saw)]
  ],
  notes:[
    {t:'note', kind:'def', head:'Mesma altura', html:'Os quatro botões usam $T_0=1/220$ s, então os quatro têm a mesma altura. A forma muda a cor do som. O Módulo 4 explica isso com harmônicas.'},
    {t:'note', kind:'def', head:'Mesma potência, outro som', html:'A triangular e a dente de serra têm a mesma potência média, $A^2/3$, e ainda assim soam diferentes. A potência não determina a forma.'}
  ]});

const CAT_SOUND = realGallery({ id:'m1-cat-sound', nav:'Chirp, batimentos, AM, FM',
  title:'Sinais para o Ouvido: Chirp, Batimentos, AM e FM', eyebrow:'Módulo 1 · Sinais comuns', src:'pp. 2–10',
  objective:'Dar as fórmulas de quatro sinais cujo comportamento é mais fácil de ouvir: um chirp, batimentos, modulação em amplitude e modulação em frequência.',
  keywords:'catalogo catálogo sinais comuns chirp varredura frequencia frequência instantanea instantânea batimentos modulacao modulação amplitude AM tremolo frequencia frequência FM vibrato sirene som',
  budget:'A catalogue of four audible signals; each figure carries its formula and a sound button.',
  figs:[
    [()=>{ const a=P.Axes(XLOW(EXS({xr:[0,6],yr:[-1.4,1.4],xlabel:'t\\;(\\text{s})',ylabel:'x(t)',xstep:1})));
      a.curve(t=>Math.cos(2*Math.PI*(0.3*t+0.25*t*t)),{color:C.in,n:1600});
      return a.svg(); }, 'Chirp: $x(t)=\\cos\\!\\big(2\\pi(f_0t+\\tfrac{k}{2}t^2)\\big)$. Sua frequência $f_0+kt$ sobe com o tempo. Desenhado com $f_0=0.3$ Hz, $k=0.5$ Hz/s.',
      {items:[{label:'Tocar de 200 Hz a 2 kHz', sound:()=>({f:t=>Math.cos(2*Math.PI*(200*t+450*t*t)), dur:2})}]}],
    [()=>{ const a=P.Axes(XLOW(EXS({xr:[0,2],yr:[-2.4,2.4],xlabel:'t\\;(\\text{s})',ylabel:'x(t)',xstep:0.5})));
      a.curve(t=>2*Math.cos(Math.PI*t),{color:C.muted,dash:'4 4'}); a.curve(t=>-2*Math.cos(Math.PI*t),{color:C.muted,dash:'4 4'});
      a.curve(t=>Math.cos(2*Math.PI*10*t)+Math.cos(2*Math.PI*11*t),{color:C.in,n:1600});
      return a.svg(); }, 'Batimentos: $\\cos(2\\pi f_1t)+\\cos(2\\pi f_2t)=2\\cos(\\pi(f_1-f_2)t)\\cos(\\pi(f_1+f_2)t)$. A intensidade atinge o pico $|f_1-f_2|$ vezes por segundo.',
      {items:[{label:'Tocar 440 Hz + 444 Hz', sound:()=>({f:t=>Math.cos(2*Math.PI*440*t)+Math.cos(2*Math.PI*444*t), dur:3})}]}],
    [()=>{ const a=P.Axes(XLOW(EXS({xr:[0,2],yr:[-2.1,2.1],xlabel:'t\\;(\\text{s})',ylabel:'x(t)',xstep:0.5})));
      const env=t=>1+0.8*Math.cos(2*Math.PI*t);
      a.curve(env,{color:C.muted,dash:'4 4'}); a.curve(t=>-env(t),{color:C.muted,dash:'4 4'});
      a.curve(t=>env(t)*Math.cos(2*Math.PI*12*t),{color:C.in,n:1600});
      return a.svg(); }, 'AM: $x(t)=\\big(1+m\\cos(2\\pi f_mt)\\big)\\cos(2\\pi f_ct)$ com $0<m\\le1$. A envoltória tracejada é $\\pm\\big(1+m\\cos(2\\pi f_mt)\\big)$.',
      {items:[{label:'Tocar $f_c=440$ Hz, $f_m=3$ Hz', sound:()=>({f:t=>(1+0.8*Math.cos(2*Math.PI*3*t))*Math.cos(2*Math.PI*440*t), dur:3})}]}],
    [()=>{ const a=P.Axes(XLOW(EXS({xr:[0,2],yr:[-1.4,1.4],xlabel:'t\\;(\\text{s})',ylabel:'x(t)',xstep:0.5})));
      a.curve(t=>Math.cos(2*Math.PI*10*t+5*Math.sin(2*Math.PI*t)),{color:C.in,n:1600});
      return a.svg(); }, 'FM: $x(t)=\\cos\\!\\big(2\\pi f_ct+\\beta\\sin(2\\pi f_mt)\\big)$. A amplitude fica fixa; a frequência $f_c+\\beta f_m\\cos(2\\pi f_mt)$ oscila em torno de $f_c$. Desenhado com $f_c=10$ Hz, $f_m=1$ Hz, $\\beta=5$.',
      {items:[{label:'Tocar $f_c=440$ Hz, $f_m=3$ Hz, $\\beta=30$', sound:()=>({f:t=>Math.cos(2*Math.PI*440*t+30*Math.sin(2*Math.PI*3*t)), dur:3})}]}]
  ],
  notes:[
    {t:'note', kind:'def', head:'Frequência que muda', html:'Um chirp varre sua frequência, como o canto de um pássaro ou um pulso de radar. A FM a faz oscilar em torno de $f_c$. Batimentos e AM mantêm o tom e variam sua intensidade.'},
    {t:'note', kind:'def', head:'Afinar de ouvido', html:'Duas cordas separadas por poucos hertz batem. Um músico gira a cravelha até os batimentos ficarem lentos e pararem, o que significa $f_1=f_2$.'}
  ]});

/* random signals: each is built from the fixed sequence `hiss`, so a figure
   is the same on every build. `walk` and `telegraph` are made once per play. */
const walkSeq = (n,k) => { const o=[0]; for(let i=1;i<=n;i++) o.push(k*o[i-1]+hiss(i+5000)); return o; };
const telegraph = (rate,dur) => { const T=[]; let t=0, i=0;
  while(t<dur){ const u=(hiss(9000+i++)+1)/2; t+=-Math.log(Math.max(u,1e-9))/rate; T.push(t); }
  return t0 => { let c=0; while(c<T.length && T[c]<=t0) c++; return c%2 ? -1 : 1; }; };
const TEL = telegraph(2.5,4);

const CAT_RANDOM = realGallery({ id:'m1-cat-random', nav:'Ruído, tom ruidoso, passeio aleatório, telégrafo',
  title:'Sinais Aleatórios: Ruído, Tom Ruidoso, Passeio Aleatório e Telégrafo', eyebrow:'Módulo 1 · Sinais comuns', src:'pp. 2–10',
  objective:'Mostrar quatro sinais cujos valores não são dados por uma fórmula, mas sorteados ao acaso, e ouvi-los.',
  keywords:'catalogo catálogo sinais comuns sinal aleatorio aleatório ruido ruído branco senoide ruidosa sinal mais ruido ruído passeio aleatorio aleatório ruido ruído marrom telegrafo telégrafo aleatorio aleatório som',
  budget:'A catalogue of four random signals; each figure carries its rule and a sound button.',
  figs:[
    [()=>{ const a=P.Axes(EXS({xr:[0,40],yr:[-1.2,1.2],xlabel:'n',ylabel:'w[n]',xstep:10}));
      a.stem(disc(hiss,0,40),{color:C.mid});
      return a.svg(); }, 'Ruído branco $w[n]$: as amostras são independentes, com média zero e mesma variância. Nenhuma amostra prevê a seguinte.',
      {items:[{label:'Tocar ruído', sound:()=>({f:t=>hiss(Math.floor(16000*t)), dur:1.5})}]}],
    [()=>{ const a=P.Axes(EXS({xr:[0,3],yr:[-1.8,1.8],xlabel:'t\\;(\\text{s})',ylabel:'x(t)',xstep:1}));
      a.curve(t=>Math.cos(2*Math.PI*t),{color:C.muted,dash:'4 4'});
      a.curve(t=>Math.cos(2*Math.PI*t)+0.35*hiss(Math.floor(60*t)),{color:C.in,n:1800});
      return a.svg(); }, 'Sinal mais ruído: $x(t)=\\cos(2\\pi f_0t)+\\sigma\\,w(t)$. A curva tracejada é o tom sozinho. Um sinal medido quase sempre se parece com isto.',
      {items:[{label:'Tocar 440 Hz + ruído', sound:()=>({f:t=>Math.cos(2*Math.PI*440*t)+0.5*hiss(Math.floor(16000*t)), dur:2})}]}],
    [()=>{ const w=walkSeq(60,1), a=P.Axes(XLOW(EXS({xr:[0,60],yr:[-6,6],xlabel:'n',ylabel:'x[n]',xstep:20})));
      a.stem(w.map((v,n)=>[n,v]),{color:C.mid,r:2.6});
      return a.svg(); }, 'Passeio aleatório: $x[n]=x[n-1]+w[n]$ com $x[0]=0$. Cada passo é aleatório, mas a soma se afasta muito de zero.',
      {items:[{label:'Tocar um passeio aleatório', sound:()=>{ const w=walkSeq(16000*2,0.995); return {f:t=>w[Math.floor(16000*t)]||0, dur:2}; }}]}],
    [()=>{ const a=P.Axes(EXS({xr:[0,4],yr:[-1.5,1.5],xlabel:'t\\;(\\text{s})',ylabel:'x(t)',xstep:1}));
      a.curve(TEL,{color:C.in,n:2000});
      return a.svg(); }, 'Telégrafo aleatório: $x(t)$ vale $+1$ ou $-1$ e troca de sinal em instantes aleatórios. Só os instantes das trocas são aleatórios.',
      {items:[{label:'Tocar um sinal telegráfico', sound:()=>{ const f=telegraph(400,1.5); return {f, dur:1.5}; }}]}]
  ],
  notes:[
    {t:'note', kind:'def', head:'Sem fórmula para os valores', html:'Um sinal aleatório tem uma regra de construção, não uma fórmula para cada valor. Aplique a regra de novo e a forma de onda muda; seu comportamento médio, não.'},
    {t:'note', kind:'def', head:'O que ouvimos', html:'O ruído branco é um chiado. O passeio aleatório é um ronco grave, porque varia devagar. O sinal telegráfico crepita.'}
  ]});

/* Small sketches for the summary cards. The summary page is always navy, so
   they are drawn in the dark-page signal tints. */
const G = (()=>{
  const sv = b => `<svg viewBox="0 0 92 44">${b}</svg>`;
  const ln = (d,c,w) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w||2}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const AX='rgba(239,231,216,.30)', CY='#4FBECE', GR='#82C27B', RD='#E8785F', VI='#AC99DC', AM='#E5B255';
  const dots = [...Array(13)].map((_,k)=>{ const x=4+7*k, y=23-13*Math.cos(Math.PI*k/4);
    return ln(`M${x} 23 V${y.toFixed(1)}`,CY,1.4)+`<circle cx="${x}" cy="${y.toFixed(1)}" r="2.2" fill="${CY}"/>`; }).join('');
  return {
    types:  sv(ln('M1 38 H90',AX,1)+ln('M1 38 H7 Q12 38 13 12 Q14 38 22 38',CY)
               +ln('M33 25 Q36 12 39.5 25 T46 25 T52.5 25 T59 25',GR)+ln('M68 38 L90 6',RD)),
    shift:  sv(ln('M1 38 H90',AX,1)+ln('M3 38 H8 V14 H28 V38',CY,1.6)
               +ln('M36 24 H48 M44 20 L48 24 L44 28',AX,1.4)+ln('M56 38 H66 V14 H76 V38 H90',VI)),
    period: sv(ln('M2 26 Q9.5 6 17 26 T32 26 T47 26 T62 26 T77 26 T92 26',GR)
               +ln('M2 9 V4 H32 V9',AM,1.6)),
    impulse:sv(ln('M2 38 H40 M52 38 H90',AX,1)+ln('M21 38 V14',CY)+`<circle cx="21" cy="14" r="3" fill="${CY}"/>`
               +ln('M71 38 V8 M66 14 L71 8 L76 14',AM)),
    dtper:  sv(ln('M1 23 H91',AX,1)+dots),
    bursts: sv(ln('M1 23 H91',AX,1)+[6,36,66].map(x0=>ln('M'+[...Array(21)].map((_,k)=>
               (x0+k).toFixed(1)+','+(23-15*Math.sin(Math.PI*k/20)*Math.sin(1.6*k)).toFixed(1)).join('L'),CY,1.4)).join('')),
    evenodd:sv(ln('M22 4 V40 M70 4 V40',AX,1)+ln('M1 38 H43 M49 23 H91',AX,1)
               +ln('M2 38 Q14 38 22 10 Q30 38 42 38',GR)+ln('M52 23 Q61 40 70 23 T88 23',RD)),
    stepimp:sv(ln('M1 38 H40 M54 38 H90',AX,1)+[6,14,22,30,38].map(x=>ln(`M${x} 38 V16`,CY,1.4)
               +`<circle cx="${x}" cy="16" r="2.2" fill="${CY}"/>`).join('')
               +ln('M43 24 H51 M48 21 L51 24 L48 27',AX,1.4)+ln('M72 38 V16',AM)+`<circle cx="72" cy="16" r="3" fill="${AM}"/>`),
    sift:   sv(ln('M1 38 H91',AX,1)+ln('M2 30 Q30 4 60 18 T90 26',GR)+ln('M60 38 V8 M55 14 L60 8 L65 14',AM)
               +`<circle cx="60" cy="18" r="3.2" fill="${CY}"/>`),
    cexp:   sv(ln('M1 23 H91',AX,1)+ln('M2 5 Q30 17 90 22 M2 41 Q30 29 90 24',AX,1.2)
               +ln('M'+[...Array(89)].map((_,k)=>(2+k).toFixed(1)+','+(23-18*Math.exp(-k/30)*Math.cos(k/3.2)).toFixed(1)).join('L'),CY,1.6)),
    alias:  sv(`<circle cx="46" cy="22" r="17" fill="none" stroke="${AX}" stroke-width="1.4"/>`
               +ln('M46 22 L59 11',AM)+`<circle cx="59" cy="11" r="3" fill="${AM}"/>`
               +ln('M59.5 5.9 A21 21 0 1 0 65.7 14.8',VI,1.4)+ln('M64.8 19.7 L65.7 14.8 L69.5 18',VI,1.4)),
    wheel:  sv(`<circle cx="46" cy="22" r="19" fill="none" stroke="${AX}" stroke-width="1.4"/>`
               +[1,2,3,4,5].map(k=>{ const a=k*Math.PI/3; return ln(`M46 22 L${(46+19*Math.cos(a)).toFixed(1)} ${(22-19*Math.sin(a)).toFixed(1)}`,AX,1.2); }).join('')
               +ln('M46 22 L65 22',AM)+`<circle cx="65" cy="22" r="3" fill="${AM}"/>`)
  };
})();
/* Sounds for the slides that play their signal. Each function is the signal
   itself, with t in seconds; the renderer samples it and plays it once. */
const SND = {
  /* a plucked note: three harmonics of f0 under the envelope e^{-dt} */
  pluck:(f0,d)=>t=>Math.exp(-d*t)*(Math.sin(2*Math.PI*f0*t)
    +0.5*Math.sin(4*Math.PI*f0*t)+0.25*Math.sin(6*Math.PI*f0*t)),
  /* four plucked notes 0.4 s apart (C5 E5 G5 C6); it lasts 2 s */
  phrase:t=>{ const F=[523.25,659.25,783.99,1046.5]; let y=0;
    for(let k=0;k<4;k++){ const u=t-0.4*k; if(u>=0) y+=SND.pluck(F[k],6)(u); } return y; }
};
/* An audio signal oscillates too fast to draw cycle by cycle. It is drawn as a
   sound editor draws it: in each pixel column, the band between the lowest and
   the highest value the signal takes there. It lies under the axes, so the
   tick numbers stay readable where the band covers them. */
const waveBand=(a,f,t0,t1,col)=>{
  const lo=Math.max(t0,a.o.xr[0]), hi=Math.min(t1,a.o.xr[1]);
  const n=Math.max(1,Math.round(a.sx(hi)-a.sx(lo))), up=[], dn=[];
  for(let i=0;i<n;i++){ let mx=-Infinity, mn=Infinity;
    for(let j=0;j<=48;j++){ const v=f(lo+(hi-lo)*(i+j/48)/n); if(v>mx) mx=v; if(v<mn) mn=v; }
    const X=a.sx(lo+(hi-lo)*(i+0.5)/n).toFixed(2);
    up.push(X+','+a.sy(mx).toFixed(2)); dn.unshift(X+','+a.sy(mn).toFixed(2)); }
  return a.under(`<path d="M${up.join('L')}L${dn.join('L')}Z" fill="${col}" stroke="${col}" stroke-width="0.6"/>`);
};
/* a number as the slides print it: 0.5, 1.25, -2 */
const num=v=>String(Math.round(v*100)/100);
/* A multiple of pi, given in units of pi on a 1/12 grid, as TeX: 1/3 -> \pi/3. */
const piTex=v=>{ const n=Math.round(v*12); if(n===0) return '0';
  const G=(x,y)=>y?G(y,x%y):x, d=G(Math.abs(n),12), p=n/d, q=12/d, pa=Math.abs(p);
  return (p<0?'-':'')+(pa===1?'':pa)+'\\pi'+(q===1?'':'/'+q); };
/* Axes with one unit the same length on both axes, for figures in the complex
   plane. A probe call measures the data area at the height the slide gives the
   figure, then the real call widens the x range about its centre to match. */
const eqAxes=o=>{ const h=P.hOverride||o.h, q=Object.assign({},o,{h});
  const pr=P.Axes(q), k=(pr.x1-pr.x0)/(pr.y0-pr.y1), c=(o.xr[0]+o.xr[1])/2, half=(o.yr[1]-o.yr[0])*k/2;
  return P.Axes(Object.assign(q,{xr:[c-half,c+half]})); };

const SC = [

{ id:'m1-open', module:'M1', nav:'Abertura do Módulo 1', title:'Fundamentos de Sinais', src:'pp. 2–10',
  dark:true, keywords:'modulo módulo 1 visao visão geral sinais', steps:0, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Fundamentos de Sinais', src:'pp. 2–10'},
  {t:'title', level:1, text:'Fundamentos de Sinais'},
  {t:'lede', text:'Este módulo dá as descrições de sinais necessárias antes de estudarmos sistemas. Ele define energia e potência, explica mudanças no eixo do tempo, testa a periodicidade e introduz os sinais exponenciais complexos.'},
  {t:'cols', ratio:'c-6-6', vcenter:true, left:[
    {t:'stack', style:'--ts:1.6;gap:34px', items:[
    {t:'note', kind:'warn', head:'Resultado 1', html:'<span style="color:var(--graphite)">Um sinal é <em>de energia</em>, <em>de potência</em> ou <em>nenhum dos dois</em>. Não são opostos, e o terceiro caso é real.</span>'},
    {t:'note', kind:'warn', head:'Resultado 2', html:'<span style="color:var(--graphite)">Uma senoide de tempo discreto é periódica só quando $\\omega_0/2\\pi$ é racional. Senoides de tempo contínuo não têm essa condição.</span>'}
    ]}
  ], right:[
    /* The page under these two figures is navy, so the axis, the tick numbers
       and the axis names are drawn in the ink of that page. */
    {t:'grid', cols:1, gap:'24px', items:[
      /* The two signals are drawn in rather than shown at rest: the curve traces
         itself and a bright beam then sweeps it every few seconds; the stems rise
         one by one and a wave passes along their tips. The motion reuses the
         module-0 figure classes, so reduced motion and print show the still
         figure. The canvas is narrower than the column, which enlarges the
         labels on screen. */
      [{t:'fig', svg:()=>{
        const a=P.Axes({w:520,h:215,xr:[0,14],yr:[-1.15,1.15],grid:false,
          xlabel:'t',ylabel:'x(t)=e^{-t/6}\\cos(2t)',
          chrome:{axis:'rgba(239,231,216,.34)',tick:'#9EACB9',name:'#E6E2D9'},
          pad:{l:46,r:30,t:22,b:34},xstep:2,ytarget:3});
        const pts=[]; for(let i=0;i<=520;i++){ const t=14*i/520; pts.push([a.sx(t),a.sy(Math.exp(-t/6)*Math.cos(2*t))]); }
        const d='M'+pts.map(p=>p[0].toFixed(2)+','+p[1].toFixed(2)).join('L');
        let len=0; for(let i=1;i<pts.length;i++) len+=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);
        const cap='fill="none" stroke-linejoin="round" stroke-linecap="round"';
        a.raw(`<g style="--len:${len.toFixed(1)};--len-neg:${(-len).toFixed(1)};--tail-e:${(140-len).toFixed(1)}">
          <path class="mtf-trace" d="${d}" stroke="#7FC3CE" stroke-width="2.4" ${cap}/>
          <g class="mtf-sparkwrap">
            <path class="mtf-beam-tail" d="${d}" stroke="#7FC3CE" stroke-width="4.5" opacity=".55" ${cap}/>
            <path class="mtf-beam" d="${d}" stroke="#D9F3F7" stroke-width="3" ${cap}/></g></g>`);
        return a.svg();
      }}],
      [{t:'fig', svg:()=>{
        const a=P.Axes({w:520,h:215,xr:[0,27],yr:[-1.15,1.15],grid:false,
          xlabel:'n',ylabel:'x[n]=\\cos(2\\pi n/9)',
          chrome:{axis:'rgba(239,231,216,.34)',tick:'#9EACB9',name:'#E6E2D9'},
          pad:{l:46,r:30,t:22,b:34},xstep:9,ytarget:3});
        disc(n=>Math.cos(2*Math.PI*n/9),0,27).forEach(([n,v])=>{
          const X=a.sx(n).toFixed(2), Y0=a.sy(0).toFixed(2), Y=a.sy(v).toFixed(2);
          a.raw(`<g class="mtf-stem" style="--i:${n};transform-origin:${X}px ${Y0}px">
            <line x1="${X}" y1="${Y0}" x2="${X}" y2="${Y}" stroke="#E3B45E" stroke-width="1.8"/>
            <circle class="mtf-stem-dot" cx="${X}" cy="${Y}" r="4" fill="#E3B45E"/></g>`);
        });
        return a.svg();
      }}]
    ]}
  ]}
]},

{ id:'m1-def', module:'M1', nav:'Definições e notação', title:'Definições e notação', src:'p. 2',
  objective:'Fixar a notação TC/TD e o significado da variável independente.',
  keywords:'x(t) x[n] notacao notação indice índice inteiro tempo continuo contínuo discreto haste',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Fundamentos', src:'p. 2'},
  {t:'title', text:'Notação de Tempo Contínuo'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=P.Axes({w:560,h:380,xr:[0,20],yr:[-1.35,1.35],xlabel:'t',ylabel:'x(t)=\\cos(t)',
        pad:{l:56,r:26,t:22,b:38},xtarget:6,ytarget:3});
      a.curve(t=>Math.cos(t),{color:C.in}); return a.svg();
    }, caption:'Um cosseno de tempo contínuo é desenhado como uma curva. Ele tem valor em todo $t$ real.'}
  ], right:[
    {t:'eq', tex:'x(t),\\qquad \\forall t\\in\\mathbb{R}', label:'Tempo contínuo',
      note:'Parênteses. O sinal é definido em todo instante real.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'err', head:'Os delimitadores indicam o domínio',
        html:'Escrever $x[t]$ indica o domínio errado. O domínio decide o teste de periodicidade, os limites da convolução e a transformada.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x(t)=\\cos(\\pi t)$.<div class="nsep"></div>Quanto vale $x(0.5)$?',
        ask:{key:'m1-def', choices:['$0$','$1$','Não definido'], answer:0,
          why:'Um sinal de tempo contínuo tem valor em todo $t$ real, e $\\cos(\\pi/2)=0$.'}}]}
  ]}
]},

{ id:'m1-def-b', module:'M1', nav:'Notação de tempo discreto', title:'Notação de tempo discreto', src:'p. 2',
  objective:'Fixar a notação de tempo discreto e o significado do índice n.',
  keywords:'x[n] colchetes indice índice inteiro haste',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Fundamentos', src:'p. 2'},
  {t:'title', text:'Notação de Tempo Discreto'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=P.Axes({w:560,h:380,xr:[0,20],yr:[-1.35,1.35],xlabel:'n',ylabel:'x[n]=\\cos(n)',
        pad:{l:56,r:26,t:22,b:38},xtarget:6,ytarget:3});
      a.stem(disc(n=>Math.cos(n),0,20),{color:C.mid}); return a.svg();
    }, caption:'Os pontos são os valores do sinal de tempo discreto. Uma curva pelos pontos é outro sinal, de tempo contínuo. O Módulo 7 dá as condições em que as amostras determinam essa curva de modo único.'}
  ], right:[
    {t:'eq', tex:'x[n],\\qquad \\forall n\\in\\mathbb{Z}', label:'Tempo discreto',
      note:'Colchetes. O índice $n$ é um inteiro, não um tempo em segundos.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'err', head:'Os delimitadores indicam o domínio',
        html:'Escrever $x(n)$ indica o domínio errado. Os pontos são o sinal. Uma curva pelos pontos é um sinal diferente.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x[n]=n^{2}$.<div class="nsep"></div>Quanto vale $x[1.5]$?',
        ask:{key:'m1-def-b', choices:['$2.25$','$0$','Não definido'], answer:2,
          why:'O índice é inteiro, então a sequência não tem valor entre $n=1$ e $n=2$.'}}]}
  ]}
]},

{ id:'m1-power', module:'M1', nav:'Potência instantânea', title:'Da potência no circuito à potência do sinal', src:'p. 2',
  objective:'Deduzir as definições normalizadas de energia/potência a partir das físicas.',
  keywords:'potencia potência instantanea instantânea energia resistor normalizada R=1 joule watt',
  budget:'five cards: instantaneous power, energy over a window and the modulus belong to one definition', slide:true, steps:4, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Energia e potência', src:'p. 2'},
  {t:'title', text:'Potência Instantânea do Sinal'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=P.Axes({w:560,h:442,xr:[0,8],yr:[-0.15,1.62],xlabel:'t',ylabel:'p(t)',pad:{l:52,r:26,t:20,b:100},xtarget:5,ytarget:3});
      a.area(t=>Math.pow(Math.cos(1.7*t),2),1.2,4.4,{color:'rgba(190,85,57,.18)'});
      a.curve(t=>Math.pow(Math.cos(1.7*t),2),{color:C.coral});
      a.vline(1.2,{color:C.coral}); a.vline(4.4,{color:C.coral});
      a.note(7.8,1.05,'p(t)=v^{2}(t)\\;\\;(R=1)',{anchor:'end',color:C.coral,fs:15,tex:true});
      a.span(1.2,4.4,1.30,'\\text{energia}=\\text{área sombreada}',{color:C.coral,tex:true});
      /* a sticky note below the plot: the constant-power rule the integral generalises */
      const nx=a.sx(4), ny=a.sy(-0.5), nw=212*P.labelScale();   /* the text grows with the label scale */
      a.raw(`<g style="--fig-halo:#F3DC7A">
        <rect x="${nx-nw/2+4}" y="${ny-26}" width="${nw}" height="56" rx="2" fill="rgba(0,0,0,.28)"/>
        <rect x="${nx-nw/2}" y="${ny-30}" width="${nw}" height="56" rx="2" fill="#F3DC7A"/>
        <ellipse cx="${nx+3}" cy="${ny-25}" rx="6" ry="3" fill="rgba(0,0,0,.3)"/>
        <circle cx="${nx}" cy="${ny-29}" r="7" fill="#D13B3B"/>
        <circle cx="${nx-2.2}" cy="${ny-31.2}" r="2.2" fill="rgba(255,255,255,.55)"/>`);
      a.note(4,-0.5,'\\text{Energia}=\\text{Potência}\\times\\text{Tempo}',{anchor:'middle',color:'#232B33',fs:15,tex:true,dx:-2,dy:4});
      a.raw('</g>');
      return a.svg(); },
      caption:'A energia num intervalo de tempo é a área sob a curva da potência instantânea. A energia total é finita só se essa área tende a um valor finito quando o intervalo cresce.'},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'warn', head:'Convenção normalizada', html:'Daqui em diante, tome $R=1\\ \\Omega$ e escreva a potência como $|x(t)|^{2}$. Restaure o fator $1/R$ quando a resistência for outra.'}]}
  ], right:[
    {t:'eq', tex:'\\begin{aligned}p(t)&=v(t)\\,i(t)\\\\&=v(t)\\left(\\dfrac{v(t)}{R}\\right)\\\\&=\\dfrac{1}{R}v^{2}(t)\\end{aligned}', label:'Potência instantânea',
      note:'Unidade: watts. O quadrado da tensão carrega a potência.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'E=\\int_{t_1}^{t_2}p(t)\\,\\d t=\\int_{t_1}^{t_2}\\dfrac{1}{R}v^{2}(t)\\,\\d t',
        label:'Energia num intervalo', note:'Integre a potência, porque a potência varia.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Por que o módulo', html:'$|x(t)|^{2}=x(t)\\,x^{*}(t)$ é real e não negativo. Escrever $x^{2}(t)$ só é correto para um sinal real.'}]},
    {t:'reveal', at:4, items:[
      {t:'note', kind:'def', head:'Dados', html:'$v(t)=2$ V sobre $R=4\\ \\Omega$.<div class="nsep"></div>Qual é a potência instantânea?',
        ask:{key:'m1-power', choices:['$0.5$ W','$1$ W','$8$ W'], answer:1,
          why:'$p=v^{2}/R=4/4=1$ W.'}}]}
  ]}
]},

{ id:'m1-energy-inf', module:'M1', nav:'Energia total', title:'Energia total num intervalo infinito', src:'p. 2',
  objective:'Enunciar E∞ nos dois domínios e alertar para a não convergência.',
  keywords:'E infinito energia total integral somatorio somatório convergir convergencia convergência',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Energia e potência', src:'p. 2'},
  {t:'title', text:'Energia Total do Sinal'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=P.Axes({w:560,h:380,xr:[-6,6],yr:[-0.1,1.15],xlabel:'t',ylabel:'|x(t)|^{2}',pad:{l:52,r:26,t:22,b:38},xtarget:7,ytarget:3});
      a.area(t=>Math.exp(-Math.abs(t)),-4,4,{color:'rgba(20,112,127,.16)'});
      a.curve(t=>Math.exp(-Math.abs(t)),{color:C.in});
      a.vline(-4,{color:C.coral}); a.vline(4,{color:C.coral});
      a.span(-4,4,1.06,'\\text{janela }-T\\ldots T',{color:C.coral,tex:true});
      return a.svg(); },
      caption:'<b>Convergente.</b> Quando $T$ cresce, a área sombreada tende a um limite finito. As caudas contribuem cada vez menos.'}
  ], right:[
    {t:'eq', key:true, tex:'E_\\infty\\;\\triangleq\\;\\lim_{T\\to\\infty}\\int_{-T}^{T}|x(t)|^{2}\\,\\d t\\;=\\;\\int_{-\\infty}^{\\infty}|x(t)|^{2}\\,\\d t',
      label:'Tempo contínuo'},
    {t:'eq', key:true, tex:'E_\\infty\\;\\triangleq\\;\\lim_{N\\to\\infty}\\sum_{n=-N}^{N}|x[n]|^{2}\\;=\\;\\sum_{n=-\\infty}^{\\infty}|x[n]|^{2}',
      label:'Tempo discreto'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Use uma janela simétrica', html:'Integre de $-T$ a $T$, para que um sinal bilateral entre dos dois lados. A potência média usa a mesma janela.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x[n]=1$ para $n=0,1,2$, e $0$ fora disso.<div class="nsep"></div>Quanto vale $E_\\infty$?',
        ask:{key:'m1-energy-inf', choices:['$1$','$3$','$\\infty$'], answer:1,
          why:'Três amostras, cada uma contribui com $|1|^{2}=1$.'}}]}
  ]}
]},

{ id:'m1-energy-div', module:'M1', nav:'Energia que diverge', title:'Quando a energia total diverge', src:'p. 2',
  objective:'Reconhecer um sinal cuja energia total não tem valor finito.',
  keywords:'divergir diverge E infinito cosseno potencia potência media média',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Energia e potência', src:'p. 2'},
  {t:'title', text:'Quando a Energia Total Diverge'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=P.Axes({w:560,h:380,xr:[-6,6],yr:[-1.4,1.4],xlabel:'t',ylabel:'x(t)=\\cos(2t)',pad:{l:52,r:26,t:22,b:38},xtarget:7,ytarget:3});
      a.area(t=>Math.pow(Math.cos(2*t),2),-4,4,{color:'rgba(166,59,42,.15)'});
      a.curve(t=>Math.cos(2*t),{color:C.err});
      a.vline(-4,{color:C.coral}); a.vline(4,{color:C.coral});
      return a.svg(); },
      caption:'<b>Divergente.</b> Cada novo período soma a mesma área, então $E_\\infty\\to\\infty$. A potência média mede a energia somada por unidade de tempo.'}
  ], right:[
    {t:'note', kind:'err', head:'Verifique a convergência',
      html:'A integral ou a soma pode não convergir. Calcule a energia na janela finita antes de tomar o limite.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\begin{aligned}E_T&=\\int_{-T}^{T}\\cos^{2}(2t)\\,\\d t\\\\&=\\int_{-T}^{T}\\dfrac{1+\\cos(4t)}{2}\\,\\d t\\\\&=T+\\dfrac{\\sin(4T)}{4}\\;\\longrightarrow\\;\\infty\\end{aligned}',
        label:'Energia na janela', note:'O termo em seno fica limitado enquanto $T$ cresce.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x(t)=2$ para todo $t$.<div class="nsep"></div>Quanto vale $E_T$ em $[-T,T]$?',
        ask:{key:'m1-energy-div', choices:['$2T$','$4T$','$8T$'], answer:2,
          why:'$\\int_{-T}^{T}2^{2}\\,\\d t=8T$, que cresce sem limite.'}}]}
  ]}
]},

{ id:'m1-avgpower', module:'M1', nav:'Potência média', title:'Potência média', src:'p. 2',
  objective:'Enunciar P numa janela e P∞ nos dois domínios, com a contagem 2N+1.',
  keywords:'potencia potência media média P infinito 2N+1 media média temporal',
  budget:'two figures and five cards: the running average is read against the signal above it, and the CT and DT definitions are stated together', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Energia e potência', src:'p. 2'},
  {t:'title', text:'Potência Média do Sinal'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, svg:()=>{
      const sq=[[-7,0]];
      for(let k=-3;k<=3;k++){ const c=2*k; sq.push([c-0.5,0],[c-0.5,1],[c+0.5,1],[c+0.5,0]); }
      sq.push([7,0]);
      const a=P.Axes({w:560,h:190,xr:[-7,7],yr:[-0.2,1.55],xlabel:'t',ylabel:'x(t)',pad:{l:52,r:26,t:18,b:30},xtarget:7,ytarget:1});
      a.area(t=>Math.abs(t)<0.5?1:0,-7,7,{color:'rgba(130,194,123,.45)',n:1400});
      a.poly(sq,{color:C.in});
      a.note(-6.8,1.28,'\\text{onda quadrada}',{anchor:'start',color:C.in,fs:14,tex:true});
      a.note(0.7,1.28,'\\text{pulso único}',{anchor:'start',color:C.out,fs:14,tex:true});
      return a.svg(); }},
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=P.Axes({w:560,h:280,xr:[0,20],yr:[-0.06,1.15],xlabel:'T\\;(\\text{meia janela})',
        ylabel:'\\text{potência média acumulada}',pad:{l:60,r:26,t:22,b:40},xtarget:5,ytarget:4});
      const pts=[],qts=[];
      for(let i=1;i<=1000;i++){ const T=i*0.02, k=Math.floor(T/2), r=T-2*k;
        pts.push([T, (k + Math.min(r,0.5) + Math.max(r-1.5,0))/T]);
        qts.push([T, T<=0.5 ? 1 : 1/(2*T)]); }
      a.poly(qts,{color:C.out}); a.poly(pts,{color:C.in});
      a.poly(qts.filter(p=>p[0]<=1.5),{color:C.out,dash:'6 6'});
      a.hline(0.5,{color:C.in,dash:'2 5'});
      a.note(19.5,0.62,'\\text{onda quadrada}:\\;P_\\infty=1/2',{anchor:'end',color:C.in,fs:14,tex:true});
      a.note(19.5,0.12,'\\text{pulso único}:\\;P_\\infty=0',{anchor:'end',color:C.out,fs:14,tex:true});
      return a.svg(); },
      caption:'O pulso único é o pulso sombreado em $t=0$, com energia $1$. As duas médias coincidem até $T=3/2$. A onda quadrada continua somando energia, então sua média tende a $1/2$. O pulso não soma nada, então $1/(2T)\\to0$.'}
  ], right:[
    {t:'eq', tex:'P=\\dfrac{1}{t_2-t_1}\\int_{t_1}^{t_2}p(t)\\,\\d t', label:'Média numa janela',
      note:'Divida a energia pela duração da janela.'},
    {t:'eq', key:true, tex:'P_\\infty\\;\\triangleq\\;\\lim_{T\\to\\infty}\\frac{1}{2T}\\int_{-T}^{T}|x(t)|^{2}\\,\\d t',
      label:'Tempo contínuo'},
    {t:'reveal', at:1, items:[
      {t:'eq', key:true, tex:'P_\\infty\\;\\triangleq\\;\\lim_{N\\to\\infty}\\frac{1}{2N+1}\\sum_{n=-N}^{N}|x[n]|^{2}',
        label:'Tempo discreto'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Por que a contagem é 2N+1', html:'$2N+1$ é o número de amostras de $-N$ a $N$, incluindo as duas pontas. Usar $2N$ dá o mesmo limite, mas o valor errado para $N$ finito.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x[n]=(-1)^{n}$.<div class="nsep"></div>Quanto vale $P_\\infty$?',
        ask:{key:'m1-avgpower', choices:['$0$','$1$','$\\infty$'], answer:1,
          why:'$|x[n]|^{2}=1$ para todo $n$, então a média em qualquer janela é 1.'}}]}
  ]}
]},

{ id:'m1-classify', module:'M1', nav:'Sinais de energia', title:'Sinais de energia', src:'p. 3',
  objective:'Definir um sinal de energia e mostrar que um pulso finito tem energia finita e potência média nula.',
  keywords:'sinal de energia classificacao classificação energia finita potencia potência nula pulso',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Energia e potência', src:'p. 3'},
  {t:'title', text:'Sinais de Energia'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=P.Axes({w:560,h:380,xr:[-2,3],yr:[-0.3,1.5],xlabel:'t',ylabel:'x(t)',pad:{l:50,r:24,t:20,b:36},xtarget:6,ytarget:3});
      a.area(t=>(t>=0&&t<=1)?1:0,0,1,{color:'rgba(74,122,70,.18)'});
      a.curve(t=>(t>=0&&t<=1)?1:0,{color:C.out});
      a.span(0,1,1.25,'E_\\infty=1',{color:C.out,tex:true});
      return a.svg(); },
      caption:'O pulso $x(t)=1$ para $0\\le t\\le 1$ e $x(t)=0$ fora disso. A área sombreada é sua energia total.'}
  ], right:[
    {t:'note', kind:'ok', head:'Sinal de energia', html:'Um sinal com energia total finita, $E_\\infty<\\infty$. Sua potência média então tende a zero, $P_\\infty\\to 0$.'},
    {t:'eq', tex:'E_\\infty=\\int_{-\\infty}^{\\infty}|x(t)|^{2}\\,\\d t=\\int_{0}^{1}1^{2}\\,\\d t=1',
      label:'Energia total', note:'O integrando é zero fora de $0\\le t\\le 1$.'},
    {t:'reveal', at:1, items:[
      {t:'eq', key:true, tex:'P_\\infty=\\lim_{T\\to\\infty}\\dfrac{E_T}{2T}=\\lim_{T\\to\\infty}\\dfrac{1}{2T}=0',
        label:'Potência média', note:'Para $T\\ge 1$ a janela contém o pulso inteiro, então $E_T=1$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x(t)=1$ para $0\\le t\\le 3$, e $0$ fora disso.<div class="nsep"></div>Quanto vale $E_\\infty$?',
        ask:{key:'m1-classify', choices:['$1$','$3$','$9$'], answer:1,
          why:'O integrando vale 1 num intervalo de comprimento 3.'}}]}
  ]}
]},

{ id:'m1-classify-b', module:'M1', nav:'Sinais de potência', title:'Sinais de potência', src:'p. 3',
  objective:'Definir um sinal de potência e mostrar que uma constante tem energia infinita e potência média finita.',
  keywords:'sinal de potencia potência classificacao classificação energia infinita potencia potência finita constante',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Energia e potência', src:'p. 3'},
  {t:'title', text:'Sinais de Potência'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=P.Axes({w:560,h:380,xr:[-4,4],yr:[-0.3,1.6],xlabel:'t',ylabel:'x(t)',pad:{l:50,r:24,t:20,b:36},xtarget:8,ytarget:3,
        ytickfmt:v=>Math.abs(v-1)<1e-9?'':String(v)});
      a.area(t=>1,-2,2,{color:'rgba(190,85,57,.15)'});
      a.curve(t=>1,{color:C.h});
      a.note(3.9,1.1,'x(t)=1',{anchor:'end',color:C.h,fs:15,tex:true});
      a.vline(-2,{color:C.coral}); a.vline(2,{color:C.coral});
      a.span(-2,2,P.labelScale()>1?1.2:1.3,'\\text{janela }-T\\ldots T',{color:C.coral,tex:true});   /* projector: under the 1.5 tick */
      return a.svg(); },
      caption:'A constante $x(t)=1$. A energia na janela cresce com a janela, então a energia total é infinita.'}
  ], right:[
    {t:'note', kind:'warn', head:'Sinal de potência', html:'Um sinal com potência média finita e não nula, $0<P_\\infty<\\infty$. Sua energia total então diverge, $E_\\infty\\to\\infty$.'},
    {t:'eq', tex:'E_T=\\int_{-T}^{T}1^{2}\\,\\d t=2T\\;\\to\\;\\infty',
      label:'Energia na janela', note:'A energia cresce sem limite quando $T\\to\\infty$.'},
    {t:'reveal', at:1, items:[
      {t:'eq', key:true, tex:'P_\\infty=\\lim_{T\\to\\infty}\\dfrac{E_T}{2T}=\\lim_{T\\to\\infty}\\dfrac{2T}{2T}=1',
        label:'Potência média', note:'A duração da janela se cancela, então o limite é finito.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x(t)=3$ para todo $t$.<div class="nsep"></div>Quanto vale $P_\\infty$?',
        ask:{key:'m1-classify-b', choices:['$3$','$9$','$\\infty$'], answer:1,
          why:'$|x(t)|^{2}=9$ em todo instante, então a potência média é 9.'}}]}
  ]}
]},

{ id:'m1-classify-c', module:'M1', nav:'Nenhuma das classes', title:'Um sinal fora das duas classes', src:'p. 3',
  objective:'Mostrar um sinal cuja energia e cuja potência média divergem.',
  keywords:'nenhum rampa ilimitado energia infinita potencia potência infinita classificacao classificação',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Energia e potência', src:'p. 3'},
  {t:'title', text:'Nem Sinal de Energia nem Sinal de Potência'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=P.Axes({w:560,h:380,xr:[-2,4],yr:[-0.4,4.4],xlabel:'t',ylabel:'x(t)',pad:{l:50,r:24,t:20,b:36},xtarget:6,ytarget:3});
      a.curve(t=>t>=0?t:0,{color:C.err});
      return a.svg(); },
      caption:'A rampa cresce sem limite. Tanto sua energia quanto sua potência média divergem.'}
  ], right:[
    {t:'note', kind:'err', head:'Nenhuma das classes',
      html:'A rampa$$x(t)=\\begin{cases}t, & t\\ge 0\\\\0, & t<0\\end{cases}$$cresce sem limite. Calcule os dois limites antes de atribuir uma classe.'},
    {t:'eq', tex:'E_T=\\int_{0}^{T}t^{2}\\,\\d t=\\left.\\dfrac{t^{3}}{3}\\right|_{0}^{T}=\\dfrac{T^{3}}{3}\\;\\to\\;\\infty',
      label:'Energia na janela', note:'O limite inferior é $0$ porque $x(t)=0$ para $t<0$.'},
    {t:'reveal', at:1, items:[
      {t:'eq', key:true, tex:'P_\\infty=\\lim_{T\\to\\infty}\\dfrac{E_T}{2T}=\\lim_{T\\to\\infty}\\dfrac{T^{2}}{6}\\to\\infty',
        label:'Potência média', note:'As duas grandezas divergem, então a rampa não está em nenhuma das classes.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x(t)=e^{t}$ para todo $t$.<div class="nsep"></div>Em que classe ele está?',
        ask:{key:'m1-classify-c', choices:['Energia','Potência','Nenhuma'], answer:2,
          why:'$|x(t)|^{2}=e^{2t}$ cresce sem limite, então $E_\\infty$ e $P_\\infty$ divergem.'}}]}
  ]}
]},

{ id:'m1-ex-energy', module:'M1', nav:'Exemplo resolvido · classificação', title:'Exemplo resolvido — classifique dois sinais', src:'p. 3',
  objective:'Classificar uma exponencial decrescente pelas definições, com método completo e verificações de coerência.',
  keywords:'exemplo resolvido exponencial decrescente energia potencia potência',
  budget:'five cards: the energy and the power of one signal are worked on one slide', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Exemplo resolvido', src:'p. 3'},
  {t:'title', text:'Exemplos de Classificação em Energia e Potência'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=P.Axes({w:560,h:380,xr:[-1,3],yr:[-0.3,1.4],xlabel:'t',ylabel:'x(t)',pad:{l:50,r:24,t:20,b:36},xtarget:8,ytarget:3});
      a.area(t=>Math.exp(-4*t),0,3,{color:'rgba(74,122,70,.18)'});
      a.curve(t=>t<0?0:Math.exp(-4*t),{color:C.out,n:1000,dash:'6 4'});
      a.curve(t=>t<0?0:Math.exp(-2*t),{color:C.out,n:1000});
      a.note(2.9,1.15,'de energia',{anchor:'end',color:C.out,fs:15,italic:true});
      a.note(0.85,0.36,'e^{-2t}',{color:C.out,fs:14,tex:true});
      return a.svg(); },
      caption:'A curva cheia é $x(t)$. A curva tracejada é $|x(t)|^{2}=e^{-4t}$. A área sombreada sob ela é a energia, e é finita.'},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Verificação', html:'Dobrar a taxa de decaimento reduz a energia à metade. Para $e^{-at}u(t)$, $E_\\infty=1/(2a)$, então $a=2$ dá $1/4$.'}]}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$x(t)=e^{-2t}$ para $t\\ge 0$, e $0$ para $t<0$.<div class="nsep"></div>$x(t)$ é um sinal de energia ou de potência?',
      ask:{key:'m1-ex-energy', choices:['Sinal de energia','Sinal de potência','Nenhum'], answer:0}},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\begin{aligned}E_\\infty&=\\int_{-\\infty}^{\\infty}|x(t)|^{2}\\,\\d t\\\\&=\\int_{0}^{\\infty}e^{-4t}\\,\\d t\\\\&=\\left.-\\dfrac{e^{-4t}}{4}\\right|_{0}^{\\infty}=0+\\dfrac{1}{4}=\\dfrac{1}{4}\\end{aligned}', label:'Energia total'},
      {t:'eq', tex:'\\begin{aligned}P_\\infty&=\\lim_{T\\to\\infty}\\dfrac{1}{2T}\\int_{-T}^{T}|x(t)|^{2}\\,\\d t\\\\&=\\lim_{T\\to\\infty}\\dfrac{1}{2T}\\int_{0}^{T}e^{-4t}\\,\\d t\\\\&=\\lim_{T\\to\\infty}\\dfrac{1-e^{-4T}}{8T}=0\\end{aligned}', label:'Potência média'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'ok', head:'Solução', html:'$E_\\infty=1/4$ J e $P_\\infty=0$ W.<span class="chips"><span class="chip yes">Sinal de energia</span><span class="chip no">Sinal de potência</span></span>'}]}
  ]},
  {t:'instr', head:'Dica ao apresentador', html:'Peça à turma que preveja $P_\\infty$ para $x[n]=4$ <em>antes</em> de revelar o passo 3. Os palpites comuns são 4 e ∞. Vale discutir os dois.'}
]},

{ id:'m1-ex-energy-b', module:'M1', nav:'Sequência constante · energia', title:'Energia total de uma sequência constante', src:'p. 3',
  objective:'Mostrar por que a energia total de uma sequência constante não nula diverge.',
  keywords:'sequencia sequência constante energia total divergencia divergência',
  slide:true, steps:1, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Exemplo resolvido', src:'p. 3'},
  {t:'title', text:'Energia Total de uma Sequência Constante'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=P.Axes({w:560,h:380,xr:[-6,6],yr:[-0.6,5.2],xlabel:'n',ylabel:'x[n]',pad:{l:50,r:24,t:20,b:36},xtarget:7,ytarget:3});
      a.stem(disc(()=>4,-6,6),{color:C.h});
      a.note(5.6,4.7,'de potência',{anchor:'end',color:C.h,fs:15,italic:true});
      return a.svg(); },
      caption:'Toda amostra tem a mesma energia, então a soma das energias diverge. A potência média é o quadrado do valor da amostra.'}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$x[n]=4$ para todo inteiro $n$.<div class="nsep"></div>$x[n]$ é um sinal de energia ou de potência?',
      ask:{key:'m1-ex-energy-b', choices:['Sinal de energia','Sinal de potência','Nenhum'], answer:1,
        why:'Cada amostra soma 16 à soma das energias, então a energia diverge. O próximo slide mostra que a potência média é finita.'}},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\begin{aligned}E_\\infty&=\\sum_{n=-\\infty}^{\\infty}|x[n]|^{2}\\\\&=\\sum_{n=-\\infty}^{\\infty}|4|^{2}\\\\&=\\sum_{n=-\\infty}^{\\infty}16\\to\\infty\\end{aligned}', label:'Energia total'},
      {t:'note', kind:'warn', head:'Próximo passo', html:'Energia infinita não determina a classe. Calcule em seguida a potência média.'}]}
  ]}
]},

{ id:'m1-ex-energy-c', module:'M1', nav:'Sequência constante · potência', title:'Potência média de uma sequência constante', src:'p. 3',
  objective:'Calcular a potência média de uma sequência constante pela definição.',
  keywords:'sequencia sequência constante potencia potência media média 2N+1 classificacao classificação',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Exemplo resolvido', src:'p. 3'},
  {t:'title', text:'Potência Média de uma Sequência Constante'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=P.Axes({w:560,h:380,xr:[-6,6],yr:[-0.6,5.2],xlabel:'n',ylabel:'x[n]',pad:{l:50,r:24,t:20,b:36},xtarget:7,ytarget:3});
      a.stem(disc(()=>4,-6,6),{color:C.h});
      a.note(5.6,4.7,'P_\\infty=16',{anchor:'end',color:C.h,fs:15,tex:true});
      return a.svg(); },
      caption:'A janela finita contém $2N+1$ amostras. Cada amostra contribui com 16.'}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$x[n]=4$ e $E_\\infty\\to\\infty$.<div class="nsep"></div>Calcule $P_\\infty$ e classifique o sinal.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\begin{aligned}P_\\infty&=\\lim_{N\\to\\infty}\\dfrac{1}{2N+1}\\sum_{n=-N}^{N}|x[n]|^{2}\\\\&=\\lim_{N\\to\\infty}\\dfrac{1}{2N+1}\\sum_{n=-N}^{N}16\\\\&=\\lim_{N\\to\\infty}\\dfrac{(2N+1)16}{2N+1}\\\\&=\\lim_{N\\to\\infty}16=16\\end{aligned}', label:'Potência média'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'ok', head:'Solução e verificação', html:'$E_\\infty\\to\\infty$ e $P_\\infty=16$, então $x[n]$ é um sinal de potência. Em geral, uma constante de amplitude $A$ tem potência $A^{2}$.'}]}
  ]}
]},

REAL_ENERGY,

{ id:'m1-lab-b', module:'M1', nav:'Laboratório {lab} · Energia e potência', title:'Laboratório {lab} — Classificador de Energia e Potência', src:'pp. 2–3, 7, 16–18',
  objective:'Classificar sinais tirados do livro antes de ver o cálculo.',
  slide:true, keywords:'laboratorio laboratório classificador energia potencia potência nenhum interativo', steps:0, blocks:[
  {t:'eyebrow', text:'Laboratório interativo', src:'pp. 2–3'},
  {t:'title', text:'Laboratório {lab} · Energia e Potência'},
  {t:'lede', text:'Preveja a classe pela forma do sinal. Depois use as definições para testar a previsão.'},
  {t:'lab', id:'B'}
]},

{ id:'m1-code-energy', module:'M1', nav:'Código · Energia e potência', title:'Energia e Potência em Código', src:'pp. 2–3',
  objective:'Calcular energia e potência média em MATLAB e em Python, e prever cada resultado antes de executar.',
  keywords:'codigo código matlab python programa energia potencia potência pulso sequencia sequência constante executar',
  slide:true, steps:0, budget:'a code page: the program draws its own figure', blocks:[
  {t:'eyebrow', text:'Módulo 1 · Energia e potência em código', src:'pp. 2–3'},
  {t:'title', text:'Energia e Potência em Código'},
  {t:'raw', html:()=>CODEBANK.page('m1-code-energy')}
]},

{ id:'m1-shift', module:'M1', nav:'Deslocamento no tempo', title:'Deslocamento no tempo', src:'p. 3',
  objective:'Fixar a convenção de sinal para atraso/avanço.',
  keywords:'deslocamento no tempo atraso avanco avanço t0 x(t-t0)',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Operações com sinais', src:'p. 3'},
  {t:'title', text:'Deslocamento no Tempo'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'t0', label:'$t_0$', min:-4, max:4, step:0.5, v:3, show:v=>'$'+num(v)+'$ s'}]},
      svg:v=>{
      const t0=v?v.t0:3, tri=t=>Math.abs(t)<=1?1-Math.abs(t):0;
      const a=P.Axes({w:560,h:380,xr:[-5,5],yr:[-0.55,1.7],xlabel:'t',ylabel:'\\text{amplitude}',pad:{l:50,r:26,t:24,b:40},xtarget:11,ytarget:3});
      a.curve(tri,{color:C.in});
      a.note(0,1.14,'x(t)',{anchor:'middle',color:C.in,fs:15,tex:true});
      if(t0!==0){
        a.curve(t=>tri(t-t0),{color:C.h});
        a.note(t0,Math.abs(t0)>=1.5?1.14:1.46,t0>0?'x(t-'+num(t0)+')':'x(t+'+num(-t0)+')',{anchor:'middle',color:C.h,fs:15,tex:true});
      }
      if(t0!==0){
        const lbl=(t0>0?'atraso: ':'avanço: ')+num(Math.abs(t0))+' s';
        // the label goes under the bracket, clear of the tick numbers above it
        a.span(Math.min(0,t0),Math.max(0,t0),-0.38,'',{color:C.h});
        a.note(t0>0?0.15:-0.15,-0.38,lbl,{anchor:t0>0?'start':'end',color:C.h,dy:16*P.labelScale()});   // starts beside the vertical axis, never across it
      }
      return a.svg(); },
      caption:'Arraste $t_0$. O pulso mantém a forma e só muda de posição. Um $t_0$ positivo o move para a direita.'},
    {t:'legend', items:[['in','$x(t)$'],['h','$x(t-t_0)$']]}
  ], right:[
    {t:'eq', key:true, tex:'x(t)\\;\\longrightarrow\\;x(t-t_0)', label:'Deslocamento no tempo'},
    {t:'note', kind:'def', head:'Convenção de sinal', html:'$t_0>0$ atrasa o sinal, então o gráfico vai para a direita. $t_0<0$ o adianta, então o gráfico vai para a esquerda.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'warn', head:'Leia o argumento', html:'No instante $t$, o sinal deslocado tem o valor que $x$ tinha em $t-t_0$. Um atraso alcança cada valor mais tarde.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'Um radar envia o pulso $x(t)$. O eco volta $0.2$ ms depois, com $t$ em ms.<div class="nsep"></div>Qual sinal é o eco?',
        ask:{key:'m1-shift', choices:['$x(t-0.2)$','$x(t+0.2)$'], answer:0,
          why:'O eco chega mais tarde, então é um atraso: $t_0=0.2>0$.'}}]}
  ]}
]},

{ id:'m1-shift-dt', module:'M1', nav:'Deslocamento no tempo discreto', title:'Deslocamento no tempo discreto', src:'p. 3',
  objective:'Aplicar a convenção de atraso/avanço a uma sequência com deslocamento inteiro.',
  keywords:'deslocamento no tempo discreto sequencia sequência atraso avanco avanço n0 x[n-n0] amostras',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Operações com sinais', src:'p. 3'},
  {t:'title', text:'Deslocamento no Tempo Discreto'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'n0', label:'$n_0$', min:-4, max:4, step:1, v:2, show:v=>'$'+num(v)+'$'}]},
      svg:v=>{
      const n0=v?v.n0:2, x=n=>n>=0&&n<=3?1-n/4:0, pts=f=>{const r=[];for(let n=-7;n<=7;n++)r.push([n,f(n)]);return r;};
      const a=P.Axes({w:560,h:380,xr:[-7.5,7.5],yr:[-0.55,1.7],xlabel:'n',ylabel:'\\text{amplitude}',pad:{l:50,r:26,t:24,b:40},xstep:1,ytarget:3});
      if(n0!==0) a.stem(pts(n=>x(n-n0)),{color:C.h});
      a.stem(pts(x),{color:C.in});
      a.note(0,1.14,'x[n]',{anchor:'middle',color:C.in,fs:15,tex:true});
      if(n0!==0){
        a.note(n0,Math.abs(n0)>=2?1.14:1.46,n0>0?'x[n-'+num(n0)+']':'x[n+'+num(-n0)+']',{anchor:'middle',color:C.h,fs:15,tex:true});
        const lbl=(n0>0?'atraso: ':'avanço: ')+num(Math.abs(n0))+(Math.abs(n0)===1?' amostra':' amostras');
        // the label goes under the bracket, clear of the tick numbers above it
        a.span(Math.min(0,n0),Math.max(0,n0),-0.38,'',{color:C.h});
        a.note(n0>0?0.3:-0.3,-0.38,lbl,{anchor:n0>0?'start':'end',color:C.h,dy:16*P.labelScale()});   // starts beside the vertical axis, never across it
      }
      return a.svg(); },
      caption:'Arraste $n_0$. Toda amostra se move o mesmo número inteiro de passos. Um $n_0$ positivo move a sequência para a direita.'},
    {t:'legend', items:[['in','$x[n]$'],['h','$x[n-n_0]$']]}
  ], right:[
    {t:'eq', key:true, tex:'x[n]\\;\\longrightarrow\\;x[n-n_0],\\qquad n_0\\in\\mathbb{Z}', label:'Deslocamento em tempo discreto'},
    {t:'note', kind:'def', head:'Convenção de sinal', html:'A regra é a mesma do tempo contínuo. $n_0>0$ atrasa a sequência, então as hastes vão para a direita. $n_0<0$ a adianta, então elas vão para a esquerda.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x[n]$ é a sequência desenhada aqui: $x[n]=1-n/4$ para $n=0,1,2,3$.<div class="nsep"></div>Quanto vale $y[3]$ para $y[n]=x[n-2]$?',
        ask:{key:'m1-shift-dt', choices:['$x[1]=0.75$','$x[3]=0.25$','$x[5]=0$'], answer:0,
          why:'$y[3]=x[3-2]=x[1]=1-\\tfrac14=0.75$.'}}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Só deslocamentos inteiros', html:'Uma sequência só tem valores nos inteiros. Logo $x[n-\\tfrac12]$ não é definido, e $n_0$ deve ser inteiro.'}]}
  ]}
]},

{ id:'m1-reverse', module:'M1', nav:'Reflexão no tempo', title:'Reflexão no tempo', src:'pp. 3–4',
  objective:'Enunciar a reflexão no tempo como uma reflexão em torno do eixo vertical.',
  keywords:'reflexao reflexão no tempo inversao inversão x(-t) suporte',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Operações com sinais', src:'pp. 3–4'},
  {t:'title', text:'Reflexão no Tempo'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const r=t=>(t>=1&&t<=3)?1:0;
      const a=P.Axes({w:560,h:380,xr:[-4.5,4.5],yr:[-0.35,1.55],xlabel:'t',ylabel:'\\text{amplitude}',pad:{l:50,r:26,t:24,b:40},xtarget:10,ytarget:3});
      a.curve(r,{color:C.in}); a.curve(t=>r(-t),{color:C.h});
      a.note(2,1.28,'x(t)',{anchor:'middle',color:C.in,fs:15,tex:true});
      a.note(-2,1.28,'x(-t)',{anchor:'middle',color:C.h,fs:15,tex:true});
      return a.svg(); },
      caption:'A reflexão leva o pulso em $[1,3]$ para $[-3,-1]$. A forma se mantém; só a ordem no tempo muda.'},
    {t:'legend', items:[['in','$x(t)$'],['h','$x(-t)$']]}
  ], right:[
    {t:'eq', key:true, tex:'x(t)\\;\\longrightarrow\\;x(-t)\\qquad\\bigl(x[n]\\to x[-n]\\bigr)',
      label:'Reflexão no tempo'},
    {t:'note', kind:'def', head:'O que ela faz',
      html:'Reflete o sinal em torno do eixo vertical. O valor no instante $t$ vai para o instante $-t$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'O suporte',
        html:'Um pulso em $[1,3]$ vai para $[-3,-1]$. A largura continua 2.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x(t)$ é não nulo só em $[-1,4]$.<div class="nsep"></div>Onde $x(-t)$ é não nulo?',
        ask:{key:'m1-reverse', choices:['$[-4,1]$','$[-1,4]$','$[1,4]$'], answer:0,
          why:'$-t$ deve estar em $[-1,4]$, então $t$ está em $[-4,1]$.'}}]}
  ]}
]},

{ id:'m1-reverse-b', module:'M1', nav:'Reflexão no tempo: uma nota dedilhada', title:'Reflexão no tempo: uma nota dedilhada', src:'pp. 3–4',
  objective:'Ouvir a reflexão no tempo num sinal que não é simétrico no tempo.',
  keywords:'reflexao reflexão no tempo nota dedilhada som ao contrario contrário decaimento crescimento x(-t)',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Operações com sinais', src:'pp. 3–4'},
  {t:'title', text:'Reflexão no Tempo: uma Nota Dedilhada'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const x=t=>t<0?0:SND.pluck(220,4)(t);
      const a=P.Axes({w:560,h:380,xr:[-1.7,1.7],yr:[-2,2.3],xlabel:'t\\ (\\text{s})',ylabel:'\\text{amplitude}',pad:{l:50,r:26,t:24,b:40},xtarget:7,ytarget:5});
      waveBand(a,x,0,1.7,C.in); waveBand(a,t=>x(-t),-1.7,0,C.h);
      a.note(0.75,2.05,'x(t)',{anchor:'middle',color:C.in,fs:15,tex:true});
      a.note(-0.75,2.05,'x(-t)',{anchor:'middle',color:C.h,fs:15,tex:true});
      return a.svg(); },
      listen:{items:[
          {label:'Tocar $x(t)$', sound:()=>({f:SND.pluck(220,4), dur:1.5})},
          {label:'Tocar $x(-t)$', sound:()=>({f:t=>SND.pluck(220,4)(1.5-t), dur:1.5})}]},
      caption:'Uma corda de violão dedilhada a 220 Hz. Tocada para a frente, começa forte e se extingue; tocada ao contrário, cresce e para de repente. O botão de $x(-t)$ começa em $t=-1.5$ s, onde a nota já está fraca demais para ser ouvida.'},
    {t:'legend', items:[['in','$x(t)$'],['h','$x(-t)$']]}
  ], right:[
    {t:'eq', key:true, tex:'x(t)=e^{-4t}\\bigl[\\sin(2\\pi\\,220\\,t)+\\tfrac12\\sin(2\\pi\\,440\\,t)+\\tfrac14\\sin(2\\pi\\,660\\,t)\\bigr],\\quad t\\ge 0',
      label:'A nota', note:'A nota começa em $t=0$, então $x(t)=0$ para $t<0$.'},
    {t:'note', kind:'def', head:'O que se ouve',
      html:'$x(t)$ é mais forte em $t=0$ e decai. $x(-t)$ também é mais forte em $t=0$, mas cresce até esse instante e então para.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Por que um pulso não basta',
        html:'O pulso do slide anterior tem a mesma forma de trás para a frente. Uma nota que decai não tem, então a reflexão muda o que se ouve.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'Dois sons: a nota dedilhada $x(t)$ e o tom constante $\\cos(2\\pi\\,440\\,t)$.<div class="nsep"></div>Qual deles soa igual tocado ao contrário?',
        ask:{key:'m1-reverse-b', choices:['O tom constante','A nota dedilhada'], answer:0,
          why:'$\\cos(-2\\pi\\,440\\,t)=\\cos(2\\pi\\,440\\,t)$, então a reflexão deixa o tom inalterado.'}}]}
  ]}
]},

{ id:'m1-scale', module:'M1', nav:'Mudança de escala no tempo', title:'Mudança de escala no tempo', src:'pp. 3–4',
  objective:'Enunciar a mudança de escala no tempo e seu efeito sobre o suporte.',
  keywords:'mudanca mudança de escala no tempo compressao compressão expansao expansão suporte largura x(at) dizimacao dizimação',
  budget:'five cards: the CT map and the DT contrast are one idea', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Operações com sinais', src:'pp. 3–4'},
  {t:'title', text:'Mudança de Escala no Tempo'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'a', label:'$a$', min:0.25, max:2.5, step:0.25, v:2, show:v=>'$'+num(v)+'$'}]},
      svg:v=>{
      const k=v?v.a:2, r=t=>(t>=1&&t<=3)?1:0;
      const a=P.Axes({w:560,h:380,xr:[-1,13],yr:[-0.45,2.15],xlabel:'t',ylabel:'\\text{amplitude}',pad:{l:48,r:24,t:20,b:34},xtarget:9,ytarget:3});
      a.curve(r,{color:C.in});
      a.note(2,1.2,'x(t)',{anchor:'middle',color:C.in,fs:15,tex:true});
      if(k!==1){
        a.curve(t=>r(k*t),{color:C.h});
        a.note(2/k,1.62,'x('+num(k)+'t)',{anchor:'middle',color:C.h,fs:15,tex:true});
        /* edges 1/a and 3/a, written under the tick labels; a=4k/4, so a value
           that is not a short decimal is written as a reduced fraction */
        const g=(m,n)=>n?g(n,m%n):m, edge=p=>{ const n=Math.round(4*k), q=4*p, d=g(q,n);
          return Math.abs(100*p/k-Math.round(100*p/k))<1e-9 ? num(p/k) : '\\tfrac{'+q/d+'}{'+n/d+'}'; };
        [1,3].forEach(p=>a.note(p/k,-0.36,edge(p),{anchor:'middle',color:C.h,fs:14,tex:true,dy:(P.labelScale()-1)*50}));
      }
      return a.svg(); },
      caption:'Arraste $a$. O pulso em $[1,3]$ vai para $[1/a,\\,3/a]$. Sua altura não muda.'},
    {t:'legend', items:[['in','$x(t)$'],['h','$x(at)$']]}
  ], right:[
    {t:'eq', key:true, tex:'y(t)=x(at),\\qquad a>0', label:'Mudança de escala no tempo'},
    {t:'note', kind:'warn', head:'Dê nome ao novo sinal', html:'Escreva $y(t)=x(at)$. A equação $x(t)=x(at)$ forçaria $a=1$.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\begin{aligned}at&\\in[\\alpha,\\beta]\\\\\\alpha&\\le at\\le\\beta\\\\\\dfrac{\\alpha}{a}&\\le t\\le\\dfrac{\\beta}{a}\\end{aligned}', label:'Mapeie o suporte',
        note:'Para $a>0$, $x(at)$ é não nulo em $[\\alpha/a,\\beta/a]$. A largura é dividida por $a$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'err', head:'O tempo discreto é diferente', html:'$x[2n]$ mantém as amostras pares e descarta as ímpares. $x[n/2]$ não é definido para $n$ ímpar.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x(t)$ é não nulo só em $[2,6]$.<div class="nsep"></div>Onde $y(t)=x(2t)$ é não nulo?',
        ask:{key:'m1-scale', choices:['$[1,3]$','$[2,6]$','$[4,12]$'], answer:0,
          why:'$2\\le 2t\\le 6$ dá $1\\le t\\le 3$. A largura cai à metade.'}}]}
  ]}
]},

{ id:'m1-scale-b', module:'M1', nav:'Mudança de escala: uma melodia curta', title:'Mudança de escala no tempo: uma melodia curta', src:'pp. 3–4',
  objective:'Ouvir a mudança de escala no tempo alterar a duração e a altura de um sinal.',
  keywords:'mudanca mudança de escala no tempo melodia som velocidade altura oitava frequencia frequência x(at)',
  budget:'two figures: the tone and its time-scaled copy, each with its own sound', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Operações com sinais', src:'pp. 3–4'},
  {t:'title', text:'Mudança de Escala no Tempo: uma Melodia Curta'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=P.Axes({w:560,h:150,xr:[-0.25,4.3],yr:[-2,2],ylabel:'x(t)',pad:{l:48,r:24,t:16,b:14},xtarget:9,ytarget:3});
      waveBand(a,SND.phrase,0,4.3,C.in);
      return a.svg(); }},
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'a', label:'$a$', min:0.25, max:2.5, step:0.25, v:2, show:v=>'$'+num(v)+'$'}]},
      listen:{items:[
          {label:'Tocar $x(t)$', sound:()=>({f:SND.phrase, dur:2})},
          {label:'Tocar $x(at)$', sound:v=>({f:t=>SND.phrase(v.a*t), dur:2/v.a})}]},
      svg:v=>{
      const k=v?v.a:2;
      const a=P.Axes({w:560,h:180,xr:[-0.25,4.3],yr:[-2,2],xlabel:'t\\ (\\text{s})',ylabel:'x('+num(k)+'t)',pad:{l:48,r:24,t:16,b:34},xtarget:9,ytarget:3});
      waveBand(a,t=>SND.phrase(k*t),0,4.3,C.h);
      return a.svg(); },
      caption:'Quatro notas dedilhadas, separadas por 0.4 s. Com $a=2$ a melodia fica duas vezes mais rápida e uma oitava acima, como uma mensagem de voz em velocidade dupla.'},
    {t:'legend', items:[['in','$x(t)$'],['h','$x(at)$']]}
  ], right:[
    {t:'eq', key:true, tex:'\\sin(2\\pi f_0 t)\\;\\longrightarrow\\;\\sin(2\\pi\\,a f_0\\,t)', label:'Um tom sob $t\\to at$'},
    {t:'note', kind:'def', head:'O que se ouve',
      html:'As notas começam em $0.4k/a$ s em vez de $0.4k$ s, então a melodia dura $2/a$ s. Cada altura também é multiplicada por $a$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Por que a altura muda',
        html:'Mudar a escala do tempo por $a$ multiplica toda frequência por $a$. Com $a=2$ cada frequência dobra, o que é uma oitava acima.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'Um tom de $440$ Hz é tocado como $x(at)$ com $a=\\tfrac12$.<div class="nsep"></div>Que altura se ouve?',
        ask:{key:'m1-scale-b', choices:['$220$ Hz','$440$ Hz','$880$ Hz'], answer:0,
          why:'Mudar a escala do tempo por $a$ multiplica toda frequência por $a$: $\\tfrac12\\cdot 440=220$ Hz.'}}]}
  ]}
]},

{ id:'m1-combined', module:'M1', nav:'Transformações combinadas', title:'Combinando operações: deslocar, depois mudar a escala', src:'p. 4',
  objective:'Estabelecer a ordem correta em dois passos para x(at−b).',
  keywords:'combinacao combinação deslocar depois escala ordem x(at-b) intermediario intermediário v(t)',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Operações com sinais', src:'p. 4'},
  {t:'title', text:'Transformações Combinadas no Tempo'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[
        {k:'b', label:'(1) deslocamento $b$', min:0, max:5, step:0.25, v:5, show:v=>'$'+num(v)+'$'},
        {k:'a', label:'(2) escala $a$', min:0.25, max:3, step:0.25, v:3, show:v=>'$'+num(v)+'$'}]},
      svg:v=>{
      /* x(t) faded, v(t)=x(t-b) dashed, y(t)=x(at-b) solid. The t range starts
         at [-3,10] and widens to the right when 0<a<1 stretches y past it. */
      const b=v?v.b:5, k=v?v.a:3;
      const x=t=> t<-2?0 : t<0?1 : t<2?2 : t<4?(4-t) : 0;
      const hi=Math.max(10, Math.ceil((4+b)/k)+1);
      /* projector: more room above for the three grown names, set a line apart
         in pixels, and below for the corner fractions under the tick row */
      const LS=P.labelScale(), PJ=LS>1, top=PJ?3.6:3, ny=PJ?3.45:2.85;
      const a=P.Axes({w:560,h:380,xr:[-3,hi],yr:[PJ?-1.5:-0.85,top],xlabel:'t',ylabel:'x(t)',pad:{l:48,r:24,t:18,b:32},xtarget:hi>10?8:9,ytarget:3});
      const at=k===1?'t':num(k)+'t', arg=b>0?at+'-'+num(b):at, gap=PJ?26*LS:0;
      a.curve(x,{color:C.ink,opacity:.3,n:1200});
      a.note(hi-0.4,ny,'x(t)',{anchor:'end',color:C.ink,fs:15,tex:true});
      a.curve(t=>x(t-b),{color:C.mid,opacity:.6,dash:'6 5',n:1200});
      a.note(hi-0.4,PJ?ny:2.55,'v(t)=x(t-'+num(b)+')',{anchor:'end',color:C.mid,fs:15,tex:true,dy:gap});
      a.curve(t=>x(k*t-b),{color:C.out,width:2.6,n:1200});
      a.note(hi-0.4,PJ?ny:2.25,'y(t)=x('+arg+')',{anchor:'end',color:C.out,fs:15,tex:true,dy:2*gap});
      /* corner times (c+b)/a of y for the corners c=-2,0,2,4 of x, written as
         reduced fractions under the tick labels, each on its own guide line */
      const g=(m,n)=>n?g(n,m%n):m;
      [-2,0,2,4].forEach(c=>{ const t=(c+b)/k, p=Math.round(4*(c+b)), q=Math.round(4*k), d=Math.abs(g(p,q))||1;
        const l=q/d===1 ? String(p/d) : (p<0?'-':'')+'\\dfrac{'+Math.abs(p)/d+'}{'+q/d+'}';
        a.poly([[t,0],[t,2.2]],{color:C.out,width:.8,dash:'3 4'});
        a.note(t,PJ?-0.95:-0.68,l,{anchor:'middle',color:C.out,fs:16,tex:true,dy:PJ?30:0}); });
      return a.svg(); },
      caption:'Zero para $t<-2$, altura 1 em $[-2,0]$, altura 2 em $[0,2]$, depois uma descida reta até 0 em $t=4$. Mova $b$ para deslocar $x(t)$ para a direita; mova $a$ para mudar a escala do sinal deslocado em torno de $t=0$: $a>1$ comprime, $0<a<1$ expande, e o eixo se alarga para acompanhar. Os números verdes são os novos instantes dos vértices, $(c+b)/a$.'}
  ], right:[
    {t:'eq', key:true, tex:'\\text{(1)}\\quad v(t)=x(t-b)\\qquad\\text{(2)}\\quad y(t)=v(at)=x(at-b)',
      label:'Deslocar, depois mudar a escala', note:'Desloque primeiro por $b$. Depois mude a escala do resultado por $a$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'err', head:'A outra ordem', html:'Mudar a escala primeiro e depois deslocar por $b$ dá $x(at-ab)$. A menos que $a=1$, esse é outro sinal.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x(t)$ é o sinal desenhado aqui.<div class="nsep"></div>Esboce $x(3t-5)$.',
        ask:{key:'m1-combined', q:'Preveja primeiro: em que instante $y(t)$ assume o valor $x(0)$?',
          choices:['$t=-5/3$','$t=5/3$','$t=5$','$t=15$'], answer:1,
          why:'O valor $x(0)$ aparece onde o argumento é zero: $3t-5=0$ dá $t=5/3$.'}}]}
  ]}
]},

{ id:'m1-combined-b', module:'M1', nav:'Esboçando o resultado', title:'Esboço de $x(3t-5)$', src:'p. 4',
  objective:'Esboçar $x(3t-5)$ deslocando 5 para a direita e depois comprimindo por 3.',
  keywords:'x(3t-5) deslocar comprimir vertices vértices suporte largura verificacao verificação',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Operações com sinais', src:'p. 4'},
  {t:'title', text:'Esboço de $x(3t-5)$'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, sketch:{label:'Esboce $y(t)$ nos eixos e depois confira.'},
      frames:{labels:['$x(t)$','(1) deslocamento: $v(t)=x(t-5)$','(2) escala: $y(t)=v(3t)$']}, svg:v=>{
      /* One signal at a time: frame 0 draws x(t); frame 1 draws v(t)=x(t-5) over a
         faded x; frame 2 draws y(t)=x(3t-5) over a faded, dashed v, and x is gone.
         Before frame 2 the answer is the .sk-key group, hidden until asked for. */
      const st=v?Math.round(v.frame):0;
      const x=t=> t<-2?0 : t<0?1 : t<2?2 : t<4?(4-t) : 0;
      const a=P.Axes({w:560,h:380,xr:[-3,10],yr:[-0.3,3],xlabel:'t',ylabel:'y(t)',pad:{l:48,r:24,t:18,b:32},xtarget:9,ytarget:3});
      a.raw(`<rect class="sk-area" x="${a.x0}" y="${a.y1}" width="${a.x1-a.x0}" height="${a.y0-a.y1}" fill="none"/>`);
      const dn=P.labelScale()>1?8:0;   /* projector: the grown names clear the frame's top edge */
      if(st<2){ a.curve(x,{color:C.ink,opacity:st?.3:1,n:1200});
        a.note(9.6,2.75,'x(t)',{anchor:'end',color:C.ink,fs:15,tex:true,dy:dn}); }
      if(st>=1){ a.curve(t=>x(t-5),{color:C.mid,opacity:st>1?.45:1,dash:st>1?'6 5':null,n:1200});
        a.note(9.6,st>1?2.75:2.35,'v(t)=x(t-5)',{anchor:'end',color:C.mid,fs:15,tex:true,dy:dn}); }
      const y=()=>{ a.curve(t=>x(3*t-5),{color:C.out,width:2.6,n:1200});
        a.note(9.6,2.35,'y(t)=x(3t-5)',{anchor:'end',color:C.out,fs:15,tex:true,dy:dn});
        [1,5/3,7/3,3].forEach(b=>a.vline(b,{color:C.out,opacity:.5})); };
      if(st>=2) y(); else { a.raw('<g class="sk-key">'); y(); a.raw('</g>'); }
      return a.svg(); },
      caption:'Marque onde cai cada vértice de $x(t)$ e depois mostre a resposta. “Próximo” desloca $x$ por 5 e depois comprime por 3; cada passo esmaece o sinal anterior.'}
  ], right:[
    {t:'note', kind:'def', head:'Método', html:'Cada vértice original $c$ vai para o instante que satisfaz $3t-5=c$.<ol class="steps"><li>Leia os vértices de $x(t)$: $c=-2,0,2,4$.</li><li>Resolva $3t-5=c$ em $t$ para cada vértice.</li><li>Leve cada altura ao seu novo instante e ligue os pontos.</li></ol>'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\begin{aligned}3t-5&=c\\\\t&=\\dfrac{c+5}{3}\\\\c=-2,0,2,4&\\;\\Longrightarrow\\;t=1,\\dfrac53,\\dfrac73,3\\end{aligned}', label:'Mapeie cada vértice'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'ok', head:'Solução e verificação', html:'O suporte é $[1,3]$, então sua largura é $2=6/3$. Em $t=5/3$, $3t-5=0$, então $y(5/3)=x(0)=2$.'}]}
  ]}
]},

REAL_TRANSFORM,

{ id:'m1-lab-a', module:'M1', nav:'Laboratório {lab} · Transformações', title:'Laboratório {lab} — Laboratório de Transformações de Sinais', src:'pp. 3–4',
  objective:'Explorar x(at−b) com o suporte e os pontos críticos acompanhados ao vivo.',
  slide:true, keywords:'laboratorio laboratório transformacao transformação deslocamento escala reflexao reflexão suporte pontos criticos críticos', steps:0, blocks:[
  {t:'eyebrow', text:'Laboratório interativo', src:'pp. 3–4'},
  {t:'title', text:'Laboratório {lab} · Transformações de Sinais'},
  {t:'lab', id:'A'}
]},

{ id:'m1-code-ops', module:'M1', nav:'Código · Operações com sinais', title:'Operações com Sinais em Código', src:'pp. 3–4',
  objective:'Deslocar, refletir e mudar a escala de um sinal em MATLAB e em Python, e prever cada resultado antes de executar.',
  keywords:'codigo código matlab python programa deslocamento reflexao reflexão escala x(3t-5) executar',
  slide:true, steps:0, budget:'a code page: the program draws its own figure', blocks:[
  {t:'eyebrow', text:'Módulo 1 · Operações com sinais em código', src:'pp. 3–4'},
  {t:'title', text:'Operações com Sinais em Código'},
  {t:'raw', html:()=>CODEBANK.page('m1-code-ops')}
]},

{ id:'m1-periodic', module:'M1', nav:'Periodicidade', title:'Periodicidade', src:'p. 5',
  objective:'Definir a periodicidade em TC e TD e o período fundamental.',
  keywords:'periodico periódico aperiodico aperiódico periodo período fundamental T0 N0 omega0 frequencia frequência fundamental',
  slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Periodicidade', src:'p. 5'},
  {t:'title', text:'Periodicidade de Sinais'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const saw=t=>{const u=((t%4)+4)%4; return u/2-1;};
      const a=P.Axes({w:560,h:380,xr:[0,20],yr:[-1.4,2.05],xlabel:'t',ylabel:'x(t)',pad:{l:56,r:26,t:22,b:36},xtarget:10,ytarget:3});
      a.curve(saw,{color:C.in,n:2000});
      a.span(8,12,1.12,'T_0=4',{color:C.coral,tex:true}); a.span(8,16,1.76,'T=8',{color:C.muted,tex:true});
      return a.svg(); },
      caption:'Um período de 8 também serve, mas o período fundamental é o menor deles, $T_0=4$.'}
  ], right:[
    {t:'note', kind:'def', head:'Tempo contínuo', html:'$x(t)$ é periódico se algum $T>0$ satisfaz $x(t)=x(t+T)$ para todo $t$ real.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Aperiódico', html:'Um sinal que não é periódico é aperiódico. A igualdade tem de valer para todo $t$, não só para alguns.'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', key:true, tex:'\\omega_0=\\dfrac{2\\pi}{T_0}', label:'Frequência fundamental',
        note:'$T_0$ é o menor desses $T$. Todo múltiplo inteiro positivo de $T_0$ também é um período.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x(t)=\\cos(\\pi t/3)$.<div class="nsep"></div>Qual é seu período fundamental?',
        ask:{key:'m1-periodic', choices:['$T_0=3$','$T_0=6$','$T_0=\\pi/3$'], answer:1,
          why:'$\\omega_0=\\pi/3$, então $T_0=2\\pi/\\omega_0=6$.'}}]}
  ]}
]},

{ id:'m1-periodic-units', module:'M1', nav:'Radianos por segundo e hertz', title:'Radianos por Segundo e Hertz', src:'p. 5',
  objective:'Distinguir a frequência angular em rad/s da frequência em hertz, e converter com omega0 = 2 pi f0.',
  keywords:'hertz Hz ciclos por segundo rad/s radiano frequencia frequência angular f0 omega0 2 pi f0 unidades 1/s',
  slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Periodicidade', src:'p. 5'},
  {t:'title', text:'Radianos por Segundo e Hertz'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      /* cos(pi t): one cycle every 2 s, while the angle pi t grows by 2 pi */
      const a=P.Axes({w:560,h:380,xr:[0,4.4],yr:[-1.4,2.3],xlabel:'t\\ (\\text{s})',ylabel:'x(t)',pad:{l:56,r:40,t:22,b:36},xtarget:9,yticksOverride:[-1,0,1]});
      a.curve(t=>Math.cos(Math.PI*t),{color:C.in,n:1200});
      a.span(0,2,1.3,'T_0=2\\ \\text{s}',{color:C.coral,tex:true});
      ['0','\\pi','2\\pi','3\\pi','4\\pi'].forEach((s,k)=>a.note(k,1.95,s,{anchor:'middle',color:C.h,fs:15,tex:true}));
      a.note(4.4,1.62,'\\omega_0 t\\ (\\text{rad})',{anchor:'end',color:C.h,fs:14,tex:true,dy:(P.labelScale()-1)*30});
      return a.svg(); },
      caption:'$x(t)=\\cos(\\pi t)$. Em um período, $T_0=2$ s, o ângulo $\\omega_0 t$ cresce $2\\pi$ rad. Logo $f_0=0.5$ Hz e $\\omega_0=\\pi$ rad/s.'}
  ], right:[
    {t:'note', kind:'def', head:'Frequência em hertz', html:'$f_0=1/T_0$ conta ciclos completos por segundo. Sua unidade é $1/\\text{s}$, chamada hertz (Hz).'},
    {t:'reveal', at:1, items:[
      {t:'eq', key:true, tex:'\\omega_0=2\\pi f_0=\\dfrac{2\\pi}{T_0}', label:'Frequência angular',
        note:'$\\omega_0$ conta radianos por segundo. Um ciclo tem $2\\pi$ rad, então $\\omega_0$ é $2\\pi$ vezes $f_0$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'warn', head:'Escreva sempre a unidade', html:'<div class="cmp"><div><span class="cmp-h">Hz</span>Ciclos por segundo. Usado para $f$.</div><div><span class="cmp-h">rad/s</span>Radianos por segundo. Usado para $\\omega$.</div></div><div class="nsep"></div>O radiano não tem dimensão física, então as duas se reduzem a $1/\\text{s}$. Só o nome da unidade revela o fator $2\\pi$.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x(t)=\\cos(100\\pi t)$, com $t$ em segundos.<div class="nsep"></div>Qual é sua frequência $f_0$?',
        ask:{key:'m1-periodic-units', choices:['$f_0=50$ Hz','$f_0=100$ Hz','$f_0=100\\pi$ Hz'], answer:0,
          why:'$\\omega_0=100\\pi$ rad/s, então $f_0=\\omega_0/2\\pi=50$ Hz.'}}]}
  ]}
]},

{ id:'m1-periodic-b', module:'M1', nav:'Período em tempo discreto', title:'Um Período em Tempo Discreto', src:'p. 5',
  objective:'Enunciar o período em tempo discreto e a frequência fundamental.',
  keywords:'periodico periódico N0 inteiro frequencia frequência fundamental',
  slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Periodicidade', src:'p. 5'},
  {t:'title', text:'Um Período em Tempo Discreto'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const f=n=>{const u=((n%8)+8)%8; return [1,3,5,3,1,0,-1,0][u];};
      const a=P.Axes({w:560,h:460,xr:[-16,16],yr:[-1.8,7],xlabel:'n',ylabel:'y[n]',pad:{l:56,r:26,t:22,b:100},xtarget:9,ytarget:4});
      a.stem(disc(f,-16,16),{color:C.mid});
      a.span(0,8,5.4,'N_0=8',{color:C.coral,tex:true});
      /* sticky notes below the plot: the period is an integer; N0 is the smallest one */
      const sticky=(x,y,w,rot,tex)=>{
        const nx=a.sx(x), ny=a.sy(y);
        a.raw(`<g transform="rotate(${rot} ${nx} ${ny})" style="--fig-halo:#F3DC7A">
          <rect x="${nx-w/2+4}" y="${ny-26}" width="${w}" height="56" rx="2" fill="rgba(0,0,0,.28)"/>
          <rect x="${nx-w/2}" y="${ny-30}" width="${w}" height="56" rx="2" fill="#F3DC7A"/>
          <ellipse cx="${nx+3}" cy="${ny-25}" rx="6" ry="3" fill="rgba(0,0,0,.3)"/>
          <circle cx="${nx}" cy="${ny-29}" r="7" fill="#D13B3B"/>
          <circle cx="${nx-2.2}" cy="${ny-31.2}" r="2.2" fill="rgba(255,255,255,.55)"/>`);
        a.note(x,y,tex,{anchor:'middle',color:'#232B33',fs:15,tex:true,dx:-2,dy:P.labelScale()>1?9:4});
        a.raw('</g>'); };
      sticky(-8,-3.2,210,0,'N\\text{ deve ser inteiro}');
      sticky(8,-3.2,210,0,'N_0=\\text{menor }N>0');
      return a.svg(); },
      caption:'Períodos $N=8,16,24,\\dots$; o período fundamental é $N_0=8$.'}
  ], right:[
    {t:'note', kind:'def', head:'Tempo discreto', html:'$x[n]$ é periódico se algum inteiro $N>0$ satisfaz $x[n]=x[n+N]$ para todo inteiro $n$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'warn', head:'O período é inteiro', html:'A sequência só existe em índices inteiros. Um valor como 3.5 amostras não pode ser um período.'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', key:true, tex:'\\omega_0=\\dfrac{2\\pi}{N_0}', label:'Frequência fundamental',
        note:'$N_0$ é o menor desses inteiros positivos.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x[n]=(-1)^{n}$.<div class="nsep"></div>Qual é seu período fundamental?',
        ask:{key:'m1-periodic-b', choices:['$N_0=1$','$N_0=2$','Não é periódico'], answer:1,
          why:'$(-1)^{n+2}=(-1)^{n}$ para todo $n$, mas $(-1)^{n+1}=-(-1)^{n}$, então $N=1$ falha.'}}]}
  ]}
]},

{ id:'m1-periodic-c', module:'M1', nav:'Uma repetição que falha uma vez', title:'Uma Forma que se Repete mas Não É Periódica', src:'p. 5',
  objective:'Mostrar que um único traço que não se repete torna um sinal aperiódico.',
  keywords:'aperiodico aperiódico salto descontinuidade por partes seno cosseno todo traco traço se repete',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Periodicidade', src:'p. 5'},
  {t:'title', text:'Uma Forma que se Repete mas Não É Periódica'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'T', label:'deslocamento $T$', min:0, max:4, step:0.1, v:2, show:v=>'$T='+num(v)+'$'}]},
      svg:v=>{
      /* x(t) and the copy x(t+T). Each side lines up for T = 2, 4, but the
         copy carries its jump to t = -T, where x(t) has none. */
      const T=v?v.T:2, x=t=>t<0?Math.sin(Math.PI*t):Math.cos(Math.PI*t);
      const a=P.Axes({w:560,h:380,xr:[-4,4],yr:[-1.4,2.3],xlabel:'t',ylabel:'x(t)',pad:{l:52,r:26,t:22,b:36},xtarget:9,ytarget:3});
      a.curve(x,{color:C.in,n:1600});
      a.curve(t=>x(t+T),{color:C.out,dash:'7 5',n:1600});
      a.point(0,1,{color:C.coral});
      a.note(0.18,1.42,'\\text{salto em }t=0',{anchor:'start',color:C.coral,fs:14,tex:true});
      return a.svg(); },
      caption:'Arraste $T$ para deslocar o sinal inteiro. Com $T=2$ os dois lados se alinham, mas a cópia tem seu salto em $t=-2$, onde $x(t)$ não tem nenhum. Nenhum $T$ faz os dois gráficos coincidirem em toda parte.'},
    {t:'legend', items:[['in','$x(t)$'],['out','$x(t+T)$',true]]}
  ], right:[
    {t:'note', kind:'def', head:'Teste o sinal inteiro', html:'Desloque o gráfico inteiro por $T$. O sinal é periódico só se o gráfico deslocado coincide com o original em todo $t$, inclusive na junção.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\begin{aligned}x(-0.5+2)&=x(1.5)=\\cos(1.5\\pi)=0\\\\x(-0.5)&=\\sin(-0.5\\pi)=-1\\end{aligned}', label:'Um deslocamento de 2 falha',
        note:'Para $t$ grande só um múltiplo de 2 pode servir, e todo múltiplo de 2 falha em $t=-0.5$ do mesmo modo.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$$y(t)=\\begin{cases}\\cos(\\pi t), & t\\ge 0\\\\0, & t<0\\end{cases}$$<div class="nsep"></div>$y(t)$ é periódico?',
        ask:{key:'m1-periodic-c', choices:['Sim, $T_0=2$','Não'], answer:1,
          why:'$y(t)=0$ para todo $t<0$, então um período forçaria a parte em cosseno a ser zero também; $y(-1)=0$, mas $y(1)=-1$.'}}]}
  ]}
]},

{ id:'m1-periodic-sum', module:'M1', nav:'Período de uma soma', title:'O Período de uma Soma', src:'p. 5',
  objective:'Achar o período fundamental de uma soma de dois sinais periódicos pelo mínimo múltiplo comum, e dizer quando ele não existe.',
  keywords:'soma de sinais periodicos periódicos minimo mínimo multiplo múltiplo comum mmc razao razão racional irracional aperiodico aperiódico periodo período fundamental',
  slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Periodicidade', src:'p. 5'},
  {t:'title', text:'O Período de uma Soma'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'T', label:'$T$', min:0.5, max:24, step:0.5, v:12, show:v=>'$'+num(v)+'$'}]},
      svg:v=>{
      /* the dashed copy is x(t+T); it lies on x(t) only for T = 12, 24 */
      const T=v?v.T:12, x=t=>Math.cos(2*Math.PI*t/3)+Math.sin(Math.PI*t/2);
      const a=P.Axes({w:560,h:380,xr:[0,24],yr:[-2.3,3.7],xlabel:'t',ylabel:'x(t)',pad:{l:52,r:26,t:22,b:36},xtarget:9,ytarget:3});
      a.curve(x,{color:C.in,n:2400});
      a.curve(t=>x(t+T),{color:C.mid,dash:'7 5',n:2400});
      a.vline(12,{color:C.coral,dash:'4 4'});
      a.span(0,12,2.35,'T_0=12',{color:C.coral,tex:true});
      return a.svg(); },
      caption:'$x(t)=\\cos\\bigl(\\tfrac{2\\pi t}{3}\\bigr)+\\sin\\bigl(\\tfrac{\\pi t}{2}\\bigr)$. Arraste $T$: a cópia tracejada $x(t+T)$ coincide com $x(t)$ só quando $T$ é múltiplo de $12$.'},
    {t:'legend', items:[['in','$x(t)$'],['mid','$x(t+T)$',true]]}
  ], right:[
    {t:'eq', tex:'\\begin{gathered}T=k\\,T_1=m\\,T_2\\quad\\Rightarrow\\quad\\frac{T_1}{T_2}=\\frac{m}{k}\\\\[6pt]\\operatorname{lcm}\\Bigl(\\frac45,\\frac34\\Bigr)=\\operatorname{lcm}\\Bigl(\\frac{16}{20},\\frac{15}{20}\\Bigr)=\\frac{\\operatorname{lcm}(16,15)}{20}=\\frac{240}{20}=12\\end{gathered}', label:'Um período comum',
      note:'A soma se repete quando as duas partes se repetem juntas, com inteiros $k,m\\ge1$; logo $T_1/T_2$ deve ser racional e $T_0=\\operatorname{lcm}(T_1,T_2)$ quando nenhum termo se cancela. Para períodos fracionários, escreva os dois primeiro sobre um denominador comum, como na segunda linha.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\begin{aligned}T_1&=\\frac{2\\pi}{2\\pi/3}=3,\\qquad T_2=\\frac{2\\pi}{\\pi/2}=4\\\\T_0&=\\operatorname{lcm}(3,4)=3\\cdot4=12\\end{aligned}', label:'Para o sinal à esquerda',
        note:'$3$ e $4=2^2$ não têm fator primo comum, então o mínimo múltiplo comum é o produto: quatro períodos do cosseno e três do seno.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'warn', head:'Quando não existe período', html:'<div class="cmp"><div><span class="cmp-h">Tempo contínuo</span>$\\cos t+\\cos(\\sqrt2\\,t)$ é aperiódico: $T_1/T_2=\\sqrt2$ é irracional.</div><div><span class="cmp-h">Tempo discreto</span>Uma soma de sequências periódicas é sempre periódica, porque $N_1$ e $N_2$ são inteiros.</div></div>'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x(t)=\\cos(4t)+\\cos(6t)$.<div class="nsep"></div>Qual é seu período fundamental?',
        ask:{key:'m1-periodic-sum', choices:['$\\pi$','$\\pi/2$','$2\\pi$'], answer:0,
          why:'$T_1=\\pi/2$ e $T_2=\\pi/3$, e o menor múltiplo comum é $\\pi=2T_1=3T_2$.'}}]}
  ]}
]},

{ id:'m1-evenodd', module:'M1', nav:'Par e ímpar', title:'Partes par e ímpar', src:'pp. 5–6',
  objective:'Definir par/ímpar e a decomposição única.',
  keywords:'par impar ímpar decomposicao decomposição Ev Od simetria x(0)=0',
  budget:'two figures: an even and an odd signal side by side, one card each', slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Simetria', src:'pp. 5–6'},
  {t:'title', text:'Decomposição em Partes Par e Ímpar'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, svg:()=>{
      const a=P.Axes({w:560,h:218,xr:[-1,1],yr:[-1.15,1.15],xlabel:'t',ylabel:'x(t)',pad:{l:44,r:20,t:20,b:34},xtarget:3,ytarget:3});
      a.curve(t=>t*t,{color:C.in}); a.vline(0,{color:C.err,dash:'5 4',width:1.6,opacity:1});
      a.poly([[-0.7,0.49],[0.7,0.49]],{color:C.err,dash:'4 4',width:1.2});
      a.point(-0.7,0.49,{color:C.in}); a.point(0.7,0.49,{color:C.in});
      a.note(0.04,-0.84,'eixo de simetria',{color:C.err,fs:13});
      return a.svg(); },
      caption:'$t^2$ é par: o gráfico é sua própria imagem espelhada em relação ao eixo $t=0$.'},
    {t:'fig', frame:true, svg:()=>{
      const a=P.Axes(XLOW({w:560,h:P.labelScale()>1?262:218,xr:[-1,1],yr:[-1.15,1.15],xlabel:'t',ylabel:'x(t)',pad:{l:44,r:20,t:20,b:34},xtarget:3,ytarget:3}));
      a.curve(t=>t*t*t,{color:C.mid});
      a.poly([[-0.8,-0.512],[0.8,0.512]],{color:C.err,dash:'4 4',width:1.2});
      a.point(-0.8,-0.512,{color:C.mid}); a.point(0.8,0.512,{color:C.mid}); a.point(0,0,{color:C.err});
      a.note(0.06,-0.84,'centro de simetria: a origem',{color:C.err,fs:13});
      return a.svg(); },
      caption:'$t^3$ é ímpar: meia-volta em torno da origem leva o gráfico nele mesmo, então $x(0)=0$.'}
  ], right:[
    {t:'note', kind:'def', head:'Sinal par', html:'$x(t)=x(-t)$ para todo $t$. Em tempo discreto, $x[n]=x[-n]$.'},
    {t:'note', kind:'def', head:'Sinal ímpar', html:'$x(t)=-x(-t)$ para todo $t$. Em tempo discreto, $x[n]=-x[-n]$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'warn', head:'Verifique a origem', html:'Um sinal ímpar satisfaz $x(0)=-x(0)$, então $x(0)=0$. Um sinal com $x(0)\\neq 0$ não é ímpar.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x(t)=t\\sin t$.<div class="nsep"></div>$x(t)$ é par, ímpar ou nenhum dos dois?',
        ask:{key:'m1-evenodd', choices:['Par','Ímpar','Nenhum'], answer:0,
          why:'$x(-t)=(-t)\\sin(-t)=t\\sin t=x(t)$.'}}]}
  ]}
]},

{ id:'m1-evenodd-quiz', module:'M1', nav:'Par ou ímpar? · teste', title:'Par, ímpar ou nenhum dos dois', src:'pp. 5–6',
  objective:'Classificar quatro sinais como pares, ímpares ou nenhum dos dois a partir dos gráficos.',
  keywords:'teste quiz par impar ímpar nenhum simetria classificar grafico gráfico',
  budget:'Four graph cards, each with a three-way prediction.',
  slide:true, steps:0, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Verificação rápida', src:'pp. 5–6'},
  {t:'title', text:'Par, Ímpar ou Nenhum dos Dois?'},
  {t:'grid', cols:4, gap:'24px 22px', style:'flex:1;padding-bottom:8px', items:[
    [{t:'fig', frame:true, svg:()=>{
      const a=P.Axes({w:360,h:360,xr:[-2,2],yr:[-1.3,1.3],xlabel:'t',ylabel:'x_1(t)',pad:{l:40,r:18,t:20,b:34},xtarget:5,ytarget:3});
      a.curve(t=>Math.cos(Math.PI*t),{color:C.in}); return a.svg(); }},
     {t:'note', kind:'def', head:'Sinal 1', html:'$x_1(t)=\\cos(\\pi t)$ é',
      ask:{key:'m1-eo-q1', choices:['Par','Ímpar','Nenhum'], answer:0,
        why:'$\\cos(-\\pi t)=\\cos(\\pi t)$: o gráfico se espelha em relação a $t=0$.'}}],
    [{t:'fig', frame:true, svg:()=>{
      const a=P.Axes({w:360,h:360,xr:[-2,2],yr:[-1.3,1.3],xlabel:'t',ylabel:'x_2(t)',pad:{l:40,r:18,t:20,b:34},xtarget:5,ytarget:3});
      a.curve(t=>Math.sin(Math.PI*t),{color:C.in}); return a.svg(); }},
     {t:'note', kind:'def', head:'Sinal 2', html:'$x_2(t)=\\sin(\\pi t)$ é',
      ask:{key:'m1-eo-q2', choices:['Par','Ímpar','Nenhum'], answer:1,
        why:'$\\sin(-\\pi t)=-\\sin(\\pi t)$: meia-volta em torno da origem leva o gráfico nele mesmo.'}}],
    [{t:'fig', frame:true, svg:()=>{
      const a=P.Axes({w:360,h:360,xr:[-2,2],yr:[-0.3,1.3],xlabel:'t',ylabel:'x_3(t)',pad:{l:40,r:18,t:20,b:34},xtarget:5,ytarget:2});
      a.curve(t=>t<0?0:Math.exp(-2*t),{color:C.in,n:1200}); return a.svg(); }},
     {t:'note', kind:'def', head:'Sinal 3', html:'$x_3(t)=e^{-2t}u(t)$ é',
      ask:{key:'m1-eo-q3', choices:['Par','Ímpar','Nenhum'], answer:2,
        why:'$x_3(-1)=0$, mas $x_3(1)=e^{-2}$, então não é par; $x_3(0)=1\\neq0$, então não é ímpar.'}}],
    [{t:'fig', frame:true, svg:()=>{
      const a=P.Axes({w:360,h:360,xr:[-4,4],yr:[-3.6,3.6],xlabel:'n',ylabel:'x_4[n]',pad:{l:40,r:18,t:20,b:34},xtarget:9,ytarget:3});
      a.stem(disc(n=>Math.abs(n)<=3?n:0,-4,4),{color:C.in}); return a.svg(); }},
     {t:'note', kind:'def', head:'Sinal 4', html:'$x_4[n]=n$ para $|n|\\le 3$, e 0 fora disso, é',
      ask:{key:'m1-eo-q4', choices:['Par','Ímpar','Nenhum'], answer:1,
        why:'$x_4[-n]=-x_4[n]$ em todo $n$, e $x_4[0]=0$.'}}]
  ]}
]},

{ id:'m1-evenodd-b', module:'M1', nav:'Decomposição par–ímpar', title:'Partes Par e Ímpar', src:'pp. 5–6',
  objective:'Separar um sinal em suas partes par e ímpar.',
  keywords:'parte par parte impar ímpar decomposicao decomposição Ev Od',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Simetria', src:'pp. 5–6'},
  {t:'title', text:'Partes Par e Ímpar'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, svg:()=>{
      const x=t=>(t>0&&t<1)?1:0;
      const rows=[
        [t=>x(t),'x(t)',C.h],
        [t=>0.5*(x(t)+x(-t)),'\\Ev\\{x(t)\\}',C.in],
        [t=>0.5*(x(t)-x(-t)),'\\Od\\{x(t)\\}',C.mid]];
      return rows.map(function(r,i){
        const odd=i===2;
        const a=P.Axes({w:560,h:odd?190:140,xr:[-2,2],yr:odd?[-1.4,1.0]:[-0.25,1.45],xlabel:'t',ylabel:r[1],
          xnameRight:22,xnameDrop:odd?44:40,pad:{l:52,r:24,t:26,b:24},xticksOverride:[-2,-1,1,2],
          yticksOverride:odd?[-0.5,0.5]:[0.5,1],xtickfmt:v=>odd?'':String(v),ytickfmt:()=>''});
        if(i===0) a.curve(t=>x(-t),{color:C.muted,dash:'4 4',n:1600});
        if(i>0){ const sg=odd?-1:1;
          a.area(t=>0.5,0,1,{color:C.h+'40'});
          a.area(t=>0.5*sg,-1,0,{color:C.muted+'40'});
          a.note(0.5,odd?0.72:0.8,'\\tfrac12\\,x(t)',{anchor:'middle',color:C.h,fs:14,tex:true});
          a.note(odd?-0.55:-0.5,odd?-1.08:0.8,(odd?'-':'')+'\\tfrac12\\,x(-t)',{anchor:'middle',color:C.muted,fs:14,tex:true,dy:odd?(P.labelScale()-1)*16:0}); }
        a.curve(r[0],{color:r[2],width:2.6,n:1600});
        if(i===0){ a.note(-0.5,1.25,'x(-t)',{anchor:'middle',color:C.muted,fs:13,tex:true});
          a.note(1.08,1,'1',{anchor:'start',color:r[2],fs:14,tex:true}); }
        return a.svg(); }).join(''); },
      caption:'Um pulso unitário em $0<t<1$ e seu espelho $x(-t)$ (tracejado). Os blocos sombreados são as duas metades: $\\tfrac12 x(t)$ à direita e $\\tfrac12 x(-t)$ à esquerda. A parte par as soma; a parte ímpar subtrai o espelho, então o bloco da esquerda vai para baixo do eixo. Somar a segunda e a terceira linhas devolve a primeira em todo $t$.'},
    {t:'legend', items:[['h','$x(t)$'],['in','$\\Ev\\{x(t)\\}$'],['mid','$\\Od\\{x(t)\\}$']]}
  ], right:[
    {t:'eq', tex:'\\Ev\\{x(t)\\}=\\tfrac12 x(t)+\\tfrac12 x(-t)', label:'Parte par'},
    {t:'eq', tex:'\\Od\\{x(t)\\}=\\tfrac12 x(t)-\\tfrac12 x(-t)', label:'Parte ímpar'},
    {t:'reveal', at:1, items:[
      {t:'eq', key:true, tex:'\\begin{aligned}\\Ev\\{x(t)\\}+\\Od\\{x(t)\\}&=\\tfrac12[x(t)+x(-t)]+\\tfrac12[x(t)-x(-t)]\\\\&=\\tfrac12[2x(t)]\\\\&=x(t)\\end{aligned}', label:'Decomposição',
        note:'Os termos em $x(-t)$ se cancelam. A mesma construção vale para $x[n]$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x(t)=t+1$.<div class="nsep"></div>Quanto vale $\\Od\\{x(t)\\}$?',
        ask:{key:'m1-evenodd-b', choices:['$t$','$1$','$t+1$'], answer:0,
          why:'$\\tfrac12(t+1)-\\tfrac12(-t+1)=t$.'}}]}
  ]}
]},

REAL_PERIODIC,

{ id:'m1-lab-k', module:'M1', nav:'Laboratório {lab} · Par e ímpar', title:'Laboratório {lab} — Partes Par e Ímpar', src:'pp. 5–6',
  objective:'Construir as partes par e ímpar de um sinal deslocado e ler sua simetria a partir delas.',
  slide:true, keywords:'laboratorio laboratório partes par impar ímpar decomposicao decomposição simetria deslocamento origem', steps:0, blocks:[
  {t:'eyebrow', text:'Laboratório interativo', src:'pp. 5–6'},
  {t:'title', text:'Laboratório {lab} · Partes Par e Ímpar'},
  {t:'lede', text:'Desloque o sinal. Suas partes par e ímpar vêm de $x(t)$ e $x(-t)$, não da aparência do gráfico.'},
  {t:'lab', id:'K'}
]},

{ id:'m1-code-periodic', module:'M1', nav:'Código · Periodicidade e simetria', title:'Periodicidade e Simetria em Código', src:'pp. 5–6',
  objective:'Achar um período e separar um sinal em partes par e ímpar em MATLAB e em Python.',
  keywords:'codigo código matlab python programa periodo período partes par impar ímpar executar',
  slide:true, steps:0, budget:'a code page: the program draws its own figure', blocks:[
  {t:'eyebrow', text:'Módulo 1 · Periodicidade e simetria em código', src:'pp. 5–6'},
  {t:'title', text:'Periodicidade e Simetria em Código'},
  {t:'raw', html:()=>CODEBANK.page('m1-code-periodic')}
]},

{ id:'m1-dt-impulse', module:'M1', nav:'Impulso em TD', title:'O impulso em tempo discreto', src:'p. 6',
  objective:'Definir o impulso unitário em tempo discreto δ[n].',
  keywords:'delta[n] impulso unitario unitário tempo discreto sequencia sequência',
  slide:true, steps:1, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Impulso e degrau', src:'p. 6'},
  {t:'title', text:'Impulso Unitário em Tempo Discreto'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=P.Axes({w:560,h:380,xr:[-3,5],yr:[-0.25,1.35],xlabel:'n',ylabel:'\\delta[n]',pad:{l:48,r:24,t:20,b:34},xtarget:9,ytarget:2});
      a.stem(disc(n=>n===0?1:0,-3,5),{color:C.in,showZero:false});
      a.note(4.6,1.15,'\\delta[n]',{anchor:'end',color:C.in,fs:16,tex:true});
      return a.svg(); },
      caption:'O impulso em tempo discreto é a sequência que vale 1 em $n=0$ e 0 nos demais pontos.'}
  ], right:[
    {t:'eq', tex:'\\delta[n]=\\begin{cases}1,&n=0\\\\0,&\\text{caso contrário}\\end{cases}', label:'Impulso unitário',
      note:'Uma sequência comum. Nada aqui é infinito.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x[n]=\\delta[n-3]$.<div class="nsep"></div>Em que $n$ o valor $x[n]$ é não nulo?',
        ask:{key:'m1-dt-impulse', choices:['$n=-3$','$n=0$','$n=3$'], answer:2,
          why:'$\\delta[n-3]=1$ só onde $n-3=0$, isto é, em $n=3$.'}}]}
  ]}
]},

{ id:'m1-dt-step', module:'M1', nav:'Degrau em TD', title:'O degrau em tempo discreto', src:'p. 6',
  objective:'Definir o degrau unitário em tempo discreto u[n].',
  keywords:'u[n] degrau unitario unitário tempo discreto sequencia sequência',
  slide:true, steps:1, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Impulso e degrau', src:'p. 6'},
  {t:'title', text:'Degrau Unitário em Tempo Discreto'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$u[n]$','$\\delta[n]$','$\\delta[n]+\\delta[n-1]$',
        '$\\delta[n]+\\cdots+\\delta[n-2]$','$\\delta[n]+\\cdots+\\delta[n-3]$',
        '$\\delta[n]+\\cdots+\\delta[n-4]$','$\\delta[n]+\\cdots+\\delta[n-5]$']},
      svg:v=>{
      const a=P.Axes({w:560,h:380,xr:[-3,5],yr:[-0.25,1.45],xlabel:'n',pad:{l:48,r:24,t:20,b:34},xtarget:9,ytarget:2});
      /* Frame 0 is the printed step. Going to frame 1 lowers every sample but
         n=0, which is delta[n]; from there delta[n-m] rises while the frame
         runs from m to m+1 and keeps the impulse colour until the next one
         starts. Frame 6 is the step again. */
      const k=v?v.frame:0, done=k<=1e-9||k>=6-1e-9;
      const cur=done?-1:k<=1?0:Math.ceil(k-1e-9)-1;
      a.stem(disc(()=>0,-3,5),{color:C.h,showZero:false});
      for(let m=0;m<=5;m++){
        const f=m===0?1:k<=1?1-k:Math.max(0,Math.min(1,k-m));
        if(f<=0) continue;
        a.stem([[m,f]],{color:m===cur?C.in:C.h});
      }
      if(cur>=0) a.note(cur<5?cur:5.2,1.26,cur?'\\delta[n-'+cur+']':'\\delta[n]',{anchor:cur<5?'middle':'end',color:C.in,fs:15,tex:true});
      if(done) a.note(4.6,1.2,'u[n]',{anchor:'end',color:C.h,fs:16,tex:true});
      return a.svg(); },
      caption:'O degrau em tempo discreto vale 1 de $n=0$ em diante e 0 antes disso. Avance pelos quadros para construí-lo um impulso deslocado de cada vez.'},
    {t:'legend', items:[['h','$u[n]$'],['in','$\\delta[n-m]$']], at:'tl'}
  ], right:[
    {t:'eq', tex:'u[n]=\\begin{cases}1,&n\\ge 0\\\\0,&\\text{caso contrário}\\end{cases}', label:'Degrau unitário',
      note:'A amostra em $n=0$ está incluída: $u[0]=1$.'},
    {t:'eq', tex:'u[n]=\\delta[n]+\\delta[n-1]+\\delta[n-2]+\\cdots', label:'Uma soma de impulsos',
      note:'Cada impulso deslocado $\\delta[n-m]$ coloca uma amostra unitária em $n=m$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x[n]=u[n-2]$.<div class="nsep"></div>Quanto vale $x[2]$?',
        ask:{key:'m1-dt-step', choices:['$x[2]=0$','$x[2]=1$'], answer:1,
          why:'$x[2]=u[0]$, e o degrau inclui sua primeira amostra: $u[0]=1$.'}}]}
  ]}
]},

{ id:'m1-dt-impulse-b', module:'M1', nav:'Primeira diferença', title:'Diferença e Soma Cumulativa', src:'p. 6',
  objective:'Relacionar o degrau e o impulso em tempo discreto por uma diferença e uma soma.',
  keywords:'primeira diferenca diferença soma cumulativa u[n] delta[n]',
  slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Impulso e degrau', src:'p. 6'},
  {t:'title', text:'Diferença e Soma Cumulativa'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$u[n]$ e $-u[n-1]$','cancela $n=1$','cancela até $n=2$','cancela até $n=3$',
        'cancela até $n=4$','sobra $n=0$: $\\delta[n]$']},
      svg:v=>{
      const a=P.Axes({w:560,h:380,xr:[-3,5],yr:[-1.35,1.35],xlabel:'n',ylabel:'\\text{amplitude}',pad:{l:48,r:24,t:20,b:34},xtarget:9,ytarget:3});
      /* The frames collapse the pairs u[n], -u[n-1] onto the axis one index at
         a time. Pair n shrinks while the frame runs from n-1 to n; once every
         pair is gone the sample left at n=0 is marked as delta[n]. Frame 0 is
         the printed figure. */
      const k=v?v.frame:0, done=k>=5-1e-9;
      a.stem(disc(n=>n>=0&&n<1?1:0,-3,0),{color:done?C.out:C.h,width:done?2.6:undefined});
      a.stem(disc(()=>0,-3,0),{color:C.mid});
      for(let n=1;n<=5;n++){
        const f=Math.max(0,Math.min(1,n-k));
        if(f>0){ a.stem([[n,f]],{color:C.h}); a.stem([[n,-f]],{color:C.mid}); }
        else a.raw(`<circle cx="${a.sx(n).toFixed(2)}" cy="${a.sy(0).toFixed(2)}" r="4.2" fill="none" stroke="${C.muted}" stroke-width="1.6"/>`);
      }
      if(done) a.note(0.25,1.15,'\\delta[n]',{color:C.out,fs:16,tex:true});
      else {
        a.note(4.6,1.15,'u[n]',{anchor:'end',color:C.h,fs:15,tex:true});
        a.note(-2.85,-1.1,'-u[n-1]',{color:C.mid,fs:15,tex:true});
      }
      return a.svg(); },
      caption:'As duas sequências se cancelam para todo $n\\ge1$. Só $n=0$ sobrevive, e dá $\\delta[n]$.'},
    {t:'legend', items:[['h','$u[n]$'],['mid','$-u[n-1]$']], at:'tl'}
  ], right:[
    {t:'eq', key:true, side:true, tex:'\\delta[n]=u[n]-u[n-1]', label:'Primeira diferença',
      note:'O atraso cancela a parte plana do degrau e deixa uma amostra.'},
    {t:'reveal', at:1, items:[
      {t:'eq', key:true, tex:'u[n]=\\sum_{k=0}^{\\infty}\\delta[n-k]', label:'Soma cumulativa'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Uma operação inverte a outra', html:'A primeira diferença desfaz a soma cumulativa. A soma cumulativa desfaz a primeira diferença. São as formas em tempo discreto da derivação e da integração.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x[n]=u[n]-u[n-3]$.<div class="nsep"></div>Quantas amostras de $x[n]$ são não nulas?',
        ask:{key:'m1-dt-impulse-b', choices:['$1$','$2$','$3$'], answer:2,
          why:'O degrau atrasado cancela o degrau de $n=3$ em diante, então restam $n=0,1,2$.'}}]}
  ]}
]},

{ id:'m1-dt-step-rep', module:'M1', nav:'Degrau como impulsos ponderados', title:'O degrau como soma de impulsos ponderados', src:'p. 6',
  objective:'Ler u[n] como uma soma de impulsos deslocados ponderados por suas próprias amostras.',
  keywords:'representacao representação u[n] soma u[k] delta[n-k] impulsos ponderados deslocados',
  slide:true, steps:1, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Impulso e degrau', src:'p. 6'},
  {t:'title', text:'O Degrau como Impulsos Ponderados'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$u[n]$','$k=-2$: $u[-2]\\,\\delta[n+2]=0$','$k=-1$: $u[-1]\\,\\delta[n+1]=0$',
        '$k=0$: $u[0]\\,\\delta[n]$','$k=1$: $u[1]\\,\\delta[n-1]$','$k=2$: $u[2]\\,\\delta[n-2]$',
        '$k=3$: $u[3]\\,\\delta[n-3]$','$k=4$: $u[4]\\,\\delta[n-4]$','$\\sum_k u[k]\\,\\delta[n-k]=u[n]$']},
      svg:v=>{
      const a=P.Axes({w:560,h:380,xr:[-3,5],yr:[-0.25,1.45],xlabel:'n',ylabel:'\\text{amplitude}',pad:{l:48,r:24,t:20,b:34},xtarget:9,ytarget:2});
      /* Frame 0 and the last frame show u[n]. In between, frame i adds the
         term k=i-3: an impulse at n=k scaled by u[k]. For k<0 the weight is
         0, so the term is marked by an open circle on the axis and adds
         nothing; for k>=0 it rises to 1 while the frame runs from i-1 to i. */
      const k=v?v.frame:0, last=8, done=k<=1e-9||k>=last-1e-9;
      const c=Math.ceil(k-1e-9)-3, cur=done||c>4?null:c;
      a.stem(disc(()=>0,-3,5),{color:C.h,showZero:false});
      for(let m=-2;m<=4;m++){
        const f=done?1:Math.max(0,Math.min(1,k-(m+2)));
        if(f<=0) continue;
        const w=m>=0?1:0, col=m===cur?C.in:C.h;
        if(w) a.stem([[m,f]],{color:col});
        else if(m===cur) a.raw(`<circle cx="${a.sx(m).toFixed(2)}" cy="${a.sy(0).toFixed(2)}" r="5" fill="none" stroke="${C.in}" stroke-width="2" opacity="${f.toFixed(3)}"/>`);
      }
      const f5=done?1:Math.max(0,Math.min(1,k-7));
      if(f5>0) a.stem([[5,f5]],{color:C.h});
      if(cur!=null){
        const lab=cur===0?'u[0]\\,\\delta[n]':cur<0?'u['+cur+']\\,\\delta[n+'+(-cur)+']=0':'u['+cur+']\\,\\delta[n-'+cur+']';
        a.note(cur<3?cur:3.2,cur<0?0.32:1.26,lab,{anchor:cur<3?'middle':'end',color:C.in,fs:15,tex:true});
      }
      if(done||c>4) a.note(4.6,1.26,'u[n]',{anchor:'end',color:C.h,fs:16,tex:true});
      return a.svg(); },
      caption:'Cada termo é um impulso em $n=k$ multiplicado pela amostra $u[k]$. Termos com $k<0$ têm peso 0; termos com $k\\ge0$ somam uma amostra unitária.'},
    {t:'legend', items:[['h','$u[n]$'],['in','$u[k]\\,\\delta[n-k]$']], at:'tl'}
  ], right:[
    {t:'eq', key:true, tex:'u[n]=\\sum_{k=-\\infty}^{\\infty}u[k]\\,\\delta[n-k]', label:'Representação',
      note:'Cada impulso deslocado coloca uma amostra no seu índice.'},
    {t:'eq', tex:'u[k]\\,\\delta[n-k]=\\begin{cases}\\delta[n-k],&k\\ge0\\\\0,&k<0\\end{cases}', label:'Um termo',
      note:'Os pesos $u[k]$ anulam todo termo com $k<0$, então só restam os termos com $k\\ge0$. Essa é a soma cumulativa do slide anterior.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x[n]=2\\delta[n]+\\delta[n-1]$.<div class="nsep"></div>Quanto vale $x[1]$?',
        ask:{key:'m1-dt-step-rep', choices:['$0$','$1$','$2$'], answer:1,
          why:'Em $n=1$ só o termo $\\delta[n-1]$ é não nulo, e seu peso é 1.'}}]}
  ]}
]},

{ id:'m1-dt-sift', module:'M1', nav:'Amostragem e peneiramento (TD)', title:'Propriedades de amostragem e de peneiramento', src:'pp. 6–7',
  objective:'Distinguir as duas propriedades e verificar ambas no exemplo da definição.',
  keywords:'propriedade de amostragem propriedade de peneiramento seletiva delta n0 x[n0]',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Impulso e degrau', src:'pp. 6–7'},
  {t:'title', text:'Amostragem e Peneiramento em Tempo Discreto'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$x[n]$','multiplique por $\\delta[n-2]$','$x[n]\\,\\delta[n-2]=3\\,\\delta[n-2]$']},
      svg:v=>{
      const a=P.Axes({w:560,h:380,xr:[-1,5],yr:[-0.3,3.6],xlabel:'n',ylabel:'x[n]',pad:{l:48,r:24,t:20,b:34},xtarget:7,ytarget:3});
      /* Frame 0 shows x[n], the printed figure. Going to frame 1 fades the
         window delta[n-2] in over n=2; going to frame 2 lowers every other
         sample to zero and turns the kept one into the output. */
      const k=v?v.frame:0, cl=u=>Math.max(0,Math.min(1,u)), w=cl(k), d=cl(k-1);
      const g=(o,f)=>{ if(o<=0) return; a.raw(`<g opacity="${o.toFixed(3)}">`); f(); a.raw('</g>'); };
      g(w,()=>a.rect(1.72,0,2.28,3.4,{fill:C.h+'1F',stroke:C.h,width:1.6,dash:'5 4'}));
      a.stem(disc(n=>n>=0&&n<=1?(n+1)*(1-d):0,-1,5).filter(([n])=>n!==2),{color:C.in});
      a.stem([[2,3]],{color:d>0?C.out:C.in,width:d>0?2.6:undefined});
      g(Math.min(w,1-2*d),()=>a.note(2.45,3.2,'\\delta[n-2]',{color:C.h,fs:16,tex:true}));
      g(2*d-1,()=>a.note(2.45,3.2,'3\\,\\delta[n-2]',{color:C.out,fs:16,tex:true}));
      g(1-d,()=>a.note(4.6,3.2,'x[n]',{anchor:'end',color:C.in,fs:15,tex:true}));
      return a.svg(); },
      caption:'Multiplicar por $\\delta[n-2]$ mantém a amostra em $n=2$ e zera todas as outras.'}
  ], right:[
    {t:'eq', key:true, tex:'x[n]\\,\\delta[n-n_0]=x[n_0]\\,\\delta[n-n_0]', label:'Propriedade de amostragem',
      note:'Os dois lados são sequências. O impulso mantém uma amostra e descarta as demais.'},
    {t:'eq', key:true, tex:'x[n_0]=\\sum_{n=-\\infty}^{\\infty}x[n]\\,\\delta[n-n_0]', label:'Propriedade de peneiramento',
      note:'O lado direito é um número.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'err', head:'Verifique o tipo do resultado', html:'A amostragem dá uma sequência. O peneiramento dá um número. O peneiramento é a amostragem seguida de uma soma.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x[n]=n^{2}$.<div class="nsep"></div>Quanto vale $\\sum_{n}x[n]\\,\\delta[n+1]$?',
        ask:{key:'m1-dt-sift', choices:['$-1$','$1$','$\\delta[n+1]$'], answer:1,
          why:'O impulso está em $n=-1$, então a soma é o número $x[-1]=(-1)^{2}=1$.'}}]}
  ]}
]},

{ id:'m1-dt-sift-b', module:'M1', nav:'Exemplo de amostragem', title:'Amostragem e Peneiramento, Calculados', src:'pp. 6–7',
  objective:'Calcular uma sequência amostrada e um valor peneirado.',
  keywords:'amostragem peneiramento exemplo n0=2',
  slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Impulso e degrau', src:'pp. 6–7'},
  {t:'title', text:'Amostragem e Peneiramento, Calculados'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=P.Axes({w:560,h:380,xr:[-1,5],yr:[-0.3,3.6],xlabel:'n',ylabel:'x[n]\\delta[n-2]',ynameAtAxis:true,pad:{l:48,r:24,t:20,b:34},xtarget:7,ytarget:3});
      a.stem(disc(n=>n===2?3:0,-1,5),{color:C.out});
      a.note(4.6,3.2,'x[n]\\cdot\\delta[n-2]=3\\delta[n-2]',{anchor:'end',color:C.out,fs:15,tex:true});
      return a.svg(); },
      caption:'O produto é uma <em>sequência</em>. A propriedade de peneiramento dá o número obtido ao somá-la.'}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$n_0=2$, e $x[0]=1$, $x[1]=2$, $x[2]=3$.<div class="nsep"></div>Determine a sequência amostrada e o valor peneirado.',
      ask:{key:'m1-dt-sift-b', q:'Preveja: quanto vale $\\sum_{n}x[n]\\,\\delta[n-2]$?',
        choices:['$3\\,\\delta[n-2]$','$3$','$2$','$6$'], answer:1}},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Método', html:'Multiplique por $\\delta[n-2]$ para manter a amostra em $n=2$. Depois some essa sequência.'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', tex:'\\begin{aligned}x[n]\\delta[n-2]&=x[2]\\delta[n-2]=3\\delta[n-2]\\\\\\sum_{n=-\\infty}^{\\infty}x[n]\\delta[n-2]&=x[0](0)+x[1](0)+x[2](1)\\\\&=3\\end{aligned}', label:'Solução'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Verificação', html:'O resultado amostrado é uma sequência. O resultado peneirado é o número 3.'}]}
  ]}
]},

{ id:'m1-ct-impulse', module:'M1', nav:'Impulso e degrau em TC', title:'O impulso em tempo contínuo', src:'p. 7',
  objective:'Apresentar δ(t) com rigor como distribuição, mantendo a imagem da definição.',
  keywords:'delta de dirac distribuicao distribuição funcao função generalizada degrau unitario unitário derivada area área 1',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Impulso e degrau', src:'p. 7'},
  {t:'title', text:'Impulso e Degrau em Tempo Contínuo'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=P.Axes({w:560,h:380,xr:[-2,3],yr:[-0.25,1.45],xlabel:'t',ylabel:'\\text{peso}',pad:{l:48,r:24,t:22,b:34},xtarget:6,ytarget:2});
      a.impulse(0,1,{color:C.in,labelText:'1'});
      a.note(0.07,1.3,'\\delta(t)',{anchor:'start',color:C.in,fs:16,tex:true});
      return a.svg(); },
      caption:'O rótulo da seta dá o peso do impulso. Esse peso é sua área numa integral, não um valor da função.'}
  ], right:[
    {t:'eq', tex:'\\delta(t)=\\begin{cases}\\infty,&t=0\\\\0,&\\text{caso contrário}\\end{cases}\\qquad \\int_{-\\infty}^{\\infty}\\delta(t)\\,\\d t=1',
      label:'Imagem informal', note:'Só uma imagem. O peso da seta é área, não um valor da função.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'err', head:'Defina o impulso pela sua ação', html:'Uma função comum que é zero exceto num ponto tem integral 0, não 1. O impulso é uma distribuição, e $\\int x(t)\\,\\delta(t-t_0)\\,\\d t=x(t_0)$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x(t)=3\\delta(t)$.<div class="nsep"></div>Quanto vale $\\int_{-\\infty}^{\\infty}x(t)\\,\\d t$?',
        ask:{key:'m1-ct-impulse', choices:['$0$','$3$','$\\infty$'], answer:1,
          why:'O peso 3 é a área sob o impulso, então a integral vale 3.'}}]}
  ]}
]},

{ id:'m1-ct-impulse-b', module:'M1', nav:'Impulso como limite', title:'Visualizando o Impulso', src:'p. 7',
  objective:'Visualizar o impulso como um retângulo de área unitária cada vez mais estreito.',
  keywords:'epsilon retangulo retângulo area área distribuicao distribuição',
  slide:true, steps:1, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Impulso e degrau', src:'p. 7'},
  {t:'title', text:'Visualizando o Impulso'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$\\varepsilon=1$','$\\varepsilon=1/2$','$\\varepsilon=1/4$','$\\varepsilon=1/8$','$\\varepsilon\\to 0$: $\\delta(t)$']},
      svg:v=>{
      const a=P.Axes({w:560,h:380,xr:[-1.2,1.2],yr:[-0.6,9.2],xlabel:'t',ylabel:'\\delta_\\varepsilon(t)',pad:{l:48,r:24,t:22,b:34},xtarget:5,ytarget:4,ytickfmt:()=>''});
      /* Frames 0-3 narrow the rectangle continuously, eps = 2^-k, height 1/eps;
         earlier widths stay as faint outlines. Heights are written beside each
         top, since a narrow rectangle would cover the y tick labels. Going to
         frame 4 fades the last rectangle into the unit impulse. */
      const k=v?v.frame:0, m=Math.min(k,3), f=Math.max(0,Math.min(1,k-3));
      for(let j=0;j<Math.floor(m);j++){ const e=Math.pow(2,-j);
        a.raw('<g opacity=".45">'); a.poly([[-e/2,0],[-e/2,1/e],[e/2,1/e],[e/2,0]],{color:C.muted,width:1.3});
        a.note(e/2+0.03,1/e,String(1/e),{anchor:'start',color:C.muted,fs:13}); a.raw('</g>'); }
      const e=Math.pow(2,-m);
      if(f<1){ a.raw(`<g opacity="${(0.16*(1-f)).toFixed(3)}">`); a.rect(-e/2,0,e/2,1/e,{fill:C.in}); a.raw('</g>');
        a.raw(`<g opacity="${(1-f).toFixed(3)}">`); a.poly([[-e/2,0],[-e/2,1/e],[e/2,1/e],[e/2,0]],{color:C.in,width:2});
        a.note(e/2+0.03,1/e,String(Math.round(1/e*10)/10),{anchor:'start',color:C.in,fs:13}); a.raw('</g>'); }
      if(f>0){ a.raw(`<g opacity="${f.toFixed(3)}">`); a.impulse(0,1,{top:8.6,color:C.in,labelText:'1'}); a.raw('</g>'); }
      a.note(1.1,8.2,'\\text{largura }\\varepsilon,\\;\\text{altura }1/\\varepsilon,\\;\\text{área }1',{anchor:'end',color:C.muted,fs:13,tex:true});
      return a.svg(); },
      caption:'Avance pelos quadros. Cada retângulo tem área unitária; à medida que a largura diminui, sua integral contra uma função de teste contínua tende ao resultado do peneiramento, e o limite é o impulso $\\delta(t)$, desenhado como uma seta de peso 1.'}
  ], right:[
    {t:'note', kind:'def', head:'Uma imagem de área unitária', html:'Um retângulo de largura $\\varepsilon$ e altura $1/\\varepsilon$ tem área 1. Quando $\\varepsilon\\to 0$, sua integral contra uma função de teste contínua tende ao resultado do peneiramento.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Dados', html:'Um retângulo de área unitária tem largura $\\varepsilon=0.1$.<div class="nsep"></div>Qual é sua altura?',
        ask:{key:'m1-ct-impulse-b', choices:['$0.1$','$1$','$10$'], answer:2,
          why:'Largura vezes altura é 1, então a altura é $1/0.1=10$.'}}]}
  ]}
]},

{ id:'m1-ct-impulse-c', module:'M1', nav:'Amostragem e peneiramento em TC', title:'Amostragem e Peneiramento em Tempo Contínuo', src:'p. 7',
  objective:'Enunciar as propriedades de amostragem e de peneiramento em tempo contínuo.',
  keywords:'amostragem peneiramento delta(t) degrau derivada',
  slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Impulso e degrau', src:'p. 7'},
  {t:'title', text:'Amostragem e Peneiramento em Tempo Contínuo'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$x(t)$','multiplique por $\\delta(t-t_0)$','$x(t_0)\\,\\delta(t-t_0)$']},
      svg:v=>{
      const a=P.Axes({w:560,h:380,xr:[-1,6],yr:[-1.1,1.6],xlabel:'t',ylabel:'\\text{amplitude}',pad:{l:48,r:24,t:22,b:34},xtarget:7,ytarget:3});
      /* Frame 0 is x(t), the printed figure. Going to frame 1 fades in a unit
         impulse at t0; going to frame 2 scales its weight from 1 to x(t0). */
      const x=t=>0.75*Math.cos(1.2*t-0.5);
      const k=v?v.frame:0, cl=u=>Math.max(0,Math.min(1,u)), w=cl(k), d=cl(k-1);
      const g=(o,f)=>{ if(o<=0) return; a.raw(`<g opacity="${o.toFixed(3)}">`); f(); a.raw('</g>'); };
      a.curve(x,{color:C.muted,width:1.6});
      g(w,()=>{ a.impulse(3, 1+(x(3)-1)*d, {color:d>0?C.coral:C.h, label:false});
        a.note(2.86,-0.28,'t_0',{anchor:'end',color:d>0?C.coral:C.h,fs:14,tex:true}); });
      g(Math.min(w,1-2*d),()=>a.note(3.14,1.18,'\\delta(t-t_0)',{color:C.h,fs:14,tex:true}));
      g(d,()=>{ a.point(3,x(3),{color:C.coral});
        a.note(4.4,-0.55,'x(t_0)\\,\\delta(t-t_0)',{anchor:'start',color:C.coral,fs:14,tex:true});
        a.note(2.86,-0.95,'x(t_0)\\ \\text{é um valor}',{anchor:'end',color:C.coral,fs:13,tex:true}); });
      a.note(5.7,1.35,'x(t)',{anchor:'end',color:C.muted,fs:15,tex:true});
      return a.svg(); },
      caption:'O peneiramento, desenhado. Avance pelos quadros: o impulso em $t_0$ é multiplicado pelo valor de $x$ ali, e a integração devolve esse único número.'}
  ], right:[
    {t:'eq', tex:'\\begin{aligned}\\delta(t)&=\\dfrac{\\d}{\\d t}u(t)\\\\[6pt]u(t)&=\\int_{-\\infty}^{t}\\delta(\\tau)\\,\\d\\tau\\end{aligned}',
      label:'Degrau e impulso', note:'O par $\\delta[n]=u[n]-u[n-1]$ é o análogo em tempo discreto.'},
    {t:'reveal', at:1, items:[
      {t:'eq', key:true, tex:'x(t)\\,\\delta(t-t_0)=x(t_0)\\,\\delta(t-t_0)', label:'Amostragem'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', key:true, result:true, tex:'x(t_0)=\\int_{-\\infty}^{\\infty}x(t)\\,\\delta(t-t_0)\\,\\d t', label:'Resultado-chave · Peneiramento',
        note:'A soma do tempo discreto aqui é uma integral.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x(t)=\\cos t$ e $t_0=\\pi$.<div class="nsep"></div>Quanto vale $\\int_{-\\infty}^{\\infty}\\cos t\\,\\delta(t-\\pi)\\,\\d t$?',
        ask:{key:'m1-ct-impulse-c', choices:['$-1$','$0$','$1$'], answer:0,
          why:'O peneiramento devolve o valor em $t=\\pi$, e $\\cos\\pi=-1$.'}}]}
  ]}
]},

REAL_IMPULSE,

{ id:'m1-lab-l', module:'M1', nav:'Laboratório {lab} · Peneiramento', title:'Laboratório {lab} — Peneiramento com um Pulso que se Estreita', src:'pp. 6–7',
  objective:'Ver a integral de peneiramento tender a x(t0) à medida que um pulso de área unitária se estreita, e comparar com a soma exata em tempo discreto.',
  slide:true, keywords:'laboratorio laboratório impulso peneiramento area área unitaria unitária pulso epsilon limite delta', steps:0, blocks:[
  {t:'eyebrow', text:'Laboratório interativo', src:'pp. 6–7'},
  {t:'title', text:'Laboratório {lab} · Peneiramento'},
  {t:'lede', text:'Substitua $\\delta(t)$ por um pulso de largura $\\varepsilon$ e altura $1/\\varepsilon$. Estreite o pulso e veja a integral tender a $x(t_0)$. Em tempo discreto a soma é exata de imediato.'},
  {t:'lab', id:'L'}
]},

{ id:'m1-code-impulse', module:'M1', nav:'Código · Impulsos e degraus', title:'Impulsos e Degraus em Código', src:'pp. 6–7',
  objective:'Construir o degrau a partir do impulso e verificar a propriedade de peneiramento em MATLAB e em Python.',
  keywords:'codigo código matlab python programa impulso degrau soma cumulativa primeira diferenca diferença peneiramento executar',
  slide:true, steps:0, budget:'a code page: the program draws its own figure', blocks:[
  {t:'eyebrow', text:'Módulo 1 · Impulsos e degraus em código', src:'pp. 6–7'},
  {t:'title', text:'Impulsos e Degraus em Código'},
  {t:'raw', html:()=>CODEBANK.page('m1-code-impulse')}
]},

{ id:'m1-polar', module:'M1', nav:'Números complexos na forma polar', title:'Números Complexos na Forma Polar', src:'pp. 7–9',
  objective:'Escrever um número complexo nas formas cartesiana e polar e converter entre elas.',
  keywords:'numero número complexo forma polar modulo módulo angulo ângulo Euler cartesiana parte real imaginaria imaginária',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Exponenciais complexas', src:'pp. 7–9'},
  {t:'title', text:'Números Complexos na Forma Polar'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[
        {k:'r', label:'$r$', min:0.5, max:2.5, step:0.25, v:2, show:v=>'$'+num(v)+'$'},
        {k:'th', label:'$\\theta$', min:-1, max:1, step:1/12, v:1/3, show:v=>'$'+piTex(v)+'$'}]},
      svg:v=>{
      const r=v?v.r:2, th=(v?v.th:1/3)*Math.PI, X=r*Math.cos(th), Y=r*Math.sin(th);
      const a=eqAxes({w:560,h:380,xr:[-2.8,2.8],yr:[-2.8,2.8],xlabel:'\\operatorname{Re}',ylabel:'\\operatorname{Im}',pad:{l:52,r:24,t:22,b:34},xtarget:7,ytarget:5});
      a.poly([[X,0],[X,Y]],{color:C.muted,width:1.3,dash:'5 5'});
      a.poly([[0,Y],[X,Y]],{color:C.muted,width:1.3,dash:'5 5'});
      const arc=[]; for(let i=0;i<=48;i++){ const p=th*i/48; arc.push([0.5*Math.cos(p),0.5*Math.sin(p)]); }
      a.poly(arc,{color:C.coral,width:1.8});
      a.poly([[0,0],[X,Y]],{color:C.in,width:2.6});
      a.point(X,Y,{color:C.in});
      const sg=Y<-0.005?'-':'+', lab='z='+num(X)+sg+'j'+num(Math.abs(Y));
      a.note(X+(X>=0?0.12:-0.12),Y+(Y>=0?0.18:-0.3),lab,{anchor:X>=0?'start':'end',color:C.in,fs:15,tex:true});
      if(Math.abs(th)>0.2) a.note(0.8*Math.cos(th/2),0.8*Math.sin(th/2)-0.06,'\\theta',{anchor:'middle',color:C.coral,fs:15,tex:true});
      return a.svg(); },
      caption:'Arraste $r$ e $\\theta$. O ponto $z=re^{j\\theta}$ tem parte real $r\\cos\\theta$ e parte imaginária $r\\sin\\theta$. Ele começa em $z=2e^{j\\pi/3}=1+j\\sqrt{3}\\approx1+j1.73$.'}
  ], right:[
    {t:'eq', tex:'\\begin{aligned}z&=x+jy\\\\&=re^{j\\theta}\\\\&=r\\cos\\theta+jr\\sin\\theta\\end{aligned}', label:'Duas formas de um número',
      note:'A relação de Euler $e^{j\\theta}=\\cos\\theta+j\\sin\\theta$ liga as duas formas.'},
    {t:'eq', tex:'r=|z|=\\sqrt{x^2+y^2},\\qquad\\theta=\\angle z', label:'De cartesiana para polar',
      note:'Leia $\\theta$ pelo quadrante do ponto $(x,y)$. O valor $\\arctan(y/x)$ sozinho não distingue $1+j$ de $-1-j$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Por que a forma polar', html:'Produtos são simples na forma polar: $r_1e^{j\\theta_1}\\,r_2e^{j\\theta_2}=r_1r_2\\,e^{j(\\theta_1+\\theta_2)}$. Os módulos se multiplicam e os ângulos se somam.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$z=-2j$.<div class="nsep"></div>Quais são seu módulo e seu ângulo?',
        ask:{key:'m1-polar', choices:['$r=2,\\;\\theta=-\\pi/2$','$r=-2,\\;\\theta=\\pi/2$','$r=2,\\;\\theta=\\pi/2$'], answer:0,
          why:'$-2j$ está no semieixo imaginário negativo, a distância 2, então $-2j=2e^{-j\\pi/2}$.'}}]}
  ]}
]},

{ id:'m1-ct-cexp', module:'M1', nav:'Exponenciais complexas em TC', title:'Exponenciais complexas de tempo contínuo', src:'pp. 7–9',
  objective:'Construir x(t)=Ce^{at} do caso real ao complexo geral, com Euler e periodicidade.',
  keywords:'exponencial complexa Euler amplitude fase frequencia frequência angular crescimento decaimento',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Exponenciais complexas', src:'pp. 7–9'},
  {t:'title', text:'Exponenciais Complexas de Tempo Contínuo'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=P.Axes({w:560,h:380,xr:[0,6],yr:[-0.1,1.15],xlabel:'t',ylabel:'x(t)',pad:{l:50,r:26,t:20,b:36},xtarget:6,ytarget:3});
      [[0.5,C.in,'9 6'],[1,C.h],[2,C.out]].forEach(([k,col,dash])=>a.curve(t=>Math.exp(-k*t),{color:col,dash}));
      return a.svg(); },
      caption:'Caso real, $a<0$: decaimento. Um $|a|$ maior decai mais rápido.'},
    {t:'legend', items:[['in','$e^{-0.5t}$',true],['h','$e^{-t}$'],['out','$e^{-2t}$']]}
  ], right:[
    {t:'eq', key:true, tex:'x(t)=C\\,e^{at},\\qquad C,a\\in\\mathbb{C}', label:'Definição',
      note:'As partes real e imaginária de $a$ decidem crescimento, decaimento e oscilação.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Os dois parâmetros reais', html:'Se $a<0$ o sinal decai. Se $a>0$ ele cresce. Se $a=0$ é a constante $C$. Um $|a|$ maior é mais rápido.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x(t)=e^{-2t}$.<div class="nsep"></div>Em que instante $x(t)$ atinge $e^{-1}$?',
        ask:{key:'m1-ct-cexp', choices:['$t=1/2$','$t=1$','$t=2$'], answer:0,
          why:'$-2t=-1$ dá $t=1/2$.'}}]}
  ]}
]},

{ id:'m1-ct-cexp-grow', module:'M1', nav:'Exponenciais crescentes', title:'Exponenciais Reais Crescentes', src:'pp. 7–9',
  objective:'Ver uma exponencial real crescer quando a>0, mais rápido para a maior.',
  keywords:'exponencial real crescimento a positivo crescente instavel instável',
  slide:true, steps:1, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Exponenciais complexas', src:'pp. 7–9'},
  {t:'title', text:'Exponenciais Reais Crescentes'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=P.Axes({w:560,h:380,xr:[0,1.5],yr:[-1,21],xlabel:'t',ylabel:'x(t)',pad:{l:50,r:26,t:20,b:36},xtarget:4,ytarget:4});
      [[0.5,C.in,'9 6'],[1,C.h],[2,C.out]].forEach(([k,col,dash])=>a.curve(t=>Math.exp(k*t),{color:col,dash}));
      return a.svg(); },
      caption:'Caso real, $a>0$: crescimento. Um $a$ maior cresce mais rápido.'},
    {t:'legend', items:[['out','$e^{2t}$'],['h','$e^{t}$'],['in','$e^{0.5t}$',true]], at:'tl-axis'}
  ], right:[
    {t:'eq', key:true, tex:'x(t)=C\\,e^{at},\\qquad C,a\\in\\mathbb{R},\\; a>0', label:'Crescimento',
      note:'Toda curva começa em $x(0)=C=1$. Cada vez que $t$ avança $1/a$, o sinal é multiplicado por $e\\approx 2.72$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x(t)=e^{at}$ dobra a cada segundo.<div class="nsep"></div>Quanto vale $a$?',
        ask:{key:'m1-ct-cexp-grow', choices:['$a=1/2$','$a=\\ln 2$','$a=2$'], answer:1,
          why:'$e^{a\\cdot 1}=2$ dá $a=\\ln 2\\approx 0.69$.'}}]}
  ]}
]},

{ id:'m1-ct-cexp-im', module:'M1', nav:'Expoente imaginário', title:'Um Expoente Puramente Imaginário', src:'pp. 7–9',
  objective:'Escrever um expoente puramente imaginário como uma senoide de amplitude constante.',
  keywords:'Euler omega0 amplitude fase rad/s',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Exponenciais complexas', src:'pp. 7–9'},
  {t:'title', text:'Um Expoente Puramente Imaginário'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=P.Axes({w:560,h:380,xr:[0,12],yr:[-1.3,1.3],xlabel:'t',ylabel:'\\operatorname{Re}\\{x(t)\\}',pad:{l:60,r:26,t:20,b:36},xtarget:7,ytarget:3});
      a.curve(t=>Math.cos(0.5*Math.PI*t),{color:C.in});
      return a.svg(); },
      listen:{items:[220,440,880].map(f0=>
          ({label:'$f_0='+f0+'$ Hz', sound:()=>({f:t=>Math.cos(2*Math.PI*f0*t), dur:1})}))},
      caption:'$x(t)=e^{j0.5\\pi t}$: a parte real, $\\cos(0.5\\pi t)$, de amplitude constante. Cada tom é $\\cos(2\\pi f_0 t)$ com $\\omega_0=2\\pi f_0$. Dobrar $f_0$ reduz o período à metade e sobe a altura uma oitava.'}
  ], right:[
    {t:'eq', tex:'\\begin{aligned}x(t)&=Ce^{j\\omega_0t}\\\\&=\\underbrace{Ae^{j\\theta}}_{C}\\,e^{\\overbrace{j\\omega_0}^{\\scriptstyle a}t}\\\\&=Ae^{j(\\omega_0t+\\theta)}\\\\&=A\\cos(\\omega_0t+\\theta)+jA\\sin(\\omega_0t+\\theta)\\end{aligned}', label:'Expoente puramente imaginário',
      note:'$a=j\\omega_0$ e $C=Ae^{j\\theta}$.'},
    {t:'note', kind:'def', head:'Amplitude, frequência, fase', html:'$A=|C|$ é a amplitude.<br>$\\omega_0$ é a frequência angular, em rad/s.<br>$\\theta=\\angle C$ é a fase, em radianos.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'warn', head:'Amplitude constante', html:'$|x(t)|=A$ para todo $t$. O sinal não cresce nem decai.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x(t)=-3e^{j2t}$.<div class="nsep"></div>Quais são a amplitude e a fase?',
        ask:{key:'m1-ct-cexp-im', choices:['$A=3,\\;\\theta=\\pi$','$A=-3,\\;\\theta=0$','$A=3,\\;\\theta=0$'], answer:0,
          why:'$-3=3e^{j\\pi}$, e uma amplitude $A=|C|$ nunca é negativa.'}}]}
  ]}
]},

{ id:'m1-ct-cexp-b', module:'M1', nav:'Exponenciais em TC · período e envoltória', title:'Período e envoltória', src:'pp. 8–9',
  objective:'Deduzir o período fundamental e ler o caso complexo geral como uma senoide dentro de uma envoltória.',
  keywords:'periodo período fundamental T0 2 pi omega envoltoria envoltória amortecimento senoide crescente segunda ordem',
  budget:'five cards: the solution and its check stay beside the period condition', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Exponenciais complexas', src:'pp. 8–9'},
  {t:'title', text:'Período e Envoltória de uma Exponencial Complexa'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=P.Axes({w:560,h:380,xr:[0,12],yr:[-1.3,1.3],xlabel:'t',ylabel:'\\operatorname{Re}\\{x(t)\\}',pad:{l:60,r:26,t:20,b:36},xtarget:7,ytarget:3});
      a.curve(t=>Math.cos(0.5*Math.PI*t),{color:C.in});
      a.span(0,4,1.12,'T_0=4\\;\\text{s}',{color:C.coral,tex:true});
      return a.svg(); },
      caption:'$x(t)=e^{j0.5\\pi t}$: parte real, com o período fundamental marcado.'},
    {t:'eq', tex:'e^{j2\\pi}=\\cos(2\\pi)+j\\sin(2\\pi)=1+j0=1', label:'Volta completa',
      note:'O mesmo vale para $e^{j2\\pi k}$ com qualquer inteiro $k$, então $e^{j\\omega_0T}=1$ impõe $\\omega_0T=2\\pi k$.'}
  ], right:[
    {t:'eq', key:true, tex:'\\begin{aligned}x(t+T)&=x(t)\\\\e^{j\\omega_0(t+T)}&=e^{j\\omega_0t}\\\\e^{j\\omega_0T}&=1\\\\\\omega_0T&=2\\pi k\\\\T&=\\dfrac{2\\pi k}{\\omega_0}\\end{aligned}', label:'Condição de período',
      note:'A menor escolha positiva é $k=1$, então $T_0=2\\pi/\\omega_0$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x(t)=e^{j0.5\\pi t}$.<div class="nsep"></div>Determine o período fundamental. Use $T_0=2\\pi/\\omega_0$.',
        ask:{key:'m1-ct-cexp-b', choices:['$T_0=2$ s','$T_0=4$ s','$T_0=0.5\\pi$ s'], answer:1}}]},
    {t:'reveal', at:2, items:[
      {t:'eq', tex:'T_0=\\dfrac{2\\pi}{\\omega_0}=\\dfrac{2\\pi}{0.5\\pi}=\\dfrac{2}{0.5}=4\\;\\text{s}', label:'Solução'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Verificação', html:'$0.5\\pi\\cdot 4=2\\pi$. A fase avança uma volta completa ao longo do período.'}]}
  ]}
]},

{ id:'m1-ct-cexp-c', module:'M1', nav:'Envoltória', title:'Crescimento, Decaimento e Envoltória', src:'pp. 8–9',
  objective:'Ler um expoente complexo como uma senoide dentro de uma envoltória exponencial.',
  keywords:'envoltoria envoltória amortecimento r omega0',
  slide:true, steps:1, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Exponenciais complexas', src:'pp. 8–9'},
  {t:'title', text:'Crescimento, Decaimento e Envoltória'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'r', label:'$r$', min:-0.5, max:0.5, step:0.1, v:-0.5, show:v=>'$'+num(v)+'$'}]},
      listen:{items:[
          {label:'Tocar $e^{rt}\\cos(2\\pi\\cdot 440\\,t)$', sound:v=>({f:t=>Math.exp(v.r*t)*Math.cos(2*Math.PI*440*t), dur:3})}]},
      svg:v=>{
      const r=v?v.r:-0.5, env=t=>2*Math.exp(r*t), top=2.3*Math.max(1,Math.exp(5*r));
      const a=P.Axes({w:560,h:380,xr:[0,5],yr:[-top,top],xlabel:'t',ylabel:'\\operatorname{Re}\\{x(t)\\}',pad:{l:50,r:26,t:20,b:36},xtarget:6,ytarget:3});
      a.curve(env,{color:C.err,dash:'5 5',width:1.4});
      a.curve(t=>-env(t),{color:C.err,dash:'5 5',width:1.4});
      a.curve(t=>env(t)*Math.cos(2*Math.PI*t),{color:C.in,n:1400});
      return a.svg(); },
      caption:'Arraste $r$, com $A=2$ e $\\omega_0=2\\pi$ rad/s. A senoide fica dentro de $\\pm Ae^{rt}$. O tom usa o mesmo $r$; uma corda dedilhada soa como $r<0$.'},
    {t:'legend', items:[['in','$\\operatorname{Re}\\{x(t)\\}$'],['err','$\\pm2e^{rt}$']]}
  ], right:[
    {t:'eq', tex:'\\begin{aligned}x(t)&=Ae^{j\\theta}e^{(r+j\\omega_0)t}\\\\&=A\\underbrace{e^{rt}}_{\\text{envoltória}}\\,\\underbrace{e^{j(\\omega_0t+\\theta)}}_{\\text{rotação}}\\\\\\operatorname{Re}\\{x(t)\\}&=Ae^{rt}\\cos(\\omega_0t+\\theta)\\end{aligned}', label:'Separe envoltória e oscilação'},
    {t:'note', kind:'warn', head:'Leia a envoltória', html:'As curvas $\\pm Ae^{rt}$ limitam a senoide. Ela decai para $r<0$, cresce para $r>0$ e se mantém para $r=0$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x(t)=e^{(-1+j4)t}$.<div class="nsep"></div>Como se comporta a parte real?',
        ask:{key:'m1-ct-cexp-c', choices:['Decai','Cresce','Amplitude constante'], answer:0,
          why:'$r=\\operatorname{Re}\\{a\\}=-1<0$, então a envoltória $e^{-t}$ encolhe.'}}]}
  ]}
]},

{ id:'m1-cexp-sum', module:'M1', nav:'Soma de duas exponenciais', title:'Fatorando uma Soma de Duas Exponenciais', src:'pp. 7–9',
  objective:'Escrever uma soma de duas exponenciais complexas como uma exponencial vezes um cosseno, e ler seu módulo.',
  keywords:'soma de exponenciais frequencia frequência media média fatorar Euler modulo módulo retificada onda completa',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Exponenciais complexas', src:'pp. 7–9'},
  {t:'title', text:'Fatorando uma Soma de Duas Exponenciais'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'d', label:'meia distância $d$', min:0.25, max:2, step:0.25, v:1, show:v=>'$d='+num(v)+'$'}]},
      svg:v=>{
      /* x(t) = e^{j(4-d)t} + e^{j(4+d)t} = 2 e^{j4t} cos(dt). */
      const d=v?v.d:1;
      const a=P.Axes({w:560,h:380,xr:[0,8],yr:[-2.4,3.1],xlabel:'t',ylabel:'\\text{amplitude}',pad:{l:52,r:24,t:22,b:34},xtarget:8,ytarget:4});
      a.curve(t=>2*Math.cos(d*t)*Math.cos(4*t),{color:C.in,width:1.5,opacity:.55,n:1600});
      a.curve(t=>2*Math.abs(Math.cos(d*t)),{color:C.out,n:1600});
      return a.svg(); },
      caption:'Arraste $d$: $x(t)=e^{j(4-d)t}+e^{j(4+d)t}=2e^{j4t}\\cos(dt)$, e $d=1$ dá $e^{j3t}+e^{j5t}$. O módulo $2|\\cos(dt)|$ se repete a cada $\\pi/d$, então uma distância menor o faz variar mais devagar.'},
    {t:'legend', items:[['out','$|x(t)|$'],['in','$\\operatorname{Re}\\{x(t)\\}$']]}
  ], right:[
    {t:'note', kind:'def', head:'A ideia', html:'Ponha em evidência a exponencial na frequência média, $(3+5)/2=4$. O que sobra são duas exponenciais com frequências opostas, e a relação de Euler as transforma num cosseno.'},
    {t:'eq', tex:'\\begin{aligned}x(t)&=e^{j3t}+e^{j5t}\\\\&=e^{j4t}\\bigl(e^{-jt}+e^{jt}\\bigr)\\\\&=e^{j4t}\\,\\underbrace{2\\cos t}_{e^{-jt}+e^{jt}}\\end{aligned}', label:'Fatore na frequência média'},
    {t:'reveal', at:1, items:[
      {t:'eq', key:true, tex:'|x(t)|=\\underbrace{\\bigl|e^{j4t}\\bigr|}_{1}\\,|2\\cos t|=2|\\cos t|', label:'Módulo',
        note:'Uma exponencial complexa com expoente imaginário tem módulo 1 em todo $t$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x(t)=e^{j2t}+e^{j8t}$.<div class="nsep"></div>Quanto vale $|x(t)|$?',
        ask:{key:'m1-cexp-sum', choices:['$2|\\cos 3t|$','$2|\\cos 5t|$','$2$'], answer:0,
          why:'A frequência média é 5, então $x(t)=e^{j5t}\\,2\\cos 3t$ e $|x(t)|=2|\\cos 3t|$.'}}]}
  ]}
]},

{ id:'m1-dt-cexp', module:'M1', nav:'Exponenciais complexas em TD', title:'Exponenciais complexas de tempo discreto', src:'pp. 9–10',
  objective:'Introduzir x[n]=Cα^n e os três casos de envoltória.',
  keywords:'exponencial complexa discreta alpha beta crescente decrescente envoltoria envoltória',
  budget:'five cards: the definition, its power form and the two cases of real alpha', slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Exponenciais complexas', src:'pp. 9–10'},
  {t:'title', text:'Exponenciais Complexas de Tempo Discreto'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=P.Axes({w:560,h:380,xr:[0,10],yr:[-0.1,1.15],xlabel:'n',ylabel:'x[n]',pad:{l:48,r:22,t:20,b:34},xtarget:5,ytarget:3});
      a.stem(disc(n=>Math.pow(0.5,n),0,10),{color:C.in});
      return a.svg(); },
      caption:'$x[n]=0.5^{n}$ decresce.'}
  ], right:[
    {t:'eq', key:true, tex:'x[n]=C\\,e^{\\beta n},\\qquad C,\\beta\\in\\mathbb{C}', label:'Definição'},
    {t:'eq', key:true, tex:'\\begin{aligned}\\alpha&=e^{\\beta}\\\\x[n]&=Ce^{\\beta n}=C\\bigl(e^{\\beta}\\bigr)^n=C\\alpha^n\\end{aligned}', label:'Forma de potência',
      note:'Uma equação de diferenças produz essa forma.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'$\\alpha$ real', html:'Se $0<\\alpha<1$ a sequência decresce. Se $\\alpha>1$ ela cresce.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'warn', head:'A fronteira mudou', html:'Em tempo contínuo a fronteira é $\\operatorname{Re}\\{a\\}=0$. Em tempo discreto é $|\\alpha|=1$, o círculo unitário.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x[n]=(-0.5)^{n}$ para $n\\ge 0$.<div class="nsep"></div>Como a sequência se comporta?',
        ask:{key:'m1-dt-cexp', choices:['Decai, alternando o sinal','Decai, com um só sinal','Cresce'], answer:0,
          why:'$|\\alpha|=0.5<1$, e um $\\alpha$ negativo troca o sinal a cada passo.'}}]}
  ]}
]},

{ id:'m1-dt-cexp-b', module:'M1', nav:'Sequência crescente', title:'Uma Sequência Real Crescente', src:'pp. 9–10',
  objective:'Mostrar uma sequência geométrica real que cresce.',
  keywords:'alpha maior que 1 crescimento geometrico geométrico',
  slide:true, steps:1, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Exponenciais complexas', src:'pp. 9–10'},
  {t:'title', text:'Uma Sequência Real Crescente'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=P.Axes({w:560,h:380,xr:[0,10],yr:[-40,1100],xlabel:'n',ylabel:'y[n]',pad:{l:64,r:22,t:20,b:34},xtarget:5,ytarget:3});
      a.stem(disc(n=>Math.pow(2,n),0,10),{color:C.h});
      return a.svg(); },
      caption:'$y[n]=2^{n}$ cresce.'}
  ], right:[
    {t:'note', kind:'def', head:'Uma sequência crescente', html:'Com $\\alpha>1$ ela cresce. A sequência desenhada aqui é $2^{n}$.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x[n]=\\alpha^{n}$ com $x[3]=8$.<div class="nsep"></div>Quanto vale $\\alpha$?',
        ask:{key:'m1-dt-cexp-b', choices:['$\\alpha=2$','$\\alpha=8/3$','$\\alpha=3$'], answer:0,
          why:'$\\alpha^{3}=8$ dá $\\alpha=2$.'}}]}
  ]}
]},

{ id:'m1-dt-cexp-c', module:'M1', nav:'Envoltória complexa', title:'Uma Envoltória em Tempo Discreto', src:'pp. 9–10',
  objective:'Ler o módulo de alfa como crescimento, decaimento ou oscilação sustentada.',
  keywords:'alpha modulo módulo envoltoria envoltória omega0 discreto',
  slide:true, steps:1, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Exponenciais complexas', src:'pp. 9–10'},
  {t:'title', text:'Uma Envoltória em Tempo Discreto'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[
        {k:'m', label:'$|\\alpha|$', min:0.9, max:1.05, step:0.01, v:0.95, show:v=>'$'+num(v)+'$'},
        {k:'w', label:'$\\omega_0$', min:0, max:2, step:0.02, v:0.14, show:v=>v===0?'$0$':v===1?'$\\pi$':'$'+num(v)+'\\pi$'}]},
      svg:v=>{
      const m=v?v.m:0.95, w=v?v.w:0.14, top=1.1*Math.max(Math.pow(m,20),Math.pow(m,-20));
      const a=P.Axes({w:560,h:380,xr:[-20,20],yr:[-top,top],xlabel:'n',ylabel:'x[n]',pad:{l:42,r:18,t:18,b:32},xtarget:4,ytarget:3});
      a.stem(disc(n=>Math.pow(m,n)*Math.cos(w*Math.PI*n),-20,20),{color:C.mid,r:3.2,width:1.8});
      return a.svg(); },
      caption:'$\\operatorname{Re}\\{\\alpha^n\\}=|\\alpha|^n\\cos(\\omega_0 n)$, partindo de $|\\alpha|=0.95$ e $\\omega_0=0.14\\pi$. Arraste $\\omega_0$ além de $\\pi$: as amostras voltam a ficar lentas, e em $2\\pi$ são as mesmas que em $0$.'}
  ], right:[
    {t:'eq', tex:'\\begin{aligned}x[n]&=C\\alpha^n\\\\&=\\underbrace{|C|e^{j\\theta}}_{C}\\bigl(\\underbrace{|\\alpha|e^{j\\omega_0}}_{\\alpha}\\bigr)^n\\\\&=|C||\\alpha|^ne^{j(\\omega_0n+\\theta)}\\\\&=|C||\\alpha|^n\\cos(\\omega_0n+\\theta)\\\\&\\quad+j|C||\\alpha|^n\\sin(\\omega_0n+\\theta)\\end{aligned}',
      label:'Caso complexo geral'},
    {t:'note', kind:'def', head:'Leia $|\\alpha|$', html:'$|\\alpha|=1$ se mantém, $|\\alpha|>1$ cresce e $|\\alpha|<1$ decai.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x[n]=\\bigl(1.1e^{j\\pi/3}\\bigr)^{n}$.<div class="nsep"></div>Como a envoltória se comporta?',
        ask:{key:'m1-dt-cexp-c', choices:['Decai','Cresce','Fica em 1'], answer:1,
          why:'$|\\alpha|=1.1>1$; o ângulo $\\pi/3$ define só a oscilação.'}}]}
  ]}
]},

{ id:'m1-dt-freq', module:'M1', nav:'Frequências baixas e altas em TD', title:'Frequências Baixas e Altas em Tempo Discreto', src:'p. 10',
  objective:'Mostrar que as frequências em TD se repetem a cada 2π, com as sequências mais lentas perto de 0 e 2π e a mais rápida em π.',
  keywords:'frequencia frequência discreta 2pi repeticao repetição baixa alta pi (-1)^n alternada mais rapida rápida',
  slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Exponenciais complexas', src:'p. 10'},
  {t:'title', text:'Frequências Baixas e Altas em Tempo Discreto'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$\\omega_0=0$','$\\omega_0=\\pi/4$','$\\omega_0=\\pi/2$','$\\omega_0=\\pi$','$\\omega_0=3\\pi/2$','$\\omega_0=7\\pi/4$','$\\omega_0=2\\pi$']},
      svg:v=>{
      /* Frame k shows cos(w n) for the k-th frequency; between frames w moves
         continuously, so the stems speed up to pi and slow down after it. */
      const W=[0,0.25,0.5,1,1.5,1.75,2], k=v?v.frame:0, i=Math.min(5,Math.floor(k)), f=k-i;
      const w=(W[i]+(W[i+1]-W[i])*f)*Math.PI;
      const a=P.Axes({w:560,h:380,xr:[-12,12],yr:[-1.4,1.4],xlabel:'n',ylabel:'x[n]',pad:{l:52,r:24,t:22,b:34},xtarget:7,ytarget:3,yticksLeft:true});
      a.stem(disc(n=>Math.cos(w*n),-12,12),{color:C.in,r:3.2});
      return a.svg(); },
      caption:'Avance pelos quadros: $x[n]=\\cos(\\omega_0 n)$. As amostras variam mais rápido até $\\omega_0=\\pi$ e depois mais devagar. Em $\\omega_0=2\\pi$ elas são a sequência constante de $\\omega_0=0$.'}
  ], right:[
    {t:'eq', tex:'\\begin{aligned}e^{j(\\omega_0+2\\pi)n}&=e^{j\\omega_0n}\\,e^{j2\\pi n}\\\\&=e^{j\\omega_0n}\\end{aligned}', label:'As frequências se repetem a cada $2\\pi$',
      note:'$e^{j2\\pi n}=1$ para todo inteiro $n$. Logo um intervalo de comprimento $2\\pi$ contém todas as sequências distintas.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'def', head:'Lento e rápido', html:'Perto de $\\omega_0=0$ ou $2\\pi$ as amostras variam devagar. Perto de $\\omega_0=\\pi$ variam mais rápido.'}]},
    {t:'reveal', at:2, items:[
      {t:'eq', tex:'e^{j\\pi n}=\\cos(\\pi n)+j\\underbrace{\\sin(\\pi n)}_{0}=(-1)^n', label:'A sequência mais rápida',
        note:'Ela troca de sinal a cada amostra. Nenhuma senoide de tempo discreto varia mais rápido.'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x[n]=\\cos(11\\pi n/6)$.<div class="nsep"></div>Ela varia devagar ou rápido?',
        ask:{key:'m1-dt-freq', choices:['Devagar, como $\\cos(\\pi n/6)$','Rápido, perto de $\\omega_0=\\pi$'], answer:0,
          why:'$11\\pi/6=2\\pi-\\pi/6$, então $\\cos(11\\pi n/6)=\\cos(2\\pi n-\\pi n/6)=\\cos(\\pi n/6)$.'}}]}
  ]}
]},

{ id:'m1-dt-period', module:'M1', nav:'Condição de periodicidade em TD', title:'Quando uma exponencial de tempo discreto é periódica?', src:'p. 10',
  objective:'Deduzir N = 2πk/ω₀ e a condição de racionalidade; resolver o exemplo da definição.',
  keywords:'periodicidade discreta multiplo múltiplo racional 2pi N0 condicao condição inteira',
  slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Periodicidade em tempo discreto', src:'p. 10'},
  {t:'title', text:'Condição de Periodicidade em Tempo Discreto'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=P.Axes({w:560,h:380,xr:[-20,20],yr:[-1.35,1.35],xlabel:'n',ylabel:'x[n]',pad:{l:52,r:26,t:20,b:36},xtarget:9,ytarget:3});
      a.stem(disc(n=>Math.cos(n),-20,20),{color:C.err,r:3});
      return a.svg(); },
      caption:'<b>Aperiódico.</b> $x[n]=\\cos(n)$ tem $\\omega_0=1$, então $\\omega_0/2\\pi=1/(2\\pi)$ é irracional. O padrão nunca se repete exatamente. Parece periódico, mas não é.'}
  ], right:[
    {t:'eq', key:true, tex:'\\begin{aligned}x[n+N]&=x[n]\\\\e^{j\\omega_0(n+N)}&=e^{j\\omega_0n}\\\\e^{j\\omega_0N}&=1\\\\\\omega_0N&=2\\pi k\\\\N&=\\dfrac{2\\pi k}{\\omega_0}\\end{aligned}', label:'Condição de período'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\dfrac{\\omega_0}{2\\pi}=\\dfrac{k}{N}\\in\\mathbb{Q}', label:'Exigência de inteiros',
        note:'$k$ e $N$ são inteiros. Se a razão é irracional, não existe período inteiro.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'warn', head:'Tempo contínuo e tempo discreto', html:'<div class="cmp"><div><span class="cmp-h">Tempo contínuo</span>$e^{j\\omega_0 t}$ é periódico para todo $\\omega_0$, e cada $\\omega_0$ dá um sinal diferente.</div><div><span class="cmp-h">Tempo discreto</span>Periódico só se $\\omega_0/2\\pi$ é racional, e $e^{j(\\omega_0+2\\pi)n}=e^{j\\omega_0 n}$ para todo inteiro $n$.</div></div>'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x[n]=e^{j2n}$.<div class="nsep"></div>$x[n]$ é periódico?',
        ask:{key:'m1-dt-period', choices:['Sim, $N_0=\\pi$','Sim, $N_0=2\\pi$','Não'], answer:2,
          why:'$\\omega_0/2\\pi=1/\\pi$ é irracional, então não existe período inteiro.'}}]}
  ]}
]},

{ id:'m1-dt-period-b', module:'M1', nav:'Um período discreto', title:'Calculando um Período em Tempo Discreto', src:'p. 10',
  objective:'Achar o período fundamental de uma exponencial de tempo discreto com razão racional.',
  keywords:'N0 10 racional 3 pi sobre 5',
  slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Periodicidade em tempo discreto', src:'p. 10'},
  {t:'title', text:'Calculando um Período em Tempo Discreto'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true, svg:()=>{
      const a=P.Axes({w:560,h:380,xr:[-20,20],yr:[-1.35,1.5],xlabel:'n',ylabel:'\\operatorname{Re}\\{x[n]\\}',pad:{l:60,r:26,t:22,b:36},xtarget:9,ytarget:3});
      a.stem(disc(n=>Math.cos(3*Math.PI*n/5),-20,20),{color:C.in,r:3});
      a.span(0,10,1.24,'N_0=10',{color:C.coral,tex:true});
      return a.svg(); },
      caption:'$x[n]=e^{j3\\pi n/5}$, parte real. As amostras se repetem após $N_0=10$.'}
  ], right:[
    {t:'note', kind:'def', head:'Dados', html:'$x[n]=e^{j(3\\pi/5)n}$.<div class="nsep"></div>Determine $N_0$. Tome o menor inteiro positivo $k$ que torna $N$ inteiro.',
      ask:{key:'m1-dt-period-b', choices:['$N_0=10/3$','$N_0=5$','$N_0=10$','Não é periódico'], answer:2}},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\begin{aligned}N&=\\dfrac{2\\pi k}{\\omega_0}\\\\&=\\dfrac{2\\pi k}{3\\pi/5}\\\\&=\\dfrac{10}{3}k\\end{aligned}', label:'Substitua a frequência'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'ok', head:'Solução', html:'O menor $k$ desse tipo é 3, então<span class="val"><b>$N_0=10$</b><small>período fundamental</small></span>'}]},
    {t:'reveal', at:3, items:[
      {t:'note', kind:'def', head:'Verificação', html:'$\\omega_0 N_0=6\\pi=2\\pi\\cdot 3$. A fase avança três voltas completas em dez amostras.'}]}
  ]}
]},

{ id:'m1-dt-sampled', module:'M1', nav:'Senoide amostrada · dois períodos', title:'Uma Senoide Amostrada Tem Seu Próprio Período', src:'p. 10',
  objective:'Comparar o período de uma senoide de TC com o período de suas amostras inteiras, e distinguir a frequência fundamental de ω₀.',
  keywords:'amostragem amostras inteiras periodo período N0 T0 17 frequencia frequência fundamental omega0 sobre m',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Periodicidade em tempo discreto', src:'p. 10'},
  {t:'title', text:'Uma Senoide Amostrada Tem Seu Próprio Período'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['um ciclo','dois ciclos','três ciclos']},
      svg:v=>{
      /* Frame m moves the marker to the end of m+1 cycles of the curve,
         t = (m+1)17/3. Only the third lands on a sample, n = 17. */
      const w=6*Math.PI/17, m=v?v.frame:0, te=(m+1)*17/3, i=Math.round(m), at=Math.abs(m-i)<0.02;
      const a=P.Axes({w:560,h:380,xr:[-1,35],yr:[-1.4,2.1],xlabel:'n',ylabel:'x[n]',pad:{l:52,r:24,t:22,b:34},xtarget:8,ytarget:3});
      a.curve(t=>Math.cos(w*t),{color:C.muted,width:1.4,dash:'5 5',n:1400});
      a.stem(disc(n=>Math.cos(w*n),0,35),{color:C.in,r:3});
      /* projector: the grown label is wider than the bracket, so it ends at the
         bracket's right end instead of running into the marker line */
      if(P.labelScale()>1){ a.span(0,17/3,1.3,null,{color:C.muted});
        a.note(17/3-0.3,1.3,'T_0=17/3',{anchor:'end',dy:-10,fs:13,color:C.muted,tex:true}); }
      else a.span(0,17/3,1.3,'T_0=17/3',{color:C.muted,tex:true});
      a.vline(te,{color:C.coral,opacity:.9,width:1.6,dash:'6 4'});
      if(at){ const txt=['t=17/3\\approx5.67\\text{: sem amostra}','t=34/3\\approx11.33\\text{: sem amostra}','t=17\\text{: uma amostra}'][i];
        a.note(te+0.5,1.75,txt,{anchor:'start',color:C.coral,fs:14,tex:true});
        if(i===2){ a.point(17,1,{color:C.coral}); } }
      return a.svg(); },
      caption:'Avance pelos quadros. A linha tracejada marca o fim de um, dois e três ciclos de $\\cos(6\\pi t/17)$. Só depois de três ciclos ela cai sobre uma amostra, então $N_0=17$.'}
  ], right:[
    {t:'note', kind:'def', head:'Amostras de uma curva', html:'$x[n]$ toma os valores de $\\cos(6\\pi t/17)$ em $t$ inteiro. A curva se repete a cada $T_0=17/3$ unidades de tempo, e nenhuma amostra cai no fim desse primeiro ciclo.'},
    {t:'eq', tex:'\\begin{aligned}N&=\\dfrac{2\\pi k}{\\omega_0}=\\dfrac{2\\pi k}{6\\pi/17}=\\dfrac{17}{3}k\\\\k&=3\\;\\Longrightarrow\\;N_0=17=3T_0\\end{aligned}', label:'O primeiro período inteiro',
      note:'A sequência se repete depois de a curva completar 3 ciclos.'},
    {t:'reveal', at:1, items:[
      {t:'note', kind:'warn', head:'Frequência fundamental', html:'A frequência fundamental é $2\\pi/N_0=2\\pi/17$. Ela vale $\\omega_0/3$, e não $\\omega_0=6\\pi/17$, porque um período da sequência contém 3 ciclos.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$x[n]=\\cos(4\\pi n/9)$.<div class="nsep"></div>Qual é seu período fundamental?',
        ask:{key:'m1-dt-sampled', choices:['$N_0=9/2$','$N_0=9$','$N_0=18$'], answer:1,
          why:'$N=2\\pi k/(4\\pi/9)=9k/2$, e o menor inteiro ocorre em $k=2$, então $N_0=9$.'}}]}
  ]}
]},

{ id:'m1-harmonic', module:'M1', nav:'Exponenciais harmonicamente relacionadas', title:'Exponenciais Harmonicamente Relacionadas', src:'pp. 8–10',
  objective:'Definir as famílias harmônicas em TC e TD e mostrar que em TD há só N membros distintos.',
  keywords:'harmonica harmônica harmonicamente relacionadas exponenciais complexas periodo período comum T0 N distintas phi_k',
  slide:true, steps:3, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Exponenciais complexas', src:'pp. 8–10'},
  {t:'title', text:'Exponenciais Harmonicamente Relacionadas'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$k=1$','$k=1,2$','$k=1,2,3$']},
      svg:v=>{
      /* Each frame fades in the next harmonic; all of them end one period at T0. */
      const f=v?v.frame:0;
      const a=P.Axes({w:560,h:380,xr:[0,2],yr:[-1.35,1.75],xlabel:'t',ylabel:'\\operatorname{Re}\\{\\phi_k(t)\\}',pad:{l:60,r:24,t:22,b:34},xtarget:5,ytarget:3});
      [[1,C.in,'9 6'],[2,C.h],[3,C.out]].forEach(([k,col,dash],j)=>{ const o=Math.max(0,Math.min(1,f-j+1));
        if(o<=0) return; a.raw(`<g opacity="${o.toFixed(3)}">`); a.curve(t=>Math.cos(2*Math.PI*k*t),{color:col,dash,n:1200}); a.raw('</g>'); });
      a.vline(1,{color:C.coral,opacity:.7});
      a.span(0,1,1.45,'T_0=1',{color:C.coral,tex:true});
      return a.svg(); },
      caption:'Avance pelos quadros: as harmônicas $k=1,2,3$ com $T_0=1$. A $k$-ésima faz $k$ ciclos completos em $T_0$, então todas recomeçam juntas em $t=T_0$.'},
    {t:'legend', items:[['in','$k=1$',true],['h','$k=2$'],['out','$k=3$']]}
  ], right:[
    {t:'note', kind:'def', head:'Por que uma família', html:'O Módulo 4 constrói um sinal periódico como soma ponderada de exponenciais que compartilham seu período. Este slide dá nome a esse conjunto.'},
    {t:'eq', tex:'\\phi_k(t)=e^{jk\\omega_0t},\\qquad\\omega_0=\\dfrac{2\\pi}{T_0},\\quad k=0,\\pm1,\\pm2,\\dots', label:'Família de tempo contínuo',
      note:'Para $k\\neq0$, $\\phi_k$ tem período fundamental $T_0/|k|$, então todo membro se repete após $T_0$. Todos os membros são diferentes.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\begin{aligned}\\phi_k[n]&=e^{jk(2\\pi/N)n}\\\\\\phi_{k+N}[n]&=e^{jk(2\\pi/N)n}\\,\\underbrace{e^{j2\\pi n}}_{1}=\\phi_k[n]\\end{aligned}', label:'Família de tempo discreto',
        note:'Só $N$ membros são diferentes, por exemplo $k=0,1,\\dots,N-1$.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$N=6$.<div class="nsep"></div>Qual membro é igual a $\\phi_{-1}[n]$?',
        ask:{key:'m1-harmonic', choices:['$\\phi_1[n]$','$\\phi_5[n]$','$\\phi_7[n]$'], answer:1,
          why:'Somar $N=6$ ao índice não muda nada, então $\\phi_{-1}[n]=\\phi_{-1+6}[n]=\\phi_5[n]$.'}}]}
  ]}
]},

{ id:'m1-geosum', module:'M1', nav:'Somas geométricas', title:'Somas Geométricas', src:'pp. 9–10',
  objective:'Deduzir as somas geométricas finita e infinita.',
  keywords:'serie série geometrica geométrica soma finita soma infinita razao razão alpha convergencia convergência soma harmonica harmônica N ou 0',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Exponenciais complexas', src:'pp. 9–10'},
  {t:'title', text:'Somas Geométricas'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      live:{controls:[{k:'al', label:'$\\alpha$', min:-0.9, max:0.9, step:0.1, v:0.5, show:v=>'$\\alpha='+num(v)+'$'}]},
      svg:v=>{
      /* Partial sums S_N = (1-alpha^N)/(1-alpha) against the limit 1/(1-alpha). */
      const al=v?v.al:0.5, L=1/(1-al), S=N=>(1-Math.pow(al,N))/(1-al);
      const vals=[0,L]; for(let N=0;N<=10;N++) vals.push(S(N));
      const lo=Math.min(...vals), hi=Math.max(...vals), pad=0.18*(hi-lo||1);
      const a=P.Axes({w:560,h:380,xr:[-0.5,10.5],yr:[lo-0.05*(hi-lo||1),hi+pad],xlabel:'N',ylabel:'S_N',pad:{l:52,r:24,t:22,b:34},xtarget:6,ytarget:4,yticksLeft:true});
      a.hline(L,{color:C.coral,dash:'6 5',opacity:.9});
      a.stem(disc(N=>S(N),0,10),{color:C.in,r:3.4,showZero:true});
      a.note(10.3,hi+0.6*pad,'1/(1-\\alpha)='+num(L),{anchor:'end',color:C.coral,fs:14,tex:true});
      return a.svg(); },
      caption:'Arraste $\\alpha$. As hastes são as somas parciais $S_N=\\sum_{n=0}^{N-1}\\alpha^n$ e a linha tracejada é $1/(1-\\alpha)$. Para $\\alpha<0$ as somas oscilam acima e abaixo dela. Perto de $|\\alpha|=1$ elas se aproximam devagar.'}
  ], right:[
    {t:'eq', tex:'\\begin{aligned}S_N&=1+\\alpha+\\dots+\\alpha^{N-1}\\\\\\alpha S_N&=\\alpha+\\alpha^2+\\dots+\\alpha^{N}\\\\S_N-\\alpha S_N&=1-\\alpha^N\\\\S_N&=\\dfrac{1-\\alpha^N}{1-\\alpha},\\quad\\alpha\\neq1\\end{aligned}', label:'Soma finita',
      note:'A subtração cancela todos os termos do meio. Para $\\alpha=1$, $S_N=N$ porque todo termo vale 1.'},
    {t:'reveal', at:1, items:[
      {t:'eq', tex:'\\sum_{n=0}^{\\infty}\\alpha^n=\\dfrac{1}{1-\\alpha},\\qquad|\\alpha|<1', label:'Soma infinita',
        note:'Para $|\\alpha|<1$, $\\alpha^N\\to0$ na soma finita. Para $|\\alpha|\\ge1$ a soma não converge.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$\\alpha=1/3$.<div class="nsep"></div>Quanto vale $\\sum_{n=0}^{\\infty}(1/3)^n$?',
        ask:{key:'m1-geosum', choices:['$3/2$','$3$','$\\infty$'], answer:0,
          why:'$|1/3|<1$, então a soma é $1/(1-1/3)=3/2$.'}}]}
  ]}
]},

{ id:'m1-harmsum', module:'M1', nav:'Uma harmônica em um período', title:'Somando uma Harmônica em um Período', src:'pp. 9–10',
  objective:'Usar a soma geométrica finita para mostrar que uma harmônica somada em um período dá N ou 0.',
  keywords:'soma harmonica harmônica periodo período N zero circulo círculo unitario unitário raizes raízes soma geometrica geométrica ortogonalidade',
  slide:true, steps:2, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Exponenciais complexas', src:'pp. 9–10'},
  {t:'title', text:'Somando uma Harmônica em um Período'},
  {t:'cols', ratio:'c-5-7', fill:true, left:[
    {t:'fig', frame:true, grow:true,
      frames:{labels:['$k=0$','$k=1$','$k=2$','$k=3$','$k=4$','$k=5$','$k=6$']},
      svg:v=>{
      /* The six terms e^{jk(2pi/6)n} for the frame's k. Between frames k moves
         continuously, so the points slide round the circle. */
      const k=v?v.frame:0, ki=Math.round(k), at=Math.abs(k-ki)<0.02;
      const a=eqAxes({w:560,h:380,xr:[-1.6,1.6],yr:[-1.45,1.75],xlabel:'\\operatorname{Re}',ylabel:'\\operatorname{Im}',pad:{l:52,r:24,t:22,b:34},xtarget:5,ytarget:3,xtickfmt:()=>'',ytickfmt:()=>''});
      const c=[]; for(let i=0;i<=120;i++){ const p=2*Math.PI*i/120; c.push([Math.cos(p),Math.sin(p)]); }
      a.poly(c,{color:C.muted,width:1.2,dash:'4 5'});
      const pts=[]; for(let m=0;m<6;m++){ const p=2*Math.PI*k*m/6; pts.push([Math.cos(p),Math.sin(p)]); }
      pts.forEach(([X,Y])=>{ a.poly([[0,0],[X,Y]],{color:C.in,width:1.8}); a.point(X,Y,{color:C.in}); });
      if(at){ const groups={}; pts.forEach(([X,Y],m)=>{ const key=Math.round(X*100)+','+Math.round(Y*100); (groups[key]=groups[key]||{X,Y,ns:[]}).ns.push(m); });
        Object.values(groups).forEach(({X,Y,ns})=>a.note(X>0.3?1.1*X+0.06:X<-0.3?1.1*X-0.06:X,Y>0.3?1.12*Y+0.04:Y<-0.3?1.12*Y-0.1:Y+0.12,'n='+(ns.length===6?'0,\\dots,5':ns.join(',')),{anchor:X>0.3?'start':X<-0.3?'end':'middle',color:C.in,fs:14,tex:true}));
        a.note(a.o.xr[0]+0.08,1.62,'\\textstyle\\sum_{n=0}^{5}e^{jk(2\\pi/6)n}='+(ki%6===0?'6':'0'),{anchor:'start',color:C.coral,fs:15,tex:true,dy:(P.labelScale()-1)*30}); }
      a.point(0,0,{color:C.coral});
      return a.svg(); },
      caption:'Avance por $k=0,\\dots,6$ com $N=6$. Para $k=0$ e $k=6$ os seis termos ficam em 1 e somam 6. Para qualquer outro $k$ os termos se espalham por igual no círculo e somam 0.'}
  ], right:[
    {t:'eq', tex:'\\begin{aligned}\\sum_{n=0}^{N-1}e^{jk(2\\pi/N)n}&=\\sum_{n=0}^{N-1}\\alpha^n,\\qquad\\alpha=e^{jk2\\pi/N}\\\\&=\\dfrac{1-\\alpha^N}{1-\\alpha}=\\dfrac{1-e^{jk2\\pi}}{1-\\alpha}=0\\end{aligned}', label:'Use a soma finita',
      note:'Isso vale quando $\\alpha\\neq1$, isto é, quando $k$ não é múltiplo de $N$.'},
    {t:'reveal', at:1, items:[
      {t:'eq', key:true, tex:'\\sum_{n=0}^{N-1}e^{jk(2\\pi/N)n}=\\begin{cases}N,&k=0,\\pm N,\\pm2N,\\dots\\\\0,&\\text{caso contrário}\\end{cases}', label:'Uma harmônica em um período',
        note:'Se $k$ é múltiplo de $N$, então $\\alpha=1$ e os $N$ termos valem 1. O Módulo 4 usa este resultado para achar os coeficientes da série de Fourier.'}]},
    {t:'reveal', at:2, items:[
      {t:'note', kind:'def', head:'Dados', html:'$N=4$, $k=1$.<div class="nsep"></div>Quanto vale $\\sum_{n=0}^{3}e^{j\\pi n/2}$?',
        ask:{key:'m1-harmsum', choices:['$0$','$4$','$j$'], answer:0,
          why:'Os termos são $1,\\,j,\\,-1,\\,-j$, e somam 0.'}}]}
  ]}
]},

REAL_CEXP,

{ id:'m1-lab-c', module:'M1', nav:'Laboratório {lab} · Periodicidade', title:'Laboratório {lab} — Explorador de Periodicidade', src:'pp. 5, 8, 10',
  objective:'Comparar a periodicidade em TC e em TD com um teste exato de racionalidade.',
  slide:true, keywords:'laboratorio laboratório periodicidade explorador frequencia frequência racional N0 T0', steps:0, blocks:[
  {t:'eyebrow', text:'Laboratório interativo', src:'pp. 5, 8, 10'},
  {t:'title', text:'Laboratório {lab} · Periodicidade'},
  {t:'lede', text:'Digite $\\omega_0$ como múltiplo racional de $\\pi$. Assim o laboratório pode aplicar exatamente o teste de racionalidade do tempo discreto. Um decimal arredondado não prova que um número é racional.'},
  {t:'lab', id:'C'}
]},

{ id:'m1-code-cexp', module:'M1', nav:'Código · Exponenciais complexas', title:'Exponenciais Complexas em Código', src:'pp. 7–10',
  objective:'Calcular períodos e envoltórias de exponenciais complexas em MATLAB e em Python.',
  keywords:'codigo código matlab python programa exponencial complexa periodo período envoltoria envoltória aperiodico aperiódico executar',
  slide:true, steps:0, budget:'a code page: the program draws its own figure', blocks:[
  {t:'eyebrow', text:'Módulo 1 · Exponenciais complexas em código', src:'pp. 7–10'},
  {t:'title', text:'Exponenciais Complexas em Código'},
  {t:'raw', html:()=>CODEBANK.page('m1-code-cexp')}
]},

CAT_BLOCKS,
CAT_PULSE,
CAT_WAVE,
CAT_SOUND,
CAT_RANDOM,

/* Twelve short predictions before the summary, at least one from each
   section of the module. Each takes a few seconds and needs no calculation
   on paper. The module's practice questions stay open-ended; this slide
   checks recognition only. */
{ id:'m1-quick', module:'M1', nav:'Verificação rápida', title:'Verificação rápida', src:'pp. 2–10',
  objective:'Verificar as ideias do módulo com doze previsões curtas.',
  keywords:'verificacao verificação rapida rápida prever notacao notação energia potencia potência deslocamento escala ordem periodicidade par impar ímpar impulso degrau peneiramento exponencial complexa funcao função sinal',
  budget:'A set of twelve prediction cards; the questions carry no figure.',
  slide:true, steps:0, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Verificação rápida', src:'pp. 2–10'},
  {t:'title', text:'Verificação Rápida'},
  {t:'grid', cols:4, gap:'22px 20px', style:'flex:1;grid-auto-rows:1fr;padding-bottom:8px', items:[
    [{t:'note', kind:'def', head:'Notação', html:'Para uma sequência $x[n]$, o valor em $n=1.5$ é',
      ask:{key:'m1-qc0', choices:['a média de $x[1]$ e $x[2]$','não definido'], answer:1,
        why:'Um sinal de tempo discreto só é definido em $n$ inteiro.'}}],
    [{t:'note', kind:'def', head:'Energia ou potência', html:'$x(t)=e^{-|t|}$ é',
      ask:{key:'m1-qc1', choices:['Energia','Potência','Nenhum'], answer:0,
        why:'$\\int_{-\\infty}^{\\infty}e^{-2|t|}\\,\\d t=1$ é finita.'}}],
    [{t:'note', kind:'def', head:'Energia ou potência', html:'$x(t)=5\\cos(3t)$ é',
      ask:{key:'m1-qc2', choices:['Energia','Potência','Nenhum'], answer:1,
        why:'Cada período soma a mesma energia, então $E_\\infty\\to\\infty$. A potência média é $25/2$.'}}],
    [{t:'note', kind:'def', head:'Deslocamento no tempo', html:'O gráfico de $x(t+2)$ é o gráfico de $x(t)$ deslocado',
      ask:{key:'m1-qc3', choices:['2 para a esquerda','2 para a direita'], answer:0,
        why:'$x(t+2)=x(t-t_0)$ com $t_0=-2$. Um $t_0$ negativo é um avanço.'}}],
    [{t:'note', kind:'def', head:'Mudança de escala no tempo', html:'$y[n]=x[2n]$ mantém as amostras de índice',
      ask:{key:'m1-qc4', choices:['ímpar','par'], answer:1,
        why:'$y[n]$ assume o valor $x[2n]$, então só restam $x[0]$, $x[\\pm2]$, $x[\\pm4],\\dots$'}}],
    [{t:'note', kind:'def', head:'Deslocar, depois mudar a escala', html:'Para obter $x(2t-4)$, desloque $x(t)$ à direita de',
      ask:{key:'m1-qc5', choices:['2, depois comprima por 2','4, depois comprima por 2'], answer:1,
        why:'$v(t)=x(t-4)$, depois $v(2t)=x(2t-4)$. Deslocar primeiro por 2 dá $x(2t-2)$.'}}],
    [{t:'note', kind:'def', head:'Periodicidade', html:'$x[n]=\\cos(n/4)$ é periódico?',
      ask:{key:'m1-qc6', choices:['Sim, $N_0=8\\pi$','Sim, $N_0=8$','Não'], answer:2,
        why:'$\\omega_0/2\\pi=1/(8\\pi)$ é irracional, então não existe período inteiro.'}}],
    [{t:'note', kind:'def', head:'Par e ímpar', html:'Para $t\\neq0$, a parte par de $u(t)$ é',
      ask:{key:'m1-qc7', choices:['$u(t)$','$1/2$','$0$'], answer:1,
        why:'$\\tfrac12[u(t)+u(-t)]=\\tfrac12$, pois exatamente um dos dois degraus vale 1.'}}],
    [{t:'note', kind:'def', head:'Impulso e degrau', html:'$u[n]-u[n-1]$ é igual a',
      ask:{key:'m1-qc8', choices:['$\\delta[n-1]$','$u[n+1]$','$\\delta[n]$'], answer:2,
        why:'Os dois degraus coincidem em toda parte exceto em $n=0$, onde a diferença é 1.'}}],
    [{t:'note', kind:'def', head:'Peneiramento', html:'$\\int_{-\\infty}^{\\infty}x(t)\\,\\delta(t-2)\\,\\d t$ é igual a',
      ask:{key:'m1-qc9', choices:['$x(2)$','$x(-2)$','$x(t-2)$'], answer:0,
        why:'O impulso está em $t=2$ e seleciona o valor de $x$ ali. O resultado é um número.'}}],
    [{t:'note', kind:'def', head:'Exponencial complexa', html:'$\\operatorname{Re}\\{e^{(-1+j2)t}\\}$ é',
      ask:{key:'m1-qc10', choices:['oscilação crescente','oscilação decrescente','senoide pura'], answer:1,
        why:'É igual a $e^{-t}\\cos 2t$. A parte real $r=-1$ define o decaimento e $\\omega_0=2$ a oscilação.'}}],
    [{t:'note', kind:'def', head:'Sinais comuns', html:'Para $t\\neq0$, $\\operatorname{sgn}(t)$ é igual a',
      ask:{key:'m1-qc11', choices:['$2u(t)-1$','$u(t)-1$','$2u(t)$'], answer:0,
        why:'$2u(t)-1$ vale $1$ para $t>0$ e $-1$ para $t<0$.'}}]
  ]}
]},

{ id:'m1-synth', module:'M1', nav:'Síntese do Módulo 1', title:'Módulo 1 — o que levar adiante', src:'pp. 2–10',
  dark:true, objective:'Consolidar o módulo e ligá-lo ao Módulo 2.',
  keywords:'sintese síntese resumo revisao revisão modulo módulo 1', steps:1, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Síntese', src:'pp. 2–10'},
  {t:'title', text:'Revisão do Módulo 1'},
  /* Ten results as prompts, in the order of the module: the student answers
     each one aloud, then opens the card. The sketch on each card is the
     picture to remember. */
  {t:'raw', html:()=>RECALL.deck('m1', [
    {q:'De energia, de potência ou nenhum dos dois?', glyph:G.types,
     a:'$E_\\infty$ e $P_\\infty$ são limites. De energia ⇒ $P_\\infty=0$; de potência ⇒ $E_\\infty\\to\\infty$; crescimento ilimitado ⇒ nenhum dos dois.'},
    {q:'$x(at-b)$: qual operação vem primeiro?', glyph:G.shift,
     a:'<b>Deslocar, depois mudar a escala.</b> A outra ordem dá $x(at-ab)$.'},
    {q:'Qual período é o período fundamental?', glyph:G.period,
     a:'$T_0$ e $N_0$ são os <b>menores</b> períodos positivos; $\\omega_0=2\\pi/T_0=2\\pi/N_0$.'},
    {q:'Como se separa um sinal em partes par e ímpar?', glyph:G.evenodd,
     a:'$\\Ev\\{x(t)\\}=\\tfrac12[x(t)+x(-t)]$ e $\\Od\\{x(t)\\}=\\tfrac12[x(t)-x(-t)]$. A parte ímpar vale $0$ em $t=0$.'},
    {q:'Como $\\delta[n]$ e $u[n]$ se relacionam?', glyph:G.stepimp,
     a:'$\\delta[n]=u[n]-u[n-1]$ e $u[n]=\\sum_{k=-\\infty}^{n}\\delta[k]$: uma primeira diferença e uma soma cumulativa.'},
    {q:'Que tipo de objeto é $\\delta[n]$, e o que é $\\delta(t)$?', glyph:G.impulse,
     a:'$\\delta[n]$ é uma sequência comum: $1$ em $n=0$, $0$ nos demais pontos. $\\delta(t)$ é uma distribuição, definida pela sua ação de peneiramento.'},
    {q:'O peneiramento dá um número ou um sinal?', glyph:G.sift,
     a:'$\\int x(t)\\,\\delta(t-t_0)\\,\\d t=x(t_0)$ é um <b>número</b>. O produto $x(t)\\,\\delta(t-t_0)=x(t_0)\\,\\delta(t-t_0)$ é um <b>sinal</b>.'},
    {q:'Em $e^{(r+j\\omega_0)t}$, o que $r$ e $\\omega_0$ definem?', glyph:G.cexp,
     a:'$r$ define a envoltória $e^{rt}$: crescimento para $r>0$, decaimento para $r<0$. $\\omega_0$ define a oscilação.'},
    {q:'Quando uma exponencial de tempo discreto é periódica?', glyph:G.dtper,
     a:'Se e somente se $\\omega_0/2\\pi$ é <b>racional</b>. Uma de tempo contínuo sempre é.'},
    {q:'$e^{j\\omega_0 n}$ e $e^{j(\\omega_0+2\\pi)n}$ são diferentes?', glyph:G.alias,
     a:'<b>Não.</b> São a mesma sequência, então as frequências de tempo discreto se repetem a cada $2\\pi$.'}
  ], {cols:2})},
  {t:'reveal', at:1, items:[
    {t:'note', kind:'ok', head:'Método', html:'<span style="color:var(--graphite)">Use uma definição para testar cada afirmação. Calcule o limite, a integral ou a soma necessária. Use um gráfico para entender o resultado, mas não use sua aparência como prova. O Módulo 2 aplica este método a seis propriedades de sistemas.</span>'}]}
]},

/* Four optional projects for students who want to try the module on their own
   computer. They carry no grade and no code: each card gives an aim, what it
   practises, a few steps and what to look for. The briefs state no numerical
   answer, so they need no line in verify/. */
{ id:'m1-projects', module:'M1', nav:'Projetos para experimentar', title:'Projetos para Experimentar', src:'pp. 2–10',
  dark:true, objective:'Oferecer quatro projetos opcionais que aplicam o módulo a sinais reais e calculados.',
  keywords:'projetos matlab python energia potencia potência mudanca mudança de escala no tempo periodicidade exponencial complexa roda de carroca carroça',
  steps:0, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Projetos', src:'pp. 2–10'},
  {t:'title', text:'Projetos para Experimentar'},
  {t:'raw', html:()=>PROJECTS.deck('m1', [
    {title:'Ache os trechos com som de uma gravação', glyph:G.bursts,
     aim:'Usar a potência média para achar onde uma gravação tem som e onde há silêncio.',
     learn:['A energia e a potência média de uma sequência.',
            'A potência média numa janela curta de amostras.',
            'Um limiar que transforma um número numa decisão.'],
     steps:['Grave alguns segundos da sua voz, com pausas entre as palavras.',
            'Corte a gravação em janelas de 20 ms. Em cada janela calcule $P=\\frac{1}{N}\\sum_{n}|x[n]|^2$, onde $N$ é o número de amostras da janela.',
            'Trace $P$ em função do tempo. Escolha um limiar e marque cada janela como som ou silêncio.',
            'Repita com janelas de 5 ms e de 200 ms.'],
     look:'Janelas curtas acompanham bem as palavras, mas oscilam. Janelas longas são suaves, mas borram onde cada palavra começa e termina. Pergunte-se por que a energia total da gravação não responde à questão.'},
    {title:'Toque uma palavra ao contrário, mais rápido e mais tarde', glyph:G.shift,
     aim:'Ouvir as operações no tempo num sinal real e conferir a ordem entre deslocamento e mudança de escala.',
     learn:['Reflexão $x[-n]$, atraso $x[n-n_0]$ e compressão $x[2n]$ em amostras gravadas.',
            'A regra de ordem para $x(at-b)$.',
            'Por que a compressão em tempo discreto perde amostras.'],
     steps:['Grave uma palavra como $x[n]$. Toque $x[-n]$. Depois toque $x[2n]$ com a mesma taxa de amostragem.',
            'Construa $y(t)=x(2t-1)$ em duas ordens: atrase 1 s e depois comprima por 2, ou comprima por 2 e depois atrase 0.5 s. Subtraia os dois resultados.',
            'Reconstrua um sinal a partir de $x[2n]$ repetindo cada amostra duas vezes. Toque-o e compare com $x[n]$.'],
     look:'As duas ordens dão as mesmas amostras. $x[2n]$ é mais curto e mais agudo. O sinal reconstruído não é o original, porque metade das amostras se perdeu e nenhuma regra pode devolvê-las.'},
    {title:'À caça do período fundamental', glyph:G.period,
     aim:'Achar o período fundamental à mão e por programa, e testar a regra da racionalidade para senoides de tempo discreto.',
     learn:['O período de uma soma de senoides pelo mínimo múltiplo comum.',
            'O teste de que $\\omega_0/2\\pi$ é racional.',
            'Uma busca pelo menor $N$ com $x[n+N]=x[n]$.'],
     steps:['Escreva uma função que procure, em $N=1,2,\\dots,1000$, o menor $N$ com $x[n+N]=x[n]$ num longo intervalo de $n$, a menos do erro de arredondamento.',
            'Preveja no papel e depois teste: $\\cos(\\pi n/6)$, $\\cos(\\pi n/6)+\\sin(\\pi n/4)$, $\\cos(3\\pi n/10)$, $\\cos(n/2)$ e $e^{j2\\pi n/7}$.',
            'Amostre $x(t)=\\cos(2\\pi t)$ com passo $T_s=0.1$ s e com passo $T_s=1/\\pi$ s. Teste as duas sequências.'],
     look:'Um sinal de tempo contínuo pode ser periódico sem que suas amostras sejam. O programa só pode informar que não achou período até 1000. Ele não prova que não existe; o teste da racionalidade prova.'},
    {title:'Faça uma roda de carroça girar para trás', glyph:G.wheel,
     aim:'Ver por que $e^{j\\omega_0 n}$ e $e^{j(\\omega_0+2\\pi)n}$ são a mesma sequência.',
     learn:['Uma exponencial complexa de tempo discreto como um ponto que se move no círculo unitário.',
            'Frequência em rad/amostra, tomada módulo $2\\pi$.',
            'A rotação que as amostras parecem mostrar.'],
     steps:['Desenhe uma roda com um raio marcado. No quadro $n$, gire-a até o ângulo $\\omega_0 n$, como uma câmera a fotografaria.',
            'Aumente $\\omega_0$ devagar de $0$ a $4\\pi$ rad/amostra e observe o raio marcado.',
            'Para cada $\\omega_0$, meça o ângulo que o raio parece girar em um quadro, tomado entre $-\\pi$ e $\\pi$. Trace-o em função de $\\omega_0$.'],
     look:'A roda parece parar em $\\omega_0=2\\pi$ e girar para trás logo abaixo disso. O gráfico é um dente de serra. As rodas de um carro num filme mostram o mesmo efeito.'}
  ])}
]}
];
window.SCENES_M1 = SC;
})();
