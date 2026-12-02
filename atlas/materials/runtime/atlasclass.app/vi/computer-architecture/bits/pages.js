// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const minus = x => String(x).replace('-', '−');
const sup = n => String(n).split('').map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d] ?? d).join('');
const big = n => n.toLocaleString('en-US');
const A = M.ADD, W = M.WRAP, O = M.SOVF;

export const PAGES = [
  {
    kicker: "Chương 1", title: "Bit và các con số", sub: "một cỗ máy gồm các công tắc lưu một con số thế nào",
    body: `
      <p class="lede">Bên trong máy tính chỉ có các công tắc, mỗi công tắc hoặc bật hoặc tắt. Mọi thứ nó lưu trữ, từ một bài hát đến một bảng tính, đều được ghi bằng hai trạng thái ấy.</p>
      <p>Một công tắc lưu một <b>bit</b>, là 0 hoặc 1. Tám bit tạo thành một <b>byte</b>, và một byte có 2${sup(M.N)} = ${M.SPAN} mẫu bit khác nhau. Hình đang giữ một mẫu: ${c(M.bin(M.BYTE))}.</p>
      <p>Nó có nghĩa là gì? Các bit không cho biết. Đọc như một số nguyên không dấu, nó là ${M.BYTE}. Đọc như văn bản, ASCII ánh xạ ${M.BYTE} thành chữ ${c(`'${M.BYTE_CHAR}'`)}. Viết cho con người đọc, nó là ${c(M.hex(M.BYTE))}. Ý nghĩa đến từ lệnh sử dụng các bit, không phải từ chính các bit.</p>
      <p>Chương này nói về các mẫu bit chứa số: số nguyên dương, số âm và phân số. Mỗi định dạng có một số bit cố định, và giới hạn ấy là nơi xuất hiện những điều bất ngờ: tổng quay vòng, số dương hóa thành số âm, và số thập phân không thể lưu chính xác.</p>`,
    cam: { target: [ST.byte, 1.4, 0], az: 0, el: 8, dist: 56 }, lit: 'readings', look: {}, scene: 'byte',
    fig: "Một byte, ba cách đọc",
  },
  {
    kicker: '1.1', title: "Giá trị theo vị trí trong hệ nhị phân", sub: "mỗi vị trí có giá trị gấp đôi vị trí bên phải nó",
    body: `
      <p class="lede">Các vị trí thập phân có giá trị 1, 10, 100. Các vị trí nhị phân có giá trị 1, 2, 4, 8 và cứ thế: mỗi vị trí gấp 2 lần vị trí bên phải nó.</p>
      <p>Trong một số 8 bit, các vị trí có giá trị ${M.WEIGHTS.join(', ')}. Vị trí ngoài cùng bên trái là <b>bit có trọng số lớn nhất</b>, vị trí ngoài cùng bên phải là bit <b>có trọng số nhỏ nhất</b>. Giá trị là tổng các trọng số ở những chỗ bit bằng 1:</p>
      <p>${c(M.bin(M.PLACE))} = ${M.PLACE_TERMS.join(' + ')} = <b>${M.PLACE}</b></p>
      <p>Hình đọc các bit từ trái sang phải và cộng từng trọng số vào tổng đang chạy.</p>
      <p><b>Từ thập phân sang nhị phân.</b> Chia cho 2 liên tiếp; các số dư, đọc từ cuối lên đầu, chính là các bit:</p>
      ${tbl(['number', '÷ 2', 'remainder'], M.DIVS.map(([x, q, r]) => [x, q, r]))}
      <p>Đọc từ dưới lên: ${c(M.DIVS.map(d => d[2]).reverse().join(''))}. Với <i>n</i> bit, giá trị không dấu lớn nhất là 2${sup('n')} − 1: ${M.SPAN - 1} với 8 bit, ${big(2 ** 16 - 1)} với 16 bit, ${big(2 ** 32 - 1)} với 32 bit.</p>`,
    cam: { target: [ST.place, 1.4, 0], az: 0, el: 8, dist: 45 }, lit: 'sum', look: {}, scene: 'place',
    fig: "Cộng các trọng số",
  },
  {
    kicker: '1.2', title: "Hệ thập lục phân", sub: "bốn bit cho một chữ số",
    body: `
      <p class="lede">Những hàng bit dài khó đọc và dễ chép sai. Hệ thập lục phân, cơ số 16, viết chúng theo từng nhóm bốn.</p>
      <p>Bốn bit (một <b>nibble</b>) có 16 mẫu, đúng bằng 16 chữ số hex: 0–9, rồi A, B, C, D, E, F cho 10 đến 15. Vì vậy mỗi chữ số hex tương ứng một nibble, và một byte luôn là hai chữ số hex.</p>
      <p>Tách ${c(M.bin(M.PLACE))} thành ${c(M.bitsOf(M.NIBBLES[0], 4).join(''))} và ${c(M.bitsOf(M.NIBBLES[1], 4).join(''))}: ${M.NIBBLES[0]} là ${c(M.HEX_DIGIT(M.NIBBLES[0]))} và ${M.NIBBLES[1]} là ${c(M.HEX_DIGIT(M.NIBBLES[1]))}, nên byte đó là ${c(M.hex(M.PLACE))}. Kiểm tra: ${M.NIBBLES[0]} × 16 + ${M.NIBBLES[1]} = ${M.PLACE}.</p>
      <p>Tiền tố ${c('0x')} đánh dấu một số hex trong C, Java, Python và hợp ngữ. Bạn gặp hex ở mọi nơi bit được hiển thị cho con người: địa chỉ bộ nhớ (${c('0x7FFC0010')}), lệnh máy, và màu web, nơi #3D63A8 là ba byte: đỏ ${M.RGB[0]}, lục ${M.RGB[1]}, lam ${M.RGB[2]}.</p>
      ${tbl(['binary', 'hex', 'decimal'], [[c('1001'), '9', 9], [c('1010'), 'A', 10], [c('1100'), 'C', 12], [c('1111'), 'F', 15]])}`,
    cam: { target: [ST.hex, 0.6, 0], az: 0, el: 8, dist: 42 }, lit: 'hexdigits', look: {}, scene: 'hex',
    fig: "Một byte là hai chữ số hex",
  },
  {
    kicker: '1.3', title: "Phép cộng nhị phân", sub: "các số nhớ lan sang trái",
    body: `
      <p class="lede">Phép cộng nhị phân là phép cộng theo cột bạn đã học ở trường, chỉ với hai chữ số.</p>
      <p>Ở mỗi cột, cộng hai bit và số nhớ từ cột trước. Bốn trường hợp:</p>
      ${tbl(["tổng của cột", 'write', "nhớ ra"], [['0', '0', '0'], ['1', '1', '0'], ["2 (nhị phân 10)", '0', '1'], ["3 (nhị phân 11)", '1', '1']])}
      <p>Hình cộng ${A.a} và ${A.b}, từng cột từ bên phải. Các số nhớ (màu đỏ) dịch sang trái một cột mỗi bước:</p>
      <p>${c(M.bin(A.a))} + ${c(M.bin(A.b))} = ${c(M.bin(A.sum))} = ${A.sum}</p>
      <p>Đó là toàn bộ phép cộng trong phần cứng. Chương 2 xây dựng nó từ các cổng logic: một mạch nhỏ cho mỗi cột, gọi là <b>bộ cộng đầy đủ</b>, với mỗi số nhớ được nối vào cột kế tiếp. Vì số nhớ có thể lan qua mọi cột, một bộ cộng rộng cần thời gian để ổn định, và điều đó ảnh hưởng đến tốc độ chạy tối đa của bộ xử lý.</p>`,
    cam: { target: [ST.add, 2.0, 0], az: 0, el: 8, dist: 42 }, lit: 'carries', look: {}, scene: 'add',
    fig: "Cộng có số nhớ",
  },
  {
    kicker: '1.4', title: "Tràn số không dấu", sub: "vượt quá 255 thì phép đếm bắt đầu lại từ 0",
    body: `
      <p class="lede">Một thanh ghi chứa một số bit cố định. Khi một tổng cần thêm một bit, bit đó không có chỗ để đi.</p>
      <p>Hãy hình dung mọi mẫu 8 bit xếp quanh một vòng tròn, 0 ở trên cùng và đếm theo chiều kim đồng hồ đến ${M.SPAN - 1}. Phép cộng đi theo chiều kim đồng hồ. Quá ${M.SPAN - 1}, bước tiếp theo lại là 0, giống đồng hồ đo quãng đường của xe hơi.</p>
      <p>${W.a} + ${W.b} = ${W.true} cần 9 bit (${c(W.true.toString(2))}). Thanh ghi giữ lại 8 bit thấp: ${c(M.bin(W.kept))} = <b>${W.kept}</b>. Bit bị mất là <b>số nhớ ra</b>.</p>
      <p>Nói chung, một tổng <i>n</i> bit là tổng thật <b>mod 2${sup('n')}</b>: ở đây ${W.true} − ${M.SPAN} = ${W.kept}. Tràn số không dấu xảy ra đúng khi có số nhớ ra khỏi bit cao nhất.</p>
      <p>C và C++ quy định số học không dấu quay vòng đúng như vậy; phần cứng báo điều đó trong một <b>cờ nhớ</b> trên các bộ xử lý có cờ (x86 và Arm có; RISC-V để việc đó cho một phép so sánh). Với mạch điện, tràn số không phải là lỗi: đó là ý nghĩa của độ rộng cố định.</p>`,
    cam: { target: [ST.wrap + 1.6, 1.0, 0], az: 0, el: 6, dist: 56 }, lit: 'pointer', look: {}, scene: 'wrap',
    fig: "Vòng tròn không dấu",
  },
  {
    kicker: '1.5', title: "Bù hai", sub: "số âm trên cùng một vòng tròn",
    body: `
      <p class="lede">Để chứa số âm, mọi bộ xử lý hiện đại đều dùng <b>bù hai</b>: cùng một vòng tròn, với nửa bên trái được đọc là số âm.</p>
      <p>Đi ngược chiều kim đồng hồ từ 0 là đếm lùi: lùi một bước từ ${c('0000 0000')} là ${c('1111 1111')}, nên mẫu đó có nghĩa là −1. Các mẫu từ ${c('1000 0000')} đến ${c('1111 1111')} là −128 đến −1. Một số có dấu 8 bit chạy từ <b>${minus(M.RANGE[0])} đến ${M.RANGE[1]}</b>; với <i>n</i> bit, từ −2${sup('n−1')} đến 2${sup('n−1')} − 1.</p>
      <p>Hai hệ quả. Bit cao nhất bằng 1 đúng khi số đó âm, nên nó đóng vai trò <b>bit dấu</b>. Và vị trí có trọng số lớn nhất có giá trị −128 thay vì 128: ${c(M.bin(M.NEG_OUT))} = −128 + ${M.NEG_OUT - 128} = ${minus(M.signed(M.NEG_OUT))}.</p>
      <p><b>Để đổi dấu</b>, đảo mọi bit rồi cộng 1:</p>
      ${tbl(['step', 'bits', 'value'], [['42', c(M.bin(M.NEG)), M.NEG], ['invert', c(M.bin(M.NEG_INV)), minus(M.signed(M.NEG_INV))], ["cộng 1", c(M.bin(M.NEG_OUT)), minus(M.signed(M.NEG_OUT))]])}
      <p>Vì sao cách này đúng: một số cộng với số đảo của nó cho toàn bit 1, tức là −1, nên số đảo là −<i>x</i> − 1, và cộng 1 cho −<i>x</i>. Lợi ích là bộ cộng không cần thay đổi gì: phép cộng không dấu và có dấu dùng cùng một mạch. Chỉ cách đọc là khác.</p>`,
    cam: { target: [ST.twos + 1.4, 1.0, 0], az: 0, el: 6, dist: 56 }, lit: 'negate', look: {}, scene: 'twos',
    fig: "Đổi dấu số 42",
  },
  {
    kicker: '1.6', title: "Tràn số có dấu", sub: "khi hai số dương cộng lại thành số âm",
    body: `
      <p class="lede">Trên vòng tròn có dấu, ranh giới nguy hiểm không ở trên cùng mà ở dưới cùng, giữa ${M.RANGE[1]} và ${minus(M.RANGE[0])}.</p>
      <p>${O.a} + ${O.b} = ${O.true}, vượt quá ${M.RANGE[1]}. Bộ cộng cho ra ${c(M.bin(O.kept))}, cùng các bit với số không dấu ${O.kept}, nhưng đọc có dấu thì đó là <b>${minus(O.read)}</b>. Hai số dương đã cho ra một số âm.</p>
      <p>Quy tắc: <b>tràn số có dấu chỉ xảy ra khi hai toán hạng cùng dấu và dấu của kết quả khác.</b> Cộng một số dương và một số âm không bao giờ tràn: kết quả nằm giữa hai số đó. Đi qua đỉnh của vòng tròn, từ −1 sang 0, thì không sao: ${minus(M.SOK.a)} + ${M.SOK.b} = ${M.SOK.read}, có số nhớ ra nhưng không tràn.</p>
      ${tbl(['sum', "nhớ ra", "tràn số có dấu"], [[`${O.a} + ${O.b}`, 'no', 'yes'], [`${minus(M.SOK.a)} + ${M.SOK.b}`, 'yes', 'no']])}
      <p>Vậy số nhớ ra báo tràn số không dấu còn quy tắc dấu báo tràn số có dấu; đây là hai sự kiện khác nhau. Trong C, tràn số có dấu là hành vi không xác định, và những lỗi thật đã phát sinh từ đó: một bộ đếm tăng quá giá trị tối đa của kiểu dữ liệu sẽ trở thành số âm.</p>`,
    cam: { target: [ST.sovf + 0.6, 1.0, 0], az: 0, el: 6, dist: 52 }, lit: 'opointer', look: {}, scene: 'sovf',
    fig: "Vượt qua vạch tràn",
  },
  {
    kicker: '1.7', title: "Phép dịch bit", sub: "nhân và chia cho lũy thừa của 2",
    body: `
      <p class="lede">Dịch mọi bit sang trái một vị trí làm số tăng gấp đôi, giống như thêm một chữ số 0 vào cuối trong hệ thập phân là nhân với 10.</p>
      <p><b>Dịch trái</b> <i>k</i> vị trí (${c('<<')}) đẩy các bit sang trái <i>k</i> vị trí, thêm các bit 0 vào bên phải và nhân với 2${sup('k')}: ${M.SHL.x} ${c('<<')} ${M.SHL.k} = ${M.SHL.out}, tức là ${M.SHL.x} × ${2 ** M.SHL.k}. Các bit bị đẩy ra khỏi đầu bên trái sẽ mất, nên phép này cũng có thể tràn.</p>
      <p><b>Dịch phải</b> có hai loại, tùy vào việc đưa bit gì vào bên trái:</p>
      <ul><li><b>Dịch logic</b> đưa các bit 0 vào: đúng cho số không dấu. ${c(M.bin(M.SRL.x))} thành ${c(M.bin(M.SRL.out))} = ${M.SRL.out}.</li>
      <li><b>Dịch số học</b> sao chép bit dấu: đúng cho số có dấu. Cùng ${c(M.bin(M.SRA.x))} (−${M.NEG}) đó thành ${c(M.bin(M.SRA.out))} = ${minus(M.signed(M.SRA.out))}.</li></ul>
      <p>Dịch phải số học <i>k</i> vị trí là chia cho 2${sup('k')} và làm tròn về phía −∞: −7 ${c('>>')} 1 là −4, không phải −3. RISC-V có cả hai: ${c('srl')} và ${c('sra')}.</p>
      <p>Trình biên dịch biến phép nhân với hằng số thành phép dịch và phép cộng, vì một phép dịch là một thao tác rẻ: <i>x</i> × 10 = (<i>x</i> ${c('<<')} 3) + (<i>x</i> ${c('<<')} 1).</p>`,
    cam: { target: [ST.shift, 1.4, 0], az: 0, el: 8, dist: 42 }, lit: 'sra', look: {}, scene: 'shift',
    fig: "Dịch trái và dịch phải",
  },
  {
    kicker: '1.8', title: "Dấu phẩy động", sub: "IEEE 754: ký hiệu khoa học trong hệ nhị phân",
    body: `
      <p class="lede">Với phân số và những số rất lớn hoặc rất nhỏ, bộ xử lý dùng ký hiệu khoa học nhị phân, được chuẩn hóa thành <b>IEEE 754</b>.</p>
      <p>Một số được viết là ±1.<i>f</i> × 2${sup('e')}, và một số thực <b>độ chính xác đơn</b> 32 bit lưu ba trường:</p>
      ${tbl(['field', 'bits', 'holds'], [['sign', M.F.sign, "0 là dương, 1 là âm"], ['exponent', M.F.exp, `<i>e</i> + ${M.F.bias} (độ lệch), nên số mũ âm không cần dấu`], ['fraction', M.F.frac, "các bit sau dấu phẩy nhị phân; bit 1 đứng đầu được ngầm hiểu"]])}
      <p><b>Mã hóa ${minus(M.FLT)}.</b> Trong hệ nhị phân, 6.25 là ${c('110.01')} = ${c('1.1001')} × 2${sup(M.FLT_POW)}. Vậy:</p>
      <ul><li>dấu ${M.FLT_S} (âm);</li><li>số mũ ${M.FLT_POW} + ${M.F.bias} = ${M.FLT_E} = ${c(M.bin(M.FLT_E))};</li><li>phần phân số ${c('1001')} theo sau là 19 bit 0.</li></ul>
      <p>Cả 32 bit: ${c(M.hex(M.FLT_BITS, 8))}. Giải mã đi ngược lại: (−1)${sup(M.FLT_S)} × ${M.FLT_SIG} × 2${sup(M.FLT_POW)} = ${minus(M.FLT)}.</p>
      <p>Các mẫu số mũ toàn bit 0 và toàn bit 1 được dành riêng: toàn bit 0 cho số không và các số <b>dưới chuẩn</b> rất nhỏ, toàn bit 1 cho ±vô cùng và NaN (“không phải số”, kết quả của 0 ÷ 0). Số <b>độ chính xác kép</b> 64 bit có 11 bit số mũ (độ lệch 1023) và 52 bit phân số.</p>`,
    cam: { target: [ST.float - 1.0, 1.6, 0], az: 0, el: 8, dist: 50 }, lit: 'decode', look: {}, scene: 'float',
    fig: "−6.25 dưới dạng số thực 32 bit",
  },
  {
    kicker: '1.9', title: "Làm tròn và độ chính xác", sub: "khoảng cách giữa các số thực tăng dần",
    body: `
      <p class="lede">Một số thực có số bit phân số cố định, nên giữa mỗi lũy thừa của 2 và lũy thừa kế tiếp, nó chỉ chứa được một số giá trị nhất định, cách đều nhau.</p>
      <p>Hình cho thấy một số thực đồ chơi có ${M.TOY.frac} bit phân số: ${2 ** M.TOY.frac} giá trị trong mỗi đoạn từ 2${sup('e')} đến 2${sup('e+1')}. Giữa 1 và 2 chúng cách nhau ${M.GAP(0)}; giữa 8 và 16, cách nhau ${M.GAP(3)}. Khoảng cách tăng gấp đôi ở mỗi lũy thừa của 2, nên độ chính xác <b>tương đối</b> giữ nguyên. Một giá trị được yêu cầu mà rơi vào giữa hai giá trị sẽ được làm tròn về giá trị gần hơn.</p>
      <p>Một số thực độ chính xác đơn có 23 bit phân số, tức 24 bit có nghĩa. Quá 2${sup(24)} = ${big(M.BIG)}, khoảng cách của nó là 2, và ${big(M.BIG + 1)} được lưu thành ${big(M.BIG_NEXT)}. Đó là khoảng 7 chữ số thập phân chính xác; số độ chính xác kép có khoảng 16.</p>
      <p><b>Số thập phân không chính xác.</b> 0.1 trong hệ nhị phân lặp vô hạn (${c('0.000110011001…')}), giống 1/3 trong hệ thập phân. Một số thực lưu giá trị gần nhất mà nó có thể: ${M.TENTH.toPrecision(12)}…. Đó là lý do trong số độ chính xác kép, 0.1 + 0.2 cho ra ${M.SUM}, vì sao mã nên so sánh số thực với một dung sai, không bao giờ dùng ${c('==')}, và vì sao tiền được tính bằng số xu nguyên.</p>`,
    cam: { target: [ST.gaps - 0.4, 0.6, 0], az: 0, el: 8, dist: 46 }, lit: 'asked', look: {}, scene: 'gaps',
    fig: "Các giá trị một số thực có thể chứa",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  byte0: { text: `Một byte: tám bit, ${M.SPAN} mẫu. Các vị trí của nó có giá trị ${M.WEIGHTS.join(', ')}.`, facts: () => [['bits', M.bin(M.BYTE)], ['patterns', M.SPAN]] },
  readings: { text: "Cùng các bit đó được đọc theo ba cách. Lệnh sử dụng chúng quyết định cách nào.", facts: () => M.READINGS.map(([a, b]) => [a, b]) },
  placebits: { text: "Mỗi bit 1 đóng góp trọng số của vị trí nó; mỗi bit 0 không đóng góp gì.", facts: () => [['bits', M.bin(M.PLACE)], ["trọng số của các bit 1", M.PLACE_TERMS.join(' + ')]] },
  sum: { text: "Tổng đang chạy, trên thang từ 0 đến 256.", facts: s => [["cho đến lúc này", M.placeAt(at(s, 'place')).sum], ["cả tám bit", M.PLACE]] },
  nibbles: { text: "Bốn bit có 16 mẫu: một chữ số hex.", facts: () => M.NIBBLES.map((n, h) => [h ? "nibble thấp" : "nibble cao", `${M.bitsOf(n, 4).join('')} = ${n}`]) },
  hexdigits: { text: "Các chữ số hex 0–9 và A–F (10–15): hai chữ số cho mỗi byte.", facts: () => [['byte', M.hex(M.PLACE)], ['decimal', `${M.NIBBLES[0]} × 16 + ${M.NIBBLES[1]} = ${M.PLACE}`]] },
  addends: { text: "Hai số cần cộng.", facts: () => [['A', `${M.bin(A.a)} = ${A.a}`], ['B', `${M.bin(A.b)} = ${A.b}`]] },
  carries: { text: "Một cột có tổng bằng 2 hoặc 3 ghi bit thấp của nó và nhớ 1 sang cột kế tiếp.", facts: s => [["số cột đã xong", Math.min(M.addAt(at(s, 'add')).k, M.N)], ["các số nhớ bằng 1", M.ADD_C.slice(1).filter(Boolean).length]] },
  sumrow: { text: "Tổng, được ghi từng cột từ bên phải.", facts: () => [['sum', `${M.bin(A.sum)} = ${A.sum}`]] },
  wheel: { text: `Tất cả ${M.SPAN} mẫu của 8 bit. Phép cộng đi theo chiều kim đồng hồ; sau ${M.SPAN - 1} là 0.`, facts: () => [['range', `0 đến ${M.SPAN - 1}`]] },
  pointer: { text: `${W.a} + ${W.b}: kim đi qua ${M.SPAN - 1} và dừng ở ${W.kept}.`, facts: s => [['now', M.wrapAt(at(s, 'wrap')).v], ["tổng thật", W.true], ['kept', `${W.true} mod ${M.SPAN} = ${W.kept}`]] },
  word8: { text: "Thanh ghi giữ 8 bit. Bit thứ chín, số nhớ ra, bị mất (hoặc được giữ trong một cờ).", facts: s => { const w = M.wrapAt(at(s, 'wrap')); return [['bits', M.bin(w.v)], ["nhớ ra", w.passed ? 1 : 0]]; } },
  swheel: { text: `Cùng các mẫu đó được đọc theo bù hai: ${minus(M.RANGE[0])} đến ${M.RANGE[1]}. Bit cao nhất là 1 với mọi số âm.`, facts: () => [['range', `${minus(M.RANGE[0])} to ${M.RANGE[1]}`], ['−1', M.bin(255)]] },
  negate: { text: "Đổi dấu: đảo mọi bit, rồi cộng 1.", facts: () => [['42', M.bin(M.NEG)], ['inverted', M.bin(M.NEG_INV)], ['−42', `${M.bin(M.NEG_OUT)} (${M.hex(M.NEG_OUT)})`]] },
  owheel: { text: `Tràn số có dấu là vượt qua vạch giữa ${M.RANGE[1]} và ${minus(M.RANGE[0])}. Đi từ −1 sang 0 thì không sao.`, facts: () => [["tràn khi", "hai toán hạng cùng dấu, kết quả khác dấu"]] },
  opointer: { text: `${O.a} + ${O.b}: tổng thật ${O.true} không vừa, và các bit đọc ra ${minus(O.read)}.`, facts: s => [['now', minus(M.signed(M.sovfAt(at(s, 'sovf')).v))], ['bits', M.bin(O.kept)]] },
  shl: { text: "Dịch trái k vị trí: nhân với 2ᵏ, đưa bit 0 vào bên phải.", facts: () => [['before', `${M.bin(M.SHL.x)} = ${M.SHL.x}`], ['after', `${M.bin(M.SHL.out)} = ${M.SHL.out}`]] },
  sra: { text: "Dịch phải số học: bit dấu được sao chép vào, nên số âm vẫn âm.", facts: () => [['before', `${M.bin(M.SRA.x)} = −${M.NEG}`], ['after', `${M.bin(M.SRA.out)} = ${minus(M.signed(M.SRA.out))}`], ["thay bằng dịch logic", `${M.bin(M.SRL.out)} = ${M.SRL.out}`]] },
  fields: { text: "Độ chính xác đơn: 1 bit dấu, 8 bit số mũ, 23 bit phân số.", facts: () => [['bits', M.hex(M.FLT_BITS, 8)], ['value', minus(M.FLT)]] },
  decode: { text: `Giá trị = (−1)^s × 1.f × 2^(số mũ − ${M.F.bias}).`, facts: () => [['sign', M.FLT_S], ['exponent', `${M.FLT_E} − ${M.F.bias} = ${M.FLT_POW}`], ['significand', M.FLT_SIG]] },
  line: { text: `Mọi giá trị của một số thực đồ chơi có ${M.TOY.frac} bit phân số: khoảng cách tăng gấp đôi ở mỗi lũy thừa của 2.`, facts: () => M.TOY.e.map(e => [`${2 ** e} to ${2 ** (e + 1)}`, `gap ${M.GAP(e)}`]) },
  asked: { text: "Một giá trị được yêu cầu, và giá trị gần nhất mà định dạng chứa được.", facts: s => { const x = M.gapsAt(at(s, 'gaps')).x; const r = M.TOY_VALS.reduce((b, c) => Math.abs(c - x) < Math.abs(b - x) ? c : b); return [['asked', x.toFixed(3)], ['stored', r], ['error', Math.abs(r - x).toFixed(3)]]; } },
};
