// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, LIVE } from './world.js';
import { tex } from '../engine/tex.js';

const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const f2 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(2);
const sci = x => { const e = Math.floor(Math.log10(x)), m = x / 10 ** e; return e === 0 ? `${+m.toFixed(1)}` : `${+m.toFixed(1)} × 10<sup>${e}</sup>`; };
const B = M.BAR, K = M.MM;
const ddG = B.uncat - B.cat, up = M.speedup(ddG);
const S4 = 4 * K.Km, v4 = M.v(S4);
const alphaI = 1 + 10 / M.KI;                       // [I] = 10 µM against Ki = 10 µM: α = 2
const kmApp = alphaI * K.Km;

export const PAGES = [
  {
    kicker: "Chương 3", title: "Enzyme", sub: "nhanh đến mức nào, và làm chậm chúng thế nào",
    body: `
<p class="lede">Hầu như mọi phản ứng trong tế bào đều được một enzyme xúc tác. Nếu không có enzyme, phần lớn phản ứng sẽ mất hàng năm; có enzyme thì chỉ mất mili giây.</p>
<p>Hình vẽ theo dõi năng lượng tự do của một phản ứng từ cơ chất (S) đến sản phẩm (P). Màu xám là con đường khi không có enzyme; màu đỏ là con đường khi có enzyme. Cả hai bắt đầu và kết thúc ở cùng mức: enzyme thay đổi phản ứng diễn ra nhanh thế nào, không thay đổi nó diễn ra đến đâu.</p>
<p>Chương này hỏi enzyme hạ thấp rào cản như thế nào, rồi đo kết quả. <b>Phương trình Michaelis–Menten</b> mô tả tốc độ phụ thuộc vào nồng độ cơ chất ra sao, với hai hằng số, <i>K</i><sub>m</sub> và <i>V</i><sub>max</sub>, đặc trưng cho mọi enzyme. Vẽ theo cách khác, các hằng số đó cho thấy các <b>chất ức chế</b>, trong đó có nhiều loại thuốc, tác động như thế nào. Chương kết thúc với những enzyme không tuân theo phương trình đơn giản: các enzyme <b>dị lập thể</b> điều khiển các con đường chuyển hóa.</p>`,
    cam: { target: [ST.barrier, 1.2, 0], az: 0, el: 4, dist: 40 }, lit: 'cat', look: {}, scene: 'barrier',
    fig: "Hai con đường vượt qua rào cản",
  },
  {
    kicker: '3.1', title: "Hạ thấp rào cản", sub: "gắn trạng thái chuyển tiếp",
    body: `
<p class="lede">Tốc độ của một phản ứng phụ thuộc vào độ cao của rào cản, tức năng lượng hoạt hóa Δ<i>G</i><sup>‡</sup>. Enzyme hạ thấp nó bằng cách gắn trạng thái chuyển tiếp chặt hơn gắn cơ chất.</p>
<p>Hằng số tốc độ giảm theo hàm mũ với rào cản, nên mỗi ${f1(M.perTenfold)} kJ/mol rào cản bị loại bỏ ở ${M.T} K làm phản ứng nhanh gấp 10 lần:</p>
<div class="eq">${tex(String.raw`\frac{k_\text{cat}}{k_\text{uncat}} = e^{\Delta\Delta G^\ddagger/RT}, \qquad RT = ${f2(M.RT)}\ \text{kJ/mol}`)}</div>
<p><b>Ví dụ có lời giải.</b> Trong hình, enzyme hạ rào cản từ ${B.uncat} xuống ${B.cat} kJ/mol, tức giảm ${ddG} kJ/mol. Tốc độ tăng lên <i>e</i><sup>${ddG}/${f2(M.RT)}</sup> ≈ ${sci(up)} lần. Các enzyme thật làm phản ứng nhanh hơn với hệ số từ 10<sup>6</sup> đến 10<sup>17</sup>.</p>
<p>Δ<i>G</i> tổng (${B.dG} kJ/mol ở đây) không đổi, nên trạng thái cân bằng không đổi: enzyme làm phản ứng thuận và nghịch nhanh lên cùng một hệ số.</p>
<p>Trung tâm hoạt động làm điều đó như thế nào:</p>
<ul>
<li><b>Năng lượng liên kết.</b> Nhiều tương tác yếu với cơ chất chỉ được hình thành đầy đủ ở trạng thái chuyển tiếp, bù đắp cho sự biến dạng và giữ các nhóm phản ứng đúng vị trí.</li>
<li><b>Xúc tác acid–base.</b> Các chuỗi bên như histidine cho hoặc nhận proton.</li>
<li><b>Xúc tác cộng hóa trị.</b> Một chuỗi bên tạo một liên kết cộng hóa trị tồn tại ngắn với cơ chất. Ở chymotrypsin, Ser195 tấn công liên kết peptide, được His57 và Asp102 làm cho dễ phản ứng: <b>bộ ba xúc tác</b>.</li>
<li><b>Ion kim loại</b> định hướng cơ chất và ổn định các điện tích.</li>
</ul>`,
    cam: { target: [ST.barrier, 1.2, 0], az: 0, el: 4, dist: 40 }, lit: 'ea', look: {}, scene: 'barrier',
    fig: "Năng lượng hoạt hóa thấp hơn",
  },
  {
    kicker: '3.2', title: "Động học Michaelis–Menten", sub: "tốc độ theo cơ chất",
    body: `
<p class="lede">Enzyme gắn cơ chất, rồi biến đổi nó: E + S ⇌ ES → E + P. Khi [S] tăng, nhiều enzyme bận hơn, cho đến khi tất cả đều bận, và tốc độ phẳng lại.</p>
<div class="eq">${tex(String.raw`v_0 = \frac{V_\text{max}[\mathrm{S}]}{K_m + [\mathrm{S}]}`)}</div>
<p><i>v</i><sub>0</sub> là <b>tốc độ ban đầu</b>, đo trước khi sản phẩm tích tụ nhiều. <b><i>V</i><sub>max</sub></b> là tốc độ khi mọi phân tử enzyme đều bị chiếm. <b><i>K</i><sub>m</sub></b>, hằng số Michaelis, là nồng độ cơ chất cho một nửa <i>V</i><sub>max</sub>: đặt [S] = <i>K</i><sub>m</sub> thì <i>v</i><sub>0</sub> = <i>V</i><sub>max</sub>/2.</p>
<p>Phương trình dựa trên <b>giả thiết trạng thái dừng</b>: [ES] giữ không đổi vì nó được tạo ra nhanh như nó bị phân hủy. Khi đó <i>K</i><sub>m</sub> = (<i>k</i><sub>−1</sub> + <i>k</i><sub>2</sub>)/<i>k</i><sub>1</sub>. Khi <i>k</i><sub>2</sub> nhỏ hơn nhiều so với <i>k</i><sub>−1</sub>, <i>K</i><sub>m</sub> tiến tới hằng số phân li của ES, và <i>K</i><sub>m</sub> thấp nghĩa là liên kết chặt; nói chung nó không thuần túy là ái lực.</p>
<ul>
<li>Ở [S] nhỏ hơn nhiều so với <i>K</i><sub>m</sub>, tốc độ gần như tỉ lệ với [S] (bậc một).</li>
<li>Ở [S] lớn hơn nhiều so với <i>K</i><sub>m</sub>, tốc độ gần bằng <i>V</i><sub>max</sub> bất kể [S] (bậc không).</li>
</ul>
<p><b>Ví dụ có lời giải.</b> Enzyme trong hình (giả định) có <i>K</i><sub>m</sub> = ${K.Km} µM và <i>V</i><sub>max</sub> = ${K.Vmax} µM/s. Ở [S] = ${S4} µM, gấp 4 lần <i>K</i><sub>m</sub>, <i>v</i><sub>0</sub> = ${K.Vmax} × ${S4}/(${K.Km} + ${S4}) = ${f1(v4)} µM/s, tức ${Math.round(v4 / K.Vmax * 100)}% của <i>V</i><sub>max</sub>.</p>`,
    cam: { target: [ST.mm, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'km', look: {}, scene: 'mm',
    fig: "Đường cong Michaelis–Menten",
  },
  {
    kicker: '3.3', title: "Số vòng chuyển hóa và hiệu suất", sub: "kcat và kcat/Km",
    body: `
<p class="lede"><i>V</i><sub>max</sub> phụ thuộc vào lượng enzyme có mặt. Chia nó cho lượng enzyme và bạn có một tính chất của chính enzyme: một trung tâm hoạt động biến đổi bao nhiêu cơ chất mỗi giây.</p>
<div class="eq">${tex(String.raw`k_\text{cat} = \frac{V_\text{max}}{[\mathrm{E}]_t}`)}</div>
<p><i>k</i><sub>cat</sub> là <b>số vòng chuyển hóa</b>. <b>Ví dụ có lời giải.</b> <i>V</i><sub>max</sub> của hình là ${K.Vmax} µM/s với ${M.E_TOTAL} µM enzyme cho <i>k</i><sub>cat</sub> = ${K.Vmax}/${M.E_TOTAL} = ${M.kcat.toLocaleString('en-US')} s<sup>−1</sup>: mỗi phân tử enzyme tạo ${M.kcat.toLocaleString('en-US')} sản phẩm mỗi giây, cứ ${1000 / M.kcat} ms một sản phẩm.</p>
<table class="data">
<tr><th>enzyme</th><th>cơ chất</th><th><i>k</i><sub>cat</sub> (s<sup>−1</sup>)</th></tr>
${M.KCAT.map(([e, s, k]) => `<tr><td>${e}</td><td>${s}</td><td>${sci(k)}</td></tr>`).join('')}
</table>
<p>Trong tế bào, cơ chất thường thấp hơn nhiều so với <i>K</i><sub>m</sub>. Ở đó tốc độ là <i>v</i><sub>0</sub> = (<i>k</i><sub>cat</sub>/<i>K</i><sub>m</sub>)[E][S], nên <b><i>k</i><sub>cat</sub>/<i>K</i><sub>m</sub></b>, <b>hằng số đặc hiệu</b>, đo enzyme hoạt động tốt thế nào ở cơ chất thấp và so sánh sự ưu tiên của nó giữa hai cơ chất.</p>
<p>Nó không thể vượt quá tốc độ enzyme và cơ chất gặp nhau nhờ khuếch tán, khoảng 10<sup>8</sup> đến 10<sup>9</sup> M<sup>−1</sup>s<sup>−1</sup>. Một số enzyme, trong đó có acetylcholinesterase, carbonic anhydrase, fumarase và triose phosphate isomerase, tiến gần tới giới hạn này: chúng biến đổi gần như mọi cơ chất chúng chạm vào. Chúng là các enzyme <b>xúc tác hoàn hảo</b>.</p>`,
    cam: { target: [ST.es + 1, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'site', look: {}, scene: 'es',
    fig: "Một trung tâm hoạt động, quay vòng",
  },
  {
    kicker: '3.4', title: "Đồ thị nghịch đảo kép", sub: "Lineweaver–Burk",
    body: `
<p class="lede">Lấy nghịch đảo hai vế của phương trình Michaelis–Menten biến đường cong của nó thành một đường thẳng, giúp đọc <i>K</i><sub>m</sub> và <i>V</i><sub>max</sub> dễ dàng.</p>
<div class="eq">${tex(String.raw`\frac{1}{v_0} = \frac{K_m}{V_\text{max}}\cdot\frac{1}{[\mathrm{S}]} + \frac{1}{V_\text{max}}`)}</div>
<p>Vẽ 1/<i>v</i><sub>0</sub> theo 1/[S]:</p>
<ul>
<li><b>giao điểm với trục y</b> là 1/<i>V</i><sub>max</sub> (cơ chất vô hạn);</li>
<li><b>giao điểm với trục x</b> là −1/<i>K</i><sub>m</sub>;</li>
<li><b>hệ số góc</b> là <i>K</i><sub>m</sub>/<i>V</i><sub>max</sub>.</li>
</ul>
<p>Với enzyme trong hình: giao điểm trục y là 1/${K.Vmax} = ${f2(1 / K.Vmax)} s/µM, giao điểm trục x là −1/${K.Km} = ${f2(-1 / K.Km)} µM<sup>−1</sup>, hệ số góc ${K.Km}/${K.Vmax} = ${f2(K.Km / K.Vmax)} s.</p>
<p>Đồ thị này có một điểm yếu: các điểm ở [S] thấp nhất kém chính xác nhất và rơi xa nhất, nơi chúng kéo đường thẳng nhiều nhất. Ngày nay <i>K</i><sub>m</sub> và <i>V</i><sub>max</sub> được khớp trực tiếp vào đường cong bằng máy tính. Đồ thị nghịch đảo kép vẫn tồn tại vì nó cho thấy ngay chất ức chế tác động ra sao, đó là nội dung của trang kế tiếp.</p>`,
    cam: { target: [ST.lb + 0.4, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'none', look: {}, scene: 'lb',
    fig: "Nghịch đảo tạo thành đường thẳng",
  },
  {
    kicker: '3.5', title: "Chất ức chế", sub: "cạnh tranh, không cạnh tranh, hỗn hợp và không thuận nghịch",
    body: `
<p class="lede">Một chất ức chế thuận nghịch gắn vào enzyme rồi rời ra. Nơi nó gắn quyết định hằng số nào bị thay đổi, và mỗi loại để lại dấu ấn riêng trên đồ thị nghịch đảo kép.</p>
<p>Định nghĩa <i>α</i> = 1 + [I]/<i>K</i><sub>I</sub> (với sự gắn vào E) và <i>α</i>′ = 1 + [I]/<i>K</i><sub>I</sub>′ (với sự gắn vào ES).</p>
<table class="data">
<tr><th>chất ức chế</th><th>gắn vào</th><th><i>K</i><sub>m</sub> biểu kiến</th><th><i>V</i><sub>max</sub> biểu kiến</th><th>các đường thẳng</th></tr>
<tr><td>cạnh tranh</td><td>E (trung tâm hoạt động)</td><td><i>αK</i><sub>m</sub></td><td>không đổi</td><td>cắt nhau trên trục y</td></tr>
<tr><td>không cạnh tranh</td><td>chỉ ES</td><td><i>K</i><sub>m</sub>/<i>α</i>′</td><td><i>V</i><sub>max</sub>/<i>α</i>′</td><td>song song</td></tr>
<tr><td>hỗn hợp</td><td>E và ES</td><td><i>αK</i><sub>m</sub>/<i>α</i>′</td><td><i>V</i><sub>max</sub>/<i>α</i>′</td><td>cắt nhau ở bên trái trục y</td></tr>
</table>
<p>Một chất ức chế <b>cạnh tranh</b> có thể bị lấn át: ở [S] đủ cao, enzyme vẫn đạt <i>V</i><sub>max</sub>. Ngộ độc methanol được điều trị theo cách này, với ethanol cạnh tranh alcohol dehydrogenase. Ức chế hỗn hợp với <i>α</i> = <i>α</i>′ được gọi là <b>không cạnh tranh hoàn toàn</b> (noncompetitive): <i>V</i><sub>max</sub> giảm nhưng <i>K</i><sub>m</sub> không đổi.</p>
<p><b>Ví dụ có lời giải.</b> Một chất ức chế cạnh tranh với <i>K</i><sub>I</sub> = ${M.KI} µM có mặt ở 10 µM, nên <i>α</i> = 1 + 10/${M.KI} = ${alphaI}. <i>K</i><sub>m</sub> biểu kiến tăng gấp 2 lên ${kmApp} µM; <i>V</i><sub>max</sub> giữ nguyên ${K.Vmax} µM/s.</p>
<p>Chất ức chế <b>không thuận nghịch</b> tạo liên kết cộng hóa trị hoặc gắn chặt đến mức không bao giờ rời đi. Aspirin acetyl hóa một serine của cyclooxygenase; penicillin acyl hóa transpeptidase, enzyme xây dựng thành tế bào vi khuẩn.</p>`,
    cam: { target: [ST.lb + 0.4, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'comp', look: {}, scene: 'lb',
    fig: "Chất ức chế làm dịch các đường thẳng như thế nào",
  },
  {
    kicker: '3.6', title: "Enzyme điều hòa", sub: "điều khiển dị lập thể và các công tắc cộng hóa trị",
    body: `
<p class="lede">Các enzyme điều khiển một con đường chuyển hóa không tuân theo động học Michaelis–Menten. Đường cong của chúng có dạng sigmoid, và các phân tử khác làm nó trượt.</p>
<p>Một enzyme <b>dị lập thể</b> thường có nhiều tiểu đơn vị và trung tâm hoạt động hợp tác với nhau, như các heme của hemoglobin. Tốc độ của nó tăng dốc trong một khoảng [S] hẹp, nên một thay đổi nhỏ của cơ chất tạo ra thay đổi lớn của tốc độ. Vì đường cong của nó không phải hyperbol, nồng độ bán cực đại của nó được gọi là <i>K</i><sub>0.5</sub>, không phải <i>K</i><sub>m</sub>.</p>
<p><b>Chất điều hòa</b> (effector) gắn ở các <b>vị trí điều hòa</b> cách xa trung tâm hoạt động. Chất hoạt hóa ổn định dạng hoạt động và làm đường cong trượt sang trái; chất ức chế làm nó trượt sang phải. Trong hình (số liệu giả định) <i>K</i><sub>0.5</sub> di chuyển giữa ${M.ALLO.act} và ${M.ALLO.inh} mM. Ở ${M.ALLO.K} mM cơ chất, tốc độ dao động từ ${Math.round(M.vAllo(M.ALLO.K, M.ALLO.act) * 100)}% đến ${Math.round(M.vAllo(M.ALLO.K, M.ALLO.inh) * 100)}% của <i>V</i><sub>max</sub> mà cơ chất hoàn toàn không đổi.</p>
<p>Thường thì chất ức chế chính là sản phẩm cuối của con đường: <b>ức chế ngược</b>. Ở <i>E. coli</i>, CTP, sản phẩm cuối của con đường pyrimidine, ức chế aspartate transcarbamoylase, bước đầu tiên đã định hướng của nó; ATP hoạt hóa nó, giữ cân bằng nguồn cung purine và pyrimidine.</p>
<p>Enzyme cũng được bật tắt bằng <b>biến đổi cộng hóa trị</b>, trước hết là phosphoryl hóa serine, threonine hoặc tyrosine bởi các kinase (được phosphatase loại bỏ); bằng cách cắt một <b>zymogen</b> không hoạt động thành enzyme hoạt động (trypsinogen thành trypsin); và bằng cách thay đổi lượng enzyme mà tế bào tạo ra.</p>`,
    cam: { target: [ST.allo, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'effector', look: {}, scene: 'allo',
    fig: "Chất điều hòa làm đường cong trượt",
  },
];

export const PLATES = {
  uncat: { text: "Phản ứng không có enzyme: rào cản cao, nên mỗi giây chỉ có ít phân tử vượt qua.", facts: () => [["Ea", `${B.uncat} kJ/mol`]] },
  cat: { text: "Cùng phản ứng đó trong trung tâm hoạt động: rào cản thấp hơn vì enzyme gắn chặt trạng thái chuyển tiếp.", facts: () => [["Ea", `${B.cat} kJ/mol`], ["nhanh hơn", sci(up)]] },
  ea: { text: "Năng lượng hoạt hóa, đo từ chất phản ứng đến đỉnh của mỗi gò.", facts: () => [["giảm đi", `${ddG} kJ/mol`], ["mỗi hệ số 10", `${f1(M.perTenfold)} kJ/mol`]] },
  dg: { text: "Biến thiên năng lượng tự do tổng: enzyme không làm thay đổi, nên trạng thái cân bằng không đổi.", facts: () => [['ΔG', `${B.dG} kJ/mol`]] },
  mmCurve: { text: "Tốc độ ban đầu ở mỗi nồng độ cơ chất. Dạng hyperbol: bậc một ở [S] thấp, bậc không ở [S] cao.", facts: s => { const S = M.sNow(s.c); return [['[S]', `${f1(S)} µM`], ['v₀', `${f1(M.v(S))} µM/s`]]; } },
  vmax: { text: "Vmax: mọi enzyme đều bận. Đường cong tiến gần nó nhưng không bao giờ đạt tới.", facts: () => [["Vmax", `${K.Vmax} µM/s`]] },
  km: { text: "Km: nồng độ cơ chất cho một nửa Vmax.", facts: () => [["Km", `${K.Km} µM`]] },
  enzyme: { text: "Một phân tử enzyme. Phần lớn nó là giàn đỡ giữ trung tâm hoạt động đúng hình dạng.", facts: () => [["số vòng chuyển hóa đến nay", `${LIVE.made}`]] },
  site: { text: "Trung tâm hoạt động: một túi được lót bởi các chuỗi bên gắn cơ chất và xúc tác.", facts: () => [["trong hình", `cứ ${M.ES.step} s một vòng chuyển hóa`]] },
  substrates: { text: "Cơ chất (xanh lam) khuếch tán vào và gắn; sản phẩm (đỏ) được giải phóng và trung tâm lại trống.", facts: () => [] },
  none: { text: "Enzyme không bị ức chế trên đồ thị nghịch đảo kép.", facts: () => [['slope', `${f2(K.Km / K.Vmax)} s`], ['y-intercept', `${f2(1 / K.Vmax)} s/µM`], ['x-intercept', `${f2(-1 / K.Km)} µM⁻¹`]] },
  comp: { text: "Chất ức chế cạnh tranh: gắn vào trung tâm hoạt động của enzyme tự do. Km biểu kiến tăng α lần; Vmax không đổi, nên các đường thẳng cắt nhau trên trục y.", facts: s => [['α', f2(M.alphaNow(s.c))], ["Km biểu kiến", `${f1(M.alphaNow(s.c) * K.Km)} µM`]] },
  uncomp: { text: "Chất ức chế không cạnh tranh: chỉ gắn vào phức hợp ES. Km và Vmax đều giảm α′ lần, nên hệ số góc không đổi và các đường thẳng song song.", facts: s => [['α′', f2(M.alphaNow(s.c))], ["Vmax biểu kiến", `${f1(K.Vmax / M.alphaNow(s.c))} µM/s`]] },
  noEff: { text: "Một enzyme dị lập thể khi chưa gắn chất điều hòa: một đường cong sigmoid.", facts: () => [['K0.5', `${M.ALLO.K} mM`]] },
  effector: { text: "Cùng enzyme đó khi đã gắn chất điều hòa. Chất hoạt hóa làm giảm K0.5; chất ức chế làm tăng nó.", facts: s => [["K0.5 hiện tại", `${f1(M.kNow(s.c))} mM`]] },
};
