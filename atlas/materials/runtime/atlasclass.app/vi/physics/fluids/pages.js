// Chapter 8, page by page (AP Physics 1, Unit 8: fluids). Text and charts on the left page; on the
// right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { STATIONS, SC, PY6, PY7 } from './world.js';
import { COLOR } from '../engine/colors.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const kPa = (p, n = 1) => `${f(p / 1000, n)} kPa`;

// ---------- small SVG charts for the left page, with live cursors ----------
const W = 420, P = { l: 44, r: 14, t: 16, b: 30 };
export const CURSORS = {};       // key → (x, y) → [cx, cy]
function chart({ x0, x1, y0, y1, series, xlabel, ylabel, marks = [], cursors = [], label, h = 170, ylabels, xlabels }) {
  const H = h;
  const sx = x => P.l + (x - x0) / (x1 - x0) * (W - P.l - P.r), sy = y => P.t + (1 - (y - y0) / (y1 - y0)) * (H - P.t - P.b);
  for (const c of cursors) CURSORS[c] = (x, y) => [sx(x), sy(y)];
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const [yt, yb] = ylabels || [y1, y0], [xl, xr] = xlabels || [x0, x1];
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}">
    <rect class="frame" x="${P.l}" y="${P.t}" width="${W - P.l - P.r}" height="${H - P.t - P.b}"/>${paths}${mk}
    <text class="ax" x="${P.l - 6}" y="${sy(y1) + 4}" text-anchor="end">${yt}</text><text class="ax" x="${P.l - 6}" y="${sy(y0) + 4}" text-anchor="end">${yb}</text>
    <text class="ax" x="${P.l}" y="${H - 9}">${xl}</text><text class="ax" x="${W - P.r}" y="${H - 9}" text-anchor="end">${xr}</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">${ylabel}</text><text class="ax" x="${(P.l + W - P.r) / 2}" y="${H - 9}" text-anchor="middle">${xlabel}</text>
    ${cursors.map(c => `<circle class="cursor" r="4.5" cx="-20" cy="-20" data-cursor="${c}"/>`).join('')}
  </svg>`;
}
const sample = (fn, a, b, n = 120) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });

// Bernoulli's energy per volume at the three points, as stacked bars
function bernBars() {
  const H = 150, top = 85, sy = v => P.t + (1 - v / top) * (H - P.t - P.b), bw = 60;
  const cols = M.BERN.pts.map((p, k) => {
    const x = P.l + 40 + k * 120; let y0 = 0, out = '';
    for (const [val, fill] of [[p.P, COLOR.grid], [p.K / 1000 * 1000, COLOR.blueLo], [p.U, COLOR.mid]]) {
      const v = val / 1000; if (v > 0.01) out += `<rect x="${x}" y="${sy(y0 + v)}" width="${bw}" height="${sy(y0) - sy(y0 + v)}" fill="${fill}" stroke="${COLOR.mid}" stroke-width=".8"/>`; y0 += v;
    }
    return out + `<text class="lab" x="${x + bw / 2}" y="${H - 9}" text-anchor="middle">điểm ${k + 1}</text>`;
  }).join('');
  const tot = sy(M.BERN.E / 1000);
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Năng lượng trên một đơn vị thể tích tại ba điểm: phần áp suất, phần động năng và phần thế năng luôn cộng lại thành cùng một tổng">
    <line class="grid" x1="${P.l}" x2="${W - P.r}" y1="${sy(0)}" y2="${sy(0)}"/>${cols}
    <line class="trend" x1="${P.l}" x2="${W - P.r}" y1="${tot}" y2="${tot}"/><text class="lab" x="${W - P.r}" y="${tot - 6}" text-anchor="end">tổng ${f(M.BERN.E / 1000, 0)} kPa</text>
    <text class="ax" x="${P.l - 6}" y="${sy(top) + 4}" text-anchor="end">${top}</text><text class="ax" x="${P.l - 6}" y="${sy(0) + 4}" text-anchor="end">0</text>
    <text class="lab" x="${P.l + 6}" y="${P.t + 13}">kPa = kJ/m³: P (nhạt) + ½ρv² (xanh) + ρgy (xám)</text>
  </svg>`;
}

const at = (k, dx = 0, dy = 0.5, dz = 0) => [STATIONS[k] + dx, dy, dz];
const Bp = M.BERN.pts;

export const PAGES = [
  {
    kicker: "Chương 8", title: "Chất lưu", sub: 'density',
    body: `
      <p class="lede"><b>Chất lưu</b> là bất cứ thứ gì có thể chảy: chất lỏng hoặc chất khí. Các phân tử của nó không bị cố định tại chỗ, nên nó có hình dạng của vật chứa. Ta mô tả nó bằng <b>khối lượng riêng</b>, tức khối lượng trên một đơn vị thể tích:</p>
      <div class="eq">${tex(String.raw`\rho = \frac{m}{V}`)}</div>
      <p>Năm khối lập phương này đều có cạnh 10 cm, mỗi khối 1.0 L: cùng thể tích nhưng khối lượng rất khác nhau, từ ${f(M.MATERIALS[0].mass)} kg của nút bần đến ${f(M.MATERIALS[4].mass)} kg của sắt. Trên đồ thị khối lượng theo thể tích, mỗi vật liệu là một đường thẳng có hệ số góc là khối lượng riêng của nó.</p>
      <p>Khối lượng riêng thuộc về vật liệu, không phải vật thể: cắt đôi một khối thì cả <i>m</i> và <i>V</i> đều giảm một nửa. <b>Chất lưu lí tưởng</b> không nén được (khối lượng riêng không bao giờ đổi) và chảy không có ma sát. Nước gần như là một chất lưu như vậy.</p>
      <div class="charts">${chart({ x0: 0, x1: 1, y0: 0, y1: 3, xlabel: "thể tích (L)", ylabel: "khối lượng (kg): hệ số góc = ρ", label: "Khối lượng theo thể tích của năm vật liệu: các đường thẳng có hệ số góc là khối lượng riêng", h: 150,
        series: M.MATERIALS.map(m => ({ pts: [[0, 0], [Math.min(1, 3 / m.mass), Math.min(m.mass, 3)]], tag: { cork: [0.78, 0.24, 'cork'], ice: [0.62, 0.95, "nước đá, nước"], water: null, al: [0.66, 1.8, 'aluminium'], iron: [0.4, 2.3, 'iron'] }[m.key] })) })}</div>
      <p class="hintline">Nhấp vào các khối để cắt mỗi khối thành tám phần.</p>`,
    cam: { target: at('density', 0, 0.06), az: -14, el: 16, dist: 3.4 }, lit: 'blocks', scene: 'density', look: {},
    fig: "Năm khối lập phương 1 lít",
  },
  {
    kicker: '8.1', title: "Áp suất", sub: "lực phân bố trên một diện tích",
    body: `
      <p class="lede"><b>Áp suất</b> là lực ép vuông góc lên một bề mặt, trên một đơn vị diện tích:</p>
      <div class="eq">${tex(String.raw`P = \frac{F_\perp}{A}`)}</div>
      <p>Nó là đại lượng vô hướng, đo bằng pascal: 1 Pa = 1 N/m². Cùng một người nặng ${M.PERSON.m} kg (${f(M.PERSON.W, 0)} N) đứng hai lần trên tuyết:</p>
      <table class="data">
        <tr><th></th><th>diện tích</th><th>áp suất</th></tr>
        <tr><td>giày</td><td>${f(M.SHOE.A, 3)} m²</td><td>${kPa(M.P_SHOE)}</td></tr>
        <tr><td>giày đi tuyết</td><td>${f(M.SNOWSHOE.A, 2)} m²</td><td>${kPa(M.P_SNOW, 2)}</td></tr>
      </table>
      <p>Diện tích gấp tám lần, áp suất còn một phần tám, nên tuyết chịu được. Cái đinh thì ngược lại: đẩy đầu đinh 1 cm² với lực ${M.NAIL.F} N thì mũi đinh 0.5 mm² ép lên gỗ với áp suất ${f(M.NAIL.F / M.NAIL.tip / 1e6, 0)} MPa.</p>
      <div class="charts">${chart({ x0: 0, x1: 0.5, y0: 0, y1: 30, xlabel: "diện tích tiếp xúc (m²)", ylabel: "P = W/A (kPa)", label: "Áp suất theo diện tích tiếp xúc với cùng một trọng lượng: P giảm theo 1/A", h: 118,
        series: [{ pts: sample(A => Math.min(M.PERSON.W / A / 1000, 30), 0.0229, 0.5) }], marks: [[M.SHOE.A, M.P_SHOE / 1000, 'shoes'], [M.SNOWSHOE.A, M.P_SNOW / 1000, 'snowshoes', -40, -10]] })}</div>
      <p class="hintline">Mũi tên: lực đẩy lên tuyết, mỗi mũi tên ứng với 125 cm², ${f(SC.shoeP * 1e5, 1)} cm cho mỗi kPa. Nhấp để nhấc những người lên.</p>`,
    cam: { target: at('pressure', 0, 0.9), az: -18, el: 12, dist: 10.5 }, lit: 'feet', scene: 'pressure', look: {},
    fig: "Cùng trọng lượng, diện tích lớn hơn",
  },
  {
    kicker: '8.2', title: "Áp suất và độ sâu", sub: "trọng lượng của cột nước phía trên",
    body: `
      <p class="lede">Dưới nước, áp suất đến từ trọng lượng của lớp nước phía trên. Một cột nước cao <i>h</i> và diện tích <i>A</i> nặng ρ<i>Ah g</i>, nên nó cộng thêm ρ<i>gh</i> vào áp suất ở đỉnh:</p>
      <div class="eq">${tex(String.raw`P = P_0 + \rho g h`)}</div>
      <p><i>P</i><sub>0</sub> = ${kPa(M.P0)} là áp suất khí quyển ép lên mặt nước. <i>P</i> là áp suất <b>tuyệt đối</b>; riêng ρ<i>gh</i> là áp suất <b>dư</b>, phần vượt quá áp suất khí quyển. Cứ mỗi ${f(M.P0 / (M.RHO * M.G), 1)} m nước lại thêm khoảng một atm: ở độ sâu 10 m thợ lặn chịu ${kPa(M.pAt(10), 0)}.</p>
      <p>Ở cùng một độ sâu, áp suất như nhau theo mọi hướng, bất kể hình dạng của nước xung quanh.</p>
      <div class="charts">${chart({ x0: 0, x1: 12, y0: 0, y1: 240, xlabel: "độ sâu h (m)", ylabel: "áp suất (kPa)", cursors: ['depth', 'gauge'], label: "Áp suất tuyệt đối và áp suất dư theo độ sâu: các đường thẳng song song", h: 150,
        series: [{ pts: [[0, M.P0 / 1000], [12, M.pAt(12) / 1000]], tag: [7.4, M.pAt(7.4) / 1000 + 4, 'absolute'] }, { cls: 'trend', pts: [[0, 0], [12, M.gauge(12) / 1000]], tag: [8.6, M.gauge(8.6) / 1000 - 32, "áp suất dư ρgh"] }] })}</div>
      <p class="hintline">Mũi tên ${f(SC.lakeP * 1e5, 1)} cm cho mỗi kPa. Nhấp vào thợ lặn để thấy cột nước phía trên.</p>`,
    cam: { target: at('depth', 0.2, 6.4), az: -12, el: 6, dist: 44 }, lit: 'diver', scene: 'depth', look: {},
    fig: "Một thợ lặn, từ độ sâu 1 m đến 10 m",
  },
  {
    kicker: '8.3', title: "Nguyên lý Pascal", sub: "một lực đẩy được truyền đi khắp nơi",
    body: `
      <p class="lede">Nén một chất lỏng đựng kín trong bình thì áp suất tăng thêm truyền đến mọi phần của chất lỏng và mọi thành bình mà không bị giảm. Đó là <b>nguyên lí Pascal</b>.</p>
      <p>Một lực đẩy ${M.PASCAL.F1} N lên pit-tông nhỏ làm áp suất tăng thêm ${tex.inline(String.raw`\Delta P = \frac{F_1}{A_1}`)} = ${kPa(M.PASCAL.dP, 2)} ở mọi nơi. Dưới pit-tông lớn, có diện tích gấp ${f(M.PASCAL.A2 / M.PASCAL.A1, 0)} lần, cùng Δ<i>P</i> ấy cho lực ${f(M.PASCAL.F2, 0)} N, đủ để nâng vật nặng ${f(M.PASCAL.load, 1)} kg:</p>
      <div class="eq">${tex(String.raw`\frac{F_1}{A_1} = \frac{F_2}{A_2}`)}</div>
      <p>Không có gì miễn phí. Nước không bị nén được, nên thể tích bị đẩy xuống ở bên trái sẽ dâng lên ở bên phải: <i>A</i><sub>1</sub><i>d</i><sub>1</sub> = <i>A</i><sub>2</sub><i>d</i><sub>2</sub>. Pit-tông lớn dịch chuyển ít hơn ${f(M.PASCAL.A2 / M.PASCAL.A1, 0)} lần, nên công vào bằng công ra, <i>F</i><sub>1</sub><i>d</i><sub>1</sub> = <i>F</i><sub>2</sub><i>d</i><sub>2</sub>.</p>
      <table class="data">
        <tr><th></th><th>diện tích</th><th>lực</th><th>dịch chuyển</th></tr>
        <tr><td>pit-tông nhỏ</td><td>${f(M.PASCAL.A1 * 1e4, 0)} cm²</td><td>${M.PASCAL.F1} N</td><td>${f(M.PASCAL.stroke * 100, 0)} cm</td></tr>
        <tr><td>pit-tông lớn</td><td>${f(M.PASCAL.A2 * 1e4, 0)} cm²</td><td>${f(M.PASCAL.F2, 0)} N</td><td>${f(M.PASCAL.stroke * 100 * M.PASCAL.A1 / M.PASCAL.A2, 0)} cm</td></tr>
      </table>
      <p class="hintline">Mỗi mũi tên nhỏ là Δ<i>P</i> trên một mảnh diện tích ${f(M.PASCAL.A1 * 1e4, 0)} cm²: một mũi tên dưới pit-tông nhỏ, mười sáu mũi tên dưới pit-tông lớn. Nhấp để xem Δ<i>P</i> trên mọi thành bình.</p>`,
    cam: { target: at('pascal', -0.15, 0.8), az: -18, el: 14, dist: 7.2 }, lit: 'pascal', scene: 'pascal', look: {},
    fig: "Cùng ΔP, diện tích lớn gấp mười sáu lần",
  },
  {
    kicker: '8.4', title: "Lực đẩy Archimedes", sub: "Nguyên lý Archimedes",
    body: `
      <p class="lede">Nước đẩy lên mọi mặt của vật chìm trong nó, và càng xuống sâu thì đẩy càng mạnh. Các lực đẩy ngang triệt tiêu nhau; lực đẩy lên ở mặt đáy lớn hơn lực đẩy xuống ở mặt trên. Hiệu của chúng là <b>lực đẩy Archimedes</b>.</p>
      <p>Với khối lập phương cạnh <i>s</i>: (<i>P</i><sub>đáy</sub> − <i>P</i><sub>trên</sub>)<i>s</i>² = ρ<i>gs</i>·<i>s</i>² = ρ<i>Vg</i>, chính là trọng lượng của phần nước bị vật chiếm chỗ:</p>
      <div class="eq">${tex(String.raw`F_b = \rho_\text{fluid} V_\text{displaced}\, g`)}</div>
      <p>Lực này tăng dần khi khối lập phương chìm vào nước, rồi giữ nguyên ở ${f(M.BUOY.Fb, 0)} N dù chìm sâu đến đâu. Sợi dây giữ phần còn lại, tức là <b>trọng lượng biểu kiến</b> <i>T</i> = <i>W</i> − <i>F</i><sub>b</sub> = ${f(M.BUOY.W - M.BUOY.Fb, 0)} N thay vì ${f(M.BUOY.W, 0)} N.</p>
      <div class="charts">${chart({ x0: -0.35, x1: 0.75, y0: 0, y1: 900, xlabel: "độ sâu của mặt đáy (m)", ylabel: "lực (N)", cursors: ['fb', 'T'], label: "Lực đẩy Archimedes và lực căng dây theo độ sâu của khối lập phương", h: 140, xlabels: ['−0.35', '0.75'],
        series: [{ pts: sample(d => M.buoy(M.BUOY.L0 - d).Fb, -0.35, 0.75), tag: [0.45, M.BUOY.Fb + 10, 'F_b'] }, { pts: sample(d => M.buoy(M.BUOY.L0 - d).T, -0.35, 0.75), tag: [0.45, M.BUOY.W - M.BUOY.Fb + 10, "T = W − F_b"] }, { cls: 'trend', pts: [[-0.35, M.BUOY.W], [0.75, M.BUOY.W]], tag: [0.6, M.BUOY.W + 10, 'W'] }] })}</div>
      <p class="hintline">Áp suất dư, ${f(SC.buoyP * 1e5, 1)} cm cho mỗi kPa; lực ${f(SC.buoyF * 1000, 1)} mm cho mỗi N. Nhấp để xem tổng lực đẩy lên từng mặt.</p>`,
    cam: { target: at('buoy', 0, 0.95), az: -20, el: 8, dist: 6.8 }, lit: 'cube', scene: 'buoy', look: {},
    fig: `Một khối lập phương nhôm ${f(M.BUOY.s * 100, 0)} cm treo trên sợi dây`,
  },
  {
    kicker: '8.5', title: "Nổi hay chìm", sub: "so sánh khối lượng riêng",
    body: `
      <p class="lede">Nếu vật có khối lượng riêng nhỏ hơn nước thì nó chỉ chìm đến khi phần nước bị chiếm chỗ nặng bằng chính nó: ρ<sub>chất lưu</sub><i>V</i><sub>chìm</sub><i>g</i> = ρ<sub>vật</sub><i>Vg</i>, nên</p>
      <div class="eq">${tex(String.raw`\frac{V_\text{under}}{V} = \frac{\rho_\text{obj}}{\rho_\text{fluid}}`)}</div>
      <table class="data">
        <tr><th></th><th>ρ (kg/m³)</th><th>kết quả</th></tr>
        <tr><td>khối gỗ</td><td>${M.WOOD.rho}</td><td>nổi, chìm ${f(100 * M.WOOD.draft / M.WOOD.s, 0)}%</td></tr>
        <tr><td>đá</td><td>${M.ICE.rho}</td><td>nổi, chìm ${f(100 * M.ICE.draft / M.ICE.s, 1)}%</td></tr>
        <tr><td>bi thép</td><td>${M.BALL.rho}</td><td>chìm</td></tr>
        <tr><td>tàu thép, trung bình</td><td>${f(M.SHIP.avg, 0)}</td><td>nổi, chìm sâu ${f(M.SHIP.draft * 100, 1)} cm</td></tr>
      </table>
      <p>Một tảng băng trôi trong nước biển chìm ${f(100 * M.fractionUnder(917, M.RHO_SEA), 0)}%. Lực đẩy <i>F</i><sub>b</sub> = ${f(M.BALL.Fb, 0)} N của viên bi không bù được trọng lượng ${f(M.BALL.W, 0)} N của nó; sàn đẩy lên phần còn lại. Con tàu là thép được tạo hình để chứa không khí.</p>
      <div class="charts">${chart({ x0: 0, x1: 1.5, y0: 0, y1: 1.15, xlabel: "ρ_vật / ρ_nước", ylabel: "phần chìm trong nước", label: "Tỉ lệ thể tích chìm theo tỉ số khối lượng riêng: bằng tỉ số đó, tối đa là 1, vượt quá thì vật chìm", h: 104, ylabels: ['', '0'],
        series: [{ pts: [[0, 0], [1, 1], [1.5, 1]], tag: [1.02, 1.0, "chìm →"] }], marks: [[M.SHIP.avg / 1000, M.SHIP.avg / 1000, 'ship'], [0.6, 0.6, 'wood'], [0.917, 0.917, 'ice', -26, -8]] })}</div>
      <p class="hintline">Lực ${f(SC.floatF * 1000, 1)} mm cho mỗi N. Nhấp để nhấc phần nước bị chiếm chỗ ra.</p>`,
    cam: { target: at('float', 0.15, 0.55), az: -10, el: 9, dist: 12.5 }, lit: 'float', scene: 'float', look: {},
    fig: "Gỗ, nước đá, một quả bóng thép, một con tàu thép",
  },
  {
    kicker: '8.6', title: "Phương trình liên tục", sub: "lượng chảy vào bằng lượng chảy ra",
    body: `
      <p class="lede">Nước không bị nén và ống không rò rỉ, nên mỗi giây cùng một thể tích nước đi qua mọi tiết diện. Đó là <b>lưu lượng thể tích</b>, <i>Q</i> = <i>Av</i>:</p>
      <div class="eq">${tex(String.raw`A_1 v_1 = A_2 v_2`)}</div>
      <p>Ống thu hẹp còn một nửa bán kính, tức một phần tư diện tích, nên nước chảy nhanh gấp bốn lần: từ ${f(M.FLOW.v1, 1)} m/s lên ${f(M.FLOW.v2, 1)} m/s. <i>Q</i> = ${f(M.FLOW.Q * 1000, 0)} L/s ở mọi nơi.</p>
      <p>Hãy theo dõi lát nước màu sẫm: ở chỗ rộng nó ngắn và dày; ở chỗ hẹp cùng thể tích ấy dài và mỏng. Lấy ngón tay bịt đầu vòi nước cũng tạo hiệu ứng như vậy.</p>
      <div class="charts">${chart({ x0: 0, x1: 0.3, y0: 0, y1: 3, xlabel: "diện tích tiết diện A (m²)", ylabel: "tốc độ v = Q/A (m/s)", cursors: ['flow'], label: "Tốc độ theo diện tích tiết diện: v giảm theo 1/A", h: 150,
        series: [{ pts: sample(A => Math.min(M.FLOW.Q / A, 3), M.FLOW.Q / 3, 0.3) }], marks: [[M.FLOW.A1, M.FLOW.v1, 'A₁', -6, -10], [M.FLOW.A2, M.FLOW.v2, 'A₂']] })}</div>
      <p class="hintline">Vận tốc ${f(SC.flowV * 100, 0)} cm cho mỗi m/s. Nhấp vào ống để kéo hai tiết diện ra.</p>`,
    cam: { target: at('continuity', 0, PY6 + 0.1), az: -12, el: 14, dist: 14 }, lit: 'pipe', scene: 'continuity', look: {},
    fig: "Diện tích giảm bốn lần, tốc độ tăng bốn lần",
  },
  {
    kicker: '8.7', title: "Bernoulli", sub: "bảo toàn năng lượng cho chất lưu",
    body: `
      <p class="lede">Hãy theo dõi một phần nước dọc theo ống. Ở nơi nó chảy nhanh lên, phải có thứ gì đó đẩy nó về phía trước: áp suất phía sau phải cao hơn phía trước. Vì vậy <b>dòng chảy nhanh thì áp suất thấp</b>.</p>
      <p>Năng lượng trên một đơn vị thể tích được bảo toàn dọc theo dòng chảy (chất lưu lí tưởng, chảy ổn định):</p>
      <div class="eq">${tex(String.raw`P + \tfrac12\rho v^2 + \rho g y = \text{constant}`)}</div>
      <table class="data">
        <tr><th></th><th><i>v</i></th><th><i>y</i></th><th><i>P</i> (áp suất dư)</th></tr>
        ${Bp.map((p, k) => `<tr><td>${k + 1} ${["rộng, thấp", "hẹp, thấp", "rộng, cao"][k]}</td><td>${f(p.v, 1)} m/s</td><td>${f(p.y, 1)} m</td><td>${kPa(p.P)}</td></tr>`).join('')}
      </table>
      <div class="charts">${bernBars()}</div>
      <p class="hintline">Nửa tốc độ. Áp suất ${f(SC.bernP * 1e5, 1)} cm cho mỗi kPa. Nhấp để đặt các cột bên cạnh ống.</p>`,
    cam: { target: at('bernoulli', 0.8, PY7 + 0.6), az: -12, el: 10, dist: 24.5 }, lit: 'bernoulli', scene: 'bernoulli', look: {},
    fig: "Nhanh ở chỗ hẹp, chậm ở chỗ cao",
  },
  {
    kicker: '8.8', title: "Định luật Torricelli", sub: "tia nước phun ra từ một lỗ",
    body: `
      <p class="lede">Nước thoát ra từ một lỗ nằm dưới mặt thoáng một đoạn <i>h</i>. Áp dụng Bernoulli từ mặt thoáng hở (áp suất khí quyển, gần như đứng yên) đến tia nước (lại là áp suất khí quyển): các số hạng áp suất triệt tiêu, còn lại ρ<i>gh</i> = ½ρ<i>v</i>², nên</p>
      <div class="eq">${tex(String.raw`v = \sqrt{2gh}`)}</div>
      <p>Đó là tốc độ của một giọt nước rơi tự do qua độ cao <i>h</i>. Ở đây <i>h</i> ban đầu là ${f(M.TANK.h0, 1)} m, nên <i>v</i> = ${f(M.torricelli(M.TANK.h0))} m/s. Khi bể cạn dần, <i>h</i> và <i>v</i> cùng giảm.</p>
      <p>Khi ra ngoài, mỗi giọt nước là một vật bị ném: <i>v</i> theo phương ngang, rơi ${f(M.TANK.yh, 2)} m trong ${f(M.jetFlight, 3)} s. Tầm xa của nó là ${tex.inline(String.raw`vt = 2\sqrt{h\,y_\text{hole}}`)}, bằng ${f(M.jetRange(M.TANK.h0))} m khi bể đầy.</p>
      <div class="charts">${chart({ x0: 0, x1: 1.2, y0: 0, y1: 5, xlabel: "độ cao cột nước phía trên lỗ h (m)", ylabel: "tốc độ tia nước v (m/s)", cursors: ['tank'], label: "Tốc độ tia nước theo chiều cao cột nước: căn bậc hai của 2gh", h: 150,
        series: [{ pts: sample(h => M.torricelli(h), 0, 1.2) }] })}</div>
      <p class="hintline">Vận tốc ${f(SC.jetV * 100, 0)} cm cho mỗi m/s. Nhấp vào bể để tách vận tốc của một giọt nước.</p>`,
    cam: { target: at('torricelli', -0.05, 1.15), az: -14, el: 10, dist: 10 }, lit: 'tank', scene: 'torricelli', look: {},
    fig: "Bình nước chảy ra qua một lỗ",
  },
];

// ---------- click a scene: what it breaks into ----------
const b4 = s => s.st4;
export const PLATES = {
  blocks: { text: `Mỗi khối lập phương tách thành tám khối nhỏ hơn. Mỗi mảnh có khối lượng bằng một phần tám và thể tích bằng một phần tám, nên khối lượng riêng không đổi. Khối lượng riêng là tính chất của chất liệu, không phụ thuộc vào lượng bạn có.`,
    facts: () => M.MATERIALS.map(m => [`${m.name}: ${f(m.mass / 8, 3)} kg / 0.125 L`, `${m.rho} kg/m³`]) },
  feet: { text: `Hai người được nhấc lên, để lại các vết tiếp xúc trên tuyết. Tổng lực là ${f(M.PERSON.W, 0)} N như nhau cho cả hai; giày đi tuyết trải lực đó trên diện tích lớn gấp tám lần, nên mỗi vết bị ép nhẹ hơn tám lần.`,
    facts: () => [["trọng lượng W", `${f(M.PERSON.W, 0)} N`], ["giày: W / A", `${f(M.PERSON.W, 0)} / ${f(M.SHOE.A, 3)} = ${kPa(M.P_SHOE)}`], ["giày đi tuyết: W / A", `${f(M.PERSON.W, 0)} / ${f(M.SNOWSHOE.A, 2)} = ${kPa(M.P_SNOW, 2)}`], ['ratio', `${f(M.P_SHOE / M.P_SNOW, 0)}×`]] },
  diver: { text: `Cột màu sẫm hơn là phần nước nằm ngay phía trên người thợ lặn, có tiết diện 1 m². Trọng lượng của nó, phân bố trên 1 m² đó, là áp suất dư ρgh. Cộng thêm khí quyển ở trên cùng thì được áp suất tuyệt đối. Các mũi tên từ phía dưới dài hơn một chút so với từ phía trên: chân của người thợ lặn nằm sâu hơn đầu.`,
    facts: s => { const d = M.diveDepth(s.clock); return [["độ sâu h", `${f(d, 2)} m`], ["trọng lượng cột nước ρ(1 m²)h g", `${f(M.gauge(d) / 1000, 1)} kN`], ["áp suất dư ρgh", kPa(M.gauge(d))], ["áp suất tuyệt đối P₀ + ρgh", kPa(M.pAt(d))], ["tính theo atm", `${f(M.pAt(d) / M.P0, 2)} atm`]]; } },
  pascal: { text: `Áp suất tăng thêm do lực đẩy là như nhau trên mọi thành bình và cả hai pit-tông. Điều khác nhau là diện tích mà nó tác dụng: diện tích dưới pit-tông lớn gấp mười sáu lần, nên lực cũng lớn gấp mười sáu lần.`,
    facts: s => { const p = M.pascal(s.clock); return [["ΔP ở mọi điểm", kPa(M.PASCAL.dP, 2)], ["F₁ = ΔP·A₁", `${M.PASCAL.F1} N`], ["F₂ = ΔP·A₂", `${f(M.PASCAL.F2, 0)} N`], ["pit-tông nhỏ đi xuống d₁", `${f(p.d1 * 100, 1)} cm`], ["pit-tông lớn đi lên d₂", `${f(p.d2 * 100, 2)} cm`], ["công F₁d₁ = F₂d₂", `${f(M.PASCAL.F1 * p.d1, 2)} J`]]; } },
  cube: { text: `Các mũi tên trên mỗi mặt được thay bằng tổng lực đẩy lên mặt đó, <i>P</i>·<i>A</i> đặt tại tâm của mặt. Bốn mặt bên triệt tiêu nhau từng đôi. Đáy trừ đi mặt trên là lực đẩy Archimedes, bằng trọng lượng của phần nước bị khối lập phương chiếm chỗ.`,
    facts: s => { const b = b4(s), A = M.BUOY.s ** 2, top = M.gaugeAtY(b.yb + M.BUOY.s, b.L) * A, bot = M.gaugeAtY(b.yb, b.L) * A;
      return [["hướng lên ở mặt dưới", `${f(bot, 1)} N`], ["hướng xuống ở mặt trên", `${f(top, 1)} N`], ["F_b = mặt dưới − mặt trên", `${f(bot - top, 1)} N`], ["ρ V_chìm g", `${f(b.Fb, 1)} N`], ["lực căng T = W − F_b", `${f(b.T, 1)} N`], ["mực nước dâng lên", `${f((b.L - M.BUOY.L0) * 1000, 1)} mm`]]; } },
  float: { text: `Mỗi khối màu xanh là phần nước bị vật chiếm chỗ, được nhấc ra. Với các vật nổi, nó nặng đúng bằng vật. Viên bi thép chiếm chỗ toàn bộ thể tích của nó mà vẫn không đủ.`,
    facts: () => [["gỗ: W = F_b", `${f(M.WOOD.W, 0)} N`], ["băng: W = F_b", `${f(M.ICE.W, 0)} N`], ["quả cầu thép: W, F_b", `${f(M.BALL.W, 0)} N, ${f(M.BALL.Fb, 0)} N`], ["tàu: W = F_b", `${f(M.SHIP.W, 0)} N (${f(M.SHIP.m, 1)} kg thép)`]] },
  pipe: { text: `Hai tiết diện được kéo ra. Mỗi giây có ${f(M.FLOW.Q * 1000, 0)} L đi qua cả hai: qua ${f(M.FLOW.A1, 3)} m² với tốc độ ${f(M.FLOW.v1, 1)} m/s, và qua ${f(M.FLOW.A2, 3)} m² với tốc độ ${f(M.FLOW.v2, 1)} m/s.`,
    facts: s => { const A = M.PIPE1.area(s.slab6); return [['A₁v₁', `${f(M.FLOW.A1, 4)} × ${f(M.FLOW.v1, 1)} = ${f(M.FLOW.Q, 4)} m³/s`], ['A₂v₂', `${f(M.FLOW.A2, 4)} × ${f(M.FLOW.v2, 1)} = ${f(M.FLOW.Q, 4)} m³/s`], ["lát cắt tối màu: A", `${f(A, 4)} m²`], ["tốc độ của nó Q/A", `${f(M.FLOW.Q / A, 2)} m/s`]]; } },
  bernoulli: { text: `Phía sau mỗi điểm là năng lượng trên một đơn vị thể tích của nó: áp suất (nhạt), động năng ½ρv² (xanh) và thế năng ρgy (xám). Các phần trao đổi với nhau nhưng các cột luôn cao bằng nhau. Sự trao đổi này cũng nâng cánh máy bay: không khí trượt qua mặt trên cong của cánh chuyển động nhanh hơn, nên ép từ trên xuống nhỏ hơn từ dưới lên.`,
    facts: () => Bp.map((p, k) => [`điểm ${k + 1}: P + ½ρv² + ρgy`, `${f(p.P / 1000, 1)} + ${f(p.K / 1000, 1)} + ${f(p.U / 1000, 1)} = ${f((p.P + p.K + p.U) / 1000, 1)} kPa`]) },
  tank: { text: `Đường nét đứt là quỹ đạo ứng với tốc độ hiện tại. Giọt nước được vẽ 0.25 s sau khi rời lỗ có cùng tốc độ ngang v như lúc rời đi (màu xám, nằm ngang) và đã thêm g·t hướng xuống (màu xám, hướng xuống).`,
    facts: s => { const h = s.h8, v = M.torricelli(h); return [['h', `${f(h)} m`], ["v = √(2gh)", `${f(v)} m/s`], ["½v² = gh", `${f(0.5 * v * v, 2)} = ${f(M.G * h, 2)} J/kg`], ["thời gian rơi", `${f(M.jetFlight, 3)} s`], ['range', `${f(M.jetRange(h))} m`]]; } },
};
