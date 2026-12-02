// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js (simulate() computes every schedule).
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const f1 = x => (Math.round(x * 10) / 10).toString();
const jobs = js => tbl(['job', 'arrives', 'needs'], js.map(j => [j.name, `${j.arrive} ms`, `${j.len} ms`]));
const per = (js, r) => tbl(['job', 'first runs', 'finishes', 'response', 'turnaround'], js.map(j => [j.name, r.first[j.name], r.done[j.name], r.first[j.name] - j.arrive, r.done[j.name] - j.arrive]));
const pct = x => `${(x * 100).toFixed(1)}%`;

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'CPU scheduling', sub: 'who runs next, and how to judge the choice',
    body: `
      <p class="lede">Many processes are ready; one core is free. The <b>scheduler</b> picks which one runs. Every choice favors someone, so first decide what “good” means.</p>
      <p>Two measures, for a job (a process’s burst of work) that arrives, waits, runs and finishes:</p>
      <ul>
        <li><b>Turnaround time</b> = the time it finishes − the time it arrived. Good for batch work: how long until the result?</li>
        <li><b>Response time</b> = the time it first runs − the time it arrived. Good for interactive work: how long until something happens?</li>
      </ul>
      <p>Start with the simplest policy, <b>first in, first out</b> (FIFO, also called first-come, first-served). In the figure three jobs arrive at time 0, in the order A, B, C (times in ms, hypothetical):</p>
      ${jobs(M.CONVOY)}
      ${per(M.CONVOY, M.FIFO)}
      <p>Average turnaround: (${M.CONVOY.map(j => M.FIFO.done[j.name]).join(' + ')}) ÷ 3 = ${f1(M.FIFO_T)} ms. B and C need only ${M.CONVOY[1].len} ms each but wait ${M.CONVOY[0].len} ms behind A. That is the <b>convoy effect</b>: short jobs stuck behind a long one, like cars behind a truck on a one-lane road.</p>`,
    cam: { target: [ST.metrics, 2.6, 0], az: -3, el: 8, dist: 44 }, lit: 'p_fifo0', look: {}, scene: 'sc_metrics',
    fig: 'FIFO and the convoy',
  },
  {
    kicker: '3.1 · SJF', title: 'Shortest job first', sub: 'the same jobs, a better order',
    body: `
      <p class="lede">If the scheduler knew how long each job needs, it could run the short ones first.</p>
      <p><b>Shortest job first</b> (SJF) runs, of the jobs that have arrived, the one that needs the least time. On the same three jobs it runs B, C, then A:</p>
      ${per(M.CONVOY, M.SJF)}
      <p>Average turnaround: (${M.CONVOY.map(j => M.SJF.done[j.name]).join(' + ')}) ÷ 3 = ${f1(M.SJF_T)} ms, against FIFO’s ${f1(M.FIFO_T)} ms. A finishes at the same time either way; B and C no longer wait for it.</p>
      <p>When all jobs arrive together, SJF gives the lowest possible average turnaround: moving a short job ahead of a long one always helps the short job more than it hurts the long one.</p>
      <p>Two catches. A real scheduler does not know how long a job will run (it can only guess from the past). And jobs do not all arrive at once, which the next page shows.</p>`,
    cam: { target: [ST.sjf, 3.2, 0], az: -3, el: 8, dist: 46 }, lit: 'p_sjf1', look: {}, scene: 'sc_sjf',
    fig: 'FIFO against SJF',
  },
  {
    kicker: '3.2 · STCF', title: 'Preemption', sub: 'shortest time-to-completion first',
    body: `
      <p class="lede">Now A arrives at 0, and B and C arrive at ${M.LATE[1].arrive} ms, just after A has started.</p>
      ${jobs(M.LATE)}
      <p>SJF does not <b>preempt</b>: once A is running it runs to the end, so B and C wait anyway.</p>
      ${per(M.LATE, M.SJF_LATE)}
      <p>Average turnaround ${f1(M.SJF_LATE_T)} ms: the convoy is back.</p>
      <p><b>Shortest time-to-completion first</b> (STCF, also shortest remaining time first) re-decides whenever a job arrives. At ${M.LATE[1].arrive} ms A still needs ${M.LATE[0].len - M.LATE[1].arrive} ms; B and C need ${M.LATE[1].len}. So it stops A, runs B and C, then finishes A:</p>
      ${per(M.LATE, M.STCF)}
      <p>Average turnaround ${f1(M.STCF_T)} ms. Preemption is what the timer interrupt of chapter 1 makes possible: the scheduler can take the CPU back in the middle of a job.</p>`,
    cam: { target: [ST.stcf, 3.2, 0], az: -3, el: 8, dist: 46 }, lit: 'p_stcf', look: {}, scene: 'sc_stcf',
    fig: 'SJF against STCF',
  },
  {
    kicker: '3.3 · Round robin', title: 'Round robin', sub: 'response time, and its price',
    body: `
      <p class="lede">STCF is excellent for turnaround and poor for response: a job that arrives behind short ones waits until they all finish. At a keyboard, that feels broken.</p>
      <p><b>Round robin</b> (RR) runs each ready job for one <b>time slice</b> (also called a quantum), then moves on to the next, cycling through them. In the figure three equal jobs of ${M.EQUAL[0].len} ms arrive at 0:</p>
      ${tbl(['', 'average response', 'average turnaround'], [['SJF', `${f1(M.SJF_EQ_R)} ms`, `${f1(M.SJF_EQ_T)} ms`], [`RR, ${M.RR_Q} ms slices`, `${f1(M.RR_R)} ms`, `${f1(M.RR_T)} ms`]])}
      <p>Round robin gets every job started almost at once (response ${f1(M.RR_R)} ms against ${f1(M.SJF_EQ_R)}). But by sharing the CPU evenly it stretches every job out to nearly the end, so turnaround is worse (${f1(M.RR_T)} ms against ${f1(M.SJF_EQ_T)}).</p>
      <p>That trade-off is general: a policy that is fair over short periods is bad for turnaround, and one that is good for turnaround is unfair.</p>
      <p>The slice length matters too. Shorter slices mean better response but more context switches, each pure overhead (chapter 2). Real slices are a few milliseconds to tens of milliseconds, long enough that switching costs a small fraction of the time.</p>`,
    cam: { target: [ST.rr, 3.2, 0], az: -3, el: 8, dist: 46 }, lit: 'p_rr', look: {}, scene: 'sc_rr',
    fig: 'SJF against round robin',
  },
  {
    kicker: '3.4 · MLFQ', title: 'Learning from the past', sub: 'the multi-level feedback queue',
    body: `
      <p class="lede">The scheduler wants SJF’s turnaround and round robin’s response, without knowing how long anything runs. It can watch how jobs behave and adjust.</p>
      <p>The <b>multi-level feedback queue</b> (MLFQ), first described by Corbató and colleagues in 1962 for the CTSS time-sharing system, keeps several queues, each a priority level. Its rules:</p>
      <ol>${M.RULES.map(r => `<li>${r}</li>`).join('')}</ol>
      <p>In the figure (slices hypothetical: ${M.LEVELS.map(l => l.q + ' ms').join(', ')} from the top level down) a long, CPU-bound job uses its whole allotment at each level and sinks to the bottom, where slices are longest. An interactive job runs for a moment and then waits for input, so it never uses up its allotment and stays at the top: it runs promptly whenever it is ready.</p>
      <p>Rule 4 counts the total time used at a level, not whether a job gave up the CPU early. Otherwise a program could game the scheduler by yielding just before its slice ended. Rule 5, the <b>boost</b> (here every ${M.BOOST} ms), keeps long jobs from <b>starving</b> under a stream of interactive ones, and lets a job whose behavior changed climb back.</p>
      <p>Windows and macOS schedule with priority-queue designs of this family.</p>`,
    cam: { target: [ST.mlfq, 2.4, 0], az: -6, el: 16, dist: 38 }, lit: 'p_longjob', look: {}, scene: 'sc_mlfq',
    fig: 'A multi-level feedback queue',
  },
  {
    kicker: '3.5 · Fair share', title: 'Proportional share', sub: 'lottery tickets and Linux’s weights',
    body: `
      <p class="lede">A different goal: not fast turnaround or response, but giving each job a set <b>share</b> of the CPU.</p>
      <p><b>Lottery scheduling</b> (Waldspurger and Weihl, 1994) gives each job tickets. At every time slice the scheduler draws a random ticket, and its holder runs. In the figure A has ${M.TICKETS.A} tickets and B ${M.TICKETS.B}, so A should get ${M.TICKETS.A} ÷ ${M.TOTAL} = ${M.TICKETS.A}% of the slices.</p>
      <p>Over the figure’s ${M.DRAWS} draws A wins ${M.winsA(M.DRAWS)} (${Math.round(M.winsA(M.DRAWS) / M.DRAWS * 100)}%), not exactly ${M.TICKETS.A}%: randomness is only fair in the long run. It is simple, though: no history to keep, and a new job just gets tickets.</p>
      <p>Linux removes the randomness. Its scheduler for ordinary processes (the Completely Fair Scheduler from 2007, replaced by EEVDF in Linux 6.6 in 2023) tracks how much CPU time each process has had, scaled by a <b>weight</b>, and runs the one that is furthest behind. The weight comes from the process’s <b>nice</b> value, from −20 (most CPU) to 19 (least):</p>
      ${tbl(['nice', '−10', '−5', '0', '1', '5', '10'], [['weight', ...['-10', '-5', 0, 1, 5, 10].map(k => M.WEIGHT[k].toLocaleString('en-US'))]])}
      <p>Each step of nice changes the weight by about 1.25×. A share is a process’s weight over the total: two busy processes at nice 0 and nice 5 get ${M.WEIGHT[0]} ÷ (${M.WEIGHT[0]} + ${M.WEIGHT[5]}) = ${pct(M.cpuShare(0, 5))} and ${pct(1 - M.cpuShare(0, 5))} of a core, close to the lottery’s 75 to 25, with no luck involved.</p>`,
    cam: { target: [ST.share + 0.4, 2.0, 0], az: -3, el: 10, dist: 46 }, lit: 'p_tickets', look: {}, scene: 'sc_share',
    fig: 'A lottery',
  },
];

const at = (s, k) => M.T(s, k);
const now = (s, k, end) => M.sweep(at(s, k), M.RUN[k], end).now.toFixed(0);
export const PLATES = {
  p_fifo0: { text: 'FIFO runs jobs in the order they arrive. A long job first makes the short ones wait.', facts: s => [['time', `${now(s, 'k_metrics', 120)} ms`], ['average turnaround', `${f1(M.FIFO_T)} ms`]] },
  p_metric0: { text: 'Turnaround: finish − arrival. Response: first run − arrival.', facts: () => M.CONVOY.map(j => [j.name, `${M.FIFO.done[j.name] - j.arrive} ms`]) },
  p_fifo1: { text: 'FIFO on the convoy: B and C wait behind A.', facts: () => [['average turnaround', `${f1(M.FIFO_T)} ms`]] },
  p_sjf1: { text: 'SJF runs the shortest arrived job first: B, C, then A.', facts: () => [['average turnaround', `${f1(M.SJF_T)} ms`]] },
  p_sjf2: { text: 'SJF never preempts: A, already running, finishes first even though B and C are shorter.', facts: () => [['average turnaround', `${f1(M.SJF_LATE_T)} ms`]] },
  p_stcf: { text: 'STCF re-decides on each arrival and preempts A for the shorter jobs.', facts: () => [['average turnaround', `${f1(M.STCF_T)} ms`], ['A preempted at', `${M.LATE[1].arrive} ms`]] },
  p_arrive: { text: 'B and C arrive while A runs.', facts: () => [['arrival', `${M.LATE[1].arrive} ms`]] },
  p_sjf3: { text: 'SJF on equal jobs: each runs to completion in turn.', facts: () => [['average response', `${f1(M.SJF_EQ_R)} ms`], ['average turnaround', `${f1(M.SJF_EQ_T)} ms`]] },
  p_rr: { text: `Round robin with ${M.RR_Q} ms slices: every job starts at once, every job finishes late.`, facts: () => [['average response', `${f1(M.RR_R)} ms`], ['average turnaround', `${f1(M.RR_T)} ms`]] },
  p_queues: { text: 'Priority levels: higher levels run first; lower levels get longer slices.', facts: () => M.LEVELS.map((l, i) => [`Q${M.LEVELS.length - 1 - i}`, `${l.q} ms`]) },
  p_longjob: { text: 'A CPU-bound job uses its whole allotment at each level and moves down.', facts: s => [['level', `Q${M.LEVELS.length - 1 - M.mlfqAt(at(s, 'k_mlfq')).long}`]] },
  p_interactive: { text: 'An interactive job gives up the CPU to wait for input before its allotment is used, so it stays on top.', facts: () => [['level', `Q${M.LEVELS.length - 1}`]] },
  p_boost: { text: 'The priority boost: every job back to the top, so none starves.', facts: () => [['period', `${M.BOOST} ms`]] },
  p_tickets: { text: 'Tickets: each slice goes to the holder of a randomly drawn ticket.', facts: () => [['A', M.TICKETS.A], ['B', M.TICKETS.B]] },
  p_tally: { text: 'The draws so far. The share approaches 75% only in the long run.', facts: s => { const p = M.shareAt(at(s, 'k_share')); return [['draws', p.n], ['A’s wins', p.a]]; } },
};
