// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const code = lines => `<pre class="code">${lines.map(l => l.replace(/&/g, '&amp;').replace(/</g, '&lt;')).join('\n')}</pre>`;
const s0 = M.spaceAt(0);

export const PAGES = [
  {
    kicker: "Chương 2", title: "Quy trình", sub: "một chương trình đang chạy",
    body: `
      <p class="lede">Chương trình là một tệp các lệnh nằm trên đĩa. <b>Tiến trình</b> (process) là chương trình đó đang chạy: được nạp vào bộ nhớ, có trạng thái ứng với một CPU, và được nhân theo dõi.</p>
      <p>Chạy cùng một chương trình hai lần, bạn có hai tiến trình từ một chương trình, mỗi tiến trình có bộ nhớ riêng và vị trí riêng trong mã.</p>
      <p>Một tiến trình gồm có:</p>
      <ul>
        <li><b>không gian địa chỉ</b> của nó, vùng bộ nhớ nó thấy được. Trong hình (không gian đồ chơi ${M.SPACE_KB} KB), <b>mã</b> nằm ở dưới cùng, rồi đến <b>dữ liệu</b> (biến toàn cục), rồi <b>heap</b>, lớn dần lên khi chương trình gọi <code>malloc</code>. <b>Stack</b> bắt đầu ở trên cùng và lớn dần xuống, mỗi lần gọi hàm một khung. Khoảng giữa chúng là trống;</li>
        <li>các <b>thanh ghi</b> của nó, trước hết là <b>bộ đếm chương trình</b> (PC: lệnh kế tiếp) và <b>con trỏ stack</b> (SP: đỉnh của stack);</li>
        <li>các <b>tệp đang mở</b>, được đánh số bằng số nguyên nhỏ. Mọi tiến trình bắt đầu với 0 (đầu vào chuẩn), 1 (đầu ra chuẩn) và 2 (lỗi chuẩn).</li>
      </ul>
      <p>Heap và stack lớn về phía nhau. Trong hình mỗi bên lớn thêm ${M.HEAP_GROW} KB rồi co lại; lúc nghỉ, khoảng trống là ${M.FREE_KB(s0).toFixed(0)} KB. Một không gian địa chỉ 64 bit thật lớn đến mức chúng hầu như không bao giờ gặp nhau; hết bộ nhớ vật lý xảy ra trước.</p>
    `,
    cam: { target: [ST.space + 0.6, 2.6, 0], az: -14, el: 12, dist: 34 }, lit: 'p_heap', look: {}, scene: 'sc_space',
    fig: "Một không gian địa chỉ",
  },
  {
    kicker: "2.1 · Trạng thái", title: "Đang chạy, sẵn sàng, bị chặn", sub: "tiến trình có thể ở đâu",
    body: `
      <p class="lede">Trên một lõi CPU, mỗi lúc chỉ một tiến trình chạy. Các tiến trình khác đang chờ, và chờ cái gì thì rất quan trọng.</p>
      <ul>
        <li><b>Đang chạy (running):</b> trên CPU, đang thực thi lệnh.</li>
        <li><b>Sẵn sàng (ready):</b> có thể chạy ngay bây giờ, nhưng tiến trình khác đang giữ CPU.</li>
        <li><b>Bị chặn (blocked)</b> (hay đang chờ): không chạy được cho đến khi có việc xảy ra, thường là một yêu cầu I/O hoàn tất.</li>
      </ul>
      <p>Hình theo dõi một tiến trình qua các bước chuyển của nó:</p>
      ${tbl(['from', 'to', 'because'], M.TOUR.filter(([a, b]) => a !== b))}
      <p>Chỉ bộ lập lịch mới chuyển một tiến trình từ sẵn sàng sang đang chạy. Bị chặn không phải thời gian lãng phí cho máy: trong lúc tiến trình này chờ đĩa, mất vài mili giây, bộ lập lịch chạy một tiến trình sẵn sàng khác. Một tiến trình không bao giờ đi thẳng từ bị chặn sang đang chạy; khi I/O của nó xong, nó nhập lại với các tiến trình sẵn sàng và chờ đến lượt.</p>
      <p>Hai trạng thái nữa đánh dấu hai đầu đời của tiến trình: đang được tạo, và đã kết thúc nhưng chưa được dọn dẹp (một <b>zombie</b>, trang 2.4).</p>
    `,
    cam: { target: [ST.states, 0.8, 0], az: -4, el: 42, dist: 34 }, lit: 'p_proc', look: {}, scene: 'sc_states',
    fig: "Các trạng thái của một tiến trình",
  },
  {
    kicker: "2.2 · Chuyển ngữ cảnh", title: "PCB và chuyển ngữ cảnh", sub: "cách một tiến trình được tạm dừng và tiếp tục",
    body: `
      <p class="lede">Để một tiến trình dừng giữa chừng bất cứ lúc nào rồi sau đó tiếp tục như chưa có gì xảy ra, nhân phải lưu chính xác nó đang ở đâu.</p>
      <p>Nhân giữ một <b>khối điều khiển tiến trình</b> (PCB) cho mỗi tiến trình. Trong Linux nó gọi là <code>task_struct</code>. Nó chứa:</p>
      <ul>${M.PCB_FIELDS.map(f => `<li>${f};</li>`).join('')}</ul>
      <p>Một <b>chuyển ngữ cảnh</b> (context switch) từ tiến trình A sang tiến trình B diễn ra bên trong nhân, sau một ngắt định thời hoặc một lời gọi hệ thống bị chặn:</p>
      <ol>
        <li>lưu các thanh ghi của A (gồm PC và SP) vào PCB của A;</li>
        <li>đánh dấu A là sẵn sàng (hoặc bị chặn);</li>
        <li>nạp các thanh ghi đã lưu của B từ PCB của B vào CPU, và chuyển sang bảng trang của B;</li>
        <li>trở về từ nhân: CPU tiếp tục tại PC đã lưu của B.</li>
      </ol>
      <p>Trong hình (giá trị thanh ghi là giả định), ${M.REGS.join(', ')} của A đi vào PCB của nó, và của B được lấy ra từ PCB riêng. B tiếp tục tại <code>pc = ${M.PCB_B.regs[0]}</code>, lệnh mà nó bị dừng.</p>
      <p>Một lần chuyển mất vài micro giây, nhưng thuần túy là chi phí phụ: không chương trình nào tiến triển trong lúc đó, và sau đó B thấy bộ nhớ đệm của CPU đầy dữ liệu của A. Đó là một lý do lát thời gian dài hàng mili giây chứ không phải micro giây.</p>
    `,
    cam: { target: [ST.ctx, 2.6, 0], az: -4, el: 12, dist: 40 }, lit: 'p_cpuregs', look: {}, scene: 'sc_ctx',
    fig: "Một lần chuyển ngữ cảnh",
  },
  {
    kicker: "2.3 · fork()", title: "Tạo một tiến trình", sub: "fork() được gọi một lần và trả về hai lần",
    body: `
      <p class="lede">Trên các hệ giống Unix (Linux, macOS), mỗi tiến trình mới được tạo bằng cách sao chép một tiến trình có sẵn.</p>
      ${code(M.FORK_CODE)}
      <p><code>fork()</code> tạo ra một tiến trình <b>con</b> là bản sao của tiến trình <b>cha</b>: cùng mã, một bản sao bộ nhớ của nó (biến, heap, stack), cùng các tệp đang mở, và cùng vị trí trong chương trình. Sau đó cả hai tiếp tục từ chỗ <code>fork()</code> trả về. Khác biệt duy nhất là giá trị nó trả về:</p>
      <ul>
        <li>ở tiến trình cha, mã tiến trình của con (ở đây là ${M.CHILD});</li>
        <li>ở tiến trình con, 0;</li>
        <li>nếu không tạo được tiến trình con, −1 ở tiến trình cha.</li>
      </ul>
      <p>Vì vậy <code>if</code> đưa mỗi tiến trình đi một đường riêng. Tiến trình con cộng 1 vào <b>bản sao</b> <code>x</code> của nó và in ${M.X0 + 1}; <code>x</code> của tiến trình cha vẫn là ${M.X0}. Sau fork, chúng không dùng chung bộ nhớ.</p>
      <p>Dòng nào in trước là do bộ lập lịch quyết định: thứ tự nào cũng là kết quả đúng.</p>
      <p>Mỗi lần fork nhân đôi số tiến trình chạy đoạn mã phía sau. Ba lần gọi <code>fork()</code> liên tiếp, mỗi lần do mọi tiến trình đang có lúc đó thực hiện, để lại ${M.forks(3)} tiến trình. (Việc sao chép rẻ hơn nghe có vẻ: nhân dùng chung bộ nhớ và chỉ sao chép một trang khi một bên ghi vào nó, gọi là <b>copy-on-write</b>.)</p>
    `,
    cam: { target: [ST.fork - 1.4, 2.4, 0], az: -4, el: 12, dist: 46 }, lit: 'p_child', look: {}, scene: 'sc_fork',
    fig: 'fork()',
  },
  {
    kicker: "2.4 · exec() và wait()", title: "Chạy một chương trình mới", sub: "cách shell chạy một lệnh",
    body: `
      <p class="lede"><code>fork()</code> tạo một bản sao của cùng chương trình. Để chạy một chương trình <b>khác</b>, bản sao tự thay thế chính nó.</p>
      <p><code>exec()</code> (trên Linux là lời gọi hệ thống <code>execve</code>, nằm sau các hàm thư viện như <code>execvp</code>) nạp một chương trình mới vào tiến trình đang gọi: mã mới, dữ liệu mới, heap và stack mới. Mã tiến trình giữ nguyên và các tệp đang mở vẫn mở. Nếu thành công, nó <b>không bao giờ trả về</b>: mã đã gọi nó không còn nữa.</p>
      <p><code>wait()</code> (hoặc <code>waitpid</code>) chặn tiến trình cha cho đến khi một tiến trình con kết thúc, và thu <b>trạng thái thoát</b> của nó. Shell chạy mọi lệnh theo cách này:</p>
      ${code(M.SHELL)}
      <ol>${M.EXEC_STEPS.map(s => `<li>${s[0].toUpperCase() + s.slice(1)}.</li>`).join('')}</ol>
      <p>Một tiến trình con đã thoát nhưng chưa được wait là một <b>zombie</b>: bộ nhớ của nó đã được giải phóng, nhưng PCB vẫn còn để tiến trình cha đọc trạng thái thoát. Nếu tiến trình cha thoát trước, tiến trình con mồ côi được nhận nuôi (bởi init, PID 1, hoặc một “subreaper” được chỉ định), và tiến trình đó sẽ wait nó.</p>
      <p>Việc tách fork và exec cho phép shell thiết lập tiến trình con ở giữa hai bước, ví dụ trỏ đầu ra chuẩn của nó vào một tệp (<code>ls &gt; out.txt</code>) hoặc vào một pipe.</p>
    `,
    cam: { target: [ST.exec - 1.4, 2.2, 0], az: -4, el: 12, dist: 46 }, lit: 'p_lschild', look: {}, scene: 'sc_exec',
    fig: "fork, exec, wait",
  },
  {
    kicker: "2.5 · Pipe", title: "Các tiến trình trò chuyện", sub: "ls | wc -l",
    body: `
      <p class="lede">Các tiến trình không dùng chung bộ nhớ, nên để làm việc cùng nhau, chúng nhờ nhân chuyển dữ liệu giữa chúng. Cách đơn giản nhất là một <b>pipe</b> (đường ống).</p>
      <p>Pipe là một bộ đệm trong nhân với một đầu ghi và một đầu đọc. Shell chạy <code>ls | wc -l</code> bằng cách tạo một pipe, fork hai lần, trỏ đầu ra chuẩn của <code>ls</code> vào đầu ghi và đầu vào chuẩn của <code>wc</code> vào đầu đọc, rồi exec từng chương trình. Không chương trình nào biết điều đó; mỗi chương trình chỉ ghi hoặc đọc như thường.</p>
      <ul>
        <li>Nếu pipe <b>đầy</b>, bên ghi bị chặn cho đến khi bên đọc lấy bớt ra.</li>
        <li>Nếu pipe <b>rỗng</b>, bên đọc bị chặn cho đến khi bên ghi đưa dữ liệu vào.</li>
        <li>Khi mọi đầu ghi đã đóng, việc đọc một pipe rỗng trả về 0: hết tệp. Đó là cách <code>wc</code> biết để in số đếm của nó.</li>
      </ul>
      <p>Trên Linux, một pipe mặc định chứa ${M.PIPE_BYTES.toLocaleString('en-US')} byte (${M.PIPE_PAGES} trang, mỗi trang ${M.PAGE.toLocaleString('en-US')} byte). Trong hình (${M.SLOTS} ô), <code>ls</code> ghi nhanh hơn <code>wc</code> đọc, nên pipe đầy và <code>ls</code> bị chặn; rồi pipe cạn dần, và <code>wc</code> chờ trên pipe rỗng.</p>
      <p>Việc bị chặn phối hợp miễn phí: tiến trình nhanh hơn bị tạm dừng, không quay vòng chờ, và bộ lập lịch chạy việc khác. Chương 5 xây dựng cùng loại bộ đệm có giới hạn đó từ khóa và biến điều kiện.</p>
    `,
    cam: { target: [ST.pipe, 1.2, 0], az: -4, el: 22, dist: 44 }, lit: 'p_pipebuf', look: {}, scene: 'sc_pipe',
    fig: "Một pipe",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  p_space: { text: "Không gian địa chỉ của tiến trình: mọi địa chỉ nó dùng được. Mã và dữ liệu có kích thước cố định; heap và stack thay đổi.", facts: s => { const p = M.spaceAt(at(s, 'k_space')); return [['size', `${M.SPACE_KB} KB (đồ chơi)`], ["khoảng trống", `${(p.stack - p.heap).toFixed(1)} KB`]]; } },
  p_heap: { text: "Heap: bộ nhớ chương trình xin khi chạy (malloc, new). Nó lớn dần về phía địa chỉ cao.", facts: s => [["đỉnh heap", `${M.spaceAt(at(s, 'k_space')).heap.toFixed(1)} KB`]] },
  p_stack: { text: "Stack: một khung cho mỗi lần gọi hàm (biến cục bộ, địa chỉ trở về). Nó lớn dần về phía địa chỉ thấp.", facts: s => [["đỉnh stack", `${M.spaceAt(at(s, 'k_space')).stack.toFixed(1)} KB`]] },
  p_regs: { text: "Các thanh ghi của CPU thuộc về tiến trình nào đang chạy. PC trỏ tới lệnh kế tiếp, SP trỏ tới đỉnh stack.", facts: () => [['PC', "vào mã"], ['SP', "vào stack"]] },
  p_files: { text: "Các tệp đang mở, đánh số từ 0. Mọi tiến trình bắt đầu với đầu vào, đầu ra và lỗi chuẩn.", facts: () => [['0', 'stdin'], ['1', 'stdout'], ['2', 'stderr']] },
  p_nodes: { text: "Ba trạng thái. Mỗi lõi có một tiến trình đang chạy; các tiến trình sẵn sàng chờ CPU; các tiến trình bị chặn chờ một sự kiện.", facts: s => [['now', M.statesAt(at(s, 'k_states')).at]] },
  p_edges: { text: "Được lập lịch và bị giành quyền là các nước đi của bộ lập lịch; bị chặn và I/O xong theo yêu cầu của chương trình và ngắt của thiết bị.", facts: () => [["bị chặn → đang chạy", "không bao giờ trực tiếp"]] },
  p_proc: { text: "Một tiến trình trên hành trình qua các trạng thái.", facts: s => { const p = M.statesAt(at(s, 'k_states')); return [["trạng thái", p.at], ['why', M.TOUR[p.k][2]]]; } },
  p_cpuregs: { text: "Các thanh ghi của CPU: khi chuyển, chúng được lưu vào một PCB và nạp từ một PCB khác.", facts: s => { const c = M.ctxAt(at(s, 'k_ctx')); return [['phase', c.load > 0.5 ? 'loaded' : c.save > 0.5 ? "đang lưu, đang nạp" : 'saving']]; } },
  p_pcbA: { text: "Một khối điều khiển tiến trình: mọi thứ nhân cần để tạm dừng tiến trình này và tiếp tục nó sau.", facts: () => M.PCB_FIELDS.slice(0, 4).map((f, i) => [i + 1, f]) },
  p_pcbB: { text: "PCB của tiến trình B giữ các thanh ghi được lưu lần cuối B bị dừng.", facts: () => [['pid', M.PCB_B.pid], ["pc đã lưu", M.PCB_B.regs[0]]] },
  p_forkcode: { text: "Một lần gọi fork(), hai lần trả về: if đưa tiến trình cha và con đi hai đường riêng.", facts: () => [["ở tiến trình cha", `fork() = ${M.CHILD}`], ["ở tiến trình con", "fork() = 0"]] },
  p_parent: { text: "Tiến trình cha tiếp tục sau fork() với PID của con.", facts: () => [['PID', M.PARENT], ['x', M.X0]] },
  p_child: { text: "Tiến trình con: một bản sao bộ nhớ, tệp và vị trí của cha, với PID riêng. Thay đổi của nó không tới được tiến trình cha.", facts: s => [['PID', M.CHILD], ['x', M.forkAt(at(s, 'k_fork')).child > 0.5 ? M.X0 + 1 : M.X0]] },
  p_shell: { text: "Một shell: đọc lệnh, fork, exec nó trong tiến trình con, chờ nó, lặp lại.", facts: s => [['step', M.EXEC_STEPS[M.execAt(at(s, 'k_exec')).k]]] },
  p_lschild: { text: "Tiến trình con: cùng PID trước và sau exec, nhưng là chương trình khác.", facts: s => [['program', M.execAt(at(s, 'k_exec')).k >= 1 ? 'ls' : "shell (bản sao)"]] },
  p_zombie: { text: "Một zombie chỉ giữ trạng thái thoát cho đến khi tiến trình cha wait nó.", facts: () => [["được thu dọn bởi", "wait / waitpid"], ["tiến trình mồ côi được nhận nuôi bởi", "init (PID 1) hoặc một subreaper"]] },
  p_writer: { text: "ls ghi danh sách tệp ra đầu ra chuẩn, mà shell đã nối với pipe.", facts: s => [["trạng thái", M.pipeAt(at(s, 'k_pipe')).full ? "bị chặn: pipe đầy" : 'writing']] },
  p_reader: { text: "wc -l đọc đầu vào chuẩn, nối với pipe, và đếm dòng cho đến hết tệp.", facts: s => [["trạng thái", M.pipeAt(at(s, 'k_pipe')).empty ? "bị chặn: pipe rỗng" : 'reading']] },
  p_pipebuf: { text: "Một pipe: bộ đệm có giới hạn trong nhân. Đầy thì chặn bên ghi; rỗng thì chặn bên đọc.", facts: s => [["Mặc định của Linux", `${M.PIPE_BYTES.toLocaleString('en-US')} bytes`], ['figure', `${Math.round(M.pipeAt(at(s, 'k_pipe')).fill)} trên ${M.SLOTS} ô`]] },
};
