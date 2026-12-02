// Foundations of American democracy: every number the pages quote and the figure draws. Constitutional rules and
// historical dates are the real ones (archives.gov transcripts; ratification dates from the Senate Manual); the
// factions of the Federalist 10 figure, and its counts, are a made-up illustration and the text says so.
// Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { contract: 18, models: 12, fac: 16, articles: 15, compromise: 14, ratify: 20, checks: 25, amend: 16, levels: 18, grants: 18, implied: 14, commerce: 16, cake: 16 };
export const STILL = { contract: 7.5, models: 1.6, fac: 11, articles: 13.5, compromise: 9, ratify: 15, checks: 6.5, amend: 13, levels: 12, grants: 2.8, implied: 9, commerce: 13.5, cake: 9 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);

// ---------- the thirteen states, in the order they ratified (Senate Manual), with their first House seats ----------
// seats: Article I, Section 2, clause 3, the House 'until such enumeration shall be made'. vote: convention, for–against,
// given only where sources agree.
export const STATES = [
  { name: "델라웨어", ab: 'DE', date: [1787, 12, 7], seats: 1, vote: 'unanimous' },
  { name: "펜실베이니아", ab: 'PA', date: [1787, 12, 12], seats: 8, vote: '46–23' },
  { name: "뉴저지", ab: 'NJ', date: [1787, 12, 18], seats: 4, vote: 'unanimous' },
  { name: "조지아", ab: 'GA', date: [1788, 1, 2], seats: 3, vote: 'unanimous' },
  { name: "코네티컷", ab: 'CT', date: [1788, 1, 9], seats: 5, vote: '128–40' },
  { name: "매사추세츠", ab: 'MA', date: [1788, 2, 6], seats: 8, vote: '187–168' },
  { name: "메릴랜드", ab: 'MD', date: [1788, 4, 28], seats: 6, vote: '63–11' },
  { name: "사우스캐롤라이나", ab: 'SC', date: [1788, 5, 23], seats: 5, vote: '149–73' },
  { name: "뉴햄프셔", ab: 'NH', date: [1788, 6, 21], seats: 3, vote: '57–47' },
  { name: "버지니아", ab: 'VA', date: [1788, 6, 25], seats: 10, vote: '89–79' },
  { name: "뉴욕", ab: 'NY', date: [1788, 7, 26], seats: 6, vote: '30–27' },
  { name: "노스캐롤라이나", ab: 'NC', date: [1789, 11, 21], seats: 5, vote: null },
  { name: "로드아일랜드", ab: 'RI', date: [1790, 5, 29], seats: 1, vote: '34–32' },
];
export const MONTHS = ["1월", "2월", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"];
export const dateStr = ([y, m, d]) => `${MONTHS[m - 1]} ${d}, ${y}`;
// months since 1 December 1787, for the timeline
const T0 = Date.UTC(1787, 11, 1), MO = 30.4375 * 864e5;
export const monthsOf = ([y, m, d]) => (Date.UTC(y, m - 1, d) - T0) / MO;
export const NEED = 9;                                           // Article VII
export const NINTH = STATES[NEED - 1];
export const HOUSE0 = STATES.reduce((a, s) => a + s.seats, 0); // 65
export const SENATE0 = 2 * STATES.length;                        // 26
export const SPAN = 30;                                          // the timeline, in months
// the ratify scene: a cursor sweeps the months; each state drops in on its date
export const ratMonth = u => SPAN * smooth(0.04, 0.86, u);
export const ratCount = u => STATES.filter(s => monthsOf(s.date) <= ratMonth(u)).length;

// ---------- 1.4 the Articles: an amendment needs all thirteen legislatures (Article XIII) ----------
// The figure replays the 1781 impost: twelve states agree, Rhode Island refuses (November 1782), and it fails.
export const ART = { need: 13, laws: 9, holdout: "로드아일랜드" };
export const artYes = u => Math.min(artVoted(u), 12);   // Rhode Island votes last, and no
export const artVoted = u => Math.floor(smooth(0.08, 0.76, u) * 13.999);   // states that have voted, 0..13

// ---------- 1.5 the Great Compromise ----------
export const compU = u => ({ house: smooth(0.06, 0.4, u), senate: smooth(0.44, 0.62, u), out: smooth(0.9, 1, u) });

// ---------- 1.6 checks and balances, one at a time ----------
// from, to: towers (house, senate, pres, court); vote: what it takes
export const CHECKS = [
  { key: 'veto', name: "거부권", from: 'pres', to: 'congress', vote: "대통령 단독", text: "대통령이 의회가 통과시킨 법안에 거부권을 행사합니다(제1조 제7절)." },
  { key: 'override', name: "재의결", from: 'congress', to: 'pres', vote: "양원 각각 3분의 2", text: "양원 각각 3분의 2가 거부권을 넘어 법안을 통과시킨다." },
  { key: 'confirm', name: "인준", from: 'senate', to: 'court', vote: "상원 과반수", text: "대통령이 판사를 지명하고, 상원이 이를 승인하거나 거부한다(제2조 제2항)." },
  { key: 'review', name: "사법 심사", from: 'court', to: 'congress', vote: "연방대법원 과반수", text: "연방 대법원이 법률을 위헌이라며 무효로 한다(Marbury v. Madison, 1803)." },
  { key: 'impeach', name: "탄핵", from: 'house', to: 'pres', vote: "하원 과반수 / 상원 3분의 2로 파면", text: "하원이 과반수로 탄핵을 의결하고, 상원이 재판을 진행하며, 출석 상원의원의 3분의 2가 유죄로 판단하면 파면된다." },
];
export const CHECK_RUN = RUN.checks / CHECKS.length;
export const checkAt = s => { const c = clk(s, 'checks') % RUN.checks, k = Math.floor(c / CHECK_RUN); return { k, u: (c - k * CHECK_RUN) / CHECK_RUN }; };

// ---------- 1.6 Article V ----------
export const AMEND = { propose: 2 / 3, ratify: 3 / 4, states: 50, ratified: 27 };
export const NEED_STATES = Math.ceil(AMEND.ratify * AMEND.states);   // 38
export const amendU = u => ({ prop: smooth(0.05, 0.3, u), path: smooth(0.32, 0.44, u), states: u > 0.92 ? 0 : Math.floor(smooth(0.46, 0.84, u) * NEED_STATES + 1e-9) });

// ---------- 1.3 Federalist 10: extend the sphere (an illustration: invented counts) ----------
// one faction of 22 people keeps its size; the republic grows from 40 people in 3 factions to 180 in 12
export const FAC = { small: [22, 11, 7], large: [22, 18, 17, 16, 15, 15, 14, 14, 13, 12, 12, 12] };
export const FAC_N = { small: FAC.small.reduce((a, b) => a + b), large: FAC.large.reduce((a, b) => a + b) };
export const facW = u => smooth(0.18, 0.55, u) * (1 - smooth(0.86, 1, u));      // 0 small → 1 large
export const facSizes = w => FAC.large.map((n, i) => Math.round((FAC.small[i] || 0) + (n - (FAC.small[i] || 0)) * w));
export const facShare = w => { const s = facSizes(w); return s[0] / s.reduce((a, b) => a + b); };

// ---------- 1.2 three models: influence travelling to policy ----------
export const MODELS = [
  { key: 'part', name: "참여민주주의", who: "시민의 폭넓은 참여" },
  { key: 'plur', name: "다원주의", who: "영향력을 두고 경쟁하는 집단들" },
  { key: 'elite', name: "엘리트주의", who: "부와 교육을 갖춘 소수" },
];
export const TOKEN_P = 3;                              // seconds per wave of influence; divides RUN.models

// ---------- 1.1 the social contract: consent given, government formed, abused, altered ----------
export const contractU = u => ({ give: smooth(0.02, 0.26, u), abuse: smooth(0.5, 0.6, u), withdraw: smooth(0.66, 0.82, u), reset: smooth(0.88, 1, u) });
export const contractStep = u => u < 0.28 ? "피치자가 동의하고, 정부가 세워진다" : u < 0.5 ? "정부가 그들의 권리를 보장한다" : u < 0.66 ? "정부가 이러한 목적을 해치는 존재가 된다" : u < 0.88 ? "국민이 정부를 바꾸거나 폐지할 수 있다" : "그리고 새 정부를 세울 수 있다";

// ---------- 1.7 the division of powers ----------
export const POWERS = {
  exclusive: ["화폐 주조", "전쟁 선포", "조약 체결", "주 간 통상과 외국과의 통상을 규제한다"],
  concurrent: ['tax', "자금 차입", "법률 제정 및 집행", "법원 설치"],
  reserved: ["선거 실시", "지방 정부 설립", "주 내 통상 규제", "치안권: 보건, 안전, 학교"],
};
export const levelsU = u => smooth(0.05, 0.55, u) * (1 - smooth(0.88, 1, u));

// ---------- 1.7 fiscal federalism: three ways the national government moves states ----------
export const GRANTS = [
  { key: 'categorical', name: "특정 보조금", money: true, strings: 'tight', text: "제한된 목적을 위해 조건을 붙여 주는 자금" },
  { key: 'block', name: "포괄 보조금", money: true, strings: 'loose', text: "넓은 분야를 위한 자금으로, 사용 방법은 주가 정한다" },
  { key: 'mandate', name: "재원 없는 의무 부과", money: false, strings: 'order', text: "자금 지원 없이 부과된 요구 사항" },
];
export const GRANT_RUN = RUN.grants / GRANTS.length;
export const grantAt = s => { const c = clk(s, 'grants') % RUN.grants, k = Math.floor(c / GRANT_RUN); return { k, u: (c - k * GRANT_RUN) / GRANT_RUN }; };

// ---------- 1.8 McCulloch v. Maryland (1819) ----------
export const MCC = { year: 1819, vote: 'unanimous', pillars: ["조세 부과 및 징수", "자금 차입", "통상 규제", "군대 모집 및 유지"] };
export const mccU = u => ({ bank: smooth(0.04, 0.34, u), tax: smooth(0.42, 0.62, u), bounce: smooth(0.62, 0.74, u), out: smooth(0.9, 1, u) });

// ---------- 1.8 the commerce clause: Raich (2005) stands on it, Lopez (1995) falls ----------
export const COM = [
  { key: 'raich', name: "Controlled Substances Act(통제물질법)", case: "Gonzales v. Raich", year: 2005, vote: '6–3', holds: true, why: "마리화나 재배는 전체로 합쳐 보면 전국 시장에 영향을 미치는 경제 활동이다" },
  { key: 'lopez', name: "Gun-Free School Zones Act(학교 총기 금지구역법, 1990)", case: "United States v. Lopez", year: 1995, vote: '5–4', holds: false, why: "학교 근처에서 총기를 소지하는 것은 주 간 통상에 실질적인 영향을 미치는 경제 활동이 아니다" },
];
export const comAt = s => { const c = clk(s, 'commerce') % RUN.commerce, h = RUN.commerce / 2, k = c < h ? 0 : 1; return { k, u: (c - k * h) / h }; };

// ---------- 1.9 dual to cooperative federalism ----------
export const cakeW = u => smooth(0.15, 0.45, u) * (1 - smooth(0.7, 0.95, u));   // 0 layer cake → 1 marble cake
