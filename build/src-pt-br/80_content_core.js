/* ==========================================================================
   COURSE CONTENT — verified against `lecture notes.pdf`.
   This file holds course data only (modules, notation glossary, the system
   catalogue used by Laboratory 2.3, and the property criteria).
   Every entry carries its source page.
   ========================================================================== */
const CONTENT = {

  META: {
    course:'Sinais e Sistemas',
    source:'lecture notes.pdf (88 pp.)',
    version:'v1.8 · Modules 0–7 and their notes, laboratories, practice questions, and worked solutions rewritten in plain teaching English',
    date:'2026-08-03',
    language:'Academic English',
    conventions:{
      ctft:'X(j\\omega)=\\int_{-\\infty}^{\\infty}x(t)e^{-j\\omega t}\\,dt',
      dtft:'X(e^{j\\omega})=\\sum_{n=-\\infty}^{\\infty}x[n]e^{-j\\omega n}',
      sinc:'Não normalizada: $\\operatorname{sinc}(\\theta)=\\dfrac{\\sin\\theta}{\\theta}$. Indicado explicitamente onde for usada.',
      energy:'Energia e potência normalizadas ($R=1\\ \\Omega$) em todo o curso.'
    }
  },

  MODULES: [
    { id:'M0', title:'Por que Sinais e Sistemas?' },
    { id:'M1', title:'Fundamentos de Sinais' },
    { id:'M2', title:'Sistemas e Suas Propriedades' },
    { id:'M3', title:'Sistemas Lineares Invariantes no Tempo' },
    { id:'M4', title:'Série de Fourier' },
    { id:'M5', title:'Transformada de Fourier de Tempo Contínuo' },
    { id:'M6', title:'Transformada de Fourier de Tempo Discreto' },
    { id:'M7', title:'Amostragem e Aliasing' }
  ],

  /* ---- notation glossary; every symbol defined once, linked from prose ---- */
  GLOSS: {
    xt:{ s:'x(t)', d:'Sinal de tempo contínuo ou entrada de um sistema; $t\\in\\mathbb{R}$.', go:'m1-def' },
    xn:{ s:'x[n]', d:'Sinal de tempo discreto ou entrada de um sistema; $n\\in\\mathbb{Z}$ (índice de tempo inteiro).', go:'m1-def' },
    yt:{ s:'y(t),\\;y[n]', d:'Saída do sistema em tempo contínuo e em tempo discreto.', go:'m2-abstraction' },
    ht:{ s:'h(t),\\;h[n]', d:'Resposta ao impulso: a saída de um sistema LIT quando a entrada é um impulso unitário.', go:'m3-impulse' },
    dt:{ s:'\\delta(t)', d:'Impulso unitário de tempo contínuo (delta de Dirac). Não é uma função comum. É definido pela sua propriedade de peneiramento.', go:'m1-ct-impulse' },
    dn:{ s:'\\delta[n]', d:'Impulso unitário de tempo discreto: $1$ em $n=0$, zero nos demais pontos. É uma sequência comum.', go:'m1-dt-impulse' },
    ut:{ s:'u(t)', d:'Degrau unitário de tempo contínuo: $1$ para $t\\ge 0$, $0$ caso contrário.', go:'m1-ct-impulse' },
    un:{ s:'u[n]', d:'Degrau unitário de tempo discreto: $1$ para $n\\ge 0$, $0$ caso contrário.', go:'m1-dt-step' },
    Einf:{ s:'E_\\infty', d:'Energia total num intervalo infinito (normalizada com $R=1$).', go:'m1-energy-inf' },
    Pinf:{ s:'P_\\infty', d:'Potência média no tempo num intervalo infinito.', go:'m1-power' },
    T0:{ s:'T_0', d:'Período fundamental de um sinal periódico de tempo contínuo: o menor $T>0$ com $x(t)=x(t+T)$.', go:'m1-fundamental' },
    N0:{ s:'N_0', d:'Período fundamental de um sinal periódico de tempo discreto: o menor inteiro $N>0$ com $x[n]=x[n+N]$.', go:'m1-fundamental' },
    w0:{ s:'\\omega_0', d:'Frequência angular fundamental: $2\\pi/T_0$ (rad/s) ou $2\\pi/N_0$ (rad/amostra).', go:'m1-fundamental' },
    conv:{ s:'\\ast', d:'Operador de convolução. Definido apenas para sistemas lineares invariantes no tempo.', go:'m3-convsum' },
    Cexp:{ s:'C,\\;a,\\;\\alpha,\\;\\beta', d:'Parâmetros da exponencial complexa: $x(t)=Ce^{at}$, $x[n]=Ce^{\\beta n}=C\\alpha^{n}$ com $\\alpha=e^{\\beta}$.', go:'m1-ct-cexp' },
    Ev:{ s:'\\Ev\\{\\cdot\\},\\;\\Od\\{\\cdot\\}', d:'Partes par e ímpar: $\\Ev\\{x\\}=\\tfrac12[x(t)+x(-t)]$ e $\\Od\\{x\\}=\\tfrac12[x(t)-x(-t)]$.', go:'m1-evenodd' },
    S:{ s:'S', d:'Operador do sistema, que leva um sinal de entrada a um sinal de saída.', go:'m2-abstraction' }
  },

  /* ---- property criteria used by Laboratory 2.3 ---- */
  PROPS: [
    { k:'mem',  name:'Sem memória',
      crit:'A saída no instante $t$ (ou $n$) usa apenas a entrada nesse mesmo instante. Se usa $x(t\\pm\\tau)$ com $\\tau\\neq0$, ou uma saída passada, o sistema tem memória.' },
    { k:'inv',  name:'Invertível',
      crit:'Entradas diferentes devem dar saídas diferentes. Para provar, dê uma fórmula que recupere a entrada. Para refutar, dê duas entradas com a mesma saída.' },
    { k:'caus', name:'Causal',
      crit:'A saída no instante $t$ (ou $n$) usa apenas entradas em instantes $\\le t$, isto é, o presente e o passado.' },
    { k:'stab', name:'Estável (BIBO)',
      crit:'Toda entrada limitada, $|x|\\le B\\lt\\infty$, deve dar uma saída limitada. Uma única entrada limitada com saída ilimitada refuta a propriedade.' },
    { k:'ti',   name:'Invariante no tempo',
      crit:'Se $x(t)\\to y(t)$, então $x(t-t_0)\\to y(t-t_0)$ para todo $t_0$. Compare a resposta à entrada deslocada com a saída deslocada.' },
    { k:'lin',  name:'Linear',
      crit:'$a x_1 + b x_2 \\to a y_1 + b y_2$ para todos $a,b\\in\\mathbb{C}$. São a aditividade e a homogeneidade juntas.' }
  ],

  /* ---- system catalogue for Laboratory 2.3. The thirteen systems differ from the
     lecture examples, the quick check and the practice questions, so the laboratory
     tests transfer rather than recall. No two share the same six verdicts. ---- */
  SYSTEMS: [
    { tex:'y(t)=x(t)\\,u(t)', src:'editorial (consistent with pp. 11–14)', p:{
      mem:{v:true, arg:'A saída em $t$ usa apenas $x(t)$. O degrau unitário $u(t)$ é uma função conhecida de $t$, não uma entrada armazenada.'},
      inv:{v:false,arg:'Tome $x_1(t)=0$ e $x_2(t)=1$ para $t\\lt-1$ e $0$ caso contrário. As duas dão $y(t)=0$, porque o degrau zera todo valor para $t\\lt0$.'},
      caus:{v:true, arg:'Um sistema sem memória é causal: nada posterior a $t$ é usado.'},
      stab:{v:true, arg:'$|u(t)|\\le1$, logo $|y(t)|\\le|x(t)|\\le B$.'},
      ti:{v:false, arg:'Tome $x(t)=1$, de modo que $y_1(t)=u(t)$. A entrada deslocada $x(t-t_0)=1$ é a mesma constante e dá $u(t)$ de novo. A saída deslocada é $y_1(t-t_0)=u(t-t_0)$. As duas diferem para todo $t_0\\neq0$.'},
      lin:{v:true, arg:'$\\bigl(a x_1(t)+b x_2(t)\\bigr)u(t)=a\\,x_1(t)u(t)+b\\,x_2(t)u(t)=a y_1(t)+b y_2(t)$.'} } },

    { tex:'y[n]=x[n^{2}]', src:'editorial (consistent with pp. 11–14)', p:{
      mem:{v:false,arg:'Em $n=2$ a saída é $y[2]=x[4]$, uma entrada em outro instante.'},
      inv:{v:false,arg:'Nenhum inteiro $n$ tem $n^{2}=2$, então $x[2]$ nunca chega à saída. As entradas $x_1[n]=0$ e $x_2[n]=\\delta[n-2]$ dão ambas $y[n]=0$.'},
      caus:{v:false,arg:'Em $n=2$ a saída precisa de $x[4]$, uma amostra futura.'},
      stab:{v:true, arg:'Cada amostra da saída é uma amostra da entrada, logo $|y[n]|\\le B$.'},
      ti:{v:false, arg:'$x_1[n]=\\delta[n]$ dá $y_1[n]=\\delta[n^{2}]=\\delta[n]$. A entrada atrasada $\\delta[n-1]$ dá $\\delta[n^{2}-1]=\\delta[n-1]+\\delta[n+1]$, um pulso em $n=1$ e outro em $n=-1$. Mas $y_1[n-1]=\\delta[n-1]$ tem um só pulso.'},
      lin:{v:true, arg:'O sistema apenas lê a entrada no índice $n^{2}$: $a x_1[n^{2}]+b x_2[n^{2}]=a y_1[n]+b y_2[n]$.'} } },

    { tex:'y(t)=x(t)\\,\\bigl|x(t)\\bigr|', src:'editorial (consistent with pp. 11–14)', p:{
      mem:{v:true, arg:'Só aparece $x(t)$.'},
      inv:{v:true, arg:'Seja $g(v)=v|v|$. Ela vale $v^{2}$ para $v\\ge0$ e $-v^{2}$ para $v\\lt0$, logo é estritamente crescente, e o sinal algébrico de $y$ é o sinal algébrico de $x$. A inversa é $x(t)=\\operatorname{sgn}\\bigl(y(t)\\bigr)\\sqrt{|y(t)|}$.'},
      caus:{v:true, arg:'Um sistema sem memória é causal.'},
      stab:{v:true, arg:'$|y(t)|=|x(t)|^{2}\\le B^{2}$.'},
      ti:{v:true,  arg:'A regra não tem $t$ explícito. A entrada $x(t-t_0)$ dá $x(t-t_0)\\,|x(t-t_0)|=y(t-t_0)$.'},
      lin:{v:false,arg:'A homogeneidade falha. $x(t)=1$ dá $y=1$, mas $2x(t)=2$ dá $2\\cdot|2|=4\\neq2\\cdot1$. Um sistema pode ser invertível sem ser linear.'} } },

    { tex:'y[n]=2^{n}\\,x[n]', src:'editorial (consistent with pp. 11–14)', p:{
      mem:{v:true, arg:'A saída em $n$ usa apenas $x[n]$. O fator $2^{n}$ é um ganho conhecido.'},
      inv:{v:true, arg:'$2^{n}\\gt0$ para todo $n$, logo $x[n]=2^{-n}\\,y[n]$.'},
      caus:{v:true, arg:'Um sistema sem memória é causal.'},
      stab:{v:false,arg:'A entrada $x[n]=1$ é limitada por $B=1$, mas $y[n]=2^{n}$ cresce sem limite quando $n\\to\\infty$.'},
      ti:{v:false, arg:'$x_1[n]=\\delta[n]$ dá $y_1[n]=2^{0}\\delta[n]=\\delta[n]$. A entrada atrasada $\\delta[n-1]$ dá $2^{1}\\delta[n-1]=2\\,\\delta[n-1]$. Mas $y_1[n-1]=\\delta[n-1]$.'},
      lin:{v:true, arg:'A multiplicação pela sequência fixa $2^{n}$ é linear em $x$.'} } },

    { tex:'y(t)=\\int_{-\\infty}^{2t}x(\\tau)\\,d\\tau', src:'editorial (consistent with pp. 11–14)', p:{
      mem:{v:false,arg:'Em $t=1$ a saída integra $x(\\tau)$ em $\\tau\\le2$, não apenas em $\\tau=1$.'},
      inv:{v:true, arg:'Derive com a regra da cadeia: $\\dfrac{dy}{dt}=2\\,x(2t)$. Faça $s=2t$; então $x(s)=\\tfrac12\\,\\dfrac{dy}{dt}\\Big|_{t=s/2}$.'},
      caus:{v:false,arg:'Em $t=1$ o limite superior é $2$, então a saída usa $x(\\tau)$ para $1\\lt\\tau\\le2$, que são valores futuros.'},
      stab:{v:false,arg:'$x(t)=u(t)$ é limitada por $1$. Para $t\\gt0$, $y(t)=\\int_{0}^{2t}1\\,d\\tau=2t$, que cresce sem limite.'},
      ti:{v:false, arg:'Tome $x(t)=u(t)$ e $t_0=1$. A entrada $u(t-1)$ dá $\\int_{1}^{2t}d\\tau=2t-1$ para $t\\ge\\tfrac12$, logo a saída em $t=1$ é $1$. A saída deslocada $y(t-1)=2(t-1)u(t-1)$ vale $0$ em $t=1$.'},
      lin:{v:true, arg:'A integração é linear: $\\int_{-\\infty}^{2t}\\bigl(a x_1+b x_2\\bigr)d\\tau=a y_1(t)+b y_2(t)$.'} } },

    { tex:'y[n]=\\max\\bigl\\{x[n],\\,x[n-1]\\bigr\\}', src:'editorial (consistent with pp. 11–14)', p:{
      mem:{v:false,arg:'A saída em $n$ usa também $x[n-1]$.'},
      inv:{v:false,arg:'$x_1[n]=0$ dá $y_1[n]=0$. A entrada $x_2[n]=-\\delta[n]$ dá $\\max\\{-1,0\\}=0$ em $n=0$ e $\\max\\{0,-1\\}=0$ em $n=1$, logo $y_2[n]=0$ também.'},
      caus:{v:true, arg:'Só são usados $x[n]$ e $x[n-1]$: o presente e o passado.'},
      stab:{v:true, arg:'A saída é uma das duas amostras da entrada, logo $|y[n]|\\le B$.'},
      ti:{v:true,  arg:'A regra não tem $n$ explícito. A entrada $x[n-n_0]$ dá $\\max\\{x[n-n_0],x[n-n_0-1]\\}=y[n-n_0]$.'},
      lin:{v:false,arg:'A homogeneidade falha para $a=-1$. $x[n]=\\delta[n]$ dá $y[n]=\\delta[n]+\\delta[n-1]$. A entrada $-\\delta[n]$ dá $y[n]=0$, e não $-\\delta[n]-\\delta[n-1]$.'} } },

    { tex:'y(t)=x\\bigl(\\lfloor t\\rfloor\\bigr)', src:'editorial (consistent with pp. 11–14)', p:{
      mem:{v:false,arg:'$\\lfloor t\\rfloor$ é o maior inteiro que não excede $t$. Em $t=1.5$ a saída é $x(1)$, uma entrada num instante anterior.'},
      inv:{v:false,arg:'O sistema lê a entrada apenas em instantes inteiros. $x_1(t)=0$ e $x_2(t)=\\sin(\\pi t)$ coincidem em todo inteiro, então ambas dão $y(t)=0$.'},
      caus:{v:true, arg:'$\\lfloor t\\rfloor\\le t$ para todo $t$, então só são usadas entradas presentes e passadas.'},
      stab:{v:true, arg:'Todo valor da saída é um valor da entrada, logo $|y(t)|\\le B$.'},
      ti:{v:false, arg:'$x_1(t)=u(t)$ dá $y_1(t)=u(\\lfloor t\\rfloor)=u(t)$. A entrada $u(t-0.5)$ dá $u(\\lfloor t\\rfloor-0.5)$, que vale $1$ apenas quando $\\lfloor t\\rfloor\\ge1$, isto é, $u(t-1)$. Mas $y_1(t-0.5)=u(t-0.5)$. As duas diferem para $0.5\\le t\\lt1$.'},
      lin:{v:true, arg:'$a x_1(\\lfloor t\\rfloor)+b x_2(\\lfloor t\\rfloor)=a y_1(t)+b y_2(t)$.'} } },

    { tex:'y[n]=y[n-1]+x^{2}[n]', src:'editorial (consistent with pp. 11–14)', p:{
      mem:{v:false,arg:'A partir do repouso, substituições sucessivas dão $y[n]=\\sum_{k=-\\infty}^{n}x^{2}[k]$, então a saída depende de toda a história da entrada.'},
      inv:{v:false,arg:'$x[n]$ e $-x[n]$ têm o mesmo quadrado, então dão a mesma saída.'},
      caus:{v:true, arg:'A soma $\\sum_{k\\le n}x^{2}[k]$ usa apenas amostras presentes e passadas.'},
      stab:{v:false,arg:'$x[n]=u[n]$ é limitada por $1$, mas $y[n]=\\sum_{k=0}^{n}1=n+1$ cresce sem limite.'},
      ti:{v:true,  arg:'A entrada $x[n-n_0]$ dá $\\sum_{k\\le n}x^{2}[k-n_0]$. Faça $m=k-n_0$: a soma se torna $\\sum_{m\\le n-n_0}x^{2}[m]=y[n-n_0]$.'},
      lin:{v:false,arg:'A homogeneidade falha. $x[n]=\\delta[n]$ dá $y[n]=u[n]$, mas $2\\delta[n]$ dá $4u[n]\\neq2u[n]$.'} } },

    { tex:'y(t)=\\tfrac12\\bigl[x(t+1)+x(t-1)\\bigr]', src:'editorial (consistent with pp. 11–14)', p:{
      mem:{v:false,arg:'A saída em $t$ usa a entrada em $t+1$ e em $t-1$.'},
      inv:{v:false,arg:'Tome $x(t)=\\cos(\\pi t/2)$. A identidade de soma em produto dá $\\cos\\bigl(\\tfrac{\\pi(t+1)}{2}\\bigr)+\\cos\\bigl(\\tfrac{\\pi(t-1)}{2}\\bigr)=2\\cos\\bigl(\\tfrac{\\pi t}{2}\\bigr)\\cos\\bigl(\\tfrac{\\pi}{2}\\bigr)=0$. A entrada nula também dá $y(t)=0$.'},
      caus:{v:false,arg:'O termo $x(t+1)$ é um valor futuro.'},
      stab:{v:true, arg:'Pela desigualdade triangular, $|y(t)|\\le\\tfrac12(B+B)=B$.'},
      ti:{v:true,  arg:'A regra não tem $t$ explícito. A entrada $x(t-t_0)$ dá $\\tfrac12[x(t-t_0+1)+x(t-t_0-1)]=y(t-t_0)$.'},
      lin:{v:true, arg:'Os dois termos são deslocamentos de $x$, e uma média de deslocamentos é linear.'} } },

    { tex:'y(t)=\\int_{-\\infty}^{t}e^{-(t-\\tau)}x(\\tau)\\,d\\tau', src:'editorial (consistent with pp. 11–14)', p:{
      mem:{v:false,arg:'A saída pondera todo o passado da entrada.'},
      inv:{v:true, arg:'Escreva $y(t)=e^{-t}\\int_{-\\infty}^{t}e^{\\tau}x(\\tau)\\,d\\tau$. A regra do produto dá $\\dfrac{dy}{dt}=-y(t)+x(t)$, logo $x(t)=\\dfrac{dy}{dt}+y(t)$.'},
      caus:{v:true, arg:'O limite superior é $t$, então só $\\tau\\le t$ contribui.'},
      stab:{v:true, arg:'$|y(t)|\\le B\\int_{-\\infty}^{t}e^{-(t-\\tau)}\\,d\\tau$. Faça $s=t-\\tau$: a integral é $\\int_{0}^{\\infty}e^{-s}\\,ds=1$, logo $|y(t)|\\le B$.'},
      ti:{v:true,  arg:'A entrada $x(t-t_0)$ dá $\\int_{-\\infty}^{t}e^{-(t-\\tau)}x(\\tau-t_0)\\,d\\tau$. Faça $\\sigma=\\tau-t_0$: isso é $\\int_{-\\infty}^{t-t_0}e^{-(t-t_0-\\sigma)}x(\\sigma)\\,d\\sigma=y(t-t_0)$.'},
      lin:{v:true, arg:'A integração é linear, e o peso $e^{-(t-\\tau)}$ não depende de $x$.'} } },

    { tex:'y[n]=(-1)^{n}\\,x[n]', src:'editorial (consistent with pp. 11–14)', p:{
      mem:{v:true, arg:'Só aparece $x[n]$. O sinal algébrico $(-1)^{n}$ é um ganho conhecido.'},
      inv:{v:true, arg:'$\\bigl((-1)^{n}\\bigr)^{2}=1$, então aplicar o mesmo sistema de novo devolve a entrada: $x[n]=(-1)^{n}\\,y[n]$.'},
      caus:{v:true, arg:'Um sistema sem memória é causal.'},
      stab:{v:true, arg:'$|y[n]|=|x[n]|\\le B$.'},
      ti:{v:false, arg:'Tome $x[n]=1$, de modo que $y_1[n]=(-1)^{n}$. A entrada deslocada $x[n-1]=1$ dá $(-1)^{n}$ de novo. Mas $y_1[n-1]=(-1)^{n-1}=-(-1)^{n}$.'},
      lin:{v:true, arg:'A multiplicação pela sequência fixa $(-1)^{n}$ é linear em $x$.'} } },

    { tex:'y[n]=\\sum_{k=-\\infty}^{\\infty}x[k]\\,\\delta[n-2k]', src:'editorial (consistent with pp. 11–14)', p:{
      mem:{v:false,arg:'A soma coloca $x[k]$ em $n=2k$ e zero em todo $n$ ímpar. Assim, $y[2]=x[1]$, uma entrada em outro instante.'},
      inv:{v:true, arg:'Toda amostra da entrada aparece na saída: $x[n]=y[2n]$.'},
      caus:{v:false,arg:'Em $n=-2$ a saída é $x[-1]$, e $-1\\gt-2$ é um instante futuro.'},
      stab:{v:true, arg:'Cada amostra da saída é uma amostra da entrada ou zero, logo $|y[n]|\\le B$.'},
      ti:{v:false, arg:'$x_1[n]=\\delta[n]$ dá $y_1[n]=\\delta[n]$. A entrada atrasada $\\delta[n-1]$ coloca seu pulso em $n=2\\cdot1$, isto é, $\\delta[n-2]$. Mas $y_1[n-1]=\\delta[n-1]$.'},
      lin:{v:true, arg:'$\\sum_{k}\\bigl(a x_1[k]+b x_2[k]\\bigr)\\delta[n-2k]=a y_1[n]+b y_2[n]$.'} } },

    { tex:'y(t)=\\int_{t-2}^{t}x(\\tau)\\,d\\tau', src:'editorial (consistent with pp. 11–14)', p:{
      mem:{v:false,arg:'A saída integra a entrada nos últimos dois segundos.'},
      inv:{v:false,arg:'Tome $x(t)=\\sin(\\pi t)$, de período $2$. Então $y(t)=\\Bigl[-\\tfrac{\\cos(\\pi\\tau)}{\\pi}\\Bigr]_{t-2}^{t}=\\tfrac{\\cos(\\pi t-2\\pi)-\\cos(\\pi t)}{\\pi}=0$, a mesma saída da entrada nula.'},
      caus:{v:true, arg:'A janela $t-2\\le\\tau\\le t$ contém apenas instantes presentes e passados.'},
      stab:{v:true, arg:'$|y(t)|\\le\\int_{t-2}^{t}|x(\\tau)|\\,d\\tau\\le2B$.'},
      ti:{v:true,  arg:'A entrada $x(t-t_0)$ dá $\\int_{t-2}^{t}x(\\tau-t_0)\\,d\\tau$. Faça $\\sigma=\\tau-t_0$: isso é $\\int_{t-t_0-2}^{t-t_0}x(\\sigma)\\,d\\sigma=y(t-t_0)$.'},
      lin:{v:true, arg:'A integração numa janela fixa é linear.'} } }
  ],


  /* ---- practice questions: open-ended, in the form they are asked in ---- */
  DRILL: []
};
