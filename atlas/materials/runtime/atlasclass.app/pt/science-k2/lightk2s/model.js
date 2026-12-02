// Light and sound model (NGSS 1-PS4-1, 1-PS4-2, 1-PS4-3, 1-PS4-4): every number the chapter shows and every pose the
// figure draws comes from here. Pure functions of the clock, no three.js.

// ---------- the clock: every scene loops on one run; everything that moves has a period that divides it ----------
export const RUN = 16;                            // seconds
export const STILL = 3;                           // the moment a reader with reduced motion sees (things shaking, light on)
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export const hold = (u, a, b, c, d) => smooth(a, b, u) * (1 - smooth(c, d, u));
export const TAU = Math.PI * 2;

// ---------- opener: a drum is hit four times a run; grains on its skin jump each time ----------
export const HITS0 = 4;                           // hits per run
export const beat0 = c => frac(U(c) * HITS0);     // 0 → 1 after each hit
export const shake0 = c => Math.exp(-6 * beat0(c)) * (1 - smooth(0.92, 1, beat0(c)));   // how hard the skin shakes, dying away
export const jump0 = c => { const b = beat0(c); return b < 0.4 ? Math.sin(Math.PI * b / 0.4) : 0; };   // a grain's hop, 0..1

// ---------- 4.1 a plucked string shakes, and while it shakes it sounds ----------
export const WIGGLES1 = 48;                       // back-and-forth swings per run, while it rings (divides the run)
export const pluck1 = c => smooth(0.06, 0.1, U(c));
export const ring1 = c => (U(c) < 0.1 ? 0 : Math.exp(-4 * (U(c) - 0.1)) * (1 - smooth(0.62, 0.7, U(c))));   // loudness 0..1
export const swing1 = c => Math.sin(TAU * WIGGLES1 * U(c)) * ring1(c);
export const sounding1 = c => ring1(c) > 0.05;

// ---------- 4.2 in a dark box you see nothing; light on, you see the ball ----------
export const on2 = c => hold(U(c), 0.25, 0.3, 0.8, 0.85);   // the flashlight, 0 off → 1 on

// ---------- 4.3 three sheets in a beam: clear lets light through, cloudy some, opaque none (a shadow) ----------
export const SHEETS3 = [
  { name: "Plástico transparente", kind: 'clear', pass: 1 },
  { name: "Papel manteiga", kind: 'cloudy', pass: 0.5 },
  { name: "Papelão", kind: 'opaque', pass: 0 },
];
export const which3 = c => Math.min(Math.floor(U(c) * 3), 2);   // which sheet is in the beam
export const slide3 = c => { const u = frac(U(c) * 3); return hold(u, 0.05, 0.25, 0.8, 0.98); };   // the sheet slides in, then out
export const passNow3 = c => 1 - slide3(c) * (1 - SHEETS3[which3(c)].pass);

// ---------- 4.4 a mirror turns a beam to hit the target ----------
export const AIM4 = -15;                          // the tilt that sends the beam to the target, degrees from facing the light
export const TURN4 = c => AIM4 * hold(U(c), 0.12, 0.4, 0.85, 0.97);   // the mirror turns from facing the light to the aim and back
export const onTarget4 = c => Math.abs(TURN4(c) - AIM4) < 1.5;

// ---------- 4.5 sending a message far away: a cup-and-string telephone, and a flashlight's blinks ----------
export const BLINKS5 = 3;                         // blinks in the message ("I am here")
export const talk5 = c => hold(U(c), 0.05, 0.1, 0.4, 0.45);      // talking into the cup: the string shakes
export const blink5 = c => { const u = U(c); if (u < 0.5 || u > 0.92) return 0; const k = (u - 0.5) / 0.42 * BLINKS5; return frac(k) < 0.5 ? 1 : 0; };
export const blinksSeen5 = c => { const u = U(c); return u < 0.5 ? 0 : Math.min(BLINKS5, Math.floor((u - 0.5) / 0.42 * BLINKS5) + 1); };
