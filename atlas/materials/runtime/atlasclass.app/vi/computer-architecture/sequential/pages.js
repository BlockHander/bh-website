// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number, waveform and state comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const T = M.TM;

export const PAGES = [
  {
    kicker: "Chương 3", title: "Logic tuần tự", sub: "các mạch biết nhớ",
    body: `
      <p class="lede">Các mạch ở Chương 2 thì quên: đổi đầu vào là đầu ra cũ mất. Máy tính phải nhớ, từ địa chỉ của lệnh kế tiếp đến mọi biến. Bộ nhớ đến từ một mẹo: <b>hồi tiếp</b>.</p>
      <p>Nối hai bộ đảo thành một vòng. Nếu Q là 1, bộ đảo dưới làm Q̄ bằng 0, và bộ đảo trên biến số 0 đó trở lại thành 1. Vòng tự giữ mình: nó <b>lưỡng ổn</b>, có hai trạng thái ổn định, và ở yên trong trạng thái nào cũng được miễn là còn điện.</p>
      <p>Để lưu một bit mới, phải có thứ gì đó ép vòng sang trạng thái kia, cú đẩy màu đỏ trong hình. Sau đó nó giữ giá trị mới chắc chắn như thế.</p>
      <p>Các mạch có bộ nhớ là mạch <b>tuần tự</b>: đầu ra của chúng phụ thuộc vào những gì đã xảy ra trước đó, không chỉ đầu vào hiện tại. Chương này xây chốt và flip-flop từ vòng đó, rồi đến thanh ghi, bộ đếm và máy trạng thái, và kết thúc với tốc độ xung nhịp mà chúng cho phép cùng các mảng ô nhớ làm nên bộ nhớ.</p>`,
    cam: { target: [ST.loop, 0.6, 0], az: 0, el: 6, dist: 34 }, lit: 'ring', look: {}, scene: 'loop',
    fig: "Hai bộ đảo giữ một bit",
  },
  {
    kicker: '3.1', title: "Chốt SR", sub: "đặt, xoá và giữ",
    body: `
      <p class="lede">Thay các bộ đảo bằng cổng NOR và vòng có hai đầu vào có thể đẩy nó: S (đặt) và R (xoá).</p>
      <p>Cổng NOR cho ra 1 chỉ khi cả hai đầu vào đều là 0. Vì vậy 1 ở R ép Q về 0, và 1 ở S ép Q̄ về 0, làm Q bằng 1. Khi cả hai bằng 0, mỗi cổng NOR chỉ đảo đầu ra của cổng kia và chốt <b>giữ</b> nguyên.</p>
      ${tbl(['S', 'R', 'Q', 'meaning'], [['0', '0', "Q (không đổi)", 'hold'], ['1', '0', '1', 'set'], ['0', '1', '0', 'reset'], ['1', '1', "0 (và Q̄ 0)", "không được phép"]])}
      <p>Hình chạy giữ, đặt, giữ, xoá, giữ. Hãy để ý bước thứ ba: S đã trở về 0, vậy mà Q vẫn là 1. Đó là bộ nhớ.</p>
      <p>Người ta tránh S = R = 1: nó làm cả hai đầu ra bằng 0, nên Q và Q̄ không còn đối nhau, và khi cả hai đầu vào cùng về 0 thì chốt có thể rơi vào trạng thái nào cũng được. Chốt D ở trang sau được xây để trường hợp đó không bao giờ xảy ra.</p>`,
    cam: { target: [ST.sr, 0.4, 0], az: 0, el: 6, dist: 36 }, lit: 'srl', look: {}, scene: 'sr',
    fig: "Một chốt SR",
  },
  {
    kicker: '3.2', title: "Chốt D", sub: "trong suốt khi xung nhịp ở mức cao",
    body: `
      <p class="lede">Chốt SR hỏi “đặt hay xoá?”. Hầu hết mạch muốn hỏi điều đơn giản hơn: “lưu bit này ngay bây giờ.” <b>Chốt D</b> làm việc đó.</p>
      <p>Nó có một đầu vào dữ liệu D và một đầu vào xung nhịp CLK. Hai cổng đặt trước chốt SR tạo ra S = D và R = NOT D, nhưng chỉ khi CLK bằng 1. Vì vậy:</p>
      <ul><li>khi CLK bằng 1, chốt <b>trong suốt</b>: Q bám theo D;</li><li>khi CLK bằng 0, nó <b>đục</b>: Q giữ giá trị D có lúc CLK hạ xuống.</li></ul>
      <p>Các dải tô bóng trong hình là lúc CLK bằng 1. Bên trong chúng, Q màu đỏ chép D, kể cả cái xung ngắn ở pha cao thứ hai; bên ngoài chúng, Q phẳng.</p>
      <p>Tính trong suốt là vấn đề. Nếu đầu ra của chốt đi vào mạch logic rồi đến đầu vào của chính nó, một giá trị có thể chạy vòng quanh nhiều lần trong một pha cao. Người thiết kế muốn mỗi giá trị đi đúng một bước mỗi chu kỳ xung nhịp, và flip-flop làm được điều đó.</p>`,
    cam: { target: [ST.dlatch - 2.6, 0.4, 0], az: 0, el: 4, dist: 56 }, lit: 'latchwave', look: {}, scene: 'dlatch',
    fig: "Dạng sóng của một chốt D",
  },
  {
    kicker: '3.3', title: "Flip-flop D", sub: "một lần lấy mẫu mỗi sườn lên",
    body: `
      <p class="lede">Đặt hai chốt D nối tiếp với xung nhịp ngược nhau thì được một <b>flip-flop D</b>: nó chép D vào Q chỉ tại khoảnh khắc CLK tăng từ 0 lên 1.</p>
      <p>Chốt thứ nhất (chủ) trong suốt khi CLK bằng 0; chốt thứ hai (tớ) trong suốt khi CLK bằng 1. Chúng không bao giờ trong suốt cùng lúc, nên dữ liệu chỉ qua được vào lúc xung nhịp tăng, khi chốt chủ đóng và chốt tớ mở. Ở mọi lúc khác Q giữ nguyên.</p>
      <p>So sánh hai đường Q trong hình. Flip-flop chỉ đổi ở ${M.EDGES.length} sườn lên (các đường màu đỏ). Xung ngắn của D trong chu kỳ thứ hai, thứ mà chốt cho đi qua, không bao giờ tới Q của flip-flop, vì D bằng 0 ở cả hai sườn quanh nó.</p>
      <p>Đây là nền tảng của thiết kế <b>đồng bộ</b>, mà gần như mọi chip số đều dùng: mọi trạng thái nằm trong flip-flop chạy theo một xung nhịp, và giữa các sườn, logic tổ hợp tính trạng thái kế tiếp. Mọi thứ tiến đúng một bước mỗi chu kỳ. Tam giác nhỏ trên ký hiệu flip-flop đánh dấu đầu vào xung nhịp kích theo sườn của nó.</p>`,
    cam: { target: [ST.dff - 2.6, 0.2, 0], az: 0, el: 4, dist: 56 }, lit: 'ffwave', look: {}, scene: 'dff',
    fig: "Flip-flop D so với chốt",
  },
  {
    kicker: '3.4', title: "Thanh ghi và tệp thanh ghi", sub: "các flip-flop xếp thành hàng",
    body: `
      <p class="lede">Một <b>thanh ghi</b> là <i>n</i> flip-flop dùng chung một xung nhịp, lưu một giá trị <i>n</i> bit. Thanh ghi 32 bit là 32 flip-flop.</p>
      <p>Bộ xử lý giữ các giá trị đang làm việc trong một <b>tệp thanh ghi</b>: một tập thanh ghi có các cổng để đọc và ghi chúng. RISC-V có 32 thanh ghi 32 bit (ở dạng 32 bit của nó), tên từ ${c('x0')} đến ${c('x31')}. Hình cho thấy ${M.NREG} thanh ghi với nội dung tự đặt.</p>
      <ul><li><b>Cổng đọc</b> là tổ hợp: đưa một số thanh ghi vào và giá trị của nó ra, qua một bộ chọn kênh. Hai cổng đọc cho phép một lệnh như ${c('add')} đọc cả hai toán hạng cùng lúc. Ở đây chúng đọc ${c(`x${M.READ[0]}`)} và ${c(`x${M.READ[1]}`)}.</li>
      <li><b>Cổng ghi</b> chỉ đổi một thanh ghi ở sườn xung nhịp. Một bộ giải mã biến số thanh ghi thành tín hiệu cho phép one-hot, nên chỉ thanh ghi đó nạp dữ liệu ghi. Ở đây ${M.WRITE.value} đi vào ${c(`x${M.WRITE.reg}`)}.</li></ul>
      <p>Vì việc ghi xảy ra ở sườn còn việc đọc xảy ra bất cứ lúc nào, một lệnh có thể đọc một thanh ghi và ghi chính nó trong một chu kỳ, và nó đọc giá trị cũ. Trong RISC-V, ${c('x0')} được nối cứng với 0: việc ghi vào nó bị bỏ đi.</p>`,
    cam: { target: [ST.regfile + 1.0, 0.2, 0], az: 0, el: 6, dist: 52 }, lit: 'wport', look: {}, scene: 'regfile',
    fig: "Một tệp thanh ghi",
  },
  {
    kicker: '3.5', title: "Bộ đếm", sub: "một thanh ghi và một bộ cộng trong một vòng",
    body: `
      <p class="lede">Mạch tuần tự hữu ích đơn giản nhất là bộ đếm: một thanh ghi có đầu ra đi qua một bộ cộng thêm 1, rồi quay lại đầu vào của thanh ghi.</p>
      <p>Giữa các sườn xung nhịp, bộ cộng tính count + 1. Ở mỗi sườn lên, thanh ghi nạp giá trị đó. Vì vậy thanh ghi bước 0, 1, 2, … , ${M.CMAX - 1}, rồi quay về 0, vì ${M.CB} bit chứa được ${M.CMAX} giá trị (tràn số ở Chương 1, giờ trở nên hữu ích).</p>
      <p>Mọi bộ xử lý đều có một bộ như thế ở trung tâm: <b>bộ đếm chương trình</b> (PC), giữ địa chỉ của lệnh kế tiếp và thường cộng 4 (một lệnh 32 bit) mỗi chu kỳ. Chương 5 thêm bộ chọn kênh cho phép một lệnh rẽ nhánh nạp giá trị khác.</p>
      <p>Bộ xử lý cũng đếm chu kỳ để đo thời gian cho mã. RISC-V có một bộ đếm chu kỳ 64 bit; ở ${M.GHZ} GHz, một bộ đếm 32 bit sẽ quay vòng sau ${M.WRAP32.toFixed(2)} giây, còn bộ đếm 64 bit kéo dài khoảng ${Math.round(M.WRAP64)} năm.</p>`,
    cam: { target: [ST.counter, 0, 0], az: 0, el: 6, dist: 36 }, lit: 'creg', look: {}, scene: 'counter',
    fig: "Một bộ đếm 3 bit",
  },
  {
    kicker: '3.6', title: "Máy trạng thái hữu hạn", sub: "trạng thái, đầu vào, trạng thái kế tiếp",
    body: `
      <p class="lede">Mọi mạch tuần tự đều là một <b>máy trạng thái hữu hạn</b> (FSM): một thanh ghi giữ trạng thái hiện tại, logic tính trạng thái kế tiếp từ trạng thái và các đầu vào, và logic tính các đầu ra.</p>
      <p>Hình là một ví dụ kinh điển: bộ điều khiển đèn giao thông cho hai con đường giao nhau, A và B, với các cảm biến TA và TB báo có xe. Nó có ${M.STATES.length} trạng thái, nên cần ${M.NBITS} flip-flop:</p>
      ${tbl(['state', "đèn A", "đèn B", "trạng thái kế tiếp"], [['S0', 'green', 'red', "S0 khi TA, ngược lại S1"], ['S1', 'yellow', 'red', 'S2'], ['S2', 'red', 'green', "S2 khi TB, ngược lại S3"], ['S3', 'red', 'yellow', 'S0']])}
      <p>Ở mỗi nhịp xung nhịp, máy đọc các cảm biến và đi theo một mũi tên. Các đầu ra, tức hai đèn, chỉ phụ thuộc vào trạng thái: đó là máy <b>Moore</b>. Ở máy <b>Mealy</b>, các đầu ra còn có thể phụ thuộc trực tiếp vào đầu vào, điều này có thể tiết kiệm trạng thái nhưng cho phép đầu ra đổi giữa các sườn xung nhịp.</p>
      <p>Thiết kế một máy như vậy là việc máy móc: vẽ sơ đồ, đánh số các trạng thái bằng nhị phân, viết bảng chân trị cho trạng thái kế tiếp và đầu ra, rồi xây chúng như ở Chương 2. Khối điều khiển của bộ xử lý là một máy trạng thái đúng loại này, chỉ là lớn hơn.</p>`,
    cam: { target: [ST.fsm + 0.2, 0.4, 0], az: 0, el: 6, dist: 40 }, lit: 'states', look: {}, scene: 'fsm',
    fig: "Một bộ điều khiển đèn giao thông",
  },
  {
    kicker: '3.7', title: "Định thời và chu kỳ xung nhịp", sub: "xung nhịp có thể nhịp nhanh đến đâu",
    body: `
      <p class="lede">Ở một sườn xung nhịp, thanh ghi 1 phát ra một giá trị mới. Nó phải đi qua logic và đến thanh ghi 2 sớm hơn sườn kế tiếp một chút. Cuộc đua đó quyết định chu kỳ xung nhịp.</p>
      <p>Ba độ trễ, với giá trị giả định:</p>
      <ul><li><b>t<sub>pcq</sub></b>, từ xung nhịp đến Q: sau sườn bao lâu thì đầu ra của thanh ghi 1 đổi (${T.pcq} ps);</li><li><b>t<sub>pd</sub></b>: đường găng qua phần logic (${T.pd} ps);</li><li><b>t<sub>setup</sub></b>: đầu vào của thanh ghi 2 phải ổn định trước sườn bao lâu (${T.setup} ps).</li></ul>
      <p>Chu kỳ xung nhịp phải bao được cả ba:</p>
      <p><b>T<sub>c</sub> ≥ t<sub>pcq</sub> + t<sub>pd</sub> + t<sub>setup</sub></b> = ${T.pcq} + ${T.pd} + ${T.setup} = ${M.TC} ps</p>
      <p>nên xung nhịp có thể chạy tới 1 / ${M.TC} ps ≈ ${M.FMAX.toFixed(2)} GHz. Muốn nhanh hơn, hãy rút ngắn phần logic giữa các thanh ghi (Chương 6 chia nó thành các giai đoạn đường ống).</p>
      <p>Còn một quy tắc thứ hai. Đầu vào của thanh ghi 2 còn phải ổn định trong một <b>thời gian giữ</b> sau sườn (${T.hold} ps), nên đường nhanh nhất không được quá nhanh: t<sub>ccq</sub> + t<sub>cd</sub> ≥ t<sub>hold</sub>, trong đó t<sub>ccq</sub> và t<sub>cd</sub> là các độ trễ ngắn nhất. Ở đây ${T.ccq} + ${T.cd} = ${T.ccq + T.cd} ≥ ${T.hold} ps, nên thoả mãn. Vi phạm thời gian giữ không thể sửa bằng cách làm xung nhịp chậm đi, vì thế nó là lỗi đáng sợ hơn.</p>`,
    cam: { target: [ST.timing, 0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'budget', look: {}, scene: 'timing',
    fig: "Ngân sách thời gian của một chu kỳ",
  },
  {
    kicker: '3.8', title: "Mảng nhớ", sub: "SRAM và DRAM",
    body: `
      <p class="lede">Thanh ghi thì nhanh nhưng lớn. Để lưu hàng triệu hoặc hàng tỉ bit, chip dùng <b>mảng nhớ</b>: một lưới các ô rất nhỏ, mỗi ô một bit.</p>
      <p>Mỗi hàng của lưới là một từ. Địa chỉ đi vào một <b>bộ giải mã</b>, nó nâng một <b>đường từ</b> lên; mọi ô trong hàng đó nối với <b>đường bit</b> của cột mình; và một <b>bộ khuếch đại cảm nhận</b> ở đáy mỗi cột biến tín hiệu yếu thành một số 0 hoặc 1 sạch. Hình đọc ${M.ROWS} hàng của nó từng địa chỉ một.</p>
      ${tbl(['', 'SRAM', 'DRAM'], [["một ô là", `${M.SRAM_T} transistor: hai bộ đảo ghép chéo và hai transistor truy cập`, `${M.DRAM_T} transistor và một tụ điện`], ["giữ bit của nó", "miễn là còn điện", `dưới dạng điện tích rò đi: mọi hàng được ghi lại (làm tươi) trong vài mili giây, ${M.REFRESH_MS} ms trong chuẩn DDR4`], ['speed', 'fast', 'slower'], ["mật độ và giá mỗi bit", "mật độ thấp, đắt", "mật độ cao, rẻ"], ["dùng cho", "bộ nhớ đệm, tệp thanh ghi", "bộ nhớ chính"]])}
      <p>Một ô SRAM là vòng bộ đảo ở phần mở đầu cộng thêm hai công tắc. Một ô DRAM nhỏ hơn nhiều, vì vậy bộ nhớ chính là DRAM, và cũng vì vậy đọc nó chậm: điện tích trên tụ phải được cảm nhận rồi ghi trở lại. Cả hai đều mất nội dung khi tắt điện; bộ lưu trữ giữ được dữ liệu (flash, đĩa) là một công nghệ khác. Chương 7 sắp xếp các bộ nhớ này thành một phân cấp.</p>`,
    cam: { target: [ST.sram - 1.2, 0.4, 0], az: 0, el: 6, dist: 38 }, lit: 'array', look: {}, scene: 'sram',
    fig: "Một mảng nhớ 4 × 4",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  ring: { text: "Hai bộ đảo trong một vòng: đầu ra của bộ này giữ đầu vào của bộ kia. Lưỡng ổn.", facts: s => { const q = M.loopAt(at(s, 'loop')).q; return [['Q', q], ['Q̄', 1 - q]]; } },
  write0: { text: "Ghi nghĩa là thắng vòng trong chốc lát.", facts: () => [['after', "vòng giữ giá trị mới"]] },
  srl: { text: "Hai cổng NOR ghép chéo: S đặt Q lên 1, R xoá nó về 0, cả hai bằng 0 thì giữ.", facts: s => { const r = M.srAt(at(s, 'sr')); return [["S R", `${r.s} ${r.r}`], ["Q Q̄", `${r.q} ${r.qb}`], ['action', M.SR_SEQ[r.k][2]]]; } },
  latchsym: { text: "Một chốt D: Q bám theo D khi CLK bằng 1 và giữ khi CLK bằng 0.", facts: () => [["trong suốt khi", "CLK = 1"]] },
  latchwave: { text: "CLK, D và Q của chốt qua bốn chu kỳ xung nhịp.", facts: s => { const i = M.waveAt(at(s, 'dlatch'), 'dlatch').i; return [['CLK', M.CLK[i]], ['D', M.DIN[i]], ['Q', M.QL[i]]]; } },
  ffsym: { text: `Một flip-flop D: ${M.FF_LATCHES} chốt, chủ và tớ, ở các pha xung nhịp ngược nhau.`, facts: () => [["cập nhật tại", "chỉ sườn lên"]] },
  ffwave: { text: "Q của flip-flop chỉ đổi ở sườn lên; Q của chốt được hiện ở dưới để so sánh.", facts: s => { const i = M.waveAt(at(s, 'dff'), 'dff').i; return [['CLK', M.CLK[i]], ['D', M.DIN[i]], ["Q (flip-flop)", M.QF[i]], ["Q (chốt)", M.QL[i]]]; } },
  regs: { text: `Một tệp thanh ghi: ở đây có ${M.NREG} thanh ghi ${M.RW} bit (nội dung giả định).`, facts: () => M.REGS0.slice(0, 4).map((v, r) => [`x${r}`, v]) },
  wport: { text: "Cổng ghi: bộ giải mã cho phép một thanh ghi; nó nạp ở sườn xung nhịp.", facts: s => [['register', `x${M.WRITE.reg}`], ['value', M.regAt(at(s, 'regfile')).edge ? `${M.WRITE.value} (written)` : `${M.REGS0[M.WRITE.reg]} (trước sườn)`]] },
  rports: { text: "Hai cổng đọc: tổ hợp, nên giá trị ra ngay lập tức.", facts: () => M.READ.map((r, k) => [`RD${k + 1}`, `x${r} = ${M.REGS0[r]}`]) },
  creg: { text: `Một thanh ghi ${M.CB} bit: các flip-flop của nó giữ giá trị đếm.`, facts: s => [['count', M.counterAt(at(s, 'counter')).n]] },
  inc: { text: "Một bộ cộng tính count + 1 giữa các sườn.", facts: s => [['next', M.counterAt(at(s, 'counter')).next]] },
  cclk: { text: "Ở mỗi sườn lên, thanh ghi nạp count + 1.", facts: () => [["quay vòng sau", M.CMAX - 1]] },
  states: { text: "Sơ đồ trạng thái: bốn trạng thái, mỗi chuyển tiếp một mũi tên.", facts: s => { const f = M.fsmAt(at(s, 'fsm')); return [['state', M.STATES[f.s][0]], ["TA TB", `${f.ta} ${f.tb}`]]; } },
  lights: { text: "Các đầu ra chỉ phụ thuộc vào trạng thái (máy Moore).", facts: s => { const st = M.STATES[M.fsmAt(at(s, 'fsm')).s]; return [["đèn A", st[1]], ["đèn B", st[2]]]; } },
  path: { text: "Thanh ghi 1 phát ở một sườn; thanh ghi 2 bắt ở sườn kế tiếp.", facts: () => [['logic', `${T.pd} ps`]] },
  budget: { text: "Tc ≥ tpcq + tpd + tsetup (giá trị giả định).", facts: () => [["Tc", `${M.TC} ps`], ['fmax', `${M.FMAX.toFixed(2)} GHz`], ['hold', `${T.ccq} + ${T.cd} ≥ ${T.hold} ps`]] },
  array: { text: "Một lưới các ô bit; mỗi hàng là một từ.", facts: s => { const k = M.sramAt(at(s, 'sram')).k; return [['address', k], ['word', M.ARR[k].join('')]]; } },
  decoder: { text: "Bộ giải mã nâng đúng một đường từ.", facts: s => [["đường từ", M.sramAt(at(s, 'sram')).k]] },
  bitlines: { text: "Các đường bit đưa các bit của hàng được chọn tới các bộ khuếch đại cảm nhận.", facts: s => [['read', M.ARR[M.sramAt(at(s, 'sram')).k].join('')]] },
};
