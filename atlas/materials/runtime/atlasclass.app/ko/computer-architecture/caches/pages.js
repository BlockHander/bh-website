// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const pct = x => `${+(x * 100).toFixed(1)}%`;
const sh = a => '0x' + a.toString(16).toUpperCase().padStart(2, '0');
const kinds = sim => sim.steps.map(s => (s.kind === 'hit' ? 'hit' : s.kind === 'compulsory' ? "강제 미스" : "충돌 미스"));

export const PAGES = [
  {
    kicker: "7장", title: "캐시와 메모리", sub: "메모리 계층",
    body: `
      <p class="lede">6장의 파이프라인은 매 사이클마다 새 명령어와 어쩌면 데이터 워드를 원하며, 이는 1나노초에도 한참 못 미는 시간입니다. 주 메모리는 응답하는 데 약 백 배 더 걸립니다.</p>
      <p>크면서 빠른 기술은 없습니다. 프로세서 칩 위에 만든 작은 메모리(SRAM)는 빠르고, 큰 메모리(DRAM, 플래시)는 느리지만 바이트당 값이 쌉니다. 그래서 컴퓨터는 <b>계층</b>을 씁니다. 레지스터 몇 개, 여러 단계의 <b>캐시</b>, 주 메모리, 저장 장치 순입니다.</p>
      ${tbl(['level', 'latency', 'size'], M.LEVELS.map(([n, l, s]) => [n, l, s]))}
      <p>현재 데스크톱 프로세서의 전형적인 어림값이며, 실제 제품은 조금씩 다릅니다. 목표는 메모리가 맨 아래 단계만큼 커 보이면서 맨 위 단계에 가깝게 빠르게 보이게 하는 것입니다. 프로그램이 메모리를 아무렇게나 건드리지 않기 때문에 이것이 통합니다.</p>`,
    cam: { target: [ST.hier, 0.8, 0], az: 0, el: 4, dist: 54 }, lit: 'levels', look: {}, scene: 'hier',
    fig: "작고 빠른 것에서 크고 느린 것까지",
  },
  {
    kicker: '7.1', title: "지역성", sub: "캐시가 통하는 이유",
    body: `
      <p class="lede">프로그램에는 두 종류의 <b>지역성</b>이 나타납니다.</p>
      <ul><li><b>시간 지역성</b>: 지금 쓴 것은 곧 다시 쓰일 가능성이 큽니다(반복문의 명령어, 누적 합).</li>
      <li><b>공간 지역성</b>: 그 근처에 있는 것도 곧 쓰일 가능성이 큽니다(다음 명령어, 배열의 다음 원소).</li></ul>
      <p>캐시는 둘 다 이용합니다. 최근에 쓴 데이터를 보관하고(시간), 미스가 나면 한 워드만이 아니라 이웃한 바이트로 이루어진 <b>블록</b>(또는 라인) 전체를 가져옵니다(공간).</p>
      <p>그림은 블록이 ${M.WORDS_PER_BLOCK}워드인 캐시를 거쳐 ${M.ARR_N}워드 배열을 더합니다. ${c('a[0]')}을 읽으면 미스가 나고 ${c('a[0..3]')}이 들어오며, 다음 세 번의 읽기는 적중합니다. 모두 ${M.ARR_N}번 읽는 동안 미스는 ${M.LOC_MISSES}번, 적중률은 ${pct(M.LOC_HIT)}입니다. 프로그램이 같은 워드를 두 번 읽은 적이 없는데도 그렇습니다. 실제 캐시는 64바이트(16워드) 블록을 씁니다.</p>`,
    cam: { target: [ST.locality, 0.0, 0], az: 0, el: 4, dist: 56 }, lit: 'array', look: {}, scene: 'locality',
    fig: "블록마다 미스 한 번",
  },
  {
    kicker: '7.2', title: "캐시에서 데이터 찾기", sub: "태그, 인덱스, 오프셋",
    body: `
      <p class="lede">캐시는 메모리 블록 몇 개의 복사본을 가지고 있습니다. 주소가 주어졌을 때 어디를 봐야 하는지, 데이터가 있는지를 어떻게 알까요?</p>
      <p><b>직접 사상</b> 캐시는 블록마다 자리를 정확히 하나, 곧 <b>세트</b>를 줍니다. 주소는 세 필드로 나뉩니다.</p>
      <ul><li><b>오프셋</b>: 블록 안의 몇 번째 바이트인지. ${M.BLOCK}바이트 블록에는 log<sub>2</sub> ${M.BLOCK} = ${M.OFF_BITS}비트가 필요합니다.</li>
      <li><b>인덱스</b>: 어느 세트인지. 세트 ${M.SETS}개에는 ${M.IDX_BITS}비트가 필요합니다.</li>
      <li><b>태그</b>: 나머지 ${M.TAG_BITS}비트. 블록과 함께 저장되어, 같은 세트를 쓰는 모든 주소를 구별합니다.</li></ul>
      <p>${c(M.hex(M.ADDR))}에서는 오프셋 ${M.SPLIT.off}, 인덱스 ${M.SPLIT.idx}, 태그 ${M.SPLIT.tag}입니다. 캐시는 세트 ${M.SPLIT.idx}을 읽습니다. <b>유효 비트</b>가 1이고 저장된 태그가 ${M.SPLIT.tag}와 같으면 <b>적중</b>이며 블록의 ${M.SPLIT.off}번 바이트가 데이터입니다. 그렇지 않으면 <b>미스</b>입니다. 다음 단계에서 블록을 가져와 새 태그와 함께 저장하고 계속 진행합니다.</p>
      <p>이 캐시는 ${M.SETS} × ${M.BLOCK} = ${M.CAP}바이트를 담습니다. 실제 L1 캐시는 수백 배 크지만 데이터를 찾는 방식은 같습니다.</p>`,
    cam: { target: [ST.split, 1.6, 0], az: 0, el: 4, dist: 48 }, lit: 'addr', look: {}, scene: 'split',
    fig: "주소가 가리키는 곳",
  },
  {
    kicker: '7.3', title: "적중과 미스", sub: "동작하는 직접 사상 캐시",
    body: `
      <p class="lede">한 워드짜리 블록 네 개를 가진 작은 직접 사상 캐시가 적재 명령 여덟 번을 거치는 과정을 따라가 봅시다. 블록이 4바이트이고 세트가 4개이면 세트는 (주소 ÷ 4) mod 4입니다.</p>
      ${tbl(['load', 'set', 'result'], M.DM.steps.map((s, i) => [sh(s.a), s.set, kinds(M.DM)[i]]))}
      <p>미스에는 종류가 있습니다. <b>강제</b> 미스는 블록을 처음 건드릴 때 나는 것으로 피할 수 없습니다. <b>충돌</b> 미스는 두 블록이 한 세트를 두고 다투기 때문에 생깁니다. ${c('0x00')}과 ${c('0x10')}은 둘 다 세트 0에 사상되어 서로를 계속 내쫓습니다. 세트 2와 3은 거의 비어 있는데도 그렇습니다. (세 번째 종류인 <b>용량</b> 미스는 작업 집합이 캐시 전체보다 클 때 생깁니다.)</p>
      <p>결과: ${M.TRACE.length}번 중 적중 ${M.DM.hits}번, 충돌 미스 ${M.DM.conflicts}번.</p>`,
    cam: { target: [ST.dm - 2.2, 0.4, 0], az: 0, el: 4, dist: 46 }, lit: 'c_dm', look: {}, scene: 'dm',
    fig: "적재 여덟 번, 세트 네 개",
  },
  {
    kicker: '7.4', title: "연관도", sub: "블록이 들어갈 자리가 둘 이상",
    body: `
      <p class="lede"><b>집합 연관</b> 캐시에서는 블록이 세트의 여러 <b>웨이</b> 중 어느 곳에든 들어갈 수 있습니다. 같은 블록 네 개를 웨이가 둘인 세트 두 개로 나눕니다. 이제 세트는 (주소 ÷ 4) mod 2입니다.</p>
      <p>세트가 가득 차면 캐시는 내보낼 블록을 골라야 합니다. <b>LRU</b>(가장 오래 쓰지 않은 것)는 가장 오랫동안 건드리지 않은 블록을 내보내며, 시간 지역성에 거는 방식입니다.</p>
      ${tbl(['load', 'set', 'result'], M.SA.steps.map((s, i) => [sh(s.a), s.set, kinds(M.SA)[i]]))}
      <p>이제 ${c('0x00')}과 ${c('0x10')}이 세트 0을 평화롭게 나눠 씁니다. 적중은 ${M.DM.hits}번이 아니라 ${M.SA.hits}번이고 충돌 미스는 없습니다. 세트 0의 네 번째 블록에 대한 마지막 적재만 무언가를 내보냅니다.</p>
      <p>대가는 이렇습니다. 조회할 때마다 태그를 모든 웨이와 동시에 비교하므로 하드웨어가 더 들고 시간도 조금 더 걸립니다. 세트 하나가 모든 것을 담는 <b>완전 연관</b> 캐시는 충돌 미스가 전혀 없지만 작을 때만 실용적입니다. L1 캐시는 보통 4웨이에서 12웨이입니다.</p>`,
    cam: { target: [ST.assoc - 1.6, 0.4, 0], az: 0, el: 4, dist: 46 }, lit: 'c_assoc', look: {}, scene: 'assoc',
    fig: "같은 적재, 웨이 둘",
  },
  {
    kicker: '7.5', title: "평균 메모리 접근 시간", sub: "미스의 비용",
    body: `
      <p class="lede">캐시를 거치면 메모리가 얼마나 빠르게 보일까요? 모든 접근은 적중 시간을 치르고, 미스는 <b>미스 페널티</b>도 치릅니다.</p>
      <p><b>AMAT = 적중 시간 + 미스율 × 미스 페널티</b></p>
      <p>가상의 값으로, L1이 1사이클이고 미스율이 ${pct(M.A1.miss)}이며 주 메모리까지 가는 데 ${M.A1.penalty}사이클이 든다고 합시다. AMAT = ${M.A1.hit} + ${M.A1.miss} × ${M.A1.penalty} = <b>${M.AMAT1}사이클</b>입니다. 적중률이 95%여도 메모리는 캐시보다 여섯 배 느립니다.</p>
      <p>해결책은 단계를 하나 더 두는 것입니다. 적중 시간이 ${M.A2.l2hit}사이클이고 자신에게 도달한 접근의 ${pct(M.A2.l2miss)}에서 미스가 나는 L2를 추가합니다. L1의 미스 페널티는 L2 자신의 AMAT가 됩니다. ${M.A2.l2hit} + ${M.A2.l2miss} × ${M.A1.penalty} = ${M.L2_TIME}사이클. 따라서</p>
      <p>AMAT = ${M.A1.hit} + ${M.A1.miss} × ${M.L2_TIME} = <b>${M.AMAT2}사이클</b>.</p>
      <p>각 단계는 위 단계가 놓친 것의 대부분을 잡아 줍니다. 프로세서에 세 단계가 있는 까닭입니다.</p>`,
    cam: { target: [ST.amat + 1.2, 0.2, 0], az: 0, el: 4, dist: 46 }, lit: 'amat1', look: {}, scene: 'amat',
    fig: "한 단계와 두 단계 비교",
  },
  {
    kicker: '7.6', title: "쓰기", sub: "쓰기 통과와 쓰기 되돌림",
    body: `
      <p class="lede">저장 명령은 캐시에 있는 블록의 복사본을 바꿉니다. 주 메모리는 언제 이를 알게 될까요?</p>
      <p><b>쓰기 통과</b>: 저장할 때마다 메모리에도 씁니다. 단순하고 메모리가 항상 최신이지만, 한 블록에 ${M.STORES}번 저장하면 느린 메모리 쓰기가 ${M.WT_WRITES}번 일어납니다. 작은 <b>쓰기 버퍼</b>가 있으면 이것들이 빠져나가는 동안 프로세서가 계속 일할 수 있습니다.</p>
      <p><b>쓰기 되돌림</b>: 저장은 캐시만 바꾸고 블록의 <b>더티 비트</b>를 세웁니다. 더티 블록이 쫓겨날 때 메모리에 한 번만 씁니다. ${M.STORES}번의 저장에 쓰기는 ${M.WB_WRITES}번입니다. 요즘 캐시는 거의 모두 쓰기 되돌림입니다.</p>
      <p>코어가 여럿이고 각자 캐시가 있으면 쓰기 되돌림 캐시에는 새로운 문제가 생깁니다. 다른 코어가 오래된 복사본을 가지고 있을 수 있습니다. <b>캐시 일관성</b> 프로토콜(MESI 등)은 어느 캐시가 각 블록을 가지고 있는지 추적하고, 쓰기 전에 다른 캐시의 복사본을 무효화합니다.</p>`,
    cam: { target: [ST.writes, 0.8, 0], az: 0, el: 4, dist: 44 }, lit: 'wb', look: {}, scene: 'writes',
    fig: "저장 열 번",
  },
  {
    kicker: '7.7', title: "가상 메모리", sub: "프로그램마다 자기만의 주소 공간",
    body: `
      <p class="lede">모든 프로그램은 메모리 전체를 혼자 쓰는 것처럼 컴파일됩니다. <b>가상 메모리</b>가 이를 실제로 만듭니다. 각 프로그램의 <b>가상</b> 주소가 주 메모리의 <b>물리</b> 주소로 변환됩니다.</p>
      <p>메모리는 <b>페이지</b>로 나뉘며, RISC-V의 Sv32 방식에서는 페이지당 ${M.PAGE / 1024} KiB입니다. 주소의 아래 ${M.PO_BITS}비트(2<sup>${M.PO_BITS}</sup> = ${M.PAGE})는 페이지 안의 오프셋이며 그대로 통과합니다. 위쪽 ${M.VPN_BITS}비트는 <b>가상 페이지 번호</b>이고, <b>페이지 테이블</b>이 이를 물리 페이지 번호로 사상합니다.</p>
      <p>${c(M.hex(M.VA))}: 페이지 ${c(M.hex(M.VPN, 5))}, 오프셋 ${c(M.hex(M.PO, 3))}. 테이블이 그 페이지를 ${c(M.hex(M.PPN, 5))}(가상의 값)로 사상하여 ${c(M.hex(M.PA))}가 됩니다.</p>
      <p>운영체제가 테이블을 채우므로 프로그램은 서로 격리됩니다. 한 프로그램은 다른 프로그램의 메모리를 가리킬 수조차 없습니다. 메모리에 없는 페이지는 <b>페이지 폴트</b>를 일으키고, 운영체제가 저장 장치에서 불러옵니다. 평평한 테이블은 프로그램마다 2<sup>${M.VPN_BITS}</sup>개 항목 × ${M.PTE_BYTES}바이트 = ${M.FLAT_BYTES / 2 ** 20} MiB가 필요하므로, Sv32는 항목이 ${M.PT_ENTRIES}개인 테이블 ${M.PT_LEVELS}단계를 두고 필요한 곳에만 만듭니다.</p>`,
    cam: { target: [ST.vm, 1.0, 0], az: 0, el: 4, dist: 46 }, lit: 'ptable', look: {}, scene: 'vm',
    fig: "가상에서 물리로",
  },
  {
    kicker: '7.8', title: "TLB", sub: "변환을 위한 캐시",
    body: `
      <p class="lede">페이지 테이블은 주 메모리에 있으므로 모든 주소를 변환하면 적재, 저장, 인출마다 메모리 읽기가 ${M.PT_LEVELS}번 더 생깁니다. 그러면 캐시가 무의미해집니다.</p>
      <p>해결책은 또 다른 캐시입니다. <b>변환 색인 버퍼</b>(TLB)는 최근의 변환, 곧 페이지 번호에서 페이지 번호로의 대응을 담습니다. 작고(수십 개에서 수천 개 항목) 모든 접근마다 L1 캐시와 함께 확인합니다.</p>
      <p>페이지는 ${M.PAGE}바이트이므로 지역성은 캐시 블록보다 페이지에서 훨씬 강합니다. 배열을 도는 반복문은 같은 페이지를 천 번 건드립니다. 그림에서는 항목이 ${M.TLB_N}개인 TLB가 페이지 네 개에 대한 접근 ${M.PAGES_TRACE.length}번을 처리합니다. 적중 ${M.TLB.hits}번이고, 미스 ${M.PAGES_TRACE.length - M.TLB.hits}번은 각 페이지의 첫 사용입니다. 실제 프로그램의 TLB 적중률은 99%를 넘습니다.</p>
      <p>TLB 미스가 나면 하드웨어(또는 운영체제)가 페이지 테이블을 훑어 TLB를 다시 채웁니다. 이 장의 아이디어인 캐싱과 변환 덕분에 파이프라인 프로세서가 백 배 느린 메모리를 상대로도 전속력으로 달릴 수 있습니다.</p>`,
    cam: { target: [ST.tlb, 0.4, 0], az: 0, el: 4, dist: 46 }, lit: 'tlbt', look: {}, scene: 'tlb',
    fig: "항목 네 개, 접근 열두 번",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  levels: { text: "메모리 계층(전형적인 값).", facts: s => { const l = M.LEVELS[M.hierAt(at(s, 'hier')).k]; return [['level', l[0]], ['latency', l[1]], ['size', l[2]]]; } },
  array: { text: "워드 단위로 더해 가는 배열.", facts: () => [['reads', M.ARR_N], ['misses', M.LOC_MISSES], ["적중률", pct(M.LOC_HIT)]] },
  blocks: { text: "미스가 나면 블록 전체가 캐시로 들어옵니다.", facts: () => [['block', `${M.WORDS_PER_BLOCK} words`]] },
  addr: { text: "캐시에 맞게 나뉜 주소.", facts: () => [['tag', `${M.TAG_BITS}비트 = ${M.SPLIT.tag}`], ['index', `${M.IDX_BITS}비트 = ${M.SPLIT.idx}`], ['offset', `${M.OFF_BITS}비트 = ${M.SPLIT.off}`]] },
  dmcache: { text: "직접 사상 캐시: 세트마다 유효 비트, 태그, 데이터.", facts: () => [['sets', M.SETS], ['block', `${M.BLOCK} bytes`], ['capacity', `${M.CAP} bytes`]] },
  c_dm: { text: "직접 사상: 블록마다 자리가 하나.", facts: s => { const st = M.DM.steps[M.traceAt(at(s, 'dm'), 'dm').k]; return [['load', sh(st.a)], ['set', st.set], ['result', st.kind]]; } },
  c_assoc: { text: "LRU를 쓰는 2웨이 집합 연관.", facts: s => { const st = M.SA.steps[M.traceAt(at(s, 'assoc'), 'assoc').k]; return [['load', sh(st.a)], ['set', st.set], ['result', st.kind]]; } },
  amat1: { text: "캐시 한 단계.", facts: () => [["적중 시간", M.A1.hit], ["미스율", M.A1.miss], ['penalty', M.A1.penalty], ['AMAT', M.AMAT1]] },
  amat2: { text: "두 단계: L1의 페널티는 L2의 접근 시간.", facts: () => [["L2 시간", M.L2_TIME], ['AMAT', M.AMAT2]] },
  wt: { text: "쓰기 통과: 저장할 때마다 메모리에 씁니다.", facts: () => [['stores', M.STORES], ["메모리 쓰기", M.WT_WRITES]] },
  wb: { text: "쓰기 되돌림: 더티 블록이 나갈 때 메모리에 씁니다.", facts: () => [['stores', M.STORES], ["메모리 쓰기", M.WB_WRITES]] },
  va: { text: "가상 주소: 페이지 번호와 오프셋.", facts: () => [['page', M.hex(M.VPN, 5)], ['offset', M.hex(M.PO, 3)]] },
  ptable: { text: "페이지 테이블은 가상 페이지를 물리 페이지로 사상합니다.", facts: () => [["가상 페이지", M.hex(M.VPN, 5)], ["물리 페이지", M.hex(M.PPN, 5)]] },
  pa: { text: "물리 주소: 새 페이지 번호, 같은 오프셋.", facts: () => [['address', M.hex(M.PA)]] },
  vpns: { text: "프로그램이 차례로 쓰는 페이지 번호.", facts: () => [['accesses', M.PAGES_TRACE.length]] },
  tlbt: { text: "TLB: 최근의 변환.", facts: s => { const st = M.TLB.steps[M.tlbAt(at(s, 'tlb')).k]; return [['page', M.hex(st.v, 3)], ['result', st.hit ? 'hit' : 'miss']]; } },
};
