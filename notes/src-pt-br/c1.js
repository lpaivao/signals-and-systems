/* Course notes — front matter and Chapter 1 */
(function(){
const P=PLOT, C=P.COL;
const D=(f,a,b)=>{const o=[];for(let n=Math.ceil(a);n<=b;n++)o.push([n,f(n)]);return o;};
const ax=o=>P.Axes(Object.assign({w:700,h:200,pad:{l:44,r:20,t:16,b:30},xtarget:8,ytarget:3},o));
/* a figure in a row of two, and a figure in a row of three */
const two=o=>ax(Object.assign({w:340,h:150,pad:{l:40,r:16,t:14,b:28},xtarget:4,ytarget:2},o));
const tri3=o=>ax(Object.assign({w:230,h:130,pad:{l:32,r:12,t:12,b:24},xtarget:3,ytarget:2},o));
/* the catalogue of common signals (section 1.7): small 2 x 2 figures */
const cat=o=>ax(Object.assign({w:340,h:150,pad:{l:40,r:16,t:14,b:28},ytarget:2},o));
const rectP=t=>Math.abs(t)<0.5?1:0, triP=t=>Math.max(0,1-Math.abs(t)),
      sincP=t=>t===0?1:Math.sin(Math.PI*t)/(Math.PI*t), gaussP=t=>Math.exp(-Math.PI*t*t);
const fr=t=>t-Math.floor(t);
/* a fixed pseudo-random sequence in [-1,1], so every build draws the same noise */
const hiss=i=>{const s=Math.sin(i*12.9898+78.233)*43758.5453; return 2*(s-Math.floor(s))-1;};
/* the unit circle with the N terms e^{j k 2 pi n / N}, n = 0..N-1, for the harmonic sum */
const circleTerms=(k,N,cap)=>({svg:()=>{
  const a=two({w:340,h:180,xr:[-2.98,2.98],yr:[-1.45,1.45],xlabel:'\\operatorname{Re}',ylabel:'\\operatorname{Im}',xtarget:5,ytarget:3,
    xtickfmt:()=>'',ytickfmt:()=>''});
  const c=[]; for(let i=0;i<=120;i++){ const p=2*Math.PI*i/120; c.push([Math.cos(p),Math.sin(p)]); }
  a.poly(c,{color:C.muted,width:1.1,dash:'4 5'});
  for(let n=0;n<N;n++){ const p=2*Math.PI*k*n/N, X=Math.cos(p), Y=Math.sin(p);
    a.poly([[0,0],[X,Y]],{color:C.in,width:1.6}); a.point(X,Y,{color:C.in}); }
  a.point(0,0,{color:C.coral});
  return a.svg();}, cap});

window.C1 = [

/* ---------------- cover and contents ---------------- */
{t:'cover', kicker:'Sinais e Sistemas', text:'Sinais, Sistemas e<br>Análise no Domínio da Frequência',
 sub:'Notas de Aula', foot:'Capítulos 1&ndash;7 &middot; Apêndice A'},
{t:'page'},

{t:'h1', text:'Sumário', rule:false},
{t:'toc', items:[
 ['1','Sinais','Notação. Energia e potência. Deslocamento, reflexão e mudança de escala. Periodicidade, partes par e ímpar. Impulsos e degraus. Exponenciais complexas e somas geométricas. Um catálogo de sinais comuns.','OW CH1.1&ndash;1.4'],
 ['2','Sistemas e suas propriedades','A abstração entrada&ndash;saída e as interconexões. Memória, invertibilidade, causalidade, estabilidade, invariância no tempo, linearidade. Classificação.','OW CH1.5&ndash;1.6'],
 ['3','Sistemas lineares invariantes no tempo','Resposta ao impulso. Soma de convolução e integral de convolução. Propriedades da convolução. Resposta ao degrau. Equações de diferenças e equações diferenciais.','OW CH2.1&ndash;2.5'],
 ['4','Série de Fourier','A propriedade de autofunção. Síntese e análise. Séries calculadas. A série de tempo discreto. Propriedades. Uma entrada periódica num sistema LIT: filtros ideais, de conformação e recursivos.','OW CH3.1&ndash;3.11'],
 ['5','A transformada de Fourier de tempo contínuo','Da série à transformada. Os pares básicos. Sinais periódicos. Propriedades, com demonstrações. Convolução e multiplicação. Sistemas a partir de uma equação diferencial.','OW CH4.1&ndash;4.7'],
 ['6','A transformada de Fourier de tempo discreto','A transformada construída a partir da série. Por que o espectro se repete. A DFT e o preenchimento com zeros. Pares básicos e sequências periódicas. Cada propriedade com sua demonstração. Convolução periódica, janelas e o espectrograma. Equações de diferenças e ecos.','OW CH5.1&ndash;5.8'],
 ['7','Amostragem e aliasing','O amostrador e o espectro amostrado. Aliasing e o teorema da amostragem, com amostragem passa-faixa. Reconstrução: interpolação e os dois retentores. Aliasing na prática. Processamento em tempo discreto de sinais de tempo contínuo. Dizimação e interpolação.','OW CH7.1&ndash;7.5'],
 ['A','Resumo de fórmulas','Tudo dos Capítulos 1 a 7 em duas páginas.','']
]},

{t:'h3', text:'Como ler estas notas'},
{t:'p', text:'Estas notas ensinam o curso completo em nível de graduação. Elas pressupõem cálculo, números complexos e circuitos básicos. Elas definem sinais, classificam sistemas e mostram por que uma única função descreve um sistema linear invariante no tempo. Em seguida, representam sinais com exponenciais complexas e explicam como a amostragem altera um sinal.'},
{t:'p', text:'Leia os capítulos em ordem, porque cada capítulo usa o anterior. Primeiro, um sinal é definido como uma função. Depois, um sistema é definido como uma transformação sobre funções. Um sistema linear invariante no tempo é então descrito por uma única função. Os capítulos sobre o domínio da frequência usam essa função para transformar a convolução em multiplicação.'},
{t:'p', text:'Cada tópico segue a mesma ordem didática. Uma figura apresenta o propósito da ideia. Uma definição e uma equação a enunciam com exatidão. Uma dedução curta nomeia cada passo. Um exemplo resolvido aplica o método e termina com uma verificação. Cada exemplo resolvido usa cinco títulos: Dados, Pedido, Método, Solução, Verificação. Tente fazer a Verificação antes de lê-la.'},
{t:'p', text:'Duas convenções valem em todas as notas. Energia e potência são <b>normalizadas</b>: a resistência é $1\\ \\Omega$, logo a potência instantânea é $|x|^{2}$. A unidade imaginária é $j$.'},

{t:'p', text:'A terceira coluna do sumário traz as referências ao livro-texto. Por exemplo, <b>OW CH1.1&ndash;1.4</b> indica o material correspondente em Oppenheim e Willsky, <i>Sinais e Sistemas</i>, segunda edição. A marca <b>OW</b> distingue um endereço do livro-texto de um endereço do curso. As numerações são diferentes: estas notas apresentam a transformada de Fourier de tempo contínuo no capítulo 5, enquanto o livro-texto a apresenta no capítulo 4.'},

{t:'page'},

/* ================= CHAPTER 1 ================= */
{t:'h1', num:'CAPÍTULO 1', text:'Sinais'},
{t:'p', lead:true, text:'Um sinal representa informação como uma função. Este capítulo fixa a notação para sinais de tempo contínuo e de tempo discreto. Depois mostra como calcular energia e potência, alterar o eixo do tempo, testar periodicidade e simetria, e usar impulsos e exponenciais complexas. Termina com um catálogo de sinais comuns.'},

/* ---------- 1.1 ---------- */
{t:'h2', num:'1.1', text:'Definições e notação'},
{t:'p', text:'Um sinal é uma grandeza física que varia e transporta informação. Matematicamente, é uma função de uma ou mais variáveis independentes.'},
{t:'p', text:'Neste curso, a variável independente é geralmente o tempo. Uma imagem, por outro lado, usa duas variáveis espaciais. As mesmas operações sobre sinais se aplicam a essas variáveis.'},
{t:'p', text:'Sinais de tempo contínuo e de tempo discreto têm domínios diferentes. Mantenha as notações separadas.'},
{t:'eqbox', cap:'Tempo contínuo', tex:'x(t),\\qquad \\forall t\\in\\mathbb{R}',
 after:'Parênteses. O sinal tem um valor em cada instante real.'},
{t:'eqbox', cap:'Tempo discreto', tex:'x[n],\\qquad \\forall n\\in\\mathbb{Z}',
 after:'Colchetes. O sinal tem valor somente em índices inteiros. Aqui $n$ é um <b>índice</b> inteiro, não um tempo em segundos.'},
{t:'figrow', items:[
 {svg:()=>{const a=two({xr:[0,20],yr:[-1.35,1.35],xlabel:'t',ylabel:'x(t)'});
   a.curve(t=>Math.cos(t),{color:C.in}); return a.svg();},
  cap:'O sinal de tempo contínuo $x(t)=\\cos(t)$ é desenhado como uma curva sem interrupções. Ele tem um valor em cada $t$ real.'},
 {svg:()=>{const a=two({xr:[0,20],yr:[-1.35,1.35],xlabel:'n',ylabel:'x[n]'});
   a.stem(D(n=>Math.cos(n),0,20),{color:C.mid,r:3}); return a.svg();},
  cap:'O sinal de tempo discreto $x[n]=\\cos(n)$ é desenhado com hastes. Os pontos são os valores do sinal. Uma curva traçada pelos pontos é outro sinal, um sinal de tempo contínuo. O Capítulo 7 dá as condições em que as amostras determinam essa curva de forma única.'}
]},
{t:'p', text:'Dois casos curtos mostram o que os parênteses e os colchetes significam. Para $x(t)=\\cos(\\pi t)$, o valor em $t=0.5$ existe: $x(0.5)=\\cos(\\pi/2)=0$. Para $x[n]=n^{2}$, não há valor em $n=1.5$, porque $1.5$ não é inteiro. A sequência tem o valor $x[1]=1$ em $n=1$ e o valor $x[2]=4$ em $n=2$, e nada entre eles.'},
{t:'box', kind:'err', html:'<span class="t">Parênteses e colchetes indicam o domínio</span>Escrever $x[t]$ ou $x(n)$ indica o domínio errado. O domínio determina o teste de periodicidade, os limites da convolução e as propriedades das transformadas.'},

/* ---------- 1.2 ---------- */
{t:'h2', num:'1.2', text:'Energia e potência'},
{t:'h3', text:'Da potência num circuito à potência de um sinal'},
{t:'p', text:'A energia e a potência de um sinal vêm da potência num circuito. Seja $v(t)$ a tensão sobre uma resistência $R$. Pela lei de Ohm, a corrente é $i(t)=v(t)/R$, logo a potência instantânea é'},
{t:'eq', tex:'\\begin{aligned}p(t)&=v(t)\\,i(t)\\\\&=v(t)\\left(\\frac{v(t)}{R}\\right)\\\\&=\\frac{1}{R}\\,v^{2}(t).\\end{aligned}'},
{t:'p', text:'A potência é medida em watts. Por exemplo, uma tensão constante $v(t)=2$ V sobre $R=4\\ \\Omega$ dá $p(t)=v^{2}/R=4/4=1$ W em todo instante.'},
{t:'p', text:'Quando a potência é constante, a energia é a potência vezes o tempo. A potência de um sinal varia, então integre-a sobre o intervalo de tempo. A energia é a área sob a curva de potência:'},
{t:'eq', tex:'E=\\int_{t_1}^{t_2}p(t)\\,\\d t=\\int_{t_1}^{t_2}\\frac{1}{R}v^{2}(t)\\,\\d t.'},
{t:'p', text:'Daqui em diante, tome $R=1\\ \\Omega$ e use $|x(t)|^{2}$ como potência. Essa é a convenção normalizada. Recoloque o fator $1/R$ quando um cálculo físico usar outra resistência.'},
{t:'p', text:'Usamos o módulo porque um sinal pode ter valores complexos. O produto $|x(t)|^{2}=x(t)\\,x^{*}(t)$ é real e nunca negativo. Escrever $x^{2}(t)$ só é correto para sinais reais.'},

{t:'h3', text:'Energia total'},
{t:'eqbox', cap:'Energia total em todo o tempo',
 tex:['E_\\infty\\triangleq\\lim_{T\\to\\infty}\\int_{-T}^{T}|x(t)|^{2}\\,\\d t=\\int_{-\\infty}^{\\infty}|x(t)|^{2}\\,\\d t',
      'E_\\infty\\triangleq\\lim_{N\\to\\infty}\\sum_{n=-N}^{N}|x[n]|^{2}=\\sum_{n=-\\infty}^{\\infty}|x[n]|^{2}'],
 after:'A janela é simétrica, de $-T$ a $T$ ou de $-N$ a $N$, então um sinal bilateral é contado dos dois lados. A potência média usa a mesma janela.'},
{t:'p', text:'Por exemplo, seja $x[n]=1$ para $n=0,1,2$ e $x[n]=0$ nos demais pontos. Só três termos da soma são não nulos, logo $E_\\infty=|1|^{2}+|1|^{2}+|1|^{2}=3$.'},
{t:'figrow', items:[
 {svg:()=>{const a=ax({xr:[-6,6],yr:[-0.1,1.15],xlabel:'t',ylabel:'|x(t)|^{2}',w:340,h:150,pad:{l:44,r:16,t:14,b:28},xtarget:5,ytarget:2});
   a.area(t=>Math.exp(-Math.abs(t)),-4,4,{color:'rgba(20,112,127,.16)'});
   a.curve(t=>Math.exp(-Math.abs(t)),{color:C.in}); a.vline(-4,{color:C.err}); a.vline(4,{color:C.err}); return a.svg();},
  cap:'<b>Convergente.</b> À medida que a janela $[-T,T]$ cresce, a área sombreada tende a um limite finito. As caudas acrescentam cada vez menos.'},
 {svg:()=>{const a=ax({xr:[-6,6],yr:[-1.35,1.35],xlabel:'t',ylabel:'x(t)',w:340,h:150,pad:{l:44,r:16,t:14,b:28},xtarget:5,ytarget:2});
   a.area(t=>Math.pow(Math.cos(2*t),2),-4,4,{color:'rgba(152,53,39,.14)'});
   a.curve(t=>Math.cos(2*t),{color:C.err}); a.vline(-4,{color:C.err}); a.vline(4,{color:C.err}); return a.svg();},
  cap:'<b>Divergente.</b> Para $x(t)=\\cos(2t)$, cada período acrescenta a mesma área de $\\cos^{2}(2t)$, logo $E_\\infty\\to\\infty$.'}
]},

{t:'h3', text:'Quando a energia total diverge'},
{t:'p', text:'A integral ou a soma pode não convergir. Nesse caso, o sinal não tem energia total finita. Para ver isso, calcule primeiro a energia $E_T$ na janela finita $[-T,T]$ e tome o limite por último.'},
{t:'p', text:'Para $x(t)=\\cos(2t)$, use a identidade $\\cos^{2}\\theta=\\tfrac12(1+\\cos2\\theta)$ com $\\theta=2t$. Depois integre cada termo e avalie nos limites:'},
{t:'eq', tex:'\\begin{aligned}E_T&=\\int_{-T}^{T}\\cos^{2}(2t)\\,\\d t\\\\&=\\int_{-T}^{T}\\frac{1+\\cos(4t)}{2}\\,\\d t\\\\&=\\left[\\frac{t}{2}+\\frac{\\sin(4t)}{8}\\right]_{-T}^{T}\\\\&=\\left(\\frac{T}{2}+\\frac{\\sin(4T)}{8}\\right)-\\left(-\\frac{T}{2}-\\frac{\\sin(4T)}{8}\\right)\\\\&=T+\\frac{\\sin(4T)}{4}.\\end{aligned}'},
{t:'p', text:'A quarta linha usa $\\sin(-4T)=-\\sin(4T)$. O termo em seno fica entre $-1/4$ e $1/4$, enquanto $T$ cresce sem limite. Logo $E_\\infty\\to\\infty$. Uma constante faz o mesmo: para $x(t)=2$, $E_T=\\int_{-T}^{T}2^{2}\\,\\d t=4\\cdot2T=8T$, que também cresce sem limite.'},
{t:'p', text:'Mesmo assim, um sinal desses transporta uma quantidade finita de energia por unidade de tempo. A potência média mede essa quantidade.'},

{t:'h3', text:'Potência média'},
{t:'p', text:'A potência média é energia por unidade de tempo. Num intervalo finito $[t_1,t_2]$, divida a energia pelo comprimento do intervalo:'},
{t:'eq', tex:'P=\\frac{1}{t_2-t_1}\\int_{t_1}^{t_2}p(t)\\,\\d t.'},
{t:'p', text:'Para a média em todo o tempo, use a janela simétrica $[-T,T]$ de comprimento $2T$, como para a energia. Depois deixe a janela crescer.'},
{t:'eqbox', cap:'Potência média em todo o tempo',
 tex:['P_\\infty\\triangleq\\lim_{T\\to\\infty}\\frac{1}{2T}\\int_{-T}^{T}|x(t)|^{2}\\,\\d t',
      'P_\\infty\\triangleq\\lim_{N\\to\\infty}\\frac{1}{2N+1}\\sum_{n=-N}^{N}|x[n]|^{2}'],
 after:'Em tempo discreto o divisor é $2N+1$, porque esse é o número de amostras de $-N$ a $N$ com as duas extremidades incluídas. Um divisor $2N$ dá o mesmo limite, mas o valor errado para um $N$ finito.'},
{t:'p', text:'Por exemplo, $x[n]=(-1)^{n}$ tem $|x[n]|^{2}=1$ em todo $n$. A janela de $-N$ a $N$ contém então energia $2N+1$, logo $P_\\infty=\\lim_{N\\to\\infty}(2N+1)/(2N+1)=1$.'},
{t:'p', text:'Para $x(t)=\\cos(2t)$, divida a energia na janela, obtida acima, pelo comprimento da janela $2T$:'},
{t:'eq', tex:'\\begin{aligned}P_\\infty&=\\lim_{T\\to\\infty}\\frac{E_T}{2T}\\\\&=\\lim_{T\\to\\infty}\\frac{T+\\sin(4T)/4}{2T}\\\\&=\\lim_{T\\to\\infty}\\left(\\frac12+\\frac{\\sin(4T)}{8T}\\right)\\\\&=\\frac12.\\end{aligned}'},
{t:'p', text:'O último passo usa $|\\sin(4T)/(8T)|\\le1/(8T)$, que tende a $0$.'},
{t:'box', kind:'warn', html:'<span class="t">Tome o limite da razão</span>Calcule primeiro a razão entre energia e duração para cada janela finita. Depois tome o limite. A razão pode tender a qualquer valor não negativo, inclusive zero.'},
{t:'fig', svg:()=>{
  const a=P.Axes({w:700,h:210,xr:[0,20],yr:[-0.06,1.15],xlabel:'T',ylabel:'P_T',pad:{l:48,r:20,t:16,b:32},xtarget:5,ytarget:4});
  const pts=[],qts=[];
  for(let i=1;i<=1000;i++){ const T=i*0.02, k=Math.floor(T/2), r=T-2*k;
    pts.push([T,(k+Math.min(r,0.5)+Math.max(r-1.5,0))/T]);
    qts.push([T,T<=0.5?1:1/(2*T)]); }
  a.poly(qts,{color:C.out}); a.poly(pts,{color:C.in});
  a.hline(0.5,{color:C.in,dash:'2 5'});
  a.note(19.5,0.62,'\\text{onda quadrada}:\\;P_\\infty=1/2',{anchor:'end',color:C.in,fs:13,tex:true});
  a.note(19.5,0.12,'\\text{pulso único}:\\;P_\\infty=0',{anchor:'end',color:C.out,fs:13,tex:true});
  return a.svg();},
 cap:'A média cumulativa $P_T=E_T/(2T)$ de dois sinais. O pulso único vale $1$ para $|t|<1/2$ e tem energia $1$. A onda quadrada repete esse pulso a cada 2 s. As duas médias coincidem até $T=3/2$. A onda quadrada continua acrescentando energia, então sua média tende a $1/2$. O pulso não acrescenta nenhuma, então sua média $1/(2T)$ tende a $0$.'},
{t:'p', text:'Os dois limites da figura decorrem da definição. Para o pulso único e todo $T\\ge1/2$, a janela contém o pulso inteiro, logo $E_T=1$ e $P_T=1/(2T)\\to0$. Para a onda quadrada, tome as janelas com $T=2k+\\tfrac12$, em que $k$ é um inteiro positivo. Essa janela contém os $2k+1$ pulsos inteiros centrados em $0,\\pm2,\\dots,\\pm2k$, cada um com energia $1$:'},
{t:'eq', tex:'P_T=\\frac{E_T}{2T}=\\frac{2k+1}{2\\bigl(2k+\\tfrac12\\bigr)}=\\frac{2k+1}{4k+1}\\;\\longrightarrow\\;\\frac12\\quad\\text{quando }k\\to\\infty.'},

{t:'h3', text:'Sinais de energia, sinais de potência e nenhum dos dois'},
{t:'table', cap:'Sinais de energia, sinais de potência e sinais que não são nenhum dos dois.', head:['Tipo','Condição','Sinais típicos'], rows:[
 ['Sinal de energia','$E_\\infty<\\infty$, e então $P_\\infty=0$','Pulsos finitos e respostas que decaem'],
 ['Sinal de potência','$0<P_\\infty<\\infty$, e então $E_\\infty\\to\\infty$','Constantes, senoides e outros sinais que não terminam'],
 ['Nenhum dos dois','$E_\\infty\\to\\infty$ e $P_\\infty\\to\\infty$','Sinais que crescem sem limite, como $t\\,u(t)$']
]},
{t:'p', text:'As duas condições de um sinal de energia não são independentes. Se $E_\\infty$ é finita, a energia em toda janela finita é no máximo $E_\\infty$. Dividir esse limitante por $2T$ faz $P_\\infty$ tender a zero. A condição sobre a potência decorre da condição sobre a energia:'},
{t:'eq', tex:'\\begin{aligned}E_T&=\\int_{-T}^{T}|x(t)|^{2}\\,\\d t\\le E_\\infty\\\\0\\le P_\\infty&=\\lim_{T\\to\\infty}\\frac{E_T}{2T}\\le\\lim_{T\\to\\infty}\\frac{E_\\infty}{2T}=0\\\\\\therefore\\quad P_\\infty&=0.\\end{aligned}'},
{t:'p', text:'Do mesmo modo, uma $P_\\infty$ finita e não nula impõe $E_T\\approx2T\\,P_\\infty$ para $T$ grande, logo a energia de um sinal de potência diverge.'},
{t:'p', text:'A constante $x(t)=1$ é o sinal de potência mais simples. A energia na janela cresce com a janela, mas o comprimento da janela se cancela na média:'},
{t:'eq', tex:'\\begin{aligned}E_T&=\\int_{-T}^{T}1^{2}\\,\\d t=2T\\;\\to\\;\\infty,\\\\P_\\infty&=\\lim_{T\\to\\infty}\\frac{E_T}{2T}=\\lim_{T\\to\\infty}\\frac{2T}{2T}=1.\\end{aligned}'},
{t:'p', text:'Uma constante de outra amplitude funciona da mesma forma. Para $x(t)=3$, $|x(t)|^{2}=9$, logo $E_T=18T$ e $P_\\infty=18T/(2T)=9$.'},
{t:'p', text:'A rampa $x(t)=t$ para $t\\ge0$, e $x(t)=0$ para $t<0$, não pertence a nenhuma das duas classes. O limite inferior da integral de energia é $0$ porque a rampa é nula para $t<0$:'},
{t:'eq', tex:'\\begin{aligned}E_T&=\\int_{0}^{T}t^{2}\\,\\d t=\\left[\\frac{t^{3}}{3}\\right]_{0}^{T}=\\frac{T^{3}}{3}\\;\\to\\;\\infty,\\\\P_\\infty&=\\lim_{T\\to\\infty}\\frac{E_T}{2T}=\\lim_{T\\to\\infty}\\frac{T^{3}/3}{2T}=\\lim_{T\\to\\infty}\\frac{T^{2}}{6}=\\infty.\\end{aligned}'},
{t:'p', text:'A exponencial $x(t)=e^{t}$ também não pertence a nenhuma das duas classes. Aqui $|x(t)|^{2}=e^{2t}$, e'},
{t:'eq', tex:'E_T=\\int_{-T}^{T}e^{2t}\\,\\d t=\\left[\\frac{e^{2t}}{2}\\right]_{-T}^{T}=\\frac{e^{2T}-e^{-2T}}{2}\\;\\to\\;\\infty,\\qquad P_\\infty=\\lim_{T\\to\\infty}\\frac{e^{2T}-e^{-2T}}{4T}=\\infty.'},
{t:'p', text:'Os dois limites divergem. Calcule os dois antes de atribuir uma classe.'},
{t:'figrow', n:3, items:[
 {svg:()=>{const a=tri3({xr:[-2,3],yr:[-0.3,1.4],xlabel:'t'});
   a.area(t=>(t>=0&&t<=1)?1:0,0,1,{color:'rgba(74,122,70,.18)'});
   a.curve(t=>(t>=0&&t<=1)?1:0,{color:C.out}); return a.svg();},
  cap:'Sinal de energia: $E_\\infty=1$, $P_\\infty=0$.'},
 {svg:()=>{const a=tri3({xr:[-3,3],yr:[-0.3,1.4],xlabel:'t'});
   a.curve(t=>1,{color:C.h}); return a.svg();},
  cap:'Sinal de potência: $E_\\infty\\to\\infty$, $P_\\infty=1$.'},
 {svg:()=>{const a=tri3({xr:[-2,4],yr:[-0.4,4.4],xlabel:'t'});
   a.curve(t=>t>=0?t:0,{color:C.err}); return a.svg();},
  cap:'Nenhum dos dois: os dois limites divergem.'}
]},

{t:'ex', hd:'Exemplo 1.1', rows:[
 ['Dados','$x(t)=1$ para $0\\le t\\le1$, e $x(t)=0$ caso contrário.'],
 ['Pedido','Este é um sinal de energia ou um sinal de potência?'],
 ['Método','Calcule $E_\\infty$ primeiro, porque energia finita implica potência média nula. Esse resultado determina então a classe.'],
 ['Solução','Comece pelas definições e depois use o suporte do sinal: $$\\begin{aligned}E_\\infty&=\\int_{-\\infty}^{\\infty}|x(t)|^{2}\\,\\d t\\\\&=\\int_{0}^{1}1^{2}\\,\\d t\\\\&=\\left.t\\right|_{0}^{1}=1<\\infty.\\end{aligned}$$ Para todo $T\\ge1$, a janela contém o pulso inteiro. Portanto $$\\begin{aligned}P_\\infty&=\\lim_{T\\to\\infty}\\frac{1}{2T}\\int_{-T}^{T}|x(t)|^{2}\\,\\d t\\\\&=\\lim_{T\\to\\infty}\\frac{1}{2T}\\int_{0}^{1}1\\,\\d t\\\\&=\\lim_{T\\to\\infty}\\frac{1}{2T}=0.\\end{aligned}$$ Logo $x(t)$ é um <b>sinal de energia</b>, com $E_\\infty=1$ J e $P_\\infty=0$ W. Não é um sinal de potência.'],
 ['Verificação','Reduzir a amplitude à metade deve dividir a energia por quatro. O cálculo direto dá $\\int_0^1(1/2)^2\\,\\d t=\\left.t/4\\right|_{0}^{1}=1/4$, então o resultado tem a dependência quadrática exigida em relação à amplitude.']
]},

{t:'ex', hd:'Exemplo 1.2', rows:[
 ['Dados','$x[n]=4$ para todo inteiro $n$.'],
 ['Pedido','Este é um sinal de energia ou um sinal de potência?'],
 ['Método','Cada amostra contribui com a mesma energia positiva, logo $E_\\infty$ diverge. Energia infinita não decide a classe. Calcule $P_\\infty$ em seguida e use a contagem exata $2N+1$.'],
 ['Solução','Cada amostra contribui com $|4|^{2}=16$, logo $$\\begin{aligned}E_\\infty&=\\sum_{n=-\\infty}^{\\infty}|x[n]|^{2}\\\\&=\\sum_{n=-\\infty}^{\\infty}|4|^{2}\\\\&=\\sum_{n=-\\infty}^{\\infty}16\\to\\infty.\\end{aligned}$$ A janela finita de $-N$ a $N$ contém $2N+1$ amostras. Assim, $$\\begin{aligned}P_\\infty&=\\lim_{N\\to\\infty}\\frac{1}{2N+1}\\sum_{n=-N}^{N}|x[n]|^{2}\\\\&=\\lim_{N\\to\\infty}\\frac{1}{2N+1}\\sum_{n=-N}^{N}16\\\\&=\\lim_{N\\to\\infty}\\frac{(2N+1)16}{2N+1}\\\\&=\\lim_{N\\to\\infty}16=16.\\end{aligned}$$ Logo $x[n]$ é um <b>sinal de potência</b>, com $P_\\infty=16$.'],
 ['Verificação','Uma constante de amplitude $A$ deve ter $P_\\infty=A^{2}$, e aqui $4^{2}=16$. O fator $2N+1$ se cancela exatamente, o que confirma que a contagem de amostras estava certa.']
]},
{t:'box', kind:'err', html:'<span class="t">Não deduza a potência só pela energia</span>Energia infinita não implica potência média infinita. Para a sequência constante, a soma de energia e a contagem de amostras crescem no mesmo ritmo. A razão entre elas tende a 16.'},
{t:'p', text:'Um capacitor que se descarrega a partir de 5 V é um sinal de energia do dia a dia: $v(t)=5e^{-t/\\tau}$ para $t\\ge0$ e $v(t)=0$ para $t<0$, com constante de tempo $\\tau>0$. O sinal é nulo para $t<0$, então a integral de energia começa em $0$:'},
{t:'eq', tex:'\\begin{aligned}E_\\infty&=\\int_{0}^{\\infty}\\bigl(5e^{-t/\\tau}\\bigr)^{2}\\,\\d t=\\int_{0}^{\\infty}25\\,e^{-2t/\\tau}\\,\\d t\\\\&=25\\left[-\\frac{\\tau}{2}e^{-2t/\\tau}\\right]_{0}^{\\infty}=25\\left(0+\\frac{\\tau}{2}\\right)=\\frac{25\\tau}{2}.\\end{aligned}'},
{t:'p', text:'A tensão da rede elétrica, $325\\cos(2\\pi\\,50\\,t)$ V, nunca para. Cada período acrescenta a mesma energia, logo ela é um sinal de potência. Uma palma e a chuva de uma tempestade terminam, logo são sinais de energia.'},

/* ---------- 1.3 ---------- */
{t:'h2', num:'1.3', text:'Operações com sinais'},
{t:'p', text:'Esta seção altera o eixo do tempo de um sinal de três maneiras: um deslocamento, uma reflexão e uma mudança de escala. Cada uma altera o argumento de $x$. Nenhuma delas altera a altura do sinal.'},
{t:'h3', text:'Deslocamento no tempo'},
{t:'eqbox', cap:'Deslocamento no tempo', tex:'x(t)\\;\\longrightarrow\\;x(t-t_0)',
 after:'Se $t_0>0$, o sinal é <b>atrasado</b> e se move para a direita. Se $t_0<0$, ele é <b>avançado</b> e se move para a esquerda.'},
{t:'p', text:'Leia o argumento antes de mover o gráfico. No instante $t$, o sinal deslocado usa o valor original em $t-t_0$. Para $t_0>0$, ele atinge cada valor original $t_0$ segundos mais tarde. Por isso o gráfico se move para a direita. Por exemplo, $x(t+2)$ é $x(t-t_0)$ com $t_0=-2$, então seu gráfico é o gráfico de $x(t)$ movido 2 para a esquerda.'},
{t:'fig', svg:()=>{const tri=t=>Math.abs(t)<=1?1-Math.abs(t):0;
  const a=ax({xr:[-5,5],yr:[-0.35,1.55],xlabel:'t',ylabel:'x',w:700,h:190,xtarget:11,ytarget:2});
  a.curve(t=>tri(t+3),{color:C.out}); a.curve(tri,{color:C.ink}); a.curve(t=>tri(t-3),{color:C.in});
  a.note(-3,1.1,'x(t+3)',{anchor:'middle',color:C.out,fs:13,tex:true});
  a.note(0,1.1,'x(t)',{anchor:'middle',color:C.ink,fs:13,tex:true});
  a.note(3,1.1,'x(t-3)',{anchor:'middle',color:C.in,fs:13,tex:true});
  a.span(-3,0,1.42,'avanço de 3 s',{color:C.out}); a.span(0,3,1.42,'atraso de 3 s',{color:C.in});
  return a.svg();},
 cap:'Um deslocamento no tempo muda a posição do sinal, mas não sua forma.'},
{t:'p', text:'Por exemplo, um radar envia um pulso $x(t)$ e o eco volta $0.2$ ms depois. Com $t$ em ms, o eco é $x(t-0.2)$. Ele chega mais tarde, então é um atraso com $t_0=0.2>0$. O trovão é igual: de um raio a 1 km de distância, ele chega cerca de 3 s depois do clarão, então o som que ouvimos é $x(t-3)$.'},
{t:'eqbox', cap:'Deslocamento no tempo em tempo discreto', tex:'x[n]\\;\\longrightarrow\\;x[n-n_0],\\qquad n_0\\in\\mathbb{Z}',
 after:'A regra do sinal algébrico é a mesma do tempo contínuo. Se $n_0>0$, as hastes se movem para a direita. Se $n_0<0$, elas se movem para a esquerda.'},
{t:'p', text:'Cada amostra se move pelo mesmo número inteiro de passos. O deslocamento deve ser inteiro porque uma sequência só tem valores em índices inteiros. Por isso a expressão $x[n-\\tfrac12]$ não está definida.'},
{t:'p', text:'Leia uma sequência deslocada uma amostra de cada vez. Seja $x[n]=1-n/4$ para $n=0,1,2,3$ e $x[n]=0$ nos demais pontos, e seja $y[n]=x[n-2]$. Então $y[3]=x[3-2]=x[1]=1-\\tfrac14=0.75$.'},
{t:'figrow', items:[
 {svg:()=>{const x=n=>n>=0&&n<=3?1-n/4:0;
   const a=two({xr:[-2.5,6.5],yr:[-0.2,1.3],xlabel:'n',ylabel:'x[n]',xtarget:9});
   a.stem(D(x,-2,6),{color:C.ink}); return a.svg();},
  cap:'$x[n]=1-n/4$ para $n=0,1,2,3$.'},
 {svg:()=>{const x=n=>n>=0&&n<=3?1-n/4:0;
   const a=two({xr:[-2.5,6.5],yr:[-0.2,1.3],xlabel:'n',ylabel:'y[n]',xtarget:9});
   a.stem(D(n=>x(n-2),-2,6),{color:C.mid}); return a.svg();},
  cap:'$y[n]=x[n-2]$: cada haste se move duas amostras para a direita. A amostra $x[1]=0.75$ aparece em $n=3$.'}
]},
{t:'p', text:'Um atraso de uma amostra, $x[n-1]$, é o elemento básico de memória de toda equação de diferenças do Capítulo 3.'},

{t:'h3', text:'Reflexão no tempo'},
{t:'eqbox', cap:'Reflexão no tempo', tex:'x(t)\\;\\longrightarrow\\;x(-t)\\qquad\\bigl(x[n]\\to x[-n]\\bigr)',
 after:'Reflita o sinal em torno do eixo vertical. O valor no instante $t$ passa para o instante $-t$.'},
{t:'p', text:'Encontre o novo suporte a partir do argumento. Seja $x$ não nulo somente em $[\\alpha,\\beta]$. Então $x(-t)$ é não nulo somente onde $-t$ está em $[\\alpha,\\beta]$. Multiplique cada desigualdade por $-1$. Um multiplicador negativo inverte as duas desigualdades:'},
{t:'eq', tex:'\\alpha\\le -t\\le\\beta\\;\\Longleftrightarrow\\;-\\beta\\le t\\le-\\alpha.'},
{t:'p', text:'Logo $x(-t)$ é não nulo em $[-\\beta,-\\alpha]$, e a largura $\\beta-\\alpha$ não muda. Um pulso em $[1,3]$ passa para $[-3,-1]$ e mantém a largura 2. Um sinal não nulo somente em $[-1,4]$ passa a ser não nulo somente em $[-4,1]$.'},
{t:'fig', svg:()=>{const r=t=>(t>=1&&t<=3)?1:0;
  const a=ax({xr:[-4.5,4.5],yr:[-0.3,1.5],xlabel:'t',ylabel:'x',w:700,h:170,xtarget:10,ytarget:2});
  a.curve(t=>r(-t),{color:C.mid,n:1200}); a.curve(r,{color:C.ink,n:1200});
  a.note(2,1.22,'x(t)',{anchor:'middle',color:C.ink,fs:13,tex:true});
  a.note(-2,1.22,'x(-t)',{anchor:'middle',color:C.mid,fs:13,tex:true});
  return a.svg();},
 cap:'A reflexão leva o pulso em $[1,3]$ para $[-3,-1]$. A forma se mantém; só a ordem no tempo muda.'},
{t:'p', text:'Esse pulso tem a mesma forma de frente para trás e de trás para frente, então a reflexão apenas o move. Um sinal que não é simétrico no tempo muda mais. Uma corda de violão tocada em 220 Hz começa forte e vai sumindo:'},
{t:'eq', tex:'x(t)=e^{-4t}\\Bigl[\\sin(2\\pi\\,220\\,t)+\\tfrac12\\sin(2\\pi\\,440\\,t)+\\tfrac14\\sin(2\\pi\\,660\\,t)\\Bigr],\\qquad t\\ge0,'},
{t:'p', text:'e $x(t)=0$ para $t<0$. Tocado de trás para frente, $x(-t)$ também é mais forte em $t=0$. Ele cresce até esse instante e então para de uma vez. Um tom constante não muda com a reflexão, porque o cosseno é par: $\\cos(-2\\pi\\,440\\,t)=\\cos(2\\pi\\,440\\,t)$.'},

{t:'h3', text:'Mudança de escala no tempo'},
{t:'eqbox', cap:'Mudança de escala no tempo', tex:'y(t)=x(at),\\qquad a>0',
 after:'Se $a>1$, o sinal é comprimido e acelerado. Se $0<a<1$, ele é expandido e desacelerado. A altura não muda.'},
{t:'p', text:'Escreva o sinal com a escala mudada como um novo sinal $y(t)$. Escrever $x(t)=x(at)$ obrigaria $a=1$.'},
{t:'p', text:'Encontre o novo suporte resolvendo $at\\in[\\alpha,\\beta]$. Dividir por $a>0$ mantém o sentido das duas desigualdades:'},
{t:'eq', tex:'\\begin{aligned}at&\\in[\\alpha,\\beta]\\\\\\alpha&\\le at\\le\\beta\\\\\\frac{\\alpha}{a}&\\le t\\le\\frac{\\beta}{a}.\\end{aligned}'},
{t:'p', text:'Logo $x(at)$ é não nulo somente em $[\\alpha/a,\\beta/a]$, e a largura é dividida por $a$. Por exemplo, se $x(t)$ é não nulo somente em $[2,6]$, então $y(t)=x(2t)$ exige $2\\le2t\\le6$, isto é, $1\\le t\\le3$. A largura cai de 4 para 2.'},
{t:'figrow', n:3, items:[
 {svg:()=>{const r=t=>(t>=1&&t<=3)?1:0;const a=tri3({xr:[-1,7],yr:[-0.2,1.3],xlabel:'t',h:120});
   a.curve(r,{color:C.ink}); a.note(2,1.1,'x(t)',{anchor:'middle',color:C.ink,fs:11,tex:true}); return a.svg();},
  cap:'Original: suporte $[1,3]$.'},
 {svg:()=>{const r=t=>(t>=1&&t<=3)?1:0;const a=tri3({xr:[-1,7],yr:[-0.2,1.3],xlabel:'t',h:120});
   a.curve(t=>r(2*t),{color:C.mid}); a.note(1,1.1,'x(2t)',{anchor:'middle',color:C.mid,fs:11,tex:true}); return a.svg();},
  cap:'Comprimido: suporte $[0.5,1.5]$.'},
 {svg:()=>{const r=t=>(t>=1&&t<=3)?1:0;const a=tri3({xr:[-1,7],yr:[-0.2,1.3],xlabel:'t',h:120});
   a.curve(t=>r(0.5*t),{color:C.h}); a.note(4,1.1,'x(0.5t)',{anchor:'middle',color:C.h,fs:11,tex:true}); return a.svg();},
  cap:'Expandido: suporte $[2,6]$.'}
]},
{t:'p', text:'A mudança de escala no tempo também altera a frequência. Substitua $t$ por $at$ num tom:'},
{t:'eq', tex:'x(t)=\\sin(2\\pi f_0t)\\quad\\Longrightarrow\\quad x(at)=\\sin\\bigl(2\\pi f_0(at)\\bigr)=\\sin\\bigl(2\\pi\\,(af_0)\\,t\\bigr).'},
{t:'p', text:'Toda frequência é multiplicada por $a$. Tome uma melodia de quatro notas dedilhadas, em que a nota $k$ começa em $t=0.4k$ s para $k=0,1,2,3$, de modo que a melodia dura 2 s. Em $x(at)$, a nota $k$ começa onde $at=0.4k$, isto é, em $t=0.4k/a$ s. A melodia passa a durar $2/a$ s, e cada altura musical é multiplicada por $a$. Com $a=2$, cada frequência dobra, o que sobe uma oitava. É assim que soa uma mensagem de voz em velocidade dobrada. Com $a=\\tfrac12$, um tom de 440 Hz passa a $\\tfrac12\\cdot440=220$ Hz.'},
{t:'box', kind:'err', html:'<span class="t">A mudança de escala em tempo discreto tem regras próprias</span>$x[2n]$ mantém somente as amostras de índice par $x[0],x[\\pm2],x[\\pm4],\\dots$ e descarta as de índice ímpar. Essa operação é a dizimação, e as amostras perdidas não podem ser recuperadas. Um vídeo reproduzido em velocidade dobrada descarta quadros da mesma forma. A expressão $x[n/2]$ não está definida para $n$ ímpar, a menos que uma regra de interpolação forneça esses valores. A mudança de escala em tempo contínuo não tem essa restrição a índices inteiros.'},

{t:'h3', text:'Combinação de deslocamento e mudança de escala'},
{t:'p', text:'Para construir $x(at-b)$ a partir de $x(t)$, use um sinal intermediário, de modo que cada operação fique explícita.'},
{t:'eqbox', cap:'Deslocar, depois mudar a escala', tex:'\\text{(1)}\\quad v(t)=x(t-b)\\qquad\\qquad\\text{(2)}\\quad y(t)=v(at)=x(at-b)',
 after:'Desloque primeiro por $b$. Depois mude a escala do resultado por $a$.'},
{t:'p', text:'O passo (2) substitui $t$ por $at$ em $v(t)=x(t-b)$, o que dá $v(at)=x(at-b)$. Por exemplo, para obter $x(2t-4)$, desloque $x(t)$ 4 para a direita e depois comprima por 2. Deslocar primeiro por 2 daria $v(t)=x(t-2)$ e depois $v(2t)=x(2t-2)$, que é outro sinal.'},
{t:'box', kind:'err', html:'<span class="t">Por que a ordem importa</span>Mudar a escala primeiro dá $w(t)=x(at)$. Deslocar esse sinal por $b$ dá $w(t-b)=x\\bigl(a(t-b)\\bigr)=x(at-ab)$. A menos que $a=1$, esse é outro sinal: ele está deslocado por $b$ em vez de $b/a$.'},
{t:'ex', hd:'Exemplo 1.3', rows:[
 ['Dados','$x(t)$ é nulo para $t<-2$, igual a $1$ em $[-2,0]$, igual a $2$ em $[0,2]$, e cai linearmente de $2$ a $0$ em $[2,4]$.'],
 ['Pedido','Esboce $y(t)=x(3t-5)$.'],
 ['Método','Aqui $a=3$ e $b=5$. Desloque 5 para a direita, depois comprima por 3. Cada vértice $c$ de $x(t)$ vai para o instante $t$ que satisfaz $3t-5=c$, e mantém sua altura.'],
 ['Solução','No deslocamento, cada vértice original $c$ vai para $c+5$, logo $-2,0,2,4$ passam a $3,5,7,9$. Para o sinal final, resolva a equação do argumento para cada vértice original: $$\\begin{aligned}3t-5&=c\\\\3t&=c+5\\\\t&=\\frac{c+5}{3}.\\end{aligned}$$ Assim, $$c=-2,0,2,4\\quad\\Longrightarrow\\quad t=\\frac{3}{3},\\frac{5}{3},\\frac{7}{3},\\frac{9}{3}=1,\\frac53,\\frac73,3.$$ Logo $y(t)$ vale $1$ em $[1,\\tfrac53]$, $2$ em $[\\tfrac53,\\tfrac73]$, cai linearmente de $2$ a $0$ em $[\\tfrac73,3]$, e é nulo nos demais pontos.'],
 ['Verificação','O suporte original $[-2,4]$ tem largura 6. A compressão por $a=3$ deve dar largura $6/3=2$, e o resultado tem suporte $[1,3]$. Além disso, faça $3t-5=0$. Isso dá $t=5/3$, onde $y(5/3)=x(0)=2$.']
]},
{t:'figrow', n:3, items:[
 {svg:()=>{const x=t=> t<-2?0 : t<0?1 : t<2?2 : t<4?(4-t) : 0;
   const a=tri3({xr:[-3,10],yr:[-0.3,2.4],xlabel:'t'});
   a.curve(x,{color:C.ink}); return a.svg();}, cap:'$x(t)$'},
 {svg:()=>{const x=t=> t<-2?0 : t<0?1 : t<2?2 : t<4?(4-t) : 0;
   const a=tri3({xr:[-3,10],yr:[-0.3,2.4],xlabel:'t'});
   a.curve(t=>x(t-5),{color:C.mid}); [3,5,7,9].forEach(b=>a.vline(b,{color:C.mid,opacity:.45})); return a.svg();},
  cap:'$v(t)=x(t-5)$'},
 {svg:()=>{const x=t=> t<-2?0 : t<0?1 : t<2?2 : t<4?(4-t) : 0;
   const a=tri3({xr:[-3,10],yr:[-0.3,2.4],xlabel:'t'});
   a.curve(t=>x(3*t-5),{color:C.out}); [1,5/3,7/3,3].forEach(b=>a.vline(b,{color:C.out,opacity:.45})); return a.svg();},
  cap:'$y(t)=x(3t-5)$'}
]},

/* ---------- 1.4 ---------- */
{t:'h2', num:'1.4', text:'Periodicidade, sinais pares e ímpares'},
{t:'h3', text:'Sinais periódicos'},
{t:'eqbox', cap:'Periodicidade',
 tex:['x(t)=x(t+T)\\quad\\text{para todo }t\\in\\mathbb{R},\\ \\text{para algum }T>0',
      'x[n]=x[n+N]\\quad\\text{para todo }n\\in\\mathbb{Z},\\ \\text{para algum inteiro }N>0'],
 after:'Um sinal que não é periódico é <b>aperiódico</b>.'},
{t:'p', text:'A definição tem duas exigências. Deve existir um período positivo, e a igualdade deve valer para todo $t$ ou $n$. Valer para alguns valores não basta. Em tempo contínuo, $T$ pode ser qualquer número real positivo. Em tempo discreto, $N$ deve ser um inteiro positivo, porque a sequência só existe em índices inteiros. Um valor como 3.5 amostras não pode ser um período.'},
{t:'p', text:'Se $T$ é um período, então $2T$, $3T$ e assim por diante também são. O <b>período fundamental</b> $T_0$ é o menor período positivo. O mesmo vale para $N_0$ em tempo discreto.'},
{t:'eqbox', cap:'Frequência fundamental', tex:'\\omega_0=\\frac{2\\pi}{T_0}\\qquad\\text{e}\\qquad \\omega_0=\\frac{2\\pi}{N_0}',
 after:'Sem a palavra <em>menor</em>, $\\omega_0$ não estaria bem definida.'},
{t:'p', text:'Dois casos curtos mostram a definição em ação. Para $x(t)=\\cos(\\pi t/3)$, a frequência angular é $\\omega_0=\\pi/3$, logo $T_0=2\\pi/(\\pi/3)=6$. Para $x[n]=(-1)^{n}$, o teste $N=1$ falha porque $(-1)^{n+1}=-(-1)^{n}$. O teste $N=2$ funciona porque $(-1)^{n+2}=(-1)^{n}(-1)^{2}=(-1)^{n}$ para todo $n$. Logo $N_0=2$.'},
{t:'p', text:'Uma frequência pode ser contada em duas unidades. A <b>frequência</b> $f_0=1/T_0$ conta ciclos completos por segundo, e sua unidade é o hertz (Hz), isto é, $1/\\text{s}$. A <b>frequência angular</b> $\\omega_0$ conta radianos por segundo (rad/s). Um ciclo completo é um ângulo de $2\\pi$ rad, então num período $T_0$ o ângulo $\\omega_0t$ cresce $2\\pi$.'},
{t:'eqbox', cap:'Frequência angular e frequência', tex:'\\omega_0=2\\pi f_0=\\frac{2\\pi}{T_0}\\qquad\\text{e}\\qquad f_0=\\frac{\\omega_0}{2\\pi}=\\frac{1}{T_0}',
 after:'Para $x(t)=\\cos(\\pi t)$ com $t$ em segundos, $\\omega_0=\\pi$ rad/s, $T_0=2\\pi/\\pi=2$ s e $f_0=1/2=0.5$ Hz.'},
{t:'box', kind:'err', html:'<span class="t">O fator $2\\pi$</span>Um radiano é um comprimento dividido por um comprimento, então não tem dimensão física. Por isso, rad/s e Hz se reduzem ambos a $1/\\text{s}$, e só o nome da unidade mostra de que grandeza se trata. Escreva a unidade sempre: $\\omega=10$ rad/s e $f=10$ Hz diferem por um fator $2\\pi$. Em tempo discreto, $\\omega_0$ é medida em radianos por amostra.'},
{t:'figrow', items:[
 {svg:()=>{const saw=t=>{const u=((t%4)+4)%4;return u/2-1;};
   const a=two({xr:[0,20],yr:[-1.3,1.45],xlabel:'t',ylabel:'x(t)',xtarget:5});
   a.curve(saw,{color:C.in,n:2000}); a.span(8,12,1.14,'T_0=4',{color:C.err,tex:true}); return a.svg();},
  cap:'Os períodos são $4,8,12,\\dots$ O período fundamental é $T_0=4$.'},
 {svg:()=>{const f=n=>{const u=((n%8)+8)%8;return [1,3,5,3,1,0,-1,0][u];};
   const a=two({xr:[-16,16],yr:[-1.8,6],xlabel:'n',ylabel:'y[n]',ytarget:3});
   a.stem(D(f,-16,16),{color:C.mid,r:2.6,width:1.4}); a.span(8,16,5.3,'N_0=8',{color:C.err,tex:true}); return a.svg();},
  cap:'Os períodos são $8,16,24,\\dots$ O período fundamental é $N_0=8$.'}
]},

{t:'h3', text:'Uma forma que se repete sem ser periódica'},
{t:'p', text:'Cada trecho de um sinal pode se repetir sem que o sinal inteiro passe no teste. Tome'},
{t:'eq', tex:'x(t)=\\begin{cases}\\sin(\\pi t),&t<0\\\\\\cos(\\pi t),&t\\ge0.\\end{cases}'},
{t:'p', text:'Os dois trechos têm período 2. Para $t\\ge0$, o teste $x(t+T)=x(t)$ fica $\\cos(\\pi t+\\pi T)=\\cos(\\pi t)$, então um período deve ser múltiplo de 2: $T=2m$ com $m=1,2,\\dots$ Teste um $T$ desses em $t=-0.5$. O ponto deslocado $-0.5+2m$ é positivo, então ali vale o trecho em cosseno:'},
{t:'eq', tex:'\\begin{aligned}x(-0.5+2m)&=\\cos\\bigl(\\pi(2m-0.5)\\bigr)=\\cos(2\\pi m-0.5\\pi)=\\cos(0.5\\pi)=0,\\\\x(-0.5)&=\\sin(-0.5\\pi)=-1.\\end{aligned}'},
{t:'p', text:'Os dois valores diferem para todo $m$, então nenhum $T$ serve e $x(t)$ é aperiódico. Uma cópia deslocada levaria o salto em $t=0$ para $t=-T$, onde $x(t)$ não tem salto. O teste também precisa valer na junção.'},
{t:'fig', svg:()=>{const x=t=>t<0?Math.sin(Math.PI*t):Math.cos(Math.PI*t);
  const a=ax({xr:[-4,4],yr:[-1.4,1.9],xlabel:'t',ylabel:'x',w:700,h:190,xtarget:9,ytarget:3});
  a.curve(x,{color:C.in,n:1600}); a.curve(t=>x(t+2),{color:C.out,dash:'7 5',n:1600});
  a.point(0,1,{color:C.coral});
  a.note(0.15,1.5,'\\text{salto de }x(t)\\text{ em }t=0',{anchor:'start',color:C.coral,fs:12,tex:true});
  a.note(-3.9,1.5,'x(t)\\;\\text{contínua},\\;x(t+2)\\;\\text{tracejada}',{anchor:'start',color:C.muted,fs:12,tex:true});
  return a.svg();},
 cap:'Os dois lados se alinham após um deslocamento de 2, mas a cópia tracejada $x(t+2)$ tem seu salto em $t=-2$, onde $x(t)$ não tem salto.'},
{t:'p', text:'O sinal $y(t)=\\cos(\\pi t)\\,u(t)$ é aperiódico pelo mesmo motivo. Suponha que ele tivesse um período $T$. Então $y(t)=y(t-kT)$ para todo inteiro positivo $k$. Escolha $k$ tão grande que $t-kT<0$; ali $y$ é nulo, logo $y(t)=0$ para todo $t$. Mas $y(0)=\\cos0=1$, então nenhum período existe.'},

{t:'h3', text:'O período de uma soma'},
{t:'p', text:'Seja $x(t)=x_1(t)+x_2(t)$, em que $x_1$ tem período $T_1$ e $x_2$ tem período $T_2$. A soma se repete quando as duas partes se repetem ao mesmo tempo. Então procure um $T$ que seja um número inteiro de períodos de cada parte, $T=kT_1=mT_2$ com inteiros $k,m\\ge1$. Então'},
{t:'eq', tex:'\\begin{aligned}x(t+T)&=x_1(t+kT_1)+x_2(t+mT_2)\\\\&=x_1(t)+x_2(t)=x(t).\\end{aligned}'},
{t:'eqbox', cap:'Um período comum', tex:'T=k\\,T_1=m\\,T_2\\quad\\Longrightarrow\\quad\\frac{T_1}{T_2}=\\frac{m}{k}',
 after:'Um período comum só existe se $T_1/T_2$ for racional. O menor deles é o mínimo múltiplo comum de $T_1$ e $T_2$. Ele é o período fundamental da soma, a menos que haja cancelamento de termos, o que não ocorre numa soma de senoides de frequências diferentes.'},
{t:'ex', hd:'Exemplo 1.4', rows:[
 ['Dados','$x(t)=\\cos\\bigl(\\tfrac{2\\pi t}{3}\\bigr)+\\sin\\bigl(\\tfrac{\\pi t}{2}\\bigr)$.'],
 ['Pedido','O período fundamental $T_0$.'],
 ['Método','Encontre o período de cada parte por $T=2\\pi/\\omega$. Depois obtenha o mínimo múltiplo comum a partir das fatorações em primos.'],
 ['Solução','Os dois períodos são $$\\begin{aligned}T_1&=\\frac{2\\pi}{2\\pi/3}=3,\\\\T_2&=\\frac{2\\pi}{\\pi/2}=4.\\end{aligned}$$ A razão $3/4$ entre eles é racional. As fatorações são $3=3$ e $4=2^{2}$. Elas não têm fator primo em comum, então o mínimo múltiplo comum é o produto: $$T_0=\\operatorname{lcm}(3,4)=3\\cdot4=12.$$'],
 ['Verificação','$12=4T_1=3T_2$. Num período da soma, o cosseno faz quatro ciclos e o seno faz três. Não existe múltiplo comum menor: os múltiplos de 4 abaixo de 12 são 4 e 8, e nenhum deles é múltiplo de 3.']
]},
{t:'fig', svg:()=>{const x=t=>Math.cos(2*Math.PI*t/3)+Math.sin(Math.PI*t/2);
  const a=ax({xr:[0,24],yr:[-2.3,2.9],xlabel:'t',ylabel:'x(t)',w:700,h:190,xtarget:9,ytarget:3});
  a.curve(x,{color:C.in,n:2400}); a.vline(12,{color:C.coral,dash:'4 4'}); a.vline(24,{color:C.coral,dash:'4 4'});
  a.span(0,12,2.35,'T_0=12',{color:C.coral,tex:true});
  return a.svg();},
 cap:'$x(t)=\\cos\\bigl(\\tfrac{2\\pi t}{3}\\bigr)+\\sin\\bigl(\\tfrac{\\pi t}{2}\\bigr)$ se repete a cada 12.'},
{t:'p', text:'Um segundo caso: $x(t)=\\cos(4t)+\\cos(6t)$ tem $T_1=2\\pi/4=\\pi/2$ e $T_2=2\\pi/6=\\pi/3$. A condição $k\\,\\pi/2=m\\,\\pi/3$ dá $3k=2m$, e a menor solução positiva é $k=2$, $m=3$. Logo $T_0=2\\cdot\\pi/2=\\pi$.'},
{t:'p', text:'Quando os períodos são frações, escreva primeiro os dois com um denominador comum. Com $T_1=a/d$ e $T_2=b/d$, a condição $kT_1=mT_2=T$ fica $ka=mb=dT$, então $dT$ é um múltiplo comum dos numeradores $a$ e $b$. Portanto, o menor período comum é $\\operatorname{lcm}(a,b)/d$. Para $T_1=\\tfrac45$ e $T_2=\\tfrac34$, o denominador comum é $20$:'},
{t:'eq', tex:'\\begin{aligned}\\operatorname{lcm}\\Bigl(\\frac45,\\frac34\\Bigr)&=\\operatorname{lcm}\\Bigl(\\frac{16}{20},\\frac{15}{20}\\Bigr)\\\\&=\\frac{\\operatorname{lcm}(16,15)}{20}\\\\&=\\frac{240}{20}=12.\\end{aligned}'},
{t:'p', text:'As fatorações $16=2^{4}$ e $15=3\\cdot5$ não têm fator primo em comum, logo $\\operatorname{lcm}(16,15)=16\\cdot15=240$. Verificação: $12=15\\cdot\\tfrac45=16\\cdot\\tfrac34$, então $k=15$ e $m=16$.'},
{t:'box', kind:'warn', html:'<span class="t">Quando nenhum período existe</span><b>Tempo contínuo.</b> $\\cos t+\\cos(\\sqrt2\\,t)$ tem $T_1=2\\pi$ e $T_2=2\\pi/\\sqrt2$. A razão $T_1/T_2=\\sqrt2$ é irracional, então não existe período comum e a soma é aperiódica.<br><b>Tempo discreto.</b> A soma de duas sequências periódicas é sempre periódica. Os períodos $N_1$ e $N_2$ são inteiros, então $N=N_1N_2$ é um número inteiro de períodos de cada parte: $x_1[n+N_2N_1]=x_1[n]$ e $x_2[n+N_1N_2]=x_2[n]$.'},

{t:'h3', text:'Sinais pares e ímpares'},
{t:'p', text:'Um sinal é <b>par</b> se $x(t)=x(-t)$ para todo $t$, e <b>ímpar</b> se $x(t)=-x(-t)$ para todo $t$. As mesmas definições valem para $x[n]$, com $n$ no lugar de $t$. O gráfico de um sinal par é sua própria imagem espelhada em torno do eixo $t=0$. Uma meia-volta em torno da origem leva o gráfico de um sinal ímpar nele mesmo.'},
{t:'p', text:'Para testar um sinal ímpar na origem, faça $t=0$ na definição. Isso dá $x(0)=-x(0)$, logo $2x(0)=0$ e $x(0)=0$. Portanto, nenhum sinal com $x(0)\\neq0$ é ímpar.'},
{t:'figrow', n:3, items:[
 {svg:()=>{const a=tri3({xr:[-1,1],yr:[-0.12,1.15],xlabel:'t',h:120,xtarget:2});
   a.curve(t=>t*t,{color:C.in}); return a.svg();}, cap:'$t^{2}$ é par.'},
 {svg:()=>{const a=tri3({xr:[-1,1],yr:[-1.15,1.15],xlabel:'t',h:120,xtarget:2});
   a.curve(t=>t*t*t,{color:C.mid}); return a.svg();}, cap:'$t^{3}$ é ímpar.'},
 {svg:()=>{const a=tri3({xr:[-1,1],yr:[-0.2,3.1],xlabel:'t',h:120,xtarget:2});
   a.curve(t=>Math.exp(-t),{color:C.h}); return a.svg();}, cap:'$e^{-t}$ não é nenhum dos dois.'}
]},
{t:'p', text:'Para classificar um sinal, calcule $x(-t)$ e compare com $x(t)$. Não confie apenas na aparência do gráfico.'},
{t:'ul', items:[
 '$x(t)=\\cos(\\pi t)$ dá $x(-t)=\\cos(-\\pi t)=\\cos(\\pi t)=x(t)$, logo é par.',
 '$x(t)=\\sin(\\pi t)$ dá $x(-t)=\\sin(-\\pi t)=-\\sin(\\pi t)=-x(t)$, logo é ímpar.',
 '$x(t)=t\\sin t$ dá $x(-t)=(-t)\\sin(-t)=(-t)(-\\sin t)=t\\sin t=x(t)$, logo é par.',
 '$x(t)=e^{-2t}u(t)$ tem $x(-1)=0$, mas $x(1)=e^{-2}$, logo não é par. Tem $x(0)=1\\neq0$, logo não é ímpar. Não é nenhum dos dois.',
 '$x[n]=n$ para $|n|\\le3$ e $0$ caso contrário dá $x[-n]=-x[n]$ em todo $n$, e $x[0]=0$. Logo é ímpar.'
]},
{t:'p', text:'Todo sinal se decompõe numa parte par e numa parte ímpar:'},
{t:'eqbox', cap:'Partes par e ímpar',
 tex:['\\Ev\\{x(t)\\}=\\tfrac12\\bigl[x(t)+x(-t)\\bigr],\\qquad \\Od\\{x(t)\\}=\\tfrac12\\bigl[x(t)-x(-t)\\bigr]',
      'x(t)=\\Ev\\{x(t)\\}+\\Od\\{x(t)\\}'],
 after:'A mesma construção vale para $x[n]$.'},
{t:'p', text:'Três verificações curtas mostram que essas definições fazem o que seus nomes dizem. Substitua $t$ por $-t$ em cada parte. A parte par não muda e a parte ímpar troca de sinal algébrico:'},
{t:'eq', tex:'\\begin{aligned}\\Ev\\{x(-t)\\}&=\\tfrac12\\bigl[x(-t)+x(t)\\bigr]=\\Ev\\{x(t)\\},\\\\\\Od\\{x(-t)\\}&=\\tfrac12\\bigl[x(-t)-x(t)\\bigr]=-\\Od\\{x(t)\\}.\\end{aligned}'},
{t:'p', text:'Somar as duas partes devolve $x$, porque os termos em $x(-t)$ se cancelam:'},
{t:'eq', tex:'\\begin{aligned}\\Ev\\{x(t)\\}+\\Od\\{x(t)\\}&=\\tfrac12[x(t)+x(-t)]+\\tfrac12[x(t)-x(-t)]\\\\&=\\tfrac12[2x(t)]\\\\&=x(t).\\end{aligned}'},
{t:'p', text:'A decomposição é única. Suponha $x(t)=e(t)+o(t)$ com $e$ par e $o$ ímpar. Substituir $t$ por $-t$ dá $x(-t)=e(t)-o(t)$. Somar e subtrair as duas equações dá $e(t)=\\tfrac12[x(t)+x(-t)]$ e $o(t)=\\tfrac12[x(t)-x(-t)]$. Essas são as duas fórmulas acima.'},
{t:'p', text:'Dois casos rápidos. Para $x(t)=t+1$, $\\Od\\{x(t)\\}=\\tfrac12(t+1)-\\tfrac12(-t+1)=t$ e $\\Ev\\{x(t)\\}=1$. Para o degrau e $t\\neq0$, exatamente um entre $u(t)$ e $u(-t)$ vale 1, logo $\\Ev\\{u(t)\\}=\\tfrac12[u(t)+u(-t)]=\\tfrac12$.'},
{t:'ex', hd:'Exemplo 1.5', rows:[
 ['Dados','O pulso unitário $x(t)=1$ para $0<t<1$, e $x(t)=0$ caso contrário.'],
 ['Pedido','$\\Ev\\{x(t)\\}$ e $\\Od\\{x(t)\\}$.'],
 ['Método','Escreva primeiro a imagem espelhada $x(-t)$. Depois aplique as duas definições intervalo por intervalo.'],
 ['Solução','A imagem espelhada é $x(-t)=1$ para $0<-t<1$, isto é, para $-1<t<0$, e $0$ caso contrário. Os dois pulsos não se sobrepõem, então em cada intervalo só um deles é não nulo: $$\\Ev\\{x(t)\\}=\\tfrac12\\bigl[x(t)+x(-t)\\bigr]=\\begin{cases}\\tfrac12(0+1)=\\tfrac12,&-1<t<0\\\\\\tfrac12(1+0)=\\tfrac12,&0<t<1\\\\0,&|t|>1\\end{cases}$$ $$\\Od\\{x(t)\\}=\\tfrac12\\bigl[x(t)-x(-t)\\bigr]=\\begin{cases}\\tfrac12(0-1)=-\\tfrac12,&-1<t<0\\\\\\tfrac12(1-0)=\\tfrac12,&0<t<1\\\\0,&|t|>1.\\end{cases}$$'],
 ['Verificação','Some as duas partes. Em $0<t<1$: $\\tfrac12+\\tfrac12=1=x(t)$. Em $-1<t<0$: $\\tfrac12-\\tfrac12=0=x(t)$. Fora de $[-1,1]$, as duas partes valem $0$. A soma devolve $x(t)$ em todos os pontos.']
]},
{t:'figrow', n:3, items:[
 {svg:()=>{const x=t=>(t>0&&t<1)?1:0;const a=tri3({xr:[-2,2],yr:[-0.8,1.3],xlabel:'t'});
   a.curve(t=>x(-t),{color:C.muted,dash:'4 4',n:1600}); a.curve(x,{color:C.h,n:1600}); return a.svg();},
  cap:'$x(t)$, com sua imagem espelhada $x(-t)$ tracejada.'},
 {svg:()=>{const x=t=>(t>0&&t<1)?1:0;const a=tri3({xr:[-2,2],yr:[-0.8,1.3],xlabel:'t'});
   a.curve(t=>0.5*(x(t)+x(-t)),{color:C.in,n:1600}); return a.svg();},
  cap:'$\\Ev\\{x(t)\\}$: altura $\\tfrac12$ dos dois lados.'},
 {svg:()=>{const x=t=>(t>0&&t<1)?1:0;const a=tri3({xr:[-2,2],yr:[-0.8,1.3],xlabel:'t'});
   a.curve(t=>0.5*(x(t)-x(-t)),{color:C.mid,n:1600}); return a.svg();},
  cap:'$\\Od\\{x(t)\\}$: a metade esquerda passa para baixo do eixo.'}
]},

/* ---------- 1.5 ---------- */
{t:'h2', num:'1.5', text:'O impulso e o degrau'},
{t:'h3', text:'O impulso e o degrau de tempo discreto'},
{t:'eqbox', cap:'Definições',
 tex:['\\delta[n]=\\begin{cases}1,&n=0\\\\0,&\\text{caso contrário}\\end{cases}',
      'u[n]=\\begin{cases}1,&n\\ge0\\\\0,&\\text{caso contrário}\\end{cases}'],
 after:'Os dois são sequências comuns. Nada infinito acontece aqui.'},
{t:'p', text:'Um impulso deslocado $\\delta[n-n_0]$ vale $1$ somente onde $n-n_0=0$, isto é, em $n=n_0$. Por exemplo, $\\delta[n-3]$ é não nulo somente em $n=3$. O degrau inclui sua primeira amostra: $u[0]=1$. Logo $x[n]=u[n-2]$ tem $x[2]=u[0]=1$.'},
{t:'figrow', items:[
 {svg:()=>{const a=two({xr:[-3,5],yr:[-0.2,1.3],xlabel:'n',ylabel:'\\delta[n]',h:130,xtarget:5});
   a.stem(D(n=>n===0?1:0,-3,5),{color:C.in}); return a.svg();},
  cap:'A amostra unitária $\\delta[n]$: $1$ em $n=0$ e $0$ nos demais pontos.'},
 {svg:()=>{const a=two({xr:[-3,5],yr:[-0.2,1.3],xlabel:'n',ylabel:'u[n]',h:130,xtarget:5});
   a.stem(D(n=>n>=0?1:0,-3,5),{color:C.h}); return a.svg();},
  cap:'O degrau unitário $u[n]$: $1$ para $n\\ge0$, incluindo $u[0]=1$.'}
]},

{t:'h3', text:'Primeira diferença e soma cumulativa'},
{t:'p', text:'Uma primeira diferença converte o degrau no impulso. Uma soma cumulativa converte o impulso de volta no degrau. Essas operações são as formas de tempo discreto da derivação e da integração.'},
{t:'eqbox', cap:'Primeira diferença e soma cumulativa',
 tex:['\\delta[n]=u[n]-u[n-1]', 'u[n]=\\sum_{k=0}^{\\infty}\\delta[n-k]=\\delta[n]+\\delta[n-1]+\\delta[n-2]+\\cdots']},
{t:'p', text:'Verifique a primeira diferença região por região. Para $n<0$, $u[n]$ e $u[n-1]$ valem ambos $0$. Em $n=0$, $u[0]-u[-1]=1-0=1$. Para $n\\ge1$, os dois valem $1$, então se cancelam. Só $n=0$ sobra, o que é $\\delta[n]$.'},
{t:'p', text:'Cada termo $\\delta[n-k]$ da soma cumulativa coloca uma amostra unitária em $n=k$. Os termos $k=0,1,2,\\dots$ preenchem, portanto, todo $n\\ge0$ com $1$ e deixam $n<0$ em $0$. Para escrever a soma como uma acumulação até $n$, substitua $m=n-k$. Então $k=0$ dá $m=n$, e $k\\to\\infty$ dá $m\\to-\\infty$:'},
{t:'eq', tex:'u[n]=\\sum_{k=0}^{\\infty}\\delta[n-k]=\\sum_{m=-\\infty}^{n}\\delta[m].'},
{t:'p', text:'As duas operações desfazem uma à outra. Uma primeira diferença desfaz uma soma cumulativa, e uma soma cumulativa desfaz uma primeira diferença. Por exemplo, tome $x[n]=u[n]-u[n-3]$ região por região. Para $n<0$, vale $0-0=0$. Para $n=0,1,2$, vale $1-0=1$. Para $n\\ge3$, vale $1-1=0$. Logo $u[n]-u[n-3]=\\delta[n]+\\delta[n-1]+\\delta[n-2]$, com três amostras não nulas.'},

{t:'h3', text:'O degrau como soma de impulsos ponderados'},
{t:'p', text:'O degrau também pode ser escrito com suas próprias amostras como pesos:'},
{t:'eq', tex:'u[n]=\\sum_{k=-\\infty}^{\\infty}u[k]\\,\\delta[n-k].'},
{t:'p', text:'Cada termo é um impulso em $n=k$ multiplicado pela amostra $u[k]$. O peso $u[k]$ vale $0$ para $k<0$ e $1$ para $k\\ge0$, então anula todo termo com $k<0$:'},
{t:'eq', tex:'\\begin{aligned}u[n]&=\\sum_{k=-\\infty}^{-1}0\\cdot\\delta[n-k]+\\sum_{k=0}^{\\infty}1\\cdot\\delta[n-k]\\\\&=\\sum_{k=0}^{\\infty}\\delta[n-k].\\end{aligned}'},
{t:'p', text:'Essa é a soma cumulativa obtida acima. Uma soma ponderada de impulsos é lida uma amostra de cada vez. Para $x[n]=2\\delta[n]+\\delta[n-1]$, só o termo $\\delta[n-1]$ é não nulo em $n=1$, logo $x[1]=1$.'},

{t:'h3', text:'Amostragem e peneiramento'},
{t:'p', text:'A amostragem e o peneiramento usam ambos um impulso deslocado, mas devolvem resultados de tipos diferentes.'},
{t:'eqbox', cap:'Propriedade de amostragem', tex:'x[n]\\,\\delta[n-n_0]=x[n_0]\\,\\delta[n-n_0]',
 after:'Os dois lados são <b>sequências</b>. Multiplicar por um impulso deslocado mantém uma amostra e apaga as demais.'},
{t:'p', text:'Verifique em cada $n$. Em $n=n_0$, os dois lados valem $x[n_0]\\cdot1$. Em qualquer outro $n$, $\\delta[n-n_0]=0$, então os dois lados valem $0$.'},
{t:'eqbox', cap:'Propriedade de peneiramento', tex:'x[n_0]=\\sum_{n=-\\infty}^{\\infty}x[n]\\,\\delta[n-n_0]',
 after:'O lado direito é um <b>número</b>. O peneiramento é a amostragem seguida de uma soma.'},
{t:'p', text:'Para deduzir o peneiramento, aplique a propriedade de amostragem dentro da soma. Depois tire a constante $x[n_0]$ da soma e use o fato de que $\\delta[n-n_0]$ tem exatamente uma amostra não nula:'},
{t:'eq', tex:'\\begin{aligned}\\sum_{n=-\\infty}^{\\infty}x[n]\\,\\delta[n-n_0]&=\\sum_{n=-\\infty}^{\\infty}x[n_0]\\,\\delta[n-n_0]\\\\&=x[n_0]\\sum_{n=-\\infty}^{\\infty}\\delta[n-n_0]\\\\&=x[n_0]\\cdot1.\\end{aligned}'},
{t:'ex', hd:'Exemplo 1.6', rows:[
 ['Dados','$x[0]=1$, $x[1]=2$, $x[2]=3$, e $x[n]=0$ nos demais pontos. Tome $n_0=2$.'],
 ['Pedido','A sequência amostrada e o valor obtido por peneiramento.'],
 ['Método','Multiplique por $\\delta[n-2]$ para manter a amostra em $n=2$. Depois some a sequência amostrada para extrair seu valor por peneiramento.'],
 ['Solução','Amostragem: $$x[n]\\,\\delta[n-2]=x[2]\\,\\delta[n-2]=3\\,\\delta[n-2],$$ uma única haste de altura 3 em $n=2$. Peneiramento: só $n=0,1,2$ podem dar termos não nulos, e ali $\\delta[n-2]$ vale $0,0,1$: $$\\begin{aligned}\\sum_{n=-\\infty}^{\\infty}x[n]\\,\\delta[n-2]&=x[0](0)+x[1](0)+x[2](1)\\\\&=1\\cdot0+2\\cdot0+3\\cdot1\\\\&=3.\\end{aligned}$$'],
 ['Verificação','O resultado da amostragem é uma sequência. O resultado do peneiramento é o número 3, igual a $x[2]$, como exige a propriedade de peneiramento.']
]},
{t:'p', text:'O impulso pode estar num índice negativo. Para $x[n]=n^{2}$, o impulso $\\delta[n+1]=\\delta[n-(-1)]$ está em $n=-1$, logo $\\sum_{n}n^{2}\\,\\delta[n+1]=x[-1]=(-1)^{2}=1$.'},
{t:'p', text:'Aplique a propriedade de amostragem em cada deslocamento inteiro $k$ e some os resultados. Isso produz a representação usada para deduzir a convolução no Capítulo 3.'},
{t:'eqbox', cap:'Propriedade de representação', big:true, tex:'x[n]=\\sum_{k=-\\infty}^{\\infty}x[k]\\,\\delta[n-k]',
 after:'Toda sequência é uma soma de impulsos ponderados e deslocados. Os pesos são os próprios valores das amostras. Para um $n$ fixo, só o termo $k=n$ é não nulo, e ele é igual a $x[n]$.'},

{t:'h3', text:'O impulso de tempo contínuo'},
{t:'p', text:'O degrau de tempo contínuo é $u(t)=1$ para $t>0$ e $u(t)=0$ para $t<0$. O impulso de tempo contínuo não é uma função comum.'},
{t:'box', kind:'err', html:'<span class="t">Defina o impulso pela sua ação</span>Uma função comum que é nula exceto num ponto tem integral 0, não 1. Por isso, o impulso é uma <b>distribuição</b>, também chamada de função generalizada. Uma distribuição é definida pelo modo como age dentro de uma integral.'},
{t:'eqbox', cap:'Propriedade que o define (peneiramento)', tex:'x(t_0)=\\int_{-\\infty}^{\\infty}x(t)\\,\\delta(t-t_0)\\,\\d t',
 after:'Isso vale para todo $x$ contínuo em $t_0$. Essa é a definição. Todo o resto sobre $\\delta$ decorre dela.'},
{t:'p', text:'Uma imagem informal costuma ser escrita como $\\delta(t)=\\infty$ em $t=0$, $\\delta(t)=0$ nos demais pontos, com $\\int_{-\\infty}^{\\infty}\\delta(t)\\,\\d t=1$. Use-a apenas como imagem. Uma figura desenha $\\delta(t)$ como uma seta, e o número ao lado da seta é seu <b>peso</b>. O peso é uma área, não um valor de função. Assim, para $x(t)=3\\delta(t)$, $\\int_{-\\infty}^{\\infty}x(t)\\,\\d t=3$.'},
{t:'p', text:'Para visualizar o impulso, use um retângulo $\\delta_\\varepsilon(t)$ de largura $\\varepsilon$ e altura $1/\\varepsilon$, centrado em $0$. Sua área é $\\varepsilon\\cdot(1/\\varepsilon)=1$. Um retângulo de largura $0.1$, por exemplo, tem altura $1/0.1=10$. Agora faça $\\varepsilon\\to0$. Os retângulos não tendem a uma função comum em cada $t$ fixo. Já suas integrais contra uma função contínua tendem ao resultado do peneiramento. Desloque o retângulo para $t_0$; ele vale $1/\\varepsilon$ em $[t_0-\\varepsilon/2,\\,t_0+\\varepsilon/2]$ e $0$ nos demais pontos:'},
{t:'eq', tex:'\\int_{-\\infty}^{\\infty}x(t)\\,\\delta_\\varepsilon(t-t_0)\\,\\d t=\\frac{1}{\\varepsilon}\\int_{t_0-\\varepsilon/2}^{t_0+\\varepsilon/2}x(t)\\,\\d t\\;\\longrightarrow\\;x(t_0)\\quad\\text{quando }\\varepsilon\\to0.'},
{t:'p', text:'A expressão do meio é a média de $x$ numa janela de largura $\\varepsilon$ em torno de $t_0$. Para $x$ contínuo em $t_0$, essa média tende ao valor no centro.'},
{t:'fig', svg:()=>{const a=ax({xr:[-1.2,1.2],yr:[-0.5,9.2],xlabel:'t',ylabel:'\\delta_\\varepsilon(t)',w:700,h:210,pad:{l:52,r:20,t:14,b:30},xtarget:5,ytarget:4,ytickfmt:()=>''});
  [1,0.5,0.25,0.125].forEach((e,i)=>{ const col=i===3?C.in:C.muted;
    a.poly([[-e/2,0],[-e/2,1/e],[e/2,1/e],[e/2,0]],{color:col,width:i===3?2:1.3});
    a.note(e/2+0.03,1/e,String(1/e),{anchor:'start',color:col,fs:12,tex:true}); });
  a.note(1.15,6.2,'\\text{largura }\\varepsilon,\\;\\text{altura }1/\\varepsilon,\\;\\text{área }1',{anchor:'end',color:C.muted,fs:12,tex:true});
  return a.svg();},
 cap:'Retângulos de área unitária com $\\varepsilon=1,\\tfrac12,\\tfrac14,\\tfrac18$. O número ao lado de cada topo é sua altura $1/\\varepsilon$. Quando $\\varepsilon\\to0$, o retângulo se torna o impulso $\\delta(t)$.'},

{t:'h3', text:'Degrau, impulso, amostragem e peneiramento em tempo contínuo'},
{t:'p', text:'O impulso e o degrau se relacionam por derivação e integração:'},
{t:'eq', tex:'\\delta(t)=\\frac{\\d}{\\d t}u(t),\\qquad\\qquad u(t)=\\int_{-\\infty}^{t}\\delta(\\tau)\\,\\d\\tau.'},
{t:'p', text:'A integral cumulativa decorre da área unitária de $\\delta$. Para $t<0$, o intervalo $(-\\infty,t]$ não contém o impulso em $\\tau=0$, então a integral vale $0$. Para $t>0$, o intervalo o contém, então a integral é sua área, $1$. Isso é $u(t)$. O par $\\delta[n]=u[n]-u[n-1]$ é o análogo de tempo discreto: a diferença vira derivada e a soma vira integral.'},
{t:'eqbox', cap:'Propriedade de amostragem, tempo contínuo', tex:'x(t)\\,\\delta(t-t_0)=x(t_0)\\,\\delta(t-t_0)',
 after:'Os dois lados são sinais. Dentro de qualquer integral eles agem da mesma forma, porque o impulso só enxerga o valor de $x$ em $t_0$.'},
{t:'p', text:'O peneiramento decorre da amostragem. Substitua o produto por $x(t_0)\\,\\delta(t-t_0)$, tire o número $x(t_0)$ da integral e use a área unitária:'},
{t:'eq', tex:'\\begin{aligned}\\int_{-\\infty}^{\\infty}x(t)\\,\\delta(t-t_0)\\,\\d t&=\\int_{-\\infty}^{\\infty}x(t_0)\\,\\delta(t-t_0)\\,\\d t\\\\&=x(t_0)\\int_{-\\infty}^{\\infty}\\delta(t-t_0)\\,\\d t\\\\&=x(t_0)\\cdot1.\\end{aligned}'},
{t:'figrow', items:[
 {svg:()=>{const a=two({xr:[-2,3],yr:[-0.15,1.4],xlabel:'t',ylabel:'\\delta(t)',h:140,ytickfmt:()=>''});
   a.impulse(0,1,{color:C.in,label:false}); a.note(0.12,1.2,'1',{anchor:'start',color:C.in,fs:13,tex:true}); return a.svg();},
  cap:'A altura da seta mostra a <b>área</b>, nunca um valor de função.'},
 {svg:()=>{const a=two({xr:[-1,6],yr:[-1.5,1.5],xlabel:'t',ylabel:'x',h:140});
   const x=t=>0.75*Math.cos(1.2*t-0.5); a.curve(x,{color:C.muted,width:1.4});
   a.impulse(3,x(3),{color:C.err,label:false}); a.point(3,x(3),{color:C.err});
   a.note(3.2,-1.22,'x(t_0)\\,\\delta(t-t_0)',{anchor:'start',color:C.err,fs:12,tex:true});
   a.note(5.7,1.3,'x(t)',{anchor:'end',color:C.muted,fs:12,tex:true}); return a.svg();},
  cap:'Amostragem: o impulso em $t_0$ é multiplicado pelo valor de $x$ nesse ponto. A integração devolve esse número.'}
]},
{t:'ex', hd:'Exemplo 1.7', rows:[
 ['Dados','$x(t)=\\cos t$ e $t_0=\\pi$.'],
 ['Pedido','$\\displaystyle\\int_{-\\infty}^{\\infty}\\cos t\\;\\delta(t-\\pi)\\,\\d t$.'],
 ['Método','Use a propriedade de amostragem para substituir $\\cos t$ pelo seu valor no impulso. Depois use a área unitária do impulso.'],
 ['Solução','O impulso está em $t=\\pi$, logo $$\\begin{aligned}\\int_{-\\infty}^{\\infty}\\cos t\\;\\delta(t-\\pi)\\,\\d t&=\\int_{-\\infty}^{\\infty}\\cos(\\pi)\\,\\delta(t-\\pi)\\,\\d t\\\\&=\\cos(\\pi)\\int_{-\\infty}^{\\infty}\\delta(t-\\pi)\\,\\d t\\\\&=(-1)(1)=-1.\\end{aligned}$$'],
 ['Verificação','O resultado é um número, não um sinal. Ele é igual a $x(t_0)=\\cos\\pi=-1$, como exige a propriedade de peneiramento.']
]},

/* ---------- 1.6 ---------- */
{t:'h2', num:'1.6', text:'Exponenciais complexas'},
{t:'h3', text:'Números complexos na forma polar'},
{t:'p', text:'Uma exponencial complexa é mais fácil de ler quando suas constantes complexas estão na forma polar. Um número complexo tem duas formas, ligadas pela relação de Euler $e^{j\\theta}=\\cos\\theta+j\\sin\\theta$:'},
{t:'eqbox', cap:'Duas formas de um mesmo número', tex:['\\begin{aligned}z&=x+jy\\\\&=re^{j\\theta}\\\\&=r\\cos\\theta+jr\\sin\\theta\\end{aligned}',
  'r=|z|=\\sqrt{x^{2}+y^{2}},\\qquad\\theta=\\angle z'],
 after:'Leia $\\theta$ a partir do quadrante do ponto $(x,y)$. O valor $\\arctan(y/x)$ sozinho não distingue $1+j$ de $-1-j$: ambos têm $y/x=1$, mas $1+j=\\sqrt2\\,e^{j\\pi/4}$ e $-1-j=\\sqrt2\\,e^{-j3\\pi/4}$.'},
{t:'p', text:'Comparar as partes reais e as partes imaginárias das duas formas dá $x=r\\cos\\theta$ e $y=r\\sin\\theta$. Por exemplo, $z=2e^{j\\pi/3}$ tem $x=2\\cos(\\pi/3)=1$ e $y=2\\sin(\\pi/3)=\\sqrt3$, logo $z=1+j\\sqrt3\\approx1+j1.73$. No sentido inverso, $z=-2j$ tem $x=0$ e $y=-2$. Então $r=\\sqrt{0^{2}+(-2)^{2}}=2$, e o ponto está no semieixo imaginário negativo, logo $\\theta=-\\pi/2$ e $-2j=2e^{-j\\pi/2}$.'},
{t:'p', text:'Produtos são simples na forma polar. A regra dos expoentes dá $r_1e^{j\\theta_1}\\,r_2e^{j\\theta_2}=r_1r_2\\,e^{j(\\theta_1+\\theta_2)}$: os módulos se multiplicam e os ângulos se somam.'},
{t:'figrow', items:[
 {svg:()=>{const a=two({w:340,h:260,xr:[-3.13,3.13],yr:[-2.4,2.4],xlabel:'\\operatorname{Re}',ylabel:'\\operatorname{Im}',xtarget:7,ytarget:5});
   const X=1, Y=Math.sqrt(3), th=Math.PI/3;
   a.poly([[X,0],[X,Y]],{color:C.muted,width:1.2,dash:'5 5'}); a.poly([[0,Y],[X,Y]],{color:C.muted,width:1.2,dash:'5 5'});
   const arc=[]; for(let i=0;i<=48;i++){ const p=th*i/48; arc.push([0.5*Math.cos(p),0.5*Math.sin(p)]); }
   a.poly(arc,{color:C.coral,width:1.6});
   a.poly([[0,0],[X,Y]],{color:C.in,width:2.2}); a.point(X,Y,{color:C.in});
   a.note(X+0.14,Y+0.12,'z=1+j\\sqrt{3}',{anchor:'start',color:C.in,fs:12,tex:true});
   a.note(0.62,0.34,'\\pi/3',{anchor:'start',color:C.coral,fs:12,tex:true});
   a.poly([[0,0],[0,-2]],{color:C.mid,width:2.2}); a.point(0,-2,{color:C.mid});
   a.note(0.16,-2.0,'z=-2j',{anchor:'start',color:C.mid,fs:12,tex:true});
   return a.svg();},
  cap:'$z=2e^{j\\pi/3}=1+j\\sqrt3$ está à distância $r=2$ e no ângulo $\\pi/3$. $z=-2j=2e^{-j\\pi/2}$ está no semieixo imaginário negativo.'},
 {svg:()=>{const a=two({w:340,h:260,xr:[-2.34,2.34],yr:[-1.8,1.8],xlabel:'\\operatorname{Re}',ylabel:'\\operatorname{Im}',xtarget:5,ytarget:4});
   const arcP=(t0,t1,r)=>{ const o=[]; for(let i=0;i<=48;i++){ const p=t0+(t1-t0)*i/48; o.push([r*Math.cos(p),r*Math.sin(p)]); } return o; };
   a.poly(arcP(0,Math.PI/4,0.42),{color:C.coral,width:1.6}); a.poly(arcP(0,-3*Math.PI/4,0.3),{color:C.coral,width:1.6});
   a.poly([[0,0],[1,1]],{color:C.in,width:2.2}); a.point(1,1,{color:C.in});
   a.poly([[0,0],[-1,-1]],{color:C.mid,width:2.2}); a.point(-1,-1,{color:C.mid});
   a.note(1.12,1.12,'z=1+j',{anchor:'start',color:C.in,fs:12,tex:true});
   a.note(-1.12,-1.3,'z=-1-j',{anchor:'end',color:C.mid,fs:12,tex:true});
   a.note(0.5,0.18,'\\pi/4',{anchor:'start',color:C.coral,fs:12,tex:true});
   a.note(0.38,-0.42,'-3\\pi/4',{anchor:'start',color:C.coral,fs:12,tex:true});
   return a.svg();},
  cap:'$1+j$ e $-1-j$ dão o mesmo $y/x=1$, mas estão em quadrantes opostos. Seus ângulos são $\\pi/4$ e $-3\\pi/4$.'}
]},

{t:'h3', text:'Exponenciais complexas de tempo contínuo'},
{t:'eqbox', cap:'Definição', tex:'x(t)=C\\,e^{at},\\qquad C,a\\in\\mathbb{C}'},
{t:'p', text:'As exponenciais complexas descrevem crescimento, decaimento e oscilação numa só forma. As partes real e imaginária de $a$ determinam qual comportamento ocorre.'},
{t:'h3', text:'Caso 1: $C$ e $a$ reais'},
{t:'p', text:'Se $a<0$, o sinal decai. Se $a>0$, ele cresce. Se $a=0$, ele é a constante $C$. Um $|a|$ maior torna o decaimento ou o crescimento mais rápido.'},
{t:'p', text:'Cada vez que $t$ avança $1/|a|$, o expoente muda $1$ em módulo. Assim, o sinal é multiplicado por $e\\approx2.72$ quando cresce, ou dividido por $e$ quando decai. Por exemplo, $x(t)=e^{-2t}$ atinge $e^{-1}$ onde $-2t=-1$, isto é, em $t=1/2$. Um sinal $e^{at}$ que dobra a cada segundo tem $e^{a\\cdot1}=2$, logo $a=\\ln2\\approx0.69$.'},
{t:'figrow', items:[
 {svg:()=>{const a=two({xr:[0,6],yr:[-0.1,1.15],xlabel:'t',ylabel:'x(t)',xtarget:6,ytarget:3});
   [[0.5,C.in,'9 6'],[1,C.h],[2,C.out]].forEach(([k,col,dash])=>a.curve(t=>Math.exp(-k*t),{color:col,dash}));
   a.note(1.6,1.03,'e^{-0.5t}\\;(\\text{tracejada})',{anchor:'start',color:C.in,fs:12,tex:true});
   a.note(4.1,1.03,'e^{-t}',{anchor:'start',color:C.h,fs:12,tex:true});
   a.note(5.1,1.03,'e^{-2t}',{anchor:'start',color:C.out,fs:12,tex:true}); return a.svg();},
  cap:'$a<0$: decaimento. Um $|a|$ maior decai mais depressa.'},
 {svg:()=>{const a=two({xr:[0,1.5],yr:[-1,21],xlabel:'t',ylabel:'x(t)',ytarget:3});
   [[0.5,C.in,'9 6'],[1,C.h],[2,C.out]].forEach(([k,col,dash])=>a.curve(t=>Math.exp(k*t),{color:col,dash}));
   a.note(0.14,19,'e^{0.5t}\\;(\\text{tracejada})',{anchor:'start',color:C.in,fs:12,tex:true});
   a.note(0.72,19,'e^{t}',{anchor:'start',color:C.h,fs:12,tex:true});
   a.note(0.9,19,'e^{2t}',{anchor:'start',color:C.out,fs:12,tex:true}); return a.svg();},
  cap:'$a>0$: crescimento. Todas as curvas começam em $x(0)=C=1$.'}
]},
{t:'h3', text:'Caso 2: $a=j\\omega_0$ puramente imaginário'},
{t:'p', text:'Escreva $C=Ae^{j\\theta}$ na forma polar e use a relação de Euler:'},
{t:'eq', tex:'\\begin{aligned}x(t)&=Ce^{j\\omega_0t}\\\\&=\\underbrace{Ae^{j\\theta}}_{C}\\,e^{j\\omega_0t}\\\\&=Ae^{j(\\omega_0t+\\theta)}\\\\&=A\\cos(\\omega_0t+\\theta)+jA\\sin(\\omega_0t+\\theta).\\end{aligned}'},
{t:'p', text:'Aqui $A=|C|$ é a amplitude, $\\omega_0$ é a frequência angular em rad/s, e $\\theta=\\angle C$ é a fase em radianos. A amplitude nunca é negativa. Para $x(t)=-3e^{j2t}$, escreva $-3=3e^{j\\pi}$, logo $A=3$ e $\\theta=\\pi$.'},
{t:'p', text:'O módulo é constante: $|x(t)|=A\\,|e^{j(\\omega_0t+\\theta)}|=A$ para todo $t$, porque $|e^{j\\phi}|=\\sqrt{\\cos^{2}\\phi+\\sin^{2}\\phi}=1$. Esse sinal não cresce nem decai. Com $\\omega_0=2\\pi f_0$, em que $f_0$ está em hertz, a parte real $\\cos(2\\pi f_0t)$ é um tom puro de $f_0$ Hz. Dobrar $f_0$ reduz o período à metade e sobe a altura do som uma oitava.'},
{t:'p', text:'Para testar a periodicidade, imponha a condição $x(t)=x(t+T)$ e resolva para $T$. Divida os dois lados por $Ae^{j(\\omega_0t+\\theta)}$, que nunca é nulo:'},
{t:'eq', tex:'\\begin{aligned}x(t+T)&=x(t)\\\\Ae^{j[\\omega_0(t+T)+\\theta]}&=Ae^{j(\\omega_0t+\\theta)}\\\\e^{j\\omega_0T}&=1\\\\\\omega_0T&=2\\pi k,\\qquad k\\in\\mathbb{Z}\\\\T&=\\frac{2\\pi k}{\\omega_0}.\\end{aligned}'},
{t:'p', text:'A quarta linha vale porque $e^{j\\phi}=\\cos\\phi+j\\sin\\phi$ só é igual a $1$ quando $\\cos\\phi=1$ e $\\sin\\phi=0$, isto é, quando $\\phi$ é um número inteiro de voltas: $e^{j2\\pi k}=\\cos(2\\pi k)+j\\sin(2\\pi k)=1+j0=1$.'},
{t:'box', kind:'ok', html:'<span class="t">Resultado</span>O menor período positivo vem de $k=1$ quando $\\omega_0>0$, logo $T_0=2\\pi/|\\omega_0|$. Toda exponencial complexa de tempo contínuo com $\\omega_0\\neq0$ é periódica. Não há condição adicional.'},
{t:'ex', hd:'Exemplo 1.8', rows:[
 ['Dados','$x(t)=e^{j0.5\\pi t}$.'],
 ['Pedido','O período fundamental.'],
 ['Método','Use $T_0=2\\pi/\\omega_0$, porque o expoente é puramente imaginário e $\\omega_0\\neq0$.'],
 ['Solução','Aqui $\\omega_0=0.5\\pi$ rad/s, logo $$T_0=\\frac{2\\pi}{\\omega_0}=\\frac{2\\pi}{0.5\\pi}=\\frac{2}{0.5}=4\\ \\text{s}.$$'],
 ['Verificação','$0.5\\pi\\times4=2\\pi$, então a fase avança uma volta completa ao longo do período calculado.']
]},
{t:'h3', text:'Caso 3: $a=r+j\\omega_0$'},
{t:'p', text:'Agora seja $a$ com parte real $r$ e parte imaginária $\\omega_0$. Separe $e^{at}$ com a regra dos expoentes:'},
{t:'eq', tex:'\\begin{aligned}x(t)&=Ae^{j\\theta}e^{(r+j\\omega_0)t}\\\\&=A\\,\\underbrace{e^{rt}}_{\\text{envoltória}}\\,\\underbrace{e^{j(\\omega_0t+\\theta)}}_{\\text{rotação}}\\\\&=Ae^{rt}\\cos(\\omega_0t+\\theta)+jAe^{rt}\\sin(\\omega_0t+\\theta).\\end{aligned}'},
{t:'p', text:'A parte real é $\\operatorname{Re}\\{x(t)\\}=Ae^{rt}\\cos(\\omega_0t+\\theta)$. As curvas $\\pm Ae^{rt}$ limitam a senoide. Se $r<0$, a oscilação é amortecida. Se $r>0$, ela cresce. Se $r=0$, ela é sustentada.'},
{t:'p', text:'Leia $r$ e $\\omega_0$ diretamente no expoente. Para $x(t)=e^{(-1+j4)t}$, $r=\\operatorname{Re}\\{a\\}=-1<0$, logo a parte real $e^{-t}\\cos4t$ decai. Uma corda dedilhada e a mola de um carro depois de um buraco soam e se movem como um tom com $r<0$.'},
{t:'fig', svg:()=>{const a=ax({xr:[0,5],yr:[-2.3,2.3],xlabel:'t',ylabel:'\\operatorname{Re}\\{x(t)\\}',w:700,h:170,pad:{l:56,r:20,t:16,b:30},xtarget:5,ytarget:3});
  a.curve(t=>2*Math.exp(-0.5*t),{color:C.err,dash:'5 5',width:1.2});
  a.curve(t=>-2*Math.exp(-0.5*t),{color:C.err,dash:'5 5',width:1.2});
  a.curve(t=>2*Math.exp(-0.5*t)*Math.cos(2*Math.PI*t),{color:C.in,n:1400});
  return a.svg();},
 cap:'Uma senoide amortecida, $\\operatorname{Re}\\{2e^{-0.5t}e^{j2\\pi t}\\}$, com $A=2$, $r=-0.5$ e $\\omega_0=2\\pi$ rad/s. A envoltória $\\pm2e^{-0.5t}$ está tracejada.'},

{t:'h3', text:'Uma soma de duas exponenciais'},
{t:'p', text:'Uma soma de duas exponenciais complexas de frequências diferentes pode ser escrita como uma exponencial vezes um cosseno. Ponha em evidência a exponencial na frequência média. O que sobra são duas exponenciais de frequências opostas, e a relação de Euler as transforma num cosseno:'},
{t:'eq', tex:'\\begin{aligned}e^{j\\phi}+e^{-j\\phi}&=(\\cos\\phi+j\\sin\\phi)+(\\cos\\phi-j\\sin\\phi)\\\\&=2\\cos\\phi.\\end{aligned}'},
{t:'ex', hd:'Exemplo 1.9', rows:[
 ['Dados','$x(t)=e^{j3t}+e^{j5t}$.'],
 ['Pedido','$x(t)$ como uma exponencial vezes um sinal real, e $|x(t)|$.'],
 ['Método','Ponha $e^{j4t}$ em evidência, porque $4=(3+5)/2$ é a frequência média. Depois use $e^{j\\phi}+e^{-j\\phi}=2\\cos\\phi$ e $|e^{j4t}|=1$.'],
 ['Solução','$$\\begin{aligned}x(t)&=e^{j3t}+e^{j5t}\\\\&=e^{j4t}\\bigl(e^{-jt}+e^{jt}\\bigr)\\\\&=e^{j4t}\\,\\underbrace{2\\cos t}_{e^{-jt}+e^{jt}},\\\\|x(t)|&=\\underbrace{\\bigl|e^{j4t}\\bigr|}_{1}\\,|2\\cos t|=2|\\cos t|.\\end{aligned}$$'],
 ['Verificação','Em $t=0$, os dois termos valem $1$, logo $x(0)=2$, e a fórmula dá $2e^{0}\\cos0=2$. Em $t=\\pi/2$, $x=e^{j3\\pi/2}+e^{j5\\pi/2}=-j+j=0$, e $2|\\cos(\\pi/2)|=0$.']
]},
{t:'p', text:'Os mesmos passos valem para quaisquer duas frequências $\\omega-d$ e $\\omega+d$: $e^{j(\\omega-d)t}+e^{j(\\omega+d)t}=2e^{j\\omega t}\\cos(dt)$, com $|x(t)|=2|\\cos(dt)|$. O módulo se repete a cada $\\pi/d$, então uma separação menor o faz variar mais devagar. Para $x(t)=e^{j2t}+e^{j8t}$, a média é $\\omega=5$ e a meia separação é $d=3$, logo $x(t)=2e^{j5t}\\cos3t$ e $|x(t)|=2|\\cos3t|$.'},
{t:'fig', svg:()=>{const a=ax({xr:[0,8],yr:[-2.4,2.6],xlabel:'t',ylabel:'x',w:700,h:180,xtarget:8,ytarget:4});
  a.curve(t=>2*Math.cos(t)*Math.cos(4*t),{color:C.in,width:1.5,opacity:.55,n:1600});
  a.curve(t=>2*Math.abs(Math.cos(t)),{color:C.out,n:1600});
  a.note(7.9,2.35,'|x(t)|=2|\\cos t|\\;\\text{forte},\\;\\operatorname{Re}\\{x(t)\\}\\;\\text{clara}',{anchor:'end',color:C.muted,fs:12,tex:true});
  return a.svg();},
 cap:'$x(t)=e^{j3t}+e^{j5t}$. O módulo $2|\\cos t|$ se repete a cada $\\pi$. A parte real $2\\cos t\\cos4t$ oscila dentro dele.'},

{t:'h3', text:'Exponenciais complexas de tempo discreto'},
{t:'eqbox', cap:'Definição e forma de potência', tex:['x[n]=C\\,e^{\\beta n},\\qquad C,\\beta\\in\\mathbb{C}',
  '\\alpha=e^{\\beta}\\quad\\Longrightarrow\\quad x[n]=Ce^{\\beta n}=C\\bigl(e^{\\beta}\\bigr)^{n}=C\\alpha^{n}'],
 after:'Use a forma de potência em tempo discreto, porque as soluções das equações de diferenças têm essa forma.'},
{t:'p', text:'Para $C$ e $\\alpha$ reais: se $0<\\alpha<1$, a sequência diminui, e se $\\alpha>1$, ela aumenta. Por exemplo, $x[n]=\\alpha^{n}$ com $x[3]=8$ tem $\\alpha^{3}=8$, logo $\\alpha=2$ e a sequência $2^{n}$ cresce. Para $C=|C|e^{j\\theta}$ e $\\alpha=|\\alpha|e^{j\\omega_0}$ complexos, use as formas polares e a regra dos expoentes:'},
{t:'eq', tex:'\\begin{aligned}x[n]&=C\\alpha^n\\\\&=\\underbrace{|C|e^{j\\theta}}_{C}\\bigl(\\underbrace{|\\alpha|e^{j\\omega_0}}_{\\alpha}\\bigr)^n\\\\&=|C||\\alpha|^ne^{j(\\omega_0n+\\theta)}\\\\&=|C||\\alpha|^n\\cos(\\omega_0n+\\theta)+j|C||\\alpha|^n\\sin(\\omega_0n+\\theta).\\end{aligned}'},
{t:'p', text:'Leia o módulo $|\\alpha|$ como a envoltória. Se $|\\alpha|=1$, a oscilação é sustentada. Se $|\\alpha|>1$, ela cresce. Se $|\\alpha|<1$, ela decai. O ângulo $\\omega_0$ define só a oscilação, em radianos por amostra. Por exemplo, $x[n]=\\bigl(1.1e^{j\\pi/3}\\bigr)^{n}$ cresce porque $|\\alpha|=1.1>1$.'},
{t:'p', text:'Um $\\alpha$ real negativo é um caso particular com $\\omega_0=\\pi$. Para $x[n]=(-0.5)^{n}$, $n\\ge0$, as amostras são $1,-0.5,0.25,-0.125,\\dots$ A sequência decai porque $|\\alpha|=0.5<1$, e troca de sinal algébrico a cada passo.'},
{t:'figrow', n:3, items:[
 {svg:()=>{const a=tri3({xr:[0,10],yr:[-0.1,1.15],xlabel:'n'});
   a.stem(D(n=>Math.pow(0.5,n),0,10),{color:C.in,r:2.4}); return a.svg();},
  cap:'$0.5^{n}$ diminui.'},
 {svg:()=>{const a=tri3({xr:[0,10],yr:[-40,1100],xlabel:'n',pad:{l:40,r:12,t:12,b:24}});
   a.stem(D(n=>Math.pow(2,n),0,10),{color:C.h,r:2.4}); return a.svg();},
  cap:'$2^{n}$ aumenta.'},
 {svg:()=>{const a=tri3({xr:[-20,20],yr:[-2.6,2.6],xlabel:'n'});
   a.stem(D(n=>Math.pow(0.95,n)*Math.cos(0.14*Math.PI*n),-20,20),{color:C.mid,r:1.8,width:1.1}); return a.svg();},
  cap:'$0.95^{n}\\cos(0.14\\pi n)$: com $|\\alpha|=0.95$, decai.'}
]},
{t:'box', kind:'warn', html:'<span class="t">A fronteira muda de lugar</span>Em tempo contínuo, a fronteira entre crescimento e decaimento é $\\operatorname{Re}\\{a\\}=0$, o eixo imaginário. Em tempo discreto, é $|\\alpha|=1$, a circunferência unitária. A correspondência entre elas é $\\alpha=e^{\\beta}$.'},

{t:'h3', text:'Frequências baixas e altas em tempo discreto'},
{t:'p', text:'Em tempo discreto, frequências que diferem de $2\\pi$ dão a mesma sequência. Separe o expoente com a regra dos expoentes:'},
{t:'eq', tex:'\\begin{aligned}e^{j(\\omega_0+2\\pi)n}&=e^{j\\omega_0n}\\,e^{j2\\pi n}\\\\&=e^{j\\omega_0n}\\cdot1\\\\&=e^{j\\omega_0n}.\\end{aligned}'},
{t:'p', text:'A segunda linha vale porque $e^{j2\\pi n}=\\cos(2\\pi n)+j\\sin(2\\pi n)=1$ para todo inteiro $n$. Assim, um intervalo de comprimento $2\\pi$ contém todas as sequências distintas. Perto de $\\omega_0=0$ ou $2\\pi$, as amostras variam devagar. Perto de $\\omega_0=\\pi$, variam o mais rápido possível. Em $\\omega_0=\\pi$,'},
{t:'eq', tex:'e^{j\\pi n}=\\cos(\\pi n)+j\\underbrace{\\sin(\\pi n)}_{0}=(-1)^{n}.'},
{t:'p', text:'Essa sequência troca de sinal algébrico a cada amostra. Nenhuma senoide de tempo discreto varia mais depressa. Por exemplo, $\\cos(11\\pi n/6)$ parece rápida, mas é lenta: $11\\pi/6=2\\pi-\\pi/6$, logo $\\cos(11\\pi n/6)=\\cos(2\\pi n-\\pi n/6)=\\cos(-\\pi n/6)=\\cos(\\pi n/6)$. Os dois últimos passos usam a periodicidade $2\\pi$ do cosseno e o fato de ele ser par.'},
{t:'figrow', n:3, items:[
 {svg:()=>{const a=tri3({xr:[-8,8],yr:[-1.3,1.3],xlabel:'n'});
   a.stem(D(n=>Math.cos(Math.PI*n/4),-8,8),{color:C.in,r:2.2,width:1.2}); return a.svg();},
  cap:'$\\omega_0=\\pi/4$: lenta.'},
 {svg:()=>{const a=tri3({xr:[-8,8],yr:[-1.3,1.3],xlabel:'n'});
   a.stem(D(n=>Math.cos(Math.PI*n),-8,8),{color:C.err,r:2.2,width:1.2}); return a.svg();},
  cap:'$\\omega_0=\\pi$: $(-1)^{n}$, a mais rápida.'},
 {svg:()=>{const a=tri3({xr:[-8,8],yr:[-1.3,1.3],xlabel:'n'});
   a.stem(D(n=>Math.cos(7*Math.PI*n/4),-8,8),{color:C.in,r:2.2,width:1.2}); return a.svg();},
  cap:'$\\omega_0=7\\pi/4=2\\pi-\\pi/4$: as mesmas amostras que $\\pi/4$.'}
]},

{t:'h3', text:'Quando uma exponencial de tempo discreto é periódica?'},
{t:'p', text:'Um período de tempo discreto deve ser inteiro. Aplique $x[n]=x[n+N]$ a $x[n]=Ce^{j\\omega_0 n}$ e resolva para esse inteiro. Como em tempo contínuo, divida por $Ce^{j\\omega_0n}$ e use a condição para $e^{j\\phi}=1$:'},
{t:'eq', tex:'\\begin{aligned}x[n+N]&=x[n]\\\\Ce^{j\\omega_0(n+N)}&=Ce^{j\\omega_0n}\\\\e^{j\\omega_0N}&=1\\\\\\omega_0N&=2\\pi k,\\qquad k\\in\\mathbb{Z}\\\\N&=\\frac{2\\pi k}{\\omega_0}.\\end{aligned}'},
{t:'eqbox', cap:'Condição de periodicidade', big:true, tex:'\\frac{\\omega_0}{2\\pi}=\\frac{k}{N}\\in\\mathbb{Q}',
 after:'$N$ deve ser inteiro, e $k$ também. Isso só é possível quando $\\omega_0/2\\pi$ é racional. Se a razão for irracional, nenhum inteiro $N$ satisfaz a condição de periodicidade, e a sequência é aperiódica.'},
{t:'p', text:'Por exemplo, $x[n]=e^{j2n}$ tem $\\omega_0/2\\pi=2/2\\pi=1/\\pi$, que é irracional. Não existe período inteiro, logo a sequência é aperiódica. Os valores $N=\\pi$ e $N=2\\pi$ não são períodos, porque um período deve ser inteiro. Do mesmo modo, $\\cos(n/4)$ tem $\\omega_0/2\\pi=1/(8\\pi)$ e é aperiódica.'},
{t:'table', cap:'Comparação entre exponenciais complexas de tempo contínuo e de tempo discreto.', head:['','Tempo contínuo, $e^{j\\omega_0t}$','Tempo discreto, $e^{j\\omega_0n}$'], rows:[
 ['Periódica?','Para todo $\\omega_0\\neq0$','Só se $\\omega_0/2\\pi$ for racional'],
 ['Frequências distintas','Cada $\\omega_0$ dá um sinal diferente','$\\omega_0$ e $\\omega_0+2\\pi$ dão a mesma sequência']
]},
{t:'ex', hd:'Exemplo 1.10', rows:[
 ['Dados','$x[n]=e^{j(3\\pi/5)n}$.'],
 ['Pedido','O período fundamental $N_0$.'],
 ['Método','Use $N=2\\pi k/\\omega_0$ e tome o menor inteiro positivo $k$ que torna $N$ inteiro.'],
 ['Solução','Substitua a frequência antes de escolher $k$: $$\\begin{aligned}N&=\\frac{2\\pi k}{\\omega_0}\\\\&=\\frac{2\\pi k}{3\\pi/5}\\\\&=\\frac{10}{3}k.\\end{aligned}$$ $k=1$ dá $10/3$ e $k=2$ dá $20/3$, e nenhum dos dois é inteiro. O menor inteiro positivo $k$ que dá um $N$ inteiro é $k=3$, logo $N_0=10$.'],
 ['Verificação','$\\omega_0N_0=\\dfrac{3\\pi}{5}\\times10=6\\pi=2\\pi\\times3$. Portanto, a fase avança três voltas completas em dez amostras.']
]},
{t:'figrow', items:[
 {svg:()=>{const a=two({xr:[-20,20],yr:[-1.3,1.45],xlabel:'n',ylabel:'\\operatorname{Re}\\{x[n]\\}',h:140,pad:{l:52,r:16,t:14,b:28}});
   a.stem(D(n=>Math.cos(3*Math.PI*n/5),-20,20),{color:C.in,r:2.4,width:1.2});
   a.span(-20,-10,1.2,'N_0=10',{color:C.err,tex:true}); return a.svg();},
  cap:'$\\operatorname{Re}\\{e^{j3\\pi n/5}\\}$ se repete a cada 10 amostras.'},
 {svg:()=>{const a=two({xr:[-20,20],yr:[-1.3,1.45],xlabel:'n',ylabel:'x[n]',h:140});
   a.stem(D(n=>Math.cos(n),-20,20),{color:C.err,r:2.4,width:1.2}); return a.svg();},
  cap:'$\\cos(n)$ tem $\\omega_0=1$, logo $\\omega_0/2\\pi=1/(2\\pi)$ é irracional. As amostras nunca se repetem exatamente. Parece periódica, mas não é.'}
]},

{t:'h3', text:'Uma senoide amostrada tem período próprio'},
{t:'p', text:'Uma sequência pode tirar seus valores de uma curva periódica e ainda assim ter um período diferente do da curva.'},
{t:'ex', hd:'Exemplo 1.11', rows:[
 ['Dados','$x[n]=\\cos(6\\pi n/17)$, os valores da curva $\\cos(6\\pi t/17)$ em $t$ inteiro.'],
 ['Pedido','O período $T_0$ da curva, o período fundamental $N_0$ da sequência e a frequência fundamental da sequência.'],
 ['Método','A curva tem $T_0=2\\pi/\\omega_0$. A sequência exige o menor inteiro $N=2\\pi k/\\omega_0$.'],
 ['Solução','Com $\\omega_0=6\\pi/17$: $$\\begin{aligned}T_0&=\\frac{2\\pi}{6\\pi/17}=\\frac{17}{3}\\approx5.67,\\\\N&=\\frac{2\\pi k}{6\\pi/17}=\\frac{17}{3}k.\\end{aligned}$$ $k=1$ e $k=2$ dão $17/3$ e $34/3$, que não são inteiros. $k=3$ dá $N_0=17=3T_0$. A frequência fundamental da sequência é $$\\frac{2\\pi}{N_0}=\\frac{2\\pi}{17}=\\frac{\\omega_0}{3}.$$'],
 ['Verificação','Um período da sequência contém 3 ciclos da curva: $\\omega_0N_0=\\tfrac{6\\pi}{17}\\cdot17=6\\pi=3\\cdot2\\pi$. Logo a frequência fundamental é $\\omega_0/3$, não $\\omega_0$.']
]},
{t:'fig', svg:()=>{const w=6*Math.PI/17;
  const a=ax({xr:[-1,35],yr:[-1.4,1.9],xlabel:'n',ylabel:'x[n]',w:700,h:190,xtarget:8,ytarget:3});
  a.curve(t=>Math.cos(w*t),{color:C.muted,width:1.3,dash:'5 5',n:1400});
  a.stem(D(n=>Math.cos(w*n),0,35),{color:C.in,r:2.8,width:1.3});
  a.span(17,17+17/3,1.3,'T_0=17/3',{color:C.muted,tex:true});
  a.vline(17,{color:C.coral,opacity:.9,width:1.4,dash:'6 4'}); a.point(17,1,{color:C.coral});
  a.span(17,34,1.72,'N_0=17',{color:C.coral,tex:true});
  return a.svg();},
 cap:'A curva tracejada $\\cos(6\\pi t/17)$ se repete a cada $17/3$, mas nenhuma amostra cai no fim do seu primeiro ou segundo ciclo. Depois de três ciclos, em $n=17$, uma amostra volta a cair no início de um ciclo. As chaves marcam um ciclo da curva e um período da sequência, ambos a partir de $n=17$.'},
{t:'p', text:'Um segundo caso: $x[n]=\\cos(4\\pi n/9)$ tem $N=2\\pi k/(4\\pi/9)=9k/2$. O menor inteiro aparece em $k=2$, logo $N_0=9$.'},

{t:'h3', text:'Exponenciais harmonicamente relacionadas'},
{t:'p', text:'O Capítulo 4 constrói um sinal periódico como uma soma ponderada de exponenciais que compartilham seu período. Essa família tem um nome. Em tempo contínuo, com $\\omega_0=2\\pi/T_0$,'},
{t:'eqbox', cap:'Família harmônica de tempo contínuo', tex:'\\phi_k(t)=e^{jk\\omega_0t},\\qquad\\omega_0=\\frac{2\\pi}{T_0},\\quad k=0,\\pm1,\\pm2,\\dots',
 after:'Para $k\\neq0$, $\\phi_k$ tem período fundamental $T_0/|k|$. Ela faz $|k|$ ciclos completos em $T_0$, então todo membro se repete após $T_0$. As frequências $k\\omega_0$ são todas distintas, então todos os membros são diferentes.'},
{t:'p', text:'Para verificar que $T_0$ é período de todo membro, desloque por $T_0$ e use $\\omega_0T_0=2\\pi$: $\\phi_k(t+T_0)=e^{jk\\omega_0t}\\,e^{jk\\omega_0T_0}=\\phi_k(t)\\,e^{j2\\pi k}=\\phi_k(t)$.'},
{t:'fig', svg:()=>{const a=ax({xr:[0,2],yr:[-1.35,1.75],xlabel:'t',ylabel:'\\operatorname{Re}\\{\\phi_k(t)\\}',w:700,h:190,pad:{l:60,r:20,t:16,b:30},xtarget:5,ytarget:3});
  [[1,C.in,'9 6'],[2,C.h],[3,C.out]].forEach(([k,col,dash])=>a.curve(t=>Math.cos(2*Math.PI*k*t),{color:col,dash,n:1200}));
  a.vline(1,{color:C.coral,opacity:.7}); a.span(0,1,1.45,'T_0=1',{color:C.coral,tex:true});
  a.note(1.5,1.45,'k=1',{anchor:'end',color:C.in,fs:12,tex:true}); a.note(1.72,1.45,'k=2',{anchor:'end',color:C.h,fs:12,tex:true}); a.note(1.94,1.45,'k=3',{anchor:'end',color:C.out,fs:12,tex:true});
  return a.svg();},
 cap:'As harmônicas $k=1$ (tracejado), $k=2$ e $k=3$ com $T_0=1$. A $k$-ésima faz $k$ ciclos completos em $T_0$, então todas recomeçam juntas em $t=T_0$.'},
{t:'p', text:'Em tempo discreto, a família de período $N$ usa as frequências $k\\,2\\pi/N$. Somar $N$ ao índice soma $2\\pi$ à frequência, o que não muda nada:'},
{t:'eq', tex:'\\begin{aligned}\\phi_k[n]&=e^{jk(2\\pi/N)n},\\\\\\phi_{k+N}[n]&=e^{jk(2\\pi/N)n}\\,e^{jN(2\\pi/N)n}=\\phi_k[n]\\,\\underbrace{e^{j2\\pi n}}_{1}=\\phi_k[n].\\end{aligned}'},
{t:'p', text:'Assim, só $N$ membros são diferentes, por exemplo $k=0,1,\\dots,N-1$. Com $N=6$, $\\phi_{-1}[n]=\\phi_{-1+6}[n]=\\phi_5[n]$.'},

{t:'page'},
{t:'h3', text:'Somas geométricas'},
{t:'p', text:'Somas de exponenciais de tempo discreto são somas geométricas. Cada termo é o anterior vezes a razão $\\alpha$. Para somar $N$ termos, escreva a soma, multiplique-a por $\\alpha$ e subtraia:'},
{t:'eq', tex:'\\begin{aligned}S_N&=1+\\alpha+\\alpha^{2}+\\dots+\\alpha^{N-1}\\\\\\alpha S_N&=\\alpha+\\alpha^{2}+\\dots+\\alpha^{N-1}+\\alpha^{N}\\\\S_N-\\alpha S_N&=1-\\alpha^{N}\\\\(1-\\alpha)S_N&=1-\\alpha^{N}\\\\S_N&=\\frac{1-\\alpha^{N}}{1-\\alpha},\\qquad\\alpha\\neq1.\\end{aligned}'},
{t:'p', text:'A subtração cancela todos os termos do meio. O último passo divide por $1-\\alpha$, o que só é permitido para $\\alpha\\neq1$. Para $\\alpha=1$, todo termo vale 1, logo $S_N=N$.'},
{t:'eqbox', cap:'Somas geométricas', tex:['\\sum_{n=0}^{N-1}\\alpha^{n}=\\begin{cases}\\dfrac{1-\\alpha^{N}}{1-\\alpha},&\\alpha\\neq1\\\\[6pt]N,&\\alpha=1\\end{cases}',
  '\\sum_{n=0}^{\\infty}\\alpha^{n}=\\frac{1}{1-\\alpha},\\qquad|\\alpha|<1'],
 after:'Para $|\\alpha|<1$, $|\\alpha^{N}|=|\\alpha|^{N}\\to0$, então a soma finita tende a $1/(1-\\alpha)$. Para $|\\alpha|\\ge1$, os termos não tendem a zero, e a soma infinita não converge.'},
{t:'p', text:'Por exemplo, com $\\alpha=1/3$ a razão satisfaz $|1/3|<1$, logo $\\sum_{n=0}^{\\infty}(1/3)^{n}=1/(1-1/3)=1/(2/3)=3/2$.'},
{t:'figrow', items:[
 {svg:()=>{const al=0.5, S=N=>(1-Math.pow(al,N))/(1-al);
   const a=two({xr:[-0.5,10.5],yr:[-0.1,2.5],xlabel:'N',ylabel:'S_N',xtarget:6,ytarget:3});
   a.hline(2,{color:C.coral,dash:'6 5',opacity:.9}); a.stem(D(S,0,10),{color:C.in,r:2.8,showZero:true});
   a.note(10.3,2.25,'1/(1-\\alpha)=2',{anchor:'end',color:C.coral,fs:12,tex:true}); return a.svg();},
  cap:'$\\alpha=0.5$: as somas parciais sobem em direção a $1/(1-0.5)=2$.'},
 {svg:()=>{const al=-0.5, S=N=>(1-Math.pow(al,N))/(1-al);
   const a=two({xr:[-0.5,10.5],yr:[-0.1,1.3],xlabel:'N',ylabel:'S_N',xtarget:6,ytarget:3});
   a.hline(2/3,{color:C.coral,dash:'6 5',opacity:.9}); a.stem(D(S,0,10),{color:C.in,r:2.8,showZero:true});
   a.note(10.3,1.12,'1/(1-\\alpha)=2/3',{anchor:'end',color:C.coral,fs:12,tex:true}); return a.svg();},
  cap:'$\\alpha=-0.5$: as somas parciais oscilam acima e abaixo de $1/(1+0.5)=2/3$.'}
]},

{t:'h3', text:'Soma de uma harmônica ao longo de um período'},
{t:'p', text:'A soma geométrica finita dá um resultado que o Capítulo 4 usa para obter os coeficientes da série de Fourier. Some uma harmônica de tempo discreto ao longo de um período. Seus termos formam uma soma geométrica de razão $\\alpha=e^{jk2\\pi/N}$:'},
{t:'eq', tex:'\\sum_{n=0}^{N-1}e^{jk(2\\pi/N)n}=\\sum_{n=0}^{N-1}\\alpha^{n},\\qquad\\alpha=e^{jk2\\pi/N}.'},
{t:'p', text:'Se $k$ não é múltiplo de $N$, então $k2\\pi/N$ não é um número inteiro de voltas, logo $\\alpha\\neq1$. Use a soma finita e observe que $\\alpha^{N}=e^{jk2\\pi}=1$:'},
{t:'eq', tex:'\\sum_{n=0}^{N-1}\\alpha^{n}=\\frac{1-\\alpha^{N}}{1-\\alpha}=\\frac{1-e^{jk2\\pi}}{1-\\alpha}=\\frac{1-1}{1-\\alpha}=0.'},
{t:'p', text:'Se $k$ é múltiplo de $N$, então $\\alpha=1$ e os $N$ termos valem 1, logo a soma é $N$.'},
{t:'eqbox', cap:'Uma harmônica ao longo de um período', big:true, tex:'\\sum_{n=0}^{N-1}e^{jk(2\\pi/N)n}=\\begin{cases}N,&k=0,\\pm N,\\pm2N,\\dots\\\\0,&\\text{caso contrário}\\end{cases}'},
{t:'p', text:'Por exemplo, com $N=4$ e $k=1$, os termos $e^{j\\pi n/2}$ para $n=0,1,2,3$ são $1,\\,j,\\,-1,\\,-j$, e somam $0$. Na circunferência unitária, os termos de uma harmônica com $k$ não múltiplo de $N$ ficam distribuídos de modo uniforme, então se equilibram em torno da origem.'},
{t:'figrow', items:[
 circleTerms(0,6,'$N=6$, $k=0$: os seis termos estão em $1$, e a soma é $6$.'),
 circleTerms(1,6,'$N=6$, $k=1$: os seis termos $e^{j\\pi n/3}$ ficam distribuídos de modo uniforme na circunferência, e a soma é $0$.')
]},

/* ---------- 1.7 ---------- */
{t:'h2', num:'1.7', text:'Um catálogo de sinais comuns'},
{t:'p', text:'Um pequeno conjunto de sinais com nome próprio aparece repetidas vezes nos capítulos seguintes. Esta seção os reúne com suas fórmulas. Ela não introduz nenhum resultado novo. Cada um é construído com as ideias deste capítulo.'},

{t:'h3', text:'Blocos básicos: degrau, rampa, sinal e exponencial'},
{t:'figrow', items:[
 {svg:()=>{const a=cat({xr:[-2,3],yr:[-0.3,1.4],xlabel:'t',ylabel:'u(t)',xstep:1}); a.curve(t=>t<0?0:1,{color:C.in,n:1000}); return a.svg();},
  cap:'Degrau unitário: $u(t)=1$ para $t>0$ e $u(t)=0$ para $t<0$.'},
 {svg:()=>{const a=cat({xr:[-2,3],yr:[-0.3,3.2],xlabel:'t',ylabel:'r(t)',xstep:1}); a.curve(t=>t<0?0:t,{color:C.in}); return a.svg();},
  cap:'Rampa unitária: $r(t)=t\\,u(t)$. Sua inclinação é $1$ para $t>0$, logo $\\d r/\\d t=u(t)$.'},
 {svg:()=>{const a=cat({xr:[-2,3],yr:[-1.4,1.4],xlabel:'t',ylabel:'\\operatorname{sgn}(t)',xstep:1}); a.curve(t=>t<0?-1:1,{color:C.in,n:1000}); return a.svg();},
  cap:'Função sinal: $\\operatorname{sgn}(t)=1$ para $t>0$ e $-1$ para $t<0$, logo $\\operatorname{sgn}(t)=2u(t)-1$ para $t\\neq0$.'},
 {svg:()=>{const a=cat({xr:[-1,4],yr:[-0.2,1.3],xlabel:'t',ylabel:'x(t)',xstep:1});
   a.curve(t=>t<0?0:Math.exp(-t),{color:C.in,n:1000}); a.curve(t=>t<0?0:Math.exp(-2*t),{color:C.mid,n:1000,dash:'6 4'});
   a.note(1.05,0.52,'e^{-t}u(t)',{tex:true,color:C.in,fs:12}); a.note(2.0,0.3,'e^{-2t}u(t)',{tex:true,color:C.mid,fs:12}); return a.svg();},
  cap:'Exponencial unilateral: $x(t)=e^{-at}u(t)$ com $a>0$. Sua energia é $1/(2a)$. Um $a$ maior decai mais depressa.'}
]},
{t:'p', text:'Muitos sinais são somas, deslocamentos e produtos dessas quatro formas. Uma tensão $V$ ligada em $t_0$ é $V\\,u(t-t_0)$. A rampa é a integral cumulativa do degrau, $r(t)=\\int_{-\\infty}^{t}u(\\tau)\\,\\d\\tau$. O degrau é a integral cumulativa de $\\delta(t)$. A função sinal confere as duas fórmulas: para $t>0$, $2u(t)-1=2-1=1$, e para $t<0$, $2u(t)-1=0-1=-1$.'},
{t:'p', text:'A energia da exponencial unilateral decorre da definição de $E_\\infty$. O sinal é nulo para $t<0$, então o limite inferior é $0$:'},
{t:'eq', tex:'\\begin{aligned}E_\\infty&=\\int_{0}^{\\infty}\\bigl(e^{-at}\\bigr)^{2}\\,\\d t=\\int_{0}^{\\infty}e^{-2at}\\,\\d t\\\\&=\\left[-\\frac{e^{-2at}}{2a}\\right]_{0}^{\\infty}=0-\\left(-\\frac{1}{2a}\\right)=\\frac{1}{2a},\\qquad a>0.\\end{aligned}'},

{t:'h3', text:'Pulsos: retângulo, triângulo, sinc e gaussiano'},
{t:'figrow', items:[
 {svg:()=>{const a=cat({xr:[-2,2],yr:[-0.3,1.3],xlabel:'t',ylabel:'\\operatorname{rect}(t)',xstep:1}); a.curve(rectP,{color:C.in,n:1000}); return a.svg();},
  cap:'Retângulo: $\\operatorname{rect}(t)=1$ para $|t|<\\tfrac12$ e $0$ para $|t|>\\tfrac12$. Energia $1$.'},
 {svg:()=>{const a=cat({xr:[-2,2],yr:[-0.3,1.3],xlabel:'t',ylabel:'\\operatorname{tri}(t)',xstep:1}); a.curve(triP,{color:C.in}); return a.svg();},
  cap:'Triângulo: $\\operatorname{tri}(t)=1-|t|$ para $|t|\\le1$ e $0$ caso contrário. Energia $2/3$.'},
 {svg:()=>{const a=cat({xr:[-5,5],yr:[-0.4,1.2],xlabel:'t',ylabel:'x(t)',xstep:1}); a.curve(sincP,{color:C.in,n:1000}); return a.svg();},
  cap:'$x(t)=\\operatorname{sinc}(\\pi t)$, com a sinc não normalizada $\\operatorname{sinc}(\\theta)=\\sin\\theta/\\theta$. Pico $1$ em $t=0$; zeros em $t=\\pm1,\\pm2,\\dots$'},
 {svg:()=>{const a=cat({xr:[-2,2],yr:[-0.3,1.3],xlabel:'t',ylabel:'x(t)',xstep:1}); a.curve(gaussP,{color:C.in}); return a.svg();},
  cap:'Gaussiano: $x(t)=e^{-\\pi t^{2}}$. É suave em todos os pontos e sua área é $1$.'}
]},
{t:'p', text:'Aqui a sinc não é normalizada: $\\operatorname{sinc}(\\theta)=\\sin\\theta/\\theta$, logo $\\operatorname{sinc}(\\pi t)=\\sin(\\pi t)/(\\pi t)$. Seus zeros estão onde $\\sin(\\pi t)=0$ com $t\\neq0$, isto é, nos inteiros não nulos. Em $t=0$, o limite $\\sin\\theta/\\theta\\to1$ dá o pico $1$.'},
{t:'p', text:'O retângulo tem energia $\\int_{-1/2}^{1/2}1^{2}\\,\\d t=1$. A energia do triângulo mostra como usar a simetria numa integral de energia. O integrando é par, então integre em $[0,1]$ e dobre. Depois substitua $s=1-t$, $\\d s=-\\d t$, que leva $t=0\\mapsto s=1$ e $t=1\\mapsto s=0$:'},
{t:'eq', tex:'\\begin{aligned}E_\\infty&=\\int_{-1}^{1}(1-|t|)^{2}\\,\\d t=2\\int_{0}^{1}(1-t)^{2}\\,\\d t\\\\&=2\\int_{1}^{0}s^{2}\\,(-\\d s)=2\\int_{0}^{1}s^{2}\\,\\d s=2\\left[\\frac{s^{3}}{3}\\right]_{0}^{1}=\\frac23.\\end{aligned}'},
{t:'p', text:'Um pulso pode moldar a intensidade de um tom: $p(t-t_0)\\cos(2\\pi\\cdot440\\,t)$. Os saltos do retângulo são ouvidos como cliques, enquanto o gaussiano começa e termina suavemente. Os pulsos voltam mais adiante. O triângulo é o retângulo convoluído consigo mesmo (Capítulo 3). O retângulo e a sinc formam um par de transformadas (Capítulo 5).'},

{t:'h3', text:'Formas de onda periódicas: senoidal, quadrada, triangular e dente de serra'},
{t:'figrow', items:[
 {svg:()=>{const a=cat({xr:[0,3],yr:[-1.4,1.4],xlabel:'t/T_0',ylabel:'x(t)/A',xstep:1}); a.curve(t=>Math.sin(2*Math.PI*t),{color:C.in,n:900}); return a.svg();},
  cap:'Senoidal: $x(t)=A\\sin(2\\pi t/T_0)$. Potência média $A^{2}/2$.'},
 {svg:()=>{const a=cat({xr:[0,3],yr:[-1.4,1.4],xlabel:'t/T_0',ylabel:'x(t)/A',xstep:1}); a.curve(t=>fr(t)<0.5?1:-1,{color:C.in,n:1800}); return a.svg();},
  cap:'Quadrada: $x(t)=A$ para $0\\le t<T_0/2$ e $-A$ para $T_0/2\\le t<T_0$. Potência média $A^{2}$.'},
 {svg:()=>{const a=cat({xr:[0,3],yr:[-1.4,1.4],xlabel:'t/T_0',ylabel:'x(t)/A',xstep:1}); a.curve(t=>1-4*Math.abs(fr(t+0.5)-0.5),{color:C.in,n:900}); return a.svg();},
  cap:'Triangular: $x(t)=A\\,(1-4|t|/T_0)$ para $|t|\\le T_0/2$. Potência média $A^{2}/3$.'},
 {svg:()=>{const a=cat({xr:[0,3],yr:[-1.4,1.4],xlabel:'t/T_0',ylabel:'x(t)/A',xstep:1}); a.curve(t=>2*fr(t)-1,{color:C.in,n:1800}); return a.svg();},
  cap:'Dente de serra: $x(t)=A\\,(2t/T_0-1)$ para $0\\le t<T_0$. Potência média $A^{2}/3$.'}
]},
{t:'p', text:'Para um sinal periódico, a média em todo o tempo é igual à média em um período, $P_\\infty=\\frac{1}{T_0}\\int_{0}^{T_0}|x(t)|^{2}\\,\\d t$, porque cada período acrescenta a mesma energia. A onda quadrada tem $|x(t)|^{2}=A^{2}$ em todo $t$, logo $P_\\infty=A^{2}$. Para a senoide, use $\\sin^{2}\\theta=\\tfrac12(1-\\cos2\\theta)$; a integral do termo em cosseno sobre períodos inteiros é zero:'},
{t:'eq', tex:'P_\\infty=\\frac{1}{T_0}\\int_{0}^{T_0}A^{2}\\sin^{2}\\Bigl(\\frac{2\\pi t}{T_0}\\Bigr)\\d t=\\frac{A^{2}}{T_0}\\int_{0}^{T_0}\\frac{1-\\cos(4\\pi t/T_0)}{2}\\,\\d t=\\frac{A^{2}}{T_0}\\cdot\\frac{T_0}{2}=\\frac{A^{2}}{2}.'},
{t:'p', text:'Para o dente de serra, substitua $s=2t/T_0-1$, $\\d t=\\tfrac{T_0}{2}\\d s$, que leva $t=0\\mapsto s=-1$ e $t=T_0\\mapsto s=1$:'},
{t:'eq', tex:'\\begin{aligned}P_\\infty&=\\frac{1}{T_0}\\int_{0}^{T_0}A^{2}\\Bigl(\\frac{2t}{T_0}-1\\Bigr)^{2}\\d t=\\frac{A^{2}}{T_0}\\cdot\\frac{T_0}{2}\\int_{-1}^{1}s^{2}\\,\\d s\\\\&=\\frac{A^{2}}{2}\\left[\\frac{s^{3}}{3}\\right]_{-1}^{1}=\\frac{A^{2}}{2}\\cdot\\frac{2}{3}=\\frac{A^{2}}{3}.\\end{aligned}'},
{t:'p', text:'Para a onda triangular, tome a média no período $[-T_0/2,T_0/2]$. O integrando é par, então integre em $[0,T_0/2]$ e dobre. Depois substitua $s=1-4t/T_0$, $\\d t=-\\tfrac{T_0}{4}\\d s$, que leva $t=0\\mapsto s=1$ e $t=T_0/2\\mapsto s=-1$:'},
{t:'eq', tex:'\\begin{aligned}P_\\infty&=\\frac{2}{T_0}\\int_{0}^{T_0/2}A^{2}\\Bigl(1-\\frac{4t}{T_0}\\Bigr)^{2}\\d t=\\frac{2A^{2}}{T_0}\\int_{1}^{-1}s^{2}\\Bigl(-\\frac{T_0}{4}\\Bigr)\\d s\\\\&=\\frac{A^{2}}{2}\\int_{-1}^{1}s^{2}\\,\\d s=\\frac{A^{2}}{2}\\cdot\\frac23=\\frac{A^{2}}{3}.\\end{aligned}'},
{t:'p', text:'Tocadas com o mesmo período, $T_0=1/220$ s, as quatro têm a mesma altura musical. A forma muda apenas o timbre do som, que o Capítulo 4 explica com harmônicas. A triangular e o dente de serra têm a mesma potência média, $A^{2}/3$, e mesmo assim soam diferentes. A potência não determina a forma.'},

{t:'h3', text:'Sinais para o ouvido: chirp, batimentos, AM e FM'},
{t:'figrow', items:[
 {svg:()=>{const a=cat({xr:[0,6],yr:[-1.4,1.4],xlabel:'t\\;(\\text{s})',ylabel:'x(t)',xstep:1}); a.curve(t=>Math.cos(2*Math.PI*(0.3*t+0.25*t*t)),{color:C.in,n:1600}); return a.svg();},
  cap:'Chirp: $x(t)=\\cos\\bigl(2\\pi(f_0t+\\tfrac{k}{2}t^{2})\\bigr)$. Sua frequência $f_0+kt$ sobe com o tempo. Traçado com $f_0=0.3$ Hz, $k=0.5$ Hz/s.'},
 {svg:()=>{const a=cat({xr:[0,2],yr:[-2.4,2.4],xlabel:'t\\;(\\text{s})',ylabel:'x(t)',xstep:0.5});
   a.curve(t=>2*Math.cos(Math.PI*t),{color:C.muted,dash:'4 4'}); a.curve(t=>-2*Math.cos(Math.PI*t),{color:C.muted,dash:'4 4'});
   a.curve(t=>Math.cos(2*Math.PI*10*t)+Math.cos(2*Math.PI*11*t),{color:C.in,n:1600}); return a.svg();},
  cap:'Batimentos: $\\cos(2\\pi f_1t)+\\cos(2\\pi f_2t)$, traçado com $f_1=10$ Hz, $f_2=11$ Hz. A envoltória tracejada é $\\pm2\\cos(\\pi(f_1-f_2)t)$.'},
 {svg:()=>{const a=cat({xr:[0,2],yr:[-2.1,2.1],xlabel:'t\\;(\\text{s})',ylabel:'x(t)',xstep:0.5});
   const env=t=>1+0.8*Math.cos(2*Math.PI*t);
   a.curve(env,{color:C.muted,dash:'4 4'}); a.curve(t=>-env(t),{color:C.muted,dash:'4 4'});
   a.curve(t=>env(t)*Math.cos(2*Math.PI*12*t),{color:C.in,n:1600}); return a.svg();},
  cap:'AM: $x(t)=\\bigl(1+m\\cos(2\\pi f_mt)\\bigr)\\cos(2\\pi f_ct)$ com $0<m\\le1$. A envoltória tracejada é $\\pm\\bigl(1+m\\cos(2\\pi f_mt)\\bigr)$. Traçado com $f_c=12$ Hz, $f_m=1$ Hz, $m=0.8$.'},
 {svg:()=>{const a=cat({xr:[0,2],yr:[-1.4,1.4],xlabel:'t\\;(\\text{s})',ylabel:'x(t)',xstep:0.5}); a.curve(t=>Math.cos(2*Math.PI*10*t+5*Math.sin(2*Math.PI*t)),{color:C.in,n:1600}); return a.svg();},
  cap:'FM: $x(t)=\\cos\\bigl(2\\pi f_ct+\\beta\\sin(2\\pi f_mt)\\bigr)$. Traçado com $f_c=10$ Hz, $f_m=1$ Hz, $\\beta=5$.'}
]},
{t:'p', text:'Os batimentos vêm da identidade de soma em produto $\\cos\\theta_1+\\cos\\theta_2=2\\cos\\bigl(\\tfrac{\\theta_1-\\theta_2}{2}\\bigr)\\cos\\bigl(\\tfrac{\\theta_1+\\theta_2}{2}\\bigr)$. Com $\\theta_i=2\\pi f_it$, a semidiferença é $\\pi(f_1-f_2)t$ e a semissoma é $\\pi(f_1+f_2)t$:'},
{t:'eq', tex:'\\cos(2\\pi f_1t)+\\cos(2\\pi f_2t)=2\\cos\\bigl(\\pi(f_1-f_2)t\\bigr)\\cos\\bigl(\\pi(f_1+f_2)t\\bigr).'},
{t:'p', text:'O fator lento define a intensidade. A intensidade segue $|2\\cos(\\pi(f_1-f_2)t)|$, que tem período $1/|f_1-f_2|$, então atinge o máximo $|f_1-f_2|$ vezes por segundo. Duas cordas separadas por alguns hertz batem. Um músico gira a tarraxa até os batimentos ficarem mais lentos e pararem, o que significa $f_1=f_2$.'},
{t:'p', text:'A frequência de um sinal $\\cos\\phi(t)$ no instante $t$, em hertz, é $\\frac{1}{2\\pi}\\frac{\\d\\phi}{\\d t}$. Derive a fase do chirp e do FM:'},
{t:'eq', tex:'\\begin{aligned}\\text{chirp:}\\quad&\\frac{1}{2\\pi}\\frac{\\d}{\\d t}\\Bigl[2\\pi\\Bigl(f_0t+\\frac{k}{2}t^{2}\\Bigr)\\Bigr]=f_0+kt,\\\\\\text{FM:}\\quad&\\frac{1}{2\\pi}\\frac{\\d}{\\d t}\\bigl[2\\pi f_ct+\\beta\\sin(2\\pi f_mt)\\bigr]=f_c+\\beta f_m\\cos(2\\pi f_mt).\\end{aligned}'},
{t:'p', text:'No FM, a amplitude fica fixa e a frequência oscila em torno de $f_c$. Um chirp varre sua frequência, como faz o canto de um pássaro ou um pulso de radar. Os batimentos e o AM mantêm o tom e fazem variar sua intensidade.'},

{t:'h3', text:'Sinais aleatórios: ruído, um tom com ruído, um passeio aleatório e um sinal telegráfico'},
{t:'figrow', items:[
 {svg:()=>{const a=cat({xr:[0,40],yr:[-1.2,1.2],xlabel:'n',ylabel:'w[n]',xstep:10}); a.stem(D(hiss,0,40),{color:C.mid,r:2.2,width:1.1}); return a.svg();},
  cap:'Ruído branco $w[n]$: as amostras são independentes, com média zero e a mesma variância. Nenhuma amostra prevê a seguinte.'},
 {svg:()=>{const a=cat({xr:[0,3],yr:[-1.8,1.8],xlabel:'t\\;(\\text{s})',ylabel:'x(t)',xstep:1});
   a.curve(t=>Math.cos(2*Math.PI*t),{color:C.muted,dash:'4 4'});
   a.curve(t=>Math.cos(2*Math.PI*t)+0.35*hiss(Math.floor(60*t)),{color:C.in,n:1800}); return a.svg();},
  cap:'Sinal mais ruído: $x(t)=\\cos(2\\pi f_0t)+\\sigma\\,w(t)$. A curva tracejada é só o tom.'},
 {svg:()=>{const w=[0]; for(let i=1;i<=60;i++) w.push(w[i-1]+hiss(i+5000));
   const a=cat({xr:[0,60],yr:[-6,6],xlabel:'n',ylabel:'x[n]',xstep:20}); a.stem(w.map((v,n)=>[n,v]),{color:C.mid,r:1.8,width:1.1}); return a.svg();},
  cap:'Passeio aleatório: $x[n]=x[n-1]+w[n]$ com $x[0]=0$. Cada passo é aleatório, mas a soma se afasta muito de zero.'},
 {svg:()=>{const T=[]; let t=0,i=0; while(t<4){ const u=(hiss(9000+i++)+1)/2; t+=-Math.log(Math.max(u,1e-9))/2.5; T.push(t); }
   const tel=t0=>{let c=0; while(c<T.length&&T[c]<=t0) c++; return c%2?-1:1;};
   const a=cat({xr:[0,4],yr:[-1.5,1.5],xlabel:'t\\;(\\text{s})',ylabel:'x(t)',xstep:1}); a.curve(tel,{color:C.in,n:2000}); return a.svg();},
  cap:'Telegráfico aleatório: $x(t)$ vale $+1$ ou $-1$ e troca de sinal algébrico em instantes aleatórios. Só os instantes das trocas são aleatórios.'}
]},
{t:'p', text:'Um sinal aleatório tem uma regra de como é gerado, não uma fórmula para cada valor. Aplique a regra de novo e a forma de onda muda, mas seu comportamento médio não muda. Um sinal medido quase sempre contém algum ruído. Ouvido como som, o ruído branco é um chiado, o passeio aleatório é um ronco grave porque varia devagar, e o sinal telegráfico crepita.'},

/* ---------- 1.8 ---------- */
{t:'h2', num:'1.8', text:'Resumo'},
{t:'ol', items:[
 '$E_\\infty$ e $P_\\infty$ são limites. Energia finita impõe potência média nula. Potência média finita e não nula impõe energia infinita. Crescimento ilimitado não dá nenhum dos dois.',
 'Para construir $x(at-b)$, desloque primeiro por $b$, depois mude a escala por $a$. A outra ordem dá $x(at-ab)$.',
 '$T_0$ e $N_0$ são os menores períodos positivos, e $\\omega_0=2\\pi/T_0=2\\pi/N_0$. Uma soma de sinais periódicos tem como período o mínimo múltiplo comum dos períodos; em tempo contínuo, ele só existe se a razão entre os períodos for racional.',
 'Todo sinal se decompõe de um único modo numa parte par e numa parte ímpar: $\\Ev\\{x(t)\\}=\\tfrac12[x(t)+x(-t)]$ e $\\Od\\{x(t)\\}=\\tfrac12[x(t)-x(-t)]$. A parte ímpar vale $0$ em $t=0$, e a integral de um sinal ímpar em $[-a,a]$ é $0$.',
 '$\\delta[n]=u[n]-u[n-1]$ e $u[n]=\\sum_{k=-\\infty}^{n}\\delta[k]$: uma primeira diferença e uma soma cumulativa.',
 '$\\delta[n]$ é uma sequência comum. $\\delta(t)$ é uma distribuição, definida pelo peneiramento. Sua mudança de escala é $\\delta(at)=\\delta(t)/|a|$.',
 'Toda sequência é uma soma de impulsos ponderados e deslocados: $x[n]=\\sum_k x[k]\\,\\delta[n-k]$.',
 'O peneiramento, $\\int x(t)\\,\\delta(t-t_0)\\,\\d t=x(t_0)$, dá um <b>número</b>. A amostragem, $x(t)\\,\\delta(t-t_0)=x(t_0)\\,\\delta(t-t_0)$, dá um <b>sinal</b>.',
 'Em $e^{(r+j\\omega_0)t}$, $r$ define a envoltória $e^{rt}$: crescimento para $r>0$, decaimento para $r<0$. $\\omega_0$ define a oscilação. Em tempo discreto, $|\\alpha|$ define a envoltória, com a fronteira em $|\\alpha|=1$.',
 'Uma exponencial de tempo discreto $e^{j\\omega_0n}$ é periódica se e somente se $\\omega_0/2\\pi$ for racional. Uma de tempo contínuo com $\\omega_0\\neq0$ sempre é.',
 '$e^{j\\omega_0 n}$ e $e^{j(\\omega_0+2\\pi)n}$ são a mesma sequência, então as frequências de tempo discreto se repetem a cada $2\\pi$. A sequência mais rápida é $e^{j\\pi n}=(-1)^{n}$.',
 '$\\sum_{n=0}^{N-1}\\alpha^{n}=(1-\\alpha^{N})/(1-\\alpha)$ para $\\alpha\\neq1$, e uma harmônica somada ao longo de um período dá $N$ quando $k$ é múltiplo de $N$ e $0$ caso contrário.'
]},

{t:'h3', text:'Exercícios'},
{t:'q', n:'1.1', text:'Classifique $x(t)=e^{-3t}u(t)$ como sinal de energia, sinal de potência ou nenhum dos dois. Dê o valor da grandeza que for finita.', ans:'Sinal de energia, $E_\\infty=1/6$.'},
{t:'q', n:'1.2', text:'Para $x[n]$ não nulo somente em $-1\\le n\\le1$, com valores $1,2,1$, esboce $x[n+4]$ e $x[n-5]$ e dê o suporte de cada um.', ans:'Suportes $-5\\le n\\le-3$ e $4\\le n\\le6$.'},
{t:'q', n:'1.3', text:'Um sinal $x(t)$ é não nulo somente em $[-1,5]$. Em que intervalo $x(2t+3)$ é não nulo?', ans:'$[-2,1]$.'},
{t:'q', n:'1.4', text:'Determine o período fundamental de $x[n]=\\cos(4\\pi n/7)$, ou mostre que a sequência é aperiódica.', ans:'$N_0=7$.'},
{t:'q', n:'1.5', text:'Use a simetria para calcular $\\int_{-2}^{2}\\bigl(t^{3}+t\\cos t+1\\bigr)\\,\\d t$ sem integrar os dois primeiros termos.', ans:'$4$. Os dois primeiros termos são ímpares.'},
{t:'q', n:'1.6', text:'Calcule $\\int_{-\\infty}^{\\infty}(t^{2}+1)\\,\\delta(t-2)\\,\\d t$ e $\\sum_{n=-\\infty}^{\\infty}2^{-n}\\,\\delta[n-3]$.', ans:'5 e $1/8$.'},
{t:'q', n:'1.7', text:'Determine o período fundamental de $x(t)=\\cos(\\pi t/2)+\\sin(\\pi t/3)$.', ans:'$T_0=12$.'},
{t:'q', n:'1.8', text:'Escreva $x(t)=e^{jt}+e^{j7t}$ como uma exponencial vezes um cosseno, e dê $|x(t)|$.', ans:'$x(t)=2e^{j4t}\\cos3t$ e $|x(t)|=2|\\cos3t|$.'}
];
})();
