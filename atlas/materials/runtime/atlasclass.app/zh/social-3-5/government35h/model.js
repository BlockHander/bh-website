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
export const CONVENTION = { year: 1787, place: "费城", delegates: 55, signed: "1787年9月17日", signers: 39 };
export const PREAMBLE = "我们合众国人民,为了组成更完善的联盟,树立正义,保障国内安宁,提供共同防务,促进公共福利,并使我们自己和后代得享自由的幸福,特制定和确立这部美利坚合众国宪法。";
export const NEEDED = 9;   // of 13 states, to put it in force
// the states in the order they ratified, with the date
export const RATIFY = [
  ['DE', "特拉华", "1787 年 12 月 7 日"], ['PA', "宾夕法尼亚", "1787 年 12 月 12 日"], ['NJ', "新泽西", "1787 年 12 月 18 日"], ['GA', "佐治亚", "1788 年 1 月 2 日"],
  ['CT', "康涅狄格", "1788 年 1 月 9 日"], ['MA', "马萨诸塞", "1788 年 2 月 6 日"], ['MD', "马里兰", "1788 年 4 月 28 日"], ['SC', "南卡罗来纳", "1788年5月23日"],
  ['NH', "新罕布什尔", "1788 年 6 月 21 日"], ['VA', "弗吉尼亚", "1788 年 6 月 25 日"], ['NY', "纽约", "1788 年 7 月 26 日"], ['NC', "北卡罗来纳", "1789 年 11 月 21 日"],
  ['RI', "罗德岛", "1790年5月29日"],
];
// how many have ratified at time c (out, hold, back)
export const ratified = c => { const u = U(c), w = u < 0.5 ? smooth(0.04, 0.42, u) : 1 - smooth(0.62, 0.96, u); return Math.floor(w * RATIFY.length + 1e-6); };
export const orderOf = st => RATIFY.findIndex(r => r[0] === (st === 'ME' ? 'MA' : st === 'VT' ? '' : st));

// ---------- 6.2 the three branches ----------
export const BRANCHES = [
  { key: 'leg', name: "立法", who: "国会", job: "制定法律", parts: "参议院（100 人：每州 2 人）和众议院（435 人，人口多的州议员更多）" },
  { key: 'exe', name: "行政", who: "总统", job: "执行法律", parts: "总统、副总统和各部门；任期 4 年，最多 2 届" },
  { key: 'jud', name: "司法", who: "最高法院和其他联邦法院", job: "决定法律的含义", parts: "最高法院有 9 名大法官，终身任职" },
];
export const SENATE = 100, HOUSE = 435, JUSTICES = 9, TERM = 4;
export const branchAt = c => Math.floor(U(c) * BRANCHES.length);

// ---------- 6.3 checks and balances: [from, to, the check] ----------
export const CHECKS = [
  ['exe', 'leg', "总统可以否决国会通过的法案。", 'veto'],
  ['leg', 'exe', "国会两院各以三分之二的票数，可以推翻总统的否决。", 'override'],
  ['exe', 'jud', "总统挑选联邦法官。", "挑选法官"],
  ['leg', 'jud', "参议院必须批准这些法官。", "批准法官"],
  ['jud', 'leg', "法院可以宣布违反宪法的法律无效。", "宣布法律无效"],
];
export const checkAt = c => Math.floor(U(c) * CHECKS.length);
export const flight = c => { const p = U(c) * CHECKS.length; return smooth(0.1, 0.75, p - Math.floor(p)); };

// ---------- 6.4 three levels ----------
export const LEVELS = [
  { key: 'federal', name: "联邦（全国）", leader: "总统", laws: "国会", does: "印制货币，管理武装部队和国家公园，签订条约" },
  { key: 'state', name: "州", leader: "州长", laws: "州议会", does: "发放驾驶执照，修建州内公路，为学校制定规则" },
  { key: 'local', name: "地方（市、镇或县）", leader: "市长或县领导人", laws: "市议会或县委员会", does: "管理警察局、消防局、图书馆、公园和垃圾清运" },
];
export const levelAt = c => Math.floor(U(c) * LEVELS.length);

// ---------- 6.5 the Bill of Rights, 1791 ----------
export const BILL = { ratified: 1791, amendments: 10, total: 27, votingAge: 18, votingYear: 1971 };
export const RIGHTS = [
  "宗教自由、言论自由和新闻自由，和平集会的权利，以及请求政府纠正错误的权利",
  "持有和携带武器的权利",
  "和平时期，未经同意，不得在人们家中驻扎士兵",
  "不得进行不合理的搜查和扣押",
  "被指控犯罪的人得到公平对待；任何人都不必作不利于自己的陈述",
  "有陪审团和律师参加的快速公开审判",
  "在许多其他类型的案件中，也有陪审团审判",
  "不得施加残酷和非常的刑罚",
  "人们除了所列出的权利之外，还有其他权利",
  "没有交给联邦政府的权力，属于各州或人民",
];
export const FREEDOMS = ['religion', 'speech', 'press', 'assembly', 'petition'];
export const rightAt = c => Math.floor(U(c) * RIGHTS.length);
export const ord = n => n + (n % 10 === 1 && n !== 11 ? 'st' : n % 10 === 2 && n !== 12 ? 'nd' : n % 10 === 3 && n !== 13 ? 'rd' : 'th');
