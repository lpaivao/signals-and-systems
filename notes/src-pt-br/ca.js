/* Course notes — Appendix A, summary of formulas */
(function(){
const P=PLOT, C=P.COL;
const D=(f,a,b)=>{const o=[];for(let n=Math.ceil(a);n<=b;n++)o.push([n,f(n)]);return o;};
const ax=o=>P.Axes(Object.assign({w:700,h:200,pad:{l:44,r:20,t:16,b:30},xtarget:8,ytarget:3},o));

window.CA = [

{t:'h1', num:'APÊNDICE A', text:'Resumo de fórmulas'},
{t:'h2', num:'A.1', text:'Energia e potência'},
{t:'table', cap:'Energia e potência em tempo contínuo e em tempo discreto.', head:['Grandeza','Tempo contínuo','Tempo discreto'], rows:[
 ['Energia total','$E_\\infty=\\int_{-\\infty}^{\\infty}|x(t)|^{2}\\d t$','$E_\\infty=\\sum_{n=-\\infty}^{\\infty}|x[n]|^{2}$'],
 ['Potência média','$P_\\infty=\\lim\\limits_{T\\to\\infty}\\frac{1}{2T}\\int_{-T}^{T}|x(t)|^{2}\\d t$','$P_\\infty=\\lim\\limits_{N\\to\\infty}\\frac{1}{2N+1}\\sum_{n=-N}^{N}|x[n]|^{2}$'],
 ['Sinal de energia','$E_\\infty<\\infty$, $P_\\infty=0$','idem'],
 ['Sinal de potência','$E_\\infty\\to\\infty$, $0<P_\\infty<\\infty$','idem']
]},
{t:'h2', num:'A.2', text:'Operações e periodicidade'},
{t:'table', cap:'Operações no eixo do tempo e o teste de periodicidade.', head:['Item','Enunciado'], rows:[
 ['Deslocamento','$x(t-t_0)$: atraso se $t_0>0$, avanço se $t_0<0$'],
 ['Reflexão','$x(-t)$, $x[-n]$'],
 ['Mudança de escala','$y(t)=x(at)$: comprimido se $a>1$, expandido se $0<a<1$; suporte dividido por $a$'],
 ['Combinação','$x(at-b)$: primeiro desloque por $b$, depois mude a escala por $a$'],
 ['Periodicidade','$x(t)=x(t+T)$; $x[n]=x[n+N]$ com $N$ inteiro'],
 ['Frequência fundamental','$\\omega_0=2\\pi/T_0=2\\pi/N_0$'],
 ['Par e ímpar','$\\Ev\\{x\\}=\\tfrac12[x(t)+x(-t)]$, $\\Od\\{x\\}=\\tfrac12[x(t)-x(-t)]$']
]},
{t:'h2', num:'A.3', text:'Impulsos e degraus'},
{t:'table', cap:'O impulso unitário e o degrau unitário em tempo contínuo e em tempo discreto.', head:['Item','Tempo contínuo','Tempo discreto'], rows:[
 ['Degrau e impulso','$\\delta(t)=\\frac{\\d}{\\d t}u(t)$, $u(t)=\\int_{-\\infty}^{t}\\delta(\\tau)\\d\\tau$','$\\delta[n]=u[n]-u[n-1]$, $u[n]=\\sum_{k=0}^{\\infty}\\delta[n-k]$'],
 ['Amostragem','$x(t)\\delta(t-t_0)=x(t_0)\\delta(t-t_0)$','$x[n]\\delta[n-n_0]=x[n_0]\\delta[n-n_0]$'],
 ['Peneiramento','$x(t_0)=\\int_{-\\infty}^{\\infty}x(t)\\delta(t-t_0)\\d t$','$x[n_0]=\\sum_{n}x[n]\\delta[n-n_0]$'],
 ['Representação','$x(t)=\\int x(\\tau)\\delta(t-\\tau)\\d\\tau$','$x[n]=\\sum_{k}x[k]\\delta[n-k]$']
]},
{t:'h2', num:'A.4', text:'Exponenciais complexas'},
{t:'table', cap:'Exponenciais complexas em tempo contínuo e em tempo discreto, e seus períodos.', head:['Item','Enunciado'], rows:[
 ['Tempo contínuo','$x(t)=Ce^{at}$; com $C=Ae^{j\\theta}$ e $a=r+j\\omega_0$: $x(t)=Ae^{rt}e^{j(\\omega_0t+\\theta)}$'],
 ['Período','$T_0=2\\pi/\\omega_0$, sempre periódica para $\\omega_0\\neq0$'],
 ['Tempo discreto','$x[n]=C\\alpha^{n}$ com $\\alpha=e^{\\beta}$; limiar de crescimento em $|\\alpha|=1$'],
 ['Período','$N=\\frac{2\\pi}{\\omega_0}k$; periódica somente se $\\omega_0/2\\pi\\in\\mathbb{Q}$'],
 ['Repetição em frequência','$e^{j(\\omega_0+2\\pi)n}=e^{j\\omega_0 n}$']
]},
{t:'h2', num:'A.5', text:'Sistemas e convolução'},
{t:'table', cap:'Propriedades de sistemas, em geral e para um sistema LIT em termos de $h$.', head:['Propriedade','Critério geral','Critério LIT em termos de $h$'], rows:[
 ['Sem memória','a saída em $t$ usa só a entrada em $t$','$h(t)=a\\delta(t)$ ou $h[n]=a\\delta[n]$'],
 ['Invertível','entradas distintas dão saídas distintas','$h*g=\\delta$ para algum $g$'],
 ['Causal','a saída usa só $\\tau\\le t$','$h(t)=0$ para $t<0$; $h[n]=0$ para $n<0$'],
 ['Estável no sentido BIBO','entrada limitada dá saída limitada','$\\int|h|\\,\\d t<\\infty$; $\\sum_k|h[k]|<\\infty$'],
 ['Invariante no tempo','$x(t-t_0)\\to y(t-t_0)$','—'],
 ['Linear','$ax_1+bx_2\\to ay_1+by_2$','—']
]},
{t:'eqbox', cap:'Convolução',
 tex:['y[n]=\\sum_{k=-\\infty}^{\\infty}x[k]h[n-k]','y(t)=\\int_{-\\infty}^{\\infty}x(\\tau)h(t-\\tau)\\,\\d\\tau'],
 after:'A convolução é comutativa, distributiva e associativa. O suporte da saída é a soma dos suportes das entradas. As áreas totais, ou as somas totais em tempo discreto, se multiplicam.'},
{t:'page'},
{t:'h2', num:'A.7', text:'Propriedades da série de Fourier'},
{t:'p', text:'Um sinal periódico de período $T_0$ com $\\omega_0=2\\pi/T_0$, ou uma sequência periódica de período $N$ com $\\omega_0=2\\pi/N$. Nas duas colunas, $x\\leftrightarrow a_k$ e $y\\leftrightarrow b_k$.'},
{t:'table', cap:'Propriedades da série de Fourier em tempo contínuo e em tempo discreto.', head:['Propriedade','Tempo contínuo','Tempo discreto'], rows:[
 ['Linearidade','$Ax(t)+By(t)\\leftrightarrow Aa_k+Bb_k$','$Ax[n]+By[n]\\leftrightarrow Aa_k+Bb_k$'],
 ['Deslocamento no tempo','$x(t-t_0)\\leftrightarrow a_ke^{-jk\\omega_0t_0}$','$x[n-n_0]\\leftrightarrow a_ke^{-jk(2\\pi/N)n_0}$'],
 ['Deslocamento na frequência','$e^{jM\\omega_0t}x(t)\\leftrightarrow a_{k-M}$','$e^{jM(2\\pi/N)n}x[n]\\leftrightarrow a_{k-M}$'],
 ['Conjugação','$x^{*}(t)\\leftrightarrow a_{-k}^{*}$','$x^{*}[n]\\leftrightarrow a_{-k}^{*}$'],
 ['Reflexão no tempo','$x(-t)\\leftrightarrow a_{-k}$','$x[-n]\\leftrightarrow a_{-k}$'],
 ['Mudança de escala no tempo','$x(\\alpha t)$, $\\alpha>0$: $a_k$, período $T_0/\\alpha$','$x_{(m)}[n]$: $\\frac{1}{m}a_k$, período $mN$'],
 ['Convolução periódica','$\\int_{T_0}x(\\tau)y(t-\\tau)\\d\\tau\\leftrightarrow T_0a_kb_k$','$\\sum_{r=\\langle N\\rangle}x[r]y[n-r]\\leftrightarrow Na_kb_k$'],
 ['Multiplicação','$x(t)y(t)\\leftrightarrow\\sum_{\\ell=-\\infty}^{\\infty}a_\\ell b_{k-\\ell}$','$x[n]y[n]\\leftrightarrow\\sum_{\\ell=\\langle N\\rangle}a_\\ell b_{k-\\ell}$'],
 ['Derivada ou diferença','$\\d x/\\d t\\leftrightarrow jk\\omega_0a_k$','$x[n]-x[n-1]\\leftrightarrow(1-e^{-jk(2\\pi/N)})a_k$'],
 ['Integral ou soma cumulativa','$\\int_{-\\infty}^{t}x\\,\\d\\tau\\leftrightarrow\\frac{a_k}{jk\\omega_0}$, somente se $a_0=0$','$\\sum_{r=-\\infty}^{n}x[r]\\leftrightarrow\\frac{a_k}{1-e^{-jk(2\\pi/N)}}$, somente se $a_0=0$'],
 ['Sinal real','$a_k=a_{-k}^{*}$; $|a_k|$ par, $\\angle a_k$ ímpar','idem'],
 ['Real e par','$a_k$ real e par','idem'],
 ['Real e ímpar','$a_k$ puramente imaginário e ímpar','idem'],
 ['Partes par e ímpar','$\\Ev\\{x\\}\\leftrightarrow\\operatorname{Re}\\{a_k\\}$, $\\Od\\{x\\}\\leftrightarrow j\\operatorname{Im}\\{a_k\\}$','idem'],
 ['Parseval','$\\frac{1}{T_0}\\int_{T_0}|x|^{2}\\d t=\\sum_{k}|a_k|^{2}$','$\\frac{1}{N}\\sum_{n=\\langle N\\rangle}|x|^{2}=\\sum_{k=\\langle N\\rangle}|a_k|^{2}$']
]},
{t:'p', text:'As duas colunas diferem em três linhas porque os coeficientes de tempo discreto se repetem, $a_k=a_{k+N}$. Por isso, na multiplicação, a soma de tempo discreto cobre um período em vez de todos os inteiros. A expansão no tempo traz o fator $\\frac{1}{m}$ porque a média usa $m$ vezes mais amostras. O tempo discreto também usa uma primeira diferença onde o tempo contínuo usa uma derivada. Em $k=0$, a integração ou a acumulação exige média nula; caso contrário, o resultado cresce sem limite.'},

{t:'h2', num:'A.8', text:'Transformada de Fourier de tempo contínuo'},
{t:'table', cap:'Propriedades da transformada de Fourier de tempo contínuo.', head:['Propriedade','Enunciado'], rows:[
 ['Linearidade','$ax_1(t)+bx_2(t)\\leftrightarrow aX_1(j\\omega)+bX_2(j\\omega)$'],
 ['Deslocamento no tempo','$x(t-t_0)\\leftrightarrow e^{-j\\omega t_0}X(j\\omega)$'],
 ['Deslocamento na frequência','$e^{j\\omega_0t}x(t)\\leftrightarrow X(j(\\omega-\\omega_0))$'],
 ['Conjugação','$x^{*}(t)\\leftrightarrow X^{*}(-j\\omega)$'],
 ['Reflexão no tempo','$x(-t)\\leftrightarrow X(-j\\omega)$'],
 ['Mudança de escala no tempo e na frequência','$x(at)\\leftrightarrow\\frac{1}{|a|}X(j\\omega/a)$'],
 ['Convolução','$x(t)*h(t)\\leftrightarrow X(j\\omega)H(j\\omega)$'],
 ['Multiplicação','$x(t)y(t)\\leftrightarrow\\frac{1}{2\\pi}X(j\\omega)*Y(j\\omega)$'],
 ['Diferenciação no tempo','$\\d^{n}x/\\d t^{n}\\leftrightarrow(j\\omega)^{n}X(j\\omega)$'],
 ['Integração','$\\int_{-\\infty}^{t}x(\\tau)\\d\\tau\\leftrightarrow\\frac{1}{j\\omega}X(j\\omega)+\\pi X(0)\\delta(\\omega)$'],
 ['Diferenciação na frequência','$t\\,x(t)\\leftrightarrow j\\,\\d X(j\\omega)/\\d\\omega$'],
 ['Dualidade','$X(t)\\leftrightarrow2\\pi x(-\\omega)$'],
 ['Sinal real','$X(-j\\omega)=X^{*}(j\\omega)$; $|X|$ par, $\\angle X$ ímpar'],
 ['Real e par','$X(j\\omega)$ real e par'],
 ['Real e ímpar','$X(j\\omega)$ puramente imaginária e ímpar'],
 ['Partes par e ímpar','$\\Ev\\{x\\}\\leftrightarrow\\operatorname{Re}\\{X\\}$, $\\Od\\{x\\}\\leftrightarrow j\\operatorname{Im}\\{X\\}$'],
 ['Parseval','$\\int_{-\\infty}^{\\infty}|x(t)|^{2}\\d t=\\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty}|X(j\\omega)|^{2}\\d\\omega$']
]},
{t:'table', cap:'Pares de transformadas de Fourier de tempo contínuo.', head:['Sinal','Transformada'], rows:[
 ['$\\delta(t)$','$1$'],
 ['$\\delta(t-t_0)$','$e^{-j\\omega t_0}$'],
 ['$u(t)$','$\\frac{1}{j\\omega}+\\pi\\delta(\\omega)$'],
 ['$e^{-at}u(t)$, $a>0$','$\\frac{1}{a+j\\omega}$'],
 ['$te^{-at}u(t)$, $a>0$','$\\frac{1}{(a+j\\omega)^{2}}$'],
 ['$\\frac{t^{n-1}}{(n-1)!}e^{-at}u(t)$, $a>0$','$\\frac{1}{(a+j\\omega)^{n}}$'],
 ['$e^{-a|t|}$, $a>0$','$\\frac{2a}{a^{2}+\\omega^{2}}$'],
 ['$1$ em $|t|<T_1$, $0$ fora','$\\frac{2\\sin(\\omega T_1)}{\\omega}=2T_1\\operatorname{sinc}(\\omega T_1)$'],
 ['$\\frac{\\sin(Wt)}{\\pi t}=\\frac{W}{\\pi}\\operatorname{sinc}(Wt)$','$1$ em $|\\omega|<W$, $0$ fora'],
 ['$1$','$2\\pi\\delta(\\omega)$'],
 ['$e^{j\\omega_0t}$','$2\\pi\\delta(\\omega-\\omega_0)$'],
 ['$\\cos\\omega_0t$','$\\pi\\delta(\\omega-\\omega_0)+\\pi\\delta(\\omega+\\omega_0)$'],
 ['$\\sin\\omega_0t$','$\\frac{\\pi}{j}\\delta(\\omega-\\omega_0)-\\frac{\\pi}{j}\\delta(\\omega+\\omega_0)$'],
 ['$\\sum_k a_ke^{jk\\omega_0t}$','$\\sum_k2\\pi a_k\\delta(\\omega-k\\omega_0)$'],
 ['Onda quadrada: $1$ em $|t|<T_1$, $0$ em $T_1<|t|\\le T/2$','$\\sum_k\\frac{2\\sin(k\\omega_0T_1)}{k}\\delta(\\omega-k\\omega_0)$'],
 ['$\\sum_k\\delta(t-kT)$','$\\frac{2\\pi}{T}\\sum_k\\delta(\\omega-\\frac{2\\pi k}{T})$']
]},
{t:'p', text:'Esta tabela usa a definição não normalizada $\\operatorname{sinc}(\\theta)=\\sin\\theta/\\theta$. A convenção normalizada divide o argumento por $\\pi$. Converta o argumento ao passar de uma convenção para a outra; caso contrário, o resultado perde um fator de $\\pi$. Os pares exponenciais exigem $a>0$.'},

{t:'h2', num:'A.9', text:'Transformada de Fourier de tempo discreto'},
{t:'table', cap:'Propriedades da transformada de Fourier de tempo discreto.', head:['Propriedade','Enunciado'], rows:[
 ['Linearidade','$ax_1[n]+bx_2[n]\\leftrightarrow aX_1(e^{j\\omega})+bX_2(e^{j\\omega})$'],
 ['Deslocamento no tempo','$x[n-n_0]\\leftrightarrow e^{-j\\omega n_0}X(e^{j\\omega})$'],
 ['Deslocamento na frequência','$e^{j\\omega_0n}x[n]\\leftrightarrow X(e^{j(\\omega-\\omega_0)})$'],
 ['Conjugação','$x^{*}[n]\\leftrightarrow X^{*}(e^{-j\\omega})$'],
 ['Reflexão no tempo','$x[-n]\\leftrightarrow X(e^{-j\\omega})$'],
 ['Expansão no tempo','$x_{(k)}[n]\\leftrightarrow X(e^{jk\\omega})$'],
 ['Convolução','$x[n]*h[n]\\leftrightarrow X(e^{j\\omega})H(e^{j\\omega})$'],
 ['Multiplicação','$x[n]y[n]\\leftrightarrow\\frac{1}{2\\pi}\\int_{2\\pi}X(e^{j\\theta})Y(e^{j(\\omega-\\theta)})\\d\\theta$'],
 ['Diferença no tempo','$x[n]-x[n-1]\\leftrightarrow(1-e^{-j\\omega})X(e^{j\\omega})$'],
 ['Acumulação','$\\sum_{m=-\\infty}^{n}x[m]\\leftrightarrow\\frac{X(e^{j\\omega})}{1-e^{-j\\omega}}+\\pi X(e^{j0})\\sum_k\\delta(\\omega-2\\pi k)$'],
 ['Diferenciação na frequência','$n\\,x[n]\\leftrightarrow j\\,\\d X(e^{j\\omega})/\\d\\omega$'],
 ['Sequência real','$X(e^{-j\\omega})=X^{*}(e^{j\\omega})$; $|X|$ par, $\\angle X$ ímpar'],
 ['Real e par','$X(e^{j\\omega})$ real e par'],
 ['Real e ímpar','$X(e^{j\\omega})$ puramente imaginária e ímpar'],
 ['Partes par e ímpar','$\\Ev\\{x\\}\\leftrightarrow\\operatorname{Re}\\{X\\}$, $\\Od\\{x\\}\\leftrightarrow j\\operatorname{Im}\\{X\\}$'],
 ['Parseval','$\\sum_n|x[n]|^{2}=\\frac{1}{2\\pi}\\int_{2\\pi}|X(e^{j\\omega})|^{2}\\d\\omega$']
]},
{t:'table', cap:'Pares de transformadas de Fourier de tempo discreto.', head:['Sequência','Transformada'], rows:[
 ['$\\delta[n]$','$1$'],
 ['$\\delta[n-n_0]$','$e^{-j\\omega n_0}$'],
 ['$u[n]$','$\\frac{1}{1-e^{-j\\omega}}+\\pi\\sum_k\\delta(\\omega-2\\pi k)$'],
 ['$a^{n}u[n]$, $|a|<1$','$\\frac{1}{1-ae^{-j\\omega}}$'],
 ['$(n+1)a^{n}u[n]$, $|a|<1$','$\\frac{1}{(1-ae^{-j\\omega})^{2}}$'],
 ['$\\frac{(n+r-1)!}{n!(r-1)!}a^{n}u[n]$, $|a|<1$','$\\frac{1}{(1-ae^{-j\\omega})^{r}}$'],
 ['$a^{|n|}$, $|a|<1$','$\\frac{1-a^{2}}{1-2a\\cos\\omega+a^{2}}$'],
 ['$1$ em $|n|\\le N_1$, $0$ fora','$\\frac{\\sin(\\omega(N_1+\\frac12))}{\\sin(\\omega/2)}$'],
 ['$\\frac{\\sin(Wn)}{\\pi n}$, $0<W<\\pi$','$1$ em $|\\omega|\\le W$, $0$ em $W<|\\omega|\\le\\pi$'],
 ['$1$','$2\\pi\\sum_k\\delta(\\omega-2\\pi k)$'],
 ['$e^{j\\omega_0n}$','$2\\pi\\sum_k\\delta(\\omega-\\omega_0-2\\pi k)$'],
 ['$\\cos\\omega_0n$','$\\pi\\sum_k[\\delta(\\omega-\\omega_0-2\\pi k)+\\delta(\\omega+\\omega_0-2\\pi k)]$'],
 ['$\\sin\\omega_0n$','$\\frac{\\pi}{j}\\sum_k[\\delta(\\omega-\\omega_0-2\\pi k)-\\delta(\\omega+\\omega_0-2\\pi k)]$'],
 ['$\\sum_{k=\\langle N\\rangle}a_ke^{jk(2\\pi/N)n}$','$2\\pi\\sum_k a_k\\delta(\\omega-\\frac{2\\pi k}{N})$'],
 ['$\\sum_k\\delta[n-kN]$','$\\frac{2\\pi}{N}\\sum_k\\delta(\\omega-\\frac{2\\pi k}{N})$']
]},
{t:'p', text:'Toda transformada desta seção é periódica em $\\omega$ com período $2\\pi$ porque o índice de tempo é discreto. Uma sequência periódica tem coeficientes espectrais discretos, enquanto uma sequência aperiódica tem um espectro contínuo. Em cada caso, o caráter discreto em um domínio produz periodicidade no outro.'},

{t:'h2', num:'A.10', text:'Símbolos'},
{t:'table', cap:'Símbolos e seus significados.', head:['Símbolo','Significado'], rows:[
 ['$x(t)$, $x[n]$','sinal de entrada, tempo contínuo e tempo discreto'],
 ['$y(t)$, $y[n]$','sinal de saída'],
 ['$h(t)$, $h[n]$','resposta ao impulso de um sistema linear invariante no tempo'],
 ['$\\delta(t)$, $\\delta[n]$','impulso unitário'],
 ['$u(t)$, $u[n]$','degrau unitário'],
 ['$E_\\infty$, $P_\\infty$','energia total e potência média em todo o tempo'],
 ['$T_0$, $N_0$','período fundamental'],
 ['$\\omega_0$','frequência angular fundamental, rad/s ou rad/amostra'],
 ['$*$','convolução'],
 ['$j$','unidade imaginária, $j^{2}=-1$']
]}
];
})();
