// The Constitution and our government: every date, number and rule the pages, figure, readouts and plates use. Pure
// functions of the clock. C3 indicators taught (not shown to students): D2.Civ.1.3-5 (the roles of officials at each
// level), D2.Civ.3.3-5 (the origins of the Constitution), D2.Civ.4.3-5 (how the government is organized), D2.Civ.5.3-5
// (levels of government), D2.Civ.8–10.3-5 (rights and civic virtues). Sources: National Archives (the Constitution and
// the Bill of Rights, their text and dates; the Preamble quoted from its transcription; 39 signers, September 17,
// 1787; the ratification dates); Senate and House historians (100 senators, 435 representatives); the Supreme Court
// (9 justices); the 22nd Amendment (two terms) and the 26th (voting at 18, 1971).
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, u) => { const v = clamp01((u - a) / (b - a)); return v * v * (3 - 2 * v); };

export const RUN = 20;
export const STILL = 9;
export const U = c => frac(c / RUN);

// ---------- 6.1 from the Articles to the Constitution ----------
export const ARTICLES = { written: 1777, inForce: 1781 };
export const CONVENTION = { year: 1787, place: "Filadelfia", delegates: 55, signed: "17 de septiembre de 1787", signers: 39 };
export const PREAMBLE = "We the People of the United States, in Order to form a more perfect Union, establish Justice, insure domestic Tranquility, provide for the common defence, promote the general Welfare, and secure the Blessings of Liberty to ourselves and our Posterity, do ordain and establish this Constitution for the United States of America.";
export const NEEDED = 9;   // of 13 states, to put it in force
// the states in the order they ratified, with the date
export const RATIFY = [
  ['DE', "Delaware", "7 dic 1787"], ['PA', "Pensilvania", "12 dic 1787"], ['NJ', "Nueva Jersey", "18 dic 1787"], ['GA', "Georgia", "2 ene 1788"],
  ['CT', "Connecticut", "9 ene 1788"], ['MA', "Massachusetts", "6 feb 1788"], ['MD', "Maryland", "28 abr 1788"], ['SC', "Carolina del Sur", "23 de mayo de 1788"],
  ['NH', "Nuevo Hampshire", "21 jun 1788"], ['VA', "Virginia", "25 jun 1788"], ['NY', "Nueva York", "26 jul 1788"], ['NC', "Carolina del Norte", "21 nov 1789"],
  ['RI', "Rhode Island", "29 de mayo de 1790"],
];
// how many have ratified at time c (out, hold, back)
export const ratified = c => { const u = U(c), w = u < 0.5 ? smooth(0.04, 0.42, u) : 1 - smooth(0.62, 0.96, u); return Math.floor(w * RATIFY.length + 1e-6); };
export const orderOf = st => RATIFY.findIndex(r => r[0] === (st === 'ME' ? 'MA' : st === 'VT' ? '' : st));

// ---------- 6.2 the three branches ----------
export const BRANCHES = [
  { key: 'leg', name: "Legislativo", who: "Congreso", job: "hace las leyes", parts: "el Senado (100: 2 por cada estado) y la Cámara de Representantes (435, más para los estados con más habitantes)" },
  { key: 'exe', name: "Ejecutivo", who: "el Presidente", job: "ejecuta las leyes", parts: "el Presidente, el Vicepresidente y los departamentos; el periodo es de 4 años, como máximo dos periodos" },
  { key: 'jud', name: "Judicial", who: "la Corte Suprema y otros tribunales federales", job: "decide qué significan las leyes", parts: "9 jueces en la Corte Suprema, que sirven de por vida" },
];
export const SENATE = 100, HOUSE = 435, JUSTICES = 9, TERM = 4;
export const branchAt = c => Math.floor(U(c) * BRANCHES.length);

// ---------- 6.3 checks and balances: [from, to, the check] ----------
export const CHECKS = [
  ['exe', 'leg', "El Presidente puede vetar un proyecto de ley que aprobó el Congreso.", 'veto'],
  ['leg', 'exe', "El Congreso puede anular un veto con el voto de dos tercios de cada cámara.", 'override'],
  ['exe', 'jud', "El Presidente elige a los jueces federales.", "elegir jueces"],
  ['leg', 'jud', "El Senado debe aprobar a los jueces.", "aprobar jueces"],
  ['jud', 'leg', "Los tribunales pueden anular una ley que viola la Constitución.", "anular una ley"],
];
export const checkAt = c => Math.floor(U(c) * CHECKS.length);
export const flight = c => { const p = U(c) * CHECKS.length; return smooth(0.1, 0.75, p - Math.floor(p)); };

// ---------- 6.4 three levels ----------
export const LEVELS = [
  { key: 'federal', name: "Federal (nacional)", leader: "el Presidente", laws: "Congreso", does: "imprime dinero, dirige las fuerzas armadas y los parques nacionales, hace tratados" },
  { key: 'state', name: "Estatal", leader: "el gobernador", laws: "la legislatura estatal", does: "da licencias de conducir, construye las carreteras estatales, fija las reglas de las escuelas" },
  { key: 'local', name: "Local (ciudad, pueblo o condado)", leader: "un alcalde o un líder del condado", laws: "un concejo municipal o una junta del condado", does: "dirige la policía y los bomberos, las bibliotecas, los parques y la recolección de basura" },
];
export const levelAt = c => Math.floor(U(c) * LEVELS.length);

// ---------- 6.5 the Bill of Rights, 1791 ----------
export const BILL = { ratified: 1791, amendments: 10, total: 27, votingAge: 18, votingYear: 1971 };
export const RIGHTS = [
  "libertad de religión, de expresión y de prensa, de reunirse pacíficamente y de pedir al gobierno que corrija los agravios",
  "el derecho a tener y portar armas",
  "no se alojan soldados en las casas de las personas en tiempo de paz sin su consentimiento",
  "no hay registros ni confiscaciones sin una razón válida",
  "trato justo para una persona acusada de un delito; nadie tiene que declarar contra sí mismo",
  "un juicio rápido y público con jurado y abogado",
  "un juicio con jurado en muchos otros tipos de casos",
  "no hay castigos crueles e inusuales",
  "las personas tienen otros derechos además de los que se enumeran",
  "los poderes que no se le dan al gobierno nacional pertenecen a los estados o al pueblo",
];
export const FREEDOMS = ['religion', 'speech', 'press', 'assembly', 'petition'];
export const rightAt = c => Math.floor(U(c) * RIGHTS.length);
export const ord = n => n + (n % 10 === 1 && n !== 11 ? 'st' : n % 10 === 2 && n !== 12 ? 'nd' : n % 10 === 3 && n !== 13 ? 'rd' : 'th');
