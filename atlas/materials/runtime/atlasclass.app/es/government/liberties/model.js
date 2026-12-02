// Civil liberties and civil rights: every date, case and number the pages quote and the figure draws. Each scene
// reads one clock (seconds) and loops on its own run; with reduced motion each holds its own still moment (STILL).
// The cases and dates are real (verified); the district grid of 3.12 is a hypothetical state, and says so.

export const frac = (c, run) => ((c % run) + run) % run / run;
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ramp = (a, b, u) => smooth((u - a) / (b - a));
export const STILL = { bill: 1.3, relig: 5.6, gate: 5, tests: 10.5, press: 8, guns: 12.5, balance: 2.4, incorp: 13.5, accused: 8.8, privacy: 12, brown: 9, chain: 3.6, long: 13.6, districts: 6, seats: 7 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;

// ---------- 3.1 the Bill of Rights: ten amendments, ratified December 15, 1791 ----------
export const RATIFIED = "15 de diciembre de 1791";
export const AMEND = [
  ['I', "Religión, expresión, prensa, reunión, petición", "El Congreso no puede establecer una religión ni prohibir su libre ejercicio, ni limitar la libertad de expresión o de prensa, el derecho de reunión pacífica o el de petición al gobierno."],
  ['II', "Poseer y portar armas", "Un derecho individual a poseer y portar armas (Heller, 2008), que obliga a los estados (McDonald, 2010)."],
  ['III', "Prohibición de alojar soldados", "Ningún soldado puede alojarse en una casa en tiempo de paz sin el consentimiento del dueño. Nunca se incorporó: no ha llegado ningún caso a la Corte Suprema."],
  ['IV', "Registros y confiscaciones", "Prohíbe los registros y las incautaciones irrazonables; las órdenes requieren causa probable. La evidencia obtenida ilegalmente se excluye (Mapp, 1961)."],
  ['V', "Gran jurado, doble enjuiciamiento, autoincriminación, debido proceso, expropiaciones", "Nadie puede ser juzgado dos veces por el mismo delito, obligado a declarar contra sí mismo ni privado de la vida, la libertad o la propiedad sin el debido proceso legal."],
  ['VI', "Juicio público y rápido, jurado y abogado", "En casos penales: un juicio rápido y público ante un jurado imparcial, el derecho a confrontar a los testigos y a la asistencia de un abogado (Gideon, 1963)."],
  ['VII', "Jurado en juicios civiles", "Un juicio con jurado en demandas civiles federales por más de veinte dólares. Nunca se incorporó."],
  ['VIII', "Sin fianzas ni multas excesivas, sin castigos crueles e inusuales", "Se prohíben las fianzas y multas excesivas y los castigos crueles e inusuales. La cláusula de multas obliga a los estados desde Timbs (2019)."],
  ['IX', "Derechos que conserva el pueblo", "Enumerar algunos derechos no niega otros que el pueblo conserva."],
  ['X', "Poderes reservados a los estados o al pueblo", "Los poderes que no se delegan a Estados Unidos, ni se prohíben a los estados, se reservan a los estados o al pueblo."],
];
// one government action every BILL.each seconds, each stopped by the next amendment in turn
export const BILL = { each: 2.4 };
BILL.run = BILL.each * AMEND.length;
export const billAt = c => { const t = frac(c, BILL.run) * AMEND.length, k = Math.floor(t), u = t - k; return { k, push: ramp(0, 0.4, u) * (1 - ramp(0.78, 1, u)), hit: ramp(0.32, 0.42, u) * (1 - ramp(0.72, 0.8, u)) }; };

// ---------- 3.2 religion: the lane between the two clauses ----------
// x: −1 the Establishment wall (government sponsoring religion), +1 the Free Exercise wall (government burdening it).
// A case at ±1 is a government action that crossed the wall and was struck down.
export const RELIG = [
  { name: "Everson v. Board of Education", short: "Everson", year: 1947, x: -0.45, row: 0, act: "Nueva Jersey reembolsa a los padres el pasaje del autobús, incluidos los alumnos de escuelas religiosas", out: "se confirmó: un beneficio general, como la protección policial y de bomberos" },
  { name: "Engel v. Vitale", short: "Engel", year: 1962, x: -1, row: 1, act: "Los Regents de Nueva York redactan una oración para que la reciten cada día en las clases de escuelas públicas", out: "se anuló, 6–1: una oración escrita por el gobierno es un establecimiento de religión" },
  { name: "Lemon v. Kurtzman", short: "Lemon", year: 1971, x: -1, row: 2, act: "los estados pagan parte de los salarios de los maestros de escuelas religiosas", out: "invalidada: vinculación excesiva (la prueba Lemon)" },
  { name: "Wisconsin v. Yoder", short: "Yoder", year: 1972, x: 1, row: 0, act: "Wisconsin exige que los niños amish asistan a la escuela después del octavo grado", out: "invalidada en su aplicación, 7–0 (Douglas disintió en parte): afecta el modo de vida amish" },
  { name: "Employment Division v. Smith", short: "Smith", year: 1990, x: 0.45, row: 1, act: "Oregón niega el seguro de desempleo a dos hombres despedidos por usar peyote con fines religiosos", out: "confirmada, 6–3: una ley neutral que se aplica a todos" },
  { name: "Kennedy v. Bremerton", short: "Kennedy", year: 2022, x: 1, row: 2, act: "un distrito escolar sanciona a un entrenador por orar solo en la mitad de la cancha después de los partidos", out: "invalidada, 6–3: se deja de lado Lemon a favor de la historia y la tradición" },
];
export const REL = { each: 3.5 };
REL.run = REL.each * RELIG.length;
export const relAt = c => { const t = frac(c, REL.run) * RELIG.length, k = Math.floor(t), u = t - k; return { k, go: ramp(0.05, 0.45, u) * (1 - ramp(0.82, 1, u)) }; };

// ---------- 3.3 Tinker: students through the schoolhouse gate ----------
export const TINKER = { year: 1969, vote: '7–2', run: 12, n: 8, bands: [1, 4, 6] };

// ---------- 3.3 from clear and present danger (Schenck, 1919) to imminent lawless action (Brandenburg, 1969) ----------
export const TESTS = { y0: 1919, y1: 1969, run: 14, R: 4, r0: 3.1, r1: 0.95 };
// the year shown at clock c: held at 1919, carried to 1969, held, carried back
export const testYear = c => { const u = frac(c, TESTS.run), w = ramp(0.12, 0.45, u) * (1 - ramp(0.8, 0.98, u)); return TESTS.y0 + (TESTS.y1 - TESTS.y0) * w; };
export const testR = y => TESTS.r0 + (TESTS.r1 - TESTS.r0) * (y - TESTS.y0) / (TESTS.y1 - TESTS.y0);
// four kinds of speech, at a distance from the centre that grows with how far the words are from causing harm now
export const PEGS = [
  { r: 0.45, a: 30, t: "incitar a una multitud a atacar un edificio, ahora" },
  { r: 1.75, a: 200, t: "enseñar que la violencia podría justificarse algún día" },
  { r: 2.35, a: 320, t: "el discurso de un líder del Ku Klux Klan en un mitin (Brandenburg)" },
  { r: 2.8, a: 110, t: "folletos que incitan a resistirse al reclutamiento militar (Schenck)" },
];
export const testName = y => y < (TESTS.y0 + TESTS.y1) / 2 ? "peligro claro e inminente" : "acción ilegal inminente";

// ---------- 3.4 the Pentagon Papers: a prior restraint, lifted ----------
export const PRESS = { run: 16, down: 0.28, up: 0.64, n: 12, vote: '6–3', dates: ["13 de junio de 1971", "15 de junio de 1971", "30 de junio de 1971"] };
export const pressGate = c => { const u = frac(c, PRESS.run); return ramp(PRESS.down, PRESS.down + 0.06, u) * (1 - ramp(PRESS.up, PRESS.up + 0.06, u)); };
export const pressPhase = c => { const u = frac(c, PRESS.run); return u < PRESS.down ? 0 : u < PRESS.up + 0.03 ? 1 : 2; };

// ---------- 3.5 the Second Amendment, case by case ----------
export const GUN = { y0: 2006, y1: 2026, run: 16 };
export const GUNCASES = [
  { name: "D.C. v. Heller", year: 2008, vote: '5–4', tiles: [[0, 0]], what: "un derecho individual a tener una pistola en casa, contra una ley federal (el Distrito de Columbia)" },
  { name: "McDonald v. Chicago", year: 2010, vote: '5–4', tiles: [[1, 0]], what: "el mismo derecho obliga a los estados y a las ciudades, por medio de la Decimocuarta Enmienda" },
  { name: "NYSRPA v. Bruen", year: 2022, vote: '6–3', tiles: [[0, 1], [1, 1]], what: "el derecho incluye portar un arma en público; una ley sobre armas debe ajustarse a la tradición histórica de la nación" },
  { name: "United States v. Rahimi", year: 2024, vote: '8–1', tiles: [], what: "confirmó quitarle las armas a una persona con una orden de restricción por violencia doméstica: el derecho tiene límites que respalda la historia" },
];
export const gunYear = c => { const u = frac(c, GUN.run); return GUN.y0 + (GUN.y1 - GUN.y0) * ramp(0.04, 0.8, u); };
export const gunCase = y => GUNCASES.filter(k => k.year <= y).at(-1);

// ---------- 3.6 the balance: individual liberty against public order and safety ----------
export const BAL = [
  { name: "Schenck v. United States", year: 1919, side: -1, t: "volantes contra el reclutamiento en tiempo de guerra", w: 'order' },
  { name: "Tinker v. Des Moines", year: 1969, side: 1, t: "brazaletes negros en la escuela", w: 'liberty' },
  { name: "New York Times v. United States", year: 1971, side: 1, t: "publicación de los Papeles del Pentágono", w: 'liberty' },
  { name: "Texas v. Johnson", year: 1989, side: 1, t: "quemar una bandera como protesta", w: 'liberty' },
  { name: "Morse v. Frederick", year: 2007, side: -1, t: "una pancarta de «BONG HiTS 4 JESUS» en un evento escolar", w: 'order' },
  { name: "United States v. Rahimi", year: 2024, side: -1, t: "un arma, bajo una orden de restricción por violencia doméstica", w: 'order' },
];
export const BALS = { each: 3.2 };
BALS.run = BALS.each * BAL.length;
export const balAt = c => { const t = frac(c, BALS.run) * BAL.length, k = Math.floor(t), u = t - k; return { k, drop: ramp(0.02, 0.3, u), tilt: BAL[k].side * ramp(0.25, 0.5, u) * (1 - ramp(0.85, 1, u)), fade: 1 - ramp(0.85, 0.97, u) }; };

// ---------- 3.7 selective incorporation: each right made binding on the states by its case ----------
export const FOURTEENTH = 1868;
export const INC = [
  ['V', "justa compensación por expropiaciones", "Chicago, B. & Q. R.R. v. Chicago", 1897],
  ['I', 'speech', "Gitlow v. New York", 1925],
  ['I', 'press', "Near v. Minnesota", 1931],
  ['I', 'assembly', "De Jonge v. Oregon", 1937],
  ['I', "libre ejercicio", "Cantwell v. Connecticut", 1940],
  ['I', 'establishment', "Everson v. Board of Education", 1947],
  ['IV', "regla de exclusión", "Mapp v. Ohio", 1961],
  ['VIII', "castigo cruel e inusual", "Robinson v. California", 1962],
  ['VI', 'counsel', "Gideon v. Wainwright", 1963],
  ['V', 'self-incrimination', "Malloy v. Hogan", 1964],
  ['VI', "jurado en juicios penales", "Duncan v. Louisiana", 1968],
  ['V', "doble enjuiciamiento", "Benton v. Maryland", 1969],
  ['II', "poseer y portar armas", "McDonald v. Chicago", 2010],
  ['VIII', "multas excesivas", "Timbs v. Indiana", 2019],
].map(([am, right, kase, year]) => ({ am, right, kase, year }));
export const NOT_INC = [['III', "alojamiento de soldados", "ningún caso"], ['V', "acusación del gran jurado", "Hurtado, 1884"], ['VII', "jurado civil", "Bombolis, 1916"]].map(([am, right, why]) => ({ am, right, why }));
export const INCR = { y0: 1860, y1: 2030, run: 20 };
export const incYear = c => { const u = frac(c, INCR.run); return INCR.y0 + (2026 - INCR.y0) * ramp(0.03, 0.8, u); };
export const incCount = y => INC.filter(r => r.year <= y).length;
export const incLast = y => INC.filter(r => r.year <= y).at(-1);

// ---------- 3.8 the accused, stage by stage ----------
export const STAGES = [
  { am: 'IV', at: 'search', what: "se excluyen las pruebas obtenidas sin orden judicial ni causa probable", kase: "Mapp v. Ohio, 1961" },
  { am: 'V', at: 'questioning', what: "antes del interrogatorio bajo custodia: el derecho a guardar silencio y a un abogado", kase: "Miranda v. Arizona, 1966" },
  { am: 'VI', at: 'trial', what: "un abogado, pagado por el Estado si el acusado no puede costearlo", kase: "Gideon v. Wainwright, 1963" },
  { am: 'VIII', at: 'sentence', what: "sin penas crueles e inusuales, sin multas excesivas", kase: "Timbs v. Indiana, 2019" },
];
export const ACC = { run: 16 };
// where the accused is along the path (0 → 4 stations) and the stage reached
// how far along the four stations (0 → 4); the last tenth of the run fades back to the start
export const accAt = c => { const u = frac(c, ACC.run); return { s: Math.min(u / 0.88, 1) * 4, fade: ramp(0.9, 0.99, u) }; };
export const accStage = s => Math.min(Math.floor(s), 3);

// ---------- 3.9 privacy ----------
export const PRIV = [
  { name: "Griswold v. Connecticut", year: 1965, t: "un derecho a la privacidad: las parejas casadas pueden usar anticonceptivos" },
  { name: "Roe v. Wade", year: 1973, vote: '7–2', t: "la privacidad, según la cláusula del debido proceso de la Decimocuarta Enmienda, incluye el aborto; un marco de trimestres" },
  { name: "Planned Parenthood v. Casey", year: 1992, t: "se mantiene el núcleo de Roe; los trimestres se sustituyen por el criterio de la carga indebida" },
  { name: "Dobbs v. Jackson Women’s Health Organization", year: 2022, vote: "6–3 (5–4 para revocar)", t: "Roe y Casey revocadas: la Constitución no confiere ningún derecho al aborto; la cuestión vuelve al pueblo y a sus representantes electos" },
];
export const PRV = { y0: 1960, y1: 2030, run: 16 };
export const privYear = c => { const u = frac(c, PRV.run); return PRV.y0 + (2026 - PRV.y0) * ramp(0.03, 0.82, u); };

// ---------- 3.10 Brown: one wall comes down ----------
export const BROWN = { plessy: 1896, year: 1954, vote: '9–0', ii: 1955, run: 16, rows: 4, cols: 3 };
// u: 0–.25 separate; .25–.45 the wall sinks; .45–.8 desks rearranged into one room; then the loop fades back
export const brownAt = c => { const u = frac(c, BROWN.run); return { u, wall: ramp(0.22, 0.42, u), mix: ramp(0.42, 0.78, u), fade: ramp(0.9, 0.99, u), year: u < 0.22 ? BROWN.plessy : BROWN.year }; };

// ---------- 3.10–3.11 movement → law → court ----------
export const CHAIN = [
  { move: "Campaña de Birmingham, 1963", law: "Ley de Derechos Civiles, 1964", court: "confirmada: Heart of Atlanta Motel v. United States, 1964", short: "confirmada, 1964" },
  { move: "Marchas de Selma a Montgomery, 1965", law: "Ley de Derecho al Voto, 1965", court: "confirmada: South Carolina v. Katzenbach, 1966; su fórmula de cobertura fue invalidada: Shelby County v. Holder, 2013", short: "confirmada, 1966; fórmula anulada, 2013" },
  { move: "movimiento de mujeres", law: "Título IX, 1972", court: "se hace cumplir mediante los tribunales y las agencias federales", short: "aplicada en los tribunales" },
];
export const CH = { each: 5 };
CH.run = CH.each * CHAIN.length;
export const chainAt = c => { const t = frac(c, CH.run) * CHAIN.length, k = Math.floor(t), u = t - k; return { k, u, a: ramp(0.05, 0.4, u), b: ramp(0.45, 0.8, u), fade: 1 - ramp(0.88, 0.98, u) }; };

// ---------- 3.12 from emancipation to equal protection ----------
export const LONG = [   // L: the label's level on the board; r: label to the left of its pin, so no pin crosses a label
  { year: 1791, t: "Declaración de Derechos", L: 0 },
  { year: 1863, t: "Proclamación de Emancipación", red: true, L: 1, r: true },
  { year: 1865, t: "Enmienda 13", red: true, L: 2, r: true },
  { year: 1868, t: "Enmienda 14", L: 3 },
  { year: 1870, t: "Enmienda 15", L: 2 },
  { year: 1896, t: "Plessy v. Ferguson", grey: true, L: 0 },
  { year: 1920, t: "Enmienda 19", L: 1 },
  { year: 1954, t: "Brown v. Board", L: 0, r: true },
  { year: 1964, t: "Ley de Derechos Civiles", L: 2, r: true },
  { year: 1965, t: "Ley de Derechos Electorales", L: 3, r: true },
];
export const LNG = { y0: 1780, y1: 1975, run: 16 };
export const longYear = c => { const u = frac(c, LNG.run); return LNG.y0 + (LNG.y1 - LNG.y0) * ramp(0.03, 0.85, u); };

// ---------- 3.12 Shaw v. Reno: a hypothetical state of 12 × 8 precincts, four districts of 24 ----------
export const GRID = { w: 12, h: 8, run: 14 };
const band = x => Math.round(3 + 2.2 * Math.sin((x + 0.5) * 0.62));   // the lower row of the winding band
// the minority group lives along a winding band, with a few precincts elsewhere
export const MINOR = (() => {
  const s = new Set();
  for (let x = 0; x < GRID.w; x++) { const b = band(x); [b, b + 1].forEach((y, j) => { if ((x * 7 + j * 3) % 11 !== 4) s.add(`${x},${y}`); }); }
  [[1, 7], [10, 0], [5, 0], [9, 7]].forEach(([x, y]) => s.add(`${x},${y}`));
  return s;
})();
export const COMPACT = (() => { const s = new Set(); for (let x = 0; x < 3; x++) for (let y = 0; y < GRID.h; y++) s.add(`${x},${y}`); return s; })();
export const SNAKE = (() => { const s = new Set(); for (let x = 0; x < GRID.w; x++) { const b = band(x); s.add(`${x},${b}`); s.add(`${x},${b + 1}`); } return s; })();
const share = d => [...d].filter(k => MINOR.has(k)).length / d.size;
export const SH_COMPACT = share(COMPACT), SH_SNAKE = share(SNAKE), SH_ALL = MINOR.size / (GRID.w * GRID.h);
export const distU = c => { const u = frac(c, GRID.run); return ramp(0.15, 0.45, u) * (1 - ramp(0.7, 0.95, u)); };
export const SHAW = { year: 1993, vote: '5–4', callais: 2026 };

// ---------- 3.13 affirmative action: 100 seats ----------
export const SEATS = { n: 100, reserved: 16, bakke: 1978, grutter: 2003, sffa: 2023, run: 15 };
export const seatsAt = c => { const u = frac(c, SEATS.run); return { u, quota: 1 - ramp(0.25, 0.35, u), plus: ramp(0.3, 0.4, u) * (1 - ramp(0.62, 0.72, u)), year: u < 0.3 ? 1974 : u < 0.67 ? SEATS.bakke : SEATS.sffa, fade: ramp(0.92, 0.995, u) }; };
export const seatEra = y => y < SEATS.bakke ? "una cuota: 16 lugares reservados" : y < SEATS.sffa ? "la raza como un factor entre muchos (Bakke, Grutter)" : "se acabaron las admisiones que consideran la raza (SFFA)";
