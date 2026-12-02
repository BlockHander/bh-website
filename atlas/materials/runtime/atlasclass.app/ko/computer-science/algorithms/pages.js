// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program, output and count comes from model.js, which runs the programs' own text.
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// a program as the exam sets it; hl: line indices to set in red
const pre = (lines, hl = []) => `<pre class="code">${lines.map((l, i) => hl.includes(i) ? `<span class="r">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const c = s => `<code>${esc(s)}</code>`;
const out = S => c(S.text);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (key, dx, dy, dist, az = -6, el = 6) => ({ target: [ST[key] + dx, dy, 0], az, el, dist });
const at = (S, key) => s => M.play(S, M.T(s, key));
const lineNo = st => st.line >= 0 ? `line ${st.line + 1}` : 'finished';
const val = v => v === undefined ? '—' : typeof v === 'string' ? `"${v}"` : M.show(v);
const R = M.ROBOT, R2 = M.ROBOT2, CL = M.CLOCK;
const goalSq = `열 ${R.goal[0] + 1}, 행 ${R.goal[1] + 1}`;
const EVEN_IF = ['IF(n MOD 2 = 0)', '{', "  even ← true", '}', 'ELSE', '{', "  even ← false", '}'], EVEN_B = ["even ← (n MOD 2 = 0)"];
const evens = [7, 10].map(n => [n, M.run(["n ← " + n, ...EVEN_IF]).vars.even, M.run(["n ← " + n, ...EVEN_B]).vars.even]);
const SEARCH = ["found ← false", "FOR EACH item IN aList", '{', '  IF(item = target)', '  {', "    found ← true", '  }', '}'];
const CONTRARY = ["PROCEDURE contrary(prog)", '{', '  IF(halts(prog, prog))', '  {', "    REPEAT UNTIL(false)", '    {', '    }', '  }', '}'];
const truth = [[true, true], [true, false], [false, true], [false, false]].map(([p, q]) => [p, q, ...["p AND q", "p OR q", "NOT p"].map(e => M.run([`p ← ${p}`, `q ← ${q}`, `r ← ${e}`]).vars.r)]);
const B0 = M.BOOLS, CN = M.CONDS;
const lastBin = M.BIN[M.BIN.length - 1];

export const PAGES = [
  {
    kicker: "3장", title: "알고리즘과 프로그래밍", sub: "시험의 의사 코드를 한 줄씩 실행",
    body: `
      <p class="lede"><b>알고리즘</b>은 특정한 일을 해내는 유한한 명령의 집합입니다. 프로그램은 컴퓨터가 수행할 수 있도록 프로그래밍 언어로 쓴 알고리즘입니다.</p>
      <p>그림은 시험에서 쓰는 의사 코드로 프로그램을 실행합니다. 로봇(빨간 삼각형)은 왼쪽 아래 칸에서 오른쪽을 보고 출발해, ${goalSq}에 있는 파란 목표 칸에 도달해야 합니다. <code>GoalReached()</code>는 로봇이 목표 위에 있으면 <code>true</code>를 반환하는 프로시저이며, 시험 문제도 이런 프로시저를 이렇게 정의합니다.</p>
      ${pre(M.MAZE.lines)}
      <p>반복할 때마다 로봇은 앞 칸이 비어 있으면 앞으로 가고, 그렇지 않으면 왼쪽으로 돕니다. 목표를 ${M.MAZE_CHECKS}번 검사하고, ${M.MAZE_MOVES}칸 이동하며, ${M.MAZE_TURNS}번 회전합니다. 카드의 빨간 선이 지금 실행 중인 문장입니다.</p>
      <p>모든 알고리즘은 세 가지로 만들어집니다. <b>순차</b>(단계를 순서대로), <b>선택</b>(<code>IF</code>: 조건에 따라 어느 단계가 실행될지 정해짐), <b>반복</b>(<code>REPEAT</code>: 단계를 다시 실행)입니다. 같은 알고리즘을 자연어, 도표, 의사 코드, 프로그래밍 언어로 쓸 수 있습니다.</p>
      <p>로봇의 명령은 시험 참고 자료에 나와 있습니다. <code>MOVE_FORWARD()</code>, <code>ROTATE_LEFT()</code>, <code>ROTATE_RIGHT()</code>(제자리에서 90°), 그리고 <code>CAN_MOVE(direction)</code>은 그쪽 칸(로봇이 보는 방향에서 왼쪽, 오른쪽, 앞, 뒤)이 비어 있으면 true입니다. 막힌 칸이나 격자 밖으로 가라고 하면 로봇은 제자리에 있고 프로그램이 멈춥니다.</p>
      <p>이 단원은 AP Computer Science Principles의 빅 아이디어 3으로, 시험에서 가장 큰 비중을 차지해 객관식 문항의 <b>30–35%</b>를 차지합니다. 여기서 쓰는 모든 문장이 담긴 참고 자료는 시험에서 제공됩니다.</p>
`,
    cam: cam('maze', -0.65, 0, 23), lit: 'robot', look: {}, scene: 'maze',
    fig: "반복문으로 움직이는 로봇",
  },
  {
    kicker: '3.1', title: "변수와 대입", sub: "값에 붙인 이름",
    body: `
      <p class="lede"><b>변수</b>는 프로그램 안에서 값을 담는 추상화입니다. 한 번에 값 하나를 저장하지만, 그 값이 여러 개를 담은 리스트일 수도 있습니다.</p>
      <p><b>대입 연산자</b> ${c('←')}는 변수가 나타내는 값을 바꿉니다. ${c("a ← expression")}는 식을 계산한 뒤 결과의 복사본을 <code>a</code>에 넣습니다. 변수는 가장 최근에 대입된 값을 가집니다.</p>
      ${pre(M.VARS.lines.slice(0, 4), [1])}
      <p>이 프로그램은 ${c(M.VARS.out[0])}을 표시합니다. 2번째 줄이 값 1을 <code>b</code>에 복사했으므로, 나중에 <code>a</code>를 바꿔도 <code>b</code>에는 영향이 없습니다.</p>
      <p>나머지 프로그램은 <code>a</code>와 <code>b</code>를 맞바꿉니다. 세 번째 변수가 필요합니다. ${c("a ← b")}만 하면 값이 저장되기 전에 <code>a</code>를 덮어쓰게 됩니다. 그래서 <code>temp</code>가 먼저 복사본을 보관합니다. 프로그램 전체는 ${out(M.VARS)}을 표시합니다.</p>
      <p>프로그래밍 언어는 데이터의 <b>자료형</b>을 제공합니다. 수, 불, 문자열, 리스트입니다. 어떤 값은 한 자료형이 다른 것보다 잘 맞습니다. 개수는 수로, 예·아니요 설정은 불로, 우편번호는 문자열로 나타냅니다(더하는 일이 없고 0으로 시작할 수 있기 때문입니다).</p>
      <p><code>score</code>나 <code>canVote</code> 같은 <b>의미 있는 이름</b>은 <code>x</code>보다 코드를 읽기 쉽게 하고 각 값이 무엇을 나타내는지 알려 줍니다.</p>
`,
    cam: cam('vars', 0, 0.2, 21), lit: 'cells', look: {}, scene: 'vars',
    fig: "대입은 값을 복사함",
  },
  {
    kicker: '3.2', title: "리스트와 데이터 추상화", sub: "하나의 이름 아래 여러 값",
    body: `
      <p class="lede"><b>리스트</b>는 <b>요소</b>를 순서대로 늘어놓은 것입니다. 각 요소에는 고유한 <b>인덱스</b>가 있으며, 시험에서는 첫 번째 요소의 인덱스가 1입니다.</p>
      ${pre(M.LIST.lines)}
      <p>${c(M.LIST.lines[0])}는 요소 네 개의 리스트를 만들고, ${c("aList ← []")}는 빈 리스트를 만듭니다. ${c(M.LIST.lines[1])}는 리스트의 <b>복사본</b>을 대입하므로, 나중에 <code>scores[1]</code>을 바꿔도 <code>copy</code>는 그대로입니다. 프로그램은 ${out(M.LIST)}를 표시합니다.</p>
      <p>인덱스는 1부터 리스트의 길이까지입니다. 그 밖의 인덱스는, 예를 들어 여기서 <code>scores[5]</code>는 오류입니다. 프로그램은 오류 메시지를 표시하고 멈춥니다.</p>
      <p><b>데이터 추상화</b>는 데이터 묶음에 이름을 붙여, 그것이 무엇인지(시험 점수의 리스트)와 어떻게 저장되는지의 구체적인 내용을 분리합니다. 리스트 <code>scores</code>로 쓴 프로그램은 점수가 네 개든 사백 개든 똑같이 작동하므로, 점수마다 변수를 따로 둔 프로그램보다 개발하고 유지하기 쉽습니다.</p>
      <p>리스트를 쓰면 관련된 여러 항목을 하나의 값으로 다룰 수 있고, 요소의 자료형이 서로 달라도 됩니다. 언어마다 리스트를 <b>배열</b> 등 다른 이름으로 부릅니다.</p>
      <p><b>문자열</b>은 문자를 순서대로 늘어놓은 것이며 같은 방식으로 인덱스를 매깁니다. <code>"data"</code>에서 인덱스 1의 문자는 <code>d</code>입니다.</p>
`,
    cam: cam('list', -0.2, 0, 22), lit: 'copy', look: {}, scene: 'list',
    fig: "리스트와 그 복사본",
  },
  {
    kicker: '3.3', title: "수학적 식", sub: "순차, 산술, MOD",
    body: `
      <p class="lede"><b>순차</b>는 알고리즘의 각 단계를 문장이 주어진 순서대로 수행하는 것입니다. <b>코드 문장</b>은 수행할 동작을 나타내는 프로그램 코드의 일부입니다.</p>
      <p><b>식</b>은 값, 변수, 값에 적용한 연산자, 또는 값을 반환하는 프로시저의 호출입니다. 각 식은 언어가 정한 연산 순서에 따라 하나의 값으로 계산됩니다.</p>
      <p>시험의 산술 연산자는 <code>+</code>, <code>-</code>, <code>*</code>, <code>/</code>, <code>MOD</code>입니다. 나눗셈은 정확한 결과를 줍니다. ${c(M.EXPR.lines[0].slice(8, -1))}은 ${c(M.EXPR.out[0])}입니다. <code>a MOD b</code>는 <code>a</code>를 <code>b</code>로 나눈 <b>나머지</b>입니다(<code>a</code> ≥ 0, <code>b</code> &gt; 0인 정수일 때).</p>
      <p>그림은 위치가 ${CL.b}개인 시계를 ${CL.a}단계 돕니다. 시계를 ${Math.floor(CL.a / CL.b)}바퀴 돌고 ${CL.a % CL.b}단계가 더 남습니다. ${CL.a} ÷ ${CL.b} = ${M.EXPR.out[0]}바퀴이고, 바늘은 ${M.EXPR.out[1]} = ${CL.a} MOD ${CL.b}에서 멈춥니다.</p>
      ${pre(M.EXPR.lines)}
      <p>연산 순서는 수학에서와 같고, <code>MOD</code>는 <code>*</code>, <code>/</code>와 같은 단계에서 왼쪽부터 계산합니다. 그래서 3번째 줄은 3 * 4 = 12, 12 MOD 5 = 2, 2 + 2 순서로 계산되어 ${c(M.EXPR.out[2])}을 표시합니다. 4번째 줄은 괄호 때문에 20 MOD 5가 되어 ${c(M.EXPR.out[3])}입니다. 프로그램은 ${out(M.EXPR)}을 표시합니다.</p>
      <p>코드는 컴퓨터뿐 아니라 사람도 읽습니다. 분명한 이름, 배치, 괄호가 있으면 알고리즘의 단계를 따라가기 쉽습니다.</p>
`,
    cam: cam('expr', 0, 0.1, 22), lit: 'clock', look: {}, scene: 'expr',
    fig: `위치 ${CL.b}개를 ${CL.a}단계 이동`,
  },
  {
    kicker: '3.4', title: "줄", sub: "연결과 부분 문자열",
    body: `
      <p class="lede"><b>문자열 연결</b>은 둘 이상의 문자열을 이어 붙여 새 문자열을 만드는 것입니다. <b>부분 문자열</b>은 기존 문자열의 일부입니다.</p>
      <p>시험 참고 자료에는 문자열 프로시저가 따로 없으므로, 문자열을 쓰는 문제는 사용하는 프로시저를 설명해 줍니다. 이 쪽에서는 그런 문제처럼 정의한 두 가지를 씁니다.</p>
      <ul><li><code>concat(str1, str2)</code>는 <code>str1</code> 뒤에 <code>str2</code>를 붙인 문자열 하나를 반환합니다.</li>
      <li><code>substring(str, start, length)</code>는 <code>length</code>개의 문자를, <code>str</code>에서 인덱스 <code>start</code>(첫 문자는 인덱스 1)부터 시작해 반환합니다.</li></ul>
      ${pre(M.STR.lines)}
      <p><code>word</code>는 ${c(val(M.STR.vars.word))}이(가) 됩니다. ${M.SUB.start}번째부터 ${M.SUB.start + M.SUB.len - 1}번째까지의 문자가 부분 문자열이며, 프로그램은 ${out(M.STR)}를 표시합니다.</p>
      <p>연결은 입력의 순서를 유지합니다. <code>concat(second, first)</code>는 ${c(val(M.run(["x ← concat(\"" + M.STR.vars.second + '", "' + M.STR.vars.first + '")']).vars.x))}이(가) 됩니다. 두 프로시저 모두 <code>first</code>, <code>second</code>, <code>word</code>를 바꾸지 않고 새 문자열을 반환합니다.</p>
`,
    cam: cam('str', -0.2, 0, 22), lit: 'tiles', look: {}, scene: 'str',
    fig: "이어 붙이고 다시 나눔",
  },
  {
    kicker: '3.5', title: "불 식", sub: "참 또는 거짓",
    body: `
      <p class="lede"><b>불</b> 값은 <code>true</code> 또는 <code>false</code>입니다.</p>
      <p><b>관계 연산자</b> <code>=</code>, <code>≠</code>, <code>&gt;</code>, <code>&lt;</code>, <code>≥</code>, <code>≤</code>는 두 변수, 식, 값을 비교해 불로 계산됩니다. <code>a = b</code>는 <code>true</code>이며, 이는 <code>a</code>와 <code>b</code>가 같을 때이고 아니면 <code>false</code>입니다.</p>
      <p><b>논리 연산자</b>는 불을 결합합니다. <code>NOT condition</code>은 조건이 거짓이면 참입니다. <code>condition1 AND condition2</code>는 둘 다 참일 때만 참입니다. <code>condition1 OR condition2</code>는 어느 하나라도, 또는 둘 다 참이면 참입니다. 각 피연산자는 불 식이거나 불 값 하나입니다.</p>
      ${tbl(["<code>p</code>", "<code>q</code>", "<code>p AND q</code>", "<code>p OR q</code>", "<code>NOT p</code>"], truth.map(r => r.map(v => `<code>${v}</code>`)))}
      <p>가상의 나라에서는 운전하려면 16세 이상, 투표하려면 18세 이상이어야 합니다. 그림은 나이 ${M.AGES.join(', ')}을(를) 검사합니다.</p>
      ${pre(M.BOOL_LINES)}
      <p>프로그램은 이들에 대해 ${B0.map(b => c(b.out)).join(', ')}을 표시합니다. ${B0.filter(b => b.out === 'true').map(b => b.age).join(' and ')}만 운전할 수 있지만 아직 투표할 수 없습니다. <code>INPUT()</code>은 사용자로부터 값을 받습니다.</p>
`,
    cam: cam('bool', 0.2, 0.2, 23), lit: 'gates', look: {}, scene: 'bool',
    fig: "비교를 논리식으로",
  },
  {
    kicker: '3.6–3.7', title: "조건문", sub: "IF, ELSE, 그리고 중첩",
    body: `
      <p class="lede"><b>선택</b>은 조건이 참인지 거짓인지에 따라 알고리즘의 어느 부분을 실행할지 정합니다.</p>
      <p><b>조건문</b>(if 문)은 순차적인 제어 흐름을 바꿉니다. ${c('IF(condition)')}는 조건이 <code>true</code>이면 그 블록을 실행하고, <code>false</code>이면 아무것도 하지 않습니다. <code>ELSE</code>가 있으면 조건이 참일 때 첫 번째 블록을, 아니면 두 번째 블록을 실행하며, 둘 중 정확히 하나만 실행됩니다.</p>
      <p><b>중첩 조건문</b>은 조건문 안에 있는 조건문입니다. 여기서 두 번째 <code>IF</code>는 첫 번째 조건이 거짓일 때만 실행됩니다.</p>
      ${pre(M.COND_LINES)}
      <p>그림은 ${CN.map(x => x.temp).join(', ')}을(를) 넣어 봅니다. ${CN[0].temp}은 30보다 크므로 ${c('"' + CN[0].out + '"')}이고, <code>ELSE</code>는 실행되지 않습니다. ${CN[1].temp}은 첫 번째 검사는 통과하지 못하고 두 번째는 통과하므로 ${c('"' + CN[1].out + '"')}입니다. ${CN[2].temp}은 둘 다 통과하지 못해 ${c('"' + CN[2].out + '"')}입니다.</p>
      <p>검사의 순서가 중요합니다. 입력마다 한 경로를 따라 한 단어를 표시합니다. 컴퓨터처럼 조건을 위에서 아래로 읽으면 결과를 알 수 있습니다.</p>
`,
    cam: cam('cond', -0.4, 0.3, 23), lit: 'temp', look: {}, scene: 'cond',
    fig: "값 하나, 경로 하나",
  },
  {
    kicker: '3.8', title: "반복", sub: "REPEAT n TIMES와 REPEAT UNTIL",
    body: `
      <p class="lede"><b>반복</b>은 알고리즘에서 되풀이되는 부분입니다. 정해진 횟수만큼, 또는 조건이 충족될 때까지 되풀이됩니다.</p>
      <p>반복 문장은 문장 블록을 0번 이상 되풀이해 순차적인 제어 흐름을 바꿉니다. ${c("REPEAT n TIMES")}는 블록을 <code>n</code>번 실행합니다. ${c("REPEAT UNTIL(condition)")}는 조건이 <code>true</code>가 될 때까지 블록을 계속 되풀이합니다.</p>
      ${pre(M.ITER.lines)}
      <p>첫 번째 반복은 <code>n</code>을 세 번 두 배로 만들고, 프로그램은 ${c(M.ITER.out[0])}을 표시합니다. 두 번째는 <code>n</code> &gt; ${M.ITER_LIMIT}가 될 때까지 계속 두 배로 만듭니다. 매번 반복하기 전에 조건을 검사하고, ${M.ITER.steps.filter(s => s.line === 8).length}번 더 반복한 뒤 ${c(M.ITER.out[1])}을 표시합니다.</p>
      <p><code>REPEAT UNTIL</code>에서는 조건을 매번 반복하기 <b>전에</b> 검사합니다. 시작할 때 이미 참이면 블록은 한 번도 실행되지 않습니다. 조건이 결코 참이 될 수 없으면(여기서 반복문이 <code>n</code>에 1을 곱한다면) 반복이 끝나지 않으며, 이를 <b>무한 반복문</b>이라 합니다.</p>
`,
    cam: cam('iter', -0.4, 0, 22), lit: 'nbar', look: {}, scene: 'iter',
    fig: "n이 두 배가 되는 과정과 멈춤선",
  },
  {
    kicker: '3.9', title: "알고리즘 개발", sub: "방법은 달라도 같은 일",
    body: `
      <p class="lede">알고리즘은 여러 가지 방식으로 쓰더라도 같은 일을 해낼 수 있습니다. 그리고 비슷해 보이는 알고리즘이 서로 다른 결과를 낼 수도 있습니다.</p>
      <p>그림은 알고리즘 두 개를 나란히 실행합니다. 문장은 같고 두 줄만 서로 바뀌었습니다. A는 더한 다음 표시하고, B는 표시한 다음 더합니다. A는 ${out(M.DEV_A)}을(를), B는 ${out(M.DEV_B)}을(를) 표시합니다.</p>
      <p>일부 조건문은 동치인 불 식으로 쓸 수 있고, 그 반대도 마찬가지입니다. 다음 둘은 모두 <code>even</code>에 <code>n</code>이 짝수인지 여부를 대입합니다.</p>
      ${pre(EVEN_IF)}
      ${pre(EVEN_B)}
      <p>(<code>n</code> = ${evens.map(([n, a, b]) => `${n}: 둘 다 <code>${a}</code>${a === b ? '' : " 및 <code>" + b + '</code>'}`).join('; for ')}.)</p>
      <p>같은 문제를 푸는 알고리즘을 서로 다르게 개발할 수 있습니다. 새 알고리즘은 아이디어에서, 기존 알고리즘을 결합해서, 또는 하나를 고쳐서 나올 수 있습니다. 알아 둘 만한 기존 알고리즘은 다음과 같습니다. 둘 이상의 수에서 최댓값이나 최솟값 찾기, 합이나 평균 계산하기, 한 정수가 다른 정수로 나누어떨어지는지 판단하기(<code>a MOD b = 0</code>), 로봇이 미로를 지나는 경로 찾기입니다.</p>
      <p>이미 올바른 기존 알고리즘을 바탕으로 만들면 개발과 테스트 시간이 줄고, 각 부분이 이미 작동한다고 알려져 있으므로 오류도 찾기 쉽습니다.</p>
`,
    cam: cam('dev', -0.3, 0.6, 22), lit: 'deva', look: {}, scene: 'dev',
    fig: "두 줄을 바꾸면 출력이 달라짐",
  },
  {
    kicker: '3.10', title: "리스트 연산", sub: "INSERT, APPEND, REMOVE, LENGTH",
    body: `
      <p class="lede">시험 참고 자료에는 소수의 리스트 연산이 나와 있습니다. INSERT와 REMOVE는 뒤에 있는 요소를 밀거나 당기므로 인덱스는 항상 틈 없이 1, 2, 3 … 으로 이어집니다.</p>
      ${tbl(['operation', "하는 일"], [
        [c('aList[i]'), "인덱스 <code>i</code>의 요소"],
        [c("x ← aList[i]"), "인덱스 <code>i</code>의 요소를 <code>x</code>에 대입함"],
        [c("aList[i] ← x"), "<code>x</code>를 인덱스 <code>i</code>의 요소에 대입함"],
        [c('INSERT(aList, i, value)'), "인덱스가 <code>i</code> 이상인 요소를 오른쪽으로 밀고 <code>value</code>를 <code>i</code>에 넣음. 길이 + 1"],
        [c('APPEND(aList, value)'), "<code>value</code>를 끝에 넣음. 길이 + 1"],
        [c('REMOVE(aList, i)'), "<code>i</code>의 요소를 제거하고 뒤의 요소를 왼쪽으로 당김. 길이 − 1"],
        [c('LENGTH(aList)'), "리스트에 지금 들어 있는 요소의 개수"],
      ])}
      ${pre(M.OPS.lines)}
      <p>2번째 줄 뒤에 리스트는 ${c(val(M.OPS.steps[2].vars.pets))}, 3번째 줄 뒤에는 ${c(val(M.OPS.steps[3].vars.pets))}, 4번째 줄 뒤에는 ${c(val(M.OPS.steps[4].vars.pets))}입니다. 프로그램은 ${out(M.OPS)}를 표시합니다. <code>"bird"</code>가 인덱스 2에서 인덱스 1로 옮겨 간 것은 <code>"cat"</code>이 제거되었기 때문입니다.</p>
      <p>언어마다 자기만의 구문 규칙으로 리스트 프로시저를 구현합니다. 시험에서는 다음과 같습니다.</p>
`,
    cam: cam('ops', -0.2, 0.1, 22), lit: 'pets', look: {}, scene: 'ops',
    fig: "리스트를 따라 밀리는 요소",
  },
  {
    kicker: '3.10', title: "리스트 순회", sub: "FOR EACH와 선형 탐색",
    body: `
      <p class="lede"><b>순회</b>는 리스트의 요소에 차례로 접근하는 것입니다. <b>완전 순회</b>는 모든 요소에, <b>부분 순회</b>는 일부 요소에만 접근합니다.</p>
      <p>${c("FOR EACH item IN aList")}는 리스트의 각 요소를 처음부터 끝까지 순서대로 <code>item</code>에 대입하고, 요소마다 블록을 한 번씩 실행합니다. 다음은 가장 큰 값을 찾는 예입니다.</p>
      ${pre(M.MAX.lines)}
      <p>그림의 포인터는 <code>n</code>입니다. <code>max</code>(파랑)는 지금까지 가장 큰 값을 가지고 있다가 <code>n</code>이 더 클 때만 바뀝니다. 프로그램은 ${out(M.MAX)}를 표시합니다. 같은 패턴으로 최솟값(<code>&lt;</code> 사용), 합(각 <code>n</code>을 합계에 더함), 평균(합을 <code>LENGTH</code>로 나눔)도 구할 수 있습니다.</p>
      <p><b>선형 탐색</b>(순차 탐색)은 원하는 값을 찾거나 모든 요소를 검사할 때까지 요소를 차례로 검사합니다. 다음은 완전 순회로 쓴 것이라서 어느 쪽이든 모두 검사합니다.</p>
      ${pre(SEARCH)}
      <p>어떤 반복 문장으로도 리스트를 순회할 수 있습니다. <code>REPEAT</code>에서 인덱스를 1부터 <code>LENGTH(aList)</code>까지 세어도 되고, 도중에 멈출 수도 있습니다.</p>
`,
    cam: cam('max', -0.6, 0.1, 22), lit: 'pointer', look: {}, scene: 'max',
    fig: "모든 요소를 방문하며 가장 큰 값을 유지",
  },
  {
    kicker: '3.11', title: "이진 탐색", sub: "반으로 나누고 또 반으로 나눔",
    body: `
      <p class="lede"><b>이진 탐색</b>은 <b>정렬된</b> 데이터 집합의 가운데에서 시작해 절반을 제외하고, 남은 절반에서 같은 일을 되풀이해 값을 찾거나 전부 제외할 때까지 계속합니다.</p>
      <p>그림은 정렬된 수 ${M.SORTED.length}개에서 ${M.TARGET}을(를) 찾습니다. ${M.BIN.map((b, i) => `${i + 1}번째 검사: 남은 범위의 가운데는 ${b.v}${b.v === M.TARGET ? ", 찾음" : b.v < M.TARGET ? `, 너무 작으므로 그 값까지 모두 제외` : `, 너무 크므로 그 값과 그 뒤를 모두 제외`}`).join('. ')}. 검사는 ${M.BIN.length}번이며, 처음부터 하는 선형 탐색이었다면 ${M.LINEAR}번이 걸렸을 것입니다.</p>
      <p>데이터가 <b>정렬되어</b> 있어서만 가능합니다. 가운데 값이 너무 작다는 것을 알면 왼쪽 절반 전체가 너무 작다는 뜻이기 때문입니다. 정렬되지 않은 데이터에는 이진 탐색을 쓸 수 없습니다.</p>
      <p>검사할 때마다 남은 범위가 절반이 되므로, 데이터가 두 배가 되어도 검사는 한 번만 늘어납니다. 탐색에 필요한 최대 검사 횟수는 다음과 같습니다.</p>
      ${tbl(["정렬된 요소", "최대 검사 횟수, 이진 탐색", "최대 검사 횟수, 선형 탐색"], M.BIN_TABLE.map(r => [r.n.toLocaleString('en-US'), r.checks, r.n.toLocaleString('en-US')]))}
      <p>따라서 정렬된 데이터에서는 이진 탐색이 선형 탐색보다 훨씬 효율적인 경우가 많습니다. (특정 프로그램이 이를 어떻게 구현하는지는 과정 밖이며, 그 아이디어, 필요한 조건, 검사 횟수를 세는 것은 과정에 들어 있습니다.)</p>
`,
    cam: cam('bin', 0, 0.4, 22), lit: 'middle', look: {}, scene: 'bin',
    fig: `${M.TARGET}을(를) 찾는 중`,
  },
  {
    kicker: '3.12', title: "프로시저 호출", sub: "인수를 넣고 값을 돌려받음",
    body: `
      <p class="lede"><b>프로시저</b>는 매개변수와 반환값을 가질 수 있는, 이름 붙은 프로그래밍 명령의 묶음입니다. 언어에 따라 메서드나 함수라고도 합니다.</p>
      <p><b>매개변수</b>는 프로시저의 입력 변수이고, <b>인수</b>는 호출할 때 그것에 주어지는 값입니다. ${c('rectArea(3, 4)')}에서는 3이 <code>w</code>에, 4가 <code>h</code>에 대입됩니다.</p>
      ${pre(M.CALL.lines)}
      <p>호출은 순서를 <b>끊습니다</b>. 프로그램은 프로시저의 문장을 실행한 뒤, 호출 바로 다음 지점으로 제어를 돌려줍니다. ${c('RETURN(expression)')}는 식의 값과 함께 즉시 제어를 돌려보내고, ${c("result ← procName(arg1, arg2)")}는 그 값을 대입합니다. 여기서 <code>a</code>는 ${val(M.CALL.vars.a)}, <code>b</code>는 ${val(M.CALL.vars.b)}이 되고 프로그램은 ${out(M.CALL)}을 표시합니다.</p>
      <p>프로시저는 인수를 0개 이상 받을 수 있습니다. 참고 자료에는 두 가지가 더 있습니다. ${c('DISPLAY(expression)')}는 값을 표시하고 공백을 붙이며, ${c('INPUT()')}는 사용자로부터 값을 받아 반환합니다.</p>
`,
    cam: cam('call', -0.5, 0.1, 22), lit: 'procbox', look: {}, scene: 'call',
    fig: "프로시저로 들어갔다가 돌아옴",
  },
  {
    kicker: '3.13', title: "프로시저 개발", sub: "절차 추상화",
    body: `
      <p class="lede"><b>절차 추상화</b>는 어떤 과정에 이름을 붙여, 어떻게 하는지는 몰라도 무엇을 하는지만 알면 쓸 수 있게 합니다.</p>
      ${pre(M.MOVEN.lines)}
      <p>${c('moveN(n)')}는 로봇을 앞으로 <code>n</code>칸 움직입니다. <b>매개변수</b>가 있으면 프로시저 하나로 모든 거리를 처리할 수 있습니다. 같은 코드가 로봇을 3칸, 그다음 2칸 움직입니다. 매개변수가 없으면 횟수만 바꾼 채 반복문을 매번 되풀이해야 합니다. 절차 추상화는 이런 코드의 공통된 특징을 뽑아 일반화하며, 중복 대신 재사용하면 복잡성을 관리하는 데 도움이 됩니다. 로봇은 열 ${M.MOVEN.robot.x + 1}, 행 ${M.MOVEN.robot.y + 1}에서 ${M.DIRNAME[M.MOVEN.robot.dir]}쪽을 보고 끝납니다.</p>
      <p>큰 문제는 더 작은 하위 문제를 각각 자기 프로시저로 풀어 해결할 수 있습니다. 프로그램을 별도의 하위 프로그램으로 나누는 것을 <b>모듈화</b>라 하며, 이름을 잘 붙인 프로시저는 코드를 읽기 쉽게 합니다.</p>
      <p>호출하는 쪽은 프로시저가 무엇을 하는지에만 의존하므로, 하는 일이 그대로인 한 그 내부는 쓰는 사람에게 알리지 않고도 바꿀 수 있습니다(더 빠르게, 더 효율적으로, 또는 저장 공간을 덜 쓰게).</p>
      <p>프로시저는 ${c("PROCEDURE procName(parameter1, parameter2, …)")}와 블록으로 정의합니다. 안에 ${c('RETURN(expression)')}이 있으면 값을 반환합니다. <code>RETURN</code>은 프로시저 어디에나 올 수 있으며 즉시 반환합니다.</p>
`,
    cam: cam('proc', -0.5, 0, 23), lit: 'robot2', look: {}, scene: 'proc',
    fig: "프로시저 하나, 거리 둘",
  },
  {
    kicker: '3.14', title: "라이브러리와 API", sub: "이미 작성된 코드",
    body: `
      <p class="lede"><b>소프트웨어 라이브러리</b>에는 새 프로그램을 만들 때 쓸 수 있는 프로시저가 들어 있습니다. 라이브러리 덕분에 복잡한 프로그램을 더 간단하게 작성할 수 있습니다.</p>
      <p>기존 코드는 프로젝트 안(전에 작성한 코드)에서도, 밖(다른 사람이 작성한 라이브러리)에서도 올 수 있습니다. <b>API(application program interface)</b>는 라이브러리의 프로시저가 어떻게 동작하고 어떻게 쓸 수 있는지를 정한 명세로, 이름, 받는 값, 반환하는 값을 담습니다. 프로그래머는 <b>문서화</b>를 통해 그 동작을 알게 됩니다.</p>
      <p>그림에서는 가상의 라이브러리가 세 프로시저를 문서화해 두었습니다.</p>
      ${tbl(['procedure', 'documentation'], M.API.map(a => [c(a.name), a.doc]))}
      ${pre(M.LIB_PROG)}
      <p>프로그램은 그 코드를 볼 수 없고 문서만 보며, ${out(M.LIB)}를 표시합니다. 프로시저 하나를 호출하면 제어가 라이브러리 안에서 실행되고(책이 들립니다) 값과 함께 돌아옵니다.</p>
      <p>알맞은 라이브러리 프로시저(문서화된 동작이 작업에 맞는 것)를 고르면 그 코드를 직접 작성하고 테스트하는 수고를 덜 수 있습니다.</p>
`,
    cam: cam('lib', 0, 0.1, 22), lit: 'shelf', look: {}, scene: 'lib',
    fig: "프로그램과 라이브러리",
  },
  {
    kicker: '3.15–3.16', title: "난수와 시뮬레이션", sub: "RANDOM, 그리고 세상의 모형",
    body: `
      <p class="lede">${c('RANDOM(a, b)')}는 <code>a</code>부터 <code>b</code>까지(양 끝 포함)의 난수인 정수를 같은 확률로 반환합니다. <code>RANDOM(1, 3)</code>은 1, 2, 3 중 하나를 반환할 수 있습니다. 그래서 이를 쓰는 프로그램은 실행할 때마다 결과가 다를 수 있습니다.</p>
      ${pre(M.DICE.lines)}
      <p>그림은 주사위를 ${M.ROLLS}번 굴려 결과를 하나씩 셉니다. 한 번 실행하니 ${M.DICE_COUNTS.map((n, i) => `${n} ${i + 1}s`).join(', ')}이 나왔습니다. 각각 ${M.ROLLS / 6} 근처이지만 정확히 같지는 않고, 다시 실행하면 달라질 것입니다.</p>
      <p><b>시뮬레이션</b>은 더 복잡한 대상이나 현상을 특정한 목적으로 추상화한 것입니다. 현상의 변하는 상태를 여러 값의 집합으로 나타내며, 난수 생성기로 현실 세계의 변동성을 모형화할 수 있습니다.</p>
      <p>시뮬레이션을 만들려면 세부 사항을 없애고 단순화해야 합니다. 시뮬레이션 속 주사위는 이가 빠지지도, 모서리로 서지도, 탁자 밖으로 굴러떨어지지도 않습니다. 무엇을 넣고 무엇을 뺄지의 이런 선택이 시뮬레이션에 <b>편향</b>을 줄 수 있습니다.</p>
      <p>시뮬레이션은 현실 세계의 제약 없이 실제 사건을 흉내 내어 추론을 이끌어 냅니다. 실제 실험이 너무 크거나, 너무 작거나, 너무 빠르거나, 너무 느리거나, 너무 비싸거나, 너무 위험해 실행하기 어려울 때 가장 유용합니다. 모형화하는 대상에 대한 가설을 세우고 다듬는 데도 도움이 됩니다.</p>
`,
    cam: cam('dice', -0.3, 0.1, 22), lit: 'counts', look: {}, scene: 'dice',
    fig: `RANDOM(1, 6) ${M.ROLLS}회`,
  },
  {
    kicker: '3.17', title: "알고리즘 효율성", sub: "합리적인 시간과 비합리적인 시간",
    body: `
      <p class="lede"><b>문제</b>는 작업을 일반적으로 서술한 것이고, <b>인스턴스</b>는 구체적인 입력을 더한 것입니다. 정렬은 문제이고, 리스트 (2, 3, 1, 7)을 정렬하는 것은 인스턴스입니다.</p>
      <p><b>결정 문제</b>는 답이 예 또는 아니요입니다(A에서 B로 가는 경로가 있는가?). <b>최적화 문제</b>는 많은 해 중 가장 좋은 것을 구합니다(A에서 B로 가는 가장 짧은 경로는 무엇인가?).</p>
      <p><b>효율성</b>은 알고리즘이 입력의 크기에 따라 사용하는 계산 자원을 추정한 것입니다. 비공식적으로는 문장이나 문장 묶음이 몇 번 실행되는지 셉니다. 같은 문제를 푸는 올바른 알고리즘이라도 효율성은 서로 다를 수 있으며, 선형 탐색과 이진 탐색이 그렇습니다.</p>
      ${tbl(["입력 크기 <i>n</i>", ...M.GROW.map(g => `${g.name}: ${g.tex}단계`)], M.GROW_TABLE.map(r => [r.n, ...r.v.map(v => v.toLocaleString('en-US'))]))}
      <p>단계 수가 다항식처럼(상수, <i>n</i>, <i>n</i><sup>2</sup>, <i>n</i><sup>3</sup> …) 늘어나는 알고리즘은 <b>합리적인</b> 시간에 실행됩니다. 지수적(2<sup><i>n</i></sup>)이거나 팩토리얼로 늘어나면 <b>비합리적</b>입니다. 항목이 하나 늘 때마다 일이 두 배, 또는 그 이상으로 늘기 때문입니다.</p>
      <p>어떤 문제는 효율적인 알고리즘이 알려져 있지 않아 합리적인 시간에 풀 수 없습니다. 여러 도시를 한 번씩 거치는 가장 짧은 경로 찾기가 그렇습니다. 모든 경로를 검사하면 시간이 비합리적으로 오래 걸립니다. 그럴 때는 <b>휴리스틱</b>을 써서 근사해를 구합니다. 휴리스틱은 최적임이 보장되지 않는 해를 주는 접근법으로, 최적해를 찾기 어려울 때 씁니다.</p>
`,
    cam: cam('eff', 0, -0.4, 23), lit: 'grow2', look: {}, scene: 'eff',
    fig: "입력 크기에 따른 단계 수",
  },
  {
    kicker: '3.18', title: "결정 불가능한 문제", sub: "어떤 알고리즘도 답할 수 없는 것",
    body: `
      <p class="lede"><b>결정 가능한 문제</b>는 모든 입력에 대해 알고리즘이 올바른 답을 줄 수 있는 결정 문제입니다. “이 수는 짝수인가?”가 그 예입니다(<code>n MOD 2 = 0</code>).</p>
      <p><b>결정 불가능한 문제</b>는 언제나 올바른 예·아니요 답을 주는 알고리즘을 만들 수 없는 문제입니다. 그 인스턴스 중 일부는 알고리즘으로 풀 수 있지만, 모두를 푸는 알고리즘은 없습니다.</p>
      <p>가장 잘 알려진 것은 <b>정지 문제</b>입니다. 어떤 프로그램과 그 입력이 주어졌을 때, 프로그램은 끝날까요, 영원히 실행될까요? 많은 인스턴스에서는 답이 쉽습니다. ${c(M.HALT[0].name)}은 멈추고, 그것을 바꿀 수 있는 것이 아무것도 없는 ${c("REPEAT UNTIL(false)")}은 결코 멈추지 않습니다.</p>
      <p>하지만 어떤 프로시저 <code>halts(prog, input)</code>이 언제나 올바르게 답한다고 해 봅시다. 그러면 다음 프로시저를 쓸 수 있습니다.</p>
      ${pre(CONTRARY)}
      <p><code>contrary</code> 자신을 줍니다. <code>halts</code>가 멈춘다고 답하면 그것은 영원히 반복하고, <code>halts</code>가 영원히 실행된다고 답하면 즉시 멈춥니다. 어느 답이든 틀리므로 그런 <code>halts</code>는 존재할 수 없습니다. 그림의 판정기는 처음 세 프로그램은 해내지만 네 번째는 답하지 못합니다.</p>
      <p>(어떤 문제가 결정 불가능한지 가려내는 것은 과정 밖이며, 그런 문제가 있다는 것을 아는 것은 과정에 들어 있습니다.)</p>
`,
    cam: cam('halt', 0, 0.3, 21), lit: 'decider', look: {}, scene: 'halt',
    fig: "존재할 수 없는 판정기",
  },
];

// the breakdowns: one per assembly; facts read the moment shown
const lineFacts = (S, key) => s => { const st = at(S, key)(s); return [['running', lineNo(st)], ["지금까지의 출력", st.b.out.join(' ') || '—']]; };
export const PLATES = {
  mazecode: { text: "프로그램: IF/ELSE를 감싼 REPEAT UNTIL 반복문입니다. 열한 줄 안에 순차, 선택, 반복이 모두 있습니다.", facts: s => { const st = at(M.MAZE, 'maze')(s); return [['running', lineNo(st)], ["목표 검사", M.MAZE_CHECKS], ['moves', M.MAZE_MOVES], ["왼쪽 회전", M.MAZE_TURNS]]; } },
  grid: { text: `${R.w} × ${R.h} 격자입니다. 빈 칸, 로봇이 들어갈 수 없는 막힌 칸(회색), 목표(파랑)가 있습니다.`, facts: () => [['size', `${R.w} × ${R.h}`], ['blocked', R.blocked.length], ['goal', goalSq]] },
  robot: { text: "로봇은 뾰족한 끝이 향한 쪽을 보고, 한 칸 앞으로 움직이거나 제자리에서 90° 돕니다.", facts: s => { const r = at(M.MAZE, 'maze')(s).a.robot; return [['square', `열 ${r.x + 1}, 행 ${r.y + 1}`], ['facing', M.DIRNAME[r.dir]]]; } },
  varscode: { text: "문장 아홉 개를 순서대로 실행합니다. CED의 예시이고, 그다음 temp를 거친 맞바꿈입니다.", facts: lineFacts(M.VARS, 'vars') },
  cells: { text: "각 변수는 한 번에 값 하나, 가장 최근에 대입된 값을 가집니다. 대입은 값을 복사해 넣습니다.", facts: s => { const v = at(M.VARS, 'vars')(s).b.vars; return M.VAR_NAMES.map(n => [n, val(v[n])]); } },
  varsout: { text: "DISPLAY는 값을 표시하고 공백을 붙입니다.", facts: () => [["최종 출력", M.VARS.text]] },
  listcode: { text: "리스트, 그 복사본, 요소 하나의 변경, 그리고 표시된 값 세 개입니다.", facts: lineFacts(M.LIST, 'list') },
  scores: { text: "리스트 scores: 인덱스 1부터 4까지 요소 네 개입니다.", facts: s => [['scores', val(at(M.LIST, 'list')(s).b.vars.scores)], ['LENGTH', M.LIST.vars.scores.length]] },
  copy: { text: "copy ← scores는 복사본을 대입했으므로 scores[1]을 바꿔도 달라지지 않았습니다.", facts: () => [['copy', val(M.LIST.vars.copy)], ['scores', val(M.LIST.vars.scores)]] },
  listout: { text: "DISPLAY 문장 세 개가 보여 준 것입니다.", facts: () => [['output', M.LIST.text]] },
  exprcode: { text: "식 네 개를 각각 표시합니다. MOD는 *, /와 우선순위가 같습니다.", facts: () => M.EXPR.lines.map((l, i) => [l.slice(8, -1), M.EXPR.out[i]]) },
  clock: { text: `위치가 ${CL.b}개인 시계이며 0부터 ${CL.b - 1}까지입니다. 0에서 ${CL.a}단계를 세면 바늘은 ${CL.a} MOD ${CL.b}에 있습니다.`, facts: s => { const k = Math.floor(M.clockAt(M.U(s, 'expr')).ticks); return [['steps', k], ["완전히 돈 바퀴 수", Math.floor(k / CL.b)], ['position', k % CL.b]]; } },
  hand: { text: "바늘: 단계마다 한 위치씩 가고, 한 바퀴 돌 때마다 0으로 돌아옵니다.", facts: () => [[`${CL.a} / ${CL.b}`, M.EXPR.out[0]], [`${CL.a} MOD ${CL.b}`, M.EXPR.out[1]]] },
  strcode: { text: "concat으로 이어 붙인 문자열 둘과 substring으로 꺼낸 문자 네 개입니다.", facts: lineFacts(M.STR, 'str') },
  tiles: { text: "문자열은 문자를 순서대로 늘어놓은 것이며 1부터 인덱스를 매깁니다.", facts: () => [['first', val(M.STR.vars.first)], ['second', val(M.STR.vars.second)], ['word', val(M.STR.vars.word)], ['part', val(M.STR.vars.part)]] },
  strout: { text: "DISPLAY가 보여 준 것입니다.", facts: () => [['output', M.STR.text]] },
  boolcode: { text: "관계식 두 개는 각각 불이며, NOT과 AND로 결합합니다.", facts: s => { const b = M.boolAt(M.U(s, 'bool')); return [['age', b.age], ['canDrive', `${b.drive}`], ['canVote', `${b.vote}`]]; } },
  gates: { text: "식을 게이트로 나타냈습니다. 비교마다 true 또는 false가 나오고, NOT은 하나를 뒤집으며, AND는 둘 다 필요합니다.", facts: s => { const b = M.boolAt(M.U(s, 'bool')); return [["age ≥ 16", `${b.drive}`], ["age ≥ 18", `${b.vote}`], ["NOT canVote", `${!b.vote}`], ['result', b.out]]; } },
  lamp: { text: "식 전체가 참일 때 켜집니다.", facts: () => B0.map(b => [`age ${b.age}`, b.out]) },
  condcode: { text: "ELSE 안에 IF/ELSE가 하나 더 중첩된 IF/ELSE입니다.", facts: s => { const k = M.condAt(M.U(s, 'cond')); return [['input', k.temp], ['running', k.line >= 0 ? `line ${k.line + 1}` : 'finished'], ['displays', `"${k.out}"`]]; } },
  flow: { text: "같은 프로그램을 순서도로 나타냈습니다. 마름모는 조건, 상자는 결과입니다.", facts: () => CN.map(x => [`temp ${x.temp}`, `"${x.out}"`]) },
  temp: { text: "입력 값이 조건에 따라 정해지는 한 경로를 따라갑니다.", facts: s => { const k = M.condAt(M.U(s, 'cond')); return [['temp', k.temp], ["temp > 30", `${k.temp > 30}`], ["temp > 15", `${k.temp > 15}`]]; } },
  condout: { text: "DISPLAY 문장 세 개 중 정확히 하나만 실행됩니다.", facts: s => [['output', `"${M.condAt(M.U(s, 'cond')).out}"`]] },
  itercode: { text: "세 번 반복하는 반복문과, 조건이 참이 될 때까지 반복하는 반복문입니다.", facts: lineFacts(M.ITER, 'iter') },
  nbar: { text: "변수 n을 막대로 나타냈습니다. 반복할 때마다 두 배가 됩니다.", facts: s => [['n', val(at(M.ITER, 'iter')(s).b.vars.n)]] },
  limit: { text: `멈춤 조건입니다. 두 번째 반복문은 n > ${M.ITER_LIMIT}이 되면 끝나며, 매번 반복하기 전에 검사합니다.`, facts: () => [["두 번째 반복문의 반복 횟수", M.ITER.steps.filter(s => s.line === 8).length]] },
  iterout: { text: "각 반복문이 끝난 뒤의 n입니다.", facts: () => [['output', M.ITER.text]] },
  deva: { text: "알고리즘 A는 x에 2를 더한 다음 표시합니다.", facts: () => [['output', M.DEV_A.text]] },
  devb: { text: "알고리즘 B는 x를 표시한 다음 2를 더합니다. 문장은 같고 순서만 다릅니다.", facts: () => [['output', M.DEV_B.text]] },
  xa: { text: "알고리즘 A의 x입니다.", facts: s => [['x', val(at(M.DEV_A, 'dev')(s).b.vars.x)]] },
  xb: { text: "알고리즘 B의 x입니다.", facts: s => [['x', val(at(M.DEV_B, 'dev')(s).b.vars.x)]] },
  outa: { text: "A의 출력입니다.", facts: () => [['output', M.DEV_A.text]] },
  outb: { text: "B의 출력입니다.", facts: () => [['output', M.DEV_B.text]] },
  opscode: { text: "리스트를 만들고, INSERT, APPEND, REMOVE로 바꾼 뒤 읽습니다.", facts: lineFacts(M.OPS, 'ops') },
  pets: { text: "요소가 밀려 인덱스가 항상 1부터 LENGTH(pets)까지 이어집니다.", facts: s => { const p = at(M.OPS, 'ops')(s).b.vars.pets; return [['pets', val(p)], ['LENGTH', p ? p.length : '—']]; } },
  opsout: { text: "DISPLAY가 보여 준 것입니다.", facts: () => [['output', M.OPS.text]] },
  maxcode: { text: "완전 순회입니다. 모든 요소를 지금까지 가장 큰 값과 비교합니다.", facts: lineFacts(M.MAX, 'max') },
  nums: { text: "처음 요소부터 마지막 요소까지 순회하는 리스트입니다.", facts: () => [['nums', val(M.MAX.vars.nums)]] },
  maxcells: { text: "n은 요소를 차례로 가지며, max는 지금까지 본 가장 큰 값을 유지합니다.", facts: s => { const v = at(M.MAX, 'max')(s).b.vars; return [['n', val(v.n)], ['max', val(v.max)]]; } },
  pointer: { text: "FOR EACH n IN nums: 지금 n이 가진 요소입니다.", facts: s => [['n', val(at(M.MAX, 'max')(s).b.vars.n)]] },
  maxout: { text: "가장 큰 값입니다.", facts: () => [['output', M.MAX.text]] },
  sorted: { text: "이진 탐색은 데이터가 정렬되어 있어야 합니다. 그러면 비교 한 번으로 절반을 제외할 수 있습니다.", facts: () => [['elements', M.SORTED.length], ['target', M.TARGET], ["찾은 인덱스", lastBin.mid]] },
  middle: { text: "남은 범위의 가운데를 목표와 비교합니다.", facts: s => { const b = M.binAt(M.U(s, 'bin')); return [['check', b.k + 1], ["가운데 인덱스", b.mid], ['value', b.v]]; } },
  inplay: { text: "아직 목표가 있을 수 있는 리스트의 부분입니다.", facts: s => { const b = M.binAt(M.U(s, 'bin')); return [['indices', `${b.lo} to ${b.hi}`], ["남은 요소", b.hi - b.lo + 1]]; } },
  callcode: { text: "프로시저를 한 번 정의하고 두 번 호출합니다. 각 호출의 값은 변수에 대입됩니다.", facts: lineFacts(M.CALL, 'call') },
  procbox: { text: "프로시저 안: 매개변수 w와 h가 인수를 가지며, RETURN이 result를 돌려보냅니다.", facts: s => { const v = at(M.CALL, 'call')(s).a; return v.depth ? [['w', val(v.vars.w)], ['h', val(v.vars.h)], ['result', val(v.vars.result)]] : [['called', "아직 아님"]]; } },
  callout: { text: "a + b.", facts: () => [['a', val(M.CALL.vars.a)], ['b', val(M.CALL.vars.b)], ['output', M.CALL.text]] },
  proccode: { text: "moveN(n): REPEAT n TIMES MOVE_FORWARD(). 3으로, 그다음 2로 호출합니다.", facts: s => { const st = at(M.MOVEN, 'proc')(s); return [['running', lineNo(st)], ['n', st.a.depth ? val(st.a.vars.n) : '—']]; } },
  grid2: { text: `${R2.w} × ${R2.h} 격자입니다. 막힌 칸은 회색입니다.`, facts: () => [['start', `열 ${R2.x + 1}, 행 ${R2.y + 1}, 방향 ${M.DIRNAME[R2.dir]}`]] },
  robot2: { text: "같은 프로시저를 두 번 호출해 움직이는 로봇입니다.", facts: s => { const r = at(M.MOVEN, 'proc')(s).a.robot; return [['square', `열 ${r.x + 1}, 행 ${r.y + 1}`], ['facing', M.DIRNAME[r.dir]]]; } },
  libcode: { text: "프로그램: 리스트 하나와 라이브러리 호출 둘입니다.", facts: () => [['output', M.LIB.text]] },
  temps: { text: "각 라이브러리 프로시저에 인수로 전달되는 리스트입니다.", facts: () => [['temps', val(M.LIB.vars.temps)]] },
  shelf: { text: "라이브러리: API(이름, 입력, 반환값)로만 알려진 프로시저이며, 코드는 보이지 않습니다.", facts: () => M.API.map(a => [a.name, a.doc]) },
  libout: { text: "라이브러리가 반환해 표시된 값입니다.", facts: () => [['output', M.LIB.text]] },
  dicecode: { text: `개수 여섯 개의 리스트와 ${M.ROLLS}번의 굴리기이며, 굴릴 때마다 해당 개수에 1을 더합니다.`, facts: s => [["지금까지 굴린 횟수", at(M.DICE, 'dice')(s).b.out.length || M.DICE.steps.slice(0, at(M.DICE, 'dice')(s).k + 1).filter(x => x.line === 3).length]] },
  die: { text: "RANDOM(1, 6): 1부터 6까지의 정수이며 각각 같은 확률입니다.", facts: s => [["이번 결과", val(at(M.DICE, 'dice')(s).b.vars.roll)]] },
  counts: { text: "counts[k]는 k가 나온 횟수입니다.", facts: s => { const v = at(M.DICE, 'dice')(s).b.vars.counts || []; return v.map((n, i) => [`${i + 1}`, n]); } },
  expect: { text: `오래 계속하면 ${M.ROLLS}번 굴렸을 때 각 수는 약 ${M.ROLLS} ÷ 6번 나오지만, 실행 하나하나는 달라집니다.`, facts: () => [["각각의 기댓값", M.ROLLS / 6]] },
  grow0: { text: "항목을 한 번씩 검사: 단계 수가 n에 비례해 늘어납니다. 다항식이므로 합리적입니다.", facts: () => M.GROW_TABLE.map(r => [`n = ${r.n}`, r.v[0]]) },
  grow1: { text: "모든 항목을 서로 비교: n² 단계. 다항식이므로 합리적입니다.", facts: () => M.GROW_TABLE.map(r => [`n = ${r.n}`, r.v[1].toLocaleString('en-US')]) },
  grow2: { text: "모든 부분집합을 시도: 2ⁿ 단계이며 항목이 하나 늘 때마다 두 배가 됩니다. 지수적이므로 비합리적입니다.", facts: () => M.GROW_TABLE.map(r => [`n = ${r.n}`, r.v[2].toLocaleString('en-US')]) },
  decider: { text: "모든 프로그램에 대해 “이 프로그램은 이 입력에서 멈추는가?”에 답하는 프로시저입니다. 그런 것은 존재할 수 없습니다.", facts: s => { const h = M.haltAt(M.U(s, 'halt')); return [['program', h.name], ['answer', h.halts === null ? "올바른 답이 없음" : h.halts ? 'halts' : "영원히 실행됨"]]; } },
  belt: { text: "정지 문제의 인스턴스: 일부는 따로 결정할 수 있지만 모두를 결정하는 알고리즘은 하나도 없습니다.", facts: () => M.HALT.map(h => [h.name, h.halts === null ? "올바른 답이 없음" : h.halts ? 'halts' : "영원히 실행됨"]) },
};
