/* ==========================================================================
   Code for Module 5: programs in MATLAB and Python
   One entry a program, keyed by a short name. Each program works a signal
   or system from the section and prints the number the section computes,
   with the same wording in both languages, so `out` is one text for both.
   MATLAB uses no toolbox; Python uses NumPy and Matplotlib only.
   `title`, `what` and `try` are student text and go through md(); the code
   is plain text. Each section closes with a code page (`CODE_BANKS_M5`)
   that pages through its programs.
   verify/code_check.py runs every entry in both languages and compares
   what it prints with `out`.
   ========================================================================== */
const CODE_BANKS_M5 = {
  'm5-code-transform': ['tr-series',  'tr-analysis', 'tr-riemann',  'tr-exist'],
  'm5-code-pairs':     ['pr-rect',    'pr-phase',    'pr-zeros',    'pr-tbp'],
  'm5-code-periodic':  ['pe-rect',    'pe-cos',      'pe-mixed',    'pe-imp'],
  'm5-code-props':     ['pp-shift',   'pp-scale',    'pp-parseval', 'pp-shiftex'],
  'm5-code-conv':      ['cv-exp',     'cv-lpf',      'cv-am',       'cv-sinc2'],
  'm5-code-diffeq':    ['de-h',       'de-simple',   'de-repeat',   'de-ode']
};

const CODE_M5 = {

'tr-series': {
  title:'Coeficientes escalados convergem para a transformada',
  what:'Calcula $T\\,a_k$ do pulso retangular ($T_1=1$) com $T=4$ e $T=16$ e compara com $X(j\\omega_0)=2\\sin(\\omega_0T_1)/\\omega_0$ em $\\omega_0=2\\pi/T$.',
  try:'Mude $T$ para $64$. Preveja se $Ta_1$ se aproxima ou se afasta de $X(j\\omega_0)$.',
  out:'T=4:  T*a1 = 1.2732   X(jw0) = 1.2732\nT=16:  T*a1 = 1.9489   X(jw0) = 1.9490',
  m:`% pulso retangular, T1 = 1: T*a_k em k = 1, para T = 4 e T = 16
T1 = 1;
for T = [4 16]
    w0 = 2*pi/T;
    dt = 1e-4;
    N  = round(T/dt);
    t  = -T/2 + dt*(0:N-1);          % número de amostras explícito, igual ao do Python
    x  = double(abs(t) < T1);
    Tak = sum(x .* exp(-1j*1*w0*t)) * dt;   % T*a_1, sem dividir por T
    Xw0 = 2*sin(w0*T1)/w0;                   % X(jw) em w = w0
    fprintf('T=%d:  T*a1 = %.4f   X(jw0) = %.4f\\n', T, real(Tak), Xw0)
end

w = linspace(-10, 10, 800);
plot(w, 2*sin(w*T1)./w, 'LineWidth', 1.5), grid on
xlabel('frequência (rad/s)'), ylabel('X(jw)')
xticks(pi*(-3:3)); xticklabels({'-3\\pi','-2\\pi','-\\pi','0','\\pi','2\\pi','3\\pi'})`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# pulso retangular, T1 = 1: T*a_k em k = 1, para T = 4 e T = 16
T1 = 1
for T in [4, 16]:
    w0 = 2*np.pi/T
    dt = 1e-4
    N = round(T/dt)
    t = -T/2 + dt*np.arange(N)        # número de amostras explícito, igual ao do MATLAB
    x = (np.abs(t) < T1).astype(float)
    Tak = np.sum(x * np.exp(-1j*w0*t)) * dt   # T*a_1, sem dividir por T
    Xw0 = 2*np.sin(w0*T1)/w0                   # X(jw) em w = w0
    print(f'T={T}:  T*a1 = {Tak.real:.4f}   X(jw0) = {Xw0:.4f}')

w = np.linspace(-10, 10, 800)
plt.plot(w, 2*np.sin(w*T1)/w, linewidth=1.5)
plt.xlabel(r'$\\omega$'); plt.ylabel(r'$X(j\\omega)$')
plt.xticks(np.pi*np.arange(-3, 4), [r'$-3\\pi$', r'$-2\\pi$', r'$-\\pi$', '0', r'$\\pi$', r'$2\\pi$', r'$3\\pi$'])
plt.grid(True)
plt.show()`},

'tr-analysis': {
  title:'A integral de análise, calculada numericamente',
  what:'Calcula $X(j\\omega)=\\int_0^\\infty e^{-t}e^{-j\\omega t}\\,dt$ em $\\omega=1$ por uma soma de Riemann e compara com a forma fechada $1/(1+j\\omega)$.',
  try:'Mude $\\omega$ para $2$. Preveja a parte real de $1/(1+j\\omega)$ antes de executar.',
  out:'numérico = 0.5001 - 0.5000j\nfórmula  = 0.5000 - 0.5000j',
  m:`% X(jw) = int_0^inf exp(-t) exp(-j w t) dt, w = 1, x(t) = exp(-t) u(t)
w  = 1;
dt = 1e-4;
t  = 0:dt:30;                    % na prática infinito para este decaimento
x  = exp(-t);

Xnum = sum(x .* exp(-1j*w*t)) * dt;
Xfor = 1/(1 + 1j*w);
fprintf('numérico = %.4f - %.4fj\\n', real(Xnum), abs(imag(Xnum)))
fprintf('fórmula  = %.4f - %.4fj\\n', real(Xfor), abs(imag(Xfor)))

plot(t, x, 'LineWidth', 1.5), xlim([0 10]), grid on
xlabel('t'), ylabel('x(t)')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# X(jw) = int_0^inf exp(-t) exp(-j w t) dt, w = 1, x(t) = exp(-t) u(t)
w = 1
dt = 1e-4
t = np.arange(0, 30, dt)         # na prática infinito para este decaimento
x = np.exp(-t)

Xnum = np.sum(x * np.exp(-1j*w*t)) * dt
Xfor = 1/(1 + 1j*w)
print(f'numérico = {Xnum.real:.4f} - {abs(Xnum.imag):.4f}j')
print(f'fórmula  = {Xfor.real:.4f} - {abs(Xfor.imag):.4f}j')

plt.plot(t, x, linewidth=1.5)
plt.xlim(0, 10)
plt.xlabel(r'$t$'); plt.ylabel(r'$x(t)$')
plt.grid(True)
plt.show()`},

'tr-riemann': {
  title:'Reconstruindo uma amostra a partir da soma de síntese',
  what:'Calcula a soma $(1/2\\pi)\\sum_kX(jk\\omega_0)e^{jk\\omega_0t}\\omega_0$ para o pulso retangular em $t=0$ e mostra que ela se aproxima de $x(0)=1$ quando $\\omega_0$ diminui.',
  try:'Mude $t$ para $0.5$, dentro do pulso. Preveja se a soma ainda se aproxima de $1$.',
  out:'w0=0.6283: soma = 0.9881\nw0=0.0628: soma = 0.9974',
  m:`% pulso retangular, T1 = 1, x(0) = 1: soma de Riemann em t = 0 para dois espaçamentos
T1 = 1;
t  = 0;
for w0 = [0.2*pi 0.02*pi]
    K = round(30/w0);
    k = -K:K;
    Xk = 2*sin(k*w0*T1) ./ (k*w0);
    Xk(k == 0) = 2*T1;
    s = sum(Xk .* exp(1j*k*w0*t)) * w0 / (2*pi);
    fprintf('w0=%.4f: soma = %.4f\\n', w0, real(s))
end

k = -50:50; w0 = 0.2*pi;
Xk = 2*sin(k*w0*T1) ./ (k*w0); Xk(k==0) = 2*T1;
stem(k*w0, Xk, 'filled'), grid on
xlabel('frequência (rad/s)'), ylabel('X(jkw0)')
xticks(pi*(-9:3:9)); xticklabels({'-9\\pi','-6\\pi','-3\\pi','0','3\\pi','6\\pi','9\\pi'})`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# pulso retangular, T1 = 1, x(0) = 1: soma de Riemann em t = 0 para dois espaçamentos
T1 = 1
t = 0
for w0 in [0.2*np.pi, 0.02*np.pi]:
    K = round(30/w0)
    k = np.arange(-K, K+1)
    kk = np.where(k == 0, 1, k)
    Xk = np.where(k == 0, 2*T1, 2*np.sin(kk*w0*T1)/(kk*w0))
    s = np.sum(Xk * np.exp(1j*k*w0*t)) * w0 / (2*np.pi)
    print(f'w0={w0:.4f}: soma = {s.real:.4f}')

k = np.arange(-50, 51); w0 = 0.2*np.pi
kk = np.where(k == 0, 1, k)
Xk = np.where(k == 0, 2*T1, 2*np.sin(kk*w0*T1)/(kk*w0))
plt.stem(k*w0, Xk)
plt.xlabel(r'$\\omega$'); plt.ylabel(r'$X(jk\\omega_0)$')
plt.xticks(np.pi*np.arange(-9, 10, 3), [r'$-9\\pi$', r'$-6\\pi$', r'$-3\\pi$', '0', r'$3\\pi$', r'$6\\pi$', r'$9\\pi$']); plt.grid(True)
plt.show()`},

'tr-exist': {
  title:'Energia finita sem área finita',
  what:'Verifica as duas condições de existência para $x(t)=\\sin(t)/t$. A energia $\\int|x|^2\\,dt$ converge em janelas cada vez maiores. A área $\\int|x|\\,dt$ continua crescendo.',
  try:'Preveja qual se estabiliza primeiro quando a janela se alarga: a energia ou a área.',
  out:'janela=100: energia = 3.1316   área = 8.0934\njanela=1000: energia = 3.1406   área = 11.0207',
  m:`% x(t) = sin(t)/t: a energia converge, a área (condição de Dirichlet) não
dt = 1e-3;
for W = [100 1000]
    N = round(2*W/dt) + 1;
    t = -W + dt*(0:N-1);              % número de amostras explícito, igual ao do Python
    x = sin(t) ./ t;  x(t == 0) = 1;      % sinc(0) = 1
    E = sum(abs(x).^2) * dt;
    A = sum(abs(x)) * dt;
    fprintf('janela=%d: energia = %.4f   área = %.4f\\n', W, E, A)
end

t = -30:0.01:30; x = sin(t)./t; x(t==0) = 1;
plot(t, x, 'LineWidth', 1.5), grid on
xlabel('t'), ylabel('sin(t)/t')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x(t) = sin(t)/t: a energia converge, a área (condição de Dirichlet) não
dt = 1e-3
for W in [100, 1000]:
    N = round(2*W/dt) + 1
    t = -W + dt*np.arange(N)          # número de amostras explícito, igual ao do MATLAB
    tt = np.where(t == 0, 1, t)
    x = np.where(t == 0, 1.0, np.sin(tt)/tt)   # sinc(0) = 1
    E = np.sum(np.abs(x)**2) * dt
    A = np.sum(np.abs(x)) * dt
    print(f'janela={W}: energia = {E:.4f}   área = {A:.4f}')

t = np.arange(-30, 30, 0.01)
tt = np.where(t == 0, 1, t)
x = np.where(t == 0, 1.0, np.sin(tt)/tt)
plt.plot(t, x, linewidth=1.5)
plt.xlabel(r'$t$'); plt.ylabel(r'$\\sin(t)/t$')
plt.grid(True)
plt.show()`},

'pr-rect': {
  title:'O pulso retangular e a sinc não normalizada',
  what:'Calcula numericamente $X(j\\omega)$ do pulso $|t|<T_1$ e compara com $2T_1\\operatorname{sinc}(\\omega T_1)$, com $\\operatorname{sinc}(\\theta)=\\sin\\theta/\\theta$, a sinc não normalizada usada neste curso.',
  try:'Mude $T_1$ para $2$. Preveja o novo pico $X(j0)=2T_1$ antes de executar.',
  out:'X(j2) numérico = 0.9093   fórmula = 0.9093',
  m:`% x(t) = 1 em |t| < T1, T1 = 1, w = 2: numérico vs 2*T1*sinc(w*T1)
% aqui a sinc é não normalizada: sinc(theta) = sin(theta)/theta
T1 = 1;  w = 2;
dt = 1e-4;
t  = -5:dt:5;
x  = double(abs(t) < T1);
Xnum = sum(x .* exp(-1j*w*t)) * dt;

theta = w*T1;
sinc_u = sin(theta)/theta;               % NÃO é a sinc() do MATLAB, que é normalizada
Xfor = 2*T1*sinc_u;
fprintf('X(j2) numérico = %.4f   fórmula = %.4f\\n', real(Xnum), Xfor)

wv = linspace(-12, 12, 1200);
plot(wv, 2*T1*sin(wv*T1)./(wv*T1), 'LineWidth', 1.5), grid on
xlabel('frequência (rad/s)'), ylabel('X(jw)')
xticks(pi*(-3:3)); xticklabels({'-3\\pi','-2\\pi','-\\pi','0','\\pi','2\\pi','3\\pi'})`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x(t) = 1 em |t| < T1, T1 = 1, w = 2: numérico vs 2*T1*sinc(w*T1)
# aqui a sinc é não normalizada: sinc(theta) = sin(theta)/theta
T1, w = 1, 2
dt = 1e-4
t = np.arange(-5, 5, dt)
x = (np.abs(t) < T1).astype(float)
Xnum = np.sum(x * np.exp(-1j*w*t)) * dt

theta = w*T1
sinc_u = np.sin(theta)/theta             # NÃO é a np.sinc(), que é normalizada
Xfor = 2*T1*sinc_u
print(f'X(j2) numérico = {Xnum.real:.4f}   fórmula = {Xfor:.4f}')

wv = np.linspace(-12, 12, 1200)
plt.plot(wv, 2*T1*np.sin(wv*T1)/(wv*T1), linewidth=1.5)
plt.xlabel(r'$\\omega$'); plt.ylabel(r'$X(j\\omega)$')
plt.xticks(np.pi*np.arange(-3, 4), [r'$-3\\pi$', r'$-2\\pi$', r'$-\\pi$', '0', r'$\\pi$', r'$2\\pi$', r'$3\\pi$']); plt.grid(True)
plt.show()`},

'pr-phase': {
  title:'A fase de uma exponencial unilateral',
  what:'Calcula a fase de $X(j\\omega)=1/(a+j\\omega)$ em $\\omega=1$, $a=1$: $\\angle X=-\\arctan(\\omega/a)$.',
  try:'Mude $\\omega$ para $-1$. Preveja o sinal algébrico da fase antes de executar.',
  out:'fase = -0.7854\n-arctan(w/a) = -0.7854',
  m:`% X(jw) = 1/(a + jw), a = 1, w = 1: fase = -arctan(w/a)
a = 1;  w = 1;
X   = 1/(a + 1j*w);
ph  = angle(X);
phf = -atan(w/a);                % a forma fechada
fprintf('fase = %.4f\\n', ph)
fprintf('-arctan(w/a) = %.4f\\n', phf)

wv = linspace(-6, 6, 600);
plot(wv, angle(1./(a + 1j*wv)), 'LineWidth', 1.5), grid on
xlabel('frequência (rad/s)'), ylabel('ângulo X(jw)')
xticks(pi*(-1.5:0.5:1.5)); xticklabels({'-3\\pi/2','-\\pi','-\\pi/2','0','\\pi/2','\\pi','3\\pi/2'})`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# X(jw) = 1/(a + jw), a = 1, w = 1: fase = -arctan(w/a)
a, w = 1, 1
X = 1/(a + 1j*w)
ph = np.angle(X)
phf = -np.arctan(w/a)            # a forma fechada
print(f'fase = {ph:.4f}')
print(f'-arctan(w/a) = {phf:.4f}')

wv = np.linspace(-6, 6, 600)
plt.plot(wv, np.angle(1/(a + 1j*wv)), linewidth=1.5)
plt.xlabel(r'$\\omega$'); plt.ylabel(r'$\\angle X(j\\omega)$')
plt.xticks(np.pi*np.arange(-1.5, 1.6, 0.5), [r'$-3\\pi/2$', r'$-\\pi$', r'$-\\pi/2$', '0', r'$\\pi/2$', r'$\\pi$', r'$3\\pi/2$'])
plt.grid(True)
plt.show()`},

'pr-zeros': {
  title:'O primeiro zero e o primeiro lóbulo lateral de uma sinc',
  what:'Encontra o primeiro zero de $X(j\\omega)=2\\sin(\\omega)/\\omega$ ($T_1=1$) em $\\omega=\\pi$ e a profundidade do primeiro lóbulo lateral, perto de $\\omega=4.4934$.',
  try:'Preveja a posição do segundo zero antes de executar: ele fica mais $\\pi$ adiante.',
  out:'primeiro zero = 3.1416\nprimeiro lóbulo lateral = -0.4345 em w = 4.4934',
  m:`% X(jw) = 2 sin(w)/w, T1 = 1: primeiro zero em pi, primeiro lóbulo lateral perto de 4.4934
w  = linspace(0.01, 8, 200000);
X  = 2*sin(w)./w;

fprintf('primeiro zero = %.4f\\n', pi)

mask = (w > pi) & (w < 2*pi);
[lobe, idx] = min(X(mask));
wm = w(mask);
fprintf('primeiro lóbulo lateral = %.4f em w = %.4f\\n', lobe, wm(idx))

plot(w, X, 'LineWidth', 1.5), grid on
xlabel('frequência (rad/s)'), ylabel('X(jw)')
xticks(pi*(0:0.5:2)); xticklabels({'0','\\pi/2','\\pi','3\\pi/2','2\\pi'})`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# X(jw) = 2 sin(w)/w, T1 = 1: primeiro zero em pi, primeiro lóbulo lateral perto de 4.4934
w = np.linspace(0.01, 8, 200000)
X = 2*np.sin(w)/w

print(f'primeiro zero = {np.pi:.4f}')

mask = (w > np.pi) & (w < 2*np.pi)
idx = np.argmin(X[mask])
lobe = X[mask][idx]
wm = w[mask][idx]
print(f'primeiro lóbulo lateral = {lobe:.4f} em w = {wm:.4f}')

plt.plot(w, X, linewidth=1.5)
plt.xlabel(r'$\\omega$'); plt.ylabel(r'$X(j\\omega)$')
plt.xticks(np.pi*np.arange(0, 2.1, 0.5), ['0', r'$\\pi/2$', r'$\\pi$', r'$3\\pi/2$', r'$2\\pi$'])
plt.grid(True)
plt.show()`},

'pr-tbp': {
  title:'O produto tempo-largura de banda fica fixo',
  what:'Calcula o produto da meia largura $T_1$ do pulso pelo seu primeiro nulo $\\pi/T_1$, para $T_1=1$ e $T_1=0.25$: os dois valem $\\pi$.',
  try:'Preveja o produto para $T_1=4$ antes de executar.',
  out:'T1=1.00: primeiro nulo = 3.1416   produto = 3.1416\nT1=0.25: primeiro nulo = 12.5664   produto = 3.1416',
  m:`% pulso retangular: o primeiro nulo de 2*sin(w*T1)/w fica em w = pi/T1
for T1 = [1 0.25]
    null1 = pi/T1;
    prod  = T1*null1;
    fprintf('T1=%.2f: primeiro nulo = %.4f   produto = %.4f\\n', T1, null1, prod)
end

w = linspace(0.01, 15, 2000);
plot(w, 2*sin(w*0.25)./w, 'LineWidth', 1.5), grid on
xlabel('frequência (rad/s)'), ylabel('X(jw)')
xticks(pi*(0:4)); xticklabels({'0','\\pi','2\\pi','3\\pi','4\\pi'})`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# pulso retangular: o primeiro nulo de 2*sin(w*T1)/w fica em w = pi/T1
for T1 in [1, 0.25]:
    null1 = np.pi/T1
    prod = T1*null1
    print(f'T1={T1:.2f}: primeiro nulo = {null1:.4f}   produto = {prod:.4f}')

w = np.linspace(0.01, 15, 2000)
plt.plot(w, 2*np.sin(w*0.25)/w, linewidth=1.5)
plt.xlabel(r'$\\omega$'); plt.ylabel(r'$X(j\\omega)$')
plt.xticks(np.pi*np.arange(0, 5), ['0', r'$\\pi$', r'$2\\pi$', r'$3\\pi$', r'$4\\pi$'])
plt.grid(True)
plt.show()`},

'pe-rect': {
  title:'Pesos dos impulsos de uma onda retangular periódica',
  what:'Calcula o peso $2\\pi a_0$ e o espaçamento $\\omega_0$ entre as harmônicas para a onda retangular com $T=8T_1$, $T_1=1$, e verifica que $2\\pi a_0=1.5708$.',
  try:'Mude $T$ para $16T_1$. Preveja o novo espaçamento antes de executar.',
  out:'espaçamento = 0.7854\npeso na origem = 1.5708',
  m:`% onda retangular, T1 = 1, T = 8*T1: espaçamento w0 e peso 2*pi*a0
T1 = 1;  T = 8*T1;
w0 = 2*pi/T;
a0 = 2*T1/T;
fprintf('espaçamento = %.4f\\n', w0)
fprintf('peso na origem = %.4f\\n', 2*pi*a0)

k = -6:6;
ak = sin(2*pi*k*T1/T) ./ (pi*k); ak(k==0) = a0;
stem(k*w0, 2*pi*ak, 'filled'), grid on
xlabel('frequência (rad/s)'), ylabel('2 pi a_k')
xticks(pi*(-1.5:0.5:1.5)); xticklabels({'-3\\pi/2','-\\pi','-\\pi/2','0','\\pi/2','\\pi','3\\pi/2'})`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# onda retangular, T1 = 1, T = 8*T1: espaçamento w0 e peso 2*pi*a0
T1 = 1; T = 8*T1
w0 = 2*np.pi/T
a0 = 2*T1/T
print(f'espaçamento = {w0:.4f}')
print(f'peso na origem = {2*np.pi*a0:.4f}')

k = np.arange(-6, 7)
kk = np.where(k == 0, 1, k)
ak = np.where(k == 0, a0, np.sin(2*np.pi*kk*T1/T)/(np.pi*kk))
plt.stem(k*w0, 2*np.pi*ak)
plt.xlabel(r'$\\omega$'); plt.ylabel(r'$2\\pi a_k$')
plt.xticks(np.pi*np.arange(-1.5, 1.6, 0.5), [r'$-3\\pi/2$', r'$-\\pi$', r'$-\\pi/2$', '0', r'$\\pi/2$', r'$\\pi$', r'$3\\pi/2$'])
plt.grid(True)
plt.show()`},

'pe-cos': {
  title:'Pesos dos impulsos de um cosseno',
  what:'Calcula a transformada de $4\\cos(3\\pi t)$ e imprime os dois pesos de impulso $4\\pi$ em $\\omega=\\pm3\\pi$.',
  try:'Mude a amplitude para $6$. Preveja o novo peso antes de executar.',
  out:'peso em +3pi = 12.5664\npeso em -3pi = 12.5664\nsoma dos dois pesos = 25.1327',
  m:`% 4*cos(3*pi*t) -> 4*pi*delta(w - 3pi) + 4*pi*delta(w + 3pi)
A = 4;  w1 = 3*pi;
weight = A*pi;
fprintf('peso em +3pi = %.4f\\n', weight)
fprintf('peso em -3pi = %.4f\\n', weight)
fprintf('soma dos dois pesos = %.4f\\n', 2*weight)

t = linspace(-2, 2, 800);
plot(t, A*cos(w1*t), 'LineWidth', 1.5), grid on
xlabel('t'), ylabel('4cos(3 pi t)')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# 4*cos(3*pi*t) -> 4*pi*delta(w - 3pi) + 4*pi*delta(w + 3pi)
A, w1 = 4, 3*np.pi
weight = A*np.pi
print(f'peso em +3pi = {weight:.4f}')
print(f'peso em -3pi = {weight:.4f}')
print(f'soma dos dois pesos = {2*weight:.4f}')

t = np.linspace(-2, 2, 800)
plt.plot(t, A*np.cos(w1*t), linewidth=1.5)
plt.xlabel(r'$t$'); plt.ylabel(r'$4\\cos(3\\pi t)$')
plt.grid(True)
plt.show()`},

'pe-mixed': {
  title:'O espectro de raias de um sinal composto',
  what:'Calcula as magnitudes e as fases dos cinco impulsos de $5+4\\cos(3\\pi t)+6\\sin(4\\pi t)$: $10\\pi$ em $\\omega=0$, $4\\pi$ em $\\pm3\\pi$, $6\\pi$ em $\\pm4\\pi$.',
  try:'Preveja a fase em $\\omega=-4\\pi$ antes de executar: o termo em seno dá $\\pm\\pi/2$.',
  out:'|X| em 0 = 31.4159, fase = 0.0000\n|X| em 3pi = 12.5664, fase = 0.0000\n|X| em 4pi = 18.8496, fase = -1.5708',
  m:`% x(t) = 5 + 4cos(3 pi t) + 6 sin(4 pi t): magnitudes e fases
w0m = 5*2*pi;                    % peso 5*2*pi*delta(w)
w3  = 4*pi;                      % peso 4*pi em +-3pi (real)
w4  = 6*pi/1j;                   % peso 6*pi/j em +4pi (imaginário)

fprintf('|X| em 0 = %.4f, fase = %.4f\\n', abs(w0m), angle(w0m))
fprintf('|X| em 3pi = %.4f, fase = %.4f\\n', abs(w3), angle(w3))
fprintf('|X| em 4pi = %.4f, fase = %.4f\\n', abs(w4), angle(w4))

t = linspace(-2, 2, 1600);
plot(t, 5 + 4*cos(3*pi*t) + 6*sin(4*pi*t), 'LineWidth', 1.5), grid on
xlabel('t'), ylabel('x(t)')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x(t) = 5 + 4cos(3 pi t) + 6 sin(4 pi t): magnitudes e fases
w0m = 5*2*np.pi                  # peso 5*2*pi*delta(w)
w3 = 4*np.pi                     # peso 4*pi em +-3pi (real)
w4 = 6*np.pi/1j                  # peso 6*pi/j em +4pi (imaginário)

print(f'|X| em 0 = {abs(w0m):.4f}, fase = {np.angle(w0m):.4f}')
print(f'|X| em 3pi = {abs(w3):.4f}, fase = {np.angle(w3):.4f}')
print(f'|X| em 4pi = {abs(w4):.4f}, fase = {np.angle(w4):.4f}')

t = np.linspace(-2, 2, 1600)
plt.plot(t, 5 + 4*np.cos(3*np.pi*t) + 6*np.sin(4*np.pi*t), linewidth=1.5)
plt.xlabel(r'$t$'); plt.ylabel(r'$x(t)$')
plt.grid(True)
plt.show()`},

'pe-imp': {
  title:'A transformada de um trem de impulsos é um trem de impulsos',
  what:'Imprime o espaçamento e o peso $2\\pi/T$ da transformada de $\\sum_k\\delta(t-kT)$ para $T=1$ e $T=2$.',
  try:'Preveja os dois números para $T=4$ antes de executar.',
  out:'T=1: espaçamento = 6.2832   peso = 6.2832\nT=1: espaçamento*T = 6.2832\nT=2: espaçamento = 3.1416   peso = 3.1416\nT=2: espaçamento*T = 6.2832',
  m:`% trem de impulsos, período T: espaçamento = peso = 2*pi/T
for T = [1 2]
    v = 2*pi/T;
    fprintf('T=%d: espaçamento = %.4f   peso = %.4f\\n', T, v, v)
    fprintf('T=%d: espaçamento*T = %.4f\\n', T, v*T)
end

k = -4:4; T = 1;
stem(k*2*pi/T, (2*pi/T)*ones(size(k)), 'filled'), grid on
xlabel('frequência (rad/s)'), ylabel('X(jw)')
xticks(pi*(-8:4:8)); xticklabels({'-8\\pi','-4\\pi','0','4\\pi','8\\pi'})`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# trem de impulsos, período T: espaçamento = peso = 2*pi/T
for T in [1, 2]:
    v = 2*np.pi/T
    print(f'T={T}: espaçamento = {v:.4f}   peso = {v:.4f}')
    print(f'T={T}: espaçamento*T = {v*T:.4f}')

k = np.arange(-4, 5); T = 1
plt.stem(k*2*np.pi/T, (2*np.pi/T)*np.ones(k.size))
plt.xlabel(r'$\\omega$'); plt.ylabel(r'$X(j\\omega)$')
plt.xticks(np.pi*np.arange(-8, 9, 4), [r'$-8\\pi$', r'$-4\\pi$', '0', r'$4\\pi$', r'$8\\pi$'])
plt.grid(True)
plt.show()`},

'pp-shift': {
  title:'Um deslocamento no tempo não altera a magnitude',
  what:'Atrasa o pulso $|t|<1$ de $t_0=3$ e verifica, em $\\omega=1$, que $|X(j\\omega)|$ não muda. A fase ganha $-\\omega t_0$.',
  try:'Preveja a variação de fase em $\\omega=2$ antes de executar.',
  out:'diferença de magnitude = 0.0000\nvariação de fase = -3.0000',
  m:`% x(t) = 1 em |t| < 1, atrasado de t0 = 3, verificado em w = 1
T1 = 1;  t0 = 3;  w = 1;
dt = 1e-4;
t  = -10:dt:10;
x  = double(abs(t) < T1);
y  = double(abs(t - t0) < T1);

Xx = sum(x .* exp(-1j*w*t)) * dt;
Xy = sum(y .* exp(-1j*w*t)) * dt;
fprintf('diferença de magnitude = %.4f\\n', abs(abs(Xy) - abs(Xx)))
fprintf('variação de fase = %.4f\\n', -w*t0)

plot(t, x, t, y, 'LineWidth', 1.5), xlim([-3 6]), grid on
xlabel('t'), legend('x(t)', 'x(t-t_0)')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x(t) = 1 em |t| < 1, atrasado de t0 = 3, verificado em w = 1
T1, t0, w = 1, 3, 1
dt = 1e-4
t = np.arange(-10, 10, dt)
x = (np.abs(t) < T1).astype(float)
y = (np.abs(t - t0) < T1).astype(float)

Xx = np.sum(x * np.exp(-1j*w*t)) * dt
Xy = np.sum(y * np.exp(-1j*w*t)) * dt
print(f'diferença de magnitude = {abs(abs(Xy) - abs(Xx)):.4f}')
print(f'variação de fase = {-w*t0:.4f}')

plt.plot(t, x, t, y, linewidth=1.5)
plt.xlim(-3, 6)
plt.xlabel(r'$t$'); plt.legend(['x(t)', 'x(t-t_0)'])
plt.grid(True)
plt.show()`},

'pp-scale': {
  title:'Mudança de escala no tempo: metade da altura, o dobro da largura',
  what:'Aplica à banda $|\\omega|<2\\pi$ a mudança de escala $x(2t)\\leftrightarrow0.5X(j\\omega/2)$ e verifica a nova borda da banda $4\\pi$ e a altura $0.5$.',
  try:'Mude o fator de escala para $0.5$. Preveja a nova borda da banda antes de executar.',
  out:'nova altura = 0.5000\nnova borda da banda = 12.5664',
  m:`% X(jw) = 1 em |w| < 2*pi: escala x(2t) -> 0.5*X(jw/2)
a = 2;  W = 2*pi;
newHeight = 1/abs(a);
newEdge   = a*W;
fprintf('nova altura = %.4f\\n', newHeight)
fprintf('nova borda da banda = %.4f\\n', newEdge)

w = linspace(-15, 15, 1000);
plot(w, newHeight*(abs(w) < newEdge), 'LineWidth', 1.5), grid on
xlabel('frequência (rad/s)'), ylabel('0.5X(jw/2)')
xticks(pi*(-4:2:4)); xticklabels({'-4\\pi','-2\\pi','0','2\\pi','4\\pi'})`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# X(jw) = 1 em |w| < 2*pi: escala x(2t) -> 0.5*X(jw/2)
a, W = 2, 2*np.pi
newHeight = 1/abs(a)
newEdge = a*W
print(f'nova altura = {newHeight:.4f}')
print(f'nova borda da banda = {newEdge:.4f}')

w = np.linspace(-15, 15, 1000)
plt.plot(w, newHeight*(np.abs(w) < newEdge), linewidth=1.5)
plt.xlabel(r'$\\omega$'); plt.ylabel(r'$0.5X(j\\omega/2)$')
plt.xticks(np.pi*np.arange(-4, 5, 2), [r'$-4\\pi$', r'$-2\\pi$', '0', r'$2\\pi$', r'$4\\pi$'])
plt.grid(True)
plt.show()`},

'pp-parseval': {
  title:'Parseval para a exponencial unilateral',
  what:'Calcula a energia de $e^{-t}u(t)$ de duas formas: $\\int|x(t)|^2\\,dt$ e $(1/2\\pi)\\int|X(j\\omega)|^2\\,d\\omega$. As duas valem $0.5$.',
  try:'Mude a taxa de decaimento para $a=2$. Preveja a nova energia antes de executar.',
  out:'energia pelo tempo = 0.5001\nenergia pela frequência = 0.4999',
  m:`% x(t) = exp(-t) u(t): energia no tempo e na frequência, a = 1
a  = 1;
dt = 1e-4;
t  = 0:dt:30;
x  = exp(-a*t);
Et = sum(x.^2) * dt;
fprintf('energia pelo tempo = %.4f\\n', Et)

w  = -4000:0.02:4000;
Ef = sum(1./(a^2 + w.^2)) * 0.02 / (2*pi);
fprintf('energia pela frequência = %.4f\\n', Ef)

plot(t, x, 'LineWidth', 1.5), xlim([0 6]), grid on
xlabel('t'), ylabel('x(t)')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x(t) = exp(-t) u(t): energia no tempo e na frequência, a = 1
a = 1
dt = 1e-4
t = np.arange(0, 30, dt)
x = np.exp(-a*t)
Et = np.sum(x**2) * dt
print(f'energia pelo tempo = {Et:.4f}')

w = np.arange(-4000, 4000, 0.02)
Ef = np.sum(1/(a**2 + w**2)) * 0.02 / (2*np.pi)
print(f'energia pela frequência = {Ef:.4f}')

plt.plot(t, x, linewidth=1.5)
plt.xlim(0, 6)
plt.xlabel(r'$t$'); plt.ylabel(r'$x(t)$')
plt.grid(True)
plt.show()`},

'pp-shiftex': {
  title:'O valor na origem é a área',
  what:'Monta $x_3(t)=2x_1(t-4)+x_2(t-3)$ a partir de dois pulsos e compara $X_3(j0)=10$ com a área sombreada sob $x_3$.',
  try:'Preveja $X_3(j0)$ se o fator 2 na frente de $x_1$ passasse a 3.',
  out:'X3(j0) pela transformada = 9.9997\nX3(j0) pela área = 10.0000',
  m:`% x3(t) = 2*x1(t-4) + x2(t-3), x1 = rect(|t|<2), x2 = rect(|t|<1)
dt = 1e-4;
N  = round(12/dt);
t  = -2 + dt*(0:N-1);             % número de amostras explícito, igual ao do Python
x1 = double(abs(t-4) < 2);
x2 = double(abs(t-3) < 1);
x3 = 2*x1 + x2;

X3_0 = sum(x3) * dt;              % X3(j0) = integral de x3
fprintf('X3(j0) pela transformada = %.4f\\n', X3_0)
fprintf('X3(j0) pela área = %.4f\\n', 3*2 + 2*2)   % 3 em 2<t<4, 2 em 4<t<6

plot(t, x3, 'LineWidth', 1.5), grid on
xlabel('t'), ylabel('x_3(t)')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x3(t) = 2*x1(t-4) + x2(t-3), x1 = rect(|t|<2), x2 = rect(|t|<1)
dt = 1e-4
N = round(12/dt)
t = -2 + dt*np.arange(N)          # número de amostras explícito, igual ao do MATLAB
x1 = (np.abs(t-4) < 2).astype(float)
x2 = (np.abs(t-3) < 1).astype(float)
x3 = 2*x1 + x2

X3_0 = np.sum(x3) * dt            # X3(j0) = integral de x3
print(f'X3(j0) pela transformada = {X3_0:.4f}')
print(f'X3(j0) pela área = {3*2 + 2*2:.4f}')   # 3 em 2<t<4, 2 em 4<t<6

plt.plot(t, x3, linewidth=1.5)
plt.xlabel(r'$t$'); plt.ylabel(r'$x_3(t)$')
plt.grid(True)
plt.show()`},

'cv-exp': {
  title:'Convolução de duas exponenciais',
  what:'Calcula numericamente a convolução de $e^{-t}u(t)$ com $e^{-2t}u(t)$ e compara o resultado com $e^{-t}-e^{-2t}$, de pico $0.25$ em $t=\\ln2$.',
  try:'Mude a segunda taxa de decaimento para $b=3$. Preveja a nova posição do pico antes de executar.',
  out:'pico = 0.2500 em t = 0.6930\nmaior diferença = 0.0001',
  m:`% x(t) = exp(-t) u(t), h(t) = exp(-2t) u(t): y = x*h
a = 1;  b = 2;
dt = 1e-4;
t  = 0:dt:15;
x  = exp(-a*t);  h = exp(-b*t);
y  = conv(x, h) * dt;
ty = dt*(0:numel(y)-1);
[pk, idx] = max(y);
fprintf('pico = %.4f em t = %.4f\\n', pk, ty(idx))
yform = exp(-a*ty) - exp(-b*ty);
fprintf('maior diferença = %.4f\\n', max(abs(y(1:numel(ty)) - yform)))

plot(ty, y, 'LineWidth', 1.5), xlim([0 6]), grid on
xlabel('t'), ylabel('y(t)')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x(t) = exp(-t) u(t), h(t) = exp(-2t) u(t): y = x*h
a, b = 1, 2
dt = 1e-4
t = np.arange(0, 15, dt)
x = np.exp(-a*t); h = np.exp(-b*t)
y = np.convolve(x, h) * dt
ty = dt*np.arange(y.size)
idx = np.argmax(y)
print(f'pico = {y[idx]:.4f} em t = {ty[idx]:.4f}')
yform = np.exp(-a*ty) - np.exp(-b*ty)
print(f'maior diferença = {np.max(np.abs(y - yform)):.4f}')

plt.plot(ty, y, linewidth=1.5)
plt.xlim(0, 6)
plt.xlabel(r'$t$'); plt.ylabel(r'$y(t)$')
plt.grid(True)
plt.show()`},

'cv-lpf': {
  title:'Dois filtros passa-baixas ideais em cascata',
  what:'Multiplica $X(j\\omega)=2$ em $|\\omega|\\le4\\pi$ por $H(j\\omega)=3$ em $|\\omega|\\le2\\pi$ e verifica os três picos $x(0)=8$, $h(0)=6$, $y(0)=12$.',
  try:'Mude a altura do sistema para $H=5$. Preveja o novo pico da saída antes de executar.',
  out:'x(0) = 8.0000\nh(0) = 6.0000\ny(0) = 12.0000',
  m:`% X = 2 em |w|<=4pi, H = 3 em |w|<=2pi: cascata, picos = área/(2*pi)
Ax = 2;  Wx = 4*pi;
Ah = 3;  Wh = 2*pi;
Ay = Ax*Ah;  Wy = min(Wx, Wh);

x0 = Ax*2*Wx/(2*pi);
h0 = Ah*2*Wh/(2*pi);
y0 = Ay*2*Wy/(2*pi);
fprintf('x(0) = %.4f\\n', x0)
fprintf('h(0) = %.4f\\n', h0)
fprintf('y(0) = %.4f\\n', y0)

w = linspace(-15, 15, 1000);
plot(w, Ay*(abs(w) <= Wy), 'LineWidth', 1.5), grid on
xlabel('frequência (rad/s)'), ylabel('Y(jw)')
xticks(pi*(-4:2:4)); xticklabels({'-4\\pi','-2\\pi','0','2\\pi','4\\pi'})`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# X = 2 em |w|<=4pi, H = 3 em |w|<=2pi: cascata, picos = área/(2*pi)
Ax, Wx = 2, 4*np.pi
Ah, Wh = 3, 2*np.pi
Ay, Wy = Ax*Ah, min(Wx, Wh)

x0 = Ax*2*Wx/(2*np.pi)
h0 = Ah*2*Wh/(2*np.pi)
y0 = Ay*2*Wy/(2*np.pi)
print(f'x(0) = {x0:.4f}')
print(f'h(0) = {h0:.4f}')
print(f'y(0) = {y0:.4f}')

w = np.linspace(-15, 15, 1000)
plt.plot(w, Ay*(np.abs(w) <= Wy), linewidth=1.5)
plt.xlabel(r'$\\omega$'); plt.ylabel(r'$Y(j\\omega)$')
plt.xticks(np.pi*np.arange(-4, 5, 2), [r'$-4\\pi$', r'$-2\\pi$', '0', r'$2\\pi$', r'$4\\pi$'])
plt.grid(True)
plt.show()`},

'cv-am': {
  title:'Modulação em amplitude, de produto para soma',
  what:'Modula $\\cos(\\pi t)$ pela portadora $\\cos(4\\pi t)$ e verifica as frequências das duas bandas laterais, $3\\pi$ e $5\\pi$, cada uma com peso $\\pi/2$.',
  try:'Mude a portadora para $\\cos(6\\pi t)$. Preveja as novas frequências das bandas laterais.',
  out:'bandas laterais em 9.4248 e 15.7080\npeso em 9.4248 = 1.5708\npeso em 15.7080 = 1.5708',
  m:`% x(t) = cos(pi t), portadora cos(4 pi t): bandas laterais pela identidade produto-soma
wm = pi;  wc = 4*pi;
fprintf('bandas laterais em %.4f e %.4f\\n', wc - wm, wc + wm)
fprintf('peso em %.4f = %.4f\\n', wc - wm, pi/2)
fprintf('peso em %.4f = %.4f\\n', wc + wm, pi/2)

t = linspace(-2, 2, 2000);
z = cos(wm*t) .* cos(wc*t);
plot(t, z, 'LineWidth', 1.5), grid on
xlabel('t'), ylabel('z(t)')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x(t) = cos(pi t), portadora cos(4 pi t): bandas laterais pela identidade produto-soma
wm, wc = np.pi, 4*np.pi
print(f'bandas laterais em {wc - wm:.4f} e {wc + wm:.4f}')
print(f'peso em {wc - wm:.4f} = {np.pi/2:.4f}')
print(f'peso em {wc + wm:.4f} = {np.pi/2:.4f}')

t = np.linspace(-2, 2, 2000)
z = np.cos(wm*t) * np.cos(wc*t)
plt.plot(t, z, linewidth=1.5)
plt.xlabel(r'$t$'); plt.ylabel(r'$z(t)$')
plt.grid(True)
plt.show()`},

'cv-sinc2': {
  title:'O quadrado de uma sinc e o triângulo da sua transformada',
  what:'Calcula $z(t)=\\sin(2\\pi t)/(\\pi t)$ ao quadrado em $t=0$, $z(0)=4$, e mostra o triângulo formado pela sua transformada, com vértice $2$.',
  try:'Mude a borda da banda para $\\pi$ em vez de $2\\pi$. Preveja o novo valor $z(0)$.',
  out:'z(0) = 4.0000\nvértice do triângulo = 2.0000',
  m:`% z(t) = [sin(2 pi t)/(pi t)]^2: z(0) e o vértice do triângulo na frequência
W = 2*pi;
z0 = (W/pi)^2;
fprintf('z(0) = %.4f\\n', z0)
apex = W/pi;
fprintf('vértice do triângulo = %.4f\\n', apex)

t = linspace(-3, 3, 3000); t(t==0) = 1e-9;
z = (sin(W*t)./(pi*t)).^2;
plot(t, z, 'LineWidth', 1.5), grid on
xlabel('t'), ylabel('z(t)')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# z(t) = [sin(2 pi t)/(pi t)]^2: z(0) e o vértice do triângulo na frequência
W = 2*np.pi
z0 = (W/np.pi)**2
print(f'z(0) = {z0:.4f}')
apex = W/np.pi
print(f'vértice do triângulo = {apex:.4f}')

t = np.linspace(-3, 3, 3000)
t = np.where(t == 0, 1e-9, t)
z = (np.sin(W*t)/(np.pi*t))**2
plt.plot(t, z, linewidth=1.5)
plt.xlabel(r'$t$'); plt.ylabel(r'$z(t)$')
plt.grid(True)
plt.show()`},

'de-h': {
  title:'A resposta em frequência de uma equação diferencial',
  what:'Monta $H(j\\omega)=(j\\omega+2)/((j\\omega+1)(j\\omega+3))$ a partir da equação diferencial desta seção e imprime $H(j0)$, $|H(j1)|$ e $\\angle H(j1)$.',
  try:'Preveja $H(j0)$ pela fórmula antes de executar: faça $\\omega=0$.',
  out:'H(j0) = 0.6667\n|H(j1)| = 0.5000\nângulo H(j1) = -0.6435\n|H(j100)| = 0.0100',
  m:`% H(jw) = (jw+2) / ((jw+1)(jw+3)), de y'' + 4y' + 3y = x' + 2x
H = @(w) (1j*w + 2) ./ ((1j*w + 1) .* (1j*w + 3));
fprintf('H(j0) = %.4f\\n', real(H(0)))
fprintf('|H(j1)| = %.4f\\n', abs(H(1)))
fprintf('ângulo H(j1) = %.4f\\n', angle(H(1)))
fprintf('|H(j100)| = %.4f\\n', abs(H(100)))

w = linspace(-10, 10, 1000);
plot(w, abs(H(w)), 'LineWidth', 1.5), grid on
xlabel('frequência (rad/s)'), ylabel('|H(jw)|')
xticks(pi*(-3:3)); xticklabels({'-3\\pi','-2\\pi','-\\pi','0','\\pi','2\\pi','3\\pi'})`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# H(jw) = (jw+2) / ((jw+1)(jw+3)), de y'' + 4y' + 3y = x' + 2x
def H(w):
    return (1j*w + 2) / ((1j*w + 1) * (1j*w + 3))

print(f'H(j0) = {H(0).real:.4f}')
print(f'|H(j1)| = {abs(H(1)):.4f}')
print(f'ângulo H(j1) = {np.angle(H(1)):.4f}')
print(f'|H(j100)| = {abs(H(100)):.4f}')

w = np.linspace(-10, 10, 1000)
plt.plot(w, np.abs(H(w)), linewidth=1.5)
plt.xlabel(r'$\\omega$'); plt.ylabel(r'$|H(j\\omega)|$')
plt.xticks(np.pi*np.arange(-3, 4), [r'$-3\\pi$', r'$-2\\pi$', r'$-\\pi$', '0', r'$\\pi$', r'$2\\pi$', r'$3\\pi$'])
plt.grid(True)
plt.show()`},

'de-simple': {
  title:'Frações parciais com polos simples',
  what:'Decompõe $H(j\\omega)=(j\\omega+2)/((j\\omega+1)(j\\omega+3))$ pela regra do encobrimento, $A=B=0.5$, e verifica numericamente que $\\int_0^\\infty h(t)\\,dt=2/3$.',
  try:'Preveja $h(0)$ a partir de $A+B$ antes de executar.',
  out:'A = 0.5000, B = 0.5000\nárea = 0.6667',
  m:`% H(jw) = (jw+2)/((jw+1)(jw+3)) = A/(jw+1) + B/(jw+3)
% encobrimento: A = (s+2)/(s+3) em s=-1, B = (s+2)/(s+1) em s=-3
A = (-1+2)/(-1+3);
B = (-3+2)/(-3+1);
fprintf('A = %.4f, B = %.4f\\n', A, B)

dt = 1e-4;  t = 0:dt:30;
h  = A*exp(-t) + B*exp(-3*t);
fprintf('área = %.4f\\n', sum(h)*dt)

plot(t, h, 'LineWidth', 1.5), xlim([0 6]), grid on
xlabel('t'), ylabel('h(t)')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# H(jw) = (jw+2)/((jw+1)(jw+3)) = A/(jw+1) + B/(jw+3)
# encobrimento: A = (s+2)/(s+3) em s=-1, B = (s+2)/(s+1) em s=-3
A = (-1+2)/(-1+3)
B = (-3+2)/(-3+1)
print(f'A = {A:.4f}, B = {B:.4f}')

dt = 1e-4; t = np.arange(0, 30, dt)
h = A*np.exp(-t) + B*np.exp(-3*t)
print(f'área = {np.sum(h)*dt:.4f}')

plt.plot(t, h, linewidth=1.5)
plt.xlim(0, 6)
plt.xlabel(r'$t$'); plt.ylabel(r'$h(t)$')
plt.grid(True)
plt.show()`},

'de-repeat': {
  title:'Um polo repetido traz um fator $t$',
  what:'Monta $y(t)=0.25e^{-t}+0.5te^{-t}-0.25e^{-3t}$ a partir do exemplo com polo repetido, verifica que $y(0)=0$ e confere o resultado por convolução direta.',
  try:'Preveja $y(0)$ se o último coeficiente fosse $+0.25$ em vez de $-0.25$.',
  out:'y(0) = 0.0000\nmaior diferença em relação à convolução = 0.0001',
  m:`% y(t) = 0.25 exp(-t) + 0.5 t exp(-t) - 0.25 exp(-3t)
dt = 1e-4;  t = 0:dt:15;
y  = 0.25*exp(-t) + 0.5*t.*exp(-t) - 0.25*exp(-3*t);
fprintf('y(0) = %.4f\\n', y(1))

x = exp(-t);                          % x(t) = exp(-t) u(t)
h = 0.5*exp(-t) + 0.5*exp(-3*t);      % h(t) do exemplo com polos simples
yc = conv(x, h) * dt;
yc = yc(1:numel(t));
fprintf('maior diferença em relação à convolução = %.4f\\n', max(abs(y - yc)))

plot(t, y, 'LineWidth', 1.5), xlim([0 6]), grid on
xlabel('t'), ylabel('y(t)')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# y(t) = 0.25 exp(-t) + 0.5 t exp(-t) - 0.25 exp(-3t)
dt = 1e-4; t = np.arange(0, 15, dt)
y = 0.25*np.exp(-t) + 0.5*t*np.exp(-t) - 0.25*np.exp(-3*t)
print(f'y(0) = {y[0]:.4f}')

x = np.exp(-t)                        # x(t) = exp(-t) u(t)
h = 0.5*np.exp(-t) + 0.5*np.exp(-3*t) # h(t) do exemplo com polos simples
yc = np.convolve(x, h) * dt
yc = yc[:t.size]
print(f'maior diferença em relação à convolução = {np.max(np.abs(y - yc)):.4f}')

plt.plot(t, y, linewidth=1.5)
plt.xlim(0, 6)
plt.xlabel(r'$t$'); plt.ylabel(r'$y(t)$')
plt.grid(True)
plt.show()`},

'de-ode': {
  title:'Simulando a equação diferencial passo a passo no tempo',
  what:'Avança no tempo a equação diferencial $\\ddot{y}+4\\dot{y}+3y=\\dot{x}+2x$, escrita como sistema em espaço de estados, com um pulso estreito na entrada. Compara o resultado com a resposta ao impulso $h(t)=0.5e^{-t}+0.5e^{-3t}$.',
  try:'Preveja se um pulso de entrada mais estreito aproxima a simulação de $h(t)$.',
  out:'maior diferença em relação a h(t) = 0.0032',
  m:`% y'' + 4y' + 3y = x' + 2x, como z1' = z2 + x, z2' = -3z1 - 4z2 - 2x, y = z1
a1 = 4;  a0 = 3;  b1 = 1;  b0 = 2;  c1 = b0 - a1*b1;
dt = 1e-4;  N = round(15/dt);
t  = (0:N-1)*dt;
eps_ = 0.01;
x  = double(t < eps_) / eps_;         % um pulso estreito que aproxima um impulso

y = zeros(1, N);  z1 = 0;  z2 = 0;
for n = 1:N
    y(n) = z1;
    dz1 = z2 + b1*x(n);
    dz2 = -a0*z1 - a1*z2 + c1*x(n);
    z1 = z1 + dz1*dt;
    z2 = z2 + dz2*dt;
end

h = 0.5*exp(-t) + 0.5*exp(-3*t);
fprintf('maior diferença em relação a h(t) = %.4f\\n', max(abs(y(t>0.5) - h(t>0.5))))

plot(t, y, t, h, '--', 'LineWidth', 1.5), xlim([0 6]), grid on
xlabel('t'), legend('y(t) simulado', 'h(t)')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# y'' + 4y' + 3y = x' + 2x, como z1' = z2 + x, z2' = -3z1 - 4z2 - 2x, y = z1
a1, a0, b1, b0 = 4, 3, 1, 2; c1 = b0 - a1*b1
dt = 1e-4; N = round(15/dt)
t = np.arange(N)*dt; eps_ = 0.01
x = (t < eps_).astype(float) / eps_   # um pulso estreito que aproxima um impulso
y = np.zeros(N); z1, z2 = 0.0, 0.0
for n in range(N):
    y[n] = z1
    dz1 = z2 + b1*x[n]; dz2 = -a0*z1 - a1*z2 + c1*x[n]
    z1 += dz1*dt; z2 += dz2*dt

h = 0.5*np.exp(-t) + 0.5*np.exp(-3*t)
d = np.max(np.abs(y[t>0.5] - h[t>0.5]))
print(f'maior diferença em relação a h(t) = {d:.4f}')

plt.plot(t, y, t, h, '--', linewidth=1.5)
plt.xlim(0, 6); plt.xlabel(r'$t$'); plt.legend(['y(t) simulado', 'h(t)']); plt.grid(True)
plt.show()`}

};
