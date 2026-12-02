// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const n = x => x.toLocaleString('en-US');
const MB = x => x / M.KB / M.KB;
const { vpn, off } = M.split(M.VA), pfn = M.PTABLE[M.split(M.VA).vpn];
const levelsBits = Array(M.X64.levels).fill(M.X64.bits).join(' + ');

export const PAGES = [
  {
    kicker: "4장", title: "가상 메모리", sub: "모든 프로세스가 자기만의 주소를 갖는다",
    body: `
      <p class="lede">프로그램 두 개가 모두 주소 1000에 무언가를 저장합니다. 둘은 충돌하지 않습니다. 어느 주소도 진짜가 아니기 때문입니다. 접근할 때마다 각각 물리 메모리의 서로 다른 곳으로 변환됩니다.</p>
      <p>프로그램이 쓰는 주소가 <b>가상 주소</b>입니다. 하드웨어의 <b>메모리 관리 장치</b>(MMU)가 명령어가 실행될 때마다 이를 <b>물리 주소</b>로 바꿉니다. 변환 규칙은 커널이 설정하지만 변환은 하드웨어가 합니다. 매 접근마다 소프트웨어로 하면 너무 느리기 때문입니다.</p>
      <p>가장 단순한 변환은 <b>베이스와 바운드</b>(base and bounds)입니다. 프로세스마다 레지스터가 두 개 있습니다. 그림(가상의 예)에서는 ${M.BOUNDS / M.KB} KB 프로세스가 ${M.PHYS_KB} KB 메모리의 ${M.BASE / M.KB} KB 위치에 있습니다.</p>
      ${tbl(["가상 주소", 'check', "물리 주소"], [[n(M.GOOD_VA), `${n(M.GOOD_VA)} &lt; ${n(M.BOUNDS)}`, `${n(M.GOOD_VA)} + ${n(M.BASE)} = ${n(M.GOOD.pa)}`], [n(M.BAD_VA), `${n(M.BAD_VA)} ≥ ${n(M.BOUNDS)}`, "없음: 폴트가 나고 커널이 호출됨"]])}
      <p>이것이 가상 메모리의 세 가지 목적입니다. <b>격리</b>(프로세스가 다른 프로세스의 메모리를 가리킬 수 없음), <b>투명성</b>(프로그램이 실제 위치를 알 필요 없음), <b>효율성</b>(일을 하드웨어가 함)입니다.</p>
      <p>하지만 베이스와 바운드는 힙과 스택 사이의 안 쓰는 공간까지 포함해 주소 공간 전체를 연속된 한 덩어리로 둡니다. 이 장의 나머지는 이를 페이지로 대체합니다.</p>`,
    cam: { target: [ST.bounds - 0.4, 3.0, 0], az: -6, el: 12, dist: 36 }, lit: 'p_mmu', look: {}, scene: 'sc_bounds',
    fig: "베이스와 바운드",
  },
  {
    kicker: "4.1 · 페이징", title: "페이징", sub: "고정 크기 페이지, 그것을 찾는 테이블",
    body: `
      <p class="lede">가상 주소 공간을 고정 크기의 <b>페이지</b>로, 물리 메모리를 같은 크기의 <b>프레임</b>으로 자릅니다. 어떤 페이지든 어떤 프레임에도 들어갈 수 있습니다.</p>
      <p>그러면 가상 주소는 두 부분이 됩니다. 상위 비트는 <b>가상 페이지 번호</b>(VPN)이고, 하위 비트는 페이지 안의 <b>오프셋</b>입니다. VPN만 프로세스의 <b>페이지 테이블</b>을 통해 <b>물리 프레임 번호</b>(PFN)로 변환되고, 오프셋은 그대로 유지됩니다.</p>
      <p>그림의 장난감 기계는 ${2 ** M.VA_BITS}바이트 주소 공간(${M.VA_BITS}비트 주소)과 ${M.PAGE_B}바이트 페이지를 쓰므로, 오프셋은 ${M.OFF_BITS}비트, VPN은 ${M.VPN_BITS}비트입니다.</p>
      ${tbl(['step', 'value'], [["가상 주소", `${M.VA} = <code>${M.bits(M.VA, M.VA_BITS)}</code>`], ["VPN (상위 " + M.VPN_BITS + ' bits)', `<code>${M.bits(vpn, M.VPN_BITS)}</code> = ${vpn}`], ["오프셋 (하위 " + M.OFF_BITS + ' bits)', `<code>${M.bits(off, M.OFF_BITS)}</code> = ${off}`], ["페이지 테이블: VPN " + vpn, `PFN ${pfn}`], ["물리 주소", `${pfn} × ${M.PAGE_B} + ${off} = ${M.pa(M.VA)}`]])}
      <p>페이지 테이블 항목에는 하드웨어가 검사하는 비트도 들어 있습니다. <b>valid</b>(이 페이지가 주소 공간에 속하는가?), <b>present</b>(지금 메모리에 있는가?), <b>protection</b>(쓸 수 있는가? 실행할 수 있는가?), 그리고 페이지를 쓰거나 기록할 때 하드웨어가 설정하는 <b>referenced</b>와 <b>dirty</b> 비트입니다.</p>
      <p>페이지는 외부 단편화를 없앱니다. 빈 메모리는 같은 크기의 프레임 목록이므로 아무 빈 프레임이나 쓰면 됩니다.</p>`,
    cam: { target: [ST.paging - 1.4, 2.8, 0], az: -4, el: 10, dist: 40 }, lit: 'p_ptable', look: {}, scene: 'sc_paging',
    fig: "페이지 테이블로 변환하기",
  },
  {
    kicker: "4.2 · 페이지 테이블", title: "페이지 테이블은 얼마나 큰가?", sub: "너무 크다, 트리가 되기 전까지는",
    body: `
      <p class="lede">실제 주소 공간은 64바이트가 아닙니다. ${M.PAGE4K / M.KB} KB 페이지를 쓰는 32비트 기계에서 오프셋은 ${M.OFF32}비트이고, VPN은 ${M.VPN32}비트가 남습니다.</p>
      <p><b>선형</b> 페이지 테이블은 가능한 모든 가상 페이지마다 항목이 하나씩 필요합니다. 2<sup>${M.VPN32}</sup> = ${n(M.ENTRIES)}개입니다. 항목당 ${M.PTE}바이트면 프로세스마다 ${MB(M.LINEAR)} MB입니다. 프로세스가 ${M.PROCS}개면 메모리 ${MB(M.LINEAR) * M.PROCS} MB가 페이지 테이블만 담게 되고, 그 항목 거의 전부가 “invalid”일 것입니다. 일반적인 프로세스는 코드 조금, 힙, 스택을 쓰고 그 사이에 거대한 빈틈이 있기 때문입니다.</p>
      <p><b>다단계 페이지 테이블</b>은 빈 부분을 건너뜁니다. ${M.VPN32}비트 VPN을 <b>페이지 디렉터리</b>를 가리키는 ${M.DIR_BITS}비트와 페이지 테이블을 가리키는 ${M.VPN32 - M.DIR_BITS}비트로 나눕니다. 그러면 페이지 테이블 하나가 주소 공간 ${MB(M.REGION)} MB를 맡고, 그 영역에서 무언가를 쓸 때만 만들어집니다.</p>
      <p>그림에서 작은 프로세스는 영역 ${M.USED_REGIONS}개(코드, 힙, 스택)를 씁니다. 디렉터리 페이지 하나와 테이블 페이지 ${M.USED_REGIONS}개, 곧 ${MB(M.LINEAR)} MB 대신 ${M.TWO_LEVEL / M.KB} KB입니다.</p>
      <p>대가는 시간입니다. 이제 변환은 디렉터리를 읽고, 그다음 테이블을 읽습니다. 64비트 x86은 한 걸음 더 나아가, ${M.X64.va}비트 가상 주소를 ${levelsBits} + ${M.X64.off}로 나눕니다. 2<sup>${M.X64.bits}</sup> = ${2 ** M.X64.bits}개 항목의 테이블이 ${M.X64.levels}단계라서, 전체 변환에 메모리 읽기가 ${M.X64.levels}번 걸릴 수 있습니다. 다음 페이지는 이것을 거의 매번 피하는 방법입니다.</p>`,
    cam: { target: [ST.size, 3.0, 0], az: -8, el: 12, dist: 34 }, lit: 'p_linear', look: {}, scene: 'sc_size',
    fig: "선형 테이블과 트리",
  },
  {
    kicker: "4.3 · TLB", title: "TLB", sub: "최근 변환을 기억하기",
    body: `
      <p class="lede">접근할 때마다 먼저 메모리의 페이지 테이블을 읽어야 한다면, 모든 로드와 스토어가 메모리 접근을 최소 두 번 하게 됩니다. <b>변환 색인 버퍼</b>(translation lookaside buffer, TLB)가 이를 피합니다.</p>
      <p>TLB는 MMU 안의 작고 빠른 캐시로, 최근의 VPN → PFN 변환을 담고 있습니다. 하드웨어는 접근할 때마다 먼저 여기를 봅니다. <b>히트</b>(hit)는 페이지 테이블을 읽을 필요가 없습니다. <b>미스</b>(miss)는 페이지 테이블을 따라가고(x86과 Arm에서는 하드웨어가 함), 그 변환을 TLB에 추가합니다.</p>
      <p>그림은 주소 ${M.ARR.at}에서 시작하는 4바이트 int ${M.ARR.n}개짜리 배열을 훑습니다. 장난감 기계의 ${M.PAGE_B}바이트 페이지를 씁니다. 배열은 페이지 ${M.PAGES_TOUCHED.join(', ')}에 걸칩니다.</p>
      ${tbl(['element', ...M.WALK.map(w => w.i)], [['address', ...M.WALK.map(w => w.va)], ['VPN', ...M.WALK.map(w => w.vpn)], ['TLB', ...M.WALK.map(w => (w.hit ? 'hit' : "<b>미스</b>"))]])}
      <p>${M.ARR.n}번 중 ${M.HITS}번 히트, 히트율은 ${M.HIT_RATE * 100}%입니다. 각 페이지를 처음 건드릴 때만 미스가 납니다. 이것이 <b>공간 지역성</b>입니다. 곧 배열을 다시 훑으면 모든 접근이 히트합니다. 이것이 <b>시간 지역성</b>입니다. 실제 페이지는 4,096바이트이므로 이런 반복문의 히트율은 훨씬 높습니다.</p>
      <p>메모리가 ${M.MEM_NS} ns 걸리고 접근의 ${M.TLB_HIT * 100}%가 히트할 때, 단일 수준 페이지 테이블의 평균 비용은 ${M.TLB_HIT} × ${M.MEM_NS} + ${(1 - M.TLB_HIT).toFixed(2)} × ${2 * M.MEM_NS} = ${M.EAT} ns로, 변환이 전혀 없을 때의 ${M.MEM_NS} ns에 가깝습니다.</p>
      <p>컨텍스트 스위치가 일어나면 TLB의 변환은 이전 프로세스의 것입니다. 비우거나, 항목마다 주소 공간 식별자를 붙여서 둘 다 남겨 둘 수 있습니다.</p>`,
    cam: { target: [ST.tlb - 1.2, 2.2, 0], az: -4, el: 14, dist: 40 }, lit: 'p_tlb', look: {}, scene: 'sc_tlb',
    fig: "TLB를 거치는 배열 훑기",
  },
  {
    kicker: "4.4 · 페이지 폴트", title: "페이지 폴트", sub: "디스크가 뒷받침하는 메모리",
    body: `
      <p class="lede">페이지가 주소 공간의 일부이기 위해 메모리에 있을 필요는 없습니다. 페이지 테이블 항목이 “present 아님”이라고 말하고, 페이지는 디스크에서 기다릴 수 있습니다.</p>
      <p>프로그램이 그런 페이지를 건드리면 다음과 같이 됩니다.</p>
      <ol>${M.FAULT_STEPS.map(s => `<li>${s[0].toUpperCase() + s.slice(1)}.</li>`).join('')}</ol>
      <p>프로그램은 시간 말고는 아무것도 눈치채지 못합니다. 메모리가 가득 차 있으면 3단계에서 먼저 어떤 페이지를 <b>내쫓아</b> 자리를 만들어야 합니다(dirty이면 먼저 디스크에 씁니다). 어느 페이지를 내쫓느냐는 다음 페이지의 질문입니다.</p>
      <p>이렇게 해서 프로그램이 전부 올라오기 전에 시작할 수 있고(<b>요구 페이징</b>: 페이지는 처음 건드릴 때 들어옴), 전체 크기가 메모리를 넘는 프로그램도 실행할 수 있습니다.</p>
      <p>비용은 엄청납니다. 메모리 접근 ${M.MEM_NS} ns, 디스크 읽기 ${M.DISK_NS / 1e6} ms(하드 디스크이며, 가상의 어림수)라고 합시다. 접근의 비율 <i>p</i>가 폴트를 일으키면 평균 접근 비용은 (1 − <i>p</i>) × ${M.MEM_NS} + <i>p</i> × ${n(M.DISK_NS)} ns입니다. ${M.MEM_NS} ns의 10% 이내를 유지하려면 <i>p</i>가 약 ${M.P10.toExponential(1).replace('e-', ' × 10^−').replace(/\^−(\d+)/, (_, d) => `<sup>−${d}</sup>`)}보다 작아야 합니다. 접근 백만 번에 폴트 한 번입니다. 이보다 훨씬 자주 폴트가 나는 기계는 <b>스래싱</b>(thrashing) 중입니다. 페이지를 옮기느라 바빠서 실제 일은 거의 못 합니다.</p>`,
    cam: { target: [ST.fault + 0.2, 2.0, 0], az: -4, el: 16, dist: 42 }, lit: 'p_present', look: {}, scene: 'sc_fault',
    fig: "페이지 폴트 하나",
  },
  {
    kicker: "4.5 · 교체", title: "어느 페이지를 내쫓을까", sub: "FIFO, LRU, 그리고 최적",
    body: `
      <p class="lede">메모리가 가득 찼는데 페이지가 하나 들어와야 합니다. 곧 다시 필요한 페이지를 내쫓으면 폴트가 한 번 더 납니다.</p>
      <p>같은 참조 ${M.REFS.length}개와 프레임 ${M.NF}개에서 세 가지 정책을 봅니다(그림은 앞의 둘을 보여 주며, 빨간 칸은 미스입니다).</p>
      <p><code>${M.REFS.join(' ')}</code></p>
      ${tbl(['policy', 'evicts', 'misses', 'hits'], [['FIFO', "가장 오래전에 올라온 페이지", M.RES.fifo.misses, M.REFS.length - M.RES.fifo.misses], ['LRU', "가장 오래전에 쓴 페이지", M.RES.lru.misses, M.REFS.length - M.RES.lru.misses], ["최적(OPT)", "미래에 가장 늦게 필요한 페이지", M.RES.opt.misses, M.REFS.length - M.RES.opt.misses]])}
      <p>처음 ${M.NF}번의 미스는 어떤 정책에서든 일어납니다. 메모리가 빈 채로 시작하기 때문입니다(<b>콜드 스타트</b> 미스).</p>
      <p><b>OPT</b>(벨라디, 1966)는 가능한 최선이지만 미래를 알아야 하므로 정책이 아니라 비교 기준입니다. <b>LRU</b>는 과거를 미래의 추측으로 씁니다. 지역성이 있는 프로그램에서는 그 추측이 잘 맞으며, 여기서는 OPT와 같습니다. <b>FIFO</b>는 사용 여부를 무시합니다. 여섯 번째 참조에서 페이지 0을 내쫓았는데, 바로 직후에 페이지 0이 다시 필요했습니다.</p>
      <p>FIFO에는 더 이상한 결함이 있습니다. <b>벨라디의 모순</b>(Bélády’s anomaly)입니다. 메모리가 늘어도 폴트가 더 늘 수 있습니다. <code>${M.BELADY.join(' ')}</code>에서 FIFO는 프레임 3개일 때 ${M.B3}번, 4개일 때 ${M.B4}번 미스합니다. LRU는 이런 일이 없습니다. 프레임이 늘어나면 적은 프레임에서 들고 있던 것을 항상 모두 들고 있기 때문입니다.</p>
      <p>정확한 LRU는 접근마다 타임스탬프를 갱신해야 하므로, 실제 커널은 하드웨어의 referenced 비트로 근사합니다. 예를 들어 <b>클록 알고리즘</b>은 프레임을 원형으로 훑으면서 설정된 비트를 지우고, 비트가 이미 지워져 있는 첫 페이지를 내쫓습니다.</p>`,
    cam: { target: [ST.replace - 1.4, 3.0, 0], az: -3, el: 8, dist: 44 }, lit: 'p_fifo', look: {}, scene: 'sc_replace',
    fig: "FIFO 대 LRU",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  p_vspace: { text: "프로세스가 보는 모습: 0부터 자기 크기까지의 주소. 실제로 어디에 있는지는 전혀 보지 못합니다.", facts: () => [['size', `${M.BOUNDS / M.KB} KB`]] },
  p_phys: { text: "물리 메모리. 프로세스가 베이스 주소에 놓여 있습니다.", facts: () => [['size', `${M.PHYS_KB} KB`], ["프로세스 위치", `${M.BASE / M.KB} KB`]] },
  p_mmu: { text: "베이스와 바운드 레지스터: 하드웨어가 va < bounds를 검사한 뒤 base를 더합니다. 커널만 바꿀 수 있습니다.", facts: () => [['base', n(M.BASE)], ['bounds', n(M.BOUNDS)]] },
  p_vabits: { text: "가상 주소: 상위 비트는 페이지를, 하위 비트는 그 안의 바이트를 가리킵니다.", facts: () => [['address', `${M.VA} = ${M.bits(M.VA, M.VA_BITS)}`], ['VPN', vpn], ['offset', off]] },
  p_ptable: { text: "페이지 테이블: VPN 항목에 그 페이지의 물리 프레임이 들어 있으며, valid, present, protection 비트가 있습니다.", facts: () => M.PTABLE.map((p, i) => [`VPN ${i}`, `PFN ${p}`]) },
  p_frames: { text: "페이지와 같은 크기의 물리 프레임. 어떤 페이지든 어떤 빈 프레임에도 들어갈 수 있습니다.", facts: () => [['frames', M.FRAMES], ["프레임 크기", `${M.PAGE_B} B`]] },
  p_linear: { text: "선형 테이블: 쓰든 안 쓰든 가능한 모든 페이지마다 항목이 하나씩 있습니다.", facts: () => [['entries', n(M.ENTRIES)], ['size', `프로세스당 ${MB(M.LINEAR)} MB`]] },
  p_twolevel: { text: "2단계: 디렉터리 하나, 그리고 쓰는 영역에만 있는 페이지 테이블.", facts: () => [['directory', `${M.PAGE4K / M.KB} KB`], ['tables', `${M.USED_REGIONS} × ${M.PAGE4K / M.KB} KB`], ['total', `${M.TWO_LEVEL / M.KB} KB`]] },
  p_array: { text: "순서대로 훑는 배열: 이웃한 원소가 페이지를 공유하므로, 각 페이지를 처음 건드릴 때만 미스가 납니다.", facts: s => { const t = M.tlbAt(at(s, 'k_tlb')); const d = M.WALK.slice(0, t.done); return [['accesses', d.length], ['hits', d.filter(w => w.hit).length]]; } },
  p_pages: { text: "배열이 걸쳐 있는 페이지.", facts: () => [['VPNs', M.PAGES_TOUCHED.join(', ')]] },
  p_tlb: { text: "TLB는 최근 변환을 캐시합니다. 히트하면 페이지 테이블을 완전히 건너뜁니다.", facts: () => [["여기서의 히트율", `${M.HIT_RATE * 100}%`], ["평균 접근", `히트율 ${M.TLB_HIT * 100}%에서 ${M.EAT} ns`]] },
  p_fmem: { text: "물리 메모리. 빈 프레임이 폴트가 난 페이지를 받습니다.", facts: s => [['step', M.faultAt(at(s, 'k_fault')).k + 1]] },
  p_swap: { text: "디스크는 메모리에 없는 페이지를 담고 있습니다.", facts: () => [["읽는 시간", `${M.DISK_NS / 1e6} ms (가상의 값)`]] },
  p_present: { text: "present 비트: 0이면 접근이 페이지 폴트로 커널에 넘어가고, 읽은 뒤에는 1이 됩니다.", facts: s => [['present', M.faultAt(at(s, 'k_fault')).k >= 3 ? 1 : 0]] },
  p_fifo: { text: "FIFO는 가장 오래된 페이지를, 얼마나 최근에 썼든 상관없이 내쫓습니다.", facts: () => [['misses', M.RES.fifo.misses]] },
  p_lru: { text: "LRU는 가장 오래 쓰지 않은 페이지를 내쫓습니다. 여기서는 최적과 같습니다.", facts: () => [['misses', M.RES.lru.misses], ['optimum', M.RES.opt.misses]] },
  p_refs: { text: "참조열: 프로그램이 건드리는 페이지를 순서대로 나열한 것.", facts: () => [['references', M.REFS.length], ['frames', M.NF]] },
};
