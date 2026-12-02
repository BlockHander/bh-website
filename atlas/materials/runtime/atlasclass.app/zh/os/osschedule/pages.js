// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js (simulate() computes every schedule).
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const f1 = x => (Math.round(x * 10) / 10).toString();
const jobs = js => tbl(['job', 'arrives', 'needs'], js.map(j => [j.name, `${j.arrive} ms`, `${j.len} ms`]));
const per = (js, r) => tbl(['job', "最先运行", 'finishes', 'response', 'turnaround'], js.map(j => [j.name, r.first[j.name], r.done[j.name], r.first[j.name] - j.arrive, r.done[j.name] - j.arrive]));
const pct = x => `${(x * 100).toFixed(1)}%`;

export const PAGES = [
  {
    kicker: "第 3 章", title: "CPU 调度", sub: "下一个运行谁,以及如何评价这个选择",
    body: `
      <p class="lede">许多进程处于就绪状态,而只有一个核空闲。<b>调度程序</b>决定让哪一个运行。每个选择都会偏向某个进程,所以先要确定什么算“好”。</p>
      <p>对于一个作业(进程的一段工作突发),它到达、等待、运行、结束,有 2 个衡量标准:</p>
      <ul>
        <li><b>周转时间</b> = 它结束的时间 − 它到达的时间。适合批处理:多久才能得到结果?</li>
        <li><b>响应时间</b> = 它第一次运行的时间 − 它到达的时间。适合交互式工作:多久才会有反应?</li>
      </ul>
      <p>从最简单的策略开始,<b>先进先出</b>(FIFO,也叫先来先服务)。图中 3 个作业在时间 0 到达,顺序是 A、B、C(时间单位为 ms,为假设值):</p>
      ${jobs(M.CONVOY)}
      ${per(M.CONVOY, M.FIFO)}
      <p>平均周转时间:(${M.CONVOY.map(j => M.FIFO.done[j.name]).join(' + ')}) ÷ 3 = ${f1(M.FIFO_T)} ms。B 和 C 各自只需要 ${M.CONVOY[1].len} ms,却要在 A 后面等 ${M.CONVOY[0].len} ms。这就是<b>护航效应</b>:短作业被堵在长作业后面,就像单车道公路上卡车后面的汽车。</p>`,
    cam: { target: [ST.metrics, 2.6, 0], az: -3, el: 8, dist: 44 }, lit: 'p_fifo0', look: {}, scene: 'sc_metrics',
    fig: "FIFO 和护航效应",
  },
  {
    kicker: "3.1 · SJF", title: "最短作业优先", sub: "同样的作业,更好的顺序",
    body: `
      <p class="lede">如果调度程序知道每个作业需要多长时间,它就可以先运行短的作业。</p>
      <p><b>最短作业优先</b>(SJF)在已到达的作业中,运行所需时间最短的那个。对同样的 3 个作业,它先运行 B,再运行 C,最后运行 A:</p>
      ${per(M.CONVOY, M.SJF)}
      <p>平均周转时间:(${M.CONVOY.map(j => M.SJF.done[j.name]).join(' + ')}) ÷ 3 = ${f1(M.SJF_T)} ms,而 FIFO 是 ${f1(M.FIFO_T)} ms。不管哪种方式,A 的结束时间都一样;B 和 C 不再需要等它。</p>
      <p>当所有作业同时到达时,SJF 给出可能的最低平均周转时间:把短作业挪到长作业前面,对短作业的好处总是大于对长作业造成的损失。</p>
      <p>有 2 个问题。真实的调度程序并不知道一个作业会运行多久(只能根据过去来猜)。而且作业不会同时到达,下一页会讲到这一点。</p>`,
    cam: { target: [ST.sjf, 3.2, 0], az: -3, el: 8, dist: 46 }, lit: 'p_sjf1', look: {}, scene: 'sc_sjf',
    fig: "FIFO 对比 SJF",
  },
  {
    kicker: "3.2 · STCF", title: "抢占", sub: "最短剩余时间优先",
    body: `
      <p class="lede">现在 A 在 0 时刻到达,B 和 C 在 ${M.LATE[1].arrive} ms 到达,正好是 A 开始运行之后。</p>
      ${jobs(M.LATE)}
      <p>SJF 不会<b>抢占</b>:A 一旦开始运行,就会一直运行到结束,所以 B 和 C 还是要等。</p>
      ${per(M.LATE, M.SJF_LATE)}
      <p>平均周转时间 ${f1(M.SJF_LATE_T)} ms:护航效应又回来了。</p>
      <p><b>最短剩余时间优先</b>(STCF,也叫最短剩余时间优先调度)每当有作业到达就重新决定。在 ${M.LATE[1].arrive} ms 时,A 还需要 ${M.LATE[0].len - M.LATE[1].arrive} ms;B 和 C 各需要 ${M.LATE[1].len} ms。所以它停掉 A,先运行 B 和 C,再完成 A:</p>
      ${per(M.LATE, M.STCF)}
      <p>平均周转时间 ${f1(M.STCF_T)} ms。抢占之所以能做到,靠的是第 1 章的时钟中断:调度程序可以在一个作业运行到一半时把 CPU 收回来。</p>`,
    cam: { target: [ST.stcf, 3.2, 0], az: -3, el: 8, dist: 46 }, lit: 'p_stcf', look: {}, scene: 'sc_stcf',
    fig: "SJF 对比 STCF",
  },
  {
    kicker: "3.3 · 轮转调度", title: "轮转调度", sub: "响应时间,以及它的代价",
    body: `
      <p class="lede">STCF 的周转时间很出色,响应却很差:排在短作业后面到达的作业,要一直等到它们全部结束。对着键盘操作时,这会让人觉得系统坏了。</p>
      <p><b>轮转调度</b>(RR)让每个就绪的作业运行一个<b>时间片</b>(也叫时间量子),然后换下一个,循环往复。图中 3 个相同的作业各需 ${M.EQUAL[0].len} ms,在 0 时刻到达:</p>
      ${tbl(['', "平均响应时间", "平均周转时间"], [['SJF', `${f1(M.SJF_EQ_R)} ms`, `${f1(M.SJF_EQ_T)} ms`], [`RR,${M.RR_Q} ms 的时间片`, `${f1(M.RR_R)} ms`, `${f1(M.RR_T)} ms`]])}
      <p>轮转调度让每个作业几乎立刻开始运行(响应时间 ${f1(M.RR_R)} ms,对比 ${f1(M.SJF_EQ_R)})。但由于它平均地分享 CPU,每个作业都被拖到接近最后才完成,所以周转时间更差(${f1(M.RR_T)} ms,对比 ${f1(M.SJF_EQ_T)})。</p>
      <p>这种取舍是普遍的:在短时间内公平的策略,周转时间就差;周转时间好的策略,就不公平。</p>
      <p>时间片的长度也很重要。时间片越短,响应越好,但上下文切换越多,而每次切换都是纯粹的开销(第 2 章)。真实的时间片是几毫秒到几十毫秒,长到切换的代价只占时间的一小部分。</p>`,
    cam: { target: [ST.rr, 3.2, 0], az: -3, el: 8, dist: 46 }, lit: 'p_rr', look: {}, scene: 'sc_rr',
    fig: "SJF 对比轮转调度",
  },
  {
    kicker: "3.4 · MLFQ", title: "从过去学习", sub: "多级反馈队列",
    body: `
      <p class="lede">调度程序想要 SJF 的周转时间和轮转调度的响应时间,又不知道任何作业会运行多久。它可以观察作业的行为并随之调整。</p>
      <p><b>多级反馈队列</b>(MLFQ)由 Corbató 等人于 1962 年为 CTSS 分时系统首次提出,它维护若干个队列,每个队列是一个优先级。它的规则:</p>
      <ol>${M.RULES.map(r => `<li>${r}</li>`).join('')}</ol>
      <p>图中(时间片为假设值:从最高一级往下依次为 ${M.LEVELS.map(l => l.q + ' ms').join(', ')}),一个长时间运行的 CPU 密集型作业在每一级都用完全部时间配额,于是一路下沉到最底层,那里的时间片最长。交互型作业只运行一会儿,就去等待输入,所以它从不用完自己的配额,一直留在最上层:只要它就绪,就能立刻运行。</p>
      <p>规则 4 统计的是在某一级上用掉的总时间,而不是作业是否提前放弃了 CPU。否则,程序可以在时间片快结束之前主动让出 CPU,来愚弄调度程序。规则 5,即<b>提升</b>(这里每 ${M.BOOST} ms 一次),使长作业不会在源源不断的交互型作业面前<b>饥饿</b>,也让行为发生了变化的作业能够升回去。</p>
      <p>Windows 和 macOS 的调度采用的就是这一类优先级队列设计。</p>`,
    cam: { target: [ST.mlfq, 2.4, 0], az: -6, el: 16, dist: 38 }, lit: 'p_longjob', look: {}, scene: 'sc_mlfq',
    fig: "一个多级反馈队列",
  },
  {
    kicker: "3.5 · 公平共享", title: "按比例共享", sub: "彩票和 Linux 的权重",
    body: `
      <p class="lede">另一种目标:不是追求快的周转时间或响应时间,而是让每个作业得到事先规定的 CPU <b>份额</b>。</p>
      <p><b>彩票调度</b>(Waldspurger 和 Weihl,1994)给每个作业发彩票。每个时间片,调度程序随机抽出一张彩票,持有者运行。图中 A 有 ${M.TICKETS.A} 张彩票,B 有 ${M.TICKETS.B} 张,所以 A 应该得到 ${M.TICKETS.A} ÷ ${M.TOTAL} = ${M.TICKETS.A}% 的时间片。</p>
      <p>在图中的 ${M.DRAWS} 次抽签里,A 赢了 ${M.winsA(M.DRAWS)} 次(${Math.round(M.winsA(M.DRAWS) / M.DRAWS * 100)}%),并不恰好是 ${M.TICKETS.A}%:随机只有在长期上才是公平的。不过它很简单:不用保存历史,新作业只要分到彩票就行。</p>
      <p>Linux 去掉了随机性。它为普通进程使用的调度程序(2007 年的完全公平调度器,在 2023 年的 Linux 6.6 中被 EEVDF 取代)记录每个进程已经用了多少 CPU 时间,按<b>权重</b>折算,然后运行落后最多的那个进程。权重来自进程的 <b>nice</b> 值,范围从 −20(CPU 最多)到 19(最少):</p>
      ${tbl(['nice', '−10', '−5', '0', '1', '5', '10'], [['weight', ...['-10', '-5', 0, 1, 5, 10].map(k => M.WEIGHT[k].toLocaleString('en-US'))]])}
      <p>nice 每变化一级,权重大约变化 1.25 倍。份额是一个进程的权重占总权重的比例:nice 为 0 和 nice 为 5 的 2 个繁忙进程,分别得到 ${M.WEIGHT[0]} ÷ (${M.WEIGHT[0]} + ${M.WEIGHT[5]}) = ${pct(M.cpuShare(0, 5))} 和 ${pct(1 - M.cpuShare(0, 5))} 个核,接近彩票调度的 75 比 25,而且不靠运气。</p>`,
    cam: { target: [ST.share + 0.4, 2.0, 0], az: -3, el: 10, dist: 46 }, lit: 'p_tickets', look: {}, scene: 'sc_share',
    fig: "一次彩票抽签",
  },
];

const at = (s, k) => M.T(s, k);
const now = (s, k, end) => M.sweep(at(s, k), M.RUN[k], end).now.toFixed(0);
export const PLATES = {
  p_fifo0: { text: "FIFO 按作业到达的顺序运行。长作业排在前面,就会让短作业等待。", facts: s => [['time', `${now(s, 'k_metrics', 120)} ms`], ["平均周转时间", `${f1(M.FIFO_T)} ms`]] },
  p_metric0: { text: "周转时间:结束 − 到达。响应时间:第一次运行 − 到达。", facts: () => M.CONVOY.map(j => [j.name, `${M.FIFO.done[j.name] - j.arrive} ms`]) },
  p_fifo1: { text: "护航场景下的 FIFO:B 和 C 在 A 后面等待。", facts: () => [["平均周转时间", `${f1(M.FIFO_T)} ms`]] },
  p_sjf1: { text: "SJF 先运行已到达的最短作业:B、C,然后是 A。", facts: () => [["平均周转时间", `${f1(M.SJF_T)} ms`]] },
  p_sjf2: { text: "SJF 从不抢占:已经在运行的 A 先结束,尽管 B 和 C 更短。", facts: () => [["平均周转时间", `${f1(M.SJF_LATE_T)} ms`]] },
  p_stcf: { text: "STCF 在每次有作业到达时重新决定,并为了更短的作业抢占 A。", facts: () => [["平均周转时间", `${f1(M.STCF_T)} ms`], ["A 被抢占于", `${M.LATE[1].arrive} ms`]] },
  p_arrive: { text: "B 和 C 在 A 运行时到达。", facts: () => [['arrival', `${M.LATE[1].arrive} ms`]] },
  p_sjf3: { text: "SJF 处理相同的作业:每个作业依次运行到完成。", facts: () => [["平均响应时间", `${f1(M.SJF_EQ_R)} ms`], ["平均周转时间", `${f1(M.SJF_EQ_T)} ms`]] },
  p_rr: { text: `时间片为 ${M.RR_Q} ms 的轮转调度:每个作业都立刻开始,每个作业都很晚才结束。`, facts: () => [["平均响应时间", `${f1(M.RR_R)} ms`], ["平均周转时间", `${f1(M.RR_T)} ms`]] },
  p_queues: { text: "优先级:高的级别先运行;低的级别时间片更长。", facts: () => M.LEVELS.map((l, i) => [`Q${M.LEVELS.length - 1 - i}`, `${l.q} ms`]) },
  p_longjob: { text: "CPU 密集型作业在每一级都用完全部配额,然后下移。", facts: s => [['level', `Q${M.LEVELS.length - 1 - M.mlfqAt(at(s, 'k_mlfq')).long}`]] },
  p_interactive: { text: "交互型作业在配额用完之前就让出 CPU 去等待输入,所以它留在最上层。", facts: () => [['level', `Q${M.LEVELS.length - 1}`]] },
  p_boost: { text: "优先级提升:所有作业回到最上层,这样没有作业会饥饿。", facts: () => [['period', `${M.BOOST} ms`]] },
  p_tickets: { text: "彩票:每个时间片交给随机抽出的那张彩票的持有者。", facts: () => [['A', M.TICKETS.A], ['B', M.TICKETS.B]] },
  p_tally: { text: "到目前为止的抽签结果。份额只有在长期上才会逼近 75%。", facts: s => { const p = M.shareAt(at(s, 'k_share')); return [['draws', p.n], ["A 赢的次数", p.a]]; } },
};
