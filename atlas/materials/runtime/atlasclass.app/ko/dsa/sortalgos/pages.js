// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, note = () => '') => `<pre class="code">${lines.map((l, i) => esc(l) + (note(i) ? `   <span class="c"># ${esc(note(i))}</span>` : '')).join('\n')}</pre>`;
const C = s => `<code>${esc(String(s))}</code>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const list = a => `[${a.join(', ')}]`;
const R = Object.fromEntries(M.RACE.map(r => [r.k, r]));

export const PAGES = [
  {
    kicker: "5장", title: "정렬", sub: "n개 항목을 순서대로 놓기",
    body: `
      <p class="lede"><b>정렬</b>은 나열을 순서대로 놓는 일입니다. 컴퓨팅에서 가장 많이 연구된 문제인데, 데이터가 정렬되면 이진 탐색, 중복 찾기, 중앙값, 두 리스트 병합 등 많은 것이 쉬워지기 때문입니다.</p>
      <p>그림은 <b>퀵 정렬</b>의 핵심인 <b>분할</b> 한 번입니다. 마지막 원소 ${M.PART.at(-1)}이(가) <b>피벗</b>입니다. 인덱스 둘로 한 번 훑으면서 피벗보다 작은 원소를 모두 왼쪽 부분(파랑)으로 옮기고, 그다음 피벗을 두 부분 사이에 떨어뜨립니다.</p>
      ${pre(M.PARTITION)}
      <p>${list(M.PART)}이(가) 비교 ${M.PART_RUN.cmp}회 뒤에 ${list(M.PART_RUN.a)}이(가) 됩니다. 피벗은 이제 인덱스 ${M.PART_RUN.at}, 즉 최종 자리에 있으며, 어느 쪽도 다시는 상대편을 볼 필요가 없습니다.</p>
      <p>이 장은 비교로 정렬합니다. 삽입 정렬(5.1), 병합 정렬(5.2), 퀵 정렬(5.3–5.4), 힙 정렬(5.5)을 다루고, 어떤 비교 정렬도 n log n보다 빠를 수 없음을 증명하고(5.6), 비교하지 않음으로써 그것을 넘어서며(5.7), 모두를 비교합니다(5.8).</p>
    `,
    cam: cam([ST.cover, -1.7, 0], 28), lit: 'cvArr', look: { p: 0 }, scene: 'cover',
    fig: "피벗을 기준으로 한 번 분할",
  },
  {
    kicker: '5.1', title: "삽입 정렬", sub: "단순하고, 안정적이고, 이차",
    body: `
      <p class="lede"><b>삽입 정렬</b>은 왼쪽에 정렬된 부분을 키워 갑니다. 매 단계에서 다음 원소인 <b>key</b>를 꺼내고, key가 들어갈 자리가 생길 때까지 더 큰 정렬된 원소를 한 칸씩 오른쪽으로 밉니다.</p>
      ${pre(M.INSERTION)}
      <p>${list(M.INS)}을(를) 정렬하는 데 비교 ${M.INS_RUN.cmp}회와 이동 ${M.INS_RUN.shifts}회가 듭니다. 이동 한 번은 순서가 어긋난 쌍인 <b>역순 쌍</b> 하나를 바로잡으며, 이 리스트에는 역순 쌍이 정확히 ${M.INS_INV}개 있습니다.</p>
      <p>역순으로 놓인 리스트에는 역순 쌍이 n(n − 1)/2개 있으므로 최악의 경우는 <b>Θ(n²)</b>이고, 무작위 리스트에는 평균 약 n²/4개 있으므로 여전히 Θ(n²)입니다. 이미 정렬된 리스트에는 하나도 없어서 Θ(n)입니다. 삽입 정렬은 작거나 거의 정렬된 입력에서 빠르며, 그래서 라이브러리 정렬이 짧은 구간에 이를 씁니다.</p>
      <p><b>제자리</b>(추가 메모리 O(1))에서 정렬하며 <b>안정적</b>입니다. key는 엄격히 더 큰 것만 지나가므로 같은 키는 원래 순서를 유지합니다. 레코드를 한 필드 다음에 다른 필드로, 예를 들어 이름순으로 정렬한 뒤 성적순으로 정렬할 때 안정성이 중요합니다.</p>
    `,
    cam: cam([ST.insertion + 0.6, -0.6, 0], 22), lit: 'isArr', look: { p: 1 }, scene: 'insertion',
    fig: "삽입 정렬, 키 하나씩",
  },
  {
    kicker: '5.2', title: "병합 정렬", sub: "나누고, 정렬하고, 병합하기",
    body: `
      <p class="lede"><b>병합 정렬</b>은 리스트를 절반으로 나누고, 각 절반을 재귀적으로 정렬한 뒤, 정렬된 두 절반을 <b>병합</b>합니다. 원소가 하나인 리스트는 이미 정렬되어 있습니다.</p>
      ${pre(M.MERGE)}
      <p>병합에는 두 앞쪽 원소만 필요합니다. 더 작은 것을 꺼내고, 그쪽을 한 칸 전진하고, 반복합니다. ${list(M.ML)}과(와) ${list(M.MR)}을(를) 병합하면 비교 ${M.MERGED.cmp}회로 ${list(M.MERGED.out)}이(가) 되며, 비교마다 원소 하나가 출력되므로 n − 1회를 넘지 않습니다. ≤를 쓰면(같을 때 왼쪽에서 꺼냄) 병합 정렬이 <b>안정적</b>이 됩니다.</p>
      <p>재귀 트리(1.5)는 log₂ n개의 레벨이 각각 n만큼 일하므로 <b>모든 경우에 Θ(n log n)</b>이며, 최선, 최악, 평균이 같습니다. 대가는 메모리입니다. 새 리스트로 병합하는 데 <b>Θ(n)</b>의 추가 공간이 듭니다.</p>
      <p>병합 정렬은 연결 리스트와 메모리에 다 들어가지 않는 데이터(<b>외부 정렬</b>)에도 자연스러운 정렬입니다. 각 구간을 앞에서 뒤로 읽기만 하기 때문입니다. 파이썬의 sort(팀소트)와 자바의 객체 sort는 이미 순서대로인 구간을 활용하는 병합 정렬입니다.</p>
    `,
    cam: cam([ST.merge - 0.6, -1.6, 0], 28), lit: 'mgOut', look: { p: 2 }, scene: 'merge',
    fig: "정렬된 두 절반 병합하기",
  },
  {
    kicker: '5.3', title: "퀵 정렬", sub: "분할한 뒤 재귀",
    body: `
      <p class="lede"><b>퀵 정렬</b>은 피벗을 기준으로 분할하여 피벗을 최종 자리에 놓고, 그다음 양쪽을 재귀적으로 정렬합니다. 병합은 필요 없습니다. 양쪽이 정렬되면 전체도 정렬됩니다.</p>
      ${pre(M.QUICK)}
      <p>그림은 ${list(M.QS)}을(를) 정렬합니다. 분할마다(한 번에 하나씩, 범위가 표시됨) 피벗 하나가 파랑으로 확정되고, 원소가 하나인 범위는 이미 끝난 것입니다. 전체 정렬에 비교 ${M.QS_RUN.cmp}회가 듭니다.</p>
      <p>피벗이 대략 절반씩 나누면 재귀는 깊이 log₂ n레벨이고 레벨마다 비교가 약 n회이므로 <b>Θ(n log n)</b>입니다. 무작위 입력에서는 이것이 기대되는 경우이며, 비교는 약 2n ln n ≈ 1.39 n log₂ n회입니다.</p>
      <p>퀵 정렬은 제자리에서 정렬하며(재귀 스택만 쓰고, 분할이 균형일 때 O(log n)), 안쪽 반복이 빡빡한 스캔이어서 실제로는 대개 가장 빠른 비교 정렬입니다. <b>안정적이지 않습니다</b>. 교환이 원소를 같은 것 너머로 옮기기 때문입니다. 자바의 기본 자료형 sort는 퀵 정렬(피벗 둘)입니다.</p>
    `,
    cam: cam([ST.quick + 0.1, -0.6, 0], 26), lit: 'qsArr', look: { p: 3 }, scene: 'quick',
    fig: "퀵 정렬, 분할마다",
  },
  {
    kicker: '5.4', title: "퀵 정렬의 최악의 경우", sub: "나쁜 피벗, 그리고 무작위 피벗",
    body: `
      <p class="lede">퀵 정렬은 피벗만큼만 좋습니다. 피벗이 항상 가장 크거나 가장 작은 원소라면, 한쪽이 원소 n − 1개를 받고 다른 쪽은 하나도 받지 못합니다.</p>
      <p>마지막 원소를 피벗으로 잡으면 <b>이미 정렬된 입력</b>에서 정확히 그렇게 됩니다. ${list(M.SORTED)}에서는 분할마다 피벗 하나만 제거되어, ${M.WORST_N - 1} + ${M.WORST_N - 2} + … + 1 = ${M.WORST.cmp}회 비교, 곧 n(n − 1)/2회입니다. 섞인 ${list(M.QS)}에서는 ${M.TYPICAL.cmp}회입니다. 재귀는 깊이 n − 1레벨까지 들어갑니다.</p>
      <p>n = ${M.BIG_N.toLocaleString('en-US')}일 때 정렬된 입력은 비교 ${M.BIG_SORTED.cmp.toLocaleString('en-US')}회이고 재귀 깊이는 ${M.BIG_SORTED.depth}(파이썬의 기본 재귀 한도 1,000에 닿을 만큼)이며, 섞인 입력은 ${M.BIG_SHUF.cmp.toLocaleString('en-US')}회입니다.</p>
      <p>해결책은 고정된 입력이 나쁘지 않도록 피벗을 고르는 것입니다. <b>무작위 피벗</b>(<b>모든</b> 입력에서 기대 Θ(n log n)이며, 최악의 경우에는 나쁜 데이터가 아니라 나쁜 운이 필요합니다) 또는 <b>세 값의 중앙값</b>(처음, 가운데, 마지막)입니다. 더 작은 쪽을 먼저 재귀하면 스택이 O(log n)으로 유지됩니다. <b>인트로소트</b>(C++의 std::sort의 일반적인 구현)는 재귀가 너무 깊어지면 힙 정렬로 바꾸어 O(n log n)을 보장합니다.</p>
    `,
    cam: cam([ST.worst - 1.0, 0, 0], 28), lit: 'wsArr', look: { p: 4 }, scene: 'worst',
    fig: "정렬된 입력에서의 퀵 정렬",
  },
  {
    kicker: '5.5', title: "힙 정렬", sub: "위에서부터 비워 가는 힙",
    body: `
      <p class="lede"><b>힙 정렬</b>은 배열을 제자리에서 <b>최대 힙</b>(4.6)으로 만든 뒤, 루트의 최댓값을 배열의 끝으로 교환하고, 힙을 하나 줄이고, 새 루트를 아래로 내리기를 반복합니다.</p>
      ${pre(M.HEAPSORT)}
      <p>그림은 ${list(M.HS)}을(를) 정렬합니다. 힙 만들기는 O(n)입니다(4.7). n − 1번의 추출은 각각 최대 log₂ n레벨 내려가므로 힙 정렬은 <b>최악의 경우에도 Θ(n log n)</b>이고, 추가 메모리 O(1)로 <b>제자리</b>에서 정렬하며, 재귀가 필요 없습니다. 여기서는 비교 ${M.HS_RUN.cmp}회를 합니다.</p>
      <p>추가 메모리 없이 병합 정렬의 보장을 가지며, 그 보장이 중요한 곳(인트로소트의 대비책, 임베디드 시스템)에 쓰입니다. 실제로는 퀵 정렬보다 느립니다. 아래로 내리기가 배열의 멀리 떨어진 부분 사이를 오가고, 캐시가 이를 잘 처리하지 못하기 때문입니다. 안정적이지 않습니다.</p>
    `,
    cam: cam([ST.heapsort, -0.8, 0], 27), lit: 'hsArr', look: { p: 5 }, scene: 'heapsort',
    fig: "힙 정렬: 만들고, 꺼내기",
  },
  {
    kicker: '5.6', title: "하한", sub: "비교 정렬에 n log n이 필요한 이유",
    body: `
      <p class="lede">원소를 비교만 하는 정렬 중에 n log n보다 빠른 것이 있을까요? 없습니다. 크기 n인 입력에 대한 모든 비교 정렬은 <b>결정 트리</b>로 그릴 수 있습니다. 내부 노드는 비교, 가지는 답, 리프는 순서입니다.</p>
      <p>그림은 원소 세 개 a, b, c의 결정 트리입니다. a = ${M.DT_IN.a}, b = ${M.DT_IN.b}, c = ${M.DT_IN.c}일 때, 답들은 비교 ${M.DT.out.length}회 뒤에 리프 c &lt; a &lt; b로 이어집니다. 입력에 정렬을 실행하는 것은 루트에서 리프까지의 경로 하나를 따라가는 것이므로, 최악의 경우 비교 횟수는 트리의 높이입니다.</p>
      <p>올바른 정렬은 n!가지 순서를 모두 출력할 수 있어야 하므로 그 트리의 리프는 적어도 n!개입니다. 높이가 h인 이진 트리의 리프는 최대 2<sup>h</sup>개이므로,</p>
      <p class="eq">2<sup>h</sup> ≥ n!   so   h ≥ log₂(n!) = Ω(n log n)</p>
      <p>n!의 인수 중 큰 쪽 절반은 각각 적어도 n/2이므로 n! ≥ (n/2)<sup>n/2</sup>입니다.</p>
      <table class="data"><tr><th>n</th><th>⌈log₂ n!⌉: 필요한 비교 횟수</th><th>n log₂ n</th></tr>${M.LB_N.map(n => `<tr><td>${n.toLocaleString('en-US')}</td><td>${Math.ceil(M.log2fact(n)).toLocaleString('en-US')}</td><td>${Math.round(n * Math.log2(n)).toLocaleString('en-US')}</td></tr>`).join('')}</table>
      <p>따라서 병합 정렬과 힙 정렬은 비교 정렬 중에서 <b>점근적으로 최적</b>입니다. 이 한계는 키의 내부를 들여다보는 정렬에 대해서는 아무것도 말하지 않습니다.</p>
    `,
    cam: cam([ST.bound + 0.4, -0.2, 0], 22), lit: 'dtTree', look: { p: 6 }, scene: 'bound',
    fig: "원소 세 개의 결정 트리",
  },
  {
    kicker: '5.7', title: "비교하지 않고 정렬하기", sub: "계수 정렬과 기수 정렬",
    body: `
      <p class="lede">키가 작은 정수이면, 정렬은 키를 비교하는 대신 인덱스로 써서 n log n을 넘어설 수 있습니다.</p>
      ${pre(M.COUNTING)}
      <p><b>계수 정렬</b>은 값 0 … k − 1이 각각 몇 번 나오는지 센 뒤 순서대로 써 냅니다. <b>Θ(n + k)</b>입니다. k가 O(n)이면 선형이고, k가 아주 크면 쓸모가 없습니다(32비트 정수라면 2³²개의 카운터가 필요합니다). 누적 합으로 레코드 전체를 배치하는 버전은 안정적입니다.</p>
      ${pre(M.RADIX_CODE)}
      <p><b>기수 정렬</b>은 한 번에 한 자릿수씩, <b>가장 낮은 자리부터</b> 각 자릿수마다 안정 정렬로 정렬합니다. 그림은 ${list(M.RADIX)}을(를) 정렬합니다. 일의 자리로는 ${list(M.RADIX_RUN[0].a)}, 십의 자리로는 ${list(M.RADIX_RUN[1].a)}, 백의 자리로는 ${list(M.RADIX_RUN[2].a)}이(가) 됩니다. 각 패스는 같은 자릿수 사이에서 이전 패스의 순서를 유지하므로, 패스들이 합쳐져 완전한 정렬이 됩니다.</p>
      <p>b진법 d자리 수에서 기수 정렬은 <b>Θ(d(n + b))</b>이며, 길이가 고정된 키에서는 n에 대해 선형입니다. 정수, 고정 길이 문자열, 날짜를 정렬하지만 임의의 비교로는 정렬할 수 없습니다.</p>
    `,
    cam: cam([ST.radix, -0.3, 0], 27), lit: 'rxBk', look: { p: 7 }, scene: 'radix',
    fig: "기수 정렬, 자릿수별로",
  },
  {
    kicker: '5.8', title: "정렬 고르기", sub: "같은 입력에서의 모든 알고리즘",
    body: `
      <p class="lede">그림은 섞인 같은 값 ${M.RACE_N}개를 이 장의 알고리즘마다 정렬하며 비교 횟수를 셉니다. 삽입 정렬 ${R.ins.cmp}, 병합 정렬 ${R.mrg.cmp}, 퀵 정렬 ${R.qck.cmp}, 힙 정렬 ${R.hp.cmp}입니다. 같은 값이 이미 정렬되어 있을 때의 퀵 정렬은 ${R.qsw.cmp}입니다. 참고로 n log₂ n = ${M.RACE_NLOGN}이고 하한 ⌈log₂ ${M.RACE_N}!⌉ = ${M.RACE_LB}입니다.</p>
      <table class="data"><tr><th>정렬</th><th>최선</th><th>평균</th><th>최악</th><th>추가 메모리</th><th>안정</th></tr>
        <tr><td>삽입</td><td>Θ(n)</td><td>Θ(n²)</td><td>Θ(n²)</td><td>O(1)</td><td>예</td></tr>
        <tr><td>병합</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>Θ(n)</td><td>예</td></tr>
        <tr><td>퀵</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>Θ(n²)</td><td>O(log n) 스택</td><td>아니요</td></tr>
        <tr><td>힙</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>Θ(n log n)</td><td>O(1)</td><td>아니요</td></tr>
        <tr><td>계수 / 기수</td><td colspan="3">Θ(n + k) / Θ(d(n + b))</td><td>Θ(n + k)</td><td>예</td></tr></table>
      <p>비교가 비용의 전부는 아니지만(퀵 정렬의 이동은 싸고 캐시에 유리합니다), 큰 모양은 맞습니다. n이 커지면 이차 정렬은 크게 집니다. 실제로는 언어의 내장 정렬을 쓰되, 그것이 어떤 보장을 주는지 알아 두세요(파이썬의 sorted는 안정적이고 O(n log n)입니다). 선형 시간 정렬은 키가 작은 정수일 때만 찾습니다.</p>
    `,
    cam: cam([ST.race - 1.6, -0.8, 0], 29), lit: 'rcBars', look: { p: 8 }, scene: 'race',
    fig: "비교 횟수, 모든 정렬, 같은 입력",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cvArr: { text: "로무토 분할: i(파랑)는 작은 부분의 끝을 표시하고, j(빨강)는 훑어 갑니다. 작은 원소는 i로 교환됩니다.", facts: nowFacts('cover') },
  isArr: { text: "삽입 정렬: key(빨강)가 빠져나오고, 더 큰 정렬된 원소가 오른쪽으로 밀리며, key는 빈자리에 떨어집니다.", facts: () => [['comparisons', M.INS_RUN.cmp], ['shifts', M.INS_RUN.shifts], ['inversions', M.INS_INV]] },
  mgIn: { text: "정렬된 두 절반. i와 j는 각각의 앞쪽 원소를 가리키며, 그 둘만 비교됩니다.", facts: nowFacts('merge') },
  mgOut: { text: "왼쪽에서 오른쪽으로 만들어지는 병합 결과.", facts: () => [['result', list(M.MERGED.out)], ['comparisons', M.MERGED.cmp]] },
  qsArr: { text: "퀵 정렬: 분할마다 피벗(파랑)이 확정되고 범위가 둘로 나뉩니다.", facts: nowFacts('quick') },
  wsArr: { text: "마지막 원소를 피벗으로 한 정렬된 입력: 분할마다 원소가 하나씩 떨어져 나갑니다.", facts: () => [["비교 횟수, 정렬된 입력", M.WORST.cmp], ["비교 횟수, 섞인 입력", M.TYPICAL.cmp], ["n(n − 1)/2", M.worstCmp(M.WORST_N)]] },
  hsTree: { text: "트리로 그린 배열의 힙 부분. 루트는 항상 남은 원소 중 가장 큰 것입니다.", facts: nowFacts('heapsort') },
  hsArr: { text: "배열 자체. 정렬된 부분(파랑)이 오른쪽 끝에서 커집니다.", facts: () => [['input', list(M.HS)], ['comparisons', M.HS_RUN.cmp]] },
  dtTree: { text: "타원은 비교, 리프는 순서입니다. 정렬 한 번의 실행은 경로 하나이며, 3! = 6개의 리프가 높이 ≥ 3을 강제합니다.", facts: () => [['leaves', 6], ['height', 3], ["⌈log₂ 3!⌉", Math.ceil(M.log2fact(3))]] },
  rxArr: { text: "패스마다 버킷에서 순서대로 모은 리스트.", facts: nowFacts('radix') },
  rxBk: { text: "자릿수 값마다 하나씩, 버킷 열 개. 원소가 순서대로 들어가므로 패스마다 안정적입니다.", facts: () => M.RADIX_RUN.map((p, d) => [['ones', 'tens', 'hundreds'][d], p.a.join(' ')]) },
  rcBars: { text: `알고리즘마다 섞인 같은 값 ${M.RACE_N}개를 정렬하며 한 비교 횟수.`, facts: () => M.RACE.map(r => [r.name, r.cmp]) },
};
