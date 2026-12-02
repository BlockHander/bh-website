// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => x.toLocaleString('en-US');
const K3 = M.kinds(3), K2 = M.kinds(2);
const phase = (s, run) => { const u = M.phase(s.c, run); return M.resetting(u) ? 0 : u; };

export const PAGES = [
  {
    kicker: "Chương 1", title: "Di truyền Mendel", sub: "sự phân li, phân li độc lập và xác suất",
    body: `
      <p class="lede">Gen tồn tại thành từng cặp, và bố hoặc mẹ truyền ngẫu nhiên một gen trong mỗi cặp cho đời con. Hầu hết mọi điều trong chương này đều suy ra từ câu đó và các quy tắc xác suất.</p>
      <p>Gregor Mendel tìm ra điều này từ cây đậu Hà Lan. Ông công bố kết quả năm 1866, và chúng bị bỏ quên cho đến khi ba nhà thực vật học, Hugo de Vries, Carl Correns và Erich von Tschermak, tìm thấy cùng những quy luật đó vào năm 1900.</p>
      <p>Chương bắt đầu với một gen, rồi hai gen, rồi số gen bất kỳ, và chỉ ra cách dự đoán kết quả một phép lai và cách kiểm tra dự đoán đó với số liệu đếm được. Sau đó chương chuyển sang những gen có alen hòa trộn, gây chết hoặc che lấp nhau, và cách đọc quy luật di truyền từ một phả hệ.</p>`,
    cam: { target: [ST.mono, 0, 0], az: -10, el: 8, dist: 27 }, lit: 'monoSeeds', look: {}, scene: 'mono',
    fig: "Rr × Rr",
  },
  {
    kicker: '1.1', title: "Quy luật phân li", sub: "mỗi bên bố mẹ cho một allele",
    body: `
      <p class="lede">Mendel lai các cây đậu hạt trơn thuần chủng với cây đậu hạt nhăn. Mọi hạt F<sub>1</sub> đều trơn. Khi các cây F<sub>1</sub> tự thụ phấn, F<sub>2</sub> có tỉ lệ khoảng 3 trơn : 1 nhăn. Ông thấy kết quả như vậy ở cả bảy tính trạng ông nghiên cứu:</p>
      <table class="data">
        <tr><th>tính trạng</th><th>trội</th><th>lặn</th><th>tỉ lệ</th></tr>
        ${M.MENDEL.map(m => `<tr><td>${m.trait}</td><td>${big(m.D)} ${m.dom}</td><td>${big(m.R)} ${m.rec}</td><td>${f(M.ratio(m))} : 1</td></tr>`).join('')}
        <tr><td>cả bảy</td><td>${big(M.MENDEL_D)}</td><td>${big(M.MENDEL_R)}</td><td>${f(M.MENDEL_D / M.MENDEL_R)} : 1</td></tr>
      </table>
      <p>Lời giải thích của ông: mỗi cây mang hai bản sao của một nhân tố di truyền, nay gọi là <b>gen</b>, và hai bản sao có thể khác nhau. Các dạng đó là <b>alen</b>: <i>R</i> (trơn) và <i>r</i> (nhăn). Hai alen của một cây <b>phân li</b> vào các giao tử khác nhau, nên cây <i>Rr</i> tạo giao tử <i>R</i> và <i>r</i> với số lượng bằng nhau. Các giao tử kết hợp ngẫu nhiên.</p>
      <p>Bảng trong hình là <b>bảng Punnett</b>: giao tử cái ở bên cạnh, giao tử đực ở phía trên, và mỗi ô là một lần thụ tinh có khả năng xảy ra như nhau. Kiểu gen cho tỉ lệ 1 <i>RR</i> : 2 <i>Rr</i> : 1 <i>rr</i>. Vì <i>R</i> là alen <b>trội</b>, <i>RR</i> và <i>Rr</i> trông giống nhau, và kiểu hình có tỉ lệ 3 : 1.</p>
      <p>Một hạt trơn có thể là <i>RR</i> hoặc <i>Rr</i>. Một <b>phép lai phân tích</b> với cây lặn <i>rr</i> giúp phân biệt chúng: <i>RR</i> × <i>rr</i> cho toàn trơn, <i>Rr</i> × <i>rr</i> cho 1 trơn : 1 nhăn.</p>
      <p>Cơ sở vật chất là giảm phân: hai alen nằm trên hai chiếc của một cặp nhiễm sắc thể tương đồng, chúng đi vào các giao tử khác nhau trong giảm phân I.</p>`,
    cam: { target: [ST.mono, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'monoCells', look: {}, scene: 'mono',
    fig: "Phép lai một cặp tính trạng",
  },
  {
    kicker: '1.2', title: "Phân li độc lập", sub: "phương pháp sơ đồ nhánh",
    body: `
      <p class="lede">Các gen nằm trên những nhiễm sắc thể khác nhau phân li độc lập: giao tử nhận alen nào của gen này không cho biết gì về alen nào của gen kia mà nó nhận.</p>
      <p>Vì vậy, phép lai hai gen là hai phép lai một gen diễn ra cùng lúc, và các xác suất nhân với nhau. Trong phép lai <i>Aa Bb</i> × <i>Aa Bb</i>, P(<i>A</i>_) = 3/4 và P(<i>B</i>_) = 3/4, nên</p>
      <div class="eq">${tex(String.raw`P(A\_\,B\_) = \tfrac34 \times \tfrac34 = \tfrac{9}{16}`)}</div>
      <p>và bốn kiểu hình có tỉ lệ 9 : 3 : 3 : 1. Hình vẽ điều này dưới dạng <b>sơ đồ nhánh</b>: mỗi gen một chỗ rẽ, mỗi nhánh mang trọng số bằng xác suất của nó, và xác suất của một nhánh lá là tích các xác suất dọc theo đường đi tới nó.</p>
      <p>Phương pháp này dùng được cả khi bảng Punnett không còn dùng được. Với ba gen, <i>Aa Bb Cc</i> × <i>Aa Bb Cc</i>:</p>
      <div class="eq">${tex(String.raw`P(A\_\,bb\,C\_) = \tfrac34\cdot\tfrac14\cdot\tfrac34 = \tfrac{9}{64}, \qquad P(aa\,bb\,cc) = \left(\tfrac14\right)^3 = \tfrac{1}{64}`)}</div>
      <table class="data">
        <tr><th>số gen dị hợp ở cả bố và mẹ</th><th>2</th><th>3</th><th><i>n</i></th></tr>
        <tr><td>số loại giao tử</td><td>${K2.gametes}</td><td>${K3.gametes}</td><td>2<sup><i>n</i></sup></td></tr>
        <tr><td>số kiểu gen ở đời con</td><td>${K2.genotypes}</td><td>${K3.genotypes}</td><td>3<sup><i>n</i></sup></td></tr>
        <tr><td>số kiểu hình (trội hoàn toàn)</td><td>${K2.phenotypes}</td><td>${K3.phenotypes}</td><td>2<sup><i>n</i></sup></td></tr>
        <tr><td>số ô trong bảng Punnett</td><td>${K2.squares}</td><td>${K3.squares}</td><td>4<sup><i>n</i></sup></td></tr>
      </table>
      <p>Hai quy tắc làm nên mọi việc. <b>Quy tắc nhân</b>: với các biến cố độc lập, P(A và B) = P(A) P(B). <b>Quy tắc cộng</b>: với các biến cố xung khắc, P(A hoặc B) = P(A) + P(B). Xác suất ra thể dị hợp từ <i>Aa</i> × <i>Aa</i> là 1/4 + 1/4 = 1/2: <i>A</i> từ giao tử cái và <i>a</i> từ giao tử đực, hoặc ngược lại.</p>`,
    cam: { target: [ST.branch, 0, 0], az: 0, el: 3, dist: 26 }, lit: 'tree', look: {}, scene: 'branch',
    fig: "Các xác suất nhân với nhau dọc theo một nhánh",
  },
  {
    kicker: '1.3', title: "Phân bố nhị thức", sub: "có bao nhiêu người trong một gia đình",
    body: `
      <p class="lede">Hai người mang gen của một bệnh lặn có xác suất 1/4 để mỗi đứa con bị bệnh, độc lập với nhau. Xác suất để đúng hai trong bốn đứa con của họ bị bệnh là bao nhiêu?</p>
      <p>Một thứ tự, chẳng hạn bị bệnh, bị bệnh, không bệnh, không bệnh, có xác suất (1/4)<sup>2</sup>(3/4)<sup>2</sup> = 9/256. Nhưng hai đứa bị bệnh có thể là hai đứa bất kỳ trong bốn đứa, và có C(4, 2) = 6 thứ tự như vậy, tất cả đều xung khắc nhau:</p>
      <div class="eq">${tex(String.raw`P(2 \text{ of } 4) = \binom42\left(\tfrac14\right)^2\left(\tfrac34\right)^2 = 6\cdot\tfrac{9}{256} = \tfrac{54}{256} \approx ${f(M.BINOM_P[2], 3)}`)}</div>
      <p>Tổng quát, nếu mỗi phép thử trong <i>n</i> phép thử độc lập thành công với xác suất <i>p</i>,</p>
      <div class="eq">${tex(String.raw`P(k \text{ of } n) = \binom nk\, p^k (1-p)^{n-k}, \qquad \binom nk = \frac{n!}{k!\,(n-k)!}`)}</div>
      <table class="data">
        <tr><th>số con bị bệnh trong 4</th>${M.BINOM_P.map((_, k) => `<td>${k}</td>`).join('')}</tr>
        <tr><th>xác suất (/256)</th>${M.BINOM_P.map(p => `<td>${Math.round(p * 256)}</td>`).join('')}</tr>
      </table>
      <p>Năm xác suất này cộng lại bằng 1. Gia đình có khả năng nhất là có một đứa con bị bệnh, chứ không phải con số “kỳ vọng” 4 × 1/4 = 1: tỉ lệ mô tả các số lượng lớn, còn một gia đình bốn con thì quá nhỏ.</p>`,
    cam: { target: [ST.binom, -0.2, 0], az: 0, el: 3, dist: 24.5 }, lit: 'binomKey', look: {}, scene: 'binom',
    fig: "Các gia đình bốn con, theo số con bị bệnh",
  },
  {
    kicker: '1.4', title: "Kiểm định một tỉ lệ", sub: "kiểm định mức độ phù hợp chi bình phương",
    body: `
      <p class="lede">Số đếm không bao giờ khớp hoàn toàn với một tỉ lệ. <b>Kiểm định chi bình phương</b> hỏi liệu độ chênh lệch có nhỏ đến mức chỉ do ngẫu nhiên hay không.</p>
      <p>F<sub>2</sub> lai hai cặp tính trạng của Mendel có ${M.NTOT} hạt. Giả thuyết không là các gen phân li độc lập, nên các lớp phải theo tỉ lệ 9 : 3 : 3 : 1, và số đếm kỳ vọng của một lớp bằng ${M.NTOT} nhân với tỉ lệ của lớp đó:</p>
      <table class="data">
        <tr><th>lớp</th><th>quan sát <i>o</i></th><th>kỳ vọng <i>e</i></th><th>(<i>o</i> − <i>e</i>)²/<i>e</i></th></tr>
        ${M.CLASSES.map((c, i) => `<tr><td>${c}</td><td>${M.OBS[i]}</td><td>${M.EXP[i]}</td><td>${f((M.OBS[i] - M.EXP[i]) ** 2 / M.EXP[i], 3)}</td></tr>`).join('')}
      </table>
      <div class="eq">${tex(String.raw`\chi^2 = \sum \frac{(o-e)^2}{e} = ${f(M.CHI2, 3)}`)}</div>
      <p>Có 4 lớp, nên <b>bậc tự do</b> = 4 − 1 = ${M.DF}. Giá trị tới hạn với df = 3 tại <i>p</i> = 0.05 là ${M.CRIT[3]}. Ở đây χ² thấp hơn nhiều (<i>p</i> ≈ ${f(M.P_VALUE)}): ta không bác bỏ được sự phân li độc lập.</p>
      <p>Hai điều cần lưu ý. Kiểm định dùng <b>số đếm</b>, không bao giờ dùng phần trăm, vì cùng những phần trăm đó từ nhiều hạt hơn là bằng chứng mạnh hơn. Và nó đòi hỏi mọi số đếm kỳ vọng đều phải ít nhất khoảng 5.</p>
      <p>χ² lớn nghĩa là dữ liệu không phù hợp; nó không cho biết vì sao. Các gen liên kết (chương 2), một alen gây chết, hoặc những hạt chết không đều đều có thể làm nó tăng lên.</p>`,
    cam: { target: [ST.chi, -0.1, 0], az: 0, el: 3, dist: 27 }, lit: 'chiGauge', look: {}, scene: 'chi',
    fig: "Quan sát so với kì vọng",
  },
  {
    kicker: '1.5', title: "Tính trội và các ngoại lệ", sub: "hòa trộn, biểu hiện cả hai, và gây chết",
    body: `
      <p class="lede">Tính trội là mối quan hệ giữa tác động của hai alen lên một kiểu hình, không phải là tính chất của một alen. Bảy tính trạng của Mendel tình cờ đều biểu hiện trội hoàn toàn.</p>
      <p><b>Trội không hoàn toàn:</b> thể dị hợp có kiểu hình trung gian. Hoa mõm sói đỏ (<i>C</i><sup>R</sup><i>C</i><sup>R</sup>) lai với hoa trắng (<i>C</i><sup>W</sup><i>C</i><sup>W</sup>) cho hoa hồng, và hồng × hồng cho 1 đỏ : 2 hồng : 1 trắng. Tỉ lệ kiểu hình bằng tỉ lệ kiểu gen, vì mỗi kiểu gen trông khác nhau. Một alen <i>C</i><sup>R</sup> tạo ra lượng sắc tố bằng một nửa so với hai alen.</p>
      <p><b>Đồng trội:</b> thể dị hợp biểu hiện cả hai. Ở các nhóm máu ABO, <i>I</i><sup>A</sup> và <i>I</i><sup>B</sup> mỗi alen gắn loại đường riêng của nó lên hồng cầu, nên <i>I</i><sup>A</sup><i>I</i><sup>B</sup> là nhóm máu AB, và cả hai đều trội so với <i>i</i>. Ba alen cho ${M.genotypeCount(3)} kiểu gen nhưng ${M.ABO.phenotypes} kiểu hình (A, B, AB, O). Với <i>n</i> alen của một gen thì có <i>n</i>(<i>n</i> + 1)/2 kiểu gen.</p>
      <p><b>Alen gây chết:</b> năm 1905, Lucien Cuénot thấy rằng khi cho chuột lông vàng giao phối với nhau, đời con gồm chuột vàng và không vàng theo tỉ lệ 2 : 1, không bao giờ là 3 : 1, và không có dòng chuột vàng thuần chủng. Alen vàng <i>A</i><sup>Y</sup> (viết là <i>Y</i> trong hình) trội đối với màu lông nhưng lặn đối với sự chết: phôi <i>YY</i> chết, làm mất đi 1/4 lẽ ra là <i>YY</i>.</p>
      <p>Mỗi trường hợp này làm thay đổi một tỉ lệ, và mỗi trường hợp vẫn là di truyền Mendel: các alen vẫn phân li như trước, chỉ có kiểu hình của chúng khác đi.</p>`,
    cam: { target: [ST.dom, 0.3, 0], az: 0, el: 3, dist: 25 }, lit: 'incomplete', look: {}, scene: 'dom',
    fig: "Hoa mõm sói hồng và những con chuột biến mất",
  },
  {
    kicker: '1.6', title: "Tính át chế gen", sub: "một gen che lấp gen khác",
    body: `
      <p class="lede">Khi hai gen cùng tác động trong một con đường chuyển hóa, gen này có thể che lấp tác động của gen kia. Đó là <b>tính át chế gen</b>, và nó sắp 16 ô của một phép lai hai cặp tính trạng vào ít lớp hơn.</p>
      <p>Trong hình, 16 ô của phép lai <i>Aa Bb</i> × <i>Aa Bb</i> vẫn giữ nguyên; chỉ có quy tắc biến kiểu gen thành kiểu hình là thay đổi.</p>
      <table class="data">
        <tr><th>tương tác</th><th>ví dụ</th><th>tỉ lệ</th></tr>
        ${M.MODES.map((m, k) => `<tr><td>${m.name}</td><td>${m.ex}</td><td>${M.counts(k).join(' : ')}</td></tr>`).join('')}
      </table>
      <p><b>Át chế gen lặn:</b> ở chó Labrador, <i>B</i> (đen) trội so với <i>b</i> (nâu socola), nhưng chó có kiểu gen <i>ee</i> không thể đưa sắc tố sẫm vào lông và có màu vàng bất kể gen <i>B</i> của nó. 3 <i>B</i>_<i>ee</i> và 1 <i>bbee</i> gộp lại: 9 : 3 : 4.</p>
      <p><b>Át chế gen lặn kép:</b> hai gen mỗi gen tạo một enzyme của cùng một con đường tổng hợp sắc tố tím. Chỉ cần một gen đồng hợp lặn là con đường bị hỏng, nên chỉ <i>C</i>_<i>P</i>_ mới có màu tím: 9 : 7. Bateson và Punnett lai hai cây đậu ngọt hoa trắng và thu được các cây F<sub>1</sub> hoa tím, vì mỗi cây bố mẹ bị hỏng ở một bước khác nhau.</p>
      <p><b>Át chế gen trội:</b> ở bí ngòi mùa hè, alen trội <i>W</i> tạo quả trắng bất kể gen còn lại; ở các cây <i>ww</i>, <i>Y</i>_ có màu vàng và <i>yy</i> có màu xanh lục: 12 : 3 : 1.</p>
      <p>Một tỉ lệ biến đổi là manh mối về một con đường chuyển hóa: 9 : 7 cho biết có hai bước trên cùng một chuỗi, bước nào hỏng cũng được.</p>`,
    cam: { target: [ST.epi, 0, 0], az: 0, el: 3, dist: 27.5 }, lit: 'epiGrid', look: {}, scene: 'epi',
    fig: "Mười sáu ô, bốn tỉ lệ",
  },
  {
    kicker: '1.7', title: "Phả hệ", sub: "đọc quy luật di truyền từ một gia đình",
    body: `
      <p class="lede">Không thể thiết kế các phép lai ở người, nên các nhà di truyền học đọc <b>phả hệ</b> của một gia đình: hình vuông cho nam, hình tròn cho nữ, ký hiệu tô đặc cho người mắc bệnh, các thế hệ đánh số La Mã.</p>
      <table class="data">
        <tr><th>kiểu di truyền</th><th>dấu hiệu</th></tr>
        <tr><td>lặn trên NST thường</td><td>con bị bệnh có bố mẹ không bệnh; bỏ qua một số thế hệ; hai giới như nhau</td></tr>
        <tr><td>trội trên NST thường</td><td>mọi người bị bệnh đều có bố hoặc mẹ bị bệnh; khoảng một nửa số con của người bị bệnh bị bệnh</td></tr>
        <tr><td>lặn liên kết X</td><td>chủ yếu ở nam, có quan hệ qua những người mẹ không bệnh; không bao giờ truyền từ bố sang con trai</td></tr>
        <tr><td>trội liên kết X</td><td>người bố bị bệnh truyền cho mọi con gái và không con trai nào</td></tr>
      </table>
      <p>Trong hình, II-1 bị bệnh dù bố mẹ không bị: tính trạng là lặn và cả bố lẫn mẹ đều là <i>Aa</i>. Chị của anh, II-2, không bị bệnh, nên chị không phải <i>aa</i>. Trong ba kết quả còn lại có khả năng như nhau, <i>AA</i>, <i>Aa</i>, <i>aA</i>, có hai kết quả làm chị là người mang gen:</p>
      <div class="eq">${tex(String.raw`P(\text{II-2 is } Aa) = \frac{1/2}{3/4} = \frac23`)}</div>
      <p>Bạn đời của chị là người mang gen đã biết. Để con của họ bị bệnh, chị phải là người mang gen và cả hai đều phải truyền <i>a</i>:</p>
      <div class="eq">${tex(String.raw`P(\text{III-1 is } aa) = \tfrac23 \times 1 \times \tfrac14 = \tfrac16`)}</div>
      <p>Hai điểm bổ sung quan trọng trong các gia đình thật. <b>Độ thấm</b> là tỉ lệ những người có một kiểu gen biểu hiện kiểu hình đó; một alen trội có độ thấm 80% có thể trông như bỏ qua một thế hệ. <b>Độ biểu hiện</b> là mức độ biểu hiện mạnh ở những người có biểu hiện.</p>`,
    cam: { target: [ST.ped, 0, 0], az: 0, el: 3, dist: 20 }, lit: 'pedRisk', look: {}, scene: 'ped',
    fig: "Phả hệ của tính trạng lặn trên nhiễm sắc thể thường",
  },
];

export const PLATES = {
  monoGametes: { text: "Giao tử của một cây Rr, giao tử cái ở bên cạnh và giao tử đực ở phía trên: một nửa mang R (đỏ, trội), một nửa mang r (trắng).", facts: () => [['P(R)', '1/2'], ['P(r)', '1/2']] },
  monoCells: { text: "Mỗi ô là một lần thụ tinh, có khả năng như nhau: một alen từ giao tử cái, một alen từ giao tử đực.", facts: s => [['filled', `${M.filled(M.phase(s.c, M.MONO.run), M.MONO, 4)} trên 4`], ['genotypes', "1 RR : 2 Rr : 1 rr"]] },
  monoSeeds: { text: "Đời con: hạt RR và Rr trơn, rr nhăn.", facts: () => [['round', '3/4'], ['wrinkled', '1/4'], ["Mendel", `${big(M.MENDEL[0].D)} : ${big(M.MENDEL[0].R)}`]] },
  tree: { text: "Mỗi gen một chỗ rẽ. Chỗ rẽ A chia thành 3/4 A_ và 1/4 aa; mỗi nhánh của nó lại chia theo cách tương tự cho B, một cách độc lập.", facts: () => [['P(A_)', '3/4'], ['P(B_)', '3/4'], ['independent', "các gen nằm trên những nhiễm sắc thể khác nhau"]] },
  leaves: { text: "Xác suất của mỗi nhánh lá là tích dọc theo đường đi của nó, tính theo phần mười sáu.", facts: () => M.LEAVES.map(([a, b, n]) => [`${a ? 'A_' : 'aa'} ${b ? 'B_' : 'bb'}`, `${n}/16`]) },
  binomBars: { text: "Xác suất để k trong 4 đứa con bị bệnh khi mỗi đứa bị bệnh với xác suất 1/4.", facts: () => M.BINOM_P.map((p, k) => [`${k} affected`, `${Math.round(p * 256)}/256`]) },
  binomKey: { text: "Đúng hai trong bốn: mỗi thứ tự có xác suất (1/4)²(3/4)² = 9/256, và sáu thứ tự lần lượt hiện ra phía trên đồ thị.", facts: () => [['orders', `C(4, 2) = ${M.comb(4, 2)}`], ['each', '9/256'], ['total', `54/256 = ${f(M.BINOM_P[2], 3)}`]] },
  observed: { text: "Số đếm của Mendel cho bốn lớp hạt, được cộng dồn khi hình chạy.", facts: () => M.CLASSES.map((c, i) => [c, `${M.OBS[i]}`]) },
  expected: { text: "Điều mà 9 : 3 : 3 : 1 dự đoán cho cùng số hạt đó.", facts: () => M.CLASSES.map((c, i) => [c, `${M.EXP[i]}`]) },
  chiGauge: { text: "χ² tăng theo số đếm, vẽ theo tỉ lệ so với giá trị tới hạn của df = 3 tại p = 0.05.", facts: s => { const u = M.chiU(s.c) * M.loopScale(M.phase(s.c, M.CHI.run)); return [["χ² cho đến lúc này", f(u > 0.01 ? M.chi2(M.OBS.map(x => x * u), M.EXP.map(x => x * u)) : 0, 3)], ["χ² cuối cùng", f(M.CHI2, 3)], ["giá trị tới hạn", `${M.CRIT[3]}`], ['p', `≈ ${f(M.P_VALUE)}`]]; } },
  incomplete: { text: "F₂ của hoa mõm sói đỏ × trắng. Thể dị hợp hoa hồng tạo một nửa lượng sắc tố; mỗi kiểu gen có màu riêng.", facts: () => [['red', '1/4'], ['pink', '1/2'], ['white', '1/4']] },
  lethal: { text: "Chuột Yy × Yy. Một phần tư YY chết ở giai đoạn phôi, nên những con sinh ra có tỉ lệ 2 vàng : 1 không vàng.", facts: s => [['YY', phase(s, M.DOM.run) > M.DOM.die[1] ? 'gone' : 'embryo'], ["chuột vàng sinh ra", '2/3'], ["chuột không vàng sinh ra", '1/3']] },
  epiGrid: { text: "16 kiểu gen của một phép lai hai cặp tính trạng. Chúng không bao giờ thay đổi; chỉ có quy tắc sắp chúng vào các kiểu hình là thay đổi.", facts: s => { const m = M.modeAt(s.c); return M.MODES[m].classes.map((c, k) => [c, `${M.counts(m)[k]}`]); } },
  epiBars: { text: "Có bao nhiêu trong 16 ô thuộc về mỗi kiểu hình theo quy tắc hiện tại.", facts: s => [['rule', M.MODES[M.modeAt(s.c)].name], ['ratio', M.counts(M.modeAt(s.c)).join(' : ')]] },
  pedFamily: { text: "Hai bố mẹ không bệnh có một con trai bị bệnh: cả hai đều phải là người mang gen, nên tính trạng là lặn.", facts: () => [["I-1, I-2", "Aa"], ['II-1', 'aa'], ['II-2', "AA hoặc Aa"]] },
  pedRisk: { text: "Xác suất con của họ là aa: II-2 phải là người mang gen (2/3), và cả bố lẫn mẹ đều phải truyền a (1/4).", facts: () => [['P(II-2 is Aa)', '2/3'], ['P(aa | Aa × Aa)', '1/4'], ['risk', M.frac(1, 6)]] },
};
