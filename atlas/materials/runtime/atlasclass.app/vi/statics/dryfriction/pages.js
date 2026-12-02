// Chapter 7 of Statics, page by page: dry friction (the Coulomb model and the angle of friction, slipping or tipping,
// a ladder, wedges, and a rope wrapped round a post). Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const TI = M.TILT, TP = M.TIP, LA = M.LAD, WE = M.WED, BE = M.BELT;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -8, el: o.el ?? 8, dist: o.dist ?? 14 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const at75 = M.ladderNeeds(75);

export const PAGES = [
  {
    kicker: "Chương 7", title: "Ma sát", sub: "một lực chỉ đẩy ngược lại mạnh đúng mức cần thiết",
    body: `
      <p class="lede">Đặt một khối lên tấm ván rồi nghiêng tấm ván. Một lúc đầu chẳng có gì xảy ra: bề mặt đẩy ngược dọc theo mặt dốc vừa đủ để giữ khối. Rồi đột nhiên, nó trượt.</p>
      <p>Đó là <b>ma sát khô</b>. Khi khối còn được giữ, lực ma sát <i>F</i> có giá trị bằng đúng mức cân bằng đòi hỏi, tối đa đến một giới hạn do phản lực pháp tuyến <i>N</i> quyết định:</p>
      <div class="eq">${tex(String.raw`F \le \mu_s N \quad\text{(holding)}, \qquad F = \mu_k N \quad\text{(sliding)}`)}</div>
      <p><i>μ</i><sub>s</sub> là <b>hệ số ma sát tĩnh</b>; <i>μ</i><sub>k</sub>, dành cho bề mặt đang trượt, thường nhỏ hơn khoảng một phần tư. Cả hai đều không phụ thuộc vào diện tích tiếp xúc. Gỗ trên gỗ khoảng 0.3 đến 0.7.</p>
      <p>Trên mặt phẳng nghiêng, <i>F</i> = <i>W</i> sin <i>θ</i> và <i>N</i> = <i>W</i> cos <i>θ</i>. Sự trượt bắt đầu khi <i>F</i> = <i>μ</i><sub>s</sub><i>N</i>, tại <b>góc ma sát tĩnh</b>:</p>
      <div class="eq">${tex(String.raw`\tan\phi_s = \mu_s`)}</div>
      <p>Khối ${TI.m} kg này (<i>W</i> = ${f(TI.W)} N) có <i>μ</i><sub>s</sub> = ${TI.mus}, nên nó trượt ở ${f(TI.phi, 1)}°, dù nặng bao nhiêu. Tại đó <i>N</i> = ${f(TI.W * Math.cos(M.rad(TI.phi)))} N và <i>F</i> = ${f(TI.W * Math.sin(M.rad(TI.phi)))} N, đúng bằng giới hạn.</p>`,
    cam: cam('tilt', 1.5, { dist: 13.5 }), lit: 'tilt', scene: 'tilt', look: {},
    fig: "Một khối trên mặt phẳng nghiêng đến góc ma sát",
  },
  {
    kicker: '7.1', title: "Trượt hay lật", sub: "hai cách để mất cân bằng",
    body: `
      <p class="lede">Đẩy một thùng từ bên cạnh thì nó có thể hỏng theo hai cách: nó có thể <b>trượt</b>, hoặc <b>lật</b> quanh mép trước. Tìm lực đẩy cho mỗi trường hợp, và trường hợp nhỏ hơn sẽ xảy ra.</p>
      <p>Thùng này nặng ${TP.W} N, rộng ${TP.b} m, và được đẩy ở độ cao ${TP.h} m trên thành bên, với <i>μ</i><sub>s</sub> = ${TP.mus}.</p>
      <p><b>Trượt:</b> <i>N</i> = <i>W</i>, và ma sát đạt giới hạn khi</p>
      <div class="eq">${tex(String.raw`P = \mu_s W = 0.4(500) = 200\ \text{N}`)}</div>
      <p><b>Lật:</b> khi sắp lật, sàn chỉ chạm ở mép trước, nên <i>N</i> và <i>F</i> tác dụng ở đó. Mô-men quanh mép đó:</p>
      <div class="eq">${tex(String.raw`P(0.8) = 500(0.5) \;\Rightarrow\; P = 312.5\ \text{N}`)}</div>
      <p>200 N đến trước, nên thùng trượt. Hãy để ý <i>N</i>: khi lực đẩy tăng, đường tác dụng của nó dịch về phía trước một đoạn <i>x</i> = <i>Ph</i>/<i>W</i>, đạt ${f(TP.Pslip * TP.h / TP.W, 2)} m tại 200 N, vẫn nằm trong nửa bề rộng 0.5 m.</p>
      <p>Đẩy cao hơn ${TP.hEq} m thì lực đẩy gây lật giảm xuống dưới 200 N: khi đó nó lật trước. Đó là lý do bạn đẩy một cái hộp cao ở chỗ thấp.</p>`,
    cam: cam('tip', 1.1, { dist: 13 }), lit: 'tip', scene: 'tip', look: {},
    fig: "Một thùng bị đẩy từ bên cạnh",
  },
  {
    kicker: '7.2', title: "Một chiếc thang dựa tường", sub: "nằm thoải đến mức nào thì trượt?",
    body: `
      <p class="lede">Một chiếc thang dài ${LA.L} m nặng ${LA.W} N dựa vào một bức tường nhẵn. Tường chỉ có thể đẩy thẳng ra ngoài, nên chỉ riêng ma sát của sàn giữ cho chân thang không trượt ra.</p>
      <p>Ba phương trình, ba ẩn số: <i>N</i><sub>A</sub> và <i>F</i><sub>A</sub> ở chân thang, <i>N</i><sub>B</sub> ở tường.</p>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ N_A = 150\ \text{N}, \qquad \Sigma M_A = 0:\ N_B\,L\sin\theta = W\,\tfrac{L}{2}\cos\theta`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_x = 0:\ F_A = N_B = \frac{W}{2\tan\theta}`)}</div>
      <p>Ở 75°, chân thang chỉ cần ${f(at75.F)} N trong ${f(at75.Fmax, 0)} N mà sàn có thể cung cấp (<i>μ</i> = ${LA.mu}). Đặt thang thoải hơn thì lực cần thiết tăng lên. Nó bằng giới hạn khi</p>
      <div class="eq">${tex(String.raw`\tan\theta = \frac{1}{2\mu} \;\Rightarrow\; \theta_\text{min} = 59.0^\circ`)}</div>
      <p>Chiều dài và trọng lượng triệt tiêu: chỉ <i>μ</i> quyết định góc. Thang thực tế được đặt gần 75° (độ cao so với độ dời ngang là 4 trên 1), còn xa mới tới giới hạn.</p>`,
    cam: cam('ladder', 2.2, { dist: 20 }), lit: 'ladder', scene: 'ladder', look: {},
    fig: "Một chiếc thang nghiêng thoải dần cho đến khi trượt",
  },
  {
    kicker: '7.3', title: "Nêm", sub: "đẩy nhẹ, nâng nặng",
    body: `
      <p class="lede"><b>Nêm</b> biến một lực đẩy ngang thành một lực nâng lớn. Ở đây một cái nêm ${WE.a}° được đóng dưới một khối ${WE.W} kN nằm trong rãnh dẫn thẳng đứng nhẵn, với <i>μ</i><sub>s</sub> = ${WE.mu} trên cả hai mặt của nêm.</p>
      <p>Vẽ riêng khối và nêm. Ma sát trên mỗi mặt chống lại sự trượt sắp xảy ra. Xét riêng khối, theo phương thẳng đứng:</p>
      <div class="eq">${tex(String.raw`N_2\cos 10^\circ - 0.25\,N_2\sin 10^\circ = 8 \;\Rightarrow\; N_2 = 8.50\ \text{kN}`)}</div>
      <p>Với nêm, theo phương thẳng đứng cho <i>N</i><sub>3</sub> của sàn = ${f(WE.N3, 0)} kN; theo phương ngang, lực đẩy cần dùng:</p>
      <div class="eq">${tex(String.raw`P = N_2(\sin 10^\circ + 0.25\cos 10^\circ) + 0.25\,N_3 = 5.57\ \text{kN}`)}</div>
      <p>Với các mặt nhẵn thì chỉ cần ${f(WE.P0, 2)} kN; ma sát tiêu tốn phần lớn công sức. Nhưng nó trả lại: bỏ lực đẩy đi thì nêm vẫn đứng yên. Muốn rút nó ra cần một lực kéo ${f(-WE.Pout, 2)} kN. Nêm là <b>tự hãm</b>, đó là lý do cái chặn cửa hoạt động được.</p>`,
    cam: cam('wedge', 1.5, { dist: 15 }), lit: 'wedge', scene: 'wedge', look: {},
    fig: "Một cái nêm được đóng dưới một khối trong rãnh dẫn",
  },
  {
    kicker: '7.4', title: "Ma sát dây đai", sub: "mỗi vòng nhân thêm độ bám",
    body: `
      <p class="lede">Quấn một sợi dây quanh một cái cột rồi kéo. Lực căng thay đổi dọc theo đoạn quấn, vì ma sát giữ lại một chút tại mỗi điểm. Cộng các phần đó lại cho</p>
      <div class="eq">${tex(String.raw`T_2 = T_1\,e^{\mu\beta}`)}</div>
      <p><i>T</i><sub>2</sub> là lực căng lớn hơn, ở phía mà sợi dây sắp trượt về, và <i>β</i> là góc quấn <b>tính bằng radian</b>. Bán kính của cột không xuất hiện.</p>
      ${tbl(['wrap', "<i>β</i>", "lực giữ <i>T</i><sub>1</sub>"], [["nửa vòng", 'π', `${f(M.holdOf(Math.PI))} N`], ["một vòng", '2π', `${f(M.BELT_1)} N`], ["một vòng rưỡi", '3π', `${f(M.BELT_15)} N`]])}
      <p>Với tải ${BE.T2} N và <i>μ</i> = ${BE.mu}, mỗi nửa vòng chia lực giữ cho <i>e</i><sup>0.3π</sup> = ${f(Math.exp(BE.mu * Math.PI), 2)}. Vài vòng là một bàn tay giữ được cả con tàu: đó là cách cọc buộc dây của thủy thủ hay cột neo ở bến tàu hoạt động. Cùng định luật đó quyết định một dây đai có thể kéo puli mạnh đến đâu trước khi trượt.</p>`,
    cam: cam('belt', 1.8, { dist: 11 }), lit: 'belt', scene: 'belt', look: {},
    fig: "Một sợi dây quấn quanh cột",
  },
];

export const PLATES = {
  tilt: { text: "Ma sát (đỏ) tăng theo độ nghiêng cho đến khi chạm giới hạn μsN, tại góc ma sát.",
    facts: s => { const p = M.tiltAt(M.T(s, 'tilt')); return [["<i>θ</i>", `${f(p.th)}°`], ["<i>F</i> cần thiết", `${f(p.F)} N`], ["<i>μ</i><sub>s</sub><i>N</i>", `${f(p.Fmax)} N`], ["trượt ở", `${f(TI.phi)}°`]]; } },
  tip: { text: "Khi lực đẩy tăng, phản lực pháp tuyến dịch về phía mép trước. Ma sát hết trước.",
    facts: s => { const p = M.tipAt(M.T(s, 'tip')); return [["<i>P</i>", `${f(p.P)} N`], ["<i>x</i>", `${f(p.x, 2)} m`], ["trượt ở", `${f(TP.Pslip, 0)} N`], ["lật ở", `${f(TP.Ptip)} N`]]; } },
  ladder: { text: "Ma sát mà chân thang cần (đỏ) so với giới hạn μN (vạch đánh dấu). Chúng gặp nhau ở 59°.",
    facts: s => { const th = M.ladderAt(M.T(s, 'ladder')), r = M.ladderNeeds(th); return [["<i>θ</i>", `${f(th)}°`], ["<i>F</i><sub>A</sub> cần thiết", `${f(r.F)} N`], ["<i>μN</i><sub>A</sub>", `${f(r.Fmax, 0)} N`], ["<i>θ</i><sub>min</sub>", `${f(LA.thMin)}°`]]; } },
  wedge: { text: "Khối và nêm, với ma sát trên cả ba mặt trượt chống lại chuyển động.",
    facts: () => [["<i>N</i><sub>2</sub>", `${f(WE.N2, 2)} kN`], ["<i>P</i>", `${f(WE.P, 2)} kN`], ['smooth', `${f(WE.P0, 2)} kN`], ["để rút ra", `${f(-WE.Pout, 2)} kN`]] },
  belt: { text: "Sợi dây, cái cột và tải. Mỗi radian quấn làm giảm lực giữ theo e^(−0.3).",
    facts: s => { const b = M.beltAt(M.T(s, 'belt')); return [["<i>β</i>", `${f(b / Math.PI, 2)}π`], ["<i>T</i><sub>2</sub>", `${BE.T2} N`], ["<i>T</i><sub>1</sub>", `${f(M.holdOf(b))} N`]]; } },
};
