// Impact of computing: every number the pages quote and the figure draws. Every innovation, town, data set and person
// here is hypothetical and says so; there are no real statistics in this chapter. Each scene reads one clock (seconds)
// through U(s, key), its place in its own loop; with reduced motion each holds its still (STILL).

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
// up from a to b, back down from c to d: 0 at both ends of the loop, so it closes
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);
export const RUN = { pk: 16, fx: 14, spread: 14, divide: 14, bias: 16, crowd: 12, ip: 12, lic: 14, mon: 13, pii: 16, auth: 16, mal: 16, net: 14 };
export const STILL = { pk: 8.2, fx: 9.8, spread: 11, divide: 11.5, bias: 14, crowd: 9, ip: 9.5, lic: 10, mon: 9, pii: 13.5, auth: 12.3, mal: 8.4, net: 7.5 };
export const U = (s, key) => frac((s.reduced ? STILL[key] : s.c) / RUN[key]);

export const EXAM = { big: 5, weight: '21–26%', mcq: 70 };

// ---------- opener, 5.6: public key and symmetric key encryption ----------
// the message and what an eavesdropper on the wire sees (scrambled: the mathematics of encryption is outside the course)
export const MSG = { plain: "NOS VEMOS AL MEDIODÍA", cipher: 'x7#Qp!v2Lr9k' };
// one loop: the open padlock (the receiver's public key) travels to the sender, snaps shut on the box, the box crosses,
// the receiver's private key opens it. The symmetric lane runs the same clock with one shared key.
export const pkAt = u => ({
  show: gb(u, 0, 0.03, 0.96, 1),
  pub: ss(0.04, 0.18, u),        // the open padlock travels receiver → sender
  shut: ss(0.2, 0.26, u),        // the sender snaps it shut on the box
  send: ss(0.3, 0.62, u),        // the locked box crosses the network
  key: ss(0.62, 0.68, u),        // the private key goes in
  open: ss(0.68, 0.74, u),       // and the shackle springs
  reveal: ss(0.74, 0.78, u),
  cert: ss(0.06, 0.16, u),       // the certificate authority’s seal lands on the public key on its way
});

// ---------- 5.1 a hypothetical navigation app: effects spreading outward ----------
// ring 0 the purpose it was built for, ring 1 changes in how people do tasks, ring 2 effects nobody anticipated.
// good: beneficial, bad: harmful, both: one effect seen both ways (by different people, or by one person)
export const EFFECTS = [
  { ring: 0, ang: 60, kind: 'good', text: "viajes más rápidos" },
  { ring: 1, ang: -20, kind: 'good', text: "las empresas de reparto planean sus rutas" },
  { ring: 1, ang: 160, kind: 'both', text: "la gente deja de aprenderse las calles" },
  { ring: 2, ang: 50, kind: 'both', text: "el tráfico se desvía por calles tranquilas" },
  { ring: 2, ang: 235, kind: 'bad', text: "se rastrea la ubicación de un teléfono" },
  { ring: 2, ang: 270, kind: 'good', text: "los datos de tráfico ayudan a los planificadores urbanos" },
];
export const RINGS = [2.6, 5.0, 7.4];
// the ripple reaches ring r at RIPPLE.t[r] of the loop
export const RIPPLE = { t: [0.1, 0.28, 0.46], w: 0.06 };
export const fxAt = (u, r) => gb(u, RIPPLE.t[r], RIPPLE.t[r] + RIPPLE.w, 0.9, 0.97);

// ---------- 5.1 a program shared rapidly: each user passes it to two more ----------
export const SHARE = { gens: 6, fan: 2, foreseen: 2, t0: 0.05, dt: 0.12 };
export const genSize = k => SHARE.fan ** k;
export const usersThrough = k => (SHARE.fan ** (k + 1) - 1) / (SHARE.fan - 1);   // 1 + 2 + … + 2^k
export const USERS = usersThrough(SHARE.gens - 1);
// beyond the generations the programmer foresaw, every third user puts it to a use nobody intended
export const unintended = (k, j) => k > SHARE.foreseen && j % 3 === 1;
export const UNINTENDED = Array.from({ length: SHARE.gens }, (_, k) => Array.from({ length: genSize(k) }, (_, j) => unintended(k, j))).flat().filter(Boolean).length;
export const genAt = (u, k) => gb(u, SHARE.t0 + SHARE.dt * k, SHARE.t0 + SHARE.dt * k + 0.08, 0.9, 0.97);
// how many have it at u (whole generations so far)
export const sharedAt = u => { let n = 0; for (let k = 0; k < SHARE.gens; k++) if (genAt(u, k) > 0.5) n += genSize(k); return n; };

// ---------- 5.2 the digital divide: three hypothetical places, 8 homes each ----------
export const PLACES = [
  { name: "ciudad", homes: 8, on: 7 },
  { name: "pueblo pequeño", homes: 8, on: 5 },
  { name: "valle rural", homes: 8, on: 2, after: 6 },
];
// a new line is built out to the valley (u .2 → .45), then its homes connect one by one
export const DIV = { build: [0.18, 0.42], join: [0.46, 0.7], drop: [0.9, 0.97] };
export const divideAt = u => {
  const build = gb(u, DIV.build[0], DIV.build[1], DIV.drop[0], DIV.drop[1]), v = PLACES[2];
  const j = ss(DIV.join[0], DIV.join[1], u) * (v.after - v.on) * (1 - ss(DIV.drop[0], DIV.drop[1], u));
  return { build, valleyOn: v.on + Math.floor(j + 1e-6) };
};

// ---------- 5.3 computing bias: a skewed training sample (hypothetical) ----------
// the population has as many of group A as of group B; the training sample does not
export const POP = { a: 10, b: 10 };
export const TRAIN = { a: 8, b: 2 };
export const TRAIN_B = TRAIN.b / (TRAIN.a + TRAIN.b), POP_B = POP.b / (POP.a + POP.b);
// tested on ten new people from each group, the model is right this often (hypothetical outcomes)
export const TEST = { n: 10, a: 9, b: 4 };
export const BIAS = { pick: [0.04, 0.3], learn: [0.32, 0.42], test: [0.46, 0.84], drop: [0.92, 0.98] };
export const biasAt = u => ({
  pick: ss(BIAS.pick[0], BIAS.pick[1], u), learn: ss(BIAS.learn[0], BIAS.learn[1], u),
  test: ss(BIAS.test[0], BIAS.test[1], u), show: 1 - ss(BIAS.drop[0], BIAS.drop[1], u),
});
// which test results are wrong: the last (n − right) of each row
export const testRight = (g, j) => j < TEST[g];

// ---------- 5.4 crowdsourcing: many small contributions add up (a hypothetical bird count) ----------
export const CROWD = { devices: 24, each: 5 };
export const CROWD_TOTAL = CROWD.devices * CROWD.each;
// device d sends its k-th report at u = (k + d / devices) / each, scaled into the first 90% of the loop
export const CROWD_SPAN = 0.88;
export const sentAt = (d, k) => (k + d / CROWD.devices) / CROWD.each * CROWD_SPAN;
export const FLIGHT = 0.05;
export const crowdCount = u => { let n = 0; for (let d = 0; d < CROWD.devices; d++) for (let k = 0; k < CROWD.each; k++) if (u >= sentAt(d, k) + FLIGHT) n++; return n; };

// ---------- 5.5 intellectual property: one work, perfect copies, one passed off ----------
export const COPIES = 4, PLAGIARIZED = 2;
export const copyAt = (u, k) => gb(u, 0.08 + 0.13 * k, 0.18 + 0.13 * k, 0.9, 0.97);
export const stripAt = u => gb(u, 0.66, 0.74, 0.9, 0.97);   // the creator’s name comes off copy 3

// ---------- 5.5 licences: Creative Commons, open source, open access ----------
export const LIC = { builds: 3, readers: 9 };
export const licAt = u => ({
  build: Math.min(LIC.builds, Math.floor(ss(0.05, 0.6, u) * (LIC.builds + 0.999))) * (u < 0.92 ? 1 : 0),
  fork: gb(u, 0.1, 0.3, 0.9, 0.97), edit: gb(u, 0.35, 0.45, 0.9, 0.97),
  read: frac(u * 3),   // readers stream to the open paper three times a loop
});

// ---------- 5.5 a device that monitors continuously: one reading a second ----------
export const MON = { every: 1, shown: 12 };
export const PER_HOUR = 3600 / MON.every, PER_DAY = 24 * PER_HOUR;

// ---------- 5.6 personal data, aggregated: 256 hypothetical people, three pieces of data ----------
export const TOWN = 256;
export const CLUES = [
  { what: 'geolocation', says: "vive en el extremo norte", keep: 4 },
  { what: "perfil de redes sociales", says: "nació el mismo año", keep: 8 },
  { what: "cookies e historial de navegación", says: "visita el sitio de un gimnasio de escalada", keep: 8 },
];
export const LEFT = CLUES.reduce((a, c) => [...a, a[a.length - 1] / c.keep], [TOWN]);   // 256, 64, 8, 1
// person i matches clue c if its digit in base (4, 8, 8) is 0: exactly LEFT[c + 1] match the first c + 1 clues
export const matches = (i, c) => { let q = i; for (let j = 0; j <= c; j++) { if (q % CLUES[j].keep) return false; q = Math.floor(q / CLUES[j].keep); } return true; };
export const PII = { t: [0.1, 0.32, 0.54], fly: 0.08, drop: [0.9, 0.97] };
export const clueAt = (u, c) => gb(u, PII.t[c], PII.t[c] + PII.fly, PII.drop[0], PII.drop[1]);
export const clueCount = u => { let c = 0; for (let j = 0; j < CLUES.length; j++) if (clueAt(u, j) > 0.5) c = j + 1; return c; };

// ---------- 5.6 authentication: three layers, an owner and an attacker who stole the password ----------
export const LAYERS = [
  { cat: 'knowledge', what: "algo que sabes", eg: "una contraseña" },
  { cat: 'possession', what: "algo que tienes", eg: "un código en tu teléfono" },
  { cat: 'inherence', what: "algo que eres", eg: "una huella digital" },
];
// where the owner (first half) and the attacker (second half) are, 0 at the start to LAYERS.length + 1 at the account
export const authAt = u => {
  const own = ss(0.04, 0.42, u) * (LAYERS.length + 1);
  const att = ss(0.5, 0.68, u) * 1.75 - ss(0.76, 0.9, u) * 1.75;   // through layer 1, stopped at layer 2, turned back
  return { own, att, ownOn: u < 0.47, attOn: u >= 0.48 && u < 0.92 };
};
// a password’s possibilities: symbols ^ length
export const PW = [{ what: "PIN de 4 dígitos", sym: 10, len: 4 }, { what: "8 caracteres: letras (mayúsculas y minúsculas) y dígitos", sym: 62, len: 8 }];
export const combos = p => p.sym ** p.len;

// ---------- 5.6 a virus copies itself; a scanner finds the copies; an update closes the flaw ----------
export const PROGS = ['editor', 'game', 'browser', 'music', 'mail'];
export const MAL = { in: [0.05, 0.14], copy: [0.24, 0.33, 0.42], scan: [0.58, 0.8], patch: [0.82, 0.88], drop: [0.94, 0.99] };
// which programs carry a copy at u: the free download (1) first, then each copy in turn; the scanner removes them as it passes
export const infectedAt = u => {
  const sc = ss(MAL.scan[0], MAL.scan[1], u);
  const has = PROGS.map((_, i) => i === 1 ? u >= MAL.in[1] : i > 1 && u >= MAL.copy[i - 2]);
  return has.map((h, i) => h && sc * PROGS.length < i + 0.5);
};

// ---------- 5.6 a rogue access point between a laptop and the network ----------
export const NET = { packets: 3, name: "CafeWiFi" };
// packet k leaves at k/packets of the first 85% of the loop; reaches the rogue point at .35 of its trip, is read and
// changed there, and goes on
export const packetAt = (u, k) => { const t0 = k / NET.packets * 0.85, p = (u - t0) / 0.3; return p > 0 && p < 1 ? p : -1; };
