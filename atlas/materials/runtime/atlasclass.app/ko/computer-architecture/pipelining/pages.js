// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const big = n => n.toLocaleString('en-US');
// a diagram scene: its grid spans x0 .. x0 + cols × CW, with the instruction names to its left
const DCAM = (x, y = 0.6, dist = 52) => ({ target: [x - 2.2, y, 0], az: 0, el: 4, dist });

export const PAGES = [
  {
    kicker: "6단원", title: "파이프라이닝", sub: "명령어 겹치기",
    body: `
      <p class="lede">세탁소에 세탁기, 건조기, 개는 탁자가 하나씩 있습니다. 빨래를 한 번에 하나씩 처음부터 끝까지 하면, 말리고 개는 동안 세탁기가 놉니다. 첫 빨래가 건조기로 넘어가자마자 다음 빨래를 시작하면 모든 기계가 계속 일합니다.</p>
      <p>5장의 단일 사이클 프로세서는 한 번에 명령어 하나만 처리합니다. 데이터 메모리가 로드를 처리하는 동안 명령어 메모리, 레지스터 파일, ALU는 놀고 있습니다.</p>
      <p><b>파이프라인</b> 프로세서는 데이터패스를 다섯 단계로 자르고 단계 사이마다 레지스터를 두어, 사이클마다 새 명령어를 시작합니다. 각 명령어는 여전히 모든 단계를 거치지만, 단계마다 하나씩 다섯 개가 동시에 진행 중입니다. 빨래를 겹쳐 하는 것과 같습니다.</p>
      <p>명령어 하나가 걸리는 시간은 전과 같습니다(사실은 조금 더 깁니다). 좋아지는 것은 <b>처리량</b>, 곧 1초에 끝나는 명령어 수입니다.</p>`,
    cam: { target: [ST.pipe0, -0.6, 0], az: 0, el: 6, dist: 56 }, lit: 'line', look: {}, scene: 'pipe0',
    fig: "명령어의 조립 라인",
  },
  {
    kicker: '6.1', title: "다섯 단계", sub: "그리고 그것이 허용하는 클럭",
    body: `
      <p class="lede">고전적인 RISC 파이프라인은 명령어를 다섯 단계로 나눕니다. 각 단계는 5장 데이터패스의 한 조각입니다.</p>
      ${tbl(['stage', "하는 일", 'delay'], M.STAGES.map(s => [s, M.SNAME[s], `${M.SD[s]} ps`]))}
      <p>지연 시간은 5장과 같은 가상의 소자 시간을 씁니다. 단계 사이의 파이프라인 레지스터는 각 명령어의 값을 다음 단계로 넘기려고 보관하며, 하나마다 clock-to-Q에 셋업 시간을 더한 ${M.DL.pcq} + ${M.DL.setup} = ${M.REG} ps가 듭니다.</p>
      <p>클럭은 <b>가장 느린 단계</b>에 맞춰야 합니다. T<sub>c</sub> = ${Math.max(...M.STAGES.map(s => M.SD[s]))} + ${M.REG} = <b>${M.TC_P} ps</b>이고, 단일 사이클 설계는 ${M.TC_SC} ps입니다. 따라서 파이프라인은 명령어를 5배가 아니라 ${M.SPEED_IDEAL}배 빠르게 끝냅니다. 단계의 길이가 다르고(빠른 단계는 기다립니다) 레지스터가 부담을 더하기 때문입니다.</p>
      <p>이제 명령어 하나는 인출에서 쓰기 되돌림까지 5 × ${M.TC_P} = ${M.LAT_P} ps가 걸려 ${M.TC_SC} ps보다 깁니다. 파이프라이닝은 지연 시간을 내주고 처리량을 얻습니다.</p>`,
    cam: { target: [ST.stages - 2.0, 1.0, 0], az: 0, el: 4, dist: 52 }, lit: 'stagebars', look: {}, scene: 'stages',
    fig: "더 짧은 사이클 다섯 개",
  },
  {
    kicker: '6.2', title: "파이프라인 도표", sub: "k + n − 1 사이클",
    body: `
      <p class="lede"><b>파이프라인 도표</b>는 명령어마다 한 행, 클럭 사이클마다 한 열을 그립니다. 각 명령어는 앞 명령어보다 한 사이클 늦게 들어가므로 그 행은 한 열씩 오른쪽으로 밀립니다.</p>
      <p>열 하나를 읽으면 그 사이클에 프로세서가 하는 일을 알 수 있습니다. 5번째 사이클에서는 첫 명령어가 쓰기 되돌림을 하고 다섯 번째 명령어가 인출됩니다. 첫 명령어는 5번째 사이클에 끝나고, 그 뒤로는 사이클마다 하나씩 끝납니다.</p>
      <p>단계가 <i>k</i>개일 때 명령어 <i>n</i>개는 <b><i>k</i> + <i>n</i> − 1</b> 사이클이 걸립니다. 파이프라인을 채우는 데 <i>k</i>, 남은 명령어마다 하나씩입니다. 여기서는 ${M.STAGES.length} + ${M.DIAG.length} − 1 = ${M.DIAG_CYCLES}입니다.</p>
      <p>명령어 ${big(M.N_BIG)}개라면 ${big(M.CYC_BIG)} 사이클 × ${M.TC_P} ps = ${M.NS_P} ns이고, 단일 사이클은 ${big(M.N_BIG)} × ${M.TC_SC} ps = ${M.NS_SC} ns이므로 속도 향상은 ${M.SPEED_BIG}입니다. 긴 프로그램에서는 채우는 시간이 더는 중요하지 않고 CPI가 1에 가까워집니다.</p>`,
    cam: DCAM(ST.diagram + 2.5, 0.0, 56), lit: 'd_diagram', look: {}, scene: 'diagram',
    fig: "명령어마다 한 행",
  },
  {
    kicker: '6.3', title: "데이터 해저드", sub: "쓰이기 전에 필요한 값",
    body: `
      <p class="lede">도표는 모든 명령어가 서로 독립이라고 가정했습니다. 실제 코드는 그렇지 않습니다.</p>
      <p>${c(M.HAZ[0].asm)}<br>${c(M.HAZ[1].asm)}</p>
      <p>${c('sub')}는 ${c('add')}가 계산하는 ${c('x5')}가 필요합니다. 그런데 ${c('add')}는 5번째 사이클의 WB에서야 ${c('x5')}을(를) 레지스터 파일에 쓰고, ${c('sub')}는 3번째 사이클의 ID에서 읽습니다. 그때 읽으면 옛 값을 얻습니다. 이것이 <b>쓰기 후 읽기(RAW) 해저드</b>입니다.</p>
      <p>가장 간단한 해결책은 <b>스톨</b>입니다. 값이 쓰일 때까지 ${c('sub')}를 ID에 붙잡아 둡니다. 레지스터 파일은 사이클의 앞 절반에 쓰고 뒤 절반에 읽으므로, ${c('sub')}는 ${c('add')}이(가) 쓰는 같은 5번째 사이클에 읽을 수 있습니다. 이러면 ${M.HAZ_STALLS}사이클이 낭비되고, 의존하는 명령어는 어디에나 있습니다.</p>`,
    cam: DCAM(ST.hazard + 0.5, 0.6, 50), lit: 'd_hazard', look: {}, scene: 'hazard',
    fig: "sub가 add를 기다림",
  },
  {
    kicker: '6.4', title: "포워딩", sub: "되돌려 쓰기 전에 결과를 사용하기",
    body: `
      <p class="lede">${c('sub')}이(가) 필요한 값은 WB보다 훨씬 전에 있습니다. ALU가 3번째 사이클 끝에 계산하고, 그 값은 EX 뒤의 파이프라인 레지스터에 있습니다.</p>
      <p><b>포워딩</b>(또는 바이패스)은 EX 뒤와 MEM 뒤의 파이프라인 레지스터에서 ALU 입력으로 되돌아가는 배선을 더하고, 고르는 멀티플렉서를 둡니다. <b>해저드 유닛</b>은 레지스터 번호를 비교합니다. EX에 있는 명령어가 한두 칸 앞선 명령어가 곧 쓸 레지스터를 읽으면, 레지스터 파일의 묵은 값 대신 포워딩된 값을 고릅니다.</p>
      <p>그림에서 ${c('sub')}은(는) ${c('x5')}을(를) ${c('add')}의 EX 단계에서 곧바로 받고(빨간색), 두 칸 뒤의 ${c('or')}은(는) MEM 단계에서 받습니다(파란색). 스톨은 없습니다. 이 세 명령어도 사이클마다 하나씩 끝납니다.</p>`,
    cam: DCAM(ST.forward + 0.5, 0.8, 50), lit: 'd_forward', look: {}, scene: 'forward',
    fig: "앞으로 보내는 값",
  },
  {
    kicker: '6.5', title: "로드-사용 해저드", sub: "포워딩으로도 없앨 수 없는 스톨 하나",
    body: `
      <p class="lede">로드는 다릅니다. 로드의 값은 EX가 아니라 MEM 끝에 데이터 메모리에서 나옵니다.</p>
      <p>${c(M.LU[0].asm)}<br>${c(M.LU[1].asm)}</p>
      <p>${c('add')}는 EX가 시작되는 4번째 사이클 처음에 ${c('x5')}이(가) 필요하지만, 로드는 4번째 사이클 끝에야 그 값을 가집니다. 어떤 배선도 값을 제때 되돌려 보낼 수 없습니다. 해저드 유닛은 ${c('add')}를 <b>1사이클</b> 스톨시켜야 하고(그 자리에 <b>버블</b>이 파이프라인을 따라 내려갑니다), 그다음 MEM 단계에서 포워딩합니다.</p>
      <p>컴파일러는 <b>스케줄링</b>으로 돕습니다. 로드와 그 사용 사이에 독립적인 명령어를 옮겨 넣어, 그 자리가 스톨하는 대신 쓸모 있는 일을 하게 합니다.</p>`,
    cam: DCAM(ST.loaduse + 0.0, 0.6, 50), lit: 'd_loaduse', look: {}, scene: 'loaduse',
    fig: "버블 하나",
  },
  {
    kicker: '6.6', title: "제어 해저드", sub: "다음 명령어는 무엇일까?",
    body: `
      <p class="lede">파이프라인은 사이클마다 새 명령어를 인출하지만, 분기 뒤에는 어느 것인지 모릅니다. 분기는 EX에서야 결정되기 때문입니다.</p>
      <p>가장 간단한 방침은 <b>분기하지 않는다고 예측</b>하는 것입니다. 다음 명령어들을 순서대로 계속 인출합니다. 분기가 일어나지 않으면 잃는 것이 없습니다. 분기가 일어나면 뒤따라 인출한 명령어 둘은 틀린 것이므로 <b>플러시</b>(무언가를 쓰기 전에 버블로 바꿈)하고, 목표 주소에서 인출을 다시 시작합니다.</p>
      <p>그래서 분기가 일어나면 여기서는 ${M.BR_PENALTY}사이클이 듭니다. 분기 결정을 앞당기면(ID로) 1사이클로 줄지만, ID에 하드웨어가 더 필요합니다. 더 깊은 파이프라인은 더 늦게 결정해서 더 많이 잃습니다. Intel의 Pentium 4는 파이프라인이 20단계였고, 나중에는 31단계였습니다.</p>
      <p>분기가 명령어 여섯이나 일곱 개 중 하나쯤 되므로 이렇게 잃는 사이클이 쌓입니다. 그래서 프로세서는 “분기 안 함”보다 더 잘 맞히려고 합니다.</p>`,
    cam: DCAM(ST.branch + 1.4, 1.2, 52), lit: 'd_branch', look: {}, scene: 'branch',
    fig: "명령어 두 개 플러시",
  },
  {
    kicker: '6.7', title: "분기 예측", sub: "기록을 보고 추측하기",
    body: `
      <p class="lede"><b>동적 분기 예측기</b>는 분기의 주소로 찾는 작은 표에 각 분기가 전에 어떻게 했는지 기억합니다.</p>
      <p><b>1비트</b> 예측기는 분기가 지난번에 한 대로 추측합니다. ${M.LOOP_N}번 도는 반복문을 봅시다. 그 분기는 ${M.LOOP_N - 1}번 일어나고, 빠져나올 때 한 번 일어나지 않습니다. 1비트 예측기는 빠져나올 때 틀리고, 반복문이 다시 시작될 때도 마지막에 “분기 안 함”을 보았으므로 또 틀립니다. ${M.LOOP_N}번 중 ${M.MISS1}번 틀려서 ${M.ACC1 * 100}% 맞습니다.</p>
      <p><b>2비트</b> 예측기는 상태가 네 개인 포화 카운터입니다. 분기가 일어나면 올리고 일어나지 않으면 내리며, 위쪽 두 상태에서는 분기한다고 예측합니다. 마음을 바꾸려면 연달아 두 번 틀려야 하므로, 한 번의 이탈은 예측을 약하게 할 뿐입니다. ${M.LOOP_N}번 중 ${M.MISS2}번 틀려서 ${M.ACC2 * 100}% 맞습니다.</p>
      <p>현대의 예측기는 많은 분기의 기록을 결합하며, 보통의 코드에서는 95%를 훨씬 넘게 맞힙니다.</p>`,
    cam: { target: [ST.predict - 0.6, 0.2, 0], az: 0, el: 4, dist: 46 }, lit: 'counter', look: {}, scene: 'predict',
    fig: "예측 실패: 1비트와 2비트 비교",
  },
  {
    kicker: '6.8', title: "스톨이 있는 CPI", sub: "실제 속도 향상",
    body: `
      <p class="lede">스톨과 플러시는 모두 사이클을 더하므로 실제 파이프라인의 CPI는 1보다 조금 큽니다. 가상의 프로그램을 봅시다.</p>
      ${tbl(['', 'share', 'cost'], [["로드 바로 뒤에 사용이 오는 경우", `${M.MIX.loads * 100}% × ${M.MIX.loadUse * 100}%`, "1사이클"], ["잘못 예측한 분기", `${M.MIX.branches * 100}% × ${M.MIX.mispredict * 100}%`, `${M.BR_PENALTY} cycles`]])}
      <p>CPI = 1 + ${M.MIX.loads} × ${M.MIX.loadUse} × 1 + ${M.MIX.branches} × ${M.MIX.mispredict} × ${M.BR_PENALTY} = 1 + ${M.CPI_LU} + ${M.CPI_BR} = <b>${M.CPI_P}</b>.</p>
      <p>성능의 철칙에 따르면 명령어당 시간 = CPI × T<sub>c</sub> = ${M.CPI_P} × ${M.TC_P} = ${M.PS_P} ps이고, 단일 사이클은 ${M.TC_SC} ps이므로 <b>${M.SPEED_REAL}배</b> 빠릅니다. 해저드가 이상적인 ${M.SPEED_IDEAL}배를 조금 깎지만 파이프라이닝은 여전히 큰 차이로 이깁니다. 그래서 모든 현대 프로세서가 파이프라인을 씁니다.</p>`,
    cam: { target: [ST.cpi - 1.0, 0.4, 0], az: 0, el: 4, dist: 46 }, lit: 'cpibar', look: {}, scene: 'cpi',
    fig: "사이클이 쓰이는 곳",
  },
  {
    kicker: '6.9', title: "단순한 파이프라인 너머", sub: "슈퍼스칼라와 비순차 실행",
    body: `
      <p class="lede">파이프라인은 사이클마다 많아야 명령어 하나를 끝냅니다. 더 빨리 가려면 프로세서는 여러 개를 한꺼번에 시작합니다.</p>
      <p><b>슈퍼스칼라</b> 프로세서는 데이터패스를 여러 벌 가집니다. 그림의 2폭 프로세서는 사이클마다 명령어 두 개를 인출, 해독, 실행합니다. 독립된 명령어 ${M.WIDE_N}개를 ${M.WIDE_CYCLES}사이클에 처리하고, 안정 상태에서는 사이클당 명령어 ${M.WIDE_IPC}개(IPC), 곧 CPI 1/${M.WIDE_IPC}입니다. 요즘 고성능 코어는 4폭에서 8폭, 또는 그 이상입니다.</p>
      <p>폭은 독립된 명령어가 있을 때만 도움이 됩니다. <b>비순차 실행</b> 프로세서는 앞으로 올 명령어의 창을 미리 살펴보고, 프로그램 순서대로 기다리지 않고 입력이 준비된 명령어부터 시작합니다. <b>레지스터 이름 바꾸기</b>는 레지스터 이름을 다시 쓰면서 생기는 거짓 의존성을 없애고, 재정렬 버퍼는 결과를 프로그램 순서대로 확정하므로 프로그램은 차이를 알 수 없습니다.</p>
      <p>분기 예측과 함께 이 방법은 코어 하나가 수백 개의 명령어를 동시에 진행할 수 있게 합니다.</p>`,
    cam: DCAM(ST.wide + 1.5, 0.2, 56), lit: 'd_wide', look: {}, scene: 'wide',
    fig: "사이클당 명령어 두 개",
  },
];

const at = (s, k) => M.T(s, k);
const cyc = (s, key, n) => M.cycleAt(at(s, key), key, n);
export const PLATES = {
  line: { text: "5단계 파이프라인: 사이클마다 명령어 하나가 들어옵니다.", facts: () => M.STAGES.map(s => [s, M.SNAME[s]]) },
  single: { text: "단일 사이클: 모든 명령어가 가장 느린 명령어의 시간을 치릅니다.", facts: () => [['cycle', `${M.TC_SC} ps`], ['CPI', 1]] },
  stagebars: { text: "각 단계는 클럭 주기 하나를 받고, 빠른 단계는 기다립니다.", facts: () => [...M.STAGES.map(s => [s, `${M.SD[s]} ps`]), ['register', `${M.REG} ps`], ["Tc", `${M.TC_P} ps`]] },
  d_diagram: { text: "5단계 파이프라인의 명령어 다섯 개.", facts: s => [['cycle', cyc(s, 'diagram', M.DIAG_CYCLES)], ['total', `${M.DIAG_CYCLES} cycles`]] },
  d_hazard: { text: "포워딩이 없으면 sub는 add가 x5를 쓸 때까지 ID에서 기다립니다.", facts: () => [['stalls', M.HAZ_STALLS], ["x5 쓰기", "사이클 5"]] },
  d_forward: { text: "포워딩: 결과가 파이프라인 레지스터에서 곧바로 ALU로 갑니다.", facts: () => [['stalls', 0], ["sub로", "EX에서"], ["or로", "MEM에서"]] },
  d_loaduse: { text: "로드의 값은 MEM 뒤에야 준비됩니다. 버블 하나.", facts: () => [['stalls', 1]] },
  d_branch: { text: "분기가 일어나면 뒤따라 인출된 명령어가 플러시됩니다.", facts: () => [["결정되는 곳", 'EX'], ['penalty', `${M.BR_PENALTY} cycles`]] },
  trace: { text: "반복문 분기의 결과와 각 예측기의 예측 실패(빨간색).", facts: () => [['1-bit', `${M.ACC1 * 100}% 맞음`], ['2-bit', `${M.ACC2 * 100}% 맞음`]] },
  counter: { text: "2비트 포화 카운터.", facts: s => { const k = M.predictAt(at(s, 'predict')).k, x = M.P2[k]; return [['branch', k + 1], ['state', M.STATE2[x.st]], ['predicts', x.p ? 'taken' : "분기하지 않음"], ['actual', x.y ? 'taken' : "분기하지 않음"]]; } },
  cpibar: { text: "CPI: 명령어마다 1사이클에 스톨과 플러시를 더합니다.", facts: () => [['load-use', M.CPI_LU], ['branches', M.CPI_BR], ['CPI', M.CPI_P]] },
  timebar: { text: "성능의 철칙에 따른 명령어당 시간.", facts: () => [['single-cycle', `${M.TC_SC} ps`], ['pipelined', `${M.PS_P} ps`], ['speedup', `${M.SPEED_REAL}×`]] },
  d_wide: { text: "2폭 슈퍼스칼라: 단계마다 명령어 두 개.", facts: s => [['cycle', cyc(s, 'wide', M.WIDE_CYCLES)], ['IPC', M.WIDE_IPC]] },
};
