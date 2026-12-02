// The chapter, page by page: text on the left, and for the figure on the right the camera,
// the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, RAIN_V, RIV, PULLS } from './world.js';
import { tex } from '../engine/tex.js';
import { COLOR } from '../engine/colors.js';

const f = (x, n = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
const tau = M.STROBE;
const deg = r => (r * 180 / Math.PI).toFixed(1);

// ---------- small SVG charts for pages 1.7–1.10 (live parts are updated in main.js) ----------
const CW = 420, CH = 86, CP = { l: 40, r: 12, t: 9, b: 19 };
export const KR = {
  rain: { x0: 0, x1: 30, y0: 0, y1: 90 },
  map: { x0: -2, x1: 16, y0: 0, y1: 24 },
  pa: { x0: 0, x1: 5, y0: 0, y1: 6 }, pv: { x0: 0, x1: 5, y0: 0, y1: 12 }, px: { x0: 0, x1: 5, y0: 0, y1: 45 },
  cx: { x0: 0, x1: 2, y0: -3, y1: 3 }, cv: { x0: 0, x1: 2, y0: -3, y1: 9 }, ca: { x0: 0, x1: 2, y0: 0, y1: 12 },
};
export const KC = {
  sx: (x, R) => CP.l + (x - R.x0) / (R.x1 - R.x0) * (CW - CP.l - CP.r),
  sy: (y, R) => CP.t + (1 - (y - R.y0) / (R.y1 - R.y0)) * (CH - CP.t - CP.b),
};
const samples = (n, a, b, fn) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, fn(x)]; });
function kchart(R, { series, xlabel, ylabel, label, live = '', marks = [] }) {
  const sx = x => KC.sx(x, R), sy = y => KC.sy(y, R);
  const paths = series.map(s => `<path class="${s.cls || 'curve'}" d="${s.pts.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`).join('')}"/>` + (s.tag ? `<text class="lab" x="${sx(s.tag[0]) + 4}" y="${sy(s.tag[1]) - 6}">${s.tag[2]}</text>` : '')).join('');
  const mk = marks.map(([x, y, t, dx = 6, dy = 14]) => `<circle class="mark" cx="${sx(x)}" cy="${sy(y)}" r="3.5"/><text class="ax" x="${sx(x) + dx}" y="${sy(y) + dy}">${t}</text>`).join('');
  const zero = R.y0 < 0 ? `<line class="zero" x1="${CP.l}" x2="${CW - CP.r}" y1="${sy(0)}" y2="${sy(0)}"/>` : '';
  const fmt = v => (v < 0 ? '−' : '') + Math.abs(v);
  return `<svg class="chart" viewBox="0 0 ${CW} ${CH}" role="img" aria-label="${label}">
    <rect class="frame" x="${CP.l}" y="${CP.t}" width="${CW - CP.l - CP.r}" height="${CH - CP.t - CP.b}"/>${zero}${live}${paths}${mk}
    <text class="ax" x="${CP.l - 6}" y="${sy(R.y1) + 4}" text-anchor="end">${fmt(R.y1)}</text><text class="ax" x="${CP.l - 6}" y="${sy(R.y0) + 4}" text-anchor="end">${fmt(R.y0)}</text>
    <text class="ax" x="${CP.l}" y="${CH - 7}">${R.x0}</text><text class="ax" x="${CW - CP.r}" y="${CH - 7}" text-anchor="end">${R.x1}</text>
    <text class="lab" x="${CP.l + 6}" y="${CP.t + 13}">${ylabel}</text><text class="ax" x="${(CP.l + CW - CP.r) / 2}" y="${CH - 7}" text-anchor="middle">${xlabel}</text>
  </svg>`;
}
// live pieces: a shaded area (filled by main.js), a red tangent, a cursor
const AREA = k => `<path data-area="${k}" style="fill:rgba(229,72,77,.18);stroke:none"/>`;
const TAN = k => `<line data-tan="${k}" style="stroke:${COLOR.red};stroke-width:1.4"/>`;
const CUR = k => `<circle class="cursor" r="4.5" data-cursor="${k}"/>`;

export const PAGES = [
  {
    kicker: "Chương 1", title: "Động học", sub: "mô tả chuyển động",
    body: `
      <p class="lede">Động học mô tả chuyển động bằng ba đại lượng: vật ở đâu, đang chuyển động nhanh thế nào, và điều đó thay đổi ra sao. Nó không hỏi vì sao.</p>
      <p>Mọi thứ trong chương này đều xuất phát từ một quả bóng được ném thẳng đứng lên với tốc độ ${f(M.VY0)} m/s. Khi rời khỏi tay, lực duy nhất tác dụng lên nó là trọng lực, nên nó <b>rơi tự do</b>. Điều đó đúng cả khi bóng đi lên lẫn khi đi xuống.</p>
      <p>Bóng đi lên trong ${f(M.T / 2)} s, dừng lại ở độ cao ${f(M.H)} m, và chạm đất sau ${f(M.T)} s kể từ lúc ném. Hình chạy với tốc độ một nửa.</p>`,
    cam: { target: [-1.0, 2.7, 0], az: 22, el: 7, dist: 21 }, lit: 'ball', look: { strobe: 1, level: 1 },
    fig: "Quả bóng ném thẳng đứng lên trên",
  },
  {
    kicker: '1.1', title: "Vị trí", sub: "độ dời và quãng đường",
    body: `
      <p class="lede"><b>Vị trí</b> <i>y</i> cho biết quả bóng ở đâu, đo từ một gốc. Ở đây gốc là điểm ném, và chiều hướng lên là chiều dương.</p>
      <p><b>Độ dời</b> Δ<i>y</i> = <i>y</i><sub>f</sub> − <i>y</i><sub>0</sub> là độ thay đổi vị trí tổng cộng. Nó là một vectơ: có độ lớn và hướng (mũi tên đen bên cạnh trục).</p>
      <p><b>Quãng đường</b> là tổng chiều dài đường đi. Nó là đại lượng vô hướng và không bao giờ âm.</p>
      <table class="data">
        <tr><th></th><th>độ dời</th><th>quãng đường</th></tr>
        <tr><td>từ lúc ném → điểm cao nhất</td><td>+${f(M.H)} m</td><td>${f(M.H)} m</td></tr>
        <tr><td>từ lúc ném → lúc chạm đất</td><td>0.00 m</td><td>${f(2 * M.H)} m</td></tr>
      </table>`,
    cam: { target: [-0.3, 2.9, 0], az: -16, el: 6, dist: 15 }, lit: 'staff', look: { disp: 1 },
    fig: "Trục tọa độ vị trí",
  },
  {
    kicker: '1.2', title: "Vận tốc", sub: "và tốc độ, không giống với vận tốc",
    body: `
      <p class="lede"><b>Vận tốc</b> ${tex.inline(String.raw`v = \frac{\Delta y}{\Delta t}`)} cho biết vị trí thay đổi nhanh thế nào, kèm theo hướng. <b>Tốc độ</b> là độ lớn của nó, không có hướng.</p>
      <p>Mũi tên là vận tốc. Nó bắt đầu ở +${f(M.VY0)} m/s, nhỏ dần về không ở điểm cao nhất, rồi lớn dần theo hướng xuống cho đến −${f(M.VY0)} m/s lúc chạm đất. Tốc độ lúc ném và lúc chạm đất bằng nhau; còn vận tốc thì không.</p>
      <p>Sự phân biệt này cũng áp dụng cho các giá trị trung bình trong cả chuyến bay:</p>
      <table class="data">
        <tr><td>vận tốc trung bình</td><td>${tex.inline(String.raw`\Delta y/\Delta t = 0 / ${f(M.T)} = 0\ \text{m/s}`)}</td></tr>
        <tr><td>tốc độ trung bình</td><td>${tex.inline(String.raw`\text{distance}/\Delta t = ${f(2 * M.H)} / ${f(M.T)} = ${f(2 * M.H / M.T)}\ \text{m/s}`)}</td></tr>
      </table>`,
    cam: { target: [0.1, 3.0, 0.2], az: 24, el: 8, dist: 18 }, lit: 'vArrow', look: {},
    fig: "Vận tốc",
  },
  {
    kicker: '1.3', title: "Gia tốc", sub: "tốc độ biến thiên của vận tốc",
    body: `
      <p class="lede"><b>Gia tốc</b> ${tex.inline(String.raw`a = \frac{\Delta v}{\Delta t}`)}. Với quả bóng này, nó luôn bằng −${f(M.G)} m/s²: lúc đi lên, ở điểm cao nhất và lúc đi xuống. Mũi tên đỏ không bao giờ thay đổi.</p>
      <p>Các quả bóng mờ là ảnh chụp hoạt nghiệm, cứ ${f(tau, 1)} s một lần. Khi đi lên, các khoảng cách thu hẹp dần một lượng <i>g</i>τ² = ${f(M.G * tau * tau)} m mỗi lần. Khi đi xuống, các ảnh rơi đúng vào những độ cao như cũ.</p>
      <p><b>Nhanh dần hay chậm dần?</b> Hãy so sánh dấu. Khi <i>v</i> và <i>a</i> trái dấu thì bóng chậm dần (khi đi lên). Khi chúng cùng dấu thì bóng nhanh dần (khi đi xuống). Cả hai đều là gia tốc. Không có “gia tốc hãm” riêng biệt.</p>
      <p class="live" id="live-sign"></p>`,
    cam: { target: [0.1, 2.75, 0], az: -6, el: 5, dist: 15.5 }, lit: 'aArrow', look: { strobe: 1 },
    fig: "Hình ảnh hoạt nghiệm, mỗi " + tau.toFixed(1) + ' s',
  },
  {
    kicker: '1.4', title: "Đồ thị chuyển động", sub: "hệ số góc và diện tích",
    body: `
      <p class="lede">Ba đồ thị mô tả cùng một chuyển động bay. Đồ thị vị trí được vẽ đúng tỉ lệ: độ cao trên đồ thị chính là độ cao thật của quả bóng.</p>
      <ul class="rules">
        <li>hệ số góc của đồ thị <i>x</i>–<i>t</i> = vận tốc</li>
        <li>hệ số góc của đồ thị <i>v</i>–<i>t</i> = gia tốc</li>
        <li>diện tích dưới đồ thị <i>v</i>–<i>t</i> = độ dời</li>
        <li>diện tích dưới đồ thị <i>a</i>–<i>t</i> = độ biến thiên vận tốc</li>
      </ul>
      <p>Gia tốc không đổi cho đường thẳng nằm ngang trên đồ thị <i>a</i>–<i>t</i>, đường thẳng trên đồ thị <i>v</i>–<i>t</i> và parabol trên đồ thị <i>x</i>–<i>t</i>. Mỗi đồ thị có bậc "lũy thừa" thấp hơn đồ thị ở trên nó một bậc.</p>
      <p class="hintline">Nhấp vào một đồ thị để xem hệ số góc và diện tích của nó.</p>`,
    cam: { target: [-7.6, 3.0, -1.0], az: 0, el: 3, dist: 40 }, lit: 'boardX', look: { level: 1 },
    fig: "Vị trí, vận tốc và gia tốc theo thời gian",
  },
  {
    kicker: '1.5', title: "Các phương trình động học", sub: "chỉ với gia tốc không đổi",
    body: `
      <p class="lede">Năm đại lượng mô tả chuyển động này: Δ<i>y</i>, <i>v</i><sub>0</sub>, <i>v</i>, <i>a</i>, <i>t</i>. Mỗi phương trình thiếu một đại lượng, nên hãy chọn phương trình không chứa đại lượng mà bạn không biết và không cần tìm.</p>
      <table class="data eqs">
        <tr><th>phương trình</th><th>không chứa</th></tr>
        <tr><td>${tex.inline(String.raw`v = v_0 + at`)}</td><td>Δ<i>y</i></td></tr>
        <tr><td>${tex.inline(String.raw`\Delta y = v_0 t + \tfrac12 at^2`)}</td><td><i>v</i></td></tr>
        <tr><td>${tex.inline(String.raw`v^2 = v_0^2 + 2a\Delta y`)}</td><td><i>t</i></td></tr>
        <tr><td>${tex.inline(String.raw`\Delta y = \tfrac12(v_0 + v)t`)}</td><td><i>a</i></td></tr>
        <tr><td>${tex.inline(String.raw`\Delta y = vt - \tfrac12 at^2`)}</td><td><i>v</i><sub>0</sub></td></tr>
      </table>
      <p>Bóng lên cao bao nhiêu? Ở điểm cao nhất <i>v</i> = 0, và không cần đến <i>t</i>: 0 = ${f(M.VY0)}² + 2(−${f(M.G)})Δ<i>y</i>, nên Δ<i>y</i> = ${f(M.H)} m.</p>`,
    cam: { target: [-3.2, 3.1, -0.4], az: 20, el: 15, dist: 34 }, lit: 'ball', look: { level: 1 },
    fig: "Một chuyến bay, năm đại lượng",
  },
  {
    kicker: '1.6', title: "Chuyển động ném xiên", sub: "hai chuyển động cùng lúc",
    body: `
      <p class="lede">Một quả bóng thứ hai được ném cùng lúc với cùng vận tốc ${f(M.VY0)} m/s hướng lên, cộng thêm ${f(M.VX)} m/s theo phương ngang.</p>
      <p>Nó luôn ở cùng độ cao với quả bóng thứ nhất và chạm đất cùng lúc. Chuyển động thẳng đứng là rơi tự do, và vận tốc ngang không làm nó thay đổi. Bóng của nó trên sàn di chuyển những bước bằng nhau ${f(M.VX * tau)} m: chuyển động ngang là chuyển động đều.</p>
      <table class="data cols">
        <tr><th>phương ngang · đều</th><th>phương thẳng đứng · rơi tự do</th></tr>
        <tr><td><i>v</i><sub>x</sub> = ${f(M.VX)} m/s</td><td><i>v</i><sub>0</sub> = ${f(M.VY0)} m/s, <i>v</i> = −${f(M.VY0)} m/s</td></tr>
        <tr><td>${tex.inline(String.raw`\Delta x = v_x t = ${f(M.RANGE, 1)}\ \text{m}`)}</td><td><i>a</i> = −${f(M.G)} m/s², Δ<i>y</i> = 0</td></tr>
        <tr><td><i>t</i> = ${f(M.T)} s</td><td><i>t</i> = ${f(M.T)} s</td></tr>
      </table>
      <p>Ở điểm cao nhất, chỉ thành phần thẳng đứng <i>v</i><sub>y</sub> bằng không. Quả bóng vẫn chuyển động ngang với ${f(M.VX)} m/s.</p>`,
    cam: { target: [4.6, 2.7, 0.6], az: -16, el: 13, dist: 33 }, lit: 'projV', look: { proj: 1, comp: 1 },
    fig: "Cùng độ cao, mọi thời điểm",
  },
  {
    kicker: '1.7', title: "Hệ quy chiếu", sub: "vận tốc phụ thuộc vào người quan sát",
    body: `
      <p class="lede">Mọi vận tốc đều được đo so với một vật nào đó. Mưa rơi thẳng đứng xuống với ${f(M.RAIN.vr, 1)} m/s so với mặt đường; từ một xe đang chạy ${f(M.RAIN.vc, 1)} m/s, mưa rơi xiên với ${f(M.vlen(M.V_RC))} m/s.</p>
      <p>Viết <i>v</i><sub>AB</sub> cho "A so với B" (R mưa, C xe, G mặt đất). Các vận tốc nối tiếp nhau, chỉ số bên trong phải trùng nhau:</p>
      <div class="eq">${tex(String.raw`v_\text{AC} = v_\text{AB} + v_\text{BC}`)}</div>
      <p>Vậy <i>v</i><sub>RC</sub> = <i>v</i><sub>RG</sub> + <i>v</i><sub>GC</sub>, cộng theo quy tắc nối đuôi với đầu mũi tên. Đổi chỗ các chữ thì mũi tên đổi chiều: từ xe nhìn ra, mặt đường chuyển động lùi về phía sau, <i>v</i><sub>GC</sub> = −<i>v</i><sub>CG</sub>. Hai thành phần vuông góc với nhau, nên ${tex.inline(String.raw`|v_\text{RC}| = \sqrt{${f(M.RAIN.vc, 1)}^2 + ${f(M.RAIN.vr, 1)}^2} = ${f(M.vlen(M.V_RC))}\ \text{m/s}`)}, tại ${tex.inline(String.raw`\tan\theta = \frac{${f(M.RAIN.vc, 1)}}{${f(M.RAIN.vr, 1)}}`)}, θ = ${f(M.RAIN_ANGLE, 1)}° so với phương thẳng đứng. Xe càng nhanh, mưa càng xiên:</p>
      <div class="charts">${kchart(KR.rain, { xlabel: "tốc độ xe (m/s)", ylabel: "độ nghiêng θ so với phương thẳng đứng (°)", label: "Độ xiên của mưa nhìn từ xe, theo tốc độ của xe",
        series: [{ pts: samples(60, 0, 30, M.rainAngleAt) }], marks: [[M.RAIN.vc, M.RAIN_ANGLE, `${f(M.RAIN_ANGLE, 1)}°`, 8, 16]] })}</div>
      <p class="hintline">Vẽ theo tỉ lệ 1:1. Mũi tên ${(RAIN_V * 100).toFixed(0)} cm ứng với 1 m/s. Tốc độ ¼. Nhấp vào tam giác để xem góc.</p>`,
    cam: { target: [ST.rain + 11, 2.3, 0], az: -8, el: 10, dist: 60 }, lit: 'rainSum', look: {}, scene: 'rain',
    fig: "Cùng một cơn mưa, hai hệ quy chiếu",
  },
  {
    kicker: '1.8', title: "Qua sông", sub: "hai vận tốc, cộng theo quy tắc nối đuôi",
    body: `
      <p class="lede">Vận tốc của thuyền so với bờ bằng vận tốc của thuyền so với nước cộng với vận tốc của nước so với bờ:</p>
      <div class="eq">${tex(String.raw`v_\text{BS} = v_\text{BW} + v_\text{WS}`)}</div>
      <p>Cả hai thuyền đều chạy ${f(M.RIVER.vb, 1)} m/s so với nước, nước chảy ${f(M.RIVER.vw, 1)} m/s, bề rộng sông ${M.RIVER.w} m.</p>
      <table class="data">
        <tr><th>m/s, s, m</th><th>hướng thẳng sang bờ bên kia</th><th>hướng chếch ${deg(M.AIM_UP)}° ngược dòng</th></tr>
        <tr><td>tốc độ</td><td>${tex.inline(String.raw`\sqrt{${f(M.RIVER.vb, 1)}^2 + ${f(M.RIVER.vw, 1)}^2} = ${f(M.vlen(M.vBS(0)))}`)}</td><td>${tex.inline(String.raw`\sqrt{${f(M.RIVER.vb, 1)}^2 - ${f(M.RIVER.vw, 1)}^2} = ${f(M.vlen(M.vBS(M.AIM_UP)))}`)}</td></tr>
        <tr><td>thời gian</td><td>${tex.inline(String.raw`${M.RIVER.w}/${f(M.RIVER.vb, 1)} = ${f(M.crossTime(0), 1)}\ \text{s}`)}</td><td>${tex.inline(String.raw`${M.RIVER.w}/${f(M.vBS(M.AIM_UP)[1], 1)} = ${f(M.crossTime(M.AIM_UP), 1)}\ \text{s}`)}</td></tr>
        <tr><td>độ trôi</td><td>${tex.inline(String.raw`${f(M.RIVER.vw, 1)} \times ${f(M.crossTime(0), 1)} = ${f(M.drift(0), 1)}\ \text{m}`)}</td><td>0 m</td></tr>
      </table>
      <p>Chỉ thành phần vuông góc với bờ đưa thuyền sang sông, nên hướng thẳng sang bờ bên kia là nhanh nhất; dòng nước chỉ cuốn thuyền xuôi dòng. Muốn cập bờ đối diện, hãy quay mũi thuyền ngược dòng cho đến khi ${tex.inline(String.raw`\sin\theta = \frac{${f(M.RIVER.vw, 1)}}{${f(M.RIVER.vb, 1)}}`)}.</p>
      <div class="charts">${kchart(KR.map, { xlabel: "xuôi dòng (m)", ylabel: "ngang sông (m)", label: "Quỹ đạo của hai chiếc thuyền nhìn từ trên xuống",
        live: CUR('boatA') + CUR('boatB'), series: [{ pts: [[0, 0], [M.drift(0), M.RIVER.w]], tag: [8.6, 12.5, "thẳng sang bờ bên kia"] }, { pts: [[0, 0], [0, M.RIVER.w]], tag: [0.3, 3, 'upstream'] }] })}</div>
      <p class="hintline">Vẽ 1 m = ${(RIV.s * 100).toFixed(0)} cm. Mũi tên ${(RIV.v * 100).toFixed(0)} cm ứng với 1 m/s. Hiển thị ở tốc độ ${M.RIVER.rate}×.</p>`,
    cam: { target: [ST.river - 1.7, 0, 0.3], az: -4, el: 44, dist: 40 }, lit: 'boatA', look: {}, scene: 'river',
    fig: "Hướng một đằng, bị cuốn một nẻo",
  },
  {
    kicker: "1.9 · AP Physics C", title: "Động học dùng giải tích", sub: "khi gia tốc thay đổi",
    body: `
      <p class="lede">Các phương trình ở mục 1.5 cần <i>a</i> không đổi. Gia tốc của xe này <i>a</i> = ${f(M.PULL.a0, 1)} − ${f(M.PULL.k, 1)}<i>t</i> m/s² giảm dần về không tại <i>t</i><sub>1</sub> = ${f(M.T1)} s, nên ta dùng tích phân. Xe xuất phát từ trạng thái nghỉ tại vạch: <i>v</i><sub>0</sub> = 0, <i>x</i><sub>0</sub> = 0.</p>
      <div class="eq">${tex(String.raw`v = v_0 + \int a\,dt = ${f(M.PULL.a0, 1)}t - ${f(M.PULL.k / 2)}t^2 \quad\rightarrow\quad ${f(M.V1, 1)}\ \text{m/s}`)}</div>
      <div class="eq">${tex(String.raw`x = x_0 + \int v\,dt = ${f(M.PULL.a0 / 2, 1)}t^2 - ${f(M.PULL.k / 6)}t^3 \quad\rightarrow\quad ${f(M.X1, 1)}\ \text{m}`)}</div>
      <div class="charts">
        ${kchart(KR.pa, { xlabel: "t (s)", ylabel: "a (m/s²) · diện tích = Δv", label: "Gia tốc theo thời gian, phần diện tích được tô", live: AREA('pa') + CUR('pa'), series: [{ pts: samples(100, 0, 5, M.pa) }] })}
        ${kchart(KR.pv, { xlabel: "t (s)", ylabel: "v (m/s) · diện tích = Δx, hệ số góc = a", label: "Vận tốc theo thời gian, phần diện tích được tô", live: AREA('pv') + TAN('pv') + CUR('pv'), series: [{ pts: samples(100, 0, 5, M.pv) }] })}
        ${kchart(KR.px, { xlabel: "t (s)", ylabel: "x (m) · hệ số góc = v", label: "Vị trí theo thời gian cùng tiếp tuyến", live: TAN('px') + CUR('px'), series: [{ pts: samples(100, 0, 5, M.px) }] })}
      </div>
      <p class="hintline">Vùng tô = tích phân, màu đỏ = đạo hàm. 1 m được vẽ là ${(PULLS.s * 100).toFixed(0)} cm.</p>`,
    cam: { target: [ST.pull + 4.4, 0.3, 0], az: -8, el: 24, dist: 22 }, lit: 'pull', look: {}, scene: 'pull',
    fig: "a = " + M.PULL.a0.toFixed(1) + ' − ' + M.PULL.k.toFixed(1) + 't',
  },
  {
    kicker: "1.10 · AP Physics C", title: "Chuyển động từ x(t)", sub: "đạo hàm để đi xuống, tích phân để đi lên",
    body: `
      <p class="lede">Cho <i>x</i>(<i>t</i>), hãy lấy đạo hàm. Với <i>x</i> = <i>t</i>³ − 3<i>t</i>:</p>
      <div class="eq">${tex(String.raw`v = 3t^2 - 3 \qquad a = 6t`)}</div>
      <p>Chất điểm bắt đầu chuyển động sang trái với ${f(-M.cv(0))} m/s và đổi chiều tại <i>t</i> = ${f(M.T_TURN)} s, <i>x</i> = ${f(M.cx(M.T_TURN))} m. Trong 2 s: độ dời ${f(M.cx(2))} m, quãng đường ${f(M.cdist(2))} m.</p>
      <p><b>Đi ngược lại</b> cần các điều kiện đầu: từ <i>a</i> = 6<i>t</i>, ta có <i>v</i> = 3<i>t</i>² + <i>C</i><sub>1</sub> và <i>x</i> = <i>t</i>³ + <i>C</i><sub>1</sub><i>t</i> + <i>C</i><sub>2</sub>; <i>v</i>(0) = −3 và <i>x</i>(0) = 0 cho <i>C</i><sub>1</sub> = −3, <i>C</i><sub>2</sub> = 0.</p>
      <div class="charts">
        ${kchart(KR.cx, { xlabel: "t (s)", ylabel: "x (m) · hệ số góc = v", label: "Vị trí theo thời gian", live: TAN('cx') + CUR('cx'), series: [{ pts: samples(100, 0, 2, M.cx) }] })}
        ${kchart(KR.cv, { xlabel: "t (s)", ylabel: "v (m/s) · diện tích = Δx", label: "Vận tốc theo thời gian, diện tích đại số được tô màu", live: AREA('cv') + CUR('cv'), series: [{ pts: samples(100, 0, 2, M.cv) }] })}
        ${kchart(KR.ca, { xlabel: "t (s)", ylabel: "a (m/s²) · diện tích = Δv", label: "Gia tốc theo thời gian, phần diện tích được tô", live: AREA('ca') + CUR('ca'), series: [{ pts: samples(100, 0, 2, M.ca) }] })}
      </div>
      <p class="hintline">Mỗi 0.2 s; chặng đi về được vẽ ở phía trước.</p>`,
    cam: { target: [ST.cube + 0.25, 0.25, 0], az: -6, el: 28, dist: 19.5 }, lit: 'bead', look: {}, scene: 'cube',
    fig: "x = t³ − 3t",
  },
];

// ---------- click a concept: what it breaks into ----------
const sign = v => v > 1e-9 ? '+' : v < -1e-9 ? '−' : '';
export const PLATES = {
  ball: { text: `Một quả bóng rơi tự do. Không có gì đẩy nó lên sau khi phóng; nó đi lên chỉ vì vẫn còn đang chuyển động hướng lên, và trọng lực làm vận tốc của nó thay đổi ${M.G.toFixed(2)} m/s mỗi giây.`,
    facts: t => [['time', `${t.toFixed(2)} s`], ["vị trí y", `${M.y(t).toFixed(2)} m`], ["vận tốc v", `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2)} m/s`], ["gia tốc a", `−${M.G.toFixed(2)} m/s²`]] },
  staff: { text: `Đường thẳng đứng là trục vị trí. Gốc của nó là điểm phóng. Vạch ngắn chạy theo độ cao của quả bóng; mũi tên đen là độ dời tính từ gốc, và nó trở về không khi bóng chạm đất, dù quả bóng đã đi được ${(2 * M.H).toFixed(2)} m.`,
    facts: t => [["vị trí y", `${M.y(t).toFixed(2)} m`], ['displacement', `${sign(M.y(t))}${Math.abs(M.y(t)).toFixed(2)} m`], ["quãng đường đã đi", `${M.distance(t).toFixed(2)} m`]] },
  vArrow: { text: `Độ dài mũi tên là tốc độ và hướng của nó là dấu của vận tốc. Mũi tên được vẽ theo một tỉ lệ cố định, nên nhanh gấp đôi thì dài gấp đôi.`,
    facts: t => [['velocity', `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2)} m/s`], ['speed', `${Math.abs(M.vy(t)).toFixed(2)} m/s`], ['direction', M.vy(t) > 1e-9 ? 'up' : M.vy(t) < -1e-9 ? 'down' : "không, trong khoảnh khắc"]] },
  aArrow: { text: `Gia tốc là như nhau tại mọi thời điểm, nên mũi tên này không bao giờ thay đổi. Quả bóng nhanh dần hay chậm dần tùy vào dấu của vận tốc so với gia tốc.`,
    facts: t => [['acceleration', `−${M.G.toFixed(2)} m/s²`], ['velocity', `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2)} m/s`], ["vậy quả bóng đang", M.vy(t) > 1e-9 ? "chậm dần" : M.vy(t) < -1e-9 ? "nhanh dần" : "ở điểm cao nhất"]] },
  boardX: { text: `Đường màu đỏ là tiếp tuyến tại thời điểm này. Hệ số góc của nó (độ dốc) là vận tốc: dốc lúc phóng, nằm ngang ở điểm cao nhất, dốc theo chiều ngược lại lúc chạm đất.`,
    facts: t => [["hệ số góc = v", `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2)} m/s`]] },
  boardV: { text: `Là một đường thẳng, nên hệ số góc (gia tốc) không đổi. Diện tích được tô giữa đường thẳng và trục không là độ dời tính đến lúc này. Diện tích dưới trục không được tính là âm, nên khi chạm đất hai nửa triệt tiêu nhau.`,
    facts: t => [["hệ số góc = a", `−${M.G.toFixed(2)} m/s²`], ["diện tích = Δy", `${sign(M.areaUnderV(t))}${Math.abs(M.areaUnderV(t)).toFixed(2)} m`]] },
  boardA: { text: `Một đường nằm ngang: gia tốc không đổi. Diện tích được tô là độ biến thiên vận tốc tính đến lúc này, a·t.`,
    facts: t => [["diện tích = Δv", `${t > 0 ? '−' : ''}${(M.G * t).toFixed(2)} m/s`], ["v = v₀ + Δv", `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2)} m/s`]] },
  proj: { text: `Hai chuyển động độc lập diễn ra cùng lúc: chuyển động đều theo phương ngang, rơi tự do theo phương thẳng đứng. Mỗi chuyển động là một bài toán một chiều với các phương trình riêng. Chúng chỉ có chung thời gian.`,
    facts: t => [['x', `${M.x(t).toFixed(2)} m`], ['y', `${M.y(t).toFixed(2)} m`], ['time', `${t.toFixed(2)} s`]] },
  projV: { text: `Mũi tên vận tốc tách thành một thành phần ngang không bao giờ thay đổi và một thành phần thẳng đứng hoạt động hệt như vận tốc của quả bóng thứ nhất. Cộng chúng theo quy tắc nối đuôi với đầu mũi tên thì bạn có lại mũi tên ban đầu.`,
    facts: t => [['vₓ', `${M.VX.toFixed(2)} m/s`], ['v_y', `${sign(M.vy(t))}${Math.abs(M.vy(t)).toFixed(2)} m/s`], ["tốc độ √(vₓ² + v_y²)", `${Math.hypot(M.VX, M.vy(t)).toFixed(2)} m/s`]] },
  shadow: { text: `Ánh sáng chiếu từ ngay phía trên làm phẳng chuyển động xuống sàn. Cái còn lại là chuyển động ngang: những bước bằng nhau trong những khoảng thời gian bằng nhau, vì không có gì tác dụng theo phương ngang.`,
    facts: t => [["Δx đến lúc này", `${M.x(t).toFixed(2)} m`], ["bước mỗi " + M.STROBE.toFixed(1) + ' s', `${(M.VX * M.STROBE).toFixed(2)} m`]] },
  rainRoad: { text: `Từ mặt đường, mỗi giọt mưa rơi thẳng đứng xuống với ${M.RAIN.vr.toFixed(1)} m/s và xe chạy qua bên dưới nó với ${M.RAIN.vc.toFixed(1)} m/s. Ở đây không có gì bị xiên.`,
    facts: () => [["xe, v_CG", `${M.RAIN.vc.toFixed(2)} m/s về phía trước`], ["mưa, v_RG", `${M.RAIN.vr.toFixed(2)} m/s hướng xuống`], ["đường đi của một hạt mưa", 'vertical']] },
  rainCar: { text: `Từ xe nhìn ra, xe đứng yên. Mặt đường trôi lùi về phía sau với ${M.RAIN.vc.toFixed(1)} m/s, và mỗi giọt mưa vẫn giữ chuyển động đi xuống đồng thời chuyển động lùi theo mặt đường, nên vệt của nó bị xiên.`,
    facts: () => [["mưa, v_RC", `${M.vlen(M.V_RC).toFixed(2)} m/s`], ["độ nghiêng so với phương thẳng đứng", `${M.RAIN_ANGLE.toFixed(1)}°`], ["mặt đường, v_GC", `${M.RAIN.vc.toFixed(2)} m/s về phía sau`], ['car', "0 m/s"]] },
  rainSum: { text: `Nối đuôi với đầu mũi tên: bắt đầu với vận tốc của mưa so với mặt đất, rồi cộng vận tốc của mặt đất so với xe. Mũi tên từ đuôi đầu tiên đến đầu mút cuối cùng là mưa nhìn từ xe.`,
    facts: () => [["thành phần hướng về phía trước", `${M.V_RC[0].toFixed(2).replace('-', '−')} m/s`], ["thành phần hướng lên", `${M.V_RC[1].toFixed(2).replace('-', '−')} m/s`], ['|v_RC|', `${M.vlen(M.V_RC).toFixed(2)} m/s`], ["tan θ = 10.0 / 7.0", `θ = ${M.RAIN_ANGLE.toFixed(1)}°`]] },
  river: { text: `Nước chảy với ${M.RIVER.vw.toFixed(1)} m/s so với bờ. Bất cứ vật gì nổi trên đó, như những chiếc lá này hay một chiếc thuyền, đều bị cuốn đi với tốc độ đó, cộng thêm chuyển động riêng của nó trong nước.`,
    facts: (t, s) => [["dòng nước, v_WS", `${M.RIVER.vw.toFixed(2)} m/s xuôi dòng`], ['width', `${M.RIVER.w} m`], ['time', `${s.river.t.toFixed(1)} s`]] },
  boatA: { text: `Khi hướng thẳng sang bờ bên kia, thuyền tới bờ đối diện sau w/v_b = ${M.crossTime(0).toFixed(1)} s, nhanh nhất có thể, nhưng dòng nước cuốn nó xuôi dòng ${M.drift(0).toFixed(1)} m. Thuyền hướng một nẻo mà đi một nẻo.`,
    facts: (t, s) => boatFacts(0, s.river.t) },
  boatB: { text: `Khi quay chếch ${deg(M.AIM_UP)}° ngược dòng, thành phần ngược dòng của nó (${M.RIVER.vb.toFixed(1)} sin θ = ${M.RIVER.vw.toFixed(1)} m/s) triệt tiêu dòng nước. Thuyền cập bờ ngay đối diện, nhưng chỉ còn ${M.vBS(M.AIM_UP)[1].toFixed(1)} m/s để sang sông, nên mất ${M.crossTime(M.AIM_UP).toFixed(1)} s.`,
    facts: (t, s) => boatFacts(M.AIM_UP, s.river.t) },
  pull: { text: `Gia tốc của nó không đổi nên các phương trình động học ở mục 1.5 không áp dụng được. Vận tốc của nó là diện tích dưới đồ thị a–t tính đến lúc này, và vị trí là diện tích dưới đồ thị v–t. Khoảng cách giữa các đường viền tiếp tục tăng, nhưng mỗi lần tăng ít hơn, cho đến khi chúng bằng nhau khi a = 0.`,
    facts: (t, s) => { const u = s.pull.t; return [['time', `${u.toFixed(2)} s`], ["x = ∫v dt", `${M.px(u).toFixed(2)} m`], ["v = ∫a dt", `${M.pv(u).toFixed(2)} m/s`], ['a', `${M.pa(u).toFixed(2)} m/s²`]]; } },
  pullA: { text: `a = ${M.PULL.a0.toFixed(1)} − ${M.PULL.k.toFixed(1)}t: hệ số góc của đồ thị v–t, giảm đều về không tại t₁ = ${M.T1.toFixed(2)} s. Tốc độ biến thiên của nó, da/dt = −${M.PULL.k.toFixed(1)} m/s³, được gọi là độ giật.`,
    facts: (t, s) => { const u = s.pull.t; return [["a = dv/dt", `${M.pa(u).toFixed(2)} m/s²`], ['da/dt', u < M.T1 ? `−${M.PULL.k.toFixed(2)} m/s³` : '0'], ["diện tích đến lúc này = v", `${M.pv(u).toFixed(2)} m/s`]]; } },
  bead: { text: `x = t³ − 3t. Lấy đạo hàm một lần được vận tốc, hai lần được gia tốc. Tại điểm đổi chiều, v = 0 nhưng a = ${M.ca(M.T_TURN).toFixed(1)} m/s²: vận tốc bằng không không có nghĩa là gia tốc bằng không.`,
    facts: (t, s) => { const u = s.cube.t, v = M.cv(u), a = M.ca(u); return [['time', `${u.toFixed(2)} s`], ['x', `${f(M.cx(u))} m`], ["v = 3t² − 3", `${f(v)} m/s`], ["a = 6t", `${f(a)} m/s²`], ["vậy nó đang", Math.abs(v) < 0.02 ? "đổi chiều" : v * a > 0 ? "nhanh dần" : a === 0 ? "a = 0, trong khoảnh khắc" : "chậm dần"]]; } },
  cubeLine: { text: `Mũi tên đen là độ dời tính từ điểm xuất phát. Chất điểm đi 2 m sang trái rồi 4 m sang phải: độ dời tại 2 s là +2 m, nhưng quãng đường đã đi là 6 m.`,
    facts: (t, s) => { const u = s.cube.t; return [["vị trí x", `${f(M.cx(u))} m`], ['displacement', `${f(M.cx(u))} m`], ["quãng đường đã đi", `${M.cdist(u).toFixed(2)} m`]]; } },
};
function boatFacts(phi, t) {
  const tt = Math.min(t, M.crossTime(phi)), [dx, dy] = M.boatPos(phi, t);
  return [['time', `${tt.toFixed(1)} s`], ['across', `${dy.toFixed(1)} trên ${M.RIVER.w} m`], ['downstream', `${Math.abs(dx) < 0.05 ? '0.0' : dx.toFixed(1)} m`], ["tốc độ |v_BS|", `${M.vlen(M.vBS(phi)).toFixed(2)} m/s`], ['lands', `${M.crossTime(phi).toFixed(1)} s, ${Math.abs(M.drift(phi)) < 0.05 ? '0.0' : M.drift(phi).toFixed(1)} m xuống dưới`]];
}

