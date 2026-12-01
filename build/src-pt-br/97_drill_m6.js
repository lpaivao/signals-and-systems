/* ==========================================================================
   Practice questions — Module 6.
   The module closes with a pager of thirty open-ended questions. The worked
   solution of every question is hidden until the reader
   asks for it, so a first pass shows the target and not the answer.
   ========================================================================== */
(function(){
const P = PLOT, C = P.COL;
const disc=(f,a,b)=>{const o=[];for(let n=Math.ceil(a);n<=b;n++)o.push([n,f(n)]);return o;};
const seq =(vals,n0)=>vals.map((v,i)=>[n0+i,v]);
const pair=(a,b)=>`<div class="dr-pair"><div>${a}</div><div>${b}</div></div>`;
/* tick formatter for a frequency axis measured in multiples of pi; it
   recognises the halves, thirds, quarters, sixths, eighths and twelfths of
   pi that this module's step sizes use, and prints nothing for a tick that
   lands elsewhere. The minus sign is the frame's own tick glyph, not typeset
   mathematics, so this stays outside the reach of the R7 figure-math rule. */
const piFmt = v => { const r=v/Math.PI; if(Math.abs(r)<1e-9) return '0';
  for(const den of [1,2,3,4,6,8,12]){ const num=r*den;
    if(Math.abs(num-Math.round(num))<1e-7){ const k=Math.round(num), sg=k<0?'−':'', m=Math.abs(k);
      const head = m===1?'π':m+'π'; return den===1? sg+head : sg+head+'/'+den; } }
  return v.toFixed(2); };

/* ======================================================================
   MODULE 6 — Discrete-Time Fourier Transform
   ====================================================================== */

CONTENT.DRILL = CONTENT.DRILL.concat([

{ id:'D6-01', module:'M6', type:'dtft-basic', src:'Final Q3',
  stem:'Determine a transformada de Fourier de tempo discreto de $$x[n]=\\left(\\tfrac12\\right)^{\\!n}u[n].$$',
  parts:['Calcule $X(e^{j\\omega})$ em forma fechada e dê a condição necessária para a convergência.',
         'Calcule $\\left|X(e^{j\\omega})\\right|$ em $\\omega=0$ e em $\\omega=\\pi$.',
         'Trace $\\left|X(e^{j\\omega})\\right|$ ao longo de um período.'],
  sol:'<b>Dados.</b> Uma sequência geométrica causal decrescente, de razão $\\tfrac12$.<br>'
     +'<b>Pedido.</b> Sua transformada, dois valores de magnitude e seu gráfico ao longo de um período.<br>'
     +'<b>Método.</b> Use a soma de análise, porque a sequência é dada no tempo. O degrau restringe a soma a $n\\ge0$, o que deixa uma série geométrica em $\\tfrac12e^{-j\\omega}$.<br>'
     +'<b>Solução — parte (a).</b>$$X(e^{j\\omega})=\\sum_{n=0}^{\\infty}\\left(\\tfrac12e^{-j\\omega}\\right)^{n}=\\frac{1}{1-\\tfrac12e^{-j\\omega}},$$convergente porque $\\left|\\tfrac12e^{-j\\omega}\\right|=\\tfrac12<1$ para todo $\\omega$.<br>'
     +'<b>Solução — parte (b).</b> Em $\\omega=0$: $\\left|X\\right|=\\dfrac{1}{1-1/2}=2$. Em $\\omega=\\pi$: $\\left|X\\right|=\\dfrac{1}{1+1/2}=\\dfrac23$.<br>'
     +'<b>Solução — parte (c).</b> A magnitude cai suavemente de $2$ em $\\omega=0$ até $\\tfrac23$ em $\\omega=\\pm\\pi$, como mostrado abaixo.<br>'
     +'<b>Verificação.</b> Diretamente, $\\displaystyle\\sum_n\\left(\\tfrac12\\right)^{n}=\\dfrac{1}{1-1/2}=2$, o que coincide com $X(e^{j0})$ sem usar a forma fechada. Em $\\omega=\\pi$ a exponencial é $(-1)^{n}$, logo $\\displaystyle\\sum_n\\left(-\\tfrac12\\right)^{n}=\\dfrac{1}{1+1/2}=\\dfrac23$, o que coincide com o segundo valor.',
  figSol:()=>{const a=P.Axes({w:1080,h:290,xr:[-Math.PI*1.05,Math.PI*1.05],yr:[-0.2,2.4],
      xlabel:'\\omega\\;(\\text{rad/amostra})',ylabel:'|X(e^{j\\omega})|',
      pad:{l:62,r:28,t:34,b:40},xstep:Math.PI/2,ystep:0.5,xtickfmt:piFmt});
    a.curve(w=>1/Math.sqrt(1-Math.cos(w)+0.25),{color:C.out,n:1200});
    return a.svg();},
  err:'Tratar a sequência como bilateral e usar $(1-a^{2})/(1-2a\\cos\\omega+a^{2})$ em vez da forma unilateral — é o degrau unitário que elimina a metade $n<0$ da soma.',
  teach:'Peça os dois valores de magnitude antes de tentar o gráfico. Eles fixam o topo e a base da curva e revelam de imediato uma confusão entre unilateral e bilateral.' },

{ id:'D6-02', module:'M6', type:'dtft-basic', src:'Final Q3',
  stem:'Determine a transformada de Fourier de tempo discreto de $$x[n]=3\\left(\\tfrac14\\right)^{\\!|n|}.$$',
  parts:['Divida a soma em $n=0$ e deduza $X(e^{j\\omega})$ em forma fechada.',
         'Calcule $X(e^{j0})$ e $X(e^{j\\pi})$.',
         'Diga se $X(e^{j\\omega})$ é real para todo $\\omega$, e por quê.'],
  sol:'<b>Dados.</b> Uma sequência geométrica bilateral, multiplicada por uma constante, par em torno de $n=0$.<br>'
     +'<b>Pedido.</b> Sua transformada, dois valores e sua simetria.<br>'
     +'<b>Método.</b> Divida a soma de análise em $n=0$, porque o valor absoluto dá expoentes diferentes nos dois lados. Cada metade é uma série geométrica em $ae^{\\mp j\\omega}$, com $a=\\tfrac14$.<br>'
     +'<b>Solução — parte (a).</b>$$X(e^{j\\omega})=3\\left[\\frac{1}{1-\\tfrac14e^{-j\\omega}}+\\frac{\\tfrac14e^{j\\omega}}{1-\\tfrac14e^{j\\omega}}\\right]=\\frac{3\\left(1-\\tfrac1{16}\\right)}{1-\\tfrac12\\cos\\omega+\\tfrac1{16}}=\\frac{45}{17-8\\cos\\omega}.$$'
     +'<b>Solução — parte (b).</b> $X(e^{j0})=\\dfrac{45}{9}=5$ e $X(e^{j\\pi})=\\dfrac{45}{25}=\\dfrac95=1.8$.<br>'
     +'<b>Solução — parte (c).</b> $x[n]$ é real e par, logo $X(e^{j\\omega})$ deve ser real para todo $\\omega$ — e $45/(17-8\\cos\\omega)$ não tem parte imaginária em nenhum $\\omega$, o que é coerente com isso.<br>'
     +'<b>Verificação.</b> Diretamente, $\\displaystyle\\sum_n3\\left(\\tfrac14\\right)^{|n|}=3\\left[1+2\\sum_{n\\ge1}\\left(\\tfrac14\\right)^{n}\\right]=3\\left[1+\\tfrac23\\right]=5$, o que coincide com $X(e^{j0})$. Em $\\omega=\\pi$, $\\displaystyle3\\left[1+2\\sum_{n\\ge1}\\left(-\\tfrac14\\right)^{n}\\right]=3\\left[1-\\tfrac25\\right]=3\\cdot\\tfrac35=1.8$, o que coincide com o segundo valor.',
  err:'Contar duas vezes a amostra em $n=0$, incluindo-a nas duas metades da divisão, o que acrescenta um termo extra e dá $X(e^{j0})=6$ em vez de $5$.',
  teach:'Insista nas duas verificações por soma direta, em $\\omega=0$ e em $\\omega=\\pi$, antes de confiar na forma fechada. Uma amostra contada duas vezes só aparece em $\\omega=0$; um erro de sinal algébrico ao combinar as duas metades só aparece em $\\omega=\\pi$.' },

{ id:'D6-03', module:'M6', type:'dtft-basic', src:'Final Q3',
  stem:'A sequência $x[n]$ mostrada abaixo vale $1$ para $-3\\le n\\le3$ e é zero nos demais pontos.',
  parts:['Dê o suporte de $x[n]$ e escreva $X(e^{j\\omega})$ como uma razão de senos.',
         'Dê $X(e^{j0})$ e localize os zeros de $X$ dentro de $-\\pi\\le\\omega\\le\\pi$.',
         'Trace $\\left|X(e^{j\\omega})\\right|$ ao longo de um período, marcando os zeros.'],
  figure:()=>{const a=P.Axes({w:1080,h:250,xr:[-5.2,5.2],yr:[-0.4,1.6],xlabel:'n',ylabel:'x[n]',
      pad:{l:50,r:28,t:30,b:34},xstep:1,ystep:1});
    a.stem(disc(n=>Math.abs(n)<=3?1:0,-5,5),{color:C.in,showZero:true}); return a.svg();},
  sol:'<b>Dados.</b> Uma janela retangular de sete uns, centrada em $n=0$.<br>'
     +'<b>Pedido.</b> Sua transformada, seus zeros e seu gráfico.<br>'
     +'<b>Método.</b> Use uma série geométrica finita, porque a sequência tem amostras não nulas consecutivas. Os limites simétricos dão então diretamente uma expressão real.<br>'
     +'<b>Solução — parte (a).</b> O suporte é $-3\\le n\\le3$, sete amostras, e$$X(e^{j\\omega})=\\sum_{n=-3}^{3}e^{-j\\omega n}=\\frac{\\sin(3.5\\,\\omega)}{\\sin(\\omega/2)}.$$'
     +'<b>Solução — parte (b).</b> $X(e^{j0})=7$, o número de uns. Os zeros ocorrem onde $\\sin(3.5\\,\\omega)=0$ mas $\\sin(\\omega/2)\\neq0$, isto é, $3.5\\,\\omega=k\\pi$ com $k\\neq0$; dentro de $-\\pi\\le\\omega\\le\\pi$ isso dá$$\\omega=\\pm\\frac{2\\pi}{7},\\;\\pm\\frac{4\\pi}{7},\\;\\pm\\frac{6\\pi}{7}.$$'
     +'<b>Solução — parte (c).</b> A magnitude cai de $7$ em $\\omega=0$, passa pelos seis zeros acima e chega a $1$ em $\\omega=\\pm\\pi$, como mostrado abaixo.<br>'
     +'<b>Verificação.</b> Diretamente em $\\omega=\\pi$, $\\displaystyle\\sum_{n=-3}^{3}(-1)^{n}=-1+1-1+1-1+1-1=-1$, e a forma fechada dá $\\sin(3.5\\pi)/\\sin(\\pi/2)=-1/1=-1$, logo $\\left|X(e^{j\\pi})\\right|=1$, o que coincide com o gráfico. Os dois caminhos contam sete termos alternados, um partindo da soma e outro da razão de senos.',
  figSol:()=>{const a=P.Axes({w:1080,h:290,xr:[-Math.PI*1.05,Math.PI*1.05],yr:[-0.45,7.8],
      xlabel:'\\omega\\;(\\text{rad/amostra})',ylabel:'|X(e^{j\\omega})|',
      pad:{l:62,r:28,t:34,b:60},xstep:Math.PI/2,ystep:2,xtickfmt:piFmt});
    a.curve(w=>Math.abs(Math.abs(Math.sin(w/2))<1e-7?7:Math.sin(3.5*w)/Math.sin(w/2)),{color:C.out,n:1600});
    [2*Math.PI/7,4*Math.PI/7,6*Math.PI/7,-2*Math.PI/7,-4*Math.PI/7,-6*Math.PI/7]
      .forEach(w=>a.vline(w,{color:C.muted,opacity:.45}));
    return a.svg();},
  err:'Tomar o suporte como $-3\\le n\\le4$, ou contar errado as sete amostras de outro modo, o que desloca cada zero por um fator que não corresponde ao gráfico.',
  teach:'Faça $X(e^{j0})$ ser obtido de duas formas: uma vez como o número de uns na janela, outra como o valor que a razão de senos dá no limite $\\omega\\to0$. Os dois devem dar $7$.' },

{ id:'D6-04', module:'M6', type:'dtft-basic', src:'Final Q3',
  stem:'Determine a transformada de Fourier de tempo discreto de $$x[n]=3\\left(\\tfrac13\\right)^{\\!n-1}u[n-1].$$',
  parts:['Calcule $X(e^{j\\omega})$ diretamente pela soma de análise.',
         'Obtenha $X(e^{j\\omega})$ de uma segunda forma, usando a propriedade de deslocamento no tempo sobre $w[n]=3\\left(\\tfrac13\\right)^{n}u[n]$, e confirme que os dois caminhos coincidem.',
         'Calcule $X(e^{j0})$ e confira-o com a soma da sequência.'],
  sol:'<b>Dados.</b> Uma sequência causal decrescente, atrasada de uma amostra.<br>'
     +'<b>Pedido.</b> Sua transformada, obtida de duas formas.<br>'
     +'<b>Método.</b> Use a análise direta e a propriedade de deslocamento no tempo, para que cada resultado verifique o outro. Na soma direta, substitua $m=n-1$ para obter uma série geométrica unilateral padrão.<br>'
     +'<b>Solução — parte (a).</b> Com $m=n-1$,$$X(e^{j\\omega})=\\sum_{m=0}^{\\infty}3\\left(\\tfrac13\\right)^{m}e^{-j\\omega(m+1)}=e^{-j\\omega}\\sum_{m=0}^{\\infty}3\\left(\\tfrac13e^{-j\\omega}\\right)^{m}=\\frac{3e^{-j\\omega}}{1-\\tfrac13e^{-j\\omega}}.$$'
     +'<b>Solução — parte (b).</b> $W(e^{j\\omega})=\\dfrac{3}{1-\\tfrac13e^{-j\\omega}}$ para $w[n]=3\\left(\\tfrac13\\right)^{n}u[n]$, e $x[n]=w[n-1]$, logo, pela propriedade de deslocamento no tempo,$$X(e^{j\\omega})=e^{-j\\omega}W(e^{j\\omega})=\\frac{3e^{-j\\omega}}{1-\\tfrac13e^{-j\\omega}},$$exatamente a fórmula da parte (a).<br>'
     +'<b>Solução — parte (c).</b>$$X(e^{j0})=\\frac{3}{1-1/3}=\\frac{9}{2}=4.5.$$'
     +'<b>Verificação.</b> Diretamente, $\\displaystyle\\sum_{n=1}^{\\infty}3\\left(\\tfrac13\\right)^{n-1}=3\\sum_{m=0}^{\\infty}\\left(\\tfrac13\\right)^{m}=3\\cdot\\tfrac32=4.5$, o que coincide com a parte (c). Já em $\\omega=\\pi$, a forma fechada dá $X(e^{j\\pi})=\\dfrac{3(-1)}{1+1/3}=-\\dfrac94$, e diretamente $\\displaystyle\\sum_{n=1}^{\\infty}3\\left(\\tfrac13\\right)^{n-1}(-1)^{n}=-3\\sum_{m=0}^{\\infty}\\left(-\\tfrac13\\right)^{m}=-3\\cdot\\tfrac34=-\\dfrac94$, uma concordância independente numa segunda frequência.',
  err:'Aplicar a propriedade de deslocamento no tempo com o sinal algébrico errado, escrevendo $X=e^{j\\omega}W(e^{j\\omega})$ em vez de $e^{-j\\omega}W(e^{j\\omega})$, o que inverte o sentido de toda fase produzida pelo deslocamento.',
  teach:'Exija os dois caminhos na parte (b). A soma direta verifica o sinal algébrico na propriedade de deslocamento, então afirmar que os caminhos coincidem não basta.' },

{ id:'D6-05', module:'M6', type:'dtft-sinu', src:'Final Q3',
  stem:'Trace a transformada de Fourier de tempo discreto de $$x[n]=4\\cos\\!\\left(\\tfrac{\\pi}{3}n\\right)$$em $-\\pi\\le\\omega\\le\\pi$.',
  parts:['Escreva $X(e^{j\\omega})$ como uma soma de impulsos em um período.',
         'Indique num gráfico os pesos e as posições dos impulsos.',
         'Confirme os pesos sintetizando $x[0]$ a partir dos dois impulsos.'],
  sol:'<b>Dados.</b> Um único cosseno de tempo discreto, de amplitude $4$ e frequência $\\tfrac{\\pi}{3}$ rad/amostra.<br>'
     +'<b>Pedido.</b> Seu espectro de raias em um período.<br>'
     +'<b>Método.</b> Use o par de transformadas do cosseno, porque o sinal é um único cosseno multiplicado por uma constante. Em qualquer intervalo de comprimento $2\\pi$, $\\cos(\\omega_0n)\\longleftrightarrow\\pi\\left[\\delta(\\omega-\\omega_0)+\\delta(\\omega+\\omega_0)\\right]$, e a mudança de amplitude decorre da linearidade.<br>'
     +'<b>Solução — parte (a).</b>$$X(e^{j\\omega})=4\\pi\\left[\\delta\\!\\left(\\omega-\\tfrac{\\pi}{3}\\right)+\\delta\\!\\left(\\omega+\\tfrac{\\pi}{3}\\right)\\right],\\qquad-\\pi\\le\\omega\\le\\pi.$$'
     +'<b>Solução — parte (b).</b> Dois impulsos, cada um de peso $4\\pi$, em $\\omega=\\pm\\tfrac{\\pi}{3}$, como mostrado abaixo.<br>'
     +'<b>Verificação.</b> Sintetizando em $n=0$: $x[0]=\\dfrac{1}{2\\pi}\\left[4\\pi+4\\pi\\right]=4$, e diretamente $x[0]=4\\cos(0)=4$, o que coincide sem refazer a transformada.',
  figSol:()=>{const a=P.Axes({w:1080,h:290,xr:[-Math.PI*1.08,Math.PI*1.08],yr:[-2.6,15.4],
      xlabel:'\\omega\\;(\\text{rad/amostra})',ylabel:'X(e^{j\\omega})',
      pad:{l:56,r:28,t:34,b:40},xstep:Math.PI/2,ystep:3,xtickfmt:piFmt});
    [-Math.PI/3,Math.PI/3].forEach(w=>{ a.impulse(w,4*Math.PI,{color:C.mid,label:false});
      a.note(w,4*Math.PI,'4\\pi',{dx:9,dy:-7,tex:true,fs:12,color:C.mid}); });
    return a.svg();},
  err:'Colocar um único impulso em $\\omega=\\pi/3$ e omitir seu par na frequência negativa. Um cosseno real sempre contribui com dois impulsos de mesmo peso.',
  teach:'Peça a verificação por síntese em $n=0$ antes do gráfico. Ela testa o peso do impulso em uma linha.' },

{ id:'D6-06', module:'M6', type:'dtft-sinu', src:'Final Q3',
  stem:'Trace a transformada de Fourier de tempo discreto de $$x[n]=2+3\\cos\\!\\left(\\tfrac{2\\pi}{5}n\\right)$$em $-\\pi\\le\\omega\\le\\pi$.',
  parts:['Escreva $X(e^{j\\omega})$ como uma soma de impulsos em um período.',
         'Dê o peso do impulso em $\\omega=0$ e explique por que ele difere do peso com que o termo em cosseno contribui em cada uma de suas duas frequências.',
         'Trace o espectro, indicando todos os pesos.'],
  sol:'<b>Dados.</b> Uma constante mais um cosseno em $\\tfrac{2\\pi}{5}$ rad/amostra.<br>'
     +'<b>Pedido.</b> O espectro de raias.<br>'
     +'<b>Método.</b> A sequência é a soma de uma constante e de um cosseno, então use os pares de transformadas de cada um separadamente e some os espectros pela linearidade: $1\\longleftrightarrow2\\pi\\delta(\\omega)$ e $\\cos(\\omega_0n)\\longleftrightarrow\\pi\\left[\\delta(\\omega-\\omega_0)+\\delta(\\omega+\\omega_0)\\right]$.<br>'
     +'<b>Solução — parte (a).</b>$$X(e^{j\\omega})=4\\pi\\,\\delta(\\omega)+3\\pi\\left[\\delta\\!\\left(\\omega-\\tfrac{2\\pi}{5}\\right)+\\delta\\!\\left(\\omega+\\tfrac{2\\pi}{5}\\right)\\right],\\qquad-\\pi\\le\\omega\\le\\pi.$$'
     +'<b>Solução — parte (b).</b> O impulso em $\\omega=0$ tem peso $4\\pi$: uma constante de amplitude $A$ tem peso $2\\pi A$ no único ponto $\\omega=0$, enquanto um cosseno de mesma amplitude divide seu peso, $\\pi A$, entre dois pontos. Aqui $A=2$ para a constante dá $2\\pi\\cdot2=4\\pi$, e $A=3$ para o cosseno dá $3\\pi$ em cada um dos pontos $\\omega=\\pm2\\pi/5$.<br>'
     +'<b>Solução — parte (c).</b> Três impulsos: $4\\pi$ em $\\omega=0$ e $3\\pi$ em cada um dos pontos $\\omega=\\pm2\\pi/5$, como mostrado abaixo.<br>'
     +'<b>Verificação.</b> Sintetizando em $n=0$: $x[0]=\\dfrac{1}{2\\pi}\\left[4\\pi+3\\pi+3\\pi\\right]=5$, e diretamente $x[0]=2+3\\cos(0)=5$, o que coincide.',
  figSol:()=>{const a=P.Axes({w:1080,h:300,xr:[-Math.PI*1.08,Math.PI*1.08],yr:[-2.6,15.4],
      xlabel:'\\omega\\;(\\text{rad/amostra})',ylabel:'X(e^{j\\omega})',
      pad:{l:56,r:28,t:34,b:40},xstep:Math.PI/2,ystep:3,xtickfmt:piFmt});
    a.impulse(0,4*Math.PI,{color:C.mid,label:false});
    a.note(0,4*Math.PI,'4\\pi',{dx:9,dy:-7,tex:true,fs:12,color:C.mid});
    [-2*Math.PI/5,2*Math.PI/5].forEach(w=>{ a.impulse(w,3*Math.PI,{color:C.mid,label:false});
      a.note(w,3*Math.PI,'3\\pi',{dx:9,dy:-7,tex:true,fs:12,color:C.mid}); });
    return a.svg();},
  err:'Dar ao impulso em $\\omega=0$ o peso $2\\pi$, como se a constante fosse um termo em cosseno avaliado na frequência zero, e não um termo próprio, de peso $2\\pi A$.',
  teach:'Coloque as duas fórmulas de peso lado a lado: uma constante dá $2\\pi A$ em um ponto, um cosseno dá $\\pi A$ em cada um de dois pontos. O fator dois é o peso único de que uma descrição unilateral precisaria, dividido entre os dois impulsos que um sinal real de fato produz.' },

{ id:'D6-07', module:'M6', type:'dtft-sinu', src:'Final Q3',
  stem:'Determine a transformada de Fourier de tempo discreto de $$x[n]=5\\sin\\!\\left(\\tfrac{3\\pi}{4}n\\right).$$',
  parts:['Deduza o par de impulsos de $\\sin(\\omega_0n)$ a partir do par de impulsos de $e^{j\\omega_0n}$, usando a relação de Euler.',
         'Dê $X(e^{j\\omega})$ para este $x[n]$.',
         'Verifique o resultado sintetizando $x[1]$.'],
  sol:'<b>Dados.</b> Um único seno de tempo discreto, de amplitude $5$ e frequência $\\tfrac{3\\pi}{4}$ rad/amostra.<br>'
     +'<b>Pedido.</b> Sua transformada, com uma amostra sintetizada para verificação.<br>'
     +'<b>Método.</b> Escreva o seno como exponenciais, porque cada exponencial tem um par de transformadas direto em impulsos. Escreva $\\sin(\\omega_0n)=\\dfrac{e^{j\\omega_0n}-e^{-j\\omega_0n}}{2j}$ e transforme cada termo com $e^{j\\omega_0n}\\longleftrightarrow2\\pi\\delta(\\omega-\\omega_0)$.<br>'
     +'<b>Solução — parte (a).</b>$$X_{\\sin}(e^{j\\omega})=\\frac{1}{2j}\\left[2\\pi\\delta(\\omega-\\omega_0)-2\\pi\\delta(\\omega+\\omega_0)\\right]=-j\\pi\\left[\\delta(\\omega-\\omega_0)-\\delta(\\omega+\\omega_0)\\right].$$'
     +'<b>Solução — parte (b).</b> Com $A=5$, $\\omega_0=\\tfrac{3\\pi}{4}$,$$X(e^{j\\omega})=-j5\\pi\\,\\delta\\!\\left(\\omega-\\tfrac{3\\pi}{4}\\right)+j5\\pi\\,\\delta\\!\\left(\\omega+\\tfrac{3\\pi}{4}\\right),$$dois impulsos de mesma magnitude $5\\pi$ em $\\omega=\\pm\\tfrac{3\\pi}{4}$, puramente imaginários e de sinais algébricos opostos — coerente com uma sequência real e ímpar.<br>'
     +'<b>Verificação.</b> Sintetizando em $n=1$:$$x[1]=\\frac{1}{2\\pi}\\left[-j5\\pi\\,e^{j3\\pi/4}+j5\\pi\\,e^{-j3\\pi/4}\\right]=\\frac{5}{2}\\,j\\left[e^{-j3\\pi/4}-e^{j3\\pi/4}\\right]=5\\sin\\!\\left(\\tfrac{3\\pi}{4}\\right)=\\frac{5\\sqrt2}{2},$$o que coincide diretamente com $x[1]=5\\sin(3\\pi/4)$, e não com o valor trivial em $n=0$ que toda sequência ímpar dá.',
  err:'Escrever o par do seno com sinal de mais, $j\\pi\\left[\\delta(\\omega-\\omega_0)+\\delta(\\omega+\\omega_0)\\right]$, que é o par do cosseno com o fator errado, e não um padrão de sinais realmente diferente.',
  teach:'Não use $n=0$ como única verificação, porque toda sequência ímpar dá $x[0]=0$ mesmo quando os pesos estão errados. Use $n=1$ ou um índice posterior.' },

{ id:'D6-08', module:'M6', type:'dtft-sinu', src:'Final Q3',
  stem:'Trace a transformada de Fourier de tempo discreto de $$x[n]=2\\cos\\!\\left(\\tfrac{3\\pi}{2}n\\right)+\\cos\\!\\left(\\tfrac{9\\pi}{4}n\\right)$$em $-\\pi\\le\\omega\\le\\pi$.',
  parts:['Reduza cada frequência ao intervalo $-\\pi\\le\\omega\\le\\pi$ e confirme que a redução não altera $x[n]$ em $n=2$.',
         'Escreva $X(e^{j\\omega})$ como uma soma de impulsos ao longo de um período.',
         'Trace o espectro e confira o peso total com $x[0]$.'],
  sol:'<b>Dados.</b> Dois cossenos cujas frequências dadas estão fora de $-\\pi\\le\\omega\\le\\pi$.<br>'
     +'<b>Pedido.</b> Suas frequências equivalentes dentro de um período e o espectro resultante.<br>'
     +'<b>Método.</b> Reduza as frequências antes de aplicar os pares de transformadas. Para $n$ inteiro, $e^{-j2\\pi n}=1$, logo uma frequência e a mesma frequência deslocada de $2\\pi$ produzem sequências idênticas. Subtraia $2\\pi$ até que cada frequência esteja em $-\\pi\\le\\omega\\le\\pi$.<br>'
     +'<b>Solução — parte (a).</b> $\\tfrac{3\\pi}{2}-2\\pi=-\\tfrac{\\pi}{2}$, e $\\cos$ é par, logo $\\cos\\!\\left(\\tfrac{3\\pi}{2}n\\right)=\\cos\\!\\left(\\tfrac{\\pi}{2}n\\right)$. Além disso, $\\tfrac{9\\pi}{4}-2\\pi=\\tfrac{\\pi}{4}$, logo $\\cos\\!\\left(\\tfrac{9\\pi}{4}n\\right)=\\cos\\!\\left(\\tfrac{\\pi}{4}n\\right)$. Em $n=2$: $\\cos(3\\pi)=-1=\\cos(\\pi)$ e $\\cos\\!\\left(\\tfrac{9\\pi}{2}\\right)=\\cos\\!\\left(\\tfrac{\\pi}{2}\\right)=0$, ambos coincidindo com as formas reduzidas.<br>'
     +'<b>Solução — parte (b).</b>$$X(e^{j\\omega})=2\\pi\\left[\\delta\\!\\left(\\omega-\\tfrac{\\pi}{2}\\right)+\\delta\\!\\left(\\omega+\\tfrac{\\pi}{2}\\right)\\right]+\\pi\\left[\\delta\\!\\left(\\omega-\\tfrac{\\pi}{4}\\right)+\\delta\\!\\left(\\omega+\\tfrac{\\pi}{4}\\right)\\right].$$'
     +'<b>Solução — parte (c).</b> Quatro impulsos: $2\\pi$ em $\\omega=\\pm\\tfrac{\\pi}{2}$ e $\\pi$ em $\\omega=\\pm\\tfrac{\\pi}{4}$, como mostrado abaixo.<br>'
     +'<b>Verificação.</b> Sintetizando em $n=0$: $x[0]=\\dfrac{1}{2\\pi}\\left[2\\pi+2\\pi+\\pi+\\pi\\right]=3$, e diretamente $x[0]=2\\cos(0)+\\cos(0)=3$, o que coincide.',
  figSol:()=>{const a=P.Axes({w:1080,h:300,xr:[-Math.PI*1.08,Math.PI*1.08],yr:[-1.2,7.2],
      xlabel:'\\omega\\;(\\text{rad/amostra})',ylabel:'X(e^{j\\omega})',
      pad:{l:56,r:28,t:34,b:40},xstep:Math.PI/4,ystep:2,xtickfmt:piFmt});
    [-Math.PI/2,Math.PI/2].forEach(w=>{ a.impulse(w,2*Math.PI,{color:C.mid,label:false});
      a.note(w,2*Math.PI,'2\\pi',{dx:9,dy:-7,tex:true,fs:12,color:C.mid}); });
    [-Math.PI/4,Math.PI/4].forEach(w=>{ a.impulse(w,Math.PI,{color:C.mid,label:false});
      a.note(w,Math.PI,'\\pi',{dx:9,dy:-7,tex:true,fs:12,color:C.mid}); });
    return a.svg();},
  err:'Traçar os impulsos diretamente nas frequências dadas, $3\\pi/2$ e $9\\pi/4$, fora do período pedido para o espectro, em vez de reduzi-las primeiro.',
  teach:'Confira a redução de frequência em um inteiro antes de desenhar os impulsos. A concordância em um índice não prova a igualdade para todo $n$, mas a discordância a refuta.' },

{ id:'D6-09', module:'M6', type:'dtft-lti', src:'Final Q3',
  stem:'Um sistema LIT de tempo discreto tem resposta ao impulso $h[n]=\\left(\\tfrac12\\right)^{\\!n}u[n]$ e entrada $x[n]=\\cos\\!\\left(\\tfrac{\\pi}{2}n\\right)$.',
  parts:['Dê $H(e^{j\\omega})$.',
         'Calcule $H$ em $\\omega=\\tfrac{\\pi}{2}$ e escreva $y[n]$ na forma de amplitude e fase.',
         'Confira $\\left|H(e^{j\\pi/2})\\right|$ usando $\\left|H(e^{j\\omega})\\right|^{2}=H(e^{j\\omega})H^{*}(e^{j\\omega})$.'],
  sol:'<b>Dados.</b> Um sistema de um polo excitado por um cosseno em $\\tfrac{\\pi}{2}$ rad/amostra.<br>'
     +'<b>Pedido.</b> $y[n]$, pela resposta em frequência avaliada em uma frequência.<br>'
     +'<b>Método.</b> Use a propriedade de autofunção das senoides, porque um sistema LIT altera apenas a amplitude e a fase de uma senoide: $y[n]=\\left|H(e^{j\\omega_0})\\right|\\cos\\!\\left(\\omega_0n+\\angle H(e^{j\\omega_0})\\right)$.<br>'
     +'<b>Solução — parte (a).</b>$$H(e^{j\\omega})=\\frac{1}{1-\\tfrac12e^{-j\\omega}}.$$'
     +'<b>Solução — parte (b).</b> Em $\\omega=\\tfrac{\\pi}{2}$, $e^{-j\\pi/2}=-j$, logo$$H\\!\\left(e^{j\\pi/2}\\right)=\\frac{1}{1+\\tfrac{j}{2}}=\\frac{1-\\tfrac{j}{2}}{1+\\tfrac14}=\\frac45-\\frac{2}{5}j.$$Sua magnitude é $\\dfrac{2}{\\sqrt5}\\approx0.8944$ e sua fase é $-\\arctan\\!\\left(\\tfrac12\\right)\\approx-0.4636$ rad, logo$$y[n]=\\frac{2}{\\sqrt5}\\cos\\!\\left(\\tfrac{\\pi}{2}n-\\arctan\\tfrac12\\right).$$'
     +'<b>Verificação.</b> $\\left|H(e^{j\\omega})\\right|^{2}=\\dfrac{1}{\\left|1-\\tfrac12e^{-j\\omega}\\right|^{2}}=\\dfrac{1}{1-\\cos\\omega+\\tfrac14}$. Em $\\omega=\\tfrac{\\pi}{2}$, $\\cos\\omega=0$, logo $\\left|H\\right|^{2}=\\dfrac{1}{1.25}=0.8$, e $\\sqrt{0.8}=\\dfrac{2}{\\sqrt5}$, o que coincide com a parte (b) por um caminho que nunca divide dois números complexos.',
  err:'Avaliar $H$ em $\\omega=0$ e informar o ganho CC, $2$, no lugar do ganho na frequência de entrada $\\omega=\\pi/2$. A resposta em frequência é uma função da frequência, não um único número.',
  teach:'Faça a verificação pelo quadrado da magnitude antes de aceitar a forma de amplitude e fase. É um cálculo realmente diferente da divisão complexa da parte (b), e não uma repetição dela.' },

{ id:'D6-10', module:'M6', type:'dtft-lti', src:'Final Q3',
  stem:'Um sistema LIT de tempo discreto tem resposta ao impulso $$h[n]=\\delta[n]-\\delta[n-1].$$',
  parts:['Dê $H(e^{j\\omega})$ e mostre que $\\left|H(e^{j\\omega})\\right|=2\\left|\\sin(\\omega/2)\\right|$.',
         'Dê $\\left|H\\right|$ em $\\omega=0$ e em $\\omega=\\pi$, e diga que tipo de filtro é este.',
         'Trace $\\left|H(e^{j\\omega})\\right|$ ao longo de um período.'],
  sol:'<b>Dados.</b> Um filtro de primeira diferença com dois coeficientes.<br>'
     +'<b>Pedido.</b> Sua resposta de magnitude e seu tipo.<br>'
     +'<b>Método.</b> Calcule $H(e^{j\\omega})H^{*}(e^{j\\omega})$, porque esse produto é o quadrado da magnitude e permanece real. Isso evita tirar a raiz quadrada de uma expressão complexa.<br>'
     +'<b>Solução — parte (a).</b> $H(e^{j\\omega})=1-e^{-j\\omega}$, e$$\\left|H(e^{j\\omega})\\right|^{2}=\\left(1-e^{-j\\omega}\\right)\\left(1-e^{j\\omega}\\right)=2-2\\cos\\omega=4\\sin^{2}\\!\\left(\\tfrac{\\omega}{2}\\right),$$logo $\\left|H(e^{j\\omega})\\right|=2\\left|\\sin(\\omega/2)\\right|$.<br>'
     +'<b>Solução — parte (b).</b> $\\left|H(e^{j0})\\right|=0$ e $\\left|H(e^{j\\pi})\\right|=2$. Um sistema que bloqueia completamente uma constante e deixa passar a sequência mais rápida com o maior ganho é um <b>filtro passa-altas</b>.<br>'
     +'<b>Solução — parte (c).</b> A magnitude sobe de $0$ em $\\omega=0$ até $2$ em $\\omega=\\pm\\pi$, como mostrado abaixo.<br>'
     +'<b>Verificação.</b> $\\left|H(e^{j\\omega})\\right|=\\left|1-e^{-j\\omega}\\right|$ é o comprimento da corda de $e^{-j\\omega}$ até $1$ no círculo unitário. Essa corda tem comprimento $2\\sin(\\theta/2)$ para dois pontos separados pelo ângulo $\\theta$ num círculo de raio $1$; aqui $\\theta=\\omega$, o que coincide com $2\\left|\\sin(\\omega/2)\\right|$ por um argumento geométrico que nunca expande o produto de duas exponenciais.',
  figSol:()=>{const a=P.Axes({w:1080,h:290,xr:[-Math.PI*1.05,Math.PI*1.05],yr:[-0.25,2.6],
      xlabel:'\\omega\\;(\\text{rad/amostra})',ylabel:'|H(e^{j\\omega})|',
      pad:{l:62,r:28,t:34,b:40},xstep:Math.PI/2,ystep:0.5,xtickfmt:piFmt});
    a.curve(w=>2*Math.abs(Math.sin(w/2)),{color:C.h,n:1200});
    return a.svg();},
  err:'Calcular $\\left|1-e^{-j\\omega}\\right|$ como $1-\\left|e^{-j\\omega}\\right|=1-1=0$ para todo $\\omega$, tratando a magnitude de uma diferença como a diferença de duas magnitudes.',
  teach:'Este filtro é o correspondente em tempo discreto de um diferenciador: elimina completamente uma constante e deixa maior a parte de variação mais rápida de uma sequência, apenas com mudança de escala e deslocamento de fase.' },

{ id:'D6-11', module:'M6', type:'dtft-lti', src:'Final Q3',
  stem:'Um sistema LIT de tempo discreto tem resposta ao impulso $h[n]=\\left(\\tfrac14\\right)^{\\!n}u[n]$ e entrada $x[n]=\\left(\\tfrac12\\right)^{\\!n}u[n]$.',
  parts:['Dê $X(e^{j\\omega})$, $H(e^{j\\omega})$ e $Y(e^{j\\omega})$.',
         'Recupere $y[n]$ por frações parciais.',
         'Confira $y[0]$ e $y[1]$ diretamente com a soma de convolução.'],
  sol:'<b>Dados.</b> Duas sequências geométricas causais, de razões $\\tfrac12$ e $\\tfrac14$.<br>'
     +'<b>Pedido.</b> A saída, pelo domínio da frequência.<br>'
     +'<b>Método.</b> Use a propriedade da convolução, porque a sequência pedida é uma convolução. Multiplique as transformadas, separe o produto racional em termos de primeira ordem em $z=e^{-j\\omega}$ e inverta cada termo com o par padrão.<br>'
     +'<b>Solução — parte (a).</b>$$X=\\frac{1}{1-\\tfrac12e^{-j\\omega}},\\qquad H=\\frac{1}{1-\\tfrac14e^{-j\\omega}},\\qquad Y=\\frac{1}{\\left(1-\\tfrac12e^{-j\\omega}\\right)\\left(1-\\tfrac14e^{-j\\omega}\\right)}.$$'
     +'<b>Solução — parte (b).</b> Com $z=e^{-j\\omega}$, $a=\\tfrac12$, $b=\\tfrac14$,$$\\frac{1}{(1-az)(1-bz)}=\\frac{A}{1-az}+\\frac{B}{1-bz},\\qquad A=\\frac{a}{a-b}=2,\\quad B=\\frac{b}{b-a}=-1,$$logo$$y[n]=2\\left(\\tfrac12\\right)^{\\!n}u[n]-\\left(\\tfrac14\\right)^{\\!n}u[n].$$'
     +'<b>Verificação.</b> $y[0]=2-1=1$, e diretamente pela soma de convolução $y[0]=x[0]h[0]=1\\cdot1=1$, o que coincide. $y[1]=2\\left(\\tfrac12\\right)-\\tfrac14=\\tfrac34$, e diretamente $y[1]=x[0]h[1]+x[1]h[0]=\\tfrac14+\\tfrac12=\\tfrac34$, o que coincide numa segunda amostra, independente.',
  err:'Determinar $A$ e $B$ tratando $z$ como uma variável que pode valer $0$ ou $1$; o caminho confiável é eliminar os denominadores e igualar coeficientes, ou fazer $z=1/a$ e depois $z=1/b$ na equação sem denominadores.',
  teach:'Coloque isto ao lado da mesma convolução feita amostra por amostra no Módulo 3. Ver uma resposta chegar por dois caminhos é o que convence o aluno de que a transformada é um atalho, e não um assunto à parte.' },

{ id:'D6-12', module:'M6', type:'dtft-lti', src:'Final Q3',
  stem:'Um filtro de média com dois coeficientes tem resposta ao impulso $$h[n]=\\tfrac12\\delta[n]+\\tfrac12\\delta[n-1],$$e sua entrada é $x[n]=\\cos\\!\\left(\\tfrac{\\pi}{3}n\\right)$.',
  parts:['Escreva $H(e^{j\\omega})=e^{-j\\omega/2}\\cos(\\omega/2)$ e calcule-a em $\\omega=\\tfrac{\\pi}{3}$.',
         'Escreva $y[n]$ na forma de amplitude e fase.',
         'Escreva $Y(e^{j\\omega})$ como um par de impulsos ponderados e trace $\\left|Y(e^{j\\omega})\\right|$.'],
  sol:'<b>Dados.</b> Uma média simétrica de duas amostras, excitada por um cosseno em $\\tfrac{\\pi}{3}$ rad/amostra.<br>'
     +'<b>Pedido.</b> $y[n]$ e o espectro da saída.<br>'
     +'<b>Método.</b> Use a propriedade de autofunção das senoides, porque a entrada contém uma única frequência. Coloque em evidência a exponencial do ponto médio para que o fator restante seja real, avalie $H$ nessa frequência e multiplique esse valor nos dois impulsos de $X$.<br>'
     +'<b>Solução — parte (a).</b>$$H(e^{j\\omega})=\\tfrac12\\left(1+e^{-j\\omega}\\right)=\\tfrac12e^{-j\\omega/2}\\left(e^{j\\omega/2}+e^{-j\\omega/2}\\right)=e^{-j\\omega/2}\\cos\\!\\left(\\tfrac{\\omega}{2}\\right).$$Em $\\omega=\\tfrac{\\pi}{3}$: $H\\!\\left(e^{j\\pi/3}\\right)=e^{-j\\pi/6}\\cos\\!\\left(\\tfrac{\\pi}{6}\\right)=\\dfrac{\\sqrt3}{2}\\,e^{-j\\pi/6}$.<br>'
     +'<b>Solução — parte (b).</b>$$y[n]=\\frac{\\sqrt3}{2}\\cos\\!\\left(\\tfrac{\\pi}{3}n-\\tfrac{\\pi}{6}\\right).$$'
     +'<b>Solução — parte (c).</b> $X(e^{j\\omega})=\\pi\\left[\\delta\\!\\left(\\omega-\\tfrac{\\pi}{3}\\right)+\\delta\\!\\left(\\omega+\\tfrac{\\pi}{3}\\right)\\right]$ e, multiplicando cada impulso por $H$ avaliada na sua própria posição,$$Y(e^{j\\omega})=\\frac{\\sqrt3\\pi}{2}\\,e^{-j\\pi/6}\\,\\delta\\!\\left(\\omega-\\tfrac{\\pi}{3}\\right)+\\frac{\\sqrt3\\pi}{2}\\,e^{j\\pi/6}\\,\\delta\\!\\left(\\omega+\\tfrac{\\pi}{3}\\right),$$logo $\\left|Y(e^{j\\omega})\\right|$ são dois impulsos de mesmo peso $\\tfrac{\\sqrt3\\pi}{2}$ em $\\omega=\\pm\\tfrac{\\pi}{3}$, como mostrado abaixo.<br>'
     +'<b>Verificação.</b> $y[0]=\\tfrac12x[0]+\\tfrac12x[-1]=\\tfrac12\\cos(0)+\\tfrac12\\cos\\!\\left(-\\tfrac{\\pi}{3}\\right)=\\tfrac12+\\tfrac14=\\tfrac34$, calculado diretamente pela média de dois coeficientes. Pela parte (b), $y[0]=\\dfrac{\\sqrt3}{2}\\cos\\!\\left(-\\tfrac{\\pi}{6}\\right)=\\dfrac{\\sqrt3}{2}\\cdot\\dfrac{\\sqrt3}{2}=\\dfrac34$, o que coincide.',
  figSol:()=>{const a=P.Axes({w:1080,h:290,xr:[-Math.PI*1.08,Math.PI*1.08],yr:[-0.7,3.6],
      xlabel:'\\omega\\;(\\text{rad/amostra})',ylabel:'|Y(e^{j\\omega})|',
      pad:{l:60,r:28,t:34,b:40},xstep:Math.PI/2,ystep:1,xtickfmt:piFmt});
    const wgt = Math.sqrt(3)*Math.PI/2;
    [-Math.PI/3,Math.PI/3].forEach(w=>{ a.impulse(w,wgt,{color:C.out,label:false});
      a.note(w,wgt,'\\tfrac{\\sqrt{3}}{2}\\pi',{dx:9,dy:-7,tex:true,fs:12,color:C.out}); });
    return a.svg();},
  err:'Avaliar $H$ em $\\omega=0$, o ganho CC da média de dois coeficientes, igual a $1$, em vez da frequência de entrada $\\omega=\\pi/3$, e informar $y[n]=x[n]$ inalterado.',
  teach:'Esta é a habilidade em uma linha: os dois impulsos da entrada, cada um multiplicado pela resposta em frequência avaliada na sua própria posição, dão os dois impulsos da saída.' },

{ id:'D6-13', module:'M6', type:'dtft-inv',
  stem:'Determine $x[n]$ quando $$X(e^{j\\omega})=\\begin{cases}1,&|\\omega|\\le\\tfrac{\\pi}{3},\\\\[2pt]0,&\\tfrac{\\pi}{3}<|\\omega|\\le\\pi,\\end{cases}$$repetida com período $2\\pi$.',
  parts:['Calcule $x[n]$ pela integral de síntese, para $n\\neq0$.',
         'Dê $x[0]$ de duas formas: como o limite da fórmula da parte (a) e como a média do espectro ao longo de um período.',
         'Trace $x[n]$ para $-8\\le n\\le8$.'],
  sol:'<b>Dados.</b> Um espectro passa-baixas ideal com frequência de corte $\\tfrac{\\pi}{3}$.<br>'
     +'<b>Pedido.</b> A sequência correspondente.<br>'
     +'<b>Método.</b> Use a integral de síntese, porque o espectro é dado e a sequência é pedida. Integre ao longo de um período; o integrando só é não nulo na banda de passagem.<br>'
     +'<b>Solução — parte (a).</b> Para $n\\neq0$,$$x[n]=\\frac{1}{2\\pi}\\int_{-\\pi/3}^{\\pi/3}e^{j\\omega n}\\,\\d\\omega=\\frac{1}{2\\pi}\\cdot\\frac{e^{j\\pi n/3}-e^{-j\\pi n/3}}{jn}=\\frac{\\sin(\\pi n/3)}{\\pi n}.$$'
     +'<b>Solução — parte (b).</b> Em $n=0$ o integrando vale $1$ em toda a banda de passagem, logo $x[0]=\\dfrac{1}{2\\pi}\\cdot\\dfrac{2\\pi}{3}=\\dfrac13$, que também é $\\displaystyle\\lim_{n\\to0}\\frac{\\sin(\\pi n/3)}{\\pi n}=\\frac{\\pi/3}{\\pi}=\\frac13$. De forma independente, a média do espectro ao longo de um período é a largura da banda de passagem dividida por $2\\pi$: $\\dfrac{2\\pi/3}{2\\pi}=\\dfrac13$, o que coincide sem calcular nenhum limite.<br>'
     +'<b>Solução — parte (c).</b> Uma sequência bilateral em forma de sinc, que decai lentamente, traçada abaixo.<br>'
     +'<b>Verificação.</b> A sequência é real e par, o que coincide com o espectro real e par, e decai como $1/|n|$ em vez de chegar a zero — um filtro passa-baixas ideal tem resposta ao impulso de suporte infinito, em tempo discreto exatamente como em tempo contínuo.',
  figSol:()=>{const x=n=>n===0?1/3:Math.sin(Math.PI*n/3)/(Math.PI*n);
    const a=P.Axes({w:1080,h:290,xr:[-8.6,8.6],yr:[-0.24,0.45],xlabel:'n',ylabel:'x[n]',
      pad:{l:54,r:28,t:32,b:34},xstep:2,ystep:0.1});
    a.stem(disc(x,-8,8),{color:C.out,showZero:true}); return a.svg();},
  err:'Esquecer o fator $1/2\\pi$ na integral de síntese e informar $x[n]=\\sin(\\pi n/3)/n$ — cada amostra fica grande demais por um fator $\\pi$.',
  teach:'Insista na verificação de $x[0]$ pela média do espectro antes de confiar em qualquer outro valor. Ela ocupa uma linha e não depende de calcular um limite.' },

{ id:'D6-14', module:'M6', type:'dtft-inv',
  stem:'Determine $x[n]$ quando $$X(e^{j\\omega})=4-e^{-j\\omega}+2e^{-j3\\omega}.$$',
  parts:['Dê $x[n]$.',
         'Dê o suporte de $x[n]$ e o valor de $\\sum_n x[n]$.'],
  sol:'<b>Dados.</b> Um polinômio finito em $e^{-j\\omega}$.<br>'
     +'<b>Pedido.</b> A sequência.<br>'
     +'<b>Método.</b> Use o par da amostra unitária deslocada, porque o espectro é uma soma finita de exponenciais. Associe cada termo $c\\,e^{-j\\omega n_0}$ a $c\\,\\delta[n-n_0]$ e mantenha o sinal algébrico do atraso.<br>'
     +'<b>Solução — parte (a).</b>$$x[n]=4\\delta[n]-\\delta[n-1]+2\\delta[n-3],$$isto é, $x[0]=4$, $x[1]=-1$, $x[2]=0$, $x[3]=2$, e zero nos demais pontos.<br>'
     +'<b>Solução — parte (b).</b> O suporte é $0\\le n\\le3$, e $\\displaystyle\\sum_n x[n]=4-1+0+2=5$.<br>'
     +'<b>Verificação.</b> $X(e^{j0})=4-1+2=5$, o que coincide com a soma, como deve ser. Em $\\omega=\\pi$, a forma fechada dá $X(e^{j\\pi})=4-(-1)+2(-1)=3$, e diretamente pela sequência, $\\displaystyle\\sum_n x[n](-1)^{n}=4+1+0-2=3$, uma concordância independente numa segunda frequência.',
  err:'Colocar o coeficiente $2$ em $n=-3$, lendo o sinal de menos no expoente como uma reflexão do índice. O expoente já carrega o sinal algébrico do atraso: $e^{-j3\\omega}$ corresponde a $\\delta[n-3]$.',
  teach:'Uma sequência de comprimento finito e um polinômio em $e^{-j\\omega}$ são o mesmo objeto escrito de duas formas. Estabelecer isso com uma verificação em dois pontos, $\\omega=0$ e $\\omega=\\pi$, torna imediata a resposta em frequência de todo filtro FIR do módulo.' },

{ id:'D6-15', module:'M6', type:'dtft-inv',
  stem:'O espectro $X(e^{j\\omega})$ mostrado abaixo é um período de uma função periódica.',
  parts:['Leia na figura a altura e a frequência de corte de $X(e^{j\\omega})$ e escreva-o como uma fórmula.',
         'Calcule $x[n]$ para $n\\neq0$ pela integral de síntese.',
         'Dê $x[0]$ e confira-o com a média do espectro lida diretamente na figura.'],
  figure:()=>{const a=P.Axes({w:1080,h:280,xr:[-Math.PI*1.08,Math.PI*1.08],yr:[-0.3,2.7],
      xlabel:'\\omega\\;(\\text{rad/amostra})',ylabel:'X(e^{j\\omega})',
      pad:{l:56,r:28,t:32,b:40},xstep:Math.PI/2,ystep:1,xtickfmt:piFmt});
    a.poly([[-Math.PI,0],[-Math.PI/2,0],[-Math.PI/2,2],[Math.PI/2,2],[Math.PI/2,0],[Math.PI,0]],{color:C.mid});
    return a.svg();},
  sol:'<b>Dados.</b> Um espectro retangular, lido no gráfico e não numa fórmula do enunciado.<br>'
     +'<b>Pedido.</b> A sequência a que ele pertence.<br>'
     +'<b>Método.</b> O gráfico mostra um espectro passa-baixas ideal, então leia primeiro nos eixos sua altura e sua frequência de corte. Depois aplique a integral de síntese a um espectro retangular.<br>'
     +'<b>Solução — parte (a).</b> A figura mostra um patamar de altura $2$ em $|\\omega|\\le\\tfrac{\\pi}{2}$ e zero nos demais pontos, logo$$X(e^{j\\omega})=\\begin{cases}2,&|\\omega|\\le\\tfrac{\\pi}{2},\\\\[2pt]0,&\\tfrac{\\pi}{2}<|\\omega|\\le\\pi.\\end{cases}$$'
     +'<b>Solução — parte (b).</b> Para $n\\neq0$,$$x[n]=\\frac{1}{2\\pi}\\int_{-\\pi/2}^{\\pi/2}2\\,e^{j\\omega n}\\,\\d\\omega=\\frac{2\\sin(\\pi n/2)}{\\pi n}.$$'
     +'<b>Solução — parte (c).</b> $x[0]=\\dfrac{1}{2\\pi}\\cdot2\\cdot\\pi=1$.<br>'
     +'<b>Verificação.</b> A área sob o patamar, lida na figura, é altura vezes largura: $2\\times\\pi=2\\pi$. Dividir por $2\\pi$ dá a média do espectro, $1$, o que coincide com $x[0]$ sem calcular o limite da parte (b).',
  figSol:()=>{const x=n=>n===0?1:2*Math.sin(Math.PI*n/2)/(Math.PI*n);
    const a=P.Axes({w:1080,h:270,xr:[-8.6,8.6],yr:[-0.5,1.35],xlabel:'n',ylabel:'x[n]',
      pad:{l:50,r:28,t:30,b:34},xstep:2,ystep:0.5});
    a.stem(disc(x,-8,8),{color:C.out,showZero:true}); return a.svg();},
  err:'Ler a frequência de corte como $\\pi/4$ em vez de $\\pi/2$, por avaliar mal o espaçamento das marcas, o que divide por dois o argumento em todas as fórmulas seguintes.',
  teach:'Faça a altura e a frequência de corte serem anotadas como dois números, em voz alta, antes de montar a integral. Uma figura lida sem cuidado propaga um número errado pela solução inteira.' },

{ id:'D6-16', module:'M6', type:'dtft-inv',
  stem:'Determine $x[n]$ quando $$X(e^{j\\omega})=e^{-j\\omega}\\left(1+\\cos\\omega\\right).$$',
  parts:['Expanda $X(e^{j\\omega})$ numa soma de termos $e^{-j\\omega n_0}$.',
         'Leia $x[n]$ na expansão.',
         'Confirme o resultado em $\\omega=0$ e em $\\omega=\\pi$, comparando com a forma original.'],
  sol:'<b>Dados.</b> Um espectro escrito como o produto de um deslocamento por um colchete com cosseno.<br>'
     +'<b>Pedido.</b> A sequência.<br>'
     +'<b>Método.</b> Reescreva o espectro como potências de $e^{-j\\omega}$, porque cada potência identifica uma amostra unitária atrasada. Expanda $\\cos\\omega$ pela relação de Euler, multiplique pelo fator $e^{-j\\omega}$ da frente e agrupe as potências iguais.<br>'
     +'<b>Solução — parte (a).</b> $\\cos\\omega=\\tfrac12\\left(e^{j\\omega}+e^{-j\\omega}\\right)$, logo$$X(e^{j\\omega})=e^{-j\\omega}+e^{-j\\omega}\\cos\\omega=e^{-j\\omega}+\\tfrac12\\left(1+e^{-2j\\omega}\\right)=\\tfrac12+e^{-j\\omega}+\\tfrac12e^{-2j\\omega}.$$'
     +'<b>Solução — parte (b).</b>$$x[n]=\\tfrac12\\delta[n]+\\delta[n-1]+\\tfrac12\\delta[n-2].$$'
     +'<b>Verificação.</b> Em $\\omega=0$: a forma original dá $1\\cdot(1+1)=2$, e a expansão dá $\\tfrac12+1+\\tfrac12=2$. Em $\\omega=\\pi$: a forma original dá $(-1)(1-1)=0$, e a expansão dá $\\tfrac12+(-1)+\\tfrac12=0$. As duas frequências concordam por dois caminhos independentes, o que uma verificação só em $\\omega=0$ não teria detectado — um erro de deslocamento dentro do colchete deixa $X(e^{j0})$ inalterado, mas afasta $X(e^{j\\pi})$ de zero.',
  figSol:()=>{const a=P.Axes({w:1080,h:260,xr:[-1.6,3.6],yr:[-0.25,1.35],xlabel:'n',ylabel:'x[n]',
      pad:{l:50,r:28,t:30,b:34},xstep:1,ystep:0.5});
    a.stem([[0,0.5],[1,1],[2,0.5]],{color:C.out,showZero:true}); return a.svg();},
  err:'Expandir $\\cos\\omega$ corretamente, mas esquecer o fator $e^{-j\\omega}$ da frente, e informar $x[n]=\\tfrac12\\delta[n+1]+\\delta[n]+\\tfrac12\\delta[n-1]$ — a sequência inteira adiantada de uma amostra.',
  teach:'Duas verificações, em $\\omega=0$ e em $\\omega=\\pi$, detectam um erro de deslocamento que uma única verificação em $\\omega=0$ deixaria passar por completo.' },

{ id:'D6-17', module:'M6', type:'dtft-prop',
  stem:'Seja $x[n]$ uma sequência real com transformada $X(e^{j\\omega})=\\displaystyle\\sum_n x[n]e^{-j\\omega n}$.',
  parts:['Prove que $X(e^{-j\\omega})=X^{*}(e^{j\\omega})$, diretamente pela soma de análise.',
         'Para $x[n]=\\left(\\tfrac13\\right)^{\\!n}u[n]$, escreva $X(e^{j\\pi/3})$ na forma $p+jq$, e escreva $X(e^{-j\\pi/3})$ da mesma forma, por substituição direta.',
         'Confirme que os dois valores da parte (b) são complexos conjugados e explique por que meio período basta para descrever o espectro de uma sequência real, mas não o de uma sequência complexa.'],
  sol:'<b>Dados.</b> A definição geral da transformada, aplicada primeiro de forma abstrata e depois a uma sequência causal.<br>'
     +'<b>Pedido.</b> Uma identidade geral e sua confirmação numa frequência específica.<br>'
     +'<b>Método.</b> Parta da soma de análise, porque a simetria pedida decorre diretamente da conjugação. Conjugue termo a termo; como $x[n]$ é real, $x^{*}[n]=x[n]$, e só a exponencial muda.<br>'
     +'<b>Solução — parte (a).</b>$$X^{*}(e^{j\\omega})=\\sum_n x^{*}[n]e^{j\\omega n}=\\sum_n x[n]e^{-j(-\\omega)n}=X(e^{-j\\omega}),$$usando $x^{*}[n]=x[n]$ no passo do meio e simplesmente lendo $e^{j\\omega n}$ como $e^{-j(-\\omega)n}$ no último.<br>'
     +'<b>Solução — parte (b).</b> $X(e^{j\\omega})=\\dfrac{1}{1-\\tfrac13e^{-j\\omega}}$. Em $\\omega=\\tfrac{\\pi}{3}$, $e^{-j\\pi/3}=\\tfrac12-j\\tfrac{\\sqrt3}{2}$, logo $1-\\tfrac13e^{-j\\pi/3}=\\tfrac56+j\\tfrac{\\sqrt3}{6}$, e$$X\\!\\left(e^{j\\pi/3}\\right)=\\frac{1}{\\tfrac56+j\\tfrac{\\sqrt3}{6}}=\\frac{6}{5+j\\sqrt3}=\\frac{6(5-j\\sqrt3)}{28}=\\frac{15-3\\sqrt3\\,j}{14}.$$Pela mesma substituição em $\\omega=-\\tfrac{\\pi}{3}$, $e^{j\\pi/3}=\\tfrac12+j\\tfrac{\\sqrt3}{2}$, logo $1-\\tfrac13e^{j\\pi/3}=\\tfrac56-j\\tfrac{\\sqrt3}{6}$, e$$X\\!\\left(e^{-j\\pi/3}\\right)=\\frac{6}{5-j\\sqrt3}=\\frac{6(5+j\\sqrt3)}{28}=\\frac{15+3\\sqrt3\\,j}{14}.$$'
     +'<b>Solução — parte (c).</b> Os dois valores são $\\dfrac{15\\mp3\\sqrt3\\,j}{14}$, conjugados exatos um do outro, o que coincide com a parte (a) neste par de frequências. Como $-\\pi\\le\\omega<0$ fica determinado por $0\\le\\omega\\le\\pi$ pela conjugação, uma sequência real só precisa de meio período; uma sequência complexa não tem essa relação entre as duas metades, então as duas devem ser dadas.<br>'
     +'<b>Verificação.</b> $\\left|X(e^{j\\omega})\\right|^{2}=X(e^{j\\omega})X^{*}(e^{j\\omega})=\\dfrac{1}{1-\\tfrac23\\cos\\omega+\\tfrac19}$ depende de $\\omega$ apenas por meio de $\\cos\\omega$, que é par, logo $\\left|X(e^{j\\omega})\\right|$ é par em <em>todo</em> $\\omega$ — uma afirmação geral, mais forte que a única concordância numérica da parte (c).',
  err:'Verificar a simetria conjugada comparando apenas as duas magnitudes, $\\left|X(e^{j\\pi/3})\\right|=\\left|X(e^{-j\\pi/3})\\right|$, sem conferir também que as fases são iguais e opostas — a igualdade das magnitudes, sozinha, não estabelece que os dois valores são conjugados.',
  teach:'Exija o argumento geral em forma fechada da etapa de Verificação, e não apenas o par numérico. É a diferença entre uma propriedade verificada uma vez e uma propriedade provada para todas as frequências de uma só vez.' },

{ id:'D6-18', module:'M6', type:'dtft-prop',
  stem:'Seja $x[n]=\\delta[n+1]-\\delta[n-1]$.',
  parts:['Dê $X(e^{j\\omega})$ e confirme que $X(e^{j0})=0$.',
         'Aplique a propriedade da primeira diferença para obter $W(e^{j\\omega})$ de $w[n]=x[n]-x[n-1]$, e confira com $w[n]$ escrita diretamente.',
         'Aplique a propriedade de acumulação para obter $Y(e^{j\\omega})$ de $y[n]=\\displaystyle\\sum_{k=-\\infty}^{n}x[k]$, e confira com $y[n]$ escrita diretamente.'],
  sol:'<b>Dados.</b> Uma sequência de duas amostras com soma nula.<br>'
     +'<b>Pedido.</b> Sua primeira diferença e sua soma cumulativa, cada uma de duas formas.<br>'
     +'<b>Método.</b> Use as propriedades da primeira diferença e de acumulação, porque as duas sequências pedidas aplicam essas operações a $x[n]$. Para a primeira diferença, $X(e^{j\\omega})=\\left(1-e^{-j\\omega}\\right)X(e^{j\\omega})$. Para a acumulação, $Y(e^{j\\omega})=\\dfrac{X(e^{j\\omega})}{1-e^{-j\\omega}}+\\pi X(e^{j0})\\displaystyle\\sum_k\\delta(\\omega-2\\pi k)$. Calcule $X(e^{j0})$ primeiro para saber se o termo de impulso está presente.<br>'
     +'<b>Solução — parte (a).</b> $X(e^{j\\omega})=e^{j\\omega}-e^{-j\\omega}=2j\\sin\\omega$, e $X(e^{j0})=2j\\sin(0)=0$.<br>'
     +'<b>Solução — parte (b).</b> $W(e^{j\\omega})=\\left(1-e^{-j\\omega}\\right)\\left(e^{j\\omega}-e^{-j\\omega}\\right)=e^{j\\omega}-1-e^{-j\\omega}+e^{-2j\\omega}$. Diretamente, $w[n]=x[n]-x[n-1]$ dá $w[-1]=1$, $w[0]=-1$, $w[1]=-1$, $w[2]=1$, isto é, $w[n]=\\delta[n+1]-\\delta[n]-\\delta[n-1]+\\delta[n-2]$, cuja transformada é $e^{j\\omega}-1-e^{-j\\omega}+e^{-2j\\omega}$ — a mesma expressão.<br>'
     +'<b>Solução — parte (c).</b> Como $X(e^{j0})=0$, o termo de impulso se anula e$$Y(e^{j\\omega})=\\frac{2j\\sin\\omega}{1-e^{-j\\omega}}.$$Multiplicando numerador e denominador por $e^{j\\omega}$, $Y=\\dfrac{e^{2j\\omega}-1}{e^{j\\omega}-1}=e^{j\\omega}+1$. Diretamente, $y[n]=\\displaystyle\\sum_{k\\le n}x[k]$ vale $1$ para $n=-1,0$ e $0$ nos demais pontos, logo $y[n]=\\delta[n+1]+\\delta[n]$, cuja transformada é $e^{j\\omega}+1$ — a mesma expressão.<br>'
     +'<b>Verificação.</b> A fórmula da propriedade de acumulação contém um trem de impulsos que, de outro modo, apareceria aqui; $X(e^{j0})=0$ é exatamente a condição que o elimina, e a simplificação algébrica de $Y$ produz uma soma finita simples, sem impulso restante, o que é coerente com isso.',
  err:'Aplicar a fórmula de acumulação mantendo o termo de impulso, sem conferir antes que $X(e^{j0})=0$ — que é o que autoriza descartá-lo — e informar um espectro com um trem de impulsos que o cálculo direto de $y[n]$ não tem.',
  teach:'Faça de $X(e^{j0})=0$ um número conferido, e não uma suposição. O termo de impulso da propriedade de acumulação não é opcional em geral; aqui ele é opcional por um motivo específico, que se pode conferir.' },

{ id:'D6-19', module:'M6', type:'dtft-prop',
  stem:'Seja $x[n]=2\\left(\\tfrac12\\right)^{\\!n}u[n]$.',
  parts:['Calcule a energia de $x[n]$ diretamente, no domínio do tempo.',
         'Escreva a relação de Parseval para $X(e^{j\\omega})$ e diga o que $\\left|X(e^{j\\omega})\\right|^{2}$ representa.',
         'Usando $\\dfrac{1}{2\\pi}\\displaystyle\\int_{-\\pi}^{\\pi}\\dfrac{\\d\\omega}{b-\\cos\\omega}=\\dfrac{1}{\\sqrt{b^{2}-1}}$ para $b>1$, calcule a integral no domínio da frequência e confirme que ela coincide com a parte (a).'],
  sol:'<b>Dados.</b> Uma sequência geométrica causal multiplicada por uma constante.<br>'
     +'<b>Pedido.</b> Sua energia, calculada nos dois domínios.<br>'
     +'<b>Método.</b> Use Parseval, porque a questão pede a mesma energia no tempo e na frequência. Some $\\left|x[n]\\right|^{2}$ diretamente, depois escreva $\\left|X(e^{j\\omega})\\right|^{2}$ como $c/(b-\\cos\\omega)$ e aplique a integral dada.<br>'
     +'<b>Solução — parte (a).</b>$$\\sum_n\\left|x[n]\\right|^{2}=4\\sum_{n=0}^{\\infty}\\left(\\tfrac14\\right)^{n}=4\\cdot\\frac{1}{1-1/4}=\\frac{16}{3}.$$'
     +'<b>Solução — parte (b).</b>$$\\sum_n\\left|x[n]\\right|^{2}=\\frac{1}{2\\pi}\\int_{2\\pi}\\left|X(e^{j\\omega})\\right|^{2}\\,\\d\\omega,$$onde $\\left|X(e^{j\\omega})\\right|^{2}$ é o espectro de densidade de energia: a energia que $x[n]$ carrega perto de cada frequência $\\omega$.<br>'
     +'<b>Solução — parte (c).</b> $X(e^{j\\omega})=\\dfrac{2}{1-\\tfrac12e^{-j\\omega}}$, logo $\\left|X(e^{j\\omega})\\right|^{2}=\\dfrac{4}{1-\\cos\\omega+\\tfrac14}=\\dfrac{4}{\\tfrac54-\\cos\\omega}$. Com $b=\\tfrac54$,$$\\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi}\\frac{4\\,\\d\\omega}{\\tfrac54-\\cos\\omega}=4\\cdot\\frac{1}{\\sqrt{\\left(\\tfrac54\\right)^{2}-1}}=4\\cdot\\frac{1}{\\sqrt{9/16}}=4\\cdot\\frac43=\\frac{16}{3},$$o que coincide com a parte (a).<br>'
     +'<b>Verificação.</b> Multiplicar uma sequência por $2$ multiplica sua energia por $2^{2}=4$: a energia de $\\left(\\tfrac12\\right)^{n}u[n]$ sozinha, sem o fator, é $\\dfrac{1}{1-1/4}=\\dfrac43$, e $4\\times\\dfrac43=\\dfrac{16}{3}$ — o mesmo número, obtido por uma propriedade da energia sob mudança de escala, sem repetir a soma nem a integral acima.',
  err:'Omitir o fator $\\tfrac{1}{2\\pi}$ na parte (b), o que multiplica por $2\\pi$ o resultado no domínio da frequência e o deixa em desacordo com a energia no domínio do tempo por um fator grande e fácil de não perceber.',
  teach:'Exija a verificação pela mudança de escala. Ela não usa a identidade integral da parte (c), então pode revelar tanto um erro nessa identidade quanto um erro no seu uso.' },

{ id:'D6-20', module:'M6', type:'dtft-prop',
  stem:'Seja $x[n]$ uma sequência arbitrária com transformada $X(e^{j\\omega})=\\displaystyle\\sum_n x[n]e^{-j\\omega n}$, convergente para todo $\\omega$.',
  parts:['Prove que $X\\!\\left(e^{j(\\omega+2\\pi)}\\right)=X(e^{j\\omega})$, diretamente pela soma de análise.',
         'Dois geradores de sinais produzem as sequências $\\cos(2.3\\,n)$ e $\\cos\\!\\left((2.3-2\\pi)n\\right)$. Determine se os dois geradores produzem a mesma sequência e diga o que a parte (a) implica sobre distingui-los apenas pela saída.',
         'Dê a maior frequência de tempo discreto que existe e explique em uma frase por que o tempo contínuo não tem esse limite.'],
  sol:'<b>Dados.</b> A transformada de uma sequência convergente arbitrária, e dois geradores de sinais em frequências separadas por $2\\pi$.<br>'
     +'<b>Pedido.</b> Uma demonstração geral da periodicidade e sua consequência para os dois geradores.<br>'
     +'<b>Método.</b> Prove a periodicidade pela definição de análise, porque o índice de tempo inteiro torna igual a um o fator exponencial extra. Substitua $\\omega+2\\pi$ na soma e simplifique esse fator.<br>'
     +'<b>Solução — parte (a).</b>$$X\\!\\left(e^{j(\\omega+2\\pi)}\\right)=\\sum_n x[n]e^{-j(\\omega+2\\pi)n}=\\sum_n x[n]e^{-j\\omega n}\\underbrace{e^{-j2\\pi n}}_{=\\,1\\text{ para todo inteiro }n}=X(e^{j\\omega}).$$'
     +'<b>Solução — parte (b).</b> Para todo inteiro $n$, $\\cos\\!\\left((2.3-2\\pi)n\\right)=\\cos(2.3n-2\\pi n)=\\cos(2.3n)\\cos(2\\pi n)+\\sin(2.3n)\\sin(2\\pi n)=\\cos(2.3n)$, pois $\\cos(2\\pi n)=1$ e $\\sin(2\\pi n)=0$ em todo inteiro $n$. Os dois geradores produzem <em>exatamente</em> a mesma sequência, amostra por amostra. Como $X$ é inteiramente determinada pela sequência, a parte (a) já garante isso: duas frequências separadas por $2\\pi$ dão o mesmo espectro e, portanto, a mesma sequência pela equação de síntese, de modo que nenhuma medida feita apenas na saída pode distinguir os dois geradores.<br>'
     +'<b>Solução — parte (c).</b> A maior frequência de tempo discreto é $\\omega=\\pi$, onde $e^{j\\pi n}=(-1)^{n}$ alterna a cada amostra; frequências além de $\\pi$ são as mesmas sequências que frequências já contidas em $-\\pi\\le\\omega\\le\\pi$. O tempo contínuo não tem esse limite porque $e^{j\\Omega t}$, para $t$ real, é uma função realmente diferente para cada $\\Omega$ distinto, sem nada análogo a $e^{-j2\\pi t}=1$ que force uma repetição.<br>'
     +'<b>Verificação.</b> Em $n=3$: $\\cos(2.3\\times3)=\\cos(6.9)$ e $\\cos\\!\\left((2.3-2\\pi)\\times3\\right)=\\cos(-11.949\\ldots)$; reduzir os dois argumentos módulo $2\\pi$ dá $6.9-2\\pi\\approx0.6168$ e $-11.949\\ldots+2\\times2\\pi\\approx-0.6168$, e $\\cos(0.6168)=\\cos(-0.6168)\\approx0.8163$ pela paridade do cosseno — os dois geradores concordam nesta amostra por cálculo numérico direto, e não apenas pelo argumento simbólico da parte (b).',
  err:'Concluir, de $2.3>2.3-2\\pi$ (que é negativo), que os dois geradores estão em frequências realmente diferentes, e tratar $\\omega=2.3$ como se já estivesse fora de qualquer padrão periódico, em vez de reduzi-la primeiro ao intervalo $-\\pi\\le\\omega\\le\\pi$.',
  teach:'Pergunte qual representante em $-\\pi\\le\\omega\\le\\pi$ corresponde a $2.3$ rad/amostra. Ele é menor que $\\pi\\approx3.1416$, logo $2.3$ já está no intervalo. O valor $2.3-2\\pi\\approx-3.983$ é que precisa ser aumentado de um período. Essa verificação fixa o sentido da redução.' },

/* ----------------------------------------------------------------------
   Full-length questions. Several transforms under one statement, or one
   sequence carried through a filter.
   ---------------------------------------------------------------------- */

{ id:'D6-21', module:'M6', type:'full', src:'Final Q3',
  stem:'Determine as transformadas de Fourier de tempo discreto dos sinais a seguir. Nas partes (b) e (c), $\\mathcal{F}\\{x[n]\\}$ é o espectro triangular traçado abaixo: vale $1$ em $\\omega=0$ e cai linearmente até zero em $\\omega=\\pm\\tfrac{\\pi}{2}$.',
  parts:['$z[n]=u[-n+4]-u[-n-1]$.',
         '$y[n]=x[n]p[n]$, onde $p[n]=\\sum_{k=-\\infty}^{\\infty}\\delta[n-4k]$.',
         '$y[n]=x[n]p[n]$, onde $p[n]=(-1)^{n}$.'],
  figure:()=>{const a=P.Axes({w:1080,h:250,xr:[-3.4,3.4],yr:[-0.15,1.3],xlabel:'\\omega\\;(\\text{rad/amostra})',xpi:Math.PI/4,ylabel:'X(e^{j\\omega})',
      pad:{l:60,r:28,t:30,b:38},ystep:0.5});
    a.poly([[-3.4,0],[-Math.PI/2,0],[0,1],[Math.PI/2,0],[3.4,0]],{color:C.in}); return a.svg();},
  sol:'<b>Dados.</b> Um par de degraus refletidos, e uma sequência de espectro triangular conhecido multiplicada por dois padrões de amostragem diferentes.<br>'
     +'<b>Pedido.</b> Três transformadas.<br>'
     +'<b>Método.</b> Simplifique (a) a uma sequência retangular finita, porque sua transformada é conhecida. Para (b) e (c), use a convolução periódica, porque cada nova sequência é um produto no domínio do tempo; os fatores impulsivos produzem então cópias deslocadas de $X$.<br>'
     +'<b>Solução — parte (a).</b> O degrau $u[-n+4]$ vale $1$ para $n\\le4$ e $u[-n-1]$ vale $1$ para $n\\le-1$, logo a diferença vale $1$ para $0\\le n\\le4$ e zero nos demais pontos. Então$$Z(e^{j\\omega})=\\sum_{n=0}^{4}e^{-j\\omega n}=\\frac{1-e^{-j5\\omega}}{1-e^{-j\\omega}}=e^{-j2\\omega}\\,\\frac{\\sin(5\\omega/2)}{\\sin(\\omega/2)}.$$'
     +'<b>Solução — parte (b).</b> Um trem de impulsos de período $4$ tem transformada$$P(e^{j\\omega})=\\frac{2\\pi}{4}\\sum_{k}\\delta\\!\\left(\\omega-\\frac{2\\pi k}{4}\\right)=\\frac{\\pi}{2}\\sum_{k}\\delta\\!\\left(\\omega-\\frac{\\pi k}{2}\\right).$$A convolução periódica com $\\tfrac{1}{2\\pi}$ dá então quatro cópias deslocadas de $X$, cada uma multiplicada por $\\tfrac14$:$$Y(e^{j\\omega})=\\frac14\\sum_{k=0}^{3}X\\!\\left(e^{j(\\omega-\\pi k/2)}\\right).$$Como $X$ ocupa $|\\omega|<\\tfrac{\\pi}{2}$ e as cópias estão espaçadas de $\\tfrac{\\pi}{2}$, cópias vizinhas apenas se tocam em seus zeros e não se sobrepõem.<br>'
     +'<b>Solução — parte (c).</b> Aqui $p[n]=(-1)^{n}=e^{j\\pi n}$, uma única exponencial, logo o espectro é deslocado em vez de replicado:$$Y(e^{j\\omega})=X\\!\\left(e^{j(\\omega-\\pi)}\\right),$$o mesmo triângulo centrado em $\\omega=\\pi$ em vez de $\\omega=0$. Uma forma passa-baixas virou uma forma passa-altas.<br>'
     +'<b>Verificação.</b> Em (a), $Z(e^{j0})=5$ deve ser a soma das amostras, e o limite de $\\dfrac{\\sin(5\\omega/2)}{\\sin(\\omega/2)}$ quando $\\omega\\to0$ é de fato $5$. Em (b), $Y(e^{j0})=\\tfrac14\\sum_kX\\!\\left(e^{-j\\pi k/2}\\right)=\\tfrac14(1+0+0+0)=\\tfrac14$, que é também $y[0]$ somado: a amostragem mantém uma a cada quatro amostras de $x$, logo a soma de $y$ é um quarto do que $x$ daria se $x$ variasse suavemente nessa escala. Em (c) a área espectral total não muda, apenas se desloca, como um deslocamento puro deve deixá-la.',
  figSol:()=>pair(
    (()=>{const a=P.Axes({w:520,h:250,xr:[-3.4,3.4],yr:[-0.08,0.42],xlabel:'\\omega\\;(\\text{rad/amostra})',xpi:Math.PI/2,ylabel:'Y(e^{j\\omega})\\;\\text{de (b)}',
      pad:{l:64,r:26,t:28,b:38},ystep:0.25});
      const tri=w=>{const a1=Math.abs(w); return a1<Math.PI/2 ? 0.25*(1-a1/(Math.PI/2)) : 0;};
      a.curve(w=>{let s=0; for(let k=-4;k<=4;k++) s+=tri(w-k*Math.PI/2); return s;},{color:C.mid});
      return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:250,xr:[-3.4,3.4],yr:[-0.15,1.3],xlabel:'\\omega\\;(\\text{rad/amostra})',xpi:Math.PI/2,ylabel:'Y(e^{j\\omega})\\;\\text{de (c)}',
      pad:{l:64,r:26,t:28,b:38},ystep:0.5});
      a.poly([[-3.4,1-(Math.PI-3.4>0?0:0)],[-Math.PI,1],[-Math.PI/2,0],[Math.PI/2,0],[Math.PI,1],[3.4,1]],{color:C.out});
      return a.svg();})()),
  err:'Ler $u[-n+4]$ como um sinal que começa em $n=4$ e segue para a frente. O argumento está refletido, então o degrau fica ligado para todo $n$ até $4$, inclusive, e é o segundo degrau que corta a sequência por baixo.',
  teach:'Compare diretamente as partes (b) e (c). Um trem de impulsos replica o espectro, enquanto uma única exponencial o desloca. Depois pergunte sobre $p[n]=\\cos(\\pi n/2)$: ele produz duas cópias deslocadas com metade da altura, o que o distingue dos dois casos.' },

{ id:'D6-22', module:'M6', type:'full', src:'Final Q3',
  stem:'Resolva os problemas a seguir, dando todas as respostas em $-\\pi\\le\\omega\\le\\pi$.',
  parts:['Determine a TFTD de $x[n]=\\left(\\tfrac13\\right)^{|n|}$.',
         'Trace a TFTD de $x[n]=\\cos\\!\\left(\\tfrac{5\\pi}{2}n\\right)+2\\cos\\!\\left(\\tfrac{4\\pi}{3}n\\right)$.',
         'Trace a TFTD de $x[n]=\\dfrac{\\cos(\\pi n)}{\\pi n}\\sin\\!\\left(\\tfrac{\\pi}{3}n\\right)$.'],
  sol:'<b>Dados.</b> Uma sequência geométrica bilateral, uma soma de dois cossenos em frequências acima de $\\pi$ e uma sinc modulada.<br>'
     +'<b>Pedido.</b> Três transformadas, todas reduzidas a um período.<br>'
     +'<b>Método.</b> Para (a), divida a soma na origem, porque o valor absoluto muda a exponencial nos dois lados. Para (b) e (c), reduza cada frequência ao intervalo $-\\pi\\le\\omega\\le\\pi$, porque o espectro de tempo discreto é periódico.<br>'
     +'<b>Solução — parte (a).</b> Divida e some duas séries geométricas:$$X(e^{j\\omega})=\\sum_{n=0}^{\\infty}\\left(\\tfrac13\\right)^{n}e^{-j\\omega n}+\\sum_{n=1}^{\\infty}\\left(\\tfrac13\\right)^{n}e^{j\\omega n}=\\frac{1}{1-\\tfrac13e^{-j\\omega}}+\\frac{\\tfrac13e^{j\\omega}}{1-\\tfrac13e^{j\\omega}}.$$Reunindo sobre um denominador comum,$$X(e^{j\\omega})=\\frac{1-\\tfrac19}{1-\\tfrac23\\cos\\omega+\\tfrac19}=\\frac{4}{5-3\\cos\\omega},$$real e par, como deve ser a transformada de uma sequência real e par.<br>'
     +'<b>Solução — parte (b).</b> Reduza cada frequência módulo $2\\pi$:$$\\tfrac{5\\pi}{2}-2\\pi=\\tfrac{\\pi}{2},\\qquad\\tfrac{4\\pi}{3}-2\\pi=-\\tfrac{2\\pi}{3}.$$Então a sequência é $\\cos\\!\\left(\\tfrac{\\pi}{2}n\\right)+2\\cos\\!\\left(\\tfrac{2\\pi}{3}n\\right)$ e, ao longo de um período,$$X(e^{j\\omega})=\\pi\\left[\\delta\\!\\left(\\omega-\\tfrac{\\pi}{2}\\right)+\\delta\\!\\left(\\omega+\\tfrac{\\pi}{2}\\right)\\right]+2\\pi\\left[\\delta\\!\\left(\\omega-\\tfrac{2\\pi}{3}\\right)+\\delta\\!\\left(\\omega+\\tfrac{2\\pi}{3}\\right)\\right].$$'
     +'<b>Solução — parte (c).</b> Como $\\cos(\\pi n)=(-1)^{n}=e^{j\\pi n}$ para $n$ inteiro,$$x[n]=e^{j\\pi n}\\,\\frac{\\sin\\!\\left(\\tfrac{\\pi}{3}n\\right)}{\\pi n}.$$A sinc sozinha tem transformada $1$ em $|\\omega|<\\tfrac{\\pi}{3}$, e a exponencial desloca essa banda para que fique centrada em $\\pi$. Rebatendo para $-\\pi\\le\\omega\\le\\pi$,$$X(e^{j\\omega})=\\begin{cases}1,&\\tfrac{2\\pi}{3}<|\\omega|\\le\\pi\\\\0,&|\\omega|<\\tfrac{2\\pi}{3},\\end{cases}$$um filtro passa-altas ideal com frequência de corte $\\tfrac{2\\pi}{3}$.<br>'
     +'<b>Verificação.</b> Em (a), $X(e^{j0})=\\dfrac{4}{2}=2$ e, somando diretamente, $1+2\\sum_{n\\ge1}\\left(\\tfrac13\\right)^{n}=1+2\\cdot\\tfrac12=2$. Em (b) a frequência $\\tfrac{5\\pi}{2}$ está acima de $\\pi$ e não pode ser desenhada onde está escrita; reduzi-la não é opcional, porque $\\cos\\!\\left(\\tfrac{5\\pi}{2}n\\right)$ e $\\cos\\!\\left(\\tfrac{\\pi}{2}n\\right)$ são a mesma sequência, amostra por amostra. Em (c) a banda deslocada mantém sua largura total $\\tfrac{2\\pi}{3}$, dividida em duas metades nas bordas do período.',
  figSol:()=>
    (()=>{const a=P.Axes({w:1080,h:260,xr:[-3.4,3.4],yr:[-1.5,8],xlabel:'\\omega\\;(\\text{rad/amostra})',xtickfmt:P.piTick,xticksOverride:[-1,-2/3,-1/2,0,1/2,2/3,1].map(k=>k*Math.PI),ylabel:'X(e^{j\\omega})\\;\\text{de (b)}',
      pad:{l:64,r:28,t:30,b:38},ystep:2});
      [[-2*Math.PI/3,2*Math.PI],[-Math.PI/2,Math.PI],[Math.PI/2,Math.PI],[2*Math.PI/3,2*Math.PI]]
        .forEach(p=>a.impulse(p[0],p[1],{color:C.in}));
      return a.svg();})()
    +(()=>{const a=P.Axes({w:1080,h:260,xr:[-3.4,3.4],yr:[-0.15,1.3],xlabel:'\\omega\\;(\\text{rad/amostra})',xpi:Math.PI/3,ylabel:'X(e^{j\\omega})\\;\\text{de (c)}',
      pad:{l:64,r:28,t:30,b:38},ystep:0.5});
      a.poly([[-3.4,1],[-2*Math.PI/3,1],[-2*Math.PI/3,0],[2*Math.PI/3,0],[2*Math.PI/3,1],[3.4,1]],{color:C.out});
      return a.svg();})(),
  err:'Traçar impulsos em $\\tfrac{5\\pi}{2}$ e $\\tfrac{4\\pi}{3}$ na parte (b) sem reduzi-los. As frequências de tempo discreto vivem num círculo de circunferência $2\\pi$, então uma frequência acima de $\\pi$ é a mesma que uma abaixo dele, e desenhá-la fora do período afirma que a sequência tem um conteúdo que ela não tem.',
  teach:'A parte (c) recompensa reconhecer $\\cos(\\pi n)$ como $(-1)^{n}$, em vez de tratá-lo como um cosseno a ser convoluído. Peça os dois caminhos: a convolução dá a mesma resposta e leva cinco vezes mais tempo, o que justifica aprender o atalho.' },

{ id:'D6-23', module:'M6', type:'full', src:'Final Q3',
  stem:'Considere o sinal de tempo discreto$$x[n]=\\frac{\\sin\\!\\left(\\tfrac{3\\pi}{5}n\\right)+2\\sin\\!\\left(\\tfrac{\\pi}{5}n\\right)}{\\pi n},$$que é a entrada de um sistema LIT com resposta ao impulso$$h[n]=2\\,\\frac{\\cos(\\pi n)}{\\pi n}\\sin\\!\\left(\\tfrac{4\\pi}{5}n\\right).$$Na saída do sistema LIT, observa-se o sinal $y[n]$.',
  parts:['Trace a TFTD de $x[n]$ em $-\\pi\\le\\omega\\le\\pi$.',
         'Trace a TFTD de $h[n]$ em $-\\pi\\le\\omega\\le\\pi$.',
         'Trace a TFTD de $y[n]$ em $-\\pi\\le\\omega\\le\\pi$.'],
  sol:'<b>Dados.</b> Uma soma de duas sincs na entrada de um filtro passa-altas construído a partir de uma sinc modulada.<br>'
     +'<b>Pedido.</b> Os três espectros.<br>'
     +'<b>Método.</b> Use o par da banda ideal, porque todo termo tem a forma $\\dfrac{\\sin(Wn)}{\\pi n}$. Some os retângulos correspondentes para $x$, use a modulação para deslocar de $\\pi$ o espectro de $h$ e use a propriedade da convolução para multiplicá-los e obter $y$.<br>'
     +'<b>Solução — parte (a).</b> O primeiro termo dá um retângulo de altura $1$ em $|\\omega|<\\tfrac{3\\pi}{5}$ e o segundo, um retângulo de altura $2$ em $|\\omega|<\\tfrac{\\pi}{5}$. Somando,$$X(e^{j\\omega})=\\begin{cases}3,&|\\omega|<\\tfrac{\\pi}{5}\\\\1,&\\tfrac{\\pi}{5}<|\\omega|<\\tfrac{3\\pi}{5}\\\\0,&\\tfrac{3\\pi}{5}<|\\omega|\\le\\pi,\\end{cases}$$uma forma passa-baixas em degraus.<br>'
     +'<b>Solução — parte (b).</b> De novo $\\cos(\\pi n)=e^{j\\pi n}$, logo$$h[n]=2e^{j\\pi n}\\,\\frac{\\sin\\!\\left(\\tfrac{4\\pi}{5}n\\right)}{\\pi n},$$um retângulo de altura $2$ e meia largura $\\tfrac{4\\pi}{5}$, deslocado para ficar centrado em $\\pi$. Rebatido para um período,$$H(e^{j\\omega})=\\begin{cases}2,&\\tfrac{\\pi}{5}<|\\omega|\\le\\pi\\\\0,&|\\omega|<\\tfrac{\\pi}{5},\\end{cases}$$um filtro passa-altas ideal de ganho $2$ com frequência de corte $\\tfrac{\\pi}{5}$.<br>'
     +'<b>Solução — parte (c).</b> Multiplique banda por banda. Em $|\\omega|<\\tfrac{\\pi}{5}$ o filtro é zero, então o centro alto de $X$ é removido por completo. Em $\\tfrac{\\pi}{5}<|\\omega|<\\tfrac{3\\pi}{5}$ temos $1\\cdot2=2$. Acima de $\\tfrac{3\\pi}{5}$ a entrada é zero. Então$$Y(e^{j\\omega})=\\begin{cases}2,&\\tfrac{\\pi}{5}<|\\omega|<\\tfrac{3\\pi}{5}\\\\0,&\\text{caso contrário, em }-\\pi\\le\\omega\\le\\pi,\\end{cases}$$um resultado passa-faixa.<br>'
     +'<b>Verificação.</b> A banda de saída é a interseção da banda de entrada com a banda de passagem, $\\left(\\tfrac{\\pi}{5},\\tfrac{3\\pi}{5}\\right)$, e sua altura é o produto das duas alturas ali, $1\\cdot2=2$. As duas frequências de corte de $Y$ têm origem conhecida: a inferior vem do filtro e a superior, da entrada. Uma cascata de um espectro de entrada passa-baixas com um filtro passa-altas não pode produzir outra coisa.',
  figSol:()=>pair(
    (()=>{const a=P.Axes({w:520,h:250,xr:[-3.4,3.4],yr:[-0.3,3.6],xlabel:'\\omega\\;(\\text{rad/amostra})',xtickfmt:P.piTick,xticksOverride:[-1,-3/5,-1/5,0,1/5,3/5,1].map(k=>k*Math.PI),ylabel:'X(e^{j\\omega})',
      pad:{l:60,r:26,t:28,b:38},ystep:1});
      const p=Math.PI;
      a.poly([[-3.4,0],[-3*p/5,0],[-3*p/5,1],[-p/5,1],[-p/5,3],[p/5,3],[p/5,1],[3*p/5,1],[3*p/5,0],[3.4,0]],{color:C.in});
      return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:250,xr:[-3.4,3.4],yr:[-0.3,3.6],xlabel:'\\omega\\;(\\text{rad/amostra})',xtickfmt:P.piTick,xticksOverride:[-1,-3/5,-1/5,0,1/5,3/5,1].map(k=>k*Math.PI),ylabel:'Y(e^{j\\omega})',
      pad:{l:60,r:26,t:28,b:38},ystep:1});
      const p=Math.PI;
      a.poly([[-3.4,0],[-3*p/5,0],[-3*p/5,2],[-p/5,2],[-p/5,0],[p/5,0],[p/5,2],[3*p/5,2],[3*p/5,0],[3.4,0]],{color:C.out});
      return a.svg();})()),
  err:'Somar os dois retângulos da parte (a) como se tivessem a mesma largura, obtendo um único retângulo de altura $3$ em $|\\omega|<\\tfrac{3\\pi}{5}$. O mais estreito só contribui onde é não nulo, então o resultado tem degraus, e o degrau é exatamente o que o filtro remove depois.',
  teach:'Pergunte qual seria a saída se a frequência de corte do filtro fosse $\\tfrac{3\\pi}{5}$ em vez de $\\tfrac{\\pi}{5}$. A saída é zero, o que mostra que o resultado obtido depende de a frequência de corte estar estritamente dentro da banda de entrada.' },

{ id:'D6-24', module:'M6', type:'full', src:'Final Q3',
  stem:'Determine as transformadas de Fourier de tempo discreto dos sinais a seguir.',
  parts:['$x[n]=\\left(\\tfrac12\\right)^{n}u[n-1]$.',
         '$x[n]=u[n+2]-u[n-3]$.',
         '$x[n]=\\left(\\tfrac12\\right)^{|n|}$.'],
  sol:'<b>Dados.</b> Uma sequência geométrica unilateral atrasada, um retângulo finito e uma sequência geométrica bilateral.<br>'
     +'<b>Pedido.</b> Três transformadas.<br>'
     +'<b>Método.</b> Use somas de séries geométricas, porque as três sequências contêm potências de uma mesma base. Fixe os índices inicial e final corretos de cada sequência antes de aplicar a fórmula.<br>'
     +'<b>Solução — parte (a).</b> O degrau faz a soma começar em $n=1$:$$X(e^{j\\omega})=\\sum_{n=1}^{\\infty}\\left(\\tfrac12\\right)^{n}e^{-j\\omega n}=\\frac{\\tfrac12e^{-j\\omega}}{1-\\tfrac12e^{-j\\omega}}.$$'
     +'<b>Solução — parte (b).</b> Os dois degraus deixam $x[n]=1$ para $-2\\le n\\le2$, cinco amostras centradas na origem:$$X(e^{j\\omega})=\\sum_{n=-2}^{2}e^{-j\\omega n}=\\frac{\\sin(5\\omega/2)}{\\sin(\\omega/2)},$$real e par, porque a sequência é simétrica em torno de $n=0$.<br>'
     +'<b>Solução — parte (c).</b> Dividindo a soma na origem, como no caso bilateral padrão,$$X(e^{j\\omega})=\\frac{1-\\tfrac14}{1-\\cos\\omega+\\tfrac14}=\\frac{3}{5-4\\cos\\omega}.$$'
     +'<b>Verificação.</b> Cada uma, em $\\omega=0$, deve dar a soma das amostras. Em (a): $\\dfrac{1/2}{1/2}=1$, e $\\sum_{n\\ge1}\\left(\\tfrac12\\right)^{n}=1$. Em (b): o limite de $\\dfrac{\\sin(5\\omega/2)}{\\sin(\\omega/2)}$ é $5$, e há cinco amostras de altura $1$. Em (c): $\\dfrac{3}{1}=3$, e $1+2\\sum_{n\\ge1}\\left(\\tfrac12\\right)^{n}=1+2=3$. A paridade em (b) e (c) e a fase complexa em (a) também estão corretas, pois só (a) é assimétrica em relação à origem.',
  err:'Começar a soma da parte (a) em $n=0$ e informar $\\dfrac{1}{1-\\tfrac12e^{-j\\omega}}$. O degrau é $u[n-1]$, então a primeira amostra não nula está em $n=1$, e a transformada tem o fator extra $\\tfrac12e^{-j\\omega}$.',
  teach:'Compare as três transformadas e pergunte quais são reais. As duas sequências simétricas têm transformadas reais. A sequência atrasada não tem, por causa do deslocamento, e não do decaimento. Essa comparação aplica diretamente a propriedade de simetria.' },

{ id:'D6-25', module:'M6', type:'full', src:'Final Q3',
  stem:'Uma sequência $x[n]$ tem transformada de Fourier de tempo discreto $X(e^{j\\omega})$. Expresse a TFTD de cada uma das sequências a seguir em termos de $X(e^{j\\omega})$.',
  parts:['$y[n]=x[n-3]$.',
         '$y[n]=(-1)^{n}x[n]$.',
         '$y[n]=x[n]-x[n-1]$, e dê o valor de $Y$ em $\\omega=0$.'],
  sol:'<b>Dados.</b> Uma sequência e três operações sobre ela.<br>'
     +'<b>Pedido.</b> A transformada após cada operação.<br>'
     +'<b>Método.</b> Parta da soma de análise, porque cada relação pedida altera o índice de tempo. Aplique o deslocamento, a reflexão ou a modulação indicada e depois mude o índice da soma para identificar o novo espectro.<br>'
     +'<b>Solução — parte (a).</b> Substituindo $m=n-3$,$$Y(e^{j\\omega})=\\sum_{n}x[n-3]e^{-j\\omega n}=\\sum_{m}x[m]e^{-j\\omega(m+3)}=e^{-j3\\omega}X(e^{j\\omega}).$$A magnitude não muda e a fase ganha uma inclinação de $-3\\omega$.<br>'
     +'<b>Solução — parte (b).</b> Como $(-1)^{n}=e^{j\\pi n}$, trata-se de uma modulação:$$Y(e^{j\\omega})=X\\!\\left(e^{j(\\omega-\\pi)}\\right),$$o espectro inteiro deslocado de $\\pi$. As baixas e as altas frequências trocam de lugar.<br>'
     +'<b>Solução — parte (c).</b> Pela linearidade e pela parte (a) com deslocamento de uma amostra,$$Y(e^{j\\omega})=\\left(1-e^{-j\\omega}\\right)X(e^{j\\omega}),$$e em $\\omega=0$ o fator se anula, logo $Y(e^{j0})=0$ qualquer que seja $X$.<br>'
     +'<b>Verificação.</b> A parte (c) pode ser lida no domínio do tempo: $\\sum_ny[n]$ é uma soma telescópica que dá zero para qualquer sequência que decai nas duas extremidades, e $Y(e^{j0})$ é exatamente essa soma. A parte (b) também é coerente com (c): aplicar (b) duas vezes devolve o original, pois um deslocamento de $2\\pi$ não é deslocamento nenhum, e $\\left[(-1)^{n}\\right]^{2}=1$.',
  err:'Escrever a resposta de (b) como $X\\!\\left(e^{j\\omega}\\right)e^{-j\\pi n}$, misturando uma variável de tempo numa expressão no domínio da frequência. Depois da transformada não resta nenhum $n$; a modulação age sobre o argumento de $X$, e não como um fator à sua frente.',
  teach:'Na parte (c), identifique o operador como uma diferença discreta. Seu zero em $\\omega=0$ significa que ele remove constantes, a mesma condição $\\sum h[n]=0$ do Módulo 3.' },

{ id:'D6-26', module:'M6', type:'full', src:'Final Q3',
  stem:'Determine a transformada de Fourier de tempo discreto inversa de cada um dos espectros a seguir, todos especificados em $-\\pi\\le\\omega\\le\\pi$ e repetidos com período $2\\pi$.',
  parts:['$X(e^{j\\omega})=1$ para $|\\omega|<\\tfrac{\\pi}{4}$ e zero caso contrário.',
         '$X(e^{j\\omega})=\\cos(2\\omega)$.',
         '$X(e^{j\\omega})=\\dfrac{1}{\\left(1-\\tfrac13e^{-j\\omega}\\right)^{2}}$.'],
  sol:'<b>Dados.</b> Um espectro passa-baixas ideal, um cosseno em $\\omega$ e um polo duplo.<br>'
     +'<b>Pedido.</b> As três sequências.<br>'
     +'<b>Método.</b> Escolha o método de inversão adequado a cada espectro. Use a síntese para o espectro retangular em (a), associe as exponenciais em (b) a impulsos deslocados e aplique o par do polo repetido em (c).<br>'
     +'<b>Solução — parte (a).</b>$$x[n]=\\frac{1}{2\\pi}\\int_{-\\pi/4}^{\\pi/4}e^{j\\omega n}\\,\\d\\omega=\\frac{1}{2\\pi}\\cdot\\frac{2\\sin\\!\\left(\\tfrac{\\pi n}{4}\\right)}{n}=\\frac{\\sin\\!\\left(\\tfrac{\\pi}{4}n\\right)}{\\pi n},$$com $x[0]=\\tfrac14$, tomando o limite.<br>'
     +'<b>Solução — parte (b).</b> Escreva $\\cos(2\\omega)=\\tfrac12e^{j2\\omega}+\\tfrac12e^{-j2\\omega}$. Comparando com a soma de análise $X=\\sum_nx[n]e^{-j\\omega n}$, o termo $e^{-j\\omega n}$ aparece com $n=2$ e $n=-2$, logo$$x[n]=\\tfrac12\\delta[n-2]+\\tfrac12\\delta[n+2].$$'
     +'<b>Solução — parte (c).</b> O par $\\left(n+1\\right)a^{n}u[n]\\leftrightarrow\\dfrac{1}{\\left(1-ae^{-j\\omega}\\right)^{2}}$ com $a=\\tfrac13$ dá$$x[n]=(n+1)\\left(\\tfrac13\\right)^{n}u[n].$$'
     +'<b>Verificação.</b> Em (a), $x[0]=\\tfrac14$ concorda com $\\tfrac{1}{2\\pi}\\int_{-\\pi/4}^{\\pi/4}\\d\\omega=\\tfrac{1}{2\\pi}\\cdot\\tfrac{\\pi}{2}$. Em (b), $X(e^{j0})=\\cos0=1$ deve ser a soma das amostras, e $\\tfrac12+\\tfrac12=1$. Em (c), $X(e^{j0})=\\dfrac{1}{(1-\\tfrac13)^{2}}=\\tfrac94$ e, somando diretamente, $\\sum_{n\\ge0}(n+1)\\left(\\tfrac13\\right)^{n}=\\dfrac{1}{(1-\\tfrac13)^{2}}=\\tfrac94$.',
  err:'Ler a parte (b) como uma função contínua a ser integrada. Ela é uma soma finita de exponenciais em $\\omega$, então a sequência é lida por inspeção; integrar dá a mesma resposta com muito mais trabalho e, em geral, um erro de sinal algébrico.',
  teach:'Use a parte (b) para estabelecer um método geral: um polinômio trigonométrico finito em $\\omega$ corresponde a uma sequência finita que pode ser lida termo a termo. Depois aplique o método a $1+2\\cos\\omega$.' },

{ id:'D6-27', module:'M6', type:'full', src:'Final Q3',
  stem:'Seja $x[n]=\\dfrac{\\sin\\!\\left(\\tfrac{\\pi}{3}n\\right)}{\\pi n}$.',
  parts:['Dê $X(e^{j\\omega})$ em $-\\pi\\le\\omega\\le\\pi$ e o valor de $x[0]$.',
         'Calcule a energia total de $x[n]$ usando Parseval.',
         'Seja $y[n]=(-1)^{n}x[n]$. Dê $Y(e^{j\\omega})$ e sua energia.'],
  sol:'<b>Dados.</b> Uma sequência passa-baixas ideal com frequência de corte $\\tfrac{\\pi}{3}$.<br>'
     +'<b>Pedido.</b> Seu espectro, sua energia e o efeito de modulá-la.<br>'
     +'<b>Método.</b> Use o par da sinc, porque ele converte a sequência num espectro retangular. Depois use Parseval, porque a energia pedida passa a ser a área do retângulo ao quadrado.<br>'
     +'<b>Solução — parte (a).</b>$$X(e^{j\\omega})=\\begin{cases}1,&|\\omega|<\\tfrac{\\pi}{3}\\\\0,&\\tfrac{\\pi}{3}<|\\omega|\\le\\pi,\\end{cases}$$e $x[0]=\\dfrac{1}{2\\pi}\\int_{-\\pi/3}^{\\pi/3}\\d\\omega=\\dfrac13$, que é também o limite de $\\dfrac{\\sin(\\pi n/3)}{\\pi n}$ quando $n\\to0$.<br>'
     +'<b>Solução — parte (b).</b>$$E=\\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi}\\left|X(e^{j\\omega})\\right|^{2}\\d\\omega=\\frac{1}{2\\pi}\\int_{-\\pi/3}^{\\pi/3}1\\,\\d\\omega=\\frac{2\\pi/3}{2\\pi}=\\frac13\\;\\text{J}.$$'
     +'<b>Solução — parte (c).</b> Modular por $(-1)^{n}$ desloca o espectro de $\\pi$, logo$$Y(e^{j\\omega})=\\begin{cases}1,&\\tfrac{2\\pi}{3}<|\\omega|\\le\\pi\\\\0,&|\\omega|<\\tfrac{2\\pi}{3},\\end{cases}$$uma banda passa-altas com a mesma largura total $\\tfrac{2\\pi}{3}$. Sua energia é, portanto, a mesma, $\\tfrac13$ J. Multiplicar por $\\pm1$ não pode alterar $|y[n]|$, então a energia não poderia ter mudado.<br>'
     +'<b>Verificação.</b> Aqui a energia é igual a $x[0]$, ambas valendo $\\tfrac13$, e isso não é coincidência: para uma sequência passa-baixas ideal, $\\sum_n x^{2}[n]$ e $x[0]$ valem ambos $\\dfrac{\\omega_c}{\\pi}$, porque $x*x=x$ para um filtro ideal — convoluir um filtro ideal consigo mesmo o reproduz. A parte (c) confirma a regra geral de que a modulação por $(-1)^{n}$ preserva exatamente a energia, ao contrário do cosseno em tempo contínuo, que a divide por dois.',
  err:'Dividir a energia por dois na parte (c), por analogia com a modulação por $\\cos(\\omega_ct)$ em tempo contínuo. Multiplicar por $(-1)^{n}$ é multiplicar por uma única exponencial, e não por um cosseno: há uma cópia deslocada, e não duas com metade da altura, então nenhuma energia se perde.',
  teach:'Deduza a identidade $E=x[0]$ para um filtro ideal a partir de Parseval e de $X^{2}=X$. Ela fornece então uma verificação de uma linha para qualquer energia calculada de um filtro ideal.' },

{ id:'D6-28', module:'M6', type:'full', src:'Final Q3',
  stem:'Um sistema LIT tem resposta ao impulso $h[n]=\\left(\\tfrac13\\right)^{n}u[n]$ e é excitado pela entrada $x[n]=\\left(\\tfrac12\\right)^{n}u[n]$.',
  parts:['Dê $X(e^{j\\omega})$ e $H(e^{j\\omega})$.',
         'Dê $Y(e^{j\\omega})$ e obtenha $y[n]$ por frações parciais.',
         'Verifique $y[0]$ e $y[1]$ com a soma de convolução.'],
  sol:'<b>Dados.</b> Duas sequências de um polo, uma como entrada e outra como resposta ao impulso.<br>'
     +'<b>Pedido.</b> A saída, pelo domínio da frequência.<br>'
     +'<b>Método.</b> Use a propriedade da convolução, porque a saída é uma convolução no tempo. Multiplique as transformadas, separe o resultado em termos de um polo e inverta cada termo com o par da exponencial.<br>'
     +'<b>Solução — parte (a).</b>$$X(e^{j\\omega})=\\frac{1}{1-\\tfrac12e^{-j\\omega}},\\qquad H(e^{j\\omega})=\\frac{1}{1-\\tfrac13e^{-j\\omega}}.$$'
     +'<b>Solução — parte (b).</b>$$Y(e^{j\\omega})=\\frac{1}{\\left(1-\\tfrac12e^{-j\\omega}\\right)\\left(1-\\tfrac13e^{-j\\omega}\\right)}.$$Escreva $z=e^{-j\\omega}$ e expanda:$$\\frac{1}{\\left(1-\\tfrac12z\\right)\\left(1-\\tfrac13z\\right)}=\\frac{A}{1-\\tfrac12z}+\\frac{B}{1-\\tfrac13z},$$com $A=\\dfrac{\\tfrac12}{\\tfrac12-\\tfrac13}=3$ e $B=\\dfrac{\\tfrac13}{\\tfrac13-\\tfrac12}=-2$. Invertendo cada termo,$$y[n]=\\left[3\\left(\\tfrac12\\right)^{n}-2\\left(\\tfrac13\\right)^{n}\\right]u[n].$$'
     +'<b>Solução — parte (c).</b> Pela fórmula, $y[0]=3-2=1$ e $y[1]=\\tfrac32-\\tfrac23=\\tfrac56$. Pela soma de convolução,$$y[0]=x[0]h[0]=1,$$$$y[1]=x[0]h[1]+x[1]h[0]=1\\cdot\\tfrac13+\\tfrac12\\cdot1=\\tfrac56.$$Os dois concordam.<br>'
     +'<b>Verificação.</b> Um terceiro teste em $\\omega=0$: $Y(e^{j0})=\\dfrac{1}{\\tfrac12\\cdot\\tfrac23}=3$ e, somando a forma fechada, $3\\cdot\\dfrac{1}{1-\\tfrac12}-2\\cdot\\dfrac{1}{1-\\tfrac13}=6-3=3$. É também o produto das duas somas, $2\\cdot\\tfrac32=3$, como exige a multiplicação das transformadas em $\\omega=0$.',
  err:'Escrever as frações parciais com denominadores $\\left(e^{-j\\omega}-\\tfrac12\\right)$ em vez de $\\left(1-\\tfrac12e^{-j\\omega}\\right)$. Só a segunda forma tem como inversa $a^{n}u[n]$; a primeira pertence a outro par e produz uma sequência lateral esquerda.',
  teach:'Peça a mesma convolução feita diretamente como uma soma de produtos. É uma série geométrica disfarçada e dá o mesmo resultado, mas o caminho pelo domínio da frequência se generaliza para qualquer número de polos, e a soma direta não.' },

{ id:'D6-29', module:'M6', type:'full', src:'Final Q3',
  stem:'Dois filtros são definidos por$$h_1[n]=\\frac{\\sin\\!\\left(\\tfrac{\\pi}{2}n\\right)}{\\pi n},\\qquad h_2[n]=\\delta[n]-\\frac{\\sin\\!\\left(\\tfrac{\\pi}{2}n\\right)}{\\pi n}.$$',
  parts:['Trace $H_1(e^{j\\omega})$ e $H_2(e^{j\\omega})$ em $-\\pi\\le\\omega\\le\\pi$.',
         'Determine a resposta ao impulso da conexão em paralelo $h_1[n]+h_2[n]$ e sua resposta em frequência.',
         'Determine a resposta em frequência da conexão em série $h_1[n]*h_2[n]$ e diga o que a conexão faz.'],
  sol:'<b>Dados.</b> Um filtro passa-baixas ideal com frequência de corte $\\tfrac{\\pi}{2}$ e seu complementar.<br>'
     +'<b>Pedido.</b> As duas respostas e o efeito de conectá-los de dois modos.<br>'
     +'<b>Método.</b> Trabalhe na frequência, porque as conexões em paralelo e em série viram soma e multiplicação. Transforme cada resposta ao impulso, some as respostas para a conexão em paralelo e multiplique-as para a conexão em série.<br>'
     +'<b>Solução — parte (a).</b>$$H_1(e^{j\\omega})=\\begin{cases}1,&|\\omega|<\\tfrac{\\pi}{2}\\\\0,&\\tfrac{\\pi}{2}<|\\omega|\\le\\pi,\\end{cases}$$e, como $\\delta[n]\\leftrightarrow1$,$$H_2(e^{j\\omega})=1-H_1(e^{j\\omega})=\\begin{cases}0,&|\\omega|<\\tfrac{\\pi}{2}\\\\1,&\\tfrac{\\pi}{2}<|\\omega|\\le\\pi,\\end{cases}$$o filtro passa-altas complementar.<br>'
     +'<b>Solução — parte (b).</b> Somando as respostas ao impulso, os termos em sinc se cancelam e $h_1[n]+h_2[n]=\\delta[n]$, logo a conexão em paralelo tem resposta em frequência$$H_1+H_2=1$$em todas as frequências: juntos, os dois filtros deixam passar tudo, e é isso que significa serem complementares.<br>'
     +'<b>Solução — parte (c).</b> Em série, as respostas se multiplicam:$$H_1H_2=H_1\\left(1-H_1\\right)=H_1-H_1^{2}.$$Como $H_1$ vale $0$ ou $1$ em toda parte, $H_1^{2}=H_1$ e o produto é zero em todas as frequências. A cascata não deixa passar nada — sua resposta ao impulso é a sequência nula.<br>'
     +'<b>Verificação.</b> A parte (c) faz sentido banda por banda: abaixo de $\\tfrac{\\pi}{2}$ o segundo filtro bloqueia o que o primeiro deixou passar, e acima dela o primeiro bloqueia o que o segundo deixaria passar. Nenhuma frequência sobrevive aos dois. A parte (b) é a mesma afirmação lida ao contrário: toda frequência sobrevive a exatamente um deles.',
  figSol:()=>pair(
    (()=>{const a=P.Axes({w:520,h:250,xr:[-3.4,3.4],yr:[-0.15,1.35],xlabel:'\\omega\\;(\\text{rad/amostra})',xpi:Math.PI/2,ylabel:'H_1(e^{j\\omega})',
      pad:{l:60,r:26,t:28,b:38},ystep:0.5});
      a.poly([[-3.4,0],[-Math.PI/2,0],[-Math.PI/2,1],[Math.PI/2,1],[Math.PI/2,0],[3.4,0]],{color:C.h});
      return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:250,xr:[-3.4,3.4],yr:[-0.15,1.35],xlabel:'\\omega\\;(\\text{rad/amostra})',xpi:Math.PI/2,ylabel:'H_2(e^{j\\omega})',
      pad:{l:60,r:26,t:28,b:38},ystep:0.5});
      a.poly([[-3.4,1],[-Math.PI/2,1],[-Math.PI/2,0],[Math.PI/2,0],[Math.PI/2,1],[3.4,1]],{color:C.mid});
      return a.svg();})()),
  err:'Concluir, a partir da parte (b), que a conexão em série também dá $\\delta[n]$, com o argumento de que os dois filtros são inversos um do outro. Complementar não é inverso: filtros complementares somam um, filtros inversos multiplicam um, e estes dois multiplicam zero.',
  teach:'Use este par para comparar as conexões em série e em paralelo. Depois peça um filtro que inverta $h_1$. Não existe inverso, porque $H_1$ é zero em metade da banda, então a multiplicação por outra resposta finita não pode restaurar essas frequências.' },

{ id:'D6-30', module:'M6', type:'full', src:'Final Q3',
  stem:'Seja $p[n]=\\sum_{k=-\\infty}^{\\infty}\\delta[n-5k]$ um trem de impulsos periódico, e seja $x[n]$ uma sequência cuja TFTD vale $1$ para $|\\omega|<\\tfrac{\\pi}{5}$ e zero nos demais pontos de $-\\pi\\le\\omega\\le\\pi$.',
  parts:['Determine a TFTD de $p[n]$.',
         'Determine e trace a TFTD de $y[n]=x[n]p[n]$.',
         'Diga se $x[n]$ pode ser recuperada de $y[n]$ por um filtro passa-baixas ideal e, se puder, dê o filtro.'],
  sol:'<b>Dados.</b> Um trem de impulsos de período $5$ e uma sequência de banda limitada.<br>'
     +'<b>Pedido.</b> O espectro do trem, o espectro do produto e se o produto pode ser desfeito.<br>'
     +'<b>Método.</b> Use o par do trem de impulsos, porque $p[n]$ é periódico com período $N$. Depois use a convolução periódica, porque multiplicar por $p[n]$ no tempo replica o espectro com espaçamento $\\tfrac{2\\pi}{N}$.<br>'
     +'<b>Solução — parte (a).</b> Os coeficientes de $p[n]$ são $a_k=\\tfrac15$ para todo $k$, logo$$P(e^{j\\omega})=\\frac{2\\pi}{5}\\sum_{k=-\\infty}^{\\infty}\\delta\\!\\left(\\omega-\\frac{2\\pi k}{5}\\right).$$'
     +'<b>Solução — parte (b).</b> A convolução periódica com o fator $\\tfrac{1}{2\\pi}$ dá$$Y(e^{j\\omega})=\\frac15\\sum_{k=0}^{4}X\\!\\left(e^{j(\\omega-2\\pi k/5)}\\right),$$cinco cópias da banda, cada uma de altura $\\tfrac15$, centradas em $\\omega=0,\\pm\\tfrac{2\\pi}{5},\\pm\\tfrac{4\\pi}{5}$. Cada cópia ocupa uma largura de $\\tfrac{2\\pi}{5}$ e o espaçamento é $\\tfrac{2\\pi}{5}$, então as cópias preenchem o eixo borda a borda, sem se sobrepor.<br>'
     +'<b>Solução — parte (c).</b> <b>Sim.</b> Como as cópias não se sobrepõem, a que está centrada na origem fica intacta. Um filtro passa-baixas ideal com frequência de corte $\\tfrac{\\pi}{5}$ e ganho $5$,$$H(e^{j\\omega})=\\begin{cases}5,&|\\omega|<\\tfrac{\\pi}{5}\\\\0,&\\text{caso contrário,}\\end{cases}$$mantém essa cópia e restaura sua altura, dando exatamente $X$.<br>'
     +'<b>Verificação.</b> Conte as larguras. Cinco cópias de largura $\\tfrac{2\\pi}{5}$ ocupam $2\\pi$ no total, exatamente um período, então elas o cobrem sem sobra e sem duplicação. Se a banda fosse um pouco mais larga que $\\tfrac{\\pi}{5}$ de cada lado, as cópias se sobreporiam e a parte (c) falharia — essa é a condição de amostragem no contexto de tempo discreto.',
  figSol:()=>{const a=P.Axes({w:1080,h:270,xr:[-3.4,3.4],yr:[-0.05,0.3],xlabel:'\\omega\\;(\\text{rad/amostra})',xpi:Math.PI/4,ylabel:'Y(e^{j\\omega})',
      pad:{l:60,r:28,t:30,b:38},ystep:0.1});
    a.poly([[-3.4,0.2],[3.4,0.2]],{color:C.out}); return a.svg();},
  err:'Informar cinco bandas separadas, com intervalos entre elas. A meia largura da banda é $\\tfrac{\\pi}{5}$ e o espaçamento é $\\tfrac{2\\pi}{5}$, então cada cópia tem exatamente a largura do intervalo que precisa preencher: o resultado é uma constante $\\tfrac15$ ao longo de todo o período, sem nenhum intervalo.',
  teach:'Explique por que o espectro da parte (b) é plano: as bandas replicadas cobrem exatamente o período, sem intervalos nem sobreposição. Depois peça $y[n]$ no tempo. É $x[0]\\delta[n]$ repetido, cuja transformada é constante.' }

]);

/* The practice questions sit at the end of the module. */
window.DRILL_M6 = [

{ id:'m6-drill', module:'M6', nav:'Módulo 6 · exercícios',
  title:'Módulo 6 — exercícios', src:'pp. 64–79',
  objective:'Trinta questões abertas com soluções detalhadas, na forma em que são cobradas.',
  keywords:'exercicios modulo 6 tftd transformada de fourier de tempo discreto sequencia geometrica janela retangular transformada inversa resposta em frequencia parseval simetria',
  steps:0, blocks:[
  {t:'eyebrow', text:'Módulo 6 · Exercícios D6-01 … D6-30', src:'pp. 64–79'},
  {t:'title', text:'Exercícios'},
  {t:'small', html:'Resolva cada questão no papel antes de abrir a solução. Primeiro confira $X(e^{j0})=\\sum_n x[n]$, a soma total da sequência. Em seguida confira $x[0]=\\frac{1}{2\\pi}\\int_{2\\pi}X(e^{j\\omega})\\,\\d\\omega$, a média do espectro. Para uma sequência real, confira também que $\\left|X(e^{j\\omega})\\right|$ é par e que $\\angle X(e^{j\\omega})$ é ímpar.'},
  {t:'rule', short:true},
  {t:'drill', module:'M6'}
]}

];
})();
