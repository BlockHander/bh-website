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
  { key: 'frombork', name: "Frombork", lon: 19.68, lat: 54.36, y: 1543, who: "Copérnico: o Sol no centro" },
  { key: 'prague', name: "Praga", lon: 14.42, lat: 50.09, y: 1609, who: "Kepler: as órbitas são elipses" },
  { key: 'padua', name: "Pádua", lon: 11.88, lat: 45.41, y: 1610, who: "Galileu: o telescópio" },
  { key: 'london', name: "Londres", lon: -0.13, lat: 51.51, y: 1620, who: "Bacon; mais tarde Newton e Locke" },
  { key: 'leiden', name: "Leiden", lon: 4.49, lat: 52.16, y: 1637, who: "Descartes publica seu Discurso" },
  { key: 'bordeaux', name: "Bordéus", lon: -0.58, lat: 44.84, y: 1748, who: "Montesquieu, O espírito das leis" },
  { key: 'geneva', name: "Genebra", lon: 6.14, lat: 46.2, y: 1762, who: "Rousseau, nascido aqui; O Contrato Social" },
  { key: 'paris', name: "Paris", lon: 2.35, lat: 48.86, y: 1751, who: "A Enciclopédia de Diderot; Voltaire e os salões" },
];
export const EU = { run: 20, from: 1530, to: 1790 };
export const euYear = c => EU.from + (EU.to - EU.from) * clamp01((frac(c / EU.run) - 0.04) / 0.84);
export const placeOn = (p, c) => smooth(p.y - 3, p.y + 3, euYear(c)) * (1 - smooth(0.93, 0.99, frac(c / EU.run)));

// ---------- 13.1 Earth-centered and Sun-centered (sizes, distances and speeds not to scale) ----------
export const COPERNICUS = 1543, KEPLER = 1609, GALILEO = { scope: 1609, moons: 1610, trial: 1633 }, PTOLEMY = 150;
export const SKY = { run: 24 };
// 0: the Earth at the center (the old view); 1: the Sun at the center
export const helio = c => { const u = frac(c / SKY.run); return smooth(0.4, 0.55, u) * (1 - smooth(0.9, 1, u)); };
export const ORBITS = [["Mercúrio", 1.3, 6], ["Vênus", 2.0, 4], ['Earth', 2.8, 3], ["Marte", 3.7, 2]];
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
  ["primeira lei", "uma coisa em movimento continua em movimento em linha reta, a menos que uma força atue sobre ela"],
  ["segunda lei", "uma força muda como uma coisa se move: quanto maior a força, maior a mudança"],
  ["terceira lei", "todo empurrão tem um empurrão igual de volta"],
  ['gravity', "toda massa atrai todas as outras massas: a mesma força mantém a Lua em órbita e faz a maçã cair"],
];

// ---------- 13.3 the scientific method, a cycle ----------
export const METHOD = ["Faça uma pergunta", "Formule uma hipótese", "Teste com um experimento", "Observe e meça", "Tire uma conclusão e compartilhe"];
export const METHOD_SHORT = ['question', 'hypothesis', 'experiment', "observe e<br>meça", 'conclusion'];
export const BACON = 1620, DESCARTES = 1637, TORRICELLI = 1643;
export const CYC = { run: 20 };
export const cycU = c => frac(c / CYC.run);
export const cycStep = c => Math.floor(cycU(c) * METHOD.length) % METHOD.length;

// ---------- 13.4 the thinkers ----------
export const THINKERS = [
  { name: "John Locke", book: "Dois Tratados sobre o Governo", y: 1689, idea: "direitos naturais à vida, à liberdade e à propriedade; governo pelo consentimento dos governados" },
  { name: "Montesquieu", book: "O Espírito das Leis", y: 1748, idea: "dividir os poderes do governo para que ninguém os tenha todos" },
  { name: "Voltaire", book: "Tratado sobre a Tolerância", y: 1763, idea: "liberdade de expressão e de religião; tolerância" },
  { name: "Jean-Jacques Rousseau", book: "O Contrato Social", y: 1762, idea: "o povo como um todo deve fazer as leis sob as quais vive" },
];
export const VOLTAIRE = [1694, 1778];

// ---------- 13.5 separation of powers: three branches, each checking the others ----------
export const BRANCHES = [['legislative', "faz as leis", "Congresso"], ['executive', "executa as leis", "o presidente"], ['judicial', "julga casos de acordo com as leis", "os tribunais"]];
export const CHECKS = [
  [1, 0, "o presidente pode vetar uma lei aprovada pelo Congresso"],
  [0, 1, "o Congresso pode derrubar um veto e pode abrir processo de impeachment contra o presidente"],
  [1, 2, "o presidente nomeia os juízes"],
  [0, 2, "o Senado precisa aprovar os juízes"],
  [2, 0, "os tribunais podem decidir que uma lei viola a Constituição"],
  [2, 1, "os tribunais podem decidir que os atos do presidente violam a lei"],
];
export const CHK = { run: 18 };
export const chkI = c => Math.floor(frac(c / CHK.run) * CHECKS.length) % CHECKS.length;
export const chkU = c => frac(frac(c / CHK.run) * CHECKS.length);

// ---------- 13.6 ideas into government ----------
export const DOCS = [
  { y: 1689, name: "Declaração de Direitos inglesa", what: "o Parlamento limita o rei inglês" },
  { y: 1776, name: "Declaração de Independência", what: "direitos naturais; governo por consentimento" },
  { y: 1787, name: "Constituição dos EUA", what: "três poderes com freios e contrapesos" },
  { y: 1789, name: "Declaração dos Direitos do Homem", what: "França: liberdade, igualdade perante a lei" },
  { y: 1791, name: "Declaração de Direitos dos EUA", what: "liberdade de expressão, de religião e de imprensa" },
];
export const FED47 = 1788;
export const TL = { run: 20, from: 1530, to: 1800 };
export const tlYear = c => TL.from + (TL.to - TL.from) * clamp01((frac(c / TL.run) - 0.04) / 0.84);
export const EVENTS = [
  [COPERNICUS, "Copérnico: o Sol no centro"], [GALILEO.moons, "Galileu vê as luas de Júpiter"], [BACON, "Bacon: aprender por experimentos"],
  [DESCARTES, "Descartes: “Penso, logo existo”"], [NEWTON.principia, "os Principia de Newton"], [1689, "Dois Tratados de Locke"],
  [1748, "Montesquieu, O espírito das leis"], [1762, "Rousseau, O Contrato Social"], [1776, "a Declaração de Independência"],
  [1787, "a Constituição dos EUA"], [1791, "a Declaração de Direitos"],
];
export const eventAt = y => [...EVENTS].reverse().find(e => e[0] <= y) ?? null;
