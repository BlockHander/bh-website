// Mental and physical health: every number the pages quote and the figure draws. Diagnostic rules are DSM-5-TR's
// (American Psychiatric Association, 2022); life-change units are Holmes and Rahe's Social Readjustment Rating Scale
// (1967); the 24 strengths are Peterson and Seligman's VIA classification (2004); the effect size is Smith and Glass's
// meta-analysis (1977). Curves of resistance, mood, anxiety and recovery are illustrative shapes, and the text says so.
// Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
const bump = (a, b, c, d, t) => smooth(a, b, t) * (1 - smooth(c, d, t));   // up over a→b, down over c→d
export const RUN = { gas: 20, stressors: 18, coping: 18, strengths: 24, bounce: 20, shelf: 30, ds: 18, synapse: 12, mood: 20, anxiety: 20, clusters: 30, talk: 12, abc: 20, outcome: 14 };
export const STILL = { gas: 13, stressors: 13, coping: 12, strengths: 18, bounce: 16, shelf: 13.5, ds: 12, synapse: 3.5, mood: 16, anxiety: 16, clusters: 13.5, talk: 4, abc: 15, outcome: 9 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);

// ---------- 5.1 general adaptation syndrome (Selye): an illustrative shape ----------
// resistance to stress against time: normal before the stressor; it drops in the alarm reaction, rises above normal
// in resistance, and falls below normal in exhaustion if the stressor goes on.
export const GAS = { T: 10, on: 1, alarm: 3, resist: 7, normal: 3, low: 2.2, high: 4.5, end: 1 };
export const gasR = t => GAS.normal - (GAS.normal - GAS.low) * smooth(GAS.on, 1.6, t) * (1 - smooth(1.6, GAS.alarm, t))
  + (GAS.high - GAS.normal) * smooth(1.6, GAS.alarm, t) - (GAS.high - GAS.end) * smooth(GAS.resist, 9.5, t);
export const gasT = u => GAS.T * smooth(0.04, 0.84, u);
export const PHASES = [
  { key: 'alarm', name: "Giai đoạn báo động", from: GAS.on, to: GAS.alarm, text: "hệ thần kinh giao cảm huy động cơ thể; sức đề kháng giảm xuống rồi tăng vọt" },
  { key: 'resist', name: "Điện trở", from: GAS.alarm, to: GAS.resist, text: "hormone căng thẳng vẫn ở mức cao; cơ thể chống đỡ được, ở trên mức bình thường" },
  { key: 'exhaust', name: "Giai đoạn kiệt quệ", from: GAS.resist, to: GAS.T, text: "nguồn dự trữ cạn dần; nguy cơ mắc bệnh tăng lên" },
];
export const phaseAt = t => t < GAS.on ? null : PHASES.find(p => t < p.to) || PHASES[2];

// ---------- 5.1 stressors: a catastrophe, life changes (Holmes & Rahe, 1967: life-change units), daily hassles ----------
// the scale's 43 events run from 100 (death of a spouse) down to 11 (minor violations of the law)
export const SRRS = [
  { ev: "Người phối ngẫu qua đời", lcu: 100 },
  { ev: "Ly hôn", lcu: 73 },
  { ev: "Kết hôn", lcu: 50, good: true },
  { ev: "Thành tích cá nhân xuất sắc", lcu: 28, good: true },
  { ev: "Đổi chỗ ở", lcu: 20 },
  { ev: "Kỳ nghỉ", lcu: 13, good: true },
];
export const SRRS_N = 43;
export const LIFE = [0, 2, 4];                          // the three life changes the figure stacks (indices in SRRS)
export const HASSLES = ['traffic', "mất điện thoại", "xếp hàng dài", 'noise', "xe buýt đến trễ", 'chores', "một cuộc cãi vã", "một hạn chót", "máy tính chạy chậm", 'bills', "cảm lạnh", "căn phòng đông đúc"];
export const strU = u => ({ cat: smooth(0.04, 0.2, u), life: LIFE.map((_, i) => smooth(0.22 + 0.1 * i, 0.3 + 0.1 * i, u)), hass: HASSLES.map((_, i) => smooth(0.52 + 0.025 * i, 0.56 + 0.025 * i, u)), out: smooth(0.9, 1, u) });

// ---------- 5.1 coping: three responses to the same stressor ----------
export const COPE = [
  { key: 'problem', name: "Đối phó tập trung vào vấn đề", act: "thay đổi chính tác nhân gây căng thẳng", ex: "lập kế hoạch học cho kỳ thi" },
  { key: 'emotion', name: "Đối phó tập trung vào cảm xúc", act: "thay đổi phản ứng với nó", ex: "tập thể dục, đánh giá lại, đi dạo" },
  { key: 'tend', name: "Chăm sóc và kết bạn", act: "tìm đến người khác để được hỗ trợ", ex: "gọi bạn bè, chăm sóc người khác" },
];
// hit: the stressor arrives and distress rises; act: the coping works; out: everything resets
export const copeU = u => ({ hit: smooth(0.04, 0.22, u), act: smooth(0.32, 0.62, u), out: smooth(0.88, 1, u) });
export const DISTRESS = { peak: 1, after: 0.35 };       // gauge heights, illustrative
export const distress = u => { const p = copeU(u); return (DISTRESS.peak * p.hit - (DISTRESS.peak - DISTRESS.after) * p.act) * (1 - p.out); };

// ---------- 5.2 the VIA classification: 6 virtues, 24 character strengths (Peterson & Seligman, 2004) ----------
export const VIRTUES = [
  { name: "Trí tuệ", strengths: ['creativity', 'curiosity', 'judgment', "yêu thích học hỏi", 'perspective'] },
  { name: "Dũng cảm", strengths: ['bravery', 'perseverance', 'honesty', 'zest'] },
  { name: "Nhân ái", strengths: ['love', 'kindness', "trí tuệ xã hội"] },
  { name: "Công bằng", strengths: ['teamwork', 'fairness', 'leadership'] },
  { name: "Điều độ", strengths: ['forgiveness', 'humility', 'prudence', 'self-regulation'] },
  { name: "Siêu việt", strengths: ["trân trọng cái đẹp", 'gratitude', 'hope', 'humor', 'spirituality'] },
];
export const N_STRENGTHS = VIRTUES.reduce((a, v) => a + v.strengths.length, 0);   // 24
export const STRENGTH_LIST = VIRTUES.flatMap((v, i) => v.strengths.map((s, j) => ({ s, v: i, j })));
// strengths drop in one by one over most of the run, then the stacks hold and clear
export const strengthCount = u => (1 - smooth(0.92, 1, u)) * N_STRENGTHS * smooth(0.02, 0.8, u);

// ---------- 5.2 after adversity: three illustrative trajectories of everyday functioning ----------
export const BOUNCE = { T: 10, event: 1, base: 3.5 };
export const TRAJ = [
  { key: 'resilience', name: "Khả năng phục hồi tâm lý", fn: t => BOUNCE.base - 0.6 * bump(BOUNCE.event, 1.4, 1.6, 3, t) },
  { key: 'recovery', name: "Phục hồi", fn: t => BOUNCE.base - 2.3 * bump(BOUNCE.event, 1.8, 2.5, 8, t) },
  { key: 'growth', name: "Phát triển sau sang chấn", fn: t => BOUNCE.base - 1.5 * bump(BOUNCE.event, 1.6, 2.2, 5.5, t) + 1.2 * smooth(4.5, 8.5, t) },
];
export const bounceT = u => BOUNCE.T * smooth(0.04, 0.84, u);

// ---------- 5.3, 5.4 the DSM-5-TR chapters this unit covers, in the manual's order ----------
export const CATS = [
  { key: 'neuro', short: 'neurodevelopmental', name: "Rối loạn phát triển thần kinh", ex: "ADHD, rối loạn phổ tự kỷ" },
  { key: 'schizo', short: "phổ tâm thần phân liệt", name: "Phổ tâm thần phân liệt và các rối loạn loạn thần khác", ex: 'schizophrenia' },
  { key: 'bipolar', short: 'bipolar', name: "Rối loạn lưỡng cực và các rối loạn liên quan", ex: "lưỡng cực I, lưỡng cực II" },
  { key: 'dep', short: 'depressive', name: "Rối loạn trầm cảm", ex: "rối loạn trầm cảm nặng, rối loạn trầm cảm dai dẳng" },
  { key: 'anx', short: 'anxiety', name: "Rối loạn lo âu", ex: "ám ảnh sợ đặc hiệu, lo âu xã hội, rối loạn hoảng sợ, chứng sợ khoảng rộng, GAD" },
  { key: 'ocd', short: 'obsessive-compulsive', name: "Rối loạn ám ảnh cưỡng chế và các rối loạn liên quan", ex: "OCD, rối loạn tích trữ" },
  { key: 'trauma', short: "sang chấn và tác nhân gây căng thẳng", name: "Rối loạn liên quan đến sang chấn và căng thẳng", ex: 'PTSD' },
  { key: 'dissoc', short: 'dissociative', name: "Rối loạn phân ly", ex: "mất trí nhớ phân ly, rối loạn nhận dạng phân ly" },
  { key: 'eat', short: "ăn uống", name: "Rối loạn ăn uống", ex: "chán ăn tâm thần, cuồng ăn tâm thần, rối loạn ăn uống vô độ" },
  { key: 'pers', short: 'personality', name: "Rối loạn nhân cách", ex: "mười rối loạn, chia thành nhóm A, B và C" },
];
export const CAT_RUN = RUN.shelf / CATS.length;
export const catAt = s => { const c = clk(s, 'shelf') % RUN.shelf, k = Math.floor(c / CAT_RUN); return { k, u: (c - k * CAT_RUN) / CAT_RUN }; };
export const DSM = { ed: 'DSM-5-TR', year: 2022, by: "Hiệp hội Tâm thần học Hoa Kỳ", icd: 'ICD-11', icdBy: "Tổ chức Y tế Thế giới" };

// ---------- 5.3 diathesis–stress: four people, one rising stress (hypothetical units) ----------
export const DIATH = [1, 2, 3, 4];                       // each person's vulnerability
export const THRESH = 5;                                 // where a disorder appears
export const STRESS_MAX = 3.5;
export const stressAt = u => STRESS_MAX * smooth(0.05, 0.7, u) * (1 - smooth(0.88, 1, u));
export const crossed = st => DIATH.filter(d => d + st >= THRESH).length;

// ---------- 5.4, 5.5 a synapse: release, binding, reuptake (and an SSRI blocking reuptake) ----------
export const SYN = { n: 10, receptors: 5, transporters: 2 };
// one molecule's trip, as a fraction of the run: falls to a receptor, binds, leaves, is taken back up
export const synPhase = (c, i) => frac(c / RUN.synapse + i / SYN.n);

// ---------- 5.4 mood over two years: illustrative courses ----------
export const MOOD = { T: 24, band: 1 };
export const mdd = t => -2.6 * bump(3, 5, 8, 10, t) - 2.3 * bump(15, 16.5, 19, 21, t) + 0.25 * Math.sin(t * 1.3);
export const bip = t => 2.6 * bump(3, 4, 6, 7, t) - 2.5 * bump(11, 12.5, 16, 18, t) + 0.25 * Math.sin(t * 1.1);
export const moodT = u => MOOD.T * smooth(0.04, 0.84, u);

// ---------- 5.4, 5.5 anxiety over an hour: escape versus staying (hypothetical ratings, 0–100) ----------
export const ANX = { T: 60, start: 10, escAt: 6, peak: 75 };
export const escape = t => ANX.start + (ANX.peak - ANX.start) * smooth(0, ANX.escAt, t) - (ANX.peak - 5) * smooth(ANX.escAt, ANX.escAt + 3, t);
export const SESSIONS = [80, 60, 42];                    // peak rating in exposure sessions 1, 2, 3
export const expose = (t, k = 0) => ANX.start + (SESSIONS[k] - ANX.start) * smooth(0, 9, t) - (SESSIONS[k] - 20) * smooth(12, 50, t);
export const anxT = u => ANX.T * smooth(0.04, 0.84, u);

// ---------- 5.4 the ten personality disorders, in three clusters ----------
export const CLUSTERS = [
  { key: 'A', name: "Nhóm A", kind: 'odd or eccentric', pds: [["Hoang tưởng", "nghi ngờ và không tin tưởng người khác một cách lan tỏa"], ["Thờ ơ xã hội", "tách rời khỏi các mối quan hệ, cảm xúc hạn chế"], ["Dạng phân liệt", "niềm tin và hành vi kỳ quặc, khó chịu trong các mối quan hệ gần gũi"]] },
  { key: 'B', name: "Nhóm B", kind: 'dramatic, emotional or erratic', pds: [["Chống đối xã hội", "coi thường và xâm phạm quyền của người khác"], ["Ranh giới", "mối quan hệ, hình ảnh bản thân và cảm xúc không ổn định; bốc đồng"], ["Kịch tính", "cảm xúc thái quá và tìm kiếm sự chú ý"], ["Ái kỷ", "tự cao tự đại, cần được ngưỡng mộ, thiếu đồng cảm"]] },
  { key: 'C', name: "Nhóm C", kind: 'anxious or fearful', pds: [["Lẩn tránh", "e dè xã hội, cảm giác thiếu năng lực, sợ bị chỉ trích"], ["Phụ thuộc", "nhu cầu được chăm sóc quá mức"], ['Obsessive-compulsive', "bận tâm với trật tự, chủ nghĩa hoàn hảo và sự kiểm soát"]] },
];
export const PDS = CLUSTERS.flatMap((c, i) => c.pds.map(([name, text]) => ({ name, text, c: i })));   // 10
export const PD_RUN = RUN.clusters / PDS.length;
export const pdAt = s => { const c = clk(s, 'clusters') % RUN.clusters, k = Math.floor(c / PD_RUN); return { k, u: (c - k * PD_RUN) / PD_RUN }; };

// ---------- 5.5 a person-centered exchange: the client speaks, the therapist reflects it back ----------
export const TALK = { n: 6 };                            // words in flight each way
export const talkStep = u => u < 0.45 ? "thân chủ nói" : u < 0.9 ? "nhà trị liệu phản chiếu lại" : "thân chủ nghe thấy, được chấp nhận";

// ---------- 5.5 Ellis's ABC, disputed (an illustrative example) ----------
export const ABC = {
  A: "trượt bài kiểm tra",
  B0: "Mình phải giỏi mọi thứ, nếu không mình là kẻ thất bại",
  B1: "Mình muốn làm tốt; một bài kiểm tra không khiến mình thất bại",
  C0: "tuyệt vọng; bỏ học",
  C1: "thất vọng; thay đổi cách học",
};
export const abcU = u => ({ a: smooth(0.02, 0.1, u), b: smooth(0.1, 0.2, u), c: smooth(0.2, 0.32, u), d: smooth(0.42, 0.58, u), e: smooth(0.6, 0.72, u), out: smooth(0.92, 1, u) });

// ---------- 5.5 does therapy work? Smith & Glass (1977), 375 controlled studies ----------
export const SG = { d: 0.68, studies: 375, year: 1977 };
export const pdf = x => Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI);
// the standard normal CDF (Abramowitz & Stegun 7.1.26 for erf, error under 1.5e-7)
export const cdf = x => { const z = Math.abs(x) / Math.SQRT2, t = 1 / (1 + 0.3275911 * z), y = 1 - t * (0.254829592 + t * (-0.284496736 + t * (1.421413741 + t * (-1.453152027 + t * 1.061405429)))) * Math.exp(-z * z); return 0.5 * (1 + Math.sign(x) * y); };
export const SG_PCT = Math.round(100 * cdf(SG.d));     // 75: the average treated client beats this share of the untreated
export const shiftAt = u => SG.d * smooth(0.08, 0.5, u) * (1 - smooth(0.88, 1, u));
