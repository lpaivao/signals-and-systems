/* Course notes — Chapter 6, the discrete-time Fourier transform */
(function(){
const P=PLOT, C=P.COL;
const PI=Math.PI;
const D=(f,a,b)=>{const o=[];for(let n=Math.ceil(a);n<=b;n++)o.push([n,f(n)]);return o;};

/* A frequency axis is read in multiples of pi. A tick number is part of the
   scale of the frame, so it stays plain; every axis name and annotation around
   it is typeset. */
const piTick=v=>{ const r=v/PI;
  if(Math.abs(r)<1e-9) return '0';
  for(const den of [1,2,3,4,6,8,12]){ const num=r*den;
    if(Math.abs(num-Math.round(num))<1e-7){
      const k=Math.round(num), sg=k<0?'-':'', m=Math.abs(k);
      const head = m===1?'π':m+'π';
      return den===1 ? sg+head : sg+head+'/'+den; } }
  return P.fmt(v,2); };
const wTicks=(lo,hi,step)=>{const o=[];
  for(let k=Math.ceil(lo/step-1e-9);k<=hi/step+1e-9;k++) o.push(k*step); return o;};

const ax=o=>P.Axes(Object.assign({w:700,h:200,pad:{l:56,r:24,t:28,b:36},xtarget:8,ytarget:3},o));
const wax=o=>P.Axes(Object.assign({w:700,h:210,pad:{l:62,r:26,t:30,b:38},yticksLeft:true,
  xr:[-3.2*PI,3.2*PI],xticksOverride:wTicks(-3*PI,3*PI,PI),xtickfmt:piTick,ytarget:3},o));

/* Every spectrum in this chapter is drawn over more than one period of 2*pi
   with one period marked, because the periodicity is the subject of the
   chapter. The bracket carries no label of its own: the name of the dependent
   variable is anchored on the zero line, so the words go to the left of the
   bracket instead. */
const mark=(a,v,lo,hi)=>{ lo=lo==null?-PI:lo; hi=hi==null?PI:hi;
  a.vline(lo,{color:C.coral,opacity:.5}); a.vline(hi,{color:C.coral,opacity:.5});
  a.span(lo,hi,v,'',{color:C.coral});
  a.note(lo,v,'\\text{um período},\\;2\\pi',{tex:true,color:C.coral,fs:12,anchor:'end',dx:-8,dy:-3});
  return a; };

const wrap=w=>w-2*PI*Math.round(w/(2*PI));
const dirich=(w,N1)=>{const s=Math.sin(w/2);
  return Math.abs(s)<1e-9 ? 2*N1+1 : Math.sin(w*(N1+0.5))/s;};
const geoMag=(w,a)=>1/Math.sqrt(1-2*a*Math.cos(w)+a*a);
const geoPh=(w,a)=>-Math.atan2(a*Math.sin(w),1-a*Math.cos(w));
const lpf=(w,W)=>Math.abs(wrap(w))<=W?1:0;
const lpfInv=(n,W)=>n===0?W/PI:Math.sin(W*n)/(PI*n);
const dtRect=(k,N,N1)=>{const r=k/N;
  if(Math.abs(r-Math.round(r))<1e-12) return (2*N1+1)/N;
  return Math.sin(2*PI*k*(N1+0.5)/N)/(N*Math.sin(PI*k/N));};
const rectConv=(w,W1,W2)=>{const lo=Math.max(w-W1,-W2), hi=Math.min(w+W1,W2);
  return hi>lo?(hi-lo)/(2*PI):0;};
const perConv=(w,W1,W2)=>{let s=0; for(let k=-3;k<=3;k++) s+=rectConv(w-2*PI*k,W1,W2); return s;};
/* |X(e^{jw})| of a finite record x[0..L-1] placed at n0, straight from the analysis sum */
const mag=(x,w,n0)=>{let re=0,im=0; n0=n0||0;
  for(let i=0;i<x.length;i++){const p=w*(n0+i); re+=x[i]*Math.cos(p); im-=x[i]*Math.sin(p);}
  return Math.hypot(re,im);};
const hann=(n,L)=>(n<0||n>L-1)?0:Math.pow(Math.sin(PI*n/L),2);
/* stems of a DFT at w_k = 2 pi k / N across the drawn range: k = 0..N-1 strong, repeats faint */
const dftStems=(a,N,f,lo,hi)=>{const s=[],t=[];
  for(let k=Math.ceil(lo*N/(2*PI)-1e-9);k<=Math.floor(hi*N/(2*PI)+1e-9);k++){
    const wk=2*PI*k/N, m=f(wk), p=[wk,m<1e-9?0:m]; (k>=0&&k<N?s:t).push(p);}
  a.stem(t,{color:C.muted}); a.stem(s,{color:C.in}); };
/* the sequence of the spectrogram: four notes of 48 samples, each a pair of tones */
const NOTES=[[0.15,0.55],[0.35,0.80],[0.15,0.80],[0.35,0.55]], SEG=48, NS=192, HOP=8, LS=32;
const tones=n=>{ if(n<0||n>=NS) return 0; const [p,q]=NOTES[Math.floor(n/SEG)];
  return Math.cos(p*PI*n)+Math.cos(q*PI*n); };

window.C6 = [
{t:'page'},

{t:'h1', num:'CAPÍTULO 6', text:'A transformada de Fourier de tempo discreto'},
{t:'p', lead:true, text:'A transformada de Fourier de tempo discreto descreve o conteúdo de frequência de uma sequência que não é periódica. Nós a deduzimos em três passos: replicamos uma sequência finita para torná-la periódica, aplicamos a série do Capítulo 4 e deixamos o período crescer sem limite. O resultado é uma função contínua da frequência que se repete a cada $2\\pi$. Toda figura mostra mais de um período para que essa propriedade fique visível. O capítulo então desenvolve os pares básicos, as transformadas de sequências periódicas e cada propriedade com sua demonstração. Ele termina com filtros, janelas e equações de diferenças, e com a transformada discreta de Fourier que um computador calcula.'},

/* ================================================================ 6.1 */
{t:'h2', num:'6.1', text:'Construção da transformada'},
{t:'p', text:'Seja $x[n]$ de suporte finito: $x[n]=0$ para $|n|>N_1$. A série de Fourier de tempo discreto se aplica somente a sequências periódicas. Então construa uma sequência periódica a partir de $x$, repetindo a mesma sequência finita a cada $N$ amostras.'},
{t:'eqbox', cap:'Replicação periódica',
 tex:['\\tilde{x}[n]=\\sum_{r=-\\infty}^{\\infty}x[n-rN],\\qquad \\tilde{x}[n+N]=\\tilde{x}[n]'],
 after:'A replicação periódica coloca uma cópia da sequência completa a cada $N$ amostras. Ela não insere amostras dentro de uma cópia.'},
{t:'box', kind:'warn', hd:'A condição de que a construção precisa',
 html:'As cópias não podem se sobrepor, então o período deve ser maior que o suporte: $N>2N_1$. Só então $\\tilde{x}[n]=x[n]$ para $-N_1\\le n\\le N_1$, uma faixa de $2N_1+1$ amostras centrada na origem. Com $N\\le 2N_1$, as caudas das cópias vizinhas se somam e nenhum período de $\\tilde{x}$ é mais igual a $x$. Para uma sequência nula fora de $|n|\\le3$, as cópias só ficam separadas para $N>6$: $N=9$ funciona, enquanto $N=4$ e $N=6$ não.'},
{t:'figrow', n:3, items:[
 {svg:()=>{const a=ax({w:440,h:180,xr:[-16,16],yr:[-0.25,1.45],xlabel:'n',ylabel:'x[n]',ytarget:2});
   a.stem(D(n=>Math.abs(n)<=2?1:0,-16,16),{color:C.in,showZero:true}); return a.svg();},
  cap:'A sequência de suporte finito, $N_1=2$.'},
 {svg:()=>{const a=ax({w:440,h:180,xr:[-16,16],yr:[-0.25,1.45],xlabel:'n',ylabel:'\\tilde{x}[n]',ytarget:2});
   a.stem(D(n=>{const m=n-9*Math.round(n/9);return Math.abs(m)<=2?1:0;},-16,16),{color:C.mid,showZero:true});
   return a.svg();},
  cap:'Replicação com $N=9>2N_1$: as cópias ficam separadas.'},
 {svg:()=>{const a=ax({w:440,h:180,xr:[-16,16],yr:[-0.35,2.6],xlabel:'n',ylabel:'\\tilde{x}[n]',ytarget:3});
   a.stem(D(n=>{let s=0;for(let r=-6;r<=6;r++){const m=n-4*r;if(Math.abs(m)<=2)s+=1;}return s;},-16,16),
     {color:C.err,showZero:true}); return a.svg();},
  cap:'Replicação com $N=4\\le 2N_1$: as cópias se somam.'}
]},
{t:'p', text:'Deixe $N$ crescer com $x$ fixo. As cópias se afastam, e em cada $n$ fixo o valor $\\tilde{x}[n]$ passa a ser $x[n]$ quando $N$ é grande o bastante. Assim, $\\tilde{x}[n]\\to x[n]$ em todo $n$ quando $N\\to\\infty$.'},

{t:'h3', text:'Os coeficientes são amostras de uma única função'},
{t:'eqbox', cap:'Série de Fourier de tempo discreto',
 tex:['\\tilde{x}[n]=\\sum_{k=\\langle N\\rangle}a_k e^{jk\\omega_0 n},\\qquad \\omega_0=\\frac{2\\pi}{N}',
      'a_k=\\frac{1}{N}\\sum_{n=\\langle N\\rangle}\\tilde{x}[n]\\,e^{-jk\\omega_0 n}'],
 after:'O expoente da análise é negativo. A síntese constrói a sequência a partir de exponenciais e leva $e^{+jk\\omega_0n}$; a análise a decompõe e leva o conjugado. Um sinal de mais nos dois lugares quebra a identidade deduzida abaixo.'},
{t:'p', text:'Tome a soma de análise sobre o período que contém $-N_1\\le n\\le N_1$. Nesse período, $\\tilde{x}[n]=x[n]$. Como $x$ é nulo fora de $-N_1\\le n\\le N_1$, estender a soma a todo $n$ acrescenta apenas termos nulos:'},
{t:'eq', tex:'a_k=\\frac{1}{N}\\sum_{n=-N_1}^{N_1}x[n]e^{-jk\\omega_0 n}=\\frac{1}{N}\\sum_{n=-\\infty}^{\\infty}x[n]e^{-jk\\omega_0 n}.'},
{t:'p', text:'A última soma tem a mesma forma para todo $k$. Defina-a como uma função da variável contínua $\\omega$ e, então, calcule-a em $\\omega=k\\omega_0$.'},
{t:'eqbox', cap:'A envoltória',
 tex:['X(e^{j\\omega})=\\sum_{n=-\\infty}^{\\infty}x[n]e^{-j\\omega n}\\qquad\\Longrightarrow\\qquad N\\,a_k=X(e^{jk\\omega_0})'],
 after:'$X(e^{j\\omega})$ é definida para todo $\\omega$ real e não depende de $N$. Os coeficientes escalonados $Na_k$ são suas amostras, espaçadas de $\\omega_0=2\\pi/N$; um $N$ maior só diminui o espaçamento. A identidade só vale porque os dois expoentes coincidem, e isso é a verificação do sinal algébrico. Para o pulso com $N_1=2$ e $N=10$, $10\\,a_0=X(e^{j0})=\\sum_n x[n]=2N_1+1=5$, e o mesmo $5$ aparece para todo período $N$.'},
{t:'figrow', n:2, items:[
 {svg:()=>{const a=P.Axes({w:640,h:210,xr:[-2.2*PI,2.2*PI],yr:[-1.6,6.1],yticksLeft:true,xlabel:'\\omega',ylabel:'X(e^{j\\omega})',
    pad:{l:56,r:26,t:30,b:38},xticksOverride:wTicks(-2*PI,2*PI,PI),xtickfmt:piTick,ytarget:3});
   a.curve(w=>dirich(w,2),{color:C.in,n:2400}); mark(a,5.2); return a.svg();},
  cap:'A envoltória do pulso com $N_1=2$, ao longo de dois períodos. Seu valor em $\\omega=0$ é $2N_1+1=5$.'},
 {svg:()=>{const a=P.Axes({w:640,h:210,xr:[-2.2*PI,2.2*PI],yr:[-1.6,6.1],yticksLeft:true,xlabel:'\\omega',ylabel:'Na_k',
    pad:{l:58,r:26,t:30,b:38},xticksOverride:wTicks(-2*PI,2*PI,PI),xtickfmt:piTick,ytarget:3});
   a.curve(w=>dirich(w,2),{color:C.muted,n:2400,width:1.3,dash:'4 5'});
   const pts=[]; for(let k=-9;k<=9;k++) pts.push([k*2*PI/9,9*dtRect(k,9,2)]);
   a.stem(pts,{color:C.mid,showZero:true}); mark(a,5.2); return a.svg();},
  cap:'Os coeficientes escalonados $Na_k$ para $N=9$: amostras da envoltória tracejada em $\\omega=k\\omega_0$.'}
]},

{t:'h3', text:'O período cresce sem limite'},
{t:'p', text:'Substitua $a_k=\\frac{1}{N}X(e^{jk\\omega_0})$ de volta na equação de síntese e escreva $\\frac1N$ como $\\frac{\\omega_0}{2\\pi}$, o que vale porque $\\omega_0=2\\pi/N$:'},
{t:'eq', tex:'\\begin{aligned}\\tilde{x}[n]&=\\sum_{k=\\langle N\\rangle}\\frac{1}{N}X(e^{jk\\omega_0})e^{jk\\omega_0 n}\\\\&=\\frac{1}{2\\pi}\\sum_{k=\\langle N\\rangle}X(e^{jk\\omega_0})e^{jk\\omega_0 n}\\,\\omega_0.\\end{aligned}'},
{t:'p', text:'Isso é exato para todo $N$. Leia o lado direito como uma soma de retângulos. Cada retângulo tem altura $X(e^{jk\\omega_0})e^{jk\\omega_0 n}$ e largura $\\omega_0$. Os $N$ retângulos cobrem um intervalo de comprimento $N\\omega_0=2\\pi$. Quando $N$ cresce sem limite, $\\tilde{x}[n]$ tende a $x[n]$. Ao mesmo tempo, a largura $\\omega_0=2\\pi/N$ tende a zero e passa a ser $\\d\\omega$, então a soma de retângulos tende a uma integral sobre um intervalo de comprimento $2\\pi$.'},
{t:'eqbox', cap:'O par da transformada de Fourier de tempo discreto',
 tex:['X(e^{j\\omega})=\\sum_{n=-\\infty}^{\\infty}x[n]\\,e^{-j\\omega n}\\qquad\\text{(análise)}',
      'x[n]=\\frac{1}{2\\pi}\\int_{2\\pi}X(e^{j\\omega})\\,e^{j\\omega n}\\,\\d\\omega\\qquad\\text{(síntese)}'],
 after:'Escrevemos o par $x[n]\\leftrightarrow X(e^{j\\omega})$. A análise leva uma sequência ao seu espectro: a soma sobre todo $n$ deixa uma função de $\\omega$. A síntese reconstrói a sequência: a integral sobre um período deixa uma sequência em $n$. Os nomes vêm do que cada equação faz, nunca de qual é escrita primeiro. Três detalhes separam este par do par de tempo contínuo: o fator $\\frac{1}{2\\pi}$ fica no lado da síntese, a integral percorre um período e não a reta inteira, e o lado esquerdo é escrito $X(e^{j\\omega})$ para registrar que é uma função de $e^{j\\omega}$ e, portanto, se repete.'},
{t:'box', kind:'err', hd:'Duas maneiras de escrever errado a equação de síntese',
 html:'A linha $x[n]=\\int_{-\\infty}^{\\infty}X(e^{j\\omega})e^{j\\omega n}\\,\\d\\omega$ tem dois erros: falta o fator $\\frac{1}{2\\pi}$, e o intervalo deve ser um período de comprimento $2\\pi$. Uma integral de $-2\\pi$ a $2\\pi$ cobre dois períodos e devolve $2x[n]$, porque cada período é contado uma vez.'},

{t:'h3', text:'Quando a transformada existe'},
{t:'p', text:'Uma condição suficiente é que $x$ seja absolutamente somável:'},
{t:'eq', tex:'\\sum_{n=-\\infty}^{\\infty}|x[n]|<\\infty.'},
{t:'p', text:'Então todo termo da soma de análise tem módulo $|x[n]e^{-j\\omega n}|=|x[n]|$, logo a soma converge em todo $\\omega$ e $X(e^{j\\omega})$ é contínua. Para $x[n]=(0.8)^{n}u[n]$, os módulos formam uma série geométrica de razão $0.8$: $\\sum_{n\\ge0}(0.8)^{n}=1/(1-0.8)=5$. Para $(0.5)^{n}u[n]$, a mesma fórmula dá $1/(1-0.5)=2$. As duas transformadas existem.'},
{t:'p', text:'Uma condição mais fraca é a energia finita, $\\sum_n|x[n]|^{2}<\\infty$. Então a soma converge em média quadrática: a energia do erro entre $X$ e uma soma parcial tende a zero, e a transformada pode ter saltos. A sequência $x[n]=\\sin(\\pi n/2)/(\\pi n)$, com $x[0]=\\tfrac12$, é o exemplo. Para $n$ ímpar, $|\\sin(\\pi n/2)|=1$, logo $|x[n]|=1/(\\pi|n|)$. Os módulos nos $n$ ímpares se somam, portanto, como $\\tfrac{2}{\\pi}\\bigl(1+\\tfrac13+\\tfrac15+\\cdots\\bigr)$. Como $\\tfrac{1}{2m+1}\\ge\\tfrac12\\cdot\\tfrac{1}{m+1}$, isso é pelo menos metade de uma série harmônica e não tem soma finita. Os quadrados têm soma finita: o Exemplo 6.6 mostra que $x$ é a transformada inversa de uma faixa de altura 1 em $|\\omega|\\le\\pi/2$, e a relação de Parseval (Seção 6.4) dá a energia $\\frac{1}{2\\pi}\\int_{-\\pi/2}^{\\pi/2}1\\,\\d\\omega=\\tfrac12$. Essa transformada salta em $\\omega=\\pm\\pi/2$.'},
{t:'p', text:'O suporte finito também não é necessário. Ele só mantinha as cópias separadas na construção. O par vale sempre que a soma de análise converge.'},

{t:'h3', text:'Por que o espectro se repete'},
{t:'eqbox', cap:'Periodicidade na variável de frequência',
 tex:['\\begin{aligned}X(e^{j(\\omega+2\\pi)})&=\\sum_{n=-\\infty}^{\\infty}x[n]e^{-j(\\omega+2\\pi)n}\\\\&=\\sum_{n=-\\infty}^{\\infty}x[n]e^{-j\\omega n}e^{-j2\\pi n}\\\\&=\\sum_{n=-\\infty}^{\\infty}x[n]e^{-j\\omega n}=X(e^{j\\omega})\\end{aligned}'],
 after:'Todo o argumento é que $n$ é inteiro, logo $e^{-j2\\pi n}=1$ em cada termo da soma e o fator extra desaparece termo a termo. Qualquer intervalo de comprimento $2\\pi$ contém, portanto, toda a $X$. Se $X(e^{j\\pi/4})=3$, então $X(e^{-j7\\pi/4})=3$ também, porque $-7\\pi/4=\\pi/4-2\\pi$.'},
{t:'p', text:'O mesmo passo em tempo contínuo dá $\\int x(t)e^{-j\\omega t}e^{-j2\\pi t}\\d t$, em que $t$ percorre os reais. Ali, $e^{-j2\\pi t}$ vale 1 somente em $t$ inteiro, então não pode sair da integral, e nada obriga $X(j\\omega)$ a se repetir.'},
{t:'box', kind:'err', hd:'O hábito que este capítulo foi feito para evitar',
 html:'Um espectro desenhado somente em $-\\pi\\le\\omega\\le\\pi$ traz a mesma informação que três períodos dele. É também a figura que o leitor mais tarde confunde com um espectro que termina em $\\pm\\pi$. Todo espectro aqui é desenhado ao longo de mais de um período, com o período marcado.'},

{t:'h3', text:'Frequência em tempo discreto'},
{t:'p', text:'A frequência $\\omega$ de uma sequência é medida em radianos por amostra. Uma sequência $e^{j\\omega n}$ só é vista em $n$ inteiro, e deslocar a frequência de $2\\pi$ não muda nada ali:'},
{t:'eq', tex:'e^{j(\\omega+2\\pi)n}=e^{j\\omega n}\\,e^{j2\\pi n}=e^{j\\omega n}.'},
{t:'p', text:'Logo $\\omega$ e $\\omega+2\\pi$ dão a mesma sequência. As frequências baixas ficam perto de $\\omega=0$ e de suas cópias nos múltiplos de $2\\pi$. As frequências altas ficam perto de $\\omega=\\pm\\pi$, não em $\\omega$ grande. A sequência mais rápida é $e^{j\\pi n}=(-1)^{n}$. Entre $\\cos(0.2\\pi n)$, $\\cos(1.9\\pi n)$ e $\\cos(0.9\\pi n)$, a última é a que muda mais rápido de amostra para amostra: $1.9\\pi$ é $-0.1\\pi$ após um deslocamento de $2\\pi$, então é uma sequência lenta, e só $0.9\\pi$ fica perto de $\\pm\\pi$.'},
{t:'fig', svg:()=>{const a=ax({w:700,h:230,xr:[-8.6,8.6],yr:[-0.3,3.3],xlabel:'n',ylabel:'x[n]',yticksOverride:[0,1,2],yticksLeft:true,xticksOverride:[-8,-6,-4,-2,2,4,6,8],pad:{l:56,r:26,t:30,b:36}});
  a.curve(t=>1+Math.cos(0.4*t),{color:C.in,width:1.3,dash:'7 5',n:1200});
  a.curve(t=>1+Math.cos((0.4+2*PI)*t),{color:C.err,width:1.1,dash:'4 4',n:3000,opacity:.7});
  a.stem(D(n=>1+Math.cos(0.4*n),-8,8),{color:C.in,showZero:true});
  return a.svg();},
 cap:'As hastes são $x[n]=1+\\cos(0.4n)$. As curvas $1+\\cos(0.4t)$ e $1+\\cos((0.4+2\\pi)t)$ passam ambas por todas as hastes, então a sequência não distingue as duas frequências.'},

{t:'h3', text:'Frequência no círculo unitário'},
{t:'p', text:'O valor $e^{j\\omega n}$ é um ponto do círculo unitário no ângulo $\\omega n$. Um passo em $n$ o multiplica por $e^{j\\omega}$:'},
{t:'eq', tex:'e^{j\\omega(n+1)}=e^{j\\omega n}\\,e^{j\\omega}.'},
{t:'p', text:'Multiplicar por $e^{j\\omega}$ gira um ponto pelo ângulo $\\omega$. Assim, a frequência é o giro por amostra, e a parte real do ponto, projetada no eixo real, é a amostra $\\cos(\\omega n)$. Três fatos podem ser lidos no círculo.'},
{t:'ul', items:[
 'Um giro de $\\omega+2\\pi$ é uma volta completa a mais que $\\omega$ e cai no mesmo ponto, logo dá as mesmas amostras.',
 'Em $\\omega=\\pi$ o ponto salta entre $1$ e $-1$, logo as amostras são $(-1)^{n}$. Nenhuma sequência muda mais rápido.',
 'Um giro de $2\\pi-\\omega$ é um giro de $-\\omega$ mais uma volta completa. O ponto gira no outro sentido, $e^{j(2\\pi-\\omega)n}=e^{-j\\omega n}$, que é o complexo conjugado de $e^{j\\omega n}$. Sua parte real é a mesma: $\\cos((2\\pi-\\omega)n)=\\cos(2\\pi n-\\omega n)=\\cos(-\\omega n)=\\cos(\\omega n)$, porque $2\\pi n$ é um número inteiro de voltas e o cosseno é par. Por exemplo, um giro de $3\\pi/2$ por passo dá as mesmas amostras $\\cos(\\omega n)$ que um giro de $2\\pi-3\\pi/2=\\pi/2$.'
]},
{t:'figrow', n:2, items:[
 {svg:()=>{const base={w:420,h:330,pad:{l:44,r:26,t:30,b:40},xlabel:'\\operatorname{Re}',ylabel:'\\operatorname{Im}',
     xticksOverride:[-1,1],yticksOverride:[-1,1],grid:false};
   const a0=P.Axes(Object.assign({xr:[-1.4,1.4],yr:[-1.4,1.4]},base));
   const dw=a0.x1-a0.x0, dh=a0.y0-a0.y1, s=Math.min(dw,dh)/2.9;
   const a=P.Axes(Object.assign({xr:[-dw/2/s,dw/2/s],yr:[-dh/2/s,dh/2/s]},base));
   const c=[]; for(let i=0;i<=240;i++){const t=2*PI*i/240; c.push([Math.cos(t),Math.sin(t)]);}
   a.poly(c,{color:C.muted,width:1.3});
   const w=PI/4, arc=[]; for(let i=0;i<=40;i++){const q=w*i/40; arc.push([0.32*Math.cos(q),0.32*Math.sin(q)]);}
   a.poly(arc,{color:C.coral,width:1.5});
   a.note(0.5*Math.cos(w/2),0.5*Math.sin(w/2),'\\omega',{tex:true,color:C.coral,fs:15,anchor:'middle',dy:5});
   a.poly([[0,0],[Math.cos(w),Math.sin(w)]],{color:C.in,width:1.8});
   a.poly([[Math.cos(w),Math.sin(w)],[Math.cos(w),0]],{color:C.coral,width:1.2,dash:'4 4'});
   for(let k=0;k<8;k++) a.point(Math.cos(w*k),Math.sin(w*k),{color:C.in,r:4.2});
   a.note(Math.cos(0)+0.08,0.1,'n=0',{tex:true,color:C.in,fs:13});
   a.note(Math.cos(w)+0.07,Math.sin(w)+0.08,'n=1',{tex:true,color:C.in,fs:13});
   a.note(0.08,1.12,'n=2',{tex:true,color:C.in,fs:13});
   return a.svg();},
  cap:'Os pontos $e^{j\\omega n}$ para $\\omega=\\pi/4$: cada passo gira de $\\omega$, e após oito passos o ponto volta a $1$. A projeção tracejada dá a parte real em $n=1$.'},
 {svg:()=>{const a=ax({w:420,h:330,xr:[-0.6,8.6],yr:[-1.3,1.4],xlabel:'n',ylabel:'\\cos(\\omega n)',
     xticksOverride:[0,2,4,6,8],yticksOverride:[-1,1],pad:{l:48,r:22,t:30,b:40}});
   a.stem(D(n=>Math.cos(PI*n/4),0,8),{color:C.in,showZero:true}); return a.svg();},
  cap:'As partes reais, $\\cos(\\pi n/4)$ para $n=0,\\dots,8$. Um giro de $7\\pi/4$ por passo daria as mesmas hastes.'}
]},

{t:'h3', text:'A transformada discreta de Fourier'},
{t:'p', text:'Um computador não pode armazenar uma função de $\\omega$ contínuo. Ele armazena uma lista de números. A transformada discreta de Fourier, ou DFT, é a lista de $N$ amostras igualmente espaçadas de $X(e^{j\\omega})$ para uma sequência nula fora de $0\\le n\\le N-1$. O primeiro exemplo é a janela retangular de $L$ uns, $w[n]=1$ para $0\\le n\\le L-1$ e $0$ nos demais pontos. Sua transformada é uma soma geométrica finita de razão $r=e^{-j\\omega}$, primeiro índice $p=0$ e último índice $q=L-1$. A fórmula $\\sum_{n=p}^{q}r^{n}=(r^{p}-r^{q+1})/(1-r)$ só exige $r\\neq1$, isto é, $\\omega$ não múltiplo de $2\\pi$. Depois, equilibre cada diferença em torno de seu expoente médio:'},
{t:'eq', tex:'\\begin{aligned}W(e^{j\\omega})&=\\sum_{n=0}^{L-1}e^{-j\\omega n}=\\frac{1-e^{-j\\omega L}}{1-e^{-j\\omega}}\\\\&=\\frac{e^{-j\\omega L/2}\\bigl(e^{j\\omega L/2}-e^{-j\\omega L/2}\\bigr)}{e^{-j\\omega/2}\\bigl(e^{j\\omega/2}-e^{-j\\omega/2}\\bigr)}\\\\&=\\frac{e^{-j\\omega L/2}\\cdot2j\\sin(\\omega L/2)}{e^{-j\\omega/2}\\cdot2j\\sin(\\omega/2)}\\\\&=e^{-j\\omega(L-1)/2}\\,\\frac{\\sin(\\omega L/2)}{\\sin(\\omega/2)}.\\end{aligned}'},
{t:'p', text:'A terceira linha usa $e^{j\\theta}-e^{-j\\theta}=2j\\sin\\theta$ duas vezes. Em $\\omega=0$, todo termo da soma é 1, logo $W(e^{j0})=L$. A magnitude $|\\sin(\\omega L/2)/\\sin(\\omega/2)|$ chega a zero pela primeira vez onde $\\omega L/2=\\pm\\pi$, em $\\omega=\\pm2\\pi/L$. O lóbulo principal entre esses dois zeros tem largura $4\\pi/L$.'},
{t:'eqbox', cap:'A DFT: $N$ amostras da TFTD',
 tex:['X[k]=X(e^{j2\\pi k/N})=\\sum_{n=0}^{N-1}x[n]\\,e^{-j2\\pi kn/N},\\qquad k=0,1,\\dots,N-1'],
 after:'A segunda igualdade substitui $\\omega=\\omega_k=2\\pi k/N$ na soma de análise e descarta os termos fora de $0\\le n\\le N-1$, onde $x[n]=0$. Só $N$ valores são distintos: $\\omega_{k+N}=\\omega_k+2\\pi$, logo $X[k+N]=X[k]$ pela periodicidade. A transformada rápida de Fourier, a função fft do MATLAB e do NumPy, calcula esses $N$ números.'},
{t:'p', text:'Os mesmos números são os coeficientes da série da extensão periódica. Repita $x[n]$ a cada $N$ amostras para obter $\\tilde{x}$. Em $0\\le n\\le N-1$ há uma só cópia, logo $\\tilde{x}[n]=x[n]$ ali, e a soma de análise da série sobre esse período dá'},
{t:'eq', tex:'a_k=\\frac{1}{N}\\sum_{n=0}^{N-1}\\tilde{x}[n]\\,e^{-jk(2\\pi/N)n}=\\frac{1}{N}\\sum_{n=0}^{N-1}x[n]\\,e^{-j2\\pi kn/N}=\\frac{X[k]}{N}.'},
{t:'ex', hd:'Exemplo 6.1 — a DFT de quatro uns', rows:[
 ['Dados','$x[n]=1$ para $0\\le n\\le3$ e $0$ nos demais pontos.'],
 ['Pedido','$X(e^{j\\omega})$ e os valores da DFT $X[k]$ para $N=8$ e para $N=4$.'],
 ['Método','A sequência é a janela retangular com $L=4$, então sua transformada é a fórmula acima. A DFT é essa transformada amostrada em $\\omega_k=2\\pi k/N$.'],
 ['Solução','Com $L=4$: $$X(e^{j\\omega})=e^{-j3\\omega/2}\\,\\frac{\\sin(2\\omega)}{\\sin(\\omega/2)},\\qquad X(e^{j0})=4.$$ O fator $e^{-j3\\omega/2}$ tem módulo 1, logo $|X(e^{j\\omega})|=|\\sin(2\\omega)/\\sin(\\omega/2)|$. Para $N=8$, as amostras estão em $\\omega_k=\\pi k/4$, onde $2\\omega_k=\\pi k/2$ e $\\omega_k/2=\\pi k/8$: $$|X[k]|=\\left|\\frac{\\sin(\\pi k/2)}{\\sin(\\pi k/8)}\\right|,\\qquad k=1,\\dots,7.$$ Isso dá $|X[1]|=1/\\sin(\\pi/8)=1/0.38268=2.6131$, $X[2]=0$ porque $\\sin\\pi=0$, $|X[3]|=1/\\sin(3\\pi/8)=1/0.92388=1.0824$ e $X[4]=0$; os valores para $k=5,6,7$ repetem esses em ordem inversa, já que $|\\sin(\\pi(8-k)/2)|=|\\sin(\\pi k/2)|$ e $\\sin(\\pi(8-k)/8)=\\sin(\\pi k/8)$. Com $X[0]=4$, a lista é $4,\\ 2.6131,\\ 0,\\ 1.0824,\\ 0,\\ 1.0824,\\ 0,\\ 2.6131$. Para $N=4$, as amostras estão em $\\omega_k=\\pi k/2$, onde $\\sin(2\\omega_k)=\\sin(\\pi k)=0$ para $k=1,2,3$. Logo $X[k]=4,\\,0,\\,0,\\,0$.'],
 ['Verificação','Com $N=4$, a extensão periódica de quatro uns é a constante 1. Seu único coeficiente da série não nulo é $a_0=1$, e de fato $a_k=X[k]/4=1,0,0,0$.'],
 ['Leitura','Com $N=4$, toda amostra exceto a primeira cai num zero da curva. Os quatro números estão corretos, mas escondem a forma de $X(e^{j\\omega})$. Do mesmo modo, cinco uns com $N=5$ dão $X[0]=5$ e $X[1]=\\dots=X[4]=0$.']
]},
{t:'figrow', n:2, items:[
 {svg:()=>{const a=P.Axes({w:640,h:210,xr:[-1.25*PI,2.25*PI],yticksLeft:true,yr:[-0.5,6.2],xlabel:'\\omega',ylabel:'|X(e^{j\\omega})|',
    pad:{l:60,r:26,t:30,b:38},xticksOverride:wTicks(-PI,2*PI,PI/2),xtickfmt:piTick,yticksOverride:[0,2,4]});
   const f=w=>mag([1,1,1,1],w);
   a.curve(f,{color:C.mid,width:1.4,dash:'6 5',n:2400}); dftStems(a,8,f,-1.25*PI,2.25*PI); mark(a,5.4,0,2*PI); return a.svg();},
  cap:'$N=8$: as hastes são $|X[k]|$ em $\\omega_k=2\\pi k/8$, fortes para $k=0,\\dots,7$ e claras onde se repetem. Elas estão sobre a curva tracejada $|X(e^{j\\omega})|$.'},
 {svg:()=>{const a=P.Axes({w:640,h:210,xr:[-1.25*PI,2.25*PI],yticksLeft:true,yr:[-0.5,6.2],xlabel:'\\omega',ylabel:'|X(e^{j\\omega})|',
    pad:{l:60,r:26,t:30,b:38},xticksOverride:wTicks(-PI,2*PI,PI/2),xtickfmt:piTick,yticksOverride:[0,2,4]});
   const f=w=>mag([1,1,1,1],w);
   a.curve(f,{color:C.mid,width:1.4,dash:'6 5',n:2400}); dftStems(a,4,f,-1.25*PI,2.25*PI); mark(a,5.4,0,2*PI); return a.svg();},
  cap:'$N=4$: as hastes valem $4,0,0,0$. Três delas caem em zeros da curva.'}
]},

{t:'h3', text:'Preenchimento com zeros e resolução'},
{t:'p', text:'Acrescentar zeros a um registro de $L$ amostras aumenta $N$, mas só acrescenta termos nulos à soma de análise. Assim, $X(e^{j\\omega})$ não muda. O preenchimento com zeros dá mais amostras, mais próximas entre si, da mesma curva. Ele acrescenta pontos, não detalhes.'},
{t:'p', text:'O detalhe vem do comprimento $L$ do registro. Um cosseno mantido por $L$ amostras tem uma transformada formada por cópias de $W(e^{j\\omega})$ centradas em suas frequências, como mostra a Seção 6.5. Cada cópia tem um lóbulo principal de largura $\\Delta\\omega=4\\pi/L$, e só mais sinal o torna mais estreito. Tome o registro $x[n]=\\cos(0.3\\pi n)+\\cos(0.4\\pi n)$, $0\\le n\\le L-1$, cujas duas frequências estão a $0.1\\pi$ uma da outra. Com $L=12$, cada lóbulo tem largura $4\\pi/12=\\pi/3$, mais de três vezes o espaçamento, e os dois lóbulos se fundem num único pico. Com $L=40$, cada lóbulo tem largura $4\\pi/40=0.1\\pi$ e os dois picos ficam separados. Nenhum preenchimento separa os picos do registro de $12$ amostras, porque o preenchimento não muda sua curva.'},
{t:'figrow', n:2, items:[
 {svg:()=>{const L=12, N=48, x=D(n=>Math.cos(0.3*PI*n)+Math.cos(0.4*PI*n),0,L-1).map(p=>p[1]), f=w=>mag(x,w)/L;
   const a=P.Axes({w:640,h:210,xr:[-1.25*PI,2.25*PI],yticksLeft:true,yr:[-0.1,1.3],xlabel:'\\omega',ylabel:'|X(e^{j\\omega})|/L',
    pad:{l:60,r:26,t:30,b:38},xticksOverride:wTicks(-PI,2*PI,PI/2),xtickfmt:piTick,yticksOverride:[0,0.5,1]});
   a.curve(f,{color:C.mid,width:1.4,dash:'6 5',n:2400}); dftStems(a,N,f,-1.25*PI,2.25*PI); mark(a,1.12,0,2*PI); return a.svg();},
  cap:'$L=12$, preenchido até $N=48$: muitas hastes, um único pico fundido perto de $0.35\\pi$ e seu espelho.'},
 {svg:()=>{const L=40, N=48, x=D(n=>Math.cos(0.3*PI*n)+Math.cos(0.4*PI*n),0,L-1).map(p=>p[1]), f=w=>mag(x,w)/L;
   const a=P.Axes({w:640,h:210,xr:[-1.25*PI,2.25*PI],yticksLeft:true,yr:[-0.1,1.3],xlabel:'\\omega',ylabel:'|X(e^{j\\omega})|/L',
    pad:{l:60,r:26,t:30,b:38},xticksOverride:wTicks(-PI,2*PI,PI/2),xtickfmt:piTick,yticksOverride:[0,0.5,1]});
   a.curve(f,{color:C.mid,width:1.4,dash:'6 5',n:3000}); dftStems(a,N,f,-1.25*PI,2.25*PI); mark(a,1.12,0,2*PI); return a.svg();},
  cap:'$L=40$, preenchido até $N=48$: dois picos separados, em $0.3\\pi$ e $0.4\\pi$.'}
]},

/* ================================================================ 6.2 */
{t:'h2', num:'6.2', text:'Os pares básicos'},
{t:'p', text:'A maioria dos problemas parte de uma entre poucas sequências básicas: uma única amostra, um decaimento unilateral ou bilateral, uma janela e a inversa de uma faixa ideal. Esta seção deduz suas transformadas. Uma propriedade da Seção 6.4 então transforma um par básico na transformada de que o problema precisa.'},
{t:'ex', hd:'Exemplo 6.2 — uma amostra unitária deslocada', rows:[
 ['Dados','$x[n]=\\delta[n-n_0]$, uma amostra unitária no índice inteiro $n_0$.'],
 ['Pedido','$X(e^{j\\omega})$, sua magnitude e sua fase.'],
 ['Método','Use a soma de análise, porque a sequência é dada no tempo. A amostra unitária anula todo termo com $n\\neq n_0$, então resta só um termo.'],
 ['Solução','Parta da soma de análise e substitua a sequência. A amostra unitária $\\delta[n-n_0]$ vale 1 em $n=n_0$ e 0 em todo outro $n$, então a soma mantém um termo: $$\\begin{aligned}X(e^{j\\omega})&=\\sum_{n=-\\infty}^{\\infty}x[n]e^{-j\\omega n}\\\\&=\\sum_{n=-\\infty}^{\\infty}\\delta[n-n_0]e^{-j\\omega n}\\\\&=e^{-j\\omega n_0}.\\end{aligned}$$ Escreva o resultado na forma polar. Uma exponencial complexa $e^{j\\phi}$ com $\\phi$ real tem módulo 1 e ângulo $\\phi$, logo $$|X(e^{j\\omega})|=|e^{-j\\omega n_0}|=1,\\qquad \\angle X(e^{j\\omega})=-n_0\\omega.$$ A magnitude é 1 em toda frequência e a fase é uma reta de inclinação $-n_0$.'],
 ['Verificação','Em $n_0=0$, a sequência é $\\delta[n]$ e a transformada é a constante 1, que é o que a soma dá diretamente.'],
 ['Leitura','Uma reta não é periódica, mas a transformada é. Um gráfico de fase mostra o valor principal do ângulo, em $(-\\pi,\\pi]$. A reta $-n_0\\omega$ cai $2\\pi$ a cada $2\\pi/|n_0|$ em $\\omega$, e cada queda é dobrada de volta, então o gráfico é um dente de serra de período $2\\pi/|n_0|$.']
]},
{t:'fig', svg:()=>{const a=wax({yr:[-4.9,6.0],xlabel:'\\omega',ylabel:'\\angle X(e^{j\\omega})\\;[\\text{rad}]',
   pad:{l:74,r:26,t:30,b:38},yticksOverride:[-PI,-PI/2,0,PI/2,PI],ytickfmt:v=>v.toFixed(2)});
  a.curve(w=>-3*w,{color:C.muted,width:1.2,dash:'4 5'});
  a.curve(w=>{const v=-3*w; const r=v-2*PI*Math.round(v/(2*PI)); return Math.abs(Math.abs(r)-PI)<0.05?NaN:r;},{color:C.mid,n:6000});
  mark(a,4.55); return a.svg();},
 cap:'A fase de $e^{-j3\\omega}$, a transformada de $\\delta[n-3]$. A reta tracejada é a fase desdobrada $-3\\omega$; o dente de serra é seu valor principal, de período $2\\pi/3$. As duas descrevem a mesma transformada.'},

{t:'ex', hd:'Exemplo 6.3 — a exponencial unilateral', rows:[
 ['Dados','$x[n]=a^{n}u[n]$ com $a$ real e $|a|<1$.'],
 ['Pedido','$X(e^{j\\omega})$ e os extremos de sua magnitude e de sua fase.'],
 ['Método','Use a fórmula da série geométrica, porque a sequência unilateral produz potências da mesma razão $ae^{-j\\omega}$. A condição dada faz a soma infinita convergir.'],
 ['Solução','Parta da soma de análise e substitua a sequência. O fator $u[n]$ vale 0 para $n<0$ e 1 para $n\\ge0$, então o limite inferior passa a $n=0$. Depois, junte as duas potências de $n$ numa só potência: $$\\begin{aligned}X(e^{j\\omega})&=\\sum_{n=-\\infty}^{\\infty}a^{n}u[n]\\,e^{-j\\omega n}\\\\&=\\sum_{n=0}^{\\infty}a^{n}e^{-j\\omega n}\\\\&=\\sum_{n=0}^{\\infty}\\bigl(ae^{-j\\omega}\\bigr)^{n}.\\end{aligned}$$ Esta é uma série geométrica infinita com primeiro termo 1 e razão $r=ae^{-j\\omega}$. A fórmula $\\sum_{n=0}^{\\infty}r^{n}=1/(1-r)$ vale quando $|r|<1$. Aqui $|r|=|a|\\,|e^{-j\\omega}|=|a|\\cdot1=|a|<1$, logo a série converge em todo $\\omega$ e $$a^{n}u[n]\\;\\longleftrightarrow\\;\\frac{1}{1-ae^{-j\\omega}},\\qquad|a|<1.$$ Para $|a|\\ge1$, os termos não diminuem e não há transformada. Para a magnitude, escreva o denominador na forma retangular com $e^{-j\\omega}=\\cos\\omega-j\\sin\\omega$: $$1-ae^{-j\\omega}=(1-a\\cos\\omega)+j\\,a\\sin\\omega.$$ Seu módulo ao quadrado é a soma dos quadrados das partes real e imaginária: $$\\begin{aligned}|1-ae^{-j\\omega}|^{2}&=(1-a\\cos\\omega)^{2}+a^{2}\\sin^{2}\\omega\\\\&=1-2a\\cos\\omega+a^{2}\\cos^{2}\\omega+a^{2}\\sin^{2}\\omega\\\\&=1-2a\\cos\\omega+a^{2},\\end{aligned}$$ usando $\\cos^{2}\\omega+\\sin^{2}\\omega=1$. O módulo de um quociente é o quociente dos módulos, e o ângulo de $1/D$ é menos o ângulo de $D$. Para $|a|<1$, a parte real $1-a\\cos\\omega$ é positiva, então o arco tangente dá o ângulo de $D$ diretamente: $$\\begin{gathered}|X(e^{j\\omega})|=\\frac{1}{\\sqrt{1-2a\\cos\\omega+a^{2}}},\\\\[3pt]\\angle X(e^{j\\omega})=-\\angle\\bigl(1-ae^{-j\\omega}\\bigr)=-\\arctan\\frac{a\\sin\\omega}{1-a\\cos\\omega}.\\end{gathered}$$'],
 ['Extremos','A magnitude é máxima onde $1-2a\\cos\\omega+a^{2}$ é mínimo. Para $a>0$, isso ocorre em $\\cos\\omega=1$, logo em $\\omega=0$, onde a raiz é $|1-a|$ e $|X|_{\\max}=1/(1-a)$. Ela é mínima em $\\cos\\omega=-1$, logo em $\\omega=\\pm\\pi$, onde a raiz é $|1+a|$ e $|X|_{\\min}=1/(1+a)$. Para $a$ negativo, as duas pontas se trocam, então em geral $|X|$ vai de $1/(1+|a|)$ a $1/(1-|a|)$. Para a fase, encontre onde a razão $r(\\omega)=a\\sin\\omega/(1-a\\cos\\omega)$ é estacionária. A regra do quociente dá $$r\'(\\omega)=\\frac{a\\cos\\omega(1-a\\cos\\omega)-a\\sin\\omega\\cdot a\\sin\\omega}{(1-a\\cos\\omega)^{2}}=\\frac{a(\\cos\\omega-a)}{(1-a\\cos\\omega)^{2}},$$ usando de novo $\\cos^{2}\\omega+\\sin^{2}\\omega=1$ no numerador. Assim, o extremo está em $\\cos\\omega=a$, onde $\\sin\\omega=\\pm\\sqrt{1-a^{2}}$ e $$|r|=\\frac{|a|\\sqrt{1-a^{2}}}{1-a^{2}}=\\frac{|a|}{\\sqrt{1-a^{2}}}.$$ Um triângulo retângulo com cateto oposto $|a|$ e cateto adjacente $\\sqrt{1-a^{2}}$ tem hipotenusa 1, logo $\\arctan|r|=\\arcsin|a|$ e $\\max|\\angle X|=\\arcsin|a|$. Geometricamente, o denominador $1-ae^{-j\\omega}$ descreve um círculo de raio $|a|$ em torno do ponto 1, e a semirreta a partir da origem que tangencia esse círculo forma o maior ângulo. Essa semirreta e o raio até o ponto de tangência formam o mesmo triângulo retângulo.'],
 ['Valores','$a=\\tfrac12$: magnitude entre $\\tfrac23$ e 2, e $\\max|\\angle X|=\\arcsin\\tfrac12=\\pi/6=0.5236$ rad, em $\\omega=\\pm\\pi/3$, onde $\\cos\\omega=\\tfrac12$. $a=\\tfrac18$: magnitude entre $\\tfrac89=0.8889$ e $\\tfrac87=1.1429$, e $\\max|\\angle X|=\\arcsin\\tfrac18=0.1253$ rad.'],
 ['Verificação','Em $\\omega=0$, a transformada é $\\sum_n x[n]=\\sum_{n\\ge0}a^{n}=1/(1-a)$, a série geométrica somada diretamente. Ela coincide com $|X|_{\\max}$ para $a>0$.']
]},
{t:'figrow', n:2, items:[
 {svg:()=>{const a=wax({w:640,h:200,yr:[-0.30,2.62],xlabel:'\\omega',ylabel:'|X(e^{j\\omega})|',
    yticksOverride:[2/3,2],ytickfmt:v=>v.toFixed(4)});
   a.curve(w=>geoMag(w,0.5),{color:C.in,n:3000});
   a.hline(2,{color:C.coral,opacity:.6}); a.hline(2/3,{color:C.coral,opacity:.6});
   mark(a,2.24); return a.svg();},
  cap:'Magnitude para $a=\\tfrac12$, que toca $1/(1-a)=2$ e $1/(1+a)=2/3$ em todo período.'},
 {svg:()=>{const a=wax({w:640,h:200,yr:[-0.95,1.02],xlabel:'\\omega',ylabel:'\\angle X(e^{j\\omega})\\;[\\text{rad}]',
    pad:{l:74,r:26,t:30,b:38},yticksOverride:[-0.5236,0,0.5236],ytickfmt:v=>v.toFixed(4)});
   a.curve(w=>geoPh(w,0.5),{color:C.mid,n:3000});
   a.hline(0.5236,{color:C.coral,opacity:.6}); a.hline(-0.5236,{color:C.coral,opacity:.6});
   mark(a,0.80); return a.svg();},
  cap:'Fase para $a=\\tfrac12$, que toca $\\pm\\arcsin\\tfrac12=\\pm0.5236$ rad em $\\omega=\\mp\\pi/3$.'}
]},

{t:'ex', hd:'Exemplo 6.4 — a exponencial bilateral', rows:[
 ['Dados','$x[n]=a^{|n|}$ com $|a|<1$.'],
 ['Pedido','$X(e^{j\\omega})$ e seus extremos.'],
 ['Método','Divida a soma de análise em $n=0$, porque o valor absoluto muda de fórmula ali. Cada soma restante é geométrica e converge sob a condição dada.'],
 ['Solução','Parta da soma de análise e divida-a em $n=0$. Para $n\\ge0$, $a^{|n|}=a^{n}$; para $n\\le-1$, $|n|=-n$ e $a^{|n|}=a^{-n}$: $$X(e^{j\\omega})=\\sum_{n=-\\infty}^{\\infty}a^{|n|}e^{-j\\omega n}=\\sum_{n=0}^{\\infty}a^{n}e^{-j\\omega n}+\\sum_{n=-\\infty}^{-1}a^{-n}e^{-j\\omega n}.$$ A primeira soma é o par unilateral do Exemplo 6.3, igual a $1/(1-ae^{-j\\omega})$ porque $|ae^{-j\\omega}|=|a|<1$. Na segunda soma, faça $m=-n$. Quando $n$ vai de $-\\infty$ a $-1$, $m$ vai de $1$ a $\\infty$: $$\\sum_{n=-\\infty}^{-1}a^{-n}e^{-j\\omega n}=\\sum_{m=1}^{\\infty}a^{m}e^{j\\omega m}=\\sum_{m=1}^{\\infty}\\bigl(ae^{j\\omega}\\bigr)^{m}.$$ Esta é uma série geométrica com primeiro termo $ae^{j\\omega}$ e razão $ae^{j\\omega}$, de módulo $|a|<1$, logo vale $ae^{j\\omega}/(1-ae^{j\\omega})$. Some as duas partes sobre o denominador comum $(1-ae^{-j\\omega})(1-ae^{j\\omega})$: $$\\begin{aligned}X(e^{j\\omega})&=\\frac{1}{1-ae^{-j\\omega}}+\\frac{ae^{j\\omega}}{1-ae^{j\\omega}}\\\\&=\\frac{(1-ae^{j\\omega})+ae^{j\\omega}(1-ae^{-j\\omega})}{(1-ae^{-j\\omega})(1-ae^{j\\omega})}\\\\&=\\frac{1-ae^{j\\omega}+ae^{j\\omega}-a^{2}}{1-a(e^{j\\omega}+e^{-j\\omega})+a^{2}}\\\\&=\\frac{1-a^{2}}{1-2a\\cos\\omega+a^{2}}.\\end{aligned}$$ No numerador, os dois termos $\\mp ae^{j\\omega}$ se cancelam e $ae^{j\\omega}\\cdot ae^{-j\\omega}=a^{2}$. No denominador, $e^{j\\omega}+e^{-j\\omega}=2\\cos\\omega$.'],
 ['Extremos','Para $0<a<1$, em $\\omega=0$ o valor é $\\frac{1-a^{2}}{(1-a)^{2}}=\\frac{(1-a)(1+a)}{(1-a)^{2}}=\\frac{1+a}{1-a}$; em $\\omega=\\pm\\pi$ ele é $\\frac{1-a^{2}}{(1+a)^{2}}=\\frac{1-a}{1+a}$. Para $a=\\tfrac12$, esses valores são 3 e $\\tfrac13$.'],
 ['Verificação','Em $\\omega=0$, a transformada deve ser igual a $\\sum_n a^{|n|}=1+2\\sum_{n\\ge1}a^{n}=1+\\frac{2a}{1-a}=\\frac{1+a}{1-a}$. Isso dá 3 para $a=\\tfrac12$.'],
 ['Leitura','O denominador é $|1-ae^{-j\\omega}|^{2}$, que é positivo, e o numerador $1-a^{2}$ é positivo para $|a|<1$. Assim, este espectro é real e estritamente positivo, e aqui $|X|=X$ com $\\angle X=0$ em toda parte. Isso é uma propriedade deste exemplo, não dos espectros reais em geral.']
]},

{t:'ex', hd:'Exemplo 6.5 — o pulso retangular', rows:[
 ['Dados','$x[n]=1$ para $-N_1\\le n\\le N_1$ e zero nos demais pontos.'],
 ['Pedido','$X(e^{j\\omega})$ em forma fechada, seu valor em $\\omega=0$ e seus zeros.'],
 ['Método','Use a fórmula da série geométrica finita, porque o pulso tem amostras não nulas consecutivas. Depois, equilibre os expoentes das extremidades para que cada diferença vire um seno.'],
 ['Solução','Parta da soma de análise. A sequência vale 1 em $-N_1\\le n\\le N_1$ e 0 nos demais pontos, então os limites se reduzem ao suporte: $$X(e^{j\\omega})=\\sum_{n=-\\infty}^{\\infty}x[n]e^{-j\\omega n}=\\sum_{n=-N_1}^{N_1}e^{-j\\omega n}=\\sum_{n=-N_1}^{N_1}\\bigl(e^{-j\\omega}\\bigr)^{n}.$$ Esta é uma série geométrica finita de razão $r=e^{-j\\omega}$ com $2N_1+1$ termos. A fórmula finita $\\sum_{n=p}^{q}r^{n}=(r^{p}-r^{q+1})/(1-r)$ só exige $r\\neq1$. Com $p=-N_1$ e $q=N_1$: $$X(e^{j\\omega})=\\frac{e^{j\\omega N_1}-e^{-j\\omega(N_1+1)}}{1-e^{-j\\omega}}.$$ Agora equilibre os expoentes. Multiplique o numerador e o denominador por $e^{j\\omega/2}$, o que não muda nada, porque é o mesmo fator em cima e embaixo: $$\\begin{aligned}X(e^{j\\omega})&=\\frac{e^{j\\omega/2}\\bigl(e^{j\\omega N_1}-e^{-j\\omega(N_1+1)}\\bigr)}{e^{j\\omega/2}\\bigl(1-e^{-j\\omega}\\bigr)}\\\\&=\\frac{e^{j\\omega(N_1+\\frac12)}-e^{-j\\omega(N_1+\\frac12)}}{e^{j\\omega/2}-e^{-j\\omega/2}}\\\\&=\\frac{2j\\sin\\bigl(\\omega(N_1+\\tfrac12)\\bigr)}{2j\\sin(\\omega/2)}\\\\&=\\frac{\\sin\\bigl(\\omega(N_1+\\tfrac12)\\bigr)}{\\sin(\\omega/2)}.\\end{aligned}$$ A terceira linha usa $e^{j\\theta}-e^{-j\\theta}=2j\\sin\\theta$ duas vezes, uma com $\\theta=\\omega(N_1+\\tfrac12)$ e outra com $\\theta=\\omega/2$. Os fatores $2j$ se cancelam, logo a transformada é real. Essa razão é o <b>núcleo de Dirichlet</b>. Com $N=2N_1+1$ amostras no pulso, $N_1+\\tfrac12=N/2$, então o mesmo resultado se escreve $\\sin(\\omega N/2)/\\sin(\\omega/2)$.'],
 ['Pontos excluídos','$r=e^{-j\\omega}=1$ em $\\omega=0,\\pm2\\pi,\\dots$, que é exatamente onde a fórmula vira $0/0$. Volte à soma: todo termo é 1, logo $X=2N_1+1$. Isso dá cinco para $N_1=2$ e nove para $N_1=4$.'],
 ['Zeros','O numerador é zero onde $\\omega(N_1+\\tfrac12)=\\pi k$ para um inteiro $k$, isto é, em $$\\omega=\\frac{2\\pi k}{2N_1+1}.$$ Quando $k$ é múltiplo de $2N_1+1$, $\\omega$ é múltiplo de $2\\pi$ e o valor é, em vez disso, o pico $2N_1+1$. Assim, os zeros estão em $2\\pi k/(2N_1+1)$ com $k$ não múltiplo de $2N_1+1$. O primeiro zero acima de $\\omega=0$ é $2\\pi/5$ para $N_1=2$, $2\\pi/7$ para $N_1=3$ e $2\\pi/9$ para $N_1=4$.'],
 ['Verificação','Isto não é uma sinc. O denominador é $\\sin(\\omega/2)$, não $\\omega/2$, e é isso que torna a função periódica: uma razão de dois senos se repete a cada $2\\pi$, enquanto a sinc não normalizada, $\\operatorname{sinc}\\theta=\\sin\\theta/\\theta$, decai e nunca se repete.']
]},
{t:'box', kind:'warn', hd:'O que uma soma geométrica finita exige',
 html:'$\\sum_{n=p}^{q}r^{\\,n}=(r^{p}-r^{\\,q+1})/(1-r)$ exige $r\\neq1$ e nada mais. Há um número finito de termos, então nada precisa convergir; só a divisão pode falhar. Aqui $|r|=1$ exatamente, então uma condição $|r|<1$ excluiria todo $\\omega$, enquanto $|r|\\le1$ admitiria o único valor que a invalida. A condição $|a|<1$ do Exemplo 6.3 pertence à soma infinita, onde ela faz a cauda desaparecer.'},
{t:'p', text:'Indo de $N_1=2$ para $N_1=4$, o pico sobe de $5$ para $9$, e o primeiro zero se aproxima, de $2\\pi/5$ para $2\\pi/9$. Um pulso mais largo dá um lóbulo principal mais estreito, mas o lóbulo não cai à metade quando o comprimento do pulso quase dobra: a razão entre os primeiros zeros é $\\frac{2\\pi/9}{2\\pi/5}=\\frac59$, a razão inversa dos comprimentos $5$ e $9$ dos pulsos. O período continua $2\\pi$.'},
{t:'figrow', n:2, items:[
 {svg:()=>{const a=wax({w:640,h:210,yr:[-2.4,6.6],xlabel:'\\omega',ylabel:'X(e^{j\\omega})',
    yticksOverride:[-1.25,0,2.5,5],ytickfmt:v=>v.toFixed(4)});
   a.curve(w=>dirich(wrap(w),2),{color:C.in,n:5000});
   a.point(2*PI/5,0,{color:C.err,r:4}); a.point(-2*PI/5,0,{color:C.err,r:4});
   mark(a,5.72); return a.svg();},
  cap:'$N_1=2$: pico 5, menor valor $-1.2500$, primeiros zeros em $\\pm2\\pi/5$ (em vermelho).'},
 {svg:()=>{const a=wax({w:640,h:210,yr:[-3.9,11.7],xlabel:'\\omega',ylabel:'X(e^{j\\omega})',
    yticksOverride:[-2.0391,0,4.5,9],ytickfmt:v=>v.toFixed(4)});
   a.curve(w=>dirich(wrap(w),4),{color:C.h,n:6000});
   a.point(2*PI/9,0,{color:C.err,r:4}); a.point(-2*PI/9,0,{color:C.err,r:4});
   mark(a,10.2); return a.svg();},
  cap:'$N_1=4$: pico 9, menor valor $-2.0391$, primeiros zeros em $\\pm2\\pi/9$.'}
]},
{t:'box', kind:'err', hd:'Real não é o mesmo que não negativo',
 html:'O núcleo acima é real em todo $\\omega$ e negativo em parte de cada período. Ser real diz que a parte imaginária é zero. Não diz nada sobre o sinal algébrico, e o ângulo depende do sinal algébrico: $$X\\ \\text{real}:\\qquad \\angle X=\\begin{cases}0,&X>0\\\\ \\pi,&X<0\\end{cases}\\qquad |X|=\\begin{cases}X,&X\\ge0\\\\ -X,&X<0.\\end{cases}$$ Para $N_1=2$, o núcleo em $\\omega=0.6\\pi$ vale $\\sin(1.5\\pi)/\\sin(0.3\\pi)=-1/0.8090=-1.236$, então ali $\\angle X=\\pi$, não $0$. O Exemplo 6.4 é o caso de contraste: ali o espectro é real <b>e</b> estritamente positivo, então a fase é de fato zero. A positividade dá fase zero; ser real, sozinho, não dá.'},

{t:'ex', hd:'Exemplo 6.6 — a sequência passa-baixas ideal', rows:[
 ['Dados','$X(e^{j\\omega})=1$ para $|\\omega|\\le W$ e 0 para $W<|\\omega|\\le\\pi$, repetido com período $2\\pi$, com $0<W\\le\\pi$.'],
 ['Pedido','$x[n]$.'],
 ['Método','Use a integral de síntese, porque o espectro é dado e a sequência é pedida. Escolha o período $-\\pi\\le\\omega\\le\\pi$, para que a faixa onde o espectro vale 1 apareça uma vez nele.'],
 ['Solução','Parta da integral de síntese sobre o período $-\\pi\\le\\omega\\le\\pi$. O espectro vale 1 em $|\\omega|\\le W$ e 0 no resto do período, então os limites se reduzem a $-W\\le\\omega\\le W$: $$x[n]=\\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi}X(e^{j\\omega})e^{j\\omega n}\\,\\d\\omega=\\frac{1}{2\\pi}\\int_{-W}^{W}e^{j\\omega n}\\,\\d\\omega.$$ Para $n\\neq0$, a primitiva de $e^{j\\omega n}$ em $\\omega$ é $e^{j\\omega n}/(jn)$: $$\\begin{aligned}x[n]&=\\rule{0pt}{2.6em}\\frac{1}{2\\pi}\\biggl[\\frac{e^{j\\omega n}}{jn}\\biggr]_{-W}^{W}\\\\&=\\frac{1}{2\\pi}\\cdot\\frac{e^{jWn}-e^{-jWn}}{jn}\\\\&=\\frac{1}{2\\pi}\\cdot\\frac{2j\\sin(Wn)}{jn}\\\\&=\\frac{\\sin(Wn)}{\\pi n}.\\end{aligned}$$ A terceira linha usa $e^{j\\theta}-e^{-j\\theta}=2j\\sin\\theta$ com $\\theta=Wn$, e depois o $j$ e o 2 se cancelam. Em $n=0$, a primitiva não se aplica, porque divide por $n$. Ali o integrando é $e^{0}=1$, então a integral é o comprimento $2W$ da faixa e $$x[0]=\\frac{1}{2\\pi}\\cdot2W=\\frac{W}{\\pi},$$ que é também o limite de $\\sin(Wn)/(\\pi n)$ quando $n\\to0$.'],
 ['Valores','$W=\\pi/4$: $0.25$, $0.225079$, $0.159155$, $0.075026$ em $n=0,1,2,3$. $W=\\pi/2$: $0.5$, $0.318310$, $0$, $-0.106103$; em particular, $x[2]=\\sin(\\pi)/(2\\pi)=0$.'],
 ['Verificação','$x[0]$ deve ser a fração $W/\\pi$ do período que a faixa ocupa. Esse único número detecta tanto um $2\\pi$ perdido quanto um fator multiplicativo errado.'],
 ['Leitura','Uma faixa estreita dá uma sequência que decai lentamente, e uma faixa larga dá uma sequência curta. Em $W=\\pi$, a faixa preenche o período inteiro, $x[0]=1$ e $x[n]=\\sin(\\pi n)/(\\pi n)=0$ para todo $n\\neq0$: a sequência é $\\delta[n]$, cuja transformada é a constante 1.']
]},
{t:'box', hd:'A convenção da sinc',
 html:'Este curso usa a sinc não normalizada, $\\operatorname{sinc}\\theta=\\sin\\theta/\\theta$, sem $\\pi$ dentro do argumento. Nessa convenção, a mesma sequência se escreve $x[n]=\\frac{W}{\\pi}\\operatorname{sinc}(Wn)$. A outra definição comum coloca um $\\pi$ dentro do argumento e desloca todos os cruzamentos por zero, por isso a convenção é repetida em cada ponto de uso. O fator multiplicativo é a constante $W/\\pi$. Escrever $\\sin(Wn)/n$ perde o $\\pi$ e dá um valor $\\pi$ vezes grande demais em todo índice: dá $0.707107$ em $n=1$ para $W=\\pi/4$, onde o valor correto é $0.225079$.'},
{t:'figrow', n:2, items:[
 {svg:()=>{const a=wax({w:640,h:190,yr:[-0.30,1.72],xlabel:'\\omega',ylabel:'X(e^{j\\omega})',
    xticksOverride:wTicks(-3*PI,3*PI,PI/2),ytarget:2});
   a.curve(w=>lpf(w,PI/4),{color:C.in,n:8000}); mark(a,1.30); return a.svg();},
  cap:'O espectro para $W=\\pi/4$, ao longo de três períodos. A faixa se repete; ela não termina em $\\pm\\pi$.'},
 {svg:()=>{const a=ax({w:640,h:190,xr:[-18,18],yr:[-0.10,0.34],xlabel:'n',ylabel:'x[n]',
    yticksOverride:[0,0.1,0.25],ytickfmt:v=>v.toFixed(4)});
   a.stem(D(n=>lpfInv(n,PI/4),-18,18),{color:C.out,showZero:true}); return a.svg();},
  cap:'Sua transformada inversa, com $x[0]=W/\\pi=0.25$.'}
]},

/* ================================================================ 6.3 */
{t:'h2', num:'6.3', text:'Sequências periódicas'},
{t:'p', text:'Uma exponencial complexa não é absolutamente somável: $\\sum_n|e^{j\\omega_0 n}|=\\sum_n1$ diverge. Sua soma de análise não converge no sentido usual. Sua transformada existe como um trem de impulsos, e a definição é que a equação de síntese devolve a sequência.'},
{t:'eqbox', cap:'A exponencial complexa',
 tex:['e^{j\\omega_0 n}\\;\\longleftrightarrow\\;X(e^{j\\omega})=\\sum_{k=-\\infty}^{\\infty}2\\pi\\,\\delta(\\omega-\\omega_0-2\\pi k)'],
 after:'Para confirmar o par, substitua o trem de impulsos na equação de síntese. Escolha o período de integração $\\omega_0-\\pi<\\omega\\le\\omega_0+\\pi$, para que ele contenha exatamente um impulso do trem, o que está em $\\omega=\\omega_0$, com $k=0$. Então a propriedade de peneiramento seleciona o integrando em $\\omega=\\omega_0$: $$\\begin{aligned}x[n]&=\\frac{1}{2\\pi}\\int_{\\omega_0-\\pi}^{\\omega_0+\\pi}\\sum_{k}2\\pi\\,\\delta(\\omega-\\omega_0-2\\pi k)\\,e^{j\\omega n}\\,\\d\\omega\\\\&=\\frac{1}{2\\pi}\\int_{\\omega_0-\\pi}^{\\omega_0+\\pi}2\\pi\\,\\delta(\\omega-\\omega_0)\\,e^{j\\omega n}\\,\\d\\omega\\\\&=\\frac{1}{2\\pi}\\cdot2\\pi\\,e^{j\\omega_0n}=e^{j\\omega_0n}.\\end{aligned}$$ As cópias precisam estar lá: um único impulso não é periódico de período $2\\pi$, e uma sequência não distingue $\\omega_0$ de $\\omega_0+2\\pi$. Com $\\omega_0=0$, o par dá a constante: $1\\leftrightarrow2\\pi\\sum_k\\delta(\\omega-2\\pi k)$. Um fator na frente multiplica todos os pesos: $3e^{j(\\pi/2)n}$ tem impulsos de peso $3\\cdot2\\pi=6\\pi$.'},
{t:'box', hd:'Peso, não altura',
 html:'Um impulso não tem valor num ponto; ele tem um peso, o número que resulta quando ele é integrado. Toda figura aqui desenha um impulso como uma seta cuja altura <b>é</b> o seu peso, para que os dois possam ser lidos no mesmo eixo. Setas desenhadas com altura fixa e o peso escrito ao lado escondem exatamente a comparação para a qual essas figuras servem.'},

{t:'h3', text:'A transformada de uma sequência periódica'},
{t:'p', text:'Uma sequência de período $N$ tem uma série $x[n]=\\sum_{k=0}^{N-1}a_k e^{jk(2\\pi/N)n}$. Pela linearidade, transforme-a termo a termo, usando o par da exponencial complexa com $\\omega_0=2\\pi k/N$ para o $k$-ésimo termo. Escreva $l$ para o índice das cópias, para que ele não seja confundido com $k$:'},
{t:'eq', tex:'\\begin{aligned}X(e^{j\\omega})&=\\sum_{k=0}^{N-1}a_k\\sum_{l=-\\infty}^{\\infty}2\\pi\\,\\delta\\!\\left(\\omega-\\frac{2\\pi k}{N}-2\\pi l\\right)\\\\&=\\sum_{k=0}^{N-1}\\sum_{l=-\\infty}^{\\infty}2\\pi a_k\\,\\delta\\!\\left(\\omega-\\frac{2\\pi(k+lN)}{N}\\right).\\end{aligned}'},
{t:'p', text:'Agora faça $m=k+lN$. Quando $k$ percorre $0,\\dots,N-1$ e $l$ percorre todos os inteiros, $m$ percorre cada inteiro exatamente uma vez. Os coeficientes se repetem com período $N$, logo $a_k=a_{k+lN}=a_m$. A soma dupla vira uma única soma em $m$, que renomeamos $k$:'},
{t:'eqbox', cap:'Uma sequência periódica',
 tex:['x[n]=\\sum_{k=\\langle N\\rangle}a_k e^{jk\\frac{2\\pi}{N}n}\\;\\longleftrightarrow\\;X(e^{j\\omega})=\\sum_{k=-\\infty}^{\\infty}2\\pi a_k\\,\\delta\\!\\left(\\omega-\\frac{2\\pi k}{N}\\right)'],
 after:'Os impulsos estão a $2\\pi/N$ uns dos outros, então um período contém exatamente $N$ deles, e seus pesos são $2\\pi a_k$. Uma sequência de período $N=6$ tem impulsos a $2\\pi/6=\\pi/3$ uns dos outros.'},
{t:'ex', hd:'Exemplo 6.7 — uma sequência de período quatro', rows:[
 ['Dados','$x[n]=1+\\cos(\\pi n/2)+\\tfrac14(-1)^{n}$.'],
 ['Pedido','O período, os coeficientes da série e $X(e^{j\\omega})$.'],
 ['Método','Escreva cada termo como uma exponencial $e^{jk(2\\pi/N)n}$ com $0\\le k\\le N-1$, leia $a_k$ e dê a cada impulso o peso $2\\pi a_k$.'],
 ['Solução','Os termos têm períodos 1, 4 e 2, logo $N=4$ e $2\\pi/N=\\pi/2$. A constante é $1=e^{j0n}$, o termo $k=0$. Pela relação de Euler, $\\cos(\\pi n/2)=\\tfrac12e^{j\\pi n/2}+\\tfrac12e^{-j\\pi n/2}$. A primeira exponencial é o termo $k=1$. A segunda é levada para o intervalo $0\\le k\\le3$ por um número inteiro de voltas: $e^{-j\\pi n/2}=e^{-j\\pi n/2}e^{j2\\pi n}=e^{j3\\pi n/2}$, o termo $k=3$. Por fim, $(-1)^{n}=e^{j\\pi n}$, o termo $k=2$. Assim, $$a_0=1,\\qquad a_1=\\tfrac12,\\qquad a_2=\\tfrac14,\\qquad a_3=\\tfrac12.$$ Os impulsos ficam em $\\omega=k\\pi/2$ com pesos $2\\pi a_k$: $2\\pi$ em $0$, $\\pi$ em $\\pi/2$, $\\pi/2$ em $\\pi$, $\\pi$ em $3\\pi/2$, e o padrão se repete a cada $2\\pi$.'],
 ['Verificação','A soma de síntese em $n=0$ é $\\sum_k a_k=1+\\tfrac12+\\tfrac14+\\tfrac12=2.25$, e a sequência dá $x[0]=1+1+\\tfrac14=2.25$.']
]},
{t:'fig', svg:()=>{const a=wax({h:220,yr:[-0.9,8.6],xlabel:'\\omega',ylabel:'X(e^{j\\omega})',
   xticksOverride:wTicks(-3*PI,3*PI,PI/2),yticksOverride:[0,PI/2,PI,2*PI],ytickfmt:piTick});
  const ak=[1,0.5,0.25,0.5];
  for(let k=-6;k<=6;k++) a.impulse(k*PI/2,2*PI*ak[((k%4)+4)%4],{color:C.in,label:false});
  mark(a,7.6); return a.svg();},
 cap:'A transformada de $1+\\cos(\\pi n/2)+\\tfrac14(-1)^{n}$: quatro impulsos em cada período, a $\\pi/2$ uns dos outros, de pesos $2\\pi$, $\\pi$, $\\pi/2$, $\\pi$.'},

{t:'h3', text:'Cosseno e seno'},
{t:'p', text:'As relações de Euler escrevem cada um como duas exponenciais, $\\cos\\omega_0n=\\tfrac12e^{j\\omega_0n}+\\tfrac12e^{-j\\omega_0n}$ e $\\sin\\omega_0n=\\tfrac{1}{2j}e^{j\\omega_0n}-\\tfrac{1}{2j}e^{-j\\omega_0n}$. Cada exponencial traz um trem de impulsos de peso $2\\pi$, e $\\tfrac12\\cdot2\\pi=\\pi$, enquanto $\\tfrac{1}{2j}\\cdot2\\pi=\\pi/j$:'},
{t:'eqbox', cap:'Cosseno e seno',
 tex:['\\cos\\omega_0 n\\;\\longleftrightarrow\\;\\pi\\sum_{k=-\\infty}^{\\infty}\\bigl[\\delta(\\omega-\\omega_0-2\\pi k)+\\delta(\\omega+\\omega_0-2\\pi k)\\bigr]',
      '\\sin\\omega_0 n\\;\\longleftrightarrow\\;\\frac{\\pi}{j}\\sum_{k=-\\infty}^{\\infty}\\bigl[\\delta(\\omega-\\omega_0-2\\pi k)-\\delta(\\omega+\\omega_0-2\\pi k)\\bigr]'],
 after:'O peso do seno, $\\pi/j=-j\\pi$, é imaginário: $-j\\pi$ em $+\\omega_0$ e $+j\\pi$ em $-\\omega_0$. Uma sequência real sempre produz o par em $+\\omega_0$ e $-\\omega_0$; descartar o negativo reconstrói $\\tfrac12e^{j\\omega_0n}$, que é complexa, em vez do cosseno. Uma amplitude multiplica os pesos: $3\\cos(\\pi n/3)$ tem peso $3\\pi$ em $\\omega=\\pm\\pi/3$.'},

{t:'h3', text:'A onda quadrada periódica'},
{t:'p', text:'Tome a onda quadrada que vale 1 em $|n|\\le N_1$ dentro de cada período de comprimento $N$. Tome a soma de análise da série sobre o período centrado na origem. A sequência vale 1 em $-N_1\\le n\\le N_1$ e 0 no resto desse período, então os limites se reduzem ao pulso:'},
{t:'eq', tex:'a_k=\\frac{1}{N}\\sum_{n=\\langle N\\rangle}x[n]e^{-jk\\frac{2\\pi}{N}n}=\\frac{1}{N}\\sum_{n=-N_1}^{N_1}e^{-j\\left(\\frac{2\\pi k}{N}\\right)n}.'},
{t:'p', text:'A soma restante é a soma do pulso retangular do Exemplo 6.5 com $\\omega$ substituído por $2\\pi k/N$. Assim, os coeficientes são o núcleo de Dirichlet amostrado em $\\omega=2\\pi k/N$ e dividido por $N$:'},
{t:'eq', tex:'a_k=\\frac{1}{N}\\,\\frac{\\sin\\bigl(2\\pi k(N_1+\\frac12)/N\\bigr)}{\\sin(\\pi k/N)},\\qquad a_k=\\frac{2N_1+1}{N}\\ \\text{ quando }N\\text{ divide }k.'},
{t:'p', text:'A segunda forma cobre os pontos excluídos do Exemplo 6.5. Quando $k$ é múltiplo de $N$, $\\sin(\\pi k/N)=0$ e a forma fechada falha, mas todo termo da soma é 1, logo a soma é $2N_1+1$. Os pesos dos impulsos são $2\\pi a_k$.'},
{t:'ex', hd:'Exemplo 6.8 — a onda quadrada com $N=10$, $N_1=2$', rows:[
 ['Dados','A onda quadrada que vale 1 em $|n|\\le2$ em cada período de $N=10$.'],
 ['Pedido','Os pesos dos impulsos $2\\pi a_k$ para $k=0,\\dots,5$.'],
 ['Método','Substitua $N=10$ e $N_1=2$ na fórmula dos coeficientes. Aqui $2\\pi k(N_1+\\tfrac12)/N=\\pi k/2$ e $\\pi k/N=\\pi k/10$.'],
 ['Solução','$$\\begin{aligned}2\\pi a_0&=2\\pi\\cdot\\tfrac{5}{10}=\\pi=3.1416,\\\\2\\pi a_1&=\\frac{2\\pi}{10}\\cdot\\frac{\\sin(\\pi/2)}{\\sin(\\pi/10)}=\\frac{2\\pi}{10}\\cdot\\frac{1}{0.30902}=2.0333,\\\\2\\pi a_2&=\\frac{2\\pi}{10}\\cdot\\frac{\\sin\\pi}{\\sin(\\pi/5)}=0,\\\\2\\pi a_3&=\\frac{2\\pi}{10}\\cdot\\frac{\\sin(3\\pi/2)}{\\sin(3\\pi/10)}=\\frac{2\\pi}{10}\\cdot\\frac{-1}{0.80902}=-0.7766,\\\\2\\pi a_4&=\\frac{2\\pi}{10}\\cdot\\frac{\\sin2\\pi}{\\sin(2\\pi/5)}=0,\\\\2\\pi a_5&=\\frac{2\\pi}{10}\\cdot\\frac{\\sin(5\\pi/2)}{\\sin(\\pi/2)}=\\frac{2\\pi}{10}=0.6283.\\end{aligned}$$ A sequência é real e par, logo $a_{-k}=a_k$ e os pesos nos $k$ negativos repetem esses.'],
 ['Verificação','Os pesos são diferentes, dois deles são zero, e os que estão em $\\pm3\\pi/5$ são negativos, então essas setas apontam para baixo. Esboçar todos os impulsos com o mesmo comprimento esconde os três fatos.']
]},
{t:'fig', svg:()=>{const a=wax({yr:[-1.55,4.35],xlabel:'\\omega',ylabel:'X(e^{j\\omega})',
   yticksOverride:[-2*PI*0.123607,0,2*PI*0.323607,PI],ytickfmt:v=>v.toFixed(4)});
  a.curve(w=>2*PI*dirich(wrap(w),2)/10,{color:C.muted,width:1.3,dash:'4 5',n:4000});
  for(let k=-15;k<=15;k++){const w=2*PI*k/10;
    if(w>=-3*PI&&w<=3*PI){const v=2*PI*dtRect(k,10,2);
      if(Math.abs(v)>1e-9) a.impulse(w,v,{color:v>=0?C.in:C.err,label:false});}}
  mark(a,3.62); return a.svg();},
 cap:'A onda quadrada com $N=10$, $N_1=2$. A linha tracejada é a envoltória $\\frac{2\\pi}{N}\\sin(\\omega(N_1+\\frac12))/\\sin(\\omega/2)$; as setas vermelhas são os pesos negativos.'},
{t:'p', text:'Os pesos estão sobre uma única curva. Escreva $2\\pi a_k$ como $\\frac{2\\pi}{N}$ vezes a envoltória em $\\omega=2\\pi k/N$, onde a envoltória é o núcleo de Dirichlet, a transformada de um pulso. Quando $N$ cresce, o espaçamento $2\\pi/N$ e todos os pesos diminuem como $1/N$, enquanto a envoltória mantém sua forma. Com $N_1=2$ e $N=50$, o peso em $\\omega=0$ é $2\\pi\\cdot5/50=\\pi/5$. Com $N_1=3$ e $N=10$, ele é $2\\pi\\cdot7/10=7\\pi/5$.'},

{t:'ex', hd:'Exemplo 6.9 — o trem de impulsos', rows:[
 ['Dados','$x[n]=\\sum_{m=-\\infty}^{\\infty}\\delta[n-mN]$: uma amostra unitária a cada $N$ índices. Aqui $n$ é o índice da sequência e $m$ identifica as cópias, então os dois papéis usam letras diferentes.'],
 ['Pedido','Os coeficientes e a transformada.'],
 ['Método','A sequência é periódica com período $N$, então sua transformada é um trem de impulsos. Encontre $a_k$ em $0\\le n\\le N-1$, onde só $x[0]=1$ é não nulo, e depois dê a cada impulso o peso $2\\pi a_k$.'],
 ['Solução','Dentro de $0\\le n\\le N-1$, a única amostra não nula é $x[0]=1$, então a soma de análise mantém um termo: $$a_k=\\frac1N\\sum_{n=0}^{N-1}x[n]e^{-jk\\frac{2\\pi}{N}n}=\\frac1N\\,x[0]\\,e^{0}=\\frac1N\\qquad\\text{para todo }k.$$ Substitua $a_k=1/N$ no par da sequência periódica. Todo impulso recebe o mesmo peso $2\\pi a_k=2\\pi/N$: $$X(e^{j\\omega})=\\sum_{k=-\\infty}^{\\infty}2\\pi\\cdot\\frac1N\\,\\delta\\!\\left(\\omega-\\frac{2\\pi k}{N}\\right)=\\frac{2\\pi}{N}\\sum_{k=-\\infty}^{\\infty}\\delta\\!\\left(\\omega-\\frac{2\\pi k}{N}\\right).$$'],
 ['Valores','Pesos $2\\pi/5=1.2566$, $2\\pi/10=0.6283$, $2\\pi/15=0.4189$ para $N=5,10,15$. Se $N$ dobra, cada peso cai à metade.'],
 ['Verificação','Um período contém $N$ impulsos de peso $2\\pi/N$, então seus pesos somam $2\\pi$ para todo $N$. A equação de síntese em $n=0$ precisa exatamente disso: $x[0]=\\frac{1}{2\\pi}\\cdot2\\pi=1$.'],
 ['Leitura','Um trem mais esparso no tempo dá um trem mais denso na frequência, com impulsos menores. Escrever o trem como $\\sum_n\\delta[n-nN]$ é um erro comum: aí $n$ tem duas funções numa linha, e as cópias precisam de um índice próprio.']
]},

{t:'ex', hd:'Exemplo 6.10 — dois cossenos', rows:[
 ['Dados','$x[n]=2\\cos\\left(\\frac{5\\pi}{3}n\\right)+\\cos\\left(\\frac{7\\pi}{4}n\\right)$.'],
 ['Pedido','O espectro e o período fundamental da sequência.'],
 ['Método','Primeiro reduza cada frequência a $-\\pi<\\omega\\le\\pi$, porque frequências separadas de $2\\pi$ descrevem a mesma sequência. Depois transforme cada cosseno e some os resultados pela linearidade.'],
 ['Redução','Escreva $\\frac{5\\pi}{3}=2\\pi-\\frac{\\pi}{3}$. O termo $2\\pi n$ é um número inteiro de voltas em todo inteiro $n$, e o cosseno é par: $$\\cos\\left(\\tfrac{5\\pi}{3}n\\right)=\\cos\\left(2\\pi n-\\tfrac{\\pi}{3}n\\right)=\\cos\\left(-\\tfrac{\\pi}{3}n\\right)=\\cos\\left(\\tfrac{\\pi}{3}n\\right).$$ Os mesmos dois passos com $\\frac{7\\pi}{4}=2\\pi-\\frac{\\pi}{4}$ dão $\\cos\\left(\\frac{7\\pi}{4}n\\right)=\\cos\\left(\\frac{\\pi}{4}n\\right)$. Não são apenas sequências parecidas; elas têm o mesmo valor em todo $n$.'],
 ['Solução','Após a redução, $x[n]=2\\cos(\\tfrac{\\pi}{3}n)+\\cos(\\tfrac{\\pi}{4}n)$. Aplique o par do cosseno a cada termo e some pela linearidade: $$\\begin{aligned}X(e^{j\\omega})=2\\pi\\sum_{k}\\Bigl[&\\delta\\bigl(\\omega-\\tfrac{\\pi}{3}-2\\pi k\\bigr)+\\delta\\bigl(\\omega+\\tfrac{\\pi}{3}-2\\pi k\\bigr)\\Bigr]\\\\{}+\\pi\\sum_{k}\\Bigl[&\\delta\\bigl(\\omega-\\tfrac{\\pi}{4}-2\\pi k\\bigr)+\\delta\\bigl(\\omega+\\tfrac{\\pi}{4}-2\\pi k\\bigr)\\Bigr].\\end{aligned}$$ A amplitude 2 multiplica o peso $\\pi$ do primeiro par do cosseno, que passa a $2\\pi$; o segundo cosseno tem amplitude 1 e mantém o peso $\\pi$. Dentro de um período, $-\\pi<\\omega\\le\\pi$, há quatro impulsos: peso $2\\pi$ em $\\pm\\pi/3$ e peso $\\pi$ em $\\pm\\pi/4$. Toda cópia a $2\\pi$ de distância também faz parte da resposta: peso $2\\pi$ em $\\pm5\\pi/3$ e $\\pm7\\pi/3$, peso $\\pi$ em $\\pm7\\pi/4$ e $\\pm9\\pi/4$.'],
 ['Período','Para uma frequência de tempo discreto $\\omega_0$, o período fundamental é $N_0=(2\\pi/\\omega_0)m$, em que $m$ é o menor inteiro positivo que torna $N_0$ inteiro; tal $m$ não existe quando $\\omega_0/2\\pi$ é irracional. Para $\\omega_1=5\\pi/3$: $2\\pi/\\omega_1=6/5$, $m=5$, $N_0=6$. Para $\\omega_2=7\\pi/4$: $2\\pi/\\omega_2=8/7$, $m=7$, $N_0=8$. A soma se repete quando os dois termos se repetem, após $\\operatorname{lcm}(6,8)=24$ amostras. Com $6=2\\cdot3$ e $8=2^{3}$, o mínimo múltiplo comum é $2^{3}\\cdot3=24$; e $24/6=4$, $24/8=3$ não têm fator comum, então nada menor serve.'],
 ['Verificação','$x[n]$ é real e par, logo $X(e^{j\\omega})$ deve ser real e par. Cada impulso em $+\\omega$ tem um gêmeo de mesmo peso em $-\\omega$. Desenhar impulsos só em $\\pm5\\pi/3$ e $\\pm7\\pi/4$ é o erro comum: dentro de $-\\pi<\\omega\\le\\pi$, eles ficam em $\\pm\\pi/3$ e $\\pm\\pi/4$.']
]},
{t:'fig', svg:()=>{const a=wax({h:250,yr:[-1.5,9.4],xlabel:'\\omega',ylabel:'X(e^{j\\omega})',
   yticksOverride:[0,PI,2*PI],ytickfmt:piTick});
  for(let k=-2;k<=2;k++) for(const s of [1,-1]){const w=s*PI/3+2*PI*k;
    if(w>=-3*PI&&w<=3*PI) a.impulse(w,2*PI,{color:C.in,label:false});}
  for(let k=-2;k<=2;k++) for(const s of [1,-1]){const w=s*PI/4+2*PI*k;
    if(w>=-3*PI&&w<=3*PI) a.impulse(w,PI,{color:C.h,label:false});}
  mark(a,7.9); return a.svg();},
 cap:'O espectro ao longo de três períodos. As setas altas têm peso $2\\pi$ em $\\pm\\pi/3$, as baixas, $\\pi$ em $\\pm\\pi/4$, e cada padrão se repete a cada $2\\pi$.'},

/* ================================================================ 6.4 */
{t:'h2', num:'6.4', text:'Propriedades'},
{t:'p', text:'Cada propriedade é demonstrada do mesmo modo: escreva a soma de análise da nova sequência, substitua e reorganize até aparecer a soma de análise de $x$. Em toda a seção, $x[n]\\leftrightarrow X(e^{j\\omega})$. A lista completa está reunida na tabela da Seção 6.7.'},

{t:'h3', text:'Linearidade e deslocamento no tempo'},
{t:'p', text:'A equação de análise é uma soma, e uma soma é linear:'},
{t:'eq', tex:'\\sum_{n}\\bigl(a\\,x_1[n]+b\\,x_2[n]\\bigr)e^{-j\\omega n}=a\\sum_{n}x_1[n]e^{-j\\omega n}+b\\sum_{n}x_2[n]e^{-j\\omega n}=a\\,X_1(e^{j\\omega})+b\\,X_2(e^{j\\omega}).'},
{t:'p', text:'O deslocamento no tempo exige uma mudança de índice. Faça $m=n-n_0$, logo $n=m+n_0$; quando $n$ percorre todos os inteiros, $m$ também percorre, e os limites não mudam:'},
{t:'eq', tex:'\\begin{aligned}\\sum_{n=-\\infty}^{\\infty}x[n-n_0]e^{-j\\omega n}&=\\sum_{m=-\\infty}^{\\infty}x[m]e^{-j\\omega(m+n_0)}\\\\&=e^{-j\\omega n_0}\\sum_{m=-\\infty}^{\\infty}x[m]e^{-j\\omega m}=e^{-j\\omega n_0}X(e^{j\\omega}).\\end{aligned}'},
{t:'p', text:'O fator $e^{-j\\omega n_0}$ não depende de $m$, então sai da soma. Ele tem módulo 1, então um atraso deixa $|X|$ inalterado e soma $-\\omega n_0$ à fase. Para $y[n]=x[n-2]$ em $\\omega=0.5$, $\\angle Y-\\angle X=-0.5\\cdot2=-1$ rad.'},

{t:'h3', text:'Deslocamento na frequência'},
{t:'p', text:'Multiplicar por $e^{j\\omega_0n}$, uma sequência de frequência fixa $\\omega_0$, não exige mudança de índice; as duas exponenciais se combinam na soma de análise em $\\omega-\\omega_0$:'},
{t:'eq', tex:'\\sum_{n}e^{j\\omega_0n}x[n]e^{-j\\omega n}=\\sum_{n}x[n]e^{-j(\\omega-\\omega_0)n}=X\\bigl(e^{j(\\omega-\\omega_0)}\\bigr).'},
{t:'p', text:'Toda cópia do espectro se desloca de $\\omega_0$. Um pico empurrado além de $\\omega=\\pi$ volta a entrar em $-\\pi$, porque o espectro se repete a cada $2\\pi.$ Por exemplo, $(-1)^{n}=e^{j\\pi n}$, logo $y[n]=(-1)^{n}x[n]$ leva um pico em $\\omega=0$ para $\\omega=\\pi$.'},

{t:'h3', text:'Conjugação e simetria espectral'},
{t:'p', text:'A conjugação usa $(ab)^{*}=a^{*}b^{*}$ e $(e^{-j\\omega n})^{*}=e^{j\\omega n}$, então conjugar a soma de análise troca o sinal algébrico de $j$ em cada expoente:'},
{t:'eq', tex:'\\sum_{n}x^{*}[n]e^{-j\\omega n}=\\Bigl(\\sum_{n}x[n]e^{j\\omega n}\\Bigr)^{*}=\\Bigl(\\sum_{n}x[n]e^{-j(-\\omega)n}\\Bigr)^{*}=X^{*}(e^{-j\\omega}).'},
{t:'p', text:'Para uma sequência real, $x^{*}[n]=x[n]$, então as duas transformadas são iguais e $X(e^{-j\\omega})=X^{*}(e^{j\\omega})$. Tomando partes reais, módulos, partes imaginárias e ângulos dos dois lados: a parte real e a magnitude são pares em $\\omega$, e a parte imaginária e a fase são ímpares. Assim, para uma sequência real, os valores em $0\\le\\omega\\le\\pi$ determinam os valores em $-\\pi\\le\\omega<0$; uma sequência complexa precisa do período inteiro. Por exemplo, se $x$ é real e $X(e^{j0.4})=1.2-0.5j$, então a periodicidade e a simetria dão $X\\bigl(e^{j(2\\pi-0.4)}\\bigr)=X(e^{-j0.4})=X^{*}(e^{j0.4})=1.2+0.5j.$'},

{t:'h3', text:'Reflexão no tempo'},
{t:'p', text:'Faça $m=-n$. Quando $n$ percorre todos os inteiros, $m$ também percorre, e o resultado é a soma de análise em $-\\omega$:'},
{t:'eq', tex:'\\sum_{n}x[-n]e^{-j\\omega n}=\\sum_{m}x[m]e^{-j\\omega(-m)}=\\sum_{m}x[m]e^{-j(-\\omega)m}=X(e^{-j\\omega}).'},
{t:'p', text:'Para $x$ real, $X(e^{-j\\omega})=X^{*}(e^{j\\omega})$: a reflexão mantém a magnitude e troca o sinal algébrico da fase. Se $x$ é par, $x[-n]=x[n]$, a reflexão não muda nada e $X(e^{-j\\omega})=X(e^{j\\omega})$: a transformada é par em $\\omega$. Exemplo: $x[n]=\\delta[n]+2\\delta[n-1]$ tem $X(e^{j\\omega})=1+2e^{-j\\omega}$, e $x[-n]=\\delta[n]+2\\delta[n+1]$ tem $1+2e^{j\\omega}=X(e^{-j\\omega})$.'},

{t:'h3', text:'Partes par e ímpar'},
{t:'p', text:'A parte par é $\\Ev\\{x[n]\\}=\\tfrac12(x[n]+x[-n])$ e a parte ímpar é $\\Od\\{x[n]\\}=\\tfrac12(x[n]-x[-n])$. Pela linearidade e pela reflexão no tempo, a parte par tem transformada $\\tfrac12[X(e^{j\\omega})+X(e^{-j\\omega})]$. Para uma sequência real, $X(e^{-j\\omega})=X^{*}(e^{j\\omega})$, e $\\tfrac12(z+z^{*})=\\operatorname{Re}\\{z\\}$ para qualquer $z$ complexo. A parte ímpar segue do mesmo modo, com $\\tfrac12(z-z^{*})=j\\operatorname{Im}\\{z\\}$:'},
{t:'eqbox', cap:'Partes par e ímpar de uma sequência real',
 tex:['\\Ev\\{x[n]\\}\\;\\longleftrightarrow\\;\\tfrac12\\bigl[X+X^{*}\\bigr]=\\operatorname{Re}\\{X(e^{j\\omega})\\},\\qquad \\Od\\{x[n]\\}\\;\\longleftrightarrow\\;\\tfrac12\\bigl[X-X^{*}\\bigr]=j\\operatorname{Im}\\{X(e^{j\\omega})\\}'],
 after:'Uma sequência real e par não tem parte ímpar, então sua transformada é real, e ela é par pela simetria acima. Uma sequência real e ímpar não tem parte par, então sua transformada é puramente imaginária e ímpar. Por exemplo, $x[n]=\\delta[n+1]-\\delta[n-1]$ é real e ímpar, e $X(e^{j\\omega})=e^{j\\omega}-e^{-j\\omega}=2j\\sin\\omega$, que vale $2j$ em $\\omega=\\pi/2$.'},
{t:'ex', hd:'Exemplo 6.11 — a parte par de uma sequência unilateral', rows:[
 ['Dados','$x[n]=a^{n}u[n]$ com $0<a<1$, logo $X(e^{j\\omega})=1/(1-ae^{-j\\omega})$ pelo Exemplo 6.3.'],
 ['Pedido','A transformada de $\\Ev\\{x[n]\\}$ e seus valores em $\\omega=0$ e $\\omega=\\pi$ para $a=0.6$.'],
 ['Método','Escreva a parte par em termos de sequências conhecidas, transforme termo a termo e compare com $\\operatorname{Re}\\{X\\}$.'],
 ['Solução','Para $n>0$, $x[-n]=0$, então a parte par é $\\tfrac12a^{n}$. Para $n<0$, ela é $\\tfrac12a^{-n}$. Em $n=0$, as duas metades se encontram: $\\tfrac12(x[0]+x[0])=1$. Numa única fórmula, $$\\Ev\\{x[n]\\}=\\tfrac12\\bigl(a^{n}u[n]+a^{-n}u[-n]\\bigr)=\\tfrac12a^{|n|}+\\tfrac12\\delta[n],$$ em que o termo em $\\delta$ fornece o $\\tfrac12$ que falta na origem. Transforme termo a termo com o Exemplo 6.4 e $\\delta[n]\\leftrightarrow1$, e depois ponha os dois termos sobre o denominador comum: $$\\begin{aligned}\\tfrac12\\cdot\\frac{1-a^{2}}{1-2a\\cos\\omega+a^{2}}+\\tfrac12&=\\frac{(1-a^{2})+(1-2a\\cos\\omega+a^{2})}{2\\,(1-2a\\cos\\omega+a^{2})}\\\\&=\\frac{2-2a\\cos\\omega}{2\\,(1-2a\\cos\\omega+a^{2})}\\\\&=\\frac{1-a\\cos\\omega}{1-2a\\cos\\omega+a^{2}}.\\end{aligned}$$ Para $a=0.6$: em $\\omega=0$, $\\frac{1-0.6}{1-1.2+0.36}=\\frac{0.4}{0.16}=2.5$; em $\\omega=\\pi$, $\\frac{1+0.6}{1+1.2+0.36}=\\frac{1.6}{2.56}=0.625$.'],
 ['Verificação','Isto é exatamente $\\operatorname{Re}\\{1/(1-ae^{-j\\omega})\\}$. No Exemplo 6.3, o denominador é $(1-a\\cos\\omega)+ja\\sin\\omega$. Multiplicar o numerador e o denominador pelo seu conjugado dá o denominador $1-2a\\cos\\omega+a^{2}$ e a parte real $(1-a\\cos\\omega)/(1-2a\\cos\\omega+a^{2})$. Em $\\omega=0$, os dois lados valem $1/(1-a)$, que é $2.5$ para $a=0.6$.']
]},

{t:'h3', text:'Expansão no tempo'},
{t:'p', text:'Para um inteiro $k\\ge1$, a expansão $x_{(k)}[n]$ é $x[n/k]$ quando $n$ é múltiplo de $k$, e zero caso contrário: os mesmos valores, com $k-1$ zeros inseridos entre cada par. O tempo discreto não tem uma operação que expanda uma sequência sem deixar lacunas. Para $x[n]=1$ em $0\\le n\\le2$, a última amostra não nula de $x_{(2)}$ é $x[2]$, levada para $n=2\\cdot2=4$. Na soma de análise, só os índices $n=rk$ com $r$ inteiro contribuem, porque todos os outros termos são nulos. Faça $n=rk$; quando $n$ percorre os múltiplos de $k$, $r$ percorre todos os inteiros:'},
{t:'eq', tex:'\\sum_{n=-\\infty}^{\\infty}x_{(k)}[n]e^{-j\\omega n}=\\sum_{r=-\\infty}^{\\infty}x_{(k)}[rk]\\,e^{-j\\omega rk}=\\sum_{r=-\\infty}^{\\infty}x[r]\\,e^{-j(k\\omega)r}=X(e^{jk\\omega}).'},
{t:'p', text:'O passo do meio usa $x_{(k)}[rk]=x[rk/k]=x[r]$. A última soma é a soma de análise de $x$ com $\\omega$ substituído por $k\\omega$. Essa transformada se repete a cada $2\\pi/k$:'},
{t:'eq', tex:'X\\bigl(e^{jk(\\omega+2\\pi/k)}\\bigr)=X\\bigl(e^{jk\\omega+j2\\pi}\\bigr)=X\\bigl(e^{jk\\omega}\\bigr).'},
{t:'p', text:'Assim, o eixo de frequência é comprimido por $k$, e um período de comprimento $2\\pi$ passa a conter $k$ cópias da figura antiga. Os zeros inseridos não acrescentam energia, então $x_{(k)}$ tem a energia de $x$, e cada cópia mantém a altura do pico original. Se $X$ tem um pico em $-\\pi<\\omega\\le\\pi$, em $\\omega=0$, então a transformada de $x_{(4)}$ tem quatro ali, em $-\\pi/2$, $0$, $\\pi/2$ e $\\pi$.'},
{t:'ex', hd:'Exemplo 6.12 — expansão de um pulso de cinco pontos', rows:[
 ['Dados','$g[n]=1$ em $|n|\\le2$, $y[n]=g[n-2]$ e $x[n]=y_{(2)}[n]+2y_{(2)}[n-1]$.'],
 ['Pedido','$X(e^{j\\omega})$ e seu valor em $\\omega=0$.'],
 ['Método','Construa a sequência em três passos, um deslocamento, uma expansão e uma soma ponderada com uma cópia atrasada, e aplique a propriedade correspondente em cada passo. Cada passo altera uma transformada conhecida, então nenhuma soma nova é necessária.'],
 ['Solução','O pulso é o do Exemplo 6.5 com $N_1=2$, logo $G(e^{j\\omega})=\\sin(5\\omega/2)/\\sin(\\omega/2)$. O deslocamento de $n_0=2$ dá $$Y(e^{j\\omega})=e^{-j2\\omega}G(e^{j\\omega})=e^{-j2\\omega}\\,\\frac{\\sin(5\\omega/2)}{\\sin(\\omega/2)}.$$ A expansão por $k=2$ substitui $\\omega$ por $2\\omega$ em toda parte: $$Y_{(2)}(e^{j\\omega})=Y(e^{j2\\omega})=e^{-j4\\omega}\\,\\frac{\\sin(5\\omega)}{\\sin\\omega}.$$ Por fim, pela linearidade e pelo deslocamento de 1, $$X(e^{j\\omega})=Y_{(2)}(e^{j\\omega})+2e^{-j\\omega}Y_{(2)}(e^{j\\omega})=\\bigl(1+2e^{-j\\omega}\\bigr)e^{-j4\\omega}\\,\\frac{\\sin(5\\omega)}{\\sin\\omega}.$$ Em $\\omega=0$, o primeiro fator é $1+2=3$, a exponencial é 1 e o núcleo assume seu valor de pico 5, o número de uns no pulso. Logo $X(e^{j0})=3\\times5=15$.'],
 ['Verificação','$X(e^{j0})=\\sum_n x[n]$. A sequência expandida tem cinco uns nos índices pares, e a cópia atrasada tem cinco dois nos índices ímpares, logo $\\sum_n x[n]=5+2\\cdot5=15$.'],
 ['Onde o argumento dobrou','$G$ traz $\\sin(5\\omega/2)/\\sin(\\omega/2)$ e $Y_{(2)}$ traz $\\sin(5\\omega)/\\sin\\omega$: a mesma expressão com $\\omega$ substituído por $2\\omega$. Escrever $\\sin\\omega$ no denominador de $G$, $\\sin(5\\omega/2)/\\sin\\omega$, está errado para as duas sequências. Isso coloca um polo em $\\omega=\\pi$, onde o valor correto é $G(e^{j\\pi})=\\sin(5\\pi/2)/\\sin(\\pi/2)=1=\\sum_{n=-2}^{2}(-1)^{n}$; dá $1000.0$ em $\\omega=\\pi-10^{-3}$. Em $\\pi/2$, dá $-0.7071$ contra o valor correto $\\sin(5\\pi/4)/\\sin(\\pi/4)=-1.0000$, e nem sequer se repete a cada $2\\pi$.']
]},
{t:'figrow', n:2, items:[
 {svg:()=>{const a=wax({w:640,h:190,yr:[-0.75,6.5],xlabel:'\\omega',ylabel:'|G(e^{j\\omega})|',
    yticksOverride:[0,1,2.5,5],ytickfmt:v=>v.toFixed(2)});
   a.curve(w=>Math.abs(dirich(wrap(w),2)),{color:C.in,n:6000}); mark(a,5.72); return a.svg();},
  cap:'$|G(e^{j\\omega})|$: pico 5 e o valor finito 1 em $\\omega=\\pm\\pi$.'},
 {svg:()=>{const a=wax({w:640,h:190,yr:[-0.75,6.5],xlabel:'\\omega',ylabel:'|Y_{(2)}(e^{j\\omega})|',
    pad:{l:70,r:26,t:30,b:38},yticksOverride:[0,1,2.5,5],ytickfmt:v=>v.toFixed(2)});
   a.curve(w=>Math.abs(dirich(wrap(2*w),2)),{color:C.mid,n:8000}); mark(a,5.72); return a.svg();},
  cap:'$|Y_{(2)}(e^{j\\omega})|$: a mesma figura duas vezes dentro de cada $2\\pi$, com o mesmo pico 5.'}
]},

{t:'h3', text:'Primeira diferença'},
{t:'p', text:'O tempo discreto tem uma <b>primeira diferença</b>, $x[n]-x[n-1]$, e não uma derivada: uma sequência não tem valores entre $n$ e $n+1$, então não há limite a tomar. A linearidade e o deslocamento no tempo com $n_0=1$ dão sua transformada, $X(e^{j\\omega})-e^{-j\\omega}X(e^{j\\omega})$:'},
{t:'eq', tex:'x[n]-x[n-1]\\;\\longleftrightarrow\\;\\bigl(1-e^{-j\\omega}\\bigr)X(e^{j\\omega}).'},
{t:'p', text:'Equilibre o fator em torno de seu expoente médio para ler seu tamanho: $1-e^{-j\\omega}=e^{-j\\omega/2}\\bigl(e^{j\\omega/2}-e^{-j\\omega/2}\\bigr)=2j\\,e^{-j\\omega/2}\\sin(\\omega/2)$, logo $|1-e^{-j\\omega}|=2|\\sin(\\omega/2)|$. O fator vale $0$ em $\\omega=0$ e $2$ em $\\omega=\\pm\\pi$. Uma primeira diferença remove a média e realça as variações mais rápidas. Se $X(e^{j\\pi})=0.5$, então $Y(e^{j\\pi})=(1-e^{-j\\pi})\\cdot0.5=2\\cdot0.5=1$.'},
{t:'box', kind:'err', hd:'Dois nomes que não devem ser trocados',
 html:'O tempo discreto tem uma <b>diferença</b>, não uma derivada, e seu fator é $1-e^{-j\\omega}$ em vez de $j\\omega$. A <b>diferenciação</b> deste capítulo é na frequência, e é uma derivada de verdade, porque $\\omega$ é contínuo. Chamar a primeira diferença de derivada confunde os casos contínuo e discreto exatamente no ponto em que eles diferem.'},

{t:'h3', text:'Acumulação'},
{t:'p', text:'A soma cumulativa $\\sum_{m=-\\infty}^{n}x[m]$ é a convolução de $x$ com o degrau unitário, porque $u[n-m]$ vale 1 exatamente para $m\\le n$: $\\sum_m x[m]u[n-m]=\\sum_{m\\le n}x[m]$. O degrau unitário tem o par'},
{t:'eq', tex:'u[n]\\;\\longleftrightarrow\\;\\frac{1}{1-e^{-j\\omega}}+\\pi\\sum_{k=-\\infty}^{\\infty}\\delta(\\omega-2\\pi k).'},
{t:'p', text:'Suas duas partes têm razões distintas. A primeira diferença de $u[n]$ é $\\delta[n]$, então, pela propriedade da diferença, $(1-e^{-j\\omega})U(e^{j\\omega})=1$, o que fixa $U=1/(1-e^{-j\\omega})$ sempre que $1-e^{-j\\omega}\\neq0$. A diferença não enxerga uma constante, e o degrau tem valor médio $\\tfrac12$. O par da constante, $1\\leftrightarrow2\\pi\\sum_k\\delta(\\omega-2\\pi k)$, dá a essa média o trem de impulsos de peso $2\\pi\\cdot\\tfrac12=\\pi$. Pela propriedade da convolução (Seção 6.5), a transformada da soma cumulativa é $X(e^{j\\omega})U(e^{j\\omega})$. Na parte dos impulsos, cada impulso em $2\\pi k$ mantém só o valor $X(e^{j2\\pi k})=X(e^{j0})$, pela periodicidade:'},
{t:'eqbox', cap:'Acumulação',
 tex:['\\sum_{m=-\\infty}^{n}x[m]\\;\\longleftrightarrow\\;\\frac{X(e^{j\\omega})}{1-e^{-j\\omega}}+\\pi X(e^{j0})\\sum_{k=-\\infty}^{\\infty}\\delta(\\omega-2\\pi k)'],
 after:'A acumulação desfaz a diferença, então seus fatores são recíprocos, e o trem de impulsos é a parte que a diferença destrói. A soma cumulativa se estabiliza em $X(e^{j0})=\\sum_n x[n]$, e uma constante tem um impulso em cada múltiplo de $2\\pi$. Quando a soma da sequência é zero, o termo desaparece. Ele é o correspondente em tempo discreto do $\\pi X(0)\\delta(\\omega)$ da propriedade de integração do Capítulo 5, e é necessário pela mesma razão: $1-e^{-j\\omega}$ é zero em $\\omega=0$.'},
{t:'p', text:'Exemplo: para $x[n]=(0.5)^{n}u[n]$, a soma cumulativa em $n\\ge0$ é uma soma geométrica finita, $\\sum_{m=0}^{n}(0.5)^{m}=\\frac{1-(0.5)^{n+1}}{1-0.5}=2-(0.5)^{n}$. Ela se estabiliza em $2=1/(1-0.5)=X(e^{j0})$. Para $x[n]=(0.75)^{n}u[n]$, $X(e^{j0})=1/(1-0.75)=4$, então cada impulso na transformada da soma cumulativa tem peso $\\pi X(e^{j0})=4\\pi$.'},

{t:'h3', text:'Diferenciação na frequência'},
{t:'p', text:'Derive a soma de análise termo a termo em $\\omega$. Só $e^{-j\\omega n}$ depende de $\\omega$, e $\\frac{\\d}{\\d\\omega}e^{-j\\omega n}=-jn\\,e^{-j\\omega n}$:'},
{t:'eq', tex:'\\frac{\\d X(e^{j\\omega})}{\\d\\omega}=\\sum_{n}x[n](-jn)e^{-j\\omega n}=-j\\sum_{n}n\\,x[n]e^{-j\\omega n}\\qquad\\Longrightarrow\\qquad \\sum_{n}n\\,x[n]e^{-j\\omega n}=j\\,\\frac{\\d X(e^{j\\omega})}{\\d\\omega}.'},
{t:'p', text:'O último passo multiplica os dois lados por $j$ e usa $j\\cdot(-j)=1$. Assim, $n\\,x[n]\\leftrightarrow j\\,\\d X(e^{j\\omega})/\\d\\omega$. Aplique isso a $a^{n}u[n]$. A regra da cadeia em $(1-ae^{-j\\omega})^{-1}$ dá'},
{t:'eq', tex:'\\begin{aligned}\\frac{\\d}{\\d\\omega}\\bigl(1-ae^{-j\\omega}\\bigr)^{-1}&=-\\bigl(1-ae^{-j\\omega}\\bigr)^{-2}\\cdot\\bigl(jae^{-j\\omega}\\bigr)=\\frac{-jae^{-j\\omega}}{\\bigl(1-ae^{-j\\omega}\\bigr)^{2}},\\\\n\\,a^{n}u[n]\\;&\\longleftrightarrow\\;j\\cdot\\frac{-jae^{-j\\omega}}{\\bigl(1-ae^{-j\\omega}\\bigr)^{2}}=\\frac{ae^{-j\\omega}}{\\bigl(1-ae^{-j\\omega}\\bigr)^{2}},\\qquad|a|<1.\\end{aligned}'},
{t:'p', text:'Verificação em $\\omega=0$ com $a=0.5$: o par dá $0.5/(1-0.5)^{2}=0.5/0.25=2$, e a soma das amostras também é $\\sum_{n\\ge0}n(0.5)^{n}=2$.'},

{t:'h3', text:'Relação de Parseval'},
{t:'p', text:'Parta da soma de energia, escreva $|x[n]|^{2}=x[n]x^{*}[n]$ e substitua $x^{*}[n]$ pelo conjugado de sua integral de síntese. Conjugar a integral conjuga $X$ e transforma $e^{j\\omega n}$ em $e^{-j\\omega n}$. Depois troque a soma e a integral; o colchete que resta é a soma de análise, que é $X(e^{j\\omega})$:'},
{t:'eq', tex:'\\begin{aligned}\\sum_{n}|x[n]|^{2}&=\\sum_{n}x[n]\\,x^{*}[n]=\\sum_{n}x[n]\\,\\frac{1}{2\\pi}\\int_{2\\pi}X^{*}(e^{j\\omega})e^{-j\\omega n}\\,\\d\\omega\\\\&=\\frac{1}{2\\pi}\\int_{2\\pi}X^{*}(e^{j\\omega})\\Bigl[\\sum_{n}x[n]e^{-j\\omega n}\\Bigr]\\d\\omega\\\\&=\\frac{1}{2\\pi}\\int_{2\\pi}X^{*}(e^{j\\omega})X(e^{j\\omega})\\,\\d\\omega=\\frac{1}{2\\pi}\\int_{2\\pi}|X(e^{j\\omega})|^{2}\\,\\d\\omega.\\end{aligned}'},
{t:'p', text:'A energia é normalizada para $R=1\\ \\Omega$, como no Capítulo 1. A grandeza $|X(e^{j\\omega})|^{2}$ é o espectro de densidade de energia. Integrá-la sobre um período e dividir por $2\\pi$ dá a energia total; integrá-la sobre parte de um período dá a energia nessa faixa. São necessários tanto o intervalo de um período quanto o fator $\\frac{1}{2\\pi}$: sobre todo $\\omega$, a integral diverge, e sem $\\frac{1}{2\\pi}$ ela dá $2\\pi$ vezes a energia. Para $x[n]=\\delta[n]+\\delta[n-1]$, a integral deve ser igual a $1^{2}+1^{2}=2$.'},
{t:'p', text:'Duas verificações nos dois domínios. Para $x[n]=a^{n}u[n]$ com $a=\\tfrac12$, o lado do tempo é uma série geométrica com primeiro termo 1 e razão $a^{2}=\\tfrac14$: $\\sum_{n\\ge0}(\\tfrac14)^{n}=1/(1-\\tfrac14)=\\tfrac43$. No lado da frequência, $|X|^{2}=1/(1-2a\\cos\\omega+a^{2})$, pelo Exemplo 6.3. O Exemplo 6.4 mostra que $(1-a^{2})/(1-2a\\cos\\omega+a^{2})$ é a transformada de $a^{|n|}$, então $|X|^{2}$ é essa transformada dividida por $1-a^{2}$, e sua integral de síntese em $n=0$ devolve $a^{|0|}=1$:'},
{t:'eq', tex:'\\begin{aligned}\\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi}|X(e^{j\\omega})|^{2}\\,\\d\\omega&=\\frac{1}{1-a^{2}}\\cdot\\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi}\\frac{1-a^{2}}{1-2a\\cos\\omega+a^{2}}\\,\\d\\omega\\\\&=\\frac{1}{1-a^{2}}\\cdot1=\\frac{1}{1-\\tfrac14}=\\tfrac43.\\end{aligned}'},
{t:'p', text:'Para o pulso retangular com $N_1=2$, o lado do tempo são cinco amostras de $1^{2}$, logo 5. No lado da frequência, expanda o módulo ao quadrado como uma soma dupla e integre termo a termo:'},
{t:'eq', tex:'\\begin{aligned}\\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi}\\Bigl|\\sum_{n=-2}^{2}e^{-j\\omega n}\\Bigr|^{2}\\d\\omega&=\\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi}\\sum_{n=-2}^{2}\\sum_{m=-2}^{2}e^{-j\\omega(n-m)}\\,\\d\\omega\\\\&=\\sum_{n=-2}^{2}\\sum_{m=-2}^{2}\\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi}e^{-j\\omega(n-m)}\\,\\d\\omega=5.\\end{aligned}'},
{t:'p', text:'Para um inteiro $p\\neq0$, $\\int_{-\\pi}^{\\pi}e^{-j\\omega p}\\d\\omega=\\bigl[e^{-j\\omega p}/(-jp)\\bigr]_{-\\pi}^{\\pi}=\\frac{e^{-j\\pi p}-e^{j\\pi p}}{-jp}=\\frac{2\\sin(\\pi p)}{p}=0$; para $p=0$, a integral é $2\\pi$. Assim, dos 25 termos só sobrevivem os 5 com $m=n$, cada um contribuindo com 1. Do mesmo modo, $(0.8)^{n}u[n]$ tem energia $\\sum_{n\\ge0}(0.64)^{n}=1/(1-0.64)=2.78.$'},

{t:'h3', text:'Dualidade'},
{t:'p', text:'Não há dualidade dentro do par da transformada de tempo discreto. A equação de análise é uma soma sobre um inteiro e a equação de síntese, uma integral sobre uma variável contínua, então nenhuma troca de nomes transforma uma na outra. Duas dualidades valem.'},
{t:'p', text:'<b>A série de tempo discreto.</b> Seus dois domínios são discretos e os dois objetos têm período $N$, então os coeficientes podem ser lidos como uma sequência $a[n]$. Os coeficientes dela são $b_k=\\frac1N\\sum_{n=\\langle N\\rangle}a[n]e^{-jk(2\\pi/N)n}$. Compare com a equação de síntese de $x$ no índice $-k$: $x[-k]=\\sum_{n=\\langle N\\rangle}a[n]e^{jn(2\\pi/N)(-k)}=\\sum_{n=\\langle N\\rangle}a[n]e^{-jk(2\\pi/N)n}$. As duas somas são iguais, logo $b_k=\\frac1N x[-k]$:'},
{t:'eq', tex:'x[n]\\;\\longleftrightarrow\\;a_k\\qquad\\Longrightarrow\\qquad a[n]\\;\\longleftrightarrow\\;\\frac{1}{N}\\,x[-k].'},
{t:'p', text:'O trem de impulsos com $N=8$ é o exemplo. Pelo Exemplo 6.9, seus coeficientes são todos $a_k=1/8=0.125$. Lida como sequência, a constante $1/8$ tem como coeficientes o próprio trem, multiplicado por $1/8$. Do mesmo modo, $x[n]=1$ com $N=4$ tem $a_0=1$ e $a_1=a_2=a_3=0$; a sequência $a[n]$ é então uma amostra unitária a cada quatro índices, cujos coeficientes são $\\frac14x[-k]=\\frac14$ para todo $k$.'},
{t:'p', text:'<b>A transformada como série de Fourier.</b> $X(e^{j\\omega})$ é uma função periódica, de período $2\\pi$, da variável contínua $\\omega$. Na soma de análise, faça $k=-n$. Quando $n$ percorre todos os inteiros, $k$ também percorre:'},
{t:'eq', tex:'X(e^{j\\omega})=\\sum_{n}x[n]\\,e^{-j\\omega n}=\\sum_{k}x[-k]\\,e^{jk\\omega}.'},
{t:'p', text:'Esta é uma série de Fourier de tempo contínuo na variável $\\omega$, com período $2\\pi$, frequência fundamental 1 e coeficientes $a_k=x[-k]$: o espectro de uma sequência é um sinal periódico cujos coeficientes da série são a própria sequência, refletida. Como verificação, tome a onda quadrada em $\\omega$, de período $2\\pi$, igual a 1 para $|\\omega|\\le\\pi/2$ e zero no resto do período. Seus coeficientes vêm da integral de análise sobre um período. A função é nula fora de $|\\omega|\\le\\pi/2$, então os limites se reduzem, e para $k\\neq0$ a primitiva de $e^{-jk\\omega}$ é $e^{-jk\\omega}/(-jk)$:'},
{t:'eq', tex:'\\begin{aligned}a_k&=\\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi}X(e^{j\\omega})e^{-jk\\omega}\\,\\d\\omega=\\frac{1}{2\\pi}\\int_{-\\pi/2}^{\\pi/2}e^{-jk\\omega}\\,\\d\\omega=\\frac{1}{2\\pi}\\biggl[\\frac{e^{-jk\\omega}}{-jk}\\biggr]_{-\\pi/2}^{\\pi/2}\\\\&=\\frac{1}{2\\pi}\\cdot\\frac{e^{jk\\pi/2}-e^{-jk\\pi/2}}{jk}=\\frac{1}{2\\pi}\\cdot\\frac{2j\\sin(k\\pi/2)}{jk}=\\frac{\\sin(k\\pi/2)}{k\\pi}.\\end{aligned}'},
{t:'p', text:'A quarta igualdade inverte a ordem dos dois termos dos limites para absorver o sinal de menos, e a quinta usa $e^{j\\theta}-e^{-j\\theta}=2j\\sin\\theta$. Em $k=0$, o integrando é 1, logo $a_0=\\frac{1}{2\\pi}\\cdot\\pi=\\tfrac12$. A lista é $0.5$, $1/\\pi=0.3183$, $0$, $-1/(3\\pi)=-0.1061$ para $k=0,1,2,3$. A transformada inversa da mesma faixa é o Exemplo 6.6 com $W=\\pi/2$: $x[n]=\\sin(\\pi n/2)/(\\pi n)$ com $x[0]=\\tfrac12$, a mesma lista de números. Assim, $a_k=x[-k]$, e como este $x$ é par, também $a_k=x[k]$. Do mesmo modo, $X(e^{j\\omega})=3e^{-j2\\omega}$ corresponde a $x[n]=3\\delta[n-2]$, e seu único coeficiente da série não nulo é $a_{-2}=x[2]=3$.'},

/* ================================================================ 6.5 */
{t:'h2', num:'6.5', text:'Convolução e multiplicação'},
{t:'eqbox', cap:'Convolução',
 tex:['y[n]=x[n]*h[n]\\;\\longleftrightarrow\\;Y(e^{j\\omega})=X(e^{j\\omega})H(e^{j\\omega})'],
 after:'Aqui $h$ é a resposta ao impulso de um sistema LIT e $H(e^{j\\omega})$ é sua resposta em frequência. Um sistema visto na frequência: uma soma de convolução vira um único produto em cada frequência.'},
{t:'p', text:'Para demonstrar, substitua a soma de convolução $y[n]=\\sum_k x[k]h[n-k]$ na soma de análise, troque a ordem das duas somas e mude o índice da soma interna com $m=n-k$. Para $k$ fixo, quando $n$ percorre todos os inteiros, $m$ também percorre:'},
{t:'eq', tex:'\\begin{aligned}Y(e^{j\\omega})&=\\sum_{n}\\Bigl[\\sum_{k}x[k]h[n-k]\\Bigr]e^{-j\\omega n}=\\sum_{k}x[k]\\sum_{n}h[n-k]e^{-j\\omega n}\\\\&=\\sum_{k}x[k]\\sum_{m}h[m]e^{-j\\omega(m+k)}=\\Bigl[\\sum_{k}x[k]e^{-j\\omega k}\\Bigr]\\Bigl[\\sum_{m}h[m]e^{-j\\omega m}\\Bigr]=X(e^{j\\omega})H(e^{j\\omega}).\\end{aligned}'},
{t:'p', text:'Na segunda linha, $e^{-j\\omega(m+k)}=e^{-j\\omega k}e^{-j\\omega m}$, e o fator $e^{-j\\omega k}$ não depende de $m$, então passa para a soma externa. A troca das somas é permitida quando as duas sequências são absolutamente somáveis. $X$ e $H$ se repetem a cada $2\\pi$, então $Y$ também: se $X(e^{j\\pi/2})=2$ e $H(e^{j\\pi/2})=0.4$, então $Y(e^{j5\\pi/2})=Y(e^{j\\pi/2})=0.8$.'},
{t:'p', text:'Um produto de números complexos multiplica os módulos e soma os ângulos, então a propriedade dá duas afirmações separadas:'},
{t:'eq', tex:'|Y(e^{j\\omega})|=|X(e^{j\\omega})|\\,|H(e^{j\\omega})|,\\qquad \\angle Y(e^{j\\omega})=\\angle X(e^{j\\omega})+\\angle H(e^{j\\omega}).'},
{t:'box', kind:'err', hd:'Sem barras em volta de uma equação',
 html:'Escrever $|Y=XH|$ coloca barras de módulo em volta de uma equação, o que não é uma operação sobre coisa alguma. Escreva separadamente a linha da magnitude e a linha da fase, e declare os dois pares $x\\leftrightarrow X$ e $h\\leftrightarrow H$ antes da conclusão.'},
{t:'ex', hd:'Exemplo 6.13 — convolução de duas exponenciais', rows:[
 ['Dados','$x[n]=a^{n}u[n]$ e $h[n]=b^{n}u[n]$, com $|a|<1$, $|b|<1$ e $a\\neq b$.'],
 ['Pedido','$y[n]=x[n]*h[n]$.'],
 ['Método','Use a propriedade da convolução, porque a saída pedida é uma convolução no tempo. Multiplique as transformadas e depois use frações parciais para que cada termo corresponda ao par da exponencial unilateral. Escreva $z=e^{-j\\omega}$ como uma variável algébrica. Então $Y=1/((1-az)(1-bz))$ é uma função racional de $z$, e fazer $z=1/a$ é só álgebra em $z$, não uma afirmação de que $e^{-j\\omega}$ assume esse valor.'],
 ['Solução','Pelo Exemplo 6.3, $X=1/(1-az)$ e $H=1/(1-bz)$ com $z=e^{-j\\omega}$, então a propriedade da convolução dá $$Y=X\\,H=\\frac{1}{(1-az)(1-bz)}=\\frac{A}{1-az}+\\frac{B}{1-bz}.$$ Encobrimento: para encontrar $A$, cubra o fator $(1-az)$ e calcule o resto em $z=1/a$, o valor que anula esse fator. Para encontrar $B$, cubra $(1-bz)$ e calcule em $z=1/b$: $$\\begin{gathered}A=\\frac{1}{1-bz}\\bigg|_{z=1/a}=\\frac{1}{1-b/a}=\\frac{a}{a-b},\\\\[3pt]B=\\frac{1}{1-az}\\bigg|_{z=1/b}=\\frac{1}{1-a/b}=\\frac{b}{b-a}=-\\frac{b}{a-b}.\\end{gathered}$$ Verifique recombinando: $A(1-bz)+B(1-az)=\\frac{a-abz-b+abz}{a-b}=1$, como exigido. Cada fração é o par da exponencial unilateral, então, invertendo termo a termo: $$y[n]=A\\,a^{n}u[n]+B\\,b^{n}u[n]=\\frac{a\\cdot a^{n}-b\\cdot b^{n}}{a-b}\\,u[n]=\\frac{1}{a-b}\\left[a^{\\,n+1}-b^{\\,n+1}\\right]u[n].$$'],
 ['Condição','Os dois coeficientes dividem por $a-b$, então o caminho exige $a\\neq b$. Em $a=b$, os dois fatores são iguais, e a Seção 6.6 deduz o par que substitui esta expansão.'],
 ['Verificação','$a=\\tfrac12$, $b=\\tfrac14$: $a-b=\\tfrac14$, logo $y[n]=4\\bigl[(\\tfrac12)^{n+1}-(\\tfrac14)^{n+1}\\bigr]u[n]$, o que dá $y[0]=4(\\tfrac12-\\tfrac14)=1$, $y[1]=4(\\tfrac14-\\tfrac1{16})=0.75$, $y[2]=4(\\tfrac18-\\tfrac1{64})=0.4375$, $y[3]=4(\\tfrac1{16}-\\tfrac1{256})=0.234375$. A convolução direta dá $y[0]=x[0]h[0]=1$ e $y[1]=x[0]h[1]+x[1]h[0]=\\tfrac14+\\tfrac12=0.75$. O primeiro valor deve ser $x[0]h[0]=1$ para quaisquer duas sequências desse tipo. A magnitude $|Y|=|X|\\,|H|$ é máxima em $\\omega=0$, onde $e^{-j\\omega}=1$: $\\frac{1}{1-\\frac12}\\cdot\\frac{1}{1-\\frac14}=2\\cdot\\frac43=\\frac83=2.6667$. Ela é mínima em $\\omega=\\pi$, onde $e^{-j\\pi}=-1$: $\\frac{1}{1+\\frac12}\\cdot\\frac{1}{1+\\frac14}=\\frac23\\cdot\\frac45=\\frac{8}{15}=0.5333$.'],
 ['Leitura','Toda exponencial unilateral carrega o seu $u[n]$. Sem o degrau, $(\\tfrac12)^{n}$ fica definida também para $n$ negativo, cresce sem limite quando $n\\to-\\infty$ e não tem transformada.']
]},

{t:'ex', hd:'Exemplo 6.14 — uma cascata de filtros passa-baixas ideais', rows:[
 ['Dados','$H_1$ é passa-baixas ideal com frequência de corte $\\pi/2$ e $H_2$ é passa-baixas ideal com frequência de corte $\\pi/4$, em cascata, com entrada $x[n]=\\delta[n]$.'],
 ['Pedido','A resposta em frequência total $H$ e a saída $y[n]$.'],
 ['Método','Uma cascata convolui as respostas ao impulso, então as respostas em frequência se multiplicam. Multiplique as duas faixas e depois inverta o produto com o Exemplo 6.6. Cada faixa vale 1 para $|\\omega|\\le W$ e 0 para $W<|\\omega|\\le\\pi$: a borda da faixa pertence a um só ramo.'],
 ['Solução','O produto vale 1 onde os dois fatores valem 1, isto é, em $|\\omega|\\le\\pi/4$, e 0 no resto do período: $$H(e^{j\\omega})=H_1H_2=\\begin{cases}1,&|\\omega|\\le\\pi/4\\\\0,&\\pi/4<|\\omega|\\le\\pi.\\end{cases}$$ A entrada $\\delta[n]$ tem $X=1$, logo $Y=H$, e o Exemplo 6.6 com $W=\\pi/4$ dá $$y[n]=\\frac{\\sin(\\pi n/4)}{\\pi n},\\qquad y[0]=\\frac{\\pi/4}{\\pi}=\\frac14.$$'],
 ['Verificação','$y[0]=\\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi}H\\,\\d\\omega=\\frac{\\pi/2}{2\\pi}=\\frac14$, a largura da faixa, $\\pi/2$, dividida por $2\\pi$. O produto é comutativo, então a ordem dos filtros não importa; a cascata mantém só a faixa que os dois filtros deixam passar.']
]},
{t:'ex', hd:'Exemplo 6.15 — um espectro em degraus através de um filtro', rows:[
 ['Dados','$X(e^{j\\omega})=2$ para $|\\omega|\\le\\pi/4$, 1 para $\\pi/4<|\\omega|\\le3\\pi/4$ e 0 para $3\\pi/4<|\\omega|\\le\\pi$; $H$ é passa-baixas ideal com frequência de corte $\\pi/2$.'],
 ['Pedido','$Y(e^{j\\omega})$ e $y[n]$.'],
 ['Método','Um sistema LIT dá $Y=XH$. Multiplique os dois espectros frequência a frequência e depois escreva o resultado como uma soma de faixas passa-baixas ideais, para que o Exemplo 6.6 inverta cada uma.'],
 ['Solução','$H$ vale 1 para $|\\omega|\\le\\pi/2$ e 0 para $\\pi/2<|\\omega|\\le\\pi$. Multiplicando faixa a faixa: para $|\\omega|\\le\\pi/4$, $Y=2\\cdot1=2$; para $\\pi/4<|\\omega|\\le\\pi/2$, $Y=1\\cdot1=1$; para $\\pi/2<|\\omega|\\le\\pi$, $Y=X\\cdot0=0$. Agora escreva $Y$ como duas faixas ideais empilhadas, $Y=Y_1+Y_2$, com $Y_1=1$ em $|\\omega|\\le\\pi/2$ e $Y_2=1$ em $|\\omega|\\le\\pi/4$. As duas somam 2 na faixa interna e 1 na faixa externa, como exigido. Pela linearidade e pelo Exemplo 6.6 com $W=\\pi/2$ e $W=\\pi/4$: $$\\begin{aligned}y[n]&=\\frac{1}{2\\pi}\\int_{-\\pi/2}^{\\pi/2}e^{j\\omega n}\\d\\omega+\\frac{1}{2\\pi}\\int_{-\\pi/4}^{\\pi/4}e^{j\\omega n}\\d\\omega\\\\&=\\frac{\\sin(\\pi n/2)}{\\pi n}+\\frac{\\sin(\\pi n/4)}{\\pi n},\\end{aligned}$$ com $y[0]=\\frac{\\pi/2}{\\pi}+\\frac{\\pi/4}{\\pi}=\\tfrac12+\\tfrac14=\\tfrac34$.'],
 ['Verificação','$y[0]$ deve ser a área de um período de $Y$ dividida por $2\\pi$. Essa área é $2\\cdot\\frac{\\pi}{2}+1\\cdot\\frac{\\pi}{2}=\\frac{3\\pi}{2}$ (altura 2 sobre uma faixa de largura $\\pi/2$, altura 1 sobre duas faixas de largura $\\pi/4$), e $\\frac{3\\pi}{2}/2\\pi=\\frac34$.']
]},

{t:'h3', text:'A multiplicação é uma convolução periódica'},
{t:'eqbox', cap:'Multiplicação',
 tex:['z[n]=x[n]y[n]\\;\\longleftrightarrow\\;Z(e^{j\\omega})=\\frac{1}{2\\pi}\\int_{2\\pi}X(e^{j\\theta})\\,Y\\bigl(e^{j(\\omega-\\theta)}\\bigr)\\,\\d\\theta'],
 after:'A integral percorre um período, e os dois fatores são periódicos de período $2\\pi$. Essa operação é uma <b>convolução periódica</b>. Uma integral sobre todo $\\theta$ contaria a mesma sobreposição uma vez em cada período e divergiria.'},
{t:'p', text:'Para demonstrar, substitua o produto na soma de análise e troque $x[n]$ por sua integral de síntese, com $\\theta$ como variável de integração, para que ela não seja confundida com $\\omega$. Depois troque a soma e a integral e combine as exponenciais, $e^{j\\theta n}e^{-j\\omega n}=e^{-j(\\omega-\\theta)n}$:'},
{t:'eq', tex:'\\begin{aligned}Z(e^{j\\omega})&=\\sum_{n}x[n]y[n]e^{-j\\omega n}=\\sum_{n}\\left[\\frac{1}{2\\pi}\\int_{2\\pi}X(e^{j\\theta})e^{j\\theta n}\\,\\d\\theta\\right]y[n]e^{-j\\omega n}\\\\&=\\frac{1}{2\\pi}\\int_{2\\pi}X(e^{j\\theta})\\Bigl[\\sum_{n}y[n]e^{-j(\\omega-\\theta)n}\\Bigr]\\d\\theta=\\frac{1}{2\\pi}\\int_{2\\pi}X(e^{j\\theta})\\,Y\\bigl(e^{j(\\omega-\\theta)}\\bigr)\\,\\d\\theta.\\end{aligned}'},
{t:'p', text:'O colchete é a soma de análise de $y$ na frequência $\\omega-\\theta$. Leia a fórmula uma frequência de cada vez: para um $\\omega$ escolhido, deslize $Y$ até que fique centrado em $\\omega$, multiplique-o por $X$ ao longo de um período e divida a área do produto por $2\\pi$. Isso é um valor de $Z$. Deslocar $\\omega$ de $2\\pi$ desloca $Y$ de um período inteiro, então a sobreposição não muda:'},
{t:'eq', tex:'Z\\bigl(e^{j(\\omega+2\\pi)}\\bigr)=\\frac{1}{2\\pi}\\int_{2\\pi}X(e^{j\\theta})Y\\bigl(e^{j(\\omega-\\theta+2\\pi)}\\bigr)\\d\\theta=\\frac{1}{2\\pi}\\int_{2\\pi}X(e^{j\\theta})Y\\bigl(e^{j(\\omega-\\theta)}\\bigr)\\d\\theta=Z(e^{j\\omega}).'},
{t:'p', text:'Em $\\omega=0$, a equação de síntese dá uma verificação rápida: $\\frac{1}{2\\pi}\\int_{2\\pi}Z(e^{j\\omega})\\,\\d\\omega=z[0]=x[0]\\,y[0]$. Se $x[0]=2$ e $y[0]=0.5$, essa integral vale 1.'},
{t:'ex', hd:'Exemplo 6.16 — sobreposição espectral na borda de uma faixa', rows:[
 ['Dados','$x[n]=\\dfrac{\\sin(3\\pi n/4)}{\\pi n}$ e $y[n]=\\dfrac{\\sin(\\pi n/2)}{\\pi n}$. Pelo Exemplo 6.6, estas são faixas de altura 1 com meias larguras $3\\pi/4$ e $\\pi/2$, repetidas a cada $2\\pi$.'],
 ['Pedido','$Z(e^{j\\omega})$ para $z[n]=x[n]y[n]$.'],
 ['Método','Primeiro faça a convolução das duas faixas como funções na reta. Depois some as cópias centradas em múltiplos de $2\\pi$ que alcançam o período, porque a convolução periódica as conta.'],
 ['Solução','O integrando $X(\\theta)Y(\\omega-\\theta)$ vale 1 onde os dois fatores valem 1 e 0 nos demais pontos, então a integral é o comprimento da sobreposição de $|\\theta|\\le3\\pi/4$ com $\\omega-\\pi/2\\le\\theta\\le\\omega+\\pi/2$. Para $|\\omega|\\le\\pi/4$, o segundo intervalo está dentro do primeiro, então a sobreposição é sua largura inteira $\\pi$ e o valor é $\\frac{1}{2\\pi}\\cdot\\pi=\\frac12$. Para $\\pi/4\\le|\\omega|\\le5\\pi/4$, a sobreposição vai de $|\\omega|-\\pi/2$ a $3\\pi/4$, com comprimento $5\\pi/4-|\\omega|$, então o valor é $(5\\pi/4-|\\omega|)/(2\\pi)$, que cai a zero em $|\\omega|=5\\pi/4$. O resultado na reta é um trapézio de altura $\\frac12$, plano em $|\\omega|\\le\\pi/4$. Como $5\\pi/4>\\pi$, ele vai além de um período, e perto de $\\omega=\\pm\\pi$ a cópia centrada em $\\pm2\\pi$ se sobrepõe a ele. Os valores se somam: $$\\begin{gathered}Z(e^{j0})=\\tfrac12,\\qquad Z(e^{j3\\pi/4})=\\frac{5\\pi/4-3\\pi/4}{2\\pi}=\\tfrac14,\\\\[3pt] Z(e^{j\\pi})=\\underbrace{\\frac{5\\pi/4-\\pi}{2\\pi}}_{\\text{própria cópia}}+\\underbrace{\\frac{5\\pi/4-\\pi}{2\\pi}}_{\\text{cópia seguinte}}=\\tfrac18+\\tfrac18=\\tfrac14.\\end{gathered}$$ A cópia centrada em $2\\pi$ está à mesma distância $\\pi$ de $\\omega=\\pi$ que a própria cópia, então dá o mesmo $\\tfrac18$. Entre $3\\pi/4$ e $\\pi$, uma cópia cai enquanto a outra sobe, então $Z$ cai em linha reta de $\\frac12$ em $\\pi/4$ até $\\frac14$ em $3\\pi/4$ e depois fica em $\\frac14$ ao longo de $\\pm\\pi$.'],
 ['Verificação','Pelo Exemplo 6.6, $x[0]=\\frac{3\\pi/4}{\\pi}=\\tfrac34$ e $y[0]=\\frac{\\pi/2}{\\pi}=\\tfrac12$, logo $z[0]=\\tfrac38=0.375$. No lado da frequência, um período de $Z$ reúne toda a área de um trapézio, porque as partes que passam de $\\pm\\pi$ são exatamente as partes que as cópias trazem para dentro. Essa área é a altura $\\tfrac12$ vezes a média da largura do topo, $\\pi/2$, e da largura da base, $5\\pi/2$: $\\tfrac12\\cdot\\tfrac{3\\pi}{2}=\\tfrac{3\\pi}{4}$, e $\\frac{3\\pi/4}{2\\pi}=\\tfrac38$, como exigido.']
]},
{t:'figrow', n:2, items:[
 {svg:()=>{const a=wax({w:640,h:220,yr:[-0.16,0.78],xlabel:'\\omega',ylabel:'Z(e^{j\\omega})',
    xticksOverride:wTicks(-3*PI,3*PI,PI/2),yticksOverride:[0,0.125,0.25,0.5],ytickfmt:v=>v.toFixed(4)});
   for(let k=-2;k<=2;k++) a.curve(w=>rectConv(w-2*PI*k,3*PI/4,PI/2),{color:C.muted,n:4000,width:1.2,dash:'4 5'});
   a.curve(w=>perConv(w,3*PI/4,PI/2),{color:C.out,n:6000}); mark(a,0.665); return a.svg();},
  cap:'Os trapézios tracejados são as cópias; a curva contínua é a soma deles. Em $\\omega=\\pi$, o valor dobra de $0.125$ para $0.25$.'},
 {svg:()=>{const a=wax({w:640,h:220,yr:[-0.16,0.78],xlabel:'\\omega',ylabel:'Z(e^{j\\omega})',
    xticksOverride:wTicks(-3*PI,3*PI,PI/2),yticksOverride:[0,0.25,0.5],ytickfmt:v=>v.toFixed(4)});
   a.curve(w=>perConv(w,PI/2,PI/2),{color:C.mid,n:6000}); mark(a,0.665); return a.svg();},
  cap:'Duas faixas iguais de meia largura $\\pi/2$: cada cópia é um triângulo de pico $\\tfrac12$ que termina exatamente em $\\pm\\pi$, então as cópias não se sobrepõem.'}
]},
{t:'p', text:'Quando as cópias se sobrepõem? Na reta, a convolução de duas faixas de meias larguras $W_X$ e $W_Y$ é não nula para $|\\omega|<W_X+W_Y.$ As cópias estão centradas a $2\\pi$ umas das outras, então duas vizinhas se encontram exatamente quando cada uma passa do ponto médio entre elas:'},
{t:'eq', tex:'\\text{as cópias se sobrepõem}\\iff W_X+W_Y>\\pi.'},
{t:'p', text:'Se cada cópia termina dentro do seu próprio período, a convolução periódica e a convolução usual dão os mesmos valores nesse período. Faixas de meias larguras $\\pi/4$ e $\\pi/2$ alcançam só $3\\pi/4<\\pi$, então suas cópias ficam separadas; faixas de $3\\pi/4$ e $\\pi/2$ alcançam $5\\pi/4>\\pi$ e se sobrepõem, como no Exemplo 6.16. Se $Y$ é estreitada para meia largura $\\pi/4$ enquanto $X$ mantém $3\\pi/4$, então em $\\omega=0$ a faixa de $Y$ fica dentro de $X$, a sobreposição tem largura $\\pi/2$ e $Z(e^{j0})=\\frac{\\pi/2}{2\\pi}=\\tfrac14$.'},
{t:'box', kind:'warn', hd:'Esta sobreposição não é aliasing',
 html:'Esta sobreposição ocorre entre cópias de um espectro periódico, e pode acontecer em qualquer produto de sequências. O Capítulo 7 estuda uma sobreposição diferente, entre cópias produzidas pela amostragem. Só a sobreposição da amostragem se chama aliasing.'},

{t:'ex', hd:'Exemplo 6.17 — multiplicação por um cosseno', rows:[
 ['Dados','$X(e^{j\\omega})=1$ para $|\\omega|\\le\\pi/4$ e 0 para $\\pi/4<|\\omega|\\le\\pi$, repetido a cada $2\\pi$, e $y[n]=\\cos(\\omega_0n)$ com $\\omega_0=\\pi/3$.'],
 ['Pedido','$Z(e^{j\\omega})$ para $z[n]=x[n]y[n]$, as bordas das bandas e a faixa de $\\omega_0$ para a qual as bandas ficam separadas.'],
 ['Método','Escreva $Y$ como seu trem de impulsos, $\\pi\\sum_l[\\delta(\\omega-\\omega_0-2\\pi l)+\\delta(\\omega+\\omega_0-2\\pi l)]$. A convolução periódica integra sobre um período, então escolher $-\\pi<\\theta\\le\\pi$ deixa apenas os dois impulsos com $l=0$, em $\\theta=\\pm\\pi/3$. Cada impulso coloca uma cópia de $X$.'],
 ['Solução','A convolução periódica é comutativa, então coloque o trem de impulsos primeiro na propriedade da multiplicação e integre sobre $-\\pi<\\theta\\le\\pi$. A propriedade de peneiramento avalia $X$ nas posições dos dois impulsos: $$\\begin{aligned}Z(e^{j\\omega})&=\\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi}Y(e^{j\\theta})\\,X\\bigl(e^{j(\\omega-\\theta)}\\bigr)\\d\\theta\\\\&=\\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi}\\pi\\bigl[\\delta(\\theta-\\omega_0)+\\delta(\\theta+\\omega_0)\\bigr]X\\bigl(e^{j(\\omega-\\theta)}\\bigr)\\d\\theta\\\\&=\\frac{\\pi}{2\\pi}\\Bigl[X\\bigl(e^{j(\\omega-\\omega_0)}\\bigr)+X\\bigl(e^{j(\\omega+\\omega_0)}\\bigr)\\Bigr]\\\\&=\\tfrac12X\\bigl(e^{j(\\omega-\\omega_0)}\\bigr)+\\tfrac12X\\bigl(e^{j(\\omega+\\omega_0)}\\bigr).\\end{aligned}$$ A altura $\\tfrac12$ de cada cópia vem de $\\frac{1}{2\\pi}\\cdot\\pi$. A banda superior vai de $\\frac{\\pi}{3}-\\frac{\\pi}{4}=\\frac{\\pi}{12}$ a $\\frac{\\pi}{3}+\\frac{\\pi}{4}=\\frac{7\\pi}{12}$, e a cópia espelhada cobre $-7\\pi/12\\le\\omega\\le-\\pi/12$.'],
 ['Faixa','A banda superior é $[\\omega_0-\\pi/4,\\ \\omega_0+\\pi/4]$ e sua espelhada é $[-\\omega_0-\\pi/4,\\ -\\omega_0+\\pi/4]$. Elas ficam separadas em $\\omega=0$ quando $\\omega_0-\\pi/4\\ge-\\omega_0+\\pi/4$, isto é, $\\omega_0\\ge\\pi/4$. A cópia espelhada do período seguinte é centrada em $2\\pi-\\omega_0$, então começa em $2\\pi-\\omega_0-\\pi/4$. Ela não toca a banda superior quando $2\\pi-\\omega_0-\\pi/4\\ge\\omega_0+\\pi/4$, isto é, $\\omega_0\\le3\\pi/4$. Logo, as bandas ficam separadas para $\\pi/4\\le\\omega_0\\le3\\pi/4$. Um $\\omega_0$ menor faz com que se sobreponham em $\\omega=0$; um maior, em $\\omega=\\pm\\pi$.'],
 ['Verificação','$z[0]=x[0]\\cos0=\\frac{\\pi/4}{\\pi}\\cdot1=\\tfrac14$. A partir de $Z$: duas bandas de altura $\\tfrac12$ e largura $\\tfrac{\\pi}{2}$ têm área $\\tfrac{\\pi}{2}$ por período, e $\\frac{\\pi/2}{2\\pi}=\\tfrac14$.']
]},

{t:'h3', text:'Um cosseno visto através de uma janela'},
{t:'p', text:'Um registro medido é sempre finito. Guarde $L$ amostras de um cosseno: $x[n]=\\cos(\\omega_0n)\\,w[n]$, onde $w[n]=1$ para $0\\le n\\le L-1$ é a janela retangular da Seção 6.1, com transformada $W(e^{j\\omega})$. Pela relação de Euler, $x[n]=\\tfrac12e^{j\\omega_0n}w[n]+\\tfrac12e^{-j\\omega_0n}w[n]$, e a propriedade de deslocamento na frequência leva $W$ para $\\pm\\omega_0$:'},
{t:'eq', tex:'X(e^{j\\omega})=\\tfrac12\\,W\\bigl(e^{j(\\omega-\\omega_0)}\\bigr)+\\tfrac12\\,W\\bigl(e^{j(\\omega+\\omega_0)}\\bigr),\\qquad |W(e^{j\\omega})|=\\left|\\frac{\\sin(\\omega L/2)}{\\sin(\\omega/2)}\\right|.'},
{t:'p', text:'A propriedade da multiplicação dá o mesmo resultado, porque os impulsos do cosseno, de peso $\\pi$, extraem por peneiramento duas cópias de $W$ de altura $\\frac{1}{2\\pi}\\cdot\\pi=\\frac12$. O cosseno sem fim tem duas raias em $\\pm\\omega_0$. A parte guardada tem, em vez delas, duas cópias de $W$. Cada raia se torna um lóbulo principal, cujos primeiros zeros ficam a $\\pm2\\pi/L$ de seu centro, logo ele tem largura $4\\pi/L$. Os lóbulos laterais de $W$ espalham um pouco do cosseno por todas as outras frequências. Esse espalhamento é chamado <b>vazamento espectral</b>. O lóbulo principal tem largura $\\pi/4$ para $L=16$ e metade disso, $\\pi/8$, para $L=32$. Perto de seu centro, cada cópia tem altura $\\frac12L$, então $\\frac{2}{L}|X|$ fica próximo de 1 em $\\pm\\omega_0$ quando as cópias estão bem separadas.'},
{t:'fig', svg:()=>{const L=16, w0=PI/4, x=D(n=>Math.cos(w0*n),0,L-1).map(p=>p[1]);
  const a=wax({h:220,yr:[-0.1,1.45],xlabel:'\\omega',ylabel:'\\tfrac{2}{L}\\,|X(e^{j\\omega})|',yticksOverride:[0,0.5,1],ytickfmt:v=>String(v),pad:{l:70,r:26,t:30,b:38}});
  for(let k=-1;k<=1;k++) for(const s of [1,-1]) a.poly([[s*w0+2*PI*k,0],[s*w0+2*PI*k,1.15]],{color:C.in,width:1,dash:'3 4'});
  a.curve(w=>2/L*mag(x,w),{color:C.out,n:4000}); mark(a,1.3); return a.svg();},
 cap:'$\\cos(\\pi n/4)$ guardado por $L=16$ amostras. As linhas tracejadas marcam $\\pm\\pi/4$ e suas cópias, onde o cosseno sem fim tem seus impulsos. Cada raia virou um lóbulo principal de largura $\\pi/4$, com lóbulos laterais ao seu redor.'},
{t:'p', text:'Uma janela mais suave troca largura por vazamento. A <b>janela de Hann</b> é $w[n]=\\sin^{2}(\\pi n/L)$ para $0\\le n\\le L-1$ e 0 nos demais pontos. Por $\\sin^{2}\\theta=\\tfrac12(1-\\cos2\\theta)$, ela é igual a $\\tfrac12-\\tfrac12\\cos(2\\pi n/L)$ na janela, ou seja, a janela retangular multiplicada por uma constante mais um cosseno. Os mesmos passos de Euler e de deslocamento na frequência, com $\\omega_0=2\\pi/L$, dão'},
{t:'eq', tex:'W_{\\text{H}}(e^{j\\omega})=\\tfrac12W(e^{j\\omega})-\\tfrac14W\\bigl(e^{j(\\omega-2\\pi/L)}\\bigr)-\\tfrac14W\\bigl(e^{j(\\omega+2\\pi/L)}\\bigr).'},
{t:'p', text:'$W$ é zero em todo múltiplo não nulo de $2\\pi/L$ dentro do período. Em $\\omega=2\\pi/L$, os três termos são $\\tfrac12W$ em $2\\pi/L$, que é zero, $-\\tfrac14W$ em $0$, que é $-\\tfrac14L$, e $-\\tfrac14W$ em $4\\pi/L$, que é zero. Logo $|W_{\\text{H}}|=L/4$ ali: a janela de Hann não tem zero em $2\\pi/L$. Em $\\omega=4\\pi/L$, os três argumentos são $4\\pi/L$, $2\\pi/L$ e $6\\pi/L$, todos zeros de $W$, logo $W_{\\text{H}}=0$. O primeiro zero se desloca para $4\\pi/L$ e o lóbulo principal dobra para $8\\pi/L$. Em troca, as três cópias deslocadas se cancelam parcialmente fora do lóbulo principal, e o maior lóbulo lateral cai de cerca de $-13$ dB, na janela retangular, para cerca de $-31$ dB, na janela de Hann, medidos em relação ao pico.'},
{t:'figrow', n:2, items:[
 {svg:()=>{const L=32, xr=n=>Math.cos(PI*n/4)+0.01*Math.cos(21*PI*n/32);
   const x=D(n=>xr(n),0,L-1).map(p=>p[1]); let pk=0; for(let i=0;i<=400;i++) pk=Math.max(pk,mag(x,PI/4+(i-200)*PI/6400));
   const dB=w=>Math.max(20*Math.log10(Math.max(mag(x,w)/pk,1e-12)),-100)+100;
   const a=P.Axes({w:640,h:230,xr:[-2.2*PI,2.2*PI],yr:[-4,114],yticksLeft:true,xlabel:'\\omega',ylabel:'|X(e^{j\\omega})|\\;(\\text{dB})',
     pad:{l:62,r:26,t:30,b:38},xticksOverride:wTicks(-2*PI,2*PI,PI),xtickfmt:piTick,yticksOverride:[20,40,60,80,100],ytickfmt:v=>String(v-100)});
   mark(a,108); a.curve(dB,{color:C.out,n:5200,width:1.6});
   a.poly([[21*PI/32,0],[21*PI/32,87]],{color:C.muted,width:1,dash:'3 4'}); return a.svg();},
  cap:'Janela retangular, $L=32$. O cosseno fraco, na linha tracejada $21\\pi/32$, fica abaixo dos lóbulos laterais do cosseno forte.'},
 {svg:()=>{const L=32, xr=n=>Math.cos(PI*n/4)+0.01*Math.cos(21*PI*n/32);
   const x=D(n=>xr(n)*hann(n,L),0,L-1).map(p=>p[1]); let pk=0; for(let i=0;i<=400;i++) pk=Math.max(pk,mag(x,PI/4+(i-200)*PI/6400));
   const dB=w=>Math.max(20*Math.log10(Math.max(mag(x,w)/pk,1e-12)),-100)+100;
   const a=P.Axes({w:640,h:230,xr:[-2.2*PI,2.2*PI],yr:[-4,114],yticksLeft:true,xlabel:'\\omega',ylabel:'|X(e^{j\\omega})|\\;(\\text{dB})',
     pad:{l:62,r:26,t:30,b:38},xticksOverride:wTicks(-2*PI,2*PI,PI),xtickfmt:piTick,yticksOverride:[20,40,60,80,100],ytickfmt:v=>String(v-100)});
   mark(a,108); a.curve(dB,{color:C.out,n:5200,width:1.6});
   a.poly([[21*PI/32,0],[21*PI/32,87]],{color:C.muted,width:1,dash:'3 4'}); return a.svg();},
  cap:'Janela de Hann, $L=32$. Os lóbulos principais são mais largos, os lóbulos laterais são muito mais baixos, e o cosseno fraco aparece como um pico próprio.'}
]},
{t:'p', text:'As figuras usam $x[n]=\\cos(\\pi n/4)+0.01\\cos(21\\pi n/32)$ guardado por $L=32$ amostras, em dB em relação ao pico forte. O segundo cosseno é $20\\log_{10}0.01=-40$ dB mais fraco que o primeiro. Com a janela retangular, os lóbulos laterais do cosseno forte perto de $\\omega_2=21\\pi/32$ ficam em torno de $-21$ dB, muito acima de $-40$ dB, e escondem o pico fraco. Ali, os lóbulos laterais da janela de Hann são muito mais baixos, e o cosseno fraco aparece. Se o cosseno fraco ficar ainda dez vezes mais fraco, $-60$ dB, os lóbulos laterais da janela de Hann perto de $\\omega_2$, em cerca de $-54$ dB, o escondem de novo.'},

{t:'h3', text:'Espectro ao longo do tempo'},
{t:'p', text:'Uma sequência longa cujo conteúdo muda, como música ou fala, é mais bem descrita por uma sequência de espectros do que por um só. Deslize uma janela de $L$ amostras ao longo da sequência e tome a transformada de cada trecho:'},
{t:'eq', tex:'X_m(e^{j\\omega})=\\sum_{n=m}^{m+L-1}x[n]\\,w[n-m]\\,e^{-j\\omega n}.'},
{t:'p', text:'Esta é a soma de análise do trecho janelado que começa em $n=m$. Desenhar $|X_m(e^{j\\omega})|$ como uma coluna de cores para cada início $m$, lado a lado, dá um <b>espectrograma</b>: o tempo corre para a direita e a frequência para cima. Para $x$ real, $|X_m|$ é par em $\\omega$ e se repete a cada $2\\pi$, então $0\\le\\omega\\le\\pi$ basta; este é o único tipo de figura do capítulo desenhado sobre menos de um período. A janela impõe um compromisso. Uma janela de Hann com $L=32$ tem um lóbulo principal de largura $8\\pi/32=\\pi/4$. Com $L=64$, o lóbulo principal é $\\pi/8$ e as bandas são mais estreitas, mas cada janela abrange uma mudança de nota em mais colunas, então o mapa fica mais borrado no tempo.'},
{t:'fig', svg:()=>{const ROWS=48, ref=LS/4;
  const a=P.Axes({w:700,h:250,xr:[-4,NS+4],yr:[0,PI],xlabel:'n',ylabel:'\\omega',pad:{l:56,r:26,t:30,b:38},
    yticksOverride:[0,PI/4,PI/2,3*PI/4,PI],ytickfmt:piTick,xtarget:8,grid:false});
  const cells=[];
  for(let m=0;m<=NS-LS;m+=HOP){ const x=[]; for(let i=0;i<LS;i++) x.push(tones(m+i)*hann(i,LS));
    const c=m+LS/2, xa=a.sx(c-HOP/2), xb=a.sx(c+HOP/2);
    for(let r=0;r<ROWS;r++){ const d=20*Math.log10(Math.max(mag(x,(r+0.5)*PI/ROWS,m)/ref,1e-9));
      const op=Math.max(0,Math.min(1,1+d/30)); if(op<=0.02) continue;
      const ya=a.sy((r+1)*PI/ROWS), yb=a.sy(r*PI/ROWS);
      cells.push(`<rect x="${xa.toFixed(2)}" y="${ya.toFixed(2)}" width="${(xb-xa).toFixed(2)}" height="${(yb-ya).toFixed(2)}" fill="${C.in}" fill-opacity="${op.toFixed(3)}"/>`); } }
  a.under('<g shape-rendering="crispEdges">'+cells.join('')+'</g>');
  for(let k=1;k<4;k++) a.vline(k*SEG-0.5,{color:C.muted,opacity:.55});
  return a.svg();},
 cap:'Espectrograma de quatro notas de 48 amostras, cada uma um par de tons: $0.15\\pi$ e $0.55\\pi$, depois $0.35\\pi$ e $0.80\\pi$, depois $0.15\\pi$ e $0.80\\pi$, depois $0.35\\pi$ e $0.55\\pi$. Janela de Hann, $L=32$, uma nova coluna a cada 8 amostras; cor mais forte indica magnitude maior, numa faixa de 30 dB. Cada nota aparece como duas bandas, e as colunas cuja janela abrange duas notas ficam borradas.'},

/* ================================================================ 6.6 */
{t:'h2', num:'6.6', text:'Equações de diferenças'},
{t:'p', text:'Aplique a transformada aos dois lados de uma equação de diferenças linear com coeficientes constantes. A linearidade age termo a termo, e a propriedade de deslocamento no tempo transforma cada $y[n-k]$ em $e^{-j\\omega k}Y(e^{j\\omega})$ e cada $x[n-k]$ em $e^{-j\\omega k}X(e^{j\\omega})$. As transformadas $Y$ e $X$ não dependem de $k$, então saem das somas:'},
{t:'eqbox', cap:'Resposta em frequência de uma equação de diferenças',
 tex:['\\sum_{k=0}^{N}a_k\\,y[n-k]=\\sum_{k=0}^{M}b_k\\,x[n-k]',
      'Y(e^{j\\omega})\\sum_{k=0}^{N}a_k e^{-j\\omega k}=X(e^{j\\omega})\\sum_{k=0}^{M}b_k e^{-j\\omega k}',
      'H(e^{j\\omega})=\\frac{Y(e^{j\\omega})}{X(e^{j\\omega})}=\\frac{\\sum_{k=0}^{M}b_k e^{-j\\omega k}}{\\sum_{k=0}^{N}a_k e^{-j\\omega k}}'],
 after:'A última linha divide os dois lados por $X(e^{j\\omega})$ e pela soma do denominador. $H$ é uma razão de polinômios em $e^{-j\\omega}$. A resposta ao impulso da recursão agora pode ser obtida sem executá-la: fatore o denominador, separe em frações parciais e inverta cada parcela com o par exponencial. $H(e^{j\\omega})$ existe apenas para um sistema estável, $\\sum_n|h[n]|<\\infty$; nos exemplos abaixo, todo fator tem $|a|<1$. Por exemplo, $y[n]-\\tfrac12y[n-1]=x[n]+x[n-1]$ tem $H(e^{j\\omega})=(1+e^{-j\\omega})/(1-\\tfrac12e^{-j\\omega})$, e em $\\omega=\\pi$, $e^{-j\\pi}=-1$ anula o numerador, logo $H(e^{j\\pi})=0$.'},
{t:'ex', hd:'Exemplo 6.18 — um sistema de segunda ordem', rows:[
 ['Dados','O sistema causal $y[n]-\\tfrac34y[n-1]+\\tfrac18y[n-2]=2x[n]$.'],
 ['Pedido','A resposta em frequência e a resposta ao impulso.'],
 ['Método','A equação tem coeficientes constantes, então a propriedade de deslocamento no tempo a transforma em álgebra. Leia os coeficientes na razão da resposta em frequência, fatore o denominador, expanda em frações parciais e inverta cada termo com o par exponencial unilateral.'],
 ['Solução','Aqui $a_0=1$, $a_1=-\\tfrac34$, $a_2=\\tfrac18$ e $b_0=2$. Transformando termo a termo: $$Y-\\tfrac34e^{-j\\omega}Y+\\tfrac18e^{-j2\\omega}Y=2X\\quad\\Longrightarrow\\quad H(e^{j\\omega})=\\frac{Y}{X}=\\frac{2}{1-\\tfrac34e^{-j\\omega}+\\tfrac18e^{-j2\\omega}}.$$ Escreva $z=e^{-j\\omega}$ como variável algébrica e fatore o polinômio quadrático $1-\\tfrac34z+\\tfrac18z^{2}$. Dois fatores $(1-\\alpha z)(1-\\beta z)$ se expandem em $1-(\\alpha+\\beta)z+\\alpha\\beta z^{2}$, então precisamos de $\\alpha+\\beta=\\tfrac34$ e $\\alpha\\beta=\\tfrac18$; $\\alpha=\\tfrac12$ e $\\beta=\\tfrac14$ satisfazem as duas condições, pois $\\tfrac12+\\tfrac14=\\tfrac34$ e $\\tfrac12\\cdot\\tfrac14=\\tfrac18$. Logo $$H=\\frac{2}{\\bigl(1-\\tfrac12z\\bigr)\\bigl(1-\\tfrac14z\\bigr)}=\\frac{A}{1-\\tfrac12z}+\\frac{B}{1-\\tfrac14z}.$$ Encobrimento: cubra $(1-\\tfrac12z)$ e faça $z=2$, depois cubra $(1-\\tfrac14z)$ e faça $z=4$: $$A=\\frac{2}{1-\\tfrac14z}\\bigg|_{z=2}=\\frac{2}{1-\\tfrac12}=4,\\qquad B=\\frac{2}{1-\\tfrac12z}\\bigg|_{z=4}=\\frac{2}{1-2}=-2.$$ Recombinando, $4(1-\\tfrac14z)-2(1-\\tfrac12z)=4-z-2+z=2$, o que coincide com o numerador. Cada fração é o par $a^{n}u[n]\\leftrightarrow1/(1-ae^{-j\\omega})$ com $|a|<1$, logo $$h[n]=4\\left(\\tfrac12\\right)^{n}u[n]-2\\left(\\tfrac14\\right)^{n}u[n].$$'],
 ['Verificação','$h[0]=4-2=2$, $h[1]=4\\cdot\\tfrac12-2\\cdot\\tfrac14=2-0.5=1.5$, $h[2]=4\\cdot\\tfrac14-2\\cdot\\tfrac1{16}=1-0.125=0.875$. Substituindo na equação com $x=\\delta$, que é zero para $n\\ge1$: $h[1]-\\tfrac34h[0]=1.5-1.5=0$ e $h[2]-\\tfrac34h[1]+\\tfrac18h[0]=0.875-1.125+0.25=0$, como exigido.'],
 ['Leitura','Os dois fatores têm $|a|<1$, então os dois termos decaem e o sistema é estável. Em $\\omega=0$, $z=1$ e $|H|=2/(1-\\tfrac34+\\tfrac18)=2/\\tfrac38=5.3333$; em $\\omega=\\pi$, $z=-1$ e $|H|=2/(1+\\tfrac34+\\tfrac18)=2/\\tfrac{15}{8}=1.0667$. Esta recursão é um filtro passa-baixas. A mesma fatoração para $y[n]-\\tfrac56y[n-1]+\\tfrac16y[n-2]=x[n]$ dá $\\tfrac12$ e $\\tfrac13$, pois $\\tfrac12+\\tfrac13=\\tfrac56$ e $\\tfrac12\\cdot\\tfrac13=\\tfrac16$, então seu $h[n]$ é formado por $(\\tfrac12)^{n}$ e $(\\tfrac13)^{n}$.']
]},

{t:'h3', text:'O par do polo repetido'},
{t:'p', text:'O Exemplo 6.13 excluiu $a=b$ porque suas frações parciais dividem por $a-b$. Quando $a=b$, os fatores coincidem e precisam de um par próprio. Deduza-o do par geométrico do Exemplo 6.3, $\\sum_{n=0}^{\\infty}a^{n}e^{-j\\omega n}=1/(1-ae^{-j\\omega})$, derivando os dois lados em relação a $a$ com $\\omega$ fixo. À esquerda, derive termo a termo: $\\frac{\\d}{\\d a}a^{n}=na^{n-1}$, e o termo $n=0$ é a constante 1, cuja derivada é 0, então a soma começa em $n=1$. À direita, use a regra da cadeia em $(1-ae^{-j\\omega})^{-1}$:'},
{t:'eq', tex:'\\sum_{n=1}^{\\infty}n\\,a^{\\,n-1}e^{-j\\omega n}=\\frac{\\d}{\\d a}\\bigl(1-ae^{-j\\omega}\\bigr)^{-1}=-\\bigl(1-ae^{-j\\omega}\\bigr)^{-2}\\cdot(-e^{-j\\omega})=\\frac{e^{-j\\omega}}{\\bigl(1-ae^{-j\\omega}\\bigr)^{2}}.'},
{t:'p', text:'Agora faça $m=n-1$ à esquerda, de modo que $n=m+1$ e $m$ vai de 0 a $\\infty$. A exponencial se separa como $e^{-j\\omega(m+1)}=e^{-j\\omega}e^{-j\\omega m}$, e o fator $e^{-j\\omega}$ sai da soma e cancela o mesmo fator à direita:'},
{t:'eq', tex:'\\begin{aligned}\\sum_{m=0}^{\\infty}(m+1)\\,a^{m}e^{-j\\omega(m+1)}&=e^{-j\\omega}\\sum_{m=0}^{\\infty}(m+1)\\,a^{m}e^{-j\\omega m}=\\frac{e^{-j\\omega}}{\\bigl(1-ae^{-j\\omega}\\bigr)^{2}}\\\\\\Longrightarrow\\qquad\\sum_{m=0}^{\\infty}(m+1)\\,a^{m}e^{-j\\omega m}&=\\frac{1}{\\bigl(1-ae^{-j\\omega}\\bigr)^{2}}.\\end{aligned}'},
{t:'eqbox', cap:'Polo repetido',
 tex:['(n+1)a^{n}u[n]\\;\\longleftrightarrow\\;\\frac{1}{\\bigl(1-ae^{-j\\omega}\\bigr)^{2}},\\qquad |a|<1'],
 after:'A soma do lado esquerdo é a soma de análise de $(n+1)a^{n}u[n]$, com $m$ renomeado $n$. Derivar termo a termo uma série geométrica convergente é permitido para $|a|<1$, e é por isso que a condição se mantém. O expoente 2 vem de uma derivada de $(1-ae^{-j\\omega})^{-1}$, e o sinal de menos permanece porque derivar em $a$ não o altera. Um número desfaz qualquer dúvida: em $\\omega=0$ com $a=\\tfrac14$, o valor é $(1-\\tfrac14)^{-2}=\\tfrac{16}{9}=1.7778=\\sum_{n\\ge0}(n+1)(\\tfrac14)^{n}$, enquanto um sinal de mais daria $(\\tfrac54)^{-2}=0.6400$. Com $a=\\tfrac12$, o valor em $\\omega=0$ é $1/(1-\\tfrac12)^{2}=4$. Com $a=-\\tfrac12$, a magnitude é máxima em $\\omega=\\pi$, onde $1+\\tfrac12e^{-j\\pi}=\\tfrac12$ é mínimo e $|X|=4$.'},
{t:'p', text:'O par também decorre da diferenciação na frequência. Separe $(n+1)a^{n}u[n]=n\\,a^{n}u[n]+a^{n}u[n]$ e some as duas transformadas conhecidas sobre o denominador comum:'},
{t:'eq', tex:'\\frac{ae^{-j\\omega}}{\\bigl(1-ae^{-j\\omega}\\bigr)^{2}}+\\frac{1}{1-ae^{-j\\omega}}=\\frac{ae^{-j\\omega}+\\bigl(1-ae^{-j\\omega}\\bigr)}{\\bigl(1-ae^{-j\\omega}\\bigr)^{2}}=\\frac{1}{\\bigl(1-ae^{-j\\omega}\\bigr)^{2}}.'},
{t:'p', text:'Derivar $r-1$ vezes em $a$, em vez de uma vez, dá o polo de ordem $r$. O lado esquerdo se torna $\\sum_{n}n(n-1)\\cdots(n-r+2)\\,a^{n-r+1}e^{-j\\omega n}$ e o lado direito, $(r-1)!\\,e^{-j\\omega(r-1)}/(1-ae^{-j\\omega})^{r}$. Deslocando o índice de $r-1$, cancelando $e^{-j\\omega(r-1)}$ e dividindo por $(r-1)!$:'},
{t:'eq', tex:'\\frac{(n+r-1)!}{n!\\,(r-1)!}\\,a^{n}u[n]\\;\\longleftrightarrow\\;\\frac{1}{\\bigl(1-ae^{-j\\omega}\\bigr)^{r}},\\qquad|a|<1.'},
{t:'p', text:'Para $r=2$, o coeficiente é $(n+1)!/n!=n+1$, o par do polo repetido. Dois estágios de primeira ordem idênticos $y[n]=a\\,y[n-1]+x[n]$ em cascata têm essa resposta ao impulso $(n+1)a^{n}u[n]$.'},
{t:'ex', hd:'Exemplo 6.19 — a saída desse sistema', rows:[
 ['Dados','O sistema do Exemplo 6.18 excitado por $x[n]=\\left(\\tfrac14\\right)^{n}u[n]$.'],
 ['Pedido','$y[n]$.'],
 ['Método','Use $Y=XH$ e frações parciais, porque a transformada da saída é racional e cada fração pode ser invertida com um par conhecido. O fator da entrada coincide com um fator do sistema, então a expansão precisa de um termo simples e de um termo ao quadrado para ele.'],
 ['Solução','Com $z=e^{-j\\omega}$, a transformada da entrada é $X=1/(1-\\tfrac14z)$ pelo Exemplo 6.3, e $H$ é a forma fatorada do Exemplo 6.18. Multiplique: $$\\begin{aligned}Y=X\\,H&=\\frac{1}{1-\\tfrac14z}\\cdot\\frac{2}{\\bigl(1-\\tfrac12z\\bigr)\\bigl(1-\\tfrac14z\\bigr)}=\\frac{2}{\\bigl(1-\\tfrac12z\\bigr)\\bigl(1-\\tfrac14z\\bigr)^{2}}\\\\&=\\frac{A}{1-\\tfrac14z}+\\frac{B}{\\bigl(1-\\tfrac14z\\bigr)^{2}}+\\frac{C}{1-\\tfrac12z}.\\end{aligned}$$ O encobrimento alcança o fator simples e a maior potência do fator repetido. Cubra $(1-\\tfrac12z)$ e faça $z=2$: $$C=\\frac{2}{\\bigl(1-\\tfrac14z\\bigr)^{2}}\\bigg|_{z=2}=\\frac{2}{(1-\\tfrac12)^{2}}=\\frac{2}{\\tfrac14}=8.$$ Cubra $(1-\\tfrac14z)^{2}$ e faça $z=4$: $$B=\\frac{2}{1-\\tfrac12z}\\bigg|_{z=4}=\\frac{2}{1-2}=-2.$$ O encobrimento não alcança $A$, então use mais um valor de $z$. Multiplique a identidade pelo denominador completo e faça $z=0$; todo fator se torna 1, então $2=A+B+C=A-2+8$ e $A=-4$. Recombine como verificação: $-4(1-\\tfrac14z)(1-\\tfrac12z)-2(1-\\tfrac12z)+8(1-\\tfrac14z)^{2}$ se expande em $(-4+3z-\\tfrac12z^{2})+(-2+z)+(8-4z+\\tfrac12z^{2})=2$, o numerador. Inverta termo a termo. A primeira e a terceira frações são o par exponencial unilateral; a do meio é o par do polo repetido com $a=\\tfrac14$: $$y[n]=-4\\left(\\tfrac14\\right)^{n}u[n]-2(n+1)\\left(\\tfrac14\\right)^{n}u[n]+8\\left(\\tfrac12\\right)^{n}u[n].$$'],
 ['Verificação','$y[0]=-4-2+8=2$, $y[1]=-4\\cdot\\tfrac14-2\\cdot2\\cdot\\tfrac14+8\\cdot\\tfrac12=-1-1+4=2$, $y[2]=-\\tfrac4{16}-\\tfrac{6}{16}+2=1.375$, $y[3]=-\\tfrac4{64}-\\tfrac8{64}+1=0.8125$. A convolução direta dá $y[0]=h[0]x[0]=2\\cdot1=2$ e $y[1]=h[0]x[1]+h[1]x[0]=2\\cdot\\tfrac14+1.5\\cdot1=2$, os mesmos valores.'],
 ['Leitura','Após algumas amostras, resta apenas $8(\\tfrac12)^{n}$: o fator mais lento, $\\tfrac12$, determina o decaimento. $|Y|$ é máximo em $\\omega=0$, $2/(\\tfrac12\\cdot(\\tfrac34)^{2})=7.1111$, e mínimo em $\\omega=\\pi$, $2/(\\tfrac32\\cdot(\\tfrac54)^{2})=0.8533$. Se a entrada for $(\\tfrac13)^{n}u[n]$, $\\tfrac13$ difere dos dois fatores do sistema, e $Y$ se separa em três termos simples.']
]},

{t:'ex', hd:'Exemplo 6.20 — um eco e sua remoção', rows:[
 ['Dados','Um eco $y[n]=x[n]+\\alpha\\,x[n-D]$: uma cópia multiplicada por $\\alpha$, com $0<\\alpha<1$, chega $D$ amostras depois.'],
 ['Pedido','A resposta em frequência e seus extremos, uma recursão que remove o eco e a condição para que essa recursão seja estável.'],
 ['Método','Obtenha $H$ da equação com a propriedade de deslocamento no tempo. Para o inverso, escreva uma recursão cuja resposta seja $1/H$ e expanda $1/H$ em série geométrica para encontrar sua resposta ao impulso.'],
 ['Solução','Pela linearidade e pelo deslocamento no tempo, $$H(e^{j\\omega})=1+\\alpha e^{-j\\omega D}.$$ Seu módulo ao quadrado é a soma dos quadrados das partes real e imaginária: $$\\begin{aligned}|H(e^{j\\omega})|^{2}&=(1+\\alpha\\cos\\omega D)^{2}+(\\alpha\\sin\\omega D)^{2}\\\\&=1+2\\alpha\\cos\\omega D+\\alpha^{2}.\\end{aligned}$$ Ele é máximo onde $\\cos\\omega D=1$, valendo $(1+\\alpha)^{2}$, e mínimo onde $\\cos\\omega D=-1$, valendo $(1-\\alpha)^{2}$. Logo $|H|$ oscila entre $1-\\alpha$ e $1+\\alpha$. O cosseno $\\cos\\omega D$ se repete a cada $2\\pi/D$, então a oscilação ocorre $D$ vezes em cada período: a resposta é um pente. Para remover o eco, execute $$w[n]=y[n]-\\alpha\\,w[n-D].$$ Sua equação $w[n]+\\alpha w[n-D]=y[n]$ se transforma em $(1+\\alpha e^{-j\\omega D})W=Y$, então sua resposta é $1/(1+\\alpha e^{-j\\omega D})=1/H$. A cascata tem resposta $H\\cdot\\frac1H=1$, logo $W=X$ e $w[n]=x[n]$. Para a resposta ao impulso do inverso, use a série geométrica de razão $r=-\\alpha e^{-j\\omega D}$, de módulo $|\\alpha|$: $$\\frac{1}{1+\\alpha e^{-j\\omega D}}=\\frac{1}{1-r}=\\sum_{k=0}^{\\infty}r^{k}=\\sum_{k=0}^{\\infty}(-\\alpha)^{k}e^{-j\\omega kD},\\qquad|\\alpha|<1.$$ Pelo par de deslocamento $\\delta[n-kD]\\leftrightarrow e^{-j\\omega kD}$, a resposta ao impulso é $(-\\alpha)^{k}$ em $n=kD$, $k\\ge0$, e zero nos demais pontos.'],
 ['Estabilidade','$\\sum_n|h[n]|=\\sum_{k\\ge0}|\\alpha|^{k}=1/(1-|\\alpha|)$ é finita apenas para $|\\alpha|<1$. Para $|\\alpha|\\ge1$, os termos $(-\\alpha)^{k}$ não decaem e a recursão é instável.'],
 ['Números','$\\alpha=\\tfrac12$: $|H|$ entre $0.5$ e $1.5$, e o inverso entre $1/1.5=2/3$ e $1/0.5=2$. $\\alpha=0.8$: $|H|$ entre $0.2$ e $1.8$, e o inverso entre $1/1.8=0.5556$ e $1/0.2=5$.'],
 ['Verificação','Em todo $\\omega$, o produto das duas magnitudes é 1. A $8000$ amostras por segundo, um atraso de $D=2000$ amostras é $0.25$ s, um eco audível; a recursão o remove de novo.']
]},
{t:'fig', svg:()=>{const al=0.5, E=w=>Math.sqrt(1+2*al*Math.cos(3*w)+al*al);
  const a=wax({h:220,yr:[-0.25,2.75],xlabel:'\\omega',ylabel:'|H(e^{j\\omega})|',yticksOverride:[0.5,1.5,2],ytickfmt:v=>String(v)});
  a.curve(E,{color:C.h,n:4000}); a.curve(w=>1/E(w),{color:C.out,n:4000,dash:'7 5'});
  mark(a,2.45); return a.svg();},
 cap:'Para $\\alpha=\\tfrac12$ e $D=3$: a resposta do eco $|1+\\alpha e^{-j\\omega D}|$ (contínua) oscila entre $0.5$ e $1.5$ três vezes em cada período; a resposta da recursão que o remove (tracejada) é sua recíproca, entre $2/3$ e $2$.'},

/* ================================================================ 6.7 */
{t:'h2', num:'6.7', text:'Resumo'},
{t:'p', text:'As duas tabelas reúnem as propriedades e os pares deste capítulo. Em cada linha, $x[n]\\leftrightarrow X(e^{j\\omega})$, cada espectro se repete a cada $2\\pi$, e cada soma em $k$ percorre todos os inteiros.'},
{t:'table', cap:'Propriedades da transformada de Fourier de tempo discreto.', head:['Propriedade','Par'],
 rows:[
  ['Linearidade','$a\\,x_1[n]+b\\,x_2[n]\\leftrightarrow a\\,X_1(e^{j\\omega})+b\\,X_2(e^{j\\omega})$'],
  ['Deslocamento no tempo','$x[n-n_0]\\leftrightarrow e^{-j\\omega n_0}X(e^{j\\omega})$'],
  ['Deslocamento na frequência','$e^{j\\omega_0n}x[n]\\leftrightarrow X(e^{j(\\omega-\\omega_0)})$'],
  ['Conjugação','$x^{*}[n]\\leftrightarrow X^{*}(e^{-j\\omega})$'],
  ['Reflexão no tempo','$x[-n]\\leftrightarrow X(e^{-j\\omega})$'],
  ['Expansão no tempo','$x_{(k)}[n]\\leftrightarrow X(e^{jk\\omega})$'],
  ['Convolução','$x[n]*h[n]\\leftrightarrow X(e^{j\\omega})H(e^{j\\omega})$'],
  ['Multiplicação','$x[n]y[n]\\leftrightarrow\\frac{1}{2\\pi}\\int_{2\\pi}X(e^{j\\theta})Y(e^{j(\\omega-\\theta)})\\d\\theta$'],
  ['Periodicidade','$X(e^{j(\\omega+2\\pi)})=X(e^{j\\omega})$ para toda sequência'],
  ['Primeira diferença','$x[n]-x[n-1]\\leftrightarrow(1-e^{-j\\omega})X(e^{j\\omega})$'],
  ['Acumulação','$\\sum_{m=-\\infty}^{n}x[m]\\leftrightarrow\\frac{X(e^{j\\omega})}{1-e^{-j\\omega}}+\\pi X(e^{j0})\\sum_k\\delta(\\omega-2\\pi k)$'],
  ['Diferenciação na frequência','$n\\,x[n]\\leftrightarrow j\\,\\d X(e^{j\\omega})/\\d\\omega$'],
  ['Sequência real','$X(e^{-j\\omega})=X^{*}(e^{j\\omega})$: $|X|$ par, $\\angle X$ ímpar'],
  ['Real e par','$X(e^{j\\omega})$ real e par'],
  ['Real e ímpar','$X(e^{j\\omega})$ puramente imaginária e ímpar'],
  ['Partes par e ímpar','$\\Ev\\{x\\}\\leftrightarrow\\operatorname{Re}\\{X\\}$, $\\Od\\{x\\}\\leftrightarrow j\\operatorname{Im}\\{X\\}$, para $x$ real'],
  ['Parseval','$\\sum_n|x[n]|^{2}=\\frac{1}{2\\pi}\\int_{2\\pi}|X(e^{j\\omega})|^{2}\\d\\omega$']
 ]},
{t:'table', cap:'Pares de transformadas de Fourier de tempo discreto.', head:['Sequência','Transformada'],
 rows:[
  ['$\\delta[n]$','$1$'],
  ['$\\delta[n-n_0]$','$e^{-j\\omega n_0}$'],
  ['$u[n]$','$\\frac{1}{1-e^{-j\\omega}}+\\pi\\sum_k\\delta(\\omega-2\\pi k)$'],
  ['$a^{n}u[n]$, $|a|<1$','$\\frac{1}{1-ae^{-j\\omega}}$'],
  ['$(n+1)a^{n}u[n]$, $|a|<1$','$\\frac{1}{(1-ae^{-j\\omega})^{2}}$'],
  ['$\\frac{(n+r-1)!}{n!\\,(r-1)!}a^{n}u[n]$, $|a|<1$','$\\frac{1}{(1-ae^{-j\\omega})^{r}}$'],
  ['$a^{|n|}$, $|a|<1$','$\\frac{1-a^{2}}{1-2a\\cos\\omega+a^{2}}$'],
  ['$1$ em $|n|\\le N_1$','$\\frac{\\sin(\\omega(N_1+\\frac12))}{\\sin(\\omega/2)}$'],
  ['$\\frac{\\sin(Wn)}{\\pi n}$, $0<W<\\pi$','$1$ em $|\\omega|\\le W$, $0$ em $W<|\\omega|\\le\\pi$'],
  ['$1$','$2\\pi\\sum_k\\delta(\\omega-2\\pi k)$'],
  ['$e^{j\\omega_0n}$','$2\\pi\\sum_k\\delta(\\omega-\\omega_0-2\\pi k)$'],
  ['$\\cos(\\omega_0n)$','$\\pi\\sum_k[\\delta(\\omega-\\omega_0-2\\pi k)+\\delta(\\omega+\\omega_0-2\\pi k)]$'],
  ['$\\sin(\\omega_0n)$','$\\frac{\\pi}{j}\\sum_k[\\delta(\\omega-\\omega_0-2\\pi k)-\\delta(\\omega+\\omega_0-2\\pi k)]$'],
  ['$\\sum_{k=\\langle N\\rangle}a_ke^{jk(2\\pi/N)n}$','$2\\pi\\sum_k a_k\\delta(\\omega-\\frac{2\\pi k}{N})$'],
  ['$\\sum_k\\delta[n-kN]$','$\\frac{2\\pi}{N}\\sum_k\\delta(\\omega-\\frac{2\\pi k}{N})$']
 ]},
{t:'p', text:'Escrita com a sinc não normalizada, $\\operatorname{sinc}\\theta=\\sin\\theta/\\theta$, a sequência passa-baixas é $\\frac{W}{\\pi}\\operatorname{sinc}(Wn)$.'},

{t:'h3', text:'O que levar para o Capítulo 7'},
{t:'ul', items:[
 'O par, com a análise como soma e a síntese como integral sobre um período, com o fator $\\frac{1}{2\\pi}$. Ele vem da série: $Na_k$ amostra $X(e^{j\\omega})$, e as amostras preenchem a curva à medida que $N$ cresce.',
 'A periodicidade de período $2\\pi$ e sua demonstração de uma linha, e o fato de que a mesma linha falha em tempo contínuo. Alta frequência significa $\\omega$ perto de $\\pm\\pi$.',
 'A DFT é formada por $N$ amostras da transformada. O preenchimento com zeros acrescenta amostras da mesma curva; só um registro mais longo estreita um pico, cujo lóbulo principal tem largura $4\\pi/L$.',
 'Real significa que a fase é 0 ou $\\pi$, não que a fase seja zero.',
 'Uma sequência periódica tem impulsos de peso $2\\pi a_k$ em $\\omega=2\\pi k/N$ para todo inteiro $k$.',
 'A multiplicação no tempo é uma convolução <b>periódica</b> sobre $2\\pi$, então tudo o que atravessa a fronteira de um período se dobra de volta e se soma. Uma janela transforma cada raia espectral em um lóbulo; uma janela mais suave abaixa os lóbulos laterais e alarga o lóbulo.',
 'Parseval: $\\sum_n|x[n]|^{2}=\\frac{1}{2\\pi}\\int_{2\\pi}|X(e^{j\\omega})|^{2}\\d\\omega$, com $R=1\\ \\Omega$.',
 'Numa equação de diferenças, $H(e^{j\\omega})$ é uma razão de polinômios em $e^{-j\\omega}$; as frações parciais dão $h[n]$, e um fator repetido exige $(n+1)a^{n}u[n]$.',
 'A sinc não normalizada, $\\operatorname{sinc}\\theta=\\sin\\theta/\\theta$, reafirmada em cada ponto de uso.',
 'O tempo discreto tem uma diferença, não uma derivada; a derivada deste capítulo é na frequência.'
]},
{t:'p', text:'Muitas sequências são amostras de um sinal de tempo contínuo, $x[n]=x(nT)$. O próximo capítulo relaciona os dois espectros e diz quando as amostras bastam para reconstruir $x(t)$. A amostragem produz cópias espectrais repetidas, separadas pela frequência de amostragem, então as ideias de sobreposição periódica deste capítulo serão usadas de novo.'},

{t:'h3', text:'Exercícios'},
{t:'q', n:'6.1', text:'Demonstre que $X(e^{j\\omega})$ é periódica com período $2\\pi$ e diga exatamente onde o mesmo argumento falha para $X(j\\omega)$.',
 ans:'Substituir $\\omega+2\\pi$ na soma de análise produz um fator $e^{-j2\\pi n}$, que vale 1 em todos os termos porque $n$ é inteiro. Em tempo contínuo, o fator correspondente é $e^{-j2\\pi t}$ com $t$ real, que vale 1 apenas para $t$ inteiro e não pode sair da integral.'},
{t:'q', n:'6.2', text:'Cinco uns, $x[n]=1$ para $0\\le n\\le4$, e $N=5$. Quantos dos cinco valores da DFT $X[k]$ são zero?',
 ans:'Quatro. $X(e^{j\\omega})=e^{-j2\\omega}\\sin(5\\omega/2)/\\sin(\\omega/2)$, e em $\\omega_k=2\\pi k/5$ o numerador é $\\sin(\\pi k)=0$ para $k=1,\\dots,4$. Apenas $X[0]=5$ não é zero.'},
{t:'q', n:'6.3', text:'O registro $\\cos(0.3\\pi n)+\\cos(0.4\\pi n)$ é guardado por $L=10$ amostras e completado com zeros até $N=128$ (registro A), ou guardado por $L=30$ amostras sem preenchimento (registro B). Em qual deles a curva $|X(e^{j\\omega})|$ tem dois picos separados?',
 ans:'Apenas no B. O preenchimento com zeros acrescenta amostras da mesma curva, e com $L=10$ os dois lóbulos se fundem em um só pico. Com $L=30$, os lóbulos são mais estreitos e os dois picos se separam.'},
{t:'q', n:'6.4', text:'Para $x[n]=a^{n}u[n]$ com $a=\\tfrac18$, dê $|X|_{\\max}$, $|X|_{\\min}$ e $\\max|\\angle X|$ em forma fechada e como números.',
 ans:'$1/(1-a)=8/7=1.1429$, $1/(1+a)=8/9=0.8889$ e $\\arcsin\\tfrac18=0.1253$ rad.'},
{t:'q', n:'6.5', text:'Explique por que a soma geométrica finita por trás do núcleo de Dirichlet exige $r\\neq1$, e não $|r|<1$, e dê o valor do núcleo nos pontos excluídos.',
 ans:'Uma soma finita sempre tem um valor; só a forma fechada falha, onde seu denominador $1-r$ se anula. Aqui $|r|=1$ em todo $\\omega$, então $|r|<1$ excluiria a soma inteiramente. Em $r=1$, isto é, com $\\omega$ múltiplo de $2\\pi$, todo termo vale 1 e a soma é $2N_1+1$.'},
{t:'q', n:'6.6', text:'Onde fica o primeiro zero com $\\omega>0$ da transformada do pulso retangular com $N_1=3$? Passar de $N_1=2$ para $N_1=4$ reduz o lóbulo principal à metade?',
 ans:'Em $2\\pi/7$, pois os zeros ficam em $2\\pi k/(2N_1+1)$. Não: o primeiro zero passa de $2\\pi/5$ para $2\\pi/9$, um fator $5/9$, a razão inversa dos comprimentos dos pulsos.'},
{t:'q', n:'6.7', text:'O núcleo de Dirichlet é real em todo $\\omega$. Segue-se que $|X|=X$ e $\\angle X=0$?',
 ans:'Não. Ser real fixa a parte imaginária, não o sinal algébrico. O núcleo é negativo em parte de cada período, com valor mínimo $-1.2500$ para $N_1=2$, e ali $|X|=-X$ e $\\angle X=\\pi$. A conclusão exige a hipótese adicional $X\\ge0$, que vale para $a^{|n|}$ mas não aqui.'},
{t:'q', n:'6.8', text:'Inverta o espectro passa-baixas ideal com $W=\\pi/2$ e dê $x[0]$ e $x[2]$. Indique a convenção de sinc que você usa.',
 ans:'$x[n]=\\sin(Wn)/(\\pi n)$ com $x[0]=W/\\pi=0.5$, e $x[2]=\\sin(\\pi)/(2\\pi)=0$. Na convenção não normalizada $\\operatorname{sinc}\\theta=\\sin\\theta/\\theta$, a mesma sequência é $\\frac{W}{\\pi}\\operatorname{sinc}(Wn)$.'},
{t:'q', n:'6.9', text:'Onde ficam os impulsos de $2\\cos\\left(\\frac{5\\pi}{3}n\\right)+\\cos\\left(\\frac{7\\pi}{4}n\\right)$ dentro de $-\\pi<\\omega\\le\\pi$, e qual é o período fundamental da sequência?',
 ans:'Peso $2\\pi$ em $\\pm\\pi/3$ e peso $\\pi$ em $\\pm\\pi/4$, depois de reduzir $5\\pi/3$ a $\\pi/3$ e $7\\pi/4$ a $\\pi/4$. As duas componentes têm períodos 6 e 8, então a soma tem período $\\operatorname{lcm}(6,8)=24$.'},
{t:'q', n:'6.10', text:'Um giro de $3\\pi/2$ por passo no círculo unitário dá as amostras $\\cos(3\\pi n/2)$. Qual giro entre $0$ e $\\pi$ dá as mesmas amostras?',
 ans:'$\\pi/2$, pois $2\\pi-3\\pi/2=\\pi/2$ e $\\cos((2\\pi-\\omega)n)=\\cos(\\omega n)$ em todo inteiro $n$. O ponto gira no outro sentido por $\\pi/2$, e sua parte real é a mesma.'},
{t:'q', n:'6.11', text:'Dois espectros, 1 em $|\\omega|\\le3\\pi/4$ e 1 em $|\\omega|\\le\\pi/2$, pertencem a sequências que são multiplicadas entre si. Por que $Z(e^{j\\pi})=\\tfrac14$ e não $\\tfrac18$?',
 ans:'A propriedade da multiplicação dá uma convolução periódica sobre um período. A convolução comum das duas bandas é um trapézio que vai até $|\\omega|=5\\pi/4$, mais largo que um período, então perto de $\\omega=\\pi$ uma segunda cópia chega do outro lado e as duas contribuições de $\\tfrac18$ se somam.'},
{t:'q', n:'6.12', text:'Um cosseno é guardado por $L=16$ amostras. Qual é a largura do lóbulo principal de cada raia, e o que acontece com ele para $L=32$? O que uma janela de Hann de mesmo comprimento faz com ele?',
 ans:'$4\\pi/L=\\pi/4$ em $L=16$ e $\\pi/8$ em $L=32$, metade da largura. Uma janela de Hann dobra o lóbulo principal para $8\\pi/L$ e abaixa o maior lóbulo lateral de cerca de $-13$ dB para cerca de $-31$ dB.'},
{t:'q', n:'6.13', text:'Deduza o par de $(n+1)a^{n}u[n]$ e diga o que determina o expoente e o sinal algébrico.',
 ans:'Derive $\\sum_{n\\ge0}a^{n}e^{-j\\omega n}=1/(1-ae^{-j\\omega})$ em relação a $a$, desloque o índice e cancele um fator $e^{-j\\omega}$, obtendo $1/(1-ae^{-j\\omega})^{2}$. Uma derivação de uma primeira potência produz o expoente 2, e o sinal de menos é herdado do par que está sendo derivado.'},
{t:'q', n:'6.14', text:'Encontre a resposta ao impulso de $y[n]-\\tfrac34y[n-1]+\\tfrac18y[n-2]=2x[n]$ e confira-a com a equação.',
 ans:'$h[n]=4(\\tfrac12)^{n}u[n]-2(\\tfrac14)^{n}u[n]$, logo $h[0]=2$, $h[1]=1.5$, $h[2]=0.875$. Substituindo: $h[1]-\\tfrac34h[0]=0$ e $h[2]-\\tfrac34h[1]+\\tfrac18h[0]=0$.'},
{t:'q', n:'6.15', text:'Um eco tem $\\alpha=0.8$. Dê o maior e o menor valor de $|1+\\alpha e^{-j\\omega D}|$ e diga se a recursão $w[n]=y[n]-\\alpha w[n-D]$ é estável.',
 ans:'$1.8$ onde $e^{-j\\omega D}=1$ e $0.2$ onde $e^{-j\\omega D}=-1$. A recursão é estável, porque sua resposta ao impulso $(-0.8)^{k}$ em $n=kD$ decai; sua resposta fica entre $1/1.8=0.5556$ e $1/0.2=5$.'},
{t:'q', n:'6.16', text:'Quais propriedades da transformada de tempo contínuo se mantêm inalteradas, e quais mudam de forma?',
 ans:'A linearidade, o deslocamento no tempo, a simetria conjugada, a relação de Parseval e a propriedade da convolução se mantêm inalteradas. A equação de síntese passa a ter como intervalo um período; a propriedade da multiplicação se torna uma convolução periódica; o operador no domínio do tempo é uma diferença, e não uma derivada; e os próprios pares de transformadas diferem, pois os de tempo discreto são periódicos com período $2\\pi$ e têm suas próprias condições de convergência.'}
];
})();
