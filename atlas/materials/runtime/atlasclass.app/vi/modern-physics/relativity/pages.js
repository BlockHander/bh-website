// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const us = x => (x * 1e6).toFixed(2);

export const PAGES = [
  {
    kicker: "Chương 1", title: "Thời gian và chiều dài", sub: "đồng hồ và thước chuyển động bị ảnh hưởng ra sao",
    body: `
      <p class="lede">Hai chiếc đồng hồ được chế tạo giống nhau: một xung ánh sáng nảy giữa hai gương, mỗi nhịp là một vòng đi và về. Một chiếc đứng yên. Chiếc kia lướt qua với tốc độ ${M.LC.beta}<i>c</i>. Quan sát từ mặt đất, xung của đồng hồ chuyển động phải đi xa hơn trong mỗi nhịp, với cùng tốc độ, nên đồng hồ chuyển động chạy chậm.</p>
      <p>Trong hình, khi đồng hồ đứng yên đã đếm được ${M.LC.run / M.LC.P} nhịp thì đồng hồ chuyển động mới đếm được ${M.LC.run / M.LC_PM}. Không có gì hỏng ở nó: mọi đồng hồ chuyển động cùng nó, kể cả nhịp tim của một hành khách, đều chậm đi cùng một hệ số, ${f(M.LC_G, 2)}.</p>
      <p>Chương này bắt đầu từ hai tiên đề, và đi theo chúng đến ba kết quả từng có vẻ không thể: đồng hồ chuyển động chạy chậm, vật chuyển động ngắn hơn, và hai sự kiện xảy ra cùng lúc với một người quan sát có thể xảy ra ở những thời điểm khác nhau với người khác.</p>`,
    cam: { target: [ST.clock + 0.8, 0.9, 0], az: 0, el: 6, dist: 34 }, lit: 'moveclock', look: {}, scene: 'clock',
    fig: "Một đồng hồ ánh sáng đứng yên và một đồng hồ chuyển động ở 0.6c",
  },
  {
    kicker: '1.1', title: "Hai tiên đề", sub: "các định luật vật lí, và tốc độ ánh sáng, là như nhau với mọi người",
    body: `
      <p class="lede">Trước năm 1905, người ta cho rằng ánh sáng là sóng trong một môi trường vô hình, <b>ête</b>, giống như âm thanh là sóng trong không khí. Trái Đất chuyển động trong không gian với khoảng 30 km/s, nên ánh sáng phải chuyển động nhanh hơn hoặc chậm hơn qua phòng thí nghiệm tùy theo hướng của nó, như âm thanh trong gió.</p>
      <p>Năm 1887, Michelson và Morley đã kiểm tra điều này. Giao thoa kế của họ tách một chùm sáng thành hai nhánh vuông góc và đưa nó trở lại với nhau thành một hình ảnh các vân sáng và tối. Quay thiết bị sẽ làm thay đổi nhánh nào đối diện với gió ête, và làm dịch các vân. Với đường đi của ánh sáng khoảng ${M.MM.L} m trong mỗi nhánh:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta N &\approx \frac{2L}{\lambda}\,\frac{v^2}{c^2} \\ &= \frac{2(${M.MM.L})}{${ts(M.MM.lam, 1)}}\,(10^{-8}) \\ &= ${M.MM_SHIFT.toFixed(2)}\ \text{fringe}\end{aligned}`)}</div>
      <p>Họ thấy ít hơn một phần hai mươi giá trị đó: hoàn toàn không có gió ête. Einstein coi kết quả đó là một định luật và xây dựng một lí thuyết trên hai <b>tiên đề</b>:</p>
      <ol>
        <li>Các định luật vật lí là như nhau trong mọi <b>hệ quy chiếu quán tính</b>, tức là với mọi người quan sát chuyển động với vận tốc không đổi. Không thí nghiệm nào có thể cho biết hệ nào “thực sự” đứng yên.</li>
        <li>Tốc độ ánh sáng trong chân không là như nhau, <i>c</i> = ${sci(M.C, 3)} m/s, trong mọi hệ quy chiếu quán tính, bất kể chuyển động của nguồn hay của người quan sát.</li>
      </ol>
      <p>Tiên đề thứ hai nghe có vẻ vô hại, nhưng nó có nghĩa là hai người quan sát chuyển động đối với nhau đo được cùng một tốc độ cho cùng một tia chớp. Vì tốc độ là quãng đường chia cho thời gian, họ phải bất đồng về khoảng cách và thời gian. Phần còn lại của chương tính xem bất đồng đó là bao nhiêu.</p>`,
    cam: { target: [ST.mm + 0.2, 0.4, 0], az: 0, el: 30, dist: 33 }, lit: 'interferometer', look: {}, scene: 'mm',
    fig: "Giao thoa kế quay; các vân không dịch chuyển",
  },
  {
    kicker: '1.2', title: "Sự giãn nở thời gian", sub: "đồng hồ chuyển động chạy chậm đi γ lần",
    body: `
      <p class="lede">Trong đồng hồ ánh sáng, hai gương cách nhau một khoảng <i>L</i>. Trong hệ quy chiếu riêng của đồng hồ, một nhịp mất Δ<i>t</i><sub>0</sub> = 2<i>L</i>/<i>c</i>. Đây là <b>thời gian riêng</b>: thời gian giữa hai sự kiện đo bởi một đồng hồ có mặt tại cả hai.</p>
      <p>Nhìn từ mặt đất, đồng hồ chuyển động với <i>v</i>, và trong nửa nhịp xung đi lên trong khi đồng hồ chuyển động được <i>v</i>Δ<i>t</i>/2. Xung chạy dọc cạnh huyền của một tam giác vuông, với tốc độ <i>c</i> theo tiên đề thứ hai:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\left(\frac{c\,\Delta t}{2}\right)^2 &= L^2 + \left(\frac{v\,\Delta t}{2}\right)^2 \\ \Delta t &= \frac{\Delta t_0}{\sqrt{1 - v^2/c^2}} = \gamma\,\Delta t_0\end{aligned}`)}</div>
      <p>γ, <b>hệ số Lorentz</b>, bằng 1 khi đứng yên và tăng không giới hạn khi <i>v</i> tiến đến <i>c</i>:</p>
      <table class="data">
        <tr><th><i>v</i>/<i>c</i></th>${M.GTAB.map(([b]) => `<td>${b}</td>`).join('')}</tr>
        <tr><th>γ</th>${M.GTAB.map(([, g]) => `<td>${f(g, g < 10 ? 3 : 1)}</td>`).join('')}</tr>
      </table>
      <p><b>Ví dụ.</b> Một con tàu đi với ${M.EX1.beta}<i>c</i>, nên γ = 1/√(1 − ${M.EX1.beta}<sup>2</sup>) = ${f(M.EX1_G, 2)}. Trong khi ${f(M.EX1.ship, 2)} năm trôi qua trên đồng hồ của tàu, thì ${f(M.EX1.ship, 2)} × ${f(M.EX1_G, 2)} = ${f(M.EX1_EARTH, 2)} năm trôi qua trên Trái Đất.</p>
      <p>Hiệu ứng này đối xứng: mỗi người quan sát thấy đồng hồ của người kia chạy chậm. Điều đó không mâu thuẫn, vì so sánh hai đồng hồ cách xa nhau cần một quy tắc về điều gì xảy ra “cùng lúc” ở đó, và mục 1.5 cho thấy các người quan sát bất đồng chính về điều ấy.</p>`,
    cam: { target: [ST.clock + 0.8, 0.9, 0], az: 0, el: 6, dist: 34 }, lit: 'path', look: {}, scene: 'clock',
    fig: "Xung chuyển động chạy dọc một đường chéo dài hơn",
  },
  {
    kicker: '1.3', title: "Muon: sự giãn nở thời gian được đo", sub: "những hạt sống quá lâu",
    body: `
      <p class="lede">Tia vũ trụ đập vào đỉnh khí quyển tạo ra các <b>muon</b>, họ hàng nặng của electron. Một muon đứng yên phân rã với thời gian sống trung bình τ = ${f(M.MU.tau * 1e6, 3)} μs.</p>
      <p>Các muon được tạo ra ở độ cao ${f(M.MU.H / 1000, 0)} km với ${M.MU.beta}<i>c</i> mất, theo đồng hồ mặt đất,</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t &= \frac{${ts(M.MU.H, 2)}\ \text{m}}{(${M.MU.beta})(${ts(M.C, 3)}\ \text{m/s})} \\ &= ${us(M.MU_T)}\ \mu\text{s}\end{aligned}`)}</div>
      <p>để chạm đất: ${f(M.MU_LIVES, 1)} lần thời gian sống. Nếu không có sự giãn nở thời gian, tỉ lệ sống sót sẽ là <i>e</i><sup>−${f(M.MU_LIVES, 1)}</sup> = ${sci(M.MU_SURV0)}, thực tế là không còn hạt nào. Nhưng thực tế nhiều hạt đến nơi. Đồng hồ riêng của muon chạy chậm đi γ = ${f(M.MU_G, 1)}, nên nó chỉ trải qua</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta t_0 &= \frac{t}{\gamma} = \frac{${us(M.MU_T)}\ \mu\text{s}}{${f(M.MU_G, 2)}} = ${us(M.MU_TP)}\ \mu\text{s} \\ e^{-\Delta t_0/\tau} &= ${M.MU_SURV.toFixed(3)}\end{aligned}`)}</div>
      <p>Khoảng một phần năm sống sót. Trong hình, ${M.MU.n} muon bắt đầu đi xuống. Ở bên trái, mỗi hạt sống đúng thời gian sống của nó theo đồng hồ mặt đất; ở bên phải, lâu hơn γ lần. ${M.MU_REACH} trong số ${M.MU.n} hạt chạm đất.</p>
      <p>Frisch và Smith đã làm thí nghiệm này năm 1963, đếm các muon trên đỉnh núi Washington và ở mực nước biển. Số muon sống sót sau khi đi xuống nhiều hơn rất nhiều so với thời gian sống của muon cho phép, đúng bằng hệ số mà sự giãn nở thời gian dự đoán. Các máy gia tốc hạt thấy điều tương tự mỗi ngày: các hạt không bền nhanh sống lâu hơn γ lần.</p>`,
    cam: { target: [ST.muon - 0.6, 0.6, 0], az: 0, el: 4, dist: 37 }, lit: 'dilated', look: {}, scene: 'muon',
    fig: "Các muon qua 10 km không khí, có và không có sự giãn nở thời gian",
  },
  {
    kicker: '1.4', title: "Sự co chiều dài", sub: "một vật chuyển động ngắn hơn dọc theo hướng chuyển động của nó",
    body: `
      <p class="lede">Từ quan điểm của muon, nó đứng yên và mặt đất lao lên với ${M.MU.beta}<i>c</i>. Nó sống đúng ${f(M.MU.tau * 1e6, 2)} μs thông thường. Để nó vẫn chạm đất, bầu khí quyển phải mỏng hơn trong hệ quy chiếu của nó: ${f(M.MU.H / 1000, 0)} km ÷ ${f(M.MU_G, 2)} = ${f(M.MU_LC, 0)} m, mà nó đi hết trong ${us(M.MU_TP)} μs.</p>
      <p>Nói chung, một vật có <b>chiều dài riêng</b> <i>L</i><sub>0</sub>, chiều dài của nó trong hệ quy chiếu mà nó đứng yên, có chiều dài ngắn hơn trong hệ quy chiếu mà nó chuyển động với <i>v</i>:</p>
      <div class="eq">${tex(String.raw`L = \frac{L_0}{\gamma} = L_0\sqrt{1 - \frac{v^2}{c^2}}`)}</div>
      <p>Chỉ chiều dài dọc theo hướng chuyển động mới co lại. Các chiều dài vuông góc với nó là như nhau với cả hai người quan sát; nếu không, hai người có thể biết ai đang chuyển động, trái với tiên đề thứ nhất.</p>
      <p><b>Ví dụ.</b> Một con tàu dài ${M.LEN.L0} m khi đứng yên lướt qua với ${M.EX4.beta}<i>c</i> (γ = ${f(M.gamma(M.EX4.beta), 3)}). Đo từ mặt đất, nó dài ${M.LEN.L0} × √(1 − ${M.EX4.beta}<sup>2</sup>) = ${f(M.EX4_L, 1)} m.</p>
      <p>Đo chiều dài của một vật chuyển động nghĩa là đánh dấu cả hai đầu cùng một lúc. Trong hình, tốc độ của con tàu tăng lên đến ${M.LEN.bmax}<i>c</i> rồi giảm lại, và chiều dài của nó trên thước đo mặt đất co lại rồi phục hồi theo γ.</p>`,
    cam: { target: [ST.rod + 0.2, -0.8, 0], az: 0, el: 6, dist: 32 }, lit: 'ship', look: {}, scene: 'rod',
    fig: "Một con tàu dài 100 m, co lại dọc theo hướng chuyển động",
  },
  {
    kicker: '1.5', title: "Tính tương đối của sự đồng thời", sub: "“cùng lúc” phụ thuộc vào hệ quy chiếu",
    body: `
      <p class="lede">Sét đánh vào cả hai đầu của một đoàn tàu đang chạy. Một người quan sát trên mặt đất đứng ở giữa thấy hai tia chớp đến cùng lúc, và vì ánh sáng từ mỗi nơi đi cùng một quãng đường với cùng một tốc độ, kết luận rằng hai cú sét <b>đồng thời</b>.</p>
      <p>Một hành khách ở giữa đoàn tàu đang chuyển động về phía tia chớp phía trước và ra xa tia chớp phía sau. Cô ấy gặp tia chớp phía trước trước. Trong hệ quy chiếu của cô, cô cũng ở giữa hai điểm sét đánh, và ánh sáng từ mỗi nơi chuyển động với <i>c</i>, nên cô kết luận, cũng đúng như vậy, rằng đầu tàu bị đánh trước.</p>
      <p>Cả hai đều đúng. Hai sự kiện ở những nơi khác nhau mà đồng thời trong một hệ quy chiếu thì không đồng thời trong một hệ quy chiếu chuyển động dọc theo đường nối chúng. Sự kiện ở phía trước (về phía mà hệ quy chiếu đó chuyển động tới) xảy ra trước, sớm hơn một lượng</p>
      <div class="eq">${tex(String.raw`\Delta t' = \frac{\gamma\, v\, \Delta x}{c^2}`)}</div>
      <p>trong đó Δ<i>x</i> là khoảng cách giữa các sự kiện trong hệ quy chiếu mà chúng đồng thời.</p>
      <p><b>Ví dụ.</b> Hai cú sét cách nhau ${M.EX5.L} m trên mặt đất và đoàn tàu chuyển động với ${M.EX5.beta}<i>c</i> (γ = ${f(M.EX5_G, 2)}). Trong hệ quy chiếu của đoàn tàu, cú sét ở phía trước xảy ra trước một lượng</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta t' &= \frac{(${f(M.EX5_G, 2)})(${M.EX5.beta}c)(${M.EX5.L}\ \text{m})}{c^2} \\ &= ${f(M.EX5_DT * 1e6, 3)}\ \mu\text{s}\end{aligned}`)}</div>
      <p>Điều này giải tỏa câu đố ở mục 1.2. Lời khẳng định của mỗi người quan sát rằng đồng hồ của người kia chạy chậm dựa trên việc đọc hai đồng hồ “cùng lúc”, và họ bất đồng về những thời điểm đó là khi nào.</p>`,
    cam: { target: [ST.train + 0.8, 0.0, 0], az: 0, el: 8, dist: 36 }, lit: 'flashes', look: {}, scene: 'train',
    fig: "Đồng thời với mặt đất, không đồng thời với đoàn tàu",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  restclock: { text: "Một đồng hồ ánh sáng đứng yên: một xung ánh sáng nảy giữa hai gương. Mỗi vòng đi và về là một nhịp, với thời gian riêng 2L/c.", facts: s => [["nhịp trong vòng này", `${M.restTicks(M.phase(s.c, M.LC.run))}`], ["nhịp, trong hình", `${f(M.LC.P, 1)} s`]] },
  moveclock: { text: "Cùng đồng hồ đó chuyển động với 0.6c. Nhìn từ mặt đất, xung của nó đi dọc một đường chéo dài hơn với cùng tốc độ, nên mỗi nhịp mất thời gian dài hơn γ lần.", facts: s => [['γ', f(M.LC_G, 2)], ["nhịp, trong hình", `${f(M.LC_PM, 1)} s`], ["nhịp trong vòng này", `${M.moveTicks(M.phase(s.c, M.LC.run))}`]] },
  path: { text: "Đường đi của xung chuyển động, như mặt đất thấy. Nửa nhịp là một tam giác vuông: L lên trên, vΔt/2 theo phương ngang, cΔt/2 trên cạnh huyền.", facts: () => [['v', `${M.LC.beta}c`], ["Δt/Δt₀ = γ", f(M.LC_G, 2)]] },
  interferometer: { text: "Giao thoa kế của Michelson và Morley (1887) đặt trên một phiến đá nổi trong thủy ngân, để có thể quay êm trong khi quan sát các vân.", facts: s => [['turned', `${M.mmAngle(s.c).toFixed(0)}°`], ["đường đi của ánh sáng mỗi nhánh", `khoảng ${M.MM.L} m`]] },
  wind: { text: "Vận tốc quỹ đạo của Trái Đất. Nếu ánh sáng truyền qua một môi trường ête, đây sẽ là một cơn gió ête thổi ngang qua thiết bị.", facts: () => [['v', "30 km/s"], ['(v/c)²', '10⁻⁸']] },
  fringes: { text: "Độ dịch vân mà một gió ête sẽ gây ra khi thiết bị quay (màu xám), và điều đã thấy (màu đỏ): không có gì.", facts: s => [["kì vọng, từ đỉnh đến đỉnh", `${M.MM_SHIFT.toFixed(2)} fringe`], ['observed', "dưới 0.02"], ['angle', `${M.mmAngle(s.c).toFixed(0)}°`]] },
  classic: { text: "Nếu thời gian không giãn, mỗi muon sẽ sống khoảng 2.2 μs theo đồng hồ mặt đất và chỉ đi được khoảng 660 m: gần như không hạt nào chạm đất.", facts: s => [['left', `${M.muLeft(M.muT(s.c), false)} of ${M.MU.n}`], ["quãng đi trong một thời gian sống", `${f(M.MU_RANGE, 0)} m`]] },
  dilated: { text: "Điều được đo: đồng hồ của mỗi muon chạy chậm đi γ ≈ 10, nên trong hệ quy chiếu mặt đất nó sống lâu hơn mười lần và khoảng một phần năm chạm đất.", facts: s => [['left', `${M.muLeft(M.muT(s.c), true)} of ${M.MU.n}`], ['γ', f(M.MU_G, 2)], ["kì vọng đến nơi", `${(M.MU_SURV * 100).toFixed(1)}%`]] },
  ship: { text: "Một con tàu có chiều dài riêng 100 m, như mặt đất đo: ngắn đi 1/γ dọc theo hướng chuyển động, không đổi theo phương vuông góc.", facts: s => { const b = M.lenBeta(s.c); return [['v', `${b.toFixed(2)}c`], ['γ', f(M.gamma(b), 3)], ['length', `${M.lenL(b).toFixed(1)} m`]]; } },
  restlen: { text: "Chiều dài riêng của con tàu: chiều dài của nó trong hệ quy chiếu mà nó đứng yên. Mọi người quan sát khác đều đo thấy nó ngắn hơn.", facts: () => [['L₀', `${M.LEN.L0} m`]] },
  gamma: { text: "Hệ số Lorentz γ = 1/√(1 − v²/c²). Dưới khoảng 0.1c nó sai khác 1 chưa đến nửa phần trăm, đó là lí do đời sống hằng ngày không bao giờ cho thấy các hiệu ứng này.", facts: s => { const b = M.lenBeta(s.c); return [['v/c', b.toFixed(2)], ['γ', f(M.gamma(b), 3)]]; } },
  ground: { text: "Một người quan sát đứng trên mặt đất ở giữa hai nơi sét đánh. Cả hai tia chớp đến cô ấy cùng lúc, nên với cô hai cú sét là đồng thời.", facts: () => [["các tia chớp đến", `cả hai sau ${f(M.TR_MID, 2)} s (hình)`]] },
  train: { text: "Đoàn tàu và một hành khách ở giữa, chuyển động sang phải với 0.6c. Cô ấy đụng phải tia chớp phía trước trước khi tia chớp phía sau đuổi kịp.", facts: () => [["tia chớp phía trước sau", `${f(M.TR_FRONT, 2)} s (hình)`], ["tia chớp phía sau sau", `${f(M.TR_BACK, 2)} s (hình)`]] },
  flashes: { text: "Ánh sáng từ mỗi cú sét, truyền với c trong mọi hệ quy chiếu. Với đoàn tàu, cú sét phía trước xảy ra trước.", facts: () => [["Δt′ trong ví dụ", `${f(M.EX5_DT * 1e6, 3)} μs`]] },
};
