/* ==========================================================================
   Code for Module 3: programs in MATLAB and Python
   One entry a program, keyed by a short name. Each program works a signal
   or system from the section and prints the number the section computes,
   with the same wording in both languages, so `out` is one text for both.
   MATLAB uses no toolbox; Python uses NumPy and Matplotlib only.
   `title`, `what` and `try` are student text and go through md(); the code
   is plain text. Each section closes with a code page (`CODE_BANKS_M3`)
   that pages through its programs.
   verify/code_check.py runs every entry in both languages and compares
   what it prints with `out`.
   ========================================================================== */
const CODE_BANKS_M3 = {
  'm3-code-impulse': ['imp-measure', 'imp-predict', 'imp-represent', 'imp-not-lti'],
  'm3-code-convsum': ['conv-finite', 'conv-loop', 'conv-geometric', 'conv-correlation'],
  'm3-code-convint': ['int-rect-ramp', 'int-exp-step', 'int-area', 'int-step'],
  'm3-code-props':   ['prop-commute', 'prop-parallel', 'prop-cascade', 'prop-stable', 'prop-step'],
  'm3-code-diffeq':  ['de-recursion', 'de-step', 'de-euler']
};

const CODE_M3 = {

'imp-measure': {
  title:'Medindo a resposta ao impulso',
  what:'Executa a regra $y[n]=x[n]+0.5x[n-1]+0.25x[n-2]$, em repouso antes de $n=0$, com $x[n]=\\delta[n]$ e imprime $h[n]$.',
  try:'Mude a regra para $y[n]=x[n]-0.5x[n-1]$. Preveja $h[1]$ antes de executar.',
  out:'h[n] para n = 0..5: 1 0.5 0.25 0 0 0',
  m:`% y[n] = x[n] + 0.5 x[n-1] + 0.25 x[n-2], em repouso antes de n = 0
n = 0:5;
x = double(n == 0);              % delta[n]
h = zeros(size(n));
for k = 1:numel(n)
    xk  = x(k);
    xk1 = 0; if k > 1, xk1 = x(k-1); end
    xk2 = 0; if k > 2, xk2 = x(k-2); end
    h(k) = xk + 0.5*xk1 + 0.25*xk2;
end
fprintf('h[n] para n = 0..5:'), fprintf(' %g', h), fprintf('\\n')

stem(n, h, 'filled'), grid on
xlabel('n'), ylabel('h[n]')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# y[n] = x[n] + 0.5 x[n-1] + 0.25 x[n-2], em repouso antes de n = 0
n = np.arange(6)
x = (n == 0).astype(float)       # delta[n]
h = np.zeros(n.size)
for k in range(n.size):
    xk  = x[k]
    xk1 = x[k-1] if k > 0 else 0
    xk2 = x[k-2] if k > 1 else 0
    h[k] = xk + 0.5*xk1 + 0.25*xk2
print('h[n] para n = 0..5:' + ''.join(f' {v:g}' for v in h))

plt.stem(n, h)
plt.xlabel(r'$n$')
plt.ylabel(r'$h[n]$')
plt.grid(True)
plt.show()`},

'imp-predict': {
  title:'Uma resposta ao impulso, todas as entradas',
  what:'Prevê a resposta a $x[n]=2\\delta[n]+\\delta[n-1]$ como $2h[n]+h[n-1]$ e depois executa o mesmo sistema e compara.',
  try:'Mude a entrada para $x[n]=\\delta[n]+2\\delta[n-1]$. Preveja o novo valor previsto em $n=1$.',
  out:'previsto: 2 2 1 0.25 0 0 0 0\nreal:     2 2 1 0.25 0 0 0 0\nmaior diferença = 0',
  m:`% h[n] de imp-measure, e a previsão 2 h[n] + h[n-1]
n = 0:7;
h = zeros(size(n)); h(1) = 1; h(2) = 0.5; h(3) = 0.25;
pred = 2*h + [0, h(1:end-1)];

x = 2*double(n == 0) + double(n == 1);   % x[n] = 2 delta[n] + delta[n-1]
tru = zeros(size(n));
for k = 1:numel(n)
    xk  = x(k);
    xk1 = 0; if k > 1, xk1 = x(k-1); end
    xk2 = 0; if k > 2, xk2 = x(k-2); end
    tru(k) = xk + 0.5*xk1 + 0.25*xk2;
end
fprintf('previsto:'), fprintf(' %g', pred), fprintf('\\n')
fprintf('real:    '), fprintf(' %g', tru), fprintf('\\n')
fprintf('maior diferença = %g\\n', max(abs(pred - tru)))

stem(n, pred, 'filled'), hold on, stem(n, tru), hold off, grid on
xlabel('n'), legend('previsto', 'real')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# h[n] de imp-measure, e a previsão 2 h[n] + h[n-1]
n = np.arange(8)
h = np.zeros(n.size); h[0] = 1; h[1] = 0.5; h[2] = 0.25
pred = 2*h + np.r_[0, h[:-1]]

x = 2*(n == 0).astype(float) + (n == 1).astype(float)   # 2 delta[n] + delta[n-1]
x1 = np.r_[0, x[:-1]]; x2 = np.r_[0, 0, x[:-2]]
tru = x + 0.5*x1 + 0.25*x2
print('previsto:' + ''.join(f' {v:g}' for v in pred))
print('real:    ' + ''.join(f' {v:g}' for v in tru))
print(f'maior diferença = {np.max(np.abs(pred - tru)):g}')

plt.stem(n, pred, label='previsto')
plt.stem(n, tru, markerfmt='o', linefmt='C2-', label='real')
plt.xlabel(r'$n$')
plt.legend()
plt.show()`},

'imp-represent': {
  title:'Um sinal como soma de impulsos',
  what:'Escreve $x[n]=\\{1,2,1,2\\}$ em $n=0,\\dots,3$ como $\\sum_k x[k]\\delta[n-k]$ e verifica que a soma reconstrói $x[n]$.',
  try:'Mude $x[2]$ para $0$. Preveja qual termo desaparece.',
  out:'peso 1 em k = 0\npeso 2 em k = 1\npeso 1 em k = 2\npeso 2 em k = 3\nerro de reconstrução = 0',
  m:`% x[n] = {1, 2, 1, 2} em n = 0..3, como soma de impulsos deslocados e ponderados
n = 0:3;
x = [1 2 1 2];

recon = zeros(size(n));
for k = 0:3
    fprintf('peso %g em k = %d\\n', x(k+1), k)
    recon = recon + x(k+1) * double(n == k);   % x[k] delta[n-k]
end
fprintf('erro de reconstrução = %g\\n', max(abs(recon - x)))

stem(n, x, 'filled'), hold on, stem(n, recon), hold off, grid on
xlabel('n'), legend('x[n]', 'reconstrução')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x[n] = {1, 2, 1, 2} em n = 0..3, como soma de impulsos deslocados e ponderados
n = np.arange(4)
x = np.array([1, 2, 1, 2])

recon = np.zeros(n.size)
for k in range(4):
    print(f'peso {x[k]:g} em k = {k}')
    recon = recon + x[k] * (n == k).astype(float)   # x[k] delta[n-k]
print(f'erro de reconstrução = {np.max(np.abs(recon - x)):g}')

plt.stem(n, x, label=r'$x[n]$')
plt.stem(n, recon, markerfmt='o', linefmt='C2-', label='reconstrução')
plt.xlabel(r'$n$')
plt.legend()
plt.show()`},

'imp-not-lti': {
  title:'O quadrador não é LIT',
  what:'Mede a “resposta ao impulso” de $y[n]=x^2[n]$ com $\\delta[n]$, prevê $2h[n]+h[n-1]$ e compara com a saída real.',
  try:'Preveja $h[n]$ do quadrador antes de executar: é a mesma de um sistema LIT com $h[0]=1$?',
  out:'h[n] = delta[n]\nprevisto: 2 1 0 0 0 0 0 0\nreal:     4 1 0 0 0 0 0 0\nmaior diferença = 2',
  m:`% y[n] = x[n]^2 (o quadrador): mede h com delta[n]
n = 0:7;
d = double(n == 0);
h = d.^2;                        % h[n] = delta[n]
fprintf('h[n] = delta[n]\\n')

pred = 2*h + [0, h(1:end-1)];    % previsto como se o quadrador fosse LIT
x = 2*double(n == 0) + double(n == 1);
tru = x.^2;                      % a saída real do quadrador
fprintf('previsto:'), fprintf(' %g', pred), fprintf('\\n')
fprintf('real:    '), fprintf(' %g', tru), fprintf('\\n')
fprintf('maior diferença = %g\\n', max(abs(pred - tru)))

stem(n, pred, 'filled'), hold on, stem(n, tru), hold off, grid on
xlabel('n'), legend('previsto', 'real')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# y[n] = x[n]^2 (o quadrador): mede h com delta[n]
n = np.arange(8)
d = (n == 0).astype(float)
h = d**2                         # h[n] = delta[n]
print('h[n] = delta[n]')

pred = 2*h + np.r_[0, h[:-1]]    # previsto como se o quadrador fosse LIT
x = 2*(n == 0).astype(float) + (n == 1).astype(float)
tru = x**2                       # a saída real do quadrador
print('previsto:' + ''.join(f' {v:g}' for v in pred))
print('real:    ' + ''.join(f' {v:g}' for v in tru))
print(f'maior diferença = {np.max(np.abs(pred - tru)):g}')

plt.stem(n, pred, label='previsto')
plt.stem(n, tru, markerfmt='o', linefmt='C2-', label='real')
plt.xlabel(r'$n$')
plt.legend()
plt.show()`},

'conv-finite': {
  title:'Convolução de duas sequências curtas',
  what:'Faz a convolução de $x[n]=\\{1,2,1,2\\}$ com $h[n]=\\{1,1\\}$ pela rotina pronta e confere o comprimento e a soma total do resultado.',
  try:'Mude $h$ para $\\{1,1,1\\}$. Preveja o novo comprimento antes de executar.',
  out:'y[n] para n = 0..4: 1 3 3 3 2\ncomprimento = 5\nverificação da soma: 12 = 6 x 2',
  m:`% y[n] = x[n] * h[n], com x = {1,2,1,2} e h = {1,1}
x = [1 2 1 2];
h = [1 1];
y = conv(x, h);

fprintf('y[n] para n = 0..4:'), fprintf(' %g', y), fprintf('\\n')
fprintf('comprimento = %d\\n', numel(y))
fprintf('verificação da soma: %g = %g x %g\\n', sum(y), sum(x), sum(h))

stem(0:numel(y)-1, y, 'filled'), grid on
xlabel('n'), ylabel('y[n]')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# y[n] = x[n] * h[n], com x = {1,2,1,2} e h = {1,1}
x = np.array([1, 2, 1, 2])
h = np.array([1, 1])
y = np.convolve(x, h)

print('y[n] para n = 0..4:' + ''.join(f' {v:g}' for v in y))
print(f'comprimento = {y.size}')
print(f'verificação da soma: {y.sum():g} = {x.sum():g} x {h.sum():g}')

plt.stem(np.arange(y.size), y)
plt.xlabel(r'$n$')
plt.ylabel(r'$y[n]$')
plt.grid(True)
plt.show()`},

'conv-loop': {
  title:'Convolução como refletir, deslocar, multiplicar, somar',
  what:'Calcula a mesma $y[n]=x[n]*h[n]$ com um laço duplo em $n$ e $k$, seguindo os passos refletir, deslocar, multiplicar e somar.',
  try:'Preveja quais $k$ contribuem para $y[2]$ antes de executar e depois compare o laço com a sua lista.',
  out:'y[n] para n = 0..4: 1 3 3 3 2\nmaior diferença em relação a conv = 0',
  m:`% a mesma convolução, escrita passo a passo: refletir, deslocar, multiplicar, somar
x = [1 2 1 2];  Nx = numel(x);
h = [1 1];      Nh = numel(h);
Ny = Nx + Nh - 1;
y = zeros(1, Ny);
for n = 0:Ny-1
    s = 0;
    for k = 0:Nx-1
        if (n - k) >= 0 && (n - k) < Nh   % h[n-k], refletido e deslocado
            s = s + x(k+1) * h(n-k+1);
        end
    end
    y(n+1) = s;
end
fprintf('y[n] para n = 0..4:'), fprintf(' %g', y), fprintf('\\n')
fprintf('maior diferença em relação a conv = %g\\n', max(abs(y - conv(x, h))))

stem(0:Ny-1, y, 'filled'), grid on
xlabel('n'), ylabel('y[n]')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# a mesma convolução, escrita passo a passo: refletir, deslocar, multiplicar, somar
x = np.array([1, 2, 1, 2]); Nx = x.size
h = np.array([1, 1]);       Nh = h.size
Ny = Nx + Nh - 1
y = np.zeros(Ny)
for n in range(Ny):
    y[n] = sum(x[k] * h[n - k] for k in range(Nx) if 0 <= n - k < Nh)
print('y[n] para n = 0..4:' + ''.join(f' {v:g}' for v in y))
print(f'maior diferença em relação a conv = {np.max(np.abs(y - np.convolve(x, h))):g}')

plt.stem(np.arange(Ny), y)
plt.xlabel(r'$n$')
plt.ylabel(r'$y[n]$')
plt.grid(True)
plt.show()`},

'conv-geometric': {
  title:'Convolução de uma entrada geométrica com um degrau',
  what:'Faz a convolução de $x[n]=(1/2)^n u[n]$ com $h[n]=u[n]$, mantidos para $n=0,\\dots,29$, e compara com o resultado exato $y[n]=2-(1/2)^n$.',
  try:'Mude $h[n]$ para $(1/3)^n u[n]$. Preveja se $y[n]$ ainda tende a uma constante.',
  out:'y[n] para n = 0..5: 1.0000 1.5000 1.7500 1.8750 1.9375 1.9688\nmaior erro = 0.0000',
  m:`% x[n] = (1/2)^n u[n], h[n] = u[n], mantidos para n = 0..29
n  = 0:29;
x  = (0.5).^n;
h  = ones(size(n));
y  = conv(x, h);

fprintf('y[n] para n = 0..5:'), fprintf(' %.4f', y(1:6)), fprintf('\\n')
exact = 2 - (0.5).^n;
fprintf('maior erro = %.4f\\n', max(abs(y(1:numel(n)) - exact)))

stem(n, y(1:numel(n)), 'filled'), grid on
xlabel('n'), ylabel('y[n]')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x[n] = (1/2)^n u[n], h[n] = u[n], mantidos para n = 0..29
n = np.arange(30)
x = 0.5**n
h = np.ones(n.size)
y = np.convolve(x, h)

print('y[n] para n = 0..5:' + ''.join(f' {v:.4f}' for v in y[:6]))
exact = 2 - 0.5**n
print(f'maior erro = {np.max(np.abs(y[:n.size] - exact)):.4f}')

plt.stem(n, y[:n.size])
plt.xlabel(r'$n$')
plt.ylabel(r'$y[n]$')
plt.grid(True)
plt.show()`},

'conv-correlation': {
  title:'A convolução precisa da reflexão',
  what:'Compara $y[n]=\\sum_k x[k]h[n-k]$ com a soma sem reflexão $\\sum_k x[k]h[k-n]$, usando o $h=\\{1,0.6,0.3\\}$ assimétrico e $x=\\{1,2,1,2\\}$.',
  try:'Preveja se as duas sequências poderiam coincidir para algum $h$ assimétrico.',
  out:'convolução,        n = 0..5:  1.0 2.6 2.5 3.2 1.5 0.6\nsoma sem reflexão, n = -2..3: 0.3 1.2 2.5 3.2 2.2 2.0\nsão diferentes',
  m:`% h = {1, 0.6, 0.3} (k = 0..2) e x = {1, 2, 1, 2} (k = 0..3)
h = [1 0.6 0.3];
x = [1 2 1 2];
k = 0:3;

yconv = conv(x, h);                        % correto: refletir, deslocar, multiplicar, somar
fprintf('convolução,        n = 0..5: '), fprintf(' %.1f', yconv), fprintf('\\n')

n = -2:3;                                  % a soma sem reflexão, sum_k x[k] h[k-n]
r = zeros(size(n));
for i = 1:numel(n)
    idx = k - n(i);
    ok  = idx >= 0 & idx < 3;
    r(i) = sum(x(k(ok)+1) .* h(idx(ok)+1));
end
fprintf('soma sem reflexão, n = -2..3:'), fprintf(' %.1f', r), fprintf('\\n')
fprintf('são diferentes\\n')

stem(0:5, yconv, 'filled'), hold on, stem(n, r), hold off, grid on
xlabel('n'), legend('convolução', 'soma sem reflexão')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# h = {1, 0.6, 0.3} (k = 0..2) e x = {1, 2, 1, 2} (k = 0..3)
h = np.array([1, 0.6, 0.3])
x = np.array([1, 2, 1, 2])
k = np.arange(4)
yconv = np.convolve(x, h)                  # correto: refletir, deslocar, multiplicar, somar
print('convolução,        n = 0..5: ' + ''.join(f' {v:.1f}' for v in yconv))

n = np.arange(-2, 4)                       # a soma sem reflexão, sum_k x[k] h[k-n]
r = np.zeros(n.size)
for i, ni in enumerate(n):
    idx = k - ni; ok = (idx >= 0) & (idx < 3)
    r[i] = np.sum(x[k[ok]] * h[idx[ok]])
print('soma sem reflexão, n = -2..3:' + ''.join(f' {v:.1f}' for v in r))
print('são diferentes')
plt.stem(np.arange(6), yconv, label='convolução')
plt.stem(n, r, markerfmt='o', linefmt='C2-', label='soma sem reflexão')
plt.xlabel(r'$n$'); plt.legend()
plt.show()`},

'int-rect-ramp': {
  title:'Um retângulo convoluído com uma rampa',
  what:'Calcula $y(t)=x(t)*h(t)$ para $x(t)=1$ em $0<t<1$ e $h(t)=t$ em $0<t<2$, como a soma de Riemann $y\\approx dt\\cdot\\mathrm{conv}(x,h)$.',
  try:'Preveja $y(1)$ pela fórmula $t-1/2$ do caso $1<t<2$ antes de executar.',
  out:'y(0.5) = 0.125\ny(1.5) = 1.000\ny(2.5) = 0.875\npico = 1.500 em t = 2.000',
  m:`% x(t) = 1 em 0 < t < 1, h(t) = t em 0 < t < 2
dt = 0.001;
N  = round(7/dt);
t  = -2 + dt*((0:N-1) + 0.5);     % grade de pontos médios: mantém os vértices centrados
x  = double(t > 0 & t < 1);
h  = t .* (t > 0 & t < 2);
y  = conv(x, h) * dt;
ty = 2*t(1) + dt*(0:numel(y)-1);

idx = @(tv) round((tv - ty(1)) / dt) + 1;
fprintf('y(0.5) = %.3f\\n', y(idx(0.5)))
fprintf('y(1.5) = %.3f\\n', y(idx(1.5)))
fprintf('y(2.5) = %.3f\\n', y(idx(2.5)))
[pk, k] = max(y);
fprintf('pico = %.3f em t = %.3f\\n', pk, ty(k))

plot(ty, y, 'LineWidth', 1.5), grid on
xlabel('t'), ylabel('y(t)')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x(t) = 1 em 0 < t < 1, h(t) = t em 0 < t < 2
dt = 0.001
N = round(7/dt)
t = -2 + dt*(np.arange(N) + 0.5)   # grade de pontos médios: mantém os vértices centrados
x = ((t > 0) & (t < 1)).astype(float)
h = t * ((t > 0) & (t < 2))
y = np.convolve(x, h) * dt
ty = 2*t[0] + dt*np.arange(y.size)
idx = lambda tv: round((tv - ty[0]) / dt)
print(f'y(0.5) = {y[idx(0.5)]:.3f}')
print(f'y(1.5) = {y[idx(1.5)]:.3f}')
print(f'y(2.5) = {y[idx(2.5)]:.3f}')
k = np.argmax(y)
print(f'pico = {y[k]:.3f} em t = {ty[k]:.3f}')
plt.plot(ty, y, linewidth=1.5)
plt.xlabel(r'$t$'); plt.ylabel(r'$y(t)$')
plt.grid(True)
plt.show()`},

'int-exp-step': {
  title:'Uma entrada que decai e um degrau atrasado',
  what:'Calcula $y(t)=x(t)*h(t)$ para $x(t)=e^{2t}u(-t)$ e $h(t)=u(t-3)$ numa grade larga o bastante para manter o resultado exato em três casas decimais.',
  try:'Preveja $y(3)$ a partir dos dois ramos $\\tfrac12e^{2(t-3)}$ e $\\tfrac12$ antes de executar.',
  out:'y(2) = 0.068\ny(3) = 0.500\ny(6) = 0.500',
  m:`% x(t) = exp(2t) u(-t), h(t) = u(t-3)
dt = 1e-4;
t  = -8:dt:15;                   % larga o bastante para a soma ser exata em 3 casas decimais
x  = double(t <= 0) .* exp(2*t);
h  = double(t >= 3);
y  = conv(x, h) * dt;
ty = 2*t(1) + dt*(0:numel(y)-1);

idx = @(tv) round((tv - ty(1)) / dt) + 1;
fprintf('y(2) = %.3f\\n', y(idx(2)))
fprintf('y(3) = %.3f\\n', y(idx(3)))
fprintf('y(6) = %.3f\\n', y(idx(6)))

tp = -2:0.01:8;
plot(tp, 0.5*exp(2*(min(tp,3)-3)) .* (tp<3) + 0.5*(tp>=3), 'LineWidth', 1.5), grid on
xlabel('t'), ylabel('y(t)')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x(t) = exp(2t) u(-t), h(t) = u(t-3)
dt = 1e-4
t = np.arange(-8, 15 + dt/2, dt)   # larga o bastante para a soma ser exata em 3 casas decimais
x = (t <= 0).astype(float) * np.exp(2*t)
h = (t >= 3).astype(float)
y = np.convolve(x, h) * dt
ty = 2*t[0] + dt*np.arange(y.size)
idx = lambda tv: round((tv - ty[0]) / dt)
print(f'y(2) = {y[idx(2)]:.3f}')
print(f'y(3) = {y[idx(3)]:.3f}')
print(f'y(6) = {y[idx(6)]:.3f}')

tp = np.arange(-2, 8, 0.01)
plt.plot(tp, np.where(tp < 3, 0.5*np.exp(2*(tp - 3)), 0.5), linewidth=1.5)
plt.xlabel(r'$t$'); plt.ylabel(r'$y(t)$')
plt.grid(True)
plt.show()`},

'int-area': {
  title:'A área de uma convolução',
  what:'Para o retângulo e a rampa da seção, imprime a área de $y(t)$ ao lado do produto das áreas de $x(t)$ e $h(t)$.',
  try:'Preveja a área de $y$ se $h(t)$ dobrasse e depois confira com o produto impresso.',
  out:'área de y = 2.000\n(área de x)(área de h) = 2.000',
  m:`% x(t) = 1 em 0 < t < 1, h(t) = t em 0 < t < 2
dt = 0.001;
N  = round(7/dt);
t  = -2 + dt*((0:N-1) + 0.5);     % grade de pontos médios: mantém os vértices centrados
x  = double(t > 0 & t < 1);
h  = t .* (t > 0 & t < 2);
y  = conv(x, h) * dt;

area_y = sum(y) * dt;
area_x = sum(x) * dt;
area_h = sum(h) * dt;
fprintf('área de y = %.3f\\n', area_y)
fprintf('(área de x)(área de h) = %.3f\\n', area_x * area_h)

ty = 2*t(1) + dt*(0:numel(y)-1);
plot(ty, y, 'LineWidth', 1.5), grid on
xlabel('t'), ylabel('y(t)')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x(t) = 1 em 0 < t < 1, h(t) = t em 0 < t < 2
dt = 0.001
N = round(7/dt)
t = -2 + dt*(np.arange(N) + 0.5)   # grade de pontos médios: mantém os vértices centrados
x = ((t > 0) & (t < 1)).astype(float)
h = t * ((t > 0) & (t < 2))
y = np.convolve(x, h) * dt
area_y = np.sum(y) * dt
area_x = np.sum(x) * dt
area_h = np.sum(h) * dt
print(f'área de y = {area_y:.3f}')
print(f'(área de x)(área de h) = {area_x * area_h:.3f}')

ty = 2*t[0] + dt*np.arange(y.size)
plt.plot(ty, y, linewidth=1.5)
plt.xlabel(r'$t$'); plt.ylabel(r'$y(t)$')
plt.grid(True)
plt.show()`},

'int-step': {
  title:'O efeito do tamanho do passo',
  what:'Recalcula a convolução do retângulo com a rampa para $dt=0.1,0.01,0.001$ e imprime o erro do valor de pico em relação ao valor exato $1.5$.',
  try:'Preveja como o erro muda quando $dt$ é dividido por 10 mais uma vez.',
  out:'dt = 0.1000   pico = 1.3500   erro = 0.1500\ndt = 0.0100   pico = 1.4850   erro = 0.0150\ndt = 0.0010   pico = 1.4985   erro = 0.0015',
  m:`% x(t) = 1 em 0 < t < 1, h(t) = t em 0 < t < 2: o pico é exatamente 1.5
for dt = [0.1 0.01 0.001]
    t = -2:dt:5;
    x = double(t > 0 & t < 1);
    h = t .* (t > 0 & t < 2);
    y = conv(x, h) * dt;
    pk = max(y);
    fprintf('dt = %.4f   pico = %.4f   erro = %.4f\\n', dt, pk, abs(pk - 1.5))
end

t = -2:0.001:5;
x = double(t > 0 & t < 1);
h = t .* (t > 0 & t < 2);
y = conv(x, h) * 0.001;
plot(2*t(1) + 0.001*(0:numel(y)-1), y, 'LineWidth', 1.5), grid on
xlabel('t'), ylabel('y(t)')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x(t) = 1 em 0 < t < 1, h(t) = t em 0 < t < 2: o pico é exatamente 1.5
for dt in [0.1, 0.01, 0.001]:
    t = np.round(np.arange(-2, 5 + dt/2, dt), 10)   # a mesma grade de -2:dt:5 no MATLAB
    x = ((t > 0) & (t < 1)).astype(float)
    h = t * ((t > 0) & (t < 2))
    y = np.convolve(x, h) * dt
    pk = np.max(y)
    print(f'dt = {dt:.4f}   pico = {pk:.4f}   erro = {abs(pk - 1.5):.4f}')

dt = 0.001
t = np.round(np.arange(-2, 5 + dt/2, dt), 10)
x = ((t > 0) & (t < 1)).astype(float)
h = t * ((t > 0) & (t < 2))
y = np.convolve(x, h) * dt
plt.plot(2*t[0] + dt*np.arange(y.size), y, linewidth=1.5)
plt.xlabel(r'$t$'); plt.ylabel(r'$y(t)$')
plt.grid(True)
plt.show()`},

'prop-commute': {
  title:'A convolução é comutativa',
  what:'Compara $x[n]*h[n]$ com $h[n]*x[n]$ para $x=\\{1,2,1,2\\}$ e o $h=\\{1,0.6,0.3\\}$ assimétrico.',
  try:'Preveja a diferença antes de executar: a ordem dos argumentos de conv importa?',
  out:'maior diferença = 0',
  m:`% x*h comparado com h*x, para um h assimétrico
x = [1 2 1 2];
h = [1 0.6 0.3];
y1 = conv(x, h);           % x primeiro, h depois
y2 = conv(h, x);           % h primeiro, x depois
d  = max(abs(y1 - y2));
fprintf('maior diferença = %g\\n', d)

stem(0:numel(y1)-1, y1, 'filled'), grid on
xlabel('n'), ylabel('y[n]')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x*h comparado com h*x, para um h assimétrico
x = np.array([1, 2, 1, 2])
h = np.array([1, 0.6, 0.3])
y1 = np.convolve(x, h)
y2 = np.convolve(h, x)
print(f'maior diferença = {np.max(np.abs(y1 - y2)):g}')

plt.stem(np.arange(y1.size), y1)
plt.xlabel(r'$n$')
plt.ylabel(r'$y[n]$')
plt.grid(True)
plt.show()`},

'prop-parallel': {
  title:'Dois sistemas em paralelo',
  what:'Compara $x*h_1+x*h_2$ com $x*(h_1+h_2)$ para $h_1=\\{1,1\\}$ e $h_2=\\{1,-1\\}$ e imprime a resposta ao impulso combinada.',
  try:'Preveja $h_1+h_2$ antes de executar e depois compare com a linha impressa.',
  out:'maior diferença = 0\nh combinada = 2 0',
  m:`% dois sistemas em paralelo: saídas somadas, ou um só sistema com h1 + h2
x  = [1 2 1 2];
h1 = [1 1];
h2 = [1 -1];
y1 = conv(x, h1) + conv(x, h2);
y2 = conv(x, h1 + h2);
fprintf('maior diferença = %g\\n', max(abs(y1 - y2)))
fprintf('h combinada ='), fprintf(' %g', h1 + h2), fprintf('\\n')

stem(0:numel(y1)-1, y1, 'filled'), hold on, stem(0:numel(y2)-1, y2), hold off, grid on
xlabel('n'), legend('em paralelo', 'combinado')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# dois sistemas em paralelo: saídas somadas, ou um só sistema com h1 + h2
x  = np.array([1, 2, 1, 2])
h1 = np.array([1, 1])
h2 = np.array([1, -1])
y1 = np.convolve(x, h1) + np.convolve(x, h2)
y2 = np.convolve(x, h1 + h2)
print(f'maior diferença = {np.max(np.abs(y1 - y2)):g}')
print('h combinada =' + ''.join(f' {v:g}' for v in (h1 + h2)))

plt.stem(np.arange(y1.size), y1, label='em paralelo')
plt.stem(np.arange(y2.size), y2, markerfmt='o', linefmt='C2-', label='combinado')
plt.xlabel(r'$n$')
plt.legend()
plt.show()`},

'prop-cascade': {
  title:'Dois sistemas inversos em cascata',
  what:'Põe em cascata a primeira diferença $h_1=\\{1,-1\\}$ e um acumulador truncado $h_2$, formado por dez uns, e imprime $h_1*h_2$.',
  try:'Preveja $h_1*h_2$ antes de executar: o que uma primeira diferença desfaz?',
  out:'h1*h2 = 1 0 0 0 0 0 0 0 0 0 -1\nem n = 0..9 isto é delta[n]: nesse trecho a cascata é o sistema identidade',
  m:`% h1: primeira diferença. h2: um acumulador truncado em 10 amostras
h1 = [1 -1];
h2 = ones(1, 10);
n  = 0:numel(h1) + numel(h2) - 2;
hc = conv(h1, h2);         % a resposta ao impulso da cascata
fprintf('h1*h2 ='), fprintf(' %g', hc), fprintf('\\n')
fprintf('em n = 0..9 isto é delta[n]: nesse trecho a cascata é o sistema identidade\\n')

stem(n, hc, 'filled'), grid on
xlabel('n'), ylabel('(h_1 * h_2)[n]')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# h1: primeira diferença. h2: um acumulador truncado em 10 amostras
h1 = np.array([1, -1])
h2 = np.ones(10)
hc = np.convolve(h1, h2)
print('h1*h2 =' + ''.join(f' {v:g}' for v in hc))
print('em n = 0..9 isto é delta[n]: nesse trecho a cascata é o sistema identidade')

plt.stem(np.arange(hc.size), hc)
plt.xlabel(r'$n$')
plt.ylabel(r'$(h_1*h_2)[n]$')
plt.grid(True)
plt.show()`},

'prop-stable': {
  title:'Somabilidade absoluta e estabilidade',
  what:'Soma $|h[k]|$ para $N=10,100,1000$ termos, para o $h[n]=0.7^n u[n]$ estável e o $h[n]=u[n]$ instável.',
  try:'Preveja a linha N = 1000 para $h[n]=0.7^n u[n]$ a partir de $1/(1-0.7)$ antes de executar.',
  out:'N =   10   soma|0.7^n| = 3.239   soma|u[n]| =   10\nN =  100   soma|0.7^n| = 3.333   soma|u[n]| =  100\nN = 1000   soma|0.7^n| = 3.333   soma|u[n]| = 1000',
  m:`% somas parciais de |h[k]|, para um h estável e um instável
for N = [10 100 1000]
    n  = 0:N-1;
    h1 = 0.7.^n;              % estável: tende a 1/(1-0.7) = 3.333
    h2 = ones(size(n));       % instável: cresce como N
    fprintf('N = %4d   soma|0.7^n| = %.3f   soma|u[n]| = %4d\\n', N, sum(abs(h1)), sum(abs(h2)))
end

n = 0:20;
stem(n, 0.7.^n, 'filled'), grid on
xlabel('n'), ylabel('h[n]')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# somas parciais de |h[k]|, para um h estável e um instável
for N in [10, 100, 1000]:
    n = np.arange(N)
    h1 = 0.7**n                # estável: tende a 1/(1-0.7) = 3.333
    h2 = np.ones(n.size)       # instável: cresce como N
    print(f'N = {N:4d}   soma|0.7^n| = {np.sum(np.abs(h1)):.3f}   soma|u[n]| = {np.sum(np.abs(h2)):4.0f}')

n = np.arange(21)
plt.stem(n, 0.7**n)
plt.xlabel(r'$n$')
plt.ylabel(r'$h[n]$')
plt.grid(True)
plt.show()`},

'prop-step': {
  title:'A resposta ao degrau é uma soma cumulativa',
  what:'Constrói a resposta ao degrau de $h[n]=0.8^n u[n]$ como soma cumulativa de $h$ e depois toma sua primeira diferença para recuperar $h$.',
  try:'Preveja $s[29]$ a partir de $\\sum_n h[n]=1/(1-0.8)$ antes de executar.',
  out:'s[0..4] = 1.0000 1.8000 2.4400 2.9520 3.3616\ns[29] = 4.9938, e a soma de h é 1/(1-0.8) = 5.0000\ns[n]-s[n-1] para n = 1..4: 0.8000 0.6400 0.5120 0.4096',
  m:`% resposta ao degrau de h[n] = 0.8^n u[n] como soma cumulativa de h
n = 0:29;
h = 0.8.^n;
s = cumsum(h);               % s[n] = h[0] + h[1] + ... + h[n]
fprintf('s[0..4] ='), fprintf(' %.4f', s(1:5)), fprintf('\\n')
fprintf('s[29] = %.4f, e a soma de h é 1/(1-0.8) = %.4f\\n', s(end), 1/(1-0.8))
d = diff(s);                 % primeira diferença: s[n] - s[n-1]
fprintf('s[n]-s[n-1] para n = 1..4:'), fprintf(' %.4f', d(1:4)), fprintf('\\n')

stem(n, s, 'filled'), grid on
xlabel('n'), ylabel('s[n]')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# resposta ao degrau de h[n] = 0.8^n u[n] como soma cumulativa de h
n = np.arange(30)
h = 0.8**n
s = np.cumsum(h)             # s[n] = h[0] + h[1] + ... + h[n]
print('s[0..4] =' + ''.join(f' {v:.4f}' for v in s[:5]))
print(f's[29] = {s[-1]:.4f}, e a soma de h é 1/(1-0.8) = {1/(1-0.8):.4f}')
d = np.diff(s)               # primeira diferença: s[n] - s[n-1]
print('s[n]-s[n-1] para n = 1..4:' + ''.join(f' {v:.4f}' for v in d[:4]))

plt.stem(n, s)
plt.xlabel(r'$n$')
plt.ylabel(r'$s[n]$')
plt.grid(True)
plt.show()`},

'de-recursion': {
  title:'A resposta ao impulso por recursão',
  what:'Executa $y[n]=0.5\\,y[n-1]+x[n]$ a partir do repouso com $x[n]=\\delta[n]$ e imprime as seis primeiras amostras ao lado de $0.5^n$.',
  try:'Mude o ganho 0.5 para $-0.5$. Preveja o sinal algébrico de $h[3]$ antes de executar.',
  out:'h[0..5] = 1.00000 0.50000 0.25000 0.12500 0.06250 0.03125\n0.5^n    = 1.00000 0.50000 0.25000 0.12500 0.06250 0.03125',
  m:`% y[n] = 0.5 y[n-1] + x[n], em repouso, com x[n] = delta[n]
N = 10;
x = [1 zeros(1, N-1)];       % delta[n] em n = 0..N-1
y = zeros(1, N);
prev = 0;                    % repouso inicial: y[-1] = 0
for k = 1:N
    y(k) = 0.5*prev + x(k);
    prev = y(k);
end
fprintf('h[0..5] ='), fprintf(' %.5f', y(1:6)), fprintf('\\n')
fprintf('0.5^n    ='), fprintf(' %.5f', 0.5.^(0:5)), fprintf('\\n')

stem(0:N-1, y, 'filled'), grid on
xlabel('n'), ylabel('h[n]')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# y[n] = 0.5 y[n-1] + x[n], em repouso, com x[n] = delta[n]
N = 10
x = np.r_[1.0, np.zeros(N-1)]    # delta[n] em n = 0..N-1
y = np.zeros(N)
prev = 0.0                       # repouso inicial: y[-1] = 0
for k in range(N):
    y[k] = 0.5*prev + x[k]
    prev = y[k]
print('h[0..5] =' + ''.join(f' {v:.5f}' for v in y[:6]))
print('0.5^n    =' + ''.join(f' {v:.5f}' for v in 0.5**np.arange(6)))

plt.stem(np.arange(N), y)
plt.xlabel(r'$n$')
plt.ylabel(r'$h[n]$')
plt.grid(True)
plt.show()`},

'de-step': {
  title:'A resposta ao degrau de dois modos',
  what:'Encontra a resposta de $y[n]=0.5\\,y[n-1]+x[n]$ a $u[n]$ pela recursão e pela convolução $u*h$ e imprime as duas.',
  try:'Preveja, a partir de $\\sum_n h[n]$, o nível em que a saída se estabiliza antes de executar.',
  out:'recursão   y[0..3] = 1.0000 1.5000 1.7500 1.8750\nconvolução y[0..3] = 1.0000 1.5000 1.7500 1.8750\ny[19] = 2.0000, e o limite é 1/(1-0.5) = 2.0000',
  m:`% resposta de y[n] = 0.5 y[n-1] + x[n] a x[n] = u[n], de dois modos
N = 20; n = 0:N-1;
x = ones(1, N);              % u[n] em n = 0..N-1
y = zeros(1, N); prev = 0;   % repouso inicial
for k = 1:N
    y(k) = 0.5*prev + x(k); prev = y(k);
end
h  = 0.5.^n;                 % a resposta ao impulso
yc = conv(x, h); yc = yc(1:N);
fprintf('recursão   y[0..3] ='), fprintf(' %.4f', y(1:4)), fprintf('\\n')
fprintf('convolução y[0..3] ='), fprintf(' %.4f', yc(1:4)), fprintf('\\n')
fprintf('y[19] = %.4f, e o limite é 1/(1-0.5) = %.4f\\n', y(N), 1/(1-0.5))

stem(n, y, 'filled'), grid on
xlabel('n'), ylabel('y[n]')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# resposta de y[n] = 0.5 y[n-1] + x[n] a x[n] = u[n], de dois modos
N = 20; n = np.arange(N)
x = np.ones(N)               # u[n] em n = 0..N-1
y = np.zeros(N); prev = 0.0  # repouso inicial
for k in range(N):
    y[k] = 0.5*prev + x[k]; prev = y[k]
h = 0.5**n                   # a resposta ao impulso
yc = np.convolve(x, h)[:N]
print('recursão   y[0..3] =' + ''.join(f' {v:.4f}' for v in y[:4]))
print('convolução y[0..3] =' + ''.join(f' {v:.4f}' for v in yc[:4]))
print(f'y[19] = {y[N-1]:.4f}, e o limite é 1/(1-0.5) = {1/(1-0.5):.4f}')

plt.stem(n, y)
plt.xlabel(r'$n$')
plt.ylabel(r'$y[n]$')
plt.grid(True)
plt.show()`},

'de-euler': {
  title:'Uma equação diferencial, um pequeno passo de cada vez',
  what:'Substitui o integrador de $\\frac{\\d y}{\\d t}+2y=x$ por pequenos passos de comprimento $T$, executa-o com $x=u(t)$ e compara $y(1)$ com $s(1)=\\tfrac12\\bigl(1-e^{-2}\\bigr)$.',
  try:'Preveja quanto $y(1)$ se afasta de $s(1)$ a cada vez que $T$ é dividido por 10 e depois execute.',
  out:'T = 0.100   y(1) = 0.4463\nT = 0.010   y(1) = 0.4337\nT = 0.001   y(1) = 0.4325\nexato       s(1) = 0.4323',
  m:`% dy/dt + 2 y = x com x = u(t), em repouso, como equação de diferenças:
% y(t+T) = y(t) + T*(x(t) - 2*y(t)), o integrador um passo de cada vez
for T = [0.1 0.01 0.001]
    y = 0;                   % repouso inicial: y(0) = 0
    for k = 1:round(1/T)
        y = y + T*(1 - 2*y); % x(t) = 1 para t >= 0
    end
    fprintf('T = %5.3f   y(1) = %.4f\\n', T, y)
end
fprintf('exato       s(1) = %.4f\\n', 0.5*(1 - exp(-2)))

t = 0:0.01:3;
plot(t, 0.5*(1 - exp(-2*t))), grid on
xlabel('t'), ylabel('s(t)')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# dy/dt + 2 y = x com x = u(t), em repouso, como equação de diferenças:
# y(t+T) = y(t) + T*(x(t) - 2*y(t)), o integrador um passo de cada vez
for T in [0.1, 0.01, 0.001]:
    y = 0.0                  # repouso inicial: y(0) = 0
    for k in range(round(1/T)):
        y = y + T*(1 - 2*y)  # x(t) = 1 para t >= 0
    print(f'T = {T:5.3f}   y(1) = {y:.4f}')
print(f'exato       s(1) = {0.5*(1 - np.exp(-2)):.4f}')

t = np.arange(0, 3.001, 0.01)
plt.plot(t, 0.5*(1 - np.exp(-2*t)))
plt.xlabel(r'$t$')
plt.ylabel(r'$s(t)$')
plt.grid(True)
plt.show()`}
};
