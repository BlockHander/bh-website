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
export const CONVENTION = { year: 1787, place: "Filadélfia", delegates: 55, signed: "17 de setembro de 1787", signers: 39 };
export const PREAMBLE = "We the People of the United States, in Order to form a more perfect Union, establish Justice, insure domestic Tranquility, provide for the common defence, promote the general Welfare, and secure the Blessings of Liberty to ourselves and our Posterity, do ordain and establish this Constitution for the United States of America.";
export const NEEDED = 9;   // of 13 states, to put it in force
// the states in the order they ratified, with the date
export const RATIFY = [
  ['DE', "Delaware", "7 dez 1787"], ['PA', "Pensilvânia", "12 dez 1787"], ['NJ', "Nova Jersey", "18 dez 1787"], ['GA', "Geórgia", "2 jan 1788"],
  ['CT', "Connecticut", "9 jan 1788"], ['MA', "Massachusetts", "6 fev 1788"], ['MD', "Maryland", "28 abr 1788"], ['SC', "Carolina do Sul", "23 de maio de 1788"],
  ['NH', "New Hampshire", "21 jun 1788"], ['VA', "Virgínia", "25 jun 1788"], ['NY', "Nova York", "26 jul 1788"], ['NC', "Carolina do Norte", "21 nov 1789"],
  ['RI', "Rhode Island", "29 de maio de 1790"],
];
// how many have ratified at time c (out, hold, back)
export const ratified = c => { const u = U(c), w = u < 0.5 ? smooth(0.04, 0.42, u) : 1 - smooth(0.62, 0.96, u); return Math.floor(w * RATIFY.length + 1e-6); };
export const orderOf = st => RATIFY.findIndex(r => r[0] === (st === 'ME' ? 'MA' : st === 'VT' ? '' : st));

// ---------- 6.2 the three branches ----------
export const BRANCHES = [
  { key: 'leg', name: "Legislativo", who: "Congresso", job: "faz as leis", parts: "o Senado (100: 2 de cada estado) e a Câmara dos Representantes (435, mais para os estados com mais gente)" },
  { key: 'exe', name: "Executivo", who: "o Presidente", job: "executa as leis", parts: "o Presidente, o Vice-Presidente e os departamentos; um mandato dura 4 anos, no máximo dois mandatos" },
  { key: 'jud', name: "Judiciário", who: "a Suprema Corte e outros tribunais federais", job: "decide o que as leis significam", parts: "9 juízes na Suprema Corte, que servem pela vida toda" },
];
export const SENATE = 100, HOUSE = 435, JUSTICES = 9, TERM = 4;
export const branchAt = c => Math.floor(U(c) * BRANCHES.length);

// ---------- 6.3 checks and balances: [from, to, the check] ----------
export const CHECKS = [
  ['exe', 'leg', "O Presidente pode vetar um projeto de lei aprovado pelo Congresso.", 'veto'],
  ['leg', 'exe', "O Congresso pode derrubar um veto com dois terços dos votos de cada casa.", 'override'],
  ['exe', 'jud', "O Presidente escolhe os juízes federais.", "escolher juízes"],
  ['leg', 'jud', "O Senado precisa aprovar os juízes.", "aprovar juízes"],
  ['jud', 'leg', "Os tribunais podem derrubar uma lei que viole a Constituição.", "derrubar uma lei"],
];
export const checkAt = c => Math.floor(U(c) * CHECKS.length);
export const flight = c => { const p = U(c) * CHECKS.length; return smooth(0.1, 0.75, p - Math.floor(p)); };

// ---------- 6.4 three levels ----------
export const LEVELS = [
  { key: 'federal', name: "Federal (nacional)", leader: "o Presidente", laws: "Congresso", does: "imprime dinheiro, comanda as forças armadas e os parques nacionais, faz tratados" },
  { key: 'state', name: "Estadual", leader: "o governador", laws: "o legislativo estadual", does: "emite carteiras de motorista, constrói rodovias estaduais, define regras para as escolas" },
  { key: 'local', name: "Local (cidade, município ou condado)", leader: "um prefeito ou líder do condado", laws: "uma câmara municipal ou um conselho do condado", does: "cuida da polícia e dos bombeiros, das bibliotecas, dos parques e da coleta de lixo" },
];
export const levelAt = c => Math.floor(U(c) * LEVELS.length);

// ---------- 6.5 the Bill of Rights, 1791 ----------
export const BILL = { ratified: 1791, amendments: 10, total: 27, votingAge: 18, votingYear: 1971 };
export const RIGHTS = [
  "liberdade de religião, de expressão e de imprensa, de se reunir em paz e de pedir ao governo que corrija os erros",
  "o direito de ter e portar armas",
  "nenhum soldado mantido nas casas das pessoas em tempo de paz sem o consentimento delas",
  "nenhuma busca ou apreensão sem motivo razoável",
  "tratamento justo para uma pessoa acusada de um crime; ninguém precisa falar contra si mesmo",
  "um julgamento rápido e público, com júri e um advogado",
  "um julgamento com júri em muitos outros tipos de casos",
  "nenhuma punição cruel e incomum",
  "as pessoas têm outros direitos além dos que estão listados",
  "os poderes não dados ao governo nacional pertencem aos estados ou ao povo",
];
export const FREEDOMS = ['religion', 'speech', 'press', 'assembly', 'petition'];
export const rightAt = c => Math.floor(U(c) * RIGHTS.length);
export const ord = n => n + (n % 10 === 1 && n !== 11 ? 'st' : n % 10 === 2 && n !== 12 ? 'nd' : n % 10 === 3 && n !== 13 ? 'rd' : 'th');
