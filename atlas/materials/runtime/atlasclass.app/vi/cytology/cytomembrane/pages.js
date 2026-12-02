// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');
const conc = x => x < 0.01 ? `${x * 1000} µM` : `${x} mM`;

export const PAGES = [
  {
    kicker: "Chương 2", title: "Màng và điện thế", sub: "lớp kép lipid, građien ion và phương trình Nernst",
    body: `
      <p class="lede">Mỗi tế bào được bọc trong một lớp màng mỡ dày hai phân tử. Lớp màng giữ phần bên trong lại, cho đúng những thứ cần thiết đi qua, và duy trì một hiệu điện thế giữa hai phía, thứ cung cấp năng lượng cho phần lớn hoạt động của tế bào.</p>
      <p>Chương này xây dựng màng từng bước: các lipid và cách chúng chuyển động, các protein nằm trong đó, chiếc bơm tạo ra građien natri và kali, và hóa điện học biến các građien ấy thành điện thế nghỉ của mọi tế bào động vật.</p>`,
    cam: { target: [ST.bilayer, 0, 0], az: -12, el: 22, dist: 30 }, lit: 'wanderer', look: {}, scene: 'bilayer',
    fig: "Một mảng lớp kép",
  },
  {
    kicker: '2.1', title: "Lớp kép lipid", sub: "một chất lỏng hai chiều",
    body: `
      <p class="lede">Phospholipid có tính <b>lưỡng tính</b> (amphipathic): một đầu ưa nước và hai đuôi acid béo kị nước. Trong nước, chúng tự lắp ráp, không cần bất kì sự giúp đỡ nào, thành một lớp kép dày khoảng ${M.BI.thick} nm, các đuôi giấu ở giữa.</p>
      <p>Hai lớp khác nhau. Ở màng sinh chất:</p>
      <table class="data">
        <tr><th>lipid</th><th>vị trí</th><th>ghi chú</th></tr>
        ${M.LIPIDS.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
      <p>Sự bất đối xứng được duy trì nhờ các enzyme (flippase) chuyển những lipid nhất định qua màng. Khi một tế bào chết theo apoptosis, phosphatidylserine xuất hiện ở mặt ngoài của nó, một tín hiệu báo cho đại thực bào đến ăn nó. Glycolipid chỉ có ở lớp ngoài.</p>
      <p>Trong cùng một lớp, các lipid di chuyển tự do: một phospholipid đổi chỗ với một phân tử lân cận khoảng 10<sup>7</sup> lần mỗi giây. Hệ số khuếch tán ngang của nó khoảng <i>D</i> = ${M.BI.D} µm²/s, và trong hai chiều, khoảng cách điển hình nó đi được sau thời gian <i>t</i> là</p>
      <div class="eq">${tex(String.raw`r_{\text{rms}} = \sqrt{4Dt} = \sqrt{4 \times ${M.BI.D} \times 1}\ \mu\text{m} = ${M.RMS_1S}\ \mu\text{m in one second}`)}</div>
      <p>nên phải mất khoảng ${M.CELL_CROSS} s để nó đi qua một tế bào rộng 20 µm. Việc chuyển từ lớp này sang lớp kia (flip-flop) hiếm khi xảy ra: nếu không có flippase, ít hơn một lần mỗi tháng với hầu hết các phospholipid, vì đầu phân cực phải băng qua phần lõi béo.</p>
      <p>Độ lỏng phụ thuộc vào các đuôi. Đuôi ngắn hơn và các liên kết đôi <i>cis</i> (chỗ gấp khúc) giữ cho lớp kép ở trạng thái lỏng; các đuôi no dài xếp khít và làm nó cứng lại. Cholesterol, khoảng một phân tử trên mỗi phospholipid ở màng sinh chất động vật, lấp các khoảng trống và làm lớp kép khó biến dạng hơn và kém thấm hơn.</p>`,
    cam: { target: [ST.bilayer, 0, 0], az: 0, el: 25, dist: 27 }, lit: 'wanderer', look: {}, scene: 'bilayer',
    fig: "Một lipid di chuyển trong lớp của nó",
  },
  {
    kicker: '2.2', title: "Protein màng", sub: "protein nằm trong lớp kép như thế nào",
    body: `
      <p class="lede">Lipid tạo ra hàng rào; protein làm việc: vận chuyển, truyền tín hiệu, neo giữ. Tính theo khối lượng, màng sinh chất có khoảng một nửa là protein.</p>
      <p>Các protein <b>xuyên màng</b> (integral) băng qua lớp kép. Những phần xuyên màng của chúng phải giấu khung xương phân cực khỏi lõi béo, và chúng làm việc đó theo một trong hai cách. Một <b>xoắn α</b> tự tạo liên kết hydrogen với khung xương của mình; mỗi gốc thêm ${M.HELIX.rise} nm dọc theo trục, nên để xuyên qua lõi kị nước dày ${M.HELIX.core} nm, nó cần</p>
      <div class="eq">${tex(String.raw`\frac{${M.HELIX.core}\ \text{nm}}{${M.HELIX.rise}\ \text{nm per residue}} = ${M.RESIDUES}\ \text{residues}`)}</div>
      <p>gốc chủ yếu kị nước. Protein có thể xuyên một lần (đơn xuyên, như nhiều thụ thể) hoặc nhiều lần (đa xuyên: bảy xoắn của một thụ thể kết cặp protein G). Một <b>thùng β</b> cuộn các sợi β thành hình trụ, như trong các porin của màng ngoài vi khuẩn và ti thể.</p>
      <p>Một <b>đồ thị độ ưa nước</b> (hydropathy) tìm ra các xoắn chỉ từ trình tự: lấy trung bình độ kị nước của mỗi gốc trên một cửa sổ khoảng ${M.HYD.window} gốc và tìm các đoạn vượt một ngưỡng (khoảng ${M.HYD.threshold} trên thang Kyte–Doolittle). Protein trong hình, một ví dụ tự đặt ra, có một đoạn như vậy, nên nhiều khả năng nó đơn xuyên.</p>
      <p>Các protein <b>ngoại vi</b> gắn vào bề mặt hoặc vào các protein khác và bị tách ra khi rửa bằng muối; các protein <b>neo lipid</b> treo vào một acid béo hoặc một mỏ neo GPI. Các protein xuyên màng cần chất tẩy, chúng thay chỗ lipid quanh đoạn kị nước. Mặt ngoài của màng sinh chất được phủ bằng đường gắn trên protein và lipid, gọi là glycocalyx.</p>`,
    cam: { target: [ST.prot, 0.4, 0], az: -8, el: 10, dist: 30 }, lit: 'hydropathy', look: {}, scene: 'prot',
    fig: "Bốn cách nằm trong màng",
  },
  {
    kicker: '2.3', title: "Građien ion", sub: "bơm Na⁺/K⁺",
    body: `
      <p class="lede">Bên trong và bên ngoài tế bào là những dung dịch khác nhau. Nồng độ điển hình ở động vật có vú:</p>
      <table class="data">
        <tr><th>ion</th><th>ngoài</th><th>trong</th></tr>
        ${Object.entries(M.IONS).map(([k, v]) => `<tr><td>${k}</td><td>${conc(v.out)}</td><td>${conc(v.in)}</td></tr>`).join('')}
      </table>
      <p>Các građien natri và kali được tạo ra bởi <b>bơm Na⁺/K⁺</b> (Na⁺/K⁺-ATPase), một <b>bơm loại P</b>: nó tự phosphoryl hóa bằng ATP, và nhóm phosphate đổi phía hướng của các vị trí gắn. Mỗi chu kì:</p>
      <div class="eq">${tex(String.raw`3\,\text{Na}^+_{\text{in}} + 2\,\text{K}^+_{\text{out}} + \text{ATP} \longrightarrow 3\,\text{Na}^+_{\text{out}} + 2\,\text{K}^+_{\text{in}} + \text{ADP} + \text{P}_i`)}</div>
      <p>Ba điện tích đi ra cho mỗi hai điện tích đi vào, nên chính bơm tạo ra một dòng điện nhỏ: nó <b>sinh điện</b>, với ${M.NET_CHARGE} điện tích dương rời đi mỗi chu kì. Nó dùng ${M.PUMP.share} lượng ATP của một tế bào động vật điển hình, và nhiều hơn ở tế bào thần kinh. Ouabain và digoxin chặn nó.</p>
      <p>Các građien là năng lượng dự trữ. Na⁺ ồ ạt chảy vào lại kéo theo các <b>chất vận chuyển kết cặp</b>: chất đồng vận chuyển Na⁺–glucose ở lớp lót ruột mang glucose ngược građien của nó, và chất trao đổi Na⁺–Ca²⁺ đẩy Ca²⁺ ra ngoài. Canxi được giữ thấp hơn 10,000 lần ở bên trong nhờ các bơm riêng của nó, để một lượng nhỏ Ca²⁺ đi vào cũng có thể làm tín hiệu.</p>`,
    cam: { target: [ST.pump, 0, 0], az: -10, el: 8, dist: 28 }, lit: 'pump', look: {}, scene: 'pump',
    fig: "Bơm Na⁺/K⁺ đang hoạt động",
  },
  {
    kicker: '2.4', title: "Thế Nernst", sub: "khi một građien và một hiệu điện thế cân bằng nhau",
    body: `
      <p class="lede">Giả sử một màng chỉ thấm với K⁺. K⁺ rò ra ngoài theo građien của nó, mang theo điện tích dương, và mặt trong trở nên âm cho đến khi hiệu điện thế kéo K⁺ trở lại mạnh bằng lực građien đẩy nó ra.</p>
      <p>Trạng thái cân bằng đó là <b>điện thế cân bằng</b> của ion, cho bởi phương trình Nernst (mặt trong so với mặt ngoài):</p>
      <div class="eq">${tex(String.raw`E = \frac{RT}{zF}\ln\frac{[\text{ion}]_{\text{out}}}{[\text{ion}]_{\text{in}}} = \frac{${f(M.SLOPE)}\ \text{mV}}{z}\log_{10}\frac{[\text{ion}]_{\text{out}}}{[\text{ion}]_{\text{in}}}\quad (37\ ^\circ\text{C})`)}</div>
      <p>Với các nồng độ ở bảng 2.3:</p>
      <table class="data">
        <tr><th>ion</th><th><i>z</i></th><th>ngoài/trong</th><th><i>E</i></th></tr>
        ${Object.entries(M.IONS).map(([k, v]) => `<tr><td>${k}</td><td>${v.z > 0 ? '+' : '−'}${Math.abs(v.z)}</td><td>${big(v.out / v.in) || f(v.out / v.in, 3)}</td><td>${f(M.E[k], 0)} mV</td></tr>`).join('')}
      </table>
      <p>Chỉ cần rất ít ion là đã tạo ra hiệu điện thế. Màng là một tụ điện khoảng ${M.CAP * 1e6} µF/cm²; với một tế bào rộng 20 µm ở −70 mV, điện tích được tách ra tương đương khoảng ${f(M.IONS_MOVED / 1e6)} triệu ion, so với khoảng ${f(M.K_HELD / 1e11)} × 10<sup>11</sup> K⁺ bên trong: khoảng ${f(M.IONS_MOVED / M.K_HELD * 1e5)} trên mỗi 100,000. Các nồng độ không thay đổi đo được.</p>
      <p>Trong hình, nồng độ K⁺ bên ngoài giảm từ bằng nồng độ bên trong xuống còn một phần trăm của nó: mỗi bước giảm mười lần làm <i>E</i><sub>K</sub> thay đổi ${f(M.SLOPE)} mV.</p>`,
    cam: { target: [ST.nernst, 0, 0], az: 0, el: 3, dist: 29 }, lit: 'nernstLine', look: {}, scene: 'nernst',
    fig: "E_K theo tỉ lệ K⁺",
  },
  {
    kicker: '2.5', title: "Điện thế nghỉ", sub: "phương trình Goldman",
    body: `
      <p class="lede">Một màng thật rò rỉ nhiều hơn một loại ion, nên hiệu điện thế của nó nằm giữa các điện thế cân bằng của chúng, gần nhất với điện thế của ion mà nó thấm nhiều nhất.</p>
      <p><b>Phương trình Goldman–Hodgkin–Katz</b> gán trọng số cho mỗi ion theo độ thấm <i>P</i> của nó (với anion thì đổi chỗ trong và ngoài):</p>
      <div class="eq">${tex(String.raw`V_m = ${f(M.SLOPE)}\ \text{mV}\,\log_{10}\frac{P_K[\text{K}^+]_o + P_{Na}[\text{Na}^+]_o + P_{Cl}[\text{Cl}^-]_i}{P_K[\text{K}^+]_i + P_{Na}[\text{Na}^+]_i + P_{Cl}[\text{Cl}^-]_o}`)}</div>
      <p>Ở trạng thái nghỉ, các kênh rò K⁺ chiếm ưu thế: <i>P</i><sub>K</sub> : <i>P</i><sub>Na</sub> : <i>P</i><sub>Cl</sub> ≈ ${M.P.K} : ${M.P.Na} : ${M.P.Cl}. Với các nồng độ ở bảng 2.3,</p>
      <div class="eq">${tex(String.raw`V_m = ${f(M.SLOPE)}\log_{10}\frac{${M.IONS['K⁺'].out} + ${M.P.Na}(${M.IONS['Na⁺'].out}) + ${M.P.Cl}(${M.IONS['Cl⁻'].in})}{${M.IONS['K⁺'].in} + ${M.P.Na}(${M.IONS['Na⁺'].in}) + ${M.P.Cl}(${M.IONS['Cl⁻'].out})} = ${f(M.VREST)}\ \text{mV}`)}</div>
      <p>gần với <i>E</i><sub>K</sub> (${f(M.EK, 0)} mV) nhưng bị kéo lên do sự rò Na⁺. Hình quét <i>P</i><sub>Na</sub>/<i>P</i><sub>K</sub> từ một phần trăm đến một trăm: hiệu điện thế tăng từ gần <i>E</i><sub>K</sub> đến gần <i>E</i><sub>Na</sub>. Đó chính là điện thế hoạt động: các kênh Na⁺ điều khiển bằng điện thế mở ra, <i>P</i><sub>Na</sub> nhảy lên khoảng 20 lần <i>P</i><sub>K</sub>, và màng dao động đến khoảng ${f(M.VPEAK, 0)} mV trước khi các kênh K⁺ đưa nó trở lại.</p>
      <p>Bơm không trực tiếp tạo ra điện thế nghỉ (phần sinh điện của nó chỉ vài milivolt). Nó giữ các građien mà các kênh rò biến thành hiệu điện thế.</p>`,
    cam: { target: [ST.ghk, 0, 0], az: 0, el: 3, dist: 28 }, lit: 'goldman', look: {}, scene: 'ghk',
    fig: "Hiệu điện thế theo độ thấm",
  },
  {
    kicker: '2.6', title: "Kênh ion", sub: "các lỗ có cổng, từng cái một",
    body: `
      <p class="lede">Một kênh là một lỗ chứa nước cho một loại ion đi qua, nhanh, khi nó mở. Kênh đóng mở ngẫu nhiên, nhưng xác suất do <b>cổng</b> của chúng quyết định.</p>
      <table class="data">
        <tr><th>được điều khiển bởi</th><th>ví dụ</th></tr>
        <tr><td>điện thế</td><td>các kênh Na⁺ và K⁺ của điện thế hoạt động</td></tr>
        <tr><td>một phối tử</td><td>thụ thể acetylcholine của cơ</td></tr>
        <tr><td>sự kéo giãn</td><td>các kênh của tế bào lông ở tai, của xúc giác (Piezo)</td></tr>
      </table>
      <p><b>Bộ lọc chọn lọc</b> của kênh K⁺ là một vòng các oxygen carbonyl của khung xương, cách nhau để thay thế cho lớp nước mà K⁺ mất đi khi vào kênh. Na⁺, nhỏ hơn, khớp với chúng kém và bị giữ ở ngoài, nên kênh cho K⁺ đi qua tốt hơn Na⁺ khoảng 10,000 lần (Roderick MacKinnon, giải Nobel Hóa học năm 2003).</p>
      <p><b>Patch clamp</b> (Erwin Neher và Bert Sakmann, giải Nobel năm 1991) áp kín một vi ống thủy tinh lên một mảng màng chứa một kênh duy nhất và ghi dòng điện của nó: các bậc giữa không và một giá trị cố định. Độ lớn tuân theo định luật Ohm với lực dẫn động <i>V</i> − <i>E</i>. Một kênh K⁺ có độ dẫn ${M.CH.g * 1e12} pS được giữ ở ${M.CH.V * 1000} mV:</p>
      <div class="eq">${tex(String.raw`i = \gamma (V - E_K) = ${M.CH.g * 1e12}\ \text{pS} \times (${M.CH.V * 1000} - (${f(M.EK, 0)}))\ \text{mV} \approx ${f(M.I1 * 1e12, 2)}\ \text{pA}`)}</div>
      <p>tức khoảng ${f(M.PER_S / 1e6)} triệu ion K⁺ mỗi giây (<i>i</i>/<i>e</i>). Trong bản ghi giả định ở hình, kênh mở ${f(M.P_OPEN * 100, 0)}% thời gian; dòng điện của một tế bào là tổng của hàng nghìn kênh như vậy.</p>`,
    cam: { target: [ST.chan, 0, 0], az: 0, el: 6, dist: 29 }, lit: 'record', look: {}, scene: 'chan',
    fig: "Một kênh, một dòng điện",
  },
];

export const PLATES = {
  bilayer: { text: "Các đầu quay ra nước ở cả hai phía; các đuôi gặp nhau ở giữa. Các lipid rung động và đổi chỗ trong mỗi lớp.", facts: () => [['thickness', `${M.BI.thick} nm`], ['flip-flop', "hiếm khi xảy ra nếu không có flippase"]] },
  wanderer: { text: "Một phospholipid đỏ khuếch tán ở lớp ngoài, và một phospholipid xanh ở lớp trong. Không phân tử nào đổi lớp.", facts: () => [['D', `${M.BI.D} µm²/s`], ["trong 1 s", `≈ ${M.RMS_1S} µm`], ["qua 20 µm", `≈ ${M.CELL_CROSS} s`]] },
  single: { text: "Một xoắn α gồm các gốc chủ yếu kị nước xuyên qua lớp kép một lần.", facts: () => [["số gốc để xuyên qua", `≈ ${M.RESIDUES}`], ["độ tiến mỗi gốc", `${M.HELIX.rise} nm`]] },
  multi: { text: "Bảy xoắn trong một bó, như một thụ thể kết cặp protein G; các vòng nối chúng ở các mặt xen kẽ.", facts: () => [['crossings', '7']] },
  betabarrel: { text: "Các sợi β liên kết hydrogen cạnh nhau và cuộn thành một cái thùng; các gốc hướng ra ngoài thì kị nước.", facts: () => [["gặp ở", "porin của các màng ngoài"]] },
  periph: { text: "Được các protein khác hoặc đầu các lipid giữ ở mặt bào tương; rửa bằng muối sẽ giải phóng nó.", facts: () => [["xuyên qua lớp kép", 'no']] },
  hydropathy: { text: "Độ ưa nước trung bình trên một cửa sổ trượt; đoạn vượt ngưỡng nhiều khả năng là một xoắn xuyên màng. Protein này chỉ là giả định.", facts: s => { const i = Math.round(M.HYD.n * M.phase(s.c, M.PROT.run)); return [['residue', `${i}`], ['hydropathy', f(M.hydro(i), 2)], ['threshold', `${M.HYD.threshold}`]]; } },
  pump: { text: "Một chu kì: 3 Na⁺ gắn vào bên trong, ATP phosphoryl hóa bơm, nó quay ra ngoài và thả chúng ra, 2 K⁺ gắn vào, nhóm phosphate rời đi, và nó quay lại.", facts: s => [['step', M.pumpStep(s.c)], ['cycles', `${M.pumpCycles(s.c)}`], ["điện tích thuần đi ra mỗi chu kì", `+${M.NET_CHARGE}`]] },
  gradients: { text: "Kết quả: Na⁺ (đỏ) tập trung ở ngoài, K⁺ (xanh) ở trong.", facts: () => [['Na⁺', `${M.IONS['Na⁺'].out} ngoài, ${M.IONS['Na⁺'].in} trong (mM)`], ['K⁺', `${M.IONS['K⁺'].out} ngoài, ${M.IONS['K⁺'].in} trong (mM)`]] },
  nernstLine: { text: "Hiệu điện thế cân bằng chính xác một građien K⁺: 61.5 mV cho mỗi tỉ lệ mười lần ở thân nhiệt.", facts: s => { const r = M.ratioAt(s.c); return [['out/in', f(r, 3)], ['E_K', `${f(M.SLOPE * Math.log10(r))} mV`]]; } },
  kSides: { text: "Một màng chỉ cho K⁺ đi qua, với K⁺ là 140 mM ở trong và thấp hơn ở ngoài.", facts: s => [['outside', `${f(140 * M.ratioAt(s.c))} mM`], ['inside', "140 mM"]] },
  equilibria: { text: "Các điện thế mà ở đó K⁺ và Na⁺ mỗi loại sẽ ở trạng thái cân bằng.", facts: () => [['E_K', `${f(M.EK)} mV`], ['E_Na', `${f(M.ENA)} mV`]] },
  goldman: { text: "Điện thế Goldman khi P_Na/P_K thay đổi: gần E_K khi K⁺ chiếm ưu thế, gần E_Na khi Na⁺ chiếm ưu thế.", facts: s => { const p = M.pNaAt(s.c); return [['P_Na/P_K', f(p, 2)], ['V_m', `${f(M.ghk(p))} mV`], ["đứng yên", `${f(M.VREST)} mV`]]; } },
  channel: { text: "Bốn tiểu đơn vị quanh một lỗ trung tâm; cổng bên dưới mở và đóng ngẫu nhiên.", facts: s => [['state', M.isOpen(M.phase(s.c, M.CH.run)) ? 'open' : 'shut'], ['conductance', `${M.CH.g * 1e12} pS`]] },
  record: { text: "Dòng điện qua một kênh theo thời gian: khoảng 1 pA khi mở, bằng không khi đóng.", facts: () => [["dòng điện khi mở", `${f(M.I1 * 1e12, 2)} pA`], ["ion mỗi giây", `${f(M.PER_S / 1e6)} million`], ['open', `${f(M.P_OPEN * 100, 0)}% thời gian`]] },
};
