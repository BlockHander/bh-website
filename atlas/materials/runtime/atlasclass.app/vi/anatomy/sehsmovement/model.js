// Movement and levers: every number the pages quote and the figure draws. Anatomical terms are the standard ones
// (OpenStax Anatomy and Physiology 2e, ch. 1 and 9); levers are moments about a fulcrum. The stature distribution, the
// limb lengths and loads of the neck, calf-raise and biceps-curl levers are hypothetical, and the text says so; the
// saddle-height rule (0.883 × inseam) is a coaching rule of thumb. Each scene reads one clock (seconds).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { position: 16, planes: 15, flex: 16, abduct: 16, other: 15, squat: 8, anthro: 12, classes: 15, ma: 12, neck: 8, calf: 8, curl: 8 };
export const STILL = { position: 2, planes: 2, flex: 2, abduct: 2, other: 2.5, squat: 4, anthro: 3, classes: 1, ma: 3, neck: 2, calf: 2, curl: 2.6 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const f = (x, n = 0) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
export const swing = u => Math.sin(Math.PI * u) ** 2;                     // 0 → 1 → 0 over one stretch: out and back
export const G = 9.8;
export const rad = d => d * Math.PI / 180;
const wave = (u, [lo, hi]) => { const v = Math.sin(2 * Math.PI * u); return v > 0 ? hi * v : -lo * v; };   // 0 → hi → 0 → lo → 0

// ---------- anatomical position and directional terms ----------
export const DIRS = [
  { key: 'supinf', pair: ["Trên", "Dưới"], is: "về phía đầu / về phía chân", ex: "đầu ở phía trên so với ngực" },
  { key: 'antpost', pair: ["Phía trước", "Phía sau"], is: "về phía trước / về phía sau", ex: "xương ức ở phía trước so với cột sống" },
  { key: 'medlat', pair: ["Gần đường giữa", "Xa đường giữa"], is: "về phía đường giữa / ra xa đường giữa", ex: "ngón chân cái ở phía trong so với ngón chân út" },
  { key: 'proxdist', pair: ["Gần gốc chi", "Xa gốc chi"], is: "gần hơn / xa hơn chỗ chi gắn vào thân", ex: "khuỷu tay nằm gần gốc chi hơn cổ tay" },
];
export const MORE_DIRS = [["Nông / sâu", "gần hơn / xa hơn bề mặt cơ thể"], ["Phía lưng / phía bụng", "mặt lưng / mặt trước (của bàn tay: mu tay; của bàn chân: mu chân)"], ["Gan bàn chân / lòng bàn tay", "lòng bàn chân / lòng bàn tay"]];

// ---------- planes and axes ----------
export const PLANES = [
  { key: 'sagittal', name: "Mặt phẳng dọc", divides: "mặt trái và mặt phải", axis: "trục trái–phải (trục trán)", moves: "gập và duỗi, gập mu bàn chân và gập lòng bàn chân", ex: "chạy, lộn nhào về phía trước, gập cánh tay trước bằng tạ" },
  { key: 'frontal', name: "Mặt phẳng trán", divides: "mặt trước và mặt sau", axis: "trục trước–sau (trục dọc giữa)", moves: "dạng và khép, nghiêng bên, lật trong và lật ngoài", ex: "động tác lộn bánh xe, động tác nhảy dang tay chân" },
  { key: 'transverse', name: "Mặt phẳng ngang", divides: "trên và dưới", axis: "trục dọc (thẳng đứng)", moves: "xoay, sấp và ngửa, dạng ngang và khép ngang", ex: "một cú xoay ném đĩa, một cú vung gậy golf, một vòng xoay pirouette" },
];

// ---------- movement terms ----------
export const SAGITTAL = [
  { key: 'shoulder', name: "Gập và duỗi vai", joint: 'shoulder', range: [0, 150] },
  { key: 'elbow', name: "Gập và duỗi khuỷu tay", joint: 'elbow', range: [0, 140] },
  { key: 'knee', name: "Gập và duỗi đầu gối", joint: 'knee', range: [0, 120] },
  { key: 'ankle', name: "Gập mu bàn chân và gập gan bàn chân", joint: 'ankle', range: [-30, 20] },
];
export const MOVES = [
  { name: "Gập", is: "giảm góc ở một khớp (co lại), trong mặt phẳng dọc" },
  { name: "Mở rộng", is: "tăng góc ở một khớp (duỗi thẳng); duỗi quá mức vượt qua tư thế giải phẫu" },
  { name: "Dạng", is: "đưa một chi ra xa đường giữa, trong mặt phẳng trán" },
  { name: "Khép", is: "đưa một chi về phía đường giữa" },
  { name: "Chuyển động quay", is: "quay quanh trục dọc của một đoạn chi: xoay trong (vào trong) hoặc xoay ngoài (ra ngoài)" },
  { name: "Xoay vòng", is: "đưa đầu mút của chi vẽ một vòng tròn, kết hợp gập, dạng, duỗi và khép; chi vạch ra một hình nón" },
  { name: "Gập mu bàn chân", is: "đưa mu bàn chân về phía ống chân" },
  { name: "Gập gan bàn chân", is: "chỉ bàn chân ra xa ống chân, như khi nhón gót" },
];
export const FRONTAL = [
  { key: 'armab', name: "Dạng và khép vai", range: [0, 160] },
  { key: 'legab', name: "Dạng và khép hông", range: [0, 45] },
  { key: 'neckrot', name: "Xoay đầu (ở cổ)", range: [-70, 70] },
  { key: 'circum', name: "Xoay vòng ở vai", range: [0, 360] },
];
export const OTHER = [
  { key: 'prosup', name: "Sấp và ngửa cẳng tay", is: "xoay cẳng tay để lòng bàn tay hướng xuống (sấp) hoặc hướng lên (ngửa); xương quay bắt chéo qua xương trụ", range: [0, 180] },
  { key: 'inv', name: "Xoay bàn chân vào trong và ra ngoài", is: "xoay lòng bàn chân vào trong (lật trong) hoặc ra ngoài (lật ngoài)", range: [-25, 15] },
  { key: 'elev', name: "Nâng và hạ", is: "nâng (nhún vai) và hạ đai vai", range: [-0.4, 0.8] },
];
// what each scene's limb is doing now: the term, and the angle (degrees from the anatomical position)
export const flexAt = s => {
  const { k, u } = cycle(s, 'flex', SAGITTAL.length), j = SAGITTAL[k];
  if (j.key === 'ankle') { const ang = wave(u, j.range); return { j, k, ang, verb: ang >= 0 ? 'dorsiflexion' : "gập gan bàn chân" }; }
  return { j, k, ang: j.range[1] * swing(u), verb: u < 0.5 ? 'flexion' : 'extension' };
};
export const abductAt = s => {
  const { k, u } = cycle(s, 'abduct', FRONTAL.length), j = FRONTAL[k];
  if (j.key === 'neckrot') { const ang = j.range[1] * Math.sin(2 * Math.PI * u); return { j, k, u, ang, verb: ang >= 0 ? "xoay sang trái" : "xoay sang phải" }; }
  if (j.key === 'circum') return { j, k, u, ang: 360 * u, verb: 'circumduction' };
  return { j, k, u, ang: j.range[1] * swing(u), verb: u < 0.5 ? 'abduction' : 'adduction' };
};
export const otherAt = s => {
  const { k, u } = cycle(s, 'other', OTHER.length), j = OTHER[k];
  if (j.key === 'prosup') return { j, k, ang: j.range[1] * swing(u), verb: u < 0.5 ? 'pronation' : 'supination' };
  const ang = wave(u, j.range);
  return j.key === 'inv' ? { j, k, ang, verb: ang < 0 ? 'inversion' : 'eversion' } : { j, k, ang, verb: ang >= 0 ? 'elevation' : 'depression' };
};
export const MORE_MOVES = [["Gập bên", "nghiêng thân hoặc cổ sang một bên"], ["Dạng / khép theo phương ngang", "đưa cánh tay đã nâng ra sau / ra trước trong mặt phẳng ngang"], ["Đưa ra trước / đưa ra sau", "đưa đai vai ra trước / ra sau"]];

// ---------- a squat, analyzed (illustrative joint angles) ----------
export const SQ = { knee: 100, hip: 95, ankle: 30 };                       // degrees of flexion (dorsiflexion) at the bottom
export const squatAt = s => { const u = U(s, 'squat'), d = swing(u); return { d, down: u < 0.5, knee: SQ.knee * d, hip: SQ.hip * d, ankle: SQ.ankle * d }; };
export const SQUAT = [
  { joint: "Hông", down: 'flexion', up: 'extension', plane: 'sagittal', agonist: "cơ mông lớn, cơ gân kheo (co giãn ra khi xuống, co ngắn khi lên)" },
  { joint: "Đầu gối", down: 'flexion', up: 'extension', plane: 'sagittal', agonist: "cơ tứ đầu đùi (co giãn ra khi xuống, co ngắn khi lên)" },
  { joint: "Cổ chân", down: 'dorsiflexion', up: "gập gan bàn chân", plane: 'sagittal', agonist: "cơ sinh đôi và cơ dép (co giãn ra khi xuống, co ngắn khi lên)" },
];

// ---------- HL: anthropometry (a hypothetical stature distribution) ----------
export const STAT = { mean: 170, sd: 9 };                                 // cm
export const Z = { 5: -1.645, 25: -0.674, 50: 0, 75: 0.674, 95: 1.645 };
export const PCTS = [5, 25, 50, 75, 95];
export const statureAt = p => STAT.mean + Z[p] * STAT.sd;
export const SEAT = { inseam: 80, k: 0.883 };
export const SEAT_CM = SEAT.inseam * SEAT.k;

// ---------- levers ----------
export const CLASSES = [
  { key: 'first', name: "Loại một", order: "điểm tựa nằm giữa lực tác dụng và vật nặng", body: "gật đầu ở khớp chẩm–đội; cơ tam đầu duỗi khuỷu", other: "một cái bập bênh, cái kéo" },
  { key: 'second', name: "Loại hai", order: "vật nặng nằm giữa điểm tựa và lực tác dụng", body: "nhón gót lên (gập gan bàn chân)", other: "một xe cút kít, một cái kìm bẻ hạt" },
  { key: 'third', name: "Loại ba", order: "lực tác dụng nằm giữa điểm tựa và vật nặng", body: "cơ nhị đầu gập khuỷu; hầu hết các khớp trong cơ thể", other: "một cần câu, một cây gậy khúc côn cầu" },
];
export const MNEMONIC = "FLE 123: Fulcrum (điểm tựa), Load (tải) hoặc Effort (lực tác dụng) ở giữa tạo nên đòn bẩy loại một, loại hai hoặc loại ba";
// the sliding-fulcrum beam: load at one end, effort at the other
export const BEAM = { len: 12, load: 100, cm: 10 };                       // figure units; N; cm per unit
export const maAt = fx => (BEAM.len - fx) / fx;                           // effort arm / load arm
export const effortAt = fx => BEAM.load / maAt(fx);
export const fulcrumAt = u => 2 + 8 * swing(u);
// first class: the head on the neck (hypothetical)
export const NECK = { kg: 5, load: 2, effort: 4 };                         // kg; cm from the joint
export const NECK_W = NECK.kg * G, NECK_E = NECK_W * NECK.load / NECK.effort, NECK_MA = NECK.effort / NECK.load;
// second class: a calf raise on one foot (hypothetical)
export const CALF = { kg: 70, load: 12, effort: 17 };                      // cm from the ball of the foot
export const CALF_W = CALF.kg * G, CALF_E = CALF_W * CALF.load / CALF.effort, CALF_MA = CALF.effort / CALF.load;
// third class: a biceps curl (hypothetical)
export const CURL = { kg: 8, load: 35, effort: 4 };                        // cm from the elbow
export const CURL_W = CURL.kg * G, CURL_E = CURL_W * CURL.load / CURL.effort, CURL_MA = CURL.effort / CURL.load, CURL_SPEED = CURL.load / CURL.effort;
export const CURL_ANG = [10, 120];
export const curlAt = u => CURL_ANG[0] + (CURL_ANG[1] - CURL_ANG[0]) * swing(u);
