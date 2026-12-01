/* Course notes — Chapter 7, Sampling and aliasing */
(function(){
const P=PLOT, C=P.COL, PI=Math.PI;
/* one figure across the column, two side by side, three side by side */
const ax =o=>P.Axes(Object.assign({w:700,h:200,pad:{l:58,r:24,t:26,b:34},xtarget:8,ytarget:3},o));
const ax2=o=>ax(Object.assign({w:520,h:200,xtarget:6},o));
const ax3=o=>ax(Object.assign({w:340,h:190,pad:{l:50,r:18,t:26,b:34},xtarget:5,ytarget:2},o));
/* stems over an integer range */
const D=(f,a,b)=>{ const o=[]; for(let n=Math.ceil(a);n<=b;n++) o.push([n,f(n)]); return o; };
/* the running signal x(t) = (sin(pi t)/(pi t))^2: a triangle spectrum of
   peak 1 that reaches zero at |w| = 2 pi rad/s */
const xB=t=>{ const u=PI*t; return Math.abs(u)<1e-9?1:Math.pow(Math.sin(u)/u,2); };
const WM=2*PI;
/* one triangular copy: undefined outside its band, so a copy drawn alone shows
   only the interval it occupies; tri0 is the same copy, zero outside */
const tri =(w,wm,pk)=>Math.abs(w)<=wm?pk*(1-Math.abs(w)/wm):NaN;
const tri0=(w,wm,pk)=>Math.abs(w)<=wm?pk*(1-Math.abs(w)/wm):0;
const rep =(w,wm,pk,ws,K)=>{ let s=0; for(let k=-K;k<=K;k++) s+=tri0(w-k*ws,wm,pk); return s; };
/* samples of a continuous signal over a window, as [t, x(t)] pairs */
const samp=(f,T,a,b)=>{ const o=[]; for(let n=Math.ceil(a/T-1e-9);n*T<=b+1e-9;n++) o.push([n*T,f(n*T)]); return o; };
/* the unnormalised sinc, sinc(theta) = sin(theta)/theta */
const sinc=u=>Math.abs(u)<1e-9?1:Math.sin(u)/u;
/* the magnitudes of the zero-order and the first-order hold */
const H0m=(w,T)=>Math.abs(w)<1e-9?T:Math.abs(2*Math.sin(w*T/2)/w);
const H1m=(w,T)=>Math.abs(w)<1e-9?T:Math.pow(Math.sin(w*T/2)/(w/2),2)/T;
/* the frequency a sampled tone comes back at, in [0, fs/2] */
const fold=(f0,fs)=>Math.abs(f0-fs*Math.floor(f0/fs+0.5));
/* a signal colour as a translucent wash */
const wash=(c,a)=>{ const n=parseInt(c.slice(1),16); return `rgba(${n>>16&255},${n>>8&255},${n&255},${a})`; };
/* the baseband keeps the input colour, the copies are violet */
const KCOL=k=>k===0?C.in:C.mid;
/* the lines of a sum of cosines after sampling at ws, over |w| < span: kept
   inside |w| < ws/2 (cyan from the signal, red from a copy), grey outside */
const lines=(a,ws,comps,span)=>{ const wc=ws/2, K=Math.ceil((span+Math.max(...comps))/ws)+1;
  for(let k=-K;k<=K;k++) for(const w0 of comps) for(const s of [1,-1]){
    const pos=k*ws+s*w0; if(Math.abs(pos)>span-1e-9) continue;
    const keep=Math.abs(pos)<wc-1e-9;
    a.impulse(pos,1,{color:keep?(k===0?C.in:C.err):C.muted,label:false}); }
  a.rect(-wc,0,wc,1.25,{stroke:C.h,dash:'6 4',width:1.6}); };
/* Section 7.5: a triangle of peak 1 and half-width h at c, repeated every 2 pi */
const tri5=(x,c,h)=>Math.abs(x-c)<h?1-Math.abs(x-c)/h:0;
/* Section 7.6: the running sequence (sin(pi n/8)/(pi n/8))^2 and its periodic
   triangle spectrum, peak 8, band edge pi/4 */
const x6=n=>{ const u=PI*n/8; return Math.abs(u)<1e-12?1:Math.pow(Math.sin(u)/u,2); };
const W6=PI/4;
const wrap=w=>w-2*PI*Math.round(w/(2*PI));
const tri6=(w,c,W,pk)=>{ const u=Math.abs(wrap(w-c)); return u<W?pk*(1-u/W):NaN; };
const tri60=(w,c,W,pk)=>{ const v=tri6(w,c,W,pk); return isFinite(v)?v:0; };
/* the dashed marks of one period of a discrete-time spectrum */
const period=(a,v)=>{ a.vline(-PI,{color:C.coral,opacity:.5}); a.vline(PI,{color:C.coral,opacity:.5});
  a.span(-PI,PI,v,'',{color:C.coral});
  a.note(-PI,v,'\\text{um período},\\;2\\pi',{tex:true,color:C.coral,fs:12,anchor:'end',dx:-8,dy:-3}); return a; };

window.C7 = [
{t:'page'},

{t:'h1', num:'CAPÍTULO 7', text:'Amostragem e aliasing'},
{t:'p', lead:true, text:'A amostragem guarda o valor de um sinal a cada $T$ segundos e descarta os valores entre esses instantes. Este capítulo dá a condição sob a qual as amostras ainda determinam o sinal, constrói o filtro que o reconstrói e mostra como o sinal muda quando a condição falha. Em seguida, processa as amostras como números e muda a taxa de uma sequência que já está amostrada.'},
{t:'eqbox', cap:'O capítulo em duas linhas',
 tex:['X_p(j\\omega)=\\frac{1}{T}\\sum_{k=-\\infty}^{\\infty}X\\bigl(j(\\omega-k\\omega_s)\\bigr)',
      '\\omega_s>2\\omega_M\\;\\Longrightarrow\\;x(t)\\ \\text{pode ser recuperado de}\\ x(nT)'],
 after:'A primeira linha diz que a amostragem <b>replica</b> o espectro, em qualquer taxa. A segunda diz que as cópias ficam separadas quando a taxa é alta o suficiente. Cópias que se alcançam <b>se sobrepõem</b>, e só essa sobreposição é <b>aliasing</b>. Manter as duas palavras separadas é a maior parte deste capítulo.'},
{t:'p', text:'A Seção 7.1 modela o amostrador e deduz o espectro de sua saída. A Seção 7.2 define o aliasing e enuncia o teorema da amostragem. A Seção 7.3 reconstrói o sinal a partir de suas amostras, primeiro de forma exata e depois com os retentores que um conversor usa. A Seção 7.4 aplica a regra do aliasing a tons, a um chirp, a uma câmera e a uma imagem. A Seção 7.5 processa as amostras com um sistema de tempo discreto. A Seção 7.6 amostra uma sequência e muda sua taxa.'},

/* ================================================================ 7.1 */
{t:'h2', num:'7.1', text:'O amostrador e o espectro amostrado'},
{t:'h3', text:'Amostragem por trem de impulsos'},
{t:'p', text:'A amostragem é modelada como uma multiplicação. A função de amostragem é um trem de impulsos de período $T$, e o sinal amostrado é o produto do sinal por ela. O modelo mantém o sinal amostrado como função do tempo contínuo, então a transformada de Fourier do Capítulo 5 se aplica a ele.'},
{t:'eqbox', cap:'Amostragem por trem de impulsos',
 tex:['p(t)=\\sum_{n=-\\infty}^{\\infty}\\delta(t-nT),\\qquad x_p(t)=x(t)\\,p(t)',
      '\\begin{aligned}x_p(t)&=x(t)\\sum_{n=-\\infty}^{\\infty}\\delta(t-nT)\\\\&=\\sum_{n=-\\infty}^{\\infty}x(t)\\,\\delta(t-nT)\\\\&=\\sum_{n=-\\infty}^{\\infty}x(nT)\\,\\delta(t-nT)\\end{aligned}'],
 after:'O primeiro passo substitui $p(t)$ no produto. O segundo passo leva $x(t)$ para dentro da soma, porque a multiplicação é distributiva em relação à adição. O terceiro passo usa a propriedade de amostragem $x(t)\\delta(t-nT)=x(nT)\\delta(t-nT)$: um impulso é nulo em todo lugar, exceto no seu próprio instante, então só o valor de $x$ em $t=nT$ sobrevive.'},
{t:'box', hd:'Como se desenha um impulso', html:'Um impulso é desenhado como uma seta cuja <b>altura é o seu peso</b>. Num gráfico de $x_p(t)$, a seta em $t=nT$ chega, portanto, a $x(nT)$, e as pontas das setas traçam o próprio sinal. As setas são pesos, não valores de uma função. Uma amostra igual a zero não gera seta nenhuma.'},
{t:'p', text:'Este capítulo usa um único sinal de referência, $x(t)=\\bigl(\\sin(\\pi t)/(\\pi t)\\bigr)^{2}$. Sua transformada é um triângulo de pico 1 que chega a zero em $|\\omega|=2\\pi$ rad/s (o Exemplo 7.5 deduz um espectro com essa forma). Assim, a maior frequência angular que ele contém é $\\omega_M=2\\pi$ rad/s.'},
{t:'figrow', n:2, items:[
 {svg:()=>{ const a=ax2({xr:[-2.2,2.2],yr:[-0.15,1.35],xlabel:'t\\;[\\text{s}]',ylabel:'x(t),\\;p(t)',yticksOverride:[0,0.5,1]});
   for(let n=-8;n<=8;n++) a.impulse(n*0.25,1,{color:C.h,label:false,width:1.4});
   a.curve(xB,{color:C.in,n:1600}); return a.svg(); },
  cap:'O sinal de referência $x(t)=\\bigl(\\sin(\\pi t)/(\\pi t)\\bigr)^{2}$ e o trem de impulsos $p(t)$ com $T=0.25$ s, cada impulso de peso 1.', short:'O sinal de referência e o trem de impulsos, $T=0.25$ s.'},
 {svg:()=>{ const a=ax2({xr:[-2.2,2.2],yr:[-0.15,1.35],xlabel:'t\\;[\\text{s}]',ylabel:'x_p(t)',yticksOverride:[0,0.5,1]});
   a.curve(xB,{color:C.in,width:1.2,dash:'4 5',n:1600});
   D(n=>xB(n*0.25),-8,8).forEach(([n,v])=>{ if(v>0.012) a.impulse(n*0.25,v,{color:C.mid,label:false}); });
   return a.svg(); },
  cap:'O produto $x_p(t)=x(t)\\,p(t)$. Cada impulso agora tem peso $x(nT)$, então as pontas das setas traçam $x(t)$, tracejado.', short:'O sinal amostrado $x_p(t)$, $T=0.25$ s.'}
]},

{t:'h3', text:'Amostras como sequência'},
{t:'p', text:'O amostrador guarda só os números $x(nT)$. Escritos como uma sequência, eles são'},
{t:'eq', tex:'x_p[n]=x(nT),\\qquad n=0,\\pm1,\\pm2,\\dots'},
{t:'p', text:'O resto do capítulo pergunta quando esses números bastam para reconstruir $x(t)$. O período $T$ espalha as setas no tempo, mas a sequência guarda exatamente um número para cada seta. Para o sinal de referência, $x(t)=0$ pela primeira vez em $t=1$ s, porque $\\sin(\\pi\\cdot1)=0$. Com $T=0.2$ s, o instante $nT=1$ s corresponde a $n=1/0.2=5$, então $x_p[5]$ é a primeira amostra nula depois de $n=0$.'},

{t:'h3', text:'A taxa, em radianos por segundo e em hertz'},
{t:'p', text:'Uma taxa de amostragem pode ser dada como frequência angular ou em hertz. As duas formas são definidas aqui para que suas unidades fiquem distintas.'},
{t:'eqbox', cap:'Taxa de amostragem, as duas leituras',
 tex:['\\omega_s=\\frac{2\\pi}{T}\\ \\left[\\frac{\\text{rad}}{\\text{s}}\\right],\\qquad f_s=\\frac{1}{T}\\ [\\text{Hz}],\\qquad \\omega_s=2\\pi f_s'],
 after:'$\\omega_s$ é a frequência <b>angular</b> de amostragem. É o ângulo que $\\cos(\\omega_st)$ percorre por segundo, e ele percorre $2\\pi$ rad em cada período $T$. $f_s$ é a frequência de amostragem em hertz, o número de amostras tomadas por segundo. Todo espectro das Seções 7.1 a 7.4 é traçado em função de $\\omega$ em rad/s, então $\\omega_s$ é o símbolo de trabalho; a leitura em hertz aparece onde se cita uma taxa física.'},
{t:'box', kind:'err', hd:'O fator $2\\pi$', html:'Chamar $2\\pi/T$ de frequência de amostragem e depois lê-la em hertz é um deslize caro. Com $T=0.25$ ms $=2.5\\times10^{-4}$ s, as duas leituras são $\\omega_s=2\\pi/(2.5\\times10^{-4})=8000\\pi$ rad/s e $f_s=1/(2.5\\times10^{-4})=4000$ Hz. Elas diferem por $2\\pi$, e uma resposta que as mistura erra por esse fator em todo lugar onde é usada. O mesmo vale para o sinal: uma largura de banda de $\\omega_M$ rad/s corresponde a $f_M=\\omega_M/2\\pi$ hertz.'},
{t:'p', text:'Uma multiplicação testa qualquer par de valores: sempre $\\omega_sT=2\\pi$, e sempre $f_sT=1$. Por exemplo, um sensor que toma 200 amostras por segundo tem $f_s=200$ Hz, logo $\\omega_s=2\\pi f_s=2\\pi\\times200=400\\pi$ rad/s; a verificação é $400\\pi\\times\\frac{1}{200}=2\\pi$.'},

{t:'h3', text:'A transformada do trem de impulsos'},
{t:'p', text:'Multiplicação no tempo é convolução na frequência. Assim, o espectro de $x_p(t)$ exige a transformada do trem de impulsos $p(t)$. Quatro passos dão o resultado. O Passo 1 escreve o produto como uma convolução. O Passo 2 encontra $P(j\\omega)$ a partir da série de Fourier de $p(t)$. Os Passos 3 e 4 substituem $P$ e calculam a convolução com a propriedade de peneiramento.'},
{t:'p', text:'O Passo 1 é a propriedade da multiplicação do Capítulo 5. Um produto no tempo é uma convolução na frequência, dividida por $2\\pi$; o $1/2\\pi$ é o mesmo fator que aparece na transformada inversa.'},
{t:'eq', tex:'X_p(j\\omega)=\\frac{1}{2\\pi}\\bigl[X(j\\omega)*P(j\\omega)\\bigr]=\\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}X(j\\theta)\\,P\\bigl(j(\\omega-\\theta)\\bigr)\\,\\d\\theta.'},
{t:'eqbox', cap:'Passo 2a: a série de Fourier do trem de impulsos',
 tex:['p(t)=\\sum_{k=-\\infty}^{\\infty}a_k\\,e^{jk\\omega_st},\\qquad \\omega_s=\\frac{2\\pi}{T}',
      '\\begin{aligned}a_k&=\\frac{1}{T}\\int_{-T/2}^{T/2}p(t)\\,e^{-jk\\omega_st}\\,\\d t\\\\&=\\frac{1}{T}\\int_{-T/2}^{T/2}\\delta(t)\\,e^{-jk\\omega_st}\\,\\d t\\\\&=\\frac{1}{T}\\,e^{-jk\\omega_s\\cdot0}=\\frac{1}{T}\\end{aligned}'],
 after:'$p(t)$ é periódico com período $T$, então tem uma série de Fourier com frequência fundamental $\\omega_s=2\\pi/T$. A integral do coeficiente percorre um período, $-T/2<t<T/2$. Só o impulso em $n=0$ fica dentro dessa janela, então ali $p(t)$ é igual a $\\delta(t)$. A propriedade de peneiramento então calcula a exponencial em $t=0$, onde ela vale 1. Todo coeficiente é o mesmo número, $1/T$.'},
{t:'eqbox', cap:'Passo 2b: a transformada do trem de impulsos',
 tex:['e^{jk\\omega_st}\\;\\longleftrightarrow\\;2\\pi\\,\\delta(\\omega-k\\omega_s)',
      'P(j\\omega)=\\sum_{k=-\\infty}^{\\infty}\\frac{1}{T}\\cdot2\\pi\\,\\delta(\\omega-k\\omega_s)=\\frac{2\\pi}{T}\\sum_{k=-\\infty}^{\\infty}\\delta(\\omega-k\\omega_s)'],
 after:'A primeira linha é o par de transformadas de uma exponencial complexa. A transformada é linear, então cada termo da série se transforma separadamente e a constante $1/T$ passa direto. Um trem de impulsos com espaçamento $T$ no tempo é, portanto, um trem de impulsos com espaçamento $\\omega_s$ na frequência, com peso $2\\pi/T$ em cada impulso. Por exemplo, $T=0.1$ s coloca os impulsos de $P(j\\omega)$ a $\\omega_s=2\\pi/0.1=20\\pi$ rad/s uns dos outros.'},
{t:'figrow', n:2, items:[
 {svg:()=>{ const a=ax2({xr:[-2.2,2.2],yr:[-0.15,1.35],xlabel:'t\\;[\\text{s}]',ylabel:'p(t)',yticksOverride:[0,1]});
   for(let n=-5;n<=5;n++) a.impulse(n*0.4,1,{color:C.h,label:false}); return a.svg(); },
  cap:'O trem de impulsos $p(t)$ com $T=0.4$ s: peso $1$ a cada $0.4$ s.', short:'O trem de impulsos $p(t)$, $T=0.4$ s.'},
 {svg:()=>{ const ws=5*PI;
   const a=ax2({xr:[-16*PI,16*PI],yr:[-1,21],xpi:5*PI,xlabel:'\\omega\\;[\\text{rad/s}]',ylabel:'P(j\\omega)',yticksOverride:[0,5*PI],ytickfmt:P.piTick});
   for(let k=-3;k<=3;k++) a.impulse(k*ws,ws,{color:C.h,label:false});
   a.note(0.5*PI,18.6,'\\text{peso}\\;\\tfrac{2\\pi}{T}=5\\pi',{tex:true,anchor:'start',color:C.h,fs:13});
   return a.svg(); },
  cap:'Sua transformada $P(j\\omega)$: um impulso a cada $\\omega_s=5\\pi$ rad/s, cada um desenhado com altura igual ao seu peso $2\\pi/T=5\\pi$.', short:'A transformada $P(j\\omega)$ do trem de impulsos, $T=0.4$ s.'}
]},

{t:'h3', text:'O espectro de um sinal amostrado'},
{t:'p', text:'O Passo 3 substitui $P$ do Passo 2b na convolução do Passo 1. O Passo 4 calcula a integral com a propriedade de peneiramento.'},
{t:'eq', tex:'\\begin{aligned}X_p(j\\omega)&=\\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}X(j\\theta)\\,\\frac{2\\pi}{T}\\sum_{k=-\\infty}^{\\infty}\\delta(\\omega-\\theta-k\\omega_s)\\,\\d\\theta\\\\&=\\frac{1}{T}\\sum_{k=-\\infty}^{\\infty}\\int_{-\\infty}^{\\infty}X(j\\theta)\\,\\delta\\bigl(\\theta-(\\omega-k\\omega_s)\\bigr)\\,\\d\\theta\\\\&=\\frac{1}{T}\\sum_{k=-\\infty}^{\\infty}X\\bigl(j(\\omega-k\\omega_s)\\bigr).\\end{aligned}'},
{t:'p', text:'Na segunda linha, as constantes $1/2\\pi$ e $2\\pi/T$ se multiplicam e dão $1/T$, e a soma sai da integral. O impulso é par, então $\\delta(\\omega-\\theta-k\\omega_s)=\\delta\\bigl(\\theta-(\\omega-k\\omega_s)\\bigr)$; escrevê-lo assim mostra onde ele fica no eixo $\\theta$. Na terceira linha, a propriedade de peneiramento seleciona $X$ em $\\theta=\\omega-k\\omega_s$.'},
{t:'eqbox', cap:'Resultado-chave: o espectro do sinal amostrado',
 tex:['X_p(j\\omega)=\\frac{1}{T}\\sum_{k=-\\infty}^{\\infty}X\\bigl(j(\\omega-k\\omega_s)\\bigr)'],
 after:'Cada termo é uma cópia de $X(j\\omega)$, deslocada para $k\\omega_s$ e multiplicada por $1/T$, não por 1. O filtro de reconstrução da Seção 7.3 tem ganho $T$, o inverso, então os dois andam juntos. Por exemplo, se $X(j0)=2$, $T=0.05$ s e as cópias não se sobrepõem, só a cópia $k=0$ alcança $\\omega=0$, e $X_p(j0)=X(j0)/T=2/0.05=40$.'},
{t:'fig', svg:()=>{ const ws=5*PI, pk=2.5;
  const a=ax({xr:[-11*PI,11*PI],yr:[-0.25,3.4],xpi:5*PI,xlabel:'\\omega\\;[\\text{rad/s}]',ylabel:'X_p(j\\omega)',yticksOverride:[0,1,2.5]});
  for(let k=-2;k<=2;k++) a.curve(w=>tri(w-k*ws,WM,pk),{color:KCOL(k),n:1400});
  a.note(0,pk+0.35,'k=0',{tex:true,anchor:'start',dx:9,color:C.in,fs:13});
  for(const k of [-2,-1,1,2]) a.note(k*ws,pk+0.25,'k='+k,{tex:true,anchor:'middle',color:C.mid,fs:13});
  return a.svg(); },
 cap:'O espectro amostrado do sinal de referência com $T=0.4$ s, logo $\\omega_s=5\\pi$ rad/s. Toda cópia tem altura $1/T=2.5$, e há uma em cada múltiplo de $\\omega_s$.', short:'O espectro amostrado com $T=0.4$ s.'},

{t:'h3', text:'Replicação em qualquer taxa'},
{t:'p', text:'A soma para $X_p(j\\omega)$ percorre todo inteiro $k$ para qualquer valor de $T$. Não há taxa em que as cópias deixem de aparecer, nem taxa em que elas desapareçam.'},
{t:'box', hd:'Os nomes das partes', html:'O termo $k=0$ é $X(j\\omega)/T$, o espectro do próprio sinal, onde ele sempre esteve. É a <b>banda base</b>. Os termos $k=\\pm1,\\pm2,\\dots$ são as <b>cópias</b>, centradas em $\\pm\\omega_s,\\pm2\\omega_s,\\dots$'},
{t:'box', kind:'err', hd:'O centro não é a primeira cópia', html:'A banda base é $k=0$, não uma cópia. Chamá-la de primeira cópia desloca de um todas as contagens seguintes.'},
{t:'p', text:'Só duas coisas mudam com a taxa. As cópias ficam a $\\omega_s=2\\pi/T$ umas das outras, então um amostrador mais lento ($T$ maior) as aproxima. Cada cópia é multiplicada por $1/T$, então um amostrador mais lento também torna cada cópia mais baixa. Reduzir $T$ à metade, portanto, dobra tanto o espaçamento $2\\pi/T$ quanto a altura $1/T$.'},

{t:'h3', text:'Taxa de amostragem e banda de guarda'},
{t:'p', text:'A banda base ocupa $|\\omega|\\le\\omega_M$. A cópia em $k=1$ é $X\\bigl(j(\\omega-\\omega_s)\\bigr)/T$, que é não nula onde $|\\omega-\\omega_s|\\le\\omega_M$, isto é, em $\\omega_s-\\omega_M\\le\\omega\\le\\omega_s+\\omega_M$. Assim, ela começa em $\\omega_s-\\omega_M$. O intervalo entre as duas decide tudo.'},
{t:'eqbox', cap:'Banda de guarda',
 tex:['\\underbrace{(\\omega_s-\\omega_M)}_{\\text{cópia }k=1\\text{ começa}}-\\underbrace{\\omega_M}_{\\text{banda base termina}}=\\omega_s-2\\omega_M'],
 after:'O intervalo pode ser positivo, nulo ou negativo. Por exemplo, com $\\omega_M=3\\pi$ rad/s e $\\omega_s=8\\pi$ rad/s, ele vale $8\\pi-2\\cdot3\\pi=2\\pi$ rad/s.'},
{t:'ul', items:[
 '$\\omega_s>2\\omega_M$, <b>sobreamostragem</b>: o intervalo é positivo e as cópias ficam separadas.',
 '$\\omega_s=2\\omega_M$, <b>a taxa de Nyquist</b>: o intervalo é nulo e as cópias se tocam em $\\pm\\omega_M$.',
 '$\\omega_s<2\\omega_M$, <b>subamostragem</b>: o intervalo é negativo, e cópias vizinhas se sobrepõem e se somam.'
]},
{t:'box', kind:'err', hd:'Tocar já é tarde demais', html:'Em $\\omega_s=2\\omega_M$, uma borda de filtro colocada em $\\omega_M$ ou descarta uma componente que esteja exatamente ali ou deixa entrar a borda da cópia seguinte. Por isso, a taxa deve satisfazer $\\omega_s>2\\omega_M$, estritamente. O Exemplo 7.1 mostra um sinal que perde uma componente inteira na fronteira.'},
{t:'figrow', n:3, items:[
 {svg:()=>{ const ws=5*PI, pk=2.5;
   const a=ax3({xr:[-8*PI,8*PI],yr:[-0.2,3.5],xpi:4*PI,xlabel:'\\omega',ylabel:'X_p(j\\omega)'});
   for(let k=-2;k<=2;k++) a.curve(w=>tri(w-k*ws,WM,pk),{color:KCOL(k),n:1200});
   a.span(WM,ws-WM,3.0,'\\pi',{color:C.out,fs:12,tex:true});
   return a.svg(); },
  cap:'Sobreamostragem, $\\omega_s=5\\pi$ rad/s: uma banda de guarda de $\\pi$ rad/s.'},
 {svg:()=>{ const ws=4*PI, pk=2;
   const a=ax3({xr:[-8*PI,8*PI],yr:[-0.2,3.0],xpi:4*PI,xlabel:'\\omega',ylabel:'X_p(j\\omega)'});
   for(let k=-2;k<=2;k++) a.curve(w=>tri(w-k*ws,WM,pk),{color:KCOL(k),n:1200});
   a.vline(WM,{color:C.coral}); a.vline(-WM,{color:C.coral});
   return a.svg(); },
  cap:'A taxa de Nyquist, $\\omega_s=4\\pi=2\\omega_M$: a banda de guarda é nula.'},
 {svg:()=>{ const ws=3*PI, pk=1.5;
   const a=ax3({xr:[-8*PI,8*PI],yr:[-0.2,3.0],xpi:4*PI,xlabel:'\\omega',ylabel:'X_p(j\\omega)'});
   for(let k=-3;k<=3;k++) a.curve(w=>tri(w-k*ws,WM,pk),{color:KCOL(k),width:1.3,dash:'4 4',n:1200});
   a.curve(w=>rep(w,WM,pk,ws,4),{color:C.err,width:2.4,n:1600});
   return a.svg(); },
  cap:'Subamostragem, $\\omega_s=3\\pi$ rad/s: as cópias se somam. A curva vermelha cheia é a soma delas.'}
]},

/* ================================================================ 7.2 */
{t:'h2', num:'7.2', text:'Aliasing e o teorema da amostragem'},
{t:'h3', text:'Aliasing'},
{t:'p', text:'<b>Aliasing</b> é a sobreposição de cópias vizinhas em $X_p(j\\omega)$. A banda base termina em $\\omega_M$, e a cópia $k=1$ começa em $\\omega_s-\\omega_M$. Elas se sobrepõem exatamente quando a cópia começa antes de a banda base terminar:'},
{t:'eq', tex:'\\omega_s-\\omega_M<\\omega_M\\quad\\Longleftrightarrow\\quad\\omega_s<2\\omega_M.'},
{t:'p', text:'A sobreposição vai, então, de $\\omega_s-\\omega_M$ a $\\omega_M$, e sua largura é $\\omega_M-(\\omega_s-\\omega_M)=2\\omega_M-\\omega_s$. Para o sinal de referência, com $\\omega_M=2\\pi$ rad/s, amostrado em $\\omega_s=3.5\\pi$ rad/s, a sobreposição vai de $1.5\\pi$ a $2\\pi$ e tem $0.5\\pi$ rad/s de largura.'},
{t:'box', kind:'err', hd:'Replicação não é aliasing', html:'Às vezes se diz que, abaixo da taxa de Nyquist, o espectro deixa de ser replicado. Isso é falso. A fórmula de $X_p(j\\omega)$ não tem condição nenhuma, então as cópias existem em qualquer taxa; abaixo da taxa de Nyquist, elas <b>se sobrepõem</b>. A replicação é o que a amostragem faz. O aliasing é a sobreposição das cópias que a amostragem criou.'},

{t:'h3', text:'Por que o aliasing não pode ser desfeito'},
{t:'p', text:'Onde duas cópias se encontram, o amostrador guarda um único número, que é a soma de duas contribuições. Perto da banda base, em $0<\\omega<\\omega_M$, as duas são a banda base e a cópia $k=1$:'},
{t:'eq', tex:'X_p(j\\omega)=\\frac{1}{T}\\Bigl[\\underbrace{X(j\\omega)}_{\\text{desejada}}+\\underbrace{X\\bigl(j(\\omega-\\omega_s)\\bigr)}_{\\text{intrusa}}\\Bigr].'},
{t:'p', text:'Um filtro multiplica $X_p(j\\omega)$ frequência a frequência. Ele pode manter ou remover intervalos inteiros de $\\omega$, mas não pode separar um valor guardado nos dois números que foram somados para formá-lo. $X_p(j\\omega)$ ainda é igual a $X(j\\omega)/T$ sozinho apenas onde nenhuma cópia chega, isto é, em $|\\omega|<\\omega_s-\\omega_M$. Em $\\omega_s=3.4\\pi$ rad/s, o sinal de referência mantém essa forma só em $|\\omega|<3.4\\pi-2\\pi=1.4\\pi$.'},
{t:'fig', svg:()=>{ const ws=2.6*PI, pk=1.3, ov=w=>{ const r=w-Math.floor(w/ws)*ws; return r>=ws-WM-1e-9 && r<=WM+1e-9; };
  const a=ax({xr:[-2.4*PI,2.4*PI],yr:[-0.2,1.75],xpi:PI,xlabel:'\\omega\\;[\\text{rad/s}]',ylabel:'X_p(j\\omega)',yticksOverride:[0,1.3]});
  a.area(w=>rep(w,WM,pk,ws,2),ws-WM,WM,{color:wash(C.err,.22),n:120});
  a.area(w=>rep(w,WM,pk,ws,2),-WM,WM-ws,{color:wash(C.err,.22),n:120});
  for(let k=-1;k<=1;k++){ a.curve(w=>ov(w)?NaN:tri(w-k*ws,WM,pk),{color:KCOL(k),n:1600});
    a.curve(w=>ov(w)?tri(w-k*ws,WM,pk):NaN,{color:KCOL(k),n:1600,width:1.3,dash:'4 4'}); }
  a.curve(w=>ov(w)?rep(w,WM,pk,ws,2):NaN,{color:C.err,n:1600,width:2.6});
  return a.svg(); },
 cap:'O sinal de referência amostrado em $\\omega_s=2.6\\pi$ rad/s, perto da banda base. Dentro dos intervalos vermelhos, a banda base, em ciano, e uma cópia, em violeta, contribuem ambas, e o amostrador guarda só a soma delas, em vermelho.', short:'Aliasing perto da banda base em $\\omega_s=2.6\\pi$ rad/s.'},
{t:'box', kind:'ok', hd:'O único remédio é a prevenção', html:'Aumente $\\omega_s$ acima de $2\\omega_M$, ou remova as altas frequências de $x(t)$ <b>antes</b> do amostrador. A segunda opção é o filtro anti-aliasing da Seção 7.4.'},

{t:'h3', text:'O teorema da amostragem'},
{t:'eqbox', cap:'Resultado-chave: o teorema da amostragem',
 tex:['X(j\\omega)=0\\ \\text{ para }\\ |\\omega|>\\omega_M \\quad\\text{e}\\quad \\omega_s>2\\omega_M',
      '\\Longrightarrow\\quad x(t)\\ \\text{é determinado de forma única por}\\ x(nT),\\ n=0,\\pm1,\\pm2,\\dots'],
 after:'O sinal é recuperado passando $x_p(t)$ por um filtro passa-baixas ideal de ganho $T$ e frequência de corte $\\omega_c$, com $\\omega_M<\\omega_c<\\omega_s-\\omega_M$. A grandeza $2\\omega_M$ é a <b>taxa de Nyquist</b> do sinal, e $\\omega_s$ deve ficar estritamente acima dela. A hipótese importa: sem uma limitação de banda, não existe $\\omega_M$, e o teorema não diz nada.'},
{t:'p', text:'O intervalo da frequência de corte vem da banda de guarda. O filtro deve deixar passar toda a banda base, então $\\omega_c>\\omega_M$. Ele deve barrar a cópia mais baixa, que começa em $\\omega_s-\\omega_M$, então $\\omega_c<\\omega_s-\\omega_M$. Por exemplo, com $\\omega_M=2\\pi$ e $\\omega_s=7\\pi$ rad/s, o intervalo é $2\\pi<\\omega_c<7\\pi-2\\pi=5\\pi$, então $\\omega_c=4\\pi$ serve, enquanto $1.5\\pi$ corta a banda base e $5.5\\pi$ deixa passar uma cópia.'},
{t:'fig', svg:()=>{ const ws=6*PI, pk=3, wc=3*PI;
  const a=ax({xr:[-9*PI,9*PI],yr:[-0.3,4.4],xpi:2*PI,xlabel:'\\omega\\;[\\text{rad/s}]',ylabel:'X_p(j\\omega)',yticksOverride:[0,3]});
  a.area(w=>rep(w,WM,pk,ws,2),-wc,wc,{color:wash(C.out,.25),n:900});
  for(let k=-1;k<=1;k++) a.curve(w=>tri(w-k*ws,WM,pk),{color:KCOL(k),n:1600});
  a.rect(-wc,0,wc,3.45,{stroke:C.h,dash:'7 5',width:2});
  a.span(WM,ws-WM,3.9,'',{color:C.coral});
  a.note(ws-WM,3.75,'\\omega_M<\\omega_c<\\omega_s-\\omega_M',{anchor:'start',dx:8,color:C.coral,fs:13,tex:true});
  return a.svg(); },
 cap:'O sinal de referência, $\\omega_M=2\\pi$ rad/s, amostrado em $\\omega_s=6\\pi$ rad/s. A caixa âmbar tracejada é um filtro passa-baixas com $\\omega_c=3\\pi$, a área verde é o que ele deixa passar, e o colchete coral é o intervalo em que $\\omega_c$ pode ficar.', short:'O filtro de reconstrução e seu intervalo admissível de frequência de corte.'},

{t:'h3', text:'Por que a desigualdade é estrita'},
{t:'p', text:'Coloque $\\omega_s=2\\omega_M$ na condição da frequência de corte:'},
{t:'eq', tex:'\\omega_M<\\omega_c<\\underbrace{2\\omega_M-\\omega_M}_{\\omega_s-\\omega_M}=\\omega_M.'},
{t:'p', text:'Nenhum número $\\omega_c$ satisfaz $\\omega_M<\\omega_c<\\omega_M$, então não há filtro admissível na própria taxa de Nyquist. Um enunciado com $\\omega_s\\ge2\\omega_M$ prometeria um filtro que sua própria condição de corte exclui.'},
{t:'box', kind:'warn', hd:'Um filtro real precisa de folga', html:'Um filtro real não pode saltar da passagem para a rejeição; ele precisa de espaço entre a borda da banda e a primeira cópia. Por isso, a taxa é escolhida com uma banda de guarda acima de $2\\omega_M$. Se o filtro precisa de uma folga de pelo menos $\\pi$ rad/s e $\\omega_M=2\\pi$ rad/s, então $\\omega_s-2\\omega_M\\ge\\pi$ dá $\\omega_s\\ge4\\pi+\\pi=5\\pi$ rad/s.'},

{t:'ex', hd:'Exemplo 7.1 — a fronteira da taxa de Nyquist', rows:[
 ['Dados','$x(t)=1+\\cos(2000\\pi t)+\\sin(4000\\pi t)$, amostrado exatamente em $\\omega_s=2\\omega_M=8000\\pi$ rad/s.'],
 ['Pedido','O que resta do termo $\\sin(4000\\pi t)$ após a amostragem, e o que um cosseno na mesma frequência daria.'],
 ['Método','Use a soma do espectro amostrado, porque uma cópia pode cair sobre uma raia da banda base e cancelá-la. Localize toda contribuição para $X_p$ em $\\omega=+4000\\pi$ e depois confirme o resultado pelos valores das amostras no tempo.'],
 ['Solução','A maior frequência presente é $4000\\pi$ rad/s, logo $\\omega_M=4000\\pi$ rad/s e $$T=\\frac{2\\pi}{\\omega_s}=\\frac{2\\pi}{8000\\pi}=\\frac{1}{4000}\\ \\text{s}=0.25\\ \\text{ms},\\qquad\\frac{1}{T}=4000.$$ O seno tem transformada $\\frac{\\pi}{j}\\bigl[\\delta(\\omega-4000\\pi)-\\delta(\\omega+4000\\pi)\\bigr]$; o Exemplo 7.3 deduz esse par. Escreva a soma do espectro amostrado para esse termo e mantenha os termos $k=0$ e $k=1$: $$\\begin{aligned}k=0:&\\quad\\frac{1}{T}\\cdot\\frac{\\pi}{j}\\bigl[\\delta(\\omega-4000\\pi)-\\delta(\\omega+4000\\pi)\\bigr]\\\\k=1:&\\quad\\frac{1}{T}\\cdot\\frac{\\pi}{j}\\bigl[\\delta(\\omega-8000\\pi-4000\\pi)-\\delta(\\omega-8000\\pi+4000\\pi)\\bigr]\\\\&=\\frac{1}{T}\\cdot\\frac{\\pi}{j}\\bigl[\\delta(\\omega-12000\\pi)-\\delta(\\omega-4000\\pi)\\bigr].\\end{aligned}$$ O termo $k=1$ substitui $\\omega$ por $\\omega-\\omega_s$, o que move cada impulso $8000\\pi$ para cima. O impulso que estava em $-4000\\pi$ passa a ficar em $-4000\\pi+8000\\pi=+4000\\pi$, e mantém seu sinal algébrico negativo. Em $\\omega=+4000\\pi$, os dois pesos se somam: $$\\frac{1}{T}\\cdot\\frac{\\pi}{j}-\\frac{1}{T}\\cdot\\frac{\\pi}{j}=\\frac{4000\\pi}{j}-\\frac{4000\\pi}{j}=0.$$ O mesmo cancelamento acontece em $-4000\\pi$, onde a cópia $k=-1$ traz o impulso de $+4000\\pi$ para baixo em $8000\\pi$. Assim, o termo em seno está ausente do sinal amostrado. O termo em cosseno $\\cos(2000\\pi t)$ não é afetado: sua raia em $-2000\\pi$ vai para $-2000\\pi+8000\\pi=6000\\pi$, que fica fora da banda base.'],
 ['Verificação','Os valores das amostras do seno são $$\\sin(4000\\pi\\,nT)=\\sin\\Bigl(4000\\pi\\cdot\\frac{n}{4000}\\Bigr)=\\sin(\\pi n)=0\\quad\\text{para todo inteiro }n.$$ Toda amostra cai num cruzamento por zero, então o amostrador nunca vê o termo. Um cosseno na mesma frequência se comporta de outro modo: $\\cos(4000\\pi n/4000)=\\cos(\\pi n)=(-1)^{n}$, então suas amostras são $+1$ e $-1$, alternadamente. Na taxa de fronteira, o resultado depende da fase da componente, por isso a taxa de fronteira não é confiável.'],
 ['Correção','Acrescente uma banda de guarda. Com $\\omega_g=1000\\pi$ rad/s, a taxa passa a ser $\\omega_s=2\\omega_M+\\omega_g=8000\\pi+1000\\pi=9000\\pi$ rad/s, logo $$T=\\frac{2\\pi}{9000\\pi}=\\frac{1}{4500}\\ \\text{s}\\approx222.2\\ \\mu\\text{s}.$$ O intervalo de corte $\\omega_M<\\omega_c<\\omega_s-\\omega_M$ passa a ser $4000\\pi<\\omega_c<9000\\pi-4000\\pi=5000\\pi$ rad/s, que não está mais vazio.']
]},
{t:'figrow', n:2, items:[
 {svg:()=>{ const K=v=>v*PI, a=ax2({xr:[-K(10000),K(10000)],yr:[-1.75,1.75],xlabel:'\\omega\\;[\\text{rad/s}]',ylabel:'j\\,X_p(j\\omega)',
     yticksOverride:[],xticksOverride:[-K(8000),K(8000)],xtickfmt:P.piTick});
   a.impulse(K(4000),1.15,{color:C.in,label:false}); a.impulse(-K(4000),-1.15,{color:C.in,label:false});
   a.impulse(K(4000)+K(250),-1.15,{color:C.mid,label:false}); a.impulse(-K(4000)-K(250),1.15,{color:C.mid,label:false});
   a.note(K(4000),-1.55,'4000\\pi',{anchor:'start',dx:14,color:C.muted,fs:12,tex:true});
   a.note(-K(4000),1.35,'-4000\\pi',{anchor:'end',dx:-14,color:C.muted,fs:12,tex:true});
   return a.svg(); },
  cap:'O termo em seno de $X_p(j\\omega)$, multiplicado por $j$. Em $\\pm4000\\pi$, a raia da banda base, em ciano, encontra uma raia de sinal algébrico oposto trazida pela cópia $k=\\pm1$, em violeta; elas são desenhadas um pouco afastadas e somam zero.', short:'O termo em seno se cancela na taxa de Nyquist.'},
 {svg:()=>{ const a=ax2({xr:[0,1.6],yr:[-1.45,1.55],xlabel:'t\\;[\\text{ms}]',ylabel:'x(t)',yticksOverride:[-1,0,1],xticksOverride:[0.25,0.5,0.75,1,1.25,1.5]});
   a.curve(t=>Math.sin(4*PI*t),{color:C.in,n:1600,dash:'8 5'});
   a.stem(D(n=>0,0,6).map(([n])=>[n*0.25,0]),{color:C.mid,r:4.4,showZero:true});
   return a.svg(); },
  cap:'O tom na borda da banda, $\\sin(4000\\pi t)$, com $t$ em ms, e suas amostras com $T=0.25$ ms. Toda amostra fica num cruzamento por zero.', short:'Amostras do seno na borda da banda, na taxa de Nyquist.'}
]},

{t:'ex', hd:'Exemplo 7.2 — um sinal em três taxas', rows:[
 ['Dados','O sinal de referência $x(t)=\\bigl(\\sin(\\pi t)/(\\pi t)\\bigr)^{2}$, cuja transformada é um triângulo de pico 1 com $\\omega_M=2\\pi$ rad/s. Os períodos são $T_1=0.40$ s, $T_2=0.50$ s e $T_3=2/3$ s.'],
 ['Pedido','Para cada período: a taxa, a banda de guarda e a altura de cada cópia. Qual período permite recuperar $x(t)$?'],
 ['Método','Use as três definições da Seção 7.1, porque a pergunta pede a taxa, a separação e a escala das cópias: $\\omega_s=2\\pi/T$, banda de guarda $\\omega_s-2\\omega_M$ com $2\\omega_M=4\\pi$, e altura da cópia igual a $1/T$ vezes o pico de 1.'],
 ['Solução','Com $\\omega_s$ e a banda de guarda em rad/s, $$\\begin{aligned}T_1=0.40\\ \\text{s}:&\\quad\\omega_s=\\frac{2\\pi}{0.40}=5\\pi,&&\\text{guarda}=5\\pi-4\\pi=+\\pi,&&\\frac{1}{T_1}=\\frac{1}{0.40}=2.5\\\\T_2=0.50\\ \\text{s}:&\\quad\\omega_s=\\frac{2\\pi}{0.50}=4\\pi,&&\\text{guarda}=4\\pi-4\\pi=0,&&\\frac{1}{T_2}=\\frac{1}{0.50}=2\\\\T_3=2/3\\ \\text{s}:&\\quad\\omega_s=\\frac{2\\pi}{2/3}=3\\pi,&&\\text{guarda}=3\\pi-4\\pi=-\\pi,&&\\frac{1}{T_3}=\\frac{3}{2}=1.5\\end{aligned}$$ Dividir por $2/3$ é multiplicar por $3/2$, o que dá a última linha. Só $T_1$ é seguro. $T_2$ fica na fronteira, e em $T_3$ as cópias se sobrepõem por $\\pi$ rad/s de cada lado.'],
 ['Verificação','$\\omega_sT=2\\pi$ em cada linha: $5\\pi\\times0.4=2\\pi$, $4\\pi\\times0.5=2\\pi$, $3\\pi\\times\\frac23=2\\pi$. Além disso, de $T_1$ a $T_3$ o espaçamento cai de $5\\pi$ para $3\\pi$ e a altura de $2.5$ para $1.5$: altura e espaçamento variam juntos, pois ambos são proporcionais a $1/T$. Um esboço com a mesma altura em todas as taxas esconde metade do que a amostragem faz.']
]},
{t:'fig', svg:()=>{ const a=ax({xr:[0,0.9],yr:[0,10.5*PI],xlabel:'T\\;[\\text{s}]',ylabel:'\\omega_s\\;[\\text{rad/s}]',
    xticksOverride:[0.2,0.4,0.6,0.8],xtickfmt:v=>v.toFixed(1),yticksOverride:[2*PI,4*PI,6*PI,8*PI,10*PI],ytickfmt:P.piTick});
  a.rect(0,4*PI,0.9,10.5*PI,{fill:wash(C.out,.11)});
  a.hline(4*PI,{color:C.coral,width:1.6,dash:'6 4',opacity:1});
  a.note(0.88,4.4*PI,'2\\omega_M=4\\pi',{anchor:'end',color:C.coral,fs:13,tex:true});
  a.curve(T=>T<0.19?NaN:2*PI/T,{color:C.in,n:900});
  [[0.4,'T_1',C.out],[0.5,'T_2',C.coral],[2/3,'T_3',C.err]].forEach(([T,l,c])=>{
    a.point(T,2*PI/T,{color:c,r:5});
    if(T>0.6) a.note(T-0.02,2*PI/T-2.3*PI,l,{anchor:'end',color:c,fs:13,tex:true});
    else a.note(T+0.02,2*PI/T+0.5*PI,l,{anchor:'start',color:c,fs:13,tex:true}); });
  return a.svg(); },
 cap:'A taxa $\\omega_s=2\\pi/T$ em função do período $T$. Um período é seguro enquanto seu ponto fica acima da linha coral $2\\omega_M=4\\pi$ rad/s, na faixa verde.', short:'Taxa de amostragem em função do período de amostragem no Exemplo 7.2.'},

{t:'ex', hd:'Exemplo 7.3 — um espectro de raias e sua taxa de Nyquist', rows:[
 ['Dados','$x(t)=1+\\cos(2000\\pi t)+\\sin(4000\\pi t)$.'],
 ['Pedido','$X(j\\omega)$, a largura de banda $\\omega_M$ e a taxa de Nyquist em rad/s e em hertz.'],
 ['Método','Use a linearidade, porque o sinal é uma soma de termos conhecidos. Escreva cada termo como uma soma de exponenciais complexas e transforme termo a termo com $e^{j\\omega_0t}\\leftrightarrow2\\pi\\delta(\\omega-\\omega_0)$. A raia mais distante da origem dá $\\omega_M$.'],
 ['Solução','O par de uma exponencial complexa vale porque a transformada inversa do lado direito é $\\frac{1}{2\\pi}\\int2\\pi\\delta(\\omega-\\omega_0)e^{j\\omega t}\\,\\d\\omega=e^{j\\omega_0t}$, por peneiramento. Transforme termo a termo: $$\\begin{aligned}1&=e^{j0t}\\;\\longleftrightarrow\\;2\\pi\\delta(\\omega)\\\\\\cos(2000\\pi t)&=\\tfrac12e^{j2000\\pi t}+\\tfrac12e^{-j2000\\pi t}\\\\&\\longleftrightarrow\\;\\pi\\delta(\\omega-2000\\pi)+\\pi\\delta(\\omega+2000\\pi)\\\\\\sin(4000\\pi t)&=\\tfrac{1}{2j}e^{j4000\\pi t}-\\tfrac{1}{2j}e^{-j4000\\pi t}\\\\&\\longleftrightarrow\\;\\frac{\\pi}{j}\\delta(\\omega-4000\\pi)-\\frac{\\pi}{j}\\delta(\\omega+4000\\pi)\\end{aligned}$$ O peso de cada impulso é $2\\pi$ vezes o coeficiente de sua exponencial: $2\\pi\\cdot\\tfrac12=\\pi$ e $2\\pi\\cdot\\tfrac{1}{2j}=\\pi/j$. Somar as três linhas dá $$\\begin{aligned}X(j\\omega)=2\\pi\\delta(\\omega)&+\\pi\\bigl[\\delta(\\omega-2000\\pi)+\\delta(\\omega+2000\\pi)\\bigr]\\\\&+\\frac{\\pi}{j}\\bigl[\\delta(\\omega-4000\\pi)-\\delta(\\omega+4000\\pi)\\bigr].\\end{aligned}$$ São cinco impulsos, cada um escrito como função de $\\omega$ para que sua posição possa ser lida. Os mais distantes ficam em $\\pm4000\\pi$, logo $$\\begin{aligned}\\omega_M&=4000\\pi\\ \\text{rad/s},&f_M&=\\frac{\\omega_M}{2\\pi}=2000\\ \\text{Hz},\\\\2\\omega_M&=8000\\pi\\ \\text{rad/s},&2f_M&=4000\\ \\text{Hz}.\\end{aligned}$$ Qualquer taxa que funcione deve ficar estritamente acima de $8000\\pi$ rad/s.'],
 ['Verificação','Inverta os impulsos com $\\frac{1}{2\\pi}\\int X(j\\omega)e^{j\\omega t}\\,\\d\\omega$. O primeiro dá $\\frac{2\\pi}{2\\pi}=1$. O par do cosseno dá $\\frac{\\pi}{2\\pi}\\bigl(e^{j2000\\pi t}+e^{-j2000\\pi t}\\bigr)=\\frac12\\cdot2\\cos(2000\\pi t)=\\cos(2000\\pi t)$. O par do seno dá $\\frac{\\pi}{2\\pi j}\\bigl(e^{j4000\\pi t}-e^{-j4000\\pi t}\\bigr)=\\frac{1}{2j}\\cdot2j\\sin(4000\\pi t)=\\sin(4000\\pi t)$. A soma é $x(t)$. O sinal se repete a cada 1 ms, e seu termo mais rápido está em 2000 Hz.']
]},
{t:'fig', svg:()=>{ const K=v=>v*PI;
  const a=ax({xr:[-K(5200),K(5200)],yr:[-1.6,2.8],xlabel:'\\omega\\;[\\text{rad/s}]',ylabel:'X(j\\omega)',
    yticksOverride:[],xticksOverride:[-K(2000),K(2000),K(4000)],xtickfmt:P.piTick});
  a.impulse(0,2,{color:C.in,label:false}); a.note(0,2,'2\\pi',{tex:true,anchor:'start',dx:8,dy:4,color:C.in,fs:13});
  for(const s of [1,-1]){ a.impulse(s*K(2000),1,{color:C.in,label:false}); a.note(s*K(2000),1,'\\pi',{tex:true,anchor:'start',dx:8,dy:4,color:C.in,fs:13}); }
  a.impulse(K(4000),1,{color:C.mid,label:false}); a.note(K(4000),1,'\\pi/j',{tex:true,anchor:'start',dx:8,dy:4,color:C.mid,fs:13});
  a.impulse(-K(4000),-1,{color:C.mid,label:false}); a.note(-K(4000),-1,'-\\pi/j',{tex:true,anchor:'start',dx:8,dy:10,color:C.mid,fs:13});
  a.note(-K(4000),0.3,'-4000\\pi',{anchor:'middle',color:C.muted,fs:12,tex:true});
  return a.svg(); },
 cap:'O espectro de raias do Exemplo 7.3. Os pesos em ciano são reais. O par em violeta é imaginário, desenhado para cima para $+\\pi/j$ e para baixo para $-\\pi/j$.', short:'O espectro de raias do Exemplo 7.3.'},

{t:'ex', hd:'Exemplo 7.4 — o período de amostragem na taxa de Nyquist', rows:[
 ['Dados','$x(t)=\\dfrac{\\sin(4000\\pi t)}{\\pi t}$.'],
 ['Pedido','Sua transformada, o período de amostragem $T$ na taxa de Nyquist e a altura de cada cópia.'],
 ['Método','Inverta um retângulo de altura 1 para reconhecer o sinal. O retângulo termina em $\\omega_M$, então $\\omega_s=2\\omega_M$, e depois $T=2\\pi/\\omega_s$. Verifique o resultado de três maneiras, porque é aqui que um fator de 1000 se perde com mais facilidade.'],
 ['Solução','Escreva $W=4000\\pi$ e seja $R(j\\omega)$ igual a 1 em $|\\omega|\\le W$ e 0 fora. Sua transformada inversa é $$\\begin{aligned}\\frac{1}{2\\pi}\\int_{-W}^{W}1\\cdot e^{j\\omega t}\\,\\d\\omega&=\\frac{1}{2\\pi}\\left[\\frac{e^{j\\omega t}}{jt}\\right]_{-W}^{W}=\\frac{1}{2\\pi}\\cdot\\frac{e^{jWt}-e^{-jWt}}{jt}\\\\&=\\frac{1}{2\\pi}\\cdot\\frac{2j\\sin(Wt)}{jt}=\\frac{\\sin(Wt)}{\\pi t}.\\end{aligned}$$ O colchete é a primitiva de $e^{j\\omega t}$ em relação a $\\omega$, e $e^{j\\theta}-e^{-j\\theta}=2j\\sin\\theta$ remove o fator $j$ do denominador. Assim, $X(j\\omega)=R(j\\omega)$, e $\\omega_M=W=4000\\pi$ rad/s. A taxa de Nyquist é $\\omega_s=2\\omega_M=8000\\pi$ rad/s, e $$T=\\frac{2\\pi}{\\omega_s}=\\frac{2\\pi}{8000\\pi}=\\frac{1}{4000}\\ \\text{s}=2.5\\times10^{-4}\\ \\text{s}=0.25\\ \\text{ms}.$$ Em hertz, a taxa é $f_s=1/T=4000$ Hz, e cada cópia do retângulo é escalada para a altura $1/T=4000$. Nessa taxa, cópias vizinhas se tocam em $\\pm4000\\pi$.'],
 ['Verificação','Três testes independentes. Primeiro, $\\omega_sT=8000\\pi\\times2.5\\times10^{-4}=2\\pi$; com $0.25$ s, daria $2000\\pi$. Segundo, a escala das cópias é $1/T=4000$; com $0.25$ s, seria $4$. Terceiro, dobrar a taxa deve reduzir o período à metade: em $16000\\pi$ rad/s, $T=2\\pi/(16000\\pi)=1/8000$ s $=125\\ \\mu$s, e $0.25$ ms dividido por $125\\ \\mu$s dá exatamente 2.'],
 ['Atenção','A resposta é um quarto de milissegundo. Cancelar o $\\pi$ mas não o mil dá $0.25$ s, e todos os números seguintes ficam errados por um fator de 1000. Um quarto de segundo entre amostras seriam quatro amostras por segundo para um sinal que contém 2000 Hz: a amostra seguinte viria $0.25\\times2000=500$ ciclos do tom depois.']
]},
{t:'ex', hd:'Exemplo 7.5 — área e pico de um espectro triangular', rows:[
 ['Dados','$x(t)=\\bigl(\\sin(4000\\pi t)/\\pi t\\bigr)^{2}$, o quadrado do sinal do Exemplo 7.4, cuja transformada $R(j\\omega)$ é 1 em $|\\omega|\\le4000\\pi$.'],
 ['Pedido','O pico de $X(j\\omega)$, a largura de banda, o período na taxa de Nyquist e a altura de uma cópia após a amostragem nessa taxa.'],
 ['Método','Use a propriedade da multiplicação, porque o sinal é elevado ao quadrado no tempo. O espectro é então o retângulo convoluído consigo mesmo, dividido por $2\\pi$: um triângulo. Mantenha separados sua área e seu pico.'],
 ['Solução','Escreva $W=4000\\pi$ e $g(t)=\\sin(Wt)/\\pi t$, de modo que $x(t)=g(t)^{2}$ e $G(j\\omega)=R(j\\omega)$ pelo Exemplo 7.4. Elevar ao quadrado no tempo é convoluir na frequência e dividir por $2\\pi$: $$X(j\\omega)=\\frac{1}{2\\pi}\\bigl[R*R\\bigr](\\omega)=\\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}R(j\\theta)\\,R\\bigl(j(\\omega-\\theta)\\bigr)\\,\\d\\theta.$$ O integrando é 1 onde os dois retângulos valem 1, isto é, onde $-W\\le\\theta\\le W$ e $\\omega-W\\le\\theta\\le\\omega+W$ ao mesmo tempo, e 0 nos demais pontos. Para $0\\le\\omega\\le2W$, a sobreposição vai de $\\omega-W$ a $W$ e dá $$\\bigl[R*R\\bigr](\\omega)=\\int_{\\omega-W}^{W}1\\,\\d\\theta=W-(\\omega-W)=2W-\\omega.$$ Para $\\omega$ negativo, o mesmo argumento dá $2W+\\omega$, logo $[R*R](\\omega)=2W-|\\omega|$ em $|\\omega|\\le2W$ e 0 fora: um triângulo. Seu valor na origem, $A$, é a área do retângulo inteiro, e o pico de $X$ é $A$ dividido por $2\\pi$: $$\\begin{aligned}A&=\\bigl[R*R\\bigr](0)=\\int_{-W}^{W}(1)(1)\\,\\d\\theta=2W=8000\\pi,\\\\X_{\\max}&=X(j0)=\\frac{A}{2\\pi}=\\frac{8000\\pi}{2\\pi}=4000.\\end{aligned}$$ O triângulo chega a zero em $2W$, o dobro da meia largura do retângulo, logo $\\omega_M=8000\\pi$ rad/s. A taxa de Nyquist é $2\\omega_M=16000\\pi$ rad/s, e $$T=\\frac{2\\pi}{16000\\pi}=\\frac{1}{8000}\\ \\text{s}=1.25\\times10^{-4}\\ \\text{s}=125\\ \\mu\\text{s}.$$ A altura da cópia é $X_{\\max}/T=4000\\times8000=3.2\\times10^{7}$.'],
 ['Verificação','Essa largura de banda é o dobro da do Exemplo 7.4, então o período deve ser a metade: $125\\ \\mu$s contra $0.25$ ms. Além disso, $\\omega_sT=16000\\pi\\times1.25\\times10^{-4}=2\\pi$.'],
 ['Atenção','$A$ é uma área, e $X_{\\max}$ é o pico de um espectro. Eles diferem por $2\\pi$, então usar um no lugar do outro infla todas as alturas seguintes por esse fator. Toda fórmula posterior usa $X_{\\max}$, nunca $A$.']
]},
{t:'figrow', n:2, items:[
 {svg:()=>{ const W=4000*PI, ws=8000*PI, K=v=>v*PI;
   const a=ax2({xr:[-K(13000),K(13000)],yr:[-0.15,1.45],xlabel:'\\omega\\;[\\text{rad/s}]',ylabel:'T\\,X_p(j\\omega)',
     yticksOverride:[0,1],xticksOverride:[-K(8000),0,K(8000)],xtickfmt:P.piTick});
   const box=(c,col,dash)=>a.poly([[c-W,0],[c-W,1],[c+W,1],[c+W,0]],{color:col,dash});
   box(0,C.in); box(ws,C.mid,'8 5'); box(-ws,C.mid,'8 5');
   return a.svg(); },
  cap:'O Exemplo 7.4 na taxa de Nyquist $8000\\pi$ rad/s, desenhado multiplicado por $T$. O retângulo e suas cópias se tocam em $\\pm4000\\pi$.', short:'O espectro retangular e suas cópias na taxa de Nyquist.'},
 {svg:()=>{ const ws=16000*PI, pk=3.2, K=v=>v*PI;
   const a=ax2({xr:[-K(34000),K(34000)],yr:[-0.2,4.2],xlabel:'\\omega\\;[\\text{rad/s}]',ylabel:'X_p(j\\omega)\\;[\\times10^{7}]',
     yticksOverride:[0,1,2,3.2],ytickfmt:v=>String(v),xticksOverride:[-K(32000),-K(16000),0,K(16000),K(32000)],xtickfmt:P.piTick});
   for(let k=-2;k<=2;k++) a.curve(w=>tri(w-k*ws,K(8000),pk),{color:KCOL(k),n:1600});
   return a.svg(); },
  cap:'O Exemplo 7.5 na sua taxa de Nyquist, $16000\\pi$ rad/s. Cada cópia tem altura $3.2\\times10^{7}$, e cópias vizinhas apenas se tocam.', short:'O espectro triangular e suas cópias na taxa de Nyquist.'}
]},

{t:'h3', text:'Amostragem passa-faixa'},
{t:'p', text:'Um sinal <b>passa-faixa</b> tem $X(j\\omega)=0$ fora de $\\omega_L<|\\omega|<\\omega_H$. Sua largura é $B=\\omega_H-\\omega_L$. O teorema pede $\\omega_s>2\\omega_H$, mas essa condição é suficiente, não necessária. O espectro é vazio abaixo de $\\omega_L$, e, numa taxa menor, as cópias podem cair nesse espaço vazio sem se encontrar.'},
{t:'p', text:'A banda positiva ocupa $\\omega_L<\\omega<\\omega_H$, e suas cópias ocupam $\\omega_L+k\\omega_s<\\omega<\\omega_H+k\\omega_s$. A banda negativa ocupa $-\\omega_H<\\omega<-\\omega_L$, e suas cópias ocupam $-\\omega_H+m\\omega_s<\\omega<-\\omega_L+m\\omega_s$. Toda cópia é um deslocamento de uma dessas duas por um múltiplo de $\\omega_s$, então a figura perto de um intervalo vazio se repete em todos os outros. Basta, portanto, encaixar uma cópia da banda negativa no intervalo entre a cópia $k=-1$ da banda positiva, que termina em $\\omega_H-\\omega_s$, e a própria banda positiva, que começa em $\\omega_L$. Para a cópia $m$, isso exige'},
{t:'eq', tex:'\\begin{aligned}\\omega_H-\\omega_s&\\le-\\omega_H+m\\omega_s&&\\Longleftrightarrow\\quad(m+1)\\,\\omega_s\\ge2\\omega_H,\\\\-\\omega_L+m\\omega_s&\\le\\omega_L&&\\Longleftrightarrow\\quad m\\,\\omega_s\\le2\\omega_L.\\end{aligned}'},
{t:'p', text:'Escreva $n=m+1$. As duas condições juntas dão uma janela de taxas para cada inteiro positivo $n$:'},
{t:'eqbox', cap:'As janelas da amostragem passa-faixa',
 tex:['\\frac{2\\omega_H}{n}\\le\\omega_s\\le\\frac{2\\omega_L}{n-1},\\qquad n=1,2,\\dots,\\Bigl\\lfloor\\frac{\\omega_H}{B}\\Bigr\\rfloor'],
 after:'Para $n=1$, o lado direito tem $n-1=0$ no denominador e não impõe limite superior: é $\\omega_s\\ge2\\omega_H$. Uma janela só não é vazia quando $2\\omega_H/n\\le2\\omega_L/(n-1)$. Multiplique por $n(n-1)/2$: $(n-1)\\omega_H\\le n\\omega_L$, logo $n(\\omega_H-\\omega_L)\\le\\omega_H$, isto é, $n\\le\\omega_H/B$. Numa extremidade de uma janela, as cópias se tocam; como na taxa de Nyquist, uma componente exatamente na borda de uma banda fica então em risco. Quando as cópias ficam separadas, um filtro passa-faixa de ganho $T$ em $\\omega_L<|\\omega|<\\omega_H$ devolve $x(t)$.'},
{t:'ex', hd:'Exemplo 7.6 — amostragem passa-faixa', rows:[
 ['Dados','Um sinal cujo espectro ocupa $8\\pi<|\\omega|<10\\pi$ rad/s.'],
 ['Pedido','Todas as taxas em que as cópias não se sobrepõem. A taxa $7\\pi$ funciona? E $9\\pi$?'],
 ['Método','Calcule $B$ e $\\lfloor\\omega_H/B\\rfloor$ e depois liste as janelas $2\\omega_H/n\\le\\omega_s\\le2\\omega_L/(n-1)$. Verifique a menor taxa deslocando cada metade da banda.'],
 ['Solução','$\\omega_L=8\\pi$, $\\omega_H=10\\pi$, logo $B=2\\pi$ e $\\omega_H/B=5$. A borda inferior é $4B$. As janelas são $$\\begin{aligned}n=1:&\\quad\\omega_s\\ge20\\pi\\\\n=2:&\\quad10\\pi\\le\\omega_s\\le16\\pi\\\\n=3:&\\quad\\tfrac{20\\pi}{3}\\approx6.67\\pi\\le\\omega_s\\le8\\pi\\\\n=4:&\\quad5\\pi\\le\\omega_s\\le\\tfrac{16\\pi}{3}\\approx5.33\\pi\\\\n=5:&\\quad4\\pi\\le\\omega_s\\le4\\pi.\\end{aligned}$$ Assim, $7\\pi$ funciona, porque fica na janela $n=3$. A taxa $9\\pi$ não funciona, porque fica entre $8\\pi$ e $10\\pi$, em nenhuma janela. Uma taxa mais rápida nem sempre é mais segura. A menor taxa é $\\omega_s=2B=4\\pi$ rad/s, cinco vezes menor que $2\\omega_H=20\\pi$.'],
 ['Verificação','Em $\\omega_s=4\\pi$, desloque cada metade da banda por um múltiplo de $\\omega_s$ para dentro de $0\\le\\omega\\le4\\pi$: $$\\begin{aligned}8\\pi<\\omega<10\\pi\\;&\\xrightarrow{\\;-2\\omega_s\\;}\\;0<\\omega<2\\pi,\\\\-10\\pi<\\omega<-8\\pi\\;&\\xrightarrow{\\;+3\\omega_s\\;}\\;2\\pi<\\omega<4\\pi.\\end{aligned}$$ As duas metades se alternam e preenchem o eixo sem se sobrepor. Se a banda subir para $12\\pi<|\\omega|<14\\pi$, então $\\omega_H/B=7$ e a janela $n=7$ é $4\\pi\\le\\omega_s\\le4\\pi$: a menor taxa é de novo $2B=4\\pi$, porque a borda inferior é de novo um múltiplo inteiro de $B$.']
]},
{t:'fig', svg:()=>{ const ws=4*PI, span=12*PI, BL=8*PI, BB=2*PI;
  const lean=u=>u<=1e-9||u>=1-1e-9?NaN:(u<0.7?u/0.7:(1-u)/0.3);
  const cp=(w,k,s)=>{ const c=w-k*ws; return lean(((s>0?c:-c)-BL)/BB); };
  const a=ax({xr:[-span,span],yr:[-0.15,1.4],xpi:4*PI,xlabel:'\\omega\\;[\\text{rad/s}]',ylabel:'T\\,X_p(j\\omega)',yticksOverride:[0,1]});
  for(let k=-6;k<=6;k++) for(const s of [1,-1]) a.curve(w=>cp(w,k,s),{color:k?C.mid:C.in,n:2400,width:k?1.8:2.4});
  return a.svg(); },
 cap:'A banda em $8\\pi<|\\omega|<10\\pi$ rad/s, em ciano, e suas cópias em $\\omega_s=4\\pi$ rad/s, em violeta, desenhadas multiplicadas por $T$. A banda é inclinada, para que uma cópia da metade positiva e uma cópia da metade negativa possam ser distinguidas; elas se alternam ao longo do eixo.', short:'Amostragem passa-faixa em $\\omega_s=4\\pi$ rad/s.'},
{t:'fig', svg:()=>{ const a=ax({h:120,xr:[2*PI,23*PI],yr:[0,1],grid:false,xlabel:'\\omega_s\\;[\\text{rad/s}]',yticksOverride:[],xpi:4*PI,pad:{l:58,r:24,t:14,b:34}});
  a.rect(3*PI,0.25,22*PI,0.75,{fill:wash(C.err,.2)});
  [[4,4],[5,16/3],[20/3,8],[10,16],[20,22]].forEach(([p,q])=>{ const e=q-p<1e-9?0.08:0;
    a.rect((p-e)*PI,0.25,(q+e)*PI,0.75,{fill:wash(C.out,.62)}); });
  return a.svg(); },
 cap:'As taxas de $3\\pi$ a $22\\pi$ rad/s para a banda do Exemplo 7.6: em verde onde as cópias cabem, em vermelho onde se sobrepõem. As janelas verdes são o ponto $4\\pi$, depois de $5\\pi$ a $5.33\\pi$, de $6.67\\pi$ a $8\\pi$, de $10\\pi$ a $16\\pi$, e tudo a partir de $20\\pi$.', short:'As janelas da amostragem passa-faixa do Exemplo 7.6.'},

/* ================================================================ 7.3 */
{t:'h2', num:'7.3', text:'Reconstrução'},
{t:'h3', text:'O filtro de reconstrução ideal'},
{t:'p', text:'Se as cópias estão separadas, recuperar $x(t)$ significa manter a que está na origem e descartar as demais. Um filtro passa-baixas faz exatamente isso.'},
{t:'eqbox', cap:'Filtro de reconstrução ideal',
 tex:['H_r(j\\omega)=\\begin{cases}T,&|\\omega|<\\omega_c\\\\0,&|\\omega|>\\omega_c\\end{cases}\\qquad \\omega_M<\\omega_c<\\omega_s-\\omega_M',
      'X_r(j\\omega)=H_r(j\\omega)\\,X_p(j\\omega)=T\\cdot\\tfrac{1}{T}X(j\\omega)=X(j\\omega)\\;\\Longrightarrow\\;x_r(t)=x(t)'],
 after:'A filtragem multiplica os espectros. Dentro de $|\\omega|<\\omega_c$, só o termo $k=0$ da soma para $X_p(j\\omega)$ é não nulo, e esse termo é $X(j\\omega)/T$; todas as outras cópias começam em $\\omega_s-\\omega_M$ ou além, o que fica fora da banda de passagem. O ganho é $T$ porque a banda base é $X(j\\omega)/T$. A segunda linha só vale quando as cópias não se sobrepõem.'},
{t:'box', kind:'err', hd:'Erro comum: ganho 1', html:'Um filtro de ganho 1 devolve $X(j\\omega)/T$, isto é, $x(t)/T$, e não $x(t)$. Como $T$ muda com a taxa, o erro muda junto.'},
{t:'p', text:'Por exemplo, um sinal com $\\omega_M=2\\pi$ rad/s amostrado em $\\omega_s=10\\pi$ rad/s exige $2\\pi<\\omega_c<10\\pi-2\\pi=8\\pi$. Assim, $\\omega_c=5\\pi$ recupera $x(t)$, enquanto $\\omega_c=\\pi$ corta a banda base e $\\omega_c=9\\pi$ deixa passar as cópias em $\\pm10\\pi$.'},
{t:'fig', svg:()=>{ const ws=6*PI;
  const a=ax({xr:[-9*PI,9*PI],yr:[-0.3,3.9],xpi:3*PI,xlabel:'\\omega\\;[\\text{rad/s}]',ylabel:'X_p(j\\omega),\\;X_r(j\\omega)',yticksOverride:[0,1,3]});
  for(const k of [-1,1]) a.curve(w=>tri(w-k*ws,WM,3),{color:C.mid,n:1400});
  a.curve(w=>tri(w,WM,3),{color:C.in,n:1400});
  a.curve(w=>tri(w,WM,1),{color:C.out,width:2.8,n:1400});
  a.rect(-3*PI,0,3*PI,3.5,{stroke:C.h,dash:'7 5',width:2});
  return a.svg(); },
 cap:'O sinal de referência com $T=1/3$ s, logo $\\omega_s=6\\pi$ rad/s e cada cópia tem altura $1/T=3$. O filtro âmbar tracejado tem ganho $T$ em $|\\omega|<3\\pi$. Ele remove as cópias em $\\pm6\\pi$, em violeta, e reduz a banda base, em ciano, à curva verde $X_r(j\\omega)=X(j\\omega)$, de altura 1.', short:'Reconstrução ideal com $T=1/3$ s.'},

{t:'h3', text:'A cadeia no tempo'},
{t:'p', text:'Dois estágios transformam $x(t)$ em $x_r(t)$. O amostrador transforma $x(t)$ em $x_p(t)=\\sum_nx(nT)\\,\\delta(t-nT)$, um trem de impulsos de período $T$ ponderado pelas amostras. O filtro $H_r(j\\omega)$ transforma $x_p(t)$ em $x_r(t)$. Entre duas amostras, em $t=nT+T/2$, o trem de impulsos é nulo; só a saída do filtro tem valor ali.'},
{t:'box', kind:'err', hd:'Dê nomes distintos aos sinais', html:'A saída do amostrador é $x_p(t)$. O nome $x_r(t)$ pertence à saída do filtro de reconstrução e a nada antes dele. Um diagrama que chama a saída do amostrador de $x_r(t)$ pulou o filtro.'},
{t:'fig', svg:()=>{ const T=0.25;
  const a=ax({xr:[-2,2],yr:[-0.3,1.45],xlabel:'t\\;[\\text{s}]',ylabel:'x(t),\\;x_p(t),\\;x_r(t)',yticksOverride:[0,0.5,1]});
  for(let n=-8;n<=8;n++){ const y=xB(n*T); if(y>0.02) a.impulse(n*T,y,{color:C.mid,label:false,width:1.5}); }
  a.curve(t=>{ let s=0; for(let n=-60;n<=60;n++) s+=xB(n*T)*sinc(PI*(t-n*T)/T); return s; },{color:C.out,width:2.6,n:800});
  a.curve(xB,{color:C.in,width:1.4,dash:'8 5',n:1000});
  return a.svg(); },
 cap:'O sinal de referência, tracejado, a saída do amostrador $x_p(t)$ com $T=0.25$ s, em violeta, e a saída do filtro $x_r(t)$ com $\\omega_c=\\pi/T=4\\pi$ rad/s, em verde. A curva verde fica sobre $x(t)$.', short:'Amostragem e reconstrução no tempo.'},

{t:'h3', text:'Interpolação de banda limitada'},
{t:'p', text:'Filtrar é convoluir com a resposta ao impulso $h_{LP}(t)$ do filtro, e $x_p$ é um trem de impulsos. Assim, a saída é uma soma de cópias deslocadas de $h_{LP}$: cada amostra é substituída por uma curva com a sua altura, e as curvas são somadas. A primeira cadeia abaixo encontra $h_{LP}$ como a transformada inversa de $H_r$; a segunda forma a convolução.'},
{t:'eqbox', cap:'O núcleo e a fórmula de interpolação',
 tex:['\\begin{aligned}h_{LP}(t)&=\\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}H_r(j\\omega)\\,e^{j\\omega t}\\,\\d\\omega=\\frac{1}{2\\pi}\\int_{-\\omega_c}^{\\omega_c}T\\,e^{j\\omega t}\\,\\d\\omega\\\\&=\\frac{T}{2\\pi}\\left[\\frac{e^{j\\omega t}}{jt}\\right]_{-\\omega_c}^{\\omega_c}=\\frac{T}{2\\pi}\\cdot\\frac{e^{j\\omega_ct}-e^{-j\\omega_ct}}{jt}\\\\&=\\frac{T}{2\\pi}\\cdot\\frac{2j\\sin(\\omega_ct)}{jt}=\\frac{T\\sin(\\omega_ct)}{\\pi t}\\end{aligned}',
      '\\begin{aligned}x_r(t)&=x_p(t)*h_{LP}(t)=\\int_{-\\infty}^{\\infty}\\Bigl[\\sum_{n=-\\infty}^{\\infty}x(nT)\\,\\delta(\\tau-nT)\\Bigr]h_{LP}(t-\\tau)\\,\\d\\tau\\\\&=\\sum_{n=-\\infty}^{\\infty}x(nT)\\int_{-\\infty}^{\\infty}\\delta(\\tau-nT)\\,h_{LP}(t-\\tau)\\,\\d\\tau=\\sum_{n=-\\infty}^{\\infty}x(nT)\\,h_{LP}(t-nT)\\end{aligned}'],
 after:'Na primeira cadeia, os limites se reduzem a $\\pm\\omega_c$ porque $H_r$ é nulo fora deles, e $T$ sai como constante. O colchete é a primitiva de $e^{j\\omega t}$ em relação a $\\omega$; depois, $e^{j\\theta}-e^{-j\\theta}=2j\\sin\\theta$ remove o $j$, e $2/2\\pi=1/\\pi$. Em $t=0$, a integral vale $\\frac{1}{2\\pi}\\int_{-\\omega_c}^{\\omega_c}T\\,\\d\\omega=T\\omega_c/\\pi$, que é também o limite de $T\\sin(\\omega_ct)/(\\pi t)$. A segunda cadeia é a integral de convolução com o trem de impulsos no lugar de $x_p$; a soma sai da integral, e a propriedade de peneiramento calcula $h_{LP}$ em $\\tau=nT$ para cada $n$.'},
{t:'eqbox', cap:'Resultado-chave: interpolação de banda limitada',
 tex:['x_r(t)=\\sum_{n=-\\infty}^{\\infty}x(nT)\\,h_{LP}(t-nT)=\\sum_{n=-\\infty}^{\\infty}x(nT)\\,\\frac{T\\sin\\bigl(\\omega_c(t-nT)\\bigr)}{\\pi(t-nT)}'],
 after:'Um núcleo por amostra, multiplicado por ela. A soma é linear nas amostras. Se uma falha dobra uma amostra, de modo que $x(0)$ passa a $2x(0)$, a saída muda de $x(0)\\,h_{LP}(t)$, e essa mudança se espalha por todo $t$, não só por $t=0$.'},

{t:'h3', text:'O núcleo de interpolação'},
{t:'p', text:'A frequência de corte pode estar em qualquer ponto de $\\omega_M<\\omega_c<\\omega_s-\\omega_M$. O meio desse intervalo é $\\frac12\\bigl(\\omega_M+\\omega_s-\\omega_M\\bigr)=\\omega_s/2=\\pi/T$, e essa é a escolha usual. Com $\\omega_c=\\pi/T$, o núcleo fica'},
{t:'eq', tex:'h_{LP}(t)=\\frac{T\\sin(\\pi t/T)}{\\pi t}=\\frac{\\sin(\\pi t/T)}{\\pi t/T}=\\operatorname{sinc}\\Bigl(\\frac{\\pi t}{T}\\Bigr),\\qquad \\operatorname{sinc}(\\theta)=\\frac{\\sin\\theta}{\\theta}.'},
{t:'p', text:'A segunda igualdade divide numerador e denominador por $T$. Em todo este curso, $\\operatorname{sinc}(\\theta)=\\sin\\theta/\\theta$ é a forma <b>não normalizada</b>. Em $t=0$, o núcleo vale $T\\omega_c/\\pi=T(\\pi/T)/\\pi=1$. Em $t=mT$ com $m\\ne0$, ele vale $\\sin(\\pi m)/(\\pi m)=0$. Assim, cada amostra fixa a saída no seu próprio instante e não acrescenta nada nos outros instantes de amostragem: $x_r(mT)=x(mT)$. Outra frequência de corte perde essa propriedade. Com $\\omega_c=1.5\\pi/T$, por exemplo, $h_{LP}(0)=T\\cdot1.5\\pi/(\\pi T)=1.5$.'},
{t:'box', kind:'err', hd:'Mantenha o $\\pi$ dentro do seno', html:'O núcleo é $\\operatorname{sinc}(\\pi t/T)=\\sin(\\pi t/T)/(\\pi t/T)$. Um núcleo escrito como $\\sin(t/T)/(\\pi t/T)$ perdeu um $\\pi$: seus zeros vão para $t=m\\pi T$, fora dos instantes de amostragem. Com $T=1$, o núcleo correto em $t=1$ vale $\\sin(\\pi)/\\pi=0$, enquanto o errado dá $\\sin(1)/\\pi=0.267849$, e essa amostra vaza para a vizinha. Em $t=0$, o núcleo errado nem sequer vale 1: perto de $t=0$, $\\sin t\\approx t$, logo $\\sin(t)/(\\pi t)\\to1/\\pi\\approx0.318$. Qualquer coisa escrita $\\operatorname{sinc}(t/T)$ pertence à outra convenção, a normalizada, e é uma função diferente.'},
{t:'figrow', n:2, items:[
 {svg:()=>{ const bad=u=>Math.abs(u)<1e-9?1/PI:Math.sin(u)/(PI*u);
   const a=ax2({xr:[-4.4,4.4],yr:[-0.42,1.3],xlabel:'t/T',ylabel:'\\text{núcleo}',yticksOverride:[0,0.5,1]});
   a.curve(u=>sinc(PI*u),{color:C.h,n:1600});
   a.curve(bad,{color:C.err,width:2,n:1600,dash:'7 4'});
   for(let m=-4;m<=4;m++) a.point(m,m===0?1:0,{color:C.coral,r:4});
   return a.svg(); },
  cap:'O núcleo $\\operatorname{sinc}(\\pi t/T)$, em âmbar, vale $1$ no seu próprio instante e $0$ em todos os outros. Sem o $\\pi$, em vermelho tracejado, ele erra os instantes.', short:'O núcleo de interpolação e o núcleo sem o $\\pi$.'},
 {svg:()=>{ const T=0.5, pts=samp(xB,T,-9,9);
   const a=ax2({xr:[-3.2,3.2],yr:[-0.45,1.35],xlabel:'t\\;[\\text{s}]',ylabel:'x(t),\\;x_r(t)'});
   pts.forEach(pr=>{ if(Math.abs(pr[0])>3.3||pr[1]<1e-6) return;
     a.curve(t=>pr[1]*sinc(PI*(t-pr[0])/T),{color:C.slate,width:1,opacity:.5,n:900}); });
   a.curve(t=>{ let s=0; for(const [tn,v] of pts) s+=v*sinc(PI*(t-tn)/T); return s; },{color:C.out,width:2.2,n:1600});
   a.curve(xB,{color:C.in,width:1.2,dash:'3 5',opacity:.8,n:1600});
   return a.svg(); },
  cap:'O sinal de referência amostrado com $T=0.5$ s: um núcleo por amostra, em cinza, e a soma deles, em verde. Ela coincide com o original tracejado.', short:'Interpolação de banda limitada como soma de núcleos.'}
]},

{t:'h3', text:'O retentor de ordem zero'},
{t:'p', text:'O filtro ideal não pode ser construído: sua resposta ao impulso começa antes de $t=0$ e nunca termina. Em vez disso, um conversor retém cada amostra até a chegada da seguinte.'},
{t:'eqbox', cap:'Retentor de ordem zero',
 tex:['h_0(t)=\\begin{cases}1,&0\\le t<T\\\\0,&\\text{caso contrário}\\end{cases}\\qquad x_0(t)=x(nT),\\quad nT\\le t<(n+1)T'],
 after:'O retentor substitui cada impulso $x(nT)\\,\\delta(t-nT)$ por um retângulo de altura $x(nT)$ e largura $T$, então sua saída é uma escada.'},
{t:'p', text:'A escada não é $x(t)$. Ao longo de um patamar, de $nT$ a $(n+1)T$, um sinal suave se afasta do valor retido por cerca de $|x\'(t)|\\,T$, porque $x(nT+\\tau)\\approx x(nT)+x\'(nT)\\,\\tau$ e $\\tau$ chega a $T$. Assim, a maior diferença é proporcional a $T$: reduzir $T$ de $0.2$ s para $0.1$ s a reduz mais ou menos à metade, mas ela nunca chega a zero em nenhuma taxa finita.'},
{t:'eqbox', cap:'A resposta em frequência do retentor',
 tex:['\\begin{aligned}H_0(j\\omega)&=\\int_{-\\infty}^{\\infty}h_0(t)\\,e^{-j\\omega t}\\,\\d t=\\int_0^Te^{-j\\omega t}\\,\\d t=\\left[\\frac{e^{-j\\omega t}}{-j\\omega}\\right]_0^T=\\frac{1-e^{-j\\omega T}}{j\\omega}\\\\&=\\frac{e^{-j\\omega T/2}\\bigl(e^{j\\omega T/2}-e^{-j\\omega T/2}\\bigr)}{j\\omega}=\\frac{e^{-j\\omega T/2}\\cdot2j\\sin(\\omega T/2)}{j\\omega}\\\\&=e^{-j\\omega T/2}\\,\\frac{2\\sin(\\omega T/2)}{\\omega}=T\\,e^{-j\\omega T/2}\\,\\frac{\\sin(\\omega T/2)}{\\omega T/2}\\end{aligned}'],
 after:'Os limites se reduzem a $0$ e $T$ porque $h_0$ é nulo nos demais pontos. O colchete é a primitiva de $e^{-j\\omega t}$; calculá-la em $T$ e em $0$ dá $(e^{-j\\omega T}-1)/(-j\\omega)$, que é a fração mostrada. A segunda linha põe $e^{-j\\omega T/2}$ em evidência em $1-e^{-j\\omega T}$, o que deixa $e^{j\\omega T/2}-e^{-j\\omega T/2}=2j\\sin(\\omega T/2)$; o $j$ então se cancela. A última forma multiplica e divide por $T/2$ para mostrar a sinc não normalizada: $H_0(j\\omega)=T\\,e^{-j\\omega T/2}\\operatorname{sinc}(\\omega T/2)$, com $\\operatorname{sinc}(\\theta)=\\sin\\theta/\\theta$. O fator $e^{-j\\omega T/2}$ é um atraso de meio período de amostragem.'},
{t:'p', text:'Três leituras de $|H_0(j\\omega)|=|2\\sin(\\omega T/2)/\\omega|$ o comparam com o filtro ideal de ganho $T$ e frequência de corte $\\omega_s/2=\\pi/T$.'},
{t:'ul', items:[
 'Em $\\omega=0$, $\\sin\\theta/\\theta\\to1$, logo $|H_0(j0)|=T$: o retentor já tem o ganho de que o filtro ideal precisa.',
 'Dentro da banda, ele <b>cai</b>. Na borda $\\omega=\\pi/T$: $|H_0|=2\\sin(\\pi/2)/(\\pi/T)=2T/\\pi\\approx0.64\\,T$.',
 'Fora da banda, ele <b>vaza</b>: é pequeno, mas não nulo, então partes das cópias permanecem. Seu primeiro zero para $\\omega>0$ fica onde $\\omega T/2=\\pi$, isto é, em $\\omega=2\\pi/T=\\omega_s$. Com $T=0.1$ s, isso dá $20\\pi$ rad/s.'
]},
{t:'figrow', n:2, items:[
 {svg:()=>{ const T=0.5, st=[]; for(let n=-6;n<=5;n++){ const y=xB(n*T); st.push([n*T,y],[(n+1)*T,y]); }
   const a=ax2({xr:[-2.5,2.5],yr:[-0.25,1.35],xlabel:'t\\;[\\text{s}]',ylabel:'x(t),\\;x_0(t)',yticksOverride:[0,0.5,1]});
   a.curve(xB,{color:C.in,width:1.4,dash:'8 5',n:1000});
   a.poly(st,{color:C.out,width:2.4});
   for(let n=-5;n<=5;n++) a.point(n*T,xB(n*T),{color:C.mid,r:3.8});
   return a.svg(); },
  cap:'O retentor de ordem zero com $T=0.5$ s: cada amostra do sinal de referência é retida durante um período.', short:'A saída do retentor de ordem zero, $T=0.5$ s.'},
 {svg:()=>{ const T=0.5, e=PI/T;
   const a=ax2({xr:[-10*PI,10*PI],yr:[-0.05,0.72],xpi:4*PI,xlabel:'\\omega\\;[\\text{rad/s}]',ylabel:'|H_0(j\\omega)|',yticksOverride:[0,0.25,0.5]});
   a.area(w=>H0m(w,T),e,10*PI,{color:wash(C.err,.25)}); a.area(w=>H0m(w,T),-10*PI,-e,{color:wash(C.err,.25)});
   a.rect(-e,0,e,T,{stroke:C.h,dash:'7 5',width:1.8});
   a.curve(w=>H0m(w,T),{color:C.h,n:2000});
   return a.svg(); },
  cap:'$|H_0(j\\omega)|$ com $T=0.5$ s comparado ao filtro ideal, tracejado: plano em $T$ até $\\omega_s/2=2\\pi$ rad/s. O retentor cai dentro da banda e vaza fora dela, em vermelho.', short:'A resposta do retentor de ordem zero comparada ao filtro ideal.'}
]},
{t:'ex', hd:'Exemplo 7.7 — ouvindo o retentor', rows:[
 ['Dados','Um tom $x(t)=\\cos(2\\pi f_0t)$ com $f_0=300$ Hz, amostrado a $f_s$ amostras por segundo e reproduzido por um retentor de ordem zero.'],
 ['Pedido','O nível da primeira cópia do tom, relativo ao tom, em $f_s=2000$ Hz e em $f_s=8000$ Hz.'],
 ['Método','A amostragem coloca cópias do tom perto de $f_s\\pm f_0$, $2f_s\\pm f_0$ e assim por diante; a mais próxima fica em $f_s-f_0$. O retentor multiplica cada raia por $|H_0|$, então compare $|H_0|$ em $f_s-f_0$ com $|H_0|$ em $f_0$. Escreva a resposta em hertz com $\\omega=2\\pi f$ e $T=1/f_s$.'],
 ['Solução','Substitua $\\omega=2\\pi f$ e $T=1/f_s$ em $|H_0|=|2\\sin(\\omega T/2)/\\omega|$: $$|H_0(j2\\pi f)|=\\frac{2|\\sin(\\pi f/f_s)|}{2\\pi f}=\\frac{|\\sin(\\pi f/f_s)|}{\\pi f}.$$ Na cópia, $f=f_s-f_0$, o seno vale $\\sin\\bigl(\\pi-\\pi f_0/f_s\\bigr)=\\sin(\\pi f_0/f_s)$, por $\\sin(\\pi-\\theta)=\\sin\\theta$. Assim, os senos se cancelam na razão: $$\\frac{|H_0(j2\\pi(f_s-f_0))|}{|H_0(j2\\pi f_0)|}=\\frac{\\sin(\\pi f_0/f_s)/\\bigl(\\pi(f_s-f_0)\\bigr)}{\\sin(\\pi f_0/f_s)/(\\pi f_0)}=\\frac{f_0}{f_s-f_0}.$$ Em $f_s=2000$ Hz, a cópia fica em $1700$ Hz, com nível relativo $300/1700\\approx0.18$. Em $f_s=8000$ Hz, ela fica em $7700$ Hz, com nível relativo $300/7700\\approx0.039$.'],
 ['Verificação','A razão é menor que 1 sempre que $f_0<f_s/2$, como deve ser para um tom amostrado. Ela cai à medida que $f_s$ sobe: uma taxa maior leva as cópias para cima e as enfraquece. As cópias soam como um zumbido sobre o tom, e aumentar a taxa torna o zumbido mais agudo e mais fraco.']
]},
{t:'h3', text:'Compensação do retentor'},
{t:'p', text:'O retentor seguido de um segundo filtro $H_r$ funcionaria como o filtro ideal $H$ se $H_0(j\\omega)\\,H_r(j\\omega)=H(j\\omega)$. Divida por $H_0=e^{-j\\omega T/2}\\,2\\sin(\\omega T/2)/\\omega$:'},
{t:'eq', tex:'H_r(j\\omega)=\\frac{H(j\\omega)}{H_0(j\\omega)}=\\frac{e^{j\\omega T/2}\\,H(j\\omega)\\,\\omega}{2\\sin(\\omega T/2)}.'},
{t:'p', text:'Tome como alvo $H$ com ganho $T$ até $\\pi/T$ e nulo além disso. Dentro da banda, o compensador precisa de $|H_r|=T\\omega/\\bigl(2\\sin(\\omega T/2)\\bigr)$. Em $\\omega\\to0$, isso vale $1$, pois $\\sin\\theta\\approx\\theta$. Na borda $\\omega=\\pi/T$, vale $(T\\cdot\\pi/T)/\\bigl(2\\sin(\\pi/2)\\bigr)=\\pi/2\\approx1.57$. Assim, o reforço fica entre 1 e $\\pi/2$; ele nunca cresce sem limite, porque $\\sin(\\omega T/2)$ se anula pela primeira vez em $\\omega=\\omega_s$, fora da banda. Um alvo mais estreito precisa de menos reforço: se $H$ termina em $\\omega_s/4=\\pi/(2T)$, o maior reforço é $(\\pi/2)/\\bigl(2\\sin(\\pi/4)\\bigr)=\\pi/(2\\sqrt2)\\approx1.11$.'},
{t:'p', text:'Ainda assim, o compensador é difícil de construir. O fator $e^{j\\omega T/2}$ é um avanço no tempo, e $H$ é ideal. Os conversores aproximam $H_r$ ou usam a saída do retentor como ela é.'},
{t:'fig', svg:()=>{ const T=0.5, e=PI/T, box=[[-4*PI,0],[-e,0],[-e,T],[e,T],[e,0],[4*PI,0]];
  const a=ax({xr:[-4*PI,4*PI],yr:[-0.08,1.95],xpi:PI,xlabel:'\\omega\\;[\\text{rad/s}]',ylabel:'\\text{magnitude}',yticksOverride:[0,0.5,1,1.5]});
  a.poly(box,{color:C.out,width:2.8});
  a.curve(w=>H0m(w,T),{color:C.h,n:1600});
  a.curve(w=>Math.abs(w)<e?T/H0m(w,T):NaN,{color:C.mid,n:1600});
  a.hline(PI/2,{color:C.mid,opacity:.55});
  a.note(2.6*PI,PI/2,'\\pi/2',{tex:true,color:C.mid,anchor:'start',dy:-8,fs:13});
  return a.svg(); },
 cap:'Com $T=0.5$ s: o retentor $|H_0(j\\omega)|$, em âmbar, o compensador $|H_r(j\\omega)|$, em violeta, que sobe de $1$ a $\\pi/2$ na borda da banda, e o produto deles, em verde, o alvo de ganho $T$ até $\\omega_s/2=2\\pi$ rad/s.', short:'Compensação do retentor de ordem zero.'},

{t:'h3', text:'O retentor de primeira ordem'},
{t:'p', text:'O retentor de primeira ordem liga amostras consecutivas por uma reta. Ele também é chamado de interpolação linear.'},
{t:'eq', tex:'x_1(t)=x(nT)+\\frac{t-nT}{T}\\bigl[x((n+1)T)-x(nT)\\bigr],\\qquad nT\\le t<(n+1)T.'},
{t:'p', text:'Em $t=nT$, a fração vale 0 e $x_1=x(nT)$; em $t=(n+1)T$, ela vale 1 e $x_1=x((n+1)T)$. Entre $nT$ e $(n+1)T$, a reta precisa da amostra seguinte $x((n+1)T)$, então um sistema real espera por ela, e sua saída é $x_1(t)$ atrasado de $T$.'},
{t:'p', text:'O erro é menor que o da escada. Tome um intervalo com ponto médio $m$ e expanda $x$ em torno de $m$: $x(m\\pm T/2)=x(m)\\pm x\'(m)\\frac{T}{2}+x\'\'(m)\\frac{T^{2}}{8}+\\cdots$. No ponto médio, a reta é a média de seus dois valores extremos, $x(m)+x\'\'(m)\\,T^{2}/8+\\cdots$, porque os termos de primeira ordem se cancelam. Assim, a diferença no ponto médio é de cerca de $|x\'\'|\\,T^{2}/8$ e é proporcional ao quadrado do período: reduzir $T$ de $0.2$ s para $0.1$ s a divide mais ou menos por quatro.'},
{t:'eqbox', cap:'A resposta ao impulso do retentor de primeira ordem',
 tex:['h_1(t)=\\frac{1}{T}\\,(g*g)(t),\\qquad g(t)=\\begin{cases}1,&|t|\\le T/2\\\\0,&\\text{caso contrário}\\end{cases}',
      '(g*g)(t)=\\int_{-\\infty}^{\\infty}g(\\tau)\\,g(t-\\tau)\\,\\d\\tau=\\int_{t-T/2}^{T/2}1\\,\\d\\tau=\\frac{T}{2}-\\Bigl(t-\\frac{T}{2}\\Bigr)=T-t,\\qquad0\\le t\\le T'],
 after:'$g$ é o retângulo do retentor, centrado em $t=0$. O integrando vale 1 onde valem ao mesmo tempo $|\\tau|\\le T/2$ e $|t-\\tau|\\le T/2$. Para $0\\le t\\le T$, a segunda condição é $t-T/2\\le\\tau\\le t+T/2$, então a sobreposição é $t-T/2\\le\\tau\\le T/2$, de comprimento $T-t$. Para $t>T$, não há sobreposição. A convolução é par, logo $(g*g)(t)=T-|t|$ em $|t|\\le T$: um triângulo de pico $T$. Dividir por $T$ dá $h_1(t)=1-|t|/T$ em $|t|\\le T$, um triângulo de pico 1. Com $T=0.2$ s, $h_1(0.1)=1-0.1/0.2=0.5$.'},
{t:'p', text:'Esse triângulo liga as amostras. A saída do retentor é $\\sum_kx(kT)\\,h_1(t-kT)$. Em $nT\\le t\\le(n+1)T$, só os núcleos de $n$ e $n+1$ são não nulos, e $|t-nT|=t-nT$, $|t-(n+1)T|=(n+1)T-t$:'},
{t:'eq', tex:'\\begin{aligned}&x(nT)\\Bigl(1-\\frac{t-nT}{T}\\Bigr)+x((n+1)T)\\Bigl(1-\\frac{(n+1)T-t}{T}\\Bigr)\\\\&=x(nT)-x(nT)\\,\\frac{t-nT}{T}+x((n+1)T)\\,\\frac{t-nT}{T}=x(nT)+\\frac{t-nT}{T}\\bigl[x((n+1)T)-x(nT)\\bigr],\\end{aligned}'},
{t:'p', text:'que é $x_1(t)$. O segundo parêntese se simplifica porque $1-\\frac{(n+1)T-t}{T}=\\frac{T-(n+1)T+t}{T}=\\frac{t-nT}{T}$.'},
{t:'eqbox', cap:'A resposta em frequência do retentor de primeira ordem',
 tex:['G(j\\omega)=\\int_{-T/2}^{T/2}e^{-j\\omega t}\\,\\d t=\\left[\\frac{e^{-j\\omega t}}{-j\\omega}\\right]_{-T/2}^{T/2}=\\frac{e^{j\\omega T/2}-e^{-j\\omega T/2}}{j\\omega}=\\frac{2\\sin(\\omega T/2)}{\\omega}',
      'H_1(j\\omega)=\\frac{1}{T}\\,G(j\\omega)\\,G(j\\omega)=\\frac{1}{T}\\left[\\frac{\\sin(\\omega T/2)}{\\omega/2}\\right]^{2}'],
 after:'$G$ é a transformada do retângulo centrado; os limites são $\\pm T/2$ porque $g$ é nulo fora deles, e $e^{j\\theta}-e^{-j\\theta}=2j\\sin\\theta$ cancela o $j$. Como $g$ é centrado em $t=0$, $G$ não tem fator de atraso. Convolução no tempo é multiplicação na frequência, então $g*g$ tem transformada $G\\cdot G$, e a constante $1/T$ passa direto, por linearidade. $H_1$ é real e $H_1\\ge0$ porque é um quadrado. Em $\\omega=0$, $\\sin(\\omega T/2)/(\\omega/2)\\to T$, logo $H_1(j0)=T^{2}/T=T$.'},
{t:'p', text:'Na borda da banda $\\omega=\\pi/T$: $H_1=\\frac{1}{T}\\bigl[\\sin(\\pi/2)/(\\pi/(2T))\\bigr]^{2}=\\frac{1}{T}\\cdot\\frac{4T^{2}}{\\pi^{2}}=\\frac{4T}{\\pi^{2}}\\approx0.41\\,T$, uma queda maior que os $0.64\\,T$ do retentor de ordem zero. Bem acima da banda, $H_1$ decai como $1/\\omega^{2}$, contra $1/\\omega$ para $|H_0|$, então vaza muito menos. Com $T=0.5$ s em $\\omega=6\\pi$ rad/s, onde $\\omega T/2=1.5\\pi$ e $|\\sin(1.5\\pi)|=1$:'},
{t:'eq', tex:'|H_0(j6\\pi)|=\\frac{2\\cdot1}{6\\pi}=\\frac{1}{3\\pi}\\approx0.106,\\qquad H_1(j6\\pi)=\\frac{1}{0.5}\\Bigl[\\frac{1}{3\\pi}\\Bigr]^{2}=\\frac{2}{9\\pi^{2}}\\approx0.023.'},
{t:'figrow', n:2, items:[
 {svg:()=>{ const T=0.5, pts=[]; for(let n=-6;n<=6;n++) pts.push([n*T,xB(n*T)]);
   const a=ax2({xr:[-2.5,2.5],yr:[-0.25,1.35],xlabel:'t\\;[\\text{s}]',ylabel:'x(t),\\;x_1(t)',yticksOverride:[0,0.5,1]});
   a.curve(xB,{color:C.in,width:1.4,dash:'8 5',n:1000});
   a.poly(pts,{color:C.out,width:2.4});
   for(let n=-5;n<=5;n++) a.point(n*T,xB(n*T),{color:C.mid,r:3.8});
   return a.svg(); },
  cap:'O retentor de primeira ordem com $T=0.5$ s: as amostras do sinal de referência ligadas por retas.', short:'A saída do retentor de primeira ordem, $T=0.5$ s.'},
 {svg:()=>{ const T=0.5;
   const a=ax2({xr:[-0.9,0.9],yr:[-0.2,1.3],xlabel:'t\\;[\\text{s}]',ylabel:'g(t),\\;h_1(t)',yticksOverride:[0,0.5,1],xticksOverride:[-0.5,-0.25,0,0.25,0.5]});
   a.poly([[-0.9,0],[-T/2,0],[-T/2,1],[T/2,1],[T/2,0],[0.9,0]],{color:C.mid,width:1.6,dash:'7 4'});
   a.curve(t=>Math.abs(t)<=T?1-Math.abs(t)/T:0,{color:C.h,width:2.6,n:600});
   return a.svg(); },
  cap:'O retângulo do retentor $g(t)$, tracejado, e o triângulo $h_1(t)=(g*g)(t)/T$ de pico $1$, com $T=0.5$ s. O eixo é o tempo.', short:'A resposta ao impulso do retentor de primeira ordem.'}
]},
{t:'fig', svg:()=>{ const T=0.5;
  const a=ax({xr:[-10*PI,10*PI],yr:[-0.04,0.62],xpi:2*PI,xlabel:'\\omega\\;[\\text{rad/s}]',ylabel:'|H_0(j\\omega)|,\\;H_1(j\\omega)',yticksOverride:[0,0.25,0.5]});
  a.vline(-PI/T,{color:C.muted,opacity:.6}); a.vline(PI/T,{color:C.muted,opacity:.6});
  a.curve(w=>H0m(w,T),{color:C.slate,width:1.7,dash:'6 4',n:1600});
  a.curve(w=>H1m(w,T),{color:C.h,width:2.4,n:1600});
  return a.svg(); },
 cap:'Os dois retentores com $T=0.5$ s: o de primeira ordem, em âmbar contínuo, e o de ordem zero, tracejado. A borda da banda $\\omega_s/2=2\\pi$ rad/s está marcada. Os dois começam em $T$; o retentor de primeira ordem cai mais depressa dos dois lados da borda.', short:'Comparação dos retentores de ordem zero e de primeira ordem.'},
{t:'box', kind:'err', hd:'Um retentor não é uma reconstrução', html:'Os dois retentores são filtros com resposta real, não plana e sem limitação de banda. A escada e a linha poligonal são sinais diferentes de $x(t)$, e uma taxa maior torna o erro menor, mas nunca nulo. O teorema da amostragem garante que as amostras <em>determinam</em> $x(t)$ e nomeia o filtro que o recupera. Aplicar as mesmas amostras a outro filtro dá outra saída.'},

{t:'h3', text:'Condições para a reconstrução exata'},
{t:'p', text:'A reconstrução exata exige três coisas ao mesmo tempo.'},
{t:'ol', items:[
 '<b>Banda limitada</b>: $X(j\\omega)=0$ para $|\\omega|>\\omega_M$.',
 '<b>Taxa</b>: $\\omega_s>2\\omega_M$.',
 '<b>Filtro</b>: ganho $T$ e frequência de corte $\\omega_M<\\omega_c<\\omega_s-\\omega_M$.'
]},
{t:'p', text:'A primeira condição falha para todo sinal de duração finita. Tome o pulso retangular $x(t)=1$ em $|t|\\le T_1$ e 0 fora:'},
{t:'eq', tex:'X(j\\omega)=\\int_{-T_1}^{T_1}e^{-j\\omega t}\\,\\d t=\\left[\\frac{e^{-j\\omega t}}{-j\\omega}\\right]_{-T_1}^{T_1}=\\frac{e^{j\\omega T_1}-e^{-j\\omega T_1}}{j\\omega}=\\frac{2\\sin(\\omega T_1)}{\\omega}.'},
{t:'p', text:'Essa transformada cruza o zero repetidas vezes, mas nunca é nula num intervalo inteiro. Não há $\\omega_M$ além do qual ela se anule, então nenhuma taxa mantém as cópias separadas, e as caudas de todas as cópias se somam em toda parte. Na prática, um filtro primeiro remove o que fica acima de um $\\omega_M$ escolhido. O sinal filtrado é então recuperado exatamente; o original, não. Por outro lado, $\\cos(10\\pi t)$ tem $\\omega_M=10\\pi$ rad/s, então qualquer $\\omega_s>20\\pi$ rad/s o recupera exatamente.'},
{t:'figrow', n:2, items:[
 {svg:()=>{ const g=w=>Math.abs(w)<1e-9?1:2*Math.sin(w*0.5)/w;
   const a=ax2({xr:[-16*PI,16*PI],yr:[-0.05,1.3],xpi:8*PI,xlabel:'\\omega\\;[\\text{rad/s}]',ylabel:'|X(j\\omega)|',yticksOverride:[0,0.5,1]});
   a.curve(w=>Math.abs(g(w)),{color:C.in,n:3000}); return a.svg(); },
  cap:'Um pulso retangular de largura $1$ s, $T_1=0.5$ s, tem $|X(j\\omega)|=|2\\sin(\\omega/2)/\\omega|$, que nunca se acomoda em zero.', short:'O espectro de um pulso retangular não é de banda limitada.'},
 {svg:()=>{ const g=w=>Math.abs(w)<1e-9?1:2*Math.sin(w*0.5)/w;
   const a=ax2({xr:[-16*PI,16*PI],yr:[-0.2,5.4],xpi:8*PI,xlabel:'\\omega\\;[\\text{rad/s}]',ylabel:'|X_p(j\\omega)|',yticksOverride:[0,2,4]});
   a.curve(w=>{ let s=0; for(let k=-8;k<=8;k++) s+=4*g(w-k*8*PI); return Math.abs(s); },{color:C.err,width:2.2,n:3000});
   return a.svg(); },
  cap:'O mesmo pulso amostrado com $T=0.25$ s, $\\omega_s=8\\pi$ rad/s: as caudas de todas as cópias se somam em todas as frequências.', short:'O espectro amostrado de um pulso retangular.'}
]},

/* ================================================================ 7.4 */
{t:'h2', num:'7.4', text:'Aliasing na prática'},
{t:'h3', text:'Aliasing de um cosseno amostrado'},
{t:'p', text:'Tome $x(t)=\\cos(\\omega_0t)$, logo $\\omega_M=\\omega_0$, e reconstrua com a frequência de corte em $\\omega_c=\\omega_s/2$. A transformada é $X(j\\omega)=\\pi\\delta(\\omega-\\omega_0)+\\pi\\delta(\\omega+\\omega_0)$. Substitua-a na soma do espectro amostrado:'},
{t:'eq', tex:'X_p(j\\omega)=\\frac{1}{T}\\sum_{k=-\\infty}^{\\infty}X\\bigl(j(\\omega-k\\omega_s)\\bigr)=\\frac{\\pi}{T}\\sum_{k=-\\infty}^{\\infty}\\bigl[\\delta(\\omega-k\\omega_s-\\omega_0)+\\delta(\\omega-k\\omega_s+\\omega_0)\\bigr].'},
{t:'p', text:'Assim, a amostragem coloca uma raia em cada $k\\omega_s\\pm\\omega_0$, cada uma de peso $\\pi/T$. O filtro multiplica por $T$ dentro de $|\\omega|<\\omega_c$ e por 0 fora, então cada raia que sobrevive volta ao peso $\\pi$. O método tem três passos: liste as raias $k\\omega_s\\pm\\omega_0$, mantenha as que têm $|\\omega|<\\omega_c$ e leia a saída a partir das raias mantidas. Para $k=0$ e $k=1$ em três taxas (as raias de $k=-1$ são as imagens espelhadas nas frequências negativas e dão a mesma conclusão):'},
{t:'eq', tex:'\\begin{aligned}\\omega_s=6\\omega_0,\\ \\omega_c=3\\omega_0:&\\quad k=0:\\ \\pm\\omega_0\\ \\text{dentro};\\quad k=1:\\ 6\\omega_0\\pm\\omega_0=5\\omega_0,\\,7\\omega_0\\ \\text{fora}\\\\&\\quad\\Rightarrow\\;x_r(t)=\\cos(\\omega_0t)\\\\\\omega_s=3\\omega_0,\\ \\omega_c=1.5\\omega_0:&\\quad k=0:\\ \\pm\\omega_0\\ \\text{dentro};\\quad k=1:\\ 3\\omega_0\\pm\\omega_0=2\\omega_0,\\,4\\omega_0\\ \\text{fora}\\\\&\\quad\\Rightarrow\\;x_r(t)=\\cos(\\omega_0t)\\\\\\omega_s=1.5\\omega_0,\\ \\omega_c=0.75\\omega_0:&\\quad k=0:\\ \\pm\\omega_0\\ \\text{fora};\\quad k=1:\\ 0.5\\omega_0\\ \\text{dentro},\\ 2.5\\omega_0\\ \\text{fora}\\\\&\\quad\\Rightarrow\\;x_r(t)=\\cos(0.5\\omega_0t)\\end{aligned}'},
{t:'p', text:'No terceiro caso, a frequência original é removida: a raia em $\\omega_0$ fica fora do filtro. A raia em $1.5\\omega_0-\\omega_0=0.5\\omega_0$ vem da cópia $k=1$, e fica dentro.'},
{t:'figrow', n:3, items:[
 {svg:()=>{ const a=ax3({xr:[-15*PI,15*PI],yr:[-0.2,1.55],xpi:6*PI,xlabel:'\\omega',ylabel:'X_p(j\\omega)',yticksOverride:[]});
   lines(a,12*PI,[2*PI],15*PI); return a.svg(); },
  cap:'$\\omega_s=6\\omega_0$: a raia em $\\omega_0$ é mantida.'},
 {svg:()=>{ const a=ax3({xr:[-15*PI,15*PI],yr:[-0.2,1.55],xpi:6*PI,xlabel:'\\omega',ylabel:'X_p(j\\omega)',yticksOverride:[]});
   lines(a,6*PI,[2*PI],15*PI); return a.svg(); },
  cap:'$\\omega_s=3\\omega_0$: a raia em $\\omega_0$ ainda é mantida.'},
 {svg:()=>{ const a=ax3({xr:[-15*PI,15*PI],yr:[-0.2,1.55],xpi:6*PI,xlabel:'\\omega',ylabel:'X_p(j\\omega)',yticksOverride:[]});
   lines(a,3*PI,[2*PI],15*PI); return a.svg(); },
  cap:'$\\omega_s=1.5\\omega_0$: uma raia de cópia em $0.5\\omega_0$ é mantida, em vermelho; as outras estão em cinza.'}
]},

{t:'h3', text:'A frequência de aliasing'},
{t:'eqbox', cap:'O cosseno subamostrado, $\\omega_s/2<\\omega_0<\\omega_s$',
 tex:['X_r(j\\omega)=\\pi\\delta\\bigl(\\omega-(\\omega_s-\\omega_0)\\bigr)+\\pi\\delta\\bigl(\\omega+(\\omega_s-\\omega_0)\\bigr)\\;\\xrightarrow{\\ \\mathcal{F}^{-1}\\ }\\;x_r(t)=\\cos\\bigl((\\omega_s-\\omega_0)t\\bigr)'],
 after:'Para $\\omega_s/2<\\omega_0<\\omega_s$, a raia da banda base em $\\omega_0$ fica fora de $|\\omega|<\\omega_s/2$, enquanto a raia $\\omega_s-\\omega_0$ da cópia $k=1$ fica dentro, assim como sua imagem espelhada $-(\\omega_s-\\omega_0)$, vinda de $k=-1$. Cada impulso é escrito como função de $\\omega$; uma expressão como $\\pi\\delta(\\omega_s-\\omega_0)$ é uma constante e não localiza nada. A seta é a transformada inversa.'},
{t:'p', text:'A saída é um cosseno limpo na frequência errada, e nada nas amostras o denuncia. As amostras de $\\cos(\\omega_0t)$ e de $\\cos\\bigl((\\omega_s-\\omega_0)t\\bigr)$ são os mesmos números, porque $(\\omega_s-\\omega_0)nT=2\\pi n-\\omega_0nT$ e o cosseno é par, com período $2\\pi$.'},
{t:'p', text:'Para qualquer $\\omega_0$, a regra é a seguinte. Os números $\\omega_0-k\\omega_s$, para todos os inteiros $k$, estão espaçados de $\\omega_s$, então exatamente um deles fica em $-\\omega_s/2<\\omega<\\omega_s/2$ (quando nenhum cai numa extremidade); é aquele em que $k$ é o inteiro mais próximo de $\\omega_0/\\omega_s$. Sua imagem espelhada vem da raia de frequência negativa. Assim, o par mantido é $\\pm|\\omega_0-k\\omega_s|$. Em hertz, o tom volta em'},
{t:'eq', tex:'f_a=|f_0-kf_s|,\\qquad k=\\text{o inteiro mais próximo de }f_0/f_s,\\qquad 0\\le f_a\\le f_s/2.'},
{t:'p', text:'A forma mais simples $\\omega_s-\\omega_0$ é o caso $k=1$, que vale só para $\\omega_s/2<\\omega_0<3\\omega_s/2$. Por exemplo, com $f_s=6$ kHz, um tom em $f_0=4$ kHz volta em $|4-6|=2$ kHz, então um assobio de 4 kHz gravado assim é reproduzido em 2 kHz. Um tom em $5$ kHz volta em $|5-6|=1$ kHz, a única raia dentro de $|f|<3$ kHz.'},
{t:'fig', svg:()=>{ const f0=4, fs=6, fa=fold(f0,fs);
  const a=ax({xr:[-0.05,2.05],yr:[-1.4,1.55],xlabel:'t\\;[\\text{ms}]',ylabel:'x(t),\\;x_r(t)',yticksOverride:[-1,0,1],xticksOverride:[0,0.5,1,1.5,2]});
  a.curve(t=>Math.cos(2*PI*f0*t),{color:C.in,width:1.4,dash:'5 5',n:3000});
  a.curve(t=>Math.cos(2*PI*fa*t),{color:C.err,width:2.4,n:1500});
  samp(t=>Math.cos(2*PI*f0*t),1/fs,-0.05,2.05).forEach(p=>a.point(p[0],p[1],{color:C.mid,r:4.5}));
  return a.svg(); },
 cap:'Um tom de $4$ kHz, tracejado, amostrado em $f_s=6$ kHz, pontos violeta. O cosseno vermelho de $2$ kHz passa pelas mesmas amostras, e é ele que o filtro devolve.', short:'Um tom de $4$ kHz amostrado em $6$ kHz volta em $2$ kHz.'},

{t:'h3', text:'Ouvindo o aliasing com um chirp'},
{t:'p', text:'Um <b>chirp</b> é um tom cuja frequência sobe continuamente. Tome $x(t)=\\cos\\bigl(2\\pi\\cdot1000\\,t^{2}\\bigr)$. A frequência num instante é a taxa de variação da fase, dividida por $2\\pi$:'},
{t:'eq', tex:'f(t)=\\frac{1}{2\\pi}\\,\\frac{\\d}{\\d t}\\bigl(2\\pi\\cdot1000\\,t^{2}\\bigr)=\\frac{1}{2\\pi}\\cdot2\\pi\\cdot2000\\,t=2000\\,t\\ \\text{Hz}.'},
{t:'p', text:'Em 3 s, ela sobe de 0 a 6 kHz. Amostre-o em $f_s=4$ kHz e aplique a regra do dobramento em cada instante. Para $0\\le t\\le1$ s, $f\\le2$ kHz $=f_s/2$ e $k=0$: o tom é ouvido como é, subindo até 2 kHz em $t=1$ s. Para $1\\le t\\le2$ s, $2\\le f\\le4$ kHz e $k=1$: a altura ouvida é $4000-2000t$ Hz, que cai a 0 em $t=2$ s, onde $f=f_s$. Para $2\\le t\\le3$ s, $4\\le f\\le6$ kHz e de novo $k=1$: a altura ouvida é $2000t-4000$ Hz, que sobe de novo até 2 kHz em $t=3$ s. A altura que sai se dobra em $f_s/2$ e volta a descer.'},
{t:'fig', svg:()=>{ const fa=t=>fold(2*t,4);
  const a=ax({xr:[0,3.1],yr:[0,7.2],xlabel:'t\\;[\\text{s}]',ylabel:'f\\;[\\text{kHz}]',xticksOverride:[0,1,2,3],xtickfmt:v=>String(v),yticksOverride:[2,4,6],ytickfmt:v=>String(v)});
  a.rect(0,0,3.1,2,{fill:wash(C.out,.13)});
  a.hline(2,{color:C.coral,width:1.5,dash:'6 4',opacity:1}); a.hline(4,{color:C.muted,width:1.2,dash:'6 4',opacity:.9});
  a.note(0.08,2.35,'f_s/2',{anchor:'start',color:C.coral,fs:13,tex:true});
  a.note(0.08,4.35,'f_s',{anchor:'start',color:C.muted,fs:13,tex:true});
  a.curve(t=>t<=3+1e-9?2*t:NaN,{color:C.in,width:1.7,dash:'8 5',n:620});
  a.curve(t=>t<=3+1e-9?fa(t):NaN,{color:C.err,width:2.5,n:1240});
  return a.svg(); },
 cap:'A frequência do chirp $f(t)=2000\\,t$ Hz, tracejada, amostrada em $f_s=4$ kHz, e a altura que sai, em vermelho. A faixa verde é o que o filtro de reconstrução mantém.', short:'A altura de um chirp amostrado se dobra em $f_s/2$.'},

{t:'ex', hd:'Exemplo 7.8 — aliasing com três períodos de amostragem', rows:[
 ['Dados','$x(t)=\\cos(2\\pi t)$, logo $\\omega_M=2\\pi$ rad/s e a taxa de Nyquist é $4\\pi$ rad/s. Os períodos são $T_1=1/4$ s, $T_2=1/3$ s e $T_3=2/3$ s, e $\\omega_c=\\omega_s/2$.'],
 ['Pedido','Quais períodos recuperam o sinal, e o que é recuperado quando um deles não o recupera.'],
 ['Método','Use o espectro de raias após a amostragem, porque o filtro seleciona raias individuais. Calcule $\\omega_s=2\\pi/T$, compare com a taxa de Nyquist <b>deste</b> sinal, $4\\pi$, e, quando falhar, encontre a raia dentro de $|\\omega|<\\omega_s/2$.'],
 ['Solução','$$\\begin{aligned}T_1=1/4\\ \\text{s}:&\\quad\\omega_s=\\frac{2\\pi}{1/4}=8\\pi>4\\pi,\\quad\\omega_c=4\\pi\\\\T_2=1/3\\ \\text{s}:&\\quad\\omega_s=\\frac{2\\pi}{1/3}=6\\pi>4\\pi,\\quad\\omega_c=3\\pi\\\\T_3=2/3\\ \\text{s}:&\\quad\\omega_s=\\frac{2\\pi}{2/3}=3\\pi<4\\pi,\\quad\\omega_c=1.5\\pi\\end{aligned}$$ Nas duas primeiras linhas, as raias da banda base $\\pm2\\pi$ ficam dentro da frequência de corte, e as raias de cópia mais próximas, $8\\pi-2\\pi=6\\pi$ e $6\\pi-2\\pi=4\\pi$, ficam fora, logo $x_r(t)=\\cos(2\\pi t)$. Na terceira linha, as raias da banda base $\\pm2\\pi$ ficam fora de $|\\omega|<1.5\\pi$ e são removidas. A cópia $k=1$ coloca raias em $3\\pi\\pm2\\pi$, isto é, em $5\\pi$ e em $\\pi$; a raia em $\\pi$ fica dentro. A cópia $k=-1$ dá a raia espelhada em $-\\pi$. Assim, $$\\begin{aligned}\\omega_s-\\omega_0&=3\\pi-2\\pi=\\pi<\\omega_c=1.5\\pi,\\\\X_r(j\\omega)&=\\pi\\delta(\\omega-\\pi)+\\pi\\delta(\\omega+\\pi)\\;\\Longrightarrow\\;x_r(t)=\\cos(\\pi t).\\end{aligned}$$'],
 ['Verificação','Os valores das amostras dos dois sinais devem coincidir em $T_3=2/3$ s: $$\\begin{aligned}\\cos(2\\pi nT_3)&=\\cos\\Bigl(\\frac{4\\pi n}{3}\\Bigr)=\\cos\\Bigl(2\\pi n-\\frac{2\\pi n}{3}\\Bigr)\\\\&=\\cos\\Bigl(\\frac{2\\pi n}{3}\\Bigr)=\\cos(\\pi nT_3).\\end{aligned}$$ Aqui $2\\pi n$ é um número inteiro de voltas, e o cosseno é par. As duas sequências de amostras são idênticas, então nenhuma reconstrução poderia preferir uma à outra; o filtro devolve a mais baixa. Do mesmo modo, em $T=0.8$ s, $\\omega_s=2\\pi/0.8=2.5\\pi$ e $\\omega_c=1.25\\pi$: a raia $2\\pi$ fica fora, e a raia de cópia $2.5\\pi-2\\pi=0.5\\pi$ fica dentro, logo $x_r(t)=\\cos(0.5\\pi t)$.'],
 ['Atenção','A conclusão depende do número com que a taxa é comparada, e, para este sinal, esse número é $2\\omega_M=4\\pi$. Comparar com a taxa de Nyquist de outro sinal, $6\\pi$, faz a linha do meio dar $6\\pi\\ge6\\pi$, o caso de fronteira que o teorema exclui, embora este sinal tenha ali uma folga confortável.']
]},
{t:'fig', svg:()=>{ const T=2/3;
  const a=ax({xr:[-0.05,3.05],yr:[-1.4,1.55],xlabel:'t\\;[\\text{s}]',ylabel:'x(t),\\;x_r(t)',yticksOverride:[-1,0,1],xticksOverride:[0,1,2,3]});
  a.curve(t=>Math.cos(2*PI*t),{color:C.in,width:1.4,dash:'5 5',n:2400});
  a.curve(t=>Math.cos(PI*t),{color:C.err,width:2.4,n:2400});
  samp(t=>Math.cos(2*PI*t),T,-0.05,3.05).forEach(p=>a.point(p[0],p[1],{color:C.mid,r:4.5}));
  return a.svg(); },
 cap:'O Exemplo 7.8 com $T_3=2/3$ s: $\\cos(2\\pi t)$, tracejado, suas amostras e o $\\cos(\\pi t)$ vermelho que o filtro devolve pelas mesmas amostras.', short:'O aliasing de $\\cos(2\\pi t)$ com $T_3=2/3$ s.'},

{t:'ex', hd:'Exemplo 7.9 — aliasing parcial de dois cossenos', rows:[
 ['Dados','$x(t)=\\cos(\\pi t)+\\cos(3\\pi t)$, amostrado com $T=2/5$ s; $\\omega_c=\\omega_s/2$.'],
 ['Pedido','$x_r(t)$, e qual componente se deslocou.'],
 ['Método','Trate as componentes separadamente, porque uma pode sofrer aliasing enquanto a outra passa inalterada. Primeiro, teste a taxa contra a taxa de Nyquist deste sinal; depois, acompanhe cada raia da banda base e de cópia através do filtro.'],
 ['Solução','$\\omega_M=3\\pi$ rad/s, logo a taxa de Nyquist é $2\\omega_M=6\\pi$ rad/s, enquanto $$\\omega_s=\\frac{2\\pi}{T}=\\frac{2\\pi}{2/5}=5\\pi\\ \\text{rad/s},\\qquad\\omega_c=\\frac{\\omega_s}{2}=2.5\\pi\\ \\text{rad/s}.$$ Como $5\\pi<6\\pi$, ocorre aliasing. Cada componente tem como transformada um par de impulsos de peso $\\pi$, e a amostragem coloca raias em $k\\omega_s\\pm\\omega_0$ para cada um dos dois valores de $\\omega_0$. Teste cada raia contra $|\\omega|<2.5\\pi$: $$\\begin{aligned}\\omega_0=\\pi,\\ k=0:&\\quad\\pm\\pi\\ \\text{dentro}\\\\\\omega_0=\\pi,\\ k=1:&\\quad5\\pi-\\pi=4\\pi,\\ 5\\pi+\\pi=6\\pi\\ \\text{fora}\\\\\\omega_0=3\\pi,\\ k=0:&\\quad\\pm3\\pi\\ \\text{fora}\\\\\\omega_0=3\\pi,\\ k=1:&\\quad5\\pi-3\\pi=2\\pi\\ \\text{dentro},\\ 5\\pi+3\\pi=8\\pi\\ \\text{fora}\\end{aligned}$$ Valores maiores de $|k|$ levam as raias mais para fora, e $k=-1$ dá as raias espelhadas em $-2\\pi$ e $-4\\pi$. O filtro multiplica as raias que sobrevivem por $T$, o que cancela o $1/T$ da amostragem e devolve o peso $\\pi$ a cada raia. Logo, $$\\begin{aligned}X_r(j\\omega)={}&\\pi\\bigl[\\delta(\\omega-\\pi)+\\delta(\\omega+\\pi)\\bigr]+\\pi\\bigl[\\delta(\\omega-2\\pi)+\\delta(\\omega+2\\pi)\\bigr]\\\\\\xrightarrow{\\ \\mathcal{F}^{-1}\\ }\\;x_r(t)={}&\\cos(\\pi t)+\\cos(2\\pi t),\\end{aligned}$$ pois cada par $\\pi[\\delta(\\omega-a)+\\delta(\\omega+a)]$ devolve $\\cos(at)$. A componente $\\cos(\\pi t)$ mantém sua frequência; $\\cos(3\\pi t)$ volta em $\\omega_s-3\\pi=2\\pi$, uma frequência que o sinal nunca conteve.'],
 ['Verificação','A componente que sofreu aliasing e a que a substitui devem dar as mesmas amostras em $T=2/5$ s: $$\\begin{aligned}\\cos(3\\pi nT)&=\\cos\\Bigl(\\frac{6\\pi n}{5}\\Bigr)=\\cos\\Bigl(2\\pi n-\\frac{4\\pi n}{5}\\Bigr)\\\\&=\\cos\\Bigl(\\frac{4\\pi n}{5}\\Bigr)=\\cos(2\\pi nT).\\end{aligned}$$'],
 ['Variação','Com $T=1/2$ s, $\\omega_s=4\\pi$ e $\\omega_c=2\\pi$. A raia $\\pi$ é mantida. A raia de cópia da segunda componente cai em $4\\pi-3\\pi=\\pi$, sobre a raia mantida, então os dois pesos se somam: $X_r(j\\omega)=2\\pi\\bigl[\\delta(\\omega-\\pi)+\\delta(\\omega+\\pi)\\bigr]$ e $x_r(t)=2\\cos(\\pi t)$. Dizer apenas &ldquo;ocorreu aliasing&rdquo; não é uma resposta; diga no que cada componente se transformou.']
]},
{t:'figrow', n:2, items:[
 {svg:()=>{ const a=ax2({xr:[-5.5*PI,5.5*PI],yr:[-0.2,1.55],xpi:PI,xlabel:'\\omega\\;[\\text{rad/s}]',ylabel:'X_p(j\\omega)',yticksOverride:[]});
   lines(a,5*PI,[PI,3*PI],5.5*PI); return a.svg(); },
  cap:'As raias do Exemplo 7.9 após a amostragem em $\\omega_s=5\\pi$ rad/s, com o filtro $|\\omega|<2.5\\pi$ tracejado. A raia em $\\pi$ é mantida, em ciano, a raia de cópia em $2\\pi$ é mantida, em vermelho, e as raias cinza são removidas.', short:'As raias do Exemplo 7.9 e o filtro.'},
 {svg:()=>{ const a=ax2({xr:[-0.05,4.05],yr:[-2.4,2.6],xlabel:'t\\;[\\text{s}]',ylabel:'x(t),\\;x_r(t)',yticksOverride:[-2,0,2],xticksOverride:[0,1,2,3,4]});
   a.curve(t=>Math.cos(PI*t)+Math.cos(3*PI*t),{color:C.in,width:1.3,dash:'5 5',n:2600});
   a.curve(t=>Math.cos(PI*t)+Math.cos(2*PI*t),{color:C.err,width:2.2,n:2600});
   samp(t=>Math.cos(PI*t)+Math.cos(3*PI*t),0.4,-0.05,4.05).forEach(p=>a.point(p[0],p[1],{color:C.mid,r:4}));
   return a.svg(); },
  cap:'$x(t)$, tracejado, e o $x_r(t)=\\cos(\\pi t)+\\cos(2\\pi t)$ vermelho. Os dois passam por todas as amostras.', short:'O Exemplo 7.9 no tempo.'}
]},

{t:'h3', text:'O filtro anti-aliasing'},
{t:'p', text:'Nenhum sinal real é estritamente de banda limitada, e um amostrador com taxa fixa não pode ser corrigido depois do fato. O remédio é um filtro passa-baixas $H_{AA}$ colocado <b>antes</b> do amostrador, que remove tudo acima de $\\omega_s/2$ enquanto isso ainda pode ser removido de forma limpa.'},
{t:'fig', svg:()=>P.blocks({w:780,h:150,items:[
  {t:'arrow',x1:12,y1:80,x2:100,y2:80},
  {t:'box',x:100,y:54,w:150,h:52,label:'H_{AA}(j\\omega)',tex:true,fs:15},
  {t:'arrow',x1:250,y1:80,x2:345,y2:80},
  {t:'box',x:345,y:54,w:125,h:52,label:'amostrador',fs:14},
  {t:'arrow',x1:470,y1:80,x2:560,y2:80},
  {t:'box',x:560,y:54,w:125,h:52,label:'H_r(j\\omega)',tex:true,fs:15},
  {t:'arrow',x1:685,y1:80,x2:770,y2:80},
  {t:'text',x:56,y:64,label:'x(t)',tex:true,fs:14,color:C.in},
  {t:'text',x:297,y:64,label:'\\tilde{x}(t)',tex:true,fs:14,color:C.h},
  {t:'text',x:515,y:64,label:'x_p(t)',tex:true,fs:14,color:C.mid},
  {t:'text',x:735,y:64,label:'x_r(t)',tex:true,fs:14,color:C.out}
]}), cap:'A cadeia com um filtro anti-aliasing. O filtro vem primeiro; a saída do amostrador é $x_p(t)$, e $x_r(t)$ é a saída do filtro de reconstrução.', short:'A cadeia de amostragem com um filtro anti-aliasing.'},
{t:'box', kind:'err', hd:'Coloque o filtro antes do amostrador', html:'Depois da amostragem, uma frequência dobrada cai sobre o conteúdo desejado na mesma frequência. Nenhum filtro posterior consegue separar as duas contribuições. O filtro anti-aliasing deve remover as altas frequências antes do amostrador.'},
{t:'ex', hd:'Exemplo 7.10 — o que o filtro anti-aliasing compra', rows:[
 ['Dados','$X(j\\omega)=1-|\\omega|/(3\\pi)$ em $|\\omega|\\le3\\pi$ e 0 fora, um triângulo que passa de $\\omega_s/2$ para $\\omega_s=4\\pi$ rad/s. Antes do amostrador, um passa-baixas ideal $H_{AA}$ mantém $|\\omega|<\\omega_a$; o filtro de reconstrução tem ganho $T$ e frequência de corte $\\omega_s/2=2\\pi$.'],
 ['Pedido','A energia do erro $\\frac{1}{2\\pi}\\int|X(j\\omega)-X_r(j\\omega)|^{2}\\,\\d\\omega$ para $\\omega_a=3\\pi$ (sem filtro), $\\omega_a=2\\pi$ e $\\omega_a=\\pi$.'],
 ['Método','Pela relação de Parseval, essa é a energia de $x(t)-x_r(t)$. Divida o eixo de frequência na parte que a reconstrução mantém, $|\\omega|<2\\pi$, e na parte que ela remove, $2\\pi<|\\omega|<3\\pi$. Dentro da banda, o erro é o que as cópias acrescentam ou o que o pré-filtro removeu; fora dela, o erro é o próprio $X$. O triângulo é par, então calcule para $\\omega>0$ e dobre.'],
 ['Solução','Sem filtro, $\\omega_a=3\\pi$. Para $0<\\omega<2\\pi$, a cópia $k=1$ acrescenta $X(j(\\omega-4\\pi))$, que é não nulo onde $|\\omega-4\\pi|\\le3\\pi$, isto é, para $\\omega\\ge\\pi$; ali, ele vale $1-(4\\pi-\\omega)/(3\\pi)=(\\omega-\\pi)/(3\\pi)$. Assim, o erro dentro da banda é $(\\omega-\\pi)/(3\\pi)$ em $\\pi<\\omega<2\\pi$, e fora dela é $X=(3\\pi-\\omega)/(3\\pi)$ em $2\\pi<\\omega<3\\pi$. Com $u=\\omega-\\pi$ na primeira integral e $u=3\\pi-\\omega$ na segunda, cada uma percorre $0<u<\\pi$: $$\\begin{aligned}\\int_{\\pi}^{2\\pi}\\Bigl(\\frac{\\omega-\\pi}{3\\pi}\\Bigr)^{2}\\d\\omega&=\\int_{2\\pi}^{3\\pi}\\Bigl(\\frac{3\\pi-\\omega}{3\\pi}\\Bigr)^{2}\\d\\omega=\\frac{1}{9\\pi^{2}}\\Bigl[\\frac{u^{3}}{3}\\Bigr]_0^{\\pi}=\\frac{\\pi}{27}\\\\E_{3\\pi}&=\\frac{1}{2\\pi}\\cdot2\\Bigl(\\frac{\\pi}{27}+\\frac{\\pi}{27}\\Bigr)=\\frac{2}{27}\\approx0.074.\\end{aligned}$$ Com $\\omega_a=2\\pi$, o pré-filtro remove $2\\pi<|\\omega|<3\\pi$ antes do amostrador, então nenhuma cópia alcança a banda e só a parte removida se perde: $$E_{2\\pi}=\\frac{1}{2\\pi}\\cdot2\\cdot\\frac{\\pi}{27}=\\frac{1}{27}\\approx0.037.$$ Com $\\omega_a=\\pi$, todo o intervalo $\\pi<|\\omega|<3\\pi$ se perde; com $u=3\\pi-\\omega$ percorrendo $0<u<2\\pi$: $$E_{\\pi}=\\frac{1}{2\\pi}\\cdot2\\int_{\\pi}^{3\\pi}\\Bigl(\\frac{3\\pi-\\omega}{3\\pi}\\Bigr)^{2}\\d\\omega=\\frac{1}{\\pi}\\cdot\\frac{1}{9\\pi^{2}}\\Bigl[\\frac{u^{3}}{3}\\Bigr]_0^{2\\pi}=\\frac{1}{\\pi}\\cdot\\frac{8\\pi^{3}}{27\\pi^{2}}=\\frac{8}{27}\\approx0.296.$$'],
 ['Verificação','Levar $\\omega_a$ de $3\\pi$ para $2\\pi$ remove a parte dobrada e reduz o erro à metade: $\\frac{1/27}{2/27}=\\frac12$. Uma frequência de corte abaixo de $\\omega_s/2$ também remove conteúdo desejado, sem restar parte dobrada a remover, então $E_\\pi=8/27$ é maior que os dois. A melhor frequência de corte é $\\omega_s/2$.']
]},
{t:'figrow', n:2, items:[
 {svg:()=>{ const B=3*PI, WS=4*PI, X=w=>tri0(w,B,1), Xr=w=>Math.abs(w)<WS/2?X(w)+X(w-WS)+X(w+WS):0;
   const a=ax2({xr:[-6.5*PI,6.5*PI],yr:[-0.1,1.45],xpi:2*PI,xlabel:'\\omega\\;[\\text{rad/s}]',ylabel:'\\text{espectros}',yticksOverride:[0,1]});
   const pts=[]; for(let i=0;i<=600;i++){ const w=-B+2*B*i/600; pts.push([w,X(w)]); } for(let i=600;i>=0;i--){ const w=-B+2*B*i/600; pts.push([w,Xr(w)]); }
   a.raw(`<path d="M${pts.map(p=>a.sx(p[0]).toFixed(2)+','+a.sy(p[1]).toFixed(2)).join('L')}Z" fill="${C.err}" fill-opacity=".28" stroke="none"/>`);
   for(const k of [-1,1]) a.curve(w=>{ const y=X(w-k*WS); return y>0?y:NaN; },{color:C.mid,width:1.5,n:1800});
   a.curve(X,{color:C.in,width:1.7,dash:'7 6',n:1800});
   a.curve(w=>Math.abs(w)<WS/2?Xr(w):NaN,{color:C.out,width:2.4,n:1800});
   return a.svg(); },
  cap:'Sem filtro anti-aliasing: $X(j\\omega)$, tracejado, as cópias em $\\pm4\\pi$, em violeta, e o $X_r(j\\omega)$ recuperado, em verde. A área vermelha é o erro; sua energia é $2/27$.', short:'Erro de reconstrução sem filtro anti-aliasing.'},
 {svg:()=>{ const B=3*PI, WS=4*PI, X=w=>tri0(w,B,1), Y=w=>Math.abs(w)<2*PI?X(w):0;
   const a=ax2({xr:[-6.5*PI,6.5*PI],yr:[-0.1,1.45],xpi:2*PI,xlabel:'\\omega\\;[\\text{rad/s}]',ylabel:'\\text{espectros}',yticksOverride:[0,1]});
   a.area(X,2*PI,B,{color:wash(C.err,.28)}); a.area(X,-B,-2*PI,{color:wash(C.err,.28)});
   for(const k of [-1,1]) a.curve(w=>{ const y=Y(w-k*WS); return y>0?y:NaN; },{color:C.mid,width:1.5,n:1800});
   a.curve(X,{color:C.in,width:1.7,dash:'7 6',n:1800});
   a.curve(w=>Math.abs(w)<WS/2?Y(w):NaN,{color:C.out,width:2.4,n:1800});
   a.rect(-2*PI,0,2*PI,1.2,{stroke:C.h,dash:'6 4',width:1.6});
   return a.svg(); },
  cap:'Com $H_{AA}$ cortando em $\\omega_a=2\\pi$, em âmbar tracejado: as cópias não alcançam mais a banda, e só as caudas removidas se perdem. A energia do erro cai à metade, para $1/27$.', short:'Erro de reconstrução com filtro anti-aliasing.'}
]},
{t:'p', text:'A mesma comparação para os dois cossenos do Exemplo 7.9, $x(t)=\\cos(\\pi t)+\\cos(3\\pi t)$ com $T=2/5$ s. Sem o filtro, $x_r(t)=\\cos(\\pi t)+\\cos(2\\pi t)$, e o erro é $e(t)=x(t)-x_r(t)=\\cos(3\\pi t)-\\cos(2\\pi t)$. Com um passa-baixas em $2.5\\pi$ antes do amostrador, a componente em $3\\pi$ é removida primeiro, só $\\cos(\\pi t)$ é amostrado e recuperado exatamente, e o erro é $e(t)=\\cos(3\\pi t)$.'},
{t:'eqbox', cap:'Erro quadrático médio, calculado sobre um período de 2 s',
 tex:['\\begin{aligned}e^{2}(t)&=\\bigl[\\cos(3\\pi t)-\\cos(2\\pi t)\\bigr]^{2}=\\cos^{2}(3\\pi t)-2\\cos(3\\pi t)\\cos(2\\pi t)+\\cos^{2}(2\\pi t)\\\\&=\\cos^{2}(3\\pi t)-\\cos(\\pi t)-\\cos(5\\pi t)+\\cos^{2}(2\\pi t)\\end{aligned}',
      '\\overline{e^{2}}\\Big|_{\\text{sem filtro}}=\\frac{1}{2}\\int_{0}^{2}e^{2}(t)\\,\\d t=\\tfrac12-0-0+\\tfrac12=1,\\qquad \\overline{e^{2}}\\Big|_{\\text{com filtro}}=\\frac{1}{2}\\int_{0}^{2}\\cos^{2}(3\\pi t)\\,\\d t=\\tfrac12'],
 after:'O termo cruzado usa $2\\cos A\\cos B=\\cos(A-B)+\\cos(A+B)$ com $A=3\\pi t$ e $B=2\\pi t$. A janela de 2 s contém um número inteiro de períodos de cada termo: $\\cos(\\pi t)$ tem período 2 s, $\\cos(5\\pi t)$ tem período 0.4 s, e $\\cos^{2}(3\\pi t)=\\tfrac12+\\tfrac12\\cos(6\\pi t)$ tem média $\\tfrac12$. Um cosseno tem média nula sobre um número inteiro de períodos, então cada termo cruzado contribui com 0 e cada cosseno ao quadrado contribui com $\\tfrac12$. Filtrar primeiro reduz a potência do erro à metade. O custo é a componente em $3\\pi$, que se perderia de qualquer forma. O ganho é a remoção de uma componente falsa em $2\\pi$, que o sinal nunca conteve e que nada adiante poderia distinguir do sinal.'},

{t:'h3', text:'Por que 44.1 kHz'},
{t:'p', text:'A audição termina perto de 20 kHz, então o filtro anti-aliasing de um conversor de áudio deixa passar de 0 a 20 kHz. Um filtro real não pode cair de uma vez: ele precisa de uma largura $\\Delta$, sua <b>banda de transição</b>, para cair até seu nível de rejeição em $20+\\Delta$ kHz. Depois do filtro, o espectro ocupa $|f|\\le20+\\Delta$ kHz. Sua cópia em $f_s$ começa a subir em $f_s-(20+\\Delta)$, e ela não pode começar antes de o filtro ter terminado de cair:'},
{t:'eq', tex:'f_s-(20+\\Delta)\\ge20+\\Delta\\quad\\Longrightarrow\\quad f_s\\ge2(20+\\Delta)=40+2\\Delta\\ \\text{kHz}.'},
{t:'ex', hd:'Exemplo 7.11 — a banda de transição de três taxas', rows:[
 ['Dados','Uma banda de áudio de 0 a 20 kHz e as taxas de 40 kHz, 44.1 kHz (o CD) e 48 kHz (som de cinema e de vídeo).'],
 ['Pedido','A largura de transição $\\Delta$ que cada taxa deixa para o filtro anti-aliasing e a menor taxa para um filtro que precisa de $\\Delta=3$ kHz.'],
 ['Método','Resolva $f_s=2(20+\\Delta)$ para $\\Delta$, o que dá $\\Delta=f_s/2-20$.'],
 ['Solução','$$\\begin{aligned}f_s=40:&\\quad\\Delta=20-20=0\\\\f_s=44.1:&\\quad\\Delta=22.05-20=2.05\\ \\text{kHz}\\\\f_s=48:&\\quad\\Delta=24-20=4\\ \\text{kHz}\\end{aligned}$$ 40 kHz exigiria $\\Delta=0$, um filtro que nenhum circuito consegue construir. A taxa do CD deixa 2.05 kHz, de 20 a 22.05 kHz. Um filtro mais barato, que precisa de $\\Delta=3$ kHz, exige $f_s\\ge2(20+3)=46$ kHz; a 44.1 kHz, suas cópias se sobreporiam.'],
 ['Verificação','Substitua cada $\\Delta$ de volta: $40+2\\times2.05=44.1$ e $40+2\\times4=48$. A mesma regra serve para uma linha telefônica, que mantém a voz até 3.4 kHz e amostra a 8 kHz: $\\Delta=8/2-3.4=0.6$ kHz.']
]},
{t:'fig', svg:()=>{ const D=2.05, fs=44.1, lo=fs-20-D, hi=20+D;
  const AA=f=>{ const a=Math.abs(f); return a<=20?1:(a>=20+D?0:(20+D-a)/D); };
  const a=ax({xr:[-26,54],yr:[-0.12,1.45],xlabel:'f\\;[\\text{kHz}]',ylabel:'\\text{espectro}',xticksOverride:[-20,0,20,44.1],xtickfmt:v=>String(v),yticksOverride:[0,1],ytickfmt:v=>String(v)});
  for(let k=-1;k<=1;k++) a.poly([[k*fs-20-D,0],[k*fs-20,1],[k*fs+20,1],[k*fs+20+D,0]],{color:k?C.mid:C.in});
  a.vline(fs/2,{color:C.coral,width:1.5,dash:'5 4',opacity:1});
  a.note(fs/2,1.2,'f_s/2',{anchor:'start',dx:8,color:C.coral,fs:13,tex:true});
  return a.svg(); },
 cap:'Uma entrada plana após o filtro anti-aliasing, em ciano, e suas cópias na taxa do CD $f_s=44.1$ kHz, em violeta. Com $\\Delta=2.05$ kHz, o filtro atinge seu nível de rejeição exatamente onde começa a cópia em $f_s$, em $f_s/2=22.05$ kHz.', short:'A banda de transição na taxa do CD.'},

{t:'h3', text:'Aliasing no tempo'},
{t:'p', text:'Uma câmera é um amostrador com $T=1/f_s$, em que $f_s$ é a taxa de quadros, e uma lâmpada estroboscópica é o mesmo dispositivo feito de luz. O que se vê segue a regra do aliasing, aplicada a um ângulo.'},
{t:'ex', hd:'Exemplo 7.12 — uma roda que gira para trás', rows:[
 ['Dados','Um raio marcado gira a 9 rotações por segundo. Uma câmera grava 10 quadros por segundo.'],
 ['Pedido','A rotação que a gravação mostra, com seu sentido.'],
 ['Método','Modele a ponta do raio como $e^{j\\theta(t)}$ com $\\theta(t)=2\\pi\\cdot9\\,t$, uma única exponencial complexa, de modo que o sentido de rotação seja o sinal algébrico de sua frequência. Amostre-a em $\\omega_s=2\\pi f_s$ e mantenha a raia dentro de $|\\omega|<\\omega_s/2$.'],
 ['Solução','A ponta $e^{j18\\pi t}$ tem uma raia, em $\\omega_0=2\\pi\\cdot9=18\\pi$ rad/s. A câmera amostra em $f_s=10$ Hz, então $\\omega_s=20\\pi$ rad/s e a banda mantida é $|\\omega|<10\\pi$. A amostragem coloca cópias da raia em $18\\pi+k\\cdot20\\pi$: $$\\ldots,\\;-22\\pi,\\;\\underbrace{-2\\pi}_{k=-1},\\;\\underbrace{18\\pi}_{k=0},\\;38\\pi,\\;\\ldots$$ Só $k=-1$ fica dentro, então a raia mantida é $\\omega_0-\\omega_s=18\\pi-20\\pi=-2\\pi$ rad/s. Isso é $2\\pi/2\\pi=1$ rotação por segundo, e o sinal de menos indica o sentido oposto. Como $\\omega_s=20\\pi<2\\omega_0=36\\pi$, este é o caso de subamostragem. Entre quadros, o raio gira $9/10$ de volta, e o olho lê isso como $1/10$ de volta para trás, porque toma o caminho mais curto.'],
 ['Verificação','O quadro $n$ é tomado em $t=n/10$ s. O ângulo gravado é $$\\theta\\Bigl(\\frac{n}{10}\\Bigr)=18\\pi\\,\\frac{n}{10}=2\\pi n-\\frac{2\\pi n}{10},$$ e $e^{j(2\\pi n-2\\pi n/10)}=e^{-j2\\pi n/10}$ porque $e^{j2\\pi n}=1$. Esses são exatamente os quadros de uma rotação a $-1$ rotação por segundo. A 20 quadros por segundo, $\\omega_s=40\\pi>36\\pi$, e o filme mostra 9 rot/s no sentido correto. A 9 quadros por segundo, a raia mantida é $18\\pi-18\\pi=0$, e o raio fica parado. Um ventilador a 25 rot/s filmado a 24 quadros por segundo dá $50\\pi-48\\pi=+2\\pi$: 1 rot/s para a frente.']
]},
{t:'fig', svg:()=>{ const a=ax({xr:[-0.03,1.03],yr:[-1.4,1.55],xlabel:'t\\;[\\text{s}]',ylabel:'\\cos\\theta(t)',yticksOverride:[-1,0,1],xticksOverride:[0,0.25,0.5,0.75,1]});
  a.curve(t=>Math.cos(18*PI*t),{color:C.in,width:1.1,dash:'4 4',n:3000});
  a.curve(t=>Math.cos(2*PI*t),{color:C.err,width:2.3,n:1600});
  samp(t=>Math.cos(18*PI*t),0.1,-0.03,1.03).forEach(pr=>a.point(pr[0],pr[1],{color:C.mid,r:4.4}));
  return a.svg(); },
 cap:'A posição horizontal da ponta do raio, $\\cos\\theta(t)$, a 9 rotações por segundo, tracejada, e os quadros a 10 por segundo, em pontos. Os quadros descrevem uma rotação por segundo, em vermelho.', short:'Quadros de um raio que gira a 9 rotações por segundo.'},

{t:'h3', text:'Aliasing no espaço'},
{t:'p', text:'A posição toma o lugar do tempo sem nenhuma mudança na aritmética. Um padrão de listras de 9 ciclos por milímetro gravado numa grade de 10 pontos por milímetro tem $2\\times9=18>10$, então é subamostrado, e é gravado com $|10-9|=1$ ciclo por milímetro. Um padrão fino é gravado como um padrão grosso. As faixas grossas estão nas amostras, não no objeto. Elas são suaves e regulares, e nada as denuncia como falsas. A cura é a mesma usada no tempo: borrar ligeiramente o detalhe antes de ele ser gravado, não depois.'},
{t:'p', text:'Dois padrões regulares sobrepostos produzem o mesmo efeito sem nenhum amostrador. Listras de período 1.0 mm e 1.1 mm têm frequências espaciais'},
{t:'eq', tex:'f_1=\\frac{1}{1.0}=1.000,\\qquad f_2=\\frac{1}{1.1}=0.909\\ \\text{ciclos/mm},\\qquad P=\\frac{1}{f_1-f_2}=\\frac{1}{1-\\frac{1}{1.1}}=\\frac{1.1}{0.1}=11\\ \\text{mm}.'},
{t:'p', text:'Duas frequências espaciais próximas produzem batimento na sua diferença, como dois tons próximos, e a sobreposição se repete a cada $P$. Esse padrão se chama <b>moiré</b>. Quando uma imagem é gravada, a grade de pixels é um dos dois padrões: esse é o moiré numa tela fotografada.'},
{t:'figrow', n:2, items:[
 {svg:()=>{ const b=x=>0.5+0.5*Math.cos(2*PI*9*x);
   const a=ax2({xr:[-0.05,2.05],yr:[-0.15,1.3],xlabel:'x\\;[\\text{mm}]',ylabel:'\\text{brilho}',pad:{l:74,r:22,t:26,b:34},yticksOverride:[0,0.5,1],xticksOverride:[0,0.5,1,1.5,2]});
   a.curve(b,{color:C.in,width:1.0,opacity:.7,n:3200});
   a.curve(x=>0.5+0.5*Math.cos(2*PI*x),{color:C.err,width:2.2,n:1600});
   samp(b,0.1,-0.05,2.05).forEach(pr=>a.point(pr[0],pr[1],{color:C.mid,r:3.8}));
   return a.svg(); },
  cap:'Listras de 9 ciclos por milímetro, em ciano, gravadas por uma grade de 10 pontos por milímetro, em pontos. A grade grava 1 ciclo por milímetro, em vermelho.', short:'Aliasing espacial de um padrão de listras.'},
 {svg:()=>{ const a=ax2({xr:[0,24],yr:[0,4.4],xlabel:'x\\;[\\text{mm}]',grid:false,yticksOverride:[],xticksOverride:[0,4,8,12,16,20,24],pad:{l:74,r:22,t:26,b:34}});
   const bars=(q,ya,yb)=>{ for(let x=0;x<24-1e-9;x+=q) a.rect(x,ya,Math.min(x+q/2,24),yb,{fill:C.ink}); };
   bars(1.0,2.75,3.55); bars(1.1,2.75,3.55); bars(1.0,1.55,2.35); bars(1.1,0.35,1.15);
   a.span(0,11,3.95,'P=11\\;\\text{mm}',{tex:true,color:C.coral,fs:13});
   a.note(0,3.15,'\\text{ambas}',{tex:true,anchor:'end',dx:-8,dy:4,color:C.muted,fs:12});
   a.note(0,1.95,'1.0\\;\\text{mm}',{tex:true,anchor:'end',dx:-8,dy:4,color:C.muted,fs:12});
   a.note(0,0.75,'1.1\\;\\text{mm}',{tex:true,anchor:'end',dx:-8,dy:4,color:C.muted,fs:12});
   return a.svg(); },
  cap:'Barras de período 1.0 mm e 1.1 mm, isoladas e sobrepostas. A sobreposição é escura onde as barras discordam, e isso se repete a cada $P=11$ mm.', short:'Moiré de dois padrões de listras.'}
]},

/* ================================================================ 7.5 */
{t:'h2', num:'7.5', text:'Processamento em tempo discreto'},
{t:'p', text:'A maior parte do processamento de sinais hoje amostra um sinal de tempo contínuo, calcula com os números e converte o resultado de volta. Esta seção acompanha um sinal de banda limitada ao longo dessa cadeia e mostra que, para essas entradas, a cadeia inteira age como um único sistema LIT de tempo contínuo.'},
{t:'box', hd:'Duas variáveis de frequência', html:'Os dois tipos de frequência aparecem juntos aqui, então esta seção escreve $\\omega$ para a frequência de tempo contínuo em rad/s, com $X_c(j\\omega)$, e $\\Omega$ para a frequência de tempo discreto em rad/amostra, com $X_d(e^{j\\Omega})=\\sum_nx_d[n]e^{-j\\Omega n}$. O Capítulo 6 escreveu $\\omega$ para a variável de tempo discreto; a Seção 7.6 volta a essa notação. O índice $c$ marca um sinal de tempo contínuo, e $d$, uma sequência.'},

{t:'h3', text:'A cadeia de processamento'},
{t:'fig', svg:()=>P.blocks({w:760,h:130,items:[
  {t:'arrow',x1:8,y1:56,x2:104,y2:56,label:'x_c(t)',tex:true},
  {t:'box',x:104,y:32,w:92,h:48,label:'\\text{C/D}',tex:true,fs:16},
  {t:'arrow',x1:196,y1:56,x2:290,y2:56,label:'x_d[n]',tex:true},
  {t:'box',x:290,y:32,w:176,h:48,label:'H_d(e^{j\\Omega})',tex:true,fs:16},
  {t:'arrow',x1:466,y1:56,x2:560,y2:56,label:'y_d[n]',tex:true},
  {t:'box',x:560,y:32,w:92,h:48,label:'\\text{D/C}',tex:true,fs:16},
  {t:'arrow',x1:652,y1:56,x2:752,y2:56,label:'y_c(t)',tex:true},
  {t:'text',x:150,y:108,label:'T',tex:true,fs:15},
  {t:'text',x:606,y:108,label:'T',tex:true,fs:15}
]}), cap:'Processamento em tempo discreto de um sinal de tempo contínuo: um conversor C/D, um sistema de tempo discreto e um conversor D/C, ambos os conversores trabalhando com o mesmo período $T$.', short:'A cadeia de processamento em tempo discreto.'},
{t:'eq', tex:'x_d[n]=x_c(nT),\\qquad y_c(t)=\\sum_{n=-\\infty}^{\\infty}y_d[n]\\,\\operatorname{sinc}\\Bigl(\\frac{\\pi(t-nT)}{T}\\Bigr),\\qquad \\operatorname{sinc}(\\theta)=\\frac{\\sin\\theta}{\\theta}.'},
{t:'p', text:'O conversor <b>C/D</b> (de contínuo para discreto) guarda as amostras. O conversor <b>D/C</b> reconstrói o sinal de banda limitada que passa pelos números de saída, com o filtro ideal de ganho $T$ e corte $\\pi/T$ da Seção 7.3, de modo que $y_c(nT)=y_d[n]$ em toda amostra. Só $H_d$ muda o espectro; os conversores amostram e reconstroem. Se $y_d[n]=x_d[n]$ e a entrada é de banda limitada com $\\omega_s>2\\omega_M$, a cadeia devolve $y_c(t)=x_c(t)$.'},

{t:'h3', text:'De radianos por segundo a radianos por amostra'},
{t:'p', text:'A amostra $n$ é tomada em $t=nT$, então uma exponencial de tempo contínuo $e^{j\\omega t}$ se torna $e^{j\\omega nT}=e^{j(\\omega T)n}$. Sua frequência de tempo discreto é, portanto,'},
{t:'eqbox', cap:'Mapeamento de frequências',
 tex:['\\underbrace{\\Omega}_{\\text{rad/amostra}}=\\underbrace{\\omega}_{\\text{rad/s}}\\;\\underbrace{T}_{\\text{s/amostra}}'],
 after:'$T$ é dado em segundos por amostra, então as unidades conferem. A taxa de amostragem $\\omega_s=2\\pi/T$ cai em $\\Omega=\\omega_sT=2\\pi$, e $\\omega_s/2$ cai em $\\Omega=\\pi$. A borda da banda $\\omega_M$ cai em $\\Omega_M=\\omega_MT$. As cópias ficam separadas enquanto $\\Omega_M<\\pi$, isto é, $\\omega_MT<\\pi$, isto é, $\\omega_M<\\pi/T=\\omega_s/2$: de novo o teorema da amostragem.'},
{t:'p', text:'Para o sinal de referência, $\\omega_M=2\\pi$ rad/s, amostrado com $T=0.2$ s, a borda da banda cai em $\\Omega_M=2\\pi\\times0.2=0.4\\pi$. Com $T=0.25$ s, ela cai em $0.5\\pi$. Com $T=0.6$ s, ela cai em $1.2\\pi>\\pi$, e as cópias se sobrepõem.'},
{t:'figrow', n:2, items:[
 {svg:()=>{ const hM=WM*0.25;
   const a=ax2({xr:[-3*PI,3*PI],yr:[-0.2,1.8],xpi:PI,xlabel:'\\Omega\\;[\\text{rad/amostra}]',ylabel:'T\\,X_d(e^{j\\Omega})',yticksOverride:[0,1]});
   for(let k=-2;k<=2;k++) a.curve(W=>{ const y=tri5(W,2*PI*k,hM); return y>0?y:NaN; },{color:KCOL(k),n:1800});
   period(a,1.35); return a.svg(); },
  cap:'O sinal de referência amostrado com $T=0.25$ s e traçado multiplicado por $T$ em função de $\\Omega$: $\\Omega_M=0.5\\pi$, e uma cópia a cada $2\\pi$.', short:'O espectro das amostras em função de $\\Omega$, $T=0.25$ s.'},
 {svg:()=>{ const hM=WM*0.6, ov=W=>{ let m=0; for(let k=-4;k<=4;k++) if(tri5(W,2*PI*k,hM)>1e-9) m++; return m>1; };
   const a=ax2({xr:[-3*PI,3*PI],yr:[-0.2,1.8],xpi:PI,xlabel:'\\Omega\\;[\\text{rad/amostra}]',ylabel:'T\\,X_d(e^{j\\Omega})',yticksOverride:[0,1]});
   for(let k=-3;k<=3;k++) a.curve(W=>{ const y=tri5(W,2*PI*k,hM); return y>0&&!ov(W)?y:NaN; },{color:KCOL(k),n:1800});
   for(let k=-3;k<=3;k++) a.curve(W=>{ const y=tri5(W,2*PI*k,hM); return y>0&&ov(W)?y:NaN; },{color:KCOL(k),n:1800,width:1.2,dash:'4 4'});
   a.curve(W=>{ if(!ov(W)) return NaN; let s=0; for(let k=-4;k<=4;k++) s+=tri5(W,2*PI*k,hM); return s; },{color:C.err,n:2400,width:2.4});
   period(a,1.35); return a.svg(); },
  cap:'O mesmo sinal com $T=0.6$ s: $\\Omega_M=1.2\\pi>\\pi$, e cópias vizinhas se sobrepõem, em vermelho.', short:'O espectro das amostras em função de $\\Omega$, $T=0.6$ s.'}
]},

{t:'h3', text:'O espectro das amostras'},
{t:'p', text:'O espectro da sequência $x_d[n]$ decorre do espectro amostrado da Seção 7.1 por uma mudança de variável. O Passo 1 escreve as duas transformadas como somas sobre as mesmas amostras. O impulso $\\delta(t-nT)$ tem transformada $\\int\\delta(t-nT)e^{-j\\omega t}\\,\\d t=e^{-j\\omega nT}$ pelo peneiramento, então a transformada de $x_p(t)=\\sum_nx_c(nT)\\,\\delta(t-nT)$ é uma soma de termos desse tipo. A segunda linha é a definição da transformada de $x_d[n]=x_c(nT)$.'},
{t:'eq', tex:'\\begin{aligned}X_p(j\\omega)&=\\sum_{n=-\\infty}^{\\infty}x_c(nT)\\,e^{-j\\omega nT}\\\\X_d(e^{j\\Omega})&=\\sum_{n=-\\infty}^{\\infty}x_c(nT)\\,e^{-j\\Omega n}\\end{aligned}'},
{t:'p', text:'O Passo 2 as compara. As duas somas são iguais quando $\\omega T=\\Omega$, isto é, $\\omega=\\Omega/T$. Então substitua o espectro amostrado e use $k\\omega_sT=2\\pi k$:'},
{t:'eqbox', cap:'O espectro da sequência de amostras',
 tex:['\\begin{aligned}X_d(e^{j\\Omega})&=X_p\\Bigl(j\\frac{\\Omega}{T}\\Bigr)=\\frac{1}{T}\\sum_{k=-\\infty}^{\\infty}X_c\\Bigl(j\\Bigl(\\frac{\\Omega}{T}-k\\omega_s\\Bigr)\\Bigr)\\\\&=\\frac{1}{T}\\sum_{k=-\\infty}^{\\infty}X_c\\Bigl(j\\,\\frac{\\Omega-2\\pi k}{T}\\Bigr)\\end{aligned}'],
 after:'A segunda linha escreve $\\frac{\\Omega}{T}-k\\omega_s=\\frac{\\Omega-k\\omega_sT}{T}=\\frac{\\Omega-2\\pi k}{T}$. A cópia $k$ fica em $\\Omega=2\\pi k$ para todo $T$; mudar $T$ apenas expande o desenho, porque o eixo do tempo $t=nT$ se tornou o inteiro $n$. O resultado se repete a cada $2\\pi$ em $\\Omega$, como todo espectro de tempo discreto deve fazer.'},

{t:'h3', text:'O sistema equivalente de tempo contínuo'},
{t:'p', text:'Acompanhe pela cadeia uma entrada de banda limitada com $X_c(j\\omega)=0$ para $|\\omega|\\ge\\omega_s/2$. O conversor D/C forma $\\sum_ny_d[n]\\,\\delta(t-nT)$, cuja transformada é $\\sum_ny_d[n]e^{-j\\omega nT}=Y_d(e^{j\\omega T})$ pelo Passo 1, e multiplica pelo filtro de ganho $T$ em $|\\omega|<\\omega_s/2$. Dentro dessa banda:'},
{t:'eq', tex:'\\begin{aligned}Y_c(j\\omega)&=T\\,Y_d(e^{j\\omega T})=T\\,H_d(e^{j\\omega T})\\,X_d(e^{j\\omega T})\\\\&=T\\,H_d(e^{j\\omega T})\\cdot\\frac{1}{T}\\,X_c(j\\omega)=H_d(e^{j\\omega T})\\,X_c(j\\omega).\\end{aligned}'},
{t:'p', text:'A segunda igualdade é a propriedade da convolução do sistema de tempo discreto, $Y_d=H_dX_d$. A terceira usa o espectro das amostras em $\\Omega=\\omega T$: para $|\\omega|<\\omega_s/2$, só a cópia $k=0$ está ali, e ela é $X_c(j\\omega)/T$. Fora da banda, o filtro D/C dá zero.'},
{t:'eqbox', cap:'Resultado-chave: o sistema equivalente',
 tex:['H_{\\text{eff}}(j\\omega)=\\begin{cases}H_d\\bigl(e^{j\\omega T}\\bigr),&|\\omega|<\\omega_s/2\\\\0,&|\\omega|>\\omega_s/2\\end{cases}'],
 after:'Isso vale para toda entrada com $X_c(j\\omega)=0$ em $|\\omega|\\ge\\omega_s/2$. Para outras entradas, a cadeia nem sequer é invariante no tempo: um pulso curto pode cair entre duas amostras e desaparecer, enquanto o mesmo pulso deslocado para um instante de amostragem não desaparece. Para projetar $H_d$ para um $H_{\\text{eff}}$ desejado, leia o resultado-chave de trás para frente: $H_d(e^{j\\Omega})=H_{\\text{eff}}(j\\Omega/T)$ para $|\\Omega|<\\pi$, repetido a cada $2\\pi$.'},
{t:'p', text:'Um exemplo: a média de três pontos $y_d[n]=\\frac14x_d[n+1]+\\frac12x_d[n]+\\frac14x_d[n-1]$. Um deslocamento de uma amostra multiplica a transformada por $e^{\\pm j\\Omega}$, então'},
{t:'eq', tex:'H_d(e^{j\\Omega})=\\frac14e^{j\\Omega}+\\frac12+\\frac14e^{-j\\Omega}=\\frac12+\\frac14\\bigl(e^{j\\Omega}+e^{-j\\Omega}\\bigr)=\\frac12+\\frac12\\cos\\Omega=\\frac12(1+\\cos\\Omega),'},
{t:'p', text:'usando $e^{j\\Omega}+e^{-j\\Omega}=2\\cos\\Omega$. Com $T=0.25$ s, $\\omega_s/2=\\pi/T=4\\pi$ rad/s e $H_{\\text{eff}}(j\\omega)=\\frac12\\bigl(1+\\cos(0.25\\,\\omega)\\bigr)$ para $|\\omega|<4\\pi$. Em $\\omega=2\\pi$, ela vale $\\frac12(1+\\cos(\\pi/2))=\\frac12$. Em $\\omega=6\\pi>4\\pi$, ela vale 0: o conversor D/C remove essa frequência, embora o próprio $H_d$ se repita ali.'},
{t:'fig', svg:()=>{ const T=0.25, Hd=W=>0.5*(1+Math.cos(W));
  const a=ax({xr:[-3*PI,3*PI],yr:[-0.2,1.45],xticksOverride:[-3*PI,-2*PI,-PI,0,PI,2*PI,3*PI],xtickfmt:v=>P.piTick(v/T),
    xlabel:'\\omega\\;[\\text{rad/s}]',ylabel:'|H_{\\text{eff}}(j\\omega)|',yticksOverride:[0,0.5,1]});
  a.curve(W=>Math.abs(W)>=PI?Hd(W):NaN,{color:C.muted,n:1800,width:1.2,dash:'4 4'});
  a.curve(W=>Math.abs(W)<=PI?Hd(W):NaN,{color:C.h,n:900});
  a.poly([[-3*PI,0],[-PI,0]],{color:C.h}); a.poly([[PI,0],[3*PI,0]],{color:C.h});
  a.vline(-PI,{color:C.coral,opacity:.6}); a.vline(PI,{color:C.coral,opacity:.6});
  a.note(PI,1.2,'\\omega_s/2=4\\pi',{tex:true,anchor:'start',dx:6,color:C.coral,fs:12});
  return a.svg(); },
 cap:'A média de três pontos com $T=0.25$ s como sistema de tempo contínuo: $H_{\\text{eff}}(j\\omega)=\\frac12\\bigl(1+\\cos(\\omega T)\\bigr)$ para $|\\omega|<\\omega_s/2=4\\pi$ rad/s, em âmbar, e zero além disso. A curva cinza tracejada é a $H_d(e^{j\\omega T})$ periódica que o conversor D/C corta.', short:'O sistema equivalente de uma média de três pontos.'},
{t:'ex', hd:'Exemplo 7.13 — uma frequência de corte digital em hertz', rows:[
 ['Dados','Um filtro passa-baixas digital que mantém $|\\Omega|<\\Omega_c=\\pi/4$, operado em $f_s=8$ kHz e depois em $f_s=44.1$ kHz.'],
 ['Pedido','Sua frequência de corte em rad/s e em hertz em cada taxa.'],
 ['Método','Leia o resultado-chave de trás para frente: o filtro mantém $|\\omega T|<\\Omega_c$, então $\\omega_c=\\Omega_c/T=\\Omega_cf_s$ e $f_c=\\omega_c/2\\pi=\\Omega_cf_s/2\\pi$.'],
 ['Solução','Em $f_s=8$ kHz: $$\\omega_c=\\frac{\\pi}{4}\\cdot8000=2000\\pi\\ \\text{rad/s},\\qquad f_c=\\frac{2000\\pi}{2\\pi}=1000\\ \\text{Hz}=1\\ \\text{kHz}.$$ Em $f_s=44.1$ kHz: $f_c=\\frac{\\pi/4}{2\\pi}\\cdot44.1=\\frac{44.1}{8}=5.5125$ kHz. Para $\\Omega_c=\\pi/4$ em geral, $f_c=f_s/8$.'],
 ['Verificação','A frequência de corte deve ficar abaixo de $f_s/2$, porque $\\Omega_c<\\pi$: $1<4$ kHz e $5.5125<22.05$ kHz. O filtro armazena apenas $\\Omega_c$; a taxa de amostragem decide onde ele age. Uma placa de som que muda sua taxa move junto todas as frequências de corte, então um filtro digital é projetado para a taxa em que opera. Para um filtro que mantém $|\\Omega|<\\pi/2$ a $16$ kHz, $f_c=\\frac{\\pi/2}{2\\pi}\\cdot16=4$ kHz.']
]},

{t:'h3', text:'Um diferenciador digital'},
{t:'p', text:'A derivada $\\d x_c/\\d t$ tem transformada $j\\omega X_c(j\\omega)$. Assim, um diferenciador de banda limitada é'},
{t:'eq', tex:'H_{\\text{eff}}(j\\omega)=\\begin{cases}j\\omega,&|\\omega|<\\omega_s/2\\\\0,&|\\omega|>\\omega_s/2\\end{cases}\\qquad\\Longrightarrow\\qquad H_d(e^{j\\Omega})=H_{\\text{eff}}\\Bigl(j\\frac{\\Omega}{T}\\Bigr)=j\\,\\frac{\\Omega}{T},\\quad|\\Omega|<\\pi.'},
{t:'p', text:'Fora de $|\\Omega|<\\pi$, a resposta se repete a cada $2\\pi$. Sua magnitude é a rampa $|\\Omega|/T$, que atinge $\\pi/T$ na borda da banda; com $T=0.25$ s, isso é $4\\pi$, e em $\\Omega=\\pi/2$ é $(\\pi/2)/0.25=2\\pi$. Sua fase é $+\\pi/2$ para $\\Omega>0$ e $-\\pi/2$ para $\\Omega<0$, e em $\\Omega=\\pi$ a resposta salta de $j\\pi/T$ para $-j\\pi/T$.'},
{t:'ex', hd:'Exemplo 7.14 — o diferenciador aplicado a um tom', rows:[
 ['Dados','O diferenciador digital com $f_s=1$ kHz e o tom de entrada $x_c(t)=\\cos(2\\pi f_0t)$.'],
 ['Pedido','$y_c(t)$ para $f_0=100$ Hz e seu pico para $f_0=700$ Hz.'],
 ['Método','Escreva o tom amostrado como duas exponenciais complexas, multiplique cada uma por $H_d$ na sua própria frequência e converta de volta com $\\Omega_0=\\omega_0T$.'],
 ['Solução','As amostras são $x_d[n]=\\cos(\\Omega_0n)=\\frac12e^{j\\Omega_0n}+\\frac12e^{-j\\Omega_0n}$ com $\\Omega_0=\\omega_0T$. Para $0<\\Omega_0<\\pi$, $H_d(e^{j\\Omega_0})=j\\Omega_0/T$ e $H_d(e^{-j\\Omega_0})=-j\\Omega_0/T$, então $$\\begin{aligned}y_d[n]&=\\frac12\\cdot\\frac{j\\Omega_0}{T}e^{j\\Omega_0n}-\\frac12\\cdot\\frac{j\\Omega_0}{T}e^{-j\\Omega_0n}=\\frac{\\Omega_0}{T}\\cdot j\\cdot\\frac{e^{j\\Omega_0n}-e^{-j\\Omega_0n}}{2}\\\\&=\\frac{\\Omega_0}{T}\\cdot j\\cdot j\\sin(\\Omega_0n)=-\\frac{\\Omega_0}{T}\\sin(\\Omega_0n)=-\\omega_0\\sin(\\omega_0nT).\\end{aligned}$$ O ganho é $\\Omega_0/T=\\omega_0$ e o deslocamento de fase é $\\pi/2$, pois $-\\sin\\theta=\\cos(\\theta+\\pi/2)$. O conversor D/C devolve $y_c(t)=-\\omega_0\\sin(\\omega_0t)=\\d x_c/\\d t$. Em $f_0=100$ Hz, $\\Omega_0=2\\pi\\cdot100\\cdot0.001=0.2\\pi<\\pi$, e o pico da saída é $\\omega_0=200\\pi\\approx628.3$ por segundo, isto é, $0.628$ por ms. Em $f_0=700$ Hz, $\\Omega_0=1.4\\pi>\\pi$: o tom fica acima de $f_s/2=500$ Hz, então primeiro ele se dobra, para $f_s-f_0=300$ Hz, porque $\\cos(1.4\\pi n)=\\cos(2\\pi n-0.6\\pi n)=\\cos(0.6\\pi n)$. O filtro então diferencia o alias de 300 Hz, e o pico da saída é $2\\pi\\cdot300=600\\pi\\approx1885$ por segundo.'],
 ['Verificação','Para $f_0=100$ Hz, a saída é a derivada verdadeira da entrada. Para $f_0=700$ Hz, não é: a derivada verdadeira teria pico $2\\pi\\cdot700$ por segundo em 700 Hz, enquanto a cadeia dá um tom de 300 Hz com pico menor. O sistema equivalente vale apenas para entradas de banda limitada.']
]},
{t:'figrow', n:2, items:[
 {svg:()=>{ const T=0.25, top=PI/T;
   const a=ax2({xr:[-3*PI,3*PI],yr:[-0.1*top,1.35*top],xpi:PI,xlabel:'\\Omega\\;[\\text{rad/amostra}]',ylabel:'|H_d(e^{j\\Omega})|',yticksOverride:[0,2*PI,4*PI],ytickfmt:P.piTick});
   a.curve(W=>Math.abs(wrap(W))/T,{color:C.h,n:1800});
   period(a,1.2*top); return a.svg(); },
  cap:'A magnitude do diferenciador digital para $T=0.25$ s: uma rampa até $\\pi/T=4\\pi$ em $\\Omega=\\pm\\pi$, repetida a cada $2\\pi$.', short:'O diferenciador digital, $T=0.25$ s.'},
 {svg:()=>{ const w0=0.2*PI;
   const a=ax2({xr:[-0.2,10.2],yr:[-1.3,1.6],xlabel:'t\\;[\\text{ms}]',ylabel:'x_c(t),\\;y_c(t)',yticksOverride:[-1,0,1],xticksOverride:[0,2,4,6,8,10]});
   a.curve(t=>Math.cos(w0*t),{color:C.in,width:1.4,dash:'5 5',n:2000});
   a.curve(t=>-w0*Math.sin(w0*t),{color:C.out,width:2.4,n:2000});
   for(let n=0;n<=10;n++) a.point(n,-w0*Math.sin(w0*n),{color:C.out,r:4});
   return a.svg(); },
  cap:'Um tom de $100$ Hz, tracejado, e a saída do diferenciador com $f_s=1$ kHz, em unidades por milissegundo: $-0.2\\pi\\sin(0.2\\pi t)$ com $t$ em ms, pico $0.628$.', short:'O diferenciador aplicado a um tom de $100$ Hz.'}
]},

{t:'h3', text:'Um atraso de meia amostra'},
{t:'p', text:'Um atraso de $\\Delta$ multiplica a transformada por $e^{-j\\omega\\Delta}$. Um atraso de banda limitada de meio período de amostragem, $\\Delta=T/2$, é, portanto,'},
{t:'eq', tex:'H_{\\text{eff}}(j\\omega)=e^{-j\\omega T/2},\\ |\\omega|<\\omega_s/2\\quad\\Longrightarrow\\quad H_d(e^{j\\Omega})=e^{-j\\frac{\\Omega}{T}\\cdot\\frac{T}{2}}=e^{-j\\Omega/2},\\ |\\Omega|<\\pi.'},
{t:'p', text:'Seu ganho é $|H_d|=1$, e sua fase $-\\Omega/2$ é uma reta: toda frequência é atrasada de meia amostra. A saída é $y_d[n]=y_c(nT)=x_c(nT-T/2)$, a curva que passa pelas amostras lida meio passo antes. Não existe uma fórmula $x_d[n-\\frac12]$: uma sequência não tem valor em $n-\\frac12$. Por exemplo, com $T=1$ ms e $x_c(t)=\\cos(2\\pi\\cdot250\\,t)$, $t$ em segundos, $y_d[0]=x_c(-0.0005)=\\cos(-2\\pi\\cdot250\\cdot0.0005)=\\cos(-\\pi/4)\\approx0.707$.'},
{t:'p', text:'A resposta ao impulso é a transformada inversa de $H_d$ sobre um período:'},
{t:'eqbox', cap:'A resposta ao impulso do atraso de meia amostra',
 tex:['\\begin{aligned}h[n]&=\\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi}e^{-j\\Omega/2}\\,e^{j\\Omega n}\\,\\d\\Omega=\\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi}e^{j\\Omega(n-\\frac12)}\\,\\d\\Omega=\\frac{1}{2\\pi}\\left[\\frac{e^{j\\Omega(n-\\frac12)}}{j(n-\\frac12)}\\right]_{-\\pi}^{\\pi}\\\\&=\\frac{1}{2\\pi}\\cdot\\frac{2j\\sin\\bigl(\\pi(n-\\frac12)\\bigr)}{j(n-\\frac12)}=\\frac{\\sin\\bigl(\\pi(n-\\frac12)\\bigr)}{\\pi(n-\\frac12)}=\\operatorname{sinc}\\Bigl(\\pi\\bigl(n-\\tfrac12\\bigr)\\Bigr)\\end{aligned}'],
 after:'Os expoentes se combinam como $-\\Omega/2+\\Omega n=\\Omega(n-\\frac12)$, e $n-\\frac12$ nunca é zero, então a primitiva não tem denominador nulo. A avaliação em $\\pm\\pi$ usa $e^{j\\theta}-e^{-j\\theta}=2j\\sin\\theta$. Aqui $\\operatorname{sinc}(\\theta)=\\sin\\theta/\\theta$, não normalizada. Como $\\sin\\bigl(\\pi(n-\\frac12)\\bigr)=(-1)^{n+1}$, $h[n]=(-1)^{n+1}/\\bigl(\\pi(n-\\frac12)\\bigr)$: ela nunca é zero e decai apenas como $1/n$, então toda amostra de entrada contribui para toda amostra de saída. Os dois valores centrais são iguais: $h[0]=\\frac{-1}{-\\pi/2}=\\frac{2}{\\pi}$ e $h[1]=\\frac{1}{\\pi/2}=\\frac{2}{\\pi}$.'},
{t:'p', text:'Um segundo caminho dá o mesmo $h[n]$. Alimente a cadeia com $x_c(t)=\\sin(\\pi t/T)/(\\pi t)$, cuja transformada é 1 em $|\\omega|<\\pi/T$ (Exemplo 7.4 com $W=\\pi/T$). Suas amostras são $x_d[n]=\\sin(\\pi n)/(\\pi nT)=0$ para $n\\ne0$ e $x_d[0]=1/T$, então $x_d[n]=\\frac1T\\delta[n]$ e a saída é $\\frac1Th[n]$. A saída também é $x_c(nT-T/2)$, então $h[n]=T\\,x_c(nT-\\frac T2)=\\frac{\\sin(\\pi(n-\\frac12))}{\\pi(n-\\frac12)}$.'},
{t:'figrow', n:2, items:[
 {svg:()=>{ const xh=t=>Math.sin(2*PI*0.15*t)+0.5*Math.cos(2*PI*0.32*t);
   const a=ax2({xr:[-0.6,8.6],yr:[-1.7,1.85],xlabel:'t\\;[\\text{ms}]',ylabel:'x_c(t),\\;y_c(t)',yticksOverride:[-1,0,1],xticksOverride:[0,2,4,6,8]});
   a.curve(xh,{color:C.in,width:1.4,dash:'5 5',n:1600});
   a.curve(t=>xh(t-0.5),{color:C.out,width:2,n:1600});
   a.stem(D(n=>xh(n),0,8),{color:C.mid,r:4});
   a.stem(D(n=>xh(n-0.5),0,8),{color:C.out,r:4});
   return a.svg(); },
  cap:'$x_c(t)=\\sin(2\\pi\\,0.15t)+0.5\\cos(2\\pi\\,0.32t)$ com $t$ em ms, amostrado com $T=1$ ms, em violeta. O atraso de meia amostra dá $y_d[n]=x_c(nT-T/2)$, em verde, as amostras da curva atrasada.', short:'O atraso de meia amostra no tempo.'},
 {svg:()=>{ const a=ax2({xr:[-5.6,6.6],yr:[-0.45,0.95],xlabel:'n',ylabel:'h[n]',yticksOverride:[-0.25,0,0.25,0.5],xticksOverride:[-4,-2,0,2,4,6]});
   a.curve(t=>sinc(PI*(t-0.5)),{color:C.mid,width:1.3,dash:'6 5',n:1600});
   a.stem(D(n=>sinc(PI*(n-0.5)),-5,6),{color:C.h,r:4.4});
   return a.svg(); },
  cap:'A resposta ao impulso $h[n]=\\operatorname{sinc}\\bigl(\\pi(n-\\frac12)\\bigr)$, com $\\operatorname{sinc}(\\theta)=\\sin\\theta/\\theta$: o núcleo deslocado de meia amostra, tracejado, lido nos inteiros. Todo $n$ tem um valor.', short:'A resposta ao impulso do atraso de meia amostra.'}
]},

{t:'h3', text:'Quantização'},
{t:'p', text:'Um conversor C/D real com $B$ bits também arredonda cada amostra para um de $2^{B}$ níveis, de modo que o resultado $x_q[n]$ seja um número que o computador possa armazenar. Na faixa de $-1$ a $1$, os níveis ficam a um passo $\\Delta$ um do outro:'},
{t:'eq', tex:'\\Delta=\\frac{2}{2^{B}},\\qquad e[n]=x_q[n]-x[n],\\qquad |e[n]|\\le\\frac{\\Delta}{2}.'},
{t:'p', text:'Cada valor vai para o nível do seu próprio passo, e o nível fica no meio do passo, então nenhum valor fica a mais de meio passo do seu nível. Um bit a mais divide $\\Delta$ ao meio, e com ele o maior erro. Com $B=4$, $\\Delta=2/16=1/8$ e $|e|\\le1/16$. O arredondamento é uma segunda perda, além do aliasing: ele não pode ser desfeito, e nenhuma taxa de amostragem o elimina. Só mais bits o tornam menor.'},
{t:'p', text:'O tamanho do erro é medido pela sua potência. Considere o erro distribuído uniformemente em $-\\Delta/2<e<\\Delta/2$, com densidade $1/\\Delta$. Seu valor quadrático médio é'},
{t:'eq', tex:'\\overline{e^{2}}=\\frac{1}{\\Delta}\\int_{-\\Delta/2}^{\\Delta/2}e^{2}\\,\\d e=\\frac{1}{\\Delta}\\Bigl[\\frac{e^{3}}{3}\\Bigr]_{-\\Delta/2}^{\\Delta/2}=\\frac{1}{\\Delta}\\cdot\\frac{1}{3}\\Bigl(\\frac{\\Delta^{3}}{8}+\\frac{\\Delta^{3}}{8}\\Bigr)=\\frac{\\Delta^{2}}{12}.'},
{t:'p', text:'Um seno de fundo de escala $\\sin(\\omega_0t)$ tem potência $\\frac12$, a média de $\\sin^{2}$. Com $\\Delta^{2}=4/2^{2B}$, a relação sinal-ruído em decibéis é'},
{t:'eqbox', cap:'Cerca de seis decibéis por bit',
 tex:['\\begin{aligned}\\text{SNR}&=10\\log_{10}\\frac{1/2}{\\Delta^{2}/12}=10\\log_{10}\\frac{6}{\\Delta^{2}}=10\\log_{10}\\frac{6\\cdot2^{2B}}{4}=10\\log_{10}\\bigl(1.5\\cdot2^{2B}\\bigr)\\\\&=10\\log_{10}1.5+2B\\cdot10\\log_{10}2\\approx1.76+6.02\\,B\\ \\text{dB}\\end{aligned}'],
 after:'A última linha usa $\\log(ab)=\\log a+\\log b$ e $\\log(2^{2B})=2B\\log2$, com $10\\log_{10}1.5\\approx1.76$ e $20\\log_{10}2\\approx6.02$. Cada bit extra acrescenta cerca de 6 dB, então passar de 12 para 14 bits acrescenta cerca de $2\\times6.02\\approx12$ dB. A regra dá $19.8$ dB com 3 bits, $49.9$ dB com 8 e $98.1$ dB com 16, o formato do CD; a relação medida num seno de fundo de escala amostrado fica a menos de 1 dB da regra a partir de 3 bits.'},
{t:'figrow', n:2, items:[
 {svg:()=>{ const B=3, L=8, Dl=2/L, Q=x=>Math.max(-1+Dl/2,Math.min(1-Dl/2,Dl*(Math.floor(x/Dl)+0.5))), x=t=>Math.sin(2*PI*t);
   const a=ax2({xr:[-0.02,1.02],yr:[-1.25,1.45],pad:{l:74,r:22,t:26,b:34},xlabel:'t\\;[\\text{ms}]',ylabel:'x(t),\\;x_q[n]',yticksOverride:[-1,0,1],xticksOverride:[0,0.25,0.5,0.75,1]});
   for(let i=0;i<L;i++) a.hline(-1+Dl*(i+0.5),{color:C.muted,opacity:.4});
   a.curve(x,{color:C.in,width:1.4,dash:'5 5',n:1600});
   a.curve(t=>Q(x(t)),{color:C.out,width:2,n:3200});
   for(let n=0;n<=16;n++) a.point(n/16,Q(x(n/16)),{color:C.mid,r:4});
   return a.svg(); },
  cap:'Um seno de fundo de escala de $1$ kHz, $t$ em ms, amostrado 16 vezes por ciclo e arredondado com $B=3$ bits: $8$ níveis, $\\Delta=0.25$, linhas pontilhadas.', short:'Quantização de um seno com $3$ bits.'},
 {svg:()=>{ const a=ax2({xr:[0,17],yr:[0,112],xlabel:'B\\;[\\text{bits}]',ylabel:'\\text{SNR}\\;[\\text{dB}]',yticksOverride:[0,20,40,60,80,100],xticksOverride:[1,4,8,12,16]});
   a.curve(B=>6.02*B+1.76,{color:C.mid,width:2,n:200});
   for(const B of [3,8,16]) a.point(B,6.02*B+1.76,{color:C.out,r:5});
   return a.svg(); },
  cap:'A regra $\\text{SNR}\\approx6.02B+1.76$ dB, com os três casos $B=3$, $8$ e $16$ marcados.', short:'Relação sinal-ruído em função do número de bits.'}
]},

/* ================================================================ 7.6 */
{t:'h2', num:'7.6', text:'Dizimação e interpolação'},
{t:'p', text:'Uma sequência também pode ser amostrada: mantenha um valor a cada $N$ e zere os demais. Esta seção deduz o que isso faz com o espectro e depois usa o resultado para reduzir a taxa de uma sequência (<b>dizimação</b>) e para aumentá-la (<b>interpolação</b>). Todo espectro aqui é uma transformada de tempo discreto, então a variável de frequência é $\\omega$ em rad/amostra, como no Capítulo 6, e todo espectro se repete a cada $2\\pi$.'},
{t:'p', text:'A sequência de referência desta seção é $x[n]=\\bigl(\\sin(\\pi n/8)/(\\pi n/8)\\bigr)^{2}$, com $x[0]=1$. Escreva-a como $x[n]=64\\,g[n]^{2}$ com $g[n]=\\sin(Wn)/(\\pi n)$ e $W=\\pi/8$, porque $\\sin(\\pi n/8)/(\\pi n/8)=8\\sin(Wn)/(\\pi n)$. A transformada de $g$ é 1 em $|\\omega|\\le W$ e 0 em $W<|\\omega|\\le\\pi$ (Capítulo 6). Elevar ao quadrado no tempo é uma convolução periódica dividida por $2\\pi$, e a convolução desse retângulo consigo mesmo é o triângulo $2W-|\\omega|$ em $|\\omega|\\le2W$, como no Exemplo 7.5. Assim,'},
{t:'eq', tex:'X(e^{j\\omega})=64\\cdot\\frac{1}{2\\pi}\\bigl(2W-|\\omega|\\bigr)=\\frac{32}{\\pi}\\Bigl(\\frac{\\pi}{4}-|\\omega|\\Bigr),\\qquad|\\omega|\\le\\frac{\\pi}{4},'},
{t:'p', text:'um triângulo de pico $\\frac{32}{\\pi}\\cdot\\frac{\\pi}{4}=8$ que chega a zero em $\\omega_M=\\pi/4$, repetido a cada $2\\pi$.'},

{t:'h3', text:'Amostragem de uma sequência'},
{t:'eqbox', cap:'Amostragem de uma sequência',
 tex:['p[n]=\\sum_{k=-\\infty}^{\\infty}\\delta[n-kN],\\qquad x_p[n]=x[n]\\,p[n]',
      'x_p[n]=\\sum_{k=-\\infty}^{\\infty}x[n]\\,\\delta[n-kN]=\\sum_{k=-\\infty}^{\\infty}x[kN]\\,\\delta[n-kN]=\\begin{cases}x[n],&n=kN\\\\0,&\\text{caso contrário}\\end{cases}'],
 after:'O amostrador multiplica $x[n]$ por uma amostra unitária a cada $N$ amostras; o inteiro $N$ é o período de amostragem. O segundo passo usa $x[n]\\,\\delta[n-kN]=x[kN]\\,\\delta[n-kN]$, porque $\\delta[n-kN]$ é zero exceto em $n=kN$. Por exemplo, com $x[n]=(0.5)^{|n|}$ e $N=3$, $x_p[4]=0$, porque 4 não é múltiplo de 3.'},
{t:'figrow', n:2, items:[
 {svg:()=>{ const a=ax2({xr:[-12.6,12.6],yr:[-0.15,1.3],xlabel:'n',ylabel:'x[n]',yticksOverride:[0,0.5,1],xticksOverride:[-12,-6,0,6,12]});
   a.stem(D(x6,-12,12),{color:C.in,r:3.6}); return a.svg(); },
  cap:'A sequência de referência $x[n]=\\bigl(\\sin(\\pi n/8)/(\\pi n/8)\\bigr)^{2}$.', short:'A sequência de referência da Seção 7.6.'},
 {svg:()=>{ const a=ax2({xr:[-12.6,12.6],yr:[-0.15,1.3],xlabel:'n',ylabel:'x_p[n]',yticksOverride:[0,0.5,1],xticksOverride:[-12,-6,0,6,12]});
   a.stem(D(n=>(((n%3)+3)%3===0)?x6(n):0,-12,12),{color:C.mid,r:3.6}); return a.svg(); },
  cap:'A sequência amostrada $x_p[n]$ com $N=3$: um valor a cada três é mantido e os demais são zero.', short:'A sequência amostrada, $N=3$.'}
]},

{t:'h3', text:'O espectro de uma sequência amostrada'},
{t:'p', text:'A dedução segue a de tempo contínuo da Seção 7.1. O Passo 1 encontra a transformada de $p[n]$. Ela é periódica com período $N$, então tem uma série de Fourier de tempo discreto com coeficientes'},
{t:'eq', tex:'a_k=\\frac{1}{N}\\sum_{n=0}^{N-1}p[n]\\,e^{-jk(2\\pi/N)n}=\\frac{1}{N}\\,\\bigl(1\\cdot e^{0}\\bigr)=\\frac{1}{N},'},
{t:'p', text:'pois, num período $0\\le n\\le N-1$, só $p[0]=1$ é não nulo. Uma sequência periódica tem impulsos de peso $2\\pi a_k$ em $\\omega=2\\pi k/N$ (Capítulo 6), então'},
{t:'eqbox', cap:'Passo 1: a sequência de amostragem',
 tex:['P(e^{j\\omega})=\\sum_{k=-\\infty}^{\\infty}2\\pi\\cdot\\frac{1}{N}\\,\\delta\\Bigl(\\omega-\\frac{2\\pi k}{N}\\Bigr)=\\frac{2\\pi}{N}\\sum_{k=-\\infty}^{\\infty}\\delta(\\omega-k\\omega_s),\\qquad\\omega_s=\\frac{2\\pi}{N}'],
 after:'Um período de $2\\pi$ contém os $N$ impulsos $k=0,1,\\dots,N-1$, cada um de peso $2\\pi/N$; com $N=4$, são quatro impulsos de peso $\\pi/2$. Aqui $\\omega_s=2\\pi/N$ é a frequência de amostragem da sequência, em rad/amostra.'},
{t:'p', text:'O Passo 2 é a propriedade da multiplicação do Capítulo 6: um produto no tempo é uma convolução periódica sobre um período, dividida por $2\\pi$. O Passo 3 substitui $P$ e aplica o peneiramento. Em $0\\le\\theta<2\\pi$, os impulsos de $P$ são os de $k=0,\\dots,N-1$:'},
{t:'eq', tex:'\\begin{aligned}X_p(e^{j\\omega})&=\\frac{1}{2\\pi}\\int_{0}^{2\\pi}P(e^{j\\theta})\\,X\\bigl(e^{j(\\omega-\\theta)}\\bigr)\\,\\d\\theta=\\frac{1}{2\\pi}\\cdot\\frac{2\\pi}{N}\\sum_{k=0}^{N-1}\\int_{0}^{2\\pi}\\delta(\\theta-k\\omega_s)\\,X\\bigl(e^{j(\\omega-\\theta)}\\bigr)\\,\\d\\theta\\\\&=\\frac{1}{N}\\sum_{k=0}^{N-1}X\\bigl(e^{j(\\omega-k\\omega_s)}\\bigr).\\end{aligned}'},
{t:'eqbox', cap:'Resultado-chave: o espectro de uma sequência amostrada',
 tex:['X_p(e^{j\\omega})=\\frac{1}{N}\\sum_{k=0}^{N-1}X\\bigl(e^{j(\\omega-2\\pi k/N)}\\bigr)'],
 after:'$N$ cópias de $X(e^{j\\omega})$ em cada período, espaçadas de $2\\pi/N$ e multiplicadas por $1/N$. Cada cópia se estende $\\omega_M$ para cada lado do seu centro, então as vizinhas ficam separadas quando $2\\pi/N>2\\omega_M$, isto é,'},
{t:'eq', tex:'\\omega_s>2\\omega_M\\quad\\Longleftrightarrow\\quad\\frac{2\\pi}{N}>2\\omega_M\\quad\\Longleftrightarrow\\quad\\omega_M<\\frac{\\pi}{N}.'},
{t:'p', text:'Para a sequência de referência, $\\omega_M=\\pi/4$: com $N=3$, $\\pi/4<\\pi/3$ e as cópias ficam separadas; com $N=4$, $\\pi/4=\\pi/4$ e elas apenas se tocam; a partir de $N=5$, elas se sobrepõem. Uma sequência com $X(e^{j\\omega})=0$ para $2\\pi/7\\le|\\omega|\\le\\pi$ exige $2\\pi/7<\\pi/N$, isto é, $N<3.5$, então o maior $N$ sem aliasing é 3.'},
{t:'figrow', n:2, items:[
 {svg:()=>{ const N=3, h=8/N;
   const a=ax2({xr:[-3.2*PI,3.2*PI],yr:[-0.3,4.4],xpi:PI,xlabel:'\\omega',ylabel:'X_p(e^{j\\omega})',yticksOverride:[0,8/3],ytickfmt:v=>v<1e-9?'0':'8/3'});
   for(let k=0;k<N;k++) a.curve(w=>tri6(w,2*PI*k/N,W6,h),{color:k?C.mid:C.in,n:2400});
   period(a,3.6); return a.svg(); },
  cap:'O espectro amostrado da sequência de referência com $N=3$: cópias de altura $8/3$, espaçadas de $2\\pi/3$, que ficam separadas.', short:'O espectro da sequência amostrada, $N=3$.'},
 {svg:()=>{ const N=5, h=8/N, n0=w=>{ let c=0; for(let k=0;k<N;k++) if(tri60(w,2*PI*k/N,W6,h)>1e-12) c++; return c; },
     sum=w=>{ let v=0; for(let k=0;k<N;k++) v+=tri60(w,2*PI*k/N,W6,h); return v; };
   const a=ax2({xr:[-3.2*PI,3.2*PI],yr:[-0.3,4.4],xpi:PI,xlabel:'\\omega',ylabel:'X_p(e^{j\\omega})',yticksOverride:[0,8/5],ytickfmt:v=>v<1e-9?'0':'8/5'});
   a.area(w=>n0(w)>=2?sum(w):0,-3.2*PI,3.2*PI,{color:wash(C.err,.22),n:1600});
   for(let k=0;k<N;k++) a.curve(w=>tri6(w,2*PI*k/N,W6,h),{color:k?C.mid:C.in,n:2400,width:1.5});
   a.curve(w=>n0(w)>=2?sum(w):NaN,{color:C.err,n:2400,width:2.4});
   period(a,3.6); return a.svg(); },
  cap:'O mesmo com $N=5$: as cópias, espaçadas de $2\\pi/5$, se sobrepõem porque $\\pi/4>\\pi/5$. A soma delas está em vermelho.', short:'O espectro da sequência amostrada, $N=5$.'}
]},

{t:'h3', text:'Recuperação da sequência'},
{t:'p', text:'Sem aliasing, um filtro passa-baixas ideal de tempo discreto recupera $x[n]$ a partir de $x_p[n]$. Ele mantém a cópia em $\\omega=0$ e remove as demais, e seu ganho $N$ desfaz o fator $1/N$:'},
{t:'eq', tex:'H(e^{j\\omega})=\\begin{cases}N,&|\\omega|<\\omega_c\\\\0,&\\omega_c<|\\omega|\\le\\pi\\end{cases},\\qquad\\omega_M<\\omega_c<\\omega_s-\\omega_M,\\qquad X_r(e^{j\\omega})=N\\cdot\\frac1N\\,X(e^{j\\omega})=X(e^{j\\omega}).'},
{t:'p', text:'Como toda resposta em frequência de tempo discreto, $H$ se repete a cada $2\\pi$. Sem aliasing, $\\omega_c=\\pi/N=\\omega_s/2$ sempre está no intervalo. Para a sequência de referência com $N=2$, o intervalo é $\\pi/4<\\omega_c<\\pi-\\pi/4=3\\pi/4$, então $\\omega_c=\\pi/2$ a recupera.'},

{t:'h3', text:'Dizimação'},
{t:'p', text:'Os zeros de $x_p[n]$ não carregam nada, então armazená-los desperdiça memória. A <b>dizimação</b> por $N$ mantém um valor a cada $N$ e fecha as lacunas:'},
{t:'eq', tex:'x_b[n]=x_p[nN]=x[nN].'},
{t:'p', text:'Por exemplo, $x[n]=n$ para $0\\le n\\le11$ e $N=4$ dão $x_b[2]=x[2\\cdot4]=x[8]=8$. Se $x[n]$ contém amostras de $x(t)$ tomadas a cada $T$, então $x_b[n]$ contém amostras tomadas a cada $NT$: a taxa de amostragem cai pelo fator $N$, e é por isso que a dizimação também se chama <b>redução da taxa de amostragem</b>. Seu espectro decorre da definição e de uma mudança de índice.'},
{t:'eq', tex:'\\begin{aligned}X_b(e^{j\\omega})&=\\sum_{k=-\\infty}^{\\infty}x_b[k]\\,e^{-j\\omega k}=\\sum_{k=-\\infty}^{\\infty}x_p[kN]\\,e^{-j(\\omega/N)kN}\\\\&=\\sum_{n=-\\infty}^{\\infty}x_p[n]\\,e^{-j(\\omega/N)n}=X_p\\bigl(e^{j\\omega/N}\\bigr).\\end{aligned}'},
{t:'p', text:'A primeira linha substitui $x_b[k]=x_p[kN]$ na definição e escreve $\\omega k=(\\omega/N)(kN)$. A segunda linha faz $n=kN$; os termos de $x_p[n]$ com $n$ que não é múltiplo de $N$ são zero, então acrescentá-los não muda nada, e a soma passa a ser sobre todo $n$.'},
{t:'eqbox', cap:'A dizimação expande o espectro',
 tex:['X_b(e^{j\\omega})=X_p\\bigl(e^{j\\omega/N}\\bigr)=\\frac{1}{N}\\sum_{k=0}^{N-1}X\\bigl(e^{j(\\omega-2\\pi k)/N}\\bigr)'],
 after:'O eixo de frequências de $X_p$ é expandido por $N$. Uma borda da banda $\\omega_M$ vai para $N\\omega_M$, e as cópias em $2\\pi k/N$ vão para $2\\pi k$, então o período continua $2\\pi$. Para a sequência de referência com $N=3$, a banda se alarga de $\\pi/4$ para $3\\pi/4$; com $N=2$, ela se alarga para $\\pi/2$.'},
{t:'figrow', n:2, items:[
 {svg:()=>{ const a=ax2({xr:[-4.6,4.6],yr:[-0.15,1.3],xlabel:'n',ylabel:'x_b[n]',yticksOverride:[0,0.5,1],xticksOverride:[-4,-2,0,2,4]});
   a.stem(D(n=>x6(3*n),-4,4),{color:C.out,r:4}); return a.svg(); },
  cap:'A sequência de referência dizimada por $N=3$: $x_b[n]=x[3n]$.', short:'A sequência dizimada, $N=3$.'},
 {svg:()=>{ const N=3, h=8/N;
   const a=ax2({xr:[-3.2*PI,3.2*PI],yr:[-0.3,4.4],xpi:PI,xlabel:'\\omega',ylabel:'X_b(e^{j\\omega})',yticksOverride:[0,8/3],ytickfmt:v=>v<1e-9?'0':'8/3'});
   a.curve(w=>tri6(w/N,0,W6,h),{color:C.out,n:2400});
   for(const m of [-1,1]) a.curve(w=>{ const u=w-2*PI*m; return Math.abs(u)<3*W6?h*(1-Math.abs(u)/(3*W6)):NaN; },{color:C.mid,n:2400});
   period(a,3.6); return a.svg(); },
  cap:'Seu espectro: o triângulo da sequência de referência expandido por 3, agora chegando a $3\\pi/4$, com suas cópias em todo múltiplo de $2\\pi$.', short:'O espectro da sequência dizimada, $N=3$.'}
]},

{t:'h3', text:'Filtre antes de dizimar'},
{t:'p', text:'A dizimação expande a borda da banda para $N\\omega_M$. Se $N\\omega_M>\\pi$, as cópias expandidas se sobrepõem, e isso é aliasing. Por isso, uma sequência passa por um filtro passa-baixas até $|\\omega|<\\pi/N$ antes de ser dizimada:'},
{t:'eq', tex:'x[n]\\to\\boxed{H_d(e^{j\\omega})}\\to\\boxed{\\downarrow N}\\to x_b[n],\\qquad H_d(e^{j\\omega})=\\begin{cases}1,&|\\omega|<\\pi/N\\\\0,&\\pi/N<|\\omega|\\le\\pi.\\end{cases}'},
{t:'p', text:'Depois do filtro, a borda da banda fica no máximo em $\\pi/N$, então a expansão por $N$ a mantém dentro de $|\\omega|\\le\\pi$. O filtro vem primeiro; depois do dizimador, nenhum filtro consegue separar um tom dobrado do conteúdo desejado.'},
{t:'ex', hd:'Exemplo 7.15 — dizimação de dois tons', rows:[
 ['Dados','Tons de 500 Hz e 3 kHz amostrados a 8 kHz: $x[n]=\\cos(\\pi n/8)+\\cos(3\\pi n/4)$.'],
 ['Pedido','O que a dizimação por $N=2$ dá com e sem o pré-filtro, e qual tom mantém sua altura quando $N=4$ sem filtro.'],
 ['Método','Leve cada tom para rad/amostra com $\\omega=2\\pi f/f_s$, multiplique por $N$ e traga o resultado para $-\\pi<\\omega\\le\\pi$ somando um múltiplo de $2\\pi$. Converta de volta para hertz na nova taxa $f_s/N$.'],
 ['Solução','Os tons ficam em $\\omega_1=2\\pi\\cdot500/8000=\\pi/8$ e $\\omega_2=2\\pi\\cdot3000/8000=3\\pi/4$. Com $N=2$ e sem filtro, eles vão para $2\\cdot\\pi/8=\\pi/4$ e $2\\cdot3\\pi/4=3\\pi/2$. O segundo está fora de $|\\omega|\\le\\pi$; subtraia $2\\pi$: $3\\pi/2-2\\pi=-\\pi/2$. Na nova taxa $8/2=4$ kHz, $\\pi/4$ é $\\frac{\\pi/4}{2\\pi}\\cdot4000=500$ Hz e $\\pm\\pi/2$ é $\\frac{\\pi/2}{2\\pi}\\cdot4000=1000$ Hz. Assim, o tom de 3 kHz é ouvido em 1 kHz. Com o pré-filtro, $|\\omega|<\\pi/2$ mantém $\\pi/8$ e remove $3\\pi/4>\\pi/2$, e só o tom de 500 Hz permanece. Com $N=4$ e sem filtro, a nova taxa é 2 kHz: $4\\cdot\\pi/8=\\pi/2<\\pi$, então 500 Hz mantém sua altura, enquanto $4\\cdot3\\pi/4=3\\pi$, que é $3\\pi-2\\pi=\\pi$, isto é, 1 kHz.'],
 ['Verificação','Em hertz, a regra de dobramento da Seção 7.4 na nova taxa dá as mesmas respostas: a 4 kHz, $|3-4|=1$ kHz; a 2 kHz, $|3-2|=1$ kHz, enquanto $500<1000$ Hz $=f_s/2$ fica onde está.']
]},

{t:'h3', text:'Interpolação'},
{t:'p', text:'A <b>interpolação</b> por $N$ aumenta a taxa. O Passo 1 insere $N-1$ zeros entre amostras vizinhas; com $N=4$, são três zeros em cada intervalo:'},
{t:'eq', tex:'x_{(N)}[n]=\\begin{cases}x_b[n/N],&n=0,\\pm N,\\pm2N,\\dots\\\\0,&\\text{caso contrário.}\\end{cases}'},
{t:'p', text:'Essa é a expansão no tempo do Capítulo 6. Só os termos $n=kN$ são não nulos, então sua transformada é'},
{t:'eq', tex:'X_{(N)}(e^{j\\omega})=\\sum_{n}x_{(N)}[n]\\,e^{-j\\omega n}=\\sum_{k}x_b[k]\\,e^{-j\\omega kN}=\\sum_{k}x_b[k]\\,e^{-j(N\\omega)k}=X_b\\bigl(e^{jN\\omega}\\bigr).'},
{t:'p', text:'O eixo é comprimido por $N$, então o espectro se repete a cada $2\\pi/N$. Um período de $2\\pi$ agora contém $N$ cópias: a desejada, em $\\omega=0$, e $N-1$ <b>imagens</b> centradas em $2\\pi k/N$, $k=1,\\dots,N-1$. O Passo 2 remove as imagens com um filtro passa-baixas:'},
{t:'eq', tex:'y[n]=\\bigl(x_{(N)}*h\\bigr)[n],\\qquad H(e^{j\\omega})=\\begin{cases}N,&|\\omega|<\\pi/N\\\\0,&\\pi/N<|\\omega|\\le\\pi.\\end{cases}'},
{t:'p', text:'O ganho $N$ mantém as amostras antigas em seus valores. A resposta ao impulso do filtro é'},
{t:'eq', tex:'\\begin{aligned}h[n]&=\\frac{1}{2\\pi}\\int_{-\\pi/N}^{\\pi/N}N\\,e^{j\\omega n}\\,\\d\\omega=\\frac{N}{2\\pi}\\left[\\frac{e^{j\\omega n}}{jn}\\right]_{-\\pi/N}^{\\pi/N}=\\frac{N}{2\\pi}\\cdot\\frac{2j\\sin(\\pi n/N)}{jn}\\\\&=\\frac{\\sin(\\pi n/N)}{\\pi n/N}=\\operatorname{sinc}\\Bigl(\\frac{\\pi n}{N}\\Bigr),\\qquad\\operatorname{sinc}(\\theta)=\\frac{\\sin\\theta}{\\theta},\\end{aligned}'},
{t:'p', text:'com $h[0]=\\frac{1}{2\\pi}\\cdot N\\cdot\\frac{2\\pi}{N}=1$ calculado diretamente pela integral. Nos outros múltiplos de $N$, $h[mN]=\\sin(\\pi m)/(\\pi m)=0$. Assim, em $n=kN$ só sobrevive o termo $i=k$ da convolução: $y[kN]=\\sum_ix_b[i]\\,h[(k-i)N]=x_b[k]$. As amostras mantidas não se movem; o filtro só preenche os zeros.'},
{t:'figrow', n:2, items:[
 {svg:()=>{ const a=ax2({xr:[-18.6,18.6],yr:[-0.15,1.3],xlabel:'n',ylabel:'x_{(3)}[n],\\;y[n]',yticksOverride:[0,0.5,1],xticksOverride:[-18,-12,-6,0,6,12,18]});
   a.stem(D(n=>(((n%3)+3)%3===0)?NaN:x6(n/3),-18,18).filter(p=>isFinite(p[1])),{color:C.out,r:3});
   a.stem(D(n=>x6(n),-6,6).map(([n,v])=>[3*n,v]),{color:C.mid,r:4.2});
   return a.svg(); },
  cap:'Interpolação por $N=3$ da sequência de referência: as amostras mantidas, em violeta, em $n=3k$, e os valores que o passa-baixas coloca nos zeros, em verde.', short:'Interpolação por $N=3$ no tempo.'},
 {svg:()=>{ const a=ax2({xr:[-3.2*PI,3.2*PI],yr:[-0.2,1.35],xpi:PI,xlabel:'\\omega',ylabel:'X_{(2)}(e^{j\\omega})',yticksOverride:[]});
   for(let m=-5;m<=5;m++) for(const sg of [1,-1]){ const p=(sg*PI/4+2*PI*m)/2; if(Math.abs(p)>3.2*PI) continue;
     a.impulse(p,0.9,{color:Math.abs(m)%2===1?C.err:C.in,label:false}); }
   for(let m=-1;m<=1;m++) a.rect(Math.max(-3.2*PI,2*PI*m-PI/2),0,Math.min(3.2*PI,2*PI*m+PI/2),1.1,{stroke:C.h,dash:'6 4',width:1.5});
   return a.svg(); },
  cap:'$x_b[n]=\\cos(\\pi n/4)$ com um zero inserido após cada amostra, $N=2$: as raias desejadas em $\\pm\\pi/8$, em ciano, e as imagens em $\\pm7\\pi/8$, em vermelho, em cada período. O passa-baixas, tracejado, mantém $|\\omega|<\\pi/2$.', short:'Imagens de um tom após a inserção de zeros.'}
]},
{t:'ex', hd:'Exemplo 7.16 — as imagens de um tom', rows:[
 ['Dados','Um tom de 500 Hz amostrado a 4 kHz, $x_b[n]=\\cos(\\pi n/4)$, interpolado por $N=2$ para 8 kHz.'],
 ['Pedido','Onde ficam as imagens, como elas soam sem o filtro e quantas cópias um período contém quando $N=4$.'],
 ['Método','Use $X_{(N)}(e^{j\\omega})=X_b(e^{jN\\omega})$: uma raia de $X_b$ em $\\omega_0+2\\pi m$ vai para $(\\omega_0+2\\pi m)/N$.'],
 ['Solução','$X_b$ tem raias em $\\pm\\pi/4+2\\pi m$. Com $N=2$, elas vão para $(\\pm\\pi/4+2\\pi m)/2=\\pm\\pi/8+\\pi m$. Para $m$ par, essas são $\\pm\\pi/8$ mais múltiplos de $2\\pi$, o tom desejado: a 8 kHz, $\\frac{\\pi/8}{2\\pi}\\cdot8000=500$ Hz. Para $m$ ímpar, elas são as imagens; em $-\\pi<\\omega\\le\\pi$, $m=1$ dá $-\\pi/8+\\pi=7\\pi/8$ e $m=-1$ dá $\\pi/8-\\pi=-7\\pi/8$. A 8 kHz, $\\frac{7\\pi/8}{2\\pi}\\cdot8000=3500$ Hz, então, sem o filtro, as imagens soam como um assobio de 3.5 kHz. O passa-baixas de ganho 2 e corte $\\pi/2$ as remove. Com $N=4$, o espectro se repete a cada $2\\pi/4$, então um período de $2\\pi$ contém a cópia desejada e 3 imagens: 4 cópias ao todo.'],
 ['Verificação','$7\\pi/8+\\pi/8=\\pi$: cada imagem é o espelho do tom em relação a $\\pi/2$, o novo $f_s/4$. Em hertz, $3500+500=4000$ Hz, a taxa de amostragem antiga, como para as cópias de um tom amostrado em $f_s\\pm f_0$.']
]},

{t:'h3', text:'Uma mudança de taxa por $L/M$'},
{t:'p', text:'Para mudar a taxa por um fator racional $L/M$, suba por $L$, filtre uma vez e desça por $M$:'},
{t:'eq', tex:'x[n]\\to\\boxed{\\uparrow L}\\to\\boxed{H,\\ \\text{ganho }L,\\ \\omega_c=\\min\\bigl(\\tfrac{\\pi}{L},\\tfrac{\\pi}{M}\\bigr)}\\to\\boxed{\\downarrow M}\\to y[m].'},
{t:'p', text:'Um só filtro faz os dois trabalhos. O interpolador precisa de um corte em $\\pi/L$ para remover as imagens de $\\uparrow L$, e o dizimador precisa de um corte em $\\pi/M$ para evitar o aliasing de $\\downarrow M$. Os dois operam na mesma taxa alta, então um passa-baixas com o menor dos dois cortes satisfaz as duas condições.'},
{t:'ex', hd:'Exemplo 7.17 — de 48 kHz para 44.1 kHz', rows:[
 ['Dados','Uma gravação a 48 kHz que deve ser convertida para 44.1 kHz.'],
 ['Pedido','$L$, $M$, a taxa em que o filtro opera e seu corte.'],
 ['Método','Escreva a razão entre as taxas na forma irredutível, com o máximo divisor comum obtido das fatorações em primos.'],
 ['Solução','$44100=2^{2}\\cdot3^{2}\\cdot5^{2}\\cdot7^{2}$ e $48000=2^{7}\\cdot3\\cdot5^{3}$. Os fatores comuns são $2^{2}\\cdot3\\cdot5^{2}=300$, então $$\\frac{44100}{48000}=\\frac{44100/300}{48000/300}=\\frac{147}{160}\\quad\\Longrightarrow\\quad L=147,\\ M=160.$$ O filtro opera a $48\\cdot147=7056$ kHz, com ganho $147$ e corte $\\min(\\pi/147,\\pi/160)=\\pi/160$.'],
 ['Verificação','$48\\cdot\\frac{147}{160}=\\frac{7056}{160}=44.1$ kHz. A conversão inversa, de 44.1 kHz para 48 kHz, aumenta a taxa por $48000/44100=160/147$: sobe por 160, desce por 147.']
]},
{t:'fig', svg:()=>{ const a=ax({xr:[-0.4,10.4],yr:[-1.3,1.55],xlabel:'t/T',ylabel:'x[n],\\;y[m]',yticksOverride:[-1,0,1],xticksOverride:[0,2,4,6,8,10]});
  a.curve(t=>Math.cos(PI*t/5),{color:C.in,width:1.2,dash:'5 5',n:800});
  for(let i=0;i<=30;i++){ if(i%3===0) continue; a.stem([[i/3,Math.cos(PI*i/15)]],{color:i%2===0?C.out:C.muted,r:3}); }
  for(let i=0;i<=30;i+=3) a.stem([[i/3,Math.cos(PI*i/15)]],{color:i%2===0?C.out:C.mid,r:4.2});
  return a.svg(); },
 cap:'Uma mudança de taxa por $L/M=3/2$ para $x[n]=\\cos(\\pi n/5)$, com o tempo em unidades do espaçamento antigo $T$. Em violeta, as amostras antigas. Subir por 3 e filtrar coloca valores entre elas; descer por 2 mantém uma a cada duas. A saída $y[m]$, em verde, tem 3 amostras a cada 2 unidades de tempo.', short:'Uma mudança de taxa por $L/M=3/2$.'},

/* ================================================================ 7.7 */
{t:'h2', num:'7.7', text:'Resumo'},
{t:'p', text:'As três tabelas reúnem os resultados do capítulo. As duas primeiras são em tempo contínuo, com $\\omega$ em rad/s; a terceira mistura os dois, com $\\Omega$ ou $\\omega$ em rad/amostra para sequências, como nas Seções 7.5 e 7.6.'},
{t:'table', cap:'Amostragem e o teorema da amostragem.', head:['Resultado','Enunciado'],
 rows:[
  ['Amostrador','$x_p(t)=x(t)\\sum_n\\delta(t-nT)=\\sum_nx(nT)\\,\\delta(t-nT)$'],
  ['Taxas','$\\omega_s=2\\pi/T$ em rad/s, $f_s=1/T$ em Hz, $\\omega_s=2\\pi f_s$'],
  ['Espectro amostrado','$X_p(j\\omega)=\\frac{1}{T}\\sum_kX\\bigl(j(\\omega-k\\omega_s)\\bigr)$, em qualquer taxa'],
  ['Banda de guarda','$\\omega_s-2\\omega_M$: positiva, nula na taxa de Nyquist, negativa quando as cópias se sobrepõem'],
  ['Teorema da amostragem','$X(j\\omega)=0$ para $|\\omega|>\\omega_M$ e $\\omega_s>2\\omega_M$: as amostras $x(nT)$ determinam $x(t)$'],
  ['Taxa de Nyquist','$2\\omega_M$ rad/s; a taxa deve ficar estritamente acima dela'],
  ['Amostragem passa-faixa','$2\\omega_H/n\\le\\omega_s\\le2\\omega_L/(n-1)$, $n\\le\\omega_H/B$']
 ]},
{t:'table', cap:'Reconstrução e aliasing.', head:['Resultado','Enunciado'],
 rows:[
  ['Filtro ideal','$H_r(j\\omega)=T$ para $|\\omega|<\\omega_c$, $0$ para $|\\omega|>\\omega_c$, com $\\omega_M<\\omega_c<\\omega_s-\\omega_M$'],
  ['Interpolação','$x_r(t)=\\sum_nx(nT)\\,\\frac{T\\sin(\\omega_c(t-nT))}{\\pi(t-nT)}$; com $\\omega_c=\\pi/T$, o núcleo é $\\operatorname{sinc}(\\pi t/T)$'],
  ['Retentor de ordem zero','$H_0(j\\omega)=e^{-j\\omega T/2}\\,\\frac{2\\sin(\\omega T/2)}{\\omega}$, com $H_0(j0)=T$'],
  ['Retentor de primeira ordem','$H_1(j\\omega)=\\frac{1}{T}\\bigl[\\frac{\\sin(\\omega T/2)}{\\omega/2}\\bigr]^{2}$, com $H_1(j0)=T$'],
  ['Alias de um cosseno','$\\frac{\\omega_s}{2}<\\omega_0<\\omega_s$, $\\omega_c=\\frac{\\omega_s}{2}$: $x_r(t)=\\cos\\bigl((\\omega_s-\\omega_0)t\\bigr)$; em geral, $f_a=|f_0-kf_s|\\le f_s/2$'],
  ['Anti-aliasing','Um passa-baixas com corte $\\omega_s/2$, colocado antes do amostrador; com uma banda de transição $\\Delta$, $f_s\\ge2(f_M+\\Delta)$']
 ]},
{t:'table', cap:'Processamento em tempo discreto e mudança de taxa.', head:['Resultado','Enunciado'],
 rows:[
  ['Mapeamento de frequências','$\\Omega=\\omega T$; $\\omega_s\\mapsto2\\pi$, $\\omega_s/2\\mapsto\\pi$'],
  ['Amostras','$X_d(e^{j\\Omega})=\\frac{1}{T}\\sum_kX_c\\bigl(j(\\Omega-2\\pi k)/T\\bigr)$'],
  ['Sistema equivalente','$H_{\\text{eff}}(j\\omega)=H_d(e^{j\\omega T})$ para $|\\omega|<\\omega_s/2$, $0$ além disso, para entradas de banda limitada'],
  ['Quantização','$\\Delta=2/2^{B}$, $|e|\\le\\Delta/2$, potência do ruído $\\Delta^{2}/12$, $\\text{SNR}\\approx6.02B+1.76$ dB'],
  ['Sequência amostrada','$X_p(e^{j\\omega})=\\frac{1}{N}\\sum_{k=0}^{N-1}X\\bigl(e^{j(\\omega-2\\pi k/N)}\\bigr)$; sem aliasing quando $\\omega_M<\\pi/N$'],
  ['Dizimação','$x_b[n]=x[nN]$, $X_b(e^{j\\omega})=X_p(e^{j\\omega/N})$; passa-baixas até $\\pi/N$ antes'],
  ['Interpolação','$x_{(N)}[n]\\leftrightarrow X_b(e^{jN\\omega})$; passa-baixas de ganho $N$, corte $\\pi/N$'],
  ['Mudança de taxa $L/M$','Subir por $L$, um passa-baixas de ganho $L$ e corte $\\min(\\pi/L,\\pi/M)$, descer por $M$']
 ]},
{t:'box', kind:'warn', hd:'Linhas com uma condição', html:'O teorema da amostragem exige um $x(t)$ de banda limitada, e um sinal de duração finita nunca o é. O sistema equivalente vale apenas para entradas de banda limitada. Toda sinc nestas tabelas é a não normalizada $\\operatorname{sinc}(\\theta)=\\sin\\theta/\\theta$.'},

{t:'h3', text:'O que levar adiante'},
{t:'ul', items:[
 'Um amostrador ideal produz $x_p(t)=\\sum_nx(nT)\\,\\delta(t-nT)$: um impulso em cada $nT$ cujo peso é a amostra $x(nT)$.',
 'Uma taxa tem dois números: $\\omega_s=2\\pi/T$ em rad/s e $f_s=1/T$ em Hz. Confira todo período com $\\omega_sT=2\\pi$.',
 'O espectro amostrado tem uma cópia em cada múltiplo de $\\omega_s$, multiplicada por $1/T$, em qualquer taxa.',
 'A banda de guarda $\\omega_s-2\\omega_M$ entre a banda base e a primeira cópia é positiva, nula na taxa de Nyquist ou negativa.',
 'Aliasing é a sobreposição de cópias vizinhas, que só acontece quando $\\omega_s<2\\omega_M$. Nenhum filtro depois do amostrador pode desfazê-lo; um passa-baixas antes dele o evita.',
 'O teorema da amostragem exige um limite de banda e $\\omega_s>2\\omega_M$, estritamente. Um sinal de duração finita nunca é de banda limitada.',
 'A reconstrução ideal é um passa-baixas de ganho $T$ com $\\omega_M<\\omega_c<\\omega_s-\\omega_M$; no tempo, ela soma um núcleo por amostra.',
 'O retentor de ordem zero vale $T$ em $\\omega=0$, cai dentro da banda e vaza fora dela. O retentor de primeira ordem decai como $1/\\omega^{2}$, e sua saída é atrasada de $T$.',
 'Um cosseno acima de $\\omega_s/2$ volta na frequência de aliasing. Uma roda num filme e listras numa grade de pixels seguem a mesma regra.',
 'Para entradas de banda limitada, amostrar, processar e reconstruir age como $H_{\\text{eff}}(j\\omega)=H_d(e^{j\\omega T})$ em $|\\omega|<\\omega_s/2$. A quantização acrescenta uma perda que só mais bits reduzem, cerca de 6 dB por bit.',
 'A dizimação expande o espectro por $N$ e exige um passa-baixas antes; a interpolação o comprime por $N$ e exige um passa-baixas depois.'
]},
{t:'box', kind:'err', hd:'As quatro armadilhas, num só lugar', html:'Dizer que as cópias desaparecem abaixo da taxa de Nyquist: elas nunca desaparecem, elas se sobrepõem. Tratar $\\omega_s=2\\omega_M$ como seguro: ali, o intervalo admissível para a frequência de corte é vazio. Ler $2\\pi/T$ em hertz: isso é rad/s, e o erro é um fator de $2\\pi$. Chamar a saída de um retentor de sinal reconstruído: um retentor é uma aproximação com um erro mensurável.'},
{t:'p', text:'Quando um sinal é de banda limitada e a taxa de amostragem satisfaz a condição estrita, suas amostras o determinam de forma única. Essa é a ponte entre o tempo contínuo e o tempo discreto: as operações de tempo contínuo dos capítulos anteriores podem ser realizadas sobre as amostras, e o resultado, convertido de volta.'},

{t:'h3', text:'Exercícios'},
{t:'q', n:'7.1', text:'Um sinal é amostrado em $\\omega_s=8000\\pi$ rad/s. Dê $T$ e $f_s$ e verifique o período com uma conferência de unidades.', ans:'$T=2\\pi/\\omega_s=1/4000$ s $=0.25$ ms e $f_s=1/T=4000$ Hz. Verificação: $\\omega_sT=8000\\pi\\times2.5\\times10^{-4}=2\\pi$. Um período de $0.25$ s falha na mesma verificação por um fator de 1000.'},
{t:'q', n:'7.2', text:'$X(j\\omega)$ tem pico 1 e $T=0.2$ s. Qual é a altura de cada cópia em $X_p(j\\omega)$, e onde fica centrada a cópia $k=2$ quando $T=0.125$ s?', ans:'Cada cópia é multiplicada por $1/T=1/0.2=5$. Com $T=0.125$ s, $\\omega_s=2\\pi/0.125=16\\pi$ rad/s, então a cópia $k=2$ fica centrada em $2\\omega_s=32\\pi$ rad/s.'},
{t:'q', n:'7.3', text:'Diga, numa frase para cada caso, o que a amostragem faz em qualquer taxa e o que acontece só abaixo da taxa de Nyquist.', ans:'Em qualquer taxa, a amostragem coloca uma cópia de $X(j\\omega)$ em cada múltiplo de $\\omega_s$, multiplicada por $1/T$. Abaixo da taxa de Nyquist, essas cópias se sobrepõem e se somam, e essa sobreposição é o aliasing.'},
{t:'q', n:'7.4', text:'Mostre que o teorema da amostragem não pode ser satisfeito em $\\omega_s=2\\omega_M$ e dê um sinal que o demonstre.', ans:'A condição de corte $\\omega_M<\\omega_c<\\omega_s-\\omega_M$ se torna $\\omega_M<\\omega_c<\\omega_M$, que é vazia. Para $x(t)=\\sin(\\omega_Mt)$ amostrado em $\\omega_s=2\\omega_M$, toda amostra é $\\sin(\\pi n)=0$. Para $\\sin(50\\pi t)$ a $100\\pi$ rad/s, por exemplo, toda amostra é 0.'},
{t:'q', n:'7.5', text:'Qual é a taxa de Nyquist de $\\cos(300\\pi t)+\\cos(700\\pi t)$, e qual é $\\omega_M$ para $x(t)=\\bigl(\\sin(50t)/(\\pi t)\\bigr)^{2}$?', ans:'A raia mais alta está em $700\\pi$ rad/s, então a taxa de Nyquist é $1400\\pi$ rad/s. Elevar ao quadrado convolui o retângulo em $|\\omega|\\le50$ consigo mesmo, então a banda dobra: $\\omega_M=100$ rad/s.'},
{t:'q', n:'7.6', text:'Um espectro triangular tem pico $X_{\\max}=4000$ e é amostrado em $\\omega_s=32000\\pi$ rad/s. Encontre a altura de uma cópia e diga por que a área $A=8000\\pi$ não é o número a usar.', ans:'$T=2\\pi/32000\\pi=1/16000$ s, então a altura da cópia é $X_{\\max}/T=4000\\times16000=6.4\\times10^{7}$. A área da convolução e o pico do espectro diferem por $2\\pi$, pois elevar ao quadrado no tempo convolui na frequência e divide por $2\\pi$; usar $A$ infla todas as alturas por esse fator.'},
{t:'q', n:'7.7', text:'$\\omega_M=3\\pi$ e $\\omega_s=10\\pi$ rad/s. Qual dentre $2\\pi$, $5\\pi$ e $8\\pi$ serve como frequência de corte $\\omega_c$?', ans:'O corte precisa satisfazer $3\\pi<\\omega_c<10\\pi-3\\pi=7\\pi$, então só $5\\pi$ serve.'},
{t:'q', n:'7.8', text:'Um retentor de ordem zero tem $T=1$ ms. Onde $|H_0(j\\omega)|$ chega a zero pela primeira vez, e quanto vale $|H_0|$, em relação a $T$, na borda da banda $\\omega_s/2$?', ans:'O primeiro zero está em $\\omega=\\omega_s=2\\pi/T=2000\\pi$ rad/s. Em $\\omega_s/2$, $|H_0|=2T/\\pi\\approx0.64\\,T$.'},
{t:'q', n:'7.9', text:'$\\cos(10\\pi t)$ é amostrado em $\\omega_s=16\\pi$ rad/s e reconstruído com $\\omega_c=8\\pi$. O que sai?', ans:'$10\\pi>8\\pi$, então a raia da banda base é removida. A raia da cópia, $16\\pi-10\\pi=6\\pi<8\\pi$, é mantida, então $x_r(t)=\\cos(6\\pi t)$.'},
{t:'q', n:'7.10', text:'$x(t)=\\cos(\\pi t)+\\cos(3\\pi t)$ é amostrado com $T=2/5$ s e reconstruído com $\\omega_c=\\omega_s/2$. Encontre $x_r(t)$ e identifique a componente que se deslocou.', ans:'$\\omega_s=5\\pi<6\\pi$, então ocorre aliasing. Raias que sobrevivem: $\\pi$, da banda base, e $5\\pi-3\\pi=2\\pi$, da cópia $k=1$, o que dá $x_r(t)=\\cos(\\pi t)+\\cos(2\\pi t)$. A componente em $3\\pi$ foi para $2\\pi$; a que está em $\\pi$ passou intacta.'},
{t:'q', n:'7.11', text:'O chirp $\\cos(2\\pi\\cdot1000\\,t^{2})$ é amostrado em $f_s=3$ kHz. Que altura se ouve em $t=2$ s?', ans:'Em $t=2$ s, o tom está em $2000\\times2=4000$ Hz, e $|4-3|=1$ kHz fica dentro de $0$ a $1.5$ kHz. A altura ouvida é 1 kHz.'},
{t:'q', n:'7.12', text:'Uma roda gira a 23 rot/s e é filmada a 24 quadros/s. Listras de período 1.0 mm ficam sobre listras de período 1.25 mm. O que o filme mostra, e qual é a distância entre as faixas escuras da sobreposição?', ans:'$23-24=-1$: a roda parece girar para trás a 1 rot/s. As frequências espaciais são $1$ e $1/1.25=0.8$ ciclo/mm, então $P=1/(1-0.8)=5$ mm.'},
{t:'q', n:'7.13', text:'Uma linha telefônica mantém a voz até 3.4 kHz e amostra a 8 kHz. Qual pode ser a largura da banda de transição do seu filtro anti-aliasing?', ans:'$\\Delta=f_s/2-3.4=4-3.4=0.6$ kHz.'},
{t:'q', n:'7.14', text:'O diferenciador digital opera com $T=0.25$ s. Quanto vale $|H_d(e^{j\\Omega})|$ em $\\Omega=\\pi/2$, e que pico a saída atinge para um tom de 700 Hz quando $f_s=1$ kHz?', ans:'$|\\Omega|/T=(\\pi/2)/0.25=2\\pi$. O tom de 700 Hz primeiro se dobra para $1000-700=300$ Hz, então a saída é a derivada do alias, com pico $2\\pi\\cdot300\\ \\text{s}^{-1}$.'},
{t:'q', n:'7.15', text:'Um conversor passa de 4 bits para 12 bits na faixa de $-1$ a $1$. Dê o maior erro de arredondamento antes da mudança e a variação da SNR.', ans:'Com 4 bits, $\\Delta=2/2^{4}=1/8$ e $|e|\\le1/16$. Oito bits a mais acrescentam cerca de $8\\times6.02\\approx48$ dB.'},
{t:'q', n:'7.16', text:'A sequência de referência da Seção 7.6, $\\omega_M=\\pi/4$, é dizimada por $N=2$. Onde fica a nova borda da banda, e há aliasing? Uma gravação de 44.1 kHz é convertida para 48 kHz: que razão $L/M$ ela usa?', ans:'A borda da banda vai para $N\\omega_M=\\pi/2<\\pi$, então não há aliasing. A taxa sobe por $48000/44100=160/147$: sobe por $L=160$, desce por $M=147$.'}
];
})();
