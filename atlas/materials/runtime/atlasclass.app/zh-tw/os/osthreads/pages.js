// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const code = lines => `<pre class="code">${lines.map(l => l.replace(/&/g, '&amp;').replace(/</g, '&lt;')).join('\n')}</pre>`;
const n = x => x.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "第 5 章", title: "並行", sub: "執行緒：一個行程中的多條控制流程",
    body: `
      <p class="lede">網頁伺服器同時處理數千個請求；遊戲一邊繪圖，一邊模擬物理。同時做好幾件事的一種方法是用好幾個行程。通常更好的做法是在一個行程內放好幾個<b>執行緒</b>。</p>
      <p>執行緒是一條控制流程：有自己的程式計數器、暫存器與堆疊。同一行程的執行緒共用其他的一切：</p>
      ${tbl(["所有執行緒共用", "每個執行緒各自擁有"], [[M.SHARED.join(', '), M.OWN.join(', ')]])}
      <p>共用就是重點所在。執行緒只要讀寫同樣的變數就能交換資料，中間不需要核心；而在有多個核心的機器上，它們真的同時執行（圖中是每個核心一個）。</p>
      <p>這也是危險所在。當兩個執行緒同時使用相同的資料時，結果可能取決於它們的指令究竟如何交錯，而這是程式設計師與程式都無法控制的：排程器可以在任何一條指令之後切換執行緒。</p>
      <p>在 Linux 與 macOS 上，程式用 POSIX 執行緒（<code>pthread_create</code>）建立執行緒；執行緒結束後用 <code>pthread_join</code> 收取，就像子行程用 <code>wait</code> 收取一樣。</p>`,
    cam: { target: [ST.threads + 0.8, 2.4, 0], az: -18, el: 14, dist: 32 }, lit: 'p_stacks', look: {}, scene: 'sc_threads',
    fig: "兩個執行緒，一個位址空間",
  },
  {
    kicker: "5.1 · 競爭", title: "競爭條件", sub: "counter = counter + 1 是三條指令",
    body: `
      <p class="lede">兩個執行緒各自對一個共用的計數器加 1。它從 ${M.START} 開始。結果應該是 ${M.WANT}。</p>
      <p>在 x86 上，編譯器把 <code>counter = counter + 1</code> 變成三條指令：把計數器載入暫存器、加 1、再存回去。</p>
      ${code(M.ASM)}
      <p>圖中跑的是其中一種交錯方式。執行緒 1 在它執行完加法之後、儲存之前被切換出去（計時器中斷）：</p>
      ${tbl(['step', 'thread', 'instruction', "eax (1)", "eax (2)", 'counter'], M.STEPS.map((st, i) => [i + 1, st.th, `<code>${M.ASM[st.ins]}</code>`, st.eax1 ?? '—', st.eax2 ?? '—', st.mem]))}
      <p>兩個執行緒都讀到 ${M.START}，都算出 ${M.START + 1}，都存入 ${M.START + 1}。計數器最後是 ${M.FINAL}：遺失了一次更新。</p>
      <p>這就是<b>競爭條件</b>：結果取決於時間先後。碰觸共用計數器的那段程式碼是<b>臨界區</b>，它需要<b>互斥</b>：同一時間最多只有一個執行緒在裡面。</p>
      <p>讓兩個執行緒各加 1 一百萬次，總數常常遠低於 ${n(2 * M.LOOP)}，而且每次執行都不一樣。只在有時出現、用除錯器一看就消失的錯誤，正是競爭的特徵。</p>`,
    cam: { target: [ST.race - 2.0, 2.2, 0], az: -4, el: 10, dist: 42 }, lit: 'p_counter', look: {}, scene: 'sc_race',
    fig: "遺失了一次更新",
  },
  {
    kicker: "5.2 · 鎖", title: "鎖", sub: "一次只有一個執行緒在臨界區",
    body: `
      <p class="lede"><b>鎖</b>（或互斥鎖）是一個變數，不是空閒就是被持有。執行緒在進入臨界區前呼叫 <code>lock()</code>，離開後呼叫 <code>unlock()</code>；當一個執行緒持有鎖時，其他呼叫 <code>lock()</code> 的執行緒都要等待。</p>
      ${code(['pthread_mutex_lock(&m);', "counter = counter + 1;    // the critical section", 'pthread_mutex_unlock(&m);'])}
      <p>鎖不能只靠一般的載入與儲存來建造：「檢查旗標，再設定它」本身就是一個競爭，因為兩個執行緒可能都看到它是空閒的。硬體提供一種<b>原子</b>指令，能在一個不可分割的步驟中讀取並寫入。<b>test-and-set</b>（一種原子交換，x86 上是 <code>xchg</code>）存入新值並傳回舊值：</p>
      ${code(M.TAS)}
      <p>如果 <code>TestAndSet</code> 傳回 0，鎖原本是空閒的，這個執行緒現在持有它。如果傳回 1，表示別人持有，執行緒就再試一次。圖中執行緒 A 持有鎖；B 抵達後<b>自旋</b>；A 解鎖時，B 的下一次 test-and-set 就進得去。</p>
      <p>自旋鎖是正確的，但可能把一整個時間片都浪費在自旋上，特別是在單一核心上，持有者根本沒辦法執行去釋放它。真實的互斥鎖先短暫自旋，然後請核心讓執行緒睡眠，直到鎖空閒為止（在 Linux 上用 <code>futex</code> 系統呼叫）。</p>
      <p>好的鎖要有互斥、<b>公平</b>（沒有執行緒永遠等下去）與低額外負擔。</p>`,
    cam: { target: [ST.lock - 1.8, 3.0, 0], az: -6, el: 8, dist: 42 }, lit: 'p_lockflag', look: {}, scene: 'sc_lock',
    fig: "一把自旋鎖",
  },
  {
    kicker: "5.3 · 條件變數", title: "等待一個條件", sub: "有界緩衝區",
    body: `
      <p class="lede">鎖能阻止執行緒同時執行。但執行緒常常還需要等到某件事成真：緩衝區有空位、資料到了。</p>
      <p>典型的例子是<b>有界緩衝區</b>，也就是生產者與消費者問題：一個執行緒把項目放進固定大小的緩衝區（圖中有 ${M.SLOTS} 格），另一個把它們取出來。管線（第 2 章）就是一個例子。</p>
      <p><b>條件變數</b>是一個由睡眠中的執行緒組成的佇列。<code>wait(&amp;cv, &amp;m)</code> 以不可分割的方式釋放鎖 <code>m</code> 並進入睡眠，返回之前再重新取得鎖；<code>signal(&amp;cv)</code> 喚醒一個睡眠中的執行緒。用兩個條件變數 <code>notFull</code> 與 <code>notEmpty</code>：</p>
      ${code(M.PC_CODE)}
      <p><code>get()</code> 是鏡像：當 <code>count == 0</code> 時在 <code>notEmpty</code> 上等待，取出一個項目，再對 <code>notFull</code> 發出 signal。</p>
      <p>每個正確的版本都遵守兩條規則：</p>
      <ul>
        <li>檢查與更改 <code>count</code> 時要<b>持有鎖</b>；條件本身也是共用資料。</li>
        <li><b>用 <code>while</code> 檢查，不要用 <code>if</code>。</b>signal 只說明條件在某個時刻曾經成立。等被喚醒的執行緒再次拿到鎖時，別的執行緒可能已經把那一格拿走了，所以必須再檢查一次。</li>
      </ul>
      <p>圖中生產者把緩衝區填滿，在 <code>notFull</code> 上睡眠；消費者把它清空，邊清邊發出 signal，並在緩衝區空了時於 <code>notEmpty</code> 上睡眠。睡眠中的執行緒不占用 CPU，和自旋的不同。</p>`,
    cam: { target: [ST.cv, 2.2, 0], az: -4, el: 12, dist: 36 }, lit: 'p_buffer', look: {}, scene: 'sc_cv',
    fig: "一個有界緩衝區",
  },
  {
    kicker: "5.4 · 號誌", title: "號誌", sub: "一個能讓執行緒等待的計數器",
    body: `
      <p class="lede">Dijkstra 的<b>號誌</b>（1960 年代）把鎖與條件包進一個整數與兩個操作裡。</p>
      <ul>
        <li><code>sem_wait(&amp;s)</code>（Dijkstra 的 P）：把 <code>s</code> 減 1；如果現在是負的，就睡眠。</li>
        <li><code>sem_post(&amp;s)</code>（V）：把 <code>s</code> 加 1；如果有執行緒在睡眠，就喚醒一個。</li>
      </ul>
      <p>它的初始值說明了它的用途：</p>
      ${tbl(["初始值", 'use', "意義"], [['1', "一把鎖", "一次只有一個執行緒進入"], ['0', 'ordering', "等另一個執行緒 post：「B 在 A 之後」"], ['N', "N 份資源", "最多 N 個執行緒同時使用"]])}
      <p>圖中號誌從 ${M.SEM0} 開始，代表 ${M.SEM0} 條資料庫連線，${M.WORKERS} 個執行緒每個時間步抵達一個，各持有連線 ${M.HOLD} 步。前 ${M.SEM0} 個立刻進去。第 4 個與第 5 個會在 <code>sem_wait</code> 中阻塞，直到某次 <code>sem_post</code> 釋出一條連線：</p>
      ${tbl(['thread', ...Array.from({ length: M.WORKERS }, (_, i) => i + 1)], [['arrives', ...M.SEMT.start.map((_, i) => i)], ["取得一條連線", ...M.SEMT.start], ['waits', ...M.SEMT.start.map((b, i) => b - i)]])}
      <p>有界緩衝區可以用三個號誌寫成：<code>empty</code>（從 ${M.SLOTS} 開始，空位）、<code>full</code>（從 0 開始，已填的格子）與一把鎖（從 1 開始）。</p>`,
    cam: { target: [ST.sem - 1.6, 2.8, 0], az: -3, el: 8, dist: 44 }, lit: 'p_semval', look: {}, scene: 'sc_sem',
    fig: "容量為三的號誌",
  },
  {
    kicker: "5.5 · 死結", title: "死結", sub: "每個都在等每個",
    body: `
      <p class="lede">執行緒 1 持有鎖 L1，想要 L2。執行緒 2 持有 L2，想要 L1。兩者都動不了，永遠如此。</p>
      ${code(M.DEAD_CODE.flat())}
      <p>這只在不幸的交錯下才會發生：如果執行緒 1 在執行緒 2 開始之前就拿到兩把鎖，一切都沒事。這讓死結在測試中很少見，在正式環境中卻是真的。</p>
      <p>Coffman、Elphick 與 Shoshani（1971）證明，死結需要以下四個條件同時成立：</p>
      ${tbl(['condition', 'meaning'], M.COFFMAN)}
      <p>所以只要消除其中任何一個，就能預防死結。最實際的目標是第四個：把鎖排成<b>全序</b>，並讓每個執行緒都依此順序取鎖。圖的後半部兩個執行緒都先鎖 L1；執行緒 2 單純等 L1，執行緒 1 拿到兩把鎖，完成後釋放，就不會形成環。（大型程式會以規則為鎖排序，例如依記憶體位址。）</p>
      <p>其他補救方式：在另一把鎖的保護下一次取得所有的鎖（打破持有並等待），或用 <code>trylock</code> 並退讓，下一把鎖忙碌時就釋放手上已持有的（打破不可搶奪，但有<b>活結</b>的風險：執行緒們不斷同步地退讓）。有些系統則改為偵測環並恢復，例如資料庫中止一筆交易。</p>`,
    cam: { target: [ST.dead - 1.0, 1.6, 0], az: -4, el: 34, dist: 34 }, lit: 'p_cycle', look: {}, scene: 'sc_dead',
    fig: "一個死結，與一個修正",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  p_shared: { text: "程式碼、全域變數、堆積與開啟的檔案由行程的每個執行緒共用。", facts: () => M.SHARED.map((x, i) => [i + 1, x]) },
  p_stacks: { text: "每個執行緒各有自己的堆疊，放自己的呼叫與區域變數。", facts: () => [['threads', 2], ['stacks', 2]] },
  p_twopcs: { text: "兩個執行緒，這裡在兩個核心上，各有自己的程式計數器與暫存器。", facts: () => M.OWN.map((x, i) => [i + 1, x]) },
  p_t1: { text: "執行緒 1 的遞增：載入、相加、儲存。", facts: s => { const k = M.raceAt(at(s, 'k_race')).k; const st = M.STEPS[k - 1]; return [['eax', st?.eax1 ?? '—']]; } },
  p_t2: { text: "執行緒 2 的遞增：同樣三條指令。", facts: s => { const k = M.raceAt(at(s, 'k_race')).k; const st = M.STEPS[k - 1]; return [['eax', st?.eax2 ?? '—']]; } },
  p_counter: { text: "共用的計數器。每個執行緒都在對方儲存之前載入了它，所以遺失了一次遞增。", facts: s => { const k = M.raceAt(at(s, 'k_race')).k; return [['value', k ? M.STEPS[k - 1].mem : M.START], ["應為", M.WANT]]; } },
  p_csec: { text: "臨界區：只有鎖的持有者能在裡面。", facts: s => [['inside', M.holder(M.lockAt(at(s, 'k_lock'))) ?? 'nobody']] },
  p_lockflag: { text: "鎖的旗標。test-and-set 讀取它，並在一個原子步驟中把它設為 1。", facts: s => [['flag', M.holder(M.lockAt(at(s, 'k_lock'))) ? 1 : 0]] },
  p_tascode: { text: "一把自旋鎖：在 test-and-set 上迴圈，直到它傳回 0。", facts: () => [["x86 指令", 'xchg']] },
  p_buffer: { text: "有界緩衝區：count 說明有多少格是滿的。", facts: s => [['count', Math.round(M.cvAt(at(s, 'k_cv')).n)], ['slots', M.SLOTS]] },
  p_producer: { text: "緩衝區滿時，生產者在 notFull 上睡眠。", facts: s => [["狀態", M.cvAt(at(s, 'k_cv')).full ? 'asleep' : 'producing']] },
  p_consumer: { text: "緩衝區空時，消費者在 notEmpty 上睡眠。", facts: s => [["狀態", M.cvAt(at(s, 'k_cv')).empty ? 'asleep' : 'consuming']] },
  p_putcode: { text: "put()：等待寫在 while 迴圈裡，並在鎖的保護下。", facts: () => [['wakes', 'notEmpty']] },
  p_semval: { text: "號誌的值：空閒的連線數。sem_wait 取走一條，否則阻塞；sem_post 還回一條。", facts: s => [['value', M.semValue(M.semAt(at(s, 'k_sem')).beat)]] },
  p_workers: { text: "五個執行緒共用三條連線：兩個必須等待。", facts: () => M.SEMT.start.map((b, i) => [`thread ${i + 1}`, `waits ${b - i}`]) },
  p_locks: { text: "兩把鎖，每把最多由一個執行緒持有。", facts: () => [['locks', 2]] },
  p_dthreads: { text: "兩個執行緒，各自需要兩把鎖。", facts: s => [['order', M.deadAt(at(s, 'k_dead')).half ? "都先鎖 L1" : 'opposite']] },
  p_cycle: { text: "持有並等待。其中出現環就是死結。", facts: s => [['cycle', M.deadAt(at(s, 'k_dead')).half ? 'none' : 'yes']] },
};
