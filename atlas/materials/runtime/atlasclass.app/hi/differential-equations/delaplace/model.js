// Laplace transform model: every function, transform and number in the chapter comes from here.
// Pure functions of the clock, no three.js.

// ---------- the clock (as in chapter 1) ----------
export const RUN = 12;
export const frac = (c, p = RUN) => (((c % p) + p) % p) / p;
export const sweep = (c, a, b, p = RUN) => a + (b - a) * (1 - Math.cos(2 * Math.PI * c / p)) / 2;
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const STILL = { def: 3, ivp: 9, step: 8, impulse: 7, conv: 7 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const grow = (c, end) => end * smooth(frac(c) / 0.8);
export const u = (t, c) => t >= c ? 1 : 0;                        // the unit step u_c(t)

// ---------- opener and 5.1 · the definition: L{e^(at)} = 1/(s − a), s > a ----------
export const A1 = 0.5;
export const fDef = t => Math.exp(A1 * t);
export const integrand = s => t => Math.exp(-s * t) * fDef(t);    // e^(−st) f(t) = e^(−(s − a)t)
export const Fdef = s => 1 / (s - A1);
export const defS = c => sweep(c, 0.9, 3);
export const DEF_T = 8;
export const S_EX = 2, F_EX = Fdef(S_EX);                        // at s = 2 the area is 2/3

// ---------- 5.2 · an initial value problem: y″ − y′ − 2y = 0, y(0) = 1, y′(0) = 0 ----------
// (s²Y − s) − (sY − 1) − 2Y = 0 → Y = (s − 1)/(s² − s − 2) = (1/3)/(s − 2) + (2/3)/(s + 1)
export const PF = [[1 / 3, 2], [2 / 3, -1]];                      // [coefficient, pole]
export const Yivp = s => (s - 1) / (s * s - s - 2);
export const yivp = t => PF.reduce((a, [k, p]) => a + k * Math.exp(p * t), 0);
export const IVP_T = 2;

// ---------- 5.3 · a switched forcing: y′ + y = u₁(t) − u₄(t), y(0) = 0 ----------
export const ON = 1, OFF = 4;
const ramp = (t, c) => t >= c ? 1 - Math.exp(-(t - c)) : 0;        // the response to u_c alone
export const ystep = t => ramp(t, ON) - ramp(t, OFF);
export const gstep = t => u(t, ON) - u(t, OFF);
export const STEP_T = 10;

// ---------- 5.4 · an impulse: y″ + 2y′ + 2y = δ(t − π), at rest → y = u_π(t) e^(−(t − π)) sin(t − π) ----------
export const TI = Math.PI;
export const h = t => t > 0 ? Math.exp(-t) * Math.sin(t) : 0;     // the impulse response of s² + 2s + 2
export const yimp = t => h(t - TI);
export const IMP_PEAK_T = TI + Math.PI / 4, IMP_PEAK = yimp(IMP_PEAK_T);   // e^(−π/4)/√2 ≈ 0.322
export const IMP_T = 10;

// ---------- 5.5 · convolution: the same system driven by g = u₁ − u₄, y = (h * g)(t) ----------
export const gconv = gstep;
// the step response of s² + 2s + 2: H(x) = ∫₀ˣ e^(−v) sin v dv = ½(1 − e^(−x)(cos x + sin x)); the convolution with
// g = u₁ − u₄ is then H(t − 1) − H(t − 4)
export const Hstep = x => x > 0 ? 0.5 * (1 - Math.exp(-x) * (Math.cos(x) + Math.sin(x))) : 0;
export const conv = t => Hstep(t - ON) - Hstep(t - OFF);
export const CONV_T = 10;
export const convT = c => sweep(c, 0.5, 9);
// the response's highest point, found by scanning (just after the input switches off, when h(t − 1) = h(t − 4))
export const CONV_MAX = (() => { let b = [0, 0]; for (let i = 0; i <= 10000; i++) { const t = i / 1000, y = conv(t); if (y > b[1]) b = [t, y]; } return b; })();
