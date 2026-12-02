// Chapter 6, page by page: airplane performance. The four forces, the drag polar and the best lift-to-drag ratio,
// drag against speed, gliding, and turns and the stall. Every number from model.js (a hypothetical light airplane).
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const A = M.AC, G = M.GLIDE;
const kt = v => v * 3600 / 1852;

export const PAGES = [
  {
    kicker: "Chương 6", title: "Tính năng máy bay", sub: "bốn lực",
    body: `
      <p class="lede">Mọi thứ cho đến giờ gộp lại thành bốn lực tác dụng lên cả máy bay: <b>lực nâng</b>, <b>trọng lực</b>, <b>lực đẩy</b> và <b>lực cản</b>. Trong chuyến bay bằng ổn định, chúng cân bằng từng cặp:</p>
      <div class="eq">${tex(String.raw`L = W, \qquad T = D`)}</div>
      <p>Chương này theo dõi một máy bay bốn chỗ giả định: ${f(A.W / 1000, 0)} kN, với cánh ${A.b} m nhân ${f(A.S / A.b, 1)} m của Chương 4 (<i>S</i> = ${A.S} m², <i>AR</i> = ${f(A.AR, 2)}). Bay hành trình ở ${A.Vcr} m/s tại mực nước biển, nó chỉ cần ${f(A.Dcr, 0)} N lực đẩy để nâng ${f(A.W / 1000, 0)} kN: tỉ số lực nâng trên lực cản là ${f(A.W / A.Dcr, 1)}.</p>
      <p>Môn tính năng hỏi điều gì suy ra từ các cân bằng đó: nó bay chậm được đến đâu, lượn được bao xa, vào cua gắt đến mức nào.</p>
      <p class="hintline">Lực đẩy và lực cản được vẽ lớn gấp 5 lần lực nâng và trọng lực.</p>`,
    cam: { target: at('forces', 0, 2.2, 0), az: -24, el: 14, dist: 23 }, lit: 'forces', scene: 'forces', look: {},
    fig: "Bay hành trình bằng ở 50 m/s",
  },
  {
    kicker: '6.1', title: "Đường cực lực cản", sub: "tỉ số lực nâng trên lực cản tốt nhất",
    body: `
      <p class="lede">Hệ số lực cản của cả máy bay gồm một phần không phụ thuộc vào lực nâng (ma sát bề mặt và lực cản áp suất, Chương 3) cộng với lực cản cảm ứng của Chương 4:</p>
      <div class="eq">${tex(String.raw`C_D = C_{D,0} + K C_L^2, \qquad K = \frac{1}{\pi e\, AR}`)}</div>
      <p>Với cả máy bay, hiệu suất <i>e</i> thấp hơn của riêng cánh, vì thân và đuôi làm hỏng sự phân bố lực nâng. Ở đây <i>C<sub>D</sub></i><sub>,0</sub> = ${A.CD0} và <i>e</i> = ${A.e}, những giá trị điển hình của một máy bay huấn luyện càng cố định, nên <i>K</i> = ${f(A.K, 4)}.</p>
      <p>Một đường thẳng từ gốc tọa độ đến một điểm trên đường cực có độ dốc <i>C<sub>L</sub></i>/<i>C<sub>D</sub></i> = <i>L</i>/<i>D</i>. Đường dốc nhất chỉ vừa chạm vào đường cong, tại đó hai phần của lực cản bằng nhau:</p>
      <div class="eq">${tex(String.raw`C_{L} = \sqrt{\frac{C_{D,0}}{K}}, \qquad \left(\frac{L}{D}\right)_\text{max} = \frac{1}{2\sqrt{K\,C_{D,0}}}`)}</div>
      <p>Với máy bay này đó là <i>C<sub>L</sub></i> = ${f(A.CLmd, 3)} và (<i>L</i>/<i>D</i>)<sub>max</sub> = ${f(A.LDmax, 1)}. Máy bay chở khách đạt 17 đến 20, và các tàu lượn tốt nhất đạt 50 trở lên.</p>`,
    cam: { target: at('polar', 0, 2.4), az: 0, el: 4, dist: 17 }, lit: 'polar', scene: 'polar', look: {},
    fig: "Đường cực lực cản và tiếp tuyến của nó",
  },
  {
    kicker: '6.2', title: "Lực cản theo tốc độ", sub: "tốc độ lực cản nhỏ nhất",
    body: `
      <p class="lede">Trong chuyến bay bằng, lực nâng phải bằng trọng lực ở mọi tốc độ. Bay chậm hơn thì cánh cần <i>C<sub>L</sub></i> cao hơn, nên lực cản cảm ứng tăng; bay nhanh hơn thì lực cản có hại tăng theo áp suất động:</p>
      <div class="eq">${tex(String.raw`D = \tfrac12 \rho V^2 S\, C_{D,0} + \frac{K W^2}{\tfrac12 \rho V^2 S}`)}</div>
      <p>Phần thứ nhất tăng như <i>V</i>², phần thứ hai giảm như 1/<i>V</i>². Tổng của chúng nhỏ nhất khi chúng bằng nhau, tại <i>L</i>/<i>D</i> tốt nhất:</p>
      <div class="eq">${tex(String.raw`V_\text{md} = \sqrt{\frac{2W}{\rho S}}\left(\frac{K}{C_{D,0}}\right)^{1/4}`)}</div>
      <p>Với máy bay này ở mực nước biển, <i>V</i><sub>md</sub> = ${f(A.Vmd, 1)} m/s và lực cản ở đó là ${f(A.Dmin, 0)} N, bằng trọng lực chia cho ${f(A.LDmax, 1)}. Dưới tốc độ đó, bay chậm hơn cần <i>nhiều</i> lực đẩy hơn: <b>vùng điều khiển ngược</b>, mà phi công gặp khi hạ cánh chậm ở chặng cuối.</p>
      <p class="hintline">Máy bay thất tốc ở ${f(A.Vs, 1)} m/s, mép trái của đường cong (6.4).</p>`,
    cam: { target: at('drag', 0, 2.4), az: 0, el: 4, dist: 17 }, lit: 'drag', scene: 'drag', look: {},
    fig: "Lực cản có hại, lực cản cảm ứng và lực cản toàn phần",
  },
  {
    kicker: '6.3', title: "Lượn", sub: "xa được bao nhiêu, khi tắt động cơ",
    body: `
      <p class="lede">Khi tắt động cơ, máy bay đổi độ cao lấy tốc độ. Thành phần lực hút của trọng lực dọc theo đường bay cân bằng với lực cản, và phần còn lại của trọng lực được giữ bằng lực nâng:</p>
      <div class="eq">${tex(String.raw`D = W\sin\gamma, \quad L = W\cos\gamma \quad\Rightarrow\quad \tan\gamma = \frac{1}{L/D}`)}</div>
      <p>Góc lượn chỉ phụ thuộc vào <i>L</i>/<i>D</i>, không phụ thuộc vào trọng lượng. Đường lượn phẳng nhất ở (<i>L</i>/<i>D</i>)<sub>max</sub>: γ = ${f(A.gamma / M.DEG, 1)}°, nên từ độ cao ${f(G.h / 1000, 0)} km máy bay này có thể lượn ${f(G.dist / 1000, 1)} km, bay ở khoảng ${f(A.Vmd, 0)} m/s và hạ độ cao ${f(A.sink, 1)} m/s.</p>
      <p>Một máy bay nặng hơn lượn với cùng góc, chỉ nhanh hơn. Năm 2001, một chiếc Airbus A330 hết nhiên liệu trên Đại Tây Dương (Air Transat 236) đã lượn khoảng 120 km để hạ cánh ở quần đảo Azores.</p>
      <p class="hintline">Vẽ ở đúng góc thật. Lực cản được vẽ lớn gấp 5 lần.</p>`,
    cam: { target: at('glide', 0, 1.2), az: -8, el: 14, dist: 30 }, lit: 'glide', scene: 'glide', look: {},
    fig: "Một chuyến lượn ở tỉ số lực nâng trên lực cản tốt nhất",
  },
  {
    kicker: '6.4', title: "Tốc độ thất tốc và vào cua", sub: "vì sao vào cua gắt thất tốc sớm hơn",
    body: `
      <p class="lede">Tốc độ chậm nhất mà máy bay bay được là khi cánh đạt <i>C<sub>L,</sub></i><sub>max</sub> (Chương 2). Với <i>C<sub>L,</sub></i><sub>max</sub> = ${A.CLmax} ở cấu hình sạch:</p>
      <div class="eq">${tex(String.raw`V_s = \sqrt{\frac{2W}{\rho S\, C_{L,\max}}}`)}</div>
      <p>tức là ${f(A.Vs, 1)} m/s (${f(kt(A.Vs), 0)} hải lí/giờ) ở mực nước biển. Cánh tà làm tăng <i>C<sub>L,</sub></i><sub>max</sub> để hạ cánh chậm hơn.</p>
      <p>Để vào cua, máy bay nghiêng một góc φ. Lực nâng nghiêng vào trong; thành phần thẳng đứng của nó vẫn phải giữ trọng lực, nên lực nâng tăng lên <i>n</i> lần trọng lượng, gọi là <b>hệ số tải</b>, và tốc độ thất tốc tăng theo:</p>
      <div class="eq">${tex(String.raw`n = \frac{L}{W} = \frac{1}{\cos\phi}, \qquad V_{s,\text{turn}} = V_s\sqrt{n}, \qquad R = \frac{V^2}{g\tan\phi}`)}</div>
      <table class="data">
        <tr><th>góc nghiêng φ</th><th><i>n</i></th><th>tốc độ thất tốc</th><th>bán kính tại ${M.TURN.V} m/s</th></tr>
        ${M.TURN_TABLE.map(r => `<tr><td>${r.d}°</td><td>${f(r.n, 2)}</td><td>${f(r.Vs, 1)} m/s</td><td>${r.d ? `${f(r.R, 0)} m` : 'straight'}</td></tr>`).join('')}
      </table>
      <p>Ở 60° cánh gánh gấp đôi trọng lượng và thất tốc nhanh hơn ${f((Math.SQRT2 - 1) * 100, 0)}%, đó là lí do vào cua gắt ở tốc độ thấp là nguy hiểm.</p>`,
    cam: { target: at('turn', 0, 2.0), az: -14, el: 28, dist: 19 }, lit: 'turn', scene: 'turn', look: {},
    fig: "Một vòng cua nghiêng",
  },
];

export const PLATES = {
  forces: { text: `Lực nâng và trọng lực lớn hơn lực đẩy và lực cản khoảng ${f(A.W / A.Dcr, 0)} lần. Tỉ số đó, L/D, là điều phần còn lại của chương xoay quanh.`,
    facts: () => [["trọng lực = lực nâng", `${f(A.W, 0)} N`], ["lực đẩy = lực cản ở 50 m/s", `${f(A.Dcr, 0)} N`], ["C_L khi hành trình", f(M.CLat(A.Vcr), 3)], ["L/D khi hành trình", f(A.W / A.Dcr, 1)]] },
  polar: { text: `Mỗi điểm trên đường cong là máy bay ở một hệ số lực nâng, tức một tốc độ. Đường đỏ chạy từ gốc tọa độ đến nó; độ dốc của nó là L/D. Đường xanh là đường dốc nhất vẫn chạm vào đường cong.`,
    facts: s => { const CL = M.polarCL(s.c); return [['C_L', f(CL, 3)], ['C_D', f(M.CD(CL), 4)], ['L/D', f(CL / M.CD(CL), 2)], ["L/D tốt nhất", `${f(A.LDmax, 2)} tại C_L ${f(A.CLmd, 3)}`]]; } },
  drag: { text: `Lực cản có hại tăng như V²; lực cản cảm ứng giảm như 1/V². Tổng màu đỏ có cực tiểu tại chỗ chúng cắt nhau.`,
    facts: s => { const v = M.dragV(s.c); return [['V', `${f(v, 1)} m/s`], ['C_L', f(M.CLat(v), 3)], ['parasite', `${f(M.Dpar(v), 0)} N`], ['induced', `${f(M.Dind(v), 0)} N`], ['total', `${f(M.Dtot(v), 0)} N`]]; } },
  glide: { text: `Khi không có lực đẩy, trọng lực nghiêng dọc theo đường bay là thứ kéo máy bay về phía trước chống lại lực cản.`,
    facts: () => [["L/D tốt nhất", f(A.LDmax, 2)], ["góc lượn γ", `${f(A.gamma / M.DEG, 2)}°`], ["tốc độ lượn tốt nhất", `${f(A.Vmd, 1)} m/s`], ["tốc độ hạ", `${f(A.sink, 2)} m/s`], [`từ ${f(G.h, 0)} m`, `${f(G.dist / 1000, 2)} km`]] },
  turn: { text: `Lực nâng màu đỏ nghiêng cùng cánh. Thành phần thẳng đứng của nó cân bằng trọng lực màu mực; thành phần hướng vào trong, màu xanh, là lực làm máy bay quay.`,
    facts: s => { const phi = M.bankAt(s.c), n = M.nOf(phi); return [["góc nghiêng φ", `${f(phi / M.DEG, 1)}°`], ["hệ số tải n", f(n, 3)], ["tốc độ thất tốc", `${f(A.Vs * Math.sqrt(n), 1)} m/s`], ["bán kính tại 50 m/s", `${f(M.radius(M.TURN.V, phi), 0)} m`]]; } },
};
