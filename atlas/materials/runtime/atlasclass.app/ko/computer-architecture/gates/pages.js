// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number and truth table comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const b8 = x => x.toString(2).padStart(M.AW, '0').replace(/(\d{4})(\d{4})/, '$1 $2');
const sup = n => String(n).split('').map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d] ?? d).join('');
const ov = s => `<span style="text-decoration: overline">${s}</span>`;

export const PAGES = [
  {
    kicker: "2장", title: "조합 논리회로", sub: "출력이 지금의 입력에만 달린 회로",
    body: `
      <p class="lede">1장에서는 종이 위에서 수를 더했습니다. 프로세서는 논리 게이트라는 단순한 부품 몇 가지로 만든 회로로 수를 더합니다.</p>
      <p>그림은 <b>전가산기</b>입니다. 한 열의 두 비트와 들어오는 올림수, 이렇게 세 비트를 더해 합 비트와 올림수 출력을 내놓는 게이트 다섯 개입니다. 입력의 여덟 가지 조합을 모두 차례로 거칩니다. 빨간 배선은 1을, 회색 배선은 0을 나릅니다.</p>
      ${tbl(['A', 'B', "Cin", "Cout", 'S'], M.FA_ROWS.map(r => [r.a, r.b, r.c, r.cout, r.s]))}
      <p>출력은 이 순간의 입력에만 달려 있습니다. 기억이 없습니다. 이런 회로를 <b>조합</b> 회로라고 합니다. 이 장에서는 트랜지스터에서 시작해 게이트, 불 대수, 멀티플렉서, 가산기를 거쳐 마지막으로 프로세서의 산술 심장인 <b>ALU</b>까지 쌓아 올립니다. 3장에서는 메모리를 더합니다.</p>`,
    cam: { target: [ST.fa0 - 0.4, 0.8, 0], az: 0, el: 6, dist: 46 }, lit: 'fa', look: {}, scene: 'fa0',
    fig: "전가산기, 모든 행",
  },
  {
    kicker: '2.1', title: "스위치로서의 트랜지스터", sub: "CMOS: 위로 올리는 스위치 하나, 아래로 내리는 스위치 하나",
    body: `
      <p class="lede">디지털 칩에서 트랜지스터는 배선 하나로 켜고 끄는 스위치로 쓰입니다. 요즘 프로세서에는 수십억 개가 들어 있습니다.</p>
      <p>칩은 두 종류를 함께 쓰며, 이를 <b>CMOS</b>(상보형 금속 산화물 반도체)라고 합니다.</p>
      <ul><li><b>nMOS</b> 트랜지스터는 게이트가 1일 때 전류가 흐릅니다.</li><li><b>pMOS</b> 트랜지스터는 게이트가 0일 때 전류가 흐릅니다(기호에 있는 작은 동그라미).</li></ul>
      <p>가장 단순한 게이트인 인버터(NOT)는 둘을 하나씩 씁니다. pMOS는 출력을 전원에, nMOS는 접지에 연결하고, 입력이 둘 다 구동합니다. A가 0이면 pMOS가 켜져 Y를 1로 끌어올립니다. A가 1이면 nMOS가 켜져 Y를 0으로 끌어내립니다. 한 번에 정확히 하나만 켜지므로 출력은 항상 구동되고, 전원과 접지 사이로는 전류가 거의 흐르지 않습니다. CMOS가 쉴 때 전력을 거의 쓰지 않는 까닭입니다.</p>
      <p>같은 아이디어로 모든 게이트를 만듭니다. NAND는 출력 위쪽에 pMOS 둘을 병렬로, 아래쪽에 nMOS 둘을 직렬로 놓습니다. 트랜지스터 ${M.NAND_T}개입니다. AND는 NAND 뒤에 인버터를 붙인 것으로 트랜지스터 ${M.AND_T}개이며, 그래서 설계자는 NAND와 NOR로 생각합니다.</p>`,
    cam: { target: [ST.cmos, 0, 0], az: 0, el: 4, dist: 42 }, lit: 'fets', look: {}, scene: 'cmos',
    fig: "CMOS 인버터",
  },
  {
    kicker: '2.2', title: "논리 게이트", sub: "여섯 가지 함수와 그 진리표",
    body: `
      <p class="lede">게이트는 비트를 받아 비트 하나를 내놓습니다. <b>진리표</b>는 입력의 모든 조합에 대한 출력을 나열한 표입니다. 입력이 <i>n</i>개이면 2${sup('n')}행입니다.</p>
      ${tbl(['A', 'B', 'AND', 'OR', 'XOR', 'NAND', 'NOR'], M.rows(2).map(([a, b]) => [a, b, ...M.GATES.slice(0, 5).map(g => g[1](a, b))]))}
      <ul>${M.GATES.map(([n, , d]) => `<li><b>${n}</b>: ${d} 때 1.</li>`).join('')}</ul>
      <p>불 표기법에서 AND는 곱(<i>AB</i>), OR는 합(<i>A</i> + <i>B</i>), XOR는 <i>A</i> ⊕ <i>B</i>로 쓰고, NOT은 위에 선을 긋거나(${ov("<i>A</i>")}) 작은 따옴표를 붙여 씁니다.</p>
      <p>NAND 하나만으로도 다른 모든 게이트를 만들 수 있습니다. NOT A는 A NAND A이고, AND는 NAND 뒤에 NOT이며, OR는 뒤집은 입력의 NAND입니다(다음 쪽). NOR도 마찬가지입니다. 이런 성질을 가진 게이트를 <b>범용</b> 게이트라고 합니다.</p>`,
    cam: { target: [ST.gates, 1.4, 0], az: 0, el: 6, dist: 48 }, lit: 'six', look: {}, scene: 'gates',
    fig: "게이트 여섯 개, 행 네 개",
  },
  {
    kicker: '2.3', title: "불 대수", sub: "회로를 고쳐 쓰는 규칙",
    body: `
      <p class="lede">불 대수를 쓰면 같은 함수를 계산하는 더 작거나 더 빠른 회로로 회로를 고쳐 쓸 수 있습니다.</p>
      <p>대부분의 규칙은 보통의 대수처럼 보입니다. <i>A</i>·1 = <i>A</i>, <i>A</i> + 0 = <i>A</i>, <i>A</i>(<i>B</i> + <i>C</i>) = <i>AB</i> + <i>AC</i>입니다. 그렇지 않은 규칙도 있습니다. <i>A</i> + <i>A</i> = <i>A</i>, <i>A</i> + 1 = 1, <i>A</i> + ${ov("<i>A</i>")} = 1, <i>A</i>${ov("<i>A</i>")} = 0, <i>A</i> + <i>AB</i> = <i>A</i>입니다.</p>
      <p>가장 쓸모 있는 한 쌍은 <b>드모르간 법칙</b>입니다.</p>
      <p>${ov("<i>AB</i>")} = ${ov("<i>A</i>")} + ${ov("<i>B</i>")} &nbsp;&nbsp;그리고&nbsp;&nbsp; ${ov("<i>A</i> + <i>B</i>")} = ${ov("<i>A</i>")}·${ov("<i>B</i>")}</p>
      <p>말로 하면, NAND는 입력을 뒤집은 OR이고 NOR는 입력을 뒤집은 AND입니다. 그림은 진리표가 할 수 있는 유일한 방법, 곧 행마다 확인하는 방법으로 첫째 법칙을 검증합니다.</p>
      ${tbl(['A', 'B', 'NAND', "NOT A 또는 NOT B"], M.DM_ROWS.map(r => [r.a, r.b, r.nand, r.orInv]))}
      <p>설계자는 이를 “동그라미 밀기”로 씁니다. 게이트가 AND에서 OR로(또는 그 반대로) 바뀌고 그 게이트를 지나는 다른 모든 배선이 뒤집히면, 인버터는 게이트를 통과해 옮겨 갈 수 있습니다.</p>`,
    cam: { target: [ST.demorgan + 0.4, 0.6, 0], az: 0, el: 6, dist: 44 }, lit: 'orinv', look: {}, scene: 'demorgan',
    fig: "회로 둘, 함수 하나",
  },
  {
    kicker: '2.4', title: "진리표에서 회로로", sub: "곱의 합",
    body: `
      <p class="lede">어떤 진리표든 기계적으로 회로로 바꿀 수 있습니다. 출력이 1인 행마다 AND 하나를 두고, 이들을 합치는 OR 하나를 둡니다.</p>
      <p>그림의 함수는 <b>다수결</b>입니다. A, B, C 중 둘 이상이 1일 때 Y가 1입니다. ${M.MINTERMS.length}개 행에서 1입니다.</p>
      ${tbl(['A', 'B', 'C', 'Y'], M.MAJ_ROWS.map(r => [r.a, r.b, r.c, r.y]))}
      <p>그 행들은 각각 곱(<b>최소항</b>)입니다. ${ov("<i>A</i>")}<i>BC</i>, <i>A</i>${ov("<i>B</i>")}<i>C</i>, <i>AB</i>${ov("<i>C</i>")}, <i>ABC</i>입니다. 이들의 OR가 <b>곱의 합</b>이며, 맞기는 하지만 큽니다. 3입력 AND 네 개와 OR 하나입니다.</p>
      <p>간단히 해 봅시다. <i>ABC</i>는 나머지 각각과 묶을 수 있습니다. ${ov("<i>A</i>")}<i>BC</i> + <i>ABC</i> = <i>BC</i>(${ov("<i>A</i>")} + <i>A</i>) = <i>BC</i>이고, <i>AC</i>와 <i>AB</i>도 마찬가지입니다(<i>X</i> + <i>X</i> = <i>X</i> 규칙 덕분에 <i>ABC</i>를 세 번 쓸 수 있습니다). 결과가 그림의 회로입니다.</p>
      <p><b>Y = <i>AB</i> + <i>AC</i> + <i>BC</i></b></p>
      <p><b>카르노 맵</b>은 입력이 네 개쯤까지일 때 같은 묶기를 눈으로 합니다. 설계 도구는 알고리즘으로 수천 개 입력에서 이를 합니다. 전가산기의 올림수 출력이 바로 이 다수결 함수입니다.</p>`,
    cam: { target: [ST.sop - 0.4, 0.6, 0], az: 0, el: 6, dist: 57 }, lit: 'sopc', look: {}, scene: 'sop',
    fig: "세 입력의 다수결",
  },
  {
    kicker: '2.5', title: "멀티플렉서와 디코더", sub: "고르기와 선택하기",
    body: `
      <p class="lede">프로세서는 선택으로 가득합니다. 어느 레지스터를 읽을지, 어떤 값을 되쓸지, 다음 주소가 무엇인지입니다. 선택을 하는 부품이 <b>멀티플렉서</b>입니다.</p>
      <p>2-to-1 멀티플렉서(<b>mux</b>)에는 데이터 입력 D0과 D1, 선택 입력 S가 있습니다. S가 0이면 출력은 D0이고, S가 1이면 D1입니다.</p>
      <p>Y = ${ov("<i>S</i>")}·D0 + <i>S</i>·D1</p>
      <p>각 AND는 선택이 허락할 때만 자기 데이터 입력을 통과시키고, OR는 통과한 것을 취합니다. 입력이 2${sup('k')}개인 mux에는 선택 비트가 <i>k</i>개 필요합니다. 데이터가 넓어지면 회로를 되풀이할 뿐입니다. 32비트 2-to-1 mux는 하나의 S를 공유하는 그 회로 32개입니다.</p>
      <p><b>디코더</b>는 반대 일을 합니다. <i>n</i>개의 입력 비트가 2${sup('n')}개의 출력 중 정확히 하나를 켭니다. 2-to-4 디코더에 ${c('10')}을 주면 출력 ${M.DEC(1, 0).indexOf(1)}이 올라갑니다. 디코더는 레지스터 파일에서 레지스터를, 메모리에서 행을 고릅니다.</p>
      ${tbl(['A1', 'A0', 'Y0', 'Y1', 'Y2', 'Y3'], M.rows(2).map(([a1, a0]) => [a1, a0, ...M.DEC(a1, a0)]))}`,
    cam: { target: [ST.mux + 1.6, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'muxg', look: {}, scene: 'mux',
    fig: "2-to-1 멀티플렉서",
  },
  {
    kicker: '2.6', title: "가산기", sub: "반가산기와 전가산기",
    body: `
      <p class="lede">비트 둘을 더하면 2비트 답이 나옵니다. 1 + 1 = ${c('10')}입니다. 아래 비트는 A XOR B이고 위 비트는 A AND B입니다.</p>
      ${tbl(['A', 'B', "C (올림수)", "S (합)"], M.HA_ROWS.map(r => [r.a, r.b, r.c, r.s]))}
      <p>이것이 <b>반가산기</b>입니다. XOR 하나와 AND 하나입니다. 들어오는 올림수가 없어 맨 오른쪽 열만 더할 수 있으므로 “반”입니다.</p>
      <p>다른 열은 모두 더할 비트가 셋입니다. 이 장 첫 쪽의 <b>전가산기</b>는 반가산기 둘과 OR 하나입니다.</p>
      <p>S = <i>A</i> ⊕ <i>B</i> ⊕ C<sub>in</sub> &nbsp;&nbsp; C<sub>out</sub> = <i>AB</i> + C<sub>in</sub>(<i>A</i> ⊕ <i>B</i>)</p>
      <p>올림수를 말로 읽어 봅시다. 열은 스스로 올림수를 <b>생성</b>하거나(<i>AB</i>: 두 비트가 모두 1), 들어오는 올림수를 <b>전파</b>하면(비트 하나만 1이고 C<sub>in</sub>이 1) 올림수를 내보냅니다. 생성과 전파, 이 두 아이디어 위에 더 빠른 가산기가 만들어집니다.</p>`,
    cam: { target: [ST.half - 0.4, 0.6, 0], az: 0, el: 6, dist: 34 }, lit: 'ha', look: {}, scene: 'half',
    fig: "반가산기",
  },
  {
    kicker: '2.7', title: "순차 올림 가산기", sub: "비트마다 전가산기 하나, 그리고 기다림",
    body: `
      <p class="lede"><i>n</i>비트 수를 더하려면 전가산기 <i>n</i>개를 나란히 놓고 각 올림수 출력을 다음 올림수 입력에 연결합니다.</p>
      <p>그림은 전가산기 ${M.RW}개로 ${M.RA} + ${M.RB}(${c(M.RA.toString(2).padStart(4, '0'))} + ${c(M.RB.toString(2).padStart(4, '0'))})을 더합니다. 비트 0은 오른쪽에 있고 올림수 입력은 0입니다. 답 ${M.RSUM}에는 다섯째 비트가 필요합니다. 마지막 단계의 올림수 출력입니다.</p>
      <p>문제는 시간입니다. 비트 3은 올림수 입력이 정해질 때까지 자기 합을 알 수 없고, 그것은 비트 2를, 비트 2는 비트 1을 기다립니다. 올림수는 모든 단계를 거쳐 <b>퍼져 갑니다</b>. 한 단계가 올림수 입력에서 올림수 출력까지 ${M.T_FA} ps 걸린다면(가상의 값), ${M.W32}비트 순차 올림 가산기는 ${M.W32} × ${M.T_FA} = ${M.T32} ps, 곧 ${M.T32 / 1000} ns가 걸릴 수 있습니다. 클록 사이클마다 덧셈을 한 번 한다면 이것만으로 클록이 약 ${(1000 / M.T32).toFixed(2)} GHz로 제한됩니다.</p>
      <p>더 빠른 가산기는 올림수를 병렬로 계산합니다. <b>올림수 선행</b> 가산기는 비트 묶음 전체의 생성 신호와 전파 신호로부터, 그 묶음에서 올림수가 나가는지를 한꺼번에 알아냅니다. 프리픽스 가산기는 게이트를 더 쓰는 대신 지연 시간이 <i>n</i>이 아니라 log₂ <i>n</i>에 따라 늘어나도록 합니다. 뺄셈에는 새 가산기가 필요 없습니다. A − B = A + ${ov('B')} + 1, 곧 뒤집은 B에 올림수 입력을 1로 둔 것입니다(1장의 2의 보수).</p>`,
    cam: { target: [ST.ripple, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'carrychain', look: {}, scene: 'ripple',
    fig: "4비트 순차 올림 가산기",
  },
  {
    kicker: '2.8', title: "ALU", sub: "블록 하나, 여러 연산",
    body: `
      <p class="lede"><b>산술 논리 장치</b>는 명령어가 요구하는 것을 계산합니다. 덧셈, 뺄셈, AND, OR, 비교입니다. 가산기와 게이트 몇 개로 이루어지고, 멀티플렉서가 결과를 고릅니다.</p>
      <p>제어 비트 몇 개가 연산을 고릅니다. RISC-V의 흔한 교재 설계(Harris와 Harris)에서는 세 비트가 이를 합니다.</p>
      ${tbl(["ALU 제어", 'operation', `A = ${M.AA}, B = ${M.AB}`], M.OPS.map(([n, f, code]) => [c(code), n, `${b8(f(M.AA, M.AB))} = ${f(M.AA, M.AB)}`]))}
      <p>뺄셈은 가산기를 다시 씁니다. B를 뒤집고 올림수 입력을 1로 두면 ${M.AA} + ${b8((~M.AB) & 255)} + 1 = ${M.SUBX}(8비트)이 됩니다. <b>작으면 설정</b>(slt)은 A &lt; B이면 1을, 아니면 0을 내놓습니다. A − B의 부호로 계산합니다(오버플로 보정 포함).</p>
      <p>ALU는 <b>zero 플래그</b>도 알려 줍니다. 결과 비트가 모두 0이면 1입니다. “A와 B가 같으면” 같은 분기는 빼서 zero를 확인합니다. 5장에서 이를 프로그램 카운터에 연결합니다.</p>`,
    cam: { target: [ST.alu, 0.6, 0], az: 0, el: 6, dist: 44 }, lit: 'alu', look: {}, scene: 'alu',
    fig: "ALU, 연산 다섯 가지",
  },
  {
    kicker: '2.9', title: "전파 지연", sub: "임계 경로가 속도를 정한다",
    body: `
      <p class="lede">게이트는 즉시 답하지 않습니다. <b>전파 지연</b>은 입력이 바뀐 때부터 출력이 안정될 때까지의 시간으로, 요즘 칩에서는 수십 피코초입니다.</p>
      <p>회로의 지연 시간은 어떤 입력에서 어떤 출력까지든 가장 느린 경로의 지연 시간이며, 이를 <b>임계 경로</b>라고 합니다. 게이트 지연 시간을 가상으로 다음과 같이 두면</p>
      ${tbl(['gate', 'delay'], [['XOR', `${M.D.xor} ps`], ['AND', `${M.D.and} ps`], ['OR', `${M.D.or} ps`]])}
      <p>전가산기를 지나는 경로는 다음과 같습니다.</p>
      ${tbl(['path', 'delay'], M.PATHS.map(p => [p[0], `${M.pathDelay(p)} ps`]))}
      <p>임계 경로는 <b>${M.CRIT[0]}</b>이고 ${M.pathDelay(M.CRIT)} ps입니다. 합은 더 일찍 준비되지만, 입력이 바뀐 지 ${M.pathDelay(M.CRIT)} ps가 지나기 전에는 어떤 출력도 믿을 수 없습니다.</p>
      <p>클록 속도는 여기서 나옵니다. 3장에서는 논리 블록 앞뒤에 레지스터를 둡니다. 클록은 그 사이에서 가장 느린 경로가 안정되는 것보다 빠르게 째깍거릴 수 없습니다. 설계자는 더 빠른 구조(올림수 선행 가산기)나 직렬로 이어진 게이트 줄이기로 임계 경로를 줄이거나, 일을 여러 단계로 나눕니다. 이것이 파이프라이닝입니다(6장).</p>`,
    cam: { target: [ST.delay - 0.4, 0.6, 0], az: 0, el: 6, dist: 46 }, lit: 'fadelay', look: {}, scene: 'delay',
    fig: "임계 경로",
  },
];

const at = (s, k) => M.T(s, k);
const faRow = s => M.FA_ROWS[M.rowAt(at(s, 'fa0'), M.RUN.fa0, 3)];
export const PLATES = {
  fa: { text: "전가산기: S = A ⊕ B ⊕ Cin, Cout = AB + Cin(A ⊕ B).", facts: s => { const r = faRow(s); return [['inputs', `${r.a} ${r.b} ${r.c}`], ["Cout S", `${r.cout} ${r.s}`]]; } },
  rails: { text: "공급 전압은 논리 1이고 접지는 논리 0입니다.", facts: () => [['1', 'VDD'], ['0', 'ground']] },
  fets: { text: "pMOS는 게이트가 0일 때, nMOS는 1일 때 전류가 흐릅니다. 정확히 하나만 켜집니다.", facts: s => { const a = M.cmosAt(at(s, 'cmos')).a; return [['pMOS', a ? 'off' : 'on'], ['nMOS', a ? 'on' : 'off']]; } },
  outnode: { text: "출력은 전원이나 접지 중 하나에 연결되며, 둘 다에 연결되는 일은 없습니다.", facts: s => [['Y', 1 - M.cmosAt(at(s, 'cmos')).a]] },
  input: { text: "입력이 두 게이트를 동시에 구동합니다.", facts: s => [['A', M.cmosAt(at(s, 'cmos')).a]] },
  six: { text: "같은 입력을 받는 기본 게이트 여섯 개.", facts: s => { const [a, b] = M.rows(2)[M.rowAt(at(s, 'gates'), M.RUN.gates, 2)]; return M.GATES.map(([n, f]) => [n, n === 'NOT' ? f(a) : f(a, b)]); } },
  nand1: { text: "NAND: 두 입력이 모두 1일 때만 0.", facts: () => M.DM_ROWS.map(r => [`${r.a} ${r.b}`, r.nand]) },
  orinv: { text: "입력을 각각 뒤집은 다음 OR: NAND와 같은 표(드모르간).", facts: () => M.DM_ROWS.map(r => [`${r.a} ${r.b}`, r.orInv]) },
  ttable: { text: "다수결: 입력 둘 이상이 1이면 1.", facts: () => [["Y = 1인 행", M.MINTERMS.length], ['of', 8]] },
  sopc: { text: "Y = AB + AC + BC: AND 셋, 그다음 OR.", facts: s => { const r = M.MAJ_ROWS[M.rowAt(at(s, 'sop'), M.RUN.sop, 3)]; return [["A B C", `${r.a} ${r.b} ${r.c}`], ['Y', r.y]]; } },
  muxg: { text: "Y = S̄·D0 + S·D1.", facts: s => { const r = M.MUX_ROWS[M.rowAt(at(s, 'mux'), M.RUN.mux, 3)]; return [['S', r.s], ["D0, D1", `${r.d0}, ${r.d1}`], ['Y', r.y]]; } },
  muxsym: { text: "멀티플렉서의 기호: 넓은 쪽이 입력, 비스듬한 쪽이 선택.", facts: () => [['inputs', "데이터 2ᵏ개, 선택 k개"]] },
  ha: { text: "반가산기: S = A ⊕ B, C = AB.", facts: s => { const r = M.HA_ROWS[M.rowAt(at(s, 'half'), M.RUN.half, 2)]; return [["A + B", `${r.a} + ${r.b}`], ["C S", `${r.c} ${r.s}`]]; } },
  chain: { text: `전가산기 ${M.RW}개, 비트 0은 오른쪽.`, facts: () => [['A', M.RA.toString(2).padStart(4, '0')], ['B', M.RB.toString(2).padStart(4, '0')]] },
  carrychain: { text: `올림수는 모든 단계를 거칩니다. 단계마다 ${M.T_FA} ps(가상의 값).`, facts: s => [["안정된 단계", Math.min(M.rippleAt(at(s, 'ripple')).k, M.RW)], ["32비트 최악의 경우", `${M.T32} ps`]] },
  sums: { text: "각 합 비트는 올림수 입력이 도착한 뒤에야 확정됩니다.", facts: () => [['sum', `${M.RIP.c[M.RW]}${[...M.RIP.s].reverse().join('')} = ${M.RSUM}`]] },
  alu: { text: "ALU: 가산기, 논리 게이트, 결과를 고르는 멀티플렉서.", facts: s => { const o = M.OPS[M.aluAt(at(s, 'alu')).k]; return [['operation', o[0]], ['result', o[1](M.AA, M.AB)]]; } },
  operands: { text: "8비트 피연산자 두 개.", facts: () => [['A', b8(M.AA)], ['B', b8(M.AB)]] },
  aluout: { text: "결과와 zero 플래그(결과가 0이면 1).", facts: s => { const r = M.OPS[M.aluAt(at(s, 'alu')).k][1](M.AA, M.AB); return [['result', r], ['zero', +(r === 0)]]; } },
  aluctl: { text: "명령어의 제어 비트가 연산을 고릅니다.", facts: () => M.OPS.map(([n, , code]) => [code, n]) },
  fadelay: { text: "입력에서 출력까지의 모든 경로. 가장 느린 것이 임계 경로입니다.", facts: s => { const p = M.PATHS[M.delayAt(at(s, 'delay')).k]; return [['path', p[0]], ['delay', `${M.pathDelay(p)} ps`], ['critical', `${M.pathDelay(M.CRIT)} ps`]]; } },
};
