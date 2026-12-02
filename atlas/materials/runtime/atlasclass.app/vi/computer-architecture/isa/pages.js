// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every encoding, address and register value comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const pre = lines => `<pre class="code">${lines.map(l => l.replace(/&/g, '&amp;').replace(/</g, '&lt;')).join('\n')}</pre>`;
const h4 = x => M.hex(x, 4);
const fieldRow = fs => fs.map(([n, w, v]) => `${n} ${c(M.bits(v, w))}`).join(' · ');

export const PAGES = [
  {
    kicker: "Chương 4", title: "Tập lệnh", sub: "từ vựng của bộ xử lý, RISC-V",
    body: `
      <p class="lede">Một bộ xử lý hiểu một danh sách ngắn các lệnh: cộng các thanh ghi này, nạp từ này, nhảy tới đó. Danh sách ấy, cùng quy tắc viết mỗi lệnh thành bit, là <b>kiến trúc tập lệnh</b> (ISA) của nó.</p>
      <p>ISA là bản giao kèo giữa phần mềm và phần cứng. Trình biên dịch biến ${c(M.C_LINE)} thành các lệnh, trình hợp dịch biến mỗi lệnh thành một số 32 bit, và mọi bộ xử lý cài đặt ISA, nhanh hay chậm, đều chạy con số đó như nhau.</p>
      <p>Hình theo dõi một câu lệnh từ trên xuống. Với ${c('b')} trong thanh ghi ${c('x6')}, ${c('c')} trong ${c('x7')} và ${c('a')} trong ${c('x5')}, trình biên dịch sinh ra ${c(M.ASM_LINE)}, và trình hợp dịch mã hoá nó thành ${c(M.hex(M.ADD_W))}.</p>
      <p>Sách này dùng <b>RISC-V</b> (đọc là “risk five”), một ISA mở bắt đầu tại UC Berkeley năm 2010 và nay được dùng từ vi điều khiển đến chip trung tâm dữ liệu. Ai cũng có thể chế tạo nó mà không cần giấy phép, và tập cơ sở của nó đủ nhỏ để học trọn vẹn: chương này bao quát phần lớn tập số nguyên cơ sở 32 bit, RV32I. Các ý tưởng áp dụng được cho Arm và x86.</p>`,
    cam: { target: [ST.compile, 0.6, 0], az: 0, el: 6, dist: 34 }, lit: 'asmline', look: {}, scene: 'compile',
    fig: "Một câu lệnh, được biên dịch",
  },
  {
    kicker: '4.1', title: "Chương trình lưu trữ", sub: "lệnh là dữ liệu trong bộ nhớ",
    body: `
      <p class="lede">Ý tưởng đằng sau mọi máy tính hiện đại: chương trình được lưu trong cùng bộ nhớ với dữ liệu, dưới dạng các số. Muốn chạy chương trình khác, chỉ cần nạp các số khác.</p>
      <p>Một thanh ghi đặc biệt, <b>bộ đếm chương trình</b> (PC), giữ địa chỉ của lệnh kế tiếp. Bộ xử lý lặp mãi một chu kỳ:</p>
      <ol><li><b>nạp</b> từ 32 bit tại địa chỉ trong PC;</li><li><b>giải mã</b> nó: phép toán nào, thanh ghi nào;</li><li><b>thực thi</b> nó;</li><li>cộng 4 vào PC (một lệnh dài 4 byte), trừ khi lệnh đó là lệnh rẽ nhánh hoặc nhảy tự đặt PC.</li></ol>
      <p>Bốn lệnh trong hình nằm ở các địa chỉ từ liên tiếp:</p>
      ${tbl(['address', 'instruction', "mã máy"], M.FETCH.map(([a, i], k) => [c(a), c(i), c(M.hex(M.FETCH_W[k]))]))}
      <p>Không có gì đánh dấu những từ đó là mã. Nếu PC trỏ vào dữ liệu của chương trình, bộ xử lý sẽ giải mã dữ liệu như lệnh. Hệ điều hành đánh dấu các trang bộ nhớ là thực thi được hoặc không để ngăn kẻ tấn công lợi dụng đúng điều này.</p>`,
    cam: { target: [ST.fetch, 1.4, 0], az: 0, el: 6, dist: 38 }, lit: 'pc', look: {}, scene: 'fetch',
    fig: "Nạp từ bộ nhớ",
  },
  {
    kicker: '4.2', title: "Thanh ghi", sub: "32 thanh ghi, và quy ước sử dụng chúng",
    body: `
      <p class="lede">Số học trong RISC-V chỉ diễn ra giữa các thanh ghi. Có 32 thanh ghi, từ ${c('x0')} đến ${c('x31')}, mỗi thanh rộng 32 bit trong RV32I.</p>
      <p>Vì sao ít vậy? Thanh ghi được đọc mỗi chu kỳ, nên chúng phải nhỏ và nhanh, và một lệnh phải nêu tên tới ba thanh ghi trong 32 bit của nó: với 32 thanh ghi, mỗi tên tốn 5 bit. Những giá trị không vừa thì nằm lại trong bộ nhớ.</p>
      <p>${c('x0')} luôn đọc ra 0 và bỏ qua việc ghi. Chỉ riêng thanh ghi này làm nhiều lệnh trở nên miễn phí: sao chép là ${c("addi x5, x6, 0")}, và nạp một hằng số nhỏ là ${c("addi x5, x0, 42")}.</p>
      <p>Phần cứng đối xử 31 thanh ghi còn lại như nhau, nhưng phần mềm thống nhất các vai trò, gọi là <b>quy ước gọi hàm</b>, để các hàm biên dịch riêng rẽ có thể gọi nhau. Mã hợp ngữ dùng tên theo vai trò:</p>
      ${tbl(['name', 'registers', 'role'], M.ROLE.map(([n, r, idx]) => [c(n), idx.map(i => `x${i}`).join(', ').replace(/x10, x11, x12, x13, x14, x15, x16, x17/, 'x10–x17').replace('x5, x6, x7, x28, x29, x30, x31', 'x5–x7, x28–x31').replace('x8, x9, x18, x19, x20, x21, x22, x23, x24, x25, x26, x27', 'x8, x9, x18–x27'), r]))}`,
    cam: { target: [ST.regs, 0.6, 0], az: 0, el: 6, dist: 54 }, lit: 'rf32', look: {}, scene: 'regs',
    fig: "Ba mươi hai thanh ghi",
  },
  {
    kicker: '4.3', title: "Lệnh số học", sub: "ba thanh ghi, hoặc hai thanh ghi và một hằng",
    body: `
      <p class="lede">Một lệnh số học nêu một đích và hai nguồn: ${c("add rd, rs1, rs2")} nghĩa là rd = rs1 + rs2.</p>
      <p>Hình chạy ba lệnh, bắt đầu với ${c('x6')} = ${M.ARITH0.t1} và ${c('x7')} = ${M.ARITH0.t2}:</p>
      ${tbl(['instruction', 'effect', 'result'], [[c(M.ARITH[0].line), "x5 = x6 + x7", `x5 = ${M.ARITH_RUN.trace[0].R[5]}`], [c(M.ARITH[1].line), "x28 = x6 − x7", `x28 = ${M.ARITH_RUN.trace[1].R[28]}`], [c(M.ARITH[2].line.replace('-', '−')), "x5 = x5 + (−2)", `x5 = ${M.ARITH_RUN.trace[2].R[5]}`]])}
      <p>Lệnh cuối là lệnh <b>tức thời</b>: toán hạng thứ hai là một hằng số viết ngay trong lệnh. Nó có 12 bit, nên nằm trong khoảng từ ${M.IMM_RANGE[0]} đến ${M.IMM_RANGE[1]}. Không có ${c('subi')}: ${c('addi')} với hằng số âm làm được việc đó. Hằng số lớn hơn được dựng qua hai bước, ${c('lui')} (nạp 20 bit cao) rồi ${c('addi')}; ${c('li')} của trình hợp dịch làm việc này cho bạn.</p>
      <p>Cùng khuôn mẫu đó bao quát các phép logic và phép dịch bit: ${c('and')}, ${c('or')}, ${c('xor')}, ${c('sll')}, ${c('srl')}, ${c('sra')}, ${c('slt')}, mỗi phép có dạng tức thời (${c('andi')}, ${c('slli')}, …). Phép nhân và phép chia nằm trong phần mở rộng M (${c('mul')}, ${c('div')}), mà gần như mọi bộ xử lý RISC-V đều có.</p>`,
    cam: { target: [ST.arith - 0.6, 1.0, 0], az: 0, el: 6, dist: 38 }, lit: 'aralu', look: {}, scene: 'arith',
    fig: "Toán hạng vào, kết quả ra",
  },
  {
    kicker: '4.4', title: "Bộ nhớ: lệnh nạp và lệnh lưu", sub: "những lệnh duy nhất chạm vào bộ nhớ",
    body: `
      <p class="lede">RISC-V là kiến trúc <b>nạp–lưu</b>: số học chỉ làm việc trên thanh ghi, và chỉ lệnh nạp và lệnh lưu mới chuyển dữ liệu giữa thanh ghi và bộ nhớ.</p>
      <p>Bộ nhớ là một mảng byte khổng lồ, mỗi byte có một địa chỉ. Một từ 32 bit chiếm 4 byte liên tiếp, nên các phần tử của mảng ${c('int')} cách nhau 4 địa chỉ: A[<i>i</i>] nằm ở base + 4<i>i</i>.</p>
      <p>Lệnh nạp nêu một thanh ghi cơ sở và một độ lệch hằng số: ${c(`lw x9, ${M.LW.imm}(x10)`)} nạp từ ở địa chỉ x10 + ${M.LW.imm}. Với mảng nằm ở ${c(h4(M.BASE))} trong x10, đó là ${c(h4(M.LW_ADDR))}, phần tử A[${M.LW_INDEX}], và x9 trở thành ${M.LW_VAL}. Lệnh lưu làm ngược lại: sau ${c("addi x9, x9, 1")}, ${c(`sw x9, ${M.SW.imm}(x10)`)} ghi ${M.STORE_VAL} vào A[3].</p>
      <p>Byte nào của một từ đứng trước? RISC-V là <b>little-endian</b>: byte có trọng số thấp nhất nằm ở địa chỉ thấp nhất. Từ ${c(M.hex(M.ENDIAN.word))} lưu tại ${c(h4(M.ENDIAN.at))} được bày ra thành ${M.BYTES_LE.map(b => c(b.toString(16).toUpperCase().padStart(2, '0'))).join(' ')}. x86 và hầu hết hệ Arm cũng là little-endian; các giao thức mạng gửi theo big-endian.</p>
      <p>Các kích thước khác có lệnh nạp riêng: ${c('lb')} và ${c('lbu')} (một byte, mở rộng theo dấu hoặc mở rộng bằng 0), ${c('lh')} và ${c('lhu')} (2 byte), và các lệnh lưu ${c('sb')}, ${c('sh')}.</p>`,
    cam: { target: [ST.memory, 0, 0], az: 0, el: 6, dist: 48 }, lit: 'addr', look: {}, scene: 'memory',
    fig: "Một lệnh nạp và một lệnh lưu",
  },
  {
    kicker: '4.5', title: "Rẽ nhánh và vòng lặp", sub: "thay đổi bộ đếm chương trình",
    body: `
      <p class="lede">Quyết định và vòng lặp đến từ các <b>lệnh rẽ nhánh</b>: những lệnh so sánh hai thanh ghi và, nếu phép thử đúng, đặt PC sang địa chỉ khác thay vì PC + 4.</p>
      ${tbl(['branch', "nhảy nếu"], [[c("beq rs1, rs2, L"), "rs1 = rs2"], [c("bne rs1, rs2, L"), "rs1 ≠ rs2"], [c("blt rs1, rs2, L"), "rs1 &lt; rs2 (có dấu)"], [c("bge rs1, rs2, L"), "rs1 ≥ rs2 (có dấu)"], [c("bltu, bgeu"), "tương tự, không dấu"]])}
      <p>${c("j L")} luôn nhảy (nó là ${c("jal x0, L")}). Không có lệnh “rẽ nhánh nếu lớn hơn”: hãy đổi chỗ hai toán hạng của ${c('blt')}.</p>
      <p>Hình chạy một vòng lặp cộng mảng ${M.N_ARR} phần tử tại ${c(h4(M.BASE))} (địa chỉ của nó nằm trong ${c('a0')}):</p>
      ${pre(M.LOOP.map(l => l.line))}
      <p>Nó thực hiện ${M.LOOP_STEPS} lệnh và để lại tổng = ${M.LOOP_SUM} trong ${c('t1')}. Mỗi vòng tốn 7 lệnh, và trình biên dịch sẽ cắt bớt, chẳng hạn bằng cách dịch con trỏ thay vì tính lại ${c("i × 4")}. Phép kiểm tra ở đầu chạy ${M.N_ARR + 1} lần: lần cuối nó nhảy ra khỏi vòng lặp.</p>`,
    cam: { target: [ST.loop - 2.6, 0.8, 0], az: 0, el: 6, dist: 58 }, lit: 'loopregs', look: {}, scene: 'loop',
    fig: "Một vòng lặp cộng mảng",
  },
  {
    kicker: '4.6', title: "Mã máy", sub: "các định dạng lệnh",
    body: `
      <p class="lede">Mỗi lệnh RISC-V dài 32 bit, được cắt thành các trường. Một vài bố cục cố định, gọi là <b>định dạng</b>, bao quát tất cả các lệnh.</p>
      <ul><li><b>Kiểu R</b> (ba thanh ghi): ${fieldRow(M.fieldsR(M.ADD_W))}. Đó là ${c("add x5, x6, x7")} = ${c(M.hex(M.ADD_W))}.</li>
      <li><b>Kiểu I</b> (một thanh ghi và một hằng 12 bit; cũng dùng cho lệnh nạp): ${fieldRow(M.fieldsI(M.ADDI.w))}, tức là ${c("addi x5, x6, −12")} = ${c(M.hex(M.ADDI.w))}. Hằng số được viết theo bù hai.</li>
      <li><b>Kiểu S</b> (lệnh lưu): hằng số được tách quanh rs2 để rs1 và rs2 vẫn nằm đúng chỗ như ở kiểu R: ${c(`sw x9, ${M.SW.imm}(x10)`)} = ${c(M.hex(M.SW.w))}.</li></ul>
      <p><b>Opcode</b> (7 bit thấp) cho biết định dạng và họ lệnh; <b>funct3</b> và <b>funct7</b> chọn phép toán trong họ đó: ${c('add')} và ${c('sub')} chỉ khác nhau ở một bit funct7. Kiểu B (rẽ nhánh), kiểu U (${c('lui')}) và kiểu J (${c('jal')}) cũng xáo trộn hằng số theo cách tương tự.</p>
      <p>Vì sao cẩn thận như vậy? Các trường thanh ghi nằm cùng một chỗ trong mọi định dạng, nên phần cứng có thể bắt đầu đọc thanh ghi trước khi biết lệnh là gì, và bit dấu của mọi hằng số luôn là bit 31. Tính đều đặn là tốc độ.</p>`,
    cam: { target: [ST.encode + 0.2, 0.4, 0], az: 0, el: 6, dist: 48 }, lit: 'rtype', look: {}, scene: 'encode',
    fig: "Ba khổ",
  },
  {
    kicker: '4.7', title: "Gọi thủ tục và ngăn xếp", sub: "jal, ret và lưu thanh ghi",
    body: `
      <p class="lede">Một lời gọi hàm phải nhảy tới hàm đó rồi sau này quay về. ${c("jal ra, square")} làm việc đầu: nó lưu địa chỉ của lệnh kế tiếp (PC + 4) vào ${c('ra')} rồi nhảy.</p>
      <p>Hàm trả về bằng ${c("jalr x0, 0(ra)")}, viết là ${c('ret')}: nhảy tới địa chỉ trong ${c('ra')}. Đối số đi vào ${c('a0')}–${c('a7')} và kết quả trả về trong ${c('a0')}. Hình bình phương số ${M.ARG}: ${c('a0')} vào là ${M.ARG} và ra là ${M.RET}.</p>
      <p>Một hàm gọi hàm khác sẽ ghi đè ${c('ra')}, nên nó phải lưu giá trị đó trước, trong bộ nhớ, trên <b>ngăn xếp</b>. Ngăn xếp phát triển xuống từ địa chỉ cao, và ${c('sp')} trỏ vào đỉnh của nó. Hàm tạo một <b>khung</b> bằng cách trừ vào ${c('sp')} (${M.FRAME} byte, giữ ${c('sp')} là bội của 16), lưu những gì cần giữ, và khôi phục tất cả trước khi trả về:</p>
      ${pre(M.CALL.map(c0 => c0[0]))}
      <p>(Hàm ${c('square')} này không gọi hàm nào, nên không cần lưu ${c('ra')}; ta vẫn thể hiện vì mọi hàm không phải hàm lá đều phải làm vậy.) Cùng một khung đó chứa các thanh ghi ${c('s')} đã lưu và biến cục bộ. Vì mỗi lời gọi có khung riêng, đệ quy chạy được ngay.</p>`,
    cam: { target: [ST.call - 1.8, 0.6, 0], az: 0, el: 6, dist: 58 }, lit: 'stack', look: {}, scene: 'call',
    fig: "Một lời gọi, một khung, một lần trả về",
  },
  {
    kicker: '4.8', title: "RISC và CISC", sub: "hai cách thiết kế một tập lệnh",
    body: `
      <p class="lede">RISC-V là một <b>RISC</b> (máy tính tập lệnh rút gọn): lệnh đơn giản cùng một độ dài, số học chỉ trên thanh ghi. x86, có trong hầu hết máy tính cá nhân, là một <b>CISC</b> (máy tính tập lệnh phức tạp).</p>
      ${tbl(['', "RISC (RISC-V, Arm)", "CISC (x86)"], [["độ dài lệnh", `cố định: ${M.RV_LEN} byte`, `từ 1 đến ${M.X86_MAX} byte`], ["toán hạng bộ nhớ", "chỉ lệnh nạp và lệnh lưu", "hầu hết lệnh có thể dùng bộ nhớ"], ['registers', "31 thanh ghi thông dụng + thanh ghi zero", "16 thanh ghi thông dụng (x86-64)"], ['decoding', "đơn giản và song song", "phải tìm xem mỗi lệnh kết thúc ở đâu"]])}
      <p>Hình xếp bốn lệnh x86 nối đuôi nhau, kèm độ dài mỗi lệnh tính bằng byte: ${M.X86.map(([a, h]) => `${c(a)}: ${h.split(' ').length} (${c(h)})`).join(', ')}. Bộ giải mã không thể biết lệnh kế tiếp bắt đầu ở đâu cho đến khi tính ra độ dài của lệnh này. Các từ lệnh RISC-V luôn bắt đầu cứ mỗi 4 byte.</p>
      <p>CISC có lý khi bộ nhớ khan hiếm và mã được viết tay: mã gọn và lệnh mạnh. Ngày nay bộ xử lý x86 dịch nội bộ các lệnh của chúng thành những thao tác đơn giản giống RISC, và sự khác biệt phần lớn nằm ở bộ giải mã. RISC-V cũng có một phần mở rộng nén tùy chọn gồm các lệnh 2 byte để mã gọn hơn, nhưng vẫn chỉ có hai độ dài.</p>`,
    cam: { target: [ST.cisc, 0.6, 0], az: 0, el: 6, dist: 46 }, lit: 'x86bytes', look: {}, scene: 'cisc',
    fig: "Độ dài cố định và biến đổi",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  csrc: { text: "Một câu lệnh trong ngôn ngữ bậc cao.", facts: () => [['C', M.C_LINE]] },
  asmline: { text: "Đầu ra của trình biên dịch: một lệnh RISC-V.", facts: () => [['assembly', M.ASM_LINE]] },
  mcode: { text: "Đầu ra của trình hợp dịch: một từ 32 bit.", facts: () => [['hex', M.hex(M.ADD_W)]] },
  imem: { text: "Các lệnh là những từ trong bộ nhớ, cách nhau 4 byte.", facts: s => { const k = M.fetchAt(at(s, 'fetch')).k; return [['address', M.FETCH[k][0]], ['word', M.hex(M.FETCH_W[k])]]; } },
  pc: { text: "PC giữ địa chỉ của lệnh đang được nạp; thường nó tăng thêm 4.", facts: s => [['PC', M.FETCH[M.fetchAt(at(s, 'fetch')).k][0]]] },
  cpu: { text: "Nạp, giải mã, thực thi, cập nhật PC: mãi mãi.", facts: s => [['executing', M.FETCH[M.fetchAt(at(s, 'fetch')).k][1]]] },
  rf32: { text: "32 thanh ghi; x0 luôn bằng 0. Tên theo quy ước gọi hàm.", facts: s => { const r = M.ROLE[M.regsAt(at(s, 'regs')).k]; return [['group', r[0]], ['role', r[1]]]; } },
  arregs: { text: "Các thanh ghi mà lệnh đọc và ghi.", facts: s => { const k = M.arithAt(at(s, 'arith')).k, R = M.ARITH_RUN.trace[k].R; return [['x5', R[5]], ['x6', R[6]], ['x7', R[7]], ['x28', R[28]]]; } },
  aralu: { text: "ALU thực hiện phép toán.", facts: s => [['instruction', M.ARITH[M.arithAt(at(s, 'arith')).k].line]] },
  dmem: { text: "Các từ của mảng, cách nhau 4 byte (giá trị giả định).", facts: () => M.ARR.map((v, i) => [`A[${i}] tại ${h4(M.BASE + 4 * i)}`, v]) },
  base: { text: "Lệnh nạp hoặc lệnh lưu cộng một độ lệch hằng số vào thanh ghi cơ sở.", facts: () => [["cơ sở x10", h4(M.BASE)], ["độ lệch nạp", M.LW.imm], ["độ lệch lưu", M.SW.imm]] },
  addr: { text: "Địa chỉ hiệu dụng: base + độ lệch.", facts: () => [['load', `${h4(M.BASE)} + ${M.LW.imm} = ${h4(M.LW_ADDR)}`], ['store', `${h4(M.BASE)} + ${M.SW.imm} = ${h4(M.BASE + M.SW.imm)}`]] },
  endian: { text: "Little-endian: byte có trọng số thấp nhất đứng đầu.", facts: () => M.BYTES_LE.map((b, i) => [h4(M.ENDIAN.at + i), b.toString(16).toUpperCase().padStart(2, '0')]) },
  loopregs: { text: "Các thanh ghi của vòng lặp sau mỗi lệnh.", facts: s => { const R = M.loopAt(at(s, 'loop')).step.R; return [["i (t0)", R[5]], ["tổng (t1)", R[6]]]; } },
  array4: { text: "Mảng đang được cộng (giá trị giả định).", facts: () => [['values', M.ARR.join(', ')], ['sum', M.LOOP_SUM]] },
  rtype: { text: "Kiểu R: funct7, rs2, rs1, funct3, rd, opcode.", facts: () => M.fieldsR(M.ADD_W).map(([n, w, v]) => [n, M.bits(v, w)]) },
  itype: { text: "Kiểu I: một hằng bù hai 12 bit thay cho funct7 và rs2.", facts: () => M.fieldsI(M.ADDI.w).map(([n, w, v]) => [n, M.bits(v, w)]) },
  stype: { text: "Kiểu S: hằng số được tách để rs1 và rs2 giữ nguyên chỗ.", facts: () => M.fieldsS(M.SW.w).map(([n, w, v]) => [n, M.bits(v, w)]) },
  stack: { text: "Ngăn xếp phát triển xuống; một khung chứa các thanh ghi đã lưu và biến cục bộ.", facts: s => { const c0 = M.callAt(at(s, 'call')); return [['sp', M.hex(c0.sp)], ["ra đã lưu", c0.saved ? 'yes' : 'no']]; } },
  sp: { text: `sp dịch xuống ${M.FRAME} byte để tạo khung và dịch lên lại để giải phóng.`, facts: s => [['sp', M.hex(M.callAt(at(s, 'call')).sp)]] },
  callregs: { text: "ra giữ địa chỉ trả về; a0 là đối số, rồi là kết quả.", facts: s => [['ra', M.hex(M.RA)], ['a0', M.callAt(at(s, 'call')).a0]] },
  rvbytes: { text: "RISC-V: mọi lệnh dài 4 byte, căn thẳng hàng.", facts: () => [['length', `${M.RV_LEN} bytes`]] },
  x86bytes: { text: `x86: các lệnh dài từ 1 đến ${M.X86_MAX} byte.`, facts: () => M.X86.map(([a, h]) => [a, `${h.split(' ').length} B: ${h}`]) },
};
