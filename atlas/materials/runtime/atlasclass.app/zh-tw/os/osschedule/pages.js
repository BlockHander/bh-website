// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js (simulate() computes every schedule).
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const f1 = x => (Math.round(x * 10) / 10).toString();
const jobs = js => tbl(['job', 'arrives', 'needs'], js.map(j => [j.name, `${j.arrive} ms`, `${j.len} ms`]));
const per = (js, r) => tbl(['job', "首次執行", 'finishes', 'response', 'turnaround'], js.map(j => [j.name, r.first[j.name], r.done[j.name], r.first[j.name] - j.arrive, r.done[j.name] - j.arrive]));
const pct = x => `${(x * 100).toFixed(1)}%`;

export const PAGES = [
  {
    kicker: "第 3 章", title: "CPU 排程", sub: "誰下一個執行，以及如何評斷這個選擇",
    body: `
      <p class="lede">許多行程處於就緒，只有一個核心空閒。<b>排程器</b>挑選哪一個執行。每個選擇都偏袒某個人，所以要先決定什麼叫「好」。</p>
      <p>兩個衡量指標，針對一個抵達、等待、執行然後結束的工作（行程的一段工作量）：</p>
      <ul>
        <li><b>週轉時間</b> = 它結束的時間 − 它抵達的時間。適合批次工作：多久才有結果？</li>
        <li><b>回應時間</b> = 它第一次執行的時間 − 它抵達的時間。適合互動式工作：多久才有反應？</li>
      </ul>
      <p>從最簡單的策略開始：<b>先進先出</b>（FIFO，也叫先到先服務）。圖中三個工作在時間 0 依 A、B、C 的順序抵達（時間以 ms 計，為假設值）：</p>
      ${jobs(M.CONVOY)}
      ${per(M.CONVOY, M.FIFO)}
      <p>平均週轉時間：(${M.CONVOY.map(j => M.FIFO.done[j.name]).join(' + ')}) ÷ 3 = ${f1(M.FIFO_T)} ms。B 與 C 各只需要 ${M.CONVOY[1].len} ms，卻在 A 後面等了 ${M.CONVOY[0].len} ms。這就是<b>護航效應</b>：短工作卡在長工作後面，就像單線道上卡在卡車後面的汽車。</p>`,
    cam: { target: [ST.metrics, 2.6, 0], az: -3, el: 8, dist: 44 }, lit: 'p_fifo0', look: {}, scene: 'sc_metrics',
    fig: "FIFO 與護航效應",
  },
  {
    kicker: "3.1 · SJF", title: "最短工作優先", sub: "同樣的工作，更好的順序",
    body: `
      <p class="lede">如果排程器知道每個工作需要多久，就可以先執行短的。</p>
      <p><b>最短工作優先</b>（SJF）在已抵達的工作中，執行需要時間最少的那個。對同樣三個工作，它依序執行 B、C、A：</p>
      ${per(M.CONVOY, M.SJF)}
      <p>平均週轉時間：(${M.CONVOY.map(j => M.SJF.done[j.name]).join(' + ')}) ÷ 3 = ${f1(M.SJF_T)} ms，FIFO 則是 ${f1(M.FIFO_T)} ms。不論哪種方式，A 都在同一時間結束；B 與 C 不再需要等它。</p>
      <p>當所有工作同時抵達時，SJF 給出可能的最低平均週轉時間：把短工作移到長工作前面，對短工作的好處永遠大於對長工作的傷害。</p>
      <p>有兩個問題。真實的排程器不知道工作會執行多久（只能從過去猜）。而且工作不會全部同時抵達，下一頁會說明。</p>`,
    cam: { target: [ST.sjf, 3.2, 0], az: -3, el: 8, dist: 46 }, lit: 'p_sjf1', look: {}, scene: 'sc_sjf',
    fig: "FIFO 對 SJF",
  },
  {
    kicker: "3.2 · STCF", title: "搶先", sub: "最短剩餘時間優先",
    body: `
      <p class="lede">現在 A 在 0 抵達，B 與 C 在 ${M.LATE[1].arrive} ms 抵達，剛好在 A 開始之後。</p>
      ${jobs(M.LATE)}
      <p>SJF 不會<b>搶先</b>：A 一旦開始執行，就會跑到結束，所以 B 與 C 還是得等。</p>
      ${per(M.LATE, M.SJF_LATE)}
      <p>平均週轉時間 ${f1(M.SJF_LATE_T)} ms：護航效應又回來了。</p>
      <p><b>最短剩餘時間優先</b>（STCF，也叫 shortest remaining time first）在每次有工作抵達時重新決定。在 ${M.LATE[1].arrive} ms 時 A 還需要 ${M.LATE[0].len - M.LATE[1].arrive} ms；B 與 C 各需要 ${M.LATE[1].len}。所以它停下 A，執行 B 與 C，再完成 A：</p>
      ${per(M.LATE, M.STCF)}
      <p>平均週轉時間 ${f1(M.STCF_T)} ms。搶先是第 1 章的計時器中斷才做得到的：排程器可以在工作進行到一半時把 CPU 拿回來。</p>`,
    cam: { target: [ST.stcf, 3.2, 0], az: -3, el: 8, dist: 46 }, lit: 'p_stcf', look: {}, scene: 'sc_stcf',
    fig: "SJF 對 STCF",
  },
  {
    kicker: "3.3 · 輪轉", title: "輪轉", sub: "回應時間，以及它的代價",
    body: `
      <p class="lede">STCF 的週轉時間很棒，回應卻很差：排在短工作後面抵達的工作，要等它們全部結束才輪到。在鍵盤前，這感覺像壞掉了。</p>
      <p><b>輪轉</b>（RR）讓每個就緒的工作執行一個<b>時間片</b>（也叫時間配額），然後換下一個，循環下去。圖中三個各為 ${M.EQUAL[0].len} ms 的相同工作在 0 抵達：</p>
      ${tbl(['', "平均回應", "平均週轉"], [['SJF', `${f1(M.SJF_EQ_R)} ms`, `${f1(M.SJF_EQ_T)} ms`], [`RR，${M.RR_Q} ms 時間片`, `${f1(M.RR_R)} ms`, `${f1(M.RR_T)} ms`]])}
      <p>輪轉讓每個工作幾乎立刻開始（回應 ${f1(M.RR_R)} ms，對照 ${f1(M.SJF_EQ_R)}）。但因為平均分享 CPU，它把每個工作都拉長到接近最後才結束，所以週轉時間較差（${f1(M.RR_T)} ms，對照 ${f1(M.SJF_EQ_T)}）。</p>
      <p>這種取捨很普遍：在短時間內公平的策略，週轉時間較差；週轉時間好的策略，則不公平。</p>
      <p>時間片的長度也有影響。較短的時間片代表回應較好，但環境切換更多，每次都是純粹的額外負擔（第 2 章）。真實的時間片是幾毫秒到幾十毫秒，長到切換的成本只占一小部分時間。</p>`,
    cam: { target: [ST.rr, 3.2, 0], az: -3, el: 8, dist: 46 }, lit: 'p_rr', look: {}, scene: 'sc_rr',
    fig: "SJF 對輪轉",
  },
  {
    kicker: "3.4 · MLFQ", title: "從過去學習", sub: "多層回饋佇列",
    body: `
      <p class="lede">排程器想要 SJF 的週轉時間與輪轉的回應時間，卻不知道任何工作會跑多久。它可以觀察工作的行為並加以調整。</p>
      <p><b>多層回饋佇列</b>（MLFQ）由 Corbató 等人在 1962 年為 CTSS 分時系統首次提出，它維護數個佇列，每個是一個優先權層級。它的規則：</p>
      <ol>${M.RULES.map(r => `<li>${r}</li>`).join('')}</ol>
      <p>圖中（時間片為假設值：從最上層往下是 ${M.LEVELS.map(l => l.q + ' ms').join(', ')}），一個長時間、CPU 密集的工作在每一層都用完整個配額，一路沉到最底層，那裡的時間片最長。互動式工作執行一下就等輸入，所以永遠用不完配額，留在最上層：每當它就緒就能馬上執行。</p>
      <p>規則 4 計算的是在某一層用掉的總時間，而不是工作是否提早讓出 CPU。否則程式可以在時間片結束前剛好讓出，來鑽排程器的漏洞。規則 5，也就是<b>提升</b>（這裡每 ${M.BOOST} ms 一次），讓長工作不會在源源不絕的互動式工作下<b>飢餓</b>，也讓行為改變的工作能爬回來。</p>
      <p>Windows 與 macOS 用這一族的優先權佇列設計來排程。</p>`,
    cam: { target: [ST.mlfq, 2.4, 0], az: -6, el: 16, dist: 38 }, lit: 'p_longjob', look: {}, scene: 'sc_mlfq',
    fig: "多層回饋佇列",
  },
  {
    kicker: "3.5 · 公平分享", title: "比例分享", sub: "樂透彩票與 Linux 的權重",
    body: `
      <p class="lede">另一種目標：不求週轉或回應時間快，而是讓每個工作得到固定的 CPU <b>份額</b>。</p>
      <p><b>樂透排程</b>（Waldspurger 與 Weihl，1994）給每個工作一些彩票。每個時間片，排程器隨機抽一張彩票，持有者執行。圖中 A 有 ${M.TICKETS.A} 張，B 有 ${M.TICKETS.B} 張，所以 A 應該得到 ${M.TICKETS.A} ÷ ${M.TOTAL} = ${M.TICKETS.A}% 的時間片。</p>
      <p>在圖中的 ${M.DRAWS} 次抽籤裡，A 贏了 ${M.winsA(M.DRAWS)} 次（${Math.round(M.winsA(M.DRAWS) / M.DRAWS * 100)}%），不剛好是 ${M.TICKETS.A}%：隨機性只有在長期才公平。不過它很簡單：不必保存歷史，新工作只要拿到彩票就行。</p>
      <p>Linux 去掉了隨機性。它對一般行程的排程器（2007 年的完全公平排程器，在 2023 年的 Linux 6.6 被 EEVDF 取代）追蹤每個行程用了多少 CPU 時間，以<b>權重</b>調整比例，並執行落後最多的那個。權重來自行程的 <b>nice</b> 值，從 −20（最多 CPU）到 19（最少）：</p>
      ${tbl(['nice', '−10', '−5', '0', '1', '5', '10'], [['weight', ...['-10', '-5', 0, 1, 5, 10].map(k => M.WEIGHT[k].toLocaleString('en-US'))]])}
      <p>nice 每差一級，權重約變 1.25 倍。份額就是行程權重除以總權重：兩個忙碌的行程，nice 0 與 nice 5，分別得到 ${M.WEIGHT[0]} ÷ (${M.WEIGHT[0]} + ${M.WEIGHT[5]}) = ${pct(M.cpuShare(0, 5))} 與 ${pct(1 - M.cpuShare(0, 5))} 個核心，接近樂透的 75 比 25，而且不靠運氣。</p>`,
    cam: { target: [ST.share + 0.4, 2.0, 0], az: -3, el: 10, dist: 46 }, lit: 'p_tickets', look: {}, scene: 'sc_share',
    fig: "一場樂透",
  },
];

const at = (s, k) => M.T(s, k);
const now = (s, k, end) => M.sweep(at(s, k), M.RUN[k], end).now.toFixed(0);
export const PLATES = {
  p_fifo0: { text: "FIFO 依抵達順序執行工作。長工作排在前面，會讓短工作等待。", facts: s => [['time', `${now(s, 'k_metrics', 120)} ms`], ["平均週轉", `${f1(M.FIFO_T)} ms`]] },
  p_metric0: { text: "週轉：結束 − 抵達。回應：首次執行 − 抵達。", facts: () => M.CONVOY.map(j => [j.name, `${M.FIFO.done[j.name] - j.arrive} ms`]) },
  p_fifo1: { text: "護航效應中的 FIFO：B 與 C 在 A 後面等待。", facts: () => [["平均週轉", `${f1(M.FIFO_T)} ms`]] },
  p_sjf1: { text: "SJF 先執行已抵達的最短工作：B、C，然後是 A。", facts: () => [["平均週轉", `${f1(M.SJF_T)} ms`]] },
  p_sjf2: { text: "SJF 從不搶先：已在執行的 A 先結束，即使 B 與 C 比較短。", facts: () => [["平均週轉", `${f1(M.SJF_LATE_T)} ms`]] },
  p_stcf: { text: "STCF 在每次抵達時重新決定，並為了較短的工作搶先 A。", facts: () => [["平均週轉", `${f1(M.STCF_T)} ms`], ["A 被搶先於", `${M.LATE[1].arrive} ms`]] },
  p_arrive: { text: "B 與 C 在 A 執行時抵達。", facts: () => [['arrival', `${M.LATE[1].arrive} ms`]] },
  p_sjf3: { text: "SJF 處理相同的工作：每個依序執行到完成。", facts: () => [["平均回應", `${f1(M.SJF_EQ_R)} ms`], ["平均週轉", `${f1(M.SJF_EQ_T)} ms`]] },
  p_rr: { text: `時間片為 ${M.RR_Q} ms 的輪轉：每個工作都立刻開始，每個工作都很晚才結束。`, facts: () => [["平均回應", `${f1(M.RR_R)} ms`], ["平均週轉", `${f1(M.RR_T)} ms`]] },
  p_queues: { text: "優先權層級：較高層先執行；較低層的時間片較長。", facts: () => M.LEVELS.map((l, i) => [`Q${M.LEVELS.length - 1 - i}`, `${l.q} ms`]) },
  p_longjob: { text: "CPU 密集的工作在每一層都用完整個配額，並往下移。", facts: s => [['level', `Q${M.LEVELS.length - 1 - M.mlfqAt(at(s, 'k_mlfq')).long}`]] },
  p_interactive: { text: "互動式工作在配額用完前就讓出 CPU 去等輸入，所以留在最上層。", facts: () => [['level', `Q${M.LEVELS.length - 1}`]] },
  p_boost: { text: "優先權提升：每個工作回到最上層，所以沒有工作會飢餓。", facts: () => [['period', `${M.BOOST} ms`]] },
  p_tickets: { text: "彩票：每個時間片交給隨機抽中彩票的持有者。", facts: () => [['A', M.TICKETS.A], ['B', M.TICKETS.B]] },
  p_tally: { text: "目前的抽籤結果。份額要到長期才會趨近 75%。", facts: s => { const p = M.shareAt(at(s, 'k_share')); return [['draws', p.n], ["A 贏的次數", p.a]]; } },
};
