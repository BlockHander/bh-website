// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { PYTHON } from './traces.js';
import { esc, code, pre, outPre, tbl, outLines, memPlates, errText, valueOf } from '../run.js';

const cam = (scene, dx = 0, dy = 0.3, dist = 28, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T, F = M.FLOOR, L = M.FL;
const val = (t, n) => valueOf(t.steps.at(-1), n);
const [a17, m17] = F.rows;
const arPrec = outLines(T.arith)[4], [ar6, ar1] = outLines(T.arith2)[0].split(' '), [neg, tower] = outLines(T.arith2)[1].split(' '), flApprox = outLines(T.arith2)[2];
const [flSum, flEq, flClose, flRound, flBig] = outLines(T.floats);
const [stLen, , , stCat] = outLines(T.strings);
const [, inCat, inAdd] = outLines(T.input), typed = val(T.input, 'age').slice(1, -1);
const fmt = outLines(T.format);
const [cv16, cv169, cvNeg] = outLines(T.convert)[0].split(' '), [cvF, cvS] = outLines(T.convert)[1].split(' ');
const specs = T.fspecs.code.map((l, i) => [l.slice(7, -2), outLines(T.fspecs)[i]]);

export const PAGES = [
  {
    kicker: "1장", title: "값, 이름, 자료형", sub: "프로그램이 다루는 것",
    body: `
      <p class="lede">프로그램은 숫자, 텍스트, 참과 거짓 같은 <b>값</b>을 다룹니다. 파이썬에서 모든 값은 타입을 가진 <b>객체</b>이고, <b>이름</b>(변수)은 객체를 가리킵니다.</p>
      ${pre(T.names.code, ['', "best는 같은 42를 가리킨다", "새 객체 43. best는 그대로", '', "이름 두 개, 문자열 하나"])}
      <p>그림은 이 줄들을 실행합니다. ${code("score = 42")}은(는) 정수 객체 42를 만들고 이름 ${code('score')}을(를) 거기에 바인딩합니다. ${code("best = score")}은(는) 두 번째 이름을 <i>같은</i> 객체에 바인딩합니다. 아무것도 복사되지 않습니다. ${code("score = score + 1")}은(는) 새 객체 ${val(T.names, 'score')}을(를) 계산해 ${code('score')}이(가) 그것을 가리키게 하며, ${code('best')}은(는) 여전히 ${val(T.names, 'best')}을(를) 가리킵니다.</p>
      <p>이것이 파이썬에서 <code>=</code>의 뜻입니다. <b>대입은 이름을 객체에 바인딩합니다.</b> 객체를 바꾸지는 않습니다. 정수와 문자열은 아예 바꿀 수 없어서(<b>불변</b>) 이들에게는 그 차이가 잘 드러나지 않습니다. 리스트(4장)에서는 중요합니다. 한 리스트에 이름이 둘이면 서로의 변경이 보입니다.</p>
      <p>이름은 글자, 숫자, 밑줄로 이루어지며 숫자로 시작할 수 없고, 대소문자를 구분합니다(${code('score')}와 ${code("점수")}은 서로 다른 이름입니다). 파이썬의 키워드(${code('if')}, ${code('for')}, ${code('def')}, ${code("참")} …)는 이름으로 쓸 수 없습니다. 관례상 이름은 밑줄을 쓴 소문자로 짓습니다. ${code('next_year')}.</p>
      <p>이것은 대학 첫 프로그래밍 수업(흔히 CS1이라고 부릅니다)을 파이썬 3으로 다루는 일곱 장 중 첫 장입니다. 값과 타입, 결정과 반복, 함수, 리스트, 딕셔너리와 파일, 클래스와 예외, 탐색과 정렬을 다룹니다. 이 쪽의 모든 프로그램은 파이썬 ${PYTHON}에서 실행되었고, 그림은 그 실행을 다시 보여 줍니다.</p>`,
    cam: cam('names', 0.4, 1.6, 22), lit: 'namesR', look: {}, scene: 'names',
    fig: "이름과 객체",
  },
  {
    kicker: '1.1', title: "프로그램과 오류", sub: "인터프리터는 한 번에 한 줄씩 실행한다",
    body: `
      <p class="lede">파이썬 프로그램은 <b>문장</b>으로 이루어진 텍스트 파일입니다. <b>인터프리터</b>(표준인 CPython)는 파일 전체를 읽어 바이트코드로 번역한 뒤, 문장을 위에서 아래로 차례로 실행합니다.</p>
      <p>코드는 인터프리터에 한 줄씩 입력할 수도 있고(<code>&gt;&gt;&gt;</code> 프롬프트가 있는 <b>대화형 셸</b>), <code>.py</code> 파일로 저장해 통째로 실행할 수도 있습니다. 한 줄에서 <code>#</code> 뒤의 내용은 사람을 위한 <b>주석</b>이며 파이썬은 무시합니다.</p>
      <p>프로그램은 세 가지 방식으로 잘못됩니다.</p>
      ${pre(T.syntax.code, ['', "빠진 :"])}
      <p><b>구문 오류</b>는 언어의 규칙을 어긴 것입니다. 파이썬은 아무것도 실행하기 전에 파일을 읽는 동안 이를 찾아냅니다. 이 프로그램은 ${T.syntax.err.line + 1}번째 줄에서 ${code(T.syntax.err.type)}(으)로 멈추고, 첫 줄조차 출력되지 않습니다.</p>
      ${pre(T.crash.code)}
      ${outPre(T.crash)}
      <p><b>실행 중 오류</b>(<b>예외</b>)는 프로그램이 실행되는 동안 일어납니다. 그림이 이 프로그램을 실행합니다. ${T.crash.err.line + 1}번째 줄 앞의 줄들은 실행되어 출력되고, 0으로 나누면 ${code(T.crash.err.type)}이(가) 일어나 프로그램이 줄과 오류를 알려 주는 <b>트레이스백</b>과 함께 멈춥니다. ${T.crash.code.length}번째 줄은 실행되지 않습니다. (예외를 대신 잡는 방법은 6장에서 다룹니다.)</p>
      ${pre(T.logic.code)}
      ${outPre(T.logic)}
      <p><b>논리 오류</b>는 불평 없이 실행되지만 틀린 답을 줍니다. 7과 8의 평균은 7.5이지 ${outLines(T.logic)[0]}이(가) 아닙니다. 나눗셈이 덧셈보다 먼저이므로(1.3쪽) 이 프로그램은 7 + 4.0을 계산했습니다. 논리 오류는 답을 아는 입력으로 프로그램을 실행해 보는 <b>테스트</b>로만 찾을 수 있습니다.</p>`,
    cam: cam('crash', 0, 0.6), lit: 'crashC', look: {}, scene: 'crash',
    fig: "예외가 실행을 멈춘다",
  },
  {
    kicker: '1.2', title: "타입", sub: "int, float, str, bool, None",
    body: `
      <p class="lede">모든 객체에는 <b>타입</b>이 있으며, 타입이 그 객체가 담을 수 있는 값과 그것으로 할 수 있는 일을 정합니다. <code>type(x)</code>가 그 이름을 알려 줍니다.</p>
      ${tbl(['type', 'values', 'examples'], [["<code>int</code>", "크기 제한이 없는 정수", '<code>7</code>, <code>-40</code>, <code>0</code>'], ["<code>float</code>", "소수 부분이 있는 숫자", "<code>7.0</code>, <code>2.5</code>, <code>1e-9</code>"], ["<code>str</code>", "텍스트: 문자의 시퀀스", "<code>\"7\"</code>, <code>'Ada'</code>, <code>\"\"</code>"], ["<code>bool</code>", "참/거짓 값", "<code>True</code>, <code>False</code>"], ["<code>NoneType</code>", "“없음”을 뜻하는 단 하나의 값", "<code>None</code>"]])}
      ${pre(T.types.code)}
      ${outPre(T.types)}
      <p>이름에는 자기만의 타입이 없고, 이름이 가리키는 객체에 있습니다. 파이썬은 <b>동적 타입</b> 언어입니다. 같은 이름이 지금은 정수를, 나중에는 문자열을 가리킬 수 있고, 타입 오류는 받은 타입을 다룰 수 없는 줄이 실행될 때에야 나타납니다.</p>
      <p><code>n == x</code>는 값을 비교합니다. 정수 7은 실수 7.0과 같으므로 <code>ok</code>는 ${val(T.types, 'ok')}입니다. 하지만 문자열은 숫자와 절대 같지 않으므로 <code>s == n</code>은 ${outLines(T.types)[2]}입니다. <code>"7"</code>은 우연히 숫자처럼 보이는 텍스트입니다.</p>
      <p>지금부터 그림은 대부분의 도표처럼 작은 값(숫자, 문자열, <code>True</code>, <code>None</code>)을 그것을 가리키는 이름의 상자 안에 바로 적습니다. 리스트처럼 바뀔 수 있는 객체는 따로 상자와 화살표를 갖습니다.</p>`,
    cam: cam('types', 0, 0.6), lit: 'typesF', look: {}, scene: 'types',
    fig: "값 다섯 개, 타입 네 개",
  },
  {
    kicker: '1.3', title: "산술", sub: '/, //, % and **',
    body: `
      <p class="lede">파이썬에는 산술 연산자가 일곱 개 있습니다. <code>+</code>, <code>-</code>, <code>*</code>, <code>/</code>(나눗셈), <code>//</code>(몫 나눗셈), <code>%</code>(나머지), <code>**</code>(거듭제곱)입니다.</p>
      ${pre(T.arith.code)}
      ${outPre(T.arith)}
      <p><code>/</code>는 <code>6 / 3</code>(${ar6})처럼 딱 나누어떨어져도 항상 실수를 줍니다. <code>//</code>는 온전한 건너뛰기 횟수를 세어 ${code(`17 // 5`)}은(는) ${a17.q}이고, <code>%</code>는 남은 것을 주어 ${a17.r}입니다. 둘은 언제나 <code>(a // b) * b + a % b == a</code>를 만족합니다.</p>
      <p>그림은 수직선 위를 건너뜁니다. 몫 나눗셈은 0 쪽이 아니라 음의 무한대 쪽으로 <b>내림</b>합니다. ${code('-17 // 5')}은(는) ${m17.q}입니다(왼쪽으로 5씩 네 번 건너뛰면 −17을 지나 −20에 닿습니다). 나머지는 ${m17.r}로, −17로 다시 올라오는 길입니다. Java와 C는 여기서 ${F.trunc}을(를) 주지만, 파이썬은 나머지의 부호를 나누는 수의 부호와 같게 유지합니다.</p>
      <p><b>우선순위</b>는 <code>**</code>가 먼저이고, 그다음 <code>*</code> <code>/</code> <code>//</code> <code>%</code>, 그다음 <code>+</code> <code>-</code>입니다. 같은 것끼리는 왼쪽에서 오른쪽으로 계산하지만 <code>**</code>만은 오른쪽에서 왼쪽입니다(<code>2 ** 3 ** 2</code>는 2<sup>9</sup> = ${tower}). 그래서 ${code('2 + 3 * 4 ** 2')}은(는) 2 + 3 × 16 = ${arPrec}입니다. 괄호는 이 모두를 덮어씁니다. <code>-</code> 부호는 <code>**</code>보다 결합이 느슨하므로 <code>-2 ** 2</code>는 ${neg.replace('-', '−')}입니다.</p>
      <p>정수와 실수를 함께 쓰면 실수가 됩니다(<code>1 + 2.0</code>은 ${ar1}). <code>x += 1</code>은 <code>x = x + 1</code>의 줄임이며, <code>-=</code>, <code>*=</code>, <code>/=</code>, <code>//=</code>, <code>%=</code>, <code>**=</code>도 마찬가지입니다.</p>`,
    cam: cam('floor', 0, 0.4), lit: 'rem', look: {}, scene: 'floor',
    fig: "몫 나눗셈",
  },
  {
    kicker: '1.4', title: "실수와 정수", sub: "가깝지만 정확하지는 않다, 그리고 정확하다",
    body: `
      <p class="lede"><b>실수</b>(float)는 이진 분수(IEEE 754 double)로 64비트에 저장되며, 유효 숫자는 약 15~17자리입니다. 0.1처럼 대부분의 십진 분수는 정확한 이진 형태가 없어서, 실수는 가장 가까운 값이 됩니다.</p>
      ${pre(T.floats.code)}
      ${outPre(T.floats)}
      <p>그림은 수직선에서 0.1과 0.2를 더한 뒤 합이 떨어지는 곳을 확대합니다. 0.3 근처에서 double 값들은 서로 2<sup>${L.gapExp}</sup> ≈ ${L.gap.toPrecision(3)}만큼 떨어져 있습니다. 실수 0.3은 그 둘 사이에 있으며 아래쪽 값 ${M.exact(L.near, 20)}…로 저장됩니다. 0.1과 0.2의 반올림 오차가 합을 ${L.isNext ? "바로 다음 값" : 'other'} 값 ${M.exact(L.sum, 20)}…으로 옮기고, 이것이 ${flSum}(으)로 출력됩니다.</p>
      <p>그래서 ${code('0.1 + 0.2 == 0.3')}은(는) ${flEq}입니다. 실수를 <code>==</code>로 검사하지 마세요. 가까운지 검사하고(${code("abs(total - 0.3) < 1e-9")}은(는) ${flClose}이며, <code>math.isclose(total, 0.3)</code>도 그렇습니다), 반올림은 표시할 때만 하세요. ${code('round(total, 2)')}은(는) ${flRound}을(를) 줍니다. (<code>round</code>는 정확히 절반인 값을 짝수 쪽 이웃으로 보냅니다. <code>round(2.5)</code>, <code>round(3.5)</code>, <code>round(-2.5)</code>는 ${outLines(T.rounding)[0].split(' ').map(v => v.replace('-', '−')).join(', ')}입니다.)</p>
      <p>정수에는 그런 한계가 없습니다. 파이썬은 자릿수가 아무리 많아도 모든 자릿수를 유지합니다. ${code('2 ** 100')}은(는) 정확히 ${flBig}입니다. (실수는 가까워질 수만 있습니다. <code>2.0 ** 100</code>은 ${code(flApprox)}(으)로 출력되며, 그 ${flBig.length}자리 중 ${flApprox.split('e')[0].replace('.', '').length}자리만 맞습니다.)</p>`,
    cam: cam('floats', 0, 0.2), lit: 'grid', look: {}, scene: 'floats',
    fig: "0.1 + 0.2, 확대한 모습",
  },
  {
    kicker: '1.5', title: "줄", sub: "문자가 순서대로 있고, 양쪽 끝에서 인덱스를 셀 수 있다",
    body: `
      <p class="lede"><b>문자열</b>(<code>str</code>)은 작은따옴표나 큰따옴표로 쓰는 문자의 시퀀스입니다. <code>'Ada'</code>와 <code>"Ada"</code>는 같은 문자열입니다.</p>
      ${pre(T.strings.code)}
      ${outPre(T.strings)}
      <p><code>len(word)</code>는 문자의 개수 ${stLen}입니다. 각 문자에는 앞에서부터 0으로 센 <b>인덱스</b>가 있으므로 마지막 문자는 <code>len(word) - 1</code>에 있습니다. 음수 인덱스는 뒤에서부터 셉니다. <code>word[-1]</code>은 마지막 문자입니다. <code>word[i]</code>는 문자 하나로 된 새 문자열을 줍니다(파이썬에는 별도의 문자 타입이 없습니다).</p>
      <p><code>+</code>는 두 문자열을 잇고(<b>연결</b>), <code>*</code>는 문자열을 되풀이합니다. ${code("word + \"!\" * 3")}은(는) ${stCat}입니다(산술처럼 <code>*</code>가 먼저입니다). 문자열과 숫자를 <code>+</code>로 섞으면 오류입니다. <code>"Age: " + 16</code>은 <code>TypeError</code>를 일으키므로, <code>str(16)</code>으로 먼저 변환하세요.</p>
      <p>문자열은 <b>불변</b>입니다. 어떤 연산도 문자열 객체를 바꾸지 못합니다. 마지막 줄이 그렇게 시도하자 파이썬이 거부합니다. <i>${esc(errText(T.strings))}</i>. 모든 문자열 연산(4장에 훨씬 많습니다)은 대신 새 문자열을 만듭니다. <code>word[6]</code>처럼 끝을 넘는 인덱스는 <code>IndexError</code>를 일으킵니다.</p>`,
    cam: cam('tiles', 0, 0.4), lit: 'chars', look: {}, scene: 'tiles',
    fig: "양쪽 끝에서 센 인덱스",
  },
  {
    kicker: '1.6', title: "입력과 변환", sub: "input()은 항상 문자열을 준다",
    body: `
      <p class="lede"><code>input(prompt)</code>는 프롬프트를 출력하고, 사용자가 한 줄을 입력하고 Enter를 누를 때까지 기다린 뒤, 입력한 내용을 줄바꿈 없이 <b>문자열</b>로 반환합니다.</p>
      ${pre(T.input.code)}
      <p>사용자가 ${code(typed)}을(를) 입력했습니다.</p>
      ${outPre(T.input)}
      <p><code>age</code>는 숫자가 아니라 문자열 ${val(T.input, 'age')}을(를) 가리키므로 <code>age + "1"</code>은 두 문자열을 이어 ${inCat}이(가) 됩니다. 산술을 하려면 먼저 변환하세요. <code>int(age)</code>는 정수 ${typed}이고, ${code("int(age) + 1")}은(는) ${inAdd}입니다.</p>
      ${tbl(['call', 'gives', 'example'], [["<code>int(x)</code>", "int 값", `<code>int("16")</code>은 ${cv16}, <code>int(16.9)</code>는 ${cv169}, <code>int(-16.9)</code>는 ${cvNeg.replace('-', '−')}(소수 부분을 버림)`], ["<code>float(x)</code>", "실수", `<code>float("2.5")</code>는 ${cvF}`], ["<code>str(x)</code>", "문자열", `<code>str(16)</code>은 <code>${esc(cvS)}</code>`]])}
      <p>요청한 숫자처럼 보이지 않는 문자열은 변환할 수 없습니다. <code>int("16.5")</code>와 <code>int("sixteen")</code>은 <code>ValueError</code>를 일으킵니다. 실제 프로그램은 사용자가 입력한 내용을 검사하거나 오류를 잡습니다(6장).</p>`,
    cam: cam('input', 0, 0.6), lit: 'inputC', look: {}, scene: 'input',
    fig: "input()이 반환하는 것",
  },
  {
    kicker: '1.7', title: "출력과 f-문자열", sub: "sep, end, 서식 지정",
    body: `
      <p class="lede"><code>print</code>는 인자를 콘솔에 쓰되, 사이에 공백 하나를 넣고 끝에 줄바꿈을 붙입니다. <code>sep=</code>와 <code>end=</code>가 이 둘을 바꿉니다.</p>
      ${pre(T.format.code)}
      ${outPre(T.format)}
      <p>${code('print(name, score)')}은(는) 사이에 공백 하나를 넣습니다. ${code("sep=\" | \"")}을(를) 쓰면 그 문자열이 대신 사이에 들어갑니다. ${code("end=\" \"")}은(는) 줄을 줄바꿈 대신 공백으로 끝내므로 다음 <code>print</code>가 같은 줄에서 이어집니다. ${fmt[2]}.</p>
      <p><b>f-문자열</b>은 여는 따옴표 앞에 <code>f</code>가 붙은 문자열로, 중괄호 안 각 식의 값을 텍스트에 넣습니다. 콜론 뒤에는 <b>서식 지정</b>이 옵니다. <code>.1f</code>는 실수를 소수점 아래 한 자리로 반올림해 보여 주므로 ${val(T.format, 'score')}은(는) ${fmt[3].split(' ').at(-1)}(으)로 표시됩니다.</p>
      ${tbl(['f-string', 'gives'], specs.map(([f, o]) => [code(f), `<code>${esc(o).replace(/ /g, '&nbsp;')}</code>`]))}
      <p><code>.3f</code>는 소수점 아래 세 자리, <code>,</code>는 천 단위마다 쉼표, <code>.0%</code>는 100을 곱한 백분율, <code>5d</code>는 너비 5칸에 오른쪽으로 맞춘 정수입니다.</p>`,
    cam: cam('format', 0, 0.6), lit: 'formatC', look: {}, scene: 'format',
    fig: "콘솔",
  },
];

const fl = s => M.floorAt(M.U(s, 'floor')), ft = s => M.floatsAt(M.U(s, 'floats')), ti = s => M.tilesAt(M.U(s, 'tiles'));
export const PLATES = {
  ...memPlates('names', T.names, M.U), ...memPlates('crash', T.crash, M.U), ...memPlates('types', T.types, M.U),
  ...memPlates('input', T.input, M.U), ...memPlates('format', T.format, M.U),
  line: { text: "수직선 위의 정수. 다섯 번째마다 번호가 붙어 있다.", facts: () => [['b', F.b]] },
  hops: { text: `a // b는 0에서 a를 향해 b만큼 온전히 건너뛴 횟수를 세고, a를 넘지 않는 마지막 칸에서 멈춘다. a가 음수이면 정수 부분보다 한 칸 더 간 것이다. 몫 나눗셈은 내림한다.`, facts: s => [[`${fl(s).R.a} // ${F.b}`, fl(s).R.q]] },
  hopper: { text: "세고 있는 건너뛰기.", facts: s => [["지금까지 건너뛴 횟수", Math.floor(fl(s).hops)]] },
  rem: { text: "a % b: 마지막으로 온전히 건너뛴 곳에서 a까지의 거리. b가 양수이면 절대 음수가 아니다.", facts: () => F.rows.map(R => [`${R.a} % ${F.b}`, R.r]) },
  target: { text: "a, 나누어지는 수.", facts: s => [['a', fl(s).R.a]] },
  ruler: { text: "0부터 0.5까지의 수직선.", facts: () => [['0.1 + 0.2', L.sum]] },
  operands: { text: "0.1과 0.2. 각각 가장 가까운 double 값으로 저장되며 어느 쪽도 정확하지 않다.", facts: () => [["0.1은 이렇게 저장된다", M.exact(L.a, 22) + '…'], ["0.2는 이렇게 저장된다", M.exact(L.b, 22) + '…']] },
  grid: { text: `0.3 근처의 double 값을 확대한 모습. 각 값은 2의 거듭제곱을 분모로 하는 분수이며, 서로 2^${L.gapExp}만큼 떨어져 있고 그 사이에는 아무것도 없다.`, facts: () => L.grid.map((v, i) => [['below', "0.3은 이렇게 저장된다", '0.1 + 0.2', 'above'][i], M.exact(v, 20) + '…']) },
  truth: { text: `실수 0.3은 아래쪽 double에서 위쪽 double까지의 ${Math.round(L.truthAt * 100)}% 지점에 있으므로 아래쪽 값으로 반올림된다.`, facts: s => [['shown', ft(s).zoom > 0.5 ? 'yes' : "아직"]] },
  chars: { text: `문자열 "${M.WORD}": 문자 ${M.WORD.length}개, 앞에서부터 인덱스 0부터 ${M.WORD.length - 1}까지, 뒤에서부터 −1부터 −${M.WORD.length}까지.`, facts: () => [...M.WORD].map((c, i) => [`[${i}] 또는 [${i - M.WORD.length}]`, c]) },
  pointer: { text: "인덱싱은 문자 하나를 읽어 길이 1인 새 문자열로 반환한다.", facts: s => [['expression', esc(ti(s).L.code)], ['value', esc(ti(s).L.res)]] },
  assign: { text: "문자열은 불변이다. 인덱스에 대입하면 TypeError이다. 대신 \"J\" + word[1:]처럼 새 문자열을 만들어야 한다.", facts: () => [['error', esc(errText(T.strings))]] },
};
