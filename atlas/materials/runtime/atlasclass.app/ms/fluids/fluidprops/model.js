// Fluid properties model: every number the chapter prints and every motion it draws. Pure functions, SI units,
// no three.js (the question bank and its checks import this too). Property values at 20 °C and 1 atm unless stated,
// from the standard tables (White, Fluid Mechanics, Tables A.1–A.5; Munson, Fundamentals of Fluid Mechanics, Table 1.5–1.6).

// ---------- the clock: each scene loops on its own run (s); u = the fraction of the run gone ----------
export const RUN = { shear: 10, density: 10, couette: 8, temp: 12, rheo: 10, bulk: 10, capillary: 10, vapor: 12 };
export const STILL = { shear: 0.6, density: 0.3, couette: 0.55, temp: 0.4, rheo: 0.7, bulk: 0.5, capillary: 0.8, vapor: 0.62 };
export const frac = x => x - Math.floor(x);
export const phase = (scene, s) => s.reduced ? STILL[scene] : frac(s.c / RUN[scene]);
export const smooth = (a, b, u) => { const x = Math.min(Math.max((u - a) / (b - a), 0), 1); return x * x * (3 - 2 * x); };
export const sweep = u => (1 - Math.cos(2 * Math.PI * u)) / 2;

export const G = 9.81;                 // m/s²
export const RHO_W = 998;              // water at 20 °C, kg/m³
export const RHO_W4 = 1000;            // water at 4 °C: the reference for specific gravity
export const P_ATM = 101325;           // standard atmosphere, Pa

// ---------- what a fluid is: a solid and a fluid layer under the same shear ----------
// The solid takes a fixed shear angle γ = τ/G_s and holds it; the fluid's angle keeps growing at dθ/dt = U/h.
export const SHEAR = { tau: 40, Gs: 400, U: 0.06, h: 0.3 };     // Pa, Pa (a soft gel), m/s, m (figure scale)
export const solidAngle = () => Math.atan(SHEAR.tau / SHEAR.Gs);    // rad: about 5.7°
export const fluidAngle = t => Math.atan(SHEAR.U * t / SHEAR.h);   // the dye line's tilt after t seconds of shearing
export const shearTime = u => SHEAR_T * smooth(0.08, 0.86, u);
export const SHEAR_T = 8;

// ---------- density, specific weight, specific gravity: one liter of each ----------
export const LITER = 1e-3;
export const FLUIDS = [
  { key: 'air', name: 'air', rho: 1.204 },
  { key: 'gasoline', name: 'gasoline', rho: 680 },
  { key: 'oil', name: "Minyak SAE 30", rho: 891 },
  { key: 'water', name: 'water', rho: RHO_W },
  { key: 'glycerin', name: 'glycerin', rho: 1260 },
  { key: 'mercury', name: 'mercury', rho: 13550 },
].map(x => ({ ...x, gamma: x.rho * G, SG: x.rho / RHO_W4, mass: x.rho * LITER }));
export const fluid = k => FLUIDS.find(x => x.key === k);

// ---------- viscosity: oil sheared between a fixed plate and a moving one (Couette flow) ----------
// μ for SAE 30 oil at 20 °C is 0.29 Pa·s (White Table A.4). Linear profile u(y) = U y/h; τ = μ U/h everywhere in the gap.
export const COUETTE = { mu: 0.29, U: 2.0, h: 0.004, A: 0.5 };   // Pa·s, m/s, m (4 mm gap), m² of plate
export const couetteTau = (c = COUETTE) => c.mu * c.U / c.h;       // 145 Pa
export const couetteF = (c = COUETTE) => couetteTau(c) * c.A;      // 72.5 N
export const couetteU = y => COUETTE.U * y / COUETTE.h;            // speed at height y in the gap
export const couettePower = (c = COUETTE) => couetteF(c) * c.U;     // W, dissipated as heat

// ---------- viscosity and temperature ----------
// water: Vogel's equation μ = A·10^(B/(T − C)), A = 2.414e-5 Pa·s, B = 247.8 K, C = 140 K (within ~2% from 0 to 100 °C)
// air: Sutherland's law μ = 1.458e-6 T^1.5 / (T + 110.4)
export const K0 = 273.15;
export const muWater = Tc => 2.414e-5 * 10 ** (247.8 / (Tc + K0 - 140));
export const muAir = Tc => { const T = Tc + K0; return 1.458e-6 * T ** 1.5 / (T + 110.4); };
export const rhoAir = Tc => P_ATM / (287.05 * (Tc + K0));
// kinematic viscosity ν = μ/ρ (water's density changes little: 998 kg/m³ is used across the range)
export const nuWater = Tc => muWater(Tc) / RHO_W;
export const nuAir = Tc => muAir(Tc) / rhoAir(Tc);
export const TEMPS = [0, 20, 40, 60, 80, 100];
export const tempAt = u => 100 * sweep(u);                         // the cursor's temperature, 0 → 100 → 0 °C

// ---------- Newtonian and non-Newtonian fluids: τ against rate of strain ----------
// power law τ = K (du/dy)^n, and a Bingham plastic τ = τ_y + μ_p du/dy. Hypothetical, round-number constants.
export const RHEO = { max: 10, newton: 1, thin: { K: 3, n: 0.5 }, thick: { K: 0.2, n: 1.7 }, bingham: { ty: 4, mu: 0.6 } };
export const tauNewton = r => RHEO.newton * r;
export const tauThin = r => RHEO.thin.K * r ** RHEO.thin.n;
export const tauThick = r => RHEO.thick.K * r ** RHEO.thick.n;
export const tauBingham = r => RHEO.bingham.ty + RHEO.bingham.mu * r;
export const apparent = (tau, r) => tau(r) / r;                    // apparent viscosity: the slope of a line from the origin
export const rateAt = u => RHEO.max * smooth(0.05, 0.9, u);

// ---------- compressibility: the same push on water and on air ----------
// bulk modulus E_v = −dp / (dV/V); water 2.2 GPa at 20 °C (White Table A.3 lists 2.2 × 10⁹ Pa).
export const EV_WATER = 2.2e9;
export const BULK = { dp: 101325, L: 1.0 };                         // a 1 atm push; columns 1 m tall (figure scale)
export const waterStrain = (dp = BULK.dp) => dp / EV_WATER;         // ΔV/V: 4.6 × 10⁻⁵
export const airRatio = (dp = BULK.dp) => P_ATM / (P_ATM + dp);     // isothermal: V₂/V₁ = p₁/p₂
export const pushAt = u => BULK.dp * sweep(u);
// speed of sound: c = √(E_v/ρ) for a liquid, √(kRT) for an ideal gas
export const cWater = () => Math.sqrt(EV_WATER / RHO_W);           // 1485 m/s
export const K_AIR = 1.4, R_AIR = 287.05;
export const cAir = Tc => Math.sqrt(K_AIR * R_AIR * (Tc + K0));    // 343 m/s at 20 °C

// ---------- surface tension and capillary rise ----------
// h = 2σ cos θ / (γ R). Water–air σ = 0.0728 N/m, wets clean glass (θ ≈ 0°); mercury σ = 0.48 N/m, θ ≈ 130°.
export const SIGMA_W = 0.0728, SIGMA_HG = 0.48, THETA_HG = 130;
export const RADII = [0.0005, 0.001, 0.002];                         // tube radii, m (0.5, 1, 2 mm)
export const rise = (R, sigma = SIGMA_W, thetaDeg = 0, gamma = RHO_W * G) => 2 * sigma * Math.cos(thetaDeg * Math.PI / 180) / (gamma * R);
export const RHO_HG = 13550;
export const hgRise = R => rise(R, SIGMA_HG, THETA_HG, RHO_HG * G);
export const riseAt = u => (1 - Math.exp(-6 * smooth(0.04, 0.62, u))) / (1 - Math.exp(-6)) * (1 - smooth(0.86, 0.99, u));   // climbs, holds, drains
// a droplet's pressure jump: Δp = 2σ/R (a 1 mm raindrop)
export const dropDp = (R, sigma = SIGMA_W) => 2 * sigma / R;

// ---------- vapor pressure: Antoine's equation for water, 1–100 °C ----------
// log10(p / mmHg) = 8.07131 − 1730.63 / (233.426 + T); 1 mmHg = 133.322 Pa
export const MMHG = 133.322;
export const pVap = Tc => 10 ** (8.07131 - 1730.63 / (233.426 + Tc)) * MMHG;
export const boilAt = p => 1730.63 / (8.07131 - Math.log10(p / MMHG)) - 233.426;   // the temperature where p_v = p
export const DENVER = 84000;                                       // air pressure at about 1600 m, Pa
export const vapTempAt = u => 5 + 95 * sweep(u);
