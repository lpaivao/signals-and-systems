/* ==========================================================================
   Practice questions — Module 4.
   The module closes with a pager of thirty open-ended questions. The worked
   solution of every question is hidden until the reader
   asks for it, so a first pass shows the target and not the answer.
   ========================================================================== */
(function(){
const P = PLOT, C = P.COL;
const disc=(f,a,b)=>{const o=[];for(let n=Math.ceil(a);n<=b;n++)o.push([n,f(n)]);return o;};
const seq =(vals,n0)=>vals.map((v,i)=>[n0+i,v]);
const pair=(a,b)=>`<div class="dr-pair"><div>${a}</div><div>${b}</div></div>`;

/* ======================================================================
   MODULE 4 — Fourier Series
   ====================================================================== */

CONTENT.DRILL = CONTENT.DRILL.concat([

{ id:'D4-01', module:'M4', type:'fs-coef', src:'MT2 Q1',
  stem:'Seja $$x(t)=4+2\\cos(2\\pi t)+6\\sin\\!\\left(\\tfrac{2\\pi}{3}t\\right).$$',
  parts:['Determine o período fundamental $T_0$ e $\\omega_0$, e diga qual harmônica é cada termo.',
         'Determine $a_k$ para todo $k$ e esboce o espectro de magnitude.',
         'Esboce o espectro de fase.'],
  sol:'<b>Dados.</b> Uma constante mais duas senoides em $2\\pi$ e $2\\pi/3$ rad/s.<br>'
     +'<b>Pedido.</b> $T_0$, todos os coeficientes e os dois espectros.<br>'
     +'<b>Método.</b> Determine primeiro o período comum, porque todo índice de harmônica é contado em relação ao seu $\\omega_0$. Aplicadas as fórmulas de Euler, o sinal já é uma soma de exponenciais, logo nenhuma integração é necessária.<br>'
     +'<b>Solução — parte (a).</b> $T_1=1$ e $T_2=3$, logo$$T_0=\\operatorname{lcm}(1,3)=3\\;\\text{s},\\qquad\\omega_0=\\frac{2\\pi}{3}\\;\\text{rad/s}.$$O cosseno está em $2\\pi=3\\omega_0$: a terceira harmônica. O seno está em $2\\pi/3=\\omega_0$: a primeira harmônica.<br>'
     +'<b>Solução — parte (b).</b> Usando $\\cos\\theta=\\tfrac12(e^{j\\theta}+e^{-j\\theta})$ e $\\sin\\theta=\\tfrac{1}{2j}(e^{j\\theta}-e^{-j\\theta})$,$$2\\cos(3\\omega_0t)=e^{j3\\omega_0t}+e^{-j3\\omega_0t},\\qquad 6\\sin(\\omega_0t)=-3j\\,e^{j\\omega_0t}+3j\\,e^{-j\\omega_0t}.$$Portanto$$a_0=4,\\qquad a_{1}=-3j,\\qquad a_{-1}=3j,\\qquad a_{3}=a_{-3}=1,$$e todos os outros coeficientes são nulos. Magnitudes: $|a_0|=4$, $|a_{\\pm1}|=3$, $|a_{\\pm3}|=1$.<br>'
     +'<b>Solução — parte (c).</b> Fases: $\\angle a_0=0$, $\\angle a_1=-\\tfrac{\\pi}{2}$, $\\angle a_{-1}=\\tfrac{\\pi}{2}$, $\\angle a_3=\\angle a_{-3}=0$.<br>'
     +'<b>Verificação.</b> O sinal é real, e $a_{-k}=a_k^{*}$ vale em todo $k$: $\\overline{-3j}=3j$ e $1$ é seu próprio conjugado. Os termos senoidais têm média nula, logo a média em um período é o termo constante $4$. Isso concorda com $a_0$.',
  figSol:()=>pair(
    (()=>{const a=P.Axes({w:520,h:250,xr:[-4.6,4.6],yr:[-0.5,5],xlabel:'k',ylabel:'|a_k|',
      pad:{l:50,r:26,t:32,b:34},xstep:1,ystep:1});
      a.stem([[-3,1],[-1,3],[0,4],[1,3],[3,1]],{color:C.in}); return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:250,xr:[-4.6,4.6],yr:[-2.2,2.2],xlabel:'k',ylabel:'\\angle a_k\\;(\\text{rad})',
      pad:{l:62,r:26,t:32,b:34},xstep:1,
      yticksOverride:[-Math.PI/2,0,Math.PI/2],ytickfmt:P.piTick,texTicks:true});
      a.stem([[-3,0],[-1,Math.PI/2],[0,0],[1,-Math.PI/2],[3,0]],{color:C.mid,showZero:true}); return a.svg();})()),
  err:'Obter corretamente $T_0=1\\cdot3=3$, mas depois indexar o termo seno em relação a $\\omega_0=2\\pi$ (a frequência do próprio cosseno) em vez da verdadeira fundamental $2\\pi/3$. Isso dá o seno como terceira harmônica e o cosseno como primeira — os dois trocados.',
  teach:'Peça o número da harmônica de cada termo antes de escrever qualquer coeficiente. Um aluno que não consegue dizer aqui "primeira harmônica, terceira harmônica" vai indexar errado toda soma mais longa adiante no módulo.' },

{ id:'D4-02', module:'M4', type:'fs-coef', src:'MT2 Q1',
  stem:'Um sinal periódico tem $T_0=6$ e, dentro de um período, vale $3$ para $|t|<1$ e $0$ para $1<|t|<3$.',
  parts:['Determine $a_0$ por inspeção.',
         'Determine $a_k$ para $k\\neq0$ usando a equação de análise.',
         'Esboce $|a_k|$ para $-6\\le k\\le6$ e diga quais harmônicas estão ausentes.'],
  figure:()=>{const a=P.Axes({w:1080,h:250,xr:[-7.4,7.4],yr:[-0.4,3.8],xlabel:'t\\;(\\text{s})',ylabel:'x(t)',
      pad:{l:52,r:28,t:30,b:38},xstep:1,ystep:1});
    const pulse=t=>{let u=t-6*Math.round(t/6); return Math.abs(u)<1?3:0;};
    a.curve(pulse,{color:C.in,n:2600}); return a.svg();},
  sol:'<b>Dados.</b> Um pulso retangular de altura $3$, meia largura $T_1=1$ e período $T_0=6$, logo $\\omega_0=\\tfrac{2\\pi}{6}=\\tfrac{\\pi}{3}$.<br>'
     +'<b>Pedido.</b> Os coeficientes e as harmônicas ausentes.<br>'
     +'<b>Método.</b> $a_0$ é a média em um período. Para $k\\neq0$,$$a_k=\\frac{1}{T_0}\\int_{T_0}x(t)e^{-jk\\omega_0t}\\,\\d t,$$tomando o período $-3\\le t\\le3$, de modo que a integral só percorre $-1\\le t\\le1$.<br>'
     +'<b>Solução — parte (a).</b>$$a_0=\\frac{2T_1\\cdot3}{T_0}=\\frac{2\\cdot3}{6}=1.$$'
     +'<b>Solução — parte (b).</b>$$a_k=\\frac{1}{6}\\int_{-1}^{1}3\\,e^{-jk\\omega_0t}\\,\\d t=\\frac{3}{6}\\cdot\\frac{2\\sin(k\\omega_0)}{k\\omega_0}=\\frac{\\sin(k\\pi/3)}{k\\pi/3}\\cdot\\frac12=\\frac{3\\sin(k\\pi/3)}{k\\pi}.$$'
     +'<b>Solução — parte (c).</b> $\\sin(k\\pi/3)=0$ sempre que $k$ é múltiplo de $3$, logo <b>toda terceira harmônica está ausente</b>: $a_3=a_6=0$. As demais dão$$a_1\\approx0.8270,\\quad a_2\\approx0.4135,\\quad a_4\\approx-0.2067,\\quad a_5\\approx-0.1654,$$logo $|a_k|$ decai aproximadamente como $1/|k|$ entre os zeros.<br>'
     +'<b>Verificação.</b> Todo coeficiente é real, como deve ser: o sinal é par, logo $a_{-k}=a_k$. Fazendo $k\\to0$ na fórmula, $\\dfrac{3\\sin(k\\pi/3)}{k\\pi}\\to\\dfrac{3\\cdot(\\pi/3)}{\\pi}=1$, o que coincide com $a_0$ da parte (a) sem um cálculo separado. O ciclo de trabalho é $2T_1/T_0=1/3$, e $a_0=$ altura $\\times$ ciclo de trabalho $=3\\times\\tfrac13=1$, um segundo caminho para o mesmo número.',
  figSol:()=>{const ak=k=>k===0?1:3*Math.sin(k*Math.PI/3)/(k*Math.PI);
    const a=P.Axes({w:1080,h:280,xr:[-6.8,6.8],yr:[-0.3,1.15],xlabel:'k',ylabel:'|a_k|',
      pad:{l:56,r:28,t:32,b:34},xstep:1,ystep:0.25});
    a.stem(disc(k=>Math.abs(ak(k)),-6,6),{color:C.in,showZero:true}); return a.svg();},
  err:'Escrever $a_k=\\dfrac{3\\sin(k\\pi/3)}{k\\pi/3}$ ao cancelar incorretamente o fator $\\tfrac13$. Isso triplica todos os coeficientes e leva o limite $k\\to0$ a $3$ em vez de $1$.',
  teach:'A verificação do limite $k\\to0$ custa uma linha e detecta todo deslize de fator de escala nesta dedução. Exija-a antes de enunciar o padrão de harmônicas nulas da parte (c).' },

{ id:'D4-03', module:'M4', type:'fs-coef', src:'MT2 Q1',
  stem:'Um sinal periódico tem $T_0=2$ e, dentro de um período, vale $x(t)=1-|t|$ para $-1\\le t\\le1$: um pulso triangular de altura $1$, sem salto em nenhum ponto, apenas com um vértice em $t=0$ e em $t=\\pm1$.',
  parts:['Determine $a_0$ sem integrar.',
         'Determine $a_k$ para $k\\neq0$ usando integração por partes.',
         'Esboce $|a_k|$ para $-7\\le k\\le7$ e diga com que rapidez a envoltória decai.'],
  figure:()=>{const a=P.Axes({w:1080,h:250,xr:[-3.4,3.4],yr:[-0.3,1.4],xlabel:'t\\;(\\text{s})',ylabel:'x(t)',
      pad:{l:52,r:28,t:30,b:38},xstep:1,ystep:0.5});
    const tri=t=>{let u=t-2*Math.round(t/2); return 1-Math.abs(u);};
    a.curve(tri,{color:C.in,n:2400}); return a.svg();},
  sol:'<b>Dados.</b> Um pulso triangular de altura unitária e período $T_0=2$, logo $\\omega_0=\\pi$.<br>'
     +'<b>Pedido.</b> Os coeficientes e sua taxa de decaimento.<br>'
     +'<b>Método.</b> A área sob o triângulo dá $a_0$ diretamente. Para $k\\neq0$ o sinal é par, logo a integral de análise se reduz a uma integral de cosseno, resolvida por uma integração por partes.<br>'
     +'<b>Solução — parte (a).</b> Um período é um triângulo de base $2$ e altura $1$, com área $1$, logo $a_0=1/T_0=1/2$.<br>'
     +'<b>Solução — parte (b).</b> Como $x$ é par,$$a_k=\\frac{1}{2}\\int_{-1}^{1}(1-|t|)\\cos(k\\pi t)\\,\\d t=\\int_0^1(1-t)\\cos(k\\pi t)\\,\\d t.$$Com $u=1-t$, $\\d v=\\cos(k\\pi t)\\,\\d t$, o termo de contorno se anula nas duas extremidades, restando$$a_k=\\frac{1}{k\\pi}\\int_0^1\\sin(k\\pi t)\\,\\d t=\\frac{1-\\cos(k\\pi)}{(k\\pi)^{2}}=\\frac{1-(-1)^{k}}{(k\\pi)^{2}}.$$'
     +'<b>Solução — parte (c).</b> $a_k=0$ para todo $k$ par, e $a_k=\\dfrac{2}{(k\\pi)^{2}}$ para $k$ ímpar:$$a_1=\\frac{2}{\\pi^{2}}\\approx0.2026,\\qquad a_3=\\frac{2}{9\\pi^{2}}\\approx0.0225,\\qquad a_5=\\frac{2}{25\\pi^{2}}\\approx0.0081.$$A envoltória decai como $1/k^{2}$, porque o sinal não tem salto — apenas uma mudança de inclinação em cada vértice.<br>'
     +'<b>Verificação.</b> Quando $k\\to0$, $1-\\cos(k\\pi)\\approx(k\\pi)^{2}/2$, logo $a_k\\to\\tfrac12$, o que coincide com $a_0$ da parte (a) sem repetir a integral. Um pulso retangular tem um salto e coeficientes que decaem como $1/k$. Este sinal não tem salto, e seus coeficientes decaem como $1/k^{2}$.',
  figSol:()=>{const ak=k=>k===0?0.5:(k%2===0?0:2/((k*Math.PI)**2));
    const a=P.Axes({w:1080,h:280,xr:[-7.8,7.8],yr:[-0.05,0.62],xlabel:'k',ylabel:'|a_k|',
      pad:{l:56,r:28,t:32,b:34},xstep:1,ystep:0.2});
    a.stem(disc(k=>Math.abs(ak(k)),-7,7),{color:C.in,showZero:true}); return a.svg();},
  err:'Parar após a primeira integração por partes e informar $a_k=\\dfrac{1-\\cos(k\\pi)}{k\\pi}$, sem notar que a integral restante $\\int_0^1\\sin(k\\pi t)\\,\\d t$ ainda precisa ser calculada. É ela que traz o segundo fator $k\\pi$ e produz a envoltória $1/k^{2}$.',
  teach:'Pergunte o que acontece com a envoltória se o triângulo for substituído por um retângulo de mesma largura. O novo salto muda o decaimento de $1/k^2$ para $1/k$. Essa comparação liga a suavidade no tempo ao decaimento dos coeficientes.' },

{ id:'D4-04', module:'M4', type:'fs-coef',
  stem:'Um sinal periódico real $x(t)$ tem frequência angular fundamental $\\omega_0=2$ rad/s. Seus únicos coeficientes da série de Fourier não nulos são $$a_0=-1,\\qquad a_2=3j,\\quad a_{-2}=-3j,\\qquad a_5=2e^{j\\pi/4},\\quad a_{-5}=2e^{-j\\pi/4}.$$',
  parts:['Usando a recombinação dos pares conjugados, escreva $x(t)$ como uma soma de cossenos reais.',
         'Calcule $x(0)$ a partir dessa forma real.'],
  sol:'<b>Dados.</b> Cinco coeficientes de um sinal periódico real, dados diretamente em vez de deduzidos de uma fórmula no domínio do tempo.<br>'
     +'<b>Pedido.</b> A forma fechada real de $x(t)$ e seu valor em $t=0$.<br>'
     +'<b>Método.</b> É a equação de síntese usada ao contrário: associe cada $k$ a $-k$ e use $b_ke^{jk\\omega_0t}+b_{-k}e^{-jk\\omega_0t}=2|b_k|\\cos(k\\omega_0t+\\angle b_k)$, com $k=0$ isolado.<br>'
     +'<b>Solução — parte (a).</b> $|a_2|=3$, $\\angle a_2=\\pi/2$; $|a_5|=2$, $\\angle a_5=\\pi/4$. Com $2\\omega_0=4$ e $5\\omega_0=10$,$$x(t)=-1+6\\cos\\!\\left(4t+\\frac{\\pi}{2}\\right)+4\\cos\\!\\left(10t+\\frac{\\pi}{4}\\right).$$'
     +'<b>Solução — parte (b).</b>$$x(0)=-1+6\\cos\\!\\left(\\frac{\\pi}{2}\\right)+4\\cos\\!\\left(\\frac{\\pi}{4}\\right)=-1+0+4\\cdot\\frac{\\sqrt2}{2}=-1+2\\sqrt2\\approx1.8284.$$'
     +'<b>Verificação.</b> Calcule $x(\\pi/8)$ de dois modos. Diretamente a partir dos cinco coeficientes, com $2\\omega_0(\\pi/8)=\\pi/2$ e $5\\omega_0(\\pi/8)=5\\pi/4$: $a_2e^{j\\pi/2}+a_{-2}e^{-j\\pi/2}=3j\\cdot j+(-3j)(-j)=-3-3=-6$, e $a_5e^{j5\\pi/4}+a_{-5}e^{-j5\\pi/4}=2e^{j3\\pi/2}+2e^{-j3\\pi/2}=-2j+2j=0$; total $-1-6+0=-7$. Pela forma real: $-1+6\\cos(\\pi)+4\\cos(3\\pi/2)=-1-6+0=-7$. Os dois caminhos concordam exatamente.',
  err:'Escrever a amplitude do termo $k=2$ como $|a_2|=3$, mas a fase como $\\angle a_{-2}=-\\pi/2$ em vez de $\\angle a_2=+\\pi/2$. Isso inverte o sinal algébrico da fase do cosseno e desloca o termo inteiro de meio período na frequência da harmônica.',
  teach:'Peça ao aluno que calcule $x(0)$ diretamente, somando os cinco coeficientes. Depois compare esse resultado com o valor obtido pela forma real. A concordância verifica a conversão dos pares conjugados.' },

{ id:'D4-05', module:'M4', type:'fs-power', src:'MT2 Q1',
  stem:'Seja $$x(t)=-3+4\\cos(5t)-2\\sin(15t).$$',
  parts:['Determine os coeficientes da série de Fourier $a_k$.',
         'Determine a potência média em um período usando a relação de Parseval.',
         'Confirme o mesmo valor usando a regra direta das amplitudes para uma soma de senoides.'],
  sol:'<b>Dados.</b> Uma constante mais um cosseno na primeira harmônica e um seno na terceira harmônica, com $\\omega_0=5$ rad/s.<br>'
     +'<b>Pedido.</b> Os coeficientes e a potência média, por dois caminhos.<br>'
     +'<b>Método.</b> Expanda com as fórmulas de Euler e leia $a_k$. Depois aplique $P=\\sum_k|a_k|^2$ e, separadamente, a regra segundo a qual um termo CC de altura $A_0$ contribui com $A_0^2$, enquanto uma senoide de amplitude $A$ contribui com $A^2/2$.<br>'
     +'<b>Solução — parte (a).</b> $4\\cos(5t)=4\\cos(\\omega_0t)$ dá $a_1=a_{-1}=2$. Para a terceira harmônica, $-2\\sin(3\\omega_0t)=-\\dfrac{2}{2j}\\bigl(e^{j3\\omega_0t}-e^{-j3\\omega_0t}\\bigr)=j\\,e^{j3\\omega_0t}-j\\,e^{-j3\\omega_0t}$, logo $a_3=j$, $a_{-3}=-j$. E $a_0=-3$. Todos os outros coeficientes são nulos.<br>'
     +'<b>Solução — parte (b).</b>$$P=\\sum_k|a_k|^2=(-3)^2+2(2)^2+2(1)^2=9+8+2=19\\;\\text{W}.$$'
     +'<b>Solução — parte (c).</b> $A_0=-3$, $A_1=4$, $A_3=2$, logo$$P=A_0^{2}+\\frac{A_1^{2}}{2}+\\frac{A_3^{2}}{2}=9+\\frac{16}{2}+\\frac{4}{2}=9+8+2=19\\;\\text{W}.$$'
     +'<b>Verificação.</b> Os dois caminhos concordam em $19$ W. A simetria conjugada vale: $\\overline{j}=-j$ e $2$ é real, o que coincide com $a_{-1}=a_1^{*}$ e $a_{-3}=a_3^{*}$. Só o termo CC carrega $9$ W dos $19$, mais que as duas harmônicas juntas — coerente com $|a_0|=3$ ser o maior coeficiente isolado.',
  err:'Aplicar $A^2/2$ também ao termo CC, além das duas senoides, o que dá $4.5+8+2=14.5$ em vez de $19$. Uma constante não tem oscilação sobre a qual tirar a média e mantém seu quadrado inteiro.',
  teach:'Antes de calcular qualquer das somas, pergunte qual coeficiente contribui com mais potência. Aqui $|a_0|^2=9$ é a maior contribuição. Isso dá uma verificação de escala para o total de Parseval.' },

{ id:'D4-06', module:'M4', type:'fs-power', src:'MT2 Q1',
  stem:'Um sinal periódico tem $T_0=4$ e, dentro de um período, vale $x(t)=3$ para $0<t<1$ e $x(t)=-1$ para $1<t<4$.',
  parts:['Determine a potência média diretamente, usando o período $0\\le t<4$.',
         'Recalcule a potência média usando o período $-2\\le t<2$ e confirme que os dois valores concordam.'],
  figure:()=>{const a=P.Axes({w:1080,h:250,xr:[-4.6,8.6],yr:[-1.6,3.8],xlabel:'t\\;(\\text{s})',ylabel:'x(t)',
      pad:{l:52,r:28,t:30,b:38},xstep:1,ystep:1});
    const pulse=t=>{let u=((t%4)+4)%4; return u<1?3:-1;};
    a.curve(pulse,{color:C.in,n:2600}); return a.svg();},
  sol:'<b>Dados.</b> Um pulso periódico de dois níveis: $3$ durante um quarto do período e $-1$ nos outros três quartos.<br>'
     +'<b>Pedido.</b> A potência média, calculada com duas escolhas diferentes de um período.<br>'
     +'<b>Método.</b> $P=\\dfrac{1}{T_0}\\displaystyle\\int_{T_0}|x(t)|^{2}\\,\\d t$ sobre qualquer período completo; o integrando é periódico, logo a escolha da janela não pode mudar a resposta.<br>'
     +'<b>Solução — parte (a).</b> Em $[0,4)$, $x^2$ vale $9$ em $(0,1)$ e $1$ em $(1,4)$:$$P=\\frac14\\left[\\int_0^19\\,\\d t+\\int_1^41\\,\\d t\\right]=\\frac14\\bigl[9+3\\bigr]=3\\;\\text{W}.$$'
     +'<b>Solução — parte (b).</b> Em $[-2,2)$ o mesmo sinal fica: $x=-1$ em $(-2,0)$, $x=3$ em $(0,1)$, $x=-1$ em $(1,2)$. Logo $x^2$ vale $1$ num intervalo de comprimento $2$ e $9$ num intervalo de comprimento $1$:$$P=\\frac14\\left[\\int_{-2}^{0}1\\,\\d t+\\int_0^19\\,\\d t+\\int_1^21\\,\\d t\\right]=\\frac14\\bigl[2+9+1\\bigr]=3\\;\\text{W}.$$'
     +'<b>Verificação.</b> As duas janelas dão $P=3$ W. Cada janela cobre cada parte de um período exatamente uma vez, embora as partes apareçam em outra ordem. O resultado também fica entre os dois valores possíveis de $|x|^2$, $1$ e $9$, como toda média deve ficar.',
  err:'Reaproveitar a janela $[0,4)$ na parte (b) em vez de deduzir de novo onde cada nível de $x(t)$ cai dentro de $[-2,2)$. Isso repete a parte (a) sem perceber, em vez de fornecer uma verificação independente.',
  teach:'Insista em que a parte (b) seja resolvida a partir de um novo esboço do sinal em $[-2,2)$, e não renomeando a integral da parte (a). A verificação só vale algo se o segundo cálculo pudesse ter discordado.' },

{ id:'D4-07', module:'M4', type:'fs-power', src:'MT2 Q1',
  stem:'Uma sequência periódica tem $N=4$, e um período é dado por $$x[0]=1,\\quad x[1]=2,\\quad x[2]=-1,\\quad x[3]=2.$$',
  parts:['Determine $a_k$ para $k=0,1,2,3$ usando a soma de análise.',
         'Determine a potência média diretamente no domínio do tempo.',
         'Confirme o mesmo valor usando a relação de Parseval.'],
  figure:()=>{const a=P.Axes({w:1080,h:250,xr:[-8.6,8.6],yr:[-2.6,3.4],xlabel:'n',ylabel:'x[n]',
      pad:{l:50,r:28,t:30,b:34},xstep:2,ystep:1});
    a.stem(disc(n=>{const m=((n%4)+4)%4; return [1,2,-1,2][m];},-8,8),{color:C.in}); return a.svg();},
  sol:'<b>Dados.</b> Uma sequência de período $4$, simétrica em torno de $n=0$: $x[1]=x[3]$.<br>'
     +'<b>Pedido.</b> Os quatro coeficientes e a potência média por dois caminhos.<br>'
     +'<b>Método.</b> $a_k=\\dfrac1N\\displaystyle\\sum_{n=0}^{N-1}x[n]e^{-jk(2\\pi/N)n}$, com $N=4$, de modo que as exponenciais só assumem os valores $1,-j,-1,j$.<br>'
     +'<b>Solução — parte (a).</b>$$a_0=\\frac{1+2-1+2}{4}=1.$$$$a_1=\\frac14\\bigl[1+2(-j)+(-1)(-1)+2(j)\\bigr]=\\frac14\\bigl[1-2j+1+2j\\bigr]=\\frac12.$$$$a_2=\\frac14\\bigl[1+2(-1)+(-1)(1)+2(-1)\\bigr]=\\frac14\\bigl[1-2-1-2\\bigr]=-1.$$$$a_3=\\frac14\\bigl[1+2(j)+(-1)(-1)+2(-j)\\bigr]=\\frac14\\bigl[1+2j+1-2j\\bigr]=\\frac12.$$'
     +'<b>Solução — parte (b).</b>$$P=\\frac14\\bigl[1^2+2^2+(-1)^2+2^2\\bigr]=\\frac{1+4+1+4}{4}=\\frac{10}{4}=2.5\\;\\text{W}.$$'
     +'<b>Solução — parte (c).</b>$$\\sum_{k=0}^{3}|a_k|^2=1^2+0.5^2+(-1)^2+0.5^2=1+0.25+1+0.25=2.5\\;\\text{W}.$$'
     +'<b>Verificação.</b> Os dois caminhos concordam. $a_1=a_3=a_{-1}$, exatamente como esperado: a sequência é real e simétrica em torno de $n=0$ ($x[1]=x[3]$, isto é, $x[-1]=x[1]$), logo seus coeficientes devem ser reais e satisfazer $a_{-k}=a_k$, e $a_3=a_{-1}=a_1$ confirma isso sem repetir a soma.',
  err:'Calcular $a_2$ como $\\tfrac14[1+2+(-1)+2]=1$ usando $e^{-jk\\pi n/2}$ com $k=2$ avaliado apenas em $n=0$ em todos os termos, em vez de alternar o sinal algébrico corretamente como $1,-1,1,-1$ para $n=0,1,2,3$.',
  teach:'Peça que as quatro potências de $-j$ — $1,-j,-1,j$ — sejam escritas uma vez, isoladamente, antes de somar qualquer coeficiente. Todo erro de sinal algébrico neste tipo de questão vem de reutilizar a potência errada.' },

{ id:'D4-08', module:'M4', type:'fs-power',
  stem:'Um sinal periódico tem $T_0=2$ e, dentro de um período, vale $x(t)=1-|t|$ para $-1\\le t\\le1$ — o pulso triangular cujos coeficientes são $a_0=\\tfrac12$ e $a_k=\\dfrac{1-(-1)^k}{(k\\pi)^2}$ para $k\\neq0$.',
  parts:['Determine a potência média $P$ diretamente, integrando $x^2$ em um período.',
         'Determine $P$ de novo como uma soma infinita sobre os coeficientes, usando $\\displaystyle\\sum_{k\\ \\text{ímpar},\\,k\\ge1}\\frac{1}{k^4}=\\frac{\\pi^4}{96}$.',
         'Determine a fração de $P$ já capturada só pelo termo CC e pela primeira harmônica, e compare com um sinal que tem um salto.'],
  sol:'<b>Dados.</b> O pulso triangular e seus coeficientes conhecidos.<br>'
     +'<b>Pedido.</b> $P$ por integração direta e por Parseval, e a rapidez com que a soma converge para esse valor.<br>'
     +'<b>Método.</b> Integração direta de $x^2$ em um período; depois a relação de Parseval, somando os quadrados das magnitudes; por fim, comparação de uma soma parcial com o total.<br>'
     +'<b>Solução — parte (a).</b>$$P=\\frac12\\int_{-1}^{1}(1-|t|)^2\\,\\d t=\\int_0^1(1-t)^2\\,\\d t=\\left[-\\frac{(1-t)^3}{3}\\right]_0^1=\\frac13\\;\\text{W}.$$'
     +'<b>Solução — parte (b).</b> Só os $k$ ímpares contribuem, com $a_k=2/(k\\pi)^2$:$$P=a_0^2+2\\sum_{k\\ \\text{ímpar},\\,k\\ge1}\\left(\\frac{2}{(k\\pi)^2}\\right)^2=\\frac14+2\\cdot\\frac{4}{\\pi^4}\\cdot\\frac{\\pi^4}{96}=\\frac14+\\frac{8}{96}=\\frac14+\\frac{1}{12}=\\frac13\\;\\text{W}.$$'
     +'<b>Solução — parte (c).</b> Mantendo só $k=0,\\pm1$: potência capturada $=a_0^2+2a_1^2=\\tfrac14+2\\left(\\tfrac{2}{\\pi^2}\\right)^2\\approx0.2500+0.0821=0.3321$ W, contra um total de $\\tfrac13\\approx0.3333$ W — cerca de $99.6\\%$ da potência em apenas dois termos. Um sinal com salto tem coeficientes que decaem só como $1/k$, logo sua soma de potência converge muito mais devagar, e ali a mesma fração exigiria muito mais harmônicas.<br>'
     +'<b>Verificação.</b> Os dois cálculos de $P$ nas partes (a) e (b) concordam exatamente em $\\tfrac13$ W, um no domínio do tempo e outro por uma soma infinita de harmônicas avaliada com uma identidade em forma fechada — caminhos de fato independentes. A potência descartada após dois termos, $\\tfrac13-0.3321\\approx0.0012$ W, é a cauda $\\sum_{|k|\\ge3}|a_k|^2$; como cada termo seguinte é menor que $\\bigl(2/(3\\pi)^2\\bigr)^2\\approx0.0005$, um punhado de harmônicas já responde por praticamente toda ela, justamente porque os coeficientes decaem como $1/k^2$ e não como $1/k$.',
  err:'Afirmar que o termo CC e a primeira harmônica capturam "quase nada" da potência, comparando $|a_1|^2\\approx0.041$ diretamente com $a_0=0.5$ em vez de com $a_0^2=0.25$ — ou seja, comparando uma amplitude com uma grandeza ao quadrado.',
  teach:'Esta questão é a razão pela qual a taxa de decaimento de $a_k$ importa na prática, e não só por estética: é o número que decide quantas harmônicas uma aproximação útil realmente precisa.' },

{ id:'D4-09', module:'M4', type:'fs-lti', src:'MT2 Q2',
  stem:'Um sistema LIT tem resposta ao impulso $h(t)=5e^{-5t}u(t)$.',
  parts:['Determine a resposta em frequência $H(j\\omega)$.',
         'Determine $|H(j\\omega)|$ e $\\angle H(j\\omega)$ em forma fechada.',
         'Esboce o espectro de magnitude e calcule-o em $\\omega=5$ rad/s.'],
  sol:'<b>Dados.</b> Uma resposta ao impulso causal de primeira ordem com área unitária, $\\int_0^\\infty h(t)\\,\\d t=1$.<br>'
     +'<b>Pedido.</b> $H(j\\omega)$, sua magnitude e fase, e um valor numérico.<br>'
     +'<b>Método.</b> $H(j\\omega)=\\displaystyle\\int_{-\\infty}^{\\infty}h(\\tau)e^{-j\\omega\\tau}\\,\\d\\tau$, calculada diretamente, pois $h$ é causal e exponencial.<br>'
     +'<b>Solução — parte (a).</b>$$H(j\\omega)=\\int_0^\\infty5e^{-5\\tau}e^{-j\\omega\\tau}\\,\\d\\tau=\\frac{5}{5+j\\omega}.$$'
     +'<b>Solução — parte (b).</b>$$|H(j\\omega)|=\\frac{5}{\\sqrt{25+\\omega^2}},\\qquad\\angle H(j\\omega)=-\\arctan\\!\\left(\\frac{\\omega}{5}\\right).$$'
     +'<b>Solução — parte (c).</b> Em $\\omega=5$: $|H(j5)|=\\dfrac{5}{\\sqrt{50}}=\\dfrac{1}{\\sqrt2}\\approx0.7071$, e $\\angle H(j5)=-\\arctan(1)=-\\dfrac{\\pi}{4}$ rad. A magnitude cai de $1$ em $\\omega=0$ em direção a $0$ quando $\\omega\\to\\infty$: um filtro passa-baixas.<br>'
     +'<b>Verificação.</b> $H(j0)=\\int_0^\\infty h(\\tau)\\,\\d\\tau=5\\cdot\\tfrac15=1$, o que coincide com o valor da fórmula em $\\omega=0$ e confirma que o ganho CC é exatamente a área sob $h$. Em $\\omega=5$, igual à taxa de decaimento, a magnitude cai a exatamente $1/\\sqrt2$ — a frequência em que um passa-baixas de primeira ordem sempre reduz a potência à metade, pois ali $|H|^2=\\tfrac12$.',
  figSol:()=>{const a=P.Axes({w:1080,h:280,xr:[-1,25],yr:[-0.05,1.15],xlabel:'\\omega\\;(\\text{rad/s})',ylabel:'|H(j\\omega)|',
      pad:{l:60,r:28,t:32,b:38},xstep:5,ystep:0.25});
    a.curve(w=>5/Math.sqrt(25+w*w),{color:C.h,n:1200});
    a.vline(5,{color:C.muted,opacity:.5});
    return a.svg();},
  err:'Escrever $H(j\\omega)=\\dfrac{1}{5+j\\omega}$, omitindo o fator $5$ do numerador, que vem da altura de $h(t)$. Isso dá $H(j0)=1/5$ em vez do ganho CC correto, $1$.',
  teach:'Peça que $H(j0)$ seja conferido com $\\int h\\,\\d t$ antes de esboçar a magnitude. Os dois devem concordar para qualquer sistema, e esse é o modo mais rápido de detectar um fator de escala ausente.' },

{ id:'D4-10', module:'M4', type:'fs-lti', src:'MT2 Q2',
  stem:'O sinal periódico $x(t)=2+3\\cos(4t)$ é a entrada de um sistema LIT com resposta ao impulso $h(t)=3e^{-3t}u(t)$.',
  parts:['Determine a resposta em frequência $H(j\\omega)$.',
         'Determine os coeficientes da série de Fourier de $x(t)$.',
         'Determine os coeficientes da série de Fourier da saída $y(t)$.',
         'Escreva $y(t)$ na forma real.'],
  sol:'<b>Dados.</b> Um termo CC mais uma senoide em $4$ rad/s, na entrada de um sistema de primeira ordem.<br>'
     +'<b>Pedido.</b> $H$, os coeficientes de entrada e de saída, e $y(t)$.<br>'
     +'<b>Método.</b> Exponenciais complexas são autofunções, logo $b_k=a_kH(jk\\omega_0)$ — um produto por harmônica, nunca uma convolução.<br>'
     +'<b>Solução — parte (a).</b>$$H(j\\omega)=\\int_0^\\infty3e^{-3\\tau}e^{-j\\omega\\tau}\\,\\d\\tau=\\frac{3}{3+j\\omega}.$$'
     +'<b>Solução — parte (b).</b> Aqui $\\omega_0=4$, $a_0=2$, $a_{\\pm1}=1.5$.<br>'
     +'<b>Solução — parte (c).</b> $H(0)=1$ e $H(j4)=\\dfrac{3}{3+4j}=\\dfrac{3(3-4j)}{25}=0.36-0.48j$, com $|H(j4)|=0.6$ e $\\angle H(j4)=-\\arctan(4/3)\\approx-0.9273$ rad. Logo$$\\begin{gathered}b_0=2\\cdot1=2,\\qquad b_1=1.5\\,(0.36-0.48j)=0.54-0.72j,\\\\|b_1|=0.9,\\quad\\angle b_1\\approx-0.9273.\\end{gathered}$$'
     +'<b>Solução — parte (d).</b>$$y(t)=2+1.8\\cos(4t-0.9273).$$'
     +'<b>Verificação.</b> Convoluindo diretamente, $y(t)=\\displaystyle\\int_0^\\infty3e^{-3\\tau}x(t-\\tau)\\,\\d\\tau$, avaliada numericamente, dá $3.08$ em $t=0$ e $0.2043$ em $t=1$, o que coincide com $2+1.8\\cos(-0.9273)\\approx3.08$ e $2+1.8\\cos(4-0.9273)\\approx0.2043$ da forma fechada acima — um caminho pela integral de convolução no domínio do tempo, totalmente independente do argumento das autofunções.',
  err:'Convoluir os coeficientes com $H$ em vez de multiplicar, por exemplo escrevendo $b_1=a_1*H(j4)$, como se os dois tivessem de ser combinados como $x$ e $h$ no domínio do tempo. A propriedade das autofunções transforma a operação no domínio da frequência num simples produto.',
  teach:'Peça que $H(0)$ e $|H(j4)|$ sejam dados como dois números simples antes de formar $b_0$ e $b_1$. Um aluno que não separa "calcular $H$" de "multiplicar por $a_k$" vai confundir os dois passos.' },

{ id:'D4-11', module:'M4', type:'fs-lti', src:'MT2 Q2',
  stem:'Um sistema LIT de tempo discreto tem resposta ao impulso $$h[n]=0.25\\,\\delta[n]+0.5\\,\\delta[n-1]+0.25\\,\\delta[n-2].$$',
  parts:['Determine $H(e^{j\\omega})$.',
         'Mostre que $|H(e^{j\\omega})|=\\cos^2(\\omega/2)$ e esboce o espectro de magnitude em um período.',
         'Calcule $H$ em $\\omega=0$ e em $\\omega=\\pi$, e diga que tipo de filtro é este.'],
  figure:()=>{const a=P.Axes({w:1080,h:230,xr:[-2.4,4.4],yr:[-0.15,0.75],xlabel:'n',ylabel:'h[n]',
      pad:{l:50,r:28,t:28,b:34},xstep:1,ystep:0.25});
    a.stem([[0,0.25],[1,0.5],[2,0.25]],{color:C.h}); return a.svg();},
  sol:'<b>Dados.</b> Um filtro de tempo discreto de três derivações com pesos simétricos.<br>'
     +'<b>Pedido.</b> $H(e^{j\\omega})$ em forma fechada e dois de seus valores.<br>'
     +'<b>Método.</b> $H(e^{j\\omega})=\\displaystyle\\sum_nh[n]e^{-j\\omega n}$, aqui uma soma finita, pois $h[n]$ tem só três amostras não nulas. Ponha uma exponencial em evidência para expor uma envoltória real.<br>'
     +'<b>Solução — parte (a).</b>$$\\begin{aligned}H(e^{j\\omega})&=0.25+0.5e^{-j\\omega}+0.25e^{-j2\\omega}\\\\&=e^{-j\\omega}\\bigl(0.25e^{j\\omega}+0.5+0.25e^{-j\\omega}\\bigr)=e^{-j\\omega}\\bigl(0.5+0.5\\cos\\omega\\bigr).\\end{aligned}$$'
     +'<b>Solução — parte (b).</b> Usando $1+\\cos\\omega=2\\cos^2(\\omega/2)$,$$H(e^{j\\omega})=e^{-j\\omega}\\cos^2(\\omega/2),$$e como $\\cos^2(\\omega/2)\\ge0$ para todo $\\omega$, isso <em>é</em> a magnitude: $|H(e^{j\\omega})|=\\cos^2(\\omega/2)$, com $\\angle H(e^{j\\omega})=-\\omega$.<br>'
     +'<b>Solução — parte (c).</b> $H(e^{j0})=\\cos^2(0)=1$ e $H(e^{j\\pi})=\\cos^2(\\pi/2)=0$: as derivações deixam passar uma constante inalterada e removem por completo a sequência de alternância mais rápida. Este é um filtro <b>passa-baixas</b>.<br>'
     +'<b>Verificação.</b> Somando as derivações diretamente em $\\omega=\\pi$, onde $e^{-j\\pi n}=(-1)^n$: $0.25(1)+0.5(-1)+0.25(1)=0.25-0.5+0.25=0$, o que coincide com a parte (c) sem usar a forma fechada. Os três pesos somam $1$, que é exatamente $H(e^{j0})$; os dois fatos são a mesma afirmação nas duas extremidades de um período.',
  figSol:()=>{const a=P.Axes({w:1080,h:280,xr:[-Math.PI,Math.PI],yr:[-0.08,1.15],xlabel:'\\omega\\;(\\text{rad/amostra})',xpi:Math.PI/4,texTicks:true,ylabel:'|H(e^{j\\omega})|',
      pad:{l:60,r:28,t:32,b:38},ystep:0.25});
    a.curve(w=>Math.cos(w/2)**2,{color:C.h,n:900});
    return a.svg();},
  err:'Informar $|H(e^{j\\omega})|=|0.5+0.5\\cos\\omega|$ e manter o valor absoluto, como se a expressão pudesse ficar negativa, e então esboçar uma dobra espúria na curva perto de $\\omega=\\pi$, onde $\\cos^2(\\omega/2)$ é na verdade suave e já não negativa.',
  teach:'Pergunte por que pôr $e^{-j\\omega}$ em evidência foi o passo útil aqui, em vez de expandir tudo em senos e cossenos desde o início. Isolar uma envoltória real e não negativa é o que permite ler a magnitude e a fase diretamente.' },

{ id:'D4-12', module:'M4', type:'fs-lti', src:'MT2 Q2',
  stem:'A sequência periódica $x[n]=\\cos\\!\\left(\\tfrac{\\pi}{2}n\\right)$ é a entrada de um sistema LIT de tempo discreto com resposta ao impulso $h[n]=0.6\\,\\delta[n]+0.4\\,\\delta[n-1]$.',
  parts:['Determine o período fundamental $N$ e os coeficientes $a_k$ de $x[n]$.',
         'Determine $H(e^{j\\omega})$ e calcule-a em $\\omega=\\omega_0$.',
         'Determine os coeficientes de saída e escreva $y[n]$ na forma real.',
         'Esboce $y[n]$ em hastes para $-8\\le n\\le8$.'],
  figure:()=>{const a=P.Axes({w:1080,h:230,xr:[-8.6,8.6],yr:[-1.5,1.5],xlabel:'n',ylabel:'x[n]',
      pad:{l:50,r:28,t:28,b:34},xstep:2,ystep:1});
    a.stem(disc(n=>Math.cos(Math.PI*n/2),-8,8),{color:C.in}); return a.svg();},
  sol:'<b>Dados.</b> Uma sequência cosseno de período $4$ na entrada de um filtro de duas derivações.<br>'
     +'<b>Pedido.</b> Os coeficientes de entrada, $H$, os coeficientes de saída e $y[n]$.<br>'
     +'<b>Método.</b> Leia $a_k$ diretamente da fórmula de Euler e depois multiplique por $H$ calculada na única harmônica presente.<br>'
     +'<b>Solução — parte (a).</b> $x[n]=\\cos(\\omega_0n)$ com $\\omega_0=\\pi/2$, logo $N=4$, e $a_1=a_{-1}=0.5$, com $a_0=a_2=0$.<br>'
     +'<b>Solução — parte (b).</b>$$H(e^{j\\omega})=0.6+0.4e^{-j\\omega},\\qquad H(e^{j\\pi/2})=0.6-0.4j.$$Aqui $|H(e^{j\\pi/2})|=\\sqrt{0.36+0.16}=\\sqrt{0.52}=\\dfrac{\\sqrt{13}}{5}\\approx0.7211$ e $\\angle H(e^{j\\pi/2})=-\\arctan(2/3)\\approx-0.5880$ rad.<br>'
     +'<b>Solução — parte (c).</b>$$b_1=a_1H(e^{j\\pi/2})=0.5(0.6-0.4j)=0.3-0.2j,\\qquad|b_1|\\approx0.3606,\\quad\\angle b_1\\approx-0.5880.$$Logo$$y[n]=2|b_1|\\cos(\\omega_0n+\\angle b_1)\\approx0.7211\\cos\\!\\left(\\frac{\\pi}{2}n-0.5880\\right).$$'
     +'<b>Verificação.</b> Convoluindo diretamente, $y[n]=0.6x[n]+0.4x[n-1]$, com $x[n]=1,0,-1,0$ para $n=0,1,2,3$: $y[0]=0.6(1)+0.4(0)=0.6$, $y[1]=0.6(0)+0.4(1)=0.4$, $y[2]=0.6(-1)+0.4(0)=-0.6$, $y[3]=0.6(0)+0.4(-1)=-0.4$. A forma fechada dá $0.7211\\cos(-0.588)=0.600$, $0.7211\\cos(\\pi/2-0.588)=0.400$, $0.7211\\cos(\\pi-0.588)=-0.600$, $0.7211\\cos(3\\pi/2-0.588)=-0.400$ — coincidindo em todas as amostras.',
  figSol:()=>{const a=P.Axes({w:1080,h:250,xr:[-8.6,8.6],yr:[-0.85,0.85],xlabel:'n',ylabel:'y[n]',
      pad:{l:52,r:28,t:30,b:34},xstep:2,ystep:0.25});
    a.stem(disc(n=>0.720625*Math.cos(Math.PI*n/2-0.588003),-8,8),{color:C.out}); return a.svg();},
  err:'Escrever a amplitude como $|b_1|$ em vez de $2|b_1|$ na forma real, reduzindo $y[n]$ à metade em todos os pontos — o mesmo erro de associação que uma saída real construída a partir de um par conjugado sempre corre o risco de cometer.',
  teach:'Faça primeiro, no papel, a convolução direta da Verificação, antes de confiar no caminho das autofunções. Quatro números calculados à mão decidem se o fator dois foi aplicado corretamente.' },

{ id:'D4-13', module:'M4', type:'fs-dt', src:'MT2 Q1',
  stem:'Seja $$x[n]=3\\cos\\!\\left(\\tfrac{\\pi}{4}n\\right)-\\sin\\!\\left(\\tfrac{2\\pi}{3}n\\right).$$',
  parts:['Determine o período fundamental $N_0$ e $\\omega_0$, e diga qual harmônica é cada termo.',
         'Determine todos os coeficientes não nulos.',
         'Esboce $|a_k|$ em um período, $-12\\le k\\le11$.'],
  sol:'<b>Dados.</b> Uma soma de duas senoides de tempo discreto.<br>'
     +'<b>Pedido.</b> $N_0$ e os coeficientes.<br>'
     +'<b>Método.</b> Uma senoide de tempo discreto de frequência $\\omega$ se repete quando $N=(2\\pi/\\omega)k$ é um inteiro positivo para algum inteiro $k$; tome o mínimo múltiplo comum dos dois períodos componentes e depois expanda com as fórmulas de Euler.<br>'
     +'<b>Solução — parte (a).</b> Para $\\omega=\\pi/4$: $N=8k$, primeiro inteiro em $k=1$, o que dá $N_1=8$. Para $\\omega=2\\pi/3$: $N=3k$, primeiro inteiro em $k=1$, o que dá $N_2=3$. Logo $N_0=\\operatorname{lcm}(8,3)=24$ e $\\omega_0=2\\pi/24=\\pi/12$. O primeiro termo está em $\\pi/4=3\\omega_0$: a terceira harmônica. O segundo está em $2\\pi/3=8\\omega_0$: a oitava harmônica.<br>'
     +'<b>Solução — parte (b).</b> $3\\cos(3\\omega_0n)=1.5\\,e^{j3\\omega_0n}+1.5\\,e^{-j3\\omega_0n}$ dá $a_3=a_{-3}=1.5$. E $-\\sin(8\\omega_0n)=-\\dfrac{1}{2j}\\bigl(e^{j8\\omega_0n}-e^{-j8\\omega_0n}\\bigr)=\\dfrac{j}{2}e^{j8\\omega_0n}-\\dfrac{j}{2}e^{-j8\\omega_0n}$ dá $a_8=0.5j$, $a_{-8}=-0.5j$. Todos os outros coeficientes em um período são nulos.<br>'
     +'<b>Verificação.</b> O sinal é real, e $a_{-k}=a_k^{*}$ vale: $\\overline{1.5}=1.5$ e $\\overline{0.5j}=-0.5j$. Como verificação adicional, $a_{-8}$ pode ser lido diretamente como $a_{16}$ por periodicidade ($-8\\equiv16\\pmod{24}$), e $16=24-8$ fica do lado oposto do período em relação a $8$, exatamente onde deve ficar o par de índice negativo de um termo na oitava harmônica.',
  figSol:()=>pair(
    (()=>{const a=P.Axes({w:520,h:250,xr:[-13,12],yr:[-0.3,2],xlabel:'k',ylabel:'|a_k|',
      pad:{l:50,r:26,t:32,b:34},xstep:4,ystep:0.5});
      a.stem([[-8,0.5],[-3,1.5],[3,1.5],[8,0.5]],{color:C.in}); return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:250,xr:[-13,12],yr:[-2.0,2.0],xlabel:'k',ylabel:'\\angle a_k\\;(\\text{rad})',
      pad:{l:62,r:26,t:32,b:34},xstep:4,
      yticksOverride:[-Math.PI/2,0,Math.PI/2],ytickfmt:P.piTick,texTicks:true});
      a.stem([[-8,Math.PI/2],[-3,0],[3,0],[8,-Math.PI/2]],{color:C.mid,showZero:true}); return a.svg();})()),
  err:'Obter corretamente $N_0=8\\times3=24$, mas depois indexar os dois termos em relação a $\\omega_0=2\\pi/8$ (a frequência do próprio primeiro termo). Isso dá o número de harmônica errado para o segundo termo.',
  teach:'Insista em que o número da harmônica de cada termo — aqui terceira e oitava — seja dito por extenso antes de escrever qualquer coeficiente. É o passo que mais vezes dá errado sem que se perceba.' },

{ id:'D4-14', module:'M4', type:'fs-dt', src:'MT2 Q1',
  stem:'Uma sequência periódica tem $N=6$ e, dentro de um período, vale $1,1,0,0,0,1$ para $n=0,1,2,3,4,5$.',
  parts:['Liste $x[n]$ em um período completo e identifique quais amostras são não nulas.',
         'Determine $a_k$ para $k=0,1,2,3$ usando a soma de análise.',
         'Esboce $|a_k|$ em um período e confirme que $a_0$ é igual à média da sequência.'],
  figure:()=>{const a=P.Axes({w:1080,h:230,xr:[-6.6,11.6],yr:[-0.3,1.4],xlabel:'n',ylabel:'x[n]',
      pad:{l:50,r:28,t:28,b:34},xstep:2,ystep:0.5});
    a.stem(disc(n=>{const m=((n%6)+6)%6; return (m===0||m===1||m===5)?1:0;},-6,11),{color:C.in}); return a.svg();},
  sol:'<b>Dados.</b> Uma sequência de período $6$, com três uns e três zeros num padrão assimétrico.<br>'
     +'<b>Pedido.</b> Quatro coeficientes e uma verificação pela média.<br>'
     +'<b>Método.</b> $\\omega_0=2\\pi/6=\\pi/3$. A soma de análise percorre as seis amostras $n=0,\\dots,5$, e só $n=0,1,5$ contribuem.<br>'
     +'<b>Solução — parte (a).</b> $x[0]=1$, $x[1]=1$, $x[2]=0$, $x[3]=0$, $x[4]=0$, $x[5]=1$: três amostras não nulas, em $n=0,1,5$.<br>'
     +'<b>Solução — parte (b).</b> $$a_k=\\frac16\\bigl[1+e^{-jk\\pi/3}+e^{-jk5\\pi/3}\\bigr]=\\frac16\\bigl[1+2\\cos(k\\pi/3)\\bigr],$$pois $e^{-jk5\\pi/3}=e^{jk\\pi/3}$ (já que $5\\pi/3\\equiv-\\pi/3\\pmod{2\\pi}$). Calculando,$$a_0=\\frac{1+2}{6}=\\frac12,\\qquad a_1=\\frac{1+1}{6}=\\frac13,\\qquad a_2=\\frac{1-1}{6}=0,\\qquad a_3=\\frac{1-2}{6}=-\\frac16.$$'
     +'<b>Solução — parte (c).</b> Por periodicidade, $a_4=a_{-2}=0$ e $a_5=a_{-1}=\\tfrac13$, logo os seis coeficientes em um período são $\\tfrac12,\\tfrac13,0,-\\tfrac16,0,\\tfrac13$, todos reais.<br>'
     +'<b>Verificação.</b> A média das seis amostras é $\\tfrac{1+1+0+0+0+1}{6}=\\tfrac12$, igual a $a_0$ exatamente. Uma segunda verificação de $a_3$: somando diretamente com $e^{-jk\\pi n}$ em $k=3$, que alterna $1,-1,1,-1,1,-1$ ao longo de $n=0,\\dots,5$, obtém-se $\\tfrac16\\bigl[1(1)+1(-1)+0+0+0+1(-1)\\bigr]=\\tfrac16(1-1-1)=-\\tfrac16$, o que coincide com a parte (b) por um caminho que nunca usa a identidade do cosseno.',
  figSol:()=>{const ak=k=>k===0?0.5:(1+2*Math.cos(k*Math.PI/3))/6;
    const a=P.Axes({w:1080,h:280,xr:[-6.6,5.6],yr:[-0.05,0.62],xlabel:'k',ylabel:'|a_k|',
      pad:{l:56,r:28,t:32,b:34},xstep:1,ystep:0.2});
    a.stem(disc(k=>Math.abs(ak(k)),-6,5),{color:C.in,showZero:true}); return a.svg();},
  err:'Tirar a média só das três amostras não nulas e dividir por $3$ em vez de $N=6$, o que dá $a_0=1$ em vez de $\\tfrac12$.',
  teach:'Peça a média do período completo de seis amostras, zeros incluídos, antes de calcular qualquer coeficiente. Ela fixa $a_0$ de imediato e é a verificação mais barata disponível para toda esta família de questões.' },

{ id:'D4-15', module:'M4', type:'fs-dt',
  stem:'Uma sequência periódica real $x[n]$ tem período fundamental $N=5$. Seus únicos coeficientes não nulos são $$a_0=2,\\qquad a_1=1+j,\\qquad a_4=1-j.$$',
  parts:['Usando a recombinação dos pares conjugados, escreva $x[n]$ como um único cosseno real mais uma constante.',
         'Calcule $x[0]$ diretamente a partir dos três coeficientes dados e pela forma real.'],
  sol:'<b>Dados.</b> Três coeficientes de uma sequência de período $5$; note que $a_4=a_{-1}$ por periodicidade, logo $a_1$ e $a_4$ são na verdade o par conjugado em $k=\\pm1$.<br>'
     +'<b>Pedido.</b> A forma fechada real e $x[0]$ por dois caminhos.<br>'
     +'<b>Método.</b> Com $\\omega_0=2\\pi/5$, associe $a_1$ a $a_{-1}=a_4$ e use $2|a_1|\\cos(\\omega_0n+\\angle a_1)$; $a_0$ fica isolado.<br>'
     +'<b>Solução — parte (a).</b> $|a_1|=\\sqrt2$, $\\angle a_1=\\pi/4$, logo$$x[n]=2+2\\sqrt2\\cos\\!\\left(\\frac{2\\pi}{5}n+\\frac{\\pi}{4}\\right).$$'
     +'<b>Solução — parte (b).</b> Diretamente: $x[0]=a_0+a_1+a_4=2+(1+j)+(1-j)=4$. Pela forma real: $x[0]=2+2\\sqrt2\\cos(\\pi/4)=2+2\\sqrt2\\cdot\\tfrac{\\sqrt2}{2}=2+2=4$. Os dois concordam exatamente.<br>'
     +'<b>Verificação.</b> Calcule $x[1]$ como teste adicional e independente. Diretamente, com $\\omega_0=2\\pi/5\\approx1.2566$: $a_1e^{j\\omega_0}+a_4e^{-j\\omega_0}=(1+j)(0.3090+0.9511j)+(1-j)(0.3090-0.9511j)\\approx-0.6421+1.2601j-0.6421-1.2601j=-1.2842$, logo $x[1]\\approx2-1.2842=0.7158$. Pela forma real: $2+2\\sqrt2\\cos(1.2566+\\pi/4)=2+2.8284\\cos(2.0396)\\approx2-1.2841=0.7159$. Os dois concordam com quatro algarismos significativos.',
  err:'Tratar $a_1$ e $a_4$ como dois coeficientes não nulos sem relação, em vez de reconhecer $a_4=a_{-1}$ por periodicidade, e então tentar associar $a_1$ a um $a_{-1}=0$ inexistente. Isso elimina da reconstrução todo o termo oscilante.',
  teach:'Pergunte qual índice é de fato $a_{-1}$ antes de tentar qualquer associação. Numa série de período $N$, $a_{N-1}$ é sempre $a_{-1}$, e deixar de fazer essa identificação é o erro mais comum neste tipo de questão.' },

{ id:'D4-16', module:'M4', type:'fs-dt',
  stem:'A sequência de período $6$ $x[0]=1,x[1]=1,x[2]=0,x[3]=0,x[4]=0,x[5]=1$ tem coeficientes da série de Fourier $a_0=\\tfrac12$, $a_1=a_5=\\tfrac13$, $a_2=a_4=0$, $a_3=-\\tfrac16$.',
  parts:['Reconstrua $x[0]$ pela soma de síntese com os seis coeficientes e confirme que ele é igual ao valor dado.',
         'Reconstrua $x[2]$ do mesmo modo, usando os seis coeficientes.',
         'Anule $a_3$, mantenha os outros cinco coeficientes inalterados e recalcule $x[2]$. Diga o tamanho do erro resultante.'],
  sol:'<b>Dados.</b> O conjunto completo dos seis coeficientes de uma sequência de período $6$.<br>'
     +'<b>Pedido.</b> Duas reconstruções exatas e o efeito de descartar um coeficiente.<br>'
     +'<b>Método.</b> A soma de síntese $x[n]=\\displaystyle\\sum_{k=0}^{5}a_ke^{jk\\omega_0n}$, com $\\omega_0=\\pi/3$, é uma soma finita de exatamente seis termos — nada é truncado, a menos que um termo seja removido de propósito.<br>'
     +'<b>Solução — parte (a).</b> Em $n=0$ toda exponencial vale $1$:$$x[0]=a_0+a_1+a_2+a_3+a_4+a_5=\\frac12+\\frac13+0-\\frac16+0+\\frac13=1,$$igual ao valor dado exatamente.<br>'
     +'<b>Solução — parte (b).</b> Em $n=2$, $k\\omega_0n=2k\\pi/3$. Usando $a_2=a_4=0$, só $k=0,1,3,5$ contribuem:$$x[2]=\\frac12+\\frac13e^{j4\\pi/3}+\\left(-\\frac16\\right)e^{j4\\pi}+\\frac13e^{j20\\pi/3}=\\frac12+\\frac13e^{j4\\pi/3}-\\frac16+\\frac13e^{j2\\pi/3}.$$Como $e^{j4\\pi/3}=-\\tfrac12-\\tfrac{\\sqrt3}{2}j$ e $e^{j2\\pi/3}=-\\tfrac12+\\tfrac{\\sqrt3}{2}j$, as partes imaginárias se cancelam e$$x[2]=\\frac12-\\frac16-\\frac13\\cdot\\frac12-\\frac13\\cdot\\frac12=\\frac12-\\frac16-\\frac16-\\frac16=0,$$igual ao valor dado.<br>'
     +'<b>Solução — parte (c).</b> Com $a_3$ igualado a $0$, o termo $-\\tfrac16$ da parte (b) desaparece, restando $x[2]\\approx\\tfrac16\\approx0.1667$ em vez de $0$: um erro de $\\tfrac16$, um sexto do total, por descartar um único dos seis termos.<br>'
     +'<b>Verificação.</b> Uma série de Fourier de tempo discreto não tem uma noção útil de "manter só as primeiras harmônicas" do tipo que diminui suavemente em tempo contínuo: não há cauda infinita a tornar desprezível, só $N$ termos no total, e todos são necessários para que a identidade valha exatamente. Reconstruir $x[0]$ na parte (a) confirma isso pela outra ponta do período: os seis termos juntos dão o valor exato $1$, sem erro residual a informar.',
  err:'Supor que, como $a_3=-\\tfrac16$ é o coeficiente de menor magnitude depois de $a_0$, descartá-lo deveria deixar só um erro pequeno, comparável ao tamanho do próprio $a_3$. É a mesma intuição que rege o truncamento em tempo contínuo, e ela não se transfere para cá, porque a série discreta não tem cauda além de $k=5$.',
  teach:'Contraste isto diretamente com uma soma parcial de tempo contínuo: lá, descartar uma harmônica alta deixa um erro limitado pela cauda descartada, que diminui à medida que mais termos são mantidos. Aqui, todo coeficiente é indispensável, e descartar qualquer um dos seis produz um erro de tamanho comparável, seja qual for o descartado.' },

{ id:'D4-17', module:'M4', type:'fs-op',
  stem:'Um sinal periódico real $x(t)$ tem frequência angular fundamental $\\omega_0=\\pi$ rad/s e coeficientes $a_1=2$, $a_2=1-j$ (com $a_{-1}=2$, $a_{-2}=1+j$ por simetria conjugada). Seja $y(t)=x(t-t_0)$ com $t_0=0.5$ s.',
  parts:['Enuncie a propriedade geral do deslocamento no tempo, com o sinal algébrico correto no expoente.',
         'Calcule $b_1$ e $b_2$ e confirme $|b_k|=|a_k|$ para ambos.',
         'Calcule $\\angle b_2-\\angle a_2$ e confirme que é igual a $-2\\omega_0t_0$, módulo $2\\pi$.'],
  sol:'<b>Dados.</b> Dois coeficientes de um sinal real e um atraso de meio segundo.<br>'
     +'<b>Pedido.</b> Os coeficientes deslocados e uma verificação de sua magnitude e fase.<br>'
     +'<b>Método.</b> $x(t-t_0)\\leftrightarrow a_ke^{-jk\\omega_0t_0}$; o módulo do fator multiplicativo é sempre $1$, logo só a fase pode mudar.<br>'
     +'<b>Solução — parte (a).</b>$$b_k=a_k\\,e^{-jk\\omega_0t_0}.$$'
     +'<b>Solução — parte (b).</b> Com $\\omega_0t_0=\\pi/2$: $b_1=2\\,e^{-j\\pi/2}=2(-j)=-2j$, logo $|b_1|=2=|a_1|$. E $b_2=(1-j)\\,e^{-j\\pi}=(1-j)(-1)=-1+j$, logo $|b_2|=\\sqrt2=|1-j|=|a_2|$. As duas magnitudes ficam inalteradas, como a propriedade exige.<br>'
     +'<b>Solução — parte (c).</b> $\\angle a_2=-\\pi/4$ e $\\angle b_2=\\angle(-1+j)=3\\pi/4$, logo $\\angle b_2-\\angle a_2=3\\pi/4-(-\\pi/4)=\\pi$. E $-2\\omega_0t_0=-2\\pi\\cdot0.5=-\\pi\\equiv\\pi\\pmod{2\\pi}$. Os dois concordam.<br>'
     +'<b>Verificação.</b> Monte o sinal parcial só com essas duas harmônicas: $x(t)=2\\cos(\\pi t)+2\\bigl[\\cos(2\\pi t)+\\sin(2\\pi t)\\bigr]$ usando $a_2,a_{-2}$, o que dá $x(0)=2+2=4$... mais diretamente, somando os quatro coeficientes brutos em $t=0$: $a_1+a_{-1}+a_2+a_{-2}=2+2+(1-j)+(1+j)=6$. Então $y(0)=x(-0.5)$, calculado do mesmo modo com os coeficientes deslocados: $b_1+b_{-1}+b_2+b_{-2}=-2j+2j+(-1+j)+(-1-j)=-2$. Calcular $x(-0.5)$ diretamente a partir do sinal não deslocado em $t=-0.5$ dá o mesmo valor, $-2$ — a propriedade do deslocamento e uma substituição direta no domínio do tempo concordam.',
  err:'Escrever $b_k=a_ke^{+jk\\omega_0t_0}$ com o sinal algébrico errado. Isso ainda preserva $|b_k|=|a_k|$ — logo a verificação da parte (b) sozinha não o detectaria —, mas inverte o sentido em que cada fase se inclina, dando um sinal adiantado em vez de atrasado.',
  teach:'A parte (c) é a verificação à qual um erro de sinal algébrico na parte (a) não sobrevive: calcular $\\angle b_2-\\angle a_2$ de dois modos, pelos coeficientes e por $-2\\omega_0t_0$, só dá o mesmo resultado quando o expoente tem o sinal algébrico correto.' },

{ id:'D4-18', module:'M4', type:'fs-op',
  stem:'Um sinal periódico $x(t)$ com frequência angular fundamental $\\omega_0=5$ rad/s é real e par: $x(t)=x(-t)$ para todo $t$, e $x(t)$ assume valores reais.',
  parts:['Diga o que a propriedade da reflexão no tempo, sozinha, dá para $a_{-3}$ em termos de $a_3$.',
         'Diga o que a conjugação (sinal real), sozinha, dá para $a_{-3}$ em termos de $a_3$.',
         'Combine os dois resultados para mostrar que $a_3$ deve ser real, e decida se $a_3=2-5j$ é um valor que $a_3$ poderia de fato assumir.'],
  sol:'<b>Dados.</b> Um sinal que é ao mesmo tempo real e par.<br>'
     +'<b>Pedido.</b> Se um coeficiente complexo dado é compatível com essas duas propriedades juntas.<br>'
     +'<b>Método.</b> Aplique separadamente a propriedade da reflexão e a da conjugação, e depois compare o que cada uma exige do mesmo coeficiente.<br>'
     +'<b>Solução — parte (a).</b> A reflexão no tempo dá $x(-t)\\leftrightarrow a_{-k}$. Como aqui $x(-t)=x(t)$ como sinais, seus coeficientes devem ser idênticos termo a termo: $a_{-3}=a_3$.<br>'
     +'<b>Solução — parte (b).</b> A conjugação dá $x^{*}(t)\\leftrightarrow a_{-k}^{*}$. Como $x$ é real, $x^{*}(t)=x(t)$, logo $a_{-3}=a_3^{*}$.<br>'
     +'<b>Solução — parte (c).</b> Combinando, $a_3=a_{-3}=a_3^{*}$, logo $a_3=a_3^{*}$, o que força $\\operatorname{Im}\\{a_3\\}=0$: $a_3$ deve ser real. O valor $a_3=2-5j$ tem $\\operatorname{Im}\\{a_3\\}=-5\\neq0$, logo <b>não pode ser um coeficiente deste sinal</b>. Um valor como $a_3=2$ é compatível; $a_3=2-5j$ não é, qualquer que seja a parte real.<br>'
     +'<b>Verificação.</b> Escreva $a_3=p+jq$ diretamente na forma cartesiana. A paridade dá $a_{-3}=p+jq$ (o mesmo número). A conjugação dá $a_{-3}=p-jq$. Igualando as duas expressões de $a_{-3}$, $p+jq=p-jq$, logo $2jq=0$ e $q=0$ — a mesma conclusão, obtida comparando diretamente as partes real e imaginária em vez de compor as duas propriedades abstratas.',
  err:'Concluir que $a_3=2-5j$ serve porque é compatível só com o fato de o sinal ser real ($a_{-3}=a_3^{*}=2+5j$ é um número complexo perfeitamente válido), sem conferi-lo também com a paridade — o sinal ser real, sozinho, permite qualquer $a_3$; é a combinação com a paridade que restringe.',
  teach:'Pergunte qual propriedade, reflexão ou conjugação, está sendo usada em cada passo antes de combinar as duas. Confundi-las é o modo mais comum de responder errado a este tipo de questão de compatibilidade.' },

{ id:'D4-19', module:'M4', type:'fs-op',
  stem:'Um sinal periódico tem $T_0=2$ e, dentro de um período, vale $x(t)=-1$ para $-1<t<0$ e $x(t)=1$ para $0<t<1$: uma onda quadrada bipolar, real e ímpar.',
  parts:['Diga, sem integrar, por que $a_0=0$.',
         'Deduza $a_k$ para $k\\neq0$ usando a equação de análise, dividindo a integral em $t=0$.',
         'Confirme que todo coeficiente é puramente imaginário e esboce o espectro de magnitude.'],
  figure:()=>{const a=P.Axes({w:1080,h:250,xr:[-3.4,3.4],yr:[-1.5,1.5],xlabel:'t\\;(\\text{s})',ylabel:'x(t)',
      pad:{l:52,r:28,t:30,b:38},xstep:1,ystep:0.5});
    const sq=t=>{let u=t-2*Math.round(t/2); return u<0?-1:1;};
    a.curve(sq,{color:C.in,n:2600}); return a.svg();},
  sol:'<b>Dados.</b> Uma onda quadrada real e ímpar com período $T_0=2$, logo $\\omega_0=\\pi$.<br>'
     +'<b>Pedido.</b> Todos os coeficientes e sua simetria comum.<br>'
     +'<b>Método.</b> Um sinal ímpar tem média nula, o que resolve $a_0$ de imediato. Para $k\\neq0$, divida a integral de análise na troca de sinal algébrico e combine.<br>'
     +'<b>Solução — parte (a).</b> A metade negativa do período cancela exatamente a metade positiva, logo a média em um período é $0$: $a_0=0$.<br>'
     +'<b>Solução — parte (b).</b>$$\\begin{aligned}a_k&=\\frac12\\left[\\int_{-1}^{0}(-1)e^{-jk\\pi t}\\,\\d t+\\int_0^1(1)e^{-jk\\pi t}\\,\\d t\\right]\\\\&=\\frac{1}{2jk\\pi}\\Bigl[2-\\bigl(e^{jk\\pi}+e^{-jk\\pi}\\bigr)\\Bigr]=\\frac{1-\\cos(k\\pi)}{jk\\pi}=-j\\,\\frac{1-(-1)^k}{k\\pi}.\\end{aligned}$$'
     +'<b>Solução — parte (c).</b> Para $k$ ímpar, $a_k=-\\dfrac{2j}{k\\pi}$; para $k\\neq0$ par, $a_k=0$. Todo coeficiente não nulo é puramente imaginário, porque um sinal real que também é ímpar impõe ao mesmo tempo $a_{-k}=a_k^{*}$ (sinal real) e $a_{-k}=-a_k$ (sinal ímpar), logo $a_k^{*}=-a_k$ e $\\operatorname{Re}\\{a_k\\}=0$. Magnitudes: $|a_1|=2/\\pi\\approx0.6366$, $|a_3|=2/(3\\pi)\\approx0.2122$, decaindo como $1/|k|$.<br>'
     +'<b>Verificação.</b> Quando $k\\to0$, $1-\\cos(k\\pi)\\approx(k\\pi)^2/2$, logo $a_k\\approx-j(k\\pi)/2\\to0$, coerente com $a_0=0$ da parte (a), agora por um limite e não por simetria. O argumento geral de simetria usado na parte (c) — real e ímpar implica puramente imaginário — coincide exatamente com a fórmula concreta: $-j(1-(-1)^k)/(k\\pi)$ não tem parte real em nenhum $k$; são dois caminhos independentes para a mesma conclusão.',
  figSol:()=>{const ak=k=>k%2===0?0:2/(Math.abs(k)*Math.PI);
    const a=P.Axes({w:1080,h:280,xr:[-7.8,7.8],yr:[-0.08,0.85],xlabel:'k',ylabel:'|a_k|',
      pad:{l:56,r:28,t:32,b:34},xstep:1,ystep:0.2});
    a.stem(disc(ak,-7,7),{color:C.in,showZero:true}); return a.svg();},
  err:'Dividir a integral em $t=0$, mas usar o mesmo sinal algébrico para $x(t)$ nas duas metades. Isso produz $a_k=\\dfrac{\\sin(k\\pi)}{k\\pi}$ — uma fórmula identicamente nula para todo inteiro $k$, que descreve, sem que se perceba, um sinal sem espectro algum.',
  teach:'Peça que o argumento de simetria da parte (c) seja enunciado antes de confiar na integral da parte (b). Um aluno que deduz primeiro "puramente imaginário" de forma abstrata tem algo concreto com que conferir a álgebra.' },

{ id:'D4-20', module:'M4', type:'fs-op',
  stem:'Um sinal periódico real $x(t)$ tem frequência angular fundamental $\\omega_0=1$ rad/s. Seus únicos coeficientes não nulos são $$a_0=1,\\qquad a_3=2e^{j\\pi/3},\\qquad a_5=1-j.$$',
  parts:['Use a simetria conjugada para dar $a_{-3}$ e $a_{-5}$.',
         'Escreva $x(t)$ em forma fechada real.',
         'Calcule a potência média de dois modos independentes e confirme que concordam.'],
  sol:'<b>Dados.</b> Três coeficientes de um sinal real.<br>'
     +'<b>Pedido.</b> Os coeficientes conjugados que faltam, a forma real e a potência.<br>'
     +'<b>Método.</b> O fato de o sinal ser real, sozinho, dá $a_{-k}=a_k^{*}$; depois recombine cada par conjugado num cosseno e confira a potência tanto pelos coeficientes quanto pelas amplitudes resultantes.<br>'
     +'<b>Solução — parte (a).</b>$$a_{-3}=a_3^{*}=2e^{-j\\pi/3},\\qquad a_{-5}=a_5^{*}=1+j.$$'
     +'<b>Solução — parte (b).</b> $|a_3|=2$, $\\angle a_3=\\pi/3$; $|a_5|=\\sqrt2$, $\\angle a_5=-\\pi/4$. Logo$$x(t)=1+4\\cos\\!\\left(3t+\\frac{\\pi}{3}\\right)+2\\sqrt2\\cos\\!\\left(5t-\\frac{\\pi}{4}\\right).$$'
     +'<b>Solução — parte (c).</b> Por Parseval,$$P=\\sum_k|a_k|^2=1^2+2(2)^2+2(\\sqrt2)^2=1+8+4=13\\;\\text{W}.$$Usando as amplitudes da forma real $A_0=1$, $A_3=4$, $A_5=2\\sqrt2$,$$P=A_0^2+\\frac{A_3^2}{2}+\\frac{A_5^2}{2}=1+\\frac{16}{2}+\\frac{8}{2}=1+8+4=13\\;\\text{W}.$$'
     +'<b>Verificação.</b> Calcule $x(0)$ de dois modos. Diretamente a partir dos cinco coeficientes: $a_0+a_3+a_{-3}+a_5+a_{-5}=1+2e^{j\\pi/3}+2e^{-j\\pi/3}+(1-j)+(1+j)=1+4\\cos(\\pi/3)+2=1+2+2=5$. Pela forma real: $1+4\\cos(\\pi/3)+2\\sqrt2\\cos(-\\pi/4)=1+2+2\\sqrt2\\cdot\\tfrac{\\sqrt2}{2}=1+2+2=5$. Os dois concordam, independentemente do cálculo de potência da parte (c).',
  err:'Usar $A_3=|a_3|=2$ e $A_5=|a_5|=\\sqrt2$ diretamente na fórmula de potência pelas amplitudes, em vez dos valores dobrados $A_3=2|a_3|=4$ e $A_5=2|a_5|=2\\sqrt2$ que a forma real em cossenos de fato contém. Isso subestima $P$ por um fator $4$ em cada termo de harmônica.',
  teach:'Esta questão só funciona se a parte (b) for confiável antes de tentar a parte (c): a regra das amplitudes do Método precisa dos coeficientes dos cossenos reais, e não das magnitudes dos $a_k$ complexos originais, e é na parte (b) que essa distinção se torna concreta.' },

/* ----------------------------------------------------------------------
   Full-length questions. A periodic signal, its coefficients, and what a
   system or a second signal does to them.
   ---------------------------------------------------------------------- */

{ id:'D4-21', module:'M4', type:'full', src:'MT2 Q1',
  stem:'Sejam $$x[n]=2+(-1)^{n}\\qquad\\text{e}\\qquad y[n]=\\sin\\!\\left(\\tfrac{4\\pi}{5}n+\\tfrac{\\pi}{2}\\right)$$dois sinais periódicos.',
  parts:['Determine os coeficientes da série de Fourier de $x[n]$ e esboce a magnitude de cada coeficiente.',
         'Determine os coeficientes da série de Fourier de $y[n]$ e esboce a magnitude de cada coeficiente.',
         'Seja $z[n]=x[n]y[n]$ um sinal periódico com período fundamental $10$. Determine os coeficientes da série de Fourier de $z[n]$ e esboce a magnitude de cada coeficiente.'],
  sol:'<b>Dados.</b> Um sinal alternado de duas amostras, uma senoide de tempo discreto e seu produto.<br>'
     +'<b>Pedido.</b> Três conjuntos de coeficientes.<br>'
     +'<b>Método.</b> Reconheça em vez de integrar. Escreva cada sinal como uma soma de exponenciais complexas e leia os coeficientes. Para o produto, escreva antes os dois fatores sobre o período comum $10$.<br>'
     +'<b>Solução — parte (a).</b> $(-1)^{n}=e^{j\\pi n}$, e com $N=2$ a frequência fundamental é $\\omega_0=\\tfrac{2\\pi}{2}=\\pi$. Logo$$x[n]=2e^{j0\\cdot\\pi n}+1\\cdot e^{j1\\cdot\\pi n},$$o que dá $a_0=2$ e $a_1=1$ em um período. As magnitudes são $|a_0|=2$ e $|a_1|=1$.<br>'
     +'<b>Solução — parte (b).</b> Primeiro, $\\sin\\!\\left(\\theta+\\tfrac{\\pi}{2}\\right)=\\cos\\theta$, logo $y[n]=\\cos\\!\\left(\\tfrac{4\\pi}{5}n\\right)$. Como $\\tfrac{4\\pi/5}{2\\pi}=\\tfrac25$, o período é $N=5$ e $\\omega_0=\\tfrac{2\\pi}{5}$. Então$$y[n]=\\tfrac12e^{j2\\omega_0n}+\\tfrac12e^{-j2\\omega_0n},$$logo $b_2=b_{-2}=b_3=\\tfrac12$ em um período de cinco, e todos os outros coeficientes são nulos.<br>'
     +'<b>Solução — parte (c).</b> Reindexe os dois fatores em $N=10$, onde $\\Omega_0=\\tfrac{2\\pi}{10}=\\tfrac{\\pi}{5}$. Então $e^{j\\pi n}=e^{j5\\Omega_0n}$ e $e^{\\pm j4\\pi n/5}=e^{\\pm j4\\Omega_0n}$, logo $A_0=2$, $A_5=1$ e $B_4=B_6=\\tfrac12$. Multiplicar no tempo é fazer a convolução periódica dos coeficientes, $C_k=\\sum_{m}A_mB_{k-m}$ com índices módulo $10$. Só $m=0$ e $m=5$ contribuem:$$C_k=2B_k+B_{k-5}.$$Isso dá$$C_4=1,\\quad C_6=1,\\quad C_9=\\tfrac12,\\quad C_1=\\tfrac12,$$e zero em todos os outros índices.<br>'
     +'<b>Verificação.</b> Expanda o produto diretamente:$$z[n]=\\{2+(-1)^{n}\\}\\cos\\!\\left(\\tfrac{4\\pi}{5}n\\right)=2\\cos\\!\\left(\\tfrac{4\\pi}{5}n\\right)+e^{j\\pi n}\\cos\\!\\left(\\tfrac{4\\pi}{5}n\\right).$$O primeiro termo dá coeficientes $1$ em $k=\\pm4$, isto é, em $k=4$ e $k=6$. O segundo é $\\tfrac12e^{j(\\pi+4\\pi/5)n}+\\tfrac12e^{j(\\pi-4\\pi/5)n}$, e $\\pi\\pm\\tfrac{4\\pi}{5}$ são $9\\Omega_0$ e $\\Omega_0$, o que dá $\\tfrac12$ em $k=9$ e $k=1$. Os dois caminhos concordam. A simetria conjugada vale, como deve valer para um sinal real: $C_1=C_{-1}^{*}=C_9^{*}$ e $C_4=C_6^{*}$, os dois pares reais e iguais.',
  figSol:()=>pair(
    (()=>{const a=P.Axes({w:520,h:250,xr:[-0.6,9.6],yr:[-0.15,1.3],xlabel:'k',ylabel:'|C_k|',
      pad:{l:52,r:26,t:28,b:34},xstep:1,ystep:0.5});
      a.stem([[1,0.5],[4,1],[6,1],[9,0.5]],{color:C.mid}); return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:250,xr:[-0.6,4.6],yr:[-0.15,0.7],xlabel:'k',ylabel:'|b_k|',
      pad:{l:52,r:26,t:28,b:34},xstep:1,ystep:0.25});
      a.stem([[2,0.5],[3,0.5]],{color:C.in}); return a.svg();})()),
  err:'Calcular $C_k$ como o produto ordinário $A_kB_k$. A multiplicação no tempo é a convolução das sequências de coeficientes, e não sua multiplicação; o produto ordinário deixaria aqui todos os coeficientes nulos, pois não há índice em que $A$ e $B$ sejam ambos não nulos.',
  teach:'A parte (c) é a que vale a pena fazer duas vezes, uma pela convolução periódica e outra expandindo o produto. A concordância dos dois caminhos é o que convence o aluno de que a regra da convolução não é uma fórmula a mais, e sim a mesma álgebra escrita de outro modo.' },

{ id:'D4-22', module:'M4', type:'full', src:'MT2 Q1',
  stem:'Seja $x[n]$ um sinal periódico com período fundamental $N=4$, esboçado abaixo.',
  parts:['Esboce os coeficientes da série de Fourier de $x[n]$.',
         'Calcule os coeficientes da série de Fourier do sinal $y[n]=x[n]-x[n-1]$ e esboce a magnitude de cada coeficiente.',
         'Calcule a potência média do sinal $y[n]$ definido na parte (b).'],
  figure:()=>{const a=P.Axes({w:1080,h:250,xr:[-4.6,8.6],yr:[-1.8,3.8],xlabel:'n',ylabel:'x[n]',
      pad:{l:50,r:28,t:30,b:34},xstep:1,ystep:1});
    a.stem([[-4,3],[-3,1],[-2,-1],[-1,1],[0,3],[1,1],[2,-1],[3,1],[4,3],[5,1],[6,-1],[7,1],[8,3]],{color:C.in});
    return a.svg();},
  sol:'<b>Dados.</b> Uma sequência de período quatro com amostras $3,1,-1,1$ em $n=0,1,2,3$.<br>'
     +'<b>Pedido.</b> Seus coeficientes, os coeficientes de sua primeira diferença e a potência média dessa diferença.<br>'
     +'<b>Método.</b> Use a equação de análise em um período, com $\\omega_0=\\tfrac{2\\pi}{4}=\\tfrac{\\pi}{2}$, de modo que $e^{-jk\\omega_0n}=(-j)^{kn}$. Para a diferença, use a propriedade do deslocamento em vez de uma segunda análise.<br>'
     +'<b>Solução — parte (a).</b>$$a_k=\\frac14\\sum_{n=0}^{3}x[n](-j)^{kn}.$$Calculando cada um:$$a_0=\\tfrac14(3+1-1+1)=1,$$$$a_1=\\tfrac14(3-j+1+j)=1,$$$$a_2=\\tfrac14(3-1-1-1)=0,$$$$a_3=\\tfrac14(3+j+1-j)=1.$$Logo os coeficientes são $1,1,0,1$ em $k=0,1,2,3$.<br>'
     +'<b>Solução — parte (b).</b> Um atraso de uma amostra multiplica $a_k$ por $e^{-jk\\omega_0}=(-j)^{k}$, logo$$b_k=a_k\\left\\{1-(-j)^{k}\\right\\}.$$Isso dá$$b_0=1(1-1)=0,\\quad b_1=1(1+j),\\quad b_2=0,\\quad b_3=1(1-j),$$com magnitudes $|b_0|=0$, $|b_1|=|b_3|=\\sqrt2$, $|b_2|=0$.<br>'
     +'<b>Solução — parte (c).</b> Pela relação de Parseval para sequências periódicas,$$P=\\sum_{k=\\langle4\\rangle}|b_k|^{2}=0+2+0+2=4\\;\\text{W}.$$'
     +'<b>Verificação.</b> Monte $y[n]$ diretamente: $y[0]=3-1=2$, $y[1]=1-3=-2$, $y[2]=-1-1=-2$, $y[3]=1+1=2$. Então$$P=\\frac14\\sum_{n=0}^{3}|y[n]|^{2}=\\frac14(4+4+4+4)=4\\;\\text{W},$$o que coincide com a parte (c). Que $b_0$ se anule também era esperado: uma diferença remove a constante, e $y[n]$ de fato soma zero em um período.',
  figSol:()=>pair(
    (()=>{const a=P.Axes({w:520,h:250,xr:[-0.6,3.6],yr:[-0.2,1.4],xlabel:'k',ylabel:'a_k',
      pad:{l:52,r:26,t:28,b:34},xstep:1,ystep:0.5});
      a.stem([[0,1],[1,1],[2,0],[3,1]],{color:C.in}); return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:250,xr:[-0.6,3.6],yr:[-0.2,1.8],xlabel:'k',ylabel:'|b_k|',
      pad:{l:52,r:26,t:28,b:34},xstep:1,ystep:0.5});
      a.stem([[0,0],[1,Math.SQRT2],[2,0],[3,Math.SQRT2]],{color:C.out}); return a.svg();})()),
  err:'Tomar $b_k=a_k-a_{k-1}$, fazendo a diferença dos coeficientes em vez de aplicar a propriedade do deslocamento. Um atraso no tempo multiplica cada coeficiente por um fator de fase; ele não faz a diferença da sequência de coeficientes.',
  teach:'A verificação da parte (c) é todo o valor da questão: calcular a potência duas vezes, uma pelos coeficientes e outra pelas quatro amostras, é a relação de Parseval tornada concreta num caso pequeno o bastante para conferir à mão.' },

{ id:'D4-23', module:'M4', type:'full', src:'MT2 Q1',
  stem:'Seja $x(t)$ um sinal periódico definido por$$x(t)=6\\cos^{2}\\!\\left(\\tfrac{\\pi}{4}t\\right)-4\\sin\\!\\left(\\tfrac{\\pi}{3}t\\right).$$',
  parts:['Calcule o período fundamental de $x(t)$.',
         'Esboce a magnitude e a fase de cada coeficiente da série de Fourier de $x(t)$.',
         'Calcule a potência média em um período do sinal periódico $x(t)$.'],
  sol:'<b>Dados.</b> Um cosseno ao quadrado e um seno em frequências que parecem não ter relação.<br>'
     +'<b>Pedido.</b> O período fundamental, os coeficientes e a potência média.<br>'
     +'<b>Método.</b> Primeiro linearize o quadrado com $\\cos^{2}\\theta=\\tfrac12(1+\\cos2\\theta)$. Só então as frequências presentes ficam visíveis, e só então o período pode ser determinado.<br>'
     +'<b>Solução — parte (a).</b>$$6\\cos^{2}\\!\\left(\\tfrac{\\pi}{4}t\\right)=3+3\\cos\\!\\left(\\tfrac{\\pi}{2}t\\right),$$logo o sinal é$$x(t)=3+3\\cos\\!\\left(\\tfrac{\\pi}{2}t\\right)-4\\sin\\!\\left(\\tfrac{\\pi}{3}t\\right).$$Os dois termos harmônicos têm períodos $T_1=\\tfrac{2\\pi}{\\pi/2}=4$ e $T_2=\\tfrac{2\\pi}{\\pi/3}=6$, logo$$T_0=\\operatorname{lcm}(4,6)=12\\;\\text{s},\\qquad\\omega_0=\\frac{2\\pi}{12}=\\frac{\\pi}{6}\\;\\text{rad/s}.$$Note que elevar ao quadrado dobrou a primeira frequência: sem linearizar, $T_1$ seria lido como $8$ e a resposta como $24$.<br>'
     +'<b>Solução — parte (b).</b> Em relação a $\\omega_0=\\tfrac{\\pi}{6}$, o termo $\\cos\\!\\left(\\tfrac{\\pi}{2}t\\right)$ é a terceira harmônica e $\\sin\\!\\left(\\tfrac{\\pi}{3}t\\right)$ a segunda. Expandindo,$$3\\cos(3\\omega_0t)=\\tfrac32e^{j3\\omega_0t}+\\tfrac32e^{-j3\\omega_0t},$$$$-4\\sin(2\\omega_0t)=2je^{j2\\omega_0t}-2je^{-j2\\omega_0t}.$$Logo$$a_0=3,\\quad a_{\\pm3}=\\tfrac32,\\quad a_2=2j,\\quad a_{-2}=-2j,$$e todos os outros coeficientes são nulos. As magnitudes são $|a_0|=3$, $|a_{\\pm2}|=2$, $|a_{\\pm3}|=\\tfrac32$; as fases são $\\angle a_0=0$, $\\angle a_2=\\tfrac{\\pi}{2}$, $\\angle a_{-2}=-\\tfrac{\\pi}{2}$, $\\angle a_{\\pm3}=0$.<br>'
     +'<b>Solução — parte (c).</b> Por Parseval,$$P=\\sum_{k}|a_k|^{2}=3^{2}+2^{2}+2^{2}+\\left(\\tfrac32\\right)^{2}+\\left(\\tfrac32\\right)^{2}=9+8+4.5=21.5\\;\\text{W}.$$'
     +'<b>Verificação.</b> Calcule a potência pelas amplitudes. Uma constante $A_0$ contribui com $A_0^{2}$ e uma senoide de amplitude $A$ contribui com $\\tfrac{A^{2}}{2}$:$$P=3^{2}+\\frac{3^{2}}{2}+\\frac{4^{2}}{2}=9+4.5+8=21.5\\;\\text{W},$$o mesmo número. O padrão das fases também está certo: $x$ é real, logo $a_{-k}=a_k^{*}$, e o par puramente imaginário em $k=\\pm2$ é o que um seno produz, enquanto o par real em $k=\\pm3$ é o que um cosseno produz.',
  figSol:()=>pair(
    (()=>{const a=P.Axes({w:520,h:250,xr:[-4.6,4.6],yr:[-0.3,3.6],xlabel:'k',ylabel:'|a_k|',
      pad:{l:52,r:26,t:28,b:34},xstep:1,ystep:1});
      a.stem([[-3,1.5],[-2,2],[0,3],[2,2],[3,1.5]],{color:C.in}); return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:250,xr:[-4.6,4.6],yr:[-2.2,2.2],xlabel:'k',ylabel:'\\angle a_k\\;(\\text{rad})',
      pad:{l:62,r:26,t:28,b:34},xstep:1,ystep:1});
      a.stem([[-3,0],[-2,-Math.PI/2],[0,0],[2,Math.PI/2],[3,0]],{color:C.mid}); return a.svg();})()),
  err:'Ler o período de $\\cos^{2}\\!\\left(\\tfrac{\\pi}{4}t\\right)$ como $8$ segundos e concluir $T_0=24$. Elevar um cosseno ao quadrado dobra sua frequência e reduz seu período à metade, logo o termo se repete a cada $4$ segundos, e não a cada $8$.',
  teach:'A parte (a) é a armadilha e a lição. Peça um esboço de $\\cos^{2}$ ao longo de um ciclo de $\\cos$ antes de qualquer álgebra: a figura mostra duas corcovas onde o cosseno tem uma, e a duplicação passa a ser algo que o aluno viu, e não uma regra que lhe disseram.' },

{ id:'D4-24', module:'M4', type:'full', src:'MT2 Q2',
  stem:'Seja $x[n]=\\sum_{k=-\\infty}^{\\infty}\\delta[n-4k]$ a entrada de um sistema LIT de tempo discreto com resposta ao impulso $h[n]=\\left(\\tfrac12\\right)^{n}u[n]$. Seja $y[n]=x[n]*h[n]$ o sinal de saída.',
  parts:['Determine os coeficientes da série de Fourier de $x[n]$ e esboce a magnitude de cada coeficiente.',
         'Determine a resposta em frequência de $h[n]$ e esboce seu espectro de magnitude.',
         'Determine os coeficientes da série de Fourier de $y[n]$ e esboce a magnitude de cada coeficiente.'],
  sol:'<b>Dados.</b> Um trem de impulsos de período $4$ na entrada de um filtro de um polo.<br>'
     +'<b>Pedido.</b> Os coeficientes de entrada, a resposta em frequência e os coeficientes de saída.<br>'
     +'<b>Método.</b> Uma entrada periódica atravessa um sistema LIT uma harmônica de cada vez: $b_k=a_kH\\!\\left(e^{jk\\omega_0}\\right)$. Nada precisa ser convoluído.<br>'
     +'<b>Solução — parte (a).</b> Com $N=4$ e um impulso por período,$$a_k=\\frac14\\sum_{n=0}^{3}x[n]e^{-jk\\frac{2\\pi}{4}n}=\\frac14\\cdot1=\\frac14$$para todo $k$. Um trem de impulsos tem um espectro de coeficientes plano.<br>'
     +'<b>Solução — parte (b).</b>$$H\\!\\left(e^{j\\omega}\\right)=\\sum_{n=0}^{\\infty}\\left(\\tfrac12\\right)^{n}e^{-j\\omega n}=\\frac{1}{1-\\tfrac12e^{-j\\omega}},$$cuja magnitude é$$\\left|H\\!\\left(e^{j\\omega}\\right)\\right|=\\frac{1}{\\sqrt{\\tfrac54-\\cos\\omega}},$$máxima em $\\omega=0$, onde vale $2$, e mínima em $\\omega=\\pi$, onde vale $\\tfrac23$. É uma característica passa-baixas.<br>'
     +'<b>Solução — parte (c).</b> Com $\\omega_0=\\tfrac{2\\pi}{4}=\\tfrac{\\pi}{2}$,$$b_k=\\frac14\\cdot\\frac{1}{1-\\tfrac12e^{-jk\\pi/2}}.$$Calculando as quatro harmônicas distintas:$$b_0=\\frac{1/4}{1-\\tfrac12}=\\frac12,\\qquad b_2=\\frac{1/4}{1+\\tfrac12}=\\frac16,$$$$b_1=\\frac{1/4}{1+\\tfrac j2},\\qquad b_3=\\frac{1/4}{1-\\tfrac j2},$$logo $|b_1|=|b_3|=\\dfrac{1/4}{\\sqrt{5}/2}=\\dfrac{1}{2\\sqrt5}\\approx0.2236$.<br>'
     +'<b>Verificação.</b> As magnitudes devem seguir a forma de $\\left|H\\right|$, e seguem: máxima em $k=0$, onde $|H|=2$, mínima em $k=2$, onde $|H|=\\tfrac23$, e iguais em $k=1$ e $k=3$, porque essas duas frequências, $\\tfrac{\\pi}{2}$ e $\\tfrac{3\\pi}{2}\\equiv-\\tfrac{\\pi}{2}$, formam um par conjugado. Cada uma é $\\tfrac14$ vezes o $|H|$ correspondente: $\\tfrac14\\cdot2=\\tfrac12$ e $\\tfrac14\\cdot\\tfrac23=\\tfrac16$.',
  figSol:()=>pair(
    (()=>{const a=P.Axes({w:520,h:250,xr:[-3.4,3.4],yr:[-0.15,2.3],xlabel:'\\omega\\;(\\text{rad/amostra})',xpi:Math.PI/2,texTicks:true,ylabel:'|H(e^{j\\omega})|',
      pad:{l:60,r:26,t:28,b:38},ystep:0.5});
      a.curve(w=>1/Math.sqrt(1.25-Math.cos(w)),{color:C.h}); return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:250,xr:[-0.6,3.6],yr:[-0.06,0.62],xlabel:'k',ylabel:'|b_k|',
      pad:{l:56,r:26,t:28,b:34},xstep:1,ystep:0.25});
      a.stem([[0,0.5],[1,1/(2*Math.sqrt(5))],[2,1/6],[3,1/(2*Math.sqrt(5))]],{color:C.out}); return a.svg();})()),
  err:'Convoluir $x$ e $h$ no domínio do tempo e depois analisar o resultado. Isso dá a mesma resposta com muito mais trabalho; o objetivo da série de Fourier é que um sistema LIT atua em cada coeficiente separadamente.',
  teach:'Pergunte o que acontece quando o polo se move de $\\tfrac12$ em direção a $1$. O coeficiente em $k=0$ cresce sem limite enquanto os outros continuam finitos, o que é a imagem, no domínio da frequência, de um acumulador perdendo a estabilidade.' },

{ id:'D4-25', module:'M4', type:'full', src:'MT2 Q2',
  stem:'Seja $$x(t)=1+2\\cos\\!\\left(\\tfrac{\\pi}{2}t+\\tfrac{\\pi}{4}\\right)+3\\sin(\\pi t)$$um sinal periódico aplicado a um sistema linear invariante no tempo (LIT) com resposta ao impulso $h(t)=\\delta(t)-2e^{-2t}u(t)$. Na saída do sistema LIT obtém-se o sinal $y(t)$.',
  parts:['Determine os coeficientes da série de Fourier de $x(t)$ e esboce a magnitude de cada coeficiente.',
         'Determine a resposta em frequência de $h(t)$.',
         'Determine os coeficientes da série de Fourier de $y(t)$ e esboce a magnitude de cada coeficiente.'],
  sol:'<b>Dados.</b> Uma constante mais duas senoides, na entrada de um sistema cuja resposta ao impulso é um impulso menos uma exponencial decrescente.<br>'
     +'<b>Pedido.</b> Os coeficientes de entrada, a resposta em frequência e os coeficientes de saída.<br>'
     +'<b>Método.</b> Fixe $\\omega_0$ a partir dos dois períodos, expanda as senoides e depois aplique $b_k=a_kH(jk\\omega_0)$.<br>'
     +'<b>Solução — parte (a).</b> Os períodos são $T_1=\\tfrac{2\\pi}{\\pi/2}=4$ e $T_2=\\tfrac{2\\pi}{\\pi}=2$, logo $T_0=4$ e $\\omega_0=\\tfrac{\\pi}{2}$. O cosseno é a primeira harmônica e o seno, a segunda:$$2\\cos(\\omega_0t+\\tfrac{\\pi}{4})=e^{j\\pi/4}e^{j\\omega_0t}+e^{-j\\pi/4}e^{-j\\omega_0t},$$$$3\\sin(2\\omega_0t)=-\\tfrac{3j}{2}e^{j2\\omega_0t}+\\tfrac{3j}{2}e^{-j2\\omega_0t}.$$Logo$$a_0=1,\\quad a_{1}=e^{j\\pi/4},\\quad a_{-1}=e^{-j\\pi/4},\\quad a_{2}=-\\tfrac{3j}{2},\\quad a_{-2}=\\tfrac{3j}{2},$$com magnitudes $1$, $1$, $1$, $\\tfrac32$, $\\tfrac32$.<br>'
     +'<b>Solução — parte (b).</b> Transformando termo a termo, $\\delta(t)\\to1$ e $2e^{-2t}u(t)\\to\\dfrac{2}{2+j\\omega}$, logo$$H(j\\omega)=1-\\frac{2}{2+j\\omega}=\\frac{j\\omega}{2+j\\omega}.$$É uma característica passa-altas: $H(0)=0$ e $|H|\\to1$ quando $\\omega\\to\\infty$.<br>'
     +'<b>Solução — parte (c).</b> Com $\\omega_0=\\tfrac{\\pi}{2}$,$$b_0=a_0H(0)=0,$$logo a constante é removida por completo. Para a primeira harmônica, $\\left|H\\!\\left(j\\tfrac{\\pi}{2}\\right)\\right|=\\dfrac{\\pi/2}{\\sqrt{4+\\pi^{2}/4}}\\approx0.6177$, logo $|b_{\\pm1}|\\approx0.6177$. Para a segunda, $\\left|H(j\\pi)\\right|=\\dfrac{\\pi}{\\sqrt{4+\\pi^{2}}}\\approx0.8436$, logo $|b_{\\pm2}|=\\tfrac32\\cdot0.8436\\approx1.2654$.<br>'
     +'<b>Verificação.</b> A forma da resposta é a que um filtro passa-altas tem de produzir: o termo CC desaparece, a primeira harmônica é atenuada a cerca de $62\\%$, e a segunda, por estar no dobro da frequência, passa com cerca de $84\\%$. A ordem $|b_0|<|b_1|<|b_2|$ é o inverso da que o sistema passa-baixas da questão anterior deu, numa entrada de mesma forma.',
  figSol:()=>pair(
    (()=>{const a=P.Axes({w:520,h:250,xr:[-0.4,7],yr:[-0.08,1.15],xlabel:'\\omega\\;(\\text{rad/s})',xpi:Math.PI/2,texTicks:true,ylabel:'|H(j\\omega)|',
      pad:{l:58,r:26,t:28,b:38},ystep:0.5});
      a.curve(w=>Math.abs(w)/Math.sqrt(4+w*w),{color:C.h}); return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:250,xr:[-2.6,2.6],yr:[-0.12,1.5],xlabel:'k',ylabel:'|b_k|',
      pad:{l:52,r:26,t:28,b:34},xstep:1,ystep:0.5});
      const h1=(Math.PI/2)/Math.sqrt(4+Math.PI*Math.PI/4), h2=Math.PI/Math.sqrt(4+Math.PI*Math.PI);
      a.stem([[-2,1.5*h2],[-1,h1],[0,0],[1,h1],[2,1.5*h2]],{color:C.out}); return a.svg();})()),
  err:'Informar $b_0=1$ porque o impulso em $h(t)$ deixa a entrada passar inalterada. O termo exponencial também tem resposta CC, e as duas se cancelam exatamente: $H(0)=1-\\tfrac{2}{2}=0$.',
  teach:'Este é o exemplo mais limpo de um sistema que remove um nível CC. Pergunte o que $h(t)=\\delta(t)-ae^{-at}u(t)$ faz para outros valores de $a$: o zero em $\\omega=0$ permanece qualquer que seja $a$, porque a área da exponencial é sempre $1$.' },

{ id:'D4-26', module:'M4', type:'full', src:'MT2 Q2',
  stem:'O sinal periódico $x[n]$ esboçado abaixo é a entrada de um sistema LIT de tempo discreto com resposta ao impulso $h[n]=u[n+1]-u[n-2]$. Seja $y[n]=x[n]*h[n]$ o sinal de saída.',
  parts:['Esboce os coeficientes da série de Fourier de $x[n]$.',
         'Determine a resposta em frequência de $h[n]$.',
         'Esboce os coeficientes da série de Fourier de $y[n]$.'],
  figure:()=>{const a=P.Axes({w:1080,h:250,xr:[-4.6,8.6],yr:[-2.8,2.8],xlabel:'n',ylabel:'x[n]',
      pad:{l:50,r:28,t:30,b:34},xstep:1,ystep:1});
    a.stem([[-4,2],[-3,0],[-2,-2],[-1,0],[0,2],[1,0],[2,-2],[3,0],[4,2],[5,0],[6,-2],[7,0],[8,2]],{color:C.in});
    return a.svg();},
  sol:'<b>Dados.</b> Uma sequência de período quatro com amostras $2,0,-2,0$, na entrada de uma soma móvel de três derivações centrada em $n$.<br>'
     +'<b>Pedido.</b> Os coeficientes de entrada, a resposta em frequência e os coeficientes de saída.<br>'
     +'<b>Método.</b> A entrada é uma única senoide, logo seus coeficientes podem ser obtidos sem a soma de análise. Reescreva a diferença de degraus como suas três amostras não nulas, calcule $H$ e depois aplique $b_k=a_kH\\!\\left(e^{jk\\omega_0}\\right)$.<br>'
     +'<b>Solução — parte (a).</b> As amostras $2,0,-2,0$ são $x[n]=2\\cos\\!\\left(\\tfrac{\\pi}{2}n\\right)$, logo, com $N=4$ e $\\omega_0=\\tfrac{\\pi}{2}$,$$x[n]=e^{j\\omega_0n}+e^{-j\\omega_0n},$$o que dá $a_1=a_{-1}=a_3=1$ e $a_0=a_2=0$.<br>'
     +'<b>Solução — parte (b).</b> A diferença de degraus dá $h[n]=1$ para $-1\\le n\\le1$, logo$$H\\!\\left(e^{j\\omega}\\right)=\\sum_{n=-1}^{1}e^{-j\\omega n}=e^{j\\omega}+1+e^{-j\\omega}=1+2\\cos\\omega,$$real e par, como deve ser para uma resposta ao impulso simétrica.<br>'
     +'<b>Solução — parte (c).</b> Calcule $H$ nas quatro harmônicas de $\\omega_0=\\tfrac{\\pi}{2}$:$$H(e^{j0})=3,\\quad H\\!\\left(e^{j\\pi/2}\\right)=1,\\quad H\\!\\left(e^{j\\pi}\\right)=-1,\\quad H\\!\\left(e^{j3\\pi/2}\\right)=1.$$Então $b_k=a_kH$ dá$$b_0=0,\\quad b_1=1,\\quad b_2=0,\\quad b_3=1,$$idênticos a $a_k$. O filtro deixa esta entrada intacta, porque $H=1$ exatamente na frequência que a entrada ocupa.<br>'
     +'<b>Verificação.</b> Faça a convolução diretamente. Com $y[n]=x[n+1]+x[n]+x[n-1]$ e $x=\\{2,0,-2,0\\}$,$$\\begin{gathered}y[0]=0+2+0=2,\\;y[1]=-2+0+2=0,\\\\y[2]=0-2+0=-2,\\;y[3]=2+0-2=0,\\end{gathered}$$logo $y[n]=x[n]$ exatamente, como os coeficientes previam. O ganho $3$ em $k=0$ nunca aparece, porque a entrada não tem termo constante sobre o qual ele possa agir.',
  figSol:()=>pair(
    (()=>{const a=P.Axes({w:520,h:250,xr:[-3.4,3.4],yr:[-1.6,3.4],xlabel:'\\omega\\;(\\text{rad/amostra})',xpi:Math.PI/2,texTicks:true,ylabel:'H(e^{j\\omega})',
      pad:{l:58,r:26,t:28,b:38},ystep:1});
      a.curve(w=>1+2*Math.cos(w),{color:C.h}); return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:250,xr:[-0.6,3.6],yr:[-0.2,1.4],xlabel:'k',ylabel:'b_k',
      pad:{l:52,r:26,t:28,b:34},xstep:1,ystep:0.5});
      a.stem([[0,0],[1,1],[2,0],[3,1]],{color:C.out}); return a.svg();})()),
  err:'Informar um ganho $3$ na saída porque o filtro tem três derivações de altura unitária. O ganho $3$ é o valor de $H$ apenas em $\\omega=0$; na frequência que esta entrada de fato ocupa, o ganho é $1$.',
  teach:'Use esta questão para mostrar que um filtro deixa uma harmônica inalterada quando seu ganho nessa frequência é um. Depois pergunte qual entrada tem ganho três e qual tem ganho menos um. As respostas são uma constante e a sequência alternada em $\\omega=\\pi$.' },

{ id:'D4-27', module:'M4', type:'full', src:'Final Q2',
  stem:'Sejam $$a_k=\\begin{cases}2,&k\\text{ par}\\\\1,&k\\text{ ímpar}\\\\0,&|k|\\ge3\\end{cases}$$os coeficientes da série de Fourier de um sinal de tempo contínuo $x(t)$, periódico com período de $6$ segundos.',
  parts:['Determine a representação em série de Fourier de $x(t)$ e escreva-a como uma soma de cossenos reais.',
         'Calcule a potência média de $x(t)$.'],
  sol:'<b>Dados.</b> Cinco coeficientes não nulos, especificados pela paridade do índice, num período de seis segundos.<br>'
     +'<b>Pedido.</b> O próprio sinal e sua potência média.<br>'
     +'<b>Método.</b> Liste os coeficientes que restam e depois associe $k$ a $-k$ para transformar cada par de exponenciais num cosseno.<br>'
     +'<b>Solução — parte (a).</b> Com $T_0=6$ a frequência fundamental é $\\omega_0=\\tfrac{2\\pi}{6}=\\tfrac{\\pi}{3}$. A condição $|k|\\ge3$ deixa só $k=0,\\pm1,\\pm2$, e a regra da paridade dá$$a_0=2,\\quad a_{\\pm1}=1,\\quad a_{\\pm2}=2.$$A equação de síntese é então$$x(t)=\\sum_{k=-2}^{2}a_ke^{jk\\omega_0t}=2+\\left(e^{j\\omega_0t}+e^{-j\\omega_0t}\\right)+2\\left(e^{j2\\omega_0t}+e^{-j2\\omega_0t}\\right),$$e, associando as exponenciais,$$x(t)=2+2\\cos\\!\\left(\\tfrac{\\pi}{3}t\\right)+4\\cos\\!\\left(\\tfrac{2\\pi}{3}t\\right).$$'
     +'<b>Solução — parte (b).</b> Por Parseval,$$P=\\sum_{k=-2}^{2}|a_k|^{2}=2^{2}+1^{2}+1^{2}+2^{2}+2^{2}=14\\;\\text{W}.$$'
     +'<b>Verificação.</b> Calcule a potência pela forma real. A constante contribui com $2^{2}=4$, o primeiro cosseno com $\\tfrac{2^{2}}{2}=2$, o segundo com $\\tfrac{4^{2}}{2}=8$, e $4+2+8=14$. O fator dois entre os dois caminhos é explicado exatamente: cada cosseno de amplitude $A$ se divide em dois coeficientes de magnitude $\\tfrac A2$, que contribuem com $2\\cdot\\tfrac{A^{2}}{4}=\\tfrac{A^{2}}{2}$.',
  figSol:()=>pair(
    (()=>{const a=P.Axes({w:520,h:250,xr:[-3.6,3.6],yr:[-0.3,2.6],xlabel:'k',ylabel:'a_k',
      pad:{l:52,r:26,t:28,b:34},xstep:1,ystep:1});
      a.stem([[-2,2],[-1,1],[0,2],[1,1],[2,2]],{color:C.in}); return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:250,xr:[-6.5,6.5],yr:[-4.5,8.5],xlabel:'t\\;(\\text{s})',ylabel:'x(t)',
      pad:{l:52,r:26,t:28,b:38},xstep:2,ystep:4});
      a.curve(t=>2+2*Math.cos(Math.PI*t/3)+4*Math.cos(2*Math.PI*t/3),{color:C.out}); return a.svg();})()),
  err:'Aplicar a regra da paridade também a $|k|\\ge3$ e manter coeficientes em $k=\\pm4$ porque $4$ é par. Os três casos são lidos em ordem, e o último prevalece sobre os dois primeiros sempre que $|k|\\ge3$.',
  teach:'Peça $x(0)$ como segunda verificação: pela forma real vale $2+2+4=8$, e pelos coeficientes vale $\\sum_ka_k=2+1+1+2+2=8$. Calcular a equação de síntese num ponto é o teste mais barato que existe para uma lista de coeficientes.' },

{ id:'D4-28', module:'M4', type:'full', src:'Final Q2',
  stem:'Um sinal periódico $x[n]=\\sum_{k=-\\infty}^{\\infty}\\delta[n-6k]$ é a entrada de um sistema LIT de tempo discreto com resposta ao impulso$$h[n]=\\frac{\\sin\\!\\left(\\tfrac{\\pi}{2}n\\right)}{\\pi n}.$$Seja $y[n]=x[n]*h[n]$ o sinal de saída.',
  parts:['Esboce os coeficientes da série de Fourier de $x[n]$.',
         'Esboce a resposta em frequência de $h[n]$.',
         'Calcule a potência média em um período do sinal periódico $y[n]$.'],
  sol:'<b>Dados.</b> Um trem de impulsos de período $6$ na entrada de um filtro passa-baixas ideal.<br>'
     +'<b>Pedido.</b> Os coeficientes de entrada, a resposta em frequência e a potência de saída.<br>'
     +'<b>Método.</b> O filtro mantém as harmônicas dentro de sua banda e elimina as demais, logo a potência de saída é uma soma apenas sobre as harmônicas que restam.<br>'
     +'<b>Solução — parte (a).</b> Com $N=6$ e um impulso por período,$$a_k=\\frac16\\sum_{n=0}^{5}x[n]e^{-jk\\frac{2\\pi}{6}n}=\\frac16$$para todo $k$: um espectro plano, como o de todo trem de impulsos.<br>'
     +'<b>Solução — parte (b).</b> A sequência $\\dfrac{\\sin(\\omega_cn)}{\\pi n}$ com $\\omega_c=\\tfrac{\\pi}{2}$ é o filtro passa-baixas ideal,$$H\\!\\left(e^{j\\omega}\\right)=\\begin{cases}1,&|\\omega|\\le\\tfrac{\\pi}{2}\\\\0,&\\tfrac{\\pi}{2}<|\\omega|\\le\\pi,\\end{cases}$$que se repete com período $2\\pi$.<br>'
     +'<b>Solução — parte (c).</b> As harmônicas ficam em $k\\omega_0=k\\tfrac{\\pi}{3}$. Tomando $k$ em um período e dobrando para $|\\omega|\\le\\pi$: $k=0$ dá $0$, $k=1$ dá $\\tfrac{\\pi}{3}$, $k=5$ dá $-\\tfrac{\\pi}{3}$ — todas dentro da banda; $k=2,3,4$ dão $\\tfrac{2\\pi}{3}$, $\\pi$, $-\\tfrac{2\\pi}{3}$ — todas fora. Logo$$b_0=b_1=b_5=\\tfrac16,\\qquad b_2=b_3=b_4=0,$$e, por Parseval,$$P_y=\\sum_{k=\\langle6\\rangle}|b_k|^{2}=3\\cdot\\frac{1}{36}=\\frac{1}{12}\\;\\text{W}\\approx0.0833\\;\\text{W}.$$'
     +'<b>Verificação.</b> Monte $y[n]$ e tire a média diretamente. A partir dos três coeficientes que restam,$$y[n]=\\tfrac16\\left(1+2\\cos\\tfrac{\\pi n}{3}\\right),$$logo, em um período, $y=\\tfrac12,\\tfrac13,0,-\\tfrac16,0,\\tfrac13$ em $n=0,\\dots,5$, e$$P_y=\\frac16\\left(\\tfrac14+\\tfrac19+0+\\tfrac1{36}+0+\\tfrac19\\right)=\\frac16\\cdot\\frac12=\\frac1{12}\\;\\text{W}.$$Os dois caminhos concordam. A potência de entrada é $\\sum|a_k|^{2}=6\\cdot\\tfrac1{36}=\\tfrac16$, logo o filtro removeu exatamente metade dela.',
  figSol:()=>pair(
    (()=>{const a=P.Axes({w:520,h:250,xr:[-3.4,3.4],yr:[-0.15,1.4],xlabel:'\\omega\\;(\\text{rad/amostra})',xpi:Math.PI/2,texTicks:true,ylabel:'H(e^{j\\omega})',
      pad:{l:58,r:26,t:28,b:38},ystep:0.5});
      a.poly([[-3.4,0],[-Math.PI/2,0],[-Math.PI/2,1],[Math.PI/2,1],[Math.PI/2,0],[3.4,0]],{color:C.h});
      return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:250,xr:[-0.6,5.6],yr:[-0.03,0.22],xlabel:'k',ylabel:'|b_k|',
      pad:{l:56,r:26,t:28,b:34},xstep:1,ystep:0.05});
      a.stem([[0,1/6],[1,1/6],[2,0],[3,0],[4,0],[5,1/6]],{color:C.out}); return a.svg();})()),
  err:'Manter a harmônica em $k=4$ porque $4\\omega_0=\\tfrac{4\\pi}{3}$ parece maior que $\\pi$ e, portanto, "fora do intervalo do gráfico". Frequências de tempo discreto são lidas módulo $2\\pi$, logo $\\tfrac{4\\pi}{3}$ é a mesma frequência que $-\\tfrac{2\\pi}{3}$ — ainda fora da banda, mas pelo motivo certo.',
  teach:'O passo de dobramento da parte (c) é onde o caso discreto difere do contínuo, e vale a pena fazê-lo em voz alta para os seis índices. Um aluno que dobra corretamente vê por que o conjunto que resta é simétrico em torno de $k=0$ e deve conter $k=5$ sempre que contém $k=1$.' },

{ id:'D4-29', module:'M4', type:'full', src:'MT2 Q1',
  stem:'Seja $x(t)$ a onda quadrada periódica de período $T_0=4$ segundos definida em um período por$$x(t)=\\begin{cases}1,&|t|<1\\\\0,&1<|t|<2.\\end{cases}$$',
  parts:['Dê a frequência fundamental $\\omega_0$ e os coeficientes da série de Fourier $a_k$.',
         'Diga quais coeficientes se anulam e por quê.',
         'Calcule a potência média de $x(t)$ e confira-a pela relação de Parseval.'],
  sol:'<b>Dados.</b> Uma onda quadrada ligada durante metade de cada período, centrada na origem.<br>'
     +'<b>Pedido.</b> Os coeficientes, o padrão dos zeros e a potência.<br>'
     +'<b>Método.</b> Integre em um período. O sinal é par e real, logo os coeficientes são reais e pares em $k$.<br>'
     +'<b>Solução — parte (a).</b> $\\omega_0=\\tfrac{2\\pi}{4}=\\tfrac{\\pi}{2}$, e$$a_k=\\frac14\\int_{-1}^{1}e^{-jk\\frac{\\pi}{2}t}\\,\\d t=\\frac14\\cdot\\frac{2\\sin\\!\\left(\\tfrac{k\\pi}{2}\\right)}{k\\pi/2}=\\frac{\\sin\\!\\left(\\tfrac{k\\pi}{2}\\right)}{k\\pi}$$para $k\\ne0$, e $a_0=\\tfrac14\\int_{-1}^{1}\\d t=\\tfrac12$. Os primeiros são$$a_0=\\tfrac12,\\quad a_1=\\tfrac1\\pi,\\quad a_2=0,\\quad a_3=-\\tfrac1{3\\pi},\\quad a_4=0,\\quad a_5=\\tfrac1{5\\pi}.$$'
     +'<b>Solução — parte (b).</b> Todo $k$ par diferente de zero dá $\\sin\\!\\left(\\tfrac{k\\pi}{2}\\right)=0$, logo ali $a_k=0$. Essa é a marca de um ciclo de trabalho de exatamente metade: a harmônica em $2\\omega_0$ completa um número inteiro de ciclos tanto dentro do intervalo ligado quanto dentro do intervalo desligado, e suas contribuições se cancelam.<br>'
     +'<b>Solução — parte (c).</b> Diretamente,$$P=\\frac14\\int_{-1}^{1}1^{2}\\,\\d t=\\frac12\\;\\text{W}.$$Por Parseval,$$P=\\sum_k|a_k|^{2}=\\frac14+\\frac{2}{\\pi^{2}}\\left(1+\\frac19+\\frac1{25}+\\cdots\\right)=\\frac14+\\frac{2}{\\pi^{2}}\\cdot\\frac{\\pi^{2}}{8}=\\frac14+\\frac14=\\frac12\\;\\text{W}.$$'
     +'<b>Verificação.</b> Os dois caminhos concordam em $\\tfrac12$, e o cálculo direto é o fácil: o sinal vale $1$ durante metade do período e $0$ na outra metade, logo seu valor quadrático médio é exatamente um meio. A soma dos inversos dos quadrados ímpares usada no segundo caminho, $1+\\tfrac19+\\tfrac1{25}+\\cdots=\\tfrac{\\pi^{2}}{8}$, é o que faz a série fechar no mesmo número — o que é uma verificação da fórmula dos coeficientes, e não uma hipótese dela.',
  figSol:()=>{const a=P.Axes({w:1080,h:260,xr:[-6.6,6.6],yr:[-0.2,0.62],xlabel:'k',ylabel:'a_k',
      pad:{l:52,r:28,t:30,b:34},xstep:1,ystep:0.25});
    const pts=[]; for(let k=-6;k<=6;k++) pts.push([k, k===0?0.5:Math.sin(k*Math.PI/2)/(k*Math.PI)]);
    a.stem(pts,{color:C.in}); return a.svg();},
  err:'Dar $a_0=\\tfrac{\\sin(0)}{0}$ como indefinido, ou como $1$. A fórmula de $a_k$ é deduzida dividindo por $k$ e só vale para $k\\ne0$; o coeficiente em $k=0$ é o valor médio e tem de ser integrado separadamente.',
  teach:'Ligue as harmônicas pares nulas ao ciclo de trabalho. Pergunte pelos zeros dos coeficientes quando o intervalo ligado tem comprimento $1$ num período de $4$. Os zeros passam a ocorrer a cada quatro índices, logo seu espaçamento informa o ciclo de trabalho.' },

{ id:'D4-30', module:'M4', type:'full', src:'MT2 Q2',
  stem:'Seja $$x(t)=3+2\\cos(2t)+\\cos(4t)$$a entrada de um sistema LIT com resposta ao impulso $h(t)=e^{-t}u(t)$, e seja $y(t)$ a saída.',
  parts:['Dê o período fundamental de $x(t)$ e seus coeficientes da série de Fourier.',
         'Determine a resposta em frequência $H(j\\omega)$ e calcule-a em cada harmônica presente.',
         'Determine os coeficientes da série de Fourier de $y(t)$ e esboce suas magnitudes.'],
  sol:'<b>Dados.</b> Uma constante e dois cossenos na entrada de um filtro passa-baixas de um polo.<br>'
     +'<b>Pedido.</b> Os coeficientes de entrada, a resposta em frequência nas harmônicas e os coeficientes de saída.<br>'
     +'<b>Método.</b> Fixe $\\omega_0$ pela menor das duas frequências, confira que a maior é um múltiplo inteiro dela e depois aplique $b_k=a_kH(jk\\omega_0)$.<br>'
     +'<b>Solução — parte (a).</b> Os períodos são $\\tfrac{2\\pi}{2}=\\pi$ e $\\tfrac{2\\pi}{4}=\\tfrac{\\pi}{2}$, e o segundo divide o primeiro, logo $T_0=\\pi$ e $\\omega_0=2$ rad/s. Os cossenos são a primeira e a segunda harmônicas:$$a_0=3,\\quad a_{\\pm1}=1,\\quad a_{\\pm2}=\\tfrac12,$$e todos os outros coeficientes são nulos.<br>'
     +'<b>Solução — parte (b).</b>$$H(j\\omega)=\\int_{0}^{\\infty}e^{-t}e^{-j\\omega t}\\,\\d t=\\frac{1}{1+j\\omega}.$$Nas harmônicas,$$H(0)=1,\\qquad H(j2)=\\frac{1}{1+2j},\\qquad H(j4)=\\frac{1}{1+4j},$$com magnitudes $1$, $\\tfrac{1}{\\sqrt5}\\approx0.4472$ e $\\tfrac{1}{\\sqrt{17}}\\approx0.2425$.<br>'
     +'<b>Solução — parte (c).</b>$$b_0=3,\\qquad b_{\\pm1}=\\frac{1}{1\\pm2j},\\qquad b_{\\pm2}=\\frac{1/2}{1\\pm4j},$$com magnitudes$$|b_0|=3,\\quad|b_{\\pm1}|=\\frac{1}{\\sqrt5}\\approx0.4472,\\quad|b_{\\pm2}|=\\frac{1}{2\\sqrt{17}}\\approx0.1213.$$'
     +'<b>Verificação.</b> O filtro é passa-baixas, logo o termo CC deve passar intacto e cada harmônica deve ser mais atenuada que a anterior. É esse o padrão: ganho $1$ em $\\omega=0$, depois $0.447$, depois $0.243$. Lendo o mesmo fato em termos de potência, a potência de entrada é $9+2\\cdot1+2\\cdot\\tfrac14=11.5$ W e a de saída é $9+2\\cdot\\tfrac15+2\\cdot\\tfrac1{68}\\approx9.43$ W, logo o filtro removeu cerca de $18\\%$ dela, quase toda da harmônica mais alta.',
  figSol:()=>pair(
    (()=>{const a=P.Axes({w:520,h:250,xr:[-0.4,8],yr:[-0.08,1.15],xlabel:'\\omega\\;(\\text{rad/s})',ylabel:'|H(j\\omega)|',
      pad:{l:58,r:26,t:28,b:38},xstep:2,ystep:0.5});
      a.curve(w=>1/Math.sqrt(1+w*w),{color:C.h}); return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:250,xr:[-2.6,2.6],yr:[-0.25,3.4],xlabel:'k',ylabel:'|b_k|',
      pad:{l:52,r:26,t:28,b:34},xstep:1,ystep:1});
      a.stem([[-2,1/(2*Math.sqrt(17))],[-1,1/Math.sqrt(5)],[0,3],[1,1/Math.sqrt(5)],[2,1/(2*Math.sqrt(17))]],{color:C.out});
      return a.svg();})()),
  err:'Tomar $\\omega_0=4$ pela frequência mais alta e chamar $\\cos(2t)$ de meia harmônica. A fundamental é a maior frequência que divide todas as frequências presentes, que aqui é $2$, e não a maior frequência presente.',
  teach:'Compare este resultado com o da questão passa-altas que usa a mesma forma de entrada. Os dois sistemas dão ordens opostas de $|b_k|$. Em cada caso, $|b_k|$ é igual à magnitude do coeficiente de entrada multiplicada pelo ganho naquela harmônica.' }

]);

/* The practice questions sit at the end of the module. */
window.DRILL_M4 = [

{ id:'m4-drill', module:'M4', nav:'Módulo 4 · exercícios',
  title:'Módulo 4 — exercícios', src:'pp. 22–41',
  objective:'Trinta questões abertas com soluções detalhadas, na forma em que são cobradas.',
  keywords:'exercicios modulo 4 serie de fourier coeficientes parseval resposta em frequencia simetria convergencia',
  steps:0, blocks:[
  {t:'eyebrow', text:'Módulo 4 · Exercícios D4-01 … D4-30', src:'pp. 22–41'},
  {t:'title', text:'Exercícios'},
  {t:'small', html:'Resolva cada questão no papel antes de abrir a solução. Toda solução termina com uma etapa de <b>Verificação</b>. Use três verificações neste módulo: $a_0$ deve ser igual à média de um período; um sinal real deve satisfazer $a_{-k}=a_k^{*}$; e a potência média calculada pelos coeficientes deve ser igual à potência média calculada no tempo.'},
  {t:'rule', short:true},
  {t:'drill', module:'M4'}
]}

];
})();
