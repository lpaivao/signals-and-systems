/* ==========================================================================
   Code for Module 7: programs in MATLAB and Python
   One entry a program, keyed by a short name. Each program works a signal
   or a sampling rate from the section and prints the number the section
   computes, with the same wording in both languages, so `out` is one text
   for both. MATLAB uses no toolbox; Python uses NumPy and Matplotlib only.
   `title`, `what` and `try` are student text and go through md(); the code
   is plain text. Each section closes with a code page (`CODE_BANKS_M7`)
   that pages through its programs.
   verify/code_check.py runs every entry in both languages and compares
   what it prints with `out`.
   ========================================================================== */
const CODE_BANKS_M7 = {
  /* <m7-s1-bank> */
  'm7-code-sampler':   ['m7s1-samples', 'm7s1-rates', 'm7s1-sum', 'm7s1-guard'],
  /* </m7-s1-bank> */

  /* <m7-s2-bank> */
  'm7-code-nyquist':   ['m7s2-rates', 'm7s2-boundary', 'm7s2-period', 'm7s2-peak', 'm7s2-bandpass'],
  /* </m7-s2-bank> */

  /* <m7-s3-bank> */
  'm7-code-recon':     ['m7s3-interp', 'm7s3-zoh', 'm7s3-foh', 'm7s3-hold', 'm7s3-tone'],
  /* </m7-s3-bank> */

  /* <m7-s4-bank> */
  'm7-code-alias':    ['m7s4-fold', 'm7s4-periods', 'm7s4-two', 'm7s4-aa', 'm7s4-wheel'],
  /* </m7-s4-bank> */

  /* <m7-s5-bank> */
  'm7-code-dtproc':   ['m7s5-map', 'm7s5-lowpass', 'm7s5-diff', 'm7s5-delay', 'm7s5-quant'],
  /* </m7-s5-bank> */

  /* <m7-s6-bank> */
  'm7-code-rate':     ['m7s6-sample', 'm7s6-decim', 'm7s6-interp', 'm7s6-ratio'],
  /* </m7-s6-bank> */
};

const CODE_M7 = {

/* <m7-s1-code> */
'm7s1-samples': {
  title:'Amostras do sinal de referência',
  what:'Amostra $x(t)=\\bigl(\\sin(\\pi t)/(\\pi t)\\bigr)^{2}$ a cada $T=0.25$ s e imprime $x[n]=x(nT)$ para $n=0,\\dots,4$.',
  try:'Mude $T$ para $0.125$. Preveja o primeiro $n>0$ em que $x[n]=0$ antes de executar.',
  out:'x[0..4] = 1.0000 0.8106 0.4053 0.0901 0.0000\nprimeiro zero depois de n = 0: n = 4',
  m:`% amostras de x(t) = (sin(pi t)/(pi t))^2 tomadas a cada T = 0.25 s
T = 0.25;
x = @(t) (sin(pi*t+eps)./(pi*t+eps)).^2;   % eps evita 0/0 em t = 0

n  = 0:4;
xn = x(n*T);                               % x[n] = x(nT)
fprintf('x[0..4] = %s\\n', strtrim(sprintf('%.4f ', xn)))
fprintf('primeiro zero depois de n = 0: n = %d\\n', round(1/T))

t  = linspace(-2, 2, 801);
nn = -8:8;
plot(t, x(t), '--'), hold on
stem(nn*T, x(nn*T), 'filled')
xlabel('t (s)'), ylabel('x(t) e x(nT)')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# amostras de x(t) = (sin(pi t)/(pi t))^2 tomadas a cada T = 0.25 s
T = 0.25
eps = np.finfo(float).eps
x = lambda t: (np.sin(np.pi*t+eps)/(np.pi*t+eps))**2   # eps evita 0/0 em t = 0

n = np.arange(5)
xn = x(n*T)                                # x[n] = x(nT)
print('x[0..4] = ' + ' '.join(f'{v:.4f}' for v in xn))
print(f'primeiro zero depois de n = 0: n = {round(1/T)}')

t = np.linspace(-2, 2, 801)
nn = np.arange(-8, 9)
plt.plot(t, x(t), '--')
plt.stem(nn*T, x(nn*T))
plt.xlabel(r'$t$ (s)'); plt.ylabel(r'$x(t)$ e $x(nT)$')
plt.show()`},

'm7s1-rates': {
  title:'Um período, duas taxas',
  what:'Converte $T=0.25$ ms em $\\omega_s$ em rad/s e $f_s$ em Hz, e verifica $\\omega_sT=2\\pi$ e $f_sT=1$.',
  try:'Mude $T$ para $0.5$ ms. Preveja as duas taxas antes de executar.',
  out:'ws = 8000*pi rad/s   fs = 4000 Hz\nverificação: ws*T = 2.0000*pi   fs*T = 1.0000\namostras por ms: 4',
  m:`% um período de amostragem, duas taxas: T = 0.25 ms
T  = 0.25e-3;                 % período de amostragem em segundos
ws = 2*pi/T;                  % frequência angular de amostragem, rad/s
fs = 1/T;                     % frequência de amostragem, Hz
fprintf('ws = %.0f*pi rad/s   fs = %.0f Hz\\n', ws/pi, fs)
fprintf('verificação: ws*T = %.4f*pi   fs*T = %.4f\\n', ws*T/pi, fs*T)
fprintf('amostras por ms: %d\\n', round(1e-3*fs))

t = linspace(0, 2e-3, 2001);  % 2 ms
n = 0:round(2e-3*fs);
plot(t*1e3, cos(ws*t)), hold on
stem(n*T*1e3, ones(size(n)), 'filled')
xlabel('t (ms)'), ylabel('cos(w_s t) e p(t)')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# um período de amostragem, duas taxas: T = 0.25 ms
T = 0.25e-3                   # período de amostragem em segundos
ws = 2*np.pi/T                # frequência angular de amostragem, rad/s
fs = 1/T                      # frequência de amostragem, Hz
print(f'ws = {ws/np.pi:.0f}*pi rad/s   fs = {fs:.0f} Hz')
print(f'verificação: ws*T = {ws*T/np.pi:.4f}*pi   fs*T = {fs*T:.4f}')
print(f'amostras por ms: {round(1e-3*fs)}')

t = np.linspace(0, 2e-3, 2001)   # 2 ms
n = np.arange(round(2e-3*fs)+1)
plt.plot(t*1e3, np.cos(ws*t))
plt.stem(n*T*1e3, np.ones(len(n)))
plt.xlabel(r'$t$ (ms)'); plt.ylabel(r'$\\cos(\\omega_s t)$ e $p(t)$')
plt.show()`},

'm7s1-sum': {
  title:'O espectro amostrado, de duas formas',
  what:'Com $T=0.4$ s, calcula $X_p(j\\omega)$ a partir das amostras, $\\sum_n x(nT)e^{-j\\omega nT}$, e a partir das cópias, $\\frac{1}{T}\\sum_k X(j(\\omega-k\\omega_s))$, em $\\omega=\\pi$, $2.5\\pi$ e $4\\pi$.',
  try:'Mude $T$ para $0.25$. Preveja o valor em $\\omega=\\pi$ antes de executar.',
  out:'w = 1.0 pi: pelas amostras 1.2500   pelas cópias 1.2500\nw = 2.5 pi: pelas amostras 0.0000   pelas cópias 0.0000\nw = 4.0 pi: pelas amostras 1.2500   pelas cópias 1.2500',
  m:`% X_p(jw) de duas formas, x(t) = (sin(pi t)/(pi t))^2, T = 0.4 s
T  = 0.4;  ws = 2*pi/T;  wM = 2*pi;
x  = @(t) (sin(pi*t+eps)./(pi*t+eps)).^2;
X  = @(w) max(0, 1 - abs(w)/wM);          % triângulo, nulo além de wM
n  = -100000:100000;                       % amostras x(nT)
k  = -5:5;                                 % cópias em k*ws
for w = [1 2.5 4]*pi
    Xs = real(sum(x(n*T) .* exp(-1j*w*n*T)));   % transformada das amostras
    Xc = sum(X(w - k*ws)) / T;                   % (1/T) soma das cópias
    fprintf('w = %.1f pi: pelas amostras %.4f   pelas cópias %.4f\\n', w/pi, abs(Xs), Xc)
end

w  = linspace(-12*pi, 12*pi, 2401);
Xp = zeros(size(w));
for kk = k
    Xp = Xp + X(w - kk*ws)/T;
end
plot(w, Xp), xlabel('ω (rad/s)'), ylabel('X_p(jω)')
xticks((-10:5:10)*pi), xticklabels({'-10π', '-5π', '0', '5π', '10π'})`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# X_p(jw) de duas formas, x(t) = (sin(pi t)/(pi t))^2, T = 0.4 s
T = 0.4; ws = 2*np.pi/T; wM = 2*np.pi
eps = np.finfo(float).eps
x = lambda t: (np.sin(np.pi*t+eps)/(np.pi*t+eps))**2
X = lambda w: np.maximum(0, 1 - np.abs(w)/wM)   # triângulo, nulo além de wM
n = np.arange(-100000, 100001)                  # amostras x(nT)
k = np.arange(-5, 6)                            # cópias em k*ws
for w in np.array([1, 2.5, 4])*np.pi:
    Xs = np.sum(x(n*T) * np.exp(-1j*w*n*T)).real   # transformada das amostras
    Xc = np.sum(X(w - k*ws)) / T                    # (1/T) soma das cópias
    print(f'w = {w/np.pi:.1f} pi: pelas amostras {abs(Xs):.4f}   pelas cópias {Xc:.4f}')

w = np.linspace(-12*np.pi, 12*np.pi, 2401)
Xp = sum(X(w - kk*ws)/T for kk in k)
plt.plot(w, Xp)
plt.xticks(np.arange(-10, 11, 5)*np.pi, [rf'\${m}\\pi$' if m else '0' for m in range(-10, 11, 5)])
plt.xlabel(r'$\\omega$ (rad/s)'); plt.ylabel(r'$X_p(j\\omega)$')
plt.show()`},

'm7s1-guard': {
  title:'Banda de guarda em três taxas',
  what:'Para $\\omega_M=2\\pi$ rad/s e $T=0.4$, $0.5$ e $2/3$ s, imprime $\\omega_s$ e a banda de guarda $\\omega_s-2\\omega_M$, e desenha os três espectros amostrados.',
  try:'Acrescente $T=0.25$ s à lista. Preveja sua banda de guarda antes de executar.',
  out:'T = 0.40 s: ws = 5.00 pi, guarda = 1.00 pi rad/s\nT = 0.50 s: ws = 4.00 pi, guarda = 0.00 pi rad/s\nT = 0.67 s: ws = 3.00 pi, guarda = -1.00 pi rad/s',
  m:`% banda de guarda ws - 2*wM para três períodos de amostragem, wM = 2*pi rad/s
wM = 2*pi;
w  = linspace(-10*pi, 10*pi, 2001);
X  = @(w) max(0, 1 - abs(w)/wM);          % um espectro triangular
Ts = [0.4 0.5 2/3];
for i = 1:3
    T  = Ts(i);  ws = 2*pi/T;
    fprintf('T = %.2f s: ws = %.2f pi, guarda = %.2f pi rad/s\\n', T, ws/pi, (ws-2*wM)/pi)
    Xp = zeros(size(w));
    for k = -4:4
        Xp = Xp + X(w - k*ws)/T;          % cópias em k*ws, cada uma com altura 1/T
    end
    subplot(3, 1, i), plot(w, Xp), ylabel('X_p(jω)')
    xticks((-8:4:8)*pi), xticklabels({'-8π', '-4π', '0', '4π', '8π'})
end
xlabel('ω (rad/s)')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# banda de guarda ws - 2*wM para três períodos de amostragem, wM = 2*pi rad/s
wM = 2*np.pi
w = np.linspace(-10*np.pi, 10*np.pi, 2001)
X = lambda w: np.maximum(0, 1 - np.abs(w)/wM)   # um espectro triangular
fig, ax = plt.subplots(3, 1, sharex=True)
for i, T in enumerate([0.4, 0.5, 2/3]):
    ws = 2*np.pi/T
    print(f'T = {T:.2f} s: ws = {ws/np.pi:.2f} pi, guarda = {(ws-2*wM)/np.pi:.2f} pi rad/s')
    Xp = sum(X(w - k*ws)/T for k in range(-4, 5))   # cópias em k*ws, cada uma com altura 1/T
    ax[i].plot(w, Xp)
    ax[i].set_ylabel(r'$X_p(j\\omega)$')
ax[2].set_xticks(np.arange(-8, 9, 4)*np.pi)
ax[2].set_xticklabels([rf'\${m}\\pi$' if m else '0' for m in range(-8, 9, 4)])
ax[2].set_xlabel(r'$\\omega$ (rad/s)')
plt.show()`},
/* </m7-s1-code> */

/* <m7-s2-code> */
'm7s2-rates': {
  title:'Um sinal em três períodos de amostragem',
  what:'Toma o espectro triangular com $\\omega_M=2\\pi$ rad/s e imprime a taxa $\\omega_s=2\\pi/T$, a banda de guarda $\\omega_s-2\\omega_M$, a largura da sobreposição e a altura $1/T$ das cópias para $T_1$, $T_2$ e $T_3$. Em seguida, desenha $X_p(j\\omega)$ em $T_3$.',
  try:'Acrescente o período $T=0.25$ s à lista. Preveja sua banda de guarda e $1/T$ antes de executar.',
  out:'T (s)  w_s (pi) guarda (pi)  sobrep. (pi)    1/T\n 0.40      5.00       +1.00          0.00   2.50\n 0.50      4.00       +0.00          0.00   2.00\n 0.67      3.00       -1.00          1.00   1.50',
  m:`% um sinal, w_M = 2 pi rad/s, amostrado em três períodos
wM = 2*pi;
fprintf('T (s)  w_s (pi) guarda (pi)  sobrep. (pi)    1/T\\n')
for T = [0.4 0.5 2/3]
    ws = 2*pi/T;                          % taxa de amostragem, rad/s
    guard = ws - 2*wM;                    % banda de guarda
    overlap = max(0, 2*wM - ws);          % largura de cada sobreposição
    fprintf('%5.2f  %8.2f  %+10.2f  %12.2f  %5.2f\\n', T, ws/pi, guard/pi, overlap/pi, 1/T)
end

w = linspace(-8*pi, 8*pi, 4001);  T = 2/3;  ws = 2*pi/T;
Xp = zeros(size(w));
for k = -4:4
    Xp = Xp + max(0, 1 - abs(w - k*ws)/wM) / T;   % cópia k, altura 1/T
end
plot(w, Xp), grid on
xticks((-6:3:6)*pi), xticklabels({'-6π', '-3π', '0', '3π', '6π'})
xlabel('ω (rad/s)'), ylabel('X_p(jω)')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# um sinal, w_M = 2 pi rad/s, amostrado em três períodos
wM = 2*np.pi
print('T (s)  w_s (pi) guarda (pi)  sobrep. (pi)    1/T')
for T in [0.4, 0.5, 2/3]:
    ws = 2*np.pi/T                        # taxa de amostragem, rad/s
    guard = ws - 2*wM                     # banda de guarda
    overlap = max(0.0, 2*wM - ws)         # largura de cada sobreposição
    print(f'{T:5.2f}  {ws/np.pi:8.2f}  {guard/np.pi:+10.2f}  {overlap/np.pi:12.2f}  {1/T:5.2f}')

w = np.linspace(-8*np.pi, 8*np.pi, 4001); T = 2/3; ws = 2*np.pi/T
Xp = sum(np.maximum(0, 1 - np.abs(w - k*ws)/wM)/T for k in range(-4, 5))
plt.plot(w, Xp)
plt.xticks(np.arange(-6, 7, 3)*np.pi, [rf'\${m}\\pi$' if m else '0' for m in range(-6, 7, 3)])
plt.xlabel(r'$\\omega$ (rad/s)'); plt.ylabel(r'$X_p(j\\omega)$')
plt.grid(True)
plt.show()`},

'm7s2-boundary': {
  title:'O seno da borda da banda na taxa de Nyquist',
  what:'Amostra $\\sin(4000\\pi t)$ em $\\omega_s=8000\\pi$ e em $9000\\pi$ rad/s e imprime a maior amostra de cada caso. Em seguida, amostra $\\cos(4000\\pi t)$ em $8000\\pi$ rad/s.',
  try:'Mude a segunda taxa para $8500\\pi$ rad/s. Preveja se a maior amostra continua sendo $0$ antes de executar.',
  out:'w_s = 8000 pi: maior |amostra| do seno = 0.0000\nw_s = 9000 pi: maior |amostra| do seno = 0.9848\ncosseno em w_s = 8000 pi: +1 -1 +1 -1',
  m:`% o termo da borda da banda sin(4000 pi t), amostrado em duas taxas
n = 0:40;
for ws = [8000*pi 9000*pi]
    T = 2*pi/ws;                          % período de amostragem, s
    m = max(abs(sin(4000*pi*n*T)));       % maior amostra do seno
    fprintf('w_s = %d pi: maior |amostra| do seno = %.4f\\n', round(ws/pi), m)
end
T = 1/4000;
c = cos(4000*pi*n*T);                     % o cosseno na mesma taxa
fprintf('cosseno em w_s = 8000 pi: %+.0f %+.0f %+.0f %+.0f\\n', c(1:4))

t = linspace(0, 1.6e-3, 1601);
plot(t*1e3, sin(4000*pi*t)), hold on
stem(n(1:7)*T*1e3, sin(4000*pi*n(1:7)*T), 'filled'), grid on
xlabel('t (ms)'), ylabel('x(t)')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# o termo da borda da banda sin(4000 pi t), amostrado em duas taxas
n = np.arange(41)
for ws in [8000*np.pi, 9000*np.pi]:
    T = 2*np.pi/ws                        # período de amostragem, s
    m = np.max(np.abs(np.sin(4000*np.pi*n*T)))   # maior amostra do seno
    print(f'w_s = {round(ws/np.pi)} pi: maior |amostra| do seno = {m:.4f}')
T = 1/4000
c = np.cos(4000*np.pi*n*T)                # o cosseno na mesma taxa
print('cosseno em w_s = 8000 pi: ' + ' '.join(f'{v:+.0f}' for v in c[:4]))

t = np.linspace(0, 1.6e-3, 1601)
plt.plot(t*1e3, np.sin(4000*np.pi*t))
plt.stem(n[:7]*T*1e3, np.sin(4000*np.pi*n[:7]*T))
plt.xlabel(r'$t$ (ms)'); plt.ylabel(r'$x(t)$')
plt.grid(True)
plt.show()`},

'm7s2-period': {
  title:'Taxa de Nyquist e período de amostragem de um espectro de raias',
  what:'Lê $\\omega_M$ nas raias de $x(t)=1+\\cos(2000\\pi t)+\\sin(4000\\pi t)$ e depois imprime a taxa de Nyquist em rad/s e em hertz, o período $T$ com a verificação $\\omega_sT=2\\pi$ e a escala $1/T$ das cópias.',
  try:'Mude a última raia para $6000\\pi$. Preveja o novo $T$ em ms antes de executar.',
  out:'w_M = 4000 pi rad/s, f_M = 2000 Hz\ntaxa de Nyquist = 8000 pi rad/s = 4000 Hz\nT = 0.2500 ms, w_s T = 2.0000 pi\nescala das cópias 1/T = 4000',
  m:`% taxa de Nyquist e período: x(t) = 1 + cos(2000 pi t) + sin(4000 pi t)
w = [0 2000*pi 4000*pi];                  % posições das raias positivas, rad/s
wM = max(w);                              % maior frequência angular
ws = 2*wM;                                % taxa de Nyquist
T = 2*pi/ws;                              % período de amostragem, s
fprintf('w_M = %d pi rad/s, f_M = %d Hz\\n', round(wM/pi), round(wM/(2*pi)))
fprintf('taxa de Nyquist = %d pi rad/s = %d Hz\\n', round(ws/pi), round(ws/(2*pi)))
fprintf('T = %.4f ms, w_s T = %.4f pi\\n', T*1e3, ws*T/pi)
fprintf('escala das cópias 1/T = %d\\n', round(1/T))

t = linspace(0, 2e-3, 2001);
nT = (0:8)*T;
plot(t*1e3, 1 + cos(2000*pi*t) + sin(4000*pi*t)), hold on
stem(nT*1e3, 1 + cos(2000*pi*nT) + sin(4000*pi*nT), 'filled'), grid on
xlabel('t (ms)'), ylabel('x(t)')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# taxa de Nyquist e período: x(t) = 1 + cos(2000 pi t) + sin(4000 pi t)
w = np.array([0, 2000*np.pi, 4000*np.pi]) # posições das raias positivas, rad/s
wM = w.max()                              # maior frequência angular
ws = 2*wM                                 # taxa de Nyquist
T = 2*np.pi/ws                            # período de amostragem, s
print(f'w_M = {round(wM/np.pi)} pi rad/s, f_M = {round(wM/(2*np.pi))} Hz')
print(f'taxa de Nyquist = {round(ws/np.pi)} pi rad/s = {round(ws/(2*np.pi))} Hz')
print(f'T = {T*1e3:.4f} ms, w_s T = {ws*T/np.pi:.4f} pi')
print(f'escala das cópias 1/T = {round(1/T)}')

t = np.linspace(0, 2e-3, 2001)
nT = np.arange(9)*T
plt.plot(t*1e3, 1 + np.cos(2000*np.pi*t) + np.sin(4000*np.pi*t))
plt.stem(nT*1e3, 1 + np.cos(2000*np.pi*nT) + np.sin(4000*np.pi*nT))
plt.xlabel(r'$t$ (ms)'); plt.ylabel(r'$x(t)$'); plt.grid(True)
plt.show()`},

'm7s2-peak': {
  title:'Área e pico do espectro triangular',
  what:'Faz a convolução de dois retângulos de altura 1 em $|\\omega|\\le4000\\pi$ numa grade de frequências. Imprime a área de sobreposição $A$ com deslocamento nulo, o pico $X_{\\max}=A/2\\pi$, o período de Nyquist e a altura $X_{\\max}/T$ de uma cópia.',
  try:'Reduza o retângulo à metade, $|\\omega|\\le2000\\pi$. Preveja o novo pico e o novo período antes de executar.',
  out:'área A = 8000.0 pi\npico X(0) = 4000.0\nT = 125.0 us, altura da cópia = 3.20e+07',
  m:`% x(t) = (sin(4000 pi t)/(pi t))^2: X = (1/2pi) R*R, R = 1 em |w| <= 4000 pi
dw = 10*pi;                               % passo em frequência, rad/s
w = -6000*pi + dw*((0:1199) + 0.5);       % pontos médios da grade
R = double(abs(w) <= 4000*pi);            % o retângulo
A = sum(R .* R) * dw;                     % área de sobreposição com deslocamento nulo
Xmax = A / (2*pi);                        % pico de X
wM = 2*4000*pi;                           % o triângulo termina no dobro da meia largura
T = 2*pi/(2*wM);                          % período de Nyquist, s
fprintf('área A = %.1f pi\\n', A/pi)
fprintf('pico X(0) = %.1f\\n', Xmax)
fprintf('T = %.1f us, altura da cópia = %.2e\\n', T*1e6, Xmax/T)

X = conv(R, R) * dw / (2*pi);             % o triângulo
wx = 2*w(1) + dw*(0:numel(X)-1);
plot(wx, X), grid on
xticks((-8000:4000:8000)*pi), xticklabels({'-8000π', '-4000π', '0', '4000π', '8000π'})
xlabel('ω (rad/s)'), ylabel('X(jω)')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x(t) = (sin(4000 pi t)/(pi t))^2: X = (1/2pi) R*R, R = 1 em |w| <= 4000 pi
dw = 10*np.pi                             # passo em frequência, rad/s
w = -6000*np.pi + dw*(np.arange(1200) + 0.5)   # pontos médios da grade
R = (np.abs(w) <= 4000*np.pi).astype(float)    # o retângulo
A = np.sum(R*R)*dw                        # área de sobreposição com deslocamento nulo
Xmax = A/(2*np.pi)                        # pico de X
wM = 2*4000*np.pi                         # o triângulo termina no dobro da meia largura
T = 2*np.pi/(2*wM)                        # período de Nyquist, s
print(f'área A = {A/np.pi:.1f} pi')
print(f'pico X(0) = {Xmax:.1f}')
print(f'T = {T*1e6:.1f} us, altura da cópia = {Xmax/T:.2e}')

X = np.convolve(R, R)*dw/(2*np.pi)        # o triângulo
wx = 2*w[0] + dw*np.arange(X.size)
plt.plot(wx, X); plt.grid(True)
plt.xticks(np.arange(-8000, 8001, 4000)*np.pi, [rf'\${m}\\pi$' if m else '0' for m in range(-8000, 8001, 4000)])
plt.xlabel(r'$\\omega$ (rad/s)'); plt.ylabel(r'$X(j\\omega)$')
plt.show()`},

'm7s2-bandpass': {
  title:'Amostragem passa-faixa: quais taxas servem',
  what:'Toma a banda $8\\pi<|\\omega|<10\\pi$ rad/s, de largura $B=2\\pi$, e testa seis taxas de amostragem. Para cada uma, imprime se as cópias da banda ficam separadas, se tocam ou se sobrepõem. Em seguida, desenha onde as cópias caem em $\\omega_s=7\\pi$ rad/s.',
  try:'Acrescente a taxa $8.5\\pi$ rad/s, que fica entre duas taxas que funcionam. Preveja a conclusão antes de executar.',
  out:'w_s =  4.0 pi: cópias se tocam\nw_s =  7.0 pi: cópias separadas\nw_s =  9.0 pi: cópias se sobrepõem\nw_s = 12.0 pi: cópias separadas\nw_s = 17.0 pi: cópias se sobrepõem\nw_s = 22.0 pi: cópias separadas',
  m:`% a banda 8 pi < |w| < 10 pi, largura B = 2 pi: onde caem suas cópias?
wL = 8*pi;  wH = 10*pi;  B = wH - wL;
v = {'se sobrepõem', 'se tocam', 'separadas'};
for ws = [4 7 9 12 17 22]*pi
    d = mod(mod(-wH, ws) - mod(wL, ws), ws);   % de início a início, módulo w_s
    g = min(d, ws - d) - B;                    % folga entre as cópias
    fprintf('w_s = %4.1f pi: cópias %s\\n', ws/pi, v{2 + (g > 1e-9) - (g < -1e-9)})
end

w = linspace(-12*pi, 12*pi, 4801);  ws = 7*pi;  X = zeros(size(w));
for k = -4:4
    X = X + (abs(w - k*ws) > wL & abs(w - k*ws) < wH);   % cópia k, as duas metades
end
plot(w/pi, X), grid on
xticks(-12:4:12), xticklabels({'-12\\pi','-8\\pi','-4\\pi','0','4\\pi','8\\pi','12\\pi'})
xlabel('\\omega (rad/s)'), ylabel('T X_p(j\\omega)')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# a banda 8 pi < |w| < 10 pi, largura B = 2 pi: onde caem suas cópias?
wL, wH = 8*np.pi, 10*np.pi
B = wH - wL
v = ['se sobrepõem', 'se tocam', 'separadas']
for ws in np.array([4, 7, 9, 12, 17, 22])*np.pi:
    d = ((-wH) % ws - wL % ws) % ws       # de início a início, módulo w_s
    g = min(d, ws - d) - B                # folga entre as cópias
    print(f'w_s = {ws/np.pi:4.1f} pi: cópias {v[1 + (g > 1e-9) - (g < -1e-9)]}')

w = np.linspace(-12*np.pi, 12*np.pi, 4801); ws = 7*np.pi
X = sum((np.abs(w - k*ws) > wL) & (np.abs(w - k*ws) < wH) for k in range(-4, 5))
plt.plot(w/np.pi, X)
plt.xticks(range(-12, 13, 4), [r'$%d\\pi$' % k if k else '0' for k in range(-12, 13, 4)])
plt.xlabel(r'$\\omega$ (rad/s)'); plt.ylabel(r'$T X_p(j\\omega)$'); plt.grid(True)
plt.show()`},
/* </m7-s2-code> */

/* <m7-s3-code> */
'm7s3-interp': {
  title:'Interpolação de banda limitada entre duas amostras',
  what:'Amostra $x(t)=\\bigl(\\sin(\\pi t)/(\\pi t)\\bigr)^2$ com $T=0.25$ s e reconstrói $x_r(0.1)$ a partir de $801$ amostras, cada uma ponderando o núcleo $\\operatorname{sinc}\\bigl(\\pi(t-nT)/T\\bigr)$, com a sinc não normalizada $\\operatorname{sinc}\\theta=\\sin\\theta/\\theta$.',
  try:'Mude $T$ para $0.5$ s, de modo que $\\omega_s=2\\omega_M$. Preveja se $x_r(0.1)$ ainda é igual a $x(0.1)$ até a quarta casa decimal.',
  out:'x_r(0.1) = 0.9675   x(0.1) = 0.9675',
  m:`% x(t) = (sin(pi t)/(pi t))^2 tem wM = 2 pi rad/s; amostre-o com T = 0.25 s
snc = @(u) (sin(u) + (u == 0)) ./ (u + (u == 0));   % sinc não normalizada
x   = @(t) snc(pi*t).^2;
T   = 0.25;
n   = -400:400;
t0  = 0.1;                                  % um instante entre duas amostras
xr  = sum(x(n*T) .* snc(pi*(t0 - n*T)/T));
fprintf('x_r(0.1) = %.4f   x(0.1) = %.4f\\n', xr, x(t0))

t   = linspace(-2, 2, 401);
xrt = zeros(size(t));
for k = 1:numel(t)
    xrt(k) = sum(x(n*T) .* snc(pi*(t(k) - n*T)/T));
end
plot(t, x(t), '--', t, xrt), grid on
xlabel('t (s)'), ylabel('x_r(t)')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x(t) = (sin(pi t)/(pi t))^2 tem wM = 2 pi rad/s; amostre-o com T = 0.25 s
snc = lambda u: (np.sin(u) + (u == 0)) / (u + (u == 0))   # sinc não normalizada
x = lambda t: snc(np.pi*t)**2
T = 0.25
n = np.arange(-400, 401)
t0 = 0.1                                   # um instante entre duas amostras
xr = np.sum(x(n*T) * snc(np.pi*(t0 - n*T)/T))
print(f'x_r(0.1) = {xr:.4f}   x(0.1) = {x(t0):.4f}')

t = np.linspace(-2, 2, 401)
xrt = [np.sum(x(n*T) * snc(np.pi*(tk - n*T)/T)) for tk in t]
plt.plot(t, x(t), '--', t, xrt)
plt.xlabel('$t$ (s)'); plt.ylabel('$x_r(t)$'); plt.grid(True)
plt.show()`},

'm7s3-zoh': {
  title:'O maior desvio de um retentor de ordem zero',
  what:'Retém cada amostra de $x(t)=\\bigl(\\sin(\\pi t)/(\\pi t)\\bigr)^2$ até a seguinte, para $T=0.2$ s e $T=0.1$ s, e imprime o maior desvio entre a escada $x_0(t)$ e $x(t)$.',
  try:'Acrescente $T=0.05$ s à lista. Preveja o maior desvio antes de executar.',
  out:'T = 0.2 s: maior desvio (ordem zero) = 0.3181\nT = 0.1 s: maior desvio (ordem zero) = 0.1674',
  m:`% retentor de ordem zero de x(t) = (sin(pi t)/(pi t))^2 em dois períodos de amostragem
snc = @(u) (sin(u) + (u == 0)) ./ (u + (u == 0));   % sinc não normalizada
x   = @(t) snc(pi*t).^2;
t   = ((0:59999) + 0.5)/10000 - 3;           % uma grade fina em (-3, 3) s
for T = [0.2 0.1]
    x0  = x(floor(t/T)*T);                  % retém a amostra do início de cada patamar
    gap = max(abs(x0 - x(t)));
    fprintf('T = %.1f s: maior desvio (ordem zero) = %.4f\\n', T, gap)
end

plot(t, x(t), '--', t, x0), grid on
xlabel('t (s)'), ylabel('x_0(t)')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# retentor de ordem zero de x(t) = (sin(pi t)/(pi t))^2 em dois períodos de amostragem
snc = lambda u: (np.sin(u) + (u == 0)) / (u + (u == 0))   # sinc não normalizada
x = lambda t: snc(np.pi*t)**2
t = (np.arange(60000) + 0.5)/10000 - 3     # uma grade fina em (-3, 3) s
for T in [0.2, 0.1]:
    x0 = x(np.floor(t/T)*T)                # retém a amostra do início de cada patamar
    gap = np.max(np.abs(x0 - x(t)))
    print(f'T = {T:.1f} s: maior desvio (ordem zero) = {gap:.4f}')

plt.plot(t, x(t), '--', t, x0)
plt.xlabel('$t$ (s)'); plt.ylabel('$x_0(t)$'); plt.grid(True)
plt.show()`},

'm7s3-foh': {
  title:'O maior desvio de um retentor de primeira ordem',
  what:'Liga as amostras do mesmo $x(t)$ por retas, para $T=0.2$ s e $T=0.1$ s, e imprime o maior desvio entre $x_1(t)$ e $x(t)$.',
  try:'Compare com o programa do retentor de ordem zero. Preveja qual retentor ganha mais quando $T$ cai à metade.',
  out:'T = 0.2 s: maior desvio (primeira ordem) = 0.0300\nT = 0.1 s: maior desvio (primeira ordem) = 0.0080',
  m:`% retentor de primeira ordem: as amostras de x(t) = (sin(pi t)/(pi t))^2 ligadas por retas
snc = @(u) (sin(u) + (u == 0)) ./ (u + (u == 0));   % sinc não normalizada
x   = @(t) snc(pi*t).^2;
t   = ((0:59999) + 0.5)/10000 - 3;           % uma grade fina em (-3, 3) s
for T = [0.2 0.1]
    nT  = (-40:40)*T;                       % instantes de amostragem, além das duas pontas
    x1  = interp1(nT, x(nT), t);            % retas entre as amostras
    gap = max(abs(x1 - x(t)));
    fprintf('T = %.1f s: maior desvio (primeira ordem) = %.4f\\n', T, gap)
end

plot(t, x(t), '--', t, x1), grid on
xlabel('t (s)'), ylabel('x_1(t)')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# retentor de primeira ordem: as amostras de x(t) = (sin(pi t)/(pi t))^2 ligadas por retas
snc = lambda u: (np.sin(u) + (u == 0)) / (u + (u == 0))   # sinc não normalizada
x = lambda t: snc(np.pi*t)**2
t = (np.arange(60000) + 0.5)/10000 - 3     # uma grade fina em (-3, 3) s
for T in [0.2, 0.1]:
    nT = np.arange(-40, 41)*T              # instantes de amostragem, além das duas pontas
    x1 = np.interp(t, nT, x(nT))           # retas entre as amostras
    gap = np.max(np.abs(x1 - x(t)))
    print(f'T = {T:.1f} s: maior desvio (primeira ordem) = {gap:.4f}')

plt.plot(t, x(t), '--', t, x1)
plt.xlabel('$t$ (s)'); plt.ylabel('$x_1(t)$'); plt.grid(True)
plt.show()`},

'm7s3-hold': {
  title:'Os dois retentores na borda da banda',
  what:'Calcula $|H_0(j\\omega)|$ e $H_1(j\\omega)$ em $\\omega_s/2$ para $T=0.5$ s, divididos por $T$, e o reforço $T/|H_0|$ de que um compensador precisa ali.',
  try:'Mude $T$ para $0.1$ s. Preveja se os três números impressos mudam.',
  out:'em w_s/2:  |H0|/T = 0.6366   H1/T = 0.4053\nreforço do compensador em w_s/2 = 1.5708',
  m:`% respostas em frequência dos dois retentores com T = 0.5 s, lidas em w_s/2
T  = 0.5;
ws = 2*pi/T;
H0 = @(w) abs(2*sin(w*T/2)./w);             % retentor de ordem zero, magnitude
H1 = @(w) (sin(w*T/2)./(w/2)).^2/T;         % retentor de primeira ordem
we = ws/2;
fprintf('em w_s/2:  |H0|/T = %.4f   H1/T = %.4f\\n', H0(we)/T, H1(we)/T)
fprintf('reforço do compensador em w_s/2 = %.4f\\n', T/H0(we))

w = linspace(0.01, 3*ws, 600);
plot(w, H0(w), '--', w, H1(w)), grid on
xticks((0:2:12)*pi), xticklabels({'0', '2π', '4π', '6π', '8π', '10π', '12π'})
xlabel('ω (rad/s)'), ylabel('magnitude')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# respostas em frequência dos dois retentores com T = 0.5 s, lidas em w_s/2
T = 0.5
ws = 2*np.pi/T
H0 = lambda w: np.abs(2*np.sin(w*T/2)/w)       # retentor de ordem zero, magnitude
H1 = lambda w: (np.sin(w*T/2)/(w/2))**2/T      # retentor de primeira ordem
we = ws/2
print(f'em w_s/2:  |H0|/T = {H0(we)/T:.4f}   H1/T = {H1(we)/T:.4f}')
print(f'reforço do compensador em w_s/2 = {T/H0(we):.4f}')

w = np.linspace(0.01, 3*ws, 600)
plt.plot(w, H0(w), '--', w, H1(w))
plt.xticks(np.arange(0, 13, 2)*np.pi, [rf'\${m}\\pi$' if m else '0' for m in range(0, 13, 2)])
plt.xlabel(r'$\\omega$ (rad/s)'); plt.ylabel('magnitude'); plt.grid(True)
plt.show()`},

'm7s3-tone': {
  title:'Medindo o zumbido de um tom retido',
  what:'Retém um tom de $300$ Hz em $f_s=2000$ Hz, calcula a FFT de um segundo da escada e compara a cópia em $1700$ Hz com o tom. A fórmula $f_0/(f_s-f_0)$ prevê o mesmo nível.',
  try:'Mude $f_s$ para $8000$. Preveja o nível da cópia em $7700$ Hz antes de executar.',
  out:'cópia em 1700 Hz / tom = 0.1765\nf0/(fs-f0) = 0.1765',
  m:`% um tom de 300 Hz retido em fs = 2000 Hz: mede a primeira cópia com uma FFT
f0 = 300; fs = 2000; up = 500;              % a escada é desenhada com up*fs pontos/s
k  = 0:fs*up-1;                             % um segundo
x0 = cos(2*pi*f0*floor(k/up)/fs);           % cada amostra retida por up pontos
X  = abs(fft(x0));                          % o índice m+1 é m Hz, pois o registro dura 1 s
fprintf('cópia em %d Hz / tom = %.4f\\n', fs-f0, X(fs-f0+1)/X(f0+1))
fprintf('f0/(fs-f0) = %.4f\\n', f0/(fs-f0))

f = 0:5999;
plot(f, X(1:6000)/X(f0+1)), grid on
xlabel('f (Hz)'), ylabel('nível')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# um tom de 300 Hz retido em fs = 2000 Hz: mede a primeira cópia com uma FFT
f0, fs, up = 300, 2000, 500                # a escada é desenhada com up*fs pontos/s
k = np.arange(fs*up)                       # um segundo
x0 = np.cos(2*np.pi*f0*np.floor(k/up)/fs)  # cada amostra retida por up pontos
X = np.abs(np.fft.fft(x0))                 # o índice m é m Hz, pois o registro dura 1 s
print(f'cópia em {fs-f0} Hz / tom = {X[fs-f0]/X[f0]:.4f}')
print(f'f0/(fs-f0) = {f0/(fs-f0):.4f}')

f = np.arange(6000)
plt.plot(f, X[:6000]/X[f0])
plt.xlabel('$f$ (Hz)'); plt.ylabel('nível'); plt.grid(True)
plt.show()`},
/* </m7-s3-code> */

/* <m7-s4-code> */
'm7s4-fold': {
  title:'A frequência em que um tom amostrado reaparece',
  what:'Amostra um tom de $4$ kHz em $f_s=6$ kHz, dobra sua frequência para dentro de $0\\le f\\le f_s/2$ e verifica que o tom e o tom dobrado dão as mesmas amostras.',
  try:'Mude $f_0$ para $5000$ Hz. Preveja a frequência de aliasing antes de executar.',
  out:'frequência de aliasing = 2.0 kHz\namostras coincidem: sim',
  m:`% um tom f0 amostrado em fs: a frequência que suas amostras descrevem
f0 = 4000;  fs = 6000;               % Hz
k  = floor(f0/fs + 0.5);             % o múltiplo de fs mais próximo
fa = abs(f0 - k*fs);                 % dobrada para [0, fs/2]
n  = 0:11;
x  = cos(2*pi*f0*n/fs);              % amostras do tom
xa = cos(2*pi*fa*n/fs);              % amostras do tom dobrado
s  = {'não', 'sim'};
fprintf('frequência de aliasing = %.1f kHz\\n', fa/1000)
fprintf('amostras coincidem: %s\\n', s{1 + (max(abs(x - xa)) < 1e-9)})

t = linspace(0, 2e-3, 2001);
plot(t*1e3, cos(2*pi*f0*t), '--', t*1e3, cos(2*pi*fa*t), n/fs*1e3, x, 'o')
grid on, xlabel('t (ms)'), ylabel('x(t), x_r(t)')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# um tom f0 amostrado em fs: a frequência que suas amostras descrevem
f0 = 4000; fs = 6000                 # Hz
k = np.floor(f0/fs + 0.5)            # o múltiplo de fs mais próximo
fa = abs(f0 - k*fs)                  # dobrada para [0, fs/2]
n = np.arange(12)
x = np.cos(2*np.pi*f0*n/fs)          # amostras do tom
xa = np.cos(2*np.pi*fa*n/fs)         # amostras do tom dobrado
print(f'frequência de aliasing = {fa/1000:.1f} kHz')
print('amostras coincidem:', ['não', 'sim'][int(np.max(np.abs(x - xa)) < 1e-9)])

t = np.linspace(0, 2e-3, 2001)
plt.plot(t*1e3, np.cos(2*np.pi*f0*t), '--', t*1e3, np.cos(2*np.pi*fa*t))
plt.plot(n/fs*1e3, x, 'o')
plt.xlabel(r'$t$ (ms)'); plt.ylabel(r'$x(t),\\ x_r(t)$'); plt.grid(True)
plt.show()`},

'm7s4-periods': {
  title:'Três períodos de amostragem para um cosseno',
  what:'Amostra $x(t)=\\cos(2\\pi t)$ com $T=1/4$, $1/3$ e $2/3$ s, e imprime $\\omega_s$ e a raia que o filtro mantém, ambas em múltiplos de $\\pi$ rad/s.',
  try:'Acrescente o período $T=0.8$ s à lista. Preveja onde sua raia é mantida antes de executar.',
  out:'T = 0.2500 s: ws = 8.0 pi, x_r em 2.0 pi rad/s\nT = 0.3333 s: ws = 6.0 pi, x_r em 2.0 pi rad/s\nT = 0.6667 s: ws = 3.0 pi, x_r em 1.0 pi rad/s',
  m:`% x(t) = cos(2 pi t): w0 = 2 pi rad/s, taxa de Nyquist 4 pi rad/s
w0 = 2*pi;
for T = [1/4 1/3 2/3]
    ws = 2*pi/T;                     % taxa de amostragem em rad/s
    k  = floor(w0/ws + 0.5);         % o múltiplo de ws mais próximo
    wr = abs(w0 - k*ws);             % a raia dentro de |w| < ws/2
    fprintf('T = %.4f s: ws = %.1f pi, x_r em %.1f pi rad/s\\n', T, ws/pi, wr/pi)
end

T = 2/3;  n = 0:6;
t = linspace(0, 4, 2001);
plot(t, cos(2*pi*t), '--', t, cos(pi*t), n*T, cos(2*pi*n*T), 'o')
grid on, xlabel('t (s)'), ylabel('x(t), x_r(t)')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x(t) = cos(2 pi t): w0 = 2 pi rad/s, taxa de Nyquist 4 pi rad/s
w0 = 2*np.pi
for T in [1/4, 1/3, 2/3]:
    ws = 2*np.pi/T                   # taxa de amostragem em rad/s
    k = np.floor(w0/ws + 0.5)        # o múltiplo de ws mais próximo
    wr = abs(w0 - k*ws)              # a raia dentro de |w| < ws/2
    print(f'T = {T:.4f} s: ws = {ws/np.pi:.1f} pi, x_r em {wr/np.pi:.1f} pi rad/s')

T = 2/3; n = np.arange(7)
t = np.linspace(0, 4, 2001)
plt.plot(t, np.cos(2*np.pi*t), '--', t, np.cos(np.pi*t))
plt.plot(n*T, np.cos(2*np.pi*n*T), 'o')
plt.xlabel(r'$t$ (s)'); plt.ylabel(r'$x(t),\\ x_r(t)$'); plt.grid(True)
plt.show()`},

'm7s4-two': {
  title:'Aliasing parcial de dois cossenos',
  what:'Amostra $\\cos(\\pi t)+\\cos(3\\pi t)$ com $T=2/5$ s, encontra onde cada componente é mantida e verifica que $x_r(t)$ passa por todas as amostras.',
  try:'Mude $T$ para $1/2$ s. Preveja onde a componente em $3\\pi$ reaparece antes de executar.',
  out:'componente em 1 pi rad/s reaparece em 1 pi rad/s\ncomponente em 3 pi rad/s reaparece em 2 pi rad/s\namostras coincidem: sim',
  m:`% x(t) = cos(pi t) + cos(3 pi t) amostrado com T = 2/5 s
T  = 2/5;  ws = 2*pi/T;              % 5 pi rad/s
w  = [pi 3*pi];                      % as duas componentes
k  = floor(w/ws + 0.5);
wr = abs(w - k*ws);                  % onde cada uma é mantida
fprintf('componente em %.0f pi rad/s reaparece em %.0f pi rad/s\\n', [w; wr]/pi)
n  = 0:10;
x  = cos(w(1)*n*T) + cos(w(2)*n*T);
xr = cos(wr(1)*n*T) + cos(wr(2)*n*T);
s  = {'não', 'sim'};
fprintf('amostras coincidem: %s\\n', s{1 + (max(abs(x - xr)) < 1e-9)})

t = linspace(0, 4, 2001);
plot(t, cos(w(1)*t) + cos(w(2)*t), '--', t, cos(wr(1)*t) + cos(wr(2)*t), n*T, x, 'o')
grid on, xlabel('t (s)'), ylabel('x(t), x_r(t)')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x(t) = cos(pi t) + cos(3 pi t) amostrado com T = 2/5 s
T = 2/5; ws = 2*np.pi/T              # 5 pi rad/s
w = np.array([np.pi, 3*np.pi])       # as duas componentes
k = np.floor(w/ws + 0.5)
wr = np.abs(w - k*ws)                # onde cada uma é mantida
for a, b in zip(w/np.pi, wr/np.pi):
    print(f'componente em {a:.0f} pi rad/s reaparece em {b:.0f} pi rad/s')
n = np.arange(11)
x = np.cos(w[0]*n*T) + np.cos(w[1]*n*T)
xr = np.cos(wr[0]*n*T) + np.cos(wr[1]*n*T)
print('amostras coincidem:', ['não', 'sim'][int(np.max(np.abs(x - xr)) < 1e-9)])

t = np.linspace(0, 4, 2001)
plt.plot(t, np.cos(w[0]*t) + np.cos(w[1]*t), '--', t, np.cos(wr[0]*t) + np.cos(wr[1]*t))
plt.plot(n*T, x, 'o'); plt.xlabel(r'$t$ (s)'); plt.ylabel(r'$x(t),\\ x_r(t)$')
plt.grid(True); plt.show()`},

'm7s4-aa': {
  title:'O erro com e sem filtro anti-aliasing',
  what:'Calcula a média de $e^{2}(t)$ em um período de $2$ s para os dois erros do exemplo dos dois cossenos: $\\cos(3\\pi t)-\\cos(2\\pi t)$ sem filtro, $\\cos(3\\pi t)$ com o filtro antes.',
  try:'Substitua $\\cos(2\\pi t)$ no primeiro erro por $\\cos(\\pi t)$. Preveja o primeiro erro quadrático médio antes de executar.',
  out:'sem filtro:     erro quadrático médio = 1.0000\nfiltrado antes: erro quadrático médio = 0.5000',
  m:`% erro quadrático médio em um período de 2 s, com e sem o filtro
T0 = 2;                              % um período dos dois erros, s
N  = 200000;  dt = T0/N;
t  = ((0:N-1) + 0.5)*dt;             % os pontos médios de N passos
e1 = cos(3*pi*t) - cos(2*pi*t);      % sem filtro: x(t) - x_r(t)
e2 = cos(3*pi*t);                    % com o filtro antes
fprintf('sem filtro:     erro quadrático médio = %.4f\\n', mean(e1.^2))
fprintf('filtrado antes: erro quadrático médio = %.4f\\n', mean(e2.^2))

plot(t, e1, t, e2), grid on
xlabel('t (s)'), ylabel('e(t)'), legend('sem filtro', 'filtrado antes')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# erro quadrático médio em um período de 2 s, com e sem o filtro
T0 = 2                               # um período dos dois erros, s
N = 200000; dt = T0/N
t = (np.arange(N) + 0.5)*dt          # os pontos médios de N passos
e1 = np.cos(3*np.pi*t) - np.cos(2*np.pi*t)   # sem filtro: x(t) - x_r(t)
e2 = np.cos(3*np.pi*t)                       # com o filtro antes
print(f'sem filtro:     erro quadrático médio = {np.mean(e1**2):.4f}')
print(f'filtrado antes: erro quadrático médio = {np.mean(e2**2):.4f}')

plt.plot(t, e1, label='sem filtro'); plt.plot(t, e2, label='filtrado antes')
plt.xlabel(r'$t$ (s)'); plt.ylabel(r'$e(t)$'); plt.legend(); plt.grid(True)
plt.show()`},

'm7s4-wheel': {
  title:'Uma roda filmada em duas taxas de quadros',
  what:'Um raio gira a $9$ rotações por segundo. O programa toma o giro entre dois quadros pelo caminho mais curto e imprime a rotação vista a $10$ e a $20$ quadros por segundo.',
  try:'Acrescente a taxa de quadros $9$ à lista. Preveja o que o filme mostra antes de executar.',
  out:'10 quadros/s: rotação vista -1.0 rot/s\n20 quadros/s: rotação vista 9.0 rot/s',
  m:`% um raio a 9 rot/s filmado a 10 e a 20 quadros por segundo
r = 9;                               % rotações por segundo
for fs = [10 20]
    u    = r/fs;                     % voltas entre dois quadros
    step = u - floor(u + 0.5);       % pelo caminho mais curto
    fprintf('%d quadros/s: rotação vista %.1f rot/s\\n', fs, step*fs)
end

fs = 10;  n = 0:10;
theta = 2*pi*(r/fs)*n;               % o ângulo verdadeiro em cada quadro
seen  = angle(exp(1j*theta));        % o ângulo que o quadro mostra
stem(n, seen), grid on
xlabel('quadro n'), ylabel('ângulo visto (rad)')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# um raio a 9 rot/s filmado a 10 e a 20 quadros por segundo
r = 9                                # rotações por segundo
for fs in [10, 20]:
    u = r/fs                         # voltas entre dois quadros
    step = u - np.floor(u + 0.5)     # pelo caminho mais curto
    print(f'{fs} quadros/s: rotação vista {step*fs:.1f} rot/s')

fs = 10; n = np.arange(11)
theta = 2*np.pi*(r/fs)*n             # o ângulo verdadeiro em cada quadro
seen = np.angle(np.exp(1j*theta))    # o ângulo que o quadro mostra
plt.stem(n, seen)
plt.xlabel(r'quadro $n$'); plt.ylabel(r'ângulo visto (rad)'); plt.grid(True)
plt.show()`},
/* </m7-s4-code> */

/* <m7-s5-code> */
'm7s5-map': {
  title:'A borda da banda no eixo $\\Omega$',
  what:'Toma um sinal cujo espectro termina em $\\omega_M=2\\pi$ rad/s, leva a borda da banda para $\\Omega_M=\\omega_M T$ em quatro períodos de amostragem e diz quando as cópias de $X_d(e^{j\\Omega})$ se sobrepõem. O gráfico desenha $T\\,X_d(e^{j\\Omega})$ em três períodos para $T=0.25$ s.',
  try:'Acrescente $T=0.6$ s à lista. Preveja $\\Omega_M$ e se as cópias se sobrepõem antes de executar.',
  out:'T = 0.10 s: Omega_M = 0.20 pi, sobreposição: não\nT = 0.25 s: Omega_M = 0.50 pi, sobreposição: não\nT = 0.50 s: Omega_M = 1.00 pi, sobreposição: não\nT = 0.70 s: Omega_M = 1.40 pi, sobreposição: sim',
  m:`% x_c(t) com um espectro triangular que termina em wM = 2 pi rad/s
wM = 2*pi;  s = {'não', 'sim'};
for T = [0.1 0.25 0.5 0.7]
    OM = wM*T;                       % a borda da banda no eixo Omega
    fprintf('T = %.2f s: Omega_M = %.2f pi, sobreposição: %s\\n', T, OM/pi, s{1 + (OM > pi)})
end

T = 0.25;  W = linspace(-3*pi, 3*pi, 2001);  Xd = 0*W;
for k = -2:2                         % uma cópia a cada 2 pi
    Xd = Xd + max(0, 1 - abs(W - 2*pi*k)/(wM*T));
end
plot(W, Xd), grid on
xticks(-3*pi:pi:3*pi), xticklabels({'-3π','-2π','-π','0','π','2π','3π'})
xlabel('Ω (rad/amostra)'), ylabel('T X_d(e^{jΩ})')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# x_c(t) com um espectro triangular que termina em wM = 2 pi rad/s
wM = 2*np.pi
for T in [0.1, 0.25, 0.5, 0.7]:
    OM = wM*T                        # a borda da banda no eixo Omega
    s = ['não', 'sim'][int(OM > np.pi)]
    print(f'T = {T:.2f} s: Omega_M = {OM/np.pi:.2f} pi, sobreposição: {s}')

T = 0.25; W = np.linspace(-3*np.pi, 3*np.pi, 2001)
Xd = sum(np.maximum(0, 1 - np.abs(W - 2*np.pi*k)/(wM*T)) for k in range(-2, 3))
plt.plot(W, Xd); plt.grid(True)
plt.xticks(np.arange(-3, 4)*np.pi,
           [r'$-3\\pi$', r'$-2\\pi$', r'$-\\pi$', '0', r'$\\pi$', r'$2\\pi$', r'$3\\pi$'])
plt.xlabel(r'$\\Omega$ (rad/amostra)'); plt.ylabel(r'$T\\,X_d(e^{j\\Omega})$')
plt.show()`},

'm7s5-lowpass': {
  title:'Um passa-baixas digital executado a 8 kHz',
  what:'Executa um passa-baixas ideal com $\\Omega_c=\\pi/4$ em $f_s=8$ kHz, imprime o corte equivalente $\\omega_c=\\Omega_c/T$ e $f_c=(\\Omega_c/2\\pi)f_s$ e filtra uma entrada de $500$ Hz mais $2$ kHz pela DFT.',
  try:'Mude $f_s$ para $16000$. Preveja o novo $f_c$, e se o tom de $2$ kHz passa agora, antes de executar.',
  out:'corte equivalente = 2000 pi rad/s = 1000 Hz\ny_d[n] é o tom de 500 Hz: sim',
  m:`% um passa-baixas digital ideal, Omega_c = pi/4, executado em fs = 8 kHz
fs = 8000;  T = 1/fs;  Wc = pi/4;
fprintf('corte equivalente = %.0f pi rad/s = %.0f Hz\\n', Wc/T/pi, Wc/(2*pi)*fs)
N = 800;  n = 0:N-1;
x = cos(2*pi*500*n*T) + cos(2*pi*2000*n*T);    % 500 Hz e 2 kHz
W = 2*pi*n/N;  W(W >= pi) = W(W >= pi) - 2*pi; % frequências da DFT em [-pi, pi)
y = real(ifft(fft(x) .* (abs(W) < Wc)));       % H_d = 1 para |Omega| < Omega_c
s = {'não', 'sim'};
fprintf('y_d[n] é o tom de 500 Hz: %s\\n', s{1 + (max(abs(y - cos(2*pi*500*n*T))) < 1e-9)})

m = 1:40;
plot(n(m)*T*1e3, x(m), 'o--', n(m)*T*1e3, y(m), 's-')
grid on, xlabel('t (ms)'), ylabel('x_d[n], y_d[n]')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# um passa-baixas digital ideal, Omega_c = pi/4, executado em fs = 8 kHz
fs = 8000; T = 1/fs; Wc = np.pi/4
print(f'corte equivalente = {Wc/T/np.pi:.0f} pi rad/s = {Wc/(2*np.pi)*fs:.0f} Hz')
N = 800; n = np.arange(N)
x = np.cos(2*np.pi*500*n*T) + np.cos(2*np.pi*2000*n*T)    # 500 Hz e 2 kHz
W = 2*np.pi*n/N; W[W >= np.pi] -= 2*np.pi                 # frequências da DFT em [-pi, pi)
y = np.real(np.fft.ifft(np.fft.fft(x)*(np.abs(W) < Wc)))  # H_d = 1 para |Omega| < Omega_c
ok = np.max(np.abs(y - np.cos(2*np.pi*500*n*T))) < 1e-9
print('y_d[n] é o tom de 500 Hz:', ['não', 'sim'][int(ok)])

t = n[:40]*T*1e3
plt.plot(t, x[:40], 'o--', t, y[:40], 's-')
plt.xlabel(r'$t$ (ms)'); plt.ylabel(r'$x_d[n],\\ y_d[n]$'); plt.grid(True)
plt.show()`},

'm7s5-diff': {
  title:'Um diferenciador feito de números',
  what:'Aplica $H_d(e^{j\\Omega})=j\\Omega/T$ em $|\\Omega|<\\pi$ às amostras de um seno de $100$ Hz em $f_s=1$ kHz, imprime a amplitude da inclinação e a compara com $dx_c/dt$ em $t=nT$.',
  try:'Mude o tom para $200$ Hz. Preveja a amplitude da inclinação em 1/s antes de executar.',
  out:'amplitude da inclinação = 628.3 por s = 0.628 por ms\ny_d[n] = dx_c/dt em t = nT: sim',
  m:`% o diferenciador de banda limitada H_d = j Omega/T em |Omega| < pi
fs = 1000;  T = 1/fs;  N = 100;  n = 0:N-1;
x = sin(2*pi*100*n*T);                          % um tom de 100 Hz
W = 2*pi*n/N;  W(W >= pi) = W(W >= pi) - 2*pi; % frequências da DFT em [-pi, pi)
y = real(ifft(fft(x) .* (1j*W/T)));
a = max(abs(y));
fprintf('amplitude da inclinação = %.1f por s = %.3f por ms\\n', a, a/1000)
s = {'não', 'sim'};
d = 2*pi*100*cos(2*pi*100*n*T);                 % dx_c/dt em t = nT
fprintf('y_d[n] = dx_c/dt em t = nT: %s\\n', s{1 + (max(abs(y - d)) < 1e-6)})

plot(n*T*1e3, x, 'o--', n*T*1e3, y/a, 's-')
grid on, xlabel('t (ms)'), ylabel('x_d[n], y_d[n]/628.3')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# o diferenciador de banda limitada H_d = j Omega/T em |Omega| < pi
fs = 1000; T = 1/fs; N = 100; n = np.arange(N)
x = np.sin(2*np.pi*100*n*T)                     # um tom de 100 Hz
W = 2*np.pi*n/N; W[W >= np.pi] -= 2*np.pi       # frequências da DFT em [-pi, pi)
y = np.real(np.fft.ifft(np.fft.fft(x)*(1j*W/T)))
a = np.max(np.abs(y))
print(f'amplitude da inclinação = {a:.1f} por s = {a/1000:.3f} por ms')
d = 2*np.pi*100*np.cos(2*np.pi*100*n*T)         # dx_c/dt em t = nT
print('y_d[n] = dx_c/dt em t = nT:', ['não', 'sim'][int(np.max(np.abs(y - d)) < 1e-6)])

plt.plot(n*T*1e3, x, 'o--', n*T*1e3, y/a, 's-')
plt.xlabel(r'$t$ (ms)'); plt.ylabel(r'$x_d[n],\\ y_d[n]/628.3$'); plt.grid(True)
plt.show()`},

'm7s5-delay': {
  title:'Meia amostra de atraso',
  what:'Aplica $H_d(e^{j\\Omega})=e^{-j\\Omega/2}$ às amostras de $\\cos(2\\pi\\cdot 250\\,t)$ com $T=1$ ms e verifica que as novas amostras são $x_c\\big((n-\\tfrac12)T\\big)$, valores que caem entre as antigas.',
  try:'Mude o atraso para $e^{-j\\Omega/4}$. Preveja $y_d[0]$ antes de executar.',
  out:'y_d[0] = 0.707\ny_d[n] = x_c((n - 1/2)T): sim',
  m:`% o atraso de meia amostra H_d = exp(-j Omega/2) em |Omega| < pi
T = 1e-3;  N = 40;  n = 0:N-1;
x = cos(2*pi*250*n*T);                          % amostras de um tom de 250 Hz
W = 2*pi*n/N;  W(W >= pi) = W(W >= pi) - 2*pi; % frequências da DFT em [-pi, pi)
y = real(ifft(fft(x) .* exp(-1j*W/2)));
fprintf('y_d[0] = %.3f\\n', y(1))
s = {'não', 'sim'};
xh = cos(2*pi*250*(n - 0.5)*T);                 % x_c nos pontos médios
fprintf('y_d[n] = x_c((n - 1/2)T): %s\\n', s{1 + (max(abs(y - xh)) < 1e-9)})

t = linspace(0, 12e-3, 1201);  m = 1:13;
plot(t*1e3, cos(2*pi*250*t), '--', n(m), x(m), 'o', n(m) - 0.5, y(m), 's')
grid on, xlabel('t (ms)'), ylabel('x_c(t), x_d[n], y_d[n]')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# o atraso de meia amostra H_d = exp(-j Omega/2) em |Omega| < pi
T = 1e-3; N = 40; n = np.arange(N)
x = np.cos(2*np.pi*250*n*T)                     # amostras de um tom de 250 Hz
W = 2*np.pi*n/N; W[W >= np.pi] -= 2*np.pi       # frequências da DFT em [-pi, pi)
y = np.real(np.fft.ifft(np.fft.fft(x)*np.exp(-1j*W/2)))
print(f'y_d[0] = {y[0]:.3f}')
xh = np.cos(2*np.pi*250*(n - 0.5)*T)            # x_c nos pontos médios
print('y_d[n] = x_c((n - 1/2)T):', ['não', 'sim'][int(np.max(np.abs(y - xh)) < 1e-9)])

t = np.linspace(0, 12e-3, 1201); m = np.arange(13)
plt.plot(t*1e3, np.cos(2*np.pi*250*t), '--', m, x[m], 'o', m - 0.5, y[m], 's')
plt.xlabel(r'$t$ (ms)'); plt.ylabel(r'$x_c(t),\\ x_d[n],\\ y_d[n]$'); plt.grid(True)
plt.show()`},

'm7s5-quant': {
  title:'Seis decibéis por bit',
  what:'Quantiza um seno de fundo de escala com $B=3$, $8$ e $16$ bits (passo $\\Delta=2/2^B$), mede a relação sinal-ruído em $200\\,000$ amostras e a imprime ao lado da regra $6.02B+1.76$ dB.',
  try:'Acrescente $B=1$ à lista. Preveja se a regra ainda vale com diferença de no máximo $1$ dB antes de executar.',
  out:'B =  3 bits: SNR = 19.1 dB, regra 6.02B + 1.76 = 19.8 dB\nB =  8 bits: SNR = 49.8 dB, regra 6.02B + 1.76 = 49.9 dB\nB = 16 bits: SNR = 98.1 dB, regra 6.02B + 1.76 = 98.1 dB',
  m:`% um quantizador mid-rise com B bits em [-1, 1], passo D = 2/2^B
n = 0:199999;
x = sin(2*pi*0.0123456789*n);                   % um seno de fundo de escala
for B = [3 8 16]
    D = 2/2^B;
    xq = min(max(D*(floor(x/D) + 0.5), -1 + D/2), 1 - D/2);
    snr = 10*log10(sum(x.^2)/sum((xq - x).^2));
    fprintf('B = %2d bits: SNR = %.1f dB, regra 6.02B + 1.76 = %.1f dB\\n', B, snr, 6.02*B + 1.76)
end

D = 2/2^3;  m = 1:82;                           % um período em B = 3
plot(m - 1, x(m), '--', m - 1, min(max(D*(floor(x(m)/D) + 0.5), -1 + D/2), 1 - D/2), '.-')
grid on, xlabel('n'), ylabel('x[n], x_q[n]')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# um quantizador mid-rise com B bits em [-1, 1], passo D = 2/2^B
n = np.arange(200000)
x = np.sin(2*np.pi*0.0123456789*n)              # um seno de fundo de escala
Q = lambda x, D: np.clip(D*(np.floor(x/D) + 0.5), -1 + D/2, 1 - D/2)
for B in [3, 8, 16]:
    D = 2/2**B
    snr = 10*np.log10(np.sum(x**2)/np.sum((Q(x, D) - x)**2))
    print(f'B = {B:2d} bits: SNR = {snr:.1f} dB, regra 6.02B + 1.76 = {6.02*B + 1.76:.1f} dB')

m = np.arange(82)                               # um período em B = 3
plt.plot(m, x[m], '--', m, Q(x[m], 2/2**3), '.-')
plt.xlabel(r'$n$'); plt.ylabel(r'$x[n],\\ x_q[n]$'); plt.grid(True)
plt.show()`},
/* </m7-s5-code> */

/* <m7-s6-code> */
'm7s6-sample': {
  title:'A altura das cópias',
  what:'Amostra a sequência de referência $x[n]=\\bigl(\\sin(\\pi n/8)/(\\pi n/8)\\bigr)^{2}$ com $N=3$, soma $x[n]$ e $x_p[n]$ para obter suas transformadas em $\\omega=0$ e desenha $X_p(e^{j\\omega})$ em três períodos.',
  try:'Mude $N$ para $4$. Preveja $X_p(e^{j0})$ antes de executar.',
  out:'X(e^{j0})   = 8.0000\nX_p(e^{j0}) = 2.6667 = X(e^{j0})/N',
  m:`% a sequência de referência amostrada com N = 3: a altura das cópias
N = 3;
n = -600000:600000;
x = ones(size(n));  k = n ~= 0;
x(k) = (sin(pi*n(k)/8)./(pi*n(k)/8)).^2;   % x[n], com x[0] = 1
xp = x.*(mod(n, N) == 0);                  % uma a cada N amostras
fprintf('X(e^{j0})   = %.4f\\n', sum(x))
fprintf('X_p(e^{j0}) = %.4f = X(e^{j0})/N\\n', sum(xp))

w = linspace(-3*pi, 3*pi, 1201);  Xp = zeros(size(w));
for m = -60:60                             % X_p é real e par
    Xp = Xp + xp(n == m)*cos(w*m);
end
plot(w, Xp), grid on, xlabel('ω'), ylabel('X_p(e^{jω})')
xticks(-3*pi:pi:3*pi)
xticklabels({'-3π', '-2π', '-π', '0', 'π', '2π', '3π'})`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# a sequência de referência amostrada com N = 3: a altura das cópias
N = 3
n = np.arange(-600000, 600001)
x = np.sinc(n/8)**2                        # (sin(pi n/8)/(pi n/8))^2, x[0] = 1
xp = x*(n % N == 0)                        # uma a cada N amostras
print(f'X(e^{{j0}})   = {x.sum():.4f}')
print(f'X_p(e^{{j0}}) = {xp.sum():.4f} = X(e^{{j0}})/N')

w = np.linspace(-3*np.pi, 3*np.pi, 1201); m = np.arange(-60, 61)
Xp = np.cos(np.outer(w, m)) @ xp[np.abs(n) <= 60]   # X_p é real e par
plt.plot(w, Xp); plt.grid(True)
plt.xticks(np.arange(-3, 4)*np.pi,
           [r'$-3\\pi$', r'$-2\\pi$', r'$-\\pi$', '0', r'$\\pi$', r'$2\\pi$', r'$3\\pi$'])
plt.xlabel(r'$\\omega$'); plt.ylabel(r'$X_p(e^{j\\omega})$')
plt.show()`},

'm7s6-decim': {
  title:'Dizimação com e sem pré-filtro',
  what:'Dizima por $N=2$ um segundo de $500$ Hz mais $3$ kHz, amostrado a $8$ kHz, e lista os tons de cada resultado, com e sem um passa-baixas em $\\pi/N$ antes.',
  try:'Mude o segundo tom para $\\cos(5\\pi n/8)$, isto é, $2.5$ kHz. Preveja onde ele cai sem o pré-filtro antes de executar.',
  out:'sem pré-filtro: 500 1000 Hz\ncom pré-filtro: 500 Hz',
  m:`% 500 Hz + 3 kHz a 8 kHz, dizimado por N = 2 com e sem pré-filtro
fs = 8000;  N = 2;  n = 0:fs-1;              % um segundo
x = cos(pi*n/8) + cos(3*pi*n/4);
f = 0:fs-1;                                  % frequências espaçadas de 1 Hz
H = double(f < fs/(2*N) | f > fs - fs/(2*N));   % passa-baixas ideal em pi/N
xf = real(ifft(fft(x).*H));
ys = {x(1:N:end), xf(1:N:end)};  s = {'sem pré-filtro:', 'com pré-filtro:'};
for i = 1:2
    Y = abs(fft(ys{i}));  L = numel(ys{i});
    k = find(Y(1:L/2) > L/4) - 1;            % os tons, em Hz
    fprintf('%s', s{i}); fprintf(' %d', k*fs/N/L); fprintf(' Hz\\n')
    subplot(2, 1, i), plot((0:L/2-1)*fs/N/L, Y(1:L/2)), ylabel('|Y|')
end
xlabel('f (Hz)')`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# 500 Hz + 3 kHz a 8 kHz, dizimado por N = 2 com e sem pré-filtro
fs = 8000; N = 2; n = np.arange(fs)          # um segundo
x = np.cos(np.pi*n/8) + np.cos(3*np.pi*n/4)
f = np.arange(fs)                            # frequências espaçadas de 1 Hz
H = (f < fs/(2*N)) | (f > fs - fs/(2*N))     # passa-baixas ideal em pi/N
xf = np.real(np.fft.ifft(np.fft.fft(x)*H))
for i, (y, s) in enumerate([(x[::N], 'sem pré-filtro:'), (xf[::N], 'com pré-filtro:')]):
    Y = np.abs(np.fft.fft(y)); L = len(y)
    k = np.nonzero(Y[:L//2] > L/4)[0]        # os tons, em Hz
    print(s, ' '.join(str(int(v*fs/N/L)) for v in k), 'Hz')
    plt.subplot(2, 1, i+1); plt.plot(np.arange(L//2)*fs/N/L, Y[:L//2])
    plt.ylabel(r'$|Y|$')
plt.xlabel(r'$f$ (Hz)')
plt.show()`},

'm7s6-interp': {
  title:'Interpolação: imagens e o filtro',
  what:'Põe um zero entre as amostras de um tom de $500$ Hz a $4$ kHz, lista os tons antes e depois de um passa-baixas de ganho $2$ e corte $\\pi/2$ e verifica que as amostras originais são mantidas.',
  try:'Mude o tom para $\\cos(\\pi n/2)$, isto é, $1$ kHz. Preveja onde sua imagem aparece antes de executar.',
  out:'zeros inseridos: 500 3500 Hz\napós o filtro: 500 Hz\namostras originais mantidas: sim',
  m:`% um tom de 500 Hz a 4 kHz, interpolado por N = 2
fs = 4000;  N = 2;  n = 0:fs-1;  L = N*fs;
xb = cos(pi*n/4);                            % x_b[n]
xe = zeros(1, L);  xe(1:N:end) = xb;         % N - 1 zeros em cada intervalo
f = 0:L-1;                                   % frequências espaçadas de 1 Hz a 8 kHz
H = N*double(f < L/(2*N) | f > L - L/(2*N)); % ganho N, corte pi/N
y = real(ifft(fft(xe).*H));
vs = {xe, y};  s = {'zeros inseridos:', 'após o filtro:'};  yn = {'não', 'sim'};
for i = 1:2
    Y = abs(fft(vs{i}));
    fprintf('%s', s{i}); fprintf(' %d', find(Y(1:L/2) > L/8) - 1); fprintf(' Hz\\n')
end
fprintf('amostras originais mantidas: %s\\n', yn{1 + (max(abs(y(1:N:end) - xb)) < 1e-9)})
stem(0:39, y(1:40)), hold on, stem(0:N:39, xb(1:20)), hold off
xlabel('n'), ylabel('y[n]'), grid on`,
  py:`import numpy as np
import matplotlib.pyplot as plt

# um tom de 500 Hz a 4 kHz, interpolado por N = 2
fs = 4000; N = 2; n = np.arange(fs); L = N*fs
xb = np.cos(np.pi*n/4)                       # x_b[n]
xe = np.zeros(L); xe[::N] = xb               # N - 1 zeros em cada intervalo
f = np.arange(L)                             # frequências espaçadas de 1 Hz a 8 kHz
H = N*((f < L/(2*N)) | (f > L - L/(2*N)))    # ganho N, corte pi/N
y = np.real(np.fft.ifft(np.fft.fft(xe)*H))
for v, s in [(xe, 'zeros inseridos:'), (y, 'após o filtro:')]:
    Y = np.abs(np.fft.fft(v))
    print(s, ' '.join(str(k) for k in np.nonzero(Y[:L//2] > L/8)[0]), 'Hz')
print('amostras originais mantidas:', ['não', 'sim'][int(np.max(np.abs(y[::N] - xb)) < 1e-9)])

plt.stem(np.arange(40), y[:40]); plt.stem(np.arange(0, 40, N), xb[:20], markerfmt='o')
plt.xlabel(r'$n$'); plt.ylabel(r'$y[n]$'); plt.grid(True)
plt.show()`},

'm7s6-ratio': {
  title:'Uma mudança de taxa por $L/M$',
  what:'Encontra $L$ e $M$ para passar de $48$ kHz a $44.1$ kHz pelo máximo divisor comum e depois executa a cadeia expansão por $3$, filtro, dizimação por $2$ em $x[n]=\\cos(\\pi n/5)$.',
  try:'Mude fin para $32000$ Hz. Preveja $L$ e $M$ antes de executar.',
  out:'mdc = 300, L = 147, M = 160\ntaxa do filtro = 7056 kHz, corte = pi/160\ny[m] = cos(2 pi m/15): sim',
  m:`% de fin a fout: expande por L, filtra, dizima por M
fin = 48000;  fout = 44100;
g = gcd(fout, fin);  L = fout/g;  M = fin/g;
fprintf('mdc = %d, L = %d, M = %d\\n', g, L, M)
fprintf('taxa do filtro = %d kHz, corte = pi/%d\\n', fin*L/1000, max(L, M))

% a mesma cadeia com L/M = 3/2 em x[n] = cos(pi n/5), três períodos
x = cos(pi*(0:29)/5);
v = zeros(1, 90);  v(1:3:end) = x;           % expande por 3
f = 0:89;  H = 3*double(f < 15 | f > 75);    % ganho 3, corte pi/3
v = real(ifft(fft(v).*H));
y = v(1:2:end);                              % dizima por 2
s = {'não', 'sim'};
fprintf('y[m] = cos(2 pi m/15): %s\\n', s{1 + (max(abs(y - cos(2*pi*(0:44)/15))) < 1e-9)})
stem((0:44)*2/3, y), hold on, stem(0:29, x), hold off
xlabel('t/T'), ylabel('x[n], y[m]'), grid on`,
  py:`import numpy as np
import matplotlib.pyplot as plt
from math import gcd

# de fin a fout: expande por L, filtra, dizima por M
fin = 48000; fout = 44100
g = gcd(fout, fin); L = fout//g; M = fin//g
print(f'mdc = {g}, L = {L}, M = {M}')
print(f'taxa do filtro = {fin*L//1000} kHz, corte = pi/{max(L, M)}')

# a mesma cadeia com L/M = 3/2 em x[n] = cos(pi n/5), três períodos
x = np.cos(np.pi*np.arange(30)/5)
v = np.zeros(90); v[::3] = x                 # expande por 3
f = np.arange(90); H = 3*((f < 15) | (f > 75))   # ganho 3, corte pi/3
v = np.real(np.fft.ifft(np.fft.fft(v)*H))
y = v[::2]                                   # dizima por 2
print('y[m] = cos(2 pi m/15):', ['não', 'sim'][int(np.max(np.abs(y - np.cos(2*np.pi*np.arange(45)/15))) < 1e-9)])
plt.stem(np.arange(45)*2/3, y); plt.stem(np.arange(30), x, markerfmt='o')
plt.xlabel(r'$t/T$'); plt.ylabel(r'$x[n],\\ y[m]$'); plt.grid(True)
plt.show()`},
/* </m7-s6-code> */

};
