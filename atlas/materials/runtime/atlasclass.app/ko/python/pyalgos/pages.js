// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { code, pre, outPre, tbl, outLines, memPlates } from '../run.js';

const cam = (scene, dx = 0, dy = 0.5, dist = 30, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const [linHit, linMiss] = outLines(T.linear)[0].split(' ');
const fmt = n => n.toLocaleString('en-US');
const G = M.GROW, big = G.at(-1);
const [pc, pf] = outLines(T.pairs)[0].split(' ');
const sel = M.SORTS.selection, ins = M.SORTS.insertion, mer = M.SORTS.merge;
const list = xs => `[${xs.join(', ')}]`;
const bs = outLines(T.bisect)[0].split(' ');

export const PAGES = [
  {
    kicker: "7장", title: "탐색, 정렬, 효율성", sub: "프로그램이 하는 일의 양",
    body: `
      <p class="lede"><b>알고리즘</b>은 문제를 푸는 단계별 방법입니다. 같은 문제를 푸는 알고리즘은 많고, 어떤 것은 다른 것보다 일을 훨씬 적게 합니다. 가장 단순한 탐색은 항목을 차례로 하나씩 확인하는 <b>선형 탐색</b>입니다.</p>
      ${pre(T.linear.code)}
      ${outPre(T.linear)}
      <p>첫 번째 호출은 항목 세 개를 확인한 뒤 인덱스 ${linHit}에서 9를 찾습니다. 두 번째 호출은 모든 항목을 확인하고도 5를 찾지 못해 ${linMiss}을(를) 반환합니다. 항목이 <i>n</i>개인 리스트에서 선형 탐색은 최대 <i>n</i>번 확인합니다. 리스트가 두 배가 되면 최악의 경우도 두 배가 됩니다.</p>
      ${pre(T.unsorted.code)}
      ${outPre(T.unsorted)}
      <p><code>in</code>과 <code>index</code>는 선형 탐색을 대신 해 줍니다. 이 장에서는 일의 양이 <i>n</i>에 따라 어떻게 늘어나는지, 그리고 어떻게 일을 줄이는지를 다룹니다.</p>`,
    cam: cam('linear', -0.4), lit: 'linearF', look: {}, scene: 'linear',
    fig: "항목을 차례로 확인하기",
  },
  {
    kicker: '7.1', title: "이진 탐색", sub: "정렬된 리스트 반으로 줄이기",
    body: `
      <p class="lede">리스트가 <b>정렬</b>되어 있으면, 탐색에서 가운데 항목을 보고 리스트의 절반을 한 번에 제외할 수 있습니다. 이를 되풀이하는 것이 <b>이진 탐색</b>입니다.</p>
      ${pre(T.binary.code)}
      ${outPre(T.binary)}
      <p><code>lo</code>와 <code>hi</code>는 아직 남은 범위를 나타냅니다. 가운데 항목 ${code(`nums[${M.PROBES[0].mid}]`)}은(는) ${M.PROBES[0].v}이고 ${M.TARGET}보다 작으므로, ${M.TARGET}은(는) 그 오른쪽에만 있을 수 있습니다. 그래서 <code>lo</code>가 그 항목을 넘어 이동합니다. 다음 탐색 ${M.PROBES[1].v}도 여전히 너무 작습니다. 세 번째에서 인덱스 ${M.FOUND}에 있는 ${M.TARGET}을(를) 찾습니다. 항목 ${M.NUMS.length}개에서 ${M.PROBES.length}번 탐색했습니다.</p>
      <p>탐색할 때마다 범위가 반으로 줄어들므로, 항목 <i>n</i>개에는 최대 약 log₂ <i>n</i>번의 탐색이면 충분합니다. 항목 ${fmt(G[1].n)}개이면 ${G[1].bin}번, 백만 개이면 ${big.bin}번입니다. 같은 경우에 선형 탐색은 백만 번 확인해야 할 수도 있습니다. 대신 리스트를 정렬된 상태로 유지해야 합니다.</p>
      ${pre(T.bisect.code)}
      ${outPre(T.bisect)}
      <p>파이썬의 <code>bisect</code> 모듈이 이를 대신 해 줍니다. <code>bisect_left</code>는 값이 있는 위치, 또는 들어갈 위치를 알려 줍니다(13이면 ${bs[1]}).</p>`,
    cam: cam('binary', -0.3, 0.4, 31), lit: 'sorted', look: {}, scene: 'binary',
    fig: "탐색할 때마다 절반이 제외된다",
  },
  {
    kicker: '7.2', title: "선택 정렬", sub: "가장 작은 것을 찾아 다음 자리에 놓기",
    body: `
      <p class="lede"><b>선택 정렬</b>은 가장 작은 항목을 찾아 맨 앞으로 바꿔 놓고, 나머지 중 가장 작은 항목을 둘째 자리에 놓는 식으로 이어 가는 정렬입니다.</p>
      ${pre(T.selection.code)}
      ${outPre(T.selection)}
      <p>그림은 각 값을 막대로 그립니다. 패스 1이 끝나면 가장 작은 값 ${sel[1].xs[0]}이(가) 맨 앞에 있고, 패스가 끝날 때마다 막대(파란색)가 하나씩 최종 자리에 놓이며, 방금 움직인 막대는 빨간색입니다. ${sel[2].xs[1]}이(가) 이미 둘째였으므로 패스 2에서는 움직이는 것이 없습니다.</p>
      <p>패스 1은 ${sel[0].xs.length - 1}쌍을 비교하고, 패스 2는 하나 적게 비교하는 식으로 이어져, 순서와 상관없이 모두 <i>n</i>(<i>n</i> − 1)/2번 비교합니다. 항목 ${sel[0].xs.length}개이면 ${sel[0].xs.length * (sel[0].xs.length - 1) / 2}번, 항목 1,000개이면 ${fmt(G[2].pairs)}번입니다. 일의 양은 <i>n</i>²에 비례해 늘어납니다.</p>`,
    cam: cam('selection', -0.3, 0.4, 31), lit: 'selectionBars', look: {}, scene: 'selection',
    fig: "패스마다 나머지 중 가장 작은 것",
  },
  {
    kicker: '7.3', title: "삽입 정렬", sub: "항목을 하나씩 제자리로 밀어 넣기",
    body: `
      <p class="lede"><b>삽입 정렬</b>은 리스트의 앞부분을 정렬된 상태로 유지합니다. 패스마다 다음 항목을 꺼내 더 큰 항목들을 지나 왼쪽으로 밀어, 그 사이의 제자리에 넣습니다.</p>
      ${pre(T.insertion.code)}
      ${outPre(T.insertion)}
      <p>패스 <i>k</i>가 끝나면 앞의 <i>k</i> + 1개 항목(파란색)은 서로 순서대로 놓여 있지만, 뒤의 항목이 그 사이로 들어올 수도 있습니다. 패스 3에서는 1이 맨 앞까지 밀려 갑니다. 8이 이미 앞의 모든 항목보다 크므로 패스 2에서는 움직이는 것이 없습니다.</p>
      <p>거의 정렬된 리스트에서는 각 항목이 조금만 밀리므로 삽입 정렬이 빠르고 <i>n</i>단계에 가깝습니다. 거꾸로 된 리스트에서는 모든 항목이 끝까지 밀려 선택 정렬처럼 약 <i>n</i>²/2단계가 걸립니다.</p>`,
    cam: cam('insertion', -0.3, 0.4, 31), lit: 'insertionBars', look: {}, scene: 'insertion',
    fig: "제자리로 밀려 들어간 항목들",
  },
  {
    kicker: '7.4', title: "병합 정렬", sub: "나누고, 정렬하고, 병합하기",
    body: `
      <p class="lede"><b>병합 정렬</b>은 재귀(3.6쪽)를 씁니다. 리스트를 반으로 나누고 각 반을 정렬한 다음, 정렬된 두 반의 앞 항목 중 더 작은 것을 계속 꺼내며 <b>병합</b>합니다.</p>
      ${pre(T.merge.code)}
      ${outPre(T.merge)}
      <p>항목이 2개 미만인 부분은 이미 정렬되어 있습니다. 이것이 기저 조건입니다. 그림은 호출이 반환되는 순서대로 병합을 보여 줍니다. 먼저 쌍(<code>xs[0:2]</code>, <code>xs[2:4]</code>), 그다음 왼쪽 절반 <code>xs[0:4]</code>, 그다음 오른쪽 절반, 마지막으로 전체 리스트입니다. 방금 병합된 부분은 파란색입니다.</p>
      <p>항목 ${mer[0].xs.length}개를 계속 반으로 나누면 log₂ ${mer[0].xs.length} = 3단계 만에 항목 하나씩이 됩니다. 각 단계의 병합은 모두 합쳐 <i>n</i>개의 항목을 모두 한 번씩 다룹니다. 따라서 병합 정렬은 약 <i>n</i> log₂ <i>n</i>단계가 걸립니다. 항목이 백만 개이면 약 20 million(2천만) 단계이고, 선택 정렬은 약 5천억 단계입니다.</p>`,
    cam: cam('merge', -0.3, 0.3, 31), lit: 'mergeBars', look: {}, scene: 'merge',
    fig: "병합된 정렬 상태의 반쪽들",
  },
  {
    kicker: '7.5', title: "Big-O", sub: "일의 양이 n에 따라 늘어나는 방식",
    body: `
      <p class="lede"><b>Big-O 표기법</b>은 상수 배를 무시하고, 입력이 커질 때 알고리즘의 단계 수가 어떻게 늘어나는지를 나타냅니다. 선형 탐색은 O(<i>n</i>), 이진 탐색은 O(log <i>n</i>), 선택 정렬은 O(<i>n</i>²), 병합 정렬은 O(<i>n</i> log <i>n</i>)입니다.</p>
      ${pre(T.steps.code)}
      ${outPre(T.steps)}
      ${tbl(['n', "선형 탐색", "이진 탐색", "n(n − 1)/2"], G.map(g => [fmt(g.n), fmt(g.lin), g.bin, fmt(g.pairs)]))}
      <p>그림은 작은 <i>n</i>에 대한 곡선을 그립니다. <i>n</i>²(빨간색)은 곧 나머지를 크게 앞지릅니다. 표를 보면 왜 중요한지 알 수 있습니다. 항목이 백만 개일 때 이진 탐색은 ${big.bin}번 탐색하면 되지만, <i>n</i>² 정렬은 약 ${fmt(big.pairs)}번 비교해야 합니다. 1초에 단순한 단계를 10억 번 처리한다면 약 8분이 걸리지만, <i>n</i> log <i>n</i>은 1초도 걸리지 않습니다.</p>
      <p>Big-O는 보통 <b>최악의 경우</b>를 뜻합니다. 더 빠른 컴퓨터는 속도에 상수를 곱할 뿐이지만, 더 좋은 알고리즘은 곡선 자체를 바꿉니다.</p>`,
    cam: cam('grow', 0, 0.2, 30), lit: 'curves', look: {}, scene: 'grow',
    fig: "log n, n, n log n, n²",
  },
  {
    kicker: '7.6', title: "단계 세기", sub: "코드에서 Big-O 읽어 내기",
    body: `
      <p class="lede">단순한 코드의 Big-O는 반복문을 보고 읽어 낼 수 있습니다. 항목 <i>n</i>개에 대한 반복문 하나는 O(<i>n</i>)입니다. 각각 항목을 도는 반복문 안의 반복문은 O(<i>n</i>²)입니다.</p>
      ${pre(T.pairs.code)}
      ${outPre(T.pairs)}
      <p>이 코드는 <i>n</i>개 항목의 쌍을 셉니다. 각 <code>i</code>마다 안쪽 반복문은 그 뒤에 있는 항목들을 돕니다. <i>n</i> = 4이면 3 + 2 + 1 = ${pc}이고, <i>n</i>(<i>n</i> − 1)/2 = ${pf}과 일치합니다. 단순한 중복 검사처럼 모든 쌍을 비교하면 O(<i>n</i>²)입니다.</p>
      <p>숨은 반복문을 조심하세요. <code>x in a_list</code>, <code>a_list.index(x)</code>, <code>a_list.remove(x)</code>는 각각 리스트를 처음부터 훑으므로, 이를 반복문 안에 넣으면 O(<i>n</i>²)이 됩니다. <code>x in a_set</code>과 딕셔너리 조회는 크기와 상관없이 걸리는 시간이 거의 같으므로(5장), 먼저 리스트를 집합으로 바꾸면 해결되는 경우가 많습니다.</p>`,
    cam: cam('pairs', -0.4), lit: 'pairsF', look: {}, scene: 'pairs',
    fig: "반복문 안의 반복문",
  },
  {
    kicker: '7.7', title: "실전에서의 정렬", sub: "sorted, sort, key",
    body: `
      <p class="lede">실제 프로그램에서는 파이썬 자체의 정렬을 쓰세요. <code>sorted(xs)</code>는 정렬된 새 리스트를 반환하고, <code>xs.sort()</code>는 리스트 자체를 정렬합니다. 이는 병합 정렬과 삽입 정렬을 섞은 <b>팀소트(Timsort)</b>로, 최악의 경우에도 O(<i>n</i> log <i>n</i>)이고 이미 부분적으로 정렬된 리스트에서는 빠릅니다.</p>
      ${pre(T.practice.code)}
      ${outPre(T.practice)}
      <p><code>key=len</code>은 단어 자체가 아니라 각 단어의 길이를 기준으로 정렬합니다. <code>min</code>과 <code>max</code>도 key를 받습니다.</p>
      ${pre(T.stable.code)}
      ${outPre(T.stable)}
      <p>파이썬의 정렬은 <b>안정 정렬</b>입니다. 키가 같은 항목은 원래 순서를 유지합니다. “pear”는 “kiwi”보다 앞에 남고(둘 다 4글자), (“b”, 2)는 (“a”, 2)보다 앞에 남습니다. <code>lambda p: p[1]</code>은 각 쌍의 두 번째 항목을 돌려주는 한 줄짜리 함수입니다. <code>reverse=True</code>는 큰 것부터 정렬합니다.</p>
      <p>정렬을 직접 작성해 보는 것은 원리를 이해하는 방법입니다. 실전에서는 내장 정렬이 더 빠르고 이미 검증되어 있습니다.</p>`,
    cam: cam('practice', -0.4), lit: 'practiceH', look: {}, scene: 'practice',
    fig: "길이순으로, 안정적으로 정렬됨",
  },
];

const ba = s => M.binAt(M.U(s, 'binary'));
const sa = (s, k) => { const st = M.SORTS[k], a = M.seqAt(M.U(s, k), st.length); return { a, S: st[a.k] }; };
const sortPlate = (k, text) => ({ text, facts: s => { const { a, S } = sa(s, k); return [['step', a.k === 0 ? 'before' : a.k], ['list', list(S.xs)], ...(S.done ? [['blue', `인덱스 ${S.done[0]}부터 ${S.done[1] - 1}까지`]] : [])]; } });
const ga = s => M.growAt(M.U(s, 'grow'));
export const PLATES = {
  ...M.MEM.reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {}),
  sorted: { text: `${M.TARGET}을(를) 찾는 정렬된 리스트. lo부터 hi까지 밖의 항목은 제외되고(낮아짐), 탐색 중인 항목 mid는 빨간색입니다.`, facts: s => [['lo', ba(s).P.lo], ['mid', `${ba(s).P.mid} (값 ${ba(s).P.v})`], ['hi', ba(s).P.hi], ['probe', `${ba(s).i + 1} of ${M.PROBES.length}`]] },
  selectionBars: sortPlate('selection', "막대로 나타낸 리스트. 패스마다 남은 항목 중 가장 작은 것이 다음 자리로 바뀝니다(파란색: 최종 위치)."),
  insertionBars: sortPlate('insertion', "막대로 나타낸 리스트. 패스마다 다음 항목이 정렬된 앞부분 안의 제자리로 왼쪽으로 밀려 들어갑니다(파란색)."),
  mergeBars: sortPlate('merge', "막대로 나타낸 리스트. 병합할 때마다 이웃한 정렬된 두 부분이 정렬된 하나의 부분으로 합쳐집니다(파란색)."),
  curves: { text: "log₂ n, n, n log₂ n, n²의 단계 수를 n에 대해 그린 그래프. n이 작을 때는 비슷하지만, n이 커질수록 n²이 멀리 앞서 나갑니다.", facts: s => M.CURVES.map(C => [C.name, `n = ${ga(s).n.toFixed(1)}일 때 ${C.f(ga(s).n).toFixed(1)}`]) },
  n: { text: "입력 크기 n 하나와, 그 크기에서 각 알고리즘이 거칠 단계 수.", facts: s => M.CURVES.map(C => [C.what, C.f(ga(s).n).toFixed(1)]) },
};
