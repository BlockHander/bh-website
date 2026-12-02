// The chapter, page by page (engineering thermodynamics, chapter 5: the second law): text on the left, and for the
// figure on the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const C = M.CAR, K0 = M.K0;

export const PAGES = [
  {
    kicker: "Chương 5", title: "Định luật II", sub: "động cơ, máy lạnh và Carnot",
    body: `
      <p class="lede">Định luật thứ nhất nói rằng năng lượng được bảo toàn. Nó không nói các quá trình diễn ra theo chiều nào. Một tách cà phê nóng nguội đi trong phòng và không bao giờ tự nóng lại, dù điều đó cũng bảo toàn năng lượng như vậy. <b>Định luật thứ hai của nhiệt động lực học</b> cho biết chiều nào, và một quá trình bất kì có thể cho ra bao nhiêu công có ích.</p>
      <p>Hệ quả sắc nét nhất của nó nói về động cơ. Lò của một nhà máy điện cung cấp ${M.ENG.QH} MW nhiệt. ${M.ENG.W} MW ra dưới dạng công; ${M.ENG_QL} MW còn lại phải được thải vào sông hoặc không khí. Không thiết kế nào, dù khéo đến đâu, tránh được việc thải một phần: định luật thứ hai làm cho nguồn lạnh cũng cần thiết như nguồn nóng.</p>
      <p>Chương này phát biểu định luật thứ hai cho động cơ và máy lạnh, tách các quá trình thuận nghịch khỏi các quá trình thực, và tìm các giới hạn tuyệt đối về hiệu năng: các hiệu suất Carnot, chỉ phụ thuộc vào hai nhiệt độ.</p>`,
    cam: { target: [ST.engine - 1.6, 0, 0], az: 0, el: 4, dist: 25 }, lit: 'flows', look: {}, scene: 'engine',
    fig: "Một động cơ nhiệt",
  },
  {
    kicker: '5.1', title: "Động cơ nhiệt và phát biểu Kelvin–Planck", sub: "không chu trình nào biến toàn bộ nhiệt thành công",
    body: `
      <p class="lede"><b>Nguồn nhiệt</b> là một vật lớn đến mức lấy nhiệt từ nó hay cho nhiệt vào nó không làm đổi nhiệt độ của nó: khí quyển, một cái hồ, một cái lò giữ ở nhiệt độ cố định. <b>Động cơ nhiệt</b> là một thiết bị chạy theo chu trình giữa hai nguồn như vậy:</p>
      <ol><li>nó nhận nhiệt <i>Q</i><sub>H</sub> từ nguồn nóng ở <i>T</i><sub>H</sub>;</li><li>nó biến một phần thành công <i>W</i><sub>net,out</sub>;</li><li>nó thải phần còn lại, <i>Q</i><sub>L</sub>, cho nguồn lạnh ở <i>T</i><sub>L</sub>;</li><li>và nó lặp lại.</li></ol>
      <p>Qua một chu trình Δ<i>U</i> = 0, nên <i>W</i><sub>net,out</sub> = <i>Q</i><sub>H</sub> − <i>Q</i><sub>L</sub>. <b>Hiệu suất nhiệt</b> là phần nhiệt trở thành công:</p>
      <div class="eq">${tex(String.raw`\eta_\text{th} = \frac{W_\text{net,out}}{Q_H} = 1 - \frac{Q_L}{Q_H}`)}</div>
      <p><b>Ví dụ.</b> Nhà máy điện: η = ${M.ENG.W}/${M.ENG.QH} = ${f(100 * M.ENG_ETA, 0)}%, và nó thải <i>Q</i><sub>L</sub> = ${M.ENG.QH} − ${M.ENG.W} = ${M.ENG_QL} MW.</p>
      <p>Liệu một động cơ có thể không thải gì không? <b>Phát biểu Kelvin–Planck</b> của định luật thứ hai nói không: <i>không thể có thiết bị nào hoạt động theo chu trình mà nhận nhiệt từ một nguồn duy nhất và sinh ra một lượng công thực.</i> Mọi động cơ nhiệt đều phải thải nhiệt cho một nguồn lạnh có nhiệt độ thấp hơn, nên không động cơ nhiệt nào có η = 100%.</p>
      <p>Đó là một sự kiện thực nghiệm: chưa ai chế tạo được thiết bị nào phá vỡ nó, và mọi nỗ lực, một <b>động cơ vĩnh cửu loại hai</b>, rốt cuộc đều có một nguồn lạnh ẩn hoặc một sai sót ẩn.</p>`,
    cam: { target: [ST.engine + 0.8, 0, 0], az: 0, el: 4, dist: 31 }, lit: 'kp', look: {}, scene: 'engine',
    fig: "Động cơ khả thi và không khả thi",
  },
  {
    kicker: '5.2', title: "Máy lạnh, bơm nhiệt và phát biểu Clausius", sub: "chuyển nhiệt lên dốc cần công",
    body: `
      <p class="lede">Nhiệt tự chảy từ nóng sang lạnh. Để chuyển nó theo chiều ngược lại cần một thiết bị và công. <b>Máy lạnh</b> lấy nhiệt <i>Q</i><sub>L</sub> từ một không gian lạnh bằng công <i>W</i><sub>net,in</sub>, và thải <i>Q</i><sub>H</sub> = <i>Q</i><sub>L</sub> + <i>W</i><sub>net,in</sub> ra môi trường xung quanh ấm hơn. <b>Bơm nhiệt</b> là cùng một cỗ máy với mục tiêu khác: cung cấp <i>Q</i><sub>H</sub> để sưởi ấm ngôi nhà.</p>
      <p>Hiệu năng của chúng là <b>hệ số hiệu năng</b>, cái bạn muốn chia cho cái bạn phải trả:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{COP}_R &= \frac{Q_L}{W_\text{net,in}} \\ \text{COP}_{HP} &= \frac{Q_H}{W_\text{net,in}} = \text{COP}_R + 1\end{aligned}`)}</div>
      <p>Không như hiệu suất, COP có thể, và thường, lớn hơn 1.</p>
      <p><b>Ví dụ.</b> Một tủ lạnh lấy nhiệt từ ngăn thực phẩm với ${M.FR.QL} W trong khi tiêu thụ ${M.FR.W} W điện. COP<sub>R</sub> = ${M.FR.QL}/${M.FR.W} = ${f(M.COP_R, 1)}, và nó thải ${M.FR.QL} + ${M.FR.W} = ${M.FR_QH} W vào nhà bếp. Chạy như một bơm nhiệt, cùng cỗ máy đó sẽ có COP<sub>HP</sub> = ${M.FR_QH}/${M.FR.W} = ${f(M.COP_HP, 1)}.</p>
      <p><b>Phát biểu Clausius</b> của định luật thứ hai: <i>không thể chế tạo một thiết bị hoạt động theo chu trình mà không tạo ra hiệu quả nào khác ngoài việc truyền nhiệt từ vật có nhiệt độ thấp hơn sang vật có nhiệt độ cao hơn.</i> Máy lạnh cần máy nén của nó. Hai phát biểu tương đương nhau: một thiết bị phá vỡ phát biểu này có thể được ghép với một động cơ hay máy lạnh thông thường để phá vỡ phát biểu kia.</p>`,
    cam: { target: [ST.fridge - 1.6, 0, 0], az: 0, el: 4, dist: 29 }, lit: 'rflows', look: {}, scene: 'fridge',
    fig: "Một máy lạnh",
  },
  {
    kicker: '5.3', title: "Quá trình thuận nghịch và bất thuận nghịch", sub: "lí tưởng mà không quá trình thực nào đạt tới",
    body: `
      <p class="lede">Một <b>quá trình thuận nghịch</b> có thể chạy ngược lại để cả hệ lẫn môi trường xung quanh trở về chính xác nơi chúng bắt đầu, không để lại dấu vết nào ở đâu cả. Mọi quá trình thực đều <b>bất thuận nghịch</b>.</p>
      <p>Các nguyên nhân gây bất thuận nghịch, gọi là <b>tính bất thuận nghịch</b>, có ở khắp nơi:</p>
      <ul><li><b>ma sát</b>, biến công thành nội năng;</li><li><b>truyền nhiệt qua một chênh lệch nhiệt độ hữu hạn</b>;</li><li><b>giãn nở tự do</b> của chất khí vào chân không hoặc vào áp suất thấp hơn;</li><li><b>trộn lẫn</b> các chất khác nhau;</li><li>điện trở, biến dạng không đàn hồi, phản ứng hóa học.</li></ul>
      <p>Khối trong hình, ${M.SLIDE.m} kg trượt với ${M.SLIDE.V} m/s, dừng lại sau một quãng ngắn: ${f(M.SLIDE_KE, 0)} J động năng của nó trở thành nội năng của khối và sàn, chúng ấm lên chút ít. Năng lượng được bảo toàn. Nhưng quá trình ngược lại, sàn nguội đi và năng lượng của nó đẩy khối trở lại tốc độ cũ, không bao giờ xảy ra. Để phục hồi khối, bạn phải cấp ${f(M.SLIDE_KE, 0)} J công từ bên ngoài, và sàn vẫn ấm: môi trường xung quanh bị thay đổi.</p>
      <p>Các quá trình thuận nghịch là sự lí tưởng hóa, đạt gần được bằng những quá trình rất chậm, không ma sát và được dẫn dắt bởi các chênh lệch nhỏ đến vô cùng. Chúng quan trọng vì chúng là tốt nhất có thể: động cơ thuận nghịch cho nhiều công nhất, máy nén thuận nghịch cần ít công nhất. Quá trình <b>thuận nghịch bên trong</b> không có tính bất thuận nghịch bên trong hệ; quá trình <b>thuận nghịch hoàn toàn</b> cũng không có ở môi trường xung quanh.</p>`,
    cam: { target: [ST.irrev - 1.2, 0, 0], az: 6, el: 12, dist: 31 }, lit: 'never', look: {}, scene: 'irrev',
    fig: "Một quá trình chỉ đi một chiều",
  },
  {
    kicker: '5.4', title: "Chu trình Carnot", sub: "một động cơ thuận nghịch hoàn toàn",
    body: `
      <p class="lede">Động cơ tốt nhất có thể chạy một chu trình gồm bốn quá trình thuận nghịch, do Sadi Carnot đề xuất năm 1824. Hãy chạy nó trong một xi-lanh có pit-tông:</p>
      <ol><li><b>1→2, giãn nở đẳng nhiệt thuận nghịch ở <i>T</i><sub>H</sub>.</b> Xi-lanh đặt trên nguồn nóng; chất khí giãn nở chậm, giữ ở <i>T</i><sub>H</sub>, và nhận <i>Q</i><sub>H</sub>.</li>
      <li><b>2→3, giãn nở đoạn nhiệt thuận nghịch.</b> Đặt trên lớp cách nhiệt, chất khí tiếp tục giãn nở và nguội từ <i>T</i><sub>H</sub> xuống <i>T</i><sub>L</sub>.</li>
      <li><b>3→4, nén đẳng nhiệt thuận nghịch ở <i>T</i><sub>L</sub>.</b> Đặt trên nguồn lạnh, chất khí bị nén và thải <i>Q</i><sub>L</sub>.</li>
      <li><b>4→1, nén đoạn nhiệt thuận nghịch.</b> Lại đặt trên lớp cách nhiệt, sự nén làm nó nóng trở lại đến <i>T</i><sub>H</sub>.</li></ol>
      <p><b>Ví dụ.</b> 1 kg không khí giữa <i>T</i><sub>H</sub> = ${C.TH} K và <i>T</i><sub>L</sub> = ${C.TL} K, giãn nở đẳng nhiệt từ ${f(C.v1, 2)} đến ${f(C.v2, 2)} m³/kg. Với khí lí tưởng ở <i>T</i> không đổi, <i>q</i> = <i>RT</i> ln(<i>v</i><sub>2</sub>/<i>v</i><sub>1</sub>), và trên các đường đoạn nhiệt <i>Tv</i><sup><i>k</i>−1</sup> là hằng số, điều đó cho <i>v</i><sub>3</sub>/<i>v</i><sub>4</sub> = <i>v</i><sub>2</sub>/<i>v</i><sub>1</sub> = 2:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q_H &= (${M.AIR.R})(${C.TH})\ln 2 \\ &= ${f(M.QH_C, 2)}\ \text{kJ/kg} \\ q_L &= (${M.AIR.R})(${C.TL})\ln 2 \\ &= ${f(M.QL_C, 2)}\ \text{kJ/kg} \\ w &= q_H - q_L = ${f(M.W_C, 2)}\ \text{kJ/kg} \\ \eta &= ${f(M.W_C, 2)}/${f(M.QH_C, 2)} = ${f(100 * M.ETA_C, 1)}\%\end{aligned}`)}</div>
      <p>Đúng bằng 1 − <i>T</i><sub>L</sub>/<i>T</i><sub>H</sub> = 1 − ${C.TL}/${C.TH}. Chạy ngược lại, mọi mũi tên đảo chiều và nó trở thành <b>máy lạnh Carnot</b>.</p>`,
    cam: { target: [ST.carnot - 1.0, -0.2, 0], az: 0, el: 6, dist: 31 }, lit: 'cnow', look: {}, scene: 'carnot',
    fig: "Chu trình Carnot",
  },
  {
    kicker: '5.5', title: "Các nguyên lí Carnot", sub: "giới hạn do hai nhiệt độ đặt ra",
    body: `
      <p class="lede">Hai <b>nguyên lí Carnot</b> suy ra từ định luật thứ hai:</p>
      <ol><li>Động cơ bất thuận nghịch luôn kém hiệu quả hơn động cơ thuận nghịch hoạt động giữa cùng hai nguồn.</li><li>Mọi động cơ thuận nghịch giữa cùng hai nguồn đều có cùng hiệu suất.</li></ol>
      <p>Vì vậy hiệu suất của động cơ thuận nghịch chỉ phụ thuộc vào nhiệt độ các nguồn, điều này xác định <b>thang nhiệt độ nhiệt động (Kelvin)</b>: <i>Q</i><sub>H</sub>/<i>Q</i><sub>L</sub> = <i>T</i><sub>H</sub>/<i>T</i><sub>L</sub>. Với nó, các hiệu năng tốt nhất có thể là</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\eta_\text{th,rev} &= 1 - \frac{T_L}{T_H} \\ \text{COP}_\text{R,rev} &= \frac{1}{T_H/T_L - 1} \\ \text{COP}_\text{HP,rev} &= \frac{1}{1 - T_L/T_H}\end{aligned}`)}</div>
      <p>tính bằng kelvin, luôn luôn. Tăng <i>T</i><sub>H</sub> hoặc giảm <i>T</i><sub>L</sub> làm tăng giới hạn, đó là lí do các nhà máy điện luôn theo đuổi nhiệt độ hơi nước cao hơn.</p>
      <p><b>Các ví dụ.</b></p>
      <ul><li>Một động cơ giữa ${M.EX_ENG.TH} K và ${M.EX_ENG.TL} K: nhiều nhất là 1 − ${M.EX_ENG.TL}/${M.EX_ENG.TH} = ${f(100 * M.etaMax(M.EX_ENG.TH, M.EX_ENG.TL), 1)}%.</li>
      <li>Một tủ lạnh ở ${M.EX_FR.TL} °C trong nhà bếp ${M.EX_FR.TH} °C: COP<sub>R</sub> ≤ 1/(${f(M.EX_FR.TH + K0, 2)}/${f(M.EX_FR.TL + K0, 2)} − 1) = ${f(M.COPR_MAX, 1)}.</li>
      <li>Một bơm nhiệt giữ ngôi nhà ở ${M.EX_HP.TH} °C khi bên ngoài là ${M.EX_HP.TL} °C: COP<sub>HP</sub> ≤ ${f(M.COPHP_MAX, 1)}.</li>
      <li>Một nhà phát minh tuyên bố có động cơ lấy ${M.CLAIM.QH} kJ từ nguồn ${M.CLAIM.TH} K, thải cho nguồn ${M.CLAIM.TL} K và cho ra ${M.CLAIM.W} kJ: η = ${f(100 * M.CLAIM_ETA, 0)}%, vượt giới hạn ${f(100 * M.CLAIM_MAX, 0)}%. Không thể có.</li></ul>
      <p>Các máy thực kém xa những giới hạn này, nhưng giới hạn cho kỹ sư biết còn lại bao nhiêu chỗ để cải thiện.</p>`,
    cam: { target: [ST.limits - 0.4, -0.3, 0], az: 0, el: 4, dist: 24 }, lit: 'limNow', look: {}, scene: 'limits',
    fig: "Hiệu suất Carnot",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  hot: { text: "Một nguồn nhiệt ở nhiệt độ cao: lò đốt hoặc lò phản ứng. Nó cung cấp nhiệt mà nhiệt độ không đổi.", facts: () => [['Q_H', `${M.ENG.QH} MW`]] },
  cold: { text: "Một nguồn nhiệt ở nhiệt độ thấp: một con sông, một cái hồ, khí quyển. Nó hấp thụ nhiệt thải ra.", facts: () => [['Q_L', `${M.ENG_QL} MW`]] },
  engine: { text: "Động cơ chạy theo chu trình, nên nó không tích trữ năng lượng: trong mỗi chu trình, nhiệt vào = công ra + nhiệt thải.", facts: () => [['η', `${f(100 * M.ENG_ETA, 0)}%`]] },
  flows: { text: "Các dòng năng lượng, vẽ như dòng chảy: cứ 100 đơn vị nhiệt vào, 38 ra dưới dạng công và 62 bị thải.", facts: () => [['Q_H', `${M.ENG.QH} MW`], ['W', `${M.ENG.W} MW`], ['Q_L', `${M.ENG_QL} MW`]] },
  kp: { text: "Một động cơ biến toàn bộ nhiệt từ một nguồn thành công, không thải gì. Phát biểu Kelvin–Planck nói rằng nó không thể tồn tại.", facts: () => [["η được tuyên bố", '100%'], ['status', "vi phạm định luật thứ hai"]] },
  kitchen: { text: "Môi trường xung quanh ấm. Các ống xoắn ở sau tủ lạnh thải nhiệt vào đó.", facts: () => [['Q_H', `${M.FR_QH} W`]] },
  inside: { text: "Ngăn thực phẩm lạnh, nơi nhiệt được lấy đi.", facts: () => [['Q_L', `${M.FR.QL} W`]] },
  fridge: { text: "Máy lạnh: một chu trình được dẫn động bởi công của máy nén, chuyển nhiệt từ lạnh sang nóng.", facts: () => [['COP_R', f(M.COP_R, 1)], ["COP khi là bơm nhiệt", f(M.COP_HP, 1)]] },
  rflows: { text: "Nhiệt lấy đi cộng công vào bằng nhiệt thải ra: Q_H = Q_L + W.", facts: () => [['Q_L', `${M.FR.QL} W`], ['W', `${M.FR.W} W`], ['Q_H', `${M.FR_QH} W`]] },
  clausius: { text: "Một thiết bị chuyển nhiệt từ lạnh sang nóng mà không có công vào. Phát biểu Clausius nói rằng nó không thể tồn tại.", facts: () => [["W vào", '0'], ['status', "vi phạm định luật thứ hai"]] },
  floor: { text: "Ma sát giữa khối và sàn biến động năng của khối thành nội năng, làm cả hai ấm lên chút ít.", facts: s => [["năng lượng đã tiêu tán cho đến lúc này", `${f(M.SLIDE_KE * (1 - (1 - Math.min(M.slideU(s.c) / 0.6, 1)) ** 2), 1)} J`]] },
  block: { text: `Một khối ${M.SLIDE.m} kg được phóng với ${M.SLIDE.V} m/s.`, facts: () => [["KE lúc bắt đầu", `${f(M.SLIDE_KE, 0)} J`]] },
  never: { text: "Quá trình ngược: sàn ấm nguội đi và đẩy khối trở lại. Nó sẽ bảo toàn năng lượng, nhưng không bao giờ xảy ra: ma sát là một tính bất thuận nghịch.", facts: () => [['observed', 'never']] },
  kebars: { text: "Động năng giảm về không; nội năng tăng lên cùng một lượng.", facts: () => [['total', `${f(M.SLIDE_KE, 0)} J, được bảo toàn`]] },
  gas: { text: "Một kilôgam không khí, môi chất làm việc. Nhiệt độ của nó giữ cố định trên các đường đẳng nhiệt và thay đổi trên các đường đoạn nhiệt.", facts: s => { const st = M.carAt(M.legOf(s.c), M.legU(s.c)); return [['T', `${st.T.toFixed(0)} K`], ['v', `${f(st.v, 3)} m³/kg`], ['P', `${f(st.P, 0)} kPa`]]; } },
  cpiston: { text: "Một pit-tông không ma sát, được dịch chuyển đủ chậm để chất khí đi qua các trạng thái cân bằng.", facts: s => [['process', M.LEGS[M.legOf(s.c)].name]] },
  contact: { text: "Xi-lanh đặt trên nguồn nóng cho giãn nở đẳng nhiệt, trên lớp cách nhiệt cho các đoạn đoạn nhiệt, trên nguồn lạnh cho nén đẳng nhiệt.", facts: s => [['now', ["nguồn nóng", 'insulation', "nguồn lạnh", 'insulation'][M.legOf(s.c)]]] },
  cycle: { text: "Hai đường đẳng nhiệt (đỏ ở T_H, xanh ở T_L) và hai đường đoạn nhiệt. Nhiệt chỉ đi qua trên các đường đẳng nhiệt, ở một nhiệt độ duy nhất mỗi lần: đó là điều làm nó thuận nghịch.", facts: () => [['q_H', `${f(M.QH_C, 2)} kJ/kg`], ['q_L', `${f(M.QL_C, 2)} kJ/kg`], ['η', `${f(100 * M.ETA_C, 1)}%`]] },
  cnow: { text: "Trạng thái hiện tại. Diện tích bao bởi vòng kín là công thực của một chu trình.", facts: s => { const st = M.carAt(M.legOf(s.c), M.legU(s.c)); return [['leg', M.LEGS[M.legOf(s.c)].name], ['T', `${st.T.toFixed(0)} K`], ['w_net', `${f(M.W_C, 2)} kJ/kg`]]; } },
  etaCurve: { text: "Hiệu suất Carnot cho nguồn lạnh ở 300 K. Nó tăng dốc lúc đầu, rồi ngày càng chậm dần về phía 1.", facts: () => [["ở 600 K", '50%'], ["ở 1500 K", `${f(100 * M.etaMax(1500), 0)}%`]] },
  example: { text: "Một động cơ giữa 800 K và 300 K: không động cơ nào, dù hoàn hảo đến đâu, có thể biến thành công nhiều hơn phần nhiệt này.", facts: () => [['η_max', `${f(100 * M.etaMax(M.EX_ENG.TH, M.EX_ENG.TL), 1)}%`]] },
  claim: { text: "Một động cơ được tuyên bố nằm trên đường cong: hiệu quả hơn động cơ thuận nghịch giữa cùng các nhiệt độ, nên nó không thể tồn tại.", facts: () => [['claimed', `${f(100 * M.CLAIM_ETA, 0)}%`], ['limit', `${f(100 * M.CLAIM_MAX, 0)}%`]] },
  limNow: { text: "Một nhiệt độ nguồn và mức tốt nhất mà động cơ nào cũng chỉ đạt được với nó, khi thải nhiệt ở 300 K.", facts: s => [['T_H', `${M.limT(s.c).toFixed(0)} K`], ['η_max', `${f(100 * M.etaMax(M.limT(s.c)), 1)}%`]] },
};
