// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const n = x => x.toLocaleString('en-US');
const MB = x => x / M.KB / M.KB;
const { vpn, off } = M.split(M.VA), pfn = M.PTABLE[M.split(M.VA).vpn];
const levelsBits = Array(M.X64.levels).fill(M.X64.bits).join(' + ');

export const PAGES = [
  {
    kicker: "Chương 4", title: "Bộ nhớ ảo", sub: "mỗi tiến trình có địa chỉ riêng",
    body: `
      <p class="lede">Hai chương trình cùng lưu một thứ tại địa chỉ 1000. Chúng không đụng nhau, vì không địa chỉ nào là thật: mỗi địa chỉ được dịch tới một nơi khác nhau trong bộ nhớ vật lý, ở mọi lần truy cập.</p>
      <p>Địa chỉ mà chương trình dùng là <b>địa chỉ ảo</b>. <b>Bộ quản lý bộ nhớ</b> (MMU) của phần cứng biến nó thành <b>địa chỉ vật lý</b> khi mỗi lệnh chạy. Nhân thiết lập phép dịch; phần cứng thực hiện nó, vì làm bằng phần mềm ở mọi lần truy cập thì quá chậm.</p>
      <p>Phép dịch đơn giản nhất là <b>base và bounds</b> (thanh ghi nền và giới hạn): hai thanh ghi cho mỗi tiến trình. Trong hình (giả định), một tiến trình ${M.BOUNDS / M.KB} KB nằm tại ${M.BASE / M.KB} KB trong bộ nhớ ${M.PHYS_KB} KB:</p>
      ${tbl(["địa chỉ ảo", 'check', "địa chỉ vật lý"], [[n(M.GOOD_VA), `${n(M.GOOD_VA)} &lt; ${n(M.BOUNDS)}`, `${n(M.GOOD_VA)} + ${n(M.BASE)} = ${n(M.GOOD.pa)}`], [n(M.BAD_VA), `${n(M.BAD_VA)} ≥ ${n(M.BOUNDS)}`, "không có: một lỗi, nhân được gọi"]])}
      <p>Điều đó cho ba mục đích của bộ nhớ ảo: <b>cô lập</b> (một tiến trình không thể gọi tên bộ nhớ của tiến trình khác), <b>trong suốt</b> (chương trình không cần biết nó thật sự ở đâu) và <b>hiệu quả</b> (phần cứng làm việc).</p>
      <p>Nhưng base và bounds đặt cả không gian địa chỉ vào một mảnh liền, kể cả phần trống giữa heap và stack. Phần còn lại của chương thay nó bằng các trang.</p>
    `,
    cam: { target: [ST.bounds - 0.4, 3.0, 0], az: -6, el: 12, dist: 36 }, lit: 'p_mmu', look: {}, scene: 'sc_bounds',
    fig: "Base và bounds",
  },
  {
    kicker: "4.1 · Phân trang", title: "Phân trang", sub: "các trang kích thước cố định, một bảng để tìm chúng",
    body: `
      <p class="lede">Cắt không gian địa chỉ ảo thành các <b>trang</b> kích thước cố định, và bộ nhớ vật lý thành các <b>khung trang</b> (frame) cùng kích thước. Trang nào cũng có thể vào khung nào.</p>
      <p>Khi đó một địa chỉ ảo có hai phần. Các bit cao là <b>số trang ảo</b> (VPN); các bit thấp là <b>độ dời</b> (offset) trong trang. Chỉ VPN được dịch, qua <b>bảng trang</b> của tiến trình, thành <b>số khung vật lý</b> (PFN); độ dời được giữ nguyên.</p>
      <p>Máy đồ chơi trong hình: không gian địa chỉ ${2 ** M.VA_BITS} byte (địa chỉ ${M.VA_BITS} bit) và các trang ${M.PAGE_B} byte, nên có ${M.OFF_BITS} bit độ dời và ${M.VPN_BITS} bit VPN.</p>
      ${tbl(['step', 'value'], [["địa chỉ ảo", `${M.VA} = <code>${M.bits(M.VA, M.VA_BITS)}</code>`], ["VPN (cao " + M.VPN_BITS + ' bits)', `<code>${M.bits(vpn, M.VPN_BITS)}</code> = ${vpn}`], ["độ dời (thấp " + M.OFF_BITS + ' bits)', `<code>${M.bits(off, M.OFF_BITS)}</code> = ${off}`], ["bảng trang: VPN " + vpn, `PFN ${pfn}`], ["địa chỉ vật lý", `${pfn} × ${M.PAGE_B} + ${off} = ${M.pa(M.VA)}`]])}
      <p>Mỗi mục trong bảng trang còn mang các bit mà phần cứng kiểm tra: <b>valid</b> (trang này có thuộc không gian địa chỉ không?), <b>present</b> (nó có đang trong bộ nhớ không?), <b>bảo vệ</b> (có được ghi không? thực thi không?), cùng các bit <b>referenced</b> và <b>dirty</b> mà phần cứng đặt khi trang được dùng hoặc được ghi.</p>
      <p>Phân trang chấm dứt phân mảnh ngoài: bộ nhớ trống là một danh sách các khung bằng nhau, khung trống nào cũng dùng được.</p>
    `,
    cam: { target: [ST.paging - 1.4, 2.8, 0], az: -4, el: 10, dist: 40 }, lit: 'p_ptable', look: {}, scene: 'sc_paging',
    fig: "Dịch bằng bảng trang",
  },
  {
    kicker: "4.2 · Bảng trang", title: "Bảng trang lớn cỡ nào?", sub: "quá lớn, cho đến khi nó thành một cây",
    body: `
      <p class="lede">Không gian địa chỉ thật không chỉ có 64 byte. Trên máy 32 bit với trang ${M.PAGE4K / M.KB} KB, độ dời chiếm ${M.OFF32} bit, còn lại ${M.VPN32} bit VPN.</p>
      <p>Một bảng trang <b>tuyến tính</b> cần một mục cho mọi trang ảo có thể có: 2<sup>${M.VPN32}</sup> = ${n(M.ENTRIES)} mục. Với ${M.PTE} byte mỗi mục, đó là ${MB(M.LINEAR)} MB, cho mỗi tiến trình. Với ${M.PROCS} tiến trình, ${MB(M.LINEAR) * M.PROCS} MB bộ nhớ sẽ chỉ chứa bảng trang, và gần như mọi mục của chúng đều ghi “không hợp lệ”: một tiến trình điển hình dùng một ít mã, một heap và một stack, với một khoảng trống lớn ở giữa.</p>
      <p>Một <b>bảng trang nhiều cấp</b> bỏ qua các phần trống. Tách VPN ${M.VPN32} bit thành ${M.DIR_BITS} bit để đánh chỉ mục một <b>thư mục trang</b> (page directory) và ${M.VPN32 - M.DIR_BITS} bit để đánh chỉ mục một bảng trang. Mỗi bảng trang khi đó phủ ${MB(M.REGION)} MB không gian địa chỉ, và chỉ được tạo nếu vùng đó có gì được dùng.</p>
      <p>Trong hình, một tiến trình nhỏ dùng ${M.USED_REGIONS} vùng (mã, heap, stack): một trang thư mục cộng ${M.USED_REGIONS} trang bảng, ${M.TWO_LEVEL / M.KB} KB thay vì ${MB(M.LINEAR)} MB.</p>
      <p>Cái giá là thời gian: một phép dịch giờ đọc thư mục, rồi đọc bảng. x86 64 bit đi xa hơn, với địa chỉ ảo ${M.X64.va} bit tách thành ${levelsBits} + ${M.X64.off}: ${M.X64.levels} cấp bảng, mỗi bảng 2<sup>${M.X64.bits}</sup> = ${2 ** M.X64.bits} mục, nên một phép dịch đầy đủ có thể mất ${M.X64.levels} lần đọc bộ nhớ. Trang tiếp theo nói cách tránh điều đó hầu như mọi lúc.</p>
    `,
    cam: { target: [ST.size, 3.0, 0], az: -8, el: 12, dist: 34 }, lit: 'p_linear', look: {}, scene: 'sc_size',
    fig: "Một bảng tuyến tính và một cây",
  },
  {
    kicker: "4.3 · TLB", title: "TLB", sub: "nhớ các phép dịch gần đây",
    body: `
      <p class="lede">Nếu mỗi lần truy cập trước hết phải đọc bảng trang trong bộ nhớ, mỗi lệnh load và store sẽ tốn ít nhất hai lần truy cập bộ nhớ. <b>Translation lookaside buffer</b> (TLB, bộ đệm tra cứu dịch địa chỉ) tránh được điều đó.</p>
      <p>TLB là một bộ nhớ đệm nhỏ, nhanh trong MMU, giữ các phép dịch VPN → PFN gần đây. Mỗi lần truy cập, phần cứng tra ở đó trước. Một lần <b>trúng</b> (hit) không cần đọc bảng trang. Một lần <b>trượt</b> (miss) đi qua bảng trang (bằng phần cứng trên x86 và Arm), rồi thêm phép dịch vào TLB.</p>
      <p>Hình duyệt một mảng ${M.ARR.n} số int bốn byte bắt đầu tại địa chỉ ${M.ARR.at}, trên các trang ${M.PAGE_B} byte của máy đồ chơi. Mảng trải qua các trang ${M.PAGES_TOUCHED.join(', ')}:</p>
      ${tbl(['element', ...M.WALK.map(w => w.i)], [['address', ...M.WALK.map(w => w.va)], ['VPN', ...M.WALK.map(w => w.vpn)], ['TLB', ...M.WALK.map(w => (w.hit ? 'hit' : "<b>trượt</b>"))]])}
      <p>${M.HITS} lần trúng trên ${M.ARR.n}, tỉ lệ trúng ${M.HIT_RATE * 100}%: chỉ lần chạm đầu tiên vào mỗi trang là trượt. Đó là <b>tính cục bộ không gian</b>. Duyệt lại mảng ngay sau đó thì mọi truy cập đều trúng: <b>tính cục bộ thời gian</b>. Trang thật chứa 4,096 byte, nên tỉ lệ trúng của vòng lặp kiểu này cao hơn nhiều.</p>
      <p>Chi phí trung bình với bảng trang một cấp, nếu bộ nhớ mất ${M.MEM_NS} ns và ${M.TLB_HIT * 100}% lần truy cập trúng: ${M.TLB_HIT} × ${M.MEM_NS} + ${(1 - M.TLB_HIT).toFixed(2)} × ${2 * M.MEM_NS} = ${M.EAT} ns, gần với ${M.MEM_NS} ns khi không có dịch địa chỉ nào.</p>
      <p>Khi chuyển ngữ cảnh, các phép dịch trong TLB thuộc về tiến trình cũ. Hoặc chúng bị xả, hoặc mỗi mục được gắn thẻ định danh không gian địa chỉ để cả hai cùng ở lại.</p>
    `,
    cam: { target: [ST.tlb - 1.2, 2.2, 0], az: -4, el: 14, dist: 40 }, lit: 'p_tlb', look: {}, scene: 'sc_tlb',
    fig: "Duyệt một mảng qua TLB",
  },
  {
    kicker: "4.4 · Lỗi trang", title: "Lỗi trang", sub: "bộ nhớ được đĩa hậu thuẫn",
    body: `
      <p class="lede">Một trang không nhất thiết phải ở trong bộ nhớ mới thuộc không gian địa chỉ. Mục bảng trang của nó có thể ghi “không có mặt”, và trang có thể chờ trên đĩa.</p>
      <p>Khi chương trình chạm vào một trang như vậy:</p>
      <ol>${M.FAULT_STEPS.map(s => `<li>${s[0].toUpperCase() + s.slice(1)}.</li>`).join('')}</ol>
      <p>Chương trình không hề nhận ra, trừ về thời gian. Nếu bộ nhớ đầy, bước 3 trước hết phải <b>loại bỏ</b> (evict) một trang để lấy chỗ (ghi nó ra đĩa trước nếu nó dirty); loại bỏ trang nào là câu hỏi của trang kế tiếp.</p>
      <p>Đây là cách một chương trình bắt đầu chạy trước khi nó được nạp hết (<b>phân trang theo yêu cầu</b>, demand paging: trang vào ở lần chạm đầu tiên) và cách máy chạy các chương trình có tổng kích thước vượt quá bộ nhớ.</p>
      <p>Cái giá rất lớn. Lấy một lần truy cập bộ nhớ ${M.MEM_NS} ns và một lần đọc đĩa ${M.DISK_NS / 1e6} ms (đĩa cứng; số tròn giả định). Nếu một tỉ lệ <i>p</i> số lần truy cập gây lỗi, chi phí truy cập trung bình là (1 − <i>p</i>) × ${M.MEM_NS} + <i>p</i> × ${n(M.DISK_NS)} ns. Để không vượt quá 10% của ${M.MEM_NS} ns, <i>p</i> phải nhỏ hơn khoảng ${M.P10.toExponential(1).replace('e-', ' × 10^−').replace(/\^−(\d+)/, (_, d) => `<sup>−${d}</sup>`)}: một lỗi trên một triệu lần truy cập. Một máy gây lỗi nhiều hơn thế nhiều là đang <b>thrashing</b>: bận chuyển trang, làm được rất ít việc.</p>
    `,
    cam: { target: [ST.fault + 0.2, 2.0, 0], az: -4, el: 16, dist: 42 }, lit: 'p_present', look: {}, scene: 'sc_fault',
    fig: "Một lỗi trang",
  },
  {
    kicker: "4.5 · Thay trang", title: "Loại bỏ trang nào", sub: "FIFO, LRU và phương án tối ưu",
    body: `
      <p class="lede">Bộ nhớ đầy và một trang phải vào. Nếu loại bỏ một trang sắp được cần lại, nó tốn thêm một lỗi.</p>
      <p>Ba chính sách trên cùng ${M.REFS.length} tham chiếu với ${M.NF} khung (hình cho thấy hai chính sách đầu; ô đỏ là một lần trượt):</p>
      <p><code>${M.REFS.join(' ')}</code></p>
      ${tbl(['policy', 'evicts', 'misses', 'hits'], [['FIFO', "trang được nạp lâu nhất", M.RES.fifo.misses, M.REFS.length - M.RES.fifo.misses], ['LRU', "trang được dùng cách đây lâu nhất", M.RES.lru.misses, M.REFS.length - M.RES.lru.misses], ["tối ưu (OPT)", "trang được cần xa nhất trong tương lai", M.RES.opt.misses, M.REFS.length - M.RES.opt.misses]])}
      <p>${M.NF} lần trượt đầu xảy ra dưới mọi chính sách: bộ nhớ bắt đầu trống (trượt <b>khởi động nguội</b>, cold-start).</p>
      <p><b>OPT</b> (Bélády, 1966) là tốt nhất có thể, nhưng nó cần biết tương lai, nên là thước đo chứ không phải chính sách. <b>LRU</b> dùng quá khứ để đoán tương lai, và với chương trình có tính cục bộ thì phỏng đoán đó tốt: ở đây nó bằng OPT. <b>FIFO</b> bỏ qua việc sử dụng; nó loại trang 0 ở tham chiếu thứ sáu, ngay trước khi trang 0 lại được cần.</p>
      <p>FIFO còn một nhược điểm lạ hơn, <b>nghịch lý Bélády</b>: nhiều bộ nhớ hơn có thể nghĩa là nhiều lỗi hơn. Với <code>${M.BELADY.join(' ')}</code>, FIFO trượt ${M.B3} lần với 3 khung và ${M.B4} lần với 4. LRU không bao giờ như vậy: với nhiều khung hơn, bộ nhớ của nó luôn giữ mọi thứ nó đã giữ với ít khung hơn.</p>
      <p>LRU chính xác nghĩa là cập nhật dấu thời gian ở mỗi lần truy cập, nên nhân thật xấp xỉ nó bằng bit referenced của phần cứng, ví dụ <b>thuật toán đồng hồ</b> (clock): quét các khung theo vòng tròn, xóa các bit đang bật, và loại trang đầu tiên có bit đã xóa sẵn.</p>
    `,
    cam: { target: [ST.replace - 1.4, 3.0, 0], az: -3, el: 8, dist: 44 }, lit: 'p_fifo', look: {}, scene: 'sc_replace',
    fig: "FIFO so với LRU",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  p_vspace: { text: "Góc nhìn của tiến trình: các địa chỉ từ 0 đến kích thước của nó. Nó không bao giờ thấy mình thật sự ở đâu.", facts: () => [['size', `${M.BOUNDS / M.KB} KB`]] },
  p_phys: { text: "Bộ nhớ vật lý, với tiến trình đặt tại địa chỉ base.", facts: () => [['size', `${M.PHYS_KB} KB`], ["tiến trình tại", `${M.BASE / M.KB} KB`]] },
  p_mmu: { text: "Các thanh ghi base và bounds: phần cứng kiểm tra va < bounds, rồi cộng base. Chỉ nhân mới đổi được chúng.", facts: () => [['base', n(M.BASE)], ['bounds', n(M.BOUNDS)]] },
  p_vabits: { text: "Một địa chỉ ảo: các bit cao chỉ trang, các bit thấp chỉ byte trong trang.", facts: () => [['address', `${M.VA} = ${M.bits(M.VA, M.VA_BITS)}`], ['VPN', vpn], ['offset', off]] },
  p_ptable: { text: "Bảng trang: mục VPN giữ khung vật lý của trang đó, cùng các bit valid, present và bảo vệ.", facts: () => M.PTABLE.map((p, i) => [`VPN ${i}`, `PFN ${p}`]) },
  p_frames: { text: "Các khung vật lý, cùng kích thước với trang. Trang nào cũng có thể vào khung trống nào.", facts: () => [['frames', M.FRAMES], ["kích thước khung", `${M.PAGE_B} B`]] },
  p_linear: { text: "Một bảng tuyến tính: một mục cho mọi trang có thể có, dùng hay không.", facts: () => [['entries', n(M.ENTRIES)], ['size', `${MB(M.LINEAR)} MB cho mỗi tiến trình`]] },
  p_twolevel: { text: "Hai cấp: một thư mục, và bảng trang chỉ cho các vùng đang dùng.", facts: () => [['directory', `${M.PAGE4K / M.KB} KB`], ['tables', `${M.USED_REGIONS} × ${M.PAGE4K / M.KB} KB`], ['total', `${M.TWO_LEVEL / M.KB} KB`]] },
  p_array: { text: "Một mảng được duyệt theo thứ tự: các phần tử kề nhau chung một trang, nên chỉ lần chạm đầu vào mỗi trang là trượt.", facts: s => { const t = M.tlbAt(at(s, 'k_tlb')); const d = M.WALK.slice(0, t.done); return [['accesses', d.length], ['hits', d.filter(w => w.hit).length]]; } },
  p_pages: { text: "Các trang mà mảng trải qua.", facts: () => [['VPNs', M.PAGES_TOUCHED.join(', ')]] },
  p_tlb: { text: "TLB lưu các phép dịch gần đây. Một lần trúng bỏ qua hoàn toàn bảng trang.", facts: () => [["tỉ lệ trúng ở đây", `${M.HIT_RATE * 100}%`], ["truy cập trung bình", `${M.EAT} ns với ${M.TLB_HIT * 100}% trúng`]] },
  p_fmem: { text: "Bộ nhớ vật lý. Một khung trống nhận trang bị lỗi.", facts: s => [['step', M.faultAt(at(s, 'k_fault')).k + 1]] },
  p_swap: { text: "Đĩa giữ các trang không có trong bộ nhớ.", facts: () => [["thời gian đọc", `${M.DISK_NS / 1e6} ms (giả định)`]] },
  p_present: { text: "Bit present: 0 chuyển truy cập cho nhân dưới dạng lỗi trang; sau khi đọc xong nó là 1.", facts: s => [['present', M.faultAt(at(s, 'k_fault')).k >= 3 ? 1 : 0]] },
  p_fifo: { text: "FIFO loại trang cũ nhất, dù nó vừa được dùng gần đây đến đâu.", facts: () => [['misses', M.RES.fifo.misses]] },
  p_lru: { text: "LRU loại trang không dùng lâu nhất. Ở đây nó bằng phương án tối ưu.", facts: () => [['misses', M.RES.lru.misses], ['optimum', M.RES.opt.misses]] },
  p_refs: { text: "Chuỗi tham chiếu: các trang chương trình chạm vào, theo thứ tự.", facts: () => [['references', M.REFS.length], ['frames', M.NF]] },
};
