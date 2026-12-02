// Securing spaces: every number the pages quote and the figure draws. People walk by keyframes ([t, x, y] in a
// scene's own plan units), doors open by keyframes, and every rating, total and flag is computed here, never typed.
// Every organization, person, badge, log and dollar figure is hypothetical and says so. Each scene reads one clock
// (seconds) through T(s, key), its time within its own loop; with reduced motion each holds its still (STILL).

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
// up from a to b, back down from c to d: 0 at both ends of the loop, so it closes
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);

export const RUN = { plan: 24, planrisk: 24, plandetect: 24, pressure: 21, foes: 20, phases: 30, triple: 16, matrix: 20, respond: 20, cia: 18, grid: 18, rings: 20, door: 20, snoop: 18, ports: 18, desk: 16, site: 24, doorlog: 16 };
export const STILL = { plan: 7.0, planrisk: 7.0, plandetect: 17.0, pressure: 13.5, foes: 9.5, phases: 19.5, triple: 5.6, matrix: 17, respond: 17, cia: 3.5, grid: 2.5, rings: 15, door: 6.8, snoop: 4, ports: 8.5, desk: 12, site: 11, doorlog: 14 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);

// a walk or a door by keyframes [t, …values]: linear between keys, held before the first and after the last
export function kf(keys, t) {
  if (t <= keys[0][0]) return keys[0].slice(1);
  for (let i = 1; i < keys.length; i++) if (t <= keys[i][0]) { const [a, b] = [keys[i - 1], keys[i]], u = (t - a[0]) / (b[0] - a[0]); return a.slice(1).map((v, j) => v + (b[j + 1] - v) * u); }
  return keys[keys.length - 1].slice(1);
}
// which segment of a cycle of n equal steps the time t is in, and how far through it (0..1)
export const step = (t, run, n) => { const per = run / n, k = Math.min(n - 1, Math.floor(t / per)); return { k, w: (t - k * per) / per }; };

// ---------- the office floor plan (hypothetical), in plan units: x east, y north ----------
// walls as segments, with gaps left for the entrance, the badge door, the server room door and the back exit
export const WALLS = [
  [[-9, -5.5], [-7.2, -5.5]], [[-5.8, -5.5], [9, -5.5]], [[-9, 5.5], [9, 5.5]], [[-9, -5.5], [-9, 5.5]],
  [[9, -5.5], [9, -0.6]], [[9, 0.6], [9, 5.5]],
  [[-4, -5.5], [-4, -3.2]], [[-4, -2.2], [-4, 3]], [[-4, 4], [-4, 5.5]], [[-9, 0.5], [-4, 0.5]],
  [[4, -5.5], [4, -1]], [[4, 1], [4, 5.5]],
  [[4, 1], [6, 1]], [[7, 1], [9, 1]], [[4, -1], [5.5, -1]], [[6.5, -1], [9, -1]],
];
export const ROOMS = [['lobby', -6.5, -4.3], ["phòng nghỉ", -6.5, 3.2], ["văn phòng mở", 0, 4.6], ['hallway', 7.6, 0], ["phòng máy chủ", 6.4, 4.7], ["phòng hồ sơ", 7.4, -4.6]];
export const DESKS = [[-2, -3.6], [0.6, -3.6], [-2, -0.2], [0.6, -0.2], [-2, 3.2], [0.6, 3.2]];
export const RECEPTION = [-6.6, -1.4];
export const RACKS = [[7.2, 4.4], [8.2, 4.4]];
// the badge door (hinge, leaf along +y) and the server room door (hinge, leaf along +x)
export const D1 = { hinge: [-4, -3.2], len: 1 }, D2 = { hinge: [6, 1], len: 1 };
export const READER = [-4.35, -2.0];

// the opener: an employee badges in; an adversary follows through before the door shuts, crosses the office, and
// walks through the unlocked server room door off an unwatched hallway
export const EMP = [[0, -6.5, -8.6], [3, -6.4, -5.0], [5, -4.7, -2.7], [5.9, -4.7, -2.7], [6.9, -3.3, -2.7], [8.4, -2.0, -2.7], [22.6, -2.0, -2.7]];
export const ADV = [[0, -7.4, -9.6], [3.6, -6.9, -5.2], [5.9, -5.5, -2.9], [7.3, -3.3, -2.5], [9.6, -1.0, -1.6], [12.0, 4.6, 0], [13.5, 6.5, 0], [14.6, 6.5, 1.6], [16.2, 7.0, 3.1], [22.6, 7.0, 3.1]];
export const D1_OPEN = [[0, 0], [5.9, 0], [6.4, 1], [7.6, 1], [8.2, 0]];      // 0 shut, 1 open (90°)
export const D2_OPEN = [[0, 0], [14.0, 0], [14.5, 1], [22.6, 1], [23.4, 0]];
export const PLAN_FADE = [0.4, 22.8];                                     // the people walk in after this and fade out before that
export const planPhase = t => t < 5.9 ? "kẻ tấn công bám theo một nhân viên tới cửa quẹt thẻ" : t < 8.2 ? "bám đuôi: qua cửa quẹt thẻ trước khi nó đóng lại"
  : t < 14 ? "băng qua văn phòng tới một hành lang không ai trông" : t < 16.2 ? "cửa phòng máy chủ không có khóa" : "tại các máy chủ: truy cập vật lí";
export const inServerRoom = ([x, y]) => x > 4 && y > 1;

// detection (2.4): cameras with their view cones on the floor, a motion sensor in the server room, two guards
// cam: [x, y, aim (degrees, 0 = east, counterclockwise), half-angle, range]
export const CAMS = [["camera lối vào", -8.6, 0.1, -62, 26, 6.6], ["camera cửa sau", 4.4, -0.6, 8, 22, 5.2], ["camera phòng máy chủ", 8.6, 5.1, -146, 30, 5.6]];
export const inCam = (c, [x, y]) => { const [, cx, cy, aim, half, range] = c, dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy); if (d > range || d < 1e-6) return false; let a = Math.atan2(dy, dx) * 180 / Math.PI - aim; a = ((a + 540) % 360) - 180; return Math.abs(a) <= half; };
export const MOTION = [4.5, 5.0];
export const GUARD = [-5.0, -4.6];                                         // stationary, where traffic funnels in
export const PATROL = { x: 10.4, y: 7.0 };                                 // the patrolling guard's lap around the outside, once a loop
export function patrolAt(t) {
  const { x, y } = PATROL, L = 4 * (x + y), d = frac(t / RUN.plan) * L;
  const legs = [[[-x, -y], [x, -y]], [[x, -y], [x, y]], [[x, y], [-x, y]], [[-x, y], [-x, -y]]];
  let r = d;
  for (const [a, b] of legs) { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (r <= l) return [a[0] + (b[0] - a[0]) * r / l, a[1] + (b[1] - a[1]) * r / l]; r -= l; }
  return [-x, -y];
}
// when the motion sensor fires and the server room camera confirms it
export const T_MOTION = ADV.find(([, x, y]) => inServerRoom([x, y]))[0];
export const T_VERIFY = T_MOTION + 1.2;
// the camera-watched moments of the adversary's walk, sampled every 0.1 s
export const camSeen = c => { const out = []; for (let t = 0; t <= RUN.plan; t += 0.1) if (t > PLAN_FADE[0] && t < PLAN_FADE[1] && inCam(c, kf(ADV, t))) out.push(+t.toFixed(1)); return out; };

// 2.2.C: the three CED examples of physical risk, placed in this office
export const PRISK = [['high', "phòng máy chủ", "dữ liệu khách hàng trên các máy chủ trong một phòng không có khóa, cạnh một hành lang không được giám sát"],
  ['moderate', 'reception', "máy tính của lễ tân: ngoài cửa quẹt thẻ, trên Wi-Fi nội bộ, cổng USB để hở"],
  ['low', "văn phòng mở", "các laptop không có dữ liệu nhạy cảm, để trên bàn giờ ăn trưa, bên trong cửa quẹt thẻ, không có khóa cáp"]];

// ---------- 2.1 social engineering: one message, seven principles (hypothetical) ----------
export const PRESSURE = [
  ['pretexting', "Chào bạn, mình là Dana ở bộ phận hỗ trợ CNTT. Tuần này chúng mình sẽ chuyển", "một lý do đáng tin để liên hệ với bạn"],
  ['', "toàn bộ hộp thư sang một máy chủ mới.", ''],
  ['familiarity', "Mình với bạn gặp nhau ở bữa trưa nghỉ hưu của anh Sam, nhớ không?", "giả vờ quen biết bạn, để mượn lòng tin"],
  ['authority', "Giám đốc thông tin đã ra lệnh chuyển.", "một người có quyền lực với bạn"],
  ['consensus', "Mọi người khác trên tầng của bạn đã làm xong rồi.", "áp lực xã hội: “ai cũng đang làm”"],
  ['scarcity', "Tuần này chỉ còn 10 suất chuyển.", "số lượng có hạn"],
  ['urgency', "Hãy trả lời kèm mật khẩu của bạn trước 3 giờ chiều hôm nay,", "một thời hạn buộc phải quyết định nhanh"],
  ['intimidation', "nếu không tài khoản của bạn sẽ bị khóa và báo cho bộ phận nhân sự.", "hậu quả tiêu cực nếu bạn từ chối"],
];
export const CUES = PRESSURE.map((p, i) => [i, p[0]]).filter(([, k]) => k);
export const pressureAt = t => { const { k, w } = step(t, RUN.pressure, CUES.length); return { k, line: CUES[k][0], w, on: gb(w, 0.04, 0.18, 0.9, 1) }; };

// ---------- 2.1 types of adversaries ----------
export const FOES = [
  ["script kiddie", "lòng tham hoặc sự công nhận", "chạy các công cụ do người khác viết mà không hiểu chúng"],
  ['hacktivist', "một mục đích xã hội, chính trị hoặc cá nhân", "tin rằng mục đích biện minh cho phương pháp phi pháp"],
  ['insider', "lòng tham hoặc sự trả thù; có thể bị tuyển mộ", "đã có sẵn thông tin đăng nhập và quyền truy cập hợp pháp"],
  ['cyberterrorist', "chính trị hoặc niềm tin", "gây gián đoạn cả cộng đồng: lưới điện, nhà máy nước"],
  ["tổ chức tội phạm xuyên quốc gia", "lợi ích tài chính", "ransomware, và tài sản trí tuệ bị đánh cắp để bán"],
];
export const foesAt = t => { const { k, w } = step(t, RUN.foes, FOES.length); return { k, w, on: gb(w, 0.05, 0.2, 0.88, 1) }; };

// ---------- 2.1 the phases of a cyberattack, on a small network (hypothetical) ----------
export const PHASES = [
  ['reconnaissance', "thu thập thông tin, thường là OSINT: có sẵn công khai"],
  ["truy cập ban đầu", "một chỗ đứng trên một máy tính: một thư lừa đảo hoặc một mật khẩu yếu"],
  ['persistence', "một trojan truy cập từ xa gọi về qua C2"],
  ["di chuyển ngang", "chuyển sang các tài khoản và máy tính có nhiều đặc quyền hơn"],
  ["thực hiện hành động", "thu thập dữ liệu mục tiêu và đánh cắp nó ra ngoài"],
  ["né tránh phát hiện", "sửa nhật ký và xóa những gì đã cài"],
];
export const NETP = {
  at: { X: [-8, 0], F: [-3.6, 0], W: [-0.6, 2.4], W2: [-0.6, -2.4], A: [3, 2.6], D: [3.2, -2.2], L: [6.6, 0] },
  links: [['X', 'F'], ['F', 'W'], ['F', 'W2'], ['W', 'A'], ['W', 'W2'], ['W2', 'D'], ['A', 'D'], ['A', 'L'], ['D', 'L']],
  kind: { X: 'laptop', W: 'laptop', W2: 'laptop', A: 'server', D: 'server', L: 'server' },
};
export const NAMES_P = { X: "Đối thủ", F: "Bộ định tuyến", W: "Máy trạm", W2: "Máy trạm", A: "Máy chủ quản trị", D: "Máy chủ dữ liệu", L: "Máy chủ nhật ký" };
export const LOGS = ["09:14 login jdoe workstation", "09:16 new service: updater", "09:21 admin login from workstation", "09:30 4.1 GB read on data server"];
export const phasesAt = t => { const { k, w } = step(t, RUN.phases, PHASES.length); return { k, w, on: gb(w, 0.03, 0.12, 0.92, 1) }; };

// ---------- 2.1 risk: a threat, a vulnerability, an asset ----------
export const ASSETS = ["nguồn lực tài chính", "tài sản trí tuệ", 'data', "hạ tầng số", "tài sản vật chất", 'reputation'];
// first half of the loop the door has no lock and the threat reaches the asset; second half a lock stops it at the door
// the room: x −0.8…4.4, y −2.2…2.6, the door a gap in its west wall (hinge at y −1.4, 1.6 long); the server inside
export const ROOM = { x0: -0.8, x1: 4.4, y0: -2.2, y1: 2.6, hinge: -1.4, door: 1.6 }, SERVER = [2.8, 1.0];
export const TRIPLE = { walk: [[0, -6, -3.4], [3.2, -1.7, -0.6], [4.4, 0.2, -0.6], [6.2, 2.0, 0.4], [8, 2.0, 0.4]], stop: [[8, -6, -3.4], [11.2, -1.7, -0.6], [16, -1.7, -0.6]] };
export const tripleAt = t => ({ open: t < 8, pos: t < 8 ? kf(TRIPLE.walk, t) : kf(TRIPLE.stop, t), door: t < 8 ? gb(t / 8, 0.38, 0.46, 0.84, 0.92) : 0, lock: gb(t / RUN.triple, 0.5, 0.55, 0.95, 0.99), hit: t > 5.6 && t < 7.8, fade: gb(frac(t / 8), 0.0, 0.05, 0.94, 1) });

// ---------- 2.1 likelihood and severity: a risk matrix (hypothetical veterinary clinic) ----------
export const LIKE = ['unlikely', 'possible', 'likely'], SEV = ['low', 'moderate', 'high'];
export const RATINGS = ['low', 'medium', 'high', 'severe'];
// the qualitative rating of a cell: likelihood and severity combined (a step up the scale for each step up either)
export const rating = (l, s) => RATINGS[Math.max(0, l + s - 1)];
// loss: an estimated dollar loss a year, the quantitative rating of the same risk
export const RISKS = [
  { n: 1, name: "ransomware trên máy chủ hồ sơ", l: 2, s: 2, loss: 120000, why: "hồ sơ có giá trị và mã khai thác được ghi chép đầy đủ" },
  { n: 2, name: "laptop ở quầy lễ tân bị đánh cắp", l: 2, s: 1, loss: 30000, why: "nó nằm cạnh cửa cả ngày" },
  { n: 3, name: "lụt trong phòng máy chủ ở tầng hầm", l: 0, s: 2, loss: 20000, why: "hiếm, nhưng nó sẽ làm sập mọi dịch vụ" },
  { n: 4, name: "trang web bị một hacktivist thay giao diện", l: 1, s: 1, loss: 12000, why: "chính sách thử nghiệm trên động vật của phòng khám làm một số người tức giận" },
  { n: 5, name: "nhìn trộm qua vai ở quầy lễ tân", l: 1, s: 0, loss: 2000, why: "màn hình quay về phía phòng chờ" },
].map(r => ({ ...r, rate: rating(r.l, r.s) }));
export const RISKS_BY_LOSS = [...RISKS].sort((a, b) => b.loss - a.loss);
export const LOSS_MAX = Math.max(...RISKS.map(r => r.loss));
export const matrixAt = t => { const u = t / RUN.matrix; return { show: RISKS.map((_, i) => gb(u, 0.05 + i * 0.1, 0.1 + i * 0.1, 0.94, 0.99)), lit: Math.min(RISKS.length - 1, Math.max(0, Math.floor((u - 0.05) / 0.1))), fade: gb(u, 0, 0.03, 0.94, 0.99) }; };

// ---------- 2.1 managing a risk: avoid, transfer, mitigate, accept (hypothetical) ----------
// staff laptops with customer records: an estimated $80,000 a year of loss from theft
export const RESP = { start: 80000, transfer: 30000, mitigate: 40000, control: 6000 };
RESP.residual = RESP.start - RESP.transfer - RESP.mitigate;
export const COST_EFFECTIVE = RESP.control < RESP.mitigate;
export const RESPONSES = ['avoid', 'transfer', 'mitigate', 'accept'];
// the column moves from station to station; its height is the risk left
export const RESP_AT = [0.06, 0.28, 0.5, 0.72];                 // when the column reaches each station (fractions of the loop)
export function respondAt(t) {
  const u = t / RUN.respond, at = RESP_AT;
  const x = [1, 2, 3].reduce((p, i) => p + ss(at[i] - 0.1, at[i], u), 0);   // 0..3: which station, gliding between
  const tr = ss(at[1] + 0.03, at[1] + 0.13, u), mi = ss(at[2] + 0.03, at[2] + 0.13, u);
  return { x, tr, mi, left: RESP.start - tr * RESP.transfer - mi * RESP.mitigate, avoid: gb(u, at[0], at[0] + 0.04, at[1] - 0.12, at[1] - 0.09), accept: ss(at[3] + 0.03, at[3] + 0.1, u), fade: gb(u, 0, 0.03, 0.95, 1), station: Math.min(3, Math.floor(x + 0.5)) };
}

// ---------- 2.1 the CIA triad ----------
export const CIA = [
  ['confidentiality', "chỉ người, hệ thống hoặc tiến trình được phép mới truy cập được dữ liệu", "đánh cắp hoặc phá hủy dữ liệu"],
  ['integrity', "dữ liệu chính xác và đáng tin cậy", "thao túng dữ liệu"],
  ['availability', "dữ liệu và dịch vụ luôn có sẵn cho người dùng được phép khi cần", "ngừng hoạt động bất ngờ"],
];
export const CIA_VAL = ['$1,200.00', '$9,200.00'];            // a balance on the record, before and after tampering (hypothetical)
export const ciaAt = t => { const { k, w } = step(t, RUN.cia, CIA.length); return { k, w, on: gb(w, 0.12, 0.32, 0.8, 0.95) }; };

// ---------- 2.1 security controls: type × function ----------
export const TYPES = ['physical', 'technical', 'managerial'], FUNCS = ['preventative', 'detective', 'corrective'];
export const CONTROLS = [
  [0, 0, "khóa cửa"], [0, 1, 'camera'], [0, 2, "sửa đầu đọc thẻ bị hỏng"],
  [1, 0, 'encryption'], [1, 1, "hệ thống phát hiện xâm nhập"], [1, 2, "vá lỗi; một IPS"],
  [2, 0, "chính sách mật khẩu"], [2, 1, "rà soát quyền truy cập định kỳ"], [2, 2, "kế hoạch ứng phó sự cố"],
];
export const gridAt = t => { const { k, w } = step(t, RUN.grid, CONTROLS.length); return { k, w }; };

// ---------- 2.1 defense in depth: six layers; the adversary gets through three and is stopped at the fourth ----------
export const LAYERS = ['human', 'physical', 'network', 'device', 'application', 'data'];
export const PASS = ["một nhân viên giữ cửa", "bên trong tòa nhà", "cắm vào một ổ cắm mạng đang mở"];
export const STOP = 3, STOPPED_BY = "máy trạm đã khóa, tường lửa máy chủ";
export const RING_R = LAYERS.map((_, i) => 6.2 - i * 1.0);
export const RING_OUT = RING_R[0] + 1.6, RING_HALT = RING_R[STOP] + 0.32;
export const ringsAt = t => { const u = t / RUN.rings, r0 = RING_OUT - ss(0.06, 0.66, u) * (RING_OUT - RING_HALT), back = ss(0.74, 0.9, u), r = r0 + back * (RING_OUT - r0); return { r, crossed: RING_R.filter(R => r0 < R).length, halted: u > 0.66 && back < 0.5, back, fade: gb(u, 0, 0.04, 0.9, 0.98) }; };

// ---------- 2.2 piggybacking and tailgating at a badge door ----------
// x along the corridor, door at x = 0; first half tailgating (unnoticed), second half piggybacking (the door held open)
export const TAIL = { emp: [[0, -6, 0], [2.6, -0.8, 0], [3.4, -0.8, 0], [4.6, 1.6, 0], [6.4, 4.6, 0.4], [10, 4.6, 0.4]], adv: [[0, -8.2, -0.3], [2.6, -2.2, -0.3], [3.6, -1.4, -0.2], [4.9, 1.6, -0.3], [6.6, 4.2, -1.0], [10, 4.2, -1.0]], door: [[0, 0], [3.4, 0], [3.8, 1], [5.4, 1], [6.0, 0], [10, 0]] };
export const PIGGY = { emp: [[10, -6, 0.3], [12.6, -0.8, 0.3], [13.4, -0.8, 0.3], [14.2, 0.9, 0.3], [15.2, 0.9, 0.3], [16.4, 3.6, 0.6], [20, 3.6, 0.6]], adv: [[10, -8.6, -0.4], [13.0, -2.8, -0.4], [13.8, -1.6, -0.4], [15.0, 1.4, -0.4], [16.4, 4.4, -1.1], [20, 4.4, -1.1]], door: [[10, 0], [13.4, 0], [13.8, 1], [15.4, 1], [16.0, 0], [20, 0]] };
export const doorAt = t => { const P = t < 10 ? TAIL : PIGGY; return { piggy: t >= 10, emp: kf(P.emp, t), adv: kf(P.adv, t), door: kf(P.door, t)[0], badge: t < 10 ? gb(t / 10, 0.3, 0.33, 0.36, 0.4) : gb((t - 10) / 10, 0.3, 0.33, 0.36, 0.4), fade: gb(frac(t / 10), 0, 0.05, 0.94, 1) }; };

// ---------- 2.2 shoulder surfing, dumpster diving, card cloning ----------
export const SNOOP = [["nhìn trộm qua vai", "quan sát một người dùng nhập thông tin nhạy cảm, để dùng sau"], ["lục thùng rác", "lục rác tìm bất cứ thứ gì hữu ích"], ["sao chép thẻ", "sao chép một thẻ ra vào: bản sao mở được mọi thứ mà thẻ của người dùng mở được"]];
export const PIN = '4 8 1 5';
export const BADGE_ID = '0x3F2A91';                         // the card's number, read and written to the blank (hypothetical)
export const snoopAt = t => { const { k, w } = step(t, RUN.snoop, SNOOP.length); return { k, w, on: gb(w, 0.06, 0.24, 0.84, 0.97) }; };

// ---------- 2.2 physical vulnerabilities: ports, power, disasters ----------
export const PORTS = [['ports', "một keylogger hoặc một ổ USB chứa mã độc, cắm vào cổng đang mở"], ['power', "một cầu dao bị gạt trong hộp điện: máy chủ tắt ngúm"], ['disaster', "một trận lụt: thiết bị, dữ liệu và dịch vụ của nó bị hư hại hoặc phá hủy"]];
export const portsAt = t => { const { k, w } = step(t, RUN.ports, PORTS.length); return { k, w, on: gb(w, 0.08, 0.3, 0.82, 0.96) }; };

// ---------- 2.3 a workstation security policy ----------
export const POLICY = [["khóa thiết bị trước khi rời đi", 'screen'], ["dọn tài liệu nhạy cảm khỏi bàn", 'papers'], ["một tấm lọc màn hình chống nhìn trộm", 'filter'], ["cắm vào ổ chống sét lan truyền hoặc UPS", 'ups']];
// the loop: the desk breaks every rule, then the rules are applied one by one, then it resets
export const deskAt = t => { const u = t / RUN.desk; return { fix: POLICY.map((_, i) => gb(u, 0.18 + i * 0.12, 0.26 + i * 0.12, 0.9, 0.97)) }; };

// ---------- 2.3 an access control vestibule ----------
// x through the vestibule: outer door at x = −1.2, inner door at x = 1.2. Both people step in on one badge; the inner
// door will not open with two inside; the adversary has to leave; then the employee goes on alone
export const VEST = { outer: -1.2, inner: 1.2 };
export const VEST_EMP = [[0, -6, 0.3], [3, -1.8, 0.3], [3.8, -1.8, 0.3], [4.8, 0.4, 0.3], [15.6, 0.4, 0.3], [16.6, 0.4, 0.3], [18.0, 3.4, 0.3], [23, 4.4, 0.3]];
export const VEST_ADV = [[0, -7.8, -0.3], [3.4, -2.6, -0.3], [4.2, -2.6, -0.3], [5.2, -0.4, -0.3], [11.0, -0.4, -0.3], [12.2, -2.6, -0.3], [14.2, -6.4, -0.6], [23, -6.4, -0.6]];
export const VEST_OUT = [[0, 0], [3.8, 0], [4.2, 1], [5.6, 1], [6.2, 0], [11.0, 0], [11.4, 1], [12.6, 1], [13.2, 0], [23, 0]];
export const VEST_IN = [[0, 0], [16.2, 0], [16.6, 1], [18.4, 1], [19.0, 0], [23, 0]];
export const vestAt = t => ({ emp: kf(VEST_EMP, t), adv: kf(VEST_ADV, t), out: kf(VEST_OUT, t)[0], inn: kf(VEST_IN, t)[0], two: t > 6.2 && t < 11.0, fade: gb(t / RUN.site, 0, 0.03, 0.93, 0.99) });
// prioritizing mitigations (hypothetical): by severity first, then by cost
export const MITIGATIONS = [
  { risk: "phòng máy chủ không có khóa", sev: 3, fix: "khóa thẻ ở cửa phòng máy chủ", cost: 1800 },
  { risk: "bám đuôi ở cửa quẹt thẻ", sev: 2, fix: "một tiền sảnh kiểm soát truy cập", cost: 24000 },
  { risk: "bám đuôi ở cửa quẹt thẻ", sev: 2, fix: "đào tạo nâng cao nhận thức và còi báo cửa mở", cost: 2500 },
  { risk: "cổng USB của máy lễ tân đang mở", sev: 2, fix: "tắt các cổng USB", cost: 0 },
  { risk: "laptop để lỏng lẻo trên bàn", sev: 1, fix: "khóa cáp", cost: 900 },
];
export const SEV_WORD = ['', 'low', 'moderate', 'high'];

// ---------- 2.4 the server room door's badge log (hypothetical) ----------
export const DOORLOG = [['08:02:11', 1047, 3.1], ['08:15:40', 1122, 2.8], ['09:01:05', 1047, 3.4], ['10:22:37', 1309, 11.6], ['11:48:02', 1122, 3.0], ['12:30:19', 1185, 2.6], ['13:05:44', 1309, 9.8], ['14:12:56', 1047, 3.3]];
export const OPEN_LIMIT = 6;                                // seconds: longer is flagged for review
export const FLAGGED = DOORLOG.map((r, i) => [i, r]).filter(([, r]) => r[2] > OPEN_LIMIT).map(([i]) => i);
export const NORMAL_OPEN = (() => { const v = DOORLOG.map(r => r[2]).sort((a, b) => a - b), m = v.length / 2; return (v[m - 1] + v[m]) / 2; })();   // the median
export const doorlogAt = t => { const u = t / RUN.doorlog; return { grow: DOORLOG.map((_, i) => gb(u, 0.04 + i * 0.08, 0.1 + i * 0.08, 0.93, 0.99)), n: Math.max(0, Math.min(DOORLOG.length, Math.floor((u - 0.04) / 0.08) + 1)) }; };
