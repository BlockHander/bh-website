// The chapter, page by page (engineering thermodynamics, chapter 3: energy and the first law for closed systems): text
// on the left, and for the figure on the right the camera, the one lit thing and what is shown. Every number comes
// from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const P = M.PIST, A = M.AIR, [P0, P1, P13] = M.POLY;

export const PAGES = [
  {
    kicker: "Chương 3", title: "Năng lượng và nguyên lí thứ nhất", sub: "nhiệt, công và hệ kín",
    body: `
      <p class="lede">Năng lượng không tự sinh ra hay mất đi, chỉ được chuyển đi và đổi dạng. Với một hệ, điều đó nghĩa là một phép kế toán: năng lượng đi vào trừ năng lượng đi ra chính là phần hệ thu được. Đó là <b>định luật thứ nhất của nhiệt động lực học</b>.</p>
      <p>Trong xi-lanh, ${f(P.m, 3)} kg không khí được đun nóng từ ${P.T1} K đến ${P.T2} K dưới một pit-tông có tải giữ nó ở ${P.P} kPa. ${f(M.Q12, 1)} kJ nhiệt đi vào. ${f(M.DU12, 1)} kJ trong đó ở lại, dưới dạng các phân tử chuyển động nhanh hơn: nội năng của không khí tăng. ${f(M.W12, 1)} kJ còn lại đi ra dưới dạng công, nâng pit-tông lên. Trên giản đồ <i>P</i>–<i>V</i>, công đó là diện tích dưới đường đi.</p>
      <p>Chương này xây dựng phép kế toán cho một <b>hệ kín</b> (khối lượng cố định): các dạng của năng lượng, hai cách nó đi qua biên, cách tính công biên, và nhiệt dung riêng biến độ thay đổi nhiệt độ thành độ thay đổi năng lượng.</p>`,
    cam: { target: [ST.piston - 0.6, -0.2, 0], az: 4, el: 6, dist: 42 }, lit: 'bars', look: {}, scene: 'piston',
    fig: "Nhiệt vào, công ra, năng lượng tích trữ",
  },
  {
    kicker: '3.1', title: "Các dạng năng lượng", sub: "động năng, thế năng và nội năng",
    body: `
      <p class="lede">Năng lượng toàn phần <i>E</i> của một hệ có một phần ta thấy được, chuyển động và độ cao của cả hệ, và một phần ta không thấy, năng lượng của các phân tử:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E &= U + KE + PE \\ &= U + \frac{mV^2}{2} + mgz\end{aligned}`)}</div>
      <p><b>Nội năng</b> <i>U</i> là tổng của mọi dạng vi mô: chuyển động tịnh tiến, quay và dao động của các phân tử (năng lượng cảm nhận được), các lực giữa các phân tử mà sự chuyển pha phải thắng (năng lượng ẩn), và các liên kết hóa học và hạt nhân. Tính trên một đơn vị khối lượng, <i>e</i> = <i>u</i> + <i>V</i>²/2 + <i>gz</i>. (Trong sách này <i>V</i> là vận tốc ở số hạng động năng và là thể tích ở nơi khác; ngữ cảnh cho biết là cái nào.)</p>
      <p><b>Ví dụ.</b> So sánh ba sự thay đổi đối với ${f(M.FORM.m, 1)} kg nước:</p>
      <ul><li>làm nó tăng tốc đến ${M.FORM.V} m/s: KE = ½(${M.FORM.m})(${M.FORM.V})² = ${f(M.KE * 1000, 0)} J = ${f(M.KE, 2)} kJ;</li>
      <li>nâng nó lên ${M.FORM.z} m: PE = (${M.FORM.m})(${M.G})(${M.FORM.z}) = ${f(M.PE * 1000, 0)} J = ${f(M.PE, 2)} kJ;</li>
      <li>làm nó ấm thêm ${M.FORM.dT} K: Δ<i>U</i> = <i>mc</i>Δ<i>T</i> = (${M.FORM.m})(${M.C_WATER})(${M.FORM.dT}) = ${f(M.DU_W, 1)} kJ.</li></ul>
      <p>Chuyển động với ${M.FORM.V} m/s, nhanh như một chiếc xe đua, nước chỉ mang năng lượng bằng lượng mà việc làm ấm nó thêm ${f(M.KE_dT, 1)} K sẽ cộng vào. Đó là lí do độ biến thiên động năng và thế năng thường được bỏ qua trong phân tích kỹ thuật, trừ khi tốc độ cao, như ở ống phun và động cơ phản lực (Chương 4).</p>`,
    cam: { target: [ST.forms - 2.2, -0.4, 0], az: 0, el: 6, dist: 35 }, lit: 'forms', look: {}, scene: 'forms',
    fig: "Ba lượng năng lượng",
  },
  {
    kicker: '3.2', title: "Nhiệt và công", sub: "hai cách duy nhất để năng lượng đi qua biên của hệ kín",
    body: `
      <p class="lede">Với một hệ kín, năng lượng có thể đi qua biên theo đúng hai cách. <b>Nhiệt</b> <i>Q</i> là năng lượng truyền do chênh lệch nhiệt độ. <b>Công</b> <i>W</i> là mọi sự truyền khác: một lực qua một quãng đường, một trục quay, một dòng điện.</p>
      <p>Cả hai đều là <b>hiện tượng ở biên</b>: chúng chỉ tồn tại khi đang đi qua. Một hệ chứa năng lượng, không bao giờ chứa “nhiệt” hay “công”. Cả hai cũng là <b>hàm đường đi</b>: lượng đi qua phụ thuộc vào quá trình, không chỉ vào hai trạng thái đầu cuối, nên các lượng nhỏ của chúng được viết là δ<i>Q</i>, δ<i>W</i>, chứ không phải d<i>Q</i>, d<i>W</i>.</p>
      <p>Quy ước dấu dùng ở đây, như trong hầu hết giáo trình kỹ thuật: <i>Q</i> dương khi <i>đi vào</i> hệ và <i>W</i> dương khi do hệ <i>thực hiện</i>. (Các khóa vật lí thường lấy <i>W</i> là công thực hiện <i>lên</i> hệ; bản chất vật lí là như nhau.) Trong thực hành, đơn giản nhất là viết mỗi sự truyền kèm chiều của nó, <i>Q</i><sub>in</sub>, <i>W</i><sub>out</sub>, và giữ chúng dương.</p>
      <p>Các dạng công thường gặp: công biên (trang sau), công trục <i>W</i><sub>sh</sub> = 2π<i>nT</i> với mômen xoắn <i>T</i> tại <i>n</i> vòng quay, và công điện <i>W</i><sub>e</sub> = <i>VI</i>Δ<i>t</i>. Một bộ gia nhiệt bên trong bình thực hiện công điện lên hệ; nó chỉ tính là nhiệt nếu bộ gia nhiệt nằm ngoài biên.</p>
      <p><b>Ví dụ.</b> Một bình kín cứng chứa không khí có một bộ gia nhiệt điện ${M.TANK.heater} kW và một bánh khuấy được dẫn động với ${M.TANK.paddle * 1000} W. Trong ${M.TANK.t} phút:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}W_{e,\text{in}} &= (${M.TANK.heater})(${M.TANK.t * 60}) = ${M.W_ELEC}\ \text{kJ} \\ W_{sh,\text{in}} &= (${M.TANK.paddle})(${M.TANK.t * 60}) = ${M.W_SHAFT}\ \text{kJ}\end{aligned}`)}</div>
      <p>Trong khi đó ${M.TANK.Qout} kJ nhiệt rò ra qua thành, vì không khí bên trong nóng hơn căn phòng. Thành không chuyển động, nên không có công biên.</p>`,
    cam: { target: [ST.tank - 0.6, -0.2, 0], az: 8, el: 8, dist: 30 }, lit: 'works', look: {}, scene: 'tank',
    fig: "Nhiệt và công đi qua một biên",
  },
  {
    kicker: '3.3', title: "Công biên", sub: "diện tích dưới đường quá trình",
    body: `
      <p class="lede">Khi một chất khí đẩy pit-tông ra một đoạn d<i>V</i> ngược lại áp suất <i>P</i>, nó thực hiện công δ<i>W</i><sub>b</sub> = <i>P</i> d<i>V</i>. Trong một quá trình cân bằng tĩnh,</p>
      <div class="eq">${tex(String.raw`W_b = \int_1^2 P\,dV`)}</div>
      <p>đó là diện tích dưới đường quá trình trên giản đồ <i>P</i>–<i>V</i>. Dương với giãn nở (công do chất khí thực hiện), âm với nén. Các đường đi khác nhau giữa cùng hai trạng thái bao các diện tích khác nhau, đó là lí do công là hàm đường đi.</p>
      <p>Nhiều quá trình giãn nở và nén thực tuân theo một quá trình <b>đa biến</b>, <i>PV</i><sup><i>n</i></sup> = hằng số, với tích phân được tính sẵn một lần:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n = 0:&\quad W_b = P(V_2 - V_1) \\ n = 1:&\quad W_b = P_1V_1\ln\frac{V_2}{V_1} \\ n \ne 1:&\quad W_b = \frac{P_2V_2 - P_1V_1}{1 - n}\end{aligned}`)}</div>
      <p><i>n</i> = 1 là khí lí tưởng ở nhiệt độ không đổi (<i>PV</i> = <i>mRT</i>).</p>
      <p><b>Ví dụ.</b> Chất khí ở ${M.BW.P1} kPa và ${f(M.BW.V1, 2)} m³ giãn nở đến ${f(M.BW.V2, 2)} m³:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n = 0:&\quad W_b = (${M.BW.P1})(${f(M.BW.V2 - M.BW.V1, 2)}) \\ &\quad\phantom{W_b} = ${f(P0.W, 1)}\ \text{kJ} \\ n = 1:&\quad W_b = (${M.BW.P1})(${f(M.BW.V1, 2)})\ln 3 \\ &\quad\phantom{W_b} = ${f(P1.W, 1)}\ \text{kJ} \\ n = 1.3:&\quad P_2 = ${M.BW.P1}\,(1/3)^{1.3} \\ &\quad\phantom{P_2} = ${f(P13.P2, 1)}\ \text{kPa} \\ &\quad W_b = \frac{${f(P13.P2 * M.BW.V2, 2)} - ${f(M.BW.P1 * M.BW.V1, 1)}}{1 - 1.3} \\ &\quad\phantom{W_b} = ${f(P13.W, 1)}\ \text{kJ}\end{aligned}`)}</div>
      <p>Cùng điểm đầu, cùng thể tích cuối: đường càng phẳng thì công càng lớn. (kPa·m³ = kJ.)</p>`,
    cam: { target: [ST.bw - 0.3, -0.3, 0], az: 0, el: 4, dist: 24 }, lit: 'bwNow', look: {}, scene: 'bw',
    fig: "Ba đường đi, ba diện tích",
  },
  {
    kicker: '3.4', title: "Định luật thứ nhất cho một hệ kín", sub: "Q − W = ΔE",
    body: `
      <p class="lede">Năng lượng thực đi qua biên bằng độ biến thiên năng lượng của hệ:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E_\text{in} - E_\text{out} &= \Delta E_\text{system} \\ Q - W &= \Delta U + \Delta KE + \Delta PE\end{aligned}`)}</div>
      <p>Ở đây <i>Q</i> là nhiệt thực vào và <i>W</i> là công thực ra. Với một hệ đứng yên, ΔKE = ΔPE = 0 và định luật là <i>Q</i> − <i>W</i> = Δ<i>U</i>. Với một chu trình, hệ kết thúc ở nơi nó bắt đầu, nên Δ<i>E</i> = 0 và <i>Q</i><sub>net</sub> = <i>W</i><sub>net</sub>.</p>
      <p><b>Ví dụ 1.</b> Bình kín ở trang trước: ${M.W_ELEC} + ${M.W_SHAFT} kJ công vào, ${M.TANK.Qout} kJ nhiệt ra, nên Δ<i>U</i> = ${M.W_ELEC} + ${M.W_SHAFT} − ${M.TANK.Qout} = ${M.DU_TANK} kJ.</p>
      <p><b>Ví dụ 2.</b> Xi-lanh: ${f(P.m, 3)} kg không khí ở áp suất không đổi ${P.P} kPa, ${P.T1} K → ${P.T2} K, <i>c</i><sub>v</sub> = ${A.cv} kJ/(kg·K), <i>R</i> = ${A.R}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V_1 &= \frac{mRT_1}{P} = ${f(M.V1, 4)}\ \text{m}^3 \\ V_2 &= ${f(M.V2, 4)}\ \text{m}^3 \\ W_b &= P(V_2 - V_1) = ${f(M.W12, 1)}\ \text{kJ} \\ \Delta U &= mc_v\Delta T \\ &= (${P.m})(${A.cv})(${P.T2 - P.T1}) = ${f(M.DU12, 1)}\ \text{kJ} \\ Q &= \Delta U + W_b = ${f(M.Q12, 1)}\ \text{kJ}\end{aligned}`)}</div>
      <p>Ở áp suất không đổi, Δ<i>U</i> + <i>W</i><sub>b</sub> = Δ<i>U</i> + <i>P</i>Δ<i>V</i> = Δ<i>H</i>, độ biến thiên <b>entanpi</b> <i>H</i> = <i>U</i> + <i>PV</i>. Vì vậy nhiệt chỉ là <i>m</i>Δ<i>h</i> = <i>mc</i><sub>p</sub>Δ<i>T</i> = (${P.m})(${A.cp})(${P.T2 - P.T1}) = ${f(M.Q12_CP, 1)} kJ: cùng đáp số chỉ trong một bước.</p>`,
    cam: { target: [ST.piston - 0.6, -0.2, 0], az: 0, el: 4, dist: 40 }, lit: 'area', look: {}, scene: 'piston',
    fig: "Sổ cái cho một quá trình",
  },
  {
    kicker: '3.5', title: "Nhiệt dung riêng", sub: "c_v, c_p, và u và h của khí lí tưởng",
    body: `
      <p class="lede"><b>Nhiệt dung riêng</b> là năng lượng cần để tăng 1 kg lên 1 K, và nó phụ thuộc vào cách đun nóng. Ở thể tích không đổi, toàn bộ năng lượng ở lại trong chất, <i>c</i><sub>v</sub> = (∂<i>u</i>/∂<i>T</i>)<sub>v</sub>. Ở áp suất không đổi, chất còn giãn nở và sinh công, nên cần nhiều hơn, <i>c</i><sub>p</sub> = (∂<i>h</i>/∂<i>T</i>)<sub>P</sub>.</p>
      <p>Với <b>khí lí tưởng</b>, <i>u</i> và <i>h</i> chỉ phụ thuộc vào nhiệt độ, và</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta u &= c_v\,\Delta T, \quad \Delta h = c_p\,\Delta T \\ c_p &= c_v + R, \quad k = \frac{c_p}{c_v}\end{aligned}`)}</div>
      <p>(với nhiệt dung riêng lấy ở nhiệt độ trung bình khi chúng thay đổi). Các giá trị ở 300 K, tính bằng kJ/(kg·K):</p>
      <table class="data"><tr><th>khí</th><th><i>R</i></th><th><i>c</i><sub>p</sub></th><th><i>c</i><sub>v</sub></th><th><i>k</i></th></tr>
      ${Object.values(M.GAS).map(g => `<tr><td>${g.name}</td><td>${g.R}</td><td>${g.cp}</td><td>${g.cv}</td><td>${g.k}</td></tr>`).join('')}</table>
      <p>Làm ấm cùng ${f(P.m, 3)} kg không khí đó từ ${P.T1} K đến ${P.T2} K theo cả hai cách: bình kín cứng cần <i>mc</i><sub>v</sub>Δ<i>T</i> = ${f(M.QV, 1)} kJ, xi-lanh cần <i>mc</i><sub>p</sub>Δ<i>T</i> = ${f(M.QP, 1)} kJ. Phần chênh lệch, ${f(M.QP - M.QV, 1)} kJ = <i>mR</i>Δ<i>T</i>, là công biên. Cả hai kết thúc với cùng Δ<i>U</i>, vì <i>u</i> chỉ phụ thuộc vào <i>T</i>.</p>
      <p>Heli đơn nguyên tử chỉ tích trữ năng lượng dưới dạng tịnh tiến, nên <i>k</i> của nó là 5/3; các phân tử không khí còn quay, và <i>k</i> của nó là 1.4.</p>
      <p><b>Chất lỏng và chất rắn</b> gần như <b>không nén được</b>: <i>c</i><sub>p</sub> = <i>c</i><sub>v</sub> = <i>c</i>, Δ<i>u</i> = <i>c</i>Δ<i>T</i> và Δ<i>h</i> = <i>c</i>Δ<i>T</i> + <i>v</i>Δ<i>P</i>. <i>c</i> của nước là ${M.C_WATER} kJ/(kg·K).</p>`,
    cam: { target: [ST.cv - 2.0, -0.3, 0], az: 4, el: 6, dist: 27 }, lit: 'qbars', look: {}, scene: 'cv',
    fig: "Thể tích không đổi so với áp suất không đổi",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const kJ = x => `${f(x, 1)} kJ`;
export const PLATES = {
  air: { text: `${f(P.m, 3)} kg không khí: một hệ kín. Nội năng của nó chỉ phụ thuộc vào nhiệt độ.`, facts: s => { const T = M.pistT(s.c); return [['T', `${T.toFixed(0)} K`], ['V', `${f(M.pistV(T), 4)} m³`], ["U − U₁", kJ(M.pistDU(T))]]; } },
  piston: { text: `Pit-tông có tải giữ không khí ở ${P.P} kPa. Khi giãn nở, không khí nâng pit-tông lên: công ra.`, facts: () => [['P', `${P.P} kPa`]] },
  heat: { text: "Nhiệt đi qua đáy xi-lanh vì bếp nóng hơn không khí (hoặc, trên đường quay lại, lạnh hơn).", facts: s => [["Q cho đến lúc này", kJ(M.pistQ(M.pistT(s.c)))]] },
  bars: { text: "Định luật thứ nhất cho không khí, từ trạng thái 1: nhiệt vào trừ công ra là độ biến thiên nội năng.", facts: s => { const T = M.pistT(s.c); return [['Q', kJ(M.pistQ(T))], ['W', kJ(M.pistW(T))], ["ΔU = Q − W", kJ(M.pistDU(T))]]; } },
  pv: { text: "Áp suất không đổi: một đường phẳng. Trạng thái của không khí trượt sang phải khi nó giãn nở và ấm lên.", facts: s => [['P', `${P.P} kPa`], ['V', `${f(M.pistV(M.pistT(s.c)), 4)} m³`]] },
  area: { text: "Diện tích dưới đường đi là công biên, ở đây là P(V − V₁).", facts: s => [['W_b', kJ(M.pistW(M.pistT(s.c)))]] },
  kilo: { text: `Một kilôgam nước chuyển động với ${M.FORM.V} m/s.`, facts: () => [['KE', `${f(M.KE, 2)} kJ`]] },
  forms: { text: "Động năng và thế năng của cả khối lượng là nhỏ so với các biến thiên nội năng do sự đun nóng gây ra.", facts: () => [["KE ở 100 m/s", `${f(M.KE, 2)} kJ`], ["PE cao 100 m", `${f(M.PE, 2)} kJ`], ["ΔU cho 10 K", `${f(M.DU_W, 1)} kJ`]] },
  tank: { text: "Một bình kín cứng chứa không khí. Thành không chuyển động, nên không có công biên; nhưng công vẫn có thể đi vào qua một trục hoặc một sợi dây.", facts: () => [["ΔU trong 10 phút", `${M.DU_TANK} kJ`]] },
  paddle: { text: "Một bánh khuấy đảo không khí: công trục đi vào, ma sát biến nó thành nội năng.", facts: () => [['power', `${M.TANK.paddle * 1000} W`], ["trong 10 phút", `${M.W_SHAFT} kJ`]] },
  heater: { text: "Một điện trở nung bên trong biên: dòng điện đi qua biên là công điện, không phải nhiệt.", facts: () => [['power', `${M.TANK.heater} kW`], ["trong 10 phút", `${M.W_ELEC} kJ`]] },
  works: { text: "Cả hai mũi tên đều là công đi qua biên vào hệ.", facts: () => [['electrical', `${M.W_ELEC} kJ`], ['shaft', `${M.W_SHAFT} kJ`]] },
  loss: { text: "Nhiệt đi ra qua thành đến căn phòng mát hơn.", facts: () => [['Q_out', `${M.TANK.Qout} kJ`]] },
  ledger: { text: "Năng lượng vào trừ năng lượng ra trong mười phút: độ biến thiên nội năng của không khí.", facts: () => [['in', `${M.W_ELEC + M.W_SHAFT} kJ`], ['out', `${M.TANK.Qout} kJ`], ['ΔU', `${M.DU_TANK} kJ`]] },
  paths: { text: "Ba quá trình giãn nở từ cùng một trạng thái đến cùng một thể tích cuối: n = 0 (phẳng), n = 1 và n = 1.3 (dốc hơn). Mỗi quá trình kết thúc ở một áp suất khác nhau.", facts: () => M.POLY.map(p => [`n = ${p.n}`, `W_b = ${f(p.W, 1)} kJ`]) },
  bwNow: { text: "Đường đi đang chạy và diện tích dưới nó cho đến lúc này.", facts: s => { const p = M.POLY[M.bwStage(s.c)]; return [['path', p.name], ["W_b cho đến lúc này", kJ(M.bwWork(p, M.bwU(s.c)))], ["W_b toàn bộ", kJ(p.W)]]; } },
  rigid: { text: "Không khí được làm ấm trong bình kín cứng: không có công, nên mọi kilôjun nhiệt đều thành nội năng.", facts: s => [['Q', kJ(P.m * A.cv * (M.pistT(s.c) - 300))]] },
  free: { text: "Không khí được làm ấm dưới một pit-tông tự do: cùng độ tăng nội năng, cộng với công đẩy pit-tông lên.", facts: s => [['Q', kJ(P.m * A.cp * (M.pistT(s.c) - 300))], ['W', kJ(M.pistW(M.pistT(s.c)))]] },
  piston2: { text: "Quả cân giữ áp suất không đổi.", facts: () => [['P', `${P.P} kPa`]] },
  heat2: { text: "Nhiệt vào mỗi bình, đủ để đưa cả hai từ 300 K lên cùng một nhiệt độ.", facts: s => [['T', `${M.pistT(s.c).toFixed(0)} K`]] },
  qbars: { text: "Nhiệt mỗi bình cần. Cột áp suất không đổi cao hơn đúng bằng công thực hiện, mRΔT.", facts: () => [['Q_v', kJ(M.QV)], ['Q_p', kJ(M.QP)], ["c_p − c_v = R", `${f(A.cp - A.cv, 3)} kJ/(kg·K)`]] },
};
