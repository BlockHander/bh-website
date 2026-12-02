// The chapter, page by page (engineering thermodynamics, chapter 2: pure substances): text on the left, and for the
// figure on the right the camera, the one lit thing and what is shown. Every number comes from model.js (and through
// it from props.js's IAPWS-95 steam data).
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const A = M.ATM, Q = M.Q2;

export const PAGES = [
  {
    kicker: "Chương 2", title: "Chất tinh khiết", sub: "nước, hơi nước và các bảng thuộc tính",
    body: `
      <p class="lede">Phần lớn điện năng của thế giới đến từ việc đun sôi nước: hơi nước dẫn động tuabin trong các nhà máy nhiệt điện than, khí, hạt nhân và nhiệt điện mặt trời như nhau. Để thiết kế bất kì nhà máy nào, bạn cần biết các thuộc tính của nước ở mọi trạng thái nó đi qua: lỏng, sôi, và hơi.</p>
      <p>Một <b>chất tinh khiết</b> có thành phần hóa học đồng nhất ở mọi nơi: nước, nitơ, heli, carbon dioxide. Hỗn hợp nước lỏng và hơi nước vẫn là một chất tinh khiết, không khí cũng vậy, miễn là nó còn ở thể khí và thành phần không đổi.</p>
      <p>Trong xi-lanh, nước ở ${M.HEAT.T1} °C được đun nóng dưới một pit-tông giữ nó ở 1 atm. Nó ấm lên, bắt đầu sôi ở ${f(A.T, 2)} °C, chuyển hoàn toàn thành hơi, rồi tiếp tục nóng lên thành hơi nước quá nhiệt đến ${M.HEAT.T5} °C. Trên giản đồ, trạng thái của nó leo lên mép trái của vòm, cắt qua vòm ở một nhiệt độ, và rời đi ở bên phải.</p>
      <p>Chương này nói về việc đọc giản đồ đó và các bảng đằng sau nó: các pha, trạng thái bão hòa, vòm hơi, độ khô, và khi nào có thể coi một chất khí là lí tưởng.</p>`,
    cam: { target: [ST.heat - 1.6, -0.2, 0], az: 4, el: 6, dist: 44 }, lit: 'state', look: {}, scene: 'heat',
    fig: "Nước được đun ở 1 atm",
  },
  {
    kicker: '2.1', title: "Chuyển pha ở áp suất không đổi", sub: "năm trạng thái của nước ở 1 atm",
    body: `
      <p class="lede">Theo dõi nước trong xi-lanh qua năm trạng thái, tất cả ở 101.325 kPa:</p>
      <ol><li><b>Lỏng nén (lỏng dưới bão hòa)</b>, ${M.HEAT.T1} °C. Chưa sắp sôi. Đun nóng làm nhiệt độ tăng và gần như không đổi thể tích: <i>v</i> = ${f(M.V20, 6)} m³/kg.</li>
      <li><b>Lỏng bão hòa</b>, ${f(A.T, 2)} °C. Sắp sôi: thêm nhiệt nữa là bắt đầu hóa hơi.</li>
      <li><b>Hỗn hợp lỏng–hơi bão hòa.</b> Đang sôi. Nhiệt độ giữ ở ${f(A.T, 2)} °C trong khi nhiệt dùng để biến lỏng thành hơi, và thể tích tăng rất lớn.</li>
      <li><b>Hơi bão hòa</b>, ${f(A.T, 2)} °C. Giọt cuối cùng vừa hóa hơi: <i>v</i> = ${f(A.vg, 4)} m³/kg, gấp ${f(M.EXPAND, 0)} lần thể tích của chất lỏng. Lấy bớt nhiệt đi là nó bắt đầu ngưng tụ.</li>
      <li><b>Hơi quá nhiệt</b>, ${M.HEAT.T5} °C. Chưa sắp ngưng tụ; nhiệt độ của nó lại tăng khi đun (<i>v</i> = ${f(M.HOT.v, 4)} m³/kg).</li></ol>
      <p>Đun sôi 1 kg ở 1 atm cần ${f(M.HFG_ATM, 1)} kJ, <b>entanpi hóa hơi</b> <i>h</i><sub>fg</sub> (nhiệt ẩn), gần bảy lần ${f(M.WARM, 1)} kJ cần để làm nó ấm từ ${M.HEAT.T1} °C đến điểm sôi (<i>h</i><sub>f</sub> tăng từ ${M.HF20} đến ${A.hf} kJ/kg). Làm nguội nó, và cùng con đường đó chạy ngược lại: hơi nước ngưng tụ ở ${f(A.T, 2)} °C và trả lại năng lượng ấy.</p>
      <p>Giản đồ vẽ <i>v</i> theo thang logarit. Trên thang tuyến tính, toàn bộ vùng lỏng sẽ chỉ là một đường mảnh như sợi tóc sát trục trái.</p>`,
    cam: { target: [ST.heat + 1.0, -0.4, 0], az: 0, el: 4, dist: 29 }, lit: 'isobar', look: {}, scene: 'heat',
    fig: "Năm trạng thái dọc theo một đường đẳng áp",
  },
  {
    kicker: '2.2', title: "Nhiệt độ và áp suất bão hòa", sub: "nơi nước sôi",
    body: `
      <p class="lede">Ở một áp suất cho trước, một chất tinh khiết sôi ở một nhiệt độ, <b>nhiệt độ bão hòa</b> <i>T</i><sub>sat</sub> của nó. Ở một nhiệt độ cho trước, nó sôi ở một áp suất, <b>áp suất bão hòa</b> <i>P</i><sub>sat</sub> của nó. Hai đại lượng này gắn với nhau qua đường bão hòa.</p>
      <p>Giảm áp suất thì nước sôi ở nhiệt độ thấp hơn; tăng áp suất thì nó sôi ở nhiệt độ cao hơn:</p>
      <table class="data"><tr><th>nơi</th><th><i>P</i> (kPa)</th><th><i>T</i><sub>sat</sub> (°C)</th></tr>
      ${M.PLACES.map(p => `<tr><td>${p.name}</td><td>${f(p.P, 1)}</td><td>${f(p.T, 2)}</td></tr>`).join('')}</table>
      <p>(Áp suất ở các ngọn núi là của khí quyển tiêu chuẩn ở độ cao 1609 m và 8849 m; thời tiết làm chúng lệch vài kPa.) Mì ống chín lâu hơn ở Denver vì nước ở đó không thể nóng quá khoảng ${f(M.PLACES[1].T, 0)} °C. Nồi áp suất làm ngược lại, cao hơn khí quyển khoảng 100 kPa, nên nước trong đó đạt ${f(M.PLACES[3].T, 0)} °C.</p>
      <p>Các kỹ sư dùng cùng nguyên lí vật lí đó một cách có chủ đích. Bình ngưng của nhà máy điện hơi nước chạy ở vài kPa, nên hơi ngưng tụ ở đó ở 40 đến 50 °C và có thể thải nhiệt vào sông hoặc tháp giải nhiệt. Dàn bay hơi của tủ lạnh chạy môi chất lạnh ở áp suất thấp để nó sôi dưới điểm đóng băng (Chương 7).</p>`,
    cam: { target: [ST.psat - 0.2, -0.3, 0], az: 0, el: 4, dist: 25 }, lit: 'boilNow', look: {}, scene: 'psat',
    fig: "Đường bão hòa",
  },
  {
    kicker: '2.3', title: "Giản đồ T–v và vòm hơi", sub: "mọi trạng thái của nước trên một hình",
    body: `
      <p class="lede">Lặp lại việc đun nóng ở các áp suất cao hơn và nối các trạng thái bão hòa lại: các trạng thái lỏng bão hòa tạo thành phía trái của một <b>vòm</b>, các trạng thái hơi bão hòa tạo thành phía phải.</p>
      <ul><li>Bên trái vòm: <b>lỏng nén</b>. Bên trong: <b>hỗn hợp lỏng–hơi bão hòa</b>. Bên phải: <b>hơi quá nhiệt</b>.</li>
      <li>Mỗi <b>đường đẳng áp</b> cắt qua vòm theo một đoạn phẳng, ở nhiệt độ bão hòa của nó: ${M.ISOBARS.map(b => `${b.name} ở ${f(b.Ts, 2)} °C`).join(', ')}.</li>
      <li>Áp suất càng cao thì đoạn phẳng đó càng ngắn. Ở đỉnh vòm nó co lại thành một điểm, <b>điểm tới hạn</b>: ${M.CRIT.T} °C và ${f(M.CRIT.P / 1000, 3)} MPa với nước. Trên đó không có sự sôi riêng biệt: chất lỏng chuyển thành hơi một cách liên tục, không có đoạn phẳng và không có bề mặt giữa các pha.</li></ul>
      <p>Cùng vòm đó xuất hiện trên giản đồ <i>P</i>–<i>v</i> (với các đường đẳng nhiệt thay cho đẳng áp) và trên giản đồ <i>T</i>–<i>s</i> của Chương 6. Mọi chất đều có một vòm; môi chất lạnh được chọn theo vị trí vòm của chúng.</p>
      <p>Dưới điểm ba (0.01 °C và 0.6117 kPa với nước), chất lỏng hoàn toàn không thể tồn tại: băng thăng hoa thẳng thành hơi, như sương giá biến mất trong một ngày lạnh và khô mà không tan chảy.</p>`,
    cam: { target: [ST.dome - 0.3, -0.2, 0], az: 0, el: 4, dist: 26 }, lit: 'isobars', look: {}, scene: 'dome',
    fig: "Ba đường đẳng áp qua vòm",
  },
  {
    kicker: '2.4', title: "Độ khô và các bảng thuộc tính", sub: "mỗi phần hỗn hợp là hơi bao nhiêu",
    body: `
      <p class="lede">Bên trong vòm, nhiệt độ và áp suất không độc lập (cái này xác định cái kia), nên chúng không tự xác định được trạng thái. Thuộc tính bổ sung là <b>độ khô</b>, phần khối lượng là hơi:</p>
      <div class="eq">${tex(String.raw`x = \frac{m_\text{vapor}}{m_\text{total}}`)}</div>
      <p><i>x</i> = 0 là lỏng bão hòa, <i>x</i> = 1 là hơi bão hòa. Mọi thuộc tính riêng của hỗn hợp là trung bình theo khối lượng của hai giá trị bão hòa, mà các bảng liệt kê với chỉ số dưới f (lỏng) và g (hơi), và fg cho hiệu của chúng:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}v &= v_f + x\,v_{fg} \\ u &= u_f + x\,u_{fg} \\ h &= h_f + x\,h_{fg}\end{aligned}`)}</div>
      <p>Biến đổi lại, <i>x</i> = (<i>v</i> − <i>v</i><sub>f</sub>)/<i>v</i><sub>fg</sub>: trạng thái nằm ở một phần <i>x</i> của đoạn từ <i>v</i><sub>f</sub> đến <i>v</i><sub>g</sub>, đó là <b>quy tắc đòn bẩy</b>.</p>
      <p><b>Ví dụ.</b> Một bình kín cứng chứa ${f(M.QUAL.m, 2)} kg nước ở 200 kPa với độ khô ${f(M.QUAL.x, 2)}. Bảng cho <i>T</i><sub>sat</sub> = ${Q.T} °C, <i>v</i><sub>f</sub> = ${Q.vf}, <i>v</i><sub>g</sub> = ${Q.vg} m³/kg, <i>h</i><sub>f</sub> = ${Q.hf} và <i>h</i><sub>fg</sub> = ${Q.hfg} kJ/kg:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}v &= ${Q.vf} + ${M.QUAL.x}(${f(Q.vg - Q.vf, 5)}) \\ &= ${f(M.EX_v, 4)}\ \text{m}^3\text{/kg} \\ V &= mv = ${f(M.EX_V, 3)}\ \text{m}^3 \\ h &= ${Q.hf} + ${M.QUAL.x}(${Q.hfg}) \\ &= ${f(M.EX_h, 1)}\ \text{kJ/kg}\end{aligned}`)}</div>
      <p>Theo chiều ngược lại: ${f(M.INV.m, 2)} kg trong một bình ${f(M.INV.V, 3)} m³ ở 200 kPa có <i>v</i> = ${f(M.INV_v, 4)} m³/kg, nằm giữa <i>v</i><sub>f</sub> và <i>v</i><sub>g</sub>, nên đó là hỗn hợp với <i>x</i> = (${f(M.INV_v, 4)} − ${Q.vf})/${f(Q.vg - Q.vf, 5)} = ${f(M.INV_x, 3)}.</p>
      <p>Bên ngoài vòm, <i>T</i> và <i>P</i> cùng nhau xác định trạng thái, và bảng <b>hơi quá nhiệt</b> liệt kê <i>v</i>, <i>u</i>, <i>h</i>, <i>s</i> ở mỗi cặp. Khi một giá trị nằm giữa các mục, hãy nội suy tuyến tính. Chất lỏng nén hiếm khi được lập bảng chi tiết: dùng giá trị lỏng bão hòa ở cùng nhiệt độ (<i>v</i> ≈ <i>v</i><sub>f@T</sub>, <i>u</i> ≈ <i>u</i><sub>f@T</sub>).</p>`,
    cam: { target: [ST.quality + 0.1, -0.4, 0], az: 0, el: 6, dist: 38 }, lit: 'lever', look: {}, scene: 'quality',
    fig: "Một hỗn hợp và đòn bẩy của nó",
  },
  {
    kicker: '2.5', title: "Khí lí tưởng và hệ số nén", sub: "khi nào Pv = RT là đủ tốt",
    body: `
      <p class="lede">Xa vòm, ở khối lượng riêng thấp, chất khí tuân theo <b>phương trình trạng thái khí lí tưởng</b>:</p>
      <div class="eq">${tex(String.raw`Pv = RT \qquad PV = mRT \\ R = \frac{R_u}{M}`)}</div>
      <p><i>R</i><sub>u</sub> = 8.314 kJ/(kmol·K) là hằng số khí phổ quát và <i>M</i> là khối lượng mol, nên mỗi chất khí có <i>R</i> riêng: ${M.TIRE.R} kJ/(kg·K) với không khí, ${f(M.R_WATER, 4)} với hơi nước. <i>P</i> và <i>T</i> là tuyệt đối.</p>
      <p><b>Ví dụ.</b> Một lốp ô tô chứa ${f(M.TIRE.V, 3)} m³ không khí ở ${M.TIRE.P} kPa tuyệt đối và ${M.TIRE.T} °C: <i>m</i> = <i>PV</i>/(<i>RT</i>) = (${M.TIRE.P})(${M.TIRE.V})/((${M.TIRE.R})(${f(M.TIRE.T + 273.15, 2)})) = ${f(M.TIRE_M, 4)} kg.</p>
      <p>Mức độ lệch của khí thực được đo bằng <b>hệ số nén</b>:</p>
      <div class="eq">${tex(String.raw`Z = \frac{Pv}{RT}`)}</div>
      <p><i>Z</i> = 1 với khí lí tưởng. Không khí ở điều kiện phòng có <i>Z</i> chênh với 1 chưa đến một phần trăm, vì ở xa trên nhiệt độ tới hạn và xa dưới áp suất tới hạn của nó. Hơi nước trong nhà máy điện thì khác.</p>
      <p><b>Ví dụ.</b> Hơi nước ở ${f(M.ZEX.P / 1000, 0)} MPa và ${M.ZEX.T} °C. Phương trình khí lí tưởng cho <i>v</i> = <i>RT</i>/<i>P</i> = (${f(M.R_WATER, 4)})(${f(M.ZEX.T + 273.15, 2)})/${M.ZEX.P} = ${f(M.ZEX_IDEAL, 5)} m³/kg. Bảng hơi quá nhiệt cho ${f(M.ZEX_TABLE, 5)} m³/kg, nên giá trị khí lí tưởng cao hơn ${f(100 * M.ZEX_ERR, 1)}% và <i>Z</i> = ${f(M.ZEX_Z, 3)}.</p>
      <p>Quy tắc: coi một chất khí là lí tưởng khi áp suất của nó nhỏ so với áp suất tới hạn hoặc nhiệt độ của nó cao hơn nhiều nhiệt độ tới hạn (hơn khoảng hai lần). Dùng các bảng cho hơi nước và môi chất lạnh gần vòm của chúng.</p>`,
    cam: { target: [ST.z - 0.2, -0.3, 0], az: 0, el: 4, dist: 24 }, lit: 'zcurve', look: {}, scene: 'z',
    fig: "Hơi nước lí tưởng đến mức nào?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const st = s => M.heatState(M.heatU(s.c));
export const PLATES = {
  water: { text: "Một kilôgam nước, áp suất giữ ở 1 atm. Nhiệt làm thay đổi nhiệt độ hoặc pha của nó, không bao giờ cả hai cùng lúc.", facts: s => { const q = st(s); return [['T', `${f(q.T, 2)} °C`], ['phase', q.phase], ['v', `${q.v < 0.01 ? q.v.toFixed(6) : q.v.toFixed(4)} m³/kg`], ...(q.x === null ? [] : [["độ khô x", q.x.toFixed(2)]])]; } },
  piston: { text: "Quả cân giữ áp suất lên nước ở 101.325 kPa suốt quá trình. Pit-tông nâng lên khi nước giãn nở; vẽ theo thang logarit, vì hơi chiếm thể tích gấp khoảng 1600 lần chất lỏng.", facts: () => [['P', "101.325 kPa"]] },
  burner: { text: "Nhiệt vào nước khi nó ấm lên, sôi và quá nhiệt; ra khi nó nguội đi và ngưng tụ trên đường quay lại.", facts: s => [['now', M.heating(s.c) ? 'heating' : 'cooling']] },
  dome: { text: "Đường lỏng bão hòa (trái) và đường hơi bão hòa (phải) gặp nhau ở điểm tới hạn. Giữa chúng, lỏng và hơi cùng tồn tại.", facts: () => [["điểm tới hạn", `${M.CRIT.T} °C, ${f(M.CRIT.P / 1000, 3)} MPa`]] },
  isobar: { text: "Mọi trạng thái nước đi qua ở 1 atm: gần như thẳng đứng trong vùng lỏng, phẳng qua vòm, đi lên trong vùng quá nhiệt.", facts: () => [['T_sat', `${f(A.T, 2)} °C`], ['v_f', `${A.vf} m³/kg`], ['v_g', `${A.vg} m³/kg`]] },
  state: { text: "Trạng thái của nước lúc này. Bên trong vòm, nhiệt độ của nó được áp suất quyết định, và độ khô cho biết nó đã đi được bao xa.", facts: s => { const q = st(s); return [['T', `${f(q.T, 2)} °C`], ['phase', q.phase]]; } },
  psat: { text: "Áp suất bão hòa theo nhiệt độ. Trên đường cong, lỏng và hơi cùng tồn tại; phía trên nước là lỏng, phía dưới là hơi.", facts: () => [["ở 100 °C", `${f(M.psat(100), 1)} kPa`], ["ở 120 °C", `${f(M.psat(120), 1)} kPa`]] },
  places: { text: "Điểm sôi của nước ở bốn nơi. Áp suất không khí giảm theo độ cao, và điểm sôi cũng vậy.", facts: () => M.PLACES.map(p => [p.name, `${f(p.P, 1)} kPa → ${f(p.T, 2)} °C`]) },
  boilNow: { text: "Một áp suất và nhiệt độ mà nước sôi dưới áp suất đó, đọc từ đường bão hòa.", facts: s => [['P', `${f(M.psatNow(s.c), 1)} kPa`], ['T_sat', `${f(M.tsat(M.psatNow(s.c)), 1)} °C`]] },
  dome2: { text: "Vòm hơi trên giản đồ T–v, v theo thang logarit. Đỉnh của nó là điểm tới hạn.", facts: () => [['T_cr', `${M.CRIT.T} °C`], ['P_cr', `${f(M.CRIT.P / 1000, 3)} MPa`], ['v_cr', `${M.CRIT.v} m³/kg`]] },
  isobars: { text: "Các đường áp suất không đổi. Mỗi đường cắt qua vòm theo đoạn phẳng ở nhiệt độ bão hòa riêng; đoạn phẳng ngắn lại khi áp suất tăng.", facts: () => M.ISOBARS.map(b => [b.name, `T_sat ${f(b.Ts, 2)} °C`]) },
  tour: { text: "Một trạng thái chuyển động dọc theo một đường đẳng áp từ lỏng lạnh, qua vòm, vào hơi quá nhiệt.", facts: s => { const i = M.domeIsobar(s.c), [v, T] = M.isobarAt(i, M.domeU(s.c)); return [['isobar', M.ISOBARS[i].name], ['T', `${f(T, 1)} °C`], ['v', `${v < 0.01 ? v.toFixed(5) : v.toFixed(4)} m³/kg`]]; } },
  tank: { text: "Lỏng và hơi bão hòa trong một bình kín cứng ở 200 kPa. Ngay cả khi phần lớn khối lượng là lỏng, chất lỏng chỉ chiếm một mảnh nhỏ của thể tích.", facts: s => { const x = M.qualX(s.c); return [['T', `${Q.T} °C`], ['x', x.toFixed(2)], ["phần thể tích của lỏng", `${f(100 * (1 - x) * Q.vf / M.mix(x, Q.vf, Q.vg - Q.vf), 2)}%`]]; } },
  masses: { text: "Khối lượng của hỗn hợp, chia thành lỏng và hơi. Độ khô là phần của hơi.", facts: s => [["m_f / m", f(1 - M.qualX(s.c), 2)], ["m_g / m", f(M.qualX(s.c), 2)]] },
  lever: { text: "v của hỗn hợp nằm trên đoạn từ v_f đến v_g, ở một phần x của đoạn. Cùng quy tắc đúng cho u, h và s.", facts: s => { const x = M.qualX(s.c); return [['x', x.toFixed(2)], ['v', `${M.mix(x, Q.vf, Q.vg - Q.vf).toFixed(4)} m³/kg`], ['h', `${f(M.mix(x, Q.hf, Q.hfg), 1)} kJ/kg`]]; } },
  zcurve: { text: "Hệ số nén của hơi nước ở 400 °C. Gần 1 ở áp suất thấp, giảm xuống thấp hơn nhiều khi áp suất tiến đến áp suất tới hạn.", facts: () => M.Z400.map(([P, Z]) => [`${P} MPa`, `Z = ${Z.toFixed(3)}`]) },
  ideal: { text: "Khí lí tưởng có Z = 1 ở mọi áp suất: các phân tử của nó không chiếm chỗ và không hút nhau.", facts: () => [['Z', '1']] },
  zNow: { text: "Z ở áp suất đang hiển thị: dưới 1, hơi nước đặc hơn khí lí tưởng, vì các phân tử của nó hút nhau.", facts: s => [['P', `${f(M.zP(s.c), 1)} MPa`], ['Z', M.zAt(M.zP(s.c)).toFixed(3)]] },
};
