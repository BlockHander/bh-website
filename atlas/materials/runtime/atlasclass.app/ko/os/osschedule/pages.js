// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js (simulate() computes every schedule).
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const f1 = x => (Math.round(x * 10) / 10).toString();
const jobs = js => tbl(['job', 'arrives', 'needs'], js.map(j => [j.name, `${j.arrive} ms`, `${j.len} ms`]));
const per = (js, r) => tbl(['job', "처음 실행", 'finishes', 'response', 'turnaround'], js.map(j => [j.name, r.first[j.name], r.done[j.name], r.first[j.name] - j.arrive, r.done[j.name] - j.arrive]));
const pct = x => `${(x * 100).toFixed(1)}%`;

export const PAGES = [
  {
    kicker: "3장", title: "CPU 스케줄링", sub: "다음에 누가 실행되는가, 그리고 그 선택을 어떻게 평가하는가",
    body: `
      <p class="lede">준비된 프로세스는 많은데 코어는 하나 비어 있습니다. <b>스케줄러</b>가 누구를 실행할지 고릅니다. 모든 선택은 누군가에게 유리하므로, 먼저 “좋다”가 무엇을 뜻하는지 정해야 합니다.</p>
      <p>도착하고, 기다리고, 실행되고, 끝나는 작업(프로세스가 한 번에 하는 일의 덩어리)에 대한 두 가지 척도입니다.</p>
      <ul>
        <li><b>반환 시간</b>(turnaround time) = 끝난 시각 − 도착한 시각. 일괄 처리에 알맞습니다. 결과가 나올 때까지 얼마나 걸리는가?</li>
        <li><b>응답 시간</b>(response time) = 처음 실행된 시각 − 도착한 시각. 대화형 작업에 알맞습니다. 무언가 일어날 때까지 얼마나 걸리는가?</li>
      </ul>
      <p>가장 단순한 정책인 <b>선입선출</b>(FIFO, first-come, first-served라고도 함)부터 시작합니다. 그림에서는 작업 세 개가 시각 0에 A, B, C 순서로 도착합니다(시간은 ms이며 가상의 값).</p>
      ${jobs(M.CONVOY)}
      ${per(M.CONVOY, M.FIFO)}
      <p>평균 반환 시간: (${M.CONVOY.map(j => M.FIFO.done[j.name]).join(' + ')}) ÷ 3 = ${f1(M.FIFO_T)} ms. B와 C는 각각 ${M.CONVOY[1].len} ms만 필요하지만 A 뒤에서 ${M.CONVOY[0].len} ms를 기다립니다. 이것이 <b>호위 효과</b>(convoy effect)입니다. 일차선 도로에서 트럭 뒤에 줄 선 자동차처럼, 짧은 작업이 긴 작업 뒤에 갇힙니다.</p>`,
    cam: { target: [ST.metrics, 2.6, 0], az: -3, el: 8, dist: 44 }, lit: 'p_fifo0', look: {}, scene: 'sc_metrics',
    fig: "FIFO와 호위 효과",
  },
  {
    kicker: "3.1 · SJF", title: "최단 작업 우선", sub: "같은 작업, 더 나은 순서",
    body: `
      <p class="lede">스케줄러가 각 작업에 필요한 시간을 안다면, 짧은 것부터 실행할 수 있습니다.</p>
      <p><b>최단 작업 우선</b>(SJF)은 도착한 작업 중 필요한 시간이 가장 짧은 것을 실행합니다. 같은 세 작업에서는 B, C, 그다음 A를 실행합니다.</p>
      ${per(M.CONVOY, M.SJF)}
      <p>평균 반환 시간: (${M.CONVOY.map(j => M.SJF.done[j.name]).join(' + ')}) ÷ 3 = ${f1(M.SJF_T)} ms. FIFO는 ${f1(M.FIFO_T)} ms였습니다. A는 어느 쪽이든 같은 시각에 끝나고, B와 C는 더 이상 A를 기다리지 않습니다.</p>
      <p>작업이 모두 동시에 도착하면 SJF는 가능한 가장 낮은 평균 반환 시간을 줍니다. 짧은 작업을 긴 작업 앞으로 옮기면 짧은 작업이 얻는 이득이 긴 작업이 입는 손해보다 항상 큽니다.</p>
      <p>걸리는 점이 두 가지 있습니다. 실제 스케줄러는 작업이 얼마나 오래 실행될지 모릅니다(과거로 짐작할 수 있을 뿐). 그리고 작업이 한꺼번에 도착하지 않는데, 다음 페이지에서 보여 줍니다.</p>`,
    cam: { target: [ST.sjf, 3.2, 0], az: -3, el: 8, dist: 46 }, lit: 'p_sjf1', look: {}, scene: 'sc_sjf',
    fig: "FIFO 대 SJF",
  },
  {
    kicker: "3.2 · STCF", title: "선점", sub: "최소 잔여 시간 우선",
    body: `
      <p class="lede">이제 A는 0에 도착하고, B와 C는 A가 막 시작한 뒤인 ${M.LATE[1].arrive} ms에 도착합니다.</p>
      ${jobs(M.LATE)}
      <p>SJF는 <b>선점</b>하지 않습니다. A가 일단 실행되면 끝까지 실행되므로, B와 C는 어차피 기다립니다.</p>
      ${per(M.LATE, M.SJF_LATE)}
      <p>평균 반환 시간은 ${f1(M.SJF_LATE_T)} ms입니다. 호위 효과가 돌아왔습니다.</p>
      <p><b>최소 잔여 시간 우선</b>(STCF, shortest remaining time first라고도 함)은 작업이 도착할 때마다 다시 결정합니다. ${M.LATE[1].arrive} ms 시점에 A는 아직 ${M.LATE[0].len - M.LATE[1].arrive} ms가 더 필요하고, B와 C는 ${M.LATE[1].len}이 필요합니다. 그래서 A를 멈추고 B와 C를 실행한 뒤 A를 마칩니다.</p>
      ${per(M.LATE, M.STCF)}
      <p>평균 반환 시간은 ${f1(M.STCF_T)} ms입니다. 1장의 타이머 인터럽트가 선점을 가능하게 합니다. 스케줄러는 작업 도중에 CPU를 되찾을 수 있습니다.</p>`,
    cam: { target: [ST.stcf, 3.2, 0], az: -3, el: 8, dist: 46 }, lit: 'p_stcf', look: {}, scene: 'sc_stcf',
    fig: "SJF 대 STCF",
  },
  {
    kicker: "3.3 · 라운드 로빈", title: "라운드 로빈", sub: "응답 시간, 그리고 그 대가",
    body: `
      <p class="lede">STCF는 반환 시간에는 훌륭하지만 응답 시간에는 형편없습니다. 짧은 작업들 뒤에 도착한 작업은 그것들이 모두 끝날 때까지 기다립니다. 키보드 앞에서는 고장 난 것처럼 느껴집니다.</p>
      <p><b>라운드 로빈</b>(RR)은 준비된 작업을 하나씩 <b>타임 슬라이스</b>(퀀텀이라고도 함) 동안 실행하고 다음 작업으로 넘어가며 돌아가면서 반복합니다. 그림에서는 ${M.EQUAL[0].len} ms짜리 같은 작업 세 개가 0에 도착합니다.</p>
      ${tbl(['', "평균 응답 시간", "평균 반환 시간"], [['SJF', `${f1(M.SJF_EQ_R)} ms`, `${f1(M.SJF_EQ_T)} ms`], [`RR, ${M.RR_Q} ms 슬라이스`, `${f1(M.RR_R)} ms`, `${f1(M.RR_T)} ms`]])}
      <p>라운드 로빈은 모든 작업을 거의 곧바로 시작하게 합니다(응답 시간 ${f1(M.RR_R)} ms, 비교: ${f1(M.SJF_EQ_R)}). 하지만 CPU를 고르게 나누므로 모든 작업이 끝 무렵까지 늘어져서 반환 시간은 더 나쁩니다(${f1(M.RR_T)} ms, 비교: ${f1(M.SJF_EQ_T)}).</p>
      <p>이 상충 관계는 일반적입니다. 짧은 기간에 공정한 정책은 반환 시간에 나쁘고, 반환 시간에 좋은 정책은 불공정합니다.</p>
      <p>슬라이스 길이도 중요합니다. 슬라이스가 짧으면 응답은 좋아지지만 컨텍스트 스위치가 늘고, 각각이 순수한 오버헤드입니다(2장). 실제 슬라이스는 몇 밀리초에서 수십 밀리초로, 전환 비용이 시간의 작은 부분이 될 만큼 깁니다.</p>`,
    cam: { target: [ST.rr, 3.2, 0], az: -3, el: 8, dist: 46 }, lit: 'p_rr', look: {}, scene: 'sc_rr',
    fig: "SJF 대 라운드 로빈",
  },
  {
    kicker: "3.4 · MLFQ", title: "과거에서 배우기", sub: "다단계 피드백 큐",
    body: `
      <p class="lede">스케줄러는 무엇이 얼마나 오래 실행될지 모르면서도 SJF의 반환 시간과 라운드 로빈의 응답 시간을 원합니다. 작업의 행동을 지켜보고 조정할 수 있습니다.</p>
      <p><b>다단계 피드백 큐</b>(MLFQ)는 1962년 코르바토 등이 CTSS 시분할 시스템을 위해 처음 설명했으며, 큐를 여러 개 두고 각각을 우선순위 단계로 삼습니다. 규칙은 다음과 같습니다.</p>
      <ol>${M.RULES.map(r => `<li>${r}</li>`).join('')}</ol>
      <p>그림(슬라이스는 가상의 값: 맨 위 단계부터 ${M.LEVELS.map(l => l.q + ' ms').join(', ')})에서 CPU 위주의 긴 작업은 각 단계에서 할당 시간을 모두 쓰고 슬라이스가 가장 긴 맨 아래로 가라앉습니다. 대화형 작업은 잠깐 실행되다가 입력을 기다리므로 할당 시간을 다 쓰지 않고 맨 위에 머뭅니다. 준비되면 언제든 곧바로 실행됩니다.</p>
      <p>규칙 4는 작업이 CPU를 일찍 내놓았는지가 아니라 한 단계에서 쓴 총 시간을 셉니다. 그렇지 않으면 프로그램이 슬라이스가 끝나기 직전에 양보하는 식으로 스케줄러를 속일 수 있습니다. 규칙 5의 <b>상향</b>(여기서는 ${M.BOOST} ms마다)은 대화형 작업이 계속 들어와도 긴 작업이 <b>굶는</b>(starve) 일을 막고, 행동이 바뀐 작업이 다시 올라올 수 있게 합니다.</p>
      <p>윈도우와 macOS는 이 계열의 우선순위 큐 설계로 스케줄링합니다.</p>`,
    cam: { target: [ST.mlfq, 2.4, 0], az: -6, el: 16, dist: 38 }, lit: 'p_longjob', look: {}, scene: 'sc_mlfq',
    fig: "다단계 피드백 큐",
  },
  {
    kicker: "3.5 · 공정 분배", title: "비례 분배", sub: "추첨 티켓과 리눅스의 가중치",
    body: `
      <p class="lede">다른 목표입니다. 빠른 반환이나 응답이 아니라, 각 작업에 정해진 CPU <b>몫</b>을 주는 것입니다.</p>
      <p><b>추첨 스케줄링</b>(lottery scheduling, 발트스푸르거와 바일, 1994)은 작업마다 티켓을 줍니다. 타임 슬라이스마다 스케줄러가 무작위로 티켓을 뽑고, 그 소유자가 실행됩니다. 그림에서 A는 티켓 ${M.TICKETS.A}장, B는 ${M.TICKETS.B}장이므로 A는 슬라이스의 ${M.TICKETS.A} ÷ ${M.TOTAL} = ${M.TICKETS.A}%를 받아야 합니다.</p>
      <p>그림의 추첨 ${M.DRAWS}회 동안 A는 ${M.winsA(M.DRAWS)}번(${Math.round(M.winsA(M.DRAWS) / M.DRAWS * 100)}%) 당첨되어 정확히 ${M.TICKETS.A}%는 아닙니다. 무작위는 긴 기간에서만 공정합니다. 하지만 단순합니다. 기록을 보관할 필요가 없고, 새 작업에는 티켓만 주면 됩니다.</p>
      <p>리눅스는 무작위를 없앴습니다. 일반 프로세스용 스케줄러(2007년의 Completely Fair Scheduler, 2023년 리눅스 6.6에서 EEVDF로 교체)는 각 프로세스가 받은 CPU 시간을 <b>가중치</b>로 보정해 추적하고, 가장 뒤처진 프로세스를 실행합니다. 가중치는 프로세스의 <b>nice</b> 값에서 나오며, −20(CPU를 가장 많이)부터 19(가장 적게)까지입니다.</p>
      ${tbl(['nice', '−10', '−5', '0', '1', '5', '10'], [['weight', ...['-10', '-5', 0, 1, 5, 10].map(k => M.WEIGHT[k].toLocaleString('en-US'))]])}
      <p>nice가 한 단계 바뀔 때마다 가중치는 약 1.25배 바뀝니다. 몫은 전체 가중치에서 그 프로세스의 가중치가 차지하는 비율입니다. nice 0과 nice 5의 바쁜 프로세스 둘은 ${M.WEIGHT[0]} ÷ (${M.WEIGHT[0]} + ${M.WEIGHT[5]}) = 코어의 ${pct(M.cpuShare(0, 5))}과 ${pct(1 - M.cpuShare(0, 5))}를 받으며, 운이 전혀 개입하지 않고도 추첨의 75 대 25에 가깝습니다.</p>`,
    cam: { target: [ST.share + 0.4, 2.0, 0], az: -3, el: 10, dist: 46 }, lit: 'p_tickets', look: {}, scene: 'sc_share',
    fig: "추첨 하나",
  },
];

const at = (s, k) => M.T(s, k);
const now = (s, k, end) => M.sweep(at(s, k), M.RUN[k], end).now.toFixed(0);
export const PLATES = {
  p_fifo0: { text: "FIFO는 도착한 순서대로 작업을 실행합니다. 긴 작업이 먼저면 짧은 작업이 기다립니다.", facts: s => [['time', `${now(s, 'k_metrics', 120)} ms`], ["평균 반환 시간", `${f1(M.FIFO_T)} ms`]] },
  p_metric0: { text: "반환 시간: 끝난 시각 − 도착한 시각. 응답 시간: 처음 실행된 시각 − 도착한 시각.", facts: () => M.CONVOY.map(j => [j.name, `${M.FIFO.done[j.name] - j.arrive} ms`]) },
  p_fifo1: { text: "호위 효과 상황의 FIFO: B와 C가 A 뒤에서 기다립니다.", facts: () => [["평균 반환 시간", `${f1(M.FIFO_T)} ms`]] },
  p_sjf1: { text: "SJF는 도착한 작업 중 가장 짧은 것부터 실행합니다. B, C, 그다음 A.", facts: () => [["평균 반환 시간", `${f1(M.SJF_T)} ms`]] },
  p_sjf2: { text: "SJF는 선점하지 않습니다. 이미 실행 중인 A가 B와 C가 더 짧은데도 먼저 끝납니다.", facts: () => [["평균 반환 시간", `${f1(M.SJF_LATE_T)} ms`]] },
  p_stcf: { text: "STCF는 도착할 때마다 다시 결정하고, 더 짧은 작업을 위해 A를 선점합니다.", facts: () => [["평균 반환 시간", `${f1(M.STCF_T)} ms`], ["A가 선점된 시각", `${M.LATE[1].arrive} ms`]] },
  p_arrive: { text: "B와 C는 A가 실행되는 동안 도착합니다.", facts: () => [['arrival', `${M.LATE[1].arrive} ms`]] },
  p_sjf3: { text: "같은 작업에서의 SJF: 각 작업이 차례로 끝까지 실행됩니다.", facts: () => [["평균 응답 시간", `${f1(M.SJF_EQ_R)} ms`], ["평균 반환 시간", `${f1(M.SJF_EQ_T)} ms`]] },
  p_rr: { text: `${M.RR_Q} ms 슬라이스의 라운드 로빈: 모든 작업이 곧바로 시작하고, 모든 작업이 늦게 끝납니다.`, facts: () => [["평균 응답 시간", `${f1(M.RR_R)} ms`], ["평균 반환 시간", `${f1(M.RR_T)} ms`]] },
  p_queues: { text: "우선순위 단계: 높은 단계가 먼저 실행되고, 낮은 단계는 더 긴 슬라이스를 받습니다.", facts: () => M.LEVELS.map((l, i) => [`Q${M.LEVELS.length - 1 - i}`, `${l.q} ms`]) },
  p_longjob: { text: "CPU 위주 작업은 각 단계에서 할당 시간을 모두 쓰고 아래로 내려갑니다.", facts: s => [['level', `Q${M.LEVELS.length - 1 - M.mlfqAt(at(s, 'k_mlfq')).long}`]] },
  p_interactive: { text: "대화형 작업은 할당 시간을 다 쓰기 전에 입력을 기다리며 CPU를 내놓으므로 맨 위에 머뭅니다.", facts: () => [['level', `Q${M.LEVELS.length - 1}`]] },
  p_boost: { text: "우선순위 상향: 모든 작업이 맨 위로 돌아가므로 굶는 작업이 없습니다.", facts: () => [['period', `${M.BOOST} ms`]] },
  p_tickets: { text: "티켓: 각 슬라이스는 무작위로 뽑은 티켓의 소유자에게 갑니다.", facts: () => [['A', M.TICKETS.A], ['B', M.TICKETS.B]] },
  p_tally: { text: "지금까지의 추첨. 몫은 긴 기간에서만 75%에 가까워집니다.", facts: s => { const p = M.shareAt(at(s, 'k_share')); return [['draws', p.n], ["A의 당첨 횟수", p.a]]; } },
};
