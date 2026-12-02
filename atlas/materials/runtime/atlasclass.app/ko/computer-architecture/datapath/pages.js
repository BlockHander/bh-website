// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number and control value comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const E = M.EX;
const CAM = x => ({ target: [x + 0.2, 1.6, 0], az: 0, el: 4, dist: 74 });
const big = n => n.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "5장", title: "단일 사이클 프로세서", sub: "데이터패스와 그 제어",
    body: `
      <p class="lede">2장과 3장에서 부품을 갖췄습니다. 가산기, ALU, 멀티플렉서, 레지스터, 메모리입니다. 4장에서는 명령어를 배웠습니다. 이제 이 부품들을 배선해서 명령어를 실행하게 만듭니다.</p>
      <p>그림은 네 종류의 명령어를 처리하는 완전한 RISC-V 프로세서입니다. ${c('lw')}, ${c('sw')}, ${c('add')} 같은 R형 산술 명령어, 그리고 ${c('beq')}입니다. Harris와 Harris의 교재에서 가르치는 설계를 조금 단순화한 것입니다.</p>
      <p>이 프로세서는 <b>단일 사이클</b>입니다. 각 명령어는 한 클록 에지에서 시작해 다음 에지까지 끝납니다. 에지에서 PC가 다음 주소를 적재하고, 사이클 동안 명령어가 조합 논리회로를 통해 왼쪽에서 오른쪽으로 흘러가며, 다음 에지에서 결과가 레지스터나 메모리에 쓰입니다.</p>
      <p>모든 프로세서의 두 절반이 여기에 보입니다. <b>데이터패스</b>는 데이터를 옮기고 변환합니다. 아래쪽을 따라 놓인 넓은 버스입니다. 위쪽의 <b>제어 장치</b>는 명령어의 오피코드를 읽고, 데이터패스가 올바르게 동작하도록 멀티플렉서와 쓰기 허용 신호를 정합니다. 네 명령어가 각각 다른 경로에 불을 켜는 것을 지켜보세요.</p>`,
    cam: CAM(ST.dp0), lit: 'dpall', look: {}, scene: 'dp0',
    fig: "명령어 네 개, 경로 네 개",
  },
  {
    kicker: '5.1', title: "데이터패스 요소", sub: "각 블록이 하는 일",
    body: `
      <p class="lede">데이터패스의 블록은 모두 앞 장들에서 배운 회로 중 하나입니다.</p>
      ${tbl(['element', "하는 일"], M.PARTS.map(([, n, d]) => [n, d]))}
      <p>상태는 단 세 곳에만 있습니다. PC, 레지스터 파일, 데이터 메모리입니다. 각각 클록 에지에서(그리고 쓰기 허용이 켜져 있을 때만) 쓰입니다. 메모리 읽기를 포함한 나머지는 모두 조합 논리로 취급합니다. 주소를 주면 지연 시간이 지난 뒤 데이터가 나옵니다.</p>
      <p>이 설계는 명령어와 데이터를 서로 다른 메모리에 두므로, 한 사이클에 명령어를 가져오면서 워드를 적재할 수 있습니다. 실제 프로세서는 주 메모리는 하나지만 명령어 캐시와 데이터 <b>캐시</b>는 따로 두며(7장), 같은 구실을 합니다.</p>`,
    cam: CAM(ST.parts), lit: 'p_rf', look: {}, scene: 'parts',
    fig: "원소",
  },
  {
    kicker: '5.2', title: "적재 실행하기", sub: E.lw.asm,
    body: `
      <p class="lede">적재는 거의 모든 블록을 쓰므로 가장 먼저 따라가 보기에 좋습니다. ${c(E.lw.asm)}입니다.</p>
      <ol><li>PC가 명령어 메모리에 주소를 보내면 명령어 메모리가 명령어를 내놓습니다.</li>
      <li>명령어의 rs1 필드(${c('x9')})가 레지스터 파일의 첫째 읽기 포트로 갑니다. ${c('x9')} = ${c(M.hex(E.lw.regs.x9))}입니다. 같은 때에 확장기가 상수 8을 꺼내 부호 확장합니다.</li>
      <li>ALUSrc 멀티플렉서가 상수를 고르고 ALU가 더합니다. ${M.hex(E.lw.regs.x9)} + 8 = ${M.hex(E.lw.addr)}.</li>
      <li>데이터 메모리가 그 주소를 읽습니다. ${E.lw.val}(가상의 내용).</li>
      <li>결과 멀티플렉서가 메모리의 출력을 고르고, 이 값이 rd(${c('x6')})를 주소로 하여 레지스터 파일의 쓰기 포트로 갑니다. 클록 에지에서 ${c('x6')}은 ${E.lw.val}이 됩니다.</li></ol>
      <p>그동안 PC + 4 가산기(파랑)가 다음 주소를 계산했고, PC가 같은 에지에서 그것을 적재합니다. 그림은 신호가 닿을 때마다 각 배선에 불을 켭니다.</p>`,
    cam: CAM(ST.lw), lit: 'dp_lw', look: {}, scene: 'lw',
    fig: "적재의 경로",
  },
  {
    kicker: '5.3', title: "저장 실행하기", sub: E.sw.asm,
    body: `
      <p class="lede">저장은 주소를 적재와 똑같이 만든 다음, 읽는 대신 씁니다. ${c(E.sw.asm)}입니다.</p>
      <p>ALU는 ${c('x9')}와 부호 확장된 상수로 ${M.hex(E.sw.regs.x9)} + 4 = ${M.hex(E.sw.addr)}를 계산합니다. 둘째 읽기 포트는 데이터 ${c('x7')} = ${E.sw.regs.x7}를 내놓고, 이 값은 곧바로 메모리의 쓰기 데이터 입력으로 갑니다.</p>
      <p>제어 신호 두 개가 적재와 다릅니다. <b>MemWrite</b>가 1이므로 메모리는 클록 에지에서 ${M.hex(E.sw.addr)}에 ${E.sw.regs.x7}을 저장합니다. <b>RegWrite</b>는 0이므로 레지스터 파일의 쓰기 포트에 닿는 값은 무시됩니다. 저장은 어떤 레지스터도 바꾸지 않습니다.</p>
      <p>즉치값 확장기도 다르게 동작합니다. 저장의 상수는 두 필드로 나뉘어 있으므로(4장의 S형 형식), 제어 장치가 <b>ImmSrc</b>를 설정해 어느 비트를 모을지 알려 줍니다.</p>`,
    cam: CAM(ST.sw), lit: 'dp_sw', look: {}, scene: 'sw',
    fig: "저장의 경로",
  },
  {
    kicker: '5.4', title: "R형 명령어 실행하기", sub: E.rtype.asm,
    body: `
      <p class="lede">R형 명령어는 레지스터 두 개를 읽어 ALU에서 연산한 뒤 결과를 씁니다. ${c(E.rtype.asm)}입니다.</p>
      <p>읽기 포트를 둘 다 씁니다. ${c('x6')} = ${E.rtype.regs.x6}, ${c('x7')} = ${E.rtype.regs.x7}입니다. <b>ALUSrc</b>가 0이므로 멀티플렉서는 상수 대신 둘째 레지스터를 통과시킵니다. 명령어의 funct3와 funct7 필드로 정해지는 ALU 제어가 덧셈을 고릅니다. ${E.rtype.regs.x6} + ${E.rtype.regs.x7} = ${E.rtype.val}.</p>
      <p>데이터 메모리는 필요 없습니다. <b>ResultSrc</b>가 0이므로 결과 멀티플렉서는 ALU의 출력을 취하고, <b>RegWrite</b>가 켜져 있으므로 클록 에지에서 ${c('x5')}은 ${E.rtype.val}가 됩니다.</p>
      <p>같은 배선이 ${c('sub')}, ${c('and')}, ${c('or')}, ${c('slt')}에도 쓰입니다. 바뀌는 것은 ALU 제어뿐입니다. ${c('addi')}를 추가하는 비용도 거의 없습니다. 메모리 없는 적재처럼, ALUSrc를 상수로 설정한 R형 경로이기 때문입니다.</p>`,
    cam: CAM(ST.rtype), lit: 'dp_rtype', look: {}, scene: 'rtype',
    fig: "add의 경로",
  },
  {
    kicker: '5.5', title: "분기 실행하기", sub: E.beq.asm,
    body: `
      <p class="lede">분기는 다음 명령어가 어디서 오는지를 정합니다. ${c(E.beq.asm)}은 ${c('x5')}과 ${c('x6')}가 같으면 16바이트 앞으로 점프합니다.</p>
      <p>ALU가 두 레지스터를 뺍니다(${E.beq.regs.x5} − ${E.beq.regs.x6} = 0). 그러면 <b>zero</b> 플래그가 올라갑니다. 이와 나란히 분기 가산기가 목적지를 계산합니다. PC ${M.hex(E.beq.pc)}에 부호 확장된 오프셋 16을 더하면 ${M.hex(E.beq.target)}입니다.</p>
      <p>그다음 PC 멀티플렉서가 고릅니다. 명령어가 분기이<i>고</i> zero가 1이면 목적지를, 아니면 PC + 4를 고릅니다. 그 선택 신호가 <b>PCSrc</b> = Branch AND Zero입니다. 여기서는 레지스터가 같으므로 다음 PC는 ${M.hex(E.beq.next)}입니다.</p>
      <p>오프셋은 분기 명령어 자신의 주소를 기준으로 하므로, 코드를 메모리 어디에 적재해도 분기가 그대로 동작합니다. RISC-V의 분기 오프셋은 항상 짝수이므로(명령어가 짝수 주소에 있습니다) B형 형식은 최하위 비트를 저장하지 않으며, 그 덕분에 도달 범위가 ±4 KiB로 두 배가 됩니다.</p>`,
    cam: CAM(ST.beq), lit: 'dp_beq', look: {}, scene: 'beq',
    fig: "분기가 일어날 때의 경로",
  },
  {
    kicker: '5.6', title: "제어 장치", sub: "오피코드에서 제어 신호로",
    body: `
      <p class="lede">제어 장치는 오피코드를 입력으로, 제어 신호를 출력으로 하는 조합 논리입니다. 하는 일은 모두 진리표 하나입니다.</p>
      ${tbl(['instruction', 'opcode', ...M.SIGNALS], M.KINDS.map(k => [M.KNAME[k], c(M.CONTROL[k].op), ...M.SIGNALS.map(s => M.CONTROL[k][s])]))}
      <ul><li><b>RegWrite</b>: 에지에서 레지스터 파일에 씁니다. <b>MemWrite</b>: 데이터 메모리에 씁니다.</li><li><b>ALUSrc</b>: ALU의 둘째 피연산자가 레지스터(0)인지 상수(1)인지.</li><li><b>ResultSrc</b>: ALU 결과(0)를 되쓸지 적재한 워드(1)를 되쓸지.</li><li><b>ImmSrc</b>: 어느 형식의 상수를 확장할지. <b>Branch</b>: 이 명령어가 분기임.</li><li><b>ALUOp</b>: 덧셈(00), 뺄셈(01), funct3와 funct7 확인(10). 작은 해독기가 하나 더 있어 이를 2장의 ALU 제어로 바꿔 줍니다.</li></ul>
      <p>x는 “상관없음(don’t care)”입니다. 그 명령어에서는 데이터패스의 어떤 부분도 그 신호를 쓰지 않는다는 뜻입니다(저장은 레지스터에 쓰지 않으므로 결과 출처는 상관없습니다). 상관없음 덕분에 논리를 더 단순하게 만들 수 있습니다.</p>`,
    cam: { target: [ST.control, 4.0, 0], az: 0, el: 4, dist: 78 }, lit: 'ctltable', look: {}, scene: 'control',
    fig: "제어 신호",
  },
  {
    kicker: '5.7', title: "성능", sub: "가장 느린 명령어가 클록을 정한다",
    body: `
      <p class="lede">프로그램이 얼마나 오래 걸릴까요? 프로세서 성능의 <b>철칙</b>이라 불리는 세 요소가 있습니다.</p>
      <p><b>CPU 시간 = 명령어 수 × 명령어당 사이클 수(CPI) × 클록 주기</b></p>
      <p>단일 사이클 프로세서에서 CPI는 정확히 1이지만, 클록 주기는 가장 느린 명령어에 맞춰야 합니다. 요소별 지연 시간을 가상으로 ${Object.entries(M.DL).map(([k, v]) => `${k} ${v} ps`).join(', ')}라고 하면, 각 명령어의 임계 경로는 다음과 같습니다.</p>
      ${tbl(['instruction', 'path', 'delay'], M.KINDS.map(k => [M.KNAME[k], M.DELAYS[k].map(d => d[1]).join(' + '), `${M.pathPs(k)} ps`]))}
      <p>적재가 가장 느립니다. 두 메모리를 모두 거치기 때문입니다. 그래서 T<sub>c</sub> = ${M.TC} ps(${M.GHZ.toFixed(2)} GHz)이고, ${M.pathPs('rtype')} ps면 되는 add를 포함해 모든 명령어가 이 시간을 치릅니다. 명령어 ${big(M.IC)}개짜리 프로그램은 ${big(M.IC)} × ${M.CPI} × ${M.TC} ps = ${M.CPU_S} s가 걸립니다.</p>
      <p>이 낭비가 단일 사이클 설계의 결함입니다. 실제 프로세서는 명령어를 더 짧은 사이클로 하나씩 처리하는 단계로 나누고, 서로 다른 명령어의 단계를 겹칩니다. 이것이 6장의 파이프라이닝입니다.</p>`,
    cam: { target: [ST.perf - 0.4, 0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'paths', look: {}, scene: 'perf',
    fig: "명령어별 경로",
  },
  {
    kicker: '5.8', title: "암달의 법칙", sub: "일의 일부를 빠르게 하기",
    body: `
      <p class="lede">컴퓨터의 한 부분을 빠르게 해도 나머지가 여전히 느리므로 전체는 기대만큼 빨라지지 않습니다. 진 암달이 1967년에 이를 수치로 나타냈습니다.</p>
      <p>시간의 비율 <i>f</i>가 개선하는 부분에서 쓰이고 그 부분을 <i>s</i>배 빠르게 하면, 전체 속도 향상은 다음과 같습니다.</p>
      <p><b>속도 향상 = 1 / ((1 − <i>f</i>) + <i>f</i> / <i>s</i>)</b></p>
      <p>그림은 <i>f</i> = ${M.AM.f}으로 하고 빨간 부분을 ${M.AM.s}배로 빠르게 합니다. 전체는 1 / (${(1 - M.AM.f).toFixed(1)} + ${M.AM.f} / ${M.AM.s}) = <b>${M.AM_SPEEDUP}배</b>이지 ${M.AM.s}배가 아닙니다. 무한히 빠른 부분이어도 빨간 막대가 없어질 뿐입니다. 한계는 1 / (1 − <i>f</i>) = ${M.AM_LIMIT}배입니다.</p>
      <p>설계자가 어디서나 적용하는 교훈이 두 가지 있습니다. <b>흔한 경우를 빠르게 하라</b>, <i>f</i>가 커야 효과가 있기 때문입니다. 그리고 병렬 컴퓨팅에서는 병렬로 실행할 수 없는 부분이 프로세서를 얼마나 더하든 속도 향상의 상한을 정합니다. 병렬 작업이 95%이면 코어가 천 개여도 20배가 안 됩니다.</p>`,
    cam: { target: [ST.amdahl + 0.4, 0, 0], az: 0, el: 6, dist: 44 }, lit: 'after', look: {}, scene: 'amdahl',
    fig: "일의 80%를 빠르게 하기",
  },
];

const at = (s, k) => M.T(s, k);
const sig = k => M.SIGNALS.map(s => [s, M.CONTROL[k][s]]);
export const PLATES = {
  dpall: { text: "단일 사이클 데이터패스: 모든 명령어가 한 클록 사이클에 실행됩니다.", facts: s => [['instruction', M.EX[M.KINDS[M.dp0At(at(s, 'dp0')).k]].asm]] },
  ...Object.fromEntries(M.PARTS.map(([k, n, d]) => [`p_${k}`, { text: `${n}: ${d}.`, facts: () => [['element', n]] }])),
  p_wires: { text: "버스: 각각 배선 32가닥이며 선 하나로 그렸습니다.", facts: () => [['width', "32비트"]] },
  dp_lw: { text: "적재: 레지스터 + 상수 → 주소 → 메모리 → 레지스터.", facts: () => [...sig('lw').slice(0, 5), ['loads', `x6에 들어가는 ${M.EX.lw.val}`]] },
  dp_sw: { text: "저장: 레지스터 + 상수 → 주소. 둘째 레지스터가 메모리에 쓰입니다.", facts: () => [...sig('sw').slice(0, 5), ['stores', `${M.EX.sw.regs.x7} at ${M.hex(M.EX.sw.addr)}`]] },
  dp_rtype: { text: "R형: 레지스터 두 개가 ALU를 거쳐 레지스터로 돌아갑니다.", facts: () => [...sig('rtype').slice(0, 5), ['x5', M.EX.rtype.val]] },
  dp_beq: { text: "분기: 빼서 비교하고, 0이면 PC + 오프셋.", facts: () => [["나뭇가지", 1], ['zero', +M.EX.beq.taken], ["다음 PC", M.hex(M.EX.beq.next)]] },
  dpctl: { text: "제어 장치가 설정한 데이터패스.", facts: s => [['instruction', M.KNAME[M.KINDS[M.controlAt(at(s, 'control')).k]]]] },
  ctltable: { text: "주 해독기의 진리표.", facts: s => sig(M.KINDS[M.controlAt(at(s, 'control')).k]) },
  paths: { text: "요소별 지연 시간을 더한 각 명령어의 임계 경로(가상의 값).", facts: () => M.KINDS.map(k => [M.KNAME[k], `${M.pathPs(k)} ps`]) },
  clockline: { text: "클록 주기는 가장 느린 명령어에 맞춰야 합니다.", facts: () => [["Tc", `${M.TC} ps`], ['frequency', `${M.GHZ.toFixed(2)} GHz`]] },
  before: { text: "전: 개선할 부분과 나머지.", facts: () => [['f', M.AM.f], ['rest', +(1 - M.AM.f).toFixed(2)]] },
  after: { text: "후: 개선한 부분만 줄어듭니다.", facts: s => { const sp = M.amdahlAt(at(s, 'amdahl')).s; return [["빠르게 한 부분", `${sp.toFixed(2)}×`], ['overall', `${M.amdahl(M.AM.f, sp).toFixed(2)}×`], ['limit', `${M.AM_LIMIT}×`]]; } },
};
