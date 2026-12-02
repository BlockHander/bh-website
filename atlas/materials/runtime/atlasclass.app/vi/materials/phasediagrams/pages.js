// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const pc = x => f(x * 100, 0) + '%';
const C = M.CUNI, P = M.PBSN, X = M.PBSN_EX, F = M.FEC;

export const PAGES = [
  {
    kicker: "Chương 5", title: "Giản đồ pha", sub: "quy tắc đòn bẩy, eutectic và thép",
    body: `
      <p class="lede">Nấu chảy đồng và niken cùng nhau rồi làm nguội. Trong một lúc, nồi chứa cả chất rắn lẫn chất lỏng, và chúng không có cùng thành phần. Giản đồ pha cho biết chính xác có gì ở đó.</p>
      <p>Hình làm nguội một hợp kim đồng–niken. Điểm của nó (màu đỏ) đi xuống qua giản đồ; khi băng vào vùng giữa, các hạt rắn xuất hiện trong chất lỏng (hình đĩa bên phải, nhìn qua kính hiển vi) và lớn lên cho đến khi hết chất lỏng.</p>
      <p><b>Giản đồ pha</b> là bản đồ cho biết những pha nào bền ở mỗi nhiệt độ và thành phần. Từ đó bạn đọc được những pha nào có mặt, mỗi pha gồm những gì, và mỗi pha có bao nhiêu. Ba câu trả lời đó quyết định tổ chức vi mô, và tổ chức vi mô quyết định tính chất. Chương này đọc ba giản đồ: một hợp kim trộn lẫn hoàn toàn (đồng–niken), một hợp kim có eutectic (chì–thiếc, hàn thiếc), và quan trọng nhất trong tất cả, sắt–cacbon, giản đồ của thép.</p>`,
    cam: { target: [ST.cuni + 0.4, 0, 0], az: 0, el: 4, dist: 45 }, lit: 'micro', look: {}, scene: 'cuni',
    fig: "Một hợp kim nguội đi qua giản đồ pha",
  },
  {
    kicker: '5.1', title: "Các pha và độ hòa tan", sub: "hòa tan được bao nhiêu, và pha là gì",
    body: `
      <p class="lede">Khuấy đường vào nước thì lúc đầu nó tan hết. Qua một điểm nào đó, phần đường thừa nằm dưới đáy. Điểm đó là <b>giới hạn hòa tan</b>.</p>
      <p><b>Cấu tử</b> là một chất tinh khiết tạo nên hợp kim (đồng và niken; đường và nước). <b>Pha</b> là một phần đồng nhất của hệ, có cùng cấu trúc và thành phần ở mọi nơi, được ngăn cách với các pha khác bằng một ranh giới. Siro là một pha; siro có đường rắn ở đáy là hai pha.</p>
      <p>Giới hạn hòa tan phụ thuộc vào nhiệt độ. Sucrose trong nước hòa tan đến ${f(M.SUGAR20, 1)} wt% ở 20 °C và ${f(M.wtPct(M.SUGAR.at(-1)[1]), 1)} wt% ở 100 °C (đường màu đỏ). Hình làm nguội một hỗn hợp 72 wt%: trên đường này nó hoàn toàn là siro, và khi nguội xuống dưới khoảng ${f(M.SUGAR_72, 0)} °C, đường rắn tách ra.</p>
      <p>Một hệ ở trạng thái <b>cân bằng</b> khi năng lượng tự do của nó thấp nhất có thể và không có gì thay đổi theo thời gian. Giản đồ pha cho thấy trạng thái cân bằng; gia công thực tế thường diễn ra quá nhanh để đạt tới nó, một điểm sẽ quay lại với thép ở 5.9.</p>`,
    cam: { target: [ST.sugar - 2.6, 0, 0], az: 0, el: 4, dist: 35 }, lit: 'limit', look: {}, scene: 'sugar',
    fig: "Giới hạn hòa tan của đường trong nước",
  },
  {
    kicker: '5.2', title: "Hệ đồng hình", sub: "đồng và niken trộn lẫn với mọi tỉ lệ",
    body: `
      <p class="lede">Đồng và niken hòa tan hoàn toàn vào nhau, cả ở dạng lỏng lẫn dạng rắn. Cả hai đều là FCC, nguyên tử của chúng có kích thước gần bằng nhau, và độ âm điện và hóa trị của chúng gần nhau (các quy tắc Hume-Rothery ở Chương 2). Một giản đồ như của chúng, với một pha rắn trên toàn khoảng thành phần, là <b>đồng hình</b>.</p>
      <p>Nhiệt độ chạy dọc theo cạnh, thành phần chạy dọc phía dưới, từ đồng nguyên chất (nóng chảy ở ${C.tmCu} °C) đến niken nguyên chất (${C.tmNi} °C). Hai đường chia nó ra:</p>
      <ul><li>trên <b>đường lỏng</b>, hợp kim hoàn toàn lỏng, L;</li>
        <li>dưới <b>đường rắn</b>, nó hoàn toàn rắn α, một dung dịch rắn thay thế;</li>
        <li>giữa hai đường (màu đỏ), rắn và lỏng cùng tồn tại: α + L.</li></ul>
      <p>Kim loại nguyên chất nóng chảy ở một nhiệt độ; hợp kim nóng chảy trong một khoảng. Hợp kim ${C.c0} wt% Ni trong hình bắt đầu đông đặc ở khoảng ${f(M.CUNI_TL, 0)} °C, nơi nó gặp đường lỏng, và rắn hoàn toàn ở khoảng ${f(M.CUNI_TS, 0)} °C, tại đường rắn.</p>
      <p>Khi làm nguội chậm, mỗi hạt làm đều thành phần của nó bằng khuếch tán khi lớn lên. Khi làm nguội nhanh, tâm các hạt giàu niken hơn rìa của chúng: một cấu trúc <b>phân tách (cored)</b>, có thể nóng chảy sớm ở các biên khi nung lại.</p>`,
    cam: { target: [ST.cuni + 0.4, 0, 0], az: 0, el: 4, dist: 45 }, lit: 'lines', look: {}, scene: 'cuni',
    fig: "Giản đồ pha đồng–niken",
  },
  {
    kicker: '5.3', title: "Quy tắc đòn bẩy", sub: "mỗi pha gồm những gì, và mỗi pha có bao nhiêu",
    body: `
      <p class="lede">Trong vùng một pha, câu trả lời đơn giản: pha có thành phần của hợp kim. Trong vùng hai pha, hãy vẽ một <b>đường nối</b>.</p>
      <p>Đường nối là đường nằm ngang tại nhiệt độ đang xét, cắt ngang vùng hai pha. Tại chỗ nó gặp các ranh giới ở hai bên, đọc thành phần của hai pha (màu xanh). Với hợp kim ${C.c0} wt% Ni ở ${C.tie} °C, chất lỏng chứa <i>C</i><sub>L</sub> = ${C.cL} wt% Ni và chất rắn <i>C</i><sub>α</sub> = ${C.cA} wt% Ni.</p>
      <p>Lượng của mỗi pha suy ra từ <b>quy tắc đòn bẩy</b>. Coi đường nối là một đòn bẩy cân bằng tại thành phần <i>C</i><sub>0</sub> của hợp kim: phần của mỗi pha là chiều dài của cánh tay đòn ở phía <i>đối diện</i>, chia cho toàn bộ chiều dài.</p>
      <div class="eq">${tex(String.raw`W_L = \frac{C_\alpha - C_0}{C_\alpha - C_L} = \frac{${C.cA} - ${C.c0}}{${C.cA} - ${C.cL}} = ${f(M.CUNI_W.a)},\qquad W_\alpha = \frac{C_0 - C_L}{C_\alpha - C_L} = ${f(M.CUNI_W.b)}`)}</div>
      <p>Vậy ở ${C.tie} °C hợp kim có ${pc(M.CUNI_W.a)} lỏng và ${pc(M.CUNI_W.b)} rắn, theo khối lượng. Quy tắc này suy ra từ sự bảo toàn từng nguyên tố: lượng niken trong hai pha phải cộng lại bằng lượng niken trong hợp kim.</p>`,
    cam: { target: [ST.cuni - 2.6, 0, 0], az: 0, el: 4, dist: 26 }, lit: 'tie', look: {}, scene: 'cuni',
    fig: "Một đường nối ở 1250 °C",
  },
  {
    kicker: '5.4', title: "Hệ eutectic hai cấu tử", sub: "chì và thiếc, và thiếc hàn",
    body: `
      <p class="lede">Chì và thiếc không trộn lẫn hoàn toàn ở thể rắn. Chì hòa tan một ít thiếc (pha α), thiếc hòa tan một ít chì (β), và ở giữa chất rắn là hỗn hợp của hai pha.</p>
      <p>Giản đồ chì–thiếc có ba vùng một pha (L, α, β) và ba vùng hai pha (α + L, β + L, α + β). Các đường <b>solvus</b> giới hạn lượng mà mỗi chất rắn hòa tan được: α chứa nhiều nhất ${P.aMax} wt% Sn, ở ${P.tE} °C, và ít hơn khi nguội đi.</p>
      <p>Các đường lỏng đi xuống từ cả hai điểm nóng chảy (chì ${P.tmPb} °C, thiếc ${P.tmSn} °C) và gặp nhau tại <b>điểm eutectic</b> (màu đỏ), ${P.cE} wt% Sn và ${P.tE} °C. Chất lỏng có thành phần đó đông đặc ở một nhiệt độ, thấp hơn của cả hai kim loại, thành cả hai chất rắn cùng lúc:</p>
      <div class="eq">${tex(String.raw`L\,(${P.cE}\ \text{wt\% Sn}) \;\xrightarrow{\text{cooling}}\; \alpha\,(${P.aMax}\ \text{wt\% Sn}) + \beta\,(${P.bMax}\ \text{wt\% Sn})`)}</div>
      <p>Điểm nóng chảy thấp và dứt khoát đó là lí do thiếc hàn chì–thiếc được làm gần thành phần eutectic.</p>
      <p><b>Ví dụ.</b> Một hợp kim ${X.c0} wt% Sn ở ${X.t} °C nằm trong vùng α + β. Đường nối cho <i>C</i><sub>α</sub> = ${X.cA} và <i>C</i><sub>β</sub> = ${X.cB} wt% Sn, nên</p>
      <div class="eq">${tex(String.raw`W_\alpha = \frac{${X.cB} - ${X.c0}}{${X.cB} - ${X.cA}} = ${f(M.PBSN_W.a)},\qquad W_\beta = \frac{${X.c0} - ${X.cA}}{${X.cB} - ${X.cA}} = ${f(M.PBSN_W.b)}`)}</div>`,
    cam: { target: [ST.pbsn - 2.6, 0, 0], az: 0, el: 4, dist: 26 }, lit: 'eutectic', look: {}, scene: 'pbsn',
    fig: "Giản đồ pha chì–thiếc",
  },
  {
    kicker: '5.5', title: "Tổ chức vi mô eutectic", sub: "các lớp, và các hạt sơ cấp",
    body: `
      <p class="lede">Tại eutectic, chất lỏng thành hai chất rắn có thành phần rất khác nhau cùng một lúc. Nguyên tử chì và thiếc chỉ phải di chuyển một quãng ngắn, nên hai chất rắn lớn lên cạnh nhau thành các lớp mỏng xen kẽ: <b>cấu trúc eutectic</b>.</p>
      <p>Một hợp kim có ít thiếc hơn eutectic (<b>trước eutectic</b>) nguội đi theo cách khác. Hãy theo dõi hợp kim ${X.c0} wt% Sn trong hình:</p>
      <ul><li>trên khoảng ${f(M.liqA(X.c0), 0)} °C nó hoàn toàn lỏng;</li>
        <li>khi băng qua đường lỏng, các hạt α bắt đầu hình thành (màu đỏ). Khi chúng lớn lên, chất lỏng quanh chúng giàu thiếc hơn, trượt xuống dọc đường lỏng về phía eutectic;</li>
        <li>ngay trên ${P.tE} °C, chất lỏng còn lại có thành phần eutectic, và tại ${P.tE} °C nó đông đặc hết thành các lớp α và β.</li></ul>
      <p>Kết quả là <b>α sơ cấp</b> (còn gọi là α tiền eutectic) bao quanh bởi eutectic. Quy tắc đòn bẩy ngay trên nhiệt độ eutectic cho các lượng, dùng ${P.aMax} và ${P.cE} wt% Sn làm hai đầu:</p>
      <div class="eq">${tex(String.raw`W_{\alpha'} = \frac{${P.cE} - ${X.c0}}{${P.cE} - ${P.aMax}} = ${f(M.PBSN_PRIMARY)},\qquad W_e = \frac{${X.c0} - ${P.aMax}}{${P.cE} - ${P.aMax}} = ${f(M.PBSN_EUT)}`)}</div>
      <p>Một hợp kim giàu thiếc hơn eutectic (<b>sau eutectic</b>) cũng diễn ra tương tự với β sơ cấp.</p>`,
    cam: { target: [ST.pbsn + 3.5, 0, 0], az: 0, el: 4, dist: 26 }, lit: 'pbsnmicro', look: {}, scene: 'pbsn',
    fig: "α sơ cấp trong eutectic",
  },
  {
    kicker: '5.6', title: "Hệ sắt–cacbon", sub: "ferrite, austenite và xementit",
    body: `
      <p class="lede">Thép và gang là sắt có cacbon. Giản đồ pha của chúng là giản đồ quan trọng nhất trong kĩ thuật.</p>
      <p>Sắt nguyên chất đổi cấu trúc tinh thể khi nóng lên: <b>ferrite</b> BCC (α) đến ${F.a3Fe} °C, <b>austenite</b> FCC (γ) đến ${F.d} °C, rồi lại là δ-ferrite BCC cho đến điểm nóng chảy, ${F.tmFe} °C. Cacbon nằm vào các khe giữa các nguyên tử sắt (xen kẽ), tốt hơn nhiều trong austenite FCC (đến ${F.gMax} wt% C, ở ${F.tEt} °C) so với trong ferrite BCC (nhiều nhất ${F.aMax} wt%, ở ${F.tEd} °C).</p>
      <p>Cacbon vượt quá lượng sắt hòa tan được tạo thành <b>xementit</b>, cacbua sắt Fe<sub>3</sub>C, ${F.cFe3C} wt% C: rất cứng và giòn. Giản đồ được vẽ từ sắt nguyên chất đến Fe<sub>3</sub>C, và có hai điểm bất biến:</p>
      <ul><li>một <b>eutectic</b> tại ${F.cEt} wt% C và ${F.tEt} °C: L → γ + Fe<sub>3</sub>C;</li>
        <li>một <b>eutectoid</b> (màu đỏ) tại ${F.cEd} wt% C và ${F.tEd} °C: γ → α + Fe<sub>3</sub>C. Ở đây một chất <i>rắn</i> biến thành hai chất rắn khác.</li></ul>
      <p>Hợp kim sắt có đến ${F.gMax} wt% C là <b>thép</b> (hầu hết có dưới 1 wt%); từ ${F.gMax} đến ${F.cFe3C} wt% C chúng là <b>gang</b>.</p>`,
    cam: { target: [ST.fec - 2.7, 0, 0], az: 0, el: 4, dist: 28 }, lit: 'eutectoid', look: {}, scene: 'fec',
    fig: "Giản đồ pha sắt–cacbua sắt",
  },
  {
    kicker: '5.7', title: "Pearlite", sub: "phản ứng eutectoid trong thép",
    body: `
      <p class="lede">Làm nguội một loại thép có đúng ${F.cEd} wt% C qua ${F.tEd} °C thì austenite của nó biến thành hai pha cùng lúc, dưới dạng các tấm.</p>
      <p>Austenite có ${F.cEd} wt% C biến thành ferrite gần như không có cacbon (${F.aMax} wt%) và xementit có ${F.cFe3C} wt%. Cacbon phải tự phân chia lại, và nó làm vậy bằng những bước nhảy ngắn ở mặt đầu phát triển: các tấm ferrite (màu giấy) và xementit (màu đỏ) xen kẽ lớn lên cùng nhau vào trong austenite. Cấu trúc dạng lớp đó là <b>pearlite</b>; dưới kính hiển vi nó lấp lánh như xà cừ.</p>
      <p>Quy tắc đòn bẩy qua điểm eutectoid cho biết thành phần của nó:</p>
      <div class="eq">${tex(String.raw`W_{\text{Fe}_3\text{C}} = \frac{${F.cEd} - ${F.aMax}}{${F.cFe3C} - ${F.aMax}} = ${f(M.PEARL_C)},\qquad W_\alpha = ${f(1 - M.PEARL_C)}`)}</div>
      <p>Khoảng ${pc(1 - M.PEARL_C)} là ferrite, nên các tấm ferrite dày gấp khoảng tám lần các tấm xementit. Pearlite kết hợp ferrite dẻo với xementit cứng: bền hơn ferrite, dẻo hơn xementit. Làm nguội chậm thì tạo các tấm dày (pearlite thô); nhanh hơn thì tạo các tấm mỏng (pearlite mịn), bền hơn và cứng hơn.</p>`,
    cam: { target: [ST.pearlite, 0, 0], az: 30, el: 10, dist: 22 }, lit: 'cementite', look: {}, scene: 'pearlite',
    fig: "Pearlite lớn lên vào austenite",
  },
  {
    kicker: '5.8', title: "Thép trước eutectoid và sau eutectoid", sub: "ferrite hoặc xementit tiền eutectoid, rồi pearlite",
    body: `
      <p class="lede">Hầu hết thép có ít cacbon hơn eutectoid. Chúng tạo ra một ít ferrite trước, rồi pearlite.</p>
      <p>Hãy theo dõi loại thép ${M.FEC_C0} wt% C trong hình. Trên khoảng ${f(M.a3At(M.FEC_C0), 0)} °C nó hoàn toàn là austenite, rồi băng vào vùng α + γ: các hạt ferrite hình thành ở biên hạt austenite (màu đỏ), và austenite còn lại giàu cacbon hơn. Ngay trên ${F.tEd} °C, austenite đó có ${F.cEd} wt% C, và tại ${F.tEd} °C nó biến thành pearlite. Ferrite hình thành đầu tiên là <b>ferrite tiền eutectoid</b>.</p>
      <p>Các lượng, từ quy tắc đòn bẩy ngay dưới ${F.tEd} °C:</p>
      <div class="eq">${tex(String.raw`W_{\alpha'} = \frac{${F.cEd} - ${M.FEC_C0}}{${F.cEd} - ${F.aMax}} = ${f(M.PRO_A)},\qquad W_p = \frac{${M.FEC_C0} - ${F.aMax}}{${F.cEd} - ${F.aMax}} = ${f(M.PEARL)}`)}</div>
      <p>Đếm toàn bộ ferrite (cả trong pearlite) so với toàn bộ xementit, một đường nối từ ${F.aMax} đến ${F.cFe3C} wt% C cho ${pc(M.TOT_A)} ferrite và ${pc(M.TOT_C)} xementit.</p>
      <p>Thép <b>sau eutectoid</b>, có hơn ${F.cEd} wt% C, tạo ra <b>xementit tiền eutectoid</b> dọc theo biên hạt austenite trước. Với ${M.FEC_C1} wt% C, đó là (${M.FEC_C1} − ${F.cEd})/(${F.cFe3C} − ${F.cEd}) = ${f(M.PRO_C, 3)} của thép, và phần còn lại biến thành pearlite. Nhiều cacbon hơn nghĩa là nhiều xementit hơn: cứng và bền hơn, kém dẻo hơn.</p>`,
    cam: { target: [ST.fec + 0.2, 0, 0], az: 0, el: 4, dist: 46 }, lit: 'fecmicro', look: {}, scene: 'fec',
    fig: "Ferrite tiền eutectoid và pearlite",
  },
  {
    kicker: '5.9', title: "Nhiệt luyện thép", sub: "thời gian, nhiệt độ và martensite",
    body: `
      <p class="lede">Giản đồ pha cho biết cái gì hình thành khi có đủ thời gian. Nhiệt luyện là để không cho nó thời gian.</p>
      <p><b>Giản đồ chuyển biến đẳng nhiệt</b> (TTT, viết tắt của thời gian–nhiệt độ–chuyển biến) được làm bằng cách tôi các mẫu austenite nhỏ xuống một nhiệt độ, giữ chúng ở đó và đo thời gian chuyển biến. Trên thang thời gian logarit, các đường bắt đầu (màu đỏ) và kết thúc có hình chữ C. Ngay dưới ${M.TTT.tE} °C, sự chuyển biến chậm, vì động lực chuyển biến nhỏ; ở nhiệt độ thấp nó chậm vì cacbon khuếch tán chậm. Nó nhanh nhất ở <b>mũi</b> nằm giữa. (Các đường cong ở đây là giả định, có hình dạng như của thép eutectoid.)</p>
      <ul><li>Giữ ở phía trên mũi (đường màu đỏ, ${M.HOLD.t} °C), austenite thành <b>pearlite thô</b>; giữ ngay trên mũi, thành <b>pearlite mịn</b>.</li>
        <li>Giữ ở phía dưới mũi thì nó thành <b>bainite</b>: các kim ferrite mịn với các hạt xementit.</li>
        <li><b>Tôi</b> vượt qua mũi (màu xanh) xuống dưới <i>M</i><sub>s</sub>, không còn thời gian để khuếch tán. Austenite FCC bị cắt trượt thành <b>martensite</b>, một dạng sắt tứ phương tâm khối với toàn bộ cacbon bị giữ kẹt bên trong. Sự thay đổi này không cần khuếch tán và xảy ra gần như tức thời.</li></ul>
      <p>Martensite là tổ chức vi mô cứng nhất và bền nhất của thép, và cũng giòn nhất. Vì vậy nó được <b>ram</b>: nung lại đến khoảng giữa 250 và 650 °C, nơi các hạt xementit mịn kết tủa. <b>Martensite ram</b> hi sinh một ít độ bền để có độ dẻo và độ dai cao hơn nhiều, và đó là cách hầu hết các chi tiết thép cường độ cao được sử dụng.</p>`,
    cam: { target: [ST.ttt + 0.6, 0, 0], az: 0, el: 4, dist: 28 }, lit: 'start', look: {}, scene: 'ttt',
    fig: "Giản đồ chuyển biến đẳng nhiệt",
  },
];

export const PLATES = {
  limit: { text: "Giới hạn hòa tan của sucrose trong nước: lượng tối đa hòa tan được ở mỗi nhiệt độ.", facts: () => M.SUGAR.filter((_, i) => i % 2 === 0 || i === 5).map(([t, g]) => [`${t} °C`, `${f(M.wtPct(g), 1)} wt%`]) },
  onephase: { text: "Dưới giới hạn: một pha, siro. Toàn bộ đường đã hòa tan.", facts: () => [] },
  twophase: { text: "Trên giới hạn: hai pha, siro bão hòa và đường rắn.", facts: () => [] },
  mixture: { text: "Một hỗn hợp 72 wt% đường, đang nguội. Nó là siro trong khi nóng và nhả đường rắn khi vượt qua giới hạn.", facts: s => { const t = M.sweep(M.U(s, 'sugar'), 80, 20); return [['T', `${f(t, 0)} °C`], ["giới hạn ở đó", `${f(M.sugarLimit(t), 1)} wt%`]]; } },
  lines: { text: "Đường lỏng (trên) và đường rắn (dưới) của đồng–niken, vẽ qua đường nối trong sách giáo khoa ở 1250 °C.", facts: () => [["Cu nóng chảy", `${C.tmCu} °C`], ["Ni nóng chảy", `${C.tmNi} °C`]] },
  alphaL: { text: "Vùng hai pha α + L: một hợp kim ở đây một phần rắn, một phần lỏng.", facts: () => [['at ' + C.c0 + " wt% Ni", `${f(M.CUNI_TS, 0)}–${f(M.CUNI_TL, 0)} °C`]] },
  alloy: { text: `Một hợp kim đồng có ${C.c0} wt% niken, nguội chậm từ trạng thái nóng chảy.`, facts: s => { const t = M.cuniT(M.U(s, 'cuni')), st = M.cuniState(t); return [['T', `${f(t, 0)} °C`], ['phases', st.phase], ['solid', pc(st.wA)]]; } },
  tie: { text: "Đường nối qua vùng α + L ở nhiệt độ của hợp kim. Hai đầu của nó cho thành phần của các pha; quy tắc đòn bẩy cho lượng của chúng.", facts: s => { const st = M.cuniState(M.cuniT(M.U(s, 'cuni'))); return st.phase === 'α + L' ? [['C_L', `${f(st.cL, 1)} wt% Ni`], ['C_α', `${f(st.cA, 1)} wt% Ni`], ['W_α', f(st.wA)]] : [['phases', st.phase]]; } },
  micro: { text: "Hợp kim dưới kính hiển vi: các hạt α rắn (màu đỏ) lớn lên trong chất lỏng cho đến khi hết.", facts: s => { const st = M.cuniState(M.cuniT(M.U(s, 'cuni'))); return [['solid', pc(st.wA)]]; } },
  pbsnlines: { text: "Giản đồ chì–thiếc: các đường lỏng đi xuống đến eutectic, các đường rắn, và các đường solvus giới hạn lượng α và β hòa tan được.", facts: () => [["Pb nóng chảy", `${P.tmPb} °C`], ["Sn nóng chảy", `${P.tmSn} °C`], ["α tối đa", `${P.aMax} wt% Sn`], ["β tối thiểu", `${P.bMax} wt% Sn`]] },
  eutectic: { text: "Điểm eutectic: điểm nóng chảy thấp nhất của mọi hợp kim chì–thiếc. Đường đẳng nhiệt qua nó chạy từ giới hạn hòa tan của α đến của β.", facts: () => [['composition', `${P.cE} wt% Sn`], ['T_E', `${P.tE} °C`]] },
  alloy40: { text: `Hợp kim ${X.c0} wt% Sn ở 5.4 và 5.5, nguội từ trạng thái nóng chảy.`, facts: s => { const t = M.pbsnT(M.U(s, 'pbsn')); return [['T', `${f(t, 0)} °C`], ['stage', M.pbsnState(t).stage]]; } },
  pbsnmicro: { text: "Dưới kính hiển vi: các hạt α sơ cấp (màu đỏ), và sau 183 °C là eutectic quanh chúng, các lớp mịn α và β (màu tối).", facts: () => [['W_α′', f(M.PBSN_PRIMARY)], ['W_eutectic', f(M.PBSN_EUT)]] },
  feclines: { text: "Giản đồ sắt–cacbua sắt, vẽ bằng các đoạn thẳng giữa các điểm chính; góc δ-ferrite nhỏ ở phía trên bên trái được bỏ qua.", facts: () => [["C tối đa của α", `${F.aMax} wt%`], ["C tối đa của γ", `${F.gMax} wt%`], ['Fe₃C', `${F.cFe3C} wt% C`]] },
  eutectoid: { text: "Điểm eutectoid: austenite có thành phần này biến thành ferrite và xementit ở một nhiệt độ.", facts: () => [['composition', `${F.cEd} wt% C`], ['T', `${F.tEd} °C`]] },
  austenite: { text: "Vùng austenite (γ): sắt FCC có cacbon hòa tan. Thép được nung vào vùng này trước khi nhiệt luyện.", facts: () => [["α ↔ γ, Fe nguyên chất", `${F.a3Fe} °C`], ["C tối đa của γ", `${F.gMax} wt% ở ${F.tEt} °C`]] },
  steel: { text: `Một loại thép ${M.FEC_C0} wt% C nguội chậm từ austenite.`, facts: s => { const t = M.fecT(M.U(s, 'fec')); return [['T', `${f(t, 0)} °C`], ['stage', M.fecState(t).stage]]; } },
  fecmicro: { text: "Dưới kính hiển vi: ferrite tiền eutectoid (màu đỏ) hình thành trước, rồi austenite còn lại biến thành pearlite (các lớp tối).", facts: () => [["ferrite trước", f(M.PRO_A)], ['pearlite', f(M.PEARL)]] },
  gamma: { text: "Austenite có thành phần eutectoid, ngay dưới 727 °C, nơi nó không còn bền.", facts: () => [['C', `${F.cEd} wt%`]] },
  ferrite: { text: "Các tấm ferrite: sắt BCC hầu như không chứa cacbon.", facts: () => [["trong pearlite", pc(1 - M.PEARL_C)]] },
  cementite: { text: "Các tấm xementit, Fe₃C: cứng và giòn, mang gần như toàn bộ cacbon.", facts: () => [["trong pearlite", pc(M.PEARL_C)], ['C', `${F.cFe3C} wt%`]] },
  carbon: { text: "Các nguyên tử cacbon nhảy một quãng ngắn ở mặt đầu phát triển, từ ferrite mới sang xementit mới.", facts: () => [] },
  start: { text: "Đường bắt đầu: thời điểm sự chuyển biến bắt đầu, ở mỗi nhiệt độ giữ. Giả định.", facts: () => [['nose', `${M.TTT.nose} °C, khoảng ${f(10 ** M.tttStart(M.TTT.nose), 0)} s`]] },
  finish: { text: "Đường kết thúc: thời gian mà sự chuyển biến hoàn tất.", facts: () => [] },
  ms: { text: "Nhiệt độ bắt đầu hình thành martensite (nét liền) và nhiệt độ tại đó nó hoàn tất 90% (nét mờ). Giá trị giả định.", facts: () => [['M_s', `${M.TTT.ms} °C`], ['M_90', `${M.TTT.mf} °C`]] },
  te: { text: "Nhiệt độ eutectoid: trên nhiệt độ này, austenite bền và không có gì chuyển biến.", facts: () => [['T', `${M.TTT.tE} °C`]] },
  quench: { text: "Một lần tôi: làm nguội đủ nhanh để tránh mũi, rồi xuống dưới M_s. Kết quả là martensite.", facts: () => [] },
  hold: { text: "Làm nguội đến 650 °C và giữ: thép đi qua đường bắt đầu rồi đường kết thúc, và thành pearlite thô.", facts: () => [["bắt đầu sau", `${f(10 ** M.tttStart(M.HOLD.t), 0)} s`], ["xong sau", `${f(10 ** M.tttFinish(M.HOLD.t), 0)} s`]] },
};
