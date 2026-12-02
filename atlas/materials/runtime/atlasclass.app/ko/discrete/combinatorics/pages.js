// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const t = tex.inline;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (k, { dx = 0, dy = 0, az = -3, el = 6, dist = 46 } = {}) => ({ target: [ST[k] + dx, 5 + dy, 0], az, el, dist });
const n0 = x => x.toLocaleString('en-US');
const O = M.OUTFIT.map(([, xs]) => xs.length);

export const PAGES = [
  {
    kicker: "4장", title: "경우의 수", sub: "일일이 세지 않고 몇 가지인지 구하기",
    body: `
      <p class="lede">네 자리 자물쇠는 ${M.WHEELS}개의 다이얼마다 ${M.DIGITS}가지 선택이 있습니다. 가능한 번호는 몇 가지일까요? 10 + 10 + 10 + 10이 아닙니다. 선택할 때마다 경우의 수가 곱해집니다. ${M.DIGITS} × ${M.DIGITS} × ${M.DIGITS} × ${M.DIGITS} = ${n0(M.CODES)}.</p>
      <p>하나하나 나열하지 않고 세는 것이 <b>조합론(경우의 수)</b>입니다. 비밀번호가 얼마나 안전한지, 프로그램에 테스트가 몇 개 필요한지, 포커 패가 나올 확률이 얼마인지, 알고리즘이 얼마나 오래 걸리는지(실행 시간은 흔히 단계의 수이기 때문입니다)를 이것으로 정합니다.</p>
      <p>이 장에서는 합의 법칙과 곱의 법칙(4.1), 순열(4.2)과 조합(4.3), 파스칼의 삼각형과 이항정리(4.4), 비둘기집 원리(4.5), 포함–배제의 원리(4.6), 점화식(4.7)이라는 도구들을 차례로 쌓아 갑니다.</p>`,
    cam: cam('open'), lit: 'lock', look: {}, scene: 'open',
    fig: "1만 가지 번호",
  },
  {
    kicker: '4.1', title: "합의 법칙과 곱의 법칙", sub: "또는은 더하고, 그리고는 곱한다",
    body: `
      <p class="lede">모든 경우의 수 세기의 바탕에는 두 가지 법칙이 있습니다.</p>
      <p><b>곱의 법칙.</b> 어떤 일이 연속된 단계로 이루어지고, 첫 번째를 하는 방법이 <i>m</i>가지, 두 번째를 하는 방법이 (첫 번째가 무엇이든) <i>n</i>가지이면, 두 가지를 모두 하는 방법은 ${t("m \\cdot n")}가지입니다.</p>
      <p>그림에서 옷차림은 셔츠(${O[0]}가지), 바지(${O[1]}가지), 신발(${O[2]}가지)을 차례로 고르는 것입니다. <b>수형도(나뭇가지 그림)</b>는 단계마다 갈라지며, 뿌리에서 잎까지의 경로 하나가 옷차림 하나입니다. ${O.join(' × ')} = ${M.OUTFITS}.</p>
      <p><b>합의 법칙.</b> 어떤 일을 서로 <i>겹치지 않는</i> 두 가지 방법 중 하나로 할 수 있고, 첫 번째 방법이 <i>m</i>가지, 두 번째가 <i>n</i>가지이며 겹치는 것이 없으면 방법은 ${t("m + n")}가지입니다. 수프 ${M.SUMRULE[0]}가지 <i>또는</i> 샐러드 ${M.SUMRULE[1]}가지 중 하나를 고르면 ${M.SUMRULE[0]} + ${M.SUMRULE[1]} = ${M.SUMRULE[0] + M.SUMRULE[1]}가지이고, 수프 <i>와</i> 샐러드를 하나씩 고르면 ${M.SUMRULE[0]} × ${M.SUMRULE[1]} = ${M.SUMRULE[0] * M.SUMRULE[1]}가지입니다.</p>
      <p>두 법칙을 합쳐 비밀번호 같은 것을 셉니다. 영문 소문자 26자와 숫자 10개로 6자리 비밀번호를 만들면 ${t('36^6')} = ${n0(36 ** 6)}가지이고, <i>숫자가 적어도 하나</i> 들어간 것은 전체에서 숫자가 하나도 없는 것을 뺀 ${t('36^6 - 26^6')} = ${n0(36 ** 6 - 26 ** 6)}가지입니다. 여사건(여집합)을 세는 것이 쉬운 방법일 때가 많습니다.</p>`,
    cam: cam('tree'), lit: 'outfitTree', look: {}, scene: 'tree',
    fig: "옷차림의 수형도",
  },
  {
    kicker: '4.2', title: "순열", sub: "순서가 중요한 배열",
    body: `
      <p class="lede"><b>순열</b>은 순서를 정해 늘어놓은 배열입니다. 선수 ${M.RUNNERS}명에게 금, 은, 동메달을 주는 방법은 몇 가지일까요?</p>
      <p>곱의 법칙에 따라 금메달은 ${M.RUNNERS}가지, 그다음 은메달은 ${M.RUNNERS - 1}가지가 남고, 동메달은 ${M.RUNNERS - 2}가지입니다. ${M.RUNNERS} × ${M.RUNNERS - 1} × ${M.RUNNERS - 2} = ${M.PODIUMS}.</p>
      <p><i>n</i>개에서 <i>k</i>개를 골라 순서대로 늘어놓는 배열의 수는</p>
      <div class="eq">${tex("P(n, k) = n(n-1)\\cdots(n-k+1) = \\frac{n!}{(n-k)!}")}</div>
      <p>입니다. 여기서 ${t("n! = n(n-1)\\cdots 2 \\cdot 1")}(“<i>n</i> 팩토리얼”)이고 0! = 1입니다. <i>n</i>개를 모두 늘어놓으면 ${t('n!')}가지이므로, ${M.RUNNERS}명의 선수가 들어오는 순서는 ${n0(M.fact(M.RUNNERS))}가지입니다.</p>
      <p>팩토리얼은 아주 빠르게 커집니다. 52장의 카드 한 벌은 ${t('52!')} ≈ ${(M.fact(52)).toExponential(1).replace('e+', ' × 10<sup>')}</sup>가지 순서로 섞일 수 있으므로, 잘 섞은 카드는 지금까지 어떤 카드 한 벌도 놓여 본 적 없는 순서일 가능성이 거의 확실합니다.</p>
      <p><b>중복을 허용하면</b> 개수가 달라집니다. <i>n</i>개의 기호에서 중복을 허용해 길이 <i>k</i>인 열을 만들면 ${t('n^k')}가지입니다(자물쇠의 ${M.DIGITS}<sup>${M.WHEELS}</sup>).</p>`,
    cam: cam('perm'), lit: 'podium', look: {}, scene: 'perm',
    fig: "금, 은, 동",
  },
  {
    kicker: '4.3', title: "조합 회로", sub: "순서가 중요하지 않은 선택",
    body: `
      <p class="lede"><b>조합</b>은 순서를 따지지 않는 선택입니다. ${M.PEOPLE}명이 모두 서로 악수할 때 악수 한 번은 <i>쌍</i>이며, 쌍 {Ann, Ben}은 {Ben, Ann}과 같습니다.</p>
      <p>먼저 순서 있는 쌍을 셉니다. ${M.PEOPLE} × ${M.PEOPLE - 1} = ${M.P(M.PEOPLE, 2)}. 악수 한 번을 순서마다 한 번씩 두 번 센 셈이므로 ${M.P(M.PEOPLE, 2)} / 2 = ${M.SHAKES}번입니다. 그림에서는 ${M.PEOPLE}개의 점을 잇는 ${M.SHAKES}개의 변입니다.</p>
      <p>일반적으로 <i>k</i>개의 대상으로 이루어진 각 집합은 ${t('k!')}가지 순서로 나타나므로, <i>n</i>개짜리 집합의 <i>k</i>원소 부분집합의 수는</p>
      <div class="eq">${tex("\\binom{n}{k} = C(n, k) = \\frac{P(n,k)}{k!} = \\frac{n!}{k!\\,(n-k)!}")}</div>
      <p>이며 “<i>n</i> 콤비네이션 <i>k</i>”라고 읽습니다. 52장의 카드에서 5장을 뽑는 패는 ${t('\\binom{52}{5}')} = ${n0(M.C(52, 5))}가지입니다. 가져갈 <i>k</i>개를 고르는 것은 남길 ${t("n - k")}개를 고르는 것과 같으므로 ${t("\\binom{n}{k} = \\binom{n}{n-k}")}입니다.</p>
      ${tbl(['', "순서가 중요함", "순서가 중요하지 않음"], [["중복 없음", `<i>P</i>(<i>n</i>, <i>k</i>) = <i>n</i>!/(<i>n</i> − <i>k</i>)!`, `<i>C</i>(<i>n</i>, <i>k</i>) = <i>n</i>!/(<i>k</i>!(<i>n</i> − <i>k</i>)!)`], ["중복 허용", `<i>n</i><sup><i>k</i></sup>`, `<i>C</i>(<i>n</i> + <i>k</i> − 1, <i>k</i>)`]])}
      <p>마지막 항목인 “별과 막대”는 중복을 허용한 선택의 수를 셉니다. 5가지 맛에서 중복을 허용해 3스쿱을 고르면 ${t('\\binom{7}{3}')} = ${M.C(7, 3)}가지입니다.</p>`,
    cam: cam('comb'), lit: 'shakes', look: {}, scene: 'comb',
    fig: "악수 15번",
  },
  {
    kicker: '4.4', title: "파스칼의 삼각형과 이항정리", sub: "각 항목은 위의 두 항목의 합",
    body: `
      <p class="lede">수 ${t('\\binom{n}{k}')}을 <i>n</i> = 0, 1, 2, …의 줄로 씁니다. 각 항목은 위의 두 항목의 합입니다. 이것이 <b>파스칼의 항등식</b>입니다.</p>
      <div class="eq">${tex("\\binom{n}{k} = \\binom{n-1}{k-1} + \\binom{n-1}{k}.")}</div>
      <p>이유는 이렇습니다. <i>n</i>개 중 원소 하나를 고정합니다. <i>k</i>원소 부분집합은 그 원소를 포함하거나(나머지 ${t("k - 1")}개를 ${t("n - 1")}개에서 고름) 포함하지 않습니다(${t("n - 1")}개에서 <i>k</i>개를 모두 고름).</p>
      <p>각 줄은 합의 거듭제곱의 계수입니다. <b>이항정리</b>는 다음과 같습니다.</p>
      <div class="eq">${tex("(x+y)^n = \\sum_{k=0}^{n} \\binom{n}{k} x^{n-k} y^{k}")}</div>
      <p>각 항은 <i>n</i>개의 인수 중 <i>k</i>개에서 <i>y</i>를 고르기 때문입니다. 예를 들어 ${t('(x+y)^4')} = ${M.binom(4)}입니다.</p>
      <p><i>x</i> = <i>y</i> = 1을 넣으면 ${t("\\sum_k \\binom{n}{k} = 2^n")}이 됩니다. 6번째 줄의 합은 ${M.rowSum(6)} = 2<sup>6</sup>으로, 3.1에서 본 것처럼 6원소 집합의 부분집합의 수입니다.</p>
      <p>이 삼각형은 1654년 블레즈 파스칼의 논문에서 이름을 따왔지만, 수 세기 전부터 중국(양휘, 1261), 페르시아, 인도에 나타납니다.</p>`,
    cam: cam('pascal'), lit: 'triangle', look: {}, scene: 'pascal',
    fig: "파스칼의 삼각형",
  },
  {
    kicker: '4.5', title: "비둘기집 원리", sub: "비둘기가 집보다 많을 때",
    body: `
      <p class="lede"><i>k</i>개의 상자에 <i>k</i>개보다 많은 물건을 넣으면 어떤 상자에는 적어도 두 개가 들어갑니다. 당연해 보이지만 놀랄 만큼 강력합니다.</p>
      <p>어떤 ${M.PIGEONS}명 중에도 생일이 같은 달인 두 사람이 있습니다. ${M.HOLES}개의 달이 상자이고 ${M.PIGEONS} &gt; ${M.HOLES}입니다. 그림은 사람들을 하나씩 넣고, ${M.PIGEONS}번째 사람은 새로 들어갈 곳이 없습니다. 이 원리는 <i>어느</i> 달인지는 말해 주지 않고, 어느 한 달이 반드시 겹친다는 것만 말해 줍니다.</p>
      <p><b>일반화:</b> <i>N</i>개의 물건을 <i>k</i>개의 상자에 넣으면 어떤 상자에는 적어도 ${t("\\lceil N/k \\rceil")}개가 들어갑니다. 100명 중에는 적어도 ${t("\\lceil 100/12 \\rceil")} = ${M.ceilDiv(100, 12)}명이 생일이 같은 달입니다.</p>
      <p>세 가지 예를 더 봅니다.</p>
      <ul>
        <li>1부터 10까지의 정수에서 아무 6개를 고르면 그중 두 수의 합이 11입니다. (상자는 5개의 쌍 {1, 10}, {2, 9}, {3, 8}, {4, 7}, {5, 6}입니다.)</li>
        <li>어떤 사람들의 모임에서도 그 모임 안의 친구 수가 같은 두 사람이 있습니다. (<i>n</i>명이면 친구 수는 0부터 <i>n</i> − 1까지이지만, 0과 <i>n</i> − 1은 동시에 나올 수 없습니다.)</li>
        <li>더 큰 유한집합에서 더 작은 유한집합으로 가는 함수는 일대일일 수 없습니다(3장).</li>
      </ul>`,
    cam: cam('pigeon'), lit: 'people13', look: {}, scene: 'pigeon',
    fig: "열세 개의 생일, 열두 달",
  },
  {
    kicker: '4.6', title: "포함–배제의 원리", sub: "더하고, 겹침을 빼고, 다시 더하기",
    body: `
      <p class="lede">1부터 ${M.N100}까지의 수 중 2 또는 3으로 나누어떨어지는 수는 몇 개일까요?</p>
      <p>2로 나누어떨어지는 수는 ${M.BY2}개, 3으로 나누어떨어지는 수는 ${M.BY3}개입니다. 그런데 ${M.BY2} + ${M.BY3}는 6의 배수를 두 번 세었고, 6의 배수는 ${M.BY6}개(${t("\\lfloor 100/6 \\rfloor")})입니다. 이것을 한 번 뺍니다.</p>
      <div class="eq">${tex(`|A \\cup B| = |A| + |B| - |A \\cap B| = ${M.BY2} + ${M.BY3} - ${M.BY6} = ${M.BY2OR3}.`)}</div>
      <p>그림에서 파란 타일은 2의 배수, 빨간 타일은 3의 배수, 어두운 타일은 둘 다입니다. 둘 다 아닌 수는 ${M.N100 - M.BY2OR3}개입니다.</p>
      <p>집합이 셋이면 각각을 더하고, 둘씩 겹친 것을 빼고, 세 집합이 모두 겹친 부분을 다시 더합니다. 그 부분은 세 번 더해지고 세 번 빼졌기 때문입니다.</p>
      <div class="eq">${tex("|A \\cup B \\cup C| = |A| + |B| + |C| - |A \\cap B| - |A \\cap C| - |B \\cap C| + |A \\cap B \\cap C|")}</div>
      <p>2, 3 또는 5로 나누어떨어지는 수: ${M.by(2)} + ${M.by(3)} + ${M.by(5)} − ${M.by(6)} − ${M.by(10)} − ${M.by(15)} + ${M.by(30)} = ${M.BY235}. 이 규칙은 집합이 몇 개이든 부호를 번갈아 가며 이어집니다.</p>`,
    cam: cam('incl', { dx: 1 }), lit: 'hundred', look: {}, scene: 'incl',
    fig: "2 또는 3으로 나누어떨어지는 수",
  },
  {
    kicker: '4.7', title: "점화식", sub: "더 작은 경우를 바탕으로 세기",
    body: `
      <p class="lede"><i>n</i>일 때의 개수를 더 작은 <i>n</i>일 때의 개수로 설명하는 것이 가장 쉬울 때가 있습니다. 그 설명이 <b>점화식</b>입니다.</p>
      <p><b>하노이의 탑.</b> 원판 더미를 한 번에 한 개씩, 큰 원판을 작은 원판 위에 놓지 않으면서 기둥 A에서 기둥 C로 옮깁니다. 원판 <i>n</i>개를 옮기려면 위의 ${t("n - 1")}개를 B로 옮기고, 가장 큰 원판을 C로 옮긴 다음, ${t("n - 1")}개를 그 위로 옮깁니다. 따라서 이동 횟수는 다음을 만족합니다.</p>
      <div class="eq">${tex("T(n) = 2\\,T(n-1) + 1, \\qquad T(1) = 1.")}</div>
      <p>이로부터 1, 3, 7, 15, …가 나오고, 귀납법(2장)으로 ${t("T(n) = 2^n - 1")}임을 증명합니다. 그림은 원판 ${M.DISCS}개를 ${M.hanoiMoves(M.DISCS)}번 만에 옮깁니다. 전설 속의 ${M.LEGEND}개 원판은 ${t('2^{64} - 1')} ≈ ${M.LEGEND_MOVES.toExponential(1).replace('e+', ' × 10<sup>')}</sup>번을 옮겨야 하므로, 1초에 한 번씩 옮기면 약 ${Math.round(M.LEGEND_YEARS / 1e9)}십억 년이 걸립니다.</p>
      <p><b>피보나치 수</b>는 ${t("F_1 = F_2 = 1")}일 때 ${t("F_n = F_{n-1} + F_{n-2}")}으로 정의됩니다. ${M.FIB.join(', ')}, … 예를 들어 한 번에 1계단 또는 2계단씩 <i>n</i> − 1개의 계단을 오르는 방법의 수를 셉니다. 마지막 걸음이 1계단 아니면 2계단이므로 경우가 더 작은 두 경우로 나뉩니다.</p>
      <p>점화식은 재귀 알고리즘의 실행 시간을 나타냅니다. 병합 정렬의 ${t("T(n) = 2T(n/2) + n")}은 약 ${t("n \\log_2 n")}로 풀립니다.</p>`,
    cam: cam('hanoi'), lit: 'discs', look: {}, scene: 'hanoi',
    fig: "하노이의 탑",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  lock: { text: `네 개의 다이얼이 있는 자물쇠: 다이얼마다 ${M.DIGITS}가지를 서로 독립적으로 고릅니다.`, facts: s => [['code', M.openAt(at(s, 'open')).code], ['codes', n0(M.CODES)]] },
  outfitTree: { text: "선택의 수형도. 한 층이 한 단계이고, 뿌리에서 잎까지의 경로 하나가 옷차림 하나입니다.", facts: () => [['outfits', `${O.join(' × ')} = ${M.OUTFITS}`]] },
  runners: { text: `${M.RUNNERS}명의 선수, 누구든 우승할 수 있습니다.`, facts: () => [["가능한 모든 도착 순서", n0(M.fact(M.RUNNERS))]] },
  podium: { text: "금, 은, 동: 순서가 중요하고, 한 선수가 두 자리를 차지할 수 없습니다.", facts: () => [['ways', `${M.RUNNERS}·${M.RUNNERS - 1}·${M.RUNNERS - 2} = ${M.PODIUMS}`]] },
  shakes: { text: "두 사람이 짝을 이룰 때마다 악수가 한 번. 쌍에는 순서가 없습니다.", facts: s => [['drawn', M.combAt(at(s, 'comb')).k], ['total', `C(${M.PEOPLE}, 2) = ${M.SHAKES}`]] },
  people: { text: `${M.PEOPLE}명, 각자 나머지 ${M.PEOPLE - 1}명과 악수합니다.`, facts: () => [["순서쌍", M.P(M.PEOPLE, 2)], ['handshakes', M.SHAKES]] },
  triangle: { text: "파스칼의 삼각형: n번째 줄은 C(n, 0) … C(n, n)이며, 각 항목은 위의 두 항목의 합입니다.", facts: s => { const n = M.pascalAt(at(s, 'pascal')).n; return [['row', n], ['sum', `${M.rowSum(n)} = 2^${n}`]]; } },
  months: { text: "열두 달: 상자들.", facts: () => [['boxes', M.HOLES]] },
  people13: { text: `${M.PIGEONS}명이 각자의 생일이 있는 달에 들어갑니다. ${M.PIGEONS}번째 사람은 겹칠 수밖에 없습니다.`, facts: s => [['placed', Math.min(M.pigeonAt(at(s, 'pigeon')).k, M.PIGEONS)]] },
  hundred: { text: "10개씩 한 줄로 늘어놓은 1부터 100까지의 수. 파란색은 2의 배수, 빨간색은 3의 배수, 어두운 색은 둘 다, 즉 6의 배수입니다.", facts: () => [["2의 배수", M.BY2], ["3의 배수", M.BY3], ["6의 배수", M.BY6], ["2 또는 3의 배수", M.BY2OR3]] },
  pegs: { text: "세 개의 기둥. 기둥의 맨 위 원판만 움직일 수 있고, 더 작은 원판 위에는 놓을 수 없습니다.", facts: () => [['pegs', 3]] },
  discs: { text: `원판 ${M.DISCS}개, ${M.hanoiMoves(M.DISCS)}번 이동: T(n) = 2T(n − 1) + 1 = 2ⁿ − 1.`, facts: s => [['move', `${M.hanoiAt(at(s, 'hanoi')).k} of ${M.MOVES.length}`]] },
};
