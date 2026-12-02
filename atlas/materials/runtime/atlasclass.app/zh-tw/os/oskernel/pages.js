// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const code = lines => `<pre class="code">${lines.map(l => l.replace(/&/g, '&amp;').replace(/</g, '&lt;')).join('\n')}</pre>`;
const per = 1000 / M.HZ_CHOICES[0], perMax = 1000 / M.HZ_CHOICES.at(-1);

export const PAGES = [
  {
    kicker: "第 1 章", title: "作業系統在做什麼", sub: "一部機器，許多程式，每個都以為只有自己",
    body: `
      <p class="lede">你的筆電有幾個處理器核心、一份記憶體和一顆磁碟。此刻它正在執行數百個程式。每個程式都寫得像是整部機器都屬於自己。</p>
      <p><b>作業系統</b>讓這件事夠真實。圖中（假設的情況）三個程式輪流使用一顆 CPU，一次一個時間片，快到每個程式看起來都一直在執行。記憶體被切成頁框：核心保留 ${M.MEM.kernel} 個，每個程式各有 ${M.MEM.each} 個，還有 ${M.FREE_FRAMES} 個空閒。目前執行的程式與它的記憶體以紅色亮起。</p>
      <p>這是作業系統三項工作的第一項，也是本書的三個部分：</p>
      <ul>
        <li><b>虛擬化。</b>把一顆 CPU 變成許多顆（行程與排程，第 2 章與第 3 章），把一份記憶體變成許多份私有的記憶體（虛擬記憶體，第 4 章）。</li>
        <li><b>並行。</b>讓許多事同時發生，又不弄壞共用資料：執行緒、鎖、死結（第 5 章）。</li>
        <li><b>持久性。</b>把資料安全地存在比電源活得更久的裝置上：磁碟、檔案、當機復原（第 6 章）。</li>
      </ul>
      <p>做這一切的程式就是<b>核心</b>：作業系統中以完全控制硬體的方式執行的部分。本章談的是它如何保有這份控制權，又不擋住別人的路。</p>`,
    cam: { target: [ST.share, 1.4, 0], az: -6, el: 30, dist: 38 }, lit: 'p_progs', look: {}, scene: 'sc_share',
    fig: "三個程式，一部機器",
  },
  {
    kicker: "1.1 · 保護", title: "使用者模式與核心模式", sub: "CPU 裡的一個位元決定程式碼能做什麼",
    body: `
      <p class="lede">如果任何程式都能為所欲為，一個有錯誤的程式就能抹掉磁碟、讀取別的程式的記憶體，或乾脆永遠不還 CPU。所以由硬體本身劃出一條界線。</p>
      <p>CPU 在兩種<b>模式</b>之一執行。在<b>核心模式</b>下，任何指令都允許。在<b>使用者模式</b>下，<b>特權指令</b>不被允許：它們會</p>
      <ul>${M.PRIV.map(p => `<li>${p};</li>`).join('')}</ul>
      <p>x86 處理器有 ${M.RINGS} 個特權等級，環 0 到 ${M.RINGS - 1}；Linux、Windows 與 macOS 只用兩個，核心用環 ${M.KRING}，程式用環 ${M.URING}。</p>
      <p>使用者模式的程式如果嘗試特權指令，不能執行它。CPU 會改為<b>陷入</b>核心，核心通常會終止該程式（在 Linux 上，是送出 <code>SIGSEGV</code> 或 <code>SIGILL</code> 之類的訊號）。這就是圖的前半部。</p>
      <p>後半部是合法的往下之路：程式用<b>系統呼叫</b>來<b>請求</b>核心。它只能透過核心事先選好的進入點進入核心，核心檢查請求後在核心模式中完成工作，再降回使用者模式。程式可以請求任何事，但自己什麼也做不了。</p>`,
    cam: { target: [ST.modes, 2.2, 0], az: -10, el: 18, dist: 43 }, lit: 'p_wall', look: {}, scene: 'sc_modes',
    fig: "兩種模式，一道門",
  },
  {
    kicker: "1.2 · 系統呼叫", title: "請求核心", sub: "read()，一步一步來",
    body: `
      <p class="lede">程式每次開啟檔案、送出封包、啟動另一個程式或詢問時間，都是在做系統呼叫。這裡是其中一個，在 x86-64 CPU 的 Linux 上的 <code>read</code>。</p>
      ${code(M.CODE.filter(Boolean))}
      <ol>${M.STEPS.map(s => `<li>${s[0].toUpperCase() + s.slice(1)}.</li>`).join('')}</ol>
      <p>程式從不指名核心裡的位址。它指名的是一個<b>編號</b>，由核心的<b>陷阱表</b>（開機時建立，放在核心記憶體中）說明呼叫編號 ${M.READ_NO} 要去哪裡。以下是 Linux x86-64 的一些編號：</p>
      ${tbl(["呼叫編號", 'call'] , M.SYSCALLS.map(([n, c]) => [n, `<code>${c}</code>`]))}
      <p>陷阱會儲存程式的暫存器，讓返回時能原樣還原。處理常式會<b>檢查每個參數</b>（<code>fd</code> 是這個行程已開啟的檔案嗎？<code>buf</code> 是這個行程擁有的記憶體嗎？），因為呼叫者可能有錯誤或有惡意。結果會放在暫存器中傳回：這裡是 <code>n</code>，也就是讀到的位元組數，如果請求全部滿足就是 ${M.WANT}。</p>
      <p><code>printf</code> 或 <code>fopen</code> 之類的函式庫函式不是系統呼叫；它們是一般的程式碼，需要核心時才會做系統呼叫（<code>write</code>、<code>open</code>）。</p>`,
    cam: { target: [ST.syscall - 1.4, 2.4, 0], az: -6, el: 16, dist: 46 }, lit: 'p_table', look: {}, scene: 'sc_syscall',
    fig: "一次系統呼叫",
  },
  {
    kicker: "1.3 · 中斷", title: "把 CPU 拿回來", sub: "計時器與裝置",
    body: `
      <p class="lede">系統呼叫是程式自己選擇進入核心。但卡在無限迴圈裡的程式永遠不會選擇。核心要怎麼把 CPU 拿回來？</p>
      <p>靠<b>計時器中斷</b>。開機時核心會啟動一個硬體計時器，以固定速率中斷 CPU。每次中斷都會儲存正在執行的東西，並跳到核心的處理常式，不管程式當時在做什麼。Linux 編譯時可選擇每秒 ${M.HZ_CHOICES.join(', ').replace(/, (\d+)$/, ' or $1')} 次滴答之一，也就是每 ${per} ms 到每 ${perMax} ms 一次。</p>
      <p>圖中計時器每秒 ${M.HZ} 次，每 ${M.TICK_MS} ms 一次滴答。程式 A 的時間片是 ${M.QUANTUM_TICKS} 次滴答，即 ${M.QUANTUM_MS} ms。每次滴答時，核心執行一下，看到 A 還有時間，就回到 A。在結束時間片的那次滴答，核心會<b>切換</b>到程式 B。這就是<b>搶先</b>：程式在沒有放手的情況下失去 CPU。</p>
      <p>裝置也會中斷。磁碟讀完、網卡收到封包、按下一個鍵：每一個都會引發中斷，核心的處理常式會喚醒在等待的程式。</p>
      ${tbl(["入侵途徑", "原因:", 'example'], [["系統呼叫", "程式，有意為之", "<code>read</code>、<code>fork</code>"], ["例外（錯誤）", "程式，無意中造成", "除以零、不合法的位址"], ['interrupt', "硬體，隨時", "計時器、磁碟、鍵盤"]])}
      <p>這三種是進入核心的僅有途徑。透過它們，核心永遠能把控制權拿回來。</p>`,
    cam: { target: [ST.timer, 1.8, 0], az: -2, el: 10, dist: 54 }, lit: 'p_ticks', look: {}, scene: 'sc_timer',
    fig: "計時器滴答",
  },
  {
    kicker: "1.4 · 開機", title: "從開機到 shell", sub: "每個階段載入下一個",
    body: `
      <p class="lede">電源一開，記憶體是空的，也沒有核心。總得有東西把它載入。</p>
      ${tbl(['stage', "作用"], M.BOOT)}
      <p><b>韌體</b>放在主機板上的一顆晶片裡，所以開機時它就在那裡。現代 PC 上是 <b>UEFI</b>（較舊的 PC 用 BIOS）。它檢查硬體，並在磁碟上找到<b>開機載入程式</b>（許多 Linux 系統用 GRUB），再由它把<b>核心</b>載入記憶體並跳過去執行。</p>
      <p>核心從核心模式開始，並準備好後面各頁所依賴的一切：</p>
      <ul>${M.KERNEL_DOES.map(k => `<li>${k};</li>`).join('')}</ul>
      <p>第一個行程 <b>init</b> 的行程識別碼是 1（在今天大多數 Linux 系統上是 <code>systemd</code>）。它是第一段在使用者模式執行的程式碼，其他所有行程都是它的後代。</p>
      <p>順序很重要。陷阱表與計時器是在任何程式執行<b>之前</b>就安裝好的，所以等到使用者程式碼出現時，核心已經掌握了每一條回來的路。</p>`,
    cam: { target: [ST.boot, 1.6, 0], az: -4, el: 20, dist: 62 }, lit: 'p_stages', look: {}, scene: 'sc_boot',
    fig: "開機順序",
  },
  {
    kicker: "1.5 · 核心設計", title: "單體核心與微核心", sub: "有多少東西該放在核心模式",
    body: `
      <p class="lede">在核心模式中執行的一切，都可能使整部機器當機或被攻破。那麼該放多少東西進去？</p>
      <p><b>單體核心</b>把每項服務都放在核心空間：${M.MONO.join(', ')}。一個請求進入核心一次、返回一次；在內部，各服務像一般函式那樣互相呼叫。它很快，Linux 就是這樣做的（它可以在執行中把驅動程式當作<b>模組</b>載入，但它們仍在核心模式執行）。</p>
      <p><b>微核心</b>在核心模式中只保留最少的部分（${M.MICRO_K.join(', ')}），其餘如 ${M.MICRO_U.join(', ')} 都當作一般的使用者行程來執行，彼此靠傳遞訊息溝通。驅動程式當掉，只是一個可以重新啟動的行程。MINIX 3 與 seL4 是微核心；seL4 的核心有經過機器檢驗的證明，證明它的程式碼符合規格。</p>
      <p>代價是跨越界線。圖中（簡化的路徑）單體核心的一次檔案讀取，跨越使用者與核心的界線 ${M.CROSS_MONO} 次。在微核心中則是 ${M.MESSAGES} 個訊息（應用程式到檔案伺服器、檔案伺服器到驅動程式再回來、檔案伺服器到應用程式），每個都進出核心：共 ${M.CROSS_MICRO} 次跨越。</p>
      <p>真實的系統會把兩者混合。macOS 的核心 XNU 把 Mach 微核心與 BSD 程式碼結合在同一個核心位址空間；Windows 也把大部分服務放在核心模式執行。不論採用哪種設計，本書其餘部分談的都是同樣三項工作：虛擬化、協調、持久化。</p>`,
    cam: { target: [ST.designs, 1.8, 0], az: -4, el: 16, dist: 64 }, lit: 'p_micro', look: {}, scene: 'sc_designs',
    fig: "兩種核心設計",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  p_cpu: { text: "一個 CPU 核心一次執行一條指令流。核心在程式之間快速切換，讓它們看起來同時在執行。", facts: s => [['running', M.PROGS[M.shareAt(at(s, 'k_share')).run]]] },
  p_progs: { text: "三個程式，各自寫得像是擁有整顆 CPU 和全部記憶體。作業系統把兩者都虛擬化。", facts: s => [["目前執行中", M.PROGS[M.shareAt(at(s, 'k_share')).run]], ['waiting', M.PROGS.length - 1]] },
  p_memory: { text: "記憶體分成頁框：先是核心的，然後是每個程式的私有區域。程式不能碰別人的頁框。", facts: () => [['frames', M.MEM.frames], ['kernel', M.MEM.kernel], ["每個程式", M.MEM.each], ['free', M.FREE_FRAMES]] },
  p_disk: { text: "持久性儲存：電源關掉後仍保有資料。程式只能經由核心的檔案系統存取它。", facts: () => [['job', 'persistence']] },
  p_userspace: { text: "使用者模式：只允許一般指令。程式在這裡執行。", facts: () => [["x86 環", M.URING]] },
  p_kernelspace: { text: "核心模式：允許每一種指令，可以存取每個裝置與全部記憶體。", facts: () => [["x86 環", M.KRING]] },
  p_gate: { text: "系統呼叫只能經由核心在開機時選定的進入點進入核心。", facts: () => [["指令（x86-64）", 'syscall']] },
  p_wall: { text: "使用者模式中的特權指令不會被執行：CPU 陷入核心，核心通常會終止該程式。", facts: () => M.PRIV.map((p, i) => [`${i + 1}`, p]) },
  p_prog: { text: "一個使用者程式。它可以請求任何事，但自己不能做任何特權的事。", facts: s => [['mode', M.modesAt(at(s, 'k_modes')).half ? "透過系統呼叫來請求" : "直接嘗試"]] },
  p_code: { text: "一次 read() 呼叫。C 函式庫把呼叫編號放進 rax，參數放進 rdi、rsi、rdx，然後執行 syscall。", facts: () => [["呼叫編號", M.READ_NO], ["要求的位元組數", M.WANT]] },
  p_table: { text: "陷阱表，在開機時填好：每個呼叫編號指向核心中的一個處理常式。", facts: () => M.SYSCALLS.slice(0, 5).map(([n, c]) => [n, c]) },
  p_handler: { text: "處理常式檢查每個參數，在核心模式中完成工作，並把結果留在 rax 供返回使用。", facts: s => [['step', M.STEPS[M.syscallAt(at(s, 'k_syscall')).step]]] },
  p_rdisk: { text: "裝置。只有核心的程式碼能直接和它溝通。", facts: () => [["經由", "read 處理常式"]] },
  p_timeline: { text: "CPU 的時間：先是程式 A，再是程式 B，核心在每次滴答時短暫執行。", facts: s => [['now', `${M.timerAt(at(s, 'k_timer')).ms.toFixed(1)} ms`]] },
  p_ticks: { text: `計時器中斷，圖中每秒 ${M.HZ} 次：每 ${M.TICK_MS} ms 一次，不論程式在做什麼。`, facts: () => [['rate', `${M.HZ} Hz`], ['period', `${M.TICK_MS} ms`], ["Linux 的選擇", M.HZ_CHOICES.join(', ')]] },
  p_runA: { text: `程式 A 保有 CPU 達 ${M.QUANTUM_TICKS} 次滴答，然後核心搶先中斷它，改跑 B。`, facts: () => [["時間片", `${M.QUANTUM_MS} ms`]] },
  p_kblips: { text: "核心的滴答處理常式：計算用掉的時間，若時間片用完就切換程式。", facts: s => [['decision', M.timerAt(at(s, 'k_timer')).ms < M.QUANTUM_MS ? "繼續執行 A" : "切換到 B"]] },
  p_stages: { text: "韌體、開機載入程式、核心、init：每個階段都由前一個載入。", facts: s => [['stage', M.BOOT[M.bootAt(at(s, 'k_boot')).k][0]]] },
  p_kinit: { text: "核心在任何使用者程式碼執行之前，先安裝好讓它自己能回來的途徑（陷阱表、計時器）。", facts: s => [['finished', `${M.bootAt(at(s, 'k_boot')).kern} of ${M.KERNEL_DOES.length}`]] },
  p_mono: { text: "單體：每項服務都在核心空間，直接互相呼叫。很快；但任何地方的錯誤都可能拖垮系統。", facts: () => [["一次讀取的跨越次數", M.CROSS_MONO], ['example', "Linux"]] },
  p_micro: { text: "微核心：服務以使用者行程執行，透過核心訊息溝通。彼此隔離；跨越次數較多。", facts: () => [['messages', M.MESSAGES], ["一次讀取的跨越次數", M.CROSS_MICRO], ['examples', "MINIX 3、seL4"]] },
  p_apps: { text: "應用程式要求讀取一個檔案，兩種設計中的請求相同。", facts: () => [['request', "讀取一個檔案"]] },
};
