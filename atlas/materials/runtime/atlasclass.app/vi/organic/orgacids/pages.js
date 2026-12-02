// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const P = M.PKA, N = M.NAME;
const m = x => (x < 0 ? '−' : '') + Math.abs(x);
const ratio = (a, b) => { const x = 10 ** (P[a] - P[b]), e = 10 ** (Math.floor(Math.log10(x)) - 1); return (Math.round(x / e) * e).toLocaleString('en-US'); };   // two significant figures

export const PAGES = [
  {
    kicker: "Chương 2", title: "Acid và base", sub: "proton đi đâu, và vì sao",
    body: `
      <p class="lede">Hầu hết các phản ứng hữu cơ bắt đầu bằng một proton di chuyển hoặc một cặp electron vươn tới một nguyên tử. Hóa học axit–bazơ là trường hợp đơn giản nhất của cả hai, và là nơi để học cách dự đoán phản ứng đi theo chiều nào.</p>
      <p>Hình cho thấy axit axetic trao proton cho hiđroxit. Hai mũi tên cong nói lên tất cả: cặp electron tự do của bazơ nhận H, và các electron của liên kết O–H ở lại trên oxi của axit dưới dạng một điện tích âm.</p>
      <p>Chương này nói về axit và bazơ Brønsted với các mũi tên cong, thang p<i>K</i><sub>a</sub> và cách đọc một cân bằng từ nó, bốn yếu tố làm một axit mạnh (nguyên tử, cộng hưởng, cảm ứng và obitan), và axit và bazơ Lewis.</p>`,
    cam: { target: [ST.transfer - 3.5, 0, 0], az: 0, el: 8, dist: 30 }, lit: 'arrows', look: {}, scene: 'transfer',
    fig: "Một proton được trao từ axit sang bazơ",
  },
  {
    kicker: '2.1', title: "Axit Brønsted và các mũi tên cong", sub: "chất cho, chất nhận, và cặp electron di chuyển",
    body: `
      <p class="lede">Một axit Brønsted nhường một proton, H<sup>+</sup>; một bazơ Brønsted nhận một proton, bằng một cặp electron tự do.</p>
      <div class="eq">${tex(String.raw`\mathrm{CH_3COOH + OH^- \rightleftharpoons CH_3COO^- + H_2O}`)}</div>
      <p>Axit trở thành <b>bazơ liên hợp</b> của nó (axetat), và bazơ trở thành <b>axit liên hợp</b> của nó (nước). Mọi sự chuyển proton được vẽ bằng hai mũi tên cong:</p>
      <ol>
        <li>từ một cặp electron tự do trên bazơ đến H bị lấy đi;</li>
        <li>từ liên kết H–A đến A, giữ lại cả hai electron.</li>
      </ol>
      <p>Đuôi của mũi tên luôn nằm ở các electron, một cặp electron tự do hoặc một liên kết, không bao giờ ở một nguyên tử hay một proton. Đầu mũi tên chỉ nơi cặp electron đi đến. Hãy đếm lại điện tích sau đó: oxi giữ lại cặp electron giờ có ba cặp electron tự do và một liên kết, điện tích hình thức −1.</p>
      <p>Các phân tử hữu cơ là axit và bazơ ở nhiều vị trí. Một oxi cacbonyl, liên kết π của anken, thậm chí một C–H cạnh nhóm cacbonyl cũng có thể nhận hoặc nhường một proton trong điều kiện thích hợp. Các mũi tên hoạt động theo cùng một cách mỗi lần.</p>`,
    cam: { target: [ST.transfer - 3.5, 0, 0], az: 0, el: 8, dist: 27 }, lit: 'base', look: {}, scene: 'transfer',
    fig: "Axit axetic và hiđroxit",
  },
  {
    kicker: '2.2', title: "pKa và chiều của cân bằng", sub: "đi xuống về phía axit yếu hơn",
    body: `
      <p class="lede">Axit càng mạnh thì càng nhường proton nhiều và p<i>K</i><sub>a</sub> càng thấp:</p>
      <div class="eq">${tex(String.raw`K_a = \frac{[\mathrm{H_3O^+}][\mathrm{A^-}]}{[\mathrm{HA}]}, \qquad \mathrm{p}K_a = -\log K_a`)}</div>
      <p>Một đơn vị p<i>K</i><sub>a</sub> là một hệ số mười. Axit axetic (${P.acetic}) mạnh hơn etanol (${P.ethanol}) khoảng 10<sup>${Math.round(P.ethanol - P.acetic)}</sup> lần; thang trong hình chạy từ HCl (${m(P.HCl)}) đến metan (khoảng ${P.CH4}).</p>
      <p>Mọi phản ứng axit–bazơ đều có một axit ở mỗi vế. Cân bằng nghiêng về phía có <b>axit yếu hơn</b> (p<i>K</i><sub>a</sub> cao hơn), và</p>
      <div class="eq">${tex(String.raw`K_{eq} = 10^{\,\mathrm{p}K_a(\text{right}) - \mathrm{p}K_a(\text{left})}`)}</div>
      <p>Với axit axetic và hiđroxit: ${tex.inline(String.raw`K = 10^{${P.water} - ${P.acetic}} = 10^{${M.logK('acetic', 'water').toFixed(2)}}`)}, về cơ bản là hoàn toàn. Ion amiđua (NH<sub>2</sub><sup>−</sup>, từ NH<sub>3</sub>, ${P.NH3}) có thể nhận proton của etin (${P.ethyne}); hiđroxit thì không, vì nước (${P.water}) là axit mạnh hơn etin.</p>
      <p>Cùng quy tắc đó cho biết bazơ mạnh hơn nằm ở phía có axit mạnh hơn: bazơ liên hợp của một axit yếu là một bazơ mạnh.</p>`,
    cam: { target: [ST.scale + 1.5, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'pair', look: {}, scene: 'scale',
    fig: "Thang pKa",
  },
  {
    kicker: '2.3', title: "Nguyên tử mang điện tích", sub: "độ âm điện theo chu kì, kích thước theo nhóm",
    body: `
      <p class="lede">Để đánh giá một axit, hãy nhìn bazơ liên hợp của nó: A<sup>−</sup> càng bền thì HA càng mạnh. Điều đầu tiên cần xem là nguyên tử mang điện tích âm.</p>
      <p><b>Dọc theo một chu kì</b>, độ âm điện quyết định. Một nguyên tử có độ âm điện lớn hơn giữ điện tích âm tốt hơn:</p>
      <table class="data"><tr><th></th>${M.ROW.map(r => `<th>${N[r.k]}</th>`).join('')}</tr><tr><td>p<i>K</i><sub>a</sub></td>${M.ROW.map(r => `<td>${m(P[r.k])}</td>`).join('')}</tr><tr><td>độ âm điện của nguyên tử</td>${M.ROW.map(r => `<td>${r.EN}</td>`).join('')}</tr></table>
      <p><b>Xuống dọc một nhóm</b>, kích thước quyết định, và nó thắng độ âm điện. Một ion lớn hơn trải điện tích trên thể tích lớn hơn:</p>
      <table class="data"><tr><th></th>${M.GROUP.map(r => `<th>${N[r.k]}</th>`).join('')}</tr><tr><td>p<i>K</i><sub>a</sub></td>${M.GROUP.map(r => `<td>${m(P[r.k])}</td>`).join('')}</tr><tr><td>bán kính của A<sup>−</sup> (pm)</td>${M.GROUP.map(r => `<td>${r.r}</td>`).join('')}</tr></table>
      <p>Flo là nguyên tử có độ âm điện lớn nhất, nhưng HF (${P.HF}) lại là axit yếu nhất trong các hiđro halogenua: F<sup>−</sup> nhỏ và điện tích của nó tập trung. Điều tương tự đúng với O và S: các thiol (RSH, p<i>K</i><sub>a</sub> gần 10) là axit mạnh hơn các ancol.</p>
      <p>Quy tắc nhớ cho bốn yếu tố, theo thứ tự quan trọng: nguyên tử (<b>A</b>tom), cộng hưởng (<b>R</b>esonance), cảm ứng (<b>I</b>nduction), obitan (<b>O</b>rbital): ARIO.</p>`,
    cam: { target: [ST.ario + 0.3, 1.6, 0], az: 0, el: 4, dist: 36 }, lit: 'this', look: {}, scene: 'ario',
    fig: "pKa dọc chu kì 2 và xuống dọc nhóm 17",
  },
  {
    kicker: '2.4', title: "Cộng hưởng", sub: "điện tích được chia sẻ thì bớt dồn nén",
    body: `
      <p class="lede">Etanol, phenol và axit axetic đều mất một proton từ một O–H. Các giá trị p<i>K</i><sub>a</sub> của chúng là ${P.ethanol}, ${P.phenol} và ${P.acetic}: chênh nhau hơn ${Math.floor(P.ethanol - P.acetic)} lũy thừa của mười, chỉ vì cộng hưởng.</p>
      <ul>
        <li><b>Etoxit</b>, CH<sub>3</sub>CH<sub>2</sub>O<sup>−</sup>: không có hệ π cạnh oxi. Điện tích ở lại trên một nguyên tử.</li>
        <li><b>Phenoxit</b>, C<sub>6</sub>H<sub>5</sub>O<sup>−</sup>: cặp electron tự do của oxi đẩy vào vòng. Cộng hưởng đặt điện tích lên oxi và lên hai cacbon ortho và cacbon para.</li>
        <li><b>Axetat</b>: điện tích được hai oxi chia đều (1.3). Oxi giữ điện tích âm tốt hơn cacbon, nên sự chia sẻ này có giá trị hơn của phenoxit.</li>
      </ul>
      <p>Càng nhiều nguyên tử chia sẻ điện tích, và chúng càng có độ âm điện lớn, thì bazơ càng bền và axit càng mạnh. Axit axetic mạnh hơn phenol khoảng ${ratio('phenol', 'acetic')} lần, và phenol mạnh hơn etanol khoảng ${ratio('ethanol', 'phenol')} lần.</p>
      <p>Cộng hưởng là lí do axit cacboxylic là các axit của hóa học hữu cơ, và là lí do một C–H cạnh nhóm cacbonyl (p<i>K</i><sub>a</sub> khoảng ${P.acetone} trong axeton) có tính axit: bazơ liên hợp của nó đặt điện tích lên oxi (chương 11).</p>`,
    cam: { target: [ST.reso, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'q2', look: {}, scene: 'reso',
    fig: "Etoxit, phenoxit và axetat",
  },
  {
    kicker: '2.5', title: "Cảm ứng và obitan", sub: "hút qua các liên kết; đặc tính s",
    body: `
      <p class="lede">Một nguyên tử có độ âm điện lớn ở gần hút mật độ electron qua các liên kết σ về phía mình. Sự hút đó, <b>hiệu ứng cảm ứng</b>, trải điện tích âm của bazơ liên hợp ra xa hơn một chút.</p>
      <table class="data"><tr><th>axit</th><th>p<i>K</i><sub>a</sub></th></tr>${M.INDUCT.map(I => `<tr><td>${N[I.k]}</td><td>${P[I.k]}</td></tr>`).join('')}</table>
      <p>Mỗi nguyên tử clo làm axit mạnh hơn: axit tricloaxetic mạnh hơn axit axetic khoảng ${ratio('acetic', 'cl3acetic')} lần. Hiệu ứng cảm ứng giảm nhanh theo khoảng cách; một nguyên tử clo cách ba hoặc bốn cacbon hầu như không đáng kể.</p>
      <p><b>Obitan.</b> Khi điện tích nằm trên cacbon, điều quan trọng là obitan chứa cặp electron tự do. Một obitan sp có 50% s, được giữ gần hạt nhân hơn sp² (33%) hoặc sp³ (25%):</p>
      <table class="data"><tr><th>axit</th><th>obitan của anion</th><th>p<i>K</i><sub>a</sub></th></tr>${M.ORBITAL.map(o => `<tr><td>${N[o.k]}</td><td>${o.hyb} (${o.s}% s)</td><td>khoảng ${P[o.k]}</td></tr>`).join('')}</table>
      <p>Đó là lí do H của một ankin đầu mạch có thể bị ion amiđua, NH<sub>2</sub><sup>−</sup>, tách ra, còn của một anken thì không (chương 6).</p>`,
    cam: { target: [ST.induct, -0.4, 0], az: 0, el: 6, dist: 30 }, lit: 'pull', look: {}, scene: 'induct',
    fig: "Các nguyên tử clo hút electron trên axit axetic",
  },
  {
    kicker: '2.6', title: "Axit và bazơ Lewis", sub: "cặp electron, hoàn toàn không có proton",
    body: `
      <p class="lede">Một <b>bazơ Lewis</b> cho một cặp electron; một <b>axit Lewis</b> nhận một cặp. Mọi bazơ Brønsted đều là bazơ Lewis, và H<sup>+</sup> chỉ là một axit Lewis trong nhiều axit Lewis.</p>
      <p>Bo triflorua, BF<sub>3</sub>, chỉ có sáu electron hóa trị trên bo và một obitan p trống. Cặp electron tự do của amoniac lấp đầy nó, tạo thành liên kết B–N: bo chuyển từ phẳng tam giác sang tứ diện, với điện tích hình thức B −1 và N +1.</p>
      <p>Những axit Lewis xuất hiện nhiều lần:</p>
      <ul>
        <li>BF<sub>3</sub>, AlCl<sub>3</sub> và FeBr<sub>3</sub>, hoạt hóa halogen và axyl clorua cho phản ứng thế vào vòng thơm (chương 8);</li>
        <li>các ion kim loại như Mg<sup>2+</sup> trong thuốc thử Grignard và Li<sup>+</sup>, phối trí với các oxi cacbonyl;</li>
        <li><b>cacbocation</b>, cacbon có ba liên kết và một obitan p trống (chương 5 và 6).</li>
      </ul>
      <p>Theo ngôn ngữ của cơ chế, bazơ Lewis là <b>tác nhân nucleophin</b> (“ưa hạt nhân”, giàu electron) và axit Lewis là <b>tác nhân electrophin</b> (nghèo electron). Hầu như mọi phản ứng phân cực trong cuốn sách này là một tác nhân nucleophin tấn công một tác nhân electrophin, được vẽ bằng một mũi tên cong từ cặp electron của tác nhân nucleophin đến tác nhân electrophin.</p>`,
    cam: { target: [ST.lewis, 0.4, 0], az: 0, el: 8, dist: 20 }, lit: 'lp', look: {}, scene: 'lewis',
    fig: "BF₃ nhận cặp electron tự do của amoniac",
  },
];

export const PLATES = {
  acid: { text: "Axit axetic, CH₃COOH. Hiđro của O–H là hiđro có tính axit: bazơ liên hợp, axetat, chia điện tích cho hai oxi.", facts: () => [['pKa', `${P.acetic}`]] },
  base: { text: "Hiđroxit, HO⁻: một cặp electron tự do trên một oxi mang điện tích âm, vươn tới proton.", facts: () => [["axit liên hợp của nó", `nước, pKa ${P.water}`]] },
  charge: { text: "Điện tích âm, trên hiđroxit trước khi chuyển và trên oxi của axetat sau đó.", facts: s => [['on', M.xferU(M.tOf(s, 'transfer')).hop > 0.5 ? "O của axetat" : "O của hiđroxit"]] },
  arrows: { text: "Mũi tên 1: từ cặp electron tự do của hiđroxit đến H. Mũi tên 2: từ liên kết O–H đến oxi của axit, giữ lại cặp electron.", facts: () => [['arrows', '2'], ["liên kết được hình thành", "O–H trong nước"], ["liên kết bị phá vỡ", "O–H trong axit"]] },
  ladder: { text: "Các axit theo pKa. Thấp hơn là mạnh hơn. Các bazơ liên hợp thì ngược lại: bazơ của một axit ở cao trên thang là bazơ mạnh.", facts: () => M.LADDER.map(k => [N[k], m(P[k])]) },
  pair: { text: "Axit ở mỗi vế của phương trình. Mũi tên chỉ từ axit mạnh hơn đến axit yếu hơn: chiều đi của cân bằng.", facts: s => { const p = M.pairNow(M.tOf(s, 'scale')); return [["axit bên trái", `${N[p.left]}, ${m(P[p.left])}`], ["axit bên phải", `${N[p.right]}, ${m(P[p.right])}`], ["log K", m(+M.logK(p.left, p.right).toFixed(2))]]; } },
  bars: { text: "pKa của các hiđrua đơn giản dọc chu kì 2 (C, N, O, F) và xuống dọc nhóm 17 (F, Cl, Br, I).", facts: () => M.ARIO.map(a => [N[a.k], m(P[a.k])]) },
  this: { text: "Axit được làm sáng, và bazơ liên hợp của nó vẽ theo kích thước. Xuống dọc nhóm 17 anion lớn dần, điện tích của nó trải ra, và axit mạnh lên.", facts: s => { const a = M.arioNow(M.tOf(s, 'ario')); return [['acid', N[a.k]], ["bazơ liên hợp", a.base], ['pKa', m(P[a.k])]]; } },
  ethoxide: { text: "Etoxit: điện tích trên một oxi, không có chỗ để đi.", facts: () => [["pKa của etanol", `${P.ethanol}`]] },
  phenoxide: { text: "Phenoxit: điện tích trải từ oxi sang các cacbon ortho và para của vòng.", facts: () => [["pKa của phenol", `${P.phenol}`]] },
  acetate: { text: "Axetat: điện tích được hai oxi chia đều.", facts: () => [["pKa của axit axetic", `${P.acetic}`]] },
  q0: { text: "Điện tích của etoxit, hoàn toàn trên oxi.", facts: () => [["nguyên tử chia sẻ nó", '1']] },
  q1: { text: "Điện tích của phenoxit: oxi và ba cacbon của vòng (ortho, ortho, para) trong các cấu trúc cộng hưởng.", facts: () => [["nguyên tử chia sẻ nó", '4']] },
  q2: { text: "Điện tích của axetat: một nửa trên mỗi oxi.", facts: () => [["nguyên tử chia sẻ nó", "2, cả hai O"]] },
  chloro: { text: "Axit axetic với 0 đến 3 nguyên tử clo trên cacbon cạnh nhóm cacboxyl.", facts: s => { const I = M.indNow(M.tOf(s, 'induct')); return [['acid', N[I.k]], ['pKa', `${P[I.k]}`]]; } },
  pull: { text: "Mỗi liên kết C–Cl phân cực về phía clo. Sự hút truyền dọc theo các liên kết σ và kéo mật độ electron khỏi cacboxylat, làm điện tích của nó ổn định hơn.", facts: s => [['chlorines', `${M.indNow(M.tOf(s, 'induct')).n}`]] },
  pka: { text: "pKa với 0, 1, 2 và 3 nguyên tử clo.", facts: () => M.INDUCT.map(I => [N[I.k], `${P[I.k]}`]) },
  adduct: { text: "Bo triflorua và amoniac, trước và sau khi liên kết B–N hình thành. Bo chuyển từ phẳng sang tứ diện.", facts: () => [["B trước", "6 electron hóa trị, sp²"], ["B sau", "sp³, điện tích hình thức −1"], ["N sau", "bốn liên kết, điện tích hình thức +1"]] },
  lp: { text: "Cặp electron tự do của nitơ, các electron của bazơ Lewis. Mũi tên cong đưa nó vào obitan p trống của bo.", facts: () => [['donor', "N (bazơ Lewis, tác nhân nucleophin)"], ['acceptor', "B (axit Lewis, tác nhân electrophin)"]] },
};
