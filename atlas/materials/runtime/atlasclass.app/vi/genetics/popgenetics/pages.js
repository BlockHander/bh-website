// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every count and frequency comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const pct = (x, d = 1) => `${(100 * x).toFixed(d)}%`;

export const PAGES = [
  {
    kicker: "Chương 7", title: "Di truyền học quần thể và di truyền số lượng", sub: "các gen trong quần thể, và những tính trạng biến thiên theo mức độ",
    body: `
      <p class="lede">Mendel theo dõi từng phép lai một. Di truyền quần thể theo dõi mọi bản sao của một gen trong một quần thể, và hỏi điều gì làm tần số của chúng thay đổi từ thế hệ này sang thế hệ sau.</p>
      <p>Bốn lực làm chúng thay đổi: đột biến, di cư, chọn lọc tự nhiên và trôi dạt di truyền. Hardy và Weinberg đã chứng minh rằng nếu không có chúng, các tần số giữ nguyên. Chương này đếm alen, kiểm tra sự cân bằng đó, rồi thêm giao phối cận huyết, chọn lọc và trôi dạt từng yếu tố một, và kết thúc với những tính trạng như chiều cao, do nhiều gen và môi trường cùng quy định.</p>`,
    cam: { target: [ST.freq, 0, 0], az: -10, el: 8, dist: 26 }, lit: 'genotypes', look: {}, scene: 'freq',
    fig: "Từ kiểu gen đến alen",
  },
  {
    kicker: '7.1', title: "Tần số alen", sub: "đếm các bản sao",
    body: `
      <p class="lede">Một <b>quần thể</b>, trong di truyền học, là một nhóm cá thể giao phối với nhau. <b>Vốn gen</b> của nó là mọi alen mà chúng mang. Nhóm máu MN rất thích hợp để đếm: các alen <i>M</i> và <i>N</i> là đồng trội, nên có thể đọc trực tiếp mọi kiểu gen.</p>
      <table class="data">
        <tr><th>kiểu gen</th><th>số người</th><th>tần số kiểu gen</th></tr>
        ${['MM', 'MN', 'NN'].map(g => `<tr><td><i>${g}</i></td><td>${M.MN[g]}</td><td>${(M.MN[g] / M.N_PEOPLE).toFixed(3)}</td></tr>`).join('')}
      </table>
      <p>Trong mẫu giả định gồm ${M.N_PEOPLE.toLocaleString('en-US')} người này có ${(2 * M.N_PEOPLE).toLocaleString('en-US')} alen. Mỗi người <i>MM</i> mang hai alen <i>M</i>, mỗi người <i>MN</i> mang một:</p>
      <p class="eq">p = (2 × ${M.MN.MM} + ${M.MN.MN}) / ${2 * M.N_PEOPLE} = ${M.P_M},   q = 1 − p = ${M.Q_N.toFixed(4)}</p>
      <p>Tương đương, p là tần số của <i>MM</i> cộng với một nửa tần số của <i>MN</i>. Trong hình, mỗi người là một thanh có hai nửa, mỗi alen một nửa; sau đó các nửa được sắp xếp theo alen. Tần số alen là những gì được truyền sang thế hệ sau, vì mỗi giao tử mang một alen.</p>`,
    cam: { target: [ST.freq, 0, 0], az: 0, el: 3, dist: 25 }, lit: 'alleles', look: {}, scene: 'freq',
    fig: "Đếm alen",
  },
  {
    kicker: '7.2', title: "Định luật Hardy–Weinberg", sub: "p² + 2pq + q² = 1",
    body: `
      <p class="lede">Năm 1908, G. H. Hardy và Wilhelm Weinberg mỗi người độc lập chứng minh rằng với giao phối ngẫu nhiên, tần số alen không tự thay đổi, và tần số kiểu gen ổn định ở những tỉ lệ cố định sau một thế hệ.</p>
      <p>Nếu các giao tử gặp nhau ngẫu nhiên, một giao tử cái <i>A</i> gặp một giao tử đực <i>A</i> với xác suất p × p. Vì vậy các kiểu gen là <b>p²</b> <i>AA</i>, <b>2pq</b> <i>Aa</i> và <b>q²</b> <i>aa</i>, và chúng cho các giao tử mang <i>A</i> với tần số p² + pq = p một lần nữa. Điều này đúng khi quần thể lớn, giao phối ngẫu nhiên, và không có đột biến, di cư hay chọn lọc. Mỗi giả định bị phá vỡ là một lực làm thay đổi các tần số, và đó là điều khiến định luật trở thành một mốc chuẩn.</p>
      <p>Hình vẽ ba tỉ lệ theo p. Thể dị hợp phổ biến nhất ở p = ½. Khi một alen hiếm, hầu như mọi bản sao của nó nằm trong thể dị hợp. Bệnh xơ nang ảnh hưởng khoảng 1 trên ${M.CF.births.toLocaleString('en-US')} ca sinh ở người gốc Bắc Âu, nên q² = 1/${M.CF.births.toLocaleString('en-US')}, q = ${M.CF_Q}, và người mang gen là 2pq = ${pct(M.CF_CARRIER)}, khoảng 1 trên ${Math.round(1 / M.CF_CARRIER)}: số người mang gen nhiều gấp khoảng ${Math.round(M.CF_CARRIER / M.CF_Q ** 2)} lần số người bị bệnh.</p>
      <p><b>Các gen liên kết X.</b> Nam giới chỉ có một nhiễm sắc thể X, nên tỉ lệ nam bị bệnh chính là q. Chứng mù màu đỏ–lục ảnh hưởng khoảng ${pct(M.XL.q, 0)} nam giới gốc châu Âu; nữ giới cần hai bản sao, nên khoảng q² = ${pct(M.XL.q ** 2, 2)} bị ảnh hưởng.</p>`,
    cam: { target: [ST.hw, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'hwHet', look: {}, scene: 'hw',
    fig: "Tần số kiểu gen theo p",
  },
  {
    kicker: '7.3', title: "Kiểm tra Hardy–Weinberg", sub: "kiểm định χ², một bậc tự do",
    body: `
      <p class="lede">Một mẫu có phù hợp với tỉ lệ Hardy–Weinberg không? Ước lượng p từ mẫu, tính số đếm kỳ vọng, rồi so sánh chúng bằng χ².</p>
      <table class="data">
        <tr><th>kiểu gen</th><th>quan sát</th><th>kỳ vọng</th><th>(O − E)²/E</th></tr>
        ${['MM', 'MN', 'NN'].map((k, i) => `<tr><td><i>${k}</i></td><td>${M.MN[k]}</td><td>${['Np²', '2Npq', 'Nq²'][i]} = ${M.EXPECTED[k].toFixed(1)}</td><td>${((M.MN[k] - M.EXPECTED[k]) ** 2 / M.EXPECTED[k]).toFixed(3)}</td></tr>`).join('')}
      </table>
      <p>χ² = ${M.CHI2.toFixed(2)}. Có ba lớp, nhưng bậc tự do là 3 − 1 − 1 = ${M.DF}: mất một bậc vì các số đếm phải cộng lại bằng N, và mất thêm một bậc vì p được ước lượng từ chính dữ liệu đó. Giá trị tới hạn 5% với 1 df là ${M.CRIT}, nên mẫu phù hợp.</p>
      <p>Độ phù hợp kém chỉ ra một giả định bị phá vỡ. Quá ít thể dị hợp gợi ý giao phối cận huyết, hoặc một mẫu trộn các quần thể có tần số khác nhau (<b>hiệu ứng Wahlund</b>). Quá ít một kiểu đồng hợp có thể nghĩa là có chọn lọc chống lại nó trước khi lấy mẫu.</p>`,
    cam: { target: [ST.chi, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'expected', look: {}, scene: 'chi',
    fig: "Quan sát và kỳ vọng",
  },
  {
    kicker: '7.4', title: "Giao phối cận huyết", sub: "giao phối giữa những người có quan hệ họ hàng",
    body: `
      <p class="lede">Họ hàng chia sẻ các alen thừa hưởng từ tổ tiên chung, nên con của họ thường đồng hợp hơn. <b>Hệ số cận huyết</b> F là xác suất để hai alen của một cá thể tại một locus giống hệt nhau do đồng nguồn gốc, là bản sao của một alen tổ tiên.</p>
      <p>Để tìm F, lần theo từng vòng từ một người bố hoặc mẹ lên tổ tiên chung rồi xuống người còn lại. Nếu có n người trên vòng (không tính đứa con), xác suất một alen đi trọn vòng là (½)<sup>n</sup>. Với anh chị em họ, mỗi vòng có ${M.LOOP} người và có hai ông bà:</p>
      <p class="eq">F = 2 × (½)<sup>${M.LOOP}</sup> = 1/16</p>
      <p>(Nếu bản thân tổ tiên chung là cận huyết, mỗi số hạng được nhân với 1 + F<sub>A</sub>.) Giao phối cận huyết chuyển các kiểu gen từ thể dị hợp sang thể đồng hợp mà không làm thay đổi tần số alen:</p>
      <p class="eq">P(<i>aa</i>) = q² + Fpq</p>
      <p>Với một alen lặn có q = ${M.INB.q}, con của một cặp vợ chồng ngẫu nhiên là <i>aa</i> với xác suất ${M.pAA(M.INB.q, 0).toFixed(4)}; con của anh chị em họ là ${M.pAA(M.INB.q, M.F_COUSIN).toFixed(6)}, thường xuyên hơn khoảng ${M.INB_RATIO.toFixed(1)} lần. Alen càng hiếm, tỉ số càng lớn, đó là lý do các rối loạn lặn hiếm gặp nhiều bất thường ở con cái của những người có quan hệ họ hàng. Sự suy giảm sức sống kéo theo gọi là <b>suy thoái do giao phối cận huyết</b>. Tự thụ tinh làm giảm một nửa số thể dị hợp ở mỗi thế hệ.</p>`,
    cam: { target: [ST.inb, 0, 0], az: 0, el: 3, dist: 25 }, lit: 'loopA', look: {}, scene: 'inb',
    fig: "Hai vòng, F = 1/16",
  },
  {
    kicker: '7.5', title: "Chọn lọc tự nhiên", sub: "độ thích nghi và sự thay đổi của q",
    body: `
      <p class="lede"><b>Độ thích nghi</b> w của một kiểu gen là đóng góp tương đối của nó cho thế hệ sau. Nếu <i>AA</i>, <i>Aa</i> và <i>aa</i> có độ thích nghi w<sub>AA</sub>, w<sub>Aa</sub>, w<sub>aa</sub>, thì một thế hệ chọn lọc cho</p>
      <p class="eq">q′ = (pq w<sub>Aa</sub> + q² w<sub>aa</sub>) / w̄,   w̄ = p² w<sub>AA</sub> + 2pq w<sub>Aa</sub> + q² w<sub>aa</sub></p>
      <p><b>Alen lặn gây chết</b> (w<sub>aa</sub> = 0) giảm theo q<sub>t</sub> = q₀/(1 + tq₀). Từ ${M.LETHAL.q0} nó còn ${M.qLethal(10).toFixed(3)} sau 10 thế hệ, nhưng để giảm đi một nửa từ q cần 1/q thế hệ, nên một alen hiếm ẩn trong thể dị hợp và giảm rất chậm. Ngược lại, alen trội gây chết biến mất chỉ sau một thế hệ. Các alen có hại hiếm tồn tại ở trạng thái cân bằng giữa đột biến mới và chọn lọc, khoảng q̂ = √(μ/s) đối với alen lặn: ${M.Q_MUTSEL} với μ = 10<sup>−6</sup> và alen gây chết.</p>
      <p><b>Ưu thế dị hợp</b> (trội siêu việt) giữ lại cả hai alen. Với độ thích nghi 1 − s, 1, 1 − t, q ổn định ở q̂ = s/(s + t); trong hình s = ${M.HETADV.s}, t = ${M.HETADV.t}, q̂ = ${M.Q_HAT}. Ví dụ kinh điển là bệnh hồng cầu hình liềm: ở những vùng có sốt rét, người mang gen <i>Hb<sup>A</sup>Hb<sup>S</sup></i> được bảo vệ khỏi sốt rét nặng trong khi người <i>Hb<sup>S</sup>Hb<sup>S</sup></i> mắc bệnh hồng cầu hình liềm, và alen <i>Hb<sup>S</sup></i> vẫn phổ biến.</p>
      <p><b>Di cư</b> (dòng gen) trộn các quần thể: nếu một tỉ lệ m của mỗi thế hệ đến từ một quần thể có tần số Q, thì q′ = (1 − m)q + mQ, và chênh lệch co lại theo hệ số 1 − m ở mỗi thế hệ.</p>`,
    cam: { target: [ST.sel, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'hetAdv', look: {}, scene: 'sel',
    fig: "Hai kiểu chọn lọc",
  },
  {
    kicker: '7.6', title: "Trôi dạt di truyền", sub: "ngẫu nhiên trong các quần thể nhỏ",
    body: `
      <p class="lede">Các alen của mỗi thế hệ là một mẫu lấy từ thế hệ trước. Trong quần thể nhỏ, mẫu có thể lệch rất xa, nên các tần số biến động ngẫu nhiên: đó là <b>trôi dạt di truyền</b>.</p>
      <p>Hình chạy ${M.DRIFT.pops} quần thể gồm ${M.DRIFT.N} cá thể (${2 * M.DRIFT.N} alen mỗi quần thể), tất cả bắt đầu ở p = ${M.DRIFT.p0}, trong ${M.DRIFT.gens} thế hệ. Mỗi quần thể trôi dạt cho đến khi alen <b>cố định</b> (p = 1) hoặc <b>mất đi</b> (p = 0), sau đó không còn gì thay đổi. Đến cuối, ${M.FIXED} quần thể cố định, ${M.LOST} mất và ${M.DRIFT.pops - M.FIXED - M.LOST} vẫn còn phân li. Các quần thể ngày càng khác nhau, mỗi quần thể mất đi sự biến dị, nhưng trung bình giữa chúng vẫn gần ${M.DRIFT.p0}: xác suất để một alen cuối cùng cố định bằng tần số hiện tại của nó. Một đột biến trung tính mới bắt đầu ở 1/(2N), nên hầu như luôn bị mất; đột biến hiếm hoi cố định được mất khoảng 4N thế hệ.</p>
      <p>Điều quan trọng là <b>kích thước quần thể hiệu dụng</b> N<sub>e</sub>, thường nhỏ hơn số cá thể thực tế. Khi số đực và cái sinh sản không bằng nhau, N<sub>e</sub> = 4N<sub>m</sub>N<sub>f</sub>/(N<sub>m</sub> + N<sub>f</sub>): ${M.NE_EX.m} con đực và ${M.NE_EX.f} con cái cho N<sub>e</sub> = ${M.ne(M.NE_EX.m, M.NE_EX.f)}, chứ không phải ${M.NE_EX.m + M.NE_EX.f}.</p>
      <p><b>Hiệu ứng người sáng lập</b> là trôi dạt xảy ra khi một vài cá thể lập nên quần thể mới: hội chứng Ellis–van Creveld, một dạng lùn lặn hiếm gặp, phổ biến hơn nhiều ở người Amish Old Order ở hạt Lancaster, hậu duệ của một nhóm nhỏ những người sáng lập. <b>Cổ chai quần thể</b> là sự sụt giảm mạnh về số lượng: hải cẩu voi phương bắc bị săn đến mức có lẽ chỉ còn 20 con vào những năm 1890, và quần thể lớn ngày nay có rất ít biến dị di truyền.</p>`,
    cam: { target: [ST.drift, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'paths', look: {}, scene: 'drift',
    fig: "Mười quần thể trôi dạt",
  },
  {
    kicker: '7.7', title: "Tính trạng số lượng", sub: "nhiều gen, hệ số di truyền và đáp ứng chọn lọc",
    body: `
      <p class="lede">Chiều cao, năng suất và huyết áp biến thiên liên tục. Chúng là các tính trạng <b>số lượng</b> (đa gen): nhiều gen, mỗi gen có tác động nhỏ, cộng với môi trường.</p>
      <p>Năm 1909, Herman Nilsson-Ehle lai lúa mì đỏ với lúa mì trắng. Màu hạt tuân theo ba gen có các alen cộng gộp: n gen như vậy cho ${M.classes(3)} = 2n + 1 lớp màu ở F₂, hai lớp cực đoan mỗi lớp chiếm (¼)<sup>n</sup> = 1/${1 / M.extreme(3)}. Với nhiều gen hơn và một chút nhiễu từ môi trường, các lớp nhòe vào nhau thành một đường cong hình chuông.</p>
      <p>Phương sai của tính trạng được tách thành V<sub>P</sub> = V<sub>G</sub> + V<sub>E</sub>, và V<sub>G</sub> = V<sub>A</sub> + V<sub>D</sub> + V<sub>I</sub> (cộng gộp, trội, tương tác). <b>Hệ số di truyền nghĩa rộng</b> là H² = V<sub>G</sub>/V<sub>P</sub>; <b>nghĩa hẹp</b> h² = V<sub>A</sub>/V<sub>P</sub> là phần khiến đời con giống bố mẹ. Nó được ước lượng từ sự giống nhau giữa những người họ hàng, chẳng hạn các cặp sinh đôi: h² ≈ 2(r<sub>MZ</sub> − r<sub>DZ</sub>). Hệ số di truyền thuộc về một quần thể trong một môi trường. Nó không cho biết gì về lý do hai nhóm khác nhau.</p>
      <p>Các nhà chọn giống dự đoán <b>đáp ứng chọn lọc</b> bằng</p>
      <p class="eq">R = h²S</p>
      <p>trong đó S, vi sai chọn lọc, là mức giá trị trung bình của các cá thể bố mẹ được chọn cao hơn giá trị trung bình của quần thể. Trong hình (giả định), quần thể có giá trị trung bình ${M.QT.mean}, ${Math.round(M.SHARE * 100)}% cao nhất được giữ lại để nhân giống, với giá trị trung bình ${M.QT.sel}, nên S = ${M.S_DIFF}; với h² = ${M.QT.h2}, đời con có giá trị trung bình ${M.QT.mean} + ${M.RESP} = ${M.QT.mean + M.RESP}. Các gen đứng sau những tính trạng như vậy được tìm thấy dưới dạng <b>QTL</b> (locus tính trạng số lượng) bằng lập bản đồ, và ở người bằng các nghiên cứu liên kết toàn bộ gen (8.5).</p>`,
    cam: { target: [ST.quant, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'offspring', look: {}, scene: 'quant',
    fig: "R = h²S",
  },
];

export const PLATES = {
  genotypes: { text: "Những người trong mẫu, dưới dạng các thanh có kích thước theo số lượng: MM, MN và NN. Hai nửa của mỗi thanh là hai alen.", facts: () => ['MM', 'MN', 'NN'].map(g => [g, `${M.MN[g]}`]) },
  alleles: { text: "Cũng những alen đó được sắp xếp: M (đỏ) và N (xanh lam).", facts: () => [['M', `${2 * M.MN.MM + M.MN.MN} trên ${2 * M.N_PEOPLE}, p = ${M.P_M}`], ['N', `${2 * M.MN.NN + M.MN.MN}, q = ${M.Q_N.toFixed(4)}`]] },
  hwHom: { text: "Các thể đồng hợp ở trạng thái cân bằng Hardy–Weinberg: p² và q².", facts: s => { const p = M.hwP(s.c), f = M.hw(p); return [['p', p.toFixed(2)], ['AA', f.AA.toFixed(3)], ['aa', f.aa.toFixed(3)]]; } },
  hwHet: { text: "Các thể dị hợp, 2pq: cao nhất, ½, khi p = ½.", facts: s => { const p = M.hwP(s.c); return [['p', p.toFixed(2)], ["Aa", M.hw(p).Aa.toFixed(3)]]; } },
  observed: { text: "Số lượng kiểu gen trong mẫu.", facts: () => ['MM', 'MN', 'NN'].map(k => [k, `${M.MN[k]}`]) },
  expected: { text: "Số lượng mà Hardy–Weinberg dự đoán từ chính p của mẫu.", facts: () => [...['MM', 'MN', 'NN'].map(k => [k, M.EXPECTED[k].toFixed(1)]), ['χ²', `${M.CHI2.toFixed(2)} (df ${M.DF})`]] },
  family: { text: "Một cuộc hôn nhân giữa anh chị em họ: bố mẹ của họ là anh em ruột.", facts: () => [["F của đứa con của họ", '1/16']] },
  loopA: { text: "Một đường đi từ người anh chị em họ này sang người kia qua ông nội: năm người, nên (½)⁵.", facts: () => [["số người trên vòng", `${M.LOOP}`], ['contribution', '1/32']] },
  loopB: { text: "Đường đi thứ hai, qua bà nội: lại là (½)⁵.", facts: () => [["số người trên vòng", `${M.LOOP}`], ['contribution', '1/32']] },
  lethal: { text: "Một alen lặn gây chết: aa không bao giờ sinh sản, nhưng những người mang gen che giấu nó.", facts: s => { const t = M.selT(s.c); return [['generation', `${Math.round(t)}`], ['q', M.at(M.LETHAL_PATH, t).toFixed(3)]]; } },
  hetAdv: { text: "Một alen được giữ lại nhờ ưu thế dị hợp, tăng từ hiếm lên điểm cân bằng của nó.", facts: s => { const t = M.selT(s.c); return [['generation', `${Math.round(t)}`], ['q', M.at(M.HETADV_PATH, t).toFixed(3)], ['q̂', `${M.Q_HAT}`]]; } },
  paths: { text: "Mỗi đường là tần số alen của một quần thể: đỏ nếu kết thúc cố định, xanh lam nếu mất, xám nếu vẫn còn phân li.", facts: () => [['fixed', `${M.FIXED}`], ['lost', `${M.LOST}`], ["vẫn còn phân li", `${M.DRIFT.pops - M.FIXED - M.LOST}`]] },
  meanLine: { text: "Trung bình của mười quần thể, mà trôi dạt không làm dịch chuyển về trung bình.", facts: () => [['start', `${M.DRIFT.p0}`]] },
  population: { text: "Tính trạng trong quần thể: một đường cong hình chuông.", facts: () => [['mean', `${M.QT.mean}`], ["độ lệch chuẩn", `${M.QT.sd}`]] },
  selected: { text: "Các cá thể bố mẹ được chọn để nhân giống: tất cả những cá thể trên ngưỡng.", facts: () => [['cut-off', M.TRUNC.toFixed(1)], ['share', `${Math.round(M.SHARE * 100)}%`], ["trung bình của chúng", `${M.QT.sel}`], ['S', `${M.S_DIFF}`]] },
  offspring: { text: "Đời con của chúng: chỉ dịch chuyển h² phần ưu thế của bố mẹ.", facts: () => [['h²', `${M.QT.h2}`], ['R', `${M.RESP}`], ['mean', `${M.QT.mean + M.RESP}`]] },
};
