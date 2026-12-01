/* ==========================================================================
   Practice questions — Module 7.
   The module closes with a pager of thirty open-ended questions. The worked
   solution of every question is hidden until the reader
   asks for it, so a first pass shows the target and not the answer.
   ========================================================================== */
(function(){
const P = PLOT, C = P.COL, PI = Math.PI;
const pair=(a,b)=>`<div class="dr-pair"><div>${a}</div><div>${b}</div></div>`;
/* Frequency ticks read in whole multiples of pi, exactly as the module's own
   scenes read them. A tick number is part of the scale of the frame, not of
   the running mathematics, so it stays plain text — see CLAUDE.md §7. */
const piTick = v => { const k = Math.round(v/PI); return k===0 ? '0' : (k<0?'-':'')+Math.abs(k)+'π'; };
const wTicks = (lo,hi,step)=>{ const o=[]; for(let k=Math.ceil(lo/step-1e-9); k<=hi/step+1e-9; k++) o.push(k*step); return o; };
/* one triangular baseband or copy: peak `pk`, zero at a distance `wm` */
const tri = (w,wm,pk)=> Math.abs(w)<=wm ? pk*(1-Math.abs(w)/wm) : NaN;
/* the sinc convention used throughout this module: unnormalised */
const sinc = th => Math.abs(th)<1e-9 ? 1 : Math.sin(th)/th;

/* ======================================================================
   MODULE 7 — Sampling and Aliasing
   ====================================================================== */

CONTENT.DRILL = CONTENT.DRILL.concat([

{ id:'D7-01', module:'M7', type:'nyq-sum', src:'Final Q4',
  stem:'Determine a taxa de Nyquist para $$x(t)=\\cos(40\\pi t)+\\cos(90\\pi t).$$',
  parts:['Liste as frequências presentes e dê $\\omega_M$.',
         'Dê a taxa de Nyquist em rad/s e em hertz, e o maior período de amostragem utilizável.'],
  sol:'<b>Dados.</b> Uma soma de dois cossenos.<br>'
     +'<b>Pedido.</b> A taxa de Nyquist.<br>'
     +'<b>Método.</b> Liste as raias espectrais, porque a raia de maior frequência determina a largura de banda. O espectro tem impulsos em $\\pm40\\pi$ e $\\pm90\\pi$; use o maior na condição do teorema da amostragem, $\\omega_s>2\\omega_M$.<br>'
     +'<b>Solução — parte (a).</b> As frequências presentes são $40\\pi$ e $90\\pi$ rad/s, logo$$\\omega_M=90\\pi\\;\\text{rad/s}\\qquad(f_M=45\\;\\text{Hz}).$$'
     +'<b>Solução — parte (b).</b>$$\\omega_s=2\\omega_M=180\\pi\\;\\text{rad/s},\\qquad f_s=90\\;\\text{Hz},\\qquad T_{\\max}=\\frac{1}{f_s}\\approx11.11\\;\\text{ms}.$$'
     +'<b>Verificação.</b> Convertendo a taxa no sentido inverso: $180\\pi$ rad/s dividido por $2\\pi$ dá $90$ Hz, e $T_{\\max}=\\pi/\\omega_M=\\pi/(90\\pi)=1/90$ s, o mesmo número lido como período. A componente de menor frequência não impõe condição própria; só a maior frequência presente decide a taxa.',
  err:'Somar as duas frequências e informar $\\omega_M=130\\pi$. Frequências presentes numa soma não se combinam; toma-se a maior.',
  teach:'Exija a lista de frequências antes de nomear $\\omega_M$. Assim a largura de banda decorre do conteúdo espectral identificado, e não de um palpite.' },

{ id:'D7-02', module:'M7', type:'nyq-sum', src:'Final Q4',
  stem:'Determine a taxa de Nyquist para $$x(t)=\\cos(30\\pi t)\\cos(80\\pi t).$$',
  parts:['Reescreva $x(t)$ como uma soma de cossenos.',
         'Dê $\\omega_M$ e a taxa de Nyquist, em rad/s e em hertz.'],
  sol:'<b>Dados.</b> Um produto de dois cossenos.<br>'
     +'<b>Pedido.</b> A taxa de Nyquist.<br>'
     +'<b>Método.</b> Use a identidade de produto em soma, porque os fatores escritos não são as frequências presentes no produto:$$\\cos A\\cos B=\\tfrac12\\left[\\cos(A+B)+\\cos(A-B)\\right].$$'
     +'<b>Solução — parte (a).</b> Com $A=30\\pi$ e $B=80\\pi$,$$x(t)=\\tfrac12\\cos(110\\pi t)+\\tfrac12\\cos(50\\pi t).$$'
     +'<b>Solução — parte (b).</b> As frequências presentes são $50\\pi$ e $110\\pi$ rad/s, logo$$\\omega_M=110\\pi\\;\\text{rad/s}\\;(f_M=55\\;\\text{Hz}),\\qquad\\omega_s=220\\pi\\;\\text{rad/s},\\qquad f_s=110\\;\\text{Hz}.$$'
     +'<b>Verificação.</b> A mesma resposta decorre do domínio da frequência, sem a identidade: multiplicar por $\\cos(80\\pi t)$ desloca o espectro de $\\cos(30\\pi t)$ de $\\pm80\\pi$, levando as raias em $\\pm30\\pi$ para $\\pm50\\pi$ e $\\pm110\\pi$. Nenhuma das frequências originais sobrevive no produto. Por isso $\\omega_M=80\\pi$ estaria errado, embora $80\\pi$ seja o maior dos dois fatores.',
  err:'Tomar $\\omega_M=80\\pi$ do maior dos dois fatores. O produto não contém nem $30\\pi$ nem $80\\pi$; contém a soma e a diferença delas.',
  teach:'Peça tanto o argumento do deslocamento na frequência quanto a identidade. As cópias deslocadas explicam por que aparecem as frequências soma e diferença.' },

{ id:'D7-03', module:'M7', type:'nyq-sum', src:'Final Q4',
  stem:'Determine a taxa de Nyquist para $$x(t)=\\sin(50\\pi t)\\cos(30\\pi t).$$',
  parts:['Reescreva $x(t)$ como uma soma de senos, usando $\\sin A\\cos B=\\tfrac12[\\sin(A+B)+\\sin(A-B)]$.',
         'Dê $\\omega_M$ e a taxa de Nyquist, em rad/s e em hertz.'],
  sol:'<b>Dados.</b> Um produto de um seno por um cosseno.<br>'
     +'<b>Pedido.</b> A taxa de Nyquist.<br>'
     +'<b>Método.</b> Reduza o produto a uma soma, porque os termos resultantes mostram as frequências presentes. Para este produto seno–cosseno, a identidade produz termos em seno.<br>'
     +'<b>Solução — parte (a).</b> Com $A=50\\pi$ e $B=30\\pi$,$$x(t)=\\tfrac12\\sin(80\\pi t)+\\tfrac12\\sin(20\\pi t).$$'
     +'<b>Solução — parte (b).</b> As frequências presentes são $20\\pi$ e $80\\pi$ rad/s, logo$$\\omega_M=80\\pi\\;\\text{rad/s}\\;(f_M=40\\;\\text{Hz}),\\qquad\\omega_s=160\\pi\\;\\text{rad/s},\\qquad f_s=80\\;\\text{Hz}.$$'
     +'<b>Verificação.</b> No domínio da frequência, $\\sin(50\\pi t)$ tem raias da transformada em $\\pm50\\pi$; multiplicar por $\\cos(30\\pi t)$ desloca cada uma de $\\pm30\\pi$, levando-as a $50\\pi\\pm30\\pi=80\\pi,20\\pi$ e a $-50\\pi\\pm30\\pi=-20\\pi,-80\\pi$ — as mesmas quatro posições que a identidade dá, com $\\omega_M=80\\pi$ como a mais externa.',
  err:'Aplicar a identidade cosseno vezes cosseno a um produto seno vezes cosseno. As duas identidades diferem em qual termo leva um sinal de menos dentro do seno, e usar a errada troca a banda lateral que sobrevive.',
  teach:'Escreva a identidade com $A$ e $B$ antes de substituir valores. Assim o padrão de sinais algébricos fica visível durante o cálculo.' },

{ id:'D7-04', module:'M7', type:'nyq-sum', src:'Final Q4',
  stem:'Sejam $$x(t)=\\cos(20\\pi t)+\\cos(70\\pi t),\\qquad y(t)=x(t)+x^{2}(t).$$',
  parts:['Liste todas as frequências presentes em $y(t)$.',
         'Dê $\\omega_M$ e a taxa de Nyquist de $y(t)$, em rad/s e em hertz.'],
  sol:'<b>Dados.</b> Um sinal de banda limitada somado ao seu quadrado.<br>'
     +'<b>Pedido.</b> A taxa de Nyquist de $y(t)$.<br>'
     +'<b>Método.</b> Expanda o quadrado, porque uma operação não linear pode criar novas frequências. Use $\\cos^{2}\\theta=\\tfrac12+\\tfrac12\\cos2\\theta$ e a identidade de produto em soma; depois liste todas as frequências do resultado completo.<br>'
     +'<b>Solução — parte (a).</b> Escreva $A=20\\pi$ e $B=70\\pi$. Então$$\\begin{aligned}x^{2}(t)&=\\cos^{2}(At)+2\\cos(At)\\cos(Bt)+\\cos^{2}(Bt)\\\\&=1+\\tfrac12\\cos(2At)+\\tfrac12\\cos(2Bt)+\\cos\\bigl((A{+}B)t\\bigr)+\\cos\\bigl((B{-}A)t\\bigr),\\end{aligned}$$logo as frequências presentes em $y=x+x^{2}$ são$$0,\\;20\\pi,\\;40\\pi,\\;50\\pi,\\;70\\pi,\\;90\\pi,\\;140\\pi\\;\\text{rad/s},$$em que $2A=40\\pi$, $B-A=50\\pi$, $A+B=90\\pi$ e $2B=140\\pi$.<br>'
     +'<b>Solução — parte (b).</b>$$\\omega_M=140\\pi\\;\\text{rad/s}\\;(f_M=70\\;\\text{Hz}),\\qquad\\omega_s=280\\pi\\;\\text{rad/s},\\qquad f_s=140\\;\\text{Hz}.$$'
     +'<b>Verificação.</b> A regra geral concorda sem repetir a expansão. Elevar ao quadrado no tempo convolui o espectro consigo mesmo, logo um sinal de banda limitada a $70\\pi$ produz um quadrado de banda limitada a $2\\times70\\pi=140\\pi$. Somar de volta o termo linear $x(t)$ não pode alargar uma banda que já chega a $140\\pi$. O termo constante $1$ em $x^{2}$ é a sua média, presente porque um sinal real ao quadrado nunca é negativo.',
  err:'Citar $\\omega_M=70\\pi$ apenas a partir de $x$ e ignorar o quadrado. Uma não linearidade cria frequências ausentes da sua entrada, e é exatamente por isso que ela não é uma operação LIT.',
  teach:'Esta é a razão prática de o filtro anti-aliasing ficar antes de um estágio não linear, e não depois dele: um filtro colocado após a elevação ao quadrado não consegue remover o conteúdo que a própria elevação ao quadrado criou abaixo da frequência de corte do filtro.' },

{ id:'D7-05', module:'M7', type:'nyq-band', src:'Final Q4',
  stem:'Determine a taxa de Nyquist para $$x(t)=\\frac{\\sin(300\\pi t)}{\\pi t}.$$',
  parts:['Dê $X(j\\omega)$.',
         'Dê $\\omega_M$ e a taxa de Nyquist, em rad/s e em hertz.'],
  sol:'<b>Dados.</b> Um sinal em forma de sinc, com a convenção não normalizada $\\operatorname{sinc}(\\theta)=\\dfrac{\\sin\\theta}{\\theta}$.<br>'
     +'<b>Pedido.</b> Sua largura de banda e sua taxa de Nyquist.<br>'
     +'<b>Método.</b> Use o par padrão da sinc, porque seu suporte no domínio da frequência dá diretamente a largura de banda:$$\\frac{\\sin(Wt)}{\\pi t}\\;\\longleftrightarrow\\;\\begin{cases}1,&|\\omega|<W,\\\\0,&|\\omega|>W.\\end{cases}$$'
     +'<b>Solução — parte (a).</b> Lendo $W=300\\pi$ no argumento do seno,$$X(j\\omega)=1\\ \\text{para}\\ |\\omega|<300\\pi,\\quad0\\ \\text{caso contrário}.$$'
     +'<b>Solução — parte (b).</b>$$\\omega_M=300\\pi\\;\\text{rad/s}\\;(f_M=150\\;\\text{Hz}),\\qquad\\omega_s=600\\pi\\;\\text{rad/s},\\qquad f_s=300\\;\\text{Hz}.$$'
     +'<b>Verificação.</b> $X(0)=1$ e, diretamente, $\\displaystyle\\int\\frac{\\sin(300\\pi t)}{\\pi t}\\,\\d t=1$, o que coincide com a altura do retângulo na origem. O sinal é de fato de banda limitada — seu espectro é exatamente zero acima de $300\\pi$. Essa é a condição que o teorema da amostragem exige, e nenhum sinal de duração finita pode satisfazê-la.',
  err:'Ler a largura de banda como $300$ em vez de $300\\pi$ rad/s, confundindo o argumento do seno com uma frequência em hertz. O par corresponde a $\\sin(Wt)$, logo $W$ já está em rad/s.',
  teach:'Desenhe $X(j\\omega)$ antes de enunciar a taxa. As bordas do retângulo identificam então a largura de banda e preservam o fator $\\pi$.' },

{ id:'D7-06', module:'M7', type:'nyq-band', src:'Final Q4',
  stem:'Determine a taxa de Nyquist para $$x(t)=\\left[\\frac{\\sin(100\\pi t)}{\\pi t}\\right]^{2}.$$',
  parts:['Descreva $X(j\\omega)$: sua forma, seu pico e suas bordas.',
         'Dê $\\omega_M$ e a taxa de Nyquist, em rad/s e em hertz.',
         'Esboce $X(j\\omega)$.'],
  sol:'<b>Dados.</b> O quadrado de uma sinc.<br>'
     +'<b>Pedido.</b> Sua largura de banda.<br>'
     +'<b>Método.</b> Use a propriedade da multiplicação, porque o sinal está elevado ao quadrado. Elevar ao quadrado no tempo é convoluir na frequência, com o fator $\\tfrac{1}{2\\pi}$. O espectro da sinc é um retângulo, e sua autoconvolução é um triângulo com o dobro da largura.<br>'
     +'<b>Solução — parte (a).</b> Seja $R(j\\omega)$ o retângulo de altura $1$ em $|\\omega|<100\\pi$. Então$$X(j\\omega)=\\frac{1}{2\\pi}\\bigl[R*R\\bigr](j\\omega),$$um triângulo que ocupa $|\\omega|<200\\pi$, com pico $X(0)=\\dfrac{200\\pi}{2\\pi}=100$ em $\\omega=0$, caindo linearmente a zero em $\\omega=\\pm200\\pi$.<br>'
     +'<b>Solução — parte (b).</b>$$\\omega_M=200\\pi\\;\\text{rad/s}\\;(f_M=100\\;\\text{Hz}),\\qquad\\omega_s=400\\pi\\;\\text{rad/s},\\qquad f_s=200\\;\\text{Hz}.$$'
     +'<b>Solução — parte (c).</b> O esboço é o triângulo que acabamos de descrever.<br>'
     +'<b>Verificação.</b> Os suportes se somam na convolução: $100\\pi+100\\pi=200\\pi$, a borda externa do triângulo. Por Parseval, $X(0)$ deve ser igual a $\\dfrac{1}{2\\pi}$ vezes a área sob $x^{2}(t)$ integrada contra si mesma no domínio do tempo, no sentido apropriado. Mais simplesmente, dobrar a largura de banda da própria sinc dobra a largura de banda do sinal ao quadrado, já que elevar um sinal ao quadrado é multiplicá-lo por ele mesmo, e os dois fatores ocupam a mesma banda.',
  figSol:()=>{const W=100*PI;
    const a=P.Axes({w:1080,h:280,xr:[-1.3*W,1.3*W],yr:[-12,118],xlabel:'\\omega\\;[\\text{rad/s}]',ylabel:'X(j\\omega)',
      pad:{l:62,r:28,t:32,b:40},xstep:100*PI,ystep:25,
      xticksOverride:wTicks(-1.2*W,1.2*W,100*PI),xtickfmt:piTick});
    a.curve(w=>tri(w,W,100),{color:C.mid,n:1400});
    a.point(0,100,{color:C.coral,r:4});
    return a.svg();},
  err:'Informar a mesma largura de banda da sinc sem o quadrado, com o argumento de que elevar ao quadrado não move os zeros do sinal no tempo. A largura de banda é uma afirmação sobre o espectro, e elevar ao quadrado a dobra.',
  teach:'Relacione este resultado com a regra da soma dos suportes na convolução. O mesmo cálculo de suporte vale depois que os domínios são trocados.' },

{ id:'D7-07', module:'M7', type:'nyq-band', src:'Final Q4',
  stem:'Determine a taxa de Nyquist para $$x(t)=\\frac{\\sin(180\\pi t)}{\\pi t}+\\frac{\\sin(500\\pi t)}{\\pi t}.$$',
  parts:['Descreva $X(j\\omega)$ e esboce-o.',
         'Dê $\\omega_M$ e a taxa de Nyquist, e diga qual termo a determina.'],
  sol:'<b>Dados.</b> Uma soma de dois sinais passa-baixas ideais de larguras de banda diferentes.<br>'
     +'<b>Pedido.</b> A largura de banda da soma.<br>'
     +'<b>Método.</b> Use a linearidade, porque o sinal no tempo é uma soma. Some os dois espectros ponto a ponto; como os dois retângulos estão centrados na origem, eles se sobrepõem em vez de ficar lado a lado.<br>'
     +'<b>Solução — parte (a).</b> O primeiro termo contribui com um retângulo de altura $1$ em $|\\omega|<180\\pi$, e o segundo com um retângulo de altura $1$ em $|\\omega|<500\\pi$. Somá-los dá uma escada:$$X(j\\omega)=\\begin{cases}2,&|\\omega|<180\\pi,\\\\1,&180\\pi<|\\omega|<500\\pi,\\\\0,&|\\omega|>500\\pi.\\end{cases}$$'
     +'<b>Solução — parte (b).</b>$$\\omega_M=500\\pi\\;\\text{rad/s}\\;(f_M=250\\;\\text{Hz}),\\qquad\\omega_s=1000\\pi\\;\\text{rad/s},\\qquad f_s=500\\;\\text{Hz}.$$O termo <b>mais largo</b> determina a taxa; o mais estreito só acrescenta altura dentro da banda comum.<br>'
     +'<b>Verificação.</b> $X(0)=2$, e cada sinc tem área unitária, logo $\\int x=1+1=2$, o que coincide com a altura na origem. Para uma soma, a largura de banda é sempre a maior das larguras individuais, nunca a soma delas — essa regra é de um produto, não de uma soma.',
  figSol:()=>{const W1=180*PI, W2=500*PI;
    const a=P.Axes({w:1080,h:280,xr:[-1.25*W2,1.25*W2],yr:[-0.3,2.6],xlabel:'\\omega\\;[\\text{rad/s}]',ylabel:'X(j\\omega)',
      pad:{l:56,r:28,t:32,b:40},xstep:250*PI,ystep:1,
      xticksOverride:wTicks(-1.2*W2,1.2*W2,250*PI),xtickfmt:piTick});
    a.poly([[-1.25*W2,0],[-W2,0],[-W2,1],[-W1,1],[-W1,2],[W1,2],[W1,1],[W2,1],[W2,0],[1.25*W2,0]],{color:C.out});
    return a.svg();},
  err:'Somar as duas larguras de banda e informar $\\omega_M=680\\pi$. Somar larguras de banda é o que faz um produto no tempo; uma soma toma a maior.',
  teach:'Compare esta questão com uma questão de produto. Para uma soma, tome o maior suporte; para um produto, some as meias larguras dos suportes.' },

{ id:'D7-08', module:'M7', type:'nyq-band', src:'Final Q4',
  stem:'Determine a taxa de Nyquist para $$x(t)=\\left[\\frac{\\sin(140\\pi t)}{\\pi t}\\right]^{2}+\\frac{\\sin(90\\pi t)}{\\pi t}.$$',
  parts:['Dê a largura de banda de cada um dos dois termos separadamente.',
         'Dê $\\omega_M$ e a taxa de Nyquist da soma, em rad/s e em hertz.'],
  sol:'<b>Dados.</b> Uma soma de uma sinc ao quadrado com uma sinc simples.<br>'
     +'<b>Pedido.</b> A taxa de Nyquist da soma.<br>'
     +'<b>Método.</b> Trate os termos separadamente, porque uma soma toma a união dos seus suportes espectrais. Determine cada largura de banda e use a maior para a soma.<br>'
     +'<b>Solução — parte (a).</b> A sinc ao quadrado tem meia largura $140\\pi$ no fator sem quadrado, logo seu espectro triangular chega a zero em $2\\times140\\pi=280\\pi$ rad/s. A sinc simples tem largura de banda $90\\pi$ rad/s diretamente.<br>'
     +'<b>Solução — parte (b).</b> A soma toma a maior das duas:$$\\omega_M=280\\pi\\;\\text{rad/s}\\;(f_M=140\\;\\text{Hz}),\\qquad\\omega_s=560\\pi\\;\\text{rad/s},\\qquad f_s=280\\;\\text{Hz}.$$'
     +'<b>Verificação.</b> Anular por completo o termo da sinc simples deixa só a sinc ao quadrado, cuja largura de banda já é $280\\pi$. Somar de volta um termo mais estreito não pode reduzir esse número; só poderia alargá-lo se o termo somado fosse mais largo — e $90\\pi<280\\pi$ não é. A taxa não muda, com ou sem o termo de $90\\pi$.',
  err:'Somar as duas larguras de banda, $280\\pi+90\\pi=370\\pi$, em vez de tomar a maior. O erro persiste mesmo quando um dos dois termos foi elevado ao quadrado.',
  teach:'Enuncie a regra do suporte para uma soma antes de fazer contas. O maior suporte determina o resultado; as duas larguras de banda não se somam.' },

{ id:'D7-09', module:'M7', type:'nyq-op', src:'Final Q4',
  stem:'Dois sinais são de banda limitada: $X_1(j\\omega)=0$ para $|\\omega|>70\\pi$ e $X_2(j\\omega)=0$ para $|\\omega|>190\\pi$. Defina $$y(t)=x_1(t)*x_2(t).$$',
  parts:['Dê o limite de banda de $y(t)$.',
         'Dê a taxa de Nyquist de $y(t)$ e justifique a resposta em uma frase.'],
  sol:'<b>Dados.</b> Dois sinais de banda limitada, convoluídos.<br>'
     +'<b>Pedido.</b> O limite de banda do resultado.<br>'
     +'<b>Método.</b> Use a multiplicação na frequência, porque a operação pedida é uma convolução no tempo:$$Y(j\\omega)=X_1(j\\omega)X_2(j\\omega).$$O produto é zero onde qualquer um dos fatores for zero.<br>'
     +'<b>Solução — parte (a).</b> Acima de $70\\pi$ o primeiro fator se anula, logo o produto também se anula ali. Portanto$$Y(j\\omega)=0\\ \\text{para}\\ |\\omega|>70\\pi,\\qquad\\omega_M=70\\pi\\;\\text{rad/s}\\;(f_M=35\\;\\text{Hz}).$$A largura de banda é a <b>menor</b> das duas.<br>'
     +'<b>Solução — parte (b).</b>$$\\omega_s=140\\pi\\;\\text{rad/s},\\qquad f_s=70\\;\\text{Hz}.$$A convolução não pode criar uma frequência ausente das duas entradas, e remove toda frequência ausente de qualquer uma delas.<br>'
     +'<b>Verificação.</b> Tomar $x_1$ como a resposta ao impulso de um filtro passa-baixas ideal com frequência de corte $70\\pi$ torna o resultado óbvio, sem invocar a propriedade da multiplicação: a saída de um filtro passa-baixas tem banda limitada à sua própria frequência de corte, seja qual for o sinal que passa por ele.',
  err:'Aplicar a regra da soma dos suportes, que pertence a um produto no tempo. Esta operação é uma convolução no tempo, logo são os espectros que se multiplicam, e o mais estreito prevalece.',
  teach:'Identifique um dos sinais como a resposta ao impulso do filtro. A resposta em frequência dele mostra então diretamente por que só a banda comum permanece.' },

{ id:'D7-10', module:'M7', type:'nyq-op', src:'Final Q4',
  stem:'Com os mesmos dois sinais — $X_1(j\\omega)=0$ para $|\\omega|>70\\pi$ e $X_2(j\\omega)=0$ para $|\\omega|>190\\pi$ — defina $$z(t)=x_1(t)\\,x_2(t).$$',
  parts:['Dê o limite de banda de $z(t)$.',
         'Dê a taxa de Nyquist de $z(t)$ e compare a resposta com o caso da convolução.'],
  sol:'<b>Dados.</b> Os mesmos dois sinais, multiplicados em vez de convoluídos.<br>'
     +'<b>Pedido.</b> O limite de banda do produto.<br>'
     +'<b>Método.</b> Use a convolução na frequência, porque a operação pedida é uma multiplicação no tempo:$$Z(j\\omega)=\\frac{1}{2\\pi}\\bigl[X_1*X_2\\bigr](j\\omega),$$e some os suportes espectrais na convolução.<br>'
     +'<b>Solução — parte (a).</b>$$\\omega_M=70\\pi+190\\pi=260\\pi\\;\\text{rad/s}\\;(f_M=130\\;\\text{Hz}).$$'
     +'<b>Solução — parte (b).</b>$$\\omega_s=520\\pi\\;\\text{rad/s},\\qquad f_s=260\\;\\text{Hz}.$$A convolução dos dois sinais deu $70\\pi$, a menor largura de banda; multiplicá-los dá $260\\pi$, a soma. As duas operações movem o limite de banda em sentidos opostos, por regras diferentes.<br>'
     +'<b>Verificação.</b> A regra concorda com os dois casos especiais já vistos. Elevar um sinal ao quadrado é multiplicá-lo por ele mesmo, e isso dobra a largura de banda, que é $W+W$. Multiplicar por uma portadora cossenoidal é multiplicar por um sinal cujo espectro são dois impulsos, de largura zero, logo a banda se desloca em vez de se alargar. Os dois casos são a regra geral $W_1+W_2$ com uma das duas larguras levada ao seu limite.',
  err:'Usar aqui também a regra da menor largura de banda, por tê-la acabado de usar na questão par, de convolução. A regra que se aplica depende de a operação ser um produto ou uma convolução, e não da ordem das questões.',
  teach:'Compare as regras do produto e da convolução lado a lado antes de resolver. A operação no tempo determina se os espectros são convoluídos ou multiplicados.' },

{ id:'D7-11', module:'M7', type:'nyq-op', src:'Final Q4',
  stem:'Seja $$z(t)=\\frac{\\sin(60\\pi t)}{\\pi t}\\cos(400\\pi t).$$',
  parts:['Descreva $Z(j\\omega)$, dando as bordas de cada banda que ele ocupa.',
         'Dê $\\omega_M$ e a taxa de Nyquist, em rad/s e em hertz.'],
  sol:'<b>Dados.</b> Um sinal passa-baixas ideal modulado por uma portadora em $400\\pi$ rad/s.<br>'
     +'<b>Pedido.</b> As bandas ocupadas e a taxa de Nyquist.<br>'
     +'<b>Método.</b> Use a modulação, porque o sinal é multiplicado por um cosseno. A convolução com os dois impulsos do cosseno produz cópias deslocadas com metade da altura:$$Z(j\\omega)=\\tfrac12X\\bigl(j(\\omega-400\\pi)\\bigr)+\\tfrac12X\\bigl(j(\\omega+400\\pi)\\bigr).$$'
     +'<b>Solução — parte (a).</b> Aqui $X(j\\omega)=1$ em $|\\omega|<60\\pi$. Cada cópia tem largura $120\\pi$ e está centrada em $\\pm400\\pi$, logo$$Z(j\\omega)=\\tfrac12\\ \\text{em}\\ 340\\pi<\\omega<460\\pi\\ \\text{e em}\\ -460\\pi<\\omega<-340\\pi,$$e zero nos demais pontos; não há energia na origem nem perto dela.<br>'
     +'<b>Solução — parte (b).</b> A maior frequência presente é a borda externa,$$\\omega_M=460\\pi\\;\\text{rad/s}\\;(f_M=230\\;\\text{Hz}),\\qquad\\omega_s=920\\pi\\;\\text{rad/s},\\qquad f_s=460\\;\\text{Hz}.$$'
     +'<b>Verificação.</b> O limite de banda é $\\omega_c+W=400\\pi+60\\pi=460\\pi$, a regra geral para modulação por uma portadora. O sinal ocupa só $240\\pi$ rad/s no total, divididos em duas bandas de largura $120\\pi$. Mesmo assim, a taxa de Nyquist conta a distância até a borda mais externa, e não a largura das bandas ocupadas — o intervalo entre elas é o que um esquema feito para um sinal que se sabe estar perto de uma portadora poderia, em princípio, explorar, e o teorema da amostragem simples usado aqui não explora.',
  figSol:()=>{const wc=400*PI, W=60*PI;
    const a=P.Axes({w:1080,h:280,xr:[-1.25*(wc+W),1.25*(wc+W)],yr:[-0.1,0.7],xlabel:'\\omega\\;[\\text{rad/s}]',ylabel:'Z(j\\omega)',
      pad:{l:56,r:28,t:32,b:40},xstep:100*PI,ystep:.25,
      xticksOverride:wTicks(-1.2*(wc+W),1.2*(wc+W),100*PI),xtickfmt:piTick});
    a.poly([[-1.25*(wc+W),0],[-(wc+W),0],[-(wc+W),0.5],[-(wc-W),0.5],[-(wc-W),0],
            [(wc-W),0],[(wc-W),0.5],[(wc+W),0.5],[(wc+W),0],[1.25*(wc+W),0]],{color:C.out});
    return a.svg();},
  err:'Tomar $\\omega_M=400\\pi$ só a partir da portadora. A portadora localiza o centro da banda; a borda externa é a portadora mais a meia largura do sinal modulante.',
  teach:'Enuncie separadamente o centro e a meia largura de cada cópia deslocada. A borda externa delas, e não a portadora sozinha, determina $\\omega_M$.' },

{ id:'D7-12', module:'M7', type:'nyq-op', src:'Final Q4',
  stem:'Dois sinais são de banda limitada: $X_1(j\\omega)=0$ para $|\\omega|>50\\pi$ e $X_2(j\\omega)=0$ para $|\\omega|>130\\pi$. O produto deles, $w(t)=x_1(t)x_2(t)$, deve ser amostrado e reconstruído com um filtro cuja banda de transição tem largura $\\omega_g=20\\pi$ rad/s.',
  parts:['Dê $\\omega_M$ de $w(t)$.',
         'Dê a taxa de amostragem mínima supondo um filtro de reconstrução ideal.',
         'Dê a taxa de amostragem mínima que deixa espaço para a banda de guarda dada.'],
  sol:'<b>Dados.</b> Um produto de dois sinais de banda limitada e um filtro de reconstrução prático, que não corta instantaneamente.<br>'
     +'<b>Pedido.</b> $\\omega_M$ do produto e, depois, a taxa de amostragem nos dois casos.<br>'
     +'<b>Método.</b> Separe as duas tarefas, porque a banda de guarda depende da largura de banda após a multiplicação. Primeiro determine a largura de banda de $w(t)$ pela regra do produto; depois aplique a condição da banda de guarda.<br>'
     +'<b>Solução — parte (a).</b> A multiplicação no tempo convolui os espectros, logo as larguras de banda se somam:$$\\omega_M=50\\pi+130\\pi=180\\pi\\;\\text{rad/s}.$$'
     +'<b>Solução — parte (b).</b> Com um filtro ideal não é preciso intervalo, logo$$\\omega_s\\ge2\\omega_M=360\\pi\\;\\text{rad/s}\\qquad(f_s\\ge180\\;\\text{Hz}).$$'
     +'<b>Solução — parte (c).</b> O intervalo entre cópias vizinhas é $\\omega_s-2\\omega_M$. Exigir que ele seja de pelo menos $\\omega_g$ dá$$\\omega_s\\ge2\\omega_M+\\omega_g=360\\pi+20\\pi=380\\pi\\;\\text{rad/s}\\qquad(f_s\\ge190\\;\\text{Hz}).$$'
     +'<b>Verificação.</b> Fazer $\\omega_g=0$ na parte (c) recupera exatamente a resposta ideal da parte (b), logo os dois resultados são coerentes. Os $10$ Hz a mais são o preço de um filtro realizável, depois de usar como $\\omega_M$ a largura de banda do próprio produto — e não a de um dos fatores sozinho.',
  err:'Usar $50\\pi$ ou $130\\pi$ diretamente como $\\omega_M$, pulando por completo a regra do produto. A largura de banda de um produto não é a de nenhum dos fatores; é a soma delas.',
  teach:'Determine a largura de banda do produto numa linha própria antes de aplicar a condição da banda de guarda. Isso separa o cálculo do suporte do cálculo da taxa.' },

{ id:'D7-13', module:'M7', type:'alias',
  stem:'Um sinal tem o espectro triangular mostrado abaixo, com $X(j\\omega)=0$ para $|\\omega|>50\\pi$ rad/s. Ele é amostrado com período $T=1/300$ s.',
  parts:['Leia $\\omega_M$ na figura.',
         'Dê $\\omega_s$ e a banda de guarda $\\omega_s-2\\omega_M$.',
         'Esboce $X_p(j\\omega)$ para $k=-1,0,1$, indicando as frequências positivas e negativas.'],
  figure:()=>{const WM=50*PI;
    const a=P.Axes({w:1080,h:250,xr:[-1.6*WM,1.6*WM],yr:[-0.15,1.35],xlabel:'\\omega\\;[\\text{rad/s}]',ylabel:'X(j\\omega)',
      pad:{l:56,r:28,t:30,b:38},xstep:25*PI,
      xticksOverride:wTicks(-1.5*WM,1.5*WM,25*PI),xtickfmt:piTick});
    a.curve(w=>tri(w,WM,1),{color:C.in,n:1200});
    return a.svg();},
  sol:'<b>Dados.</b> Uma banda base triangular que chega a zero em $\\pm50\\pi$ rad/s, amostrada a cada $T=1/300$ s.<br>'
     +'<b>Pedido.</b> A taxa, a banda de guarda e o espectro amostrado, como cópias.<br>'
     +'<b>Método.</b> Leia $\\omega_M$ na borda do espectro, porque é o suporte, e não a altura, que fixa a taxa necessária. Depois use $\\omega_s=2\\pi/T$ e $\\omega_s-2\\omega_M$, e coloque cada cópia inalterada num múltiplo de $\\omega_s$.<br>'
     +'<b>Solução — parte (a).</b>$$\\omega_M=50\\pi\\;\\text{rad/s}.$$'
     +'<b>Solução — parte (b).</b>$$\\omega_s=\\frac{2\\pi}{T}=2\\pi\\times300=600\\pi\\;\\text{rad/s},\\qquad\\text{banda de guarda}=600\\pi-100\\pi=500\\pi\\;\\text{rad/s}.$$'
     +'<b>Solução — parte (c).</b> O esboço coloca uma cópia do triângulo dado, sem mudança de escala, em $\\omega=-600\\pi$, em $\\omega=0$ e em $\\omega=600\\pi$. Cada uma ainda chega a zero a $50\\pi$ de cada lado do seu próprio centro; as três não chegam nem perto de se tocar.<br>'
     +'<b>Verificação.</b> $\\omega_sT=600\\pi\\times\\tfrac{1}{300}=2\\pi$, o que confirma que a taxa corresponde ao período dado. Como a banda de guarda $500\\pi$ é dez vezes $\\omega_M$, isto é uma forte sobreamostragem, e as cópias no esboço devem ficar bem afastadas em relação à própria largura — um esboço que as desenha quase se tocando não corresponde aos números.',
  figSol:()=>{const WM=50*PI, ws=600*PI;
    const a=P.Axes({w:1080,h:270,xr:[-1.3*ws,1.3*ws],yr:[-0.15,1.35],xlabel:'\\omega\\;[\\text{rad/s}]',ylabel:'X_p(j\\omega)',
      pad:{l:56,r:28,t:32,b:38},xstep:200*PI,
      xticksOverride:wTicks(-1.2*ws,1.2*ws,200*PI),xtickfmt:piTick});
    for(let k=-1;k<=1;k++) a.curve(w=>tri(w-k*ws,WM,1),{color:k===0?C.in:C.mid,n:1200});
    return a.svg();},
  err:'Tratar a largura do triângulo dado como a própria taxa de Nyquist, em vez de como $\\omega_M$. A taxa é $2\\omega_M$, não a largura da banda base.',
  teach:'Marque $\\omega_M$ na figura antes de fazer contas. Todos os valores posteriores de taxa e de banda de guarda dependem dessa borda.' },

{ id:'D7-14', module:'M7', type:'alias',
  stem:'Um sinal tem o espectro triangular mostrado abaixo, com $X(j\\omega)=0$ para $|\\omega|>90\\pi$ rad/s. Ele é amostrado em $\\omega_s=140\\pi$ rad/s.',
  parts:['Confirme que isto é subamostragem.',
         'Esboce a banda base junto com as cópias vizinhas, sombreando a sobreposição.',
         'Dê a largura da sobreposição de cada lado.'],
  figure:()=>{const WM=90*PI;
    const a=P.Axes({w:1080,h:250,xr:[-1.5*WM,1.5*WM],yr:[-0.15,1.35],xlabel:'\\omega\\;[\\text{rad/s}]',ylabel:'X(j\\omega)',
      pad:{l:56,r:28,t:30,b:38},xstep:45*PI,
      xticksOverride:wTicks(-1.4*WM,1.4*WM,45*PI),xtickfmt:piTick});
    a.curve(w=>tri(w,WM,1),{color:C.in,n:1200});
    return a.svg();},
  sol:'<b>Dados.</b> Uma banda base triangular que chega a zero em $\\pm90\\pi$ rad/s, amostrada em $\\omega_s=140\\pi$ rad/s.<br>'
     +'<b>Pedido.</b> Se as cópias se sobrepõem, e quanto.<br>'
     +'<b>Método.</b> Compare a taxa com $2\\omega_M$, porque essa comparação determina se suportes adjacentes se encontram. Se $\\omega_s<2\\omega_M$, determine a sobreposição a partir da borda da banda base e da borda da cópia em $k=1$.<br>'
     +'<b>Solução — parte (a).</b> A taxa de Nyquist é $2\\omega_M=180\\pi$ rad/s, e $140\\pi<180\\pi$, logo isto é <b>subamostragem</b>.<br>'
     +'<b>Solução — parte (b).</b> O esboço coloca a banda base na origem e uma cópia do mesmo triângulo em $\\omega=140\\pi$ e em $\\omega=-140\\pi$. A borda superior da banda base, $90\\pi$, fica além da borda inferior da cópia $k=1$, $140\\pi-90\\pi=50\\pi$, logo os dois triângulos se sobrepõem em $[50\\pi,90\\pi]$ e, por simetria, em $[-90\\pi,-50\\pi]$ com a cópia $k=-1$.<br>'
     +'<b>Solução — parte (c).</b>$$\\text{largura da sobreposição}=2\\omega_M-\\omega_s=180\\pi-140\\pi=40\\pi\\;\\text{rad/s de cada lado}.$$'
     +'<b>Verificação.</b> O intervalo de sobreposição achado geometricamente na parte (b), $[50\\pi,90\\pi]$, tem largura $90\\pi-50\\pi=40\\pi$, o que coincide exatamente com a parte (c) por outro caminho: uma usou a fórmula $2\\omega_M-\\omega_s$, a outra leu as duas bordas diretamente no esboço.',
  figSol:()=>{const WM=90*PI, ws=140*PI;
    const rep = w=>{let s=0; for(let k=-2;k<=2;k++){const v=tri(w-k*ws,WM,1); if(isFinite(v)) s+=v;} return s;};
    const a=P.Axes({w:1080,h:280,xr:[-2.2*ws,2.2*ws],yr:[-0.15,2.3],xlabel:'\\omega\\;[\\text{rad/s}]',ylabel:'X_p(j\\omega)',
      pad:{l:56,r:28,t:32,b:38},xstep:70*PI,
      xticksOverride:wTicks(-2*ws,2*ws,70*PI),xtickfmt:piTick});
    a.area(rep,ws-WM,WM,{color:'rgba(166,59,42,.20)'});
    a.area(rep,-WM,WM-ws,{color:'rgba(166,59,42,.20)'});
    for(let k=-2;k<=2;k++) a.curve(w=>tri(w-k*ws,WM,1),{color:k===0?C.in:(Math.abs(k)===1?C.mid:C.slate),width:1.4,dash:'4 4',n:1200});
    a.curve(rep,{color:C.err,width:2.4,n:1600});
    return a.svg();},
  err:'Informar que as cópias ficam inalteradas e separadas porque "a amostragem sempre gera cópias", sem perceber que a proximidade é exatamente o que a questão pergunta. As cópias não mudam de forma; o que muda é se elas se tocam.',
  teach:'Marque as duas bordas $\\omega_s-\\omega_M$ e $\\omega_M$ no mesmo eixo. A separação com sinal algébrico entre elas dá o intervalo ou a sobreposição.' },

{ id:'D7-15', module:'M7', type:'alias',
  stem:'O sinal $x(t)=\\cos(2\\pi\\cdot450t)$ é amostrado em $f_s=800$ Hz.',
  parts:['Diga se o teorema da amostragem é satisfeito.',
         'Dê a frequência aparente da sequência amostrada.',
         'Esboce as raias espectrais envolvidas: a frequência original e a aparente.'],
  sol:'<b>Dados.</b> Um cosseno de $450$ Hz amostrado em $800$ Hz.<br>'
     +'<b>Pedido.</b> A frequência aparente após a amostragem.<br>'
     +'<b>Método.</b> Use a distância até uma cópia espectral, porque a amostragem identifica frequências separadas por $f_s$. Dobre a componente em $f_0$ para dentro de $[0,f_s/2]$, medindo sua distância até o múltiplo de $f_s$ mais próximo.<br>'
     +'<b>Solução — parte (a).</b> A taxa de Nyquist é $2\\times450=900$ Hz, e $800<900$. O teorema <b>não</b> é satisfeito, logo ocorre aliasing.<br>'
     +'<b>Solução — parte (b).</b> O múltiplo de $800$ mais próximo de $450$ é o próprio $800$, logo a frequência aparente é$$|450-800|=350\\;\\text{Hz}.$$'
     +'<b>Solução — parte (c).</b> O esboço mostra uma raia em $\\pm450$ Hz do próprio $x(t)$, fora da banda de reconstrução $[-400,400]$ Hz e, portanto, rejeitada, e uma raia em $\\mp350$ Hz, trazida pela cópia vizinha e mantida.<br>'
     +'<b>Verificação.</b> As amostras confirmam a figura algebricamente: $\\cos\\!\\left(2\\pi\\cdot450\\cdot\\tfrac{n}{800}\\right)=\\cos\\!\\left(2\\pi n-2\\pi\\cdot350\\cdot\\tfrac{n}{800}\\right)=\\cos\\!\\left(2\\pi\\cdot350\\cdot\\tfrac{n}{800}\\right)$ para todo inteiro $n$, porque $450+350=800=f_s$ elimina um número inteiro de voltas. A frequência aparente de $350$ Hz fica abaixo de $f_s/2=400$ Hz, como toda frequência aparente deve ficar.',
  figSol:()=>{const a=P.Axes({w:1080,h:250,xr:[-950,950],yr:[-0.35,1.5],xlabel:'f\\;[\\text{Hz}]',ylabel:'\\text{raias espectrais}',
      pad:{l:56,r:28,t:30,b:38},xstep:200,yticksOverride:[]});
    a.impulse(450,1.15,{color:C.slate,label:false});
    a.impulse(-450,1.15,{color:C.slate,label:false});
    a.impulse(350,1.15,{color:C.in,label:false});
    a.impulse(-350,1.15,{color:C.in,label:false});
    a.rect(-400,0,400,1.35,{stroke:C.h,dash:'6 4',width:1.6});
    return a.svg();},
  err:'Dobrar diretamente em torno de $f_s/2=400$ Hz e informar $450-400=50$ Hz. O ponto de dobramento é o próprio $f_s$; $f_s/2$ só marca onde termina a banda mantida.',
  teach:'Calcule a distância até o múltiplo de $f_s$ mais próximo, e não até $f_s/2$. Depois verifique que o resultado fica dentro de $[0,f_s/2]$.' },

{ id:'D7-16', module:'M7', type:'alias',
  stem:'O sinal $$x(t)=\\cos(2\\pi\\cdot150t)+\\cos(2\\pi\\cdot350t)$$é amostrado em $f_s=500$ Hz.',
  parts:['Dê a frequência aparente de cada componente.',
         'Mostre que as duas componentes sofrem aliasing para a mesma frequência aparente e simplifique a sequência amostrada.',
         'Além de $350$ Hz, cite outra frequência acima de $500$ Hz cujas amostras, nesta taxa, coincidem com as da componente de $150$ Hz.'],
  sol:'<b>Dados.</b> Dois cossenos, um abaixo e outro acima de $f_s/2$.<br>'
     +'<b>Pedido.</b> No que cada um se transforma após a amostragem, e uma terceira frequência com as mesmas amostras.<br>'
     +'<b>Método.</b> Dobre cada frequência em relação ao múltiplo de $f_s$ mais próximo, porque frequências dobradas iguais produzem amostras idênticas. Compare as frequências aparentes resultantes antes de combinar as componentes.<br>'
     +'<b>Solução — parte (a).</b> A componente de $150$ Hz está abaixo de $f_s/2=250$ Hz, logo não é afetada e aparece em $150$ Hz. A componente de $350$ Hz dobra para $|350-500|=150$ Hz. As duas caem na mesma frequência aparente.<br>'
     +'<b>Solução — parte (b).</b> As amostras são$$x[n]=\\cos\\!\\left(2\\pi\\cdot\\tfrac{150}{500}n\\right)+\\cos\\!\\left(2\\pi\\cdot\\tfrac{350}{500}n\\right)=2\\cos\\!\\left(2\\pi\\cdot\\tfrac{150}{500}n\\right),$$pois $\\cos(2\\pi\\cdot\\tfrac{350}{500}n)=\\cos(2\\pi n-2\\pi\\cdot\\tfrac{150}{500}n)=\\cos(2\\pi\\cdot\\tfrac{150}{500}n)$ para todo inteiro $n$, usando $350+150=500=f_s$. A sequência é um único cosseno de amplitude $2$ numa frequência aparente de $150$ Hz; as duas componentes originais não podem ser separadas dela.<br>'
     +'<b>Solução — parte (c).</b> $650$ Hz também sofre aliasing para $150$ Hz, pois $650-500=150$; suas amostras também coincidem com as da componente de $150$ Hz.<br>'
     +'<b>Verificação.</b> A taxa de Nyquist do sinal verdadeiro é $2\\times350=700$ Hz, bem acima de $500$, logo o aliasing era esperado. Tabelar quatro amostras confirma diretamente a coincidência: em $n=0,1,2,3$, a componente de $150$ Hz sozinha dá $1,\\,0.309,\\,-0.809,\\,-0.809$, e a componente de $350$ Hz sozinha dá os mesmos quatro números. Portanto nenhum processamento aplicado depois às amostras consegue dizer qual das duas as produziu.',
  err:'Informar as frequências aparentes como $150$ Hz e $350$ Hz porque as duas estão presentes em $x(t)$. Após a amostragem, o conteúdo distinguível fica confinado a $[0,f_s/2]$, e dois sinais de tempo contínuo diferentes podem produzir amostras idênticas.',
  teach:'Escreva várias amostras das duas componentes e compare-as termo a termo. Valores coincidentes dão uma verificação direta do cálculo do aliasing.' },

{ id:'D7-17', module:'M7', type:'recon',
  stem:'Um sinal é amostrado com período $T=0.4$ ms e reconstruído com um filtro ideal de frequência de corte $\\omega_c=\\pi/T$. As únicas amostras não nulas são $x(0)=3$ e $x(T)=-2$.',
  parts:['Escreva $h_{LP}(t)$ em forma fechada, usando a convenção não normalizada da sinc, $\\operatorname{sinc}(\\theta)=\\sin\\theta/\\theta$.',
         'Escreva $x_r(t)$ como uma soma de dois núcleos deslocados.',
         'Calcule $x_r(T)$ diretamente pela fórmula e confirme que coincide com a amostra dada.',
         'Calcule $x_r(1.5T)$.'],
  sol:'<b>Dados.</b> Duas amostras não nulas de um sinal de banda limitada e a escolha de frequência de corte $\\omega_c=\\pi/T$.<br>'
     +'<b>Pedido.</b> O núcleo de interpolação e o sinal reconstruído em dois instantes.<br>'
     +'<b>Método.</b> Use a soma de interpolação, porque só as amostras dadas são não nulas. Com $\\omega_c=\\pi/T$, simplifique o núcleo $h_{LP}(t)=\\dfrac{T\\sin(\\omega_ct)}{\\pi t}$ e mantenha os dois termos não nulos em $x_r(t)=\\sum_nx(nT)\\,h_{LP}(t-nT)$.<br>'
     +'<b>Solução — parte (a).</b> $\\omega_c=\\pi/T$ dá $\\dfrac{T\\sin(\\pi t/T)}{\\pi t}=\\dfrac{\\sin(\\pi t/T)}{\\pi t/T}$, logo$$h_{LP}(t)=\\operatorname{sinc}\\!\\left(\\frac{\\pi t}{T}\\right).$$'
     +'<b>Solução — parte (b).</b>$$x_r(t)=3\\,h_{LP}(t)-2\\,h_{LP}(t-T).$$'
     +'<b>Solução — parte (c).</b> $h_{LP}(0)=\\operatorname{sinc}(0)=1$ e $h_{LP}(T)=\\operatorname{sinc}(\\pi)=\\dfrac{\\sin\\pi}{\\pi}=0$, logo$$x_r(T)=3\\,h_{LP}(T)-2\\,h_{LP}(0)=3(0)-2(1)=-2=x(T).$$'
     +'<b>Solução — parte (d).</b> $h_{LP}(1.5T)=\\operatorname{sinc}(1.5\\pi)=\\dfrac{-1}{1.5\\pi}=-\\dfrac{2}{3\\pi}$ e $h_{LP}(0.5T)=\\operatorname{sinc}(0.5\\pi)=\\dfrac{1}{0.5\\pi}=\\dfrac{2}{\\pi}$, logo$$x_r(1.5T)=3\\left(-\\frac{2}{3\\pi}\\right)-2\\left(\\frac{2}{\\pi}\\right)=-\\frac{2}{\\pi}-\\frac{4}{\\pi}=-\\frac{6}{\\pi}\\approx-1.910.$$'
     +'<b>Verificação.</b> A parte (c) é a própria propriedade geral do núcleo — $h_{LP}$ vale $1$ no seu próprio instante de amostragem e $0$ em todo outro múltiplo inteiro de $T$ — aplicada a um par específico de amostras, em vez de suposta. Que a conta de fato devolva o valor dado $-2$, e não outro número, é o teste independente de que a fórmula foi montada corretamente.',
  figSol:()=>{
    const a=P.Axes({w:1080,h:270,xr:[-1.6,3.6],yr:[-1.3,3.4],xlabel:'t/T',ylabel:'x_r(t)',
      pad:{l:60,r:28,t:32,b:38},xtarget:8,ytarget:4});
    a.curve(u=>3*sinc(PI*u),{color:C.slate,width:1.2,opacity:.55,n:2000});
    a.curve(u=>-2*sinc(PI*(u-1)),{color:C.slate,width:1.2,opacity:.55,n:2000});
    a.curve(u=>3*sinc(PI*u)-2*sinc(PI*(u-1)),{color:C.out,width:2.4,n:2000});
    a.point(0,3,{color:C.coral,r:4});
    a.point(1,-2,{color:C.coral,r:4});
    return a.svg();},
  err:'Calcular o núcleo no inteiro errado, por exemplo confundindo $\\operatorname{sinc}(\\pi)$ com $\\operatorname{sinc}(0)$ e obtendo $1$ em vez de $0$. O núcleo vale $1$ apenas no seu próprio instante de amostragem.',
  teach:'Tabele $h_{LP}(nT)$ em vários inteiros antes de formar $x_r(t)$. A tabela mostra quais termos de interpolação contribuem em cada instante de amostragem.' },

{ id:'D7-18', module:'M7', type:'recon',
  stem:'Um retentor de ordem zero tem período de amostragem $T=0.25$ ms.',
  parts:['Dê $H_0(j\\omega)$ em forma fechada.',
         'Calcule $H_0(0)$ e compare-o com o ganho do filtro de reconstrução ideal.',
         'Calcule $|H_0(j\\pi/T)|$ e dê-o como fração do ganho ideal.'],
  sol:'<b>Dados.</b> Um retentor de ordem zero, com resposta ao impulso $h_0(t)=1$ para $0\\le t<T$ e zero nos demais pontos.<br>'
     +'<b>Pedido.</b> A resposta em frequência e como ela se compara com um filtro ideal de ganho $T$.<br>'
     +'<b>Método.</b> Transforme diretamente a resposta retangular do retentor, porque seus limites de integração são finitos. Depois use um limite em $\\omega=0$ e calcule a magnitude em $\\omega=\\pi/T$.<br>'
     +'<b>Solução — parte (a).</b>$$H_0(j\\omega)=\\int_0^Te^{-j\\omega t}\\,\\d t=\\frac{1-e^{-j\\omega T}}{j\\omega}=e^{-j\\omega T/2}\\,\\frac{2\\sin(\\omega T/2)}{\\omega}.$$'
     +'<b>Solução — parte (b).</b> Quando $\\omega\\to0$, $\\sin(\\omega T/2)\\to\\omega T/2$, logo$$H_0(0)=\\lim_{\\omega\\to0}\\frac{2\\sin(\\omega T/2)}{\\omega}=T,$$exatamente o ganho de que o filtro de reconstrução ideal precisa.<br>'
     +'<b>Solução — parte (c).</b> Em $\\omega=\\pi/T$, $\\omega T/2=\\pi/2$ e $\\sin(\\pi/2)=1$, logo$$\\bigl|H_0(j\\pi/T)\\bigr|=\\left|\\frac{2\\sin(\\pi/2)}{\\pi/T}\\right|=\\frac{2T}{\\pi}=\\frac{2(2.5\\times10^{-4})}{\\pi}\\approx1.592\\times10^{-4},$$o que equivale a $\\dfrac{2T/\\pi}{T}=\\dfrac{2}{\\pi}\\approx63.7\\%$ do ganho ideal $T$.<br>'
     +'<b>Verificação.</b> A razão $2/\\pi$ em $\\omega=\\pi/T$ não depende de $T$ — é uma propriedade da forma de $H_0$, e não da taxa de amostragem —, logo repetir o cálculo com qualquer outro período dá os mesmos $63.7\\%$. Isso confirma, de forma independente, que a queda é uma característica do próprio retentor, e não um artefato do $T$ escolhido aqui.',
  figSol:()=>{const T=2.5e-4;
    const a=P.Axes({w:1080,h:270,xr:[-6000*PI,6000*PI],yr:[-0.00003,0.00032],xlabel:'\\omega\\;[\\text{rad/s}]',ylabel:'|H_0(j\\omega)|',
      pad:{l:78,r:28,t:32,b:38},xstep:2000*PI,
      xticksOverride:wTicks(-6000*PI,6000*PI,2000*PI),xtickfmt:piTick});
    a.curve(w=>Math.abs(w)<1e-6?T:Math.abs(2*Math.sin(w*T/2)/w),{color:C.h,n:2400});
    a.hline(T,{color:C.slate});
    a.point(PI/T,2*T/PI,{color:C.coral,r:4});
    a.point(-PI/T,2*T/PI,{color:C.coral,r:4});
    return a.svg();},
  err:'Tratar $H_0(0)$ como indefinido porque a forma fechada tem $\\omega$ no denominador, em vez de tomar o limite. O ganho na origem é exatamente $T$, e não um incômodo removível.',
  teach:'Escreva a aproximação para ângulos pequenos $\\sin x\\approx x$ em $\\omega=0$ antes de tomar o limite. Isso mostra como a singularidade removível dá o ganho enunciado.' },

{ id:'D7-19', module:'M7', type:'recon',
  stem:'O sinal $x(t)=\\cos(50\\pi t)+\\cos(140\\pi t)$ é amostrado em $f_s=100$ Hz e reconstruído com frequência de corte $\\omega_c=\\omega_s/2$.',
  parts:['Sem nenhum filtro antes do amostrador, dê o sinal reconstruído e o erro $e(t)=x(t)-x_r(t)$.',
         'Com um filtro passa-baixas de frequência de corte $\\omega_s/2$ colocado antes do amostrador, dê o sinal reconstruído e o erro.',
         'Calcule o erro quadrático médio no tempo nos dois casos e compare-os.'],
  figure:()=>P.blocks({w:900,h:180,items:[
    {t:'arrow',x1:20,y1:96,x2:120,y2:96},
    {t:'box',x:120,y:66,w:170,h:60,label:'H_{AA}(j\\omega)',tex:true,fs:16},
    {t:'arrow',x1:290,y1:96,x2:400,y2:96},
    {t:'box',x:400,y:66,w:140,h:60,label:'amostrador',fs:15},
    {t:'arrow',x1:540,y1:96,x2:650,y2:96},
    {t:'box',x:650,y:66,w:140,h:60,label:'H_r(j\\omega)',tex:true,fs:16},
    {t:'arrow',x1:790,y1:96,x2:880,y2:96},
    {t:'text',x:68,y:78,label:'x(t)',tex:true,fs:15,color:C.in},
    {t:'text',x:345,y:78,label:'\\tilde{x}(t)',tex:true,fs:15,color:C.h},
    {t:'text',x:595,y:78,label:'x_p(t)',tex:true,fs:15,color:C.mid},
    {t:'text',x:838,y:78,label:'x_r(t)',tex:true,fs:15,color:C.out}
  ]}),
  sol:'<b>Dados.</b> Um sinal com $\\omega_M=140\\pi$ rad/s, amostrado em $\\omega_s=200\\pi$ rad/s — abaixo da sua taxa de Nyquist de $280\\pi$ — e reconstruído com frequência de corte em $\\omega_s/2=100\\pi$.<br>'
     +'<b>Pedido.</b> A saída e o erro, com e sem um filtro antes do amostrador.<br>'
     +'<b>Método.</b> Acompanhe cada componente separadamente, porque o pré-filtro pode remover uma delas antes que ocorra o aliasing. Uma componente abaixo da frequência de corte permanece inalterada; sem o pré-filtro, uma componente com $\\omega_s/2<\\omega_0<\\omega_s$ sofre aliasing para $\\omega_s-\\omega_0$.<br>'
     +'<b>Solução — parte (a).</b> $50\\pi<100\\pi$ sobrevive inalterada. $140\\pi>100\\pi$ sofre aliasing para $200\\pi-140\\pi=60\\pi$. Logo$$x_r(t)=\\cos(50\\pi t)+\\cos(60\\pi t),\\qquad e(t)=\\cos(140\\pi t)-\\cos(60\\pi t).$$'
     +'<b>Solução — parte (b).</b> O filtro remove a componente de $140\\pi$ antes que o amostrador chegue a vê-la, deixando $\\tilde{x}(t)=\\cos(50\\pi t)$, cuja taxa de Nyquist, $100\\pi$, fica com folga abaixo desta taxa de amostragem. Logo$$x_r(t)=\\cos(50\\pi t),\\qquad e(t)=\\cos(140\\pi t).$$'
     +'<b>Solução — parte (c).</b> Cada cosseno tem valor quadrático médio $\\tfrac12$, e o termo cruzado de dois cossenos em frequências diferentes e não nulas tem média zero no tempo, logo$$\\overline{e^2}\\Big|_{\\text{sem filtro}}=\\tfrac12+\\tfrac12=1,\\qquad\\overline{e^2}\\Big|_{\\text{filtrado}}=\\tfrac12.$$Filtrar antes reduz à metade a potência do erro.<br>'
     +'<b>Verificação.</b> Os dois sinais de erro podem ser comparados diretamente em $t=0$: $e_{\\text{sem filtro}}(0)=1-1=0$, enquanto $e_{\\text{filtrado}}(0)=1$. Logo as duas curvas não são simplesmente cópias uma da outra em outra escala. A redução da parte (c) é uma afirmação sobre o tamanho médio delas, e não sobre coincidirem ponto a ponto, e só o cálculo quadrático médio capta isso corretamente.',
  figSol:()=>{
    const a=P.Axes({w:1080,h:260,xr:[-0.02,0.1],yr:[-2.3,2.3],xlabel:'t\\;[\\text{s}]',ylabel:'\\text{erro}\\;e(t)',
      pad:{l:60,r:28,t:30,b:38},xtarget:6,ytarget:3});
    a.curve(t=>Math.cos(140*PI*t)-Math.cos(60*PI*t),{color:C.err,width:2.2,n:2400});
    a.curve(t=>Math.cos(140*PI*t),{color:C.out,width:2.0,n:2400});
    a.note(0.095,2.02,'\\text{sem filtro}',{anchor:'end',color:C.err,fs:12,tex:true});
    a.note(0.095,-2.1,'\\text{filtrado antes}',{anchor:'end',color:C.out,fs:12,tex:true});
    return a.svg();},
  err:'Colocar o mesmo filtro depois do amostrador e esperar a mesma redução. Nesse ponto, as duas componentes já se somaram na frequência de aliasing, e nenhum filtro consegue separar uma soma de volta em suas duas parcelas.',
  teach:'Pergunte se um filtro posterior consegue separar duas contribuições já somadas numa mesma frequência. Não consegue, e é por isso que o filtro anti-aliasing deve vir primeiro.' },

{ id:'D7-20', module:'M7', type:'recon',
  stem:'Seja $$x(t)=5+3\\cos(1200\\pi t)+6\\sin(3600\\pi t),$$amostrado exatamente na sua própria taxa de Nyquist.',
  parts:['Dê $\\omega_M$ e confirme que $\\omega_s=2\\omega_M=7200\\pi$ rad/s, logo $T=1/3600$ s.',
         'Mostre diretamente pelas amostras que o termo $\\sin(3600\\pi t)$ não contribui com nada.',
         'Mostre o mesmo resultado no domínio da frequência, a partir dos pesos que a banda base e a cópia $k=1$ têm em $\\omega=3600\\pi$.',
         'Agora exige-se uma banda de guarda de $\\omega_g=400\\pi$ rad/s. Dê a nova taxa de amostragem mínima.'],
  sol:'<b>Dados.</b> Uma constante, um cosseno e um seno, amostrados exatamente na taxa de Nyquist do termo mais rápido.<br>'
     +'<b>Pedido.</b> O que acontece com o termo mais rápido nessa taxa, tanto pelas amostras quanto pelo espectro, e a taxa que uma banda de guarda passa a exigir.<br>'
     +'<b>Método.</b> Identifique $\\omega_M$ pela maior frequência presente; depois teste a fronteira diretamente, porque o intervalo admissível de frequências de corte $\\omega_M<\\omega_c<\\omega_s-\\omega_M$ é vazio na taxa de Nyquist. Calcule as amostras do seno em vez de supor que a igualdade é segura.<br>'
     +'<b>Solução — parte (a).</b> As frequências presentes são $0$, $1200\\pi$ e $3600\\pi$ rad/s, logo $\\omega_M=3600\\pi$ rad/s, e $\\omega_s=2\\times3600\\pi=7200\\pi$ rad/s dá $T=2\\pi/7200\\pi=1/3600$ s.<br>'
     +'<b>Solução — parte (b).</b> Nos instantes de amostragem,$$\\sin(3600\\pi\\,nT)=\\sin\\!\\left(3600\\pi\\cdot\\frac{n}{3600}\\right)=\\sin(\\pi n)=0\\quad\\text{para todo inteiro }n.$$Toda amostra do termo em seno é tomada num cruzamento por zero; o amostrador nunca o vê.<br>'
     +'<b>Solução — parte (c).</b> A transformada de $6\\sin(3600\\pi t)$ é $\\dfrac{6\\pi}{j}\\bigl[\\delta(\\omega-3600\\pi)-\\delta(\\omega+3600\\pi)\\bigr]$. Em $X_p(j\\omega)=\\tfrac1T\\sum_kX\\bigl(j(\\omega-k\\omega_s)\\bigr)$, em $\\omega=3600\\pi$, o termo $k=0$ contribui com $\\tfrac1T\\cdot\\tfrac{6\\pi}{j}$ e o termo $k=1$ contribui com $\\tfrac1T X\\bigl(j(3600\\pi-7200\\pi)\\bigr)=\\tfrac1T\\cdot\\left(-\\tfrac{6\\pi}{j}\\right)$, logo$$\\frac{6\\pi}{jT}-\\frac{6\\pi}{jT}=0.$$'
     +'<b>Solução — parte (d).</b>$$\\omega_s\\ge2\\omega_M+\\omega_g=7200\\pi+400\\pi=7600\\pi\\;\\text{rad/s}\\qquad(f_s\\ge3800\\;\\text{Hz}).$$'
     +'<b>Verificação.</b> As partes (b) e (c) chegam à mesma conclusão — o termo em seno se anula — por dois caminhos sem álgebra em comum. Um trabalha inteiramente no domínio do tempo, com um único seno calculado em inteiros; o outro trabalha inteiramente no domínio da frequência, com pesos de impulsos trazidos de uma cópia vizinha. O fato de concordarem confirma que nenhum dos dois contém um deslize isolado. Fazer $\\omega_g=0$ na parte (d) devolve exatamente a taxa da parte (a), como deve.',
  figSol:()=>{
    const a=P.Axes({w:1080,h:250,xr:[-4500*PI,4500*PI],yr:[-2.1,1.6],xlabel:'\\omega\\;[\\text{rad/s}]',ylabel:'\\text{termo em seno de }X_p(j\\omega)',
      pad:{l:78,r:28,t:30,b:38},yticksOverride:[],
      xticksOverride:[0],xtickfmt:v=>{const k=Math.round(v/PI); return k===0?'0':k+'π';}});
    a.impulse(3600*PI,1.1,{color:C.in,label:false});
    a.impulse(-3600*PI,-1.1,{color:C.in,label:false});
    a.impulse(3600*PI,-1.1,{color:C.mid,label:false});
    a.impulse(-3600*PI,1.1,{color:C.mid,label:false});
    a.note(3600*PI,-1.72,'3600\\pi',{anchor:'middle',color:C.muted,fs:12,tex:true});
    a.note(-3600*PI,-1.72,'-3600\\pi',{anchor:'middle',color:C.muted,fs:12,tex:true});
    return a.svg();},
  err:'Escrever $\\omega_s\\ge2\\omega_M+\\omega_g$, mas esquecer de reidentificar $\\omega_M$ como a frequência do termo em seno, já que $3600\\pi$ é a maior das duas frequências não nulas presentes, e não os $1200\\pi$ do termo em cosseno.',
  teach:'Liste e ordene todas as frequências de $x(t)$ antes de nomear $\\omega_M$. A maior frequência presente determina a condição.' },

/* ----------------------------------------------------------------------
   Full-length questions. Several signals under one statement, each
   needing its own spectrum before a rate can be quoted.
   ---------------------------------------------------------------------- */

{ id:'D7-21', module:'M7', type:'full', src:'Final Q4',
  stem:'Determine a taxa de amostragem de Nyquist de cada um dos sinais a seguir.',
  parts:['$y(t)=x(t)+x^{2}(t)$, em que $x(t)=\\cos(80\\pi t)+\\cos(160\\pi t)$.',
         '$y(t)=\\dfrac{\\sin(80\\pi t)}{\\pi t}\\left[1+e^{j200\\pi t}\\right]$.',
         '$y(t)=\\dfrac{\\sin(80\\pi t)}{\\pi t}*\\dfrac{\\sin(240\\pi t)}{\\pi t}$, em que $*$ é o operador de convolução.'],
  sol:'<b>Dados.</b> Três sinais construídos a partir dos mesmos poucos ingredientes, por elevação ao quadrado, modulação e convolução.<br>'
     +'<b>Pedido.</b> A taxa de Nyquist $\\omega_s=2\\omega_M$ de cada um.<br>'
     +'<b>Método.</b> Transforme cada operação, porque a largura de banda deve ser lida no espectro resultante. Elevar ao quadrado e multiplicar alargam a banda, enquanto a convolução no tempo multiplica os espectros e pode estreitá-la.<br>'
     +'<b>Solução — parte (a).</b> Expandindo o quadrado,$$x^{2}(t)=\\tfrac12\\left[1+\\cos(160\\pi t)\\right]+\\cos(240\\pi t)+\\cos(80\\pi t)+\\tfrac12\\left[1+\\cos(320\\pi t)\\right],$$logo $y$ contém as frequências $0$, $80\\pi$, $160\\pi$, $240\\pi$ e $320\\pi$. Portanto $\\omega_M=320\\pi$ e$$\\omega_s=2\\omega_M=640\\pi\\;\\text{rad/s}.$$'
     +'<b>Solução — parte (b).</b> A sinc dá um retângulo em $|\\omega|<80\\pi$. O fator $e^{j200\\pi t}$ acrescenta uma cópia desse retângulo deslocada para $120\\pi<\\omega<280\\pi$. O espectro vai, portanto, de $-80\\pi$ a $280\\pi$, logo $\\omega_M=280\\pi$ e$$\\omega_s=2\\omega_M=560\\pi\\;\\text{rad/s}.$$'
     +'<b>Solução — parte (c).</b> A convolução no tempo é multiplicação na frequência, logo o espectro é o produto de um retângulo em $|\\omega|<80\\pi$ por outro em $|\\omega|<240\\pi$: o mais estreito sobrevive. Então $\\omega_M=80\\pi$ e$$\\omega_s=2\\omega_M=160\\pi\\;\\text{rad/s}.$$'
     +'<b>Verificação.</b> As três partes vão em três direções diferentes, e esse é o objetivo da questão. Elevar ao quadrado dobrou a maior frequência, $160\\pi\\to320\\pi$; modular empurrou a banda para cima sem alargá-la, e a taxa subiu porque $\\omega_M$ é medido a partir da origem; convoluir manteve só a banda mais estreita, e a taxa necessária caiu abaixo do que qualquer um dos fatores exigiria sozinho. Um aluno que informa $560\\pi$ na parte (c) multiplicou as larguras de banda em vez dos espectros.',
  err:'Responder a parte (c) com a banda mais larga, $240\\pi$, tratando a convolução como se somasse suportes. A convolução no <em>tempo</em> multiplica os espectros, logo o suporte do resultado é a interseção dos dois, e não a soma; é a multiplicação no tempo que soma suportes.',
  teach:'Compare as partes (a) e (c). Um produto no tempo alarga o suporte espectral por convolução, enquanto uma convolução no tempo o estreita por multiplicação espectral.' },

{ id:'D7-22', module:'M7', type:'full', src:'Final Q4',
  stem:'Trace as transformadas de Fourier de cada um dos sinais dados abaixo e determine as frequências de amostragem de Nyquist (em rad/s) de cada um desses sinais.',
  parts:['$x(t)=\\dfrac{\\sin(30\\pi t)}{\\pi t}+\\cos(40\\pi t)$.',
         '$x(t)=\\cos(30\\pi t)\\cos(70\\pi t)$.',
         '$x(t)=\\dfrac{\\sin(30\\pi t)}{\\pi t}\\,\\dfrac{\\sin(60\\pi t)}{\\pi t}$.'],
  sol:'<b>Dados.</b> Uma sinc somada a um cosseno, um produto de dois cossenos e um produto de duas sincs.<br>'
     +'<b>Pedido.</b> Os espectros e as frequências de Nyquist.<br>'
     +'<b>Método.</b> Transforme cada sinal, porque as frequências escritas no domínio do tempo nem sempre são iguais à largura de banda final. Leia $\\omega_M$ em cada resultado e depois aplique a regra da taxa de Nyquist.<br>'
     +'<b>Solução — parte (a).</b> A sinc dá um retângulo de altura $1$ em $|\\omega|<30\\pi$; o cosseno dá impulsos de peso $\\pi$ em $\\omega=\\pm40\\pi$. Os impulsos ficam fora do retângulo, logo$$\\omega_M=40\\pi,\\qquad\\omega_s=80\\pi\\;\\text{rad/s}.$$'
     +'<b>Solução — parte (b).</b> Use a identidade de produto em soma:$$\\cos(30\\pi t)\\cos(70\\pi t)=\\tfrac12\\cos(100\\pi t)+\\tfrac12\\cos(40\\pi t),$$o que dá impulsos em $\\pm40\\pi$ e $\\pm100\\pi$. Logo$$\\omega_M=100\\pi,\\qquad\\omega_s=200\\pi\\;\\text{rad/s}.$$'
     +'<b>Solução — parte (c).</b> Um produto no tempo é uma convolução na frequência, logo os dois retângulos se convoluem num trapézio. Seu suporte é a soma das duas meias larguras:$$30\\pi+60\\pi=90\\pi,$$com patamar em $|\\omega|<30\\pi$. Portanto$$\\omega_M=90\\pi,\\qquad\\omega_s=180\\pi\\;\\text{rad/s}.$$'
     +'<b>Verificação.</b> Em (b), as duas frequências de saída são a soma e a diferença das duas de entrada, $70\\pi\\pm30\\pi$, e é a maior delas que fixa a taxa — não $70\\pi$, que é a maior frequência escrita. Em (c), a altura do trapézio é $2\\min(30\\pi,60\\pi)/(2\\pi)$, mas aqui só a largura importa. Comparar (c) com a parte (c) da questão anterior torna a regra concreta: um produto de sincs alarga, uma convolução de sincs estreita.',
  figSol:()=>pair(
    (()=>{const a=P.Axes({w:520,h:250,xr:[-130,130],yr:[-0.5,4],xlabel:'\\omega\\;(\\text{rad/s})',xtickfmt:v=>P.piTick(v*PI),ylabel:'X(j\\omega)\\;\\text{de (a)}',
      pad:{l:60,r:26,t:28,b:38},xstep:50,ystep:1});
      a.poly([[-130,0],[-30,0],[-30,1],[30,1],[30,0],[130,0]],{color:C.in});
      a.impulse(-40,3,{color:C.mid}); a.impulse(40,3,{color:C.mid});
      return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:250,xr:[-130,130],yr:[-0.15,1.35],xlabel:'\\omega\\;(\\text{rad/s})',xtickfmt:v=>P.piTick(v*PI),ylabel:'X(j\\omega)\\;\\text{de (c)}',
      pad:{l:60,r:26,t:28,b:38},xstep:50,ystep:0.5});
      a.poly([[-130,0],[-90,0],[-30,1],[30,1],[90,0],[130,0]],{color:C.out});
      return a.svg();})()),
  err:'Citar $\\omega_M=70\\pi$ na parte (b) a partir da maior das duas frequências escritas. Nem $30\\pi$ nem $70\\pi$ estão presentes no produto: a identidade as substitui pela soma e pela diferença delas, e só a soma fixa a taxa.',
  teach:'Desenhe o espectro da parte (b) antes de enunciar a taxa. Os impulsos em $40\\pi$ e $100\\pi$, sem nenhum em $30\\pi$ ou $70\\pi$, identificam as frequências criadas pelo produto.' },

{ id:'D7-23', module:'M7', type:'full', src:'Final Q4',
  stem:'Trace as transformadas de Fourier de cada um dos sinais dados abaixo e determine as frequências de amostragem de Nyquist (em rad/s) de cada um desses sinais, considerando uma banda de guarda de $\\omega_g=80\\pi$ rad/s.',
  parts:['$x(t)=\\dfrac{\\sin(120\\pi t)}{\\pi t}+\\dfrac{\\sin(240\\pi t)}{\\pi t}$.',
         '$h(t)=x(t)\\cos(160\\pi t)$.',
         '$y(t)=x(t)*h(t)$, em que $*$ é o operador de convolução.'],
  sol:'<b>Dados.</b> Uma soma de duas sincs, sua versão modulada e a convolução das duas.<br>'
     +'<b>Pedido.</b> Os três espectros e a frequência de amostragem de cada um, com banda de guarda.<br>'
     +'<b>Método.</b> Determine $\\omega_M$ para cada operação, porque a exigência de banda de guarda $\\omega_s\\ge2\\omega_M+\\omega_g$ usa a largura de banda da saída, e não a da entrada.<br>'
     +'<b>Solução — parte (a).</b> As duas sincs dão retângulos de altura $1$ em $|\\omega|<120\\pi$ e em $|\\omega|<240\\pi$. Somando, $X=2$ em $|\\omega|<120\\pi$ e $X=1$ em $120\\pi<|\\omega|<240\\pi$. Logo $\\omega_M=240\\pi$ e$$\\omega_s\\ge2(240\\pi)+80\\pi=560\\pi\\;\\text{rad/s}.$$'
     +'<b>Solução — parte (b).</b> A modulação cria duas cópias de $X$ com metade da altura, centradas em $\\pm160\\pi$:$$H(j\\omega)=\\tfrac12X(j(\\omega-160\\pi))+\\tfrac12X(j(\\omega+160\\pi)).$$A cópia superior chega a $160\\pi+240\\pi=400\\pi$, logo $\\omega_M=400\\pi$ e$$\\omega_s\\ge2(400\\pi)+80\\pi=880\\pi\\;\\text{rad/s}.$$'
     +'<b>Solução — parte (c).</b> A convolução no tempo multiplica os espectros, $Y=XH$. O fator $X$ é zero além de $240\\pi$, logo o que $H$ faz acima disso é irrelevante, e $\\omega_M=240\\pi$. Então$$\\omega_s\\ge2(240\\pi)+80\\pi=560\\pi\\;\\text{rad/s},$$o mesmo da parte (a).<br>'
     +'<b>Verificação.</b> A parte (c) não pode exceder a parte (a): multiplicar dois espectros só pode encolher o suporte, nunca aumentá-lo, logo a taxa de $y$ não pode ser maior que a de $x$. Aqui ela sai igual porque $H$ é não nulo em todo $|\\omega|<240\\pi$ — as duas cópias cobrem todo o $X$. Se a portadora fosse mais alta, $H$ se anularia perto da origem e a resposta de (c) seria menor.',
  figSol:()=>pair(
    (()=>{const a=P.Axes({w:520,h:250,xr:[-300,300],yr:[-0.3,2.6],xlabel:'\\omega\\;(\\text{rad/s})',xtickfmt:v=>P.piTick(v*PI),ylabel:'X(j\\omega)',
      pad:{l:60,r:26,t:28,b:38},xstep:100,ystep:1});
      a.poly([[-300,0],[-240,0],[-240,1],[-120,1],[-120,2],[120,2],[120,1],[240,1],[240,0],[300,0]],{color:C.in});
      return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:250,xr:[-460,460],yr:[-0.2,1.6],xlabel:'\\omega\\;(\\text{rad/s})',xtickfmt:v=>P.piTick(v*PI),ylabel:'H(j\\omega)',
      pad:{l:60,r:26,t:28,b:38},xstep:200,ystep:0.5});
      const seg=c=>[[c-240,0],[c-240,0.5],[c-120,0.5],[c-120,1],[c+120,1],[c+120,0.5],[c+240,0.5],[c+240,0]];
      a.poly([[-460,0]].concat(seg(-160)).concat(seg(160)).concat([[460,0]]),{color:C.mid});
      return a.svg();})()),
  err:'Somar a banda de guarda uma só vez para a questão inteira, em vez de a cada parte separadamente, ou somar $\\omega_g$ a $\\omega_M$ antes de dobrar. A exigência é $2\\omega_M+\\omega_g$, e não $2(\\omega_M+\\omega_g)$, e a diferença aqui é de $80\\pi$ contra $160\\pi$.',
  teach:'Antes de calcular a parte (c), pergunte se a convolução no tempo pode exigir uma banda mais larga que as das duas entradas. A multiplicação espectral mantém só o suporte comum, logo não pode.' },

{ id:'D7-24', module:'M7', type:'full', src:'Final Q4',
  stem:'Um sinal $x(t)=3\\cos(200\\pi t)+2\\sin(500\\pi t)$ é amostrado em $f_s=400$ Hz.',
  parts:['Determine a taxa de Nyquist de $x(t)$ em hertz.',
         'Diga quais componentes sofrem aliasing em $f_s=400$ Hz e dê a frequência aparente de cada uma.',
         'Escreva o sinal de tempo contínuo do qual as amostras parecem ter vindo.'],
  sol:'<b>Dados.</b> Duas senoides, em $100$ Hz e $250$ Hz, amostradas em $400$ Hz.<br>'
     +'<b>Pedido.</b> A taxa de Nyquist, quais componentes sofrem aliasing e o sinal que as amostras imitam.<br>'
     +'<b>Método.</b> Converta todas as frequências para hertz, para compará-las com a taxa na mesma unidade. Uma componente abaixo de $f_s/2$ permanece inalterada; uma acima dobra para $|f-f_s|$.<br>'
     +'<b>Solução — parte (a).</b> As frequências são $\\dfrac{200\\pi}{2\\pi}=100$ Hz e $\\dfrac{500\\pi}{2\\pi}=250$ Hz, logo $f_M=250$ Hz e a taxa de Nyquist é$$f_s>2f_M=500\\;\\text{Hz}.$$Amostrar em $400$ Hz fica abaixo disso, logo espera-se aliasing.<br>'
     +'<b>Solução — parte (b).</b> A frequência de dobramento é $f_s/2=200$ Hz. A componente de $100$ Hz está abaixo dela e não é afetada. A componente de $250$ Hz está acima dela e dobra para$$|250-400|=150\\;\\text{Hz}.$$'
     +'<b>Solução — parte (c).</b> O dobramento também inverte o sinal algébrico de um seno, porque $\\sin\\left(2\\pi(f-f_s)t\\right)$ calculado em $t=n/f_s$ é igual a $-\\sin(2\\pi ft)$ nesses instantes quando $f>f_s/2$ dessa forma. Logo as amostras são indistinguíveis das de$$x_a(t)=3\\cos(200\\pi t)-2\\sin(300\\pi t).$$'
     +'<b>Verificação.</b> Teste uma amostra. Em $n=1$, $t=\\tfrac{1}{400}$: o original dá $3\\cos\\!\\left(\\tfrac{\\pi}{2}\\right)+2\\sin\\!\\left(\\tfrac{5\\pi}{4}\\right)=0-\\sqrt2$, e o sinal aparente dá $3\\cos\\!\\left(\\tfrac{\\pi}{2}\\right)-2\\sin\\!\\left(\\tfrac{3\\pi}{4}\\right)=0-\\sqrt2$. Os dois concordam, como devem em todo instante de amostragem, e discordam em todos os pontos entre eles.',
  err:'Informar a frequência aparente como $250-200=50$ Hz, dobrando em torno de $f_s/2$ em vez de em torno de $f_s$. A imagem de $f$ fica em $f-f_s$, logo uma componente em $250$ Hz aparece em $-150$ Hz, isto é, em $150$ Hz com troca de sinal algébrico, e não em $50$ Hz.',
  teach:'Use a igualdade dos valores das amostras como verificação direta. Sinais de tempo contínuo com aliasing concordam em todo instante de amostragem, embora difiram entre as amostras.' },

{ id:'D7-25', module:'M7', type:'full', src:'Final Q4',
  stem:'Um sinal de banda limitada tem $X(j\\omega)=0$ para $|\\omega|>1000\\pi$ e é amostrado com um trem de impulsos de período $T=\\tfrac{1}{1500}$ s.',
  parts:['Dê a frequência de amostragem $\\omega_s$ e diga se a condição de Nyquist é satisfeita.',
         'Descreva o espectro do sinal amostrado $x_p(t)$ e a largura do intervalo entre as cópias.',
         'Dê um filtro de reconstrução ideal que recupere $x(t)$ exatamente, com seu ganho e uma frequência de corte válida.'],
  sol:'<b>Dados.</b> Um sinal de banda limitada a $1000\\pi$ rad/s, amostrado a $1500$ amostras por segundo.<br>'
     +'<b>Pedido.</b> A frequência de amostragem, o espectro após a amostragem e um filtro de reconstrução.<br>'
     +'<b>Método.</b> Use a fórmula do espectro amostrado, porque a questão pede tanto as posições quanto as alturas das cópias. A amostragem coloca cópias nos múltiplos de $\\omega_s$ e as multiplica por $1/T$; depois use a condição de Nyquist para testar se elas continuam separadas.<br>'
     +'<b>Solução — parte (a).</b>$$\\omega_s=\\frac{2\\pi}{T}=2\\pi\\cdot1500=3000\\pi\\;\\text{rad/s}.$$A condição de Nyquist exige $\\omega_s>2\\omega_M=2000\\pi$, e $3000\\pi>2000\\pi$, logo ela é satisfeita.<br>'
     +'<b>Solução — parte (b).</b>$$X_p(j\\omega)=\\frac{1}{T}\\sum_{k=-\\infty}^{\\infty}X\\!\\left(j(\\omega-k\\omega_s)\\right)=1500\\sum_{k}X\\!\\left(j(\\omega-3000\\pi k)\\right),$$cópias de $X$ espaçadas de $3000\\pi$, cada uma multiplicada por $1500$. A cópia na origem termina em $1000\\pi$ e a seguinte começa em $3000\\pi-1000\\pi=2000\\pi$, logo o intervalo entre elas é$$2000\\pi-1000\\pi=1000\\pi\\;\\text{rad/s}.$$'
     +'<b>Solução — parte (c).</b> O filtro deve manter a cópia na origem e rejeitar as outras, logo sua frequência de corte $\\omega_c$ pode estar em qualquer ponto de $1000\\pi<\\omega_c<2000\\pi$. Seu ganho deve desfazer o fator $\\tfrac1T$, logo é $T$:$$H(j\\omega)=\\begin{cases}T=\\tfrac{1}{1500},&|\\omega|<\\omega_c\\\\0,&\\text{caso contrário,}\\end{cases}$$e o ponto médio $\\omega_c=1500\\pi$ é a escolha usual, pois deixa a maior margem dos dois lados.<br>'
     +'<b>Verificação.</b> O intervalo de $1000\\pi$ é exatamente $\\omega_s-2\\omega_M=3000\\pi-2000\\pi$, como deve ser, e é positivo justamente porque a condição de Nyquist vale. Amostrar em $2000\\pi$ fecharia o intervalo, deixando as cópias se tocando e forçando $\\omega_c$ a um único valor.',
  err:'Dar o ganho de reconstrução como $1/T$. A etapa de amostragem multiplicou o espectro por $1/T$, logo o filtro tem de multiplicar por $T$ para restaurá-lo; usar $1/T$ deixa o sinal recuperado grande demais por um fator $T^{2}$.',
  teach:'Enuncie os valores permitidos de $\\omega_c$ como um intervalo. As bordas das cópias determinam esse intervalo, e $\\omega_s/2$ é só uma escolha possível num caso simétrico.' },

{ id:'D7-26', module:'M7', type:'full', src:'Final Q4',
  stem:'Um canal de áudio é amostrado em $f_s=8$ kHz sem filtro anti-aliasing. Quatro tons puros são aplicados, um de cada vez: $3$ kHz, $5$ kHz, $9$ kHz e $12$ kHz.',
  parts:['Dê a frequência de dobramento e diga quais tons são amostrados corretamente.',
         'Dê a frequência aparente de cada tom após a amostragem.',
         'Dois dos quatro tons tornam-se indistinguíveis. Identifique-os e diga que filtro, colocado onde, teria evitado isso.'],
  sol:'<b>Dados.</b> Um amostrador em $8$ kHz e quatro tons de entrada.<br>'
     +'<b>Pedido.</b> Quais tons sofrem aliasing, onde cada um cai e como evitar a colisão.<br>'
     +'<b>Método.</b> Dobre cada frequência para $0\\le f\\le f_s/2$, porque só esse intervalo contém frequências amostradas distintas. Subtraia o múltiplo de $f_s$ mais próximo e tome o módulo.<br>'
     +'<b>Solução — parte (a).</b> A frequência de dobramento é $f_s/2=4$ kHz. Só o tom de $3$ kHz fica abaixo dela, logo só ele é amostrado corretamente.<br>'
     +'<b>Solução — parte (b).</b> Dobrando cada um, por vez:$$3\\;\\text{kHz}\\to3\\;\\text{kHz},$$$$5\\;\\text{kHz}\\to|5-8|=3\\;\\text{kHz},$$$$9\\;\\text{kHz}\\to|9-8|=1\\;\\text{kHz},$$$$12\\;\\text{kHz}\\to|12-8|=4\\;\\text{kHz}.$$'
     +'<b>Solução — parte (c).</b> Os tons de $3$ kHz e $5$ kHz aparecem ambos em $3$ kHz, e nenhum processamento após o amostrador consegue separá-los: suas amostras são sequências idênticas. A solução é um filtro passa-baixas anti-aliasing com frequência de corte em $4$ kHz ou abaixo, colocado <em>antes</em> do amostrador, que remove o tom de $5$ kHz e deixa intacto o de $3$ kHz.<br>'
     +'<b>Verificação.</b> Cada valor dobrado é no máximo $4$ kHz, como deve ser. O padrão $3,3,1,4$ mostra a reflexão característica: frequências acima de $4$ kHz são levadas de volta para baixo, e $12$ kHz, que está $8$ kHz acima de $4$, cai exatamente na frequência de dobramento. Um tom de $8$ kHz seria levado a $0$ — uma senoide amostrada uma vez por ciclo parece uma constante.',
  err:'Colocar o filtro anti-aliasing depois do amostrador. Uma vez que dois tons produziram a mesma sequência de números, nenhum filtro consegue distingui-los; o filtro tem de remover a componente indesejada enquanto ela ainda é um sinal de tempo contínuo.',
  teach:'Pergunte o que produz um tom de exatamente $8$ kHz. Suas amostras são constantes, o que mostra diretamente por que a igualdade não garante a recuperação.' },

{ id:'D7-27', module:'M7', type:'full', src:'Final Q4',
  stem:'Determine a taxa de amostragem de Nyquist de cada um dos sinais a seguir.',
  parts:['$y(t)=\\cos^{2}(300\\pi t)$.',
         '$y(t)=\\dfrac{\\sin(100\\pi t)}{\\pi t}\\cos(400\\pi t)$.',
         '$y(t)=\\left[\\dfrac{\\sin(150\\pi t)}{\\pi t}\\right]^{2}$.'],
  sol:'<b>Dados.</b> Um cosseno ao quadrado, uma sinc modulada e uma sinc ao quadrado.<br>'
     +'<b>Pedido.</b> A taxa de Nyquist de cada um.<br>'
     +'<b>Método.</b> Aplique a propriedade que corresponde a cada operação, porque a elevação ao quadrado e a modulação alteram o suporte de modos diferentes. Elevar ao quadrado dobra a banda; a modulação a desloca sem mudar sua largura, mas pode aumentar $\\omega_M$.<br>'
     +'<b>Solução — parte (a).</b>$$\\cos^{2}(300\\pi t)=\\tfrac12+\\tfrac12\\cos(600\\pi t),$$logo as frequências presentes são $0$ e $600\\pi$. Então $\\omega_M=600\\pi$ e$$\\omega_s=1200\\pi\\;\\text{rad/s}.$$'
     +'<b>Solução — parte (b).</b> A sinc dá um retângulo em $|\\omega|<100\\pi$; multiplicar por $\\cos(400\\pi t)$ cria duas cópias com metade da altura, centradas em $\\pm400\\pi$, logo o espectro ocupa $300\\pi<|\\omega|<500\\pi$. Então $\\omega_M=500\\pi$ e$$\\omega_s=1000\\pi\\;\\text{rad/s}.$$'
     +'<b>Solução — parte (c).</b> Elevar ao quadrado no tempo convolui o espectro consigo mesmo, logo o retângulo em $|\\omega|<150\\pi$ vira um triângulo em $|\\omega|<300\\pi$. Então $\\omega_M=300\\pi$ e$$\\omega_s=600\\pi\\;\\text{rad/s}.$$'
     +'<b>Verificação.</b> Cada parte dobra ou desloca de um modo que se enuncia em uma linha. Em (a), o quadrado de um único cosseno tem o dobro da sua frequência e uma constante, logo a taxa dobra. Em (c), o quadrado de uma sinc tem o dobro da sua largura de banda, logo a taxa dobra de novo. Em (b), nada foi elevado ao quadrado e a banda não se alargou — ela se moveu, e a taxa subiu porque $\\omega_M$ é medido a partir da origem, e não através da banda. Essa última distinção é o motivo pelo qual um sinal passa-faixa pode às vezes ser amostrado muito abaixo da sua taxa de Nyquist, um caso que este curso não aprofunda.',
  err:'Responder a parte (a) com $600\\pi$, tratando $300\\pi$ como a maior frequência e dobrando-a. A elevação ao quadrado já dobrou a frequência para $600\\pi$; a taxa de Nyquist dobra isso de novo.',
  teach:'As partes (a) e (c) aplicam a mesma operação de elevação ao quadrado. Enuncie uma vez que elevar ao quadrado dobra essas larguras de banda e depois aplique a regra aos dois sinais.' },

{ id:'D7-28', module:'M7', type:'full', src:'Final Q4',
  stem:'Um sinal $x(t)$ é de banda limitada a $|\\omega|<600\\pi$ e é amostrado em $\\omega_s=2000\\pi$ rad/s, gerando a sequência $x[n]=x(nT)$. Em seguida, uma amostra em cada duas é descartada, gerando $v[n]=x[2n]$.',
  parts:['Dê a taxa de amostragem efetiva após o descarte das amostras.',
         'Diga se $x(t)$ ainda pode ser recuperado de $v[n]$, justificando.',
         'Dê a maior largura de banda que um sinal poderia ter e ainda sobreviver ao mesmo tratamento.'],
  sol:'<b>Dados.</b> Um sinal amostrado com folga acima da sua taxa de Nyquist e depois dizimado por dois.<br>'
     +'<b>Pedido.</b> A nova taxa, se a recuperação sobrevive a ela e a largura de banda limite.<br>'
     +'<b>Método.</b> Trate a dizimação como uma nova operação de amostragem, porque descartar uma amostra em cada duas reduz a taxa à metade. Teste a nova taxa contra a largura de banda do sinal, que não muda.<br>'
     +'<b>Solução — parte (a).</b> Manter uma amostra em cada duas dobra o espaçamento, logo$$\\omega_s^{\\prime}=\\frac{\\omega_s}{2}=1000\\pi\\;\\text{rad/s}.$$'
     +'<b>Solução — parte (b).</b> <b>Não.</b> A condição a testar é $\\omega_s^{\\prime}>2\\omega_M$, isto é, $1000\\pi>1200\\pi$, e ela falha. Após a dizimação, a taxa fica abaixo da taxa de Nyquist de $1200\\pi$, logo as cópias espectrais se sobrepõem e $x(t)$ não pode ser recuperado de $v[n]$. A amostragem original era adequada; a dizimação destruiu isso.<br>'
     +'<b>Solução — parte (c).</b> A recuperação após a dizimação exige $1000\\pi>2\\omega_M$, logo$$\\omega_M<500\\pi\\;\\text{rad/s}.$$Um sinal de banda limitada a qualquer valor abaixo de $500\\pi$ sobrevive; este, com $600\\pi$, não.<br>'
     +'<b>Verificação.</b> Os números são coerentes nos dois sentidos. A taxa original, $2000\\pi$, excede $2\\omega_M=1200\\pi$ com $800\\pi$ de folga, e é por isso que a primeira amostragem era segura. Reduzir à metade deixa $1000\\pi$, $200\\pi$ abaixo de $1200\\pi$, que é exatamente quanto aliasing as cópias sofrem agora. Para torná-la segura, mantenha a taxa original ou filtre $x(t)$ até $500\\pi$ antes de descartar amostras.',
  err:'Concluir que a dizimação é inofensiva porque a amostragem original satisfazia a condição de Nyquist. A condição tem de ser testada de novo contra a nova taxa: descartar amostras é, em si, uma operação de amostragem, e pode causar aliasing numa sequência que antes estava limpa.',
  teach:'Escreva e avalie a condição de Nyquist após a dizimação. Uma taxa que bastava antes da remoção de amostras pode não bastar depois.' },

{ id:'D7-29', module:'M7', type:'full', src:'Final Q4',
  stem:'Determine a taxa de amostragem de Nyquist de cada um dos sinais a seguir, com $\\omega_g=0$ (não se exige banda de guarda).',
  parts:['$y(t)=x_1(t)x_2(t)$, em que $x_1$ é de banda limitada a $200\\pi$ e $x_2$ a $500\\pi$.',
         '$y(t)=x_1(t)+x_2(t)$, com os mesmos dois sinais.',
         '$y(t)=x_1(t)*x_2(t)$, com os mesmos dois sinais.'],
  sol:'<b>Dados.</b> Dois sinais de banda limitada combinados de três modos.<br>'
     +'<b>Pedido.</b> A taxa de Nyquist de cada combinação.<br>'
     +'<b>Método.</b> Classifique cada operação no domínio do tempo antes de calcular a taxa. Um produto convolui os espectros e soma as larguras de banda; uma soma toma o maior suporte; uma convolução no tempo multiplica os espectros e toma a interseção deles.<br>'
     +'<b>Solução — parte (a).</b> Convoluir os dois espectros dá um suporte que vai até $200\\pi+500\\pi=700\\pi$, logo$$\\omega_M=700\\pi,\\qquad\\omega_s=1400\\pi\\;\\text{rad/s}.$$'
     +'<b>Solução — parte (b).</b> A soma mantém o espectro que for mais longe, logo $\\omega_M=500\\pi$ e$$\\omega_s=1000\\pi\\;\\text{rad/s}.$$'
     +'<b>Solução — parte (c).</b> A convolução no tempo multiplica os espectros, e o produto é zero onde qualquer um dos fatores for. Logo $\\omega_M=200\\pi$ e$$\\omega_s=400\\pi\\;\\text{rad/s}.$$'
     +'<b>Verificação.</b> As três respostas se ordenam como devem: o produto exige a maior taxa, a soma uma intermediária, a convolução a menor. Em cada caso, $\\omega_M$ pode ser escrito sem saber nada dos dois sinais além das larguras de banda — soma, máximo e mínimo, respectivamente. É isso que faz disto uma regra, e não um cálculo.',
  err:'Usar a mesma regra para o produto e a convolução porque ambos se escrevem com dois sinais e um operador. São operações opostas: uma soma as larguras de banda, a outra as intersecta, e confundi-las muda a resposta aqui por um fator de três e meio.',
  teach:'Escreva as regras de suporte de um produto, de uma soma e de uma convolução no tempo antes de resolver. Depois compare cada resultado com a regra correspondente.' },

{ id:'D7-30', module:'M7', type:'full', src:'Final Q4',
  stem:'Um sinal $x(t)=\\dfrac{\\sin(400\\pi t)}{\\pi t}$ é amostrado em $\\omega_s=1000\\pi$ rad/s, e as amostras passam por um filtro de reconstrução ideal de ganho $T$ e frequência de corte $\\omega_c=500\\pi$.',
  parts:['Dê $X(j\\omega)$ e a taxa de Nyquist de $x(t)$.',
         'Descreva o espectro após a amostragem e diga se as cópias se sobrepõem.',
         'Dê a saída do filtro de reconstrução e repita as três partes para $\\omega_s=600\\pi$.'],
  sol:'<b>Dados.</b> Um sinal passa-baixas ideal, amostrado primeiro acima e depois abaixo da sua taxa de Nyquist.<br>'
     +'<b>Pedido.</b> O espectro em cada etapa e o que o filtro devolve nos dois casos.<br>'
     +'<b>Método.</b> Desenhe os suportes espectrais, porque a sobreposição determina se um filtro de reconstrução consegue isolar a banda base. Coloque as cópias nos múltiplos de $\\omega_s$ e depois examine suas interseções com a banda de passagem do filtro.<br>'
     +'<b>Solução — parte (a).</b> A sinc dá$$X(j\\omega)=\\begin{cases}1,&|\\omega|<400\\pi\\\\0,&\\text{caso contrário,}\\end{cases}$$logo $\\omega_M=400\\pi$ e a taxa de Nyquist é $800\\pi$ rad/s.<br>'
     +'<b>Solução — parte (b).</b> Em $\\omega_s=1000\\pi>800\\pi$ a condição vale. As cópias ficam em $0,\\pm1000\\pi,\\dots$, cada uma com largura $800\\pi$, e o intervalo entre vizinhas é $1000\\pi-800\\pi=200\\pi$. Elas não se sobrepõem.<br>'
     +'<b>Solução — parte (c).</b> Com $\\omega_c=500\\pi$, o filtro mantém exatamente a cópia na origem — a frequência de corte fica dentro do intervalo, pois $400\\pi<500\\pi<600\\pi$ — e seu ganho $T$ desfaz o fator $\\tfrac1T$. A saída é exatamente $x(t)$.<br>'
     +'Em $\\omega_s=600\\pi$, porém, $600\\pi<800\\pi$ e a condição falha. Cópias vizinhas, com centros afastados de $600\\pi$ e largura $800\\pi$, se sobrepõem em $200\\pi<|\\omega|<400\\pi$, onde o espectro soma $2$ em vez de $1$. O filtro não consegue separar a parte sobreposta, e sua saída é um sinal cujo espectro é $1$ em $|\\omega|<200\\pi$ e $2$ em $200\\pi<|\\omega|<400\\pi$ — não é $x(t)$, e nenhuma escolha de $\\omega_c$ corrige isso.<br>'
     +'<b>Verificação.</b> A largura da sobreposição no segundo caso é $2\\omega_M-\\omega_s=800\\pi-600\\pi=200\\pi$, o que coincide com o intervalo encontrado. No primeiro caso, a mesma expressão é negativa, $800\\pi-1000\\pi=-200\\pi$, e seu módulo é o intervalo — uma só fórmula cobre os dois casos, e o sinal algébrico diz qual situação se aplica.',
  figSol:()=>pair(
    (()=>{const a=P.Axes({w:520,h:250,xr:[-1400,1400],yr:[-0.2,1.5],xlabel:'\\omega\\;(\\text{rad/s})',xtickfmt:v=>P.piTick(v*PI),ylabel:'X_p(j\\omega)\\;\\text{em}\\;1000\\pi',
      pad:{l:70,r:26,t:28,b:38},xstep:500,ystep:0.5});
      const box=c=>[[c-400,0],[c-400,1],[c+400,1],[c+400,0]];
      a.poly([[-1400,0]].concat(box(-1000)).concat(box(0)).concat(box(1000)).concat([[1400,0]]),{color:C.in});
      return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:250,xr:[-1000,1000],yr:[-0.3,2.6],xlabel:'\\omega\\;(\\text{rad/s})',xtickfmt:v=>P.piTick(v*PI),ylabel:'X_p(j\\omega)\\;\\text{em}\\;600\\pi',
      pad:{l:70,r:26,t:28,b:38},xstep:400,ystep:1});
      a.curve(w=>{let s=0; for(let k=-3;k<=3;k++) if(Math.abs(w-600*k)<400) s+=1; return s;},{color:C.err});
      return a.svg();})()),
  err:'Escolher $\\omega_c$ para corrigir o segundo caso. Depois que as cópias se sobrepuseram, a soma na banda sobreposta é uma única função, sem registro de qual cópia contribuiu com o quê; um filtro seleciona bandas, e aqui não há banda que contenha só o original.',
  teach:'Use a grandeza com sinal algébrico $2\\omega_M-\\omega_s$. Um valor negativo dá uma banda de guarda; um valor positivo dá a largura da sobreposição e mostra que nenhuma frequência de corte de reconstrução consegue isolar o original.' }

]);

/* The practice questions sit at the end of the module. */
window.DRILL_M7 = [

{ id:'m7-drill', module:'M7', nav:'Módulo 7 · exercícios',
  title:'Módulo 7 — exercícios', src:'pp. 80–88',
  objective:'Trinta questões abertas com soluções detalhadas, na forma em que são cobradas.',
  keywords:'exercicios modulo 7 taxa de nyquist amostragem aliasing largura de banda banda de guarda reconstrucao retentor de ordem zero',
  steps:0, blocks:[
  {t:'eyebrow', text:'Módulo 7 · Exercícios D7-01 … D7-30', src:'pp. 80–88'},
  {t:'title', text:'Exercícios'},
  {t:'small', html:'Resolva cada questão no papel antes de abrir a solução. Dê $\\omega_M$ antes da taxa, sempre, para que o fator dois fique visível, e indique as unidades — uma taxa em rad/s e uma taxa em hertz diferem por $2\\pi$. A convenção de sinc usada em todo o módulo é a não normalizada, $\\operatorname{sinc}(\\theta)=\\sin\\theta/\\theta$.'},
  {t:'rule', short:true},
  {t:'drill', module:'M7'}
]}

];
})();
