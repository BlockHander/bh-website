// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const [sA, sB, sC] = M.SIGNALS;
const ir = n => M.IR.find(x => x.name.startsWith(n));

export const PAGES = [
  {
    kicker: "Chương 7", title: "Phổ học", sub: "cách các nhà hóa học nhìn thấy một cấu trúc",
    body: `
      <p class="lede">Chưa ai từng nhìn etyl axetat và thấy các nguyên tử của nó. Cấu trúc của nó được biết đến vì nó đáp lại ánh sáng, nam châm và chùm electron theo những cách mà chỉ cấu trúc ấy mới có.</p>
      <p>Hình là phổ NMR proton của nó: ba tín hiệu, mỗi loại hiđro một tín hiệu, với chiều cao theo tỉ lệ 3 : 2 : 3 và các hình dạng cho biết các nhóm lân cận của mỗi nhóm.</p>
      <p>Chương này nói về bốn công cụ chuẩn: <b>khối phổ</b> (khối lượng và các mảnh của phân tử), <b>hồng ngoại</b> (nó có những liên kết nào), và <b>NMR ¹H</b> và <b>¹³C</b> (các hiđro và cacbon của nó được nối với nhau ra sao).</p>`,
    cam: { target: [ST.nmr, -1, 0], az: 0, el: 6, dist: 32 }, lit: 'spectrum', look: {}, scene: 'nmr',
    fig: "Phổ NMR ¹H của etyl axetat",
  },
  {
    kicker: '7.1', title: "Khối phổ", sub: "khối lượng, và các đồng vị",
    body: `
      <p class="lede">Một máy khối phổ đánh bật một electron khỏi mỗi phân tử, tạo ra một cation gốc, là <b>ion phân tử</b> M<sup>+</sup>. Các ion được sắp xếp theo tỉ số khối lượng trên điện tích, <i>m/z</i>; với điện tích 1, đó chính là khối lượng.</p>
      <p>Nhiều ion phân tử bị vỡ ra, và các mảnh cũng được ghi lại. Peak cao nhất là <b>peak cơ sở</b>, được đặt bằng 100. 2,2-Đimetylpropan hoàn toàn không có M<sup>+</sup>: nó vỡ ngay thành cation tert-butyl, <i>m/z</i> 57.</p>
      <p><b>Các đồng vị để lại dấu vân tay.</b> Clo gồm ${M.ISO.Cl[0][1]}% ³⁵Cl và ${M.ISO.Cl[1][1]}% ³⁷Cl, nên một hợp chất có một Cl cho M và M+2 xấp xỉ 3 : 1 (CH<sub>3</sub>Cl: 50 và 52). Brom gồm khoảng một nửa ⁷⁹Br và một nửa ⁸¹Br: M và M+2 gần như 1 : 1 (CH<sub>3</sub>Br: 94 và 96). Cacbon có 1.1% ¹³C, tạo thêm một peak M+1 nhỏ.</p>
      <p>Các thiết bị <b>phân giải cao</b> đo khối lượng đến bốn chữ số thập phân, đủ để phân biệt các công thức có cùng khối lượng số nguyên.</p>`,
    cam: { target: [ST.ms, -0.6, 0], az: 0, el: 6, dist: 30 }, lit: 'clpeaks', look: {}, scene: 'ms',
    fig: "Các ion phân tử của CH₃Cl và CH₃Br",
  },
  {
    kicker: '7.2', title: "Phổ hồng ngoại", sub: "có những liên kết nào",
    body: `
      <p class="lede">Các liên kết dao động, và mỗi liên kết dao động hóa trị với một tần số do độ bền của liên kết và khối lượng của các nguyên tử nó nối quyết định, như một lò xo giữa hai quả nặng. Ánh sáng hồng ngoại có tần số đó bị hấp thụ.</p>
      <p>Phổ IR được vẽ theo <b>số sóng</b>, 1/λ tính bằng cm<sup>−1</sup>, tỉ lệ với tần số. Liên kết càng bền và nguyên tử càng nhẹ thì dao động càng nhanh: số sóng càng cao.</p>
      <ul>
        <li><b>${ir('O–H').name}</b>: ${ir('O–H').lo}–${ir('O–H').hi} cm<sup>−1</sup>, rộng do liên kết hiđro.</li>
        <li><b>${ir('C–H').name}</b>: ${ir('C–H').lo}–${ir('C–H').hi}, trong hầu hết mọi hợp chất hữu cơ.</li>
        <li><b>C=O</b>: một dải mạnh, nhọn từ 1670 đến 1780; một xeton gần ${ir('C=O').at}, một este gần 1735, một anđehit no gần 1730.</li>
        <li><b>C≡C</b>: 2100–2260; <b>N–H</b>: 3300–3500, nhọn hơn O–H.</li>
      </ul>
      <p>Vậy chỉ cần nhìn một lần là trả lời được: có C=O không? có O–H không? Dưới 1500 cm<sup>−1</sup> là một <b>vùng vân tay</b> đông đúc, riêng của mỗi hợp chất nhưng khó đọc từng dải một.</p>`,
    cam: { target: [ST.ir, -0.4, 0], az: 0, el: 6, dist: 32 }, lit: 'band', look: {}, scene: 'ir',
    fig: "Các liên kết dao động hóa trị và dải của chúng",
  },
  {
    kicker: '7.3', title: "NMR ¹H: độ chuyển dịch hóa học", sub: "mỗi loại H xuất hiện ở đâu",
    body: `
      <p class="lede">Trong một từ trường mạnh, mỗi hạt nhân ¹H có thể xếp cùng chiều hoặc ngược chiều từ trường, và sóng vô tuyến có tần số thích hợp lật nó. Các electron quanh mỗi H che chắn nó một chút, nên các H trong môi trường khác nhau hấp thụ ở những tần số hơi khác nhau.</p>
      <p><b>Độ chuyển dịch hóa học</b> δ, tính bằng ppm so với chất chuẩn tetrametylsilan (δ 0), cho biết vị trí. Các nguyên tử có độ âm điện lớn và các liên kết π ở gần hút mật độ electron đi: H bị <b>giảm che chắn</b>, và xuất hiện xa hơn về bên trái (δ cao hơn).</p>
      <p>Etyl axetat có ba loại H:</p>
      <ul>
        <li>${sC.name}: δ ${sC.d}, ${sC.why} (CH<sub>3</sub> ankyl, 0.7–1.3).</li>
        <li>${sA.name}: δ ${sA.d}, ${sA.why} (2.0–2.4).</li>
        <li>${sB.name}: δ ${sB.d}, ${sB.why} (3.3–4.5).</li>
      </ul>
      <p><b>Các H tương đương</b> cho một tín hiệu. <b>Diện tích</b> dưới mỗi tín hiệu tỉ lệ với số H của nó: ở đây là 3 : 2 : 3. Xa hơn nữa: H vinyl 4.5–6.5, thơm 6.5–8.0, anđehit 9.7–10.0, axit cacboxylic 11–12.</p>`,
    cam: { target: [ST.nmr, -1, 0], az: 0, el: 6, dist: 32 }, lit: 'signal', look: {}, scene: 'nmr',
    fig: "Ba loại H, ba tín hiệu",
  },
  {
    kicker: '7.4', title: "NMR ¹H: sự tách vạch", sub: "đếm các H lân cận",
    body: `
      <p class="lede">Mỗi H cũng cảm nhận những nam châm nhỏ của các H trên cacbon bên cạnh, có thể hướng cùng chiều hoặc ngược chiều từ trường. Tín hiệu của nó tách thành các vạch.</p>
      <p><b>Quy tắc n + 1.</b> Một nhóm H có <i>n</i> H lân cận tương đương trên các cacbon kề cho <i>n</i> + 1 vạch, với cường độ theo tam giác Pascal:</p>
      <table class="data"><tr><th>số H lân cận <i>n</i></th><th>0</th><th>1</th><th>2</th><th>3</th></tr><tr><td>số vạch</td><td>1</td><td>1 : 1</td><td>1 : 2 : 1</td><td>1 : 3 : 3 : 1</td></tr><tr><td>tên</td><td>đơn</td><td>đôi</td><td>tam trọng</td><td>tứ trọng</td></tr></table>
      <p>O–CH<sub>2</sub> của etyl axetat có ba H lân cận (CH<sub>3</sub>): một <b>tứ trọng</b>. CH<sub>3</sub> đó có hai H lân cận (CH<sub>2</sub>): một <b>tam trọng</b>. CH<sub>3</sub> của axetyl không có H nào trên cacbon bên cạnh: một <b>đơn</b>. Một tứ trọng cộng với một tam trọng có diện tích 2 : 3 là dấu hiệu đặc trưng của một nhóm etyl.</p>
      <p>Khoảng cách giữa các vạch là <b>hằng số tách vạch</b> <i>J</i>, ở đây là ${M.J} Hz, và hai nhóm tách vạch của nhau có cùng <i>J</i>. Nó như nhau ở mọi cường độ từ trường, nên tính bằng ppm các vạch sát lại gần nhau hơn trên một nam châm mạnh hơn: ${M.J} Hz là ${(M.J / M.MHZ).toFixed(2)} ppm ở ${M.MHZ} MHz.</p>
      <p>Các H trên O hoặc N thường trao đổi nhanh và không tách vạch cũng không bị tách vạch.</p>`,
    cam: { target: [ST.split, -0.6, 0], az: 0, el: 6, dist: 32 }, lit: 'quartet', look: {}, scene: 'split',
    fig: "Một tứ trọng và một tam trọng",
  },
  {
    kicker: '7.5', title: "NMR ¹³C", sub: "một vạch cho mỗi loại cacbon",
    body: `
      <p class="lede">Chỉ 1.1% cacbon là ¹³C, loại có spin hạt nhân như ¹H. Phổ thường được ghi sao cho mỗi loại cacbon cho một vạch duy nhất, không tách vạch.</p>
      <p>Khoảng giá trị rộng hơn, từ 0 đến 220 ppm. Các cacbon sp³ nằm từ 0 đến 90; các cacbon sp² từ 110 đến 220; các cacbon cacbonyl ở xa nhất bên trái, 160 đến 220. Etyl axetat: ${M.C13.map(l => `${l.name} ${l.d}`).join(', ')}.</p>
      <p><b>Đếm số vạch là đếm số loại cacbon.</b> Tính đối xứng làm các cacbon tương đương: benzen cho một vạch, và mạch sáu cacbon của hexan chỉ cho ba.</p>
      <p>Chiều cao vạch không tỉ lệ với số cacbon, như diện tích ¹H; các cacbon không có H, chẳng hạn C=O, thường yếu.</p>`,
    cam: { target: [ST.c13, -1, 0], az: 0, el: 6, dist: 32 }, lit: 'cline', look: {}, scene: 'c13',
    fig: "Phổ ¹³C của etyl axetat",
  },
];

const sig = s => M.SIGNALS[M.nmrAt(M.tOf(s, 'nmr')).i];
export const PLATES = {
  chloromethane: { text: "Clometan. Cl của nó (đỏ) là ³⁵Cl hoặc ³⁷Cl.", facts: () => M.cluster('Cl').map(([m, h]) => [`m/z ${m}`, `${h.toFixed(0)}`]) },
  bromomethane: { text: "Brommetan. Br của nó (đỏ) là ⁷⁹Br hoặc ⁸¹Br, gần như bằng nhau.", facts: () => M.cluster("Br").map(([m, h]) => [`m/z ${m}`, `${h.toFixed(0)}`]) },
  clpeaks: { text: "Các ion phân tử của CH₃Cl: 50 với ³⁵Cl, 52 với ³⁷Cl, xấp xỉ 3 : 1.", facts: () => [["M+2 / M", `${(M.ISO.Cl[1][1] / M.ISO.Cl[0][1]).toFixed(2)}`]] },
  brpeaks: { text: "Các ion phân tử của CH₃Br: 94 và 96, gần bằng nhau.", facts: () => [["M+2 / M", `${(M.ISO.Br[1][1] / M.ISO.Br[0][1]).toFixed(2)}`]] },
  ethanol: { text: "Etanol: O–H của nó dao động hóa trị, hấp thụ gần 3400 cm⁻¹.", facts: () => [['O–H', "3400–3650 cm⁻¹"]] },
  acetone: { text: "Axeton: dao động hóa trị C=O của nó hấp thụ mạnh ở 1715 cm⁻¹; các C–H của nó gần 2900.", facts: () => [['C=O', "1715 cm⁻¹"], ['C–H', "2850–2960 cm⁻¹"]] },
  chart: { text: "Nơi các liên kết thông thường hấp thụ, số sóng giảm dần về bên phải như trên một phổ.", facts: () => M.RANGES.slice(0, 5).map(([n, lo, hi]) => [n, `${lo}–${hi}`]) },
  band: { text: "Dải của liên kết đang dao động hóa trị.", facts: s => { const b = M.IR[M.irAt(M.tOf(s, 'ir')).i]; return [['bond', b.name], ['range', `${b.lo}–${b.hi} cm⁻¹`]]; } },
  ester: { text: "Etyl axetat. Các H của tín hiệu được làm sáng màu đỏ.", facts: s => [['set', sig(s).name], ['H’s', `${sig(s).n}`]] },
  spectrum: { text: "Phổ ¹H đầy đủ: một tam trọng ở 1.26, một đơn ở 2.04, một tứ trọng ở 4.12.", facts: () => M.SIGNALS.map(x => [x.name, `δ ${x.d}, ${x.n}H`]) },
  signal: { text: "Tín hiệu được làm sáng và các H tạo ra nó.", facts: s => [['δ', `${sig(s).d}`], ['shape', M.MULT[sig(s).nb]], ['area', `${sig(s).n}H`]] },
  ethyl: { text: "Nhóm etyl: các H được làm sáng (đỏ) bị các H lân cận (xanh) tách vạch.", facts: () => [['CH₂', "3 H lân cận: tứ trọng"], ['CH₃', "2 H lân cận: tam trọng"]] },
  quartet: { text: "Tín hiệu O–CH₂ phóng to: bốn vạch, 1 : 3 : 3 : 1, cách nhau 7.2 Hz.", facts: () => [['neighbors', '3'], ['lines', '4']] },
  triplet: { text: "Tín hiệu CH₃ phóng to: ba vạch, 1 : 2 : 1.", facts: () => [['neighbors', '2'], ['lines', '3']] },
  carbons: { text: "Bốn cacbon khác nhau của etyl axetat; cacbon được làm sáng màu đỏ.", facts: s => { const l = M.C13[M.c13At(M.tOf(s, 'c13')).i]; return [['carbon', l.name], ['δ', `${l.d}`]]; } },
  lines: { text: "Phổ ¹³C: một vạch cho mỗi loại cacbon.", facts: () => M.C13.map(l => [l.name, `${l.d}`]) },
  cline: { text: "Vạch của cacbon được làm sáng trên phân tử.", facts: s => { const l = M.C13[M.c13At(M.tOf(s, 'c13')).i]; return [['δ', `${l.d}`]]; } },
};
