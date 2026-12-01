# Glossário da edição pt-BR

A terminologia segue a edição brasileira de Oppenheim e Willsky, *Sinais e Sistemas*, 2ª ed., Pearson
(trad. Daniel Vieira e Rogério Bettoni; rev. téc. Maria D. Miranda e Marcio Eisencraft). Os termos
foram conferidos nos capítulos 1 a 7 desse livro. Onde o livro não usa o termo, a escolha está marcada
com *(escolha)* e segue o uso corrente nos cursos brasileiros (Lathi e Haykin, edições em português).
Um termo, uma tradução: não variar ao longo do curso.

## Sinais

| Inglês | Português |
| --- | --- |
| signal | sinal |
| continuous-time (CT) | de tempo contínuo (TC) |
| discrete-time (DT) | de tempo discreto (TD) |
| sequence | sequência |
| sample | amostra |
| independent variable | variável independente |
| energy, power | energia, potência |
| total energy | energia total |
| average power | potência média |
| energy signal | sinal de energia (energia total finita) |
| power signal | sinal de potência (potência média finita) |
| time shift | deslocamento no tempo |
| delay / advance | atraso / avanço |
| time reversal | reflexão no tempo |
| time scaling | mudança de escala no tempo |
| periodic, aperiodic | periódico, aperiódico |
| fundamental period | período fundamental |
| fundamental frequency | frequência fundamental |
| even, odd | par, ímpar (sinal com simetria par / ímpar) |
| even part, odd part | parte par, parte ímpar |
| unit impulse | impulso unitário |
| unit step | degrau unitário |
| unit ramp | rampa unitária |
| sifting property (a integral ou soma que devolve o número $x(t_0)$ ou $x[n_0]$) | propriedade de peneiramento; "sift" = aplicar o peneiramento *(escolha)* |
| sampling property (o produto $x(t)\delta(t-t_0)=x(t_0)\delta(t-t_0)$) | propriedade de amostragem (como na edição brasileira do Oppenheim; o Lathi em português chama a integral de "amostragem", por isso não se usa "amostragem" para a integral) |
| impulse train | trem de impulsos |
| singularity functions | funções de singularidade |
| rectangular pulse | pulso retangular |
| complex exponential | exponencial complexa |
| real exponential | exponencial real |
| sinusoid, sinusoidal | senoide, senoidal |
| damped sinusoid | senoide amortecida |
| envelope | envoltória |
| harmonically related | harmonicamente relacionadas |
| rad/s, rad/sample | rad/s, rad/amostra |
| real part, imaginary part | parte real, parte imaginária |
| complex conjugate | complexo conjugado |
| geometric sum | soma geométrica |

## Sistemas

| Inglês | Português |
| --- | --- |
| system | sistema |
| input–output | entrada–saída |
| black box | caixa-preta *(escolha)* |
| interconnection; series (cascade), parallel, feedback | interconexão; série (cascata), paralelo, realimentação |
| memoryless / with memory | sem memória / com memória |
| identity system | sistema identidade |
| invertible, inverse system | invertível, sistema inverso |
| invertibility | invertibilidade |
| causal, causality | causal, causalidade |
| stable, stability | estável, estabilidade |
| BIBO stable | estável no sentido BIBO (entrada limitada, saída limitada) |
| bounded / unbounded | limitado / ilimitado |
| time-invariant, time invariance | invariante no tempo, invariância no tempo |
| linear, linearity | linear, linearidade |
| additivity | aditividade |
| homogeneity (scaling) | homogeneidade (mudança de escala) |
| superposition | superposição |
| accumulator | acumulador (somador) |
| running sum | soma cumulativa |
| first difference | primeira diferença |
| moving average | média móvel *(escolha)* |
| integrator, differentiator | integrador, diferenciador |
| delay element | atrasador *(escolha)*; "atraso de uma amostra" no texto |
| block diagram | diagrama de blocos |

## Sistemas LIT

| Inglês | Português |
| --- | --- |
| linear time-invariant (LTI) | linear invariante no tempo (LIT) |
| impulse response | resposta ao impulso (unitário) |
| step response | resposta ao degrau (unitário) |
| convolution sum | soma de convolução |
| convolution integral | integral de convolução |
| commutative, distributive, associative property | propriedade comutativa, distributiva, associativa |
| flip and shift | refletir e deslocar *(escolha, segue "reflexão e deslocamento" do livro)* |
| linear constant-coefficient differential equation | equação diferencial linear com coeficientes constantes |
| difference equation | equação de diferenças |
| initial rest | repouso inicial |
| auxiliary conditions | condições auxiliares |
| homogeneous / particular solution | solução homogênea / solução particular |
| forced response | resposta forçada |
| natural response | resposta natural |
| recursive / nonrecursive | recursivo / não recursivo |
| first-order, second-order | de primeira ordem, de segunda ordem |

## Série de Fourier, transformadas de Fourier e amostragem (Módulos 4–7)

Conferidos nos capítulos 3 a 7 da edição brasileira do Oppenheim (2026-11-30).

| Inglês | Português |
| --- | --- |
| Fourier series | série de Fourier |
| Fourier series coefficients, spectral coefficients | coeficientes da série de Fourier, coeficientes espectrais |
| synthesis equation / analysis equation | equação de síntese / equação de análise |
| harmonic (componente), k-th harmonic, odd harmonics | harmônica, k-ésima harmônica, harmônicas ímpares (como no livro: "a k-ésima harmônica") |
| eigenfunction, eigenvalue | autofunção, autovalor |
| Gibbs phenomenon | fenômeno de Gibbs |
| Dirichlet conditions | condições de Dirichlet |
| convergence | convergência |
| partial sum, truncation | soma parcial, truncamento |
| (mean-)square error, error energy | erro quadrático (médio), energia do erro |
| orthogonal, orthonormal | ortogonal, ortonormal |
| Parseval's relation | relação de Parseval |
| DC component, DC value | componente CC (valor médio) *(escolha)* |
| square wave, rectangular pulse, triangular pulse | onda quadrada, pulso retangular, pulso triangular |
| frequency response | resposta em frequência |
| magnitude, phase; magnitude–phase representation | magnitude, fase; representação magnitude-fase |
| magnitude spectrum / phase spectrum | espectro de magnitude / espectro de fase *(escolha)* |
| spectrum, line spectrum | espectro, espectro de raias *(escolha)* |
| frequency-selective filter | filtro seletivo em frequência |
| ideal low-pass / high-pass / band-pass / band-stop filter | filtro passa-baixas / passa-altas / passa-faixa / rejeita-faixa ideal |
| passband, stopband, transition band | banda de passagem, banda de rejeição, banda de transição |
| cutoff frequency | frequência de corte |
| ripple | ondulação |
| gain, decibels (dB) | ganho, decibéis (dB) |
| Bode plot | diagrama de Bode |
| linear phase, nonlinear phase | fase linear, fase não linear |
| group delay, phase shift | atraso de grupo, deslocamento de fase |
| Fourier transform, inverse Fourier transform | transformada de Fourier, transformada de Fourier inversa |
| continuous-time Fourier transform (CTFT) | transformada de Fourier de tempo contínuo (TFTC) *(sigla: escolha)* |
| discrete-time Fourier transform (DTFT) | transformada de Fourier de tempo discreto (TFTD) *(sigla: escolha)* |
| discrete-time Fourier series (DTFS) | série de Fourier de tempo discreto (SFTD) *(sigla: escolha)* |
| discrete Fourier transform (DFT), FFT | transformada discreta de Fourier (DFT), FFT (siglas mantidas) |
| Fourier transform pair | par de transformadas de Fourier |
| sinc function | função sinc |
| linearity, time shifting, frequency shifting | linearidade, deslocamento no tempo, deslocamento na frequência |
| conjugation and conjugate symmetry | conjugação e simetria conjugada |
| differentiation / integration (property) | propriedade de diferenciação / de integração; diferenciação no tempo |
| time and frequency scaling, time expansion | mudança de escala no tempo e na frequência, expansão no tempo |
| duality | dualidade |
| convolution property | propriedade da convolução |
| multiplication property, modulation property | propriedade da multiplicação, propriedade de modulação |
| periodic convolution | convolução periódica |
| time–frequency tradeoff, uncertainty principle | compromisso tempo-frequência, princípio da incerteza |
| bandwidth | largura de banda |
| band-limited | de banda limitada |
| amplitude modulation, carrier, sidebands | modulação em amplitude, portadora, bandas laterais |
| demodulation, synchronous demodulation | demodulação, demodulação síncrona |
| envelope | envoltória |
| window, rectangular window | janela, janela retangular |
| leakage (spectral) | vazamento espectral *(escolha)* |
| sampling, sampling theorem | amostragem, teorema da amostragem |
| sampling period / sampling frequency | período de amostragem / frequência de amostragem |
| impulse-train sampling | amostragem por trem de impulsos |
| Nyquist rate, Nyquist frequency | taxa de Nyquist, frequência de Nyquist *(a segunda: escolha)* |
| aliasing, alias | aliasing (mantido em inglês, como no livro); alias frequency = frequência de aliasing |
| copies, shifted copies (of the spectrum) | cópias, cópias deslocadas (o livro diz "réplicas deslocadas"; o original diz *copies*, e o curso usa "cópia" em todos os módulos) |
| undersampling / oversampling | subamostragem / sobreamostragem |
| anti-aliasing filter | filtro anti-aliasing *(escolha)* |
| reconstruction, reconstruction filter | reconstrução, filtro de reconstrução |
| interpolation, band-limited interpolation | interpolação, interpolação de banda limitada |
| zero-order hold / first-order hold | retentor de ordem zero / retentor de primeira ordem |
| C/D and D/C conversion | conversão C/D e D/C |
| A/D, D/A converter | conversor analógico-digital (A/D), digital-analógico (D/A) |
| discrete-time processing of continuous-time signals | processamento em tempo discreto de sinais de tempo contínuo |
| decimation, interpolation (multirate) | dizimação, interpolação |
| folding frequency | frequência de dobramento *(escolha)* |
| baseband | banda base |
| guard band | banda de guarda |
| band edge | borda da banda |
| prefilter | pré-filtro |
| interpolation kernel | núcleo de interpolação |
| downsampling / rate change | redução da taxa de amostragem / mudança de taxa |
| overshoot (Gibbs) | sobressinal |
| main lobe, side lobe, null | lóbulo principal, lóbulo lateral, nulo |
| half-width | meia largura |
| time-bandwidth product | produto tempo-largura de banda |
| unnormalised sinc | sinc não normalizada |
| standard (Fourier) pairs | pares básicos |
| partial fractions; simple / repeated pole; cover-up rule | frações parciais; polo simples / repetido; regra do encobrimento |
| sawtooth | dente de serra |
| steady state | regime permanente |
| zero crossing | cruzamento por zero |
| signal-to-noise ratio (SNR) | relação sinal-ruído (SNR) |
| full-scale sine | seno de fundo de escala |
| Press Next (instrução nas legendas) | Clique em Próximo |

## Termos fixados durante a tradução

| Inglês | Português |
| --- | --- |
| otherwise / o.w. (em fórmulas por partes) | caso contrário / c.c. |
| elsewhere | nos demais pontos |
| nonzero | não nulo |
| support | suporte |
| corner (de um sinal por partes) | vértice |
| scale factor | fator de escala |
| compress / stretch (mudança de escala) | comprimir / expandir |
| decimation (TD) / expansion | dizimação / expansão |
| critical points | pontos críticos |
| criterion | critério |
| proof / counterexample | demonstração / contraexemplo |
| predict first | preveja primeiro |
| verdict | conclusão |
| neither (classe) | nenhum dos dois |
| window average | média na janela |
| plot (verbo, em programas) | traçar |
| run (um programa) | executar |
| yes / no (saídas impressas) | sim / não |
| `Ev`, `Od` | ficam como estão (são as macros da notação) |
| running integral | integral cumulativa |
| staircase / flat top | escada / patamar |
| windowed, windowing | janelada, janelar |
| part (a) | parte (a) |
| sign (±) | sinal algébrico (quando "sinal" puder ser lido como *signal*) |
| coprime | primos entre si |
| squeeze theorem | teorema do confronto |
| injective | injetora |
| n-th harmonic | n-ésima harmônica (3ª, 5ª), como no livro |
| Sketch and label | Esboce e indique os valores |
| Work the following parts | Resolva as partes a seguir |
| worked example | exemplo resolvido |
| presenter cue (`instr`) | dica ao apresentador |
| sign function, sgn | função sinal |
| window, half-window | janela, meia janela |
| running average power | potência média acumulada |
| frame (de figura animada) | quadro |
| stem (gráfico) | haste |
| pitch / loudness | altura / intensidade |
| one-sided / two-sided | unilateral / bilateral |
| random walk / random telegraph | passeio aleatório / telégrafo aleatório |
| quiz | teste |
| the artifact (o curso interativo) | o material |
| low-pass / high-pass | passa-baixas / passa-altas |
| op-amp | amplificador operacional |
| time domain / frequency domain | domínio do tempo / domínio da frequência |
| squarer | quadrador |
| flip, shift, multiply, add | refletir, deslocar, multiplicar, somar |
| unflipped sum | soma sem reflexão |
| overlap | sobreposição |
| closed form | forma fechada |
| feedback gain | ganho de realimentação |
| absolute summability | somabilidade absoluta |
| step size (numérico) | tamanho do passo |
| back-substitution | substituições sucessivas |
| chain rule / product rule | regra da cadeia / regra do produto |
| triangle inequality | desigualdade triangular |
| zero input | entrada nula |
| grows without bound | cresce sem limite |

## Estrutura do curso e interface

| Inglês | Português |
| --- | --- |
| Module | Módulo |
| Section | Seção |
| scene, slide | cena, slide |
| Laboratory | Laboratório |
| Practice questions | Exercícios |
| worked solution | solução detalhada |
| Quick check | Verificação rápida |
| … Around Us | … ao nosso redor |
| Code page | Código |
| Projects to try | Projetos para experimentar |
| Summary (recall deck) | Revisão |
| Key result | Resultado-chave |
| Instructor note / Teaching note | Nota do professor / Nota de ensino |
| Given, Find, Method, Solution, Check | Dados, Pedido, Método, Solução, Verificação |
| Common error | Erro comum |
| Try it | Experimente |
| Previous, Next | Anterior, Próximo |
| Show / Hide the answer | Mostrar / Ocultar a resposta |
| Contents | Sumário |

## Convenções que não mudam

- A unidade imaginária continua sendo $j$. As fórmulas, os símbolos e as convenções de transformada são os do original.
- **Separador decimal:** por enquanto mantém-se o ponto (0.5) dentro das fórmulas e nos eixos das figuras, como no original. A troca para vírgula fica para uma decisão posterior, porque mexe em milhares de fórmulas e no código dos gráficos.
- Nomes de comandos de MATLAB e Python, variáveis e funções ficam como estão. Comentários e textos impressos são traduzidos, e a saída esperada (`out`) é atualizada junto.
- As referências ao livro ("OW CH1.1–1.4") continuam válidas: a numeração de seções da edição brasileira é a mesma do original.
- Frases curtas, uma ideia por frase, como no original (regra R4). A tradução não acrescenta nem remove conteúdo.
