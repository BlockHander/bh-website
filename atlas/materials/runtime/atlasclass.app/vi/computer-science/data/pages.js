// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number and every program comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

const code = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const neg = v => `${v}`.replace('-', '−');
const list = a => `[${a.map(neg).join(', ')}]`;
const pc = v => `${Math.round(v * 100)}%`;
const supN = n => `2<sup>${n}</sup>`;
const B = M.B2D, D = M.D2B, R = M.RLE, L = M.LOSSY, C = M.CORR, Mt = M.META, Cl = M.CLEAN, Bi = M.BIAS, F = M.FILTER, Ch = M.CHART, [PA, PB] = M.PASSES;
const b2dTable = `<table class="data"><tr><th>vị trí</th>${M.PV(8).map((_, i) => `<td>${7 - i}</td>`).join('')}</tr>
  <tr><th>giá trị vị trí</th>${M.PV(8).map((pv, i) => `<td>${supN(7 - i)} = ${pv}</td>`).join('')}</tr>
  <tr><th>bit</th>${[...B.bits].map(b => `<td>${b}</td>`).join('')}</tr></table>`;
const d2bTable = `<table class="data"><tr><th>giá trị vị trí</th><th>còn lại</th><th>vừa không?</th><th>bit</th><th>còn sau đó</th></tr>
  ${D.steps.map(s => `<tr><td>${s.pv}</td><td>${s.rem}</td><td>${s.fits ? 'yes' : 'no'}</td><td>${+s.fits}</td><td>${s.after}</td></tr>`).join('')}</table>`;
const N26 = 26, CA = M.fromBin(M.CMP.a), CB = M.fromBin(M.CMP.b), cmpPos = 7 - M.CMP.at;
const half = Math.floor(Bi.max / 2);

export const PAGES = [
  {
    kicker: "Chương 2", title: "Dữ liệu", sub: "bit, nén và thông tin",
    body: `
      <p class="lede">Mọi thứ máy tính lưu giữ, một con số, một cái tên, một bức ảnh, một bài hát, xét đến cùng đều là một mẫu bit.</p>
      <p>Một <b>bit</b> (viết tắt của <b>binary digit</b>, chữ số nhị phân) là 0 hoặc 1. Các thiết bị tính toán biểu diễn dữ liệu theo cách <b>số</b>: thành phần cấp thấp nhất của mọi giá trị là các bit.</p>
      <p>Hình đếm theo hệ nhị phân. Mỗi ô là một bit, mặt giấy cho 0 và mặt đỏ cho 1, nằm dưới giá trị vị trí của nó, ${M.PV(8).join(', ')}. Mỗi bước cộng thêm 1: bit ngoài cùng bên phải lật, và ở đâu một bit 1 lật thành 0 thì phần nhớ lan sang trái một vị trí, như khi ${M.toBin(7, 8)} (7) trở thành ${M.toBin(8, 8)} (8).</p>
      <p>Chương trình giữ các giá trị dữ liệu trong <b>biến</b>, trong <b>danh sách</b> các phần tử, hoặc ở dạng <b>hằng số</b> độc lập, rồi truyền chúng làm đầu vào cho các thủ tục và nhận lại làm đầu ra. Dù ở dạng nào, các giá trị đều được lưu bằng bit, và chương trình dịch chúng sang dạng con người đọc được.</p>
      <p>Chương này là Ý tưởng lớn 2 của AP Computer Science Principles, Dữ liệu, chiếm 17–22% bài thi trắc nghiệm: số nhị phân (2.1), nén dữ liệu (2.2), rút thông tin từ dữ liệu (2.3) và dùng chương trình với dữ liệu (2.4).</p>`,
    cam: { target: [ST.count, 0, 0], az: -10, el: 8, dist: 32 }, lit: 'tiles', look: {}, scene: 'count',
    fig: "Đếm theo hệ nhị phân",
  },
  {
    kicker: '2.1', title: "Một mẫu bit, nhiều ý nghĩa", sub: "các bit được nhóm thành những trừu tượng hoá",
    body: `
      <p class="lede">Một <b>byte</b> là 8 bit. Tự nó, một byte không có ý nghĩa gì: ý nghĩa của nó phụ thuộc vào việc chương trình đọc nó coi nó là gì.</p>
      <p><b>Trừu tượng hoá</b> là quá trình giảm độ phức tạp bằng cách tập trung vào ý chính. Bằng cách ẩn các chi tiết không liên quan đến câu hỏi đang xét và gom các chi tiết liên quan và hữu ích lại với nhau, trừu tượng hoá cho phép bạn nghĩ về ý tưởng thay vì về các bit.</p>
      <p>Các bit được nhóm lại để biểu diễn các trừu tượng hoá, gồm (nhưng không giới hạn ở) <b>số</b>, <b>ký tự</b> và <b>màu sắc</b>. Hình đọc một byte, <code>${M.BYTE.bits}</code>, theo ba cách:</p>
      <table class="data"><tr><th>đọc như</th><th>nghĩa là</th></tr>
        <tr><td>một số nhị phân</td><td>${M.BYTE.v}</td></tr>
        <tr><td>một ký tự (mã ASCII và Unicode ${M.BYTE.v})</td><td>chữ cái ${M.BYTE.char}</td></tr>
        <tr><td>độ sáng của một điểm ảnh, từ 0 (đen) đến 255 (trắng)</td><td>một màu xám tối</td></tr></table>
      <p>Vì vậy <b>cùng một dãy bit có thể biểu diễn các kiểu dữ liệu khác nhau trong những ngữ cảnh khác nhau</b>. Một ảnh màu thường lưu ba số như vậy cho mỗi điểm ảnh, mỗi số cho một màu đỏ, lục và lam: 3 byte, 24 bit.</p>`,
    cam: { target: [ST.abstr, 0.2, 0], az: -8, el: 8, dist: 34 }, lit: 'byte', look: {}, scene: 'abstr',
    fig: "Một byte, ba cách đọc",
  },
  {
    kicker: '2.1', title: "Từ nhị phân sang thập phân", sub: "các giá trị vị trí, đánh số từ 0 ở bên phải",
    body: `
      <p class="lede">Các cơ số, gồm nhị phân và thập phân, được dùng để biểu diễn dữ liệu. <b>Thập phân</b> (cơ số 10) chỉ dùng các chữ số 0–9; <b>nhị phân</b> (cơ số 2) chỉ dùng 0 và 1.</p>
      <p>Như trong thập phân, <b>vị trí</b> của một chữ số quyết định giá trị của nó: giá trị bằng chữ số nhân với <b>giá trị vị trí</b> của vị trí đó. Giá trị vị trí là cơ số lũy thừa vị trí, và các vị trí được đánh số từ <b>0 ở ngoài cùng bên phải</b>, tăng thêm 1 khi sang trái. Trong thập phân, 305 = 3 × 10<sup>2</sup> + 0 × 10<sup>1</sup> + 5 × 10<sup>0</sup>.</p>
      <p>Trong nhị phân, mỗi vị trí có giá trị gấp đôi vị trí bên phải nó. Với <code>${B.bits}</code>:</p>
      ${b2dTable}
      <p>Cộng các giá trị vị trí nơi bit là 1: ${B.terms.join(' + ')} = <b>${B.v}</b>. Bit 0 không cộng thêm gì. Hình đọc từ trái sang phải; mỗi bit 1 thả giá trị vị trí của nó vào tổng.</p>`,
    cam: { target: [ST.b2d, 0, 0], az: -8, el: 6, dist: 33 }, lit: 'b2dsum', look: {}, scene: 'b2d',
    fig: `${B.bits} trong hệ thập phân`,
  },
  {
    kicker: '2.1', title: "Từ thập phân sang nhị phân", sub: "lấy giá trị vị trí lớn nhất còn vừa",
    body: `
      <p class="lede">Để viết một số nguyên dương trong hệ nhị phân, đi từ giá trị vị trí lớn nhất xuống: nơi giá trị vị trí vừa với phần còn lại, viết 1 và trừ nó đi; nơi không vừa, viết 0.</p>
      <p>Với ${D.v} dùng tám bit:</p>
      ${d2bTable}
      <p>Vậy ${D.v} = <code>${D.bits}</code>: ${D.steps.filter(s => s.fits).map(s => s.pv).join(' + ')} = ${D.v}. Các số 0 đứng đầu không thay đổi gì, nên <code>${D.bits}</code> và <code>${D.bits.replace(/^0+/, '')}</code> là cùng một số.</p>
      <p>Cách thứ hai: chia cho 2 liên tiếp, rồi đọc các số dư từ cuối lên đầu. ${D.div.map(d => `${d.n} ÷ 2 = ${d.q} dư ${d.r}`).join('; ')}. Đọc từ dưới lên: <code>${D.div.map(d => d.r).reverse().join('')}</code>.</p>
      <p>Trong hình, thanh xanh là phần còn lại của ${D.v}; mỗi bit 1 bẻ giá trị vị trí của nó ra khỏi thanh và làm ô của nó chuyển sang đỏ.</p>`,
    cam: { target: [ST.d2b, 0, 0], az: -8, el: 6, dist: 33 }, lit: 'd2brem', look: {}, scene: 'd2b',
    fig: `${D.v} trong hệ nhị phân`,
  },
  {
    kicker: '2.1', title: "n bit, 2ⁿ giá trị", sub: "và so sánh các số nhị phân",
    body: `
      <p class="lede">Một bit có 2 mẫu. Mỗi bit thêm vào nhân đôi số mẫu: mỗi mẫu cũ một lần với số 0 đứng trước, và một lần nữa với số 1. Vậy <b><i>n</i> bit có 2<sup><i>n</i></sup> mẫu</b>.</p>
      <p>Hình dựng chúng ra: ${[1, 2, 3, 4].map(n => n > 1 ? `${n} bits, ${M.VALUES(n)}` : `1 bit, ${M.VALUES(1)}`).join('; ')}. Một byte có 2<sup>8</sup> = ${M.VALUES(8)} mẫu, tức các số nguyên từ 0 đến ${M.VALUES(8) - 1}. Số <i>n</i> bit lớn nhất gồm toàn bit 1: 2<sup><i>n</i></sup> − 1.</p>
      <p>Cần bao nhiêu bit để mỗi chữ cái trong ${N26} chữ cái có một mẫu riêng? 2<sup>${M.bitsFor(N26) - 1}</sup> = ${M.VALUES(M.bitsFor(N26) - 1)} là quá ít; 2<sup>${M.bitsFor(N26)}</sup> = ${M.VALUES(M.bitsFor(N26))} là đủ: <b>${M.bitsFor(N26)} bit</b>.</p>
      <p><b>So sánh và sắp thứ tự.</b> Cho hai số cùng số bit (đệm thêm các số 0 đứng đầu) và quét từ trái sang. Vị trí đầu tiên mà chúng khác nhau quyết định: số có bit 1 ở đó lớn hơn, vì giá trị vị trí đó lớn hơn tổng tất cả các vị trí bên phải nó cộng lại (2<sup><i>p</i></sup> &gt; 2<sup><i>p</i></sup> − 1).</p>
      <p><code>${M.CMP.a}</code> và <code>${M.CMP.b}</code> khác nhau lần đầu ở vị trí ${cmpPos}, hàng ${2 ** cmpPos}, nơi số thứ nhất có bit 1: ${CA} &gt; ${CB}, bất kể các bit sau đó.</p>`,
    cam: { target: [ST.double - 0.6, -0.4, 0], az: -8, el: 6, dist: 33 }, lit: 'patterns', look: {}, scene: 'double',
    fig: "Mỗi bit nhân đôi số mẫu",
  },
  {
    kicker: '2.1', title: "Giới hạn của số bit cố định", sub: "tràn số và lỗi làm tròn",
    body: `
      <p class="lede">Trong nhiều ngôn ngữ lập trình, số nguyên được biểu diễn bằng một số bit cố định. Điều đó giới hạn phạm vi giá trị số nguyên và các phép toán trên chúng, và có thể gây ra <b>tràn số</b> hoặc các lỗi khác.</p>
      <p>Bộ đếm trong hình (giả định) có ${M.REG.bits} bit: nó chứa các số từ 0 đến ${M.REG.max}. Cộng 1 vào ${M.REG.max} (<code>${M.toBin(M.REG.max, 4)}</code>) cần một bit thứ năm; phần nhớ không có chỗ để đi, và bộ đếm hiện 0. Đó là tràn số.</p>
      <p>Các ngôn ngữ khác cung cấp một trừu tượng hoá trong đó kích thước số nguyên chỉ bị giới hạn bởi dung lượng bộ nhớ của máy tính. <b>Ngôn ngữ trong tờ tham khảo của bài thi là một trong số đó</b>: số nguyên của nó không bị tràn.</p>
      <p>Số thực (có phần thập phân) cũng được lưu bằng một số bit cố định, điều này giới hạn phạm vi và các phép toán trên chúng và có thể gây ra <b>lỗi làm tròn</b> cùng các lỗi khác: <b>một số số thực chỉ được lưu dưới dạng xấp xỉ</b>. Với ${M.FRAC.bits} bit phần thập phân (trong hình, giả định) chỉ có các bội của 1/${2 ** M.FRAC.bits} = ${M.FRAC.q}; ${M.TENTH.x} được lưu thành ${M.TENTH.st}, lệch ${M.TENTH.err.toFixed(3)}.</p>
      <p>Các ngôn ngữ thực dùng nhiều bit hơn hẳn, nên sai số nhỏ hơn nhiều nhưng không biến mất: trong nhiều ngôn ngữ, <code>0.1 + 0.2</code> cho kết quả <code>${M.POINT3}</code>. Các giới hạn phạm vi cụ thể của số thực nằm ngoài phạm vi khoá học và bài thi.</p>`,
    cam: { target: [ST.limits, 0, 0], az: -8, el: 6, dist: 33 }, lit: 'reg', look: {}, scene: 'limits',
    fig: "Tràn số và lỗi làm tròn",
  },
  {
    kicker: '2.1', title: "Dữ liệu tương tự, được lấy mẫu", sub: "một xấp xỉ dạng số",
    body: `
      <p class="lede"><b>Dữ liệu tương tự</b> có các giá trị thay đổi trơn theo thời gian, chứ không theo từng khoảng rời rạc: cao độ và âm lượng của âm nhạc, màu sắc của một bức tranh, vị trí của một vận động viên chạy nước rút trong cuộc đua.</p>
      <p>Máy tính lưu các bit, nên nó chỉ có thể xấp xỉ dữ liệu tương tự. Dùng dữ liệu số để xấp xỉ dữ liệu tương tự của thế giới thực là một ví dụ của <b>trừu tượng hoá</b>.</p>
      <p>Dữ liệu tương tự có thể được xấp xỉ sát bằng dạng số nhờ <b>lấy mẫu</b>: đo các giá trị của tín hiệu tương tự ở những khoảng đều đặn, gọi là các <b>mẫu</b>. Mỗi mẫu được đo để tính ra chính xác các bit cần để lưu nó.</p>
      <p>Hình lấy mẫu cùng một tín hiệu trơn hai lần. Lần đầu ${PA.n} mẫu, mỗi mẫu được làm tròn về một trong ${PA.levels} mức (${PA.b} bit): ${PA.n} × ${PA.b} = ${PA.total} bit, một cầu thang thô. Rồi ${PB.n} mẫu ở ${PB.levels} mức (${PB.b} bit): ${PB.n} × ${PB.b} = ${PB.total} bit, và cầu thang bám sát đường cong hơn (khoảng cách trung bình của nó tới tín hiệu giảm đi ${pc(1 - PB.err / PA.err)}).</p>
      <p>Nhiều mẫu hơn và nhiều bit hơn cho mỗi mẫu cho xấp xỉ sát hơn, và tốn nhiều bit hơn để lưu hoặc gửi. Không số mẫu hữu hạn nào làm nó chính xác tuyệt đối.</p>`,
    cam: { target: [ST.sample, 0, 0], az: -8, el: 6, dist: 35 }, lit: 'samples', look: {}, scene: 'sample',
    fig: "Lấy mẫu một tín hiệu trơn",
  },
  {
    kicker: '2.2', title: "Nén không mất dữ liệu", sub: "nhỏ hơn, và khôi phục lại chính xác",
    body: `
      <p class="lede"><b>Nén dữ liệu</b> có thể giảm kích thước (số bit) của dữ liệu được truyền hoặc lưu trữ. Một thuật toán <b>không mất dữ liệu</b> thường có thể giảm kích thước mà vẫn bảo đảm khôi phục hoàn toàn dữ liệu gốc.</p>
      <p>Hàng trong hình có ${R.before} điểm ảnh, mỗi điểm một byte: ${R.before} byte (giả định). <b>Mã hoá độ dài chạy</b> lưu mỗi dãy một màu dưới dạng một số đếm và một màu: <code>${R.code}</code>, ${R.runs.length} dãy × 2 byte = ${R.after} byte.</p>
      <p>Giải mã viết ra ${R.runs.map(r => `${r.n} ${M.COLOUR[r.c]}`).join(', ')}: đúng hàng ban đầu, từng điểm ảnh một. Không mất gì cả, nên <b>ít bit hơn không nhất thiết có nghĩa là ít thông tin hơn</b>.</p>
      <p>Mức giảm kích thước phụ thuộc vào cả <b>lượng dư thừa</b> trong dữ liệu gốc lẫn <b>thuật toán nén</b> được dùng. Các dãy dài nén tốt. Một hàng đổi màu ở mỗi điểm ảnh (<code>${R.alt.slice(0, 6)}…</code>) có ${R.alt.length} dãy độ dài 1: sau khi mã hoá, nó chiếm ${R.altAfter} byte, nhiều hơn ${R.alt.length} byte ban đầu.</p>`,
    cam: { target: [ST.rle, 0, 0], az: -8, el: 6, dist: 33 }, lit: 'runs', look: {}, scene: 'rle',
    fig: "Mã hoá độ dài chạy",
  },
  {
    kicker: '2.2', title: "Nén mất dữ liệu", sub: "nhỏ hơn nữa, nhưng chỉ là một xấp xỉ",
    body: `
      <p class="lede">Một thuật toán <b>mất dữ liệu</b> có thể giảm đáng kể số bit được lưu hoặc gửi, nhưng chỉ cho phép khôi phục một <b>xấp xỉ</b> của dữ liệu gốc.</p>
      <p>${L.v.length} điểm ảnh trong hình (độ sáng giả định, mỗi điểm một byte) chỉ giữ lại trung bình của mỗi cặp: ${L.kept.length} byte, một nửa kích thước. Giải mã cho mỗi điểm ảnh giá trị trung bình của cặp của nó: ${L.changed} trong số ${L.v.length} điểm trở lại khác đi, lệch tới ${L.maxErr}. Các bóng xám là bản gốc, và không có gì trong ${L.kept.length} byte có thể đưa chúng trở lại: các cặp ${L.v[0]}, ${L.v[1]} và ${L.kept[0]}, ${L.kept[0]} đều có trung bình là ${L.kept[0]}.</p>
      <p>Các thuật toán mất dữ liệu thường giảm được số bit <b>nhiều hơn</b> các thuật toán không mất dữ liệu. Chọn loại nào tuỳ tình huống:</p>
      <table class="data"><tr><th>điều quan trọng nhất</th><th>thường được chọn</th></tr>
        <tr><td>chất lượng, hoặc khả năng khôi phục chính xác bản gốc (một tệp chương trình, một tài liệu văn bản)</td><td>không mất dữ liệu</td></tr>
        <tr><td>giảm thiểu kích thước dữ liệu hoặc thời gian truyền (phát video trực tuyến qua đường truyền chậm)</td><td>mất dữ liệu</td></tr></table>`,
    cam: { target: [ST.lossy, 0.4, 0], az: -8, el: 6, dist: 33 }, lit: 'approx', look: {}, scene: 'lossy',
    fig: "Lấy trung bình từng cặp điểm ảnh",
  },
  {
    kicker: '2.3', title: "Thông tin từ dữ liệu", sub: "các mẫu, và những điều chúng không chứng minh",
    body: `
      <p class="lede"><b>Thông tin</b> là tập hợp các sự kiện và quy luật được rút ra từ dữ liệu. Dữ liệu tạo cơ hội để nhận ra xu hướng, tìm ra các mối liên hệ và giải quyết vấn đề.</p>
      <p>Hình vẽ ${C.n} ngày giả định ở một thị trấn biển: số kem bán ra so với số ca cháy nắng. Cái này tăng thì cái kia cũng tăng: một <b>tương quan</b> mạnh (hệ số tương quan <i>r</i> = ${C.r.toFixed(2)}; 1 sẽ là một đường thẳng hoàn hảo).</p>
      <p>Kem không gây ra cháy nắng. Tô màu các ngày theo nhiệt độ thì lý do hiện ra: ${C.hotN} ngày nóng (màu đỏ, từ ${C.hot} °C trở lên) mang lại cả nhiều kem hơn lẫn nhiều nắng hơn. <b>Một tương quan tìm thấy trong dữ liệu không nhất thiết cho thấy có quan hệ nhân quả</b>; cần nghiên cứu thêm để hiểu đúng bản chất của mối quan hệ.</p>
      <p>Ở đây chỉ riêng hồ sơ bán hàng không thể cho thấy điều đó. Thường thì một nguồn đơn lẻ không chứa đủ dữ liệu cần thiết để rút ra kết luận, và dữ liệu từ nhiều nguồn (bán hàng, lượt khám ở trạm y tế, hồ sơ thời tiết) phải được <b>kết hợp</b>.</p>`,
    cam: { target: [ST.corr, 0, 0], az: -8, el: 6, dist: 33 }, lit: 'points', look: {}, scene: 'corr',
    fig: "Có tương quan, không phải nhân quả",
  },
  {
    kicker: '2.3', title: "Siêu dữ liệu", sub: "dữ liệu về dữ liệu",
    body: `
      <p class="lede"><b>Siêu dữ liệu</b> là dữ liệu về dữ liệu. Bức ảnh là dữ liệu; siêu dữ liệu của nó có thể gồm ngày tạo, kích thước tệp, kích thước ảnh và các thẻ của nó.</p>
      <p><b>Các thay đổi và xoá bỏ trên siêu dữ liệu không làm thay đổi dữ liệu chính.</b> Trong hình, thẻ “hoàng hôn” bị xoá; không một điểm ảnh nào trong ${Mt.w * Mt.h} điểm ảnh thay đổi.</p>
      <p>Siêu dữ liệu được dùng để <b>tìm, tổ chức và quản lý</b> thông tin: một thư viện ảnh có thể liệt kê mọi ảnh chụp vào ${Mt.date}, hay mọi ảnh gắn thẻ “bãi biển”, mà không cần nhìn một điểm ảnh nào. Siêu dữ liệu làm tăng hiệu quả sử dụng dữ liệu bằng cách cung cấp thêm thông tin, và cho phép dữ liệu được cấu trúc và tổ chức.</p>
      <p>Trong bài thi, một tình huống cho biết dữ liệu và siêu dữ liệu đã thu thập rồi hỏi có thể tìm được điều gì. Hãy hỏi mỗi trường ghi lại điều gì. Một thư viện chỉ có ngày và thẻ có thể trả lời “có bao nhiêu ảnh chụp vào tháng Sáu?” nhưng không trả lời được “ảnh này chụp ở đâu?”: không trường nào ghi lại địa điểm.</p>`,
    cam: { target: [ST.meta, 0.2, 0], az: -8, el: 6, dist: 33 }, lit: 'tag', look: {}, scene: 'meta',
    fig: "Một bức ảnh và siêu dữ liệu của nó",
  },
  {
    kicker: '2.3', title: "Làm sạch dữ liệu", sub: "đồng nhất, mà không đổi ý nghĩa",
    body: `
      <p class="lede">Các tập dữ liệu đặt ra thách thức bất kể kích thước: cần <b>làm sạch</b> dữ liệu, dữ liệu <b>không đầy đủ</b>, dữ liệu <b>không hợp lệ</b>, và cần <b>kết hợp</b> các nguồn dữ liệu. Khả năng xử lý dữ liệu phụ thuộc vào năng lực của người dùng và công cụ của họ.</p>
      <p>Tuỳ cách thu thập, dữ liệu có thể không đồng nhất. Khi người dùng gõ vào một ô nhập tự do, cách họ viết tắt, đánh vần hay viết hoa khác nhau từ người này sang người khác. Biểu mẫu đăng ký trong hình (giả định) có ${Cl.before} cách viết khác nhau của ${Cl.after} thành phố.</p>
      <p><b>Làm sạch</b> làm dữ liệu đồng nhất mà không đổi ý nghĩa, bằng cách thay mọi cách viết tắt, đánh vần và viết hoa tương đương bằng cùng một từ: ${Cl.changed} mục được viết lại, và ${Cl.before} cách viết trở thành ${Cl.after}. Giờ một chương trình đếm số lượt đăng ký theo thành phố sẽ đếm đúng.</p>
      <p>Làm sạch không thể bịa ra điều còn thiếu. Một hàng không có tuổi (không đầy đủ) và một hàng ghi ${Cl.rows.find(r => Cl.flag(r) === 'invalid')[1]} (không hợp lệ); chúng được đánh dấu để kiểm tra hoặc loại khỏi phân tích, không được đoán.</p>`,
    cam: { target: [ST.clean, -0.2, 0], az: -8, el: 6, dist: 33 }, lit: 'table', look: {}, scene: 'clean',
    fig: "Làm sạch một biểu mẫu có ô nhập tự do",
  },
  {
    kicker: '2.3', title: "Thiên kiến và quy mô", sub: "nhiều dữ liệu hơn không có nghĩa là dữ liệu tốt hơn",
    body: `
      <p class="lede">Các vấn đề về <b>thiên kiến</b> thường do loại hoặc nguồn dữ liệu được thu thập tạo ra. <b>Thiên kiến không bị loại bỏ chỉ bằng cách thu thập thêm dữ liệu.</b></p>
      <p>Cuộc thăm dò trong hình (giả định) chỉ tiếp cận được phía bên trái của dân số, chẳng hạn độc giả của một trang web. Trong toàn dân số, ${pc(Bi.pop)} giữ ý kiến màu đỏ. Sau ${half} câu trả lời, cuộc thăm dò cho là ${pc(M.biasShare(half))}; sau ${Bi.max}, là ${pc(M.biasShare(Bi.max))}. Gấp đôi số câu trả lời, vẫn là bức tranh sai ấy, vì mọi câu trả lời đều đến từ cùng một nguồn không đại diện.</p>
      <p>Quy mô vẫn quan trọng: kích thước của một tập dữ liệu ảnh hưởng đến lượng thông tin có thể rút ra từ nó. Nhưng <b>các tập dữ liệu lớn khó xử lý bằng một máy tính duy nhất</b> và có thể đòi hỏi <b>hệ thống song song</b>, nhiều bộ xử lý cùng làm việc trên các phần của dữ liệu một lúc.</p>
      <p><b>Khả năng mở rộng</b> của hệ thống là một cân nhắc quan trọng khi làm việc với các tập dữ liệu, vì năng lực tính toán của một hệ thống ảnh hưởng đến cách xử lý và lưu trữ các tập dữ liệu.</p>`,
    cam: { target: [ST.bias, -0.2, 0], az: -8, el: 8, dist: 32 }, lit: 'reach', look: {}, scene: 'bias',
    fig: "Một cuộc thăm dò chỉ tiếp cận một số người",
  },
  {
    kicker: '2.4', title: "Lọc và biến đổi", sub: "chương trình xử lý danh sách",
    body: `
      <p class="lede">Có thể dùng chương trình để xử lý dữ liệu nhằm lấy thông tin. <b>Công cụ tìm kiếm</b> hữu ích để tìm thông tin một cách hiệu quả, và <b>hệ thống lọc dữ liệu</b> là công cụ quan trọng để tìm thông tin và nhận ra các quy luật trong dữ liệu.</p>
      <p><b>Lọc</b> chỉ giữ lại các phần tử thoả một điều kiện, chẳng hạn chỉ giữ các số dương từ một danh sách, hoặc chỉ các học sinh đã đăng ký vào ban nhạc:</p>
      ${code(M.FILTER_CODE)}
      <p>Hình chạy đoạn mã này với dòng đang chạy màu đỏ. Mỗi <code>n</code> được kiểm tra; chỉ những phần tử có <code>n &gt; 0</code> mới được thêm vào. <code>positives</code> kết thúc là ${list(F.out)}; 0 không được giữ, vì <code>0 &gt; 0</code> là sai.</p>
      <p><b>Biến đổi</b> thay đổi mọi phần tử, chẳng hạn nhân đôi mọi phần tử trong một danh sách, hoặc thêm email của phụ huynh vào mọi hồ sơ học sinh. Với <code>doubled ← []</code> trước:</p>
      ${code(M.DOUBLE_CODE)}
      <p><code>doubled</code> kết thúc là ${list(F.doubled)}. Hiểu biết mới có thể đến từ việc chuyển đổi và biến đổi dữ liệu, và <b>các quy luật có thể hiện ra khi dữ liệu được biến đổi</b> bằng chương trình. Lập trình viên cũng dùng chương trình để lọc và làm sạch dữ liệu.</p>`,
    cam: { target: [ST.filter - 0.1, 0.4, 0], az: -6, el: 4, dist: 37 }, lit: 'data', look: {}, scene: 'filter',
    fig: "Lọc một danh sách",
  },
  {
    kicker: '2.4', title: "Kết hợp và trực quan hoá", sub: "một số từ nhiều số, và một biểu đồ",
    body: `
      <p class="lede"><b>Kết hợp hoặc so sánh</b> dữ liệu rút nhiều giá trị về một câu trả lời: cộng một danh sách các số, hoặc tìm học sinh có điểm trung bình cao nhất. <b>Trực quan hoá</b> thể hiện một tập dữ liệu dưới dạng biểu đồ, đồ thị hoặc biểu diễn trực quan khác.</p>
      <p>Một câu lạc bộ ghi lại số lượt đăng ký trong ${Ch.weeks.length} tuần (giả định): <code>signups ← ${list(Ch.weeks)}</code>.</p>
      ${code(M.CHART_CODE)}
      <p>Nó hiển thị <code>${Ch.total} ${Ch.most}</code>: ${Ch.weeks.length} tuần, tổng cộng ${Ch.total} lượt đăng ký, ${Ch.most} trong tuần tốt nhất. <code>most</code> bắt đầu từ <code>signups[1]</code>, giá trị đầu tiên, không phải 0, nên nó vẫn chạy đúng dù mọi giá trị đều âm. Khi chạy, hình vẽ mỗi tuần thành một cột: biểu đồ hình thành khi dữ liệu được đọc.</p>
      <p>Bảng, sơ đồ, văn bản và các công cụ trực quan khác có thể dùng để truyền đạt hiểu biết và tri thức rút ra từ dữ liệu. Các chương trình như <b>bảng tính</b> giúp tổ chức thông tin và tìm xu hướng một cách hiệu quả.</p>
      <p>Chương trình được dùng theo cách <b>lặp và tương tác</b>: xem biểu đồ, đặt một câu hỏi mới, lọc hoặc biến đổi lại. Kết hợp các nguồn dữ liệu, <b>phân cụm</b> dữ liệu (nhóm các phần tử giống nhau) và <b>phân loại</b> dữ liệu (xếp các phần tử vào các loại) là các phần của việc dùng chương trình để có hiểu biết và tri thức từ dữ liệu.</p>`,
    cam: { target: [ST.chart - 0.5, 0, 0], az: -6, el: 4, dist: 38 }, lit: 'bars', look: {}, scene: 'chart',
    fig: "Một tổng, giá trị lớn nhất và một biểu đồ",
  },
];

export const PLATES = {
  rail: { text: "Trong hệ nhị phân, mỗi vị trí có giá trị gấp đôi vị trí bên phải nó: 2<sup>0</sup> = 1 ở bên phải, lên đến 2<sup>7</sup> = 128 ở bên trái của một byte.", facts: () => [['places', M.PV(8).join(', ')], ["tổng của cả tám bit", M.VALUES(8) - 1]] },
  tiles: { text: "Tám bit, một byte. Khi đếm lên, bit ngoài cùng bên phải lật ở mỗi bước; một bit 1 chuyển thành 0 thì nhớ sang vị trí kế, nên các phần nhớ lan dần sang trái.", facts: s => { const c = M.countAt(M.U(s, 'count')); return [['bits', M.toBin(c.v, 8)], ['value', c.v], ["số bit đã lật", [...M.toBin(c.v ^ c.prev, 8)].filter(b => b === '1').length]]; } },
  value: { text: "Giá trị thập phân là tổng các giá trị vị trí nơi bit là 1: cùng một dữ liệu, được chuyển đổi để con người đọc.", facts: s => { const c = M.countAt(M.U(s, 'count')); return [['binary', M.toBin(c.v, 8)], ['decimal', c.v]]; } },
  byte: { text: "Tám bit. Riêng mẫu bit không cho biết nó là một số, một chữ cái hay một màu: chương trình đọc nó quyết định.", facts: () => [['bits', M.BYTE.bits], ['bytes', 1]] },
  asnum: { text: "Đọc theo các giá trị vị trí nhị phân, byte là một số nguyên.", facts: () => [['value', `${M.PV(8).filter((_, i) => M.BYTE.bits[i] === '1').join(' + ')} = ${M.BYTE.v}`]] },
  aschar: { text: "Mã ký tự gán cho mỗi ký tự một số. Trong ASCII, và trong Unicode vốn mở rộng ASCII, mã của chữ cái hoa A là 65.", facts: () => [['code', M.BYTE.v], ['character', M.BYTE.char]] },
  ascol: { text: "Đọc như độ sáng từ 0 (đen) đến 255 (trắng), byte là một điểm ảnh xám. Điểm ảnh màu thường dùng ba byte: đỏ, lục và lam.", facts: () => [['brightness', `${M.BYTE.v} trên 255`]] },
  b2dbits: { text: "Số nhị phân đang được chuyển đổi. Các vị trí được đánh số từ 0 ở bên phải.", facts: () => [['bits', B.bits], ["bit 1", B.terms.length]] },
  reader: { text: "Từng vị trí một: bit nhân với giá trị vị trí của nó. Bit 0 không đóng góp gì.", facts: s => { const c = M.scanAt(M.U(s, 'b2d')); return c.i >= 0 && c.i < 8 ? [['position', 7 - c.i], ["giá trị vị trí", M.PV(8)[c.i]], ['bit', B.bits[c.i]]] : [['position', '—']]; } },
  b2dsum: { text: "Giá trị thập phân: các giá trị vị trí của những bit 1, cộng lại.", facts: s => { const c = M.scanAt(M.U(s, 'b2d')); return [["tổng cho tới giờ", M.b2dSum(c.i, c.p)], ['final', B.v]]; } },
  d2bbits: { text: "Các bit đang được viết, từ giá trị vị trí lớn nhất xuống.", facts: s => { const c = M.scanAt(M.U(s, 'd2b')); return [["đã viết cho tới giờ", D.bits.slice(0, Math.max(0, Math.min(8, c.i + (c.p > 0.6 ? 1 : 0))))], ['result', D.bits]]; } },
  d2brem: { text: "Phần còn lại cần viết. Mỗi giá trị vị trí vừa được trừ khỏi nó; khi nó về 0, mọi bit còn lại đều là 0.", facts: s => { const c = M.scanAt(M.U(s, 'd2b')); return [['remaining', M.d2bRem(c.i, c.p)], ["bắt đầu từ", D.v]]; } },
  patterns: { text: "Mọi mẫu của 1, 2, 3 và 4 bit. Mỗi cột là cột trước nó lặp hai lần, một lần với số 0 đứng trước và một lần với số 1, nên số lượng nhân đôi.", facts: () => [1, 2, 3, 4].map(n => [n > 1 ? `${n} bits` : "1 bit", `${M.VALUES(n)} patterns`]) },
  reg: { text: `Một bộ đếm giả định có ${M.REG.bits} bit cố định: các giá trị từ 0 đến ${M.REG.max}, không hơn.`, facts: s => { const r = M.regAt(M.U(s, 'limits')); return [['bits', M.toBin(r.v, 4)], ['value', r.v], ['largest', M.REG.max]]; } },
  nobit: { text: `${M.REG.max} + 1 = ${M.REG.max + 1} cần một bit thứ năm. Không có bit nào như vậy, nên phần nhớ bị mất và bộ đếm đọc ra 0: tràn số.`, facts: () => [[`${M.REG.max} + 1 cần`, `${M.toBin(M.REG.max + 1, 5)} (5 bit)`], ['stored', M.toBin(0, 4)]] },
  fline: { text: `Với ${M.FRAC.bits} bit phần thập phân, chỉ lưu được các bội của ${M.FRAC.q}, là các vạch chia.`, facts: () => [['step', M.FRAC.q], ["các giá trị từ 0 đến 1", 2 ** M.FRAC.bits + 1]] },
  ftrue: { text: "Số thực mà ta định lưu.", facts: s => [["giá trị thật", M.fracX(M.U(s, 'limits')).toFixed(4)]] },
  fstored: { text: "Giá trị gần nhất mà các bit chứa được. Khoảng cách là lỗi làm tròn.", facts: s => { const x = M.fracX(M.U(s, 'limits')); return [['stored', M.stored(x).toFixed(3)], ["lỗi làm tròn", Math.abs(M.stored(x) - x).toFixed(4)]]; } },
  wave: { text: "Một tín hiệu tương tự: giá trị của nó thay đổi trơn, không có bậc.", facts: () => [['kind', 'analog']] },
  samples: { text: "Các mẫu: tín hiệu được đo ở những khoảng đều đặn, mỗi mẫu được làm tròn về mức gần nhất mà số bit cho phép. Cầu thang là xấp xỉ dạng số.", facts: s => { const P = M.PASSES[M.sampleAt(M.U(s, 'sample')).k]; return [['samples', P.n], ["bit cho mỗi mẫu", P.b], ['levels', P.levels], ["tổng số bit", P.total]]; } },
  scanner: { text: "Bộ lấy mẫu đo một lần cho mỗi khoảng, theo các bước đều đặn.", facts: s => { const P = M.PASSES[M.sampleAt(M.U(s, 'sample')).k]; return [['interval', `1/${P.n} tín hiệu`]]; } },
  row: { text: `${R.before} điểm ảnh, mỗi điểm một byte (giả định). Các dãy dài một màu là sự dư thừa mà nén có thể loại bỏ.`, facts: () => [['pixels', R.before], ['bytes', R.before]] },
  runs: { text: "Mỗi dãy được lưu dưới dạng một số đếm và một màu. Giải mã lặp lại mỗi màu theo số đếm: đúng hàng ban đầu.", facts: () => [['encoded', R.code], ['bytes', R.after], ['lossless', 'yes']] },
  lbase: { text: "Các điểm ảnh trong một hàng; chiều cao của cột là độ sáng của điểm ảnh.", facts: () => [['pixels', L.v.length]] },
  orig: { text: "Các độ sáng ban đầu, chỉ giữ ở đây dưới dạng bóng xám để so sánh. Dữ liệu đã nén không còn giữ chúng nữa.", facts: () => [['values', L.v.join(', ')]] },
  approx: { text: "Mỗi cặp lưu một giá trị trung bình; khi giải mã, cả hai điểm ảnh của một cặp nhận giá trị trung bình đó.", facts: () => [['stored', L.kept.join(', ')], ['bytes', `${L.v.length} → ${L.kept.length}`], ["điểm ảnh bị đổi", L.changed], ["thay đổi lớn nhất", L.maxErr]] },
  points: { text: `${C.n} ngày giả định. Các ngày đỏ nóng từ ${C.hot} °C trở lên, các ngày xanh mát hơn.`, facts: s => [["số ngày hiển thị", M.corrAt(M.U(s, 'corr')).k], ["ngày nóng", C.hotN]] },
  trend: { text: "Xu hướng: càng nhiều kem, càng nhiều cháy nắng. Một tương quan, không phải nguyên nhân: cái nóng gây ra cả hai.", facts: () => [['r', C.r.toFixed(2)]] },
  image: { text: "Dữ liệu chính: các điểm ảnh của bức ảnh.", facts: () => [['pixels', Mt.w * Mt.h], ["dữ liệu điểm ảnh", `${Mt.bytes} byte (3 byte mỗi điểm ảnh)`]] },
  tag: { text: "Dữ liệu về bức ảnh: tên, ngày, kích thước và các thẻ. Sửa hoặc xoá nó không đụng đến các điểm ảnh.", facts: s => [['tags', M.metaAt(M.U(s, 'meta')).edit < 0.5 ? Mt.tags0 : Mt.tags1], ["điểm ảnh bị đổi", 0]] },
  table: { text: "Các mục gõ vào ô nhập tự do: cùng một thành phố được viết, viết tắt và viết hoa theo nhiều cách.", facts: s => { const n = Math.min(Cl.rows.length, Math.floor(M.cleanAt(M.U(s, 'clean')).done + 0.5)); return [["số hàng đã làm sạch", `${n} of ${Cl.rows.length}`], ["số cách viết trước đó", Cl.before], ['after', Cl.after]]; } },
  flags: { text: "Một giá trị thiếu (không đầy đủ) và một giá trị bất khả (không hợp lệ). Làm sạch đánh dấu chúng; không bịa ra giá trị.", facts: () => Cl.rows.filter(r => Cl.flag(r)).map(r => [r[0], `tuổi “${r[1]}”: ${Cl.flag(r)}`]) },
  sweep: { text: "Lượt làm sạch thay mỗi cách viết tương đương bằng một từ chuẩn. Ý nghĩa không đổi.", facts: () => [["số mục đã viết lại", Cl.changed]] },
  pop: { text: "Toàn bộ dân số (giả định). Mỗi chấm là một người; đỏ và xanh là hai ý kiến.", facts: () => [['people', Bi.dots.length], ['red', pc(Bi.pop)]] },
  reach: { text: "Những người duy nhất mà cuộc thăm dò tiếp cận được. Dù bao nhiêu người trong số họ trả lời, mẫu vẫn đến từ cùng một nguồn, nên thiên kiến vẫn còn.", facts: s => { const n = M.biasAt(M.U(s, 'bias')).n; return [['answers', n], ["đỏ trong các câu trả lời", n ? pc(M.biasShare(n)) : '—'], ["đỏ trong dân số", pc(Bi.pop)]]; } },
  data: { text: "Danh sách đang được lọc. FOR EACH duyệt các phần tử của nó theo thứ tự, từ đầu đến cuối.", facts: s => { const a = M.filterAt(M.U(s, 'filter')); return [['data', list(F.data)], ['n', a.i >= 0 ? neg(F.data[a.i]) : '—']]; } },
  out: { text: "Kết quả: chỉ các phần tử mà n > 0 đúng, theo thứ tự ban đầu của chúng.", facts: s => [['positives', list(F.out.slice(0, M.filterAt(M.U(s, 'filter')).n))]] },
  nvar: { text: "Biến vòng lặp: lần lượt từng phần tử của data, là một bản sao giá trị của nó.", facts: s => { const a = M.filterAt(M.U(s, 'filter')); return [['n', a.i >= 0 ? neg(F.data[a.i]) : '—']]; } },
  bars: { text: "Biểu đồ: một cột cho mỗi tuần, được vẽ khi chương trình đọc từng giá trị.", facts: s => [["số tuần đã vẽ", Math.floor(M.chartAt(M.U(s, 'chart')).bars)], ['data', list(Ch.weeks)]] },
  most: { text: "Giá trị lớn nhất đã thấy cho tới giờ. Mỗi giá trị mới được so sánh với nó và thay thế nó nếu lớn hơn.", facts: s => [['most', Ch.weeks[M.chartAt(M.U(s, 'chart')).best]]] },
  vars: { text: "total cộng mọi giá trị; most giữ giá trị lớn nhất. Hai cách kết hợp nhiều giá trị thành một.", facts: s => { const a = M.chartAt(M.U(s, 'chart')); return [['total', a.total], ['most', Ch.weeks[a.best]]]; } },
};
