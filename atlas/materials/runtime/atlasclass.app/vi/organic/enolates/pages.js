// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const [CY, AC] = M.ENOL;
// by position in M.PKA (0 2,4-pentanedione, 1 ethyl acetoacetate, 2 diethyl malonate, 3 acetaldehyde, 4 acetone,
// 5 ethyl acetate), not by name: the names are translated on the localized pages
const pk = i => M.PKA[i].pKa;
const B = M.BASES;

export const PAGES = [
  {
    kicker: "Chương 11", title: "Enol và enolat", sub: "cacbon cạnh C=O",
    body: `
      <p class="lede">Cho đến giờ cacbon cacbonyl là mục tiêu. Chương này nói về cacbon bên cạnh nó, <b>cacbon α</b>: một H ở đó có tính axit yếu, và tách nó ra biến cacbon α thành một tác nhân nucleophin.</p>
      <p>Hình cho thấy kết quả nổi tiếng nhất, phản ứng aldol: một anđehit axetic, ở dạng enolat của nó, cộng vào một anđehit axetic khác. Hai phân tử nhỏ trở thành một phân tử lớn hơn, với một liên kết C–C mới.</p>
      <p>Chương này nói về enol, tính axit của các hiđro α, sự ankyl hóa, phản ứng aldol, và phản ứng ngưng tụ Claisen cùng các hợp chất 1,3-đicacbonyl mà nó tạo ra.</p>`,
    cam: { target: [ST.aldol, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'aldol', look: {}, scene: 'aldol',
    fig: "Hai anđehit trở thành một",
  },
  {
    kicker: '11.1', title: "Hỗ biến keto–enol", sub: "một H di chuyển, C=O trở thành C=C",
    body: `
      <p class="lede">Một hợp chất cacbonyl có hiđro α ở trạng thái cân bằng với <b>enol</b> của nó: H đã chuyển sang oxi, và C=O đã trở thành C=C có một OH gắn vào.</p>
      <p>Hai dạng này là các <b>dạng hỗ biến</b>, đồng phân cấu tạo chuyển hóa qua lại nhanh. Chúng không phải là các dạng cộng hưởng: một nguyên tử thực sự di chuyển. Axit hoặc bazơ xúc tác cho sự thay đổi này.</p>
      <p>Với các xeton đơn giản, dạng keto thắng áp đảo: xiclohexanon chỉ có khoảng ${CY.pct}% là enol. Một hợp chất 1,3-đicacbonyl thì khác: pentan-2,4-đion có ${AC.pct}% là enol, vì C=C liên hợp với C=O còn lại và hiđro của OH tạo liên kết hiđro với nó.</p>
      <p>Ngay cả một lượng vết enol cũng quan trọng, vì C=C của enol giàu electron: nó phản ứng với các tác nhân electrophin ở cacbon α. Sự halogen hóa α có xúc tác axit (Br<sub>2</sub> trong axit axetic) diễn ra theo cách này.</p>`,
    cam: { target: [ST.taut, 0.2, 0], az: 0, el: 6, dist: 26 }, lit: 'shift', look: {}, scene: 'taut',
    fig: "Axeton và enol của nó",
  },
  {
    kicker: '11.2', title: "Tính axit của các hiđro α", sub: "ion enolat",
    body: `
      <p class="lede">Tách một hiđro α cho một <b>enolat</b>. Điện tích âm của nó được cacbon α và oxi chia sẻ nhờ cộng hưởng, đó là lí do liên kết C–H đó có tính axit.</p>
      <p>Các hiđro α của anđehit axetic có pKa khoảng ${pk(3)}, của axeton ${pk(4)}, của một este khoảng ${pk(5)}. Một H nằm giữa hai nhóm C=O có tính axit mạnh hơn nhiều: pentan-2,4-đion ${pk(0)}, etyl axetoaxetat ${pk(1)}, đietyl malonat ${pk(2)}. Ở đó điện tích trải trên hai oxi.</p>
      <p>Nên dùng bazơ nào? Hiđroxit (nước, pKa ${B.water}) hoặc etoxit (etanol, ${B.ethanol}) chỉ tạo ra một ít enolat của một xeton đơn giản. Liti điisopropylamit, <b>LDA</b>, mà axit của nó có pKa ${B.diisopropylamine}, tách nó hoàn toàn:</p>
      <div class="eq">${tex(String.raw`K = 10^{\,\text{p}K_a(\text{base's acid}) - \text{p}K_a(\text{C–H})}`)}</div>`,
    cam: { target: [ST.acid, -1.4, 0], az: 0, el: 6, dist: 44 }, lit: 'thisone', look: {}, scene: 'acid',
    fig: "α-H có tính axit đến đâu?",
  },
  {
    kicker: '11.3', title: "Ankyl hóa một enolat", sub: "một liên kết C–C mới qua SN2",
    body: `
      <p class="lede">Một enolat có hai đầu nucleophin, C và O. Với một ankyl halogenua, nó hầu như luôn liên kết qua cacbon, trong phản ứng SN2.</p>
      <p>Công thức thường dùng: LDA trong THF để tạo enolat hoàn toàn, rồi một metyl hoặc ankyl halogenua bậc một. Các halogenua bậc hai và bậc ba không được, như trong mọi phản ứng SN2: enolat là một bazơ mạnh và sẽ tách thay vì thế.</p>
      <p>Với một xeton không đối xứng, LDA tách H nhanh nhất ở phía ít nhóm thế hơn, ít bị cản trở hơn.</p>
      <p>Trong môi trường bazơ, halogen cộng vào cacbon α hết lần này đến lần khác, vì mỗi halogen làm H tiếp theo có tính axit mạnh hơn. Một metyl xeton với halogen dư và NaOH đi đến cùng: <b>phản ứng haloform</b> cho một cacboxylat và CHX<sub>3</sub>.</p>`,
    cam: { target: [ST.acid - 5.6, 0.6, 0], az: 0, el: 6, dist: 18 }, lit: 'ends', look: {}, scene: 'acid',
    fig: "Hai đầu của enolat",
  },
  {
    kicker: '11.4', title: "Phản ứng aldol", sub: "một enolat cộng vào một cacbonyl",
    body: `
      <p class="lede">Với một ít bazơ, một phần anđehit trở thành enolat của nó, và enolat cộng vào C=O của một phân tử vẫn còn là anđehit. Sản phẩm có một OH trên cacbon β: một β-hiđroxi anđehit, hay <b>aldol</b>.</p>
      <p>Anđehit axetic cho 3-hiđroxibutanal. Liên kết mới nối cacbon α của một phân tử với cacbon cacbonyl của phân tử kia.</p>
      <p>Phản ứng cộng là thuận nghịch. Với hầu hết anđehit, aldol được ưu tiên; với hầu hết xeton, xeton ban đầu được ưu tiên, vì C=O của xeton chen chúc hơn.</p>
      <p>Đun nóng, với axit hoặc bazơ, loại nước để cho một hợp chất cacbonyl không no α,β, ở đây là but-2-enal. C=C của nó liên hợp với C=O, nên sự tách nước kéo phản ứng đi tiếp ngay cả với một aldol không thuận lợi. Aldol cộng với tách nước là một <b>ngưng tụ aldol</b>.</p>`,
    cam: { target: [ST.aldol, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'aldol', look: {}, scene: 'aldol',
    fig: "Aldol, rồi nước rời đi",
  },
  {
    kicker: '11.5', title: "Ngưng tụ Claisen", sub: "và các hợp chất 1,3-đicacbonyl",
    body: `
      <p class="lede">Phiên bản este của aldol: một enolat este cộng vào C=O của một este thứ hai, và chất trung gian tứ diện đẩy ra ancolat. Hai etyl axetat với natri etoxit cho <b>etyl axetoaxetat</b>, một β-keto este.</p>
      <p>CH<sub>2</sub> của sản phẩm nằm giữa hai nhóm C=O (pKa ${pk(1)}), nên etoxit (etanol, ${B.ethanol}) tách H đó gần như hoàn toàn. Bước cuối đó kéo toàn bộ cân bằng đi tiếp; xử lí bằng axit trả lại sản phẩm trung hòa.</p>
      <p>CH<sub>2</sub> có tính axit đó làm cho các hợp chất 1,3-đicacbonyl trở nên hữu ích. Trong <b>tổng hợp este axetoaxetic</b>, etoxit tạo enolat, một ankyl halogenua cộng vào C, rồi thủy phân và đun nóng làm mất CO<sub>2</sub>: kết quả là một metyl xeton. <b>Tổng hợp este malonic</b> làm tương tự từ đietyl malonat và cho một axit cacboxylic.</p>`,
    cam: { target: [ST.claisen, 0, 0], az: 0, el: 6, dist: 24 }, lit: 'spread', look: {}, scene: 'claisen',
    fig: "Etyl axetoaxetat",
  },
];

export const PLATES = {
  acetone: { text: "Axeton chuyển thành enol của nó và ngược lại.", facts: s => [['now', M.TA.states[M.taAt(M.tOf(s, 'taut')) < 0.5 ? 0 : 1]]] },
  shift: { text: "H (đỏ) di chuyển từ cacbon α (xanh) sang oxi.", facts: () => M.ENOL.map(e => [e.name, `${e.pct}% enol`]) },
  enolate: { text: "Enolat của axeton, CH₂=C(O⁻)CH₃.", facts: () => [["pKa của α-H axeton", `${pk(4)}`]] },
  ends: { text: "Điện tích của nó, được cacbon α (đỏ) và oxi (xanh) chia sẻ.", facts: () => [["ankyl hóa ở", 'carbon']] },
  pkas: { text: "pKa của hiđro α có tính axit mạnh nhất trong sáu hợp chất.", facts: () => M.PKA.map(p => [p.name, `${p.pKa}`]) },
  thisone: { text: "Hợp chất được nêu tên ở trên.", facts: s => { const { i, j, u } = M.pkAt(M.tOf(s, 'acid')), p = M.PKA[u < 0.5 ? i : j]; return [['compound', p.name], ['pKa', `${p.pKa}`]]; } },
  bases: { text: "pKa của axit liên hợp của mỗi bazơ. Một bazơ chỉ tách hoàn toàn một H khỏi hợp chất nằm dưới đường của nó.", facts: () => [['ethanol', `${B.ethanol}`], ['diisopropylamine', `${B.diisopropylamine}`]] },
  donor: { text: "Anđehit axetic là tác nhân nucleophin: cacbon α của nó (đỏ).", facts: () => [["pKa của α-H", `${pk(3)}`]] },
  acceptor: { text: "Anđehit axetic là tác nhân electrophin: cacbon cacbonyl của nó (xanh).", facts: () => [] },
  aldol: { text: "3-Hiđroxibutanal: liên kết C–C mới nối đỏ với xanh.", facts: () => [['type', "β-hiđroxi anđehit"]] },
  enal: { text: "But-2-enal, sau khi aldol mất nước.", facts: () => [['type', "anđehit không no α,β"]] },
  ketoester: { text: "Etyl axetoaxetat, tạo ra bằng ngưng tụ Claisen. Hai H có tính axit của nó màu đỏ.", facts: () => [['pKa', `${pk(1)}`]] },
  spread: { text: "Điện tích của enolat, được cacbon α (đỏ) và cả hai oxi (xanh) chia sẻ.", facts: () => [] },
};
