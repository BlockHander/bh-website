// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const code = lines => `<pre class="code">${lines.map(l => l.replace(/&/g, '&amp;').replace(/</g, '&lt;')).join('\n')}</pre>`;
const per = 1000 / M.HZ_CHOICES[0], perMax = 1000 / M.HZ_CHOICES.at(-1);

export const PAGES = [
  {
    kicker: "Chương 1", title: "Hệ điều hành làm gì", sub: "một máy, nhiều chương trình, mỗi chương trình tin rằng chỉ có mình nó",
    body: `
      <p class="lede">Laptop của bạn có vài lõi xử lý, một bộ nhớ và một đĩa. Lúc này nó đang chạy hàng trăm chương trình. Mỗi chương trình được viết như thể nó có cả cỗ máy cho riêng mình.</p>
      <p><b>Hệ điều hành</b> làm cho điều đó đủ đúng. Trong hình (giả định), ba chương trình luân phiên dùng một CPU, mỗi lần một lát cắt, nhanh đến mức chương trình nào cũng có vẻ chạy suốt. Bộ nhớ được chia thành các khung: nhân giữ ${M.MEM.kernel}, mỗi chương trình có ${M.MEM.each} khung riêng, và ${M.FREE_FRAMES} còn trống. Chương trình đang chạy được tô đỏ, bộ nhớ của nó cũng vậy.</p>
      <p>Đó là việc đầu tiên trong ba việc của hệ điều hành, và cũng là ba phần của cuốn sách này:</p>
      <ul>
        <li><b>Ảo hóa.</b> Biến một CPU thành nhiều (tiến trình và lập lịch, chương 2 và 3) và một bộ nhớ thành nhiều bộ nhớ riêng (bộ nhớ ảo, chương 4).</li>
        <li><b>Đồng thời.</b> Cho nhiều việc xảy ra cùng lúc mà không làm hỏng dữ liệu dùng chung: luồng, khóa, bế tắc (chương 5).</li>
        <li><b>Lưu trữ bền vững.</b> Giữ dữ liệu an toàn trên các thiết bị tồn tại lâu hơn nguồn điện: đĩa, tệp, khôi phục sau sự cố (chương 6).</li>
      </ul>
      <p>Chương trình làm tất cả những việc này là <b>nhân</b> (kernel): phần của hệ điều hành chạy với toàn quyền điều khiển phần cứng. Chương này nói về cách nó giữ quyền điều khiển đó mà vẫn không cản đường.</p>
    `,
    cam: { target: [ST.share, 1.4, 0], az: -6, el: 30, dist: 38 }, lit: 'p_progs', look: {}, scene: 'sc_share',
    fig: "Ba chương trình, một máy",
  },
  {
    kicker: "1.1 · Bảo vệ", title: "Chế độ người dùng và chế độ nhân", sub: "một bit trong CPU quyết định mã được làm gì",
    body: `
      <p class="lede">Nếu chương trình nào cũng làm được mọi thứ, một chương trình lỗi có thể xóa đĩa, đọc bộ nhớ của chương trình khác hoặc đơn giản là không bao giờ trả CPU lại. Vì vậy chính phần cứng thi hành một ranh giới.</p>
      <p>CPU chạy ở một trong hai <b>chế độ</b>. Ở <b>chế độ nhân</b>, lệnh nào cũng được phép. Ở <b>chế độ người dùng</b>, các <b>lệnh đặc quyền</b> không được phép: chúng sẽ</p>
      <ul>${M.PRIV.map(p => `<li>${p};</li>`).join('')}</ul>
      <p>Bộ xử lý x86 có ${M.RINGS} mức đặc quyền, vòng 0 đến ${M.RINGS - 1}; Linux, Windows và macOS chỉ dùng hai, vòng ${M.KRING} cho nhân và vòng ${M.URING} cho chương trình.</p>
      <p>Một chương trình ở chế độ người dùng mà thử chạy lệnh đặc quyền thì không được chạy nó. CPU <b>trap</b> vào nhân, và nhân thường kết thúc chương trình (trên Linux, bằng một tín hiệu như <code>SIGSEGV</code> hoặc <code>SIGILL</code>). Đó là nửa đầu của hình.</p>
      <p>Nửa sau là con đường hợp lệ đi xuống: chương trình <b>yêu cầu</b> nhân bằng một <b>lời gọi hệ thống</b>. Nó chỉ vào nhân qua một điểm vào mà nhân đã chọn trước, nhân kiểm tra yêu cầu và làm việc ở chế độ nhân, rồi trở về chế độ người dùng. Chương trình có thể yêu cầu bất cứ điều gì; nó không tự làm được gì.</p>
    `,
    cam: { target: [ST.modes, 2.2, 0], az: -10, el: 18, dist: 43 }, lit: 'p_wall', look: {}, scene: 'sc_modes',
    fig: "Hai chế độ, một cổng",
  },
  {
    kicker: "1.2 · Lời gọi hệ thống", title: "Yêu cầu nhân", sub: "read(), từng bước",
    body: `
      <p class="lede">Mỗi lần một chương trình mở tệp, gửi gói tin, khởi động chương trình khác hoặc hỏi giờ, nó thực hiện một lời gọi hệ thống. Đây là một lời gọi, <code>read</code>, trên Linux với CPU x86-64.</p>
      ${code(M.CODE.filter(Boolean))}
      <ol>${M.STEPS.map(s => `<li>${s[0].toUpperCase() + s.slice(1)}.</li>`).join('')}</ol>
      <p>Chương trình không bao giờ nêu một địa chỉ trong nhân. Nó nêu một <b>số</b>, và <b>bảng trap</b> của nhân (được thiết lập lúc khởi động, trong bộ nhớ nhân) cho biết lời gọi số ${M.READ_NO} đi đâu. Một vài số của Linux x86-64:</p>
      ${tbl(["số hiệu lời gọi", 'call'] , M.SYSCALLS.map(([n, c]) => [n, `<code>${c}</code>`]))}
      <p>Trap lưu các thanh ghi của chương trình để lúc trở về khôi phục đúng nguyên trạng. Trình xử lý <b>kiểm tra mọi đối số</b> (<code>fd</code> có phải là tệp đang mở của tiến trình này không? <code>buf</code> có phải bộ nhớ của tiến trình không?), vì bên gọi có thể có lỗi hoặc có ý đồ xấu. Kết quả trả về trong một thanh ghi: ở đây là <code>n</code>, số byte đã đọc, ${M.WANT} nếu toàn bộ yêu cầu được đáp ứng.</p>
      <p>Các hàm thư viện như <code>printf</code> hay <code>fopen</code> không phải lời gọi hệ thống; chúng là mã thông thường thực hiện lời gọi hệ thống (<code>write</code>, <code>open</code>) khi cần nhân.</p>
    `,
    cam: { target: [ST.syscall - 1.4, 2.4, 0], az: -6, el: 16, dist: 46 }, lit: 'p_table', look: {}, scene: 'sc_syscall',
    fig: "Một lời gọi hệ thống",
  },
  {
    kicker: "1.3 · Ngắt", title: "Lấy lại CPU", sub: "bộ định thời và các thiết bị",
    body: `
      <p class="lede">Lời gọi hệ thống là chương trình tự chọn vào nhân. Nhưng một chương trình kẹt trong vòng lặp vô hạn thì không bao giờ chọn. Vậy làm sao nhân lấy lại được CPU?</p>
      <p>Bằng một <b>ngắt định thời</b> (timer interrupt). Lúc khởi động, nhân bật một bộ định thời phần cứng ngắt CPU với tần số cố định. Mỗi lần ngắt lưu lại thứ đang chạy và nhảy tới trình xử lý của nhân, bất kể chương trình đang làm gì. Linux được xây dựng với một trong ${M.HZ_CHOICES.join(', ').replace(/, (\d+)$/, ' or $1')} tick mỗi giây, nên cứ ${per} ms đến ${perMax} ms có một tick.</p>
      <p>Trong hình, bộ định thời chạy ${M.HZ} lần mỗi giây, cứ ${M.TICK_MS} ms một tick. Chương trình A có lát thời gian ${M.QUANTUM_TICKS} tick, ${M.QUANTUM_MS} ms. Ở mỗi tick, nhân chạy một chút, thấy A còn thời gian và trả CPU lại cho A. Ở tick kết thúc lát thời gian, nhân <b>chuyển</b> sang chương trình B. Đó là <b>giành quyền</b> (preemption): một chương trình mất CPU mà không tự nhường.</p>
      <p>Thiết bị cũng ngắt. Một đĩa đọc xong, một card mạng nhận được gói tin, một phím được nhấn: mỗi việc phát ra một ngắt, và trình xử lý của nhân đánh thức chương trình đang chờ.</p>
      ${tbl(["đường vào", "do", 'example'], [["lời gọi hệ thống", "chương trình, có chủ ý", "<code>read</code>, <code>fork</code>"], ["ngoại lệ (lỗi)", "chương trình, ngoài ý muốn", "chia cho không, địa chỉ sai"], ['interrupt', "phần cứng, bất cứ lúc nào", "bộ định thời, đĩa, bàn phím"]])}
      <p>Ba cách này là những đường duy nhất vào nhân. Giữa chúng, nhân luôn lấy lại được quyền điều khiển.</p>
    `,
    cam: { target: [ST.timer, 1.8, 0], az: -2, el: 10, dist: 54 }, lit: 'p_ticks', look: {}, scene: 'sc_timer',
    fig: "Timer tick",
  },
  {
    kicker: "1.4 · Khởi động", title: "Từ lúc bật nguồn đến shell", sub: "mỗi giai đoạn nạp giai đoạn kế tiếp",
    body: `
      <p class="lede">Khi bật nguồn, bộ nhớ trống và chưa có nhân. Phải có thứ gì đó nạp nó vào.</p>
      ${tbl(['stage', "tác dụng"], M.BOOT)}
      <p><b>Firmware</b> nằm trong một con chip trên bo mạch chủ, nên nó có sẵn khi bật nguồn. Trên PC hiện đại đó là <b>UEFI</b> (PC cũ dùng BIOS). Nó kiểm tra phần cứng và tìm một <b>trình nạp khởi động</b> (boot loader) trên đĩa (GRUB trên nhiều hệ Linux), trình này nạp <b>nhân</b> vào bộ nhớ rồi nhảy tới đó.</p>
      <p>Nhân bắt đầu ở chế độ nhân và chuẩn bị mọi thứ mà các trang sau dựa vào:</p>
      <ul>${M.KERNEL_DOES.map(k => `<li>${k};</li>`).join('')}</ul>
      <p>Tiến trình đầu tiên, <b>init</b>, có mã tiến trình (process ID) là 1 (trên hầu hết hệ Linux ngày nay là <code>systemd</code>). Đó là đoạn mã đầu tiên chạy ở chế độ người dùng, và mọi tiến trình khác đều là hậu duệ của nó.</p>
      <p>Thứ tự rất quan trọng. Bảng trap và bộ định thời được cài <b>trước</b> khi bất kỳ chương trình nào chạy, nên khi mã người dùng xuất hiện thì nhân đã nắm mọi đường quay lại.</p>
    `,
    cam: { target: [ST.boot, 1.6, 0], az: -4, el: 20, dist: 62 }, lit: 'p_stages', look: {}, scene: 'sc_boot',
    fig: "Chuỗi khởi động",
  },
  {
    kicker: "1.5 · Thiết kế nhân", title: "Nhân nguyên khối và vi nhân", sub: "bao nhiêu thứ nên ở chế độ nhân",
    body: `
      <p class="lede">Mọi thứ chạy ở chế độ nhân đều có thể làm sập hoặc làm hại cả máy. Vậy nên đặt bao nhiêu thứ ở đó?</p>
      <p><b>Nhân nguyên khối</b> (monolithic kernel) đặt mọi dịch vụ trong không gian nhân: ${M.MONO.join(', ')}. Một yêu cầu vào nhân một lần và ra một lần; bên trong, các dịch vụ gọi nhau như những hàm thông thường. Nó nhanh, và Linux làm như vậy (nó có thể nạp trình điều khiển dưới dạng <b>module</b> khi đang chạy, nhưng chúng vẫn chạy ở chế độ nhân).</p>
      <p><b>Vi nhân</b> (microkernel) chỉ giữ mức tối thiểu ở chế độ nhân (${M.MICRO_K.join(', ')}) và chạy phần còn lại, như ${M.MICRO_U.join(', ')}, thành các tiến trình người dùng thông thường giao tiếp bằng cách truyền thông điệp. Một trình điều khiển bị sập chỉ là một tiến trình có thể khởi động lại. MINIX 3 và seL4 là vi nhân; nhân của seL4 có một chứng minh được máy kiểm tra rằng mã của nó khớp với đặc tả.</p>
      <p>Cái giá là các lần vượt ranh giới. Trong hình (một đường đi đơn giản hóa), một lần đọc tệp trong nhân nguyên khối vượt ranh giới người dùng–nhân ${M.CROSS_MONO} lần. Trong vi nhân, đó là ${M.MESSAGES} thông điệp (ứng dụng tới máy chủ tệp, máy chủ tệp tới trình điều khiển và ngược lại, máy chủ tệp tới ứng dụng), mỗi thông điệp vào rồi ra khỏi nhân: ${M.CROSS_MICRO} lần vượt.</p>
      <p>Hệ thống thật pha trộn cả hai. Nhân của macOS, XNU, kết hợp vi nhân Mach với mã BSD trong một không gian địa chỉ nhân; Windows cũng chạy phần lớn dịch vụ ở chế độ nhân. Dù thiết kế thế nào, phần còn lại của sách vẫn là ba việc đó: ảo hóa, phối hợp, lưu trữ bền vững.</p>
    `,
    cam: { target: [ST.designs, 1.8, 0], az: -4, el: 16, dist: 64 }, lit: 'p_micro', look: {}, scene: 'sc_designs',
    fig: "Hai thiết kế nhân",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  p_cpu: { text: "Một lõi CPU chạy một luồng lệnh mỗi lúc. Nhân chuyển nó giữa các chương trình đủ nhanh để tất cả có vẻ chạy cùng lúc.", facts: s => [['running', M.PROGS[M.shareAt(at(s, 'k_share')).run]]] },
  p_progs: { text: "Ba chương trình, mỗi chương trình được viết như thể nó sở hữu CPU và toàn bộ bộ nhớ. Hệ điều hành ảo hóa cả hai.", facts: s => [["đang chạy", M.PROGS[M.shareAt(at(s, 'k_share')).run]], ['waiting', M.PROGS.length - 1]] },
  p_memory: { text: "Bộ nhớ chia thành các khung: khung của nhân, rồi vùng riêng của từng chương trình. Chương trình không thể chạm vào khung của chương trình khác.", facts: () => [['frames', M.MEM.frames], ['kernel', M.MEM.kernel], ["mỗi chương trình", M.MEM.each], ['free', M.FREE_FRAMES]] },
  p_disk: { text: "Bộ lưu trữ bền vững: giữ dữ liệu khi tắt nguồn. Chương trình chỉ tới được nó qua hệ thống tệp của nhân.", facts: () => [['job', 'persistence']] },
  p_userspace: { text: "Chế độ người dùng: chỉ các lệnh thông thường. Chương trình chạy ở đây.", facts: () => [["vòng x86", M.URING]] },
  p_kernelspace: { text: "Chế độ nhân: mọi lệnh đều được phép, mọi thiết bị và toàn bộ bộ nhớ đều với tới được.", facts: () => [["vòng x86", M.KRING]] },
  p_gate: { text: "Lời gọi hệ thống chỉ vào nhân tại những điểm vào mà nhân đã chọn lúc khởi động.", facts: () => [["lệnh (x86-64)", 'syscall']] },
  p_wall: { text: "Một lệnh đặc quyền ở chế độ người dùng không được chạy: CPU trap vào nhân, và nhân thường kết thúc chương trình.", facts: () => M.PRIV.map((p, i) => [`${i + 1}`, p]) },
  p_prog: { text: "Một chương trình người dùng. Nó có thể yêu cầu bất cứ điều gì; nó không tự làm được gì đặc quyền.", facts: s => [['mode', M.modesAt(at(s, 'k_modes')).half ? "yêu cầu qua lời gọi hệ thống" : "thử làm trực tiếp"]] },
  p_code: { text: "Một lời gọi read(). Thư viện C đặt số hiệu lời gọi vào rax và các đối số vào rdi, rsi, rdx, rồi thực thi syscall.", facts: () => [["số hiệu lời gọi", M.READ_NO], ["số byte yêu cầu", M.WANT]] },
  p_table: { text: "Bảng trap, được điền lúc khởi động: mỗi số hiệu lời gọi trỏ tới một trình xử lý trong nhân.", facts: () => M.SYSCALLS.slice(0, 5).map(([n, c]) => [n, c]) },
  p_handler: { text: "Trình xử lý kiểm tra mọi đối số, làm việc ở chế độ nhân, và để kết quả trong rax cho lần trở về.", facts: s => [['step', M.STEPS[M.syscallAt(at(s, 'k_syscall')).step]]] },
  p_rdisk: { text: "Thiết bị. Chỉ mã nhân nói chuyện trực tiếp với nó.", facts: () => [["đến bằng", "trình xử lý read"]] },
  p_timeline: { text: "Thời gian của CPU: chương trình A, rồi chương trình B, với nhân chạy ngắn ở mỗi tick.", facts: s => [['now', `${M.timerAt(at(s, 'k_timer')).ms.toFixed(1)} ms`]] },
  p_ticks: { text: `Ngắt định thời, ${M.HZ} lần mỗi giây trong hình: cứ ${M.TICK_MS} ms một lần, bất kể chương trình đang làm gì.`, facts: () => [['rate', `${M.HZ} Hz`], ['period', `${M.TICK_MS} ms`], ["Các lựa chọn của Linux", M.HZ_CHOICES.join(', ')]] },
  p_runA: { text: `Chương trình A giữ CPU qua ${M.QUANTUM_TICKS} tick, rồi nhân giành quyền của nó để chạy B.`, facts: () => [["lát thời gian", `${M.QUANTUM_MS} ms`]] },
  p_kblips: { text: "Trình xử lý tick của nhân: tính thời gian đã dùng, và chuyển chương trình nếu hết lát.", facts: s => [['decision', M.timerAt(at(s, 'k_timer')).ms < M.QUANTUM_MS ? "tiếp tục chạy A" : "đã chuyển sang B"]] },
  p_stages: { text: "Firmware, trình nạp khởi động, nhân, init: mỗi giai đoạn được nạp bởi giai đoạn trước.", facts: s => [['stage', M.BOOT[M.bootAt(at(s, 'k_boot')).k][0]]] },
  p_kinit: { text: "Nhân cài các đường quay lại (bảng trap, bộ định thời) trước khi bất kỳ mã người dùng nào chạy.", facts: s => [['finished', `${M.bootAt(at(s, 'k_boot')).kern} of ${M.KERNEL_DOES.length}`]] },
  p_mono: { text: "Nguyên khối: mọi dịch vụ trong không gian nhân, gọi nhau trực tiếp. Nhanh; một lỗi ở đâu cũng có thể làm sập hệ thống.", facts: () => [["số lần vượt ranh giới cho một lần đọc", M.CROSS_MONO], ['example', "Linux"]] },
  p_micro: { text: "Vi nhân: các dịch vụ chạy như tiến trình người dùng và giao tiếp qua thông điệp của nhân. Được cô lập; nhiều lần vượt hơn.", facts: () => [['messages', M.MESSAGES], ["số lần vượt ranh giới cho một lần đọc", M.CROSS_MICRO], ['examples', "MINIX 3, seL4"]] },
  p_apps: { text: "Ứng dụng yêu cầu đọc một tệp, cùng một yêu cầu trong cả hai thiết kế.", facts: () => [['request', "đọc một tệp"]] },
};
