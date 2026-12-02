// Training: every number the pages quote and the figure draws. Training science is the standard textbook account
// (components of fitness, principles of training, FITT, methods, periodization); the resistance-training ranges are
// the NSCA's (Essentials of Strength Training and Conditioning, 4th ed.); activity guidelines are the WHO's (2020).
// The athlete profile, the fitness response, the plans, the heart-rate traces and the season are hypothetical or
// illustrative, and the text says so. Each scene reads one clock (seconds).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { components: 22, overload: 16, fitt: 16, zones: 16, methods: 15, circuit: 16, period: 16, warm: 16, benefits: 14, heart: 12, groups: 15 };
export const STILL = { components: 1, overload: 13.5, fitt: 12, zones: 12, methods: 6, circuit: 3, period: 9, warm: 9, benefits: 12, heart: 3, groups: 7 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const f = (x, n = 0) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);

// ---------- components of fitness; score: a hypothetical soccer midfielder's profile out of 10 ----------
export const COMPONENTS = [
  { key: 'cardio', name: "Sức bền tim hô hấp", kind: 'health', is: "cung cấp oxygen cho các cơ đang làm việc trong thời gian dài", test: "bài kiểm tra thể lực nhiều chặng", score: 9 },
  { key: 'strength', name: "Sức mạnh cơ", kind: 'health', is: "lực lớn nhất mà một cơ có thể tạo ra một lần", test: "mức tối đa một lần nâng (1RM)", score: 6 },
  { key: 'mendure', name: "Sức bền cơ", kind: 'health', is: "lặp lại các lần co cơ mà không mệt", test: "chống đẩy hoặc gập bụng trong 60 s", score: 8 },
  { key: 'flex', name: "Độ linh hoạt", kind: 'health', is: "tầm vận động tại một khớp", test: 'sit-and-reach', score: 5 },
  { key: 'bodycomp', name: "Thành phần cơ thể", kind: 'health', is: "tỉ lệ khối mỡ và khối nạc", test: "đo độ dày nếp da hoặc trở kháng sinh học", score: 7 },
  { key: 'agility', name: "Sự nhanh nhẹn", kind: 'skill', is: "đổi hướng nhanh trong khi vẫn kiểm soát", test: "bài chạy nhanh nhẹn Illinois", score: 8 },
  { key: 'balance', name: "Cân", kind: 'skill', is: "giữ khối tâm trên diện tích chân đế", test: "đứng một chân như cò", score: 6 },
  { key: 'coord', name: "Quan hệ ngang hàng", kind: 'skill', is: "cử động các bộ phận cơ thể nhịp nhàng với nhau", test: "ném bóng vào tường bằng hai tay luân phiên", score: 7 },
  { key: 'power', name: "Công suất", kind: 'skill', is: "sức mạnh tạo ra nhanh (lực × tốc độ)", test: "bật nhảy thẳng đứng", score: 6 },
  { key: 'reaction', name: "Thời gian phản ứng", kind: 'skill', is: "thời gian từ một kích thích đến lúc bắt đầu phản ứng", test: "thả thước", score: 7 },
  { key: 'speed', name: "Tốc độ", kind: 'skill', is: "di chuyển cơ thể hoặc một bộ phận nhanh chóng", test: "chạy nước rút 30 m", score: 7 },
];

// ---------- principles of training; an illustrative fitness response (a fitness–fatigue model) ----------
export const PRINCIPLES = [
  { key: 'spec', name: "Tính đặc hiệu", is: "sự thích nghi phù hợp với bài tập: hệ năng lượng, các cơ và động tác được dùng" },
  { key: 'prog', name: "Tiến trình", is: "tăng tải dần khi cơ thể thích nghi" },
  { key: 'over', name: "Quá tải", is: "làm việc nặng hơn mức cơ thể quen, về tần suất, cường độ hoặc thời gian" },
  { key: 'rev', name: "Tính thuận nghịch", is: "ngừng tập thì các thích nghi bị mất (mất thích nghi)" },
  { key: 'var', name: "Sự đa dạng", is: "thay đổi các buổi tập để giữ động cơ và tránh quá tải" },
  { key: 'rec', name: "Phục hồi", is: "sự thích nghi xảy ra trong thời gian nghỉ giữa các buổi tập" },
];
export const FF = { gain: 0.1, tauFit: 6, cost: 0.18, tauFat: 1.2 };        // illustrative constants, days
export const SESSIONS = [0, 2, 4, 6, 8, 10, 12].map((d, i) => ({ d, w: 1 + 0.15 * i }));   // progressive overload
export const STOP = 14, DAYS = 26;
export const perfAt = t => 1 + SESSIONS.reduce((a, { d, w }) => t < d ? a : a + w * (FF.gain * Math.exp(-(t - d) / FF.tauFit) - FF.cost * Math.exp(-(t - d) / FF.tauFat)), 0);

// ---------- FITT: two hypothetical weekly plans ----------
export const WEEK = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
export const PLAN_A = { name: "lúc mới bắt đầu", days: [1, 0, 1, 0, 1, 0, 0], min: 30, hr: [60, 70], type: 'brisk walking and easy cycling' };
export const PLAN_B = { name: "tám tuần sau", days: [1, 1, 0, 1, 0, 1, 0], min: 40, hr: [70, 80], type: 'running, with one interval session' };
export const weekMin = p => p.days.reduce((a, d) => a + d, 0) * p.min;
export const sessions = p => p.days.reduce((a, d) => a + d, 0);

// ---------- heart-rate zones by the Karvonen method (a hypothetical 17-year-old) ----------
export const AGE = 17, HR_REST = 60;
export const HR_MAX = 220 - AGE, HRR = HR_MAX - HR_REST;
export const karvonen = p => HR_REST + p * HRR;
export const TARGET = [0.6, 0.8];
export const ZONES = [
  { p: [0.5, 0.6], name: "rất nhẹ: hồi phục" }, { p: [0.6, 0.7], name: "nhẹ: nền tảng hiếu khí" }, { p: [0.7, 0.8], name: "vừa: thể lực hiếu khí" },
  { p: [0.8, 0.9], name: "nặng: quanh ngưỡng lactate" }, { p: [0.9, 1.0], name: "tối đa: kị khí, những nỗ lực ngắn" },
];
export const pctMax = p => p * HR_MAX;                                     // the simpler %HRmax method, for comparison
export const ZRUN = 40;                                                    // minutes on the graph
export const hrAt = t => { const aim = karvonen(0.72); return HR_REST + 25 + (aim - HR_REST - 25) * (1 - Math.exp(-t / 3)) + 3 * Math.sin(2 * Math.PI * t / 8) * smooth(0, 6, t); };

// ---------- training methods: intensity (% of max) against time (minutes) ----------
export const MRUN = 30;
export const METHODS = [
  { key: 'continuous', name: "Liên tục", is: "làm việc đều, vừa phải trong 20 phút trở lên", f: () => 65 },
  { key: 'interval', name: "Khoảng", is: "các đợt làm việc nặng xen nghỉ có kế hoạch: ở đây 3 phút tập, 2 phút nghỉ", f: t => (t % 5) < 3 ? 90 : 40 },
  { key: 'fartlek', name: "Fartlek", is: "“chơi tốc độ”: thay đổi nhịp độ không có kế hoạch trên địa hình đa dạng", f: t => 68 + 12 * Math.sin(2 * Math.PI * t / 7) + 8 * Math.sin(2 * Math.PI * t / 2.3) },
];
export const RESIST = [
  { goal: "Sức mạnh", reps: "6 hoặc ít hơn", load: "85% của 1RM hoặc hơn", sets: '2–6', rest: "2–5 phút" },
  { goal: "Phì đại cơ", reps: '6–12', load: "67–85% của 1RM", sets: '3–6', rest: "30–90 s" },
  { goal: "Sức bền cơ", reps: "12 hoặc nhiều hơn", load: "67% của 1RM hoặc thấp hơn", sets: '2–3', rest: "30 s hoặc ít hơn" },
];
export const ONE_RM = 100, LOAD_PCT = 85;                                  // kg; a hypothetical squat
export const LOAD_KG = ONE_RM * LOAD_PCT / 100;
export const STATIONS = ["Squat", 'Push-ups', 'Step-ups', "Tấm ván", "Burpee", "Lunge", 'Sit-ups', "Nhảy dây"];
export const WORK_S = 30, REST_S = 15, LAPS = 3;
export const CIRCUIT_MIN = STATIONS.length * LAPS * (WORK_S + REST_S) / 60;

// ---------- periodization: one season of 52 weeks (illustrative) ----------
export const WEEKS = 52;
export const PHASES = [
  { key: 'gen', name: "Chuẩn bị chung", from: 0, to: 14, does: "khối lượng cao, cường độ thấp hơn: xây nền hiếu khí và sức mạnh chung" },
  { key: 'specp', name: "Chuẩn bị chuyên biệt", from: 14, to: 26, does: "nhiều bài đặc thù môn thể thao hơn; cường độ tăng khi khối lượng bắt đầu giảm" },
  { key: 'comp', name: "Cạnh tranh", from: 26, to: 46, does: "cường độ cao, khối lượng thấp hơn; giảm tải trước cuộc thi chính" },
  { key: 'trans', name: "Chuyển tiếp", from: 46, to: 52, does: "nghỉ chủ động: hồi phục về thể chất và tinh thần" },
];
export const PEAK_WEEK = 44;
export const volAt = w => w < 46 ? 0.9 - 0.35 * smooth(10, 30, w) - 0.25 * Math.exp(-((w - PEAK_WEEK + 0.5) ** 2) / 2) : 0.3;
export const intAt = w => w < 46 ? 0.35 + 0.5 * smooth(8, 30, w) : 0.25;
export const phaseAt = w => PHASES.find(p => w >= p.from && w < p.to) ?? PHASES[3];

// ---------- a session: warm-up, main set, cool-down (heart rate, illustrative) ----------
export const SESSION = [{ key: 'wu', name: "Khởi động", from: 0, to: 12 }, { key: 'main', name: "Phần chính của buổi tập", from: 12, to: 48 }, { key: 'cd', name: "Thả lỏng", from: 48, to: 60 }];
export const sessHr = t => t < 12 ? 75 + 65 * smooth(0, 12, t) : t < 48 ? 150 + 18 * Math.sin(2 * Math.PI * (t - 12) / 12) ** 2 : 150 - 60 * smooth(48, 60, t);

// ---------- benefits: WHO (2020) guidelines and a hypothetical week of moderate activity ----------
export const WHO = {
  adults: { moderate: [150, 300], vigorous: [75, 150], strength: 2 },
  youth: { daily: 60, vigorousDays: 3 },
  older: { balanceDays: 3 },
};
export const ACTIVE = [30, 0, 30, 30, 0, 30, 30];                         // minutes of moderate activity each day
export const ACTIVE_TOT = ACTIVE.reduce((a, b) => a + b, 0);
export const cumAt = d => { let s = 0; for (let i = 0; i < ACTIVE.length; i++) s += ACTIVE[i] * Math.min(Math.max(d - i, 0), 1); return s; };

// ---------- the trained heart: the same cardiac output from fewer, bigger beats (hypothetical values) ----------
export const HEARTS = [
  { key: 'untrained', name: "Chưa được luyện tập", hr: 70, sv: 72 },
  { key: 'trained', name: "Đã được luyện sức bền", hr: 50, sv: 100 },
];
export const Q = h => h.hr * h.sv / 1000;                                 // L/min
export const beatsIn = (h, s) => h.hr * s / 60;                            // whole beats per RUN.heart, so the loop closes

// ---------- HL: prescribing for specific groups ----------
export const GROUPS = [
  { key: 'youth', name: "Trẻ em và thanh thiếu niên (5–17)", scale: 0.72, rx: `trung bình ${WHO.youth.daily} phút mỗi ngày hoạt động mức vừa đến mạnh; hoạt động mạnh và hoạt động tăng cường cơ và xương ít nhất ${WHO.youth.vigorousDays} ngày mỗi tuần` },
  { key: 'older', name: "Người lớn tuổi (65+)", scale: 0.96, rx: `như người lớn, cộng thêm bài tập thăng bằng và sức mạnh ít nhất ${WHO.older.balanceDays} ngày mỗi tuần để phòng ngã` },
  { key: 'chronic', name: "Người trưởng thành mắc bệnh mạn tính", scale: 1, rx: "được sàng lọc trước; bắt đầu thấp và tăng chậm; cường độ theo RPE hoặc bài kiểm tra nói chuyện nếu thuốc làm thay đổi nhịp tim" },
];
export const BORG = [6, 20];
