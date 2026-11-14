/* ==========================================================================
   Practice questions — Module 2.
   The module closes with a pager of thirty open-ended questions. The worked
   solution of every question is hidden until the reader
   asks for it, so a first pass shows the target and not the answer.
   ========================================================================== */
(function(){
const P = PLOT, C = P.COL;

/* ======================================================================
   MODULE 2 — Systems and Their Properties
   ====================================================================== */

CONTENT.DRILL = CONTENT.DRILL.concat([

{ id:'D2-01', module:'M2', type:'p-nonlin', src:'MT1 Q2',
  stem:'Considere o sistema $$y(t)=\\cos\\!\\big(x(t)\\big).$$',
  parts:['Determine se o sistema é sem memória, linear, invariante no tempo, causal e estável no sentido BIBO.',
         'Justifique cada resposta. Uma resposta sem justificativa não recebe pontos.'],
  sol:'<b>Dados.</b> Uma não linearidade cosseno sem memória.<br>'
     +'<b>Pedido.</b> As cinco propriedades, cada uma com uma demonstração ou um contraexemplo.<br>'
     +'<b>Método.</b> Teste primeiro a linearidade com a entrada nula, porque todo sistema linear deve satisfazer $S\\{0\\}=0$. Depois examine o argumento da entrada para memória e causalidade, aplique um deslocamento para a invariância no tempo e use a faixa de valores do cosseno para a estabilidade.<br>'
     +'<b>Solução — sem memória.</b> A saída em $t$ é uma função fixa apenas de $x(t)$. <b>Sem memória.</b><br>'
     +'<b>Solução — linear.</b> $S\\{0\\}=\\cos(0)=1\\neq0$, logo a entrada nula não dá a saída nula. <b>Não é linear.</b><br>'
     +'<b>Solução — invariante no tempo.</b> Nenhum $t$ explícito aparece na regra. Aplicar $x(t-t_0)$ dá $\\cos\\big(x(t-t_0)\\big)=y(t-t_0)$. <b>Invariante no tempo.</b><br>'
     +'<b>Solução — causal.</b> Um sistema sem memória é automaticamente causal. <b>Causal.</b><br>'
     +'<b>Solução — estável (BIBO).</b> Para todo número real $u$, $|\\cos u|\\le1$, logo $|y(t)|\\le1$ para toda entrada, limitada ou não. <b>Estável.</b><br>'
     +'<b>Verificação.</b> Com $x(t)=\\pi/2$ e $a=2$, $S\\{2x\\}=\\cos(\\pi)=-1$, mas $2S\\{x\\}=2\\cos(\\pi/2)=0$. Isso confirma a falha da homogeneidade. Além disso, $|y(t)|\\le1$ para toda entrada, logo o limitante da estabilidade não depende do tempo.',
  err:'Testar apenas entradas próximas de $x=0$ não estabelece a linearidade. A condição de superposição deve valer exatamente para toda entrada admissível.',
  teach:'Peça primeiro a resposta à entrada nula. Uma resposta não nula refuta a linearidade sem um cálculo mais longo.' },

{ id:'D2-02', module:'M2', type:'p-nonlin', src:'MT1 Q2',
  stem:'Considere o sistema $$y[n]=x[n]\\,x[n+1].$$',
  parts:['Determine se o sistema é sem memória, linear, invariante no tempo, causal e estável no sentido BIBO.',
         'Justifique cada resposta.'],
  sol:'<b>Dados.</b> Um produto da entrada presente pela seguinte.<br>'
     +'<b>Pedido.</b> As cinco propriedades.<br>'
     +'<b>Método.</b> Compare os índices $n$ e $n+1$ para testar memória e causalidade. Multiplique uma entrada constante por um fator de escala para testar a homogeneidade, desloque a regra completa para testar a invariância no tempo e limite os dois fatores para testar a estabilidade.<br>'
     +'<b>Solução — sem memória.</b> A saída em $n$ usa $x[n+1]$, uma amostra em outro instante. <b>Com memória.</b><br>'
     +'<b>Solução — linear.</b> Seja $x[n]=1$ para todo $n$, logo $y[n]=1\\cdot1=1$. Multiplicar por $a=2$ dá $x[n]=2$ e $y[n]=2\\cdot2=4$, enquanto $a\\,y[n]=2\\cdot1=2$. Como $4\\neq2$, a homogeneidade falha. <b>Não é linear.</b><br>'
     +'<b>Solução — invariante no tempo.</b> Nenhum $n$ explícito aparece. Aplicar $x[n-n_0]$ dá $x[n-n_0]\\,x[n-n_0+1]=y[n-n_0]$. <b>Invariante no tempo.</b><br>'
     +'<b>Solução — causal.</b> $y[0]=x[0]\\,x[1]$ usa $x[1]$, e $1>0$: a saída em $n=0$ precisa de uma entrada do futuro. <b>Não é causal.</b><br>'
     +'<b>Solução — estável (BIBO).</b> Se $|x[n]|\\le B$, então $|y[n]|=|x[n]||x[n+1]|\\le B^{2}<\\infty$. <b>Estável.</b><br>'
     +'<b>Verificação.</b> A falha da homogeneidade vale também para um segundo fator de escala: com $x[n]=1$ e $a=3$, $S\\{3x\\}[n]=3\\cdot3=9\\neq3\\cdot1=3$. A falha da causalidade não se restringe a $n=0$: em $n=-4$, $y[-4]=x[-4]\\,x[-3]$ usa $x[-3]$, e $-3>-4$, logo a mesma falha se repete em todo instante. Para a estabilidade, o limitante é justo: com $B=5$ e $x[n]=5$ para todo $n$, $y[n]=25=B^{2}$ exatamente.',
  err:'Ler $x[n+1]$ como uma amostra anterior porque está à direita de $x[n]$ na fórmula. O índice $n+1$ designa um instante posterior, qualquer que seja sua posição na página.',
  teach:'Compare este sistema com $y[n]=x[n]x[n-1]$. Trocar o índice futuro $n+1$ pelo índice passado $n-1$ muda apenas o resultado da causalidade.' },

{ id:'D2-03', module:'M2', type:'p-nonlin', src:'MT1 Q2',
  stem:'Considere o sistema $$y(t)=x^{3}(t)-x(t).$$',
  parts:['Determine se o sistema é sem memória, linear, invariante no tempo, causal e estável no sentido BIBO.',
         'Justifique cada resposta.'],
  sol:'<b>Dados.</b> Uma não linearidade cúbica.<br>'
     +'<b>Pedido.</b> As cinco propriedades.<br>'
     +'<b>Método.</b> Teste a homogeneidade com uma entrada constante e um fator de escala numérico; limite a saída pela desigualdade triangular usando um limitante geral $B$, não um número.<br>'
     +'<b>Solução — sem memória.</b> Só $x(t)$ aparece. <b>Sem memória.</b><br>'
     +'<b>Solução — linear.</b> Seja $x(t)=1$ para todo $t$, logo $y(t)=1-1=0$. Multiplicar por $a=2$ dá $x(t)=2$ e $y(t)=8-2=6$, enquanto $a\\,y(t)=2\\cdot0=0$. Como $6\\neq0$, a homogeneidade falha. <b>Não é linear.</b><br>'
     +'<b>Solução — invariante no tempo.</b> Nenhum $t$ explícito aparece. <b>Invariante no tempo.</b><br>'
     +'<b>Solução — causal.</b> Sem memória implica causal. <b>Causal.</b><br>'
     +'<b>Solução — estável (BIBO).</b> Se $|x(t)|\\le B$, então, pela desigualdade triangular, $|y(t)|=|x^{3}(t)-x(t)|\\le|x(t)|^{3}+|x(t)|\\le B^{3}+B<\\infty$. <b>Estável.</b><br>'
     +'<b>Verificação.</b> Uma segunda falha da homogeneidade, com $a=3$: $x(t)=2$ dá $y=8-2=6$; multiplicar por $3$ dá $x=6$ e $y=216-6=210$, enquanto $a\\,y=3\\cdot6=18$. Como $210\\neq18$, a falha é confirmada por um par de números independente do primeiro. O limitante da estabilidade vale sem exceção, porque $B^{3}+B\\ge0$ e $B^3+B\\ge |B^3-B|$ para todo $B\\ge0$, que é exatamente a desigualdade triangular usada acima, conferida no próprio valor extremo $x=B$.',
  err:'O termo linear $-x(t)$ não torna o sistema completo linear. O termo cúbico faz a homogeneidade falhar.',
  teach:'Exija um limitante de estabilidade em função de $B$. Uma entrada numérica confere um caso, mas não prova a estabilidade para toda entrada limitada.' },

{ id:'D2-04', module:'M2', type:'p-nonlin',
  stem:'Dois sistemas sem memória: $$\\text{(i)}\\;\\;y(t)=x^{3}(t),\\qquad\\text{(ii)}\\;\\;z[n]=x[n]\\,x[n-2].$$',
  parts:['Determine se o sistema (i) é invertível. Se for, dê a relação inversa.',
         'Determine se o sistema (ii) é invertível. Se não for, dê um contraexemplo explícito.',
         'Explique por que elevar a entrada a uma potência ímpar preserva a invertibilidade, enquanto formar o produto de duas amostras diferentes em geral não preserva.'],
  sol:'<b>Dados.</b> Um cubo e um produto de duas amostras.<br>'
     +'<b>Pedido.</b> Se cada mapeamento da entrada para a saída é injetor.<br>'
     +'<b>Método.</b> Para o cubo, use a monotonicidade estrita para mostrar que valores distintos dão saídas distintas. Para o produto, construa duas sequências distintas cujos produtos de amostras coincidem em todo índice.<br>'
     +'<b>Solução — parte (a).</b> O cubo é estritamente crescente nos reais: se $x_1<x_2$, então $x_1^{3}<x_2^{3}$, logo entradas distintas dão saídas distintas em todo $t$. <b>Invertível</b>, com inverso $x(t)=\\sqrt[3]{y(t)}$, a raiz cúbica real, definida para todo $y(t)$ real.<br>'
     +'<b>Solução — parte (b).</b> Tome $x_1[n]=1$ para todo $n$, o que dá $z_1[n]=1\\cdot1=1$ para todo $n$. Tome $x_2[n]=(-1)^{n}$, o que dá $z_2[n]=(-1)^{n}(-1)^{n-2}=(-1)^{2n-2}=1$ para todo $n$, pois $2n-2$ é sempre par. Logo $z_1=z_2$ como sequências, embora $x_1[1]=1\\neq-1=x_2[1]$. <b>Não é invertível.</b><br>'
     +'<b>Solução — parte (c).</b> Uma potência ímpar é uma função estritamente monotônica de um único valor e, portanto, nunca se repete; um produto de duas amostras diferentes pode dar o mesmo número para muitos pares de fatores, porque um sinal algébrico ou uma escala em um fator pode ser desfeito pelo outro.<br>'
     +'<b>Verificação.</b> A identidade por trás da parte (b) vale em todo índice, conferida longe de $n=1$: em $n=-3$, $(-1)^{-3}(-1)^{-5}=(-1)\\cdot(-1)=1$, e em $n=4$, $1\\cdot1=1$. As duas sequências continuam distintas, porque diferem em todo índice ímpar, não só em $n=1$: em $n=3$, $x_1[3]=1$, enquanto $x_2[3]=-1$. Para a parte (a), a injetividade do cubo é confirmada num par de números não usado acima: $(-2)^3=-8\\neq27=3^3$.',
  err:'Dividir $z[n]$ por $x[n-2]$ não é um inverso, porque $x[n-2]$ também é desconhecido. Um inverso deve usar apenas a saída.',
  teach:'Peça que o contraexemplo da parte (b) seja conferido em mais de um índice antes de ser aceito. Um único índice coincidente não basta para estabelecer que duas sequências inteiras são iguais.' },

{ id:'D2-05', module:'M2', type:'p-accum', src:'MT1 Q2',
  stem:'Considere o sistema $$y[n]=\\sum_{k=n-3}^{n}x[k].$$',
  parts:['Determine se o sistema é sem memória, linear, invariante no tempo, causal e estável no sentido BIBO.',
         'Justifique cada resposta.'],
  sol:'<b>Dados.</b> Uma soma deslizante causal de quatro amostras.<br>'
     +'<b>Pedido.</b> As cinco propriedades.<br>'
     +'<b>Método.</b> Escreva os quatro termos para testar memória e causalidade. Aplique a superposição termo a termo, desloque os dois limites para testar a invariância no tempo e limite os quatro termos para testar a estabilidade.<br>'
     +'<b>Solução — sem memória.</b> A saída em $n$ usa quatro amostras, três delas em instantes anteriores. <b>Com memória.</b><br>'
     +'<b>Solução — linear.</b> Uma soma finita de valores da entrada é linear: a resposta a $ax_1[n]+bx_2[n]$ é $\\sum_{k=n-3}^{n}\\big(ax_1[k]+bx_2[k]\\big)=a\\,y_1[n]+b\\,y_2[n]$. <b>Linear.</b><br>'
     +'<b>Solução — invariante no tempo.</b> Aplique $x[n-n_0]$ e substitua $m=k-n_0$:$$\\sum_{k=n-3}^{n}x[k-n_0]=\\sum_{m=n-n_0-3}^{n-n_0}x[m]=y[n-n_0].$$<b>Invariante no tempo.</b><br>'
     +'<b>Solução — causal.</b> O limite superior é $n$: nenhuma amostra posterior ao presente é usada. <b>Causal.</b><br>'
     +'<b>Solução — estável (BIBO).</b> Se $|x[k]|\\le B$ para todo $k$, então $|y[n]|\\le4B<\\infty$: quatro termos, cada um limitado. <b>Estável.</b><br>'
     +'<b>Verificação.</b> Um exemplo numérico da substituição: com $x[n]=n$ para $0\\le n\\le6$ e zero nos demais pontos, $y[5]=x[2]+x[3]+x[4]+x[5]=2+3+4+5=14$. Deslocar a entrada por $n_0=2$, de modo que $\\tilde x[n]=x[n-2]$, dá também $\\tilde y[7]=\\tilde x[4]+\\tilde x[5]+\\tilde x[6]+\\tilde x[7]=x[2]+x[3]+x[4]+x[5]=14$, igual a $y[5]$ exatamente, como a demonstração do deslocamento prevê. O limitante é justo: com $x[k]=B$ para todo $k$, $y[n]=4B$ exatamente.',
  err:'Escrever os limites como $k=n$ até $n+3$, invertendo qual extremidade fica fixa. A soma tem de ler para trás a partir do presente para que o sistema seja causal.',
  teach:'Peça que a substituição $m=k-n_0$ seja escrita por completo. Um aluno que apenas afirma a propriedade do deslocamento não mostrou que os limites se transformam corretamente.' },

{ id:'D2-06', module:'M2', type:'p-accum', src:'MT1 Q2',
  stem:'Considere o sistema $$y(t)=\\int_{0}^{t}x(\\tau)\\,d\\tau.$$',
  parts:['Determine se o sistema é sem memória, linear, invariante no tempo, causal e estável no sentido BIBO.',
         'Justifique cada resposta.'],
  sol:'<b>Dados.</b> Um integrador com limite inferior fixo na origem, e não em $-\\infty$ nem em $t-1$.<br>'
     +'<b>Pedido.</b> As cinco propriedades.<br>'
     +'<b>Método.</b> Um limite inferior fixo não afeta a linearidade, mas exige cuidado em todo o resto: determine qual intervalo de $\\tau$ entra de fato na integral para $t>0$ e, separadamente, para $t<0$, onde os limites trocam de ordem.<br>'
     +'<b>Solução — sem memória.</b> A saída em $t$ depende de $x(\\tau)$ num intervalo, e não só de $x(t)$. <b>Com memória.</b><br>'
     +'<b>Solução — linear.</b> Para $t$ fixo, $y(t)=\\int_0^t x(\\tau)\\,d\\tau$ é linear em $x$: a resposta a $ax_1+bx_2$ é $a\\int_0^tx_1\\,d\\tau+b\\int_0^tx_2\\,d\\tau=ay_1(t)+by_2(t)$. <b>Linear.</b><br>'
     +'<b>Solução — invariante no tempo.</b> Tome $x_1(t)=u(t+1)$, de modo que $y_1(t)=\\int_0^tu(\\tau+1)\\,d\\tau$ vale $t$ para $t\\ge-1$ e $-1$ para $t<-1$. Desloque por $t_0=1$: como $x_1(t-1)=u(t)$, a entrada deslocada é $x_2(t)=u(t)$, e $S\\{x_2\\}(t)=\\int_0^tu(\\tau)\\,d\\tau$ vale $t$ para $t\\ge0$ e $0$ para $t<0$. Em $t=0$: $S\\{x_2\\}(0)=0$, enquanto $y_1(0-1)=y_1(-1)=-1$. Como $0\\neq-1$, <b>não é invariante no tempo.</b><br>'
     +'<b>Solução — causal.</b> Para $t<0$, $y(t)=\\int_0^tx(\\tau)\\,d\\tau=-\\int_t^0x(\\tau)\\,d\\tau$ depende de $x(\\tau)$ para $\\tau\\in[t,0]$, que inclui instantes posteriores a $t$. Em $t=-1$, $y(-1)$ depende de $x(-0.5)$, e $-0.5>-1$. <b>Não é causal.</b><br>'
     +'<b>Solução — estável (BIBO).</b> Tome $x(t)=1$ para todo $t$, limitada por $B=1$. Então $y(t)=\\int_0^t1\\,d\\tau=t$, que cresce sem limite quando $t\\to\\infty$. <b>Não é estável.</b><br>'
     +'<b>Verificação.</b> O limite inferior fixo muda o intervalo usado pelo sistema, mas não a dependência linear em $x$. Isso explica por que a linearidade vale, enquanto a ausência de memória, a invariância no tempo, a causalidade e a estabilidade falham nos exemplos acima.',
  err:'Supor que o limite inferior fixo em $0$ se comporta como um limite inferior fixo em $-\\infty$ e, por essa analogia, declarar o sistema causal e estável. Um limite inferior fixo num instante absoluto é, ele próprio, uma dependência explícita do tempo, e aqui custa as duas propriedades.',
  teach:'Compare o limite inferior fixo $0$ com o limite inferior móvel $t-1$. A janela móvel muda os resultados de invariância no tempo, causalidade e estabilidade.' },

{ id:'D2-07', module:'M2', type:'p-accum', src:'MT1 Q2',
  stem:'Considere o sistema $$y[n]=\\sum_{k=-\\infty}^{n}\\left(\\tfrac12\\right)^{\\!n-k}x[k].$$',
  parts:['Determine se o sistema é sem memória, linear, invariante no tempo, causal e estável no sentido BIBO.',
         'Justifique cada resposta.'],
  sol:'<b>Dados.</b> Um acumulador causal cuja memória decai geometricamente para o passado.<br>'
     +'<b>Pedido.</b> As cinco propriedades.<br>'
     +'<b>Método.</b> Substitua $j=n-k$ para que os pesos das amostras passadas formem uma série geométrica. Use os limites para memória e causalidade, a superposição para a linearidade, um índice deslocado para a invariância no tempo e a soma dos pesos em valor absoluto para a estabilidade.<br>'
     +'<b>Solução — sem memória.</b> A soma recua até $k=-\\infty$. <b>Com memória.</b><br>'
     +'<b>Solução — linear.</b> Uma soma de valores ponderados da entrada é linear em $x$, exatamente como qualquer soma finita. <b>Linear.</b><br>'
     +'<b>Solução — invariante no tempo.</b> Aplique $x[n-n_0]$ e substitua $m=k-n_0$:$$\\sum_{k=-\\infty}^{n}\\left(\\tfrac12\\right)^{\\!n-k}x[k-n_0]=\\sum_{m=-\\infty}^{n-n_0}\\left(\\tfrac12\\right)^{\\!(n-n_0)-m}x[m]=y[n-n_0].$$<b>Invariante no tempo.</b><br>'
     +'<b>Solução — causal.</b> A soma percorre apenas $k\\le n$. <b>Causal.</b><br>'
     +'<b>Solução — estável (BIBO).</b> Se $|x[k]|\\le B$ para todo $k$, então, escrevendo $j=n-k$,$$|y[n]|\\le B\\sum_{k=-\\infty}^{n}\\left(\\tfrac12\\right)^{\\!n-k}=B\\sum_{j=0}^{\\infty}\\left(\\tfrac12\\right)^{\\!j}=2B<\\infty.$$<b>Estável.</b><br>'
     +'<b>Verificação.</b> O acumulador simples, com todas as amostras passadas com o mesmo peso, é instável — um degrau limitado na entrada dá uma saída que cresce como $n$. Aqui os próprios pesos formam uma série geométrica convergente, $\\sum_{j\\ge0}(1/2)^j=2$, e esse único fato mantém a saída finita, por mais longe que a memória recue. Um exemplo numérico: para $x[k]=B$ constante, $y[n]=B\\sum_{j=0}^\\infty(1/2)^j=2B$ exatamente, igual ao limitante sem folga, e as somas parciais sobre $j=0,\\dots,20$ já coincidem com $2B$ até a quinta casa decimal.',
  err:'Uma janela infinita não é automaticamente instável. A estabilidade depende de os pesos em valor absoluto terem soma finita, e estes têm.',
  teach:'Compare esta soma ponderada com o acumulador sem pesos. Os dois têm memória infinita, mas só os pesos geométricos têm soma finita.' },

{ id:'D2-08', module:'M2', type:'p-accum',
  stem:'A soma cumulativa $$y[n]=\\sum_{k=-\\infty}^{n}x[k]$$ é instável em geral. Uma entrada particular é $$x[n]=\\left(\\tfrac13\\right)^{\\!n}u[n].$$',
  parts:['Verifique que $x[n]$ é limitada e encontre uma forma fechada para $y[n]$ válida para $n\\ge0$.',
         'Mostre que essa resposta particular é, ela própria, uma sequência limitada.',
         'Explique por que a parte (b) não estabelece que o sistema é estável no sentido BIBO, e apresente uma única entrada limitada cuja resposta é ilimitada.',
         'Enuncie, em uma frase, a distinção geral entre uma propriedade de um sistema e uma propriedade de uma de suas respostas.'],
  sol:'<b>Dados.</b> A soma cumulativa e uma entrada decrescente específica.<br>'
     +'<b>Pedido.</b> Se uma resposta bem-comportada pode substituir uma demonstração de estabilidade.<br>'
     +'<b>Método.</b> Calcule a resposta pedida e teste se ela é limitada. Depois compare esse único exemplo com a definição de estabilidade BIBO, que exige um limitante para toda entrada limitada.<br>'
     +'<b>Solução — parte (a).</b> $x[n]=(1/3)^n$ para $n\\ge0$ e $0$ para $n<0$, logo $|x[n]|\\le1$ para todo $n$: limitada, com $B=1$. Para $n\\ge0$,$$y[n]=\\sum_{k=0}^{n}\\left(\\tfrac13\\right)^{\\!k}=\\frac{1-(1/3)^{n+1}}{1-1/3}=\\frac32\\left(1-\\left(\\tfrac13\\right)^{\\!n+1}\\right).$$'
     +'<b>Solução — parte (b).</b> Como $0<(1/3)^{n+1}\\le1/3$ para $n\\ge0$, $y[n]$ cresce de $y[0]=1$ em direção a $3/2$, e $0\\le y[n]<3/2$ para todo $n\\ge0$, enquanto $y[n]=0$ para $n<0$. Essa resposta particular é limitada.<br>'
     +'<b>Solução — parte (c).</b> A estabilidade BIBO exige que toda entrada limitada produza uma saída limitada; um exemplo bem-comportado, por mais limpo que seja o cálculo, não estabelece uma afirmação quantificada sobre todas as entradas. O contraexemplo padrão continua valendo: $x[n]=u[n]$ é limitada por $1$, e $y[n]=\\sum_{k=0}^{n}1=n+1\\to\\infty$ quando $n\\to\\infty$. O sistema <b>não é estável</b>.<br>'
     +'<b>Solução — parte (d).</b> A estabilidade é uma propriedade do sistema, quantificada sobre toda entrada que ele possa receber; uma resposta particular ser limitada é uma propriedade apenas dessa resposta, e nada diz sobre as respostas a todas as outras entradas.<br>'
     +'<b>Verificação.</b> A forma fechada da parte (a), conferida em $n=2$: a soma direta dá $1+\\tfrac13+\\tfrac19=\\tfrac{13}{9}$, e a fórmula dá $\\tfrac32\\big(1-(1/3)^3\\big)=\\tfrac32\\cdot\\tfrac{26}{27}=\\tfrac{13}{9}$, que coincidem. Quando $n\\to\\infty$, $y[n]\\to3/2$, coerente com a parte (b). Para a parte (c), o contraexemplo recalculado em $n=99$ dá $y[99]=100$, já cem vezes o limitante da entrada, sem nenhum teto à vista.',
  err:'A resposta limitada da parte (b) é um exemplo, não uma demonstração de estabilidade. A estabilidade BIBO deve valer para toda entrada limitada.',
  teach:'Exija o contraexemplo do degrau limitado na parte (c). Ele distingue uma resposta limitada de um sistema estável.' },

{ id:'D2-09', module:'M2', type:'p-gain', src:'MT1 Q2',
  stem:'Considere o sistema $$y(t)=e^{-t}x(t).$$',
  parts:['Determine se o sistema é sem memória, linear, invariante no tempo, causal e estável no sentido BIBO.',
         'Justifique cada resposta.'],
  sol:'<b>Dados.</b> Um ganho sem memória que decai com $t$.<br>'
     +'<b>Pedido.</b> As cinco propriedades.<br>'
     +'<b>Método.</b> Aplique a superposição ao ganho fixo para a linearidade. Use uma entrada constante e um deslocamento para testar a invariância no tempo. Depois teste se o ganho é limitado em todo o eixo do tempo.<br>'
     +'<b>Solução — sem memória.</b> Só $x(t)$ aparece. <b>Sem memória.</b><br>'
     +'<b>Solução — linear.</b> A resposta a $ax_1(t)+bx_2(t)$ é $e^{-t}\\big(ax_1(t)+bx_2(t)\\big)=a\\,y_1(t)+b\\,y_2(t)$. <b>Linear.</b><br>'
     +'<b>Solução — invariante no tempo.</b> Seja $x_1(t)=1$ para todo $t$, logo $y_1(t)=e^{-t}$. Desloque por $t_0=1$: como $x_1$ é constante, o sinal deslocado é de novo $x_2(t)=1$, e $S\\{x_2\\}(t)=e^{-t}$. Mas $y_1(t-1)=e^{-(t-1)}=e^{1-t}$. Como $e^{-t}\\neq e^{1-t}$, <b>não é invariante no tempo.</b><br>'
     +'<b>Solução — causal.</b> Sem memória implica causal. <b>Causal.</b><br>'
     +'<b>Solução — estável (BIBO).</b> Tome $x(t)=1$, limitada por $B=1$. Então $y(t)=e^{-t}\\to\\infty$ quando $t\\to-\\infty$. <b>Não é estável.</b><br>'
     +'<b>Verificação.</b> Em $t=0$, $e^{-0}=1$, enquanto $e^{1-0}=e\\approx2.718$: os dois lados do teste de invariância no tempo já diferem num único ponto conveniente. Para a estabilidade, $e^{-t}$ em $t=-20$ vale $e^{20}\\approx4.85\\times10^{8}$, o que confirma a divergência numericamente, e não só no limite. As duas falhas têm uma causa comum: o ganho $e^{-t}$ depende do tempo absoluto e é ilimitado de um lado do eixo.',
  err:'Concluir que o sistema é estável porque $e^{-t}\\to0$ quando $t\\to\\infty$. A limitação tem de valer em todo o eixo, e o mesmo ganho diverge do outro lado.',
  teach:'Use uma entrada constante no teste de invariância no tempo. Ela não muda sob um deslocamento e isola o ganho dependente do tempo.' },

{ id:'D2-10', module:'M2', type:'p-gain', src:'MT1 Q2',
  stem:'Considere o sistema $$y[n]=2^{-|n|}x[n].$$',
  parts:['Determine se o sistema é sem memória, linear, invariante no tempo, causal e estável no sentido BIBO.',
         'Justifique cada resposta.'],
  sol:'<b>Dados.</b> Um ganho sem memória que decai a partir de $n=0$ nos dois sentidos.<br>'
     +'<b>Pedido.</b> As cinco propriedades.<br>'
     +'<b>Método.</b> Use um impulso deslocado para testar a invariância no tempo do ganho que depende do índice. Use $0<2^{-|n|}\\le1$ para obter o limitante da estabilidade. Memória, linearidade e causalidade decorrem da aplicação das definições ao valor $x[n]$.<br>'
     +'<b>Solução — sem memória.</b> Só $x[n]$ aparece. <b>Sem memória.</b><br>'
     +'<b>Solução — linear.</b> A multiplicação por uma sequência fixa é linear: $2^{-|n|}\\big(ax_1[n]+bx_2[n]\\big)=a\\,y_1[n]+b\\,y_2[n]$. <b>Linear.</b><br>'
     +'<b>Solução — invariante no tempo.</b> Seja $x_1[n]=\\delta[n]$, logo $y_1[n]=2^{-|n|}\\delta[n]=\\delta[n]$, pois o ganho vale $1$ exatamente onde $\\delta[n]$ é não nulo. Desloque por $n_0=1$: $x_2[n]=\\delta[n-1]$, e $S\\{x_2\\}[n]=2^{-|n|}\\delta[n-1]$, que vale $2^{-1}=\\tfrac12$ em $n=1$ e $0$ nos demais pontos. Mas $y_1[n-1]=\\delta[n-1]$, que vale $1$ em $n=1$. Como $\\tfrac12\\neq1$, <b>não é invariante no tempo.</b><br>'
     +'<b>Solução — causal.</b> Sem memória implica causal. <b>Causal.</b><br>'
     +'<b>Solução — estável (BIBO).</b> Como $0<2^{-|n|}\\le1$ para todo inteiro $n$, se $|x[n]|\\le B$, então $|y[n]|=2^{-|n|}|x[n]|\\le B$. <b>Estável.</b><br>'
     +'<b>Verificação.</b> Os valores do ganho usados acima: $2^{-|0|}=1$, $2^{-|1|}=0.5$, $2^{-|-1|}=0.5$, $2^{-|5|}=1/32=0.03125$ — todos no máximo $1$, o que confirma o limitante usado na estabilidade independentemente do argumento de invariância no tempo. Um ganho ilimitado num sentido, como no sistema anterior, quebra a estabilidade além da invariância no tempo; um ganho que fica em $[0,1]$, como aqui, quebra apenas a invariância no tempo.',
  err:'Concluir que o sistema é invariante no tempo porque o ganho é limitado. A limitação do ganho protege a estabilidade; não faz nada pela invariância no tempo, que falha sempre que o ganho depende explicitamente do índice.',
  teach:'Separe os testes do ganho. Sua dependência de $n$ quebra a invariância no tempo, enquanto sua magnitude limitada preserva a estabilidade.' },

{ id:'D2-11', module:'M2', type:'p-gain', src:'MT1 Q2',
  stem:'Considere o sistema $$y(t)=x(t)\\cos(\\pi t)+x(t-1).$$',
  parts:['Determine se o sistema é sem memória, linear, invariante no tempo, causal e estável no sentido BIBO.',
         'Justifique cada resposta.'],
  sol:'<b>Dados.</b> Um ganho variante no tempo somado a um atraso fixo.<br>'
     +'<b>Pedido.</b> As cinco propriedades da combinação.<br>'
     +'<b>Método.</b> Teste a linearidade termo a termo e some os resultados. Examine o termo atrasado para memória e causalidade. Use uma entrada constante para isolar o ganho dependente do tempo no teste de invariância no tempo, e limite os dois termos para a estabilidade.<br>'
     +'<b>Solução — sem memória.</b> O termo $x(t-1)$ usa um instante diferente de $t$. <b>Com memória.</b><br>'
     +'<b>Solução — linear.</b> A multiplicação por $\\cos(\\pi t)$ e um atraso puro são, cada um, lineares em $x$, e a soma de duas operações lineares é linear. <b>Linear.</b><br>'
     +'<b>Solução — invariante no tempo.</b> Seja $x_1(t)=1$ para todo $t$, logo $y_1(t)=\\cos(\\pi t)+1$. Desloque por $t_0=0.5$: como $x_1$ é constante, o sinal deslocado é de novo $x_2(t)=1$, e $S\\{x_2\\}(t)=\\cos(\\pi t)+1$. Mas $y_1(t-0.5)=\\cos\\big(\\pi(t-0.5)\\big)+1$. Em $t=0$: $S\\{x_2\\}(0)=\\cos(0)+1=2$, enquanto $y_1(-0.5)=\\cos(-\\pi/2)+1=0+1=1$. Como $2\\neq1$, <b>não é invariante no tempo.</b><br>'
     +'<b>Solução — causal.</b> Os dois instantes usados são $t$ e $t-1$, nenhum deles posterior a $t$. <b>Causal.</b><br>'
     +'<b>Solução — estável (BIBO).</b> Se $|x(t)|\\le B$, então $|y(t)|\\le|x(t)||\\cos(\\pi t)|+|x(t-1)|\\le B\\cdot1+B=2B<\\infty$. <b>Estável.</b><br>'
     +'<b>Verificação.</b> Para a entrada constante, o termo de atraso contribui com o mesmo valor nos dois caminhos. O termo de ganho dá $\\cos(0)=1$ num caminho e $\\cos(-\\pi/2)=0$ no outro, o que explica a diferença entre $2$ e $1$.',
  err:'Testar a invariância no tempo apenas no termo de atraso, ver que ela vale e declarar o sistema inteiro invariante no tempo. Todo termo de uma soma tem de passar no teste; a falha de um termo basta para a soma falhar.',
  teach:'Teste o termo de ganho e o termo de atraso separadamente. O atraso é invariante no tempo; o ganho dependente do tempo causa a falha.' },

{ id:'D2-12', module:'M2', type:'p-gain',
  stem:'Dois sistemas formados por um ganho variante no tempo: $$\\text{(i)}\\;\\;y(t)=(t^{2}+1)\\,x(t),\\qquad\\text{(ii)}\\;\\;y(t)=t\\,x(t).$$',
  parts:['Determine se o sistema (i) é invertível. Se for, dê a relação inversa.',
         'Determine se o sistema (ii) é invertível. Se não for, dê um contraexemplo explícito.',
         'Enuncie a condição geral sobre um ganho $g(t)$, na relação $y(t)=g(t)x(t)$, para que o sistema seja invertível.'],
  sol:'<b>Dados.</b> Dois ganhos sem memória, um que nunca se anula e outro que se anula uma vez.<br>'
     +'<b>Pedido.</b> Se cada mapeamento da entrada para a saída é injetor.<br>'
     +'<b>Método.</b> Resolva cada relação de ganho para $x(t)$. Se um ganho for zero em algum instante, construa duas entradas que diferem apenas nesse instante e mostre que suas saídas são idênticas.<br>'
     +'<b>Solução — parte (a).</b> $t^{2}+1\\ge1>0$ para todo $t$ real, logo o ganho nunca se anula. <b>Invertível</b>, com inverso $x(t)=\\dfrac{y(t)}{t^{2}+1}$.<br>'
     +'<b>Solução — parte (b).</b> Em $t=0$ o ganho é $0$, logo $y(0)=0\\cdot x(0)=0$, qualquer que seja $x(0)$. <b>Não é invertível.</b> Contraexemplo: seja $x_1(t)=1$ para todo $t$, e seja $x_2(t)$ igual a $1$ para todo $t\\neq0$ e $x_2(0)=5$. Então $y_1(t)=t$ para todo $t$, e $y_2(t)=t\\,x_2(t)$ vale $t$ para $t\\neq0$ e $0\\cdot5=0$ para $t=0$ — o mesmo sinal, $y_1=y_2$, embora $x_1(0)=1\\neq5=x_2(0)$.<br>'
     +'<b>Solução — parte (c).</b> O sistema $y(t)=g(t)x(t)$ é invertível se e somente se $g(t)\\neq0$ para todo $t$; o inverso é então $x(t)=y(t)/g(t)$.<br>'
     +'<b>Verificação.</b> O mínimo de $t^{2}+1$ ocorre em $t=0$ e vale $1$, o que confirma que o ganho da parte (a) fica afastado de zero, e não apenas não nulo em pontos isolados. Na parte (b), $y_1$ e $y_2$ coincidem em $t=\\pm3$, ambos dando $3$ e $-3$, e coincidem também em $t=0$, ambos dando $0$ — os dois sinais de saída são idênticos em toda parte, apesar das entradas distintas. O inverso da parte (a) recupera a entrada diretamente: em $t=2$, $y(2)=5x(2)$, logo $x(2)=y(2)/5$.',
  err:'Concluir que o sistema (ii) não é invertível em lugar nenhum e declarar não invertível toda a família de ganhos $g(t)=t+c$. Só $c=0$ faz o ganho se anular; qualquer $c\\neq0$ dá um sistema invertível, pois o ganho então nunca é zero.',
  teach:'Peça que a condição geral da parte (c) seja conferida nos dois exemplos antes de ser aceita. Ela prevê corretamente a invertibilidade de (i) e a não invertibilidade de (ii) a partir de um único fato: se $g$ tem um zero.' },

{ id:'D2-13', module:'M2', type:'p-argop', src:'MT1 Q2',
  stem:'Considere o sistema $$y[n]=x[n+2].$$',
  parts:['Determine se o sistema é sem memória, linear, invariante no tempo, causal e estável no sentido BIBO.',
         'Justifique cada resposta.'],
  sol:'<b>Dados.</b> Um avanço puro de duas amostras.<br>'
     +'<b>Pedido.</b> As cinco propriedades.<br>'
     +'<b>Método.</b> Compare $n+2$ com $n$ para testar memória e causalidade. Aplique a superposição à amostra realocada, desloque o índice da entrada para testar a invariância no tempo e transfira o limitante da entrada diretamente para a saída.<br>'
     +'<b>Solução — sem memória.</b> $n+2\\neq n$ para todo $n$, logo sempre se usa outro instante. <b>Com memória.</b><br>'
     +'<b>Solução — linear.</b> Ler a entrada num índice realocado é linear: a resposta a $ax_1[n]+bx_2[n]$ é $ax_1[n+2]+bx_2[n+2]=ay_1[n]+by_2[n]$. <b>Linear.</b><br>'
     +'<b>Solução — invariante no tempo.</b> Nenhum $n$ explícito aparece. Aplicar $x[n-n_0]$ dá $x[(n-n_0)+2]=x[(n+2)-n_0]=y[n-n_0]$. <b>Invariante no tempo.</b><br>'
     +'<b>Solução — causal.</b> $y[0]=x[2]$, e $2>0$: a saída em $n=0$ precisa de uma entrada do futuro. <b>Não é causal.</b><br>'
     +'<b>Solução — estável (BIBO).</b> $|y[n]|=|x[n+2]|\\le B$ sempre que $|x[n]|\\le B$ para todo $n$. <b>Estável.</b><br>'
     +'<b>Verificação.</b> A falha da causalidade vale em todo instante, não só em $n=0$: $y[-5]=x[-3]$, e $-3>-5$, logo a saída está sempre dois passos à frente do que já chegou. A identidade da invariância no tempo é confirmada num segundo deslocamento, $n_0=3$: $x[(n-3)+2]=x[n-1]$, e $y[n-3]$, obtido colocando $n-3$ no lugar de $n$ em $x[n+2]$, também é $x[n-1]$.',
  err:'Testar a causalidade apenas em $n=0$ e concluir que a falha é um caso especial ligado a esse instante. O avanço $n+2$ é maior que $n$ para todo inteiro $n$, logo a falha é universal, não local.',
  teach:'Repita a comparação de causalidade em outro índice. Isso mostra que $n+2$ é posterior a $n$ em todo instante de saída.' },

{ id:'D2-14', module:'M2', type:'p-argop', src:'MT1 Q2',
  stem:'Considere o sistema $$y(t)=x(3-t).$$',
  parts:['Determine se o sistema é sem memória, linear, invariante no tempo, causal e estável no sentido BIBO.',
         'Justifique cada resposta.'],
  sol:'<b>Dados.</b> Uma reflexão do eixo do tempo combinada com um deslocamento.<br>'
     +'<b>Pedido.</b> As cinco propriedades.<br>'
     +'<b>Método.</b> Compare $3-t$ com $t$ para testar memória e causalidade. Aplique a superposição para a linearidade, use um degrau deslocado como contraexemplo da invariância no tempo e transfira o limitante da entrada para a saída refletida.<br>'
     +'<b>Solução — sem memória.</b> $3-t=t$ só em $t=1.5$; para qualquer outro $t$ usa-se um instante diferente. <b>Com memória.</b><br>'
     +'<b>Solução — linear.</b> $ax_1(3-t)+bx_2(3-t)=ay_1(t)+by_2(t)$. <b>Linear.</b><br>'
     +'<b>Solução — invariante no tempo.</b> Seja $x_1(t)=u(t)$, logo $y_1(t)=u(3-t)$, igual a $1$ para $t\\le3$ e $0$ para $t>3$. Desloque por $t_0=1$: $x_2(t)=x_1(t-1)=u(t-1)$, e $S\\{x_2\\}(t)=x_2(3-t)=u(3-t-1)=u(2-t)$. Em $t=3$: $S\\{x_2\\}(3)=u(2-3)=u(-1)=0$. Mas $y_1(t-1)$ em $t=3$ é $y_1(2)=u(3-2)=u(1)=1$. Como $0\\neq1$, <b>não é invariante no tempo.</b><br>'
     +'<b>Solução — causal.</b> $y(0)=x(3)$, e $3>0$. <b>Não é causal.</b><br>'
     +'<b>Solução — estável (BIBO).</b> $|y(t)|=|x(3-t)|\\le B$. <b>Estável.</b><br>'
     +'<b>Verificação.</b> A falha da causalidade se repete em todo instante com $t<3$: em $t=1$, $y(1)=x(2)$, e $2>1$. A discrepância da invariância no tempo é confirmada num segundo instante: em $t=4$, $S\\{x_2\\}(4)=u(2-4)=u(-2)=0$, enquanto $y_1(4-1)=y_1(3)=u(3-3)=u(0)=1$; de novo $0\\neq1$, logo a falha não é uma coincidência apenas em $t=3$.',
  err:'Testar a causalidade apenas para $t>3$, onde $3-t<t$, e concluir que o sistema é causal. A desigualdade se inverte para $t<3$, e a definição tem de valer para todo $t$.',
  teach:'Resolva a desigualdade que compara $3-t$ com $t$. Um único contraexemplo refuta a causalidade, enquanto a desigualdade identifica todos os instantes em que se usa entrada futura.' },

{ id:'D2-15', module:'M2', type:'p-argop', src:'MT1 Q2',
  stem:'Considere o sistema $$y[n]=x[3n-1].$$',
  parts:['Determine se o sistema é sem memória, linear, invariante no tempo, causal e estável no sentido BIBO.',
         'Justifique cada resposta.'],
  sol:'<b>Dados.</b> Uma compressão por um fator três combinada com um deslocamento.<br>'
     +'<b>Pedido.</b> As cinco propriedades.<br>'
     +'<b>Método.</b> Resolva $3n-1=n$ para a memória e $3n-1>n$ para a causalidade. Aplique a superposição para a linearidade, use um impulso deslocado no teste de invariância no tempo e transfira o limitante da entrada para a saída na estabilidade.<br>'
     +'<b>Solução — sem memória.</b> $3n-1=n$ só quando $2n=1$, o que nunca ocorre para $n$ inteiro. <b>Com memória.</b><br>'
     +'<b>Solução — linear.</b> $ax_1[3n-1]+bx_2[3n-1]=ay_1[n]+by_2[n]$. <b>Linear.</b><br>'
     +'<b>Solução — invariante no tempo.</b> Seja $x_1[n]=\\delta[n-2]$, logo $y_1[n]=\\delta[3n-1-2]=\\delta[3n-3]=\\delta\\big[3(n-1)\\big]$, que vale $1$ só em $n=1$: $y_1[n]=\\delta[n-1]$. Desloque por $n_0=1$: $x_2[n]=\\delta[n-3]$, e $S\\{x_2\\}[n]=\\delta[3n-1-3]=\\delta[3n-4]$, que nunca vale $1$ para $n$ inteiro, pois $3n=4$ não tem solução inteira. Em $n=2$: $S\\{x_2\\}[2]=\\delta[2]=0$, enquanto $y_1[2-1]=y_1[1]=\\delta[0]=1$. Como $0\\neq1$, <b>não é invariante no tempo.</b><br>'
     +'<b>Solução — causal.</b> A desigualdade $3n-1>n$ se reduz a $n>\\tfrac12$, logo vale para todo inteiro $n\\ge1$. Em $n=1$: $y[1]=x[2]$, e $2>1$. <b>Não é causal.</b><br>'
     +'<b>Solução — estável (BIBO).</b> $|y[n]|=|x[3n-1]|\\le B$. <b>Estável.</b><br>'
     +'<b>Verificação.</b> O impulso que desaparece é confirmado em mais de um índice: verifica-se que $S\\{x_2\\}[n]=\\delta[3n-4]$ vale $0$ em $n=0,1,2,3$, pois $3n-4$ vale $-4,-1,2,5$ nesses pontos, nenhum deles $0$. A falha da causalidade não se restringe a $n=1$: em $n=2$, $y[2]=x[5]$, e $5>2$, coerente com a desigualdade valer para todo $n\\ge1$.',
  err:'O impulso ausente faz parte do contraexemplo. A equação $3n-4=0$ não tem solução inteira, logo a saída de tempo discreto é zero em todo índice.',
  teach:'Exija o argumento do índice inteiro. A expressão $3n-4$ nunca chega a zero para $n$ inteiro, o que explica por que o impulso deslocado está ausente.' },

{ id:'D2-16', module:'M2', type:'p-argop',
  stem:'O diagrama de blocos abaixo mostra um sistema formado por um atraso de uma amostra e dois ganhos fixos. O ramo direto multiplica a entrada por $3$; o ramo atrasado multiplica a entrada atrasada uma vez por $-2$; os dois ramos são somados.',
  figure:()=>P.blocks({w:900,h:280,items:[
    {t:'arrow',x1:60,y1:70,x2:220,y2:70},
    {t:'box',x:220,y:38,w:140,h:64,label:'\\times 3',tex:true},
    {t:'arrow',x1:360,y1:70,x2:520,y2:70},
    {t:'text',x:140,y:56,label:'x[n]',tex:true,fs:16},
    {t:'text',x:460,y:56,label:'3\\,x[n]',tex:true,fs:14,color:C.slate},
    {t:'arrow',x1:60,y1:200,x2:220,y2:200},
    {t:'box',x:220,y:168,w:120,h:64,label:'z^{-1}',tex:true},
    {t:'arrow',x1:340,y1:200,x2:470,y2:200},
    {t:'box',x:470,y:168,w:150,h:64,label:'\\times(-2)',tex:true},
    {t:'arrow',x1:620,y1:200,x2:780,y2:200},
    {t:'text',x:140,y:186,label:'x[n]',tex:true,fs:16},
    {t:'text',x:700,y:186,label:'-2\\,x[n-1]',tex:true,fs:14,color:C.slate}
  ]}),
  parts:['Leia o diagrama e escreva a relação entrada–saída que ele implementa.',
         'Determine se o sistema é sem memória, linear, invariante no tempo, causal e estável no sentido BIBO.',
         'Enuncie a condição para que o sistema seja invertível e dê a relação inversa.'],
  sol:'<b>Dados.</b> Um diagrama de blocos: um ramo direto com ganho $3$ e um atraso de uma amostra seguido de um ganho $-2$, com os dois ramos somados.<br>'
     +'<b>Pedido.</b> A relação que o diagrama implementa, suas cinco propriedades e sua invertibilidade.<br>'
     +'<b>Método.</b> Escreva a saída de cada ramo e some as duas expressões. Aplique as cinco definições à relação resultante. Para a invertibilidade, resolva a relação recursivamente para a amostra presente da entrada.<br>'
     +'<b>Solução — parte (a).</b> O ramo direto contribui com $3x[n]$; o ramo atrasado contribui com $-2x[n-1]$. Somando,$$y[n]=3x[n]-2x[n-1].$$'
     +'<b>Solução — parte (b), sem memória.</b> O termo $x[n-1]$ usa um instante diferente. <b>Com memória.</b><br>'
     +'<b>Solução — parte (b), linear.</b> Uma combinação linear de duas amostras da entrada é linear. <b>Linear.</b><br>'
     +'<b>Solução — parte (b), invariante no tempo.</b> Nenhum $n$ explícito aparece; aplicar $x[n-n_0]$ dá $3x[n-n_0]-2x[n-1-n_0]=y[n-n_0]$. <b>Invariante no tempo.</b><br>'
     +'<b>Solução — parte (b), causal.</b> Só se usam $x[n]$ e $x[n-1]$, ambos no presente ou antes dele. <b>Causal.</b><br>'
     +'<b>Solução — parte (b), estável (BIBO).</b> $|y[n]|\\le3|x[n]|+2|x[n-1]|\\le5B$ sempre que $|x[n]|\\le B$. <b>Estável.</b><br>'
     +'<b>Solução — parte (c).</b> Como o ganho de $x[n]$ é $3\\neq0$, a relação pode ser resolvida para a amostra presente: $x[n]=\\dfrac{y[n]+2x[n-1]}{3}$. Dados $y[n]$ para todo $n$ e um valor inicial de $x$ suficientemente no passado — por exemplo, $x[k]\\to0$ quando $k\\to-\\infty$ —, essa recursão recupera $x[n]$ em todo instante posterior. <b>Invertível</b>, pois o ganho do ramo direto é não nulo.<br>'
     +'<b>Verificação.</b> Para a entrada $x[n]=1,-1,2$ em $n=0,1,2$ e zero nos demais pontos, a relação dá $y[0]=3(1)-2(0)=3$, $y[1]=3(-1)-2(1)=-5$, $y[2]=3(2)-2(-1)=8$. Executando a inversão da parte (c) para a frente a partir de $x[-1]=0$: $x[0]=(y[0]+2\\cdot0)/3=1$, $x[1]=(y[1]+2\\cdot1)/3=(-5+2)/3=-1$, $x[2]=(y[2]+2\\cdot(-1))/3=(8-2)/3=2$ — a entrada original é recuperada exatamente.',
  err:'Escrever a inversão da parte (c) como $x[n]=y[n]/3$, descartando por completo o termo atrasado. O ramo direto sozinho não determina $x[n]$; é preciso primeiro subtrair o ramo atrasado.',
  teach:'Escreva uma expressão para cada ramo antes de somá-las. Isso mantém visíveis o atraso, o sinal algébrico e o ganho.' },

{ id:'D2-17', module:'M2', type:'p-connect',
  stem:'Dois sistemas estão ligados em série, com a saída de $S_1$ alimentando diretamente $S_2$. $S_1$ é a primeira diferença, $w[n]=x[n]-x[n-1]$; $S_2$ é um ganho fixo, $y[n]=2w[n]$.',
  figure:()=>P.blocks({w:820,h:170,items:[
    {t:'arrow',x1:50,y1:85,x2:190,y2:85},
    {t:'box',x:190,y:53,w:140,h:64,label:'S_1',tex:true},
    {t:'arrow',x1:330,y1:85,x2:440,y2:85},
    {t:'box',x:440,y:53,w:140,h:64,label:'S_2',tex:true},
    {t:'arrow',x1:580,y1:85,x2:700,y2:85},
    {t:'text',x:130,y:71,label:'x[n]',tex:true,fs:16},
    {t:'text',x:385,y:71,label:'w[n]',tex:true,fs:15,color:C.mid},
    {t:'text',x:650,y:71,label:'y[n]',tex:true,fs:16}
  ]}),
  parts:['Escreva a relação entrada–saída global da ligação em série, $y[n]$ em função apenas de $x[n]$.',
         '$S_1$ e $S_2$ são ambos lineares e ambos invariantes no tempo. Argumente diretamente a partir das definições que uma ligação em série de dois sistemas lineares é linear, e que uma ligação em série de dois sistemas invariantes no tempo é invariante no tempo.',
         'Verifique as duas conclusões diretamente a partir da relação encontrada na parte (a).'],
  sol:'<b>Dados.</b> Dois sistemas lineares e invariantes no tempo ligados em série.<br>'
     +'<b>Pedido.</b> A relação global, e se as duas propriedades de fechamento valem em geral e neste caso.<br>'
     +'<b>Método.</b> Substitua a saída de $S_1$ em $S_2$ para obter uma única relação entrada-saída. Teste essa relação diretamente e depois use as definições para enunciar quais propriedades uma ligação em série preserva.<br>'
     +'<b>Solução — parte (a).</b> $y[n]=2w[n]=2\\big(x[n]-x[n-1]\\big)=2x[n]-2x[n-1]$.<br>'
     +'<b>Solução — parte (b), linearidade.</b> Escreva o sistema global como $T\\{x\\}=S_2\\{S_1\\{x\\}\\}$. Como $S_1$ é linear, $S_1\\{ax_1+bx_2\\}=aS_1\\{x_1\\}+bS_1\\{x_2\\}$. Aplicar $S_2$, também linear, a essa soma dá $S_2\\big(aS_1\\{x_1\\}+bS_1\\{x_2\\}\\big)=aS_2\\{S_1\\{x_1\\}\\}+bS_2\\{S_1\\{x_2\\}\\}=aT\\{x_1\\}+bT\\{x_2\\}$. Logo $T$ é linear.<br>'
     +'<b>Solução — parte (b), invariância no tempo.</b> Como $S_1$ é invariante no tempo, $S_1\\{x[n-n_0]\\}=w[n-n_0]$, onde $w=S_1\\{x\\}$. Como $S_2$ é invariante no tempo, $S_2\\{w[n-n_0]\\}=y[n-n_0]$, onde $y=S_2\\{w\\}$. Encadeando os dois, $T\\{x[n-n_0]\\}=S_2\\{S_1\\{x[n-n_0]\\}\\}=S_2\\{w[n-n_0]\\}=y[n-n_0]=T\\{x\\}[n-n_0]$. Logo $T$ é invariante no tempo.<br>'
     +'<b>Solução — parte (c).</b> $T\\{x\\}[n]=2x[n]-2x[n-1]$ é claramente uma combinação linear de duas amostras da entrada. Para a invariância no tempo, $T\\{x[n-n_0]\\}=2x[n-n_0]-2x[n-1-n_0]$, e $T\\{x\\}[n-n_0]$, obtido colocando $n-n_0$ no lugar de $n$ em $2x[n]-2x[n-1]$, é $2x[n-n_0]-2x[n-n_0-1]$ — a mesma expressão.<br>'
     +'<b>Verificação.</b> Um exemplo numérico: com $x[n]=1,3,2$ em $n=0,1,2$ e zero nos demais pontos, $w[n]=x[n]-x[n-1]$ dá $w[0]=1$, $w[1]=2$, $w[2]=-1$, e $y[n]=2w[n]$ dá $y[0]=2$, $y[1]=4$, $y[2]=-2$; a fórmula direta dá os mesmos três valores, $2(1)-2(0)=2$, $2(3)-2(1)=4$, $2(2)-2(3)=-2$. O argumento geral da parte (b) nunca usou a forma específica de $S_1$ ou de $S_2$, apenas que cada um era linear e invariante no tempo, logo vale para qualquer par desse tipo, e não só para uma diferença seguida de um ganho.',
  err:'Admitir os argumentos de fechamento da parte (b) sem dizer qual propriedade de $S_1$ e qual propriedade de $S_2$ foi usada em cada ponto. A demonstração precisa da linearidade dos dois sistemas, ou da invariância no tempo dos dois sistemas, citada explicitamente, uma vez para cada estágio da cadeia.',
  teach:'Confira as hipóteses de cada resultado de fechamento. A linearidade da série exige que os dois estágios sejam lineares, e a invariância no tempo da série exige que os dois estágios sejam invariantes no tempo.' },

{ id:'D2-18', module:'M2', type:'p-connect',
  stem:'Dois sistemas estão ligados em paralelo, ambos atuando sobre a mesma entrada e com as saídas somadas: $S_1$ é o sistema identidade, $y_1[n]=x[n]$; $S_2$ é um atraso unitário, $y_2[n]=x[n-1]$.',
  figure:()=>P.blocks({w:820,h:230,items:[
    {t:'arrow',x1:50,y1:60,x2:190,y2:60},
    {t:'box',x:190,y:28,w:140,h:64,label:'S_1',tex:true},
    {t:'arrow',x1:330,y1:60,x2:440,y2:60},
    {t:'text',x:130,y:46,label:'x[n]',tex:true,fs:16},
    {t:'text',x:400,y:46,label:'y_1[n]',tex:true,fs:14,color:C.slate},
    {t:'arrow',x1:50,y1:190,x2:190,y2:190},
    {t:'box',x:190,y:158,w:140,h:64,label:'S_2',tex:true},
    {t:'arrow',x1:330,y1:190,x2:440,y2:190},
    {t:'text',x:130,y:176,label:'x[n]',tex:true,fs:16},
    {t:'text',x:400,y:176,label:'y_2[n]',tex:true,fs:14,color:C.slate}
  ]}),
  parts:['Escreva a relação entrada–saída global da ligação em paralelo.',
         '$S_1$ e $S_2$ são ambos causais e ambos estáveis no sentido BIBO. Argumente diretamente a partir das definições que uma ligação em paralelo de dois sistemas causais é causal, e que uma ligação em paralelo de dois sistemas estáveis no sentido BIBO é estável no sentido BIBO.',
         'Confirme as duas conclusões diretamente para esta combinação particular.'],
  sol:'<b>Dados.</b> Dois sistemas causais e estáveis ligados em paralelo.<br>'
     +'<b>Pedido.</b> A relação global, e se as duas propriedades de fechamento valem em geral e neste caso.<br>'
     +'<b>Método.</b> Some as saídas dos dois ramos para formar a relação em paralelo. Aplique a superposição para a linearidade, desloque os dois ramos para a invariância no tempo, examine as duas faixas de instantes da entrada para a causalidade e some seus limitantes de saída para a estabilidade.<br>'
     +'<b>Solução — parte (a).</b> $y[n]=y_1[n]+y_2[n]=x[n]+x[n-1]$.<br>'
     +'<b>Solução — parte (b), causalidade.</b> Se $S_1$ é causal, $y_1[n]$ depende apenas de $x[k]$ para $k\\le n$; se $S_2$ é causal, $y_2[n]$ também depende apenas de $x[k]$ para $k\\le n$. Portanto a soma $y[n]=y_1[n]+y_2[n]$ depende apenas de $x[k]$ para $k\\le n$, logo também é causal.<br>'
     +'<b>Solução — parte (b), estabilidade.</b> Se $|x[n]|\\le B$ para todo $n$ e $S_1$ é estável, existe um $M_1$ finito com $|y_1[n]|\\le M_1$ para todo $n$; se $S_2$ é estável, existe um $M_2$ finito com $|y_2[n]|\\le M_2$. Então $|y[n]|\\le|y_1[n]|+|y_2[n]|\\le M_1+M_2<\\infty$ pela desigualdade triangular, logo a soma também é limitada.<br>'
     +'<b>Solução — parte (c).</b> $y[n]=x[n]+x[n-1]$ usa apenas os instantes $n$ e $n-1$, nenhum deles posterior a $n$: causal. Se $|x[n]|\\le B$, então $|y[n]|\\le|x[n]|+|x[n-1]|\\le2B<\\infty$: estável, com o limitante $M_1+M_2=B+B=2B$ coincidindo exatamente com o argumento geral.<br>'
     +'<b>Verificação.</b> Um exemplo numérico: com $x[n]=2,-1,3$ em $n=0,1,2$ e zero nos demais pontos, $y[0]=x[0]+x[-1]=2+0=2$, $y[1]=x[1]+x[0]=-1+2=1$, $y[2]=x[2]+x[1]=3-1=2$; todos os valores ficam bem abaixo de $2B$ para $B=3$, pois $2\\cdot3=6$. O argumento geral de causalidade da parte (b) não usou nada sobre $S_1$ e $S_2$ além de cada um ser causal, logo vale igualmente para uma ligação em paralelo de quaisquer dois sistemas causais, e não só para a identidade e um atraso.',
  err:'Limitar a soma em paralelo por $|y[n]|\\le2\\max(M_1,M_2)$ em vez de $M_1+M_2$. O limitante que decorre da desigualdade triangular é a soma dos dois limitantes individuais, não o dobro do maior, e usar o limitante errado pode subestimar o tamanho da saída combinada.',
  teach:'Enuncie o argumento de causalidade antes de escrever fórmulas: cada ramo depende apenas de valores presentes e passados da entrada, logo a soma deles também.' },

{ id:'D2-19', module:'M2', type:'p-connect',
  stem:'O sistema abaixo é construído com realimentação: $$y[n]=x[n]-a\\,y[n-1],$$ em que $a$ é uma constante real; a saída retorna por um ganho $a$ e um atraso de uma amostra e entra com sinal algébrico negativo.',
  figure:()=>P.blocks({w:700,h:250,items:[
    {t:'arrow',x1:50,y1:90,x2:226,y2:90},
    {t:'sum',x:240,y:90},
    {t:'arrow',x1:254,y1:90,x2:640,y2:90},
    {t:'dot',x:520,y:90,r:4},
    {t:'text',x:130,y:76,label:'x[n]',tex:true,fs:17},
    {t:'text',x:590,y:76,label:'y[n]',tex:true,fs:17},
    {t:'line',d:'M520,90 V200 H469'},
    {t:'line',d:'M460,200 l9,-4.5 v9 Z M462,200 l6,-3 v6 Z M464,200 l3,-1.5 v3 Z'},
    {t:'box',x:340,y:176,w:120,h:48,label:'a\\,z^{-1}',tex:true},
    {t:'line',d:'M340,200 H240 V113'},
    {t:'line',d:'M240,104 l-4.5,9 h9 Z M240,106 l-3,6 h6 Z M240,108 l-1.5,3 h3 Z'},
    {t:'text',x:262,y:130,label:'-',tex:true,fs:18,color:C.ink}
  ]}),
  parts:['Determine se o sistema é sem memória, causal e linear, para qualquer valor real de $a$.',
         'Itere a recursão para expressar $y[n]$ como uma soma envolvendo apenas $x[n],x[n-1],x[n-2],\\dots$, supondo $y[k]\\to0$ quando $k\\to-\\infty$.',
         'Usando a soma da parte (b), enuncie a condição sobre $a$ sob a qual o sistema é estável no sentido BIBO, e justifique-a.'],
  sol:'<b>Dados.</b> Um sistema recursivo de primeira ordem com ganho de realimentação $a$.<br>'
     +'<b>Pedido.</b> Três das cinco propriedades diretamente, e a condição de estabilidade a partir da relação expandida.<br>'
     +'<b>Método.</b> Use a recursão para testar memória, causalidade e linearidade. Itere a recursão para expressar a saída como uma soma ponderada de entradas passadas e depois some os pesos em valor absoluto para obter a condição de estabilidade.<br>'
     +'<b>Solução — parte (a).</b> A saída em $n$ usa $y[n-1]$, que pela mesma relação depende de $x[n-1],x[n-2],\\dots$ — todo o passado da entrada. <b>Com memória.</b> Como $y[n]$ depende apenas de $x[n]$ e, por meio de $y[n-1]$, do passado, nunca de uma amostra futura, o sistema é <b>causal</b>. A recursão é uma combinação linear de $x[n]$ e $y[n-1]$ sem produto nem potência de nenhum deles, logo, por indução, o mapeamento de $x$ para $y$ é <b>linear</b>.<br>'
     +'<b>Solução — parte (b).</b> Iterando uma vez, $y[n]=x[n]-a\\,y[n-1]=x[n]-a\\big(x[n-1]-a\\,y[n-2]\\big)=x[n]-a\\,x[n-1]+a^{2}y[n-2]$. Repetindo $N$ vezes,$$y[n]=\\sum_{k=0}^{N-1}(-a)^{k}x[n-k]+(-a)^{N}y[n-N].$$Quando $N\\to\\infty$, $y[n-N]\\to0$ por hipótese, logo$$y[n]=\\sum_{k=0}^{\\infty}(-a)^{k}\\,x[n-k].$$'
     +'<b>Solução — parte (c).</b> Se $|x[n]|\\le B$ para todo $n$, então $|y[n]|\\le B\\displaystyle\\sum_{k=0}^{\\infty}|a|^{k}$, uma série geométrica que converge exatamente quando $|a|<1$, o que dá $|y[n]|\\le\\dfrac{B}{1-|a|}<\\infty$. <b>Estável no sentido BIBO se e somente se $|a|<1$.</b> Quando $|a|\\ge1$, os termos $(-a)^k$ não decaem: com $a=-1$, a recursão se torna $y[n]=x[n]+y[n-1]$, a soma cumulativa, e $x[n]=u[n]$, limitada por $1$, dá $y[n]=n+1\\to\\infty$.<br>'
     +'<b>Verificação.</b> A série geométrica é confirmada em $a=0.5$: $\\sum_{k=0}^{\\infty}(0.5)^k=2$, logo o limitante da estabilidade é $B/(1-0.5)=2B$. Executando a recursão diretamente para $a=0.5$, $x[n]=u[n]$, a partir de $y[-1]=0$: $y[0]=1-0.5(0)=1$, $y[1]=1-0.5(1)=0.5$, $y[2]=1-0.5(0.5)=0.75$, $y[3]=1-0.5(0.75)=0.625$ — todos os valores ficam bem abaixo de $2$, coerentes com o limitante. Para $a=-1$, a mesma recursão a partir de $y[-1]=0$ dá $y[0]=1,y[1]=2,y[2]=3$, igual a $n+1$ exatamente.',
  err:'Declarar o sistema instável para todo valor de $a$, com o argumento de que ele tem memória infinita. A memória infinita, sozinha, não decide a estabilidade; quem decide é a convergência da série geométrica da parte (c), e ela converge para todo um intervalo aberto de $a$.',
  teach:'Calcule a recursão para valores de $a$ dos dois lados da fronteira de estabilidade. As sequências numéricas devem concordar com a condição da série geométrica.' },

{ id:'D2-20', module:'M2', type:'p-connect',
  stem:'Dois sistemas estão ligados em série: $S_1$ é um modulador, $w(t)=x(t)\\cos(t)$; $S_2$ é um atraso fixo de um segundo, $y(t)=w(t-1)$.',
  figure:()=>P.blocks({w:820,h:170,items:[
    {t:'arrow',x1:50,y1:85,x2:190,y2:85},
    {t:'box',x:190,y:53,w:140,h:64,label:'\\times\\cos t',tex:true},
    {t:'arrow',x1:330,y1:85,x2:440,y2:85},
    {t:'box',x:440,y:53,w:140,h:64,label:'\\text{atraso }1',tex:true},
    {t:'arrow',x1:580,y1:85,x2:700,y2:85},
    {t:'text',x:130,y:71,label:'x(t)',tex:true,fs:16},
    {t:'text',x:385,y:71,label:'w(t)',tex:true,fs:15,color:C.mid},
    {t:'text',x:650,y:71,label:'y(t)',tex:true,fs:16}
  ]}),
  parts:['Determine se $S_1$, tomado isoladamente, é invariante no tempo.',
         'Determine se $S_2$, tomado isoladamente como um sistema com entrada $w$ e saída $y$, é invariante no tempo.',
         'Escreva a relação global da ligação em série e determine se ela é invariante no tempo. Se falhar, justifique com um contraexemplo.',
         'Determine se a ligação global é linear, usando o fato de que uma ligação em série de dois sistemas lineares é linear.'],
  sol:'<b>Dados.</b> Um ganho variante no tempo em série com um atraso puro.<br>'
     +'<b>Pedido.</b> Se a invariância no tempo sobrevive à ligação, sabendo que um dos dois sistemas, sozinho, não a possui.<br>'
     +'<b>Método.</b> Teste $S_1$ e $S_2$ separadamente. Depois substitua suas regras para formar a ligação em série e passe o mesmo contraexemplo de entrada deslocada pelos dois estágios.<br>'
     +'<b>Solução — parte (a).</b> Seja $x_1(t)=1$ para todo $t$, logo $w_1(t)=\\cos(t)$. Desloque por $t_0=\\pi/2$: como $x_1$ é constante, a entrada deslocada é de novo $x_2(t)=1$, e $S_1\\{x_2\\}(t)=\\cos(t)$. Mas $w_1(t-\\pi/2)=\\cos(t-\\pi/2)=\\sin(t)$. Em $t=0$: $\\cos(0)=1\\neq0=\\sin(0)$. <b>$S_1$ sozinho não é invariante no tempo.</b><br>'
     +'<b>Solução — parte (b).</b> Um atraso puro apenas realoca seu argumento: $S_2\\{w(t-t_0)\\}=w(t-t_0-1)=w\\big((t-1)-t_0\\big)=y(t-t_0)$, para qualquer sinal $w$ e qualquer $t_0$. <b>$S_2$ sozinho é invariante no tempo.</b><br>'
     +'<b>Solução — parte (c).</b> A relação da série é $y(t)=w(t-1)=x(t-1)\\cos(t-1)$. Usando $x_1(t)=1$ da parte (a): $y_1(t)=\\cos(t-1)$. Com o mesmo deslocamento $t_0=\\pi/2$ e $x_2(t)=x_1(t-\\pi/2)=1$: $T\\{x_2\\}(t)=x_2(t-1)\\cos(t-1)=\\cos(t-1)$, pois $x_2$ é a mesma constante $1$. Mas $y_1(t-\\pi/2)=\\cos\\big((t-\\pi/2)-1\\big)=\\cos(t-1-\\pi/2)=\\sin(t-1)$. Em $t=1$: $T\\{x_2\\}(1)=\\cos(0)=1$, enquanto $y_1(1-\\pi/2)=\\sin(0)=0$. Como $1\\neq0$, <b>a ligação em série não é invariante no tempo.</b><br>'
     +'<b>Solução — parte (d).</b> $S_1$ é linear, pois multiplicar pela função fixa $\\cos(t)$ é linear em $x$; $S_2$ é linear, pois um atraso puro é linear. Uma ligação em série de dois sistemas lineares é linear. <b>A ligação global é linear.</b> Isso se confirma diretamente: $T\\{x\\}(t)=x(t-1)\\cos(t-1)$ é uma função fixa de $t$ multiplicada por uma amostra realocada de $x$, sem produto nem potência do próprio $x$.<br>'
     +'<b>Verificação.</b> $S_2$ apenas atrasa sua entrada, logo atrasa as respostas diferentes produzidas por $S_1$ sem torná-las iguais. Os valores $\\cos(0)=1$ e $\\sin(0)=0$ continuam diferentes depois do atraso adicional.',
  err:'Concluir que a ligação em série tem de ser invariante no tempo porque $S_2$ é. Um único estágio invariante no tempo não pode restaurar uma propriedade que outro estágio da mesma cadeia já perdeu.',
  teach:'Use este exemplo para separar os resultados de fechamento. Os dois estágios são lineares, logo a ligação em série é linear. Um estágio não é invariante no tempo, logo a ligação não é invariante no tempo.' },

/* ----------------------------------------------------------------------
   Full-length questions. One system, all five properties, each answer
   carrying its own proof or its own counterexample.
   ---------------------------------------------------------------------- */

{ id:'D2-21', module:'M2', type:'full', src:'MT1 Q2',
  stem:'Considere a seguinte relação entre a entrada e a saída de um sistema$$y[n]=\\sum_{k=0}^{n+2}\\sin\\!\\left(\\tfrac{\\pi}{6}k\\right)x[k].$$',
  parts:['Determine se o sistema é sem memória.',
         'Determine se o sistema é linear.',
         'Determine se o sistema é invariante no tempo.',
         'Determine se o sistema é causal.',
         'Determine se o sistema é estável. Justifique todas as respostas; uma resposta sem justificativa não recebe pontos.'],
  sol:'<b>Dados.</b> Uma soma ponderada cumulativa cujo limite inferior é fixo em $k=0$ e cujo limite superior vai até $n+2$.<br>'
     +'<b>Pedido.</b> As cinco propriedades, cada uma com uma demonstração ou um contraexemplo.<br>'
     +'<b>Método.</b> Use os limites da soma para testar memória e causalidade. Aplique a superposição para a linearidade. Use impulsos deslocados para testar a invariância no tempo e escolha uma entrada que acompanhe os sinais algébricos dos pesos para testar a estabilidade.<br>'
     +'<b>Solução — (i) sem memória.</b> <b>Não.</b> $y[n]$ reúne todas as amostras de $k=0$ a $k=n+2$, logo depende de valores de $x$ em índices diferentes de $n$. Por exemplo, $y[3]$ usa de $x[0]$ a $x[5]$.<br>'
     +'<b>Solução — (ii) linear.</b> <b>Sim.</b> Para $x[k]=\\alpha x_1[k]+\\beta x_2[k]$,$$y[n]=\\sum_{k=0}^{n+2}\\sin\\!\\left(\\tfrac{\\pi}{6}k\\right)\\{\\alpha x_1[k]+\\beta x_2[k]\\}=\\alpha y_1[n]+\\beta y_2[n],$$porque uma soma finita de termos multiplicados por constantes se separa. Os pesos não envolvem $x$, logo nada não linear entra.<br>'
     +'<b>Solução — (iii) invariante no tempo.</b> <b>Não.</b> Tome $x[n]=\\delta[n]$. Só $k=0$ sobrevive, e $\\sin(0)=0$, logo $y[n]=0$ para todo $n\\ge-2$. Agora tome $x_1[n]=\\delta[n-1]$, um atraso de um. Só $k=1$ sobrevive, o que dá$$y_1[n]=\\sin\\!\\left(\\tfrac{\\pi}{6}\\right)=\\tfrac12\\quad\\text{para }n\\ge-1.$$Se o sistema fosse invariante no tempo, $y_1[n]$ seria igual a $y[n-1]=0$. Não é, logo o sistema não é invariante no tempo. Tanto o peso que depende de $k$ quanto o limite inferior fixo são responsáveis.<br>'
     +'<b>Solução — (iv) causal.</b> <b>Não.</b> O limite superior $n+2$ alcança duas amostras no futuro: $y[0]$ usa $x[1]$ e $x[2]$.<br>'
     +'<b>Solução — (v) estável.</b> <b>Não.</b> Escolha a entrada limitada $x[k]=\\operatorname{sgn}\\!\\left(\\sin\\!\\left(\\tfrac{\\pi}{6}k\\right)\\right)$, de modo que $|x[k]|\\le1$. Cada termo da soma passa a ser $\\left|\\sin\\!\\left(\\tfrac{\\pi}{6}k\\right)\\right|\\ge0$, e em cada período de $12$ amostras os termos somam uma quantidade positiva fixa. Portanto a soma cumulativa cresce sem limite quando $n\\to\\infty$, e uma entrada limitada produziu uma saída ilimitada.<br>'
     +'<b>Verificação.</b> As entradas da parte (iii) diferem apenas por um atraso, logo suas respostas diferentes provam que o peso variável quebra a invariância no tempo. Para a estabilidade, os pesos em valor absoluto não decaem e não têm soma finita. Portanto a janela crescente pode produzir uma saída ilimitada.',
  err:'Declarar o sistema estável porque $\\left|\\sin\\!\\left(\\tfrac{\\pi}{6}k\\right)\\right|\\le1$ limita cada termo. Cada termo ser limitado nada diz quando o número de termos cresce com $n$; a estabilidade exige que os pesos sejam absolutamente somáveis, e um peso limitado que não decai nunca é.',
  teach:'Na parte (iii), exija o par de impulsos deslocados. Um peso que depende de $k$ sugere a falha, mas são as duas respostas diferentes que a provam.' },

{ id:'D2-22', module:'M2', type:'full', src:'MT1 Q2',
  stem:'Considere a seguinte relação entrada-saída de um sistema.$$y(t)=(t+2)\\,x(t-3)$$',
  parts:['Determine se o sistema é sem memória.',
         'Determine se o sistema é linear.',
         'Determine se o sistema é invariante no tempo.',
         'Determine se o sistema é causal.',
         'Determine se o sistema é estável. Justifique todas as respostas.'],
  sol:'<b>Dados.</b> Um atraso de três segundos seguido da multiplicação pela rampa $t+2$.<br>'
     +'<b>Pedido.</b> As cinco propriedades.<br>'
     +'<b>Método.</b> Trate separadamente o atraso e o ganho dependente do tempo. O atraso determina memória e causalidade. Aplique a superposição para a linearidade, use uma entrada constante para a invariância no tempo e use uma entrada constante limitada para testar a estabilidade do ganho ilimitado.<br>'
     +'<b>Solução — (i) sem memória.</b> <b>Não.</b> $y(t)$ é formado a partir de $x(t-3)$, um valor três segundos no passado, e não de $x(t)$.<br>'
     +'<b>Solução — (ii) linear.</b> <b>Sim.</b> Para $x=\\alpha x_1+\\beta x_2$,$$y(t)=(t+2)\\{\\alpha x_1(t-3)+\\beta x_2(t-3)\\}=\\alpha y_1(t)+\\beta y_2(t).$$Multiplicar por uma função fixa de $t$ é uma operação linear sobre $x$: o fator nunca envolve o próprio $x$.<br>'
     +'<b>Solução — (iii) invariante no tempo.</b> <b>Não.</b> Tome $x(t)=u(t)$, logo $y(t)=(t+2)u(t-3)$. Agora atrase a entrada de um segundo, $x_1(t)=u(t-1)$, o que dá$$y_1(t)=(t+2)u(t-4).$$A resposta atrasada é $y(t-1)=(t+1)u(t-4)$. As duas concordam quanto ao instante em que começam, mas não quanto à amplitude — em $t=5$, $y_1(5)=7$, enquanto $y(4)=6$ —, logo o sistema não é invariante no tempo.<br>'
     +'<b>Solução — (iv) causal.</b> <b>Sim.</b> $y(t)$ usa apenas $x(t-3)$, e $t-3<t$ para todo $t$. Nenhum valor futuro é lido.<br>'
     +'<b>Solução — (v) estável.</b> <b>Não.</b> A entrada limitada $x(t)=1$ para todo $t$ dá $y(t)=t+2$, que cresce sem limite quando $t\\to\\infty$. Uma entrada limitada produziu uma saída ilimitada.<br>'
     +'<b>Verificação.</b> As duas falhas têm uma causa e os dois acertos, outra. O fator $t+2$ é uma função de $t$, e é isso que quebra a invariância no tempo, e é ilimitado, e é isso que quebra a estabilidade; o atraso de $3$ é o que torna o sistema causal e com memória, e não tem culpa de nenhuma das falhas. Trocar $t+2$ pela constante $2$ deixaria um sistema invariante no tempo e estável, com (i) e (iv) inalterados.',
  err:'Declarar o sistema não linear por causa do fator $t+2$. A linearidade é testada em $x$, não em $t$: um coeficiente que depende do tempo continua sendo um coeficiente, e multiplicar por ele preserva tanto a aditividade quanto a homogeneidade.',
  teach:'Compare os ganhos $t+2$ e $\\cos t$. Os dois dependem do tempo, mas só $t+2$ é ilimitado. Isso separa a invariância no tempo da estabilidade.' },

{ id:'D2-23', module:'M2', type:'full', src:'MT1 Q2',
  stem:'Considere a seguinte relação entre a entrada e a saída de um sistema$$y(t)=\\Od\\{x(t)\\}=\\tfrac12[x(t)-x(-t)].$$',
  parts:['Determine se o sistema é sem memória.',
         'Determine se o sistema é linear.',
         'Determine se o sistema é invariante no tempo.',
         'Determine se o sistema é causal.',
         'Determine se o sistema é estável. Justifique todas as respostas.'],
  sol:'<b>Dados.</b> O sistema que devolve a parte ímpar de sua entrada.<br>'
     +'<b>Pedido.</b> As cinco propriedades.<br>'
     +'<b>Método.</b> Compare o instante refletido da entrada, $-t$, com $t$ para memória e causalidade. Aplique a superposição para a linearidade, use um degrau deslocado para a invariância no tempo e limite os dois termos para a estabilidade.<br>'
     +'<b>Solução — (i) sem memória.</b> <b>Não.</b> $y(t)$ precisa de $x(-t)$ além de $x(t)$, e para $t\\ne0$ esses são valores em dois instantes diferentes. Por exemplo, $y(2)=\\tfrac12[x(2)-x(-2)]$.<br>'
     +'<b>Solução — (ii) linear.</b> <b>Sim.</b> A reflexão e a subtração são ambas lineares:$$\\tfrac12[\\{\\alpha x_1(t)+\\beta x_2(t)\\}-\\{\\alpha x_1(-t)+\\beta x_2(-t)\\}]=\\alpha y_1(t)+\\beta y_2(t).$$'
     +'<b>Solução — (iii) invariante no tempo.</b> <b>Não.</b> Tome $x(t)=u(t)$, logo $y(t)=\\tfrac12[u(t)-u(-t)]$, que vale $+\\tfrac12$ para $t>0$ e $-\\tfrac12$ para $t<0$. Agora atrase de um, $x_1(t)=u(t-1)$, o que dá$$y_1(t)=\\tfrac12[u(t-1)-u(-t-1)],$$que vale $+\\tfrac12$ para $t>1$, $-\\tfrac12$ para $t<-1$ e $0$ entre eles. A resposta atrasada $y(t-1)$ vale $+\\tfrac12$ para $t>1$ e $-\\tfrac12$ para $t<1$, sem nenhum trecho nulo. Em $t=0$ as duas diferem, $y_1(0)=0$ contra $y(-1)=-\\tfrac12$, logo o sistema não é invariante no tempo.<br>'
     +'<b>Solução — (iv) causal.</b> <b>Não.</b> Para $t<0$ a reflexão lê o futuro: $y(-2)=\\tfrac12[x(-2)-x(2)]$ precisa de $x(2)$, quatro segundos à frente.<br>'
     +'<b>Solução — (v) estável.</b> <b>Sim.</b> Se $|x(t)|\\le B$ para todo $t$, então$$|y(t)|\\le\\tfrac12\\{|x(t)|+|x(-t)|\\}\\le\\tfrac12(B+B)=B,$$logo a saída é limitada pelo mesmo limitante da entrada.<br>'
     +'<b>Verificação.</b> Na parte (iii), a entrada deslocada dá um intervalo nulo que a saída deslocada não tem. A reflexão continua centrada na origem enquanto o deslocamento da entrada move o sinal, logo as duas operações não comutam.',
  err:'Responder à parte (v) com “não”, com o argumento de que o sistema lê o futuro e por isso não pode ser bem-comportado. Causalidade e estabilidade são independentes: este sistema é ao mesmo tempo estável e não causal, e o limitante $|y|\\le B$ vale independentemente do que o sistema faz com o eixo do tempo.',
  teach:'Compare este resultado com o sistema da parte par. Os dois têm as mesmas cinco propriedades e o mesmo limitante de saída.' },

{ id:'D2-24', module:'M2', type:'full', src:'MT1 Q2',
  stem:'Considere a seguinte relação entre a entrada e a saída de um sistema$$y[n]=x[n]\\,x[n-2].$$',
  parts:['Determine se o sistema é sem memória.',
         'Determine se o sistema é linear.',
         'Determine se o sistema é invariante no tempo.',
         'Determine se o sistema é causal.',
         'Determine se o sistema é estável. Justifique todas as respostas.'],
  sol:'<b>Dados.</b> Um sistema que multiplica cada amostra pela amostra duas posições atrás dela.<br>'
     +'<b>Pedido.</b> As cinco propriedades.<br>'
     +'<b>Método.</b> Compare os dois índices da entrada para memória e causalidade. Use duas entradas para testar a aditividade, desloque os dois índices juntos para a invariância no tempo e limite o produto para a estabilidade.<br>'
     +'<b>Solução — (i) sem memória.</b> <b>Não.</b> $y[n]$ precisa de $x[n-2]$ além de $x[n]$.<br>'
     +'<b>Solução — (ii) linear.</b> <b>Não.</b> Tome $x_1[n]=\\delta[n]$ e $x_2[n]=\\delta[n-2]$. Cada uma, sozinha, dá saída nula, pois os dois fatores nunca são não nulos no mesmo índice: $y_1[n]=y_2[n]=0$. A soma delas, $x[n]=\\delta[n]+\\delta[n-2]$, dá$$y[n]=\\{\\delta[n]+\\delta[n-2]\\}\\{\\delta[n-2]+\\delta[n-4]\\}=\\delta[n-2],$$porque o termo $\\delta[n-2]\\delta[n-2]$ sobrevive. A aditividade exigiria $y[n]=y_1[n]+y_2[n]=0$, e isso não vale.<br>'
     +'<b>Solução — (iii) invariante no tempo.</b> <b>Sim.</b> Seja $x_1[n]=x[n-n_0]$. Então$$y_1[n]=x_1[n]x_1[n-2]=x[n-n_0]x[n-n_0-2]=y[n-n_0].$$Nenhum coeficiente depende de $n$, logo um deslocamento da entrada produz exatamente o deslocamento da saída.<br>'
     +'<b>Solução — (iv) causal.</b> <b>Sim.</b> A saída em $n$ usa apenas os índices $n$ e $n-2$, nenhum deles no futuro.<br>'
     +'<b>Solução — (v) estável.</b> <b>Sim.</b> Se $|x[n]|\\le B$, então $|y[n]|=|x[n]||x[n-2]|\\le B^{2}$, um limitante finito.<br>'
     +'<b>Verificação.</b> O contraexemplo de (ii) é o que merece confiança, porque o teste fácil falha aqui: só a mudança de escala não expõe o sistema, pois $x\\to2x$ dá $y\\to4y$, o que parece uma falha da homogeneidade, e é, mas a demonstração mais limpa é o par de aditividade acima, em que duas entradas com saída nula produzem juntas uma saída não nula. Note que (iii) e (v) valem apesar de (ii): um sistema não linear pode ser perfeitamente invariante no tempo e perfeitamente estável.',
  err:'Concluir de (ii) que o sistema não pode ser invariante no tempo. Linearidade e invariância no tempo são propriedades independentes; este sistema falha na primeira e satisfaz a segunda, e é exatamente por isso que as duas são testadas separadamente.',
  teach:'Use as duas entradas da parte (ii) para testar a aditividade diretamente. Cada uma dá saída nula, mas a soma delas dá uma saída não nula.' },

{ id:'D2-25', module:'M2', type:'full', src:'MT1 Q2',
  stem:'Considere a seguinte relação entrada-saída de um sistema.$$y(t)=\\int_{-\\infty}^{2t}x(\\tau)\\,\\d\\tau$$',
  parts:['Determine se o sistema é sem memória.',
         'Determine se o sistema é linear.',
         'Determine se o sistema é invariante no tempo.',
         'Determine se o sistema é causal.',
         'Determine se o sistema é estável. Justifique todas as respostas.'],
  sol:'<b>Dados.</b> Uma integral cumulativa cujo limite superior é $2t$, e não $t$.<br>'
     +'<b>Pedido.</b> As cinco propriedades.<br>'
     +'<b>Método.</b> Aplique a superposição à integral para a linearidade. Use o limite superior para memória e causalidade, um impulso deslocado para a invariância no tempo e uma entrada degrau limitada para a estabilidade.<br>'
     +'<b>Solução — (i) sem memória.</b> <b>Não.</b> A saída acumula todo o passado da entrada, logo depende de valores de $x$ em todos os instantes até $2t$.<br>'
     +'<b>Solução — (ii) linear.</b> <b>Sim.</b> A integração é linear:$$\\int_{-\\infty}^{2t}\\{\\alpha x_1(\\tau)+\\beta x_2(\\tau)\\}\\,\\d\\tau=\\alpha y_1(t)+\\beta y_2(t).$$'
     +'<b>Solução — (iii) invariante no tempo.</b> <b>Não.</b> Tome $x(t)=\\delta(t)$, logo $y(t)=u(2t)=u(t)$: o degrau começa em $t=0$. Atrase a entrada de um, $x_1(t)=\\delta(t-1)$, e$$y_1(t)=u(2t-1)=u\\!\\left(t-\\tfrac12\\right),$$que começa em $t=\\tfrac12$. A resposta atrasada $y(t-1)=u(t-1)$ começa em $t=1$. Um atraso de um na entrada produziu um atraso de meio na saída, logo o sistema não é invariante no tempo.<br>'
     +'<b>Solução — (iv) causal.</b> <b>Não.</b> Para $t>0$ o limite superior $2t$ é maior que $t$, logo a saída lê o futuro: $y(1)$ integra $x$ até $\\tau=2$.<br>'
     +'<b>Solução — (v) estável.</b> <b>Não.</b> A entrada limitada $x(t)=1$ dá $y(t)=\\int_{-\\infty}^{2t}\\d\\tau$, que é infinita para todo $t$. Mesmo a entrada limitada $x(t)=u(t)$ dá $y(t)=2t$ para $t>0$, ilimitada.<br>'
     +'<b>Verificação.</b> Na parte (iii), o limite superior $2t$ transforma um atraso de um na entrada num atraso de meio na saída. Trocar o limite superior por $t-3$ preservaria os atrasos da entrada. Isso confirma que o fator $2$ causa as falhas de invariância no tempo e de causalidade, enquanto o intervalo de integração ilimitado causa a instabilidade.',
  err:'Responder à parte (iv) com “sim” porque uma integral só olha para trás. A integral olha para trás a partir de seu limite superior, e aqui esse limite está à frente do instante presente para todo $t>0$.',
  teach:'Compare este sistema com o integrador cujo limite superior é $t$. O limite modificado muda os resultados de invariância no tempo e de causalidade.' },

{ id:'D2-26', module:'M2', type:'full', src:'MT1 Q2',
  stem:'Considere a seguinte relação entre a entrada e a saída de um sistema$$y[n]=n\\,x[n+1].$$',
  parts:['Determine se o sistema é sem memória.',
         'Determine se o sistema é linear.',
         'Determine se o sistema é invariante no tempo.',
         'Determine se o sistema é causal.',
         'Determine se o sistema é estável. Justifique todas as respostas.'],
  sol:'<b>Dados.</b> Um avanço de uma amostra, seguido da multiplicação pelo índice $n$.<br>'
     +'<b>Pedido.</b> As cinco propriedades.<br>'
     +'<b>Método.</b> Use o índice avançado da entrada para memória e causalidade. Aplique a superposição para a linearidade, um impulso deslocado para a invariância no tempo e uma entrada constante limitada para a estabilidade do coeficiente ilimitado.<br>'
     +'<b>Solução — (i) sem memória.</b> <b>Não.</b> $y[n]$ é formado a partir de $x[n+1]$, e não de $x[n]$.<br>'
     +'<b>Solução — (ii) linear.</b> <b>Sim.</b> $n\\{\\alpha x_1[n+1]+\\beta x_2[n+1]\\}=\\alpha y_1[n]+\\beta y_2[n]$. O coeficiente $n$ não envolve $x$.<br>'
     +'<b>Solução — (iii) invariante no tempo.</b> <b>Não.</b> Tome $x[n]=\\delta[n]$, logo $y[n]=n\\,\\delta[n+1]=-\\delta[n+1]$, uma única amostra de valor $-1$ em $n=-1$. Atrase de um, $x_1[n]=\\delta[n-1]$, e$$y_1[n]=n\\,\\delta[n]=0,$$identicamente nula, porque o índice que sobrevive é $n=0$ e o coeficiente ali é zero. A resposta atrasada $y[n-1]=-\\delta[n]$ não é nula, logo o sistema não é invariante no tempo.<br>'
     +'<b>Solução — (iv) causal.</b> <b>Não.</b> $y[n]$ precisa de $x[n+1]$, uma amostra à frente.<br>'
     +'<b>Solução — (v) estável.</b> <b>Não.</b> A entrada limitada $x[n]=1$ para todo $n$ dá $y[n]=n$, que é ilimitada quando $n\\to\\infty$.<br>'
     +'<b>Verificação.</b> Na parte (iii), uma resposta é nula e a outra não, logo não podem ser iguais. As partes (ii) e (v) também confirmam que linearidade não implica estabilidade: a operação é linear em $x$, mas seu coeficiente é ilimitado.',
  err:'Declarar o sistema não linear porque a saída depende de $n$. O teste de linearidade mantém $n$ fixo e varia $x$; um coeficiente que muda com $n$ deixa intactas tanto a aditividade quanto a homogeneidade.',
  teach:'Troque o coeficiente $n$ por $(-1)^{n}$ e repita os testes. O coeficiente continua dependendo de $n$, mas é limitado, logo a estabilidade muda e a invariância no tempo não.' },

{ id:'D2-27', module:'M2', type:'full', src:'MT1 Q2',
  stem:'Considere a seguinte relação entrada-saída de um sistema.$$y(t)=e^{x(t)}$$',
  parts:['Determine se o sistema é sem memória.',
         'Determine se o sistema é linear.',
         'Determine se o sistema é invariante no tempo.',
         'Determine se o sistema é causal.',
         'Determine se o sistema é estável. Justifique todas as respostas.'],
  sol:'<b>Dados.</b> Uma não linearidade sem memória: a saída em cada instante é a exponencial da entrada nesse instante.<br>'
     +'<b>Pedido.</b> As cinco propriedades.<br>'
     +'<b>Método.</b> Aplique o teste da entrada nula para a linearidade. Use o argumento não deslocado da entrada para memória e causalidade, desloque a regra para a invariância no tempo e limite a exponencial na faixa limitada da entrada para a estabilidade.<br>'
     +'<b>Solução — (i) sem memória.</b> <b>Sim.</b> $y(t)$ depende de $x$ no instante $t$ e em nenhum outro.<br>'
     +'<b>Solução — (ii) linear.</b> <b>Não.</b> Use o teste da entrada nula: $x(t)=0$ dá $y(t)=e^{0}=1$, e não $0$. Um sistema linear deve levar o sinal nulo no sinal nulo. A homogeneidade também falha, porque $e^{2x}=(e^{x})^{2}\\ne2e^{x}$ em geral.<br>'
     +'<b>Solução — (iii) invariante no tempo.</b> <b>Sim.</b> Se $x_1(t)=x(t-t_0)$, então $y_1(t)=e^{x(t-t_0)}=y(t-t_0)$. A regra aplicada em cada instante é a mesma regra em todos os instantes.<br>'
     +'<b>Solução — (iv) causal.</b> <b>Sim.</b> Todo sistema sem memória é causal: a saída em $t$ usa apenas a entrada em $t$, que não está no futuro.<br>'
     +'<b>Solução — (v) estável.</b> <b>Sim.</b> Se $|x(t)|\\le B$, então $-B\\le x(t)\\le B$, logo $e^{-B}\\le y(t)\\le e^{B}$ e $|y(t)|\\le e^{B}$, um limitante finito para todo $B$ finito.<br>'
     +'<b>Verificação.</b> O resultado da entrada nula basta para refutar a linearidade, porque $S\\{0\\}=0$ é necessário. O limitante da estabilidade pode depender do limitante $B$ da entrada, mas não depende do tempo, como a estabilidade BIBO exige.',
  err:'Declarar o sistema instável porque $e^{x}$ cresce depressa. A estabilidade pede apenas que toda entrada limitada dê uma saída limitada, e $e^{B}$ é finito para todo $B$ finito. A rapidez com que o limitante cresce com $B$ não faz parte da definição.',
  teach:'Compare este sistema com $y=x^{2}$ e $y=|x|$. Essas não linearidades sem memória têm os mesmos resultados para memória, invariância no tempo, causalidade e estabilidade.' },

{ id:'D2-28', module:'M2', type:'full', src:'MT1 Q2',
  stem:'Considere a seguinte relação entre a entrada e a saída de um sistema$$y[n]=\\sum_{k=n-3}^{n+3}x[k].$$',
  parts:['Determine se o sistema é sem memória.',
         'Determine se o sistema é linear.',
         'Determine se o sistema é invariante no tempo.',
         'Determine se o sistema é causal.',
         'Determine se o sistema é estável. Justifique todas as respostas.'],
  sol:'<b>Dados.</b> Uma soma móvel sobre uma janela de sete amostras centrada em $n$.<br>'
     +'<b>Pedido.</b> As cinco propriedades.<br>'
     +'<b>Método.</b> Escreva a janela finita por extenso para testar memória e causalidade. Aplique a superposição, desloque os dois limites juntos para a invariância no tempo e conte os termos para obter um limitante de estabilidade.<br>'
     +'<b>Solução — (i) sem memória.</b> <b>Não.</b> A janela vai de $x[n-3]$ a $x[n+3]$, sete amostras ao todo.<br>'
     +'<b>Solução — (ii) linear.</b> <b>Sim.</b> Uma soma finita de entradas se separa termo a termo, e não há coeficientes com que se preocupar.<br>'
     +'<b>Solução — (iii) invariante no tempo.</b> <b>Sim.</b> Com $x_1[n]=x[n-n_0]$, substituir $m=k-n_0$ dá$$y_1[n]=\\sum_{k=n-3}^{n+3}x[k-n_0]=\\sum_{m=n-n_0-3}^{n-n_0+3}x[m]=y[n-n_0].$$Os dois limites se deslocam juntos, logo a janela acompanha o sinal.<br>'
     +'<b>Solução — (iv) causal.</b> <b>Não.</b> A janela vai até $n+3$, três amostras à frente do presente.<br>'
     +'<b>Solução — (v) estável.</b> <b>Sim.</b> Se $|x[n]|\\le B$, então $|y[n]|\\le7B$, pois a soma tem exatamente sete termos, qualquer que seja $n$.<br>'
     +'<b>Verificação.</b> O contraste com a soma cumulativa $\\sum_{k=0}^{n}x[k]$ é o ponto central, e ele se resume ao número de termos. Aqui esse número é fixo em sete, logo uma entrada limitada dá uma saída limitada e o argumento de deslocamento de (iii) funciona sem problemas. Lá o número cresce com $n$, e as duas propriedades se perdem.',
  err:'Declarar o sistema instável por analogia com o acumulador. O acumulador é instável porque sua janela cresce; uma janela móvel de comprimento fixo é uma soma finita, e uma soma finita de termos limitados é limitada.',
  teach:'Mova a janela para $k=n-6$ até $k=n$ e repita o teste de causalidade. A janela atrasada não usa amostras futuras e mantém as outras propriedades.' },

{ id:'D2-29', module:'M2', type:'full', src:'MT1 Q2',
  stem:'Considere a seguinte relação entrada-saída de um sistema.$$y(t)=x\\!\\left(\\tfrac{t}{3}\\right)$$',
  parts:['Determine se o sistema é sem memória.',
         'Determine se o sistema é linear.',
         'Determine se o sistema é invariante no tempo.',
         'Determine se o sistema é causal.',
         'Determine se o sistema é estável. Justifique todas as respostas.'],
  sol:'<b>Dados.</b> Uma mudança de escala no tempo pura: a entrada é expandida por um fator três.<br>'
     +'<b>Pedido.</b> As cinco propriedades.<br>'
     +'<b>Método.</b> Compare $t/3$ com $t$ dos dois lados da origem para memória e causalidade. Aplique a superposição, use um pulso deslocado para a invariância no tempo e transfira o limitante da entrada para a saída.<br>'
     +'<b>Solução — (i) sem memória.</b> <b>Não.</b> Para $t\\ne0$ o instante $t/3$ não é $t$, logo a saída em $t$ é um valor que a entrada assumiu em outro instante. Por exemplo, $y(6)=x(2)$.<br>'
     +'<b>Solução — (ii) linear.</b> <b>Sim.</b> Rerrotular o argumento não perturba somas nem multiplicações por constantes: $\\{\\alpha x_1+\\beta x_2\\}\\!\\left(\\tfrac t3\\right)=\\alpha y_1(t)+\\beta y_2(t)$.<br>'
     +'<b>Solução — (iii) invariante no tempo.</b> <b>Não.</b> Tome o pulso retangular $x(t)=u(t)-u(t-1)$, logo $y(t)=u\\!\\left(\\tfrac t3\\right)-u\\!\\left(\\tfrac t3-1\\right)$, um pulso em $0<t<3$. Atrase a entrada de um, $x_1(t)=x(t-1)$, e$$y_1(t)=x_1\\!\\left(\\tfrac t3\\right)=x\\!\\left(\\tfrac t3-1\\right),$$um pulso em $3<t<6$. A resposta atrasada $y(t-1)$ é um pulso em $1<t<4$. Um atraso de um na entrada produziu um atraso de três na saída, logo o sistema não é invariante no tempo.<br>'
     +'<b>Solução — (iv) causal.</b> <b>Não.</b> Para $t<0$ o instante $t/3$ fica à direita de $t$: $y(-6)=x(-2)$, e $-2>-6$, logo a saída lê um valor que a entrada ainda não atingiu.<br>'
     +'<b>Solução — (v) estável.</b> <b>Sim.</b> A saída assume apenas valores que a entrada assume, logo $|x(t)|\\le B$ dá $|y(t)|\\le B$ diretamente.<br>'
     +'<b>Verificação.</b> A parte (iv) é a resposta que os alunos mais erram, e o sinal algébrico de $t$ é o motivo. Para $t>0$ o ponto de leitura $t/3$ está no passado e nada está errado; a falha acontece inteiramente no semieixo negativo. Um instante basta para mostrá-la, e $t=-6$ basta.<br>'
     +'A parte (iii) confirma então a regra geral: uma mudança de escala por $a$ transforma um atraso de $t_0$ num atraso de $t_0/a$, e só $a=1$ o deixa inalterado.',
  err:'Responder à parte (iv) com “sim” depois de conferir apenas $t$ positivo. A definição de causalidade quantifica sobre todo instante, e numa mudança de escala no tempo é no semieixo negativo que ela falha.',
  teach:'Esboce os dois pulsos da parte (iii) no mesmo eixo. Suas posições diferentes mostram que as duas operações de deslocamento no tempo não concordam.' },

{ id:'D2-30', module:'M2', type:'full', src:'MT1 Q2',
  stem:'Considere a seguinte relação entre a entrada e a saída de um sistema$$y(t)=x(t)\\cos(3t).$$',
  parts:['Determine se o sistema é sem memória.',
         'Determine se o sistema é linear.',
         'Determine se o sistema é invariante no tempo.',
         'Determine se o sistema é causal.',
         'Determine se o sistema é estável. Justifique todas as respostas.'],
  sol:'<b>Dados.</b> Um modulador: a entrada é multiplicada por uma portadora fixa.<br>'
     +'<b>Pedido.</b> As cinco propriedades.<br>'
     +'<b>Método.</b> Aplique a superposição à multiplicação pela portadora fixa. Use uma entrada constante e um deslocamento específico para a invariância no tempo. Use o limitante da portadora para a estabilidade e examine o argumento da entrada para memória e causalidade.<br>'
     +'<b>Solução — (i) sem memória.</b> <b>Sim.</b> $y(t)$ usa $x$ apenas no instante $t$; a portadora não é uma entrada.<br>'
     +'<b>Solução — (ii) linear.</b> <b>Sim.</b> $\\{\\alpha x_1(t)+\\beta x_2(t)\\}\\cos(3t)=\\alpha y_1(t)+\\beta y_2(t)$: a multiplicação por uma função fixa de $t$ preserva tanto a aditividade quanto a homogeneidade.<br>'
     +'<b>Solução — (iii) invariante no tempo.</b> <b>Não.</b> Tome $x(t)=1$, logo $y(t)=\\cos(3t)$. Atrase a entrada de $t_0=\\tfrac{\\pi}{3}$; a entrada atrasada continua sendo $x_1(t)=1$, logo $y_1(t)=\\cos(3t)$. A resposta atrasada é$$y(t-t_0)=\\cos(3t-\\pi)=-\\cos(3t),$$o negativo de $y_1(t)$. Um atraso deixou a entrada intacta e mudou a saída, logo o sistema não é invariante no tempo.<br>'
     +'<b>Solução — (iv) causal.</b> <b>Sim.</b> Um sistema sem memória é sempre causal.<br>'
     +'<b>Solução — (v) estável.</b> <b>Sim.</b> $|y(t)|=|x(t)||\\cos(3t)|\\le B\\cdot1=B$.<br>'
     +'<b>Verificação.</b> O contraexemplo de (iii) é do tipo mais forte possível: a entrada é invariante sob o deslocamento, logo qualquer mudança na saída prova a falha. Compare com o sistema $y(t)=(t+2)x(t-3)$, que falha em (iii) pelo mesmo motivo — um coeficiente que depende de $t$ —, mas falha também em (v), porque seu coeficiente é ilimitado, e $\\cos(3t)$ não é.',
  err:'Declarar o sistema não linear porque dois sinais são multiplicados. A linearidade só falha quando a entrada é multiplicada por si mesma ou por outra entrada; aqui um dos fatores é uma função fixa do tempo, que é um coeficiente e nada mais.',
  teach:'O Módulo 5 usa a mesma regra como modulador. Aqui o teste das propriedades mostra que a multiplicação pela portadora é linear, causal e estável, mas não invariante no tempo.' }

]);

/* The practice questions sit at the end of the module. */
window.DRILL_M2 = [

{ id:'m2-drill', module:'M2', nav:'Módulo 2 · exercícios',
  title:'Módulo 2 — exercícios', src:'pp. 11–14',
  objective:'Trinta questões abertas com soluções detalhadas, na forma em que são cobradas.',
  keywords:'exercicios modulo 2 sem memoria linear invariante no tempo causal estavel contraexemplo invertibilidade interconexao serie paralelo realimentacao diagrama de blocos',
  steps:0, blocks:[
  {t:'eyebrow', text:'Módulo 2 · Exercícios D2-01 … D2-30', src:'pp. 11–14'},
  {t:'title', text:'Exercícios'},
  {t:'small', html:'Resolva cada questão no papel antes de abrir a solução. Dê uma demonstração ou um contraexemplo explícito para cada resultado. Use $S\\{0\\}=0$ como teste necessário de linearidade, e use sem memória $\\Rightarrow$ causal como verificação. Numa interconexão, deduza a regra entrada-saída completa antes de testar suas propriedades.'},
  {t:'rule', short:true},
  {t:'drill', module:'M2'}
]}

];
})();
