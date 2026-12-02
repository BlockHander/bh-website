// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number and truth table comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const b8 = x => x.toString(2).padStart(M.AW, '0').replace(/(\d{4})(\d{4})/, '$1 $2');
const sup = n => String(n).split('').map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d] ?? d).join('');
const ov = s => `<span style="text-decoration: overline">${s}</span>`;

export const PAGES = [
  {
    kicker: "Chương 2", title: "Logic tổ hợp", sub: "các mạch có đầu ra chỉ phụ thuộc vào đầu vào hiện tại",
    body: `
      <p class="lede">Chương 1 cộng các số trên giấy. Một bộ xử lý cộng chúng bằng các mạch xây từ một nhúm bộ phận đơn giản gọi là cổng logic.</p>
      <p>Hình là một <b>bộ cộng đầy đủ</b>: năm cổng cộng ba bit, hai bit của một cột và số nhớ đi vào, và cho ra một bit tổng và một số nhớ ra. Nó chạy qua cả tám tổ hợp đầu vào. Dây đỏ mang số 1, dây xám mang số 0.</p>
      ${tbl(['A', 'B', "Cin", "Cout", 'S'], M.FA_ROWS.map(r => [r.a, r.b, r.c, r.cout, r.s]))}
      <p>Đầu ra của nó chỉ phụ thuộc vào các đầu vào ở thời điểm này: nó không có bộ nhớ. Các mạch như vậy là <b>tổ hợp</b>. Chương này xây chúng từ transistor: cổng, đại số Boole, bộ ghép kênh, bộ cộng và cuối cùng là <b>ALU</b>, trái tim số học của một bộ xử lý. Chương 3 thêm bộ nhớ.</p>`,
    cam: { target: [ST.fa0 - 0.4, 0.8, 0], az: 0, el: 6, dist: 46 }, lit: 'fa', look: {}, scene: 'fa0',
    fig: "Một bộ cộng đầy đủ, từng hàng",
  },
  {
    kicker: '2.1', title: "Transistor như công tắc", sub: "CMOS: một công tắc ở trên, một công tắc ở dưới",
    body: `
      <p class="lede">Một transistor trong chip số được dùng như một công tắc mà một dây bật tắt. Một bộ xử lý hiện đại có hàng tỉ cái.</p>
      <p>Chip dùng hai loại, gọi chung là <b>CMOS</b> (bán dẫn oxit kim loại bù):</p>
      <ul><li>một transistor <b>nMOS</b> dẫn khi cực cổng của nó là 1;</li><li>một transistor <b>pMOS</b> dẫn khi cực cổng của nó là 0 (cái bong bóng trên ký hiệu của nó).</li></ul>
      <p>Cổng đơn giản nhất, bộ đảo (NOT), gồm mỗi loại một cái. pMOS nối đầu ra với nguồn, nMOS nối với đất, và đầu vào điều khiển cả hai. Khi A là 0, pMOS bật và kéo Y lên 1. Khi A là 1, nMOS bật và kéo Y xuống 0. Mỗi lúc chỉ đúng một cái bật, nên đầu ra luôn được điều khiển và hầu như không có dòng điện chạy giữa nguồn và đất, đó là lý do CMOS tốn rất ít điện khi nghỉ.</p>
      <p>Cùng ý tưởng đó xây nên mọi cổng. Cổng NAND đặt hai pMOS song song phía trên đầu ra và hai nMOS nối tiếp phía dưới: ${M.NAND_T} transistor. Cổng AND là một NAND theo sau bởi một bộ đảo, ${M.AND_T} transistor, đó là lý do người thiết kế nghĩ bằng NAND và NOR.</p>`,
    cam: { target: [ST.cmos, 0, 0], az: 0, el: 4, dist: 42 }, lit: 'fets', look: {}, scene: 'cmos',
    fig: "Một bộ đảo CMOS",
  },
  {
    kicker: '2.2', title: "Cổng logic", sub: "sáu hàm và bảng chân trị của chúng",
    body: `
      <p class="lede">Một cổng nhận các bit vào và cho một bit ra. <b>Bảng chân trị</b> của nó liệt kê đầu ra cho mọi tổ hợp đầu vào: với <i>n</i> đầu vào, có 2${sup('n')} hàng.</p>
      ${tbl(['A', 'B', 'AND', 'OR', 'XOR', 'NAND', 'NOR'], M.rows(2).map(([a, b]) => [a, b, ...M.GATES.slice(0, 5).map(g => g[1](a, b))]))}
      <ul>${M.GATES.map(([n, , d]) => `<li><b>${n}</b>: 1 khi ${d}.</li>`).join('')}</ul>
      <p>Trong ký hiệu Boole, AND được viết như một tích (<i>AB</i>), OR như một tổng (<i>A</i> + <i>B</i>), XOR là <i>A</i> ⊕ <i>B</i>, và NOT bằng một gạch ngang trên đầu (${ov("<i>A</i>")}) hoặc một dấu phẩy trên.</p>
      <p>Chỉ riêng NAND có thể xây mọi cổng khác: NOT A là A NAND A, AND là NAND rồi NOT, và OR là NAND của các đầu vào đảo (trang sau). NOR cũng vậy. Các cổng có tính chất này được gọi là <b>vạn năng</b>.</p>`,
    cam: { target: [ST.gates, 1.4, 0], az: 0, el: 6, dist: 48 }, lit: 'six', look: {}, scene: 'gates',
    fig: "Sáu cổng, bốn hàng",
  },
  {
    kicker: '2.3', title: "Đại số Boole", sub: "các quy tắc để viết lại mạch",
    body: `
      <p class="lede">Đại số Boole cho phép bạn viết lại một mạch thành mạch nhỏ hơn hoặc nhanh hơn mà vẫn tính cùng một hàm.</p>
      <p>Hầu hết các quy tắc trông như đại số thông thường: <i>A</i>·1 = <i>A</i>, <i>A</i> + 0 = <i>A</i>, và <i>A</i>(<i>B</i> + <i>C</i>) = <i>AB</i> + <i>AC</i>. Một số thì không: <i>A</i> + <i>A</i> = <i>A</i>, <i>A</i> + 1 = 1, <i>A</i> + ${ov("<i>A</i>")} = 1, <i>A</i>${ov("<i>A</i>")} = 0, và <i>A</i> + <i>AB</i> = <i>A</i>.</p>
      <p>Cặp quy tắc hữu ích nhất là <b>các định luật De Morgan</b>:</p>
      <p>${ov("<i>AB</i>")} = ${ov("<i>A</i>")} + ${ov("<i>B</i>")} &nbsp;&nbsp;và&nbsp;&nbsp; ${ov("<i>A</i> + <i>B</i>")} = ${ov("<i>A</i>")}·${ov("<i>B</i>")}</p>
      <p>Nói bằng lời: NAND là OR với các đầu vào đảo, và NOR là AND với các đầu vào đảo. Hình kiểm tra định luật thứ nhất bằng cách duy nhất mà một bảng chân trị làm được, từng hàng một:</p>
      ${tbl(['A', 'B', 'NAND', "NOT A hoặc NOT B"], M.DM_ROWS.map(r => [r.a, r.b, r.nand, r.orInv]))}
      <p>“Đẩy cái bong bóng” là cách người thiết kế dùng nó: một bộ đảo có thể trượt qua một cổng nếu cổng đổi từ AND sang OR (hoặc ngược lại) và mọi dây khác đi qua nó bị đảo.</p>`,
    cam: { target: [ST.demorgan + 0.4, 0.6, 0], az: 0, el: 6, dist: 44 }, lit: 'orinv', look: {}, scene: 'demorgan',
    fig: "Hai mạch, một hàm",
  },
  {
    kicker: '2.4', title: "Từ bảng chân trị đến mạch", sub: "tổng của các tích",
    body: `
      <p class="lede">Bất kỳ bảng chân trị nào cũng có thể được biến thành mạch một cách máy móc: một cổng AND cho mỗi hàng có đầu ra là 1, và một cổng OR để gộp chúng.</p>
      <p>Hàm trong hình là <b>đa số</b>: Y là 1 khi có ít nhất hai trong A, B, C là 1. Nó bằng 1 ở ${M.MINTERMS.length} hàng:</p>
      ${tbl(['A', 'B', 'C', 'Y'], M.MAJ_ROWS.map(r => [r.a, r.b, r.c, r.y]))}
      <p>Mỗi hàng đó là một tích (một <b>minterm</b>): ${ov("<i>A</i>")}<i>BC</i>, <i>A</i>${ov("<i>B</i>")}<i>C</i>, <i>AB</i>${ov("<i>C</i>")}, <i>ABC</i>. OR của chúng là <b>tổng các tích</b>, đúng nhưng lớn: bốn cổng AND 3 đầu vào và một cổng OR.</p>
      <p>Hãy rút gọn. <i>ABC</i> có thể ghép với mỗi hạng tử còn lại: ${ov("<i>A</i>")}<i>BC</i> + <i>ABC</i> = <i>BC</i>(${ov("<i>A</i>")} + <i>A</i>) = <i>BC</i>, và tương tự cho <i>AC</i> và <i>AB</i> (quy tắc <i>X</i> + <i>X</i> = <i>X</i> cho phép dùng <i>ABC</i> ba lần). Kết quả là mạch trong hình:</p>
      <p><b>Y = <i>AB</i> + <i>AC</i> + <i>BC</i></b></p>
      <p><b>Bản đồ Karnaugh</b> làm việc nhóm tương tự bằng mắt cho đến khoảng bốn đầu vào; các công cụ thiết kế làm bằng thuật toán cho hàng nghìn đầu vào. Số nhớ ra của bộ cộng đầy đủ chính là hàm đa số này.</p>`,
    cam: { target: [ST.sop - 0.4, 0.6, 0], az: 0, el: 6, dist: 57 }, lit: 'sopc', look: {}, scene: 'sop',
    fig: "Đa số của ba",
  },
  {
    kicker: '2.5', title: "Bộ ghép kênh và bộ giải mã", sub: "chọn và lựa",
    body: `
      <p class="lede">Một bộ xử lý đầy những lựa chọn: đọc thanh ghi nào, ghi lại giá trị nào, địa chỉ nào đến tiếp theo. Bộ phận đưa ra lựa chọn là <b>bộ ghép kênh</b>.</p>
      <p>Một bộ ghép kênh 2 sang 1 (một <b>mux</b>) có hai đầu vào dữ liệu, D0 và D1, và một đầu vào chọn S. Khi S là 0 đầu ra là D0; khi S là 1 đầu ra là D1:</p>
      <p>Y = ${ov("<i>S</i>")}·D0 + <i>S</i>·D1</p>
      <p>Mỗi cổng AND chỉ cho đầu vào dữ liệu của nó đi qua khi tín hiệu chọn cho phép, và cổng OR lấy cái nào đi qua được. Một mux có 2${sup('k')} đầu vào cần <i>k</i> bit chọn. Dữ liệu rộng hơn chỉ lặp lại mạch: một mux 2 sang 1 rộng 32 bit là 32 mux dùng chung một S.</p>
      <p><b>Bộ giải mã</b> làm việc ngược lại: <i>n</i> bit vào bật đúng một trong 2${sup('n')} đầu ra. Một bộ giải mã 2 sang 4 nhận ${c('10')} sẽ nâng đầu ra ${M.DEC(1, 0).indexOf(1)}. Bộ giải mã chọn một thanh ghi trong tập thanh ghi hoặc một hàng trong bộ nhớ.</p>
      ${tbl(['A1', 'A0', 'Y0', 'Y1', 'Y2', 'Y3'], M.rows(2).map(([a1, a0]) => [a1, a0, ...M.DEC(a1, a0)]))}`,
    cam: { target: [ST.mux + 1.6, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'muxg', look: {}, scene: 'mux',
    fig: "Một bộ ghép kênh 2 sang 1",
  },
  {
    kicker: '2.6', title: "Bộ cộng", sub: "bộ cộng bán phần và bộ cộng đầy đủ",
    body: `
      <p class="lede">Cộng hai bit cho một kết quả 2 bit: 1 + 1 = ${c('10')}. Bit thấp của nó là A XOR B, bit cao là A AND B.</p>
      ${tbl(['A', 'B', "C (số nhớ)", "S (tổng)"], M.HA_ROWS.map(r => [r.a, r.b, r.c, r.s]))}
      <p>Đó là <b>bộ cộng bán phần</b>: một XOR và một AND. Nó là “bán phần” vì không có số nhớ vào, nên chỉ cộng được cột ngoài cùng bên phải.</p>
      <p>Mọi cột khác có ba bit để cộng. <b>Bộ cộng đầy đủ</b> ở trang đầu của chương gồm hai bộ cộng bán phần và một cổng OR:</p>
      <p>S = <i>A</i> ⊕ <i>B</i> ⊕ C<sub>in</sub> &nbsp;&nbsp; C<sub>out</sub> = <i>AB</i> + C<sub>in</sub>(<i>A</i> ⊕ <i>B</i>)</p>
      <p>Đọc số nhớ bằng lời: một cột nhớ ra nếu nó tự <b>sinh</b> ra số nhớ (<i>AB</i>: cả hai bit là 1), hoặc nếu nó <b>truyền</b> số nhớ đi vào (đúng một bit là 1, và C<sub>in</sub> là 1). Hai ý tưởng đó, sinh và truyền, là nền tảng của các bộ cộng nhanh hơn.</p>`,
    cam: { target: [ST.half - 0.4, 0.6, 0], az: 0, el: 6, dist: 34 }, lit: 'ha', look: {}, scene: 'half',
    fig: "Một bộ cộng bán phần",
  },
  {
    kicker: '2.7', title: "Bộ cộng nhớ lan truyền", sub: "một bộ cộng đầy đủ cho mỗi bit, và một khoảng chờ",
    body: `
      <p class="lede">Để cộng các số <i>n</i> bit, đặt <i>n</i> bộ cộng đầy đủ cạnh nhau và nối mỗi số nhớ ra với số nhớ vào kế tiếp.</p>
      <p>Hình cộng ${M.RA} + ${M.RB} (${c(M.RA.toString(2).padStart(4, '0'))} + ${c(M.RB.toString(2).padStart(4, '0'))}) bằng ${M.RW} bộ cộng đầy đủ. Bit 0 ở bên phải với số nhớ vào là 0. Đáp số, ${M.RSUM}, cần một bit thứ năm: số nhớ ra của tầng cuối.</p>
      <p>Điểm vướng là thời gian. Bit 3 không thể biết tổng của nó cho đến khi số nhớ vào ổn định, mà số nhớ đó phải chờ bit 2, bit 2 lại chờ bit 1. Số nhớ <b>lan</b> qua mọi tầng. Nếu một tầng mất ${M.T_FA} ps từ số nhớ vào đến số nhớ ra (giả định), một bộ cộng nhớ lan truyền ${M.W32} bit có thể mất ${M.W32} × ${M.T_FA} = ${M.T32} ps, tức ${M.T32 / 1000} ns. Với một phép cộng mỗi chu kỳ xung nhịp, chỉ riêng điều đó đã giới hạn xung nhịp ở khoảng ${(1000 / M.T32).toFixed(2)} GHz.</p>
      <p>Các bộ cộng nhanh hơn tính các số nhớ song song. Bộ cộng <b>nhìn trước số nhớ</b> xác định, từ các tín hiệu sinh và truyền của cả một nhóm bit cùng lúc, xem có số nhớ ra khỏi nhóm hay không. Bộ cộng tiền tố đẩy điều này đến độ trễ tăng theo log₂ <i>n</i> thay vì <i>n</i>, với cái giá là nhiều cổng hơn. Phép trừ không cần bộ cộng mới: A − B = A + ${ov('B')} + 1, tức B đảo với số nhớ vào đặt là 1 (bù hai của Chương 1).</p>`,
    cam: { target: [ST.ripple, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'carrychain', look: {}, scene: 'ripple',
    fig: "Một bộ cộng nhớ lan truyền 4 bit",
  },
  {
    kicker: '2.8', title: "ALU", sub: "một khối, nhiều phép toán",
    body: `
      <p class="lede"><b>Khối số học và logic</b> tính bất cứ thứ gì lệnh yêu cầu: cộng, trừ, AND, OR, so sánh. Nó là một bộ cộng cùng vài cổng, với một bộ ghép kênh chọn kết quả.</p>
      <p>Một vài bit điều khiển chọn phép toán. Trong một thiết kế sách giáo khoa phổ biến cho RISC-V (Harris và Harris), ba bit làm việc đó:</p>
      ${tbl(["điều khiển ALU", 'operation', `A = ${M.AA}, B = ${M.AB}`], M.OPS.map(([n, f, code]) => [c(code), n, `${b8(f(M.AA, M.AB))} = ${f(M.AA, M.AB)}`]))}
      <p>Phép trừ dùng lại bộ cộng: đảo B và đặt số nhớ vào là 1, cho ${M.AA} + ${b8((~M.AB) & 255)} + 1 = ${M.SUBX} (8 bit). <b>Set less than</b> (slt) cho ra 1 nếu A &lt; B và 0 nếu không; nó được tính từ dấu của A − B (có hiệu chỉnh cho tràn số).</p>
      <p>ALU còn báo <b>cờ zero</b>, bằng 1 khi mọi bit kết quả là 0. Một lệnh rẽ nhánh kiểu “nếu A bằng B” thực hiện phép trừ rồi kiểm tra zero; Chương 5 nối nó với bộ đếm chương trình.</p>`,
    cam: { target: [ST.alu, 0.6, 0], az: 0, el: 6, dist: 44 }, lit: 'alu', look: {}, scene: 'alu',
    fig: "ALU, năm phép toán",
  },
  {
    kicker: '2.9', title: "Độ trễ lan truyền", sub: "đường tới hạn quyết định tốc độ",
    body: `
      <p class="lede">Một cổng không trả lời tức thì. <b>Độ trễ lan truyền</b> của nó là thời gian từ lúc đầu vào thay đổi đến khi đầu ra ổn định, hàng chục picô giây trong một chip hiện đại.</p>
      <p>Độ trễ của một mạch là độ trễ của đường chậm nhất từ một đầu vào bất kỳ đến một đầu ra bất kỳ, tức <b>đường tới hạn</b>. Với các độ trễ cổng giả định này:</p>
      ${tbl(['gate', 'delay'], [['XOR', `${M.D.xor} ps`], ['AND', `${M.D.and} ps`], ['OR', `${M.D.or} ps`]])}
      <p>các đường đi qua bộ cộng đầy đủ là:</p>
      ${tbl(['path', 'delay'], M.PATHS.map(p => [p[0], `${M.pathDelay(p)} ps`]))}
      <p>Đường tới hạn là <b>${M.CRIT[0]}</b>, ${M.pathDelay(M.CRIT)} ps. Tổng sẵn sàng sớm hơn, nhưng không đầu ra nào đáng tin cho đến ${M.pathDelay(M.CRIT)} ps sau khi các đầu vào thay đổi.</p>
      <p>Đây là nguồn gốc của tốc độ xung nhịp. Chương 3 đặt các thanh ghi trước và sau một khối logic; xung nhịp không thể nhanh hơn thời gian đường chậm nhất giữa chúng cần để ổn định. Người thiết kế rút ngắn các đường tới hạn bằng cấu trúc nhanh hơn (bộ cộng nhìn trước), ít cổng nối tiếp hơn, hoặc bằng cách chia công việc thành các giai đoạn, tức là đường ống (Chương 6).</p>`,
    cam: { target: [ST.delay - 0.4, 0.6, 0], az: 0, el: 6, dist: 46 }, lit: 'fadelay', look: {}, scene: 'delay',
    fig: "Đường tới hạn",
  },
];

const at = (s, k) => M.T(s, k);
const faRow = s => M.FA_ROWS[M.rowAt(at(s, 'fa0'), M.RUN.fa0, 3)];
export const PLATES = {
  fa: { text: "Một bộ cộng đầy đủ: S = A ⊕ B ⊕ Cin, Cout = AB + Cin(A ⊕ B).", facts: s => { const r = faRow(s); return [['inputs', `${r.a} ${r.b} ${r.c}`], ["Cout S", `${r.cout} ${r.s}`]]; } },
  rails: { text: "Điện áp nguồn là logic 1, đất là logic 0.", facts: () => [['1', 'VDD'], ['0', 'ground']] },
  fets: { text: "pMOS dẫn khi cực cổng của nó là 0; nMOS dẫn khi là 1. Đúng một cái bật.", facts: s => { const a = M.cmosAt(at(s, 'cmos')).a; return [['pMOS', a ? 'off' : 'on'], ['nMOS', a ? 'on' : 'off']]; } },
  outnode: { text: "Đầu ra được nối với nguồn hoặc với đất, không bao giờ cả hai.", facts: s => [['Y', 1 - M.cmosAt(at(s, 'cmos')).a]] },
  input: { text: "Đầu vào điều khiển cả hai cực cổng cùng lúc.", facts: s => [['A', M.cmosAt(at(s, 'cmos')).a]] },
  six: { text: "Sáu cổng cơ bản, cùng nhận các đầu vào như nhau.", facts: s => { const [a, b] = M.rows(2)[M.rowAt(at(s, 'gates'), M.RUN.gates, 2)]; return M.GATES.map(([n, f]) => [n, n === 'NOT' ? f(a) : f(a, b)]); } },
  nand1: { text: "NAND: chỉ bằng 0 khi cả hai đầu vào là 1.", facts: () => M.DM_ROWS.map(r => [`${r.a} ${r.b}`, r.nand]) },
  orinv: { text: "Đảo từng đầu vào rồi OR: cùng bảng với NAND (De Morgan).", facts: () => M.DM_ROWS.map(r => [`${r.a} ${r.b}`, r.orInv]) },
  ttable: { text: "Đa số: 1 khi hai hoặc nhiều đầu vào là 1.", facts: () => [["các hàng có Y = 1", M.MINTERMS.length], ['of', 8]] },
  sopc: { text: "Y = AB + AC + BC: ba cổng AND, rồi OR.", facts: s => { const r = M.MAJ_ROWS[M.rowAt(at(s, 'sop'), M.RUN.sop, 3)]; return [["A B C", `${r.a} ${r.b} ${r.c}`], ['Y', r.y]]; } },
  muxg: { text: "Y = S̄·D0 + S·D1.", facts: s => { const r = M.MUX_ROWS[M.rowAt(at(s, 'mux'), M.RUN.mux, 3)]; return [['S', r.s], ["D0, D1", `${r.d0}, ${r.d1}`], ['Y', r.y]]; } },
  muxsym: { text: "Ký hiệu của bộ ghép kênh: các đầu vào ở cạnh rộng, đầu chọn ở cạnh nghiêng.", facts: () => [['inputs', "2ᵏ dữ liệu, k chọn"]] },
  ha: { text: "Bộ cộng bán phần: S = A ⊕ B, C = AB.", facts: s => { const r = M.HA_ROWS[M.rowAt(at(s, 'half'), M.RUN.half, 2)]; return [["A + B", `${r.a} + ${r.b}`], ["C S", `${r.c} ${r.s}`]]; } },
  chain: { text: `${M.RW} bộ cộng đầy đủ, bit 0 ở bên phải.`, facts: () => [['A', M.RA.toString(2).padStart(4, '0')], ['B', M.RB.toString(2).padStart(4, '0')]] },
  carrychain: { text: `Số nhớ đi qua mọi tầng: mỗi tầng ${M.T_FA} ps (giả định).`, facts: s => [["số tầng đã ổn định", Math.min(M.rippleAt(at(s, 'ripple')).k, M.RW)], ["trường hợp xấu nhất với 32 bit", `${M.T32} ps`]] },
  sums: { text: "Mỗi bit tổng chỉ chốt sau khi số nhớ vào của nó đến.", facts: () => [['sum', `${M.RIP.c[M.RW]}${[...M.RIP.s].reverse().join('')} = ${M.RSUM}`]] },
  alu: { text: "ALU: một bộ cộng, các cổng logic và một bộ ghép kênh chọn kết quả.", facts: s => { const o = M.OPS[M.aluAt(at(s, 'alu')).k]; return [['operation', o[0]], ['result', o[1](M.AA, M.AB)]]; } },
  operands: { text: "Hai toán hạng 8 bit.", facts: () => [['A', b8(M.AA)], ['B', b8(M.AB)]] },
  aluout: { text: "Kết quả, và cờ zero (bằng 1 khi kết quả là 0).", facts: s => { const r = M.OPS[M.aluAt(at(s, 'alu')).k][1](M.AA, M.AB); return [['result', r], ['zero', +(r === 0)]]; } },
  aluctl: { text: "Các bit điều khiển từ lệnh chọn phép toán.", facts: () => M.OPS.map(([n, , code]) => [code, n]) },
  fadelay: { text: "Mọi đường từ một đầu vào đến một đầu ra; đường chậm nhất là đường tới hạn.", facts: s => { const p = M.PATHS[M.delayAt(at(s, 'delay')).k]; return [['path', p[0]], ['delay', `${M.pathDelay(p)} ps`], ['critical', `${M.pathDelay(M.CRIT)} ps`]]; } },
};
