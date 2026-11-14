/* ==========================================================================
   Practice questions — Module 3.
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
   MODULE 3 — Linear Time-Invariant Systems
   ====================================================================== */

CONTENT.DRILL = CONTENT.DRILL.concat([

/* ---------- Type A — impulse response from a difference equation ---------- */

{ id:'D3-01', module:'M3', type:'dt-h', src:'MT1 Q3',
  stem:'A entrada e a saída de um sistema LIT de tempo discreto estão relacionadas por $$y[n]=2x[n]-x[n-1]+3x[n-3].$$',
  parts:['Determine e esboce a resposta ao impulso $h[n]$.',
         'Para a entrada $x[n]=u[n]-u[n-3]$, calcule e esboce $y[n]=x[n]*h[n]$.'],
  sol:'<b>Dados.</b> Uma relação não recursiva com três termos, nos atrasos $0$, $1$ e $3$.<br>'
     +'<b>Pedido.</b> $h[n]$ e, depois, a resposta a uma entrada retangular de três amostras.<br>'
     +'<b>Método.</b> A resposta ao impulso é a saída para $x[n]=\\delta[n]$; substitua essa entrada na relação. Cada termo $c\\,x[n-n_0]$ passa então a $c\\,\\delta[n-n_0]$, o que coloca o coeficiente no atraso indicado.<br>'
     +'<b>Solução — parte (a).</b>$$h[n]=2\\delta[n]-\\delta[n-1]+3\\delta[n-3],$$isto é, $h[0]=2$, $h[1]=-1$, $h[2]=0$, $h[3]=3$, e zero nos demais pontos. O suporte é $0\\le n\\le3$.<br>'
     +'<b>Solução — parte (b).</b> A entrada é $x[n]=1$ para $n=0,1,2$ e zero nos demais pontos, logo$$y[n]=h[n]+h[n-1]+h[n-2].$$Deslizando a janela de três termos ao longo de $h$:$$y[0]=2,\\quad y[1]=1,\\quad y[2]=1,\\quad y[3]=2,\\quad y[4]=3,\\quad y[5]=3,$$e $y[n]=0$ caso contrário.<br>'
     +'<b>Verificação.</b> O suporte deve ser $0\\le n\\le5$, pois $[0,2]+[0,3]=[0,5]$; as seis amostras calculadas têm esse suporte. Os totais devem se multiplicar: $\\sum h[n]=2-1+0+3=4$ e $\\sum x[n]=3$, logo $\\sum y[n]=12$. As amostras calculadas dão $2+1+1+2+3+3=12$.',
  figSol:()=>pair(
    (()=>{const a=P.Axes({w:520,h:250,xr:[-1.6,4.6],yr:[-2.6,3.8],xlabel:'n',ylabel:'h[n]',
      pad:{l:46,r:26,t:30,b:34},xstep:1,ystep:1});
      a.stem(seq([2,-1,0,3],0),{color:C.h}); return a.svg();})(),
    (()=>{const H=[2,-1,0,3];const y=n=>[0,1,2].reduce((s,k)=>s+((n-k>=0&&n-k<=3)?H[n-k]:0),0);
      const a=P.Axes({w:520,h:250,xr:[-1.6,7.6],yr:[-1.6,4.6],xlabel:'n',ylabel:'y[n]',
      pad:{l:46,r:26,t:30,b:34},xstep:1,ystep:1});
      a.stem(disc(y,-1,7),{color:C.out}); return a.svg();})()),
  err:'Colocar os coeficientes no índice errado, quase sempre lendo $3x[n-3]$ como um valor em $n=-3$. O atraso no argumento é a posição em $h$, e seu sinal algébrico não se inverte.',
  teach:'Peça ao aluno que dê o suporte de $h$ antes da parte (b). Esse suporte é necessário para prever o suporte de $y$ e fornece uma verificação independente da convolução.' },

{ id:'D3-02', module:'M3', type:'dt-h', src:'MT1 Q3',
  stem:'Um sistema LIT de tempo discreto é descrito por $$y[n]=\\tfrac14\\,y[n-1]+x[n],$$e está inicialmente em repouso.',
  parts:['Determine e esboce a resposta ao impulso $h[n]$.',
         'Para a entrada $x[n]=u[n]$, calcule e esboce $y[n]$.',
         'Dê o limite de $y[n]$ quando $n\\to\\infty$ e diga o que ele significa.'],
  sol:'<b>Dados.</b> Uma recursão de primeira ordem com coeficientes constantes, em repouso antes da chegada da entrada.<br>'
     +'<b>Pedido.</b> $h[n]$, a resposta ao degrau e seu limite.<br>'
     +'<b>Método.</b> Use $x[n]=\\delta[n]$, porque a saída resultante é $h[n]$, e itere a partir da condição de repouso dada. Na segunda parte, a convolução com $u[n]$ forma a soma cumulativa de um $h[n]$ causal.<br>'
     +'<b>Solução — parte (a).</b> Com $y[-1]=0$:$$h[0]=\\tfrac14(0)+1=1,\\quad h[1]=\\tfrac14(1)=\\tfrac14,\\quad h[2]=\\tfrac14\\!\\left(\\tfrac14\\right)=\\tfrac{1}{16},$$logo$$h[n]=\\left(\\tfrac14\\right)^{\\!n}u[n].$$'
     +'<b>Solução — parte (b).</b> Com $x[n]=u[n]$,$$y[n]=\\sum_{k=0}^{n}\\left(\\tfrac14\\right)^{\\!n-k}=\\sum_{m=0}^{n}\\left(\\tfrac14\\right)^{\\!m}=\\frac{1-\\left(\\tfrac14\\right)^{n+1}}{1-\\tfrac14}$$para $n\\ge0$, isto é,$$y[n]=\\frac43\\left[1-\\left(\\tfrac14\\right)^{\\!n+1}\\right]u[n].$$'
     +'<b>Solução — parte (c).</b> $\\left(\\tfrac14\\right)^{n+1}\\to0$, logo $y[n]\\to\\tfrac43$. O sistema se estabiliza em $4/3$ vezes a altura do degrau.<br>'
     +'<b>Verificação.</b> A recursão direta com $x[n]=u[n]$ dá $y[0]=1$, $y[1]=\\tfrac14+1=\\tfrac54$ e $y[2]=\\tfrac14\\!\\left(\\tfrac54\\right)+1=\\tfrac{21}{16}$. A forma fechada dá os mesmos três valores. Seu limite também é igual a $\\sum_n h[n]=\\dfrac{1}{1-1/4}=\\dfrac43$, como se exige do valor final da resposta ao degrau.',
  figSol:()=>pair(
    (()=>{const a=P.Axes({w:520,h:260,xr:[-1.6,6.6],yr:[-0.2,1.3],xlabel:'n',ylabel:'h[n]',
      pad:{l:46,r:26,t:30,b:34},xstep:1,ystep:0.5});
      a.stem(disc(n=>n>=0?Math.pow(0.25,n):0,-1,6),{color:C.h}); return a.svg();})(),
    (()=>{const y=n=>n<0?0:(4/3)*(1-Math.pow(0.25,n+1));
      const a=P.Axes({w:520,h:260,xr:[-1.6,8.6],yr:[-0.2,1.7],xlabel:'n',ylabel:'y[n]',
      pad:{l:46,r:26,t:30,b:34},xstep:1,ystep:0.5});
      a.hline(4/3,{color:C.muted,dash:'4 5'});
      a.stem(disc(y,-1,8),{color:C.out});
      a.note(8.2,1.46,'\\tfrac{4}{3}',{anchor:'end',color:C.muted,fs:14,tex:true});
      return a.svg();})()),
  err:'Escrever $h[n]=(1/4)^{n}$ sem o degrau, o que torna a resposta ao impulso não nula para todo $n$ negativo e transforma um sistema causal estável em um sistema sem suporte bem definido.',
  teach:'A condição de repouso torna a recursão bem posta. Exija que o aluno escreva $y[-1]=0$ antes da iteração, para que o valor inicial fique explícito.' },

{ id:'D3-03', module:'M3', type:'dt-h',
  stem:'Um sistema LIT de tempo discreto é descrito por $$y[n]=x[n+1]-2x[n]+x[n-1],$$que usa um valor futuro da entrada e, portanto, não é causal.',
  parts:['Determine e esboce a resposta ao impulso $h[n]$.',
         'Para a entrada $x[n]=u[n+1]-u[n-2]$ (igual a $1$ em $n=-1,0,1$), calcule e esboce $y[n]=x[n]*h[n]$.',
         'Usando apenas $\\sum_n h[n]$ e $\\sum_n x[n]$, dê $\\sum_n y[n]$ sem somar as amostras da parte (b), e confirme que os dois valores coincidem.'],
  sol:'<b>Dados.</b> Uma relação não causal de três coeficientes — a segunda diferença discreta — e uma entrada retangular de três amostras.<br>'
     +'<b>Pedido.</b> $h[n]$, $y[n]$ e uma verificação pela soma que dispensa somar amostras individuais.<br>'
     +'<b>Método.</b> Substitua $x[n]=\\delta[n]$, porque a saída é então $h[n]$. Localize cada impulso igualando seu argumento a zero. Em particular, $\\delta[n+1]$ é não nulo em $n=-1$.<br>'
     +'<b>Solução — parte (a).</b>$$h[n]=\\delta[n+1]-2\\delta[n]+\\delta[n-1],$$isto é, $h[-1]=1$, $h[0]=-2$, $h[1]=1$, e zero nos demais pontos.<br>'
     +'<b>Solução — parte (b).</b> Com $x[n]=1$ para $n=-1,0,1$, $y[n]=h[n+1]+h[n]+h[n-1]$. Deslizando a janela:$$y[-2]=1,\\quad y[-1]=-1,\\quad y[0]=0,\\quad y[1]=-1,\\quad y[2]=1,$$e $y[n]=0$ caso contrário.<br>'
     +'<b>Solução — parte (c).</b> $\\sum_n h[n]=1-2+1=0$ e $\\sum_n x[n]=3$, logo $\\sum_n y[n]=0\\cdot3=0$ para essa entrada. Somar as amostras da parte (b) dá $1-1+0-1+1=0$, o que confere.<br>'
     +'<b>Verificação.</b> Substitua a entrada diretamente na relação original em $n=0$: $y[0]=x[1]-2x[0]+x[-1]=1-2(1)+1=0$, o que coincide com a parte (b). Além disso, $\\sum_n h[n]=0$, logo uma entrada constante produz saída nula. Isso concorda com a interpretação do sistema como uma segunda diferença discreta.',
  figSol:()=>pair(
    (()=>{const a=P.Axes({w:520,h:260,xr:[-2.6,2.6],yr:[-2.6,1.6],xlabel:'n',ylabel:'h[n]',
      pad:{l:46,r:26,t:30,b:34},xstep:1,ystep:1});
      a.stem(seq([1,-2,1],-1),{color:C.h}); return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:260,xr:[-3.6,3.6],yr:[-1.6,1.6],xlabel:'n',ylabel:'y[n]',
      pad:{l:46,r:26,t:30,b:34},xstep:1,ystep:1});
      a.stem(seq([1,-1,0,-1,1],-2),{color:C.out}); return a.svg();})()),
  err:'Colocar o termo $x[n+1]$ em $n=+1$ em $h$, em vez de $n=-1$, invertendo o sentido de um deslocamento de avanço porque os atrasos costumam ser positivos.',
  teach:'Destaque que este sistema é não causal — ele precisa de $x[n+1]$ para formar $y[n]$ — e pergunte o que isso significa para implementá-lo em tempo real. O Módulo 3 volta exatamente a essa questão ao tratar de causalidade.' },

{ id:'D3-04', module:'M3', type:'dt-h',
  stem:'Dois sistemas LIT de tempo discreto são descritos por suas próprias equações de diferenças,$$y_1[n]=x[n]+x[n-1]\\qquad\\text{e}\\qquad y_2[n]=x[n]-x[n-1].$$',
  parts:['Determine $h_1[n]$ e $h_2[n]$.',
         'Os dois sistemas são ligados em cascata. Determine e esboce a resposta ao impulso da cascata, $h_c[n]=h_1[n]*h_2[n]$.',
         'Os mesmos dois sistemas são ligados em paralelo, com as saídas somadas. Determine $h_p[n]=h_1[n]+h_2[n]$ e use-a para obter a resposta a $x[n]=3\\delta[n-4]$.'],
  sol:'<b>Dados.</b> Um operador de soma de dois coeficientes e um operador de diferença de dois coeficientes, cada um definido por sua própria relação.<br>'
     +'<b>Pedido.</b> Suas respostas ao impulso, e a resposta ao impulso da cascata e da combinação em paralelo.<br>'
     +'<b>Método.</b> Aplique um impulso a cada sistema para obter $h_1$ e $h_2$. Para a cascata, faça a convolução das duas, porque sistemas LIT em cascata têm resposta ao impulso $h_1*h_2$. Para a ligação em paralelo, some-as, porque as duas saídas são somadas.<br>'
     +'<b>Solução — parte (a).</b>$$h_1[n]=\\delta[n]+\\delta[n-1],\\qquad h_2[n]=\\delta[n]-\\delta[n-1],$$isto é, $h_1[0]=h_1[1]=1$ e $h_2[0]=1,\\,h_2[1]=-1$.<br>'
     +'<b>Solução — parte (b).</b>$$\\begin{aligned}h_c[0]&=h_1[0]h_2[0]=1,\\\\h_c[1]&=h_1[0]h_2[1]+h_1[1]h_2[0]=-1+1=0,\\\\h_c[2]&=h_1[1]h_2[1]=-1,\\end{aligned}$$logo$$h_c[n]=\\delta[n]-\\delta[n-2].$$'
     +'<b>Solução — parte (c).</b>$$h_p[0]=1+1=2,\\qquad h_p[1]=1-1=0,$$logo $h_p[n]=2\\delta[n]$ — um ganho puro de $2$. A resposta a $x[n]=3\\delta[n-4]$ é $y[n]=h_p[n]*x[n]=2\\cdot3\\,\\delta[n-4]=6\\delta[n-4]$.<br>'
     +'<b>Verificação.</b> A comutatividade exige que $h_2*h_1$ dê o mesmo resultado. Ela dá $h_2[0]h_1[0]=1$, $h_2[0]h_1[1]+h_2[1]h_1[0]=1-1=0$ e $h_2[1]h_1[1]=-1$. O total também confere: $\\sum h_1=2$ e $\\sum h_2=0$, logo $\\sum h_c=2\\cdot0=0$, e $1+0-1=0$.',
  figSol:()=>{const a=P.Axes({w:1080,h:260,xr:[-1.6,3.6],yr:[-1.6,1.6],xlabel:'n',ylabel:'h_c[n]',
      pad:{l:52,r:28,t:30,b:34},xstep:1,ystep:1});
    a.stem(seq([1,0,-1],0),{color:C.h}); return a.svg();},
  err:'Calcular $h_c$ ou $h_p$ ponto a ponto — multiplicando ou somando $h_1[n]$ e $h_2[n]$ amostra por amostra nos mesmos índices — em vez de efetuar a convolução de fato para a cascata e a soma simples para a combinação em paralelo.',
  teach:'Pergunte qual propriedade — comutativa, distributiva ou associativa — é usada em cada parte antes de começar qualquer conta. Confundir a soma do paralelo com a convolução da cascata é o erro mais comum nesta questão.' },

/* ---------- Type B — convolution sum, from given figures ---------- */

{ id:'D3-05', module:'M3', type:'dt-conv', src:'MT1 Q3',
  stem:'As sequências $x[n]$ e $h[n]$ de um sistema LIT de tempo discreto são mostradas abaixo.',
  figure:()=>pair(
    (()=>{const a=P.Axes({w:520,h:230,xr:[-1.6,3.6],yr:[-0.6,3.6],xlabel:'n',ylabel:'x[n]',
      pad:{l:44,r:24,t:26,b:32},xstep:1,ystep:1});
      a.stem(seq([1,2,3],0),{color:C.in}); return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:230,xr:[-1.6,2.6],yr:[-1.6,1.6],xlabel:'n',ylabel:'h[n]',
      pad:{l:44,r:24,t:26,b:32},xstep:1,ystep:1});
      a.stem(seq([1,-1],0),{color:C.h}); return a.svg();})()),
  parts:['Calcule e esboce $y[n]=x[n]*h[n]$.',
         'Diga qual amostra de $y[n]$ tem o maior módulo e explique por quê.'],
  sol:'<b>Dados.</b> $x[n]$, um pulso em rampa de três amostras, $1,2,3$ em $n=0,1,2$; $h[n]$, o filtro de diferença de dois coeficientes, $1$ em $n=0$ e $-1$ em $n=1$.<br>'
     +'<b>Pedido.</b> $y[n]=x*h$, e onde fica sua maior amostra.<br>'
     +'<b>Método.</b> Use diretamente os dois termos de impulso de $h[n]$. A convolução com $\\delta[n]$ devolve $x[n]$, e a convolução com $-\\delta[n-1]$ devolve $-x[n-1]$. Portanto $y[n]=x[n]-x[n-1]$; estenda $x[n]$ com zeros fora de seu suporte antes de avaliá-lo.<br>'
     +'<b>Solução — parte (a).</b> $y[0]=x[0]-x[-1]=1-0=1$; $y[1]=x[1]-x[0]=2-1=1$; $y[2]=x[2]-x[1]=3-2=1$; $y[3]=x[3]-x[2]=0-3=-3$; zero nos demais pontos.<br>'
     +'<b>Solução — parte (b).</b> $|y[3]|=3$ é o maior, no ponto em que $x$ cai abruptamente de $3$ para $0$. Em todo trecho em que $x$ varia à taxa constante de $+1$ por amostra, $y$ vale a constante $1$; só o salto artificial na borda final do pulso produz um valor diferente.<br>'
     +'<b>Verificação.</b> Os suportes se somam: $x$ ocupa $0\\le n\\le2$ (largura $3$) e $h$ ocupa $0\\le n\\le1$ (largura $2$), logo $y$ deve ocupar $0\\le n\\le3$ (largura $4=3+2-1$), o que coincide com o intervalo calculado. Os totais se multiplicam: $\\sum h=0$, logo $\\sum y$ deve ser $0$ qualquer que seja $x$, e $1+1+1-3=0$ o confirma.',
  figSol:()=>{const a=P.Axes({w:1080,h:260,xr:[-1.6,4.6],yr:[-3.6,1.6],xlabel:'n',ylabel:'y[n]',
      pad:{l:52,r:28,t:30,b:34},xstep:1,ystep:1});
    a.stem(seq([1,1,1,-3],0),{color:C.out}); return a.svg();},
  err:'Calcular $y[n]=x[n]-x[n+1]$ — tomando a diferença no sentido errado, por inverter a convenção de sinal algébrico de $h$ —, o que desloca cada amostra da resposta em uma posição e inverte seu sinal algébrico.',
  teach:'Peça que a afirmação geral “$\\sum h=0$ força $\\sum y=0$, para qualquer $x$” seja enunciada antes de fazer a verificação numérica.' },

{ id:'D3-06', module:'M3', type:'dt-conv', src:'MT1 Q3',
  stem:'As sequências $x[n]$ e $h[n]$ de um sistema LIT de tempo discreto são mostradas abaixo.',
  figure:()=>pair(
    (()=>{const a=P.Axes({w:520,h:230,xr:[-3.6,3.6],yr:[-0.6,3.6],xlabel:'n',ylabel:'x[n]',
      pad:{l:44,r:24,t:26,b:32},xstep:1,ystep:1});
      a.stem(seq([1,2,3,2,1],-2),{color:C.in}); return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:230,xr:[-1.6,2.6],yr:[-0.6,1.6],xlabel:'n',ylabel:'h[n]',
      pad:{l:44,r:24,t:26,b:32},xstep:1,ystep:1});
      a.stem(seq([1,1],0),{color:C.h}); return a.svg();})()),
  parts:['Calcule e esboce $y[n]=x[n]*h[n]$.',
         'Verifique que $y[n]$ é simétrico em relação a $n=0.5$ e diga por que esse ponto é o esperado.'],
  sol:'<b>Dados.</b> $x[n]$, um pulso triangular simétrico, $1,2,3,2,1$ em $n=-2,\\dots,2$; $h[n]$, o operador de soma de dois coeficientes, $1$ em $n=0$ e $n=1$.<br>'
     +'<b>Pedido.</b> $y[n]=x*h$, e seu eixo de simetria.<br>'
     +'<b>Método.</b> Os dois impulsos de $h[n]$ dão $y[n]=x[n]+x[n-1]$. Essa forma é mais curta que avaliar a soma completa e mostra diretamente como cada par de amostras vizinhas contribui.<br>'
     +'<b>Solução — parte (a).</b>$$y[n]=1,\\,3,\\,5,\\,5,\\,3,\\,1\\quad\\text{para}\\quad n=-2,-1,0,1,2,3,$$e zero nos demais pontos.<br>'
     +'<b>Solução — parte (b).</b> $y[-2]=y[3]=1$, $y[-1]=y[2]=3$, $y[0]=y[1]=5$: simétrico em relação a $n=\\tfrac12$. $x$ é simétrico em relação a $n=0$ e $h$ é simétrico em relação a seu próprio ponto médio $n=\\tfrac12$; a convolução de um sinal simétrico em relação a $a$ com outro simétrico em relação a $b$ é simétrica em relação a $a+b$, aqui $0+\\tfrac12=\\tfrac12$.<br>'
     +'<b>Verificação.</b> Os suportes se somam: $x$ tem largura $5$ (de $-2$ a $2$), $h$ tem largura $2$, logo $y$ deve ter largura $6=5+2-1$, o que coincide com as seis amostras não nulas encontradas. Os totais se multiplicam: $\\sum x=1+2+3+2+1=9$, $\\sum h=2$, produto $18$; $\\sum y=1+3+5+5+3+1=18$.',
  figSol:()=>{const a=P.Axes({w:1080,h:260,xr:[-3.6,4.6],yr:[-0.6,5.6],xlabel:'n',ylabel:'y[n]',
      pad:{l:52,r:28,t:30,b:34},xstep:1,ystep:1});
    a.stem(seq([1,3,5,5,3,1],-2),{color:C.out}); return a.svg();},
  err:'Colocar o eixo de simetria em $n=0$, o centro de $x$ sozinho, ignorando o deslocamento de meia amostra com que o próprio $h$ contribui para a soma.',
  teach:'Peça a regra geral de soma das simetrias — “centro de $x$ mais centro de $h$” — antes de conferir os números, para que a regra seja enunciada e não apenas observada depois.' },

{ id:'D3-07', module:'M3', type:'dt-conv', src:'MT1 Q3',
  stem:'As sequências $x[n]$ e $h[n]$ de um sistema LIT de tempo discreto são mostradas abaixo.',
  figure:()=>pair(
    (()=>{const a=P.Axes({w:520,h:230,xr:[-1.6,4.6],yr:[-0.6,1.6],xlabel:'n',ylabel:'x[n]',
      pad:{l:44,r:24,t:26,b:32},xstep:1,ystep:1});
      a.stem(seq([1,1,1,1],0),{color:C.in}); return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:230,xr:[-1.6,3.6],yr:[-0.6,2.6],xlabel:'n',ylabel:'h[n]',
      pad:{l:44,r:24,t:26,b:32},xstep:1,ystep:1});
      a.stem(seq([1,2,1],0),{color:C.h}); return a.svg();})()),
  parts:['Calcule e esboce $y[n]=x[n]*h[n]$.',
         'Confirme que o valor de pico de $y[n]$ é igual a $\\sum_n h[n]$ e dê os dois índices em que o pico ocorre.'],
  sol:'<b>Dados.</b> $x[n]$, um pulso retangular de altura $1$ em $0\\le n\\le3$; $h[n]$, um filtro ponderado de três coeficientes, $1,2,1$ em $n=0,1,2$.<br>'
     +'<b>Pedido.</b> $y[n]=x*h$ e seu pico.<br>'
     +'<b>Método.</b> Escreva a entrada retangular como quatro impulsos deslocados de peso unitário. A linearidade dá então $y[n]=h[n]+h[n-1]+h[n-2]+h[n-3]$, logo cada amostra da saída é a soma das amostras de $h$ que se sobrepõem.<br>'
     +'<b>Solução — parte (a).</b>$$y[n]=1,\\,3,\\,4,\\,4,\\,3,\\,1\\quad\\text{para}\\quad n=0,1,2,3,4,5,$$e zero nos demais pontos.<br>'
     +'<b>Solução — parte (b).</b> $\\sum_n h[n]=1+2+1=4$, que é igual ao valor de pico. O pico ocorre em $n=2$ e $n=3$, onde as três amostras não nulas de $h$ se sobrepõem ao intervalo em que $x=1$.<br>'
     +'<b>Verificação.</b> Os suportes se somam: $x$ tem largura $4$, $h$ tem largura $3$, logo $y$ tem largura $6=4+3-1$, o que coincide com as seis amostras encontradas. Os totais se multiplicam: $\\sum x=4$, $\\sum h=4$, produto $16$; $\\sum y=1+3+4+4+3+1=16$. A sequência também é um palíndromo, $y[n]=y[5-n]$, o que é coerente com a regra de soma das simetrias da questão anterior: $x$ é simétrico em relação a $n=1.5$ e $h$ em relação a $n=1$, logo $y$ deve ser simétrico em relação a $2.5$.',
  figSol:()=>{const a=P.Axes({w:1080,h:260,xr:[-1.6,6.6],yr:[-0.6,4.6],xlabel:'n',ylabel:'y[n]',
      pad:{l:52,r:28,t:30,b:34},xstep:1,ystep:1});
    a.stem(seq([1,3,4,4,3,1],0),{color:C.out}); return a.svg();},
  err:'Situar o pico em $n=0$ ou $n=5$, as bordas do suporte de $y$. As amostras mais próximas das bordas de uma convolução de dois sinais não negativos são sempre as menores, não as maiores.',
  teach:'Peça ao aluno que marque, antes de calcular, em quais deslocamentos o sinal mais curto (aqui $h$) fica inteiramente dentro do suporte do mais longo. É ali que o pico deve estar.' },

{ id:'D3-08', module:'M3', type:'dt-conv', src:'MT1 Q3',
  stem:'As sequências $x[n]$ e $h[n]$ de um sistema LIT de tempo discreto são mostradas abaixo.',
  figure:()=>pair(
    (()=>{const a=P.Axes({w:520,h:230,xr:[-1.6,3.6],yr:[-1.6,3.6],xlabel:'n',ylabel:'x[n]',
      pad:{l:44,r:24,t:26,b:32},xstep:1,ystep:1});
      a.stem(seq([2,-1,3],0),{color:C.in}); return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:230,xr:[-2.6,2.6],yr:[-1.6,1.6],xlabel:'n',ylabel:'h[n]',
      pad:{l:44,r:24,t:26,b:32},xstep:1,ystep:1});
      a.stem(seq([1,0,-1],-1),{color:C.h}); return a.svg();})()),
  parts:['Calcule e esboce $y[n]=x[n]*h[n]$.',
         'Mostre que $y[n]=x[n+1]-x[n-1]$ diretamente a partir das duas posições não nulas de $h[n]$ e use isso para conferir uma amostra da parte (a) sem repetir a soma completa.'],
  sol:'<b>Dados.</b> Um $x[n]$ assimétrico de três amostras; o filtro não causal de dois coeficientes $h[n]=\\delta[n+1]-\\delta[n-1]$, um operador de diferença central.<br>'
     +'<b>Pedido.</b> $y[n]=x*h$, e uma fórmula abreviada para ele.<br>'
     +'<b>Método.</b> Como $h$ tem apenas duas amostras não nulas, use a propriedade de peneiramento na soma de convolução. Isso dá uma expressão de dois termos para $y[n]$ e evita uma tabela de deslocamentos mais longa.<br>'
     +'<b>Solução — parte (a).</b>$$y[n]=2,\\,-1,\\,1,\\,1,\\,-3\\quad\\text{para}\\quad n=-1,0,1,2,3,$$e zero nos demais pontos.<br>'
     +'<b>Solução — parte (b).</b> $y[n]=\\sum_k x[k]h[n-k]$, e $h[n-k]$ é não nulo apenas em $k=n+1$ (peso $1$) e $k=n-1$ (peso $-1$), logo $y[n]=x[n+1]-x[n-1]$ para todo $n$. Em $n=1$: $x[2]-x[0]=3-2=1$, o que coincide com $y[1]=1$ na tabela sem nenhuma soma em $k$.<br>'
     +'<b>Verificação.</b> Os suportes se somam: $x$ tem largura $3$, $h$ tem largura $3$, logo $y$ tem largura $5=3+3-1$, o que coincide com as cinco amostras não nulas. Os totais se multiplicam: $\\sum h=1-1=0$, logo $\\sum y$ deve ser $0$ independentemente de $x$, e $2-1+1+1-3=0$ o confirma.',
  figSol:()=>{const a=P.Axes({w:1080,h:260,xr:[-2.6,4.6],yr:[-3.6,2.6],xlabel:'n',ylabel:'y[n]',
      pad:{l:52,r:28,t:30,b:34},xstep:1,ystep:1});
    a.stem(seq([2,-1,1,1,-3],-1),{color:C.out}); return a.svg();},
  err:'Escrever $y[n]=x[n-1]-x[n+1]$, invertendo o sinal algébrico porque o $h$ refletido foi construído deslocando primeiro e refletindo depois, em vez do contrário.',
  teach:'Peça que a fórmula abreviada da parte (b) seja deduzida antes de tentar a parte (a) pela soma completa. Ela transforma um cálculo de cinco termos em duas consultas.' },

/* ---------- Type C — the convolution integral, closed form ---------- */

{ id:'D3-09', module:'M3', type:'ct-conv', src:'MT1 Q4',
  stem:'Sejam $x(t)=e^{-t}u(t)$ e $h(t)=u(t)-u(t-2)$.',
  figure:()=>pair(
    (()=>{const a=P.Axes({w:520,h:220,xr:[-1,5],yr:[-0.15,1.25],xlabel:'t\\;(\\text{s})',ylabel:'x(t)',
      pad:{l:46,r:24,t:22,b:32},xstep:1,ystep:0.5});
      a.curve(t=>t>=0?Math.exp(-t):0,{color:C.in}); return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:220,xr:[-1,5],yr:[-0.15,1.25],xlabel:'t\\;(\\text{s})',ylabel:'h(t)',
      pad:{l:46,r:24,t:22,b:32},xstep:1,ystep:0.5});
      a.curve(t=>(t>=0&&t<=2)?1:0,{color:C.h}); return a.svg();})()),
  parts:['Calcule $y(t)=x(t)*h(t)$ para $0\\le t<2$.',
         'Calcule $y(t)$ para $t\\ge2$.',
         'Confirme que os dois ramos coincidem em $t=2$ e dê $\\lim_{t\\to\\infty}y(t)$.'],
  sol:'<b>Dados.</b> Uma exponencial decrescente causal e um pulso retangular de altura unitária em $[0,2]$.<br>'
     +'<b>Pedido.</b> $y(t)$ nas duas regiões, e seu comportamento na junção e no infinito.<br>'
     +'<b>Método.</b> Use $y(t)=\\int x(\\tau)h(t-\\tau)\\,\\d\\tau$, porque os dois fatores têm condições de suporte simples em $\\tau$. O pulso deslocado é não nulo para $t-2<\\tau<t$; faça a interseção desse intervalo com $\\tau\\ge0$, o suporte de $x$.<br>'
     +'<b>Solução — parte (a).</b> Para $0\\le t<2$, $t-2<0$, logo a sobreposição é $0\\le\\tau\\le t$:$$y(t)=\\int_0^t e^{-\\tau}\\,\\d\\tau=1-e^{-t}.$$'
     +'<b>Solução — parte (b).</b> Para $t\\ge2$, $t-2\\ge0$, logo a sobreposição é $t-2\\le\\tau\\le t$:$$y(t)=\\int_{t-2}^{t}e^{-\\tau}\\,\\d\\tau=e^{-(t-2)}-e^{-t}=e^{-t}\\bigl(e^{2}-1\\bigr).$$'
     +'<b>Solução — parte (c).</b> Em $t=2$: o ramo (a) dá $1-e^{-2}$; o ramo (b) dá $e^{-2}(e^2-1)=1-e^{-2}$, igual. Quando $t\\to\\infty$, os dois termos do ramo (b) se anulam, logo $y(t)\\to0$.<br>'
     +'<b>Verificação.</b> Como $h(t)=u(t)-u(t-2)$, a distributividade dá $y(t)=s(t)-s(t-2)$, em que $s(t)=(1-e^{-t})u(t)$. Para $t\\ge2$, isso dá $(1-e^{-t})-(1-e^{-(t-2)})=e^{-(t-2)}-e^{-t}$. Para $0\\le t<2$, $s(t-2)=0$, logo $y(t)=1-e^{-t}$. Os dois resultados coincidem com os dois ramos acima.',
  figSol:()=>{const y=t=>t<0?0:(t<2?1-Math.exp(-t):Math.exp(-t)*(Math.exp(2)-1));
    const a=P.Axes({w:1080,h:270,xr:[-1,6],yr:[-0.1,1.05],xlabel:'t\\;(\\text{s})',ylabel:'y(t)',
      pad:{l:52,r:28,t:30,b:36},xstep:1,ystep:0.25});
    a.curve(y,{color:C.out,n:900});
    a.vline(2,{color:C.muted,opacity:.5});
    a.point(2,1-Math.exp(-2),{color:C.coral});
    return a.svg();},
  err:'Integrar em $0\\le\\tau\\le2$ para todo $t\\ge2$, esquecendo que a borda inferior do pulso, $\\tau=t-2$, já passou de $0$ e agora define o limite inferior.',
  teach:'Antes de escrever uma integral, peça ao aluno que iguale a borda móvel $t-2$ à borda fixa $0$. Isso dá a fronteira $t=2$ e separa os dois intervalos de integração.' },

{ id:'D3-10', module:'M3', type:'ct-conv', src:'MT1 Q4',
  stem:'Sejam $x(t)=1$ para $0<t<2$ e $h(t)=1$ para $0<t<3$, ambos nulos nos demais pontos.',
  figure:()=>pair(
    (()=>{const a=P.Axes({w:520,h:220,xr:[-1,6],yr:[-0.15,1.25],xlabel:'t\\;(\\text{s})',ylabel:'x(t)',
      pad:{l:46,r:24,t:22,b:32},xstep:1,ystep:0.5});
      a.curve(t=>(t>0&&t<2)?1:0,{color:C.in}); return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:220,xr:[-1,6],yr:[-0.15,1.25],xlabel:'t\\;(\\text{s})',ylabel:'h(t)',
      pad:{l:46,r:24,t:22,b:32},xstep:1,ystep:0.5});
      a.curve(t=>(t>0&&t<3)?1:0,{color:C.h}); return a.svg();})()),
  parts:['Liste as quatro fronteiras entre casos e diga de onde vem cada uma.',
         'Calcule $y(t)=x(t)*h(t)$ em cada um dos três casos não nulos.',
         'Verifique que a área total sob $y(t)$ é igual ao produto das larguras dos dois pulsos.'],
  sol:'<b>Dados.</b> Dois pulsos retangulares de altura unitária, de larguras $2$ e $3$.<br>'
     +'<b>Pedido.</b> As fronteiras entre casos, $y(t)$ em cada região e uma verificação pela área.<br>'
     +'<b>Método.</b> Use $y(t)=\\int x(\\tau)h(t-\\tau)\\,\\d\\tau$. O intervalo fixo é $(0,2)$ e o intervalo móvel é $(t-3,t)$. Iguale cada borda móvel a cada borda fixa antes de integrar; essas equações dão todas as fronteiras entre casos.<br>'
     +'<b>Solução — parte (a).</b> $t-3=0\\Rightarrow t=3$; $t-3=2\\Rightarrow t=5$; e as bordas de $x$ dão $t=0$, $t=2$ diretamente. Quatro fronteiras: $t=0,2,3,5$.<br>'
     +'<b>Solução — parte (b).</b> O comprimento da sobreposição é a resposta. $0<t<2$: sobreposição $(0,t)$, logo $y(t)=t$. $2<t<3$: sobreposição $(0,2)$, logo $y(t)=2$. $3<t<5$: sobreposição $(t-3,2)$, de comprimento $5-t$, logo $y(t)=5-t$. Fora de $[0,5]$, $y(t)=0$.<br>'
     +'<b>Solução — parte (c).</b> A área é um triângulo crescente ($\\tfrac12\\cdot2\\cdot2=2$), um retângulo plano ($1\\cdot2=2$) e um triângulo decrescente ($\\tfrac12\\cdot2\\cdot2=2$), total $6$. As larguras dos dois pulsos são $2$ e $3$, e $2\\times3=6$.<br>'
     +'<b>Verificação.</b> Continuidade em toda fronteira: $t=2$ dá $2$ pelos dois ramos, $t=3$ dá $2$ pelos dois, $t=5$ dá $0$ pelos dois — a convolução de dois sinais limitados não pode saltar. De forma independente, a altura do pico, $2=\\min(2,3)$, deve ser a menor das duas larguras, atingida sempre que o pulso mais curto fica inteiramente dentro do mais longo, o que acontece exatamente para $2<t<3$.',
  figSol:()=>{const y=t=>t<0?0:(t<2?t:(t<3?2:(t<5?5-t:0)));
    const a=P.Axes({w:1080,h:270,xr:[-1,6],yr:[-0.2,2.5],xlabel:'t\\;(\\text{s})',ylabel:'y(t)',
      pad:{l:52,r:28,t:30,b:36},xstep:1,ystep:0.5});
    a.curve(y,{color:C.out,n:900});
    [2,3,5].forEach(b=>a.vline(b,{color:C.muted,opacity:.5}));
    return a.svg();},
  err:'Tratar o caso do meio como $0<t<3$, usando apenas as bordas do pulso mais longo, sem perceber que a própria borda final do pulso mais curto, $t=2$, também é uma fronteira.',
  teach:'Peça que as quatro equações de fronteira sejam escritas antes de integrar qualquer caso. Um aluno que lista menos de quatro fronteiras já perdeu um caso.' },

{ id:'D3-11', module:'M3', type:'ct-conv', src:'MT1 Q4',
  stem:'Sejam $x(t)=e^{-2t}u(t)$ e $h(t)=e^{-3t}u(t)$.',
  parts:['Calcule $y(t)=x(t)*h(t)$ para $t\\ge0$, tratando separadamente o caso $t<0$.',
         'Determine o instante $t^{*}$ em que $y(t)$ é máximo e o valor de pico.',
         'Avalie $y(0)$ diretamente pela integral de convolução, sem usar a forma fechada da parte (a).'],
  sol:'<b>Dados.</b> Duas exponenciais decrescentes causais com taxas diferentes.<br>'
     +'<b>Pedido.</b> $y(t)$, seu pico e uma verificação direta em $t=0$.<br>'
     +'<b>Método.</b> Primeiro faça a interseção dos suportes causais. Eles não se sobrepõem para $t<0$, e para $t\\ge0$ a sobreposição é $0\\le\\tau\\le t$. Nesse intervalo, ponha em evidência a parte que não depende de $\\tau$: $y(t)=\\int_0^t e^{-2\\tau}e^{-3(t-\\tau)}\\,\\d\\tau=e^{-3t}\\displaystyle\\int_0^t e^{\\tau}\\,\\d\\tau$.<br>'
     +'<b>Solução — parte (a).</b> $e^{-3t}\\bigl[e^{\\tau}\\bigr]_0^{t}=e^{-3t}(e^{t}-1)=e^{-2t}-e^{-3t}$, para $t\\ge0$; $y(t)=0$ para $t<0$.<br>'
     +'<b>Solução — parte (b).</b>$$\\frac{\\d y}{\\d t}=-2e^{-2t}+3e^{-3t}=0\\;\\Longrightarrow\\;e^{-t}=\\tfrac23\\;\\Longrightarrow\\;t^{*}=\\ln\\tfrac32.$$O valor de pico é $y(t^{*})=\\left(\\tfrac23\\right)^{2}-\\left(\\tfrac23\\right)^{3}=\\tfrac49-\\tfrac{8}{27}=\\tfrac{4}{27}$.<br>'
     +'<b>Solução — parte (c).</b> Em $t=0$ o intervalo de integração $[0,0]$ tem comprimento nulo, logo $y(0)=\\int_0^0(\\cdots)\\,\\d\\tau=0$ diretamente, sem calcular nenhuma primitiva.<br>'
     +'<b>Verificação.</b> As duas funções de entrada são não negativas, logo sua convolução deve satisfazer $y(t)\\ge0$. A fórmula tem essa propriedade, porque $e^{-2t}\\ge e^{-3t}$ para $t\\ge0$. Ela também dá $y(t)\\le e^{-2t}$, e o pico $4/27\\approx0.148$ fica abaixo de $e^{-2t^{*}}=(2/3)^{2}=4/9\\approx0.444$.',
  figSol:()=>{const y=t=>t<0?0:Math.exp(-2*t)-Math.exp(-3*t);
    const a=P.Axes({w:1080,h:270,xr:[-1,4],yr:[-0.02,0.2],xlabel:'t\\;(\\text{s})',ylabel:'y(t)',
      pad:{l:52,r:28,t:30,b:36},xstep:1,ystep:0.05});
    a.curve(y,{color:C.out,n:900});
    a.point(Math.log(1.5),4/27,{color:C.coral});
    return a.svg();},
  err:'Integrar $e^{-2\\tau}e^{-3(t-\\tau)}$ em $0\\le\\tau\\le t$, mas tratar $e^{-3(t-\\tau)}$ como constante em relação a $\\tau$, o que descarta o termo $e^{3\\tau}$, justamente o que torna a primitiva elementar.',
  teach:'Esta é a convolução canônica de exponencial com exponencial. Peça ao aluno que enuncie o resultado geral $y(t)=\\dfrac{e^{-at}-e^{-bt}}{b-a}u(t)$ para $x=e^{-at}u(t)$, $h=e^{-bt}u(t)$, $a\\ne b$, e o confira neste caso específico.' },

{ id:'D3-12', module:'M3', type:'ct-conv', src:'MT1 Q4',
  stem:'Sejam $x(t)=e^{3t}u(-t)$ e $h(t)=u(t-2)$.',
  figure:()=>pair(
    (()=>{const a=P.Axes({w:520,h:220,xr:[-3,4],yr:[-0.15,1.25],xlabel:'t\\;(\\text{s})',ylabel:'x(t)',
      pad:{l:46,r:24,t:22,b:32},xstep:1,ystep:0.5});
      a.curve(t=>t<=0?Math.exp(3*t):0,{color:C.in}); return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:220,xr:[-3,4],yr:[-0.15,1.25],xlabel:'t\\;(\\text{s})',ylabel:'h(t)',
      pad:{l:46,r:24,t:22,b:32},xstep:1,ystep:0.5});
      a.curve(t=>t>=2?1:0,{color:C.h}); return a.svg();})()),
  parts:['Calcule $y(t)=x(t)*h(t)$ para $t<2$.',
         'Calcule $y(t)$ para $t\\ge2$.',
         'Confirme que os dois ramos coincidem em $t=2$ e interprete o sistema como um acumulador atrasado.'],
  sol:'<b>Dados.</b> Uma exponencial anticausal que cresce em direção a $t=0$; um degrau unitário ligado dois segundos após a origem.<br>'
     +'<b>Pedido.</b> $y(t)$ nas duas regiões e sua junção.<br>'
     +'<b>Método.</b> Use as condições de suporte para fixar o limite superior de integração. $x(\\tau)$ exige $\\tau\\le0$, e $h(t-\\tau)=u(t-\\tau-2)$ exige $\\tau\\le t-2$. Portanto a sobreposição termina em $\\min(0,t-2)$, e o limite ativo muda em $t=2$.<br>'
     +'<b>Solução — parte (a).</b> Para $t<2$, $t-2<0$, logo a sobreposição é $\\tau\\le t-2$:$$y(t)=\\int_{-\\infty}^{t-2}e^{3\\tau}\\,\\d\\tau=\\tfrac13e^{3(t-2)}.$$'
     +'<b>Solução — parte (b).</b> Para $t\\ge2$, $t-2\\ge0$, logo a sobreposição é todo o suporte de $x$, $\\tau\\le0$:$$y(t)=\\int_{-\\infty}^{0}e^{3\\tau}\\,\\d\\tau=\\tfrac13.$$'
     +'<b>Solução — parte (c).</b> Em $t=2$, o ramo (a) dá $\\tfrac13e^{0}=\\tfrac13$, o que coincide com o ramo (b). Como $h(t)=u(t-2)$, o sistema integra $x$ até o instante $t-2$. Depois que esse limite superior alcança o fim do suporte de $x$, a saída permanece igual à área total.<br>'
     +'<b>Verificação.</b> A área total sob $x$ é $\\int_{-\\infty}^{0}e^{3\\tau}\\,\\d\\tau=\\tfrac13$, que é igual ao nível de $y(t)$ para $t\\ge2$. Antes de $t=2$, a derivada é $\\dfrac{\\d}{\\d t}\\left[\\tfrac13e^{3(t-2)}\\right]=e^{3(t-2)}>0$, logo o primeiro ramo cresce à medida que o intervalo de integração aumenta.',
  figSol:()=>{const y=t=>t<2?(1/3)*Math.exp(3*(t-2)):1/3;
    const a=P.Axes({w:1080,h:270,xr:[-3,5],yr:[-0.03,0.42],xlabel:'t\\;(\\text{s})',ylabel:'y(t)',
      pad:{l:52,r:28,t:30,b:36},xstep:1,ystep:0.1});
    a.curve(y,{color:C.out,n:900});
    a.point(2,1/3,{color:C.coral});
    return a.svg();},
  err:'Escrever a sobreposição como $\\tau\\le t-2$ para todo $t$, inclusive $t<2$, em que todo o $x$ (todo o $\\tau\\le0$) na verdade fica à *direita* de $t-2$ e, portanto, inteiramente dentro da janela, o que inverte qual região é a restritiva.',
  teach:'Peça que as duas bordas, $0$ (de $x$) e $t-2$ (de $h$, móvel), sejam comparadas antes de montar a integral. A menor delas define o limite superior.' },

/* ---------- Type D — recovering h from an input-output pair ---------- */

{ id:'D3-13', module:'M3', type:'graph-h',
  stem:'Um sistema LIT de tempo discreto tem $x[n]=2\\delta[n+1]+\\delta[n]$ na entrada. A saída medida $y[n]$ é mostrada abaixo. Sabe-se que o sistema é causal, com resposta ao impulso de no máximo três amostras.',
  figure:()=>pair(
    (()=>{const a=P.Axes({w:520,h:230,xr:[-2.6,2.6],yr:[-0.6,2.6],xlabel:'n',ylabel:'x[n]',
      pad:{l:44,r:24,t:26,b:32},xstep:1,ystep:1});
      a.stem(seq([2,1],-1),{color:C.in}); return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:230,xr:[-2.6,3.6],yr:[-1.6,5.6],xlabel:'n',ylabel:'y[n]',
      pad:{l:44,r:24,t:26,b:32},xstep:1,ystep:1});
      a.stem(seq([2,5,0,-1],-1),{color:C.out}); return a.svg();})()),
  parts:['Usando apenas $y[-1]$, determine $h[0]$.',
         'Usando $y[0]$ e $h[0]$, determine $h[1]$; depois, usando $y[1]$, determine $h[2]$.',
         'Confirme $h[2]$ com $y[2]$, sem introduzir uma nova incógnita.'],
  sol:'<b>Dados.</b> Entrada $x[n]=2\\delta[n+1]+\\delta[n]$; saída medida não nula em $n=-1,0,1,2$, com valores $2,5,0,-1$; o sistema é causal, com coeficientes $h[0],h[1],h[2]$ apenas.<br>'
     +'<b>Pedido.</b> $h[0]$, $h[1]$, $h[2]$.<br>'
     +'<b>Método.</b> Os dois impulsos da entrada dão $y[n]=\\sum_k x[k]h[n-k]=2h[n+1]+h[n]$. Comece pela primeira amostra não nula da saída, porque a causalidade elimina o termo de índice negativo e deixa uma única incógnita. Depois resolva para a frente.<br>'
     +'<b>Solução — parte (a).</b> Em $n=-1$: $y[-1]=2h[0]+h[-1]=2h[0]$, porque $h[-1]=0$ para um sistema causal. Logo $h[0]=\\dfrac{y[-1]}{2}=\\dfrac{2}{2}=1$.<br>'
     +'<b>Solução — parte (b).</b> Em $n=0$: $y[0]=2h[1]+h[0]=2h[1]+1=5$, logo $h[1]=2$. Em $n=1$: $y[1]=2h[2]+h[1]=2h[2]+2=0$, logo $h[2]=-1$.<br>'
     +'<b>Solução — parte (c).</b> Com apenas três coeficientes, $h[3]=0$, logo $y[2]=2h[3]+h[2]=h[2]=-1$ — e o valor dado é $y[2]=-1$, o que confirma $h[2]$ sem uma nova equação.<br>'
     +'<b>Verificação.</b> Os suportes se somam: $x$ ocupa $-1\\le n\\le0$ (largura $2$), $h$ ocupa $0\\le n\\le2$ (largura $3$), logo $y$ deve ocupar $-1\\le n\\le2$ (largura $4=2+3-1$), o que coincide com as quatro amostras dadas. Os totais se multiplicam: $\\sum x=3$, $\\sum h=1+2-1=2$, produto $6$; $\\sum y=2+5+0-1=6$.',
  figSol:()=>{const a=P.Axes({w:1080,h:260,xr:[-1.6,3.6],yr:[-1.6,2.6],xlabel:'n',ylabel:'h[n]',
      pad:{l:52,r:28,t:30,b:34},xstep:1,ystep:1});
    a.stem(seq([1,2,-1],0),{color:C.h}); return a.svg();},
  err:'Tratar $y[-1]=2h[0]+h[-1]$ como uma equação com duas incógnitas, por não usar o dado de que o sistema é causal — que é exatamente o que fixa $h[-1]=0$ e torna a primeira equação solúvel sozinha.',
  teach:'Pergunte por que se deve começar pela primeira amostra não nula de $y$, e o que daria errado começando por $y[1]$, onde duas incógnitas já aparecem juntas.' },

{ id:'D3-14', module:'M3', type:'graph-h', src:'MT1 Q3',
  stem:'Um sistema LIT de tempo discreto tem $x[n]=\\delta[n]+2\\delta[n-1]$ na entrada. A saída medida $y[n]$ é mostrada abaixo. Sabe-se que o sistema é causal, com resposta ao impulso de no máximo três amostras.',
  figure:()=>pair(
    (()=>{const a=P.Axes({w:520,h:230,xr:[-1.6,2.6],yr:[-0.6,2.6],xlabel:'n',ylabel:'x[n]',
      pad:{l:44,r:24,t:26,b:32},xstep:1,ystep:1});
      a.stem(seq([1,2],0),{color:C.in}); return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:230,xr:[-1.6,4.6],yr:[-1.6,6.6],xlabel:'n',ylabel:'y[n]',
      pad:{l:44,r:24,t:26,b:32},xstep:1,ystep:1});
      a.stem(seq([2,3,1,6],0),{color:C.out}); return a.svg();})()),
  parts:['Usando apenas $y[0]$, determine $h[0]$.',
         'Usando $y[1]$ e $h[0]$, determine $h[1]$; depois, usando $y[2]$, determine $h[2]$.',
         'Confirme $h[2]$ com $y[3]$, sem introduzir uma nova incógnita.'],
  sol:'<b>Dados.</b> Entrada $x[n]=\\delta[n]+2\\delta[n-1]$; saída medida não nula em $n=0,1,2,3$, com valores $2,3,1,6$; o sistema é causal, com coeficientes $h[0],h[1],h[2]$ apenas.<br>'
     +'<b>Pedido.</b> $h[0]$, $h[1]$, $h[2]$.<br>'
     +'<b>Método.</b> As duas amostras da entrada dão $y[n]=\\sum_k x[k]h[n-k]=h[n]+2h[n-1]$. Comece em $n=0$, porque a causalidade torna $h[-1]=0$, e assim a primeira equação contém apenas $h[0]$. Depois resolva para a frente.<br>'
     +'<b>Solução — parte (a).</b> $y[0]=h[0]+2h[-1]=h[0]$, usando $h[-1]=0$, logo $h[0]=2$.<br>'
     +'<b>Solução — parte (b).</b> $y[1]=h[1]+2h[0]=h[1]+4=3$, logo $h[1]=-1$. $y[2]=h[2]+2h[1]=h[2]-2=1$, logo $h[2]=3$.<br>'
     +'<b>Solução — parte (c).</b> Com $h[3]=0$, $y[3]=h[3]+2h[2]=2h[2]=2(3)=6$, o que coincide com o valor dado $y[3]=6$, uma equação que não foi usada para obter nenhum de $h[0]$, $h[1]$, $h[2]$.<br>'
     +'<b>Verificação.</b> Os suportes se somam: $x$ ocupa $0\\le n\\le1$ (largura $2$), $h$ ocupa $0\\le n\\le2$ (largura $3$), logo $y$ deve ocupar $0\\le n\\le3$ (largura $4=2+3-1$), o que coincide com as quatro amostras dadas. Os totais se multiplicam: $\\sum x=3$, $\\sum h=2-1+3=4$, produto $12$; $\\sum y=2+3+1+6=12$.',
  figSol:()=>{const a=P.Axes({w:1080,h:260,xr:[-1.6,3.6],yr:[-1.6,3.6],xlabel:'n',ylabel:'h[n]',
      pad:{l:52,r:28,t:30,b:34},xstep:1,ystep:1});
    a.stem(seq([2,-1,3],0),{color:C.h}); return a.svg();},
  err:'Resolver as equações fora de ordem — começando por $y[2]$, que já envolve $h[1]$ e $h[2]$ juntos e não pode ser resolvida sozinha.',
  teach:'Esta questão e a anterior usam o mesmo método, com os papéis de $x$ deslocados. Pergunte se o aluno consegue enunciar a regra geral — “a primeira amostra não nula de $y$ dividida pela primeira amostra não nula de $x$” — antes de resolver qualquer uma delas à mão de novo.' },

{ id:'D3-15', module:'M3', type:'graph-h',
  stem:'Um sistema LIT de tempo discreto tem resposta ao impulso $h[n]=\\delta[n]-\\tfrac12\\delta[n-1]$, mostrada abaixo.',
  figure:()=>{const a=P.Axes({w:1080,h:230,xr:[-1.6,2.6],yr:[-0.9,1.6],xlabel:'n',ylabel:'h[n]',
      pad:{l:52,r:28,t:26,b:32},xstep:1,ystep:0.5});
    a.stem(seq([1,-0.5],0),{color:C.h}); return a.svg();},
  parts:['Determine a resposta ao impulso $g[n]$ do sistema inverso causal, definido por $h[n]*g[n]=\\delta[n]$.',
         'Determine se $g[n]$ é causal e se é estável.',
         'Verifique $h[n]*g[n]=\\delta[n]$ diretamente em $n=0,1,2$.'],
  sol:'<b>Dados.</b> Uma resposta ao impulso FIR causal, de dois coeficientes.<br>'
     +'<b>Pedido.</b> O inverso causal $g[n]$, sua causalidade e estabilidade, e uma verificação direta de que a cascata é a identidade.<br>'
     +'<b>Método.</b> Um inverso deve satisfazer $h[n]*g[n]=\\delta[n]$. Expanda essa convolução. Como $h$ tem dois coeficientes, a equação se torna uma recursão de primeira ordem para $g[n]$. Use a causalidade para fixar $g[-1]=0$ e itere para a frente.<br>'
     +'<b>Solução — parte (a).</b> $h[0]g[n]+h[1]g[n-1]=\\delta[n]\\;\\Longrightarrow\\;g[n]-\\tfrac12g[n-1]=\\delta[n]\\;\\Longrightarrow\\;g[n]=\\tfrac12g[n-1]+\\delta[n]$, com $g[-1]=0$. Iterando: $g[0]=1$, $g[1]=\\tfrac12$, $g[2]=\\tfrac14$ e, em geral,$$g[n]=\\left(\\tfrac12\\right)^{\\!n}u[n].$$'
     +'<b>Solução — parte (b).</b> $g[n]=0$ para $n<0$, logo $g$ é <b>causal</b>. $\\sum_n|g[n]|=\\displaystyle\\sum_{n=0}^{\\infty}\\left(\\tfrac12\\right)^{n}=\\dfrac{1}{1-1/2}=2<\\infty$, logo $g$ é <b>estável</b>.<br>'
     +'<b>Solução — parte (c).</b> $n=0$: $h[0]g[0]+h[1]g[-1]=1(1)+\\left(-\\tfrac12\\right)(0)=1$. $n=1$: $h[0]g[1]+h[1]g[0]=1\\left(\\tfrac12\\right)+\\left(-\\tfrac12\\right)(1)=0$. $n=2$: $h[0]g[2]+h[1]g[1]=1\\left(\\tfrac14\\right)+\\left(-\\tfrac12\\right)\\left(\\tfrac12\\right)=0$. Os três coincidem com $\\delta[n]$.<br>'
     +'<b>Verificação.</b> A recursão $g[n]=\\tfrac12g[n-1]$ para $n\\ge1$ é a resposta ao impulso do acumulador recursivo visto antes no módulo, com coeficiente de realimentação $\\tfrac12$: tal sistema é causal e estável exatamente quando esse coeficiente tem módulo menor que $1$. Esse é um segundo caminho, geral, para a conclusão da parte (b), sem somar nenhuma série.',
  figSol:()=>{const a=P.Axes({w:1080,h:260,xr:[-1.6,6.6],yr:[-0.2,1.3],xlabel:'n',ylabel:'g[n]',
      pad:{l:52,r:28,t:30,b:34},xstep:1,ystep:0.5});
    a.stem(disc(n=>n>=0?Math.pow(0.5,n):0,-1,6),{color:C.h}); return a.svg();},
  err:'Escrever $g[n]=\\delta[n]/h[n]$, tratando $h$ e $g$ como se fossem números comuns a dividir, o que não tem sentido para sinais e não usa em nada a equação de convolução de fato.',
  teach:'Pergunte por que um FIR causal de dois coeficientes tem, em geral, um inverso causal infinito e recursivo em vez de um finito — um inverso finito exigiria que um dos próprios zeros de $h$ se cancelasse exatamente, o que não acontece aqui.' },

{ id:'D3-16', module:'M3', type:'graph-h',
  stem:'Um sistema LIT de tempo discreto é excitado pelo degrau unitário $x[n]=u[n]$. A saída medida $y[n]$ é mostrada abaixo.',
  figure:()=>pair(
    (()=>{const a=P.Axes({w:520,h:230,xr:[-1.6,5.6],yr:[-0.4,1.6],xlabel:'n',ylabel:'x[n]',
      pad:{l:44,r:24,t:26,b:32},xstep:1,ystep:1});
      a.stem(disc(n=>n>=0?1:0,-1,5),{color:C.in}); return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:230,xr:[-1.6,5.6],yr:[-0.6,5.6],xlabel:'n',ylabel:'y[n]',
      pad:{l:44,r:24,t:26,b:32},xstep:1,ystep:1});
      a.stem(seq([0,2,3,3,5,5,5],-1),{color:C.out}); return a.svg();})()),
  parts:['Explique por que $h[n]=y[n]-y[n-1]$ quando a entrada é $x[n]=u[n]$.',
         'Use essa relação para determinar $h[0]$, $h[1]$, $h[2]$, $h[3]$.',
         'Dê $\\sum_n h[n]$ diretamente a partir do gráfico de $y[n]$, sem somar os quatro valores da parte (b).'],
  sol:'<b>Dados.</b> A entrada degrau padrão $x[n]=u[n]$ e a resposta ao degrau medida $y[n]$, tabelada como $0,2,3,3,5,5,5,\\dots$ para $n=-1,0,1,2,3,4,5,\\dots$<br>'
     +'<b>Pedido.</b> $h[n]$, e seu total por um atalho.<br>'
     +'<b>Método.</b> Com $x[n]=u[n]$, a convolução dá $y[n]=\\displaystyle\\sum_{k\\le n}h[k]$, a soma cumulativa de $h$. Subtraia duas somas cumulativas consecutivas; todos os termos comuns se cancelam e resta $h[n]$.<br>'
     +'<b>Solução — parte (a).</b> $y[n]-y[n-1]=\\displaystyle\\sum_{k\\le n}h[k]-\\sum_{k\\le n-1}h[k]=h[n]$, pois todos os termos exceto $k=n$ se cancelam.<br>'
     +'<b>Solução — parte (b).</b> $h[0]=y[0]-y[-1]=2-0=2$. $h[1]=y[1]-y[0]=3-2=1$. $h[2]=y[2]-y[1]=3-3=0$. $h[3]=y[3]-y[2]=5-3=2$. ($h[4]=y[4]-y[3]=5-5=0$, o que confirma que a resposta se estabilizou.)<br>'
     +'<b>Solução — parte (c).</b> $\\displaystyle\\sum_n h[n]$ é o nível final, estabilizado, da resposta ao degrau, $2+1+0+2=5$, porque a soma cumulativa, quando para de variar, já incorporou todos os termos não nulos de $h$.<br>'
     +'<b>Verificação.</b> Reconstruindo a soma cumulativa a partir dos coeficientes recuperados $h=2,1,0,2$: as somas parciais são $2,3,3,5$, exatamente a tabela dada, por um caminho que parte de $h$ em vez de tomar diferenças de $y$. O atalho da parte (c) — ler o patamar diretamente no gráfico — concorda com o total direto $2+1+0+2=5$, obtido somando quatro números separados.',
  figSol:()=>{const a=P.Axes({w:1080,h:260,xr:[-1.6,4.6],yr:[-0.6,2.6],xlabel:'n',ylabel:'h[n]',
      pad:{l:52,r:28,t:30,b:34},xstep:1,ystep:1});
    a.stem(seq([2,1,0,2],0),{color:C.h}); return a.svg();},
  err:'Tomar a diferença no sentido errado, calculando $y[n-1]-y[n]$, o que produz $h[n]$ com todos os sinais algébricos invertidos e prevê uma resposta ao degrau que cai onde deveria subir.',
  teach:'Pergunte como seria o gráfico da resposta ao degrau se $h[n]$ tivesse uma amostra negativa, e peça ao aluno que aponte onde isso apareceria em $y[n]$ — um nível que cai, e não um que simplesmente sobe menos.' },

/* ---------- Type E — causality, stability, and the step response ---------- */

{ id:'D3-17', module:'M3', type:'h-props',
  stem:'Dois sistemas LIT de tempo discreto têm respostas ao impulso $$h_1[n]=2^{\\,n}u[n]\\qquad\\text{e}\\qquad h_2[n]=\\left(\\tfrac13\\right)^{|n|}.$$$h_2[n]$ é mostrada abaixo; ela é bilateral.',
  figure:()=>{const a=P.Axes({w:1080,h:250,xr:[-4.6,4.6],yr:[-0.15,1.25],xlabel:'n',ylabel:'h_2[n]',
      pad:{l:52,r:28,t:26,b:32},xstep:1,ystep:0.5});
    a.stem(disc(n=>Math.pow(1/3,Math.abs(n)),-4,4),{color:C.h}); return a.svg();},
  parts:['Determine se $h_1[n]$ é causal e se é estável.',
         'Determine se $h_2[n]$ é causal e se é estável.',
         'Diga o que a comparação desses dois resultados mostra sobre as duas propriedades.'],
  sol:'<b>Dados.</b> Uma sequência geométrica causal crescente e uma sequência geométrica bilateral decrescente.<br>'
     +'<b>Pedido.</b> A causalidade e a estabilidade de cada uma.<br>'
     +'<b>Método.</b> Teste as duas propriedades separadamente. A causalidade exige $h[n]=0$ para todo $n<0$. A estabilidade no sentido BIBO exige que a soma absoluta $\\sum_n|h[n]|$ seja finita.<br>'
     +'<b>Solução — parte (a).</b> $h_1[n]=0$ para $n<0$, logo $h_1$ é <b>causal</b>. $\\displaystyle\\sum_{n=0}^{\\infty}2^{\\,n}$ diverge, pois os termos crescem sem limite, logo $h_1$ <b>não é estável</b>.<br>'
     +'<b>Solução — parte (b).</b> $h_2[-1]=\\tfrac13\\ne0$, logo $h_2$ <b>não é causal</b>. $\\displaystyle\\sum_{n=-\\infty}^{\\infty}\\left(\\tfrac13\\right)^{|n|}=1+2\\sum_{n=1}^{\\infty}\\left(\\tfrac13\\right)^{n}=1+2\\cdot\\dfrac{1/3}{1-1/3}=1+1=2<\\infty$, logo $h_2$ é <b>estável</b>.<br>'
     +'<b>Solução — parte (c).</b> $h_1$ é causal, mas instável; $h_2$ é estável, mas não causal. Cada propriedade vale para um sistema e falha para o outro, logo nenhuma implica a outra, nem a exclui.<br>'
     +'<b>Verificação.</b> Para $h_1$, a entrada limitada $x[n]=u[n]$ dá $y[n]=\\displaystyle\\sum_{k=0}^{n}2^{\\,k}=2^{\\,n+1}-1$, que é ilimitada. Isso confirma diretamente que o sistema não é estável no sentido BIBO. Para $h_2$, a simetria divide a soma absoluta em um termo central e duas caudas geométricas iguais, o que dá o mesmo total finito obtido na parte (b).',
  err:'Concluir que uma resposta ao impulso bilateral tem de ser instável porque “metade dela tem extensão ilimitada” — o comprimento do suporte e a estabilidade não têm relação; uma sequência bilateral que decai rápido o bastante longe da origem, como aqui, é perfeitamente somável.',
  teach:'Peça que uma terceira resposta ao impulso, causal e decrescente, seja classificada da mesma maneira, para que o aluno veja também um caso causal <em>e</em> estável e não associe uma propriedade à outra só pelo padrão desses dois exemplos.' },

{ id:'D3-18', module:'M3', type:'h-props',
  stem:'Um sistema LIT de tempo contínuo tem resposta ao impulso $h(t)=e^{2t}u(-t)$.',
  parts:['Determine se o sistema é causal.',
         'Determine se ele é estável.',
         'Para a entrada limitada $x(t)=u(t)$, calcule $y(t)=x(t)*h(t)$ explicitamente e confirme que ela permanece dentro do limitante previsto pela estabilidade.'],
  sol:'<b>Dados.</b> Uma resposta ao impulso exponencial anticausal.<br>'
     +'<b>Pedido.</b> Causalidade, estabilidade e uma verificação explícita com entrada limitada.<br>'
     +'<b>Método.</b> Teste a causalidade pelo suporte de $h(t)$ e a estabilidade por sua área absoluta. A causalidade exige $h(t)=0$ para $t<0$, enquanto a estabilidade no sentido BIBO exige $\\int|h(t)|\\,\\d t<\\infty$.<br>'
     +'<b>Solução — parte (a).</b> $h(t)=e^{2t}$ é não nula para $t<0$, logo o sistema <b>não é causal</b>.<br>'
     +'<b>Solução — parte (b).</b>$$\\int_{-\\infty}^{\\infty}|h(t)|\\,\\d t=\\int_{-\\infty}^{0}e^{2t}\\,\\d t=\\left[\\tfrac12e^{2t}\\right]_{-\\infty}^{0}=\\tfrac12<\\infty,$$logo o sistema é <b>estável</b>.<br>'
     +'<b>Solução — parte (c).</b> $y(t)=\\displaystyle\\int_{-\\infty}^{0}e^{2\\tau}u(t-\\tau)\\,\\d\\tau$; o degrau é não nulo para $\\tau\\le t$, logo a sobreposição com $\\tau\\le0$ termina em $\\min(0,t)$. Para $t\\ge0$: $y(t)=\\int_{-\\infty}^{0}e^{2\\tau}\\,\\d\\tau=\\tfrac12$. Para $t<0$: $y(t)=\\int_{-\\infty}^{t}e^{2\\tau}\\,\\d\\tau=\\tfrac12e^{2t}$.<br>'
     +'<b>Verificação.</b> O limitante BIBO dá $|y(t)|\\le\\left(\\sup_t|x(t)|\\right)\\displaystyle\\int|h(\\tau)|\\,\\d\\tau=1\\cdot\\tfrac12=\\tfrac12$. A saída calculada atinge $\\tfrac12$ para $t\\ge0$. Para $t<0$, ela vale $\\tfrac12e^{2t}<\\tfrac12$, porque $e^{2t}<1$. Assim, a saída explícita satisfaz o limitante para todo $t$.',
  figSol:()=>{const y=t=>t<0?0.5*Math.exp(2*t):0.5;
    const a=P.Axes({w:1080,h:260,xr:[-3,3],yr:[-0.05,0.65],xlabel:'t\\;(\\text{s})',ylabel:'y(t)',
      pad:{l:52,r:28,t:30,b:34},xstep:1,ystep:0.2});
    a.hline(0.5,{color:C.muted,dash:'4 5'});
    a.curve(y,{color:C.out,n:700});
    return a.svg();},
  err:'Declarar o sistema instável à primeira vista, porque $h(t)$ cresce quando $t\\to0^{-}$ pela esquerda — mas $h(t)$ é exatamente zero para $t>0$, de modo que a única questão é se a *área* sob sua parte não nula é finita, e ela é.',
  teach:'Compare este sistema com $h_2[n]$ da questão anterior. Ambos são não causais e estáveis. A estabilidade depende da integral ou da soma do módulo, não de a resposta estar em tempos negativos ou positivos.' },

{ id:'D3-19', module:'M3', type:'h-props',
  stem:'Um sistema LIT de tempo discreto tem resposta ao impulso $h[n]=(0.6)^{n}u[n]$.',
  parts:['Determine e esboce a resposta ao degrau $s[n]=h[n]*u[n]$.',
         'Recupere $h[n]$ a partir de $s[n]$ usando $h[n]=s[n]-s[n-1]$ e confirme que se obtém o $h[n]$ dado.',
         'Dê $\\lim_{n\\to\\infty}s[n]$ e identifique-o como $\\sum_n h[n]$.'],
  sol:'<b>Dados.</b> Uma resposta ao impulso geométrica, causal e decrescente, de razão $0.6$.<br>'
     +'<b>Pedido.</b> A resposta ao degrau, uma verificação de que sua diferença recupera $h$, e seu limite.<br>'
     +'<b>Método.</b> A convolução com $u[n]$ forma a soma cumulativa $s[n]=\\displaystyle\\sum_{k=-\\infty}^{n}h[k]$. Como $h$ é causal, o limite inferior passa a ser $0$; como $h$ é geométrica, calcule a soma finita pela fórmula da série geométrica.<br>'
     +'<b>Solução — parte (a).</b>$$s[n]=\\sum_{k=0}^{n}(0.6)^{k}=\\frac{1-(0.6)^{n+1}}{1-0.6}=\\frac{1-(0.6)^{n+1}}{0.4}$$para $n\\ge0$; $s[n]=0$ para $n<0$.<br>'
     +'<b>Solução — parte (b).</b>$$s[n]-s[n-1]=\\frac{\\bigl[1-(0.6)^{n+1}\\bigr]-\\bigl[1-(0.6)^{n}\\bigr]}{0.4}=\\frac{(0.6)^{n}(1-0.6)}{0.4}=(0.6)^{n},$$o que coincide com $h[n]$ para $n\\ge0$; e tanto $s[n]$ quanto $s[n-1]$ se anulam para $n<0$, o que também coincide com $h[n]=0$ ali.<br>'
     +'<b>Solução — parte (c).</b> Quando $n\\to\\infty$, $(0.6)^{n+1}\\to0$, logo $s[n]\\to\\dfrac{1}{0.4}=2.5$. Isso é exatamente $\\displaystyle\\sum_{n=0}^{\\infty}h[n]$, pois a soma cumulativa, no limite, somou todos os termos de $h$.<br>'
     +'<b>Verificação.</b> Partindo de $s[-1]=0$, a recursão $s[n]=0.6\\,s[n-1]+1$ dá $s[0]=1$, $s[1]=1.6$ e $s[2]=1.96$. A forma fechada dá $\\dfrac{1-0.6}{0.4}=1$, $\\dfrac{1-0.36}{0.4}=1.6$ e $\\dfrac{1-0.216}{0.4}=1.96$. Os dois métodos concordam nas três primeiras amostras.',
  figSol:()=>{const s=n=>n<0?0:(1-Math.pow(0.6,n+1))/0.4;
    const a=P.Axes({w:1080,h:270,xr:[-1.6,10.6],yr:[-0.2,3.0],xlabel:'n',ylabel:'s[n]',
      pad:{l:52,r:28,t:30,b:34},xstep:1,ystep:0.5});
    a.hline(2.5,{color:C.muted,dash:'4 5'});
    a.stem(disc(s,-1,10),{color:C.out});
    a.note(10.2,2.66,'2.5',{anchor:'end',color:C.muted,fs:14});
    return a.svg();},
  err:'Confundir a resposta ao degrau com a própria resposta ao impulso e esboçar $s[n]$ como se fosse $h[n]$ multiplicado por um fator de escala — a resposta ao degrau de um $h$ geométrico decrescente sobe monotonicamente até um patamar; ela não decai.',
  teach:'A parte (b) é a relação geral entre as duas: a diferença da resposta ao degrau sempre recupera a resposta ao impulso, em tempo contínuo ou discreto. Peça o análogo de tempo contínuo, $\\d s/\\d t=h(t)$, antes que a próxima questão o use.' },

{ id:'D3-20', module:'M3', type:'h-props',
  stem:'Um sistema LIT de tempo contínuo tem resposta ao impulso $h(t)=e^{-4t}u(t)$.',
  parts:['Determine e esboce a resposta ao degrau $s(t)=h(t)*u(t)$.',
         'Recupere $h(t)$ a partir de $s(t)$ usando $h(t)=\\d s/\\d t$ e confirme que se obtém o $h(t)$ dado para $t>0$.',
         'Dê $\\lim_{t\\to\\infty}s(t)$ e identifique-o como $\\int h(t)\\,\\d t$.'],
  sol:'<b>Dados.</b> Uma resposta ao impulso exponencial, causal e decrescente, com taxa $4$.<br>'
     +'<b>Pedido.</b> A resposta ao degrau, uma verificação pela derivada, e seu valor final.<br>'
     +'<b>Método.</b> A convolução com $u(t)$ forma a integral cumulativa $s(t)=\\displaystyle\\int_{-\\infty}^{t}h(\\tau)\\,\\d\\tau$. Use o suporte causal de $h$ para substituir o limite inferior por $0$ para $t\\ge0$.<br>'
     +'<b>Solução — parte (a).</b>$$s(t)=\\int_0^t e^{-4\\tau}\\,\\d\\tau=\\left[-\\tfrac14e^{-4\\tau}\\right]_0^{t}=\\frac{1-e^{-4t}}{4}$$para $t\\ge0$; $s(t)=0$ para $t<0$.<br>'
     +'<b>Solução — parte (b).</b> Para $t>0$,$$\\frac{\\d s}{\\d t}=\\frac{\\d}{\\d t}\\left[\\frac{1-e^{-4t}}{4}\\right]=\\frac{4e^{-4t}}{4}=e^{-4t},$$o que coincide exatamente com $h(t)$.<br>'
     +'<b>Solução — parte (c).</b> Quando $t\\to\\infty$, $e^{-4t}\\to0$, logo $s(t)\\to\\dfrac14$. Esse limite é igual a $\\displaystyle\\int_0^{\\infty}e^{-4t}\\,\\d t=\\dfrac14$, a área total sob $h(t)$, pois a integral cumulativa, no limite, acumulou toda ela.<br>'
     +'<b>Verificação.</b> Em $t=\\tfrac14$, a fórmula dá $s\\!\\left(\\tfrac14\\right)=\\dfrac{1-e^{-1}}{4}\\approx0.158$. Sua derivada dá $e^{-1}\\approx0.368=h\\!\\left(\\tfrac14\\right)$ no mesmo instante. Além disso, o valor final $\\tfrac14$ é igual à área total sob $h(t)$, como deve ser para uma resposta ao degrau.',
  figSol:()=>{const s=t=>t<0?0:(1-Math.exp(-4*t))/4;
    const a=P.Axes({w:1080,h:270,xr:[-0.5,2.5],yr:[-0.02,0.34],xlabel:'t\\;(\\text{s})',ylabel:'s(t)',
      pad:{l:52,r:28,t:30,b:34},xstep:0.5,ystep:0.1});
    a.hline(0.25,{color:C.muted,dash:'4 5'});
    a.curve(s,{color:C.out,n:700});
    a.note(2.4,0.27,'0.25',{anchor:'end',color:C.muted,fs:14});
    return a.svg();},
  err:'Escrever $s(t)=1-e^{-4t}$ sem o fator $\\tfrac14$, por esquecer que integrar $e^{-4t}$ faz aparecer um fator $1/4$, e não $1$.',
  teach:'Peça ao aluno que escreva o análogo de tempo discreto da questão anterior, $h[n]=s[n]-s[n-1]$, ao lado de $h(t)=\\d s/\\d t$. Uma diferença e uma derivada são a mesma ideia, de uma vez por todas, nos dois contextos que o módulo mantém separados.' },

/* ----------------------------------------------------------------------
   Full-length questions. The impulse response first, the convolution
   after it, and the sum rule as the check on both.
   ---------------------------------------------------------------------- */

{ id:'D3-21', module:'M3', type:'full', src:'MT1 Q3',
  stem:'A relação entre a entrada e a saída de um sistema LIT é descrita por$$y[n]=3x[n]+x[n-2]+2x[n-3].$$',
  parts:['Determine e esboce a resposta ao impulso desse sistema LIT, $h[n]$.',
         'Para o sinal de entrada $x[n]=\\sum_{k=-1}^{2}k\\,\\delta[n-2k]$, calcule e esboce o sinal de saída $y[n]=x[n]*h[n]$, usando a convolução de tempo discreto.'],
  sol:'<b>Dados.</b> Uma média móvel de três termos com pesos $3$, $1$ e $2$ nos atrasos $0$, $2$ e $3$.<br>'
     +'<b>Pedido.</b> A resposta ao impulso, e a resposta a uma soma de quatro impulsos com pesos.<br>'
     +'<b>Método.</b> Aplique $\\delta[n]$ ao sistema, porque a saída resultante é $h[n]$. A segunda entrada é uma soma de impulsos, logo a linearidade e a invariância no tempo fazem de sua saída uma soma de cópias deslocadas e ponderadas de $h[n]$.<br>'
     +'<b>Solução — parte (a).</b> Fazer $x[n]=\\delta[n]$ deixa um termo de cada atraso:$$h[n]=3\\delta[n]+\\delta[n-2]+2\\delta[n-3],$$logo $h[0]=3$, $h[2]=1$, $h[3]=2$, e zero nos demais pontos.<br>'
     +'<b>Solução — parte (b).</b> Escreva a entrada por extenso. Com $k$ percorrendo $-1,0,1,2$ e o impulso situado em $n=2k$,$$x[n]=-\\delta[n+2]+0\\cdot\\delta[n]+\\delta[n-2]+2\\delta[n-4],$$logo $x[-2]=-1$, $x[2]=1$, $x[4]=2$, e zero nos demais pontos; o termo $k=0$ desaparece porque seu peso é zero. Cada impulso restante contribui com uma cópia de $h$:$$y[n]=-h[n+2]+h[n-2]+2h[n-4].$$Lendo as três cópias a partir de $h$ e somando índice por índice,$$y[-2]=-3,\\;y[0]=-1,\\;y[1]=-2,\\;y[2]=3,\\;y[4]=7,\\;y[5]=2,\\;y[6]=2,\\;y[7]=4,$$e zero nos demais pontos. O valor em $n=4$ é o único em que duas cópias se sobrepõem: $h[2]=1$ da segunda cópia e $2h[0]=6$ da terceira.<br>'
     +'<b>Verificação.</b> As amostras da entrada somam $-1+1+2=2$, e as amostras da resposta ao impulso somam $3+1+2=6$, logo a saída deve somar $12$:$$-3-1-2+3+7+2+2+4=12.$$O suporte deve ser $[-2,4]+[0,3]=[-2,7]$, que contém todas as amostras de saída calculadas.',
  figSol:()=>pair(
    (()=>{const a=P.Axes({w:520,h:250,xr:[-1.6,4.6],yr:[-0.6,3.6],xlabel:'n',ylabel:'h[n]',
      pad:{l:48,r:26,t:28,b:34},xstep:1,ystep:1});
      a.stem([[0,3],[2,1],[3,2]],{color:C.h}); return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:250,xr:[-3.6,8.6],yr:[-3.8,7.8],xlabel:'n',ylabel:'y[n]',
      pad:{l:48,r:26,t:28,b:34},xstep:2,ystep:2});
      a.stem([[-2,-3],[0,-1],[1,-2],[2,3],[4,7],[5,2],[6,2],[7,4]],{color:C.out}); return a.svg();})()),
  err:'Ler $\\sum_{k=-1}^{2}k\\,\\delta[n-2k]$ como quatro impulsos em $n=-1,0,1,2$ com peso $k$. O impulso fica em $n=2k$, logo as posições são $-2,0,2,4$, separadas por dois, e não por um.',
  teach:'A regra da soma é a verificação a exigir aqui, porque custa uma linha e pega quase todo erro aritmético numa convolução. Peça-a antes de traçar o gráfico.' },

{ id:'D3-22', module:'M3', type:'full', src:'MT1 Q3',
  stem:'Na figura abaixo, o sinal $x[n]$ é aplicado à entrada de um sistema linear invariante no tempo (LIT), resultando em $y[n]$ na saída.',
  parts:['Determine e esboce a resposta ao impulso desse sistema LIT, $h[n]$. <em>Sugestão: tente expressar $y[n]$ em função de $x[n]$.</em>',
         'Dado o sinal de entrada $x_1[n]=2\\delta[n+1]-\\delta[n]+\\delta[n-2]$, esboce o sinal de saída $y_1[n]=x_1[n]*h[n]$, usando a convolução de tempo discreto.'],
  figure:()=>pair(
    (()=>{const a=P.Axes({w:520,h:230,xr:[-1.6,4.6],yr:[-0.6,3.8],xlabel:'n',ylabel:'x[n]',
      pad:{l:48,r:26,t:28,b:34},xstep:1,ystep:1});
      a.stem([[0,1],[1,3],[2,1]],{color:C.in}); return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:230,xr:[-1.6,4.6],yr:[-0.6,7.8],xlabel:'n',ylabel:'y[n]',
      pad:{l:48,r:26,t:28,b:34},xstep:1,ystep:2});
      a.stem([[0,1],[1,5],[2,7],[3,2]],{color:C.out}); return a.svg();})()),
  sol:'<b>Dados.</b> $x[n]$ com amostras $1,3,1$ em $n=0,1,2$, e $y[n]$ com amostras $1,5,7,2$ em $n=0,1,2,3$.<br>'
     +'<b>Pedido.</b> A resposta ao impulso, e a resposta a uma segunda entrada.<br>'
     +'<b>Método.</b> Use primeiro as larguras dos suportes para determinar quantas amostras de $h$ são desconhecidas: $N_h=N_y-N_x+1$. Depois escreva a primeira equação de convolução, que tem o menor número de incógnitas, e resolva as equações restantes em ordem crescente de $n$.<br>'
     +'<b>Solução — parte (a).</b> $x$ ocupa três amostras e $y$ quatro, logo $h$ ocupa $4-3+1=2$ amostras, começando em $n=0$, porque $y$ e $x$ começam ambos ali. Escreva $h[0]=a$ e $h[1]=b$. A convolução dá, em ordem,$$y[0]=x[0]h[0]=a=1,$$$$y[1]=x[1]h[0]+x[0]h[1]=3+b=5\\;\\Rightarrow\\;b=2.$$Logo$$h[n]=\\delta[n]+2\\delta[n-1],$$isto é, $y[n]=x[n]+2x[n-1]$.<br>'
     +'<b>Solução — parte (b).</b> Aplique essa relação a $x_1$, que tem $x_1[-1]=2$, $x_1[0]=-1$, $x_1[2]=1$:$$y_1[n]=x_1[n]+2x_1[n-1],$$o que dá $y_1[-1]=2$, $y_1[0]=-1+4=3$, $y_1[1]=0-2=-2$, $y_1[2]=1$, $y_1[3]=2$, e zero nos demais pontos.<br>'
     +'<b>Verificação.</b> As equações de $y[2]$ e $y[3]$ não foram usadas para obter $h$. A substituição dá $y[2]=x[2]h[0]+x[1]h[1]=1+6=7$ e $y[3]=x[2]h[1]=2$, que coincidem com o gráfico. Na parte (b), a regra da soma dá $\\left(\\sum x_1\\right)\\left(\\sum h\\right)=2\\cdot3=6$, e as amostras calculadas dão $2+3-2+1+2=6$.',
  figSol:()=>pair(
    (()=>{const a=P.Axes({w:520,h:250,xr:[-1.6,3.6],yr:[-0.6,2.6],xlabel:'n',ylabel:'h[n]',
      pad:{l:48,r:26,t:28,b:34},xstep:1,ystep:1});
      a.stem([[0,1],[1,2]],{color:C.h}); return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:250,xr:[-2.6,4.6],yr:[-2.8,3.8],xlabel:'n',ylabel:'y_1[n]',
      pad:{l:48,r:26,t:28,b:34},xstep:1,ystep:1});
      a.stem([[-1,2],[0,3],[1,-2],[2,1],[3,2]],{color:C.out}); return a.svg();})()),
  err:'Adivinhar $h$ pela razão entre os picos, $7/3$, em vez de resolver as equações de convolução em ordem. Só a primeira equação envolve uma única incógnita; cada uma das seguintes tem de ser resolvida depois das anteriores.',
  teach:'Enuncie a regra das larguras $N_h=N_y-N_x+1$ antes de resolver. Ela dá o número de amostras desconhecidas de $h$ e também testa se as larguras de suporte do gráfico podem pertencer a uma mesma convolução LIT.' },

{ id:'D3-23', module:'M3', type:'full', src:'MT1 Q3',
  stem:'A relação entre a entrada e a saída de um sistema LIT é descrita por$$y[n]=\\tfrac13y[n-1]+x[n].$$',
  parts:['Determine e esboce a resposta ao impulso desse sistema LIT, $h[n]$.',
         'Para o sinal de entrada $x[n]=u[n]$, calcule e esboce o sinal de saída $y[n]=x[n]*h[n]$, usando a convolução de tempo discreto.'],
  sol:'<b>Dados.</b> Um sistema recursivo de primeira ordem com coeficiente de realimentação $\\tfrac13$, em repouso antes da chegada da entrada.<br>'
     +'<b>Pedido.</b> A resposta ao impulso e a resposta ao degrau.<br>'
     +'<b>Método.</b> Aplique um impulso e itere a partir do repouso, porque a saída resultante é $h[n]$. Depois faça a convolução com $u[n]$; para uma resposta ao impulso causal, essa convolução é a soma cumulativa de $h[n]$.<br>'
     +'<b>Solução — parte (a).</b> Com $x[n]=\\delta[n]$ e $h[n]=0$ para $n<0$,$$h[0]=\\tfrac13\\cdot0+1=1,\\quad h[1]=\\tfrac13,\\quad h[2]=\\tfrac19,\\quad h[3]=\\tfrac1{27},$$e o padrão é claro:$$h[n]=\\left(\\tfrac13\\right)^{n}u[n].$$'
     +'<b>Solução — parte (b).</b> A convolução com o degrau acumula $h$:$$y[n]=\\sum_{k=-\\infty}^{\\infty}u[k]h[n-k]=\\sum_{m=0}^{n}\\left(\\tfrac13\\right)^{m}\\quad(n\\ge0),$$uma série geométrica finita. Somando-a,$$y[n]=\\frac{1-\\left(\\tfrac13\\right)^{n+1}}{1-\\tfrac13}=\\frac32\\left[1-\\left(\\tfrac13\\right)^{n+1}\\right]u[n].$$Os primeiros valores são $y[0]=1$, $y[1]=\\tfrac43$, $y[2]=\\tfrac{13}{9}$, e a sequência sobe até $\\tfrac32$.<br>'
     +'<b>Verificação.</b> Substitua na equação de diferenças: $y[1]=\\tfrac13y[0]+1=\\tfrac13+1=\\tfrac43$, o que coincide com o resultado. Além disso, a resposta ao degrau deve tender a $\\sum_n h[n]=\\dfrac{1}{1-\\tfrac13}=\\tfrac32$, e a forma fechada tem esse limite.',
  figSol:()=>pair(
    (()=>{const a=P.Axes({w:520,h:250,xr:[-1.6,7.6],yr:[-0.2,1.3],xlabel:'n',ylabel:'h[n]',
      pad:{l:50,r:26,t:28,b:34},xstep:1,ystep:0.5});
      a.stem([[0,1],[1,1/3],[2,1/9],[3,1/27],[4,1/81],[5,1/243],[6,1/729],[7,1/2187]],{color:C.h}); return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:250,xr:[-1.6,7.6],yr:[-0.2,1.8],xlabel:'n',ylabel:'y[n]',
      pad:{l:50,r:26,t:28,b:34},xstep:1,ystep:0.5});
      a.stem([[0,1],[1,4/3],[2,13/9],[3,40/27],[4,121/81],[5,364/243],[6,1093/729],[7,3280/2187]],{color:C.out});
      return a.svg();})()),
  err:'Dar a resposta ao degrau como $\\tfrac32\\left[1-\\left(\\tfrac13\\right)^{n}\\right]$, com $n$ no lugar de $n+1$. Essa expressão dá $y[0]=0$, mas o sistema deixa a entrada passar diretamente em $n=0$, logo $y[0]=1$.',
  teach:'A verificação pelo valor final é a que se deve ensinar como hábito. Um aluno que sabe que a resposta ao degrau se estabiliza em $\\sum h[n]$ consegue testar qualquer resposta desse tipo em uma linha, e o teste pega imediatamente um erro de uma unidade no expoente.' },

{ id:'D3-24', module:'M3', type:'full', src:'MT1 Q4',
  stem:'Seja $x(t)=e^{-2|t|}[u(t+1)-u(t-1)]$ a entrada do sistema LIT com a seguinte resposta ao impulso, $h(t)=u(t)$. Calcule e esboce o sinal de saída $y(t)=x(t)*h(t)$, usando a convolução de tempo contínuo.',
  parts:['Escreva a integral de convolução e identifique os intervalos de $t$ que precisam de tratamento separado.',
         'Calcule a integral em cada intervalo e esboce $y(t)$.'],
  sol:'<b>Dados.</b> Um pulso bilateral decrescente, truncado fora de $|t|<1$, aplicado a um integrador.<br>'
     +'<b>Pedido.</b> A saída da convolução.<br>'
     +'<b>Método.</b> Como $h(t)=u(t)$, a convolução forma a integral cumulativa$$y(t)=\\int_{-\\infty}^{\\infty}x(\\tau)u(t-\\tau)\\,\\d\\tau=\\int_{-\\infty}^{t}x(\\tau)\\,\\d\\tau.$$A expressão de $x(\\tau)$ muda em $\\tau=-1$, $0$ e $1$, logo calcule a integral cumulativa nos quatro intervalos separados por esses pontos.<br>'
     +'<b>Solução — parte (a).</b> Os pontos de quebra da integral são as bordas do suporte e o vértice na origem, logo os intervalos são $t<-1$, $-1\\le t<0$, $0\\le t<1$ e $t\\ge1$.<br>'
     +'<b>Solução — parte (b).</b> Em $t<-1$ nada foi acumulado, logo $y(t)=0$. Em $-1\\le t<0$,$$y(t)=\\int_{-1}^{t}e^{2\\tau}\\,\\d\\tau=\\tfrac12\\left(e^{2t}-e^{-2}\\right).$$Em $t=0$ isso chegou a $\\tfrac12\\left(1-e^{-2}\\right)$. Em $0\\le t<1$ soma-se a metade decrescente,$$y(t)=\\tfrac12\\left(1-e^{-2}\\right)+\\int_{0}^{t}e^{-2\\tau}\\,\\d\\tau=\\tfrac12\\left(1-e^{-2}\\right)+\\tfrac12\\left(1-e^{-2t}\\right).$$Para $t\\ge1$ a entrada se esgotou e a integral mantém seu valor,$$y(t)=1-e^{-2}\\approx0.8647.$$'
     +'<b>Verificação.</b> O valor final deve ser a área total sob $x$, e é:$$\\int_{-1}^{1}e^{-2|\\tau|}\\,\\d\\tau=2\\int_{0}^{1}e^{-2\\tau}\\,\\d\\tau=1-e^{-2},$$o que coincide com o patamar. Os dois trechos também se juntam sem salto: em $t=0$ as duas expressões dão $\\tfrac12\\left(1-e^{-2}\\right)\\approx0.4323$, e em $t=1$ a segunda dá $\\tfrac12\\left(1-e^{-2}\\right)+\\tfrac12\\left(1-e^{-2}\\right)=1-e^{-2}$, de novo o patamar. A saída é contínua em toda parte e sobe mais depressa em $t=0$, onde a entrada é maior.',
  figSol:()=>{const a=P.Axes({w:1080,h:270,xr:[-2.4,3.4],yr:[-0.1,1.05],xlabel:'t\\;(\\text{s})',ylabel:'y(t)',
      pad:{l:52,r:28,t:30,b:38},xstep:1,ystep:0.25});
    a.curve(t=> t<-1 ? 0 : t<0 ? 0.5*(Math.exp(2*t)-Math.exp(-2))
            : t<1 ? 0.5*(1-Math.exp(-2))+0.5*(1-Math.exp(-2*t)) : 1-Math.exp(-2),
      {color:C.out}); return a.svg();},
  err:'Tratar $e^{-2|t|}$ como $e^{-2t}$ em todo o suporte. O expoente é $+2\\tau$ na metade esquerda, e usar $-2\\tau$ ali faz a integral divergir no limite inferior em vez de dar uma subida finita.',
  teach:'Calcule a área da entrada antes de calcular a convolução. Para um integrador, a saída final é igual a essa área, o que fornece uma verificação independente de cada trecho do resultado.' },

{ id:'D3-25', module:'M3', type:'full', src:'MT1 Q4',
  stem:'Seja $$x(t)=\\begin{cases}e^{-3t},&0\\le t\\le1\\\\0,&\\text{caso contrário}\\end{cases}$$a entrada do sistema LIT com a seguinte resposta ao impulso, $h(t)=u(t)-u(t-2)$. Calcule o sinal de saída $y(t)=x(t)*h(t)$, usando a convolução de tempo contínuo.',
  parts:['Identifique os intervalos de $t$ em que a sobreposição de $x(\\tau)$ e $h(t-\\tau)$ muda.',
         'Calcule a integral de convolução em cada intervalo e esboce $y(t)$.'],
  sol:'<b>Dados.</b> Um pulso decrescente de comprimento $1$ aplicado a uma resposta ao impulso retangular de comprimento $2$.<br>'
     +'<b>Pedido.</b> A saída da convolução.<br>'
     +'<b>Método.</b> Use $y(t)=\\int x(\\tau)h(t-\\tau)\\,\\d\\tau$. O pulso deslocado vale $1$ para $t-2\\le\\tau\\le t$. Faça a interseção desse intervalo com o suporte $0\\le\\tau\\le1$ de $x$ para obter$$y(t)=\\int_{\\max(0,\\,t-2)}^{\\min(1,\\,t)}e^{-3\\tau}\\,\\d\\tau,$$e observe que o limite inferior ou superior ativo muda em cada fronteira entre casos.<br>'
     +'<b>Solução — parte (a).</b> A janela tem comprimento $2$ e o pulso comprimento $1$, logo há quatro intervalos: sem sobreposição para $t<0$; a janela entrando, $0\\le t<1$; a janela cobrindo o pulso inteiro, $1\\le t<2$; a janela saindo, $2\\le t<3$; e de novo sem sobreposição para $t\\ge3$.<br>'
     +'<b>Solução — parte (b).</b> Em $0\\le t<1$ os limites são $0$ e $t$:$$y(t)=\\int_{0}^{t}e^{-3\\tau}\\,\\d\\tau=\\tfrac13\\left(1-e^{-3t}\\right).$$Em $1\\le t<2$ a janela cobre o pulso inteiro, logo$$y(t)=\\int_{0}^{1}e^{-3\\tau}\\,\\d\\tau=\\tfrac13\\left(1-e^{-3}\\right)\\approx0.3167,$$um patamar. Em $2\\le t<3$ o limite inferior passa a ser $t-2$:$$y(t)=\\int_{t-2}^{1}e^{-3\\tau}\\,\\d\\tau=\\tfrac13\\left(e^{-3(t-2)}-e^{-3}\\right).$$Fora de $0\\le t<3$ a saída é nula.<br>'
     +'<b>Verificação.</b> Os trechos devem se juntar. Em $t=1$ o primeiro dá $\\tfrac13\\left(1-e^{-3}\\right)$, o patamar. Em $t=2$ o terceiro dá $\\tfrac13\\left(e^{0}-e^{-3}\\right)$, de novo o patamar. Em $t=3$ ele dá $\\tfrac13\\left(e^{-3}-e^{-3}\\right)=0$, logo a saída se fecha. O suporte também está certo: a convolução soma os suportes, $[0,1]+[0,2]=[0,3]$, que é onde a resposta está.',
  figSol:()=>{const a=P.Axes({w:1080,h:270,xr:[-1.2,4.4],yr:[-0.04,0.4],xlabel:'t\\;(\\text{s})',ylabel:'y(t)',
      pad:{l:60,r:28,t:30,b:38},xstep:1,ystep:0.1});
    a.curve(t=> t<0 ? 0 : t<1 ? (1-Math.exp(-3*t))/3
            : t<2 ? (1-Math.exp(-3))/3 : t<3 ? (Math.exp(-3*(t-2))-Math.exp(-3))/3 : 0,
      {color:C.out}); return a.svg();},
  err:'Usar três intervalos em vez de quatro, supondo que a janela entra e sai sem nunca cobrir o pulso por completo. A janela é mais longa que o pulso, logo há um trecho em que o pulso inteiro está dentro dela e a saída é plana.',
  teach:'Em seguida, encurte $h$ para $u(t)-u(t-0.5)$. O intervalo em que a janela mais longa cobre o sinal mais curto muda; compare então os comprimentos dos suportes para decidir se ainda resta um intervalo de saída constante.' },

{ id:'D3-26', module:'M3', type:'full', src:'MT1 Q4',
  stem:'O sinal $x(t)$ esboçado abaixo é a entrada do sistema LIT com resposta ao impulso $h(t)$, também esboçada abaixo. Calcule e esboce o sinal de saída $y(t)=x(t)*h(t)$, usando a convolução de tempo contínuo.',
  parts:['Escreva $h(t)$ em termos de funções degrau e dê sua integral cumulativa.',
         'Calcule a convolução e esboce $y(t)$.'],
  figure:()=>pair(
    (()=>{const a=P.Axes({w:520,h:230,xr:[-2.4,3.4],yr:[-0.4,2.6],xlabel:'t\\;(\\text{s})',ylabel:'x(t)',
      pad:{l:48,r:26,t:28,b:34},xstep:1,ystep:1});
      a.poly([[-2.4,0],[0,0],[0,2],[2,2],[2,0],[3.4,0]],{color:C.in}); return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:230,xr:[-2.4,2.4],yr:[-1.6,1.6],xlabel:'t\\;(\\text{s})',ylabel:'h(t)',
      pad:{l:48,r:26,t:28,b:34},xstep:1,ystep:1});
      a.poly([[-2.4,0],[-1,0],[-1,1],[0,1],[0,-1],[1,-1],[1,0],[2.4,0]],{color:C.h}); return a.svg();})()),
  sol:'<b>Dados.</b> Uma entrada retangular de altura $2$ em $0<t<2$ e uma resposta ao impulso que vale $+1$ em $-1<t<0$ e $-1$ em $0<t<1$.<br>'
     +'<b>Pedido.</b> A saída da convolução.<br>'
     +'<b>Método.</b> A entrada retangular restringe a convolução a $0\\le\\tau\\le2$. Defina a integral cumulativa $H(t)=\\int_{-\\infty}^{t}h(s)\\,\\d s$ e substitua $s=t-\\tau$. Isso converte a convolução na diferença de dois valores de $H$:$$y(t)=2\\int_{0}^{2}h(t-\\tau)\\,\\d\\tau=2\\int_{t-2}^{t}h(s)\\,\\d s=2\\left[H(t)-H(t-2)\\right].$$'
     +'<b>Solução — parte (a).</b> Em forma de degraus,$$h(t)=u(t+1)-2u(t)+u(t-1),$$e, integrando,$$H(t)=\\begin{cases}0,&t<-1\\\\t+1,&-1\\le t<0\\\\1-t,&0\\le t<1\\\\0,&t\\ge1,\\end{cases}$$um triângulo de altura $1$ centrado na origem. Sua área total é zero, e é por isso que $H$ volta a zero.<br>'
     +'<b>Solução — parte (b).</b> Tomando $2[H(t)-H(t-2)]$ intervalo por intervalo:$$y(t)=\\begin{cases}2t+2,&-1\\le t<0\\\\2-2t,&0\\le t<1\\\\2-2t,&1\\le t<2\\\\2t-6,&2\\le t<3\\\\0,&\\text{caso contrário.}\\end{cases}$$As duas linhas do meio são a mesma expressão, logo a saída é um triângulo que sobe até $2$ em $t=0$, desce passando por zero em $t=1$, atinge $-2$ em $t=2$ e volta a zero em $t=3$.<br>'
     +'<b>Verificação.</b> As áreas se multiplicam: $x$ tem área $2\\cdot2=4$ e $h$ tem área $1-1=0$, logo $y$ deve ter área zero. E tem — o triângulo positivo em $[-1,1]$ tem área $\\tfrac12\\cdot2\\cdot2=2$ e o negativo em $[1,3]$ tem área $-2$. O suporte também está certo: $[0,2]+[-1,1]=[-1,3]$.',
  figSol:()=>{const a=P.Axes({w:1080,h:270,xr:[-2.2,4.2],yr:[-2.8,2.8],xlabel:'t\\;(\\text{s})',ylabel:'y(t)',
      pad:{l:52,r:28,t:30,b:38},xstep:1,ystep:1});
    a.poly([[-2.2,0],[-1,0],[0,2],[2,-2],[3,0],[4.2,0]],{color:C.out}); return a.svg();},
  err:'Dar um suporte de $[0,3]$, esquecendo que $h$ começa em $t=-1$. Aqui a resposta ao impulso não é causal, logo a saída começa antes da entrada, e o suporte começa em $-1$.',
  teach:'A verificação pela área é especialmente informativa nesta questão, porque $h$ tem área zero. Toda resposta cujas partes positiva e negativa não se cancelam exatamente está errada, e o aluno pode ver isso antes de calcular uma única integral.' },

{ id:'D3-27', module:'M3', type:'full', src:'Final Q1',
  stem:'Considere um sistema LIT <em>causal</em> de tempo discreto em que o sinal de saída $y[n]$ é obtido quando o sinal de entrada $x[n]$ é aplicado a esse sistema. Ambos estão no gráfico abaixo.',
  parts:['Calcule e esboce a resposta ao impulso desse sistema LIT.',
         'Determine e esboce o sinal de saída se o sinal de entrada for definido como $x_2[n]=(-1)^{n}$ para $0\\le n\\le3$, e zero caso contrário.'],
  figure:()=>pair(
    (()=>{const a=P.Axes({w:520,h:230,xr:[-1.6,4.6],yr:[-0.6,3.8],xlabel:'n',ylabel:'x[n]',
      pad:{l:48,r:26,t:28,b:34},xstep:1,ystep:1});
      a.stem([[0,1],[1,1]],{color:C.in}); return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:230,xr:[-1.6,4.6],yr:[-0.6,3.8],xlabel:'n',ylabel:'y[n]',
      pad:{l:48,r:26,t:28,b:34},xstep:1,ystep:1});
      a.stem([[0,1],[1,3],[2,2]],{color:C.out}); return a.svg();})()),
  sol:'<b>Dados.</b> $x[n]=\\delta[n]+\\delta[n-1]$, e $y[n]$ com amostras $1,3,2$ em $n=0,1,2$. O sistema é causal e LIT.<br>'
     +'<b>Pedido.</b> A resposta ao impulso, e a resposta a uma segunda entrada.<br>'
     +'<b>Método.</b> Use a causalidade para fixar $h[n]=0$ para $n<0$. A primeira equação de convolução contém então apenas $h[0]$. Resolva essa equação primeiro e continue em ordem crescente de $n$.<br>'
     +'<b>Solução — parte (a).</b> Com $x[0]=x[1]=1$,$$y[0]=h[0]=1,$$$$y[1]=h[1]+h[0]=3\\;\\Rightarrow\\;h[1]=2,$$$$y[2]=h[2]+h[1]=2\\;\\Rightarrow\\;h[2]=0.$$Toda equação posterior dá $h[n]=-h[n-1]$ com $h[2]=0$, logo todas as amostras restantes se anulam e$$h[n]=\\delta[n]+2\\delta[n-1].$$'
     +'<b>Solução — parte (b).</b> A relação é $y[n]=x[n]+2x[n-1]$. Com $x_2=\\{1,-1,1,-1\\}$ em $0\\le n\\le3$,$$\\begin{gathered}y_2[0]=1,\\;y_2[1]=-1+2=1,\\;y_2[2]=1-2=-1,\\\\y_2[3]=-1+2=1,\\;y_2[4]=0-2=-2,\\end{gathered}$$e zero nos demais pontos.<br>'
     +'<b>Verificação.</b> A regra da soma vale nas duas partes. Em (a), $\\sum x=2$ e $\\sum y=6$, logo $\\sum h$ deve ser $3$, e $1+2=3$. Em (b), $\\sum x_2=0$, logo $\\sum y_2$ deve ser zero: $1+1-1+1-2=0$. O suporte também está certo, $[0,3]+[0,1]=[0,4]$.',
  figSol:()=>pair(
    (()=>{const a=P.Axes({w:520,h:250,xr:[-1.6,3.6],yr:[-0.6,2.6],xlabel:'n',ylabel:'h[n]',
      pad:{l:48,r:26,t:28,b:34},xstep:1,ystep:1});
      a.stem([[0,1],[1,2]],{color:C.h}); return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:250,xr:[-1.6,5.6],yr:[-2.8,1.8],xlabel:'n',ylabel:'y_2[n]',
      pad:{l:48,r:26,t:28,b:34},xstep:1,ystep:1});
      a.stem([[0,1],[1,1],[2,-1],[3,1],[4,-2]],{color:C.out}); return a.svg();})()),
  err:'Parar em $h[2]=0$ e supor que a resposta ao impulso termina ali sem dizer por quê. As equações continuam, e é porque $y[n]=0$ para $n\\ge3$, junto com $h[2]=0$, que toda amostra posterior também é forçada a zero.',
  teach:'Enuncie o papel da causalidade antes de resolver. Ela zera toda amostra de índice negativo de $h$; sem essa condição, as equações de convolução não determinam uma resposta ao impulso única.' },

{ id:'D3-28', module:'M3', type:'full', src:'Final Q1',
  stem:'Considere dois sistemas de tempo discreto com entrada $x[n]$ e saída $y[n]$, cada um definido por uma equação de diferenças e cada um inicialmente em repouso:$$\\text{S}_1:\\;y[n]=x[n]+2y[n-1],\\qquad\\text{S}_2:\\;y[n]=x[n]+\\tfrac12y[n-1].$$',
  parts:['Esboce a resposta ao impulso de $\\text{S}_1$.',
         'Para a resposta ao impulso obtida na parte (a), diga se o sistema é estável ou não.',
         'Repita as duas partes para $\\text{S}_2$ e diga o que decide a diferença.'],
  sol:'<b>Dados.</b> Duas recursões de primeira ordem que diferem apenas no coeficiente de realimentação, $2$ contra $\\tfrac12$.<br>'
     +'<b>Pedido.</b> As duas respostas ao impulso, e a estabilidade de cada sistema.<br>'
     +'<b>Método.</b> Aplique $x[n]=\\delta[n]$ e itere cada recursão a partir do repouso para obter sua resposta ao impulso. Depois use o critério de estabilidade LIT $\\sum_n|h[n]|<\\infty$ para classificar cada sistema.<br>'
     +'<b>Solução — parte (a).</b> Para $\\text{S}_1$, partindo de $h[n]=0$ para $n<0$,$$h[0]=1,\\;h[1]=2,\\;h[2]=4,\\;h[3]=8,$$logo$$h_1[n]=2^{n}u[n],$$uma sequência geométrica unilateral que cresce.<br>'
     +'<b>Solução — parte (b).</b> <b>Não é estável.</b>$$\\sum_{n=0}^{\\infty}\\left|2^{n}\\right|=\\sum_{n=0}^{\\infty}2^{n}=\\infty,$$logo a soma absoluta diverge. Concretamente, a entrada limitada $x[n]=\\delta[n]$ já produz uma saída que cresce sem limite.<br>'
     +'<b>Solução — parte (c).</b> Para $\\text{S}_2$ a mesma iteração dá $h_2[n]=\\left(\\tfrac12\\right)^{n}u[n]$, e$$\\sum_{n=0}^{\\infty}\\left(\\tfrac12\\right)^{n}=\\frac{1}{1-\\tfrac12}=2<\\infty,$$logo $\\text{S}_2$ é <b>estável</b>. O que decide a diferença é o módulo do coeficiente de realimentação: uma sequência geométrica unilateral $a^{n}u[n]$ é absolutamente somável exatamente quando $|a|<1$. Em $|a|=1$ a soma ainda diverge, logo o caso de fronteira $y[n]=x[n]+y[n-1]$ — o acumulador, com $h[n]=u[n]$ — também é instável.<br>'
     +'<b>Verificação.</b> As duas respostas ao impulso satisfazem suas próprias equações de diferenças: para $\\text{S}_1$, $h[3]=0+2h[2]=8$; para $\\text{S}_2$, $h[3]=0+\\tfrac12h[2]=\\tfrac18$. E a estável tem um total finito, $2$, que é também o valor em que sua resposta ao degrau se estabiliza — um número sem correspondente no sistema instável.',
  figSol:()=>pair(
    (()=>{const a=P.Axes({w:520,h:250,xr:[-1.6,5.6],yr:[-2,34],xlabel:'n',ylabel:'h_1[n]',
      pad:{l:52,r:26,t:28,b:34},xstep:1,ystep:8});
      a.stem([[0,1],[1,2],[2,4],[3,8],[4,16],[5,32]],{color:C.err}); return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:250,xr:[-1.6,5.6],yr:[-0.15,1.2],xlabel:'n',ylabel:'h_2[n]',
      pad:{l:52,r:26,t:28,b:34},xstep:1,ystep:0.5});
      a.stem([[0,1],[1,0.5],[2,0.25],[3,0.125],[4,0.0625],[5,0.03125]],{color:C.h}); return a.svg();})()),
  err:'Chamar $\\text{S}_1$ de estável porque cada amostra individual $2^{n}$ é finita. A estabilidade pede um limitante que valha para todo $n$ ao mesmo tempo, e nenhum limitante finito vale para uma sequência que dobra a cada passo.',
  teach:'O caso de fronteira é o que se deve acrescentar em voz alta. Os alunos guardam $|a|<1$ como a condição e muitas vezes supõem que $|a|=1$ é a borda inofensiva; o acumulador mostra que não é, e ele é o sistema que encontram com mais frequência.' },

{ id:'D3-29', module:'M3', type:'full', src:'MT1 Q3',
  stem:'Um sistema LIT tem resposta ao impulso $h[n]=\\delta[n]-\\delta[n-2]$.',
  parts:['Escreva a equação de diferenças entrada–saída do sistema.',
         'Para a entrada $x[n]=u[n]-u[n-4]$, calcule e esboce a saída $y[n]=x[n]*h[n]$.',
         'Diga se o sistema é causal e se é estável.'],
  sol:'<b>Dados.</b> Uma resposta ao impulso de dois coeficientes, com pesos $+1$ no atraso $0$ e $-1$ no atraso $2$.<br>'
     +'<b>Pedido.</b> A equação de diferenças, uma convolução e duas propriedades.<br>'
     +'<b>Método.</b> Leia a equação de diferenças diretamente dos dois termos de impulso de $h$. Para a entrada retangular, use esses mesmos termos para escrever a saída como a diferença de duas cópias deslocadas de $x[n]$, o que é mais curto que avaliar a soma completa.<br>'
     +'<b>Solução — parte (a).</b> Lendo os coeficientes de $h$,$$y[n]=x[n]-x[n-2].$$'
     +'<b>Solução — parte (b).</b> A entrada tem $x[n]=1$ para $0\\le n\\le3$ e zero nos demais pontos. Então $y[n]=x[n]-x[n-2]$ dá$$\\begin{gathered}y[0]=1,\\;y[1]=1,\\;y[2]=1-1=0,\\\\y[3]=1-1=0,\\;y[4]=0-1=-1,\\;y[5]=0-1=-1,\\end{gathered}$$e zero nos demais pontos. O sistema deixa passar as duas bordas do pulso e cancela seu interior plano.<br>'
     +'<b>Solução — parte (c).</b> <b>Causal</b>, pois $h[n]=0$ para $n<0$; a saída usa apenas $x[n]$ e $x[n-2]$. <b>Estável</b>, pois $\\sum_n|h[n]|=1+1=2<\\infty$.<br>'
     +'<b>Verificação.</b> A regra da soma dá $\\sum y=(\\sum x)(\\sum h)=4(1-1)=0$, e as amostras calculadas dão $1+1+0+0-1-1=0$. O suporte é $[0,3]+[0,2]=[0,5]$. As amostras nulas no interior também concordam com o papel de um operador de diferença: uma região constante não tem variação a medir.',
  figSol:()=>{const a=P.Axes({w:1080,h:260,xr:[-1.6,7.6],yr:[-1.8,1.8],xlabel:'n',ylabel:'y[n]',
      pad:{l:50,r:28,t:30,b:34},xstep:1,ystep:1});
    a.stem([[0,1],[1,1],[2,0],[3,0],[4,-1],[5,-1]],{color:C.out}); return a.svg();},
  err:'Dar uma saída de seis amostras, não nula em todas, por fazer a convolução sem perceber que as duas cópias deslocadas se sobrepõem e se cancelam em $2\\le n\\le3$. A sobreposição fica exatamente onde o pulso é plano.',
  teach:'Aplique o filtro a uma entrada constante. A saída é nula porque $\\sum h[n]=0$. Registre esse resultado agora; o Módulo 6 vai exprimir o mesmo fato pela resposta em frequência.' },

{ id:'D3-30', module:'M3', type:'full', src:'MT1 Q4',
  stem:'Seja $x(t)=u(t)-u(t-2)$ a entrada do sistema LIT com resposta ao impulso $h(t)=e^{-t}u(t)$.',
  parts:['Identifique os intervalos de $t$ em que a sobreposição muda e escreva a integral de convolução em cada um.',
         'Calcule a integral e esboce $y(t)=x(t)*h(t)$.',
         'Dê o valor de que $y(t)$ se aproxima quando $t\\to\\infty$ e explique-o.'],
  sol:'<b>Dados.</b> Um pulso retangular de altura $1$ e comprimento $2$ aplicado a uma exponencial decrescente unilateral.<br>'
     +'<b>Pedido.</b> A saída, e seu comportamento para $t$ grande.<br>'
     +'<b>Método.</b> Use $y(t)=\\int x(\\tau)h(t-\\tau)\\,\\d\\tau$. O fator exponencial exige $\\tau\\le t$, enquanto o pulso exige $0\\le\\tau\\le2$. A interseção dá os limites $0$ e $\\min(2,t)$, logo o limite superior muda em $t=2$.<br>'
     +'<b>Solução — parte (a).</b> Três intervalos: sem sobreposição para $t<0$; uma sobreposição crescente para $0\\le t<2$, com limites $0$ e $t$; e o pulso inteiro dentro da exponencial para $t\\ge2$, com limites $0$ e $2$.<br>'
     +'<b>Solução — parte (b).</b> Em $0\\le t<2$,$$y(t)=\\int_{0}^{t}e^{-(t-\\tau)}\\,\\d\\tau=e^{-t}\\int_{0}^{t}e^{\\tau}\\,\\d\\tau=e^{-t}\\left(e^{t}-1\\right)=1-e^{-t}.$$Para $t\\ge2$,$$y(t)=\\int_{0}^{2}e^{-(t-\\tau)}\\,\\d\\tau=e^{-t}\\left(e^{2}-1\\right).$$A saída sobe em direção a $1$ enquanto o pulso está ligado, chega a $1-e^{-2}\\approx0.8647$ em $t=2$ e decai exponencialmente depois.<br>'
     +'<b>Solução — parte (c).</b> Quando $t\\to\\infty$, $y(t)=e^{-t}\\left(e^{2}-1\\right)\\to0$. A entrada cessou e a resposta ao impulso decai, logo nada sustenta a saída. Ao contrário do integrador, este sistema esquece.<br>'
     +'<b>Verificação.</b> Os dois trechos se juntam em $t=2$: o primeiro dá $1-e^{-2}$ e o segundo $e^{-2}\\left(e^{2}-1\\right)=1-e^{-2}$, o mesmo número. O suporte é $[0,2]+[0,\\infty)=[0,\\infty)$, e a saída é de fato nula para $t<0$ e não nula a partir de $t=0$. O valor de pico fica abaixo de $1$, como deve: a saída de uma resposta ao impulso de área unitária excitada por uma entrada de altura unitária nunca pode exceder a altura da entrada.',
  figSol:()=>{const a=P.Axes({w:1080,h:270,xr:[-1.2,7.2],yr:[-0.1,1.1],xlabel:'t\\;(\\text{s})',ylabel:'y(t)',
      pad:{l:52,r:28,t:30,b:38},xstep:1,ystep:0.25});
    a.curve(t=> t<0 ? 0 : t<2 ? 1-Math.exp(-t) : Math.exp(-t)*(Math.exp(2)-1), {color:C.out}); return a.svg();},
  err:'Escrever $y(t)=e^{-t}\\left(e^{2}-1\\right)$ para todo $t>0$, usando os limites $0$ e $2$ antes de o pulso terminar. Até $t=2$ só parte do pulso entrou na janela, e o limite superior é $t$.',
  teach:'Compare o valor final com o da questão anterior com $h(t)=u(t)$. Lá a saída manteve seu valor final; aqui ela volta a zero. A diferença está em $h$ ter área finita, com cauda decrescente, ou área infinita, e é a mesma distinção da estabilidade.' }

]);

/* The practice questions sit at the end of the module. */
window.DRILL_M3 = [

{ id:'m3-drill', module:'M3', nav:'Módulo 3 · exercícios',
  title:'Módulo 3 — exercícios', src:'pp. 14–21',
  objective:'Trinta questões abertas com soluções detalhadas, na forma em que são cobradas.',
  keywords:'exercicios modulo 3 resposta ao impulso convolucao soma de convolucao integral de convolucao causalidade estabilidade resposta ao degrau lit',
  steps:0, blocks:[
  {t:'eyebrow', text:'Módulo 3 · Exercícios D3-01 … D3-30', src:'pp. 14–21'},
  {t:'title', text:'Exercícios'},
  {t:'small', html:'Resolva cada questão no papel antes de abrir a solução. Toda solução termina com uma etapa de <b>Verificação</b>. Confira que, na convolução, os suportes se somam e os totais se multiplicam. Em resultados por partes, confirme que fórmulas vizinhas coincidem em cada fronteira. Numa soma ou integral cumulativa, compare o valor final com a soma total ou a área da resposta ao impulso.'},
  {t:'rule', short:true},
  {t:'drill', module:'M3'}
]}

];
})();
