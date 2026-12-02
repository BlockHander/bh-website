// Civil liberties and civil rights: every date, case and number the pages quote and the figure draws. Each scene
// reads one clock (seconds) and loops on its own run; with reduced motion each holds its own still moment (STILL).
// The cases and dates are real (verified); the district grid of 3.12 is a hypothetical state, and says so.

export const frac = (c, run) => ((c % run) + run) % run / run;
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ramp = (a, b, u) => smooth((u - a) / (b - a));
export const STILL = { bill: 1.3, relig: 5.6, gate: 5, tests: 10.5, press: 8, guns: 12.5, balance: 2.4, incorp: 13.5, accused: 8.8, privacy: 12, brown: 9, chain: 3.6, long: 13.6, districts: 6, seats: 7 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;

// ---------- 3.1 the Bill of Rights: ten amendments, ratified December 15, 1791 ----------
export const RATIFIED = "15 de dezembro de 1791";
export const AMEND = [
  ['I', "Religião, expressão, imprensa, reunião, petição", "O Congresso não pode estabelecer uma religião nem proibir seu livre exercício, nem restringir a liberdade de expressão ou de imprensa, o direito de reunião pacífica ou de petição ao governo."],
  ['II', "Manter e portar armas", "Um direito individual de possuir e portar armas (Heller, 2008), que vincula os estados (McDonald, 2010)."],
  ['III', "Proibição de alojar soldados", "Nenhum soldado pode ser alojado em uma casa em tempo de paz sem o consentimento do proprietário. Nunca foi incorporada: nenhum caso chegou à Suprema Corte."],
  ['IV', "Buscas e apreensões", "Proíbe buscas e apreensões não razoáveis; mandados exigem causa provável. Provas obtidas ilegalmente são excluídas (Mapp, 1961)."],
  ['V', "Grande júri, proibição de duplo julgamento, autoincriminação, devido processo legal, desapropriações", "Ninguém pode ser julgado duas vezes pelo mesmo crime, obrigado a testemunhar contra si mesmo, nem privado da vida, da liberdade ou da propriedade sem o devido processo legal."],
  ['VI', "Julgamento público e rápido, júri, defensor", "Em casos criminais: julgamento rápido e público por um júri imparcial, o direito de confrontar testemunhas e a assistência de um advogado (Gideon, 1963)."],
  ['VII', "Júri em ações cíveis", "Julgamento por júri em ações civis federais que envolvam mais de vinte dólares. Nunca foi incorporada."],
  ['VIII', "Sem fianças ou multas excessivas, sem penas cruéis e incomuns", "Fianças e multas excessivas e penas cruéis e incomuns são proibidas. A cláusula das multas vincula os estados desde Timbs (2019)."],
  ['IX', "Direitos retidos pelo povo", "A enumeração de alguns direitos não nega outros que o povo conserva."],
  ['X', "Poderes reservados aos estados ou ao povo", "Os poderes não delegados aos Estados Unidos, nem proibidos aos estados, são reservados aos estados ou ao povo."],
];
// one government action every BILL.each seconds, each stopped by the next amendment in turn
export const BILL = { each: 2.4 };
BILL.run = BILL.each * AMEND.length;
export const billAt = c => { const t = frac(c, BILL.run) * AMEND.length, k = Math.floor(t), u = t - k; return { k, push: ramp(0, 0.4, u) * (1 - ramp(0.78, 1, u)), hit: ramp(0.32, 0.42, u) * (1 - ramp(0.72, 0.8, u)) }; };

// ---------- 3.2 religion: the lane between the two clauses ----------
// x: −1 the Establishment wall (government sponsoring religion), +1 the Free Exercise wall (government burdening it).
// A case at ±1 is a government action that crossed the wall and was struck down.
export const RELIG = [
  { name: "Everson v. Board of Education", short: "Everson", year: 1947, x: -0.45, row: 0, act: "Nova Jersey reembolsa as passagens de ônibus dos pais, inclusive de alunos de escolas religiosas", out: "mantida: um benefício geral, como a proteção policial e de bombeiros" },
  { name: "Engel v. Vitale", short: "Engel", year: 1962, x: -1, row: 1, act: "Os Regents de Nova York redigem uma oração para ser recitada diariamente nas aulas das escolas públicas", out: "declarada inconstitucional, 6–1: oração escrita pelo governo é um estabelecimento de religião" },
  { name: "Lemon v. Kurtzman", short: "Lemon", year: 1971, x: -1, row: 2, act: "estados pagam parte dos salários de professores de escolas religiosas", out: "declarada inconstitucional: envolvimento excessivo (o teste de Lemon)" },
  { name: "Wisconsin v. Yoder", short: "Yoder", year: 1972, x: 1, row: 0, act: "Wisconsin exige que crianças amish frequentem a escola após a oitava série", out: "declarada inconstitucional como aplicada, 7–0 (Douglas divergindo em parte): ela sobrecarrega o modo de vida amish" },
  { name: "Employment Division v. Smith", short: "Smith", year: 1990, x: 0.45, row: 1, act: "O Oregon nega seguro-desemprego a dois homens demitidos por usar peiote em ritual religioso", out: "mantida, 6–3: uma lei neutra que se aplica a todos" },
  { name: "Kennedy v. Bremerton", short: "Kennedy", year: 2022, x: 1, row: 2, act: "um distrito escolar pune um treinador por rezar sozinho no meio do campo após os jogos", out: "declarada inconstitucional, 6–3: Lemon deixado de lado em favor da história e da tradição" },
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
  { r: 0.45, a: 30, t: "incitar uma multidão a atacar um prédio, agora" },
  { r: 1.75, a: 200, t: "ensinar que a violência poderá ser justificada um dia" },
  { r: 2.35, a: 320, t: "o discurso de um líder da Klan em um comício (Brandenburg)" },
  { r: 2.8, a: 110, t: "panfletos incentivando a resistência ao alistamento militar (Schenck)" },
];
export const testName = y => y < (TESTS.y0 + TESTS.y1) / 2 ? "perigo claro e iminente" : "ação ilegal iminente";

// ---------- 3.4 the Pentagon Papers: a prior restraint, lifted ----------
export const PRESS = { run: 16, down: 0.28, up: 0.64, n: 12, vote: '6–3', dates: ["13 de junho de 1971", "15 de junho de 1971", "30 de junho de 1971"] };
export const pressGate = c => { const u = frac(c, PRESS.run); return ramp(PRESS.down, PRESS.down + 0.06, u) * (1 - ramp(PRESS.up, PRESS.up + 0.06, u)); };
export const pressPhase = c => { const u = frac(c, PRESS.run); return u < PRESS.down ? 0 : u < PRESS.up + 0.03 ? 1 : 2; };

// ---------- 3.5 the Second Amendment, case by case ----------
export const GUN = { y0: 2006, y1: 2026, run: 16 };
export const GUNCASES = [
  { name: "D.C. v. Heller", year: 2008, vote: '5–4', tiles: [[0, 0]], what: "um direito individual de manter uma arma de mão em casa, contra a lei federal (o Distrito de Columbia)" },
  { name: "McDonald v. Chicago", year: 2010, vote: '5–4', tiles: [[1, 0]], what: "o mesmo direito vincula estados e cidades, por meio da Décima Quarta Emenda" },
  { name: "NYSRPA v. Bruen", year: 2022, vote: '6–3', tiles: [[0, 1], [1, 1]], what: "o direito se estende a portar uma arma em público; uma lei sobre armas deve se ajustar à tradição histórica da nação" },
  { name: "United States v. Rahimi", year: 2024, vote: '8–1', tiles: [], what: "manteve o desarmamento de uma pessoa sob ordem de proteção por violência doméstica: o direito tem limites que a história sustenta" },
];
export const gunYear = c => { const u = frac(c, GUN.run); return GUN.y0 + (GUN.y1 - GUN.y0) * ramp(0.04, 0.8, u); };
export const gunCase = y => GUNCASES.filter(k => k.year <= y).at(-1);

// ---------- 3.6 the balance: individual liberty against public order and safety ----------
export const BAL = [
  { name: "Schenck v. United States", year: 1919, side: -1, t: "panfletos contra o recrutamento em tempo de guerra", w: 'order' },
  { name: "Tinker v. Des Moines", year: 1969, side: 1, t: "braçadeiras pretas na escola", w: 'liberty' },
  { name: "New York Times v. United States", year: 1971, side: 1, t: "publicação dos Documentos do Pentágono", w: 'liberty' },
  { name: "Texas v. Johnson", year: 1989, side: 1, t: "queimar uma bandeira em protesto", w: 'liberty' },
  { name: "Morse v. Frederick", year: 2007, side: -1, t: "uma faixa “BONG HiTS 4 JESUS” em um evento escolar", w: 'order' },
  { name: "United States v. Rahimi", year: 2024, side: -1, t: "uma arma, sob ordem de proteção por violência doméstica", w: 'order' },
];
export const BALS = { each: 3.2 };
BALS.run = BALS.each * BAL.length;
export const balAt = c => { const t = frac(c, BALS.run) * BAL.length, k = Math.floor(t), u = t - k; return { k, drop: ramp(0.02, 0.3, u), tilt: BAL[k].side * ramp(0.25, 0.5, u) * (1 - ramp(0.85, 1, u)), fade: 1 - ramp(0.85, 0.97, u) }; };

// ---------- 3.7 selective incorporation: each right made binding on the states by its case ----------
export const FOURTEENTH = 1868;
export const INC = [
  ['V', "justa indenização por desapropriações", "Chicago, B. & Q. R.R. v. Chicago", 1897],
  ['I', 'speech', "Gitlow v. New York", 1925],
  ['I', 'press', "Near v. Minnesota", 1931],
  ['I', 'assembly', "De Jonge v. Oregon", 1937],
  ['I', "livre exercício", "Cantwell v. Connecticut", 1940],
  ['I', 'establishment', "Everson v. Board of Education", 1947],
  ['IV', "regra de exclusão", "Mapp v. Ohio", 1961],
  ['VIII', "punição cruel e incomum", "Robinson v. California", 1962],
  ['VI', 'counsel', "Gideon v. Wainwright", 1963],
  ['V', 'self-incrimination', "Malloy v. Hogan", 1964],
  ['VI', "júri em julgamentos criminais", "Duncan v. Louisiana", 1968],
  ['V', "proibição de duplo julgamento", "Benton v. Maryland", 1969],
  ['II', "manter e portar armas", "McDonald v. Chicago", 2010],
  ['VIII', "multas excessivas", "Timbs v. Indiana", 2019],
].map(([am, right, kase, year]) => ({ am, right, kase, year }));
export const NOT_INC = [['III', "alojamento de soldados", "nenhum caso"], ['V', "acusação por grande júri", "Hurtado, 1884"], ['VII', "júri civil", "Bombolis, 1916"]].map(([am, right, why]) => ({ am, right, why }));
export const INCR = { y0: 1860, y1: 2030, run: 20 };
export const incYear = c => { const u = frac(c, INCR.run); return INCR.y0 + (2026 - INCR.y0) * ramp(0.03, 0.8, u); };
export const incCount = y => INC.filter(r => r.year <= y).length;
export const incLast = y => INC.filter(r => r.year <= y).at(-1);

// ---------- 3.8 the accused, stage by stage ----------
export const STAGES = [
  { am: 'IV', at: 'search', what: "provas apreendidas sem mandado ou causa provável são excluídas", kase: "Mapp v. Ohio, 1961" },
  { am: 'V', at: 'questioning', what: "antes do interrogatório sob custódia: o direito de permanecer em silêncio e de ter um advogado", kase: "Miranda v. Arizona, 1966" },
  { am: 'VI', at: 'trial', what: "um advogado, pago pelo estado se o acusado não puder pagar", kase: "Gideon v. Wainwright, 1963" },
  { am: 'VIII', at: 'sentence', what: "sem penas cruéis e incomuns, sem multas excessivas", kase: "Timbs v. Indiana, 2019" },
];
export const ACC = { run: 16 };
// where the accused is along the path (0 → 4 stations) and the stage reached
// how far along the four stations (0 → 4); the last tenth of the run fades back to the start
export const accAt = c => { const u = frac(c, ACC.run); return { s: Math.min(u / 0.88, 1) * 4, fade: ramp(0.9, 0.99, u) }; };
export const accStage = s => Math.min(Math.floor(s), 3);

// ---------- 3.9 privacy ----------
export const PRIV = [
  { name: "Griswold v. Connecticut", year: 1965, t: "um direito à privacidade: casais casados podem usar contraceptivos" },
  { name: "Roe v. Wade", year: 1973, vote: '7–2', t: "a privacidade, sob a Cláusula do Devido Processo da Décima Quarta Emenda, abrange o aborto; um sistema de trimestres" },
  { name: "Planned Parenthood v. Casey", year: 1992, t: "o núcleo de Roe mantido; trimestres substituídos pelo critério do ônus indevido" },
  { name: "Dobbs v. Jackson Women’s Health Organization", year: 2022, vote: "6–3 (5–4 para anular)", t: "Roe e Casey revogados: a Constituição não confere direito ao aborto; a questão volta ao povo e a seus representantes eleitos" },
];
export const PRV = { y0: 1960, y1: 2030, run: 16 };
export const privYear = c => { const u = frac(c, PRV.run); return PRV.y0 + (2026 - PRV.y0) * ramp(0.03, 0.82, u); };

// ---------- 3.10 Brown: one wall comes down ----------
export const BROWN = { plessy: 1896, year: 1954, vote: '9–0', ii: 1955, run: 16, rows: 4, cols: 3 };
// u: 0–.25 separate; .25–.45 the wall sinks; .45–.8 desks rearranged into one room; then the loop fades back
export const brownAt = c => { const u = frac(c, BROWN.run); return { u, wall: ramp(0.22, 0.42, u), mix: ramp(0.42, 0.78, u), fade: ramp(0.9, 0.99, u), year: u < 0.22 ? BROWN.plessy : BROWN.year }; };

// ---------- 3.10–3.11 movement → law → court ----------
export const CHAIN = [
  { move: "Campanha de Birmingham, 1963", law: "Lei dos Direitos Civis, 1964", court: "mantida: Heart of Atlanta Motel v. United States, 1964", short: "mantida, 1964" },
  { move: "Marchas de Selma a Montgomery, 1965", law: "Lei do Direito de Voto, 1965", court: "mantida: South Carolina v. Katzenbach, 1966; sua fórmula de abrangência foi derrubada: Shelby County v. Holder, 2013", short: "mantida, 1966; fórmula derrubada, 2013" },
  { move: "movimento de mulheres", law: "Título IX, 1972", court: "aplicada por meio dos tribunais e de agências federais", short: "aplicada nos tribunais" },
];
export const CH = { each: 5 };
CH.run = CH.each * CHAIN.length;
export const chainAt = c => { const t = frac(c, CH.run) * CHAIN.length, k = Math.floor(t), u = t - k; return { k, u, a: ramp(0.05, 0.4, u), b: ramp(0.45, 0.8, u), fade: 1 - ramp(0.88, 0.98, u) }; };

// ---------- 3.12 from emancipation to equal protection ----------
export const LONG = [   // L: the label's level on the board; r: label to the left of its pin, so no pin crosses a label
  { year: 1791, t: "Declaração de Direitos", L: 0 },
  { year: 1863, t: "Proclamação de Emancipação", red: true, L: 1, r: true },
  { year: 1865, t: "13ª Emenda", red: true, L: 2, r: true },
  { year: 1868, t: "14ª Emenda", L: 3 },
  { year: 1870, t: "15ª Emenda", L: 2 },
  { year: 1896, t: "Plessy v. Ferguson", grey: true, L: 0 },
  { year: 1920, t: "19ª Emenda", L: 1 },
  { year: 1954, t: "Brown v. Board", L: 0, r: true },
  { year: 1964, t: "Lei dos Direitos Civis", L: 2, r: true },
  { year: 1965, t: "Lei dos Direitos de Voto", L: 3, r: true },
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
export const seatEra = y => y < SEATS.bakke ? "uma cota: 16 vagas reservadas" : y < SEATS.sffa ? "a raça como um fator entre vários (Bakke, Grutter)" : "fim da admissão que considera a raça (SFFA)";
