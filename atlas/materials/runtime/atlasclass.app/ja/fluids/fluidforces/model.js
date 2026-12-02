// Forces on surfaces, buoyancy and rigid-body motion model: every number the chapter prints and every motion it
// draws. Pure functions, SI units, no three.js. Water at 20 °C; gauge pressures (the atmosphere pushes on both sides).

export const RUN = { prism: 10, plane: 10, cop: 12, curved: 10, buoy: 14, stability: 8, accel: 10, spin: 12 };
export const STILL = { prism: 0.5, plane: 0.25, cop: 0.2, curved: 0.7, buoy: 0.5, stability: 0.25, accel: 0.5, spin: 0.5 };
export const frac = x => x - Math.floor(x);
export const phase = (scene, s) => s.reduced ? STILL[scene] : frac(s.c / RUN[scene]);
export const smooth = (a, b, u) => { const x = Math.min(Math.max((u - a) / (b - a), 0), 1); return x * x * (3 - 2 * x); };
export const sweep = u => (1 - Math.cos(2 * Math.PI * u)) / 2;
const clamp = (x, a, b) => Math.min(Math.max(x, a), b);

export const G = 9.81, RHO_W = 998, GAMMA = RHO_W * G;     // 9790 N/m³

// ---------- the opener: a vertical wall holding water, its pressure prism ----------
export const WALL = { H: 3, b: 2 };                          // full depth, m; width, m
export const wallLevel = u => WALL.H * (0.35 + 0.65 * sweep(u));   // the water rises and falls
export const wallF = (h = WALL.H, b = WALL.b) => GAMMA * h * h * b / 2;   // the prism's volume: ½(γh)(h)b
export const wallYR = h => 2 * h / 3;                        // depth of the center of pressure

// ---------- 3.1 an inclined rectangular gate: F_R = γ h_c A ----------
// the wall slopes at θ from the horizontal; y is measured down the slope from the free surface
export const GATE = { theta: 60, y1: 2, L: 1.5, b: 1 };      // top edge 2 m down the slope; 1.5 m long, 1 m wide
export const gateA = (g = GATE) => g.L * g.b;
export const gateYc = (g = GATE) => g.y1 + g.L / 2;
export const gateHc = (g = GATE) => gateYc(g) * Math.sin(g.theta * Math.PI / 180);
export const gateF = (g = GATE) => GAMMA * gateHc(g) * gateA(g);
export const gateIxc = (g = GATE) => g.b * g.L ** 3 / 12;
export const gateYR = (g = GATE) => gateYc(g) + gateIxc(g) / (gateYc(g) * gateA(g));
export const gateLift = u => 0.35 * Math.sin(2 * Math.PI * u); // the surface moves up and down by this, m (along the slope: /sin θ)
export const gateAt = u => ({ ...GATE, y1: GATE.y1 + gateLift(u) / Math.sin(GATE.theta * Math.PI / 180) });

// ---------- 3.2 center of pressure: a vertical gate lowered into deeper water ----------
export const COP = { h: 1.2, b: 1 };                         // gate height and width
export const copTop = u => 3 * sweep(u);                     // depth of its top edge: 0 to 3 m
export const copYc = d => d + COP.h / 2;
export const copYR = d => copYc(d) + (COP.b * COP.h ** 3 / 12) / (copYc(d) * COP.b * COP.h);
export const copF = d => GAMMA * copYc(d) * COP.b * COP.h;

// ---------- 3.3 a curved gate: a quarter-circle of radius R holding water above it ----------
export const ARC = { R: 2, b: 1 };
export const arcFH = (a = ARC) => GAMMA * (a.R / 2) * a.R * a.b;              // on the vertical projection
export const arcFV = (a = ARC) => GAMMA * (Math.PI * a.R * a.R / 4) * a.b;      // the weight of water above the gate
export const arcF = (a = ARC) => Math.hypot(arcFH(a), arcFV(a));
export const arcAngle = (a = ARC) => Math.atan2(arcFV(a), arcFH(a));         // below horizontal
export const arcReveal = u => smooth(0.05, 0.6, u) * (1 - smooth(0.92, 1, u));

// ---------- 3.4 buoyancy: a concrete ball lowered into a tank on a cable ----------
export const BALL = { r: 0.25, rho: 2400 };
export const ballV = () => 4 / 3 * Math.PI * BALL.r ** 3;
export const ballW = () => BALL.rho * ballV() * G;
// a sphere sunk a depth s (bottom below the surface), 0 ≤ s ≤ 2r: the cap's volume and the depth of its centroid
export const capV = s => { s = clamp(s, 0, 2 * BALL.r); return Math.PI * s * s * (3 * BALL.r - s) / 3; };
export const buoyF = s => GAMMA * capV(s);
export const tension = s => ballW() - buoyF(s);
export const sunk = u => 2.6 * BALL.r * sweep(u) - 0.2 * BALL.r;   // from 5 cm above the water to 15 cm past fully under

// ---------- 3.5 stability: a floating box, rolling ----------
// a uniform box 2 m wide, 1 m tall, half the density of water: it floats half under. Per meter of length.
export const BARGE = { B: 2, H: 1, sg: 0.5 };
export const draft = () => BARGE.H * BARGE.sg;
export const KB = () => draft() / 2;                          // center of buoyancy above the keel
export const KG = () => BARGE.H / 2;                          // center of gravity above the keel
export const BM = () => BARGE.B ** 2 / (12 * draft());        // I / V = (B³/12)/(B d)
export const GM = () => KB() + BM() - KG();
export const rollDeg = u => 10 * Math.sin(2 * Math.PI * u);
// where B moves when the box heels θ (a wall-sided body: exact while neither the deck nor the keel corner leaves the water)
export const bShift = th => ({ y: BM() * Math.tan(th), z: KB() + BM() * Math.tan(th) ** 2 / 2 });
export const rightingArm = th => GM() * Math.sin(th) + BM() * Math.tan(th) ** 2 * Math.sin(th) / 2;   // GZ, wall-sided formula

// ---------- 3.6 rigid-body motion: a tank accelerating ----------
export const CART = { w: 1.2, h0: 0.5, a: 4 };               // tank length, still depth, peak acceleration m/s²
export const accelAt = u => CART.a * sweep(u);
export const slope = a => a / G;                              // tan θ of the free surface
export const surfDeg = a => Math.atan(slope(a)) * 180 / Math.PI;
export const rearRise = a => slope(a) * CART.w / 2;           // how far the water climbs at the back

// ---------- 3.7 rigid-body rotation: a spinning can ----------
export const SPIN = { R: 0.4, h0: 0.5, w: 6 };               // radius, still depth, peak ω (rad/s)
export const omegaAt = u => SPIN.w * Math.sqrt(sweep(u));
export const paraRise = (w, R = SPIN.R) => w * w * R * R / (2 * G);   // wall height above the center
// the volume under a paraboloid is half its cylinder, so the center drops half the rise and the wall gains half
export const surfaceAt = (r, w) => SPIN.h0 - paraRise(w) / 2 + w * w * r * r / (2 * G);
export const rpm = w => w * 60 / (2 * Math.PI);
// the cap's centroid, below the sphere's center: z̄ = 3(2r − s)² / (4(3r − s))
export const capC = s => { s = clamp(s, 1e-9, 2 * BALL.r); return 3 * (2 * BALL.r - s) ** 2 / (4 * (3 * BALL.r - s)); };
