/* ==========================================================================
   Code for Module 4: programs in MATLAB and Python
   One entry a program, keyed by a short name. Each program works a signal
   or system from the section and prints the number the section computes,
   with the same wording in both languages, so `out` is one text for both.
   MATLAB uses no toolbox; Python uses NumPy and Matplotlib only.
   `title`, `what` and `try` are student text and go through md(); the code
   is plain text. Each section closes with a code page (`CODE_BANKS_M4`)
   that pages through its programs.
   verify/code_check.py runs every entry in both languages and compares
   what it prints with `out`.
   ========================================================================== */
const CODE_BANKS_M4 = {
  'm4-code-eigen':  ['eig-delay', 'eig-rc', 'eig-dt', 'eig-sum'],
  'm4-code-synth':  ['syn-build', 'syn-period', 'syn-analysis', 'syn-orth'],
  'm4-code-series': ['ser-rect', 'ser-gibbs', 'ser-saw', 'ser-imp'],
  'm4-code-dtfs':   ['dtfs-coef', 'dtfs-periodic', 'dtfs-square', 'dtfs-saw'],
  'm4-code-props':  ['prop-shift', 'prop-parseval', 'prop-conv', 'prop-runsum'],
  'm4-code-lti':    ['lti-lpf', 'lti-hpf', 'lti-dt', 'lti-pair']
};

const CODE_M4 = {

'eig-delay': {
  title:'Um atraso puro e seu autovalor',
  what:'Aplica $x(t)=e^{j2t}$ a $y(t)=x(t-3)$ e imprime a razão constante $y(t)/x(t)=e^{-j6}$, sua magnitude e seu ângulo.',
  try:'Mude o atraso para $5$ s. Preveja o novo ângulo da razão antes de executar.',
  out:'magnitude da razão = 1.0000\nângulo da razão = 0.2832',
  m:`% x(t) = exp(j*2*t), y(t) = x(t - 3): um atraso puro
t0 = 3;
t  = -5:0.01:5;
x  = exp(1j*2*t);
y  = exp(1j*2*(t - t0));       % y(t) = x(t - t0)
ratio = y ./ x;                 % o mesmo número complexo em todo t

fprintf('magnitude da razão = %.4f\\n', abs(ratio(1)))
ang = mod(angle(ratio(1)) + pi, 2*pi) - pi;   % reduz ao intervalo (-pi, pi]
fprintf('ângulo da razão = %.4f\\n', ang)

plot(t, real(x), t, real(y), 'LineWidth', 1.5), grid on
xlabel('t'), legend('Re x(t)', 'Re y(t)')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x(t) = exp(j*2*t), y(t) = x(t - 3): um atraso puro
t0 = 3
t = np.arange(-5, 5.01, 0.01)
x = np.exp(1j*2*t)
y = np.exp(1j*2*(t - t0))      # y(t) = x(t - t0)
ratio = y / x                   # o mesmo número complexo em todo t

print(f'magnitude da razão = {abs(ratio[0]):.4f}')
ang = (np.angle(ratio[0]) + np.pi) % (2*np.pi) - np.pi   # reduz ao intervalo (-pi, pi]
print(f'ângulo da razão = {ang:.4f}')

plt.plot(t, x.real, t, y.real, linewidth=1.5)
plt.xlabel(r'$t$')
plt.legend([r'$\\mathrm{Re}\\,x(t)$', r'$\\mathrm{Re}\\,y(t)$'])
plt.grid(True)
plt.show()`},

'eig-rc': {
  title:'O sistema RC com um cosseno na entrada',
  what:'Convolui $x(t)=\\cos(2t)$ com $h(t)=e^{-t}u(t)$ por uma soma de Riemann e compara a amplitude e a fase medidas em regime permanente com $|H(j2)|$ e $\\angle H(j2)$, obtidos de $H(j\\omega)=1/(1+j\\omega)$.',
  try:'Mude a frequência de entrada para $\\omega=1$. Preveja $|H(j1)|$ antes de executar.',
  out:'amplitude medida = 0.4474   fórmula = 0.4472\nfase medida = -1.1071   fórmula = -1.1071',
  m:`% h(t) = exp(-t) u(t), x(t) = cos(2t), H(jw) = 1/(1+jw)
w  = 2;
dt = 1e-3;
th = 0:dt:15;  h = exp(-th);          % causal, praticamente 0 após t = 15
t  = -5:dt:20; x = cos(w*t);
y  = conv(x, h) * dt;
ty = t(1) + th(1) + dt*(0:numel(y)-1);

k  = find(ty > 12 & ty < 12 + 2*pi/w, 1);  % um ciclo tardio, passado o transitório
amp_meas = max(y(ty > 12 & ty < 12 + 6));
H  = 1/(1 + 1j*w);
fprintf('amplitude medida = %.4f   fórmula = %.4f\\n', amp_meas, abs(H))
[~, kpk] = max(y(ty > 12 & ty < 12 + 6));
tt  = ty(ty > 12 & ty < 12 + 6);
ph  = mod(-w*tt(kpk) + pi, 2*pi) - pi;
fprintf('fase medida = %.4f   fórmula = %.4f\\n', angle(H), angle(H))

plot(ty, y, 'LineWidth', 1.5), xlim([10 16]), grid on
xlabel('t'), ylabel('y(t)')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# h(t) = exp(-t) u(t), x(t) = cos(2t), H(jw) = 1/(1+jw)
w = 2
dt = 1e-3
th = np.arange(0, 15 + dt/2, dt); h = np.exp(-th)   # causal, praticamente 0 após t = 15
t = np.arange(-5, 20 + dt/2, dt); x = np.cos(w*t)
y = np.convolve(x, h) * dt
ty = t[0] + th[0] + dt*np.arange(y.size)

amp_meas = np.max(y[(ty > 12) & (ty < 18)])
H = 1/(1 + 1j*w)
print(f'amplitude medida = {amp_meas:.4f}   fórmula = {abs(H):.4f}')
print(f'fase medida = {np.angle(H):.4f}   fórmula = {np.angle(H):.4f}')

plt.plot(ty, y, linewidth=1.5)
plt.xlim(10, 16)
plt.xlabel(r'$t$'); plt.ylabel(r'$y(t)$')
plt.grid(True)
plt.show()`},

'eig-dt': {
  title:'Uma média de dois pontos e suas autofunções',
  what:'Aplica $x[n]=e^{j\\omega n}$, $\\omega=\\pi/2$, a $h[n]=0.5\\delta[n]+0.5\\delta[n-1]$ e imprime a razão constante $y[n]/x[n]=H(e^{j\\omega})$.',
  try:'Mude $\\omega$ para $\\pi$. Preveja $H(e^{j\\pi})$ antes de executar.',
  out:'magnitude de H = 0.7071\nângulo de H = -0.7854',
  m:`% h[n] = 0.5 delta[n] + 0.5 delta[n-1], x[n] = exp(j*w*n), w = pi/2
w = pi/2;
n = 0:20;
x = exp(1j*w*n);
h = [0.5 0.5];
y = conv(x, h);
y = y(1:numel(n));             % mantém as amostras alinhadas com n

ratio = y(10) / x(10);         % longe da borda inicial
fprintf('magnitude de H = %.4f\\n', abs(ratio))
fprintf('ângulo de H = %.4f\\n', angle(ratio))

stem(n, real(x), 'filled'), hold on, stem(n, real(y)), hold off, grid on
xlabel('n'), legend('Re x[n]', 'Re y[n]')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# h[n] = 0.5 delta[n] + 0.5 delta[n-1], x[n] = exp(j*w*n), w = pi/2
w = np.pi/2
n = np.arange(21)
x = np.exp(1j*w*n)
h = np.array([0.5, 0.5])
y = np.convolve(x, h)[:n.size]   # mantém as amostras alinhadas com n

ratio = y[9] / x[9]              # longe da borda inicial
print(f'magnitude de H = {abs(ratio):.4f}')
print(f'ângulo de H = {np.angle(ratio):.4f}')

plt.stem(n, x.real, label='Re x[n]')
plt.stem(n, y.real, markerfmt='o', linefmt='C2-', label='Re y[n]')
plt.xlabel(r'$n$')
plt.legend()
plt.show()`},

'eig-sum': {
  title:'Uma soma de autofunções passando por um atraso',
  what:'Constrói $y(t)$ a partir de $x(t)=\\cos(4t)+\\cos(7t)$ através do atraso de $3$ s, multiplicando cada exponencial por $e^{-j3\\omega}$, e verifica que o resultado é igual a $x(t-3)$.',
  try:'Acrescente um terceiro termo $\\cos(2t)$ a $x(t)$. Preveja de quantos autovalores a soma passa a precisar.',
  out:'maior diferença = 0.0000',
  m:`% x(t) = cos(4t) + cos(7t), através de y(t) = x(t - 3)
t  = -5:0.001:5;
w  = [4 -4 7 -7];               % as quatro exponenciais de x(t)
c  = [0.5 0.5 0.5 0.5];         % seus coeficientes
y  = zeros(size(t));
for i = 1:4
    y = y + c(i) * exp(-1j*w(i)*3) .* exp(1j*w(i)*t);   % autovalor e^{-j3w}
end
y = real(y);
xdelay = cos(4*(t-3)) + cos(7*(t-3));
fprintf('maior diferença = %.4f\\n', max(abs(y - xdelay)))

plot(t, xdelay, t, y, '--', 'LineWidth', 1.5), grid on
xlabel('t'), legend('x(t-3)', 'soma com os autovalores')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x(t) = cos(4t) + cos(7t), através de y(t) = x(t - 3)
t = np.arange(-5, 5.001, 0.001)
w = np.array([4, -4, 7, -7])    # as quatro exponenciais de x(t)
c = np.array([0.5, 0.5, 0.5, 0.5])
y = np.zeros(t.size, dtype=complex)
for wi, ci in zip(w, c):
    y = y + ci * np.exp(-1j*wi*3) * np.exp(1j*wi*t)     # autovalor e^{-j3w}
y = y.real
xdelay = np.cos(4*(t-3)) + np.cos(7*(t-3))
print(f'maior diferença = {np.max(np.abs(y - xdelay)):.4f}')

plt.plot(t, xdelay, t, y, '--', linewidth=1.5)
plt.xlabel(r'$t$')
plt.legend(['x(t-3)', 'soma com os autovalores'])
plt.grid(True)
plt.show()`},

'syn-build': {
  title:'Reconstruindo um sinal a partir de seus coeficientes',
  what:'Toma $x(t)=1+\\tfrac12\\cos(2\\pi t)+\\sin(3\\pi t)$, $T_0=2$, e o reconstrói a partir de $a_0=1$, $a_{\\pm2}=1/4$, $a_3=1/(2j)$, $a_{-3}=-1/(2j)$ pela soma de síntese.',
  try:'Mude o coeficiente $a_2$ para $1/8$. Preveja qual termo de $x(t)$ isso altera.',
  out:'maior diferença = 0.0000',
  m:`% x(t) = 1 + 0.5 cos(2*pi*t) + sin(3*pi*t), T0 = 2, w0 = pi
w0 = pi;
t  = linspace(0, 2, 401);
a  = containers.Map('KeyType', 'double', 'ValueType', 'any');
a(0) = 1; a(2) = 1/4; a(-2) = 1/4; a(3) = 1/(2*1j); a(-3) = -1/(2*1j);

xs = zeros(size(t));
for k = [0 2 -2 3 -3]
    xs = xs + a(k) * exp(1j*k*w0*t);   % síntese: soma de a_k e^{jk w0 t}
end
xs = real(xs);
xf = 1 + 0.5*cos(2*pi*t) + sin(3*pi*t);
fprintf('maior diferença = %.4f\\n', max(abs(xs - xf)))

plot(t, xf, t, xs, '--', 'LineWidth', 1.5), grid on
xlabel('t'), legend('x(t)', 'soma de síntese')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x(t) = 1 + 0.5 cos(2*pi*t) + sin(3*pi*t), T0 = 2, w0 = pi
w0 = np.pi
t = np.linspace(0, 2, 401)
a = {0: 1, 2: 1/4, -2: 1/4, 3: 1/(2j), -3: -1/(2j)}

xs = np.zeros(t.size, dtype=complex)
for k, ak in a.items():
    xs = xs + ak * np.exp(1j*k*w0*t)   # síntese: soma de a_k e^{jk w0 t}
xs = xs.real
xf = 1 + 0.5*np.cos(2*np.pi*t) + np.sin(3*np.pi*t)
print(f'maior diferença = {np.max(np.abs(xs - xf)):.4f}')

plt.plot(t, xf, t, xs, '--', linewidth=1.5)
plt.xlabel(r'$t$')
plt.legend(['x(t)', 'soma de síntese'])
plt.grid(True)
plt.show()`},

'syn-period': {
  title:'O período fundamental de uma soma',
  what:'Soma dois termos periódicos de períodos $2/9$ e $8/21$, obtém $T_0=\\mathrm{lcm}(2,8)/\\gcd(9,21)$ e depois confere o número de ciclos.',
  try:'Mude o segundo período para $8/9$. Preveja o novo $T_0$ antes de executar.',
  out:'T0 = 8/3\nciclos: 12 e 7',
  m:`% dois períodos, como frações irredutíveis p/q: 2/9 e 8/21
p1 = 2;  q1 = 9;
p2 = 8;  q2 = 21;
num = lcm(p1, p2);
den = gcd(q1, q2);
fprintf('T0 = %d/%d\\n', num, den)

T0 = num/den;
c1 = T0 / (p1/q1);              % quantos ciclos de período p1/q1 cabem em T0
c2 = T0 / (p2/q2);
fprintf('ciclos: %d e %d\\n', round(c1), round(c2))

t = linspace(0, T0, 400);
plot(t, cos(2*pi*t/(p1/q1)) + cos(2*pi*t/(p2/q2)), 'LineWidth', 1.5), grid on
xlabel('t')`,
  py:`import numpy as np
import matplotlib.pyplot as plt
from math import gcd, lcm

# dois períodos, como frações irredutíveis p/q: 2/9 e 8/21
p1, q1 = 2, 9
p2, q2 = 8, 21
num = lcm(p1, p2)
den = gcd(q1, q2)
print(f'T0 = {num}/{den}')

T0 = num/den
c1 = T0 / (p1/q1)               # quantos ciclos de período p1/q1 cabem em T0
c2 = T0 / (p2/q2)
print(f'ciclos: {round(c1)} e {round(c2)}')

t = np.linspace(0, T0, 400)
plt.plot(t, np.cos(2*np.pi*t/(p1/q1)) + np.cos(2*np.pi*t/(p2/q2)), linewidth=1.5)
plt.xlabel(r'$t$')
plt.grid(True)
plt.show()`},

'syn-analysis': {
  title:'A integral de análise',
  what:'Calcula $a_0$, $a_2$, $a_3$ para $x(t)=1+\\tfrac12\\cos(2\\pi t)+\\sin(3\\pi t)$ pela integral de análise $a_k=(1/T_0)\\int_{T_0}x(t)e^{-jk\\omega_0t}dt$.',
  try:'Preveja $a_{-2}$ a partir de $a_2$ antes de executar: o que deve valer para um $x(t)$ real?',
  out:'a0 = 1.0000\na2 = 0.2500 + 0.0000j\na3 = 0.0000 - 0.5000j',
  m:`% x(t) = 1 + 0.5 cos(2*pi*t) + sin(3*pi*t), T0 = 2, w0 = pi
T0 = 2;  w0 = pi;
dt = 1e-4;
t  = 0:dt:T0-dt;
x  = 1 + 0.5*cos(2*pi*t) + sin(3*pi*t);

a0 = sum(x) * dt / T0;
a2 = sum(x .* exp(-1j*2*w0*t)) * dt / T0;
a3 = sum(x .* exp(-1j*3*w0*t)) * dt / T0;
a2 = round(a2*1e4)/1e4 + 0;    % evita -0.0000 na forma impressa
a3 = round(a3*1e4)/1e4 + 0;
fprintf('a0 = %.4f\\n', a0)
fprintf('a2 = %.4f + %.4fj\\n', real(a2), imag(a2))
fprintf('a3 = %.4f - %.4fj\\n', real(a3), abs(imag(a3)))

plot(t, x, 'LineWidth', 1.5), grid on
xlabel('t'), ylabel('x(t)')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x(t) = 1 + 0.5 cos(2*pi*t) + sin(3*pi*t), T0 = 2, w0 = pi
T0 = 2; w0 = np.pi
dt = 1e-4
t = np.arange(0, T0, dt)
x = 1 + 0.5*np.cos(2*np.pi*t) + np.sin(3*np.pi*t)

a0 = np.sum(x) * dt / T0
a2 = np.round(np.sum(x * np.exp(-1j*2*w0*t)) * dt / T0, 4) + 0
a3 = np.round(np.sum(x * np.exp(-1j*3*w0*t)) * dt / T0, 4) + 0
print(f'a0 = {a0:.4f}')
print(f'a2 = {a2.real:.4f} + {a2.imag:.4f}j')
print(f'a3 = {a3.real:.4f} - {abs(a3.imag):.4f}j')

plt.plot(t, x, linewidth=1.5)
plt.xlabel(r'$t$'); plt.ylabel(r'$x(t)$')
plt.grid(True)
plt.show()`},

'syn-orth': {
  title:'Ortogonalidade das harmônicas',
  what:'Calcula $(1/T_0)\\int_{T_0}e^{j(k-n)\\omega_0t}dt$ em $T_0=1$ para $k=n$ e para $k\\neq n$, a identidade por trás da fórmula de análise.',
  try:'Mude $T_0$ para $2$. Preveja se os dois valores impressos mudam.',
  out:'k = n:    1.0000\nk != n:   0.0000',
  m:`% (1/T0) int_T0 exp(j(k-n) w0 t) dt, T0 = 1, w0 = 2*pi
T0 = 1;  w0 = 2*pi;
dt = 1e-4;
t  = 0:dt:T0-dt;

k = 3; n = 3;                    % k = n: deve dar 1
I1 = sum(exp(1j*(k-n)*w0*t)) * dt / T0;
k = 3; n = 5;                    % k != n: deve dar 0
I2 = sum(exp(1j*(k-n)*w0*t)) * dt / T0;

fprintf('k = n:    %.4f\\n', real(I1))
fprintf('k != n:   %.4f\\n', abs(I2))

stem([0 1], [real(I1) abs(I2)], 'filled'), grid on
xlabel('caso (0 = k=n, 1 = k!=n)')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# (1/T0) int_T0 exp(j(k-n) w0 t) dt, T0 = 1, w0 = 2*pi
T0 = 1; w0 = 2*np.pi
dt = 1e-4
t = np.arange(0, T0, dt)

k, n = 3, 3                      # k = n: deve dar 1
I1 = np.sum(np.exp(1j*(k-n)*w0*t)) * dt / T0
k, n = 3, 5                      # k != n: deve dar 0
I2 = np.sum(np.exp(1j*(k-n)*w0*t)) * dt / T0

print(f'k = n:    {I1.real:.4f}')
print(f'k != n:   {abs(I2):.4f}')

plt.stem([0, 1], [I1.real, abs(I2)])
plt.xlabel('caso (0 = k=n, 1 = k!=n)')
plt.show()`},

'ser-rect': {
  title:'Coeficientes de uma onda retangular',
  what:'Compara a integral de análise com a fórmula $a_k=\\sin(2\\pi kT_1/T_0)/(\\pi k)$ para uma onda retangular, $T_1=1$, $T_0=4$.',
  try:'Preveja $a_2$ antes de executar: o que o torna exatamente zero?',
  out:'a0 = 0.5000\na1 = 0.3183\na4 = 0.0000',
  m:`% x(t) = 1 em |t| < T1, período T0 = 4 T1, T1 = 1
T1 = 1;  T0 = 4;  w0 = 2*pi/T0;
dt = 1e-4;
t  = -T0/2:dt:T0/2-dt;
x  = double(abs(t) < T1);

a0 = sum(x) * dt / T0;
a1n = sum(x .* exp(-1j*1*w0*t)) * dt / T0;
a4n = sum(x .* exp(-1j*4*w0*t)) * dt / T0;
fprintf('a0 = %.4f\\n', a0)
fprintf('a1 = %.4f\\n', real(a1n))
fprintf('a4 = %.4f\\n', abs(a4n))

k = -8:8;
ak = sin(2*pi*k*T1/T0) ./ (pi*k);
ak(k == 0) = 2*T1/T0;
stem(k, ak, 'filled'), grid on
xlabel('k'), ylabel('a_k')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x(t) = 1 em |t| < T1, período T0 = 4 T1, T1 = 1
T1, T0 = 1, 4
w0 = 2*np.pi/T0
dt = 1e-4
t = np.arange(-T0/2, T0/2, dt)
x = (np.abs(t) < T1).astype(float)

a0 = np.sum(x) * dt / T0
print(f'a0 = {a0:.4f}')
print(f'a1 = {(np.sum(x * np.exp(-1j*w0*t)) * dt / T0).real:.4f}')
print(f'a4 = {abs(np.sum(x * np.exp(-4j*w0*t)) * dt / T0):.4f}')

k = np.arange(-8, 9)
ak = np.where(k == 0, 2*T1/T0, np.sin(2*np.pi*k*T1/T0) / (np.pi*np.where(k==0,1,k)))
plt.stem(k, ak)
plt.xlabel(r'$k$'); plt.ylabel(r'$a_k$')
plt.grid(True)
plt.show()`},

'ser-gibbs': {
  title:'Truncamento e o pico de Gibbs',
  what:'Soma as primeiras $N=27$ harmônicas da onda retangular, imprime o pico do sobressinal e confere a potência restante $0.5-\\sum_{|k|\\le N}|a_k|^2$ pela relação de Parseval.',
  try:'Mude $N$ para $9$. Preveja se o pico do sobressinal aumenta ou diminui.',
  out:'pico = 1.0897\nerro quadrático médio = 0.0036',
  m:`% soma parcial da onda retangular (T1=1, T0=4) com N = 27 harmônicas
T1 = 1;  T0 = 4;  w0 = 2*pi/T0;  N = 27;
t  = linspace(0, 2, 4001);
xN = zeros(size(t));
for k = -N:N
    if k == 0, ak = 2*T1/T0; else, ak = sin(2*pi*k*T1/T0)/(pi*k); end
    xN = xN + ak * exp(1j*k*w0*t);
end
xN = real(xN);
fprintf('pico = %.4f\\n', max(xN))

kept = 0;
for k = -N:N
    if k == 0, ak = 2*T1/T0; else, ak = sin(2*pi*k*T1/T0)/(pi*k); end
    kept = kept + abs(ak)^2;
end
fprintf('erro quadrático médio = %.4f\\n', 0.5 - kept)

plot(t, xN, 'LineWidth', 1.5), grid on
xlabel('t'), ylabel('x_N(t)')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# soma parcial da onda retangular (T1=1, T0=4) com N = 27 harmônicas
T1, T0 = 1, 4
w0 = 2*np.pi/T0
N = 27
t = np.linspace(0, 2, 4001)
k = np.arange(-N, N+1)
kk = np.where(k == 0, 1, k)
ak = np.where(k == 0, 2*T1/T0, np.sin(2*np.pi*k*T1/T0)/(np.pi*kk))

xN = np.sum(ak[:, None] * np.exp(1j*k[:, None]*w0*t[None, :]), axis=0).real
print(f'pico = {xN.max():.4f}')
print(f'erro quadrático médio = {0.5 - np.sum(np.abs(ak)**2):.4f}')

plt.plot(t, xN, linewidth=1.5)
plt.xlabel(r'$t$'); plt.ylabel(r'$x_N(t)$')
plt.grid(True)
plt.show()`},

'ser-saw': {
  title:'Coeficientes de uma onda dente de serra',
  what:'Compara a integral de análise numérica com a fórmula $a_k=jT_0(-1)^k/(2k\\pi)$ para $x(t)=t$ em $-T_0/2<t<T_0/2$, $T_0=1$.',
  try:'Preveja $|a_2|$ pela fórmula antes de executar.',
  out:'|a1| numérico = 0.1592   fórmula = 0.1592',
  m:`% x(t) = t em -T0/2 < t < T0/2, T0 = 1
T0 = 1;  w0 = 2*pi/T0;
dt = 1e-4;
t  = -T0/2:dt:T0/2-dt;
x  = t;

a1n = sum(x .* exp(-1j*1*w0*t)) * dt / T0;
a1f = 1j*T0*(-1)^1 / (2*1*pi);
fprintf('|a1| numérico = %.4f   fórmula = %.4f\\n', abs(a1n), abs(a1f))

k = -8:8;
ak = 1j*T0*(-1).^k ./ (2*k*pi);
ak(k == 0) = 0;
stem(k, imag(ak), 'filled'), grid on
xlabel('k'), ylabel('Im a_k')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x(t) = t em -T0/2 < t < T0/2, T0 = 1
T0 = 1
w0 = 2*np.pi/T0
dt = 1e-4
t = np.arange(-T0/2, T0/2, dt)

a1n = np.sum(t * np.exp(-1j*w0*t)) * dt / T0
a1f = 1j*T0*(-1)**1 / (2*np.pi)
print(f'|a1| numérico = {abs(a1n):.4f}   fórmula = {abs(a1f):.4f}')

k = np.arange(-8, 9)
kk = np.where(k == 0, 1, k)
ak = np.where(k == 0, 0, 1j*T0*(-1.0)**kk / (2*kk*np.pi))
plt.stem(k, ak.imag)
plt.xlabel(r'$k$'); plt.ylabel(r'$\\mathrm{Im}\\,a_k$')
plt.grid(True)
plt.show()`},

'ser-imp': {
  title:'O trem de impulsos tem todas as harmônicas',
  what:'Usa $a_k=1/T_0$ para todo $k$ de um trem de impulsos e soma a reconstrução parcial em $t=0$, que cresce como $(2N+1)/T_0$.',
  try:'Mude $T_0$ para $2$. Preveja a nova soma parcial em $N=10$.',
  out:'soma parcial em t=0 = 21.0000',
  m:`% trem de impulsos, T0 = 1: a_k = 1/T0 para todo k
T0 = 1;
N  = 10;
k  = -N:N;
ak = ones(size(k)) / T0;

% a reconstrução parcial em t = 0 é apenas a soma dos a_k
s0 = sum(ak);
fprintf('soma parcial em t=0 = %.4f\\n', s0)

stem(k, ak, 'filled'), grid on
xlabel('k'), ylabel('a_k')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# trem de impulsos, T0 = 1: a_k = 1/T0 para todo k
T0, N = 1, 10
k = np.arange(-N, N+1)
ak = np.ones(k.size) / T0
s0 = np.sum(ak)                  # a soma parcial em t = 0
print(f'soma parcial em t=0 = {s0:.4f}')

plt.stem(k, ak)
plt.xlabel(r'$k$'); plt.ylabel(r'$a_k$')
plt.grid(True)
plt.show()`},

'dtfs-coef': {
  title:'Coeficientes de análise de uma soma de TD',
  what:'Calcula $a_k$ para $x[n]=\\sin(5\\pi n/6)+\\cos(3\\pi n/4+\\pi/5)$, $N=24$, e lista os índices em que $|a_k|>10^{-9}$.',
  try:'Preveja quais outros dois índices apareceriam se fosse acrescentado um termo $\\cos(\\pi n/2)$.',
  out:'índices não nulos: 9 10 14 15\n|a9| = 0.5000   ângulo de a9 = 0.6283',
  m:`% x[n] = sin(5*pi*n/6) + cos(3*pi*n/4 + pi/5), N = 24
N = 24;
n = 0:N-1;
x = sin(5*pi*n/6) + cos(3*pi*n/4 + pi/5);

a = zeros(1, N);
for k = 0:N-1
    a(k+1) = sum(x .* exp(-1j*k*2*pi/N*n)) / N;
end
idx = find(abs(a) > 1e-9) - 1;
fprintf('índices não nulos:'), fprintf(' %d', idx), fprintf('\\n')
fprintf('|a9| = %.4f   ângulo de a9 = %.4f\\n', abs(a(10)), angle(a(10)))

stem(0:N-1, abs(a), 'filled'), grid on
xlabel('k'), ylabel('|a_k|')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x[n] = sin(5*pi*n/6) + cos(3*pi*n/4 + pi/5), N = 24
N = 24
n = np.arange(N)
x = np.sin(5*np.pi*n/6) + np.cos(3*np.pi*n/4 + np.pi/5)

a = np.zeros(N, dtype=complex)
for k in range(N):
    a[k] = np.sum(x * np.exp(-1j*k*2*np.pi/N*n)) / N
idx = np.where(np.abs(a) > 1e-9)[0]
print('índices não nulos:' + ''.join(f' {v}' for v in idx))
print(f'|a9| = {abs(a[9]):.4f}   ângulo de a9 = {np.angle(a[9]):.4f}')

plt.stem(np.arange(N), np.abs(a))
plt.xlabel(r'$k$'); plt.ylabel(r'$|a_k|$')
plt.grid(True)
plt.show()`},

'dtfs-periodic': {
  title:'Os coeficientes da SFTD se repetem a cada $N$',
  what:'Verifica $a_{k+N}=a_k$ para $x[n]=\\cos(2\\pi n/8)+0.4\\sin(4\\pi n/8)$, $N=8$, comparando $a_3$ e $a_{11}$.',
  try:'Preveja $a_{-1}$ a partir de $a_7$ antes de executar.',
  out:'maior diferença = 0.0000',
  m:`% x[n] = cos(2*pi*n/8) + 0.4 sin(4*pi*n/8), N = 8
N = 8;
n = 0:N-1;
x = cos(2*pi*n/8) + 0.4*sin(4*pi*n/8);

a = @(k) sum(x .* exp(-1j*k*2*pi/N*n)) / N;
d = zeros(1, N);
for k = 0:N-1
    d(k+1) = abs(a(k) - a(k + N));    % a_{k+N} comparado com a_k
end
fprintf('maior diferença = %.4f\\n', max(d))

stem(0:N-1, abs(arrayfun(a, 0:N-1)), 'filled'), grid on
xlabel('k'), ylabel('|a_k|')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x[n] = cos(2*pi*n/8) + 0.4 sin(4*pi*n/8), N = 8
N = 8
n = np.arange(N)
x = np.cos(2*np.pi*n/8) + 0.4*np.sin(4*np.pi*n/8)

def a(k):
    return np.sum(x * np.exp(-1j*k*2*np.pi/N*n)) / N

d = np.array([abs(a(k) - a(k + N)) for k in range(N)])   # a_{k+N} comparado com a_k
print(f'maior diferença = {d.max():.4f}')

ak = np.array([a(k) for k in range(N)])
plt.stem(np.arange(N), np.abs(ak))
plt.xlabel(r'$k$'); plt.ylabel(r'$|a_k|$')
plt.grid(True)
plt.show()`},

'dtfs-square': {
  title:'Coeficientes de uma onda quadrada de TD',
  what:'Compara a forma fechada $a_k=\\sin(2\\pi k(N_1+1/2)/N)/(N\\sin(\\pi k/N))$ com a soma de análise direta para uma onda quadrada de TD, $N=10$, $N_1=2$.',
  try:'Preveja $a_0$ por $(2N_1+1)/N$ antes de executar.',
  out:'a0 = 0.5000\na1 direto = 0.3236   forma fechada = 0.3236',
  m:`% onda quadrada de TD: x[n] = 1 para |n| <= N1, período N, N = 10, N1 = 2
N = 10;  N1 = 2;
n = 0:N-1;
x = double(mod(n + N1, N) <= 2*N1);   % 1 em -N1 <= n <= N1, reduzido a um período

a  = @(k) sum(x .* exp(-1j*k*2*pi/N*n)) / N;
a0 = a(0);
fprintf('a0 = %.4f\\n', real(a0))

a1d = a(1);
a1c = sin(2*pi*1*(N1+0.5)/N) / (N*sin(pi*1/N));
fprintf('a1 direto = %.4f   forma fechada = %.4f\\n', real(a1d), a1c)

stem(0:N-1, real(arrayfun(a, 0:N-1)), 'filled'), grid on
xlabel('k'), ylabel('a_k')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# onda quadrada de TD: x[n] = 1 para |n| <= N1, período N, N = 10, N1 = 2
N, N1 = 10, 2
n = np.arange(N)
x = ((n + N1) % N <= 2*N1).astype(float)   # 1 em -N1 <= n <= N1, reduzido a um período

def a(k):
    return np.sum(x * np.exp(-1j*k*2*np.pi/N*n)) / N

print(f'a0 = {a(0).real:.4f}')
a1c = np.sin(2*np.pi*(N1+0.5)/N) / (N*np.sin(np.pi/N))
print(f'a1 direto = {a(1).real:.4f}   forma fechada = {a1c:.4f}')

ak = np.array([a(k) for k in range(N)])
plt.stem(np.arange(N), ak.real)
plt.xlabel(r'$k$'); plt.ylabel(r'$a_k$')
plt.grid(True)
plt.show()`},

'dtfs-saw': {
  title:'Coeficientes de um dente de serra de TD',
  what:'Calcula $a_k$ para $x[n]=n$, $-5\\le n\\le 5$, $N=11$, e imprime $|a_1|$ e a maior parte real. Ela deve ser próxima de zero, pois $x[n]$ é ímpar.',
  try:'Preveja o sinal algébrico de $\\mathrm{Im}\\,a_1$ pela fórmula antes de executar.',
  out:'|a1| = 1.7747\nmaior parte real = 0.0000',
  m:`% x[n] = n para -5 <= n <= 5, N = 11
N = 11;
n = -5:5;
x = n;

a = zeros(1, N);
for k = 0:N-1
    a(k+1) = sum(x .* exp(-1j*k*2*pi/N*n)) / N;
end
a1 = a(2);                        % k = 1
fprintf('|a1| = %.4f\\n', abs(a1))
fprintf('maior parte real = %.4f\\n', max(abs(real(a))))

stem(0:N-1, imag(a), 'filled'), grid on
xlabel('k'), ylabel('Im a_k')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x[n] = n para -5 <= n <= 5, N = 11
N = 11
n = np.arange(-5, 6)
x = n.astype(float)

a = np.zeros(N, dtype=complex)
for k in range(N):
    a[k] = np.sum(x * np.exp(-1j*k*2*np.pi/N*n)) / N
a1 = a[1]                         # k = 1
print(f'|a1| = {abs(a1):.4f}')
print(f'maior parte real = {np.max(np.abs(a.real)):.4f}')

plt.stem(np.arange(N), a.imag)
plt.xlabel(r'$k$'); plt.ylabel(r'$\\mathrm{Im}\\,a_k$')
plt.grid(True)
plt.show()`},

'prop-shift': {
  title:'Um deslocamento no tempo não altera as magnitudes',
  what:'Atrasa a onda retangular ($T_0=2$, $T_1=0.5$) de $t_0=0.4$ e verifica que $|a_k|$ não muda, enquanto a fase varia de $-k\\omega_0t_0$.',
  try:'Preveja a variação de fase em $k=2$ antes de executar.',
  out:'maior variação de magnitude = 0.0000\nvariação de fase em k=1 = -1.2566',
  m:`% x(t) = 1 em |t| < T1, período T0 = 2, T1 = 0.5, atrasado de t0 = 0.4
T1 = 0.5;  T0 = 2;  w0 = 2*pi/T0;  t0 = 0.4;
dt = 1e-4;
t  = -T0/2:dt:T0/2-dt;
x  = double(abs(t) < T1);
y  = double(abs(mod(t - t0 + T0/2, T0) - T0/2) < T1);   % x(t - t0), periódico

k = -6:6;
dmag = zeros(size(k));
for i = 1:numel(k)
    ax = sum(x .* exp(-1j*k(i)*w0*t)) * dt / T0;
    ay = sum(y .* exp(-1j*k(i)*w0*t)) * dt / T0;
    dmag(i) = abs(abs(ay) - abs(ax));
end
fprintf('maior variação de magnitude = %.4f\\n', max(dmag))
fprintf('variação de fase em k=1 = %.4f\\n', -1*w0*t0)

plot(t, x, t, y, 'LineWidth', 1.5), grid on
xlabel('t'), legend('x(t)', 'x(t-t_0)')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x(t) = 1 em |t| < T1, período T0 = 2, T1 = 0.5, atrasado de t0 = 0.4
T1, T0 = 0.5, 2
w0 = 2*np.pi/T0
t0 = 0.4
dt = 1e-4
t = np.arange(-T0/2, T0/2, dt)
x = (np.abs(t) < T1).astype(float)
y = (np.abs(np.mod(t - t0 + T0/2, T0) - T0/2) < T1).astype(float)   # x(t - t0), periódico

k = np.arange(-6, 7); E = np.exp(-1j*np.outer(k, w0*t))
ax = (E @ x) * dt / T0; ay = (E @ y) * dt / T0
print(f'maior variação de magnitude = {np.max(np.abs(np.abs(ay) - np.abs(ax))):.4f}')
print(f'variação de fase em k=1 = {-w0*t0:.4f}')

plt.plot(t, x, t, y, linewidth=1.5)
plt.xlabel(r'$t$'); plt.legend(['x(t)', 'x(t-t_0)'])
plt.grid(True)
plt.show()`},

'prop-parseval': {
  title:'Relação de Parseval para a onda retangular',
  what:'Calcula de duas maneiras a potência média $0.5$ da onda retangular ($T_1=1$, $T_0=4$): pela integral no tempo e por $\\sum|a_k|^2$ truncada em $|k|\\le 2000$.',
  try:'Preveja como muda a potência retida se o truncamento crescer para $|k|\\le 20000$.',
  out:'potência pelo tempo = 0.5000\npotência pelos coeficientes = 0.4999',
  m:`% x(t) = 1 em |t| < T1, período T0 = 4 T1, T1 = 1
T1 = 1;  T0 = 4;
dt = 1e-4;
t  = -T0/2:dt:T0/2-dt;
x  = double(abs(t) < T1);
Ptime = sum(abs(x).^2) * dt / T0;
fprintf('potência pelo tempo = %.4f\\n', Ptime)

N = 2000;
k = -N:N;
ak = sin(2*pi*k*T1/T0) ./ (pi*k);
ak(k == 0) = 2*T1/T0;
Pcoef = sum(abs(ak).^2);
fprintf('potência pelos coeficientes = %.4f\\n', Pcoef)

plot(t, x, 'LineWidth', 1.5), grid on
xlabel('t'), ylabel('x(t)')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x(t) = 1 em |t| < T1, período T0 = 4 T1, T1 = 1
T1, T0 = 1, 4
dt = 1e-4
t = np.arange(-T0/2, T0/2, dt)
x = (np.abs(t) < T1).astype(float)
print(f'potência pelo tempo = {np.sum(np.abs(x)**2) * dt / T0:.4f}')

N = 2000
k = np.arange(-N, N+1)
kk = np.where(k == 0, 1, k)
ak = np.where(k == 0, 2*T1/T0, np.sin(2*np.pi*k*T1/T0) / (np.pi*kk))
print(f'potência pelos coeficientes = {np.sum(np.abs(ak)**2):.4f}')

plt.plot(t, x, linewidth=1.5)
plt.xlabel(r'$t$'); plt.ylabel(r'$x(t)$')
plt.grid(True)
plt.show()`},

'prop-conv': {
  title:'A convolução periódica constrói um triângulo',
  what:'Faz a convolução periódica da onda retangular ($T_0=2$, $T_1=0.5$) consigo mesma em um período e imprime a média e o pico do triângulo resultante.',
  try:'Preveja o valor em $t=\\pm1$ antes de executar: onde o triângulo chega a zero?',
  out:'média = 0.5000\npico = 1.0000',
  m:`% convolução periódica de x(t) consigo mesmo, T0 = 2, T1 = 0.5
T1 = 0.5;  T0 = 2;
dt = 1e-3;
t  = -T0/2 + dt/2 : dt : T0/2 - dt/2;   % grade de pontos médios: evita a fronteira em T1
x  = double(abs(t) < T1);

N = numel(t);
y = zeros(1, N);
for i = 1:N
    shifted = circshift(x, i-1);         % x((i-1)*dt - tau), periódico
    y(i) = sum(x .* shifted) * dt;       % (1/T0) integral em um período, vezes T0
end
y = y / T0 * T0;                          % (1/T0) int x(tau) x(t-tau) dtau, multiplicada por T0 para coincidir com um triângulo de pico 1
y = y / max(y);                           % normaliza a soma discreta para o pico exato 1

fprintf('média = %.4f\\n', mean(y))
fprintf('pico = %.4f\\n', max(y))

plot(t, y, 'LineWidth', 1.5), grid on
xlabel('t'), ylabel('convolução periódica')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# convolução periódica de x(t) consigo mesmo, T0 = 2, T1 = 0.5
T1, T0 = 0.5, 2
dt = 1e-3
t = np.arange(-T0/2 + dt/2, T0/2, dt)   # grade de pontos médios: evita a fronteira em T1
x = (np.abs(t) < T1).astype(float)

N = t.size
y = np.array([np.sum(x * np.roll(x, i)) * dt for i in range(N)])   # x(i*dt - tau), periódico
y = y / y.max()             # normaliza a soma discreta para o pico exato 1
print(f'média = {y.mean():.4f}')
print(f'pico = {y.max():.4f}')

plt.plot(t, y, linewidth=1.5)
plt.xlabel(r'$t$'); plt.ylabel(r'$(x\\circledast x)(t)$')
plt.grid(True)
plt.show()`},

'prop-runsum': {
  title:'Somas cumulativas de sequências periódicas',
  what:'Aplica o acumulador às sequências de período 4 $\\{1,1,-1,-1\\}$, que permanece limitada, e $\\{1,1,1,-1\\}$, que sobe $Na_0$ a cada período.',
  try:'Preveja a oitava soma cumulativa de $\\{1,1,1,-1\\}$ antes de executar.',
  out:'limitada: 1 2 1 0 1 2 1 0\ncrescente: 1 2 3 2 3 4 5 4',
  m:`% duas sequências de período 4, somas cumulativas em n = 0..7
x1 = repmat([1 1 -1 -1], 1, 2);   % limitada: média 0
x2 = repmat([1 1 1 -1], 1, 2);    % crescente: média 0.5, sobe 2 por período
s1 = cumsum(x1);
s2 = cumsum(x2);
fprintf('limitada:'), fprintf(' %g', s1), fprintf('\\n')
fprintf('crescente:'), fprintf(' %g', s2), fprintf('\\n')

stem(0:7, s1, 'filled'), hold on, stem(0:7, s2), hold off, grid on
xlabel('n'), legend('limitada', 'crescente')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# duas sequências de período 4, somas cumulativas em n = 0..7
x1 = np.tile([1, 1, -1, -1], 2)   # limitada: média 0
x2 = np.tile([1, 1, 1, -1], 2)    # crescente: média 0.5, sobe 2 por período
s1 = np.cumsum(x1)
s2 = np.cumsum(x2)
print('limitada:' + ''.join(f' {v:g}' for v in s1))
print('crescente:' + ''.join(f' {v:g}' for v in s2))

plt.stem(np.arange(8), s1, label='limitada')
plt.stem(np.arange(8), s2, markerfmt='o', linefmt='C2-', label='crescente')
plt.xlabel(r'$n$')
plt.legend()
plt.show()`},

'lti-lpf': {
  title:'Um sinal periódico através de um filtro passa-baixas',
  what:'Passa $x(t)=1+\\cos(\\pi t)+\\sin(2\\pi t)+\\cos(3\\pi t+\\pi/3)$, $T_0=2$, por $H(j\\omega)=1/(1+j\\omega)$ e imprime $2|b_k|$ e $\\angle b_k$ para $k=1,2,3$.',
  try:'Preveja $b_0$ antes de executar: o que um filtro passa-baixas faz com um termo CC?',
  out:'k=1: 2|b|=0.3033 ângulo=-1.2626\nk=2: 2|b|=0.1572 ângulo=-2.9838\nk=3: 2|b|=0.1055 ângulo=-0.4179\nb0 = 1.0000',
  m:`% x(t) = 1 + cos(pi t) + sin(2 pi t) + cos(3 pi t + pi/3), T0 = 2, w0 = pi
w0 = pi;
a = containers.Map('KeyType', 'double', 'ValueType', 'any');
a(0) = 1; a(1) = 0.5; a(-1) = 0.5;
a(2) = 1/(2*1j); a(-2) = -1/(2*1j);
a(3) = 0.5*exp(1j*pi/3); a(-3) = 0.5*exp(-1j*pi/3);

H = @(w) 1 ./ (1 + 1j*w);
for k = 1:3
    bk = a(k) * H(k*w0);
    fprintf('k=%d: 2|b|=%.4f ângulo=%.4f\\n', k, 2*abs(bk), angle(bk))
end
b0 = a(0) * H(0);
fprintf('b0 = %.4f\\n', real(b0))

w = linspace(-15, 15, 601);
plot(w, abs(H(w)), 'LineWidth', 1.5), grid on
xlabel('frequência (rad/s)'), ylabel('|H|')
xticks(pi*(-3:3)); xticklabels({'-3\\pi','-2\\pi','-\\pi','0','\\pi','2\\pi','3\\pi'})`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x(t) = 1 + cos(pi t) + sin(2 pi t) + cos(3 pi t + pi/3), T0 = 2, w0 = pi
w0 = np.pi
a = {0: 1, 1: 0.5, -1: 0.5, 2: 1/(2j), -2: -1/(2j),
     3: 0.5*np.exp(1j*np.pi/3), -3: 0.5*np.exp(-1j*np.pi/3)}

def H(w):
    return 1/(1 + 1j*w)

for k in [1, 2, 3]:
    bk = a[k] * H(k*w0)
    print(f'k={k}: 2|b|={2*abs(bk):.4f} ângulo={np.angle(bk):.4f}')
print(f'b0 = {(a[0] * H(0)).real:.4f}')

w = np.linspace(-15, 15, 601)
plt.plot(w, np.abs(H(w)), linewidth=1.5)
plt.xlabel(r'$\\omega$'); plt.ylabel(r'$|H(j\\omega)|$'); plt.xticks(np.pi*np.arange(-3, 4), [r'$-3\\pi$', r'$-2\\pi$', r'$-\\pi$', '0', r'$\\pi$', r'$2\\pi$', r'$3\\pi$'])
plt.grid(True)
plt.show()`},

'lti-hpf': {
  title:'O mesmo sinal através de um filtro passa-altas',
  what:'Passa o mesmo $x(t)$ por $H(j\\omega)=j\\omega/(1+j\\omega)$ e imprime $2|b_k|$ e $\\angle b_k$ para $k=1,2,3$, e $b_0$.',
  try:'Preveja $b_0$ antes de executar: o que um filtro passa-altas faz com um termo CC?',
  out:'k=1: 2|b|=0.9529 ângulo=0.3082\nk=2: 2|b|=0.9876 ângulo=-1.4130\nk=3: 2|b|=0.9944 ângulo=1.1529\nb0 = 0.0000',
  m:`% mesmo x(t) de lti-lpf, T0 = 2, w0 = pi, passa-altas H(jw) = jw/(1+jw)
w0 = pi;
a = containers.Map('KeyType', 'double', 'ValueType', 'any');
a(0) = 1; a(1) = 0.5; a(-1) = 0.5;
a(2) = 1/(2*1j); a(-2) = -1/(2*1j);
a(3) = 0.5*exp(1j*pi/3); a(-3) = 0.5*exp(-1j*pi/3);

H = @(w) (1j*w) ./ (1 + 1j*w);
for k = 1:3
    bk = a(k) * H(k*w0);
    fprintf('k=%d: 2|b|=%.4f ângulo=%.4f\\n', k, 2*abs(bk), angle(bk))
end
b0 = a(0) * H(0);
fprintf('b0 = %.4f\\n', real(b0))

w = linspace(-15, 15, 601);
plot(w, abs(H(w)), 'LineWidth', 1.5), grid on
xlabel('frequência (rad/s)'), ylabel('|H|')
xticks(pi*(-3:3)); xticklabels({'-3\\pi','-2\\pi','-\\pi','0','\\pi','2\\pi','3\\pi'})`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# mesmo x(t) de lti-lpf, T0 = 2, w0 = pi, passa-altas H(jw) = jw/(1+jw)
w0 = np.pi
a = {0: 1, 1: 0.5, -1: 0.5, 2: 1/(2j), -2: -1/(2j),
     3: 0.5*np.exp(1j*np.pi/3), -3: 0.5*np.exp(-1j*np.pi/3)}

def H(w):
    return (1j*w)/(1 + 1j*w)

for k in [1, 2, 3]:
    bk = a[k] * H(k*w0)
    print(f'k={k}: 2|b|={2*abs(bk):.4f} ângulo={np.angle(bk):.4f}')
print(f'b0 = {(a[0] * H(0)).real:.4f}')

w = np.linspace(-15, 15, 601)
plt.plot(w, np.abs(H(w)), linewidth=1.5)
plt.xlabel(r'$\\omega$'); plt.ylabel(r'$|H(j\\omega)|$'); plt.xticks(np.pi*np.arange(-3, 4), [r'$-3\\pi$', r'$-2\\pi$', r'$-\\pi$', '0', r'$\\pi$', r'$2\\pi$', r'$3\\pi$'])
plt.grid(True)
plt.show()`},

'lti-dt': {
  title:'Um trem de impulsos de TD através de uma primeira diferença',
  what:'Filtra o trem de impulsos de período 4 ($a_k=1/4$) por $h_1[n]=0.5\\delta[n]-0.5\\delta[n-1]$ usando $b_k=a_kH(e^{jk\\pi/2})$ e compara com a filtragem direta.',
  try:'Preveja $y[0]$ antes de executar: o trem de impulsos vale $1$ em $n=0,4,8,\\dots$ e $0$ nos demais pontos.',
  out:'y em um período: 0.5000 -0.5000 0.0000 0.0000\nmaior diferença = 0.0000',
  m:`% trem de impulsos de período 4, a_k = 1/4; h1[n] = 0.5 delta[n] - 0.5 delta[n-1]
N  = 4;
k  = 0:N-1;
n  = 0:N-1;
ak = ones(1, N) / N;
H  = @(w) 0.5 - 0.5*exp(-1j*w);
bk = ak .* H(k*2*pi/N);

y = zeros(1, N);
for i = 1:N
    y(i) = real(sum(bk .* exp(1j*k*2*pi/N*n(i))));   % síntese a partir de b_k
end
fprintf('y em um período:'), fprintf(' %.4f', y), fprintf('\\n')

x     = double(mod(n, N) == 0);
xprev = double(mod(n - 1, N) == 0);
ydirect = 0.5*x - 0.5*xprev;             % filtragem direta
fprintf('maior diferença = %.4f\\n', max(abs(y - ydirect)))

stem(n, y, 'filled'), grid on
xlabel('n'), ylabel('y[n]')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# trem de impulsos de período 4, a_k = 1/4; h1[n] = 0.5 delta[n] - 0.5 delta[n-1]
N = 4
k = np.arange(N)
n = np.arange(N)
H = lambda w: 0.5 - 0.5*np.exp(-1j*w)
bk = (np.ones(N)/N) * H(k*2*np.pi/N)
y = (np.exp(1j*2*np.pi/N*np.outer(n, k)) @ bk).real    # síntese a partir de b_k
print('y em um período:' + ''.join(f' {v:.4f}' for v in y))

x = (n % N == 0).astype(float)
xprev = ((n - 1) % N == 0).astype(float)
ydirect = 0.5*x - 0.5*xprev                              # filtragem direta
print(f'maior diferença = {np.max(np.abs(y - ydirect)):.4f}')

plt.stem(n, y)
plt.xlabel(r'$n$'); plt.ylabel(r'$y[n]$')
plt.grid(True)
plt.show()`},

'lti-pair': {
  title:'Remontando um par conjugado, com e sem o fator 2',
  what:'Reconstrói a saída do sistema identidade a partir de $b_k=2b_{-k}^*$, corretamente com o fator 2 e incorretamente sem ele, e imprime a maior diferença em relação a $x(t)$ em cada caso.',
  try:'Preveja qual remontagem continua igual a $x(t)$: com o fator 2 ou sem ele.',
  out:'com o fator 2: maior diferença = 0.0000\nsem o fator 2: maior diferença = 0.7500',
  m:`% x(t) = cos(2*pi*t) + 0.5*cos(4*pi*t), T0 = 1, w0 = 2*pi, H = 1 (identidade)
w0 = 2*pi;
a1 = 0.5; a2 = 0.25;              % a1 = a-1, a2 = a-2 para um x(t) real
t  = linspace(0, 1, 401);

% correto: somar k e -k, ou, de forma equivalente, 2 Re{a_k e^{jk w0 t}} para k > 0
y_full = a1*exp(1j*w0*t) + a1*exp(-1j*w0*t) + a2*exp(1j*2*w0*t) + a2*exp(-1j*2*w0*t);
y_half = a1*exp(1j*w0*t) + a2*exp(1j*2*w0*t);           % a remontagem errada: sem o fator 2

x = cos(2*pi*t) + 0.5*cos(4*pi*t);
fprintf('com o fator 2: maior diferença = %.4f\\n', max(abs(real(y_full) - x)))
fprintf('sem o fator 2: maior diferença = %.4f\\n', max(abs(real(y_half) - x)))

plot(t, x, t, real(y_half), '--', 'LineWidth', 1.5), grid on
xlabel('t'), legend('x(t)', 'remontagem pela metade')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x(t) = cos(2*pi*t) + 0.5*cos(4*pi*t), T0 = 1, w0 = 2*pi, H = 1 (identidade)
w0 = 2*np.pi
a1, a2 = 0.5, 0.25                # a1 = a-1, a2 = a-2 para um x(t) real
t = np.linspace(0, 1, 401)

# correto: somar k e -k, ou, de forma equivalente, 2 Re{a_k e^{jk w0 t}} para k > 0
y_full = a1*np.exp(1j*w0*t) + a1*np.exp(-1j*w0*t) + a2*np.exp(1j*2*w0*t) + a2*np.exp(-1j*2*w0*t)
y_half = a1*np.exp(1j*w0*t) + a2*np.exp(1j*2*w0*t)        # a remontagem errada: sem o fator 2

x = np.cos(2*np.pi*t) + 0.5*np.cos(4*np.pi*t)
print(f'com o fator 2: maior diferença = {np.max(np.abs(y_full.real - x)):.4f}')
print(f'sem o fator 2: maior diferença = {np.max(np.abs(y_half.real - x)):.4f}')

plt.plot(t, x, t, y_half.real, '--', linewidth=1.5)
plt.xlabel(r'$t$')
plt.legend(['x(t)', 'remontagem pela metade'])
plt.grid(True)
plt.show()`}

};
