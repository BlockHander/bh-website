// The chapter, page by page (IB Chemistry Structure 3.1, HL: transition elements): text on the left, and for the figure
// on the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 0) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const P = el => M.P3.find(p => p.el === el), D = el => M.DROW.find(d => d.el === el);
const H2O = M.CR[1], NH3 = M.CR[2];
const sci = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${m.toFixed(n - 1)} \\times 10^{${e}}`; };
const E575 = M.H_PLANCK * M.C_LIGHT / (H2O.nm * 1e-9);

export const PAGES = [
  {
    kicker: "Chương 12", title: "Các nguyên tố chuyển tiếp", sub: "các phân lớp, phức chất và màu sắc",
    body: `
      <p class="lede">Các nguyên tố chuyển tiếp là các kim loại của khối d có nguyên tử hoặc ion với phân lớp d được lấp đầy một phần. Đặc điểm duy nhất đó giải thích vì sao chúng có nhiều số oxi hóa, tạo ion phức, tạo các hợp chất có màu và thường có từ tính.</p>
      <p>Trong hình, một ion đồng(II) gom sáu phân tử nước, mỗi phân tử cho nó một cặp electron. Rồi bốn ion chloride thế chỗ chúng, và rồi một ion bạc giữ hai phân tử ammonia: ba ion phức, ba hình dạng.</p>
      <p>Chương này, cho IB Chemistry ở mức cao (HL), bắt đầu với bằng chứng cho các phân lớp trong năng lượng ion hóa thứ nhất, rồi theo dõi hàng đầu tiên của khối d: cấu hình electron của chúng, số oxi hóa, ion phức, vì sao các phức đó có màu, và vì sao một số bị kéo vào từ trường.</p>
`,
    cam: { target: [ST.cplx, 0.1, 0], az: 24, el: 14, dist: 19 }, lit: 'coordBonds', look: {}, scene: 'cplx',
    fig: "Ba ion phức",
  },
  {
    kicker: "Cấu trúc 3.1 · IB Hóa học HL", title: "Những chỗ giảm của năng lượng ion hóa", sub: "bằng chứng về các phân lớp",
    body: `
      <p class="lede">Qua chu kỳ 3, năng lượng ion hóa thứ nhất tăng, vì điện tích hạt nhân tăng trong khi các electron bị tách ra ở cùng một lớp. Nhưng nó giảm hai lần: từ magnesium đến aluminium, và từ phosphorus đến sulfur.</p>
      <p><b>Mg → Al</b> (${P("Mg").ie} → ${P('Al').ie} kJ mol<sup>−1</sup>, giảm ${M.DIPS.Al}). Các electron ngoài cùng của magnesium là 3s<sup>2</sup>; electron đầu tiên bị tách khỏi aluminium là 3p<sup>1</sup>. Phân lớp 3p có năng lượng cao hơn 3s, và một electron 3p bị các electron 3s chắn một phần, nên dễ tách hơn.</p>
      <p><b>P → S</b> (${P('P').ie} → ${P('S').ie} kJ mol<sup>−1</sup>, giảm ${M.DIPS.S}). Phosphorus có 3p<sup>3</sup>, mỗi orbital 3p có một electron. Electron 3p thứ tư của sulfur phải ghép đôi trong một orbital đã có electron. Lực đẩy giữa các electron ghép đôi làm nó dễ tách hơn.</p>
      <p>Cả hai chỗ trũng sẽ không xảy ra nếu một lớp là một mức năng lượng duy nhất. Chúng là bằng chứng rằng mỗi lớp được chia thành các <b>phân lớp</b> (s, p, d…) và mỗi phân lớp là một tập các orbital chứa hai electron mỗi orbital. Quy luật tương tự xuất hiện ở chu kỳ 2, từ Be đến B và từ N đến O.</p>
`,
    cam: { target: [ST.ie, 0.2, 0], az: 0, el: 6, dist: 28 }, lit: 'dips', look: {}, scene: 'ie',
    fig: "Chu kì 3: tăng lên, với hai chỗ giảm",
  },
  {
    kicker: "Cấu trúc 3.1 · IB Hóa học HL", title: "Hàng đầu tiên của khối d", sub: "điền vào 3d sau 4s",
    body: `
      <p class="lede">Từ scandium (<i>Z</i> = 21) đến zinc (<i>Z</i> = 30), các electron đi vào phân lớp 3d, sau khi 4s đã đầy: [Ar] 3d<sup>1</sup> 4s<sup>2</sup> với Sc đến [Ar] 3d<sup>10</sup> 4s<sup>2</sup> với Zn.</p>
      <p>Hai nguyên tử phá vỡ quy luật. Chromium là ${M.config(D("Cr"))}, không phải 3d<sup>4</sup> 4s<sup>2</sup>, và đồng là ${M.config(D("Cu"))}, không phải 3d<sup>9</sup> 4s<sup>2</sup>. Một phân lớp 3d bán bão hòa hoặc đầy, với năng lượng 3d và 4s gần nhau như vậy, cho cách sắp xếp có năng lượng thấp hơn.</p>
      <p>Khi các nguyên tử này tạo ion, <b>các electron 4s mất trước</b>, vì khi 3d đã có electron, 4s là phân lớp ngoài có năng lượng cao hơn:</p>
      <div class="eq">${tex(String.raw`\text{Fe: [Ar]}\,3d^6\,4s^2 \;\rightarrow\; \text{Fe}^{2+}\text{: [Ar]}\,3d^6 \;\rightarrow\; \text{Fe}^{3+}\text{: [Ar]}\,3d^5`)}</div>
      <p>Vì vậy các ion của hàng đầu tiên chỉ khác nhau ở số electron 3d chúng có, và con số đó, d<sup><i>n</i></sup>, quyết định màu và từ tính của chúng.</p>
`,
    cam: { target: [ST.dblock, -0.4, 0], az: 0, el: 6, dist: 24 }, lit: 'dBoxes', look: {}, scene: 'dblock',
    fig: "Scandium đến kẽm",
  },
  {
    kicker: "Cấu trúc 3.1 · IB Hóa học HL", title: "Điều làm nên một nguyên tố chuyển tiếp", sub: "một phân lớp d chưa đầy",
    body: `
      <p class="lede">Một <b>nguyên tố chuyển tiếp</b> có phân lớp d chưa đầy trong nguyên tử của nó hoặc trong một trong các ion thường gặp của nó.</p>
      <p>Scandium (3d<sup>1</sup>) đủ tiêu chuẩn nhờ nguyên tử của nó, dù ion duy nhất của nó, Sc<sup>3+</sup>, không có electron d. Zinc thì không: nguyên tử của nó là 3d<sup>10</sup> 4s<sup>2</sup> và ion duy nhất của nó, Zn<sup>2+</sup>, là 3d<sup>10</sup>. Các hợp chất của zinc màu trắng, và zinc chỉ có một số oxi hóa.</p>
      <p>Phân lớp d chưa đầy cho các tính chất đặc trưng:</p>
      <ul><li><b>số oxi hóa biến đổi</b> (trang sau);</li>
      <li><b>ion phức</b>, với các phối tử liên kết với ion kim loại;</li>
      <li><b>các hợp chất có màu</b>, từ sự chuyển electron giữa các orbital d đã tách mức;</li>
      <li><b>hoạt tính xúc tác</b>: Fe trong quá trình Haber, V<sub>2</sub>O<sub>5</sub> trong quá trình tiếp xúc, Ni trong hydro hóa, MnO<sub>2</sub> phân hủy H<sub>2</sub>O<sub>2</sub>;</li>
      <li><b>tính chất từ</b>, từ các electron d độc thân.</li></ul>
      <p>Giống các kim loại khác, chúng cũng đặc, cứng và có nhiệt độ nóng chảy cao, với các electron không định chỗ từ cả 4s và 3d.</p>
`,
    cam: { target: [ST.dblock + 1.0, -0.8, 0], az: 0, el: 6, dist: 20 }, lit: 'zinc', look: {}, scene: 'dblock',
    fig: "Kẽm, trường hợp ngoại lệ",
  },
  {
    kicker: "Cấu trúc 3.1 · IB Hóa học HL", title: "Các trạng thái oxi hóa biến đổi", sub: "electron 4s và 3d, có năng lượng gần nhau",
    body: `
      <p class="lede">Các phân lớp 4s và 3d gần nhau về năng lượng, nên một nguyên tố chuyển tiếp có thể mất số electron khác nhau để tạo ion hoặc hợp chất bền: nó có nhiều số oxi hóa.</p>
      <p>Tất cả đều có +2, do mất hai electron 4s (trừ scandium, luôn là +3). Từ scandium đến manganese, số oxi hóa cao nhất bằng tổng số electron 4s và 3d: Sc +3, Ti +4, V +5, Cr +6, Mn +7. Sau manganese, điện tích hạt nhân tăng giữ các electron 3d chặt hơn, và trạng thái cao nhất thường gặp giảm.</p>
      <p>Các số oxi hóa cao thường xuất hiện trong oxide và oxyanion, nơi kim loại liên kết với oxygen: Mn là +7 trong MnO<sub>4</sub><sup>−</sup> và Cr là +6 trong Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup>.</p>
      <p><b>Ví dụ.</b> Trong KMnO<sub>4</sub>: K là +1 và mỗi O là −2, nên</p>
      <div class="eq">${tex(String.raw`+1 + x + 4(-2) = 0 \quad\Rightarrow\quad x = +7`)}</div>
`,
    cam: { target: [ST.ox, 0, 0], az: 0, el: 6, dist: 27 }, lit: 'oxMarker', look: {}, scene: 'ox',
    fig: "Các trạng thái oxi hóa, từ Sc đến Zn",
  },
  {
    kicker: "Cấu trúc 3.1 · IB Hóa học HL", title: "Ion phức", sub: "phối tử và liên kết phối trí",
    body: `
      <p class="lede">Một <b>ion phức</b> là một ion kim loại trung tâm liên kết với các phân tử hoặc ion xung quanh gọi là <b>phối tử</b>. Mỗi phối tử có một cặp electron tự do, nó cho vào một orbital trống của ion kim loại, tạo thành một <b>liên kết phối trí</b> (liên kết cộng hóa trị cho–nhận).</p>
      <p>Phối tử là base Lewis và ion kim loại là acid Lewis. Các phối tử thường gặp: H<sub>2</sub>O, NH<sub>3</sub>, Cl<sup>−</sup>, OH<sup>−</sup>, CN<sup>−</sup>.</p>
      <p><b>Số phối trí</b> là số liên kết phối trí với ion kim loại. Nó quyết định hình dạng: 6 là bát diện, như trong [Cu(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup>; 4 là tứ diện hoặc vuông phẳng, như trong [CuCl<sub>4</sub>]<sup>2−</sup>; 2 là thẳng, như trong [Ag(NH<sub>3</sub>)<sub>2</sub>]<sup>+</sup>.</p>
      <p>Điện tích của một phức bằng điện tích của ion kim loại cộng điện tích của các phối tử. <b>Ví dụ.</b> [Fe(CN)<sub>6</sub>]<sup>3−</sup>:</p>
      <div class="eq">${tex(String.raw`x + 6(-1) = -3 \quad\Rightarrow\quad x = +3`)}</div>
      <p>Vậy nó chứa sắt(III). Trong [CuCl<sub>4</sub>]<sup>2−</sup>, ${M.CPLX[1].charge} = <i>x</i> + 4(−1), nên đồng là +${M.oxOf(M.CPLX[1])}, như trong [Cu(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup>, nơi các phối tử nước trung hòa.</p>
`,
    cam: { target: [ST.cplx, 0.1, 0], az: 24, el: 14, dist: 19 }, lit: 'metalIon', look: {}, scene: 'cplx',
    fig: "Phối tử vào, phối tử ra",
  },
  {
    kicker: "Cấu trúc 3.1 · IB Hóa học HL", title: "Sự tách các orbital d", sub: "các phối tử tạo ra hai mức năng lượng",
    body: `
      <p class="lede">Trong một ion tự do, năm orbital d có cùng năng lượng. Trong một phức, các cặp electron của phối tử đẩy các electron d, và chúng đẩy một số orbital mạnh hơn các orbital khác, nên các orbital d <b>tách</b> thành hai mức.</p>
      <p>Trong một phức bát diện, hai orbital hướng thẳng vào các phối tử và tăng năng lượng; ba orbital hướng vào giữa chúng và giảm. Khoảng cách giữa các mức là năng lượng tách mức, Δ<sub>o</sub>.</p>
      <p>Nếu mức thấp có một electron và mức cao còn chỗ, một electron có thể được kích thích bằng cách hấp thụ một photon có năng lượng khớp với khoảng cách đó: <i>E</i> = <i>hc</i>/λ. Hình cho thấy Cr<sup>3+</sup> (d<sup>3</sup>).</p>
      <p><b>Ví dụ.</b> [Cr(H<sub>2</sub>O)<sub>6</sub>]<sup>3+</sup> hấp thụ mạnh nhất ở khoảng ${f(H2O.nm)} nm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E &= \frac{(6.63\times10^{-34})(3.00\times10^{8})}{${f(H2O.nm)}\times10^{-9}} = ${sci(E575)}\ \text{J} \\ \Delta_o &= ${sci(E575)} \times 6.02\times10^{23} = ${f(M.kJ(H2O.nm))}\ \text{kJ mol}^{-1}\end{aligned}`)}</div>
      <p>Một ion không có electron d (Sc<sup>3+</sup>, d<sup>0</sup>) hoặc có phân lớp d đầy (Zn<sup>2+</sup>, Cu<sup>+</sup>, d<sup>10</sup>) không thể thực hiện sự chuyển này, nên các hợp chất của nó không màu hoặc màu trắng.</p>
`,
    cam: { target: [ST.split - 3.2, 0, 0], az: 0, el: 6, dist: 18 }, lit: 'gap', look: {}, scene: 'split',
    fig: "Năm orbital trở thành hai mức",
  },
  {
    kicker: "Cấu trúc 3.1 · IB Hóa học HL", title: "Màu sắc của các phức chất", sub: "cái gì bị hấp thụ, và cái gì được nhìn thấy",
    body: `
      <p class="lede">Một phức hấp thụ ánh sáng có bước sóng mà năng lượng khớp với Δ<sub>o</sub>. Màu chúng ta thấy là ánh sáng còn lại: <b>màu bù</b> của màu bị hấp thụ, đối diện với nó trên vòng màu.</p>
      <p>[Cr(H<sub>2</sub>O)<sub>6</sub>]<sup>3+</sup> hấp thụ gần ${f(H2O.nm)} nm, trong vùng vàng, nên dung dịch của nó trông màu tím. [Cr(NH<sub>3</sub>)<sub>6</sub>]<sup>3+</sup> hấp thụ gần ${f(NH3.nm)} nm, trong vùng xanh lam, nên nó trông màu vàng cam. [Cu(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup> hấp thụ trong vùng cam và đỏ, đó là lý do các dung dịch đồng(II) có màu xanh lam.</p>
      <p>Các cặp trên vòng màu: đỏ và lục, cam và xanh lam, vàng và tím. Sự tách mức lớn hơn nghĩa là photon có năng lượng cao hơn, bước sóng bị hấp thụ ngắn hơn, và màu nhìn thấy lệch xa hơn về phía đỏ–cam–vàng.</p>
      <p>Chỉ ánh sáng trong vùng nhìn thấy, khoảng 400 đến 700 nm, quyết định màu. Khi sự tách mức lớn đến mức sự hấp thụ chuyển vào vùng tử ngoại, như với [Cr(CN)<sub>6</sub>]<sup>3−</sup> ở khoảng ${f(M.CR[3].nm)} nm, chỉ rìa vùng tím bị hấp thụ và hợp chất trông màu vàng nhạt.</p>
`,
    cam: { target: [ST.split + 2.5, -0.5, 0], az: 0, el: 6, dist: 18 }, lit: 'wheel', look: {}, scene: 'split',
    fig: "Hấp thụ và nhìn thấy",
  },
  {
    kicker: "Cấu trúc 3.1 · IB Hóa học HL", title: "Dãy quang hóa", sub: "điều quyết định độ lớn của sự tách",
    body: `
      <p class="lede">Năng lượng tách mức, và do đó màu, phụ thuộc vào ba thứ: kim loại, số oxi hóa của nó và các phối tử.</p>
      <ul><li><b>Kim loại:</b> các điện tích hạt nhân và kích thước orbital d khác nhau cho sự tách mức khác nhau.</li>
      <li><b>Số oxi hóa:</b> điện tích cao hơn kéo các phối tử lại gần hơn, nên chúng đẩy các electron d mạnh hơn và sự tách mức lớn hơn. Các phức Fe<sup>3+</sup> tách mức nhiều hơn các phức Fe<sup>2+</sup> với cùng phối tử.</li>
      <li><b>Các phối tử:</b> các phối tử có mật độ điện tích cao hơn, hoặc tương tác mạnh hơn với các orbital d, làm chúng tách mức nhiều hơn.</li></ul>
      <p><b>Dãy hóa quang phổ</b> xếp hạng các phối tử từ trường yếu (Δ nhỏ) đến trường mạnh (Δ lớn):</p>
      <div class="eq">${tex(String.raw`\text{I}^- < \text{Br}^- < \text{S}^{2-} < \text{Cl}^- < \text{F}^- < \text{OH}^- < \text{H}_2\text{O} < \text{SCN}^- < \text{NH}_3 < \text{CN}^- < \text{CO}`)}</div>
      <p>Hình cho Cr<sup>3+</sup> sáu phối tử của từng loại lần lượt, dọc theo dãy: F<sup>−</sup>, H<sub>2</sub>O, NH<sub>3</sub>, CN<sup>−</sup>. Δ<sub>o</sub> tăng từ ${f(M.kJ(M.CR[0].nm))} đến ${f(M.kJ(M.CR[3].nm))} kJ mol<sup>−1</sup>, và bước sóng bị hấp thụ ngắn dần từ khoảng ${f(M.CR[0].nm)} nm đến ${f(M.CR[3].nm)} nm.</p>
      <p>Đổi phối tử làm thay đổi màu: thêm ammonia vào [Cu(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup> màu xanh lam cho [Cu(NH<sub>3</sub>)<sub>4</sub>(H<sub>2</sub>O)<sub>2</sub>]<sup>2+</sup> màu xanh lam–tím đậm, vì NH<sub>3</sub> làm các orbital d tách mức nhiều hơn H<sub>2</sub>O.</p>
`,
    cam: { target: [ST.split - 1.3, -0.1, 0], az: 0, el: 6, dist: 29 }, lit: 'levels', look: {}, scene: 'split',
    fig: "Từng phối tử một",
  },
  {
    kicker: "Cấu trúc 3.1 · IB Hóa học HL", title: "Từ học", sub: "electron độc thân",
    body: `
      <p class="lede">Mỗi electron hoạt động như một nam châm nhỏ. Trong một cặp, hai spin ngược nhau và triệt tiêu. Một nguyên tử hoặc ion có các electron <b>độc thân</b> có một mômen từ tổng.</p>
      <p>Một chất <b>thuận từ</b> có electron độc thân và bị hút vào từ trường; càng nhiều electron độc thân, lực hút càng mạnh. Một chất <b>nghịch từ</b> có mọi electron đều ghép đôi và bị đẩy nhẹ ra khỏi từ trường.</p>
      <p>Để đếm các electron d độc thân, điền năm orbital d từng electron một trước, rồi mới ghép đôi (quy tắc Hund, cho các phức spin cao ở đây). Mn<sup>2+</sup> (d<sup>5</sup>) có 5 electron độc thân, nhiều nhất có thể; Fe<sup>2+</sup> (d<sup>6</sup>) có 4; Cu<sup>2+</sup> (d<sup>9</sup>) có 1. Sc<sup>3+</sup> (d<sup>0</sup>) và Zn<sup>2+</sup> (d<sup>10</sup>) không có electron nào và là nghịch từ.</p>
      <p>Sắt, cobalt và nickel là <b>sắt từ</b>: các electron độc thân của các nguyên tử lân cận xếp thẳng hàng cùng nhau trong các vùng gọi là đômen, nên các kim loại này có thể bị từ hóa vĩnh viễn. Sắt từ thuộc về chất rắn; thuận từ thuộc về các nguyên tử hoặc ion riêng lẻ.</p>
`,
    cam: { target: [ST.magnet - 0.2, 0.4, 0], az: 0, el: 6, dist: 25 }, lit: 'sample', look: {}, scene: 'magnet',
    fig: "Bị hút vào bởi các electron độc thân",
  },
];

const tn = (s, k) => M.tOf(s, k);
export const PLATES = {
  ieGraph: { text: "Năng lượng ion hóa thứ nhất của các nguyên tố chu kỳ 3, từ sổ tay dữ liệu.", facts: () => M.P3.map(p => [p.el, `${p.ie} kJ/mol`]) },
  dips: { text: "Hai chỗ giảm: một electron 3p có năng lượng cao hơn 3s (Mg → Al); một electron 3p ghép đôi bị bạn cặp của nó đẩy (P → S).", facts: () => [["Mg → Al", `−${M.DIPS.Al} kJ/mol`], ["P → S", `−${M.DIPS.S} kJ/mol`]] },
  ieMarker: { text: "Nguyên tố mà dấu đánh dấu đang nằm ở đó.", facts: s => { const p = M.P3[M.ieNow(tn(s, 'ie'))]; return [['element', p.el], ["IE thứ nhất", `${p.ie} kJ/mol`], ["electron lớp ngoài", `3s${p.s > 1 ? '²' : '¹'}${p.p ? ` 3p${'¹²³⁴⁵⁶'[p.p - 1]}` : ''}`]]; } },
  ieBoxes: { text: "Các orbital 3s và 3p của nguyên tố hiện tại. Electron màu đỏ là electron mà sự ion hóa thứ nhất của nó tách đi.", facts: () => [['3s', "một orbital"], ['3p', "ba orbital, điền từng electron một trước"]] },
  tiles: { text: "Hàng đầu tiên của khối d, từ scandium đến zinc.", facts: () => [['Z', "21 đến 30"]] },
  dMarker: { text: "Nguyên tố mà dấu đánh dấu đang nằm ở đó.", facts: s => { const d = M.DROW[M.dNow(tn(s, 'dblock'))]; return [['element', `${d.el}, Z = ${d.Z}`], ['configuration', M.config(d)]]; } },
  dBoxes: { text: "Các orbital 4s và 3d của nguyên tử. Ở chromium và đồng, một electron 4s (màu đỏ) đã chuyển vào 3d.", facts: s => { const d = M.DROW[M.dNow(tn(s, 'dblock'))]; return [['4s', String(d.s)], ['3d', String(d.d)]]; } },
  zinc: { text: "Zinc: 3d¹⁰ trong nguyên tử và trong Zn²⁺. Không có phân lớp d chưa đầy, nên nó không phải nguyên tố chuyển tiếp.", facts: () => [['Zn²⁺', "[Ar] 3d¹⁰"], ['compounds', 'white']] },
  oxStates: { text: "Các số oxi hóa dương thường gặp của mỗi nguyên tố.", facts: () => M.DROW.map(d => [d.el, M.OX[d.el].map(o => `+${o}`).join(', ')]) },
  oxMax: { text: "Trạng thái cao nhất thường gặp: tăng một ở mỗi bước đến +7 của manganese, dùng hết cả bảy electron 4s và 3d, rồi giảm xuống.", facts: () => [["Mn", "+7 trong MnO₄⁻"]] },
  oxMarker: { text: "Nguyên tố hiện tại, các trạng thái của nó màu đỏ.", facts: s => { const d = M.DROW[M.dNow(tn(s, 'ox'))]; return [['element', d.el], ['states', M.OX[d.el].map(o => `+${o}`).join(', ')]]; } },
  metalIon: { text: "Ion kim loại trung tâm. Nó nhận các cặp electron vào các orbital trống: một acid Lewis.", facts: s => { const C = M.CPLX[M.cxNow(tn(s, 'cplx'))]; return [['ion', `${C.metal}, +${M.oxOf(C)}`]]; } },
  coordBonds: { text: "Các liên kết phối trí (cho–nhận): cả hai electron của mỗi liên kết đến từ cặp electron tự do của phối tử.", facts: s => { const C = M.CPLX[M.cxNow(tn(s, 'cplx'))]; return [["số liên kết hiện tại", String(C.n)]]; } },
  lig_oct: { text: "Sáu phối tử nước, bát diện: [Cu(H₂O)₆]²⁺.", facts: () => [["số phối trí", '6'], ['charge', "2+ (nước trung hòa)"]] },
  lig_tet: { text: "Bốn phối tử chloride, tứ diện: [CuCl₄]²⁻.", facts: () => [["số phối trí", '4'], ['charge', '+2 + 4(−1) = 2−']] },
  lig_lin: { text: "Hai phối tử ammonia, thẳng: [Ag(NH₃)₂]⁺.", facts: () => [["số phối trí", '2'], ['charge', '1+']] },
  freeIon: { text: "Trong một ion tự do, năm orbital d có cùng năng lượng.", facts: () => [] },
  levels: { text: "Trong một phức bát diện: ba orbital thấp hơn (t₂g) và hai orbital cao hơn (e_g).", facts: s => { const R = M.CR[M.spNow(tn(s, 'split'))]; return [['complex', R.html.replace(/<[^>]+>/g, '')], ['ligand', R.lig]]; } },
  gap: { text: "Năng lượng tách mức Δo, do phối tử quyết định.", facts: s => { const R = M.CR[M.spNow(tn(s, 'split'))]; return [["Δo", `${M.kJ(R.nm).toFixed(0)} kJ/mol`], ['wavenumber', `${R.wn} cm⁻¹`]]; } },
  dElectrons: { text: "Cr³⁺ có ba electron d, mỗi orbital t₂g một electron. Hấp thụ một photon đẩy một electron lên e_g.", facts: () => [['Cr³⁺', "[Ar] 3d³"]] },
  photon: { text: "Ánh sáng bị hấp thụ: các photon có năng lượng bằng Δo.", facts: s => { const R = M.CR[M.spNow(tn(s, 'split'))]; return [['wavelength', `≈ ${R.nm.toFixed(0)} nm`], ['band', M.WHEEL[M.band(R.nm)].hue]]; } },
  wheel: { text: "Vòng màu: màu nhìn thấy đối diện với màu bị hấp thụ.", facts: () => M.WHEEL.map(b => [b.hue, `${b.lo}–${b.hi} nm`]) },
  solution: { text: "Dung dịch hiện ra màu bù của ánh sáng bị hấp thụ.", facts: s => { const R = M.CR[M.spNow(tn(s, 'split'))]; return [['absorbed', M.WHEEL[M.band(R.nm)].hue], ['seen', M.WHEEL[M.opposite(M.band(R.nm))].hue]]; } },
  magnetPoles: { text: "Một nam châm mạnh. Một mẫu thuận từ bị kéo về phía từ trường giữa hai cực của nó.", facts: () => [] },
  sample: { text: "Một mẫu hợp chất của ion, treo trên một sợi chỉ: càng nhiều electron độc thân, lực kéo càng mạnh.", facts: s => { const I = M.IONS[M.mgNow(tn(s, 'magnet'))]; return [['ion', I.ion], ['unpaired', String(M.unpaired(I.d))]]; } },
  magBoxes: { text: "Năm orbital 3d của ion, được điền từng electron một trước khi ghép đôi.", facts: s => { const I = M.IONS[M.mgNow(tn(s, 'magnet'))]; return [["các electron d", String(I.d)], ['unpaired', String(M.unpaired(I.d))]]; } },
};
