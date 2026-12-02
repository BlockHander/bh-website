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
export const CONVENTION = { year: 1787, place: "フィラデルフィア", delegates: 55, signed: "1787年9月17日", signers: 39 };
export const PREAMBLE = "We the People of the United States, in Order to form a more perfect Union, establish Justice, insure domestic Tranquility, provide for the common defence, promote the general Welfare, and secure the Blessings of Liberty to ourselves and our Posterity, do ordain and establish this Constitution for the United States of America.";
export const NEEDED = 9;   // of 13 states, to put it in force
// the states in the order they ratified, with the date
export const RATIFY = [
  ['DE', "デラウェア", "1787年12月7日"], ['PA', "ペンシルベニア", "1787年12月12日"], ['NJ', "ニュージャージー", "1787年12月18日"], ['GA', "ジョージア", "1788年1月2日"],
  ['CT', "コネチカット", "1788年1月9日"], ['MA', "マサチューセッツ", "1788年2月6日"], ['MD', "メリーランド", "1788年4月28日"], ['SC', "サウスカロライナ", "1788年5月23日"],
  ['NH', "ニューハンプシャー", "1788年6月21日"], ['VA', "バージニア", "1788年6月25日"], ['NY', "ニューヨーク", "1788年7月26日"], ['NC', "ノースカロライナ", "1789年11月21日"],
  ['RI', "ロードアイランド", "1790年5月29日"],
];
// how many have ratified at time c (out, hold, back)
export const ratified = c => { const u = U(c), w = u < 0.5 ? smooth(0.04, 0.42, u) : 1 - smooth(0.62, 0.96, u); return Math.floor(w * RATIFY.length + 1e-6); };
export const orderOf = st => RATIFY.findIndex(r => r[0] === (st === 'ME' ? 'MA' : st === 'VT' ? '' : st));

// ---------- 6.2 the three branches ----------
export const BRANCHES = [
  { key: 'leg', name: "立法", who: "連邦議会", job: "法律をつくる", parts: "上院（100人：各州から2人）と下院（435人、人口の多い州ほど多い）" },
  { key: 'exe', name: "行政", who: "大統領", job: "法律を実行する", parts: "大統領、副大統領、各省。任期は4年で、2期まで" },
  { key: 'jud', name: "司法", who: "最高裁判所とそのほかの連邦裁判所", job: "法律の意味を決める", parts: "最高裁判所の判事9人。終身つとめる" },
];
export const SENATE = 100, HOUSE = 435, JUSTICES = 9, TERM = 4;
export const branchAt = c => Math.floor(U(c) * BRANCHES.length);

// ---------- 6.3 checks and balances: [from, to, the check] ----------
export const CHECKS = [
  ['exe', 'leg', "大統領は、議会が通した法案に拒否権を使える。", 'veto'],
  ['leg', 'exe', "議会は、それぞれの院の3分の2の賛成で、拒否権をくつがえせる。", 'override'],
  ['exe', 'jud', "大統領が、連邦の裁判官をえらぶ。", "裁判官をえらぶ"],
  ['leg', 'jud', "上院が、裁判官を承認しなければならない。", "裁判官を承認する"],
  ['jud', 'leg', "裁判所は、憲法に反する法律を無効にできる。", "法律を無効にする"],
];
export const checkAt = c => Math.floor(U(c) * CHECKS.length);
export const flight = c => { const p = U(c) * CHECKS.length; return smooth(0.1, 0.75, p - Math.floor(p)); };

// ---------- 6.4 three levels ----------
export const LEVELS = [
  { key: 'federal', name: "連邦（国）", leader: "大統領", laws: "連邦議会", does: "お金を印刷する、軍隊と国立公園を運営する、条約を結ぶ" },
  { key: 'state', name: "州", leader: "州知事", laws: "州議会", does: "運転免許を出す、州の高速道路をつくる、学校のルールを決める" },
  { key: 'local', name: "地方（市、町、郡）", leader: "市長または郡の長", laws: "市議会または郡委員会", does: "警察と消防、図書館、公園、ごみ収集を運営する" },
];
export const levelAt = c => Math.floor(U(c) * LEVELS.length);

// ---------- 6.5 the Bill of Rights, 1791 ----------
export const BILL = { ratified: 1791, amendments: 10, total: 27, votingAge: 18, votingYear: 1971 };
export const RIGHTS = [
  "信教、言論、出版の自由。平和的に集まる権利と、政府にまちがいを正すよう求める権利",
  "武器を保有し携帯する権利",
  "平時には、本人の同意なしに、兵士を人々の家にとどめおいてはならない",
  "不当な捜索や押収は認められない",
  "犯罪で訴えられた人の公正な扱い。だれも、自分に不利なことを話さなくてよい",
  "すみやかで公開の裁判。陪審と弁護士がつく",
  "ほかの多くの種類の事件でも、陪審による裁判",
  "残酷で異常な刑罰は認められない",
  "人々は、書かれているもののほかにも権利をもつ",
  "国に与えられていない権限は、州または人々のもの",
];
export const FREEDOMS = ['religion', 'speech', 'press', 'assembly', 'petition'];
export const rightAt = c => Math.floor(U(c) * RIGHTS.length);
export const ord = n => n + (n % 10 === 1 && n !== 11 ? 'st' : n % 10 === 2 && n !== 12 ? 'nd' : n % 10 === 3 && n !== 13 ? 'rd' : 'th');
