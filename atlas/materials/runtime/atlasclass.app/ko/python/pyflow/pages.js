// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { code, pre, outPre, tbl, outLines, memPlates, valueOf } from '../run.js';

const cam = (scene, dx = 0, dy = 0.3, dist = 28, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const val = (t, n) => valueOf(t.steps.at(-1), n);
// how many passes a loop made: the times its first body line ran
const passes = (t, line) => t.steps.filter(s => s.line === line && !s.ret).length;
const [dbN, dbSteps] = outLines(T.doubling)[0].split(' ');
const [acTotal, acCount] = outLines(T.accum)[0].split(' ');
const bl = outLines(T.bools);
// a tracing table of the digits loop: n and total after each pass
const digitRows = T.digits.steps.filter(s => s.line === 4).map((s, i) => [String(i + 1), valueOf(s, 'n'), valueOf(s, 'total')]);
const n0 = valueOf(T.digits.steps[0], 'n');
const dbSeq = T.doubling.steps.filter(s => s.line === 3).map(s => valueOf(s, 'n'));
const acSeq = T.accum.steps.filter(s => s.line === 4).map(s => valueOf(s, 'total')), acKs = T.accum.steps.filter(s => s.line === 4).map(s => valueOf(s, 'k'));
const rows = T.nested.steps.filter(s => s.line === 4).map(s => valueOf(s, 'row'));
const j0 = Number(valueOf(T.jump.steps[0], 'n'));

export const PAGES = [
  {
    kicker: "2장", title: "조건문과 반복문", sub: "if, while and for",
    body: `
      <p class="lede">프로그램의 줄은 흐름을 바꾸는 것이 나올 때까지 차례대로 하나씩 실행됩니다. 블록을 실행할지 결정하는 <b>조건</b>, 또는 블록을 계속 되풀이해서 실행하는 <b>반복문</b>이 흐름을 바꿉니다.</p>
      ${pre(T.digits.code)}
      ${outPre(T.digits)}
      <p>그림이 이를 실행합니다. <code>n</code>이 0보다 큰 동안 반복문의 본문이 실행됩니다. <code>n % 10</code>은 마지막 자릿수이고 <code>total</code>에 더해지며, <code>n //= 10</code>은 그 자릿수를 떼어 냅니다. ${passes(T.digits, 3)}번 반복하면 <code>n</code>은 0이 되고, 조건은 False가 되어 프로그램은 반복문을 지나 ${outLines(T.digits)[0]}을(를) 출력합니다. 이것은 ${n0}의 각 자릿수의 합입니다.</p>
      ${tbl(['pass', "그 뒤의 n", "그 뒤의 total"], digitRows)}
      <p>이런 표는 패스마다 한 행에 각 이름의 값을 적은 것으로, <b>추적표</b>(trace)라고 합니다. 반복문이 하는 일을 확인하고 어디서 잘못되는지 찾는 가장 확실한 방법입니다.</p>
      <p>반복문 안의 줄은 <b>본문</b>이며 <b>들여쓰기</b>로 표시합니다. 파이썬에는 중괄호가 없어서 들여쓰기 자체가 어떤 줄이 <code>while</code>에 속하는지 알려 줍니다. 한 단계에 공백 네 칸이 관례입니다. 블록을 여는 줄은 콜론으로 끝납니다.</p>`,
    cam: cam('digits', -0.4, 0.5), lit: 'digitsF', look: {}, scene: 'digits',
    fig: "패스별로 보는 반복문",
  },
  {
    kicker: '2.1', title: "조건", sub: "비교, and, or, not",
    body: `
      <p class="lede"><b>조건</b>은 값이 <code>True</code> 또는 <code>False</code>인 식입니다. 비교 연산자 <code>==</code>, <code>!=</code>, <code>&lt;</code>, <code>&lt;=</code>, <code>&gt;</code>, <code>&gt;=</code>는 각각 그런 값을 줍니다.</p>
      ${pre(T.bools.code)}
      ${outPre(T.bools)}
      <p><code>=</code>는 대입하고 <code>==</code>는 비교합니다. <code>age == 16</code>은 질문을 하고, <code>age = 16</code>은 이름을 바인딩합니다. <code>and</code>는 양쪽이 모두 True일 때, <code>or</code>는 적어도 한쪽이 True일 때 True이고, <code>not</code>은 값을 뒤집습니다. 우선순위는 <code>not</code>이 가장 높고, 그다음 <code>and</code>, 그다음 <code>or</code>입니다. 파이썬은 <b>연쇄</b> 비교도 허용합니다. <code>13 &lt;= age &lt;= 19</code>는 <code>13 &lt;= age and age &lt;= 19</code>를 뜻합니다.</p>
      <p><code>and</code>와 <code>or</code>는 <b>단락 평가</b>를 합니다. 답이 정해지는 즉시 멈춥니다. 5번째 줄에서 <code>age == 16</code>이 이미 True이므로 <code>or</code>는 <code>age / 0</code>을 평가하지 않고, ZeroDivisionError도 일어나지 않아 ${bl[3]}을(를) 출력합니다. 안전한 검사를 먼저 놓는 것(<code>x != 0 and 10 / x &gt; 1</code>)은 흔한 방어 방법입니다. 이들은 항상 True나 False가 아니라 결과를 결정한 피연산자를 돌려주기도 합니다. <code>"" or "guest"</code>와 <code>0 and 5</code>는 ${outLines(T.operands)[0].split(' ').map(code).join(' and ')}입니다.</p>
      <p>어떤 값이든 조건 자리에 올 수 있습니다. <b>거짓으로 취급되는</b> 값은 False로 간주됩니다. <code>False</code>, <code>None</code>, <code>0</code>, <code>0.0</code>, 빈 문자열, 빈 컨테이너가 그렇습니다. 나머지는 모두 <b>참으로 취급</b>됩니다. 문자열 <code>"0"</code>도 마찬가지입니다. 마지막 줄은 ${bl[4]}을(를) 출력합니다.</p>`,
    cam: cam('bools', -0.4, 0.5), lit: 'boolsC', look: {}, scene: 'bools',
    fig: "조건",
  },
  {
    kicker: '2.2', title: "if, elif, else", sub: "처음 참인 조건이 이긴다",
    body: `
      <p class="lede"><code>if</code>는 조건이 참일 때만 블록을 실행합니다. <code>elif</code>(“else if”)는 검사를 하나 더하며, 위의 모든 검사가 거짓일 때만 시도합니다. <code>else</code>는 남은 모든 경우를 받습니다.</p>
      ${pre(T.grade.code)}
      ${outPre(T.grade)}
      <p>검사는 위에서 아래로 실행되고, <b>처음</b> 참인 검사가 이깁니다. 그 블록이 실행되고 체인의 나머지는 건너뜁니다. 점수 ${val(T.grade, 'score')}은(는) <code>score &gt;= 90</code>은 통과하지 못하고 <code>score &gt;= 80</code>은 통과하여 ${val(T.grade, 'grade')}을(를) 받습니다. 70 이상이기도 하지만 그 검사는 하지 않습니다. 그림은 점수 네 개를 사다리 아래로 떨어뜨립니다.</p>
      ${tbl(['score', "처음 참인 검사", 'grade'], M.SCORES.map(s => [String(s), M.rungOf(s) < M.CUTS.length ? `<code>score &gt;= ${M.CUTS[M.rungOf(s)][0]}</code>` : "<code>else</code>", `"${M.gradeOf(s)}"`]))}
      <p>그래서 검사 순서가 중요합니다. <code>score &gt;= 70</code>을 맨 앞에 두면 합격한 점수는 모두 C를 받게 됩니다. <code>if</code>에는 <code>elif</code>도 <code>else</code>도 꼭 필요하지는 않습니다. <code>else</code>가 없으면 모든 검사가 거짓일 때 아무것도 실행되지 않습니다. 별개의 <code>if</code> 문은 <code>elif</code> 체인과 달리 각각 따로 검사합니다.</p>`,
    cam: cam('ladder', 0, 0.6), lit: 'rungs', look: {}, scene: 'ladder',
    fig: "if / elif / else 체인",
  },
  {
    kicker: '2.3', title: "while 반복문", sub: "조건이 거짓이 될 때까지 되풀이",
    body: `
      <p class="lede"><code>while</code> 반복문은 조건을 검사하고, 참이면 본문을 실행한 뒤 다시 검사하러 돌아갑니다. 검사가 거짓이면 프로그램은 반복문 뒤로 이어집니다.</p>
      ${pre(T.doubling.code)}
      ${outPre(T.doubling)}
      <p><code>n</code>은 패스마다 두 배가 됩니다. ${dbSeq.join(', ')}. ${dbSteps}번 반복하면 ${dbN}이 되고, <code>n &lt;= 20</code> 검사가 거짓이 되어 반복문이 끝납니다. <code>n</code>이 20보다 큰 상태로 본문이 실행되는 일은 없지만, <code>n</code> 자체는 그보다 커질 수 있습니다. 검사는 각 패스의 맨 앞에서만 일어나기 때문입니다.</p>
      <p>패스마다 조건이 거짓이 되는 쪽으로 나아가야 합니다. 본문에서 <code>n</code>을 바꾸는 것이 없으면 반복문은 끝나지 않는데, 이를 <b>무한 반복</b>이라고 합니다(실행 중인 프로그램은 Ctrl-C로 멈춥니다). 조건이 처음부터 거짓이면 본문은 한 번도 실행되지 않습니다.</p>
      <p>패스 횟수를 미리 알 수 없을 때 <code>while</code>을 씁니다. 사용자가 “quit”을 입력할 때까지, 값이 충분히 가까워질 때까지, 자릿수가 다 떨어질 때까지 같은 경우입니다.</p>`,
    cam: cam('doubling', -0.4, 0.5), lit: 'doublingF', look: {}, scene: 'doubling',
    fig: "20을 넘을 때까지 두 배로",
  },
  {
    kicker: '2.4', title: "for 반복문과 range", sub: "항목마다 한 번씩",
    body: `
      <p class="lede"><code>for</code> 반복문은 시퀀스의 항목마다 본문을 한 번씩 실행하며, 반복 변수를 차례로 각 항목에 바인딩합니다. <code>range</code>는 반복할 정수 시퀀스를 만듭니다.</p>
      ${pre(T.ranges.code)}
      ${outPre(T.ranges)}
      ${tbl(['call', 'counts'], [["<code>range(stop)</code>", "0, 1, 2, … stop 직전까지(stop은 포함하지 않음)"], ["<code>range(start, stop)</code>", "start, start + 1, … stop은 포함하지 않음"], ["<code>range(start, stop, step)</code>", "start, start + step, …, stop 직전에서 멈춤. step이 음수이면 거꾸로 센다"]])}
      <p>그림은 정수 위를 건너뜁니다. <code>stop</code>은 절대 포함되지 않으므로 <code>range(5)</code>는 0부터 4까지 정확히 5개의 값을 갖고, <code>range(a, b)</code>는 <code>b - a</code>개를 갖습니다. ${code('range(2, 11, 3)')}은(는) 8에서 멈춥니다. 다음 값 11이 11보다 작지 않기 때문입니다. 증가량이 음수이면 <code>range(10, 0, -3)</code>은 0보다 큰 동안 거꾸로 셉니다.</p>
      ${pre(T.chars.code)}
      ${outPre(T.chars)}
      <p>문자열도 시퀀스입니다. <code>for ch in "abc"</code>는 문자를 차례로 가져옵니다. 패스 횟수를 알 때(각 항목마다, 또는 <i>n</i>번)에는 <code>for</code>를, 모를 때는 <code>while</code>을 쓰세요.</p>`,
    cam: cam('ranges', 0, 0.8), lit: 'ints', look: {}, scene: 'ranges',
    fig: 'range(start, stop, step)',
  },
  {
    kicker: '2.5', title: "누적하기", sub: "패스마다 쌓아 가는 합계와 개수",
    body: `
      <p class="lede">많은 반복문은 답을 쌓아 갑니다. 반복문 앞에서 이름을 하나 정해 두고(<b>누적 변수</b>), 패스마다 갱신하고, 반복문이 끝난 뒤에 씁니다.</p>
      ${pre(T.accum.code)}
      ${outPre(T.accum)}
      <p><code>total</code>과 <code>count</code>는 0에서 시작합니다. 반복문은 <code>k</code> = 1부터 5까지 돌고, <code>if</code>는 홀수만 통과시킵니다. 그래서 <code>total</code>은 ${acSeq.slice(0, -1).join(', ')}, 그다음 ${acTotal}(${acKs.join(' + ')})이 되고 <code>count</code>는 ${acCount}이(가) 됩니다. 그림은 이름이 바뀌는 순간마다 그 변화를 보여 줍니다.</p>
      <p>이 패턴은 세 부분으로 되어 있고, 실수마다 대표적인 증상이 있습니다. 반복문 앞에서 누적 변수를 정하는 것을 잊으면 첫 <code>+=</code>에서 NameError가 일어납니다. 반복문 <i>안에서</i> 정하면 패스마다 다시 시작됩니다. 반복문 안에서 출력하면 답 대신 중간 합계가 모두 나옵니다.</p>
      <p>시작값은 연산에 맞게 정합니다. 합계나 개수는 0, 곱은 1, 문자열을 만들 때는 <code>""</code>, 최댓값은 첫 번째 항목(또는 <code>None</code>)입니다.</p>`,
    cam: cam('accum', -0.4, 0.5), lit: 'accumF', look: {}, scene: 'accum',
    fig: "합계와 홀수의 개수",
  },
  {
    kicker: '2.6', title: "중첩 반복문", sub: "반복문 안의 반복문",
    body: `
      <p class="lede">반복문의 본문 안에 또 다른 반복문이 들어갈 수 있습니다. 안쪽 반복문은 바깥쪽 반복문이 한 번 돌 때마다 자기 패스를 전부 실행합니다.</p>
      ${pre(T.nested.code)}
      ${outPre(T.nested)}
      <p>바깥 반복문은 <code>row</code>를 1, 2, 3으로 정합니다. 각각에 대해 <code>line</code>은 빈 문자열로 시작하고, 안쪽 반복문이 패스마다 별을 하나씩 더해 모두 <code>row</code>번 더한 뒤 그 줄을 출력합니다. 안쪽 range가 바깥 변수에 따라 달라지므로 삼각형이 만들어지고, 안쪽 본문은 모두 합쳐 ${rows.join(' + ')} = ${passes(T.nested, 3)}번 실행됩니다.</p>
      <p>범위가 고정되어 있으면 횟수가 곱해집니다. 10번 도는 바깥 반복문 안에 10번 도는 안쪽 반복문이 있으면 안쪽 본문이 100번 실행됩니다. 이 곱 때문에 큰 데이터에서는 중첩 반복문이 느립니다(7장).</p>
      <p>들여쓰기는 줄이 어느 반복문에 속하는지 보여 줍니다. <code>print(line)</code>은 바깥 반복문의 본문에는 있지만 안쪽 반복문에는 없으므로, 행마다 한 번씩 실행됩니다.</p>`,
    cam: cam('nested', -0.4, 0.5), lit: 'nestedC', look: {}, scene: 'nested',
    fig: "행마다 도는 안쪽 반복문",
  },
  {
    kicker: '2.7', title: "break와 continue", sub: "반복문을 일찍 빠져나오기",
    body: `
      <p class="lede"><code>continue</code>는 현재 패스의 나머지를 건너뛰고 다음 패스로 갑니다. <code>break</code>는 반복문을 즉시 빠져나갑니다.</p>
      ${pre(T.jump.code)}
      ${outPre(T.jump)}
      <p><code>while True</code>는 저절로 멈추지 않으므로 <code>break</code>가 유일한 출구입니다. ${j0 + 1}은(는) 홀수이지만 7의 배수가 아닙니다. ${j0 + 2}은(는) 짝수이므로 <code>continue</code>가 그 아래 검사를 건너뜁니다. ${outLines(T.jump)[0]}은(는) 홀수이면서 7의 배수이므로 <code>break</code>가 반복문을 끝냅니다. 파이썬은 반복문 다음의 첫 줄로 갑니다.</p>
      ${pre(T.forelse.code)}
      ${outPre(T.forelse)}
      <p>반복문에는 <code>else</code> 블록을 둘 수 있으며, 반복문이 <code>break</code> 없이 끝났을 때만 실행됩니다. 여기서는 2부터 6까지의 어떤 약수도 7을 나누지 못하고 반복문이 다 돌아, <code>else</code>가 7이 소수라고 알려 줍니다. <code>break</code>와 <code>continue</code>는 자신이 들어 있는 가장 안쪽 반복문에만 영향을 줍니다.</p>`,
    cam: cam('jump', -0.4, 0.5), lit: 'jumpF', look: {}, scene: 'jump',
    fig: "건너뛰고, 멈추기",
  },
];

const la = s => M.ladderAt(M.U(s, 'ladder')), ra = s => M.rangeAt(M.U(s, 'ranges'));
export const PLATES = {
  ...['digits', 'bools', 'doubling', 'accum', 'nested', 'jump'].reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {}),
  rungs: { text: "순서대로 검사하는 조건들. 처음으로 참인 조건이 결정하고, 나머지는 검사하지 않는다.", facts: s => [['score', la(s).s], ["처음 참인 것", la(s).r < M.CUTS.length ? `score >= ${M.CUTS[la(s).r][0]}` : "없음: else"]] },
  links: { text: "검사가 거짓이면 다음 검사로 넘어가고, 참이면 그 블록이 실행되고 체인이 끝난다.", facts: () => [['tests', M.CUTS.length], ['blocks', M.CUTS.length + 1]] },
  grades: { text: "네 개의 블록. 어떤 점수든 정확히 하나만 실행된다.", facts: () => M.SCORES.map(s => [`score ${s}`, `"${M.gradeOf(s)}"`]) },
  score: { text: "등급을 매기는 점수. 처음 참인 조건까지 떨어진다.", facts: s => [['score', la(s).s], ['grade', `"${la(s).g}"`]] },
  ints: { text: "range가 따라 세는 0부터 12까지의 정수.", facts: s => [['call', ra(s).R.call], ['values', ra(s).R.vals.join(', ')]] },
  steps: { text: "각 단계는 마지막 값에 step을 더한다. step이 양수이면 앞으로, 음수이면 뒤로 간다.", facts: s => [['start', ra(s).R.start], ['step', ra(s).R.step]] },
  stop: { text: "stop: range는 여기에 닿기 전에 끝나므로 stop은 값에 들어가지 않는다.", facts: s => [['stop', ra(s).R.stop], ['count', ra(s).R.vals.length]] },
};
