// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const code = lines => `<pre class="code">${lines.map(l => l.replace(/&/g, '&amp;').replace(/</g, '&lt;')).join('\n')}</pre>`;
const n = x => x.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "5장", title: "동시성", sub: "스레드: 한 프로세스 안의 여러 제어 흐름",
    body: `
      <p class="lede">웹 서버는 요청 수천 개를 한꺼번에 처리하고, 게임은 화면을 그리면서 물리를 시뮬레이션합니다. 여러 일을 한꺼번에 하는 한 방법은 프로세스를 여러 개 두는 것입니다. 하나의 프로세스 안에 <b>스레드</b>를 여러 개 두는 편이 더 나은 경우가 많습니다.</p>
      <p>스레드는 제어 흐름 하나입니다. 자기만의 프로그램 카운터, 레지스터, 스택을 가집니다. 한 프로세스의 스레드들은 나머지 모두를 공유합니다.</p>
      ${tbl(["모든 스레드가 공유", "각 스레드 자신의 것"], [[M.SHARED.join(', '), M.OWN.join(', ')]])}
      <p>이 공유가 핵심입니다. 스레드들은 같은 변수를 읽고 쓰는 것만으로 데이터를 주고받으며, 사이에 커널이 끼지 않습니다. 코어가 여러 개인 기계에서는 정말로 동시에 실행됩니다(그림에서는 코어마다 하나).</p>
      <p>이것은 위험이기도 합니다. 두 스레드가 같은 데이터를 동시에 쓰면 결과가 명령어가 정확히 어떻게 끼어드는지에 달릴 수 있는데, 이는 프로그래머도 프로그램도 통제하지 못합니다. 스케줄러는 어떤 명령어 뒤에서든 스레드를 전환할 수 있습니다.</p>
      <p>리눅스와 macOS에서 프로그램은 POSIX 스레드(<code>pthread_create</code>)로 스레드를 만듭니다. 스레드는 끝난 뒤 <code>pthread_join</code>으로 수거되며, 자식 프로세스를 <code>wait</code>로 수거하는 것과 비슷합니다.</p>`,
    cam: { target: [ST.threads + 0.8, 2.4, 0], az: -18, el: 14, dist: 32 }, lit: 'p_stacks', look: {}, scene: 'sc_threads',
    fig: "스레드 둘, 주소 공간 하나",
  },
  {
    kicker: "5.1 · 경쟁", title: "경쟁 조건", sub: "counter = counter + 1은 명령어 세 개다",
    body: `
      <p class="lede">두 스레드가 각각 공유 카운터에 1을 더합니다. 카운터는 ${M.START}에서 시작합니다. ${M.WANT}로 끝나야 합니다.</p>
      <p>x86에서 컴파일러는 <code>counter = counter + 1</code>을 명령어 세 개로 바꿉니다. 카운터를 레지스터에 불러오고, 1을 더하고, 다시 저장합니다.</p>
      ${code(M.ASM)}
      <p>그림은 끼어들기 하나를 실행합니다. 스레드 1은 add 뒤, store 앞에서 (타이머 인터럽트로) 전환되어 나갑니다.</p>
      ${tbl(['step', 'thread', 'instruction', "eax (1)", "eax (2)", 'counter'], M.STEPS.map((st, i) => [i + 1, st.th, `<code>${M.ASM[st.ins]}</code>`, st.eax1 ?? '—', st.eax2 ?? '—', st.mem]))}
      <p>두 스레드 모두 ${M.START}를 읽고, 둘 다 ${M.START + 1}를 계산하고, 둘 다 ${M.START + 1}을 저장했습니다. 카운터는 ${M.FINAL}로 끝납니다. 업데이트 하나가 사라졌습니다.</p>
      <p>이것이 <b>경쟁 조건</b>(race condition)입니다. 결과가 타이밍에 달려 있습니다. 공유 카운터를 건드리는 코드가 <b>임계 구역</b>이며, <b>상호 배제</b>가 필요합니다. 안에는 한 번에 최대 한 스레드만 있어야 합니다.</p>
      <p>스레드 둘이 각각 백만 번씩 1을 더하게 하면 합계는 ${n(2 * M.LOOP)}보다 한참 모자라는 경우가 많고, 실행할 때마다 다릅니다. 가끔만 나타나고 디버거 아래에서는 사라지는 버그는 경쟁 조건의 특징입니다.</p>`,
    cam: { target: [ST.race - 2.0, 2.2, 0], az: -4, el: 10, dist: 42 }, lit: 'p_counter', look: {}, scene: 'sc_race',
    fig: "사라진 업데이트",
  },
  {
    kicker: "5.2 · 락", title: "락", sub: "임계 구역에는 스레드 하나만",
    body: `
      <p class="lede"><b>락</b>(또는 뮤텍스)은 비어 있거나 쥐어져 있는 변수입니다. 스레드는 임계 구역 앞에서 <code>lock()</code>을, 뒤에서 <code>unlock()</code>을 호출합니다. 한 스레드가 락을 쥐고 있는 동안 <code>lock()</code>을 호출한 다른 스레드는 기다립니다.</p>
      ${code(['pthread_mutex_lock(&m);', "counter = counter + 1;    // the critical section", 'pthread_mutex_unlock(&m);'])}
      <p>락은 평범한 load와 store만으로는 만들 수 없습니다. “플래그를 확인한 다음 설정”하는 것 자체가 경쟁이기 때문입니다. 두 스레드가 모두 비어 있다고 볼 수 있습니다. 하드웨어는 읽고 쓰기를 쪼갤 수 없는 한 단계로 하는 <b>원자적</b>(atomic) 명령어를 제공합니다. <b>test-and-set</b>(원자적 교환, x86에서는 <code>xchg</code>)은 새 값을 저장하고 옛 값을 반환합니다.</p>
      ${code(M.TAS)}
      <p><code>TestAndSet</code>이 0을 반환하면 락이 비어 있었고 이 스레드가 이제 쥔 것입니다. 1을 반환하면 다른 누군가가 쥐고 있어서 스레드가 다시 시도합니다. 그림에서는 스레드 A가 락을 쥐고, B가 도착해 <b>스핀</b>하며, A가 unlock하면 B의 다음 test-and-set이 들어갑니다.</p>
      <p>스핀 락은 올바르지만, 특히 코어가 하나일 때는 타임 슬라이스 전체를 스핀하느라 낭비할 수 있습니다. 쥔 쪽이 풀기 위해 실행될 수조차 없기 때문입니다. 실제 뮤텍스는 잠깐 스핀하다가 커널에 요청해 락이 풀릴 때까지 스레드를 재웁니다(리눅스에서는 <code>futex</code> 시스템 호출).</p>
      <p>좋은 락은 상호 배제, <b>공정성</b>(어떤 스레드도 영원히 기다리지 않음), 낮은 오버헤드를 갖춥니다.</p>`,
    cam: { target: [ST.lock - 1.8, 3.0, 0], az: -6, el: 8, dist: 42 }, lit: 'p_lockflag', look: {}, scene: 'sc_lock',
    fig: "스핀 락 하나",
  },
  {
    kicker: "5.3 · 조건 변수", title: "조건을 기다리기", sub: "유한 버퍼",
    body: `
      <p class="lede">락은 스레드가 동시에 실행되는 것을 막습니다. 스레드는 종종 무언가가 참이 될 때까지, 곧 버퍼에 자리가 생기거나 데이터가 도착할 때까지 기다려야 하기도 합니다.</p>
      <p>대표적인 예가 <b>유한 버퍼</b>, 곧 생산자–소비자 문제입니다. 한 스레드가 고정 크기 버퍼(그림에서는 슬롯 ${M.SLOTS}개)에 항목을 넣고, 다른 스레드가 꺼냅니다. 파이프(2장)가 그 하나입니다.</p>
      <p><b>조건 변수</b>(condition variable)는 잠든 스레드의 큐입니다. <code>wait(&amp;cv, &amp;m)</code>은 락 <code>m</code>을 풀고 잠드는 일을 원자적으로 하며, 반환하기 전에 락을 다시 얻습니다. <code>signal(&amp;cv)</code>는 잠든 스레드 하나를 깨웁니다. <code>notFull</code>과 <code>notEmpty</code> 두 개를 쓰면 다음과 같습니다.</p>
      ${code(M.PC_CODE)}
      <p><code>get()</code>은 거울상입니다. <code>count == 0</code>인 동안 <code>notEmpty</code>에서 기다리고, 항목을 꺼내고, <code>notFull</code>에 signal합니다.</p>
      <p>올바른 구현이 모두 따르는 규칙이 둘 있습니다.</p>
      <ul>
        <li><code>count</code>를 확인하고 바꾸는 동안 <b>락을 쥡니다</b>. 조건도 공유 데이터입니다.</li>
        <li><b><code>if</code>가 아니라 <code>while</code>에서 확인합니다.</b> signal은 조건이 어느 한순간 참이었다고만 말해 줍니다. 깨어난 스레드가 락을 다시 얻을 때쯤이면 다른 스레드가 그 자리를 차지했을 수 있으므로 다시 확인해야 합니다.</li>
      </ul>
      <p>그림에서 생산자는 버퍼를 채우고 <code>notFull</code>에서 잠듭니다. 소비자는 버퍼를 비우면서 signal을 보내고, 비면 <code>notEmpty</code>에서 잠듭니다. 잠든 스레드는 스핀하는 스레드와 달리 CPU를 쓰지 않습니다.</p>`,
    cam: { target: [ST.cv, 2.2, 0], az: -4, el: 12, dist: 36 }, lit: 'p_buffer', look: {}, scene: 'sc_cv',
    fig: "유한 버퍼 하나",
  },
  {
    kicker: "5.4 · 세마포어", title: "세마포어", sub: "스레드를 기다리게 할 수 있는 카운터",
    body: `
      <p class="lede">다익스트라의 <b>세마포어</b>(1960년대)는 락과 조건을 정수 하나와 연산 두 개에 담았습니다.</p>
      <ul>
        <li><code>sem_wait(&amp;s)</code>(다익스트라의 P): <code>s</code>를 1 줄이고, 그 값이 음수가 되면 잠듭니다.</li>
        <li><code>sem_post(&amp;s)</code>(V): <code>s</code>를 1 늘리고, 잠든 스레드가 있으면 하나를 깨웁니다.</li>
      </ul>
      <p>시작값이 그 용도를 말해 줍니다.</p>
      ${tbl(["시작값", 'use', "의미"], [['1', "락", "한 번에 한 스레드만 들어감"], ['0', 'ordering', "다른 스레드가 post할 때까지 기다림: “A 다음에 B”"], ['N', "자원 N개", "최대 N개의 스레드가 동시에 사용"]])}
      <p>그림에서 세마포어는 ${M.SEM0}에서 시작하며, 데이터베이스 연결 ${M.SEM0}개를 나타냅니다. 스레드 ${M.WORKERS}개가 시간 단계마다 하나씩 도착하고, 각각 연결을 ${M.HOLD}단계 동안 쥡니다. 처음 ${M.SEM0}개는 곧바로 들어갑니다. 4번째와 5번째는 <code>sem_post</code>가 연결 하나를 풀어 줄 때까지 <code>sem_wait</code>에서 블록됩니다.</p>
      ${tbl(['thread', ...Array.from({ length: M.WORKERS }, (_, i) => i + 1)], [['arrives', ...M.SEMT.start.map((_, i) => i)], ["연결을 얻음", ...M.SEMT.start], ['waits', ...M.SEMT.start.map((b, i) => b - i)]])}
      <p>유한 버퍼는 세마포어 세 개로 쓸 수 있습니다. <code>empty</code>(시작값 ${M.SLOTS}, 빈 슬롯), <code>full</code>(시작값 0, 찬 슬롯), 그리고 락(시작값 1)입니다.</p>`,
    cam: { target: [ST.sem - 1.6, 2.8, 0], az: -3, el: 8, dist: 44 }, lit: 'p_semval', look: {}, scene: 'sc_sem',
    fig: "세 개짜리 세마포어",
  },
  {
    kicker: "5.5 · 교착 상태", title: "교착 상태", sub: "모두가 모두를 기다린다",
    body: `
      <p class="lede">스레드 1은 락 L1을 쥐고 L2를 원합니다. 스레드 2는 L2를 쥐고 L1을 원합니다. 둘 다 영원히 움직일 수 없습니다.</p>
      ${code(M.DEAD_CODE.flat())}
      <p>이것은 운 나쁜 끼어들기에서만 일어납니다. 스레드 1이 스레드 2가 시작하기 전에 두 락을 모두 잡으면 아무 문제가 없습니다. 그래서 교착 상태는 테스트에서는 드물고 실제 운영에서는 현실이 됩니다.</p>
      <p>코프먼, 엘픽, 쇼샤니(1971)는 교착 상태가 다음 네 가지가 동시에 모두 필요하다는 것을 보였습니다.</p>
      ${tbl(['condition', 'meaning'], M.COFFMAN)}
      <p>그러므로 하나라도 없애면 막을 수 있습니다. 가장 실용적인 대상은 네 번째입니다. 락에 <b>전체 순서</b>를 매기고 모든 스레드가 그 순서대로 잡게 합니다. 그림의 뒤쪽 절반에서는 두 스레드가 모두 L1을 먼저 잠급니다. 스레드 2는 그냥 L1을 기다리고, 스레드 1이 두 락을 얻어 끝낸 뒤 풀면 사이클이 생길 수 없습니다. (큰 프로그램은 규칙으로, 예를 들어 메모리 주소로 락의 순서를 정합니다.)</p>
      <p>다른 해결책도 있습니다. 락 하나를 더 두고 그 아래에서 모든 락을 한꺼번에 잡는 방법(점유하며 대기를 깸), 또는 <code>trylock</code>을 쓰고 다음 락이 바쁘면 쥐고 있던 것을 풀고 물러나는 방법(비선점을 깨지만, 스레드들이 계속 박자를 맞춰 물러나는 <b>라이브락</b>(livelock)의 위험이 있음). 어떤 시스템은 대신 사이클을 감지해 복구합니다. 예를 들어 데이터베이스가 트랜잭션 하나를 중단합니다.</p>`,
    cam: { target: [ST.dead - 1.0, 1.6, 0], az: -4, el: 34, dist: 34 }, lit: 'p_cycle', look: {}, scene: 'sc_dead',
    fig: "교착 상태와 그 해결",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  p_shared: { text: "코드, 전역 변수, 힙, 열린 파일은 프로세스의 모든 스레드가 공유합니다.", facts: () => M.SHARED.map((x, i) => [i + 1, x]) },
  p_stacks: { text: "각 스레드는 자기 호출과 지역 변수를 위한 자기만의 스택을 가집니다.", facts: () => [['threads', 2], ['stacks', 2]] },
  p_twopcs: { text: "스레드 둘, 여기서는 코어 둘에 있으며, 각자 프로그램 카운터와 레지스터를 가집니다.", facts: () => M.OWN.map((x, i) => [i + 1, x]) },
  p_t1: { text: "스레드 1의 증가: load, add, store.", facts: s => { const k = M.raceAt(at(s, 'k_race')).k; const st = M.STEPS[k - 1]; return [['eax', st?.eax1 ?? '—']]; } },
  p_t2: { text: "스레드 2의 증가: 같은 명령어 세 개.", facts: s => { const k = M.raceAt(at(s, 'k_race')).k; const st = M.STEPS[k - 1]; return [['eax', st?.eax2 ?? '—']]; } },
  p_counter: { text: "공유 카운터. 각 스레드가 상대가 저장하기 전에 읽었으므로 증가 하나가 사라집니다.", facts: s => { const k = M.raceAt(at(s, 'k_race')).k; return [['value', k ? M.STEPS[k - 1].mem : M.START], ["올바른 값", M.WANT]]; } },
  p_csec: { text: "임계 구역: 락을 쥔 스레드만 안에 있을 수 있습니다.", facts: s => [['inside', M.holder(M.lockAt(at(s, 'k_lock'))) ?? 'nobody']] },
  p_lockflag: { text: "락의 플래그. test-and-set은 이것을 읽고 1로 설정하는 일을 원자적 한 단계로 합니다.", facts: s => [['flag', M.holder(M.lockAt(at(s, 'k_lock'))) ? 1 : 0]] },
  p_tascode: { text: "스핀 락: test-and-set이 0을 반환할 때까지 반복합니다.", facts: () => [["x86 명령어", 'xchg']] },
  p_buffer: { text: "유한 버퍼: count는 찬 슬롯이 몇 개인지 알려 줍니다.", facts: s => [['count', Math.round(M.cvAt(at(s, 'k_cv')).n)], ['slots', M.SLOTS]] },
  p_producer: { text: "버퍼가 가득 차 있는 동안 생산자는 notFull에서 잠듭니다.", facts: s => [["상태", M.cvAt(at(s, 'k_cv')).full ? 'asleep' : 'producing']] },
  p_consumer: { text: "버퍼가 비어 있는 동안 소비자는 notEmpty에서 잠듭니다.", facts: s => [["상태", M.cvAt(at(s, 'k_cv')).empty ? 'asleep' : 'consuming']] },
  p_putcode: { text: "put(): wait는 락을 쥔 채 while 반복문 안에 있습니다.", facts: () => [['wakes', 'notEmpty']] },
  p_semval: { text: "세마포어의 값: 빈 연결 수. sem_wait는 하나를 가져가거나 블록되고, sem_post는 하나를 돌려줍니다.", facts: s => [['value', M.semValue(M.semAt(at(s, 'k_sem')).beat)]] },
  p_workers: { text: "스레드 다섯 개가 연결 세 개를 공유합니다. 둘은 기다려야 합니다.", facts: () => M.SEMT.start.map((b, i) => [`thread ${i + 1}`, `waits ${b - i}`]) },
  p_locks: { text: "락 둘, 각각 최대 한 스레드가 쥡니다.", facts: () => [['locks', 2]] },
  p_dthreads: { text: "스레드 둘, 각각 두 락이 모두 필요합니다.", facts: s => [['order', M.deadAt(at(s, 'k_dead')).half ? "둘 다 L1 먼저" : 'opposite']] },
  p_cycle: { text: "쥐고 기다립니다. 그 사이에 사이클이 있으면 교착 상태입니다.", facts: s => [['cycle', M.deadAt(at(s, 'k_dead')).half ? 'none' : 'yes']] },
};
