/* Course notes — Chapter 5, the continuous-time Fourier transform */
(function(){
const P=PLOT, C=P.COL;
const PI=Math.PI;
const ax=o=>P.Axes(Object.assign({w:700,h:200,pad:{l:56,r:22,t:28,b:34},xtarget:8,ytarget:3},o));
const sincU=x=>Math.abs(x)<1e-9?1:Math.sin(x)/x;
const rectp=(t,T1)=>Math.abs(t)<T1?1:0;
const rectPer=(t,T,T1)=>{const u=t-T*Math.round(t/T);return Math.abs(u)<T1?1:0;};
const rectFT=(w,T1)=>2*T1*sincU(w*T1);
const aSq=(k,T,T1)=>k===0?2*T1/T:Math.sin(2*PI*k*T1/T)/(PI*k);
const lpfTime=(t,W)=>(W/PI)*sincU(W*t);
/* the sine integral Si(x), the integral of sin(u)/u from 0 to x: Simpson's rule
   near the origin, the asymptotic series beyond x = 12 */
const Si=x=>{
  if(x<0) return -Si(-x);
  if(x>12){ const x2=x*x;
    return PI/2-Math.cos(x)/x*(1-2/x2+24/(x2*x2))-Math.sin(x)/x2*(1-6/x2+120/(x2*x2)); }
  const n=80, h=x/n; let s=1+sincU(x);
  for(let i=1;i<n;i++) s+=(i%2?4:2)*sincU(i*h);
  return s*h/3; };
/* A frequency axis is read in multiples of pi. A tick number is part of the
   scale of the frame, so it stays plain; every axis name around it is typeset. */
const piTick=v=>{ const r=v/PI;
  if(Math.abs(r)<1e-9) return '0';
  for(const den of [1,2,3,4,6,8,12,16]){ const num=r*den;
    if(Math.abs(num-Math.round(num))<1e-7){
      const k=Math.round(num), sg=k<0?'-':'', m=Math.abs(k);
      const head = m===1?'π':m+'π';
      return den===1 ? sg+head : sg+head+'/'+den; } }
  return P.fmt(v,2); };
const wTicks=(lo,hi,step)=>{const o=[];
  for(let k=Math.ceil(lo/step-1e-9);k<=hi/step+1e-9;k++) o.push(k*step); return o;};
/* the options of a frequency axis: range lo..hi, ticks every step, in pi form */
const W_=(lo,hi,step)=>({xr:[lo,hi],xticksOverride:wTicks(lo,hi,step),xtickfmt:piTick});
const WL='\\omega\\;[\\text{rad/s}]';

window.C5 = [
{t:'page'},

{t:'h1', num:'CAPÍTULO 5', text:'A transformada de Fourier de tempo contínuo'},
{t:'p', lead:true, text:'A transformada de Fourier de tempo contínuo descreve um sinal que não se repete por meio de uma função contínua da frequência. Para deduzi-la, repita um sinal de duração finita com um período e deixe o período crescer sem limite. As harmônicas se aproximam umas das outras, e os coeficientes da série de Fourier se fecham sobre uma única curva: a transformada.'},
{t:'p', text:'A transformada é útil pelo mesmo motivo que a série de Fourier. A convolução no tempo se torna multiplicação na frequência, para todo sinal que tem transformada. A resposta em frequência de um sistema LIT ainda diz o que o sistema faz com cada frequência. O capítulo segue seis passos: a própria transformada (5.1), os pares básicos (5.2), os sinais periódicos (5.3), as propriedades (5.4), a convolução e a multiplicação (5.5) e os sistemas descritos por uma equação diferencial (5.6). A Seção 5.7 reúne os resultados.'},

/* =================================================== 5.1 */
{t:'h2', num:'5.1', text:'Da série à transformada'},
{t:'h3', text:'A extensão periódica de um pulso'},
{t:'p', text:'Seja $x(t)$ nulo para $|t|>T_1$. O número $T_1$ é a meia largura do suporte e pertence somente ao sinal. Construa um sinal periódico $\\tilde{x}$ repetindo o pulso a cada $T$ segundos, com $T>2T_1$ para que as cópias não se toquem:'},
{t:'eq', tex:'\\tilde{x}(t)=\\sum_{m=-\\infty}^{\\infty}x(t-mT),\\qquad \\tilde{x}(t)=\\tilde{x}(t+T),\\qquad T>2T_1.'},
{t:'p', text:'A extensão é periódica, então a série de Fourier do Capítulo 4 se aplica a ela. Dentro de um período, $\\tilde{x}$ é igual ao pulso original. O sinal fixa $T_1$; só o período $T$ fica à nossa escolha. Aumente $T$ mantendo fixo o pulso central. As cópias vizinhas se movem para valores maiores de $|t|$, e $\\tilde{x}(t)\\to x(t)$ para todo $t$ quando $T\\to\\infty$.'},
{t:'fig', svg:()=>{
  const a=ax({w:700,h:180,xr:[-8,8],yr:[-0.3,1.5],xlabel:'t\\;[\\text{s}]',ylabel:'\\tilde{x}(t)',ytarget:2,yticksOverride:[0,1]});
  a.curve(t=>rectPer(t,5,1),{color:C.mid,n:3000});
  a.span(0,5,1.2,'T',{color:C.coral,tex:true,fs:13});
  return a.svg(); },
  cap:'A extensão periódica do pulso $x(t)=1$ em $|t|<1$, com $T=5T_1$. A condição $T>2T_1$ mantém as cópias separadas.'},

{t:'h3', text:'Os coeficientes são amostras de uma única curva'},
{t:'p', text:'Aplique a equação de análise do Capítulo 4 a $\\tilde{x}$ ao longo de um período. Dentro desse período $\\tilde{x}=x$, e fora de $|t|<T_1$ o integrando é nulo, então os limites podem ser estendidos a todo o tempo:'},
{t:'eq', tex:'a_k=\\frac{1}{T}\\int_{-T/2}^{T/2}\\tilde{x}(t)e^{-jk\\omega_0t}\\,\\d t=\\frac{1}{T}\\int_{-\\infty}^{\\infty}x(t)e^{-jk\\omega_0t}\\,\\d t,\\qquad \\omega_0=\\frac{2\\pi}{T}.'},
{t:'p', text:'A integral do lado direito tem a mesma forma para todo $k$; só a frequência $k\\omega_0$ muda. Substitua essa frequência pela variável contínua $\\omega$ e defina a transformada.'},
{t:'eqbox', cap:'Definição da transformada', tex:['X(j\\omega)=\\int_{-\\infty}^{\\infty}x(t)\\,e^{-j\\omega t}\\,\\d t,\\qquad T\\,a_k=X(jk\\omega_0)'],
 after:'$X(j\\omega)$ está definida para todo $\\omega$ real, não só nas harmônicas. Cada coeficiente da extensão periódica é um ponto da curva $X$, multiplicado por $1/T$. A curva é construída somente a partir do pulso, então um $T$ maior não pode movê-la. Um $T$ maior apenas torna menor o espaçamento $\\omega_0=2\\pi/T$. Para o pulso de meia largura $T_1=1$ e o período $T=8$, por exemplo, $8a_0=X(j0)=2T_1=2$, e o mesmo valor vale para qualquer período.'},
{t:'figrow', n:2, items:[
 {svg:()=>{ const a=ax(Object.assign({w:340,h:180,yr:[-0.9,2.35],xlabel:'\\omega',ylabel:'T a_k',yticksOverride:[0,1,2],yticksLeft:true},W_(-3*PI,3*PI,PI)));
   a.curve(w=>rectFT(w,1),{color:C.coral,width:1.4,dash:'4 5',n:1200});
   const w0=2*PI/4, st=[]; for(let k=-6;k<=6;k++) st.push([k*w0,4*aSq(k,4,1)]);
   a.stem(st,{color:C.in,r:3.2,showZero:true}); return a.svg(); }, cap:'$T=4T_1$.'},
 {svg:()=>{ const a=ax(Object.assign({w:340,h:180,yr:[-0.9,2.35],xlabel:'\\omega',ylabel:'T a_k',yticksOverride:[0,1,2],yticksLeft:true},W_(-3*PI,3*PI,PI)));
   a.curve(w=>rectFT(w,1),{color:C.coral,width:1.4,dash:'4 5',n:1200});
   const w0=2*PI/16, st=[]; for(let k=-24;k<=24;k++) st.push([k*w0,16*aSq(k,16,1)]);
   a.stem(st,{color:C.mid,r:2.2,showZero:true}); return a.svg(); }, cap:'$T=16T_1$: a mesma curva tracejada, amostrada com espaçamento quatro vezes menor.'}
]},

{t:'h3', text:'A soma se torna uma integral'},
{t:'p', text:'Substitua $a_k=\\frac{1}{T}X(jk\\omega_0)$ de volta na equação de síntese do Capítulo 4. Em seguida, troque $1/T$ por $\\omega_0/2\\pi$, que é a definição $\\omega_0=2\\pi/T$ resolvida para $1/T$. Nada foi aproximado ainda:'},
{t:'eq', tex:'\\begin{aligned}\\tilde{x}(t)&=\\sum_{k=-\\infty}^{\\infty}a_ke^{jk\\omega_0t}\\\\&=\\sum_{k=-\\infty}^{\\infty}\\frac{1}{T}X(jk\\omega_0)\\,e^{jk\\omega_0t}\\\\&=\\frac{1}{2\\pi}\\sum_{k=-\\infty}^{\\infty}X(jk\\omega_0)\\,e^{jk\\omega_0t}\\,\\omega_0.\\end{aligned}'},
{t:'p', text:'Cada termo agora contém a largura $\\omega_0$, então a expressão é uma soma de Riemann: uma soma de faixas de altura $X(jk\\omega_0)e^{jk\\omega_0t}$ e largura $\\omega_0$. Faça $T\\to\\infty$. Então $\\tilde{x}(t)\\to x(t)$, a largura $\\omega_0$ se torna $\\d\\omega$, as frequências das amostras cobrem todo o eixo de frequência, e a soma se torna uma integral.'},
{t:'fig', svg:()=>{
  const a=ax(Object.assign({w:700,h:190,yr:[-0.85,2.5],xlabel:WL,ylabel:'X(j\\omega)',yticksOverride:[0,1,2],yticksLeft:true},W_(-3*PI,3*PI,PI)));
  const w0=2*PI/6;
  for(let k=-8;k<=8;k++){ const wv=k*w0, hv=rectFT(wv,1); a.rect(wv-w0/2,0,wv+w0/2,hv,{fill:C.in+'2E',stroke:C.in,width:1}); }
  a.curve(w=>rectFT(w,1),{color:C.mid,width:2.4,n:1400});
  return a.svg(); },
  cap:'As faixas da soma para $T=6T_1$, cada uma de altura $X(jk\\omega_0)$ e largura $\\omega_0=\\pi/3$. À medida que a largura diminui, as faixas preenchem a área sob a curva.'},
{t:'eqbox', cap:'O par de transformadas de Fourier de tempo contínuo',
 tex:['X(j\\omega)=\\int_{-\\infty}^{\\infty}x(t)\\,e^{-j\\omega t}\\,\\d t\\qquad\\text{(análise)}',
      'x(t)=\\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}X(j\\omega)\\,e^{j\\omega t}\\,\\d\\omega\\qquad\\text{(síntese)}'],
 after:'A análise integra em $t$ e deixa uma função de $\\omega$: entra um sinal e sai um espectro. A síntese integra em $\\omega$ e deixa uma função de $t$: entra um espectro e sai um sinal. O fator $1/2\\pi$ surgiu como $\\omega_0/2\\pi$ quando o espaçamento foi substituído, e permanece do lado da síntese. Sem ele, todo valor do sinal reconstruído seria $2\\pi$ vezes maior do que deveria. O par é escrito $x(t)\\leftrightarrow X(j\\omega)$, com o argumento $j\\omega$ e nunca $\\omega$ sozinho.'},
{t:'box', kind:'warn', hd:'Qual equação é qual', html:'A variável de integração decide. Integrar eliminando o tempo produz um espectro, e isso é análise. Integrar eliminando a frequência produz um sinal, e isso é síntese. O expoente da análise leva o sinal de menos; o expoente da síntese é positivo e leva o $1/2\\pi$. A linha $x(t)=\\int X(j\\omega)e^{-j\\omega t}\\,\\d\\omega$ contém, portanto, dois erros: falta o fator $1/2\\pi$, e o expoente deve ser $+j\\omega t$.'},
{t:'p', text:'Maiúscula ou minúscula faz diferença. A letra minúscula nomeia o sinal e recebe $t$. A letra maiúscula nomeia seu espectro e recebe $j\\omega$. Neste curso, $X$ é o espectro de um sinal, e $H$ é a resposta em frequência de um sistema.'},

{t:'h3', text:'Quando a transformada existe'},
{t:'p', text:'Cada uma de duas condições garante que $X(j\\omega)$ existe. Elas são alternativas, ligadas por "ou", e nenhuma implica a outra.'},
{t:'ol', items:[
 '<b>Condição A, energia finita.</b> $\\int_{-\\infty}^{\\infty}|x(t)|^{2}\\,\\d t<\\infty$.',
 '<b>Condição B, as condições de Dirichlet.</b> $x$ é absolutamente integrável, $\\int_{-\\infty}^{\\infty}|x(t)|\\,\\d t<\\infty$, e tem um número finito de máximos, mínimos e saltos finitos em qualquer intervalo finito.'
]},
{t:'p', text:'Muitos sinais atendem às duas. O sinal $e^{-2t}u(t)$ tem área $\\int_{0}^{\\infty}e^{-2t}\\,\\d t=\\bigl[e^{-2t}/(-2)\\bigr]_{0}^{\\infty}=0-(-\\tfrac12)=\\tfrac12$ e energia $\\int_{0}^{\\infty}e^{-4t}\\,\\d t=\\bigl[e^{-4t}/(-4)\\bigr]_{0}^{\\infty}=\\tfrac14$; ambas são finitas. Um exemplo em cada sentido mostra que as condições são independentes. O sinal $\\sin(t)/t$ tem energia finita, mas seu módulo decai apenas como $1/|t|$, então sua área diverge. O sinal $1/\\sqrt{t}$ em $0<t<1$ tem área $\\bigl[2\\sqrt{t}\\bigr]_{0}^{1}=2$, mas seu quadrado é $1/t$, cuja integral $\\bigl[\\ln t\\bigr]_{0}^{1}$ diverge no limite inferior.'},

{t:'h3', text:'Convergência em um salto'},
{t:'p', text:'O pulso retangular $x(t)=1$ para $|t|<1$, e $0$ nos demais pontos, atende às condições de Dirichlet. Sua transformada é $X(j\\omega)=2\\sin\\omega/\\omega$ (Exemplo 5.5 com $T_1=1$). Coloque essa transformada na equação de síntese, mas mantenha só a banda $|\\omega|<W$. A questão é o que o resultado $x_W(t)$ faz à medida que $W$ cresce, sobretudo nos dois saltos $t=\\pm1$.'},
{t:'eq', tex:'x_W(t)=\\frac{1}{2\\pi}\\int_{-W}^{W}\\frac{2\\sin\\omega}{\\omega}\\,e^{j\\omega t}\\,\\d\\omega.'},
{t:'p', text:'Escreva $e^{j\\omega t}=\\cos(\\omega t)+j\\sin(\\omega t)$. O fator $2\\sin\\omega/\\omega$ é par em $\\omega$. Seu produto com a função ímpar $\\sin(\\omega t)$ é ímpar, então a integral dessa parte na banda simétrica é nula. Seu produto com $\\cos(\\omega t)$ é par, então essa integral é o dobro da integral em $0<\\omega<W$. Em seguida, a identidade $\\sin\\alpha\\cos\\beta=\\tfrac12\\sin(\\alpha+\\beta)+\\tfrac12\\sin(\\alpha-\\beta)$, com $\\alpha=\\omega$ e $\\beta=\\omega t$, divide o integrando em dois:'},
{t:'eq', tex:'\\begin{aligned}x_W(t)&=\\frac{1}{2\\pi}\\int_{-W}^{W}\\frac{2\\sin\\omega}{\\omega}\\cos(\\omega t)\\,\\d\\omega\\\\&=\\frac{2}{\\pi}\\int_{0}^{W}\\frac{\\sin\\omega\\,\\cos(\\omega t)}{\\omega}\\,\\d\\omega\\\\&=\\frac{1}{\\pi}\\int_{0}^{W}\\frac{\\sin\\bigl(\\omega(1+t)\\bigr)+\\sin\\bigl(\\omega(1-t)\\bigr)}{\\omega}\\,\\d\\omega.\\end{aligned}'},
{t:'p', text:'Cada termo se torna a integral seno $\\operatorname{Si}(z)=\\int_{0}^{z}\\frac{\\sin u}{u}\\,\\d u$ após uma substituição. No primeiro termo, faça $u=\\omega(1+t)$, de modo que $\\d u/u=\\d\\omega/\\omega$, e os limites $\\omega=0$ e $\\omega=W$ se tornam $u=0$ e $u=W(1+t)$. O segundo termo é igual, com $1-t$ no lugar de $1+t$. A função $\\operatorname{Si}$ é ímpar, então $\\operatorname{Si}\\bigl(W(1-t)\\bigr)=-\\operatorname{Si}\\bigl(W(t-1)\\bigr)$:'},
{t:'eq', tex:'x_W(t)=\\frac{1}{\\pi}\\Bigl[\\operatorname{Si}\\bigl(W(t+1)\\bigr)-\\operatorname{Si}\\bigl(W(t-1)\\bigr)\\Bigr].'},
{t:'p', text:'$\\operatorname{Si}(z)$ sobe a partir de $0$, passa do valor final e se estabiliza em $\\pi/2$ quando $z\\to\\infty$. Seu maior valor ocorre em $z=\\pi$, onde $\\operatorname{Si}(\\pi)=1.851937$. Daí decorrem três fatos.'},
{t:'ol', items:[
 '<b>Longe dos saltos, $x_W\\to x$.</b> Para $|t|<1$, $W(t+1)\\to+\\infty$ e $W(t-1)\\to-\\infty$, então $x_W\\to\\frac{1}{\\pi}\\bigl[\\frac{\\pi}{2}+\\frac{\\pi}{2}\\bigr]=1$. Para $|t|>1$ os dois argumentos têm o mesmo sinal algébrico, e os dois termos se cancelam no limite: $x_W\\to0$.',
 '<b>Em um salto, $x_W$ tende ao ponto médio.</b> Em $t=1$, $x_W(1)=\\frac{1}{\\pi}\\bigl[\\operatorname{Si}(2W)-\\operatorname{Si}(0)\\bigr]=\\frac{1}{\\pi}\\operatorname{Si}(2W)\\to\\frac{1}{\\pi}\\cdot\\frac{\\pi}{2}=\\frac12$.',
 '<b>O sobressinal não diminui.</b> Logo antes do salto, em $t=1-\\pi/W$, os argumentos são $W(t-1)=-\\pi$ e $W(t+1)=2W-\\pi$. Para $W$ grande o segundo é grande, então $x_W\\approx\\frac{1}{\\pi}\\bigl[\\frac{\\pi}{2}+\\operatorname{Si}(\\pi)\\bigr]=\\frac12+\\frac{1.851937}{\\pi}=1.0895$. O pico se aproxima do salto, ficando a uma distância de cerca de $\\pi/W$, mas sua altura tende a $1.0895$, e não a $1$.'
]},
{t:'p', text:'A energia do erro ainda tende a zero. Pela relação de Parseval (Seção 5.4), o erro $x-x_W$ tem energia $\\frac{1}{2\\pi}\\int_{|\\omega|>W}|X(j\\omega)|^{2}\\,\\d\\omega$, que é a cauda de uma integral finita e tende a $0$. Assim, o sobressinal mantém sua altura enquanto a energia do erro se anula. As somas parciais de uma série de Fourier se comportam da mesma forma em um salto (Capítulo 4).'},
{t:'figrow', n:2, items:[
 {svg:()=>{ const a=ax({w:340,h:190,xr:[-2.5,2.5],yr:[-0.3,1.45],xlabel:'t\\;[\\text{s}]',ylabel:'x_W(t)',yticksOverride:[0,0.5,1],yticksLeft:true,xtarget:5});
   a.hline(1.0895,{color:C.coral}); a.curve(t=>rectp(t,1),{color:C.in,dash:'7 5',width:1.6,n:2400});
   a.curve(t=>(Si(12*(t+1))-Si(12*(t-1)))/PI,{color:C.out,n:3000}); return a.svg(); },
  cap:'$W=12$ rad/s. O maior valor é $1.096$.'},
 {svg:()=>{ const a=ax({w:340,h:190,xr:[-2.5,2.5],yr:[-0.3,1.45],xlabel:'t\\;[\\text{s}]',ylabel:'x_W(t)',yticksOverride:[0,0.5,1],yticksLeft:true,xtarget:5});
   a.hline(1.0895,{color:C.coral}); a.curve(t=>rectp(t,1),{color:C.in,dash:'7 5',width:1.6,n:2400});
   a.curve(t=>(Si(48*(t+1))-Si(48*(t-1)))/PI,{color:C.out,n:4000}); return a.svg(); },
  cap:'$W=48$ rad/s. As ondulações se concentram junto aos saltos; o maior valor é $1.089$.'}
]},
{t:'p', text:'Nos dois painéis, o pulso tracejado é $x(t)$ e a linha tracejada fina marca $1.0895$. Para $W$ pequeno, as ondulações dos dois saltos se sobrepõem e empurram o maior valor um pouco acima de $1.0895$.'},

{t:'h3', text:'Transformadas no limite'},
{t:'p', text:'Nenhuma das condições é necessária. Uma constante, uma exponencial complexa e todo sinal periódico têm energia infinita e área infinita, então não atendem a nenhuma das duas condições. Ainda assim têm espectros, no sentido de limite: a transformada é um impulso, definido pelo que faz dentro de uma integral, exatamente como $\\delta(t)$. Toda propriedade deste capítulo continua valendo para uma transformada desse tipo.'},
{t:'p', text:'Tome o par $e^{-a|t|}\\leftrightarrow2a/(a^{2}+\\omega^{2})$ do Exemplo 5.4 e faça $a\\to0$. O sinal tende à constante $1$. A transformada fica alta em $\\omega=0$, onde vale $2a/a^{2}=2/a$, e estreita, pois cai à metade dessa altura em $\\omega=\\pm a$. Para $a=0.5$ o pico já é $4$. Sua área não depende de $a$:'},
{t:'eq', tex:'\\begin{aligned}\\int_{-\\infty}^{\\infty}\\frac{2a}{a^{2}+\\omega^{2}}\\,\\d\\omega&=\\Bigl[2\\tan^{-1}\\!\\frac{\\omega}{a}\\Bigr]_{-\\infty}^{\\infty}\\\\&=2\\Bigl(\\frac{\\pi}{2}\\Bigr)-2\\Bigl(-\\frac{\\pi}{2}\\Bigr)=2\\pi.\\end{aligned}'},
{t:'p', text:'Uma curva de área fixa $2\\pi$ que fica alta e estreita tende a um impulso de peso $2\\pi$. Logo $1\\leftrightarrow2\\pi\\delta(\\omega)$.'},
{t:'fig', svg:()=>{
  const a=ax(Object.assign({w:700,h:190,yr:[-0.8,8.8],xlabel:WL,ylabel:'X(j\\omega)',yticksOverride:[0,2,4,8],yticksLeft:true},W_(-2*PI,2*PI,PI/2)));
  [[1,C.in],[0.5,C.mid],[0.25,C.out]].forEach(([av,col])=>{ a.curve(w=>2*av/(av*av+w*w),{color:col,n:3000}); a.point(0,2/av,{color:C.coral,r:3.6}); });
  return a.svg(); },
  cap:'A transformada $2a/(a^{2}+\\omega^{2})$ para $a=1$, $0.5$ e $0.25$, com picos $2$, $4$ e $8$. Toda curva tem área $2\\pi$.'},

/* =================================================== 5.2 */
{t:'page'},
{t:'h2', num:'5.2', text:'Os pares básicos'},
{t:'p', text:'A maioria dos problemas parte de alguns pares básicos. Uma propriedade da Seção 5.4 transforma então um par básico na transformada necessária. Esta seção deduz os pares.'},

{t:'ex', hd:'Exemplo 5.1 — o impulso e o impulso deslocado', rows:[
 ['Dados','$x(t)=\\delta(t)$ e, depois, $x(t)=\\delta(t-t_0)$ com $t_0$ um instante fixo.'],
 ['Pedido','$X(j\\omega)$ nos dois casos, com magnitude e fase.'],
 ['Método','O sinal é um impulso, então a propriedade de peneiramento calcula a integral de análise diretamente. Substitua o impulso na equação de análise.'],
 ['Solução','Substitua $x(t)=\\delta(t)$ na equação de análise. A propriedade de peneiramento $\\int\\delta(t)g(t)\\,\\d t=g(0)$ avalia a exponencial em $t=0$: $$\\begin{aligned}\\mathcal{F}\\{\\delta(t)\\}&=\\int_{-\\infty}^{\\infty}\\delta(t)\\,e^{-j\\omega t}\\,\\d t\\\\&=e^{-j\\omega\\cdot0}=1.\\end{aligned}$$ Todas as frequências estão presentes, igualmente, sem fase. Para o impulso deslocado, o peneiramento ocorre em $t=t_0$, porque $\\delta(t-t_0)$ é nulo em todos os pontos exceto nesse instante: $$\\begin{aligned}\\mathcal{F}\\{\\delta(t-t_0)\\}&=\\int_{-\\infty}^{\\infty}\\delta(t-t_0)\\,e^{-j\\omega t}\\,\\d t\\\\&=e^{-j\\omega t_0}.\\end{aligned}$$ Escreva isso na forma polar: $e^{-j\\omega t_0}$ tem módulo 1 e ângulo $-\\omega t_0$, então $$|X(j\\omega)|=1,\\qquad\\angle X(j\\omega)=-\\omega t_0.$$'],
 ['Verificação','Passe $e^{-j\\omega t_0}$ de volta pela equação de síntese. Combine primeiro as duas exponenciais: $$\\begin{aligned}x(t)&=\\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}e^{-j\\omega t_0}\\,e^{j\\omega t}\\,\\d\\omega\\\\&=\\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}e^{j\\omega(t-t_0)}\\,\\d\\omega\\\\&=\\frac{1}{2\\pi}\\cdot2\\pi\\,\\delta(t-t_0)=\\delta(t-t_0).\\end{aligned}$$ A última linha usa $\\int e^{j\\omega\\tau}\\,\\d\\omega=2\\pi\\delta(\\tau)$, que é o par $1\\leftrightarrow2\\pi\\delta(\\omega)$ da Seção 5.1 com os papéis de $t$ e $\\omega$ trocados. Leitura: deslocar um sinal no tempo não muda nenhuma magnitude; gira cada componente de frequência de um ângulo proporcional à sua frequência.']
]},

{t:'ex', hd:'Exemplo 5.2 — um impulso na frequência', rows:[
 ['Dados','$X(j\\omega)=2\\pi\\delta(\\omega-\\omega_0)$.'],
 ['Pedido','$x(t)$.'],
 ['Método','O espectro é um impulso, então use a equação de síntese e aplique o peneiramento na variável $\\omega$.'],
 ['Solução','Substitua o espectro na equação de síntese. O impulso está em $\\omega=\\omega_0$, então o peneiramento avalia $e^{j\\omega t}$ nesse ponto: $$\\begin{aligned}x(t)&=\\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}2\\pi\\,\\delta(\\omega-\\omega_0)\\,e^{j\\omega t}\\,\\d\\omega\\\\&=\\frac{2\\pi}{2\\pi}\\int_{-\\infty}^{\\infty}\\delta(\\omega-\\omega_0)\\,e^{j\\omega t}\\,\\d\\omega\\\\&=e^{j\\omega_0t}.\\end{aligned}$$ O $2\\pi$ do peso do impulso e o $1/2\\pi$ da equação de síntese se cancelam exatamente. É por isso que o peso é escrito como $2\\pi$ e não como 1.'],
 ['Verificação','$|x(t)|=1$ e $\\angle x(t)=\\omega_0t$. Com um impulso de peso 1, a resposta seria $\\frac{1}{2\\pi}e^{j\\omega_0t}$, que não é uma exponencial de amplitude unitária. O fator define a amplitude.']
]},
{t:'eqbox', cap:'Duas consequências do par da exponencial complexa',
 tex:['e^{j\\omega_0t}\\;\\longleftrightarrow\\;2\\pi\\delta(\\omega-\\omega_0),\\qquad 1\\;\\longleftrightarrow\\;2\\pi\\delta(\\omega)'],
 after:'O segundo é o primeiro com $\\omega_0=0$, e concorda com o limite tomado na Seção 5.1.'},

{t:'ex', hd:'Exemplo 5.3 — a exponencial unilateral', rows:[
 ['Dados','$x(t)=e^{-at}u(t)$, com $a$ uma constante real.'],
 ['Pedido','$X(j\\omega)$, a condição sobre $a$, e a magnitude e a fase.'],
 ['Método','O degrau unitário torna o sinal nulo para tempo negativo. Aplique a equação de análise de 0 a $\\infty$ e avalie a primitiva nos dois limites.'],
 ['Solução','Substitua o sinal na equação de análise. O degrau $u(t)$ é nulo para $t<0$ e 1 para $t>0$, então o limite inferior passa a ser 0 e o degrau desaparece. Em seguida, combine as duas exponenciais em uma: $$\\begin{aligned}X(j\\omega)&=\\int_{-\\infty}^{\\infty}e^{-at}u(t)\\,e^{-j\\omega t}\\,\\d t\\\\&=\\int_{0}^{\\infty}e^{-at}e^{-j\\omega t}\\,\\d t\\\\&=\\int_{0}^{\\infty}e^{-(a+j\\omega)t}\\,\\d t.\\end{aligned}$$ O integrando é uma exponencial em $t$ com coeficiente constante $-(a+j\\omega)$, então sua primitiva é a mesma exponencial dividida por esse coeficiente: $$\\begin{aligned}X(j\\omega)&=\\left[\\frac{e^{-(a+j\\omega)t}}{-(a+j\\omega)}\\right]_{0}^{\\infty}\\\\&=\\frac{1}{-(a+j\\omega)}\\Bigl[\\lim_{t\\to\\infty}e^{-(a+j\\omega)t}-e^{0}\\Bigr]\\\\&=\\frac{1}{-(a+j\\omega)}\\bigl[0-1\\bigr]=\\frac{1}{a+j\\omega}.\\end{aligned}$$ O limite na extremidade superior é zero somente quando $a>0$: $|e^{-(a+j\\omega)t}|=e^{-at}|e^{-j\\omega t}|=e^{-at}$, porque $|e^{-j\\omega t}|=1$, e $e^{-at}\\to0$ exige $a>0$. Para $a\\le0$ a integral não converge e a transformada não existe. Logo $$e^{-at}u(t)\\;\\longleftrightarrow\\;\\frac{1}{a+j\\omega},\\qquad a>0.$$ Para a magnitude, o módulo de um quociente é o quociente dos módulos, e $|a+j\\omega|=\\sqrt{a^{2}+\\omega^{2}}$: $$|X(j\\omega)|=\\frac{|1|}{|a+j\\omega|}=\\frac{1}{\\sqrt{a^{2}+\\omega^{2}}}.$$ Para a fase, o ângulo de um quociente é o ângulo do numerador menos o ângulo do denominador. O número $a+j\\omega$ tem parte real $a>0$ e parte imaginária $\\omega$, então seu ângulo é $\\tan^{-1}(\\omega/a)$: $$\\angle X(j\\omega)=\\angle1-\\angle(a+j\\omega)=0-\\tan^{-1}(\\omega/a)=-\\tan^{-1}(\\omega/a).$$'],
 ['Verificação','A magnitude é máxima em $\\omega=0$, onde $|X(j0)|=1/a$: $5$, $1$ e $0.2$ para $a=0.2$, $1$ e $5$. Um $a$ pequeno decai devagar no tempo e dá um espectro alto e estreito; um $a$ grande decai rápido e dá um espectro baixo e largo. Para $a=2$, $|X(j2)|=1/\\sqrt{4+4}=1/(2\\sqrt2)=0.353553$. Com $a=1$, a fase é $-\\tan^{-1}1=-\\pi/4=-0.785398$ rad em $\\omega=1$, e $-\\tan^{-1}\\sqrt3=-\\pi/3=-1.047198$ rad em $\\omega=\\sqrt3$. Ambas são negativas, e a curva de fase cai de $+\\pi/2$ a $-\\pi/2$. Uma curva que sobe corresponde a $+\\tan^{-1}(\\omega/a)$, que é o ângulo de $a+j\\omega$, o recíproco da resposta.']
]},
{t:'box', kind:'warn', hd:'Onde esse sinal de menos se perde', html:'O numerador é o número real 1, então seu ângulo é zero, e é tentador pular esse termo e copiar $\\tan^{-1}(\\omega/a)$ direto do denominador. O que se obtém então é $\\angle(a+j\\omega)$, o ângulo do recíproco da resposta. Escreva a subtração por extenso, incluindo o termo que é zero.'},
{t:'fig', svg:()=>{
  const a=ax(Object.assign({w:700,h:200,yr:[-1.85,1.85],xlabel:WL,ylabel:'\\angle X(j\\omega)\\;[\\text{rad}]',
    yticksOverride:[-1.5708,-0.7854,0,0.7854,1.5708],ytickfmt:v=>v.toFixed(2),yticksLeft:true},W_(-4*PI,4*PI,PI)));
  [[0.2,C.in],[1,C.mid],[5,C.out]].forEach(([av,col])=>a.curve(w=>-Math.atan(w/av),{color:col,n:2000}));
  a.point(1,-PI/4,{color:C.coral,r:4});
  return a.svg(); },
  cap:'A fase de $1/(a+j\\omega)$ para $a=0.2$ (a mais íngreme), $1$ e $5$ (a mais plana). O valor marcado é $-\\pi/4$ em $a=\\omega=1$.'},

{t:'ex', hd:'Exemplo 5.4 — a exponencial bilateral', rows:[
 ['Dados','$x(t)=e^{-a|t|}$ com $a>0$.'],
 ['Pedido','$X(j\\omega)$.'],
 ['Método','O valor absoluto dá fórmulas exponenciais diferentes para tempo negativo e para tempo positivo. Divida a integral de análise em $t=0$; no intervalo de tempo negativo, $|t|=-t$ e o expoente é $+at$.'],
 ['Solução','Para $t<0$ o sinal é $e^{-a(-t)}=e^{at}$, e para $t>0$ é $e^{-at}$. Divida a integral de análise em $t=0$ e combine as exponenciais em cada parte: $$\\begin{aligned}X(j\\omega)&=\\int_{-\\infty}^{0}e^{at}e^{-j\\omega t}\\,\\d t+\\int_{0}^{\\infty}e^{-at}e^{-j\\omega t}\\,\\d t\\\\&=\\int_{-\\infty}^{0}e^{(a-j\\omega)t}\\,\\d t+\\int_{0}^{\\infty}e^{-(a+j\\omega)t}\\,\\d t.\\end{aligned}$$ A segunda integral é o Exemplo 5.3 e vale $1/(a+j\\omega)$. Calcule a primeira com sua primitiva. Na extremidade inferior, $|e^{(a-j\\omega)t}|=e^{at}\\to0$ quando $t\\to-\\infty$, porque $a>0$: $$\\begin{aligned}\\int_{-\\infty}^{0}e^{(a-j\\omega)t}\\,\\d t&=\\left[\\frac{e^{(a-j\\omega)t}}{a-j\\omega}\\right]_{-\\infty}^{0}\\\\&=\\frac{e^{0}-0}{a-j\\omega}=\\frac{1}{a-j\\omega}.\\end{aligned}$$ Some as duas frações com o denominador comum $(a-j\\omega)(a+j\\omega)=a^{2}-(j\\omega)^{2}=a^{2}+\\omega^{2}$: $$\\begin{aligned}X(j\\omega)&=\\frac{1}{a-j\\omega}+\\frac{1}{a+j\\omega}\\\\&=\\frac{(a+j\\omega)+(a-j\\omega)}{(a-j\\omega)(a+j\\omega)}\\\\&=\\frac{2a}{a^{2}+\\omega^{2}},\\qquad a>0.\\end{aligned}$$ As partes imaginárias $+j\\omega$ e $-j\\omega$ se cancelaram no numerador, então a transformada é real.'],
 ['Verificação','$X(j0)=2a/a^{2}=2/a$ dá 4, 2 e 0.4 para $a=0.5$, $1$ e $5$. O sinal é real e par, e a transformada saiu real e par, que é a regra geral demonstrada na Seção 5.4. A transformada nunca é nula: com $a=1$ e $\\omega=10^{6}$ ela ainda vale $2/(1+10^{12})\\approx2\\times10^{-12}$.']
]},

{t:'ex', hd:'Exemplo 5.5 — o pulso retangular', rows:[
 ['Dados','$x(t)=1$ para $|t|<T_1$ e 0 caso contrário.'],
 ['Pedido','$X(j\\omega)$, seu valor na origem e seus zeros.'],
 ['Método','O sinal é não nulo somente em $-T_1<t<T_1$, então restrinja a integral de análise a esse suporte e integre $e^{-j\\omega t}$. Depois use $e^{j\\theta}-e^{-j\\theta}=2j\\sin\\theta$.'],
 ['Solução','Substitua o pulso na equação de análise. Fora de $|t|<T_1$ o sinal é nulo, então essas partes da integral não contribuem, e dentro o sinal vale 1: $$X(j\\omega)=\\int_{-\\infty}^{\\infty}x(t)\\,e^{-j\\omega t}\\,\\d t=\\int_{-T_1}^{T_1}1\\cdot e^{-j\\omega t}\\,\\d t.$$ Para $\\omega\\neq0$, a primitiva de $e^{-j\\omega t}$ é $e^{-j\\omega t}/(-j\\omega)$. Avalie nos dois limites e depois passe o sinal de menos do denominador para o numerador, trocando a ordem dos dois termos: $$\\begin{aligned}X(j\\omega)&=\\left[\\frac{e^{-j\\omega t}}{-j\\omega}\\right]_{-T_1}^{T_1}\\\\&=\\frac{e^{-j\\omega T_1}-e^{j\\omega T_1}}{-j\\omega}\\\\&=\\frac{e^{j\\omega T_1}-e^{-j\\omega T_1}}{j\\omega}.\\end{aligned}$$ A fórmula de Euler dá $e^{j\\theta}-e^{-j\\theta}=(\\cos\\theta+j\\sin\\theta)-(\\cos\\theta-j\\sin\\theta)=2j\\sin\\theta$. Com $\\theta=\\omega T_1$: $$X(j\\omega)=\\frac{2j\\sin(\\omega T_1)}{j\\omega}=\\frac{2\\sin(\\omega T_1)}{\\omega}=2T_1\\operatorname{sinc}(\\omega T_1),$$ com a sinc não normalizada, $\\operatorname{sinc}(\\theta)=\\sin\\theta/\\theta$. O $j$ se cancela, então a resposta é real. Em $\\omega=0$ o integrando é 1, e a integral é diretamente a largura $2T_1$.'],
 ['Verificação','Na origem, a fórmula dá $0/0$. A regra de L’Hôpital, derivando numerador e denominador em relação a $\\omega$, dá $\\lim_{\\omega\\to0}2T_1\\cos(\\omega T_1)/1=2T_1$. Isso concorda com o valor direto e é a área sob o pulso: 2, 10 e 20 para $T_1=1$, $5$ e $10$. Os zeros estão onde $\\sin(\\omega T_1)=0$ com $\\omega\\neq0$, isto é, $\\omega T_1=\\pm k\\pi$, então $$\\omega=\\pm\\frac{k\\pi}{T_1},\\qquad k=1,2,3,\\dots$$ A origem fica excluída, porque ali o limite é o pico, e não um zero. Escrever $k\\in\\mathbb{Z}$ chamaria o pico de zero.']
]},
{t:'box', hd:'A convenção da sinc usada em todo o curso', html:'Este curso escreve $\\operatorname{sinc}(\\theta)=\\dfrac{\\sin\\theta}{\\theta}$, a sinc <b>não normalizada</b>, com $\\operatorname{sinc}(0)=1$ e zeros em $\\theta=\\pm\\pi,\\pm2\\pi,\\dots$ Nessa convenção, o par do pulso fica $X(j\\omega)=2T_1\\operatorname{sinc}(\\omega T_1)$. Programas de processamento de sinais e muitos livros usam a sinc <b>normalizada</b>, $\\sin(\\pi\\theta)/(\\pi\\theta)$, cujo primeiro zero positivo está em $\\theta=1$ e cujos zeros são os inteiros não nulos. Nela, o mesmo par é escrito com o argumento $\\omega T_1/\\pi$. As duas expressões são iguais, mas os argumentos diferem por um fator $\\pi$. Um argumento copiado de uma convenção para a outra concorda na origem e está errado em todos os outros pontos, por isso a convenção é declarada em cada ponto de uso. O pico $X(j0)=2T_1$ é o mesmo nas duas convenções.'},
{t:'p', text:'A parte do espectro em $|\\omega|<\\pi/T_1$ é o <b>lóbulo principal</b>; sua largura é $2\\pi/T_1$. Além dele, os <b>lóbulos laterais</b> alternam de sinal algébrico e diminuem como $1/|\\omega|$, porque $|2\\sin(\\omega T_1)/\\omega|\\le2/|\\omega|$. Para $T_1=1$, o primeiro lóbulo lateral tem seu extremo onde a derivada de $\\sin\\omega/\\omega$ é zero, isto é, onde $\\tan\\omega=\\omega$, em $\\omega=4.493409$; ali $X=2\\sin(4.493409)/4.493409=-0.434467$.'},
{t:'figrow', n:3, items:[
 {svg:()=>{ const a=ax(Object.assign({w:225,h:180,yr:[-0.75,2.35],xlabel:'\\omega',ylabel:'X',pad:{l:44,r:14,t:28,b:34},yticksOverride:[0,1,2],yticksLeft:true},W_(-4*PI,4*PI,2*PI)));
   a.curve(w=>rectFT(w,1),{color:C.in,n:1600});
   for(let k=1;k<=3;k++){ a.point(k*PI,0,{color:C.err,r:3}); a.point(-k*PI,0,{color:C.err,r:3}); }
   a.point(0,2,{color:C.coral,r:3.4}); return a.svg(); }, cap:'$T_1=1$: pico 2, zeros em $\\pm\\pi,\\pm2\\pi,\\dots$'},
 {svg:()=>{ const a=ax(Object.assign({w:225,h:180,yr:[-3.7,11.6],xlabel:'\\omega',ylabel:'X',pad:{l:48,r:14,t:28,b:34},yticksOverride:[0,5,10],yticksLeft:true},W_(-PI,PI,PI/2)));
   a.curve(w=>rectFT(w,5),{color:C.mid,n:1600}); a.point(0,10,{color:C.coral,r:3.4}); return a.svg(); }, cap:'$T_1=5$: pico 10.'},
 {svg:()=>{ const a=ax(Object.assign({w:225,h:180,yr:[-7.4,23.2],xlabel:'\\omega',ylabel:'X',pad:{l:52,r:14,t:28,b:34},yticksOverride:[0,10,20],yticksLeft:true},W_(-PI/2,PI/2,PI/4)));
   a.curve(w=>rectFT(w,10),{color:C.out,n:1600}); a.point(0,20,{color:C.coral,r:3.4}); return a.svg(); }, cap:'$T_1=10$: pico 20.'}
]},

{t:'ex', hd:'Exemplo 5.6 — a banda passa-baixas ideal', rows:[
 ['Dados','$X(j\\omega)=1$ para $|\\omega|<W$ e 0 caso contrário: a <b>banda passa-baixas ideal</b>, com borda da banda $W$ em rad/s.'],
 ['Pedido','$x(t)$, seu pico e seus zeros.'],
 ['Método','O espectro é dado e é não nulo somente em $-W<\\omega<W$, então aplique a equação de síntese entre esses limites e mantenha o fator $1/2\\pi$.'],
 ['Solução','Substitua o espectro na equação de síntese. Fora de $|\\omega|<W$ ele é nulo, e dentro vale 1: $$x(t)=\\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}X(j\\omega)\\,e^{j\\omega t}\\,\\d\\omega=\\frac{1}{2\\pi}\\int_{-W}^{W}e^{j\\omega t}\\,\\d\\omega.$$ Aqui $t$ é um parâmetro fixo e $\\omega$ é a variável, então, para $t\\neq0$, a primitiva de $e^{j\\omega t}$ é $e^{j\\omega t}/(jt)$: $$\\begin{aligned}x(t)&=\\frac{1}{2\\pi}\\left[\\frac{e^{j\\omega t}}{jt}\\right]_{-W}^{W}\\\\&=\\frac{e^{jWt}-e^{-jWt}}{2\\pi jt}\\\\&=\\frac{2j\\sin(Wt)}{2\\pi jt}\\\\&=\\frac{\\sin(Wt)}{\\pi t}.\\end{aligned}$$ A terceira linha é novamente a fórmula de Euler, $e^{j\\theta}-e^{-j\\theta}=2j\\sin\\theta$ com $\\theta=Wt$; o $2j$ então se cancela com o $2\\pi j$. Com a sinc não normalizada, $\\operatorname{sinc}(\\theta)=\\sin\\theta/\\theta$, multiplique e divida por $W$: $$x(t)=\\frac{W}{\\pi}\\cdot\\frac{\\sin(Wt)}{Wt}=\\frac{W}{\\pi}\\operatorname{sinc}(Wt).$$'],
 ['Verificação','Em $t=0$, a integral de síntese é $\\frac{1}{2\\pi}\\int_{-W}^{W}1\\,\\d\\omega=\\frac{2W}{2\\pi}=\\frac{W}{\\pi}$. A regra de L’Hôpital aplicada a $\\sin(Wt)/(\\pi t)$ também dá $\\lim_{t\\to0}W\\cos(Wt)/\\pi=W/\\pi$: 0.5, 1 e 2 para $W=0.5\\pi$, $\\pi$ e $2\\pi$. Os zeros estão onde $\\sin(Wt)=0$ com $t\\neq0$: $t=\\pm k\\pi/W$, $k=1,2,\\dots$, novamente com a origem excluída. Este sinal não é um pulso: ele oscila dos dois lados da origem para sempre, alternando de sinal algébrico.']
]},
{t:'p', text:'Os Exemplos 5.5 e 5.6 são uma mesma afirmação vista duas vezes: um retângulo em um domínio é uma sinc no outro. A Seção 5.4 dá a essa simetria um nome, dualidade, e uma demonstração.'},

{t:'h3', text:'Estreito no tempo, largo na frequência'},
{t:'p', text:'Nomeie primeiro as medidas. Tome a duração total $T=2T_1$ do pulso e sua <b>largura de banda até o primeiro nulo</b> $\\text{BW}=\\pi/T_1$ rad/s, a distância da origem ao primeiro zero. Reduza $T_1$ à metade e o primeiro zero dobra. O produto não depende da largura:'},
{t:'eq', tex:'T\\times\\text{BW}=2T_1\\cdot\\frac{\\pi}{T_1}=2\\pi\\qquad\\text{para qualquer largura}.'},
{t:'p', text:'Para $T_1=1$ o produto é $2\\times\\pi$; para $T_1=1/4$ é $0.5\\times4\\pi$. O pulso quatro vezes mais estreito tem um espectro quatro vezes mais largo e quatro vezes mais baixo.'},
{t:'box', kind:'warn', hd:'O valor depende da forma de onda', html:'O produto é fixo para versões de uma mesma forma de onda com a escala mudada, porque a mudança de escala no tempo altera a duração e a largura em frequência por fatores recíprocos (Seção 5.4). Ele não é uma constante única para todas as formas. Um pulso triangular com a mesma duração total $2T_1$ tem a transformada $T_1\\operatorname{sinc}^{2}(\\omega T_1/2)$, com $\\operatorname{sinc}(\\theta)=\\sin\\theta/\\theta$, porque esse triângulo é a convolução de dois retângulos de meia largura $T_1/2$ e a convolução multiplica as transformadas (Seção 5.5). Seu primeiro nulo está onde $\\omega T_1/2=\\pi$, isto é, em $\\omega=2\\pi/T_1$, então seu produto é $2T_1\\cdot2\\pi/T_1=4\\pi$. Em geral, estreitar um sinal no tempo alarga seu espectro; as duas larguras não podem ser feitas arbitrariamente pequenas.'},

{t:'h3', text:'Limitação no tempo e limitação em banda'},
{t:'p', text:'Um sinal é <b>de banda limitada</b> quando $X(j\\omega)=0$ para todo $|\\omega|>W$, para algum $W$ finito. Ser pequeno não basta; o espectro deve ser exatamente zero. O sinal $\\sin(3t)/(\\pi t)$ é de banda limitada: pelo Exemplo 5.6 com $W=3$, sua transformada é 1 para $|\\omega|<3$ e 0 além disso.'},
{t:'eq', tex:'\\text{duração finita}\\;\\Longrightarrow\\;\\text{não é de banda limitada}.'},
{t:'p', text:'Essa implicação é um teorema. Lida de trás para frente, ela diz que um sinal de banda limitada não pode ter duração finita. O pulso do Exemplo 5.5 a ilustra: sua duração é finita, e sua transformada sinc é não nula em frequências arbitrariamente altas. A recíproca é falsa: duração infinita não garante nada. O sinal $e^{-|t|}$ dura para sempre, e sua transformada $2/(1+\\omega^{2})$ é estritamente positiva em toda frequência finita; em $\\omega=10^{6}$ ela vale cerca de $2\\times10^{-12}$, pequena, mas não nula. O Capítulo 7 depende dessa diferença.'},

/* =================================================== 5.3 */
{t:'h2', num:'5.3', text:'Sinais periódicos'},
{t:'p', text:'Um sinal periódico tem uma série de Fourier, e a série pode ser transformada termo a termo. A linearidade leva a transformada para dentro da soma e para além de cada constante $a_k$. Cada termo é então uma exponencial complexa na frequência $k\\omega_0$, e o Exemplo 5.2 dá sua transformada, $e^{jk\\omega_0t}\\leftrightarrow2\\pi\\delta(\\omega-k\\omega_0)$:'},
{t:'eq', tex:'\\begin{aligned}X(j\\omega)&=\\mathcal{F}\\Bigl\\{\\sum_{k=-\\infty}^{\\infty}a_ke^{jk\\omega_0t}\\Bigr\\}\\\\&=\\sum_{k=-\\infty}^{\\infty}a_k\\,\\mathcal{F}\\{e^{jk\\omega_0t}\\}\\\\&=\\sum_{k=-\\infty}^{\\infty}a_k\\cdot2\\pi\\,\\delta(\\omega-k\\omega_0).\\end{aligned}'},
{t:'eqbox', cap:'Transformada de um sinal periódico',
 tex:['x(t)=\\sum_{k=-\\infty}^{\\infty}a_ke^{jk\\omega_0t}\\;\\longleftrightarrow\\;X(j\\omega)=\\sum_{k=-\\infty}^{\\infty}2\\pi a_k\\,\\delta(\\omega-k\\omega_0),\\qquad\\omega_0=\\frac{2\\pi}{T_0}'],
 after:'O espectro é um trem de impulsos nas harmônicas $k\\omega_0$, e o impulso em $k\\omega_0$ tem peso $2\\pi a_k$. O coeficiente e o peso são objetos diferentes: $a_k$ multiplica uma exponencial unitária, enquanto $2\\pi a_k$ é a área de um impulso em um espectro. Apresentar os coeficientes como a transformada perde um fator $2\\pi$ em cada harmônica. Uma constante $x(t)=3$, por exemplo, tem $a_0=3$ e um impulso de peso $2\\pi a_0=6\\pi$ em $\\omega=0$.'},

{t:'ex', hd:'Exemplo 5.7 — o espectro de raias de uma onda quadrada', rows:[
 ['Dados','A onda retangular do Capítulo 4: valor 1 em $|t|<T_1$ em cada período $T$, com $T_1=1$, para $T=8T_1$, $16T_1$ e $32T_1$.'],
 ['Pedido','Os pesos dos impulsos, o espaçamento e o peso em $\\omega=0$ para cada período.'],
 ['Método','Tome os coeficientes $a_k$ da onda retangular do Capítulo 4. Multiplique cada um por $2\\pi$ e coloque um impulso em $k\\omega_0$.'],
 ['Solução','Os coeficientes são $a_0=2T_1/T$ e $a_k=\\sin(k\\omega_0T_1)/(k\\pi)$ para $k\\neq0$. Multiplique por $2\\pi$; o $\\pi$ de $a_k$ se cancela com o $2\\pi$: $$\\begin{aligned}2\\pi a_k&=2\\pi\\cdot\\frac{\\sin(k\\omega_0T_1)}{k\\pi}=\\frac{2\\sin(k\\omega_0T_1)}{k},\\\\2\\pi a_0&=2\\pi\\cdot\\frac{2T_1}{T}=\\frac{4\\pi T_1}{T}.\\end{aligned}$$ Com $T_1=1$, o espaçamento é $\\omega_0=2\\pi/T$ e o peso na origem é $4\\pi/T$: $$\\begin{aligned}T=8T_1:&\\quad\\omega_0=\\pi/4=0.785398,\\quad2\\pi a_0=\\pi/2=1.5708,\\\\T=16T_1:&\\quad\\omega_0=\\pi/8=0.392699,\\quad2\\pi a_0=\\pi/4=0.7854,\\\\T=32T_1:&\\quad\\omega_0=\\pi/16=0.196350,\\quad2\\pi a_0=\\pi/8=0.3927.\\end{aligned}$$ Cada duplicação do período reduz à metade o espaçamento e todos os pesos.'],
 ['Verificação','Para $T=8T_1$ os pesos são $2\\sin(k\\pi/4)/k$. Em $k=\\pm4$ e $\\pm8$ o seno é $\\sin(\\pm\\pi)=0$ ou $\\sin(\\pm2\\pi)=0$, então esses impulsos desaparecem. Os pesos são pares em $k$. Para $k=5,6,7$ o ângulo $k\\pi/4$ fica entre $\\pi$ e $2\\pi$, então o seno é negativo, e os impulsos em $k=\\pm5,\\pm6,\\pm7$ apontam para baixo. Um gráfico de $|a_k|$ esconderia os dois fatos. Os pesos ficam sobre a envoltória $\\omega_0\\cdot2\\sin(\\omega T_1)/\\omega$, cuja forma não muda com $T$: esta é a dedução da Seção 5.1, feita três vezes.']
]},
{t:'fig', svg:()=>{
  const a=ax(Object.assign({w:700,h:200,yr:[-0.65,1.85],xlabel:WL,ylabel:'X(j\\omega)',yticksOverride:[0,0.5,1,1.5],yticksLeft:true},W_(-5*PI/4,5*PI/4,PI/4)));
  const w0=2*PI/8;
  for(let k=-5;k<=5;k++){ const wt=2*PI*aSq(k,8,1); if(Math.abs(wt)<1e-9) continue;
    a.impulse(k*w0,wt,{color:C.in,label:false}); }
  a.curve(w=>w0*rectFT(w,1),{color:C.coral,width:1.3,dash:'4 5',n:1200});
  return a.svg(); },
  cap:'A onda quadrada com $T=8T_1$: impulsos de peso $2\\pi a_k$ em $k\\pi/4$ amostram a envoltória tracejada. O impulso em $\\pm\\pi$ está ausente, e os impulsos em $\\pm5\\pi/4$ apontam para baixo.'},

{t:'ex', hd:'Exemplo 5.8 — o espectro de raias de um cosseno', rows:[
 ['Dados','$x(t)=4\\cos(3\\pi t)$.'],
 ['Pedido','$X(j\\omega)$.'],
 ['Método','Um cosseno é uma soma de duas exponenciais complexas. Expanda-o com a relação de Euler e transforme cada exponencial com $e^{j\\omega_0t}\\leftrightarrow2\\pi\\delta(\\omega-\\omega_0)$.'],
 ['Solução','A relação de Euler $\\cos\\theta=\\tfrac12(e^{j\\theta}+e^{-j\\theta})$ com $\\theta=3\\pi t$ dá $$4\\cos(3\\pi t)=4\\cdot\\tfrac12\\bigl(e^{j3\\pi t}+e^{-j3\\pi t}\\bigr)=2e^{j3\\pi t}+2e^{-j3\\pi t}.$$ Transforme cada exponencial e multiplique pelo seu coeficiente: $$\\begin{aligned}\\mathcal{F}\\{4\\cos(3\\pi t)\\}&=2\\cdot2\\pi\\,\\delta(\\omega-3\\pi)+2\\cdot2\\pi\\,\\delta(\\omega+3\\pi)\\\\&=4\\pi\\,\\delta(\\omega-3\\pi)+4\\pi\\,\\delta(\\omega+3\\pi).\\end{aligned}$$'],
 ['Verificação','Há dois impulsos, um em $+3\\pi$ e um em $-3\\pi$, cada um de peso $4\\pi=12.5664$. Na linguagem da série de Fourier, $a_{\\pm1}=2$ e cada peso é $2\\pi a_{\\pm1}=4\\pi$. Para um cosseno de amplitude unitária, os mesmos passos dão $\\cos(\\omega_0t)\\leftrightarrow\\pi\\delta(\\omega-\\omega_0)+\\pi\\delta(\\omega+\\omega_0)$.']
]},

{t:'page'},
{t:'ex', hd:'Exemplo 5.9 — o espectro de raias de um seno', rows:[
 ['Dados','$x(t)=6\\sin(4\\pi t)$.'],
 ['Pedido','$X(j\\omega)$, e se seus pesos são reais ou imaginários.'],
 ['Método','Como no Exemplo 5.8, com a relação de Euler para o seno, $\\sin\\theta=\\tfrac{1}{2j}(e^{j\\theta}-e^{-j\\theta})$.'],
 ['Solução','Com $\\theta=4\\pi t$: $$6\\sin(4\\pi t)=\\frac{6}{2j}\\,e^{j4\\pi t}-\\frac{6}{2j}\\,e^{-j4\\pi t}=\\frac{3}{j}\\,e^{j4\\pi t}-\\frac{3}{j}\\,e^{-j4\\pi t}.$$ Transforme cada exponencial e multiplique pelo seu coeficiente: $$\\begin{aligned}\\mathcal{F}\\{6\\sin(4\\pi t)\\}&=\\frac{3}{j}\\cdot2\\pi\\,\\delta(\\omega-4\\pi)-\\frac{3}{j}\\cdot2\\pi\\,\\delta(\\omega+4\\pi)\\\\&=\\frac{6\\pi}{j}\\,\\delta(\\omega-4\\pi)-\\frac{6\\pi}{j}\\,\\delta(\\omega+4\\pi).\\end{aligned}$$ Como $1/j=-j$, os pesos são $-j6\\pi$ em $+4\\pi$ e $+j6\\pi$ em $-4\\pi$: imaginários, de módulo $6\\pi=18.8496$, com sinais algébricos opostos nos dois lados.'],
 ['Verificação','O sinal é real, então sua transformada deve satisfazer $X(-j\\omega)=X^{*}(j\\omega)$ (Seção 5.4). O peso em $-4\\pi$ é $j6\\pi$, e o conjugado do peso em $+4\\pi$ é $(-j6\\pi)^{*}=j6\\pi$. Eles concordam. Um espectro só com o impulso em $+4\\pi$ pertenceria a um sinal complexo.']
]},

{t:'ex', hd:'Exemplo 5.10 — uma constante, um cosseno e um seno', rows:[
 ['Dados','$x(t)=5+4\\cos(3\\pi t)+6\\sin(4\\pi t)$.'],
 ['Pedido','$X(j\\omega)$, desenhada de modo que tanto o tamanho quanto a fase possam ser lidos.'],
 ['Método','Linearidade: transforme os três termos separadamente e some. A constante é o caso $\\omega_0=0$ do Exemplo 5.2; os outros dois termos são os Exemplos 5.8 e 5.9.'],
 ['Solução','A constante dá $5\\cdot2\\pi\\,\\delta(\\omega)=10\\pi\\,\\delta(\\omega)$. Some os resultados dos Exemplos 5.8 e 5.9: $$\\begin{aligned}X(j\\omega)=10\\pi\\delta(\\omega)&+4\\pi\\delta(\\omega-3\\pi)+4\\pi\\delta(\\omega+3\\pi)\\\\&+\\frac{6\\pi}{j}\\delta(\\omega-4\\pi)-\\frac{6\\pi}{j}\\delta(\\omega+4\\pi).\\end{aligned}$$'],
 ['Verificação','O sinal é real, então a magnitude deve ser par em $\\omega$ e a fase, ímpar. Magnitudes: $10\\pi=31.4159$ em 0, $4\\pi=12.5664$ em $\\pm3\\pi$ e $6\\pi=18.8496$ em $\\pm4\\pi$. Fases: 0, exceto em $\\pm4\\pi$, onde valem $\\mp\\pi/2$ porque $1/j=-j$. As duas condições são satisfeitas.']
]},
{t:'figrow', n:2, items:[
 {svg:()=>{ const a=ax({w:340,h:190,xr:[-5*PI,5*PI],xticksOverride:[-4*PI,-3*PI,0,3*PI,4*PI],xtickfmt:piTick,yr:[-3,36],xlabel:'\\omega',ylabel:'|X(j\\omega)|',
     yticksOverride:[12.566,18.850,31.416],ytickfmt:v=>v.toFixed(2),yticksLeft:true,pad:{l:60,r:18,t:28,b:34}});
   a.impulse(0,10*PI,{color:C.in,label:false});
   [3*PI,-3*PI].forEach(w=>a.impulse(w,4*PI,{color:C.in,label:false}));
   [4*PI,-4*PI].forEach(w=>a.impulse(w,6*PI,{color:C.in,label:false})); return a.svg(); },
  cap:'A magnitude, par em $\\omega$. Ela não distingue o cosseno do seno.'},
 {svg:()=>{ const a=ax({w:340,h:190,xr:[-5*PI,5*PI],xticksOverride:[-4*PI,-3*PI,0,3*PI,4*PI],xtickfmt:piTick,yr:[-2.1,2.1],xlabel:'\\omega',ylabel:'\\angle X(j\\omega)',
     yticksOverride:[-1.5708,1.5708],ytickfmt:v=>v.toFixed(2),yticksLeft:true,pad:{l:60,r:18,t:28,b:34}});
   a.stem([[-4*PI,PI/2],[-3*PI,0],[0,0],[3*PI,0],[4*PI,-PI/2]],{color:C.mid,r:3.6,showZero:true}); return a.svg(); },
  cap:'A fase em rad, ímpar em $\\omega$. Ela separa o seno do cosseno.'}
]},
{t:'box', kind:'warn', hd:'Como desenhar um espectro complexo', html:'Três pesos são reais e dois são imaginários. Um único eixo vertical não pode representar ao mesmo tempo valores reais com sinal algébrico e valores imaginários com sinal algébrico. Trace magnitude e fase, ou parte real e parte imaginária, e indique na legenda o par escolhido.'},

{t:'ex', hd:'Exemplo 5.11 — o trem de impulsos', rows:[
 ['Dados','$x(t)=\\sum_{k=-\\infty}^{\\infty}\\delta(t-kT)$, um impulso unitário a cada $T$ segundos.'],
 ['Pedido','$X(j\\omega)$.'],
 ['Método','O sinal é periódico, então sua transformada é um impulso em cada harmônica. Encontre seus coeficientes da série de Fourier $a_k$ em um período que contenha exatamente um impulso e depois dê a cada impulso o peso $2\\pi a_k$.'],
 ['Solução','O sinal se repete a cada $T$, então $\\omega_0=2\\pi/T$. Aplique a equação de análise da série de Fourier no período $-T/2<t<T/2$. Esse intervalo contém exatamente um impulso, o de $t=0$, então dentro dele o sinal é simplesmente $\\delta(t)$, e o peneiramento avalia a exponencial em $t=0$: $$\\begin{aligned}a_k&=\\frac{1}{T}\\int_{-T/2}^{T/2}\\sum_{m}\\delta(t-mT)\\,e^{-jk\\omega_0t}\\,\\d t\\\\&=\\frac{1}{T}\\int_{-T/2}^{T/2}\\delta(t)\\,e^{-jk\\omega_0t}\\,\\d t\\\\&=\\frac{1}{T}e^{0}=\\frac{1}{T}\\qquad\\text{para todo }k.\\end{aligned}$$ Agora use a transformada de um sinal periódico: cada harmônica $k\\omega_0=2\\pi k/T$ tem um impulso de peso $2\\pi a_k=2\\pi/T$: $$\\begin{aligned}X(j\\omega)&=\\sum_{k}2\\pi a_k\\,\\delta(\\omega-k\\omega_0)\\\\&=\\sum_{k}\\frac{2\\pi}{T}\\,\\delta\\!\\left(\\omega-\\frac{2\\pi k}{T}\\right).\\end{aligned}$$ Logo $$\\sum_{k}\\delta(t-kT)\\;\\longleftrightarrow\\;\\frac{2\\pi}{T}\\sum_{k}\\delta\\!\\left(\\omega-\\frac{2\\pi k}{T}\\right).$$'],
 ['Verificação','O espaçamento e o peso são o mesmo número, $2\\pi/T$: $6.2832$ para $T=1$ e $3.1416$ para $T=2$. Afastar os impulsos duas vezes mais no tempo os aproxima duas vezes mais na frequência e reduz sua altura à metade. Este único par é o mecanismo por trás da amostragem, no Capítulo 7. Os limites devem conter exatamente um impulso; escrever ambos como $-T/2$ não contém nenhum.']
]},

/* =================================================== 5.4 */
{t:'h2', num:'5.4', text:'Propriedades'},
{t:'p', text:'Cada propriedade abaixo diz o que uma operação sobre um sinal faz com sua transformada. Cada uma é demonstrada a partir da equação de análise ou da equação de síntese. Com as propriedades, um único par básico serve a toda uma família de sinais. A Seção 5.7 as reúne em uma tabela.'},

{t:'h3', text:'Linearidade e deslocamento no tempo'},
{t:'p', text:'A equação de análise é uma integral, e a integração é linear, então $a\\,x_1(t)+b\\,x_2(t)\\leftrightarrow a\\,X_1(j\\omega)+b\\,X_2(j\\omega)$ para quaisquer constantes $a$ e $b$.'},
{t:'p', text:'Para o deslocamento no tempo, coloque $x(t-t_0)$ na equação de análise e substitua $\\tau=t-t_0$, de modo que $t=\\tau+t_0$ e $\\d t=\\d\\tau$. Os limites são infinitos e não se movem, porque $\\tau\\to\\pm\\infty$ exatamente quando $t\\to\\pm\\infty$. Em seguida, separe a exponencial e coloque para fora da integral o fator que não depende de $\\tau$:'},
{t:'eq', tex:'\\begin{aligned}\\mathcal{F}\\{x(t-t_0)\\}&=\\int_{-\\infty}^{\\infty}x(t-t_0)\\,e^{-j\\omega t}\\,\\d t\\\\&=\\int_{-\\infty}^{\\infty}x(\\tau)\\,e^{-j\\omega(\\tau+t_0)}\\,\\d\\tau\\\\&=e^{-j\\omega t_0}\\int_{-\\infty}^{\\infty}x(\\tau)\\,e^{-j\\omega\\tau}\\,\\d\\tau\\\\&=e^{-j\\omega t_0}X(j\\omega).\\end{aligned}'},
{t:'p', text:'A última integral é a equação de análise com $\\tau$ como variável muda, então ela é $X(j\\omega)$. Como $|e^{-j\\omega t_0}|=1$, nenhuma magnitude muda em nenhuma frequência. Um atraso de $t_0$ segundos acrescenta a fase linear $-\\omega t_0$: um atraso de 2 s muda a fase em $\\omega=1$ rad/s de $-2$ rad.'},

{t:'ex', hd:'Exemplo 5.12 — uma soma de pulsos deslocados', rows:[
 ['Dados','$x_1(t)=1$ em $|t|<2$ e $x_2(t)=1$ em $|t|<1$, ambos nulos nos demais pontos, e $x_3(t)=2x_1(t-4)+x_2(t-3)$.'],
 ['Pedido','$X_3(j\\omega)$ e $X_3(j0)$.'],
 ['Método','Transforme cada pulso com o Exemplo 5.5. Aplique o deslocamento no tempo a cada um e depois some usando a linearidade.'],
 ['Solução','O Exemplo 5.5 com $T_1=2$ e $T_1=1$ dá $$X_1(j\\omega)=\\frac{2\\sin(2\\omega)}{\\omega},\\qquad X_2(j\\omega)=\\frac{2\\sin\\omega}{\\omega}.$$ O deslocamento no tempo dá $x_1(t-4)\\leftrightarrow e^{-j4\\omega}X_1(j\\omega)$ e $x_2(t-3)\\leftrightarrow e^{-j3\\omega}X_2(j\\omega)$. A linearidade os soma com seus coeficientes: $$X_3(j\\omega)=2e^{-j4\\omega}\\,\\frac{2\\sin(2\\omega)}{\\omega}+e^{-j3\\omega}\\,\\frac{2\\sin\\omega}{\\omega}.$$'],
 ['Verificação','Em $\\omega=0$, a equação de análise fica $X(j0)=\\int x(t)\\,\\d t$, a área. Aqui $e^{0}=1$, $X_1(j0)=2T_1=4$ e $X_2(j0)=2$, então $X_3(j0)=2\\cdot4+2=10$. No tempo, $x_1(t-4)$ vale 1 em $2<t<6$ e $x_2(t-3)$ vale 1 em $2<t<4$. Assim, $x_3$ vale $2+1=3$ em $2<t<4$ e $2$ em $4<t<6$, com área $3\\cdot2+2\\cdot2=10$. Os dois valores concordam.']
]},
{t:'fig', svg:()=>{
  const a=ax({w:700,h:170,xr:[-1,8],yr:[-0.35,3.7],xlabel:'t\\;[\\text{s}]',ylabel:'x_3(t)',yticksOverride:[0,1,2,3],xtarget:9});
  a.area(t=>2*rectp(t-4,2)+rectp(t-3,1),-1,8,{color:C.in+'24',n:900});
  a.curve(t=>2*rectp(t-4,2)+rectp(t-3,1),{color:C.in,n:3000});
  return a.svg(); },
  cap:'$x_3(t)$ vale $3$ em $2<t<4$ e $2$ em $4<t<6$. A área sombreada é $10$.'},

{t:'h3', text:'Deslocamento na frequência'},
{t:'p', text:'Comece pela expressão que a propriedade enuncia, $e^{+j\\omega_0t}x(t)$, em que $\\omega_0$ é uma frequência fixa. Combine as duas exponenciais antes de qualquer outra coisa. O expoente se torna $-j(\\omega-\\omega_0)t$, que é a integral de análise lida em $\\omega-\\omega_0$, e nenhuma substituição é necessária:'},
{t:'eq', tex:'\\begin{aligned}\\mathcal{F}\\{e^{j\\omega_0t}x(t)\\}&=\\int_{-\\infty}^{\\infty}e^{j\\omega_0t}x(t)\\,e^{-j\\omega t}\\,\\d t\\\\&=\\int_{-\\infty}^{\\infty}x(t)\\,e^{-j(\\omega-\\omega_0)t}\\,\\d t\\\\&=X\\bigl(j(\\omega-\\omega_0)\\bigr).\\end{aligned}'},
{t:'p', text:'Todo o espectro se desloca de $\\omega_0$. Se $Y(j\\omega)=1$ em $|\\omega|<2\\pi$, então $e^{j\\pi t}y(t)$ tem sua banda em $-\\pi<\\omega<3\\pi$. O operando é uma exponencial complexa no <b>tempo</b> com uma frequência fixa $\\omega_0$. O fator do deslocamento no tempo, $e^{-j\\omega t_0}$, tem um <b>tempo</b> fixo e multiplica o espectro; começar esta demonstração com ele demonstra outro enunciado.'},

{t:'h3', text:'Conjugação e a simetria de um sinal real'},
{t:'p', text:'Conjugação. O conjugado de uma integral é a integral do conjugado, e conjugar um produto conjuga cada fator. O conjugado de $e^{-j\\omega t}$ é $e^{+j\\omega t}$, que é o núcleo da análise avaliado em $-\\omega$:'},
{t:'eq', tex:'\\begin{aligned}\\mathcal{F}\\{x^{*}(t)\\}&=\\int_{-\\infty}^{\\infty}x^{*}(t)\\,e^{-j\\omega t}\\,\\d t\\\\&=\\Bigl[\\int_{-\\infty}^{\\infty}x(t)\\,e^{+j\\omega t}\\,\\d t\\Bigr]^{*}\\\\&=\\Bigl[\\int_{-\\infty}^{\\infty}x(t)\\,e^{-j(-\\omega)t}\\,\\d t\\Bigr]^{*}=\\bigl[X(-j\\omega)\\bigr]^{*}=X^{*}(-j\\omega).\\end{aligned}'},
{t:'p', text:'Reflexão no tempo. Coloque $x(-t)$ na equação de análise e substitua $\\tau=-t$, de modo que $t=-\\tau$ e $\\d t=-\\d\\tau$. Quando $t$ vai de $-\\infty$ a $\\infty$, $\\tau$ vai de $\\infty$ a $-\\infty$, então os limites chegam invertidos. Trocá-los de volta absorve o sinal de menos de $\\d t=-\\d\\tau$:'},
{t:'eq', tex:'\\begin{aligned}\\mathcal{F}\\{x(-t)\\}&=\\int_{-\\infty}^{\\infty}x(-t)\\,e^{-j\\omega t}\\,\\d t\\\\&=\\int_{\\infty}^{-\\infty}x(\\tau)\\,e^{-j\\omega(-\\tau)}\\,(-\\d\\tau)\\\\&=\\int_{-\\infty}^{\\infty}x(\\tau)\\,e^{-j(-\\omega)\\tau}\\,\\d\\tau=X(-j\\omega).\\end{aligned}'},
{t:'p', text:'Um sinal real. Se $x$ é real, então $x^{*}(t)=x(t)$, e os dois lados da propriedade de conjugação têm a mesma transformada: $X(j\\omega)=X^{*}(-j\\omega)$ ou, conjugando os dois lados, $X(-j\\omega)=X^{*}(j\\omega)$. Tudo decorre dessa única linha. Escreva $X(j\\omega)=R(\\omega)+jI(\\omega)$ com $R$ e $I$ reais. Então $X(-j\\omega)=R(-\\omega)+jI(-\\omega)$ e $X^{*}(j\\omega)=R(\\omega)-jI(\\omega)$. Igualar as partes reais e as partes imaginárias dá $R(-\\omega)=R(\\omega)$ e $I(-\\omega)=-I(\\omega)$: a parte real de $X$ é par e a parte imaginária é ímpar. Tomando o módulo e o ângulo da mesma equação, $|X(-j\\omega)|=|X^{*}(j\\omega)|=|X(j\\omega)|$ e $\\angle X(-j\\omega)=\\angle X^{*}(j\\omega)=-\\angle X(j\\omega)$: a magnitude é par e a fase é ímpar. Por exemplo, se $x$ é real e $X(j2)=3-4j$, então $X(-j2)=3+4j$.'},
{t:'p', text:'Um sinal real e par. A paridade dá $x(-t)=x(t)$, então, pela reflexão no tempo, $X(-j\\omega)=X(j\\omega)$. Ser real dá $X(-j\\omega)=X^{*}(j\\omega)$. Juntas, essas igualdades dão $X(j\\omega)=X^{*}(j\\omega)$, então $X$ é real; e $X(-j\\omega)=X(j\\omega)$ diz que ela é par. Um sinal real e ímpar tem $x(-t)=-x(t)$, então $X(-j\\omega)=-X(j\\omega)$. Com $X(-j\\omega)=X^{*}(j\\omega)$, isso dá $X^{*}(j\\omega)=-X(j\\omega)$, então $X$ é puramente imaginária, e ímpar.'},
{t:'box', kind:'warn', hd:'Real não significa fase zero', html:'Uma transformada real pode ser negativa. Onde $X(j\\omega)<0$, a magnitude é $-X$ e a fase é $\\pi$, não 0. Só uma transformada real e não negativa tem fase zero em toda parte. A sinc do pulso retangular é o contraexemplo padrão: ela é real, e seus lóbulos laterais são negativos alternadamente.'},

{t:'h3', text:'Partes par e ímpar'},
{t:'p', text:'Para um sinal real, transforme a parte par $\\Ev\\{x\\}=\\tfrac12[x(t)+x(-t)]$ pela linearidade. A reflexão no tempo dá $x(-t)\\leftrightarrow X(-j\\omega)$ e, para um sinal real, $X(-j\\omega)=X^{*}(j\\omega)$. Somar um número complexo ao seu conjugado deixa o dobro da parte real:'},
{t:'eq', tex:'\\begin{aligned}\\mathcal{F}\\{\\Ev\\{x\\}\\}&=\\tfrac12\\bigl[X(j\\omega)+X(-j\\omega)\\bigr]=\\tfrac12\\bigl[X(j\\omega)+X^{*}(j\\omega)\\bigr]=\\operatorname{Re}\\{X(j\\omega)\\},\\\\\\mathcal{F}\\{\\Od\\{x\\}\\}&=\\tfrac12\\bigl[X(j\\omega)-X(-j\\omega)\\bigr]=\\tfrac12\\bigl[X(j\\omega)-X^{*}(j\\omega)\\bigr]=j\\operatorname{Im}\\{X(j\\omega)\\}.\\end{aligned}'},
{t:'p', text:'A segunda linha usa $X-X^{*}=2j\\operatorname{Im}\\{X\\}$. Dividir um sinal real em partes par e ímpar divide seu espectro em partes real e imaginária. As duas regras de simetria acima são os casos em que uma das partes está ausente: um sinal real e ímpar não tem parte par, então $X=j\\operatorname{Im}\\{X\\}$ é imaginária e ímpar. Verifique isso em $x(t)=e^{-at}u(t)$. Sua parte par é $\\tfrac12[e^{-at}u(t)+e^{at}u(-t)]=\\tfrac12e^{-a|t|}$, e sua parte ímpar é $\\tfrac12[e^{-at}u(t)-e^{at}u(-t)]=\\tfrac12\\operatorname{sgn}(t)e^{-a|t|}$. Transforme cada parte a partir dos pares já encontrados. A segunda usa $e^{at}u(-t)\\leftrightarrow1/(a-j\\omega)$, que é o Exemplo 5.3 refletido no tempo. Em seguida, compare com as partes real e imaginária de $1/(a+j\\omega)$, obtidas multiplicando numerador e denominador por $a-j\\omega$:'},
{t:'eq', tex:'\\begin{aligned}\\tfrac12e^{-a|t|}&\\;\\longleftrightarrow\\;\\tfrac12\\cdot\\frac{2a}{a^{2}+\\omega^{2}}=\\frac{a}{a^{2}+\\omega^{2}},\\\\\\tfrac12\\operatorname{sgn}(t)e^{-a|t|}&\\;\\longleftrightarrow\\;\\tfrac12\\Bigl[\\frac{1}{a+j\\omega}-\\frac{1}{a-j\\omega}\\Bigr]=\\tfrac12\\cdot\\frac{-2j\\omega}{a^{2}+\\omega^{2}}=\\frac{-j\\omega}{a^{2}+\\omega^{2}},\\\\\\frac{1}{a+j\\omega}&=\\frac{a-j\\omega}{(a+j\\omega)(a-j\\omega)}=\\frac{a}{a^{2}+\\omega^{2}}+j\\,\\frac{-\\omega}{a^{2}+\\omega^{2}}.\\end{aligned}'},
{t:'p', text:'A parte par dá exatamente $\\operatorname{Re}\\{1/(a+j\\omega)\\}$ e a parte ímpar dá exatamente $j\\operatorname{Im}\\{1/(a+j\\omega)\\}$, como a propriedade afirma.'},

{t:'page'},
{t:'h3', text:'Diferenciação na frequência'},
{t:'p', text:'Derive a integral de análise em relação a $\\omega$. Agora $t$ é a variável de integração e fica fixo, e a derivada de $e^{-j\\omega t}$ em relação a $\\omega$ é $-jt\\,e^{-j\\omega t}$:'},
{t:'eq', tex:'\\begin{aligned}\\frac{\\d X(j\\omega)}{\\d\\omega}&=\\int_{-\\infty}^{\\infty}x(t)\\,\\frac{\\partial}{\\partial\\omega}e^{-j\\omega t}\\,\\d t\\\\&=\\int_{-\\infty}^{\\infty}\\bigl[-jt\\,x(t)\\bigr]e^{-j\\omega t}\\,\\d t=\\mathcal{F}\\{-jt\\,x(t)\\}.\\end{aligned}'},
{t:'p', text:'Logo $\\d X/\\d\\omega$ é a transformada de $-jt\\,x(t)$. Multiplique os dois lados por $j$ e use $j\\cdot(-j)=1$: $j\\,\\d X/\\d\\omega=\\mathcal{F}\\{t\\,x(t)\\}$, que é a propriedade $t\\,x(t)\\leftrightarrow j\\,\\d X(j\\omega)/\\d\\omega$. Ela dá o par de $te^{-at}u(t)$ a partir do par de $e^{-at}u(t)$ sem outra integral de transformada. Escreva $1/(a+j\\omega)=(a+j\\omega)^{-1}$ e use a regra da cadeia, com $\\d(a+j\\omega)/\\d\\omega=j$:'},
{t:'eq', tex:'\\begin{aligned}\\mathcal{F}\\{te^{-at}u(t)\\}&=j\\,\\frac{\\d}{\\d\\omega}\\Bigl[\\frac{1}{a+j\\omega}\\Bigr]=j\\cdot\\frac{-1\\cdot j}{(a+j\\omega)^{2}}\\\\&=\\frac{-j^{2}}{(a+j\\omega)^{2}}=\\frac{1}{(a+j\\omega)^{2}},\\qquad a>0.\\end{aligned}'},
{t:'p', text:'Verifique o resultado em $\\omega=0$ com $a=1$. O par dá $1/(1+j0)^{2}=1$. A área de $te^{-t}u(t)$, por partes com a primitiva $-(t+1)e^{-t}$, é $\\bigl[-(t+1)e^{-t}\\bigr]_{0}^{\\infty}=0-(-1)=1$. O sinal $te^{-t}u(t)$ começa em 0 e tem pico em $t=1$, onde vale $e^{-1}\\approx0.37$.'},

{t:'h3', text:'Diferenciação no tempo'},
{t:'p', text:'Derive a <b>equação de síntese</b>, não o sinal. À direita, o único fator que depende de $t$ é $e^{j\\omega t}$, e $\\omega$ é a variável de integração, então fica fixo. A derivada de $e^{j\\omega t}$ em relação a $t$ é $j\\omega e^{j\\omega t}$:'},
{t:'eq', tex:'\\begin{aligned}\\frac{\\d}{\\d t}x(t)&=\\frac{\\d}{\\d t}\\Bigl[\\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}X(j\\omega)\\,e^{j\\omega t}\\,\\d\\omega\\Bigr]\\\\&=\\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}X(j\\omega)\\,\\frac{\\partial}{\\partial t}e^{j\\omega t}\\,\\d\\omega\\\\&=\\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}\\bigl[j\\omega X(j\\omega)\\bigr]e^{j\\omega t}\\,\\d\\omega.\\end{aligned}'},
{t:'p', text:'A última linha é a equação de síntese aplicada à função $j\\omega X(j\\omega)$. Logo $j\\omega X(j\\omega)$ é a transformada de $\\d x/\\d t$. Se $X(j2)=0.5$, por exemplo, a transformada de $\\d x/\\d t$ em $\\omega=2$ é $j2\\cdot0.5=j$. Derivar de novo multiplica por outro $j\\omega$ e, após $n$ derivadas:'},
{t:'eq', tex:'\\frac{\\d^{n}x}{\\d t^{n}}\\;\\longleftrightarrow\\;(j\\omega)^{n}X(j\\omega).'},
{t:'p', text:'O fator $j\\omega$ remove as frequências baixas e eleva as altas. Ele também transforma uma equação diferencial em uma equação algébrica em $j\\omega$, o que a Seção 5.6 usa.'},
{t:'box', kind:'err', hd:'Não misture os dois domínios', html:'A equação $\\d x/\\d t=j\\omega\\,x(t)$ é falsa. A frequência $\\omega$ é a variável de integração na equação de síntese; ela não é uma constante do sinal no domínio do tempo. Para $x(t)=e^{-t^{2}}$, $\\d x/\\d t=-2te^{-t^{2}}$ vale $-2e^{-1}=-0.735759$ em $t=1$, enquanto $j\\omega\\,x(t)$ em $t=1$, $\\omega=3$ vale $3e^{-1}j=1.103638j$. A propriedade de diferenciação só é correta na forma deduzida da integral de síntese.'},

{t:'page'},
{t:'ex', hd:'Exemplo 5.13 — o degrau unitário', rows:[
 ['Dados','$u(t)$, que vale 1 para $t>0$ e 0 para $t<0$. Ele não atende a nenhuma das duas condições de existência.'],
 ['Pedido','$U(j\\omega)$.'],
 ['Método','Divida o degrau em sua média e uma parte ímpar: $u(t)=\\tfrac12+\\tfrac12\\operatorname{sgn}(t)$, em que $\\operatorname{sgn}(t)$ vale $+1$ para $t>0$ e $-1$ para $t<0$. A média tem uma transformada conhecida. Obtenha a transformada de $\\operatorname{sgn}(t)$ como o limite de $e^{-a|t|}\\operatorname{sgn}(t)$ quando $a\\to0$, um sinal que tem transformada no sentido usual.'],
 ['Solução','Para $a>0$, o sinal $e^{-a|t|}\\operatorname{sgn}(t)$ é igual a $e^{-at}u(t)$ para $t>0$ e a $-e^{at}u(-t)$ para $t<0$. O Exemplo 5.3 dá $e^{-at}u(t)\\leftrightarrow1/(a+j\\omega)$. O sinal $e^{at}u(-t)$ é esse sinal refletido no tempo, então, pela reflexão no tempo, sua transformada é $1/(a-j\\omega)$. Linearidade e, em seguida, um denominador comum: $$\\begin{aligned}\\mathcal{F}\\{e^{-a|t|}\\operatorname{sgn}(t)\\}&=\\frac{1}{a+j\\omega}-\\frac{1}{a-j\\omega}\\\\&=\\frac{(a-j\\omega)-(a+j\\omega)}{(a+j\\omega)(a-j\\omega)}\\\\&=\\frac{-2j\\omega}{a^{2}+\\omega^{2}}.\\end{aligned}$$ Faça $a\\to0$ com $\\omega\\neq0$ fixo e use $-j=1/j$: $$\\lim_{a\\to0}\\frac{-2j\\omega}{a^{2}+\\omega^{2}}=\\frac{-2j\\omega}{\\omega^{2}}=\\frac{-2j}{\\omega}=\\frac{2}{j\\omega}.$$ Em $\\omega=0$ a transformada é 0 para todo $a$, e ela é ímpar em $\\omega$, então nenhum impulso se forma na origem no limite. Logo $\\operatorname{sgn}(t)\\leftrightarrow2/(j\\omega)$. A média dá $\\tfrac12\\leftrightarrow\\tfrac12\\cdot2\\pi\\delta(\\omega)=\\pi\\delta(\\omega)$. Some as duas partes: $$u(t)\\;\\longleftrightarrow\\;\\pi\\delta(\\omega)+\\tfrac12\\cdot\\frac{2}{j\\omega}=\\frac{1}{j\\omega}+\\pi\\delta(\\omega).$$'],
 ['Verificação','$\\d u/\\d t=\\delta(t)$, cuja transformada é 1. A propriedade de diferenciação multiplica $U$ por $j\\omega$: $$j\\omega\\Bigl[\\frac{1}{j\\omega}+\\pi\\delta(\\omega)\\Bigr]=1+j\\pi\\,\\omega\\delta(\\omega)=1,$$ porque $\\omega\\delta(\\omega)=0\\cdot\\delta(\\omega)=0$. A mesma divisão dá o degrau refletido: $u(-t)=\\tfrac12-\\tfrac12\\operatorname{sgn}(t)\\leftrightarrow\\pi\\delta(\\omega)-1/(j\\omega)$. A média continua sendo $\\tfrac12$; só a parte ímpar troca de sinal algébrico.']
]},

{t:'h3', text:'Integração, e o impulso que ela deixa'},
{t:'p', text:'A integral cumulativa é uma convolução com o degrau unitário. Na integral de convolução, o fator $u(t-\\tau)$ vale 1 para $\\tau<t$ e 0 para $\\tau>t$, então ele corta o limite superior em $t$:'},
{t:'eq', tex:'x(t)*u(t)=\\int_{-\\infty}^{\\infty}x(\\tau)\\,u(t-\\tau)\\,\\d\\tau=\\int_{-\\infty}^{t}x(\\tau)\\,\\d\\tau.'},
{t:'p', text:'A propriedade da convolução da Seção 5.5 multiplica as transformadas, e o Exemplo 5.13 dá a transformada do degrau. No produto, $X(j\\omega)\\delta(\\omega)=X(j0)\\delta(\\omega)$, porque o impulso é nulo fora de $\\omega=0$ e só o valor de $X$ na origem sobrevive. Escrevendo $X(0)$ para $X(j0)$:'},
{t:'eq', tex:'\\begin{aligned}\\mathcal{F}\\Bigl\\{\\int_{-\\infty}^{t}x(\\tau)\\,\\d\\tau\\Bigr\\}&=X(j\\omega)\\Bigl[\\frac{1}{j\\omega}+\\pi\\delta(\\omega)\\Bigr]\\\\&=\\frac{1}{j\\omega}X(j\\omega)+\\pi X(0)\\,\\delta(\\omega).\\end{aligned}'},
{t:'box', kind:'err', hd:'Inclua o termo de impulso quando a área for não nula', html:'$X(0)=\\int x(t)\\,\\d t$ é a área total do sinal. Se essa área é não nula, a integral cumulativa se estabiliza em uma constante não nula, e uma constante tem um impulso em $\\omega=0$. Escrever só $X(j\\omega)/(j\\omega)$ omite essa constante. Para $x(t)=1$ em $0<t<2$, a área é $X(0)=2$, então o termo de impulso é $2\\pi\\,\\delta(\\omega)$. Um pulso de área zero, como $+1$ em $0<t<1$ seguido de $-1$ em $1<t<2$, tem uma integral cumulativa que volta a 0, e nenhum termo de impulso.'},

{t:'ex', hd:'Exemplo 5.14 — uma transformada por diferenciação', rows:[
 ['Dados','$x(t)=1$ para $|t|\\le1$, $x(t)=2-|t|$ para $1<|t|<2$, e $0$ nos demais pontos: um trapézio.'],
 ['Pedido','$X(j\\omega)$.'],
 ['Método','As rampas tornam longa a integral de análise. Em vez disso, derive: $g=\\d x/\\d t$ são dois pulsos, cujas transformadas são conhecidas. Como $x=0$ para $t<-2$, $x$ é a integral cumulativa de $g$, e a propriedade de integração recupera $X$ a partir de $G$.'],
 ['Solução','Derive trecho por trecho. Em $-2<t<-1$, $x=2+t$, então $g=1$. Em $|t|<1$, $x=1$, então $g=0$. Em $1<t<2$, $x=2-t$, então $g=-1$. Nos demais pontos, $g=0$. Seja $p(t)$ o pulso de largura unitária, 1 em $|t|<\\tfrac12$. Então $g(t)=p(t+1.5)-p(t-1.5)$. O Exemplo 5.5 com $T_1=\\tfrac12$ dá $p(t)\\leftrightarrow2\\sin(\\omega/2)/\\omega$. O deslocamento no tempo dá $p(t+1.5)\\leftrightarrow e^{j1.5\\omega}P(j\\omega)$ e $p(t-1.5)\\leftrightarrow e^{-j1.5\\omega}P(j\\omega)$. Linearidade e, em seguida, a fórmula de Euler $e^{j\\theta}-e^{-j\\theta}=2j\\sin\\theta$ com $\\theta=1.5\\omega$: $$\\begin{aligned}G(j\\omega)&=\\bigl(e^{j1.5\\omega}-e^{-j1.5\\omega}\\bigr)\\frac{2\\sin(\\omega/2)}{\\omega}\\\\&=2j\\sin(1.5\\omega)\\cdot\\frac{2\\sin(\\omega/2)}{\\omega}=\\frac{4j\\sin(1.5\\omega)\\sin(\\omega/2)}{\\omega}.\\end{aligned}$$ A área de $g$ é $G(0)=1-1=0$: um pulso para cima, um para baixo. Logo a propriedade de integração não deixa termo de impulso: $$\\begin{aligned}X(j\\omega)&=\\frac{G(j\\omega)}{j\\omega}+\\pi G(0)\\,\\delta(\\omega)\\\\&=\\frac{4j\\sin(1.5\\omega)\\sin(\\omega/2)}{j\\omega\\cdot\\omega}+0=\\frac{4\\sin(1.5\\omega)\\sin(\\omega/2)}{\\omega^{2}}.\\end{aligned}$$'],
 ['Verificação','Para $\\omega$ pequeno, $\\sin(1.5\\omega)\\approx1.5\\omega$ e $\\sin(\\omega/2)\\approx\\omega/2$, então $X(j0)=4\\cdot1.5\\cdot0.5=3$. O trapézio tem lados paralelos 2 e 4 e altura 1, então sua área é $\\tfrac12(2+4)\\cdot1=3$. $X$ é real e par, como $x$. Um segundo caminho: o trapézio é a convolução do pulso de meia largura 1.5 com o pulso de meia largura 0.5, porque a sobreposição deles tem comprimento 1 para $|t|\\le1$ e diminui linearmente até 0 em $|t|=2$. A propriedade da convolução (Seção 5.5) multiplica suas transformadas: $\\frac{2\\sin(1.5\\omega)}{\\omega}\\cdot\\frac{2\\sin(0.5\\omega)}{\\omega}$, o mesmo resultado. Em $\\omega=\\pi$ ela dá $4\\sin(1.5\\pi)\\sin(\\pi/2)/\\pi^{2}=-4/\\pi^{2}=-0.405285$.']
]},
{t:'figrow', n:2, items:[
 {svg:()=>{ const a=ax({w:340,h:170,xr:[-3,3],yr:[-1.5,1.6],xlabel:'t\\;[\\text{s}]',ylabel:'x(t)',yticksOverride:[-1,1],yticksLeft:true,xtarget:7});
   a.curve(t=>{ const u=Math.abs(t); return u<1?1:(u<2?2-u:0); },{color:C.in,n:2400}); return a.svg(); }, cap:'O trapézio $x(t)$.'},
 {svg:()=>{ const a=ax({w:340,h:170,xr:[-3,3],yr:[-1.5,1.6],xlabel:'t\\;[\\text{s}]',ylabel:'g(t)',yticksOverride:[-1,1],yticksLeft:true,xtarget:7});
   a.curve(t=>{ const u=Math.abs(t); return u<1?1:(u<2?2-u:0); },{color:C.in,dash:'7 5',width:1.4,n:2400});
   a.curve(t=>[-2,-1,1,2].some(c=>Math.abs(t-c)<0.004)?NaN:((t>-2&&t<-1)?1:((t>1&&t<2)?-1:0)),{color:C.mid,n:3000}); return a.svg(); },
  cap:'$g=\\d x/\\d t$: pulsos de altura $\\pm1$ onde $x$ é uma rampa.'}
]},

{t:'h3', text:'Mudança de escala no tempo'},
{t:'p', text:'Coloque $x(at)$ na equação de análise e substitua $\\tau=at$, de modo que $t=\\tau/a$ e $\\d t=\\d\\tau/a$. Para $a>0$ os limites mantêm a ordem, pois $\\tau\\to\\pm\\infty$ quando $t\\to\\pm\\infty$, e o coeficiente é $1/a=1/|a|$:'},
{t:'eq', tex:'\\begin{aligned}\\mathcal{F}\\{x(at)\\}&=\\int_{-\\infty}^{\\infty}x(at)\\,e^{-j\\omega t}\\,\\d t\\\\&=\\int_{-\\infty}^{\\infty}x(\\tau)\\,e^{-j\\omega\\tau/a}\\,\\frac{\\d\\tau}{a}\\\\&=\\frac{1}{a}\\int_{-\\infty}^{\\infty}x(\\tau)\\,e^{-j(\\omega/a)\\tau}\\,\\d\\tau=\\frac{1}{a}X\\!\\Bigl(j\\frac{\\omega}{a}\\Bigr),\\qquad a>0.\\end{aligned}'},
{t:'p', text:'Para $a<0$ a substituição leva $t\\to-\\infty$ a $\\tau\\to+\\infty$ e $t\\to+\\infty$ a $\\tau\\to-\\infty$, então os limites chegam invertidos. Trocá-los de volta custa um sinal de menos, e $-1/a=1/|a|$ para $a$ negativo. Esse é o único sinal algébrico do cálculo:'},
{t:'eq', tex:'\\begin{aligned}\\mathcal{F}\\{x(at)\\}&=\\int_{+\\infty}^{-\\infty}x(\\tau)\\,e^{-j(\\omega/a)\\tau}\\,\\frac{\\d\\tau}{a}\\\\&=-\\frac{1}{a}\\int_{-\\infty}^{\\infty}x(\\tau)\\,e^{-j(\\omega/a)\\tau}\\,\\d\\tau=\\frac{1}{|a|}X\\!\\Bigl(j\\frac{\\omega}{a}\\Bigr),\\qquad a<0.\\end{aligned}'},
{t:'p', text:'Os dois casos dão $x(at)\\leftrightarrow\\frac{1}{|a|}X(j\\omega/a)$ para $a\\neq0$. O módulo de $a$ aparece no fator, não no argumento. Comprima um sinal no tempo ($a>1$) e seu espectro se alarga por $a$ e sua altura é multiplicada por $1/a$; expanda-o e o espectro se estreita. Esta é a relação inversa da Seção 5.2. Em $\\omega=0$ a propriedade dá $\\frac{1}{|a|}X(j0)$: se $X(j0)=6$, a transformada de $x(3t)$ em $\\omega=0$ é 2, porque a área de $x(3t)$ é um terço da área de $x$.'},
{t:'box', kind:'err', hd:'Contar a reflexão duas vezes', html:'Escrever os limites invertidos <b>e</b> um $-1$ explícito na frente aplica a mesma correção duas vezes e dá $-\\frac{1}{|a|}X(j\\omega/a)$, o que contradiz a propriedade. Faça a reflexão uma vez só: inverta os limites ou escreva o sinal de menos, nunca os dois. O caso $a=-1$ é a reflexão no tempo, $x(-t)\\leftrightarrow X(-j\\omega)$, com coeficiente 1. Para $x(t)=e^{-t}u(t)\\leftrightarrow1/(1+j\\omega)$, ele dá $x(-t)\\leftrightarrow1/(1-j\\omega)$.'},

{t:'ex', hd:'Exemplo 5.15 — mudança de escala de uma banda', rows:[
 ['Dados','$X(j\\omega)=1$ em $|\\omega|<2\\pi$ e 0 nos demais pontos.'],
 ['Pedido','As transformadas de $x(0.5t)$ e $x(2t)$, com alturas e bordas da banda.'],
 ['Método','Aplique $x(at)\\leftrightarrow\\frac{1}{|a|}X(j\\omega/a)$ uma vez para $a=0.5$ e uma vez para $a=2$. Depois resolva cada condição de banda para $\\omega$.'],
 ['Solução','Para $a=0.5$: $x(0.5t)\\leftrightarrow\\frac{1}{0.5}X(j\\omega/0.5)=2X(j2\\omega)$. Ela é não nula onde $|2\\omega|<2\\pi$, isto é, $|\\omega|<\\pi$, e ali vale $2\\cdot1=2$. Para $a=2$: $x(2t)\\leftrightarrow\\tfrac12X(j\\omega/2)$. Ela é não nula onde $|\\omega/2|<2\\pi$, isto é, $|\\omega|<4\\pi$, e ali vale $0.5$. Logo $$\\begin{aligned}x(0.5t)&\\;\\longleftrightarrow\\;2\\ \\text{em}\\ |\\omega|<\\pi,\\\\x(2t)&\\;\\longleftrightarrow\\;0.5\\ \\text{em}\\ |\\omega|<4\\pi.\\end{aligned}$$'],
 ['Verificação','As áreas dos três espectros são $2\\cdot2\\pi$, $1\\cdot4\\pi$ e $0.5\\cdot8\\pi$, todas iguais a $4\\pi$. Em $t=0$, a equação de síntese fica $x(0)=\\frac{1}{2\\pi}\\int X\\,\\d\\omega$, então os três sinais têm o valor $4\\pi/2\\pi=2$ na origem. É isso que uma mudança de escala no tempo não pode alterar: $x(a\\cdot0)=x(0)$.']
]},

{t:'h3', text:'Dualidade'},
{t:'p', text:'As duas equações do par diferem só por um sinal algébrico e um fator, então qualquer par pode ser lido uma segunda vez com os domínios trocados.'},
{t:'eqbox', cap:'Dualidade', tex:['x(t)\\;\\longleftrightarrow\\;X(j\\omega)\\qquad\\Longrightarrow\\qquad X(t)\\;\\longleftrightarrow\\;2\\pi\\,x(-\\omega)'],
 after:'Aqui $X(t)$ significa a fórmula de $X(j\\omega)$ com $\\omega$ substituído por $t$. O argumento à direita é $-\\omega$, um número real, e não $-j\\omega$: a letra $x$ nomeia um sinal, e um sinal recebe um argumento real. O $j$ pertence somente à função no domínio da frequência, e é na dualidade que essa distinção se perde com mais facilidade.'},
{t:'p', text:'Demonstração. Parta da equação de síntese e multiplique por $2\\pi$:'},
{t:'eq', tex:'2\\pi\\,x(t)=\\int_{-\\infty}^{\\infty}X(j\\omega)\\,e^{j\\omega t}\\,\\d\\omega.'},
{t:'p', text:'Os nomes das variáveis não têm significado, então troque-os: chame a variável de integração de $t$ e a variável livre de $\\omega$. A equação se torna'},
{t:'eq', tex:'2\\pi\\,x(\\omega)=\\int_{-\\infty}^{\\infty}X(jt)\\,e^{j\\omega t}\\,\\d t.'},
{t:'p', text:'Isso vale para todo $\\omega$ real, então vale com $\\omega$ substituído por $-\\omega$. A exponencial $e^{j(-\\omega)t}=e^{-j\\omega t}$ é agora o núcleo da análise:'},
{t:'eq', tex:'2\\pi\\,x(-\\omega)=\\int_{-\\infty}^{\\infty}X(jt)\\,e^{-j\\omega t}\\,\\d t=\\mathcal{F}\\{X(t)\\}.'},
{t:'p', text:'O lado direito é a equação de análise aplicada ao sinal no tempo $X(t)$, então sua transformada é $2\\pi x(-\\omega)$. Todo par dá, portanto, um segundo par sem custo. De $e^{-|t|}\\leftrightarrow2/(1+\\omega^{2})$ (Exemplo 5.4 com $a=1$), a dualidade dá $2/(1+t^{2})\\leftrightarrow2\\pi e^{-|-\\omega|}=2\\pi e^{-|\\omega|}$. A dualidade também transporta propriedades: a regra do deslocamento no tempo e a regra do deslocamento na frequência são uma só regra lida duas vezes, assim como a diferenciação no tempo e a diferenciação na frequência.'},
{t:'ex', hd:'Exemplo 5.16 — dualidade no pulso retangular', rows:[
 ['Dados','$x_1(t)=1$ em $|t|<W$ e 0 nos demais pontos, então $X_1(j\\omega)=2\\sin(W\\omega)/\\omega$ pelo Exemplo 5.5.'],
 ['Pedido','A transformada de $x_2(t)=2\\sin(Wt)/t$.'],
 ['Método','$x_2$ tem a mesma fórmula que $X_1$ com a variável independente renomeada, então a dualidade se aplica. Use primeiro a dualidade e depois confirme o resultado com a equação de síntese.'],
 ['Solução','O sinal $x_2(t)=2\\sin(Wt)/t$ é $X_1(j\\omega)$ com $\\omega$ substituído por $t$, isto é, $x_2(t)=X_1(t)$ na notação do quadro da dualidade. A dualidade então dá $X_2(j\\omega)=2\\pi x_1(-\\omega)$. O pulso $x_1$ é par, então $x_1(-\\omega)=x_1(\\omega)$, que vale 1 em $|\\omega|<W$ e 0 além disso: $$X_2(j\\omega)=2\\pi\\,x_1(-\\omega)=2\\pi\\,x_1(\\omega)=\\begin{cases}2\\pi,&|\\omega|<W\\\\0,&|\\omega|>W.\\end{cases}$$'],
 ['Verificação','O segundo caminho trabalha de trás para frente. Passe uma banda de altura $2\\pi$ em $|\\omega|<W$ pela equação de síntese; para $t\\neq0$, a primitiva de $e^{j\\omega t}$ em $\\omega$ é $e^{j\\omega t}/(jt)$: $$\\begin{aligned}\\frac{1}{2\\pi}\\int_{-W}^{W}2\\pi\\,e^{j\\omega t}\\,\\d\\omega&=\\left[\\frac{e^{j\\omega t}}{jt}\\right]_{-W}^{W}=\\frac{e^{jWt}-e^{-jWt}}{jt}\\\\&=\\frac{2j\\sin(Wt)}{jt}=\\frac{2\\sin(Wt)}{t},\\end{aligned}$$ que é $x_2$. Os dois caminhos usam equações diferentes, então a concordância entre eles é uma verificação real. Na origem, $X_2(j0)=2\\pi=6.283185$ para qualquer $W$. No tempo, $x_2(0)=\\lim_{t\\to0}2W\\cos(Wt)/1=2W$ pela regra de L’Hôpital; com a sinc não normalizada, $\\operatorname{sinc}(\\theta)=\\sin\\theta/\\theta$, $x_2(t)=2W\\operatorname{sinc}(Wt)$.']
]},

{t:'h3', text:'Relação de Parseval'},
{t:'p', text:'Energia e potência neste curso são normalizadas: todo sinal é uma tensão sobre $R=1\\,\\Omega$, então a potência instantânea é $|x(t)|^{2}$ e a energia é sua integral, em joules.'},
{t:'eqbox', cap:'Relação de Parseval',
 tex:['E_{\\infty}=\\int_{-\\infty}^{\\infty}|x(t)|^{2}\\,\\d t=\\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}|X(j\\omega)|^{2}\\,\\d\\omega'],
 after:'A quantidade $|X(j\\omega)|^{2}$ é a <b>densidade espectral de energia</b>: $\\frac{1}{2\\pi}|X(j\\omega)|^{2}\\,\\d\\omega$ é a energia em uma banda estreita. O $1/2\\pi$ fica do lado da frequência, como na equação de síntese.'},
{t:'p', text:'Demonstração. Escreva $|x(t)|^{2}=x(t)\\,x^{*}(t)$. Substitua $x^{*}(t)$ pelo conjugado da equação de síntese; a conjugação transforma $X(j\\omega)$ em $X^{*}(j\\omega)$ e $e^{j\\omega t}$ em $e^{-j\\omega t}$. Depois troque a ordem das duas integrais, de modo que a integral em $t$ seja feita primeiro. A integral interna é a equação de análise e vale $X(j\\omega)$:'},
{t:'eq', tex:'\\begin{aligned}\\int_{-\\infty}^{\\infty}|x(t)|^{2}\\,\\d t&=\\int_{-\\infty}^{\\infty}x(t)\\,x^{*}(t)\\,\\d t\\\\&=\\int_{-\\infty}^{\\infty}x(t)\\Bigl[\\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}X^{*}(j\\omega)\\,e^{-j\\omega t}\\,\\d\\omega\\Bigr]\\d t\\\\&=\\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}X^{*}(j\\omega)\\Bigl[\\int_{-\\infty}^{\\infty}x(t)\\,e^{-j\\omega t}\\,\\d t\\Bigr]\\d\\omega\\\\&=\\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}X^{*}(j\\omega)\\,X(j\\omega)\\,\\d\\omega=\\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}|X(j\\omega)|^{2}\\,\\d\\omega.\\end{aligned}'},
{t:'p', text:'Para um sinal real, $|x(t)|^{2}=x^{2}(t)$, e essa é a única simplificação disponível. A afirmação $|x(t)|=x(t)$ é mais forte e falha onde quer que um sinal real seja negativo.'},
{t:'p', text:'A relação pode ser testada em $e^{-at}u(t)$, $a>0$, nos dois domínios. No tempo, o degrau corta o limite inferior em 0 e $|e^{-at}|^{2}=e^{-2at}$:'},
{t:'eq', tex:'E_{\\infty}=\\int_{0}^{\\infty}e^{-2at}\\,\\d t=\\left[\\frac{e^{-2at}}{-2a}\\right]_{0}^{\\infty}=\\frac{0-1}{-2a}=\\frac{1}{2a}.'},
{t:'p', text:'Na frequência, $|X(j\\omega)|^{2}=1/(a^{2}+\\omega^{2})$ pelo Exemplo 5.3. Substitua $\\omega=au$, de modo que $\\d\\omega=a\\,\\d u$ e os limites continuam infinitos; depois use a primitiva $\\tan^{-1}u$:'},
{t:'eq', tex:'\\begin{aligned}\\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}\\frac{\\d\\omega}{a^{2}+\\omega^{2}}&=\\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}\\frac{a\\,\\d u}{a^{2}(1+u^{2})}=\\frac{1}{2\\pi a}\\bigl[\\tan^{-1}u\\bigr]_{-\\infty}^{\\infty}\\\\&=\\frac{1}{2\\pi a}\\Bigl[\\frac{\\pi}{2}-\\Bigl(-\\frac{\\pi}{2}\\Bigr)\\Bigr]=\\frac{1}{2\\pi}\\cdot\\frac{\\pi}{a}=\\frac{1}{2a}.\\end{aligned}'},
{t:'p', text:'Os dois caminhos concordam: $0.5$ J para $a=1$ e $0.25$ J para $a=2$. Sem o $1/2\\pi$, o segundo caminho daria um valor $2\\pi$ vezes maior.'},
{t:'ex', hd:'Exemplo 5.17 — energia a partir de um espectro de duas bandas', rows:[
 ['Dados','$X_3(j\\omega)=2$ para $|\\omega|<2\\pi$, 1 para $2\\pi<|\\omega|<4\\pi$ e 0 além disso, com $R=1\\,\\Omega$.'],
 ['Pedido','A energia total de $x_3$.'],
 ['Método','O espectro é constante por partes, então a integral de energia no domínio da frequência é mais simples que a do domínio do tempo. Aplique Parseval, eleve cada altura ao quadrado e multiplique pela largura do seu trecho.'],
 ['Solução','Divida a integral em frequência da relação de Parseval nos pontos onde a altura muda. Em cada trecho, $|X_3|^{2}$ é uma constante, então a integral é essa constante vezes a largura do trecho: $$\\begin{aligned}E_{\\infty}&=\\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}|X_3(j\\omega)|^{2}\\,\\d\\omega\\\\&=\\frac{1}{2\\pi}\\Bigl[\\int_{-4\\pi}^{-2\\pi}1^{2}\\,\\d\\omega+\\int_{-2\\pi}^{2\\pi}2^{2}\\,\\d\\omega+\\int_{2\\pi}^{4\\pi}1^{2}\\,\\d\\omega\\Bigr]\\\\&=\\frac{1}{2\\pi}\\bigl[1\\cdot2\\pi+4\\cdot4\\pi+1\\cdot2\\pi\\bigr]\\\\&=\\frac{1}{2\\pi}\\bigl[2\\pi+16\\pi+2\\pi\\bigr]=\\frac{20\\pi}{2\\pi}=10\\ \\text{J}.\\end{aligned}$$ A banda interna contribui com $2^{2}\\cdot4\\pi=16\\pi$ e as duas bandas externas com $1^{2}\\cdot2\\pi$ cada.'],
 ['Verificação','Escreva $X_3$ como a soma de duas bandas passa-baixas ideais de altura 1, uma em $|\\omega|<4\\pi$ e outra em $|\\omega|<2\\pi$; onde elas se sobrepõem, as alturas somam 2. O Exemplo 5.6 com $W=4\\pi$ e $W=2\\pi$ dá então, pela linearidade, $$x_3(t)=\\frac{\\sin(4\\pi t)}{\\pi t}+\\frac{\\sin(2\\pi t)}{\\pi t}=\\frac{\\sin(2\\pi t)+\\sin(4\\pi t)}{\\pi t}.$$ Seu pico é $x_3(0)=4+2=6$. Usar as alturas sem elevar ao quadrado dá $\\frac{1}{2\\pi}\\int X_3\\,\\d\\omega=\\frac{1}{2\\pi}[2\\pi+8\\pi+2\\pi]=6$: esse é o pico $x_3(0)$, não a energia. Eleve a altura ao quadrado antes de integrar.']
]},

/* =================================================== 5.5 */
{t:'h2', num:'5.5', text:'Convolução e multiplicação'},
{t:'eqbox', cap:'A propriedade da convolução',
 tex:['y(t)=x(t)*h(t)\\;\\longleftrightarrow\\;Y(j\\omega)=X(j\\omega)\\,H(j\\omega)'],
 after:'O enunciado usa um único conjunto de símbolos: $x\\leftrightarrow X$ é a entrada, $h\\leftrightarrow H$ a resposta ao impulso e $y$ a saída. $H(j\\omega)$ é a resposta em frequência do sistema. Usar $y$ tanto para um segundo sinal livre quanto para a saída faria o enunciado se referir a si mesmo.'},
{t:'p', text:'Demonstração. Escreva a integral de convolução dentro da integral de análise e troque a ordem, de modo que a integral em $t$ seja feita primeiro. O colchete interno é a transformada de $h(t-\\tau)$ com $\\tau$ fixo, que a propriedade do deslocamento no tempo dá como $e^{-j\\omega\\tau}H(j\\omega)$. Então $H(j\\omega)$ não depende de $\\tau$ e sai da integral externa:'},
{t:'eq', tex:'\\begin{aligned}Y(j\\omega)&=\\int_{-\\infty}^{\\infty}\\Bigl[\\int_{-\\infty}^{\\infty}x(\\tau)\\,h(t-\\tau)\\,\\d\\tau\\Bigr]e^{-j\\omega t}\\,\\d t\\\\&=\\int_{-\\infty}^{\\infty}x(\\tau)\\Bigl[\\int_{-\\infty}^{\\infty}h(t-\\tau)\\,e^{-j\\omega t}\\,\\d t\\Bigr]\\d\\tau\\\\&=\\int_{-\\infty}^{\\infty}x(\\tau)\\,e^{-j\\omega\\tau}H(j\\omega)\\,\\d\\tau\\\\&=H(j\\omega)\\int_{-\\infty}^{\\infty}x(\\tau)\\,e^{-j\\omega\\tau}\\,\\d\\tau=H(j\\omega)\\,X(j\\omega).\\end{aligned}'},
{t:'p', text:'A convolução no tempo não tem fator. Em $\\omega=0$ a propriedade dá $Y(j0)=X(j0)H(j0)$: com $X(j0)=4$ e $H(j0)=0.5$, $Y(j0)=2$. $H(j\\omega)$ existe como função usual quando $h$ é absolutamente integrável, o que, para um sistema LIT, é exatamente a estabilidade no sentido BIBO (entrada limitada, saída limitada).'},

{t:'h3', text:'Atraso, diferenciador, integrador'},
{t:'p', text:'Três sistemas simples são, cada um, uma operação da Seção 5.4. A propriedade dessa operação dá $Y=HX$ diretamente, e $H$ pode ser lida de imediato:'},
{t:'eq', tex:'\\begin{aligned}y(t)&=x(t-t_0)&&\\Longrightarrow\\quad Y=e^{-j\\omega t_0}X,&&H(j\\omega)=e^{-j\\omega t_0},\\\\y(t)&=\\frac{\\d x}{\\d t}&&\\Longrightarrow\\quad Y=j\\omega X,&&H(j\\omega)=j\\omega,\\\\y(t)&=\\int_{-\\infty}^{t}x(\\tau)\\,\\d\\tau&&\\Longrightarrow\\quad Y=\\Bigl[\\frac{1}{j\\omega}+\\pi\\delta(\\omega)\\Bigr]X,&&H(j\\omega)=\\frac{1}{j\\omega}+\\pi\\delta(\\omega).\\end{aligned}'},
{t:'p', text:'A terceira linha usa $\\pi X(0)\\delta(\\omega)=\\pi\\delta(\\omega)X(j\\omega)$. O integrador tem resposta ao impulso $u(t)$, e sua resposta em frequência é a transformada do degrau (Exemplo 5.13). O degrau não é absolutamente integrável, então o integrador não é estável, e sua $H$ só existe no sentido de limite, com um impulso.'},
{t:'p', text:'Leia as magnitudes. Um atraso tem $|H|=1$: ele muda apenas a fase, de $-\\omega t_0$. Um diferenciador tem $|H|=|\\omega|$: ele eleva as frequências altas, então também amplifica o ruído de alta frequência. Um integrador tem $|H|=1/|\\omega|$ fora da origem: ele faz o oposto. Por exemplo, aplique $x(t)=\\cos(2t)$ ao diferenciador. Sua transformada é $\\pi\\delta(\\omega-2)+\\pi\\delta(\\omega+2)$. Multiplique por $j\\omega$; cada impulso guarda só o valor de $j\\omega$ na sua própria posição:'},
{t:'eq', tex:'\\begin{aligned}Y(j\\omega)&=j\\omega\\bigl[\\pi\\delta(\\omega-2)+\\pi\\delta(\\omega+2)\\bigr]\\\\&=j2\\pi\\,\\delta(\\omega-2)-j2\\pi\\,\\delta(\\omega+2)\\\\&=-2\\Bigl[\\frac{\\pi}{j}\\,\\delta(\\omega-2)-\\frac{\\pi}{j}\\,\\delta(\\omega+2)\\Bigr].\\end{aligned}'},
{t:'p', text:'A última linha usa $\\pi/j=-j\\pi$. O colchete é a transformada de $\\sin(2t)$ (Exemplo 5.9 com amplitude unitária), então $y(t)=-2\\sin(2t)$, de amplitude $|H(j2)|=2$. Derivar $\\cos(2t)$ diretamente dá o mesmo resultado.'},
{t:'figrow', n:3, items:[
 {svg:()=>{ const a=ax(Object.assign({w:225,h:170,yr:[-0.2,3.8],xlabel:'\\omega',ylabel:'|H|',pad:{l:40,r:14,t:28,b:34},yticksOverride:[1,2,3],yticksLeft:true},W_(-1.3*PI,1.3*PI,PI)));
   a.curve(()=>1,{color:C.h,n:400}); return a.svg(); }, cap:'Atraso: $|H|=1$.'},
 {svg:()=>{ const a=ax(Object.assign({w:225,h:170,yr:[-0.2,3.8],xlabel:'\\omega',ylabel:'|H|',pad:{l:40,r:14,t:28,b:34},yticksOverride:[1,2,3],yticksLeft:true},W_(-1.3*PI,1.3*PI,PI)));
   a.curve(w=>Math.abs(w),{color:C.h,n:1200}); return a.svg(); }, cap:'Diferenciador: $|H|=|\\omega|$.'},
 {svg:()=>{ const a=ax(Object.assign({w:225,h:170,yr:[-0.2,3.8],xlabel:'\\omega',ylabel:'|H|',pad:{l:40,r:14,t:28,b:34},yticksOverride:[1,2,3],yticksLeft:true},W_(-1.3*PI,1.3*PI,PI)));
   a.curve(w=>Math.abs(w)<0.02?NaN:1/Math.abs(w),{color:C.h,n:4000}); a.impulse(0,PI,{color:C.h,label:false}); return a.svg(); }, cap:'Integrador: $1/|\\omega|$, e $\\pi\\delta(\\omega)$.'}
]},

{t:'page'},
{t:'ex', hd:'Exemplo 5.18 — duas exponenciais em cascata', rows:[
 ['Dados','$x(t)=e^{-at}u(t)$ e $h(t)=e^{-bt}u(t)$, com $a,b>0$ e $a\\neq b$.'],
 ['Pedido','$y(t)=x*h$, e a magnitude $|Y(j\\omega)|$ para $a=1$, $b=2$.'],
 ['Método','A saída é uma convolução no tempo, então se torna multiplicação na frequência. Multiplique as transformadas, expanda o produto em frações simples e inverta cada termo.'],
 ['Solução','O Exemplo 5.3 dá $X(j\\omega)=1/(a+j\\omega)$ e $H(j\\omega)=1/(b+j\\omega)$. Multiplique-as e depois escreva o produto como uma soma de duas frações simples com constantes desconhecidas $A$ e $B$: $$Y(j\\omega)=\\frac{1}{(a+j\\omega)(b+j\\omega)}=\\frac{A}{a+j\\omega}+\\frac{B}{b+j\\omega}.$$ Multiplique tudo por $(a+j\\omega)(b+j\\omega)$ para eliminar os denominadores: $$1=A(b+j\\omega)+B(a+j\\omega).$$ Isso vale para todo $\\omega$. Escolha $j\\omega=-a$ para eliminar o termo em $B$: $1=A(b-a)$, então $A=1/(b-a)$. Escolha $j\\omega=-b$ para eliminar o termo em $A$: $1=B(a-b)$, então $B=1/(a-b)=-A$. Logo $$Y(j\\omega)=\\frac{1}{b-a}\\Bigl[\\frac{1}{a+j\\omega}-\\frac{1}{b+j\\omega}\\Bigr].$$ Cada fração é o par do Exemplo 5.3, então, pela linearidade, $$y(t)=\\frac{1}{b-a}\\bigl[e^{-at}u(t)-e^{-bt}u(t)\\bigr]=\\frac{e^{-at}-e^{-bt}}{b-a}\\,u(t).$$ Para a magnitude, o módulo de um produto é o produto dos módulos. Com $a=1$ e $b=2$: $$|Y(j\\omega)|=|X(j\\omega)|\\,|H(j\\omega)|=\\frac{1}{\\sqrt{1+\\omega^{2}}}\\cdot\\frac{1}{\\sqrt{4+\\omega^{2}}}=\\frac{1}{\\sqrt{(1+\\omega^{2})(4+\\omega^{2})}}.$$ As fases se somam da mesma forma: $\\angle Y=\\angle X+\\angle H$.'],
 ['Verificação','$y(0)=(1-1)/(b-a)=0$, como deve ser a convolução de dois sinais causais: eles não se sobrepõem em $t=0$. Para $a=1$, $b=2$, faça $\\d y/\\d t=-e^{-t}+2e^{-2t}=0$, então $e^{t}=2$ e o pico está em $t=\\ln2=0.693147$, com valor exatamente $e^{-\\ln2}-e^{-2\\ln2}=\\tfrac12-\\tfrac14=\\tfrac14$. Em $\\omega=0$: $|X|=1$, $|H|=0.5$ e $|Y|=0.5$; em $\\omega=1$: $|X|=1/\\sqrt2$, $|H|=1/\\sqrt5$ e $|Y|=1/\\sqrt{10}=0.316228$. Em cada frequência, a magnitude da saída é o produto das outras duas.']
]},
{t:'figrow', n:2, items:[
 {svg:()=>{ const a=ax({w:340,h:180,xr:[-0.9,6],yr:[-0.1,1.2],xlabel:'t\\;[\\text{s}]',ylabel:'\\text{amplitude}',yticksOverride:[0,0.25,0.5,1],ytickfmt:v=>String(v),xtarget:6});
   a.curve(t=>t<0?0:Math.exp(-t),{color:C.in,dash:'7 5',width:1.6,n:2000}); a.curve(t=>t<0?0:Math.exp(-2*t),{color:C.h,dash:'3 4',width:1.6,n:2000});
   a.curve(t=>t<0?0:Math.exp(-t)-Math.exp(-2*t),{color:C.out,n:2000}); a.point(Math.log(2),0.25,{color:C.coral,r:3.6}); return a.svg(); },
  cap:'$x$ (tracejado), $h$ (pontilhado) e $y$ (contínuo) para $a=1$, $b=2$. O pico é $0.25$ em $t=\\ln2$.'},
 {svg:()=>{ const a=ax(Object.assign({w:340,h:180,yr:[-0.1,1.2],xlabel:'\\omega',ylabel:'\\text{magnitude}',yticksOverride:[0,0.5,1],yticksLeft:true},W_(-2*PI,2*PI,PI)));
   a.curve(w=>1/Math.hypot(1,w),{color:C.in,dash:'7 5',width:1.6,n:1600}); a.curve(w=>1/Math.hypot(2,w),{color:C.h,dash:'3 4',width:1.6,n:1600});
   a.curve(w=>1/(Math.hypot(1,w)*Math.hypot(2,w)),{color:C.out,n:1600}); return a.svg(); },
  cap:'$|X|$ (tracejado), $|H|$ (pontilhado) e seu produto $|Y|$ (contínuo).'}
]},

{t:'ex', hd:'Exemplo 5.19 — filtros ideais em cascata', rows:[
 ['Dados','$X(j\\omega)=2$ em $|\\omega|\\le4\\pi$ e um sistema passa-baixas ideal com $H(j\\omega)=3$ em $|\\omega|\\le2\\pi$, ambos nulos além disso.'],
 ['Pedido','$Y(j\\omega)$, $y(t)$ e os três picos no domínio do tempo.'],
 ['Método','Um sistema LIT dá $Y=XH$. Multiplique o espectro de entrada e a resposta em frequência em cada frequência e depois inverta com o par do Exemplo 5.6.'],
 ['Solução','Multiplique os dois espectros frequência por frequência. Em $|\\omega|\\le2\\pi$ ambos são não nulos: $Y=2\\cdot3=6$. Em $2\\pi<|\\omega|\\le4\\pi$ a entrada vale 2, mas o sistema vale 0: $Y=2\\cdot0=0$. Além de $4\\pi$ ambos são nulos. Logo $Y=6$ em $|\\omega|\\le2\\pi$ e zero nos demais pontos; a banda mais estreita decide. Inverta com a equação de síntese, que é o Exemplo 5.6 com $W=2\\pi$ e um fator extra 6: $$\\begin{aligned}y(t)&=\\frac{1}{2\\pi}\\int_{-2\\pi}^{2\\pi}6\\,e^{j\\omega t}\\,\\d\\omega=6\\cdot\\frac{1}{2\\pi}\\left[\\frac{e^{j\\omega t}}{jt}\\right]_{-2\\pi}^{2\\pi}\\\\&=6\\cdot\\frac{e^{j2\\pi t}-e^{-j2\\pi t}}{2\\pi jt}=6\\cdot\\frac{2j\\sin(2\\pi t)}{2\\pi jt}=\\frac{6\\sin(2\\pi t)}{\\pi t}.\\end{aligned}$$'],
 ['Verificação','Em $t=0$, a integral de síntese é a área do espectro dividida por $2\\pi$, pois $e^{j\\omega\\cdot0}=1$. Cada pico é, portanto, a área da sua própria banda dividida por $2\\pi$: $x(0)=2\\cdot8\\pi/2\\pi=8$, $h(0)=3\\cdot4\\pi/2\\pi=6$, $y(0)=6\\cdot4\\pi/2\\pi=12$. O pico da saída é o maior porque um pico conta área, não altura, e $6\\times4\\pi$ supera $2\\times8\\pi$.']
]},

{t:'h3', text:'A propriedade da multiplicação'},
{t:'eqbox', cap:'Multiplicação no tempo',
 tex:['z(t)=x(t)\\,y(t)\\;\\longleftrightarrow\\;Z(j\\omega)=\\frac{1}{2\\pi}\\,X(j\\omega)*Y(j\\omega),\\qquad X*Y=\\int_{-\\infty}^{\\infty}X(j\\theta)\\,Y\\bigl(j(\\omega-\\theta)\\bigr)\\,\\d\\theta'],
 after:'A convolução é na frequência. A convolução no tempo não tem fator; a convolução na frequência tem $1/2\\pi$. Sem ele, a forma de $Z$ fica certa, mas sua altura fica $2\\pi$ vezes maior do que deveria.'},
{t:'p', text:'Demonstração. Substitua $y(t)$ na integral de análise de $z=xy$ pela sua equação de síntese, escrita com a variável muda $\\theta$ para não ser confundida com a frequência de saída $\\omega$. Troque a ordem de integração. A integral interna é a propriedade do deslocamento na frequência, a equação de análise de $x$ lida em $\\omega-\\theta$:'},
{t:'eq', tex:'\\begin{aligned}Z(j\\omega)&=\\int_{-\\infty}^{\\infty}x(t)\\Bigl[\\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}Y(j\\theta)\\,e^{j\\theta t}\\,\\d\\theta\\Bigr]e^{-j\\omega t}\\,\\d t\\\\&=\\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}Y(j\\theta)\\Bigl[\\int_{-\\infty}^{\\infty}x(t)\\,e^{-j(\\omega-\\theta)t}\\,\\d t\\Bigr]\\d\\theta\\\\&=\\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}Y(j\\theta)\\,X\\bigl(j(\\omega-\\theta)\\bigr)\\,\\d\\theta=\\frac{1}{2\\pi}\\,X(j\\omega)*Y(j\\omega).\\end{aligned}'},
{t:'p', text:'A última integral é a convolução de $X$ e $Y$ na variável $\\omega$, e o $1/2\\pi$ veio com a equação de síntese de $y$. Ligar e desligar um sinal, modulá-lo por uma portadora e recortá-lo com uma janela são todos produtos no tempo. Na convolução, as larguras se somam: bandas de meias larguras $B_1$ e $B_2$ dão um produto cujo espectro tem meia largura $B_1+B_2$. Meias larguras $\\pi$ e $3\\pi$, por exemplo, dão $4\\pi$.'},

{t:'h3', text:'Modulação em amplitude'},
{t:'p', text:'Um cosseno de frequência $\\omega_c$ é chamado de <b>portadora</b>. Sua transformada decorre da fórmula de Euler e do par da exponencial complexa: $\\cos(\\omega_ct)=\\tfrac12e^{j\\omega_ct}+\\tfrac12e^{-j\\omega_ct}\\leftrightarrow\\pi\\delta(\\omega-\\omega_c)+\\pi\\delta(\\omega+\\omega_c)$. Multiplicar um sinal pela portadora, portanto, convolui seu espectro com dois impulsos. A convolução com um impulso deslocado desloca a função, $X(j\\omega)*\\delta(\\omega-\\omega_c)=X\\bigl(j(\\omega-\\omega_c)\\bigr)$, então:'},
{t:'eq', tex:'\\begin{aligned}Z(j\\omega)&=\\frac{1}{2\\pi}X(j\\omega)*\\bigl[\\pi\\delta(\\omega-\\omega_c)+\\pi\\delta(\\omega+\\omega_c)\\bigr]\\\\&=\\frac{\\pi}{2\\pi}X\\bigl(j(\\omega-\\omega_c)\\bigr)+\\frac{\\pi}{2\\pi}X\\bigl(j(\\omega+\\omega_c)\\bigr)\\\\&=\\tfrac12X\\bigl(j(\\omega-\\omega_c)\\bigr)+\\tfrac12X\\bigl(j(\\omega+\\omega_c)\\bigr).\\end{aligned}'},
{t:'p', text:'O fator $1/2\\pi$ da propriedade da multiplicação e o peso $\\pi$ de cada impulso dão o fator $\\frac12$ em cada cópia. A propriedade do deslocamento na frequência dá o mesmo resultado termo a termo: $\\tfrac12e^{j\\omega_ct}x(t)\\leftrightarrow\\tfrac12X\\bigl(j(\\omega-\\omega_c)\\bigr)$ e $\\tfrac12e^{-j\\omega_ct}x(t)\\leftrightarrow\\tfrac12X\\bigl(j(\\omega+\\omega_c)\\bigr)$.'},
{t:'eqbox', cap:'Modulação em banda lateral dupla com portadora suprimida',
 tex:['z(t)=x(t)\\cos(\\omega_ct)\\;\\longleftrightarrow\\;Z(j\\omega)=\\tfrac12X\\bigl(j(\\omega-\\omega_c)\\bigr)+\\tfrac12X\\bigl(j(\\omega+\\omega_c)\\bigr)'],
 after:'O espectro não é movido para $\\omega_c$; ele é <b>duplicado</b>, com uma cópia em $+\\omega_c$ e outra em $-\\omega_c$, cada uma com metade da altura. Se $X(j0)=1$ e a portadora é $\\cos(10\\pi t)$, a cópia centrada em $10\\pi$ tem pico $Z(j10\\pi)=\\tfrac12X(j0)=0.5$. Uma descrição que diz "o sinal sobe até a portadora" perde a cópia de frequência negativa e o fator um meio na mesma frase.'},

{t:'ex', hd:'Exemplo 5.20 — modulação de um cosseno', rows:[
 ['Dados','$x(t)=\\cos(\\pi t)$ e a portadora $\\cos(4\\pi t)$.'],
 ['Pedido','Os impulsos de $Z(j\\omega)$ para $z(t)=x(t)\\cos(4\\pi t)$, por dois caminhos.'],
 ['Método','Caminho 1: transforme o produto em uma soma com uma identidade trigonométrica e depois transforme cada cosseno. Caminho 2: aplique o resultado da modulação a $X(j\\omega)$.'],
 ['Solução','Caminho 1. A identidade de produto em soma $\\cos\\alpha\\cos\\beta=\\tfrac12\\cos(\\alpha-\\beta)+\\tfrac12\\cos(\\alpha+\\beta)$ com $\\alpha=4\\pi t$ e $\\beta=\\pi t$ dá $$z(t)=\\tfrac12\\cos(3\\pi t)+\\tfrac12\\cos(5\\pi t).$$ Um cosseno de amplitude unitária se transforma em dois impulsos de peso $\\pi$, então cada $\\tfrac12\\cos$ dá dois impulsos de peso $\\tfrac{\\pi}{2}$: $$Z(j\\omega)=\\tfrac{\\pi}{2}\\bigl[\\delta(\\omega-3\\pi)+\\delta(\\omega+3\\pi)+\\delta(\\omega-5\\pi)+\\delta(\\omega+5\\pi)\\bigr].$$ Caminho 2. $X(j\\omega)=\\pi\\delta(\\omega-\\pi)+\\pi\\delta(\\omega+\\pi)$. O resultado da modulação reduz $X$ à metade e centra uma cópia em $+4\\pi$ e outra em $-4\\pi$. A cópia em $+4\\pi$ tem impulsos de peso $\\pi/2$ em $4\\pi\\pm\\pi$, isto é, em $3\\pi$ e $5\\pi$; a cópia em $-4\\pi$ os tem em $-3\\pi$ e $-5\\pi$.'],
 ['Verificação','Os dois caminhos dão quatro impulsos de peso $\\pi/2=1.570796$, em $\\pm3\\pi$ e $\\pm5\\pi$. Nada fica no próprio $\\pm\\omega_c=\\pm4\\pi$: só as bandas laterais são transmitidas. É isso que "portadora suprimida" registra.']
]},

{t:'ex', hd:'Exemplo 5.21 — modulação de um sinal de banda limitada', rows:[
 ['Dados','$x(t)=\\dfrac{\\sin(2\\pi t)}{\\pi t}$, então $X(j\\omega)=1$ em $|\\omega|<2\\pi$ (Exemplo 5.6), e $z(t)=x(t)\\cos(4\\pi t)$.'],
 ['Pedido','$Z(j\\omega)$ e suas bordas da banda.'],
 ['Método','Duas cópias de $X$ com metade da altura, centradas em $+4\\pi$ e $-4\\pi$. Encontre as bordas de cada cópia.'],
 ['Solução','A cópia $\\tfrac12X\\bigl(j(\\omega-4\\pi)\\bigr)$ vale $0.5$ onde $|\\omega-4\\pi|<2\\pi$, isto é, em $2\\pi<\\omega<6\\pi$. A cópia $\\tfrac12X\\bigl(j(\\omega+4\\pi)\\bigr)$ vale $0.5$ em $-6\\pi<\\omega<-2\\pi$. As cópias não se encontram, então $$Z(j\\omega)=0.5\\quad\\text{em}\\quad2\\pi\\le|\\omega|\\le6\\pi,\\qquad0\\ \\text{nos demais pontos}.$$'],
 ['Verificação','Cada cópia tem largura $4\\pi$, a mesma de $X$, com metade da sua altura; juntas, elas ocupam $8\\pi$ do eixo. No tempo, a portadora preenche a envoltória $\\pm x(t)$. Multiplicar $z$ de novo pela portadora traz um par de cópias de volta à origem, onde elas somam $\\tfrac12X$. Um filtro passa-baixas em $|\\omega|<2\\pi$ então recupera $x$ a menos do fator $\\tfrac12$; este é o receptor descrito a seguir.']
]},
{t:'fig', svg:()=>{
  const a=ax(Object.assign({w:700,h:190,yr:[-0.28,1.4],xlabel:WL,ylabel:'Z(j\\omega)',ytarget:2,yticksOverride:[0,0.5,1],yticksLeft:true},W_(-8*PI,8*PI,2*PI)));
  const f=w=>((Math.abs(w-4*PI)<2*PI)?0.5:0)+((Math.abs(w+4*PI)<2*PI)?0.5:0);
  a.area(f,-8*PI,8*PI,{color:'rgba(74,122,70,.13)'});
  a.curve(f,{color:C.out,n:4000});
  a.vline(4*PI,{color:C.err}); a.vline(-4*PI,{color:C.err});
  return a.svg(); },
  cap:'Duas cópias com metade da altura em $2\\pi\\le|\\omega|\\le6\\pi$. As linhas tracejadas marcam $\\pm\\omega_c=\\pm4\\pi$.'},

{t:'ex', hd:'Exemplo 5.22 — cópias que se sobrepõem', rows:[
 ['Dados','$X(j\\omega)=1$ em $\\pi\\le|\\omega|\\le3\\pi$ e 0 nos demais pontos, e $z(t)=x(t)\\cos(2\\pi t)$.'],
 ['Pedido','$Z(j\\omega)$ e, em particular, $Z(j0)$.'],
 ['Método','Desloque $X$ para cima de $2\\pi$ e para baixo de $2\\pi$, reduza as duas cópias à metade e some-as onde caírem no mesmo trecho.'],
 ['Solução','A banda de $X$ tem duas partes, $\\pi\\le\\omega\\le3\\pi$ e $-3\\pi\\le\\omega\\le-\\pi$. Deslocadas para cima de $2\\pi$, elas caem em $3\\pi\\le\\omega\\le5\\pi$ e $-\\pi\\le\\omega\\le\\pi$. Deslocadas para baixo de $2\\pi$, caem em $-\\pi\\le\\omega\\le\\pi$ e $-5\\pi\\le\\omega\\le-3\\pi$. Cada cópia tem altura $\\tfrac12$. Em $|\\omega|\\le\\pi$ as duas cópias caem, e suas alturas somam $\\tfrac12+\\tfrac12=1$: $$Z(j\\omega)=\\begin{cases}1,&|\\omega|\\le\\pi\\\\0.5,&3\\pi\\le|\\omega|\\le5\\pi\\\\0,&\\text{nos demais pontos.}\\end{cases}$$ Logo $Z(j0)=1$.'],
 ['Verificação','A área total se conserva: $X$ tem área $2\\cdot2\\pi=4\\pi$, e $Z$ tem área $1\\cdot2\\pi+0.5\\cdot2\\pi+0.5\\cdot2\\pi=4\\pi$, como deve ter uma soma de duas cópias de $X$ com metade da altura.']
]},
{t:'box', kind:'err', hd:'Dois eventos diferentes', html:'<b>Cópias aparecem</b> sempre que um sinal é multiplicado por uma portadora. Isso acontece em qualquer frequência de portadora, e nada se perde. <b>Cópias se sobrepõem</b> só quando a portadora é baixa o bastante para que as bandas deslocadas se alcancem, como no Exemplo 5.22. A sobreposição é o que destrói a informação: depois que duas cópias foram somadas, não há como saber com quanto cada uma contribuiu. O Capítulo 7 faz a mesma pergunta sobre as cópias que a amostragem produz.'},

{t:'h3', text:'Demodulação síncrona'},
{t:'p', text:'Um sinal modulado $z(t)=x(t)\\cos(\\omega_ct)$ chega a um receptor. A mensagem é de banda limitada, $X(j\\omega)=0$ para $|\\omega|>W$, com $W<\\omega_c$. O receptor multiplica de novo pela mesma portadora. A identidade $\\cos^{2}\\theta=\\tfrac12(1+\\cos2\\theta)$ divide o produto na mensagem e em um novo sinal modulado:'},
{t:'eq', tex:'y(t)=z(t)\\cos(\\omega_ct)=x(t)\\cos^{2}(\\omega_ct)=\\tfrac12x(t)+\\tfrac12x(t)\\cos(2\\omega_ct).'},
{t:'p', text:'Transforme termo a termo. O primeiro termo dá $\\tfrac12X(j\\omega)$. O segundo é o resultado da modulação com portadora $2\\omega_c$, multiplicado por $\\tfrac12$: duas cópias de altura $\\tfrac14$ centradas em $\\pm2\\omega_c$:'},
{t:'eq', tex:'Y(j\\omega)=\\tfrac12X(j\\omega)+\\tfrac14X\\bigl(j(\\omega-2\\omega_c)\\bigr)+\\tfrac14X\\bigl(j(\\omega+2\\omega_c)\\bigr).'},
{t:'p', text:'A cópia em $+2\\omega_c$ ocupa $2\\omega_c-W\\le\\omega\\le2\\omega_c+W$, então ela começa em $2\\omega_c-W$. Um filtro passa-baixas de ganho 2 cuja frequência de corte fica entre $W$ e $2\\omega_c-W$ mantém $\\tfrac12X$, dobra esse termo e remove as duas cópias. Sua saída é $x(t)$. O intervalo para a frequência de corte não é vazio, porque $W<2\\omega_c-W$ equivale a $W<\\omega_c$. Com $W=3\\pi$ e $\\omega_c=5\\pi$ rad/s, por exemplo, a frequência de corte pode chegar a $2\\omega_c-W=10\\pi-3\\pi=7\\pi$.'},
{t:'figrow', n:3, items:[
 {svg:()=>{ const a=ax(Object.assign({w:225,h:170,yr:[-0.15,2.3],xlabel:'\\omega',ylabel:'Z',pad:{l:40,r:14,t:28,b:34},yticksOverride:[0.5,1,2],yticksLeft:true},
     {xr:[-15*PI,15*PI],xticksOverride:[-12*PI,-6*PI,0,6*PI,12*PI],xtickfmt:piTick}));
   const tri=(w,c,h)=>h*Math.max(0,1-Math.abs(w-c)/(2*PI)); const Z=w=>tri(w,6*PI,0.5)+tri(w,-6*PI,0.5);
   a.area(Z,-15*PI,15*PI,{color:C.in+'29',n:1600}); a.curve(Z,{color:C.in,n:4000}); return a.svg(); }, cap:'$Z(j\\omega)$ no receptor.'},
 {svg:()=>{ const a=ax(Object.assign({w:225,h:170,yr:[-0.15,2.3],xlabel:'\\omega',ylabel:'Y',pad:{l:40,r:14,t:28,b:34},yticksOverride:[0.5,1,2],yticksLeft:true},
     {xr:[-15*PI,15*PI],xticksOverride:[-12*PI,-6*PI,0,6*PI,12*PI],xtickfmt:piTick}));
   const tri=(w,c,h)=>h*Math.max(0,1-Math.abs(w-c)/(2*PI)); const Y=w=>tri(w,0,0.5)+tri(w,12*PI,0.25)+tri(w,-12*PI,0.25);
   a.area(Y,-15*PI,15*PI,{color:C.mid+'29',n:1600}); a.curve(Y,{color:C.mid,n:4000});
   a.rect(-4*PI,0,4*PI,2,{stroke:C.h,dash:'6 4',width:1.6}); return a.svg(); }, cap:'$Y(j\\omega)$ e o filtro (retângulo tracejado).'},
 {svg:()=>{ const a=ax(Object.assign({w:225,h:170,yr:[-0.15,2.3],xlabel:'\\omega',ylabel:'X',pad:{l:40,r:14,t:28,b:34},yticksOverride:[0.5,1,2],yticksLeft:true},
     {xr:[-15*PI,15*PI],xticksOverride:[-12*PI,-6*PI,0,6*PI,12*PI],xtickfmt:piTick}));
   const tri=w=>Math.max(0,1-Math.abs(w)/(2*PI));
   a.area(tri,-15*PI,15*PI,{color:C.out+'29',n:1600}); a.curve(tri,{color:C.out,n:4000}); return a.svg(); }, cap:'A saída do filtro: $X(j\\omega)$.'}
]},
{t:'p', text:'Na figura, $W=2\\pi$ e $\\omega_c=6\\pi$. As cópias de $Y$ ficam em $10\\pi\\le|\\omega|\\le14\\pi$, bem fora de um filtro de ganho 2 em $|\\omega|<4\\pi$.'},
{t:'p', text:'O receptor deve usar a portadora com a fase certa, e é por isso que o esquema se chama <b>síncrono</b>. Suponha que ele multiplique por $\\cos(\\omega_ct+\\phi)$. A identidade $\\cos\\alpha\\cos\\beta=\\tfrac12\\cos(\\alpha-\\beta)+\\tfrac12\\cos(\\alpha+\\beta)$ com $\\alpha=\\omega_ct+\\phi$ e $\\beta=\\omega_ct$ dá $\\cos(\\omega_ct)\\cos(\\omega_ct+\\phi)=\\tfrac12\\cos\\phi+\\tfrac12\\cos(2\\omega_ct+\\phi)$. O filtro mantém e dobra apenas o primeiro termo, e devolve $x(t)\\cos\\phi$. Em $\\phi=\\pi/2$, nada resta.'},

{t:'h3', text:'Um filtro passa-faixa com centro ajustável'},
{t:'p', text:'Um filtro passa-baixas ideal fixo $H_{\\text{lp}}$, com ganho 1 para $|\\omega|<\\omega_0$ e 0 além disso, pode deixar passar uma faixa em torno de qualquer frequência escolhida $\\omega_c$. Multiplique a entrada por $e^{-j\\omega_ct}$, filtre e multiplique por $e^{j\\omega_ct}$. Só a frequência do oscilador $\\omega_c$ é ajustada; o filtro nunca muda:'},
{t:'eq', tex:'x(t)\\;\\xrightarrow{\\;\\times\\,e^{-j\\omega_c t}\\;}\\;v_1(t)\\;\\longrightarrow\\;\\boxed{H_{\\text{lp}}}\\;\\longrightarrow\\;v_2(t)\\;\\xrightarrow{\\;\\times\\,e^{j\\omega_c t}\\;}\\;y(t)'},
{t:'p', text:'Acompanhe o espectro pelos três passos. Cada multiplicação por $e^{\\pm j\\omega_ct}$ é um deslocamento na frequência. A propriedade de deslocamento na frequência com o deslocamento $-\\omega_c$ substitui $\\omega$ por $\\omega+\\omega_c$. O filtro multiplica. O último deslocamento substitui $\\omega$ por $\\omega-\\omega_c$ em tudo o que vem antes dele:'},
{t:'eq', tex:'\\begin{aligned}V_1(j\\omega)&=X\\bigl(j(\\omega+\\omega_c)\\bigr),\\\\V_2(j\\omega)&=H_{\\text{lp}}(j\\omega)\\,X\\bigl(j(\\omega+\\omega_c)\\bigr),\\\\Y(j\\omega)&=V_2\\bigl(j(\\omega-\\omega_c)\\bigr)=H_{\\text{lp}}\\bigl(j(\\omega-\\omega_c)\\bigr)\\,X(j\\omega).\\end{aligned}'},
{t:'p', text:'$H_{\\text{lp}}\\bigl(j(\\omega-\\omega_c)\\bigr)=1$ exatamente quando $|\\omega-\\omega_c|<\\omega_0$. Logo $Y=X$ em $\\omega_c-\\omega_0<\\omega<\\omega_c+\\omega_0$ e $Y=0$ nos demais pontos: um filtro passa-faixa de largura $2\\omega_0$ centrado em $\\omega_c$. Com $\\omega_c=12$ e $\\omega_0=3$ rad/s, só $9<\\omega<15$ chega à saída; com $\\omega_c=8$ e $\\omega_0=1$ rad/s, só $7<\\omega<9$.'},
{t:'figrow', n:3, items:[
 {svg:()=>{ const a=ax(Object.assign({w:225,h:170,yr:[-0.15,1.45],xlabel:'\\omega',ylabel:'X',pad:{l:40,r:14,t:28,b:34},yticksOverride:[0.5,1],yticksLeft:true},W_(-8*PI,8*PI,4*PI)));
   const X=w=>1/(1+Math.pow(w/10,2)); a.area(X,9,15,{color:C.in+'29',n:600}); a.curve(X,{color:C.in,n:3000}); return a.svg(); }, cap:'$X(j\\omega)$; a faixa perto de $\\omega_c$ está sombreada.'},
 {svg:()=>{ const a=ax(Object.assign({w:225,h:170,yr:[-0.15,1.45],xlabel:'\\omega',ylabel:'V_1',pad:{l:40,r:14,t:28,b:34},yticksOverride:[0.5,1],yticksLeft:true},W_(-8*PI,8*PI,4*PI)));
   const V=w=>1/(1+Math.pow((w+12)/10,2)); a.area(V,-3,3,{color:C.mid+'29',n:600}); a.curve(V,{color:C.mid,n:3000});
   a.rect(-3,0,3,1.2,{stroke:C.h,dash:'6 4',width:1.6}); return a.svg(); }, cap:'Deslocado para baixo de $\\omega_c$; o retângulo tracejado é $H_{\\text{lp}}$.'},
 {svg:()=>{ const a=ax(Object.assign({w:225,h:170,yr:[-0.15,1.45],xlabel:'\\omega',ylabel:'Y',pad:{l:40,r:14,t:28,b:34},yticksOverride:[0.5,1],yticksLeft:true},W_(-8*PI,8*PI,4*PI)));
   const X=w=>1/(1+Math.pow(w/10,2)); const Y=w=>Math.abs(w-12)<3?X(w):0;
   a.curve(X,{color:C.in,dash:'6 4',width:1.3,n:3000}); a.area(Y,-26,26,{color:C.out+'29',n:1600}); a.curve(Y,{color:C.out,n:4000}); return a.svg(); }, cap:'Deslocado de volta: $Y(j\\omega)$ em $9<\\omega<15$.'}
]},
{t:'p', text:'A faixa perto de $-\\omega_c$ não passa. Logo $Y$ não tem simetria conjugada, e $y(t)$ é complexo mesmo quando $x(t)$ é real (Seção 5.4).'},

{t:'ex', hd:'Exemplo 5.23 — o quadrado de uma sinc', rows:[
 ['Dados','$x(t)=\\dfrac{\\sin(2\\pi t)}{\\pi t}$, logo $X(j\\omega)=1$ em $|\\omega|<2\\pi$, e $z(t)=x^{2}(t)$.'],
 ['Pedido','$Z(j\\omega)$ e $Z(j0)$.'],
 ['Método','Multiplicação no tempo é convolução na frequência, com $1/2\\pi$. Convolua a faixa com ela mesma, deslizando uma cópia sobre a outra e medindo a sobreposição.'],
 ['Solução','Dois retângulos de altura $A$ e meia largura $\\omega_0$ têm como convolução um triângulo. Com deslocamento zero, a sobreposição tem a largura total $2\\omega_0$, o que dá o pico $A\\cdot A\\cdot2\\omega_0=2A^{2}\\omega_0$. A sobreposição diminui linearmente até se anular no deslocamento $\\pm2\\omega_0$, então o triângulo ocupa $|\\omega|\\le2\\omega_0$. Aqui $A=1$ e $\\omega_0=2\\pi$, então $X*X$ é um triângulo de pico $2\\cdot1\\cdot2\\pi=4\\pi$ em $|\\omega|\\le4\\pi$. O fator $1/2\\pi$ da propriedade da multiplicação muda o pico para $4\\pi/2\\pi=2$: $$Z(j\\omega)=\\frac{1}{2\\pi}(X*X)(j\\omega)=2\\Bigl(1-\\frac{|\\omega|}{4\\pi}\\Bigr),\\qquad|\\omega|\\le4\\pi,$$ e 0 além disso. Logo $Z(j0)=2$. O espectro do quadrado é duas vezes mais largo que $X$.'],
 ['Verificação','No tempo, $x(0)=2\\pi/\\pi=2$ (Exemplo 5.6 com $W=2\\pi$), então $z(0)=x(0)^{2}=4$. Pela transformada, $z(0)=\\frac{1}{2\\pi}\\int Z\\,\\d\\omega$, e o triângulo tem área $\\tfrac12\\cdot8\\pi\\cdot2=8\\pi$, então $z(0)=8\\pi/2\\pi=4$. Os dois resultados concordam.']
]},
{t:'ex', hd:'Exemplo 5.24 — o produto de duas faixas diferentes', rows:[
 ['Dados','$x_1(t)=\\dfrac{\\sin(2\\pi t)}{\\pi t}$ e $x_2(t)=\\dfrac{\\sin(4\\pi t)}{\\pi t}$, logo $X_1=1$ em $|\\omega|<2\\pi$ e $X_2=1$ em $|\\omega|<4\\pi$.'],
 ['Pedido','A transformada $Z$ de $z(t)=x_1(t)x_2(t)$ e o pico $z(0)$.'],
 ['Método','Como no Exemplo 5.23: convolua as faixas e depois divida por $2\\pi$. Acompanhe a sobreposição enquanto a faixa estreita desliza sobre a larga.'],
 ['Solução','Para deslocamentos $|\\omega|\\le4\\pi-2\\pi=2\\pi$, a faixa estreita fica inteiramente dentro da larga, então a sobreposição mantém sua largura total $4\\pi$. Ali a convolução é constante e igual a $4\\pi$, e $Z=4\\pi/2\\pi=2$. Além disso, a sobreposição diminui linearmente e se anula quando as faixas apenas se tocam, na soma das meias larguras, $|\\omega|=2\\pi+4\\pi=6\\pi$. Logo $Z$ é um trapézio: $2$ em $|\\omega|\\le2\\pi$, caindo linearmente até 0 em $|\\omega|=6\\pi$. O patamar tem meia largura igual à diferença das meias larguras, e se reduz a um ponto quando elas são iguais, o que dá o triângulo do Exemplo 5.23.'],
 ['Verificação','O pico no tempo é o produto dos dois picos, $z(0)=x_1(0)x_2(0)=2\\times4=8$. O trapézio tem lados paralelos $4\\pi$ e $12\\pi$ e altura 2, então sua área é $\\tfrac12(4\\pi+12\\pi)\\cdot2=16\\pi$, e $z(0)=16\\pi/2\\pi=8$. Os dois resultados concordam.']
]},
{t:'figrow', n:2, items:[
 {svg:()=>{ const a=ax(Object.assign({w:340,h:180,yr:[-0.2,2.5],xlabel:'\\omega',ylabel:'Z(j\\omega)',yticksOverride:[1,2],yticksLeft:true},W_(-6*PI,6*PI,2*PI)));
   const tri=w=>Math.abs(w)<4*PI?2*(1-Math.abs(w)/(4*PI)):0;
   a.curve(w=>Math.abs(w)<2*PI?1:0,{color:C.in,dash:'7 5',width:1.4,n:3000});
   a.area(tri,-6*PI,6*PI,{color:C.out+'29',n:900}); a.curve(tri,{color:C.out,n:2400}); return a.svg(); },
  cap:'Exemplo 5.23: o triângulo de pico 2 em $|\\omega|\\le4\\pi$; tracejada, a faixa $X$.'},
 {svg:()=>{ const a=ax(Object.assign({w:340,h:180,yr:[-0.2,2.5],xlabel:'\\omega',ylabel:'Z(j\\omega)',yticksOverride:[1,2],yticksLeft:true},W_(-6*PI,6*PI,2*PI)));
   const lo=2*PI, hi=6*PI, trap=w=>{ const aw=Math.abs(w); if(aw<=lo) return 2; if(aw>=hi) return 0; return 2*(hi-aw)/(hi-lo); };
   a.area(trap,-6*PI,6*PI,{color:C.mid+'29',n:900}); a.curve(trap,{color:C.mid,n:3000}); return a.svg(); },
  cap:'Exemplo 5.24: o trapézio, constante em $|\\omega|\\le2\\pi$ e nulo além de $6\\pi$.'}
]},

/* =================================================== 5.6 */
{t:'h2', num:'5.6', text:'Sistemas a partir de uma equação diferencial'},
{t:'p', text:'A transformada de Fourier converte uma equação diferencial linear com coeficientes constantes em uma equação algébrica. Comece de'},
{t:'eq', tex:'\\sum_{k=0}^{N}a_k\\frac{\\d^{k}y(t)}{\\d t^{k}}=\\sum_{k=0}^{M}b_k\\frac{\\d^{k}x(t)}{\\d t^{k}}.'},
{t:'p', text:'Tome a transformada dos dois lados. A linearidade leva a transformada para dentro de cada soma e para além de cada coeficiente constante, e a propriedade de diferenciação substitui cada derivada $\\d^{k}/\\d t^{k}$ pelo fator $(j\\omega)^{k}$:'},
{t:'eq', tex:'\\sum_{k=0}^{N}a_k(j\\omega)^{k}Y(j\\omega)=\\sum_{k=0}^{M}b_k(j\\omega)^{k}X(j\\omega).'},
{t:'p', text:'Agora os dois lados contêm um produto simples. Ponha $Y(j\\omega)$ em evidência na soma da esquerda e $X(j\\omega)$ na soma da direita, e divida. A razão $Y/X$ é a resposta em frequência, porque para um sistema LIT $Y=XH$:'},
{t:'eqbox', cap:'Resposta em frequência a partir dos coeficientes',
 tex:['H(j\\omega)=\\frac{Y(j\\omega)}{X(j\\omega)}=\\frac{\\sum_{k=0}^{M}b_k(j\\omega)^{k}}{\\sum_{k=0}^{N}a_k(j\\omega)^{k}}'],
 after:'Os coeficientes da equação diferencial formam dois polinômios em $j\\omega$, e a razão entre eles é a resposta em frequência. $H(j\\omega)$ existe quando $h$ é absolutamente integrável, $\\int|h(t)|\\,\\d t<\\infty$. Para um sistema LIT, isso é a estabilidade no sentido BIBO, então um sistema instável não tem resposta em frequência para traçar. O caminho desta seção: transformar a equação, ler $H(j\\omega)$, expandi-la em frações simples e inverter cada termo com a tabela de pares.'},
{t:'p', text:'Durante a álgebra, ajuda escrever $s=j\\omega$. Aqui $s$ é apenas um nome para $j\\omega$ que encurta a álgebra das frações parciais; toda expressão é uma função da frequência real $\\omega$, e $j\\omega$ é reposto no final. Os dois pares inversos necessários são $1/(s+a)=1/(a+j\\omega)\\leftrightarrow e^{-at}u(t)$, do Exemplo 5.3, e, mais adiante, sua forma repetida.'},

{t:'ex', hd:'Exemplo 5.25 — polos simples', rows:[
 ['Dados','$\\dfrac{\\d^{2}y}{\\d t^{2}}+4\\dfrac{\\d y}{\\d t}+3y=\\dfrac{\\d x}{\\d t}+2x$, em repouso.'],
 ['Pedido','$H(j\\omega)$ e $h(t)$.'],
 ['Método','A equação diferencial tem coeficientes constantes, então a propriedade de diferenciação a transforma em álgebra. Forme a razão da resposta em frequência, fatore-a, expanda-a em frações simples e inverta cada termo.'],
 ['Solução','Tome a transformada dos dois lados. Cada derivada vira uma potência de $j\\omega$, e a linearidade mantém os coeficientes: $$(j\\omega)^{2}Y(j\\omega)+4(j\\omega)Y(j\\omega)+3Y(j\\omega)=(j\\omega)X(j\\omega)+2X(j\\omega).$$ Escreva $s=j\\omega$, ponha $Y$ em evidência à esquerda e $X$ à direita, e divida: $$H=\\frac{Y}{X}=\\frac{s+2}{s^{2}+4s+3}.$$ Fatore o denominador. Suas raízes são os valores de $s$ em que $s^{2}+4s+3=0$, isto é, $s=-1$ e $s=-3$, então $s^{2}+4s+3=(s+1)(s+3)$. As raízes se chamam <b>polos</b>. Expanda em frações simples: $$\\frac{s+2}{(s+1)(s+3)}=\\frac{A}{s+1}+\\frac{B}{s+3},\\qquad s+2=A(s+3)+B(s+1).$$ Faça $s=-1$ para que o termo em $B$ se anule: $-1+2=A(-1+3)$, logo $1=2A$ e $A=\\tfrac12$. Faça $s=-3$ para que o termo em $A$ se anule: $-3+2=B(-3+1)$, logo $-1=-2B$ e $B=\\tfrac12$. Esta é a <b>regra do encobrimento</b>: cubra um fator e calcule o resto na raiz desse fator, $A=\\frac{s+2}{s+3}\\big|_{s=-1}$ e $B=\\frac{s+2}{s+1}\\big|_{s=-3}$. Portanto $$H(j\\omega)=\\frac{1/2}{1+j\\omega}+\\frac{1/2}{3+j\\omega},$$ e cada fração é o par do Exemplo 5.3, logo $$h(t)=\\Bigl[\\tfrac12e^{-t}+\\tfrac12e^{-3t}\\Bigr]u(t).$$'],
 ['Verificação','Em $\\omega=0$, a razão dá $H(j0)=2/3$. A transformada em $\\omega=0$ é a área, e $\\int_{0}^{\\infty}h\\,\\d t=\\tfrac12\\cdot1+\\tfrac12\\cdot\\tfrac13=\\tfrac12+\\tfrac16=\\tfrac23$, o que concorda. Além disso, $h(0^{+})=\\tfrac12+\\tfrac12=1$. Os polos $s=-1$ e $s=-3$ são negativos, então as duas exponenciais decaem, $h$ é absolutamente integrável, o sistema é estável e $H$ existe.']
]},
{t:'h3', text:'A resposta em frequência do exemplo'},
{t:'p', text:'O módulo de um quociente de produtos é o quociente dos produtos dos módulos. O ângulo é o ângulo do numerador menos os ângulos do denominador, e cada fator $c+j\\omega$ com $c>0$ tem ângulo $\\tan^{-1}(\\omega/c)$:'},
{t:'eq', tex:'\\begin{aligned}|H(j\\omega)|&=\\frac{|2+j\\omega|}{|1+j\\omega|\\,|3+j\\omega|}=\\frac{\\sqrt{4+\\omega^{2}}}{\\sqrt{1+\\omega^{2}}\\,\\sqrt{9+\\omega^{2}}},\\\\\\angle H(j\\omega)&=\\tan^{-1}\\frac{\\omega}{2}-\\tan^{-1}\\omega-\\tan^{-1}\\frac{\\omega}{3}.\\end{aligned}'},
{t:'p', text:'Em $\\omega=0$, o sistema deixa passar $2/3=0.667$ de uma constante. Para $\\omega$ grande, o numerador tem um fator e o denominador tem dois, então $|H|\\approx\\omega/\\omega^{2}=1/\\omega$; em $\\omega=100$ rad/s, $|H|=0.009997\\approx0.01$. Cada arco tangente tende a $\\pi/2$, então a fase tende a $\\pi/2-\\pi/2-\\pi/2=-\\pi/2$. A magnitude é par e a fase é ímpar, como exige um $h$ real.'},
{t:'figrow', n:2, items:[
 {svg:()=>{ const a=ax(Object.assign({w:340,h:180,yr:[-0.08,0.8],xlabel:'\\omega',ylabel:'|H(j\\omega)|',yticksOverride:[0.3333,0.6667],ytickfmt:v=>v.toFixed(2),yticksLeft:true},W_(-3*PI,3*PI,PI)));
   a.curve(w=>Math.hypot(2,w)/(Math.hypot(1,w)*Math.hypot(3,w)),{color:C.h,n:2000}); a.point(0,2/3,{color:C.coral,r:3.6}); return a.svg(); }, cap:'A magnitude, $2/3$ em $\\omega=0$.'},
 {svg:()=>{ const a=ax(Object.assign({w:340,h:180,yr:[-1.7,1.7],xlabel:'\\omega',ylabel:'\\angle H(j\\omega)',yticksOverride:[-1.5708,-0.7854,0.7854,1.5708],ytickfmt:v=>v.toFixed(2),yticksLeft:true},W_(-3*PI,3*PI,PI)));
   a.curve(w=>Math.atan2(w,2)-Math.atan2(w,1)-Math.atan2(w,3),{color:C.mid,n:2000}); return a.svg(); }, cap:'A fase em rad, ímpar em $\\omega$.'}
]},

{t:'h3', text:'Polos repetidos'},
{t:'p', text:'A regra do encobrimento supõe que cada fator do denominador aparece uma vez. Quando um fator $(s-\\lambda)$ aparece $m$ vezes, é preciso um termo para cada potência:'},
{t:'eq', tex:'F(s)=\\frac{N(s)}{(s-\\lambda)^{m}Q(s)}=\\frac{c_{m}}{(s-\\lambda)^{m}}+\\dots+\\frac{c_{1}}{s-\\lambda}+(\\text{termos de }Q).'},
{t:'p', text:'Aqui o encobrimento falha. Multiplique só por $(s-\\lambda)$, e $m-1$ fatores sobram no denominador, então fazer $s=\\lambda$ divide por zero. Multiplique, em vez disso, pelo fator completo $(s-\\lambda)^{m}$: então $(s-\\lambda)^{m}F(s)=c_m+c_{m-1}(s-\\lambda)+\\dots+c_1(s-\\lambda)^{m-1}+(s-\\lambda)^{m}(\\text{termos de }Q)$. Fazer $s=\\lambda$ remove todos os termos exceto $c_m$. Para chegar ao coeficiente seguinte, derive uma vez antes de fazer $s=\\lambda$: a constante $c_m$ desaparece, o termo $c_{m-1}(s-\\lambda)$ deixa $c_{m-1}$, e todos os outros termos ainda carregam um fator $(s-\\lambda)$ e se anulam. Cada nova derivada destaca mais um coeficiente, com um fatorial que vem de derivar a potência.'},
{t:'eqbox', cap:'Regra do polo repetido',
 tex:['c_{m-k}=\\frac{1}{k!}\\left.\\frac{\\d^{k}}{\\d s^{k}}\\Bigl[(s-\\lambda)^{m}F(s)\\Bigr]\\right|_{s=\\lambda},\\qquad k=0,1,\\dots,m-1'],
 after:'O caso $k=0$ é a regra do encobrimento e dá $c_m$.'},
{t:'p', text:'Os pares inversos decorrem da propriedade de diferenciação na frequência da Seção 5.4. Essa propriedade deu $te^{-at}u(t)\\leftrightarrow1/(a+j\\omega)^{2}$. Suponha que $\\frac{t^{n-1}}{(n-1)!}e^{-at}u(t)\\leftrightarrow(a+j\\omega)^{-n}$ para algum $n\\ge1$. Multiplique o sinal por $t/n$; a propriedade multiplica a transformada por $j/n$ e a deriva:'},
{t:'eq', tex:'\\frac{t^{n}}{n!}e^{-at}u(t)\\;\\longleftrightarrow\\;\\frac{j}{n}\\,\\frac{\\d}{\\d\\omega}(a+j\\omega)^{-n}=\\frac{j}{n}\\cdot(-n)\\,j\\,(a+j\\omega)^{-n-1}=\\frac{1}{(a+j\\omega)^{n+1}}.'},
{t:'p', text:'Logo, por indução, $\\frac{t^{n-1}}{(n-1)!}e^{-at}u(t)\\leftrightarrow1/(a+j\\omega)^{n}$ para todo $n\\ge1$, com $a>0$. Um polo repetido sempre traz uma potência de $t$ para o domínio do tempo. O polo duplo dá $te^{-at}u(t)$, que começa em 0 e tem pico em $t=1/a$; por exemplo, $1/(j\\omega+2)^{2}\\leftrightarrow te^{-2t}u(t)$.'},

{t:'ex', hd:'Exemplo 5.26 — um polo repetido e a verificação que detecta um sinal algébrico trocado', rows:[
 ['Dados','O sistema do Exemplo 5.25, $H(j\\omega)=\\dfrac{j\\omega+2}{(j\\omega+1)(j\\omega+3)}$, com entrada $x(t)=e^{-t}u(t)$.'],
 ['Pedido','$y(t)$.'],
 ['Método','A entrada passa por um sistema LIT, então calcule $Y=XH$. Escreva $s=j\\omega$, expanda $Y$ em frações parciais com a regra do polo repetido e inverta cada termo.'],
 ['Solução','O Exemplo 5.3 dá $X=1/(s+1)$. Multiplique: $$Y=\\frac{1}{s+1}\\cdot\\frac{s+2}{(s+1)(s+3)}=\\frac{s+2}{(s+1)^{2}(s+3)}.$$ O polo da entrada coincide com um polo do sistema, então $s=-1$ passa a ser um polo duplo. É preciso um termo para cada potência de $(s+1)$, então $Y$ se divide em três termos: $$Y=\\frac{A}{s+1}+\\frac{B}{(s+1)^{2}}+\\frac{C}{s+3}.$$ Para $B$, multiplique por $(s+1)^{2}$ e faça $s=-1$: $$B=\\Bigl[(s+1)^{2}Y\\Bigr]_{s=-1}=\\left.\\frac{s+2}{s+3}\\right|_{s=-1}=\\frac{-1+2}{-1+3}=\\frac12.$$ Para $A$, derive o mesmo produto uma vez antes de fazer $s=-1$. Pela regra do quociente, $\\frac{\\d}{\\d s}\\frac{s+2}{s+3}=\\frac{(s+3)\\cdot1-(s+2)\\cdot1}{(s+3)^{2}}=\\frac{1}{(s+3)^{2}}$, então $$A=\\frac{\\d}{\\d s}\\Bigl[(s+1)^{2}Y\\Bigr]_{s=-1}=\\left.\\frac{1}{(s+3)^{2}}\\right|_{s=-1}=\\frac{1}{2^{2}}=\\frac14.$$ Para $C$, o fator $(s+3)$ é simples, então cubra-o e faça $s=-3$: $$C=\\Bigl[(s+3)Y\\Bigr]_{s=-3}=\\left.\\frac{s+2}{(s+1)^{2}}\\right|_{s=-3}=\\frac{-3+2}{(-3+1)^{2}}=\\frac{-1}{4}=-\\frac14.$$ $C$ é negativo, e o sinal de menos se perde mais facilmente na linha em que as três frações são escritas juntas. Inverta termo a termo com $1/(s+a)\\leftrightarrow e^{-at}u(t)$ e $1/(s+a)^{2}\\leftrightarrow te^{-at}u(t)$: $$y(t)=\\left[\\tfrac14e^{-t}+\\tfrac12t\\,e^{-t}-\\tfrac14e^{-3t}\\right]u(t).$$'],
 ['Verificação','$y=x*h$ com $x$ e $h$ causais, logo $y(0)=0$. A resposta dá $y(0)=\\frac14+0-\\frac14=0$. Montar $C$ como $+\\frac14$ daria $y(0)=\\frac14+0+\\frac14=\\frac12$, o que nenhuma convolução de dois sinais causais pode dar. Comparar as curvas em outros pontos decide pouco: em $t=2$ os dois candidatos valem $0.1685$ e $0.1698$, que concordam só até a segunda casa decimal, enquanto em $t=0$ eles diferem de $0.5$. A convolução direta de $x$ com $h$, $$y(t)=\\int_{0}^{t}e^{-(t-\\tau)}\\Bigl[\\tfrac12e^{-\\tau}+\\tfrac12e^{-3\\tau}\\Bigr]\\d\\tau=e^{-t}\\Bigl[\\tfrac12t+\\tfrac14\\bigl(1-e^{-2t}\\bigr)\\Bigr],$$ devolve os mesmos três termos com os mesmos sinais algébricos. O passo do meio usa $\\int_{0}^{t}\\tfrac12e^{-2\\tau}\\,\\d\\tau=\\tfrac14(1-e^{-2t})$.']
]},
{t:'fig', svg:()=>{
  const a=ax({w:700,h:200,xr:[-0.4,4],yr:[-0.08,0.62],xlabel:'t\\;[\\text{s}]',ylabel:'y(t)',xtarget:7,yticksOverride:[0,0.25,0.5],yticksLeft:true});
  a.curve(t=>t<0?0:0.25*Math.exp(-t)+0.5*t*Math.exp(-t)-0.25*Math.exp(-3*t),{color:C.out,width:2.4,n:2400});
  a.curve(t=>t<0?0:0.25*Math.exp(-t)+0.5*t*Math.exp(-t)+0.25*Math.exp(-3*t),{color:C.err,width:1.8,dash:'6 4',n:2400});
  a.point(0,0,{color:C.coral,r:4}); a.point(0,0.5,{color:C.err,r:4});
  return a.svg(); },
  cap:'A saída com $C=-\\frac14$ (contínua) e, tracejada, a versão com o sinal algébrico perdido. Elas diferem de $0.5$ na origem e de cerca de $0.001$ em $t=2$.'},

/* =================================================== 5.7 */
{t:'h2', num:'5.7', text:'Resumo'},
{t:'h3', text:'Propriedades'},
{t:'table', cap:'Propriedades da transformada de Fourier de tempo contínuo.', head:['Propriedade','Enunciado'], rows:[
 ['Linearidade','$a x_1(t)+b x_2(t)\\;\\leftrightarrow\\;a X_1(j\\omega)+b X_2(j\\omega)$'],
 ['Deslocamento no tempo','$x(t-t_0)\\;\\leftrightarrow\\;e^{-j\\omega t_0}X(j\\omega)$'],
 ['Deslocamento na frequência','$e^{j\\omega_0t}x(t)\\;\\leftrightarrow\\;X\\bigl(j(\\omega-\\omega_0)\\bigr)$'],
 ['Conjugação','$x^{*}(t)\\;\\leftrightarrow\\;X^{*}(-j\\omega)$'],
 ['Reflexão no tempo','$x(-t)\\;\\leftrightarrow\\;X(-j\\omega)$'],
 ['Mudança de escala no tempo','$x(at)\\;\\leftrightarrow\\;\\frac{1}{|a|}X(j\\omega/a)$'],
 ['Convolução','$x(t)*h(t)\\;\\leftrightarrow\\;X(j\\omega)H(j\\omega)$'],
 ['Multiplicação','$x(t)y(t)\\;\\leftrightarrow\\;\\frac{1}{2\\pi}X(j\\omega)*Y(j\\omega)$'],
 ['Dualidade','$X(t)\\;\\leftrightarrow\\;2\\pi x(-\\omega)$'],
 ['Diferenciação no tempo','$\\d^{n}x/\\d t^{n}\\;\\leftrightarrow\\;(j\\omega)^{n}X(j\\omega)$'],
 ['Integração','$\\int_{-\\infty}^{t}x(\\tau)\\,\\d\\tau\\;\\leftrightarrow\\;\\frac{1}{j\\omega}X(j\\omega)+\\pi X(0)\\delta(\\omega)$'],
 ['Diferenciação na frequência','$t\\,x(t)\\;\\leftrightarrow\\;j\\,\\d X(j\\omega)/\\d\\omega$'],
 ['Sinal real','$X(-j\\omega)=X^{*}(j\\omega)$: $|X|$ par, $\\angle X$ ímpar'],
 ['Real e par','$X(j\\omega)$ real e par'],
 ['Real e ímpar','$X(j\\omega)$ puramente imaginária e ímpar'],
 ['Partes par e ímpar','$\\Ev\\{x\\}\\leftrightarrow\\operatorname{Re}\\{X\\}$, $\\Od\\{x\\}\\leftrightarrow j\\operatorname{Im}\\{X\\}$'],
 ['Parseval','$\\int|x(t)|^{2}\\,\\d t=\\frac{1}{2\\pi}\\int|X(j\\omega)|^{2}\\,\\d\\omega$']
]},
{t:'p', text:'Duas linhas trazem uma condição. A integração mantém $\\pi X(0)\\delta(\\omega)$ sempre que o sinal tem área não nula. A mudança de escala traz $1/|a|$, com o módulo, de modo que uma reflexão é contada uma só vez. Confira toda resposta em $\\omega=0$ com a área.'},
{t:'h3', text:'Pares de transformadas'},
{t:'table', cap:'Pares de transformadas de Fourier de tempo contínuo.', head:['Sinal','Par'], rows:[
 ['Impulso','$\\delta(t)\\;\\leftrightarrow\\;1$'],
 ['Impulso deslocado','$\\delta(t-t_0)\\;\\leftrightarrow\\;e^{-j\\omega t_0}$'],
 ['Degrau unitário','$u(t)\\;\\leftrightarrow\\;\\frac{1}{j\\omega}+\\pi\\delta(\\omega)$'],
 ['Exponencial unilateral','$e^{-at}u(t)\\;\\leftrightarrow\\;\\frac{1}{a+j\\omega}$, $a>0$'],
 ['Polo repetido','$\\frac{t^{n-1}}{(n-1)!}e^{-at}u(t)\\;\\leftrightarrow\\;\\frac{1}{(a+j\\omega)^{n}}$, $a>0$'],
 ['Exponencial bilateral','$e^{-a|t|}\\;\\leftrightarrow\\;\\frac{2a}{a^{2}+\\omega^{2}}$, $a>0$'],
 ['Pulso retangular','$1$ em $|t|<T_1\\;\\leftrightarrow\\;\\frac{2\\sin(\\omega T_1)}{\\omega}=2T_1\\operatorname{sinc}(\\omega T_1)$'],
 ['Faixa passa-baixas ideal','$\\frac{\\sin(Wt)}{\\pi t}\\;\\leftrightarrow\\;1$ em $|\\omega|<W$'],
 ['Constante','$1\\;\\leftrightarrow\\;2\\pi\\delta(\\omega)$'],
 ['Exponencial complexa','$e^{j\\omega_0t}\\;\\leftrightarrow\\;2\\pi\\delta(\\omega-\\omega_0)$'],
 ['Cosseno','$\\cos(\\omega_0t)\\;\\leftrightarrow\\;\\pi\\delta(\\omega-\\omega_0)+\\pi\\delta(\\omega+\\omega_0)$'],
 ['Seno','$\\sin(\\omega_0t)\\;\\leftrightarrow\\;\\frac{\\pi}{j}\\delta(\\omega-\\omega_0)-\\frac{\\pi}{j}\\delta(\\omega+\\omega_0)$'],
 ['Sinal periódico','$\\sum_k a_ke^{jk\\omega_0t}\\;\\leftrightarrow\\;\\sum_k 2\\pi a_k\\delta(\\omega-k\\omega_0)$'],
 ['Onda quadrada','$1$ em $|t|<T_1$ em cada período $T$ $\\;\\leftrightarrow\\;\\sum_{k\\neq0}\\frac{2\\sin(k\\omega_0T_1)}{k}\\delta(\\omega-k\\omega_0)+\\frac{4\\pi T_1}{T}\\delta(\\omega)$'],
 ['Trem de impulsos','$\\sum_k\\delta(t-kT)\\;\\leftrightarrow\\;\\frac{2\\pi}{T}\\sum_k\\delta\\bigl(\\omega-\\frac{2\\pi k}{T}\\bigr)$']
]},
{t:'p', text:'Toda sinc da tabela é não normalizada, $\\operatorname{sinc}(\\theta)=\\sin\\theta/\\theta$; uma tabela na convenção normalizada divide o argumento por $\\pi$. Os pares exponenciais valem apenas para $a>0$.'},
{t:'h3', text:'O que levar adiante'},
{t:'ul', items:[
 'Deixe o período de um trem de pulsos crescer: $T a_k$ amostra uma envoltória, e no limite a envoltória é $X(j\\omega)$.',
 'A análise integra em $t$ e devolve $X(j\\omega)$; a síntese integra em $\\omega$, carrega $1/2\\pi$ e devolve $x(t)$.',
 'Energia finita <b>ou</b> as condições de Dirichlet bastam; nenhuma das duas é necessária. Num salto, a integral de síntese dá o ponto médio, e uma faixa cortada deixa uma sobrelevação de cerca de $0.09$ que não diminui.',
 'A convenção da sinc aqui é $\\operatorname{sinc}(\\theta)=\\sin\\theta/\\theta$, e ela é indicada em cada ponto de uso.',
 'Estreitar um sinal no tempo alarga seu espectro. Duração finita impede a limitação de banda; duração infinita não garante nada.',
 'Um sinal periódico se transforma em impulsos de peso $2\\pi a_k$ nas harmônicas, e não nos próprios coeficientes.',
 'Um atraso multiplica por $e^{-j\\omega t_0}$: a magnitude se mantém e a fase ganha $-\\omega t_0$. Um sinal real tem magnitude par e fase ímpar.',
 'Convolução no tempo é multiplicação na frequência; multiplicação no tempo é convolução na frequência, com $1/2\\pi$. Uma portadora produz duas cópias com metade da altura. As cópias sempre aparecem; a sobreposição é um evento à parte, e é ela que perde informação.',
 'Parseval: $\\int|x|^{2}\\,\\d t=\\frac{1}{2\\pi}\\int|X|^{2}\\,\\d\\omega$, com $R=1\\,\\Omega$.',
 'Uma equação diferencial dá $H(j\\omega)$ como razão de polinômios em $j\\omega$; frações parciais e a tabela dão $h(t)$. Um polo repetido exige a regra da derivada, e uma convolução causal deve começar em zero.'
]},
{t:'p', text:'Tudo aqui foi em tempo contínuo. Um computador vê uma sequência, não um sinal, e a mesma pergunta precisa ser feita de novo para $x[n]$. Uma coisa muda, e ela muda tudo: $e^{-j(\\omega+2\\pi)n}=e^{-j\\omega n}$ para todo inteiro $n$, então um espectro de tempo discreto se repete com período $2\\pi$. Esse é o Capítulo 6.'},

{t:'h3', text:'Exercícios'},
{t:'q', n:'5.1', text:'Um trem de pulsos vale 1 em $|t|<1$ em cada período $T_0=6$ s. Escreva $T_0a_k$ como uma amostra da envoltória do pulso e encontre $a_0$ e $a_1$.', ans:'A envoltória é a transformada de um pulso, $E(\\omega)=2\\sin\\omega/\\omega$, e $T_0a_k=E(k\\omega_0)$ com $\\omega_0=2\\pi/6=\\pi/3$ rad/s. Em $k=0$, a envoltória vale seu limite $2$, logo $a_0=2/6=1/3$. Em $k=1$, $a_1=\\frac{1}{6}\\cdot\\frac{2\\sin(\\pi/3)}{\\pi/3}=\\frac{1}{6}\\cdot\\frac{2(0.8660)(3)}{\\pi}=0.2757$.'},
{t:'q', n:'5.2', text:'Encontre a transformada de $x(t)=e^{-3|t|}$ e dê seus valores em $\\omega=0$ e $\\omega=3$ rad/s.', ans:'O par bilateral com $a=3$ dá $X(j\\omega)=\\frac{6}{9+\\omega^{2}}$. Logo $X(j0)=6/9=2/3$ e $X(j3)=6/18=1/3$: em $\\omega=a$ o espectro vale metade do seu pico.'},
{t:'q', n:'5.3', text:'Um pulso vale 1 em $|t|<2$. Escreva sua transformada com a sinc não normalizada, $\\operatorname{sinc}\\theta=\\sin\\theta/\\theta$, e encontre $X(j0)$ e o primeiro zero com $\\omega>0$.', ans:'Com $T_1=2$, $X(j\\omega)=\\frac{2\\sin(2\\omega)}{\\omega}=4\\operatorname{sinc}(2\\omega)$. $X(j0)=2T_1=4$, a área do pulso. O primeiro zero fica em $2\\omega=\\pi$, logo $\\omega=\\pi/2$ rad/s.'},
{t:'q', n:'5.4', text:'Encontre a transformada de $x(t)=2+\\cos(4t)-\\sin(4t)$. Dê o peso de cada impulso e verifique que os dois pesos em $\\pm4$ são conjugados.', ans:'Termo a termo: $2\\to4\\pi\\delta(\\omega)$, $\\cos(4t)\\to\\pi\\delta(\\omega-4)+\\pi\\delta(\\omega+4)$ e $-\\sin(4t)\\to-\\frac{\\pi}{j}\\delta(\\omega-4)+\\frac{\\pi}{j}\\delta(\\omega+4)$. Com $1/j=-j$, o peso em $\\omega=4$ é $\\pi+j\\pi=\\pi(1+j)$ e em $\\omega=-4$ é $\\pi-j\\pi=\\pi(1-j)$. Eles são conjugados, como exige um sinal real. O peso em $\\omega=0$ é $4\\pi$.'},
{t:'q', n:'5.5', text:'Encontre $|X(j2)|$ e $\\angle X(j2)$ para $x(t)=e^{-2(t-3)}u(t-3)$.', ans:'O sinal é $e^{-2t}u(t)$ atrasado de $t_0=3$ s, logo $X(j\\omega)=\\frac{e^{-j3\\omega}}{2+j\\omega}$. Em $\\omega=2$: $|X(j2)|=1/|2+j2|=1/\\sqrt8=0.3536$, pois o fator de atraso tem magnitude 1. A fase é $-3(2)-\\arctan(2/2)=-6-\\pi/4=-6.785$ rad.'},
{t:'q', n:'5.6', text:'Use a relação de Parseval para encontrar a energia de $x(t)=\\frac{\\sin(4t)}{\\pi t}$, com $R=1\\,\\Omega$.', ans:'O par passa-baixas ideal com $W=4$ dá $X(j\\omega)=1$ em $|\\omega|<4$ e 0 fora. Logo $E=\\frac{1}{2\\pi}\\int_{-4}^{4}1^{2}\\,\\d\\omega=\\frac{8}{2\\pi}=\\frac{4}{\\pi}=1.273$ J.'},
{t:'q', n:'5.7', text:'$X(j\\omega)$ é nula para $|\\omega|>3$ rad/s e $X(j0)=4$. Descreva o espectro de $x(t)\\cos(10t)$, dê a altura de pico de cada cópia e encontre a menor frequência de portadora para a qual as cópias não se sobrepõem.', ans:'A multiplicação por $\\cos(10t)$ dá $\\tfrac12X(j(\\omega-10))+\\tfrac12X(j(\\omega+10))$: duas cópias, em $7\\le\\omega\\le13$ e $-13\\le\\omega\\le-7$, cada uma com pico $\\tfrac12\\cdot4=2$. Com portadora $\\omega_c$, as cópias ocupam $[\\omega_c-3,\\omega_c+3]$ e $[-\\omega_c-3,-\\omega_c+3]$. Elas ficam separadas quando $\\omega_c-3\\ge-\\omega_c+3$, isto é, $\\omega_c\\ge3$ rad/s.'},
{t:'q', n:'5.8', text:'Um sistema obedece a $\\frac{\\d y}{\\d t}+4y(t)=2x(t)$. Encontre $H(j\\omega)$ e $h(t)$, e depois a saída para $x(t)=e^{-2t}u(t)$.', ans:'Tome a transformada dos dois lados: $(j\\omega+4)Y=2X$, logo $H(j\\omega)=\\frac{2}{4+j\\omega}$ e $h(t)=2e^{-4t}u(t)$. Com $X=\\frac{1}{2+j\\omega}$, $Y=\\frac{2}{(2+j\\omega)(4+j\\omega)}=\\frac{1}{2+j\\omega}-\\frac{1}{4+j\\omega}$, por frações parciais com $A=2/(4-2)=1$ e $B=2/(2-4)=-1$. Logo $y(t)=\\bigl(e^{-2t}-e^{-4t}\\bigr)u(t)$. Verificação: $y(0)=0$, como exige uma convolução causal.'}
];
})();
