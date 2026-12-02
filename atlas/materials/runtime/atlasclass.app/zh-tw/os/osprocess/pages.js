// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const code = lines => `<pre class="code">${lines.map(l => l.replace(/&/g, '&amp;').replace(/</g, '&lt;')).join('\n')}</pre>`;
const s0 = M.spaceAt(0);

export const PAGES = [
  {
    kicker: "第2章", title: "過程", sub: "執行中的程式",
    body: `
      <p class="lede">程式是放在磁碟上的一個指令檔。<b>行程</b>就是正在執行的那個程式：載入記憶體，帶著一份 CPU 的狀態，並由核心追蹤它。</p>
      <p>同一個程式執行兩次，就從一個程式得到兩個行程，各有自己的記憶體，以及在程式碼中各自的位置。</p>
      <p>行程由這些組成：</p>
      <ul>
        <li>它的<b>位址空間</b>，也就是它看得到的記憶體。圖中（玩具的 ${M.SPACE_KB} KB 空間）<b>程式碼</b>在底部，然後是<b>資料</b>（全域變數），接著是<b>堆積</b>，程式呼叫 <code>malloc</code> 時它向上長。<b>堆疊</b>從頂端開始向下長，每呼叫一個函式就多一個框。它們之間的空間是空閒的；</li>
        <li>它的<b>暫存器</b>，最重要的是<b>程式計數器</b>（PC：下一條指令）與<b>堆疊指標</b>（SP：堆疊的頂端）；</li>
        <li>它<b>開啟的檔案</b>，以小整數編號。每個行程一開始都有 0（標準輸入）、1（標準輸出）與 2（標準錯誤）。</li>
      </ul>
      <p>堆積與堆疊朝彼此成長。圖中各自增加 ${M.HEAP_GROW} KB 再退回；靜止時空閒的間隙是 ${M.FREE_KB(s0).toFixed(0)} KB。真實的 64 位元位址空間大到它們基本上永遠不會相遇；實體記憶體會先用完。</p>`,
    cam: { target: [ST.space + 0.6, 2.6, 0], az: -14, el: 12, dist: 34 }, lit: 'p_heap', look: {}, scene: 'sc_space',
    fig: "位址空間",
  },
  {
    kicker: "2.1 · 狀態", title: "執行、就緒、阻塞", sub: "行程可能處於哪裡",
    body: `
      <p class="lede">在一個 CPU 核心上，一次只有一個行程在執行。其他的都在等待，而等的是什麼很重要。</p>
      <ul>
        <li><b>執行：</b>在 CPU 上，正在執行指令。</li>
        <li><b>就緒：</b>現在就能執行，但 CPU 被另一個行程占著。</li>
        <li><b>阻塞</b>（或等待）：要等到某件事發生才能執行，通常是一個 I/O 請求完成。</li>
      </ul>
      <p>圖中跟著一個行程走過它的變化：</p>
      ${tbl(['from', 'to', 'because'], M.TOUR.filter(([a, b]) => a !== b))}
      <p>只有排程器能把行程從就緒移到執行。阻塞對機器來說不是浪費時間：當這個行程在等磁碟（要花幾毫秒）時，排程器改跑一個就緒的行程。行程不會直接從阻塞變成執行；它的 I/O 完成後，會重新加入就緒的行程，等待輪到自己。</p>
      <p>另有兩個狀態框住行程的一生：正在建立，以及已經結束但尚未清理（<b>殭屍行程</b>，見 2.4 頁）。</p>`,
    cam: { target: [ST.states, 0.8, 0], az: -4, el: 42, dist: 34 }, lit: 'p_proc', look: {}, scene: 'sc_states',
    fig: "一個行程的狀態",
  },
  {
    kicker: "2.2 · 環境切換", title: "PCB 與環境切換", sub: "行程如何被暫停與恢復",
    body: `
      <p class="lede">行程要能在任何地方停下來，之後再像什麼都沒發生一樣繼續，核心就必須精確地存下它當時的狀態。</p>
      <p>核心替每個行程保存一個<b>行程控制區塊</b>（PCB）。在 Linux 中它叫做 <code>task_struct</code>。它包含：</p>
      <ul>${M.PCB_FIELDS.map(f => `<li>${f};</li>`).join('')}</ul>
      <p>從行程 A 到行程 B 的<b>環境切換</b>，發生在核心內部，在計時器中斷或會阻塞的系統呼叫之後：</p>
      <ol>
        <li>把 A 的暫存器（包括 PC 與 SP）存進 A 的 PCB；</li>
        <li>把 A 標記為就緒（或阻塞）；</li>
        <li>把 B 儲存的暫存器從 B 的 PCB 載入 CPU，並切換到 B 的分頁表；</li>
        <li>從核心返回：CPU 在 B 儲存的 PC 處繼續。</li>
      </ol>
      <p>圖中（暫存器的值是假設的），A 的 ${M.REGS.join(', ')} 存進它的 PCB，B 的則從它自己的 PCB 取出。B 在 <code>pc = ${M.PCB_B.regs[0]}</code> 處繼續，也就是它被停下來的那條指令。</p>
      <p>切換只要幾微秒，但純粹是額外負擔：切換期間沒有任何程式有進展，之後 B 還會發現 CPU 的快取裡全是 A 的資料。這是時間片要長達幾毫秒、而不是幾微秒的原因之一。</p>`,
    cam: { target: [ST.ctx, 2.6, 0], az: -4, el: 12, dist: 40 }, lit: 'p_cpuregs', look: {}, scene: 'sc_ctx',
    fig: "一次環境切換",
  },
  {
    kicker: "2.3 · fork()", title: "建立行程", sub: "fork() 呼叫一次，卻返回兩次",
    body: `
      <p class="lede">在類 Unix 系統（Linux、macOS）上，每個新行程都是複製一個現有的行程而來。</p>
      ${code(M.FORK_CODE)}
      <p><code>fork()</code> 建立一個<b>子行程</b>，它是<b>父行程</b>的副本：相同的程式碼、記憶體的副本（變數、堆積、堆疊）、相同的開啟檔案，以及程式中相同的位置。然後兩者都從 <code>fork()</code> 返回處繼續。唯一的差別是它傳回什麼：</p>
      <ul>
        <li>在父行程中，是子行程的行程識別碼（這裡是 ${M.CHILD}）；</li>
        <li>在子行程中，是 0；</li>
        <li>如果無法建立子行程，父行程得到 −1。</li>
      </ul>
      <p>所以 <code>if</code> 把每個行程送往各自的路。子行程對<b>它自己的副本</b> <code>x</code> 加 1，並印出 ${M.X0 + 1}；父行程的 <code>x</code> 仍是 ${M.X0}。fork 之後它們不共用任何記憶體。</p>
      <p>哪一行先印出來由排程器決定：兩種順序的輸出都是正確的。</p>
      <p>每次 fork 都會讓執行後續程式碼的行程數加倍。連續呼叫 3 次 <code>fork()</code>，每次都由當時存在的每個行程各呼叫一次，最後會有 ${M.forks(3)} 個行程。（複製其實比聽起來便宜：核心讓它們共用記憶體，只有某一方寫入時才複製該分頁，這叫做<b>寫入時複製</b>。）</p>`,
    cam: { target: [ST.fork - 1.4, 2.4, 0], az: -4, el: 12, dist: 46 }, lit: 'p_child', look: {}, scene: 'sc_fork',
    fig: 'fork()',
  },
  {
    kicker: "2.4 · exec() 與 wait()", title: "執行新程式", sub: "shell 如何執行一個命令",
    body: `
      <p class="lede"><code>fork()</code> 做出同一個程式的副本。要執行<b>不同</b>的程式，這個副本要把自己換掉。</p>
      <p><code>exec()</code>（在 Linux 上是系統呼叫 <code>execve</code>，背後有 <code>execvp</code> 之類的函式庫函式）把新程式載入呼叫它的行程：新的程式碼、新的資料、全新的堆積與堆疊。行程識別碼不變，開啟的檔案仍保持開啟。若成功，它<b>永遠不會返回</b>：呼叫它的那段程式碼已經不在了。</p>
      <p><code>wait()</code>（或 <code>waitpid</code>）會讓父行程阻塞，直到某個子行程結束，並收取它的<b>結束狀態</b>。shell 就是這樣執行每個命令的：</p>
      ${code(M.SHELL)}
      <ol>${M.EXEC_STEPS.map(s => `<li>${s[0].toUpperCase() + s.slice(1)}.</li>`).join('')}</ol>
      <p>已經結束但還沒被 wait 的子行程是<b>殭屍行程</b>：它的記憶體已被釋放，但 PCB 還留著，好讓父行程讀取它的結束狀態。如果父行程先結束，孤兒子行程會被收養（由 init，也就是 PID 1，或指定的「subreaper」），由它來 wait。</p>
      <p>把 fork 與 exec 分開，才讓 shell 能在兩者之間替子行程做設定，例如把它的標準輸出指向一個檔案（<code>ls &gt; out.txt</code>）或一條管線。</p>`,
    cam: { target: [ST.exec - 1.4, 2.2, 0], az: -4, el: 12, dist: 46 }, lit: 'p_lschild', look: {}, scene: 'sc_exec',
    fig: "fork、exec、wait",
  },
  {
    kicker: "2.5 · 管線", title: "行程之間的溝通", sub: "ls | wc -l",
    body: `
      <p class="lede">行程之間不共用記憶體，所以要合作，就請核心在它們之間搬運資料。最簡單的方法是<b>管線</b>。</p>
      <p>管線是核心內的一塊緩衝區，有寫入端與讀取端。shell 執行 <code>ls | wc -l</code> 的方式是：建立一條管線，fork 兩次，把 <code>ls</code> 的標準輸出指向寫入端、<code>wc</code> 的標準輸入指向讀取端，再分別 exec 每個程式。兩個程式都不知道這件事；各自照常寫入或讀取。</p>
      <ul>
        <li>如果管線<b>滿了</b>，寫入者會阻塞，直到讀取者取走一些。</li>
        <li>如果管線<b>空了</b>，讀取者會阻塞，直到寫入者放進一些。</li>
        <li>當每個寫入端都關閉後，讀取空管線會傳回 0：檔案結尾。<code>wc</code> 就是這樣知道該印出計數。</li>
      </ul>
      <p>在 Linux 上，管線預設可存 ${M.PIPE_BYTES.toLocaleString('en-US')} 位元組（${M.PIPE_PAGES} 個 ${M.PAGE.toLocaleString('en-US')} 位元組的分頁）。圖中（${M.SLOTS} 格）<code>ls</code> 寫得比 <code>wc</code> 讀得快，所以管線被填滿，<code>ls</code> 阻塞；之後管線被清空，<code>wc</code> 在空管線上等待。</p>
      <p>阻塞免費完成了協調：較快的行程被暫停，而不是空轉，排程器改跑別的東西。第 5 章會用鎖與條件變數建出同一種有界緩衝區。</p>`,
    cam: { target: [ST.pipe, 1.2, 0], az: -4, el: 22, dist: 44 }, lit: 'p_pipebuf', look: {}, scene: 'sc_pipe',
    fig: "一條管線",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  p_space: { text: "行程的位址空間：它能用的每個位址。程式碼與資料大小固定；堆積與堆疊會變動。", facts: s => { const p = M.spaceAt(at(s, 'k_space')); return [['size', `${M.SPACE_KB} KB（玩具）`], ["空閒間隙", `${(p.stack - p.heap).toFixed(1)} KB`]]; } },
  p_heap: { text: "堆積：程式在執行時要求的記憶體（malloc、new）。它朝較高位址成長。", facts: s => [["堆積頂端", `${M.spaceAt(at(s, 'k_space')).heap.toFixed(1)} KB`]] },
  p_stack: { text: "堆疊：每呼叫一個函式就多一個框（區域變數、返回位址）。它朝較低位址成長。", facts: s => [["堆疊頂端", `${M.spaceAt(at(s, 'k_space')).stack.toFixed(1)} KB`]] },
  p_regs: { text: "CPU 的暫存器屬於目前執行的行程。PC 指向下一條指令，SP 指向堆疊的頂端。", facts: () => [['PC', "進入程式碼"], ['SP', "進入堆疊"]] },
  p_files: { text: "開啟的檔案，從 0 開始編號。每個行程一開始都有標準輸入、輸出與錯誤。", facts: () => [['0', 'stdin'], ['1', 'stdout'], ['2', 'stderr']] },
  p_nodes: { text: "三種狀態。每個核心有一個行程在執行；就緒的在等 CPU；阻塞的在等事件。", facts: s => [['now', M.statesAt(at(s, 'k_states')).at]] },
  p_edges: { text: "被排程與被搶先是排程器的動作；阻塞與 I/O 完成則來自程式的請求與裝置的中斷。", facts: () => [["阻塞 → 執行", "絕不直接"]] },
  p_proc: { text: "一個行程走過各個狀態。", facts: s => { const p = M.statesAt(at(s, 'k_states')); return [["狀態", p.at], ['why', M.TOUR[p.k][2]]]; } },
  p_cpuregs: { text: "CPU 的暫存器：切換時存進一個 PCB，並從另一個載入。", facts: s => { const c = M.ctxAt(at(s, 'k_ctx')); return [['phase', c.load > 0.5 ? 'loaded' : c.save > 0.5 ? "已儲存，載入中" : 'saving']]; } },
  p_pcbA: { text: "行程控制區塊：核心暫停此行程、之後再恢復它所需的一切。", facts: () => M.PCB_FIELDS.slice(0, 4).map((f, i) => [i + 1, f]) },
  p_pcbB: { text: "行程 B 的 PCB 裡存著 B 上次被停止時儲存的暫存器。", facts: () => [['pid', M.PCB_B.pid], ["儲存的 pc", M.PCB_B.regs[0]]] },
  p_forkcode: { text: "呼叫一次 fork()，返回兩次：if 把父行程與子行程送往各自的路。", facts: () => [["在父行程中", `fork() = ${M.CHILD}`], ["在子行程中", "fork() = 0"]] },
  p_parent: { text: "父行程在 fork() 之後繼續，得到子行程的 PID。", facts: () => [['PID', M.PARENT], ['x', M.X0]] },
  p_child: { text: "子行程：父行程記憶體、檔案與位置的副本，有自己的 PID。它的更動不會影響父行程。", facts: s => [['PID', M.CHILD], ['x', M.forkAt(at(s, 'k_fork')).child > 0.5 ? M.X0 + 1 : M.X0]] },
  p_shell: { text: "一個 shell：讀取命令、fork、在子行程中 exec、等待它、重複。", facts: s => [['step', M.EXEC_STEPS[M.execAt(at(s, 'k_exec')).k]]] },
  p_lschild: { text: "子行程：exec 前後 PID 相同，但程式不同。", facts: s => [['program', M.execAt(at(s, 'k_exec')).k >= 1 ? 'ls' : "shell（副本）"]] },
  p_zombie: { text: "殭屍行程只保留它的結束狀態，直到父行程 wait 它。", facts: () => [["被回收者", "wait / waitpid"], ["孤兒被收養者", "init（PID 1）或 subreaper"]] },
  p_writer: { text: "ls 把它的檔案清單寫到標準輸出，shell 已把它接到管線。", facts: s => [["狀態", M.pipeAt(at(s, 'k_pipe')).full ? "阻塞：管線已滿" : 'writing']] },
  p_reader: { text: "wc -l 讀取標準輸入（接到管線），並計算行數直到檔案結尾。", facts: s => [["狀態", M.pipeAt(at(s, 'k_pipe')).empty ? "阻塞：管線是空的" : 'reading']] },
  p_pipebuf: { text: "管線：核心中的有界緩衝區。滿了阻塞寫入者；空了阻塞讀取者。", facts: s => [["Linux 預設", `${M.PIPE_BYTES.toLocaleString('en-US')} bytes`], ['figure', `${Math.round(M.pipeAt(at(s, 'k_pipe')).fill)} / ${M.SLOTS} 格`]] },
};
