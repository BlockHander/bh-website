// The Scientific Revolution and the Enlightenment (World History 6–7, chapter 13; the usual grade 7 units on the
// Scientific Revolution and the Age of Reason, e.g. CA HSS 7.10 and 7.11): every date, place and number the pages,
// plates, readouts and figure use, and the clock of each scene. Pure functions of the clock (seconds); every loop
// closes on its scene's run. Sources (Britannica unless noted): Copernicus, De revolutionibus, 1543; Kepler's
// Astronomia nova, 1609; Galileo's telescope 1609, Sidereus nuncius 1610, his trial 1633; Bacon's Novum organum 1620;
// Descartes's Discourse on Method 1637 ("I think, therefore I am"); Torricelli's barometer 1643;
// Newton's Principia 1687, and the cannon on a mountain he imagined in A Treatise of the System of the World
// (1728); Locke's Two Treatises of Government, 1689 (its title page says 1690), Second Treatise §123: "lives,
// liberties and estates, which I call by the general name, property"; Montesquieu's The Spirit of the Laws 1748;
// Voltaire 1694–1778, Treatise on Tolerance 1763; the first volume of Diderot's Encyclopedia 1751; Rousseau's The Social Contract 1762, opening "Man is born free, and everywhere he is in chains";
// the Declaration of Independence, 4 July 1776 (National Archives transcript); the Constitution signed 17 September
// 1787; the Bill of Rights ratified 1791; the French Declaration of the Rights of Man, August 1789; Madison, The
// Federalist No. 47, 1 February 1788: "The oracle who is always consulted and cited on this subject is the celebrated
// Montesquieu" (Avalon Project, Yale).
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };

// ---------- the map: where the new ideas were written ([lon, lat], the year, who) ----------
export const PLACES = [
  { key: 'frombork', name: "Frombork", lon: 19.68, lat: 54.36, y: 1543, who: "Copérnico: el Sol en el centro" },
  { key: 'prague', name: "Praga", lon: 14.42, lat: 50.09, y: 1609, who: "Kepler: las órbitas son elipses" },
  { key: 'padua', name: "Padua", lon: 11.88, lat: 45.41, y: 1610, who: "Galileo: el telescopio" },
  { key: 'london', name: "Londres", lon: -0.13, lat: 51.51, y: 1620, who: "Bacon; después Newton y Locke" },
  { key: 'leiden', name: "Leiden", lon: 4.49, lat: 52.16, y: 1637, who: "Descartes publica su Discurso" },
  { key: 'bordeaux', name: "Burdeos", lon: -0.58, lat: 44.84, y: 1748, who: "Montesquieu, Del espíritu de las leyes" },
  { key: 'geneva', name: "Ginebra", lon: 6.14, lat: 46.2, y: 1762, who: "Rousseau, nacido aquí; El contrato social" },
  { key: 'paris', name: "París", lon: 2.35, lat: 48.86, y: 1751, who: "La Enciclopedia de Diderot; Voltaire y los salones" },
];
export const EU = { run: 20, from: 1530, to: 1790 };
export const euYear = c => EU.from + (EU.to - EU.from) * clamp01((frac(c / EU.run) - 0.04) / 0.84);
export const placeOn = (p, c) => smooth(p.y - 3, p.y + 3, euYear(c)) * (1 - smooth(0.93, 0.99, frac(c / EU.run)));

// ---------- 13.1 Earth-centered and Sun-centered (sizes, distances and speeds not to scale) ----------
export const COPERNICUS = 1543, KEPLER = 1609, GALILEO = { scope: 1609, moons: 1610, trial: 1633 }, PTOLEMY = 150;
export const SKY = { run: 24 };
// 0: the Earth at the center (the old view); 1: the Sun at the center
export const helio = c => { const u = frac(c / SKY.run); return smooth(0.4, 0.55, u) * (1 - smooth(0.9, 1, u)); };
export const ORBITS = [["Mercurio", 1.3, 6], ["Venus", 2.0, 4], ['Earth', 2.8, 3], ["Marte", 3.7, 2]];
export const orbitAngle = (turns, c, k) => TAU * (turns * c / SKY.run + 0.21 * k);

// ---------- 13.2 Newton's cannon: faster shots fall farther round the Earth, until one never lands ----------
export const NEWTON = { principia: 1687, born: 1643, died: 1727, cannon: 1728 };
export const CANNON = { R: 3, H: 0.5, run: 20, shots: [0.55, 0.75, 0.9, 1.0] };   // launch speed as a share of the speed for an orbit
// a shot's path, integrated once at build time (GM = 1, launched sideways from the mountaintop); stops at the ground
// or after one full turn
export function path(f) {
  const r0 = CANNON.R + CANNON.H, v0 = f / Math.sqrt(r0), dt = 0.01, pts = [];
  let x = 0, y = r0, vx = v0, vy = 0, turned = 0, last = Math.PI / 2;
  for (let i = 0; i < 20000; i++) {
    pts.push([x, y]);
    const r = Math.hypot(x, y); if (r < CANNON.R) break;
    const a = -1 / (r * r * r); vx += a * x * dt; vy += a * y * dt; x += vx * dt; y += vy * dt;
    const ang = Math.atan2(y, x); let d = last - ang; if (d < -Math.PI) d += TAU; turned += d; last = ang;
    if (turned >= TAU) { pts.push([0, r0]); break; }
  }
  return pts;
}
export const shotOf = c => Math.min(CANNON.shots.length - 1, Math.floor(frac(c / CANNON.run) * CANNON.shots.length));
export const shotU = c => { const u = frac(frac(c / CANNON.run) * CANNON.shots.length); return smooth(0.05, 0.85, u); };
export const LAWS = [
  ["primera ley", "algo que se mueve sigue moviéndose en línea recta a menos que una fuerza actúe sobre él"],
  ["segunda ley", "una fuerza cambia la forma en que se mueve algo: cuanto mayor es la fuerza, mayor es el cambio"],
  ["tercera ley", "todo empuje tiene un empuje igual de regreso"],
  ['gravity', "toda masa atrae a toda otra masa: la misma fuerza mantiene a la Luna en órbita y hace caer una manzana"],
];

// ---------- 13.3 the scientific method, a cycle ----------
export const METHOD = ["Hacer una pregunta", "Formular una hipótesis", "Ponerla a prueba con un experimento", "Observar y medir", "Sacar una conclusión y compartirla"];
export const METHOD_SHORT = ['question', 'hypothesis', 'experiment', "observar y<br>medir", 'conclusion'];
export const BACON = 1620, DESCARTES = 1637, TORRICELLI = 1643;
export const CYC = { run: 20 };
export const cycU = c => frac(c / CYC.run);
export const cycStep = c => Math.floor(cycU(c) * METHOD.length) % METHOD.length;

// ---------- 13.4 the thinkers ----------
export const THINKERS = [
  { name: "John Locke", book: "Dos tratados sobre el gobierno civil", y: 1689, idea: "derechos naturales a la vida, la libertad y la propiedad; gobierno con el consentimiento de los gobernados" },
  { name: "Montesquieu", book: "El espíritu de las leyes", y: 1748, idea: "dividir los poderes del gobierno para que nadie los tenga todos" },
  { name: "Voltaire", book: "Tratado sobre la tolerancia", y: 1763, idea: "libertad de expresión y de religión; tolerancia" },
  { name: "Jean-Jacques Rousseau", book: "El contrato social", y: 1762, idea: "el pueblo en conjunto debe hacer las leyes bajo las que vive" },
];
export const VOLTAIRE = [1694, 1778];

// ---------- 13.5 separation of powers: three branches, each checking the others ----------
export const BRANCHES = [['legislative', "hace las leyes", "Congreso"], ['executive', "ejecuta las leyes", "el presidente"], ['judicial', "juzga los casos según las leyes", "los tribunales"]];
export const CHECKS = [
  [1, 0, "el presidente puede vetar una ley que aprueba el Congreso"],
  [0, 1, "el Congreso puede anular un veto y puede someter a juicio político a un presidente"],
  [1, 2, "el presidente nombra a los jueces"],
  [0, 2, "el Senado debe aprobar a los jueces"],
  [2, 0, "los tribunales pueden decidir que una ley viola la Constitución"],
  [2, 1, "los tribunales pueden decidir que los actos del presidente violan la ley"],
];
export const CHK = { run: 18 };
export const chkI = c => Math.floor(frac(c / CHK.run) * CHECKS.length) % CHECKS.length;
export const chkU = c => frac(frac(c / CHK.run) * CHECKS.length);

// ---------- 13.6 ideas into government ----------
export const DOCS = [
  { y: 1689, name: "Declaración de Derechos inglesa (English Bill of Rights)", what: "El Parlamento limita al rey de Inglaterra" },
  { y: 1776, name: "Declaración de Independencia", what: "derechos naturales; gobierno por consentimiento" },
  { y: 1787, name: "Constitución de EE. UU.", what: "tres poderes con pesos y contrapesos" },
  { y: 1789, name: "Declaración de los Derechos del Hombre", what: "Francia: libertad, igualdad ante la ley" },
  { y: 1791, name: "Declaración de Derechos de EE. UU. (Bill of Rights)", what: "libertad de expresión, de religión y de prensa" },
];
export const FED47 = 1788;
export const TL = { run: 20, from: 1530, to: 1800 };
export const tlYear = c => TL.from + (TL.to - TL.from) * clamp01((frac(c / TL.run) - 0.04) / 0.84);
export const EVENTS = [
  [COPERNICUS, "Copérnico: el Sol en el centro"], [GALILEO.moons, "Galileo ve las lunas de Júpiter"], [BACON, "Bacon: aprender mediante la experimentación"],
  [DESCARTES, "Descartes: “Pienso, luego existo”"], [NEWTON.principia, "Los Principia de Newton"], [1689, "Los Dos tratados de Locke"],
  [1748, "Montesquieu, Del espíritu de las leyes"], [1762, "Rousseau, El contrato social"], [1776, "la Declaración de Independencia"],
  [1787, "la Constitución de EE. UU."], [1791, "la Declaración de Derechos (Bill of Rights)"],
];
export const eventAt = y => [...EVENTS].reverse().find(e => e[0] <= y) ?? null;
