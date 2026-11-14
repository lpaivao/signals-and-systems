/* Course notes — Chapters 2 and 3 */
(function(){
const P=PLOT, C=P.COL;
const D=(f,a,b)=>{const o=[];for(let n=Math.ceil(a);n<=b;n++)o.push([n,f(n)]);return o;};
const ax=o=>P.Axes(Object.assign({w:700,h:200,pad:{l:44,r:20,t:16,b:30},xtarget:8,ytarget:3,xnameDrop:44},o));
/* a small plot for a row of two or three figures */
const sm=o=>ax(Object.assign({w:340,h:150,pad:{l:40,r:14,t:12,b:26},xtarget:4,ytarget:2,xnameDrop:40},o));
/* a group drawn faint, for the part of a figure that is context only */
const faint=(a,f)=>{ a.raw('<g opacity=".3">'); f(); a.raw('</g>'); };
/* the blocks helper draws right-pointing arrows only; other arrowheads are added here */
const heads=(svg,ds)=>svg.replace(/<\/svg>\s*$/, ds.map(d=>`<path d="${d}" fill="${C.ink}"/>`).join('')+'</svg>');

window.C23 = [
{t:'page'},

/* ================= CHAPTER 2 ================= */
{t:'h1', num:'CAPÍTULO 2', text:'Sistemas e suas propriedades'},
{t:'p', lead:true, text:'Um sistema transforma um sinal de entrada em um sinal de saída. Este capítulo descreve um sistema apenas por sua entrada e sua saída. Ele apresenta testes para seis propriedades: memória, invertibilidade, causalidade, estabilidade, invariância no tempo e linearidade. Para cada propriedade, mostra como demonstrá-la para toda entrada e como refutá-la com um contraexemplo.'},

{t:'h2', num:'2.1', text:'A abstração entrada–saída'},
{t:'p', text:'Um sistema é uma regra que transforma um sinal de entrada em um sinal de saída. A regra é determinística: a mesma entrada sempre dá a mesma saída.'},
{t:'p', text:'Escreva a regra como um operador, $y=S\\{x\\}$. O operador age sobre o sinal de entrada inteiro, não sobre um único valor dele. Assim, a saída em um instante pode depender de valores da entrada em outros instantes. Essa forma nos permite perguntar quais instantes da entrada afetam uma saída e como o sistema responde a um deslocamento no tempo.'},
{t:'fig', svg:()=>P.blocks({w:700,h:190,items:[
  {t:'arrow',x1:60,y1:60,x2:230,y2:60},{t:'box',x:230,y:34,w:170,h:52,label:'sistema de tempo contínuo',fs:13},
  {t:'arrow',x1:400,y1:60,x2:570,y2:60},
  {t:'text',x:140,y:48,label:'x(t)',tex:true,fs:15},{t:'text',x:490,y:48,label:'y(t)',tex:true,fs:15},
  {t:'arrow',x1:60,y1:140,x2:230,y2:140},{t:'box',x:230,y:114,w:170,h:52,label:'sistema de tempo discreto',fs:13},
  {t:'arrow',x1:400,y1:140,x2:570,y2:140},
  {t:'text',x:140,y:128,label:'x[n]',tex:true,fs:15},{t:'text',x:490,y:128,label:'y[n]',tex:true,fs:15}
]}), cap:'A mesma descrição por operador vale em tempo contínuo e em tempo discreto.'},
{t:'box', html:'<span class="t">Sistemas iguais</span>Dois sistemas são iguais quando dão a mesma saída para toda entrada. Não importa como são construídos. Seja $S_1$ um sistema que dobra sua entrada com um amplificador, e seja $S_2$ um sistema que soma sua entrada a ela mesma. Então $S_1\\{x\\}=2x$ e $S_2\\{x\\}=x+x=2x$ para toda entrada $x$, logo $S_1$ e $S_2$ são o mesmo sistema.'},

{t:'h3', text:'Uma equação, muitos sistemas'},
{t:'p', text:'Sistemas físicos diferentes podem ter a mesma equação de entrada–saída. Dois exemplos mostram isso.'},
{t:'p', text:'<b>Um circuito RC.</b> Uma fonte de tensão $v_s(t)$ alimenta um resistor $R$ em série com um capacitor $C$. A saída é a tensão no capacitor, $v_C(t)$. A lei das tensões de Kirchhoff ao longo da malha dá $v_s=R\\,i+v_C$, em que $i$ é a corrente da malha. A corrente no capacitor é $i=C\\,\\d v_C/\\d t$. Substitua-a:'},
{t:'eq', tex:'\\begin{aligned}v_s(t)&=R\\,i(t)+v_C(t)\\\\&=RC\\,\\frac{\\d v_C(t)}{\\d t}+v_C(t).\\end{aligned}'},
{t:'p', text:'Divida os dois lados por $RC$ e troque os lados:'},
{t:'eq', tex:'\\frac{\\d v_C(t)}{\\d t}+\\frac{1}{RC}\\,v_C(t)=\\frac{1}{RC}\\,v_s(t).'},
{t:'p', text:'<b>Um carro.</b> Uma força $f(t)$ empurra um carro de massa $m$. O atrito se opõe ao movimento com a força $\\rho\\,v(t)$, em que $v$ é a velocidade. A segunda lei de Newton dá $m\\,\\d v/\\d t=f-\\rho\\,v$. Passe o termo de atrito para a esquerda e divida por $m$:'},
{t:'eq', tex:'\\frac{\\d v(t)}{\\d t}+\\frac{\\rho}{m}\\,v(t)=\\frac{1}{m}\\,f(t).'},
{t:'eqbox', cap:'Uma só forma', tex:['\\frac{\\d y(t)}{\\d t}+a\\,y(t)=b\\,x(t)','y[n]+a\\,y[n-1]=b\\,x[n]'],
 after:'O circuito tem a primeira forma com $a=b=1/RC$. O carro a tem com $a=\\rho/m$ e $b=1/m$. A segunda linha é a forma de tempo discreto. Um único método de análise serve então para todo sistema da mesma forma; a Seção 3.5 o apresenta.'},
{t:'p', text:'Uma conta de poupança tem a forma de tempo discreto. Com juros de 1 % ao mês, o saldo é $y[n]=1.01\\,y[n-1]+x[n]$, em que $x[n]$ é o depósito no mês $n$. Passe $1.01\\,y[n-1]$ para a esquerda: $y[n]-1.01\\,y[n-1]=x[n]$. Logo $a=-1.01$ e $b=1$.'},
{t:'p', text:'Com constantes de tempo iguais, $\\tau=RC=m/\\rho$, o circuito e o carro respondem da mesma maneira. Ligue uma entrada constante em $t=0$, com o sistema em repouso. Nos dois sistemas, a saída dividida por seu valor final é $1-e^{-t/\\tau}$ para $t>0$. Para o circuito com $v_s(t)=1$ para $t>0$, substitua $v_C=1-e^{-t/\\tau}$ no lado esquerdo da equação:'},
{t:'eq', tex:'\\begin{aligned}\\frac{\\d}{\\d t}\\bigl(1-e^{-t/\\tau}\\bigr)+\\frac{1}{\\tau}\\bigl(1-e^{-t/\\tau}\\bigr)&=\\frac{1}{\\tau}\\,e^{-t/\\tau}+\\frac{1}{\\tau}-\\frac{1}{\\tau}\\,e^{-t/\\tau}\\\\&=\\frac{1}{\\tau}=\\frac{1}{RC}\\,v_s(t).\\end{aligned}'},
{t:'p', text:'O lado esquerdo é igual ao lado direito, logo a curva resolve a equação. Ela também começa em $v_C(0)=1-1=0$, como deve acontecer com um sistema em repouso. A Seção 3.5 mostra como encontrar uma solução desse tipo.'},
{t:'fig', svg:()=>{const a=ax({xr:[-0.6,5.4],yr:[-0.15,1.35],xlabel:'t/\\tau',ylabel:'\\text{amplitude normalizada}',h:170,pad:{l:52,r:20,t:14,b:34},xstep:1,ytarget:3});
  a.curve(t=>t>=0?1:0,{color:C.in,dash:'9 6',n:900});
  a.curve(t=>t>=0?1-Math.exp(-t):0,{color:C.out});
  a.note(3.6,1.14,'entrada',{color:C.in,fs:13});
  a.note(1.4,0.5,'1-e^{-t/\\tau}',{tex:true,color:C.out,fs:14});
  return a.svg();},
 cap:'Uma entrada constante ligada com o sistema em repouso. A tensão no capacitor e a velocidade do carro seguem ambas $1-e^{-t/\\tau}$.'},
{t:'box', kind:'warn', html:'<span class="t">Um modelo tem limites</span>A lei de Ohm e o atrito linear são idealizações. Uma análise só vale enquanto os sinais ficam na faixa em que o modelo é preciso. Um amplificador só é linear até saturar. Um circuito que se aquece é apenas aproximadamente invariante no tempo.'},

{t:'h3', text:'Interconexão de sistemas'},
{t:'p', text:'Sistemas maiores são construídos pela interconexão de sistemas menores. Três interconexões aparecem repetidamente.'},
{t:'ul', items:[
 '<b>Série</b>, ou cascata: a saída de $S_1$ é a entrada de $S_2$.',
 '<b>Paralelo</b>: os dois sistemas recebem a mesma entrada, e suas saídas se somam.',
 '<b>Realimentação</b>: a saída de $S_1$ passa por $S_2$ e é somada à entrada de $S_1$.'
]},
{t:'fig', svg:()=>heads(P.blocks({w:900,h:190,items:[
  {t:'text',x:145,y:26,label:'série',fs:13,color:C.slate},
  {t:'arrow',x1:10,y1:100,x2:60,y2:100},{t:'box',x:60,y:78,w:70,h:44,label:'S_1',tex:true},
  {t:'arrow',x1:130,y1:100,x2:170,y2:100},{t:'box',x:170,y:78,w:70,h:44,label:'S_2',tex:true},
  {t:'arrow',x1:240,y1:100,x2:290,y2:100},
  {t:'text',x:34,y:86,label:'x',tex:true,fs:16},{t:'text',x:266,y:86,label:'y',tex:true,fs:16},
  {t:'text',x:455,y:26,label:'paralelo',fs:13,color:C.slate},
  {t:'line',d:'M318 100 H350 M350 65 V135'},
  {t:'arrow',x1:350,y1:65,x2:400,y2:65},{t:'box',x:400,y:43,w:70,h:44,label:'S_1',tex:true},
  {t:'arrow',x1:350,y1:135,x2:400,y2:135},{t:'box',x:400,y:113,w:70,h:44,label:'S_2',tex:true},
  {t:'line',d:'M470 65 H525 V86 M470 135 H525 V114'},{t:'sum',x:525,y:100},
  {t:'arrow',x1:539,y1:100,x2:595,y2:100},
  {t:'text',x:330,y:86,label:'x',tex:true,fs:16},{t:'text',x:572,y:86,label:'y',tex:true,fs:16},
  {t:'text',x:760,y:26,label:'realimentação',fs:13,color:C.slate},
  {t:'arrow',x1:622,y1:80,x2:656,y2:80},{t:'sum',x:670,y:80},
  {t:'arrow',x1:684,y1:80,x2:730,y2:80},{t:'box',x:730,y:58,w:70,h:44,label:'S_1',tex:true},
  {t:'arrow',x1:800,y1:80,x2:892,y2:80},
  {t:'line',d:'M855 80 V150 H814 M735 150 H670 V103'},{t:'box',x:735,y:128,w:70,h:44,label:'S_2',tex:true},
  {t:'text',x:638,y:66,label:'x',tex:true,fs:16},{t:'text',x:872,y:66,label:'y',tex:true,fs:16}
]}), ['M525,86 l-4.5,-9 h9 Z','M525,114 l-4.5,9 h9 Z','M805,150 l9,-4.5 v9 Z','M670,94 l-4.5,9 h9 Z'])+
  '', cap:'Interconexões em série, em paralelo e com realimentação de dois sistemas. O círculo soma os sinais que entram nele.'},
{t:'p', text:'Na interconexão com realimentação, seja $S_1$ um sistema que deixa passar sua entrada sem alteração, e seja $S_2$ um atraso de uma amostra. O sinal que entra em $S_1$ é então $x[n]+y[n-1]$, e $S_1$ o repassa:'},
{t:'eq', tex:'y[n]=x[n]+y[n-1].'},
{t:'p', text:'Esse sistema é o acumulador. A Seção 2.2 mostra que ele guarda na memória todas as entradas anteriores.'},
{t:'p', text:'A ordem de uma interconexão em série pode mudar o resultado. Elevar ao quadrado e depois dobrar dá $2x^{2}$. Dobrar e depois elevar ao quadrado dá $(2x)^{2}=4x^{2}$.'},
{t:'ex', hd:'Exemplo 2.1', rows:[
 ['Dados','$S_1$: $y[n]=x[n-1]$, seguido em série por $S_2$: $y[n]=2\\,x[n]$.'],
 ['Pedido','A regra da interconexão completa.'],
 ['Método','Dê um nome ao sinal entre os dois sistemas. Escreva a regra de cada sistema para ele e depois substitua uma regra na outra.'],
 ['Solução','Chame a saída de $S_1$ de $w[n]$. Então $w[n]=x[n-1]$. O sistema $S_2$ dobra sua própria entrada, que é $w[n]$: $$\\begin{aligned}y[n]&=2\\,w[n]\\\\&=2\\,x[n-1].\\end{aligned}$$ A interconexão atrasa a entrada em uma amostra e a dobra.'],
 ['Verificação','Tome $x[n]=\\delta[n]$. Então $w[n]=\\delta[n-1]$ e $y[n]=2\\,\\delta[n-1]$. A regra $y[n]=2\\,x[n-1]$ dá $2\\,\\delta[n-1]$ para a mesma entrada.']
]},

{t:'h2', num:'2.2', text:'As seis propriedades'},
{t:'p', text:'Cada propriedade é uma afirmação sobre toda entrada. Para demonstrar uma propriedade, dê um argumento que valha para toda entrada. Para refutá-la, dê uma entrada explícita para a qual ela falha. Um exemplo que funciona não pode demonstrar uma propriedade.'},

{t:'h3', text:'Memória'},
{t:'box', html:'<span class="t">Critério</span>Um sistema é <b>sem memória</b> se a saída no instante $t$, ou em $n$, depende apenas da entrada nesse mesmo instante.'},
{t:'table', cap:'Memória: conclusões para sistemas de exemplo.', head:['Sistema','Conclusão','Motivo'], rows:[
 ['$y(t)=\\bigl[2x(t)-x^{2}(t)\\bigr]^{2}$','sem memória','Só aparece $x(t)$. Não há termo $x(t+1)$ nem $x(t-2)$.'],
 ['$y[n]=x[n]$','sem memória','O sistema identidade.'],
 ['$y[n]=x[n-1]$','com memória','A saída em $n$ usa a amostra em $n-1$.'],
 ['$y(t)=x(t/2)$','com memória','Em $t=2$ a saída usa $x(1)$, uma entrada em outro instante.'],
 ['$y[n]=x[n]+y[n-1]$','com memória','Veja a dedução abaixo.']
]},
{t:'p', text:'O último sistema é o acumulador da Seção 2.1. Suponha repouso inicial: a saída é zero até a entrada começar. Depois substitua a relação de realimentação nela mesma, repetidamente:'},
{t:'eq', tex:'\\begin{aligned}y[n]&=x[n]+y[n-1]\\\\&=x[n]+x[n-1]+y[n-2]\\\\&=x[n]+x[n-1]+x[n-2]+y[n-3]\\\\&\\;\\;\\vdots\\\\&=x[n]+x[n-1]+x[n-2]+\\cdots\\\\&=\\sum_{k=0}^{\\infty}x[n-k].\\end{aligned}'},
{t:'p', text:'O resultado usa $x[n-k]$ para todo $k\\ge0$, logo a saída depende de todo o histórico da entrada. A realimentação da saída dá memória ao sistema. Para a entrada impulso $x[n]=\\delta[n]$, o termo $\\delta[n-k]$ vale 1 somente em $k=n$, e um tal $k\\ge0$ só existe para $n\\ge0$:'},
{t:'eq', tex:'y[n]=\\sum_{k=0}^{\\infty}\\delta[n-k]=\\begin{cases}1,&n\\ge0\\\\0,&n<0\\end{cases}\\;=\\;u[n].'},
{t:'p', text:'O impulso entra uma vez, e a realimentação o conserva. Assim, $y[3]=1$.'},
{t:'box', kind:'ok', html:'<span class="t">Exemplos de circuitos</span>Um resistor, $v(t)=R\\,i(t)$, é sem memória: a tensão em $t$ usa apenas a corrente em $t$. Um capacitor não é sem memória, porque $v(t)=\\frac{1}{C}\\int_{-\\infty}^{t}i(\\tau)\\,\\d\\tau$ usa todo o histórico da corrente.'},

{t:'h3', text:'Invertibilidade'},
{t:'box', html:'<span class="t">Critério</span>Um sistema é <b>invertível</b> se entradas distintas sempre produzem saídas distintas. A correspondência entre entradas e saídas deve ser injetora.'},
{t:'p', text:'Para demonstrar a invertibilidade, encontre uma fórmula que recupere toda entrada a partir de sua saída. Para refutá-la, encontre duas entradas distintas que deem a mesma saída.'},
{t:'ex', hd:'Exemplo 2.2', rows:[
 ['Dados','$y(t)=\\bigl[\\cos(t)+2\\bigr]x(t)$.'],
 ['Pedido','O sistema é invertível?'],
 ['Método','Resolva a regra do sistema para $x(t)$ e mostre que o divisor nunca é zero.'],
 ['Solução','Primeiro limite o ganho. Some 2 a cada parte da desigualdade do cosseno: $$\\begin{aligned}-1&\\le\\cos(t)\\le1\\\\1&\\le\\cos(t)+2\\le3.\\end{aligned}$$ O ganho nunca é zero. Agora divida a equação do sistema por ele: $$y(t)=\\bigl[\\cos(t)+2\\bigr]x(t)\\quad\\Longrightarrow\\quad x(t)=\\frac{y(t)}{\\cos(t)+2}.$$ Toda entrada é recuperada a partir de sua saída, logo o sistema é invertível.'],
 ['Verificação','Substitua a fórmula de volta: $\\bigl[\\cos t+2\\bigr]\\dfrac{y(t)}{\\cos t+2}=y(t)$. Com o ganho $\\cos(t)$ sozinho, o sistema perderia a entrada em cada zero do cosseno.']
]},
{t:'ex', hd:'Exemplo 2.3', rows:[
 ['Dados','$y(t)=x^{2}(t)$.'],
 ['Pedido','O sistema é invertível?'],
 ['Método','Procure duas entradas distintas que a elevação ao quadrado leva à mesma saída.'],
 ['Solução','Tome $x_1(t)=1$ e $x_2(t)=-1$ para todo $t$. Então $$\\begin{aligned}S\\{x_1\\}&=1^{2}=1,\\\\S\\{x_2\\}&=(-1)^{2}=1.\\end{aligned}$$ As entradas são diferentes, mas suas saídas são iguais. O sistema <b>não</b> é invertível.'],
 ['Verificação','Um contraexemplo basta. O sinal algébrico da entrada se perde e não pode ser recuperado apenas a partir de $y$.']
]},
{t:'box', kind:'err', html:'<span class="t">Não é uma fórmula de inversão</span>Escrever $x(t)=\\sqrt{y(t)}$ não inverte $y=x^{2}$. Isso conserva apenas uma das duas entradas possíveis. Uma fórmula de inversão deve devolver a entrada real, para toda entrada.'},

{t:'h3', text:'Sistemas inversos'},
{t:'p', text:'Um sistema invertível $S$ tem um <b>sistema inverso</b>. Colocado em série depois de $S$, o inverso devolve a entrada: sua saída $w$ é igual a $x$ para toda entrada $x$.'},
{t:'p', text:'O acumulador $y[n]=\\sum_{k=-\\infty}^{n}x[k]$ tem como inverso a primeira diferença $w[n]=y[n]-y[n-1]$. Para mostrar isso, separe o último termo da primeira soma. Todos os outros termos aparecem então nas duas somas e se cancelam:'},
{t:'eq', tex:'\\begin{aligned}w[n]&=y[n]-y[n-1]\\\\&=\\sum_{k=-\\infty}^{n}x[k]-\\sum_{k=-\\infty}^{n-1}x[k]\\\\&=\\Bigl(\\sum_{k=-\\infty}^{n-1}x[k]+x[n]\\Bigr)-\\sum_{k=-\\infty}^{n-1}x[k]\\\\&=x[n].\\end{aligned}'},
{t:'figrow', n:3, items:(()=>{
  const xs=[0,0,1,2,-1,1,0,0,0,0,0], ys=xs.map((_,i)=>xs.slice(0,i+1).reduce((p,q)=>p+q,0));
  const pl=(v,col,yl)=>()=>{const a=sm({xr:[-2.5,8.5],yr:[-1.6,3.6],xlabel:'n',ylabel:yl,w:230,h:160,pad:{l:40,r:12,t:12,b:24},xtarget:4,ystep:1});
    a.stem(v.map((y,j)=>[j-2,y]),{color:col,r:2.4,width:1.4}); return a.svg();};
  return [{svg:pl(xs,C.in,'x[n]'),cap:'A entrada $x[n]$.'},{svg:pl(ys,C.out,'y[n]'),cap:'A saída do acumulador, $y[n]$.'},
          {svg:pl(xs,C.mid,'w[n]'),cap:'A primeira diferença: $w[n]=x[n]$.'}];})()},
{t:'p', text:'Um codificador sem perdas deve ser invertível. O decodificador é seu sistema inverso e recupera a mensagem exatamente.'},
{t:'ex', hd:'Exemplo 2.4', rows:[
 ['Dados','$y(t)=3\\,x(t-2)$.'],
 ['Pedido','O sistema inverso.'],
 ['Método','O sistema atrasa a entrada em 2 e depois a multiplica por 3. Desfaça as duas operações na ordem inversa: divida por 3 e depois avance em 2.'],
 ['Solução','O inverso é $$w(t)=\\tfrac13\\,y(t+2).$$'],
 ['Verificação','Substitua a regra do sistema, calculada em $t+2$: $$\\begin{aligned}w(t)&=\\tfrac13\\,y(t+2)\\\\&=\\tfrac13\\cdot3\\,x\\bigl((t+2)-2\\bigr)\\\\&=x(t).\\end{aligned}$$ A cascata devolve a entrada. Os candidatos $\\tfrac13\\,y(t-2)$ e $3\\,y(t+2)$ devolveriam, em vez disso, $x(t-4)$ e $9\\,x(t)$.']
]},

{t:'h3', text:'Causalidade'},
{t:'box', html:'<span class="t">Critério</span>Um sistema é <b>causal</b> se a saída no instante $t$, ou em $n$, depende apenas de entradas em instantes até $t$: o presente e o passado.'},
{t:'table', cap:'Causalidade: conclusões para sistemas de exemplo.', head:['Sistema','Conclusão','Motivo'], rows:[
 ['$y[n]=x[n-1]$','causal','Usa apenas uma amostra passada.'],
 ['$y[n]=x[n]+x[n+1]$','não causal','$x[n+1]$ é uma amostra futura.'],
 ['$y(t)=\\int_{-\\infty}^{t}x(\\tau)\\,\\d\\tau$','causal','O limite superior é $t$, logo só contribui $\\tau\\le t$.'],
 ['$y[n]=x[-n]$','não causal','$y[-1]=x[-(-1)]=x[1]$. A saída em $n=-1$ precisa de uma entrada futura.'],
 ['$y(t)=x(2t)$','não causal','Em $t=1$ a saída usa $x(2)$, um valor futuro.'],
 ['$y(t)=x(t)\\cos(t+1)$','causal','Usa apenas $x(t)$. O fator $\\cos(t+1)$ é uma função conhecida de $t$, fixada de antemão. Não é uma entrada futura.']
]},
{t:'p', text:'Para $y(t)=x(2t)$ e $t<0$, a saída usa $2t<t$, que é o passado. Basta um instante de saída que precise do futuro para tornar um sistema não causal.'},
{t:'fig', svg:()=>{const a=ax({xr:[-5,5],xlabel:'\\text{tempo em relação ao instante da saída}',w:700,h:150,pad:{l:30,r:20,t:24,b:34},xtarget:11,ytarget:2,yticksOverride:[],yr:[-0.1,1.3]});
  a.rect(-5,0,0,1,{fill:'rgba(63,108,59,.13)'}); a.rect(0,0,5,1,{fill:'rgba(152,53,39,.12)'});
  a.vline(0,{color:C.err,dash:'0',width:1.4,opacity:1});
  a.note(-2.5,0.52,'disponível para um sistema causal',{anchor:'middle',color:C.out,fs:13});
  a.note(2.5,0.52,'proibido: o futuro',{anchor:'middle',color:C.err,fs:13});
  a.note(0,1.1,'agora',{anchor:'middle',color:C.err,fs:12}); return a.svg();},
 cap:'Um sistema causal pode usar o passado e o presente da entrada. Ele não pode usar o futuro.'},
{t:'p', text:'Um sistema que opera enquanto o sinal chega deve ser causal, porque os valores futuros da entrada ainda não estão disponíveis. Um programa que processa uma gravação armazenada pode usar amostras posteriores.'},

{t:'h3', text:'Estabilidade'},
{t:'p', text:'Um sinal é <b>limitado</b> se alguma constante finita $B$ satisfaz $|x(t)|\\le B$ para todo $t$.'},
{t:'box', html:'<span class="t">Critério</span>Um sistema é <b>estável no sentido BIBO</b> se toda entrada limitada produz uma saída limitada. BIBO é a sigla em inglês de <i>bounded input, bounded output</i>: entrada limitada, saída limitada.'},
{t:'box', kind:'warn', html:'<span class="t">Demonstração e contraexemplo</span>Para demonstrar a estabilidade, deduza um limitante da saída que valha para toda entrada limitada. Para refutá-la, encontre uma entrada limitada que produza uma saída ilimitada.'},
{t:'ex', hd:'Exemplo 2.5', rows:[
 ['Dados','$y(t)=2x^{2}(t-1)+x(3t)$.'],
 ['Pedido','O sistema é estável no sentido BIBO?'],
 ['Método','Suponha $|x(t)|\\le B$ para todo $t$ e limite $|y|$ com a desigualdade triangular: o módulo de uma soma é no máximo a soma dos módulos.'],
 ['Solução','Parta da regra do sistema, aplique a desigualdade triangular e depois use o limitante da entrada: $$\\begin{aligned}|y(t)|&=\\bigl|2x^{2}(t-1)+x(3t)\\bigr|\\\\&\\le\\bigl|2x^{2}(t-1)\\bigr|+|x(3t)|\\\\&=2|x(t-1)|^{2}+|x(3t)|\\\\&\\le2B^{2}+B<\\infty.\\end{aligned}$$ A saída tem o limitante finito $2B^{2}+B$, logo o sistema é estável.'],
 ['Verificação','Um deslocamento ou uma mudança de escala do eixo do tempo não altera o conjunto de valores que um sinal assume. Assim, $x(t-1)$ e $x(3t)$ são limitados pelo mesmo $B$.']
]},
{t:'ex', hd:'Exemplo 2.6', rows:[
 ['Dados','$y[n]=\\sum_{k=-\\infty}^{n}x[k]$, o acumulador.'],
 ['Pedido','O sistema é estável no sentido BIBO?'],
 ['Método','Procure uma entrada limitada com saída ilimitada.'],
 ['Solução','Tome $x[n]=u[n]$, logo $|x[n]|\\le1$. O fator $u[k]$ elimina todo $k<0$. Para $n\\ge0$, $$\\begin{aligned}y[n]&=\\sum_{k=-\\infty}^{n}u[k]\\\\&=\\sum_{k=0}^{n}1\\\\&=n+1\\longrightarrow\\infty.\\end{aligned}$$ A entrada é limitada e a saída não é. O sistema <b>não</b> é estável.'],
 ['Verificação','A entrada nunca passa de 1, e a saída ultrapassa qualquer limitante. Essa é exatamente a falha que a estabilidade BIBO exclui.']
]},
{t:'figrow', items:[
 {svg:()=>{const a=sm({xr:[-2,12],yr:[-0.3,1.4],xlabel:'n',ylabel:'x[n]'});
   a.stem(D(n=>n>=0?1:0,-2,12),{color:C.in,r:2.6}); a.hline(1,{color:C.in,dash:'2 5'}); return a.svg();},
  cap:'A entrada limitada $u[n]$.'},
 {svg:()=>{const a=sm({xr:[-2,12],yr:[-1,14],xlabel:'n',ylabel:'y[n]',ytarget:3});
   a.stem(D(n=>n>=0?n+1:0,-2,12),{color:C.err,r:2.6}); return a.svg();},
  cap:'A saída ilimitada $n+1$.'}
]},
{t:'box', kind:'warn', html:'<span class="t">Dois testes separados</span>Causalidade e estabilidade são testes separados. O acumulador é causal e não é estável. A reflexão no tempo $y[n]=x[-n]$ é estável e não é causal.'},

{t:'h3', text:'Invariância no tempo'},
{t:'box', html:'<span class="t">Critério</span>Se $x(t)$ produz $y(t)$, o sistema é <b>invariante no tempo</b> quando $x(t-t_0)$ produz $y(t-t_0)$, para todo deslocamento $t_0$.'},
{t:'p', text:'O teste compara dois sinais calculados.'},
{t:'ol', items:[
 '<b>Caminho 1.</b> Desloque a entrada e depois aplique o sistema: $y_2=S\\{x(t-t_0)\\}$.',
 '<b>Caminho 2.</b> Aplique o sistema e depois desloque a saída: $y_1(t-t_0)$.'
]},
{t:'p', text:'O sistema é invariante no tempo exatamente quando os dois coincidem, para toda entrada e todo $t_0$.'},
{t:'ex', hd:'Exemplo 2.7', rows:[
 ['Dados','$y(t)=\\sin\\bigl(x(t)\\bigr)$.'],
 ['Pedido','O sistema é invariante no tempo?'],
 ['Método','Calcule os dois caminhos do teste para uma entrada arbitrária $x_1$ e um deslocamento arbitrário $t_0$.'],
 ['Solução','O caminho 1 desloca a entrada e depois aplica o sistema: $$\\begin{aligned}x_2(t)&=x_1(t-t_0),\\\\y_2(t)&=\\sin\\bigl(x_2(t)\\bigr)=\\sin\\bigl(x_1(t-t_0)\\bigr).\\end{aligned}$$ O caminho 2 aplica o sistema e depois desloca sua saída: $$\\begin{aligned}y_1(t)&=\\sin\\bigl(x_1(t)\\bigr),\\\\y_1(t-t_0)&=\\sin\\bigl(x_1(t-t_0)\\bigr).\\end{aligned}$$ Logo $y_2(t)=y_1(t-t_0)$. O sistema é invariante no tempo.'],
 ['Verificação','Os dois caminhos dão a mesma expressão, e nenhum passo usou uma entrada especial ou um $t_0$ especial.']
]},
{t:'ex', hd:'Exemplo 2.8', rows:[
 ['Dados','$y[n]=n\\,x[n]$.'],
 ['Pedido','O sistema é invariante no tempo?'],
 ['Método','Procure um contraexemplo com uma entrada impulso e um deslocamento de uma amostra.'],
 ['Solução','Tome $x_1[n]=\\delta[n]$. O caminho 2 aplica o sistema e depois desloca: $$\\begin{aligned}y_1[n]&=n\\,\\delta[n]=0,\\\\y_1[n-1]&=0.\\end{aligned}$$ O caminho 1 desloca primeiro a entrada: $$\\begin{aligned}x_2[n]&=\\delta[n-1],\\\\y_2[n]&=n\\,\\delta[n-1]\\\\&=1\\cdot\\delta[n-1]=\\delta[n-1].\\end{aligned}$$ O passo $n\\,\\delta[n]=0$ vale porque $\\delta[n]$ é não nulo apenas em $n=0$, onde o fator $n$ é 0. O passo $n\\,\\delta[n-1]=\\delta[n-1]$ vale porque $\\delta[n-1]$ é não nulo apenas em $n=1$. Logo $y_2[n]\\neq y_1[n-1]$, e o sistema <b>não</b> é invariante no tempo.'],
 ['Verificação','As duas saídas diferem em $n=1$: o caminho 1 dá 1 nesse ponto, e o caminho 2 dá 0. O $n$ explícito na regra não se move com a entrada.']
]},
{t:'ex', hd:'Exemplo 2.9', rows:[
 ['Dados','$y(t)=x(2t)$.'],
 ['Pedido','O sistema é invariante no tempo?'],
 ['Método','Calcule os dois caminhos para uma entrada arbitrária. Depois torne a diferença visível com o pulso $x_1(t)=1$ para $|t|<2$, zero nos demais pontos, e o deslocamento $t_0=2$.'],
 ['Solução','O caminho 1 desloca a entrada e depois aplica o sistema. O sistema substitui $t$ por $2t$ em sua entrada $x_2$: $$\\begin{aligned}x_2(t)&=x_1(t-t_0),\\\\y_2(t)&=x_2(2t)=x_1(2t-t_0).\\end{aligned}$$ O caminho 2 aplica o sistema e depois desloca a saída: $$\\begin{aligned}y_1(t)&=x_1(2t),\\\\y_1(t-t_0)&=x_1\\bigl(2(t-t_0)\\bigr)=x_1(2t-2t_0).\\end{aligned}$$ Os dois deslocamentos diferem: $t_0$ contra $2t_0$. Para o pulso com $t_0=2$, $y_2(t)=1$ quando $|2t-2|<2$. Some 2 a cada lado de $-2<2t-2<2$ e divida por 2: $0<t<2$. Da mesma forma, $y_1(t-2)=1$ quando $|2t-4|<2$, isto é, $-2<2t-4<2$, logo $1<t<3$. Os dois pulsos diferem, logo o sistema <b>não</b> é invariante no tempo.'],
 ['Verificação','A saída sem deslocamento, $y_1(t)=x_1(2t)$, é o pulso $-1<t<1$. O caminho 1 o desloca de $t_0/2=1$, para $0<t<2$. O caminho 2 o desloca de $t_0=2$, para $1<t<3$.']
]},
{t:'fig', svg:()=>{const a=ax({xr:[-2.5,4.5],yr:[-0.3,1.5],xlabel:'t',ylabel:'\\text{amplitude}',h:170,pad:{l:50,r:20,t:14,b:32},xstep:1,ytarget:2});
  const p1=t=>(t>0&&t<2)?1:0, p2=t=>(t>1&&t<3)?1:0;
  a.area(p1,0,2,{color:'rgba(166,59,42,.12)'}); a.area(p2,1,3,{color:'rgba(74,122,70,.14)'});
  a.curve(p1,{color:C.err,n:1400}); a.curve(p2,{color:C.out,dash:'8 5',n:1400});
  a.note(-0.15,0.62,'y_2(t)',{anchor:'end',tex:true,color:C.err,fs:14});
  a.note(3.15,0.62,'y_1(t-2)',{anchor:'start',tex:true,color:C.out,fs:14});
  return a.svg();},
 cap:'Exemplo 2.9 com $t_0=2$. O caminho 1 dá o pulso em $0<t<2$; o caminho 2 dá o pulso tracejado em $1<t<3$.'},
{t:'box', kind:'ok', html:'<span class="t">Dois padrões que quebram a invariância no tempo</span>Uma variável de tempo explícita na regra, como o $n$ em $n\\,x[n]$ ou o $\\cos(t)$ em $x(t)\\cos(t)$, não se move com a entrada. Um argumento com mudança de escala ou refletido, como $x(2t)$ ou $x[-n]$, muda o tamanho ou o sentido de todo deslocamento. Em qualquer dos casos, aplique o teste dos dois caminhos.'},

{t:'h3', text:'Linearidade'},
{t:'eqbox', cap:'Critério: superposição', tex:'a\\,x_1+b\\,x_2\\;\\longrightarrow\\;a\\,y_1+b\\,y_2\\qquad\\text{para todos os complexos }a,b',
 after:'Aqui $x_1\\to y_1$ e $x_2\\to y_2$. A afirmação reúne duas condições. <b>Aditividade:</b> $x_1+x_2\\to y_1+y_2$. <b>Homogeneidade:</b> $a\\,x\\to a\\,y$ para todo complexo $a$.'},
{t:'ex', hd:'Exemplo 2.10', rows:[
 ['Dados','$y(t)=2\\pi\\,x(t)$.'],
 ['Pedido','O sistema é linear?'],
 ['Método','Aplique o sistema a uma soma ponderada e compare o resultado com a mesma soma ponderada das duas saídas.'],
 ['Solução','Seja $x_3=a\\,x_1+b\\,x_2$. Aplique o sistema e distribua a constante: $$\\begin{aligned}S\\{x_3\\}&=S\\{a\\,x_1+b\\,x_2\\}\\\\&=2\\pi(a\\,x_1+b\\,x_2)\\\\&=a(2\\pi x_1)+b(2\\pi x_2)\\\\&=a\\,y_1+b\\,y_2.\\end{aligned}$$ A superposição vale, logo o sistema é linear. Ele também é invariante no tempo, logo é LIT (linear e invariante no tempo).'],
 ['Verificação','A expressão final é $a\\,S\\{x_1\\}+b\\,S\\{x_2\\}$ para entradas arbitrárias e escalares complexos arbitrários.']
]},
{t:'ex', hd:'Exemplo 2.11', rows:[
 ['Dados','$y[n]=\\bigl(x[2n]\\bigr)^{2}$.'],
 ['Pedido','O sistema é linear?'],
 ['Método','Calcule os dois lados do teste de superposição e compare-os termo a termo.'],
 ['Solução','Seja $x_3[n]=a\\,x_1[n]+b\\,x_2[n]$. Combinar primeiro e depois aplicar o sistema dá $$\\begin{aligned}y_3[n]&=\\bigl(x_3[2n]\\bigr)^{2}\\\\&=\\bigl(a\\,x_1[2n]+b\\,x_2[2n]\\bigr)^{2}\\\\&=a^{2}x_1^{2}[2n]+2ab\\,x_1[2n]\\,x_2[2n]+b^{2}x_2^{2}[2n].\\end{aligned}$$ Aplicar primeiro o sistema e depois combinar dá $$a\\,y_1[n]+b\\,y_2[n]=a\\,x_1^{2}[2n]+b\\,x_2^{2}[2n].$$ A primeira expressão tem um termo cruzado, e suas potências de $a$ e $b$ são diferentes. O sistema <b>não</b> é linear.'],
 ['Verificação','Multiplicar a entrada por $a$ multiplica esta saída por $a^{2}$, logo a homogeneidade falha por si só.']
]},

{t:'h2', num:'2.3', text:'Classificação na prática'},
{t:'p', text:'Teste um sistema desconhecido em uma ordem fixa. A ordem coloca primeiro os testes que falham com mais frequência.'},
{t:'ol', items:[
 '<b>Invariância no tempo.</b> Procure um $t$ ou $n$ explícito, ou um argumento com mudança de escala ou refletido. Se encontrar um, aplique o teste dos dois caminhos.',
 '<b>Linearidade.</b> Teste com um escalar e uma soma. Quadrados, produtos, $\\sin(x)$, valores absolutos, saturação e constantes somadas costumam falhar.',
 '<b>Memória e causalidade.</b> Leia cada argumento da entrada. Um argumento diferente de $t$ ou $n$ dá memória. Um argumento posterior ao instante da saída torna o sistema não causal.',
 '<b>Estabilidade, depois invertibilidade.</b> Suponha $|x|\\le B$ e deduza um limitante finito para a saída, ou encontre uma entrada limitada com saída ilimitada. Depois encontre uma fórmula inversa, ou duas entradas distintas com a mesma saída.'
]},
{t:'box', kind:'ok', html:'<span class="t">Uma implicação geral</span><b>Sem memória implica causal</b>, porque um sistema sem memória usa apenas a entrada presente. A recíproca é falsa: $y[n]=x[n-1]$ é causal e tem memória. Um sistema causal não precisa ser estável, e um sistema linear não precisa ser invariante no tempo.'},
{t:'table', cap:'Seis propriedades de sete sistemas de exemplo.', head:['Sistema','Sem memória','Invertível','Causal','Estável','Inv. no tempo','Linear'], rows:[
 ['$y(t)=2\\pi x(t)$','sim','sim','sim','sim','sim','sim'],
 ['$y[n]=x[n-1]$','não','sim','sim','sim','sim','sim'],
 ['$y(t)=x^{2}(t)$','sim','não','sim','sim','sim','não'],
 ['$y[n]=n\\,x[n]$','sim','não','sim','não','não','sim'],
 ['$y[n]=\\sum_{k\\le n}x[k]$','não','sim','sim','não','sim','sim'],
 ['$y[n]=x[-n]$','não','sim','não','sim','não','sim'],
 ['$y[n]=(x[2n])^{2}$','não','não','não','sim','não','não']
]},
{t:'p', text:'Leia cada propriedade descendo pela sua coluna. Todo padrão de conclusões aparece, logo cada propriedade precisa de seu próprio teste.'},
{t:'p', text:'Sistemas do dia a dia têm as mesmas propriedades. Um circuito RC, $v_C(t)=5\\,(1-e^{-t/\\tau})$ para uma fonte ligada em 5 V, é causal e tem memória. Um pedal de distorção de guitarra, $y(t)=\\tanh\\bigl(2x(t)\\bigr)$, é sem memória e não é linear. Uma conta de poupança com 1 % ao mês, $y[n]=1.01\\,y[n-1]+x[n]$, é linear e invariante no tempo, mas um depósito de 100 por mês faz seu saldo crescer sem limite. Um eco digital, $y[n]=x[n]+0.6\\,x[n-8]$, é linear e invariante no tempo.'},

{t:'h2', num:'2.4', text:'Resumo'},
{t:'table', cap:'As seis propriedades de sistemas: a definição de cada uma e como refutá-la.', head:['Propriedade','Definição','Como refutá-la'], rows:[
 ['Sem memória','A saída em $t$ usa apenas a entrada no mesmo $t$.','Encontre uma saída que use a entrada em outro instante.'],
 ['Invertível','Entradas distintas dão saídas distintas.','Encontre duas entradas distintas com a mesma saída.'],
 ['Causal','A saída em $t$ usa apenas $x(\\tau)$ para $\\tau\\le t$.','Encontre uma saída que use uma entrada futura.'],
 ['Estável no sentido BIBO','Toda entrada limitada dá uma saída limitada.','Encontre uma entrada limitada com saída ilimitada.'],
 ['Invariante no tempo','$x(t-t_0)\\to y(t-t_0)$ para todo $t_0$.','Encontre uma entrada e um deslocamento em que os dois caminhos diferem.'],
 ['Linear','$a\\,x_1+b\\,x_2\\to a\\,y_1+b\\,y_2$ para todos os complexos $a$, $b$.','Encontre entradas e escalares em que a superposição falha.']
]},
{t:'box', kind:'ok', html:'<span class="t">O que o Capítulo 3 demonstra</span>Se um sistema é linear e invariante no tempo, sua resposta a <b>uma</b> entrada, o impulso unitário, determina sua resposta a <b>toda</b> entrada.'},

{t:'h3', text:'Exercícios'},
{t:'q', n:'2.1', text:'Classifique $y(t)=x(t)\\,u(t)$ quanto às seis propriedades.', ans:'Sem memória, não invertível, causal, estável, não invariante no tempo, linear.'},
{t:'q', n:'2.2', text:'Mostre que $y[n]=x[n]-x[n-1]$ é invertível para entradas que são zero para $n<0$, e dê o inverso.', ans:'$x[n]=\\sum_{k=0}^{n}y[k]$.'},
{t:'q', n:'2.3', text:'Dê um sistema que seja linear e causal, mas não estável, e outro que seja estável e invariante no tempo, mas não linear.'},
{t:'q', n:'2.4', text:'$y(t)=x(t/2)$ é invariante no tempo? Demonstre ou dê um contraexemplo.', ans:'Não. O caminho 1 dá $x(t/2-t_0)$ e o caminho 2 dá $x\\bigl((t-t_0)/2\\bigr)$.'},

{t:'page'},

/* ================= CHAPTER 3 ================= */
{t:'h1', num:'CAPÍTULO 3', text:'Sistemas lineares invariantes no tempo'},
{t:'p', lead:true, text:'Este capítulo desenvolve um modo direto de encontrar a saída de um sistema linear invariante no tempo (LIT). Sua resposta a um impulso unitário descreve o sistema completamente. A convolução usa então essa resposta para encontrar a saída para qualquer entrada. O capítulo termina com sistemas dados por equações de diferenças e equações diferenciais.'},

{t:'h2', num:'3.1', text:'Resposta ao impulso e a propriedade de representação'},
{t:'box', html:'<span class="t">Definição</span>A <b>resposta ao impulso</b> é a saída quando a entrada é um impulso unitário: $x[n]=\\delta[n]$ dá $y[n]=h[n]$. Em tempo contínuo, $x(t)=\\delta(t)$ dá $y(t)=h(t)$.'},
{t:'fig', svg:()=>{const a=ax({xr:[-4,9],yr:[-0.3,1.4],xlabel:'n',ylabel:'\\text{amplitude}',h:170,pad:{l:50,r:20,t:14,b:32},xtarget:13,ytarget:3});
  a.stem(D(n=>n===0?1:0,-4,0),{color:C.in}); a.stem(D(n=>Math.pow(0.8,n-1),1,9),{color:C.h});
  a.note(-2.4,0.3,'x[n]=\\delta[n]',{tex:true,anchor:'middle',color:C.in,fs:14});
  a.note(2.3,0.95,'y[n]=h[n]',{tex:true,color:C.h,fs:14});
  return a.svg();},
 cap:'A entrada é uma amostra unitária em $n=0$. Este sistema responde um passo depois, e sua resposta se extingue.'},
{t:'p', text:'Para um sistema geral, esse experimento dá um par entrada–saída e nada mais. Ele não determina a resposta a outra entrada.'},
{t:'p', text:'Para um sistema LIT, uma resposta ao impulso basta. A invariância no tempo dá a resposta a todo impulso deslocado: a entrada $\\delta[n-3]$ dá a saída $h[n-3]$. A linearidade dá então a resposta a toda soma ponderada de impulsos deslocados. O próximo resultado mostra que todo sinal de tempo discreto é uma soma desse tipo. Portanto, $h[n]$ determina a resposta a toda entrada.'},

{t:'h3', text:'Todo sinal é uma soma de impulsos'},
{t:'p', text:'Parta da propriedade de amostragem do Capítulo 1. O produto por um impulso deslocado conserva uma amostra, em $n=k$, com o peso $x[k]$:'},
{t:'eq', tex:'x[n]\\,\\delta[n-k]=x[k]\\,\\delta[n-k].'},
{t:'p', text:'Em seguida, a soma de todos os impulsos deslocados vale 1 em todo $n$: em $\\sum_k\\delta[n-k]$ só o termo $k=n$ é não nulo, e ele vale 1. Multiplique $x[n]$ por essa soma, leve $x[n]$ para dentro dela e aplique a propriedade de amostragem a cada termo:'},
{t:'eq', tex:'\\begin{aligned}x[n]&=x[n]\\underbrace{\\sum_{k=-\\infty}^{\\infty}\\delta[n-k]}_{=\\,1}\\\\&=\\sum_{k=-\\infty}^{\\infty}x[n]\\,\\delta[n-k]\\\\&=\\sum_{k=-\\infty}^{\\infty}x[k]\\,\\delta[n-k].\\end{aligned}'},
{t:'eqbox', cap:'Propriedade de representação', tex:'x[n]=\\sum_{k=-\\infty}^{\\infty}x[k]\\,\\delta[n-k]',
 after:'Toda sequência é uma soma de impulsos deslocados. O impulso em $n=k$ carrega o peso $x[k]$.'},
{t:'figrow', items:[
 {svg:()=>{const a=sm({xr:[-2,6],yr:[-0.3,2.6],xlabel:'n',ylabel:'x[n]',xtarget:8,ytarget:3});
   a.stem(D(n=>(n>=0&&n<=3)?[1,2,1,2][n]:0,-2,6),{color:C.in,r:2.6}); return a.svg();},
  cap:'A sequência $x[n]=\\{1,2,1,2\\}$ em $n=0,\\dots,3$.'},
 {svg:()=>{const a=sm({xr:[-2,6],yr:[-0.3,2.6],xlabel:'n',ylabel:'\\text{amplitude}',xtarget:8,ytarget:3});
   faint(a,()=>a.stem(D(n=>(n===0||n===2||n===3)?[1,2,1,2][n]:0,-2,6),{color:C.in,r:2.6}));
   a.stem([[1,2]],{color:C.mid,r:2.6}); a.note(1.2,2.35,'x[1]\\,\\delta[n-1]',{tex:true,color:C.mid,fs:13});
   return a.svg();},
  cap:'Um termo da soma: $x[1]\\,\\delta[n-1]=2\\,\\delta[n-1]$.'}
]},
{t:'p', text:'Leia um sinal nessa forma um índice de cada vez. Para $x[n]=3\\,\\delta[n+1]-\\delta[n-2]$, em $n=-1$ só o primeiro impulso é não nulo:'},
{t:'eq', tex:'\\begin{aligned}x[-1]&=3\\,\\delta[-1+1]-\\delta[-1-2]\\\\&=3\\,\\delta[0]-\\delta[-3]\\\\&=3\\cdot1-0=3.\\end{aligned}'},

{t:'h2', num:'3.2', text:'A soma de convolução'},
{t:'p', text:'O objetivo desta seção é obter a saída de um sistema LIT a partir de $h[n]$. Comece pela propriedade de representação e depois aplique o sistema aos dois lados.'},
{t:'eq', tex:'x[n]=\\sum_{k=-\\infty}^{\\infty}x[k]\\,\\delta[n-k]\\quad\\longrightarrow\\quad S\\quad\\longrightarrow\\quad y[n]=\\;?'},
{t:'ol', items:[
 '<b>Invariância no tempo.</b> Como $\\delta[n]\\to h[n]$, também $\\delta[n-k]\\to h[n-k]$.',
 '<b>Homogeneidade.</b> O número $x[k]$ não depende de $n$, logo $x[k]\\,\\delta[n-k]\\to x[k]\\,h[n-k]$.',
 '<b>Aditividade.</b> A resposta a uma soma é a soma das respostas.'
]},
{t:'p', text:'Escreva os três passos como uma única cadeia. Aplique o sistema à representação. Leve a soma para fora do sistema pela aditividade, leve cada peso para fora pela homogeneidade e substitua cada resposta ao impulso deslocado pela invariância no tempo:'},
{t:'eq', tex:'\\begin{aligned}y[n]&=S\\Bigl\\{\\sum_{k=-\\infty}^{\\infty}x[k]\\,\\delta[n-k]\\Bigr\\}\\\\&=\\sum_{k=-\\infty}^{\\infty}S\\bigl\\{x[k]\\,\\delta[n-k]\\bigr\\}&&\\text{(aditividade)}\\\\&=\\sum_{k=-\\infty}^{\\infty}x[k]\\,S\\bigl\\{\\delta[n-k]\\bigr\\}&&\\text{(homogeneidade)}\\\\&=\\sum_{k=-\\infty}^{\\infty}x[k]\\,h[n-k]&&\\text{(invariância no tempo).}\\end{aligned}'},
{t:'eqbox', cap:'Soma de convolução', big:true, tex:'y[n]=\\sum_{k=-\\infty}^{\\infty}x[k]\\,h[n-k]\\;=\\;x[n]*h[n]', after:'O símbolo $*$ denota a convolução.'},
{t:'box', kind:'err', html:'<span class="t">Verifique o sistema antes de usar a convolução</span>A convolução dá a saída do sistema somente quando o sistema é linear e invariante no tempo. A dedução usa a invariância no tempo para deslocar $h$, e a linearidade para multiplicar e somar as respostas. Para um sistema linear mas não invariante no tempo, o passo $\\delta[n-k]\\to h[n-k]$ falha, e $x*h$ não é sua saída.'},

{t:'h3', text:'Qualquer um dos sinais pode ser refletido'},
{t:'p', text:'Troque o índice da soma por $m=n-k$, logo $k=n-m$. Quando $k$ percorre todos os inteiros, $m$ também percorre todos os inteiros, apenas no sentido oposto. A soma tem os mesmos termos, logo seu valor não muda:'},
{t:'eq', tex:'\\begin{aligned}\\sum_{k=-\\infty}^{\\infty}x[k]\\,h[n-k]&=\\sum_{m=-\\infty}^{\\infty}x[n-m]\\,h[n-(n-m)]\\\\&=\\sum_{m=-\\infty}^{\\infty}h[m]\\,x[n-m]\\;=\\;h[n]*x[n].\\end{aligned}'},
{t:'p', text:'Portanto, a convolução é comutativa, e qualquer um dos fatores pode ser o refletido e deslocado. Escolha o sinal cujo suporte dá os limites mais simples. Por exemplo, tome $x[n]=\\{1,2,1,2\\}$ em $n=0,\\dots,3$ e $h[n]=\\{1,\\,0.6,\\,0.3\\}$ em $n=0,1,2$, e calcule as duas formas em $n=3$. Na primeira forma, $x[0]h[3]=0$, porque $h[3]=0$:'},
{t:'eq', tex:'\\begin{aligned}\\sum_{k}x[k]\\,h[3-k]&=x[1]h[2]+x[2]h[1]+x[3]h[0]\\\\&=2(0.3)+1(0.6)+2(1)=3.2,\\\\\\sum_{m}h[m]\\,x[3-m]&=h[0]x[3]+h[1]x[2]+h[2]x[1]\\\\&=1(2)+0.6(1)+0.3(2)=3.2.\\end{aligned}'},
{t:'p', text:'Os mesmos pares de amostras se encontram nas duas somas. A segunda forma também dá de imediato o efeito de um impulso deslocado. Se $h[n]=\\delta[n-2]$, só o termo $m=2$ sobrevive:'},
{t:'eq', tex:'x[n]*\\delta[n-2]=\\sum_{m=-\\infty}^{\\infty}\\delta[m-2]\\,x[n-m]=x[n-2].'},
{t:'p', text:'A convolução com um impulso deslocado desloca o sinal.'},

{t:'h3', text:'Refletir, deslocar, multiplicar, somar'},
{t:'ol', items:[
 '<b>Refletir.</b> Reflita $h[k]$ para obter $h[-k]$.',
 '<b>Deslocar.</b> Desloque-o de $n$ para obter $h[n-k]$.',
 '<b>Multiplicar e somar.</b> Forme $x[k]\\,h[n-k]$ e some em $k$.',
 'Repita para todo $n$.'
]},
{t:'p', text:'Em $h[n-k]$ a variável é $k$, e $n$ é fixo. A amostra $h[0]$ fica onde $n-k=0$, isto é, em $k=n$. Com $h=\\{1,\\,0.6,\\,0.3\\}$ e $n=3$, a amostra $0.3=h[2]$ fica onde $3-k=2$, isto é, em $k=1$.'},
{t:'box', kind:'err', html:'<span class="t">Não pule a reflexão</span>Sem a reflexão, a soma é $\\sum_k x[k]\\,h[k-n]$. Essa é a correlação cruzada de $x$ e $h$, não sua convolução. Um $h$ simétrico esconde esse erro, porque a reflexão não o altera. Use um exemplo assimétrico para conferir a construção.'},
{t:'figrow', n:3, items:[
 {svg:()=>{const h=k=>(k>=0&&k<=2)?[1,0.6,0.3][k]:0;
   const a=sm({xr:[-5,7],yr:[-0.2,1.25],xlabel:'k',w:230,h:120,pad:{l:32,r:12,t:12,b:24},xtarget:3});
   a.stem(D(h,-5,7),{color:C.h,r:2.4,width:1.4}); return a.svg();}, cap:'$h[k]$'},
 {svg:()=>{const h=k=>(k>=0&&k<=2)?[1,0.6,0.3][k]:0;
   const a=sm({xr:[-5,7],yr:[-0.2,1.25],xlabel:'k',w:230,h:120,pad:{l:32,r:12,t:12,b:24},xtarget:3});
   a.stem(D(k=>h(-k),-5,7),{color:C.mid,r:2.4,width:1.4}); return a.svg();}, cap:'Reflexão: $h[-k]$'},
 {svg:()=>{const h=k=>(k>=0&&k<=2)?[1,0.6,0.3][k]:0;
   const a=sm({xr:[-5,7],yr:[-0.2,1.25],xlabel:'k',w:230,h:120,pad:{l:32,r:12,t:12,b:24},xtarget:3});
   a.stem(D(k=>h(3-k),-5,7),{color:C.out,r:2.4,width:1.4}); a.vline(3,{color:C.err}); return a.svg();},
  cap:'Deslocamento: $h[3-k]$, com $h[0]$ em $k=3$'}
]},

{t:'ex', hd:'Exemplo 3.1', rows:[
 ['Dados','$x[n]=\\{1,2,1,2\\}$ em $n=0,1,2,3$, e $h[n]=\\{1,1\\}$ em $n=0,1$. Ambos são zero nos demais pontos.'],
 ['Pedido','$y[n]=x[n]*h[n]$.'],
 ['Método','Só quatro amostras de $x$ são não nulas, logo a soma de convolução tem quatro termos. Cada termo é uma cópia de $h$, atrasada até uma amostra de $x$ e multiplicada pelo valor dessa amostra.'],
 ['Solução','Parta da soma de convolução e conserve os termos $k=0,1,2,3$: $$\\begin{aligned}y[n]&=\\sum_{k=-\\infty}^{\\infty}x[k]\\,h[n-k]\\\\&=x[0]h[n]+x[1]h[n-1]+x[2]h[n-2]+x[3]h[n-3]\\\\&=h[n]+2h[n-1]+h[n-2]+2h[n-3].\\end{aligned}$$ Agora calcule em cada $n$. Como $h[m]=1$ apenas para $m=0$ e $m=1$, o fator $h[n-k]$ é não nulo somente quando $n-k=0$ ou $n-k=1$. Conserve apenas esses termos: $$\\begin{aligned}y[0]&=x[0]h[0]=1\\cdot1=1,\\\\y[1]&=x[0]h[1]+x[1]h[0]=1\\cdot1+2\\cdot1=3,\\\\y[2]&=x[1]h[1]+x[2]h[0]=2\\cdot1+1\\cdot1=3,\\\\y[3]&=x[2]h[1]+x[3]h[0]=1\\cdot1+2\\cdot1=3,\\\\y[4]&=x[3]h[1]=2\\cdot1=2.\\end{aligned}$$ Para $n<0$ e $n>4$ nenhum termo sobrevive, logo $y[n]=0$. O resultado é $y=\\{1,3,3,3,2\\}$ em $n=0,\\dots,4$.'],
 ['Verificação','O suporte deve ter $4+2-1=5$ amostras, de $0$ a $4$, e tem. As somas devem se multiplicar: $\\sum_n y[n]=1+3+3+3+2=12$, e $\\bigl(\\sum_n x[n]\\bigr)\\bigl(\\sum_n h[n]\\bigr)=6\\times2=12$. Além disso, $h=\\{1,1\\}$ é uma soma móvel de dois pontos, logo cada saída soma duas entradas vizinhas: $1$, $1+2$, $2+1$, $1+2$, $2$.']
]},
{t:'figrow', items:[
 {svg:()=>{const a=sm({xr:[-1,6],yr:[-0.3,2.4],xlabel:'n',ylabel:'x[n]'});
   a.stem(D(n=>(n>=0&&n<=3)?[1,2,1,2][n]:0,-1,6),{color:C.in,r:2.6}); return a.svg();}, cap:'$x[n]$'},
 {svg:()=>{const a=sm({xr:[-1,6],yr:[-0.3,3.7],xlabel:'n',ylabel:'y[n]',ytarget:3});
   a.stem(D(n=>(n>=0&&n<=4)?[1,3,3,3,2][n]:0,-1,6),{color:C.out,r:2.6}); return a.svg();}, cap:'$y[n]=x[n]*h[n]$'}
]},

{t:'ex', hd:'Exemplo 3.2', rows:[
 ['Dados','$x[n]=\\left(\\tfrac12\\right)^{n}u[n]$ e $h[n]=u[n]$.'],
 ['Pedido','$y[n]=x[n]*h[n]$.'],
 ['Método','Use os suportes para fixar os limites da soma. $u[k]$ conserva apenas $k\\ge0$, e $u[n-k]$ conserva apenas $k\\le n$. A sobreposição muda quando $n$ muda de sinal algébrico, logo trate $n<0$ e $n\\ge0$ separadamente.'],
 ['Solução','Substitua os dois sinais na soma de convolução: $$y[n]=\\sum_{k=-\\infty}^{\\infty}x[k]\\,h[n-k]=\\sum_{k=-\\infty}^{\\infty}\\left(\\tfrac12\\right)^{k}u[k]\\,u[n-k].$$ O fator $u[k]$ vale 1 apenas para $k\\ge0$. O fator $u[n-k]$ vale 1 apenas para $n-k\\ge0$, isto é, para $k\\le n$. Um termo sobrevive somente quando as duas condições valem.<br><b>Caso 1, $n<0$.</b> Nenhum $k$ satisfaz ao mesmo tempo $k\\ge0$ e $k\\le n<0$. Nenhum termo sobrevive, logo $y[n]=0$.<br><b>Caso 2, $n\\ge0$.</b> Os termos que sobrevivem são $0\\le k\\le n$, e nesse intervalo os dois degraus valem 1: $$y[n]=\\sum_{k=0}^{n}\\left(\\tfrac12\\right)^{k}.$$ Essa é uma soma geométrica finita com primeiro termo 1, razão $r=\\tfrac12$ e $n+1$ termos. Aplique a fórmula do quadro abaixo com $a=1$ e $m=0$: $$\\begin{aligned}y[n]&=\\frac{1-\\left(\\tfrac12\\right)^{n+1}}{1-\\tfrac12}\\\\&=\\frac{1-\\left(\\tfrac12\\right)^{n+1}}{\\tfrac12}\\\\&=2-2\\left(\\tfrac12\\right)^{n+1}\\\\&=2-\\left(\\tfrac12\\right)^{n}.\\end{aligned}$$ A última linha usa $2\\left(\\tfrac12\\right)^{n+1}=\\left(\\tfrac12\\right)^{n}$: o fator 2 cancela um fator $\\tfrac12$.<br>Juntando os casos, $y[n]=\\left(2-\\left(\\tfrac12\\right)^{n}\\right)u[n]$.'],
 ['Verificação','Em $n=0$ a fórmula dá $2-1=1$, e a substituição direta dá $x[0]h[0]=1\\cdot1=1$. Quando $n\\to\\infty$, $y[n]\\to2$, a soma total da entrada: $\\sum_{k\\ge0}\\left(\\tfrac12\\right)^{k}=1/(1-\\tfrac12)=2$. Isso é coerente com $h[n]=u[n]$, que forma a soma cumulativa de sua entrada.']
]},
{t:'box', html:'<span class="t">Soma geométrica</span>$\\displaystyle\\sum_{k=m}^{n}a\\,r^{k}=\\frac{a\\bigl(r^{m}-r^{n+1}\\bigr)}{1-r}$. A soma finita exige apenas $r\\neq1$. A condição $|r|<1$ só é necessária quando a soma vai até o infinito.'},
{t:'box', kind:'warn', html:'<span class="t">O acumulador</span>No Exemplo 3.2 a entrada tem soma finita, logo a saída permanece limitada. Mesmo assim, o acumulador $h[n]=u[n]$ não é estável no sentido BIBO: o Exemplo 2.6 lhe deu a entrada limitada $u[n]$ e obteve uma saída ilimitada.'},

{t:'h2', num:'3.3', text:'A integral de convolução'},
{t:'p', text:'A dedução em tempo contínuo tem o mesmo objetivo e usa os mesmos três passos LIT. Primeiro, a propriedade de peneiramento representa $x$ como um contínuo de impulsos ponderados:'},
{t:'eq', tex:'x(t)=\\int_{-\\infty}^{\\infty}x(\\tau)\\,\\delta(t-\\tau)\\,\\d\\tau.'},
{t:'p', text:'Essa forma vem da propriedade de peneiramento do Capítulo 1, $x(t_0)=\\int x(t)\\,\\delta(t-t_0)\\,\\d t$. Renomeie a variável de integração $t$ como $\\tau$, e o instante $t_0$ como $t$. Isso dá $x(t)=\\int x(\\tau)\\,\\delta(\\tau-t)\\,\\d\\tau$. O impulso é par, $\\delta(\\tau-t)=\\delta(t-\\tau)$, o que dá a forma acima.'},
{t:'h3', text:'Pulsos de largura $\\Delta$'},
{t:'p', text:'Uma escada mostra de onde vem o contínuo de impulsos. Seja $\\delta_\\Delta(t)$ um pulso de altura $1/\\Delta$ em $0\\le t<\\Delta$, logo sua área é 1. No intervalo $k\\Delta\\le t<(k+1)\\Delta$, a escada abaixo conserva apenas seu termo $k$, que vale $x(k\\Delta)\\cdot\\frac{1}{\\Delta}\\cdot\\Delta=x(k\\Delta)$:'},
{t:'eq', tex:'\\hat{x}(t)=\\sum_{k=-\\infty}^{\\infty}x(k\\Delta)\\,\\delta_\\Delta(t-k\\Delta)\\,\\Delta.'},
{t:'p', text:'Cada pulso tem área $x(k\\Delta)\\,\\Delta$. Seja $\\hat{h}_\\Delta(t)$ a resposta do sistema a $\\delta_\\Delta(t)$. A invariância no tempo e a linearidade dão a resposta à escada. Quando $\\Delta\\to0$, $k\\Delta$ se torna a variável contínua $\\tau$, $\\Delta$ se torna $\\d\\tau$, o pulso se torna o impulso, $\\hat{h}_\\Delta$ se torna $h$, e a soma se torna uma integral:'},
{t:'eq', tex:'\\hat{y}(t)=\\sum_{k=-\\infty}^{\\infty}x(k\\Delta)\\,\\hat{h}_\\Delta(t-k\\Delta)\\,\\Delta\\;\\xrightarrow{\\;\\Delta\\to0\\;}\\;\\int_{-\\infty}^{\\infty}x(\\tau)\\,h(t-\\tau)\\,\\d\\tau.'},
{t:'figrow', items:[1,0.25].map(Dl=>({svg:()=>{
   const x=t=>t>0?2.2*t*Math.exp(-t):0;
   const a=sm({xr:[-1,7],yr:[-0.1,1.05],xlabel:'\\tau',ylabel:'x(\\tau)',xtarget:7,ytarget:2});
   const pts=[[0,0]]; for(let t=0;t<7-1e-9;t+=Dl){ a.rect(t,0,Math.min(t+Dl,7),x(t),{fill:'rgba(106,90,146,.16)'}); pts.push([t,x(t)],[Math.min(t+Dl,7),x(t)]); }
   pts.push([7,0]); a.poly(pts,{color:C.mid,width:1.4}); a.curve(x,{color:C.in,n:900}); return a.svg();},
  cap:Dl===1?'Pulsos de largura $\\Delta=1$.':'Pulsos de largura $\\Delta=0.25$: a escada acompanha $x(\\tau)$ de perto.'}))},
{t:'p', text:'A dedução direta aplica o sistema à forma do peneiramento. A aditividade leva a integral para fora do sistema, porque uma integral é um limite de somas. A homogeneidade leva o peso $x(\\tau)\\,\\d\\tau$ para fora, porque ele não depende de $t$. A invariância no tempo substitui $S\\{\\delta(t-\\tau)\\}$ por $h(t-\\tau)$:'},
{t:'eq', tex:'\\begin{aligned}y(t)&=S\\Bigl\\{\\int_{-\\infty}^{\\infty}x(\\tau)\\,\\delta(t-\\tau)\\,\\d\\tau\\Bigr\\}\\\\&=\\int_{-\\infty}^{\\infty}x(\\tau)\\,S\\bigl\\{\\delta(t-\\tau)\\bigr\\}\\,\\d\\tau&&\\text{(aditividade, homogeneidade)}\\\\&=\\int_{-\\infty}^{\\infty}x(\\tau)\\,h(t-\\tau)\\,\\d\\tau&&\\text{(invariância no tempo).}\\end{aligned}'},
{t:'eqbox', cap:'Integral de convolução', big:true,
 tex:['y(t)=\\int_{-\\infty}^{\\infty}x(\\tau)\\,h(t-\\tau)\\,\\d\\tau\\;=\\;x(t)*h(t)',
      'y(t)=\\int_{-\\infty}^{\\infty}h(\\tau)\\,x(t-\\tau)\\,\\d\\tau'],
 after:'As duas formas são iguais. Escolha a forma que torna as condições de suporte mais fáceis de escrever.'},
{t:'p', text:'Para passar da primeira forma para a segunda, substitua $\\sigma=t-\\tau$. Então $\\tau=t-\\sigma$ e $\\d\\tau=-\\d\\sigma$. Quando $\\tau$ vai de $-\\infty$ a $+\\infty$, $\\sigma$ vai de $+\\infty$ a $-\\infty$. Trocar os limites de volta elimina o sinal de menos:'},
{t:'eq', tex:'\\begin{aligned}\\int_{-\\infty}^{\\infty}x(\\tau)\\,h(t-\\tau)\\,\\d\\tau&=\\int_{+\\infty}^{-\\infty}x(t-\\sigma)\\,h(\\sigma)\\,(-\\d\\sigma)\\\\&=\\int_{-\\infty}^{\\infty}h(\\sigma)\\,x(t-\\sigma)\\,\\d\\sigma.\\end{aligned}'},
{t:'p', text:'O nome da variável de integração não importa, logo $\\sigma$ pode ser escrito de novo como $\\tau$. Essa é a segunda forma, e ela mostra que $x*h=h*x$.'},
{t:'p', text:'Um impulso deslocado dá de novo um deslocamento. Se $h(t)=\\delta(t-2)$, o impulso $\\delta(t-\\tau-2)$ fica onde $t-\\tau-2=0$, isto é, em $\\tau=t-2$, e o peneiramento conserva o valor de $x$ nesse ponto:'},
{t:'eq', tex:'x(t)*\\delta(t-2)=\\int_{-\\infty}^{\\infty}x(\\tau)\\,\\delta(t-\\tau-2)\\,\\d\\tau=x(t-2).'},
{t:'box', kind:'warn', html:'<span class="t">Desloque, depois reflita</span>Construa um sinal refletido e deslocado em uma ordem fixa: aplique o deslocamento antes da reflexão. Para $\\delta(-t+5)$, forme primeiro $v(t)=\\delta(t+5)$, um impulso em $t=-5$. Depois forme $v(-t)=\\delta(-t+5)$, que o leva para $t=+5$. Um impulso fica onde seu argumento é zero, logo $\\delta(3-t)$ fica em $t=3$. Escrever os dois passos evita um erro de sinal algébrico nos limites de integração.'},

{t:'ex', hd:'Exemplo 3.3', rows:[
 ['Dados','$x(t)=e^{2t}u(-t)$ e $h(t)=u(t-3)$.'],
 ['Pedido','$y(t)=x(t)*h(t)$.'],
 ['Método','Use as duas condições de suporte para fixar o limite de integração. $x(\\tau)$ é não nulo para $\\tau\\le0$, e $h(t-\\tau)=u(t-\\tau-3)$ é não nulo para $\\tau\\le t-3$. A sobreposição termina em $\\min(0,\\,t-3)$, logo o limite superior muda em $t=3$.'],
 ['Solução','Substitua os dois sinais na integral de convolução: $$y(t)=\\int_{-\\infty}^{\\infty}x(\\tau)\\,h(t-\\tau)\\,\\d\\tau=\\int_{-\\infty}^{\\infty}e^{2\\tau}u(-\\tau)\\,u(t-\\tau-3)\\,\\d\\tau.$$ O fator $u(-\\tau)$ vale 1 apenas para $\\tau\\le0$. O fator $u(t-\\tau-3)$ vale 1 apenas para $t-\\tau-3\\ge0$, isto é, para $\\tau\\le t-3$. As duas condições devem valer, logo o integrando é $e^{2\\tau}$ para $\\tau\\le\\min(0,\\,t-3)$ e zero nos demais pontos. A primitiva de $e^{2\\tau}$ é $\\tfrac12e^{2\\tau}$, e $e^{2\\tau}\\to0$ quando $\\tau\\to-\\infty$, logo o limite inferior contribui com zero.<br><b>Caso 1, $t<3$.</b> Aqui $t-3<0$, logo o limite superior é $t-3$: $$\\begin{aligned}y(t)&=\\int_{-\\infty}^{t-3}e^{2\\tau}\\,\\d\\tau\\\\&=\\Bigl[\\tfrac12e^{2\\tau}\\Bigr]_{-\\infty}^{t-3}\\\\&=\\tfrac12e^{2(t-3)}-0=\\tfrac12e^{2(t-3)}.\\end{aligned}$$ <b>Caso 2, $t>3$.</b> Aqui $t-3>0$, logo o limite superior é 0 e todo o $x$ é coberto: $$\\begin{aligned}y(t)&=\\int_{-\\infty}^{0}e^{2\\tau}\\,\\d\\tau\\\\&=\\Bigl[\\tfrac12e^{2\\tau}\\Bigr]_{-\\infty}^{0}\\\\&=\\tfrac12e^{0}-0=\\tfrac12.\\end{aligned}$$ Juntando os casos, $y(t)=\\tfrac12e^{2(t-3)}$ para $t<3$ e $y(t)=\\tfrac12$ para $t>3$.'],
 ['Verificação','Em $t=3$ o primeiro ramo dá $\\tfrac12e^{0}=\\tfrac12$, o valor do segundo, logo os ramos se juntam de forma contínua. O valor final é a área de $x$, $\\int_{-\\infty}^{0}e^{2\\tau}\\,\\d\\tau=\\tfrac12$. Isso é coerente com o sistema: o degrau atrasado acumula a área de $x$ até $t-3$, e depois de $t=3$ contém toda ela.']
]},
{t:'figrow', items:[
 {svg:()=>{const a=sm({xr:[-6,8],yr:[-0.1,1.2],xlabel:'\\tau',ylabel:'\\text{amplitude}'});
   const t=1.2; a.area(x=>x<=Math.min(0,t-3)?Math.exp(2*x):0,-6,Math.min(0,t-3),{color:'rgba(20,112,127,.2)'});
   a.curve(x=>x<=0?Math.exp(2*x):0,{color:C.in}); a.curve(x=>x<=t-3?1:0,{color:C.h});
   a.vline(t-3,{color:C.err}); return a.svg();}, cap:'Caso 1, $t<3$: $x(\\tau)$ e $h(t-\\tau)$. A área sombreada é $y(t)$.'},
 {svg:()=>{const a=sm({xr:[-1,7],yr:[-0.05,0.62],xlabel:'t',ylabel:'y(t)',ytarget:3});
   a.curve(t=>t<3?0.5*Math.exp(2*(t-3)):0.5,{color:C.out}); a.point(3,0.5,{color:C.err}); return a.svg();},
  cap:'O resultado $y(t)$, contínuo em $t=3$.'}
]},

{t:'ex', hd:'Exemplo 3.4', rows:[
 ['Dados','$x(t)=1$ em $0<t<1$ e zero nos demais pontos. $h(t)=t$ em $0<t<2$ e zero nos demais pontos.'],
 ['Pedido','$y(t)=x(t)*h(t)$.'],
 ['Método','Use $y(t)=\\int h(\\tau)\\,x(t-\\tau)\\,\\d\\tau$. Essa forma reflete o retângulo, cuja altura constante torna a sobreposição fácil de ler. Seu suporte se torna a janela $t-1<\\tau<t$, de largura 1, que se move sobre a rampa em $0<\\tau<2$.'],
 ['Solução','Substitua na forma escolhida: $$y(t)=\\int_{-\\infty}^{\\infty}h(\\tau)\\,x(t-\\tau)\\,\\d\\tau.$$ Aqui $h(\\tau)=\\tau$ para $0<\\tau<2$. O fator $x(t-\\tau)$ vale 1 quando $0<t-\\tau<1$. Resolva esse par de desigualdades para $\\tau$: subtraia $t$ para obter $-t<-\\tau<1-t$ e depois multiplique por $-1$, o que inverte as duas desigualdades: $t-1<\\tau<t$. Logo o integrando é $\\tau$ na sobreposição de $0<\\tau<2$ com $t-1<\\tau<t$, e zero nos demais pontos.<br>A janela tem as bordas móveis $t-1$ e $t$. A rampa tem as bordas fixas $0$ e $2$. Iguale cada borda móvel a cada borda fixa: $t-1=0$, $t-1=2$, $t=0$ e $t=2$. Isso dá $t=0,1,2,3$, que dividem o cálculo em cinco casos. Em todos os casos a primitiva de $\\tau$ é $\\tfrac12\\tau^{2}$.<br><b>$t<0$:</b> a janela fica à esquerda da rampa. Não há sobreposição, logo $y=0$.<br><b>$0<t<1$:</b> a borda esquerda $t-1$ está abaixo de 0, logo a sobreposição é $0<\\tau<t$: $$y(t)=\\int_{0}^{t}\\tau\\,\\d\\tau=\\Bigl[\\tfrac12\\tau^{2}\\Bigr]_{0}^{t}=\\tfrac12t^{2}-0=\\tfrac12t^{2}.$$ <b>$1<t<2$:</b> a janela inteira fica sobre a rampa, logo a sobreposição é $t-1<\\tau<t$: $$\\begin{aligned}y(t)&=\\int_{t-1}^{t}\\tau\\,\\d\\tau=\\Bigl[\\tfrac12\\tau^{2}\\Bigr]_{t-1}^{t}\\\\&=\\tfrac12t^{2}-\\tfrac12(t-1)^{2}\\\\&=\\tfrac12t^{2}-\\tfrac12\\bigl(t^{2}-2t+1\\bigr)\\\\&=t-\\tfrac12.\\end{aligned}$$ <b>$2<t<3$:</b> a borda direita $t$ passou de 2, logo a sobreposição é $t-1<\\tau<2$: $$\\begin{aligned}y(t)&=\\int_{t-1}^{2}\\tau\\,\\d\\tau=\\Bigl[\\tfrac12\\tau^{2}\\Bigr]_{t-1}^{2}\\\\&=\\tfrac12\\cdot4-\\tfrac12(t-1)^{2}\\\\&=2-\\tfrac12\\bigl(t^{2}-2t+1\\bigr)\\\\&=-\\tfrac12t^{2}+t+\\tfrac32.\\end{aligned}$$ <b>$t>3$:</b> a janela fica à direita da rampa. Não há sobreposição, logo $y=0$.'],
 ['Verificação','<b>Continuidade.</b> Em $t=1$: $\\tfrac12\\cdot1^{2}=\\tfrac12$ e $1-\\tfrac12=\\tfrac12$. Em $t=2$: $2-\\tfrac12=\\tfrac32$ e $-\\tfrac12\\cdot4+2+\\tfrac32=\\tfrac32$. Em $t=3$: $-\\tfrac12\\cdot9+3+\\tfrac32=0$. Todo par de ramos coincide. <b>Suporte.</b> Os suportes $[0,1]$ e $[0,2]$ somam $[0,3]$. <b>Área.</b> As áreas devem se multiplicar: $\\int y=\\bigl(\\int x\\bigr)\\bigl(\\int h\\bigr)=1\\times2=2$. Integre cada ramo: $$\\begin{aligned}\\int_{0}^{1}\\tfrac12t^{2}\\,\\d t&=\\Bigl[\\tfrac16t^{3}\\Bigr]_{0}^{1}=\\tfrac16,\\\\\\int_{1}^{2}\\bigl(t-\\tfrac12\\bigr)\\,\\d t&=\\Bigl[\\tfrac12t^{2}-\\tfrac12t\\Bigr]_{1}^{2}=(2-1)-\\bigl(\\tfrac12-\\tfrac12\\bigr)=1,\\\\\\int_{2}^{3}\\bigl(-\\tfrac12t^{2}+t+\\tfrac32\\bigr)\\,\\d t&=\\Bigl[-\\tfrac16t^{3}+\\tfrac12t^{2}+\\tfrac32t\\Bigr]_{2}^{3}\\\\&=\\bigl(-\\tfrac{27}{6}+\\tfrac92+\\tfrac92\\bigr)-\\bigl(-\\tfrac86+2+3\\bigr)=\\tfrac92-\\tfrac{11}{3}=\\tfrac56.\\end{aligned}$$ O total é $\\tfrac16+1+\\tfrac56=2$, como deve ser.']
]},
{t:'box', kind:'ok', html:'<span class="t">Encontre as fronteiras antes de integrar</span>Liste as bordas móveis e as bordas fixas e depois iguale cada borda móvel a cada borda fixa. Os valores resultantes dividem o cálculo em todos os casos de que ele precisa.'},
{t:'figrow', n:3, items:[
 [0.6,'$0<t<1$'],[1.5,'$1<t<2$'],[2.5,'$2<t<3$']
].map(([tv,lab])=>({svg:()=>{
   const a=sm({xr:[-1.2,3.6],yr:[-0.15,2.3],xlabel:'\\tau',w:230,h:125,pad:{l:32,r:12,t:12,b:24},xtarget:3});
   const lo=Math.max(0,tv-1), hi=Math.min(2,tv);
   if(hi>lo) a.area(x=>x,lo,hi,{color:'rgba(169,80,47,.2)'});
   a.curve(x=>(x>0&&x<2)?x:0,{color:C.h}); a.curve(x=>(x>tv-1&&x<tv)?1:0,{color:C.in});
   return a.svg();}, cap:lab})) },
{t:'fig', svg:()=>{const a=ax({xr:[-0.5,3.5],yr:[-0.12,1.75],xlabel:'t',ylabel:'y(t)',h:170,pad:{l:48,r:20,t:14,b:30},xtarget:5,ytarget:3});
  a.curve(t=> t<0?0 : t<1?0.5*t*t : t<2?t-0.5 : t<3?(-0.5*t*t+t+1.5) : 0,{color:C.out,n:1400});
  [1,2,3].forEach(b=>a.vline(b,{color:C.muted,opacity:.5})); a.point(2,1.5,{color:C.err}); return a.svg();},
 cap:'O resultado completo. O pico é $1.5$ em $t=2$. Um retângulo de largura unitária acumula um segundo da entrada, logo a saída sobe enquanto a janela se preenche e desce quando ela deixa a rampa.'},

{t:'h3', text:'Lista de verificação da convolução'},
{t:'ol', items:[
 'Confirme que o sistema é linear e invariante no tempo. A convolução dá a saída do sistema somente nessa condição.',
 'Escolha o fator cuja reflexão dá as condições de suporte mais simples.',
 'Escreva o suporte de cada fator como uma desigualdade na variável muda.',
 'Iguale cada borda móvel a cada borda fixa para listar todas as fronteiras entre casos, antes de integrar qualquer coisa.',
 'Integre ou some, caso a caso.',
 'Verifique a continuidade em cada fronteira, verifique que os suportes se somam e verifique que as áreas ou somas totais se multiplicam.'
]},
{t:'box', kind:'ok', html:'<span class="t">O que cada verificação detecta</span>Uma discordância em uma fronteira entre casos indica um limite errado. Um suporte de saída errado indica um erro em um deslocamento, em uma reflexão ou em uma condição de suporte. Uma área ou soma total errada indica um erro no integrando ou no somando.'},

{t:'h2', num:'3.4', text:'Propriedades da convolução'},
{t:'table', cap:'Propriedades da convolução e o que significam para as interconexões.', head:['Propriedade','Enunciado','O que significa para as interconexões'], rows:[
 ['Comutativa','$x*h=h*x$','A entrada e a resposta ao impulso têm o mesmo papel na álgebra.'],
 ['Distributiva','$x*(h_1+h_2)=x*h_1+x*h_2$','Dois sistemas em <b>paralelo</b>, com as saídas somadas, agem como um único sistema com resposta ao impulso $h_1+h_2$.'],
 ['Associativa','$x*(h_1*h_2)=(x*h_1)*h_2$','Dois sistemas em <b>cascata</b> agem como um único sistema com resposta ao impulso $h_1*h_2$.']
]},
{t:'p', text:'A comutatividade foi deduzida nas Seções 3.2 e 3.3 por uma mudança de variável. A propriedade distributiva decorre de que uma soma de duas sequências pode ser separada termo a termo:'},
{t:'eq', tex:'\\begin{aligned}\\bigl(x*(h_1+h_2)\\bigr)[n]&=\\sum_{k=-\\infty}^{\\infty}x[k]\\bigl(h_1[n-k]+h_2[n-k]\\bigr)\\\\&=\\sum_{k=-\\infty}^{\\infty}x[k]\\,h_1[n-k]+\\sum_{k=-\\infty}^{\\infty}x[k]\\,h_2[n-k]\\\\&=(x*h_1)[n]+(x*h_2)[n].\\end{aligned}'},
{t:'p', text:'Portanto, caminhos em paralelo somam suas respostas ao impulso. Por exemplo, $h_1[n]=\\delta[n]$ e $h_2[n]=\\delta[n-1]$ em paralelo agem como um único sistema com $h[n]=\\delta[n]+\\delta[n-1]$. Os mesmos passos, com integrais no lugar das somas, dão o resultado de tempo contínuo.'},
{t:'fig', svg:()=>P.blocks({w:900,h:150,items:[
  {t:'text',x:215,y:22,label:'paralelo',fs:13,color:C.slate},
  {t:'arrow',x1:20,y1:85,x2:90,y2:85},{t:'line',d:'M90 85 V50 H130 M90 85 V120 H130'},
  {t:'box',x:130,y:30,w:100,h:40,label:'h_1',tex:true},{t:'box',x:130,y:100,w:100,h:40,label:'h_2',tex:true},
  {t:'line',d:'M230 50 H300 V71 M230 120 H300 V99'},{t:'sum',x:300,y:85},{t:'arrow',x1:314,y1:85,x2:390,y2:85},
  {t:'text',x:420,y:92,label:'\\equiv',tex:true,fs:22},
  {t:'arrow',x1:450,y1:85,x2:530,y2:85},{t:'box',x:530,y:62,w:130,h:46,label:'h_1+h_2',tex:true},{t:'arrow',x1:660,y1:85,x2:740,y2:85},
  {t:'text',x:50,y:71,label:'x',tex:true,fs:16},{t:'text',x:360,y:71,label:'y',tex:true,fs:16},
  {t:'text',x:490,y:71,label:'x',tex:true,fs:16},{t:'text',x:700,y:71,label:'y',tex:true,fs:16}
]}).replace(/<\/svg>\s*$/,`<path d="M300,71 l-4.5,-9 h9 Z" fill="${C.ink}"/><path d="M300,99 l-4.5,9 h9 Z" fill="${C.ink}"/></svg>`),
 cap:'Dois sistemas em paralelo, com as saídas somadas, agem como um único sistema com resposta ao impulso $h_1+h_2$.'},
{t:'p', text:'Para a propriedade associativa, escreva a cascata $(x*h_1)*h_2$ como uma soma dupla, troque a ordem das duas somas e mude o índice interno. Seja $w=x*h_1$ a saída do primeiro sistema. A soma interna em $m$ usa a substituição $p=m-k$, logo $m=p+k$ e $n-m=(n-k)-p$:'},
{t:'eq', tex:'\\begin{aligned}\\bigl((x*h_1)*h_2\\bigr)[n]&=\\sum_{m=-\\infty}^{\\infty}w[m]\\,h_2[n-m]\\\\&=\\sum_{m=-\\infty}^{\\infty}\\Bigl(\\sum_{k=-\\infty}^{\\infty}x[k]\\,h_1[m-k]\\Bigr)h_2[n-m]\\\\&=\\sum_{k=-\\infty}^{\\infty}x[k]\\sum_{m=-\\infty}^{\\infty}h_1[m-k]\\,h_2[n-m]\\\\&=\\sum_{k=-\\infty}^{\\infty}x[k]\\sum_{p=-\\infty}^{\\infty}h_1[p]\\,h_2[(n-k)-p]\\\\&=\\sum_{k=-\\infty}^{\\infty}x[k]\\,(h_1*h_2)[n-k]\\\\&=\\bigl(x*(h_1*h_2)\\bigr)[n].\\end{aligned}'},
{t:'p', text:'A terceira linha leva $x[k]$ para fora da soma em $m$, porque $x[k]$ não depende de $m$. A quinta linha reconhece a soma interna como a convolução $h_1*h_2$ calculada em $n-k$. Trocar as duas somas é permitido quando a soma dupla converge absolutamente, o que vale para sequências de duração finita ou absolutamente somáveis.'},
{t:'p', text:'Junto com a comutatividade, a associatividade mostra que a ordem de dois sistemas LIT em cascata não muda a resposta ao impulso combinada.'},
{t:'box', kind:'err', html:'<span class="t">Somente sistemas LIT</span>Reordenar uma cascata exige que os dois sistemas sejam lineares e invariantes no tempo. Um amplificador que satura seguido de um filtro, em geral, não é o mesmo sistema que o filtro seguido do amplificador.'},

{t:'h3', text:'Sistemas inversos'},
{t:'p', text:'Um sistema LIT com resposta ao impulso $g$ é o inverso do sistema com resposta ao impulso $h$ quando a cascata devolve sua entrada sem alteração. O sistema identidade tem resposta ao impulso $\\delta$, logo a condição é'},
{t:'eq', tex:'h*g=\\delta.'},
{t:'ex', hd:'Exemplo 3.5', rows:[
 ['Dados','$h_1[n]=\\delta[n]-\\delta[n-1]$ e $h_2[n]=u[n]$ são ligados em cascata.'],
 ['Pedido','A resposta ao impulso $h_1*h_2$ da cascata.'],
 ['Método','Distribua a convolução sobre os dois impulsos de $h_1$. A convolução com $\\delta[n-n_0]$ desloca um sinal de $n_0$ (Seção 3.2).'],
 ['Solução','$$\\begin{aligned}h_1*h_2&=\\bigl(\\delta[n]-\\delta[n-1]\\bigr)*u[n]\\\\&=\\delta[n]*u[n]-\\delta[n-1]*u[n]\\\\&=u[n]-u[n-1].\\end{aligned}$$ Calcule a diferença região por região. Para $n<0$ os dois degraus valem 0. Em $n=0$ ela vale $1-0=1$. Para $n\\ge1$ ela vale $1-1=0$. Logo $h_1*h_2=\\delta[n]$: os dois sistemas são inversos um do outro.'],
 ['Verificação','$h_2$ é o acumulador e $h_1$ é a primeira diferença, e a Seção 2.2 mostrou que a primeira diferença desfaz o acumulador.']
]},

{t:'h3', text:'Propriedades do sistema a partir da resposta ao impulso'},
{t:'p', text:'Para um sistema LIT, cada teste de propriedade do Capítulo 2 se torna um teste sobre $h$.'},
{t:'table', cap:'Propriedades do sistema lidas na resposta ao impulso de um sistema LIT.', head:['Propriedade','Critério','Motivo'], rows:[
 ['Sem memória','$h[n]=a\\,\\delta[n]$, ou $h(t)=a\\,\\delta(t)$','Então $y[n]=a\\,x[n]$, um ganho puro.'],
 ['Invertível','$h*g=\\delta$ para algum $g$','$g$ é a resposta ao impulso do sistema inverso.'],
 ['Causal','$h[n]=0$ para $n<0$, ou $h(t)=0$ para $t<0$','A saída usa apenas entradas presentes e passadas.'],
 ['Estável no sentido BIBO','$\\sum_k|h[k]|<\\infty$, ou $\\int|h(t)|\\,\\d t<\\infty$','Veja a demonstração abaixo.']
]},
{t:'p', text:'<b>Sem memória.</b> Substitua $h[n-k]=a\\,\\delta[n-k]$ na soma de convolução. O impulso conserva apenas o termo $k=n$:'},
{t:'eq', tex:'\\begin{aligned}y[n]&=\\sum_{k=-\\infty}^{\\infty}x[k]\\,a\\,\\delta[n-k]\\\\&=a\\sum_{k=-\\infty}^{\\infty}x[k]\\,\\delta[n-k]\\\\&=a\\,x[n].\\end{aligned}'},
{t:'p', text:'Um valor não nulo de $h$ em algum $n\\neq0$ faria a saída ler a entrada em outro instante.'},
{t:'p', text:'<b>Causal.</b> Use a segunda forma da soma, $y[n]=\\sum_k h[k]\\,x[n-k]$. Se $h[k]=0$ para $k<0$, todo termo com $k$ negativo se anula e a soma começa em $k=0$:'},
{t:'eq', tex:'\\begin{aligned}y[n]&=\\sum_{k=-\\infty}^{\\infty}h[k]\\,x[n-k]\\\\&=\\sum_{k=0}^{\\infty}h[k]\\,x[n-k]\\\\&=h[0]x[n]+h[1]x[n-1]+h[2]x[n-2]+\\cdots\\end{aligned}'},
{t:'p', text:'Todo índice de entrada $n-k$ com $k\\ge0$ satisfaz $n-k\\le n$, logo a saída usa apenas entradas presentes e passadas. Por exemplo, $h[n]=\\delta[n+1]$ tem $h[-1]=1\\neq0$, e sua saída é $y[n]=x[n+1]$, uma amostra futura. Esse sistema não é causal.'},
{t:'p', text:'<b>Estável, suficiência.</b> Suponha $|x[n]|\\le B$ para todo $n$. Tome o módulo da soma de convolução, aplique a desigualdade triangular e depois use o limitante da entrada em cada termo:'},
{t:'eq', tex:'\\begin{aligned}\\bigl|y[n]\\bigr|&=\\Bigl|\\sum_{k=-\\infty}^{\\infty}h[k]\\,x[n-k]\\Bigr|\\\\&\\le\\sum_{k=-\\infty}^{\\infty}\\bigl|h[k]\\bigr|\\,\\bigl|x[n-k]\\bigr|&&\\text{(desigualdade triangular)}\\\\&\\le\\sum_{k=-\\infty}^{\\infty}\\bigl|h[k]\\bigr|\\,B&&\\text{(pois }|x[n-k]|\\le B)\\\\&=B\\sum_{k=-\\infty}^{\\infty}\\bigl|h[k]\\bigr|<\\infty.\\end{aligned}'},
{t:'p', text:'Portanto, um $h[n]$ absolutamente somável leva toda entrada limitada a uma saída limitada. O limitante $B\\sum_k|h[k]|$ não depende de $n$. Por exemplo, $h[n]=\\left(-\\tfrac12\\right)^{n}u[n]$ dá a soma geométrica $\\sum_{n\\ge0}\\left(\\tfrac12\\right)^{n}=1/(1-\\tfrac12)=2<\\infty$, logo esse sistema é estável.'},
{t:'p', text:'<b>Estável, necessidade.</b> Suponha agora que $\\sum_k|h[k]|$ seja infinita. Escolha a entrada $x[n]=\\operatorname{sgn}h[-n]$, em que $\\operatorname{sgn}$ vale $+1$ para um argumento positivo, $-1$ para um negativo e $0$ em zero. Essa entrada é limitada, porque $|x[n]|\\le1$. Calcule a saída em $n=0$. Como $x[-k]=\\operatorname{sgn}h[k]$, e um número vezes seu próprio sinal algébrico é seu módulo:'},
{t:'eq', tex:'\\begin{aligned}y[0]&=\\sum_{k=-\\infty}^{\\infty}h[k]\\,x[0-k]\\\\&=\\sum_{k=-\\infty}^{\\infty}h[k]\\operatorname{sgn}h[k]\\\\&=\\sum_{k=-\\infty}^{\\infty}\\bigl|h[k]\\bigr|\\to\\infty.\\end{aligned}'},
{t:'p', text:'Uma entrada limitada dá uma saída ilimitada, logo o sistema não é estável. Portanto, a somabilidade absoluta também é necessária. A mesma entrada atinge a soma quando ela é finita. Para $h[n]=(-0.8)^{n}u[n]$, a entrada $x[n]=\\operatorname{sgn}h[-n]$ é $(-1)^{n}$ para $n\\le0$ e 0 para $n>0$, e'},
{t:'eq', tex:'y[0]=\\sum_{k=0}^{\\infty}(-0.8)^{k}(-1)^{k}=\\sum_{k=0}^{\\infty}0.8^{k}=\\frac{1}{1-0.8}=5.'},
{t:'figrow', items:[
 {svg:()=>{const a=sm({xr:[-2,10],yr:[-0.2,1.2],xlabel:'n',ylabel:'h[n]'});
   a.stem(D(n=>n>=0?Math.pow(0.7,n):0,-2,10),{color:C.out,r:2.4}); return a.svg();},
  cap:'$h[n]=0.7^{\\,n}u[n]$. Aqui $\\sum_n|h[n]|=\\sum_{n=0}^{\\infty}0.7^{\\,n}=\\frac{1}{1-0.7}=\\frac{10}{3}<\\infty$: estável e causal.'},
 {svg:()=>{const a=sm({xr:[-2,10],yr:[-0.2,1.2],xlabel:'n',ylabel:'h[n]'});
   a.stem(D(n=>n>=0?1:0,-2,10),{color:C.err,r:2.4}); return a.svg();},
  cap:'$h[n]=u[n]$, o acumulador. Aqui $\\sum_n|h[n]|$ diverge: causal, mas não estável.'}
]},

{t:'h3', text:'A resposta ao degrau'},
{t:'p', text:'A <b>resposta ao degrau</b> $s$ é a saída de um sistema LIT quando a entrada é o degrau unitário. Pela integral de convolução, $s=h*u$. O fator $u(t-\\tau)$ vale 1 para $\\tau<t$ e 0 para $\\tau>t$, logo corta a integral em $\\tau=t$:'},
{t:'eq', tex:'\\begin{aligned}s(t)&=\\int_{-\\infty}^{\\infty}h(\\tau)\\,u(t-\\tau)\\,\\d\\tau\\\\&=\\int_{-\\infty}^{t}h(\\tau)\\,\\d\\tau.\\end{aligned}'},
{t:'p', text:'A resposta ao degrau é a integral cumulativa de $h$: seu valor em $t$ é a área de $h$ até $t$. Em tempo discreto, $u[n-k]$ vale 1 para $k\\le n$, e a resposta ao degrau é a soma cumulativa de $h$:'},
{t:'eq', tex:'\\begin{aligned}s[n]&=\\sum_{k=-\\infty}^{\\infty}h[k]\\,u[n-k]\\\\&=\\sum_{k=-\\infty}^{n}h[k].\\end{aligned}'},
{t:'p', text:'As duas operações podem ser desfeitas. A derivada de uma integral cumulativa é seu integrando, e uma primeira diferença remove todos os termos de uma soma cumulativa, exceto o último:'},
{t:'eq', tex:'\\begin{aligned}\\frac{\\d s(t)}{\\d t}&=\\frac{\\d}{\\d t}\\int_{-\\infty}^{t}h(\\tau)\\,\\d\\tau=h(t),\\\\s[n]-s[n-1]&=\\sum_{k=-\\infty}^{n}h[k]-\\sum_{k=-\\infty}^{n-1}h[k]=h[n].\\end{aligned}'},
{t:'p', text:'Um degrau é mais fácil de aplicar do que um impulso, por isso $h$ é muitas vezes medido assim: registre a resposta ao degrau e depois derive-a ou tome sua primeira diferença.'},
{t:'p', text:'Por exemplo, seja $h(t)=e^{-t}u(t)$. Para $t<0$ a integral cumulativa não cobre nenhuma parte de $h$, logo $s(t)=0$. Para $t>0$, integre de 0 a $t$ com a primitiva $-e^{-\\tau}$:'},
{t:'eq', tex:'\\begin{aligned}s(t)&=\\int_{0}^{t}e^{-\\tau}\\,\\d\\tau\\\\&=\\Bigl[-e^{-\\tau}\\Bigr]_{0}^{t}\\\\&=-e^{-t}-(-1)=1-e^{-t}.\\end{aligned}'},
{t:'p', text:'A derivada de $1-e^{-t}$ é $e^{-t}$, que devolve $h(t)$ para $t>0$. O valor final, 1, é a área total de $h$.'},
{t:'fig', svg:()=>{const t=1, h=z=>z>=0?Math.exp(-z):0, s=z=>z>=0?1-Math.exp(-z):0;
  const a=ax({xr:[-1,4.5],yr:[-0.1,1.3],xlabel:'t',ylabel:'\\text{amplitude}',h:180,pad:{l:50,r:20,t:14,b:32},xtarget:6,ytarget:3});
  a.area(h,0,t,{color:'rgba(74,122,70,.22)'}); a.curve(h,{color:C.h,n:1200}); a.curve(s,{color:C.out,n:1200});
  a.vline(t,{color:C.coral,dash:'4 4'}); a.point(t,s(t),{color:C.out});
  a.note(2.4,0.22,'h(t)=e^{-t}u(t)',{tex:true,color:C.h,fs:14}); a.note(2.4,1.08,'s(t)=1-e^{-t}',{tex:true,color:C.out,fs:14});
  return a.svg();},
 cap:'A área sombreada sob $h$ de 0 a $t=1$ é a altura de $s(1)=1-e^{-1}$.'},
{t:'ex', hd:'Exemplo 3.6', rows:[
 ['Dados','$h[n]=\\delta[n]-\\delta[n-2]$.'],
 ['Pedido','A resposta ao degrau $s[n]$.'],
 ['Método','Forme a soma cumulativa $s[n]=\\sum_{k\\le n}h[k]$ região por região.'],
 ['Solução','A soma reúne as amostras de $h$ em $k\\le n$. As únicas amostras não nulas são $h[0]=1$ e $h[2]=-1$. $$\\begin{aligned}n<0:&\\quad s[n]=0,\\\\n=0:&\\quad s[0]=h[0]=1,\\\\n=1:&\\quad s[1]=h[0]+h[1]=1+0=1,\\\\n\\ge2:&\\quad s[n]=h[0]+h[1]+h[2]=1+0-1=0.\\end{aligned}$$ Logo $s[n]=\\delta[n]+\\delta[n-1]$.'],
 ['Verificação','Recupere $h$ com a primeira diferença: $s[0]-s[-1]=1-0=1$, $s[1]-s[0]=1-1=0$, $s[2]-s[1]=0-1=-1$, e $0$ depois disso. Isso é $\\delta[n]-\\delta[n-2]$.']
]},

{t:'h3', text:'O integrador e o diferenciador'},
{t:'p', text:'Duas operações básicas do cálculo são sistemas LIT. O <b>integrador</b> tem a saída $y(t)=\\int_{-\\infty}^{t}x(\\tau)\\,\\d\\tau$. Ele é a convolução com o degrau unitário, porque $u(t-\\tau)$ corta a integral em $\\tau=t$:'},
{t:'eq', tex:'\\begin{aligned}x(t)*u(t)&=\\int_{-\\infty}^{\\infty}x(\\tau)\\,u(t-\\tau)\\,\\d\\tau\\\\&=\\int_{-\\infty}^{t}x(\\tau)\\,\\d\\tau.\\end{aligned}'},
{t:'p', text:'Logo o integrador tem $h(t)=u(t)$: a integral cumulativa de $\\delta(t)$ é $u(t)$. A resposta ao degrau $s=h*u$ é, portanto, $h$ passado por um integrador. O integrador não é estável no sentido BIBO, porque $\\int_{-\\infty}^{\\infty}|u(t)|\\,\\d t$ diverge.'},
{t:'p', text:'O <b>diferenciador</b> tem a saída $y(t)=\\d x(t)/\\d t$. Sua resposta ao impulso é a saída para $x=\\delta$, a derivada do impulso. Ela se chama <b>doublet unitário</b>:'},
{t:'eq', tex:'u_1(t)=\\frac{\\d\\delta(t)}{\\d t}.'},
{t:'p', text:'Como $\\delta$, o doublet é definido pelo que faz na convolução, não por seus valores. Derive a forma do peneiramento de $x$ em relação a $t$. Só o fator $\\delta(t-\\tau)$ depende de $t$:'},
{t:'eq', tex:'\\begin{aligned}\\frac{\\d x(t)}{\\d t}&=\\frac{\\d}{\\d t}\\int_{-\\infty}^{\\infty}x(\\tau)\\,\\delta(t-\\tau)\\,\\d\\tau\\\\&=\\int_{-\\infty}^{\\infty}x(\\tau)\\,u_1(t-\\tau)\\,\\d\\tau\\\\&=x(t)*u_1(t).\\end{aligned}'},
{t:'p', text:'Coloque $x=u$ nessa regra. A derivada do degrau é o impulso, logo'},
{t:'eq', tex:'u(t)*u_1(t)=\\frac{\\d u(t)}{\\d t}=\\delta(t).'},
{t:'p', text:'A cascata de um integrador e um diferenciador tem resposta ao impulso $\\delta$. O diferenciador é o inverso do integrador, assim como a primeira diferença é o inverso do acumulador.'},
{t:'figrow', items:[
 {svg:()=>{const a=sm({xr:[-1.5,3.5],yr:[-0.2,1.45],xlabel:'t',ylabel:'\\text{amplitude}',xtarget:5});
   a.curve(t=>t>=0?1:0,{color:C.out,n:1200}); a.impulse(0,1,{color:C.in,label:false});
   a.note(0.15,1.3,'\\delta(t)',{tex:true,color:C.in,fs:13}); a.note(2.2,1.15,'u(t)',{tex:true,color:C.out,fs:13}); return a.svg();},
  cap:'Integrador: a entrada $\\delta(t)$ dá a saída $u(t)$.'},
 {svg:()=>{const a=sm({xr:[-1.5,3.5],yr:[-0.2,1.45],xlabel:'t',ylabel:'\\text{amplitude}',xtarget:5});
   a.curve(t=>t>=0?1:0,{color:C.in,n:1200}); a.impulse(0,1,{color:C.out,label:false});
   a.note(0.15,1.3,'\\delta(t)',{tex:true,color:C.out,fs:13}); a.note(2.2,1.15,'u(t)',{tex:true,color:C.in,fs:13}); return a.svg();},
  cap:'Diferenciador: a entrada $u(t)$ dá a saída $\\delta(t)$.'}
]},

{t:'h2', num:'3.5', text:'Equações de diferenças e equações diferenciais'},
{t:'p', text:'Muitos sistemas são dados por uma equação que liga a saída a seus próprios valores anteriores. Esta seção mostra quando tal equação descreve um sistema LIT e como encontrar sua resposta ao impulso.'},

{t:'h3', text:'Equações de diferenças e repouso inicial'},
{t:'p', text:'Uma equação de diferenças linear com coeficientes constantes tem a forma'},
{t:'eqbox', cap:'Equação de diferenças', tex:'\\sum_{k=0}^{N}a_k\\,y[n-k]=\\sum_{k=0}^{M}b_k\\,x[n-k]',
 after:'Os coeficientes $a_k$ e $b_k$ são constantes, e $a_0\\neq0$.'},
{t:'p', text:'Passe todos os termos, exceto $a_0\\,y[n]$, para a direita e divida por $a_0$. Isso dá uma recursão que calcula cada saída a partir de saídas e entradas anteriores:'},
{t:'eq', tex:'y[n]=\\frac{1}{a_0}\\Bigl(\\sum_{k=0}^{M}b_k\\,x[n-k]-\\sum_{k=1}^{N}a_k\\,y[n-k]\\Bigr).'},
{t:'p', text:'A recursão precisa de $N$ saídas anteriores antes de começar. Logo a equação sozinha não fixa o sistema; também é necessária uma condição inicial.'},
{t:'box', html:'<span class="t">Repouso inicial</span>Se $x[n]=0$ para $n<n_0$, tome $y[n]=0$ para $n<n_0$. Com essa condição o sistema é causal e LIT. Um início não nulo daria uma saída sem entrada, e um sistema linear leva a entrada nula à saída nula.'},
{t:'ex', hd:'Exemplo 3.7', rows:[
 ['Dados','$y[n]=\\tfrac12\\,y[n-1]+x[n]$, em repouso inicial.'],
 ['Pedido','A resposta ao impulso $h[n]$.'],
 ['Método','Coloque $x[n]=\\delta[n]$, logo $y[n]=h[n]$. O repouso inicial dá $h[n]=0$ para $n<0$. Execute a recursão para a frente a partir de $n=0$.'],
 ['Solução','A recursão é $h[n]=\\tfrac12\\,h[n-1]+\\delta[n]$. Parta de $h[-1]=0$: $$\\begin{aligned}h[0]&=\\tfrac12\\,h[-1]+\\delta[0]=\\tfrac12\\cdot0+1=1,\\\\h[1]&=\\tfrac12\\,h[0]+\\delta[1]=\\tfrac12\\cdot1+0=\\tfrac12,\\\\h[2]&=\\tfrac12\\,h[1]+\\delta[2]=\\tfrac12\\cdot\\tfrac12+0=\\tfrac14.\\end{aligned}$$ Para $n\\ge1$ o termo do impulso é 0, logo cada passo divide a última amostra por dois: $h[n]=\\tfrac12\\,h[n-1]$. Partindo de $h[0]=1$, isso dá $h[n]=\\left(\\tfrac12\\right)^{n}$ para $n\\ge0$. Juntando os casos, $h[n]=\\left(\\tfrac12\\right)^{n}u[n]$.'],
 ['Verificação','A fórmula dá $h[0]=1$, $h[1]=\\tfrac12$ e $h[2]=\\tfrac14$, como a recursão deu. Com o coeficiente de realimentação $-\\tfrac12$ no lugar, $y[n]=-\\tfrac12\\,y[n-1]+x[n]$ dá $h[0]=1$, $h[1]=-\\tfrac12$ e $h[2]=-\\tfrac12\\cdot\\left(-\\tfrac12\\right)=\\tfrac14$.']
]},

{t:'h3', text:'Equações não recursivas e recursivas'},
{t:'p', text:'Se a equação não tem saídas anteriores ($N=0$ e $a_0=1$), ela é <b>não recursiva</b>: $y[n]=\\sum_{k=0}^{M}b_k\\,x[n-k]$. Coloque $x=\\delta$. Cada termo $b_k\\,\\delta[n-k]$ põe o valor $b_k$ em $n=k$:'},
{t:'eq', tex:'h[n]=\\sum_{k=0}^{M}b_k\\,\\delta[n-k]=\\begin{cases}b_n,&0\\le n\\le M\\\\0,&\\text{caso contrário.}\\end{cases}'},
{t:'p', text:'Logo $h$ tem no máximo $M+1$ amostras não nulas. Tal sistema tem <b>resposta ao impulso de duração finita</b> (FIR, do inglês <i>finite impulse response</i>). Por exemplo, $y[n]=x[n]+2\\,x[n-1]-x[n-3]$ tem $h[n]=\\delta[n]+2\\,\\delta[n-1]-\\delta[n-3]$. Seu coeficiente $b_2$ é 0, logo $h[2]=0$ e $h$ tem três amostras não nulas.'},
{t:'p', text:'Se a equação realimenta saídas anteriores, ela é <b>recursiva</b>. Tome o caso de primeira ordem $y[n]=a\\,y[n-1]+b\\,x[n]$, em repouso. Como no Exemplo 3.7, $h[0]=a\\cdot0+b=b$, e para $n\\ge1$ cada passo multiplica a última amostra por $a$:'},
{t:'eq', tex:'\\begin{aligned}h[n]&=a\\,h[n-1],\\quad n\\ge1\\\\\\Longrightarrow\\quad h[n]&=b\\,a^{n}u[n].\\end{aligned}'},
{t:'p', text:'Um único impulso continua produzindo amostras para sempre. Tal sistema tem <b>resposta ao impulso de duração infinita</b> (IIR, do inglês <i>infinite impulse response</i>). Ele é estável no sentido BIBO exatamente quando $|a|<1$ (com $b\\neq0$). Para $|a|<1$ a soma geométrica dá $\\sum_n|h[n]|=|b|\\sum_{n\\ge0}|a|^{n}=|b|/(1-|a|)$, que é finita. Para $|a|\\ge1$ todo termo satisfaz $|b|\\,|a|^{n}\\ge|b|>0$, logo os termos não tendem a zero e a soma diverge.'},
{t:'p', text:'Dois suavizadores mostram a diferença. A média de três amostras $y[n]=\\tfrac13\\bigl(x[n]+x[n-1]+x[n-2]\\bigr)$ é não recursiva, com $h[n]=\\tfrac13$ para $n=0,1,2$. O suavizador recursivo $y[n]=0.8\\,y[n-1]+0.2\\,x[n]$ tem $a=0.8$ e $b=0.2$, logo $h[n]=0.2\\,(0.8)^{n}u[n]$. As duas respostas ao impulso somam 1: $3\\cdot\\tfrac13=1$, e $0.2/(1-0.8)=1$. Assim, uma entrada constante $c$ dá a saída $c\\sum_n h[n]=c$ depois que cada suavizador se estabiliza.'},
{t:'figrow', items:[
 {svg:()=>{const a=sm({xr:[-2.5,16.5],yr:[-0.05,0.45],xlabel:'n',ylabel:'h[n]',xtarget:5,ytarget:3});
   a.stem(D(n=>(n>=0&&n<=2)?1/3:0,-2,16),{color:C.h,r:2.4}); return a.svg();},
  cap:'Não recursivo: $h[n]=\\tfrac13\\bigl(\\delta[n]+\\delta[n-1]+\\delta[n-2]\\bigr)$ termina após três amostras.'},
 {svg:()=>{const a=sm({xr:[-2.5,16.5],yr:[-0.05,0.45],xlabel:'n',ylabel:'h[n]',xtarget:5,ytarget:3});
   a.stem(D(n=>n>=0?0.2*Math.pow(0.8,n):0,-2,16),{color:C.out,r:2.4}); return a.svg();},
  cap:'Recursivo: $h[n]=0.2\\,(0.8)^{n}u[n]$ nunca termina.'}
]},
{t:'ex', hd:'Exemplo 3.8', rows:[
 ['Dados','Um mostrador suaviza a leitura de um sensor com $y[n]=0.8\\,y[n-1]+0.2\\,x[n]$, em repouso. A leitura salta para 25 °C em $n=0$: $x[n]=25\\,u[n]$.'],
 ['Pedido','O valor mostrado $y[n]$.'],
 ['Método','O sistema é LIT, logo $y=x*h=25\\,(u*h)=25\\,s[n]$, em que $s$ é a resposta ao degrau. Encontre $s$ como a soma cumulativa de $h[n]=0.2\\,(0.8)^{n}u[n]$.'],
 ['Solução','Para $n<0$ nenhuma amostra de $h$ é incluída, logo $s[n]=0$. Para $n\\ge0$, aplique a soma geométrica finita com $a=0.2$, $r=0.8$, $m=0$: $$\\begin{aligned}s[n]&=\\sum_{k=0}^{n}0.2\\,(0.8)^{k}\\\\&=\\frac{0.2\\bigl(1-0.8^{\\,n+1}\\bigr)}{1-0.8}\\\\&=1-0.8^{\\,n+1}.\\end{aligned}$$ Logo $y[n]=25\\bigl(1-0.8^{\\,n+1}\\bigr)u[n]$ °C.'],
 ['Verificação','Execute a recursão a partir do repouso com $x[n]=25$: $y[0]=0.8\\cdot0+0.2\\cdot25=5$, e a fórmula dá $25(1-0.8)=5$. Em seguida, $y[1]=0.8\\cdot5+5=9$, e $25(1-0.64)=9$. Em seguida, $y[2]=0.8\\cdot9+5=12.2$, e $25(1-0.512)=12.2$. Quando $n\\to\\infty$, $0.8^{\\,n+1}\\to0$ e o mostrador se estabiliza em 25 °C.']
]},

{t:'h3', text:'Diagramas de blocos'},
{t:'p', text:'Uma equação de diferenças pode ser desenhada com três tipos de bloco: um somador, um ganho e um atrasador unitário $D$, cuja saída é sua entrada uma amostra depois. Para a equação de primeira ordem, a saída do somador é $y[n]$. O atrasador a retém por uma amostra, e o ganho $a$ a envia de volta ao somador:'},
{t:'eq', tex:'y[n]=\\underbrace{b\\,x[n]}_{\\text{caminho direto}}+\\underbrace{a\\,y[n-1]}_{\\text{realimentação}}.'},
{t:'fig', svg:()=>heads(P.blocks({w:900,h:240,items:[
  {t:'text',x:220,y:24,label:'tempo discreto',fs:13,color:C.slate},
  {t:'arrow',x1:10,y1:100,x2:70,y2:100},{t:'box',x:70,y:78,w:50,h:44,label:'b',tex:true},
  {t:'arrow',x1:120,y1:100,x2:176,y2:100},{t:'sum',x:190,y:100},{t:'arrow',x1:204,y1:100,x2:430,y2:100},
  {t:'line',d:'M340 100 V161'},{t:'box',x:315,y:170,w:50,h:44,label:'D',tex:true},
  {t:'line',d:'M315 192 H224'},{t:'box',x:165,y:170,w:50,h:44,label:'a',tex:true},{t:'line',d:'M190 170 V123'},
  {t:'text',x:40,y:86,label:'x[n]',tex:true,fs:15},{t:'text',x:395,y:86,label:'y[n]',tex:true,fs:15},
  {t:'text',x:268,y:180,label:'y[n-1]',tex:true,fs:14},
  {t:'text',x:680,y:24,label:'tempo contínuo',fs:13,color:C.slate},
  {t:'arrow',x1:470,y1:100,x2:530,y2:100},{t:'box',x:530,y:78,w:50,h:44,label:'b',tex:true},
  {t:'arrow',x1:580,y1:100,x2:636,y2:100},{t:'sum',x:650,y:100},{t:'arrow',x1:664,y1:100,x2:720,y2:100},
  {t:'box',x:720,y:78,w:56,h:44,label:'\\int',tex:true,fs:18},{t:'arrow',x1:776,y1:100,x2:892,y2:100},
  {t:'line',d:'M840 100 V192 H684'},{t:'box',x:625,y:170,w:50,h:44,label:'-a',tex:true},{t:'line',d:'M650 170 V123'},
  {t:'text',x:500,y:86,label:'x(t)',tex:true,fs:15},{t:'text',x:692,y:86,label:'y^{\\prime}(t)',tex:true,fs:14},
  {t:'text',x:860,y:86,label:'y(t)',tex:true,fs:15}
]}), ['M340,170 l-4.5,-9 h9 Z','M215,192 l9,-4.5 v9 Z','M190,114 l-4.5,9 h9 Z','M675,192 l9,-4.5 v9 Z','M650,114 l-4.5,9 h9 Z'])
  .replace(/<\/svg>\s*$/,`<circle cx="340" cy="100" r="3.5" fill="${C.ink}"/><circle cx="840" cy="100" r="3.5" fill="${C.ink}"/></svg>`),
 cap:'À esquerda: $y[n]=b\\,x[n]+a\\,y[n-1]$ com um somador, dois ganhos e um atrasador unitário. À direita: $y^{\\prime}(t)=b\\,x(t)-a\\,y(t)$, em que um integrador ocupa o lugar do atrasador.'},
{t:'p', text:'Toda equação de diferenças linear com coeficientes constantes pode ser desenhada com somadores, ganhos e atrasadores unitários. O diagrama também é um programa: uma passagem pelo laço calcula uma amostra. Com $x[n]=\\delta[n]$, $b=1$ e $a=\\tfrac12$, as passagens dão a resposta ao impulso do Exemplo 3.7:'},
{t:'table', cap:'A recursão $y[n]=x[n]+a\\,y[n-1]$ calculada uma amostra de cada vez, com $x[n]=\\delta[n]$ e $a=\\tfrac12$.', head:['$n$','$x[n]$','$y[n-1]$','$a\\,y[n-1]$','$y[n]=x[n]+a\\,y[n-1]$'], rows:[
 ['$0$','$1$','$0$','$0$','$1$'],
 ['$1$','$0$','$1$','$\\tfrac12$','$\\tfrac12$'],
 ['$2$','$0$','$\\tfrac12$','$\\tfrac14$','$\\tfrac14$'],
 ['$3$','$0$','$\\tfrac14$','$\\tfrac18$','$\\tfrac18$'],
 ['$4$','$0$','$\\tfrac18$','$\\tfrac1{16}$','$\\tfrac1{16}$']
]},
{t:'p', text:'Com $b=1$ e $a=1$ o diagrama calcula $y[n]=y[n-1]+x[n]$. Cada nova entrada é somada ao total acumulado até então, logo o sistema é o acumulador, com $h[n]=1^{n}u[n]=u[n]$.'},
{t:'p', text:'Em tempo contínuo, um integrador ocupa o lugar do atrasador. Para $y^{\\prime}(t)=b\\,x(t)-a\\,y(t)$, o somador forma $b\\,x-a\\,y$, que é $y^{\\prime}$. O integrador transforma $y^{\\prime}$ em $y$, e o ganho $-a$ realimenta $y$.'},

{t:'h3', text:'Uma equação diferencial de primeira ordem'},
{t:'p', text:'O correspondente em tempo contínuo da recursão de primeira ordem é'},
{t:'eq', tex:'\\frac{\\d y(t)}{\\d t}+2\\,y(t)=x(t).'},
{t:'p', text:'O repouso inicial é definido como em tempo discreto: se $x(t)=0$ para $t<t_0$, então $y(t)=0$ para $t<t_0$. Isso novamente torna o sistema causal e LIT.'},
{t:'p', text:'<b>A resposta ao impulso.</b> Coloque $x=\\delta$, logo $h^{\\prime}+2h=\\delta$. Para $t<0$ a entrada é zero e, em repouso, $h(t)=0$. Para $t>0$ o impulso também é zero, logo $h^{\\prime}=-2h$. Uma função cuja derivada é $-2$ vezes ela mesma é $A\\,e^{-2t}$, porque $\\frac{\\d}{\\d t}\\bigl(A\\,e^{-2t}\\bigr)=-2A\\,e^{-2t}$. Para encontrar $A$, integre os dois lados de $h^{\\prime}+2h=\\delta$ em um intervalo curto $-\\varepsilon<t<\\varepsilon$:'},
{t:'eq', tex:'\\begin{aligned}\\int_{-\\varepsilon}^{\\varepsilon}h^{\\prime}(t)\\,\\d t+2\\int_{-\\varepsilon}^{\\varepsilon}h(t)\\,\\d t&=\\int_{-\\varepsilon}^{\\varepsilon}\\delta(t)\\,\\d t\\\\h(\\varepsilon)-h(-\\varepsilon)+2\\int_{-\\varepsilon}^{\\varepsilon}h(t)\\,\\d t&=1.\\end{aligned}'},
{t:'p', text:'Aqui $h(-\\varepsilon)=0$ em repouso. A função $h$ não contém impulso: um impulso em $h$ poria um doublet em $h^{\\prime}$, e o lado direito não tem nenhum. Logo $h$ permanece finita, e sua integral no intervalo que encolhe tende a zero quando $\\varepsilon\\to0$. O que resta é $h(0^{+})=1$, que dá $A=1$ e'},
{t:'eqbox', cap:'Resposta ao impulso', tex:'h(t)=e^{-2t}u(t)'},
{t:'p', text:'Verifique por substituição. Use a regra do produto, a derivada $u^{\\prime}(t)=\\delta(t)$ do Capítulo 1 e a propriedade de amostragem $e^{-2t}\\delta(t)=e^{0}\\delta(t)=\\delta(t)$:'},
{t:'eq', tex:'\\begin{aligned}\\frac{\\d h}{\\d t}&=-2e^{-2t}u(t)+e^{-2t}\\delta(t)\\\\&=-2\\,h(t)+\\delta(t).\\end{aligned}'},
{t:'p', text:'Logo $h^{\\prime}+2h=\\delta$, com $h=0$ para $t<0$.'},
{t:'p', text:'<b>A resposta ao degrau.</b> Integre $h$. Para $t<0$, $s(t)=0$. Para $t>0$, use a primitiva $-\\tfrac12e^{-2\\tau}$:'},
{t:'eq', tex:'\\begin{aligned}s(t)&=\\int_{0}^{t}e^{-2\\tau}\\,\\d\\tau\\\\&=\\Bigl[-\\tfrac12e^{-2\\tau}\\Bigr]_{0}^{t}\\\\&=-\\tfrac12e^{-2t}+\\tfrac12=\\tfrac12\\bigl(1-e^{-2t}\\bigr).\\end{aligned}'},
{t:'p', text:'Verificação: para $t>0$, $s^{\\prime}+2s=e^{-2t}+\\bigl(1-e^{-2t}\\bigr)=1$, que é a entrada degrau. A saída se estabiliza em $\\tfrac12$.'},
{t:'p', text:'Os mesmos passos, com 2 substituído por qualquer $a>0$, dão, para $y^{\\prime}+a\\,y=x$ em repouso, $h(t)=e^{-at}u(t)$ e $s(t)=\\frac1a\\bigl(1-e^{-at}\\bigr)u(t)$. Um $a$ maior faz $h$ decair mais rápido e faz $s$ se estabilizar mais abaixo, em $1/a$. Por exemplo, $y^{\\prime}+5\\,y=x$ tem $h(t)=e^{-5t}u(t)$. Com um ganho de entrada $b$, como em $y^{\\prime}+a\\,y=b\\,x$, a linearidade multiplica as duas respostas por $b$. O circuito RC da Seção 2.1 tem $a=b=1/RC$, logo sua resposta ao impulso é $h(t)=\\frac{1}{RC}\\,e^{-t/RC}u(t)$. O Capítulo 5 reencontra esses sistemas a partir de sua resposta em frequência.'},
{t:'fig', svg:()=>{const c=2;
  const a=ax({xr:[-0.5,3.2],yr:[-0.08,1.18],xlabel:'t',ylabel:'\\text{amplitude}',h:180,pad:{l:50,r:20,t:14,b:32},xtarget:8,ytarget:3});
  a.hline(1/c,{color:C.coral,dash:'4 4'});
  a.curve(t=>t>=0?Math.exp(-c*t):0,{color:C.h,n:1200}); a.curve(t=>t>=0?(1-Math.exp(-c*t))/c:0,{color:C.out,n:1200});
  a.note(1.9,0.07,'h(t)=e^{-2t}u(t)',{tex:true,color:C.h,fs:14}); a.note(1.6,0.64,'s(t)=\\tfrac12\\bigl(1-e^{-2t}\\bigr)',{tex:true,color:C.out,fs:14});
  return a.svg();},
 cap:'A resposta ao impulso e a resposta ao degrau de $y^{\\prime}+2y=x$ em repouso. A resposta ao degrau se estabiliza em $\\tfrac12$, a linha tracejada.'},
{t:'ex', hd:'Exemplo 3.9', rows:[
 ['Dados','Um carro arranca contra o arrasto: $10\\,\\dfrac{\\d v}{\\d t}+v=30\\,u(t)$, com $t$ em segundos e $v$ em m/s, em repouso.'],
 ['Pedido','A velocidade $v(t)$.'],
 ['Método','Divida por 10 para chegar à forma $v^{\\prime}+a\\,v=x$. A entrada é então um degrau multiplicado por uma constante, logo a saída é o mesmo múltiplo da resposta ao degrau.'],
 ['Solução','Dividir por 10 dá $v^{\\prime}+0.1\\,v=3\\,u(t)$, logo $a=0.1$. A resposta ao degrau de $v^{\\prime}+0.1\\,v=x$ é $s(t)=\\frac{1}{0.1}\\bigl(1-e^{-0.1t}\\bigr)u(t)$. Pela linearidade, a entrada $3\\,u(t)$ dá $$\\begin{aligned}v(t)&=3\\,s(t)\\\\&=\\frac{3}{0.1}\\bigl(1-e^{-0.1t}\\bigr)u(t)\\\\&=30\\bigl(1-e^{-t/10}\\bigr)u(t)\\ \\text{m/s}.\\end{aligned}$$'],
 ['Verificação','Substitua na equação original para $t>0$: $10\\cdot\\frac{30}{10}e^{-t/10}+30-30\\,e^{-t/10}=30$. A velocidade começa em 0 e se estabiliza em 30 m/s. Depois de uma constante de tempo, $v(10)=30(1-e^{-1})\\approx18.96$ m/s.']
]},
{t:'figrow', items:[
 {svg:()=>{const a=sm({xr:[-1,20],yr:[0,29],xlabel:'n',ylabel:'y[n]',xtarget:5,ytarget:3});
   a.hline(25,{color:C.coral,dash:'4 4'}); a.stem(D(n=>n>=0?25*(1-Math.pow(0.8,n+1)):0,-1,20),{color:C.out,r:2.4}); return a.svg();},
  cap:'Exemplo 3.8: $y[n]=25\\bigl(1-0.8^{\\,n+1}\\bigr)u[n]$ se estabiliza em 25 °C.'},
 {svg:()=>{const a=sm({xr:[-2,40],yr:[-2,34],xlabel:'t',ylabel:'v(t)',xtarget:4,ytarget:3});
   a.hline(30,{color:C.coral,dash:'4 4'}); a.curve(t=>t>=0?30*(1-Math.exp(-t/10)):0,{color:C.out,n:1200}); return a.svg();},
  cap:'Exemplo 3.9: $v(t)=30\\bigl(1-e^{-t/10}\\bigr)$ m/s se estabiliza em 30 m/s.'}
]},

{t:'h2', num:'3.6', text:'Resumo'},
{t:'table', cap:'Os resultados do Capítulo 3.', head:['Resultado','Enunciado'], rows:[
 ['Resposta ao impulso','A saída $h$ quando a entrada é $\\delta[n]$, ou $\\delta(t)$.'],
 ['Representação','$x[n]=\\sum_k x[k]\\,\\delta[n-k]$, e $x(t)=\\int x(\\tau)\\,\\delta(t-\\tau)\\,\\d\\tau$.'],
 ['Convolução','$y[n]=\\sum_k x[k]\\,h[n-k]$ e $y(t)=\\int x(\\tau)\\,h(t-\\tau)\\,\\d\\tau$, somente para sistemas LIT.'],
 ['Construção de $h[n-k]$','Refletir, depois deslocar. A amostra $h[0]$ fica em $k=n$. Sem a reflexão, a soma é uma correlação.'],
 ['Três verificações','Continuidade em cada fronteira. Os suportes se somam. As áreas, ou as somas, se multiplicam.'],
 ['Interconexões','Paralelo: $h_1+h_2$. Cascata: $h_1*h_2$, em qualquer ordem, somente para sistemas LIT.'],
 ['Sem memória, causal','Sem memória se e somente se $h=a\\,\\delta$. Causal se e somente se $h=0$ para tempo negativo.'],
 ['Estável no sentido BIBO','Se e somente se $\\sum_k|h[k]|<\\infty$, ou $\\int|h(t)|\\,\\d t<\\infty$.'],
 ['Resposta ao degrau','$s=h*u$, a soma cumulativa ou a integral cumulativa de $h$. De volta a $h$: $h[n]=s[n]-s[n-1]$ e $h(t)=s^{\\prime}(t)$.'],
 ['Equações de diferenças','Em repouso inicial o sistema é causal e LIT. $y[n]=a\\,y[n-1]+x[n]$ tem $h[n]=a^{n}u[n]$.']
]},
{t:'box', kind:'ok', html:'<span class="t">Onde começa o Capítulo 4</span>Coloque $x(t)=e^{j\\omega t}$ na segunda forma da integral de convolução: $$\\begin{aligned}y(t)&=\\int_{-\\infty}^{\\infty}h(\\tau)\\,e^{j\\omega(t-\\tau)}\\,\\d\\tau\\\\&=e^{j\\omega t}\\int_{-\\infty}^{\\infty}h(\\tau)\\,e^{-j\\omega\\tau}\\,\\d\\tau.\\end{aligned}$$ A integral não depende de $t$. A saída é a entrada multiplicada por um número, logo uma exponencial complexa passa por um sistema LIT sem mudar de forma.'},

{t:'h3', text:'Exercícios'},
{t:'q', n:'3.1', text:'Calcule $\\{1,2,3\\}*\\{1,-1\\}$ com as duas sequências começando em $n=0$ e confira sua resposta com a regra das somas.', ans:'$\\{1,1,1,-3\\}$; as somas se multiplicam: $6\\times0=0$.'},
{t:'q', n:'3.2', text:'Seja $h[n]=\\left(\\tfrac13\\right)^{n}u[n]$. O sistema é estável? É causal? É sem memória?', ans:'Estável ($\\sum|h|=3/2$), causal, com memória.'},
{t:'q', n:'3.3', text:'Encontre $y(t)=u(t)*u(t)$ e esboce-o. Essa é a resposta ao degrau do integrador.', ans:'$y(t)=t\\,u(t)$.'},
{t:'q', n:'3.4', text:'Dois sistemas com $h_1[n]=\\delta[n]+\\delta[n-1]$ e $h_2[n]=\\delta[n]-\\delta[n-1]$ são ligados em cascata. Encontre a resposta ao impulso da cascata.', ans:'$\\delta[n]-\\delta[n-2]$.'},
{t:'q', n:'3.5', text:'$x(t)=1$ em $0<t<3$ e $h(t)=t$ em $0<t<2$. Liste as fronteiras entre casos antes de calcular qualquer coisa e depois encontre $y(t)$. A janela agora é mais larga que a rampa, o que muda o caso do meio.', ans:'Fronteiras em $t=0,2,3,5$; cinco casos. $y=0$, $\\tfrac12t^{2}$, $2$, $2-\\tfrac12(t-3)^{2}$, $0$.'},
{t:'q', n:'3.6', text:'Um sistema LIT causal tem a resposta ao degrau $s(t)=\\bigl(1-e^{-3t}\\bigr)u(t)$. Encontre $h(t)$.', ans:'$h(t)=3\\,e^{-3t}u(t)$.'},
{t:'q', n:'3.7', text:'Encontre a resposta ao impulso de $y[n]=0.9\\,y[n-1]+x[n]$ em repouso inicial. O sistema é estável no sentido BIBO?', ans:'$h[n]=0.9^{\\,n}u[n]$. Estável: $\\sum_n|h[n]|=10$.'}
];
})();
