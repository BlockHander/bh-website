// Chapter 4, page by page: machines and surges in water systems (hydropower, turbines, pumps, cavitation at the
// inlet, water hammer). Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample } from '../flow.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const PL = M.PLANT, PE = M.PELTON, OP = M.OP, NP = M.NPSH, HM = M.HAMMER;

export const PAGES = [
  {
    kicker: "Chương 4", title: "Máy bơm, tua-bin và sóng áp", sub: "những cỗ máy đổi cột áp",
    body: `
      <p class="lede">Hệ thống nước vận hành nhờ <b>cột áp</b>: năng lượng trên một đơn vị trọng lượng, đo bằng mét cột nước. Tua-bin lấy cột áp ra khỏi dòng chảy và biến nó thành công trên trục; máy bơm đưa cột áp vào. Cả hai đều tuân theo phương trình năng lượng trong chương Chất lưu, thêm một số hạng của máy.</p>
      <p>Hình là một nhà máy thủy điện: hồ chứa cao hơn hạ lưu ${PL.H} m, đường ống áp lực dẫn ${f(PL.Q, 0)} m³/s xuống một tua-bin và máy phát điện của nó.</p>
      <p>Chương này tính kích thước nhà máy đó, chọn loại tua-bin phù hợp với một cột áp, tìm điểm làm việc của máy bơm trên hệ thống ống của nó, giữ cho cửa hút không bị sôi, và cho thấy vì sao đóng sập một cái van có thể làm vỡ ống.</p>
`,
    cam: cam('dam', 22, { az: -10, el: 6 }), lit: 'plant', look: {}, scene: 'dam',
    fig: "Một hồ chứa, một đường ống áp lực và một tua-bin",
  },
  {
    kicker: '4.1', title: "Thủy điện", sub: "P = ηρgQH",
    body: `
      <p class="lede">Mỗi giây, một khối lượng ρ<i>Q</i> nước rơi qua cột áp <i>H</i>, giải phóng ρ<i>gQH</i> thế năng. Tua-bin và máy phát điện biến một phần η của nó thành điện:</p>
      <div class="eq">${tex(String.raw`P = \eta\,\rho g Q H`)}</div>
      <p>Với <i>H</i> = ${PL.H} m, <i>Q</i> = ${f(PL.Q, 0)} m³/s và η = ${PL.eta}: nước cung cấp ${f(PL.Pin / 1e6, 2)} MW và nhà máy phát ra ${f(PL.P / 1e6, 2)} MW. Chạy suốt cả năm, đó là khoảng ${f(PL.year / 1000, 1)} GWh.</p>
      <p>Cột áp và lưu lượng đánh đổi nhau: cùng một công suất có thể có từ ${f(PL.Q / 2, 0)} m³/s qua ${PL.H * 2} m, hoặc ${PL.Q * 10} m³/s qua ${PL.H / 10} m. Các tua-bin lớn hiện đại đạt hiệu suất trên 90%.</p>
      <p>Nói chính xác thì <i>H</i> là <b>cột áp thực</b>: độ chênh cao tổng trừ đi tổn thất ma sát trong đường ống áp lực (công thức Darcy–Weisbach trong chương Chất lưu), mà nhà thiết kế giữ ở mức vài phần trăm.</p>
`,
    cam: cam('dam', 20, { az: -6, el: 4, dx: 0.6 }), lit: 'head', look: {}, scene: 'dam',
    fig: "Cột áp mà tua-bin làm việc với",
  },
  {
    kicker: '4.2', title: "Tua-bin và cột áp", sub: "Pelton, Francis, Kaplan",
    body: `
      <p class="lede">Cột áp cao tạo ra tia nước nhanh và lưu lượng nhỏ; cột áp thấp tạo ra dòng chảy chậm và rất lớn. Mỗi trường hợp cần một loại bánh công tác khác nhau:</p>
      <table class="data"><tr><th></th><th>phù hợp với</th><th>cách hoạt động</th></tr>
        ${M.TURBINES.map(([n, w, h]) => `<tr><td>${n}</td><td>${w}</td><td>${h}</td></tr>`).join('')}</table>
      <p>Một <b>bánh xe Pelton</b> biến cột áp thành một tia nước tự do. Dưới ${PE.H} m, tia nước ra với tốc độ ${tex.inline(String.raw`v = \sqrt{2gH}`)} = ${f(PE.v, 1)} m/s. Mỗi gàu quay tia nước gần như ngược trở lại; lực tác dụng lên nó tỉ lệ với <i>v</i> − <i>u</i>, và công suất tỉ lệ với <i>u</i>(<i>v</i> − <i>u</i>), lớn nhất khi các gàu chuyển động với một nửa tốc độ của tia:</p>
      <div class="eq">${tex(String.raw`u = \frac{v}{2} = ${f(PE.u, 1)}\text{ m/s}`)}</div>
      <p>Khi đó nước rời gàu gần như không còn tốc độ: toàn bộ năng lượng của nó đã ở lại. Với bán kính ${PE.R} m, đó là ${f(PE.rpm, 0)} vòng/phút.</p>
      <div class="charts">${chart({ x0: 0, x1: 1, y0: 0, y1: 0.3, xlabel: "tốc độ gàu u / tốc độ tia v", ylabel: "công suất, u(v − u) / v²", label: "Công suất truyền cho các gàu theo tốc độ gàu: một parabol có đỉnh ở nửa tốc độ của tia", h: 130,
        series: [{ pts: sample(r => r * (1 - r), 0, 1) }], marks: [[0.5, 0.25, "u = v/2", 6, -6]] })}</div>
      <p class="hintline">Bánh xe được hiển thị quay rất chậm.</p>
`,
    cam: cam('pelton', 15, { az: -8, el: 6 }), lit: 'jet', look: {}, scene: 'pelton',
    fig: "Một tia nước làm quay bánh xe Pelton",
  },
  {
    kicker: '4.3', title: "Máy bơm và hệ thống", sub: "nơi các đường cong cắt nhau",
    body: `
      <p class="lede">Máy bơm ly tâm cho cột áp càng nhỏ khi nó đẩy càng nhiều nước: <b>đường đặc tính bơm</b> của nó đi xuống từ cột áp khi đóng van. Hệ thống ống cần cột áp càng lớn khi nó tải càng nhiều: độ cao nâng tĩnh cộng với tổn thất ma sát và tổn thất cục bộ, tăng theo <i>Q</i>²:</p>
      <div class="eq">${tex(String.raw`H_\text{pump} = ${M.PUMP.H0} - ${M.PUMP.a}Q^2, \qquad H_\text{system} = ${M.SYS.z} + ${M.SYS.k}\,Q^2`)}</div>
      <p>Máy bơm chạy tại nơi hai đường cắt nhau, gọi là <b>điểm làm việc</b>: <i>Q</i> = ${f(OP.Q, 3)} m³/s tại <i>H</i> = ${f(OP.H, 1)} m. Không thể có điểm nào khác: ở bất kì lưu lượng nào khác, máy bơm sẽ cho cột áp nhiều hơn hoặc ít hơn mức ống cần, và lưu lượng sẽ thay đổi cho đến khi hai bên khớp nhau.</p>
      <p>Đóng van một phần làm tăng tổn thất, làm đường đặc tính hệ thống dốc hơn, và đẩy điểm làm việc lên trên và sang trái: lưu lượng ít hơn, cột áp nhiều hơn. Đó là cách tiết lưu dòng chảy, và là lí do nó lãng phí năng lượng.</p>
      <p class="hintline">Van đóng lại một chút rồi mở ra.</p>
`,
    cam: cam('curves', 20, { az: -6, el: 4 }), lit: 'op', look: {}, scene: 'curves',
    fig: "Đường đặc tính bơm, đường đặc tính hệ thống và nơi chúng cắt nhau",
  },
  {
    kicker: '4.4', title: "Xâm thực ở cửa hút", sub: "cột áp hút dương thực",
    body: `
      <p class="lede">Máy bơm hút nước lên từ bên dưới làm giảm áp suất ngay tại cửa hút của nó. Nếu áp suất giảm xuống bằng áp suất hơi, nước sôi tại đó và máy bơm bị xâm thực, mất cột áp và ăn mòn bánh công tác (Chương 3). Cột áp có sẵn tại cửa hút, tính trên áp suất hơi, là <b>NPSH</b>:</p>
      <div class="eq">${tex(String.raw`\mathrm{NPSH}_A = \frac{p_\text{atm} - p_v}{\rho g} - z_s - h_{L}`)}</div>
      <p>Khí quyển cung cấp ${f(NP.atm)} m cột nước; áp suất hơi ở 20 °C lấy đi ${f(NP.vap, 3)} m. Với máy bơm đặt cao hơn bể hút ${NP.lift} m và tổn thất ở đường hút ${NP.loss} m, NPSH<sub>A</sub> = ${f(NP.avail)} m. Nhà sản xuất cho biết máy bơm này cần NPSH<sub>R</sub> = ${f(NP.req, 1)} m, nên nó an toàn, nhưng chỉ khi độ cao hút không quá ${f(NP.maxLift)} m.</p>
      <p>Không máy bơm hút nào, dù mạnh đến đâu, có thể hút nước lạnh lên cao hơn khoảng ${f(NP.atm - NP.vap, 0)} m: chính khí quyển đang đẩy nước lên. Với giếng sâu, người ta đặt máy bơm ở dưới đáy.</p>
`,
    cam: cam('npsh', 19, { az: -6, el: 4 }), lit: 'margin', look: {}, scene: 'npsh',
    fig: "Độ cao hút và ngân sách cột áp của nó",
  },
  {
    kicker: '4.5', title: "Va đập thủy lực", sub: "chặn đứng một cột nước",
    body: `
      <p class="lede">Đóng tức thời một cái van ở cuối một đường ống dài, nước dồn vào van dừng lại ngay. Việc dừng không thể lan tới phần còn lại của ống cùng lúc: nó truyền ngược dòng như một sóng áp suất với tốc độ âm thanh trong ống, <i>a</i>, làm tăng áp suất một lượng gọi là bước nhảy <b>Joukowsky</b>:</p>
      <div class="eq">${tex(String.raw`\Delta p = \rho\, a\, \Delta V, \qquad \Delta H = \frac{a\,\Delta V}{g}`)}</div>
      <p>Với nước chảy ${HM.V} m/s trong một đường ống chính bằng thép có <i>a</i> ≈ ${HM.a} m/s (nhỏ hơn ${HM.aWater} m/s của riêng nước, vì thành ống bị giãn ra), Δ<i>p</i> = ${f(HM.dp / 1e6, 2)} MPa, tức khoảng ${f(HM.atm, 0)} atm, hay ${f(HM.dH, 0)} m cột áp.</p>
      <p>Sóng tới hồ chứa sau <i>L</i>/<i>a</i> = ${f(HM.L / HM.a, 1)} s, phản xạ thành sóng giảm áp rồi quay trở lại: áp suất dao động với chu kì 4<i>L</i>/<i>a</i> = ${f(HM.period, 0)} s cho đến khi ma sát làm tắt dần. Đóng chậm hơn 2<i>L</i>/<i>a</i> = ${f(HM.tc, 0)} s cho phép sóng giải áp quay về trước khi van đóng hẳn, và sóng áp nhỏ hơn; đó là lí do van lớn đóng chậm, và là lí do các hệ thống có tháp điều áp.</p>
      <p class="hintline">Hiển thị chậm hơn ${HM.slow}×, không có ma sát.</p>
`,
    cam: cam('hammer', 25, { az: -6, el: 4 }), lit: 'surge', look: {}, scene: 'hammer',
    fig: "Một sóng áp chạy dọc đường ống chính",
  },
];

export const PLATES = {
  plant: { text: `Nước rơi từ hồ chứa qua đường ống áp lực tới tua-bin, rồi ra hạ lưu. Máy phát điện nằm trên trục của tua-bin.`,
    facts: () => [['Q', `${f(PL.Q, 0)} m³/s`], ['H', `${PL.H} m`], ['η', PL.eta], ['P', `${f(PL.P / 1e6, 2)} MW`]] },
  head: { text: `Cột áp là độ chênh cao từ mặt thoáng này đến mặt thoáng kia. Mỗi mét của nó đáng giá ρg = ${f(PL.rho * M.G, 0)} J trên mỗi mét khối nước.`,
    facts: () => [['ρgQH', `${f(PL.Pin / 1e6, 2)} MW`], ["× η", `${f(PL.P / 1e6, 2)} MW`], ["một năm chạy hết công suất", `${f(PL.year / 1000, 1)} GWh`]] },
  wheel: { text: `Các gàu được chia làm hai bởi một gờ chia tia nước và quay mỗi nửa ngược trở lại.`,
    facts: () => [['buckets', PE.buckets], ["tốc độ gàu u", `${f(PE.u, 1)} m/s`], ['radius', `${PE.R} m`], ['rpm', f(PE.rpm, 0)]] },
  jet: { text: `Vòi phun biến toàn bộ cột áp thành tốc độ (bỏ qua tổn thất nhỏ của nó).`,
    facts: () => [['H', `${PE.H} m`], ["v = √(2gH)", `${f(PE.v, 2)} m/s`], ["½v² = gH", `${f(PE.v ** 2 / 2, 0)} J/kg`]] },
  pump: { text: `Đường đặc tính của máy bơm này: cột áp nó cho ở mỗi lưu lượng.`,
    facts: () => [["cột áp khi đóng van", `${M.PUMP.H0} m`], ["tại 0.05 m³/s", `${f(M.pumpH(0.05), 1)} m`], ["tại 0.10 m³/s", `${f(M.pumpH(0.1), 1)} m`]] },
  system: { text: `Cột áp mà ống cần: độ cao nâng lên bể trên cùng, cộng với các tổn thất tăng theo Q².`,
    facts: () => [["độ cao nâng tĩnh", `${M.SYS.z} m`], ["k (van mở)", M.SYS.k], ["tại 0.10 m³/s", `${f(M.sysH(0.1), 1)} m`]] },
  op: { text: `Nơi máy bơm và hệ thống khớp nhau. Tiết lưu đẩy nó lên dọc theo đường đặc tính bơm.`,
    facts: () => [['Q', `${f(OP.Q, 3)} m³/s`], ['H', `${f(OP.H, 1)} m`], ["với k = 3000", `${f(M.operating(3000).Q, 3)} m³/s tại ${f(M.operating(3000).H, 1)} m`]] },
  suction: { text: `Máy bơm đặt cao hơn bể hút; khí quyển đẩy nước lên theo ống hút tới nó.`,
    facts: () => [["độ cao hút (bài học)", `${NP.lift} m`], ["tổn thất đường hút", `${NP.loss} m`]] },
  margin: { text: `Thanh màu xanh là NPSH khả dụng; đường màu đỏ là mức máy bơm cần. Nâng máy bơm lên và thanh co lại cho đến khi xảy ra xâm thực.`,
    facts: () => [['(p_atm)/ρg', `${f(NP.atm, 3)} m`], ['p_v/ρg', `${f(NP.vap, 3)} m`], ["NPSH_A tại 4 m", `${f(NP.avail, 2)} m`], ["độ cao hút an toàn tối đa", `${f(NP.maxLift, 2)} m`]] },
  main: { text: `Một đường ống chính bằng thép dài từ hồ chứa tới một van. Trước khi van đóng, nước chảy với tốc độ ${HM.V} m/s.`,
    facts: () => [['L', `${HM.L} m`], ['a', `${HM.a} m/s`], ['V', `${HM.V} m/s`], ['L/a', `${f(HM.L / HM.a, 2)} s`]] },
  surge: { text: `Đường màu đỏ là sự thay đổi cột áp dọc theo ống. Phía sau mỗi mặt sóng, nước đã dừng lại (hoặc đảo chiều); mặt sóng mang tin đó đi với tốc độ a.`,
    facts: () => [["ΔH = aV/g", `${f(HM.dH, 1)} m`], ["Δp = ρaV", `${f(HM.dp / 1e6, 3)} MPa`], ["chu kì 4L/a", `${f(HM.period, 1)} s`]] },
};
