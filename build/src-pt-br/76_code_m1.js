/* ==========================================================================
   Code for Module 1: programs in MATLAB and Python
   One entry a program, keyed by a short name. Each program draws a signal
   from the section and prints the number the section computes, with the same
   wording in both languages, so `out` is one text for both. MATLAB uses no
   toolbox; Python uses NumPy and Matplotlib only.
   `title`, `what` and `try` are student text and go through md(); the code
   is plain text. Each section closes with a code page (`CODE_BANKS_M1`) that
   pages through its programs.
   verify/code_check.py runs every entry in both languages and compares what
   it prints with `out`.
   ========================================================================== */
const CODE_BANKS_M1 = {
  'm1-code-energy':   ['energy-pulse', 'power-cos', 'power-const-dt'],
  'm1-code-ops':      ['ops-shift', 'ops-dt', 'ops-scale', 'ops-combined'],
  'm1-code-periodic': ['periodic-sum', 'evenodd-parts', 'evenodd-dt'],
  'm1-code-impulse':  ['impulse-diff-sum', 'impulse-dt-sift', 'impulse-ct-sift'],
  'm1-code-cexp':     ['cexp-ct-period', 'cexp-envelope', 'cexp-dt-period', 'cexp-dt-aperiodic']
};

const CODE_M1 = {

'power-cos': {
  title:'Potência média de $\\cos(2t)$',
  what:'Calcula a energia $E_T$ de $x(t)=\\cos(2t)$ na janela $[-T,T]$ e a potência média $E_T/2T$ para janelas cada vez mais longas.',
  try:'Use $3\\cos(2t)$. Preveja a potência média para $T$ grande antes de executar.',
  out:'T =    1   E_T =   0.81   P_T = 0.405\nT =   10   E_T =  10.19   P_T = 0.509\nT =  100   E_T =  99.79   P_T = 0.499',
  m:`% x(t) = cos(2t): a energia em [-T, T] cresce, a potência média se estabiliza
dt = 1e-4;
for T = [1 10 100]
    t  = -T:dt:T;
    ET = sum(abs(cos(2*t)).^2) * dt;
    fprintf('T = %4g   E_T = %6.2f   P_T = %.3f\\n', T, ET, ET/(2*T))
end

t = -5:dt:5;
plot(t, cos(2*t), 'LineWidth', 1.5), grid on
xlabel('t'), ylabel('x(t)')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x(t) = cos(2t): a energia em [-T, T] cresce, a potência média se estabiliza
dt = 1e-4
for T in [1, 10, 100]:
    t = np.arange(-T, T + dt/2, dt)
    ET = np.sum(np.abs(np.cos(2*t))**2) * dt
    print(f'T = {T:4g}   E_T = {ET:6.2f}   P_T = {ET/(2*T):.3f}')

t = np.arange(-5, 5 + dt/2, dt)
plt.plot(t, np.cos(2*t), linewidth=1.5)
plt.xlabel(r'$t$')
plt.ylabel(r'$x(t)$')
plt.grid(True)
plt.show()`},

'power-const-dt': {
  title:'Uma sequência constante',
  what:'Toma $x[n]=4$ para todo $n$ e calcula a energia $E_N$ em $-N\\le n\\le N$ e a potência média $E_N/(2N+1)$.',
  try:'Use $x[n]=(1/2)^n$ para $n\\ge 0$ e $0$ nos demais. Preveja o que acontece com $E_N$ e com a potência quando $N$ cresce.',
  out:'N =   10   E_N =    336   P_N = 16.00\nN =  100   E_N =   3216   P_N = 16.00\nN = 1000   E_N =  32016   P_N = 16.00',
  m:`% x[n] = 4 para todo n
for N = [10 100 1000]
    n  = -N:N;
    x  = 4 * ones(size(n));
    EN = sum(abs(x).^2);
    fprintf('N = %4d   E_N = %6d   P_N = %.2f\\n', N, EN, EN/(2*N + 1))
end

n = -10:10;
stem(n, 4*ones(size(n)), 'filled'), grid on
xlabel('n'), ylabel('x[n]')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x[n] = 4 para todo n
for N in [10, 100, 1000]:
    n = np.arange(-N, N + 1)
    x = 4 * np.ones(n.size)
    EN = np.sum(np.abs(x)**2)
    print(f'N = {N:4d}   E_N = {EN:6.0f}   P_N = {EN/(2*N + 1):.2f}')

n = np.arange(-10, 11)
plt.stem(n, 4*np.ones(n.size))
plt.xlabel(r'$n$')
plt.ylabel(r'$x[n]$')
plt.grid(True)
plt.show()`},

'periodic-sum': {
  title:'O período de uma soma',
  what:'Soma dois cossenos de períodos 3 e 4, testa $T=0.5,1,1.5,\\dots$ e fica com o primeiro $T$ tal que $x(t+T)=x(t)$ para todo $t$.',
  try:'Mude o segundo período de 4 para 5. Preveja $T_0$ antes de executar.',
  out:'T0 = 12',
  m:`% x(t) = cos(2*pi*t/3) + cos(2*pi*t/4): períodos 3 e 4
x = @(t) cos(2*pi*t/3) + cos(2*pi*t/4);
t = linspace(0, 24, 2401);

% o primeiro T candidato que repete x em todo t
for T = 0.5:0.5:24
    if max(abs(x(t + T) - x(t))) < 1e-9, break, end
end
fprintf('T0 = %g\\n', T)

plot(t, x(t), 'LineWidth', 1.5), grid on
xlabel('t'), ylabel('x(t)')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x(t) = cos(2*pi*t/3) + cos(2*pi*t/4): períodos 3 e 4
def x(t):
    return np.cos(2*np.pi*t/3) + np.cos(2*np.pi*t/4)

t = np.linspace(0, 24, 2401)

# o primeiro T candidato que repete x em todo t
T0 = next(T for T in np.arange(0.5, 24.5, 0.5)
          if np.max(np.abs(x(t + T) - x(t))) < 1e-9)
print(f'T0 = {T0:g}')

plt.plot(t, x(t), linewidth=1.5)
plt.xlabel(r'$t$')
plt.ylabel(r'$x(t)$')
plt.grid(True)
plt.show()`},

'evenodd-parts': {
  title:'Partes par e ímpar de um pulso',
  what:'Constrói $\\Ev\\{x(t)\\}$ e $\\Od\\{x(t)\\}$ para o pulso unitário em $0<t<1$ e verifica que a soma das duas devolve $x(t)$.',
  try:'Mova o pulso para $1<t<2$. Preveja a parte par em $t=1.5$ e em $t=-1.5$.',
  out:'Ev em t = 0.5: 0.50   Od em t = -0.5: -0.50\nmaior |Ev + Od - x| = 0',
  m:`% x(t) = 1 em 0 < t < 1, e 0 nos demais
x  = @(t) double(t > 0 & t < 1);
Ev = @(t) (x(t) + x(-t)) / 2;     % parte par
Od = @(t) (x(t) - x(-t)) / 2;     % parte ímpar

fprintf('Ev em t = 0.5: %.2f   Od em t = -0.5: %.2f\\n', Ev(0.5), Od(-0.5))
t = linspace(-2, 2, 4001);
fprintf('maior |Ev + Od - x| = %g\\n', max(abs(Ev(t) + Od(t) - x(t))))

subplot(3,1,1), plot(t, x(t)),  ylabel('x(t)')
subplot(3,1,2), plot(t, Ev(t)), ylabel('Ev')
subplot(3,1,3), plot(t, Od(t)), ylabel('Od'), xlabel('t')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x(t) = 1 em 0 < t < 1, e 0 nos demais
def x(t):
    return ((t > 0) & (t < 1)).astype(float)

def Ev(t): return (x(t) + x(-t)) / 2    # parte par
def Od(t): return (x(t) - x(-t)) / 2    # parte ímpar

print(f'Ev em t = 0.5: {Ev(np.array(0.5)):.2f}   Od em t = -0.5: {Od(np.array(-0.5)):.2f}')
t = np.linspace(-2, 2, 4001)
print(f'maior |Ev + Od - x| = {np.max(np.abs(Ev(t) + Od(t) - x(t))):g}')

fig, ax = plt.subplots(3, 1, sharex=True)
ax[0].plot(t, x(t));  ax[0].set_ylabel(r'$x(t)$')
ax[1].plot(t, Ev(t)); ax[1].set_ylabel(r'$\\mathcal{E}v$')
ax[2].plot(t, Od(t)); ax[2].set_ylabel(r'$\\mathcal{O}dd$')
ax[2].set_xlabel(r'$t$')
plt.show()`},

'evenodd-dt': {
  title:'Partes par e ímpar de uma sequência',
  what:'Toma $x[0]=1$, $x[1]=2$, $x[2]=3$ e lista as partes par e ímpar para $-2\\le n\\le 2$.',
  try:'Mude $x[0]$ para $5$. Preveja quais valores de cada parte mudam e quanto vale a parte ímpar em $n=0$.',
  out:'n  = -2 -1 0 1 2\nEv = 1.5 1 1 1 1.5\nOd = -1.5 -1 0 1 1.5',
  m:`% x[n] = 1, 2, 3 em n = 0, 1, 2, e 0 nos demais
x  = @(n) (n == 0)*1 + (n == 1)*2 + (n == 2)*3;
n  = -2:2;
xe = (x(n) + x(-n)) / 2;           % parte par
xo = (x(n) - x(-n)) / 2;           % parte ímpar

fprintf('n  =%s\\n', sprintf(' %g', n))
fprintf('Ev =%s\\n', sprintf(' %g', xe))
fprintf('Od =%s\\n', sprintf(' %g', xo))

subplot(2,1,1), stem(n, xe, 'filled'), ylabel('Ev')
subplot(2,1,2), stem(n, xo, 'filled'), ylabel('Od'), xlabel('n')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x[n] = 1, 2, 3 em n = 0, 1, 2, e 0 nos demais
def x(n):
    return (n == 0)*1 + (n == 1)*2 + (n == 2)*3

n = np.arange(-2, 3)
xe = (x(n) + x(-n)) / 2            # parte par
xo = (x(n) - x(-n)) / 2            # parte ímpar

print('n  =', *n)
print('Ev =', *[f'{v:g}' for v in xe])
print('Od =', *[f'{v:g}' for v in xo])

fig, ax = plt.subplots(2, 1, sharex=True)
ax[0].stem(n, xe); ax[0].set_ylabel(r'$\\mathcal{E}v$')
ax[1].stem(n, xo); ax[1].set_ylabel(r'$\\mathcal{O}dd$')
ax[1].set_xlabel(r'$n$')
plt.show()`},

'impulse-diff-sum': {
  title:'Soma cumulativa e primeira diferença',
  what:'Constrói $\\delta[n]$, toma sua soma cumulativa para obter $u[n]$ e depois a primeira diferença de $u[n]$ para recuperar $\\delta[n]$.',
  try:'Tome agora a soma cumulativa de $u[n]$. Preveja seu valor em $n=3$.',
  out:'n             = -5 -4 -3 -2 -1 0 1 2 3 4 5\nu[n]          = 0 0 0 0 0 1 1 1 1 1 1\nu[n] - u[n-1] = 0 0 0 0 0 1 0 0 0 0 0',
  m:`n = -5:5;
d = double(n == 0);          % delta[n]
u = cumsum(d);               % soma cumulativa: u[n]
du = u - [0, u(1:end-1)];    % primeira diferença: u[n] - u[n-1]

fprintf('n             =%s\\n', sprintf(' %g', n))
fprintf('u[n]          =%s\\n', sprintf(' %g', u))
fprintf('u[n] - u[n-1] =%s\\n', sprintf(' %g', du))

subplot(2,1,1), stem(n, u, 'filled'), ylabel('u[n]')
subplot(2,1,2), stem(n, du, 'filled'), ylabel('u[n] - u[n-1]'), xlabel('n')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

n = np.arange(-5, 6)
d = (n == 0).astype(int)     # delta[n]
u = np.cumsum(d)             # soma cumulativa: u[n]
du = u - np.r_[0, u[:-1]]    # primeira diferença: u[n] - u[n-1]

print('n             =', *n)
print('u[n]          =', *u)
print('u[n] - u[n-1] =', *du)

fig, ax = plt.subplots(2, 1, sharex=True)
ax[0].stem(n, u);  ax[0].set_ylabel(r'$u[n]$')
ax[1].stem(n, du); ax[1].set_ylabel(r'$u[n]-u[n-1]$')
ax[1].set_xlabel(r'$n$')
plt.show()`},

'impulse-dt-sift': {
  title:'Peneiramento em tempo discreto',
  what:'Multiplica $x[n]$ por $\\delta[n-2]$, o que preserva uma única amostra, e soma o produto para obter $x[2]$.',
  try:'Faça $n_0=1$. Preveja a sequência produto e a soma antes de executar.',
  out:'x[n] delta[n-2] = 0 0 0 3 0 0 0\nsoma = 3',
  m:`% x[n] = 1, 2, 3 em n = 0, 1, 2, e 0 nos demais
n  = -1:5;
x  = (n == 0)*1 + (n == 1)*2 + (n == 2)*3;
n0 = 2;
d  = double(n == n0);        % delta[n - n0]

p = x .* d;                  % o produto preserva só x[n0]
fprintf('x[n] delta[n-%d] =%s\\n', n0, sprintf(' %g', p))
fprintf('soma = %g\\n', sum(p))

stem(n, p, 'filled'), grid on
xlabel('n'), ylabel('x[n] \\delta[n-2]')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x[n] = 1, 2, 3 em n = 0, 1, 2, e 0 nos demais
n = np.arange(-1, 6)
x = (n == 0)*1 + (n == 1)*2 + (n == 2)*3
n0 = 2
d = (n == n0).astype(int)    # delta[n - n0]

p = x * d                    # o produto preserva só x[n0]
print(f'x[n] delta[n-{n0}] =', *p)
print('soma =', p.sum())

plt.stem(n, p)
plt.xlabel(r'$n$')
plt.ylabel(r'$x[n]\\,\\delta[n-2]$')
plt.grid(True)
plt.show()`},

'impulse-ct-sift': {
  title:'Peneiramento com um pulso cada vez mais estreito',
  what:'Substitui $\\delta(t-t_0)$ por um pulso de largura $\\varepsilon$ e altura $1/\\varepsilon$ centrado em $t_0=1$ e integra o produto de $x(t)=\\cos t$ por esse pulso à medida que $\\varepsilon$ diminui.',
  try:'Mova o pulso para $t_0=0$. Preveja o valor do qual as integrais se aproximam.',
  out:'eps = 0.50   integral = 0.535\neps = 0.10   integral = 0.540\neps = 0.01   integral = 0.540\nx(t0) = 0.540',
  m:`% x(t) = cos(t); o pulso tem largura eps, altura 1/eps, centro t0
dt = 1e-5;
t  = -2:dt:4;
t0 = 1;
for e = [0.5 0.1 0.01]
    d = double(abs(t - t0) < e/2);
    d = d / (sum(d) * dt);              % altura cerca de 1/eps, área exatamente 1
    I = sum(cos(t) .* d) * dt;
    fprintf('eps = %.2f   integral = %.3f\\n', e, I)
end
fprintf('x(t0) = %.3f\\n', cos(t0))

plot(t, cos(t), t, (abs(t - t0) < 0.25)/0.5, 'LineWidth', 1.5), grid on
xlabel('t'), legend('x(t)', 'pulso, eps = 0.5')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x(t) = cos(t); o pulso tem largura eps, altura 1/eps, centro t0
dt = 1e-5
t = np.arange(-2, 4 + dt/2, dt)
t0 = 1
for e in [0.5, 0.1, 0.01]:
    d = (np.abs(t - t0) < e/2).astype(float)
    d = d / (np.sum(d) * dt)            # altura cerca de 1/eps, área exatamente 1
    I = np.sum(np.cos(t) * d) * dt
    print(f'eps = {e:.2f}   integral = {I:.3f}')
print(f'x(t0) = {np.cos(t0):.3f}')

plt.plot(t, np.cos(t), t, (np.abs(t - t0) < 0.25)/0.5, linewidth=1.5)
plt.xlabel(r'$t$')
plt.legend([r'$x(t)$', r'pulso, $\\varepsilon=0.5$'])
plt.grid(True)
plt.show()`},

'cexp-ct-period': {
  title:'O período de $e^{j0.5\\pi t}$',
  what:'Traça as partes real e imaginária de $x(t)=e^{j0.5\\pi t}$, calcula $T_0=2\\pi/\\omega_0$ e verifica que $x(t+T_0)=x(t)$.',
  try:'Faça $\\omega_0=3\\pi$. Preveja $T_0$ antes de executar.',
  out:'T0 = 4\nmaior |x(t + T0) - x(t)| = 0.000',
  m:`% x(t) = exp(j*w0*t) com w0 = 0.5*pi rad/s
w0 = 0.5*pi;
x  = @(t) exp(1j*w0*t);
T0 = 2*pi / w0;
fprintf('T0 = %g\\n', T0)

t = linspace(0, 12, 1201);
fprintf('maior |x(t + T0) - x(t)| = %.3f\\n', max(abs(x(t + T0) - x(t))))

plot(t, real(x(t)), t, imag(x(t)), 'LineWidth', 1.5), grid on
xlabel('t'), legend('Re x(t)', 'Im x(t)')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x(t) = exp(j*w0*t) com w0 = 0.5*pi rad/s
w0 = 0.5*np.pi
def x(t):
    return np.exp(1j*w0*t)

T0 = 2*np.pi / w0
print(f'T0 = {T0:g}')

t = np.linspace(0, 12, 1201)
print(f'maior |x(t + T0) - x(t)| = {np.max(np.abs(x(t + T0) - x(t))):.3f}')

plt.plot(t, x(t).real, t, x(t).imag, linewidth=1.5)
plt.xlabel(r'$t$')
plt.legend([r'$\\mathrm{Re}\\,x(t)$', r'$\\mathrm{Im}\\,x(t)$'])
plt.grid(True)
plt.show()`},

'cexp-envelope': {
  title:'Uma senoide amortecida e sua envoltória',
  what:'Desenha $\\operatorname{Re}\\{x(t)\\}=Ae^{rt}\\cos(\\omega_0t)$ com $A=2$, $r=-0.5$, $\\omega_0=2\\pi$, dentro da envoltória $\\pm Ae^{rt}$.',
  try:'Faça $r=0.25$. Preveja o valor da envoltória em $t=2$ e depois execute.',
  out:'envoltória em t = 2: 0.736\ndentro da envoltória: sim',
  m:`% x(t) = A exp((r + j*w0) t), com A = 2, r = -0.5, w0 = 2*pi
A = 2;  r = -0.5;  w0 = 2*pi;
t   = linspace(0, 5, 2001);
x   = A * exp((r + 1j*w0) * t);
env = A * exp(r*t);

fprintf('envoltória em t = 2: %.3f\\n', A*exp(2*r))
inside = all(abs(real(x)) <= env + 1e-12);
fprintf('dentro da envoltória: %s\\n', string(inside).replace('true','sim').replace('false','não'))

plot(t, real(x), t, env, '--', t, -env, '--', 'LineWidth', 1.5), grid on
xlabel('t'), legend('Re x(t)', '+A e^{rt}', '-A e^{rt}')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x(t) = A exp((r + j*w0) t), com A = 2, r = -0.5, w0 = 2*pi
A, r, w0 = 2, -0.5, 2*np.pi
t = np.linspace(0, 5, 2001)
x = A * np.exp((r + 1j*w0) * t)
env = A * np.exp(r*t)

print(f'envoltória em t = 2: {A*np.exp(2*r):.3f}')
inside = np.all(np.abs(x.real) <= env + 1e-12)
print('dentro da envoltória:', 'sim' if inside else 'não')

plt.plot(t, x.real, t, env, '--', t, -env, '--', linewidth=1.5)
plt.xlabel(r'$t$')
plt.legend([r'$\\mathrm{Re}\\,x(t)$', r'$+Ae^{rt}$', r'$-Ae^{rt}$'])
plt.grid(True)
plt.show()`},

'cexp-dt-aperiodic': {
  title:'Uma sequência que nunca se repete',
  what:'Procura um período de $x[n]=\\cos(n)$ entre $N=1,\\dots,1000$. Aqui $\\omega_0/2\\pi=1/(2\\pi)$ é irracional, então nenhum $N$ serve.',
  try:'Troque $\\cos(n)$ por $\\cos(\\pi n/4)$. Preveja $N_0$ antes de executar.',
  out:'nenhum período até N = 1000',
  m:`% x[n] = cos(w0*n) com w0 = 1 rad/amostra
w0 = 1;
n  = 0:200;
x  = @(n) cos(w0*n);

N0 = 0;
for N = 1:1000
    if max(abs(x(n + N) - x(n))) < 1e-9, N0 = N; break, end
end
if N0 > 0, fprintf('N0 = %d\\n', N0)
else,      fprintf('nenhum período até N = 1000\\n')
end

stem(0:40, x(0:40), 'filled'), grid on
xlabel('n'), ylabel('x[n]')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x[n] = cos(w0*n) com w0 = 1 rad/amostra
w0 = 1
n = np.arange(0, 201)
def x(n):
    return np.cos(w0*n)

N0 = next((N for N in range(1, 1001)
           if np.max(np.abs(x(n + N) - x(n))) < 1e-9), 0)
print(f'N0 = {N0}' if N0 else 'nenhum período até N = 1000')

m = np.arange(0, 41)
plt.stem(m, x(m))
plt.xlabel(r'$n$')
plt.ylabel(r'$x[n]$')
plt.grid(True)
plt.show()`},

'ops-shift': {
  title:'Deslocando um triângulo',
  what:'Desenha o triângulo $x(t)$ e a cópia deslocada $x(t-t_0)$ e depois encontra onde fica o pico da cópia.',
  try:'Faça $t_0=-2$. Preveja para onde o pico se move e depois execute.',
  out:'o pico de x(t - 3) está em t = 3.00',
  m:`% x(t): um triângulo de altura 1 em -1 <= t <= 1
x = @(t) max(1 - abs(t), 0);

t  = linspace(-5, 5, 1001);
t0 = 3;                          % atraso de t0 segundos
y  = x(t - t0);

[~, k] = max(y);
fprintf('o pico de x(t - %g) está em t = %.2f\\n', t0, t(k))

plot(t, x(t), t, y, 'LineWidth', 1.5), grid on
xlabel('t'), legend('x(t)', 'x(t - t_0)')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x(t): um triângulo de altura 1 em -1 <= t <= 1
def x(t):
    return np.maximum(1 - np.abs(t), 0)

t = np.linspace(-5, 5, 1001)
t0 = 3                           # atraso de t0 segundos
y = x(t - t0)

k = np.argmax(y)
print(f'o pico de x(t - {t0:g}) está em t = {t[k]:.2f}')

plt.plot(t, x(t), t, y, linewidth=1.5)
plt.xlabel(r'$t$')
plt.legend([r'$x(t)$', r'$x(t-t_0)$'])
plt.grid(True)
plt.show()`},

'ops-dt': {
  title:'Deslocamento e reflexão em tempo discreto',
  what:'Constrói $x[n]=1-n/4$ para $n=0,\\dots,3$ e depois lista onde $x[n-2]$ e $x[-n]$ são não nulos.',
  try:'Mude o deslocamento para $x[n+1]$. Preveja primeiro suas amostras não nulas.',
  out:'x[n-2] é não nulo para n = 2 3 4 5\nx[-n]  é não nulo para n = -3 -2 -1 0',
  m:`% x[n] = 1 - n/4 para n = 0, 1, 2, 3, e 0 nos demais
x = @(n) (1 - n/4) .* (n >= 0 & n <= 3);

n  = -7:7;
n0 = 2;
y  = x(n - n0);                  % desloca n0 para a direita
r  = x(-n);                      % reflete

fprintf('x[n-%d] é não nulo para n =%s\\n', n0, sprintf(' %d', n(y ~= 0)))
fprintf('x[-n]  é não nulo para n =%s\\n', sprintf(' %d', n(r ~= 0)))

subplot(3,1,1), stem(n, x(n), 'filled'), ylabel('x[n]')
subplot(3,1,2), stem(n, y, 'filled'), ylabel('x[n-2]')
subplot(3,1,3), stem(n, r, 'filled'), ylabel('x[-n]'), xlabel('n')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x[n] = 1 - n/4 para n = 0, 1, 2, 3, e 0 nos demais
def x(n):
    return (1 - n/4) * ((n >= 0) & (n <= 3))

n = np.arange(-7, 8)
n0 = 2
y = x(n - n0)                    # desloca n0 para a direita
r = x(-n)                        # reflete

print(f'x[n-{n0}] é não nulo para n =', *n[y != 0])
print('x[-n]  é não nulo para n =', *n[r != 0])

fig, ax = plt.subplots(3, 1, sharex=True)
ax[0].stem(n, x(n)); ax[0].set_ylabel(r'$x[n]$')
ax[1].stem(n, y);    ax[1].set_ylabel(r'$x[n-2]$')
ax[2].stem(n, r);    ax[2].set_ylabel(r'$x[-n]$')
ax[2].set_xlabel(r'$n$')
plt.show()`},

'ops-scale': {
  title:'Comprimindo um pulso',
  what:'Desenha o pulso em $1\\le t\\le 3$ e $x(at)$ e imprime o intervalo em que $x(at)$ é não nulo.',
  try:'Faça $a=0.5$. Preveja o novo intervalo e sua largura e depois execute.',
  out:'x(2t) é não nulo para 0.50 <= t <= 1.50, largura 1.00',
  m:`% x(t) = 1 em 1 <= t <= 3, e 0 nos demais
x = @(t) double(t >= 1 & t <= 3);

a = 2;                           % a > 1 comprime, a < 1 expande
t = linspace(-1, 7, 1601);

% x(at) vale 1 onde 1 <= a*t <= 3, ou seja, 1/a <= t <= 3/a
lo = 1/a;  hi = 3/a;
fprintf('x(%gt) é não nulo para %.2f <= t <= %.2f, largura %.2f\\n', a, lo, hi, hi - lo)

plot(t, x(t), t, x(a*t), 'LineWidth', 1.5), grid on
ylim([-0.2 1.4]), xlabel('t'), legend('x(t)', 'x(at)')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x(t) = 1 em 1 <= t <= 3, e 0 nos demais
def x(t):
    return ((t >= 1) & (t <= 3)).astype(float)

a = 2                            # a > 1 comprime, a < 1 expande
t = np.linspace(-1, 7, 1601)

# x(at) vale 1 onde 1 <= a*t <= 3, ou seja, 1/a <= t <= 3/a
lo, hi = 1/a, 3/a
print(f'x({a:g}t) é não nulo para {lo:.2f} <= t <= {hi:.2f}, largura {hi - lo:.2f}')

plt.plot(t, x(t), t, x(a*t), linewidth=1.5)
plt.ylim(-0.2, 1.4)
plt.xlabel(r'$t$')
plt.legend([r'$x(t)$', r'$x(at)$'])
plt.grid(True)
plt.show()`},

'energy-pulse': {
  title:'Energia e potência de um pulso',
  what:'Calcula a energia total de $x(t)=1$ em $0\\le t\\le 1$ como uma soma e a potência média em janelas cada vez mais longas.',
  try:'Dobre a altura do pulso. Preveja $E_\\infty$ antes de executar.',
  out:'E = 1.000\nP = 0.0500  0.0050  0.0005',
  m:`% x(t) = 1 em 0 <= t <= 1, e 0 nos demais
dt = 1e-4;
t  = -2:dt:3;
x  = double(t >= 0 & t <= 1);
% Energia total: a integral de |x(t)|^2, como uma soma
E = sum(abs(x).^2) * dt;
fprintf('E = %.3f\\n', E)

% Potência média em [-T, T]: a integral vale E para todo T >= 1
T = [10 100 1000];
P = E ./ (2*T);
fprintf('P = %.4f  %.4f  %.4f\\n', P)

plot(t, x, 'LineWidth', 1.5), grid on
xlabel('t'), ylabel('x(t)')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x(t) = 1 em 0 <= t <= 1, e 0 nos demais
dt = 1e-4
t = np.arange(-2, 3 + dt, dt)
x = ((t >= 0) & (t <= 1)).astype(float)
# Energia total: a integral de |x(t)|^2, como uma soma
E = np.sum(np.abs(x)**2) * dt
print(f'E = {E:.3f}')

# Potência média em [-T, T]: a integral vale E para todo T >= 1
T = np.array([10, 100, 1000])
P = E / (2*T)
print('P = ' + '  '.join(f'{p:.4f}' for p in P))

plt.plot(t, x, linewidth=1.5)
plt.xlabel(r'$t$')
plt.ylabel(r'$x(t)$')
plt.grid(True)
plt.show()`},

'ops-combined': {
  title:'Traçando $x(3t-5)$',
  what:'Desenha $x(t)$ e $y(t)=x(3t-5)$ e leva cada vértice $c$ de $x(t)$ ao instante $t=(c+5)/3$.',
  try:'Mude o argumento para $x(2t+1)$. Preveja onde caem os vértices e depois execute.',
  out:'os vértices caem em t = 1.0000  1.6667  2.3333  3.0000',
  m:`% x(t), o sinal tracejado do slide
x = @(t) 1*(t >= -2 & t < 0) + 2*(t >= 0 & t < 2) ...
       + (4 - t).*(t >= 2 & t < 4);

t = linspace(-3, 10, 2601);
y = x(3*t - 5);            % desloca 5 para a direita e comprime por 3

% Cada vértice c de x(t) cai onde 3t - 5 = c
c  = [-2 0 2 4];
tc = (c + 5) / 3;
fprintf('os vértices caem em t = %.4f  %.4f  %.4f  %.4f\\n', tc)

plot(t, x(t), '--', t, y, 'LineWidth', 1.5), grid on
xlabel('t'), legend('x(t)', 'y(t) = x(3t-5)')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x(t), o sinal tracejado do slide
def x(t):
    return (1*((t >= -2) & (t < 0)) + 2*((t >= 0) & (t < 2))
            + (4 - t)*((t >= 2) & (t < 4)))

t = np.linspace(-3, 10, 2601)
y = x(3*t - 5)             # desloca 5 para a direita e comprime por 3

# Cada vértice c de x(t) cai onde 3t - 5 = c
c = np.array([-2, 0, 2, 4])
tc = (c + 5) / 3
print('os vértices caem em t = ' + '  '.join(f'{v:.4f}' for v in tc))

plt.plot(t, x(t), '--', t, y, linewidth=1.5)
plt.xlabel(r'$t$')
plt.legend([r'$x(t)$', r'$y(t)=x(3t-5)$'])
plt.grid(True)
plt.show()`},

'cexp-dt-period': {
  title:'O período de $e^{j3\\pi n/5}$',
  what:'Traça a parte real de $x[n]=e^{j3\\pi n/5}$ e procura o menor $N>0$ com $x[n+N]=x[n]$.',
  try:'Faça $\\omega_0=3\\pi/7$. Preveja $N_0$ a partir de $N=2\\pi k/\\omega_0$ e depois execute.',
  out:'N0 = 10',
  m:`% x[n] = exp(j*3*pi*n/5)
n  = -20:20;
w0 = 3*pi/5;
x  = exp(1j*w0*n);

% O menor N > 0 com x[n+N] = x[n] para todo n
for N = 1:40
    if abs(exp(1j*w0*N) - 1) < 1e-9, break, end
end
fprintf('N0 = %d\\n', N)

stem(n, real(x), 'filled'), grid on
xlabel('n'), ylabel('Re\\{x[n]\\}')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x[n] = exp(j*3*pi*n/5)
n = np.arange(-20, 21)
w0 = 3*np.pi/5
x = np.exp(1j*w0*n)

# O menor N > 0 com x[n+N] = x[n] para todo n
N0 = next(N for N in range(1, 41) if abs(np.exp(1j*w0*N) - 1) < 1e-9)
print(f'N0 = {N0}')

plt.stem(n, x.real)
plt.xlabel(r'$n$')
plt.ylabel(r'$\\mathrm{Re}\\{x[n]\\}$')
plt.grid(True)
plt.show()`}

};
