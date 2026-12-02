// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const code = lines => `<pre class="code">${lines.map(l => l.replace(/&/g, '&amp;').replace(/</g, '&lt;')).join('\n')}</pre>`;
const s0 = M.spaceAt(0);

export const PAGES = [
  {
    kicker: "2장", title: "과정", sub: "실행 중인 프로그램",
    body: `
      <p class="lede">프로그램은 디스크에 있는 명령어 파일입니다. <b>프로세스</b>는 실행 중인 그 프로그램입니다. 메모리에 올라와 있고, CPU 하나 몫의 상태를 가지며, 커널이 그것을 추적합니다.</p>
      <p>같은 프로그램을 두 번 실행하면 프로그램 하나에서 프로세스 두 개가 생기고, 각각 자기 메모리와 코드 안의 자기 위치를 가집니다.</p>
      <p>프로세스는 다음으로 이루어집니다.</p>
      <ul>
        <li><b>주소 공간</b>: 프로세스가 볼 수 있는 메모리. 그림(장난감 ${M.SPACE_KB} KB 공간)에서는 맨 아래에 <b>코드</b>가 있고, 그 위에 <b>데이터</b>(전역 변수), 그 위에 <b>힙</b>이 있어서 프로그램이 <code>malloc</code>을 호출하면 위로 자랍니다. <b>스택</b>은 꼭대기에서 시작해 함수 호출마다 프레임 하나씩 아래로 자랍니다. 그 사이의 공간은 비어 있습니다.</li>
        <li><b>레지스터</b>: 특히 <b>프로그램 카운터</b>(PC: 다음 명령어)와 <b>스택 포인터</b>(SP: 스택의 꼭대기).</li>
        <li><b>열린 파일</b>: 작은 정수로 번호가 붙습니다. 모든 프로세스는 0(표준 입력), 1(표준 출력), 2(표준 오류)로 시작합니다.</li>
      </ul>
      <p>힙과 스택은 서로를 향해 자랍니다. 그림에서는 각각 ${M.HEAP_GROW} KB 자랐다가 돌아오고, 쉴 때 빈 틈은 ${M.FREE_KB(s0).toFixed(0)} KB입니다. 실제 64비트 주소 공간은 너무 커서 둘이 만날 일은 사실상 없고, 물리 메모리가 먼저 바닥납니다.</p>`,
    cam: { target: [ST.space + 0.6, 2.6, 0], az: -14, el: 12, dist: 34 }, lit: 'p_heap', look: {}, scene: 'sc_space',
    fig: "주소 공간",
  },
  {
    kicker: "2.1 · 상태", title: "실행, 준비, 대기", sub: "프로세스가 있을 수 있는 곳",
    body: `
      <p class="lede">CPU 코어 하나에서는 한 번에 프로세스 하나만 실행됩니다. 나머지는 기다리고 있으며, 무엇을 기다리는지가 중요합니다.</p>
      <ul>
        <li><b>실행</b>(running): CPU 위에서 명령어를 실행하는 중.</li>
        <li><b>준비</b>(ready): 지금 당장 실행할 수 있지만, 다른 프로세스가 CPU를 쓰는 중.</li>
        <li><b>대기</b>(blocked 또는 waiting): 무언가가 일어날 때까지 실행할 수 없음. 대개 I/O 요청이 끝나는 것을 기다림.</li>
      </ul>
      <p>그림은 프로세스 하나가 이동하는 경로를 따라갑니다.</p>
      ${tbl(['from', 'to', 'because'], M.TOUR.filter(([a, b]) => a !== b))}
      <p>준비에서 실행으로 옮기는 것은 스케줄러뿐입니다. 대기는 기계에게 낭비된 시간이 아닙니다. 이 프로세스가 밀리초 걸리는 디스크를 기다리는 동안 스케줄러는 대신 준비 상태의 프로세스를 실행합니다. 프로세스가 대기에서 곧바로 실행으로 가는 일은 없습니다. I/O가 끝나면 준비 프로세스들에 다시 합류해서 차례를 기다립니다.</p>
      <p>프로세스의 일생을 감싸는 상태가 둘 더 있습니다. 생성되는 중인 상태와, 끝났지만 아직 정리되지 않은 상태(<b>좀비</b>, 2.4 페이지)입니다.</p>`,
    cam: { target: [ST.states, 0.8, 0], az: -4, el: 42, dist: 34 }, lit: 'p_proc', look: {}, scene: 'sc_states',
    fig: "프로세스 하나의 상태",
  },
  {
    kicker: "2.2 · 컨텍스트 스위치", title: "PCB와 컨텍스트 스위치", sub: "프로세스를 멈추고 다시 시작하는 방법",
    body: `
      <p class="lede">프로세스가 무엇을 하던 중간에 멈췄다가 나중에 아무 일도 없었던 것처럼 이어 가려면, 커널이 정확히 어디까지 했는지 저장해야 합니다.</p>
      <p>커널은 모든 프로세스마다 <b>프로세스 제어 블록</b>(PCB)을 둡니다. 리눅스에서는 <code>task_struct</code>라고 부릅니다. 여기에는 다음이 들어 있습니다.</p>
      <ul>${M.PCB_FIELDS.map(f => `<li>${f};</li>`).join('')}</ul>
      <p>프로세스 A에서 프로세스 B로의 <b>컨텍스트 스위치</b>는 타이머 인터럽트나 블록되는 시스템 호출 뒤에 커널 안에서 일어납니다.</p>
      <ol>
        <li>A의 레지스터(PC와 SP 포함)를 A의 PCB에 저장합니다.</li>
        <li>A를 준비(또는 대기)로 표시합니다.</li>
        <li>B가 저장해 둔 레지스터를 B의 PCB에서 CPU로 불러오고, B의 페이지 테이블로 전환합니다.</li>
        <li>커널에서 복귀합니다. CPU는 B가 저장해 둔 PC에서 이어 갑니다.</li>
      </ol>
      <p>그림(레지스터 값은 가상의 예)에서는 A의 ${M.REGS.join(', ')}이 PCB로 들어가고, B의 것이 자기 PCB에서 나옵니다. B는 멈췄던 명령어인 <code>pc = ${M.PCB_B.regs[0]}</code>에서 이어 갑니다.</p>
      <p>전환에는 마이크로초가 걸리지만 순수한 오버헤드입니다. 그동안 어떤 프로그램도 진행하지 못하고, 이후 B는 CPU 캐시가 A의 데이터로 가득 찬 것을 발견합니다. 타임 슬라이스가 마이크로초가 아니라 밀리초 단위로 긴 이유 중 하나입니다.</p>`,
    cam: { target: [ST.ctx, 2.6, 0], az: -4, el: 12, dist: 40 }, lit: 'p_cpuregs', look: {}, scene: 'sc_ctx',
    fig: "컨텍스트 스위치 하나",
  },
  {
    kicker: "2.3 · fork()", title: "프로세스 만들기", sub: "fork()는 한 번 호출되고 두 번 반환된다",
    body: `
      <p class="lede">유닉스 계열 시스템(리눅스, macOS)에서는 새 프로세스를 모두 기존 프로세스를 복사해서 만듭니다.</p>
      ${code(M.FORK_CODE)}
      <p><code>fork()</code>는 <b>부모</b>를 복사한 <b>자식</b>을 만듭니다. 같은 코드, 메모리(변수, 힙, 스택)의 복사본, 같은 열린 파일, 프로그램 안의 같은 위치를 가집니다. 그다음 둘 다 <code>fork()</code>의 반환 지점에서 이어 갑니다. 유일한 차이는 반환값입니다.</p>
      <ul>
        <li>부모에게는 자식의 프로세스 ID(여기서는 ${M.CHILD}),</li>
        <li>자식에게는 0,</li>
        <li>자식을 만들지 못했으면 부모에게 −1.</li>
      </ul>
      <p>그래서 <code>if</code>가 각 프로세스를 제 갈 길로 보냅니다. 자식은 <b>자기 복사본</b>의 <code>x</code>에 1을 더해 ${M.X0 + 1}를 출력하고, 부모의 <code>x</code>는 여전히 ${M.X0}입니다. fork 뒤에는 메모리를 공유하지 않습니다.</p>
      <p>어느 줄이 먼저 출력되는지는 스케줄러에 달려 있으며, 어느 순서든 올바른 출력입니다.</p>
      <p>fork할 때마다 그 뒤의 코드를 실행하는 프로세스가 두 배가 됩니다. 그 시점에 존재하는 모든 프로세스가 각각 <code>fork()</code>를 세 번 연달아 호출하면 프로세스가 ${M.forks(3)}개 남습니다. (복사는 들리는 것보다 가볍습니다. 커널은 메모리를 공유하다가 한쪽이 쓸 때만 페이지를 복사하며, 이를 <b>쓰기 시 복사</b>(copy-on-write)라고 합니다.)</p>`,
    cam: { target: [ST.fork - 1.4, 2.4, 0], az: -4, el: 12, dist: 46 }, lit: 'p_child', look: {}, scene: 'sc_fork',
    fig: 'fork()',
  },
  {
    kicker: "2.4 · exec()와 wait()", title: "새 프로그램 실행하기", sub: "셸이 명령을 실행하는 방법",
    body: `
      <p class="lede"><code>fork()</code>는 같은 프로그램의 복사본을 만듭니다. <b>다른</b> 프로그램을 실행하려면 복사본이 자기 자신을 대체합니다.</p>
      <p><code>exec()</code>(리눅스의 시스템 호출은 <code>execve</code>이고, <code>execvp</code> 같은 라이브러리 함수 뒤에 있습니다)는 호출한 프로세스 안에 새 프로그램을 올립니다. 새 코드, 새 데이터, 새 힙과 스택이 생깁니다. 프로세스 ID는 그대로이고 열린 파일도 열린 채로 있습니다. 성공하면 <b>절대 반환하지 않습니다</b>. 호출한 코드가 사라졌기 때문입니다.</p>
      <p><code>wait()</code>(또는 <code>waitpid</code>)는 자식이 끝날 때까지 부모를 블록하고, 자식의 <b>종료 상태</b>를 수거합니다. 셸은 모든 명령을 이렇게 실행합니다.</p>
      ${code(M.SHELL)}
      <ol>${M.EXEC_STEPS.map(s => `<li>${s[0].toUpperCase() + s.slice(1)}.</li>`).join('')}</ol>
      <p>종료했지만 아직 wait되지 않은 자식이 <b>좀비</b>입니다. 메모리는 해제되었지만, 부모가 종료 상태를 읽을 수 있도록 PCB는 남아 있습니다. 부모가 먼저 종료하면 고아가 된 자식은 init(PID 1) 또는 지정된 “subreaper”가 입양하여 wait합니다.</p>
      <p>fork와 exec를 나눈 덕분에 셸은 둘 사이에서 자식을 설정할 수 있습니다. 예를 들어 표준 출력을 파일(<code>ls &gt; out.txt</code>)이나 파이프로 돌릴 수 있습니다.</p>`,
    cam: { target: [ST.exec - 1.4, 2.2, 0], az: -4, el: 12, dist: 46 }, lit: 'p_lschild', look: {}, scene: 'sc_exec',
    fig: "fork, exec, wait",
  },
  {
    kicker: "2.5 · 파이프", title: "대화하는 프로세스", sub: "ls | wc -l",
    body: `
      <p class="lede">프로세스끼리는 메모리를 공유하지 않으므로, 함께 일하려면 커널에 데이터를 옮겨 달라고 요청합니다. 가장 간단한 방법이 <b>파이프</b>입니다.</p>
      <p>파이프는 커널 안의 버퍼로, 쓰는 쪽 끝과 읽는 쪽 끝이 있습니다. 셸은 <code>ls | wc -l</code>을 실행할 때 파이프를 만들고, 두 번 fork하고, <code>ls</code>의 표준 출력을 쓰는 쪽에, <code>wc</code>의 표준 입력을 읽는 쪽에 연결한 뒤, 각 프로그램을 exec합니다. 어느 프로그램도 이를 모르고, 각자 평소처럼 쓰거나 읽을 뿐입니다.</p>
      <ul>
        <li>파이프가 <b>가득 차</b> 있으면, 읽는 쪽이 일부를 꺼낼 때까지 쓰는 쪽이 블록됩니다.</li>
        <li>파이프가 <b>비어</b> 있으면, 쓰는 쪽이 일부를 넣을 때까지 읽는 쪽이 블록됩니다.</li>
        <li>쓰는 쪽 끝이 모두 닫히면, 빈 파이프를 읽을 때 0이 반환됩니다. 파일의 끝입니다. <code>wc</code>가 개수를 출력할 때를 아는 방법입니다.</li>
      </ul>
      <p>리눅스의 파이프는 기본으로 ${M.PIPE_BYTES.toLocaleString('en-US')}바이트를 담습니다(${M.PAGE.toLocaleString('en-US')}바이트 페이지 ${M.PIPE_PAGES}개). 그림(${M.SLOTS}슬롯)에서는 <code>ls</code>가 <code>wc</code>가 읽는 것보다 빨리 쓰므로 파이프가 가득 차서 <code>ls</code>가 블록됩니다. 그다음 파이프가 비워지고, <code>wc</code>는 빈 파이프에서 기다립니다.</p>
      <p>블록은 공짜로 조율을 해 줍니다. 더 빠른 프로세스는 계속 돌지 않고 멈춰 있고, 스케줄러가 다른 것을 실행합니다. 5장에서는 같은 종류의 유한 버퍼를 락과 조건 변수로 만듭니다.</p>`,
    cam: { target: [ST.pipe, 1.2, 0], az: -4, el: 22, dist: 44 }, lit: 'p_pipebuf', look: {}, scene: 'sc_pipe',
    fig: "파이프 하나",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  p_space: { text: "프로세스의 주소 공간: 프로세스가 쓸 수 있는 모든 주소. 코드와 데이터는 크기가 고정이고, 힙과 스택은 변합니다.", facts: s => { const p = M.spaceAt(at(s, 'k_space')); return [['size', `${M.SPACE_KB} KB (장난감)`], ["빈 틈", `${(p.stack - p.heap).toFixed(1)} KB`]]; } },
  p_heap: { text: "힙: 프로그램이 실행 중에 요청하는 메모리(malloc, new). 높은 주소 쪽으로 자랍니다.", facts: s => [["힙의 꼭대기", `${M.spaceAt(at(s, 'k_space')).heap.toFixed(1)} KB`]] },
  p_stack: { text: "스택: 함수 호출마다 프레임 하나(지역 변수, 복귀 주소). 낮은 주소 쪽으로 자랍니다.", facts: s => [["스택의 꼭대기", `${M.spaceAt(at(s, 'k_space')).stack.toFixed(1)} KB`]] },
  p_regs: { text: "CPU의 레지스터는 지금 실행 중인 프로세스의 것입니다. PC는 다음 명령어를, SP는 스택의 꼭대기를 가리킵니다.", facts: () => [['PC', "코드 안으로"], ['SP', "스택 안으로"]] },
  p_files: { text: "열린 파일, 0부터 번호가 붙습니다. 모든 프로세스는 표준 입력, 출력, 오류로 시작합니다.", facts: () => [['0', 'stdin'], ['1', 'stdout'], ['2', 'stderr']] },
  p_nodes: { text: "세 가지 상태. 코어당 프로세스 하나가 실행 중이고, 준비 상태는 CPU를 기다리며, 대기 상태는 이벤트를 기다립니다.", facts: s => [['now', M.statesAt(at(s, 'k_states')).at]] },
  p_edges: { text: "스케줄됨과 선점됨은 스케줄러가 하는 전이이고, 대기와 I/O 완료는 프로그램의 요청과 장치의 인터럽트를 따릅니다.", facts: () => [["대기 → 실행", "직접은 절대 안 됨"]] },
  p_proc: { text: "상태를 한 바퀴 도는 프로세스 하나.", facts: s => { const p = M.statesAt(at(s, 'k_states')); return [["상태", p.at], ['why', M.TOUR[p.k][2]]]; } },
  p_cpuregs: { text: "CPU의 레지스터: 스위치하는 동안 한 PCB에 저장되고 다른 PCB에서 불러와집니다.", facts: s => { const c = M.ctxAt(at(s, 'k_ctx')); return [['phase', c.load > 0.5 ? 'loaded' : c.save > 0.5 ? "저장, 불러오는 중" : 'saving']]; } },
  p_pcbA: { text: "프로세스 제어 블록: 커널이 이 프로세스를 멈췄다가 나중에 다시 시작하는 데 필요한 모든 것.", facts: () => M.PCB_FIELDS.slice(0, 4).map((f, i) => [i + 1, f]) },
  p_pcbB: { text: "프로세스 B의 PCB에는 B가 마지막으로 멈췄을 때 저장된 레지스터가 들어 있습니다.", facts: () => [['pid', M.PCB_B.pid], ["저장된 pc", M.PCB_B.regs[0]]] },
  p_forkcode: { text: "fork() 호출 한 번, 반환 두 번: if가 부모와 자식을 각자의 길로 보냅니다.", facts: () => [["부모에서", `fork() = ${M.CHILD}`], ["자식에서", "fork() = 0"]] },
  p_parent: { text: "부모는 자식의 PID를 받고 fork() 뒤에서 이어 갑니다.", facts: () => [['PID', M.PARENT], ['x', M.X0]] },
  p_child: { text: "자식: 부모의 메모리, 파일, 위치를 복사한 것이며 자기 PID를 가집니다. 자식의 변경은 부모에게 닿지 않습니다.", facts: s => [['PID', M.CHILD], ['x', M.forkAt(at(s, 'k_fork')).child > 0.5 ? M.X0 + 1 : M.X0]] },
  p_shell: { text: "셸: 명령을 읽고, fork하고, 자식에서 exec하고, 기다리고, 반복합니다.", facts: s => [['step', M.EXEC_STEPS[M.execAt(at(s, 'k_exec')).k]]] },
  p_lschild: { text: "자식: exec 전후로 PID는 같지만 프로그램은 다릅니다.", facts: s => [['program', M.execAt(at(s, 'k_exec')).k >= 1 ? 'ls' : "셸 (복사본)"]] },
  p_zombie: { text: "좀비는 부모가 wait할 때까지 종료 상태만 가지고 있습니다.", facts: () => [["수거하는 쪽", "wait / waitpid"], ["고아를 입양하는 쪽", "init (PID 1) 또는 subreaper"]] },
  p_writer: { text: "ls는 파일 목록을 표준 출력에 쓰며, 셸이 그것을 파이프에 연결했습니다.", facts: s => [["상태", M.pipeAt(at(s, 'k_pipe')).full ? "블록됨: 파이프 가득 참" : 'writing']] },
  p_reader: { text: "wc -l은 파이프에 연결된 표준 입력을 읽고, 파일 끝까지 줄을 셉니다.", facts: s => [["상태", M.pipeAt(at(s, 'k_pipe')).empty ? "블록됨: 파이프 비어 있음" : 'reading']] },
  p_pipebuf: { text: "파이프: 커널 안의 유한 버퍼. 가득 차면 쓰는 쪽이, 비어 있으면 읽는 쪽이 블록됩니다.", facts: s => [["리눅스 기본값", `${M.PIPE_BYTES.toLocaleString('en-US')} bytes`], ['figure', `슬롯 ${M.SLOTS}개 중 ${Math.round(M.pipeAt(at(s, 'k_pipe')).fill)}개`]] },
};
