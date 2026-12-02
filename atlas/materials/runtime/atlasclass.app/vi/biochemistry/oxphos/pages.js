// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const v3 = x => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x).toFixed(3);
const CHN = { target: [ST.chain, 0, 0], az: 0, el: 6, dist: 42 };
const L = M.LADDER;

export const PAGES = [
  {
    kicker: "Chương 6", title: "Phosphoryl hóa oxi hóa", sub: "electron đến oxygen, proton qua màng, ATP được tạo ra",
    body: `
      <p class="lede">Đường phân và chu trình acid citric oxi hóa hoàn toàn glucose, nhưng chỉ tạo ra 4 ATP. Phần năng lượng còn lại gần như nằm hết trong các electron đã được nạp vào NADH và FADH<sub>2</sub>. Phosphoryl hóa oxi hóa biến những electron đó thành ATP.</p>
      <p>Quá trình này gồm hai nửa gắn kết với nhau, đều diễn ra ở màng trong ti thể. <b>Chuỗi hô hấp</b> chuyển electron từ NADH đến O<sub>2</sub> và dùng năng lượng đó để bơm proton ra khỏi chất nền. <b>ATP synthase</b> cho proton chảy ngược trở lại và dùng năng lượng của chúng để tạo ATP.</p>
      <p>Mối liên hệ giữa hai nửa không phải là một chất trung gian hóa học mà là građien proton qua màng. Peter Mitchell đề xuất ý tưởng <b>thẩm thấu hóa học</b> này năm 1961, giữa sự phản đối gay gắt, và nhận giải Nobel năm 1978 nhờ nó.</p>
      <p>Chương này lần theo các electron xuống bậc thang oxi hóa khử, qua chuỗi hô hấp, vào građien, và qua chiếc tuabin tạo ATP; sau đó cộng tổng số ATP trên mỗi glucose và cho thấy các chất độc tác động thế nào.</p>`,
    cam: CHN, lit: 'electrons', look: { block: 0 }, scene: 'chain',
    fig: "Chuỗi hô hấp",
  },
  {
    kicker: '6.1', title: "Electron rơi xuống dốc", sub: "thế khử và năng lượng tự do",
    body: `
      <p class="lede">Mỗi chất mang electron có một <b>thế khử chuẩn</b> <i>E</i>°′: nó giữ electron chặt đến mức nào. Electron tự chảy từ chất mang có <i>E</i>°′ thấp hơn sang chất mang có <i>E</i>°′ cao hơn và giải phóng năng lượng tự do.</p>
      <div class="eq">${tex(String.raw`\Delta G'^\circ = -nF\,\Delta E'^\circ`)}</div>
      <p>Ở đây <i>n</i> là số electron và <i>F</i> = ${M.F} kJ/(V·mol), hằng số Faraday.</p>
      <table class="data">
        <tr><th>cặp oxi hóa khử</th><th><i>E</i>°′ (V)</th></tr>
        ${L.map(([cp, e]) => `<tr><td>${cp}</td><td>${v3(e)}</td></tr>`).join('')}
      </table>
      <p><b>Ví dụ có lời giải.</b> Hai electron đi từ NADH đến oxygen: Δ<i>E</i>°′ = ${v3(L[3][1])} − (${v3(L[0][1])}) = ${(L[3][1] - L[0][1]).toFixed(3)} V. Khi đó Δ<i>G</i>′° = −2 × ${M.F} × ${(L[3][1] - L[0][1]).toFixed(3)} = ${f1(M.dGtotal)} kJ/mol, đủ để tạo nhiều ATP, mỗi ATP cần khoảng 50 kJ/mol trong tế bào.</p>
      <p>Chuỗi giải phóng năng lượng này theo từng bước chứ không phải một lần, để phần năng lượng của mỗi bước có thể được thu giữ.</p>`,
    cam: { target: [ST.ladder + 0.4, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'pair', look: { block: 0 }, scene: 'ladder',
    fig: "Xuống bậc thang",
  },
  {
    kicker: '6.2', title: "Chuỗi hô hấp", sub: "bốn phức hợp và hai chất mang di động",
    body: `
      <p class="lede">Chuỗi gồm bốn phức hợp protein lớn trong màng trong, nối với nhau bằng hai chất mang nhỏ có thể di chuyển: ubiquinone (Q) trong màng và cytochrome <i>c</i> ở mặt ngoài màng.</p>
      <table class="data">
        <tr><th>phức hợp</th><th>chức năng</th><th>H<sup>+</sup> ra ngoài trên mỗi 2 e<sup>−</sup></th></tr>
        <tr><td>I, NADH dehydrogenase</td><td>NADH → Q</td><td>${M.COMPLEX[0][1]}</td></tr>
        <tr><td>II, succinate dehydrogenase</td><td>succinate → Q (qua FADH<sub>2</sub>)</td><td>${M.COMPLEX[1][1]}</td></tr>
        <tr><td>III, cytochrome <i>bc</i><sub>1</sub></td><td>QH<sub>2</sub> → cyt <i>c</i></td><td>${M.COMPLEX[2][1]}</td></tr>
        <tr><td>IV, cytochrome oxidase</td><td>cyt <i>c</i> → O<sub>2</sub></td><td>${M.COMPLEX[3][1]}</td></tr>
      </table>
      <p>Electron từ NADH đi qua I, III và IV: ${M.COMPLEX[0][1]} + ${M.COMPLEX[2][1]} + ${M.COMPLEX[3][1]} = <b>${M.H_NADH} H<sup>+</sup></b> được bơm. Electron từ succinate vào ở Phức hợp II, chính là succinate dehydrogenase của chu trình acid citric, và bỏ qua Phức hợp I: <b>${M.H_SUCC} H<sup>+</sup></b>. Đó là lý do FADH<sub>2</sub> có giá trị thấp hơn NADH.</p>
      <p>Phức hợp IV trao bốn electron cho một O<sub>2</sub>, tạo ra hai H<sub>2</sub>O. Oxygen là chất nhận electron cuối cùng; không có nó thì cả chuỗi dừng lại, và NADH không thể được oxi hóa lại ở đây.</p>`,
    cam: CHN, lit: 'protons', look: { block: 0 }, scene: 'chain',
    fig: "Electron đi qua, proton ra ngoài",
  },
  {
    kicker: '6.3', title: "Động lực proton", sub: "một cục pin qua màng",
    body: `
      <p class="lede">Bơm proton ra khỏi chất nền tạo ra cùng lúc hai građien: građien nồng độ (chất nền trở nên kiềm hơn) và građien điện (phía ngoài trở nên dương).</p>
      <div class="eq">${tex(String.raw`\Delta G = 2.303\,RT\,\Delta\mathrm{pH} + F\,\Delta\psi`)}</div>
      <p><b>Ví dụ có lời giải.</b> Trong ti thể đang hô hấp, ΔpH khoảng ${M.PMF.dpH} và Δψ khoảng ${M.PMF.dpsi} V. Ở 37 °C, phần hóa học là 2.303 × ${M.RT.toFixed(3)} × ${M.PMF.dpH} = ${M.dGchem.toFixed(1)} kJ/mol và phần điện là ${M.F} × ${M.PMF.dpsi} = ${M.dGelec.toFixed(1)} kJ/mol. Mỗi proton được bơm ra ngoài dự trữ khoảng <b>${M.dGH.toFixed(0)} kJ/mol</b>, phần lớn dưới dạng hiệu điện thế.</p>
      <p>Với một NADH, ${M.H_NADH} proton dự trữ khoảng ${M.H_NADH} × ${M.dGH.toFixed(1)} = ${M.captured.toFixed(0)} kJ/mol trong tổng ${Math.abs(M.dGtotal).toFixed(0)} do các electron giải phóng.</p>
      <p>Màng trong gần như không thấm proton, nên građien được giữ cho đến khi proton quay lại qua ATP synthase. Δψ đo được vào khoảng 0.15 đến 0.20 V; qua một lớp màng chỉ dày khoảng 5 nm, đó là điện trường vài trăm nghìn volt trên mỗi centimet.</p>`,
    cam: { target: [ST.pmf + 0.4, 0.2, 0], az: 0, el: 4, dist: 30 }, lit: 'pmfparts', look: { block: 0 }, scene: 'pmf',
    fig: "Điện tích và pH qua màng",
  },
  {
    kicker: '6.4', title: "ATP synthase", sub: "một động cơ quay chạy ngược",
    body: `
      <p class="lede">ATP synthase là một chiếc tuabin. Proton chảy ngược vào chất nền qua phần nằm trong màng của nó, F<sub>o</sub>, làm quay một vòng các tiểu đơn vị c và trục γ gắn vào đó. Trục quay bên trong F<sub>1</sub>, nơi ATP được tạo ra.</p>
      <p><b>Cơ chế thay đổi liên kết</b> (Paul Boyer). F<sub>1</sub> có ba tiểu đơn vị β xúc tác. Trục γ bất đối xứng buộc mỗi tiểu đơn vị ở một dạng khác nhau tại mọi thời điểm:</p>
      <ul>
        <li><b>lỏng</b> (L): gắn ADP và P<sub>i</sub>;</li>
        <li><b>chặt</b> (T): tạo ATP, mà bên trong vị trí này gần cân bằng với ADP + P<sub>i</sub>;</li>
        <li><b>mở</b> (O): thả ATP vừa tạo ra.</li>
      </ul>
      <p>Mỗi lần γ quay 120°, mọi vị trí chuyển sang bước kế tiếp, nên <b>${M.SYN.perTurn} ATP mỗi vòng quay đầy đủ</b>. Năng lượng không dùng để tạo liên kết mà để giải phóng ATP đang bị giữ chặt. Năm 1997, Noji và các cộng sự gắn một sợi actin phát huỳnh quang vào γ và quan sát nó quay dưới kính hiển vi.</p>
      <p><b>Số proton trên mỗi ATP.</b> Vòng c ở động vật có vú có ${M.SYN.c} tiểu đơn vị, nên một vòng quay đầy đủ cần ${M.SYN.c} proton để tạo ${M.SYN.perTurn} ATP: ${(M.SYN.c / M.SYN.perTurn).toFixed(2)} cho mỗi ATP. Đưa P<sub>i</sub> vào chất nền tốn thêm một proton, nên khoảng ${M.hPerATP.toFixed(1)}, thường làm tròn thành <b>4</b>.</p>`,
    cam: { target: [ST.synthase, -0.6, 0], az: 0.35, el: 24, dist: 30 }, lit: 'rotor', look: { block: 0 }, scene: 'synthase',
    fig: "Tuabin quay",
  },
  {
    kicker: '6.5', title: "Tổng số ATP", sub: "một glucose tạo ra bao nhiêu ATP",
    body: `
      <p class="lede">Với khoảng 4 proton trên mỗi ATP, NADH (${M.H_NADH} proton) tương đương ${M.PO.nadh} ATP và FADH<sub>2</sub> (${M.H_SUCC}) tương đương ${M.PO.fadh2}. Đây là các <b>tỉ số P/O</b>, số ATP tạo ra trên mỗi cặp electron đến oxygen.</p>
      <table class="data">
        <tr><th>nguồn, trên mỗi glucose</th><th>ATP</th></tr>
        ${M.TALLY.map(r => `<tr><td>${r[0].replace('FADH₂', 'FADH<sub>2</sub>')}</td><td>${r[1] === r[2] ? r[1] : `${r[1]} or ${r[2]}`}</td></tr>`).join('')}
        <tr><th>tổng</th><th>${M.total(1)} hoặc ${M.total(2)}</th></tr>
      </table>
      <p>NADH tạo ra trong đường phân nằm ở tế bào chất, và màng trong không có chất mang cho nó. Electron của nó đi vào qua một con thoi. <b>Con thoi malate–aspartate</b> (gan, tim) chuyển chúng đến NAD<sup>+</sup> trong chất nền, mỗi NADH tương đương ${M.PO.nadh} ATP. <b>Con thoi glycerol 3-phosphate</b> (cơ vân, não) chuyển chúng đến FAD, rồi Q, chỉ tương đương ${M.PO.fadh2}.</p>
      <p>Trong số ${M.total(1)}, chỉ 4 đến từ phosphoryl hóa ở mức cơ chất (2 trong đường phân, 2 GTP trong chu trình). ${M.total(1) - 4} còn lại, gần 90%, do ATP synthase tạo ra.</p>`,
    cam: { target: [ST.tally, -0.2, 0], az: 0, el: 3, dist: 34 }, lit: 'sources', look: { block: 0 }, scene: 'tally',
    fig: "ATP trên mỗi glucose",
  },
  {
    kicker: '6.6', title: "Chất độc và chất tách cặp", sub: "chặn dòng chảy, hoặc nối tắt nó",
    body: `
      <p class="lede">Vì chuỗi hô hấp và ATP synthase gắn kết với nhau, chặn một trong hai sẽ làm cả hai dừng lại, còn cắt đứt sự gắn kết thì chuỗi vẫn chạy mà không tạo ATP.</p>
      <p><b>Chất ức chế chuỗi hô hấp</b> chặn dòng electron ở một phức hợp. Mọi thứ phía trước vẫn ở trạng thái khử, không có proton nào được bơm, và sự tổng hợp ATP dừng lại:</p>
      <table class="data">
        <tr><th>chặn</th><th>chất ức chế</th></tr>
        ${M.COMPLEX.map(([n, , inh]) => `<tr><td>${n}</td><td>${inh}</td></tr>`).join('')}
        <tr><td>ATP synthase (F<sub>o</sub>)</td><td>oligomycin</td></tr>
      </table>
      <p>Cyanide gắn vào sắt của heme <i>a</i><sub>3</sub> trong Phức hợp IV, đúng chỗ oxygen cần gắn, vì thế nó gây chết trong vài phút. Oligomycin chặn kênh proton của ATP synthase; khi proton không còn đường quay lại, građien tăng lên cho đến khi các bơm không thể đẩy ngược lại nó nữa, và dòng electron cũng dừng.</p>
      <p><b>Chất tách cặp</b> cho proton quay lại qua màng mà không đi qua ATP synthase. 2,4-Dinitrophenol (DNP), một acid yếu tan trong màng, đưa chúng qua màng; nó từng được bán làm thuốc giảm cân vào thập niên 1930 và đã giết người do làm cơ thể quá nóng. Mô mỡ nâu làm điều tương tự một cách có chủ đích: <b>UCP1</b> (thermogenin) mở một lỗ rò proton, và năng lượng thoát ra dưới dạng nhiệt, giữ ấm cho trẻ sơ sinh và các loài động vật ngủ đông.</p>`,
    cam: CHN, lit: 'poison', look: { block: 1 }, scene: 'chain',
    fig: "Cyanide làm dừng chuỗi",
  },
];

export const PLATES = {
  rungs: { text: "Các chất mang được xếp theo thế khử chuẩn. Electron rơi từ trên (E°′ thấp) xuống dưới (E°′ cao).", facts: () => L.map(([cp, e]) => [cp, `${v3(e)} V`]) },
  pair: { text: "Hai electron từ một NADH, được giải phóng từng bước trên đường đến oxygen.", facts: () => [["NADH → O₂", `${f1(M.dGtotal)} kJ/mol`]] },
  membrane: { text: "Màng trong ti thể, gấp thành các mào ở ti thể thật và gần như không thấm proton.", facts: () => [] },
  complexes: { text: "Phức hợp I đến IV. I, III và IV là các bơm proton; II đưa electron của succinate vào Q.", facts: () => M.COMPLEX.map(([n, h]) => [n, `${h} H⁺`]) },
  carriers: { text: "Ubiquinone chuyển electron bên trong màng từ I và II đến III; cytochrome c mang chúng từ III đến IV ở mặt ngoài.", facts: () => [] },
  electrons: { text: "Cặp electron từ một NADH, di chuyển từ chất mang này sang chất mang khác.", facts: s => [['stage', ['NADH', "Phức hợp I", 'Q', "Phức hợp III", "cyt c", "Phức hợp IV", 'O₂'][Math.min(Math.round(Math.min(M.chainAt(s.c) / 4, 1) * 6), 6)]]] },
  protons: { text: "Số proton mà mỗi phức hợp bơm từ chất nền sang khoang gian màng khi cặp electron đi qua.", facts: () => [["trên mỗi NADH", `${M.H_NADH}`], ["trên mỗi succinate", `${M.H_SUCC}`]] },
  poison: { text: "Cyanide giữ chặt Phức hợp IV. Các electron chờ ở cytochrome c, và không có proton nào được bơm ở bất kỳ đâu.", facts: () => [] },
  gradient: { text: "Phía ngoài có nhiều proton hơn phía trong, và mang điện dương: cả hai đều đẩy proton quay vào chất nền.", facts: () => [['ΔpH', `${M.PMF.dpH}`], ["Δψ", `${M.PMF.dpsi} V`]] },
  pmfparts: { text: "Năng lượng tự do khi đưa một proton quay vào, tách thành phần nồng độ và phần hiệu điện thế.", facts: () => [["phần ΔpH", `${M.dGchem.toFixed(1)} kJ/mol`], ["phần Δψ", `${M.dGelec.toFixed(1)} kJ/mol`], ['total', `${M.dGH.toFixed(1)} kJ/mol`]] },
  synmembrane: { text: "Màng trong, với Fo, kênh proton, nằm trong đó.", facts: () => [] },
  rotor: { text: "Vòng c và trục γ quay cùng nhau. Chỗ cong của γ đẩy mỗi vị trí β sang dạng kế tiếp.", facts: () => [["tiểu đơn vị c", `${M.SYN.c}`], ["H⁺ mỗi vòng quay", `${M.SYN.c}`]] },
  f1: { text: "Đầu F₁: ba tiểu đơn vị α và ba tiểu đơn vị β. Màu nhạt: mở; xanh lam nhạt: lỏng, giữ ADP + Pᵢ; xanh lam đậm: chặt, đang tạo ATP.", facts: () => [["ATP mỗi vòng quay", `${M.SYN.perTurn}`]] },
  hplus: { text: "Proton chảy ngược xuống građien của chúng, mỗi proton làm vòng quay thêm một tiểu đơn vị c.", facts: () => [["trên mỗi ATP", `about ${M.hPerATP.toFixed(1)}`]] },
  atp: { text: "ATP được thả ra từ vị trí mở.", facts: () => [] },
  sources: { text: "Mọi ATP từ một glucose, theo nguồn, với con thoi malate–aspartate.", facts: () => [['total', `${M.total(1)} (${M.total(2)} với con thoi glycerol 3-phosphate)`]] },
};
