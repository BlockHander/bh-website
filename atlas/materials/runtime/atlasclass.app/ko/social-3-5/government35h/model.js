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
export const CONVENTION = { year: 1787, place: "필라델피아", delegates: 55, signed: "September 17, 1787", signers: 39 };
export const PREAMBLE = "We the People of the United States, in Order to form a more perfect Union, establish Justice, insure domestic Tranquility, provide for the common defence, promote the general Welfare, and secure the Blessings of Liberty to ourselves and our Posterity, do ordain and establish this Constitution for the United States of America.";
export const NEEDED = 9;   // of 13 states, to put it in force
// the states in the order they ratified, with the date
export const RATIFY = [
  ['DE', "델라웨어", "1787년 12월 7일"], ['PA', "펜실베이니아", "1787년 12월 12일"], ['NJ', "뉴저지", "1787년 12월 18일"], ['GA', "조지아", "1788년 1월 2일"],
  ['CT', "코네티컷", "1788년 1월 9일"], ['MA', "매사추세츠", "1788년 2월 6일"], ['MD', "메릴랜드", "1788년 4월 28일"], ['SC', "사우스캐롤라이나", "1788년 5월 23일"],
  ['NH', "뉴햄프셔", "1788년 6월 21일"], ['VA', "버지니아", "1788년 6월 25일"], ['NY', "뉴욕", "1788년 7월 26일"], ['NC', "노스캐롤라이나", "1789년 11월 21일"],
  ['RI', "로드아일랜드", "1790년 5월 29일"],
];
// how many have ratified at time c (out, hold, back)
export const ratified = c => { const u = U(c), w = u < 0.5 ? smooth(0.04, 0.42, u) : 1 - smooth(0.62, 0.96, u); return Math.floor(w * RATIFY.length + 1e-6); };
export const orderOf = st => RATIFY.findIndex(r => r[0] === (st === 'ME' ? 'MA' : st === 'VT' ? '' : st));

// ---------- 6.2 the three branches ----------
export const BRANCHES = [
  { key: 'leg', name: "입법", who: "의회", job: "법을 만들어요", parts: "상원(100명: 주마다 2명)과 하원(435명, 인구가 많은 주일수록 더 많아요)" },
  { key: 'exe', name: "행정", who: "대통령", job: "법을 집행함", parts: "대통령, 부통령, 각 부처. 임기는 4년이고 최대 두 번까지 할 수 있어요" },
  { key: 'jud', name: "사법", who: "연방 대법원과 그 밖의 연방 법원", job: "법의 뜻을 판단하는 일", parts: "연방 대법원의 대법관 9명, 종신직이에요" },
];
export const SENATE = 100, HOUSE = 435, JUSTICES = 9, TERM = 4;
export const branchAt = c => Math.floor(U(c) * BRANCHES.length);

// ---------- 6.3 checks and balances: [from, to, the check] ----------
export const CHECKS = [
  ['exe', 'leg', "대통령은 의회가 통과시킨 법안에 거부권을 행사할 수 있어요.", 'veto'],
  ['leg', 'exe', "의회는 양원 각각 3분의 2의 찬성으로 거부권을 뒤집을 수 있어요.", 'override'],
  ['exe', 'jud', "대통령이 연방 판사를 정해요.", "판사를 정해요"],
  ['leg', 'jud', "상원이 판사를 승인해야 해요.", "판사를 승인해요"],
  ['jud', 'leg', "법원은 헌법을 어기는 법을 무효로 할 수 있어요.", "법을 무효로 해요"],
];
export const checkAt = c => Math.floor(U(c) * CHECKS.length);
export const flight = c => { const p = U(c) * CHECKS.length; return smooth(0.1, 0.75, p - Math.floor(p)); };

// ---------- 6.4 three levels ----------
export const LEVELS = [
  { key: 'federal', name: "연방(국가)", leader: "대통령", laws: "의회", does: "화폐를 찍고, 군대와 국립공원을 운영하고, 조약을 맺어요" },
  { key: 'state', name: "주", leader: "주지사", laws: "주 의회", does: "운전면허증을 주고, 주 고속도로를 짓고, 학교 규칙을 정해요" },
  { key: 'local', name: "지방(시, 읍 또는 카운티)", leader: "시장 또는 카운티 지도자", laws: "시 의회 또는 카운티 위원회", does: "경찰서와 소방서, 도서관, 공원, 쓰레기 수거를 운영해요" },
];
export const levelAt = c => Math.floor(U(c) * LEVELS.length);

// ---------- 6.5 the Bill of Rights, 1791 ----------
export const BILL = { ratified: 1791, amendments: 10, total: 27, votingAge: 18, votingYear: 1971 };
export const RIGHTS = [
  "종교, 말, 언론의 자유, 평화롭게 모일 자유, 정부에 잘못을 바로잡아 달라고 요구할 권리",
  "무기를 소지하고 휴대할 권리",
  "평화로운 때에는 본인의 동의 없이 집에 군인을 두지 않아요",
  "부당한 수색이나 압수를 하지 않아요",
  "범죄 혐의를 받는 사람을 공정하게 대우해요. 누구도 자기에게 불리하게 말하지 않아도 돼요",
  "배심원과 변호사가 있는 신속하고 공개적인 재판",
  "그 밖의 많은 사건에서 배심 재판",
  "잔혹하고 비정상적인 형벌은 금지돼요",
  "나열된 것 말고도 사람들에게는 다른 권리가 있어요",
  "국가 정부에 주어지지 않은 권한은 주나 국민에게 속해요",
];
export const FREEDOMS = ['religion', 'speech', 'press', 'assembly', 'petition'];
export const rightAt = c => Math.floor(U(c) * RIGHTS.length);
export const ord = n => n + (n % 10 === 1 && n !== 11 ? 'st' : n % 10 === 2 && n !== 12 ? 'nd' : n % 10 === 3 && n !== 13 ? 'rd' : 'th');
