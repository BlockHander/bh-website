// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 1) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);       // the same, for inside tex
const P = M.PROFILE, G = M.RESP.glycolysis, K = M.RESP.krebs, Cv = M.CALVIN, Q = M.Q10EX;
const sci = x => { const e = Math.floor(Math.log10(x)); return `${(x / 10 ** e).toFixed(1)} × 10<sup>${e}</sup>`; };

export const PAGES = [
  {
    kicker: "Chương 3", title: "Năng lượng của tế bào", sub: "enzyme, ánh sáng và hô hấp",
    body: `
      <p class="lede">Tế bào là một hệ thống có trật tự cao, và trật tự cần năng lượng. Mọi sinh vật đều cần nguồn năng lượng ổn định, và có được nó qua các phản ứng do enzyme thực hiện.</p>
      <p>Bên trái, <b>lục lạp</b> thu năng lượng ánh sáng và dự trữ trong glucose, giải phóng O<sub>2</sub>. Bên phải, <b>ti thể</b> phân giải glucose bằng O<sub>2</sub> đó, trở lại thành CO<sub>2</sub> và H<sub>2</sub>O, và giữ năng lượng giải phóng trong <b>ATP</b>, phân tử mà tế bào chi tiêu.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\mathrm{C_6H_{12}O_6} + 6\,\mathrm{O_2} \\ &\rightarrow 6\,\mathrm{CO_2} + 6\,\mathrm{H_2O}\end{aligned}`)}</div>
      <p>Quang hợp chạy phương trình này theo chiều ngược lại, nhờ ánh sáng. Vật chất đi vòng quanh chu trình; năng lượng thì không. Nó đi vào dưới dạng ánh sáng và rời đi dưới dạng nhiệt.</p>
      <p>Chương này tách ra từng phần các enzyme làm cho mỗi bước diễn ra nhanh, sự ghép đôi giúp ATP trả cho công, và hai con đường: quang hợp và hô hấp tế bào.</p>`,
    cam: { target: [ST.open - 0.4, 0.4, 0], az: 0, el: 10, dist: 41 }, lit: 'fuel', look: {}, scene: 'open',
    fig: "Vật chất tuần hoàn, năng lượng chảy qua",
  },
  {
    kicker: '3.1', title: "Enzyme", sub: "một túi có hình khớp với một cơ chất",
    body: `
      <p class="lede"><b>Enzyme</b> là chất xúc tác, hầu như luôn là protein, làm tăng tốc một phản ứng mà không bị tiêu hao.</p>
      <p>Phân tử mà nó tác dụng lên là <b>cơ chất</b>. Cơ chất gắn vào <b>trung tâm hoạt động</b>, một túi trong protein đã cuộn gấp, được lót bởi các chuỗi bên của amino acid. Để phản ứng xảy ra, <b>hình dạng và điện tích</b> của cơ chất phải tương thích với trung tâm hoạt động: chuỗi bên mang điện dương hút vùng mang điện âm của cơ chất, một vùng không phân cực giữ vùng không phân cực.</p>
      <p>Đó là lí do enzyme có tính <b>đặc hiệu</b>. Trong hình, phân tử màu xanh có hình dạng sai; nó trôi qua và không có gì xảy ra.</p>
      <p>Khi cơ chất gắn vào, enzyme thay đổi hình dạng một chút và khép quanh nó: <b>khớp cảm ứng</b>. Phức hợp enzyme–cơ chất làm căng liên kết sắp bị phá vỡ, các sản phẩm được giải phóng, và enzyme không thay đổi, sẵn sàng nhận cơ chất khác.</p>
      <p>Hình dạng của trung tâm hoạt động đến từ sự cuộn gấp 3-D của protein, nên bất cứ điều gì làm thay đổi sự cuộn gấp đều làm thay đổi khả năng của enzyme (3.2).</p>`,
    cam: { target: [ST.enzyme, 0.2, 0], az: 14, el: 10, dist: 25 }, lit: 'site', look: {}, scene: 'enzyme',
    fig: "Gắn, khớp, phản ứng, giải phóng",
  },
  {
    kicker: '3.1', title: "Hạ thấp rào cản", sub: "năng lượng hoạt hóa",
    body: `
      <p class="lede">Ngay cả một phản ứng giải phóng năng lượng cũng phải được đẩy qua một ngọn đồi trước. Chiều cao của ngọn đồi đó là <b>năng lượng hoạt hóa</b>, <i>E</i><sub>a</sub>.</p>
      <p>Hình vẽ năng lượng tự do <i>G</i> dọc theo phản ứng. Khi không có enzyme (màu mực), <i>E</i><sub>a</sub> = ${P.Ea} kJ/mol; ít phân tử đủ năng lượng để vượt qua, nên phản ứng chậm. Enzyme (màu đỏ) tạo một con đường có <i>E</i><sub>a</sub> = ${P.EaCat} kJ/mol, và nhiều phân tử hơn hẳn vượt qua được.</p>
      <table class="data">
        <tr><th></th><th>không có enzyme</th><th>có enzyme</th></tr>
        <tr><td>năng lượng hoạt hóa (kJ/mol)</td><td>${P.Ea}</td><td>${P.EaCat}</td></tr>
        <tr><td>Δ<i>G</i> của phản ứng (kJ/mol)</td><td>${f(P.dG, 0)}</td><td>${f(P.dG, 0)}</td></tr>
      </table>
      <p>Với các rào cản này, ở nhiệt độ cơ thể phản ứng có xúc tác chạy nhanh hơn khoảng ${sci(M.SPEEDUP)} lần.</p>
      <p>Điều enzyme <b>không</b> thay đổi: năng lượng của chất phản ứng và sản phẩm, nên Δ<i>G</i> vẫn như cũ, và chiều của phản ứng. Enzyme làm nhanh một phản ứng vốn sẽ xảy ra; nó không thể khiến một phản ứng cần năng lượng tự xảy ra.</p>`,
    cam: { target: [ST.profile, 0.6, 0], az: 0, el: 3, dist: 31 }, lit: 'cat', look: {}, scene: 'profile',
    fig: "Cùng một phản ứng, đồi thấp hơn",
  },
  {
    kicker: '3.2', title: "Nhiệt độ và pH", sub: "mỗi enzyme có điều kiện tối ưu riêng",
    body: `
      <p class="lede">Enzyme hoạt động nhanh nhất ở nhiệt độ và pH <b>tối ưu</b>. Lệch khỏi mức đó, tốc độ giảm.</p>
      <p><b>Nhiệt độ.</b> Nóng lên làm phân tử chuyển động nhanh hơn, nên chúng va chạm thường xuyên hơn và với nhiều năng lượng hơn: dưới mức tối ưu, tốc độ tăng, thường khoảng ${M.TEMP.q10}× cho mỗi 10 °C. Trên mức đó, nhiệt phá vỡ các liên kết hydrogen và các tương tác yếu khác giữ hình dạng protein, trung tâm hoạt động mất hình dạng, và tốc độ giảm mạnh. Đây là <b>sự biến tính</b>. Trong hình, nhiệt độ tối ưu khoảng ${Math.round(M.T_OPT)} °C, điển hình của một enzyme ở người.</p>
      <p><b>Q<sub>10</sub>.</b> Hệ số mà tốc độ thay đổi qua 10 °C. Nếu một phản ứng chạy ở ${Q.r1} μmol/min tại ${Q.T1} °C và ${Q.r2} μmol/min tại ${Q.T2} °C:</p>
      <div class="eq">${tex(String.raw`Q_{10} = \left(\frac{R_2}{R_1}\right)^{10/(T_2 - T_1)} = \left(\frac{${Q.r2}}{${Q.r1}}\right)^{10/${Q.T2 - Q.T1}} = ${M.Q10_EX.toFixed(1)}`)}</div>
      <p><b>pH.</b> Nồng độ H<sup>+</sup> làm thay đổi điện tích trên các chuỗi bên, từ đó thay đổi sự cuộn gấp của protein và điện tích trong trung tâm hoạt động. Pepsin hoạt động trong dạ dày (pH tối ưu ${M.PH.pepsin}); trypsin trong ruột non (pH tối ưu ${M.PH.trypsin}).</p>
      <p>Sự biến tính đôi khi có thể đảo ngược: nếu hình dạng trở lại khi điều kiện trở lại, thì hoạt tính cũng trở lại.</p>`,
    cam: { target: [ST.temp + 0.9, 0.2, 0], az: 0, el: 3, dist: 37 }, lit: 'tempCurve', look: {}, scene: 'temp',
    fig: "Tốc độ theo nhiệt độ và pH",
  },
  {
    kicker: '3.2', title: "Nồng độ và chất ức chế", sub: "cái gì lấp đầy các trung tâm hoạt động",
    body: `
      <p class="lede">Khi có nhiều cơ chất hơn, tại mỗi thời điểm có nhiều trung tâm hoạt động được chiếm giữ hơn, nên tốc độ tăng, cho đến khi gần như mọi trung tâm đều bận và tốc độ ổn định ở <b>V<sub>max</sub></b> (ở đây là ${M.MM.Vmax} μmol/min).</p>
      <p>Đến lúc đó, chỉ có thêm <b>enzyme</b> mới làm phản ứng nhanh hơn: khi cơ chất dư, tốc độ tỉ lệ thuận với nồng độ enzyme. Sản phẩm tích tụ cũng làm phản ứng thuần chậm lại.</p>
      <p><b>Chất ức chế</b> làm giảm tốc độ.</p>
      <table class="data">
        <tr><th></th><th>gắn vào</th><th>thêm cơ chất</th></tr>
        <tr><td>cạnh tranh</td><td>trung tâm hoạt động</td><td>cơ chất thắng thế: V<sub>max</sub> không đổi</td></tr>
        <tr><td>không cạnh tranh</td><td>vị trí khác (dị lập thể)</td><td>không giúp ích: V<sub>max</sub> giảm</td></tr>
      </table>
      <p><b>Chất ức chế cạnh tranh</b> giống cơ chất và chiếm trung tâm hoạt động; khi [S] cao, cơ chất giành được hầu hết các trung tâm, nên đường cong màu xanh vẫn tăng dần về ${M.MM.Vmax}. <b>Chất ức chế không cạnh tranh</b> gắn vào một <b>vị trí dị lập thể</b> và làm đổi hình dạng enzyme khiến trung tâm hoạt động không còn hoạt động được; đường cong màu đỏ chỉ đạt tối đa ${M.MM.VmaxNon}, dù thêm bao nhiêu cơ chất.</p>
      <p>Tế bào tận dụng điều này: sản phẩm cuối của một con đường chuyển hóa thường ức chế dị lập thể enzyme đầu tiên của nó (<b>ức chế ngược</b>). Nhiều enzyme còn cần một <b>cofactor</b> (ion kim loại như Mg<sup>2+</sup>) hoặc <b>coenzyme</b> (phân tử hữu cơ, thường có nguồn gốc từ vitamin) để có hình dạng hoạt động.</p>`,
    cam: { target: [ST.inhib - 1.7, -1.4, 0], az: 0, el: 3, dist: 39 }, lit: 'compEnz', look: {}, scene: 'inhib',
    fig: "Tốc độ theo [S] và hai chất ức chế",
  },
  {
    kicker: '3.3', title: "Năng lượng tế bào", sub: "ATP chi trả cho những gì không tự xảy ra",
    body: `
      <p class="lede">Sự sống có trật tự, và trật tự không tự duy trì. Hệ sống cần <b>nguồn năng lượng liên tục</b>; năng lượng được truyền qua các con đường nối tiếp và một phần mất đi dưới dạng nhiệt ở mỗi bước.</p>
      <p>Điều này không vi phạm định luật hai của nhiệt động lực học: tế bào trở nên trật tự hơn trong khi môi trường xung quanh trở nên mất trật tự hơn, với nhiệt và các phân tử đơn giản hơn (CO<sub>2</sub>, H<sub>2</sub>O) được giải phóng. Khi nguồn năng lượng ngừng, trật tự mất đi và sinh vật chết.</p>
      <p>Phản ứng có Δ<i>G</i> &lt; 0 giải phóng năng lượng (<b>tỏa năng lượng</b>) và có thể tự xảy ra. Phản ứng có Δ<i>G</i> &gt; 0 cần năng lượng (<b>thu năng lượng</b>). Tế bào thực hiện phản ứng thu năng lượng bằng cách <b>ghép</b> nó với một phản ứng tỏa năng lượng, thường là sự thủy phân <b>ATP</b>.</p>
      <p><b>Ví dụ.</b> Tạo glutamine từ glutamate và ammonia:</p>
      <table class="data">
        <tr><th>phản ứng</th><th>Δ<i>G</i> (kJ/mol)</th></tr>
        <tr><td>glutamate + NH<sub>3</sub> → glutamine</td><td>+${M.COUPLE.glu}</td></tr>
        <tr><td>ATP + H<sub>2</sub>O → ADP + P<sub>i</sub></td><td>${f(M.COUPLE.atp)}</td></tr>
        <tr><td>phản ứng ghép</td><td>${M.COUPLE.glu} + (${f(M.COUPLE.atp)}) = ${f(M.COUPLE_NET)}</td></tr>
      </table>
      <p>Sự ghép này diễn ra qua hóa học: ATP chuyển nhóm phosphate cuối cho glutamate, glutamate đã phosphoryl hóa kém bền hơn và phản ứng với NH<sub>3</sub>, rồi nhóm phosphate rời ra. Cặp phản ứng này có Δ<i>G</i> &lt; 0 nên xảy ra được.</p>`,
    cam: { target: [ST.couple, 0.0, 0], az: 0, el: 3, dist: 42 }, lit: 'barNet', look: {}, scene: 'couple',
    fig: "Sự ghép: ATP thúc đẩy tổng hợp glutamine",
  },
  {
    kicker: '3.4', title: "Pha sáng", sub: "ánh sáng, chuỗi electron và građien proton",
    body: `
      <p class="lede">Trong màng thylakoid của lục lạp, năng lượng ánh sáng được chuyển thành năng lượng hóa học của ATP và NADPH.</p>
      <p><b>Thu ánh sáng.</b> Diệp lục trong <b>quang hệ II</b> và <b>quang hệ I</b> hấp thụ ánh sáng, làm electron được kích thích lên mức năng lượng cao hơn. Các sắc tố khác (diệp lục <i>b</i>, carotenoid) hấp thụ các bước sóng khác và truyền năng lượng đi; sự đa dạng phân tử này mở rộng dải ánh sáng mà thực vật dùng được.</p>
      <p><b>Chuỗi truyền electron.</b> Các electron bị kích thích rời PS II và đi qua các chất mang đến PS I, nơi chúng được kích thích lại, rồi đến NADP<sup>+</sup>, tạo ra <b>NADPH</b>. PS II bù electron bằng cách tách nước: 2 H<sub>2</sub>O → 4 H<sup>+</sup> + 4 e<sup>−</sup> + O<sub>2</sub>. Đó là nguồn gốc của O<sub>2</sub>.</p>
      <p><b>Thẩm thấu hóa học.</b> Năng lượng của electron bơm H<sup>+</sup> vào khoang thylakoid, và sự tách nước bổ sung thêm ở đó. Khoang trong đạt khoảng pH ${M.PH_THY.lumen}, chất nền khoảng pH ${M.PH_THY.stroma}: bên trong có nhiều H<sup>+</sup> hơn ${M.PH_FOLD.toLocaleString('en')} lần. H<sup>+</sup> chỉ có thể chảy ngược ra ngoài qua <b>ATP synthase</b>; dòng chảy làm quay rotor của nó, và chuyển động quay tạo ra ATP từ ADP và P<sub>i</sub> ở phía chất nền.</p>
      <p>Quang hợp tiến hóa lần đầu ở sinh vật nhân sơ (vi khuẩn lam), O<sub>2</sub> của chúng đã làm thay đổi khí quyển Trái Đất; lục lạp có nguồn gốc từ một tế bào như vậy.</p>`,
    cam: { target: [ST.light, -0.4, 0], az: -12, el: 8, dist: 44 }, lit: 'eT', look: {}, scene: 'light',
    fig: "Màng thylakoid",
  },
  {
    kicker: '3.4', title: "Chu trình Calvin", sub: "carbon được cố định thành đường",
    body: `
      <p class="lede">Trong chất nền lục lạp, ATP và NADPH từ các phản ứng sáng cung cấp năng lượng cho <b>chu trình Calvin</b>, chu trình tạo đường từ CO<sub>2</sub>.</p>
      <p><b>Cố định.</b> Enzyme rubisco gắn mỗi CO<sub>2</sub> vào một chất nhận 5 carbon (RuBP); sản phẩm tách thành hai phân tử 3 carbon.</p>
      <p><b>Khử.</b> ATP và các electron của NADPH biến chúng thành đường 3 carbon <b>G3P</b>.</p>
      <p><b>Tái tạo.</b> Phần lớn G3P, cùng với thêm ATP, được sắp xếp lại thành chất nhận, nhờ đó chu trình tiếp tục. Phần còn lại rời đi để tạo glucose và các phân tử khác.</p>
      <p><b>Số liệu.</b> Carbon được bảo toàn, nên để xuất ra một G3P 3 carbon, chu trình phải cố định ${Cv.co2} CO<sub>2</sub>:</p>
      <table class="data">
        <tr><th></th><th>CO<sub>2</sub></th><th>ATP</th><th>NADPH</th></tr>
        <tr><td>mỗi G3P</td><td>${Cv.co2}</td><td>${Cv.atpReduce} + ${Cv.atpRegen} = ${M.CALVIN_ATP}</td><td>${Cv.nadph}</td></tr>
        <tr><td>mỗi glucose (2 G3P)</td><td>${M.PER_GLUCOSE.co2}</td><td>${M.PER_GLUCOSE.atp}</td><td>${M.PER_GLUCOSE.nadph}</td></tr>
      </table>
      <p>Các phản ứng sáng và chu trình Calvin phụ thuộc lẫn nhau: chu trình trả lại ADP và NADP<sup>+</sup> để màng nạp lại năng lượng. Trong bóng tối, ATP và NADPH cạn kiệt và chu trình dừng lại. Tên các chất trung gian chỉ có ở đây để theo dõi carbon; kì thi không hỏi về chúng.</p>`,
    cam: { target: [ST.calvin + 0.6, -0.2, 0], az: 0, el: 3, dist: 38 }, lit: 'rubisco', look: {}, scene: 'calvin',
    fig: "Carbon trong chu trình Calvin",
  },
  {
    kicker: '3.5', title: "Đường phân và chu trình Krebs", sub: "phân giải glucose",
    body: `
      <p class="lede">Hô hấp tế bào giải phóng năng lượng trong glucose từng bước. Các giai đoạn đầu tách carbon của nó ra dưới dạng CO<sub>2</sub> và đưa electron của nó lên các chất mang.</p>
      <p><b>Đường phân</b>, diễn ra ở tế bào chất, tách glucose thành hai phân tử <b>pyruvate</b> 3 carbon. Quá trình này dùng ${G.atpIn} ATP và tạo ${G.atpOut}, thu được thuần ${G.atpOut - G.atpIn} ATP, và đưa ${G.nadh} NAD<sup>+</sup> thành NADH. Nó không cần O<sub>2</sub>.</p>
      <p><b>Oxi hóa pyruvate.</b> Pyruvate được vận chuyển vào chất nền ti thể và chuyển thành <b>acetyl-CoA</b>, giải phóng một CO<sub>2</sub> và tạo một NADH.</p>
      <p><b>Chu trình Krebs</b>, diễn ra ở chất nền, oxi hóa nhóm acetyl thành 2 CO<sub>2</sub>, tạo ATP, NADH và FADH<sub>2</sub>. Chu trình quay hai vòng cho mỗi glucose.</p>
      <table class="data">
        <tr><th>mỗi glucose</th><th>ATP</th><th>NADH</th><th>FADH<sub>2</sub></th><th>CO<sub>2</sub></th></tr>
        <tr><td>đường phân</td><td>${G.atpOut - G.atpIn}</td><td>${G.nadh}</td><td>0</td><td>0</td></tr>
        <tr><td>oxi hóa pyruvate</td><td>0</td><td>${M.RESP.oxidation.nadh}</td><td>0</td><td>${M.RESP.oxidation.co2}</td></tr>
        <tr><td>chu trình Krebs</td><td>${K.atp}</td><td>${K.nadh}</td><td>${K.fadh2}</td><td>${K.co2}</td></tr>
        <tr><td>tổng</td><td>${M.SUBSTRATE_ATP}</td><td>${M.NADH_TOTAL}</td><td>${M.FADH2_TOTAL}</td><td>${M.CO2_TOTAL}</td></tr>
      </table>
      <p>Cả sáu carbon của glucose rời đi dưới dạng 6 CO<sub>2</sub> trong phương trình tổng quát. Đến lúc này mới tạo được ${M.SUBSTRATE_ATP} ATP; phần lớn năng lượng nằm trong ${M.NADH_TOTAL + M.FADH2_TOTAL} chất mang đã được nạp.</p>`,
    cam: { target: [ST.krebs - 0.6, 0.4, 0], az: 0, el: 3, dist: 42 }, lit: 'krebs', look: {}, scene: 'krebs',
    fig: "Glucose thành CO₂, tính trên mỗi glucose",
  },
  {
    kicker: '3.5', title: "Phosphoryl hóa oxi hóa", sub: "chuỗi chuyền electron, građien và ATP synthase",
    body: `
      <p class="lede">NADH và FADH<sub>2</sub> chuyển electron của chúng cho <b>chuỗi vận chuyển electron</b> ở màng trong ti thể. Ở sinh vật nhân sơ, chuỗi này nằm ở màng sinh chất.</p>
      <p>Các electron đi từ chất mang này sang chất mang khác, mỗi chất mang giữ chúng chặt hơn, và năng lượng chúng giải phóng bơm H<sup>+</sup> từ chất nền vào khoang giữa hai màng. Ở cuối chuỗi, <b>O<sub>2</sub> là chất nhận electron cuối cùng</b>: nó nhận electron và H<sup>+</sup> rồi trở thành nước. Một số sinh vật nhân sơ dùng chất nhận cuối cùng khác, như sulfate hoặc nitrate.</p>
      <p>Građien đẩy H<sup>+</sup> chảy ngược qua ATP synthase, làm nó quay và tạo ATP: đó là <b>thẩm thấu hóa học</b>, giống như ở lục lạp. Màng trong gấp nếp thành các <b>mào</b> tạo chỗ cho nhiều chuỗi.</p>
      <p><b>Hiệu suất.</b> Khoảng ${M.RESP.perNADH} ATP cho mỗi NADH và ${M.RESP.perFADH2} cho mỗi FADH<sub>2</sub>:</p>
      <div class="eq">${tex(String.raw`${M.NADH_TOTAL}(${M.RESP.perNADH}) + ${M.FADH2_TOTAL}(${M.RESP.perFADH2}) + ${M.SUBSTRATE_ATP} = ${M.ATP_TOTAL}\ \text{ATP}`)}</div>
      <p>Đó là khoảng ${Math.round(M.EFFICIENCY * 100)}% trong ${M.GLUCOSE_KJ} kJ/mol của glucose được giữ lại dưới dạng ATP (${M.ATP_TOTAL} × ${M.ATP_KJ} kJ/mol); phần còn lại là nhiệt. Không có O<sub>2</sub>, chuỗi bị ứ lại và dừng.</p>
      <p><b>Tách cặp.</b> Nếu H<sup>+</sup> rò ngược qua màng mà không đi qua ATP synthase, sự vận chuyển electron vẫn tiếp tục nhưng năng lượng của građien được giải phóng dưới dạng nhiệt. Mô mỡ nâu làm điều này một cách có chủ đích để giữ ấm cho động vật hằng nhiệt.</p>`,
    cam: { target: [ST.etc, 0.6, 0], az: -12, el: 8, dist: 44 }, lit: 'synthM', look: {}, scene: 'etc',
    fig: "Màng trong của ti thể",
  },
  {
    kicker: '3.5', title: "Lên men", sub: "ATP khi không có oxygen",
    body: `
      <p class="lede">Không có O<sub>2</sub>, đường phân vẫn có thể tạo ${M.FERM.atp} ATP cho mỗi glucose, nếu có NAD<sup>+</sup>.</p>
      <p>Đường phân biến NAD<sup>+</sup> thành NADH. Khi không có O<sub>2</sub> để làm trống chuỗi, NADH không thể giải phóng electron ở đó, và tế bào sẽ sớm hết NAD<sup>+</sup>. <b>Lên men</b> tái tạo nó: pyruvate (hoặc một sản phẩm của nó) nhận electron của NADH.</p>
      <table class="data">
        <tr><th></th><th>pyruvate trở thành</th><th>ở đâu</th></tr>
        <tr><td>lên men lactic</td><td>lactate</td><td>tế bào cơ, một số vi khuẩn</td></tr>
        <tr><td>lên men rượu</td><td>ethanol + CO<sub>2</sub></td><td>nấm men, một số vi khuẩn</td></tr>
      </table>
      <p>Bản thân lên men không tạo ATP; nó giữ cho đường phân tiếp tục. Với O<sub>2</sub>, cùng lượng glucose đó cho khoảng ${M.ATP_TOTAL} ATP, gấp ${M.AEROBIC_FOLD} lần. Tế bào lên men phải đốt glucose nhanh hơn nhiều để có cùng lượng ATP.</p>
      <p>Đường phân có ở hầu hết mọi sinh vật và không cần O<sub>2</sub> hay bào quan có màng, bằng chứng cho thấy nó tiến hóa sớm, trước khi có O<sub>2</sub> trong khí quyển.</p>`,
    cam: { target: [ST.ferment - 0.4, 0.2, 0], az: 0, el: 3, dist: 43 }, lit: 'nadLoop', look: {}, scene: 'ferment',
    fig: "Tái tạo NAD⁺",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const syn = s => [["số vòng quay của rotor", (s.c / M.SYN.turn).toFixed(1)], ["ATP được tạo ra", `${M.atpMade(s.c)}`], ["ATP mỗi vòng quay", `${M.SYN.atpPerTurn}`]];
export const PLATES = {
  chloroplast: { text: "Bào quan thực hiện quang hợp ở thực vật và tảo. Bên trong lớp vỏ hai màng, các chồng thylakoid chứa các phản ứng sáng; chất lỏng bao quanh chúng, tức chất nền (stroma), chứa chu trình Calvin.", facts: () => [['makes', "glucose, O₂"], ['uses', "ánh sáng, CO₂, H₂O"]] },
  mitochondrion: { text: "Bào quan thực hiện hô hấp hiếu khí. Chu trình Krebs diễn ra ở chất nền; chuỗi truyền electron và ATP synthase nằm trên màng trong gấp nếp.", facts: () => [['makes', "ATP, CO₂, H₂O"], ['uses', "glucose, O₂"], ["ATP trên mỗi glucose", `about ${M.ATP_TOTAL}`]] },
  sun: { text: "Ánh sáng là nguồn năng lượng đầu vào. Nó không được tái chế: năng lượng cuối cùng thành nhiệt, nên vòng tuần hoàn cần ánh sáng liên tục.", facts: () => [] },
  fuel: { text: "Sản phẩm của quang hợp là chất phản ứng của hô hấp.", facts: () => [['equation', "C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O"]] },
  exhaust: { text: "Sản phẩm của hô hấp là chất phản ứng của quang hợp. Các nguyên tử carbon đi vòng quanh chu trình.", facts: () => [] },
  atpOpen: { text: "Hô hấp giữ lại một phần năng lượng của glucose dưới dạng ATP, mà tế bào dùng cho các hoạt động: xây dựng phân tử, bơm ion, vận động.", facts: () => [["được giữ lại dưới dạng ATP", `khoảng ${Math.round(M.EFFICIENCY * 100)}%`]] },
  enzyme: { text: "Một protein cuộn gấp thành hình dạng có một khe lõm. Nó không bị tiêu hao: sau mỗi phản ứng, nó lại nhận một cơ chất khác.", facts: s => [['now', M.enzStage(M.enzU(s.c))], ["số phản ứng được xúc tác", `${M.turnovers(s.c)}`]] },
  site: { text: "Trung tâm hoạt động: một khe lõm có hình dạng và điện tích của các chuỗi bên khớp với cơ chất. Khi cơ chất gắn vào, nó khép nhẹ lại quanh cơ chất (khớp cảm ứng).", facts: s => [['now', M.enzStage(M.enzU(s.c))]] },
  substrate: { text: "Cơ chất gắn vào, bị căng, rồi tách thành hai sản phẩm, chúng rời khỏi trung tâm hoạt động.", facts: s => [['now', M.enzStage(M.enzU(s.c))]] },
  wrong: { text: "Phân tử có hình dạng và điện tích không phù hợp thì không gắn được, nên enzyme không tác dụng lên nó. Đó là tính đặc hiệu.", facts: () => [] },
  uncat: { text: "Khi không có enzyme, các phân tử phải vượt qua một rào cản cao; mỗi lần chỉ có ít phân tử đủ năng lượng, nên phản ứng chậm.", facts: () => [['Eₐ', `${P.Ea} kJ/mol`]] },
  cat: { text: "Khi có enzyme, rào cản thấp hơn, nên mỗi giây có nhiều phân tử vượt qua hơn. Trạng thái đầu và cuối không đổi.", facts: () => [['Eₐ', `${P.EaCat} kJ/mol`], ["nhanh hơn", sci(M.SPEEDUP).replace(/<\/?sup>/g, '')]] },
  dG: { text: "Biến thiên năng lượng tự do từ chất phản ứng đến sản phẩm. Giá trị âm: phản ứng giải phóng năng lượng. Enzyme không làm thay đổi nó.", facts: () => [['ΔG', `${f(P.dG, 0)} kJ/mol`]] },
  tempCurve: { text: "Dưới nhiệt độ tối ưu, càng nóng thì va chạm càng nhanh; trên nhiệt độ tối ưu, enzyme bị biến tính và tốc độ giảm mạnh.", facts: s => { const T = M.tempT(s.c); return [['T', `${T.toFixed(1)} °C`], ['rate', `${M.rateT(T).toFixed(2)} so với mức tối đa`], ['optimum', `${Math.round(M.T_OPT)} °C`]]; } },
  denature: { text: "Nhiệt làm đứt các liên kết yếu giữ các nếp gấp của protein. Trung tâm hoạt động mất hình dạng và không còn gắn được cơ chất.", facts: s => { const T = M.tempT(s.c); return [['T', `${T.toFixed(1)} °C`], ['state', T > M.TEMP.Tm ? 'denaturing' : 'folded']]; } },
  pepsin: { text: "Một enzyme tiêu hóa protein ở dạ dày, nơi pH khoảng 2.", facts: s => { const p = M.phX(s.c); return [['pH', p.toFixed(1)], ['rate', M.ratePH(p, M.PH.pepsin).toFixed(2)]]; } },
  trypsin: { text: "Một enzyme tiêu hóa protein ở ruột non, nơi pH khoảng 8.", facts: s => { const p = M.phX(s.c); return [['pH', p.toFixed(1)], ['rate', M.ratePH(p, M.PH.trypsin).toFixed(2)]]; } },
  mmNone: { text: "Khi không có chất ức chế, tốc độ tăng theo [S] rồi chững lại khi các trung tâm hoạt động đã đầy.", facts: s => { const S = M.inhS(s.c); return [['[S]', `${S.toFixed(1)} mM`], ['rate', `${M.vNone(S).toFixed(2)} μmol/min`]]; } },
  mmComp: { text: "Chất ức chế cạnh tranh: chậm hơn khi [S] thấp, nhưng khi [S] cao thì cơ chất chiếm được các trung tâm hoạt động và tốc độ tiến tới cùng giá trị Vmax.", facts: s => { const S = M.inhS(s.c); return [['[S]', `${S.toFixed(1)} mM`], ['rate', `${M.vComp(S).toFixed(2)} μmol/min`]]; } },
  mmNon: { text: "Chất ức chế không cạnh tranh: một phần enzyme bị vô hiệu hóa dù [S] là bao nhiêu, nên mức cực đại thấp hơn.", facts: s => { const S = M.inhS(s.c); return [['[S]', `${S.toFixed(1)} mM`], ['rate', `${M.vNon(S).toFixed(2)} μmol/min`], ["Vmax", `${M.MM.VmaxNon} μmol/min`]]; } },
  compEnz: { text: "Chất ức chế giống cơ chất và chiếm trung tâm hoạt động. Khi nó rời ra, một cơ chất có thể vào: hai bên cạnh tranh nhau.", facts: () => [] },
  nonEnz: { text: "Chất ức chế gắn vào một vị trí dị lập thể, cách xa trung tâm hoạt động, và enzyme đổi hình dạng. Cơ chất không còn khớp nữa.", facts: () => [] },
  atp: { text: "Adenosine triphosphate. Ba nhóm phosphate của nó đẩy nhau; chuyển nhóm cuối sang một phân tử khác sẽ giải phóng năng lượng.", facts: s => [['now', M.coupleStage(M.coupleU(s.c))], ["ATP → ADP + Pᵢ", `${f(M.COUPLE.atp)} kJ/mol`]] },
  glu: { text: "Glutamate nhận nhóm phosphate của ATP; sau đó ammonia thay thế nó, tạo thành glutamine.", facts: s => [['now', M.coupleStage(M.coupleU(s.c))]] },
  barGlu: { text: "Tự nó, phản ứng cần năng lượng (ΔG > 0) và không xảy ra.", facts: () => [['ΔG', `+${M.COUPLE.glu} kJ/mol`]] },
  barAtp: { text: "Thủy phân ATP giải phóng năng lượng (ΔG < 0).", facts: () => [['ΔG', `${f(M.COUPLE.atp)} kJ/mol`]] },
  barNet: { text: "Khi ghép đôi, các giá trị ΔG cộng lại. Tổng là số âm, nên phản ứng ghép đôi xảy ra.", facts: () => [['ΔG', `${M.COUPLE.glu} + (${f(M.COUPLE.atp)}) = ${f(M.COUPLE_NET)} kJ/mol`]] },
  membT: { text: "Màng thylakoid: một lớp kép phospholipid mà H⁺ không thể đi qua, trừ qua ATP synthase. Nhờ vậy mới hình thành được građien.", facts: () => [["pH xoang thylakoid", `≈ ${M.PH_THY.lumen}`], ["pH chất nền lục lạp", `≈ ${M.PH_THY.stroma}`]] },
  psii: { text: "Photosystem II: các sắc tố hấp thụ ánh sáng và kích thích các electron, chúng rời đi vào chuỗi truyền. Nó lấy lại electron từ nước, giải phóng O₂ và H⁺ vào khoang thylakoid.", facts: () => [['gives', "electron được kích thích, O₂, H⁺"]] },
  cyt: { text: "Phức hệ cytochrome chuyển electron từ PS II đến PS I và dùng năng lượng của chúng để bơm H⁺ vào khoang thylakoid.", facts: () => [] },
  psi: { text: "Photosystem I hấp thụ ánh sáng lần nữa và kích thích lại các electron, đủ để khử NADP⁺.", facts: () => [] },
  ndpr: { text: "NADP⁺ reductase gắn hai electron và một H⁺ vào NADP⁺, tạo NADPH ở phía chất nền.", facts: () => [] },
  synthT: { text: "ATP synthase: H⁺ chảy xuôi građien của chúng, từ khoang thylakoid sang chất nền, làm quay rotor; trục quay tạo ATP ở phần đầu.", facts: syn },
  eT: { text: "Electron từ nước: được ánh sáng kích thích ở PS II, đi dọc chuỗi, được kích thích lần nữa ở PS I, rồi đến NADP⁺.", facts: () => [['from', 'H₂O'], ['to', "NADP⁺ → NADPH"]] },
  hT: { text: "H⁺ tích tụ trong khoang thylakoid, từ bơm cytochrome và từ sự quang phân nước. Chúng chỉ có thể quay lại qua ATP synthase.", facts: () => [["nhiều H⁺ hơn trong xoang thylakoid", `${M.PH_FOLD.toLocaleString('en')}×`]] },
  photons: { text: "Ánh sáng được chlorophyll và các sắc tố phụ hấp thụ.", facts: () => [] },
  waterT: { text: "PS II tách nước để bù lại các electron đã mất. O₂ do quang hợp giải phóng đến từ nước, không phải từ CO₂.", facts: () => [["2 H₂O →", "4 H⁺ + 4 e⁻ + O₂"]] },
  nadphT: { text: "NADPH, chất mang electron dạng khử, cùng với ATP đi đến chu trình Calvin.", facts: () => [] },
  cycle: { text: "Chu trình Calvin ở chất nền. Các khung carbon đi vòng quanh: chất nhận 5 carbon nhận CO₂, trở thành đường 3 carbon, rồi được tái tạo.", facts: () => [["trên mỗi G3P", `${Cv.co2} CO₂, ${M.CALVIN_ATP} ATP, ${Cv.nadph} NADPH`]] },
  rubisco: { text: "Rubisco cố định CO₂: nó gắn CO₂ vào chất nhận 5 carbon. Có lẽ đây là protein dồi dào nhất trên Trái Đất.", facts: () => [] },
  co2in: { text: "CO₂ từ không khí, qua khí khổng, vào chất nền.", facts: () => [["trên mỗi glucose", `${M.PER_GLUCOSE.co2}`]] },
  energyIn: { text: "ATP và NADPH từ các phản ứng sáng cung cấp năng lượng cho quá trình khử và tái tạo.", facts: () => [["ATP trên mỗi glucose", `${M.PER_GLUCOSE.atp}`], ["NADPH trên mỗi glucose", `${M.PER_GLUCOSE.nadph}`]] },
  g3p: { text: "G3P: đường ba carbon mà chu trình xuất ra. Hai phân tử tạo một glucose; nó cũng tạo sucrose, tinh bột, amino acid và lipid.", facts: () => [] },
  membK: { text: "Màng ngoài và màng trong của ti thể. Pyruvate được vận chuyển qua cả hai màng vào chất nền.", facts: () => [] },
  glycolysis: { text: "Đường phân tách glucose (6 C) thành hai pyruvate (mỗi phân tử 3 C) trong tế bào chất: dùng 2 ATP, tạo 4, cùng 2 NADH.", facts: s => { const v = M.respTally(M.respU(s.c)); return [["ATP thực thu cho đến nay", `${v.atp}`], ["NADH cho đến nay", `${v.nadh}`]]; } },
  oxid: { text: "Mỗi pyruvate mất một carbon dưới dạng CO₂, và nhóm acetyl 2 carbon còn lại đi vào chu trình Krebs dưới dạng acetyl-CoA.", facts: () => [["trên mỗi glucose", "2 CO₂, 2 NADH"]] },
  krebs: { text: "Nhóm acetyl kết hợp với chất nhận 4 carbon; qua một vòng, hai carbon thoát ra dưới dạng CO₂ và chất nhận được tái tạo. Một lần cho mỗi acetyl-CoA, hai lần cho mỗi glucose.", facts: s => { const v = M.respTally(M.respU(s.c)); return [["ATP cho đến nay", `${v.atp}`], ["NADH cho đến nay", `${v.nadh}`], ["FADH₂ cho đến nay", `${v.fadh2}`], ["CO₂ cho đến nay", `${v.co2}`]]; } },
  membM: { text: "Màng trong ti thể, không cho H⁺ đi qua trừ qua ATP synthase.", facts: () => [] },
  cI: { text: "Phức hệ I nhận hai electron từ NADH và bơm H⁺ ra khỏi chất nền.", facts: () => [] },
  cII: { text: "Phức hệ II nhận electron từ FADH₂ nhưng không bơm H⁺, vì vậy FADH₂ cho ít ATP hơn NADH.", facts: () => [["ATP trên mỗi FADH₂", `≈ ${M.RESP.perFADH2}`], ["ATP trên mỗi NADH", `≈ ${M.RESP.perNADH}`]] },
  cIII: { text: "Phức hệ III chuyển tiếp electron và bơm H⁺.", facts: () => [] },
  cIV: { text: "Phức hệ IV chuyển electron cho O₂, chất này kết hợp với H⁺ tạo thành nước, và bơm H⁺. Cyanide ức chế nó, và cả chuỗi dừng lại.", facts: () => [] },
  synthM: { text: "ATP synthase: H⁺ chảy ngược vào chất nền làm quay rotor, và phần đầu tạo ATP từ ADP và Pᵢ.", facts: syn },
  eM: { text: "Electron từ NADH (ở phức hệ I) và FADH₂ (ở phức hệ II), đi dọc chuỗi đến O₂.", facts: () => [] },
  hM: { text: "H⁺ được bơm vào khoang gian màng. Việc chúng quay lại qua ATP synthase tạo ra phần lớn ATP của tế bào.", facts: () => [] },
  oxygen: { text: "O₂ là chất nhận electron cuối cùng. Không có nó, electron không có nơi để đi, chuỗi bị ứ lại, và việc bơm dừng.", facts: () => [] },
  nadhM: { text: "Các chất mang đã nạp electron từ đường phân, oxy hóa pyruvate và chu trình Krebs.", facts: () => [["NADH trên mỗi glucose", `${M.NADH_TOTAL}`], ["FADH₂ trên mỗi glucose", `${M.FADH2_TOTAL}`]] },
  mitoM: { text: "Màng ở trên là một mảng nhỏ của một mào ti thể.", facts: () => [] },
  fermGly: { text: "Đường phân vẫn diễn ra khi không có O₂, tạo 2 ATP trên mỗi glucose, miễn là còn NAD⁺.", facts: () => [["ATP trên mỗi glucose", `${M.FERM.atp}`]] },
  fermStation: { text: "Lên men: pyruvate nhận electron của NADH, trở thành lactate (hoặc, ở nấm men, ethanol và CO₂).", facts: () => [["ATP được tạo ra ở đây", '0']] },
  nadLoop: { text: "Cùng những phân tử NAD⁺ đó đi vòng quanh: được nạp trong đường phân, được làm trống trong lên men. Không có vòng này, đường phân sẽ dừng.", facts: () => [] },
  yieldBars: { text: "ATP trên mỗi glucose, so sánh lên men với hô hấp hiếu khí.", facts: () => [['fermentation', `${M.FERM.atp}`], ['aerobic', `≈ ${M.ATP_TOTAL}`], ['ratio', `${M.AEROBIC_FOLD}×`]] },
};
