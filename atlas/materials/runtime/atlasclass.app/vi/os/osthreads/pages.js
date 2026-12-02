// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const code = lines => `<pre class="code">${lines.map(l => l.replace(/&/g, '&amp;').replace(/</g, '&lt;')).join('\n')}</pre>`;
const n = x => x.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "Chương 5", title: "Đồng thời", sub: "luồng: nhiều dòng điều khiển trong một tiến trình",
    body: `
      <p class="lede">Một máy chủ web xử lý hàng nghìn yêu cầu cùng lúc; một trò chơi mô phỏng vật lý trong khi vẽ. Một cách để làm nhiều việc cùng lúc là dùng nhiều tiến trình. Thường tốt hơn là có nhiều <b>luồng</b> (thread) trong một tiến trình.</p>
      <p>Luồng là một dòng điều khiển: có bộ đếm chương trình, thanh ghi và stack riêng. Các luồng của một tiến trình dùng chung mọi thứ còn lại:</p>
      ${tbl(["dùng chung cho mọi luồng", "riêng của mỗi luồng"], [[M.SHARED.join(', '), M.OWN.join(', ')]])}
      <p>Việc dùng chung đó chính là mục đích. Các luồng trao đổi dữ liệu chỉ bằng cách đọc và ghi cùng các biến, không cần nhân ở giữa, và trên máy có nhiều lõi chúng thật sự chạy cùng lúc (trong hình, mỗi luồng một lõi).</p>
      <p>Nó cũng là mối nguy. Khi hai luồng dùng cùng dữ liệu cùng lúc, kết quả có thể phụ thuộc vào đúng cách các lệnh của chúng đan xen, thứ mà cả lập trình viên lẫn chương trình đều không kiểm soát: bộ lập lịch có thể chuyển luồng sau bất kỳ lệnh nào.</p>
      <p>Trên Linux và macOS, chương trình tạo luồng bằng POSIX threads (<code>pthread_create</code>); một luồng kết thúc và được thu bằng <code>pthread_join</code>, giống như tiến trình con được thu bằng <code>wait</code>.</p>
    `,
    cam: { target: [ST.threads + 0.8, 2.4, 0], az: -18, el: 14, dist: 32 }, lit: 'p_stacks', look: {}, scene: 'sc_threads',
    fig: "Hai luồng, một không gian địa chỉ",
  },
  {
    kicker: "5.1 · Tranh chấp", title: "Điều kiện tranh chấp", sub: "counter = counter + 1 là ba lệnh",
    body: `
      <p class="lede">Hai luồng mỗi luồng cộng 1 vào một bộ đếm dùng chung. Nó bắt đầu ở ${M.START}. Nó phải kết thúc ở ${M.WANT}.</p>
      <p>Trên x86, trình biên dịch biến <code>counter = counter + 1</code> thành ba lệnh: nạp bộ đếm vào một thanh ghi, cộng 1, lưu lại.</p>
      ${code(M.ASM)}
      <p>Hình chạy một cách đan xen. Luồng 1 bị chuyển ra (một ngắt định thời) sau phép cộng, trước khi lưu:</p>
      ${tbl(['step', 'thread', 'instruction', "eax (1)", "eax (2)", 'counter'], M.STEPS.map((st, i) => [i + 1, st.th, `<code>${M.ASM[st.ins]}</code>`, st.eax1 ?? '—', st.eax2 ?? '—', st.mem]))}
      <p>Cả hai luồng đều đọc ${M.START}, cả hai đều tính ${M.START + 1}, cả hai đều lưu ${M.START + 1}. Bộ đếm kết thúc ở ${M.FINAL}: một lần cập nhật bị mất.</p>
      <p>Đây là một <b>điều kiện tranh chấp</b> (race condition): kết quả phụ thuộc vào thời điểm. Đoạn mã chạm vào bộ đếm dùng chung là một <b>đoạn găng</b> (critical section), và nó cần <b>loại trừ tương hỗ</b> (mutual exclusion): tối đa một luồng ở bên trong mỗi lúc.</p>
      <p>Cho hai luồng mỗi luồng cộng 1 một triệu lần thì tổng thường thấp hơn ${n(2 * M.LOOP)} khá nhiều, và khác nhau ở mỗi lần chạy. Một lỗi chỉ thỉnh thoảng xuất hiện, và biến mất dưới trình gỡ lỗi, là dấu hiệu của tranh chấp.</p>
    `,
    cam: { target: [ST.race - 2.0, 2.2, 0], az: -4, el: 10, dist: 42 }, lit: 'p_counter', look: {}, scene: 'sc_race',
    fig: "Một lần cập nhật bị mất",
  },
  {
    kicker: "5.2 · Khóa", title: "Khóa", sub: "một luồng trong đoạn găng",
    body: `
      <p class="lede">Một <b>khóa</b> (lock, hay mutex) là một biến hoặc đang rảnh hoặc đang được giữ. Một luồng gọi <code>lock()</code> trước đoạn găng và <code>unlock()</code> sau đó; trong khi một luồng giữ nó, luồng nào khác gọi <code>lock()</code> phải chờ.</p>
      ${code(['pthread_mutex_lock(&m);', "counter = counter + 1;    // the critical section", 'pthread_mutex_unlock(&m);'])}
      <p>Không thể xây dựng khóa chỉ bằng load và store thông thường: “kiểm tra cờ, rồi đặt nó” tự nó là một tranh chấp, vì hai luồng có thể cùng thấy nó rảnh. Phần cứng cung cấp một lệnh <b>nguyên tử</b> (atomic) đọc và ghi trong một bước không thể chia cắt. <b>Test-and-set</b> (một phép hoán đổi nguyên tử, <code>xchg</code> trên x86) lưu một giá trị mới và trả về giá trị cũ:</p>
      ${code(M.TAS)}
      <p>Nếu <code>TestAndSet</code> trả về 0, khóa đang rảnh và luồng này giờ giữ nó. Nếu trả về 1, ai đó khác đang giữ, và luồng thử lại. Trong hình, luồng A giữ khóa; B đến và <b>quay vòng chờ</b> (spin); khi A mở khóa, test-and-set kế tiếp của B vào được.</p>
      <p>Spin lock đúng nhưng có thể phí cả một lát thời gian để quay vòng, nhất là trên một lõi, nơi người giữ khóa thậm chí không chạy được để thả nó. Mutex thật quay vòng một lúc ngắn, rồi nhờ nhân cho luồng ngủ đến khi khóa rảnh (trên Linux bằng lời gọi hệ thống <code>futex</code>).</p>
      <p>Một khóa tốt đảm bảo loại trừ tương hỗ, <b>công bằng</b> (không luồng nào chờ mãi mãi) và chi phí thấp.</p>
    `,
    cam: { target: [ST.lock - 1.8, 3.0, 0], az: -6, el: 8, dist: 42 }, lit: 'p_lockflag', look: {}, scene: 'sc_lock',
    fig: "Một spin lock",
  },
  {
    kicker: "5.3 · Biến điều kiện", title: "Chờ một điều kiện", sub: "bộ đệm có giới hạn",
    body: `
      <p class="lede">Khóa ngăn các luồng chạy cùng lúc. Thường một luồng còn cần chờ cho đến khi một điều gì đó đúng: bộ đệm còn chỗ, dữ liệu đã đến.</p>
      <p>Trường hợp kinh điển là <b>bộ đệm có giới hạn</b> (bounded buffer), bài toán nhà sản xuất–người tiêu thụ: một luồng đưa các phần tử vào bộ đệm có kích thước cố định (${M.SLOTS} ô trong hình), một luồng khác lấy chúng ra. Pipe (chương 2) là một ví dụ.</p>
      <p><b>Biến điều kiện</b> (condition variable) là một hàng đợi các luồng đang ngủ. <code>wait(&amp;cv, &amp;m)</code> nhả khóa <code>m</code> và ngủ, một cách nguyên tử, rồi giành lại khóa trước khi trả về; <code>signal(&amp;cv)</code> đánh thức một luồng đang ngủ. Với hai biến như vậy, <code>notFull</code> và <code>notEmpty</code>:</p>
      ${code(M.PC_CODE)}
      <p><code>get()</code> là hình ảnh phản chiếu: chờ trên <code>notEmpty</code> khi <code>count == 0</code>, lấy một phần tử, signal <code>notFull</code>.</p>
      <p>Hai quy tắc mà mọi phiên bản đúng đều tuân theo:</p>
      <ul>
        <li><b>Giữ khóa</b> khi kiểm tra và đổi <code>count</code>; điều kiện cũng là dữ liệu dùng chung.</li>
        <li><b>Kiểm tra trong <code>while</code>, không phải <code>if</code>.</b> Một signal chỉ cho biết điều kiện đã đúng tại một thời điểm nào đó. Khi luồng được đánh thức giành lại khóa, một luồng khác có thể đã lấy mất ô đó, nên nó phải kiểm tra lại.</li>
      </ul>
      <p>Trong hình, bên sản xuất làm đầy bộ đệm và ngủ trên <code>notFull</code>; bên tiêu thụ làm cạn nó, signal dọc đường, và ngủ trên <code>notEmpty</code> khi nó rỗng. Một luồng đang ngủ không dùng CPU, khác với luồng đang quay vòng chờ.</p>
    `,
    cam: { target: [ST.cv, 2.2, 0], az: -4, el: 12, dist: 36 }, lit: 'p_buffer', look: {}, scene: 'sc_cv',
    fig: "Một bộ đệm có giới hạn",
  },
  {
    kicker: "5.4 · Semaphore", title: "Semaphore", sub: "một bộ đếm có thể bắt luồng chờ",
    body: `
      <p class="lede"><b>Semaphore</b> của Dijkstra (thập niên 1960) gói một khóa và một điều kiện vào một số nguyên với hai thao tác.</p>
      <ul>
        <li><code>sem_wait(&amp;s)</code> (P của Dijkstra): giảm <code>s</code>; nếu giờ nó âm, ngủ.</li>
        <li><code>sem_post(&amp;s)</code> (V): tăng <code>s</code>; nếu có luồng nào đang ngủ, đánh thức một luồng.</li>
      </ul>
      <p>Giá trị khởi đầu cho biết nó dùng để làm gì:</p>
      ${tbl(["bắt đầu ở", 'use', "nghĩa là"], [['1', "một khóa", "mỗi lúc một luồng vào"], ['0', 'ordering', "chờ đến khi luồng khác post: “B sau A”"], ['N', "N tài nguyên", "tối đa N luồng dùng cùng lúc"]])}
      <p>Trong hình, một semaphore bắt đầu ở ${M.SEM0}, đại diện cho ${M.SEM0} kết nối cơ sở dữ liệu, và ${M.WORKERS} luồng đến mỗi bước thời gian một luồng, mỗi luồng giữ một kết nối ${M.HOLD} bước. ${M.SEM0} luồng đầu vào ngay. Luồng thứ 4 và thứ 5 bị chặn trong <code>sem_wait</code> cho đến khi một <code>sem_post</code> giải phóng một kết nối:</p>
      ${tbl(['thread', ...Array.from({ length: M.WORKERS }, (_, i) => i + 1)], [['arrives', ...M.SEMT.start.map((_, i) => i)], ["nhận một kết nối", ...M.SEMT.start], ['waits', ...M.SEMT.start.map((b, i) => b - i)]])}
      <p>Bộ đệm có giới hạn có thể viết bằng ba semaphore: <code>empty</code> (bắt đầu ${M.SLOTS}, các ô trống), <code>full</code> (bắt đầu 0, các ô đã đầy) và một khóa (bắt đầu 1).</p>
    `,
    cam: { target: [ST.sem - 1.6, 2.8, 0], az: -3, el: 8, dist: 44 }, lit: 'p_semval', look: {}, scene: 'sc_sem',
    fig: "Một semaphore ba",
  },
  {
    kicker: "5.5 · Bế tắc", title: "Bế tắc", sub: "ai cũng chờ ai",
    body: `
      <p class="lede">Luồng 1 giữ khóa L1 và muốn L2. Luồng 2 giữ L2 và muốn L1. Không luồng nào nhúc nhích được, mãi mãi.</p>
      ${code(M.DEAD_CODE.flat())}
      <p>Điều này chỉ xảy ra với một cách đan xen không may: nếu luồng 1 lấy cả hai khóa trước khi luồng 2 bắt đầu, mọi thứ ổn. Điều đó khiến bế tắc (deadlock) hiếm khi gặp lúc kiểm thử mà lại có thật khi vận hành.</p>
      <p>Coffman, Elphick và Shoshani (1971) chỉ ra rằng bế tắc cần cả bốn điều sau cùng lúc:</p>
      ${tbl(['condition', 'meaning'], M.COFFMAN)}
      <p>Nên loại bỏ bất kỳ điều nào cũng ngăn được nó. Mục tiêu thực tế nhất là điều thứ tư: đặt các khóa theo một <b>thứ tự toàn phần</b> và bắt mọi luồng lấy chúng theo thứ tự đó. Ở nửa sau của hình, cả hai luồng khóa L1 trước; luồng 2 chỉ việc chờ L1, luồng 1 lấy được cả hai, xong rồi nhả chúng, và không thể hình thành chu trình. (Chương trình lớn sắp thứ tự khóa theo quy tắc, ví dụ theo địa chỉ bộ nhớ của chúng.)</p>
      <p>Các cách khác: lấy mọi khóa cùng lúc dưới một khóa nữa (phá giữ-và-chờ), hoặc dùng <code>trylock</code> và lùi lại, nhả những gì đang giữ nếu khóa kế tiếp đang bận (phá không-bị-giành-lại, với nguy cơ <b>livelock</b>: các luồng cứ lùi lại đồng bộ với nhau). Một số hệ thống thay vào đó phát hiện chu trình và khôi phục, ví dụ cơ sở dữ liệu hủy một giao dịch.</p>
    `,
    cam: { target: [ST.dead - 1.0, 1.6, 0], az: -4, el: 34, dist: 34 }, lit: 'p_cycle', look: {}, scene: 'sc_dead',
    fig: "Một bế tắc, và cách sửa",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  p_shared: { text: "Mã, biến toàn cục, heap và các tệp đang mở được mọi luồng của tiến trình dùng chung.", facts: () => M.SHARED.map((x, i) => [i + 1, x]) },
  p_stacks: { text: "Mỗi luồng có stack riêng cho các lời gọi và biến cục bộ của nó.", facts: () => [['threads', 2], ['stacks', 2]] },
  p_twopcs: { text: "Hai luồng, ở đây trên hai lõi, mỗi luồng có bộ đếm chương trình và thanh ghi riêng.", facts: () => M.OWN.map((x, i) => [i + 1, x]) },
  p_t1: { text: "Phép tăng của luồng 1: nạp, cộng, lưu.", facts: s => { const k = M.raceAt(at(s, 'k_race')).k; const st = M.STEPS[k - 1]; return [['eax', st?.eax1 ?? '—']]; } },
  p_t2: { text: "Phép tăng của luồng 2: cùng ba lệnh đó.", facts: s => { const k = M.raceAt(at(s, 'k_race')).k; const st = M.STEPS[k - 1]; return [['eax', st?.eax2 ?? '—']]; } },
  p_counter: { text: "Bộ đếm dùng chung. Mỗi luồng đã nạp nó trước khi luồng kia lưu, nên một lần tăng bị mất.", facts: s => { const k = M.raceAt(at(s, 'k_race')).k; return [['value', k ? M.STEPS[k - 1].mem : M.START], ["phải là", M.WANT]]; } },
  p_csec: { text: "Đoạn găng: chỉ người giữ khóa mới được ở bên trong.", facts: s => [['inside', M.holder(M.lockAt(at(s, 'k_lock'))) ?? 'nobody']] },
  p_lockflag: { text: "Cờ của khóa. Test-and-set đọc nó và đặt thành 1 trong một bước nguyên tử.", facts: s => [['flag', M.holder(M.lockAt(at(s, 'k_lock'))) ? 1 : 0]] },
  p_tascode: { text: "Một spin lock: lặp test-and-set cho đến khi nó trả về 0.", facts: () => [["lệnh x86", 'xchg']] },
  p_buffer: { text: "Bộ đệm có giới hạn: count cho biết bao nhiêu ô đã đầy.", facts: s => [['count', Math.round(M.cvAt(at(s, 'k_cv')).n)], ['slots', M.SLOTS]] },
  p_producer: { text: "Bên sản xuất ngủ trên notFull khi bộ đệm đầy.", facts: s => [["trạng thái", M.cvAt(at(s, 'k_cv')).full ? 'asleep' : 'producing']] },
  p_consumer: { text: "Bên tiêu thụ ngủ trên notEmpty khi bộ đệm rỗng.", facts: s => [["trạng thái", M.cvAt(at(s, 'k_cv')).empty ? 'asleep' : 'consuming']] },
  p_putcode: { text: "put(): lệnh chờ nằm trong vòng lặp while, dưới khóa.", facts: () => [['wakes', 'notEmpty']] },
  p_semval: { text: "Giá trị semaphore: số kết nối còn rảnh. sem_wait lấy một cái hoặc bị chặn; sem_post trả lại một cái.", facts: s => [['value', M.semValue(M.semAt(at(s, 'k_sem')).beat)]] },
  p_workers: { text: "Năm luồng dùng chung ba kết nối: hai luồng phải chờ.", facts: () => M.SEMT.start.map((b, i) => [`thread ${i + 1}`, `waits ${b - i}`]) },
  p_locks: { text: "Hai khóa, mỗi khóa do tối đa một luồng giữ.", facts: () => [['locks', 2]] },
  p_dthreads: { text: "Hai luồng, mỗi luồng cần cả hai khóa.", facts: s => [['order', M.deadAt(at(s, 'k_dead')).half ? "cả hai L1 trước" : 'opposite']] },
  p_cycle: { text: "Giữ và chờ. Một chu trình giữa chúng là bế tắc.", facts: s => [['cycle', M.deadAt(at(s, 'k_dead')).half ? 'none' : 'yes']] },
};
