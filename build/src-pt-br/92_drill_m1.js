/* ==========================================================================
   Practice questions — Module 1.
   The module closes with a pager of thirty open-ended questions. The worked
   solution of every question is hidden until the reader asks for it, so a
   first pass shows the target and not the answer.
   ========================================================================== */
(function(){
const P = PLOT, C = P.COL;
const disc=(f,a,b)=>{const o=[];for(let n=Math.ceil(a);n<=b;n++)o.push([n,f(n)]);return o;};
const seq =(vals,n0)=>vals.map((v,i)=>[n0+i,v]);
const pair=(a,b)=>`<div class="dr-pair"><div>${a}</div><div>${b}</div></div>`;

/* ======================================================================
   MODULE 1 — Signal Foundations
   ====================================================================== */

CONTENT.DRILL = CONTENT.DRILL.concat([

{ id:'D1-01', module:'M1', type:'period', src:'MT1 Q1',
  stem:'Determine se cada sequência abaixo é periódica. Quando for, dê o período fundamental $N_0$.'
      +'$$\\text{(i)}\\;\\;x[n]=\\cos\\!\\left(\\tfrac{5\\pi}{8}n-\\tfrac{\\pi}{6}\\right)\\qquad\\text{(ii)}\\;\\;x[n]=e^{j3n}\\qquad\\text{(iii)}\\;\\;x[n]=\\sin\\!\\left(\\tfrac{\\pi}{6}n\\right)$$',
  parts:['Aplique o teste de periodicidade a cada sequência.',
         'Dê $N_0$ sempre que existir e, caso contrário, explique por que não existe.'],
  sol:'<b>Dados.</b> Três senoides de tempo discreto.<br>'
     +'<b>Pedido.</b> Quais se repetem, e com que período fundamental.<br>'
     +'<b>Método.</b> Uma senoide de tempo discreto só se repete se $x[n]=x[n+N]$ para algum <em>inteiro</em> positivo $N$. Para $\\cos(\\omega_0n+\\phi)$ isso significa $\\cos(\\omega_0n+\\omega_0N+\\phi)=\\cos(\\omega_0n+\\phi)$ para todo $n$, o que vale exatamente quando $\\omega_0N$ é um número inteiro de voltas: $\\omega_0N=2\\pi k$ com $k$ inteiro. Dividindo por $2\\pi N$,$$\\frac{\\omega_0}{2\\pi}=\\frac{k}{N},$$logo a razão deve ser racional. Quando for, $N=\\dfrac{2\\pi}{\\omega_0}k$, e $N_0$ é o valor no menor $k$ positivo que torna $N$ inteiro. A fase $\\phi$ nunca entra no teste.<br>'
     +'<b>Solução — (i).</b> Leia $\\omega_0=\\tfrac{5\\pi}{8}$. Forme a razão:$$\\frac{\\omega_0}{2\\pi}=\\frac{5\\pi/8}{2\\pi}=\\frac{5\\pi}{16\\pi}=\\frac{5}{16}.$$Ela é racional, logo a sequência se repete. Então$$N=\\frac{2\\pi}{\\omega_0}k=\\frac{2\\pi\\cdot8}{5\\pi}k=\\frac{16}{5}k.$$$\\tfrac{16}{5}k$ é inteiro somente quando $5$ divide $16k$. Como $\\gcd(16,5)=1$, isso exige $5\\mid k$, e a menor escolha positiva é $k=5$:$$N_0=\\frac{16\\cdot5}{5}=16.\\quad\\textbf{Periódica.}$$'
     +'<b>Solução — (ii).</b> Aqui $\\omega_0=3$, logo$$\\frac{\\omega_0}{2\\pi}=\\frac{3}{2\\pi}.$$Suponha que isso fosse igual a $\\tfrac{k}{N}$ para inteiros $k,N$. Então $\\pi=\\dfrac{3N}{2k}$ seria racional, e não é. Portanto a razão é irracional, nenhum inteiro $N$ serve, e a sequência <b>não é periódica</b>.<br>'
     +'<b>Solução — (iii).</b> Aqui $\\omega_0=\\tfrac{\\pi}{6}$, logo$$\\frac{\\omega_0}{2\\pi}=\\frac{\\pi/6}{2\\pi}=\\frac{\\pi}{12\\pi}=\\frac{1}{12},$$racional. Então$$N=\\frac{2\\pi}{\\omega_0}k=\\frac{2\\pi\\cdot6}{\\pi}k=12k,$$que já é inteiro em $k=1$, logo $N_0=12$. <b>Periódica.</b><br>'
     +'<b>Verificação.</b> Para (i), substitua $n+16$:$$\\cos\\!\\left(\\tfrac{5\\pi}{8}(n+16)-\\tfrac{\\pi}{6}\\right)=\\cos\\!\\left(\\tfrac{5\\pi}{8}n-\\tfrac{\\pi}{6}+10\\pi\\right)=\\cos\\!\\left(\\tfrac{5\\pi}{8}n-\\tfrac{\\pi}{6}\\right),$$pois $\\tfrac{5\\pi}{8}\\cdot16=10\\pi=5\\cdot2\\pi$ é um número inteiro de voltas. Nenhum inteiro positivo menor serve, porque $\\tfrac{16}{5}k$ é inteiro somente quando $5\\mid k$. Em (ii), amostrar em valores inteiros elimina a repetição que o sinal de tempo contínuo correspondente possui.',
  err:'Transferir a regra de tempo contínuo e informar um período não inteiro, como $2\\pi/3$, para (ii). Um período que não é inteiro não é período de uma sequência.',
  teach:'Peça ao aluno que escreva $\\omega_0/2\\pi$ para os três sinais antes de decidir se são periódicos. Essa razão deve ser racional para que uma senoide de tempo discreto se repita.' },

{ id:'D1-02', module:'M1', type:'period', src:'MT1 Q1',
  stem:'Seja $$x[n]=\\cos\\!\\left(\\tfrac{\\pi}{5}n\\right)+\\sin\\!\\left(\\tfrac{\\pi}{3}n\\right).$$',
  parts:['Mostre que cada termo é periódico e dê seu período.',
         'Determine o período fundamental $N_0$ de $x[n]$ e a frequência fundamental.'],
  sol:'<b>Dados.</b> Uma soma de duas senoides de tempo discreto.<br>'
     +'<b>Pedido.</b> O período fundamental da soma.<br>'
     +'<b>Método.</b> Teste primeiro cada termo, porque a soma só pode se repetir quando os dois termos se repetem. Para cada termo, $\\omega/2\\pi$ deve ser racional, e o período é o menor inteiro $N$ com $\\omega N=2\\pi k$. Depois tome o mínimo múltiplo comum dos dois períodos. Ele é o menor inteiro que contém um número inteiro de períodos de ambos os termos.<br>'
     +'<b>Solução — parte (a).</b> Primeiro termo, $\\omega_1=\\tfrac{\\pi}{5}$:$$\\frac{\\omega_1}{2\\pi}=\\frac{\\pi/5}{2\\pi}=\\frac{1}{10},\\qquad N_1=\\frac{2\\pi}{\\omega_1}k=10k,$$inteiro em $k=1$, logo $N_1=10$. Segundo termo, $\\omega_2=\\tfrac{\\pi}{3}$:$$\\frac{\\omega_2}{2\\pi}=\\frac{\\pi/3}{2\\pi}=\\frac{1}{6},\\qquad N_2=\\frac{2\\pi}{\\omega_2}k=6k,$$inteiro em $k=1$, logo $N_2=6$. As duas razões são racionais, logo os dois termos se repetem.<br>'
     +'<b>Solução — parte (b).</b> Fatore os dois períodos em primos: $10=2\\cdot5$ e $6=2\\cdot3$. O mínimo múltiplo comum toma cada primo com sua maior potência:$$N_0=\\operatorname{lcm}(10,6)=2\\cdot3\\cdot5=30.$$A frequência fundamental é$$\\omega_0=\\frac{2\\pi}{N_0}=\\frac{2\\pi}{30}=\\frac{\\pi}{15}\\;\\text{rad/amostra}.$$'
     +'<b>Verificação.</b> $30/10=3$ e $30/6=5$: o comprimento $30$ contém $3$ períodos inteiros do primeiro termo e $5$ do segundo, logo ambos voltam juntos aos valores iniciais. Nada menor serve: $15$ contém $15/10=1.5$ período do primeiro termo, que não é um número inteiro. Em termos de harmônicas, $\\tfrac{\\pi}{5}=3\\cdot\\tfrac{\\pi}{15}$ e $\\tfrac{\\pi}{3}=5\\cdot\\tfrac{\\pi}{15}$, logo os dois termos são a $3$ª e a $5$ª harmônica de $\\omega_0=\\pi/15$.',
  err:'Multiplicar os dois períodos e obter $60$. O produto é um período, mas só é fundamental quando os períodos são primos entre si. Aqui $10$ e $6$ têm o fator comum $2$.',
  teach:'Peça ao aluno que verifique $N_0$ conferindo que $N_0/N_1$ e $N_0/N_2$ são ambos inteiros e que nenhum candidato menor tem essa propriedade.' },

{ id:'D1-03', module:'M1', type:'period', src:'MT1 Q1',
  stem:'Determine se cada sinal de tempo contínuo é periódico. Quando for, dê $T_0$ e $\\omega_0$.'
      +'$$\\text{(i)}\\;\\;x(t)=\\cos(3t)+\\sin(5t)\\qquad\\text{(ii)}\\;\\;y(t)=\\cos(t)+\\cos(\\sqrt2\\,t)$$',
  parts:['Dê o período de cada termo separadamente.',
         'Determine se a soma se repete e dê $T_0$ quando se repetir.'],
  sol:'<b>Dados.</b> Duas somas de senoides de tempo contínuo.<br>'
     +'<b>Pedido.</b> Se cada soma se repete, e seu período fundamental.<br>'
     +'<b>Método.</b> Toda senoide de tempo contínuo $\\cos(\\omega t)$ é periódica, com $T=2\\pi/|\\omega|$, pois $\\cos(\\omega(t+T))=\\cos(\\omega t+2\\pi)=\\cos(\\omega t)$. Uma soma de dois termos se repete com período $T_0$ somente se $T_0$ for um número inteiro de períodos de cada termo: $T_0=mT_1=nT_2$ com $m,n$ inteiros positivos. Isso exige $T_1/T_2=n/m$ racional, e $T_0$ é então obtido do menor par $(m,n)$ desse tipo.<br>'
     +'<b>Solução — (i).</b> Os períodos dos dois termos são$$T_1=\\frac{2\\pi}{3},\\qquad T_2=\\frac{2\\pi}{5}.$$A razão entre eles é$$\\frac{T_1}{T_2}=\\frac{2\\pi}{3}\\cdot\\frac{5}{2\\pi}=\\frac{5}{3},$$racional, logo a soma se repete. De $T_0=mT_1=nT_2$ precisamos de $\\dfrac{n}{m}=\\dfrac{T_1}{T_2}=\\dfrac53$. Os menores inteiros positivos são $m=3$, $n=5$, logo$$T_0=3T_1=3\\cdot\\frac{2\\pi}{3}=2\\pi=5\\cdot\\frac{2\\pi}{5}=5T_2,\\qquad\\omega_0=\\frac{2\\pi}{T_0}=\\frac{2\\pi}{2\\pi}=1\\;\\text{rad/s}.$$'
     +'<b>Solução — (ii).</b> Os períodos são$$T_1=\\frac{2\\pi}{1}=2\\pi,\\qquad T_2=\\frac{2\\pi}{\\sqrt2}=\\sqrt2\\,\\pi,$$usando $\\dfrac{2}{\\sqrt2}=\\sqrt2$. A razão entre eles é$$\\frac{T_1}{T_2}=\\frac{2\\pi}{\\sqrt2\\,\\pi}=\\frac{2}{\\sqrt2}=\\sqrt2,$$irracional. Nenhum par de inteiros $m,n$ dá $mT_1=nT_2$, logo não existe comprimento comum e a soma <b>não é periódica</b>. Cada termo isolado continua sendo.<br>'
     +'<b>Verificação.</b> Em (i) os dois termos são a $3$ª e a $5$ª harmônica de $\\omega_0=1$: $3=3\\cdot1$ e $5=5\\cdot1$. Como $\\gcd(3,5)=1$, nenhum $\\omega_0$ maior divide as duas frequências, logo $T_0=2\\pi$ não pode ser reduzido. Em (ii) nenhum $\\omega_0$ torna $1$ e $\\sqrt2$ ambos múltiplos inteiros dele, o que é o mesmo que dizer que $\\sqrt2$ é irracional.<br>'
     +'<b>Contraste com o tempo discreto.</b> Em tempo contínuo, é a <em>razão</em> entre duas frequências que deve ser racional. Em tempo discreto, cada frequência precisa antes satisfazer sua própria condição de racionalidade em relação a $2\\pi$.',
  err:'Concluir, de $T_1/T_2$ racional, que $T_0=T_1T_2$. Em (i) isso daria $4\\pi^2/15$, que não é período de nenhum dos termos.',
  teach:'Use o caso (ii) para mostrar que dois sinais periódicos podem ter uma soma que não é periódica. Seus períodos também precisam ter razão racional.' },

{ id:'D1-04', module:'M1', type:'period',
  stem:'Seja $$x(t)=2e^{-0.3t}\\cos(4t),\\qquad t\\in\\mathbb{R},$$uma senoide cuja envoltória é $\\pm2e^{-0.3t}$.',
  parts:['Dê o período $T_0$ da oscilação pura $y(t)=2\\cos(4t)$, o caso $r=0$.',
         'Prove que o próprio $x(t)$ não é periódico, testando a condição necessária $x(0)=x(T)$ para um período candidato $T>0$.',
         'Explique por que nenhum sinal cuja envoltória é estritamente monotônica pode ser periódico.'],
  sol:'<b>Dados.</b> Uma senoide amortecida, com envoltória $2e^{-0.3t}$ e frequência angular de $4$ rad/s.<br>'
     +'<b>Pedido.</b> Se o sinal amortecido se repete.<br>'
     +'<b>Método.</b> Se $x(t)$ fosse periódico com período $T>0$, então $x(t)=x(t+T)$ valeria para <em>todo</em> $t$, em particular em $t=0$. Testar esse único instante basta para descartar a periodicidade.<br>'
     +'<b>Solução — parte (a).</b> $y(t)=2\\cos(4t)$ tem $\\omega_0=4$ rad/s, logo$$T_0=\\frac{2\\pi}{\\omega_0}=\\frac{2\\pi}{4}=\\frac{\\pi}{2}\\;\\text{s}.$$'
     +'<b>Solução — parte (b).</b> Avalie em $t=0$:$$x(0)=2e^{-0.3\\cdot0}\\cos(4\\cdot0)=2\\cdot1\\cdot1=2.$$Um período $T>0$ exigiria $x(T)=x(0)$, isto é,$$2e^{-0.3T}\\cos(4T)=2.$$Divida os dois lados por $2e^{-0.3T}$, que nunca é zero:$$\\cos(4T)=\\frac{1}{e^{-0.3T}}=e^{0.3T}.$$Agora compare os dois lados. Para todo $T>0$ o expoente $0.3T$ é positivo, logo $e^{0.3T}>e^{0}=1$. Mas $\\cos(4T)\\le1$ para todo $T$. O lado esquerdo nunca passa de $1$ e o lado direito sempre passa, logo nenhum $T$ positivo satisfaz sequer essa única condição necessária. <b>$x(t)$ não é periódico.</b><br>'
     +'<b>Solução — parte (c).</b> Um sinal periódico deve voltar ao mesmo valor após cada período. Uma envoltória estritamente monotônica assume valores diferentes em quaisquer dois instantes distintos, logo o sinal completo não pode se repetir exatamente.<br>'
     +'<b>Verificação.</b> O mesmo argumento vale sem escolher $t=0$. Para um período candidato $T\\neq0$, a envoltória em $t$ e em $t+T$ difere: $2e^{-0.3t}\\neq2e^{-0.3(t+T)}$, pois $e^{-0.3(t+T)}=e^{-0.3t}e^{-0.3T}$ e $e^{-0.3T}\\neq1$ quando $T\\neq0$. A envoltória é estritamente decrescente e, portanto, injetora. A injetividade da envoltória, sozinha, já basta para impedir a periodicidade, independentemente da oscilação dentro dela.',
  err:'Informar $T_0=\\pi/2$ para o próprio $x(t)$, testando a periodicidade apenas do fator cosseno e ignorando que o sinal completo deve voltar ao mesmo valor, e não apenas à mesma fase.',
  teach:'Pergunte por que o argumento da parte (b) precisa de um só instante, $t=0$, em vez de verificar todos os $t$. É porque a periodicidade é uma afirmação universal, e uma afirmação universal é refutada por um único contraexemplo.' },

{ id:'D1-05', module:'M1', type:'energy', src:'MT1 Q1',
  stem:'O sinal $x(t)$ esboçado abaixo é zero fora de $0\\le t\\le5$.',
  parts:['Calcule a energia total $E_\\infty$.',
         'Calcule a potência média $P_\\infty$ e classifique o sinal.'],
  figure:()=>{const a=P.Axes({w:1080,h:250,xr:[-1.4,6.6],yr:[-0.4,2.6],xlabel:'t\\;(\\text{s})',ylabel:'x(t)',
      pad:{l:52,r:28,t:30,b:38},xstep:1,ystep:1});
    a.poly([[-1.4,0],[0,0],[2,2],[3,2],[5,0],[6.6,0]],{color:C.in}); return a.svg();},
  sol:'<b>Dados.</b> Um pulso trapezoidal: $x(t)=t$ em $0\\le t\\le2$, $x(t)=2$ em $2\\le t\\le3$, $x(t)=5-t$ em $3\\le t\\le5$, zero nos demais instantes. Energia e potência são normalizadas, $R=1\\,\\Omega$.<br>'
     +'<b>Pedido.</b> $E_\\infty$, $P_\\infty$ e a classe.<br>'
     +'<b>Método.</b> Parta da definição $E_\\infty=\\int_{-\\infty}^{\\infty}|x(t)|^{2}\\,\\d t$. Fora do suporte o integrando é zero, logo só três trechos contribuem. Eleve cada trecho ao quadrado, integre-o com seus próprios limites e some.<br>'
     +'<b>Solução — parte (a).</b> Substitua os três trechos na definição:$$E_\\infty=\\int_{0}^{2}t^{2}\\,\\d t+\\int_{2}^{3}2^{2}\\,\\d t+\\int_{3}^{5}(5-t)^{2}\\,\\d t.$$Calcule cada integral separadamente.$$\\begin{aligned}\\int_{0}^{2}t^{2}\\,\\d t&=\\left[\\frac{t^{3}}{3}\\right]_{0}^{2}=\\frac{8}{3}-0=\\frac83,\\\\[4pt]\\int_{2}^{3}4\\,\\d t&=\\bigl[4t\\bigr]_{2}^{3}=12-8=4,\\\\[4pt]\\int_{3}^{5}(5-t)^{2}\\,\\d t&=\\int_{2}^{0}s^{2}\\,(-\\d s)=\\int_{0}^{2}s^{2}\\,\\d s=\\left[\\frac{s^{3}}{3}\\right]_{0}^{2}=\\frac83,\\end{aligned}$$em que a terceira linha usa a substituição $s=5-t$, $\\d s=-\\d t$, com $t=3\\mapsto s=2$ e $t=5\\mapsto s=0$. Somando os três resultados,$$E_\\infty=\\frac83+4+\\frac83=\\frac{8+12+8}{3}=\\frac{28}{3}\\;\\text{J}\\approx9.333\\;\\text{J}.$$'
     +'<b>Solução — parte (b).</b> Parta da definição$$P_\\infty=\\lim_{T\\to\\infty}\\frac{1}{2T}\\int_{-T}^{T}|x(t)|^{2}\\,\\d t.$$Para todo $T>5$ a janela $[-T,T]$ contém todo o suporte $[0,5]$, logo a integral interna é igual à energia total, $\\tfrac{28}{3}$, e não depende mais de $T$:$$P_\\infty=\\lim_{T\\to\\infty}\\frac{28/3}{2T}=\\lim_{T\\to\\infty}\\frac{14}{3T}=0\\;\\text{W}.$$O sinal é um <b>sinal de energia</b>.<br>'
     +'<b>Verificação.</b> As duas rampas são reflexões uma da outra em torno de $t=2.5$, logo cada uma deve contribuir com a mesma energia, e ambas deram $\\tfrac83$. Além disso, o pulso nunca passa de $2$ e dura $5$ segundos, logo $E_\\infty\\le2^{2}\\cdot5=20$. O resultado $\\tfrac{28}{3}\\approx9.33$ respeita esse limite. A classificação usa os dois resultados: $E_\\infty<\\infty$ e $P_\\infty=0$.',
  err:'Informar $P_\\infty=(28/3)/5$, calculando a média sobre o suporte em vez de sobre $[-T,T]$ com $T\\to\\infty$. A janela da média é o eixo inteiro, não a parte em que o sinal é não nulo.',
  teach:'Peça os dois números sempre. Um aluno que escreve só $E_\\infty$ não distinguiu a classe de energia da classe de potência.' },

{ id:'D1-06', module:'M1', type:'energy', src:'MT1 Q1',
  stem:'Considere os dois sinais de tempo discreto $$x_1[n]=\\left(\\tfrac25\\right)^{\\!n}u[n],\\qquad x_2[n]=3\\,u[n].$$',
  parts:['Calcule $E_\\infty$ e $P_\\infty$ para $x_1[n]$.',
         'Calcule $E_\\infty$ e $P_\\infty$ para $x_2[n]$.',
         'Classifique cada sinal.'],
  sol:'<b>Dados.</b> Uma sequência geométrica decrescente e um degrau unitário multiplicado por uma constante.<br>'
     +'<b>Pedido.</b> Energia, potência e classe de cada um.<br>'
     +'<b>Método.</b> Em tempo discreto,$$E_\\infty=\\sum_{n=-\\infty}^{\\infty}|x[n]|^{2},\\qquad P_\\infty=\\lim_{N\\to\\infty}\\frac{1}{2N+1}\\sum_{n=-N}^{N}|x[n]|^{2}.$$Eleve ao quadrado primeiro. Para uma série geométrica, use $\\sum_{n=0}^{\\infty}r^{n}=\\dfrac{1}{1-r}$, válida quando $|r|<1$. Para um degrau, conte as amostras não nulas na janela.<br>'
     +'<b>Solução — parte (a).</b> Eleve a sequência ao quadrado: $|x_1[n]|^{2}=\\left(\\tfrac25\\right)^{2n}u[n]=\\left(\\tfrac{4}{25}\\right)^{n}u[n]$. O degrau elimina todo termo com $n<0$, logo$$E_\\infty=\\sum_{n=0}^{\\infty}\\left(\\tfrac{4}{25}\\right)^{n}.$$Esta é uma série geométrica de razão $r=\\tfrac{4}{25}$, e $|r|<1$, logo ela converge:$$E_\\infty=\\frac{1}{1-\\tfrac{4}{25}}=\\frac{1}{\\tfrac{25-4}{25}}=\\frac{1}{\\tfrac{21}{25}}=\\frac{25}{21}.$$A energia é finita. Para a potência, toda soma sobre a janela é no máximo a energia total, logo$$0\\le P_\\infty=\\lim_{N\\to\\infty}\\frac{1}{2N+1}\\sum_{n=-N}^{N}|x_1[n]|^{2}\\le\\lim_{N\\to\\infty}\\frac{25/21}{2N+1}=0,$$portanto $P_\\infty=0$.<br>'
     +'<b>Solução — parte (b).</b> Eleve a sequência ao quadrado: $|x_2[n]|^{2}=9\\,u[n]$. A soma da energia é $\\sum_{n=0}^{\\infty}9$, cujas somas parciais $9(N+1)$ crescem sem limite, logo a soma da energia diverge: $E_\\infty\\to\\infty$. Para a potência, a janela $-N\\le n\\le N$ contém $N+1$ amostras não nulas (aquelas com $0\\le n\\le N$) de um total de $2N+1$, cada uma contribuindo com $9$:$$\\sum_{n=-N}^{N}9\\,u[n]=\\sum_{n=0}^{N}9=9(N+1).$$Divida pelo comprimento da janela e tome o limite. Dividindo numerador e denominador por $N$,$$P_\\infty=\\lim_{N\\to\\infty}\\frac{9(N+1)}{2N+1}=\\lim_{N\\to\\infty}\\frac{9\\left(1+\\tfrac1N\\right)}{2+\\tfrac1N}=\\frac{9\\cdot1}{2}=\\frac92=4.5.$$'
     +'<b>Solução — parte (c).</b> $x_1$ é um <b>sinal de energia</b>; $x_2$ é um <b>sinal de potência</b>.<br>'
     +'<b>Verificação.</b> O argumento de contagem dá $P_\\infty=A^{2}/2$ para uma sequência constante de amplitude $A$ que começa em $n=0$. Com $A=3$, isso dá $9/2$, como na parte (b). Na parte (a), o primeiro termo é $1$ e todos os termos seguintes são positivos e menores, logo $25/21\\approx1.19$ é coerente com a sequência.',
  err:'Escrever $P_\\infty=9$ para $x_2$, calculando a soma apenas sobre $n\\ge0$ e dividindo por $N+1$ em vez de $2N+1$. A janela é simétrica em torno da origem, e os zeros do lado negativo contam no denominador.',
  teach:'Exija a razão de contagem $(N+1)/(2N+1)$. Ela explica o fator $1/2$ e também se aplica a $3u[n-4]$, cujo limite continua sendo $9/2$.' },

{ id:'D1-07', module:'M1', type:'energy', src:'MT1 Q1',
  stem:'Com a convenção normalizada $R=1\\,\\Omega$, considere $$x_1(t)=e^{-5t}u(t)\\;\\text{V},\\qquad x_2(t)=4\\cos(3t)\\;\\text{V}.$$',
  parts:['Calcule $E_\\infty$ para $x_1(t)$ e informe $P_\\infty$.',
         'Calcule $P_\\infty$ para $x_2(t)$ e informe $E_\\infty$.',
         'Partindo de $P_T=\\dfrac{1}{2T}\\displaystyle\\int_{-T}^{T}|x(t)|^{2}\\,\\d t$, mostre diretamente que uma $E_\\infty$ finita obriga $P_\\infty=0$.'],
  sol:'<b>Dados.</b> Uma exponencial decrescente e uma senoide, ambas em volts sobre $1\\,\\Omega$.<br>'
     +'<b>Pedido.</b> Energia, potência e uma prova geral de que as duas classes não se sobrepõem.<br>'
     +'<b>Método.</b> Eleve ao quadrado e então integre sobre o eixo, para a energia, ou tire a média sobre uma janela crescente, para a potência. Para um sinal periódico, a média infinita é igual à média sobre um período, pois toda janela de comprimento $2T$ contém o mesmo número de períodos inteiros, a menos de um resto que desaparece no limite.<br>'
     +'<b>Solução — parte (a).</b> Eleve o sinal ao quadrado: $|x_1(t)|^{2}=e^{-10t}u(t)$. O degrau elimina $t<0$, logo$$E_\\infty=\\int_{0}^{\\infty}e^{-10t}\\,\\d t=\\left[-\\tfrac{1}{10}e^{-10t}\\right]_{0}^{\\infty}=\\Bigl(\\lim_{t\\to\\infty}-\\tfrac{1}{10}e^{-10t}\\Bigr)-\\Bigl(-\\tfrac{1}{10}e^{0}\\Bigr)=0+\\tfrac{1}{10}=\\tfrac{1}{10}\\;\\text{J},$$usando $e^{-10t}\\to0$ quando $t\\to\\infty$. A energia é finita, logo, pela parte (c), $P_\\infty=0$.<br>'
     +'<b>Solução — parte (b).</b> Eleve o sinal ao quadrado: $|x_2(t)|^{2}=16\\cos^{2}(3t)$. O sinal tem período $T_0=\\dfrac{2\\pi}{3}$. Use a identidade $\\cos^{2}\\theta=\\tfrac12\\bigl(1+\\cos2\\theta\\bigr)$ com $\\theta=3t$:$$\\begin{aligned}P_\\infty&=\\frac{1}{T_0}\\int_{0}^{T_0}16\\cos^{2}(3t)\\,\\d t=\\frac{16}{T_0}\\int_{0}^{T_0}\\tfrac12\\bigl(1+\\cos6t\\bigr)\\,\\d t\\\\[4pt]&=\\frac{8}{T_0}\\left[t+\\frac{\\sin6t}{6}\\right]_{0}^{T_0}=\\frac{8}{T_0}\\left(T_0+\\frac{\\sin4\\pi}{6}-0-0\\right)=\\frac{8}{T_0}\\cdot T_0=8\\;\\text{W},\\end{aligned}$$em que $6T_0=6\\cdot\\tfrac{2\\pi}{3}=4\\pi$ e $\\sin4\\pi=0$. Como $P_\\infty\\neq0$, a energia é infinita: a integral sobre a janela $\\int_{-T}^{T}|x_2|^{2}\\,\\d t=2T\\,P_T$ cresce como $16T$, sem limite.<br>'
     +'<b>Solução — parte (c).</b> Para qualquer $T$ finito,$$P_T=\\frac{1}{2T}\\int_{-T}^{T}|x(t)|^{2}\\,\\d t\\le\\frac{1}{2T}\\int_{-\\infty}^{\\infty}|x(t)|^{2}\\,\\d t=\\frac{E_\\infty}{2T},$$pois o integrando é não negativo e $[-T,T]$ é apenas parte do eixo inteiro, logo ampliar os limites não pode diminuir a integral. Se $E_\\infty<\\infty$, o lado direito $\\to0$ quando $T\\to\\infty$. Como também $P_T\\ge0$ para todo $T$,$$0\\le P_T\\le\\frac{E_\\infty}{2T}\\to0,$$e $P_\\infty=\\lim_{T\\to\\infty}P_T=0$ pelo teorema do confronto.<br>'
     +'<b>Verificação.</b> Aplique a desigualdade da parte (c) a $x_1$. Como $E_\\infty=1/10$, $P_T\\le\\dfrac{1/10}{2T}=\\dfrac{1}{20T}\\to0$, o que confirma $P_\\infty=0$. Para $x_2$, a fórmula da potência de uma senoide, $P=A^{2}/2$, dá $16/2=8$, o que confirma a parte (b).',
  err:'Informar $P_\\infty=16$ para a senoide, esquecendo o fator $\\tfrac12$ da média temporal de $\\cos^{2}$.',
  teach:'A parte (c) prova o resultado usado em D1-05 e D1-06. Exija a desigualdade $P_T\\le E_\\infty/2T$, pois ela explica por que energia finita implica potência média nula.' },

{ id:'D1-08', module:'M1', type:'energy',
  stem:'Seja $$x[n]=\\begin{cases}2^{\\,n}, & n\\le-1,\\\\[2pt] 3, & n=0,\\\\[2pt] \\left(\\tfrac12\\right)^{\\!n}, & n\\ge1.\\end{cases}$$',
  parts:['Liste $x[n]$ para $-3\\le n\\le3$.',
         'Calcule $E_\\infty$.',
         'Informe $P_\\infty$ e classifique o sinal.'],
  sol:'<b>Dados.</b> Uma sequência bilateral, definida por uma fórmula diferente em cada uma de três faixas de $n$.<br>'
     +'<b>Pedido.</b> $E_\\infty$, $P_\\infty$ e a classe.<br>'
     +'<b>Método.</b> Parta de $E_\\infty=\\sum_{n=-\\infty}^{\\infty}|x[n]|^{2}$. Divida a soma nas mesmas três faixas em que o sinal é definido e calcule cada série geométrica separadamente com $\\sum_{m=1}^{\\infty}r^{m}=\\dfrac{r}{1-r}$ para $|r|<1$.<br>'
     +'<b>Solução — parte (a).</b> Pelas três fórmulas: $x[-3]=2^{-3}=\\tfrac18$, $x[-2]=2^{-2}=\\tfrac14$, $x[-1]=2^{-1}=\\tfrac12$, $x[0]=3$, $x[1]=\\left(\\tfrac12\\right)^{1}=\\tfrac12$, $x[2]=\\left(\\tfrac12\\right)^{2}=\\tfrac14$, $x[3]=\\left(\\tfrac12\\right)^{3}=\\tfrac18$.<br>'
     +'<b>Solução — parte (b).</b> Eleve cada trecho ao quadrado: para $n\\le-1$, $|2^{n}|^{2}=4^{n}$; em $n=0$, $3^{2}=9$; para $n\\ge1$, $\\left(\\tfrac12\\right)^{2n}=\\left(\\tfrac14\\right)^{n}=4^{-n}$. Logo$$E_\\infty=\\sum_{n=-\\infty}^{-1}4^{n}+9+\\sum_{n=1}^{\\infty}4^{-n}.$$Na primeira soma, substitua $m=-n$. Quando $n$ vai de $-\\infty$ a $-1$, $m$ vai de $\\infty$ até $1$, e $4^{n}=4^{-m}$:$$\\sum_{n=-\\infty}^{-1}4^{n}=\\sum_{m=1}^{\\infty}4^{-m}=\\sum_{m=1}^{\\infty}\\left(\\tfrac14\\right)^{m}.$$Esta é uma série geométrica de razão $r=\\tfrac14$ e primeiro termo $\\tfrac14$; como $|r|<1$,$$\\sum_{m=1}^{\\infty}\\left(\\tfrac14\\right)^{m}=\\frac{\\tfrac14}{1-\\tfrac14}=\\frac{\\tfrac14}{\\tfrac34}=\\frac13.$$A terceira soma é a mesma série, também igual a $\\tfrac13$. Logo$$E_\\infty=\\frac13+9+\\frac13=\\frac{1+27+1}{3}=\\frac{29}{3}\\;\\text{J}\\approx9.667\\;\\text{J}.$$'
     +'<b>Solução — parte (c).</b> $E_\\infty$ é finita, logo $P_\\infty\\le\\lim_{N\\to\\infty}\\dfrac{E_\\infty}{2N+1}=0$, e $P_\\infty=0$. O sinal é um <b>sinal de energia</b>.<br>'
     +'<b>Verificação.</b> As duas caudas são reflexões uma da outra em torno de $n=0$, logo suas contribuições de energia devem ser iguais. Ambas dão $\\tfrac13$. Além disso, cada cauda contribui com menos de $1$, logo $E_\\infty<9+2=11$. O resultado $\\tfrac{29}{3}\\approx9.67$ respeita esse limite.',
  err:'Tratar a definição por partes como três sinais separados a classificar, e dar três respostas diferentes em vez de uma única $E_\\infty$ para a sequência $x[n]$ que elas definem juntas.',
  teach:'Peça a tabela da parte (a) antes de tentar a soma. Um aluno que não consegue listar sete valores corretamente também não acertará as duas séries geométricas.' },

{ id:'D1-09', module:'M1', type:'transform', src:'MT1 Q1',
  stem:'O sinal $x(t)$ está esboçado abaixo: ele sobe linearmente de $0$ em $t=-2$ até $2$ em $t=0$, permanece em $2$ até $t=1$ e é zero nos demais instantes.',
  parts:['Esboce $y(t)=x(2t+2)$.',
         'Informe o suporte de $y(t)$ e compare sua largura com a largura de $x(t)$.'],
  figure:()=>{const a=P.Axes({w:1080,h:250,xr:[-3.2,2.2],yr:[-0.4,2.6],xlabel:'t\\;(\\text{s})',ylabel:'x(t)',
      pad:{l:52,r:28,t:30,b:38},xstep:1,ystep:1});
    a.poly([[-3,0],[-2,0],[0,2],[1,2],[1,0],[2.2,0]],{color:C.in}); return a.svg();},
  sol:'<b>Dados.</b> $x(t)=t+2$ em $-2\\le t\\le0$, $x(t)=2$ em $0\\le t\\le1$, zero nos demais instantes.<br>'
     +'<b>Pedido.</b> $y(t)=x(2t+2)$.<br>'
     +'<b>Método.</b> Escreva o argumento na forma padrão $x(at-b)$. Igualar $at-b=2t+2$ dá $a=2$ e $b=-2$. Desloque primeiro e depois mude a escala, pois inverter essas operações produz um argumento diferente. Em seguida, confirme o resultado substituindo $2t+2$ diretamente em cada trecho de $x$.<br>'
     +'<b>Solução — passo 1, deslocamento.</b> $v(t)=x(t-b)=x(t+2)$. Ele é não nulo onde o argumento está no suporte de $x$:$$-2\\le t+2\\le1\\;\\Longrightarrow\\;-4\\le t\\le-1,$$logo o suporte se desloca dois segundos para a esquerda, para $-4\\le t\\le-1$.<br>'
     +'<b>Solução — passo 2, mudança de escala.</b> $y(t)=v(2t)$. Ele é não nulo onde $2t$ está no suporte de $v$:$$-4\\le2t\\le-1\\;\\Longrightarrow\\;-2\\le t\\le-\\tfrac12.$$O suporte é comprimido por $2$, para $-2\\le t\\le-0.5$.<br>'
     +'<b>Solução — a fórmula.</b> Substitua $2t+2$ em cada trecho. O primeiro trecho de $x$ vale onde seu argumento está em $[-2,0]$:$$-2\\le2t+2\\le0\\;\\Longrightarrow\\;-4\\le2t\\le-2\\;\\Longrightarrow\\;-2\\le t\\le-1,$$e ali $y(t)=(2t+2)+2=2t+4$. O segundo trecho vale onde o argumento está em $[0,1]$:$$0\\le2t+2\\le1\\;\\Longrightarrow\\;-2\\le2t\\le-1\\;\\Longrightarrow\\;-1\\le t\\le-\\tfrac12,$$e ali $y(t)=2$. Juntando,$$y(t)=\\begin{cases}2t+4,&-2\\le t\\le-1,\\\\[2pt] 2,&-1\\le t\\le-0.5,\\\\[2pt] 0,&\\text{caso contrário.}\\end{cases}$$'
     +'<b>Verificação.</b> O suporte de $x$ tem largura $1-(-2)=3$ segundos. A compressão por $|a|=2$ deve dar largura $3/2=1.5$ segundo, e $-0.5-(-2)=1.5$. Além disso, $y(-2)=x(2\\cdot(-2)+2)=x(-2)=0$ e $y(-0.5)=x(2\\cdot(-0.5)+2)=x(1)=2$, logo os valores nas extremidades concordam com o gráfico.',
  figSol:()=>{const y=t=>(t>=-2&&t<=-1)?2*t+4:(t>-1&&t<=-0.5)?2:0;
    const a=P.Axes({w:1080,h:270,xr:[-3,0.4],yr:[-0.4,2.6],xlabel:'t\\;(\\text{s})',ylabel:'y(t)',
      pad:{l:52,r:28,t:32,b:38},xstep:1,ystep:0.5});
    a.curve(y,{color:C.out});
    [-2,-1,-0.5].forEach(t=>a.vline(t,{color:C.muted,opacity:.5}));
    return a.svg();},
  err:'Mudar a escala primeiro e depois deslocar por $-2$, o que produz $x(2(t-2))=x(2t-4)$ e coloca o resultado na parte errada do eixo.',
  teach:'Peça ao aluno que desenhe o sinal intermediário $v(t)$. Ele separa o deslocamento da mudança de escala e torna visível uma operação incorreta.' },

{ id:'D1-10', module:'M1', type:'transform', src:'MT1 Q1',
  stem:'A sequência $x[n]$ está representada abaixo.',
  parts:['Esboce $y[n]=x[2-n]$.',
         'Esboce $z[n]=x[n+1]$ e diga qual das duas operações muda a ordem das amostras.'],
  figure:()=>{const a=P.Axes({w:1080,h:260,xr:[-3.6,4.6],yr:[-3.6,4.6],xlabel:'n',ylabel:'x[n]',
      pad:{l:50,r:28,t:30,b:34},xstep:1,ystep:1});
    a.stem([[-1,2],[0,-1],[1,3],[2,-2]],{color:C.in}); return a.svg();},
  sol:'<b>Dados.</b> $x[-1]=2$, $x[0]=-1$, $x[1]=3$, $x[2]=-2$, e zero nos demais índices.<br>'
     +'<b>Pedido.</b> Uma reflexão com deslocamento, e um deslocamento simples.<br>'
     +'<b>Método.</b> Para $y[n]=x[2-n]$, a saída no índice $n$ copia a entrada no índice $m=2-n$. Isolando $n$, a amostra que estava no índice $m$ vai para $n=2-m$. Mapeie os quatro índices não nulos um de cada vez. Para $z[n]=x[n+1]$, a saída em $n$ copia a entrada em $m=n+1$, logo a amostra em $m$ vai para $n=m-1$.<br>'
     +'<b>Solução — parte (a).</b> Aplique $n=2-m$ a cada índice não nulo e leve o valor junto:$$\\begin{aligned}m=-1&\\to n=2-(-1)=3,&y[3]&=x[-1]=2,\\\\m=0&\\to n=2-0=2,&y[2]&=x[0]=-1,\\\\m=1&\\to n=2-1=1,&y[1]&=x[1]=3,\\\\m=2&\\to n=2-2=0,&y[0]&=x[2]=-2.\\end{aligned}$$Logo $y[0]=-2$, $y[1]=3$, $y[2]=-1$, $y[3]=2$, e zero nos demais índices.<br>'
     +'<b>Solução — parte (b).</b> Aplique $n=m-1$ a cada índice não nulo:$$\\begin{aligned}m=-1&\\to n=-2,&z[-2]&=x[-1]=2,\\\\m=0&\\to n=-1,&z[-1]&=x[0]=-1,\\\\m=1&\\to n=0,&z[0]&=x[1]=3,\\\\m=2&\\to n=1,&z[1]&=x[2]=-2.\\end{aligned}$$O avanço move o padrão uma posição para a esquerda sem alterá-lo; só a reflexão inverte a ordem das amostras.<br>'
     +'<b>Verificação.</b> As duas operações preservam as quatro amostras não nulas. Para (a), $y[3]=x[2-3]=x[-1]=2$, como listado. Em ordem crescente de índice, $x$ dá $2,-1,3,-2$ e $y$ dá $-2,3,-1,2$, logo a reflexão inverte a ordem. O sinal deslocado $z$ mantém a ordem $2,-1,3,-2$.',
  figSol:()=>pair(
    (()=>{const a=P.Axes({w:520,h:250,xr:[-1.6,4.6],yr:[-3.6,4.6],xlabel:'n',ylabel:'y[n]',
      pad:{l:46,r:26,t:30,b:34},xstep:1,ystep:1});
      a.stem([[0,-2],[1,3],[2,-1],[3,2]],{color:C.out}); return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:250,xr:[-3.6,2.6],yr:[-3.6,4.6],xlabel:'n',ylabel:'z[n]',
      pad:{l:46,r:26,t:30,b:34},xstep:1,ystep:1});
      a.stem([[-2,2],[-1,-1],[0,3],[1,-2]],{color:C.mid}); return a.svg();})()),
  err:'Ler $x[2-n]$ como “refletir e depois deslocar duas posições para a esquerda”, o que dá $x(-(n+2))=x(-n-2)$ e coloca o padrão no lugar errado.',
  teach:'Exija a tabela de mapeamento de índices. Ela mostra para onde vai cada amostra não nula e torna a reflexão explícita.' },

{ id:'D1-11', module:'M1', type:'transform', src:'MT1 Q1',
  stem:'O sinal $x(t)$ esboçado abaixo é um pulso triangular simétrico de altura $1$, zero fora de $-1\\le t\\le1$.',
  parts:['Esboce $y(t)=x\\!\\left(1-\\tfrac{t}{3}\\right)$.',
         'Informe o suporte de $y(t)$ e compare sua largura com a largura de $x(t)$.',
         'Verifique a posição do pico de $y(t)$ por substituição direta.'],
  figure:()=>{const a=P.Axes({w:1080,h:250,xr:[-2,2],yr:[-0.3,1.4],xlabel:'t\\;(\\text{s})',ylabel:'x(t)',
      pad:{l:52,r:28,t:30,b:38},xstep:1,ystep:0.5});
    a.poly([[-1.6,0],[-1,0],[0,1],[1,0],[1.6,0]],{color:C.in}); return a.svg();},
  sol:'<b>Dados.</b> $x(t)=t+1$ em $-1\\le t\\le0$, $x(t)=1-t$ em $0\\le t\\le1$, zero nos demais instantes, com pico de $1$ em $t=0$.<br>'
     +'<b>Pedido.</b> $y(t)=x\\!\\left(1-\\tfrac{t}{3}\\right)$.<br>'
     +'<b>Método.</b> Igualar $at-b=1-\\tfrac t3$ dá $a=-\\tfrac13$ e $b=-1$ na forma $x(at-b)$. O coeficiente é negativo e fracionário, logo a transformação reflete e expande, além de deslocar. Mapeie primeiro o suporte resolvendo desigualdades no argumento $s=1-t/3$; depois substitua diretamente para obter a fórmula em dois trechos.<br>'
     +'<b>Solução — o suporte.</b> $y(t)$ é não nulo onde o argumento $s=1-t/3$ está em $[-1,1]$. Resolva a desigualdade dupla um passo de cada vez:$$-1\\le1-\\tfrac{t}{3}\\le1\\;\\Longrightarrow\\;-2\\le-\\tfrac{t}{3}\\le0\\;\\Longrightarrow\\;6\\ge t\\ge0,$$em que o primeiro passo subtrai $1$ de todos os membros e o segundo multiplica por $-3$, o que inverte as duas desigualdades. Logo o suporte de $y$ é $0\\le t\\le6$.<br>'
     +'<b>Solução — a fórmula.</b> O trecho descendente $x(s)=1-s$ vale onde $0\\le s\\le1$:$$0\\le1-\\tfrac{t}{3}\\le1\\;\\Longrightarrow\\;-1\\le-\\tfrac{t}{3}\\le0\\;\\Longrightarrow\\;0\\le t\\le3,$$e ali$$y(t)=1-\\left(1-\\tfrac{t}{3}\\right)=1-1+\\tfrac{t}{3}=\\frac{t}{3}.$$O trecho ascendente $x(s)=s+1$ vale onde $-1\\le s\\le0$:$$-1\\le1-\\tfrac{t}{3}\\le0\\;\\Longrightarrow\\;-2\\le-\\tfrac{t}{3}\\le-1\\;\\Longrightarrow\\;3\\le t\\le6,$$e ali$$y(t)=\\left(1-\\tfrac{t}{3}\\right)+1=2-\\frac{t}{3}.$$'
     +'<b>Solução — parte (c).</b> O pico de $x$ está em $s=0$. Fazer $1-t/3=0$ dá $t/3=1$, logo $t=3$. Os dois ramos concordam ali: $y(3)=3/3=1$ pelo primeiro e $y(3)=2-3/3=1$ pelo segundo, o que coincide com a altura do pico, $1$.<br>'
     +'<b>Verificação.</b> Largura: $x$ ocupa $1-(-1)=2$ segundos, e a expansão por $1/|a|=3$ deve dar $2\\cdot3=6$ segundos, que é a largura do suporte $[0,6]$. Extremidades: $y(0)=x(1-0)=x(1)=0$ e $y(6)=x(1-2)=x(-1)=0$, ambos coincidindo com os zeros nas bordas do gráfico. A reflexão é visível na forma: a metade ascendente de $x$ (para $t<0$) virou a metade descendente de $y$ (para $t>3$).',
  figSol:()=>{const y=t=>(t>=0&&t<=3)?t/3:(t>3&&t<=6)?2-t/3:0;
    const a=P.Axes({w:1080,h:270,xr:[-1,7],yr:[-0.3,1.4],xlabel:'t\\;(\\text{s})',ylabel:'y(t)',
      pad:{l:52,r:28,t:32,b:38},xstep:1,ystep:0.5});
    a.curve(y,{color:C.out});
    [0,3,6].forEach(t=>a.vline(t,{color:C.muted,opacity:.5}));
    return a.svg();},
  err:'Aplicar o fator de expansão $3$, mas esquecer o sinal de $a$. Isso omite a reflexão e dá a ordem errada das duas metades.',
  teach:'Peça ao aluno que diga o sinal de $a$ antes de desenhar. Um valor negativo de $a$ significa que a transformação inclui uma reflexão.' },

{ id:'D1-12', module:'M1', type:'transform',
  stem:'Sabe-se apenas que um sinal $x(t)$ satisfaz $x(t)=0$ fora de $2\\le t\\le8$, com um único máximo em $t=5$. Nenhuma outra propriedade de $x(t)$ é dada. Seja $y(t)=x(-3t+6)$.',
  parts:['Determine o suporte de $y(t)$ como um intervalo, usando desigualdades no argumento de $x$.',
         'Determine o valor de $t$ em que $y(t)$ atinge seu máximo.',
         'Aplica-se uma segunda transformação, $z(t)=y(t-4)$. Determine o suporte de $z(t)$ a partir do suporte de $y(t)$. Depois determine-o novamente a partir do suporte de $x(t)$ e compare os resultados.'],
  sol:'<b>Dados.</b> Apenas o suporte e a posição do máximo de $x(t)$; sua forma é desconhecida.<br>'
     +'<b>Pedido.</b> O suporte e a posição do pico de dois sinais construídos a partir de $x$ por transformações do argumento, sem nunca precisar da fórmula de $x$.<br>'
     +'<b>Método.</b> $y(t)=x(-3t+6)$ é não nulo exatamente onde o argumento $-3t+6$ está no suporte de $x$, e tem seu pico exatamente onde o argumento é igual a $5$. Assim, cada pergunta é uma desigualdade ou uma equação em $t$. Nenhum valor do próprio $x$ é necessário.<br>'
     +'<b>Solução — parte (a).</b> $y(t)\\neq0$ exatamente onde $2\\le-3t+6\\le8$. Resolva um passo de cada vez. Subtraia $6$ de todos os membros:$$-4\\le-3t\\le2.$$Divida por $-3$; um divisor negativo inverte as duas desigualdades:$$\\frac{-4}{-3}\\ge t\\ge\\frac{2}{-3}\\;\\Longrightarrow\\;-\\tfrac23\\le t\\le\\tfrac43.$$Logo o suporte de $y$ é $\\left[-\\tfrac23,\\tfrac43\\right]$.<br>'
     +'<b>Solução — parte (b).</b> $x$ tem seu pico onde seu argumento é igual a $5$. Faça $-3t+6=5$, subtraia $6$: $-3t=-1$, divida por $-3$: $t=\\tfrac13$. Esse valor está dentro de $\\left[-\\tfrac23,\\tfrac43\\right]$, como deve estar.<br>'
     +'<b>Solução — parte (c).</b> <em>A partir de $y$.</em> $z(t)=y(t-4)$ é não nulo onde $t-4$ está no suporte de $y$:$$-\\tfrac23\\le t-4\\le\\tfrac43\\;\\Longrightarrow\\;-\\tfrac23+4\\le t\\le\\tfrac43+4\\;\\Longrightarrow\\;\\tfrac{10}{3}\\le t\\le\\tfrac{16}{3},$$usando $4=\\tfrac{12}{3}$. <em>A partir de $x$.</em> Substitua $t-4$ no argumento de $y$:$$z(t)=x\\bigl(-3(t-4)+6\\bigr)=x(-3t+12+6)=x(-3t+18).$$Ele é não nulo onde $2\\le-3t+18\\le8$. Subtraia $18$: $-16\\le-3t\\le-10$. Divida por $-3$ e inverta: $\\tfrac{16}{3}\\ge t\\ge\\tfrac{10}{3}$. Os dois caminhos dão o mesmo intervalo $\\left[\\tfrac{10}{3},\\tfrac{16}{3}\\right]$.<br>'
     +'<b>Verificação.</b> O suporte de $x$ tem largura $8-2=6$. A compressão por $|a|=3$ deve dar largura $6/3=2$ tanto para $y$ quanto para $z$. Os intervalos dão $\\tfrac43-\\left(-\\tfrac23\\right)=\\tfrac63=2$ e $\\tfrac{16}{3}-\\tfrac{10}{3}=\\tfrac63=2$. Os dois cálculos da parte (c) também dão o mesmo suporte para $z$.',
  err:'Resolver $-3t+6\\in[2,8]$ sem inverter as desigualdades após a divisão pelo coeficiente negativo. Isso dá o intervalo errado $\\left[-\\tfrac43,\\tfrac23\\right]$.',
  teach:'Esta questão não pode ser respondida desenhando, porque não existe desenho de $x$. Ela isola se o aluno entende a transformação como um mapeamento do argumento, independente da forma do sinal.' },

{ id:'D1-13', module:'M1', type:'evenodd', src:'MT1 Q1',
  stem:'Seja $x(t)=3e^{-4t}u(t)$.',
  parts:['Determine $\\Ev\\{x(t)\\}$ e $\\Od\\{x(t)\\}$ e esboce ambas.',
         'Calcule $E_\\infty$ para $x(t)$, para sua parte par e para sua parte ímpar.',
         'Comente a relação entre as três energias.'],
  sol:'<b>Dados.</b> Uma exponencial decrescente causal.<br>'
     +'<b>Pedido.</b> Suas partes par e ímpar, e as três energias.<br>'
     +'<b>Método.</b> Construa primeiro $x(-t)$ substituindo $t$ por $-t$: $x(-t)=3e^{-4(-t)}u(-t)=3e^{4t}u(-t)$. Então$$\\Ev\\{x\\}=\\tfrac12[x(t)+x(-t)],\\qquad\\Od\\{x\\}=\\tfrac12[x(t)-x(-t)],$$calculadas separadamente para $t>0$ e $t<0$. Para as energias, eleve ao quadrado e integre.<br>'
     +'<b>Solução — parte (a).</b> Para $t>0$, $u(t)=1$ e $u(-t)=0$, logo só $x(t)$ está presente:$$\\Ev\\{x(t)\\}=\\tfrac12\\bigl(3e^{-4t}+0\\bigr)=\\tfrac32e^{-4t},\\qquad\\Od\\{x(t)\\}=\\tfrac12\\bigl(3e^{-4t}-0\\bigr)=\\tfrac32e^{-4t}.$$Para $t<0$, $u(t)=0$ e $u(-t)=1$, logo só $x(-t)$ está presente:$$\\Ev\\{x(t)\\}=\\tfrac12\\bigl(0+3e^{4t}\\bigr)=\\tfrac32e^{4t},\\qquad\\Od\\{x(t)\\}=\\tfrac12\\bigl(0-3e^{4t}\\bigr)=-\\tfrac32e^{4t}.$$Como $|t|=t$ para $t>0$ e $|t|=-t$ para $t<0$, as duas fórmulas da parte par se combinam em uma só:$$\\Ev\\{x(t)\\}=\\tfrac32e^{-4|t|},\\qquad\\Od\\{x(t)\\}=\\tfrac32e^{-4t}u(t)-\\tfrac32e^{4t}u(-t).$$A parte par é uma exponencial decrescente bilateral de altura $\\tfrac32$. A parte ímpar é positiva para $t>0$, negativa para $t<0$, e salta de $-\\tfrac32$ para $\\tfrac32$ na origem.<br>'
     +'<b>Solução — parte (b).</b> Eleve $x$ ao quadrado: $|x(t)|^{2}=9e^{-8t}u(t)$. Então$$E_x=\\int_{0}^{\\infty}9e^{-8t}\\,\\d t=9\\left[-\\tfrac18e^{-8t}\\right]_{0}^{\\infty}=9\\left(0+\\tfrac18\\right)=\\tfrac98.$$Eleve a parte par ao quadrado: $\\left(\\tfrac32e^{-4|t|}\\right)^{2}=\\tfrac94e^{-8|t|}$. O integrando é par, logo a integral sobre o eixo inteiro é o dobro da integral sobre $t>0$:$$E_{\\Ev}=\\int_{-\\infty}^{\\infty}\\tfrac94e^{-8|t|}\\,\\d t=2\\cdot\\tfrac94\\int_{0}^{\\infty}e^{-8t}\\,\\d t=\\tfrac92\\left[-\\tfrac18e^{-8t}\\right]_{0}^{\\infty}=\\tfrac92\\cdot\\tfrac18=\\tfrac{9}{16}.$$Eleve a parte ímpar ao quadrado: o sinal algébrico desaparece, e $|\\Od\\{x(t)\\}|^{2}=\\tfrac94e^{-8|t|}$ é o mesmo integrando, logo, pelo mesmo cálculo, $E_{\\Od}=\\tfrac{9}{16}$.<br>'
     +'<b>Solução — parte (c).</b> $E_{\\Ev}+E_{\\Od}=\\tfrac{9}{16}+\\tfrac{9}{16}=\\tfrac{18}{16}=\\tfrac98=E_x$. As energias se somam porque as partes par e ímpar são ortogonais. Expandir $|x|^{2}=|\\Ev\\{x\\}+\\Od\\{x\\}|^{2}$ dá $|\\Ev\\{x\\}|^{2}+|\\Od\\{x\\}|^{2}+2\\,\\Ev\\{x\\}\\Od\\{x\\}$, e o termo cruzado $\\int\\Ev\\{x\\}\\Od\\{x\\}\\,\\d t$ é a integral de uma função ímpar (par vezes ímpar) sobre um intervalo simétrico, que é zero.<br>'
     +'<b>Verificação.</b> As duas partes somadas reconstituem $x$: para $t>0$ dão $\\tfrac32e^{-4t}+\\tfrac32e^{-4t}=3e^{-4t}$, e para $t<0$ dão $\\tfrac32e^{4t}-\\tfrac32e^{4t}=0$, ambos como exigido. Multiplicar a amplitude por $3$ em vez de $1$ multiplicou cada energia por $3^{2}=9$ em relação à versão de amplitude unitária, que é a dependência quadrática esperada para uma grandeza ao quadrado.',
  figSol:()=>pair(
    (()=>{const a=P.Axes({w:520,h:250,xr:[-1.2,1.2],yr:[-0.15,1.7],xlabel:'t\\;(\\text{s})',ylabel:'\\Ev\\{x(t)\\}',
      pad:{l:56,r:26,t:32,b:38},xstep:0.5,ystep:0.5});
      a.curve(t=>1.5*Math.exp(-4*Math.abs(t)),{color:C.mid}); return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:250,xr:[-1.2,1.2],yr:[-1.7,1.7],xlabel:'t\\;(\\text{s})',ylabel:'\\Od\\{x(t)\\}',
      pad:{l:56,r:26,t:32,b:38},xstep:0.5,ystep:0.5});
      a.curve(t=>t>0?1.5*Math.exp(-4*t):null,{color:C.mid});
      a.curve(t=>t<0?-1.5*Math.exp(4*t):null,{color:C.mid});
      return a.svg();})()),
  err:'Escrever $\\Od\\{x\\}=\\tfrac32e^{-4|t|}\\operatorname{sgn}(t)$ e depois afirmar que ela é contínua na origem. Não é: a parte ímpar de um sinal com um salto em $t=0$ herda esse salto.',
  teach:'O argumento de ortogonalidade da parte (c) é o resultado que se transfere a outros problemas. Pergunte por que o termo cruzado se anula, em vez de aceitar a coincidência aritmética.' },

{ id:'D1-14', module:'M1', type:'evenodd', src:'MT1 Q1',
  stem:'A sequência $x[n]$ vale $2$, $-1$, $4$, $1$ em $n=0,1,2,3$ e é zero nos demais índices.',
  parts:['Esboce $x[-n]$.',
         'Esboce $\\Ev\\{x[n]\\}$ e $\\Od\\{x[n]\\}$.',
         'Verifique que as duas partes somadas reconstituem $x[n]$ em $n=-1$, $n=0$ e $n=2$.'],
  figure:()=>{const a=P.Axes({w:1080,h:250,xr:[-3.6,3.6],yr:[-2.6,4.6],xlabel:'n',ylabel:'x[n]',
      pad:{l:50,r:28,t:30,b:34},xstep:1,ystep:1});
    a.stem(seq([2,-1,4,1],0),{color:C.in}); return a.svg();},
  sol:'<b>Dados.</b> $x[0]=2$, $x[1]=-1$, $x[2]=4$, $x[3]=1$, zero nos demais índices.<br>'
     +'<b>Pedido.</b> A reflexão e as partes par e ímpar.<br>'
     +'<b>Método.</b> $x[-n]$ coloca o valor $x[m]$ no índice $-m$. Então$$\\Ev\\{x[n]\\}=\\tfrac12\\bigl(x[n]+x[-n]\\bigr),\\qquad\\Od\\{x[n]\\}=\\tfrac12\\bigl(x[n]-x[-n]\\bigr),$$calculadas um índice de cada vez em $-3\\le n\\le3$, a única faixa em que $x[n]$ ou $x[-n]$ é não nulo.<br>'
     +'<b>Solução — parte (a).</b> $x[-n]$ em $n=-3,-2,-1,0$ assume os valores $x[3],x[2],x[1],x[0]$, isto é, $1,4,-1,2$, e é zero nos demais índices.<br>'
     +'<b>Solução — parte (b).</b> Tabule $x[n]$ e $x[-n]$ lado a lado e aplique as duas fórmulas em cada índice:$$\\begin{aligned}n=-3:&\\quad\\Ev=\\tfrac12(0+1)=\\tfrac12,&\\Od&=\\tfrac12(0-1)=-\\tfrac12,\\\\n=-2:&\\quad\\Ev=\\tfrac12(0+4)=2,&\\Od&=\\tfrac12(0-4)=-2,\\\\n=-1:&\\quad\\Ev=\\tfrac12(0+(-1))=-\\tfrac12,&\\Od&=\\tfrac12(0-(-1))=\\tfrac12,\\\\n=0:&\\quad\\Ev=\\tfrac12(2+2)=2,&\\Od&=\\tfrac12(2-2)=0,\\\\n=1:&\\quad\\Ev=\\tfrac12(-1+0)=-\\tfrac12,&\\Od&=\\tfrac12(-1-0)=-\\tfrac12,\\\\n=2:&\\quad\\Ev=\\tfrac12(4+0)=2,&\\Od&=\\tfrac12(4-0)=2,\\\\n=3:&\\quad\\Ev=\\tfrac12(1+0)=\\tfrac12,&\\Od&=\\tfrac12(1-0)=\\tfrac12.\\end{aligned}$$Logo$$\\Ev\\{x\\}:\\;0.5,\\,2,\\,-0.5,\\,2,\\,-0.5,\\,2,\\,0.5\\quad\\text{em}\\quad n=-3,\\dots,3,$$$$\\Od\\{x\\}:\\;-0.5,\\,-2,\\,0.5,\\,0,\\,-0.5,\\,2,\\,0.5\\quad\\text{em}\\quad n=-3,\\dots,3,$$e ambas são zero nos demais índices.<br>'
     +'<b>Solução — parte (c).</b> Em $n=-1$: $-0.5+0.5=0=x[-1]$. Em $n=0$: $2+0=2=x[0]$. Em $n=2$: $2+2=4=x[2]$. Os três concordam.<br>'
     +'<b>Verificação.</b> A parte par é simétrica em torno de $n=0$ e a parte ímpar é antissimétrica, com $\\Od\\{x\\}[0]=0$, como deve ser para toda sequência. Só $x[0]$ passa intacto para a parte par, e é o que ocorre: $\\Ev\\{x\\}[0]=\\tfrac12(2+2)=2=x[0]$.',
  figSol:()=>pair(
    (()=>{const a=P.Axes({w:520,h:250,xr:[-3.6,3.6],yr:[-1,2.6],xlabel:'n',ylabel:'\\Ev\\{x[n]\\}',
      pad:{l:56,r:26,t:32,b:34},xstep:1,ystep:0.5});
      a.stem([[-3,0.5],[-2,2],[-1,-0.5],[0,2],[1,-0.5],[2,2],[3,0.5]],{color:C.mid}); return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:250,xr:[-3.6,3.6],yr:[-2.6,2.6],xlabel:'n',ylabel:'\\Od\\{x[n]\\}',
      pad:{l:56,r:26,t:32,b:34},xstep:1,ystep:0.5});
      a.stem([[-3,-0.5],[-2,-2],[-1,0.5],[0,0],[1,-0.5],[2,2],[3,0.5]],{color:C.mid}); return a.svg();})()),
  err:'Refletir o gráfico em torno do eixo vertical, mas deixar a amostra em $n=0$ no lugar e também copiá-la de novo para $n=0$, o que dobra $x[0]$ na parte par.',
  teach:'O valor $\\Od\\{x\\}[0]=0$ é uma verificação gratuita de toda resposta. Se o aluno informa uma parte ímpar não nula na origem, a reflexão foi construída incorretamente.' },

{ id:'D1-15', module:'M1', type:'evenodd',
  stem:'Seja $$x(t)=\\begin{cases}-1,&-2\\le t<0,\\\\[2pt] 2,&0\\le t\\le3,\\\\[2pt] 0,&\\text{caso contrário.}\\end{cases}$$',
  parts:['Determine $x(-t)$ como uma fórmula por partes.',
         'Determine $\\Ev\\{x(t)\\}$ e $\\Od\\{x(t)\\}$, cada uma como uma fórmula por partes.',
         'Calcule $E_x$, $E_{\\Ev}$ e $E_{\\Od}$, e verifique que as energias das duas partes somadas dão $E_x$.'],
  sol:'<b>Dados.</b> Um sinal retangular assimétrico de dois níveis, $-1$ de um lado da origem e $2$ do outro.<br>'
     +'<b>Pedido.</b> $x(-t)$, as duas partes e as três energias.<br>'
     +'<b>Método.</b> Substitua $t\\to-t$ em cada trecho da definição para obter $x(-t)$; depois aplique $\\Ev\\{x\\}=\\tfrac12[x(t)+x(-t)]$ e $\\Od\\{x\\}=\\tfrac12[x(t)-x(-t)]$ região por região, e integre o quadrado de cada resultado. Os valores nos pontos isolados em que uma região muda não afetam nenhuma energia.<br>'
     +'<b>Solução — parte (a).</b> Substitua $t$ por $-t$ em cada condição e isole $t$. O trecho $-2\\le t<0$ vira $-2\\le-t<0$; multiplicar por $-1$ inverte as desigualdades, $2\\ge t>0$, logo $x(-t)=-1$ em $0<t\\le2$. O trecho $0\\le t\\le3$ vira $0\\le-t\\le3$, isto é, $0\\ge t\\ge-3$, logo $x(-t)=2$ em $-3\\le t\\le0$. Juntando,$$x(-t)=\\begin{cases}2,&-3\\le t\\le0,\\\\[2pt] -1,&0<t\\le2,\\\\[2pt] 0,&\\text{caso contrário.}\\end{cases}$$'
     +'<b>Solução — parte (b).</b> $x(t)$ ou $x(-t)$ é não nulo em $[-3,3]$. Divida esse intervalo em cada ponto em que um deles muda, $t=-2,0,2$, e leia os dois valores em cada região:$$\\begin{aligned}-3\\le t<-2:&\\quad x(t)=0,\\;x(-t)=2,\\\\&\\quad\\Ev=\\tfrac12(0+2)=1,\;\\Od=\\tfrac12(0-2)=-1,\\\\-2\\le t<0:&\\quad x(t)=-1,\\;x(-t)=2,\\\\&\\quad\\Ev=\\tfrac12(-1+2)=\\tfrac12,\;\\Od=\\tfrac12(-1-2)=-\\tfrac32,\\\\0<t<2:&\\quad x(t)=2,\\;x(-t)=-1,\\\\&\\quad\\Ev=\\tfrac12(2-1)=\\tfrac12,\;\\Od=\\tfrac12(2+1)=\\tfrac32,\\\\2<t\\le3:&\\quad x(t)=2,\\;x(-t)=0,\\\\&\\quad\\Ev=\\tfrac12(2+0)=1,\;\\Od=\\tfrac12(2-0)=1.\\end{aligned}$$So$$\\Ev\\{x(t)\\}=\\begin{cases}1,&-3\\le t<-2,\\\\ 0.5,&-2\\le t<2,\\\\ 1,&2\\le t\\le3,\\end{cases}\\qquad\\Od\\{x(t)\\}=\\begin{cases}-1,&-3\\le t<-2,\\\\ -1.5,&-2\\le t<0,\\\\ 1.5,&0\\le t<2,\\\\ 1,&2\\le t\\le3,\\end{cases}$$ambas nulas fora de $[-3,3]$.<br>'
     +'<b>Solução — parte (c).</b> Eleve cada nível ao quadrado e integre sobre sua própria região. Para $x$:$$E_x=\\int_{-2}^{0}(-1)^{2}\\,\\d t+\\int_{0}^{3}2^{2}\\,\\d t=\\bigl[t\\bigr]_{-2}^{0}+\\bigl[4t\\bigr]_{0}^{3}=(0+2)+(12-0)=14.$$Para a parte par, $1^{2}=1$ e $(0.5)^{2}=0.25$:$$E_{\\Ev}=\\int_{-3}^{-2}1\\,\\d t+\\int_{-2}^{2}0.25\\,\\d t+\\int_{2}^{3}1\\,\\d t=1\\cdot1+0.25\\cdot4+1\\cdot1=1+1+1=3.$$Para a parte ímpar, $(\\pm1)^{2}=1$ e $(\\pm1.5)^{2}=2.25$:$$\\begin{aligned}E_{\\Od}&=\\int_{-3}^{-2}1\\,\\d t+\\int_{-2}^{0}2.25\\,\\d t+\\int_{0}^{2}2.25\\,\\d t+\\int_{2}^{3}1\\,\\d t\\\\&=1+2.25\\cdot2+2.25\\cdot2+1=1+4.5+4.5+1=11.\\end{aligned}$$Então $E_{\\Ev}+E_{\\Od}=3+11=14=E_x$.<br>'
     +'<b>Verificação.</b> As duas partes somadas reconstituem $x$ em todas as regiões. Em $(0,2)$, $0.5+1.5=2=x(t)$; em $[-3,-2)$, $1+(-1)=0=x(t)$. Além disso, a ortogonalidade dá $E_x=E_{\\Ev}+E_{\\Od}$ com os dois termos não negativos, logo $E_{\\Ev}\\le E_x$. Aqui $3<14$, como exigido.',
  err:'Calcular $\\Ev\\{x\\}$ e $\\Od\\{x\\}$ apenas na região em que o próprio $x(t)$ é não nulo, $[-2,3]$, sem perceber que $x(-t)$ é não nulo em $[-3,2]$ — um intervalo diferente —, de modo que as partes par e ímpar se estendem por $[-3,3]$, mais largo que o próprio $x$.',
  teach:'Peça que $x(-t)$ seja escrito por completo, como na parte (a), antes de tentar a parte (b). A falha mais comum é reaproveitar o suporte de $x(t)$ para $x(-t)$ em vez de refleti-lo.' },

{ id:'D1-16', module:'M1', type:'evenodd',
  stem:'Seja $x[n]$ uma sequência real arbitrária, não dada por nenhuma fórmula.',
  parts:['Prove que $\\Od\\{x\\}[0]=0$, diretamente da definição da parte ímpar.',
         'A sequência $w[n]$ tem $w[-1]=-5$, $w[0]=0$, $w[1]=5$, e zero nos demais índices. Um aluno afirma que $\\Od\\{w\\}[n]=w[n]$ para todo $n$ e $\\Ev\\{w\\}[n]=0$ para todo $n$. Determine se a afirmação está correta.',
         'Uma segunda sequência tem $y[0]=4$. Usando apenas a parte (a), e sem calcular $\\Od\\{y\\}$, explique por que $y[n]$ não pode ser uma sequência ímpar.'],
  sol:'<b>Dados.</b> A definição geral $\\Od\\{x\\}[n]=\\tfrac12(x[n]-x[-n])$, aplicada primeiro de forma abstrata e depois a um exemplo.<br>'
     +'<b>Pedido.</b> Uma identidade geral em $n=0$, e suas duas consequências.<br>'
     +'<b>Método.</b> Substitua $n=0$ na definição da parte ímpar; os dois termos que ela produz são idênticos, para qualquer sequência.<br>'
     +'<b>Solução — parte (a).</b> Faça $n=0$ na definição:$$\\Od\\{x\\}[0]=\\tfrac12\\bigl(x[0]-x[-0]\\bigr)=\\tfrac12\\bigl(x[0]-x[0]\\bigr)=\\tfrac12\\cdot0=0,$$pois $-0=0$, logo os dois termos são o mesmo número $x[0]$. Isso vale para toda sequência real $x[n]$, quaisquer que sejam seus valores.<br>'
     +'<b>Solução — parte (b).</b> Construa primeiro $w[-n]$: em $n=-1$ ela vale $w[1]=5$, em $n=0$ vale $w[0]=0$, em $n=1$ vale $w[-1]=-5$. Agora aplique as duas definições índice por índice:$$\\begin{aligned}n=-1:&\\quad\\Ev\\{w\\}=\\tfrac12(-5+5)=0,&\\Od\\{w\\}&=\\tfrac12(-5-5)=-5=w[-1],\\\\n=0:&\\quad\\Ev\\{w\\}=\\tfrac12(0+0)=0,&\\Od\\{w\\}&=\\tfrac12(0-0)=0=w[0],\\\\n=1:&\\quad\\Ev\\{w\\}=\\tfrac12(5-(-5))=0,&\\Od\\{w\\}&=\\tfrac12(5-(-5))=5=w[1].\\end{aligned}$$Em todos os outros índices, $w[n]$ e $w[-n]$ são ambos zero, logo as duas partes também são zero ali. Assim, $\\Ev\\{w\\}=0$ e $\\Od\\{w\\}=w$ em todos os índices. <b>A afirmação está correta</b> porque $w[-n]=-w[n]$ em todos os índices.<br>'
     +'<b>Solução — parte (c).</b> Se $y[n]$ fosse ímpar, seria igual à sua própria parte ímpar: $y[n]=\\Od\\{y\\}[n]$ para todo $n$, em particular em $n=0$. Mas a parte (a) mostra que $\\Od\\{y\\}[0]=0$ para <em>qualquer</em> sequência, logo uma $y$ ímpar precisaria ter $y[0]=0$. Como $y[0]=4\\neq0$, $y[n]$ não pode ser ímpar.<br>'
     +'<b>Verificação.</b> Na parte (b), $w[0]=0$, como toda sequência ímpar exige. Se apenas esse valor fosse trocado por um número não nulo, a sequência deixaria de ser ímpar. Isso confirma o resultado geral da parte (c).',
  err:'Tentar verificar a afirmação da parte (b) conferindo apenas $\\Od\\{w\\}[1]=w[1]$ e parar ali, sem conferir também $n=-1$ e sem confirmar que $\\Ev\\{w\\}$ é zero em todos os índices, e não só no índice conferido.',
  teach:'A parte (c) é o objetivo da questão: uma propriedade provada uma vez, em geral, substitui um cálculo que de outro modo teria de ser refeito para cada sinal novo. Pergunte que outros fatos sobre uma única amostra de $x[n]$ podem ser lidos das definições da mesma maneira.' },

{ id:'D1-17', module:'M1', type:'impulse', src:'MT1 Q1',
  stem:'Calcule cada uma das integrais a seguir.'
      +'$$\\begin{aligned}\\text{(i)}\\;&\\int_{-\\infty}^{\\infty}\\!\\left(3t^{2}+1\\right)\\bigl[\\delta(t+2)+\\delta(t-4)\\bigr]\\d t\\\\'
      +'\\text{(ii)}\\;&\\int_{-\\infty}^{\\infty}\\!e^{-2t}\\sin(\\pi t)\\,\\delta(t-1.5)\\,\\d t\\\\'
      +'\\text{(iii)}\\;&\\int_{-\\infty}^{\\infty}\\!t^{2}\\,\\delta(4t-8)\\,\\d t\\end{aligned}$$',
  parts:['Calcule as três integrais.',
         'Diga qual propriedade do impulso cada uma usa, e explique por que a resposta é um número e não um sinal.'],
  sol:'<b>Dados.</b> Três integrais de uma função comum multiplicada por um impulso.<br>'
     +'<b>Pedido.</b> Seus valores, e a propriedade por trás de cada uma.<br>'
     +'<b>Método.</b> A propriedade de <b>peneiramento</b>, $\\int_{-\\infty}^{\\infty}x(t)\\delta(t-t_0)\\,\\d t=x(t_0)$, avalia a função na posição do impulso. Um argumento com mudança de escala exige antes$$\\delta(at-b)=\\frac{1}{|a|}\\,\\delta\\!\\left(t-\\frac{b}{a}\\right),$$pois o impulso deve manter área unitária sob a substituição $\\tau=at-b$, $\\d t=\\d\\tau/|a|$.<br>'
     +'<b>Solução — (i).</b> A integral é linear, logo divida-a no sinal de mais e aplique o peneiramento a cada impulso em sua própria posição, $t_0=-2$ e $t_0=4$:$$\\begin{aligned}&\\int_{-\\infty}^{\\infty}\\!\\left(3t^{2}+1\\right)\\delta(t+2)\\,\\d t+\\int_{-\\infty}^{\\infty}\\!\\left(3t^{2}+1\\right)\\delta(t-4)\\,\\d t\\\\&\\qquad=\\bigl(3(-2)^{2}+1\\bigr)+\\bigl(3\\cdot4^{2}+1\\bigr)\\\\&\\qquad=(3\\cdot4+1)+(3\\cdot16+1)=13+49=62.\\end{aligned}$$'
     +'<b>Solução — (ii).</b> O impulso está em $t_0=1.5$, logo aplique o peneiramento ali:$$\\begin{aligned}\\int_{-\\infty}^{\\infty}\\!e^{-2t}\\sin(\\pi t)\\,\\delta(t-1.5)\\,\\d t&=e^{-2\\cdot1.5}\\sin(1.5\\pi)=e^{-3}\\sin\\!\\left(\\tfrac{3\\pi}{2}\\right)\\\\&=e^{-3}\\cdot(-1)=-e^{-3}\\approx-0.0498.\\end{aligned}$$'
     +'<b>Solução — (iii).</b> Reescreva o impulso com $a=4$, $b=8$: $\\delta(4t-8)=\\tfrac14\\delta\\!\\left(t-\\tfrac84\\right)=\\tfrac14\\delta(t-2)$. Depois aplique o peneiramento em $t_0=2$:$$\\int_{-\\infty}^{\\infty}t^{2}\\,\\delta(4t-8)\\,\\d t=\\int_{-\\infty}^{\\infty}t^{2}\\cdot\\tfrac14\\delta(t-2)\\,\\d t=\\tfrac14\\cdot2^{2}=\\tfrac14\\cdot4=1.$$O mesmo valor resulta da substituição direta $\\tau=4t-8$, de modo que $t=\\tfrac{\\tau+8}{4}$ e $\\d t=\\tfrac14\\d\\tau$:$$\\int_{-\\infty}^{\\infty}\\left(\\tfrac{\\tau+8}{4}\\right)^{2}\\delta(\\tau)\\,\\tfrac14\\d\\tau=\\tfrac14\\left(\\tfrac{0+8}{4}\\right)^{2}=\\tfrac14\\cdot4=1.$$'
     +'<b>Solução — parte (b).</b> As três usam a propriedade de peneiramento. O resultado é um número porque a integral percorre $t$ e elimina toda dependência em $t$. A propriedade de <b>amostragem</b> é a outra afirmação, $x(t)\\delta(t-t_0)=x(t_0)\\delta(t-t_0)$, e ela devolve um sinal: um impulso em $t_0$ com peso $x(t_0)$.<br>'
     +'<b>Verificação.</b> Se $x$ está em volts, $\\delta$ tem unidade $\\mathrm{s}^{-1}$, logo a integração devolve volts. Em (iii), $\\delta(4t-8)$ tem área $\\tfrac14$, o que confirma o fator de escala. Em (ii), $\\sin(1.5\\pi)=-1$, o que confirma o sinal algébrico.',
  err:'Tratar $\\delta(4t-8)$ como $\\delta(t-8)$, ou como $\\delta(t-2)$ sem o fator $\\tfrac14$. Comprimir o argumento comprime o impulso, e sua área precisa ser restaurada.',
  teach:'A parte (b) separa as duas propriedades. Um aluno que escreve $x(t)\\delta(t-t_0)=x(t_0)$ transformou, sem perceber, um sinal em um número e cometerá o mesmo deslize no Módulo 3.' },

{ id:'D1-18', module:'M1', type:'impulse',
  stem:'Sejam $$g(t)=3\\delta(t+1)-2\\delta(t-2),\\qquad v(t)=\\int_{-\\infty}^{t}g(\\tau)\\,\\d\\tau.$$',
  parts:['Usando $u(t)=\\displaystyle\\int_{-\\infty}^{t}\\delta(\\tau)\\,\\d\\tau$, expresse $v(t)$ como uma combinação de funções degrau unitário.',
         'Esboce $v(t)$ para $-3\\le t\\le4$.',
         'Leia $v(0)$ e $v(3)$ no esboço e confira-os com a fórmula da parte (a).'],
  sol:'<b>Dados.</b> Um sinal formado por dois impulsos ponderados e deslocados, e sua integral cumulativa.<br>'
     +'<b>Pedido.</b> $v(t)$ como uma escada, e dois de seus valores conferidos de duas maneiras.<br>'
     +'<b>Método.</b> A integração é linear, logo a integral cumulativa de uma soma de impulsos é a mesma soma das integrais cumulativas de cada impulso isolado. Para um impulso deslocado, substitua $\\sigma=\\tau-t_0$, $\\d\\sigma=\\d\\tau$, de modo que o limite superior $\\tau=t$ vira $\\sigma=t-t_0$:$$\\int_{-\\infty}^{t}\\delta(\\tau-t_0)\\,\\d\\tau=\\int_{-\\infty}^{t-t_0}\\delta(\\sigma)\\,\\d\\sigma=u(t-t_0),$$pela definição do degrau dada na parte (a).<br>'
     +'<b>Solução — parte (a).</b> Substitua $g$ na integral cumulativa e divida-a por linearidade:$$\\begin{aligned}v(t)&=\\int_{-\\infty}^{t}\\bigl[3\\delta(\\tau+1)-2\\delta(\\tau-2)\\bigr]\\,\\d\\tau\\\\&=3\\int_{-\\infty}^{t}\\delta(\\tau+1)\\,\\d\\tau-2\\int_{-\\infty}^{t}\\delta(\\tau-2)\\,\\d\\tau\\\\&=3u(t+1)-2u(t-2),\\end{aligned}$$usando o resultado do Método com $t_0=-1$ e $t_0=2$.<br>'
     +'<b>Solução — parte (b).</b> Avalie os dois degraus em cada intervalo entre os pontos de salto $t=-1$ e $t=2$:$$\\begin{aligned}t<-1:&\\quad u(t+1)=0,\\;u(t-2)=0,&v(t)&=3\\cdot0-2\\cdot0=0,\\\\-1<t<2:&\\quad u(t+1)=1,\\;u(t-2)=0,&v(t)&=3\\cdot1-2\\cdot0=3,\\\\t>2:&\\quad u(t+1)=1,\\;u(t-2)=1,&v(t)&=3\\cdot1-2\\cdot1=1.\\end{aligned}$$Logo $v(t)$ é uma escada: $0$ para $t<-1$, sobe para $3$ em $t=-1$ e se mantém até $t=2$, depois cai $2$, para $1$, e se mantém a partir de $t=2$.<br>'
     +'<b>Solução — parte (c).</b> Pelo esboço, $v(0)=3$ (entre os dois degraus) e $v(3)=1$ (depois de ambos). Pela fórmula: $v(0)=3u(1)-2u(-2)=3\\cdot1-2\\cdot0=3$, e $v(3)=3u(4)-2u(1)=3\\cdot1-2\\cdot1=1$. Os dois concordam.<br>'
     +'<b>Verificação.</b> O nível final da escada, quando $t\\to\\infty$, deve ser igual à área total sob $g(t)$, que é a soma dos pesos dos dois impulsos: $3+(-2)=1$. O esboço se estabiliza em $1$ para $t$ grande, coincidindo com essa soma de pesos sem depender da posição de nenhum degrau.',
  figSol:()=>{const v=t=>t<-1?0:(t<2?3:1);
    const a=P.Axes({w:1080,h:270,xr:[-3,4],yr:[-0.5,3.8],xlabel:'t\\;(\\text{s})',ylabel:'v(t)',
      pad:{l:52,r:28,t:30,b:38},xstep:1,ystep:1});
    a.curve(v,{color:C.mid});
    [-1,2].forEach(t=>a.vline(t,{color:C.muted,opacity:.5}));
    return a.svg();},
  err:'Escrever $v(t)=3\\delta(t+1)-2\\delta(t-2)$, isto é, deixar a resposta como os impulsos originais em vez de integrá-los em degraus. A integral cumulativa de um impulso é um degrau, e não outro impulso.',
  teach:'Peça o nível final da escada antes de desenhar o esboço, usando apenas a soma dos pesos. Um aluno que não consegue prevê-lo não entendeu que o degrau é a integral cumulativa do impulso.' },

{ id:'D1-19', module:'M1', type:'impulse',
  stem:'Seja $x[n]$ com $x[-1]=5$, $x[0]=-3$, $x[1]=2$, $x[2]=7$, e zero nos demais índices.',
  parts:['Escreva explicitamente como sequência o resultado da propriedade de amostragem, $x[n]\\delta[n-1]$.',
         'Escreva como número o resultado da propriedade de peneiramento, $\\displaystyle\\sum_{n=-\\infty}^{\\infty}x[n]\\delta[n-1]$, e confirme que ele é igual a $x[1]$.',
         'Usando a propriedade de representação $x[n]=\\displaystyle\\sum_{k=-\\infty}^{\\infty}x[k]\\delta[n-k]$, escreva seus quatro termos não nulos para este $x[n]$ e confirme que a soma reproduz $x[0]$.'],
  sol:'<b>Dados.</b> Uma sequência de quatro amostras e o índice $n_0=1$.<br>'
     +'<b>Pedido.</b> As duas propriedades do impulso aplicadas em $n_0=1$, e a propriedade de representação avaliada em $n=0$.<br>'
     +'<b>Método.</b> A amostragem multiplica $x[n]$ por um impulso deslocado e deixa uma única amostra não nula. O peneiramento soma esse produto e devolve um número. A propriedade de representação reconstrói $x[n]$ colocando um impulso ponderado em cada amostra não nula. Em todos os casos, o fato-chave é $\\delta[n-k]=1$ quando $n=k$ e $0$ caso contrário.<br>'
     +'<b>Solução — parte (a).</b> $\\delta[n-1]$ vale $1$ apenas em $n=1$, logo o produto $x[n]\\delta[n-1]$ é zero em todos os índices exceto $n=1$, onde vale $x[1]\\cdot1=2$:$$x[n]\\delta[n-1]=x[1]\\delta[n-1]=2\\delta[n-1].$$Essa sequência vale $2$ em $n=1$ e zero nos demais índices.<br>'
     +'<b>Solução — parte (b).</b> Some a sequência da parte (a). Todo termo com $n\\neq1$ é zero, logo só o termo $n=1$ sobrevive:$$\\sum_{n=-\\infty}^{\\infty}x[n]\\delta[n-1]=x[1]\\delta[0]=x[1]\\cdot1=2,$$e $x[1]=2$, como dado.<br>'
     +'<b>Solução — parte (c).</b> A soma em $k$ tem termo não nulo apenas onde $x[k]\\neq0$, isto é, em $k=-1,0,1,2$:$$\\begin{aligned}x[n]&=x[-1]\\delta[n+1]+x[0]\\delta[n]+x[1]\\delta[n-1]+x[2]\\delta[n-2]\\\\&=5\\delta[n+1]-3\\delta[n]+2\\delta[n-1]+7\\delta[n-2].\\end{aligned}$$Em $n=0$ os quatro impulsos assumem os valores $\\delta[1]=0$, $\\delta[0]=1$, $\\delta[-1]=0$, $\\delta[-2]=0$:$$5\\cdot0-3\\cdot1+2\\cdot0+7\\cdot0=-3=x[0].$$'
     +'<b>Verificação.</b> Em $n=-1$, a mesma representação dá $5\\delta[0]-3\\delta[-1]+2\\delta[-2]+7\\delta[-3]=5\\cdot1-3\\cdot0+2\\cdot0+7\\cdot0=5=x[-1]$. Isso confirma a fórmula em um segundo índice.',
  err:'Escrever o resultado da amostragem na parte (a) como o número $2$ em vez da sequência $2\\delta[n-1]$. A amostragem gera um sinal que, por acaso, tem uma só amostra não nula; ele só se reduz a um número depois de somado.',
  teach:'Peça a verificação em um segundo índice, como na etapa de Verificação, antes de aceitar a parte (c). Um único índice coincidente é um teste fraco; a propriedade de representação tem de valer em todos os índices.' },

{ id:'D1-20', module:'M1', type:'impulse',
  stem:'Sejam $$x[n]=\\delta[n]+2\\delta[n-2]-\\delta[n-4],\\qquad y[n]=\\sum_{k=-\\infty}^{n}x[k].$$',
  parts:['Calcule $y[n]$ para $-2\\le n\\le6$.',
         'Expresse $y[n]$ em forma fechada como uma combinação de funções degrau unitário e confira-a com a parte (a).',
         'Um sinal de tempo contínuo $p(t)=\\delta(t)+2\\delta(t-2)-\\delta(t-4)$ tem os mesmos pesos nas mesmas posições. Escreva sua integral cumulativa $q(t)=\\displaystyle\\int_{-\\infty}^{t}p(\\tau)\\,\\d\\tau$ diretamente, por analogia com $y[n]$, sem repetir o cálculo.'],
  sol:'<b>Dados.</b> Um trem finito de três impulsos unitários ponderados e deslocados, e sua soma cumulativa.<br>'
     +'<b>Pedido.</b> A soma cumulativa como tabela e em forma fechada, e sua correspondente de tempo contínuo.<br>'
     +'<b>Método.</b> A soma cumulativa de um impulso deslocado é um degrau: $\\sum_{k=-\\infty}^{n}\\delta[k-k_0]$ vale $1$ se o índice $k_0$ está dentro da faixa $k\\le n$, isto é, se $n\\ge k_0$, e $0$ caso contrário. Isso é exatamente $u[n-k_0]$. A soma é linear, logo se distribui sem alteração sobre os três termos de $x[n]$.<br>'
     +'<b>Solução — parte (a).</b> $y[n]$ soma todas as amostras de $x$ com índices $\\le n$. As amostras não nulas são $x[0]=1$, $x[2]=2$, $x[4]=-1$, logo a soma cumulativa só muda quando $n$ passa por $0$, $2$ e $4$:$$\\begin{aligned}n=-2,-1:&\\quad\\text{ainda nenhuma amostra não nula,}&y[n]&=0,\\\\n=0,1:&\\quad x[0]\\text{ incluído,}&y[n]&=1,\\\\n=2,3:&\\quad x[0]+x[2],&y[n]&=1+2=3,\\\\n=4,5,6:&\\quad x[0]+x[2]+x[4],&y[n]&=3-1=2.\\end{aligned}$$Logo$$y[n]=0,0,1,1,3,3,2,2,2\\quad\\text{para}\\quad n=-2,-1,0,1,2,3,4,5,6.$$'
     +'<b>Solução — parte (b).</b> Substitua $x$ e divida a soma por linearidade:$$\\begin{aligned}y[n]&=\\sum_{k=-\\infty}^{n}\\bigl(\\delta[k]+2\\delta[k-2]-\\delta[k-4]\\bigr)\\\\&=\\sum_{k=-\\infty}^{n}\\delta[k]+2\\sum_{k=-\\infty}^{n}\\delta[k-2]-\\sum_{k=-\\infty}^{n}\\delta[k-4]\\\\&=u[n]+2u[n-2]-u[n-4].\\end{aligned}$$Conferindo com a parte (a) em $n=4$: $u[4]+2u[2]-u[0]=1+2\\cdot1-1=2$, como na tabela. Em $n=1$: $u[1]+2u[-1]-u[-3]=1+0-0=1$, também como na tabela.<br>'
     +'<b>Solução — parte (c).</b> A soma cumulativa trocou cada $\\delta[n-k]$ por $u[n-k]$ com o peso inalterado; a integral cumulativa faz o mesmo com $\\delta(t-t_0)\\to u(t-t_0)$, logo, pelo mesmo argumento,$$q(t)=u(t)+2u(t-2)-u(t-4),$$uma escada com os mesmos três níveis de $y[n]$, em $t=0,2,4$ em vez de $n=0,2,4$.<br>'
     +'<b>Verificação.</b> Depois de todos os impulsos, a soma cumulativa deve ser igual à soma de seus pesos, $1+2-1=2$. A tabela dá $y[n]=2$ para $n\\ge4$, e o resultado de tempo contínuo dá $q(t)=2$ para $t\\ge4$.',
  figSol:()=>{const a=P.Axes({w:1080,h:270,xr:[-3,7],yr:[-0.5,3.8],xlabel:'n',ylabel:'y[n]',
      pad:{l:52,r:28,t:30,b:34},xstep:1,ystep:1});
    a.stem([[-2,0],[-1,0],[0,1],[1,1],[2,3],[3,3],[4,2],[5,2],[6,2]],{color:C.mid});
    return a.svg();},
  err:'Apresentar a soma cumulativa como outro trem de impulsos, lendo $u[n]+2u[n-2]-u[n-4]$ como uma soma de amostras em vez de uma soma de degraus, de modo que o gráfico da resposta mostra pontos isolados em vez de uma escada que mantém seu valor entre os saltos.',
  teach:'A parte (c) é a que merece insistência. Um aluno que só consegue obter $q(t)$ repetindo a integração, em vez de reescrever $y[n]$ com a nova variável, não entendeu que as construções discreta e contínua são o mesmo argumento em duas notações.' },

/* ----------------------------------------------------------------------
   Full-length questions. Each carries one statement and several lettered
   parts, and every later part rests on the signal an earlier part built.
   ---------------------------------------------------------------------- */

{ id:'D1-21', module:'M1', type:'full', src:'MT1 Q1',
  stem:'Resolva as partes a seguir na ordem. As partes (b) a (e) usam todas o sinal $x(t)$ representado abaixo.',
  parts:['$x[n]=\\cos\\!\\left(\\tfrac{4\\pi}{9}n-2\\right)$ é periódico? Em caso afirmativo, determine seu período fundamental.',
         'Calcule a energia $E_\\infty$ de $x(t)$.',
         'Esboce $y(t)=x\\!\\left(3-\\tfrac{t}{2}\\right)$.',
         'Esboce $z(t)=\\Ev\\{y(t)\\}$, a parte par do sinal $y(t)$ da parte (c).',
         'Calcule $\\int_{-\\infty}^{\\infty}z(t)\\{\\delta(t+4)+\\delta(t-8)\\}\\,\\d t$, com $z(t)$ definido na parte (d).'],
  figure:()=>{const a=P.Axes({w:1080,h:250,xr:[-1.4,4.6],yr:[-0.4,2.6],xlabel:'t\\;(\\text{s})',ylabel:'x(t)',
      pad:{l:52,r:28,t:30,b:38},xstep:1,ystep:1});
    a.poly([[-1.4,0],[0,0],[1,2],[3,0],[4.6,0]],{color:C.in}); return a.svg();},
  sol:'<b>Dados.</b> Um cosseno de tempo discreto, e um pulso triangular $x(t)=2t$ em $0\\le t\\le1$, $x(t)=3-t$ em $1\\le t\\le3$, zero nos demais instantes.<br>'
     +'<b>Pedido.</b> Um período, uma energia, dois gráficos e uma integral com um par de impulsos.<br>'
     +'<b>Método.</b> Teste a razão de frequência de tempo discreto na parte (a). Integre os trechos ao quadrado na parte (b). Mapeie o argumento de $x$ na parte (c), forme a parte par desse resultado na parte (d) e aplique o peneiramento ao $z(t)$ resultante na parte (e). Essa ordem é necessária porque as partes (d) e (e) usam resultados anteriores.<br>'
     +'<b>Solução — parte (a).</b> $\\omega_0=\\tfrac{4\\pi}{9}$. Forme a razão:$$\\frac{\\omega_0}{2\\pi}=\\frac{4\\pi/9}{2\\pi}=\\frac{4}{18}=\\frac{2}{9},$$racional, logo a sequência se repete. Então$$N=\\frac{2\\pi}{\\omega_0}k=\\frac{2\\pi\\cdot9}{4\\pi}k=\\frac{9}{2}k,$$que é inteiro somente quando $k$ é par; a menor escolha, $k=2$, dá $N_0=9$. A fase $-2$ não tem papel no teste.<br>'
     +'<b>Solução — parte (b).</b> Substitua os dois trechos em $E_\\infty=\\int|x(t)|^{2}\\,\\d t$ e calcule cada integral:$$\\begin{aligned}\\int_{0}^{1}(2t)^{2}\\,\\d t&=\\int_{0}^{1}4t^{2}\\,\\d t=\\left[\\frac{4t^{3}}{3}\\right]_{0}^{1}=\\frac43-0=\\frac43,\\\\[4pt]\\int_{1}^{3}(3-t)^{2}\\,\\d t&=\\int_{2}^{0}s^{2}\\,(-\\d s)=\\int_{0}^{2}s^{2}\\,\\d s=\\left[\\frac{s^{3}}{3}\\right]_{0}^{2}=\\frac83,\\end{aligned}$$em que a segunda linha substitui $s=3-t$, $\\d s=-\\d t$, com $t=1\\mapsto s=2$ e $t=3\\mapsto s=0$. Somando,$$E_\\infty=\\frac43+\\frac83=\\frac{12}{3}=4\\;\\text{J}.$$'
     +'<b>Solução — parte (c).</b> Escreva o argumento como $s=3-\\tfrac t2$: o coeficiente $-\\tfrac12$ significa que o sinal é refletido e expandido por $2$. <em>Suporte.</em> $y(t)\\neq0$ onde $0\\le s\\le3$:$$0\\le3-\\tfrac t2\\le3\\;\\Longrightarrow\\;-3\\le-\\tfrac t2\\le0\\;\\Longrightarrow\\;6\\ge t\\ge0,$$multiplicando por $-2$ no último passo e invertendo as desigualdades. Logo o suporte é $0\\le t\\le6$, o dobro da largura original. <em>Trechos.</em> O trecho $x(s)=2s$ vale onde $0\\le s\\le1$:$$0\\le3-\\tfrac t2\\le1\\;\\Longrightarrow\\;-3\\le-\\tfrac t2\\le-2\\;\\Longrightarrow\\;4\\le t\\le6,$$e ali $y(t)=2\\left(3-\\tfrac t2\\right)=6-t$. O trecho $x(s)=3-s$ vale onde $1\\le s\\le3$:$$1\\le3-\\tfrac t2\\le3\\;\\Longrightarrow\\;-2\\le-\\tfrac t2\\le0\\;\\Longrightarrow\\;0\\le t\\le4,$$e ali $y(t)=3-\\left(3-\\tfrac t2\\right)=\\tfrac t2$. <em>Pico.</em> $x$ tem pico em $s=1$; fazer $3-\\tfrac t2=1$ dá $\\tfrac t2=2$, logo $t=4$, e $y(4)=\\tfrac42=2$ mantém a altura $2$. O pulso é um triângulo em $[0,6]$ com pico em $(4,2)$.<br>'
     +'<b>Solução — parte (d).</b> $z(t)=\\tfrac12[y(t)+y(-t)]$. $y(-t)$ é não nulo onde $0\\le-t\\le6$, isto é, $-6\\le t\\le0$. Logo $y$ ocupa $[0,6]$ e $y(-t)$ ocupa $[-6,0]$, e os dois nunca se sobrepõem, exceto no ponto isolado $t=0$. Para $t>0$ só $y(t)$ está presente, $z(t)=\\tfrac12y(t)$; para $t<0$ só $y(-t)$ está presente, $z(t)=\\tfrac12y(-t)$. Como $|t|=t$ para $t>0$ e $|t|=-t$ para $t<0$,$$z(t)=\\tfrac12 y(|t|),$$um par de triângulos em $[-6,6]$ com picos em $t=\\pm4$ e altura $\\tfrac12\\cdot2=1$.<br>'
     +'<b>Solução — parte (e).</b> Divida por linearidade e aplique o peneiramento a cada impulso em sua própria posição, $t_0=-4$ e $t_0=8$:$$\\int_{-\\infty}^{\\infty}z(t)\\{\\delta(t+4)+\\delta(t-8)\\}\\,\\d t=z(-4)+z(8).$$Pela parte (d), $z(-4)=\\tfrac12y(|-4|)=\\tfrac12y(4)=\\tfrac12\\cdot2=1$, e $z(8)=\\tfrac12y(8)=0$ porque $8$ está fora do suporte $[0,6]$ de $y$. Logo a integral vale $1+0=1$. O segundo impulso está fora do suporte de $z$, logo não contribui com nada.<br>'
     +'<b>Verificação.</b> Em (b) o triângulo nunca passa de $2$ e dura $3$ segundos, logo $E_\\infty\\le2^{2}\\cdot3=12$, e $4$ respeita esse limite. Em (c) a largura passou de $3$ para $6$, que é o fator $1/|a|=2$ prometido pela mudança de escala. Em (d), $z(0)=\\tfrac12[y(0)+y(0)]=0$, e $z$ é par por construção. Em (e) a resposta é $z(-4)=\\tfrac12y(4)=\\tfrac12\\cdot2=1$, o pico de $y$ pela metade, como deve ser a parte par de um sinal unilateral.',
  figSol:()=>pair(
    (()=>{const a=P.Axes({w:520,h:240,xr:[-1.2,7.2],yr:[-0.4,2.6],xlabel:'t\\;(\\text{s})',ylabel:'y(t)',
      pad:{l:48,r:26,t:28,b:36},xstep:2,ystep:1});
      a.poly([[-1.2,0],[0,0],[4,2],[6,0],[7.2,0]],{color:C.out}); return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:240,xr:[-7.2,7.2],yr:[-0.4,2.6],xlabel:'t\\;(\\text{s})',ylabel:'z(t)',
      pad:{l:48,r:26,t:28,b:36},xstep:2,ystep:1});
      a.poly([[-7.2,0],[-6,0],[-4,1],[0,0],[4,1],[6,0],[7.2,0]],{color:C.mid}); return a.svg();})()),
  err:'Mudar a escala antes de deslocar na parte (c) e informar um suporte $[-6,0]$ ou um pico em $t=2$. Escreva o argumento como $3-t/2$ e mapeie as bordas do suporte uma de cada vez; a largura deve resultar no dobro da original.',
  teach:'Peça a largura do suporte após a parte (c) antes de conferir qualquer outra coisa. Um aluno cuja resposta não tem $6$ unidades de largura tem um erro que vai se propagar para (d) e (e), e detectá-lo aqui salva o resto da questão.' },

{ id:'D1-22', module:'M1', type:'full', src:'MT1 Q1',
  stem:'Resolva as partes a seguir na ordem. As partes (c) e (d) usam o sinal $y(t)$ representado abaixo.',
  parts:['O sinal $x(t)=2je^{j5t}$ é periódico? Em caso afirmativo, qual é seu período fundamental?',
         'Determine a energia $E_\\infty$ do sinal $x[n]=3^{-n}u[n]$.',
         'Esboce $y(-3t+2)$ usando o sinal dado $y(t)$.',
         'Esboce a parte par de $y(t)$.',
         'Calcule $\\int_{-\\infty}^{\\infty}e^{-t}\\delta(2t-4)\\,\\d t$.'],
  figure:()=>{const a=P.Axes({w:1080,h:260,xr:[-3.2,3.2],yr:[-1.6,3.6],xlabel:'t\\;(\\text{s})',ylabel:'y(t)',
      pad:{l:52,r:28,t:30,b:38},xstep:1,ystep:1});
    a.poly([[-3.2,0],[-2,0],[-2,-1],[2,3],[2,0],[3.2,0]],{color:C.in}); return a.svg();},
  sol:'<b>Dados.</b> Uma exponencial complexa de tempo contínuo, uma sequência decrescente e uma rampa $y(t)=t+1$ em $-2\\le t\\le2$, zero nos demais instantes.<br>'
     +'<b>Pedido.</b> Um período, uma energia, dois gráficos e uma integral com um impulso com mudança de escala.<br>'
     +'<b>Método.</b> Use a fórmula do período da exponencial de tempo contínuo na parte (a) e uma série geométrica para a energia na parte (b). Na parte (c), mapeie o suporte pelo novo argumento. Na parte (d), some o sinal à sua reflexão. Na parte (e), faça a mudança de escala do impulso antes de aplicar o peneiramento.<br>'
     +'<b>Solução — parte (a).</b> $x(t)=2je^{j5t}$ tem $\\omega_0=5$ rad/s. A periodicidade exige $x(t+T)=x(t)$, e$$x(t+T)=2je^{j5(t+T)}=2je^{j5t}e^{j5T}=x(t)\\,e^{j5T},$$logo a condição é $e^{j5T}=1$, que vale pela primeira vez quando $5T=2\\pi$. Toda exponencial complexa de tempo contínuo é periódica, com$$T_0=\\frac{2\\pi}{|\\omega_0|}=\\frac{2\\pi}{5}\\;\\text{s}\\approx1.257\\;\\text{s}.$$A constante $2j$ muda a escala e gira o fasor, mas não altera a frequência com que ele retorna.<br>'
     +'<b>Solução — parte (b).</b> Eleve a sequência ao quadrado: $|x[n]|^{2}=\\left(3^{-n}\\right)^{2}=3^{-2n}=9^{-n}=\\left(\\tfrac19\\right)^{n}$, não nula apenas para $n\\ge0$ por causa do degrau. Esta é uma série geométrica de razão $r=\\tfrac19$, e $|r|<1$, logo ela converge:$$E_\\infty=\\sum_{n=0}^{\\infty}\\left(\\tfrac19\\right)^{n}=\\frac{1}{1-\\tfrac19}=\\frac{1}{\\tfrac89}=\\frac98=1.125\\;\\text{J}.$$'
     +'<b>Solução — parte (c).</b> O argumento é $s=-3t+2$. <em>Suporte.</em> $y(s)\\neq0$ onde $-2\\le s\\le2$:$$-2\\le-3t+2\\le2\\;\\Longrightarrow\\;-4\\le-3t\\le0\\;\\Longrightarrow\\;\\tfrac43\\ge t\\ge0,$$subtraindo $2$ e depois dividindo por $-3$, o que inverte as desigualdades. Logo o suporte é $0\\le t\\le\\tfrac43$, um terço da largura original, e o coeficiente negativo inverte a ordem. <em>Fórmula.</em> Nesse intervalo $y(s)=s+1$, logo$$y(-3t+2)=(-3t+2)+1=3-3t,$$que vai de $3-0=3$ em $t=0$ até $3-3\\cdot\\tfrac43=3-4=-1$ em $t=\\tfrac43$.<br>'
     +'<b>Solução — parte (d).</b> A reflexão é $y(-t)=(-t)+1=1-t$ onde $-2\\le-t\\le2$, isto é, $-2\\le t\\le2$: o mesmo intervalo de $y$. Logo, em $|t|<2$ ambos estão presentes:$$\\Ev\\{y(t)\\}=\\tfrac12\\bigl[(t+1)+(1-t)\\bigr]=\\tfrac12\\cdot2=1,$$e fora, em $|t|>2$, ambos se anulam. A parte par é um retângulo de altura $1$ em $-2<t<2$. A parcela em rampa $t$ de $y$ é ímpar e se cancela por completo; só a constante $1$ sobrevive.<br>'
     +'<b>Solução — parte (e).</b> Mude a escala do impulso com $a=2$, $b=4$: $\\delta(2t-4)=\\tfrac12\\delta\\!\\left(t-\\tfrac42\\right)=\\tfrac12\\delta(t-2)$. Depois aplique o peneiramento em $t_0=2$:$$\\int_{-\\infty}^{\\infty}e^{-t}\\,\\delta(2t-4)\\,\\d t=\\int_{-\\infty}^{\\infty}e^{-t}\\cdot\\tfrac12\\delta(t-2)\\,\\d t=\\tfrac12e^{-2}\\approx\\tfrac12\\cdot0.1353\\approx0.0677.$$'
     +'<b>Verificação.</b> Em (b) só o primeiro termo já vale $1$ e os demais somam $\\tfrac18$, logo $\\tfrac98$ tem a ordem de grandeza certa. Em (c) a largura passou de $4$ para $\\tfrac43$, o fator $1/|a|=\\tfrac13$ prometido pela mudança de escala, e um valor interior confirma o sinal algébrico: em $t=\\tfrac23$ o argumento é $-3\\cdot\\tfrac23+2=0$ e $y(0)=1$, coincidindo com $3-3\\cdot\\tfrac23=1$. Em (d) as partes par e ímpar somadas devem reconstituir o sinal: $1+t=y(t)$ em $|t|<2$, como ocorre. Em (e), esquecer o fator daria $e^{-2}$, o dobro da resposta.',
  figSol:()=>pair(
    (()=>{const a=P.Axes({w:520,h:250,xr:[-0.8,2.2],yr:[-1.6,3.6],xlabel:'t\\;(\\text{s})',ylabel:'y(-3t+2)',
      pad:{l:56,r:26,t:28,b:36},xstep:1,ystep:1});
      a.poly([[-0.8,0],[0,0],[0,3],[4/3,-1],[4/3,0],[2.2,0]],{color:C.out}); return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:250,xr:[-3.2,3.2],yr:[-1.6,3.6],xlabel:'t\\;(\\text{s})',ylabel:'\\Ev\\{y(t)\\}',
      pad:{l:56,r:26,t:28,b:36},xstep:1,ystep:1});
      a.poly([[-3.2,0],[-2,0],[-2,1],[2,1],[2,0],[3.2,0]],{color:C.mid}); return a.svg();})()),
  err:'Escrever $\\delta(2t-4)=\\delta(t-2)$ na parte (e) e perder o fator $\\tfrac12$. A regra de mudança de escala $\\delta(at-b)=\\tfrac{1}{|a|}\\delta\\!\\left(t-\\tfrac ba\\right)$ se aplica ao impulso exatamente como a qualquer outro sinal, e o que muda é o peso.',
  teach:'Na parte (d), separe a rampa da constante. A rampa é ímpar em torno de $t=0$, e a constante é par, logo só a constante permanece na parte par.' },

{ id:'D1-23', module:'M1', type:'full', src:'MT1 Q1',
  stem:'Resolva as partes a seguir na ordem. As partes (b) e (c) usam a sequência $x_1[n]$ da parte (a); as partes (d) e (e) usam o sinal $x_3(t)$ representado abaixo.',
  parts:['Esboce e indique os valores do sinal $x_1[n]=\\sum_{k=-\\infty}^{\\infty}\\{\\delta[n-3k]-\\delta[n+1+4k]\\}$.',
         'O $x_1[n]$ da parte (a) é periódico? Em caso afirmativo, qual é seu período fundamental?',
         'Para o $x_1[n]$ da parte (a), esboce a parte ímpar de $x_2[n]=\\begin{cases}x_1[n],&-3\\le n\\le3\\\\0,&\\text{caso contrário.}\\end{cases}$',
         'Calcule a energia $E_\\infty$ de $x_3(t)$.',
         'Para o $x_3(t)$ da parte (d), calcule $\\int_{-\\infty}^{\\infty}x_3(t)\\delta(t+0.6)\\,\\d t$.'],
  figure:()=>{const a=P.Axes({w:1080,h:250,xr:[-3.2,3.2],yr:[-0.4,2.6],xlabel:'t\\;(\\text{s})',ylabel:'x_3(t)',
      pad:{l:52,r:28,t:30,b:38},xstep:1,ystep:1});
    a.poly([[-3.2,0],[-2,0],[-2,2],[0,0],[2,2],[2,0],[3.2,0]],{color:C.in}); return a.svg();},
  sol:'<b>Dados.</b> Uma diferença de dois trens de impulsos, e um pulso em forma de V, $x_3(t)=|t|$ em $|t|\\le2$, zero nos demais instantes.<br>'
     +'<b>Pedido.</b> Um esboço, um período, uma parte ímpar, uma energia e uma integral de peneiramento.<br>'
     +'<b>Método.</b> Localize as amostras de cada trem de impulsos e some seus pesos nos índices em comum. Use o mínimo múltiplo comum dos períodos dos trens na parte (b). Aplique a definição de parte ímpar à sequência janelada na parte (c), eleve ao quadrado e integre o pulso na parte (d), e use o peneiramento na parte (e).<br>'
     +'<b>Solução — parte (a).</b> O primeiro trem, $\\sum_k\\delta[n-3k]$, coloca $+1$ onde $n=3k$, isto é, em todo $n\\equiv0\\pmod 3$: $\\dots,-3,0,3,6,9,\\dots$. O segundo trem, $-\\sum_k\\delta[n+1+4k]$, coloca $-1$ onde $n+1+4k=0$, isto é, $n=-1-4k$: $k=0,-1,-2,-3$ dão $n=-1,3,7,11$, logo todo $n\\equiv3\\pmod 4$. Em um trecho $0\\le n\\le11$ isso dá $+1$ em $n=0,3,6,9$ e $-1$ em $n=3,7,11$. O índice $n=3$ recebe ambos, e $(+1)+(-1)=0$:$$x_1[0]=1,\\;x_1[3]=0,\\;x_1[6]=1,\\;x_1[7]=-1,\\;x_1[9]=1,\\;x_1[11]=-1,$$e zero em todos os outros índices do trecho.<br>'
     +'<b>Solução — parte (b).</b> O primeiro trem se repete a cada $3$ amostras e o segundo a cada $4$. Como $\\gcd(3,4)=1$, o mínimo múltiplo comum é o produto:$$N_0=\\operatorname{lcm}(3,4)=3\\cdot4=12.$$Nada mais curto serve: um deslocamento de $3$ deixa o primeiro trem inalterado mas move o segundo, e um deslocamento de $4$ faz o inverso.<br>'
     +'<b>Solução — parte (c).</b> Janelar em $-3\\le n\\le3$ mantém as amostras de $x_1$ nessa faixa. Os múltiplos de $3$ ali são $n=-3,0,3$, cada um com $+1$ do primeiro trem. Os índices $\\equiv3\\pmod4$ ali são $n=-1$ (pois $-1=3-4$) e $n=3$, cada um com $-1$ do segundo. Logo $x_2[-3]=1$, $x_2[-1]=-1$, $x_2[0]=1$, $x_2[3]=1-1=0$, e zero nos demais índices. Depois aplique $\\Od\\{x_2\\}[n]=\\tfrac12(x_2[n]-x_2[-n])$ em cada índice em que algum dos termos é não nulo:$$\\begin{aligned}n=-3:&\\quad\\tfrac12(x_2[-3]-x_2[3])=\\tfrac12(1-0)=\\tfrac12,\\\\n=-1:&\\quad\\tfrac12(x_2[-1]-x_2[1])=\\tfrac12(-1-0)=-\\tfrac12,\\\\n=0:&\\quad\\tfrac12(x_2[0]-x_2[0])=0,\\\\n=1:&\\quad\\tfrac12(x_2[1]-x_2[-1])=\\tfrac12(0-(-1))=\\tfrac12,\\\\n=3:&\\quad\\tfrac12(x_2[3]-x_2[-3])=\\tfrac12(0-1)=-\\tfrac12,\\end{aligned}$$e zero em todos os outros índices, inclusive $n=\\pm2$.<br>'
     +'<b>Solução — parte (d).</b> Eleve o pulso ao quadrado: $|x_3(t)|^{2}=|t|^{2}=t^{2}$ em $[-2,2]$. Então$$E_\\infty=\\int_{-2}^{2}t^{2}\\,\\d t=\\left[\\frac{t^{3}}{3}\\right]_{-2}^{2}=\\frac{8}{3}-\\left(-\\frac{8}{3}\\right)=\\frac{16}{3}\\;\\text{J}\\approx5.333\\;\\text{J}.$$'
     +'<b>Solução — parte (e).</b> O peneiramento devolve o valor do sinal na posição do impulso, $t_0=-0.6$, que está dentro do suporte $[-2,2]$:$$\\int_{-\\infty}^{\\infty}x_3(t)\\delta(t+0.6)\\,\\d t=x_3(-0.6)=|-0.6|=0.6.$$'
     +'<b>Verificação.</b> Em (b), $12/3=4$ e $12/4=3$: o comprimento $12$ contém quatro períodos do primeiro trem e três do segundo, ambos números inteiros. Em (c) a parte ímpar deve se anular em $n=0$, e se anula, pois $\\tfrac12(x_2[0]-x_2[0])=0$ qualquer que seja $x_2[0]$. Em (d) o pulso nunca passa de $2$ e dura $4$ segundos, logo $E_\\infty\\le2^{2}\\cdot4=16$; $\\tfrac{16}{3}$ respeita esse limite. Em (e) o valor é lido no braço esquerdo do V, onde $x_3(t)=-t$, o que dá $-(-0.6)=0.6$.',
  figSol:()=>pair(
    (()=>{const a=P.Axes({w:520,h:250,xr:[-1.6,12.6],yr:[-1.6,1.6],xlabel:'n',ylabel:'x_1[n]',
      pad:{l:48,r:26,t:28,b:34},xstep:3,ystep:1});
      a.stem([[0,1],[3,0],[6,1],[7,-1],[9,1],[11,-1]],{color:C.in}); return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:250,xr:[-4.6,4.6],yr:[-1.1,1.1],xlabel:'n',ylabel:'\\Od\\{x_2\\}[n]',
      pad:{l:56,r:26,t:28,b:34},xstep:1,ystep:0.5,
      yticksLeft:P.labelScale()>1});   /* projector: the grown numbers leave the stems at n=±1 */
      a.stem([[-3,0.5],[-1,-0.5],[1,0.5],[3,-0.5]],{color:C.mid}); return a.svg();})()),
  err:'Não perceber o cancelamento em $n=3$ na parte (a) e indicar ali tanto um $+1$ quanto um $-1$. Onde dois trens caem no mesmo índice os valores se somam, e aqui a soma é zero.',
  teach:'A parte (b) é a que os alunos erram multiplicando: $3\\cdot4=12$ por acaso está certo aqui porque $3$ e $4$ são primos entre si. Pergunte qual seria a resposta para trens de período $4$ e $6$ — o produto $24$ é um período, mas o fundamental é $12$.' },

{ id:'D1-24', module:'M1', type:'full', src:'Final Q1',
  stem:'Considere o sinal $$x(t)=\\left[t+3\\{u(t+2)-u(t-2)\\}\\right]\\times\\{u(t+3)-u(t-3)\\}.$$',
  parts:['Esboce a parte par de $x(t)$.',
         'Esboce a parte ímpar de $x(t)$.',
         'Calcule as energias das partes par e ímpar de $x(t)$ e do próprio $x(t)$.'],
  sol:'<b>Dados.</b> Uma rampa elevada de $3$ na janela interna, com o produto inteiro anulado fora de $|t|<3$.<br>'
     +'<b>Pedido.</b> As partes par e ímpar, e três energias.<br>'
     +'<b>Método.</b> Escreva primeiro $x$ por partes. A janela externa $u(t+3)-u(t-3)$ vale $1$ em $|t|<3$ e $0$ nos demais instantes; a janela interna $u(t+2)-u(t-2)$ vale $1$ em $|t|<2$ e só ali soma $3$. Depois use $\\Ev\\{x\\}=\\tfrac12[x(t)+x(-t)]$ e $\\Od\\{x\\}=\\tfrac12[x(t)-x(-t)]$ em cada trecho, e integre os quadrados.<br>'
     +'<b>Solução — forma por partes.</b> Em $|t|<2$ as duas janelas estão ativas: $x(t)=(t+3\\cdot1)\\cdot1=t+3$. Em $2<|t|<3$ só a janela externa está ativa: $x(t)=(t+3\\cdot0)\\cdot1=t$. Em $|t|>3$ a janela externa está inativa: $x(t)=0$. Logo$$x(t)=\\begin{cases}t+3,&|t|<2\\\\t,&2<|t|<3\\\\0,&|t|>3.\\end{cases}$$Como toda região é simétrica em torno de $t=0$, $x(-t)$ em cada região é a mesma fórmula com $t$ substituído por $-t$: $-t+3$ em $|t|<2$ e $-t$ em $2<|t|<3$.<br>'
     +'<b>Solução — parte (a).</b> Em $|t|<2$: $\\tfrac12[(t+3)+(-t+3)]=\\tfrac12\\cdot6=3$. Em $2<|t|<3$: $\\tfrac12[t+(-t)]=0$. Logo$$\\Ev\\{x(t)\\}=\\begin{cases}3,&|t|<2\\\\0,&\\text{caso contrário,}\\end{cases}$$um retângulo de altura $3$ e largura $4$.<br>'
     +'<b>Solução — parte (b).</b> Em $|t|<2$: $\\tfrac12[(t+3)-(-t+3)]=\\tfrac12\\cdot2t=t$. Em $2<|t|<3$: $\\tfrac12[t-(-t)]=\\tfrac12\\cdot2t=t$. Logo$$\\Od\\{x(t)\\}=\\begin{cases}t,&|t|<3\\\\0,&\\text{caso contrário,}\\end{cases}$$uma única rampa ao longo de toda a janela.<br>'
     +'<b>Solução — parte (c).</b> Eleve cada parte ao quadrado e integre sobre seu suporte:$$\\begin{aligned}E_{\\Ev}&=\\int_{-2}^{2}3^{2}\\,\\d t=9\\bigl[t\\bigr]_{-2}^{2}=9\\bigl(2-(-2)\\bigr)=36\\;\\text{J},\\\\E_{\\Od}&=\\int_{-3}^{3}t^{2}\\,\\d t=\\left[\\frac{t^{3}}{3}\\right]_{-3}^{3}=\\frac{27}{3}-\\left(-\\frac{27}{3}\\right)=18\\;\\text{J}.\\end{aligned}$$Como as duas partes são ortogonais, as energias se somam:$$E_x=E_{\\Ev}+E_{\\Od}=36+18=54\\;\\text{J}.$$'
     +'<b>Verificação.</b> As duas partes somadas devem reconstituir $x$: em $|t|<2$, $3+t$ é $x$; em $2<|t|<3$, $0+t$ é $x$. Calcular $E_x$ diretamente confirma a decomposição. Expanda $(t+3)^{2}=t^{2}+6t+9$ para o trecho central:$$\\begin{aligned}\\int_{-3}^{-2}t^{2}\\,\\d t&=\\left[\\frac{t^{3}}{3}\\right]_{-3}^{-2}=-\\frac83+\\frac{27}{3}=\\frac{19}{3},\\\\[4pt]\\int_{-2}^{2}(t+3)^{2}\\,\\d t&=\\left[\\frac{t^{3}}{3}+3t^{2}+9t\\right]_{-2}^{2}\\\\&=\\left(\\frac83+12+18\\right)-\\left(-\\frac83+12-18\\right)=\\frac{16}{3}+36=\\frac{124}{3},\\\\[4pt]\\int_{2}^{3}t^{2}\\,\\d t&=\\left[\\frac{t^{3}}{3}\\right]_{2}^{3}=\\frac{27}{3}-\\frac83=\\frac{19}{3},\\end{aligned}$$e o total é $\\dfrac{19+124+19}{3}=\\dfrac{162}{3}=54\\;\\text{J}$; logo as energias de fato se somam, o que não ocorreria se as partes se sobrepusessem de forma errada.',
  figSol:()=>pair(
    (()=>{const a=P.Axes({w:520,h:250,xr:[-4.2,4.2],yr:[-0.5,3.8],xlabel:'t\\;(\\text{s})',ylabel:'\\Ev\\{x(t)\\}',
      pad:{l:56,r:26,t:28,b:36},xstep:1,ystep:1});
      a.poly([[-4.2,0],[-2,0],[-2,3],[2,3],[2,0],[4.2,0]],{color:C.mid}); return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:250,xr:[-4.2,4.2],yr:[-3.8,3.8],xlabel:'t\\;(\\text{s})',ylabel:'\\Od\\{x(t)\\}',
      pad:{l:56,r:26,t:28,b:36},xstep:1,ystep:1});
      a.poly([[-4.2,0],[-3,0],[-3,-3],[3,3],[3,0],[4.2,0]],{color:C.out}); return a.svg();})()),
  err:'Tomar a parte par como $3$ em toda a janela $|t|<3$. Fora de $|t|=2$ a constante não está mais presente, logo só a rampa sobrevive, e uma rampa não tem parte par.',
  teach:'Use a aditividade das energias como verificação. A ortogonalidade exige $36+18=54$, e a integração direta dá o mesmo total.' },

{ id:'D1-25', module:'M1', type:'full', src:'Final Q1',
  stem:'Duas exponenciais complexas de tempo discreto diferem apenas pela presença ou não de $\\pi$ na frequência:$$x_1[n]=e^{j\\frac{4}{7}n},\\qquad x_2[n]=e^{j\\frac{4\\pi}{7}n}.$$',
  parts:['Determine se $x_1[n]$ é periódico. Se for, determine seu período fundamental.',
         'Determine se $x_2[n]$ é periódico. Se for, determine seu período fundamental e diga o que diferencia os dois casos.'],
  sol:'<b>Dados.</b> Duas exponenciais complexas de tempo discreto, $\\omega_1=\\tfrac47$ e $\\omega_2=\\tfrac{4\\pi}{7}$ rad/amostra.<br>'
     +'<b>Pedido.</b> Se cada uma se repete, e com que período fundamental.<br>'
     +'<b>Método.</b> Uma exponencial de tempo discreto só se repete se $x[n]=x[n+N]$ para algum <em>inteiro</em> positivo $N$. Como $e^{j\\omega_0(n+N)}=e^{j\\omega_0n}e^{j\\omega_0N}$, isso exige $e^{j\\omega_0N}=1$, isto é, $\\omega_0N=2\\pi k$ com $k$ inteiro, logo $\\omega_0/2\\pi=k/N$ deve ser racional.<br>'
     +'<b>Solução — parte (a).</b> Forme a razão:$$\\frac{\\omega_1}{2\\pi}=\\frac{4/7}{2\\pi}=\\frac{4}{14\\pi}=\\frac{2}{7\\pi}.$$Se isso fosse igual a $\\tfrac{k}{N}$ para inteiros $k,N$, então $\\pi=\\dfrac{2N}{7k}$ seria racional. Como $\\pi$ é irracional, $\\tfrac{2}{7\\pi}$ é irracional, e nenhum inteiro $N$ satisfaz a condição. $x_1[n]$ <b>não é periódico</b>.<br>'
     +'<b>Solução — parte (b).</b> Forme a razão:$$\\frac{\\omega_2}{2\\pi}=\\frac{4\\pi/7}{2\\pi}=\\frac{4\\pi}{14\\pi}=\\frac{2}{7},$$que é racional, logo $x_2[n]$ <b>é periódico</b>. Então$$N=\\frac{2\\pi}{\\omega_2}k=\\frac{2\\pi\\cdot7}{4\\pi}k=\\frac{7}{2}k,$$que é inteiro somente quando $k$ é par. A menor escolha, $k=2$, dá $N_0=\\tfrac{7\\cdot2}{2}=7$. O que separa os dois casos é o fator $\\pi$ na frequência: é exatamente ele que se cancela com o $2\\pi$ do teste e deixa uma razão entre dois inteiros.<br>'
     +'<b>Verificação.</b> Para $x_2$, substitua $n+7$:$$e^{j\\frac{4\\pi}{7}(n+7)}=e^{j\\frac{4\\pi}{7}n}e^{j4\\pi},\\qquad e^{j4\\pi}=\\cos4\\pi+j\\sin4\\pi=1+j\\cdot0=1,$$logo $N=7$ de fato leva a sequência de volta a si mesma; nenhum inteiro positivo menor faz isso, porque $\\tfrac72k$ é inteiro somente quando $k$ é par. Para $x_1$, o sinal de tempo contínuo $e^{j4t/7}$ é periódico com $T_0=\\dfrac{2\\pi}{4/7}=\\dfrac{7\\pi}{2}$. Amostrar nos inteiros destrói a repetição, porque $\\tfrac{7\\pi}{2}$ não é inteiro e nenhum múltiplo inteiro dele também é.',
  err:'Informar $N_0=\\tfrac{7\\pi}{2}$ para $x_1[n]$, transferindo a fórmula de tempo contínuo $T_0=2\\pi/\\omega_0$. Um período de uma sequência tem de ser inteiro, e nenhuma resposta não inteira pode sê-lo.',
  teach:'Compare as duas frequências diretamente. O fator $\\pi$ determina se $\\omega_0/2\\pi$ é racional, logo determina a periodicidade em tempo discreto.' },

{ id:'D1-26', module:'M1', type:'full', src:'MT1 Q1',
  stem:'Resolva as partes a seguir na ordem. As partes (b) a (e) usam todas o sinal $x(t)$ representado abaixo.',
  parts:['$x[n]=\\sin\\!\\left(\\tfrac{6\\pi}{7}n+\\tfrac{\\pi}{4}\\right)$ é periódico? Em caso afirmativo, determine seu período fundamental.',
         'Calcule a energia $E_\\infty$ de $x(t)$.',
         'Esboce $y(t)=x(2t+4)$.',
         'Esboce $z(t)=\\Od\\{y(t)\\}$, a parte ímpar do sinal $y(t)$ da parte (c).',
         'Calcule $\\int_{-\\infty}^{\\infty}z(t)\\delta(3t+3)\\,\\d t$, com $z(t)$ definido na parte (d).'],
  figure:()=>{const a=P.Axes({w:1080,h:250,xr:[-1.4,5.6],yr:[-0.5,3.8],xlabel:'t\\;(\\text{s})',ylabel:'x(t)',
      pad:{l:52,r:28,t:30,b:38},xstep:1,ystep:1});
    a.poly([[-1.4,0],[0,0],[1,3],[2,3],[4,0],[5.6,0]],{color:C.in}); return a.svg();},
  sol:'<b>Dados.</b> Um seno de tempo discreto, e um trapézio $x(t)=3t$ em $0\\le t\\le1$, $x(t)=3$ em $1\\le t\\le2$, $x(t)=\\tfrac32(4-t)$ em $2\\le t\\le4$, zero nos demais instantes.<br>'
     +'<b>Pedido.</b> Um período, uma energia, dois gráficos e uma integral com um impulso com mudança de escala.<br>'
     +'<b>Método.</b> Teste a razão de frequência de tempo discreto na parte (a). Integre os trechos ao quadrado na parte (b). Mapeie o argumento de $x$ na parte (c), forme a parte ímpar desse resultado na parte (d), e faça a mudança de escala do impulso antes de aplicar o peneiramento na parte (e). As partes (d) e (e) usam o gráfico da parte (c).<br>'
     +'<b>Solução — parte (a).</b> $\\omega_0=\\tfrac{6\\pi}{7}$. Forme a razão:$$\\frac{\\omega_0}{2\\pi}=\\frac{6\\pi/7}{2\\pi}=\\frac{6}{14}=\\frac{3}{7},$$racional. Então$$N=\\frac{2\\pi}{\\omega_0}k=\\frac{2\\pi\\cdot7}{6\\pi}k=\\frac{7}{3}k,$$que é inteiro somente quando $3\\mid k$; a menor escolha, $k=3$, dá $N_0=7$. A fase $\\tfrac{\\pi}{4}$ não tem papel no teste.<br>'
     +'<b>Solução — parte (b).</b> Eleve cada trecho ao quadrado: $(3t)^{2}=9t^{2}$, $3^{2}=9$, e $\\left(\\tfrac32(4-t)\\right)^{2}=\\tfrac94(4-t)^{2}$. Substitua em $E_\\infty=\\int|x(t)|^{2}\\,\\d t$ e calcule cada integral:$$\\begin{aligned}\\int_{0}^{1}9t^{2}\\,\\d t&=\\bigl[3t^{3}\\bigr]_{0}^{1}=3-0=3,\\\\[4pt]\\int_{1}^{2}9\\,\\d t&=\\bigl[9t\\bigr]_{1}^{2}=18-9=9,\\\\[4pt]\\int_{2}^{4}\\tfrac94(4-t)^{2}\\,\\d t&=\\tfrac94\\int_{0}^{2}s^{2}\\,\\d s=\\tfrac94\\left[\\frac{s^{3}}{3}\\right]_{0}^{2}=\\tfrac94\\cdot\\frac83=\\frac{72}{12}=6,\\end{aligned}$$em que a terceira linha substitui $s=4-t$, $\\d s=-\\d t$, com $t=2\\mapsto s=2$ e $t=4\\mapsto s=0$, e o sinal de $\\d s$ inverte de volta os limites. Somando,$$E_\\infty=3+9+6=18\\;\\text{J}.$$'
     +'<b>Solução — parte (c).</b> Escreva o argumento como $s=2t+4=2(t+2)$: o sinal é avançado de $2$ e comprimido por $2$. <em>Suporte.</em> $y(t)\\neq0$ onde $0\\le s\\le4$:$$0\\le2t+4\\le4\\;\\Longrightarrow\\;-4\\le2t\\le0\\;\\Longrightarrow\\;-2\\le t\\le0,$$metade da largura original. <em>Trechos.</em> O trecho ascendente, $0\\le s\\le1$: $0\\le2t+4\\le1$ dá $-4\\le2t\\le-3$, logo $-2\\le t\\le-\\tfrac32$, e ali $y(t)=3(2t+4)=6t+12$. O patamar, $1\\le s\\le2$: $1\\le2t+4\\le2$ dá $-3\\le2t\\le-2$, logo $-\\tfrac32\\le t\\le-1$, e ali $y(t)=3$. O trecho descendente, $2\\le s\\le4$: $2\\le2t+4\\le4$ dá $-2\\le2t\\le0$, logo $-1\\le t\\le0$, e ali $y(t)=\\tfrac32\\bigl(4-(2t+4)\\bigr)=\\tfrac32(-2t)=-3t$. O patamar fica em $-\\tfrac32\\le t\\le-1$ e mantém sua altura $3$.<br>'
     +'<b>Solução — parte (d).</b> $z(t)=\\tfrac12[y(t)-y(-t)]$. $y(-t)$ é não nulo onde $-2\\le-t\\le0$, isto é, $0\\le t\\le2$. Logo $y$ ocupa $[-2,0]$ e $y(-t)$ ocupa $[0,2]$, e os dois nunca se sobrepõem, exceto em $t=0$. Para $t<0$ só $y(t)$ está presente, logo $z(t)=\\tfrac12y(t)$; para $t>0$ só $y(-t)$ está presente, logo $z(t)=\\tfrac12[0-y(-t)]=-\\tfrac12y(-t)$:$$z(t)=\\begin{cases}\\tfrac12y(t),&t<0\\\\-\\tfrac12y(-t),&t>0,\\end{cases}$$uma cópia de $y$ pela metade à esquerda e sua imagem espelhada negativa à direita.<br>'
     +'<b>Solução — parte (e).</b> Mude a escala do impulso com $a=3$, $b=-3$: $\\delta(3t+3)=\\tfrac13\\delta\\!\\left(t+\\tfrac33\\right)=\\tfrac13\\delta(t+1)$. O peneiramento vai precisar de $z(-1)$. Como $-1<0$, a parte (d) dá $z(-1)=\\tfrac12y(-1)$, e pela parte (c) $y(-1)=x(2\\cdot(-1)+4)=x(2)=3$, logo $z(-1)=\\tfrac12\\cdot3=\\tfrac32$. Então$$\\int_{-\\infty}^{\\infty}z(t)\\delta(3t+3)\\,\\d t=\\int_{-\\infty}^{\\infty}z(t)\\cdot\\tfrac13\\delta(t+1)\\,\\d t=\\tfrac13z(-1)=\\tfrac13\\cdot\\tfrac32=\\tfrac12.$$'
     +'<b>Verificação.</b> Em (b) o trapézio nunca passa de $3$ e dura $4$ segundos, logo $E_\\infty\\le3^{2}\\cdot4=36$; $18$ é a metade disso, o que é coerente com uma forma que só fica na altura máxima em parte de sua largura. Em (c) a largura passou de $4$ para $2$, o fator $1/|a|=\\tfrac12$ prometido pela mudança de escala, e os trechos se encontram: $6\\cdot(-\\tfrac32)+12=3$ e $-3\\cdot(-1)=3$. Em (d), $z$ deve se anular em $t=0$, e se anula, porque $y(0)=x(4)=0$. Em (e), omitir o fator $\\tfrac13$ daria $\\tfrac32$, o triplo da resposta.',
  figSol:()=>pair(
    (()=>{const a=P.Axes({w:520,h:250,xr:[-2.8,1.4],yr:[-0.5,3.8],xlabel:'t\\;(\\text{s})',ylabel:'y(t)',
      pad:{l:48,r:26,t:28,b:36},xstep:1,ystep:1});
      a.poly([[-2.8,0],[-2,0],[-1.5,3],[-1,3],[0,0],[1.4,0]],{color:C.out}); return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:250,xr:[-2.8,2.8],yr:[-2.2,2.2],xlabel:'t\\;(\\text{s})',ylabel:'\\Od\\{y(t)\\}',
      pad:{l:56,r:26,t:28,b:36},xstep:1,ystep:1});
      a.poly([[-2.8,0],[-2,0],[-1.5,1.5],[-1,1.5],[0,0],[1,-1.5],[1.5,-1.5],[2,0],[2.8,0]],{color:C.mid}); return a.svg();})()),
  err:'Ler $x(2t+4)$ como um atraso de $4$ seguido de uma compressão, e informar um suporte $[2,4]$ ou $[4,8]$. Fatore primeiro o argumento como $2(t+2)$: o deslocamento que atua é $2$, não $4$, e ele move o sinal para a esquerda.',
  teach:'A parte (e) precisa apenas de $z(-1)$. Leia esse valor no gráfico de $y$ em vez de deduzir uma fórmula completa para $z$.' },

{ id:'D1-27', module:'M1', type:'full', src:'MT1 Q1',
  stem:'Resolva as partes a seguir na ordem. As partes (c) a (e) usam o sinal $y(t)$ representado abaixo.',
  parts:['O sinal $x(t)=5e^{j\\frac{3\\pi}{4}t}$ é periódico? Em caso afirmativo, qual é seu período fundamental?',
         'Determine a energia $E_\\infty$ do sinal $x[n]=\\left(\\tfrac12\\right)^{n}u[n-2]$.',
         'Esboce $y(2t-1)$ usando o sinal dado $y(t)$.',
         'Esboce a parte par de $y(t)$.',
         'Calcule $\\int_{-\\infty}^{\\infty}y(t)\\delta(2t-1)\\,\\d t$.'],
  figure:()=>{const a=P.Axes({w:1080,h:260,xr:[-3.2,3.2],yr:[-1.6,1.6],xlabel:'t\\;(\\text{s})',ylabel:'y(t)',
      pad:{l:52,r:28,t:30,b:38},xstep:1,ystep:0.5});
    a.poly([[-3.2,0],[0,0],[0,1],[2,-1],[2,0],[3.2,0]],{color:C.in}); return a.svg();},
  sol:'<b>Dados.</b> Uma exponencial complexa de tempo contínuo, uma sequência geométrica atrasada e uma rampa descendente $y(t)=1-t$ em $0\\le t\\le2$, zero nos demais instantes.<br>'
     +'<b>Pedido.</b> Um período, uma energia, dois gráficos e uma integral com um impulso com mudança de escala.<br>'
     +'<b>Método.</b> Use a fórmula do período da exponencial de tempo contínuo na parte (a) e uma série geométrica que começa no primeiro índice não nulo na parte (b). Mapeie o argumento na parte (c), forme a parte par a partir do gráfico dado na parte (d), e faça a mudança de escala do impulso antes de aplicar o peneiramento na parte (e).<br>'
     +'<b>Solução — parte (a).</b> $\\omega_0=\\tfrac{3\\pi}{4}$ rad/s, e toda exponencial complexa de tempo contínuo é periódica, pois $e^{j\\omega_0(t+T_0)}=e^{j\\omega_0t}$ assim que $\\omega_0T_0=2\\pi$:$$T_0=\\frac{2\\pi}{|\\omega_0|}=\\frac{2\\pi}{3\\pi/4}=\\frac{2\\pi\\cdot4}{3\\pi}=\\frac83\\;\\text{s}\\approx2.667\\;\\text{s}.$$'
     +'<b>Solução — parte (b).</b> Eleve a sequência ao quadrado: $|x[n]|^{2}=\\left(\\tfrac12\\right)^{2n}=\\left(\\tfrac14\\right)^{n}$, e o degrau $u[n-2]$ mantém apenas $n\\ge2$. Substitua $m=n-2$, de modo que $n=m+2$ e $m$ começa em $0$:$$E_\\infty=\\sum_{n=2}^{\\infty}\\left(\\tfrac14\\right)^{n}=\\sum_{m=0}^{\\infty}\\left(\\tfrac14\\right)^{m+2}=\\left(\\tfrac14\\right)^{2}\\sum_{m=0}^{\\infty}\\left(\\tfrac14\\right)^{m}.$$A série restante tem razão $r=\\tfrac14$, $|r|<1$, logo vale $\\dfrac{1}{1-\\tfrac14}=\\dfrac{1}{3/4}=\\dfrac43$. Portanto$$E_\\infty=\\frac{1}{16}\\cdot\\frac43=\\frac{4}{48}=\\frac{1}{12}\\approx0.0833\\;\\text{J}.$$'
     +'<b>Solução — parte (c).</b> Escreva o argumento como $s=2t-1=2\\!\\left(t-\\tfrac12\\right)$: o sinal é atrasado de $\\tfrac12$ e comprimido por $2$. <em>Suporte.</em> $y(s)\\neq0$ onde $0\\le s\\le2$:$$0\\le2t-1\\le2\\;\\Longrightarrow\\;1\\le2t\\le3\\;\\Longrightarrow\\;\\tfrac12\\le t\\le\\tfrac32,$$metade da largura original. <em>Fórmula.</em> Nesse intervalo $y(s)=1-s$, logo$$y(2t-1)=1-(2t-1)=2-2t,$$que vai de $2-2\\cdot\\tfrac12=1$ em $t=\\tfrac12$ até $2-2\\cdot\\tfrac32=-1$ em $t=\\tfrac32$.<br>'
     +'<b>Solução — parte (d).</b> A reflexão é $y(-t)=1-(-t)=1+t$ onde $0\\le-t\\le2$, isto é, $-2\\le t\\le0$. Logo em $0<t<2$ só $y(t)$ está presente, e em $-2<t<0$ só $y(-t)$:$$\\Ev\\{y(t)\\}=\\begin{cases}\\tfrac12\\bigl[(1-t)+0\\bigr]=\\tfrac12(1-t),&0<t<2,\\\\[2pt]\\tfrac12\\bigl[0+(1+t)\\bigr]=\\tfrac12(1+t),&-2<t<0.\\end{cases}$$Como $t=|t|$ no primeiro intervalo e $t=-|t|$ no segundo, as duas linhas ficam$$\\Ev\\{y(t)\\}=\\tfrac12(1-|t|)\\quad\\text{para }|t|<2,$$e zero nos demais instantes. Ela vai de $\\tfrac12$ em $t=0$ até $\\tfrac12(1-2)=-\\tfrac12$ em $t=\\pm2$.<br>'
     +'<b>Solução — parte (e).</b> Mude a escala do impulso com $a=2$, $b=1$: $\\delta(2t-1)=\\tfrac12\\delta\\!\\left(t-\\tfrac12\\right)$. O ponto de peneiramento $t_0=\\tfrac12$ está dentro do suporte de $y$, e $y\\!\\left(\\tfrac12\\right)=1-\\tfrac12=\\tfrac12$, logo$$\\int_{-\\infty}^{\\infty}y(t)\\delta(2t-1)\\,\\d t=\\int_{-\\infty}^{\\infty}y(t)\\cdot\\tfrac12\\delta\\!\\left(t-\\tfrac12\\right)\\d t=\\tfrac12\\,y\\!\\left(\\tfrac12\\right)=\\tfrac12\\cdot\\tfrac12=\\tfrac14.$$'
     +'<b>Verificação.</b> Em (b) só o primeiro termo já vale $\\tfrac{1}{16}=0.0625$ e os demais somam $\\tfrac{1}{12}-\\tfrac{1}{16}=\\tfrac{1}{48}\\approx0.021$, logo $\\tfrac{1}{12}$ tem a ordem de grandeza certa; começar a soma em $n=0$ daria $\\tfrac{1}{1-1/4}=\\tfrac43$, dezesseis vezes maior. Em (c) a largura passou de $2$ para $1$, o fator $1/|a|=\\tfrac12$ prometido pela mudança de escala. Em (d) as partes par e ímpar somadas devem reconstituir $y$: em $t=1$, $\\Ev=\\tfrac12(1-1)=0$ e $\\Od=\\tfrac12[y(1)-y(-1)]=\\tfrac12[0-0]=0$, coincidindo com $y(1)=0$.',
  figSol:()=>pair(
    (()=>{const a=P.Axes({w:520,h:250,xr:[-0.8,2.4],yr:[-1.6,1.6],xlabel:'t\\;(\\text{s})',ylabel:'y(2t-1)',
      pad:{l:52,r:26,t:28,b:36},xstep:0.5,ystep:0.5});
      a.poly([[-0.8,0],[0.5,0],[0.5,1],[1.5,-1],[1.5,0],[2.4,0]],{color:C.out}); return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:250,xr:[-3.2,3.2],yr:[-1.1,1.1],xlabel:'t\\;(\\text{s})',ylabel:'\\Ev\\{y(t)\\}',
      pad:{l:56,r:26,t:28,b:36},xstep:1,ystep:0.5});
      a.poly([[-3.2,0],[-2,0],[-2,-0.5],[0,0.5],[2,-0.5],[2,0],[3.2,0]],{color:C.mid}); return a.svg();})()),
  err:'Começar a soma da parte (b) em $n=0$. O degrau é $u[n-2]$, logo a primeira amostra não nula está em $n=2$ e a série começa com $\\left(\\tfrac14\\right)^{2}$, e não com $1$.',
  teach:'A parte (d) pega os alunos que supõem que a parte par de um sinal unilateral é esse sinal pela metade. Isso só vale onde a reflexão não alcança, e aqui a reflexão cobre $-2<t<0$, logo a resposta tem suporte duas vezes mais largo que o de $y$.' },

{ id:'D1-28', module:'M1', type:'full', src:'MT1 Q1',
  stem:'Resolva as partes a seguir na ordem. As partes (b) e (c) usam a sequência $x_1[n]$ da parte (a); as partes (d) e (e) usam o sinal $x_3(t)$ representado abaixo.',
  parts:['Esboce e indique os valores do sinal $x_1[n]=\\sum_{k=-\\infty}^{\\infty}\\{\\delta[n-4k]-\\delta[n+1+6k]\\}$.',
         'O $x_1[n]$ da parte (a) é periódico? Em caso afirmativo, qual é seu período fundamental?',
         'Para o $x_1[n]$ da parte (a), esboce a parte ímpar de $x_2[n]=\\begin{cases}x_1[n],&-4\\le n\\le4\\\\0,&\\text{caso contrário.}\\end{cases}$',
         'Calcule a energia $E_\\infty$ de $x_3(t)$.',
         'Para o $x_3(t)$ da parte (d), calcule $\\int_{-\\infty}^{\\infty}x_3(t)\\delta(t-1.5)\\,\\d t$.'],
  figure:()=>{const a=P.Axes({w:1080,h:250,xr:[-3.2,3.2],yr:[-0.4,2.6],xlabel:'t\\;(\\text{s})',ylabel:'x_3(t)',
      pad:{l:52,r:28,t:30,b:38},xstep:1,ystep:1});
    a.poly([[-3.2,0],[-2,0],[-2,1],[-1,1],[-1,2],[1,2],[1,1],[2,1],[2,0],[3.2,0]],{color:C.in}); return a.svg();},
  sol:'<b>Dados.</b> Uma diferença de dois trens de impulsos, e um pulso em degraus $x_3(t)=2$ em $|t|\\le1$, $x_3(t)=1$ em $1<|t|\\le2$, zero nos demais instantes.<br>'
     +'<b>Pedido.</b> Um esboço, um período, uma parte ímpar, uma energia e uma integral de peneiramento.<br>'
     +'<b>Método.</b> Localize as amostras de cada trem de impulsos e some seus pesos índice por índice. Use o mínimo múltiplo comum dos períodos dos trens na parte (b). Aplique a definição de parte ímpar à sequência janelada na parte (c), integre os níveis ao quadrado na parte (d), e use o peneiramento na parte (e).<br>'
     +'<b>Solução — parte (a).</b> O primeiro trem, $\\sum_k\\delta[n-4k]$, coloca $+1$ em todo $n=4k$, isto é, $n\\equiv0\\pmod 4$: $\\dots,-4,0,4,8,\\dots$. O segundo trem, $-\\sum_k\\delta[n+1+6k]$, coloca $-1$ onde $n+1+6k=0$, isto é, $n=-1-6k$: $k=0,-1,-2$ dão $n=-1,5,11$, logo todo $n\\equiv5\\pmod 6$. Em um trecho $0\\le n\\le11$ isso dá $+1$ em $n=0,4,8$ e $-1$ em $n=5,11$. Nenhum índice recebe ambos, logo nada se cancela aqui.<br>'
     +'<b>Solução — parte (b).</b> Os trens se repetem a cada $4$ e a cada $6$ amostras. Fatore em primos: $4=2^{2}$ e $6=2\\cdot3$. O mínimo múltiplo comum toma cada primo com sua maior potência:$$N_0=\\operatorname{lcm}(4,6)=2^{2}\\cdot3=12,$$e não $24$: os dois períodos têm o fator comum $2$, logo o produto passa do valor.<br>'
     +'<b>Solução — parte (c).</b> Janelar em $-4\\le n\\le4$ mantém as amostras de $x_1$ nessa faixa. Os múltiplos de $4$ ali são $n=-4,0,4$, cada um com $+1$. Índices $\\equiv5\\pmod6$ ali: $n=-1$ (pois $-1=5-6$) tem $-1$; $n=5$ está fora da janela. Logo $x_2[-4]=1$, $x_2[-1]=-1$, $x_2[0]=1$, $x_2[4]=1$, e zero nos demais índices. Depois aplique $\\Od\\{x_2\\}[n]=\\tfrac12(x_2[n]-x_2[-n])$ em cada índice em que algum dos termos é não nulo:$$\\begin{aligned}n=\\pm4:&\\quad\\tfrac12(x_2[4]-x_2[-4])=\\tfrac12(1-1)=0,\\\\n=-1:&\\quad\\tfrac12(x_2[-1]-x_2[1])=\\tfrac12(-1-0)=-\\tfrac12,\\\\n=0:&\\quad\\tfrac12(x_2[0]-x_2[0])=0,\\\\n=1:&\\quad\\tfrac12(x_2[1]-x_2[-1])=\\tfrac12(0-(-1))=\\tfrac12,\\end{aligned}$$e zero em todos os outros índices. Em $n=\\pm4$ as duas amostras são iguais, logo não contribuem com nada para a parte ímpar; em $n=0$ a parte ímpar sempre se anula.<br>'
     +'<b>Solução — parte (d).</b> Eleve cada nível ao quadrado: $2^{2}=4$ em $|t|\\le1$ e $1^{2}=1$ em $1<|t|\\le2$. A faixa externa tem dois trechos de mesmo comprimento, $[-2,-1]$ e $[1,2]$:$$E_\\infty=\\int_{-1}^{1}4\\,\\d t+\\int_{-2}^{-1}1\\,\\d t+\\int_{1}^{2}1\\,\\d t=4\\bigl[t\\bigr]_{-1}^{1}+\\bigl[t\\bigr]_{-2}^{-1}+\\bigl[t\\bigr]_{1}^{2}=4\\cdot2+1+1=10\\;\\text{J}.$$'
     +'<b>Solução — parte (e).</b> O ponto $t=1.5$ satisfaz $1<1.5\\le2$, logo está no degrau mais baixo, onde $x_3=1$:$$\\int_{-\\infty}^{\\infty}x_3(t)\\delta(t-1.5)\\,\\d t=x_3(1.5)=1.$$'
     +'<b>Verificação.</b> Em (b), $12/4=3$ e $12/6=2$: o comprimento $12$ contém três períodos do primeiro trem e dois do segundo, ambos números inteiros, e nenhum inteiro positivo menor tem essa propriedade. Em (c) a parte ímpar só é não nula onde $x_2$ deixa de ser simétrica, que é apenas o par $n=\\pm1$. Em (d) o pulso nunca passa de $2$ e dura $4$ segundos, logo $E_\\infty\\le2^{2}\\cdot4=16$; $10$ respeita esse limite.',
  figSol:()=>pair(
    (()=>{const a=P.Axes({w:520,h:250,xr:[-1.6,12.6],yr:[-1.6,1.6],xlabel:'n',ylabel:'x_1[n]',
      pad:{l:48,r:26,t:28,b:34},xstep:2,ystep:1});
      a.stem([[0,1],[4,1],[5,-1],[8,1],[11,-1]],{color:C.in}); return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:250,xr:[-5.6,5.6],yr:[-1.1,1.1],xlabel:'n',ylabel:'\\Od\\{x_2\\}[n]',
      pad:{l:56,r:26,t:28,b:34},xstep:1,ystep:0.5,
      yticksLeft:P.labelScale()>1});   /* projector: the grown numbers leave the stems at n=±1 */
      a.stem([[-1,-0.5],[1,0.5]],{color:C.mid}); return a.svg();})()),
  err:'Informar $N_0=24$ na parte (b), multiplicando os dois períodos. O produto é sempre um período; ele só é o fundamental quando os dois são primos entre si, e $4$ e $6$ têm o fator comum $2$.',
  teach:'A parte (c) é o contraste útil com a questão anterior deste tipo. Aqui a janela é simétrica e captura amostras iguais em $n=\\pm4$, de modo que elas somem inteiramente da parte ímpar — um aluno que informa quatro amostras não nulas não aplicou a definição em $n=4$.' },

{ id:'D1-29', module:'M1', type:'full', src:'Final Q1',
  stem:'Considere o sinal $$x(t)=\\left[2t+\\{u(t+1)-u(t-1)\\}\\right]\\times\\{u(t+2)-u(t-2)\\}.$$',
  parts:['Esboce a parte par de $x(t)$.',
         'Esboce a parte ímpar de $x(t)$.',
         'Calcule as energias das partes par e ímpar de $x(t)$ e do próprio $x(t)$.'],
  sol:'<b>Dados.</b> Uma rampa de inclinação $2$ elevada de $1$ na janela interna, com o produto inteiro anulado fora de $|t|<2$.<br>'
     +'<b>Pedido.</b> As partes par e ímpar, e três energias.<br>'
     +'<b>Método.</b> Escreva $x$ por partes. A janela externa $u(t+2)-u(t-2)$ vale $1$ em $|t|<2$; a janela interna $u(t+1)-u(t-1)$ vale $1$ em $|t|<1$ e só ali soma $1$. Depois decomponha cada trecho com $\\Ev\\{x\\}=\\tfrac12[x(t)+x(-t)]$ e $\\Od\\{x\\}=\\tfrac12[x(t)-x(-t)]$, e integre os quadrados.<br>'
     +'<b>Solução — forma por partes.</b> Em $|t|<1$ as duas janelas estão ativas: $x(t)=(2t+1)\\cdot1=2t+1$. Em $1<|t|<2$ só a janela externa está ativa: $x(t)=(2t+0)\\cdot1=2t$. Em $|t|>2$ tudo está inativo. Logo$$x(t)=\\begin{cases}2t+1,&|t|<1\\\\2t,&1<|t|<2\\\\0,&|t|>2.\\end{cases}$$Cada região é simétrica em torno de $t=0$, logo $x(-t)$ é a mesma fórmula com $t$ substituído por $-t$: $-2t+1$ em $|t|<1$ e $-2t$ em $1<|t|<2$.<br>'
     +'<b>Solução — parte (a).</b> Em $|t|<1$: $\\tfrac12[(2t+1)+(-2t+1)]=\\tfrac12\\cdot2=1$. Em $1<|t|<2$: $\\tfrac12[2t+(-2t)]=0$. Logo$$\\Ev\\{x(t)\\}=\\begin{cases}1,&|t|<1\\\\0,&\\text{caso contrário,}\\end{cases}$$um retângulo de altura $1$ em $|t|<1$.<br>'
     +'<b>Solução — parte (b).</b> Em $|t|<1$: $\\tfrac12[(2t+1)-(-2t+1)]=\\tfrac12\\cdot4t=2t$. Em $1<|t|<2$: $\\tfrac12[2t-(-2t)]=\\tfrac12\\cdot4t=2t$. Logo$$\\Od\\{x(t)\\}=\\begin{cases}2t,&|t|<2\\\\0,&\\text{caso contrário,}\\end{cases}$$uma única rampa ao longo de toda a janela.<br>'
     +'<b>Solução — parte (c).</b> Eleve cada parte ao quadrado e integre sobre seu suporte. Para a parte ímpar, $(2t)^{2}=4t^{2}$:$$\\begin{aligned}E_{\\Ev}&=\\int_{-1}^{1}1^{2}\\,\\d t=\\bigl[t\\bigr]_{-1}^{1}=1-(-1)=2\\;\\text{J},\\\\E_{\\Od}&=\\int_{-2}^{2}4t^{2}\\,\\d t=\\left[\\frac{4t^{3}}{3}\\right]_{-2}^{2}=\\frac{32}{3}-\\left(-\\frac{32}{3}\\right)=\\frac{64}{3}\\;\\text{J}.\\end{aligned}$$Pela ortogonalidade, as energias se somam:$$E_x=E_{\\Ev}+E_{\\Od}=2+\\frac{64}{3}=\\frac{6}{3}+\\frac{64}{3}=\\frac{70}{3}\\;\\text{J}\\approx23.33\\;\\text{J}.$$'
     +'<b>Verificação.</b> As partes somadas reconstituem o sinal: $1+2t=x$ em $|t|<1$, e $0+2t=x$ em $1<|t|<2$. Integrando $x^{2}$ diretamente, com $(2t+1)^{2}=4t^{2}+4t+1$ no trecho central:$$\\begin{aligned}\\int_{-2}^{-1}4t^{2}\\,\\d t&=\\left[\\frac{4t^{3}}{3}\\right]_{-2}^{-1}=-\\frac43+\\frac{32}{3}=\\frac{28}{3},\\\\[4pt]\\int_{-1}^{1}(2t+1)^{2}\\,\\d t&=\\left[\\frac{4t^{3}}{3}+2t^{2}+t\\right]_{-1}^{1}=\\left(\\frac43+2+1\\right)-\\left(-\\frac43+2-1\\right)=\\frac{13}{3}+\\frac13=\\frac{14}{3},\\\\[4pt]\\int_{1}^{2}4t^{2}\\,\\d t&=\\left[\\frac{4t^{3}}{3}\\right]_{1}^{2}=\\frac{32}{3}-\\frac43=\\frac{28}{3},\\end{aligned}$$e o total é $\\dfrac{28+14+28}{3}=\\dfrac{70}{3}$, que coincide, logo a decomposição está certa.',
  figSol:()=>pair(
    (()=>{const a=P.Axes({w:520,h:250,xr:[-3.2,3.2],yr:[-0.5,1.8],xlabel:'t\\;(\\text{s})',ylabel:'\\Ev\\{x(t)\\}',
      pad:{l:56,r:26,t:28,b:36},xstep:1,ystep:0.5});
      a.poly([[-3.2,0],[-1,0],[-1,1],[1,1],[1,0],[3.2,0]],{color:C.mid}); return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:250,xr:[-3.2,3.2],yr:[-4.6,4.6],xlabel:'t\\;(\\text{s})',ylabel:'\\Od\\{x(t)\\}',
      pad:{l:56,r:26,t:28,b:36},xstep:1,ystep:2});
      a.poly([[-3.2,0],[-2,0],[-2,-4],[2,4],[2,0],[3.2,0]],{color:C.out}); return a.svg();})()),
  err:'Informar a parte ímpar como $2t$ apenas em $|t|<1$, sob o argumento de que a rampa externa não faz parte do trecho elevado. A janela da definição é a externa, $|t|<2$, e a rampa a percorre inteira.',
  teach:'Coloque esta questão ao lado da que tem a mesma forma e números diferentes. A parte par muda de largura com a janela interna e a parte ímpar com a externa, e ver as duas questões juntas torna essa separação evidente.' },

{ id:'D1-30', module:'M1', type:'full', src:'MT1 Q1',
  stem:'Um sinal é formado por três funções degrau:$$x(t)=u(t+2)-2u(t)+u(t-2).$$',
  parts:['Esboce $x(t)$ e dê sua forma por partes.',
         'Determine $\\dfrac{\\d x}{\\d t}$ como uma soma de impulsos.',
         'Calcule $\\int_{-\\infty}^{\\infty}x(t)\\delta(t-1)\\,\\d t$.',
         'Calcule $\\int_{-\\infty}^{\\infty}\\dfrac{\\d x}{\\d t}\\,t^{2}\\,\\d t$.',
         'Calcule a energia $E_\\infty$ de $x(t)$.'],
  sol:'<b>Dados.</b> Um sinal montado a partir de três degraus com pesos $+1$, $-2$ e $+1$.<br>'
     +'<b>Pedido.</b> Um esboço, uma derivada, duas integrais e uma energia.<br>'
     +'<b>Método.</b> Some os degraus intervalo por intervalo. Derivar um degrau dá um impulso no salto, $\\dfrac{\\d}{\\d t}u(t-t_0)=\\delta(t-t_0)$, e a derivação é linear, logo cada degrau ponderado dá um impulso ponderado. O peneiramento com um impulso devolve um número.<br>'
     +'<b>Solução — parte (a).</b> Avalie os três degraus em cada intervalo entre os pontos de salto $t=-2,0,2$:$$\\begin{aligned}t<-2:&\\quad u(t+2)=0,\\;u(t)=0,\\;u(t-2)=0,&x(t)&=0-0+0=0,\\\\-2<t<0:&\\quad u(t+2)=1,\\;u(t)=0,\\;u(t-2)=0,&x(t)&=1-0+0=1,\\\\0<t<2:&\\quad u(t+2)=1,\\;u(t)=1,\\;u(t-2)=0,&x(t)&=1-2+0=-1,\\\\t>2:&\\quad u(t+2)=1,\\;u(t)=1,\\;u(t-2)=1,&x(t)&=1-2+1=0.\\end{aligned}$$So$$x(t)=\\begin{cases}1,&-2<t<0\\\\-1,&0<t<2\\\\0,&\\text{caso contrário,}\\end{cases}$$um par de retângulos de sinais opostos.<br>'
     +'<b>Solução — parte (b).</b> Derive termo a termo. Cada degrau contribui com um impulso em seu próprio salto, com o peso desse salto:$$\\frac{\\d x}{\\d t}=\\frac{\\d}{\\d t}u(t+2)-2\\frac{\\d}{\\d t}u(t)+\\frac{\\d}{\\d t}u(t-2)=\\delta(t+2)-2\\delta(t)+\\delta(t-2).$$'
     +'<b>Solução — parte (c).</b> O impulso está em $t_0=1$, que fica em $0<t<2$, o retângulo negativo:$$\\int_{-\\infty}^{\\infty}x(t)\\delta(t-1)\\,\\d t=x(1)=-1.$$'
     +'<b>Solução — parte (d).</b> Substitua a derivada da parte (b), divida a integral por linearidade e aplique o peneiramento a $t^{2}$ com cada impulso em sua própria posição:$$\\begin{aligned}\\int_{-\\infty}^{\\infty}\\frac{\\d x}{\\d t}\\,t^{2}\\,\\d t&=\\int_{-\\infty}^{\\infty}t^{2}\\delta(t+2)\\,\\d t-2\\int_{-\\infty}^{\\infty}t^{2}\\delta(t)\\,\\d t+\\int_{-\\infty}^{\\infty}t^{2}\\delta(t-2)\\,\\d t\\\\&=(-2)^{2}-2\\cdot0^{2}+2^{2}=4-0+4=8.\\end{aligned}$$'
     +'<b>Solução — parte (e).</b> Eleve cada nível ao quadrado: $1^{2}=1$ e $(-1)^{2}=1$, logo o integrando é $1$ ao longo de um comprimento total de $4$ segundos:$$E_\\infty=\\int_{-2}^{0}1^{2}\\,\\d t+\\int_{0}^{2}(-1)^{2}\\,\\d t=\\bigl[t\\bigr]_{-2}^{0}+\\bigl[t\\bigr]_{0}^{2}=2+2=4\\;\\text{J}.$$'
     +'<b>Verificação.</b> Os pesos dos impulsos em (b) devem somar zero, porque $x$ começa e termina em zero: $1-2+1=0$. Integrar a derivada de volta dá $x$ novamente, o que confirma os sinais algébricos. Em (d) o impulso do meio não contribui com nada porque $t^{2}$ se anula em $t=0$ — um aluno que escreve $-2$ ali aplicou o peneiramento ao peso em vez de à função. Em (e) elevar ao quadrado elimina o sinal algébrico, logo os dois retângulos contribuem igualmente.',
  figSol:()=>pair(
    (()=>{const a=P.Axes({w:520,h:250,xr:[-3.4,3.4],yr:[-1.8,1.8],xlabel:'t\\;(\\text{s})',ylabel:'x(t)',
      pad:{l:50,r:26,t:28,b:36},xstep:1,ystep:1});
      a.poly([[-3.4,0],[-2,0],[-2,1],[0,1],[0,-1],[2,-1],[2,0],[3.4,0]],{color:C.in}); return a.svg();})(),
    (()=>{const a=P.Axes({w:520,h:250,xr:[-3.4,3.4],yr:[-2.6,1.8],xlabel:'t\\;(\\text{s})',ylabel:'\\d x/\\d t',
      pad:{l:50,r:26,t:28,b:36},xstep:1,ystep:1});
      a.impulse(-2,1,{color:C.mid}); a.impulse(0,-2,{color:C.mid}); a.impulse(2,1,{color:C.mid});
      return a.svg();})()),
  err:'Responder à parte (d) com $1-2+1=0$, a soma dos pesos dos impulsos, em vez de ponderar cada um por $t^{2}$ em sua própria posição. O peneiramento avalia o outro fator no impulso, e $t^{2}$ vale $4$, $0$ e $4$ nas três posições.',
  teach:'As partes (c) e (d) parecem iguais e não são. Em (c) o impulso seleciona um valor de $x$; em (d) os impulsos são o sinal e $t^{2}$ é o que é selecionado. Perguntar qual fator está fazendo o peneiramento é a pergunta que as separa.' }

]);

/* The questions sit at the end of the module, after the teaching scenes. */
window.DRILL_M1 = [

{ id:'m1-drill', module:'M1', nav:'Módulo 1 · exercícios',
  title:'Módulo 1 — exercícios', src:'pp. 2–10',
  objective:'Trinta questões abertas com soluções detalhadas, na forma em que são cobradas.',
  keywords:'exercicios exercícios modulo 1 módulo 1 periodicidade energia potencia potência transformacao transformação par impar ímpar amostragem peneiramento impulso degrau',
  steps:0, blocks:[
  {t:'eyebrow', text:'Módulo 1 · Exercícios D1-01 … D1-30', src:'pp. 2–10'},
  {t:'title', text:'Exercícios'},
  {t:'small', html:'Resolva cada questão no papel antes de abrir a solução. Toda solução termina com uma etapa de <b>Verificação</b>. Confira que um período contém um número inteiro de períodos de cada termo, que um suporte transformado tem a largura exigida, que as partes par e ímpar somadas reconstituem o sinal, e que uma soma ou integral cumulativa termina no peso total dos impulsos.'},
  {t:'rule', short:true},
  {t:'drill', module:'M1'}
]}

];
})();
