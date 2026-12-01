/* ==========================================================================
   Practice questions — Module 5.
   The module closes with a pager of thirty open-ended questions. The worked
   solution of every question is hidden until the reader
   asks for it, so a first pass shows the target and not the answer.
   ========================================================================== */
(function(){
const P = PLOT, C = P.COL;
const pair=(a,b)=>`<div class="dr-pair"><div>${a}</div><div>${b}</div></div>`;
const trio=(a,b,c)=>`<div class="dr-pair" style="grid-template-columns:repeat(3,1fr)"><div>${a}</div><div>${b}</div><div>${c}</div></div>`;

/* ======================================================================
   MODULE 5 — The Continuous-Time Fourier Transform
   ====================================================================== */

CONTENT.DRILL = CONTENT.DRILL.concat([

{ id:'D5-01', module:'M5', type:'ft-basic', src:'MT2 Q3',
  stem:'Determine a transformada de Fourier de $$x(t)=e^{-4t}u(t).$$',
  parts:['Calcule $X(j\\omega)$ e indique a condição sob a qual a integral converge.',
         'Calcule $|X(j3)|$ e $\\angle X(j3)$, e esboce $|X(j\\omega)|$.',
         'Confira $X(0)$ com a área de $x(t)$.'],
  sol:'<b>Dados.</b> Uma exponencial decrescente causal e unilateral, com taxa $4$.<br>'
     +'<b>Pedido.</b> Sua transformada, um valor numérico dela e uma verificação imediata.<br>'
     +'<b>Método.</b> A integral de análise vai de $0$ a $\\infty$ e é uma única exponencial.<br>'
     +'<b>Solução — parte (a).</b>$$X(j\\omega)=\\int_{0}^{\\infty}e^{-4t}e^{-j\\omega t}\\,\\d t=\\frac{1}{4+j\\omega}.$$A integral converge porque a parte real do expoente, $-4$, é negativa.<br>'
     +'<b>Solução — parte (b).</b> $|X(j3)|=\\dfrac{1}{\\sqrt{16+9}}=\\dfrac{1}{5}=0.2$, e $\\angle X(j3)=-\\arctan\\!\\left(\\dfrac34\\right)=-0.6435$ rad. A curva $|X(j\\omega)|=1/\\sqrt{16+\\omega^{2}}$ tem pico em $\\omega=0$ e decai como $1/|\\omega|$.<br>'
     +'<b>Verificação.</b> $X(0)=\\dfrac14=0.25$ e, diretamente, $\\displaystyle\\int_{0}^{\\infty}e^{-4t}\\,\\d t=\\dfrac14$. Os valores coincidem.',
  figSol:()=>{const a=P.Axes({w:1080,h:280,xr:[-8.4,8.4],yr:[-0.02,0.28],xlabel:'\\omega\\;(\\text{rad/s})',xpi:Math.PI/2,ylabel:'|X(j\\omega)|',
      pad:{l:58,r:28,t:34,b:40},ystep:0.05});
    a.curve(w=>1/Math.sqrt(16+w*w),{color:C.mid});
    a.point(3,0.2,{color:C.coral});
    a.note(3.4,0.235,'|X(j3)|=0.2',{color:C.coral,fs:13,tex:true});
    return a.svg();},
  err:'Informar $\\angle X(j3)=+\\arctan(3/4)$, esquecendo que a parte imaginária de $4-j3$ (o conjugado usado para racionalizar) tem sinal algébrico oposto ao do $j\\omega$ no denominador.',
  teach:'Peça que a condição de convergência seja enunciada antes de escrever a integral. Um aluno que nunca confere o sinal algébrico do expoente acabará aplicando esse par com $a<0$.' },

{ id:'D5-02', module:'M5', type:'ft-basic', src:'MT2 Q3',
  stem:'Determine a transformada de Fourier de $$x(t)=t\\,e^{-3t}u(t).$$',
  parts:['Calcule $X(j\\omega)$ diretamente pela equação de análise.',
         'Dê $|X(j\\omega)|$, indique onde está seu pico e esboce-a.',
         'Confira $X(0)$ com a área de $x(t)$.'],
  sol:'<b>Dados.</b> Um sinal causal que começa em zero, cresce e decai — uma rampa vezes uma exponencial.<br>'
     +'<b>Pedido.</b> Sua transformada e a forma de sua magnitude.<br>'
     +'<b>Método.</b> A integral de análise é $\\int_{0}^{\\infty}t\\,e^{-(3+j\\omega)t}\\,\\d t$, que é a forma padrão $\\int_{0}^{\\infty}t\\,e^{-st}\\,\\d t=1/s^{2}$ com $s=3+j\\omega$.<br>'
     +'<b>Solução — parte (a).</b>$$X(j\\omega)=\\int_{0}^{\\infty}t\\,e^{-(3+j\\omega)t}\\,\\d t=\\frac{1}{(3+j\\omega)^{2}}.$$'
     +'<b>Solução — parte (b).</b> Como $|z^{2}|=|z|^{2}$ para qualquer $z$ complexo,$$|X(j\\omega)|=\\frac{1}{9+\\omega^{2}},$$que tem pico em $\\omega=0$, com valor $1/9$, e decresce monotonicamente dos dois lados.<br>'
     +'<b>Verificação.</b> $X(0)=\\dfrac19$ e, diretamente, $\\displaystyle\\int_{0}^{\\infty}t\\,e^{-3t}\\,\\d t=\\dfrac{1}{3^{2}}=\\dfrac19$, usando a mesma integral padrão com $\\omega=0$. Os valores coincidem.',
  figSol:()=>{const a=P.Axes({w:1080,h:280,xr:[-8.4,8.4],yr:[-0.01,0.13],xlabel:'\\omega\\;(\\text{rad/s})',xpi:Math.PI/2,ylabel:'|X(j\\omega)|',
      pad:{l:58,r:28,t:34,b:40},ystep:0.02});
    a.curve(w=>1/(9+w*w),{color:C.mid});
    a.point(0,1/9,{color:C.coral});
    return a.svg();},
  err:'Informar $X(j\\omega)=1/(3+j\\omega)$, a transformada de $e^{-3t}u(t)$ sozinha, esquecendo que o fator extra $t$ muda tanto a potência no denominador quanto o numerador.',
  teach:'Compare $|X(j\\omega)|$ com $|1/(3+j\\omega)|^{2}$, e não com $|1/(3+j\\omega)|$. A magnitude do quadrado de um número complexo é o quadrado de sua magnitude.' },

{ id:'D5-03', module:'M5', type:'ft-basic',
  stem:'Um pulso retangular de altura $3$ é definido por $$x(t)=\\begin{cases}3,&|t|<2,\\\\0,&|t|>2.\\end{cases}$$',
  figure:()=>{const a=P.Axes({w:1080,h:250,xr:[-3.4,3.4],yr:[-0.5,3.9],xlabel:'t\\;(\\text{s})',ylabel:'x(t)',
      pad:{l:52,r:28,t:30,b:38},xstep:1,ystep:1});
    a.poly([[-3.4,0],[-2,0],[-2,3],[2,3],[2,0],[3.4,0]],{color:C.in}); return a.svg();},
  parts:['Calcule $X(j\\omega)$ e escreva-a usando a sinc não normalizada.',
         'Dê as posições dos zeros de $X(j\\omega)$.',
         'Esboce $X(j\\omega)$ e confira $X(0)$ com a área de $x(t)$.'],
  sol:'<b>Dados.</b> Um pulso retangular de altura $3$ em $-2\\le t\\le2$.<br>'
     +'<b>Pedido.</b> Sua transformada, seus zeros e seu valor na origem.<br>'
     +'<b>Método.</b> A integral de análise percorre apenas o suporte. A convenção de sinc usada aqui é a <b>não normalizada</b>, $\\operatorname{sinc}(\\theta)=\\dfrac{\\sin\\theta}{\\theta}$.<br>'
     +'<b>Solução — parte (a).</b>$$X(j\\omega)=\\int_{-2}^{2}3e^{-j\\omega t}\\,\\d t=3\\cdot\\frac{2\\sin(2\\omega)}{\\omega}=\\frac{6\\sin(2\\omega)}{\\omega}=12\\operatorname{sinc}(2\\omega).$$'
     +'<b>Solução — parte (b).</b> $X(j\\omega)=0$ quando $\\sin(2\\omega)=0$ e $\\omega\\neq0$, isto é, em$$\\omega=\\pm\\frac{\\pi}{2},\\pm\\pi,\\pm\\frac{3\\pi}{2},\\dots$$'
     +'<b>Verificação.</b> Tomando o limite, $X(0)=12$, e a área do pulso é $3\\cdot4=12$. Os valores coincidem. $X$ é real e par, como deve ser para um sinal real e par, e o primeiro zero, em $\\omega=\\pi/2$, é $2\\pi$ dividido pela largura do pulso, $4$: o espaçamento recíproco usual.',
  figSol:()=>{const a=P.Axes({w:1080,h:290,xr:[-12.6,12.6],yr:[-3.2,13.2],xlabel:'\\omega\\;(\\text{rad/s})',xpi:Math.PI,ylabel:'X(j\\omega)',
      pad:{l:58,r:28,t:34,b:40},ystep:3});
    a.curve(w=>Math.abs(w)<1e-9?12:6*Math.sin(2*w)/w,{color:C.mid,n:1600});
    return a.svg();},
  err:'Informar $X(j\\omega)=\\dfrac{3\\sin(2\\omega)}{\\omega}$, integrando corretamente mas esquecendo o fator $2$ que vem de $e^{j2\\omega}-e^{-j2\\omega}=2j\\sin(2\\omega)$.',
  teach:'Enuncie a convenção da sinc sempre que ela for usada. Um aluno que cite a forma normalizada $\\sin(\\pi\\theta)/(\\pi\\theta)$ de outra fonte colocará os zeros nos múltiplos errados.' },

{ id:'D5-04', module:'M5', type:'ft-basic',
  stem:'Um trem periódico de pulsos retangulares tem período $T_0=4$ e vale $1$ em $|t|<1$ dentro de cada período, e $0$ no restante do período.',
  figure:()=>{const a=P.Axes({w:1080,h:250,xr:[-6.4,6.4],yr:[-0.3,1.5],xlabel:'t\\;(\\text{s})',ylabel:'x(t)',
      pad:{l:52,r:28,t:30,b:34},xstep:2,ystep:1});
    a.poly([[-6.4,0],[-5,0],[-5,1],[-3,1],[-3,0],[-1,0],[-1,1],[1,1],[1,0],[3,0],[3,1],[5,1],[5,0],[6.4,0]],{color:C.in});
    return a.svg();},
  parts:['Determine os coeficientes da série de Fourier $a_k$ de $x(t)$, usando a equação de análise em um período.',
         'Dê $X(j\\omega)$ como uma soma de impulsos e indique o peso em $k=0,\\pm1,\\pm2,\\pm3$.',
         'Esboce $X(j\\omega)$ para $-2\\pi\\le\\omega\\le2\\pi$, mostrando as frequências negativas, e diga quais dos quatro impulsos se anulam.'],
  sol:'<b>Dados.</b> Um trem periódico de pulsos, com período $4$ e largura de pulso $2$, logo $\\omega_0=2\\pi/4=\\pi/2$.<br>'
     +'<b>Pedido.</b> Seu espectro de raias.<br>'
     +'<b>Método.</b> Um sinal periódico tem espectro de raias: determine $a_k$ pela equação de análise do Módulo 4 e coloque um impulso de peso $2\\pi a_k$ em cada harmônica, $X(j\\omega)=2\\pi\\sum_k a_k\\,\\delta(\\omega-k\\omega_0)$.<br>'
     +'<b>Solução — parte (a).</b> Integrando em um período $-2\\le t\\le2$, só o pulso em $|t|<1$ contribui:$$a_k=\\frac{1}{4}\\int_{-1}^{1}e^{-jk\\omega_0t}\\,\\d t=\\frac{1}{4}\\cdot\\frac{2\\sin(k\\omega_0)}{k\\omega_0}=\\frac{\\sin(k\\omega_0)}{2k\\omega_0}\\quad(k\\neq0),\\qquad a_0=\\frac{2}{4}=\\frac12.$$'
     +'<b>Solução — parte (b).</b> O peso do impulso é $2\\pi a_k$, que se simplifica para $2\\sin(k\\pi/2)/k$ quando $k\\neq0$ e para $\\pi$ em $k=0$:$$X(j\\omega)=\\pi\\,\\delta(\\omega)+\\sum_{k\\neq0}\\frac{2\\sin(k\\pi/2)}{k}\\,\\delta\\!\\left(\\omega-\\frac{k\\pi}{2}\\right).$$Numericamente: peso $\\pi=3.1416$ em $\\omega=0$; peso $2$ em $\\omega=\\pm\\pi/2$; peso $0$ em $\\omega=\\pm\\pi$; peso $-2/3=-0.6667$ em $\\omega=\\pm3\\pi/2$.<br>'
     +'<b>Solução — parte (c).</b> Os impulsos em $k=\\pm2$ (isto é, em $\\omega=\\pm\\pi$) se anulam, porque $\\sin(\\pi)=0$; o impulso em $k=\\pm3$ aponta para baixo, pois $\\sin(3\\pi/2)=-1$. O espectro é simétrico em torno de $\\omega=0$, e os impulsos nas frequências negativas têm os mesmos pesos reais que seus pares nas frequências positivas.<br>'
     +'<b>Verificação.</b> $a_0$ deve ser igual ao valor médio de $x(t)$ em um período, que é $\\text{largura}/\\text{período}=2/4=0.5$ — lido diretamente na figura, sem nenhuma série. De forma independente, o limite da fórmula geral de $a_k$ quando $k\\to0$ dá $\\sin(k\\omega_0)/(2k\\omega_0)\\to\\omega_0k/(2k\\omega_0)=1/2$ por l\u2019H\u00f4pital, o mesmo número por um caminho que nunca usou a ideia do valor médio.',
  figSol:()=>{const a=P.Axes({w:1080,h:290,xr:[-7,7],yr:[-1.3,4],xlabel:'\\omega\\;(\\text{rad/s})',xpi:Math.PI,ylabel:'X(j\\omega)',
      pad:{l:58,r:28,t:34,b:40},ystep:1});
    for(let k=-4;k<=4;k++){ const wt = k===0?Math.PI:2*Math.sin(k*Math.PI/2)/k; if(Math.abs(wt)<1e-9) continue;
      a.impulse(k*Math.PI/2, wt, {color:C.mid,labelText:wt.toFixed(2)}); }
    return a.svg();},
  err:'Informar a transformada como $\\sum_k a_k\\,\\delta(\\omega-k\\omega_0)$, sem o fator $2\\pi$. $a_k$ é um coeficiente de Fourier adimensional; $2\\pi a_k$ é a área que o impulso deve ter.',
  teach:'Peça a verificação do valor médio primeiro, só pela figura, antes de calcular qualquer termo da série. Ela fixa $a_0$ independentemente da álgebra e detecta de imediato um fator $2\\pi$ perdido.' },

{ id:'D5-05', module:'M5', type:'ft-inv', src:'MT2 Q3',
  stem:'Determine $x(t)$ dado $$X(j\\omega)=\\frac{1}{(j\\omega+2)(j\\omega+5)}.$$',
  parts:['Decomponha $X$ em frações parciais.',
         'Dê $x(t)$.',
         'Confira sua resposta em $\\omega=0$.'],
  sol:'<b>Dados.</b> Uma transformada racional com dois polos reais distintos.<br>'
     +'<b>Pedido.</b> O sinal que a originou.<br>'
     +'<b>Método.</b> Trate $j\\omega$ como um único símbolo, decomponha em frações simples e inverta termo a termo com $\\dfrac{1}{a+j\\omega}\\leftrightarrow e^{-at}u(t)$, $a>0$.<br>'
     +'<b>Solução — parte (a).</b>$$X(j\\omega)=\\frac{A}{j\\omega+2}+\\frac{B}{j\\omega+5}.$$Eliminando os denominadores, $A(j\\omega+5)+B(j\\omega+2)=1$, logo $A+B=0$ e $5A+2B=1$. Resolvendo, $A=\\dfrac13$, $B=-\\dfrac13$.<br>'
     +'<b>Solução — parte (b).</b>$$x(t)=\\frac13\\left(e^{-2t}-e^{-5t}\\right)u(t).$$'
     +'<b>Verificação.</b> $X(0)=\\dfrac{1}{10}$ e, diretamente, $\\displaystyle\\int_{0}^{\\infty}\\frac13\\left(e^{-2t}-e^{-5t}\\right)\\d t=\\frac13\\left(\\frac12-\\frac15\\right)=\\frac13\\cdot\\frac{3}{10}=\\frac{1}{10}$. Os valores coincidem.',
  err:'Resolver o par de equações lineares perdendo o sinal algébrico de $B$, o que dá $x(t)=\\tfrac13(e^{-2t}+e^{-5t})u(t)$, que falha na verificação da área: sua área é $\\tfrac13(\\tfrac12+\\tfrac15)=\\tfrac{7}{30}\\neq\\tfrac{1}{10}$.',
  teach:'A verificação da área em $\\omega=0$ ocupa uma linha e detecta de imediato um erro de sinal algébrico nos coeficientes; exija-a antes de dar a álgebra por terminada.' },

{ id:'D5-06', module:'M5', type:'ft-inv', src:'MT2 Q3',
  stem:'Determine $x(t)$ dado $$X(j\\omega)=\\frac{j\\omega+6}{(j\\omega+1)(j\\omega+4)}.$$',
  parts:['Decomponha $X$ em frações parciais.',
         'Dê $x(t)$.',
         'Confira sua resposta em $\\omega=0$ e dê $x(0^{+})$.'],
  sol:'<b>Dados.</b> Uma transformada racional com numerador de primeira ordem e dois polos reais distintos.<br>'
     +'<b>Pedido.</b> O sinal.<br>'
     +'<b>Método.</b> O grau do numerador é menor que o do denominador, logo a decomposição direta funciona, sem parte polinomial.<br>'
     +'<b>Solução — parte (a).</b> Escrevendo $s=j\\omega$,$$\\frac{s+6}{(s+1)(s+4)}=\\frac{A}{s+1}+\\frac{B}{s+4}.$$Eliminando os denominadores, $A(s+4)+B(s+1)=s+6$, logo $A+B=1$ e $4A+B=6$. Subtraindo, $3A=5$, portanto $A=\\tfrac53$, $B=-\\tfrac23$.<br>'
     +'<b>Solução — parte (b).</b>$$x(t)=\\frac53e^{-t}u(t)-\\frac23e^{-4t}u(t).$$'
     +'<b>Verificação.</b> $X(0)=\\dfrac64=1.5$ e, diretamente, $\\displaystyle\\int_{0}^{\\infty}x(t)\\,\\d t=\\frac53-\\frac23\\cdot\\frac14=\\frac53-\\frac16=\\frac32=1.5$. Os valores coincidem. De forma independente, o grau do numerador é exatamente uma unidade menor que o do denominador, logo $x(0^{+})=\\lim_{j\\omega\\to\\infty}j\\omega X(j\\omega)=\\lim_{s\\to\\infty}\\dfrac{s^{2}+6s}{s^{2}+5s+4}=1$, e diretamente da resposta também $x(0^{+})=\\tfrac53-\\tfrac23=1$ — um segundo número independente que precisa dar certo.',
  err:'Trocar $A$ e $B$ na montagem dá $x(t)=-\\tfrac23e^{-t}u(t)+\\tfrac53e^{-4t}u(t)$. Sua área é $X(0)=-\\tfrac23+\\tfrac{5}{12}=-\\tfrac14\\neq1.5$, logo falha na verificação de área exigida.',
  teach:'Quando o grau do numerador é uma unidade menor que o do denominador, confira também $x(0^{+})=\\lim j\\omega X(j\\omega)$. Essa verificação é independente do cálculo da área.' },

{ id:'D5-07', module:'M5', type:'ft-inv', src:'MT2 Q3',
  stem:'Determine $x(t)$ dado $$X(j\\omega)=\\frac{j\\omega+3}{(j\\omega+1)^{2}(j\\omega+2)}.$$',
  parts:['Decomponha $X$ em frações parciais, usando a regra do polo repetido em $j\\omega=-1$.',
         'Dê $x(t)$.',
         'Confira sua resposta em $\\omega=0$ e em $t=0^{+}$.'],
  sol:'<b>Dados.</b> Uma transformada racional com um polo duplo em $j\\omega=-1$ e um polo simples em $j\\omega=-2$.<br>'
     +'<b>Pedido.</b> O sinal.<br>'
     +'<b>Método.</b> Escreva $s=j\\omega$. O polo duplo exige dois termos, e o segundo é obtido por derivação, não por encobrimento.<br>'
     +'<b>Solução — parte (a).</b>$$\\frac{s+3}{(s+1)^{2}(s+2)}=\\frac{A}{s+1}+\\frac{B}{(s+1)^{2}}+\\frac{C}{s+2}.$$A regra do encobrimento dá diretamente os dois coeficientes acessíveis:$$B=\\left.\\frac{s+3}{s+2}\\right|_{s=-1}=2,\\qquad C=\\left.\\frac{s+3}{(s+1)^{2}}\\right|_{s=-2}=1.$$Para $A$, derive $(s+1)^{2}X(s)=\\dfrac{s+3}{s+2}$ uma vez e avalie em $s=-1$:$$\\frac{\\d}{\\d s}\\left[\\frac{s+3}{s+2}\\right]=\\frac{(s+2)-(s+3)}{(s+2)^{2}}=\\frac{-1}{(s+2)^{2}}\\quad\\Longrightarrow\\quad A=\\left.\\frac{-1}{(s+2)^{2}}\\right|_{s=-1}=-1.$$'
     +'<b>Solução — parte (b).</b>$$x(t)=\\left[-e^{-t}+2t\\,e^{-t}+e^{-2t}\\right]u(t).$$'
     +'<b>Verificação.</b> $X(0)=\\dfrac{3}{1\\cdot2}=1.5$. Diretamente, $\\displaystyle\\int_{0}^{\\infty}\\left(-e^{-t}+2t\\,e^{-t}+e^{-2t}\\right)\\d t=-1+2+0.5=1.5$, usando $\\int_0^\\infty t e^{-t}\\d t=1$. Os valores coincidem. Em $t=0^{+}$: pela resposta, $-1+0+1=0$. De forma independente, o grau do numerador é duas unidades menor que o do denominador, logo $\\lim_{s\\to\\infty}sX(s)\\to0$, o que é coerente com $x(0^{+})=0$ por um caminho que nunca usou os três coeficientes.',
  err:'Aplicar a regra do encobrimento diretamente ao polo duplo, informando $A=\\left.\\dfrac{s+3}{(s+1)(s+2)}\\right|_{s=-1}$, o que divide por zero. O encobrimento dá apenas o coeficiente da <em>maior</em> potência de um fator repetido; os demais exigem derivação.',
  teach:'Pergunte quais coeficientes podem ser obtidos pela regra do encobrimento e quais exigem derivação. Aqui a regra do encobrimento dá $B$ e $C$, enquanto a derivada do polo repetido dá $A$.' },

{ id:'D5-08', module:'M5', type:'ft-inv',
  stem:'Um sistema é descrito por $$\\frac{\\d^{2}y}{\\d t^{2}}+6\\frac{\\d y}{\\d t}+8y=2x(t).$$',
  parts:['Determine a resposta em frequência $H(j\\omega)=Y(j\\omega)/X(j\\omega)$.',
         'Decomponha $H$ em frações parciais e dê a resposta ao impulso $h(t)$.',
         'Confira $H(0)$ com a área de $h(t)$.'],
  sol:'<b>Dados.</b> Uma equação diferencial linear com coeficientes constantes, que relaciona $y$ a $x$.<br>'
     +'<b>Pedido.</b> $H(j\\omega)$ e $h(t)$.<br>'
     +'<b>Método.</b> Transforme os dois lados. Pela propriedade de diferenciação, cada $\\d^{k}/\\d t^{k}$ se torna $(j\\omega)^{k}$, logo a equação vira álgebra em $j\\omega$, e $H$ é lida diretamente nos coeficientes.<br>'
     +'<b>Solução — parte (a).</b>$$\\begin{gathered}\\left[(j\\omega)^{2}+6j\\omega+8\\right]Y(j\\omega)=2X(j\\omega)\\\\\\Longrightarrow\\quad H(j\\omega)=\\frac{2}{(j\\omega)^{2}+6j\\omega+8}=\\frac{2}{(j\\omega+2)(j\\omega+4)}.\\end{gathered}$$'
     +'<b>Solução — parte (b).</b> Escrevendo $s=j\\omega$, $\\dfrac{2}{(s+2)(s+4)}=\\dfrac{A}{s+2}+\\dfrac{B}{s+4}$. O encobrimento dá $A=\\left.\\dfrac{2}{s+4}\\right|_{s=-2}=1$ e $B=\\left.\\dfrac{2}{s+2}\\right|_{s=-4}=-1$, logo$$h(t)=\\left(e^{-2t}-e^{-4t}\\right)u(t).$$Os dois polos têm parte real negativa, logo o sistema é estável e $H$ existe.<br>'
     +'<b>Verificação.</b> $H(0)=\\dfrac{2}{8}=0.25$ e, diretamente, $\\displaystyle\\int_{0}^{\\infty}\\left(e^{-2t}-e^{-4t}\\right)\\d t=\\frac12-\\frac14=0.25$. Os valores coincidem. Como segunda verificação, $h(0^{+})=1-1=0$, o que é coerente com o grau do numerador ser duas unidades menor que o do denominador.',
  err:'Escrever a equação algébrica como $\\left[(j\\omega)^{2}+6j\\omega+8\\right]=2X(j\\omega)/Y(j\\omega)$ e inverter a razão, o que troca $H$ por $1/H$ e produz uma resposta em frequência com polos onde a verdadeira não tem nenhum.',
  teach:'Esta questão começa um passo antes das outras deste tipo: a função racional não é dada, e precisa primeiro ser lida na equação diferencial. Peça que esse passo seja mostrado explicitamente antes de qualquer tentativa de frações parciais.' },

{ id:'D5-09', module:'M5', type:'ft-dual', src:'MT2 Q3',
  stem:'Seja $$y(t)=\\frac{6\\sin(3t)}{3t}=\\frac{2\\sin(3t)}{t}.$$',
  figure:()=>{const a=P.Axes({w:1080,h:280,xr:[-4.2,4.2],yr:[-2.4,7.5],xlabel:'t\\;(\\text{s})',ylabel:'y(t)',
      pad:{l:52,r:28,t:32,b:38},xstep:1,ystep:2});
    a.curve(t=>Math.abs(t)<1e-9?6:2*Math.sin(3*t)/t,{color:C.in,n:1600}); return a.svg();},
  parts:['Identifique o par de transformadas conhecido a partir do qual $y(t)$ é construído, usando a sinc não normalizada, $\\operatorname{sinc}(\\theta)=\\sin\\theta/\\theta$.',
         'Aplique a dualidade para obter $Y(j\\omega)$ e esboce-a.',
         'Confira $Y(0)$ com a área de $y(t)$.'],
  sol:'<b>Dados.</b> Um sinal em forma de sinc, $y(t)=6\\operatorname{sinc}(3t)$ na convenção não normalizada.<br>'
     +'<b>Pedido.</b> Sua transformada, sem integrar.<br>'
     +'<b>Método.</b> Dualidade: se $x(t)\\leftrightarrow X(j\\omega)$, então $X(t)\\leftrightarrow2\\pi\\,x(-\\omega)$. Reconheça $y(t)$ como uma transformada conhecida lida com $t$ no lugar de $\\omega$.<br>'
     +'<b>Solução — parte (a).</b> Seja $p(t)=1$ para $|t|<3$ e $0$ nos demais pontos. Sua transformada é$$P(j\\omega)=\\int_{-3}^{3}e^{-j\\omega t}\\,\\d t=\\frac{2\\sin(3\\omega)}{\\omega}=6\\operatorname{sinc}(3\\omega).$$O $y(t)$ dado tem exatamente a forma de $P$, com $t$ no lugar de $\\omega$: $y(t)=P(t)$.<br>'
     +'<b>Solução — parte (b).</b> Pela dualidade, $P(t)\\leftrightarrow2\\pi\\,p(-\\omega)$. Como $p$ é par, $p(-\\omega)=p(\\omega)$, logo$$Y(j\\omega)=2\\pi\\,p(\\omega)=\\begin{cases}2\\pi,&|\\omega|<3,\\\\0,&|\\omega|>3.\\end{cases}$$'
     +'<b>Verificação.</b> $Y(0)=2\\pi=6.2832$. Diretamente, $\\displaystyle\\int_{-\\infty}^{\\infty}\\frac{2\\sin(3t)}{t}\\,\\d t=2\\pi$, usando o resultado padrão $\\int_{-\\infty}^{\\infty}\\sin(at)/t\\,\\d t=\\pi$ para $a>0$. Os valores coincidem, por um caminho que nunca usou a dualidade.',
  figSol:()=>{const a=P.Axes({w:1080,h:280,xr:[-6,6],yr:[-0.8,8],xlabel:'\\omega\\;(\\text{rad/s})',ylabel:'Y(j\\omega)',
      pad:{l:58,r:28,t:34,b:40},xstep:1,ystep:2});
    a.poly([[-6,0],[-3,0],[-3,2*Math.PI],[3,2*Math.PI],[3,0],[6,0]],{color:C.out}); return a.svg();},
  err:'Aplicar a dualidade sem o fator $2\\pi$, informando $Y(j\\omega)=1$ em $|\\omega|<3$. A verificação da área em $\\omega=0$ detecta isso de imediato, pois a área de $y(t)$ é $2\\pi$, e não $1$.',
  teach:'Pergunte de qual par conhecido $y(t)$ é o lado da frequência, antes de escrever qualquer fórmula. As questões de dualidade se decidem nessa identificação, não na álgebra.' },

{ id:'D5-10', module:'M5', type:'ft-dual',
  stem:'Sejam $$y(t)=e^{-3t}u(t),\\qquad z(t)=\\frac{\\d y}{\\d t}.$$',
  parts:['Enuncie a propriedade de diferenciação e use-a para obter $Z(j\\omega)$ a partir de $Y(j\\omega)$, sem derivar no tempo.',
         'Escreva $z(t)$ explicitamente, usando a regra do produto em $e^{-3t}u(t)$, e destaque o termo que vem do salto de $y$ em $t=0$.',
         'Confira $Z(0)$ com a área de $z(t)$.'],
  sol:'<b>Dados.</b> Uma exponencial causal e sua derivada.<br>'
     +'<b>Pedido.</b> $Z(j\\omega)$, pela propriedade e por derivação direta, e uma verificação que não reutilize nenhum dos dois caminhos.<br>'
     +'<b>Método.</b> A propriedade de diferenciação é $\\dfrac{\\d x}{\\d t}\\leftrightarrow j\\omega\\,X(j\\omega)$; ela vale também para um sinal com salto, desde que o salto seja representado por um impulso na derivada.<br>'
     +'<b>Solução — parte (a).</b> $Y(j\\omega)=\\dfrac{1}{3+j\\omega}$, logo$$Z(j\\omega)=j\\omega\\,Y(j\\omega)=\\frac{j\\omega}{3+j\\omega}.$$'
     +'<b>Solução — parte (b).</b> $y(t)$ salta de $0$ para $1$ em $t=0$, logo sua derivada tem ali um impulso de peso $1$, além da derivada comum de $e^{-3t}$ para $t>0$:$$z(t)=-3e^{-3t}u(t)+\\delta(t).$$'
     +'<b>Verificação.</b> Transformando a parte (b) termo a termo: $\\mathcal{F}\\{-3e^{-3t}u(t)\\}=-\\dfrac{3}{3+j\\omega}$ e $\\mathcal{F}\\{\\delta(t)\\}=1$, logo$$Z(j\\omega)=1-\\frac{3}{3+j\\omega}=\\frac{3+j\\omega-3}{3+j\\omega}=\\frac{j\\omega}{3+j\\omega},$$a mesma expressão da parte (a), por um caminho que nunca invocou a propriedade de diferenciação. De forma independente, $Z(0)=0$ e, diretamente, $\\int_{-\\infty}^{\\infty}z(t)\\,\\d t=y(\\infty)-y(-\\infty)=0-0=0$ pelo teorema fundamental do cálculo, o que concorda com a fórmula sem calcular transformada alguma.',
  figSol:()=>{const a=P.Axes({w:1080,h:290,xr:[-0.6,2.2],yr:[-3.4,1.6],xlabel:'t\\;(\\text{s})',ylabel:'z(t)',
      pad:{l:54,r:28,t:34,b:38},xstep:0.5,ystep:1});
    a.curve(t=>t>0?-3*Math.exp(-3*t):null,{color:C.mid,n:1200});
    a.impulse(0,1,{color:C.coral,labelText:'1'});
    return a.svg();},
  err:'Escrever $Z(j\\omega)=j\\omega/(3+j\\omega)$ pela propriedade, mas depois transformar só $-3e^{-3t}u(t)$ na verificação, omitindo o impulso do salto em $t=0$. Isso dá $-3/(3+j\\omega)\\neq Z(j\\omega)$, e a diferença é exatamente o termo $\\delta(t)$ que falta.',
  teach:'Esta questão retoma o Módulo 1: um sinal com salto tem como derivada um impulso. Pergunte em que outros pontos do curso esse fato já apareceu, antes de dar a questão por concluída.' },

{ id:'D5-11', module:'M5', type:'ft-dual',
  stem:'Seja $p(t)=1$ para $|t|<1$ e $0$ nos demais pontos, com $P(j\\omega)=2\\sin(\\omega)/\\omega$. Seja $$w(t)=p(3t-6).$$',
  parts:['Escreva $w(t)$ na forma $p(at-b)$ e identifique $a$ e $b$.',
         'Aplique a propriedade de mudança de escala e depois a de deslocamento no tempo para obter $W(j\\omega)$ sem integrar.',
         'Confira $W(0)$ com a área de $w(t)$.'],
  sol:'<b>Dados.</b> Um pulso retangular e uma combinação de mudança de escala e deslocamento dele.<br>'
     +'<b>Pedido.</b> $W(j\\omega)$, apenas por propriedades.<br>'
     +'<b>Método.</b> Escreva o argumento como $p(a(t-t_0))$, aplique primeiro a mudança de escala e depois o deslocamento — a ordem em que as operações foram aplicadas para construir $w$ a partir de $p$.<br>'
     +'<b>Solução — parte (a).</b> $w(t)=p(3t-6)=p\\bigl(3(t-2)\\bigr)$, logo $a=3$ e $t_0=2$.<br>'
     +'<b>Solução — parte (b).</b> Primeiro a mudança de escala: $q(t)=p(3t)\\leftrightarrow\\dfrac{1}{3}P(j\\omega/3)=\\dfrac{1}{3}\\cdot\\dfrac{2\\sin(\\omega/3)}{\\omega/3}=\\dfrac{2\\sin(\\omega/3)}{\\omega}$. Depois o deslocamento de $t_0=2$: $w(t)=q(t-2)\\leftrightarrow e^{-j2\\omega}Q(j\\omega)$, logo$$W(j\\omega)=\\frac{2\\sin(\\omega/3)}{\\omega}\\,e^{-j2\\omega}.$$'
     +'<b>Verificação.</b> $w(t)$ é não nulo onde $|3t-6|<1$, isto é, $\\tfrac53<t<\\tfrac73$: um pulso de largura $\\tfrac23$ e altura $1$, logo sua área é $\\tfrac23$. Pela fórmula, $W(0)=\\lim_{\\omega\\to0}\\dfrac{2\\sin(\\omega/3)}{\\omega}=\\dfrac{2}{3}$, usando $\\sin(\\omega/3)\\to\\omega/3$. Os valores coincidem, por um caminho que não usou nenhuma das duas propriedades.',
  err:'Inverter a ordem, deslocando $p(t)$ de $6$ antes de mudar a escala por $3$, o que faz $p(3t-6)$ ser lido como $p(3(t-6))=p(3t-18)$ — o sinal errado, centrado em $t=6$ em vez de $t=2$.',
  teach:'Peça que o suporte de $w(t)$ seja obtido diretamente de $|3t-6|<1$, como verificação independente do intervalo antes de confiar nas propriedades. Isso ocupa uma linha e não exige propriedade alguma.' },

{ id:'D5-12', module:'M5', type:'ft-dual', src:'MT2 Q3',
  stem:'Seja $x(t)=\\dfrac{\\sin(\\pi t)}{\\pi t}$, cuja transformada é $X(j\\omega)=1$ em $|\\omega|<\\pi$ e $0$ nos demais pontos. Seja $$z(t)=e^{j3t}x(t).$$',
  figure:()=>{const a=P.Axes({w:1080,h:260,xr:[-6,6],yr:[-0.3,1.5],xlabel:'\\omega\\;(\\text{rad/s})',xpi:Math.PI/2,ylabel:'X(j\\omega)',
      pad:{l:56,r:28,t:32,b:36},ystep:1});
    a.poly([[-6,0],[-Math.PI,0],[-Math.PI,1],[Math.PI,1],[Math.PI,0],[6,0]],{color:C.in}); return a.svg();},
  parts:['Enuncie a propriedade de deslocamento na frequência na forma usada aqui, indicando o que é fixo e o que está sendo multiplicado.',
         'Aplique-a para obter $Z(j\\omega)$ e esboce-a, dando numericamente as bordas da banda.',
         'Confira $z(0)$ com $x(0)$ e, de novo, com $\\dfrac{1}{2\\pi}\\displaystyle\\int Z(j\\omega)\\,\\d\\omega$.'],
  sol:'<b>Dados.</b> Um sinal passa-baixas ideal, multiplicado no tempo por uma exponencial complexa.<br>'
     +'<b>Pedido.</b> $Z(j\\omega)$, sem recalcular a integral.<br>'
     +'<b>Método.</b> A propriedade de deslocamento na frequência é $e^{j\\omega_0t}x(t)\\leftrightarrow X\\bigl(j(\\omega-\\omega_0)\\bigr)$; aqui $\\omega_0=3$ é uma frequência fixa, e é $x(t)$, e não $X(j\\omega)$, que está sendo multiplicado.<br>'
     +'<b>Solução — partes (a) e (b).</b>$$Z(j\\omega)=X\\bigl(j(\\omega-3)\\bigr)=\\begin{cases}1,&|\\omega-3|<\\pi,\\\\0,&\\text{caso contrário,}\\end{cases}$$uma banda de largura $2\\pi$ que vai de $3-\\pi=-0.1416$ a $3+\\pi=6.2832$. Como o deslocamento é menor que $\\pi$, a banda agora passa um pouco de $\\omega=0$ e entra nas frequências negativas.<br>'
     +'<b>Verificação.</b> $z(0)=e^{0}x(0)=x(0)$, e $x(0)=\\lim_{t\\to0}\\sin(\\pi t)/(\\pi t)=1$. De forma independente, $\\dfrac{1}{2\\pi}\\displaystyle\\int Z(j\\omega)\\,\\d\\omega=\\dfrac{1}{2\\pi}\\cdot2\\pi\\cdot1=1$, usando apenas a largura e a altura da banda deslocada. Os dois dão $1$, e nenhum usou o outro.',
  figSol:()=>{const a=P.Axes({w:1080,h:260,xr:[-3,9],yr:[-0.3,1.5],xlabel:'\\omega\\;(\\text{rad/s})',ylabel:'Z(j\\omega)',
      pad:{l:56,r:28,t:32,b:36},xstep:1,ystep:1});
    a.poly([[-3,0],[3-Math.PI,0],[3-Math.PI,1],[3+Math.PI,1],[3+Math.PI,0],[9,0]],{color:C.out});
    a.vline(0,{color:C.muted}); return a.svg();},
  err:'Escrever $Z(j\\omega)=X(j\\omega)-3$, deslocando o <em>rótulo do eixo</em> de frequência em vez do argumento de $X$, o que não é transformada de coisa alguma e não responde à questão.',
  teach:'Calcule explicitamente as bordas da banda, $3\\pm\\pi$. A borda esquerda fica abaixo de zero, logo colocar a banda inteira no eixo das frequências positivas está incorreto.' },

{ id:'D5-13', module:'M5', type:'ft-parseval', src:'MT2 Q3',
  stem:'Seja $x(t)=3e^{-2t}u(t)$.',
  parts:['Calcule a energia total diretamente no domínio do tempo.',
         'Calcule-a de novo a partir de $X(j\\omega)$, usando a relação de Parseval.'],
  sol:'<b>Dados.</b> Uma exponencial decrescente causal, de amplitude $3$.<br>'
     +'<b>Pedido.</b> Sua energia, calculada duas vezes.<br>'
     +'<b>Método.</b> Domínio do tempo: $E=\\int|x(t)|^{2}\\,\\d t$. Domínio da frequência: Parseval, $\\int|x(t)|^{2}\\,\\d t=\\dfrac{1}{2\\pi}\\int|X(j\\omega)|^{2}\\,\\d\\omega$.<br>'
     +'<b>Solução — parte (a).</b>$$E=\\int_{0}^{\\infty}9e^{-4t}\\,\\d t=\\frac94=2.25\\;\\text{J}.$$'
     +'<b>Solução — parte (b).</b> $X(j\\omega)=\\dfrac{3}{2+j\\omega}$, logo $|X(j\\omega)|^{2}=\\dfrac{9}{4+\\omega^{2}}$, e$$E=\\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}\\frac{9}{4+\\omega^{2}}\\,\\d\\omega=\\frac{9}{2\\pi}\\cdot\\frac{\\pi}{2}=\\frac94=2.25\\;\\text{J},$$usando $\\int_{-\\infty}^{\\infty}\\d\\omega/(a^{2}+\\omega^{2})=\\pi/a$ com $a=2$.<br>'
     +'<b>Verificação.</b> Os dois caminhos concordam em $2.25$ J. Ambos são positivos e reais, como uma energia deve ser. Aqui a integral no tempo foi a mais curta das duas; Parseval tem mais valor quando um sinal é dado pelo seu espectro e o caminho pelo tempo não está disponível.',
  err:'Omitir o fator $1/2\\pi$ no lado da frequência, obtendo $E=9\\pi/2\\approx14.14$ J, que difere da resposta no domínio do tempo por um fator $2\\pi$.',
  teach:'Antes de calcular, compare os integrandos no domínio do tempo e no domínio da frequência. Use o domínio que dá a integral mais simples.' },

{ id:'D5-14', module:'M5', type:'ft-parseval', src:'MT2 Q3',
  stem:'Seja $y(t)=e^{-4|t|}$, cuja transformada é $Y(j\\omega)=\\dfrac{8}{16+\\omega^{2}}$.',
  parts:['Calcule a energia total de $y(t)$ no domínio do tempo.',
         'Use a relação de Parseval para calcular $\\displaystyle\\int_{-\\infty}^{\\infty}\\frac{\\d\\omega}{\\left(16+\\omega^{2}\\right)^{2}}$.'],
  sol:'<b>Dados.</b> Uma exponencial bilateral e sua transformada.<br>'
     +'<b>Pedido.</b> Sua energia e, depois, uma integral definida que Parseval entrega de graça.<br>'
     +'<b>Método.</b> Calcule a energia onde é fácil — no tempo — e depois leia Parseval ao contrário para calcular a integral na frequência.<br>'
     +'<b>Solução — parte (a).</b>$$E=\\int_{-\\infty}^{\\infty}e^{-8|t|}\\,\\d t=2\\int_{0}^{\\infty}e^{-8t}\\,\\d t=2\\cdot\\frac18=\\frac14\\;\\text{J}.$$'
     +'<b>Solução — parte (b).</b> Parseval dá$$\\frac14=\\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}\\frac{64}{\\left(16+\\omega^{2}\\right)^{2}}\\,\\d\\omega,$$logo$$\\int_{-\\infty}^{\\infty}\\frac{\\d\\omega}{\\left(16+\\omega^{2}\\right)^{2}}=\\frac{2\\pi}{4\\cdot64}=\\frac{\\pi}{128}.$$'
     +'<b>Verificação.</b> O resultado geral $\\displaystyle\\int\\d\\omega/(a^{2}+\\omega^{2})^{2}=\\pi/(2a^{3})$ dá $\\pi/(2\\cdot64)=\\pi/128$ em $a=4$, o que confere sem recorrer à energia calculada na parte (a). O valor é positivo e, como $(16+\\omega^{2})^{2}\\ge(16+\\omega^{2})\\cdot16$ para $\\omega$ perto de $0$, é menor que $\\tfrac{1}{16}\\int\\d\\omega/(16+\\omega^{2})=\\pi/64$, e $\\pi/128<\\pi/64$, como deve ser.',
  err:'Dividir por $16$ em vez de $64=8^{2}$ ao isolar a integral, obtendo $\\pi/32$ — o numerador de $Y$ deve ser elevado ao quadrado antes de sair da integral.',
  teach:'Coloque esta questão ao lado da D5-13: lá, Parseval confirmou um número já conhecido; aqui, calcula uma integral que, de outro modo, exigiria uma fórmula de redução. Vale praticar os dois sentidos lado a lado.' },

{ id:'D5-15', module:'M5', type:'ft-parseval',
  stem:'Um sinal tem $X(j\\omega)=5$ para $|\\omega|<4$ e $0$ nos demais pontos.',
  figure:()=>{const a=P.Axes({w:1080,h:250,xr:[-6.4,6.4],yr:[-1,6.5],xlabel:'\\omega\\;(\\text{rad/s})',ylabel:'X(j\\omega)',
      pad:{l:54,r:28,t:32,b:36},xstep:1,ystep:2});
    a.poly([[-6.4,0],[-4,0],[-4,5],[4,5],[4,0],[6.4,0]],{color:C.in}); return a.svg();},
  parts:['Calcule a energia total de $x(t)$ usando Parseval.',
         'Determine $x(t)$ pelo par passa-baixas ideal e confira $x(0)$ com $\\dfrac{1}{2\\pi}\\displaystyle\\int X(j\\omega)\\,\\d\\omega$.',
         'Determine a fração da energia total que está em $|\\omega|<2$.'],
  sol:'<b>Dados.</b> Um espectro passa-baixas ideal, de altura $5$ e corte em $4$.<br>'
     +'<b>Pedido.</b> A energia total, o sinal e a fração da energia em uma banda mais estreita.<br>'
     +'<b>Método.</b> Parseval para a energia total; a equação de síntese para $x(t)$; e, como $|X(j\\omega)|^{2}$ é constante ao longo da banda, a energia em qualquer sub-banda é proporcional apenas à sua largura.<br>'
     +'<b>Solução — parte (a).</b>$$E=\\frac{1}{2\\pi}\\int_{-4}^{4}25\\,\\d\\omega=\\frac{25\\cdot8}{2\\pi}=\\frac{100}{\\pi}=31.831\\;\\text{J}.$$'
     +'<b>Solução — parte (b).</b>$$x(t)=\\frac{1}{2\\pi}\\int_{-4}^{4}5e^{j\\omega t}\\,\\d\\omega=\\frac{5\\sin(4t)}{\\pi t}.$$Tomando o limite, $x(0)=\\dfrac{5\\cdot4}{\\pi}=\\dfrac{20}{\\pi}=6.366$ e, diretamente, $\\dfrac{1}{2\\pi}\\displaystyle\\int_{-4}^{4}5\\,\\d\\omega=\\dfrac{40}{2\\pi}=\\dfrac{20}{\\pi}$. Os valores coincidem.<br>'
     +'<b>Solução — parte (c).</b> $|X(j\\omega)|^{2}=25$ é a mesma constante em toda a banda $|\\omega|<4$, logo a densidade de energia na frequência é uniforme ali, e a fração da energia em $|\\omega|<2$ é simplesmente a razão entre as larguras, $4/8=0.5$: exatamente metade.<br>'
     +'<b>Verificação.</b> Como a densidade é uniforme, essa fração não exigiu uma nova integral — ela é lida apenas nas larguras. Multiplicando de volta, metade de $100/\\pi$ é $50/\\pi=15.915$ J, e $\\dfrac{1}{2\\pi}\\int_{-2}^{2}25\\,\\d\\omega=\\dfrac{100}{2\\pi}=\\dfrac{50}{\\pi}$, o que confirma o atalho pela integral que ele substituiu.',
  figSol:()=>pair(
    (()=>{const a=P.Axes({w:520,h:250,xr:[-2.4,2.4],yr:[-2,7],xlabel:'t\\;(\\text{s})',ylabel:'x(t)',
      pad:{l:52,r:24,t:32,b:36},xstep:1,ystep:2});
      a.curve(t=>Math.abs(t)<1e-9?20/Math.PI:5*Math.sin(4*t)/(Math.PI*t),{color:C.in,n:1600});
      return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:250,xr:[-6.4,6.4],yr:[-1,6.5],xlabel:'\\omega\\;(\\text{rad/s})',ylabel:'X(j\\omega)',
      pad:{l:54,r:24,t:32,b:36},xstep:1,ystep:2});
      a.area(w=>Math.abs(w)<2?5:0,-6.4,6.4,{color:'rgba(74,122,70,.16)'});
      a.poly([[-6.4,0],[-4,0],[-4,5],[4,5],[4,0],[6.4,0]],{color:C.in});
      a.span(-2,2,5.5,'',{color:C.coral});
      a.note(2.4,5.9,'\\text{metade da energia}',{tex:true,fs:13,color:C.coral});
      return a.svg();})()),
  err:'Calcular a fração da parte (c) como a razão entre os quadrados das <em>alturas</em> e as larguras juntas, ou tentar uma nova integral em $|\\omega|<2$ em vez de notar que a densidade é plana e que a razão entre as larguras já dá a resposta.',
  teach:'A parte (c) é o objetivo da questão: reconhecer uma densidade de energia uniforme transforma uma integral em uma razão. Peça que a regra geral — uma fração $W_1/W$ da largura de uma banda ideal contém essa mesma fração de sua energia — seja enunciada uma vez, em palavras.' },

{ id:'D5-16', module:'M5', type:'ft-parseval',
  stem:'Sejam $x_1(t)=2e^{-3t}u(t)$ e $x_2(t)=2e^{3t}u(-t)=x_1(-t)$.',
  parts:['Calcule $E_1$, a energia de $x_1(t)$, no domínio do tempo.',
         'Determine $X_2(j\\omega)$ usando a propriedade de reflexão no tempo e diga o que isso implica sobre $|X_2(j\\omega)|$ em comparação com $|X_1(j\\omega)|$.',
         'Dê $E_2$ sem uma nova integral na frequência e depois confirme-a diretamente no domínio do tempo.'],
  sol:'<b>Dados.</b> Uma exponencial decrescente causal e sua reflexão no tempo.<br>'
     +'<b>Pedido.</b> As duas energias, usando Parseval para mostrar que uma não exige trabalho novo depois que a outra é conhecida.<br>'
     +'<b>Método.</b> Reflexão no tempo: $x(-t)\\leftrightarrow X(-j\\omega)$. Parseval depende apenas de $|X(j\\omega)|^{2}$, e $|X(-j\\omega)|=|X(j\\omega)|$ sempre que $X(-j\\omega)$ for a reflexão de $X(j\\omega)$ em torno de $\\omega=0$.<br>'
     +'<b>Solução — parte (a).</b>$$E_1=\\int_{0}^{\\infty}4e^{-6t}\\,\\d t=\\frac46=\\frac23\\;\\text{J}.$$'
     +'<b>Solução — parte (b).</b> $X_1(j\\omega)=\\dfrac{2}{3+j\\omega}$, logo, pela reflexão no tempo, $X_2(j\\omega)=X_1(-j\\omega)=\\dfrac{2}{3-j\\omega}$. Então $|X_2(j\\omega)|=\\dfrac{2}{\\sqrt{9+\\omega^{2}}}=|X_1(j\\omega)|$ em todo $\\omega$: refletir um sinal no tempo reflete seu espectro, mas não altera a magnitude do espectro.<br>'
     +'<b>Solução — parte (c).</b> Como $|X_2|=|X_1|$ em toda parte, Parseval dá a mesma integral para os dois:$$E_2=\\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}|X_2(j\\omega)|^{2}\\,\\d\\omega=\\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}|X_1(j\\omega)|^{2}\\,\\d\\omega=E_1=\\frac23\\;\\text{J},$$sem calcular nenhuma integral nova.<br>'
     +'<b>Verificação.</b> Diretamente, $\\displaystyle\\int_{-\\infty}^{0}4e^{6t}\\,\\d t=\\frac46=\\frac23$, o mesmo número, por um caminho que usou apenas a definição de $x_2$ no domínio do tempo e nunca mencionou $X_1$ nem $X_2$.',
  err:'Supor que a reflexão no tempo mantém a energia como um fato geral sobre todos os sinais, em vez de deduzi-lo aqui de $|X(-j\\omega)|=|X(j\\omega)|$. A propriedade que realmente faz o trabalho é $\\int|x(-t)|^{2}\\,\\d t=\\int|x(\\tau)|^{2}\\,\\d\\tau$ após a substituição $\\tau=-t$, e vale a pena nomeá-la, não apenas afirmá-la.',
  teach:'O ponto que vale explicitar: a energia é invariante sob reflexão no tempo para <em>todo</em> sinal, por uma mudança de variável de uma linha na integral no domínio do tempo, e esta questão mostra o mesmo fato aparecendo, de modo menos direto, pelo domínio da frequência.' },

{ id:'D5-17', module:'M5', type:'ft-mod', src:'MT2 Q4',
  stem:'Um sinal tem $X(j\\omega)=1$ para $|\\omega|<5$ e $0$ nos demais pontos. Ele é modulado por uma portadora: $$z(t)=x(t)\\cos(20t).$$',
  figure:()=>{const a=P.Axes({w:1080,h:250,xr:[-9,9],yr:[-0.3,1.5],xlabel:'\\omega\\;(\\text{rad/s})',ylabel:'X(j\\omega)',
      pad:{l:54,r:28,t:32,b:36},xstep:2,ystep:1});
    a.poly([[-9,0],[-5,0],[-5,1],[5,1],[5,0],[9,0]],{color:C.in}); return a.svg();},
  parts:['Dê $Z(j\\omega)$.',
         'Esboce $Z(j\\omega)$, mostrando a cópia nas frequências negativas.',
         'Enuncie a condição geral de não sobreposição para a frequência da portadora e verifique que ela vale aqui.'],
  sol:'<b>Dados.</b> Um sinal passa-baixas ideal, com largura de banda $5$, modulado por $\\cos(20t)$.<br>'
     +'<b>Pedido.</b> O espectro do produto.<br>'
     +'<b>Método.</b> Multiplicar por uma portadora cossenoidal produz duas cópias de $X$ com metade da altura, uma centrada em $+\\omega_c$ e outra em $-\\omega_c$.<br>'
     +'<b>Solução — partes (a) e (b).</b>$$Z(j\\omega)=\\tfrac12X\\bigl(j(\\omega-20)\\bigr)+\\tfrac12X\\bigl(j(\\omega+20)\\bigr),$$dois retângulos de altura $\\tfrac12$, cada um com $10$ rad/s de largura: um em $15<\\omega<25$ e outro em $-25<\\omega<-15$.<br>'
     +'<b>Solução — parte (c).</b> As cópias ficam separadas enquanto a frequência da portadora for maior que a largura de banda do sinal, $\\omega_c>W$. Aqui $\\omega_c=20$ e $W=5$, e $20>5$ com folga: as bordas mais próximas das duas bandas ficam em $\\omega=15$ e $\\omega=-15$, a $30$ rad/s inteiros uma da outra.<br>'
     +'<b>Verificação.</b> $Z(0)=0$, pois nenhuma das cópias alcança a origem — o que é coerente com $z(t)$ ser uma oscilação pura de média nula. A largura de cada cópia, $10$ rad/s, é igual à largura total de $X$, como um deslocamento puro deve manter.',
  figSol:()=>{const a=P.Axes({w:1080,h:280,xr:[-28,28],yr:[-0.15,0.85],xlabel:'\\omega\\;(\\text{rad/s})',ylabel:'Z(j\\omega)',
      pad:{l:56,r:28,t:32,b:38},xstep:5,ystep:0.25});
    a.poly([[-28,0],[-25,0],[-25,0.5],[-15,0.5],[-15,0],[15,0],[15,0.5],[25,0.5],[25,0],[28,0]],{color:C.out});
    return a.svg();},
  err:'Colocar as duas cópias em $\\pm20$ com altura $1$ em vez de $\\tfrac12$, e tratar a modulação como um deslocamento do espectro inteiro em vez de uma duplicação dele.',
  teach:'Peça que o intervalo entre as duas bandas seja escrito como fórmula, $2(\\omega_c-W)$, antes de ser calculado como número. Um aluno que só consegue obtê-lo lendo o esboço não ligou a figura de volta à condição de não sobreposição.' },

{ id:'D5-18', module:'M5', type:'ft-mod', src:'MT2 Q4',
  stem:'Um sinal em banda base tem $X(j\\omega)=1$ para $|\\omega|<3$ e $0$ nos demais pontos. Ele passa pela cadeia $$x(t)\\;\\xrightarrow{\\ \\times\\cos(10t)\\ }\\;z(t)\\;\\xrightarrow{\\ \\times\\cos(10t)\\ }\\;w(t)\\;\\xrightarrow{\\ H(j\\omega)\\ }\\;y(t),$$em que o último estágio é um filtro passa-baixas ideal, $H(j\\omega)=2$ para $|\\omega|<5$ e $0$ nos demais pontos.',
  figure:()=>{const a=P.Axes({w:1080,h:250,xr:[-6,6],yr:[-0.3,1.5],xlabel:'\\omega\\;(\\text{rad/s})',ylabel:'X(j\\omega)',
      pad:{l:54,r:28,t:32,b:36},xstep:1,ystep:1});
    a.poly([[-6,0],[-3,0],[-3,1],[3,1],[3,0],[6,0]],{color:C.in}); return a.svg();},
  parts:['Dê $Z(j\\omega)$, o espectro após a primeira multiplicação, e suas duas bandas.',
         'Dê $W(j\\omega)$, o espectro após a segunda multiplicação, antes do filtro.',
         'Dê $Y(j\\omega)$ após o filtro e confirme que ele reproduz $X(j\\omega)$ exatamente.'],
  sol:'<b>Dados.</b> Um sinal em banda base, uma portadora em $10$ rad/s aplicada duas vezes e um filtro passa-baixas ideal.<br>'
     +'<b>Pedido.</b> O espectro em cada estágio da cadeia.<br>'
     +'<b>Método.</b> Aplique a regra da modulação uma vez a cada multiplicação, acompanhando todas as bandas que ela produz, e depois aplique o filtro como multiplicação por $0$ ou pelo seu ganho na banda de passagem.<br>'
     +'<b>Solução — parte (a).</b>$$Z(j\\omega)=\\tfrac12X\\bigl(j(\\omega-10)\\bigr)+\\tfrac12X\\bigl(j(\\omega+10)\\bigr),$$duas bandas de altura $\\tfrac12$: $7<\\omega<13$ e $-13<\\omega<-7$.<br>'
     +'<b>Solução — parte (b).</b> Multiplicar $z(t)$ por $\\cos(10t)$ uma segunda vez desloca cada uma das duas bandas de $Z$ para a esquerda e para a direita em $10$. A banda $7<\\Omega<13$ produz $17<\\omega<23$ e $-3<\\omega<3$; a banda $-13<\\Omega<-7$ produz $-3<\\omega<3$ e $-23<\\omega<-17$. Em torno da origem, as duas contribuições caem no mesmo intervalo e se somam:$$W(j\\omega)=\\begin{cases}0.5,&|\\omega|<3,\\\\0.25,&17<|\\omega|<23,\\\\0,&\\text{caso contrário.}\\end{cases}$$'
     +'<b>Solução — parte (c).</b> O filtro deixa passar $|\\omega|<5$ com ganho $2$ e remove tudo além disso. A banda $17<|\\omega|<23$ está inteiramente fora da banda de passagem e é removida; a banda $|\\omega|<3$ está inteiramente dentro dela e é multiplicada por $2$:$$Y(j\\omega)=2\\times0.5=1\\quad\\text{para }|\\omega|<3,\\qquad Y(j\\omega)=0\\text{ caso contrário,}$$que é exatamente $X(j\\omega)$.<br>'
     +'<b>Verificação.</b> Cada multiplicação por um cosseno de amplitude unitária contribui com um fator $\\tfrac12$ para a banda que volta à origem, logo as duas multiplicações juntas contribuem com $\\tfrac12\\times\\tfrac12\\cdot(\\text{sobreposição de }2)=\\tfrac12$ no total — o que confere com o $0.5$ obtido diretamente na parte (b) — e o ganho $2$ do filtro foi escolhido exatamente para desfazer esse fator. Recuperar $X$ exatamente não é, portanto, coincidência dos números escolhidos; é o ganho $2$ cancelando o $\\tfrac12$ que as duas multiplicações necessariamente custam.',
  figSol:()=>trio(
    (()=>{const a=P.Axes({w:350,h:230,xr:[-26,26],yr:[-0.1,0.65],xlabel:'\\omega',ylabel:'Z(j\\omega)',
      pad:{l:46,r:16,t:28,b:32},xstep:10,ystep:0.25});
      a.poly([[-26,0],[-13,0],[-13,0.5],[-7,0.5],[-7,0],[7,0],[7,0.5],[13,0.5],[13,0],[26,0]],{color:C.mid}); return a.svg();})(),
    (()=>{const a=P.Axes({w:350,h:230,xr:[-26,26],yr:[-0.1,0.65],xlabel:'\\omega',ylabel:'W(j\\omega)',
      pad:{l:46,r:16,t:28,b:32},xstep:10,ystep:0.25});
      a.poly([[-26,0],[-23,0],[-23,0.25],[-17,0.25],[-17,0],[-3,0],[-3,0.5],[3,0.5],[3,0],[17,0],[17,0.25],[23,0.25],[23,0],[26,0]],{color:C.h}); return a.svg();})(),
    (()=>{const a=P.Axes({w:350,h:230,xr:[-26,26],yr:[-0.1,1.25],xlabel:'\\omega',ylabel:'Y(j\\omega)',
      pad:{l:46,r:16,t:28,b:32},xstep:10,ystep:0.5});
      a.poly([[-26,0],[-3,0],[-3,1],[3,1],[3,0],[26,0]],{color:C.out}); return a.svg();})()),
  err:'Aplicar o filtro a $Z(j\\omega)$ em vez de $W(j\\omega)$, pulando inteiramente a segunda multiplicação. O filtro é o último estágio da cadeia, e não um substituto da segunda multiplicação do receptor.',
  teach:'Leia os três painéis da solução da esquerda para a direita. Em cada estágio, identifique quais bandas entram no estágio seguinte e quais bandas o filtro remove.' },

{ id:'D5-19', module:'M5', type:'ft-mod',
  stem:'Um sinal tem $X(j\\omega)=3$ para $|\\omega|<6$ e $0$ nos demais pontos. Ele passa por um filtro passa-baixas ideal, $H(j\\omega)=1$ para $|\\omega|<2$ e $0$ nos demais pontos.',
  figure:()=>pair(
    (()=>{const a=P.Axes({w:520,h:230,xr:[-8,8],yr:[-0.5,3.8],xlabel:'\\omega\\;(\\text{rad/s})',ylabel:'X(j\\omega)',
      pad:{l:50,r:22,t:28,b:34},xstep:2,ystep:1});
      a.poly([[-8,0],[-6,0],[-6,3],[6,3],[6,0],[8,0]],{color:C.in}); return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:230,xr:[-8,8],yr:[-0.3,1.5],xlabel:'\\omega\\;(\\text{rad/s})',ylabel:'H(j\\omega)',
      pad:{l:50,r:22,t:28,b:34},xstep:2,ystep:1});
      a.poly([[-8,0],[-2,0],[-2,1],[2,1],[2,0],[8,0]],{color:C.h}); return a.svg();})()),
  parts:['Dê $Y(j\\omega)=X(j\\omega)H(j\\omega)$ e esboce-a ao lado de $X(j\\omega)$.',
         'Determine $x(t)$ e $y(t)$ em forma fechada.',
         'Compare $y(0)$ com $x(0)$ e relacione a razão com as duas larguras de banda.'],
  sol:'<b>Dados.</b> Uma banda ideal de altura $3$, cortada por um filtro passa-baixas ideal de corte mais estreito.<br>'
     +'<b>Pedido.</b> O espectro de saída, os dois sinais e o que o filtro fez com o valor de pico.<br>'
     +'<b>Método.</b> Multiplique os dois espectros frequência a frequência e depois inverta cada um com o par passa-baixas ideal.<br>'
     +'<b>Solução — parte (a).</b> Onde $H=0$, o produto é $0$ qualquer que seja $X$; onde $H=1$, o produto é igual a $X$:$$Y(j\\omega)=\\begin{cases}3,&|\\omega|<2,\\\\0,&|\\omega|>2.\\end{cases}$$'
     +'<b>Solução — parte (b).</b>$$x(t)=\\frac{1}{2\\pi}\\int_{-6}^{6}3e^{j\\omega t}\\,\\d\\omega=\\frac{3\\sin(6t)}{\\pi t},\\qquad y(t)=\\frac{1}{2\\pi}\\int_{-2}^{2}3e^{j\\omega t}\\,\\d\\omega=\\frac{3\\sin(2t)}{\\pi t}.$$'
     +'<b>Solução — parte (c).</b> Tomando os limites, $x(0)=\\dfrac{18}{\\pi}=5.730$ e $y(0)=\\dfrac{6}{\\pi}=1.910$, uma razão $y(0)/x(0)=1/3$. As duas larguras de banda são $6$ e $2$, na mesma razão $2/6=1/3$: o filtro reduziu o pico exatamente na proporção em que reduziu a largura de banda, porque a altura do espectro, $3$, nunca mudou.<br>'
     +'<b>Verificação.</b> $y(0)=\\dfrac{1}{2\\pi}\\displaystyle\\int Y\\,\\d\\omega=\\dfrac{1}{2\\pi}\\cdot3\\cdot4=\\dfrac{6}{\\pi}$, o que confere com a forma fechada diretamente e independentemente de $x(0)$.',
  figSol:()=>pair(
    (()=>{const a=P.Axes({w:520,h:250,xr:[-8,8],yr:[-0.5,3.8],xlabel:'\\omega\\;(\\text{rad/s})',ylabel:'Y(j\\omega)',
      pad:{l:50,r:22,t:28,b:36},xstep:2,ystep:1});
      a.poly([[-8,0],[-2,0],[-2,3],[2,3],[2,0],[8,0]],{color:C.out}); return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:250,xr:[-2.4,2.4],yr:[-2.6,7],xlabel:'t\\;(\\text{s})',ylabel:'x(t),\\;y(t)',
      pad:{l:52,r:22,t:28,b:36},xstep:1,ystep:2});
      a.curve(t=>Math.abs(t)<1e-9?18/Math.PI:3*Math.sin(6*t)/(Math.PI*t),{color:C.in,width:1.6,dash:'5 5',n:1600});
      a.curve(t=>Math.abs(t)<1e-9?6/Math.PI:3*Math.sin(2*t)/(Math.PI*t),{color:C.out,n:1600});
      return a.svg();})()),
  err:'Informar $Y(j\\omega)=3$ para $|\\omega|<6$ ignora o corte do filtro. A saída é zero onde quer que a resposta do filtro ideal seja zero, mesmo que o espectro de entrada seja não nulo ali.',
  teach:'A parte (c) é a que merece atenção: o filtro mudou a largura de banda e o pico pelo mesmo fator, porque não mexeu na altura. Pergunte o que mudaria se o ganho de $H$ na banda de passagem fosse $2$ em vez de $1$.' },

{ id:'D5-20', module:'M5', type:'ft-mod', src:'MT2 Q4',
  stem:'Dois sinais em banda base, cada um com $X_1(j\\omega)=X_2(j\\omega)=1$ para $|\\omega|<2$, são enviados em um mesmo canal por duas portadoras: $$s(t)=x_1(t)\\cos(10t)+x_2(t)\\cos(20t).$$Um receptor recupera $x_2(t)$ multiplicando $s(t)$ por $\\cos(20t)$ e depois aplicando um filtro passa-baixas ideal, $H(j\\omega)=2$ para $|\\omega|<2$ e $0$ nos demais pontos.',
  figure:()=>{const a=P.Axes({w:1080,h:270,xr:[-26,26],yr:[-0.1,0.65],xlabel:'\\omega\\;(\\text{rad/s})',ylabel:'S(j\\omega)',
      pad:{l:56,r:28,t:32,b:38},xstep:5,ystep:0.25});
    a.poly([[-26,0],[-22,0],[-22,0.5],[-18,0.5],[-18,0],[-12,0],[-12,0.5],[-8,0.5],[-8,0],
             [8,0],[8,0.5],[12,0.5],[12,0],[18,0],[18,0.5],[22,0.5],[22,0],[26,0]],{color:C.in});
    return a.svg();},
  parts:['Dê $S(j\\omega)$, indicando o centro e a altura de todas as quatro bandas.',
         'Após multiplicar por $\\cos(20t)$ uma segunda vez, dê a parte do espectro resultante que está em $|\\omega|<2$ e diga de qual sinal em banda base ela veio.',
         'Aplique o filtro e confirme que a saída é exatamente igual a $X_2(j\\omega)$. Indique a banda remanescente mais próxima e a que distância ela está da frequência de corte do filtro.'],
  sol:'<b>Dados.</b> Dois canais que compartilham um mesmo fio por divisão em frequência: portadoras em $10$ e $20$ rad/s, cada sinal em banda base com meia largura $2$.<br>'
     +'<b>Pedido.</b> O espectro após a transmissão, após a segunda multiplicação do receptor e após seu filtro — e uma margem que mostre que a separação não é apertada.<br>'
     +'<b>Método.</b> Aplique a regra da modulação a cada portadora separadamente e some, pois a transformada é linear; depois repita a regra na soma para a segunda multiplicação; depois aplique o filtro como uma porta.<br>'
     +'<b>Solução — parte (a).</b>$$S(j\\omega)=\\tfrac12X_1\\bigl(j(\\omega-10)\\bigr)+\\tfrac12X_1\\bigl(j(\\omega+10)\\bigr)+\\tfrac12X_2\\bigl(j(\\omega-20)\\bigr)+\\tfrac12X_2\\bigl(j(\\omega+20)\\bigr),$$quatro bandas de altura $\\tfrac12$ e meia largura $2$, centradas em $\\omega=10,-10,20,-20$.<br>'
     +'<b>Solução — parte (b).</b> Multiplicar $S$ por $\\cos(20t)$ desloca cada uma das quatro bandas para a esquerda e para a direita em $20$. Só as bandas já centradas em $\\pm20$ podem cair dentro de $|\\omega|<2$: a de $+20$ deslocada $20$ para a esquerda e a de $-20$ deslocada $20$ para a direita, ambas caindo em $|\\omega|<2$ e se somando, cada uma contribuindo com altura $\\tfrac12\\times\\tfrac12=\\tfrac14$:$$\\text{espectro em }|\\omega|<2:\\quad\\tfrac14+\\tfrac14=\\tfrac12,$$a forma de $X_2(j\\omega)$ com metade da altura original. As bandas originalmente em $\\pm10$ vão para $\\pm10\\pm20$, isto é, $\\pm30$ e $\\mp10$ — nenhuma delas cai perto da origem, logo $x_1$ não contribui com nada ali.<br>'
     +'<b>Solução — parte (c).</b> O filtro deixa passar $|\\omega|<2$ com ganho $2$: $2\\times\\tfrac12=1$, logo a saída é $1$ em $|\\omega|<2$, exatamente $X_2(j\\omega)$. A banda mais próxima que o filtro teve de rejeitar fica em $\\omega=\\pm(20-20+10)=\\pm10$ — vinda da contribuição deslocada de $x_1$ — a $10-2=8$ rad/s inteiros além da frequência de corte.<br>'
     +'<b>Verificação.</b> A margem obtida na parte (c) não depende da forma exata suposta para o filtro: mesmo um filtro cuja borda da banda de passagem não seja perfeitamente abrupta tem $8$ rad/s de banda de transição disponíveis antes de admitir qualquer parte de $x_1$, e é isso que torna o espaçamento de $10$ rad/s entre portadoras, para um sinal de meia largura $2$, um projeto seguro, e não apertado.',
  figSol:()=>{const a=P.Axes({w:1080,h:270,xr:[-14,14],yr:[-0.3,1.4],xlabel:'\\omega\\;(\\text{rad/s})',ylabel:'Y(j\\omega)',
      pad:{l:56,r:28,t:32,b:38},xstep:2,ystep:0.5});
    a.poly([[-14,0],[-2,0],[-2,1],[2,1],[2,0],[14,0]],{color:C.out});
    return a.svg();},
  err:'Multiplicar por $\\cos(20t)$ e afirmar que a banda em $+10$ também cai dentro de $|\\omega|<2$, deslocando-a uma única vez em vez de acompanhar os deslocamentos de $+20$ e de $-20$ de cada uma das quatro bandas de $S$.',
  teach:'Esta é a questão que mostra por que o receptor multiplica pela <em>mesma</em> portadora que o transmissor usou para o canal desejado, e não pela outra. Pergunte qual seria a saída se o receptor usasse $\\cos(10t)$, para ver $x_1$ recuperado e $x_2$ rejeitado pelo mesmo argumento.' },

/* ----------------------------------------------------------------------
   Full-length questions. Several transforms under one statement, or one
   signal carried through a whole chain.
   ---------------------------------------------------------------------- */

{ id:'D5-21', module:'M5', type:'full', src:'MT2 Q3',
  stem:'Determine as transformadas de Fourier dos sinais a seguir e trace os espectros de magnitude correspondentes.',
  parts:['$x(t)=\\cos(2t)\\,u(t)$.',
         '$x(t)=u(t+3)-u(t-3)$.',
         '$x(t)=e^{-t(2+j10\\pi)}u(t)$.'],
  sol:'<b>Dados.</b> Três sinais unilaterais ou de duração finita.<br>'
     +'<b>Pedido.</b> Suas transformadas e seus espectros de magnitude.<br>'
     +'<b>Método.</b> Cada um é uma entrada da tabela mais uma propriedade. A parte (a) precisa da transformada do degrau, a parte (b) é um retângulo simples, e a parte (c) é uma exponencial decrescente com taxa complexa.<br>'
     +'<b>Solução — parte (a).</b> Escreva o cosseno como duas exponenciais e use $u(t)\\leftrightarrow\\pi\\delta(\\omega)+\\dfrac{1}{j\\omega}$ com a propriedade de deslocamento na frequência:$$\\cos(2t)u(t)=\\tfrac12e^{j2t}u(t)+\\tfrac12e^{-j2t}u(t),$$$$X(j\\omega)=\\frac{\\pi}{2}\\left[\\delta(\\omega-2)+\\delta(\\omega+2)\\right]+\\frac12\\left[\\frac{1}{j(\\omega-2)}+\\frac{1}{j(\\omega+2)}\\right].$$Combinando as duas frações,$$X(j\\omega)=\\frac{\\pi}{2}\\left[\\delta(\\omega-2)+\\delta(\\omega+2)\\right]+\\frac{j\\omega}{4-\\omega^{2}}.$$'
     +'<b>Solução — parte (b).</b> Um retângulo de altura $1$ em $|t|<3$:$$X(j\\omega)=\\int_{-3}^{3}e^{-j\\omega t}\\,\\d t=\\frac{2\\sin(3\\omega)}{\\omega}=6\\,\\frac{\\sin(3\\omega)}{3\\omega},$$uma sinc com os primeiros zeros em $\\omega=\\pm\\tfrac{\\pi}{3}$ e pico $6$ na origem.<br>'
     +'<b>Solução — parte (c).</b> O expoente é $-2t-j10\\pi t$, logo este sinal é $e^{-2t}u(t)$ multiplicado por $e^{-j10\\pi t}$:$$X(j\\omega)=\\frac{1}{2+j(\\omega+10\\pi)},\\qquad|X(j\\omega)|=\\frac{1}{\\sqrt{4+(\\omega+10\\pi)^{2}}},$$a magnitude usual de um polo, mas centrada em $\\omega=-10\\pi$ em vez de na origem.<br>'
     +'<b>Verificação.</b> Em (b), $X(j0)=6$ deve ser a área sob o retângulo, e é: altura $1$ vezes largura $6$. Em (c), o valor de pico é $\\tfrac12$ em $\\omega=-10\\pi$, que é o que $\\left|X\\right|$ dá quando o colchete se anula, e confere com a área $\\int_0^{\\infty}e^{-2t}\\,\\d t=\\tfrac12$ do sinal não modulado. Em (a), os impulsos carregam a média do cosseno unilateral, e a parte racional é ímpar em $\\omega$, como deve ser a parte imaginária da transformada de um sinal real que não é par nem ímpar.',
  figSol:()=>pair(
    (()=>{const a=P.Axes({w:520,h:250,xr:[-6.5,6.5],yr:[-1,6.8],xlabel:'\\omega\\;(\\text{rad/s})',xpi:2*Math.PI/3,ylabel:'X(j\\omega)',
      pad:{l:56,r:26,t:28,b:38},ystep:2});
      a.curve(w=>Math.abs(w)<1e-6?6:2*Math.sin(3*w)/w,{color:C.in}); return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:250,xr:[-46,-16],yr:[-0.05,0.62],xlabel:'\\omega\\;(\\text{rad/s})',xpi:2*Math.PI,ylabel:'|X(j\\omega)|',
      pad:{l:56,r:26,t:28,b:38},ystep:0.25});
      a.curve(w=>1/Math.sqrt(4+Math.pow(w+10*Math.PI,2)),{color:C.mid}); return a.svg();})()),
  err:'Omitir os impulsos na parte (a) e informar apenas $\\dfrac{j\\omega}{4-\\omega^{2}}$. O degrau tem média não nula, logo sua transformada tem um impulso na origem, e deslocar esse impulso para $\\pm2$ é o que as duas portadoras fazem com ele.',
  teach:'Na parte (c), separe $-2t$ de $-j10\\pi t$ antes de escolher uma fórmula. Isso identifica um par exponencial padrão seguido de um deslocamento na frequência, e a integração direta se torna desnecessária.' },

{ id:'D5-22', module:'M5', type:'full', src:'MT2 Q3',
  stem:'Resolva os problemas a seguir. <em>Dica: se $x(t)\\xrightarrow{\\mathcal{F}}X(j\\omega)=X(\\omega)$, então $X(t)\\xrightarrow{\\mathcal{F}}2\\pi x(-\\omega)$.</em>',
  parts:['Determine a transformada de Fourier de $x(t)=e^{-3|t|}$.',
         'Determine a transformada de Fourier de $y(t)=\\dfrac{6}{9+t^{2}}$.',
         'Calcule a energia total de $y(t)$, definido na parte (b).'],
  sol:'<b>Dados.</b> Uma exponencial decrescente bilateral e um sinal racional que é sua transformada lida como função do tempo.<br>'
     +'<b>Pedido.</b> Duas transformadas e uma energia.<br>'
     +'<b>Método.</b> Calcule (a) diretamente e depois use a dualidade em (b), em vez de integrar de novo. Em (c), Parseval transforma a energia em uma integral de uma exponencial decrescente.<br>'
     +'<b>Solução — parte (a).</b> Divida a integral na origem:$$X(j\\omega)=\\int_{-\\infty}^{0}e^{3t}e^{-j\\omega t}\\,\\d t+\\int_{0}^{\\infty}e^{-3t}e^{-j\\omega t}\\,\\d t=\\frac{1}{3-j\\omega}+\\frac{1}{3+j\\omega}=\\frac{6}{9+\\omega^{2}}.$$Ela é real e par, como deve ser a transformada de um sinal real e par.<br>'
     +'<b>Solução — parte (b).</b> A parte (a) diz que $X(\\omega)=\\dfrac{6}{9+\\omega^{2}}$, e $y(t)$ é exatamente essa função com $t$ no lugar de $\\omega$. Pela dualidade,$$Y(j\\omega)=2\\pi x(-\\omega)=2\\pi e^{-3|-\\omega|}=2\\pi e^{-3|\\omega|}.$$'
     +'<b>Solução — parte (c).</b> Por Parseval,$$E=\\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}|Y(j\\omega)|^{2}\\,\\d\\omega=\\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}4\\pi^{2}e^{-6|\\omega|}\\,\\d\\omega=2\\pi\\cdot\\frac{2}{6}=\\frac{2\\pi}{3}\\approx2.094\\;\\text{J}.$$'
     +'<b>Verificação.</b> Calcule a energia no domínio do tempo:$$E=\\int_{-\\infty}^{\\infty}\\left(\\frac{6}{9+t^{2}}\\right)^{2}\\d t=36\\int_{-\\infty}^{\\infty}\\frac{\\d t}{(9+t^{2})^{2}}=36\\cdot\\frac{\\pi}{2\\cdot3^{3}}=\\frac{2\\pi}{3},$$usando $\\int_{-\\infty}^{\\infty}\\dfrac{\\d t}{(a^{2}+t^{2})^{2}}=\\dfrac{\\pi}{2a^{3}}$. Os dois concordam. Uma segunda verificação: $Y(j0)=2\\pi$ deve ser a área sob $y(t)$, e $\\int\\dfrac{6\\,\\d t}{9+t^{2}}=6\\cdot\\dfrac{\\pi}{3}=2\\pi$.',
  figSol:()=>pair(
    (()=>{const a=P.Axes({w:520,h:250,xr:[-8,8],yr:[-0.08,0.78],xlabel:'\\omega\\;(\\text{rad/s})',xpi:Math.PI,ylabel:'X(j\\omega)',
      pad:{l:56,r:26,t:28,b:38},ystep:0.25});
      a.curve(w=>6/(9+w*w),{color:C.in}); return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:250,xr:[-2.6,2.6],yr:[-0.7,7.2],xlabel:'\\omega\\;(\\text{rad/s})',xpi:Math.PI/4,ylabel:'Y(j\\omega)',
      pad:{l:56,r:26,t:28,b:38},ystep:2});
      a.curve(w=>2*Math.PI*Math.exp(-3*Math.abs(w)),{color:C.out}); return a.svg();})()),
  err:'Responder (b) com $e^{-3|\\omega|}$, perdendo o fator $2\\pi$. A dualidade não é uma simetria do par de transformadas: passar de $X(t)$ de volta a um sinal custa um fator $2\\pi$, que aparece na energia como um fator $4\\pi^{2}$.',
  teach:'Pergunte por que a reflexão $x(-\\omega)$ no enunciado da dualidade não altera este resultado. Ela não altera o resultado porque $x$ é par.' },

{ id:'D5-23', module:'M5', type:'full', src:'MT2 Q3',
  stem:'Resolva os problemas a seguir.',
  parts:['Determine a transformada de Fourier inversa de $X(j\\omega)=\\dfrac{j\\omega+7}{(j\\omega)^{2}+5j\\omega+6}$.',
         'Determine a transformada de Fourier de $x(t)=e^{-3(t+2)}\\cos(4t)\\,u(t+2)$.',
         'Determine a transformada de Fourier de $x(t)=\\sum_{k=0}^{\\infty}\\left(\\tfrac14\\right)^{k}\\delta(t-2k)$.'],
  sol:'<b>Dados.</b> Um espectro racional, um cosseno amortecido adiantado e um trem de impulsos decrescente.<br>'
     +'<b>Pedido.</b> Uma transformada inversa e duas diretas.<br>'
     +'<b>Método.</b> Frações parciais em (a); reconheça (b) como um par básico mais um deslocamento no tempo; some uma série geométrica em (c).<br>'
     +'<b>Solução — parte (a).</b> Escreva $s=j\\omega$. O denominador se fatora como $(s+2)(s+3)$, logo$$X=\\frac{s+7}{(s+2)(s+3)}=\\frac{A}{s+2}+\\frac{B}{s+3},$$com $A=\\dfrac{-2+7}{-2+3}=5$ e $B=\\dfrac{-3+7}{-3+2}=-4$. Cada termo se inverte em uma exponencial unilateral:$$x(t)=5e^{-2t}u(t)-4e^{-3t}u(t).$$'
     +'<b>Solução — parte (b).</b> Seja $g(t)=e^{-3t}\\cos(4t)u(t)$, um par básico:$$G(j\\omega)=\\frac{3+j\\omega}{(3+j\\omega)^{2}+16}.$$O sinal dado é $g(t+2)$, um avanço de dois segundos, logo$$X(j\\omega)=e^{j2\\omega}\\,\\frac{3+j\\omega}{(3+j\\omega)^{2}+16}.$$'
     +'<b>Solução — parte (c).</b> Transforme termo a termo, usando $\\delta(t-t_0)\\leftrightarrow e^{-j\\omega t_0}$:$$X(j\\omega)=\\sum_{k=0}^{\\infty}\\left(\\tfrac14\\right)^{k}e^{-j2k\\omega}=\\sum_{k=0}^{\\infty}\\left(\\tfrac14e^{-j2\\omega}\\right)^{k}=\\frac{1}{1-\\tfrac14e^{-j2\\omega}},$$que converge porque $\\left|\\tfrac14e^{-j2\\omega}\\right|=\\tfrac14<1$.<br>'
     +'<b>Verificação.</b> Em (a), $x(0^{+})=5-4=1$, o que concorda com $X\\to\\dfrac{1}{s}$ quando $s\\to\\infty$ — um espectro que decai como $1/\\omega$ pertence a um sinal com um salto unitário na origem. Em (b), a magnitude não muda com o avanço, $|X|=|G|$, pois $\\left|e^{j2\\omega}\\right|=1$; só a fase se inclina, de $2\\omega$. Em (c), $X(j0)=\\dfrac{1}{1-\\tfrac14}=\\tfrac43$ deve ser o peso total dos impulsos, e $\\sum_k\\left(\\tfrac14\\right)^{k}=\\tfrac43$.',
  figSol:()=>pair(
    (()=>{const a=P.Axes({w:520,h:250,xr:[-0.6,3.4],yr:[-0.15,1.15],xlabel:'t\\;(\\text{s})',ylabel:'x(t)',
      pad:{l:52,r:26,t:28,b:38},xstep:1,ystep:0.5});
      a.curve(t=>t<0?0:5*Math.exp(-2*t)-4*Math.exp(-3*t),{color:C.out}); return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:250,xr:[-0.6,8.6],yr:[-0.15,1.15],xlabel:'t\\;(\\text{s})',ylabel:'x(t)\\;\\text{da parte (c)}',
      pad:{l:66,r:26,t:28,b:38},xstep:2,ystep:0.5});
      a.impulse(0,1,{color:C.in}); a.impulse(2,0.25,{color:C.in});
      a.impulse(4,0.0625,{color:C.in}); a.impulse(6,0.015625,{color:C.in});
      return a.svg();})()),
  err:'Ler o deslocamento da parte (b) como um atraso e escrever $e^{-j2\\omega}$. O degrau é $u(t+2)$, logo o sinal começa em $t=-2$: ele foi adiantado, e o fator exponencial tem sinal algébrico positivo.',
  teach:'Vale conferir a parte (a) recombinando as frações parciais. Alunos que nunca verificam a álgebra levam um erro de sinal algébrico para um par de exponenciais de aparência plausível, e a verificação do valor inicial $x(0^{+})=1$ o detecta em uma linha.' },

{ id:'D5-24', module:'M5', type:'full', src:'MT2 Q4',
  stem:'Seja $$x(t)=\\cos(t)+\\cos(3t)+2\\cos(5t)$$a entrada do sistema LIT que tem a seguinte resposta ao impulso:$$h(t)=\\pi\\,\\frac{\\sin(2t)}{\\pi t}\\,\\frac{\\sin(4t)}{\\pi t}.$$Seja $y(t)=x(t)*h(t)$ o sinal de saída.',
  parts:['Trace a transformada de Fourier de $x(t)$.',
         'Trace a transformada de Fourier de $h(t)$.',
         'Trace a transformada de Fourier de $y(t)$ e dê $y(t)$.'],
  sol:'<b>Dados.</b> Três cossenos que excitam um filtro construído como o produto de duas sincs.<br>'
     +'<b>Pedido.</b> Os três espectros e o sinal de saída.<br>'
     +'<b>Método.</b> Um produto no tempo é uma convolução na frequência dividida por $2\\pi$. A convolução de dois retângulos dá um trapézio, e sua forma é o que o filtro faz.<br>'
     +'<b>Solução — parte (a).</b> Cada cosseno dá um par de impulsos de peso $\\pi A$:$$X(j\\omega)=\\pi\\left[\\delta(\\omega-1)+\\delta(\\omega+1)\\right]+\\pi\\left[\\delta(\\omega-3)+\\delta(\\omega+3)\\right]+2\\pi\\left[\\delta(\\omega-5)+\\delta(\\omega+5)\\right].$$'
     +'<b>Solução — parte (b).</b> Escreva $g_1(t)=\\dfrac{\\sin(2t)}{\\pi t}$ e $g_2(t)=\\dfrac{\\sin(4t)}{\\pi t}$, cujas transformadas são retângulos de altura $1$ em $|\\omega|<2$ e $|\\omega|<4$. Então$$H(j\\omega)=\\pi\\cdot\\frac{1}{2\\pi}\\left(G_1*G_2\\right)(\\omega)=\\tfrac12\\left(G_1*G_2\\right)(\\omega).$$A convolução de um retângulo de largura $4$ com um de largura $8$ dá um trapézio: plano na altura $2\\cdot2=4$ em $|\\omega|\\le2$, caindo linearmente até zero em $|\\omega|=6$. Tomando a metade,$$H(j\\omega)=\\begin{cases}2,&|\\omega|\\le2\\\\\\tfrac{6-|\\omega|}{2},&2<|\\omega|<6\\\\0,&|\\omega|\\ge6.\\end{cases}$$'
     +'<b>Solução — parte (c).</b> Cada impulso é multiplicado por $H$ na sua própria frequência:$$H(j1)=2,\\qquad H(j3)=\\tfrac{6-3}{2}=1.5,\\qquad H(j5)=\\tfrac{6-5}{2}=0.5.$$Logo$$Y(j\\omega)=2\\pi\\left[\\delta(\\omega\\mp1)\\right]+1.5\\pi\\left[\\delta(\\omega\\mp3)\\right]+\\pi\\left[\\delta(\\omega\\mp5)\\right],$$escrevendo $\\delta(\\omega\\mp\\omega_0)$ para o par, e no domínio do tempo$$y(t)=2\\cos(t)+1.5\\cos(3t)+\\cos(5t).$$'
     +'<b>Verificação.</b> Cada amplitude de saída é a amplitude de entrada vezes o ganho naquela frequência: $1\\cdot2=2$, $1\\cdot1.5=1.5$ e $2\\cdot0.5=1$. O trapézio também está certo: o patamar tem a largura do retângulo mais estreito, $|\\omega|\\le2$, e a largura total é a soma das duas meias larguras, $2+4=6$. Seu valor na origem, $2$, é $\\tfrac12$ vezes a área do retângulo mais estreito, $4$.',
  figSol:()=>pair(
    (()=>{const a=P.Axes({w:520,h:250,xr:[-8,8],yr:[-0.3,2.6],xlabel:'\\omega\\;(\\text{rad/s})',ylabel:'H(j\\omega)',
      pad:{l:56,r:26,t:28,b:38},xstep:2,ystep:1});
      a.poly([[-8,0],[-6,0],[-2,2],[2,2],[6,0],[8,0]],{color:C.h}); return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:250,xr:[-7,7],yr:[-1,7.5],xlabel:'\\omega\\;(\\text{rad/s})',ylabel:'Y(j\\omega)',
      pad:{l:56,r:26,t:28,b:38},xstep:2,yticksOverride:[0,2,4]});
      [[-5,Math.PI],[-3,1.5*Math.PI],[-1,2*Math.PI],[1,2*Math.PI],[3,1.5*Math.PI],[5,Math.PI]]
        .forEach(p=>{
          /* in projector mode a weight written beside its impulse reaches the next one, so it is centred over the tip */
          if(P.labelScale()>1){ a.impulse(p[0],p[1],{color:C.out,label:false});
            a.note(p[0],p[1],'('+p[1].toFixed(3)+')',{anchor:'middle',dy:-8*P.labelScale(),fs:13,color:C.out}); }
          else a.impulse(p[0],p[1],{color:C.out}); });
      return a.svg();})()),
  err:'Tomar $H$ como o produto dos dois retângulos, obtendo um retângulo em $|\\omega|<2$. Os sinais são multiplicados no tempo, logo suas transformadas são convoluídas, e o resultado é mais largo que qualquer um dos retângulos, não mais estreito.',
  teach:'Enuncie a regra das larguras para a convolução de dois retângulos: a região plana é definida pelo retângulo mais estreito, e o suporte total é a soma dos suportes. Aplique essa regra antes de calcular qualquer integral.' },

{ id:'D5-25', module:'M5', type:'full', src:'MT2 Q4',
  stem:'Seja $$x(t)=\\frac{1-e^{-j8\\pi t}}{j2\\pi t}$$a entrada da cadeia de comunicação a seguir, em que $\\times$ indica o operador de multiplicação e o sistema LIT tem resposta ao impulso $h(t)=e^{-j3\\pi t}\\dfrac{\\sin(2\\pi t)}{\\pi t}$. A entrada é multiplicada por $\\cos(6\\pi t)$ para dar $y(t)$, e $y(t)$ é filtrado por $h(t)$ para dar $z(t)$.',
  parts:['Trace a transformada de Fourier de $x(t)$. <em>Dica: é possível escrever $x(t)$ como $e^{jW_1t}\\dfrac{\\sin(W_2t)}{\\pi t}$ para algum $W_1,W_2$?</em>',
         'Trace a transformada de Fourier de $y(t)$.',
         'Trace a transformada de Fourier de $z(t)$.'],
  sol:'<b>Dados.</b> Uma banda unilateral, um modulador cossenoidal e um filtro passa-faixa.<br>'
     +'<b>Pedido.</b> O espectro após cada estágio.<br>'
     +'<b>Método.</b> Reescreva $x$ na forma sugerida pela dica, o que o transforma em um retângulo deslocado. Depois trate um estágio de cada vez e desenhe cada espectro antes de seguir adiante.<br>'
     +'<b>Solução — parte (a).</b> Fatore o numerador de forma simétrica:$$x(t)=\\frac{e^{-j4\\pi t}\\left(e^{j4\\pi t}-e^{-j4\\pi t}\\right)}{j2\\pi t}=e^{-j4\\pi t}\\,\\frac{2j\\sin(4\\pi t)}{j2\\pi t}=e^{-j4\\pi t}\\,\\frac{\\sin(4\\pi t)}{\\pi t}.$$A sinc tem transformada $1$ em $|\\omega|<4\\pi$, e a exponencial a desloca de $-4\\pi$, logo$$X(j\\omega)=\\begin{cases}1,&-8\\pi<\\omega<0\\\\0,&\\text{caso contrário,}\\end{cases}$$um retângulo inteiramente sobre o eixo das frequências negativas.<br>'
     +'<b>Solução — parte (b).</b> Multiplicar por $\\cos(6\\pi t)$ produz duas cópias com metade da altura, deslocadas de $\\pm6\\pi$:$$Y(j\\omega)=\\tfrac12X(j(\\omega-6\\pi))+\\tfrac12X(j(\\omega+6\\pi)).$$A primeira cópia ocupa $-2\\pi<\\omega<6\\pi$ e a segunda $-14\\pi<\\omega<-6\\pi$, ambas com altura $\\tfrac12$. Elas não se sobrepõem, logo nada se perde.<br>'
     +'<b>Solução — parte (c).</b> O filtro é uma sinc de largura de banda $2\\pi$ deslocada de $-3\\pi$:$$H(j\\omega)=\\begin{cases}1,&-5\\pi<\\omega<-\\pi\\\\0,&\\text{caso contrário.}\\end{cases}$$Multiplicando, $Z=YH$. A cópia em $-14\\pi<\\omega<-6\\pi$ fica inteiramente fora da banda de passagem. A cópia em $-2\\pi<\\omega<6\\pi$ a encontra em $-2\\pi<\\omega<-\\pi$. Logo$$Z(j\\omega)=\\begin{cases}\\tfrac12,&-2\\pi<\\omega<-\\pi\\\\0,&\\text{caso contrário.}\\end{cases}$$'
     +'<b>Verificação.</b> As larguras se explicam em cada estágio. $X$ tem largura $8\\pi$; $Y$ são duas cópias dessa largura com metade da altura, logo sua área total não muda; $Z$ guarda só uma fatia de largura $\\pi$, um oitavo de uma cópia. A banda de passagem do filtro tem largura $4\\pi$, mas só $\\pi$ dela contém sinal, e é por isso que a banda de saída é mais estreita que o filtro.',
  figSol:()=>pair(
    (()=>{const a=P.Axes({w:520,h:250,xr:[-16,10],yr:[-0.12,0.75],xlabel:'\\omega\\;(\\text{rad/s})',xtickfmt:v=>P.piTick(v*Math.PI),ylabel:'Y(j\\omega)',
      pad:{l:56,r:26,t:28,b:38},xstep:4,ystep:0.25});
      a.poly([[-16,0],[-14,0],[-14,0.5],[-6,0.5],[-6,0],[-2,0],[-2,0.5],[6,0.5],[6,0],[10,0]],{color:C.mid});
      return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:250,xr:[-8,4],yr:[-0.12,0.75],xlabel:'\\omega\\;(\\text{rad/s})',xtickfmt:v=>P.piTick(v*Math.PI),ylabel:'Z(j\\omega)',
      pad:{l:56,r:26,t:28,b:38},xstep:2,ystep:0.25});
      a.poly([[-8,0],[-2,0],[-2,0.5],[-1,0.5],[-1,0],[4,0]],{color:C.out}); return a.svg();})()),
  err:'Supor que as duas cópias da parte (b) são simétricas em torno da origem porque foi usado um cosseno. Elas são simétricas em torno de $\\pm6\\pi$, não de zero, e, como $X$ já era unilateral, o resultado também é unilateral em torno de cada portadora.',
  teach:'A parte (a) é a questão inteira. Um aluno que não consegue fatorar $1-e^{-j8\\pi t}$ em um seno deslocado fica travado; quem consegue vê um retângulo de imediato. Pratique essa fatoração separadamente antes de tentar a cadeia.' },

{ id:'D5-26', module:'M5', type:'full', src:'MT2 Q4',
  stem:'Considere o sinal $$x(t)=\\left(\\frac{\\sin(3t)}{\\pi t}\\right)^{2}\\left(1+e^{j12t}\\right),$$que é a entrada de um sistema LIT com resposta ao impulso $h(t)=\\dfrac{\\sin(5t)}{\\pi t}e^{j5t}$. Na saída do sistema LIT, observa-se o sinal $y(t)$.',
  parts:['Trace a transformada de Fourier de $x(t)$.',
         'Trace a transformada de Fourier de $h(t)$.',
         'Trace a transformada de Fourier de $y(t)$.'],
  sol:'<b>Dados.</b> Uma sinc ao quadrado, duplicada por uma exponencial complexa, aplicada a um filtro passa-faixa unilateral.<br>'
     +'<b>Pedido.</b> Os três espectros.<br>'
     +'<b>Método.</b> Eleve ao quadrado primeiro: uma sinc ao quadrado é um triângulo na frequência. Depois o fator $\\left(1+e^{j12t}\\right)$ acrescenta uma cópia deslocada, e o filtro guarda uma janela disso.<br>'
     +'<b>Solução — parte (a).</b> A sinc $g(t)=\\dfrac{\\sin(3t)}{\\pi t}$ tem $G=1$ em $|\\omega|<3$. Elevar ao quadrado no tempo é convoluir na frequência, com um fator $\\tfrac{1}{2\\pi}$:$$T(\\omega)=\\frac{1}{2\\pi}(G*G)(\\omega),$$um triângulo em $|\\omega|<6$ com pico $\\dfrac{6}{2\\pi}=\\dfrac{3}{\\pi}$. O fator $\\left(1+e^{j12t}\\right)$ então dá$$X(j\\omega)=T(\\omega)+T(\\omega-12),$$dois triângulos, o primeiro em $|\\omega|<6$ e o segundo em $6<\\omega<18$, que se encontram em $\\omega=6$, onde ambos são zero.<br>'
     +'<b>Solução — parte (b).</b> A sinc de largura de banda $5$ deslocada de $+5$:$$H(j\\omega)=\\begin{cases}1,&0<\\omega<10\\\\0,&\\text{caso contrário.}\\end{cases}$$'
     +'<b>Solução — parte (c).</b> A multiplicação guarda a parte de $X$ dentro de $0<\\omega<10$:$$Y(j\\omega)=\\begin{cases}\\dfrac{3}{\\pi}\\left(1-\\dfrac{\\omega}{6}\\right),&0<\\omega<6\\\\[4pt]\\dfrac{3}{\\pi}\\left(1-\\dfrac{12-\\omega}{6}\\right),&6<\\omega<10\\\\[4pt]0,&\\text{caso contrário,}\\end{cases}$$a metade descendente do primeiro triângulo seguida da parte ascendente do segundo, cortada em $\\omega=10$, onde já chegou a $\\dfrac{2}{\\pi}$.<br>'
     +'<b>Verificação.</b> Os dois trechos se encontram continuamente em $\\omega=6$, onde ambos dão zero. O pico de $T$ está certo: um triângulo de base $12$ e pico $\\tfrac{3}{\\pi}$ tem área $\\tfrac12\\cdot12\\cdot\\tfrac{3}{\\pi}=\\tfrac{18}{\\pi}$, e ela deve ser igual a $2\\pi g^{2}(0)$ pela transformada inversa em $t=0$ — com $g(0)=\\tfrac{3}{\\pi}$, isso dá $2\\pi\\cdot\\tfrac{9}{\\pi^{2}}=\\tfrac{18}{\\pi}$, como exigido.',
  figSol:()=>pair(
    (()=>{const a=P.Axes({w:520,h:250,xr:[-9,21],yr:[-0.12,1.15],xlabel:'\\omega\\;(\\text{rad/s})',ylabel:'X(j\\omega)',
      pad:{l:56,r:26,t:28,b:38},xstep:6,ystep:0.5});
      a.poly([[-9,0],[-6,0],[0,3/Math.PI],[6,0],[12,3/Math.PI],[18,0],[21,0]],{color:C.in}); return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:250,xr:[-3,13],yr:[-0.12,1.15],xlabel:'\\omega\\;(\\text{rad/s})',ylabel:'Y(j\\omega)',
      pad:{l:56,r:26,t:28,b:38},xstep:2,ystep:0.5});
      a.poly([[-3,0],[0,0],[0,3/Math.PI],[6,0],[10,2/Math.PI],[10,0],[13,0]],{color:C.out}); return a.svg();})()),
  err:'Tratar $\\left(\\frac{\\sin(3t)}{\\pi t}\\right)^{2}$ como um retângulo com metade da largura, com o argumento de que elevar ao quadrado estreita uma função. Elevar ao quadrado no tempo alarga o espectro: o suporte passa de $|\\omega|<3$ para $|\\omega|<6$, porque a convolução soma os suportes.',
  teach:'Observe que $X$ não tem simetria conjugada, logo $x(t)$ é complexo, e por isso o filtro aqui é unilateral. Pergunte qual seria a resposta com $\\cos(12t)$ no lugar de $e^{j12t}$: três triângulos, simétricos, e um sinal real.' },

{ id:'D5-27', module:'M5', type:'full', src:'Final Q2',
  stem:'Considere os três sinais representados abaixo, em que $x_1(t)$ é periódico e seu gráfico mostra as áreas de seus impulsos, enquanto $x_2(t)$ e $x_3(t)$ são aperiódicos.',
  parts:['Determine a transformada de Fourier de $x_1(t)$.',
         'Determine a transformada de Fourier de $x_2(t)$.',
         'Determine a transformada de Fourier de $x_3(t)$. <em>Dica: considere construí-lo a partir de retângulos.</em>'],
  figure:()=>
    (()=>{const a=P.Axes({w:1080,h:210,xr:[-7.2,7.2],yr:[-0.4,2.6],xlabel:'t\\;(\\text{s})',ylabel:'x_1(t)',
      pad:{l:52,r:28,t:26,b:36},xstep:3,ystep:1});
      for(let k=-2;k<=2;k++) a.impulse(3*k,2,{color:C.in});
      return a.svg();})()
    +(()=>{const a=P.Axes({w:1080,h:210,xr:[-3.4,3.4],yr:[-0.4,2.6],xlabel:'t\\;(\\text{s})',ylabel:'x_2(t)',
      pad:{l:52,r:28,t:26,b:36},xstep:1,ystep:1});
      a.poly([[-3.4,0],[-2,0],[0,2],[2,0],[3.4,0]],{color:C.in}); return a.svg();})()
    +(()=>{const a=P.Axes({w:1080,h:210,xr:[-4.4,4.4],yr:[-0.4,2.6],xlabel:'t\\;(\\text{s})',ylabel:'x_3(t)',
      pad:{l:52,r:28,t:26,b:36},xstep:1,ystep:1});
      a.poly([[-4.4,0],[-3,0],[-1,2],[1,2],[3,0],[4.4,0]],{color:C.in}); return a.svg();})(),
  sol:'<b>Dados.</b> Um trem de impulsos de período $3$ e peso $2$, um triângulo e um trapézio.<br>'
     +'<b>Pedido.</b> Três transformadas.<br>'
     +'<b>Método.</b> Um trem de impulsos se transforma em um trem de impulsos. Um triângulo é um retângulo convoluído consigo mesmo; um trapézio é a convolução de dois retângulos de larguras diferentes.<br>'
     +'<b>Solução — parte (a).</b> Um trem de impulsos unitários com período $T$ tem transformada $\\dfrac{2\\pi}{T}\\sum_k\\delta\\!\\left(\\omega-\\dfrac{2\\pi k}{T}\\right)$. Aqui $T=3$ e cada impulso tem peso $2$, logo$$X_1(j\\omega)=\\frac{4\\pi}{3}\\sum_{k=-\\infty}^{\\infty}\\delta\\!\\left(\\omega-\\frac{2\\pi k}{3}\\right).$$'
     +'<b>Solução — parte (b).</b> Um triângulo de altura $A$ em $|t|<T$ é um retângulo convoluído consigo mesmo, e$$X_2(j\\omega)=A\\,T\\left(\\frac{\\sin(\\omega T/2)}{\\omega T/2}\\right)^{2}=4\\left(\\frac{\\sin\\omega}{\\omega}\\right)^{2},$$tomando $A=2$ e $T=2$. Ela é não negativa em toda parte, como deve ser a transformada de uma autoconvolução.<br>'
     +'<b>Solução — parte (c).</b> Um trapézio plano em $|t|\\le1$ e que se anula em $|t|=3$ é a convolução de um retângulo de meia largura $2$ com um de meia largura $1$: a meia largura total é $2+1=3$ e o patamar tem meia largura $2-1=1$, ambos como exigido. Escolhendo alturas unitárias, o pico fica $2\\cdot\\min(2,1)=2$, o que confere. Logo$$X_3(j\\omega)=\\frac{2\\sin(2\\omega)}{\\omega}\\cdot\\frac{2\\sin\\omega}{\\omega}=\\frac{4\\sin(2\\omega)\\sin\\omega}{\\omega^{2}}.$$'
     +'<b>Verificação.</b> Cada transformada em $\\omega=0$ deve ser a área do seu sinal. Para $x_2$: $\\tfrac12\\cdot4\\cdot2=4$, e $4\\left(\\tfrac{\\sin\\omega}{\\omega}\\right)^{2}\\to4$. Para $x_3$: a parte plana contribui com $2\\cdot2=4$ e as duas rampas com $2\\cdot\\tfrac12\\cdot2\\cdot2=4$, total $8$; e $\\dfrac{4\\sin(2\\omega)\\sin\\omega}{\\omega^{2}}\\to4\\cdot2\\cdot1=8$. Ambos conferem.',
  figSol:()=>pair(
    (()=>{const a=P.Axes({w:520,h:250,xr:[-7,7],yr:[-0.5,4.6],xlabel:'\\omega\\;(\\text{rad/s})',xpi:Math.PI,ylabel:'X_2(j\\omega)',
      pad:{l:56,r:26,t:28,b:38},ystep:1});
      a.curve(w=>Math.abs(w)<1e-6?4:4*Math.pow(Math.sin(w)/w,2),{color:C.in}); return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:250,xr:[-7,7],yr:[-2.2,8.6],xlabel:'\\omega\\;(\\text{rad/s})',xpi:Math.PI,ylabel:'X_3(j\\omega)',
      pad:{l:56,r:26,t:28,b:38},ystep:2});
      a.curve(w=>Math.abs(w)<1e-6?8:4*Math.sin(2*w)*Math.sin(w)/(w*w),{color:C.out}); return a.svg();})()),
  err:'Construir o trapézio com retângulos de meias larguras $3$ e $1$, lendo os dois números diretamente no gráfico. As meias larguras se somam para dar o total e se subtraem para dar o patamar, logo são $2$ e $1$, e não $3$ e $1$.',
  teach:'Cada parte usa uma estrutura conhecida diferente: o par do trem de impulsos, um retângulo convoluído consigo mesmo e dois retângulos desiguais convoluídos entre si. Pergunte quais partes também poderiam ser calculadas por integração direta e compare os passos necessários.' },

{ id:'D5-28', module:'M5', type:'full', src:'Final Q2',
  stem:'Seja $x(t)=1+3\\cos(2\\pi t)$ um sinal periódico, e seja $s(t)=x(t)c(t)$, em que $c(t)=\\cos(10\\pi t)$.',
  parts:['Determine a transformada de Fourier de $x(t)$.',
         'Trace a transformada de Fourier de $s(t)$.',
         'Dê a menor frequência de portadora para a qual as cópias deslocadas não se sobreporiam e diga o que acontece abaixo dela.'],
  sol:'<b>Dados.</b> Uma constante mais um cosseno, multiplicados por uma portadora de frequência mais alta.<br>'
     +'<b>Pedido.</b> O espectro antes e depois da modulação, e a condição sobre a portadora.<br>'
     +'<b>Método.</b> Um sinal periódico se transforma em impulsos nas suas harmônicas, com peso $2\\pi a_k$. Multiplicar por um cosseno produz duas cópias com metade da altura em $\\pm\\omega_c$.<br>'
     +'<b>Solução — parte (a).</b> Os coeficientes são $a_0=1$ e $a_{\\pm1}=\\tfrac32$ em relação a $\\omega_0=2\\pi$, logo$$X(j\\omega)=2\\pi\\delta(\\omega)+3\\pi\\left[\\delta(\\omega-2\\pi)+\\delta(\\omega+2\\pi)\\right].$$'
     +'<b>Solução — parte (b).</b> Com $\\omega_c=10\\pi$,$$S(j\\omega)=\\tfrac12X(j(\\omega-10\\pi))+\\tfrac12X(j(\\omega+10\\pi)),$$logo$$\\begin{aligned}S(j\\omega)&=\\pi\\left[\\delta(\\omega-10\\pi)+\\delta(\\omega+10\\pi)\\right]\\\\&\\quad+\\tfrac{3\\pi}{2}\\left[\\delta(\\omega-12\\pi)+\\delta(\\omega-8\\pi)+\\delta(\\omega+8\\pi)+\\delta(\\omega+12\\pi)\\right].\\end{aligned}$$Seis impulsos ao todo: um par na portadora e um par de bandas laterais de cada lado dela.<br>'
     +'<b>Solução — parte (c).</b> O espectro de $x$ vai até $\\omega_M=2\\pi$, logo a cópia centrada em $\\omega_c$ ocupa $\\omega_c\\pm2\\pi$ e a cópia centrada em $-\\omega_c$ ocupa $-\\omega_c\\pm2\\pi$. Elas ficam separadas desde que$$\\omega_c-2\\pi>-\\omega_c+2\\pi\\quad\\Longleftrightarrow\\quad\\omega_c>2\\pi.$$Abaixo disso, a banda lateral superior da cópia negativa cruza a banda lateral inferior da cópia positiva, as duas se somam, e o original não pode ser recuperado por filtragem — as componentes que se sobrepõem não podem mais ser distinguidas.<br>'
     +'<b>Verificação.</b> O peso total se conserva da forma correta. Cada impulso de $X$ foi dividido pela metade e duplicado, logo a soma de todos os pesos em $S$ é a mesma que em $X$: $2\\pi+3\\pi+3\\pi=8\\pi$ antes e $\\pi+\\pi+4\\cdot\\tfrac{3\\pi}{2}=8\\pi$ depois. Com $\\omega_c=10\\pi$, as cópias vão de $8\\pi$ a $12\\pi$ e de $-12\\pi$ a $-8\\pi$, com bastante folga uma da outra, o que é coerente com a parte (c).',
  figSol:()=>{const a=P.Axes({w:1080,h:280,xr:[-14,14],yr:[-1,6.2],xlabel:'\\omega\\;(\\text{rad/s})',xtickfmt:v=>P.piTick(v*Math.PI),ylabel:'S(j\\omega)',
      pad:{l:52,r:28,t:30,b:38},xstep:2,ystep:2});
    [[-12,1.5*Math.PI],[-10,Math.PI],[-8,1.5*Math.PI],[8,1.5*Math.PI],[10,Math.PI],[12,1.5*Math.PI]]
      .forEach(p=>a.impulse(p[0],p[1],{color:C.out}));
    return a.svg();},
  err:'Dividir pela metade os impulsos da portadora, mas deixar as bandas laterais com peso integral. Todo impulso de $X$ é dividido pela metade, porque o espectro inteiro é convoluído com $\\tfrac12\\left[\\delta(\\omega-\\omega_c)+\\delta(\\omega+\\omega_c)\\right]$, e não apenas o da origem.',
  teach:'A parte (c) é a mesma desigualdade que rege a amostragem, vista um módulo antes. Peça ao aluno que escreva $\\omega_c>\\omega_M$ aqui e $\\omega_s>2\\omega_M$ no Módulo 7, e que diga por que uma tem um fator dois e a outra não.' },

{ id:'D5-29', module:'M5', type:'full', src:'MT2 Q3',
  stem:'Determine as transformadas de Fourier dos sinais a seguir.',
  parts:['$x(t)=e^{-3t}u(t-2)$.',
         '$x(t)=t\\,e^{-3t}u(t)$.',
         '$x(t)=\\left[u(t+2)-u(t-2)\\right]*\\left[u(t+2)-u(t-2)\\right]$, em que $*$ é o operador de convolução.'],
  sol:'<b>Dados.</b> Uma exponencial atrasada, uma exponencial com um fator linear e um retângulo convoluído consigo mesmo.<br>'
     +'<b>Pedido.</b> Três transformadas.<br>'
     +'<b>Método.</b> Cada uma é um par básico mais uma propriedade: um deslocamento no tempo, uma diferenciação na frequência e a regra da convolução.<br>'
     +'<b>Solução — parte (a).</b> Integre a partir do ponto em que o degrau liga:$$X(j\\omega)=\\int_{2}^{\\infty}e^{-3t}e^{-j\\omega t}\\,\\d t=\\frac{e^{-2(3+j\\omega)}}{3+j\\omega}.$$De modo equivalente, escreva $x(t)=e^{-6}g(t-2)$ com $g(t)=e^{-3t}u(t)$; o deslocamento contribui com $e^{-j2\\omega}$, e a amplitude carrega $e^{-6}$.<br>'
     +'<b>Solução — parte (b).</b> A multiplicação por $t$ é uma diferenciação na frequência: se $g(t)=e^{-3t}u(t)$ tem $G=\\dfrac{1}{3+j\\omega}$, então$$X(j\\omega)=j\\frac{\\d G}{\\d\\omega}=j\\cdot\\frac{-j}{(3+j\\omega)^{2}}=\\frac{1}{(3+j\\omega)^{2}}.$$'
     +'<b>Solução — parte (c).</b> Convolução no tempo é multiplicação na frequência. O retângulo de altura $1$ em $|t|<2$ tem transformada $\\dfrac{2\\sin(2\\omega)}{\\omega}$, logo$$X(j\\omega)=\\left(\\frac{2\\sin(2\\omega)}{\\omega}\\right)^{2}=\\frac{4\\sin^{2}(2\\omega)}{\\omega^{2}}.$$No domínio do tempo, isso é um triângulo de altura $4$ em $|t|<4$.<br>'
     +'<b>Verificação.</b> A parte (a) em $\\omega=0$ dá $\\dfrac{e^{-6}}{3}$, que é exatamente $\\int_2^{\\infty}e^{-3t}\\,\\d t$. A parte (b) em $\\omega=0$ dá $\\tfrac19$, e $\\int_0^{\\infty}te^{-3t}\\,\\d t=\\tfrac1{9}$. A parte (c) em $\\omega=0$ dá $16$, a área de um triângulo de altura $4$ e base $8$, $\\tfrac12\\cdot8\\cdot4=16$; é também o produto das áreas dos dois retângulos, $4\\cdot4$, como a regra da convolução exige.',
  figSol:()=>{const a=P.Axes({w:1080,h:270,xr:[-5,5],yr:[-1.5,17.5],xlabel:'\\omega\\;(\\text{rad/s})',xpi:Math.PI/2,ylabel:'X(j\\omega)\\;\\text{da parte (c)}',
      pad:{l:64,r:28,t:30,b:38},ystep:4});
    a.curve(w=>Math.abs(w)<1e-6?16:4*Math.pow(Math.sin(2*w)/w,2),{color:C.out}); return a.svg();},
  err:'Escrever a resposta de (a) como $\\dfrac{e^{-j2\\omega}}{3+j\\omega}$, mantendo o deslocamento e perdendo a amplitude. Atrasar $e^{-3t}u(t)$ de dois dá $e^{-3(t-2)}u(t-2)$, que é $e^{6}$ vezes o sinal pedido, logo o fator $e^{-6}$ precisa aparecer em algum lugar.',
  teach:'As partes (a) e (b) parecem ser a mesma entrada da tabela e usam propriedades diferentes. Pergunte qual propriedade cada uma exige antes de calcular qualquer uma delas; nomeá-las primeiro é o que impede que as duas sejam confundidas.' },

{ id:'D5-30', module:'M5', type:'full', src:'MT2 Q4',
  stem:'Seja $x(t)=\\dfrac{\\sin(4t)}{\\pi t}$, e seja $y(t)=x(t)\\cos(6t)$.',
  parts:['Trace a transformada de Fourier de $x(t)$ e calcule sua energia total.',
         'Trace a transformada de Fourier de $y(t)$.',
         'Calcule a energia total de $y(t)$ e compare-a com a de $x(t)$.'],
  sol:'<b>Dados.</b> Um sinal passa-baixas ideal e sua versão modulada.<br>'
     +'<b>Pedido.</b> Dois espectros e duas energias.<br>'
     +'<b>Método.</b> O par da sinc dá um retângulo. Parseval transforma cada energia na área de um espectro ao quadrado, que, para retângulos, é uma multiplicação.<br>'
     +'<b>Solução — parte (a).</b>$$X(j\\omega)=\\begin{cases}1,&|\\omega|<4\\\\0,&\\text{caso contrário.}\\end{cases}$$Por Parseval,$$E_x=\\frac{1}{2\\pi}\\int_{-4}^{4}1^{2}\\,\\d\\omega=\\frac{8}{2\\pi}=\\frac{4}{\\pi}\\approx1.273\\;\\text{J}.$$'
     +'<b>Solução — parte (b).</b> Multiplicar por $\\cos(6t)$ produz duas cópias com metade da altura:$$Y(j\\omega)=\\tfrac12X(j(\\omega-6))+\\tfrac12X(j(\\omega+6)),$$logo $Y=\\tfrac12$ em $2<\\omega<10$ e em $-10<\\omega<-2$, e zero nos demais pontos. As duas bandas não se sobrepõem, porque a portadora $6$ é maior que a largura de banda $4$.<br>'
     +'<b>Solução — parte (c).</b>$$E_y=\\frac{1}{2\\pi}\\left[\\int_{2}^{10}\\tfrac14\\,\\d\\omega+\\int_{-10}^{-2}\\tfrac14\\,\\d\\omega\\right]=\\frac{1}{2\\pi}\\cdot\\frac{16}{4}=\\frac{2}{\\pi}\\approx0.637\\;\\text{J},$$exatamente metade de $E_x$.<br>'
     +'<b>Verificação.</b> Quando as duas cópias não se sobrepõem, cada uma tem metade da amplitude original e, portanto, um quarto da sua densidade de energia. Duas cópias dão $\\tfrac24=\\tfrac12$ da energia original. No tempo,$$y^{2}(t)=x^{2}(t)\\cos^{2}(6t)=\\tfrac12x^{2}(t)\\left[1+\\cos(12t)\\right].$$A integral do segundo termo é zero porque o espectro de $x^{2}$ não alcança a frequência $12$. Assim, o cálculo no domínio do tempo também dá metade da energia. Se a portadora fosse menor que $4$, as cópias espectrais se sobreporiam e essa conclusão não valeria.',
  figSol:()=>pair(
    (()=>{const a=P.Axes({w:520,h:250,xr:[-7,7],yr:[-0.15,1.3],xlabel:'\\omega\\;(\\text{rad/s})',ylabel:'X(j\\omega)',
      pad:{l:56,r:26,t:28,b:38},xstep:2,ystep:0.5});
      a.poly([[-7,0],[-4,0],[-4,1],[4,1],[4,0],[7,0]],{color:C.in}); return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:250,xr:[-13,13],yr:[-0.15,1.3],xlabel:'\\omega\\;(\\text{rad/s})',ylabel:'Y(j\\omega)',
      pad:{l:56,r:26,t:28,b:38},xstep:4,ystep:0.5});
      a.poly([[-13,0],[-10,0],[-10,0.5],[-2,0.5],[-2,0],[2,0],[2,0.5],[10,0.5],[10,0],[13,0]],{color:C.out});
      return a.svg();})()),
  err:'Informar $E_y=E_x$ com o argumento de que a modulação apenas move o espectro. Ela também reduz sua altura à metade, e a energia depende do quadrado da altura, logo metade da energia se perde com a duplicação das bandas.',
  teach:'Pergunte o que acontece quando a portadora é $3$ em vez de $6$. As cópias se sobrepõem em $|\\omega|<1$, a energia deixa de ser exatamente a metade, e o original não pode mais ser recuperado — a mesma falha do aliasing, no contexto da modulação.' }

]);

/* The practice questions sit at the end of the module. */
window.DRILL_M5 = [

{ id:'m5-drill', module:'M5', nav:'Módulo 5 · exercícios',
  title:'Módulo 5 — exercícios', src:'pp. 42–63',
  objective:'Trinta questões abertas com soluções detalhadas, na forma em que são cobradas.',
  keywords:'exercicios modulo 5 transformada de fourier dualidade parseval fracoes parciais modulacao cadeia de comunicacao',
  steps:0, blocks:[
  {t:'eyebrow', text:'Módulo 5 · Exercícios D5-01 … D5-30', src:'pp. 42–63'},
  {t:'title', text:'Exercícios'},
  {t:'small', html:'Resolva cada questão no papel antes de abrir a solução. Use o teste da área $X(0)=\\int x(t)\\,\\d t$ para conferir os fatores de escala. A convenção de sinc usada em todo o módulo é a não normalizada, $\\operatorname{sinc}(\\theta)=\\sin\\theta/\\theta$.'},
  {t:'rule', short:true},
  {t:'drill', module:'M5'}
]}

];
})();
