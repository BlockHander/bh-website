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
export const CONVENTION = { year: 1787, place: "費城", delegates: 55, signed: "1787 年 9 月 17 日", signers: 39 };
export const PREAMBLE = "We the People of the United States, in Order to form a more perfect Union, establish Justice, insure domestic Tranquility, provide for the common defence, promote the general Welfare, and secure the Blessings of Liberty to ourselves and our Posterity, do ordain and establish this Constitution for the United States of America.";
export const NEEDED = 9;   // of 13 states, to put it in force
// the states in the order they ratified, with the date
export const RATIFY = [
  ['DE', "德拉瓦", "1787 年 12 月 7 日"], ['PA', "賓夕法尼亞", "1787 年 12 月 12 日"], ['NJ', "紐澤西", "1787 年 12 月 18 日"], ['GA', "喬治亞", "1788 年 1 月 2 日"],
  ['CT', "康乃狄克", "1788 年 1 月 9 日"], ['MA', "麻薩諸塞", "1788 年 2 月 6 日"], ['MD', "馬里蘭", "1788 年 4 月 28 日"], ['SC', "南卡羅來納", "1788 年 5 月 23 日"],
  ['NH', "新罕布夏", "1788 年 6 月 21 日"], ['VA', "維吉尼亞", "1788 年 6 月 25 日"], ['NY', "紐約", "1788 年 7 月 26 日"], ['NC', "北卡羅來納", "1789 年 11 月 21 日"],
  ['RI', "羅德島", "1790 年 5 月 29 日"],
];
// how many have ratified at time c (out, hold, back)
export const ratified = c => { const u = U(c), w = u < 0.5 ? smooth(0.04, 0.42, u) : 1 - smooth(0.62, 0.96, u); return Math.floor(w * RATIFY.length + 1e-6); };
export const orderOf = st => RATIFY.findIndex(r => r[0] === (st === 'ME' ? 'MA' : st === 'VT' ? '' : st));

// ---------- 6.2 the three branches ----------
export const BRANCHES = [
  { key: 'leg', name: "立法", who: "國會", job: "制定法律", parts: "參議院(100 位:每州 2 位)和眾議院(435 位,人口較多的州名額較多)" },
  { key: 'exe', name: "行政", who: "總統", job: "執行法律", parts: "總統、副總統和各部會;任期 4 年,最多兩任" },
  { key: 'jud', name: "司法", who: "最高法院和其他聯邦法院", job: "決定法律是什麼意思", parts: "最高法院有 9 位大法官,終身任職" },
];
export const SENATE = 100, HOUSE = 435, JUSTICES = 9, TERM = 4;
export const branchAt = c => Math.floor(U(c) * BRANCHES.length);

// ---------- 6.3 checks and balances: [from, to, the check] ----------
export const CHECKS = [
  ['exe', 'leg', "總統可以否決國會通過的法案。", 'veto'],
  ['leg', 'exe', "國會可以用兩院各三分之二的票數,推翻否決。", 'override'],
  ['exe', 'jud', "總統挑選聯邦法官。", "挑選法官"],
  ['leg', 'jud', "參議院必須同意這些法官。", "同意法官"],
  ['jud', 'leg', "法院可以宣布違反憲法的法律無效。", "宣布法律無效"],
];
export const checkAt = c => Math.floor(U(c) * CHECKS.length);
export const flight = c => { const p = U(c) * CHECKS.length; return smooth(0.1, 0.75, p - Math.floor(p)); };

// ---------- 6.4 three levels ----------
export const LEVELS = [
  { key: 'federal', name: "聯邦(全國)", leader: "總統", laws: "國會", does: "印鈔票、管理軍隊和國家公園、簽訂條約" },
  { key: 'state', name: "州", leader: "州長", laws: "州議會", does: "發駕照、建州公路、訂定學校的規則" },
  { key: 'local', name: "地方(城市、鎮或郡)", leader: "市長或郡長", laws: "市議會或郡委員會", does: "管理警察局和消防局、圖書館、公園和垃圾收集" },
];
export const levelAt = c => Math.floor(U(c) * LEVELS.length);

// ---------- 6.5 the Bill of Rights, 1791 ----------
export const BILL = { ratified: 1791, amendments: 10, total: 27, votingAge: 18, votingYear: 1971 };
export const RIGHTS = [
  "宗教、言論和新聞的自由,和平集會的自由,以及請求政府改正錯誤的自由",
  "持有和攜帶武器的權利",
  "和平時期,未經人民同意,不能把軍人駐紮在人民的家裡",
  "不得無理搜查或扣押",
  "公平對待被指控犯罪的人;沒有人必須說出對自己不利的話",
  "迅速的公開審判,有陪審團和律師",
  "在許多其他種類的案件中,有陪審團審判",
  "不得施以殘酷和不尋常的刑罰",
  "人民除了所列的權利之外,還有其他權利",
  "沒有交給全國政府的權力,屬於各州或人民",
];
export const FREEDOMS = ['religion', 'speech', 'press', 'assembly', 'petition'];
export const rightAt = c => Math.floor(U(c) * RIGHTS.length);
export const ord = n => n + (n % 10 === 1 && n !== 11 ? 'st' : n % 10 === 2 && n !== 12 ? 'nd' : n % 10 === 3 && n !== 13 ? 'rd' : 'th');
