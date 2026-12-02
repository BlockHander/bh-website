// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const code = lines => `<pre class="code">${lines.map(l => l.replace(/&/g, '&amp;').replace(/</g, '&lt;')).join('\n')}</pre>`;
const per = 1000 / M.HZ_CHOICES[0], perMax = 1000 / M.HZ_CHOICES.at(-1);

export const PAGES = [
  {
    kicker: "1장", title: "운영체제가 하는 일", sub: "기계 한 대, 프로그램 여러 개, 저마다 자기 혼자뿐이라고 믿는다",
    body: `
      <p class="lede">노트북에는 프로세서 코어 몇 개와 메모리 하나, 디스크 하나가 있습니다. 지금 이 순간에도 수백 개의 프로그램이 실행 중입니다. 프로그램은 저마다 기계 전체를 혼자 쓰는 것처럼 작성되어 있습니다.</p>
      <p><b>운영체제</b>가 이것을 충분히 사실처럼 만들어 줍니다. 그림(가상의 예)에서는 프로그램 세 개가 CPU 하나를 한 번에 한 조각씩 번갈아 씁니다. 각 프로그램이 항상 실행되는 것처럼 보일 만큼 빠릅니다. 메모리는 프레임으로 나뉩니다. 프레임은 이렇게 나뉩니다. 커널 몫 ${M.MEM.kernel}, 프로그램마다 자기 몫 ${M.MEM.each}, 빈 프레임 ${M.FREE_FRAMES}. 지금 실행 중인 프로그램은 빨갛게 켜지고, 그 프로그램의 메모리도 그렇습니다.</p>
      <p>이것이 운영체제의 세 가지 일 중 첫째이며, 이 책의 세 부분이기도 합니다.</p>
      <ul>
        <li><b>가상화.</b> CPU 하나를 여러 개로(프로세스와 스케줄링, 2장과 3장), 메모리 하나를 여러 개의 개인 메모리로(가상 메모리, 4장) 바꿉니다.</li>
        <li><b>동시성.</b> 여러 일이 한꺼번에 일어나도 공유 데이터가 망가지지 않게 합니다. 스레드, 락, 교착 상태를 다룹니다(5장).</li>
        <li><b>영속성.</b> 전원이 꺼져도 남는 장치에 데이터를 안전하게 보관합니다. 디스크, 파일, 충돌 복구를 다룹니다(6장).</li>
      </ul>
      <p>이 모든 일을 하는 프로그램이 <b>커널</b>입니다. 운영체제 중에서 하드웨어를 완전히 통제하며 실행되는 부분입니다. 이 장은 커널이 어떻게 그 통제권을 지키면서도 방해가 되지 않는지를 다룹니다.</p>`,
    cam: { target: [ST.share, 1.4, 0], az: -6, el: 30, dist: 38 }, lit: 'p_progs', look: {}, scene: 'sc_share',
    fig: "프로그램 세 개, 기계 한 대",
  },
  {
    kicker: "1.1 · 보호", title: "사용자 모드와 커널 모드", sub: "CPU의 비트 하나가 코드가 할 수 있는 일을 정한다",
    body: `
      <p class="lede">어떤 프로그램이든 무엇이든 할 수 있다면, 버그 있는 프로그램 하나가 디스크를 지우거나, 다른 프로그램의 메모리를 읽거나, CPU를 영영 돌려주지 않을 수 있습니다. 그래서 하드웨어 자체가 경계선을 강제합니다.</p>
      <p>CPU는 두 <b>모드</b> 중 하나로 실행됩니다. <b>커널 모드</b>에서는 모든 명령어가 허용됩니다. <b>사용자 모드</b>에서는 <b>특권 명령어</b>가 허용되지 않습니다. 특권 명령어는 다음과 같은 일을 할 수 있기 때문입니다.</p>
      <ul>${M.PRIV.map(p => `<li>${p};</li>`).join('')}</ul>
      <p>x86 프로세서에는 권한 수준이 ${M.RINGS}개, 링 0부터 ${M.RINGS - 1}까지 있습니다. 리눅스, 윈도우, macOS는 둘만 쓰는데, 링 ${M.KRING}은 커널용이고 링 ${M.URING}는 프로그램용입니다.</p>
      <p>사용자 모드의 프로그램이 특권 명령어를 실행하려 하면 실행되지 않습니다. 대신 CPU가 커널로 <b>트랩</b>되고, 커널은 대개 그 프로그램을 종료시킵니다(리눅스에서는 <code>SIGSEGV</code>나 <code>SIGILL</code> 같은 시그널로). 이것이 그림의 앞쪽 절반입니다.</p>
      <p>뒤쪽 절반은 합법적인 진입 방법입니다. 프로그램이 <b>시스템 호출</b>로 커널에 <b>요청</b>합니다. 프로그램은 커널이 미리 정해 둔 진입점으로만 커널에 들어가고, 커널은 요청을 검사해 커널 모드에서 일을 처리한 뒤 사용자 모드로 돌아옵니다. 프로그램은 무엇이든 요청할 수 있지만, 스스로 할 수 있는 일은 없습니다.</p>`,
    cam: { target: [ST.modes, 2.2, 0], az: -10, el: 18, dist: 43 }, lit: 'p_wall', look: {}, scene: 'sc_modes',
    fig: "모드 둘, 관문 하나",
  },
  {
    kicker: "1.2 · 시스템 호출", title: "커널에 요청하기", sub: "read(), 단계별로",
    body: `
      <p class="lede">프로그램이 파일을 열거나, 패킷을 보내거나, 다른 프로그램을 시작하거나, 시간을 물을 때마다 시스템 호출을 합니다. 여기서는 x86-64 CPU의 리눅스에서 <code>read</code> 하나를 봅니다.</p>
      ${code(M.CODE.filter(Boolean))}
      <ol>${M.STEPS.map(s => `<li>${s[0].toUpperCase() + s.slice(1)}.</li>`).join('')}</ol>
      <p>프로그램은 커널 안의 주소를 지정하지 않습니다. <b>번호</b>를 지정하고, (부팅 때 커널 메모리에 만들어 둔) 커널의 <b>트랩 테이블</b>이 호출 번호 ${M.READ_NO}번이 어디로 가는지 알려 줍니다. 리눅스 x86-64의 번호 몇 개는 다음과 같습니다.</p>
      ${tbl(["호출 번호", 'call'] , M.SYSCALLS.map(([n, c]) => [n, `<code>${c}</code>`]))}
      <p>트랩은 프로그램의 레지스터를 저장해 두어, 복귀할 때 그대로 복원할 수 있게 합니다. 핸들러는 호출한 쪽에 버그가 있거나 악의가 있을 수 있으므로 <b>모든 인수를 검사</b>합니다(<code>fd</code>가 이 프로세스의 열린 파일인가? <code>buf</code>가 이 프로세스가 가진 메모리인가?). 결과는 레지스터로 돌아옵니다. 여기서는 읽은 바이트 수 <code>n</code>이며, 요청이 모두 충족되면 ${M.WANT}입니다.</p>
      <p><code>printf</code>나 <code>fopen</code> 같은 라이브러리 함수는 시스템 호출이 아닙니다. 커널이 필요할 때 시스템 호출(<code>write</code>, <code>open</code>)을 하는 평범한 코드입니다.</p>`,
    cam: { target: [ST.syscall - 1.4, 2.4, 0], az: -6, el: 16, dist: 46 }, lit: 'p_table', look: {}, scene: 'sc_syscall',
    fig: "시스템 호출 하나",
  },
  {
    kicker: "1.3 · 인터럽트", title: "CPU 되찾기", sub: "타이머와 장치",
    body: `
      <p class="lede">시스템 호출은 프로그램이 스스로 커널로 들어가기로 선택하는 것입니다. 하지만 무한 루프에 빠진 프로그램은 결코 선택하지 않습니다. 커널은 어떻게 CPU를 되찾을까요?</p>
      <p><b>타이머 인터럽트</b>로 되찾습니다. 부팅할 때 커널은 일정한 속도로 CPU를 인터럽트하는 하드웨어 타이머를 시작합니다. 인터럽트가 일어날 때마다 실행 중이던 것을 저장하고, 프로그램이 무엇을 하던 중이든 커널의 핸들러로 점프합니다. 리눅스는 초당 틱 수가 ${M.HZ_CHOICES.join(', ').replace(/, (\d+)$/, ' or $1')} 중 하나가 되도록 빌드되므로, 틱 간격은 ${per} ms부터 ${perMax} ms까지입니다.</p>
      <p>그림에서 타이머는 초당 ${M.HZ}번, 즉 ${M.TICK_MS} ms마다 틱합니다. 프로그램 A의 타임 슬라이스는 틱 ${M.QUANTUM_TICKS}개, ${M.QUANTUM_MS} ms입니다. 틱마다 커널이 잠깐 실행되어 A에 시간이 남았음을 확인하고 A로 돌아갑니다. 슬라이스가 끝나는 틱에서는 커널이 프로그램 B로 <b>전환</b>합니다. 이것이 <b>선점</b>(preemption)입니다. 프로그램이 CPU를 내놓지 않았는데도 잃는 것입니다.</p>
      <p>장치도 인터럽트합니다. 읽기를 끝낸 디스크, 패킷을 받은 네트워크 카드, 눌린 키가 각각 인터럽트를 일으키고, 커널의 핸들러가 기다리던 프로그램을 깨웁니다.</p>
      ${tbl(["침입 경로", "원인:", 'example'], [["시스템 호출", "프로그램, 의도적으로", "<code>read</code>, <code>fork</code>"], ["예외(폴트)", "프로그램, 실수로", "0으로 나누기, 잘못된 주소"], ['interrupt', "하드웨어, 언제든", "타이머, 디스크, 키보드"]])}
      <p>이 세 가지가 커널로 들어가는 유일한 길입니다. 이 셋 덕분에 커널은 항상 제어권을 되찾습니다.</p>`,
    cam: { target: [ST.timer, 1.8, 0], az: -2, el: 10, dist: 54 }, lit: 'p_ticks', look: {}, scene: 'sc_timer',
    fig: "타이머 틱",
  },
  {
    kicker: "1.4 · 부팅", title: "전원 켜기부터 셸까지", sub: "각 단계가 다음 단계를 불러온다",
    body: `
      <p class="lede">전원이 켜지면 메모리는 비어 있고 커널도 없습니다. 누군가 커널을 올려야 합니다.</p>
      ${tbl(['stage', "하는 일"], M.BOOT)}
      <p><b>펌웨어</b>는 메인보드의 칩에 들어 있어서 전원을 켜면 바로 있습니다. 요즘 PC에서는 <b>UEFI</b>입니다(옛 PC는 BIOS를 썼습니다). 펌웨어는 하드웨어를 점검하고 디스크에서 <b>부트 로더</b>(많은 리눅스 시스템에서는 GRUB)를 찾습니다. 부트 로더가 <b>커널</b>을 메모리에 올리고 그리로 점프합니다.</p>
      <p>커널은 커널 모드에서 시작하여, 이후의 페이지들이 의존하는 모든 것을 준비합니다.</p>
      <ul>${M.KERNEL_DOES.map(k => `<li>${k};</li>`).join('')}</ul>
      <p>첫 프로세스인 <b>init</b>은 프로세스 ID 1을 받습니다(요즘 대부분의 리눅스에서는 <code>systemd</code>입니다). 사용자 모드에서 처음 실행되는 코드이며, 다른 모든 프로세스가 여기서 갈라져 나옵니다.</p>
      <p>순서가 중요합니다. 트랩 테이블과 타이머는 어떤 프로그램이 실행되기 <b>전에</b> 설치되므로, 사용자 코드가 생길 때쯤 커널은 이미 돌아오는 모든 길을 쥐고 있습니다.</p>`,
    cam: { target: [ST.boot, 1.6, 0], az: -4, el: 20, dist: 62 }, lit: 'p_stages', look: {}, scene: 'sc_boot',
    fig: "부팅 순서",
  },
  {
    kicker: "1.5 · 커널 설계", title: "모놀리식 커널과 마이크로커널", sub: "커널 모드에 얼마나 넣을 것인가",
    body: `
      <p class="lede">커널 모드에서 실행되는 것은 무엇이든 기계 전체를 멈추게 하거나 위험에 빠뜨릴 수 있습니다. 그렇다면 커널 모드에 얼마나 넣어야 할까요?</p>
      <p><b>모놀리식 커널</b>(monolithic kernel)은 모든 서비스를 커널 공간에 넣습니다. ${M.MONO.join(', ')}. 요청은 커널에 한 번 들어갔다가 한 번 나오고, 안에서는 서비스끼리 평범한 함수로 서로를 호출합니다. 빠르며, 리눅스가 이 방식입니다(실행 중에 드라이버를 <b>모듈</b>로 올릴 수 있지만 그래도 커널 모드에서 실행됩니다).</p>
      <p><b>마이크로커널</b>(microkernel)은 커널 모드에 최소한(${M.MICRO_K.join(', ')})만 두고, ${M.MICRO_U.join(', ')} 같은 나머지는 메시지를 주고받는 평범한 사용자 프로세스로 실행합니다. 드라이버가 죽어도 다시 시작하면 되는 프로세스일 뿐입니다. MINIX 3와 seL4가 마이크로커널이며, seL4의 커널은 코드가 명세와 일치함을 기계로 검증한 증명이 있습니다.</p>
      <p>대가는 경계 넘기입니다. 그림(단순화한 경로)에서 모놀리식 커널의 파일 읽기 한 번은 사용자와 커널의 경계를 ${M.CROSS_MONO}번 넘습니다. 마이크로커널에서는 메시지가 ${M.MESSAGES}개(앱에서 파일 서버로, 파일 서버에서 드라이버로 갔다가 돌아오고, 파일 서버에서 앱으로)이고, 각각 커널로 들어갔다 나오므로 경계를 ${M.CROSS_MICRO}번 넘습니다.</p>
      <p>실제 시스템은 둘을 섞습니다. macOS의 커널인 XNU는 Mach 마이크로커널과 BSD 코드를 하나의 커널 주소 공간에서 결합하고, 윈도우도 대부분의 서비스를 커널 모드에서 실행합니다. 설계가 어떻든 이 책의 나머지는 같은 세 가지 일, 곧 가상화, 조율, 영속성입니다.</p>`,
    cam: { target: [ST.designs, 1.8, 0], az: -4, el: 16, dist: 64 }, lit: 'p_micro', look: {}, scene: 'sc_designs',
    fig: "두 가지 커널 설계",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  p_cpu: { text: "CPU 코어 하나는 한 번에 명령어 흐름 하나를 실행합니다. 커널이 프로그램 사이를 빠르게 전환해서, 모두가 동시에 실행되는 것처럼 보입니다.", facts: s => [['running', M.PROGS[M.shareAt(at(s, 'k_share')).run]]] },
  p_progs: { text: "프로그램 세 개. 저마다 CPU와 메모리 전체를 혼자 쓰는 것처럼 작성되었습니다. 운영체제가 둘 다 가상화합니다.", facts: s => [["지금 실행 중", M.PROGS[M.shareAt(at(s, 'k_share')).run]], ['waiting', M.PROGS.length - 1]] },
  p_memory: { text: "프레임으로 나뉜 메모리: 커널의 프레임, 그다음 각 프로그램의 전용 영역. 프로그램은 다른 프로그램의 프레임을 건드릴 수 없습니다.", facts: () => [['frames', M.MEM.frames], ['kernel', M.MEM.kernel], ["각 프로그램", M.MEM.each], ['free', M.FREE_FRAMES]] },
  p_disk: { text: "영속 저장 장치: 전원이 꺼져도 데이터를 보관합니다. 프로그램은 커널의 파일 시스템을 통해서만 접근할 수 있습니다.", facts: () => [['job', 'persistence']] },
  p_userspace: { text: "사용자 모드: 평범한 명령어만 허용됩니다. 프로그램이 여기서 실행됩니다.", facts: () => [["x86 링", M.URING]] },
  p_kernelspace: { text: "커널 모드: 모든 명령어가 허용되며, 모든 장치와 전체 메모리에 접근할 수 있습니다.", facts: () => [["x86 링", M.KRING]] },
  p_gate: { text: "시스템 호출은 커널이 부팅 때 정해 둔 진입점으로만 커널에 들어갑니다.", facts: () => [["명령어 (x86-64)", 'syscall']] },
  p_wall: { text: "사용자 모드에서 특권 명령어는 실행되지 않습니다. CPU가 커널로 트랩하고, 커널은 대개 그 프로그램을 종료시킵니다.", facts: () => M.PRIV.map((p, i) => [`${i + 1}`, p]) },
  p_prog: { text: "사용자 프로그램. 무엇이든 요청할 수 있지만, 스스로 특권이 필요한 일은 할 수 없습니다.", facts: s => [['mode', M.modesAt(at(s, 'k_modes')).half ? "시스템 호출로 요청하기" : "직접 시도하기"]] },
  p_code: { text: "read() 호출. C 라이브러리가 호출 번호를 rax에, 인수를 rdi, rsi, rdx에 넣고 syscall을 실행합니다.", facts: () => [["호출 번호", M.READ_NO], ["요청한 바이트 수", M.WANT]] },
  p_table: { text: "부팅 때 채워지는 트랩 테이블: 각 호출 번호가 커널 안의 핸들러를 가리킵니다.", facts: () => M.SYSCALLS.slice(0, 5).map(([n, c]) => [n, c]) },
  p_handler: { text: "핸들러는 모든 인수를 검사하고, 커널 모드에서 일을 처리하고, 복귀할 때 쓰도록 결과를 rax에 남깁니다.", facts: s => [['step', M.STEPS[M.syscallAt(at(s, 'k_syscall')).step]]] },
  p_rdisk: { text: "장치. 커널 코드만 직접 통신합니다.", facts: () => [["도달 방법", "read 핸들러"]] },
  p_timeline: { text: "CPU의 시간: 프로그램 A, 그다음 프로그램 B. 틱마다 커널이 잠깐 실행됩니다.", facts: s => [['now', `${M.timerAt(at(s, 'k_timer')).ms.toFixed(1)} ms`]] },
  p_ticks: { text: `타이머 인터럽트, 그림에서는 초당 ${M.HZ}번: 프로그램이 무엇을 하든 ${M.TICK_MS} ms마다 한 번씩.`, facts: () => [['rate', `${M.HZ} Hz`], ['period', `${M.TICK_MS} ms`], ["리눅스의 선택", M.HZ_CHOICES.join(', ')]] },
  p_runA: { text: `프로그램 A는 틱 ${M.QUANTUM_TICKS}개 동안 CPU를 유지하다가, 커널이 선점하여 B에 넘깁니다.`, facts: () => [["타임 슬라이스", `${M.QUANTUM_MS} ms`]] },
  p_kblips: { text: "커널의 틱 핸들러: 사용한 시간을 기록하고, 슬라이스가 끝났으면 프로그램을 전환합니다.", facts: s => [['decision', M.timerAt(at(s, 'k_timer')).ms < M.QUANTUM_MS ? "A를 계속 실행" : "B로 전환함"]] },
  p_stages: { text: "펌웨어, 부트 로더, 커널, init: 각 단계는 바로 앞 단계가 불러옵니다.", facts: s => [['stage', M.BOOT[M.bootAt(at(s, 'k_boot')).k][0]]] },
  p_kinit: { text: "커널은 어떤 사용자 코드가 실행되기 전에 돌아오는 길(트랩 테이블, 타이머)을 설치합니다.", facts: s => [['finished', `${M.bootAt(at(s, 'k_boot')).kern} of ${M.KERNEL_DOES.length}`]] },
  p_mono: { text: "모놀리식: 모든 서비스가 커널 공간에서 서로를 직접 호출합니다. 빠르지만, 어디서든 버그 하나가 시스템을 멈출 수 있습니다.", facts: () => [["읽기 한 번의 경계 넘기", M.CROSS_MONO], ['example', "리눅스"]] },
  p_micro: { text: "마이크로커널: 서비스가 사용자 프로세스로 실행되고 커널 메시지로 통신합니다. 격리가 잘 되지만 경계를 더 많이 넘습니다.", facts: () => [['messages', M.MESSAGES], ["읽기 한 번의 경계 넘기", M.CROSS_MICRO], ['examples', "MINIX 3, seL4"]] },
  p_apps: { text: "애플리케이션이 파일 읽기를 요청합니다. 두 설계에서 같은 요청입니다.", facts: () => [['request', "파일 읽기"]] },
};
