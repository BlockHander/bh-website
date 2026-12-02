// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number and control value comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const E = M.EX;
const CAM = x => ({ target: [x + 0.2, 1.6, 0], az: 0, el: 4, dist: 74 });
const big = n => n.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "Chương 5", title: "Bộ xử lý một chu kỳ", sub: "một đường dữ liệu và phần điều khiển của nó",
    body: `
      <p class="lede">Chương 2 và 3 cho chúng ta các bộ phận: bộ cộng, ALU, bộ ghép kênh, thanh ghi, bộ nhớ. Chương 4 cho chúng ta các lệnh. Bây giờ ta nối các bộ phận để chúng chạy được các lệnh.</p>
      <p>Hình là một bộ xử lý RISC-V hoàn chỉnh cho bốn loại lệnh: ${c('lw')}, ${c('sw')}, các lệnh số học kiểu R như ${c('add')}, và ${c('beq')}. Đây là thiết kế được dạy trong sách giáo khoa của Harris và Harris, có đơn giản hóa đôi chút.</p>
      <p>Nó là <b>một chu kỳ</b>: mỗi lệnh bắt đầu ở một sườn xung nhịp và kết thúc trước sườn kế tiếp. Ở sườn xung, PC nạp địa chỉ kế tiếp; trong chu kỳ, lệnh chạy từ trái sang phải qua logic tổ hợp; ở sườn kế tiếp, kết quả được ghi vào một thanh ghi hoặc vào bộ nhớ.</p>
      <p>Hai nửa của bất kỳ bộ xử lý nào đều hiện ra ở đây. <b>Đường dữ liệu</b> di chuyển và biến đổi dữ liệu: các bus rộng dọc phía dưới. <b>Khối điều khiển</b> ở trên đọc opcode của lệnh và đặt các bộ ghép kênh cùng các tín hiệu cho phép ghi để đường dữ liệu làm đúng việc. Hãy xem bốn lệnh mỗi lệnh làm sáng một tuyến đường khác nhau.</p>`,
    cam: CAM(ST.dp0), lit: 'dpall', look: {}, scene: 'dp0',
    fig: "Bốn lệnh, bốn đường đi",
  },
  {
    kicker: '5.1', title: "Các thành phần của đường dữ liệu", sub: "mỗi khối làm gì",
    body: `
      <p class="lede">Mỗi khối trong đường dữ liệu là một trong các mạch của những chương trước.</p>
      ${tbl(['element', "tác dụng"], M.PARTS.map(([, n, d]) => [n, d]))}
      <p>Trạng thái chỉ nằm ở ba nơi: PC, tập thanh ghi và bộ nhớ dữ liệu. Mỗi nơi được ghi ở sườn xung nhịp (và chỉ khi tín hiệu cho phép ghi bật). Mọi thứ còn lại, kể cả việc đọc các bộ nhớ, được coi là tổ hợp: đưa một địa chỉ, dữ liệu ra sau một độ trễ.</p>
      <p>Thiết kế này giữ lệnh và dữ liệu trong hai bộ nhớ riêng, nên một chu kỳ có thể nạp một lệnh và load một từ. Bộ xử lý thật có một bộ nhớ chính nhưng có <b>bộ nhớ đệm</b> lệnh và dữ liệu riêng (Chương 7), phục vụ cùng mục đích.</p>`,
    cam: CAM(ST.parts), lit: 'p_rf', look: {}, scene: 'parts',
    fig: "Các đơn chất",
  },
  {
    kicker: '5.2', title: "Thực thi một lệnh load", sub: E.lw.asm,
    body: `
      <p class="lede">Một lệnh load dùng gần như mọi khối, nên là lệnh tốt nhất để lần theo đầu tiên: ${c(E.lw.asm)}.</p>
      <ol><li>PC gửi địa chỉ đến bộ nhớ lệnh, bộ nhớ này xuất ra lệnh.</li>
      <li>Trường rs1 của nó (${c('x9')}) đi đến cổng đọc thứ nhất của tập thanh ghi: ${c('x9')} = ${c(M.hex(E.lw.regs.x9))}. Cùng lúc đó bộ mở rộng lấy ra hằng số 8 và mở rộng dấu.</li>
      <li>Bộ ghép kênh ALUSrc chọn hằng số, và ALU cộng: ${M.hex(E.lw.regs.x9)} + 8 = ${M.hex(E.lw.addr)}.</li>
      <li>Bộ nhớ dữ liệu đọc địa chỉ đó: ${E.lw.val} (nội dung giả định).</li>
      <li>Bộ ghép kênh kết quả chọn đầu ra của bộ nhớ, đưa đến cổng ghi của tập thanh ghi với rd (${c('x6')}) làm địa chỉ. Ở sườn xung nhịp, ${c('x6')} trở thành ${E.lw.val}.</li></ol>
      <p>Trong lúc đó bộ cộng PC + 4 (màu xanh) đã tính địa chỉ kế tiếp, và PC nạp nó ở cùng sườn xung đó. Hình làm sáng từng dây khi tín hiệu đến.</p>`,
    cam: CAM(ST.lw), lit: 'dp_lw', look: {}, scene: 'lw',
    fig: "Đường đi của một lệnh load",
  },
  {
    kicker: '5.3', title: "Thực thi một lệnh store", sub: E.sw.asm,
    body: `
      <p class="lede">Một lệnh store tạo địa chỉ đúng như lệnh load, rồi ghi thay vì đọc: ${c(E.sw.asm)}.</p>
      <p>ALU tính ${M.hex(E.sw.regs.x9)} + 4 = ${M.hex(E.sw.addr)} từ ${c('x9')} và hằng số đã mở rộng dấu. Cổng đọc thứ hai cung cấp dữ liệu, ${c('x7')} = ${E.sw.regs.x7}, đi thẳng đến đầu vào dữ liệu ghi của bộ nhớ.</p>
      <p>Hai tín hiệu điều khiển khác với lệnh load. <b>MemWrite</b> là 1, nên bộ nhớ lưu ${E.sw.regs.x7} tại ${M.hex(E.sw.addr)} ở sườn xung nhịp. <b>RegWrite</b> là 0, nên bất cứ thứ gì đến cổng ghi của tập thanh ghi đều bị bỏ qua: một lệnh store không thay đổi thanh ghi nào.</p>
      <p>Bộ mở rộng hằng số tức thời cũng hoạt động khác: hằng số của lệnh store bị tách ra hai trường (định dạng kiểu S ở Chương 4), nên khối điều khiển đặt <b>ImmSrc</b> để cho nó biết cần gom các bit nào.</p>`,
    cam: CAM(ST.sw), lit: 'dp_sw', look: {}, scene: 'sw',
    fig: "Đường đi của một lệnh store",
  },
  {
    kicker: '5.4', title: "Thực thi một lệnh kiểu R", sub: E.rtype.asm,
    body: `
      <p class="lede">Một lệnh kiểu R đọc hai thanh ghi, thao tác trên chúng trong ALU và ghi kết quả: ${c(E.rtype.asm)}.</p>
      <p>Cả hai cổng đọc đều được dùng: ${c('x6')} = ${E.rtype.regs.x6} và ${c('x7')} = ${E.rtype.regs.x7}. <b>ALUSrc</b> là 0, nên bộ ghép kênh cho qua thanh ghi thứ hai thay vì một hằng số. Phần điều khiển ALU, được đặt từ các trường funct3 và funct7 của lệnh, chọn phép cộng: ${E.rtype.regs.x6} + ${E.rtype.regs.x7} = ${E.rtype.val}.</p>
      <p>Không cần đến bộ nhớ dữ liệu. <b>ResultSrc</b> là 0, nên bộ ghép kênh kết quả lấy đầu ra của ALU, và khi <b>RegWrite</b> bật, ${c('x5')} trở thành ${E.rtype.val} ở sườn xung nhịp.</p>
      <p>Cùng các dây ấy phục vụ ${c('sub')}, ${c('and')}, ${c('or')} và ${c('slt')}: chỉ phần điều khiển ALU thay đổi. Thêm ${c('addi')} cũng gần như không tốn gì: đó là đường kiểu R với ALUSrc đặt về hằng số, giống một lệnh load không dùng bộ nhớ.</p>`,
    cam: CAM(ST.rtype), lit: 'dp_rtype', look: {}, scene: 'rtype',
    fig: "Đường đi của một lệnh add",
  },
  {
    kicker: '5.5', title: "Thực thi một lệnh rẽ nhánh", sub: E.beq.asm,
    body: `
      <p class="lede">Một lệnh rẽ nhánh quyết định lệnh kế tiếp đến từ đâu: ${c(E.beq.asm)} nhảy tới trước 16 byte nếu ${c('x5')} bằng ${c('x6')}.</p>
      <p>ALU trừ hai thanh ghi (${E.beq.regs.x5} − ${E.beq.regs.x6} = 0) và bật cờ <b>zero</b>. Song song đó bộ cộng rẽ nhánh tính đích: PC, ${M.hex(E.beq.pc)}, cộng với offset đã mở rộng dấu, 16, cho ra ${M.hex(E.beq.target)}.</p>
      <p>Bộ ghép kênh PC sau đó chọn: nếu lệnh là rẽ nhánh <i>và</i> zero là 1 thì chọn đích; nếu không thì chọn PC + 4. Tín hiệu chọn đó là <b>PCSrc</b> = Branch AND Zero. Ở đây hai thanh ghi bằng nhau, nên PC kế tiếp là ${M.hex(E.beq.next)}.</p>
      <p>Offset được tính tương đối so với địa chỉ của chính lệnh rẽ nhánh, nên mã có thể được nạp ở bất kỳ đâu trong bộ nhớ mà các lệnh rẽ nhánh vẫn hoạt động. Offset rẽ nhánh của RISC-V luôn là số chẵn (các lệnh nằm ở địa chỉ chẵn), nên định dạng kiểu B không lưu bit thấp nhất, làm tầm với tăng gấp đôi lên ±4 KiB.</p>`,
    cam: CAM(ST.beq), lit: 'dp_beq', look: {}, scene: 'beq',
    fig: "Đường đi của một lệnh rẽ nhánh được thực hiện",
  },
  {
    kicker: '5.6', title: "Khối điều khiển", sub: "từ opcode đến các tín hiệu điều khiển",
    body: `
      <p class="lede">Khối điều khiển là logic tổ hợp với opcode làm đầu vào và các tín hiệu điều khiển làm đầu ra. Toàn bộ công việc của nó là một bảng chân trị:</p>
      ${tbl(['instruction', 'opcode', ...M.SIGNALS], M.KINDS.map(k => [M.KNAME[k], c(M.CONTROL[k].op), ...M.SIGNALS.map(s => M.CONTROL[k][s])]))}
      <ul><li><b>RegWrite</b>: ghi tập thanh ghi ở sườn xung. <b>MemWrite</b>: ghi bộ nhớ dữ liệu.</li><li><b>ALUSrc</b>: toán hạng thứ hai của ALU lấy từ một thanh ghi (0) hay hằng số (1).</li><li><b>ResultSrc</b>: ghi lại kết quả ALU (0) hay từ đã load (1).</li><li><b>ImmSrc</b>: mở rộng hằng số của định dạng nào. <b>Branch</b>: đây là một lệnh rẽ nhánh.</li><li><b>ALUOp</b>: cộng (00), trừ (01), hoặc xem funct3 và funct7 (10). Một bộ giải mã thứ hai, nhỏ, biến nó thành phần điều khiển ALU ở Chương 2.</li></ul>
      <p>Chữ x nghĩa là “không quan tâm”: không bộ phận nào của đường dữ liệu dùng tín hiệu đó cho lệnh đó (một lệnh store không ghi thanh ghi nào, nên nguồn kết quả không quan trọng). Các giá trị không quan tâm cho phép đơn giản hóa logic hơn nữa.</p>`,
    cam: { target: [ST.control, 4.0, 0], az: 0, el: 4, dist: 78 }, lit: 'ctltable', look: {}, scene: 'control',
    fig: "Các tín hiệu điều khiển",
  },
  {
    kicker: '5.7', title: "Hiệu năng", sub: "lệnh chậm nhất quyết định xung nhịp",
    body: `
      <p class="lede">Một chương trình chạy mất bao lâu? Ba yếu tố, là <b>định luật sắt</b> của hiệu năng bộ xử lý:</p>
      <p><b>Thời gian CPU = số lệnh × số chu kỳ trên mỗi lệnh (CPI) × chu kỳ xung nhịp</b></p>
      <p>Trong bộ xử lý một chu kỳ, CPI đúng bằng 1, nhưng chu kỳ xung nhịp phải vừa với lệnh chậm nhất. Với các độ trễ phần tử giả định này (${Object.entries(M.DL).map(([k, v]) => `${k} ${v} ps`).join(', ')}), đường tới hạn của mỗi lệnh là:</p>
      ${tbl(['instruction', 'path', 'delay'], M.KINDS.map(k => [M.KNAME[k], M.DELAYS[k].map(d => d[1]).join(' + '), `${M.pathPs(k)} ps`]))}
      <p>Lệnh load chậm nhất: nó đi qua cả hai bộ nhớ. Vậy T<sub>c</sub> = ${M.TC} ps (${M.GHZ.toFixed(2)} GHz), và mọi lệnh đều phải trả mức đó, kể cả một lệnh add chỉ cần ${M.pathPs('rtype')} ps. Một chương trình ${big(M.IC)} lệnh chạy mất ${big(M.IC)} × ${M.CPI} × ${M.TC} ps = ${M.CPU_S} s.</p>
      <p>Sự lãng phí đó là khuyết điểm của thiết kế một chu kỳ. Bộ xử lý thật chia mỗi lệnh thành các bước, mỗi bước một chu kỳ ngắn hơn, và cho các bước của những lệnh khác nhau chồng lên nhau: đó là đường ống, Chương 6.</p>`,
    cam: { target: [ST.perf - 0.4, 0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'paths', look: {}, scene: 'perf',
    fig: "Đường đi của từng lệnh",
  },
  {
    kicker: '5.8', title: "Định luật Amdahl", sub: "tăng tốc một phần công việc",
    body: `
      <p class="lede">Làm cho một phần của máy tính nhanh hơn thì toàn bộ nhanh lên ít hơn bạn mong, vì phần còn lại vẫn chậm như cũ. Gene Amdahl đã đưa ra con số cho điều này vào năm 1967.</p>
      <p>Nếu một phần <i>f</i> của thời gian dành cho phần bạn cải thiện, và bạn làm phần đó nhanh hơn <i>s</i> lần, thì mức tăng tốc toàn bộ là</p>
      <p><b>tăng tốc = 1 / ((1 − <i>f</i>) + <i>f</i> / <i>s</i>)</b></p>
      <p>Hình lấy <i>f</i> = ${M.AM.f} và tăng tốc phần màu đỏ lên ${M.AM.s}×. Toàn bộ: 1 / (${(1 - M.AM.f).toFixed(1)} + ${M.AM.f} / ${M.AM.s}) = <b>${M.AM_SPEEDUP}×</b>, không phải ${M.AM.s}×. Ngay cả một phần nhanh vô hạn cũng chỉ loại bỏ thanh đỏ: giới hạn là 1 / (1 − <i>f</i>) = ${M.AM_LIMIT}×.</p>
      <p>Hai bài học mà người thiết kế áp dụng ở mọi nơi: <b>làm cho trường hợp phổ biến nhanh</b>, vì chỉ <i>f</i> lớn mới có lợi; và với tính toán song song, phần không thể chạy song song giới hạn mức tăng tốc dù bạn thêm bao nhiêu bộ xử lý. Với 95% công việc song song, một nghìn lõi cho dưới 20×.</p>`,
    cam: { target: [ST.amdahl + 0.4, 0, 0], az: 0, el: 6, dist: 44 }, lit: 'after', look: {}, scene: 'amdahl',
    fig: "Tăng tốc 80% công việc",
  },
];

const at = (s, k) => M.T(s, k);
const sig = k => M.SIGNALS.map(s => [s, M.CONTROL[k][s]]);
export const PLATES = {
  dpall: { text: "Đường dữ liệu một chu kỳ: mọi lệnh trong một chu kỳ xung nhịp.", facts: s => [['instruction', M.EX[M.KINDS[M.dp0At(at(s, 'dp0')).k]].asm]] },
  ...Object.fromEntries(M.PARTS.map(([k, n, d]) => [`p_${k}`, { text: `${n}: ${d}.`, facts: () => [['element', n]] }])),
  p_wires: { text: "Bus: mỗi bus 32 dây, được vẽ thành một đường.", facts: () => [['width', "32 bit"]] },
  dp_lw: { text: "Lệnh load: thanh ghi + hằng số → địa chỉ → bộ nhớ → thanh ghi.", facts: () => [...sig('lw').slice(0, 5), ['loads', `${M.EX.lw.val} vào x6`]] },
  dp_sw: { text: "Lệnh store: thanh ghi + hằng số → địa chỉ; thanh ghi thứ hai được ghi vào bộ nhớ.", facts: () => [...sig('sw').slice(0, 5), ['stores', `${M.EX.sw.regs.x7} at ${M.hex(M.EX.sw.addr)}`]] },
  dp_rtype: { text: "Lệnh kiểu R: hai thanh ghi qua ALU, rồi về một thanh ghi.", facts: () => [...sig('rtype').slice(0, 5), ['x5', M.EX.rtype.val]] },
  dp_beq: { text: "Lệnh rẽ nhánh: trừ để so sánh; PC + offset nếu bằng zero.", facts: () => [["Cành cây", 1], ['zero', +M.EX.beq.taken], ["PC kế tiếp", M.hex(M.EX.beq.next)]] },
  dpctl: { text: "Đường dữ liệu, được khối điều khiển thiết lập.", facts: s => [['instruction', M.KNAME[M.KINDS[M.controlAt(at(s, 'control')).k]]]] },
  ctltable: { text: "Bảng chân trị của bộ giải mã chính.", facts: s => sig(M.KINDS[M.controlAt(at(s, 'control')).k]) },
  paths: { text: "Đường tới hạn của mỗi lệnh, cộng từ các độ trễ phần tử (giả định).", facts: () => M.KINDS.map(k => [M.KNAME[k], `${M.pathPs(k)} ps`]) },
  clockline: { text: "Chu kỳ xung nhịp phải vừa với lệnh chậm nhất.", facts: () => [["Tc", `${M.TC} ps`], ['frequency', `${M.GHZ.toFixed(2)} GHz`]] },
  before: { text: "Trước: phần cần cải thiện và phần còn lại.", facts: () => [['f', M.AM.f], ['rest', +(1 - M.AM.f).toFixed(2)]] },
  after: { text: "Sau: chỉ phần được cải thiện co lại.", facts: s => { const sp = M.amdahlAt(at(s, 'amdahl')).s; return [["phần được tăng tốc", `${sp.toFixed(2)}×`], ['overall', `${M.amdahl(M.AM.f, sp).toFixed(2)}×`], ['limit', `${M.AM_LIMIT}×`]]; } },
};
