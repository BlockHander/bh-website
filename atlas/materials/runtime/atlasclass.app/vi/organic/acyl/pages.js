// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const L = M.LADDER;
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "Chương 10", title: "Axit cacboxylic và dẫn xuất", sub: "cộng, rồi tách",
    body: `
      <p class="lede">Axit clorua, anhiđrit, este và amit đều có một nhóm C=O gắn với một nhóm có thể rời đi. Điều đó thay đổi cách một tác nhân nucleophin hoạt động: nó cộng vào, rồi C=O được tái tạo và đẩy nhóm đó ra.</p>
      <p>Hình cho thấy điều này: metoxit cộng vào axetyl clorua, chất trung gian tứ diện hình thành, rồi clorua rời đi. Sản phẩm là một este, metyl axetat.</p>
      <p>Chương này nói về chính các axit, thứ tự hoạt tính, cơ chế cộng–tách, cách tạo este, và các amit và nitrin ở nấc thấp nhất của thang hoạt tính.</p>`,
    cam: { target: [ST.tetra, -0.8, 0], az: 0, el: 8, dist: 34 }, lit: 'arrows', look: {}, scene: 'tetra',
    fig: "Metoxit thay thế clorua",
  },
  {
    kicker: '10.1', title: "Axit cacboxylic", sub: "một nhóm OH gắn trên C=O",
    body: `
      <p class="lede">Một axit cacboxylic, RCO<sub>2</sub>H, có tính axit mạnh hơn nhiều so với một ancol: pKa của axit axetic là ${M.ACID.pKa}, còn của etanol khoảng ${M.ACID.ethanolPKa}.</p>
      <p>Nguyên nhân nằm ở anion. Trong cacboxylat, RCO<sub>2</sub><sup>−</sup>, điện tích âm được hai nguyên tử oxi chia đều nhờ cộng hưởng; còn trong ancolat thì nó nằm trên một nguyên tử.</p>
      <p>Ở pH 7, hơn 99% axit axetic bị ion hóa (${(100 * M.ionized(7)).toFixed(1)}%), vì thế các axit trong tế bào được gọi bằng tên anion của chúng: axetat, piruvat, lactat.</p>
      <p>Các axit cacboxylic ghép đôi với nhau qua <b>hai liên kết hiđro</b>, mỗi liên kết nối O–H với C=O của phân tử kia. Đó là lý do axit axetic sôi ở ${M.ACID.bp} °C, cao hơn nhiều so với những gì khối lượng mol của nó gợi ý.</p>`,
    cam: { target: [ST.dimer, -0.4, 0], az: 0, el: 6, dist: 24 }, lit: 'hbonds', look: {}, scene: 'dimer',
    fig: "Đime của axit axetic",
  },
  {
    kicker: '10.2', title: "Các dẫn xuất và thứ tự của chúng", sub: "nhóm rời đi càng tốt, phản ứng càng nhanh",
    body: `
      <p class="lede">Mỗi dẫn xuất có dạng RC(=O)–Y. Y<sup>−</sup> là bazơ càng yếu thì càng dễ rời đi, và pKa của axit liên hợp của nó càng thấp.</p>
      <ul>
        ${L.map(l => `<li><b>${cap(l.cls)}</b> (${l.name}): rời đi dưới dạng ${l.lg}; ${l.acid} có pKa ${l.pKa}.</li>`).join('\n        ')}
      </ul>
      <p>Vì vậy axit clorua phản ứng nhanh nhất còn amit chậm nhất. Một dẫn xuất hoạt động mạnh hơn có thể chuyển thẳng thành một dẫn xuất hoạt động yếu hơn, nhưng không có chiều ngược lại: axit clorua với một ancol cho este, với amoniac cho amit.</p>`,
    cam: { target: [ST.ladder, -0.6, 0], az: 0, el: 6, dist: 40 }, lit: 'thisone', look: {}, scene: 'ladder',
    fig: "Thang hoạt tính",
  },
  {
    kicker: '10.3', title: "Cộng, rồi tách", sub: "thế nucleophin vào nhóm axyl",
    body: `
      <p class="lede">Một tác nhân nucleophin cộng vào cacbon cacbonyl, giống như với xeton: cặp electron π chuyển sang O, và cacbon trở thành một <b>chất trung gian tứ diện</b>.</p>
      <p>Xeton dừng ở đó. Ở đây cacbon mang một nhóm có thể rời đi, nên O<sup>−</sup> đẩy cặp electron của nó trở lại, C=O được tái tạo, và Y<sup>−</sup> rời đi: Nu thay thế Y.</p>
      <div class="eq">${tex(String.raw`\text{RCOY} + \text{Nu}^- \to \text{RCONu} + \text{Y}^-`)}</div>
      <p>Hai bước, hai ngọn đồi, chất trung gian nằm giữa. Các dạng thường gặp:</p>
      <ul>
        <li><b>Thủy phân:</b> nước cho axit; este cần axit hoặc bazơ, amit cần đun nóng lâu.</li>
        <li><b>Xà phòng hóa:</b> NaOH biến este thành cacboxylat và ancol, không thuận nghịch, vì axit bị deproton hóa ngay.</li>
        <li><b>Khử:</b> LiAlH<sub>4</sub> biến este thành ancol bậc một và amit thành amin.</li>
      </ul>`,
    cam: { target: [ST.tetra, -0.8, 0], az: 0, el: 8, dist: 34 }, lit: 'profile', look: {}, scene: 'tetra',
    fig: "Hai bước, một chất trung gian",
  },
  {
    kicker: '10.4', title: "Este hóa Fischer", sub: "axit, ancol và một cân bằng",
    body: `
      <p class="lede">Một axit cacboxylic và một ancol, đun nóng với xúc tác axit, cho một este và nước. Chất xúc tác proton hóa C=O để tác nhân nucleophin yếu có thể cộng vào.</p>
      <p>Mọi bước đều thuận nghịch, và hằng số cân bằng gần bằng ${M.FISCHER.K}. Với một đương lượng mỗi chất, chỉ khoảng ${(100 * M.esterYield(1)).toFixed(0)}% axit chuyển thành este:</p>
      <div class="eq">${tex(String.raw`K = \frac{[\text{ester}][\text{H}_2\text{O}]}{[\text{acid}][\text{alcohol}]}`)}</div>
      <p>Để thu được nhiều hơn, hãy dùng nguyên lí Le Chatelier: cho ancol dư nhiều, hoặc loại nước ngay khi nó tạo thành. Với 10 đương lượng ancol, khoảng ${(100 * M.esterYield(10)).toFixed(0)}% là este. Đồ thị giả định K = ${M.FISCHER.K} chính xác.</p>
      <p>Este tạo nên mùi thơm của trái cây. Phản ứng ngược lại, thủy phân có xúc tác axit, có cùng cơ chế nhưng chạy theo chiều ngược với thật nhiều nước.</p>`,
    cam: { target: [ST.fischer, -0.6, 0], az: 0, el: 6, dist: 32 }, lit: 'yield', look: {}, scene: 'fischer',
    fig: "Càng nhiều ancol, càng nhiều este",
  },
  {
    kicker: '10.5', title: "Amit và nitrin", sub: "kém hoạt động nhất",
    body: `
      <p class="lede">Trong một amit, cặp electron tự do của N được dùng chung với C=O. Một dạng cộng hưởng đặt liên kết đôi giữa C và N và điện tích âm trên O.</p>
      <p>Có ba hệ quả. Liên kết C–N có một phần tính chất của liên kết đôi, nên nhóm này phẳng và không quay tự do. N không có tính bazơ, vì cặp electron của nó đã bận. Và cacbon cacbonyl là cacbon kém ưa electron nhất trong mọi dẫn xuất.</p>
      <p>Sự bền vững đó là lý do protein được giữ với nhau bằng các liên kết amit (liên kết peptit): chúng tồn tại hàng năm trong nước mà không cần enzim.</p>
      <p><b>Nitrin</b>, R–C≡N, có cùng mức oxi hóa với một axit. Thủy phân bằng axit hoặc bazơ cho axit cacboxylic (qua amit), và LiAlH<sub>4</sub> khử chúng thành amin bậc một.</p>`,
    cam: { target: [ST.amide, -0.4, 0], az: 0, el: 6, dist: 22 }, lit: 'share', look: {}, scene: 'amide',
    fig: "Cặp electron dùng chung của axetamit",
  },
];

export const PLATES = {
  acyl: { text: "Axetyl clorua và metoxit. O của metoxit (đỏ) cộng vào; Cl (xanh) rời đi.", facts: s => [['now', M.AE.states[Math.round(M.aeAt(M.tOf(s, 'tetra')).u)]]] },
  arrows: { text: "Trước hết cặp electron của tác nhân nucleophin đi vào C và cặp electron π chuyển sang O; sau đó cặp electron của O trở xuống và cặp electron của liên kết C–Cl đi ra.", facts: () => [] },
  profile: { text: "Năng lượng tự do dọc theo phản ứng (sơ đồ): hai ngọn đồi, chất trung gian tứ diện nằm giữa.", facts: () => [['steps', '2']] },
  dimer: { text: "Hai phân tử axit axetic ghép mặt đối mặt.", facts: () => [["nhiệt độ sôi", `${M.ACID.bp} °C`]] },
  hbonds: { text: "Hai liên kết hiđro (đỏ), mỗi liên kết nối O–H với C=O của phân tử kia.", facts: () => [["pKa của axit axetic", `${M.ACID.pKa}`]] },
  ...Object.fromEntries(L.map(l => [l.key === 'acetylchloride' ? 'chloride' : l.key, { text: `${cap(l.name)}, ${/^[aeiou]/.test(l.cls) ? 'an' : 'a'} ${l.cls}. Nhóm rời đi của nó màu xanh.`, facts: () => [["rời đi dưới dạng", l.lg], [`${l.acid} pKa`, `${l.pKa}`]] }])),
  pka: { text: "pKa của axit liên hợp của mỗi nhóm rời đi. Thấp hơn nghĩa là bazơ yếu hơn và nhóm rời đi tốt hơn.", facts: () => L.map(l => [l.acid, `${l.pKa}`]) },
  thisone: { text: "Dẫn xuất được làm sáng ở bên trái.", facts: s => { const { i, j, u } = M.ldAt(M.tOf(s, 'ladder')), l = L[u < 0.5 ? i : j]; return [['derivative', l.name], ['pKa', `${l.pKa}`]]; } },
  ester: { text: "Etyl axetat, este của axit axetic và etanol.", facts: () => [] },
  yield: { text: `Phần axit chuyển thành este ở trạng thái cân bằng, K = ${M.FISCHER.K}, theo số đương lượng ancol.`, facts: s => { const n = M.nAt(M.tOf(s, 'fischer')); return [['alcohol', `${n.toFixed(1)} equivalents`], ['ester', `${(100 * M.esterYield(n)).toFixed(0)}%`]]; } },
  amide: { text: "Axetamit: phẳng, với liên kết C–N một phần là liên kết đôi.", facts: () => [] },
  share: { text: "Cặp electron tự do của N (xanh) dịch về phía O (đỏ), cùng nhịp với cộng hưởng.", facts: () => [['C–N', "một phần là liên kết đôi"]] },
};
