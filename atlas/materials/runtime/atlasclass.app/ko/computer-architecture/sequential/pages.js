// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number, waveform and state comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const T = M.TM;

export const PAGES = [
  {
    kicker: "3장", title: "순차 논리회로", sub: "기억하는 회로",
    body: `
      <p class="lede">2장의 회로는 잊어버립니다. 입력을 바꾸면 이전 출력은 사라집니다. 컴퓨터는 다음 명령어의 주소부터 모든 변수까지 기억해야 합니다. 기억은 한 가지 요령에서 나옵니다. 바로 <b>되먹임</b>입니다.</p>
      <p>인버터 두 개를 고리로 이으세요. Q가 1이면 아래 인버터가 Q̄를 0으로 만들고, 위 인버터가 그 0을 다시 1로 바꿉니다. 고리는 스스로 값을 유지합니다. 안정된 상태가 둘인 <b>쌍안정</b> 회로이며, 전원이 있는 한 어느 상태에서든 그대로 있습니다.</p>
      <p>새 비트를 저장하려면 무언가가 고리를 다른 상태로 강제로 넘겨야 합니다. 그림의 빨간 밀기입니다. 그러면 고리는 새 값을 똑같이 단단히 붙잡습니다.</p>
      <p>기억이 있는 회로는 <b>순차</b> 회로입니다. 출력이 지금의 입력뿐 아니라 전에 일어난 일에도 달려 있습니다. 이 장은 그 고리로 래치와 플립플롭을 만들고, 이어서 레지스터, 카운터, 상태 기계를 만든 다음, 그것들이 허용하는 클럭 속도와 메모리를 이루는 셀 배열로 끝맺습니다.</p>`,
    cam: { target: [ST.loop, 0.6, 0], az: 0, el: 6, dist: 34 }, lit: 'ring', look: {}, scene: 'loop',
    fig: "비트를 붙잡는 인버터 두 개",
  },
  {
    kicker: '3.1', title: "SR 래치", sub: "세트, 리셋, 유지",
    body: `
      <p class="lede">인버터를 NOR 게이트로 바꾸면 고리에 밀 수 있는 입력이 둘 생깁니다. S(세트)와 R(리셋)입니다.</p>
      <p>NOR는 두 입력이 모두 0일 때만 1을 출력합니다. 그래서 R이 1이면 Q가 0이 되고, S가 1이면 Q̄가 0이 되어 Q가 1이 됩니다. 둘 다 0이면 각 NOR가 서로의 출력을 뒤집을 뿐이므로 래치는 <b>유지</b>됩니다.</p>
      ${tbl(['S', 'R', 'Q', 'meaning'], [['0', '0', "Q (변하지 않음)", 'hold'], ['1', '0', '1', 'set'], ['0', '1', '0', 'reset'], ['1', '1', "0 (and Q̄ 0)", "허용되지 않음"]])}
      <p>그림은 유지, 세트, 유지, 리셋, 유지를 차례로 실행합니다. 세 번째 단계를 보세요. S는 0으로 돌아갔는데도 Q는 여전히 1입니다. 이것이 기억입니다.</p>
      <p>S = R = 1은 피합니다. 두 출력이 모두 0이 되어 Q와 Q̄가 더는 반대가 아니고, 그다음 두 입력이 함께 0으로 내려가면 래치가 어느 쪽으로 정착할지 알 수 없습니다. 다음 쪽의 D 래치는 그런 경우가 생기지 않도록 만들어졌습니다.</p>`,
    cam: { target: [ST.sr, 0.4, 0], az: 0, el: 6, dist: 36 }, lit: 'srl', look: {}, scene: 'sr',
    fig: "SR 래치",
  },
  {
    kicker: '3.2', title: "D 래치", sub: "클럭이 높은 동안 투명",
    body: `
      <p class="lede">SR 래치는 “세트냐 리셋이냐?”를 묻습니다. 대부분의 회로는 더 간단하게 “이 비트를 지금 저장해라”라고 하고 싶습니다. <b>D 래치</b>가 그렇게 합니다.</p>
      <p>데이터 입력 D와 클럭 입력 CLK가 있습니다. SR 래치 앞의 게이트 두 개가 S = D, R = NOT D로 만들지만, CLK가 1인 동안만 그렇습니다. 그래서 다음과 같습니다.</p>
      <ul><li>CLK가 1인 동안 래치는 <b>투명</b>합니다. Q가 D를 따라갑니다.</li><li>CLK가 0인 동안은 <b>불투명</b>합니다. Q는 CLK가 내려갈 때 D가 가졌던 값을 유지합니다.</li></ul>
      <p>그림의 색칠한 띠는 CLK가 1인 시간입니다. 그 안에서는 빨간 Q가 D를 그대로 따라 하며, 두 번째 높은 구간의 짧은 튐도 따라 합니다. 띠 밖에서는 Q가 평평합니다.</p>
      <p>투명하다는 것이 문제입니다. 래치의 출력이 논리를 거쳐 자기 입력으로 돌아오면, 값이 높은 구간 하나 동안 고리를 여러 번 돌 수 있습니다. 설계자는 값이 클럭 사이클마다 정확히 한 걸음씩만 움직이기를 바라고, 플립플롭이 그것을 해 줍니다.</p>`,
    cam: { target: [ST.dlatch - 2.6, 0.4, 0], az: 0, el: 4, dist: 56 }, lit: 'latchwave', look: {}, scene: 'dlatch',
    fig: "D 래치의 파형",
  },
  {
    kicker: '3.3', title: "D 플립플롭", sub: "상승 에지마다 한 번 표본 추출",
    body: `
      <p class="lede">D 래치 두 개를 서로 반대 클럭으로 나란히 놓으면 <b>D 플립플롭</b>이 됩니다. CLK가 0에서 1로 올라가는 순간에만 D를 Q로 복사합니다.</p>
      <p>첫 번째 래치(마스터)는 CLK가 0인 동안 투명하고, 두 번째(슬레이브)는 CLK가 1인 동안 투명합니다. 둘은 동시에 투명한 적이 없으므로, 클럭이 올라가 마스터가 닫히고 슬레이브가 열리는 순간에만 데이터가 지나갑니다. 그 밖의 때에는 Q가 유지됩니다.</p>
      <p>그림의 두 Q 파형을 비교해 보세요. 플립플롭은 ${M.EDGES.length}번의 상승 에지(빨간 선)에서만 바뀝니다. 래치는 통과시킨 두 번째 사이클의 D의 튐이 플립플롭의 Q에는 닿지 않습니다. 그 주변의 두 에지에서 D가 0이었기 때문입니다.</p>
      <p>이것이 거의 모든 디지털 칩이 쓰는 <b>동기식</b> 설계의 바탕입니다. 모든 상태는 하나의 클럭을 쓰는 플립플롭에 있고, 에지 사이에는 조합 논리가 다음 상태를 계산합니다. 모든 것이 사이클마다 정확히 한 걸음씩 나아갑니다. 플립플롭 기호의 작은 삼각형은 에지 트리거 클럭 입력을 나타냅니다.</p>`,
    cam: { target: [ST.dff - 2.6, 0.2, 0], az: 0, el: 4, dist: 56 }, lit: 'ffwave', look: {}, scene: 'dff',
    fig: "D 플립플롭과 래치 비교",
  },
  {
    kicker: '3.4', title: "레지스터와 레지스터 파일", sub: "한 줄로 늘어선 플립플롭",
    body: `
      <p class="lede"><b>레지스터</b>는 클럭 하나를 공유하는 플립플롭 <i>n</i>개로, <i>n</i>비트 값을 저장합니다. 32비트 레지스터는 플립플롭 32개입니다.</p>
      <p>프로세서는 작업 중인 값을 <b>레지스터 파일</b>에 둡니다. 읽고 쓰는 포트가 달린 레지스터의 모음입니다. RISC-V에는 32비트 레지스터가 32개(32비트 형태에서) 있고 ${c('x0')}부터 ${c('x31')}까지 이름이 붙어 있습니다. 그림은 지어낸 내용이 든 ${M.NREG}를 보여 줍니다.</p>
      <ul><li><b>읽기 포트</b>는 조합 회로입니다. 레지스터 번호를 주면 멀티플렉서를 거쳐 그 값이 나옵니다. 읽기 포트가 둘이면 ${c('add')} 같은 명령어가 두 피연산자를 한꺼번에 읽을 수 있습니다. 여기서는 ${c(`x${M.READ[0]}`)}와 ${c(`x${M.READ[1]}`)}을 읽습니다.</li>
      <li><b>쓰기 포트</b>는 클럭 에지에서만 레지스터를 바꿉니다. 디코더가 레지스터 번호를 원-핫 인에이블로 바꾸므로 그 레지스터만 쓰기 데이터를 받습니다. 여기서는 ${M.WRITE.value}이(가) ${c(`x${M.WRITE.reg}`)}에 들어갑니다.</li></ul>
      <p>쓰기는 에지에서, 읽기는 언제든 일어나므로 명령어는 한 사이클 안에 같은 레지스터를 읽고 쓸 수 있고, 이때 옛 값을 읽습니다. RISC-V에서 ${c('x0')}은(는) 0에 연결되어 있어, 거기에 쓴 값은 버려집니다.</p>`,
    cam: { target: [ST.regfile + 1.0, 0.2, 0], az: 0, el: 6, dist: 52 }, lit: 'wport', look: {}, scene: 'regfile',
    fig: "레지스터 파일",
  },
  {
    kicker: '3.5', title: "카운터", sub: "고리 안의 레지스터와 덧셈기",
    body: `
      <p class="lede">쓸모 있는 가장 간단한 순차 회로는 수를 세는 회로입니다. 레지스터의 출력이 1을 더하는 덧셈기를 거쳐 다시 레지스터의 입력으로 들어갑니다.</p>
      <p>클럭 에지 사이에 덧셈기가 count + 1을 계산하고, 상승 에지마다 레지스터가 그것을 받습니다. 그래서 레지스터는 0, 1, 2, … , ${M.CMAX - 1}로 올라간 뒤 다시 0으로 돌아옵니다. ${M.CB}비트는 값을 ${M.CMAX}개 담기 때문입니다(1장의 오버플로가 이제 쓸모 있습니다).</p>
      <p>모든 프로세서의 중심에 이런 회로가 있습니다. <b>프로그램 카운터</b>(PC)는 다음 명령어의 주소를 담고, 보통 사이클마다 4(32비트 명령어 하나)를 더합니다. 5장은 분기가 다른 값을 넣을 수 있게 하는 멀티플렉서를 더합니다.</p>
      <p>프로세서는 코드의 시간을 재려고 사이클도 셉니다. RISC-V에는 64비트 사이클 카운터가 있습니다. ${M.GHZ} GHz에서 32비트 카운터는 ${M.WRAP32.toFixed(2)}초 뒤에 돌아가지만, 64비트 카운터는 약 ${Math.round(M.WRAP64)}년을 갑니다.</p>`,
    cam: { target: [ST.counter, 0, 0], az: 0, el: 6, dist: 36 }, lit: 'creg', look: {}, scene: 'counter',
    fig: "3비트 카운터",
  },
  {
    kicker: '3.6', title: "유한 상태 기계", sub: "상태, 입력, 다음 상태",
    body: `
      <p class="lede">모든 순차 회로는 <b>유한 상태 기계</b>(FSM)입니다. 현재 상태를 담는 레지스터, 상태와 입력으로 다음 상태를 계산하는 논리, 출력을 계산하는 논리로 이루어집니다.</p>
      <p>그림은 고전적인 예입니다. 교차하는 두 도로 A와 B의 신호등 제어기이며, 교통을 알려 주는 센서 TA와 TB가 있습니다. 상태가 ${M.STATES.length}개이므로 플립플롭이 ${M.NBITS}개입니다.</p>
      ${tbl(['state', "신호등 A", "신호등 B", "다음 상태"], [['S0', 'green', 'red', "TA인 동안 S0, 아니면 S1"], ['S1', 'yellow', 'red', 'S2'], ['S2', 'red', 'green', "TB인 동안 S2, 아니면 S3"], ['S3', 'red', 'yellow', 'S0']])}
      <p>클럭이 한 번 똑딱일 때마다 기계는 센서를 읽고 화살표 하나를 따라 움직입니다. 출력인 두 신호등은 상태에만 달려 있습니다. 이것이 <b>무어</b> 기계입니다. <b>밀리</b> 기계에서는 출력이 입력에도 직접 달려 있을 수 있어서 상태를 아낄 수 있지만, 클럭 에지 사이에 출력이 바뀔 수 있습니다.</p>
      <p>설계는 기계적입니다. 도표를 그리고, 상태에 이진수 번호를 붙이고, 다음 상태와 출력의 진리표를 쓴 다음, 2장처럼 회로로 만듭니다. 프로세서의 제어 장치도 더 클 뿐 바로 이런 상태 기계입니다.</p>`,
    cam: { target: [ST.fsm + 0.2, 0.4, 0], az: 0, el: 6, dist: 40 }, lit: 'states', look: {}, scene: 'fsm',
    fig: "신호등 제어기",
  },
  {
    kicker: '3.7', title: "타이밍과 클럭 주기", sub: "클럭이 얼마나 빨리 똑딱일 수 있을까",
    body: `
      <p class="lede">클럭 에지에서 레지스터 1이 새 값을 내보냅니다. 이 값은 논리를 건너 다음 에지보다 조금 앞서 레지스터 2에 도착해야 합니다. 이 경주가 클럭 주기를 정합니다.</p>
      <p>가상의 값을 가진 세 가지 지연이 있습니다.</p>
      <ul><li><b>t<sub>pcq</sub></b>, clock to Q: 에지 뒤 레지스터 1의 출력이 바뀌기까지 걸리는 시간(${T.pcq} ps).</li><li><b>t<sub>pd</sub></b>: 논리를 지나는 임계 경로(${T.pd} ps).</li><li><b>t<sub>setup</sub></b>: 에지 전에 레지스터 2의 입력이 안정되어 있어야 하는 시간(${T.setup} ps).</li></ul>
      <p>클럭 주기는 세 가지를 모두 덮어야 합니다.</p>
      <p><b>T<sub>c</sub> ≥ t<sub>pcq</sub> + t<sub>pd</sub> + t<sub>setup</sub></b> = ${T.pcq} + ${T.pd} + ${T.setup} = ${M.TC} ps</p>
      <p>그래서 클럭은 최대 1 / ${M.TC} ps ≈ ${M.FMAX.toFixed(2)} GHz까지 돌 수 있습니다. 더 빨리 가려면 레지스터 사이의 논리를 줄입니다(6장은 이를 파이프라인 단계로 나눕니다).</p>
      <p>규칙이 하나 더 있습니다. 레지스터 2의 입력은 에지 뒤에도 <b>홀드 시간</b>(${T.hold} ps) 동안 안정되어 있어야 하므로, 가장 빠른 경로가 너무 빠르면 안 됩니다. t<sub>ccq</sub> + t<sub>cd</sub> ≥ t<sub>hold</sub>이고, t<sub>ccq</sub>와 t<sub>cd</sub>는 가장 짧은 지연입니다. 여기서는 ${T.ccq} + ${T.cd} = ${T.ccq + T.cd} ≥ ${T.hold} ps이므로 만족합니다. 홀드 위반은 클럭을 늦춰도 고칠 수 없어서 더 무서운 버그입니다.</p>`,
    cam: { target: [ST.timing, 0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'budget', look: {}, scene: 'timing',
    fig: "한 사이클의 시간 예산",
  },
  {
    kicker: '3.8', title: "메모리 배열", sub: "SRAM과 DRAM",
    body: `
      <p class="lede">레지스터는 빠르지만 큽니다. 수백만, 수십억 비트를 저장하려고 칩은 <b>메모리 배열</b>을 씁니다. 비트 하나씩 담는 아주 작은 셀의 격자입니다.</p>
      <p>격자의 각 행이 워드입니다. 주소가 <b>디코더</b>로 가서 <b>워드 라인</b> 하나를 올리고, 그 행의 모든 셀이 각 열의 <b>비트 라인</b>에 연결됩니다. 각 열 아래의 <b>감지 증폭기</b>가 희미한 신호를 깨끗한 0이나 1로 바꿉니다. 그림은 ${M.ROWS}개의 행을 한 번에 한 주소씩 읽습니다.</p>
      ${tbl(['', 'SRAM', 'DRAM'], [["셀은", `트랜지스터 ${M.SRAM_T}개: 교차 연결된 인버터 둘과 접근 트랜지스터 둘`, `트랜지스터 ${M.DRAM_T}개와 축전기`], ["비트를 유지", "전원이 있는 동안", `새어 나가는 전하로: 모든 행을 몇 밀리초 안에 다시 쓰며(리프레시), DDR4 표준에서는 ${M.REFRESH_MS} ms`], ['speed', 'fast', 'slower'], ["밀도와 비트당 비용", "밀도가 낮고 비쌈", "밀도가 높고 쌈"], ["용도", "캐시, 레지스터 파일", "주기억장치"]])}
      <p>SRAM 셀은 이 장 첫머리의 인버터 고리에 스위치 두 개를 더한 것입니다. DRAM 셀은 훨씬 작아서 주기억장치가 DRAM이지만, 그래서 읽기가 느립니다. 축전기의 전하를 감지한 다음 다시 써 넣어야 하기 때문입니다. 둘 다 전원이 꺼지면 내용을 잃습니다. 데이터를 보존하는 저장 장치(플래시, 디스크)는 다른 기술입니다. 7장은 이 메모리들을 계층으로 배열합니다.</p>`,
    cam: { target: [ST.sram - 1.2, 0.4, 0], az: 0, el: 6, dist: 38 }, lit: 'array', look: {}, scene: 'sram',
    fig: "4 × 4 메모리 배열",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  ring: { text: "고리로 이은 인버터 두 개: 각 출력이 상대의 입력을 붙잡습니다. 쌍안정.", facts: s => { const q = M.loopAt(at(s, 'loop')).q; return [['Q', q], ['Q̄', 1 - q]]; } },
  write0: { text: "쓰기는 고리를 잠깐 압도하는 것입니다.", facts: () => [['after', "고리가 새 값을 붙잡음"]] },
  srl: { text: "교차 연결된 NOR 게이트 둘: S는 Q를 1로 세트하고, R은 0으로 리셋하며, 둘 다 0이면 유지합니다.", facts: s => { const r = M.srAt(at(s, 'sr')); return [["S R", `${r.s} ${r.r}`], ["Q Q̄", `${r.q} ${r.qb}`], ['action', M.SR_SEQ[r.k][2]]]; } },
  latchsym: { text: "D 래치: CLK가 1인 동안 Q가 D를 따라가고 CLK가 0인 동안 유지합니다.", facts: () => [["투명한 때", "CLK = 1"]] },
  latchwave: { text: "클럭 사이클 4개 동안의 CLK, D, 래치의 Q.", facts: s => { const i = M.waveAt(at(s, 'dlatch'), 'dlatch').i; return [['CLK', M.CLK[i]], ['D', M.DIN[i]], ['Q', M.QL[i]]]; } },
  ffsym: { text: `D 플립플롭: 래치 ${M.FF_LATCHES}개, 마스터와 슬레이브가 서로 반대 클럭 위상에서 동작합니다.`, facts: () => [["갱신되는 때", "상승 에지에서만"]] },
  ffwave: { text: "플립플롭의 Q는 상승 에지에서만 바뀝니다. 비교하려고 아래에 래치의 Q를 보여 줍니다.", facts: s => { const i = M.waveAt(at(s, 'dff'), 'dff').i; return [['CLK', M.CLK[i]], ['D', M.DIN[i]], ["Q (플립플롭)", M.QF[i]], ["Q (래치)", M.QL[i]]]; } },
  regs: { text: `레지스터 파일: 여기서는 ${M.RW}비트 레지스터 ${M.NREG}개(가상의 내용).`, facts: () => M.REGS0.slice(0, 4).map((v, r) => [`x${r}`, v]) },
  wport: { text: "쓰기 포트: 디코더가 레지스터 하나를 활성화하고, 그 레지스터는 클럭 에지에서 값을 받습니다.", facts: s => [['register', `x${M.WRITE.reg}`], ['value', M.regAt(at(s, 'regfile')).edge ? `${M.WRITE.value} (written)` : `${M.REGS0[M.WRITE.reg]} (에지 전)`]] },
  rports: { text: "읽기 포트 둘: 조합 회로이므로 값이 곧바로 나옵니다.", facts: () => M.READ.map((r, k) => [`RD${k + 1}`, `x${r} = ${M.REGS0[r]}`]) },
  creg: { text: `${M.CB}비트 레지스터: 플립플롭이 카운트를 담고 있습니다.`, facts: s => [['count', M.counterAt(at(s, 'counter')).n]] },
  inc: { text: "덧셈기가 에지 사이에 count + 1을 계산합니다.", facts: s => [['next', M.counterAt(at(s, 'counter')).next]] },
  cclk: { text: "상승 에지마다 레지스터가 count + 1을 받습니다.", facts: () => [["돌아가는 때", M.CMAX - 1]] },
  states: { text: "상태 도표: 상태 넷, 전이마다 화살표 하나.", facts: s => { const f = M.fsmAt(at(s, 'fsm')); return [['state', M.STATES[f.s][0]], ["TA TB", `${f.ta} ${f.tb}`]]; } },
  lights: { text: "출력은 상태에만 달려 있습니다(무어 기계).", facts: s => { const st = M.STATES[M.fsmAt(at(s, 'fsm')).s]; return [["신호등 A", st[1]], ["신호등 B", st[2]]]; } },
  path: { text: "레지스터 1은 한 에지에서 값을 내보내고, 레지스터 2는 다음 에지에서 받아들입니다.", facts: () => [['logic', `${T.pd} ps`]] },
  budget: { text: "Tc ≥ tpcq + tpd + tsetup (가상의 값).", facts: () => [["Tc", `${M.TC} ps`], ['fmax', `${M.FMAX.toFixed(2)} GHz`], ['hold', `${T.ccq} + ${T.cd} ≥ ${T.hold} ps`]] },
  array: { text: "비트 셀의 격자. 각 행이 워드입니다.", facts: s => { const k = M.sramAt(at(s, 'sram')).k; return [['address', k], ['word', M.ARR[k].join('')]]; } },
  decoder: { text: "디코더가 워드 라인 정확히 하나를 올립니다.", facts: s => [["워드 라인", M.sramAt(at(s, 'sram')).k]] },
  bitlines: { text: "비트 라인이 선택된 행의 비트를 감지 증폭기로 나릅니다.", facts: s => [['read', M.ARR[M.sramAt(at(s, 'sram')).k].join('')]] },
};
