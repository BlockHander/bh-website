// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const pct = M.pct;
const [HF, HA, HK] = M.HYD;

export const PAGES = [
  {
    kicker: "Chương 9", title: "Anđehit và xeton", sub: "tác nhân nucleophin gặp C=O",
    body: `
      <p class="lede">Nhóm cacbonyl, C=O, là nhóm chức quan trọng nhất trong hóa học hữu cơ. Cacbon của nó nghèo electron và dễ bị tấn công từ phía trên hoặc phía dưới nhóm phẳng này.</p>
      <p>Hình cho thấy bước cơ bản: một tác nhân nucleophin, ở đây là hiđrua, cộng vào cacbon của axeton; các electron π của C=O chuyển sang oxi; sau đó axit gắn một H vào O đó.</p>
      <p>Chương này nói về chính nhóm cacbonyl, sự cộng nucleophin của hiđrua, hợp chất cơ kim và xianua, các phản ứng cộng thuận nghịch của nước và ancol, imin từ amin, và phản ứng Wittig biến C=O thành C=C.</p>`,
    cam: { target: [ST.attack, 0.4, 0], az: 0, el: 8, dist: 26 }, lit: 'nu', look: {}, scene: 'attack',
    fig: "Hiđrua cộng vào axeton",
  },
  {
    kicker: '9.1', title: "Nhóm cacbonyl", sub: "phân cực, phẳng và dễ bị tấn công",
    body: `
      <p class="lede">Một anđehit có C=O ở cuối mạch (RCHO); một xeton có nó nằm giữa hai cacbon (R<sub>2</sub>C=O).</p>
      <p>Cacbon cacbonyl là sp², với ba liên kết σ nằm trong một mặt phẳng ở góc khoảng 120° và một liên kết π ở phía trên và phía dưới. Oxi kéo các electron liên kết về phía mình: δ− trên O, δ+ trên C. Một dạng cộng hưởng với C<sup>+</sup>–O<sup>−</sup> nói lên cùng điều đó.</p>
      <p>Vì vậy cacbon là một <b>tác nhân electrophin</b>, và các tác nhân nucleophin cộng vào nó. Oxi, với hai cặp electron tự do, có tính bazơ yếu: axit proton hóa nó, làm cacbon càng ưa electron hơn.</p>
      <p><b>Anđehit phản ứng nhanh hơn xeton</b>, vì hai lí do. Về không gian, một H nhỏ hơn một nhóm ankyl, nên cacbon dễ tiếp cận hơn. Về điện tử, các nhóm ankyl đẩy mật độ electron và làm dịu δ+; một anđehit có một nhóm, một xeton có hai.</p>`,
    cam: { target: [ST.polar, 0.4, 0], az: 0, el: 8, dist: 20 }, lit: 'acetoneq', look: {}, scene: 'polar',
    fig: "C=O phân cực",
  },
  {
    kicker: '9.2', title: "Cộng nucleophin", sub: "hiđrua, thuốc thử Grignard, xianua",
    body: `
      <p class="lede">Một tác nhân nucleophin tiến đến cacbon cacbonyl từ phía trên hoặc phía dưới mặt phẳng, ở góc khoảng ${M.ANGLE}° so với liên kết C=O, vào obitan π* trống. Khi nó liên kết, các electron π chuyển sang O. Cacbon trở thành sp³: <b>ancolat tứ diện</b>. Sau đó axit proton hóa O.</p>
      <ul>
        <li><b>Hiđrua</b> (NaBH<sub>4</sub> hoặc LiAlH<sub>4</sub>) khử anđehit thành ancol bậc một và xeton thành ancol bậc hai.</li>
        <li><b>Thuốc thử Grignard</b>, RMgBr, thêm một mạch cacbon: fomanđehit cho ancol bậc một, các anđehit khác cho ancol bậc hai, xeton cho ancol bậc ba. Chúng là những bazơ mạnh, nên phải tránh nước và ancol.</li>
        <li><b>Xianua</b> (HCN với một ít bazơ) cho một <b>xianohiđrin</b>, một OH và một CN trên cùng một cacbon.</li>
      </ul>
      <p>Các tác nhân nucleophin có tính bazơ mạnh (H<sup>−</sup>, R<sup>−</sup>) cộng không thuận nghịch. Những tác nhân yếu hơn (nước, ancol, CN<sup>−</sup>) cộng thuận nghịch, và cân bằng nghiêng về phía nào phụ thuộc vào hợp chất cacbonyl.</p>
      <p>Một mặt của C=O phẳng mở như nhau ở phía trên và phía dưới, nên một tâm lập thể mới hình thành dưới dạng hỗn hợp raxemic trừ khi có thứ gì đó bất đối điều khiển nó.</p>`,
    cam: { target: [ST.attack, 0.4, 0], az: 0, el: 8, dist: 26 }, lit: 'hydride', look: {}, scene: 'attack',
    fig: "Cộng, rồi proton hóa",
  },
  {
    kicker: '9.3', title: "Hiđrat và axetal", sub: "nước và ancol cộng thuận nghịch",
    body: `
      <p class="lede">Nước cộng vào C=O cho một <b>hiđrat</b> (một điol geminal, hai OH trên một cacbon), được xúc tác bởi axit hoặc bazơ. Hằng số cân bằng cho biết phản ứng đi đến đâu:</p>
      <div class="eq">${tex(String.raw`K = \frac{[\text{hydrate}]}{[\text{carbonyl}]}`)}</div>
      <p>Fomanđehit, K khoảng ${HF.K.toLocaleString('en-US')}: ${pct(HF.K)}% hiđrat. Anđehit axetic, K khoảng ${HA.K.toFixed(0)}: xấp xỉ một nửa. Axeton, K khoảng ${HK.K}: ${pct(HK.K)}%. Thứ tự này là thứ tự hoạt tính, anđehit trên xeton.</p>
      <p><b>Ancol</b> cộng theo cách tương tự. Một ancol cho một hemiaxetal, thường không bền. Với axit và một ancol thứ hai (hoặc một điol), OH bị proton hóa, rời đi dưới dạng nước, và một OR thứ hai cộng vào: một <b>axetal</b>, hai nhóm OR trên một cacbon.</p>
      <p>Mỗi bước đều thuận nghịch. Loại nước sẽ đẩy phản ứng tạo axetal; thêm nước và axit sẽ đảo ngược nó. Axetal bền với bazơ, hiđrua và thuốc thử Grignard, nên một xeton đã chuyển thành axetal được <b>bảo vệ</b> trong khi phần còn lại của phân tử phản ứng, rồi được giải phóng lại bằng axit trong nước.</p>`,
    cam: { target: [ST.hydrate, 0.2, 0], az: 0, el: 6, dist: 32 }, lit: 'thisk', look: {}, scene: 'hydrate',
    fig: "Bao nhiêu nước cộng vào",
  },
  {
    kicker: '9.4', title: "Imin và enamin", sub: "amin cộng vào, rồi nước rời đi",
    body: `
      <p class="lede">Một amin bậc một, RNH<sub>2</sub>, cộng vào C=O, và sản phẩm cộng (một cacbinolamin) mất nước: một <b>imin</b>, C=NR. Imin trong hình là từ axeton và metylamin.</p>
      <p>Tốc độ phụ thuộc vào pH, và đạt cực đại gần pH ${M.BEST_PH}. Cần axit để proton hóa OH để nó rời đi dưới dạng nước. Nhưng quá nhiều axit biến amin thành ion amoni của nó, vốn không phải là tác nhân nucleophin. Tốc độ tốt nhất là sự dung hòa giữa hai điều (đường cong chỉ là sơ đồ).</p>
      <p>Một amin bậc hai, R<sub>2</sub>NH, không còn H thứ hai trên N để mất, nên bước cuối lấy một H từ cacbon bên cạnh: một <b>enamin</b>, C=C–NR<sub>2</sub>.</p>
      <p>Imin là cách nhiều enzim giữ các hợp chất cacbonyl: liên kết C=N với chuỗi bên của lysin giữ chất nền đúng vị trí.</p>`,
    cam: { target: [ST.imine, -1.2, 0], az: 0, el: 6, dist: 30 }, lit: 'rate', look: {}, scene: 'imine',
    fig: "Sự tạo thành imin và pH",
  },
  {
    kicker: '9.5', title: "Phản ứng Wittig", sub: "C=O trở thành C=C",
    body: `
      <p class="lede">Một <b>ylit photpho</b>, như Ph<sub>3</sub>P=CH<sub>2</sub>, có một cacbon nucleophin cạnh một photpho mang điện dương. Nó cộng vào một anđehit hoặc xeton, và O nằm lại liên kết với P.</p>
      <p>Vòng bốn cạnh được tạo thành (một oxaphotphetan) tách thành một anken và triphenylphotphin oxit, Ph<sub>3</sub>P=O, mà liên kết P=O rất bền của nó thúc đẩy phản ứng.</p>
      <p>C=C hình thành đúng chỗ C=O từng ở. Axeton và Ph<sub>3</sub>P=CH<sub>2</sub> cho 2-metylpropen. Xiclohexanon chỉ cho metylenxiclohexan, trong khi cộng thuốc thử Grignard rồi tách nước sẽ cho hỗn hợp các anken.</p>
      <p>Ylit đến từ triphenylphotphin và một ankyl halogenua (SN2), rồi một bazơ mạnh để tách H cạnh P.</p>`,
    cam: { target: [ST.wittig, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'swap', look: {}, scene: 'wittig',
    fig: "Một phản ứng Wittig",
  },
];

const pol = s => M.POLAR[M.plAt(M.tOf(s, 'polar')).i];
export const PLATES = {
  ...Object.fromEntries(M.POLAR.flatMap(p => [
    [p.key, { text: `${p.name[0].toUpperCase() + p.name.slice(1)}: ${p.kind}.`, facts: () => [["góc C=O", "khoảng 120°, phẳng"]] }],
    [`${p.key}q`, { text: "Độ phân cực của liên kết: δ− trên oxi (đỏ), δ+ trên cacbon (xanh).", facts: s => [['carbonyl', pol(s).name]] }],
    [`${p.key}p`, { text: "Các obitan p của liên kết π, ở phía trên và phía dưới mặt phẳng: nơi tác nhân nucleophin tấn công.", facts: () => [] }],
  ])),
  hydride: { text: "Axeton và hiđrua. H⁻ (đỏ) cộng vào C cacbonyl (xanh); O nhận cặp electron π.", facts: s => [['now', M.ADD.states[Math.round(M.addAt(M.tOf(s, 'attack')).u)]], ['approach', `khoảng ${M.ANGLE}°`]] },
  nu: { text: "Hai mũi tên: cặp electron của tác nhân nucleophin vào C, cặp electron π sang O.", facts: () => [] },
  logk: { text: "Hằng số hiđrat hóa của ba hợp chất cacbonyl, trên thang logarit.", facts: () => M.HYD.map(h => [h.name, `${pct(h.K)}% hiđrat`]) },
  thisk: { text: "Hằng số hiđrat hóa của hợp chất cacbonyl được làm sáng ở trên.", facts: s => { const h = M.HYD[M.hyAt(M.tOf(s, 'hydrate')).i]; return [['carbonyl', h.name], ['K', `${h.K}`]]; } },
  ...Object.fromEntries(M.HYD.map((h, k) => [`h${k}`, { text: `${h.name[0].toUpperCase() + h.name.slice(1)}.`, facts: () => [["hiđrat ở trạng thái cân bằng", `${pct(h.K)}%`]] }])),
  imine: { text: "N-Metylpropan-2-imin: O của axeton được thay bằng N–CH₃ (N màu đỏ).", facts: () => [['bond', 'C=N']] },
  rate: { text: "Tốc độ tạo imin theo pH: sơ đồ, đạt cực đại gần 4.5.", facts: () => [["pH tốt nhất", `${M.BEST_PH}`]] },
  ketone: { text: "Axeton. O của nó (đỏ) rời đi cùng photpho.", facts: () => [] },
  alkene: { text: "2-Metylpropen: CH₂ của ylit (xanh) ở chỗ O của axeton từng ở.", facts: () => [] },
  swap: { text: "Phản ứng Wittig: Ph₃P=CH₂ đổi CH₂ của nó lấy O.", facts: () => [['by-product', 'Ph₃P=O']] },
};
