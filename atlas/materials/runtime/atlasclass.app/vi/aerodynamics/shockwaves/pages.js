// Chapter 5, page by page: faster than sound. The Mach cone, the isentropic relations, the normal shock, the
// converging–diverging nozzle and the oblique shock. Every number from model.js (γ = 1.4; checked against NACA 1135).
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const N = M.NORMAL, Z = M.NOZ, NS = M.NOSE;
const ob = m => M.oblique(m, M.WEDGE.theta);

export const PAGES = [
  {
    kicker: "Chương 5", title: "Nhanh hơn âm thanh", sub: "nón Mach",
    body: `
      <p class="lede">Mỗi phần không khí mà máy bay làm nhiễu phát ra một sóng áp suất với tốc độ âm thanh <i>a</i>. Dưới Mach 1 các sóng chạy trước và báo cho không khí phía trước, không khí này bắt đầu tránh sang bên trước khi cánh đến.</p>
      <p>Trên Mach 1 máy bay vượt qua các sóng của chính nó. Chúng dồn lại trên một hình nón kéo ra sau từ mũi, <b>nón Mach</b>, và không khí phía trước không nhận được cảnh báo nào cả. Trong thời gian máy bay bay được <i>V t</i>, một sóng lan ra <i>a t</i>, nên nửa góc đỉnh của nón là <b>góc Mach</b>:</p>
      <div class="eq">${tex(String.raw`\sin\mu = \frac{a}{V} = \frac{1}{M}`)}</div>
      <p>Ở Mach 2, μ = ${f(M.machAngle(2) / M.DEG, 0)}°. Chương 1 phân loại các dòng theo <i>M</i>; chương này là phần trên khoảng 0.3, nơi khối lượng riêng của không khí thay đổi khi nó chuyển động.</p>
      <p class="hintline">Vòng xanh: các sóng, mỗi sóng phát ra sau sóng trước nửa giây. Máy bay tăng tốc từ Mach ${f(M.CONE.lo, 1)} đến ${f(M.CONE.hi, 1)} rồi trở lại.</p>`,
    cam: { target: at('cone', -1.6, 1.6, 0), az: 0, el: 12, dist: 27 }, lit: 'cone', scene: 'cone', look: {},
    fig: "Sóng từ một nguồn chuyển động",
  },
  {
    kicker: '5.1', title: "Trạng thái dừng và các hệ thức đẳng entropi", sub: "không khí bị nén bao nhiêu",
    body: `
      <p class="lede">Đưa không khí đang chuyển động về trạng thái nghỉ một cách êm thì động năng của nó biến thành nhiệt. Nhiệt độ mà nó đạt được là <b>nhiệt độ dừng</b> <i>T</i><sub>0</sub>:</p>
      <div class="eq">${tex(String.raw`\frac{T_0}{T} = 1 + \frac{\gamma - 1}{2}M^2`)}</div>
      <p>Nếu không mất nhiệt và không có ma sát (một quá trình <b>đẳng entropi</b>), áp suất và khối lượng riêng theo sau bằng các lũy thừa của tỉ số đó, với γ = 1.4 cho không khí:</p>
      <div class="eq">${tex(String.raw`\frac{p_0}{p} = \left(\frac{T_0}{T}\right)^{\gamma/(\gamma-1)}, \qquad \frac{\rho_0}{\rho} = \left(\frac{T_0}{T}\right)^{1/(\gamma-1)}`)}</div>
      <p>Ở <i>M</i> = 0.3 khối lượng riêng nằm trong phạm vi ${f((1 - 1 / M.r0r(0.3)) * 100, 0)}% so với giá trị dừng, đó là lí do dòng chậm hơn được coi là không nén được. Ở <i>M</i> = 1, <i>p</i>/<i>p</i><sub>0</sub> = ${f(1 / M.p0p(1), 3)}.</p>
      <p>Ở Mach 2 tại 11 km, nơi không khí có ${f(NS.T, 0)} K, không khí bị đưa về nghỉ ở mũi máy bay có ${f(NS.T0, 0)} K (${f(NS.T0 - 273.15, 0)} °C). Sự nóng lên đó là lí do mũi máy bay Concorde ấm lên khi bay hành trình.</p>`,
    cam: { target: at('isentropic', -0.2, 2.2), az: 0, el: 4, dist: 20 }, lit: 'isentropic', scene: 'isentropic', look: {},
    fig: "Giá trị tĩnh trên giá trị dừng, theo số Mach",
  },
  {
    kicker: '5.2', title: "Sóng xung kích thẳng", sub: "từ siêu âm xuống dưới âm trong một bước",
    body: `
      <p class="lede">Khi không khí siêu âm phải chậm lại mà không được báo trước, nó làm điều đó cùng một lúc, trong một <b>sóng xung kích</b> dày chỉ vài quãng đường tự do trung bình của phân tử (dưới một micrômét ở mực nước biển).</p>
      <p>Khối lượng, động lượng và năng lượng đi thẳng qua một <b>sóng xung kích thẳng</b> (vuông góc với dòng). Giải ba cân bằng đó cho mọi đại lượng phía sau chỉ từ <i>M</i><sub>1</sub>:</p>
      <div class="eq">${tex(String.raw`M_2^2 = \frac{1 + \frac{\gamma-1}{2}M_1^2}{\gamma M_1^2 - \frac{\gamma-1}{2}}, \qquad \frac{p_2}{p_1} = 1 + \frac{2\gamma}{\gamma+1}\left(M_1^2 - 1\right)`)}</div>
      <table class="data">
        <tr><th><i>M</i><sub>1</sub></th><th><i>M</i><sub>2</sub></th><th><i>p</i><sub>2</sub>/<i>p</i><sub>1</sub></th><th><i>T</i><sub>2</sub>/<i>T</i><sub>1</sub></th><th><i>p</i><sub>02</sub>/<i>p</i><sub>01</sub></th></tr>
        ${M.SHOCK_TABLE.map(m => { const s = M.shock(m); return `<tr><td>${m}</td><td>${f(s.M2, 3)}</td><td>${f(s.p, 2)}</td><td>${f(s.T, 3)}</td><td>${f(s.p0, 3)}</td></tr>`; }).join('')}
      </table>
      <p>Dòng phía sau luôn là dưới âm. Cột cuối là cái giá phải trả: áp suất dừng bị mất, và sóng xung kích là nguồn của <b>lực cản sóng</b>. Một sóng xung kích yếu mất ít; ở Mach 3 hơn hai phần ba bị mất.</p>
      <p class="hintline">Các chấm vẽ chậm hơn không khí ${f(1 / N.k, 0)} lần: ở Mach 2 không khí đến với ${f(N.u1, 0)} m/s và đi ra với ${f(N.u2, 0)} m/s, dày hơn ${f(N.s.r, 2)} lần.</p>`,
    cam: { target: at('normal', 0, 1.7), az: -12, el: 14, dist: 19 }, lit: 'normal', scene: 'normal', look: {},
    fig: "Một sóng xung kích thẳng ở Mach 2",
  },
  {
    kicker: '5.3', title: "Ống phun hội tụ–phân kì", sub: "tên lửa đạt tốc độ siêu âm như thế nào",
    body: `
      <p class="lede">Trong dòng dưới âm, một ống dẫn thu hẹp làm không khí tăng tốc, như trong <a href="/atlas/atlas/vi/physics/fluids/">Chất lưu</a>. Trong dòng siêu âm thì ngược lại: không khí giờ giãn nở nhanh đến mức một ống dẫn mở rộng làm nó tăng tốc.</p>
      <div class="eq">${tex(String.raw`\frac{dA}{A} = \left(M^2 - 1\right)\frac{du}{u}`)}</div>
      <p>Vì vậy để đạt siêu âm, không khí phải chui qua một điểm hẹp nhất, <b>họng</b> <i>A</i>*, đúng ở Mach 1, rồi mở rộng. Số Mach tại mỗi nơi chỉ phụ thuộc vào diện tích tại đó:</p>
      <div class="eq">${tex(String.raw`\frac{A}{A^*} = \frac{1}{M}\left[\frac{2}{\gamma+1}\left(1 + \frac{\gamma-1}{2}M^2\right)\right]^{\frac{\gamma+1}{2(\gamma-1)}}`)}</div>
      <p>Mỗi tỉ số diện tích có hai đáp án, một dưới âm và một siêu âm. Ống phun này mở ra ${f(Z.exit, 1)} <i>A</i>* ở cửa ra: không khí từ một bình chứa ${Z.T0} K đi ra ở Mach ${f(Z.Me, 2)} và ${f(Z.ue, 0)} m/s, nguội còn ${f(Z.Te, 0)} K, ở ${f(Z.pe * 100, 1)}% áp suất bình chứa. Động cơ tên lửa và hầm gió siêu âm hoạt động theo cách này.</p>
      <p class="hintline">Các chấm được làm chậm 400 lần. Xanh: dưới âm; đỏ: siêu âm.</p>`,
    cam: { target: at('nozzle', 1.3, 2.0), az: 0, el: 8, dist: 25 }, lit: 'nozzle', scene: 'nozzle', look: {},
    fig: "Vào dưới âm, đạt âm tại họng, ra siêu âm",
  },
  {
    kicker: '5.4', title: "Sóng xung kích xiên", sub: "bẻ hướng một dòng siêu âm",
    body: `
      <p class="lede">Một dòng siêu âm gặp một cái nêm thì đổi hướng một góc bằng góc nêm θ tại một sóng xung kích nghiêng ra sau theo <b>góc sóng</b> β. Chỉ phần của dòng vuông góc với sóng xung kích, <i>M</i><sub>1</sub> sin β, đi qua một sóng xung kích thẳng; phần dọc theo nó đi qua không đổi.</p>
      <div class="eq">${tex(String.raw`\tan\theta = 2\cot\beta\,\frac{M_1^2\sin^2\beta - 1}{M_1^2\left(\gamma + \cos 2\beta\right) + 2}`)}</div>
      <table class="data">
        <tr><th><i>M</i><sub>1</sub>, θ = 10°</th><th>β</th><th><i>M</i><sub>2</sub></th><th><i>p</i><sub>2</sub>/<i>p</i><sub>1</sub></th></tr>
        ${[1.6, 2, 3].map(m => { const o = ob(m); return `<tr><td>${m}</td><td>${f(o.beta / M.DEG, 1)}°</td><td>${f(o.M2, 2)}</td><td>${f(o.p, 2)}</td></tr>`; }).join('')}
      </table>
      <p>Dòng phía sau vẫn là siêu âm và mất ít hơn nhiều so với qua một sóng xung kích thẳng. Dòng nhanh hơn cho một sóng xung kích nghiêng gần góc Mach hơn. Bẻ dòng quá xa (hơn ${f(14.65, 1)}° ở Mach 1.6) thì không có sóng xung kích bám nào phù hợp: nó đứng cách xa mũi thành một <b>sóng xung kích đầu</b> cong. Đó là lí do máy bay siêu âm có mũi nhọn và cánh mỏng.</p>`,
    cam: { target: at('oblique', 0.3, 1.6), az: 0, el: 10, dist: 21 }, lit: 'oblique', scene: 'oblique', look: {},
    fig: "Một sóng xung kích xiên trên nêm 10°",
  },
];

export const PLATES = {
  cone: { text: `Mỗi vòng là một sóng áp suất, lan ra với tốc độ âm thanh và bị không khí chảy qua cuốn ra sau. Dưới Mach 1 các vòng lồng trong nhau; trên đó chúng chồng lên nhau dọc hai đường, là nón, và bên ngoài nón không khí chưa nghe thấy gì.`,
    facts: s => { const Mn = M.coneM(s.c); return [["Số Mach", f(Mn, 2)], ["Góc Mach μ = asin(1/M)", Mn > 1 ? `${f(M.machAngle(Mn) / M.DEG, 1)}°` : "không có (dưới âm)"], ["ở Mach 2", '30°']]; } },
  isentropic: { text: `Mỗi đường cong là giá trị tĩnh trên giá trị dừng: những gì không khí đang chuyển động có, tính theo phần của những gì nó có nếu được đưa êm về nghỉ. Nhiệt độ giảm ít nhất, khối lượng riêng nhiều hơn, áp suất nhiều nhất.`,
    facts: s => { const Mn = M.isenM(s.c); return [['M', f(Mn, 2)], ['T/T₀', f(1 / M.T0T(Mn), 3)], ['p/p₀', f(1 / M.p0p(Mn), 3)], ['ρ/ρ₀', f(1 / M.r0r(Mn), 3)]]; } },
  normal: { text: `Sóng xung kích là một bước nhảy: không khí bị nén, bị nung nóng và bị làm chậm trong một lớp mỏng hơn nhiều so với hình vẽ. Khối lượng được bảo toàn, nên ρu như nhau ở hai phía và các chấm dồn lại theo tỉ số khối lượng riêng.`,
    facts: () => [["M₁ → M₂", `${N.M1} → ${f(N.s.M2, 3)}`], ['p₂/p₁', f(N.s.p, 2)], ["ρ₂/ρ₁ = u₁/u₂", f(N.s.r, 3)], ['T₂/T₁', f(N.s.T, 4)], ["áp suất dừng còn lại", `${f(N.s.p0 * 100, 1)}%`]] },
  nozzle: { text: `Riêng diện tích quyết định số Mach tại mọi vị trí, một khi họng đạt vận tốc âm. Bảng cho thấy cả hai nhánh của hệ thức diện tích–Mach; ống phun đi theo nhánh dưới âm ở đầu vào và nhánh siêu âm ở đầu ra.`,
    facts: () => [['inlet', `3 A*, M ${f(Z.Mi, 3)}`], ['throat', "A*, M 1"], ['exit', `${f(Z.exit, 1)} A*, M ${f(Z.Me, 3)}`], ["tốc độ ở cửa ra", `${f(Z.ue, 0)} m/s`], ["nhiệt độ ở cửa ra", `${f(Z.Te, 1)} K`]] },
  oblique: { text: `Phía trước sóng xung kích, không khí không biết gì về cái nêm; tại sóng xung kích nó đổi hướng một góc θ cùng một lúc và chạy song song với bề mặt.`,
    facts: s => { const Mn = M.wedgeM(s.c), o = ob(Mn); return [['M₁', f(Mn, 2)], ['β', `${f(o.beta / M.DEG, 1)}°`], ["Góc Mach", `${f(M.machAngle(Mn) / M.DEG, 1)}°`], ['M₂', f(o.M2, 2)], ['p₂/p₁', f(o.p, 2)]]; } },
};
