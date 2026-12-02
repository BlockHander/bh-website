// Civil liberties and civil rights: every date, case and number the pages quote and the figure draws. Each scene
// reads one clock (seconds) and loops on its own run; with reduced motion each holds its own still moment (STILL).
// The cases and dates are real (verified); the district grid of 3.12 is a hypothetical state, and says so.

export const frac = (c, run) => ((c % run) + run) % run / run;
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ramp = (a, b, u) => smooth((u - a) / (b - a));
export const STILL = { bill: 1.3, relig: 5.6, gate: 5, tests: 10.5, press: 8, guns: 12.5, balance: 2.4, incorp: 13.5, accused: 8.8, privacy: 12, brown: 9, chain: 3.6, long: 13.6, districts: 6, seats: 7 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;

// ---------- 3.1 the Bill of Rights: ten amendments, ratified December 15, 1791 ----------
export const RATIFIED = "15 tháng 12 năm 1791";
export const AMEND = [
  ['I', "Tôn giáo, ngôn luận, báo chí, hội họp, thỉnh nguyện", "Quốc hội không được thiết lập một tôn giáo hay cấm tự do thực hành tôn giáo, cũng không được hạn chế tự do ngôn luận hay báo chí, quyền hội họp ôn hòa, hay quyền thỉnh nguyện chính quyền."],
  ['II', "Quyền sở hữu và mang vũ khí", "Quyền cá nhân được giữ và mang vũ khí (Heller, 2008), ràng buộc các bang (McDonald, 2010)."],
  ['III', "Cấm bắt lính đóng trong nhà dân", "Không người lính nào được đóng quân trong nhà dân thời bình nếu chủ nhà không đồng ý. Chưa bao giờ được hợp nhất: chưa có vụ án nào lên Tối cao Pháp viện."],
  ['IV', "Khám xét và thu giữ", "Cấm khám xét và bắt giữ vô lý; lệnh khám xét cần có căn cứ hợp lý. Bằng chứng thu giữ trái phép bị loại trừ (Mapp, 1961)."],
  ['V', "Đại bồi thẩm đoàn, cấm xét xử hai lần, quyền không tự buộc tội, thủ tục tố tụng hợp pháp, trưng thu tài sản", "Không ai bị xét xử hai lần vì cùng một tội, bị ép làm nhân chứng chống lại chính mình, hoặc bị tước đoạt tính mạng, tự do hay tài sản mà không qua thủ tục tố tụng hợp pháp."],
  ['VI', "Xét xử công khai nhanh chóng, bồi thẩm đoàn, luật sư", "Trong các vụ án hình sự: được xét xử nhanh chóng và công khai bởi bồi thẩm đoàn vô tư, được đối chất với nhân chứng, và được luật sư hỗ trợ (Gideon, 1963)."],
  ['VII', "Bồi thẩm đoàn trong các vụ kiện dân sự", "Quyền được bồi thẩm đoàn xét xử trong các vụ kiện dân sự liên bang có giá trị trên hai mươi đô la. Chưa bao giờ được hợp nhất."],
  ['VIII', "Không đòi tiền bảo lãnh hay tiền phạt quá mức, không có hình phạt tàn nhẫn và bất thường", "Cấm tiền bảo lãnh và tiền phạt quá mức, cùng các hình phạt tàn nhẫn và bất thường. Điều khoản về tiền phạt ràng buộc các bang từ Timbs (2019)."],
  ['IX', "Các quyền được người dân bảo lưu", "Việc liệt kê một số quyền không phủ nhận những quyền khác mà nhân dân giữ."],
  ['X', "Các quyền hạn dành cho các bang hoặc nhân dân", "Những quyền hạn không được giao cho Hoa Kỳ, cũng không bị cấm đối với các bang, thì thuộc về các bang hoặc nhân dân."],
];
// one government action every BILL.each seconds, each stopped by the next amendment in turn
export const BILL = { each: 2.4 };
BILL.run = BILL.each * AMEND.length;
export const billAt = c => { const t = frac(c, BILL.run) * AMEND.length, k = Math.floor(t), u = t - k; return { k, push: ramp(0, 0.4, u) * (1 - ramp(0.78, 1, u)), hit: ramp(0.32, 0.42, u) * (1 - ramp(0.72, 0.8, u)) }; };

// ---------- 3.2 religion: the lane between the two clauses ----------
// x: −1 the Establishment wall (government sponsoring religion), +1 the Free Exercise wall (government burdening it).
// A case at ±1 is a government action that crossed the wall and was struck down.
export const RELIG = [
  { name: "Everson v. Board of Education", short: "Everson", year: 1947, x: -0.45, row: 0, act: "New Jersey hoàn trả tiền xe buýt cho phụ huynh, kể cả học sinh trường nhà thờ", out: "được giữ nguyên: một lợi ích chung, như bảo vệ của cảnh sát và cứu hỏa" },
  { name: "Engel v. Vitale", short: "Engel", year: 1962, x: -1, row: 1, act: "Hội đồng Regents của New York soạn một bài cầu nguyện để các lớp trường công đọc mỗi ngày", out: "bị bác bỏ, 6–1: bài cầu nguyện do chính quyền soạn là thiết lập một tôn giáo" },
  { name: "Lemon v. Kurtzman", short: "Lemon", year: 1971, x: -1, row: 2, act: "các bang trả một phần lương của giáo viên trường nhà thờ", out: "bị bác bỏ: dính líu quá mức (kiểm tra Lemon)" },
  { name: "Wisconsin v. Yoder", short: "Yoder", year: 1972, x: 1, row: 0, act: "Wisconsin yêu cầu trẻ em Amish đi học quá lớp tám", out: "bị bác bỏ khi áp dụng, 7–0 (Douglas bất đồng một phần): nó gây gánh nặng cho lối sống của người Amish" },
  { name: "Employment Division v. Smith", short: "Smith", year: 1990, x: 0.45, row: 1, act: "Oregon từ chối trợ cấp thất nghiệp cho hai người bị sa thải vì dùng peyote theo tôn giáo", out: "được giữ nguyên, 6–3: một đạo luật trung lập áp dụng cho mọi người" },
  { name: "Kennedy v. Bremerton", short: "Kennedy", year: 2022, x: 1, row: 2, act: "một khu học chánh kỷ luật huấn luyện viên vì cầu nguyện một mình giữa sân sau các trận đấu", out: "bị bác bỏ, 6–3: Lemon bị gạt sang bên, nhường chỗ cho lịch sử và truyền thống" },
];
export const REL = { each: 3.5 };
REL.run = REL.each * RELIG.length;
export const relAt = c => { const t = frac(c, REL.run) * RELIG.length, k = Math.floor(t), u = t - k; return { k, go: ramp(0.05, 0.45, u) * (1 - ramp(0.82, 1, u)) }; };

// ---------- 3.3 Tinker: students through the schoolhouse gate ----------
export const TINKER = { year: 1969, vote: '7–2', run: 12, n: 8, bands: [1, 4, 6] };

// ---------- 3.3 from clear and present danger (Schenck, 1919) to imminent lawless action (Brandenburg, 1969) ----------
export const TESTS = { y0: 1919, y1: 1969, run: 14, R: 4, r0: 3.1, r1: 0.95 };
// the year shown at clock c: held at 1919, carried to 1969, held, carried back
export const testYear = c => { const u = frac(c, TESTS.run), w = ramp(0.12, 0.45, u) * (1 - ramp(0.8, 0.98, u)); return TESTS.y0 + (TESTS.y1 - TESTS.y0) * w; };
export const testR = y => TESTS.r0 + (TESTS.r1 - TESTS.r0) * (y - TESTS.y0) / (TESTS.y1 - TESTS.y0);
// four kinds of speech, at a distance from the centre that grows with how far the words are from causing harm now
export const PEGS = [
  { r: 0.45, a: 30, t: "kích động đám đông tấn công một tòa nhà, hiện nay" },
  { r: 1.75, a: 200, t: "giảng dạy rằng bạo lực một ngày nào đó có thể được biện minh" },
  { r: 2.35, a: 320, t: "bài phát biểu trong cuộc mít tinh của một thủ lĩnh Klan (Brandenburg)" },
  { r: 2.8, a: 110, t: "truyền đơn kêu gọi chống lại lệnh nhập ngũ (Schenck)" },
];
export const testName = y => y < (TESTS.y0 + TESTS.y1) / 2 ? "nguy hiểm rõ ràng và hiện hữu" : "hành vi vi phạm pháp luật sắp xảy ra";

// ---------- 3.4 the Pentagon Papers: a prior restraint, lifted ----------
export const PRESS = { run: 16, down: 0.28, up: 0.64, n: 12, vote: '6–3', dates: ["13 tháng 6 năm 1971", "15 tháng 6 năm 1971", "30 tháng 6 năm 1971"] };
export const pressGate = c => { const u = frac(c, PRESS.run); return ramp(PRESS.down, PRESS.down + 0.06, u) * (1 - ramp(PRESS.up, PRESS.up + 0.06, u)); };
export const pressPhase = c => { const u = frac(c, PRESS.run); return u < PRESS.down ? 0 : u < PRESS.up + 0.03 ? 1 : 2; };

// ---------- 3.5 the Second Amendment, case by case ----------
export const GUN = { y0: 2006, y1: 2026, run: 16 };
export const GUNCASES = [
  { name: "D.C. v. Heller", year: 2008, vote: '5–4', tiles: [[0, 0]], what: "quyền cá nhân được giữ một khẩu súng ngắn tại nhà, chống lại luật liên bang (Đặc khu Columbia)" },
  { name: "McDonald v. Chicago", year: 2010, vote: '5–4', tiles: [[1, 0]], what: "quyền đó cũng ràng buộc các bang và thành phố, thông qua Tu chính án thứ mười bốn" },
  { name: "NYSRPA v. Bruen", year: 2022, vote: '6–3', tiles: [[0, 1], [1, 1]], what: "quyền này mở rộng đến việc mang súng nơi công cộng; luật về súng phải phù hợp với truyền thống lịch sử của quốc gia" },
  { name: "United States v. Rahimi", year: 2024, vote: '8–1', tiles: [], what: "giữ nguyên việc tước vũ khí của người bị lệnh cấm tiếp cận do bạo lực gia đình: quyền này có giới hạn mà lịch sử ủng hộ" },
];
export const gunYear = c => { const u = frac(c, GUN.run); return GUN.y0 + (GUN.y1 - GUN.y0) * ramp(0.04, 0.8, u); };
export const gunCase = y => GUNCASES.filter(k => k.year <= y).at(-1);

// ---------- 3.6 the balance: individual liberty against public order and safety ----------
export const BAL = [
  { name: "Schenck v. United States", year: 1919, side: -1, t: "phát truyền đơn phản đối lệnh nhập ngũ thời chiến", w: 'order' },
  { name: "Tinker v. Des Moines", year: 1969, side: 1, t: "đeo băng tay đen ở trường", w: 'liberty' },
  { name: "New York Times v. United States", year: 1971, side: 1, t: "công bố Hồ sơ Lầu Năm Góc", w: 'liberty' },
  { name: "Texas v. Johnson", year: 1989, side: 1, t: "đốt cờ để phản đối", w: 'liberty' },
  { name: "Morse v. Frederick", year: 2007, side: -1, t: "một biểu ngữ “BONG HiTS 4 JESUS” tại sự kiện của trường", w: 'order' },
  { name: "United States v. Rahimi", year: 2024, side: -1, t: "một khẩu súng, khi đang bị lệnh cấm tiếp cận do bạo lực gia đình", w: 'order' },
];
export const BALS = { each: 3.2 };
BALS.run = BALS.each * BAL.length;
export const balAt = c => { const t = frac(c, BALS.run) * BAL.length, k = Math.floor(t), u = t - k; return { k, drop: ramp(0.02, 0.3, u), tilt: BAL[k].side * ramp(0.25, 0.5, u) * (1 - ramp(0.85, 1, u)), fade: 1 - ramp(0.85, 0.97, u) }; };

// ---------- 3.7 selective incorporation: each right made binding on the states by its case ----------
export const FOURTEENTH = 1868;
export const INC = [
  ['V', "bồi thường thỏa đáng khi bị trưng thu tài sản", "Chicago, B. & Q. R.R. v. Chicago", 1897],
  ['I', 'speech', "Gitlow v. New York", 1925],
  ['I', 'press', "Near v. Minnesota", 1931],
  ['I', 'assembly', "De Jonge v. Oregon", 1937],
  ['I', "tự do thực hành tôn giáo", "Cantwell v. Connecticut", 1940],
  ['I', 'establishment', "Everson v. Board of Education", 1947],
  ['IV', "quy tắc loại trừ chứng cứ", "Mapp v. Ohio", 1961],
  ['VIII', "hình phạt tàn nhẫn và bất thường", "Robinson v. California", 1962],
  ['VI', 'counsel', "Gideon v. Wainwright", 1963],
  ['V', 'self-incrimination', "Malloy v. Hogan", 1964],
  ['VI', "bồi thẩm đoàn trong xét xử hình sự", "Duncan v. Louisiana", 1968],
  ['V', "cấm xét xử hai lần cho một tội", "Benton v. Maryland", 1969],
  ['II', "quyền sở hữu và mang vũ khí", "McDonald v. Chicago", 2010],
  ['VIII', "tiền phạt quá mức", "Timbs v. Indiana", 2019],
].map(([am, right, kase, year]) => ({ am, right, kase, year }));
export const NOT_INC = [['III', "bắt lính đóng trong nhà dân", "không có vụ án"], ['V', "cáo trạng của đại bồi thẩm đoàn", "Hurtado, 1884"], ['VII', "bồi thẩm đoàn dân sự", "Bombolis, 1916"]].map(([am, right, why]) => ({ am, right, why }));
export const INCR = { y0: 1860, y1: 2030, run: 20 };
export const incYear = c => { const u = frac(c, INCR.run); return INCR.y0 + (2026 - INCR.y0) * ramp(0.03, 0.8, u); };
export const incCount = y => INC.filter(r => r.year <= y).length;
export const incLast = y => INC.filter(r => r.year <= y).at(-1);

// ---------- 3.8 the accused, stage by stage ----------
export const STAGES = [
  { am: 'IV', at: 'search', what: "bằng chứng thu giữ mà không có lệnh hay căn cứ hợp lý thì bị loại trừ", kase: "Mapp v. Ohio, 1961" },
  { am: 'V', at: 'questioning', what: "trước khi thẩm vấn người bị giam giữ: quyền giữ im lặng và quyền có luật sư", kase: "Miranda v. Arizona, 1966" },
  { am: 'VI', at: 'trial', what: "một luật sư, do nhà nước trả tiền nếu bị cáo không đủ khả năng thuê", kase: "Gideon v. Wainwright, 1963" },
  { am: 'VIII', at: 'sentence', what: "không có hình phạt tàn nhẫn và bất thường, không có tiền phạt quá mức", kase: "Timbs v. Indiana, 2019" },
];
export const ACC = { run: 16 };
// where the accused is along the path (0 → 4 stations) and the stage reached
// how far along the four stations (0 → 4); the last tenth of the run fades back to the start
export const accAt = c => { const u = frac(c, ACC.run); return { s: Math.min(u / 0.88, 1) * 4, fade: ramp(0.9, 0.99, u) }; };
export const accStage = s => Math.min(Math.floor(s), 3);

// ---------- 3.9 privacy ----------
export const PRIV = [
  { name: "Griswold v. Connecticut", year: 1965, t: "quyền riêng tư: các cặp vợ chồng được dùng biện pháp tránh thai" },
  { name: "Roe v. Wade", year: 1973, vote: '7–2', t: "quyền riêng tư, theo Điều khoản Thủ tục Tố tụng Hợp pháp của Tu chính án thứ mười bốn, bao gồm việc phá thai; khung ba giai đoạn thai kì" },
  { name: "Planned Parenthood v. Casey", year: 1992, t: "giữ nguyên cốt lõi của Roe; các giai đoạn thai kì được thay bằng tiêu chuẩn gánh nặng quá mức" },
  { name: "Dobbs v. Jackson Women’s Health Organization", year: 2022, vote: "6–3 (5–4 để bác bỏ)", t: "Roe và Casey bị lật lại: Hiến pháp không trao quyền phá thai; vấn đề trở về với nhân dân và các đại diện do họ bầu" },
];
export const PRV = { y0: 1960, y1: 2030, run: 16 };
export const privYear = c => { const u = frac(c, PRV.run); return PRV.y0 + (2026 - PRV.y0) * ramp(0.03, 0.82, u); };

// ---------- 3.10 Brown: one wall comes down ----------
export const BROWN = { plessy: 1896, year: 1954, vote: '9–0', ii: 1955, run: 16, rows: 4, cols: 3 };
// u: 0–.25 separate; .25–.45 the wall sinks; .45–.8 desks rearranged into one room; then the loop fades back
export const brownAt = c => { const u = frac(c, BROWN.run); return { u, wall: ramp(0.22, 0.42, u), mix: ramp(0.42, 0.78, u), fade: ramp(0.9, 0.99, u), year: u < 0.22 ? BROWN.plessy : BROWN.year }; };

// ---------- 3.10–3.11 movement → law → court ----------
export const CHAIN = [
  { move: "Chiến dịch Birmingham, 1963", law: "Đạo luật Dân quyền, 1964", court: "được giữ nguyên: Heart of Atlanta Motel v. United States, 1964", short: "được giữ nguyên, 1964" },
  { move: "Các cuộc tuần hành từ Selma đến Montgomery, 1965", law: "Đạo luật Quyền bầu cử, 1965", court: "được giữ nguyên: South Carolina v. Katzenbach, 1966; công thức xác định phạm vi áp dụng bị bác bỏ: Shelby County v. Holder, 2013", short: "được giữ nguyên, 1966; công thức bị bác bỏ, 2013" },
  { move: "phong trào nữ quyền", law: "Title IX, 1972", court: "được thực thi thông qua tòa án và các cơ quan liên bang", short: "được thực thi tại tòa án" },
];
export const CH = { each: 5 };
CH.run = CH.each * CHAIN.length;
export const chainAt = c => { const t = frac(c, CH.run) * CHAIN.length, k = Math.floor(t), u = t - k; return { k, u, a: ramp(0.05, 0.4, u), b: ramp(0.45, 0.8, u), fade: 1 - ramp(0.88, 0.98, u) }; };

// ---------- 3.12 from emancipation to equal protection ----------
export const LONG = [   // L: the label's level on the board; r: label to the left of its pin, so no pin crosses a label
  { year: 1791, t: "Tuyên ngôn Nhân quyền", L: 0 },
  { year: 1863, t: "Tuyên ngôn Giải phóng Nô lệ", red: true, L: 1, r: true },
  { year: 1865, t: "Tu chính án thứ 13", red: true, L: 2, r: true },
  { year: 1868, t: "Tu chính án thứ 14", L: 3 },
  { year: 1870, t: "Tu chính án thứ 15", L: 2 },
  { year: 1896, t: "Plessy v. Ferguson", grey: true, L: 0 },
  { year: 1920, t: "Tu chính án thứ 19", L: 1 },
  { year: 1954, t: "Brown v. Board", L: 0, r: true },
  { year: 1964, t: "Đạo luật Dân quyền", L: 2, r: true },
  { year: 1965, t: "Đạo luật Quyền bầu cử", L: 3, r: true },
];
export const LNG = { y0: 1780, y1: 1975, run: 16 };
export const longYear = c => { const u = frac(c, LNG.run); return LNG.y0 + (LNG.y1 - LNG.y0) * ramp(0.03, 0.85, u); };

// ---------- 3.12 Shaw v. Reno: a hypothetical state of 12 × 8 precincts, four districts of 24 ----------
export const GRID = { w: 12, h: 8, run: 14 };
const band = x => Math.round(3 + 2.2 * Math.sin((x + 0.5) * 0.62));   // the lower row of the winding band
// the minority group lives along a winding band, with a few precincts elsewhere
export const MINOR = (() => {
  const s = new Set();
  for (let x = 0; x < GRID.w; x++) { const b = band(x); [b, b + 1].forEach((y, j) => { if ((x * 7 + j * 3) % 11 !== 4) s.add(`${x},${y}`); }); }
  [[1, 7], [10, 0], [5, 0], [9, 7]].forEach(([x, y]) => s.add(`${x},${y}`));
  return s;
})();
export const COMPACT = (() => { const s = new Set(); for (let x = 0; x < 3; x++) for (let y = 0; y < GRID.h; y++) s.add(`${x},${y}`); return s; })();
export const SNAKE = (() => { const s = new Set(); for (let x = 0; x < GRID.w; x++) { const b = band(x); s.add(`${x},${b}`); s.add(`${x},${b + 1}`); } return s; })();
const share = d => [...d].filter(k => MINOR.has(k)).length / d.size;
export const SH_COMPACT = share(COMPACT), SH_SNAKE = share(SNAKE), SH_ALL = MINOR.size / (GRID.w * GRID.h);
export const distU = c => { const u = frac(c, GRID.run); return ramp(0.15, 0.45, u) * (1 - ramp(0.7, 0.95, u)); };
export const SHAW = { year: 1993, vote: '5–4', callais: 2026 };

// ---------- 3.13 affirmative action: 100 seats ----------
export const SEATS = { n: 100, reserved: 16, bakke: 1978, grutter: 2003, sffa: 2023, run: 15 };
export const seatsAt = c => { const u = frac(c, SEATS.run); return { u, quota: 1 - ramp(0.25, 0.35, u), plus: ramp(0.3, 0.4, u) * (1 - ramp(0.62, 0.72, u)), year: u < 0.3 ? 1974 : u < 0.67 ? SEATS.bakke : SEATS.sffa, fade: ramp(0.92, 0.995, u) }; };
export const seatEra = y => y < SEATS.bakke ? "hạn ngạch: dành riêng 16 chỗ" : y < SEATS.sffa ? "chủng tộc là một yếu tố trong nhiều yếu tố (Bakke, Grutter)" : "chấm dứt tuyển sinh có xét yếu tố chủng tộc (SFFA)";
