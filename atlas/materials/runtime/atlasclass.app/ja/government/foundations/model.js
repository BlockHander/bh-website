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
  { name: "デラウェア", ab: 'DE', date: [1787, 12, 7], seats: 1, vote: 'unanimous' },
  { name: "ペンシルベニア", ab: 'PA', date: [1787, 12, 12], seats: 8, vote: '46–23' },
  { name: "ニュージャージー", ab: 'NJ', date: [1787, 12, 18], seats: 4, vote: 'unanimous' },
  { name: "ジョージア", ab: 'GA', date: [1788, 1, 2], seats: 3, vote: 'unanimous' },
  { name: "コネチカット", ab: 'CT', date: [1788, 1, 9], seats: 5, vote: '128–40' },
  { name: "マサチューセッツ", ab: 'MA', date: [1788, 2, 6], seats: 8, vote: '187–168' },
  { name: "メリーランド", ab: 'MD', date: [1788, 4, 28], seats: 6, vote: '63–11' },
  { name: "サウスカロライナ", ab: 'SC', date: [1788, 5, 23], seats: 5, vote: '149–73' },
  { name: "ニューハンプシャー", ab: 'NH', date: [1788, 6, 21], seats: 3, vote: '57–47' },
  { name: "バージニア", ab: 'VA', date: [1788, 6, 25], seats: 10, vote: '89–79' },
  { name: "ニューヨーク", ab: 'NY', date: [1788, 7, 26], seats: 6, vote: '30–27' },
  { name: "ノースカロライナ", ab: 'NC', date: [1789, 11, 21], seats: 5, vote: null },
  { name: "ロードアイランド", ab: 'RI', date: [1790, 5, 29], seats: 1, vote: '34–32' },
];
export const MONTHS = ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"];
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
export const ART = { need: 13, laws: 9, holdout: "ロードアイランド" };
export const artYes = u => Math.min(artVoted(u), 12);   // Rhode Island votes last, and no
export const artVoted = u => Math.floor(smooth(0.08, 0.76, u) * 13.999);   // states that have voted, 0..13

// ---------- 1.5 the Great Compromise ----------
export const compU = u => ({ house: smooth(0.06, 0.4, u), senate: smooth(0.44, 0.62, u), out: smooth(0.9, 1, u) });

// ---------- 1.6 checks and balances, one at a time ----------
// from, to: towers (house, senate, pres, court); vote: what it takes
export const CHECKS = [
  { key: 'veto', name: "拒否権", from: 'pres', to: 'congress', vote: "大統領のみ", text: "大統領が、議会の可決した法案に拒否権を行使する（第1条第7節）。" },
  { key: 'override', name: "override（拒否権の覆し）", from: 'congress', to: 'pres', vote: "各院の3分の2", text: "両院の3分の2が、拒否権を覆して法案を可決する。" },
  { key: 'confirm', name: "承認", from: 'senate', to: 'court', vote: "上院の過半数", text: "大統領が裁判官を指名し、上院が承認または拒否する（第2条第2節）。" },
  { key: 'review', name: "違憲審査", from: 'court', to: 'congress', vote: "最高裁の過半数", text: "最高裁判所が、ある法律を違憲として無効にする（Marbury v. Madison、1803年）。" },
  { key: 'impeach', name: "弾劾", from: 'house', to: 'pres', vote: "下院は過半数、上院は3分の2で罷免", text: "下院が過半数で弾劾し、上院が審理する。出席議員の3分の2が有罪とすれば罷免される。" },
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
  { key: 'part', name: "参加型", who: "市民の幅広い参加" },
  { key: 'plur', name: "多元主義型", who: "影響力を競い合う集団" },
  { key: 'elite', name: "エリート型", who: "富と教育をもつ少数者" },
];
export const TOKEN_P = 3;                              // seconds per wave of influence; divides RUN.models

// ---------- 1.1 the social contract: consent given, government formed, abused, altered ----------
export const contractU = u => ({ give: smooth(0.02, 0.26, u), abuse: smooth(0.5, 0.6, u), withdraw: smooth(0.66, 0.82, u), reset: smooth(0.88, 1, u) });
export const contractStep = u => u < 0.28 ? "被治者が同意する：政府が成立する" : u < 0.5 ? "政府が人々の権利を保障する" : u < 0.66 ? "政府がこれらの目的を損なうものになる" : u < 0.88 ? "人民が政府を改変または廃止する" : "そして新しい政府を樹立する";

// ---------- 1.7 the division of powers ----------
export const POWERS = {
  exclusive: ["貨幣を鋳造する", "宣戦布告する", "条約を結ぶ", "州際通商と外国との通商を規制する"],
  concurrent: ['tax', "借入れを行う", "法律を制定し執行する", "裁判所を設置する"],
  reserved: ["選挙を実施する", "地方政府を設置する", "州内通商を規制する", "警察権：健康、安全、学校"],
};
export const levelsU = u => smooth(0.05, 0.55, u) * (1 - smooth(0.88, 1, u));

// ---------- 1.7 fiscal federalism: three ways the national government moves states ----------
export const GRANTS = [
  { key: 'categorical', name: "使途限定補助金", money: true, strings: 'tight', text: "限られた目的のための資金で、条件がつく" },
  { key: 'block', name: "包括補助金", money: true, strings: 'loose', text: "広い分野のための資金で、使い方は州が決める" },
  { key: 'mandate', name: "財源の伴わない義務付け", money: false, strings: 'order', text: "資金の裏づけがない要求" },
];
export const GRANT_RUN = RUN.grants / GRANTS.length;
export const grantAt = s => { const c = clk(s, 'grants') % RUN.grants, k = Math.floor(c / GRANT_RUN); return { k, u: (c - k * GRANT_RUN) / GRANT_RUN }; };

// ---------- 1.8 McCulloch v. Maryland (1819) ----------
export const MCC = { year: 1819, vote: 'unanimous', pillars: ["租税を課し徴収する", "借入れを行う", "通商を規制する", "軍隊を編成し維持する"] };
export const mccU = u => ({ bank: smooth(0.04, 0.34, u), tax: smooth(0.42, 0.62, u), bounce: smooth(0.62, 0.74, u), out: smooth(0.9, 1, u) });

// ---------- 1.8 the commerce clause: Raich (2005) stands on it, Lopez (1995) falls ----------
export const COM = [
  { key: 'raich', name: "規制物質法", case: "Gonzales v. Raich", year: 2005, vote: '6–3', holds: true, why: "マリフアナの栽培は、全体として見れば全国市場に影響する経済活動である" },
  { key: 'lopez', name: "学校区域銃器禁止法（1990年）", case: "United States v. Lopez", year: 1995, vote: '5–4', holds: false, why: "学校の近くで銃を携帯することは、州際通商に実質的な影響を与える経済活動ではない" },
];
export const comAt = s => { const c = clk(s, 'commerce') % RUN.commerce, h = RUN.commerce / 2, k = c < h ? 0 : 1; return { k, u: (c - k * h) / h }; };

// ---------- 1.9 dual to cooperative federalism ----------
export const cakeW = u => smooth(0.15, 0.45, u) * (1 - smooth(0.7, 0.95, u));   // 0 layer cake → 1 marble cake
