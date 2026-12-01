/* Course notes — Chapter 4, Fourier series */
(function(){
const P=PLOT, C=P.COL;
const D=(f,a,b)=>{const o=[];for(let n=Math.ceil(a);n<=b;n++)o.push([n,f(n)]);return o;};
const ax=o=>P.Axes(Object.assign({w:700,h:200,pad:{l:52,r:22,t:24,b:32},xtarget:8,ytarget:3,yticksLeft:true},o));
/* one figure of a two-figure row, and one of a three-figure row */
const ax2=o=>ax(Object.assign({w:340,h:180,pad:{l:46,r:16,t:18,b:30},xtarget:5,ytarget:3},o));
const ax3=o=>ax(Object.assign({w:225,h:160,pad:{l:42,r:12,t:16,b:28},xtarget:3,ytarget:3},o));
/* the periodic rectangular wave: 1 on |t| < T1, 0 out to T/2, period T */
const rectWave=(t,T,T1)=>{const u=t-T*Math.round(t/T);return Math.abs(u)<T1?1:0;};
const rectPS=(t,N,T,T1)=>{let s=2*T1/T;
  for(let k=1;k<=N;k++) s+=2*Math.sin(2*Math.PI*k*T1/T)/(Math.PI*k)*Math.cos(2*Math.PI*k*t/T);
  return s;};
/* the sawtooth x(t) = t on -T/2 < t < T/2, and its partial sum */
const sawWave=(t,T)=>t-T*Math.round(t/T);
const sawPS=(t,N,T)=>{let s=0;
  for(let k=1;k<=N;k++) s+=-(T/(k*Math.PI))*Math.cos(k*Math.PI)*Math.sin(2*Math.PI*k*t/T);
  return s;};
const dtRect=(k,N,N1)=>{const r=k/N;
  if(Math.abs(r-Math.round(r))<1e-12) return (2*N1+1)/N;
  return Math.sin(2*Math.PI*k*(N1+0.5)/N)/(N*Math.sin(Math.PI*k/N));};
/* rectangular-wave coefficients for T0 = 4 T1 */
const aq=k=>k===0?0.5:Math.sin(Math.PI*k/2)/(Math.PI*k);
/* discrete sawtooth x[n] = n on -5..5, N = 11: a_k = -j S(k) */
const sawS=k=>{let s=0;for(let m=1;m<=5;m++) s+=(2*m/11)*Math.sin(2*Math.PI*k*m/11);return s;};
const wrap=p=>{while(p>Math.PI+1e-9)p-=2*Math.PI;while(p<-Math.PI-1e-9)p+=2*Math.PI;return p;};
const PI2=[-Math.PI/2,0,Math.PI/2];
/* A frequency axis is read in multiples of pi: the ticks sit at rational
   multiples of pi and are labelled in that form. Tick numbers stay plain text. */
const PI=Math.PI;
const piTick=v=>{const r=v/PI;
  if(Math.abs(r)<1e-9) return '0';
  for(const den of [1,2,3,4,6,8,12]){const num=r*den;
    if(Math.abs(num-Math.round(num))<1e-7){
      const k=Math.round(num), sg=k<0?'-':'', m=Math.abs(k), head=m===1?'π':m+'π';
      return den===1?sg+head:sg+head+'/'+den;}}
  return P.fmt(v,2);};
const wTicks=(lo,hi,step)=>{const o=[];
  for(let k=Math.ceil(lo/step-1e-9);k<=hi/step+1e-9;k++) o.push(k*step); return o;};
/* the mean-removed running integral of the T0 = 2, T1 = 0.5 rectangular wave */
const triI=t=>{const u=t-2*Math.round(t/2);return Math.abs(u)<0.5?0.5*u:(u>0?0.25-0.5*(u-0.5):-0.25-0.5*(u+0.5));};

window.C4 = [
{t:'page'},

{t:'h1', num:'CAPÍTULO 4', text:'Série de Fourier'},
{t:'p', lead:true, text:'A série de Fourier é usada para encontrar a resposta de um sistema linear invariante no tempo (LIT) a um sinal periódico. Um sistema LIT devolve cada exponencial complexa na mesma forma e a multiplica por um único número complexo. Quando um sinal periódico é escrito como uma soma dessas exponenciais, a convolução se torna uma multiplicação para cada harmônica. O capítulo tem duas equações centrais: a equação de síntese, que constrói o sinal a partir de seus coeficientes, e a equação de análise, que encontra os coeficientes a partir do sinal.'},
{t:'eqbox', cap:'O capítulo em duas linhas',
 tex:['x(t)=\\sum_{k=-\\infty}^{\\infty}a_k\\,e^{jk\\omega_0t}\\qquad\\text{(síntese)}',
      'a_k=\\frac{1}{T_0}\\int_{T_0}x(t)\\,e^{-jk\\omega_0t}\\,\\d t\\qquad\\text{(análise)}'],
 after:'A resposta em frequência de um sistema diz como ele altera cada frequência. Multiplique cada coeficiente da entrada pela resposta em frequência na sua harmônica para obter o coeficiente da saída.'},

/* ================================================================ 4.1 */
{t:'h2', num:'4.1', text:'A propriedade de autofunção'},
{t:'p', text:'Esta seção mostra por que as exponenciais complexas são os blocos básicos da análise de sistemas LIT. O resultado é curto, e o restante do capítulo depende dele.'},
{t:'box', hd:'Definição', html:'Um sinal é uma <b>autofunção</b> de um sistema quando a saída é esse mesmo sinal multiplicado por uma constante. A constante é o <b>autovalor</b>.'},
{t:'h3', text:'Tempo contínuo'},
{t:'p', text:'Coloque $x(t)=e^{st}$, com $s$ um número complexo qualquer, na integral de convolução, cujos limites são $-\\infty$ e $\\infty$. Depois separe a exponencial com $e^{s(t-\\tau)}=e^{st}e^{-s\\tau}$. O fator $e^{st}$ não depende de $\\tau$, então ele sai da integral.'},
{t:'eq', tex:'\\begin{aligned}y(t)&=\\int_{-\\infty}^{\\infty}h(\\tau)\\,x(t-\\tau)\\,\\d\\tau\\\\&=\\int_{-\\infty}^{\\infty}h(\\tau)\\,e^{s(t-\\tau)}\\,\\d\\tau\\\\&=\\int_{-\\infty}^{\\infty}h(\\tau)\\,e^{st}e^{-s\\tau}\\,\\d\\tau\\\\&=e^{st}\\underbrace{\\int_{-\\infty}^{\\infty}h(\\tau)\\,e^{-s\\tau}\\,\\d\\tau}_{H(s)}.\\end{aligned}'},
{t:'p', text:'A integral que resta não depende de $t$. Ela é um número complexo para cada valor de $s$. Chamamos esse número de $H(s)$, o autovalor do sistema para a autofunção $e^{st}$.'},
{t:'h3', text:'Tempo discreto'},
{t:'p', text:'Os mesmos passos valem em tempo discreto. Coloque $x[n]=z^{n}$, com $z$ um número complexo qualquer, na soma de convolução e use $z^{n-k}=z^{n}z^{-k}$. O fator $z^{n}$ não depende de $k$, então ele sai da soma.'},
{t:'eq', tex:'\\begin{aligned}y[n]&=\\sum_{k=-\\infty}^{\\infty}h[k]\\,x[n-k]\\\\&=\\sum_{k=-\\infty}^{\\infty}h[k]\\,z^{n-k}\\\\&=\\sum_{k=-\\infty}^{\\infty}h[k]\\,z^{n}z^{-k}\\\\&=z^{n}\\underbrace{\\sum_{k=-\\infty}^{\\infty}h[k]\\,z^{-k}}_{H(z)}.\\end{aligned}'},
{t:'eqbox', cap:'Propriedade de autofunção',
 tex:['e^{st}\\;\\to\\;h(t)\\;\\to\\;H(s)\\,e^{st},\\qquad H(s)=\\int_{-\\infty}^{\\infty}h(\\tau)\\,e^{-s\\tau}\\,\\d\\tau',
      'z^{n}\\;\\to\\;h[n]\\;\\to\\;H(z)\\,z^{n},\\qquad H(z)=\\sum_{k=-\\infty}^{\\infty}h[k]\\,z^{-k}'],
 after:'Mantenha as duas afirmações separadas. A saída de tempo discreto é uma sequência, $y[n]=H(z)\\,z^{n}$. Uma linha de tempo discreto não contém $t$ nem $s$.'},
{t:'fig', svg:()=>P.blocks({w:700,h:170,items:[
  {t:'arrow',x1:60,y1:60,x2:250,y2:60},{t:'box',x:250,y:36,w:150,h:48,label:'h(t)',tex:true},
  {t:'arrow',x1:400,y1:60,x2:600,y2:60},
  {t:'text',x:150,y:48,label:'e^{st}',tex:true,fs:15,color:'#14707F'},
  {t:'text',x:500,y:48,label:'H(s)e^{st}',tex:true,fs:15,color:'#4A7A46'},
  {t:'arrow',x1:60,y1:135,x2:250,y2:135},{t:'box',x:250,y:111,w:150,h:48,label:'h[n]',tex:true},
  {t:'arrow',x1:400,y1:135,x2:600,y2:135},
  {t:'text',x:150,y:123,label:'z^{n}',tex:true,fs:15,color:'#14707F'},
  {t:'text',x:500,y:123,label:'H(z)z^{n}',tex:true,fs:15,color:'#4A7A46'}
]}), cap:'As afirmações de tempo contínuo e de tempo discreto, lado a lado.'},
{t:'p', text:'Faça $s=j\\omega$ e $z=e^{j\\omega}$ com $\\omega$ real. Isso dá as duas <b>respostas em frequência</b>, $H(j\\omega)$ em rad/s e $H(e^{j\\omega})$ em rad/amostra. Cada uma diz o que o sistema faz com a exponencial complexa de frequência $\\omega$. A resposta em frequência de tempo discreto se repete a cada $2\\pi$ em $\\omega$, porque $k$ é inteiro e, portanto, $e^{-j2\\pi k}=1$:'},
{t:'eq', tex:'\\begin{aligned}H\\bigl(e^{j(\\omega+2\\pi)}\\bigr)&=\\sum_{k=-\\infty}^{\\infty}h[k]\\,e^{-j(\\omega+2\\pi)k}\\\\&=\\sum_{k=-\\infty}^{\\infty}h[k]\\,e^{-j\\omega k}\\,e^{-j2\\pi k}\\\\&=\\sum_{k=-\\infty}^{\\infty}h[k]\\,e^{-j\\omega k}=H(e^{j\\omega}).\\end{aligned}'},
{t:'p', text:'A resposta em frequência de tempo contínuo não tem essa regra, porque $\\tau$ não está restrito a inteiros.'},

{t:'ex', hd:'Exemplo 4.1 — um cosseno através de $h(t)=e^{-t}u(t)$', rows:[
 ['Dados','Um sistema LIT com $h(t)=e^{-t}u(t)$ e a entrada $x(t)=\\cos 2t$.'],
 ['Pedido','A saída, e se $\\cos 2t$ é uma autofunção desse sistema.'],
 ['Método','Um cosseno não é, ele próprio, uma exponencial complexa. Escreva-o como duas exponenciais com a relação de Euler, $\\cos\\theta=\\tfrac12(e^{j\\theta}+e^{-j\\theta})$. Cada exponencial é uma autofunção, então multiplique cada uma pelo seu próprio autovalor e some os dois resultados.'],
 ['Solução','Primeiro a resposta em frequência. Substitua $h$ na definição. O degrau $u(\\tau)$ torna o limite inferior igual a zero, e as duas exponenciais se combinam numa só: $$\\begin{aligned}H(j\\omega)&=\\int_{-\\infty}^{\\infty}e^{-\\tau}u(\\tau)\\,e^{-j\\omega\\tau}\\,\\d\\tau=\\int_{0}^{\\infty}e^{-(1+j\\omega)\\tau}\\,\\d\\tau\\\\&=\\left[\\frac{e^{-(1+j\\omega)\\tau}}{-(1+j\\omega)}\\right]_{0}^{\\infty}=\\frac{0-1}{-(1+j\\omega)}=\\frac{1}{1+j\\omega}.\\end{aligned}$$ O limite superior dá zero porque $|e^{-(1+j\\omega)\\tau}|=e^{-\\tau}\\to0$. Em $\\omega=2$ rad/s, $H(j2)=1/(1+j2)$. Sua magnitude é $1/\\sqrt{1+2^{2}}=1/\\sqrt5=0.447$ e sua fase é $-\\arctan2=-1.107$ rad. Em $\\omega=-2$, $H(-j2)=1/(1-j2)$, que é o complexo conjugado: $0.447\\,e^{+j1.107}$. Agora passe cada metade do cosseno pelo sistema: $$\\begin{aligned}\\cos 2t&=\\tfrac12e^{j2t}+\\tfrac12e^{-j2t}\\\\&\\to\\tfrac12H(j2)\\,e^{j2t}+\\tfrac12H(-j2)\\,e^{-j2t}\\\\&=\\tfrac12(0.447)\\,e^{j(2t-1.107)}+\\tfrac12(0.447)\\,e^{-j(2t-1.107)}\\\\&=0.447\\cos(2t-1.107).\\end{aligned}$$ A última linha usa $e^{j\\theta}+e^{-j\\theta}=2\\cos\\theta$. A saída tem a frequência da entrada. Só a amplitude e a fase mudam. A saída não é uma constante vezes $\\cos 2t$, por causa da fase $-1.107$ rad. Logo $\\cos 2t$ não é uma autofunção desse sistema. As duas exponenciais $e^{j2t}$ e $e^{-j2t}$ são.'],
 ['Verificação','Calcule a convolução diretamente em $t=0$: $y(0)=\\int_0^{\\infty}e^{-\\tau}\\cos(-2\\tau)\\,\\d\\tau=\\operatorname{Re}\\int_0^{\\infty}e^{-(1-j2)\\tau}\\,\\d\\tau=\\operatorname{Re}\\frac{1}{1-j2}=\\operatorname{Re}\\frac{1+j2}{5}=0.2$. A fórmula dá $0.447\\cos(-1.107)=0.447\\times0.447=0.2$, já que $\\cos(\\arctan2)=1/\\sqrt5$.']
]},
{t:'fig', svg:()=>{const a=ax({xr:[0,8],yr:[-1.3,1.6],xlabel:'t',ylabel:'\\text{amplitude}',xtarget:8});
  a.curve(t=>Math.cos(2*t),{color:C.in,dash:'9 6',n:900});
  a.curve(t=>Math.cos(2*t-Math.atan(2))/Math.sqrt(5),{color:C.out,n:900});
  return a.svg();},
 cap:'A entrada $\\cos 2t$ (tracejada) e a saída $0.447\\cos(2t-1.107)$ (contínua) do Exemplo 4.1. A frequência se mantém; a amplitude e a fase mudam.'},

{t:'ex', hd:'Exemplo 4.2 — uma sequência cossenoidal através da média de dois pontos', rows:[
 ['Dados','O sistema $y[n]=\\tfrac12x[n]+\\tfrac12x[n-1]$, com as entradas $x[n]=\\cos(2\\pi n/3)$ e $x[n]=(-1)^{n}$.'],
 ['Pedido','As duas saídas.'],
 ['Método','A resposta ao impulso é $h[n]=\\tfrac12\\delta[n]+\\tfrac12\\delta[n-1]$. Encontre $H(e^{j\\omega})$ pela definição. Escreva o cosseno como duas exponenciais. Escreva $(-1)^{n}$ como $z^{n}$ com $z=-1$.'],
 ['Solução','Só $k=0$ e $k=1$ contribuem para a soma. Ponha $e^{-j\\omega/2}$ em evidência e use $e^{j\\theta}+e^{-j\\theta}=2\\cos\\theta$: $$\\begin{aligned}H(e^{j\\omega})&=\\sum_{k=-\\infty}^{\\infty}h[k]\\,e^{-j\\omega k}=\\tfrac12+\\tfrac12e^{-j\\omega}\\\\&=\\tfrac12e^{-j\\omega/2}\\bigl(e^{j\\omega/2}+e^{-j\\omega/2}\\bigr)=e^{-j\\omega/2}\\cos(\\omega/2).\\end{aligned}$$ Em $\\omega=2\\pi/3$ rad/amostra, $\\cos(\\pi/3)=\\tfrac12$, logo $H(e^{j2\\pi/3})=\\tfrac12e^{-j\\pi/3}$ e $H(e^{-j2\\pi/3})=\\tfrac12e^{+j\\pi/3}$. Então $$\\begin{aligned}\\cos\\!\\left(\\tfrac{2\\pi n}{3}\\right)&=\\tfrac12e^{j2\\pi n/3}+\\tfrac12e^{-j2\\pi n/3}\\\\&\\to\\tfrac12\\cdot\\tfrac12e^{-j\\pi/3}e^{j2\\pi n/3}+\\tfrac12\\cdot\\tfrac12e^{j\\pi/3}e^{-j2\\pi n/3}\\\\&=\\tfrac12\\cos\\!\\left(\\tfrac{2\\pi n}{3}-\\tfrac{\\pi}{3}\\right).\\end{aligned}$$ Para a segunda entrada, $(-1)^{n}=z^{n}$ com $z=-1$. O autovalor é $H(-1)=\\tfrac12+\\tfrac12(-1)^{-1}=\\tfrac12-\\tfrac12=0$, logo $y[n]=0$ para todo $n$.'],
 ['Verificação','Aplique a regra diretamente em $n=0$: $y[0]=\\tfrac12\\cos0+\\tfrac12\\cos(-2\\pi/3)=\\tfrac12-\\tfrac14=\\tfrac14$. A fórmula dá $\\tfrac12\\cos(-\\pi/3)=\\tfrac14$. Para $(-1)^{n}$, a regra dá $\\tfrac12(-1)^{n}+\\tfrac12(-1)^{n-1}=0$.']
]},
{t:'figrow', n:2, items:[
 {svg:()=>{const a=ax2({xr:[-1,13],yr:[-1.3,1.45],xlabel:'n',ylabel:'x[n]'});
   a.stem(D(n=>Math.cos(2*Math.PI*n/3),-1,13),{color:C.in,r:3}); return a.svg();},
  cap:'A entrada $x[n]=\\cos(2\\pi n/3)$.'},
 {svg:()=>{const a=ax2({xr:[-1,13],yr:[-1.3,1.45],xlabel:'n',ylabel:'y[n]'});
   a.stem(D(n=>0.5*Math.cos(2*Math.PI*n/3-Math.PI/3),-1,13),{color:C.out,r:3}); return a.svg();},
  cap:'A saída $\\tfrac12\\cos(2\\pi n/3-\\pi/3)$: a mesma frequência.'}
]},

{t:'h3', text:'Uma soma de autofunções'},
{t:'p', text:'Agora seja a entrada uma soma de exponenciais complexas, $x(t)=\\sum_k a_k e^{s_kt}$. O sistema é linear, então cada termo passa pelo sistema separadamente e as saídas se somam. A propriedade de autofunção multiplica o termo $k$ por $H(s_k)$:'},
{t:'eqbox', cap:'Superposição de autofunções',
 tex:['x(t)=\\sum_{k}a_k\\,e^{s_kt}\\;\\longrightarrow\\;y(t)=\\sum_{k}a_k\\,H(s_k)\\,e^{s_kt}',
      'x[n]=\\sum_{k}a_k\\,z_k^{\\,n}\\;\\longrightarrow\\;y[n]=\\sum_{k}a_k\\,H(z_k)\\,z_k^{\\,n}'],
 after:'Nenhuma convolução é necessária. A saída exige uma multiplicação para cada termo. Por exemplo, $x(t)=2e^{jt}+e^{j3t}$ com $H(j1)=0.5$ e $H(j3)=0$ dá $y(t)=2(0.5)\\,e^{jt}+1(0)\\,e^{j3t}=e^{jt}$.'},
{t:'fig', svg:()=>{const items=[];
  [1,2,3].forEach((i,j)=>{const y=34+j*56;
    items.push({t:'text',x:70,y:y+6,label:'a_'+i+'e^{s_'+i+'t}',anchor:'start',tex:true,fs:15,color:'#14707F'},
      {t:'arrow',x1:170,y1:y,x2:280,y2:y},{t:'box',x:280,y:y-20,w:110,h:40,label:'H(s)',tex:true},
      {t:'arrow',x1:390,y1:y,x2:470,y2:y},
      {t:'text',x:480,y:y+6,label:'a_'+i+'H(s_'+i+')e^{s_'+i+'t}',anchor:'start',tex:true,fs:15,color:'#4A7A46'});});
  return P.blocks({w:700,h:180,items});},
 cap:'Cada exponencial passa pelo sistema separadamente. A superposição então soma as três saídas.'},

{t:'ex', hd:'Exemplo 4.3 — um atraso puro', rows:[
 ['Dados','Um sistema LIT com $y(t)=x(t-3)$.'],
 ['Pedido','A saída para $x(t)=e^{j2t}$ e para $x(t)=\\cos4t+\\cos7t$, usando apenas autofunções.'],
 ['Método','As entradas são exponenciais complexas ou somas delas, então o método das autofunções se aplica. Escreva $h(t)$ a partir da regra, encontre $H(s)$ pela definição e multiplique cada exponencial pelo seu próprio autovalor.'],
 ['Solução','Um atraso de 3 s é a convolução com $\\delta(t-3)$, porque $x(t)*\\delta(t-3)=x(t-3)$. Logo $h(t)=\\delta(t-3)$. Coloque isso na definição de $H(s)$. A propriedade de peneiramento substitui $\\tau$ por $3$ na exponencial: $$H(s)=\\int_{-\\infty}^{\\infty}\\delta(\\tau-3)\\,e^{-s\\tau}\\,\\d\\tau=e^{-3s}.$$ Para $x(t)=e^{j2t}$, o expoente dá $s=j2$, logo $$y(t)=H(j2)\\,e^{j2t}=e^{-j6}e^{j2t}=e^{j2(t-3)}.$$ Para os cossenos, primeiro escreva cada um como duas exponenciais com a relação de Euler. Depois multiplique cada exponencial pelo seu próprio autovalor. Para $\\cos4t$, os dois valores de $s$ são $\\pm j4$, com $H(j4)=e^{-j12}$ e $H(-j4)=e^{+j12}$: $$\\begin{aligned}\\cos4t&=\\tfrac12e^{j4t}+\\tfrac12e^{-j4t}\\\\&\\to\\tfrac12e^{-j12}e^{j4t}+\\tfrac12e^{j12}e^{-j4t}\\\\&=\\tfrac12e^{j4(t-3)}+\\tfrac12e^{-j4(t-3)}\\\\&=\\cos\\bigl(4(t-3)\\bigr).\\end{aligned}$$ Os mesmos passos com $s=\\pm j7$ e $H(\\pm j7)=e^{\\mp j21}$ dão $\\cos\\bigl(7(t-3)\\bigr)$. O sistema é linear, então as duas saídas se somam: $$y(t)=\\cos\\bigl(4(t-3)\\bigr)+\\cos\\bigl(7(t-3)\\bigr).$$'],
 ['Verificação','Aplique $y(t)=x(t-3)$ diretamente às duas entradas. As respostas coincidem. Note também que $|H(j\\omega)|=|e^{-j3\\omega}|=1$ e $\\angle H(j\\omega)=-3\\omega$. Um atraso não altera nenhuma amplitude. Ele acrescenta uma fase proporcional à frequência: em $\\omega=2$ rad/s, o atraso de fase é $2\\times3=6$ rad.']
]},
{t:'figrow', n:2, items:[
 {svg:()=>{const a=ax2({xr:[-1,9],yr:[-1.3,1.6],xlabel:'t',ylabel:'\\text{amplitude}'});
   a.curve(t=>Math.cos(2*t),{color:C.in,dash:'9 6',n:900});
   a.curve(t=>Math.cos(2*(t-3)),{color:C.out,n:900}); return a.svg();},
  cap:'$\\cos 2t$ (tracejada) e $\\cos\\bigl(2(t-3)\\bigr)$ (contínua).'},
 {svg:()=>{const a=ax2({xr:[-1,8],yr:[-2.4,2.4],xlabel:'t',ylabel:'\\text{amplitude}'});
   a.curve(t=>Math.cos(4*t)+Math.cos(7*t),{color:C.in,dash:'6 5',n:1600,opacity:.6});
   a.curve(t=>Math.cos(4*(t-3))+Math.cos(7*(t-3)),{color:C.out,n:1600}); return a.svg();},
  cap:'$x(t)=\\cos4t+\\cos7t$ (tracejada) e a saída atrasada (contínua).'}
]},
{t:'p', text:'A próxima tarefa é escrever um sinal como uma soma de exponenciais complexas. Para um sinal periódico, o restante deste capítulo faz exatamente isso. Uma senoide é a única entrada cuja forma um sistema LIT preserva, então um número complexo em cada frequência descreve o sistema inteiro.'},

/* ================================================================ 4.2 */
{t:'h2', num:'4.2', text:'Síntese e análise'},
{t:'h3', text:'Quais sinais periódicos têm uma série'},
{t:'p', text:'Nem todo sinal periódico pode ser escrito como uma soma de exponenciais complexas. As três condições a seguir garantem que ele pode. Seja $x(t)=x(t+T_0)$ para todo $t$.'},
{t:'ol', items:[
 'Num período, $x$ é absolutamente integrável: $\\int_{T_0}|x(t)|\\,\\d t<\\infty$.',
 'Em qualquer intervalo finito, $x$ tem somente um número finito de máximos e mínimos.',
 'Em qualquer intervalo finito, $x$ tem somente um número finito de saltos, e cada salto é finito.'
]},
{t:'box', kind:'ok', hd:'Suficientes, não necessárias', html:'Estas são as <b>condições de Dirichlet</b>. Um sinal que satisfaz as três tem uma série de Fourier. A série é igual a $x(t)$ onde quer que $x$ seja contínuo. Num salto, ela é igual ao ponto médio do salto. Um sinal que viola uma condição ainda pode ter uma série: as condições garantem, mas não excluem.'},
{t:'p', text:'As três condições testam coisas diferentes. Cada sinal abaixo tem período 1 ou 4, satisfaz as condições anteriores e viola uma. O sinal $x(t)=1/t$ para $0<t\\le1$ viola a primeira, porque $\\int_0^1 \\d t/t$ diverge. O sinal $\\sin(2\\pi/t)$ para $0<t\\le1$ tem $|x|\\le1$, então sua área é finita, mas ele oscila infinitas vezes perto de $t=0$: ele viola somente a segunda. Uma escada cujos degraus caem à metade em altura e em largura viola somente a terceira. Sua área num período é $2+\\tfrac12+\\tfrac18+\\dots=2/(1-\\tfrac14)=8/3$, que é finita, mas ela tem infinitos saltos. Todo sinal deste capítulo, inclusive ondas quadradas, dentes de serra, trens de impulsos e somas de senoides, satisfaz as três condições.'},
{t:'figrow', n:3, items:[
 {svg:()=>{const a=ax3({xr:[0,3.2],yr:[-0.3,3.3],xlabel:'t',ylabel:'x(t)'});
   a.curve(t=>{const u=t-Math.floor(t);return u<1e-4?NaN:1/u;},{color:C.err,n:4000}); return a.svg();},
  cap:'$1/t$: a condição 1 falha.'},
 {svg:()=>{const a=ax3({xr:[0,3.2],yr:[-1.4,1.6],xlabel:'t',ylabel:'x(t)'});
   a.curve(t=>{const u=t-Math.floor(t);return u<1e-4?0:Math.sin(2*Math.PI/u);},{color:C.err,n:6000}); return a.svg();},
  cap:'$\\sin(2\\pi/t)$: a condição 2 falha.'},
 {svg:()=>{const a=ax3({xr:[0,8.4],yr:[-0.2,1.4],xlabel:'t',ylabel:'x(t)'});
   a.curve(t=>{let u=t-4*Math.floor(t/4),h=1,wd=2;for(let i=0;i<12;i++){if(u<wd)return h;h/=2;u-=wd;wd/=2;}return 0;},{color:C.err,n:6000}); return a.svg();},
  cap:'Degraus que caem à metade: a condição 3 falha.'}
]},

{t:'h3', text:'A equação de síntese'},
{t:'eqbox', cap:'Equação de síntese',
 tex:['x(t)=\\sum_{k=-\\infty}^{\\infty}a_k\\,e^{jk\\omega_0t},\\qquad \\omega_0=\\frac{2\\pi}{T_0}'],
 after:'$T_0$ é o período fundamental em segundos e $\\omega_0$ é a frequência fundamental em rad/s. O termo $e^{jk\\omega_0t}$ é a $k$-ésima <b>harmônica</b>. Os números complexos $a_k$ são os <b>coeficientes da série de Fourier</b>: $|a_k|$ é a amplitude da $k$-ésima harmônica e $\\angle a_k$ é a sua fase.'},
{t:'p', text:'Toda harmônica se repete com o período $T_0$, então a soma também se repete. Substitua $t$ por $t+T_0$ e use $\\omega_0T_0=2\\pi$:'},
{t:'eq', tex:'e^{jk\\omega_0(t+T_0)}=e^{jk\\omega_0t}\\,e^{jk\\omega_0T_0}=e^{jk\\omega_0t}\\,e^{jk2\\pi}=e^{jk\\omega_0t}.'},
{t:'p', text:'Quando um sinal já é uma soma de senoides, os coeficientes podem ser lidos diretamente. Encontre $T_0$ e depois $\\omega_0=2\\pi/T_0$. Escreva cada senoide com as relações de Euler, $\\cos\\theta=\\tfrac12(e^{j\\theta}+e^{-j\\theta})$ e $\\sin\\theta=\\tfrac{1}{2j}(e^{j\\theta}-e^{-j\\theta})$. Compare cada expoente com $jk\\omega_0t$ e leia o valor de $k$. O primeiro passo exige o período de uma soma.'},

{t:'h3', text:'Período fundamental de uma soma'},
{t:'p', text:'Uma soma de sinais periódicos é periódica quando o período de cada componente é um múltiplo racional do período de cada um dos outros. Seu período $T_0$ é o menor tempo positivo que contém um número inteiro de cada período componente. Escreva cada período componente como uma fração $p_i/q_i$ irredutível. Um termo constante não tem período e fica de fora.'},
{t:'eqbox', cap:'Período de uma soma',
 tex:['T_0=\\operatorname{LCM}\\!\\left(\\frac{p_1}{q_1},\\frac{p_2}{q_2},\\dots\\right)=\\frac{\\operatorname{LCM}(p_1,p_2,\\dots)}{\\operatorname{GCD}(q_1,q_2,\\dots)}'],
 after:'O resultado é um mínimo múltiplo comum de frações, então não precisa ser inteiro.'},
{t:'p', text:'A regra decorre em dois passos. Escreva $L=\\operatorname{LCM}(p_1,p_2,\\dots)$ e $G=\\operatorname{GCD}(q_1,q_2,\\dots)$. Primeiro, $L/G$ é um período comum. Divida-o pelo período $p_i/q_i$:'},
{t:'eq', tex:'\\frac{L/G}{p_i/q_i}=\\frac{L}{p_i}\\cdot\\frac{q_i}{G}.'},
{t:'p', text:'Os dois fatores são números inteiros, porque $p_i$ divide $L$ e $G$ divide $q_i$. Segundo, nenhum período comum é menor. Seja $T=r/s$, irredutível, um período comum qualquer. Então $T/(p_i/q_i)=rq_i/(sp_i)$ é um número inteiro para todo $i$. O número $p_i$ não tem fator comum com $q_i$, então $p_i$ divide $r$. Isso vale para todo $i$, então $L$ divide $r$ e $r\\ge L$. O número $s$ não tem fator comum com $r$, então $s$ divide $q_i$. Isso vale para todo $i$, então $s$ divide $G$ e $s\\le G$. Portanto $T=r/s\\ge L/G$.'},
{t:'ex', hd:'Exemplo 4.4 — quatro períodos fundamentais', rows:[
 ['Dados','Somas de componentes periódicas com estes períodos, em segundos: (a) $1$ e $\\tfrac23$; (b) $\\tfrac35$ e $\\tfrac85$; (c) $2$, $1$ e $\\tfrac23$; (d) $\\tfrac29$ e $\\tfrac{8}{21}$.'],
 ['Pedido','O período fundamental de cada soma.'],
 ['Método','Escreva cada período como fração irredutível. Divida o mínimo múltiplo comum dos numeradores pelo máximo divisor comum dos denominadores. Depois divida $T_0$ por cada período.'],
 ['Solução','$$\\begin{aligned}\\text{(a)}\\quad&\\tfrac11,\\ \\tfrac23:&T_0&=\\frac{\\operatorname{LCM}(1,2)}{\\operatorname{GCD}(1,3)}=\\frac21=2\\ \\text{s},\\\\\\text{(b)}\\quad&\\tfrac35,\\ \\tfrac85:&T_0&=\\frac{\\operatorname{LCM}(3,8)}{\\operatorname{GCD}(5,5)}=\\frac{24}{5}\\ \\text{s},\\\\\\text{(c)}\\quad&\\tfrac21,\\ \\tfrac11,\\ \\tfrac23:&T_0&=\\frac{\\operatorname{LCM}(2,1,2)}{\\operatorname{GCD}(1,1,3)}=\\frac21=2\\ \\text{s},\\\\\\text{(d)}\\quad&\\tfrac29,\\ \\tfrac{8}{21}:&T_0&=\\frac{\\operatorname{LCM}(2,8)}{\\operatorname{GCD}(9,21)}=\\frac83\\ \\text{s}.\\end{aligned}$$ Em (d), $\\operatorname{GCD}(9,21)=3$ porque $9=3^{2}$ e $21=3\\cdot7$.'],
 ['Verificação','Divida $T_0$ por cada período. (a) $2\\div1=2$ e $2\\div\\tfrac23=3$. (b) $\\tfrac{24}{5}\\div\\tfrac35=8$ e $\\tfrac{24}{5}\\div\\tfrac85=3$. (c) $1$, $2$ e $3$. (d) $\\tfrac83\\div\\tfrac29=12$ e $\\tfrac83\\div\\tfrac{8}{21}=7$. Todo quociente é um número inteiro. Em cada caso, os quocientes não têm fator comum, então $T_0$ dividido por qualquer número inteiro maior que 1 já não é um período comum.']
]},
{t:'box', kind:'err', hd:'Divida pelo máximo divisor comum', html:'Para $\\tfrac29$ e $\\tfrac{8}{21}$, dividir por $\\operatorname{LCM}(9,21)=63$ em vez de dividir pelo máximo divisor comum dá $\\tfrac{8}{63}$. Esse valor não é múltiplo de nenhum dos dois períodos: $\\tfrac{8}{63}\\div\\tfrac29=\\tfrac47$. Sempre divida a resposta por cada período e confirme que os resultados são números inteiros.'},
{t:'fig', svg:()=>{const a=ax({xr:[-0.1,3],yr:[-2.4,3.1],xlabel:'t',ylabel:'\\text{soma}',xtarget:7});
  a.curve(t=>Math.cos(2*Math.PI*t/(2/9))+Math.cos(2*Math.PI*t/(8/21)),{color:C.out,n:4000});
  a.vline(0,{color:C.coral}); a.vline(8/3,{color:C.coral});
  a.span(0,8/3,2.65,'T_0=8/3',{color:C.coral,fs:14,tex:true}); return a.svg();},
 cap:'Dois cossenos de períodos $2/9$ s e $8/21$ s, somados. A soma se repete pela primeira vez após $8/3$ s: doze ciclos do primeiro e sete do segundo.'},

{t:'ex', hd:'Exemplo 4.5 — leitura direta dos coeficientes', rows:[
 ['Dados','$x(t)=1+\\tfrac12\\cos(2\\pi t)+\\sin(3\\pi t)$.'],
 ['Pedido','Todos os coeficientes da série de Fourier, com sua magnitude e sua fase.'],
 ['Método','Encontre $T_0$ e, a partir dele, $\\omega_0$. Expanda com as relações de Euler e compare cada expoente com $jk\\omega_0t$.'],
 ['Solução','Primeiro o período. $\\cos(2\\pi t)$ se repete a cada $2\\pi/(2\\pi)=1$ s e $\\sin(3\\pi t)$ a cada $2\\pi/(3\\pi)=2/3$ s. Este é o caso (a) do Exemplo 4.4, logo $T_0=2$ s e $\\omega_0=2\\pi/T_0=\\pi$ rad/s. Agora expanda cada senoide com as relações de Euler: $$\\begin{aligned}\\tfrac12\\cos(2\\pi t)&=\\tfrac12\\cdot\\tfrac12\\bigl(e^{j2\\pi t}+e^{-j2\\pi t}\\bigr)=\\tfrac14e^{j2\\pi t}+\\tfrac14e^{-j2\\pi t},\\\\\\sin(3\\pi t)&=\\tfrac{1}{2j}\\bigl(e^{j3\\pi t}-e^{-j3\\pi t}\\bigr)=\\tfrac{1}{2j}e^{j3\\pi t}-\\tfrac{1}{2j}e^{-j3\\pi t}.\\end{aligned}$$ Compare cada expoente com $jk\\omega_0t=jk\\pi t$. Aqui $2\\pi t=2\\omega_0t$, logo $k=\\pm2$, e $3\\pi t=3\\omega_0t$, logo $k=\\pm3$. A constante é $1\\cdot e^{j0\\omega_0t}$, logo $k=0$. Reunindo os termos, $$\\begin{aligned}x(t)&=\\underbrace{1}_{k=0}+\\underbrace{\\tfrac14e^{j2\\omega_0t}+\\tfrac14e^{-j2\\omega_0t}}_{k=\\pm2}\\\\&\\quad+\\underbrace{\\tfrac{1}{2j}e^{j3\\omega_0t}-\\tfrac{1}{2j}e^{-j3\\omega_0t}}_{k=\\pm3},\\end{aligned}$$ logo $a_0=1$, $a_{\\pm2}=\\tfrac14$, $a_3=\\tfrac{1}{2j}$, $a_{-3}=-\\tfrac{1}{2j}$, e todos os outros coeficientes são nulos.'],
 ['Verificação','$a_0=1$ também é o valor médio do sinal: as duas senoides completam ciclos inteiros num período e têm média zero, o que deixa a constante. Magnitudes: $|a_0|=1$, $|a_{\\pm2}|=\\tfrac14$, $|a_{\\pm3}|=\\tfrac12$. Fases: $\\tfrac{1}{2j}=-\\tfrac{j}{2}$, logo $\\angle a_3=-\\pi/2$, e $a_{-3}=+\\tfrac{j}{2}$, logo $\\angle a_{-3}=+\\pi/2$. O sinal é real, então as magnitudes devem ser pares em $k$ e as fases ímpares, e de fato são.']
]},
{t:'box', kind:'err', hd:'A constante é uma harmônica', html:'A constante $1$ é o termo $k=0$, $1\\cdot e^{j0\\omega_0t}$. Logo $a_0=1$, e não $0$. Ela é o valor médio de $x$ num período.'},
{t:'fig', svg:()=>{const a=ax({xr:[-4,4],yr:[-1.1,3.3],xlabel:'t',ylabel:'x(t)',xtarget:9});
  a.curve(t=>1+0.5*Math.cos(2*Math.PI*t)+Math.sin(3*Math.PI*t),{color:C.in,n:2000});
  a.span(1.5,3.5,2.8,'T_0=2',{color:C.coral,fs:14,tex:true}); return a.svg();},
 cap:'$x(t)=1+\\tfrac12\\cos(2\\pi t)+\\sin(3\\pi t)$: uma constante e duas senoides, com período $T_0=2$ s.'},
{t:'figrow', n:2, items:[
 {svg:()=>{const a=ax2({xr:[-4.5,4.5],yr:[-0.15,1.25],xlabel:'k',ylabel:'|a_k|'});
   a.stem(D(k=>k===0?1:(Math.abs(k)===2?0.25:(Math.abs(k)===3?0.5:0)),-4,4),{color:C.in,showZero:true}); return a.svg();},
  cap:'Magnitudes, pares em $k$.'},
 {svg:()=>{const a=ax2({xr:[-4.5,4.5],yr:[-2.0,2.0],xlabel:'k',ylabel:'\\angle a_k\\;(\\text{rad})',yticksOverride:PI2,ytickfmt:v=>v.toFixed(2)});
   a.stem(D(k=>k===3?-Math.PI/2:(k===-3?Math.PI/2:0),-4,4),{color:C.mid,showZero:true}); return a.svg();},
  cap:'Fases, ímpares em $k$. Um valor de $\\pm1.57$ rad é $\\pm\\pi/2$.'}
]},

{t:'h3', text:'A equação de análise'},
{t:'p', text:'A leitura direta dos coeficientes só funciona para uma soma de senoides. Todo outro sinal periódico exige uma fórmula.'},
{t:'eqbox', cap:'Equação de análise',
 tex:['a_k=\\frac{1}{T_0}\\int_{T_0}x(t)\\,e^{-jk\\omega_0t}\\,\\d t,\\qquad \\omega_0=\\frac{2\\pi}{T_0}'],
 after:'$\\int_{T_0}$ indica uma integral sobre um período qualquer. O integrando $x(t)e^{-jk\\omega_0t}$ é um produto de dois fatores de período $T_0$, então ele se repete com período $T_0$, e todo intervalo de comprimento $T_0$ dá o mesmo valor. A síntese usa $e^{+jk\\omega_0t}$ e a análise usa $e^{-jk\\omega_0t}$, com o mesmo $\\omega_0$. O sinal algébrico do expoente é a única coisa que distingue o par.'},
{t:'p', text:'Para demonstrar a equação de análise, isole um coeficiente, $a_n$. Multiplique os dois lados da equação de síntese por $e^{-jn\\omega_0t}$ e integre sobre um período. A soma e a integral podem ser trocadas de ordem, e $a_k$ não depende de $t$, então ele sai da integral. As duas exponenciais se combinam porque $e^{jk\\omega_0t}e^{-jn\\omega_0t}=e^{j(k-n)\\omega_0t}$.'},
{t:'eq', tex:'\\begin{aligned}\\int_{T_0}x(t)\\,e^{-jn\\omega_0t}\\,\\d t&=\\int_{T_0}\\Bigl(\\sum_{k=-\\infty}^{\\infty}a_ke^{jk\\omega_0t}\\Bigr)e^{-jn\\omega_0t}\\,\\d t\\\\&=\\sum_{k=-\\infty}^{\\infty}a_k\\int_{T_0}e^{j(k-n)\\omega_0t}\\,\\d t.\\end{aligned}'},
{t:'p', text:'Agora calcule a integral interna de $-T_0/2$ a $T_0/2$. Faça $m=k-n$, um inteiro, e tome primeiro $m\\neq0$, para que a primitiva possa dividir por $m$. Nos limites, $\\omega_0T_0/2=\\pi$. A diferença das duas exponenciais é $2j$ vezes um seno, por $e^{j\\theta}-e^{-j\\theta}=2j\\sin\\theta$.'},
{t:'eq', tex:'\\begin{aligned}\\int_{-T_0/2}^{T_0/2}e^{jm\\omega_0t}\\,\\d t&=\\left[\\frac{e^{jm\\omega_0t}}{jm\\omega_0}\\right]_{-T_0/2}^{T_0/2}\\\\&=\\frac{e^{jm\\pi}-e^{-jm\\pi}}{jm\\omega_0}\\\\&=\\frac{2j\\sin(m\\pi)}{jm\\omega_0}=\\frac{2\\sin(m\\pi)}{m\\omega_0}=0,\\qquad m\\neq0.\\end{aligned}'},
{t:'p', text:'O valor é zero porque o seno de um múltiplo inteiro de $\\pi$ é zero. Para $m=0$, o integrando é a constante 1, e a integral é o comprimento do período: $\\int_{-T_0/2}^{T_0/2}1\\,\\d t=T_0$.'},
{t:'eqbox', cap:'Ortogonalidade das exponenciais complexas',
 tex:['\\int_{T_0}e^{j(k-n)\\omega_0t}\\,\\d t=\\begin{cases}T_0,&k=n\\\\0,&k\\neq n\\end{cases}'],
 after:'Só o termo com $k=n$ sobrevive na soma, logo $\\int_{T_0}x(t)\\,e^{-jn\\omega_0t}\\,\\d t=T_0\\,a_n$. Divida os dois lados por $T_0$ e renomeie $n$ como $k$. Essa é a equação de análise.'},
{t:'figrow', n:2, items:[
 {svg:()=>{const a=ax2({xr:[-0.75,0.75],yr:[-1.2,1.35],xlabel:'t',ylabel:'\\text{produto}'});
   const g=t=>Math.cos(2*Math.PI*t)*Math.cos(4*Math.PI*t);
   a.area(g,-0.5,0.5,{color:'rgba(106,90,146,.20)'}); a.curve(g,{color:C.mid,n:1200});
   a.vline(-0.5,{color:C.coral,dash:'4 4'}); a.vline(0.5,{color:C.coral,dash:'4 4'}); return a.svg();},
  cap:'$\\cos(2\\pi t)\\cos(4\\pi t)$: duas harmônicas diferentes de $T_0=1$. Os lóbulos se cancelam e a área num período é $0$.'},
 {svg:()=>{const a=ax2({xr:[-0.75,0.75],yr:[-1.2,1.35],xlabel:'t',ylabel:'\\text{produto}'});
   const g=t=>Math.cos(2*Math.PI*t)**2;
   a.area(g,-0.5,0.5,{color:'rgba(74,122,70,.22)'}); a.curve(g,{color:C.out,n:1200});
   a.vline(-0.5,{color:C.coral,dash:'4 4'}); a.vline(0.5,{color:C.coral,dash:'4 4'}); return a.svg();},
  cap:'$\\cos^{2}(2\\pi t)$: uma harmônica multiplicada por ela mesma nunca fica negativa. A área num período é $\\tfrac12$.'}
]},
{t:'p', text:'Duas consequências curtas. Se $x(t)=e^{j3\\omega_0t}$, a integral de análise vale $T_0$ em $k=3$ e zero nos demais casos, logo $a_3=1$ e todos os outros coeficientes são nulos. E, com $T_0=1$, logo $\\omega_0=2\\pi$, a integral $\\int_0^1e^{j2\\pi t}e^{-j6\\pi t}\\,\\d t$ tem $m=1-3=-2\\neq0$, então ela é zero.'},

{t:'h3', text:'O coeficiente CC'},
{t:'eqbox', cap:'Coeficiente CC',
 tex:['a_0=\\frac{1}{T_0}\\int_{T_0}x(t)\\,\\d t'],
 after:'Faça $k=0$ na equação de análise, de modo que $e^{0}=1$. O coeficiente $a_0$ é o valor médio de $x$ num período.'},
{t:'p', text:'Encontre a média pelo gráfico antes de qualquer outro coeficiente. Uma fórmula para $a_k$ deve concordar com ela em $k=0$. Uma onda que vale 1 durante metade de cada período e 0 na outra metade tem $a_0=\\tfrac12$. Um dente de serra que é ímpar em relação ao meio de cada período tem $a_0=0$. Para $x(t)=3+\\cos2t$, o período é $T_0=2\\pi/2=\\pi$ s, e'},
{t:'eq', tex:'a_0=\\frac{1}{\\pi}\\int_0^{\\pi}\\bigl(3+\\cos2t\\bigr)\\,\\d t=\\frac{1}{\\pi}\\Bigl[3t+\\tfrac12\\sin2t\\Bigr]_0^{\\pi}=\\frac{1}{\\pi}\\bigl(3\\pi+0-0\\bigr)=3.'},
{t:'box', kind:'warn', hd:'A frequência zero é uma harmônica', html:'O termo $k=0$ é a constante $a_0$. Descartá-lo desloca a reconstrução inteira pelo valor médio.'},
{t:'figrow', n:2, items:[
 {svg:()=>{const a=ax2({xr:[-2.2,2.2],yr:[-0.9,1.5],xlabel:'t',ylabel:'x(t)'});
   a.curve(t=>rectWave(t,2,0.5),{color:C.in,n:3000});
   a.hline(0.5,{color:C.coral,dash:'4 5'}); a.note(2.1,1.25,'a_0=1/2',{anchor:'end',color:C.coral,fs:13,tex:true}); return a.svg();},
  cap:'Ligada durante metade de cada período: $a_0=\\tfrac12$.'},
 {svg:()=>{const a=ax2({xr:[-2.2,2.2],yr:[-0.9,1.5],xlabel:'t',ylabel:'x(t)'});
   a.curve(t=>sawWave(t,1),{color:C.in,n:3000});
   a.hline(0,{color:C.coral,dash:'4 5'}); a.note(2.1,1.25,'a_0=0',{anchor:'end',color:C.coral,fs:13,tex:true}); return a.svg();},
  cap:'Um dente de serra, ímpar em relação ao meio de cada período: $a_0=0$.'}
]},

{t:'h3', text:'Sinais reais: formas com cossenos e senos'},
{t:'p', text:'Um sinal real pode ser escrito apenas com funções reais. O primeiro passo é uma simetria dos coeficientes. Para $x$ real, tome o conjugado da equação de análise. O conjugado de $x(t)$ é $x(t)$, e o conjugado de $e^{-jk\\omega_0t}$ é $e^{+jk\\omega_0t}$:'},
{t:'eq', tex:'a_k^{*}=\\frac{1}{T_0}\\int_{T_0}x(t)\\,e^{+jk\\omega_0t}\\,\\d t=\\frac{1}{T_0}\\int_{T_0}x(t)\\,e^{-j(-k)\\omega_0t}\\,\\d t=a_{-k}.'},
{t:'p', text:'Logo $a_{-k}=a_k^{*}$. Agora separe a soma de síntese em $k=0$, $k>0$ e $k<0$, e agrupe cada $k$ com $-k$. Um número mais o seu conjugado é o dobro da sua parte real, $z+z^{*}=2\\operatorname{Re}\\{z\\}$:'},
{t:'eq', tex:'\\begin{aligned}x(t)&=a_0+\\sum_{k=1}^{\\infty}\\bigl(a_ke^{jk\\omega_0t}+a_{-k}e^{-jk\\omega_0t}\\bigr)\\\\&=a_0+\\sum_{k=1}^{\\infty}\\Bigl(a_ke^{jk\\omega_0t}+\\bigl(a_ke^{jk\\omega_0t}\\bigr)^{*}\\Bigr)\\\\&=a_0+2\\sum_{k=1}^{\\infty}\\operatorname{Re}\\bigl\\{a_ke^{jk\\omega_0t}\\bigr\\}.\\end{aligned}'},
{t:'p', text:'Daí decorrem duas formas reais, uma para cada maneira de escrever $a_k$. Na forma polar, $a_k=A_ke^{j\\theta_k}$, logo $\\operatorname{Re}\\{A_ke^{j(k\\omega_0t+\\theta_k)}\\}=A_k\\cos(k\\omega_0t+\\theta_k)$. Na forma retangular, $a_k=B_k+jC_k$. Faça $\\phi=k\\omega_0t$ e desenvolva o produto:'},
{t:'eq', tex:'\\begin{aligned}\\operatorname{Re}\\bigl\\{(B_k+jC_k)(\\cos\\phi+j\\sin\\phi)\\bigr\\}&=\\operatorname{Re}\\bigl\\{B_k\\cos\\phi-C_k\\sin\\phi+j(B_k\\sin\\phi+C_k\\cos\\phi)\\bigr\\}\\\\&=B_k\\cos\\phi-C_k\\sin\\phi.\\end{aligned}'},
{t:'eqbox', cap:'Formas reais da série de um sinal real',
 tex:['a_k=A_ke^{j\\theta_k}:\\qquad x(t)=a_0+2\\sum_{k=1}^{\\infty}A_k\\cos\\bigl(k\\omega_0t+\\theta_k\\bigr)',
      'a_k=B_k+jC_k:\\qquad x(t)=a_0+2\\sum_{k=1}^{\\infty}\\bigl[B_k\\cos k\\omega_0t-C_k\\sin k\\omega_0t\\bigr]'],
 after:'A primeira é a forma amplitude–fase: cada harmônica é um único cosseno com a sua própria fase. A segunda é a forma cosseno–seno. As duas se relacionam por $A_k=\\sqrt{B_k^{2}+C_k^{2}}$ e $\\theta_k=\\angle a_k$. Note o fator $2$ e o sinal de menos antes de $C_k$.'},
{t:'ex', hd:'Exemplo 4.6 — dos coeficientes a um sinal real', rows:[
 ['Dados','Um sinal real com $\\omega_0=\\pi$ rad/s, $a_1=0.4+j0.3$, $a_{-1}=a_1^{*}$ e todos os outros $a_k=0$. Um segundo sinal real com $a_1=1-j$, $a_{-1}=1+j$ e todos os outros $a_k=0$.'],
 ['Pedido','O primeiro sinal nas duas formas reais, e o segundo na forma cosseno–seno.'],
 ['Método','Leia $B_1$ e $C_1$ na forma retangular de $a_1$. Calcule $A_1$ e $\\theta_1$ a partir deles. Substitua nas duas formas reais com $a_0=0$.'],
 ['Solução','Para o primeiro sinal, $B_1=0.4$ e $C_1=0.3$. Então $A_1=\\sqrt{0.4^{2}+0.3^{2}}=\\sqrt{0.25}=0.5$. O ponto $(0.4,0.3)$ está no primeiro quadrante, logo $\\theta_1=\\arctan(0.3/0.4)=0.644$ rad. As duas formas são $$\\begin{aligned}x(t)&=2A_1\\cos(\\pi t+\\theta_1)=\\cos(\\pi t+0.644),\\\\x(t)&=2\\bigl[B_1\\cos\\pi t-C_1\\sin\\pi t\\bigr]=0.8\\cos\\pi t-0.6\\sin\\pi t.\\end{aligned}$$ Para o segundo sinal, $B_1=1$ e $C_1=-1$, logo $$x(t)=2\\bigl[1\\cdot\\cos\\pi t-(-1)\\sin\\pi t\\bigr]=2\\cos\\pi t+2\\sin\\pi t.$$'],
 ['Verificação','Expanda a forma amplitude–fase com $\\cos(\\alpha+\\beta)=\\cos\\alpha\\cos\\beta-\\sin\\alpha\\sin\\beta$. Aqui $\\cos0.644=B_1/A_1=0.8$ e $\\sin0.644=C_1/A_1=0.6$, logo $\\cos(\\pi t+0.644)=0.8\\cos\\pi t-0.6\\sin\\pi t$. As duas formas coincidem.']
]},
{t:'fig', svg:()=>{const a=ax({xr:[0,4],yr:[-1.4,1.7],xlabel:'t',ylabel:'\\text{amplitude}',xtarget:8});
  a.curve(t=>0.8*Math.cos(Math.PI*t),{color:C.in,dash:'8 5',n:1600});
  a.curve(t=>-0.6*Math.sin(Math.PI*t),{color:C.mid,dash:'3 5',n:1600});
  a.curve(t=>Math.cos(Math.PI*t+Math.atan2(0.3,0.4)),{color:C.out,n:1600}); return a.svg();},
 cap:'Exemplo 4.6: $2B_1\\cos\\pi t=0.8\\cos\\pi t$ (traços longos) e $-2C_1\\sin\\pi t=-0.6\\sin\\pi t$ (traços curtos) somam um único cosseno de amplitude $2A_1=1$ (linha contínua).'},

/* ================================================================ 4.3 */
{t:'h2', num:'4.3', text:'Séries calculadas'},
{t:'p', text:'Esta seção aplica a equação de análise a três formas de onda padrão: a onda retangular, o dente de serra e o trem de impulsos. Ela também pergunta quantas harmônicas uma boa aproximação exige.'},
{t:'ex', hd:'Exemplo 4.7 — a onda retangular periódica', rows:[
 ['Dados','$x(t)=1$ para $|t|<T_1$ e $x(t)=0$ para $T_1<|t|<T_0/2$, repetido com período $T_0$.'],
 ['Pedido','Todos os coeficientes.'],
 ['Método','Aplique a equação de análise em $-T_0/2<t<T_0/2$. O sinal vale 1 somente em $-T_1<t<T_1$, então esses passam a ser os limites. Trate $k=0$ separadamente, porque a primitiva divide por $k$.'],
 ['Solução','O sinal é nulo para $T_1<|t|<T_0/2$, então essas partes da integral desaparecem e os limites se reduzem a $\\pm T_1$: $$a_k=\\frac{1}{T_0}\\int_{-T_0/2}^{T_0/2}x(t)\\,e^{-jk\\omega_0t}\\,\\d t=\\frac{1}{T_0}\\int_{-T_1}^{T_1}1\\cdot e^{-jk\\omega_0t}\\,\\d t.$$ Para $k=0$, o integrando é 1, logo $a_0=\\frac{1}{T_0}\\int_{-T_1}^{T_1}1\\,\\d t=\\frac{1}{T_0}\\bigl[t\\bigr]_{-T_1}^{T_1}=\\frac{2T_1}{T_0}$. Essa é a fração de cada período que o pulso ocupa. Para $k\\neq0$, integre a exponencial, calcule-a nos dois limites e transforme a diferença de exponenciais num seno com $e^{j\\theta}-e^{-j\\theta}=2j\\sin\\theta$: $$\\begin{aligned}a_k&=\\frac{1}{T_0}\\left[\\frac{e^{-jk\\omega_0t}}{-jk\\omega_0}\\right]_{-T_1}^{T_1}=\\frac{1}{T_0}\\cdot\\frac{e^{-jk\\omega_0T_1}-e^{jk\\omega_0T_1}}{-jk\\omega_0}\\\\&=\\frac{1}{T_0}\\cdot\\frac{e^{jk\\omega_0T_1}-e^{-jk\\omega_0T_1}}{jk\\omega_0}=\\frac{1}{T_0}\\cdot\\frac{2j\\sin(k\\omega_0T_1)}{jk\\omega_0}\\\\&=\\frac{2\\sin(k\\omega_0T_1)}{k\\omega_0T_0}.\\end{aligned}$$ A segunda linha troca o sinal algébrico do numerador e do denominador, o que não altera a fração. Por fim, substitua $\\omega_0$ por $2\\pi/T_0$. O denominador passa a $k\\omega_0T_0=2\\pi k$ e o argumento passa a $k\\omega_0T_1=2\\pi kT_1/T_0$: $$a_k=\\begin{cases}\\dfrac{2T_1}{T_0},&k=0,\\\\[10pt]\\dfrac{\\sin(2\\pi kT_1/T_0)}{\\pi k},&k\\neq0.\\end{cases}$$'],
 ['Verificação','Quando $k\\to0$, $\\sin\\theta/\\theta\\to1$, então o segundo ramo tende a $\\frac{2\\pi kT_1/T_0}{\\pi k}=2T_1/T_0$. Ele concorda com o ramo de $k=0$. O sinal é real e par, então os coeficientes devem ser reais e pares em $k$. A fórmula tem essa propriedade porque $\\sin$ e $k$ são ambos ímpares.']
]},
{t:'box', kind:'warn', hd:'Ciclo de trabalho de metade: sem harmônicas pares', html:'Para $T_0=4T_1$, o pulso ocupa metade de cada período, e $a_k=\\sin(\\pi k/2)/(\\pi k)$. Em todo $k\\neq0$ par, o seno é o seno de um múltiplo inteiro de $\\pi$, então <b>todo coeficiente par se anula</b>. Os primeiros valores são $a_0=\\tfrac12$, $a_1=1/\\pi=0.318$, $a_2=0$ e $a_3=\\sin(3\\pi/2)/(3\\pi)=-1/(3\\pi)=-0.106$.'},
{t:'figrow', n:2, items:[
 {svg:()=>{const a=ax2({xr:[-5,5],yr:[-0.3,1.6],xlabel:'t',ylabel:'x(t)',xtarget:6});
   a.curve(t=>rectWave(t,4,1),{color:C.in,n:3000});
   a.vline(3,{color:C.coral,dash:'4 4'}); a.vline(5,{color:C.coral,dash:'4 4'});
   a.span(3,5,1.3,'2T_1',{color:C.coral,fs:13,tex:true}); return a.svg();},
  cap:'A onda para $T_1=1$ e $T_0=4$.'},
 {svg:()=>{const a=ax2({xr:[-12.5,12.5],yr:[-0.2,0.62],xlabel:'k',ylabel:'a_k',xtarget:5,ytarget:4});
   a.stem(D(aq,-12,12),{color:C.in,r:2.6,showZero:true}); return a.svg();},
  cap:'Seus coeficientes. Eles são reais, então uma haste negativa corresponde a uma fase de $\\pi$.'}
]},
{t:'h3', text:'A envoltória e as amostras tiradas dela'},
{t:'p', text:'Esses coeficientes são valores de uma única função contínua de $\\omega$, lidos em pontos igualmente espaçados. Defina a envoltória pela integral do Exemplo 4.7, com $k\\omega_0$ substituído por uma variável livre $\\omega$:'},
{t:'eqbox', cap:'Envoltória de um único pulso',
 tex:['\\begin{aligned}E(\\omega)&=\\int_{-T_1}^{T_1}e^{-j\\omega t}\\,\\d t=\\left[\\frac{e^{-j\\omega t}}{-j\\omega}\\right]_{-T_1}^{T_1}\\\\&=\\frac{e^{j\\omega T_1}-e^{-j\\omega T_1}}{j\\omega}=\\frac{2\\sin(\\omega T_1)}{\\omega}=2T_1\\operatorname{sinc}(\\omega T_1)\\end{aligned}',
      'a_k=\\frac{1}{T_0}\\,E(k\\omega_0)=\\frac{1}{T_0}\\cdot\\frac{2\\sin(k\\omega_0T_1)}{k\\omega_0}=\\frac{\\sin(2\\pi kT_1/T_0)}{\\pi k}'],
 after:'Aqui $\\operatorname{sinc}(\\theta)=\\sin\\theta/\\theta$, a sinc não normalizada. A segunda linha volta a pôr $\\omega=k\\omega_0$ e usa $\\omega_0=2\\pi/T_0$. $E$ depende somente da forma de um pulso, e não da frequência com que o pulso se repete.'},
{t:'box', kind:'err', hd:'Dois objetos, não um', html:'$E(\\omega)$ é uma função de uma variável contínua; $a_k$ é uma sequência indexada por um inteiro. Calcular a envoltória no único ponto $\\omega=\\omega_0$ dá $T_0a_1$, só a primeira harmônica. Como função do índice da harmônica, o coeficiente é $T_0a_k=T_0\\sin(2\\pi kT_1/T_0)/(\\pi k)$, com $k$ nos dois lugares. Nunca ligue os topos das hastes dos coeficientes com uma linha: isso afirma que o sinal contém frequências entre as harmônicas, o que um sinal periódico não contém.'},
{t:'p', text:'Mantenha o pulso e aumente $T_0$. A envoltória continua a mesma. As amostras ficam mais próximas, porque seu espaçamento é $\\omega_0=2\\pi/T_0$, e cada uma é multiplicada por $1/T_0$. Por exemplo, $a_0=2T_1/T_0$ cai à metade quando $T_0$ dobra. O Capítulo 5 toma o limite $T_0\\to\\infty$.'},
{t:'figrow', n:2, items:[
 {svg:()=>{const a=ax2({xr:[-10,10],yr:[-0.16,0.62],xlabel:'\\omega\\;(\\text{rad/s})',ylabel:'a_k',ytarget:4,xticksOverride:wTicks(-3*PI,3*PI,PI),xtickfmt:piTick});
   const E=w=>Math.abs(w)<1e-9?2:2*Math.sin(w)/w, T0=4, w0=2*Math.PI/T0;
   a.curve(w=>E(w)/T0,{color:C.mid,dash:'6 5',n:900});
   const pts=[];for(let k=-20;k<=20;k++){const w=k*w0;if(Math.abs(w)<=10)pts.push([w,E(w)/T0]);}
   a.stem(pts,{color:C.in,r:3,showZero:true}); return a.svg();},
  cap:'$T_0=4T_1$ com $T_1=1$: cada $a_k$ fica em $\\omega=k\\omega_0$ sobre a envoltória tracejada $E(\\omega)/T_0$.'},
 {svg:()=>{const a=ax2({xr:[-10,10],yr:[-0.16,0.62],xlabel:'\\omega\\;(\\text{rad/s})',ylabel:'a_k',ytarget:4,xticksOverride:wTicks(-3*PI,3*PI,PI),xtickfmt:piTick});
   const E=w=>Math.abs(w)<1e-9?2:2*Math.sin(w)/w, T0=8, w0=2*Math.PI/T0;
   a.curve(w=>E(w)/T0,{color:C.mid,dash:'6 5',n:900});
   const pts=[];for(let k=-20;k<=20;k++){const w=k*w0;if(Math.abs(w)<=10)pts.push([w,E(w)/T0]);}
   a.stem(pts,{color:C.in,r:3,showZero:true}); return a.svg();},
  cap:'$T_0=8T_1$: as amostras ficam duas vezes mais densas e com metade da altura.'}
]},

{t:'h3', text:'Quantas harmônicas bastam'},
{t:'p', text:'Um computador só consegue somar um número finito de termos. Mantenha os $2N+1$ coeficientes mais próximos da frequência zero e descarte o restante. O erro quadrático médio mede o quanto o resultado se afasta de $x$: eleve o erro ao quadrado e depois calcule a sua média num período.'},
{t:'eqbox', cap:'Série truncada e erro quadrático médio',
 tex:['x_N(t)=\\sum_{k=-N}^{N}a_k\\,e^{jk\\omega_0t},\\qquad \\text{MSE}=\\frac{1}{T_0}\\int_{T_0}\\bigl|x(t)-x_N(t)\\bigr|^{2}\\,\\d t'],
 after:'A Seção 4.5 mostra que o MSE é igual à potência nas harmônicas descartadas, $\\sum_{|k|>N}|a_k|^{2}$. A tabela usa essa forma.'},
{t:'table', cap:'Erro quadrático médio da série truncada para a onda retangular e para o dente de serra.', head:['$N$','Onda retangular, $T_0=4T_1$','Dente de serra, $T_0=1$'], rows:[
 ['3','$0.025$','$0.0144$'],
 ['9','$0.010$','$0.0053$'],
 ['27','$0.004$','$0.0018$'],
 ['81','$0.001$','$0.0006$']
]},
{t:'figrow', n:2, items:[
 {svg:()=>{const a=ax2({xr:[-6,6],yr:[-0.35,1.45],xlabel:'t',ytarget:2});
   a.curve(t=>rectWave(t,4,1),{color:C.in,dash:'9 6',n:2400}); a.curve(t=>rectPS(t,3,4,1),{color:C.out,n:1800}); return a.svg();},
  cap:'$N=3$: a soma parcial (contínua) e a onda (tracejada).'},
 {svg:()=>{const a=ax2({xr:[-6,6],yr:[-0.35,1.45],xlabel:'t',ytarget:2});
   a.curve(t=>rectWave(t,4,1),{color:C.in,dash:'9 6',n:2400}); a.curve(t=>rectPS(t,27,4,1),{color:C.out,n:4000}); return a.svg();},
  cap:'$N=27$. O pico ao lado de cada salto não fica mais baixo.'}
]},
{t:'p', text:'A taxa com que o erro cai é determinada pela suavidade do sinal. Um salto faz os coeficientes decaírem como $1/k$, então $|a_k|^{2}$ decai como $1/k^{2}$. Uma soma de cauda desse tipo é próxima da integral correspondente, $\\sum_{k>N}1/k^{2}\\approx\\int_{N}^{\\infty}\\d k/k^{2}=1/N$. Assim, a cauda se comporta como $1/N$, e dobrar $N$ reduz o erro aproximadamente à metade. Um sinal contínuo mas com um vértice, como uma onda triangular, tem coeficientes que decaem como $1/k^{2}$. Então $|a_k|^{2}$ decai como $1/k^{4}$, a cauda como $\\int_{N}^{\\infty}\\d k/k^{4}=1/(3N^{3})$, e são necessárias muito menos harmônicas.'},
{t:'box', kind:'err', hd:'O fenômeno de Gibbs', html:'Perto de um salto, a soma parcial ultrapassa o valor do sinal, e esse sobressinal não diminui quando $N$ cresce. Sua altura se estabiliza em cerca de <b>9% do tamanho do salto</b>. Para a onda retangular, que salta 1, o pico de $x_N$ fica perto de $1.09$. O que diminui é a largura da ondulação: ela se concentra numa faixa mais estreita em torno do salto. É assim que o erro quadrático médio pode tender a zero enquanto o maior erro não tende. Para uma onda quadrada que salta de $0$ a $2$, o pico de $x_{81}$ é cerca de $2+0.09\\times2=2.18$.'},
{t:'box', kind:'ok', hd:'Convergência em média', html:'Se $x(t)$ tem energia finita num período, $\\int_{T_0}|x(t)|^{2}\\,\\d t<\\infty$, então a série converge em média: $\\text{MSE}\\to0$ quando $N\\to\\infty$. Isso não promete um erro pequeno em todo $t$.'},
{t:'figrow', n:3, items:[9,27,81].map(N=>({svg:()=>{const a=ax3({xr:[0.4,1.6],yr:[-0.25,1.4],xlabel:'t'});
   a.curve(t=>rectWave(t,4,1),{color:C.in,dash:'9 6',n:1600});
   a.curve(t=>rectPS(t,N,4,1),{color:C.out,n:3000});
   a.hline(1.0895,{color:C.coral,dash:'4 5'}); return a.svg();},
  cap:'$N='+N+'$ perto do salto em $t=1$. A linha tracejada está em $1.09$.'}))},

{t:'ex', hd:'Exemplo 4.8 — a onda dente de serra', rows:[
 ['Dados','$x(t)=t$ para $-T_0/2<t<T_0/2$, repetido com período $T_0$.'],
 ['Pedido','Todos os coeficientes, com sua magnitude e sua fase.'],
 ['Método','O termo CC é uma integral direta. Para $k\\neq0$, o integrando é $t$ vezes uma exponencial, então use integração por partes com $u=t$ e $\\d v=e^{at}\\,\\d t$, o que dá $\\d u=\\d t$ e $v=e^{at}/a$: $$\\int te^{at}\\,\\d t=\\frac{te^{at}}{a}-\\int\\frac{e^{at}}{a}\\,\\d t=\\frac{te^{at}}{a}-\\frac{e^{at}}{a^{2}}=\\frac{(at-1)e^{at}}{a^{2}}.$$ Derivar o lado direito devolve $te^{at}$, o que confirma a fórmula.'],
 ['Solução','O termo CC: $$a_0=\\frac{1}{T_0}\\int_{-T_0/2}^{T_0/2}t\\,\\d t=\\frac{1}{T_0}\\left[\\frac{t^{2}}{2}\\right]_{-T_0/2}^{T_0/2}=\\frac{1}{T_0}\\left(\\frac{T_0^{2}}{8}-\\frac{T_0^{2}}{8}\\right)=0.$$ Para $k\\neq0$, substitua o sinal na equação de análise e escreva $a=-jk\\omega_0$, para que a fórmula da integração por partes se aplique: $$a_k=\\frac{1}{T_0}\\int_{-T_0/2}^{T_0/2}t\\,e^{-jk\\omega_0t}\\,\\d t=\\frac{1}{T_0}\\cdot\\frac{1}{a^{2}}\\Bigl[(at-1)e^{at}\\Bigr]_{-T_0/2}^{T_0/2}.$$ Nos limites, $aT_0/2=-jk\\omega_0T_0/2=-jk\\pi$, porque $\\omega_0T_0/2=\\pi$. Além disso, $e^{\\pm jk\\pi}=\\cos(k\\pi)\\pm j\\sin(k\\pi)=(-1)^{k}$, já que $\\sin(k\\pi)=0$. As duas exponenciais são iguais a $(-1)^{k}$, e esse fator comum sai do colchete: $$\\begin{aligned}\\Bigl[(at-1)e^{at}\\Bigr]_{-T_0/2}^{T_0/2}&=(-jk\\pi-1)e^{-jk\\pi}-(jk\\pi-1)e^{jk\\pi}\\\\&=(-1)^{k}\\bigl[(-jk\\pi-1)-(jk\\pi-1)\\bigr]\\\\&=(-1)^{k}(-2jk\\pi).\\end{aligned}$$ Em seguida, $a^{2}=(-jk\\omega_0)^{2}=j^{2}k^{2}\\omega_0^{2}=-k^{2}\\omega_0^{2}$. Divida e depois use $\\omega_0^{2}=4\\pi^{2}/T_0^{2}$: $$\\begin{aligned}a_k&=\\frac{1}{T_0}\\cdot\\frac{(-1)^{k}(-2jk\\pi)}{-k^{2}\\omega_0^{2}}=\\frac{2j\\pi(-1)^{k}}{T_0k\\omega_0^{2}}\\\\&=\\frac{2j\\pi(-1)^{k}\\,T_0^{2}}{T_0k\\cdot4\\pi^{2}}=\\frac{jT_0(-1)^{k}}{2k\\pi},\\qquad k\\neq0.\\end{aligned}$$ A magnitude é $|a_k|=T_0/(2\\pi|k|)$. Cada $a_k$ é puramente imaginário, então sua fase é $+\\pi/2$ ou $-\\pi/2$.'],
 ['Verificação','O sinal é real e ímpar, então os coeficientes devem ser puramente imaginários, e de fato são. Ser real dá $a_{-k}=a_k^{*}$ e ser ímpar dá $a_{-k}=-a_k$; a fórmula satisfaz as duas, já que trocar $k$ por $-k$ muda só o sinal algébrico. Para $T_0=1$, o maior é $|a_{\\pm1}|=1/(2\\pi)=0.159$, e as magnitudes caem como $1/|k|$.']
]},
{t:'fig', svg:()=>{const a=ax({xr:[-1.7,1.7],yr:[-0.8,0.95],xlabel:'t',ylabel:'\\text{amplitude}',xticksOverride:[-1,1]});
  a.curve(t=>sawWave(t,1),{color:C.in,dash:'9 6',n:4000});
  a.curve(t=>sawPS(t,9,1),{color:C.out,n:4000}); return a.svg();},
 cap:'O dente de serra para $T_0=1$ (tracejado) e sua soma parcial com $N=9$ (contínua). O mesmo sobressinal aparece ao lado de cada salto.'},
{t:'figrow', n:2, items:[
 {svg:()=>{const a=ax2({xr:[-10.5,10.5],yr:[-0.02,0.2],xlabel:'k',ylabel:'|a_k|',ytarget:4});
   a.stem(D(k=>k===0?0:1/(2*Math.abs(k)*Math.PI),-10,10),{color:C.in,r:2.6,showZero:true}); return a.svg();},
  cap:'$|a_k|=1/(2\\pi|k|)$ para $T_0=1$.'},
 {svg:()=>{const a=ax2({xr:[-10.5,10.5],yr:[-2.1,2.1],xlabel:'k',ylabel:'\\angle a_k\\;(\\text{rad})',yticksOverride:PI2,ytickfmt:v=>v.toFixed(2)});
   a.stem(D(k=>k===0?0:(Math.pow(-1,k)/k>0?Math.PI/2:-Math.PI/2),-10,10),{color:C.mid,r:2.6,showZero:true}); return a.svg();},
  cap:'Toda fase é $\\pm\\pi/2$, alternando em $k$.'}
]},

{t:'ex', hd:'Exemplo 4.9 — o trem de impulsos periódico', rows:[
 ['Dados','$x(t)=\\sum_{m=-\\infty}^{\\infty}\\delta(t-mT_0)$.'],
 ['Pedido','Todos os coeficientes.'],
 ['Método','Tome o período de $-T_0/2$ a $+T_0/2$. Exatamente um impulso está dentro dele, então a propriedade de peneiramento conclui a integral.'],
 ['Solução','Substitua o trem de impulsos na equação de análise. Dentro de $-T_0/2<t<T_0/2$, só o termo $m=0$, que é $\\delta(t)$, é não nulo. Os impulsos em $t=\\pm T_0,\\pm2T_0,\\dots$ estão fora do intervalo e não contribuem. Depois aplique o peneiramento, que faz $t=0$ na exponencial: $$\\begin{aligned}a_k&=\\frac{1}{T_0}\\int_{-T_0/2}^{T_0/2}\\sum_{m=-\\infty}^{\\infty}\\delta(t-mT_0)\\,e^{-jk\\omega_0t}\\,\\d t\\\\&=\\frac{1}{T_0}\\int_{-T_0/2}^{T_0/2}\\delta(t)\\,e^{-jk\\omega_0t}\\,\\d t=\\frac{1}{T_0}\\,e^{-jk\\omega_0\\cdot0}=\\frac{1}{T_0}\\end{aligned}$$ para todo $k$.'],
 ['Verificação','Os dois limites devem ser escritos e devem ser diferentes. Um intervalo com extremos iguais tem comprimento zero, então toda integral sobre ele é zero. O resultado é real, positivo e o mesmo em toda harmônica: um espectro plano com fase zero. Em $t=0$, todas as harmônicas valem 1 e se somam. Nos demais instantes, suas contribuições se cancelam. O Capítulo 7 usa esse par na amostragem.']
]},
{t:'figrow', n:2, items:[
 {svg:()=>{const a=ax2({xr:[-3.5,3.5],yr:[-0.25,1.55],xlabel:'t',ylabel:'x(t)',ytarget:2});
   [-3,-2,-1,0,1,2,3].forEach(m=>a.impulse(m,1,{color:C.in,labelText:'1'})); return a.svg();},
  cap:'O trem de impulsos para $T_0=1$. Cada seta é um impulso de peso 1.'},
 {svg:()=>{const a=ax2({xr:[-9.5,9.5],yr:[-0.25,1.55],xlabel:'k',ylabel:'a_k',ytarget:2});
   a.stem(D(()=>1,-9,9),{color:C.mid,r:2.6}); return a.svg();},
  cap:'Seus coeficientes: $a_k=1/T_0=1$ para todo $k$.'}
]},

/* ================================================================ 4.4 */
{t:'h2', num:'4.4', text:'A série de tempo discreto'},
{t:'p', text:'Uma sequência é periódica com período $N$ quando $x[n]=x[n+N]$ para todo $n$. Sua frequência fundamental é $\\omega_0=2\\pi/N$ rad/amostra. Sua série tem somente $N$ termos.'},
{t:'eqbox', cap:'Série de Fourier de tempo discreto',
 tex:['x[n]=\\sum_{k=\\langle N\\rangle}a_k\\,e^{jk(2\\pi/N)n}',
      'a_k=\\frac{1}{N}\\sum_{n=\\langle N\\rangle}x[n]\\,e^{-jk(2\\pi/N)n}'],
 after:'$\\langle N\\rangle$ indica quaisquer $N$ valores consecutivos do índice. As duas somas são finitas e há exatamente $N$ coeficientes distintos.'},
{t:'p', text:'A soma de análise decorre de uma ortogonalidade discreta. Some $e^{jm(2\\pi/N)n}$ ao longo de um período, $n=0,\\dots,N-1$, com $m$ inteiro. Se $m$ é múltiplo de $N$, todo termo é $e^{j2\\pi(m/N)n}=1$ e a soma vale $N$. Caso contrário, os termos formam uma soma geométrica de razão $r=e^{jm2\\pi/N}\\neq1$, e $r^{N}=e^{jm2\\pi}=1$:'},
{t:'eq', tex:'\\sum_{n=0}^{N-1}r^{n}=\\frac{1-r^{N}}{1-r}=\\frac{1-e^{jm2\\pi}}{1-r}=\\frac{1-1}{1-r}=0.'},
{t:'p', text:'Agora multiplique a soma de síntese por $e^{-j\\ell(2\\pi/N)n}$ e some ao longo de um período de $n$. Troque a ordem das duas somas finitas. Dentro de um período de $k$, a diferença $k-\\ell$ é múltiplo de $N$ somente para $k=\\ell$, então só esse termo sobrevive:'},
{t:'eq', tex:'\\begin{aligned}\\sum_{n=\\langle N\\rangle}x[n]\\,e^{-j\\ell(2\\pi/N)n}&=\\sum_{n=\\langle N\\rangle}\\sum_{k=\\langle N\\rangle}a_k\\,e^{j(k-\\ell)(2\\pi/N)n}\\\\&=\\sum_{k=\\langle N\\rangle}a_k\\sum_{n=\\langle N\\rangle}e^{j(k-\\ell)(2\\pi/N)n}=N\\,a_\\ell.\\end{aligned}'},
{t:'p', text:'Divida por $N$ e renomeie $\\ell$ como $k$. Essa é a soma de análise.'},
{t:'box', hd:'Os coeficientes se repetem', html:'$a_{k+N}=a_k$. Substitua $k$ por $k+N$ na soma de análise e separe a exponencial: $$a_{k+N}=\\frac{1}{N}\\sum_{n=\\langle N\\rangle}x[n]\\,e^{-jk(2\\pi/N)n}\\,e^{-j2\\pi n}=a_k,$$ porque $e^{-j2\\pi n}=1$ para todo inteiro $n$. Por exemplo, com $N=8$ e $a_3=0.2j$, $a_{11}=a_{3+8}=0.2j$.'},
{t:'box', kind:'err', hd:'Não em tempo contínuo', html:'A mesma substituição em tempo contínuo produz $e^{-j2\\pi t}$, que não vale 1 entre os inteiros. Os coeficientes de tempo contínuo não se repetem.'},
{t:'box', kind:'ok', hd:'Exata e finita', html:'Uma sequência de período $N$ é descrita por $N$ números, e $N$ termos a reconstroem. Em tempo discreto, não há truncamento, nem limite, nem questão de convergência, nem fenômeno de Gibbs.'},
{t:'figrow', n:2, items:[
 {svg:()=>{const a=ax2({xr:[-9,17],yr:[-1.6,1.9],xlabel:'n',ylabel:'x[n]'});
   a.stem(D(n=>Math.cos(2*Math.PI*n/8)+0.4*Math.sin(4*Math.PI*n/8),-9,17),{color:C.in,r:2.6});
   a.vline(8,{color:C.coral,dash:'4 4'}); a.vline(16,{color:C.coral,dash:'4 4'});
   a.span(8,16,1.55,'N=8',{color:C.coral,fs:13,tex:true}); return a.svg();},
  cap:'$x[n]=\\cos(2\\pi n/8)+0.4\\sin(4\\pi n/8)$, com um período de $N=8$ marcado.'},
 {svg:()=>{const a=ax2({xr:[-9,17],yr:[-0.08,0.72],xlabel:'k',ylabel:'|a_k|',ytarget:4});
   const mag=k=>{const m=((k%8)+8)%8;return (m===1||m===7)?0.5:((m===2||m===6)?0.2:0);};
   a.stem(D(mag,-9,17),{color:C.mid,r:2.6,showZero:true}); return a.svg();},
  cap:'As magnitudes dos seus coeficientes, $\\tfrac12$ em $k=\\pm1$ e $0.2$ em $k=\\pm2$, se repetem a cada 8 em $k$.'}
]},
{t:'p', text:'As magnitudes da figura vêm das relações de Euler. $\\cos(2\\pi n/8)$ dá $a_{\\pm1}=\\tfrac12$. $0.4\\sin(4\\pi n/8)=0.4\\sin(2\\cdot2\\pi n/8)$ dá $a_{2}=\\tfrac{0.4}{2j}=-0.2j$ e $a_{-2}=0.2j$, ambos de magnitude $0.2$.'},

{t:'ex', hd:'Exemplo 4.10 — uma soma de duas sequências', rows:[
 ['Dados','$x[n]=\\sin\\!\\left(\\frac{5\\pi}{6}n\\right)+\\cos\\!\\left(\\frac{3\\pi}{4}n+\\frac{\\pi}{5}\\right)$.'],
 ['Pedido','O período fundamental e todos os coeficientes.'],
 ['Método','Uma senoide de frequência $\\omega$ se repete após $N=(2\\pi/\\omega)\\,m$ amostras, para o menor inteiro positivo $m$ que torna $N$ inteiro. Encontre o período de cada componente, tome o mínimo múltiplo comum e depois expanda com as relações de Euler.'],
 ['Solução','Uma senoide $\\cos(\\omega n)$ ou $\\sin(\\omega n)$ se repete com período $N$ quando $\\omega N=2\\pi m$ para algum inteiro $m$, isto é, $N=2\\pi m/\\omega$. Para $\\omega=5\\pi/6$: $N=\\frac{2\\pi m}{5\\pi/6}=\\frac{12m}{5}$, inteiro pela primeira vez em $m=5$, o que dá $N=12$. Para $\\omega=3\\pi/4$: $N=\\frac{2\\pi m}{3\\pi/4}=\\frac{8m}{3}$, inteiro pela primeira vez em $m=3$, o que dá $N=8$. Logo $N_0=\\operatorname{LCM}(12,8)=24$ e $\\omega_0=2\\pi/24=\\pi/12$. Escreva cada frequência como múltiplo de $\\omega_0$: $$\\frac{5\\pi}{6}=\\frac{20\\pi}{24}=10\\,\\omega_0,\\qquad\\frac{3\\pi}{4}=\\frac{18\\pi}{24}=9\\,\\omega_0.$$ Agora expanda com as relações de Euler. A fase $\\pi/5$ fica no coeficiente, porque $e^{j(9\\omega_0n+\\pi/5)}=e^{j\\pi/5}e^{j9\\omega_0n}$: $$\\begin{aligned}\\sin(10\\omega_0n)&=\\tfrac{1}{2j}e^{j10\\omega_0n}-\\tfrac{1}{2j}e^{-j10\\omega_0n},\\\\\\cos\\!\\left(9\\omega_0n+\\tfrac{\\pi}{5}\\right)&=\\tfrac12e^{j\\pi/5}e^{j9\\omega_0n}+\\tfrac12e^{-j\\pi/5}e^{-j9\\omega_0n}.\\end{aligned}$$ Leia o coeficiente de cada $e^{jk\\omega_0n}$: $$a_{10}=\\tfrac{1}{2j},\\quad a_{-10}=-\\tfrac{1}{2j},\\quad a_{9}=\\tfrac12e^{j\\pi/5},\\quad a_{-9}=\\tfrac12e^{-j\\pi/5}.$$ Todos os outros coeficientes de um período são nulos, e $a_k=a_{k+24}$ dá todos os demais.'],
 ['Verificação','$|a_{\\pm9}|=|a_{\\pm10}|=\\tfrac12$. As fases são $\\angle a_{\\pm9}=\\pm\\pi/5$ e $\\angle a_{\\pm10}=\\mp\\pi/2$, já que $\\tfrac{1}{2j}=-\\tfrac{j}{2}$. A sequência é real, então as magnitudes são pares em $k$ e as fases ímpares.']
]},
{t:'figrow', n:2, items:[
 {svg:()=>{const a=ax2({xr:[-12.5,12.5],yr:[-0.06,0.66],xlabel:'k',ylabel:'|a_k|',ytarget:4});
   a.stem(D(k=>(Math.abs(k)===9||Math.abs(k)===10)?0.5:0,-12,12),{color:C.in,r:2.6,showZero:true}); return a.svg();},
  cap:'Magnitudes num período, $-12\\le k\\le11$, com $k=12$ igual a $k=-12$.'},
 {svg:()=>{const a=ax2({xr:[-12.5,12.5],yr:[-2.1,2.1],xlabel:'k',ylabel:'\\angle a_k\\;(\\text{rad})',yticksOverride:PI2,ytickfmt:v=>v.toFixed(2)});
   a.stem(D(k=>k===9?Math.PI/5:(k===-9?-Math.PI/5:(k===10?-Math.PI/2:(k===-10?Math.PI/2:0))),-12,12),{color:C.mid,r:2.6,showZero:true}); return a.svg();},
  cap:'Fases: $\\pm\\pi/5$ em $k=\\pm9$, $\\mp\\pi/2$ em $k=\\pm10$.'}
]},

{t:'ex', hd:'Exemplo 4.11 — a onda quadrada de tempo discreto', rows:[
 ['Dados','$x[n]=1$ para $|n|\\le N_1$ e $x[n]=0$ para $N_1<|n|\\le N/2$, repetido com período $N$.'],
 ['Pedido','Todos os coeficientes.'],
 ['Método','Some ao longo de um período. O sinal vale 1 somente para $-N_1\\le n\\le N_1$, então a soma se reduz a uma soma geométrica finita de razão $r=e^{-jk(2\\pi/N)}$. Para $r\\neq1$, ela tem forma fechada. Escreva $S=\\sum_{n=m}^{p}r^{n}$. Então $S-rS=r^{m}-r^{p+1}$, porque todos os outros termos se cancelam, logo $S=(r^{m}-r^{p+1})/(1-r)$. Trate $r=1$ separadamente.'],
 ['Solução','Com $m=-N_1$ e $p=N_1$, $$a_k=\\frac{1}{N}\\sum_{n=-N_1}^{N_1}1\\cdot e^{-jk(2\\pi/N)n}=\\frac{1}{N}\\sum_{n=-N_1}^{N_1}r^{n}=\\frac{1}{N}\\cdot\\frac{r^{-N_1}-r^{N_1+1}}{1-r}.$$ O limite inferior é $n=-N_1$, então o primeiro termo do numerador é $r^{-N_1}=e^{+jk(2\\pi/N)N_1}$, com expoente positivo. Por extenso, $$a_k=\\frac{1}{N}\\cdot\\frac{e^{jk(2\\pi/N)N_1}-e^{-jk(2\\pi/N)(N_1+1)}}{1-e^{-jk(2\\pi/N)}}.$$ Ponha $e^{-jk\\pi/N}$ em evidência no numerador. Os expoentes que restam são $jk(2\\pi/N)N_1+jk\\pi/N=jk(2\\pi/N)(N_1+\\tfrac12)$ e $-jk(2\\pi/N)(N_1+1)+jk\\pi/N=-jk(2\\pi/N)(N_1+\\tfrac12)$, então o colchete é $2j$ vezes um seno: $$\\begin{aligned}&e^{jk(2\\pi/N)N_1}-e^{-jk(2\\pi/N)(N_1+1)}\\\\&\\quad=e^{-jk\\pi/N}\\Bigl[e^{jk(2\\pi/N)(N_1+\\frac12)}-e^{-jk(2\\pi/N)(N_1+\\frac12)}\\Bigr]\\\\&\\quad=e^{-jk\\pi/N}\\,2j\\sin\\!\\left(\\tfrac{2\\pi k}{N}\\bigl(N_1+\\tfrac12\\bigr)\\right).\\end{aligned}$$ Ponha o mesmo $e^{-jk\\pi/N}$ em evidência no denominador: $$1-e^{-jk(2\\pi/N)}=e^{-jk\\pi/N}\\bigl[e^{jk\\pi/N}-e^{-jk\\pi/N}\\bigr]=e^{-jk\\pi/N}\\,2j\\sin\\!\\left(\\tfrac{\\pi k}{N}\\right).$$ Os fatores $e^{-jk\\pi/N}$ e $2j$ se cancelam. Quando $k$ é múltiplo de $N$, $r=e^{-j2\\pi(k/N)}=1$, todo termo da soma vale 1, e há $2N_1+1$ termos. Logo $$a_k=\\begin{cases}\\dfrac{2N_1+1}{N},&k=0,\\pm N,\\pm2N,\\dots\\\\[12pt]\\dfrac{\\sin\\bigl(\\tfrac{2\\pi k}{N}(N_1+\\tfrac12)\\bigr)}{N\\sin(\\pi k/N)},&\\text{caso contrário.}\\end{cases}$$'],
 ['Verificação','Aqui $|r|=1$ em todo $k$: $r$ está na circunferência unitária. Assim, a regra $|r|<1$ de uma soma geométrica infinita não se aplica, e ela não é necessária, porque uma soma finita exige somente $r\\neq1$. Para $N=10$ e $N_1=2$, o primeiro ramo dá $a_0=(2\\cdot2+1)/10=0.5$, a média de cinco uns em dez amostras. Quando $k\\to0$, o segundo ramo tende a $\\frac{(2\\pi k/N)(N_1+\\frac12)}{N\\pi k/N}=\\frac{2N_1+1}{N}$, o mesmo valor.']
]},
{t:'figrow', n:2, items:[
 {svg:()=>{const a=ax2({xr:[-16,16],yr:[-0.25,1.7],xlabel:'n',ylabel:'x[n]',ytarget:2});
   a.stem(D(n=>{const m=n-10*Math.round(n/10);return Math.abs(m)<=2?1:0;},-16,16),{color:C.in,r:2.6,showZero:true});
   a.span(8,12,1.3,'2N_1+1',{color:C.coral,fs:13,tex:true}); return a.svg();},
  cap:'$N=10$, $N_1=2$: cinco uns e cinco zeros em cada período.'},
 {svg:()=>{const b=ax2({xr:[-1.6,1.6],yr:[-1.4,1.4]}), r=(b.x1-b.x0)/(b.y0-b.y1);
   const a=ax2({xr:[-1.4*r,1.4*r],yr:[-1.4,1.4],xlabel:'\\operatorname{Re}\\{r\\}',ylabel:'\\operatorname{Im}\\{r\\}'});
   a.curve(x=>Math.sqrt(Math.max(0,1-x*x)),{color:C.muted,width:1.2,dash:'4 4',n:800});
   a.curve(x=>-Math.sqrt(Math.max(0,1-x*x)),{color:C.muted,width:1.2,dash:'4 4',n:800});
   for(let k=0;k<10;k++){const th=-2*Math.PI*k/10;a.point(Math.cos(th),Math.sin(th),{color:k===0?C.err:C.in,r:4.2});}
   a.note(1.1,0.22,'r=1\\text{ em }k=0',{anchor:'start',color:C.err,fs:12,tex:true}); return a.svg();},
  cap:'Os dez valores de $r=e^{-jk2\\pi/10}$. Todos têm $|r|=1$; só $k=0$ dá $r=1$.'}
]},
{t:'p', text:'Cada parâmetro tem uma função. Os $2N_1+1$ uns determinam a altura e a largura de cada lóbulo. O período $N$ determina a distância entre as repetições dos picos em $k$ e multiplica cada coeficiente por $1/N$. Com $N_1=2$, o pico é $5/N$: $0.5$ para $N=10$, $0.25$ para $N=20$ e $0.167$ para $N=30$. Com $N=12$ e $N_1=1$, $a_0=(2\\cdot1+1)/12=\\tfrac{3}{12}=\\tfrac14$.'},
{t:'figrow', n:3, items:[10,20,30].map(N=>({svg:()=>{const a=ax3({xr:[-46.5,46.5],yr:[-0.2,0.62],xlabel:'k',ylabel:'a_k',ytarget:3,xticksOverride:[-30,30]});
   a.stem(D(q=>dtRect(q,N,2),-45,45),{color:C.in,r:1.6,showZero:true}); return a.svg();},
  cap:'$N='+N+'$, $N_1=2$.'}))},
{t:'p', text:'Reconstrua $x[n]$ a partir de todos os $N$ coeficientes com a soma de síntese. Cada amostra cai exatamente em 1 ou 0. A soma tem $N$ termos e termina. Nada é truncado, então não há sobressinal que se recuse a diminuir.'},

{t:'ex', hd:'Exemplo 4.12 — um dente de serra discreto', rows:[
 ['Dados','$x[n]=n$ para $-5\\le n\\le5$, repetido com período $N=11$.'],
 ['Pedido','Todos os coeficientes.'],
 ['Método','Substitua na soma de análise com $\\omega_0=2\\pi/11$. A sequência é ímpar, então agrupe o termo em $n=m$ com o termo em $n=-m$ antes de expandir. Com $e^{j\\theta}-e^{-j\\theta}=2j\\sin\\theta$, $$m\\,e^{-jk\\omega_0m}+(-m)\\,e^{+jk\\omega_0m}=-m\\bigl(e^{jk\\omega_0m}-e^{-jk\\omega_0m}\\bigr)=-2jm\\sin(k\\omega_0m).$$'],
 ['Solução','O termo CC é a média dos onze valores, e eles se cancelam aos pares: $$a_0=\\frac{1}{11}\\sum_{n=-5}^{5}n=\\frac{1}{11}\\bigl[(-5)+(-4)+\\dots+4+5\\bigr]=0.$$ Para $k$ geral, o termo $n=0$ é nulo, e os dez termos restantes formam cinco pares: $$\\begin{aligned}a_k&=\\frac{1}{11}\\sum_{n=-5}^{5}n\\,e^{-jk(2\\pi/11)n}\\\\&=\\frac{1}{11}\\sum_{m=1}^{5}\\Bigl[m\\,e^{-jk(2\\pi/11)m}+(-m)\\,e^{+jk(2\\pi/11)m}\\Bigr]\\\\&=\\frac{1}{11}\\sum_{m=1}^{5}\\bigl(-2jm\\bigr)\\sin\\!\\left(\\frac{2\\pi km}{11}\\right)\\\\&=-\\frac{2j}{11}\\sum_{m=1}^{5}m\\,\\sin\\!\\left(\\frac{2\\pi km}{11}\\right).\\end{aligned}$$ Para $k=1$, os cinco termos são $1\\sin\\frac{2\\pi}{11}+2\\sin\\frac{4\\pi}{11}+3\\sin\\frac{6\\pi}{11}+4\\sin\\frac{8\\pi}{11}+5\\sin\\frac{10\\pi}{11}=0.5406+1.8193+2.9695+3.0230+1.4087=9.7610$, logo $a_1=-j\\,\\tfrac{2}{11}(9.7610)=-j1.7747$.'],
 ['Verificação','Todo coeficiente é puramente imaginário, como exige uma sequência real e ímpar, então cada fase é $+\\pi/2$ ou $-\\pi/2$. A sequência é ímpar, logo $a_{-1}=-a_1=+j1.7747$. A maior magnitude é $|a_{\\pm1}|=1.7747$, e ela volta em $k=\\pm10,\\pm12,\\dots$ porque $a_{k+11}=a_k$. Os onze coeficientes de $k=-5$ a $k=5$ são a resposta completa.']
]},
{t:'figrow', n:2, items:[
 {svg:()=>{const a=ax2({xr:[-17.8,17.8],yr:[-6.4,7.4],xlabel:'n',ylabel:'x[n]'});
   a.stem(D(n=>n-11*Math.round(n/11),-17,17),{color:C.in,r:2.4,showZero:true});
   a.span(6,16,6.4,'N=11',{color:C.coral,fs:13,tex:true}); return a.svg();},
  cap:'Uma rampa de $-5$ a $5$, repetida a cada 11 amostras.'},
 {svg:()=>{const a=ax2({xr:[-17.5,17.5],yr:[-0.15,2.1],xlabel:'k',ylabel:'|a_k|',ytarget:4});
   a.stem(D(k=>Math.abs(sawS(k)),-17,17),{color:C.in,r:2.4,showZero:true}); return a.svg();},
  cap:'$|a_k|$: máximo em $k=\\pm1$, repetindo-se a cada 11.'}
]},

/* ================================================================ 4.5 */
{t:'h2', num:'4.5', text:'Propriedades'},
{t:'p', text:'Cada propriedade diz como uma operação sobre um sinal periódico altera seus coeficientes. A notação $x\\leftrightarrow a_k$ associa um sinal periódico aos seus coeficientes. Em toda esta seção, $x$ e $y$ têm o mesmo período, $T_0$ ou $N$, com coeficientes $a_k$ e $b_k$. A Seção 4.7 reúne todas as propriedades em duas tabelas.'},
{t:'h3', text:'Linearidade e deslocamento no tempo'},
{t:'p', text:'A equação de análise é uma integral, e uma integral é linear, logo $Ax(t)+By(t)\\leftrightarrow Aa_k+Bb_k$. O mesmo vale para sequências. Para um deslocamento, substitua $\\tau=t-t_0$, logo $t=\\tau+t_0$ e $\\d t=\\d\\tau$. Quando $t$ percorre o período $0<t<T_0$, $\\tau$ percorre $-t_0<\\tau<T_0-t_0$, que também é um período completo. O fator $e^{-jk\\omega_0t_0}$ não depende de $\\tau$ e sai da integral:'},
{t:'eq', tex:'\\begin{aligned}\\frac{1}{T_0}\\int_{0}^{T_0}x(t-t_0)\\,e^{-jk\\omega_0t}\\,\\d t&=\\frac{1}{T_0}\\int_{-t_0}^{T_0-t_0}x(\\tau)\\,e^{-jk\\omega_0(\\tau+t_0)}\\,\\d\\tau\\\\&=e^{-jk\\omega_0t_0}\\,\\frac{1}{T_0}\\int_{-t_0}^{T_0-t_0}x(\\tau)\\,e^{-jk\\omega_0\\tau}\\,\\d\\tau=e^{-jk\\omega_0t_0}\\,a_k.\\end{aligned}'},
{t:'eqbox', cap:'Deslocamento no tempo',
 tex:['x(t-t_0)\\;\\longleftrightarrow\\;a_k\\,e^{-jk\\omega_0t_0},\\qquad x[n-n_0]\\;\\longleftrightarrow\\;a_k\\,e^{-jk(2\\pi/N)n_0}'],
 after:'A demonstração em tempo discreto é a mesma, com uma soma e a mudança de índice $r=n-n_0$.'},
{t:'p', text:'O fator tem módulo 1, $|e^{-jk\\omega_0t_0}|=1$. Assim, um deslocamento nunca altera uma magnitude: $|b_k|=|a_k|$ em todo $k$. Ele altera cada fase em $-k\\omega_0t_0$, proporcionalmente ao índice da harmônica. Dois sinais que diferem apenas por um atraso têm o mesmo gráfico de magnitude. Tudo o que os distingue está na fase. Para uma onda com $T_0=2$ ($\\omega_0=\\pi$ rad/s) atrasada de $t_0=0.4$, a fase de $a_1$ muda em $-1\\cdot\\pi\\cdot0.4=-0.4\\pi$. Um atraso de meio período, $t_0=T_0/2$, multiplica $a_1$ por $e^{-j\\omega_0T_0/2}=e^{-j\\pi}=-1$.'},
{t:'figrow', n:2, items:[
 {svg:()=>{const a=ax2({xr:[-2.2,2.2],yr:[-0.35,1.6],xlabel:'t',ylabel:'\\text{amplitude}',ytarget:2});
   a.curve(t=>rectWave(t,2,0.5),{color:C.in,n:3000,dash:'6 5'});
   a.curve(t=>rectWave(t-0.4,2,0.5),{color:C.out,n:3000});
   a.span(1.5,1.9,1.3,'t_0',{color:C.coral,fs:13,tex:true}); return a.svg();},
  cap:'Uma onda retangular com $T_0=2$ (tracejada), atrasada de $t_0=0.4$ (contínua).'},
 {svg:()=>{const a=ax2({xr:[-8.5,8.5],yr:[-3.6,3.6],xlabel:'k',ylabel:'\\angle b_k-\\angle a_k\\;(\\text{rad})',yticksOverride:[-Math.PI,0,Math.PI],ytickfmt:piTick});
   a.stem(D(k=>Math.abs(aq(k))<1e-12?0:wrap(-0.4*Math.PI*k),-8,8),{color:C.mid,r:2.6,showZero:true}); return a.svg();},
  cap:'A mudança de fase $-0.4\\pi k$, desenhada em $[-\\pi,\\pi]$. Onde $a_k=0$, não há fase para mudar.'}
]},

{t:'h3', text:'Reflexão no tempo e conjugação'},
{t:'p', text:'Para a reflexão no tempo, tome o período de $-T_0/2$ a $T_0/2$ e substitua $\\tau=-t$, logo $\\d t=-\\d\\tau$. O limite $t=-T_0/2$ passa a $\\tau=T_0/2$, e $t=T_0/2$ passa a $\\tau=-T_0/2$. Trocar os limites elimina o sinal de menos:'},
{t:'eq', tex:'\\begin{aligned}\\frac{1}{T_0}\\int_{-T_0/2}^{T_0/2}x(-t)\\,e^{-jk\\omega_0t}\\,\\d t&=\\frac{1}{T_0}\\int_{T_0/2}^{-T_0/2}x(\\tau)\\,e^{jk\\omega_0\\tau}\\,(-\\d\\tau)\\\\&=\\frac{1}{T_0}\\int_{-T_0/2}^{T_0/2}x(\\tau)\\,e^{-j(-k)\\omega_0\\tau}\\,\\d\\tau=a_{-k}.\\end{aligned}'},
{t:'p', text:'Para a conjugação, tome o conjugado da equação de síntese termo a termo e depois renomeie o índice $k$ como $-k$. A soma percorre todos os inteiros, então a troca de nome não a altera:'},
{t:'eq', tex:'x^{*}(t)=\\sum_{k=-\\infty}^{\\infty}a_k^{*}\\,e^{-jk\\omega_0t}=\\sum_{k=-\\infty}^{\\infty}a_{-k}^{*}\\,e^{jk\\omega_0t}.'},
{t:'eqbox', cap:'Reflexão e conjugação',
 tex:['x(-t)\\;\\longleftrightarrow\\;a_{-k},\\qquad x^{*}(t)\\;\\longleftrightarrow\\;a_{-k}^{*}'],
 after:'As mesmas duas regras valem para $x[-n]$ e $x^{*}[n]$.'},
{t:'p', text:'Essas duas regras dão a simetria dos coeficientes. Os coeficientes de um sinal são únicos, porque a equação de análise dá um valor para cada $k$. Assim, um sinal igual ao seu próprio conjugado, ou à sua própria reflexão, deve ter coeficientes correspondentes.'},
{t:'ul', items:[
 '<b>Real:</b> $x=x^{*}$, logo $a_k=a_{-k}^{*}$, isto é, $a_{-k}=a_k^{*}$. Então $|a_k|$ é par em $k$ e $\\angle a_k$ é ímpar.',
 '<b>Real e par:</b> ser par dá $a_{-k}=a_k$. Com $a_{-k}=a_k^{*}$, isso é $a_k=a_k^{*}$, logo todo $a_k$ é real, e par em $k$.',
 '<b>Real e ímpar:</b> ser ímpar, $x(-t)=-x(t)$, dá $a_{-k}=-a_k$. Com $a_{-k}=a_k^{*}$, isso é $a_k^{*}=-a_k$, logo $\\operatorname{Re}\\{a_k\\}=0$: todo $a_k$ é puramente imaginário, e ímpar em $k$.'
]},
{t:'p', text:'A onda retangular do Exemplo 4.7 é real e par, e seus coeficientes são reais. O dente de serra do Exemplo 4.8 é real e ímpar, e seus coeficientes são puramente imaginários. Um sinal real e par não pode ter $a_2=0.1+0.2j$, porque esse número não é real.'},
{t:'p', text:'Um sinal real que não é par nem ímpar se separa numa parte par e numa parte ímpar. Escreva cada parte como uma combinação de $x(t)$ e $x(-t)$. Aplique a linearidade e a reflexão no tempo, e depois use $a_{-k}=a_k^{*}$ para um sinal real:'},
{t:'eq', tex:'\\begin{aligned}\\Ev\\{x(t)\\}=\\tfrac12x(t)+\\tfrac12x(-t)&\\;\\leftrightarrow\\;\\tfrac12a_k+\\tfrac12a_{-k}=\\tfrac12\\bigl(a_k+a_k^{*}\\bigr)=\\operatorname{Re}\\{a_k\\},\\\\\\Od\\{x(t)\\}=\\tfrac12x(t)-\\tfrac12x(-t)&\\;\\leftrightarrow\\;\\tfrac12a_k-\\tfrac12a_{-k}=\\tfrac12\\bigl(a_k-a_k^{*}\\bigr)=j\\operatorname{Im}\\{a_k\\}.\\end{aligned}'},
{t:'p', text:'A última igualdade de cada linha usa $a_k+a_k^{*}=2\\operatorname{Re}\\{a_k\\}$ e $a_k-a_k^{*}=2j\\operatorname{Im}\\{a_k\\}$. Assim, a parte par de um sinal real carrega as partes reais dos coeficientes, e a parte ímpar carrega as partes imaginárias. Por exemplo, se $x$ é real e $a_1=0.3-0.4j$, o coeficiente de $\\Ev\\{x\\}$ em $k=1$ é $0.3$ e o coeficiente de $\\Od\\{x\\}$ é $j(-0.4)=-0.4j$. Para um sinal real, os coeficientes em $k$ negativo não trazem nada novo: calcule-os para $k\\ge0$ e tome o conjugado.'},
{t:'figrow', n:2, items:[
 {svg:()=>{const a=ax2({xr:[-8.5,8.5],yr:[-0.35,0.62],xlabel:'k',ylabel:'\\operatorname{Re}\\{a_k\\}',ytarget:4});
   a.stem(D(k=>aq(k)*Math.cos(0.4*Math.PI*k),-8,8),{color:C.mid,r:2.6,showZero:true}); return a.svg();},
  cap:'A onda atrasada da figura anterior: $\\operatorname{Re}\\{a_k\\}$, par em $k$.'},
 {svg:()=>{const a=ax2({xr:[-8.5,8.5],yr:[-0.35,0.35],xlabel:'k',ylabel:'\\operatorname{Im}\\{a_k\\}',ytarget:4});
   a.stem(D(k=>-aq(k)*Math.sin(0.4*Math.PI*k),-8,8),{color:C.err,r:2.6,showZero:true}); return a.svg();},
  cap:'$\\operatorname{Im}\\{a_k\\}$, ímpar em $k$.'}
]},

{t:'h3', text:'Deslocamento na frequência e mudança de escala no tempo'},
{t:'p', text:'Multiplique $x(t)$ pela harmônica $e^{jM\\omega_0t}$, com $M$ inteiro, de modo que o produto mantenha o período $T_0$. Renomeie o índice como $k=\\ell+M$:'},
{t:'eq', tex:'e^{jM\\omega_0t}\\sum_{\\ell=-\\infty}^{\\infty}a_\\ell\\,e^{j\\ell\\omega_0t}=\\sum_{\\ell=-\\infty}^{\\infty}a_\\ell\\,e^{j(\\ell+M)\\omega_0t}=\\sum_{k=-\\infty}^{\\infty}a_{k-M}\\,e^{jk\\omega_0t}.'},
{t:'p', text:'Logo $e^{jM\\omega_0t}x(t)\\leftrightarrow a_{k-M}$: a sequência inteira de coeficientes se desloca $M$ posições. Em tempo discreto, $e^{jM(2\\pi/N)n}x[n]\\leftrightarrow a_{k-M}$ pelos mesmos passos.'},
{t:'p', text:'A mudança de escala no tempo em tempo contínuo, $x(\\alpha t)$ com $\\alpha>0$, muda o período para $T_0/\\alpha$ e a frequência fundamental para $\\alpha\\omega_0$. Substitua $\\alpha t$ na equação de síntese:'},
{t:'eq', tex:'x(\\alpha t)=\\sum_{k=-\\infty}^{\\infty}a_k\\,e^{jk\\omega_0(\\alpha t)}=\\sum_{k=-\\infty}^{\\infty}a_k\\,e^{jk(\\alpha\\omega_0)t}.'},
{t:'p', text:'Essa é uma série de Fourier com frequência fundamental $\\alpha\\omega_0$ e os mesmos coeficientes. Os coeficientes são únicos, então eles são os coeficientes de $x(\\alpha t)$. Cada $a_k$ mantém o seu valor e passa para a frequência $k\\alpha\\omega_0$. Por exemplo, se $x(t)$ tem $a_3=0.3$, então $x(2t)$ também tem $0.3$ em $k=3$, agora na frequência $6\\omega_0$.'},
{t:'figrow', n:2, items:[
 {svg:()=>{const a=ax2({xr:[-2.2,2.2],yr:[-0.35,1.4],xlabel:'t',ylabel:'x(t)',ytarget:2});
   a.curve(t=>rectWave(t,2,0.5),{color:C.in,n:3000}); return a.svg();},
  cap:'$x(t)$ com $T_0=2$.'},
 {svg:()=>{const a=ax2({xr:[-2.2,2.2],yr:[-0.35,1.4],xlabel:'t',ylabel:'x(2t)',ytarget:2});
   a.curve(t=>rectWave(2*t,2,0.5),{color:C.out,n:3000}); return a.svg();},
  cap:'$x(2t)$: o período cai à metade, para 1, e $\\omega_0$ dobra.'}
]},
{t:'p', text:'Em tempo discreto, não existe $x(\\alpha n)$ para $\\alpha$ fracionário. A versão discreta da expansão insere zeros. Para um inteiro positivo $m$, defina'},
{t:'eq', tex:'x_{(m)}[n]=\\begin{cases}x[n/m],&n\\text{ múltiplo de }m,\\\\0,&\\text{caso contrário.}\\end{cases}'},
{t:'p', text:'Toda amostra de $x$ é mantida e $m-1$ zeros seguem cada uma, então o período passa a $mN$. Na soma de análise sobre um período de $mN$ amostras, só contribui $n=mr$ com $r=0,\\dots,N-1$, e ali $x_{(m)}[mr]=x[r]$. O expoente se simplifica porque $\\frac{2\\pi}{mN}\\cdot mr=\\frac{2\\pi}{N}r$:'},
{t:'eq', tex:'\\begin{aligned}b_k&=\\frac{1}{mN}\\sum_{n=0}^{mN-1}x_{(m)}[n]\\,e^{-jk\\frac{2\\pi}{mN}n}=\\frac{1}{mN}\\sum_{r=0}^{N-1}x[r]\\,e^{-jk\\frac{2\\pi}{mN}mr}\\\\&=\\frac{1}{m}\\cdot\\frac{1}{N}\\sum_{r=0}^{N-1}x[r]\\,e^{-jk\\frac{2\\pi}{N}r}=\\frac{a_k}{m}.\\end{aligned}'},
{t:'box', kind:'warn', hd:'Diferente do tempo contínuo', html:'$x(\\alpha t)$ mantém seus coeficientes. $x_{(m)}[n]$ os divide por $m$, porque as mesmas amostras entram numa média sobre $m$ vezes mais pontos. Por exemplo, $x[n]=1,0$ em repetição tem $N=2$ e $a_0=\\tfrac12$. Expandida com $m=3$, ela passa a $1,0,0,0,0,0$ em repetição, com $a_0=\\tfrac12\\cdot\\tfrac13=\\tfrac16$: um 1 em seis amostras.'},
{t:'figrow', n:2, items:[
 {svg:()=>{const s=[1,0.5,0,0.5];const a=ax2({xr:[-1,25],yr:[-0.15,1.3],xlabel:'n',ylabel:'x[n]',ytarget:2});
   a.stem(D(n=>s[((n%4)+4)%4],0,24),{color:C.in,r:2.6,showZero:true}); return a.svg();},
  cap:'$x[n]$ com $N=4$.'},
 {svg:()=>{const s=[1,0.5,0,0.5];const a=ax2({xr:[-1,25],yr:[-0.15,1.3],xlabel:'n',ylabel:'x_{(3)}[n]',ytarget:2});
   a.stem(D(n=>n%3===0?s[(n/3)%4]:0,0,24),{color:C.out,r:2.6,showZero:true}); return a.svg();},
  cap:'$x_{(3)}[n]$: dois zeros após cada amostra, período $12$.'}
]},

{t:'h3', text:'Convolução periódica'},
{t:'p', text:'Dois sinais periódicos não podem ser convoluídos ao longo de todo o tempo: a integral não convergiria. Em vez disso, integre sobre um período. O resultado $z(t)=\\int_{T_0}x(\\tau)\\,y(t-\\tau)\\,\\d\\tau$ tem período $T_0$. Para encontrar seus coeficientes, substitua $z$ na equação de análise e troque a ordem das duas integrais. Na integral interna, faça $\\sigma=t-\\tau$ com $\\tau$ fixo; $t$ percorrendo um período dá $\\sigma$ percorrendo um período, e $e^{-jk\\omega_0t}=e^{-jk\\omega_0\\sigma}e^{-jk\\omega_0\\tau}$:'},
{t:'eq', tex:'\\begin{aligned}c_k&=\\frac{1}{T_0}\\int_{T_0}\\Bigl[\\int_{T_0}x(\\tau)\\,y(t-\\tau)\\,\\d\\tau\\Bigr]e^{-jk\\omega_0t}\\,\\d t\\\\&=\\frac{1}{T_0}\\int_{T_0}x(\\tau)\\Bigl[\\int_{T_0}y(t-\\tau)\\,e^{-jk\\omega_0t}\\,\\d t\\Bigr]\\d\\tau\\\\&=\\frac{1}{T_0}\\int_{T_0}x(\\tau)\\,e^{-jk\\omega_0\\tau}\\Bigl[\\int_{T_0}y(\\sigma)\\,e^{-jk\\omega_0\\sigma}\\,\\d\\sigma\\Bigr]\\d\\tau\\\\&=\\frac{1}{T_0}\\int_{T_0}x(\\tau)\\,e^{-jk\\omega_0\\tau}\\,\\bigl[T_0\\,b_k\\bigr]\\,\\d\\tau=T_0\\,b_k\\,a_k.\\end{aligned}'},
{t:'eqbox', cap:'Convolução periódica',
 tex:['\\int_{T_0}x(\\tau)\\,y(t-\\tau)\\,\\d\\tau\\;\\longleftrightarrow\\;T_0\\,a_k\\,b_k,\\qquad \\sum_{r=\\langle N\\rangle}x[r]\\,y[n-r]\\;\\longleftrightarrow\\;N\\,a_k\\,b_k'],
 after:'A demonstração em tempo discreto é a mesma, com somas, e o fator é $N$. Mantenha o fator $T_0$ ou $N$: sem ele, a forma do resultado está certa e o seu tamanho está errado.'},
{t:'ex', hd:'Exemplo 4.13 — uma onda retangular convoluída com ela mesma', rows:[
 ['Dados','A onda retangular com $T_0=2$ e $T_1=0.5$: $x(t)=1$ para $|t|<0.5$ e $0$ para $0.5<|t|<1$, em repetição. Seja $z(t)=\\int_{T_0}x(\\tau)\\,x(t-\\tau)\\,\\d\\tau$.'],
 ['Pedido','Os coeficientes de $z$, sua média e sua forma.'],
 ['Método','Aqui $T_0=4T_1$, então o Exemplo 4.7 dá $a_0=\\tfrac12$ e $a_k=\\sin(\\pi k/2)/(\\pi k)$. Aplique a propriedade da convolução periódica com $b_k=a_k$. Para a forma, calcule diretamente a sobreposição dos dois pulsos.'],
 ['Solução','A propriedade dá $c_k=T_0a_k^{2}=2a_k^{2}$. Logo $c_0=2\\cdot\\tfrac14=\\tfrac12$. Para $k$ ímpar, $\\sin^{2}(\\pi k/2)=1$ e $c_k=2/(\\pi^{2}k^{2})$. Para $k\\neq0$ par, $c_k=0$. A média de $z$ é $c_0=\\tfrac12$. Para a forma, tome $\\tau$ no período $-1<\\tau<1$ e $0\\le t\\le1$. O primeiro pulso vale 1 em $-\\tfrac12<\\tau<\\tfrac12$. O segundo, $x(t-\\tau)$, vale 1 em $t-\\tfrac12<\\tau<t+\\tfrac12$. Eles se sobrepõem em $t-\\tfrac12<\\tau<\\tfrac12$, de comprimento $1-t$. Por simetria, a sobreposição é $1+t$ para $-1\\le t\\le0$. Logo $z(t)=1-|t|$ em $|t|\\le1$, repetido a cada 2: uma onda triangular com pico 1.'],
 ['Verificação','A média do triângulo num período é $\\frac12\\int_{-1}^{1}(1-|t|)\\,\\d t=\\frac12\\cdot2\\Bigl[t-\\frac{t^{2}}{2}\\Bigr]_0^1=\\frac12\\cdot2\\cdot\\frac12=\\frac12=c_0$. Calcule também $c_1$ do triângulo diretamente. O triângulo é par, logo $c_1=\\frac12\\int_{-1}^{1}(1-|t|)\\cos(\\pi t)\\,\\d t=\\int_0^1(1-t)\\cos(\\pi t)\\,\\d t$. Por partes, com $u=1-t$ e $\\d v=\\cos(\\pi t)\\,\\d t$: $\\Bigl[(1-t)\\frac{\\sin\\pi t}{\\pi}\\Bigr]_0^1+\\int_0^1\\frac{\\sin\\pi t}{\\pi}\\,\\d t=0+\\frac{1}{\\pi}\\Bigl[-\\frac{\\cos\\pi t}{\\pi}\\Bigr]_0^1=\\frac{2}{\\pi^{2}}$. A propriedade dá $2a_1^{2}=2/\\pi^{2}$.']
]},
{t:'figrow', n:2, items:[
 {svg:()=>{const a=ax2({xr:[-2.2,2.2],yr:[-0.3,1.4],xlabel:'t',ylabel:'x(t)',ytarget:2});
   a.curve(t=>rectWave(t,2,0.5),{color:C.in,n:3000}); return a.svg();},
  cap:'A onda retangular, $T_0=2$, $T_1=0.5$.'},
 {svg:()=>{const a=ax2({xr:[-2.2,2.2],yr:[-0.3,1.4],xlabel:'t',ylabel:'z(t)',ytarget:2});
   a.curve(t=>{const u=t-2*Math.round(t/2);return 1-Math.abs(u);},{color:C.out,n:3000}); return a.svg();},
  cap:'Sua convolução periódica com ela mesma: uma onda triangular, pico 1, média $\\tfrac12$.'}
]},

{t:'h3', text:'Multiplicação'},
{t:'p', text:'Multiplique as duas somas de síntese. Use um segundo índice $m$ na segunda soma, para que as duas fiquem separadas. Depois reúna os termos com o mesmo índice total $k=\\ell+m$, isto é, $m=k-\\ell$:'},
{t:'eq', tex:'\\begin{aligned}x(t)\\,y(t)&=\\sum_{\\ell=-\\infty}^{\\infty}a_\\ell\\,e^{j\\ell\\omega_0t}\\sum_{m=-\\infty}^{\\infty}b_m\\,e^{jm\\omega_0t}=\\sum_{\\ell}\\sum_{m}a_\\ell\\,b_m\\,e^{j(\\ell+m)\\omega_0t}\\\\&=\\sum_{k=-\\infty}^{\\infty}\\Bigl(\\sum_{\\ell=-\\infty}^{\\infty}a_\\ell\\,b_{k-\\ell}\\Bigr)e^{jk\\omega_0t}.\\end{aligned}'},
{t:'p', text:'Os índices $\\ell$ e $k-\\ell$ somam $k$, então os novos coeficientes são uma convolução das duas sequências de coeficientes. Em tempo discreto, as duas somas de síntese percorrem um período. Para $\\ell$ fixo, quando $m$ percorre um período, $k=\\ell+m$ também percorre, e $b$ se repete a cada $N$, logo'},
{t:'eq', tex:'x[n]\\,y[n]=\\sum_{\\ell=\\langle N\\rangle}\\sum_{m=\\langle N\\rangle}a_\\ell\\,b_m\\,e^{j(\\ell+m)(2\\pi/N)n}=\\sum_{k=\\langle N\\rangle}\\Bigl(\\sum_{\\ell=\\langle N\\rangle}a_\\ell\\,b_{k-\\ell}\\Bigr)e^{jk(2\\pi/N)n}.'},
{t:'eqbox', cap:'Multiplicação',
 tex:['x(t)\\,y(t)\\;\\longleftrightarrow\\;\\sum_{\\ell=-\\infty}^{\\infty}a_\\ell\\,b_{k-\\ell},\\qquad x[n]\\,y[n]\\;\\longleftrightarrow\\;\\sum_{\\ell=\\langle N\\rangle}a_\\ell\\,b_{k-\\ell}']},
{t:'box', kind:'err', hd:'Um período de $\\ell$', html:'O produto em tempo discreto soma somente sobre um período de $\\ell$: é uma convolução <b>periódica</b> dos coeficientes. Os coeficientes de tempo discreto se repetem, então uma soma sobre todo $\\ell$ somaria os mesmos $N$ produtos repetidas vezes e divergiria.'},
{t:'p', text:'Por exemplo, tome $x(t)=y(t)=\\cos(\\omega_0t)$, com $a_{\\pm1}=\\tfrac12$ e todos os outros $a_k=0$. O produto $\\cos^{2}(\\omega_0t)$ tem $c_0=a_1a_{-1}+a_{-1}a_1=\\tfrac14+\\tfrac14=\\tfrac12$ e $c_{\\pm2}=a_{\\pm1}a_{\\pm1}=\\tfrac14$. Todos os termos de $c_{\\pm1}$ contêm $a_0=0$, logo $c_{\\pm1}=0$. Isso concorda com $\\cos^{2}\\theta=\\tfrac12+\\tfrac12\\cos2\\theta=\\tfrac12+\\tfrac14e^{j2\\theta}+\\tfrac14e^{-j2\\theta}$.'},
{t:'figrow', n:2, items:[
 {svg:()=>{const a=ax2({xr:[-4.5,4.5],yr:[-0.06,0.66],xlabel:'k',ylabel:'a_k',ytarget:4});
   a.stem(D(q=>Math.abs(q)===1?0.5:0,-4,4),{color:C.in,r:3,showZero:true}); return a.svg();},
  cap:'$\\cos(\\omega_0t)$: $a_{\\pm1}=\\tfrac12$.'},
 {svg:()=>{const a=ax2({xr:[-4.5,4.5],yr:[-0.06,0.66],xlabel:'k',ylabel:'c_k',ytarget:4});
   a.stem(D(q=>q===0?0.5:(Math.abs(q)===2?0.25:0),-4,4),{color:C.out,r:3,showZero:true}); return a.svg();},
  cap:'$\\cos^{2}(\\omega_0t)$: o par convoluído com ele mesmo.'}
]},

{t:'h3', text:'Diferenciação e integração'},
{t:'p', text:'Derive a equação de síntese termo a termo. A derivada de $e^{jk\\omega_0t}$ é $jk\\omega_0\\,e^{jk\\omega_0t}$:'},
{t:'eq', tex:'\\frac{\\d x(t)}{\\d t}=\\sum_{k=-\\infty}^{\\infty}a_k\\,\\frac{\\d}{\\d t}e^{jk\\omega_0t}=\\sum_{k=-\\infty}^{\\infty}jk\\omega_0\\,a_k\\,e^{jk\\omega_0t}.'},
{t:'p', text:'Logo $\\d x/\\d t\\leftrightarrow jk\\omega_0a_k$. O fator cresce com $k$, então a diferenciação amplifica as harmônicas altas. Por exemplo, $x(t)=\\sin(\\pi t)$ tem $\\omega_0=\\pi$ e $a_1=\\tfrac{1}{2j}$. A derivada tem $jk\\omega_0a_1=j\\pi\\cdot\\tfrac{1}{2j}=\\tfrac{\\pi}{2}$ em $k=1$. Diretamente, $\\d x/\\d t=\\pi\\cos(\\pi t)$, cujo coeficiente em $k=1$ é $\\tfrac{\\pi}{2}$.'},
{t:'p', text:'A integração aplica a mesma regra ao contrário. Suponha que a integral cumulativa $y(t)=\\int_{-\\infty}^{t}x(\\tau)\\,\\d\\tau$ seja periódica, com coeficientes $c_k$. Então $\\d y/\\d t=x$, e a regra da diferenciação dá $jk\\omega_0c_k=a_k$ para todo $k$. Em $k=0$, isso diz $0=a_0$. Logo, uma integral periódica exige $a_0=0$. Para $k\\neq0$, $c_k=a_k/(jk\\omega_0)$. A regra não determina $c_0$, a média de $y$; ela depende da constante de integração.'},
{t:'eqbox', cap:'Diferenciação e integração',
 tex:['\\frac{\\d x(t)}{\\d t}\\;\\longleftrightarrow\\;jk\\omega_0\\,a_k,\\qquad \\int_{-\\infty}^{t}x(\\tau)\\,\\d\\tau\\;\\longleftrightarrow\\;\\frac{a_k}{jk\\omega_0}\\ \\ (k\\neq0),\\quad\\text{somente se }a_0=0'],
 after:'Se $a_0\\neq0$, a integral da média é a rampa $a_0t$, que não é periódica. Remova a média, integre o restante e depois some $a_0t$ de volta: $\\int_0^{t}x\\,\\d\\tau=a_0t+\\int_0^{t}(x-a_0)\\,\\d\\tau$.'},
{t:'figrow', n:3, items:[
 {svg:()=>{const a=ax3({xr:[-0.2,4.2],yr:[-0.5,2.4],xlabel:'t',ylabel:'x(t)'});
   a.curve(t=>rectWave(t,2,0.5),{color:C.in,n:3000}); a.hline(0.5,{color:C.coral,dash:'4 5'}); return a.svg();},
  cap:'$x(t)$, $T_0=2$, média $a_0=0.5$ (tracejada).'},
 {svg:()=>{const a=ax3({xr:[-0.2,4.2],yr:[-0.5,2.4],xlabel:'t',ylabel:'\\text{integral}'});
   a.curve(t=>triI(t)+0.5*t,{color:C.err,n:3000}); return a.svg();},
  cap:'$\\int_0^{t}x\\,\\d\\tau$ deriva para cima.'},
 {svg:()=>{const a=ax3({xr:[-0.2,4.2],yr:[-0.5,2.4],xlabel:'t',ylabel:'\\text{integral}'});
   a.curve(triI,{color:C.out,n:3000}); return a.svg();},
  cap:'$\\int_0^{t}(x-a_0)\\,\\d\\tau$ é um triângulo periódico.'}
]},

{t:'h3', text:'Primeira diferença e soma cumulativa'},
{t:'p', text:'Em tempo discreto, a primeira diferença ocupa o lugar da derivada. Pela linearidade e pelo deslocamento no tempo com $n_0=1$,'},
{t:'eq', tex:'x[n]-x[n-1]\\;\\longleftrightarrow\\;a_k-a_k\\,e^{-jk(2\\pi/N)}=\\bigl(1-e^{-jk(2\\pi/N)}\\bigr)\\,a_k.'},
{t:'p', text:'Em $k=0$, o fator é $1-e^{0}=0$: uma diferença de uma sequência periódica sempre tem média zero. A soma cumulativa $s[n]=\\sum_{r=-\\infty}^{n}x[r]$ satisfaz $s[n]-s[n-1]=x[n]$. Se $s$ é periódica com coeficientes $c_k$, a regra da primeira diferença dá $\\bigl(1-e^{-jk(2\\pi/N)}\\bigr)c_k=a_k$. Em $k=0$, isso diz $0=a_0$, a mesma condição da integral. Nos demais casos, $c_k=a_k/\\bigl(1-e^{-jk(2\\pi/N)}\\bigr)$.'},
{t:'eqbox', cap:'Primeira diferença e soma cumulativa',
 tex:['x[n]-x[n-1]\\;\\longleftrightarrow\\;\\bigl(1-e^{-jk(2\\pi/N)}\\bigr)a_k,\\qquad \\sum_{r=-\\infty}^{n}x[r]\\;\\longleftrightarrow\\;\\frac{a_k}{1-e^{-jk(2\\pi/N)}},\\quad\\text{somente se }a_0=0'],
 after:'Se $a_0\\neq0$, cada período acrescenta $\\sum_{r=\\langle N\\rangle}x[r]=Na_0$ ao total acumulado, então a soma nunca se repete.'},
{t:'p', text:'Tome $x[n]=1,1,-1,-1$ em repetição, com $N=4$ e $a_0=\\tfrac14(1+1-1-1)=0$. Sua soma cumulativa se repete a cada 4. Agora tome $x[n]=1,1,1,-1$ em repetição, com $a_0=\\tfrac14(1+1+1-1)=\\tfrac12$. Sua soma cumulativa sobe $Na_0=4\\cdot\\tfrac12=2$ a cada período.'},
{t:'figrow', n:2, items:[
 {svg:()=>{const s=[1,1,-1,-1];const a=ax2({xr:[-0.8,16.8],yr:[-0.6,9.5],xlabel:'n',ylabel:'s[n]',ytarget:4});
   a.stem(D(n=>{let v=0;for(let r=0;r<=n;r++)v+=s[r%4];return v;},0,16),{color:C.out,r:2.6,showZero:true}); return a.svg();},
  cap:'$x[n]=1,1,-1,-1,\\dots$: média zero, e $s[n]=\\sum_{r=0}^{n}x[r]$ se repete.'},
 {svg:()=>{const s=[1,1,1,-1];const a=ax2({xr:[-0.8,16.8],yr:[-0.6,9.5],xlabel:'n',ylabel:'s[n]',ytarget:4});
   a.stem(D(n=>{let v=0;for(let r=0;r<=n;r++)v+=s[r%4];return v;},0,16),{color:C.err,r:2.6,showZero:true}); return a.svg();},
  cap:'$x[n]=1,1,1,-1,\\dots$: média $\\tfrac12$, e $s[n]$ sobe 2 a cada período.'}
]},

{t:'h3', text:'Relação de Parseval'},
{t:'eqbox', cap:'Relação de Parseval',
 tex:['\\frac{1}{T_0}\\int_{T_0}\\bigl|x(t)\\bigr|^{2}\\,\\d t=\\sum_{k=-\\infty}^{\\infty}\\bigl|a_k\\bigr|^{2}',
      '\\frac{1}{N}\\sum_{n=\\langle N\\rangle}\\bigl|x[n]\\bigr|^{2}=\\sum_{k=\\langle N\\rangle}\\bigl|a_k\\bigr|^{2}'],
 after:'O lado esquerdo é a potência média num período, com a convenção normalizada $R=1\\,\\Omega$. O lado direito a reparte entre as harmônicas: $|a_k|^{2}$ é a potência carregada somente pela harmônica $k$, e as parcelas somam o total.'},
{t:'p', text:'Para deduzir a forma de tempo contínuo, escreva $|x(t)|^{2}=x(t)\\,x^{*}(t)$. Substitua a série de $x$, e a série conjugada de $x^{*}$ com um segundo índice $m$, para que as duas somas fiquem separadas. Depois integre sobre um período. A integral de ortogonalidade da Seção 4.2 vale $T_0$ quando $m=k$ e zero nos demais casos, então só os termos com $m=k$ sobrevivem:'},
{t:'eq', tex:'\\begin{aligned}\\frac{1}{T_0}\\int_{T_0}x(t)\\,x^{*}(t)\\,\\d t&=\\frac{1}{T_0}\\int_{T_0}\\Bigl(\\sum_{k}a_ke^{jk\\omega_0t}\\Bigr)\\Bigl(\\sum_{m}a_m^{*}e^{-jm\\omega_0t}\\Bigr)\\d t\\\\&=\\sum_{k}\\sum_{m}a_k\\,a_m^{*}\\,\\frac{1}{T_0}\\int_{T_0}e^{j(k-m)\\omega_0t}\\,\\d t\\\\&=\\sum_{k}a_k\\,a_k^{*}=\\sum_{k}|a_k|^{2}.\\end{aligned}'},
{t:'p', text:'A forma de tempo discreto decorre dos mesmos passos, com somas no lugar da integral e a ortogonalidade discreta da Seção 4.4. Por exemplo, $x(t)=2\\cos(\\omega_0t)$ tem $a_{\\pm1}=1$, então sua potência é $|a_1|^{2}+|a_{-1}|^{2}=2$. Diretamente, $\\frac{1}{T_0}\\int_{T_0}4\\cos^{2}(\\omega_0t)\\,\\d t=4\\cdot\\tfrac12=2$.'},
{t:'ex', hd:'Exemplo 4.14 — relação de Parseval para duas ondas', rows:[
 ['Dados','A onda retangular com $T_0=4T_1$ e o dente de serra com $T_0=1$.'],
 ['Pedido','A potência média de cada uma, no tempo e a partir dos coeficientes, e a parcela da potência da onda retangular no seu termo constante.'],
 ['Método','No tempo, integre $|x|^{2}$ sobre um período. A partir dos coeficientes, use os Exemplos 4.7 e 4.8 e a soma conhecida $\\sum_{k\\ge1}1/k^{2}=\\pi^{2}/6$. Só os seus termos ímpares somam $\\pi^{2}/6-\\tfrac14\\cdot\\pi^{2}/6=\\pi^{2}/8$, porque os termos pares são $\\sum_{m\\ge1}1/(2m)^{2}=\\tfrac14\\sum_{m\\ge1}1/m^{2}$.'],
 ['Solução','Onda retangular, no tempo: $|x|^{2}=1$ em $|t|<T_1$ e 0 nos demais pontos, logo a potência é $\\frac{1}{T_0}\\int_{-T_1}^{T_1}1\\,\\d t=\\frac{2T_1}{T_0}=\\tfrac12$. A partir dos coeficientes, $a_0=\\tfrac12$, $a_k^{2}=1/(\\pi^{2}k^{2})$ para $k$ ímpar e $a_k=0$ para $k\\neq0$ par. Os $k$ negativos repetem os positivos: $$a_0^{2}+2\\sum_{k\\ \\text{ímpar}\\ge1}\\frac{1}{\\pi^{2}k^{2}}=\\frac14+\\frac{2}{\\pi^{2}}\\cdot\\frac{\\pi^{2}}{8}=\\frac14+\\frac14=\\frac12.$$ Dente de serra, no tempo: $$\\int_{-1/2}^{1/2}t^{2}\\,\\d t=\\left[\\frac{t^{3}}{3}\\right]_{-1/2}^{1/2}=\\frac{1}{24}+\\frac{1}{24}=\\frac{1}{12}.$$ A partir dos coeficientes, $|a_k|^{2}=1/(4\\pi^{2}k^{2})$ e $a_0=0$: $$2\\sum_{k\\ge1}\\frac{1}{4\\pi^{2}k^{2}}=\\frac{1}{2\\pi^{2}}\\cdot\\frac{\\pi^{2}}{6}=\\frac{1}{12}.$$ O termo constante da onda retangular carrega $a_0^{2}=\\tfrac14$ do total $\\tfrac12$, ou seja, metade.'],
 ['Verificação','As duas ondas dão a mesma potência no tempo e a partir dos coeficientes.']
]},
{t:'p', text:'A relação de Parseval também mede o erro de truncamento. Pela linearidade, $e_N=x-x_N$ tem coeficientes $a_k-a_k=0$ para $|k|\\le N$ e $a_k-0=a_k$ para $|k|>N$. A relação de Parseval aplicada a $e_N$ dá'},
{t:'eq', tex:'\\text{MSE}=\\frac{1}{T_0}\\int_{T_0}\\bigl|e_N(t)\\bigr|^{2}\\,\\d t=\\sum_{|k|>N}\\bigl|a_k\\bigr|^{2}.'},
{t:'p', text:'O erro quadrático médio de uma soma parcial é exatamente a potência nas harmônicas descartadas. Para a onda retangular com $T_0=4T_1$ e $N=3$, a potência mantida é $\\tfrac14+2\\bigl(\\tfrac{1}{\\pi^{2}}+\\tfrac{1}{9\\pi^{2}}\\bigr)=\\tfrac14+\\tfrac{20}{9\\pi^{2}}=0.4752$, logo o MSE é $0.5-0.4752=0.025$, o primeiro valor da tabela da Seção 4.3.'},
{t:'figrow', n:2, items:[
 {svg:()=>{const a=ax2({xr:[-12.5,12.5],yr:[-0.02,0.3],xlabel:'k',ylabel:'|a_k|^{2}',ytarget:4});
   a.stem(D(k=>aq(k)*aq(k),-12,12),{color:C.in,r:2.4,showZero:true}); return a.svg();},
  cap:'Potência por harmônica da onda retangular com $T_0=4T_1$. As hastes somam $0.5$.'},
 {svg:()=>{const a=ax2({xr:[-0.8,20.8],yr:[0,0.66],xlabel:'N',ylabel:'\\text{potência mantida}',ytarget:4});
   const kept=N=>{let s=0.25;for(let k=1;k<=N;k++)s+=2*aq(k)*aq(k);return s;};
   a.hline(0.5,{color:C.coral,dash:'4 5'}); a.stem(D(kept,0,20),{color:C.out,r:2.4}); return a.svg();},
  cap:'Potência nas harmônicas $|k|\\le N$. Ela atinge o total $0.5$ (tracejado) somente no limite.'}
]},

/* ================================================================ 4.6 */
{t:'h2', num:'4.6', text:'Uma entrada periódica num sistema LIT'},
{t:'p', text:'Aplique a propriedade de autofunção da Seção 4.1 a cada termo da equação de síntese. O termo $a_ke^{jk\\omega_0t}$ é uma exponencial complexa com $s=jk\\omega_0$, então o sistema o multiplica por $H(jk\\omega_0)$. O sistema é linear, então as saídas de todos os termos se somam:'},
{t:'eqbox', cap:'Uma multiplicação por harmônica',
 tex:['x(t)=\\sum_{k=-\\infty}^{\\infty}a_ke^{jk\\omega_0t}\\;\\longrightarrow\\;y(t)=\\sum_{k=-\\infty}^{\\infty}\\underbrace{a_kH(jk\\omega_0)}_{b_k}e^{jk\\omega_0t}',
      'x[n]=\\sum_{k=\\langle N\\rangle}a_ke^{jk\\omega_0n}\\;\\longrightarrow\\;y[n]=\\sum_{k=\\langle N\\rangle}a_kH(e^{jk\\omega_0})\\,e^{jk\\omega_0n}'],
 after:'A saída tem o período da entrada. A resposta em frequência descreve o sistema. Para uma entrada periódica, calcule um produto em cada harmônica em vez de uma convolução.'},
{t:'p', text:'Cada $b_k$ é um produto de números complexos, então as magnitudes se multiplicam e as fases se somam: $|b_k|=|a_k|\\,|H(jk\\omega_0)|$ e $\\angle b_k=\\angle a_k+\\angle H(jk\\omega_0)$. Por exemplo, $a_1=1$ e $H(j\\omega_0)=e^{-j\\pi/4}$ dão $b_1=e^{-j\\pi/4}$.'},
{t:'fig', svg:()=>{const items=[], R=[['a_{-1}e^{-j\\omega_0t}','b_{-1}e^{-j\\omega_0t}'],['a_0','a_0H(0)'],['a_1e^{j\\omega_0t}','b_1e^{j\\omega_0t}']];
  R.forEach(([u,w],j)=>{const y=34+j*56;
    items.push({t:'text',x:60,y:y+6,label:u,anchor:'start',tex:true,fs:15,color:'#14707F'},
      {t:'arrow',x1:190,y1:y,x2:280,y2:y},{t:'box',x:280,y:y-20,w:120,h:40,label:'H(j\\omega)',tex:true},
      {t:'arrow',x1:400,y1:y,x2:480,y2:y},
      {t:'text',x:490,y:y+6,label:w,anchor:'start',tex:true,fs:15,color:'#4A7A46'});});
  return P.blocks({w:700,h:180,items});},
 cap:'Cada harmônica é uma autofunção. Ela passa pelo sistema separadamente e sai multiplicada por $H$ na sua própria frequência.'},

{t:'h3', text:'Recompondo uma saída real'},
{t:'p', text:'O resultado acima é uma soma de termos complexos. Para $x$ real, $a_{-k}=a_k^{*}$. Para $h$ real, tomar o conjugado de $H(j\\omega)=\\int h(\\tau)e^{-j\\omega\\tau}\\,\\d\\tau$ conjuga apenas a exponencial, logo $H^{*}(j\\omega)=\\int h(\\tau)e^{+j\\omega\\tau}\\,\\d\\tau=H(-j\\omega)$. Juntando os dois, $b_{-k}=a_{-k}H(-jk\\omega_0)=a_k^{*}H^{*}(jk\\omega_0)=b_k^{*}$. Agrupe cada $k$ com $-k$, escreva $b_k=|b_k|e^{j\\angle b_k}$ e use $e^{j\\theta}+e^{-j\\theta}=2\\cos\\theta$:'},
{t:'eq', tex:'\\begin{aligned}b_ke^{jk\\omega_0t}+b_{-k}e^{-jk\\omega_0t}&=|b_k|e^{j\\angle b_k}e^{jk\\omega_0t}+|b_k|e^{-j\\angle b_k}e^{-jk\\omega_0t}\\\\&=|b_k|\\Bigl[e^{j(k\\omega_0t+\\angle b_k)}+e^{-j(k\\omega_0t+\\angle b_k)}\\Bigr]\\\\&=2|b_k|\\cos\\bigl(k\\omega_0t+\\angle b_k\\bigr).\\end{aligned}'},
{t:'eqbox', cap:'Recomposição por pares conjugados',
 tex:['y(t)=b_0+\\sum_{k=1}^{\\infty}2\\bigl|b_k\\bigr|\\cos\\bigl(k\\omega_0t+\\angle b_k\\bigr)'],
 after:'$b_0$ não tem par, então não leva o fator dois. Essa é a forma amplitude–fase da Seção 4.2 aplicada à saída.'},
{t:'box', kind:'err', hd:'Dois deslizes', html:'A amplitude do $k$-ésimo cosseno é $2|b_k|$, porque os dois membros do par contribuem. Usar $|b_k|$ reduz cada amplitude à metade. A fase é $\\angle b_k$, a de $k$ <b>positivo</b>; usar $\\angle b_{-k}$ inverte cada fase. Por exemplo, $b_1=0.6e^{j0.5}$ com $\\omega_0=\\pi$ dá $1.2\\cos(\\pi t+0.5)$, e não $0.6\\cos(\\pi t+0.5)$. Teste qualquer recomposição fazendo $H=1$: ela deve devolver exatamente a entrada.'},
{t:'fig', svg:()=>{const a=ax({xr:[0,4],yr:[-1.6,1.9],xlabel:'t',ylabel:'\\text{amplitude}',xtarget:8});
  a.curve(t=>0.6*Math.cos(Math.PI*t+0.5),{color:C.err,dash:'8 5',n:1600});
  a.curve(t=>1.2*Math.cos(Math.PI*t+0.5),{color:C.out,n:1600}); return a.svg();},
 cap:'$b_1=0.6e^{j0.5}$ com $\\omega_0=\\pi$. O par $k=\\pm1$ soma $2|b_1|\\cos(\\pi t+0.5)$, amplitude $1.2$ (contínua). Um termo sozinho dá a metade (tracejada).'},

{t:'ex', hd:'Exemplo 4.15 — filtragem passa-baixas', rows:[
 ['Dados','$x(t)=1+\\cos(\\pi t)+\\sin(2\\pi t)+\\cos\\!\\left(3\\pi t+\\frac{\\pi}{3}\\right)$ aplicado ao sistema com $h(t)=e^{-t}u(t)$.'],
 ['Pedido','O sinal de saída.'],
 ['Método','A entrada é periódica e o sistema é LIT, então a multiplicação por harmônica se aplica. Tome $H(j\\omega)$ do Exemplo 4.1. Encontre $T_0$ e $a_k$ a partir de $x$. Forme $b_k=a_kH(jk\\omega_0)$ e recomponha cada par conjugado.'],
 ['Solução','O Exemplo 4.1 dá $H(j\\omega)=1/(1+j\\omega)$, logo $|H(j\\omega)|=1/\\sqrt{1+\\omega^{2}}$ e $\\angle H(j\\omega)=-\\arctan\\omega$. $|H|$ cai de 1 em $\\omega=0$ em direção a 0: um sistema passa-baixas. Agora a entrada. Os períodos das componentes são $2\\pi/\\pi=2$, $2\\pi/(2\\pi)=1$ e $2\\pi/(3\\pi)=2/3$ s. Este é o caso (c) do Exemplo 4.4, logo $T_0=2$ s e $\\omega_0=\\pi$ rad/s. As três frequências são $1\\omega_0$, $2\\omega_0$ e $3\\omega_0$. As relações de Euler dão os coeficientes para $k$ positivo: $$\\begin{gathered}\\cos(\\pi t)\\to a_1=\\tfrac12,\\\\[3pt]\\sin(2\\pi t)=\\tfrac{1}{2j}e^{j2\\pi t}-\\tfrac{1}{2j}e^{-j2\\pi t}\\to a_2=\\tfrac{1}{2j}=\\tfrac12e^{-j\\pi/2},\\\\[3pt]\\cos\\!\\left(3\\pi t+\\tfrac{\\pi}{3}\\right)\\to a_3=\\tfrac12e^{j\\pi/3},\\end{gathered}$$ com $a_0=1$ e $a_{-k}=a_k^{*}$. Os valores de $H$ nas três harmônicas são $$\\begin{aligned}|H(j\\pi)|&=\\frac{1}{\\sqrt{1+\\pi^{2}}}=0.3033,&\\angle H(j\\pi)&=-\\arctan\\pi=-1.2626,\\\\|H(j2\\pi)|&=\\frac{1}{\\sqrt{1+4\\pi^{2}}}=0.1572,&\\angle H(j2\\pi)&=-\\arctan2\\pi=-1.4130,\\\\|H(j3\\pi)|&=\\frac{1}{\\sqrt{1+9\\pi^{2}}}=0.1055,&\\angle H(j3\\pi)&=-\\arctan3\\pi=-1.4651.\\end{aligned}$$ Agora um produto por harmônica, $b_k=a_kH(jk\\pi)$: as magnitudes se multiplicam e as fases se somam. $$\\begin{aligned}b_0&=a_0H(j0)=1\\cdot1=1,\\\\b_1&=\\tfrac12(0.3033)\\,e^{-j1.2626}=0.1517e^{-j1.263},\\\\b_2&=\\tfrac12(0.1572)\\,e^{j(-\\pi/2-1.4130)}=0.0786e^{-j2.984},\\\\b_3&=\\tfrac12(0.1055)\\,e^{j(\\pi/3-1.4651)}=0.0528e^{-j0.418}.\\end{aligned}$$ Por fim, recomponha cada par num cosseno de amplitude $2|b_k|$ e fase $\\angle b_k$: $$\\begin{aligned}y(t)=1&+0.303\\cos(\\pi t-1.263)+0.157\\cos(2\\pi t-2.984)\\\\&+0.106\\cos(3\\pi t-0.418).\\end{aligned}$$'],
 ['Verificação','Cada amplitude é $2|b_k|$: $2\\cdot0.1517=0.303$, $2\\cdot0.0786=0.157$, $2\\cdot0.0528=0.106$. A média é $b_0=1$, pois $H(0)=1$. A terceira harmônica cai da amplitude 1 para $0.106$, cerca de um décimo. A saída vai de cerca de $0.615$ a $1.417$; metade das amplitudes daria apenas $0.81$ a $1.21$.']
]},
{t:'figrow', n:2, items:[
 {svg:()=>{const a=ax2({xr:[0,12],yr:[0,1.25],xlabel:'\\omega\\;(\\text{rad/s})',ylabel:'|H(j\\omega)|',xticksOverride:[Math.PI,2*Math.PI,3*Math.PI],xtickfmt:piTick});
   const Hm=w=>1/Math.sqrt(1+w*w); a.curve(Hm,{color:C.h,n:900});
   [0,1,2,3].forEach(k=>a.point(k*Math.PI,Hm(k*Math.PI),{color:C.coral,r:4})); return a.svg();},
  cap:'$|H(j\\omega)|$ com as quatro harmônicas da entrada marcadas em $k\\omega_0$, $\\omega_0=\\pi$.'},
 {svg:()=>{const a=ax2({xr:[0,4],yr:[-1.5,4.2],xlabel:'t',ylabel:'\\text{amplitude}'});
   a.curve(t=>1+Math.cos(Math.PI*t)+Math.sin(2*Math.PI*t)+Math.cos(3*Math.PI*t+Math.PI/3),{color:C.ink,opacity:.35,dash:'6 5',n:1600});
   a.curve(t=>1+0.303316*Math.cos(Math.PI*t-1.262627)+0.157177*Math.cos(2*Math.PI*t-2.983761)+0.105510*Math.cos(3*Math.PI*t-0.417840),{color:C.out,n:1600}); return a.svg();},
  cap:'$x(t)$ (tracejado) e $y(t)$ (contínuo): a média permanece em 1 e as oscilações rápidas diminuem.'}
]},

{t:'ex', hd:'Exemplo 4.16 — filtragem passa-altas', rows:[
 ['Dados','O mesmo $x(t)$, agora na entrada de um sistema com $H(j\\omega)=\\dfrac{j\\omega}{1+j\\omega}$.'],
 ['Pedido','O sinal de saída.'],
 ['Método','Use a mesma multiplicação harmônica a harmônica do Exemplo 4.15. Determine a magnitude e a fase do novo $H$, calcule cada $b_k$ e recomponha os pares.'],
 ['Solução','A magnitude de um quociente é o quociente das magnitudes, e sua fase é a diferença das fases. O numerador $j\\omega$ tem magnitude $|\\omega|$ e fase $+\\pi/2$ para $\\omega>0$, $-\\pi/2$ para $\\omega<0$. O denominador $1+j\\omega$ tem magnitude $\\sqrt{1+\\omega^{2}}$ e fase $\\arctan\\omega$: $$|H(j\\omega)|=\\frac{|\\omega|}{\\sqrt{1+\\omega^{2}}},\\qquad\\angle H(j\\omega)=\\frac{\\pi}{2}\\operatorname{sgn}(\\omega)-\\arctan\\omega.$$ Primeiro, $H(j0)=0/(1+0)=0$, logo $b_0=a_0H(j0)=0$ para qualquer entrada: remover a média é o que um sistema passa-altas faz. Para $k\\ge1$, com os valores de $\\sqrt{1+k^{2}\\pi^{2}}$ e $\\arctan(k\\pi)$ do Exemplo 4.15, $$\\begin{aligned}|H(j\\pi)|&=\\frac{3.1416}{3.2969}=0.9529,&\\angle H(j\\pi)&=1.5708-1.2626=0.3082,\\\\|H(j2\\pi)|&=\\frac{6.2832}{6.3623}=0.9876,&\\angle H(j2\\pi)&=1.5708-1.4130=0.1578,\\\\|H(j3\\pi)|&=\\frac{9.4248}{9.4777}=0.9944,&\\angle H(j3\\pi)&=1.5708-1.4651=0.1057.\\end{aligned}$$ Os coeficientes da entrada são os mesmos de antes: $a_1=\\tfrac12$, $a_2=\\tfrac12e^{-j\\pi/2}$, $a_3=\\tfrac12e^{j\\pi/3}$. Multiplique as magnitudes e some as fases: $$\\begin{aligned}b_1&=\\tfrac12(0.9529)\\,e^{j0.3082}=0.4764e^{j0.308},\\\\b_2&=\\tfrac12(0.9876)\\,e^{j(-\\pi/2+0.1578)}=0.4938e^{-j1.413},\\\\b_3&=\\tfrac12(0.9944)\\,e^{j(\\pi/3+0.1057)}=0.4972e^{j1.153}.\\end{aligned}$$ Agrupe $k$ com $-k$ como antes: $$y(t)=0.953\\cos(\\pi t+0.308)+0.988\\cos(2\\pi t-1.413)+0.994\\cos(3\\pi t+1.153).$$ Não há termo constante, porque $b_0=0$.'],
 ['Verificação','$|H(jk\\pi)|$ é próximo de 1 para $k=1,2,3$. Então $y$ deve se parecer com $x$ sem sua média de 1, e as amplitudes de saída devem ser próximas de 1. Amplitudes de $0.48$, $0.49$ e $0.50$ indicariam que falta o fator dois. Fases de $-0.308$, $+1.413$ e $-1.153$ indicariam que elas foram lidas de $b_{-k}$.']
]},
{t:'figrow', n:2, items:[
 {svg:()=>{const a=ax2({xr:[0,12],yr:[0,1.25],xlabel:'\\omega\\;(\\text{rad/s})',ylabel:'|H(j\\omega)|',xticksOverride:[Math.PI,2*Math.PI,3*Math.PI],xtickfmt:piTick});
   const Hm=w=>w/Math.sqrt(1+w*w); a.curve(Hm,{color:C.h,n:900});
   [0,1,2,3].forEach(k=>a.point(k*Math.PI,Hm(k*Math.PI),{color:C.coral,r:4})); return a.svg();},
  cap:'$|H(j\\omega)|$ do sistema passa-altas, com as mesmas quatro harmônicas.'},
 {svg:()=>{const a=ax2({xr:[0,4],yr:[-2.8,4.2],xlabel:'t',ylabel:'\\text{amplitude}'});
   a.curve(t=>1+Math.cos(Math.PI*t)+Math.sin(2*Math.PI*t)+Math.cos(3*Math.PI*t+Math.PI/3),{color:C.ink,opacity:.35,dash:'6 5',n:1600});
   a.curve(t=>0.952891*Math.cos(Math.PI*t+0.308169)+0.987573*Math.cos(2*Math.PI*t-1.412965)+0.994418*Math.cos(3*Math.PI*t+1.152956),{color:C.out,n:1600}); return a.svg();},
  cap:'$x(t)$ (tracejado) e $y(t)$ (contínuo): as harmônicas passam quase inalteradas e a média cai para 0.'}
]},

{t:'h3', text:'Filtros seletivos em frequência ideais'},
{t:'p', text:'Um filtro seletivo em frequência deixa passar algumas faixas de frequência e bloqueia outras. O filtro passa-baixas ideal deixa passar inalterada toda frequência abaixo de uma frequência de corte e remove toda frequência acima dela:'},
{t:'eqbox', cap:'Filtro passa-baixas ideal',
 tex:['H(j\\omega)=\\begin{cases}1,&|\\omega|<\\omega_c\\\\0,&|\\omega|>\\omega_c\\end{cases}\\qquad\\Longrightarrow\\qquad b_k=a_kH(jk\\omega_0)=\\begin{cases}a_k,&|k|\\omega_0<\\omega_c\\\\0,&|k|\\omega_0>\\omega_c\\end{cases}'],
 after:'$|\\omega|<\\omega_c$ é a banda de passagem, o restante é a banda de rejeição, e $\\omega_c$, em rad/s, é a frequência de corte. Um filtro real só pode se aproximar dessa forma. Para uma entrada periódica, a saída é uma soma parcial da série da entrada. Por isso, junto a cada salto, ela mostra a ondulação de Gibbs.'},
{t:'ex', hd:'Exemplo 4.17 — um filtro passa-baixas ideal aplicado a uma onda retangular', rows:[
 ['Dados','A onda retangular com $T_0=2$ e $T_1=0.5$, logo $\\omega_0=\\pi$ rad/s, na entrada de um filtro passa-baixas ideal com $\\omega_c=3.5\\pi$ rad/s. Depois, a mesma onda com $\\omega_c=2.5\\pi$ rad/s.'],
 ['Pedido','As duas saídas.'],
 ['Método','Aqui $T_0=4T_1$, então o Exemplo 4.7 dá $a_0=\\tfrac12$ e $a_k=\\sin(\\pi k/2)/(\\pi k)$. Mantenha as harmônicas com $|k|\\pi<\\omega_c$. Os coeficientes são reais, então cada par dá $2a_k\\cos(k\\pi t)$.'],
 ['Solução','Com $\\omega_c=3.5\\pi$, a banda de passagem mantém $|k|\\le3$. Os valores mantidos são $a_0=\\tfrac12$, $a_{\\pm1}=1/\\pi$, $a_{\\pm2}=0$ e $a_{\\pm3}=-1/(3\\pi)$. Assim, $$y(t)=\\frac12+\\frac{2}{\\pi}\\cos\\pi t-\\frac{2}{3\\pi}\\cos3\\pi t.$$ Com $\\omega_c=2.5\\pi$, a banda de passagem mantém $|k|\\le2$, e $a_{\\pm2}=0$, então resta apenas um cosseno além da constante: $$y(t)=\\frac12+\\frac{2}{\\pi}\\cos\\pi t.$$'],
 ['Verificação','No salto $t=0.5$, $\\cos(\\pi/2)=\\cos(3\\pi/2)=0$, então as duas saídas valem $\\tfrac12$, o ponto médio do salto de 1 para 0. Em $t=0$, a primeira saída é $\\tfrac12+\\tfrac{2}{\\pi}-\\tfrac{2}{3\\pi}=\\tfrac12+\\tfrac{4}{3\\pi}=0.924$, próxima de $x(0)=1$.']
]},
{t:'figrow', n:2, items:[
 {svg:()=>{const a=ax2({xr:[-6.6*PI,6.6*PI],yr:[0,1.35],xlabel:'\\omega\\;(\\text{rad/s})',ylabel:'H(j\\omega),\\ |a_k|',ytarget:2,xticksOverride:wTicks(-6*PI,6*PI,3*PI),xtickfmt:piTick});
   const wc=3.5*PI, K=3, ab=k=>Math.abs(aq(k)), S=pts=>pts.map(([k,v])=>[k*PI,v]);
   a.poly([[-6.6*PI,0],[-wc,0],[-wc,1],[wc,1],[wc,0],[6.6*PI,0]],{color:C.h});
   a.stem(S(D(ab,-K,K)),{color:C.out,r:3}); a.stem(S(D(ab,-6,-K-1).concat(D(ab,K+1,6))),{color:C.err,r:3}); return a.svg();},
  cap:'$\\omega_c=3.5\\pi$: as harmônicas dentro da banda de passagem passam inalteradas; as demais são removidas.'},
 {svg:()=>{const a=ax2({xr:[-2,2],yr:[-0.35,1.4],xlabel:'t',ylabel:'\\text{amplitude}',ytarget:2});
   a.curve(t=>rectWave(t,2,0.5),{color:C.ink,opacity:.35,dash:'6 5',n:3000});
   a.curve(t=>rectPS(t,3,2,0.5),{color:C.out,n:1600}); return a.svg();},
  cap:'A saída (contínua) é a soma parcial com $N=3$ da onda (tracejada).'}
]},

{t:'h3', text:'Filtros modeladores de frequência'},
{t:'p', text:'Um filtro modelador de frequência muda o tamanho relativo das harmônicas, em vez de deixar passar ou bloquear faixas inteiras. Um equalizador de áudio é um deles: ele aumenta ou reduz os graves e os agudos. O diferenciador, $H(j\\omega)=j\\omega$, é um exemplo simples. Ele dá $b_k=jk\\omega_0\\,a_k$, que é a propriedade de diferenciação da Seção 4.5. Seu ganho $|k|\\omega_0$ cresce com $k$, então as harmônicas altas são amplificadas.'},
{t:'ex', hd:'Exemplo 4.18 — um diferenciador amplifica a terceira harmônica', rows:[
 ['Dados','$x(t)=\\cos t+\\tfrac19\\cos3t$, logo $\\omega_0=1$ rad/s, na entrada de $H(j\\omega)=j\\omega$.'],
 ['Pedido','A saída e como muda o tamanho da terceira harmônica em relação à primeira.'],
 ['Método','Leia os $a_k$ pela relação de Euler, forme $b_k=jk\\omega_0a_k$ e recomponha os pares.'],
 ['Solução','$a_{\\pm1}=\\tfrac12$ e $a_{\\pm3}=\\tfrac{1}{18}$. Então $b_1=j\\cdot1\\cdot\\tfrac12=\\tfrac12e^{j\\pi/2}$ e $b_3=j\\cdot3\\cdot\\tfrac{1}{18}=\\tfrac16e^{j\\pi/2}$. Recomponha com amplitude $2|b_k|$ e fase $\\angle b_k$, e use $\\cos(\\theta+\\pi/2)=-\\sin\\theta$: $$y(t)=2\\cdot\\tfrac12\\cos\\!\\left(t+\\tfrac{\\pi}{2}\\right)+2\\cdot\\tfrac16\\cos\\!\\left(3t+\\tfrac{\\pi}{2}\\right)=-\\sin t-\\tfrac13\\sin3t.$$ A terceira harmônica é $\\tfrac19$ da primeira na entrada e $\\tfrac13$ na saída. A razão cresceu por um fator 3, a razão dos ganhos $|H(j3)|/|H(j1)|=3/1$.'],
 ['Verificação','Derive diretamente: $\\frac{\\d}{\\d t}\\bigl(\\cos t+\\tfrac19\\cos3t\\bigr)=-\\sin t-\\tfrac39\\sin3t=-\\sin t-\\tfrac13\\sin3t$. Da mesma forma, para $x(t)=\\cos2\\pi t+\\cos4\\pi t$ os ganhos são $2\\pi$ e $4\\pi$, então a segunda harmônica sai duas vezes maior que a primeira.']
]},
{t:'figrow', n:2, items:[
 {svg:()=>{const a=ax2({xr:[0,12.6],yr:[-1.6,1.9],xlabel:'t',ylabel:'x(t)'});
   a.curve(t=>Math.cos(3*t)/9,{color:C.mid,dash:'3 5',n:1600});
   a.curve(t=>Math.cos(t)+Math.cos(3*t)/9,{color:C.in,n:1600}); return a.svg();},
  cap:'A entrada. O traço pontilhado é sua terceira harmônica, $\\tfrac19\\cos3t$.'},
 {svg:()=>{const a=ax2({xr:[0,12.6],yr:[-1.6,1.9],xlabel:'t',ylabel:'y(t)'});
   a.curve(t=>-Math.sin(3*t)/3,{color:C.mid,dash:'3 5',n:1600});
   a.curve(t=>-Math.sin(t)-Math.sin(3*t)/3,{color:C.out,n:1600}); return a.svg();},
  cap:'A saída. Sua terceira harmônica, $-\\tfrac13\\sin3t$, é relativamente três vezes maior.'}
]},

{t:'h3', text:'Filtragem em tempo discreto'},
{t:'ex', hd:'Exemplo 4.19 — dois filtros de dois coeficientes aplicados a um trem de impulsos', rows:[
 ['Dados','$x[n]=\\sum_{m=-\\infty}^{\\infty}\\delta[n-4m]$ e os sistemas $h_1[n]=0.5\\delta[n]-0.5\\delta[n-1]$ e $h_2[n]=0.5\\delta[n]+0.5\\delta[n-1]$.'],
 ['Pedido','Os dois sinais de saída.'],
 ['Método','A entrada é periódica e os dois sistemas são LIT, então vale a multiplicação harmônica a harmônica em tempo discreto. Determine $a_k$ para o trem de impulsos, calcule $b_k=a_kH(e^{jk\\omega_0})$ com $\\omega_0=2\\pi/4=\\pi/2$ e recomponha os pares.'],
 ['Solução','Primeiro, os coeficientes da entrada. Um período é $n=0,1,2,3$ e contém um impulso, em $n=0$, logo $$a_k=\\frac14\\sum_{n=0}^{3}x[n]\\,e^{-jk(\\pi/2)n}=\\frac14\\cdot1\\cdot e^{-jk(\\pi/2)\\cdot0}=\\frac14\\quad\\text{para todo }k.$$ O espectro é plano. Um período de coeficientes é $k=-1,0,1,2$. Em seguida, as respostas em frequência, a partir de $H(e^{j\\omega})=\\sum_nh[n]e^{-j\\omega n}$. Coloque $e^{-j\\omega/2}$ em evidência, como no Exemplo 4.2: $$\\begin{aligned}H_1(e^{j\\omega})&=0.5\\bigl(1-e^{-j\\omega}\\bigr)=0.5e^{-j\\omega/2}\\bigl(e^{j\\omega/2}-e^{-j\\omega/2}\\bigr)=je^{-j\\omega/2}\\sin(\\omega/2),\\\\H_2(e^{j\\omega})&=0.5\\bigl(1+e^{-j\\omega}\\bigr)=e^{-j\\omega/2}\\cos(\\omega/2).\\end{aligned}$$ Assim, $|H_1|=|\\sin(\\omega/2)|$ vale 0 em $\\omega=0$ e 1 em $\\omega=\\pi$: um sistema passa-altas. $|H_2|=|\\cos(\\omega/2)|$ faz o inverso: um sistema passa-baixas. Calcule $H_1$ nas harmônicas $\\omega=0,\\pi/2,\\pi$, usando $e^{-j\\pi/2}=-j$ e $e^{-j\\pi}=-1$: $$\\begin{gathered}H_1(e^{j0})=0.5(1-1)=0,\\\\[3pt]H_1(e^{j\\pi/2})=0.5(1+j)=0.5\\sqrt2\\,e^{j\\pi/4}=0.7071e^{j\\pi/4},\\\\[3pt]H_1(e^{j\\pi})=0.5(1+1)=1.\\end{gathered}$$ Multiplique por $a_k=\\tfrac14$: $b_0=0$, $b_1=0.25(0.7071)e^{j\\pi/4}=0.1768e^{j\\pi/4}$ e $b_2=0.25$. Além disso, $b_{-1}=b_3=b_1^{*}=0.1768e^{-j\\pi/4}$. O par $k=\\pm1$ dá um cosseno de amplitude $2|b_1|=2\\cdot\\tfrac{\\sqrt2}{8}=\\tfrac{\\sqrt2}{4}=0.354$ e fase $\\pi/4$. O termo $k=2$ tem $e^{j2(\\pi/2)n}=e^{j\\pi n}=(-1)^{n}$. Assim, $$y_1[n]=0.354\\cos\\!\\left(\\frac{\\pi}{2}n+\\frac{\\pi}{4}\\right)+0.25(-1)^{n}.$$ Para $h_2$, os mesmos três cálculos dão $$\\begin{gathered}H_2(e^{j0})=0.5(1+1)=1,\\\\[3pt]H_2(e^{j\\pi/2})=0.5(1-j)=0.7071e^{-j\\pi/4},\\\\[3pt]H_2(e^{j\\pi})=0.5(1-1)=0,\\end{gathered}$$ logo $b_0=0.25$, $b_1=0.1768e^{-j\\pi/4}$ e $b_2=0$, e $$y_2[n]=0.25+0.354\\cos\\!\\left(\\frac{\\pi}{2}n-\\frac{\\pi}{4}\\right).$$'],
 ['Verificação','Aplique $h_1$ diretamente. $y_1[n]=0.5x[n]-0.5x[n-1]$ transforma cada impulso em $0.5$ seguido de $-0.5$, então um período é $0.5,-0.5,0,0$. A fórmula dá o mesmo: em $n=0$, $0.354\\cos(\\pi/4)+0.25=0.25+0.25=0.5$; em $n=1$, $0.354\\cos(3\\pi/4)-0.25=-0.25-0.25=-0.5$; em $n=2$, $0.354\\cos(5\\pi/4)+0.25=0$; em $n=3$, $0.354\\cos(7\\pi/4)-0.25=0$. Para $h_2$, cada impulso se espalha em duas amostras de $0.5$: em $n=0$, $0.25+0.354\\cos(-\\pi/4)=0.5$, e em $n=2$, $0.25+0.354\\cos(3\\pi/4)=0$.']
]},
{t:'box', kind:'warn', hd:'O termo em $k=N/2$', html:'Com $N=4$, o termo $k=2$ é o seu próprio par: $e^{j\\pi n}=(-1)^{n}$ é real, e $k=-2$ está no mesmo período que $k=2$. Ele entra uma vez, como $b_2(-1)^{n}$, sem fator dois. O sistema passa-altas remove $b_0$ e mantém $b_2$. O sistema passa-baixas mantém $b_0$ e remove $b_2$. As duas respostas em frequência se repetem a cada $2\\pi$ em $\\omega$.'},
{t:'figrow', n:2, items:[
 {svg:()=>{const a=ax2({xr:[-13,13],yr:[-0.75,0.75],xlabel:'n',ylabel:'y_1[n]',ytarget:3});
   a.stem(D(n=>0.353553*Math.cos(Math.PI*n/2+Math.PI/4)+0.25*Math.pow(-1,n),-13,13),{color:C.out,r:2.6,showZero:true}); return a.svg();},
  cap:'Passa-altas $h_1$: média nula.'},
 {svg:()=>{const a=ax2({xr:[-13,13],yr:[-0.2,0.75],xlabel:'n',ylabel:'y_2[n]',ytarget:3});
   a.stem(D(n=>0.25+0.353553*Math.cos(Math.PI*n/2-Math.PI/4),-13,13),{color:C.out,r:2.6,showZero:true}); return a.svg();},
  cap:'Passa-baixas $h_2$: a média permanece.'}
]},

{t:'h3', text:'Um filtro recursivo de primeira ordem'},
{t:'p', text:'Os filtros de dois coeficientes usam apenas entradas: eles são <b>não recursivos</b>. Um filtro <b>recursivo</b> também usa sua própria saída anterior. O mais simples é'},
{t:'eq', tex:'y[n]-a\\,y[n-1]=x[n],\\qquad |a|<1.'},
{t:'p', text:'Sua resposta em frequência decorre da propriedade de autofunção. Substitua $x[n]=e^{j\\omega n}$ e $y[n]=H(e^{j\\omega})\\,e^{j\\omega n}$ e divida por $e^{j\\omega n}$:'},
{t:'eq', tex:'\\begin{aligned}He^{j\\omega n}-a\\,He^{j\\omega(n-1)}&=e^{j\\omega n}\\\\H\\bigl(1-ae^{-j\\omega}\\bigr)&=1\\\\H(e^{j\\omega})&=\\frac{1}{1-ae^{-j\\omega}}.\\end{aligned}'},
{t:'p', text:'A condição $|a|<1$ torna o sistema estável. A partir do repouso inicial, a resposta ao impulso satisfaz $h[0]=1$ e $h[n]=a\\,h[n-1]$ para $n\\ge1$, logo $h[n]=a^{n}u[n]$. Sua soma absoluta é uma série geométrica de razão $|a|<1$: $\\sum_{n=0}^{\\infty}|a|^{n}=1/(1-|a|)$, que é finita. O mesmo $h$ dá de novo a resposta em frequência, como uma série geométrica de razão $ae^{-j\\omega}$, onde $|ae^{-j\\omega}|=|a|<1$:'},
{t:'eq', tex:'H(e^{j\\omega})=\\sum_{n=0}^{\\infty}a^{n}e^{-j\\omega n}=\\sum_{n=0}^{\\infty}\\bigl(ae^{-j\\omega}\\bigr)^{n}=\\frac{1}{1-ae^{-j\\omega}}.'},
{t:'p', text:'O ganho nas duas extremidades da banda mostra o que o filtro faz. Em $\\omega=0$, $e^{-j0}=1$, e em $\\omega=\\pi$, $e^{-j\\pi}=-1$, logo'},
{t:'eq', tex:'H(e^{j0})=\\frac{1}{1-a},\\qquad H(e^{j\\pi})=\\frac{1}{1+a},\\qquad |H(e^{j\\omega})|=\\frac{1}{\\sqrt{1-2a\\cos\\omega+a^{2}}}.'},
{t:'p', text:'A última forma usa $|1-ae^{-j\\omega}|^{2}=(1-a\\cos\\omega)^{2}+(a\\sin\\omega)^{2}=1-2a\\cos\\omega+a^{2}$. Com $a>0$, o ganho é máximo em $\\omega=0$: o filtro é passa-baixas. Com $a<0$, ele é máximo em $\\omega=\\pi$: o filtro é passa-altas. Em $a=0$, todo ganho vale 1. Para $a=0.5$, $|H(e^{j\\pi})|=1/(1+0.5)=\\tfrac23$.'},
{t:'figrow', n:2, items:[
 {svg:()=>{const a=ax2({xr:[-Math.PI,Math.PI],yr:[0,2.9],xlabel:'\\omega\\;(\\text{rad/amostra})',ylabel:'|H(e^{j\\omega})|',xticksOverride:[-Math.PI,-Math.PI/2,Math.PI/2,Math.PI],xtickfmt:piTick});
   const Hm=w=>1/Math.sqrt(1-2*0.6*Math.cos(w)+0.36); a.hline(1,{color:C.muted,dash:'4 5'}); a.curve(Hm,{color:C.out,n:900}); return a.svg();},
  cap:'$a=0.6$: ganho $2.5$ em $\\omega=0$, passa-baixas.'},
 {svg:()=>{const a=ax2({xr:[-Math.PI,Math.PI],yr:[0,2.9],xlabel:'\\omega\\;(\\text{rad/amostra})',ylabel:'|H(e^{j\\omega})|',xticksOverride:[-Math.PI,-Math.PI/2,Math.PI/2,Math.PI],xtickfmt:piTick});
   const Hm=w=>1/Math.sqrt(1+2*0.6*Math.cos(w)+0.36); a.hline(1,{color:C.muted,dash:'4 5'}); a.curve(Hm,{color:C.err,n:900}); return a.svg();},
  cap:'$a=-0.6$: ganho $2.5$ em $\\omega=\\pm\\pi$, passa-altas.'}
]},
{t:'ex', hd:'Exemplo 4.20 — um filtro recursivo aplicado a um trem de impulsos', rows:[
 ['Dados','$x[n]=\\sum_{m=-\\infty}^{\\infty}\\delta[n-4m]$ na entrada de $y[n]-0.5\\,y[n-1]=x[n]$.'],
 ['Pedido','A saída $y[n]$.'],
 ['Método','Tome $a_k=\\tfrac14$ e $\\omega_0=\\pi/2$ do Exemplo 4.19. Calcule $H(e^{jk\\pi/2})$ para $k=0,1,2$, forme $b_k=a_kH(e^{jk\\pi/2})$ e recomponha.'],
 ['Solução','Com $a=0.5$, $H(e^{j\\omega})=1/(1-0.5e^{-j\\omega})$. Nas harmônicas, usando $e^{-j\\pi/2}=-j$ e $e^{-j\\pi}=-1$: $$\\begin{aligned}H(e^{j0})&=\\frac{1}{1-0.5}=2,\\\\H(e^{j\\pi/2})&=\\frac{1}{1+0.5j},\\\\H(e^{j\\pi})&=\\frac{1}{1+0.5}=\\frac23.\\end{aligned}$$ Para o valor do meio, $|1+0.5j|=\\sqrt{1.25}=1.118$ e $\\angle(1+0.5j)=\\arctan0.5=0.464$ rad, logo $H(e^{j\\pi/2})=0.894e^{-j0.464}$. Então $$\\begin{aligned}b_0&=\\tfrac14\\cdot2=\\tfrac12,\\\\b_1&=\\frac{1/4}{1+0.5j}=\\frac{0.25}{1.118}e^{-j0.464}=0.2236e^{-j0.464},\\\\b_2&=\\tfrac14\\cdot\\tfrac23=\\tfrac16.\\end{aligned}$$ Além disso, $b_{-1}=b_3=b_1^{*}$, porque $x$ e o filtro são reais. O par $k=\\pm1$ dá amplitude $2|b_1|=0.447$. O termo em $k=N/2=2$ entra uma vez, como $b_2(-1)^{n}$: $$y[n]=\\tfrac12+0.447\\cos\\!\\left(\\frac{\\pi}{2}n-0.464\\right)+\\tfrac16(-1)^{n}.$$'],
 ['Verificação','Execute a equação de diferenças ao longo de um período. Para $n=1,2,3$ a entrada é nula, logo $y[1]=0.5y[0]$, $y[2]=0.25y[0]$ e $y[3]=0.125y[0]$. Em $n=4$ chega o próximo impulso, e $y[4]=y[0]$ por periodicidade: $y[0]=1+0.5y[3]=1+0.0625y[0]$, o que dá $y[0]=1/0.9375=16/15=1.067$. A fórmula dá $0.5+0.447\\cos(-0.464)+0.167=0.5+0.4+0.167=1.067$, pois $0.447\\cos(0.464)=\\sqrt{0.2}\\cdot2/\\sqrt5=0.4$. Em $n=1$, ela dá $0.5+0.447\\sin(0.464)-0.167=0.5+0.2-0.167=0.533=y[0]/2$.']
]},
{t:'fig', svg:()=>{const a=ax({xr:[-13,13],yr:[-0.2,1.3],xlabel:'n',ylabel:'y[n]',xtarget:9,ytarget:3});
  a.stem(D(n=>0.5+Math.sqrt(0.2)*Math.cos(Math.PI*n/2-Math.atan(0.5))+Math.pow(-1,n)/6,-12,12),{color:C.out,r:3,showZero:true}); return a.svg();},
 cap:'A saída do Exemplo 4.20. Cada impulso deixa uma cauda $0.5^{n}$ que avança sobre o período seguinte, porque a saída é realimentada. Cada resposta de dois coeficientes do Exemplo 4.19 terminava após duas amostras.'},

/* ================================================================ 4.7 */
{t:'h2', num:'4.7', text:'Resumo'},
{t:'p', text:'As duas tabelas reúnem as propriedades da Seção 4.5. Para usá-las, reconheça o sinal como um sinal conhecido ao qual se aplicou uma operação. Consulte os coeficientes conhecidos, aplique as linhas em ordem e compare $a_0$ com a média do sinal.'},
{t:'table', cap:'Propriedades da série de Fourier de tempo contínuo.', head:['Propriedade','Tempo contínuo, período $T_0$, $\\omega_0=2\\pi/T_0$'], rows:[
 ['Linearidade','$Ax(t)+By(t)\\;\\leftrightarrow\\;Aa_k+Bb_k$'],
 ['Deslocamento no tempo','$x(t-t_0)\\;\\leftrightarrow\\;a_ke^{-jk\\omega_0t_0}$'],
 ['Deslocamento na frequência','$e^{jM\\omega_0t}x(t)\\;\\leftrightarrow\\;a_{k-M}$, $M$ inteiro'],
 ['Conjugação','$x^{*}(t)\\;\\leftrightarrow\\;a_{-k}^{*}$'],
 ['Reflexão no tempo','$x(-t)\\;\\leftrightarrow\\;a_{-k}$'],
 ['Mudança de escala no tempo','$x(\\alpha t)\\;\\leftrightarrow\\;a_k$, $\\alpha>0$, período $T_0/\\alpha$'],
 ['Convolução periódica','$\\int_{T_0}x(\\tau)y(t-\\tau)\\,\\d\\tau\\;\\leftrightarrow\\;T_0a_kb_k$'],
 ['Multiplicação','$x(t)y(t)\\;\\leftrightarrow\\;\\sum_{\\ell=-\\infty}^{\\infty}a_\\ell b_{k-\\ell}$'],
 ['Diferenciação','$\\d x/\\d t\\;\\leftrightarrow\\;jk\\omega_0a_k$'],
 ['Integração','$\\int_{-\\infty}^{t}x(\\tau)\\,\\d\\tau\\;\\leftrightarrow\\;a_k/(jk\\omega_0)$, somente se $a_0=0$'],
 ['Sinal real','$a_{-k}=a_k^{*}$: $|a_k|$ par, $\\angle a_k$ ímpar'],
 ['Real e par','$a_k$ real e par'],
 ['Real e ímpar','$a_k$ puramente imaginário e ímpar'],
 ['Partes par e ímpar','$\\Ev\\{x\\}\\leftrightarrow\\operatorname{Re}\\{a_k\\}$, $\\Od\\{x\\}\\leftrightarrow j\\operatorname{Im}\\{a_k\\}$, para $x$ real'],
 ['Parseval','$\\frac{1}{T_0}\\int_{T_0}|x(t)|^{2}\\,\\d t=\\sum_{k}|a_k|^{2}$']
]},
{t:'table', cap:'Propriedades da série de Fourier de tempo discreto.', head:['Propriedade','Tempo discreto, período $N$, $\\omega_0=2\\pi/N$'], rows:[
 ['Linearidade','$Ax[n]+By[n]\\;\\leftrightarrow\\;Aa_k+Bb_k$'],
 ['Deslocamento no tempo','$x[n-n_0]\\;\\leftrightarrow\\;a_ke^{-jk(2\\pi/N)n_0}$'],
 ['Deslocamento na frequência','$e^{jM(2\\pi/N)n}x[n]\\;\\leftrightarrow\\;a_{k-M}$, $M$ inteiro'],
 ['Conjugação','$x^{*}[n]\\;\\leftrightarrow\\;a_{-k}^{*}$'],
 ['Reflexão no tempo','$x[-n]\\;\\leftrightarrow\\;a_{-k}$'],
 ['Mudança de escala no tempo','$x_{(m)}[n]\\;\\leftrightarrow\\;a_k/m$, período $mN$'],
 ['Convolução periódica','$\\sum_{r=\\langle N\\rangle}x[r]y[n-r]\\;\\leftrightarrow\\;Na_kb_k$'],
 ['Multiplicação','$x[n]y[n]\\;\\leftrightarrow\\;\\sum_{\\ell=\\langle N\\rangle}a_\\ell b_{k-\\ell}$'],
 ['Primeira diferença','$x[n]-x[n-1]\\;\\leftrightarrow\\;\\bigl(1-e^{-jk(2\\pi/N)}\\bigr)a_k$'],
 ['Soma cumulativa','$\\sum_{r=-\\infty}^{n}x[r]\\;\\leftrightarrow\\;a_k/\\bigl(1-e^{-jk(2\\pi/N)}\\bigr)$, somente se $a_0=0$'],
 ['Sinal real','$a_{-k}=a_k^{*}$: $|a_k|$ par, $\\angle a_k$ ímpar'],
 ['Real e par','$a_k$ real e par'],
 ['Real e ímpar','$a_k$ puramente imaginário e ímpar'],
 ['Partes par e ímpar','$\\Ev\\{x\\}\\leftrightarrow\\operatorname{Re}\\{a_k\\}$, $\\Od\\{x\\}\\leftrightarrow j\\operatorname{Im}\\{a_k\\}$, para $x$ real'],
 ['Parseval','$\\frac{1}{N}\\sum_{n=\\langle N\\rangle}|x[n]|^{2}=\\sum_{k=\\langle N\\rangle}|a_k|^{2}$']
]},
{t:'box', kind:'warn', hd:'Onde o tempo discreto difere', html:'Os coeficientes se repetem, $a_{k+N}=a_k$. Por isso a multiplicação soma sobre um período, a mudança de escala no tempo traz $1/m$, e uma primeira diferença ocupa o lugar da derivada.'},
{t:'h3', text:'Lista de verificação'},
{t:'ol', items:[
 'Confirme que o sinal é periódico e determine $T_0$ ou $N$ antes de qualquer outra coisa.',
 'Faça $\\omega_0=2\\pi/T_0$ ou $2\\pi/N$ e escreva cada frequência componente como um múltiplo dela. Esse múltiplo é $k$.',
 'Se o sinal já for uma soma de senoides, leia os coeficientes pelas relações de Euler. Caso contrário, integre ou some, tratando $k=0$ separadamente.',
 'Compare $a_0$ com a média do sinal e verifique a simetria: um sinal real dá $a_{-k}=a_k^{*}$.',
 'Através de um sistema LIT, $b_k=a_kH(jk\\omega_0)$: um produto por harmônica.',
 'Para voltar a um sinal real, agrupe $k$ com $-k$: amplitude $2|b_k|$, fase $\\angle b_k$. O termo $b_0$ fica sozinho e, em tempo discreto, o termo em $k=N/2$ também.'
]},
{t:'h3', text:'Onde começa o Capítulo 5'},
{t:'p', text:'Tudo neste capítulo exigiu que o sinal se repetisse. Um pulso isolado não se repete. Ele não tem período fundamental nem harmônicas que carreguem coeficientes. A onda retangular já mostrou a saída: seus coeficientes eram amostras de uma envoltória, tomadas a cada $\\omega_0=2\\pi/T_0$. Mantenha um pulso e deixe $T_0$ crescer. A envoltória permanece a mesma, enquanto as amostras se aproximam umas das outras e diminuem como $1/T_0$.'},
{t:'eqbox', cap:'Onde começa o Capítulo 5',
 tex:['T_0a_k=E(k\\omega_0)\\quad\\xrightarrow{\\;T_0\\to\\infty\\;}\\quad X(j\\omega)=\\int_{-\\infty}^{\\infty}x(t)\\,e^{-j\\omega t}\\,\\d t'],
 after:'No limite, as hastes se fundem na curva que sempre estiveram amostrando. Essa curva é a transformada de Fourier, um espectro contínuo para um sinal que não se repete.'},

{t:'h3', text:'Exercícios'},
{t:'q', n:'4.1', text:'Dois sinais periódicos têm períodos fundamentais $2/9$ s e $8/21$ s. Determine o período fundamental da soma deles e confira-o por divisão.', ans:'$T_0=\\operatorname{LCM}(2,8)/\\operatorname{GCD}(9,21)=8/3$ s. Verificação: $(8/3)/(2/9)=12$ e $(8/3)/(8/21)=7$, ambos inteiros, e $\\gcd(12,7)=1$.'},
{t:'q', n:'4.2', text:'Para $x(t)=1+\\tfrac12\\cos(2\\pi t)+\\sin(3\\pi t)$, dê $a_0$ e explique em uma frase por que ele não é zero.', ans:'$a_0=1$: o termo constante é a harmônica $k=0$, e também é a média do sinal, pois as duas senoides completam ciclos inteiros em um período.'},
{t:'q', n:'4.3', text:'Uma onda retangular tem $T_0=8T_1$. Determine $a_0$ e $a_2$.', ans:'$a_0=2T_1/T_0=1/4$ e $a_2=\\sin(\\pi/2)/(2\\pi)=1/(2\\pi)=0.159$.'},
{t:'q', n:'4.4', text:'Um sinal real tem $\\omega_0=2$ rad/s, $a_2=-1+j$, $a_{-2}=a_2^{*}$, e todos os outros coeficientes nulos. Escreva-o na forma amplitude–fase e na forma cosseno–seno.', ans:'$A_2=\\sqrt2$ e $\\theta_2=3\\pi/4$, pois $-1+j$ está no segundo quadrante. Logo $x(t)=2\\sqrt2\\cos(4t+3\\pi/4)$. Com $B_2=-1$ e $C_2=1$, $x(t)=2[-\\cos4t-\\sin4t]=-2\\cos4t-2\\sin4t$.'},
{t:'q', n:'4.5', text:'Explique por que a soma geométrica finita usada para a onda quadrada de tempo discreto exige $r\\neq1$, e não $|r|<1$, e diga o que acontece no valor excluído.', ans:'Uma soma finita sempre tem um valor; só a forma fechada falha, onde seu denominador $1-r$ se anula. Aqui $|r|=1$ para todo $k$, então $|r|<1$ excluiria a soma por completo. Em $r=1$, isto é, com $k$ múltiplo de $N$, todo termo vale 1 e a soma é $2N_1+1$.'},
{t:'q', n:'4.6', text:'Um sinal filtrado tem $b_1=0.1517e^{-j1.263}$ e $\\omega_0=\\pi$ rad/s. Escreva a contribuição do par $k=\\pm1$ para a saída real.', ans:'$2|b_1|\\cos(\\pi t+\\angle b_1)=0.303\\cos(\\pi t-1.263)$.'},
{t:'q', n:'4.7', text:'Uma onda quadrada e uma onda triangular são truncadas no mesmo número de harmônicas. Qual delas é mais bem aproximada, e qual apresenta um sobressinal de Gibbs?', ans:'A onda triangular: seus coeficientes decaem como $1/k^{2}$, contra $1/k$, então sua potência descartada cai como $1/N^{3}$, e não como $1/N$. Só a onda quadrada tem um salto, então só ela apresenta um sobressinal de Gibbs.'},
{t:'q', n:'4.8', text:'Determine os ganhos em $\\omega=0$ e $\\omega=\\pi$ do filtro recursivo $y[n]+0.5\\,y[n-1]=x[n]$. Ele é passa-baixas ou passa-altas?', ans:'Aqui $a=-0.5$. $H(e^{j0})=1/(1-a)=1/1.5=\\tfrac23$ e $H(e^{j\\pi})=1/(1+a)=1/0.5=2$. O ganho é máximo em $\\omega=\\pi$, então o filtro é passa-altas.'}
];
})();
