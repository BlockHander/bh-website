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
export const CONVENTION = { year: 1787, place: 'Philadelphia', delegates: 55, signed: 'September 17, 1787', signers: 39 };
export const PREAMBLE = 'We the People of the United States, in Order to form a more perfect Union, establish Justice, insure domestic Tranquility, provide for the common defence, promote the general Welfare, and secure the Blessings of Liberty to ourselves and our Posterity, do ordain and establish this Constitution for the United States of America.';
export const NEEDED = 9;   // of 13 states, to put it in force
// the states in the order they ratified, with the date
export const RATIFY = [
  ['DE', 'Delaware', 'Dec 7, 1787'], ['PA', 'Pennsylvania', 'Dec 12, 1787'], ['NJ', 'New Jersey', 'Dec 18, 1787'], ['GA', 'Georgia', 'Jan 2, 1788'],
  ['CT', 'Connecticut', 'Jan 9, 1788'], ['MA', 'Massachusetts', 'Feb 6, 1788'], ['MD', 'Maryland', 'Apr 28, 1788'], ['SC', 'South Carolina', 'May 23, 1788'],
  ['NH', 'New Hampshire', 'Jun 21, 1788'], ['VA', 'Virginia', 'Jun 25, 1788'], ['NY', 'New York', 'Jul 26, 1788'], ['NC', 'North Carolina', 'Nov 21, 1789'],
  ['RI', 'Rhode Island', 'May 29, 1790'],
];
// how many have ratified at time c (out, hold, back)
export const ratified = c => { const u = U(c), w = u < 0.5 ? smooth(0.04, 0.42, u) : 1 - smooth(0.62, 0.96, u); return Math.floor(w * RATIFY.length + 1e-6); };
export const orderOf = st => RATIFY.findIndex(r => r[0] === (st === 'ME' ? 'MA' : st === 'VT' ? '' : st));

// ---------- 6.2 the three branches ----------
export const BRANCHES = [
  { key: 'leg', name: 'Legislative', who: 'Congress', job: 'makes the laws', parts: 'the Senate (100: 2 from each state) and the House of Representatives (435, more for states with more people)' },
  { key: 'exe', name: 'Executive', who: 'the President', job: 'carries out the laws', parts: 'the President, the Vice President and the departments; a term is 4 years, at most two terms' },
  { key: 'jud', name: 'Judicial', who: 'the Supreme Court and other federal courts', job: 'decides what the laws mean', parts: '9 justices on the Supreme Court, who serve for life' },
];
export const SENATE = 100, HOUSE = 435, JUSTICES = 9, TERM = 4;
export const branchAt = c => Math.floor(U(c) * BRANCHES.length);

// ---------- 6.3 checks and balances: [from, to, the check] ----------
export const CHECKS = [
  ['exe', 'leg', 'The President can veto a bill Congress passed.', 'veto'],
  ['leg', 'exe', 'Congress can override a veto with a two-thirds vote of each house.', 'override'],
  ['exe', 'jud', 'The President chooses federal judges.', 'choose judges'],
  ['leg', 'jud', 'The Senate must approve the judges.', 'approve judges'],
  ['jud', 'leg', 'The courts can strike down a law that breaks the Constitution.', 'strike down a law'],
];
export const checkAt = c => Math.floor(U(c) * CHECKS.length);
export const flight = c => { const p = U(c) * CHECKS.length; return smooth(0.1, 0.75, p - Math.floor(p)); };

// ---------- 6.4 three levels ----------
export const LEVELS = [
  { key: 'federal', name: 'Federal (national)', leader: 'the President', laws: 'Congress', does: 'prints money, runs the armed forces and national parks, makes treaties' },
  { key: 'state', name: 'State', leader: 'the governor', laws: 'the state legislature', does: 'gives driver’s licenses, builds state highways, sets rules for schools' },
  { key: 'local', name: 'Local (city, town or county)', leader: 'a mayor or county leader', laws: 'a city council or county board', does: 'runs police and fire departments, libraries, parks and trash pickup' },
];
export const levelAt = c => Math.floor(U(c) * LEVELS.length);

// ---------- 6.5 the Bill of Rights, 1791 ----------
export const BILL = { ratified: 1791, amendments: 10, total: 27, votingAge: 18, votingYear: 1971 };
export const RIGHTS = [
  'freedom of religion, speech and the press, to gather peacefully, and to ask the government to fix wrongs',
  'the right to keep and bear arms',
  'no soldiers kept in people’s homes in peacetime without their consent',
  'no unreasonable searches or seizures',
  'fair treatment of a person accused of a crime; no one has to speak against themselves',
  'a fast, public trial with a jury and a lawyer',
  'a jury trial in many other kinds of cases',
  'no cruel and unusual punishment',
  'people have other rights besides those listed',
  'powers not given to the national government belong to the states or the people',
];
export const FREEDOMS = ['religion', 'speech', 'press', 'assembly', 'petition'];
export const rightAt = c => Math.floor(U(c) * RIGHTS.length);
export const ord = n => n + (n % 10 === 1 && n !== 11 ? 'st' : n % 10 === 2 && n !== 12 ? 'nd' : n % 10 === 3 && n !== 13 ? 'rd' : 'th');
