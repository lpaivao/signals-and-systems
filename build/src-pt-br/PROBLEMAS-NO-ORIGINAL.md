# Possíveis problemas no original (Módulos 4–7)

Relatados pelos agentes durante a tradução de M4–M7 (2026-11-30), **sem verificação humana**. Servem de
ponto de partida para uma issue no repositório do professor; confira cada item no original antes de
abrir a issue. A tradução não corrigiu nada disso: seguiu o original.

## 71_code_m4.js

- eig-rc: the line printed as 'measured phase' does not use a measured value. Both MATLAB and Python print angle(H) twice ('measured phase = angle(H)   formula = angle(H)'). The MATLAB code computes a measured phase `ph` (and `k`, `kpk`, `tt`) but never uses it. Python does not compute it at all. The 'what' text promises a comparison of the measured phase.
- lti-pair: the 'what' text says the output is rebuilt 'from $b_k=2b_{-k}^*$'. That relation is wrong. For a real output, $b_{-k}=b_k^*$, and the factor 2 comes from $2\mathrm{Re}\{b_ke^{jk\omega_0t}\}$, as the code comment says. The math was left unchanged.
- prop-conv (MATLAB): `y = y / T0 * T0;` does nothing. Its comment ('scaled by T0 to match a triangle of peak 1') does not describe what the code does. The normalisation is actually done by the next line, y/max(y). Also, MATLAB uses circshift(x, i-1) and Python uses np.roll(x, i), so the plotted curves differ by one sample. The printed mean and peak are the same.
- eig-sum: the legend 'sum of eigenvalues' describes the curve inexactly. The curve is a sum of eigenfunctions, each scaled by its eigenvalue. The translation keeps the meaning: 'soma com os autovalores'.
- lti-dt: the title calls $h_1[n]=0.5\delta[n]-0.5\delta[n-1]$ 'a first difference'. It is a first difference scaled by 0.5. This is minor.

## 71_labs_m4.js

- S, time-reversal operation (build/src/71_labs_m4.js L682-686): label 'x(-(t-t_0))' and the plotted f(t,p)=xbase(-(t-p)) = x(-t+t0) do not match the coefficients. b(k,p) = conj(a_k e^{-jkω0 t0}) and proptex 'b_k=a_{-k} e^{jkω0t0}' belong to the reversal of the shifted wave, x(-t-t0). For x(-(t-t0)) the coefficients are a_{-k} e^{-jkω0t0}. The name 'Time reversal (of the shifted wave)' agrees with b_k, but the label and the time-domain trace do not, so the phase panel and the waveform disagree for t0 ≠ 0.
- S, frequency-shift operation (L691-695): the label is e^{jMω0t}x(t), but the plotted y(t) is xbase(t)*cos(Mω0t), which is only the real part. The legend calls it y(t).
- Q note 'Other harmonics cancel' (L498-500): the text says 'the probe frequency does not match a harmonic', but every kω0 is a harmonic of the signal. The note fires when |a_k|<0.01, e.g. the rectangular wave at k=±2 or ±4, where the harmonic exists and its coefficient is zero. 'No energy at k' is right. 'does not match a harmonic' is misleading.
- F readout 'Harmonics kept' (L107) shows 2N+1, which counts coefficients k=-N..N, not harmonics. The slider above calls N the 'Highest harmonic'.
- F legend (L102): L('in',key==='imp'?'x(t)':'x(t)') is a redundant ternary, with the same label on both branches. Harmless.
- R (L561, L567): 'const period' and 'const half' are computed but never used. Harmless.

## 72_code_m5.js

- cv-sinc2 'what': 'Evaluates $z(t)=\sin(2\pi t)/(\pi t)$ squared at $t=0$, $z(0)=4$' reads as if z(t) were the unsquared sinc, whose value at 0 is 2. In the code comments z(t) is the square, [sin(2 pi t)/(pi t)]^2, and z(0)=4. The translation keeps the same ambiguous wording ('Calcula $z(t)=...$ ao quadrado em $t=0$, $z(0)=4$').
- pe-mixed 'what' says it 'Computes the five impulse magnitudes and phases'. The program prints only three lines, for 0, 3pi and 4pi; the negative-frequency impulses are not printed. The try asks for the phase at -4pi, which the program does not print.
- pe-cos 'what' says 'prints the two impulse weights $4\pi$'. It also prints a third line, the sum of both weights. This is minor.
- tr-analysis: 'numeric = 0.5001 - 0.5000j' hard-codes the minus sign and prints abs(imag). The output would be wrong if the try ($\omega=2$) or another input gave a positive imaginary part. That cannot happen for $1/(1+j\omega)$ with $\omega>0$, but a negative $\omega$ would print a wrong sign.
- pp-shift 'phase change' is printed from the formula -w*t0, not measured from the numerical transforms. Only the magnitude difference is checked numerically.

## 73_code_m6.js

- dpe-imp try: 'Predict both printed numbers' but the program prints three numbers (smallest weight, largest weight, sum over one period). Translated as written ('os dois números impressos').
- dpr-lpf what: the integral uses the macro '\\d\\omega' while dpp-parseval uses a plain 'd\\omega'. The notation is inconsistent within the file. Left unchanged.
- File header comment: the bank block '/* <m6-s5-bank> */' is indented 4 spaces while the other bank markers use 2. Cosmetic only.

## 74_code_m7.js

- Minor inconsistency in the source, not fixed: the MATLAB axis labels mix Unicode Greek ('ω (rad/s)', 'X_p(jω)', 'Ω (rad/sample)') with TeX escapes. m7s2-bandpass uses '\\omega' and '\\pi' in xlabel and xticklabels, while the other entries use 'ω' and 'π'. Both render, but the style differs.
- In m7s6-ratio the 'try' text names the variable fin as plain prose ('Change fin to $32000$ Hz'), not as code or math. I translated it as 'Mude fin para $32000$ Hz' and left the variable name as it is.
- In m7s6-decim the comment 'the tones, in Hz' is on k, which holds bin indices; they are converted to Hz only later (k*fs/N/L). Harmless, and translated as is.
- No numerical errors found: every Python program reproduces its translated out exactly. I checked fin*L/1000 = 7056 kHz in m7s6-ratio by hand.

## 85_scenes_m4.js

- No real problems found. I checked the numbers in the quick check (qc1 period 1, qc9 power 1, qc11 0.4·0.5=0.2) and in project 1 (peak near 1.18 = 1 + 9% of a jump of 2). All are consistent.
- Minor ambiguity in lines 14–15 ('$a_k$ real and even', '$a_k$ purely imaginary and odd'): the English uses singular a_k for the whole coefficient set. I kept the singular ('$a_k$ real e par'). In the recall card, which says 'Real and even: real', I used the plural ('reais', 'puramente imaginários').
- No errors found in the source. I recomputed the numbers in these lines and they all agree with the formulas: the DTFS example coefficients (a_±9, a_±10, LCM 24), the square-wave a_0 values, the sawtooth |a_±1| = 1.7747, the LPF/HPF b_k and output amplitudes and phases (0.303/0.157/0.106; 0.953/0.988/0.994), the DT high-pass and low-pass outputs, the recursive filter (b_1 = 0.2236e^{-j0.464}, y[0] = 16/15), Parseval (0.5 and 1/12, 230 V rms), the RC clock gains 0.707/0.316, the coupling-capacitor gain 0.995 and phase 0.0997, and the weekly first-difference gain 8.68 with phase 5π/14.
- Minor, not changed: frame labels such as '$\text{real, even }x:\ a_k$' put the x outside \text{}. The Portuguese reads '\text{sinal real e par }x' so the math stays unchanged.
- Minor: in m4-shaping the caption says 'dotted trace', but the curve is drawn with dash '3 5', a short dash. The Portuguese keeps 'pontilhada' as in the original.
- build/src/85_scenes_m4.js (for example lines 497-498, 596-631): LCM and GCD are written as \operatorname{LCM}/\operatorname{GCD} inside the math, so the math rule keeps them in English. Brazilian students know them as MMC/MDC. The owner should decide whether the pt-BR edition may change these operator names.
- build/src/85_scenes_m4.js line 831: nav 'Analysis Probe' is in Title Case, but every other nav in the module is in sentence case.
- build/src/85_scenes_m4.js line 981: quiz choice 'It about quarters' is ungrammatical. It probably means 'It falls to about a quarter'.
- build/src/85_scenes_m4.js lines 22-27 (the dropX comment) and the P.labelScale()>1 branches describe 'projector mode'. Commit 9664cbc says the projector display was removed, so this comment and these branches may be stale.
- build/src/85_scenes_m4.js line 940 (m4-rect-sample caption): it says that for T0=64T1 the first zero at k=32 lies 'outside this range'. The axis is drawn to |k|=33; only the stems stop at |k|=30. The statement is loose rather than wrong.
- Checked numerically and correct, no change needed: RC mains example (230 V, -π/4), loudspeaker delay 2.9 ms, 3-hour average 4.89, first difference 0.765 at 3π/8, MSE 0.025 at N=3, Gibbs about 9% (1.0895), sawtooth a_k, and the three period examples.

## 86_scenes_m5.js

- m5-props-diff, err note 'Do not mix the domains' (chunk 02, line 376): '$j3\,x(1)=1.1036j$' uses ω=3, but the text never says that ω=3 was picked. A reader cannot see where the 3 comes from.
- Chunk 00, lines 46-57: the comment and the dropX helper still refer to 'projector mode' and P.labelScale(). Commit 9664cbc says the projector display was removed. If labelScale() is now always 1, dropX may be dead code (the code was left unchanged; only reporting it).
- Chunks 00 and 02, lines 44 and 69: the pad expressions 'P.labelScale()>1?74:52' depend on the same projector scale that may no longer exist.
- m5-real-periodic (chunk 02, line 164): 'Hours of daylight, month n counted from June' makes June the daylight maximum. That holds only in the northern hemisphere; in Brazil the maximum is in December. Translated as written.
- m5-inverse-rel / m5-bandlimit: the bandwidth abbreviation is \text{BW} inside TeX. It is shown to the student but is an English abbreviation. It was kept unchanged; a course-wide decision (e.g. keep BW or use LB) may be wanted.
- m5-diffeq (source line ~1855): the JS comment says 'in projector mode the boxes are widened', and the code branches on P.labelScale()>1. Commit 9664cbc removed projector mode, so this branch and its comment may be dead. They were left unchanged.
- m5-pairs, 'Square wave' row: it gives only the spectrum, sum_k 2sin(k w0 T1)/k delta(w-k w0). It has no time-domain side and no ↔, unlike every other row in both tables.
- m5-parseval-ex objective: 'confirm the peak in the time domain'. The slide never confirms the peak in time. It only warns that the unsquared sum equals the peak x3(0).
- m5-sinc2 Method card: 'a triangle of apex 2A^2 w0 = 4π' is the apex of X*X before the 1/2π factor. The figure frame label, the Solution and the caption on the same slide give apex 2. A and w0 are not defined on the slide.
- m5-tune note: 'Only the oscillator frequency w_c is turned' may be a typo for 'tuned'. It was translated as 'ajustada', which fits either reading.
- Eyebrows in section 5.5: m5-conv and m5-mult use 'Module 5 · Properties'. m5-systems, m5-demod and m5-tune use 'Module 5 · Convolution and multiplication'. m5-am uses 'Module 5 · Application'. This is inconsistent within one section but was kept as in the source.

## 87_scenes_m6.js

- m6-dft-b (chunk 01, lines 290-297): the 'Two peaks' note treats the full peak width 4π/L as the resolution limit. It says that at L=40 each peak is 0.1π wide and the peaks stand apart. The quiz then says record B (L=30) gives two separate peaks, but there 4π/L ≈ 0.133π is wider than the 0.1π separation. A numerical check with s1Mag shows that L=30 does resolve, with a dip from 16.3 to 5.4. So the quiz answer is correct, but the slide's criterion does not explain it: the half-width 2π/L is what decides.
- m6-dft and m6-dft-b (chunk 01) have no src: field on the scene or on the eyebrow; every other scene in these chunks has one. This may be intentional for editorial slides.
- Code comments in chunk 00 (markPeriod at lines 45-47, nameBelow at lines 105-109) still describe 'projector mode', which commit 9664cbc removed. These are comments only and nothing the student sees; left in English and unchanged.
- The scene m6-ex-shift is titled 'Transform of a Shifted Impulse', but its body and nav speak of a 'shifted unit sample'. Kept as in the source ('Impulso Deslocado' / 'amostra deslocada').
- m6-ex-cos-b (chunk 03, line 253): the solution writes \operatorname{LCM}(6,8)=24 inside math. Under the rules the math stays, so the Portuguese slide shows 'LCM', where Brazilian usage is 'MMC'. The owner may want an i18n decision on this. I put both 'MMC LCM' in the keywords.
- m6-props-3-c (chunk 04, line 258): the note reads 'Multiply by $j$, since $j\cdot(-j)=1$, and differentiate $1/(1-ae^{-j\omega})$.' The order is reversed from the derivation, where you differentiate first and then multiply by j. The translation keeps the original order.
- m6-props-1 (chunk 03, line 310): the caption says the delay is 'wrapped into $(-\pi,\pi]$', but the plotted function is s4wrap. I did not check that s4wrap uses the half-open convention (-π,π] rather than [-π,π). Only a remark.
- m6-ex-imptrain (chunk 03, line 102): the objective says 'Transform the unit-sample train', while the title and nav say 'impulse train'. Two names for the same object; the translation keeps the distinction (amostra unitária / trem de impulsos).
- m6-sqwave (chunk 03, line 36): the objective 'draw them unequal' is an odd phrasing, rendered as 'desenhá-los diferentes'. Not wrong, only unclear.
- I checked these numbers in passing and they agree with their formulas: 2πa_5=0.6283 (m6-sqwave), −0.7071 vs −1.0000 at ω=π/2 (m6-expansion-d), y[1]=0.75 and y[2]=0.4375 (m6-conv-ex-b), and Z values 1/2, 1/4, 1/8+1/8 with z[0]=0.375 (m6-mult-b).
- m6-stft caption (chunk 06 line 124): 'Stronger colour is a larger magnitude, over $30$ dB.' 'over 30 dB' is ambiguous. It most likely means the colour scale spans a 30 dB range, so it was translated as 'numa faixa de $30$ dB'. 'colour' is also the only British spelling in this stretch.
- m6-freqresp, note 'When H(e^{jω}) exists' (chunk 06 line 209): 'Here every factor has |a|<1' refers to no specific system. The slide is about the general LCCDE, and its only example (y[n]-½y[n-1]=x[n]+x[n-1]) appears in a later reveal. Translated as written.
- m6-ex-diff Method step 2 (chunk 06 line 234): 'Split it into partial fractions in $z=e^{-j\omega}$, a name for the algebra.' The phrase 'a name for the algebra' is terse. Kept literally.
- m6-real-conv caption 3 (chunk 06 line 157): the cascade is labelled 'Two smoothers', but $H_2=(1+e^{-j\omega})/2$ makes the plotted |H| zero at ±4 kHz. That is consistent, so this is only a note: the caption gives H_1 and H_2 but never names ω in kHz beyond ω=2πf/8.

## 88_scenes_m7.js

- m7-sampler (objective and the step-1 note 'Put p(t) in, then sift: x(t)δ(t-nT)=x(nT)δ(t-nT)'): the English calls the product identity 'sifting'. The glossary names that identity the sampling property and keeps 'sifting/peneiramento' for the integral, so I translated it as 'propriedade de amostragem'. In m7-freq-b, 'Sifting picks X at θ=ω−kω_s' really is the integral, and it stays 'peneiramento'.
- m7-sampler-b, reveal 1 note: '{{sym:xp|$x(t)$}}' attaches the glossary entry for x_p(t) to the text $x(t)$. It probably should be a different sym, or no sym link at all.
- Chunk 00, the comments on nameBelow (around line 90) and on the P(jw) note in m7-freq (chunk 01, around line 200) still mention 'projector mode'. Commit 9664cbc removed projector mode, so these comments are stale. They are not student-facing and were left unchanged.
- 88_scenes_m7.03 L9 (m7-ex-73c, Dados): '$x(t)=\bigl(\sin(4000\pi t)/\pi t\bigr)^{2}$' has no parentheses around \pi t. Read literally, it is (sin/π)·t. Elsewhere the module writes \sin(\pi t)/(\pi t). Kept as is.
- 88_scenes_m7.04 L225 (m7-real-recon notes): the head 'Four ways back' introduces a sentence that names only three methods (hold, lines, filter). The four figures are the music player, dimmer, chart and phone, and two of them are holds. Kept faithful.
- check.js false positive, not a source bug: show strings built by joining pieces with `$` ('$ s · tone $', '$ kHz, heard $', '$ kHz · needs $f_s\ge') make prose look like math. Every translation of those words reports an ERROR (88_scenes_m7.04 L322, 88_scenes_m7.05 L176).
- Inconsistent spelling in the English source: 'lowpass' (m7-tables row 'Anti-aliasing'; m7-synth recall cards 'What is aliasing?' and 'Ideal reconstruction') beside 'low-pass' everywhere else in these chunks. The translation uses 'passa-baixas' throughout.
- m7-synth closing note says 'The closing synthesis joins the seven modules', but the course has eight modules (M0–M7). This is correct only if M0 is not counted. It is translated as written ('os sete módulos').
- m7-real-alias figure 1 caption: 'slips back by $\phi[n]=2\pi n/24$ rad'. The plotted angle is the backward slip and the formula is positive. This is consistent, but the wording depends on the code comment 'measured backwards'. It is not an error; flagged only for review.

## 95_drill_m4.js

- D4-02 sol, part (b): the chain is (3/6)·2sin(kω0)/(kω0) = sin(kπ/3)/(kπ/3)·(1/2) = 3sin(kπ/3)/(kπ). The middle factor ·1/2 is wrong. (3/6)·2sin(kω0)/(kω0) = sin(kπ/3)/(kπ/3), which equals the final result, so with the ·1/2 the middle term is half the final value. The math was copied unchanged.
- D4-17 Check: the text begins a computation that gets abandoned: 'x(t)=2cos(πt)+2[cos(2πt)+sin(2πt)] ... giving x(0)=2+2=4... more directly'. It contains a literal '...'. It is also wrong: a1=a_{-1}=2 gives 4cos(πt), not 2cos(πt), so x(0)=6, not 4. The sentence that follows does give 6. The translation keeps it as it is.
- D4-14 sol Given: the text says the sequence has 'three ones and three zeros in an asymmetric pattern'. But 1,1,0,0,0,1 for n=0..5 is symmetric about n=0 (x[-1]=x[1]=1), which is why all its coefficients come out real, as part (c) itself says.
- D4-12 figSol: the plotted amplitude is 0.720625. The solution text gives 2|b1| = sqrt(0.52) ≈ 0.7211 (0.72111). The difference is small and does not show on the plot, but the constant does not match the text.
- D4-16 part (c): 'an error of 1/6, a sixth of the total'. The true value of x[2] is 0, so it is unclear what 'the total' refers to.
- D4-01 Check (and D4-05 Check): fine. The source uses \operatorname{lcm} in the math, so the translation also shows 'lcm' and not 'mmc'. That is a math-span constraint, noted for the owner.

## 96_drill_m5.js

- D5-20 part (c) and Check: the nearest rejected band is the shifted x1 band centred at ±10 with half-width 2, so it occupies 8<|ω|<12. Its edge is 8−2=6 rad/s past the cutoff of 2. The text gives '10−2=8 rad/s beyond the cut-off' and '8 rad/s of transition band', which measures to the band centre, not its edge. The expression ±(20−20+10) is also odd.
- D5-14 Check: the inequality (16+ω²)² ≥ (16+ω²)·16 holds for every ω, so the qualifier 'for ω near 0' is unnecessary and makes the bounding argument confusing.
- D5-16 Method: '|X(−jω)|=|X(jω)| whenever X(−jω) is the reflection of X(jω) about ω=0' is circular. The real reason is conjugate symmetry of a real signal.
- D5-21 Check (a): 'the impulses carry the average of the one-sided cosine' is loose. cos(2t)u(t) has zero average. The impulses at ±2 come from the step's DC impulse shifted by the two exponentials.
- D5-25 stem: 'the following communication chain' refers to a diagram that is not in the question. The chain is only described in the next sentence.
- D5-25 err: 'They are symmetric about ±6π, not about zero' is unclear. The two copies, on (−2π,6π) and (−14π,−6π), are not mirror images about ±6π in any obvious sense.
- D5-02 err (English grammar): 'by forgetting the extra factor of t changes both...' is missing 'that'. The translation reads correctly.

## 97_drill_m6.js

- D6-18 Method (build/src/97_drill_m6.js, about line 348): the differencing formula reads $X(e^{j\omega})=\left(1-e^{-j\omega}\right)X(e^{j\omega})$. It should read W(e^{jω}) on the left side, as part (b) uses. Kept as in the source.
- D6-20 Check (about line 382): '$-11.949\ldots+2\times2\pi\approx-0.6168$' has the wrong sign. -11.9496+4π ≈ +0.6168. In the same sentence, cos(0.6168) ≈ 0.8157, not 0.8163. Checked with node: cos(6.9)=0.81573. The conclusion still holds because cosine is even.
- D6-21 Check (about line 405): 'which is also $y[0]$ summed' is unclear. Y(e^{j0}) is the sum of y[n], not y[0]. The phrase 'a quarter of what x would give if x were smooth on that scale' is loose.
- D6-21 figSol (about line 414): the code fragment `1-(Math.PI-3.4>0?0:0)` always evaluates to 1. It is harmless dead logic.
- D6-25 Method (about line 446) lists 'shift, reversal, or modulation', but the parts are shift, modulation and a first difference. No part uses reversal. The Check sentence 'Part (b) is consistent with (c) as well' then says only that applying (b) twice is the identity, which has nothing to do with (c).
- D6-27 part (b) and (c) (about lines 478-479) give the energy of a dimensionless sequence in joules ($\tfrac13\;\text{J}$). This is a unit inconsistency. Kept.
- D6-30 teach (about line 539): 'It is $x[0]\delta[n]$ repeated, whose transform is constant.' Since x[n]=sin(πn/5)/(πn) is zero at n=5k for k≠0, y[n]=x[0]δ[n], a single impulse. A repeated impulse would have an impulse-train spectrum, not a constant one. The word 'repeated' looks wrong. Translated faithfully.

## 98_drill_m7.js

- D7-06 Check: the sentence 'By Parseval, X(0) must equal 1/(2π) times the area under x²(t) integrated against itself in the time domain in the appropriate sense' is vague and does not hold as written. X(0) is simply ∫x(t)dt, which is not a Parseval argument. The next clause, 'doubling the sinc's own bandwidth doubles the squared signal's bandwidth', is also confusingly worded. Translated faithfully.
- D7-13 err: 'Treating the width of the given triangle as the Nyquist rate itself, instead of as ω_M. The rate is 2ω_M, not the width of the baseband.' The full width of the triangle is 2ω_M = 100π, which equals the Nyquist rate, so the statement contradicts itself unless 'width' means the half-width.
- D7-19 part (b): 'leaving x̃(t)=cos(50πt), safely below its own Nyquist rate of 100π at this sampling rate' is garbled, because the signal is not 'below its Nyquist rate'. It was translated by its evident meaning: x̃'s Nyquist rate, 100π, is comfortably below the sampling rate.
- D7-21 Check: 'A student who reports 560π for part (c) has multiplied the bandwidths instead of the spectra.' 560π is the answer to part (b). Adding the supports (80π+240π) would give 640π. The number looks wrong. Also, 'the required rate fell below what either factor alone would need' is not accurate: 160π is exactly what the narrower factor alone needs.
- D7-24 part (c): 'sin(2π(f−f_s)t) evaluated at t=n/f_s equals −sin(2πft)' has the sign the wrong way round. At the samples, sin(2π(f−f_s)n/f_s)=+sin(2πfn/f_s). It is sin(2π(f_s−f)t) that equals −sin(2πft). The final x_a(t) and the numerical Check are correct.
- D7-25 err: 'using 1/T leaves the recovered signal too large by T²'. Strictly, the error is a factor of 1/T², not T².
- D7-30 part (c), second case (ω_s=600π, ω_c=500π): the stated output spectrum (1 on |ω|<200π, 2 on 200π<|ω|<400π) leaves out the band 400π<|ω|<500π. There the ±600π copies give a value of 1, and the 500π cutoff passes it. Also, with ω_s=600π the cutoff 500π is above ω_s/2.
- D7-26 teach: 'which directly shows why equality does not guarantee recovery'. It is unclear which equality is meant, since an 8 kHz tone sampled at 8 kHz has f_s=f, not f_s=2f. Translated literally.

## Laboratórios: 72_labs_m5.js, 72_labs_m5b.js, 72_labs_m5c.js

- 72_labs_m5b.js L190-218 (lab W): the note template 'This operation changes the ${o.what}.' reads badly in English for two cases. With rev it gives 'changes the nothing, for this even signal…'. With freq it gives 'changes the index: the spectrum slides…', and 'index' is unclear (the frequency position of the spectrum seems to be meant). The translation uses 'O que esta operação altera: …'. For freq it says 'a posição em frequência' instead of a literal 'o índice'.
- 72_labs_m5b.js L211 (lab W, differentiation): 'its transform 2j sin ω has zero area at the origin' is muddled. The transform has zero value at ω=0, which is the same as saying the derivative has zero area. It was translated literally ('tem área nula na origem').
- 72_labs_m5.js L131-132 (lab H, rect): for the rectangular pulse, width × 2 × duration = (π/T1)·2·T1 = 2π exactly for every T1, yet the readout says '(near 2π)' and the note says 'stays near 2π'. The meaning was kept.
- 72_labs_m5.js L262-265 (lab U): the note 'The Riemann rebuild … is already close to the true x(0)' is printed for every T/T1. Only the readout's okv class is conditional (|error|<0.05), so at small T/T1 the text can claim closeness that the readout does not mark.
- 72_labs_m5.js L175 (lab H): the signal buttons show the raw keys 'rect', 'exp1', 'exp2' next to the worded 'ideal band' / 'impulse'. This is inconsistent labelling in the English. It was kept as is, with only the worded ones translated.
- 72_labs_m5c.js L312 (lab Y, repeated root): the note uses $t\,e^{-\lambda t}$, but λ is not defined anywhere in the lab. The readout shows the root as jω=r.

## Laboratórios: 73_labs_m6.js, 73_labs_m6_i1.js, 73_labs_m6_i3.js, 73_labs_m6_i4.js, 73_labs_m6_i5.js, 73_labs_m6_i6.js

- Stale comments in all six files: frame()/period() say the name of the dependent variable is moved 'where the enlarged words of projector mode reach it'. Commit 9664cbc removed projector mode, so the comment and the PLOT.labelScale() > 1 branch may be obsolete. The comments are left untouched in English.
- check.js reports a false 'math differs' ERROR whenever a $…$ span contains a ${…} interpolation, e.g. `$${fmt(x,4)}$` or `$x[0]=${N4(r,4)}$`. It then pairs the dollars across the prose. All 18 ERRORs reported for these six files are of this kind. None comes from a label map; no label map was needed because every displayed word was a separate string from its logic value. The orchestrator may want check.js to treat ${…} as opaque inside math.
- 73_labs_m6.js, lab I, 'geo' signal: the 'Closed forms' note gives arcsin|a| as the largest phase. That holds for 0<|a|<1, and the readout is computed independently, so it is not an error. No other content issue was found in the English source.

## Laboratórios: 74_labs_m7.js, 74_labs_m7_j1.js, 74_labs_m7_j2.js, 74_labs_m7_j4.js, 74_labs_m7_j5.js, 74_labs_m7_j6.js

- 74_labs_m7_j4.js L50-54 (code comment only): the comment and the branch still refer to 'projector mode' and PLOT.labelScale()>1. Commit 9664cbc removed the projector display. If labelScale() is now always 1, the taller-panel branch is dead code. Nothing changes for the student; left untouched.
- 74_labs_m7_j1.js L106 uses British 'Neighbouring', and the header comments use 'colour'. This is inconsistent spelling in the English source and does not affect the translation.
- 74_labs_m7_j2.js L162: the condition '$2\pi<\omega_c<2\pi$ holds no cutoff' is deliberately an empty interval. It reads as a typo at first sight but is correct. Kept unchanged.
- check.js reports ERRORs for any translated prose that follows a `$${expr}$` interpolation inside a template literal: it pairs the closing `$` with the next `$`. This makes 9 errors across j1, j2 and j6 unavoidable. A masked comparison (C:/Users/lucas/AppData/Local/Temp/claude/317fc1d3ae5a7809/a793c372-7627-49c8-ab59-0bc839a09a53/scratchpad/mathcmp.js) shows the math is identical in all six files. It may be worth teaching check.js to mask ${...} before pairing $.

## c4.js

- Line 1 (end of Example 4.15, Check): the output range 'about 0.615 to 1.417' was not checked numerically. The remaining numbers in the chunk that were checked by hand agree with the source: Examples 4.16, 4.17, 4.19 and 4.20, Exercises 4.1, 4.3, 4.4 and 4.8.
- Lines 141 and 158: the table row label is just 'Parseval', not 'Parseval's relation'. It is kept as 'Parseval' in the translation. This is only stylistic.
- Line 177 (Exercise 4.1 answer): the math uses \operatorname{LCM}/\operatorname{GCD} and then \gcd in lowercase. These are English abbreviations inside math, so they were not changed (in Portuguese they would be MMC/MDC). Reported only so a later decision can be made.
- Not an error in the English source, but a translation limit. The math uses the English acronyms \operatorname{LCM} and \operatorname{GCD} (c4.00 L179-L188, c4.01 Example 4.10). Portuguese readers expect MMC/MDC. Math may not change, so the prose spells out 'mínimo múltiplo comum' / 'máximo divisor comum'. The box heading 'Divide by the GCD' became 'Divida pelo máximo divisor comum'. The owner may want to decide whether these operator names get translated.
- check.js false positive (tooling, not source): the string-concatenated caption '$N='+N+'$ near the jump at $t=1$. The dashed line is at $1.09$.' (c4.01 L105) always reports a math mismatch after translation. The same pattern at c4.01 L210 passes only because its text between the fragments is ', '.
- No mathematical or factual problems found in lines 1-698 of notes/src/c4.js. I spot-checked these numbers and they agree: Example 4.1 (0.447, -1.107, y(0)=0.2), Example 4.4 periods, the staircase area 8/3, Example 4.12 sum 9.7610, Example 4.13 c_1=2/pi^2, the MSE 0.025 for N=3, and Example 4.15 |H| values.

## c5.js

- Line 75 (eqbox 'after'): says H(jω) 'exists when h is absolutely integrable' and then 'For an LTI system that is bounded-input bounded-output stability, so an unstable system has no frequency response to plot'. Absolute integrability is sufficient, not necessary, for a transform to exist (the chapter itself gives impulse-valued transforms for u(t) and cos). The wording is defensible for an ordinary H(jω), but the claim is stronger than the theory. Translated faithfully.
- Line 168 (summary bullet): 'an overshoot of about 0.09' gives the Gibbs overshoot as an absolute number. It is about 9% of the jump, so 0.09 holds only for a unit jump. Translated faithfully.
- Line 51 (Example 5.24): 'Beyond that the overlap shrinks…' uses 'Beyond that' to mean |ω|>2π. The translation keeps 'Além disso', which in Portuguese can also be read as 'moreover'. The context makes the meaning clear, but a reviewer may want 'Além desse intervalo'.
- Spot checks of the numbers came out consistent: 0.1685 and 0.1698 at t=2, |H(j100)|=0.009997, a1=0.2757, the phase -6.785 rad, the 5.6 energy 1.273 J, and the trapezoid and triangle areas. No numerical error found.
- c5.01 line 9 (notes/src/c5.js, warn box 'The value depends on the waveform'): the box says the triangular pulse of duration 2T_1 has the transform T_1 sinc^2(ωT_1/2) 'because that triangle is the convolution of two rectangles of half-width T_1/2'. The convolution of two unit rectangles of half-width T_1/2 is a triangle of peak T_1, and its transform is T_1^2 sinc^2(ωT_1/2). T_1 sinc^2 is the transform of the unit-height triangle, which is (1/T_1) times that convolution. The first-null result (4π) is unaffected, but the wording leaves out the 1/T_1 normalisation. Translated as written.
- c5.00 line 124: the text says 'the fine dashed line marks 1.0895'. In the figure code, a.hline(1.0895,{color:C.coral}) passes no dash option, so whether the line is dashed depends on hline's default. Not checked.
- c5.02 line 158: the caption says 'The dashed lines mark ±ω_c'. The a.vline calls pass no dash option either; whether they are dashed depends on vline's default. Not checked.

## c6.js

- c6.03 line 167 (notes/src/c6.js near line 768): the Chapter 7 carry-over list states Parseval for a discrete-time sequence 'with $R=1\ \Omega$'. The resistor normalisation is odd for a sum over samples. It is kept as written.
- c6.03 line 86 (Repeated pole eqbox, after): 'the minus sign stays because differentiating in $a$ does not change it' does not say which minus sign it means. The next sentence implies the one in $(1-ae^{-j\omega})$. Exercise 6.13's answer instead says the sign is 'inherited from the pair being differentiated'. The two explanations are loosely worded but consistent. Translated faithfully.
- c6.03 line 14: 'Near its centre each copy has height $\frac12L$' is the height at the centre (W(0)=L, times 1/2). 'Near' is slightly loose. Kept.
- c6.03 line 80 cites Example 6.13 (a≠b partial fractions) and line 93/96 cites Example 6.3 (geometric pair). These are cross-references to earlier chunks that I could not check from this chunk.
- Arithmetic spot-checked and correct: h[n] values and recursion check (6.18), |H| = 5.3333 and 1.0667, y[0..3] = 2, 2, 1.375, 0.8125 and the recombination identity (6.19), |Y| extremes 7.1111 and 0.8533, (5/4)^-2 = 0.64, 16/9 = 1.7778, arcsin(1/8) = 0.1253, 8/7, 8/9, Dirichlet minimum −1.2500 for N1 = 2 (checked numerically), lcm(6,8) = 24, Z(e^{jπ}) = 1/4 in Exercise 6.11, and 2000/8000 = 0.25 s. No errors found.
- In c6.02 (Example 6.10, 'Period' row), the math writes \operatorname{lcm}(6,8). That is the English abbreviation; Portuguese uses mmc. The math was left unchanged under the rules, and the prose around it says 'mínimo múltiplo comum'. The owner may want to decide on \operatorname{mmc} for the pt-BR edition.
- The sentence-ending period sits inside the math in three places: c6.01 line 182 ('repeats every $2\\pi.$'), c6.01 line 187 ('...=1.2+0.5j.$') and c6.02 line 143 ('$|\\omega|<W_X+W_Y.$'). Line 66 of c6.02 ('...=2.78.$') follows the same pattern. Minor typography; left as it is.
- Spot checks of the numbers found no errors: Example 6.1 DFT values, the kernel value -1.236 at 0.6π, 1000.0 near π for the wrong denominator in Example 6.12, the 3/8 area check in Example 6.16, and 1/0.36 = 2.78.

## c7.js

- c7.04 line 188, exercise 7.8: 'Where does |H_0(jω)| first reach zero, and what is |H_0| there relative to T at the band edge ω_s/2?' The word 'there' seems to point to the first zero, but the question means the band edge ω_s/2. The translation drops 'there' and asks for the value at the band edge, as the answer does.
- c7.03 line 9, figure code: the constants lo, hi and AA are defined but never used. They do not affect the output and were left unchanged.
- c7.03 line 1 of the .en chunk ends with '\r' and no '\n'. The chunk was cut between the CR and LF of a CRLF pair, so the chunk that follows probably starts with a bare '\n'. Take care when the chunks are joined back together.
- notes/src/c7.js chunk c7.00 line 72 (eqbox after, impulse-train sampling): the source calls the product identity x(t)δ(t−nT)=x(nT)δ(t−nT) the 'sifting property'. The glossary reserves 'propriedade de peneiramento' for the integral form and uses 'propriedade de amostragem' for this product, so the translation says 'propriedade de amostragem'. Every other 'sifting' in these chunks is the integral form and was translated as 'peneiramento'.
- chunk c7.00 line 130 (Key result, spectrum of the sampled signal): the source says 'only the k=0 copy reaches ω=0'. Line 142 says 'The baseband is k=0, not a copy'. This is a minor internal inconsistency in terminology; the translation keeps it as written ('a cópia k=0').
- chunk c7.01 line 157 (zero-order hold): the source estimates the gap as about |x'(t)|T and then expands using x'(nT). The derivative's argument is inconsistent (t vs nT). This is minor and was left as is.

## ca.js

- notes/src/ca.js: section numbers jump from A.5 to A.7. There is no A.6 heading in lines 1-169.
- notes/src/ca.js line 74: the text says 'The two columns differ in three rows because discrete-time coefficients repeat', but the reason given covers only the multiplication row. The other rows it names are explained in other ways (the 1/m from averaging, difference versus derivative). More than three rows also differ in form, for example time scaling vs expansion, periodic convolution (T_0 vs N), and derivative vs difference.
- notes/src/ca.js line 63: the row is labelled 'Time scaling', but the discrete-time cell gives time expansion x_(m)[n]. It may help to name both.
- notes/src/ca.js line 114: 'otherwise the result loses a factor of π' is loose wording. A mismatched sinc convention scales the argument by π; it does not multiply the result by a constant factor.
