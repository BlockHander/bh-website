// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';
const sup = n => String(n).replace(/[-−0-9]/g, ch => '⁻⁻⁰¹²³⁴⁵⁶⁷⁸⁹'['-−0123456789'.indexOf(ch)]), sciU = (x, n) => { const [m, e] = x.toExponential(n).split('e'); return `${m} × 10${sup(+e)}`; };   // plain-text 4.0 × 10²

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
// a number in scientific notation, as HTML (3.2 × 10⁻⁴) and inside tex
const sci = (x, n = 1) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const st = (x, n = 1) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n)}\\times10^{${e}}`; };
const H3O = "H<sub>3</sub>O<sup>+</sup>", OH = "OH<sup>−</sup>", HA = "CH<sub>3</sub>COOH", AC = "CH<sub>3</sub>COO<sup>−</sup>";
const tH3O = String.raw`\mathrm{H_3O^+}`, tOH = String.raw`\mathrm{OH^-}`, tHA = String.raw`\mathrm{CH_3COOH}`, tA = String.raw`\mathrm{CH_3COO^-}`;
const PKA = f(M.PKA), Ka = sci(M.KA);
const T = M.TITR, x1 = M.EX1.H;

export const PAGES = [
  {
    kicker: "Chương 8", title: "Acid và base", sub: "proton cho và nhận",
    body: `
      <p class="lede">Acid nhường một proton, tức ion H<sup>+</sup>. Base nhận proton đó. Mọi phản ứng trong chương này đều là một bước chuyển proton như vậy.</p>
      <p>Trong hình, dung dịch sodium hydroxide được nhỏ từ burette vào acetic acid. Mỗi ion OH<sup>−</sup> lấy một proton từ một phân tử ${HA}, và đồ thị ghi lại pH khi base được thêm vào: lúc đầu tăng chậm, rồi tăng vọt khi acid đã hết, sau đó lại tăng chậm.</p>
      <p>Chương bắt đầu với nước, chất tự chuyển proton cho nhau, và thang pH. Sau đó là acid mạnh và acid yếu, cấu trúc quyết định độ mạnh của acid như thế nào, chuẩn độ, và dung dịch đệm: hỗn hợp giữ pH ổn định khi thêm acid hoặc base. Chương kết thúc với việc pH ảnh hưởng thế nào đến độ tan.</p>`,
    cam: { target: [ST.titr + 0.6, 0.6, 0], az: 6, el: 6, dist: 38 }, lit: 'curve', look: {}, scene: 'titr',
    fig: "Phép chuẩn độ đang diễn ra",
  },
  {
    kicker: '8.1', title: "Nước, pH và pOH", sub: "nước nhường proton cho chính nó",
    body: `
      <p class="lede">Trong nước tinh khiết, thỉnh thoảng một phân tử chuyển một proton cho phân tử khác:</p>
      <div class="eq">${tex(String.raw`2\,\mathrm{H_2O}(l) \rightleftharpoons ${tH3O}(aq) + ${tOH}(aq)`)}</div>
      <p>Hằng số cân bằng là <b>tích số ion của nước</b>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}K_w &= [${tH3O}][${tOH}] \\ &= 1.0\times10^{-14}\ \text{at 25 °C}\end{aligned}`)}</div>
      <p>Trong nước tinh khiết, các ion xuất hiện thành từng cặp, nên [${H3O}] = [${OH}] = 1.0 × 10<sup>−7</sup> M. Dung dịch <b>trung tính</b> khi hai nồng độ bằng nhau, có <b>tính acid</b> khi [${H3O}] lớn hơn, có <b>tính base</b> khi [${OH}] lớn hơn. Mọi dung dịch nước đều chứa cả hai ion, và tích của chúng luôn bằng <i>K</i><sub>w</sub>.</p>
      <p>Những nồng độ nhỏ như vậy được biểu diễn bằng logarit: <b>pH</b> = −log[${H3O}], <b>pOH</b> = −log[${OH}]. Lấy −log của <i>K</i><sub>w</sub> cho pH + pOH = 14.00 ở 25 °C: các thanh đỏ và xanh trong hình luôn cộng lại bằng 14. Một đơn vị pH ứng với hệ số 10 của [${H3O}].</p>
      <p><b>Ví dụ.</b> [${H3O}] = ${sci(x1)} M: pH = ${f(M.p(x1))}, pOH = ${f(14 - M.p(x1))}, [${OH}] = <i>K</i><sub>w</sub>/[${H3O}] = ${sci(M.KW / x1)} M. Số chữ số thập phân của pH bằng số chữ số có nghĩa của nồng độ.</p>
      <table class="data">
        <tr><th>nhiệt độ</th>${M.KW_T.map(([c]) => `<td>${c} °C</td>`).join('')}</tr>
        <tr><th><i>K</i><sub>w</sub></th>${M.KW_T.map(([, k]) => `<td>${sci(k, k < 1e-14 ? 2 : k > 2e-14 ? 2 : 1)}</td>`).join('')}</tr>
        <tr><th>pH của nước tinh khiết</th>${M.KW_T.map(([, k]) => `<td>${f(M.neutralPH(k))}</td>`).join('')}</tr>
      </table>
      <p>Sự ion hóa hấp thụ nhiệt, nên <i>K</i><sub>w</sub> tăng theo nhiệt độ. Nước ở 50 °C có pH ${f(M.neutralPH(M.KW_T[2][1]))} và vẫn trung tính, vì [${H3O}] vẫn bằng [${OH}]. pH 7 chỉ là trung tính ở 25 °C.</p>`,
    cam: { target: [ST.water, 0.5, 0], az: 6, el: 8, dist: 27 }, lit: 'pair', look: {}, scene: 'water',
    fig: "Sự tự ion hóa và thang pH",
  },
  {
    kicker: '8.2', title: "Axit và bazơ mạnh", sub: "ion hóa hoàn toàn",
    body: `
      <p class="lede">Một <b>acid mạnh</b> ion hóa hoàn toàn trong nước. Không còn phân tử acid nào, chỉ còn các ion:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\mathrm{HCl}(aq) + \mathrm{H_2O}(l) \\ &\rightarrow ${tH3O}(aq) + \mathrm{Cl^-}(aq)\end{aligned}`)}</div>
      <p>Vì vậy [${H3O}] đúng bằng nồng độ của acid. Bình bên trái là HCl ${M.ION.c.toFixed(2)} M: cả ${M.ION.n} đơn vị công thức đã thành ${H3O} và Cl<sup>−</sup>, và pH của nó là −log ${M.ION.c.toFixed(2)} = ${f(M.STRONG_PH)}.</p>
      <p>Các acid mạnh cần biết: HCl, HBr, HI, HNO<sub>3</sub>, HClO<sub>4</sub> và H<sub>2</sub>SO<sub>4</sub> (proton thứ nhất). Các base mạnh: hydroxide của nhóm 1 (LiOH, NaOH, KOH …) và của Ca, Sr, Ba. Chúng phân li hoàn toàn, và mỗi Ba(OH)<sub>2</sub> cho hai OH<sup>−</sup>.</p>
      <table class="data">
        <tr><th>dung dịch</th><th>[${H3O}] hoặc [${OH}]</th><th>pH</th></tr>
        <tr><td>HNO<sub>3</sub> ${M.EX2.hno3.toFixed(3)} M</td><td>[${H3O}] = ${M.EX2.hno3.toFixed(3)} M</td><td>${f(M.ex2Acid)}</td></tr>
        <tr><td>Ba(OH)<sub>2</sub> ${M.EX2.baoh2.toFixed(4)} M</td><td>[${OH}] = 2 × ${M.EX2.baoh2.toFixed(4)} = ${(2 * M.EX2.baoh2).toFixed(3)} M</td><td>14.00 − ${f(14 - M.ex2Base)} = ${f(M.ex2Base)}</td></tr>
      </table>
      <p>Với base, hãy tìm [${OH}] trước, rồi pOH, sau đó pH = 14.00 − pOH.</p>`,
    cam: { target: [ST.ion, 0.3, 0], az: 6, el: 12, dist: 31 }, lit: 'strong', look: {}, scene: 'ion',
    fig: "Axit mạnh bên cạnh axit yếu",
  },
  {
    kicker: '8.3', title: "Axit và bazơ yếu", sub: "ion hóa một phần, ở trạng thái cân bằng",
    body: `
      <p class="lede">Một <b>acid yếu</b> chỉ ion hóa một phần. Phần lớn phân tử của nó vẫn còn nguyên, và sự ion hóa là một cân bằng với <b>hằng số phân li acid</b> <i>K</i><sub>a</sub>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&${tHA} + \mathrm{H_2O} \\ &\rightleftharpoons ${tH3O} + ${tA}\end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`\begin{aligned}K_a &= \frac{[${tH3O}][${tA}]}{[${tHA}]} \\ &= ${st(M.KA)}\end{aligned}`)}</div>
      <p><b>Ví dụ.</b> Bình bên phải là acetic acid ${M.ION.c.toFixed(2)} M. Đặt <i>x</i> = [${H3O}] = [${AC}]. Vì <i>K</i><sub>a</sub> nhỏ nên <i>x</i> nhỏ so với ${M.ION.c.toFixed(2)}, và</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{x^2}{${M.ION.c.toFixed(2)} - x} &\approx \frac{x^2}{${M.ION.c.toFixed(2)}} = ${st(M.KA)} \\ x &= ${st(M.APPROX_X, 2)}\ \text{M} \\ \text{pH} &= ${f(M.p(M.APPROX_X))}\end{aligned}`)}</div>
      <p>Kiểm tra cách tính gần đúng: <i>x</i> là ${f(100 * M.APPROX_X / M.ION.c, 1)}% của ${M.ION.c.toFixed(2)}, dưới 5%, nên bỏ qua là chấp nhận được (giải chính xác cho pH ${f(M.WEAK_PH)}). <b>Phần trăm ion hóa</b>, 100<i>x</i>/[HA]<sub>0</sub>, là ${f(M.WEAK_PCT, 1)}%. Cùng nồng độ với HCl nhưng pH là ${f(M.p(M.APPROX_X))}, không phải ${f(M.STRONG_PH)}. Trong bình, tại mỗi thời điểm có nhiều nhất một trong ${M.ION.n} phân tử bị phân li; tính trung bình theo thời gian là ${f(M.WEAK_PCT, 1)}%.</p>
      <p>Pha loãng acid mười lần, xuống ${M.DILUTE.c.toFixed(3)} M, thì phần trăm ion hóa tăng lên ${f(M.DILUTE_PCT, 1)}%, dù [${H3O}] giảm.</p>
      <p>Một <b>base yếu</b> nhận proton từ nước, với <b>hằng số phân li base</b> <i>K</i><sub>b</sub>. Với NH<sub>3</sub> ${M.NH3.c.toFixed(2)} M, <i>K</i><sub>b</sub> = ${sci(M.KB_NH3)}:</p>
      <div class="eq">${tex(String.raw`\mathrm{NH_3} + \mathrm{H_2O} \rightleftharpoons \mathrm{NH_4^+} + ${tOH}`)}</div>
      <p>[${OH}] = √(<i>K</i><sub>b</sub> × ${M.NH3.c.toFixed(2)}) = ${sci(M.NH3_OH, 2)} M, pOH = ${f(M.p(M.NH3_OH))}, pH = ${f(M.NH3_PH)}.</p>
      <p>Với một acid và base liên hợp của nó, <i>K</i><sub>a</sub> × <i>K</i><sub>b</sub> = <i>K</i><sub>w</sub>: <i>K</i><sub>b</sub> của acetate là ${sci(M.KB_AC)}. Acid càng mạnh thì base liên hợp càng yếu.</p>`,
    cam: { target: [ST.ion, 0.3, 0], az: -6, el: 12, dist: 31 }, lit: 'weak', look: {}, scene: 'ion',
    fig: "Axit mạnh bên cạnh axit yếu",
  },
  {
    kicker: '8.4', title: "Phản ứng axit–bazơ", sub: "proton chuyển từ chất này sang chất khác",
    body: `
      <p class="lede">Trong phản ứng <b>Brønsted–Lowry</b>, acid cho proton và base nhận proton. Trong hình, hydroxide nhận proton từ acetic acid:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&${tHA} + ${tOH} \\ &\rightarrow ${tA} + \mathrm{H_2O}\end{aligned}`)}</div>
      <p>Phần còn lại của acid, ${AC}, là <b>base liên hợp</b> của nó; base trở thành <b>acid liên hợp</b>, H<sub>2</sub>O. Một cặp liên hợp khác nhau một H<sup>+</sup>. Đám mây màu xanh là điện tích âm: nó bắt đầu ở hydroxide và cuối cùng được chia sẻ giữa hai nguyên tử O của acetate. Nước có thể đóng vai trò acid hoặc base: nước là chất <b>lưỡng tính</b>.</p>
      <p>Phản ứng của acid với base mạnh, hoặc của base với acid mạnh, về cơ bản xảy ra hoàn toàn. Vì vậy hãy tính theo phương trình hợp thức trước, rồi mới xét cân bằng. Tại điểm số mol bằng nhau:</p>
      <table class="data">
        <tr><th>hỗn hợp</th><th>phương trình ion thu gọn</th><th>dung dịch</th></tr>
        <tr><td>acid mạnh + base mạnh</td><td>H<sub>3</sub>O<sup>+</sup> + OH<sup>−</sup> → 2H<sub>2</sub>O</td><td>trung tính, pH 7</td></tr>
        <tr><td>acid yếu + base mạnh</td><td>HA + OH<sup>−</sup> → A<sup>−</sup> + H<sub>2</sub>O</td><td>có tính base: A<sup>−</sup> là base yếu</td></tr>
        <tr><td>acid mạnh + base yếu</td><td>B + H<sub>3</sub>O<sup>+</sup> → BH<sup>+</sup> + H<sub>2</sub>O</td><td>có tính acid: BH<sup>+</sup> là acid yếu</td></tr>
      </table>
      <p>Acid yếu và base yếu được viết dưới dạng phân tử, chất mạnh viết dưới dạng ion, và các ion không tham gia phản ứng như Na<sup>+</sup> được bỏ đi.</p>
      <p><b>Trung hòa một phần.</b> Trộn ${M.MIX4.va.toFixed(1)} mL ${HA} ${M.MIX4.ca.toFixed(2)} M với ${M.MIX4.vb.toFixed(1)} mL NaOH ${M.MIX4.cb.toFixed(2)} M: có ${(M.mix4.na * 1000).toFixed(1)} mmol acid, ${(M.mix4.nb * 1000).toFixed(1)} mmol OH<sup>−</sup>. Base đã dùng hết, còn lại ${(M.mix4.HA * 1000).toFixed(1)} mmol ${HA} và ${(M.mix4.A * 1000).toFixed(1)} mmol ${AC}: một acid yếu cùng base liên hợp của nó, tức là một <b>dung dịch đệm</b> (8.8), với pH = p<i>K</i><sub>a</sub> = ${f(M.mix4.pH)}.</p>`,
    cam: { target: [ST.react + 2.0, 0.6, 0], az: 0, el: 12, dist: 20 }, lit: 'proton', look: {}, scene: 'react',
    fig: "Một proton chuyển từ chất này sang chất khác",
  },
  {
    kicker: '8.5', title: "Chuẩn độ", sub: "đọc đường cong chuẩn độ",
    body: `
      <p class="lede">Trong một phép <b>chuẩn độ</b>, base có nồng độ đã biết được thêm vào acid cho đến khi phản ứng hết với toàn bộ acid: đó là <b>điểm tương đương</b>, khi số mol base đã thêm = số mol acid ban đầu.</p>
      <p>Ở đây ${T.Va.toFixed(1)} mL ${HA} ${T.Ca.toFixed(3)} M được chuẩn độ bằng NaOH ${T.Cb.toFixed(3)} M. Điểm tương đương nằm ở</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V_b &= \frac{C_a V_a}{C_b} = \frac{(${T.Ca.toFixed(3)})(${T.Va.toFixed(1)}\ \text{mL})}{${T.Cb.toFixed(3)}} \\ &= ${M.VEQ.toFixed(1)}\ \text{mL}\end{aligned}`)}</div>
      <table class="data">
        <tr><th>NaOH đã thêm</th><th>trong bình</th><th>pH</th></tr>
        <tr><td>0 mL</td><td>chỉ có acid yếu</td><td>${f(M.PH0)}</td></tr>
        <tr><td>${M.VHALF.toFixed(2)} mL, nửa điểm tương đương</td><td>[${HA}] = [${AC}]</td><td>p<i>K</i><sub>a</sub> = ${PKA}</td></tr>
        <tr><td>${M.VEQ.toFixed(1)} mL, điểm tương đương</td><td>chỉ có ${AC} ${M.EQ_A.toFixed(4)} M</td><td>${f(M.PH_EQ)}</td></tr>
        <tr><td>${M.PAST.V.toFixed(1)} mL</td><td>OH<sup>−</sup> dư, ${sci(M.PAST_OH, 2)} M</td><td>${f(M.PAST_PH)}</td></tr>
      </table>
      <p>Trước điểm tương đương, bình chứa cả acid và base liên hợp của nó, tức là một dung dịch đệm, nên pH tăng chậm. Ở nửa chặng đường, một nửa acid đã chuyển hóa và [HA] = [A<sup>−</sup>], nên pH = p<i>K</i><sub>a</sub> (màu xanh): có thể đọc p<i>K</i><sub>a</sub> từ đường cong tại đây. Tại điểm tương đương chỉ còn acetate, một base yếu: [${OH}] = √(<i>K</i><sub>b</sub> × ${M.EQ_A.toFixed(4)}) = ${sci(M.EQ_OH, 1)} M, nên pH là ${f(M.PH_EQ)}, lớn hơn 7. Phenolphthalein trong bình chuyển sang màu hồng (ở đây là đỏ) khi pH trên ${T.ind}, ngay tại chỗ tăng vọt.</p>
      <p>Acid mạnh chuẩn độ bằng base mạnh đạt điểm tương đương ở pH 7; base yếu chuẩn độ bằng acid mạnh thì dưới 7. Một acid hai nấc như H<sub>2</sub>SO<sub>3</sub> có hai điểm tương đương, điểm thứ hai cần lượng base bằng điểm thứ nhất.</p>`,
    cam: { target: [ST.titr + 2.2, -0.2, 0], az: -4, el: 3, dist: 30 }, lit: 'halfeq', look: {}, scene: 'titr',
    fig: "Chuẩn độ một axit yếu bằng NaOH",
  },
  {
    kicker: '8.6', title: "Cấu trúc và độ mạnh axit", sub: "vì sao một số proton dễ tách ra hơn",
    body: `
      <p class="lede">Acid nhường proton dễ hay khó phụ thuộc vào việc nguyên tử H được giữ chặt đến mức nào, và vào độ bền của base liên hợp sau khi proton đã tách ra.</p>
      <p><b>Các acid H–X.</b> Đi xuống nhóm 17, nguyên tử halogen lớn dần, liên kết H–X dài hơn và yếu hơn, nên acid mạnh hơn. Ở đây độ bền liên kết quan trọng hơn độ phân cực: F có độ âm điện lớn nhất, nhưng HF lại là acid yếu duy nhất.</p>
      <table class="data">
        <tr><th></th>${M.HX.map(([n]) => `<td>${n}</td>`).join('')}</tr>
        <tr><th>Enthalpy liên kết H–X (kJ/mol)</th>${M.HX.map(([, e]) => `<td>${e}</td>`).join('')}</tr>
        <tr><th>trong nước</th>${M.HX.map(([, , k]) => `<td>${k ? `yếu, <i>K</i><sub>a</sub> = ${sci(k)}` : 'strong'}</td>`).join('')}</tr>
      </table>
      <p><b>Oxoacid</b>, trong đó H gắn với O. Nguyên tử trung tâm có độ âm điện càng lớn thì càng kéo mật độ electron ra khỏi liên kết O–H và làm bền điện tích âm còn lại:</p>
      <table class="data">
        <tr><th></th>${M.HOX.map(([n]) => `<td>${n}</td>`).join('')}</tr>
        <tr><th>độ âm điện của X</th>${M.HOX.map(([, e]) => `<td>${e.toFixed(1)}</td>`).join('')}</tr>
        <tr><th><i>K</i><sub>a</sub></th>${M.HOX.map(([, , k]) => `<td>${sci(k)}</td>`).join('')}</tr>
      </table>
      <p>Nhiều nguyên tử O hơn trên nguyên tử trung tâm cũng có tác dụng tương tự, và mạnh hơn. Trong hình, mỗi acid mất proton (màu đỏ), còn các đám mây xanh cho thấy điện tích âm của base liên hợp nằm ở đâu: trên một nguyên tử O trong ClO<sup>−</sup>, được chia đều cho hai O trong ClO<sub>2</sub><sup>−</sup> và ba O trong ClO<sub>3</sub><sup>−</sup>. Điện tích được trải ra nhờ cộng hưởng thì bền hơn, nên HOCl (<i>K</i><sub>a</sub> = ${sci(M.OXO[0].Ka)}) là acid yếu, HClO<sub>2</sub> (<i>K</i><sub>a</sub> = ${sci(M.OXO[1].Ka)}) mạnh hơn nhiều, còn HClO<sub>3</sub> và HClO<sub>4</sub> là acid mạnh.</p>
      <p><b>Carboxylic acid.</b> Acetic acid (p<i>K</i><sub>a</sub> ${PKA}) là acid mạnh hơn ethanol (p<i>K</i><sub>a</sub> khoảng 16) rất nhiều, dù cả hai đều mất H từ nhóm O–H: điện tích của acetate được hai nguyên tử O chia sẻ nhờ cộng hưởng, còn điện tích của ethoxide nằm trên một O.</p>`,
    cam: { target: [ST.struct, 0.3, 0], az: 0, el: 14, dist: 30 }, lit: 'hclo3', look: {}, scene: 'struct',
    fig: "HOCl, HClO₂ và HClO₃ nhường proton",
  },
  {
    kicker: '8.7', title: "pH và pKa", sub: "dạng nào chiếm ưu thế",
    body: `
      <p class="lede">So sánh pH của dung dịch với p<i>K</i><sub>a</sub> của một acid trong đó, bạn sẽ biết dạng nào của acid chiếm đa số.</p>
      <table class="data">
        <tr><th>pH &lt; p<i>K</i><sub>a</sub></th><td>[HA] &gt; [A<sup>−</sup>]: chủ yếu ở dạng proton hóa</td></tr>
        <tr><th>pH = p<i>K</i><sub>a</sub></th><td>[HA] = [A<sup>−</sup>]</td></tr>
        <tr><th>pH &gt; p<i>K</i><sub>a</sub></th><td>[A<sup>−</sup>] &gt; [HA]: chủ yếu ở dạng mất proton</td></tr>
      </table>
      <p>Mỗi đơn vị pH lệch khỏi p<i>K</i><sub>a</sub> làm tỉ số [A<sup>−</sup>]/[HA] thay đổi thêm 10 lần. Với acetic acid (p<i>K</i><sub>a</sub> ${PKA}) ở pH ${f(M.PKA - 1)}, dạng acid chiếm ${f(100 * M.fracHA(M.PKA - 1), 0)}%; ở pH ${f(M.PKA + 1)}, chiếm ${f(100 * M.fracHA(M.PKA + 1), 0)}%.</p>
      <p>Trong hình, đường đỏ quét qua các giá trị pH. Đường cong đen là phần acetic acid còn ở dạng proton hóa, đường xanh là phần ở dạng acetate; hai đường cắt nhau tại p<i>K</i><sub>a</sub>. Khay hai mươi phân tử giúp đếm số lượng.</p>
      <p><b>Chất chỉ thị.</b> Chất chỉ thị acid–base là một acid yếu, HIn, có hai dạng khác màu. Nó đổi màu trong khoảng p<i>K</i><sub>a</sub> ± 1 của chất chỉ thị. Khi chuẩn độ, hãy chọn chất có khoảng đổi màu chứa pH tại điểm tương đương:</p>
      <table class="data">
        <tr><th>chất chỉ thị</th><th>đổi màu trong khoảng pH</th></tr>
        ${M.INDICATORS.map(([n, a, b]) => `<tr><td>${n}</td><td>${a.toFixed(1)}–${b.toFixed(1)}</td></tr>`).join('')}
      </table>
      <p>Chuẩn độ acetic acid bằng NaOH (điểm tương đương ở pH ${f(M.PH_EQ)}) cần dùng phenolphthalein; methyl đỏ sẽ đổi màu rất lâu trước điểm tương đương.</p>`,
    cam: { target: [ST.dist - 0.4, 0.1, 0], az: -4, el: 4, dist: 29 }, lit: 'tray', look: {}, scene: 'dist',
    fig: "Axit axetic và axetat theo pH",
  },
  {
    kicker: '8.8', title: "Dung dịch đệm", sub: "giữ pH ổn định",
    body: `
      <p class="lede"><b>Dung dịch đệm</b> chứa một acid yếu và base liên hợp của nó, cả hai đều với lượng lớn. Thêm một ít acid mạnh hoặc base mạnh vào thì pH của nó hầu như không đổi.</p>
      <p>Mỗi thành phần xử lý một loại chất thêm vào, biến acid mạnh hoặc base mạnh thành chất yếu:</p>
      <div class="eq">${tex(String.raw`\begin{gathered}${tH3O} + ${tA} \\ \rightarrow ${tHA} + \mathrm{H_2O} \\[4pt] ${tOH} + ${tHA} \\ \rightarrow ${tA} + \mathrm{H_2O}\end{gathered}`)}</div>
      <p>Bình có thể tích ${M.BUF.V.toFixed(2)} L, chứa ${(M.BUF.HA * M.BUF.mol).toFixed(3)} mol mỗi chất; mỗi phân tử vẽ ra đại diện cho ${M.BUF.mol.toFixed(3)} mol, và mỗi đám mây xanh đánh dấu một acetate. Ba ion H<sub>3</sub>O<sup>+</sup> rơi vào và bị trung hòa; sau đó là ba ion OH<sup>−</sup>.</p>
      <table class="data">
        <tr><th>thêm vào 1.00 L</th><th>dung dịch đệm</th><th>nước nguyên chất</th></tr>
        <tr><td>không thêm gì</td><td>${PKA}</td><td>7.00</td></tr>
        <tr><td>${M.BUF.mol.toFixed(3)} mol HCl</td><td>${f(M.BUF_ACID)}</td><td>${f(M.WATER_ACID)}</td></tr>
        <tr><td>${M.BUF.mol.toFixed(3)} mol NaOH</td><td>${f(M.BUF_BASE)}</td><td>${f(14 - M.WATER_ACID)}</td></tr>
      </table>
      <p>Với HCl, lượng acetate giảm còn ${((M.BUF.A - 1) * M.BUF.mol).toFixed(3)} mol và lượng acetic acid tăng lên ${((M.BUF.HA + 1) * M.BUF.mol).toFixed(3)} mol. Acid thêm vào giờ là acid yếu, rất ít ion hóa, và tỉ lệ giữa hai thành phần gần như không đổi, nên pH chỉ giảm ${f(M.PKA - M.BUF_ACID)}. Trong nước, cùng lượng acid đó làm pH giảm năm đơn vị.</p>
      <p>Một acid mạnh cùng muối của nó, như HCl với NaCl, không phải là dung dịch đệm: Cl<sup>−</sup> là base quá yếu để nhận H<sub>3</sub>O<sup>+</sup>.</p>`,
    cam: { target: [ST.buffer + 0.2, 0.6, 0], az: 0, el: 10, dist: 27 }, lit: 'added', look: {}, scene: 'buffer',
    fig: "Dung dịch đệm hấp thụ axit và bazơ",
  },
  {
    kicker: '8.9', title: "Phương trình Henderson–Hasselbalch", sub: "pH từ một tỉ lệ",
    body: `
      <p class="lede">Lấy −log hai vế của biểu thức <i>K</i><sub>a</sub> rồi giải theo pH:</p>
      <div class="eq">${tex(String.raw`\text{pH} = \text{p}K_a + \log\frac{[\mathrm{A^-}]}{[\mathrm{HA}]}`)}</div>
      <p>pH của dung dịch đệm được quyết định bởi <i>tỉ lệ</i> giữa hai thành phần. Lượng bằng nhau cho pH = p<i>K</i><sub>a</sub>; lượng base gấp mười lần acid cho p<i>K</i><sub>a</sub> + 1; bằng một phần mười thì cho p<i>K</i><sub>a</sub> − 1. Trong hình, tỉ lệ thay đổi và điểm trượt lên xuống trên một đường thẳng có hệ số góc 1 đi qua p<i>K</i><sub>a</sub>.</p>
      <p>Dùng lượng chất sau mọi phản ứng với acid mạnh hoặc base mạnh thêm vào. Cả hai thành phần cùng nằm trong một thể tích, nên tỉ lệ số mol dùng được như tỉ lệ nồng độ mol.</p>
      <p><b>Ví dụ.</b> ${EX9A()} </p>
      <p><b>Thiết kế dung dịch đệm.</b> Để có pH ${M.EX9.target.toFixed(2)} từ acetic acid và sodium acetate:</p>
      <div class="eq">${tex(String.raw`\frac{[\mathrm{A^-}]}{[\mathrm{HA}]} = 10^{\,${M.EX9.target.toFixed(2)} - ${PKA}} = ${f(M.ex9Ratio)}`)}</div>
      <p>Hãy chọn acid có p<i>K</i><sub>a</sub> chênh lệch pH cần có không quá khoảng 1. Pha loãng dung dịch đệm bằng nước không làm đổi tỉ lệ, nên pH cũng không đổi.</p>`,
    cam: { target: [ST.hh - 1.6, -0.2, 0], az: -4, el: 4, dist: 26 }, lit: 'line', look: {}, scene: 'hh',
    fig: "pH theo tỉ lệ của cặp chất đệm",
  },
  {
    kicker: '8.10', title: "Dung lượng đệm", sub: "lượng mà dung dịch đệm có thể hấp thụ",
    body: `
      <p class="lede"><b>Dung lượng đệm</b> là lượng acid mạnh hoặc base mạnh mà dung dịch đệm nhận được trước khi pH thay đổi mạnh. Nó tăng theo lượng của hai thành phần.</p>
      <p>Hai dung dịch đệm trong hình có cùng pH, ${PKA}, vì mỗi dung dịch có lượng ${HA} và ${AC} bằng nhau. Một dung dịch có ${M.CAP.lo.toFixed(3)} M mỗi thành phần, dung dịch kia có ${M.CAP.hi.toFixed(2)} M. HCl được cho vào cả hai. Mỗi ion H<sub>3</sub>O<sup>+</sup> dùng hết một acetate; khi acetate hết, acid thêm vào sau đó không còn gì để phản ứng và pH giảm nhanh. Dung dịch đệm loãng cạn ở ${M.CAP.lo.toFixed(3)} mol trên lít, dung dịch đệm đặc cạn ở ${M.CAP.hi.toFixed(2)}.</p>
      <table class="data">
        <tr><th>sau khi thêm ${M.CAP.ex.toFixed(3)} mol HCl trên lít</th><th>pH</th></tr>
        <tr><td>Dung dịch đệm ${M.CAP.lo.toFixed(3)} M</td><td>${PKA} + log(${(M.CAP.lo - M.CAP.ex).toFixed(3)}/${(M.CAP.lo + M.CAP.ex).toFixed(3)}) = ${f(M.capHH(M.CAP.lo))}</td></tr>
        <tr><td>Dung dịch đệm ${M.CAP.hi.toFixed(2)} M</td><td>${PKA} + log(${(M.CAP.hi - M.CAP.ex).toFixed(2)}/${(M.CAP.hi + M.CAP.ex).toFixed(2)}) = ${f(M.capHH(M.CAP.hi))}</td></tr>
        <tr><td>nước nguyên chất</td><td>−log ${M.CAP.ex.toFixed(3)} = ${f(M.CAP_WATER)}</td></tr>
      </table>
      <p>Tỉ lệ cũng quan trọng. Dung lượng đệm đối với acid là lượng A<sup>−</sup>; dung lượng đối với base là lượng HA. Khi hai lượng bằng nhau, dung dịch chống lại hai loại như nhau; khi A<sup>−</sup> nhiều hơn HA, nó nhận được nhiều acid hơn base.</p>`,
    cam: { target: [ST.cap + 0.6, 0.2, 0], az: -4, el: 4, dist: 27 }, lit: 'dilute', look: {}, scene: 'cap',
    fig: "Hai dung dịch đệm, cùng pH, nồng độ gấp nhau mười lần",
  },
  {
    kicker: '8.11', title: "pH và độ tan", sub: "axit hòa tan muối của bazơ yếu",
    body: `
      <p class="lede">Muối có anion là base yếu sẽ tan tốt hơn khi pH giảm.</p>
      <div class="eq">${tex(String.raw`\begin{gathered}\mathrm{CaF_2}(s) \rightleftharpoons \mathrm{Ca^{2+}}(aq) + 2\,\mathrm{F^-}(aq) \\ \mathrm{F^-} + ${tH3O} \rightarrow \mathrm{HF} + \mathrm{H_2O}\end{gathered}`)}</div>
      <p>F<sup>−</sup> là base liên hợp của một acid yếu, HF. Trong môi trường acid, H<sub>3</sub>O<sup>+</sup> lấy F<sup>−</sup> ra khỏi dung dịch dưới dạng HF. Điều đó làm giảm [F<sup>−</sup>], nên <i>Q</i> nhỏ hơn <i>K</i><sub>sp</sub> và thêm chất rắn tan ra (Le Châtelier). Trong hình, tinh thể trong nước trung tính thỉnh thoảng mất một ion rồi lại lấy lại; trong acid, mỗi F<sup>−</sup> rời đi đều bị giữ lại thành HF và tinh thể tan dần.</p>
      <table class="data">
        <tr><th>tan nhiều hơn trong acid</th><td>muối của các anion có tính base: OH<sup>−</sup>, F<sup>−</sup>, CO<sub>3</sub><sup>2−</sup>, PO<sub>4</sub><sup>3−</sup>, S<sup>2−</sup> (Mg(OH)<sub>2</sub>, CaF<sub>2</sub>, CaCO<sub>3</sub> …)</td></tr>
        <tr><th>không bị pH ảnh hưởng</th><td>muối của base liên hợp của acid mạnh: Cl<sup>−</sup>, Br<sup>−</sup>, I<sup>−</sup> (AgCl, PbI<sub>2</sub> …)</td></tr>
      </table>
      <p>Lập luận tương tự cũng đúng theo chiều ngược lại: tăng pH là thêm OH<sup>−</sup>, một ion chung, và làm Mg(OH)<sub>2</sub> tan kém hơn. Ở đây điều quan trọng là chiều của sự thay đổi; không cần tính độ tan tại một giá trị pH cụ thể.</p>`,
    cam: { target: [ST.sol, 0.4, 0], az: 0, el: 14, dist: 26 }, lit: 'acid', look: {}, scene: 'sol',
    fig: "CaF₂ trong nước trung tính và trong axit",
  },
];
function EX9A() {
  return `Một dung dịch đệm gồm ${M.EX9.A.toFixed(2)} M CH<sub>3</sub>COONa và ${M.EX9.HA.toFixed(2)} M ${HA}: pH = ${PKA} + log(${M.EX9.A.toFixed(2)}/${M.EX9.HA.toFixed(2)}) = ${PKA} + ${f(Math.log10(M.EX9.A / M.EX9.HA))} = ${f(M.ex9PH)}.`;
}

// ---------- click a thing: what it is, with its live numbers ----------
const r2 = x => f(x, 2);
export const PLATES = {
  burette: { text: `Burette cho ra một thể tích chất chuẩn độ đã đo. Nó chứa NaOH ${T.Cb.toFixed(3)} M; thể tích đã thêm được đọc trên thang chia độ.`, facts: s => [["NaOH đã thêm", `${M.titrV(s).toFixed(1)} mL`], ["mol OH⁻ đã thêm", `${(T.Cb * M.titrV(s)).toFixed(2)} mmol`]] },
  flask: { text: `${T.Va.toFixed(1)} mL acetic acid ${T.Ca.toFixed(3)} M (${(T.Ca * T.Va).toFixed(2)} mmol) cùng một giọt phenolphthalein, chất này chuyển sang màu hồng khi pH trên ${T.ind}.`, facts: s => { const V = M.titrV(s), nA = T.Ca * T.Va, nB = T.Cb * V; return [["CH₃COOH còn lại", `${Math.max(nA - nB, 0).toFixed(2)} mmol`], ["CH₃COO⁻ tạo thành", `${Math.min(nA, nB).toFixed(2)} mmol`], ["OH⁻ dư", `${Math.max(nB - nA, 0).toFixed(2)} mmol`]]; } },
  curve: { text: "Đường cong chuẩn độ: tăng chậm qua vùng đệm, nhảy vọt tại điểm tương đương, rồi tăng chậm khi base dư.", facts: s => { const V = M.titrV(s); return [['V', `${V.toFixed(1)} mL`], ['pH', r2(M.titrPH(V))]]; } },
  halfeq: { text: "Ở nửa điểm tương đương, một nửa acid đã thành acetate: [HA] = [A⁻], nên pH = pKa. Đây là cách đọc pKa từ đường cong.", facts: () => [['volume', `${M.VHALF.toFixed(2)} mL`], ["pH = pKa", PKA], ["Ka", '1.8 × 10⁻⁵']] },
  equiv: { text: "Tại điểm tương đương, toàn bộ acid đã phản ứng. Chỉ còn acetate, một base yếu, nên pH lớn hơn 7.", facts: () => [['volume', `${M.VEQ.toFixed(1)} mL`], ['[CH₃COO⁻]', `${M.EQ_A.toFixed(4)} M`], ['pH', r2(M.PH_EQ)]] },
  waters: { text: "Nước lỏng. Ở 25 °C, tại mỗi thời điểm chỉ có khoảng hai phân tử trong một tỉ bị ion hóa.", facts: () => [["[H₃O⁺] = [OH⁻]", "1.0 × 10⁻⁷ M"], ["Kw", '1.0 × 10⁻¹⁴']] },
  pair: { text: "Sự tự ion hóa: một phân tử nước cho proton (màu đỏ) sang phân tử khác, tạo ra H₃O⁺ và OH⁻. Phản ứng ngược, sự trung hòa, xảy ra thường xuyên như vậy khi ở trạng thái cân bằng.", facts: s => [['now', M.pairState(s).ions ? "H₃O⁺ + OH⁻" : "2 H₂O"]] },
  scale: { text: "pH và pOH ở 25 °C: với bất kì dung dịch nào, pH + pOH = 14.00 vì [H₃O⁺][OH⁻] = 1.0 × 10⁻¹⁴.", facts: s => { const pH = M.scalePH(s); return [['pH', r2(pH)], ['pOH', r2(14 - pH)], ['[H₃O⁺]', `${sciU(10 ** -pH, 1)} M`], ['[OH⁻]', `${sciU(10 ** (pH - 14), 1)} M`]]; } },
  strong: { text: "Acid mạnh ion hóa hoàn toàn: trong bình chỉ có H₃O⁺ và Cl⁻, không có phân tử HCl.", facts: () => [["[HCl] danh định", "0.10 M"], ['[H₃O⁺]', "0.10 M"], ['pH', r2(M.STRONG_PH)]] },
  weak: { text: "Acid yếu chỉ ion hóa một phần nhỏ; các phân tử phân li rồi kết hợp lại, tạo thành cân bằng. Đám mây màu xanh đánh dấu một ion acetate khi nó tồn tại.", facts: s => [["đã ion hóa hiện tại", `${M.ionizedNow(s)} of ${M.ION.n}`], ["trung bình", `${M.WEAK_PCT.toFixed(1)}%`], ['[H₃O⁺]', `${sciU(M.WEAK_X, 2)} M`], ['pH', r2(M.WEAK_PH)]] },
  acetic: { text: "Acetic acid, CH₃COOH, nhường H của liên kết O–H cho hydroxide và trở thành acetate, CH₃COO⁻, base liên hợp của nó. Điện tích được chia đều cho hai nguyên tử O.", facts: s => [['now', M.reactState(s).hop < 0.5 ? 'CH₃COOH' : 'CH₃COO⁻']] },
  hydroxide: { text: "Hydroxide, một base mạnh, nhận proton và trở thành nước, acid liên hợp của nó.", facts: s => [['now', M.reactState(s).hop < 0.5 ? 'OH⁻' : 'H₂O']] },
  proton: { text: "Proton, H⁺. Nó chuyển từ acid sang base; không có gì khác đổi bên trong một phản ứng Brønsted–Lowry.", facts: () => [['acid', "cho H⁺"], ['base', "nhận H⁺"]] },
  hocl: { text: "Hypochlorous acid. Sau khi H rời đi, điện tích âm trên ClO⁻ nằm ở một nguyên tử O: đây là acid yếu.", facts: () => [["Ka", '3.0 × 10⁻⁸'], ["Nguyên tử O trên Cl", '1']] },
  hclo2: { text: "Chlorous acid. Điện tích trên ClO₂⁻ được chia cho hai nguyên tử O nhờ cộng hưởng: đây là acid mạnh hơn nhiều.", facts: () => [["Ka", '1.1 × 10⁻²'], ["Nguyên tử O trên Cl", '2']] },
  hclo3: { text: "Chloric acid. Điện tích trên ClO₃⁻ được phân tán trên ba nguyên tử O: đây là acid mạnh.", facts: () => [["Ka", "lớn (mạnh)"], ["Nguyên tử O trên Cl", '3']] },
  fractions: { text: "Phần acetic acid ở mỗi dạng theo pH. Hai phần bằng nhau khi pH = pKa.", facts: s => { const pH = M.distPH(s), fr = M.fracHA(pH); return [['pH', r2(pH)], ['CH₃COOH', `${(100 * fr).toFixed(0)}%`], ['CH₃COO⁻', `${(100 * (1 - fr)).toFixed(0)}%`]]; } },
  tray: { text: "Hai mươi phân tử acetic acid ở pH đang quét: có bao nhiêu phân tử còn mang proton.", facts: s => { const pH = M.distPH(s); return [["pH − pKa", r2(pH - M.PKA)], ['protonated', `${Math.round(20 * M.fracHA(pH))} trên 20`]]; } },
  buffer: { text: "Dung dịch đệm acetic acid–acetate. Acetate (đám mây xanh) nhận H₃O⁺ thêm vào; acetic acid nhường proton cho OH⁻ thêm vào.", facts: s => { const b = M.bufNow(s); return [['CH₃COOH', `${(b.HA * M.BUF.mol).toFixed(3)} mol`], ['CH₃COO⁻', `${(b.A * M.BUF.mol).toFixed(3)} mol`], ['pH', r2(b.pH)]]; } },
  added: { text: "Thêm acid mạnh rồi base mạnh, mỗi lần 0.010 mol. Mỗi chất chuyển thành nước và một cặp yếu của dung dịch đệm.", facts: s => [["proton nhận vào, tổng thể", `${M.bufNet(s)}`]] },
  gauge: { text: "pH của dung dịch đệm (đỏ) bên cạnh pH của nước tinh khiết khi thêm cùng lượng (xám).", facts: s => { const b = M.bufNow(s); return [['buffer', r2(b.pH)], ['water', r2(b.water)]]; } },
  line: { text: "pH = pKa + log([A⁻]/[HA]): một đường thẳng có hệ số góc 1 đi qua pKa.", facts: s => { const L = M.hhLog(s); return [['[A⁻]/[HA]', r2(10 ** L)], ["log tỉ lệ", r2(L)], ['pH', r2(M.PKA + L)]]; } },
  bars: { text: "Nồng độ acetic acid (xám) và acetate (xanh), luôn có tổng bằng 0.20 M.", facts: s => { const L = M.hhLog(s), a = 0.2 * 10 ** L / (1 + 10 ** L); return [['[HA]', `${(0.2 - a).toFixed(3)} M`], ['[A⁻]', `${a.toFixed(3)} M`]]; } },
  dilute: { text: "Dung dịch đệm có mỗi chất 0.050 M. Nó giữ pH gần 4.74 cho đến khi 0.050 mol acetate trên mỗi lít bị dùng hết.", facts: s => { const x = M.capX(s); return [["HCl thêm vào", `${x.toFixed(3)} mol/L`], ['pH', r2(M.capPH(M.CAP.lo, x))]]; } },
  conc: { text: "Dung dịch đệm có mỗi chất 0.50 M: cùng pH, dung lượng gấp mười lần.", facts: s => { const x = M.capX(s); return [["HCl thêm vào", `${x.toFixed(3)} mol/L`], ['pH', r2(M.capPH(M.CAP.hi, x))]]; } },
  reserve: { text: "Lượng acetate còn lại trong mỗi dung dịch đệm. Dung lượng đệm với acid chính là lượng này: khi về không, dung dịch đệm đã hết tác dụng.", facts: s => { const x = M.capX(s); return [["Dung dịch đệm 0.050 M", `${Math.max(M.CAP.lo - x, 0).toFixed(3)} mol/L`], ["Dung dịch đệm 0.50 M", `${Math.max(M.CAP.hi - x, 0).toFixed(3)} mol/L`]]; } },
  neutral: { text: "CaF₂ trong nước trung tính: một vài ion rời tinh thể rồi quay lại. Sự hòa tan và sự kết tủa cân bằng, chỉ tan được rất ít.", facts: () => [['pH', '7']] },
  acid: { text: "CaF₂ trong acid: mỗi F⁻ rời đi gặp H₃O⁺ và thành HF nên không quay lại được, và tinh thể tiếp tục tan.", facts: () => [['pH', '2'], ["F⁻ + H₃O⁺", "→ HF + H₂O"]] },
};
