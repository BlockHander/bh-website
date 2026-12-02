// Chapter 3 of Statics, page by page: force system resultants (the moment of a force in scalar and vector form,
// Varignon's theorem, the moment about an axis, couples, equivalent systems and distributed loads). Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const VR = M.VAR, CR = M.CR, AX = M.AX, EQ = M.EQ, DL = M.DL;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -8, el: o.el ?? 8, dist: o.dist ?? 12 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const vec = v => `(${v.map(c => f(c, 0)).join(', ')})`;

export const PAGES = [
  {
    kicker: "Chương 3", title: "Mô-men", sub: "tác dụng làm quay của một lực",
    body: `
      <p class="lede">Một lực có thể đẩy vật đi, và cũng có thể làm nó quay. Xu hướng làm vật quay quanh một điểm O của nó là <b>mô-men</b> của lực đối với O.</p>
      <div class="eq">${tex(String.raw`M_O = F\,d`)}</div>
      <p><i>d</i> là <b>cánh tay đòn</b>: khoảng cách vuông góc từ O đến <i>giá</i> của lực, chứ không phải khoảng cách đến điểm đặt lực. Mô-men tính bằng N·m, và tĩnh học quy ước chiều ngược chiều kim đồng hồ là dương.</p>
      <p>Một lực kéo ${M.WR.F} N lên cờ lê cách bu-lông ${M.WR.r} m cho ${f(M.WR.M90, 0)} N·m khi nó vuông góc với tay cầm. Quay đến 30° so với tay cầm, giá của nó đi gần bu-lông hơn: <i>d</i> = ${M.WR.r} sin 30° = ${f(M.WR.r * 0.5, 3)} m và <i>M</i> = ${f(M.WR.F * M.WR.r * 0.5, 0)} N·m.</p>
      <p>Một lực có giá đi qua O thì không có mô-men đối với O chút nào, dù lớn đến đâu.</p>`,
    cam: cam('wrench', 1.7, { dx: 0.2, dist: 14 }), lit: 'wrench', scene: 'wrench', look: {},
    fig: "Một lực lên cờ lê và cánh tay đòn của nó",
  },
  {
    kicker: '3.1', title: "Định lý Varignon", sub: "mô-men theo các thành phần",
    body: `
      <p class="lede">Mô-men của một lực đối với một điểm bằng tổng các mô-men của các thành phần của nó đối với điểm đó. Tìm <i>d</i> thường khó; tìm các thành phần hiếm khi khó.</p>
      <p>Một lực ${VR.F} N tác dụng lên giá đỡ tại A, cách chốt O ${VR.x} m về bên phải và ${VR.y} m phía trên, theo một dốc 3-4-5: <i>F</i><sub>x</sub> = ${f(VR.Fx, 0)} N, <i>F</i><sub>y</sub> = ${f(VR.Fy, 0)} N.</p>
      <div class="eq">${tex(String.raw`M_O = xF_y - yF_x`)}</div>
      ${tbl(['component', 'arm', 'moment'], [["<i>F</i><sub>y</sub> = 300 N hướng lên", `${VR.x} m`, `+${f(VR.MFy, 0)} N·m`], ["<i>F</i><sub>x</sub> = 400 N sang phải", `${VR.y} m`, `${f(VR.MFx, 0)} N·m`], ["<b>tổng</b>", '', `<b>+${f(VR.M, 0)} N·m</b>`]])}
      <p>Thành phần hướng lên làm giá đỡ quay ngược chiều kim đồng hồ, thành phần hướng sang phải làm quay cùng chiều kim đồng hồ. Tổng là ${f(VR.M, 0)} N·m ngược chiều kim đồng hồ, nên cánh tay đòn của chính lực phải là ${f(VR.M, 0)}/${VR.F} = ${f(VR.d, 1)} m.</p>`,
    cam: cam('varignon', 1.4, { dx: -0.2, dist: 14 }), lit: 'varignon', scene: 'varignon', look: {},
    fig: "Một lực lên giá đỡ và hai thành phần của nó",
  },
  {
    kicker: '3.2', title: "Tích có hướng", sub: "M = r × F trong ba chiều",
    body: `
      <p class="lede">Trong 3D, mô-men là một vectơ: <b>M</b><sub>O</sub> = <b>r</b> × <b>F</b>, trong đó <b>r</b> đi từ O đến một điểm bất kỳ trên giá của lực. Nó hướng dọc theo trục mà lực có xu hướng làm vật quay quanh, theo quy tắc bàn tay phải.</p>
      <div class="eq">${tex(String.raw`\mathbf M_O = \begin{vmatrix}\mathbf i & \mathbf j & \mathbf k\\ r_x & r_y & r_z\\ F_x & F_y & F_z\end{vmatrix}`)}</div>
      <p>Một lực <b>F</b> = ${vec(CR.F)} N tác dụng ở đầu một ống cong, <b>r</b> = (${CR.r.join(', ')}) m tính từ tường tại O:</p>
      ${tbl(['', 'expansion', 'N·m'], [["<i>M</i><sub>x</sub>", "<i>r</i><sub>y</sub><i>F</i><sub>z</sub> − <i>r</i><sub>z</sub><i>F</i><sub>y</sub>", f(CR.M[0], 0)], ["<i>M</i><sub>y</sub>", "<i>r</i><sub>z</sub><i>F</i><sub>x</sub> − <i>r</i><sub>x</sub><i>F</i><sub>z</sub>", f(CR.M[1], 0)], ["<i>M</i><sub>z</sub>", "<i>r</i><sub>x</sub><i>F</i><sub>y</sub> − <i>r</i><sub>y</sub><i>F</i><sub>x</sub>", f(CR.M[2], 0)]])}
      <p>Vậy <b>M</b><sub>O</sub> = {${CR.M.map(c => f(c, 0)).join(', ')}} N·m, với độ lớn ${f(CR.Mm)} N·m. Tường phải chịu mô-men đó: nó xoắn ống quanh <i>x</i> và uốn nó quanh <i>y</i> và <i>z</i>. Thứ tự quan trọng: <b>F</b> × <b>r</b> cho vectơ ngược lại.</p>`,
    cam: cam('cross', 1.5, { az: -34, el: 16, dist: 14 }), lit: 'cross', scene: 'cross', look: {},
    fig: "Một lực lên một ống cong và mô-men r × F của nó",
  },
  {
    kicker: '3.3', title: "Mô-men đối với một trục", sub: "M_a = u · (r × F)",
    body: `
      <p class="lede">Một cánh cửa chỉ có thể quay quanh đường bản lề. Điều quan trọng không phải là toàn bộ mô-men đối với một điểm, mà là phần của nó dọc theo trục đó.</p>
      <div class="eq">${tex(String.raw`M_a = \mathbf u_a\cdot(\mathbf r\times\mathbf F)`)}</div>
      <p>Một cú đẩy <b>F</b> = ${vec(AX.F)} N tác dụng lên tay nắm tại <b>r</b> = (${AX.r.join(', ')}) m tính từ bản lề dưới; đường bản lề là trục <i>z</i>, <b>u</b> = <b>k</b>. Mô-men toàn phần đối với điểm bản lề là <b>r</b> × <b>F</b> = ${vec(AX.MO)} N·m, nhưng chỉ phần <i>z</i> của nó làm cánh cửa quay:</p>
      <div class="eq">${tex(String.raw`M_z = r_xF_y - r_yF_x = 0.9(-200) - 0(100) = -180\ \text{N}\cdot\text{m}`)}</div>
      <p>Đó là thành phần <i>F</i><sub>y</sub> của cú đẩy, vuông góc với cánh cửa, nhân với khoảng cách 0.9 m từ tay nắm đến bản lề. <i>F</i><sub>x</sub> hướng thẳng vào đường bản lề và <i>F</i><sub>z</sub> chạy song song với nó: cả hai đều không làm cánh cửa quay được. Hai phần còn lại của <b>r</b> × <b>F</b> chỉ làm các bản lề chịu tải.</p>`,
    cam: cam('axis', 1.8, { az: -40, el: 14, dist: 13 }), lit: 'axis', scene: 'axis', look: {},
    fig: "Một cú đẩy lên cánh cửa và mô-men của nó đối với các bản lề",
  },
  {
    kicker: '3.4', title: "Ngẫu lực", sub: "một tác dụng quay thuần túy",
    body: `
      <p class="lede"><b>Ngẫu lực</b> là hai lực có độ lớn bằng nhau, ngược chiều và có giá song song, cách nhau một khoảng <i>d</i>. Chúng cộng lại bằng không, nên ngẫu lực không thể đẩy vật đi; nó chỉ có thể làm vật quay.</p>
      <div class="eq">${tex(String.raw`M = F\,d`)}</div>
      <p>Hai bàn tay đẩy mỗi tay ${M.CPL.F} N, ngược chiều nhau, lên một vô-lăng có đường kính ${M.CPL.D} m: <i>M</i> = ${M.CPL.F} × ${M.CPL.D} = ${f(M.CPL.M)} N·m.</p>
      <p>Lấy mô-men đối với bất kỳ điểm nào thì đáp số vẫn như nhau: mô-men của ngẫu lực không phụ thuộc vào nơi bạn đo. Nó là một <b>vectơ tự do</b>. Trong hình, các bàn tay đi hết một vòng quanh vành và mô-men không bao giờ đổi.</p>
      <p>Đó là lý do ngẫu lực có thể được dời đến bất kỳ đâu trên vật mà không đổi tác dụng của nó, điều mà trang tiếp theo sử dụng.</p>`,
    cam: cam('couple', 1.6), lit: 'couple', scene: 'couple', look: {},
    fig: "Hai bàn tay trên một vô-lăng: một ngẫu lực",
  },
  {
    kicker: '3.5', title: "Các hệ lực tương đương", sub: "nhiều lực, một hợp lực",
    body: `
      <p class="lede">Mọi hệ lực tác dụng lên một vật đều có thể thay bằng một lực <b>F</b><sub>R</sub> tại một điểm O cộng với một ngẫu lực <b>M</b><sub>O</sub>, mà không đổi điều vật cảm nhận:</p>
      <div class="eq">${tex(String.raw`F_R = \Sigma F, \qquad M_O = \Sigma M_O`)}</div>
      ${tbl(['load', 'at', "mô-men đối với O"], [...EQ.loads.map(l => [`${f(Math.abs(l.P), 0)} kN ${l.P < 0 ? 'down' : 'up'}`, `${l.x} m`, `${f(l.x * l.P)} kN·m`]), ["<b>tổng</b>", '', `<b>${f(EQ.MO)} kN·m</b>`]])}
      <p>Vậy <i>F</i><sub>R</sub> = −4 − 6 + 2 = ${f(EQ.FR, 0)} kN (${f(-EQ.FR, 0)} kN hướng xuống) và <i>M</i><sub>O</sub> = ${f(EQ.MO, 0)} kN·m (cùng chiều kim đồng hồ).</p>
      <p>Với các lực song song, có thể bỏ ngẫu lực: trượt <b>F</b><sub>R</sub> dọc theo dầm cho đến khi mô-men của chính nó đối với O bằng <i>M</i><sub>O</sub>. Điều đó xảy ra tại <i>d</i> = ${f(-EQ.MO, 0)}/${f(-EQ.FR, 0)} = ${f(EQ.d, 3)} m tính từ O. Một lực ${f(-EQ.FR, 0)} kN ở đó làm đúng những gì ba tải trọng làm.</p>`,
    cam: cam('equiv', 1.3, { dist: 17 }), lit: 'equiv', scene: 'equiv', look: {},
    fig: "Ba tải trọng được thu về một lực",
  },
  {
    kicker: '3.6', title: "Tải phân bố", sub: "diện tích và trọng tâm",
    body: `
      <p class="lede">Tuyết trên mái nhà, nước sau đập, trọng lượng bản thân của sàn: các tải trọng trải dọc theo một dầm, được mô tả bằng cường độ <i>w</i>(<i>x</i>) tính bằng kN/m.</p>
      <p>Hợp lực của nó là tổng tải trọng, tức <b>diện tích</b> dưới đường cong tải, và nó tác dụng qua <b>trọng tâm</b> của diện tích đó:</p>
      <div class="eq">${tex(String.raw`F_R = \int_0^L w\,dx, \qquad \bar x = \frac{\int_0^L x\,w\,dx}{\int_0^L w\,dx}`)}</div>
      <p>Tải này tăng từ không đến <i>w</i><sub>0</sub> = ${DL.w0} kN/m trên dầm dài ${DL.L} m: một hình tam giác. Diện tích của nó là ½(${DL.w0})(${DL.L}) = ${f(DL.F)} kN, và trọng tâm của tam giác nằm ở hai phần ba đường về phía đầu cao, tại ${f(DL.xbar, 0)} m.</p>
      <p>Để tìm các phản lực liên kết, một lực ${f(DL.F)} kN đó là tất cả những gì bạn cần. (Còn về những gì xảy ra bên trong dầm, chương 6 giữ tải ở dạng phân bố.)</p>`,
    cam: cam('distributed', 1.4, { dist: 15 }), lit: 'distributed', scene: 'distributed', look: {},
    fig: "Một tải tam giác và hợp lực của nó",
  },
];

export const PLATES = {
  wrench: { text: "Cánh tay đòn được đo vuông góc với giá của lực. Khi lực quay về phía tay cầm, cánh tay đòn và mô-men nhỏ dần.",
    facts: s => { const w = M.wrenchAt(M.T(s, 'wrench')); return [['force', `${M.WR.F} N`], ["góc với tay cầm", `${f(w.th, 0)}°`], ["cánh tay đòn <i>d</i>", `${f(w.d, 3)} m`], ["<i>M</i><sub>O</sub>", `${f(w.M)} N·m`]]; } },
  varignon: { text: "Lực và hai thành phần của nó. Cánh tay đòn của mỗi thành phần chỉ là một tọa độ của A.",
    facts: () => [["<i>xF</i><sub>y</sub>", `${f(VR.MFy, 0)} N·m`], ["−<i>yF</i><sub>x</sub>", `${f(VR.MFx, 0)} N·m`], ["<i>M</i><sub>O</sub>", `${f(VR.M, 0)} N·m`]] },
  cross: { text: "Vectơ mô-men vuông góc với cả r và F, dọc theo trục mà lực sẽ làm ống quay quanh.",
    facts: () => [["<b>r</b>", `(${CR.r.join(', ')}) m`], ["<b>F</b>", `${vec(CR.F)} N`], ["<b>M</b><sub>O</sub>", `${vec(CR.M)} N·m`], ["|<b>M</b><sub>O</sub>|", `${f(CR.Mm)} N·m`]] },
  axis: { text: "Chỉ phần của cú đẩy vuông góc với cánh cửa, ở một khoảng cách so với đường bản lề, mới làm cánh cửa quay.",
    facts: () => [["<b>r</b> × <b>F</b>", `${vec(AX.MO)} N·m`], ["quanh đường bản lề", `${f(AX.Ma, 0)} N·m`]] },
  couple: { text: "Các lực bằng nhau và ngược chiều có giá song song. Dù tay đặt ở đâu, mô-men vẫn bằng F nhân với khoảng cách giữa chúng.",
    facts: () => [["mỗi tay", `${M.CPL.F} N`], ["<i>d</i>", `${M.CPL.D} m`], ["<i>M</i>", `${f(M.CPL.M)} N·m`]] },
  equiv: { text: "Ba tải trọng, một hợp lực: cùng tổng lực và cùng mô-men đối với O.",
    facts: () => [["<i>F</i><sub>R</sub>", `${f(-EQ.FR, 0)} kN hướng xuống`], ["<i>M</i><sub>O</sub>", `${f(EQ.MO, 0)} kN·m`], ["đặt tại", `${f(EQ.d, 3)} m`]] },
  distributed: { text: "Một tải trải dọc theo dầm. Hợp lực của nó là diện tích bên dưới, qua trọng tâm của diện tích.",
    facts: () => [["<i>w</i><sub>0</sub>", `${DL.w0} kN/m`], ["<i>F</i><sub>R</sub> = ½<i>w</i><sub>0</sub><i>L</i>", `${f(DL.F)} kN`], ["<i>x̄</i> = ⅔<i>L</i>", `${f(DL.xbar, 0)} m`]] },
};
