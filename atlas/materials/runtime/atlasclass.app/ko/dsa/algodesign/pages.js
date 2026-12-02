// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const n0 = x => x.toLocaleString('en-US');
const BIG = 1000000, PB = M.power(1, BIG);
const iv = ([s, e]) => `${s}–${e}`;
const lead = (x, d = 1) => { const e = Math.floor(Math.log10(x)); return `${(x / 10 ** e).toFixed(d)} × 10<sup>${e}</sup>`; };

export const PAGES = [
  {
    kicker: "7장", title: "알고리즘 설계", sub: "분할 정복, 탐욕 알고리즘, 동적 계획법",
    body: `
      <p class="lede">앞 장에서는 알고리즘을 문제 하나씩 따로 만났습니다. 그 대부분은 몇 가지 <b>설계 전략</b>에서 나오며, 전략을 알면 아무도 풀어 주지 않은 문제를 위한 알고리즘도 스스로 만들 수 있습니다.</p>
      <p><b>분할 정복</b>은 문제를 더 작은 같은 꼴의 문제로 나눕니다(병합 정렬, 이진 탐색). <b>탐욕</b> 알고리즘은 지금 가장 좋아 보이는 선택을 하고 절대 되돌리지 않습니다(다익스트라, 크러스컬). <b>동적 계획법</b>은 더 작은 부분 문제를 각각 한 번씩 풀어 답을 표에 저장하고, 그 답들로 큰 답을 만듭니다.</p>
      <p>그림은 동적 계획법 표를 한 행씩 채웁니다. ${M.LX}와(과) ${M.LY}에 모두 순서대로 나타나는 글자열 중 가장 긴 것의 길이를 구합니다. 답 ${M.LC.str}은(는) 표에서 거꾸로 읽어 냅니다.</p>
      <p>이 장은 분할 정복(7.1), 탐욕 알고리즘과 그것이 실패하는 경우(7.2–7.3), 동적 계획법(7.4–7.6)을 차례로 다루고, 알려진 어떤 전략으로도 빨리 풀지 못하는 문제(7.7)로 끝납니다.</p>
    `,
    cam: cam([ST.cover, -0.1, 0], 30), lit: 'cvTab', look: { p: 0 }, scene: 'cover',
    fig: "동적 계획법 표",
  },
  {
    kicker: '7.1', title: "분할 정복", sub: "나누고, 부분을 풀고, 합치기",
    body: `
      <p class="lede"><b>분할 정복</b>에는 세 단계가 있습니다. 문제를 더 작은 사례로 <b>나누고(divide)</b>, 재귀적으로 <b>정복하고(conquer)</b>, 그 답들을 <b>합칩니다(combine)</b>. 병합 정렬(5.2)과 이진 탐색(1.1)이 대표적입니다.</p>
      <p>n개를 곱해서 x<sup>n</sup>을 구하면 곱셈이 n − 1번 필요합니다. 하지만 n이 짝수이면 x<sup>n</sup> = (x<sup>n/2</sup>)²이고, 홀수이면 x · (x<sup>(n−1)/2</sup>)²이므로, 절반 크기의 답 하나를 제곱하는 것으로 충분합니다.</p>
      ${pre(M.POWER)}
      <p>그림은 ${M.PX}<sup>${M.PN}</sup>을(를) 계산합니다. 호출이 ${M.PW.calls.map(c => c.n).join(', ')}까지 내려가고, 답이 올라오면서 매번 제곱됩니다. 곱셈은 ${M.PN - 1}번이 아니라 ${M.PW.mults}번이고, n = ${n0(BIG)}일 때는 ${n0(BIG - 1)}번이 아니라 ${PB.mults}번입니다.</p>
      <p>비용은 T(n) = T(n/2) + O(1)이며, 마스터 정리(1.6)로 풀면 <b>Θ(log n)</b>입니다. 암호(RSA)가 수백 자리 수를 아주 큰 거듭제곱으로 올리는 방법이 이것입니다. 같은 발상으로 학교에서 배운 계산보다 더 빠르게 곱할 수 있습니다. <b>카라추바</b>는 n자리 수 두 개를 네 번이 아니라 절반 크기의 곱 세 번으로 곱하며 Θ(n<sup>log₂ 3</sup>) ≈ Θ(n<sup>1.585</sup>)이 되고, <b>슈트라센</b>은 행렬을 Θ(n<sup>2.807</sup>)에 곱합니다.</p>
    `,
    cam: cam([ST.power, -2.4, 0], 33), lit: 'pwVals', look: { p: 1 }, scene: 'power',
    fig: "제곱을 이용한 거듭제곱",
  },
  {
    kicker: '7.2', title: "탐욕 알고리즘", sub: "지금 최선의 선택, 되돌리지 않음",
    body: `
      <p class="lede"><b>탐욕</b> 알고리즘은 선택을 하나씩 하며 답을 만들고, 언제나 지금 가장 좋아 보이는 것을 고릅니다. 빠르고 단순하며, 어떤 문제에서는 최적임이 증명됩니다.</p>
      <p><b>구간 스케줄링:</b> 회의실 하나와 회의 요청 ${M.IVS.length}개가 있고, 요청마다 시작 시각과 종료 시각이 있습니다. 가능한 한 많이 배정합니다. 통하는 규칙은 <b>가장 먼저 끝나는 회의를 고르고</b>, 그것과 겹치는 것을 모두 버린 뒤, 반복하는 것입니다.</p>
      ${pre(M.GREEDY)}
      <p>그림은 ${M.SCH.chosen.map(iv).join(', ')}을(를) 배정합니다. 회의 ${M.SCH.chosen.length}개로, 가능한 최대입니다. 왜일까요? 임의의 최적 일정을 잡아 봅니다. 그 첫 회의는 탐욕이 고른 회의보다 일찍 끝나지 않으므로, 탐욕의 선택으로 바꿔도 일정은 유효하고 길이도 같습니다. 모든 회의에 대해 이를 반복합니다(<b>교환 논증</b>).</p>
      <p>그럴듯해 보이는 다른 규칙은 틀립니다. <b>가장 짧은 것 먼저</b>는 0–5, 4–6, 5–10에서 실패합니다. 4–6을 고르면 나머지 둘이 모두 막히지만, 0–5와 5–10은 함께 들어갑니다. <b>가장 일찍 시작하는 것 먼저</b>는 긴 회의 하나가 먼저 시작하면 실패합니다. 비용은 정렬이 좌우하며 <b>O(n log n)</b>입니다. 다익스트라(6.5), 크러스컬(6.7), 허프먼 부호화도 탐욕입니다.</p>
    `,
    cam: cam([ST.greedy, -2.6, 0], 46), lit: 'grIv', look: { p: 2 }, scene: 'greedy',
    fig: "구간 스케줄링, 먼저 끝나는 것부터",
  },
  {
    kicker: '7.3', title: "탐욕이 실패할 때", sub: "거스름돈 만들기, 그리고 그렇지 않은 표",
    body: `
      <p class="lede">${M.COINS.join(', ')}센트짜리 동전으로 ${M.AMT}센트를 가장 적은 동전 수로 만듭니다. 탐욕은 들어가는 가장 큰 동전을 고릅니다. ${M.GC.join(' + ')}, 동전 ${M.GC.length}개입니다. 하지만 ${M.MC.used.join(' + ')}은(는) ${M.MC.used.length}만 씁니다. 첫 선택이 틀렸고, 탐욕은 선택을 되돌리지 않습니다.</p>
      <p>(미국 동전 1, 5, 10, 25에서는 탐욕이 우연히 최적이지만, 이 동전들에서는 아닙니다.)</p>
      <p>해결책은 첫 동전으로 가능한 모든 경우를 따져 보는 것입니다. 동전 c가 a의 최적 답에 들어 있다면 나머지는 a − c의 최적 답이므로,</p>
      <p class="eq">best[a] = 1 + min over coins c ≤ a of best[a − c]</p>
      ${pre(M.COIN_DP)}
      <p>그림은 best[0] … best[${M.AMT}] = ${M.MC.best.join(', ')}을(를) 이미 채워진 칸(파랑)에서 하나씩 채우고, ${M.AMT}에서 거꾸로 걸어가 동전을 읽어 냅니다. 비용은 <b>O(금액 × 동전 종류 수)</b>입니다.</p>
      <p>이것이 <b>동적 계획법</b>입니다. 문제에 <b>최적 부분 구조</b>(최적의 답이 부분 문제의 최적 답으로 만들어짐)와 <b>중복되는 부분 문제</b>(같은 부분 문제가 계속 나타나서 저장해 두면 이득임)가 있을 때 적용됩니다.</p>
    `,
    cam: cam([ST.coins, -1.0, 0], 32), lit: 'coBest', look: { p: 3 }, scene: 'coins',
    fig: "거스름돈: 탐욕, 그다음 표",
  },
  {
    kicker: '7.4', title: "중복되는 부분 문제", sub: "다시 계산하지 말고 답을 기억하기",
    body: `
      <p class="lede">피보나치 수 0, 1, 1, 2, 3, 5, 8, …은 각각 앞의 두 수를 더한 것입니다. 정의는 곧바로 재귀 함수가 됩니다.</p>
      ${pre(M.FIB)}
      <p>정확하지만 쓸모가 없습니다. 그림은 fib(${M.FN})이 하는 모든 호출을 그립니다. 호출은 ${M.FT.nodes.length}번이고, 어두운 것은 이미 한 일을 다시 하는 호출입니다. 호출 수는 2F(n + 1) − 1이고 1.618<sup>n</sup>처럼 늘어납니다. fib(40) = ${n0(M.fibVal(40))}은(는) 호출이 ${n0(M.naiveCalls(40))}번 필요합니다.</p>
      ${pre(M.FIB_MEMO)}
      <p><b>메모이제이션</b>은 각 답을 처음 계산할 때 저장합니다. 이제 fib(${M.FN})은 호출이 ${M.FT.memo.size}번이고(${M.FT.hits.size}번은 캐시에서 바로 답함), fib(40)은 ${M.memoCalls(40)}번입니다. 지수 시간에서 <b>Θ(n)</b>이 되었습니다.</p>
      <p>메모이제이션은 <b>하향식</b>으로 동작합니다. 이전처럼 재귀하되 먼저 찾아봅니다. <b>타뷸레이션</b>은 <b>상향식</b>으로 동작합니다. 재귀 없이 가장 작은 경우부터 표를 채웁니다(7.3, 7.5). 둘 다 각 부분 문제를 한 번씩만 계산하며, 이것이 동적 계획법입니다.</p>
    `,
    cam: cam([ST.fib, 0, 0], 26), lit: 'fbTree', look: { p: 4 }, scene: 'fib',
    fig: "fib(5)의 모든 호출, 그리고 캐시를 쓴 경우",
  },
  {
    kicker: '7.5', title: "부분 문제의 표", sub: "최장 공통 부분 수열",
    body: `
      <p class="lede"><b>부분 수열</b>은 문자열의 일부 글자를 순서대로 남긴 것이며, 꼭 붙어 있을 필요는 없습니다. 두 문자열의 <b>최장 공통 부분 수열</b>(LCS)은 두 문자열이 얼마나 닮았는지 재는 척도로, diff 도구와 DNA 서열 정렬의 핵심입니다.</p>
      <p>L[i][j]를 x의 앞 i글자와 y의 앞 j글자의 LCS 길이라고 합니다. 마지막 글자가 같으면 그 앞부분의 LCS를 늘려 주고, 다르면 둘 중 하나는 쓰이지 않습니다.</p>
      ${pre(M.LCS)}
      <p>그림은 ${M.LX}와(과) ${M.LY}에 대한 ${M.LX.length} × ${M.LY.length} 표를 한 칸씩 채웁니다. 각 칸은 자신이 의존하는 칸(파랑)을 읽는데, 그 칸들은 항상 위나 왼쪽에 있으므로 행 단위로 채우면 됩니다. L[${M.LX.length}][${M.LY.length}] = ${M.LC.len}.</p>
      <p>모서리에서 거꾸로 걸어가면(일치하면 대각선, 아니면 더 큰 이웃 쪽으로) LCS 하나가 읽힙니다. <b>${M.LC.str}</b>. 모든 부분 수열을 시도하면 x만 해도 2<sup>${M.LX.length}</sup>개가 되지만, 표는 시간과 공간 모두 <b>Θ(mn)</b>입니다.</p>
    `,
    cam: cam([ST.lcs, -3.3, 0], 44), lit: 'lcTab', look: { p: 5 }, scene: 'lcs',
    fig: "LCS 표 채우기",
  },
  {
    kicker: '7.6', title: "배낭 문제", sub: "담을까, 둘까",
    body: `
      <p class="lede">가방에 ${M.CAP} kg까지 담을 수 있습니다. 물건마다 무게와 가치가 있고, 각 물건은 통째로 담거나 아예 담지 않을 수 있습니다(<b>0/1 배낭 문제</b>). 어떤 물건들을 담아야 가치가 가장 클까요?</p>
      <p>kg당 가치가 높은 순으로 탐욕적으로 고르면 ${M.KG.out.join(' and ')}(${M.KG.w} kg, $${M.KG.v})을 담습니다. 최선은 ${M.KS.take.join(' and ')}로, ${M.ITEMS.filter(i => M.KS.take.includes(i[0])).reduce((s, i) => s + i[1], 0)} kg에 <b>$${M.KS.best}</b>입니다.</p>
      <p>동적 계획법은 물건을 하나씩 따져 결정합니다. K[i][c]는 처음 i개의 물건으로 용량 c에서 얻는 최대 가치입니다. 물건 i를 두거나 K[i − 1][c], 담거나 K[i − 1][c − w] + v 중 하나입니다.</p>
      ${pre(M.KNAP)}
      <p>그림은 ${M.ITEMS.length + 1} × ${M.CAP + 1} 표를 채운 뒤 거꾸로 걸어갑니다. 어떤 칸이 바로 위 칸과 다르면 그 물건을 담은 것입니다. 비용은 물건 n개, 용량 W에 대해 <b>Θ(n · W)</b>이며, 완전 탐색으로 따져 볼 부분집합은 2<sup>n</sup>개입니다.</p>
      <p>Θ(nW)는 다항식처럼 보이지만 W는 숫자이고, 숫자는 약 log₂ W 자리로 적힙니다. 용량이 10억이면 표의 열이 10억 개가 됩니다. 이런 알고리즘을 <b>의사 다항 시간</b> 알고리즘이라고 하며, 배낭 문제에 대한 진정한 다항 시간 알고리즘은 알려져 있지 않습니다.</p>
    `,
    cam: cam([ST.knap - 0.8, -2.0, 0], 34), lit: 'ksTab', look: { p: 6 }, scene: 'knap',
    fig: "0/1 배낭 문제 표",
  },
  {
    kicker: '7.7', title: "P와 NP", sub: "확인은 쉬운데, 풀기는 어려울까?",
    body: `
      <p class="lede">이 책의 모든 알고리즘은 <b>다항 시간</b>, 즉 어떤 고정된 k에 대해 O(n<sup>k</sup>)에 실행됩니다. 이런 알고리즘이 있는 문제들이 <b>P</b> 클래스를 이룹니다. 어떤 문제들은 모든 시도를 이겨 냈습니다.</p>
      <p><b>3-색칠:</b> 그래프의 정점을 세 가지 색으로 칠하되, 같은 색 두 정점을 잇는 간선이 없게 합니다. 이를 찾는 빠른 방법은 아무도 모릅니다. 모든 색칠을 시도하면 3<sup>n</sup>가지입니다. 이 ${M.NV}개의 정점에서는 ${n0(M.tries(M.NV))}가지이고, 정점이 100개이면 약 ${lead(M.tries(100))}가지입니다.</p>
      <p>하지만 제안된 색칠은 <b>확인</b>하기 쉽습니다. 간선을 하나씩 한 번만 보면 됩니다. 그림은 간선 ${M.CE.length}개를 모두 확인합니다.</p>
      ${pre(M.VERIFY)}
      <p>답을 다항 시간에 확인할 수 있는 문제들이 <b>NP</b> 클래스를 이룹니다. P의 모든 문제는 NP에 속합니다. <b>NP-완전</b> 문제는 NP에서 가장 어려운 문제로, 이 중 하나라도 빠른 알고리즘이 있으면 모든 NP 문제에 대해 빠른 알고리즘이 생깁니다. 스티븐 쿡이 1971년에 처음으로 하나(불리언 충족 가능성 문제)를 증명했고, 리처드 카프가 1972년에 그래프 색칠을 포함해 21개를 더 보였습니다. 배낭 문제와 외판원 문제의 결정 문제 버전도 NP-완전입니다.</p>
      <p><b>P = NP</b>인지, 즉 확인하기 쉬운 문제가 모두 풀기도 쉬운지는 컴퓨터 과학에서 가장 큰 미해결 문제이며, 클레이 수학 연구소의 밀레니엄 상금 $1,000,000이 걸려 있습니다. 대부분은 P ≠ NP라고 믿습니다. 실제로 NP-완전 문제는 일반적인 입력에서 빠른 지수 시간 알고리즘, 근사 알고리즘, 휴리스틱으로 다룹니다.</p>
    `,
    cam: cam([ST.pnp, -2.4, 0], 28), lit: 'npGraph', look: { p: 7 }, scene: 'pnp',
    fig: "3-색칠 검사",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cvTab: { text: `${M.LX}와(과) ${M.LY}의 LCS 표입니다. 파란 칸은 일치하는 곳이고, 답은 오른쪽 아래 칸입니다.`, facts: () => [['length', M.LC.len], ["LCS 하나", M.LC.str]] },
  pwCalls: { text: "각 호출은 n을 절반으로 줄인(내림한) 거듭제곱을 요청합니다.", facts: () => M.PW.calls.map(c => [`power(${M.PX}, ${c.n})`, n0(c.val)]) },
  pwVals: { text: "돌아오는 길의 답: 제곱하고, n이 홀수이면 x를 한 번 더 곱합니다.", facts: nowFacts('power') },
  grIv: { text: "종료 시각 순으로 정렬한 회의 요청의 시간선입니다. 파랑은 배정된 회의, 어두운 것은 배정된 회의와 겹치는 회의입니다. 빨간 선은 회의실이 다음에 비는 시각입니다.", facts: nowFacts('greedy') },
  coBest: { text: "best[a]: a를 만드는 최소 동전 수입니다. 각 칸은 동전 하나만큼 앞의 칸(파랑)을 읽습니다.", facts: () => M.MC.best.map((b, a) => [`best[${a}]`, b]) },
  coGreedy: { text: "탐욕적 거스름돈: 언제나 들어가는 가장 큰 동전.", facts: () => [['greedy', `${M.GC.join(' + ')}: 동전 ${M.GC.length}개`], ['best', `${M.MC.used.join(' + ')}: 동전 ${M.MC.used.length}개`]] },
  fbTree: { text: "fib(5)가 하는 모든 호출이며, 각 원판에는 fib(k)의 k가 적혀 있습니다. 어두운 것은 트리의 다른 곳에서 이미 한 계산입니다.", facts: () => [['calls', M.FT.nodes.length], ["캐시 사용", M.FT.memo.size], ['fib(5)', M.fibVal(M.FN)]] },
  lcTab: { text: "L[i][j]: 처음 i글자(세로)와 처음 j글자(가로)의 LCS 길이.", facts: nowFacts('lcs') },
  ksTab: { text: "K[i][c]: 처음 i개의 물건으로 용량 c에서 얻는 최대 가치.", facts: nowFacts('knap') },
  npGraph: { text: "제안된 3-색칠(빨강, 파랑, 어두운 색)입니다. 확인은 간선마다 한 번씩 보면 됩니다.", facts: () => [['vertices', M.NV], ["확인한 간선", M.CE.length], ["시도할 색칠", n0(M.tries(M.NV))], ["올바른 색칠", M.colorings(M.CV, M.CE)]] },
};
