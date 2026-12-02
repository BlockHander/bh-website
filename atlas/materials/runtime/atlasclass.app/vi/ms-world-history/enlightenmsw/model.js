// The Scientific Revolution and the Enlightenment (World History 6–7, chapter 13; the usual grade 7 units on the
// Scientific Revolution and the Age of Reason, e.g. CA HSS 7.10 and 7.11): every date, place and number the pages,
// plates, readouts and figure use, and the clock of each scene. Pure functions of the clock (seconds); every loop
// closes on its scene's run. Sources (Britannica unless noted): Copernicus, De revolutionibus, 1543; Kepler's
// Astronomia nova, 1609; Galileo's telescope 1609, Sidereus nuncius 1610, his trial 1633; Bacon's Novum organum 1620;
// Descartes's Discourse on Method 1637 ("I think, therefore I am"); Torricelli's barometer 1643;
// Newton's Principia 1687, and the cannon on a mountain he imagined in A Treatise of the System of the World
// (1728); Locke's Two Treatises of Government, 1689 (its title page says 1690), Second Treatise §123: "lives,
// liberties and estates, which I call by the general name, property"; Montesquieu's The Spirit of the Laws 1748;
// Voltaire 1694–1778, Treatise on Tolerance 1763; the first volume of Diderot's Encyclopedia 1751; Rousseau's The Social Contract 1762, opening "Man is born free, and everywhere he is in chains";
// the Declaration of Independence, 4 July 1776 (National Archives transcript); the Constitution signed 17 September
// 1787; the Bill of Rights ratified 1791; the French Declaration of the Rights of Man, August 1789; Madison, The
// Federalist No. 47, 1 February 1788: "The oracle who is always consulted and cited on this subject is the celebrated
// Montesquieu" (Avalon Project, Yale).
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };

// ---------- the map: where the new ideas were written ([lon, lat], the year, who) ----------
export const PLACES = [
  { key: 'frombork', name: "Frombork", lon: 19.68, lat: 54.36, y: 1543, who: "Copernicus: Mặt Trời ở trung tâm" },
  { key: 'prague', name: "Praha", lon: 14.42, lat: 50.09, y: 1609, who: "Kepler: quỹ đạo là hình elip" },
  { key: 'padua', name: "Padua", lon: 11.88, lat: 45.41, y: 1610, who: "Galileo: kính thiên văn" },
  { key: 'london', name: "London", lon: -0.13, lat: 51.51, y: 1620, who: "Bacon; sau đó là Newton và Locke" },
  { key: 'leiden', name: "Leiden", lon: 4.49, lat: 52.16, y: 1637, who: "Descartes xuất bản cuốn Discourse" },
  { key: 'bordeaux', name: "Bordeaux", lon: -0.58, lat: 44.84, y: 1748, who: "Montesquieu, Tinh thần pháp luật" },
  { key: 'geneva', name: "Geneva", lon: 6.14, lat: 46.2, y: 1762, who: "Rousseau sinh ra ở đây; The Social Contract" },
  { key: 'paris', name: "Paris", lon: 2.35, lat: 48.86, y: 1751, who: "Bộ Bách khoa toàn thư của Diderot; Voltaire và các salon" },
];
export const EU = { run: 20, from: 1530, to: 1790 };
export const euYear = c => EU.from + (EU.to - EU.from) * clamp01((frac(c / EU.run) - 0.04) / 0.84);
export const placeOn = (p, c) => smooth(p.y - 3, p.y + 3, euYear(c)) * (1 - smooth(0.93, 0.99, frac(c / EU.run)));

// ---------- 13.1 Earth-centered and Sun-centered (sizes, distances and speeds not to scale) ----------
export const COPERNICUS = 1543, KEPLER = 1609, GALILEO = { scope: 1609, moons: 1610, trial: 1633 }, PTOLEMY = 150;
export const SKY = { run: 24 };
// 0: the Earth at the center (the old view); 1: the Sun at the center
export const helio = c => { const u = frac(c / SKY.run); return smooth(0.4, 0.55, u) * (1 - smooth(0.9, 1, u)); };
export const ORBITS = [["Thủy ngân", 1.3, 6], ["Venus", 2.0, 4], ['Earth', 2.8, 3], ["Sao Hỏa", 3.7, 2]];
export const orbitAngle = (turns, c, k) => TAU * (turns * c / SKY.run + 0.21 * k);

// ---------- 13.2 Newton's cannon: faster shots fall farther round the Earth, until one never lands ----------
export const NEWTON = { principia: 1687, born: 1643, died: 1727, cannon: 1728 };
export const CANNON = { R: 3, H: 0.5, run: 20, shots: [0.55, 0.75, 0.9, 1.0] };   // launch speed as a share of the speed for an orbit
// a shot's path, integrated once at build time (GM = 1, launched sideways from the mountaintop); stops at the ground
// or after one full turn
export function path(f) {
  const r0 = CANNON.R + CANNON.H, v0 = f / Math.sqrt(r0), dt = 0.01, pts = [];
  let x = 0, y = r0, vx = v0, vy = 0, turned = 0, last = Math.PI / 2;
  for (let i = 0; i < 20000; i++) {
    pts.push([x, y]);
    const r = Math.hypot(x, y); if (r < CANNON.R) break;
    const a = -1 / (r * r * r); vx += a * x * dt; vy += a * y * dt; x += vx * dt; y += vy * dt;
    const ang = Math.atan2(y, x); let d = last - ang; if (d < -Math.PI) d += TAU; turned += d; last = ang;
    if (turned >= TAU) { pts.push([0, r0]); break; }
  }
  return pts;
}
export const shotOf = c => Math.min(CANNON.shots.length - 1, Math.floor(frac(c / CANNON.run) * CANNON.shots.length));
export const shotU = c => { const u = frac(frac(c / CANNON.run) * CANNON.shots.length); return smooth(0.05, 0.85, u); };
export const LAWS = [
  ["định luật thứ nhất", "một vật đang chuyển động sẽ tiếp tục chuyển động thẳng trừ khi có lực tác dụng lên nó"],
  ["định luật thứ hai", "lực làm thay đổi cách một vật chuyển động: lực càng lớn thì sự thay đổi càng lớn"],
  ["định luật thứ ba", "mỗi lực đẩy đều có một lực đẩy lại bằng nó"],
  ['gravity', "mỗi khối lượng đều hút mọi khối lượng khác: cùng một lực giữ Mặt Trăng trên quỹ đạo và làm quả táo rơi"],
];

// ---------- 13.3 the scientific method, a cycle ----------
export const METHOD = ["Đặt một câu hỏi", "Đưa ra giả thuyết", "Kiểm tra bằng thí nghiệm", "Quan sát và đo đạc", "Rút ra kết luận và chia sẻ"];
export const METHOD_SHORT = ['question', 'hypothesis', 'experiment', "quan sát và<br>đo đạc", 'conclusion'];
export const BACON = 1620, DESCARTES = 1637, TORRICELLI = 1643;
export const CYC = { run: 20 };
export const cycU = c => frac(c / CYC.run);
export const cycStep = c => Math.floor(cycU(c) * METHOD.length) % METHOD.length;

// ---------- 13.4 the thinkers ----------
export const THINKERS = [
  { name: "John Locke", book: "Two Treatises of Government", y: 1689, idea: "quyền tự nhiên về sự sống, tự do và tài sản; chính quyền dựa trên sự đồng thuận của người bị trị" },
  { name: "Montesquieu", book: "The Spirit of the Laws", y: 1748, idea: "chia nhỏ quyền lực của chính quyền để không ai nắm hết" },
  { name: "Voltaire", book: "Luận về sự khoan dung", y: 1763, idea: "tự do ngôn luận và tự do tôn giáo; sự khoan dung" },
  { name: "Jean-Jacques Rousseau", book: "Khế ước xã hội", y: 1762, idea: "toàn thể nhân dân nên làm ra những đạo luật mà mình sống theo" },
];
export const VOLTAIRE = [1694, 1778];

// ---------- 13.5 separation of powers: three branches, each checking the others ----------
export const BRANCHES = [['legislative', "làm ra luật", "Quốc hội"], ['executive', "thi hành các đạo luật", "tổng thống"], ['judicial', "xét xử các vụ việc theo luật", "các tòa án"]];
export const CHECKS = [
  [1, 0, "tổng thống có thể phủ quyết một đạo luật mà Quốc hội thông qua"],
  [0, 1, "Quốc hội có thể bác bỏ quyền phủ quyết và có thể luận tội tổng thống"],
  [1, 2, "tổng thống chỉ định các thẩm phán"],
  [0, 2, "Thượng viện phải chấp thuận các thẩm phán"],
  [2, 0, "các tòa án có thể phán quyết rằng một đạo luật vi phạm Hiến pháp"],
  [2, 1, "các tòa án có thể phán quyết rằng hành vi của tổng thống vi phạm pháp luật"],
];
export const CHK = { run: 18 };
export const chkI = c => Math.floor(frac(c / CHK.run) * CHECKS.length) % CHECKS.length;
export const chkU = c => frac(frac(c / CHK.run) * CHECKS.length);

// ---------- 13.6 ideas into government ----------
export const DOCS = [
  { y: 1689, name: "Tuyên ngôn Nhân quyền Anh", what: "Nghị viện hạn chế quyền lực của vua nước Anh" },
  { y: 1776, name: "Tuyên ngôn Độc lập", what: "quyền tự nhiên; chính quyền dựa trên sự đồng thuận" },
  { y: 1787, name: "Hiến pháp Hoa Kỳ", what: "ba nhánh quyền lực với cơ chế kiềm chế và cân bằng" },
  { y: 1789, name: "Tuyên ngôn Nhân quyền và Dân quyền", what: "Pháp: tự do, bình đẳng trước pháp luật" },
  { y: 1791, name: "Tuyên ngôn Nhân quyền Hoa Kỳ", what: "tự do ngôn luận, tôn giáo và báo chí" },
];
export const FED47 = 1788;
export const TL = { run: 20, from: 1530, to: 1800 };
export const tlYear = c => TL.from + (TL.to - TL.from) * clamp01((frac(c / TL.run) - 0.04) / 0.84);
export const EVENTS = [
  [COPERNICUS, "Copernicus: Mặt Trời ở trung tâm"], [GALILEO.moons, "Galileo nhìn thấy các mặt trăng của Sao Mộc"], [BACON, "Bacon: học hỏi bằng thí nghiệm"],
  [DESCARTES, "Descartes: “Tôi tư duy, nên tôi tồn tại”"], [NEWTON.principia, "Principia của Newton"], [1689, "Two Treatises của Locke"],
  [1748, "Montesquieu, Tinh thần pháp luật"], [1762, "Rousseau, The Social Contract"], [1776, "Tuyên ngôn Độc lập"],
  [1787, "Hiến pháp Hoa Kỳ"], [1791, "Tuyên ngôn Nhân quyền Hoa Kỳ"],
];
export const eventAt = y => [...EVENTS].reverse().find(e => e[0] <= y) ?? null;
