/* ==========================================================================
   Code for Module 6: programs in MATLAB and Python
   One entry a program, keyed by a short name. Each program works a sequence
   or system from the section and prints the number the section computes,
   with the same wording in both languages, so `out` is one text for both.
   MATLAB uses no toolbox; Python uses NumPy and Matplotlib only.
   `title`, `what` and `try` are student text and go through md(); the code
   is plain text. Each section closes with a code page (`CODE_BANKS_M6`)
   that pages through its programs.
   verify/code_check.py runs every entry in both languages and compares
   what it prints with `out`.
   ========================================================================== */
const CODE_BANKS_M6 = {
  /* <m6-s1-bank> */
  'm6-code-transform': ['dtr-samples', 'dtr-analysis', 'dtr-riemann', 'dtr-period', 'dtr-dft'],
  /* </m6-s1-bank> */

  /* <m6-s2-bank> */
  'm6-code-pairs':     ['dpr-shift',  'dpr-anun',    'dpr-rect',    'dpr-lpf'],
  /* </m6-s2-bank> */

  /* <m6-s3-bank> */
  'm6-code-periodic': ['dpe-cexp', 'dpe-sq', 'dpe-imp', 'dpe-cos'],
  /* </m6-s3-bank> */

  /* <m6-s4-bank> */
  'm6-code-props':     ['dpp-shift', 'dpp-expand', 'dpp-diff', 'dpp-parseval'],
  /* </m6-s4-bank> */

    /* <m6-s5-bank> */
  'm6-code-conv':      ['dcv-exp',    'dcv-lpf',     'dcv-mult',    'dcv-mod'],
  /* </m6-s5-bank> */

  /* <m6-s6-bank> */
  'm6-code-diffeq':    ['dde-h',      'dde-partial', 'dde-pair',    'dde-output'],
  /* </m6-s6-bank> */
};

const CODE_M6 = {

/* <m6-s1-code> */
'dtr-samples': {
  title:'Os coeficientes escalonados são amostras da TFTD',
  what:'Calcula $N\\,a_1$ para o pulso igual a $1$ em $|n|\\le2$, repetido com período $N=9$ e $N=20$, e compara com $X(e^{j\\omega_0})$ em $\\omega_0=2\\pi/N$.',
  try:'Mude $N$ para $40$. Preveja se $Na_1$ se aproxima de $X(e^{j0})=5$ ou se afasta dele.',
  out:'N=9:  N*a1 = 2.8794   X(e^{jw0}) = 2.8794\nN=20:  N*a1 = 4.5201   X(e^{jw0}) = 4.5201',
  m:`% pulso x[n] = 1 em |n| <= N1, N1 = 2: N*a_1 para N = 9 e N = 20
N1 = 2;
n  = -N1:N1;                          % um período contém o pulso inteiro
x  = ones(1, 2*N1+1);
for N = [9 20]
    w0  = 2*pi/N;
    Na1 = sum(x .* exp(-1j*w0*n));    % N*a_1, sem dividir por N
    X   = sin(w0*(N1+0.5))/sin(w0/2); % X(e^{jw}) em w = w0
    fprintf('N=%d:  N*a1 = %.4f   X(e^{jw0}) = %.4f\\n', N, real(Na1), X)
end

w = linspace(-2*pi, 2*pi, 801);
X = zeros(1, 801);
for m = n
    X = X + exp(-1j*w*m);             % a soma de análise, termo a termo
end
plot(w/pi, real(X), 'LineWidth', 1.5), grid on
xlabel('frequência (rad/amostra)'), ylabel('X(e^{jw})')
xticks(-2:1:2); xticklabels({'-2\\pi','-\\pi','0','\\pi','2\\pi'})`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# pulso x[n] = 1 em |n| <= N1, N1 = 2: N*a_1 para N = 9 e N = 20
N1 = 2
n = np.arange(-N1, N1+1)              # um período contém o pulso inteiro
x = np.ones(2*N1+1)
for N in [9, 20]:
    w0 = 2*np.pi/N
    Na1 = np.sum(x * np.exp(-1j*w0*n))      # N*a_1, sem dividir por N
    X = np.sin(w0*(N1+0.5))/np.sin(w0/2)    # X(e^{jw}) em w = w0
    print(f'N={N}:  N*a1 = {Na1.real:.4f}   X(e^{{jw0}}) = {X:.4f}')

w = np.linspace(-2*np.pi, 2*np.pi, 801)
X = sum(np.exp(-1j*w*m) for m in n)   # a soma de análise, termo a termo
plt.plot(w/np.pi, X.real, linewidth=1.5)
plt.xlabel(r'$\\omega$'); plt.ylabel(r'$X(e^{j\\omega})$')
plt.xticks(np.arange(-2, 3), [r'$-2\\pi$', r'$-\\pi$', '0', r'$\\pi$', r'$2\\pi$'])
plt.grid(True)
plt.show()`},

'dtr-analysis': {
  title:'A soma de análise, calculada numericamente',
  what:'Avalia $X(e^{j\\omega})=\\sum_{n=0}^{\\infty}(0.5)^{n}e^{-j\\omega n}$ em $\\omega=\\pi/3$ por uma soma finita longa e compara com a forma fechada $1/(1-0.5e^{-j\\omega})$.',
  try:'Mude $\\omega$ para $\\pi$. Preveja a parte imaginária antes de executar.',
  out:'numérico = 1.0000 - 0.5774j\nfórmula  = 1.0000 - 0.5774j',
  m:`% X(e^{jw}) = sum_n (0.5)^n exp(-j w n), x[n] = (0.5)^n u[n], w = pi/3
w = pi/3;
n = 0:59;                        % (0.5)^60 é menor que 1e-18
x = 0.5.^n;

Xnum = sum(x .* exp(-1j*w*n));
Xfor = 1/(1 - 0.5*exp(-1j*w));
fprintf('numérico = %.4f - %.4fj\\n', real(Xnum), abs(imag(Xnum)))
fprintf('fórmula  = %.4f - %.4fj\\n', real(Xfor), abs(imag(Xfor)))

wv = linspace(-2*pi, 2*pi, 801);
plot(wv/pi, abs(1./(1 - 0.5*exp(-1j*wv))), 'LineWidth', 1.5), grid on
xlabel('frequência (rad/amostra)'), ylabel('|X(e^{jw})|')
xticks(-2:1:2); xticklabels({'-2\\pi','-\\pi','0','\\pi','2\\pi'})`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# X(e^{jw}) = sum_n (0.5)^n exp(-j w n), x[n] = (0.5)^n u[n], w = pi/3
w = np.pi/3
n = np.arange(60)                # (0.5)^60 é menor que 1e-18
x = 0.5**n

Xnum = np.sum(x * np.exp(-1j*w*n))
Xfor = 1/(1 - 0.5*np.exp(-1j*w))
print(f'numérico = {Xnum.real:.4f} - {abs(Xnum.imag):.4f}j')
print(f'fórmula  = {Xfor.real:.4f} - {abs(Xfor.imag):.4f}j')

wv = np.linspace(-2*np.pi, 2*np.pi, 801)
plt.plot(wv/np.pi, np.abs(1/(1 - 0.5*np.exp(-1j*wv))), linewidth=1.5)
plt.xlabel(r'$\\omega$'); plt.ylabel(r'$|X(e^{j\\omega})|$')
plt.xticks(np.arange(-2, 3), [r'$-2\\pi$', r'$-\\pi$', '0', r'$\\pi$', r'$2\\pi$'])
plt.grid(True)
plt.show()`},

'dtr-riemann': {
  title:'Reconstruindo uma amostra a partir da soma de síntese',
  what:'Soma $\\frac{1}{2\\pi}\\sum_{k=0}^{N-1}X(e^{jk\\omega_0})e^{jk\\omega_0n}\\,\\omega_0$ para $x[n]=(0.5)^{n}u[n]$ em $n=2$. A soma se aproxima de $x[2]=0.25$ à medida que $N$ cresce.',
  try:'Mude $n$ para $-1$, onde $x[n]=0$. Preveja se a soma em $N=8$ é exatamente zero.',
  out:'N=8: soma = 0.2510\nN=64: soma = 0.2500',
  m:`% x[n] = (0.5)^n u[n], x[2] = 0.25: a soma em um período de N faixas
n = 2;
for N = [8 64]
    w0 = 2*pi/N;
    k  = 0:N-1;                          % N faixas cobrem um período
    Xk = 1 ./ (1 - 0.5*exp(-1j*k*w0));   % X(e^{jw}) em w = k*w0
    s  = sum(Xk .* exp(1j*k*w0*n)) * w0 / (2*pi);
    fprintf('N=%d: soma = %.4f\\n', N, real(s))
end

N = 16; w0 = 2*pi/N; k = 0:N-1;
Xk = 1 ./ (1 - 0.5*exp(-1j*k*w0));
stem(k*w0/pi, abs(Xk), 'filled'), grid on
xlabel('frequência (rad/amostra)'), ylabel('|X(e^{jkw0})|')
xticks(0:0.5:1.5); xticklabels({'0','\\pi/2','\\pi','3\\pi/2'})`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x[n] = (0.5)^n u[n], x[2] = 0.25: a soma em um período de N faixas
n = 2
for N in [8, 64]:
    w0 = 2*np.pi/N
    k = np.arange(N)                          # N faixas cobrem um período
    Xk = 1/(1 - 0.5*np.exp(-1j*k*w0))         # X(e^{jw}) em w = k*w0
    s = np.sum(Xk * np.exp(1j*k*w0*n)) * w0 / (2*np.pi)
    print(f'N={N}: soma = {s.real:.4f}')

N = 16; w0 = 2*np.pi/N; k = np.arange(N)
Xk = 1/(1 - 0.5*np.exp(-1j*k*w0))
plt.stem(k*w0/np.pi, np.abs(Xk))
plt.xlabel(r'$\\omega$'); plt.ylabel(r'$|X(e^{jk\\omega_0})|$')
plt.xticks(np.arange(0, 1.6, 0.5), ['0', r'$\\pi/2$', r'$\\pi$', r'$3\\pi/2$'])
plt.grid(True)
plt.show()`},

'dtr-period': {
  title:'A transformada se repete a cada 2π',
  what:'Avalia a soma de análise do pulso igual a $1$ em $|n|\\le2$ em $\\omega=0.9$ e em $\\omega=0.9+2\\pi$, e traça três períodos de $X(e^{j\\omega})$.',
  try:'Some $4\\pi$ em vez de $2\\pi$. Preveja o segundo valor antes de executar.',
  out:'em w = 0.9:       X = 1.7888\nem w = 0.9 + 2pi: X = 1.7888',
  m:`% pulso x[n] = 1 em |n| <= 2: X(e^{jw}) em w e em w + 2*pi
n = -2:2;
x = ones(1, 5);
w = 0.9;
X1 = sum(x .* exp(-1j*w*n));
X2 = sum(x .* exp(-1j*(w + 2*pi)*n));   % exp(-j*2*pi*n) = 1 para n inteiro
fprintf('em w = 0.9:       X = %.4f\\n', real(X1))
fprintf('em w = 0.9 + 2pi: X = %.4f\\n', real(X2))

wv = linspace(-3*pi, 3*pi, 1201);
X = zeros(1, 1201);
for m = n
    X = X + exp(-1j*wv*m);
end
plot(wv/pi, real(X), 'LineWidth', 1.5), grid on
xlabel('frequência (rad/amostra)'), ylabel('X(e^{jw})')
xticks(-3:1:3); xticklabels({'-3\\pi','-2\\pi','-\\pi','0','\\pi','2\\pi','3\\pi'})`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# pulso x[n] = 1 em |n| <= 2: X(e^{jw}) em w e em w + 2*pi
n = np.arange(-2, 3)
x = np.ones(5)
w = 0.9
X1 = np.sum(x * np.exp(-1j*w*n))
X2 = np.sum(x * np.exp(-1j*(w + 2*np.pi)*n))   # exp(-j*2*pi*n) = 1 para n inteiro
print(f'em w = 0.9:       X = {X1.real:.4f}')
print(f'em w = 0.9 + 2pi: X = {X2.real:.4f}')

wv = np.linspace(-3*np.pi, 3*np.pi, 1201)
X = sum(np.exp(-1j*wv*m) for m in n)
plt.plot(wv/np.pi, X.real, linewidth=1.5)
plt.xlabel(r'$\\omega$'); plt.ylabel(r'$X(e^{j\\omega})$')
plt.xticks(np.arange(-3, 4), [r'$-3\\pi$', r'$-2\\pi$', r'$-\\pi$', '0', r'$\\pi$', r'$2\\pi$', r'$3\\pi$'])
plt.grid(True)
plt.show()`},
'dtr-dft': {
  title:'A DFT é a TFTD amostrada',
  what:'Calcula a DFT de quatro uns, $x[n]=1$ para $0\\le n\\le3$, com fft em $N=4$ e, completada com zeros, em $N=8$. Compara cada valor com a soma da TFTD em $\\omega_k=2\\pi k/N$ e imprime a maior diferença.',
  try:'Mude $N=8$ para $N=16$. Preveja quantos dos dezesseis valores são zero antes de executar.',
  out:'N=4: |X[k]| = 4.0 0.0 0.0 0.0\n     maior diferença = 0.0000\nN=8: |X[k]| = 4.0 2.6 0.0 1.1 0.0 1.1 0.0 2.6\n     maior diferença = 0.0000',
  m:`% x[n] = 1 em 0 <= n <= 3, completado com zeros até N pontos
x = ones(1, 4);
n = 0:3;
for N = [4 8]
    Xk = fft(x, N);                        % a DFT: fft completa x até N pontos
    wk = 2*pi*(0:N-1)/N;                   % omega_k = 2*pi*k/N
    Xw = sum(x(:) .* exp(-1j*n(:)*wk));    % a TFTD em omega_k
    fprintf('N=%d: |X[k]| =%s\\n', N, sprintf(' %.1f', abs(Xk)))
    fprintf('     maior diferença = %.4f\\n', max(abs(Xk - Xw)))
end

w = linspace(0, 2*pi, 801);
X = sum(exp(-1j*n(:)*w));                  % a TFTD dos quatro uns
plot(w/pi, abs(X), 'LineWidth', 1.5), hold on, grid on
stem((0:31)/16, abs(fft(x, 32)), 'filled')   % N = 32
xlabel('frequência (rad/amostra)'), ylabel('|X(e^{jw})|')
xticks(0:0.5:2); xticklabels({'0','\\pi/2','\\pi','3\\pi/2','2\\pi'})`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x[n] = 1 em 0 <= n <= 3, completado com zeros até N pontos
x = np.ones(4)
for N in [4, 8]:
    Xk = np.fft.fft(x, N)                 # a DFT: fft completa x até N pontos
    wk = 2*np.pi*np.arange(N)/N           # omega_k = 2*pi*k/N
    Xw = sum(x[n]*np.exp(-1j*wk*n) for n in range(4))   # a TFTD em omega_k
    print(f'N={N}: |X[k]| =' + ''.join(f' {v:.1f}' for v in np.abs(Xk)))
    print(f'     maior diferença = {np.max(np.abs(Xk - Xw)):.4f}')

w = np.linspace(0, 2*np.pi, 801)
X = sum(np.exp(-1j*w*n) for n in range(4))   # a TFTD dos quatro uns
plt.plot(w/np.pi, np.abs(X), linewidth=1.5)
plt.stem(np.arange(32)/16, np.abs(np.fft.fft(x, 32)))   # N = 32
plt.xlabel(r'$\\omega$'); plt.ylabel(r'$|X(e^{j\\omega})|$')
plt.xticks(np.arange(0, 2.1, 0.5), ['0', r'$\\pi/2$', r'$\\pi$', r'$3\\pi/2$', r'$2\\pi$'])
plt.grid(True)
plt.show()`},
/* </m6-s1-code> */

/* <m6-s2-code> */
'dpr-shift': {
  title:'A amostra unitária deslocada',
  what:'Avalia a soma de análise de $x[n]=\\delta[n-3]$ em $\\omega=1$ e compara seu ângulo com $-n_0\\omega$. Em seguida, traça a fase, reduzida ao intervalo $(-\\pi,\\pi]$, em três períodos.',
  try:'Mude $\\omega$ para $1.5$. Preveja o ângulo impresso: $-4.5$ rad está fora de $(-\\pi,\\pi]$, então some $2\\pi$.',
  out:'|X| = 1.0000   ângulo de X = -3.0000 rad\n-n0*w = -3.0000 rad',
  m:`% x[n] = delta[n - n0], n0 = 3: a soma de análise em w = 1
n0 = 3;  w = 1;
n  = -10:10;
x  = double(n == n0);
X  = sum(x .* exp(-1j*w*n));
fprintf('|X| = %.4f   ângulo de X = %.4f rad\\n', abs(X), angle(X))
fprintf('-n0*w = %.4f rad\\n', -n0*w)

% a fase em três períodos: um dente de serra de período 2*pi/n0
wv = linspace(-3*pi, 3*pi, 3000);
plot(wv/pi, angle(exp(-1j*wv*n0)), 'LineWidth', 1.5), grid on
xlabel('frequência (rad/amostra)'), ylabel('ângulo de X (rad)')
xticks(-3:1:3); xticklabels({'-3\\pi','-2\\pi','-\\pi','0','\\pi','2\\pi','3\\pi'})`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x[n] = delta[n - n0], n0 = 3: a soma de análise em w = 1
n0, w = 3, 1
n = np.arange(-10, 11)
x = (n == n0).astype(float)
X = np.sum(x * np.exp(-1j*w*n))
print(f'|X| = {abs(X):.4f}   ângulo de X = {np.angle(X):.4f} rad')
print(f'-n0*w = {-n0*w:.4f} rad')

# a fase em três períodos: um dente de serra de período 2*pi/n0
wv = np.linspace(-3*np.pi, 3*np.pi, 3000)
plt.plot(wv/np.pi, np.angle(np.exp(-1j*wv*n0)), linewidth=1.5)
plt.xlabel(r'$\\omega$'); plt.ylabel(r'$\\angle X(e^{j\\omega})$')
plt.xticks(np.arange(-3, 4), [r'$-3\\pi$', r'$-2\\pi$', r'$-\\pi$', '0', r'$\\pi$', r'$2\\pi$', r'$3\\pi$'])
plt.grid(True)
plt.show()`},

'dpr-anun': {
  title:'A exponencial unilateral e seus extremos',
  what:'Soma $a^{n}e^{-j\\omega n}$ para $a=0.5$ e $n=0,\\dots,60$ em um período. Imprime o maior e o menor $|X|$ e o maior $|\\angle X|$ ao lado de $1/(1-a)$, $1/(1+a)$ e $\\arcsin a$.',
  try:'Mude $a$ para $-0.5$. Preveja quais números impressos mudam: os extremos se deslocam em $\\omega$, mas os valores dependem só de $|a|$.',
  out:'maior |X| = 2.0000   1/(1-a) = 2.0000\nmenor |X| = 0.6667   1/(1+a) = 0.6667\nmaior |ângulo de X| = 0.5236   arcsin(a) = 0.5236',
  m:`% x[n] = a^n u[n], a = 0.5: a soma até n = 60 (a^60 < 1e-18)
a = 0.5;
n = 0:60;
w = linspace(-pi, pi, 2001);
X = sum((a.^n) .* exp(-1j*w(:)*n), 2);

fprintf('maior |X| = %.4f   1/(1-a) = %.4f\\n', max(abs(X)), 1/(1-a))
fprintf('menor |X| = %.4f   1/(1+a) = %.4f\\n', min(abs(X)), 1/(1+a))
fprintf('maior |ângulo de X| = %.4f   arcsin(a) = %.4f\\n', max(abs(angle(X))), asin(a))

plot(w/pi, abs(X), 'LineWidth', 1.5), grid on
xlabel('frequência (rad/amostra)'), ylabel('|X|')
xticks(-1:0.5:1); xticklabels({'-\\pi','-\\pi/2','0','\\pi/2','\\pi'})`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x[n] = a^n u[n], a = 0.5: a soma até n = 60 (a^60 < 1e-18)
a = 0.5
n = np.arange(0, 61)
w = np.linspace(-np.pi, np.pi, 2001)
X = np.sum(a**n * np.exp(-1j*np.outer(w, n)), axis=1)

print(f'maior |X| = {np.max(abs(X)):.4f}   1/(1-a) = {1/(1-a):.4f}')
print(f'menor |X| = {np.min(abs(X)):.4f}   1/(1+a) = {1/(1+a):.4f}')
print(f'maior |ângulo de X| = {np.max(abs(np.angle(X))):.4f}   arcsin(a) = {np.arcsin(a):.4f}')

plt.plot(w/np.pi, abs(X), linewidth=1.5)
plt.xlabel(r'$\\omega$'); plt.ylabel(r'$|X(e^{j\\omega})|$')
plt.xticks(np.arange(-1, 1.1, 0.5), [r'$-\\pi$', r'$-\\pi/2$', '0', r'$\\pi/2$', r'$\\pi$'])
plt.grid(True)
plt.show()`},

'dpr-rect': {
  title:'A sequência retangular e o núcleo de Dirichlet',
  what:'Para $N_1=2$, compara a soma de $e^{-j\\omega n}$ em $|n|\\le N_1$ com $\\sin(\\omega(N_1+\\frac12))/\\sin(\\omega/2)$ em $\\omega=1$. Imprime o valor $2N_1+1$ em $\\omega=0$ e o menor valor em um período.',
  try:'Mude $N_1$ para $4$. Preveja o valor em $\\omega=0$ antes de executar.',
  out:'soma em w=1: 1.2483   núcleo: 1.2483\nX em w=0: 5\nmenor valor = -1.2500',
  m:`% x[n] = 1 em |n| <= N1, N1 = 2: a soma comparada com o núcleo de Dirichlet
N1 = 2;
n  = -N1:N1;
w  = 1;
Xsum = sum(exp(-1j*w*n));
Xker = sin(w*(N1 + 0.5)) / sin(w/2);
fprintf('soma em w=1: %.4f   núcleo: %.4f\\n', real(Xsum), Xker)
fprintf('X em w=0: %d\\n', length(n))

% a soma em um período não tem 0/0 em w = 0
wv = linspace(-pi, pi, 20001);
Xv = real(sum(exp(-1j*wv(:)*n), 2));
fprintf('menor valor = %.4f\\n', min(Xv))

plot(wv/pi, Xv, 'LineWidth', 1.5), grid on
xlabel('frequência (rad/amostra)'), ylabel('X')
xticks(-1:0.5:1); xticklabels({'-\\pi','-\\pi/2','0','\\pi/2','\\pi'})`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x[n] = 1 em |n| <= N1, N1 = 2: a soma comparada com o núcleo de Dirichlet
N1 = 2
n = np.arange(-N1, N1 + 1)
w = 1
Xsum = np.sum(np.exp(-1j*w*n))
Xker = np.sin(w*(N1 + 0.5)) / np.sin(w/2)
print(f'soma em w=1: {Xsum.real:.4f}   núcleo: {Xker:.4f}')
print(f'X em w=0: {len(n)}')

# a soma em um período não tem 0/0 em w = 0
wv = np.linspace(-np.pi, np.pi, 20001)
Xv = np.sum(np.exp(-1j*np.outer(wv, n)), axis=1).real
print(f'menor valor = {np.min(Xv):.4f}')

plt.plot(wv/np.pi, Xv, linewidth=1.5)
plt.xlabel(r'$\\omega$'); plt.ylabel(r'$X(e^{j\\omega})$')
plt.xticks(np.arange(-1, 1.1, 0.5), [r'$-\\pi$', r'$-\\pi/2$', '0', r'$\\pi/2$', r'$\\pi$']); plt.grid(True)
plt.show()`},

'dpr-lpf': {
  title:'Invertendo a banda passa-baixas ideal',
  what:'Para $W=\\pi/4$, avalia numericamente a integral de síntese $\\frac{1}{2\\pi}\\int_{-W}^{W}e^{j\\omega n}\\,\\d\\omega$ para $n=0,\\dots,3$ e compara com $\\sin(Wn)/(\\pi n)$ e $x[0]=W/\\pi$.',
  try:'Mude $W$ para $\\pi/2$. Preveja $x[2]$ antes de executar: $\\sin(\\pi)=0$.',
  out:'n=0: integral = 0.2500   fórmula = 0.2500\nn=1: integral = 0.2251   fórmula = 0.2251\nn=2: integral = 0.1592   fórmula = 0.1592\nn=3: integral = 0.0750   fórmula = 0.0750',
  m:`% banda passa-baixas ideal, W = pi/4: a integral de síntese comparada com sin(Wn)/(pi n)
W  = pi/4;
N  = 20000;
dw = 2*W/N;
w  = -W + dw*((0:N-1) + 0.5);          % pontos médios ao longo da banda
for n = 0:3
    xnum = real(sum(exp(1j*w*n))) * dw / (2*pi);
    if n == 0, xf = W/pi; else, xf = sin(W*n)/(pi*n); end
    fprintf('n=%d: integral = %.4f   fórmula = %.4f\\n', n, xnum, xf)
end

k  = -16:16;
xk = sin(W*k) ./ (pi*k);  xk(k == 0) = W/pi;
stem(k, xk, 'filled'), grid on
xlabel('n'), ylabel('x[n]')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# banda passa-baixas ideal, W = pi/4: a integral de síntese comparada com sin(Wn)/(pi n)
W = np.pi/4
N = 20000
dw = 2*W/N
w = -W + dw*(np.arange(N) + 0.5)        # pontos médios ao longo da banda
for n in range(4):
    xnum = np.sum(np.exp(1j*w*n)).real * dw / (2*np.pi)
    xf = W/np.pi if n == 0 else np.sin(W*n)/(np.pi*n)
    print(f'n={n}: integral = {xnum:.4f}   fórmula = {xf:.4f}')

k = np.arange(-16, 17)
xk = np.where(k == 0, W/np.pi, np.sin(W*k)/(np.pi*np.where(k == 0, 1, k)))
plt.stem(k, xk)
plt.xlabel(r'$n$'); plt.ylabel(r'$x[n]$')
plt.grid(True)
plt.show()`},
/* </m6-s2-code> */

/* <m6-s3-code> */
'dpe-cexp': {
  title:'Reduza uma frequência a um período',
  what:'Leva $\\omega_0=9\\pi/4$ para $-\\pi<\\omega\\le\\pi$ e verifica que $e^{j(9\\pi/4)n}$ e $e^{j(\\pi/4)n}$ coincidem em todo inteiro $n$ de $-20$ a $20$.',
  try:'Mude $\\omega_0$ para $7\\pi/4$. Preveja a frequência reduzida antes de executar.',
  out:'frequência reduzida = 0.7854\nmaior diferença = 0.0000',
  m:`% e^{j w0 n} com w0 = 9pi/4: reduz w0 a (-pi, pi]
w0 = 9*pi/4;
r = w0 - 2*pi*round(w0/(2*pi));
if r <= -pi, r = r + 2*pi; end
fprintf('frequência reduzida = %.4f\\n', r)

n = -20:20;
d = max(abs(exp(1j*w0*n) - exp(1j*r*n)));
fprintf('maior diferença = %.4f\\n', d)

stem(n, real(exp(1j*w0*n)), 'filled'), grid on
xlabel('n'), ylabel('Re x[n]')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# e^{j w0 n} com w0 = 9pi/4: reduz w0 a (-pi, pi]
w0 = 9*np.pi/4
r = w0 - 2*np.pi*np.round(w0/(2*np.pi))
if r <= -np.pi: r = r + 2*np.pi
print(f'frequência reduzida = {r:.4f}')

n = np.arange(-20, 21)
d = np.max(np.abs(np.exp(1j*w0*n) - np.exp(1j*r*n)))
print(f'maior diferença = {d:.4f}')

plt.stem(n, np.real(np.exp(1j*w0*n)))
plt.xlabel(r'$n$'); plt.ylabel(r'$\\mathrm{Re}\\{x[n]\\}$')
plt.grid(True)
plt.show()`},

'dpe-sq': {
  title:'Pesos dos impulsos de uma onda quadrada',
  what:'Calcula $a_k$ da onda quadrada com $N=10$, $N_1=2$ pela soma de análise da série e depois imprime os pesos $2\\pi a_k$ em $k=0$, $1$ e $3$.',
  try:'Mude $N$ para $20$. Preveja o peso em $k=0$ antes de executar.',
  out:'2*pi*a_0 = 3.1416\n2*pi*a_1 = 2.0333\n2*pi*a_3 = -0.7766',
  m:`% onda quadrada: 1 em |n| <= N1 em cada período N
N = 10;  N1 = 2;
n = 0:N-1;
x = double(abs(n - N*round(n/N)) <= N1);
a = zeros(1, N);
for k = 0:N-1
    a(k+1) = real(sum(x .* exp(-1j*2*pi*k*n/N))) / N;
end
fprintf('2*pi*a_0 = %.4f\\n', 2*pi*a(1))
fprintf('2*pi*a_1 = %.4f\\n', 2*pi*a(2))
fprintf('2*pi*a_3 = %.4f\\n', 2*pi*a(4))

stem(2*pi*n/N, 2*pi*a, 'filled'), grid on
xlabel('frequência (rad/amostra)'), ylabel('2 pi a_k')
xticks(0:pi/2:1.5*pi); xticklabels({'0','\\pi/2','\\pi','3\\pi/2'})`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# onda quadrada: 1 em |n| <= N1 em cada período N
N, N1 = 10, 2
n = np.arange(N)
x = (np.abs(n - N*np.round(n/N)) <= N1).astype(float)
a = np.array([np.sum(x*np.exp(-1j*2*np.pi*k*n/N)).real/N for k in range(N)])
print(f'2*pi*a_0 = {2*np.pi*a[0]:.4f}')
print(f'2*pi*a_1 = {2*np.pi*a[1]:.4f}')
print(f'2*pi*a_3 = {2*np.pi*a[3]:.4f}')

plt.stem(2*np.pi*n/N, 2*np.pi*a)
plt.xlabel(r'$\\omega$'); plt.ylabel(r'$2\\pi a_k$')
plt.xticks(np.arange(0, 1.6*np.pi, np.pi/2), ['0', r'$\\pi/2$', r'$\\pi$', r'$3\\pi/2$'])
plt.grid(True)
plt.show()`},

'dpe-imp': {
  title:'O trem de amostras unitárias tem pesos iguais',
  what:'Calcula $a_k$ de uma amostra unitária a cada $N=5$ índices. Todo peso vale $2\\pi/N$, e os pesos de um período somam $2\\pi$.',
  try:'Mude $N$ para $10$. Preveja os dois números impressos antes de executar.',
  out:'menor peso = 1.2566\nmaior peso = 1.2566\nsoma em um período = 6.2832',
  m:`% uma amostra unitária a cada N índices
N = 5;
n = 0:N-1;
x = double(mod(n, N) == 0);
w = zeros(1, N);
for k = 0:N-1
    w(k+1) = 2*pi*real(sum(x .* exp(-1j*2*pi*k*n/N))) / N;
end
fprintf('menor peso = %.4f\\n', min(w))
fprintf('maior peso = %.4f\\n', max(w))
fprintf('soma em um período = %.4f\\n', sum(w))

stem(2*pi*n/N, w, 'filled'), grid on
xlabel('frequência (rad/amostra)'), ylabel('2 pi a_k')
xticks(0:pi/2:1.5*pi); xticklabels({'0','\\pi/2','\\pi','3\\pi/2'})`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# uma amostra unitária a cada N índices
N = 5
n = np.arange(N)
x = (n % N == 0).astype(float)
w = np.array([2*np.pi*np.sum(x*np.exp(-1j*2*np.pi*k*n/N)).real/N for k in range(N)])
print(f'menor peso = {w.min():.4f}')
print(f'maior peso = {w.max():.4f}')
print(f'soma em um período = {w.sum():.4f}')

plt.stem(2*np.pi*n/N, w)
plt.xlabel(r'$\\omega$'); plt.ylabel(r'$2\\pi a_k$')
plt.xticks(np.arange(0, 1.6*np.pi, np.pi/2), ['0', r'$\\pi/2$', r'$\\pi$', r'$3\\pi/2$'])
plt.grid(True)
plt.show()`},

'dpe-cos': {
  title:'Dois cossenos e seu período',
  what:'Reduz $5\\pi/3$ e $7\\pi/4$ a $-\\pi<\\omega\\le\\pi$ e depois procura o menor $N$ com $x[n+N]=x[n]$ para $x[n]=2\\cos(5\\pi n/3)+\\cos(7\\pi n/4)$.',
  try:'Mude a segunda frequência para $3\\pi/2$. Preveja o período antes de executar.',
  out:'primeira reduzida = -1.0472\nsegunda reduzida = -0.7854\nperíodo fundamental = 24',
  m:`% x[n] = 2cos(5pi n/3) + cos(7pi n/4)
w = [5*pi/3, 7*pi/4];
r = w - 2*pi*round(w/(2*pi));
fprintf('primeira reduzida = %.4f\\n', r(1))
fprintf('segunda reduzida = %.4f\\n', r(2))

x = @(n) 2*cos(w(1)*n) + cos(w(2)*n);
n = 0:99;
N0 = 1;
while max(abs(x(n + N0) - x(n))) > 1e-9
    N0 = N0 + 1;
end
fprintf('período fundamental = %d\\n', N0)
stem(0:30, x(0:30), 'filled'), grid on
xlabel('n'), ylabel('x[n]')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x[n] = 2cos(5pi n/3) + cos(7pi n/4)
w = np.array([5*np.pi/3, 7*np.pi/4])
r = w - 2*np.pi*np.round(w/(2*np.pi))
print(f'primeira reduzida = {r[0]:.4f}')
print(f'segunda reduzida = {r[1]:.4f}')

x = lambda n: 2*np.cos(w[0]*n) + np.cos(w[1]*n)
n = np.arange(100)
N0 = 1
while np.max(np.abs(x(n + N0) - x(n))) > 1e-9:
    N0 = N0 + 1
print(f'período fundamental = {N0}')
plt.stem(np.arange(31), x(np.arange(31)))
plt.xlabel(r'$n$'); plt.ylabel(r'$x[n]$')
plt.grid(True)
plt.show()`},
/* </m6-s3-code> */

/* <m6-s4-code> */
'dpp-shift': {
  title:'Um atraso muda só a fase',
  what:'Atrasa $(0.5)^{n}u[n]$ de $n_0=2$ e avalia as duas transformadas em $\\omega=0.5$ pela soma de análise. As magnitudes coincidem, e a fase muda de $-\\omega n_0=-1$.',
  try:'Mude o atraso para $n_0=3$. Preveja a mudança de fase antes de executar.',
  out:'diferença de magnitude = 0.0000\nmudança de fase = -1.0000',
  m:`% x[n] = 0.5^n u[n] e seu atraso y[n] = x[n-2], em w = 0.5
n0 = 2;  w = 0.5;
n  = 0:59;
x  = 0.5.^n;
X  = sum(x .* exp(-1j*w*n));
Y  = sum(x .* exp(-1j*w*(n + n0)));   % y[n] = x[n-n0] fica em n + n0
fprintf('diferença de magnitude = %.4f\\n', abs(abs(Y) - abs(X)))
fprintf('mudança de fase = %.4f\\n', angle(Y/X))

stem(n, x, 'filled'), hold on
stem(n + n0, x), hold off, xlim([-1 12]), grid on
xlabel('n'), legend('x[n]', 'x[n-2]')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x[n] = 0.5^n u[n] e seu atraso y[n] = x[n-2], em w = 0.5
n0, w = 2, 0.5
n = np.arange(60)
x = 0.5**n
X = np.sum(x * np.exp(-1j*w*n))
Y = np.sum(x * np.exp(-1j*w*(n + n0)))  # y[n] = x[n-n0] fica em n + n0
print(f'diferença de magnitude = {abs(abs(Y) - abs(X)):.4f}')
print(f'mudança de fase = {np.angle(Y/X):.4f}')

plt.stem(n, x, label=r'$x[n]$')
plt.stem(n + n0, x, linefmt='C1-', markerfmt='C1o', label=r'$x[n-2]$')
plt.xlim(-1, 12); plt.xlabel(r'$n$'); plt.legend()
plt.grid(True)
plt.show()`},

'dpp-expand': {
  title:'A expansão comprime o espectro',
  what:'Expande o pulso de cinco pontos $y[n]=1$ em $0\\le n\\le4$ por $k=2$ e avalia $|Y_{(2)}(e^{j\\omega})|$. O valor é $5$ tanto em $\\omega=0$ quanto em $\\omega=\\pi$, porque o espectro agora se repete a cada $\\pi$.',
  try:'Mude $k$ para $3$. Preveja os três valores impressos antes de executar.',
  out:'|Y2| em w = 0: 5.0000\n|Y2| em w = pi: 5.0000\n|Y2| em w = pi/2: 1.0000',
  m:`% y[n] = 1 em 0 <= n <= 4, expandido por k = 2
k  = 2;
n  = 0:4;
m  = k*n;                               % onde ficam as amostras expandidas
Y2 = @(w) abs(sum(exp(-1j*w*m)));
fprintf('|Y2| em w = 0: %.4f\\n', Y2(0))
fprintf('|Y2| em w = pi: %.4f\\n', Y2(pi))
fprintf('|Y2| em w = pi/2: %.4f\\n', Y2(pi/2))

w  = linspace(-3*pi, 3*pi, 2001);
Yw = zeros(size(w));
for i = 1:numel(w), Yw(i) = Y2(w(i)); end
plot(w/pi, Yw, 'LineWidth', 1.5), grid on
xlabel('frequência (rad/amostra)'), ylabel('|Y_{(2)}|')
xticks(-3:1:3); xticklabels({'-3\\pi','-2\\pi','-\\pi','0','\\pi','2\\pi','3\\pi'})`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# y[n] = 1 em 0 <= n <= 4, expandido por k = 2
k = 2
n = np.arange(5)
m = k*n                                 # onde ficam as amostras expandidas
Y2 = lambda w: abs(np.sum(np.exp(-1j*w*m)))
print(f'|Y2| em w = 0: {Y2(0):.4f}')
print(f'|Y2| em w = pi: {Y2(np.pi):.4f}')
print(f'|Y2| em w = pi/2: {Y2(np.pi/2):.4f}')

w = np.linspace(-3*np.pi, 3*np.pi, 2001)
plt.plot(w/np.pi, [Y2(v) for v in w], linewidth=1.5)
plt.xlabel(r'$\\omega$'); plt.ylabel(r'$|Y_{(2)}(e^{j\\omega})|$')
plt.xticks(np.arange(-3, 4), [r'$-3\\pi$', r'$-2\\pi$', r'$-\\pi$', '0', r'$\\pi$', r'$2\\pi$', r'$3\\pi$'])
plt.grid(True)
plt.show()`},

'dpp-diff': {
  title:'A primeira diferença remove a média',
  what:'Calcula a primeira diferença de $(0.5)^{n}u[n]$ e divide as duas transformadas. A razão é $|1-e^{-j\\omega}|$: $0$ em $\\omega=0$ e $2$ em $\\omega=\\pi$.',
  try:'Troque $0.5$ por $-0.5$. Preveja os dois fatores antes de executar.',
  out:'fator em w = 0: 0.0000\nfator em w = pi: 2.0000',
  m:`% x[n] = 0.5^n u[n] e sua primeira diferença y[n] = x[n] - x[n-1]
n  = 0:60;
x  = 0.5.^n;
y  = x - [0, x(1:end-1)];              % x[n-1] é x deslocado uma posição para a direita
DT = @(s, w) sum(s .* exp(-1j*w*n));   % soma de análise em uma frequência
fprintf('fator em w = 0: %.4f\\n', abs(DT(y, 0)) / abs(DT(x, 0)))
fprintf('fator em w = pi: %.4f\\n', abs(DT(y, pi)) / abs(DT(x, pi)))

stem(n, x, 'filled'), hold on
stem(n, y), hold off, xlim([-1 10]), grid on
xlabel('n'), legend('x[n]', 'x[n]-x[n-1]')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x[n] = 0.5^n u[n] e sua primeira diferença y[n] = x[n] - x[n-1]
n = np.arange(61)
x = 0.5**n
y = x - np.concatenate(([0], x[:-1]))  # x[n-1] é x deslocado uma posição para a direita
DT = lambda s, w: np.sum(s * np.exp(-1j*w*n))   # soma de análise em uma frequência
print(f'fator em w = 0: {abs(DT(y, 0)) / abs(DT(x, 0)):.4f}')
print(f'fator em w = pi: {abs(DT(y, np.pi)) / abs(DT(x, np.pi)):.4f}')

plt.stem(n, x, label=r'$x[n]$')
plt.stem(n, y, linefmt='C1-', markerfmt='C1o', label=r'$x[n]-x[n-1]$')
plt.xlim(-1, 10); plt.xlabel(r'$n$'); plt.legend()
plt.grid(True)
plt.show()`},

'dpp-parseval': {
  title:'Parseval em um período',
  what:'Calcula a energia de $(0.5)^{n}u[n]$ como $\\sum_n|x[n]|^{2}$ e como $\\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi}|X(e^{j\\omega})|^{2}\\,d\\omega$. As duas dão $4/3$.',
  try:'Mude $a$ para $0.8$. Preveja a energia antes de executar.',
  out:'energia pela soma = 1.3333\nenergia pela integral = 1.3333',
  m:`% x[n] = 0.5^n u[n]: energia como soma e em um período de |X|^2
a  = 0.5;
n  = 0:80;
x  = a.^n;
fprintf('energia pela soma = %.4f\\n', sum(abs(x).^2))

N  = 4096;
w  = -pi + 2*pi*(0:N-1)/N;              % um período, igualmente espaçado
X2 = 1 ./ abs(1 - a*exp(-1j*w)).^2;
fprintf('energia pela integral = %.4f\\n', mean(X2))   % média = integral / 2pi

plot(w, X2, 'LineWidth', 1.5), xlim([-pi pi]), grid on
xlabel('frequência (rad/amostra)'), ylabel('|X|^2')
xticks(-pi:pi/2:pi); xticklabels({'-\\pi','-\\pi/2','0','\\pi/2','\\pi'})`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x[n] = 0.5^n u[n]: energia como soma e em um período de |X|^2
a = 0.5
n = np.arange(81)
x = a**n
print(f'energia pela soma = {np.sum(np.abs(x)**2):.4f}')

N = 4096
w = -np.pi + 2*np.pi*np.arange(N)/N     # um período, igualmente espaçado
X2 = 1 / np.abs(1 - a*np.exp(-1j*w))**2
print(f'energia pela integral = {np.mean(X2):.4f}')   # média = integral / 2pi

plt.plot(w, X2, linewidth=1.5)
plt.xlim(-np.pi, np.pi)
plt.xlabel(r'$\\omega$ (rad/amostra)'); plt.ylabel(r'$|X(e^{j\\omega})|^2$')
plt.xticks(np.arange(-np.pi, np.pi+0.01, np.pi/2), [r'$-\\pi$', r'$-\\pi/2$', '0', r'$\\pi/2$', r'$\\pi$'])
plt.grid(True)
plt.show()`},

/* </m6-s4-code> */

/* <m6-s5-code> */
'dcv-exp': {
  title:'Convolução de duas sequências exponenciais',
  what:'Faz a convolução de $x[n]=(\\tfrac12)^{n}u[n]$ com $h[n]=(\\tfrac14)^{n}u[n]$ e compara o resultado com $y[n]=\\dfrac{a^{n+1}-b^{n+1}}{a-b}$.',
  try:'Mude $b$ para $0.5$, igual a $a$. Preveja se a forma fechada ainda coincide antes de executar.',
  out:'y[0..3] = 1.0000 0.7500 0.4375 0.2344\ncoincide com a forma fechada: 1',
  m:`% x[n] = (1/2)^n u[n], h[n] = (1/4)^n u[n]: y = x*h
a = 0.5;  b = 0.25;
n = 0:40;
x = a.^n;  h = b.^n;
y = conv(x, h);
y = y(1:numel(n));                         % mantém n = 0..40
yform = (a.^(n+1) - b.^(n+1)) / (a - b);
fprintf('y[0..3] = %.4f %.4f %.4f %.4f\\n', y(1), y(2), y(3), y(4))
fprintf('coincide com a forma fechada: %d\\n', max(abs(y - yform)) < 1e-12)

stem(n(1:13), y(1:13), 'filled'), grid on
xlabel('n'), ylabel('y[n]')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x[n] = (1/2)^n u[n], h[n] = (1/4)^n u[n]: y = x*h
a, b = 0.5, 0.25
n = np.arange(41)
x = a**n; h = b**n
y = np.convolve(x, h)[:n.size]             # mantém n = 0..40
yform = (a**(n+1) - b**(n+1)) / (a - b)
print(f'y[0..3] = {y[0]:.4f} {y[1]:.4f} {y[2]:.4f} {y[3]:.4f}')
print(f'coincide com a forma fechada: {int(np.max(np.abs(y - yform)) < 1e-12)}')

plt.stem(n[:13], y[:13])
plt.xlabel(r'$n$'); plt.ylabel(r'$y[n]$')
plt.grid(True)
plt.show()`},

'dcv-lpf': {
  title:'Um espectro em degraus através de um filtro passa-baixas ideal',
  what:'Multiplica o $X(e^{j\\omega})$ em degraus por um passa-baixas ideal $H(e^{j\\omega})$ com frequência de corte $\\pi/2$ em um período, inverte o produto com a soma de síntese e compara com $y[n]=\\dfrac{\\sin(\\pi n/2)}{\\pi n}+\\dfrac{\\sin(\\pi n/4)}{\\pi n}$.',
  try:'Mude a frequência de corte de $H$ para $3\\pi/4$. Preveja $y[0]$ antes de executar.',
  out:'y[0] = 0.7500   fórmula 0.7500\ny[1] = 0.5434   fórmula 0.5434\ny[2] = 0.1592   fórmula 0.1592',
  m:`% Y = X H: X = 2 em |w|<=pi/4, 1 em pi/4<|w|<=3pi/4; H = 1 em |w|<=pi/2
M  = 4096;
dw = 2*pi/M;
w  = -pi + dw*((0:M-1) + 0.5);             % pontos médios de um período
X  = 2*(abs(w) <= pi/4) + (abs(w) > pi/4 & abs(w) <= 3*pi/4);
H  = double(abs(w) <= pi/2);
Y  = X .* H;
for n = 0:2
    yn = real(sum(Y .* exp(1j*w*n))) * dw / (2*pi);   % soma de síntese
    yc = 1/2 + 1/4;
    if n ~= 0, yc = sin(pi*n/2)/(pi*n) + sin(pi*n/4)/(pi*n); end
    fprintf('y[%d] = %.4f   fórmula %.4f\\n', n, yn, yc)
end

plot(w, Y, 'LineWidth', 1.5), grid on
xlabel('w (rad/amostra)'), ylabel('Y')
xticks(-pi:pi/2:pi); xticklabels({'-\\pi','-\\pi/2','0','\\pi/2','\\pi'})`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# Y = X H: X = 2 em |w|<=pi/4, 1 em pi/4<|w|<=3pi/4; H = 1 em |w|<=pi/2
M = 4096
dw = 2*np.pi/M
w = -np.pi + dw*(np.arange(M) + 0.5)       # pontos médios de um período
X = 2*(np.abs(w) <= np.pi/4) + ((np.abs(w) > np.pi/4) & (np.abs(w) <= 3*np.pi/4))
H = (np.abs(w) <= np.pi/2).astype(float)
Y = X * H
for n in range(3):
    yn = np.real(np.sum(Y * np.exp(1j*w*n))) * dw / (2*np.pi)   # soma de síntese
    yc = 1/2 + 1/4
    if n != 0: yc = np.sin(np.pi*n/2)/(np.pi*n) + np.sin(np.pi*n/4)/(np.pi*n)
    print(f'y[{n}] = {yn:.4f}   fórmula {yc:.4f}')

plt.plot(w, Y, linewidth=1.5)
plt.xlabel(r'$\\omega$'); plt.ylabel(r'$Y(e^{j\\omega})$')
plt.xticks(np.arange(-np.pi, np.pi+0.01, np.pi/2), [r'$-\\pi$', r'$-\\pi/2$', '0', r'$\\pi/2$', r'$\\pi$'])
plt.grid(True)
plt.show()`},

'dcv-mult': {
  title:'Uma convolução periódica em um período',
  what:'Amostra bandas de meia largura $3\\pi/4$ e $\\pi/2$ em um período e forma $Z=\\tfrac{1}{2\\pi}X\\circledast Y$ como uma soma circular. Imprime $Z$ em $0$, $3\\pi/4$ e $\\pi$ e confere a área com $z[0]=x[0]\\,y[0]$.',
  try:'Mude a meia largura de $X$ para $\\pi/4$. Preveja o valor em $\\pi$ antes de executar.',
  out:'Z em 0     = 0.5000\nZ em 3pi/4 = 0.2500\nZ em pi    = 0.2500\nárea/(2pi) = 0.3750   x[0]*y[0] = 0.3750',
  m:`% convolução periódica de duas bandas: meias larguras 3pi/4 e pi/2
M  = 2^14;
dw = 2*pi/M;
m  = 0:M-1;                                % w = m*dw cobre um período
X  = double(m < 3*M/8 | m >= M - 3*M/8);   % banda de meia largura 3pi/4
Y  = double(m < M/4 | m >= M - M/4);       % banda de meia largura pi/2
Z  = real(ifft(fft(X) .* fft(Y))) * dw / (2*pi);   % soma circular
fprintf('Z em 0     = %.4f\\n', Z(1))
fprintf('Z em 3pi/4 = %.4f\\n', Z(3*M/8 + 1))
fprintf('Z em pi    = %.4f\\n', Z(M/2 + 1))
fprintf('área/(2pi) = %.4f   x[0]*y[0] = %.4f\\n', sum(Z)*dw/(2*pi), 0.75*0.5)

w = m*dw;  w(w >= pi) = w(w >= pi) - 2*pi;
plot(w, Z, '.'), grid on
xlabel('w (rad/amostra)'), ylabel('Z')
xticks(-pi:pi/2:pi); xticklabels({'-\\pi','-\\pi/2','0','\\pi/2','\\pi'})`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# convolução periódica de duas bandas: meias larguras 3pi/4 e pi/2
M = 2**14
dw = 2*np.pi/M
m = np.arange(M)                           # w = m*dw cobre um período
X = ((m < 3*M//8) | (m >= M - 3*M//8)).astype(float)   # meia largura 3pi/4
Y = ((m < M//4) | (m >= M - M//4)).astype(float)       # meia largura pi/2
Z = np.real(np.fft.ifft(np.fft.fft(X) * np.fft.fft(Y))) * dw / (2*np.pi)
print(f'Z em 0     = {Z[0]:.4f}')
print(f'Z em 3pi/4 = {Z[3*M//8]:.4f}')
print(f'Z em pi    = {Z[M//2]:.4f}')
print(f'área/(2pi) = {Z.sum()*dw/(2*np.pi):.4f}   x[0]*y[0] = {0.75*0.5:.4f}')

w = np.where(m*dw >= np.pi, m*dw - 2*np.pi, m*dw)
plt.plot(w, Z, '.')
plt.xlabel(r'$\\omega$'); plt.ylabel(r'$Z(e^{j\\omega})$')
plt.xticks(np.arange(-np.pi, np.pi+0.01, np.pi/2), [r'$-\\pi$', r'$-\\pi/2$', '0', r'$\\pi/2$', r'$\\pi$'])
plt.grid(True)
plt.show()`},

'dcv-mod': {
  title:'Modulação por um cosseno, amostra a amostra',
  what:'Constrói $Z(e^{j\\omega})=\\tfrac12X\\bigl(e^{j(\\omega-\\omega_0)}\\bigr)+\\tfrac12X\\bigl(e^{j(\\omega+\\omega_0)}\\bigr)$ para uma banda de meia largura $\\pi/4$ e $\\omega_0=\\pi/3$, inverte e compara $z[n]$ com $x[n]\\cos(\\omega_0n)$.',
  try:'Mude $\\omega_0$ para $\\pi/8$. Preveja se $z[0]$ muda antes de executar.',
  out:'banda superior: 0.2618 a 1.8326 rad\nz[0] = 0.2500   x[0]cos(w0 n) = 0.2500\nz[3] = -0.0750   x[3]cos(w0 n) = -0.0750',
  m:`% x[n] = sin(pi n/4)/(pi n) vezes cos(w0 n), w0 = pi/3
W = pi/4;  w0 = pi/3;
fprintf('banda superior: %.4f a %.4f rad\\n', w0 - W, w0 + W)
M  = 4800;
dw = 2*pi/M;
w  = -pi + dw*((0:M-1) + 0.5);             % pontos médios de um período
inband = @(v) abs(mod(v + pi, 2*pi) - pi) <= W;
Z  = 0.5*inband(w - w0) + 0.5*inband(w + w0);   % duas cópias de altura 1/2
for n = [0 3]
    zn = real(sum(Z .* exp(1j*w*n))) * dw / (2*pi);   % soma de síntese
    xn = W/pi;
    if n ~= 0, xn = sin(W*n)/(pi*n); end
    fprintf('z[%d] = %.4f   x[%d]cos(w0 n) = %.4f\\n', n, zn, n, xn*cos(w0*n))
end

plot(w, Z, 'LineWidth', 1.5), grid on
xlabel('w (rad/amostra)'), ylabel('Z')
xticks(-pi:pi/2:pi); xticklabels({'-\\pi','-\\pi/2','0','\\pi/2','\\pi'})`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x[n] = sin(pi n/4)/(pi n) vezes cos(w0 n), w0 = pi/3
W, w0 = np.pi/4, np.pi/3
print(f'banda superior: {w0 - W:.4f} a {w0 + W:.4f} rad')
M = 4800
dw = 2*np.pi/M
w = -np.pi + dw*(np.arange(M) + 0.5)       # pontos médios de um período
inband = lambda v: np.abs(np.mod(v + np.pi, 2*np.pi) - np.pi) <= W
Z = 0.5*inband(w - w0) + 0.5*inband(w + w0)    # duas cópias de altura 1/2
for n in (0, 3):
    zn = np.real(np.sum(Z * np.exp(1j*w*n))) * dw / (2*np.pi)   # soma de síntese
    xn = W/np.pi
    if n != 0: xn = np.sin(W*n)/(np.pi*n)
    print(f'z[{n}] = {zn:.4f}   x[{n}]cos(w0 n) = {xn*np.cos(w0*n):.4f}')

plt.plot(w, Z, linewidth=1.5)
plt.xlabel(r'$\\omega$'); plt.ylabel(r'$Z(e^{j\\omega})$')
plt.xticks(np.arange(-np.pi, np.pi+0.01, np.pi/2), [r'$-\\pi$', r'$-\\pi/2$', '0', r'$\\pi/2$', r'$\\pi$']); plt.grid(True)
plt.show()`},
/* </m6-s5-code> */

/* <m6-s6-code> */
'dde-h': {
  title:'A resposta em frequência de uma equação de diferenças',
  what:'Forma $H(e^{j\\omega})$ a partir de $y[n]-\\tfrac34y[n-1]+\\tfrac18y[n-2]=2x[n]$, imprime $H(e^{j0})$ e $|H(e^{j\\pi})|$ e verifica que um deslocamento de $2\\pi$ não muda nada.',
  try:'Preveja $|H(e^{j\\pi})|$ antes de executar: em $\\omega=\\pi$, $e^{-j\\omega}=-1$.',
  out:'H(e^j0) = 5.3333\n|H(e^jpi)| = 1.0667\nmaior variação após um deslocamento de 2pi = 0.0000',
  m:`% y[n] - 3/4 y[n-1] + 1/8 y[n-2] = 2 x[n]
% H(e^jw) = 2 / (1 - 3/4 e^-jw + 1/8 e^-j2w)
H = @(w) 2 ./ (1 - 0.75*exp(-1j*w) + 0.125*exp(-2j*w));
fprintf('H(e^j0) = %.4f\\n', real(H(0)))
fprintf('|H(e^jpi)| = %.4f\\n', abs(H(pi)))

w = linspace(-3*pi, 3*pi, 1201);
d = max(abs(H(w + 2*pi) - H(w)));
fprintf('maior variação após um deslocamento de 2pi = %.4f\\n', d)

plot(w, abs(H(w)), 'LineWidth', 1.5), grid on
xlabel('w (rad/amostra)'), ylabel('|H|')
xticks(pi*(-3:3)); xticklabels({'-3\\pi','-2\\pi','-\\pi','0','\\pi','2\\pi','3\\pi'})`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# y[n] - 3/4 y[n-1] + 1/8 y[n-2] = 2 x[n]
# H(e^jw) = 2 / (1 - 3/4 e^-jw + 1/8 e^-j2w)
def H(w):
    return 2 / (1 - 0.75*np.exp(-1j*w) + 0.125*np.exp(-2j*w))

print(f'H(e^j0) = {H(0).real:.4f}')
print(f'|H(e^jpi)| = {abs(H(np.pi)):.4f}')

w = np.linspace(-3*np.pi, 3*np.pi, 1201)
d = np.max(np.abs(H(w + 2*np.pi) - H(w)))
print(f'maior variação após um deslocamento de 2pi = {d:.4f}')

plt.plot(w, np.abs(H(w)), linewidth=1.5)
plt.xlabel(r'$\\omega$'); plt.ylabel(r'$|H(e^{j\\omega})|$')
plt.xticks(np.pi*np.arange(-3, 4), [r'$-3\\pi$', r'$-2\\pi$', r'$-\\pi$', '0', r'$\\pi$', r'$2\\pi$', r'$3\\pi$']); plt.grid(True)
plt.show()`},

'dde-partial': {
  title:'As frações parciais e a recursão concordam',
  what:'Encontra $A=4$ e $B=-2$ pela regra do encobrimento e compara $4(\\tfrac12)^{n}-2(\\tfrac14)^{n}$ com a recursão aplicada a $\\delta[n]$.',
  try:'Preveja $h[0]$ a partir de $A+B$ antes de executar.',
  out:'A = 4.0000, B = -2.0000\nh[0], h[1], h[2] = 2.0000, 1.5000, 0.8750\nmaior diferença = 0.0000',
  m:`% frações parciais de 2 / ((1 - z/2)(1 - z/4)), z = e^-jw
A = 2 / (1 - 2/4);          % encobre (1 - z/2), faz z = 2
B = 2 / (1 - 4/2);          % encobre (1 - z/4), faz z = 4
fprintf('A = %.4f, B = %.4f\\n', A, B)

N = 30;  n = 0:N-1;
h = zeros(1, N);            % executa a recursão com x[n] = delta[n]
for k = 1:N
    h(k) = 2*(k == 1);
    if k > 1, h(k) = h(k) + 0.75*h(k-1); end
    if k > 2, h(k) = h(k) - 0.125*h(k-2); end
end
hc = A*0.5.^n + B*0.25.^n;
fprintf('h[0], h[1], h[2] = %.4f, %.4f, %.4f\\n', h(1), h(2), h(3))
fprintf('maior diferença = %.4f\\n', max(abs(h - hc)))

stem(n, h), grid on, xlabel('n'), ylabel('h[n]')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# frações parciais de 2 / ((1 - z/2)(1 - z/4)), z = e^-jw
A = 2 / (1 - 2/4)           # encobre (1 - z/2), faz z = 2
B = 2 / (1 - 4/2)           # encobre (1 - z/4), faz z = 4
print(f'A = {A:.4f}, B = {B:.4f}')

N = 30; n = np.arange(N)
h = np.zeros(N)             # executa a recursão com x[n] = delta[n]
for k in range(N):
    h[k] = 2*(k == 0)
    if k > 0: h[k] += 0.75*h[k-1]
    if k > 1: h[k] -= 0.125*h[k-2]
hc = A*0.5**n + B*0.25**n
print(f'h[0], h[1], h[2] = {h[0]:.4f}, {h[1]:.4f}, {h[2]:.4f}')
print(f'maior diferença = {np.max(np.abs(h - hc)):.4f}')

plt.stem(n, h)
plt.xlabel(r'$n$'); plt.ylabel(r'$h[n]$'); plt.grid(True)
plt.show()`},

'dde-pair': {
  title:'O par do polo repetido, somado',
  what:'Soma $(n+1)(\\tfrac14)^{n}$ e avalia sua TFTD em três períodos; depois compara ambas com $1/(1-\\tfrac14e^{-j\\omega})^{2}$.',
  try:'Mude $a$ para $0.5$. Preveja a soma antes de executar.',
  out:'soma de (n+1)a^n = 1.7778\n1/(1-a)^2 = 1.7778\ncom o sinal trocado, 1/(1+a)^2 = 0.6400\nmaior diferença em relação ao par = 0.0000',
  m:`% (n+1) a^n u[n] <-> 1/(1 - a e^-jw)^2, verificado com a = 1/4
a = 0.25;  n = 0:200;
x = (n + 1) .* a.^n;
fprintf('soma de (n+1)a^n = %.4f\\n', sum(x))
fprintf('1/(1-a)^2 = %.4f\\n', 1/(1 - a)^2)
fprintf('com o sinal trocado, 1/(1+a)^2 = %.4f\\n', 1/(1 + a)^2)

w = linspace(-3*pi, 3*pi, 601);
X = zeros(size(w));
for k = 1:numel(n)
    X = X + x(k)*exp(-1j*w*n(k));
end
d = max(abs(X - 1./(1 - a*exp(-1j*w)).^2));
fprintf('maior diferença em relação ao par = %.4f\\n', d)

plot(w, abs(X), 'LineWidth', 1.5), grid on
xlabel('w (rad/amostra)'), ylabel('|X|')
xticks(pi*(-3:3)); xticklabels({'-3\\pi','-2\\pi','-\\pi','0','\\pi','2\\pi','3\\pi'})`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# (n+1) a^n u[n] <-> 1/(1 - a e^-jw)^2, verificado com a = 1/4
a = 0.25; n = np.arange(201)
x = (n + 1) * a**n
print(f'soma de (n+1)a^n = {np.sum(x):.4f}')
print(f'1/(1-a)^2 = {1/(1 - a)**2:.4f}')
print(f'com o sinal trocado, 1/(1+a)^2 = {1/(1 + a)**2:.4f}')

w = np.linspace(-3*np.pi, 3*np.pi, 601)
X = np.zeros(w.size, dtype=complex)
for k in range(n.size):
    X += x[k]*np.exp(-1j*w*n[k])
d = np.max(np.abs(X - 1/(1 - a*np.exp(-1j*w))**2))
print(f'maior diferença em relação ao par = {d:.4f}')

plt.plot(w, np.abs(X), linewidth=1.5)
plt.xlabel(r'$\\omega$'); plt.ylabel(r'$|X(e^{j\\omega})|$')
plt.xticks(np.pi*np.arange(-3, 4), [r'$-3\\pi$', r'$-2\\pi$', r'$-\\pi$', '0', r'$\\pi$', r'$2\\pi$', r'$3\\pi$']); plt.grid(True)
plt.show()`},

'dde-output': {
  title:'A saída do exemplo com polo repetido',
  what:'Executa a recursão com entrada $(\\tfrac14)^{n}u[n]$ e compara o resultado com $-4(\\tfrac14)^{n}-2(n+1)(\\tfrac14)^{n}+8(\\tfrac12)^{n}$.',
  try:'Preveja a soma de $y[n]$ a partir de $H(e^{j0})\\,X(e^{j0})$ antes de executar.',
  out:'y[0..3] = 2.0000, 2.0000, 1.3750, 0.8125\nmaior diferença = 0.0000\nsoma de y[n] = 7.1111',
  m:`% y[n] - 3/4 y[n-1] + 1/8 y[n-2] = 2 x[n], com x[n] = (1/4)^n u[n]
N = 40;  n = 0:N-1;
x = 0.25.^n;
y = zeros(1, N);
for k = 1:N
    y(k) = 2*x(k);
    if k > 1, y(k) = y(k) + 0.75*y(k-1); end
    if k > 2, y(k) = y(k) - 0.125*y(k-2); end
end
yc = -4*0.25.^n - 2*(n + 1).*0.25.^n + 8*0.5.^n;
fprintf('y[0..3] = %.4f, %.4f, %.4f, %.4f\\n', y(1), y(2), y(3), y(4))
fprintf('maior diferença = %.4f\\n', max(abs(y - yc)))
fprintf('soma de y[n] = %.4f\\n', sum(y))

stem(n, y), grid on, xlabel('n'), ylabel('y[n]')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# y[n] - 3/4 y[n-1] + 1/8 y[n-2] = 2 x[n], com x[n] = (1/4)^n u[n]
N = 40; n = np.arange(N)
x = 0.25**n
y = np.zeros(N)
for k in range(N):
    y[k] = 2*x[k]
    if k > 0: y[k] += 0.75*y[k-1]
    if k > 1: y[k] -= 0.125*y[k-2]
yc = -4*0.25**n - 2*(n + 1)*0.25**n + 8*0.5**n
print(f'y[0..3] = {y[0]:.4f}, {y[1]:.4f}, {y[2]:.4f}, {y[3]:.4f}')
print(f'maior diferença = {np.max(np.abs(y - yc)):.4f}')
print(f'soma de y[n] = {np.sum(y):.4f}')

plt.stem(n, y)
plt.xlabel(r'$n$'); plt.ylabel(r'$y[n]$'); plt.grid(True)
plt.show()`}
/* </m6-s6-code> */

};
