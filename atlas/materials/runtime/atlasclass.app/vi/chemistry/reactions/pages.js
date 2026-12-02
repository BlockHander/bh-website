// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const { ch } = M;
const sf = (x, n = 3) => +x.toPrecision(n) === Math.round(+x.toPrecision(n)) && Math.abs(x) >= 10 ** (n - 1) ? x.toFixed(0) : x.toPrecision(n);   // n significant figures
const m = f => M.molar(f).toFixed(2);
const S = M.STO, T = M.TITR, G = M.GAS;

export const PAGES = [
  {
    kicker: "Chương 4", title: "Phản ứng hóa học", sub: "phương trình hóa học và tính toán theo phương trình",
    body: `
      <p class="lede">Trong một phản ứng hóa học, các liên kết bị phá vỡ và các liên kết mới được hình thành, nên các nguyên tử tạo thành những chất mới. Không nguyên tử nào được tạo ra hay bị mất đi: các nguyên tử chỉ được tổ hợp lại.</p>
      <p>Trong hộp, các phân tử nitrogen và hydrogen trở thành ammonia. Phương trình đã cân bằng, ${ch("N2 + 3H2 -> 2NH3")}, cho biết một N<sub>2</sub> phản ứng với ba H<sub>2</sub> tạo ra hai NH<sub>3</sub>. Ban đầu hộp có ${M.LIMIT.n2} N<sub>2</sub> và ${M.LIMIT.h2} H<sub>2</sub>. Hydrogen hết sau khi ${M.LIMIT_NH3} NH<sub>3</sub> đã tạo thành, và còn lại ${M.LIMIT_N2_LEFT} N<sub>2</sub> không có gì để phản ứng.</p>
      <p>Chương này phân biệt biến đổi hóa học với biến đổi vật lí, viết phản ứng dưới dạng các ion thực sự tham gia phản ứng, và đọc sơ đồ hạt. Chương dùng hệ số của phương trình để tính lượng chất, theo gam, theo lít khí và trong chuẩn độ. Chương kết thúc với ba loại phản ứng trong kì thi AP: kết tủa, acid–base (một proton chuyển đi) và oxi hóa–khử (electron chuyển đi).</p>`,
    cam: { target: [ST.limit, 0.2, 0], az: 22, el: 12, dist: 27 }, lit: 'excess', look: {}, scene: 'limit',
    fig: "Nitơ và hiđro tạo thành amoniac",
  },
  {
    kicker: '4.1', title: "Dấu hiệu của phản ứng", sub: "một chất mới, hoặc cùng một chất bị biến đổi",
    body: `
      <p class="lede">Một <b>biến đổi vật lí</b> làm thay đổi dạng của chất, như trạng thái, hình dạng hay kích thước, nhưng không làm thay đổi bản chất của chất. Một <b>biến đổi hóa học</b> tạo ra chất mới có tính chất mới.</p>
      <p>Ở cốc bên trái, đá tan chảy. Nước lỏng vẫn là H<sub>2</sub>O, và khi đông lại ta lại có đá. Ở cốc bên phải, dải magnesium sủi bọt trong hydrochloric acid rồi dần biến mất. Các bọt khí là hydrogen, một chất khí trước đó chưa có: ${ch('Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)')}.</p>
      <p>Các dấu hiệu cho thấy phản ứng có thể đã xảy ra là có chất khí, có chất rắn tạo thành từ hai dung dịch (một <b>kết tủa</b>), đổi màu, phát sáng hoặc thay đổi nhiệt độ. Mỗi dấu hiệu đều có một hiện tượng vật lí trông giống, nên không một quan sát đơn lẻ nào chứng minh được phản ứng. Bằng chứng là có chất mới.</p>
      <table class="data">
        <tr><th>quan sát</th><th>biến đổi hóa học</th><th>hiện tượng vật lí giống</th></tr>
        <tr><td>tạo thành chất khí</td><td>Mg trong acid tạo ra H<sub>2</sub></td><td>nước sôi</td></tr>
        <tr><td>tạo thành chất rắn</td><td>Ag<sup>+</sup> + Cl<sup>−</sup> tạo ra AgCl</td><td>muối kết tinh khi nước bay hơi</td></tr>
        <tr><td>nhiệt độ thay đổi</td><td>methane cháy</td><td>hơi nước ngưng tụ và làm ấm xung quanh</td></tr>
        <tr><td>màu sắc thay đổi</td><td>Cu<sup>2+</sup> màu xanh nhạt dần khi zinc phản ứng với nó</td><td>iodine rắn màu xám thăng hoa thành hơi màu tím</td></tr>
      </table>`,
    cam: { target: [ST.evid, 0.2, 0], az: 14, el: 10, dist: 19 }, lit: 'mg', look: {}, scene: 'evid',
    fig: "Nóng chảy và sủi bọt",
  },
  {
    kicker: '4.2', title: "Phương trình ion thu gọn", sub: "chỉ gồm các ion tham gia phản ứng",
    body: `
      <p class="lede">Nhiều phản ứng xảy ra giữa các ion trong nước. Phương trình ion thu gọn chỉ cho thấy các ion thay đổi.</p>
      <p>Trộn dung dịch silver nitrate với dung dịch sodium chloride tạo ra chất rắn màu trắng. <b>Phương trình phân tử</b> viết mỗi hợp chất ở dạng nguyên vẹn:</p>
      <div class="eq">${ch("AgNO3(aq) + NaCl(aq) -> AgCl(s) + NaNO3(aq)")}</div>
      <p>Các hợp chất ion tan, acid mạnh và base mạnh là <b>chất điện li mạnh</b>: trong nước chúng tồn tại ở dạng các ion riêng rẽ. <b>Phương trình ion đầy đủ</b> viết chúng theo cách đó:</p>
      <div class="eq">${ch("Ag^+(aq) + NO3^-(aq) + Na^+(aq) + Cl^-(aq) -> AgCl(s) + Na^+(aq) + NO3^-(aq)")}</div>
      <p>Na<sup>+</sup> và NO<sub>3</sub><sup>−</sup> xuất hiện không đổi ở cả hai vế. Các <b>ion khán giả</b> này triệt tiêu nhau, để lại <b>phương trình ion thu gọn</b>:</p>
      <div class="eq">${ch("Ag^+(aq) + Cl^-(aq) -> AgCl(s)")}</div>
      <p>Trong hình, Ag<sup>+</sup> màu đỏ và Cl<sup>−</sup> màu mực kết cặp với nhau và lắng xuống thành mạng tinh thể. Na<sup>+</sup> màu xanh và NO<sub>3</sub><sup>−</sup> màu giấy tiếp tục trôi tự do.</p>
      <p>Hãy giữ nguyên công thức đầy đủ cho mọi chất không phải chất điện li mạnh trong dung dịch: chất rắn, chất lỏng, chất khí, cùng acid yếu và base yếu. Với acetic acid và sodium hydroxide, phương trình ion thu gọn là ${ch("CH3COOH(aq) + OH^-(aq) -> CH3COO^-(aq) + H2O(l)")}. Mọi muối của Na<sup>+</sup>, K<sup>+</sup>, NH<sub>4</sub><sup>+</sup> và NO<sub>3</sub><sup>−</sup> đều tan; đề thi sẽ cho mọi thông tin về độ tan khác mà bạn cần. Một phương trình ion thu gọn phải cân bằng cả nguyên tử lẫn điện tích.</p>`,
    cam: { target: [ST.ionic, 0.1, 0], az: 12, el: 12, dist: 20 }, lit: 'precip', look: {}, scene: 'ionic',
    fig: "Kết tủa hình thành; các ion không tham gia trôi tự do",
  },
  {
    kicker: '4.3', title: "Các cách biểu diễn phản ứng", sub: "sơ đồ hạt và phương trình đã cân bằng",
    body: `
      <p class="lede">Một phương trình đã cân bằng và một sơ đồ hạt cho thấy cùng một điều: hạt nào phản ứng, theo tỉ lệ nào, và mọi nguyên tử vẫn còn nguyên sau phản ứng.</p>
      <p>Carbon monoxide cháy: ${ch("2CO(g) + O2(g) -> 2CO2(g)")}. Các hệ số là tỉ lệ số hạt, 2 : 1 : 2, nên hộp chứa ${M.MIX.co} CO và ${M.MIX.o2} O<sub>2</sub> và tạo ra ${M.MIX_CO2} CO<sub>2</sub>. Mỗi O<sub>2</sub> tách ra, và hai nguyên tử của nó đi vào hai phân tử CO<sub>2</sub> khác nhau.</p>
      <table class="data">
        <tr><th></th><th>nguyên tử C</th><th>nguyên tử O</th></tr>
        <tr><td>trước: ${M.MIX.co} CO + ${M.MIX.o2} O<sub>2</sub></td><td>${M.MIX.co}</td><td>${M.MIX.co + 2 * M.MIX.o2}</td></tr>
        <tr><td>sau: ${M.MIX_CO2} CO<sub>2</sub></td><td>${M.MIX_CO2}</td><td>${2 * M.MIX_CO2}</td></tr>
      </table>
      <p>Vì nguyên tử được bảo toàn nên khối lượng cũng được bảo toàn. ${M.MIX.co} mol CO và ${M.MIX.o2} mol O<sub>2</sub> có khối lượng ${M.MIX.co} × ${m('CO')} + ${M.MIX.o2} × ${m('O2')} = ${M.MIX_MASS.before.toFixed(2)} g. ${M.MIX_CO2} mol CO<sub>2</sub> có khối lượng ${M.MIX_CO2} × ${m('CO2')} = ${M.MIX_MASS.after.toFixed(2)} g.</p>
      <p>Để cân bằng một phương trình, chỉ đổi các hệ số và dùng các số nguyên nhỏ nhất. Đổi chỉ số dưới sẽ làm đổi chất: CO<sub>2</sub> không phải là CO. Trong sơ đồ hạt, hãy vẽ sản phẩm với cùng các nguyên tử, và vẽ cả chất phản ứng còn dư nếu có.</p>`,
    cam: { target: [ST.mix, 0.2, 0], az: 18, el: 12, dist: 22 }, lit: 'o2', look: {}, scene: 'mix',
    fig: "2CO + O₂ → 2CO₂, từng nguyên tử một",
  },
  {
    kicker: '4.4', title: "Biến đổi vật lí và biến đổi hóa học", sub: "lực hút giữa các hạt, hoặc liên kết bên trong chúng",
    body: `
      <p class="lede">Ở cấp độ hạt, một <b>quá trình hóa học</b> phá vỡ và tạo ra các liên kết hóa học. Một <b>quá trình vật lí</b>, như chuyển pha, chỉ làm thay đổi lực hút giữa các hạt.</p>
      <p>Ở bên trái, nước sôi. Mỗi phân tử H<sub>2</sub>O rời khỏi chất lỏng ở dạng nguyên vẹn: các liên kết hydrogen giữa các phân tử bị thắng, còn mọi liên kết O–H vẫn còn. Ở bên phải, nước bị phân hủy, ${ch("2H2O -> 2H2 + O2")}. Các liên kết O–H bị đứt, còn các liên kết H–H và O=O được tạo thành.</p>
      <p>Năng lượng cho thấy sự khác biệt. Hóa hơi một mol nước cần ${M.PHASE_E.vap} kJ. Phá vỡ cả hai liên kết O–H trong một mol phân tử nước cần khoảng 2 × ${M.PHASE_E.OH} = ${2 * M.PHASE_E.OH} kJ, nhiều hơn hơn hai mươi lần. Liên kết bên trong phân tử bền hơn nhiều so với lực hút giữa các phân tử.</p>
      <p>Một số quá trình không rạch ròi. Khi NaCl tan, các liên kết ion giữa Na<sup>+</sup> và Cl<sup>−</sup> bị phá vỡ và các lực hút ion–lưỡng cực mới với nước được hình thành. Bạn có thể lập luận rằng đây là biến đổi vật lí, vì làm bay hơi nước sẽ thu lại NaCl, hoặc là biến đổi hóa học, vì có liên kết bị phá vỡ. Một câu trả lời tốt đưa ra lập luận, chứ không chỉ gọi tên.</p>`,
    cam: { target: [ST.phase, 0.2, 0], az: 6, el: 10, dist: 31 }, lit: 'split', look: {}, scene: 'phase',
    fig: "Nước sôi và nước bị phân hủy",
  },
  {
    kicker: '4.5', title: "Tính toán theo phương trình hóa học", sub: "lượng chất từ tỉ lệ mol",
    body: `
      <p class="lede">Các hệ số của phương trình đã cân bằng là tỉ lệ mol. Để tìm lượng chất này từ lượng chất kia, hãy đi qua số mol: khối lượng → số mol → tỉ lệ → số mol → khối lượng.</p>
      <p><b>Chất phản ứng giới hạn.</b> ${S.mN2.toFixed(1)} g N<sub>2</sub> và ${S.mH2.toFixed(2)} g H<sub>2</sub> phản ứng với nhau: ${ch("N2 + 3H2 -> 2NH3")}.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n_{\text{N}_2} &= \frac{${S.mN2.toFixed(1)}\ \text{g}}{${m('N2')}\ \text{g/mol}} = ${M.STO_n.N2.toFixed(3)}\ \text{mol} \\ n_{\text{H}_2} &= \frac{${S.mH2.toFixed(2)}\ \text{g}}{${m('H2')}\ \text{g/mol}} = ${M.STO_n.H2.toFixed(3)}\ \text{mol}\end{aligned}`)}</div>
      <p>N<sub>2</sub> sẽ cần 3 × ${M.STO_n.N2.toFixed(3)} = ${M.STO_need.toFixed(3)} mol H<sub>2</sub>, mà chỉ có ${M.STO_n.H2.toFixed(3)} mol. H<sub>2</sub> là <b>chất phản ứng giới hạn</b>: nó hết trước và quyết định lượng sản phẩm tạo thành. N<sub>2</sub> <b>dư</b>, giống như phân tử còn lại trong hộp.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n_{\text{NH}_3} &= ${M.STO_n.H2.toFixed(3)} \times \tfrac{2}{3} = ${M.STO_nNH3.toFixed(3)}\ \text{mol} \\ m_{\text{NH}_3} &= ${M.STO_nNH3.toFixed(3)} \times ${m('NH3')} = ${M.STO_mNH3.toFixed(1)}\ \text{g}\end{aligned}`)}</div>
      <p>${M.STO_mNH3.toFixed(1)} g là <b>hiệu suất lí thuyết</b>. Nếu thực tế thu được ${S.actual.toFixed(1)} g thì <b>hiệu suất phần trăm</b> là ${S.actual.toFixed(1)}/${M.STO_mNH3.toFixed(1)} × 100 = ${M.STO_pct.toFixed(1)}%. Còn dư: ${M.STO_left.toFixed(1)} g N<sub>2</sub>.</p>
      <p><b>Với chất khí.</b> ${G.mMg} g Mg ở trang 4.1 là ${M.GAS_nH2.toFixed(4)} mol, và tạo ra ${M.GAS_nH2.toFixed(4)} mol H<sub>2</sub> (1 : 1). Ở ${G.T} K và ${G.P.toFixed(2)} atm, ${tex.inline(String.raw`V = nRT/P = ${sf(M.GAS_V)}\ \text{L}`)}. Với dung dịch, số mol = nồng độ mol × thể tích tính bằng lít.</p>`,
    cam: { target: [ST.limit, 0.2, 0], az: -12, el: 8, dist: 22 }, lit: 'excess', look: {}, scene: 'limit',
    fig: "Hiđro hết trước",
  },
  {
    kicker: '4.6', title: "Giới thiệu về chuẩn độ", sub: "xác định nồng độ",
    body: `
      <p class="lede">Một phép <b>chuẩn độ</b> xác định lượng của một chất, là <b>chất phân tích</b>, bằng cách thêm một dung dịch có nồng độ đã biết, là <b>chất chuẩn</b>, cho đến khi nó phản ứng vừa đủ.</p>
      <p>Burette chứa NaOH ${T.cB.toFixed(3)} M. Bình chứa ${T.Va.toFixed(2)} mL HCl có nồng độ chưa biết, cùng vài giọt chất chỉ thị phenolphthalein. Mỗi giọt base trung hòa một phần acid: ${ch("H^+(aq) + OH^-(aq) -> H2O(l)")}.</p>
      <p><b>Điểm tương đương</b> đạt được khi số mol OH<sup>−</sup> đã thêm bằng số mol H<sup>+</sup> có trong bình lúc đầu. Chất chỉ thị chuyển sang màu hồng ở <b>điểm cuối</b>, mà một chất chỉ thị tốt sẽ đặt rất gần điểm tương đương. Ở đây điểm cuối đạt được tại ${T.Veq.toFixed(2)} mL:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n_{\text{OH}^-} &= ${T.cB.toFixed(3)}\ \text{M} \times ${(T.Veq / 1000).toFixed(5)}\ \text{L} \\ &= ${(M.TITR_n / 1000).toFixed(5)}\ \text{mol} \\ [\text{HCl}] &= \frac{${(M.TITR_n / 1000).toFixed(5)}\ \text{mol}}{${(T.Va / 1000).toFixed(5)}\ \text{L}} = ${M.TITR_cA.toFixed(4)}\ \text{M}\end{aligned}`)}</div>
      <p>Đồ thị cho thấy số mol. Lượng acid còn lại (màu mực) giảm theo đường thẳng về 0 tại ${T.Veq.toFixed(2)} mL. Sau đó, OH<sup>−</sup> dư (màu xanh) tích lại mà không còn gì để phản ứng.</p>
      <p>Hãy chú ý tỉ lệ. Một acid hai nấc như H<sub>2</sub>SO<sub>4</sub> cần hai OH<sup>−</sup> cho mỗi phân tử acid.</p>`,
    cam: { target: [ST.titr - 0.1, 1.4, 0], az: 6, el: 6, dist: 32 }, lit: 'flask', look: {}, scene: 'titr',
    fig: "Nhỏ NaOH vào HCl, đến điểm tương đương",
  },
  {
    kicker: '4.7', title: "Các loại phản ứng hóa học", sub: "kết tủa, axit–bazơ, oxi hóa – khử",
    body: `
      <p class="lede">AP Chemistry phân loại phản ứng theo thứ được chuyển hoặc được tạo thành: một chất rắn không tan, một proton, hoặc electron.</p>
      <table class="data">
        <tr><th>loại</th><th>điều xảy ra</th><th>ví dụ</th></tr>
        <tr><td>kết tủa</td><td>các ion trong dung dịch kết hợp thành chất rắn không tan</td><td>${ch("Ag^+ + Cl^- -> AgCl(s)")}</td></tr>
        <tr><td>acid–base</td><td>một proton, H<sup>+</sup>, chuyển từ acid sang base</td><td>${ch("HCl + NH3 -> NH4^+ + Cl^-")}</td></tr>
        <tr><td>oxi hóa – khử</td><td>electron chuyển đi; số oxi hóa thay đổi</td><td>${ch("Zn + Cu^2+ -> Zn^2+ + Cu")}</td></tr>
      </table>
      <p>Hình cho thấy methane cháy: ${ch("CH4 + 2O2 -> CO2 + 2H2O")}. <b>Sự cháy</b> là một phản ứng oxi hóa – khử. Carbon đi từ −4 trong CH<sub>4</sub> lên +4 trong CO<sub>2</sub>, nên bị oxi hóa. Oxygen đi từ 0 trong O<sub>2</sub> xuống −2, nên bị khử.</p>
      <p>Vài phép thử nhanh sẽ giúp ích. Nếu một nguyên tố xuất hiện ở dạng đơn chất ở một vế và trong hợp chất ở vế kia, phản ứng đó là oxi hóa – khử. Nếu một chất rắn tạo thành từ hai dung dịch mà không có số oxi hóa nào thay đổi, đó là phản ứng kết tủa. Nếu H<sup>+</sup> chuyển đi, như khi một acid gặp hydroxide, carbonate hoặc ammonia, đó là phản ứng acid–base.</p>`,
    cam: { target: [ST.types, 0.2, 0], az: 20, el: 12, dist: 22 }, lit: 'oxy', look: {}, scene: 'types',
    fig: "Metan cháy: một phản ứng oxi hóa – khử",
  },
  {
    kicker: '4.8', title: "Giới thiệu về phản ứng axit–bazơ", sub: "Brønsted–Lowry: proton được chuyển từ chất này sang chất khác",
    body: `
      <p class="lede">Một <b>acid Brønsted–Lowry</b> cho proton (H<sup>+</sup>). Một <b>base Brønsted–Lowry</b> nhận proton, bằng một cặp electron tự do.</p>
      <p>Ammonia trong nước:</p>
      <div class="eq">${ch("NH3(aq) + H2O(l) <=> NH4^+(aq) + OH^-(aq)")}</div>
      <p>Nước cho proton cho ammonia, nên nước là acid và ammonia là base. Cặp electron tự do của nitrogen (thùy màu xanh) trở thành liên kết N–H mới. Phản ứng nghịch cũng là một sự chuyển proton: NH<sub>4</sub><sup>+</sup> trả lại proton cho OH<sup>−</sup>. Mũi tên hai chiều cho thấy cả hai chiều đều xảy ra, và thực tế phần lớn ammonia vẫn ở dạng NH<sub>3</sub>.</p>
      <p>Một acid và base tạo thành sau khi acid đó mất H<sup>+</sup> là một <b>cặp acid–base liên hợp</b>; chúng khác nhau đúng một H<sup>+</sup>. Ở đây các cặp là H<sub>2</sub>O/OH<sup>−</sup> và NH<sub>4</sub><sup>+</sup>/NH<sub>3</sub>.</p>
      <p>Nước cũng có thể đóng vai trò base. Với HCl, nước nhận proton: ${ch('HCl(aq) + H2O(l) -> H3O^+(aq) + Cl^-(aq)')}. Một chất có thể cho hoặc nhận proton, như H<sub>2</sub>O hay HCO<sub>3</sub><sup>−</sup>, là chất <b>lưỡng tính</b>. Trong nước, “H<sup>+</sup>” nghĩa là H<sub>3</sub>O<sup>+</sup>.</p>`,
    cam: { target: [ST.proton - 0.2, 0.2, 0], az: 10, el: 10, dist: 17 }, lit: 'proton', look: {}, scene: 'proton',
    fig: "Một proton chuyển từ chất này sang chất khác",
  },
  {
    kicker: '4.9', title: "Phản ứng oxi hóa – khử", sub: "electron được chuyển từ chất này sang chất khác",
    body: `
      <p class="lede"><b>Sự oxi hóa</b> là sự mất electron. <b>Sự khử</b> là sự nhận electron. Hai quá trình luôn xảy ra cùng nhau, và mỗi electron mất đi ở một chất được một chất khác nhận.</p>
      <p>Một thanh kẽm trong dung dịch copper(II) sulfate màu xanh. Mỗi nguyên tử kẽm ở bề mặt nhường hai electron cho một ion Cu<sup>2+</sup>. Kẽm đi vào dung dịch dưới dạng Zn<sup>2+</sup>, còn kim loại đồng (màu mực trên hình) bám lại trên thanh:</p>
      <div class="eq">${ch("Zn(s) -> Zn^2+(aq) + 2e^-")}&emsp;oxi hóa<br>${ch("Cu^2+(aq) + 2e^- -> Cu(s)")}&emsp;khử</div>
      <p>Cu<sup>2+</sup> là <b>chất oxi hóa</b>: nó nhận electron và bị khử. Zn là <b>chất khử</b>: nó nhường electron và bị oxi hóa.</p>
      <p><b>Số oxi hóa</b> theo dõi electron. Đây chỉ là cách ghi sổ, không phải điện tích thật. Nguyên tố đơn chất có số oxi hóa 0, và ion đơn nguyên tử có số oxi hóa bằng điện tích của nó. Trong hợp chất, F là −1, H là +1 khi liên kết với phi kim, và O thường là −2. Tổng các số oxi hóa bằng điện tích của chất. Trong MnO<sub>4</sub><sup>−</sup>: Mn + 4(−2) = −1, nên Mn là +7. Oxi hóa làm tăng số oxi hóa; khử làm giảm số oxi hóa.</p>
      <p><b>Cân bằng trong môi trường acid.</b> Cân bằng nguyên tử cho từng bán phản ứng, rồi thêm H<sub>2</sub>O để cân bằng O, H<sup>+</sup> để cân bằng H, và electron để cân bằng điện tích. Sau đó nhân các bán phản ứng sao cho số electron triệt tiêu. Mn đi từ +7 xuống +2 và nhận ${M.MNO4.e} e<sup>−</sup>; mỗi Fe<sup>2+</sup> nhường một, nên cần ${M.MNO4.Fe}:</p>
      <div class="eq">${ch(`MnO4^- + ${M.MNO4.H}H^+ + ${M.MNO4.Fe}Fe^2+ -> Mn^2+ + ${M.MNO4.Fe}Fe^3+ + ${M.MNO4.W}H2O`)}</div>
    `,
    cam: { target: [ST.redox + 0.6, 0.0, 0], az: 16, el: 10, dist: 23 }, lit: 'electrons', look: {}, scene: 'redox',
    fig: "Kẽm nhường electron cho đồng(II)",
  },
];

const P = x => `${Math.round(100 * x)}%`;
export const PLATES = {
  ice: { text: "Một viên đá tan trong nước. Các phân tử vẫn là H₂O; chỉ có cách sắp xếp thay đổi, từ mạng tinh thể cứng sang chất lỏng. Đông đặc thì ngược lại: đây là biến đổi vật lí.", facts: s => [['melted', P(M.evid(s.c))], ['substance', "H₂O trước và sau"]] },
  mg: { text: "Một dải magnesium trong dung dịch hydrochloric acid. Kim loại biến mất vì các nguyên tử Mg trở thành ion Mg²⁺ trong dung dịch, một chất mới: đây là biến đổi hóa học (và là phản ứng oxi hóa – khử).", facts: s => [['reacted', P(M.evid(s.c))], ["H₂ giải phóng", `${(1000 * M.GAS_nH2 * M.evid(s.c)).toFixed(1)} mmol ${(1000 * M.GAS_nH2).toFixed(1)}`]] },
  bubbles: { text: "Khí hydrogen do phản ứng tạo ra. Khí tạo thành là dấu hiệu của phản ứng, nhưng chưa phải bằng chứng chắc chắn: nước sôi cũng sủi bọt. Ở đây khí là một chất mới, H₂.", facts: () => [['gas', 'H₂'], ['from', `${M.GAS.mMg} g Mg`], ["thể tích ở 298 K, 1 atm", `${M.GAS_V.toFixed(3)} L`]] },
  precip: { text: "Ag⁺ và Cl⁻, các ion phản ứng với nhau. Chúng gặp nhau và kết hợp thành AgCl rắn, lắng xuống. Phương trình ion thu gọn là Ag⁺(aq) + Cl⁻(aq) → AgCl(s).", facts: s => [["đơn vị AgCl tạo thành", `${M.paired(s.c)} of ${M.IONIC.pairs}`]] },
  spect: { text: "Na⁺ và NO₃⁻ là các ion không tham gia phản ứng. Chúng có trong dung dịch trước và sau phản ứng, không thay đổi, nên bị lược bỏ khỏi phương trình ion thu gọn.", facts: () => [['Na⁺', `${M.IONIC.pairs}, tự do trong suốt quá trình`], ['NO₃⁻', `${M.IONIC.pairs}, tự do trong suốt quá trình`]] },
  co: { text: "Các phân tử carbon monoxide. Mỗi phân tử giữ nguyên C và O của nó và nhận thêm một nguyên tử O từ O₂.", facts: s => [["CO₂ tạo thành", `${M.formed(s.c, M.MIX_CO2)} of ${M.MIX_CO2}`], ["nguyên tử C", `${M.MIX.co} trước và sau`]] },
  o2: { text: "Các phân tử oxygen. Mỗi phân tử O₂ tách ra; hai nguyên tử của nó kết hợp với hai phân tử CO khác nhau. Đó là lí do một O₂ đi với hai CO trong phương trình.", facts: () => [["nguyên tử O", `${M.MIX.co + 2 * M.MIX.o2} trước, ${2 * M.MIX_CO2} sau`], ["tỉ lệ CO : O₂ : CO₂", '2 : 1 : 2']] },
  boil: { text: "Nước sôi. Cả phân tử H₂O thoát khỏi chất lỏng; các liên kết hydrogen giữa chúng bị thắng và không có liên kết cộng hóa trị nào bị đứt. Đây là biến đổi vật lí.", facts: s => [["trong pha hơi", `${M.formed(s.c, M.PHASE.boil)} of ${M.PHASE.boil}`], ["ΔH hóa hơi", `${M.PHASE_E.vap} kJ/mol`]] },
  split: { text: "Nước bị phân hủy (như trong điện phân). Các liên kết O–H đứt và các liên kết H–H và O=O hình thành: các chất mới, một biến đổi hóa học.", facts: s => [["sản phẩm tạo thành", `${M.formed(s.c, 6)} trong 6 (4 H₂, 2 O₂)`], ["enthalpy liên kết O–H", `${M.PHASE_E.OH} kJ/mol`]] },
  n2: { text: "Nitrogen tham gia phản ứng. Mỗi N₂ cung cấp N cho hai NH₃.", facts: s => { const k = M.formed(s.c, M.LIMIT_NH3); return [["NH₃ tạo thành", `${k} of ${M.LIMIT_NH3}`], ["N₂ đã dùng", `${k / 2}`]]; } },
  h2: { text: "Hydrogen, chất phản ứng hết trước (chất hạn chế). Cứ ba H₂ cho mỗi N₂ nghĩa là chín H₂ chỉ đủ cho ba N₂.", facts: s => { const k = M.formed(s.c, M.LIMIT_NH3); return [["H₂ đã dùng", `${1.5 * k} of ${M.LIMIT.h2}`], ["cần cho cả bốn phân tử N₂", `${3 * M.LIMIT.n2}`]]; } },
  excess: { text: "Chất phản ứng dư: còn lại một N₂ khi hydrogen đã hết. Lượng sản phẩm do chất hạn chế quyết định, không phải chất này.", facts: () => [["còn dư", `${M.LIMIT_N2_LEFT} N₂`], ["trong ví dụ tính theo gam", `${M.STO_left.toFixed(1)} g N₂`]] },
  burette: { text: `Burette cung cấp chất chuẩn độ, NaOH ${M.TITR.cB.toFixed(3)} M, và được đọc đến 0.01 mL. Thể tích đã dùng bằng số đọc cuối trừ số đọc đầu.`, facts: s => { const v = M.titrV(s.c); return [["NaOH đã thêm", `${v.toFixed(2)} mL`], ["OH⁻ đã thêm", `${(M.TITR.cB * v).toFixed(3)} mmol`]]; } },
  flask: { text: `Chất cần phân tích: ${M.TITR.Va.toFixed(2)} mL HCl với phenolphthalein, không màu trong acid và màu hồng trong base. Nó đổi màu tại điểm cuối.`, facts: s => { const v = M.titrV(s.c); return [["H⁺ còn lại", `${M.acidLeft(v).toFixed(3)} mmol`], ['colour', v >= M.TITR.Veq ? 'pink' : 'colourless'], ['[HCl]', `${M.TITR_cA.toFixed(4)} M`]]; } },
  titgraph: { text: "Số mol theo thể tích base. Lượng acid giảm 0.100 mmol cho mỗi mL thêm vào và về không tại điểm tương đương; sau đó OH⁻ tích lũy.", facts: s => { const v = M.titrV(s.c); return [['V', `${v.toFixed(2)} mL`], ["axit còn lại", `${M.acidLeft(v).toFixed(3)} mmol`], ["OH⁻ dư", `${M.baseXs(v).toFixed(3)} mmol`]]; } },
  ch4: { text: "Methane, nhiên liệu. Carbon của nó bị oxi hóa, từ −4 lên +4; hydrogen vẫn là +1 và đi vào nước.", facts: s => [["sản phẩm tạo thành", `${M.formed(s.c, M.TYPES_N)} of ${M.TYPES_N}`], ['C', '−4 → +4']] },
  oxy: { text: "Oxygen, chất oxi hóa. Mỗi nguyên tử O đi từ 0 trong O₂ xuống −2 trong CO₂ hoặc H₂O: nó bị khử.", facts: () => [['O', '0 → −2'], ["O₂ trên mỗi CH₄", '2']] },
  water: { text: "Nước đóng vai trò acid: nó cho H⁺ cho ammonia và trở thành base liên hợp của nó, OH⁻.", facts: s => [['now', M.hop(s.c) < 0.5 ? 'H₂O' : 'OH⁻'], ['pair', "H₂O / OH⁻"]] },
  ammonia: { text: "Ammonia đóng vai trò base: cặp electron tự do trên N nhận H⁺, tạo thành acid liên hợp NH₄⁺.", facts: s => [['now', M.hop(s.c) < 0.5 ? 'NH₃' : 'NH₄⁺'], ['pair', "NH₄⁺ / NH₃"]] },
  proton: { text: "Proton, H⁺: một nguyên tử hydrogen mất electron. Phản ứng acid–base Brønsted–Lowry là sự chuyển proton từ chất này sang chất khác, theo cả hai chiều.", facts: s => [['on', M.hop(s.c) < 0.5 ? 'H₂O' : 'NH₃']] },
  zinc: { text: "Kẽm kim loại, chất khử. Mỗi nguyên tử ở bề mặt mất hai electron và đi vào dung dịch dưới dạng Zn²⁺(aq): bị oxi hóa, 0 → +2.", facts: s => [["Zn²⁺ tạo thành", `${M.redoxDone(s.c)}`]] },
  copper: { text: "Các ion copper(II), chất oxi hóa (làm dung dịch có màu xanh). Mỗi ion nhận hai electron và trở thành đồng kim loại: bị khử, +2 → 0.", facts: s => [["Cu bám vào", `${M.redoxDone(s.c)}`]] },
  electrons: { text: "Electron chuyển thẳng từ Zn sang Cu²⁺ ở chỗ chúng tiếp xúc: mỗi Zn mất hai, mỗi Cu²⁺ nhận hai, nên tổng luôn khớp nhau.", facts: s => [["electron được chuyển", `${2 * M.redoxDone(s.c)}`]] },
};
