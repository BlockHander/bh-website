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
  { name: "Delaware", ab: 'DE', date: [1787, 12, 7], seats: 1, vote: 'unanimous' },
  { name: "Pennsylvania", ab: 'PA', date: [1787, 12, 12], seats: 8, vote: '46–23' },
  { name: "New Jersey", ab: 'NJ', date: [1787, 12, 18], seats: 4, vote: 'unanimous' },
  { name: "Georgia", ab: 'GA', date: [1788, 1, 2], seats: 3, vote: 'unanimous' },
  { name: "Connecticut", ab: 'CT', date: [1788, 1, 9], seats: 5, vote: '128–40' },
  { name: "Massachusetts", ab: 'MA', date: [1788, 2, 6], seats: 8, vote: '187–168' },
  { name: "Maryland", ab: 'MD', date: [1788, 4, 28], seats: 6, vote: '63–11' },
  { name: "South Carolina", ab: 'SC', date: [1788, 5, 23], seats: 5, vote: '149–73' },
  { name: "New Hampshire", ab: 'NH', date: [1788, 6, 21], seats: 3, vote: '57–47' },
  { name: "Virginia", ab: 'VA', date: [1788, 6, 25], seats: 10, vote: '89–79' },
  { name: "New York", ab: 'NY', date: [1788, 7, 26], seats: 6, vote: '30–27' },
  { name: "North Carolina", ab: 'NC', date: [1789, 11, 21], seats: 5, vote: null },
  { name: "Rhode Island", ab: 'RI', date: [1790, 5, 29], seats: 1, vote: '34–32' },
];
export const MONTHS = ["Tháng 1", "Tháng 2", "Tháng 3", "Tháng 4", "Tháng 5", "Tháng 6", "Tháng 7", "Tháng 8", "Tháng 9", "Tháng 10", "Tháng 11", "Tháng 12"];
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
export const ART = { need: 13, laws: 9, holdout: "Rhode Island" };
export const artYes = u => Math.min(artVoted(u), 12);   // Rhode Island votes last, and no
export const artVoted = u => Math.floor(smooth(0.08, 0.76, u) * 13.999);   // states that have voted, 0..13

// ---------- 1.5 the Great Compromise ----------
export const compU = u => ({ house: smooth(0.06, 0.4, u), senate: smooth(0.44, 0.62, u), out: smooth(0.9, 1, u) });

// ---------- 1.6 checks and balances, one at a time ----------
// from, to: towers (house, senate, pres, court); vote: what it takes
export const CHECKS = [
  { key: 'veto', name: "Quyền phủ quyết", from: 'pres', to: 'congress', vote: "chỉ một mình tổng thống", text: "Tổng thống phủ quyết một dự luật mà Quốc hội đã thông qua (Điều I, Mục 7)." },
  { key: 'override', name: "Bác bỏ quyền phủ quyết", from: 'congress', to: 'pres', vote: "hai phần ba số thành viên của mỗi viện", text: "Hai phần ba của cả hai viện thông qua dự luật bất chấp quyền phủ quyết." },
  { key: 'confirm', name: "Phê chuẩn", from: 'senate', to: 'court', vote: "đa số Thượng viện", text: "Tổng thống đề cử các thẩm phán; Thượng viện phê chuẩn hoặc bác bỏ họ (Điều II, Mục 2)." },
  { key: 'review', name: "Quyền xem xét tính hợp hiến của tòa án", from: 'court', to: 'congress', vote: "đa số thành viên Tòa án", text: "Tòa án Tối cao bác bỏ một đạo luật vì vi hiến (Marbury v. Madison, 1803)." },
  { key: 'impeach', name: "Luận tội", from: 'house', to: 'pres', vote: "Hạ viện đa số; Thượng viện hai phần ba để cách chức", text: "Hạ viện luận tội bằng đa số; Thượng viện xét xử vụ việc, và hai phần ba số thượng nghị sĩ có mặt kết tội và cách chức." },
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
  { key: 'part', name: "Dân chủ tham gia", who: "công dân tham gia rộng rãi" },
  { key: 'plur', name: "Đa nguyên", who: "các nhóm cạnh tranh ảnh hưởng" },
  { key: 'elite', name: "Tinh hoa", who: "một số ít người có của cải và học vấn" },
];
export const TOKEN_P = 3;                              // seconds per wave of influence; divides RUN.models

// ---------- 1.1 the social contract: consent given, government formed, abused, altered ----------
export const contractU = u => ({ give: smooth(0.02, 0.26, u), abuse: smooth(0.5, 0.6, u), withdraw: smooth(0.66, 0.82, u), reset: smooth(0.88, 1, u) });
export const contractStep = u => u < 0.28 ? "người bị trị đồng thuận: chính quyền được hình thành" : u < 0.5 ? "chính phủ bảo đảm các quyền của họ" : u < 0.66 ? "chính quyền trở nên phá hoại những mục đích ấy" : u < 0.88 ? "nhân dân thay đổi hoặc xóa bỏ nó" : "và thiết lập chính phủ mới";

// ---------- 1.7 the division of powers ----------
export const POWERS = {
  exclusive: ["đúc tiền", "tuyên chiến", "ký kết hiệp ước", "điều tiết thương mại giữa các bang và với nước ngoài"],
  concurrent: ['tax', "vay tiền", "ban hành và thi hành luật", "thành lập tòa án"],
  reserved: ["tổ chức bầu cử", "thành lập chính quyền địa phương", "điều tiết thương mại trong nội bộ bang", "quyền hạn cảnh sát: sức khỏe, an toàn, trường học"],
};
export const levelsU = u => smooth(0.05, 0.55, u) * (1 - smooth(0.88, 1, u));

// ---------- 1.7 fiscal federalism: three ways the national government moves states ----------
export const GRANTS = [
  { key: 'categorical', name: "Khoản trợ cấp có mục đích cụ thể", money: true, strings: 'tight', text: "tiền cho một mục đích hẹp, kèm điều kiện" },
  { key: 'block', name: "Khoản trợ cấp tổng hợp", money: true, strings: 'loose', text: "tiền cho một lĩnh vực rộng; bang quyết định cách thực hiện" },
  { key: 'mandate', name: "Nghĩa vụ bắt buộc không kèm kinh phí", money: false, strings: 'order', text: "một yêu cầu không đi kèm tiền" },
];
export const GRANT_RUN = RUN.grants / GRANTS.length;
export const grantAt = s => { const c = clk(s, 'grants') % RUN.grants, k = Math.floor(c / GRANT_RUN); return { k, u: (c - k * GRANT_RUN) / GRANT_RUN }; };

// ---------- 1.8 McCulloch v. Maryland (1819) ----------
export const MCC = { year: 1819, vote: 'unanimous', pillars: ["đánh và thu thuế", "vay tiền", "điều tiết thương mại", "tuyển mộ và duy trì quân đội"] };
export const mccU = u => ({ bank: smooth(0.04, 0.34, u), tax: smooth(0.42, 0.62, u), bounce: smooth(0.62, 0.74, u), out: smooth(0.9, 1, u) });

// ---------- 1.8 the commerce clause: Raich (2005) stands on it, Lopez (1995) falls ----------
export const COM = [
  { key: 'raich', name: "Controlled Substances Act", case: "Gonzales v. Raich", year: 2005, vote: '6–3', holds: true, why: "trồng cần sa là hoạt động kinh tế mà xét tổng thể, tác động đến thị trường quốc gia" },
  { key: 'lopez', name: "Gun-Free School Zones Act (1990)", case: "United States v. Lopez", year: 1995, vote: '5–4', holds: false, why: "mang súng gần trường học không phải là hoạt động kinh tế tác động đáng kể đến thương mại giữa các bang" },
];
export const comAt = s => { const c = clk(s, 'commerce') % RUN.commerce, h = RUN.commerce / 2, k = c < h ? 0 : 1; return { k, u: (c - k * h) / h }; };

// ---------- 1.9 dual to cooperative federalism ----------
export const cakeW = u => smooth(0.15, 0.45, u) * (1 - smooth(0.7, 0.95, u));   // 0 layer cake → 1 marble cake
