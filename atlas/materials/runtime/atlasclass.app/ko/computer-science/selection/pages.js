// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program is model.js’s own lines and every output its trace, so nothing is typed twice.
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const c = s => `<code>${esc(String(s))}</code>`;
const tf = b => b ? 'true' : 'false';
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (x, y, dist = 31, az = -8, el = 6) => ({ target: [x, y, 0], az, el, dist });

const R = M.REL, L = M.LADDER, W = M.WHILE, D = M.DIG_END, G = M.GRID;
const relTable = tbl(['', ...R.bs.map(b => `b = ${b}`)], M.REL_OPS.map(([op, f]) => [c(`a ${op} b`), ...R.bs.map(b => tf(f(R.a, b)))]));
const truthTable = tbl(['a', 'b', ...M.LOGIC.slice(2).map(([n]) => c(n))], M.ROWS.map(([a, b]) => [tf(a), tf(b), ...M.LOGIC.slice(2).map(([, f]) => tf(f(a, b)))]));
const demTable = tbl(['a', 'b', ...M.DEM.flatMap(d => [c(d.l), c(d.r)])], M.ROWS.map(([a, b]) => [tf(a), tf(b), ...M.DEM.flatMap(d => [tf(d.fl(a, b)), tf(d.fr(a, b))])]));
const whileTable = tbl(['k', 'sum', c(`k <= ${W.last}`)], M.WHILE_T.at(-1).rows.map(r => [r.k, r.sum, tf(r.c)]));
const forCount = st => M.FOR_COUNT(st);
const digRows = M.DIG_T.filter(t => t.ln === 16).map(t => t.it);
const nBefore = it => Math.trunc(M.DIG.n0 / 10 ** it);
const digTable = tbl(['n', c("n % 10"), c("n / 10")], digRows.map(it => [nBefore(it), nBefore(it) % 10, Math.trunc(nBefore(it) / 10)]));
const nRT = M.RT.show;

export const PAGES = [
  {
    kicker: "2장", title: "선택과 반복", sub: "if, while and for",
    body: `
      <p class="lede">프로그램은 문장을 차례대로 하나씩 실행합니다. 이 순서를 바꾸는 것이 두 가지 있습니다. <b>선택</b>은 어떤 문장을 실행할지 고르고, <b>반복</b>은 문장을 다시 실행합니다.</p>
      <p>그림의 프로그램은 ${c(`n = ${M.FLOW.n0}`)}에서 시작합니다. ${c('n')}이(가) 1이 아닌 동안, 짝수이면 ${c('n')}을(를) 반으로 나누고 홀수이면 세 배로 한 다음 1을 더하며, 한 단계를 셉니다. 맨 위의 마름모는 반복문의 질문이고, 그 아래 마름모는 if의 질문입니다. 빨간 토큰은 실행 지점이며, 옆의 코드는 실행 중인 줄을 밝혀 줍니다.</p>
      ${pre(M.FLOW_CODE)}
      <p>${c('n')}은(는) ${M.FLOW_SEQ.join(', ')}(으)로 변합니다. 반복문의 조건은 ${M.FLOW_TESTS}번 검사되며, true가 ${M.FLOW_STEPS}번, 그다음 false가 한 번 나오고, 프로그램은 ${c(M.FLOW_STEPS)}을(를) 출력합니다.</p>
      <p>이 장은 AP Computer Science A의 2단원이며, 객관식 점수의 25–35%를 차지합니다. 내용은 불 식과 if 문(2.1–2.6), while과 for 반복문(2.7–2.8), 이를 이용한 표준 알고리즘(2.9–2.10), 반복문 안의 반복문(2.11), 문장이 몇 번 실행되는지 세기(2.12)입니다.</p>`,
    cam: cam(ST.flow - 0.9, 0.1, 32), lit: 'token', look: {}, scene: 'flow',
    fig: "순서도와 그 코드",
  },
  {
    kicker: '2.1', title: "선택과 반복을 쓰는 알고리즘", sub: "세 가지 구성 요소",
    body: `
      <p class="lede">모든 알고리즘은 세 가지로 만들어집니다. <b>순차</b>(단계를 순서대로), <b>선택</b>(판단), <b>반복</b>(반복문)입니다.</p>
      <p><b>선택</b>은 알고리즘이 계속되는 방식이 참인지 거짓인지의 판단에 달려 있을 때 일어납니다. <b>반복</b>은 원하는 결과에 이를 때까지 어떤 과정을 되풀이하는 것입니다. 둘 다 일상의 지시에 나옵니다. “비가 오면 우산을 가져가라”는 선택이고, “설탕이 녹을 때까지 저어라”는 반복입니다.</p>
      <p>알고리즘은 말로 쓰거나 순서도로 그릴 수 있습니다. 순서도는 단계마다 상자 하나, 참인지 거짓인지의 판단마다 마름모 하나, 반복을 위해 위로 되돌아가는 화살표로 이루어집니다. 그림은 이제 같은 알고리즘을 말로 씁니다. “n은 짝수인가?”, “반으로 나눈다”, “단계를 하나 센다”입니다. 코드는 정확히 같은 내용을 Java로 말합니다.</p>
      <p>단계의 <b>순서</b>가 결과를 바꿉니다. 다음 두 코드 조각에는 같은 문장이 들어 있습니다.</p>
      ${pre(M.ORDER_A)}${pre(M.ORDER_B)}
      <p>첫 번째는 ${c('x')}을(를) ${M.ORDER.a}에, 두 번째는 ${M.ORDER.b}에 남깁니다. 그림에서 단계를 세는 것을 반복문 안이 아니라 반복문 뒤에서 하면, 반복문이 아무리 오래 돌아도 1이 출력됩니다.</p>`,
    cam: cam(ST.flow - 0.9, 0.1, 32, -4), lit: 'chart', look: { words: 1 }, scene: 'flow',
    fig: "같은 알고리즘, 말로",
  },
  {
    kicker: '2.2', title: "불 식", sub: "관계 연산자",
    body: `
      <p class="lede"><b>불 식</b>은 ${c('true')} 또는 ${c('false')} 두 값 중 하나로 계산됩니다. 가장 간단한 것은 <b>관계 연산자</b>로 두 값을 비교하는 식입니다.</p>
      <p>${c('==')}와(과) ${c('!=')}은(는) 두 값이 같은지 다른지 검사합니다. ${c('<')}, ${c('>')}, ${c('<=')}, ${c('>=')}은(는) 숫자를 비교합니다. ${c('int')}, ${c('double')}, ${c('boolean')} 같은 기본 자료형에서 ${c('==')}은(는) 실제 값을 비교합니다. 참조 자료형에서는 참조를 비교하여, 두 변수가 같은 객체를 참조하는지 알아봅니다(2.6).</p>
      <p>그림에서 ${c(`a`)}은(는) ${R.a}을(를) 담고 있고 ${c('b')}은(는) ${R.bs.join(', ')}의 값을 가집니다. 비교할 때마다 블록이 하나 만들어지며, true이면 빨간색입니다.</p>
      ${relTable}
      <p>${c('=')}은(는) 대입하고, ${c('==')}은(는) 비교합니다. 불 결과는 다른 값처럼 저장할 수 있습니다. ${c("boolean same = a == b;")}</p>`,
    cam: cam(ST.rel - 0.2, 0, 30), lit: 'relres', look: {}, scene: 'rel',
    fig: "a와 b의 비교 여섯 가지",
  },
  {
    kicker: '2.3', title: "if 문", sub: "단방향 선택과 양방향 선택",
    body: `
      <p class="lede"><b>선택문</b>은 문장의 순차 실행을 바꿉니다. <b>if 문</b>은 불 식의 값에 따라 서로 다른 코드 조각을 실행합니다.</p>
      <p><b>단방향 선택</b>(if)에는 코드 조각이 하나 있으며, 조건이 참일 때만 실행됩니다.</p>
      ${pre(M.ONEWAY_CODE)}
      <p>${c(`temp`)}이(가) ${M.IFE.temps[0]}이면 ${M.oneway(M.IFE.temps[0]).map(c).join(' then ')}을(를) 출력하고, ${M.IFE.temps[1]}이면 ${M.oneway(M.IFE.temps[1]).map(c).join(' ')}만 출력합니다. 마지막 줄은 if 뒤에 있으므로 항상 실행됩니다.</p>
      <p><b>양방향 선택</b>(if-else)에는 코드 조각이 두 개 있습니다. 조건이 참이면 if의 본문, 거짓이면 else의 본문입니다. 둘 중 정확히 하나만 실행됩니다.</p>
      ${pre(M.IFE_CODE)}
      <p>그림은 온도 두 개를 이 코드에 보냅니다. ${M.IFE.temps[0]}에서는 토큰이 참 쪽 길로 가서 ${M.IFE_T[0][1].out.map(c).join(' ')}을(를) 출력하고, ${M.IFE.temps[1]}에서는 거짓 쪽 길로 가서 ${M.IFE_T[1][1].out.map(c).join(' ')}을(를) 출력합니다. 그다음 둘 다 ${c('done')}을(를) 출력합니다.</p>`,
    cam: cam(ST.ife - 0.2, 0.3, 31), lit: 'ifefork', look: {}, scene: 'ife',
    fig: "if-else: 한쪽 길 또는 다른 쪽 길",
  },
  {
    kicker: '2.4', title: "다방향 선택", sub: "if, else if, else",
    body: `
      <p class="lede"><b>다방향 선택</b>(if-else-if)은 일련의 조건을 순서대로 검사합니다. 처음으로 참인 조건의 코드 조각이 실행되며, 실행되는 조각은 <b>많아야 하나</b>입니다.</p>
      ${pre(M.LADDER_CODE)}
      <p>그림은 점수 세 개를 이 사슬에 떨어뜨립니다. ${L.scores[0]}은(는) ${c(`score >= ${L.cuts[0]}`)}에서 걸러지지 않고 ${c(`score >= ${L.cuts[1]}`)}을(를) 통과하여 잡힙니다. 등급은 ${c(`"${M.grade(L.scores[0])}"`)}입니다. 그 아래 조건은 검사하지 않습니다. ${L.scores[1]}은(는) 첫 번째 관문 ${c(`"${M.grade(L.scores[1])}"`)}에서 잡힙니다. ${L.scores[2]}은(는) 세 조건을 모두 통과하지 못하므로 마지막 <b>else</b>가 실행되어 ${c(`"${M.grade(L.scores[2])}"`)}이(가) 됩니다. 마지막 else가 없으면 모든 조건을 통과하지 못한 값은 어떤 코드 조각도 실행하지 않습니다.</p>
      <p>처음으로 참인 조건이 이기므로 <b>순서가 중요합니다</b>. ${c(`score >= ${L.cuts[2]}`)}을(를) 먼저 검사하면 ${L.scores[1]}은(는) ${c(`"${M.gradeWrongOrder(L.scores[1])}"`)}을(를) 받습니다. ${L.cuts[2]} 이상인 점수는 모두 첫 번째 관문에서 멈추기 때문입니다. 가장 까다로운 검사를 먼저 두세요.</p>`,
    cam: cam(ST.ladder - 0.6, -0.1, 32), lit: 'gates', look: {}, scene: 'ladder',
    fig: "조건의 사다리",
  },
  {
    kicker: '2.4', title: "중첩 if 문", sub: "if 안의 if",
    body: `
      <p class="lede"><b>중첩 if 문</b>은 다른 if, if-else, if-else-if 문 안에 들어 있는 if, if-else, if-else-if 문입니다.</p>
      ${pre(M.NEST_CODE)}
      <p>안쪽 조건은 <b>바깥쪽 조건이 참일 때만</b> 계산됩니다. 그림은 세 사람을 통과시킵니다. 나이가 ${M.NEST.cases[0][0]}이고 면허증이 있으면 둘 다 통과하여 ${c(M.NEST_T[0].at(-2).out[0])}을(를) 출력합니다. 나이가 ${M.NEST.cases[1][0]}이고 면허증이 없으면 바깥쪽 검사는 통과하고 안쪽 검사에서 걸립니다. ${c(M.NEST_T[1].at(-2).out[0])} 나이가 ${M.NEST.cases[2][0]}이면 바깥쪽 검사에서 걸리므로 토큰은 상자 전체를 돌아 나가고, ${c('hasPermit')}은(는) 아예 살펴보지도 않으며 ${c('done')}만 출력됩니다.</p>
      <p>else가 어느 if에 속하는지는 중괄호가 정합니다. 여기서 else는 바깥쪽 중괄호 안에 있으므로 ${c("if (hasPermit)")}와(과) 짝을 이룹니다. ${M.NEST.age} 미만인 사람은 면허증에 관한 메시지를 전혀 받지 못합니다.</p>`,
    cam: cam(ST.nest - 0.3, 0.1, 32), lit: 'inner', look: {}, scene: 'nest',
    fig: "if 안의 if",
  },
  {
    kicker: '2.5', title: "복합 불 식", sub: "!, &&, ||",
    body: `
      <p class="lede"><b>논리 연산자</b> ${c('!')}(not), ${c('&&')}(and), ${c('||')}(or)는 불 식들을 결합하여 그 자체로 참 또는 거짓인 하나의 식을 만듭니다.</p>
      <p>${c('!a')}은(는) ${c('a')}이(가) 거짓일 때 참이고, 그렇지 않으면 거짓입니다. ${c("a && b")}은(는) 둘 다 참일 때만 참입니다. ${c("a || b")}은(는) ${c('a')}이(가) 참이거나, ${c('b')}이(가) 참이거나, 둘 다 참일 때 참입니다. 그림은 모든 조합을 한 행씩 살펴봅니다.</p>
      ${truthTable}
      <p>우선순위는 ${c('!')}이 먼저이고, 그다음 ${c('&&')}, 그다음 ${c('||')}입니다. 따라서 ${c(`a = ${M.PREC.a}`)}, ${c(`b = ${M.PREC.b}`)}, ${c(`c = ${M.PREC.c}`)}일 때 식 ${c("!a || b && c")}은(는) ${c("(!a) || (b && c)")}을(를) 뜻하며 결과는 ${c(M.PREC.val)}입니다. 이것을 ${c("(!a || b) && c")}(으)로 묶으면 ${c(M.PREC.wrong)}이(가) 됩니다. 괄호를 쓰면 순서가 분명해집니다.</p>
      <p>관계 연산자가 논리 연산자보다 먼저이므로 ${c("x > 0 && x < 10")}은(는) 먼저 비교하고 나중에 결합합니다. 0과 10 사이에 있는 모든 ${c('x')}에 대해 참입니다. 0과 10은 포함하지 않습니다.</p>`,
    cam: cam(ST.logic, -0.3, 31), lit: 'ops', look: {}, scene: 'logic',
    fig: "진리표",
  },
  {
    kicker: '2.5', title: "단락 평가", sub: "오른쪽은 실행되지 않을 수도 있음",
    body: `
      <p class="lede">${c('&&')} 또는 ${c('||')}의 왼쪽 피연산자만으로 결과가 이미 정해지면, Java는 오른쪽을 계산하지 않습니다. 이것이 <b>단락 평가</b>입니다.</p>
      <p>${c("false && anything")}은(는) 거짓이고 ${c("true || anything")}은(는) 참입니다. 오른쪽이 무엇이라고 하든 마찬가지입니다. 그래서 오른쪽은 건너뜁니다. 그림은 식 두 개를 계산합니다. 처음에는 ${c(`x = ${M.SHORT.xs[0]}`)}, 그다음에는 ${c(`x = ${M.SHORT.xs[1]}`)}일 때입니다.</p>
      ${pre(M.SHORT_EXPR)}
      <p>${c(`x = ${M.SHORT.xs[0]}`)}일 때는 두 식 모두 양쪽이 실행됩니다. ${c(`${M.SHORT.k} / ${M.SHORT.xs[0]}`)}은(는) ${Math.trunc(M.SHORT.k / M.SHORT.xs[0])}(정수 나눗셈)이고 ${M.SHORT.cut}보다 크지 않으므로 첫 번째 식은 ${c(M.SHORT_T[0][0].val)}이고 두 번째도 그렇습니다.</p>
      <p>${c(`x = ${M.SHORT.xs[1]}`)}일 때는 ${c("x != 0")}이(가) 거짓이므로 첫 번째 식은 곧바로 ${c(M.SHORT_T[1][0].val)}이고, ${c("x == 0")}은(는) 참이므로 두 번째 식은 곧바로 ${c(M.SHORT_T[1][1].val)}입니다. 어느 쪽에서도 ${c(`${M.SHORT.k} / x`)}은(는) 실행되지 않으며, 오히려 잘된 일입니다. ${c('int')}을(를) 0으로 나누면 ${c('ArithmeticException')}이(가) 발생하기 때문입니다.</p>
      <p>그래서 왼쪽 피연산자가 보호 장치 역할을 합니다. 순서를 반대로 쓰면 ${c(`${M.SHORT.k} / x > ${M.SHORT.cut} && x != 0`)}은(는) 먼저 나누기를 하여 ${c('x')}이(가) 0일 때 멈춥니다.</p>`,
    cam: cam(ST.short + 0.2, 0.1, 31), lit: 'shortR', look: {}, scene: 'short',
    fig: "건너뛴 오른쪽",
  },
  {
    kicker: '2.6', title: "동치인 불 식", sub: "진리표와 드모르간의 법칙",
    body: `
      <p class="lede">두 불 식이 모든 경우에 같은 값으로 계산되면 두 식은 <b>동치</b>입니다. 입력의 모든 조합에 대한 행이 있는 진리표로 이를 증명할 수 있습니다.</p>
      <p><b>드모르간의 법칙</b>은 두 가지 동치를 줍니다.</p>
      ${pre(M.DEM.map(d => `${d.l}  은(는)  ${d.r}  와(과) 동치`))}
      <p>${c('!')}을(를) 괄호 안으로 넣으려면 각 부분을 부정하고 ${c('&&')}을(를) ${c('||')}(으)로, 또는 ${c('||')}을(를) ${c('&&')}(으)로 바꿉니다. 그림에서 두 번째 식의 각 열이 첫 번째 식 위로 미끄러져 들어가며, 모든 행에서 색이 일치합니다.</p>
      ${demTable}
      <p>연산자를 바꾸는 것을 잊으면 성립하지 않습니다. ${c("!(a && b)")}와(과) ${c("!a && !b")}은(는) 4개 행 중 ${M.DEM_WRONG}개 행에서 다릅니다. 부정한 비교는 연산자가 뒤집힙니다. ${c("!(x > 5)")}은(는) ${c("x <= 5")}입니다. 따라서 ${c("!(x >= 1 && x <= 10)")}은(는) ${c("x < 1 || x > 10")}과(와) 동치입니다.</p>`,
    cam: cam(ST.dem - 0.6, -0.2, 31), lit: 'dem1', look: {}, scene: 'dem',
    fig: "드모르간의 법칙, 쌓아서",
  },
  {
    kicker: '2.6', title: "객체 비교", sub: "==와 equals",
    body: `
      <p class="lede">서로 다른 두 변수가 같은 객체에 대한 참조를 가질 수 있습니다. 참조에 쓰는 ${c('==')}와(과) ${c('!=')}은(는) 두 객체의 내용이 같은지가 아니라 <b>같은 객체</b>를 참조하는지 묻습니다.</p>
      ${pre(M.REFS_CODE)}
      <p>${c("s2 = s1")}은(는) 참조를 복사하므로 ${c('s1')}와(과) ${c('s2')}은(는) 한 객체를 가리킵니다. ${c("s1 == s2")}은(는) ${c(tf(M.REFS_CMP[0].v))}입니다. ${c('s3')}은(는) 글자가 같은 두 번째 객체를 참조합니다. ${c("s1 == s3")}은(는) ${c(tf(M.REFS_CMP[1].v))}입니다.</p>
      <p>클래스는 흔히 두 객체가 언제 같다고 볼지 알려 주는 ${c('equals')} 메서드를 정의하며, 보통 속성을 비교합니다. ${c("줄")}의 메서드는 문자를 비교하므로 ${c('s1.equals(s3)')}은(는) ${c(tf(M.REFS_CMP[2].v))}입니다. 문자열은 ${c('equals')}(으)로 비교하고, ${c('==')}(으)로는 절대 비교하지 마세요.</p>
      <p>참조가 객체를 아예 참조하는지 알아보려면 ${c('null')}와(과) ${c('==')} 또는 ${c('!=')}(으)로 비교할 수 있습니다. ${c("s4 == null")}은(는) ${c(tf(M.REFS_CMP[3].v))}입니다. (${c('equals')} 메서드를 오버라이딩하는 것은 과정 범위 밖입니다.)</p>`,
    cam: cam(ST.refs - 0.4, 0.2, 31), lit: 'cmp', look: {}, scene: 'refs',
    fig: "한 객체를 가리키는 참조 둘",
  },
  {
    kicker: '2.7', title: "while 반복문", sub: "검사하고, 실행하고, 다시 검사",
    body: `
      <p class="lede"><b>반복</b>은 되풀이의 한 형태입니다. 반복문은 불 식이 참인 동안 코드 조각을 0번 이상 되풀이합니다.</p>
      <p><b>while 반복문</b>에서는 첫 번째를 포함하여 본문을 한 번 지날 때마다 그 전에 불 식을 계산합니다. 참인 동안 본문이 실행되고, 거짓이 되면 반복문이 끝나 프로그램은 그 뒤로 이어집니다.</p>
      ${pre(M.WHILE_CODE)}
      <p><b>추적표</b>는 조건을 검사할 때마다 변수를 기록합니다. 그림은 이 표를 한 행씩 채웁니다.</p>
      ${whileTable}
      <p>조건은 ${M.WHILE_TESTS}번 검사되고 본문은 ${M.WHILE_BODY}번 실행됩니다. 마지막 검사가 거짓이 되는 검사입니다. 반복문은 ${c(`k = ${M.WHILE_T.at(-1).k}`)}(으)로 끝나며 ${c(M.WHILE_SUM)}이(가) 출력됩니다.</p>`,
    cam: cam(ST.while - 0.4, 0.2, 31), lit: 'trace', look: {}, scene: 'while',
    fig: "추적한 while 반복문",
  },
  {
    kicker: '2.7', title: "잘못되는 반복문", sub: "한 번도 안 돎, 끝없이 돎, 한 번 모자람",
    body: `
      <p class="lede">반복문 버그 대부분은 세 가지 중 하나입니다. 반복문이 한 번도 실행되지 않거나, 멈추지 않거나, 한 번 더 또는 한 번 덜 실행됩니다.</p>
      <p>불 식이 처음부터 거짓이면 <b>본문은 한 번도 실행되지 않습니다</b>. ${c('k')}이(가) ${M.ERR[0].k0}인 ${c(M.ERR[0].code[1])}은(는) 한 번 검사하고 넘어갑니다(맨 윗줄).</p>
      <p><b>무한 반복문</b>은 불 식이 언제나 참으로 계산될 때 생깁니다. 가운데 줄에서 ${c('k')}은(는) ${M.ERR_R[1].ks.slice(0, 5).join(', ')}, …으로 변하고 6이 되는 일이 없으므로 ${c(M.ERR[1].code[1])}은(는) 거짓이 되지 않습니다. 본문이 조건에 있는 변수를 전혀 바꾸지 않는 반복문도 마찬가지입니다.</p>
      <p><b>off-by-one 오류</b>는 반복문이 한 번 더 또는 한 번 덜 실행되는 오류입니다. 1부터 ${M.ERR[2].want}까지 출력하려던 맨 아래 반복문은 ${c(M.ERR_PRINT)}을(를) 출력합니다. ${c(M.ERR[2].code[1])}은(는) ${M.ERR[2].want} 앞에서 멈춥니다. ${c(`k <= ${M.ERR[2].want}`)}(으)로 고칩니다.</p>
      ${pre(M.ERR[2].code)}
      <p>반복문은 가장자리를 확인하세요. 첫 번째 반복, 마지막 반복, 그리고 반복을 끝내는 검사입니다.</p>`,
    cam: cam(ST.err - 0.4, -0.1, 32), lit: 'forever', look: {}, scene: 'err',
    fig: "한 번도 안 돎, 끝없이 돎, 한 번 모자람",
  },
  {
    kicker: '2.8', title: "for 반복문", sub: "초기화, 불 식, 갱신",
    body: `
      <p class="lede"><b>for 반복문</b>은 횟수를 세는 반복문의 세 부분인 <b>초기화</b>, <b>불 식</b>, <b>갱신</b>을 헤더에 둡니다.</p>
      ${pre(M.FOR_CODE)}
      <p>초기화는 첫 번째 검사 전에 <b>한 번</b> 실행됩니다. 여기서 설정한 변수가 <b>반복문 제어 변수</b>입니다. 불 식은 초기화 직후에 계산되고, 이후에는 갱신할 때마다 다시 계산되어 거짓이 될 때까지 이어집니다. 반복할 때마다 갱신은 본문 전체가 끝난 뒤, 다음 검사 전에 실행됩니다.</p>
      <p>그림의 토큰은 초기화 → 검사 → 본문 → 갱신 → 검사 … 순으로 움직입니다. 각 지점 아래의 횟수는 초기화 ${forCount('init')}, 검사 ${forCount('test')}, 본문 ${forCount('body')}, 갱신 ${forCount('update')}입니다. ${M.FOR_T.at(-1).out.map(c).join(', ')}을(를) 출력하며, 각각 한 줄에 하나씩입니다.</p>
      <p>for 반복문은 같은 동작을 하는 while 반복문으로 다시 쓸 수 있고, 그 반대도 됩니다.</p>
      ${pre(M.FOR_WHILE)}
      <p>한 가지 차이가 있습니다. for 헤더에서 선언한 ${c('i')}은(는) 반복문 안에서만 존재하고, while 반복문 앞에서 선언하면 반복문이 끝난 뒤에도 남아 있습니다.</p>`,
    cam: cam(ST.for - 0.4, 0.2, 31), lit: 'forring', look: {}, scene: 'for',
    fig: "초기화, 검사, 본문, 갱신",
  },
  {
    kicker: '2.9', title: "자릿수와 나누어떨어짐", sub: "% 10, / 10, % k",
    body: `
      <p class="lede">나머지 연산자를 쓰는 표준 알고리즘이 두 가지 있습니다. <b>정수를 한 자리씩 분해하기</b>와 한 정수가 다른 정수로 <b>나누어떨어지는지</b> 검사하기입니다.</p>
      <p>양수 ${c("int n")}에서 ${c("n % 10")}은(는) 마지막 자리 숫자이고, ${c("n / 10")}(정수 나눗셈)은(는) 그 숫자를 뗀 ${c('n')}입니다. ${c('n')}이(가) 0이 될 때까지 반복합니다.</p>
      ${digTable}
      ${pre(M.DIG_CODE)}
      <p>그림은 ${M.DIG.n0}의 자리 숫자를 오른쪽부터 하나씩 떼어 냅니다. ${M.DIG_DIGITS.slice().reverse().join(', ')}이며, 각 숫자는 ${c('d')}을(를) 거칩니다.</p>
      <p>${c("a % b == 0")}은(는) ${c('a')}이(가) ${c('b')}(으)로 나누어떨어질 때 정확히 참입니다. ${c(`${M.DIV.n} % ${M.DIV.ks[1]}`)}은(는) ${M.DIV.rem[1]}이므로 ${M.DIV.n}은(는) ${M.DIV.ks[1]}(으)로 나누어떨어집니다. ${c(`${M.DIV.n} % ${M.DIV.ks[0]}`)}은(는) ${M.DIV.rem[0]}이므로 ${M.DIV.ks[0]}(으)로 나누어떨어지지 않습니다. 2로 같은 검사를 하면 짝수와 홀수가 나뉘며, 반복문의 ${c("d % 2 == 1")}이(가) 그렇게 합니다.</p>`,
    cam: cam(ST.dig - 0.5, 0.1, 32), lit: 'digits', look: {}, scene: 'dig',
    fig: "자리 숫자 떼어 내기",
  },
  {
    kicker: '2.9', title: "합, 평균, 극값, 개수", sub: "반복문이 도는 동안 누적하기",
    body: `
      <p class="lede">표준 알고리즘 세 가지를 더 알아봅니다. 모두 반복문 <b>앞에서</b> 선언한 변수에 값을 두고 반복문 <b>안에서</b> 갱신합니다. 합, 최솟값 또는 최댓값, 개수입니다.</p>
      <p><b>합</b>은 0에서 시작해 각 값을 더합니다. ${c("sum += d")}. ${M.DIG.n0}일 때 ${c('sum')}는 ${D.sum}으로 끝납니다.</p>
      <p><b>평균</b>은 합을 값의 개수로 나눈 것입니다. 정수 나눗셈에 주의하세요.</p>
      ${pre(M.AVG_CODE)}
      <p>${c('avg')}는 ${M.DIG_AVG}이고, ${c('avgInt')}는 ${M.DIG_AVG_INT}으로 소수 부분이 버려집니다. 나누기 전에 형변환해야 하며, 나눈 뒤에 하면 안 됩니다.</p>
      <p><b>최댓값</b>은 지금까지 가장 큰 값을 가지고 있다가 더 큰 값이 나오면 바꿉니다. ${c("if (d > max)")}. 여기서 ${c('max')}는 ${D.max}으로 끝납니다. 첫 번째 값에서 시작하거나, 어떤 실제 값도 그보다 작을 수 없는 값에서 시작합니다. 0이 통하는 것은 각 자릿수가 음수가 아니기 때문일 뿐이며, 일반적으로는 ${c('Integer.MIN_VALUE')}을 씁니다. <b>최솟값</b>은 그 반대로 ${c('Integer.MAX_VALUE')}에서 시작하고 ${c('<')}를 검사합니다. 가장 작은 자릿수는 ${M.DIG_MIN}입니다.</p>
      <p>기준을 만족하는 횟수인 <b>개수</b>는 0에서 시작해 if 안에서 1씩 더합니다. ${c("if (d % 2 == 1)")}은 홀수인 자릿수를 세며, 그 결과는 ${D.odd}개입니다.</p>
`,
    cam: cam(ST.dig - 0.5, 0.1, 32, -12), lit: 'acc', look: {}, scene: 'dig',
    fig: "합, 최댓값, 개수",
  },
  {
    kicker: '2.10', title: "String 알고리즘", sub: "뒤집기와 부분 문자열 세기",
    body: `
      <p class="lede">String 알고리즘은 문자열을 따라 인덱스를 옮기며 각 위치에서 부분 문자열을 가져옵니다. <b>새 문자열을 만들거나</b>, 어떤 성질을 가진 부분 문자열을 <b>검사하거나 셀</b> 때 씁니다.</p>
      <p>문자열을 <b>뒤집으려면</b> 각 문자를 지금까지 만든 문자열의 앞에 붙입니다. ${c('substring(i, i + 1)')}는 인덱스 ${c('i')}에 있는 한 문자입니다.</p>
      ${pre(M.REV_CODE)}
      <p>${c('rev')}는 ${M.REV_T.map(t => c(`"${t.rev}"`)).join(', ')} 늘어납니다. (${c("rev = rev + word.substring(i, i + 1)")}는 단어를 그대로 복사합니다.)</p>
      <p>기준을 만족하는 부분 문자열을 <b>세려면</b> 창을 밀어 가며 하나씩 검사합니다.</p>
      ${pre(M.CNT_CODE)}
      <p>창 ${c(`substring(i, i + ${M.STR.find.length})`)}은 ${M.CNT_T.map(t => c(`"${t.w}"`)).join(', ')}을 봅니다. ${M.CNT}가 일치하므로 ${c('count')}는 ${M.CNT}입니다. 마지막 창은 인덱스 ${M.CNT_T.at(-1).i}에서 시작하므로 ${c('i')}는 ${c(`s.length() - ${M.STR.find.length - 1}`)} 미만에서 멈춰야 합니다. 한 걸음 더 가면 ${c(`substring(${M.STR.s.length - M.STR.find.length + 1}, ${M.STR.s.length + 1})`)}가 끝을 넘어 ${c('StringIndexOutOfBoundsException')}을 던집니다.</p>
      <p>부분 문자열은 ${c('equals')}로 비교합니다. 어떤 부분 문자열이 그 성질을 가졌는지 <b>알아보려면</b> 같은 반복문을 처음 찾은 곳에서 멈추게 할 수 있고, ${c('indexOf')}는 주어진 부분 문자열이 처음 나오는 위치를 반환하며 어디에도 없으면 −1을 반환합니다.</p>
`,
    cam: cam(ST.str - 0.6, 0.2, 33), lit: 'cnt', look: {}, scene: 'str',
    fig: "뒤집기와 세기",
  },
  {
    kicker: '2.11', title: "중첩 반복", sub: "반복문 안의 반복문",
    body: `
      <p class="lede"><b>중첩 반복</b>은 다른 반복문의 본문 안에 있는 반복문입니다. 안쪽 반복문은 자신의 반복을 모두 마친 뒤에야 바깥쪽 반복문이 다음 반복으로 넘어갑니다.</p>
      ${pre(M.GRID_CODE)}
      <p>${c("r = 0")}일 때 안쪽 반복문은 ${c('c')}를 0부터 ${G.cols - 1}까지 돌립니다. 그다음 ${c('println')}가 줄을 끝내고, 그제야 ${c('r')}가 1이 됩니다. 그림은 격자를 행마다 칸 하나씩 밝혀 줍니다. 안쪽 본문은 ${G.rows} × ${G.cols} = ${M.GRID_INNER}번 실행되며 다음을 출력합니다.</p>
      <pre class="code">${M.GRID_OUT.map(l => esc(l.trimEnd())).join('\n')}</pre>
      <p>안쪽 반복문의 범위는 바깥쪽 변수에 따라 달라질 수 있습니다. 여기서 안쪽 반복문은 ${c("r + 1")}번 실행되므로 반복 횟수는 ${Array.from({ length: M.TRI.rows }, (_, r) => r + 1).join(', ')}입니다.</p>
      ${pre(M.TRI.code)}
      <p>${c('count')}는 ${M.TRI.count}로 끝나, 직사각형이 아니라 삼각형이 됩니다.</p>
`,
    cam: cam(ST.grid - 0.4, 0.4, 31), lit: 'grid', look: {}, scene: 'grid',
    fig: "격자, 행 단위로",
  },
  {
    kicker: '2.12', title: "비공식 실행 시간 분석", sub: "문장이 몇 번 실행되는지 세기",
    body: `
      <p class="lede"><b>문장 실행 횟수</b>는 한 문장이 실행되는 횟수입니다. 보통 몇 번의 반복을 추적하고 반복문을 따져 보며 비공식적으로 구합니다.</p>
      ${pre(M.RT_ONE)}
      <p>${c('i')}가 0부터 ${c("n − 1")}까지일 때 ${c('count++')}는 ${c('n')}번 실행됩니다. 검사 ${c("i < n")}는 ${c("n + 1")}번 실행되는데, 반복을 끝내기 위해 한 번 더 실행되기 때문입니다.</p>
      ${pre(M.RT_TWO)}
      <p>중첩된 경우 바깥쪽 ${c('n')}번의 반복마다 안쪽 반복문이 ${c('n')}번 실행되므로 ${c('count++')}는 ${c("n × n")}번 실행됩니다. ${c(`n = ${nRT}`)}일 때는 ${M.countOne(nRT)}번 대 ${M.countTwo(nRT)}번이고, ${c(`n = ${M.RT.nMax}`)}일 때는 ${M.countOne(M.RT.nMax)}번 대 ${M.countTwo(M.RT.nMax)}번입니다. ${c('n')}가 커짐에 따라 그림도 둘 다 늘어납니다. ${c('n')}를 두 배로 하면 한쪽은 두 배, 다른 쪽은 네 배가 됩니다.</p>
      <p>횟수는 반복문의 범위에서 셉니다. ${c("for (int i = 1; i <= n; i++)")}도 ${c('n')}번 실행되고, 1에서 시작하는 ${c("i < n")}는 ${c("n − 1")}번 실행됩니다. 지난 쪽의 삼각형 같은 경우는 1 + 2 + … + ${c('n')}번 실행됩니다. 이런 횟수를 비교하면 스톱워치 없이도 어느 반복문이 더 빠른지 말할 수 있습니다.</p>
`,
    cam: cam(ST.rt - 0.4, 0, 31), lit: 'rttwo', look: {}, scene: 'rt',
    fig: "n 대 n × n",
  },
];

// ---------- breakdowns ----------
const step = (T, key, s) => T[M.stepAt(T.length, M.U(s, key)).k];
const caseOf = (Ts, key, s) => M.casesAt(Ts, M.U(s, key), 0.25).j;
export const PLATES = {
  chart: { text: "순서도로 나타낸 알고리즘입니다. 상자는 단계, 마름모는 참 또는 거짓을 정하는 판단이고, 왼쪽에서 위로 올라가는 화살표가 반복입니다.", facts: () => [['decisions', "2 (반복문, if)"], ["조건 검사", M.FLOW_TESTS], ["센 단계", M.FLOW_STEPS]] },
  token: { text: "실행 지점입니다. 판단에 따라 한 갈래로 가거나 반복문 위로 돌아가는 곳을 제외하면 문장을 한 번에 하나씩 순서대로 실행합니다.", facts: s => { const t = step(M.FLOW_T, 'flow', s); return [['at', t.node], ['line', t.ln + 1]]; } },
  flowmem: { text: "변수를 값이 담긴 상자로 나타냈습니다. 값은 문장이 대입할 때만 바뀝니다.", facts: s => { const t = step(M.FLOW_T, 'flow', s); return [['n', t.n ?? '—'], ['steps', t.steps ?? '—'], ["n이 변하는 과정", M.FLOW_SEQ.join(' → ')]]; } },
  relcells: { text: "int 변수 두 개입니다. 비교는 두 값을 읽을 뿐 어느 쪽도 바꾸지 않습니다.", facts: s => [['a', R.a], ['b', M.relAt(M.U(s, 'rel')).b]] },
  relres: { text: "각 관계식은 boolean 값으로 평가됩니다. 참은 빨간색, 거짓은 기본색입니다.", facts: s => { const b = M.relAt(M.U(s, 'rel')).b; return M.REL_OPS.map(([op, f]) => [`a ${esc(op)} b`, tf(f(R.a, b))]); } },
  numline: { text: "수직선 위에서 a(빨강)와 b(파랑)의 위치입니다. < 와 >는 어느 쪽이 더 왼쪽인지를 묻습니다.", facts: s => [['a', R.a], ['b', M.relAt(M.U(s, 'rel')).b]] },
  ifefork: { text: "if-else입니다. 조건을 한 번 검사한 뒤 두 본문 중 정확히 하나만 실행되고, 그 뒤에서 두 갈래가 다시 만납니다.", facts: s => { const t = M.IFE.temps[caseOf(M.IFE_T, 'ife', s)]; return [['temp', t], [esc(`temp >= ${M.IFE.cut}`), tf(t >= M.IFE.cut)], ['prints', M.ifeTrace(t).at(-1).out.join(', ')]]; } },
  ifemem: { text: "조건이 읽는 변수와 지금까지 출력된 내용입니다.", facts: () => M.IFE.temps.map(t => [`temp ${t}`, M.ifeTrace(t).at(-1).out.join(', ')]) },
  gates: { text: "위에서부터 차례로 검사하는 조건입니다. 처음으로 참이 되는 조건이 값을 받고, 그 아래 조건은 검사하지 않고 건너뜁니다.", facts: s => { const sc = L.scores[caseOf(M.LADDER_T, 'ladder', s)]; return [['score', sc], ['checked', M.ladderTrace(sc).filter(t => t.cond !== undefined && t.gate < 3).length], ['grade', `"${M.grade(sc)}"`]]; } },
  bins: { text: "네 구간입니다. 하나보다 많이 실행되는 일은 없으며, else는 어떤 조건도 참이 아닐 때만 실행됩니다.", facts: () => L.scores.map(sc => [`score ${sc}`, `"${M.grade(sc)}"`]) },
  ladmem: { text: "점수와 이 연쇄가 매기는 등급입니다.", facts: () => [['scores', L.scores.join(', ')], [`순서가 틀리면 ${L.scores[1]}은 이렇게 됩니다`, `"${M.gradeWrongOrder(L.scores[1])}"`]] },
  outer: { text: "바깥쪽 if입니다. 조건이 거짓이면 토큰은 그 안의 모든 것을 돌아서 지나갑니다.", facts: s => { const [a] = M.NEST.cases[caseOf(M.NEST_T, 'nest', s)]; return [['age', a], [esc(`age >= ${M.NEST.age}`), tf(a >= M.NEST.age)]]; } },
  inner: { text: "바깥쪽 본문 안의 안쪽 if-else입니다. 이 조건은 바깥쪽 조건이 참일 때만 평가됩니다.", facts: s => { const [a, p] = M.NEST.cases[caseOf(M.NEST_T, 'nest', s)]; return [['hasPermit', String(p)], ['evaluated', a >= M.NEST.age ? 'yes' : 'no']]; } },
  nestmem: { text: "변수 두 개와 출력입니다.", facts: () => M.NEST.cases.map((cs, i) => [`age ${cs[0]}, ${cs[1] ? 'permit' : "허가 없음"}`, M.NEST_T[i].at(-1).out.join(', ')]) },
  inputs: { text: "boolean 두 개는 경우가 네 가지이므로 표에 네 행이 있습니다.", facts: () => [['rows', M.ROWS.length]] },
  ops: { text: "&amp;&amp;는 둘 다 참일 때만 참이고, ||는 하나라도 참이면 참이며, !는 뒤집습니다. 빨강이 참입니다.", facts: s => { const [a, b] = M.ROWS[Math.min(3, Math.floor(M.U(s, 'logic') * 4))]; return [["a, b", `${a}, ${b}`], ["a &amp;&amp; b", tf(a && b)], ["a || b", tf(a || b)], ['!a', tf(!a)]]; } },
  shortL: { text: "왼쪽 피연산자가 항상 먼저 평가됩니다.", facts: s => { const j = Math.floor(M.U(s, 'short') * 2); return [['x', M.SHORT.xs[j]], ["x != 0", tf(M.SHORT_T[j][0].left)], ["x == 0", tf(M.SHORT_T[j][1].left)]]; } },
  shortR: { text: "오른쪽 피연산자는 왼쪽만으로 답이 정해지지 않을 때만 실행됩니다. 여기서 건너뛰면 0으로 나누는 일을 피합니다.", facts: s => { const j = Math.floor(M.U(s, 'short') * 2); return [['x', M.SHORT.xs[j]], ["&amp;&amp;에서 평가됨", M.SHORT_T[j][0].ran ? 'yes' : 'no'], ["||에서 평가됨", M.SHORT_T[j][1].ran ? 'yes' : 'no']]; } },
  shortRes: { text: "식 전체의 값입니다.", facts: s => { const j = Math.floor(M.U(s, 'short') * 2); return M.SHORT_EXPR.map((e, i) => [esc(e), tf(M.SHORT_T[j][i].val)]); } },
  shortmem: { text: "두 식이 모두 검사하는 변수입니다.", facts: () => [['values', M.SHORT.xs.join(', ')]] },
  demab: { text: "a와 b의 모든 조합입니다. 진리표에는 네 가지가 모두 필요합니다.", facts: () => [['rows', 4]] },
  dem1: { text: `${esc(M.DEM[0].l)}와 ${esc(M.DEM[0].r)}는 모든 행에서 같으므로 동치입니다.`, facts: () => [["일치하는 행", `4개 중 ${M.ROWS.filter(([a, b]) => M.DEM[0].fl(a, b) === M.DEM[0].fr(a, b)).length}개`]] },
  dem2: { text: `${esc(M.DEM[1].l)}와 ${esc(M.DEM[1].r)}는 모든 행에서 같으므로 동치입니다.`, facts: () => [["일치하는 행", `4개 중 ${M.ROWS.filter(([a, b]) => M.DEM[1].fl(a, b) === M.DEM[1].fr(a, b)).length}개`]] },
  vars: { text: "각 변수는 참조(화살표) 또는 null을 가집니다. s1과 s2는 같은 참조를 가집니다.", facts: () => [["s1, s2", "객체 1"], ['s3', "객체 2"], ['s4', 'null']] },
  objs: { text: `서로 다른 String 객체 두 개이며 둘 다 "${M.REFS.word}"입니다. ==는 둘을 구별하고, equals는 구별하지 않습니다.`, facts: () => [["s1 == s3", tf(M.REFS_CMP[1].v)], ['s1.equals(s3)', tf(M.REFS_CMP[2].v)]] },
  cmp: { text: "참조에 쓴 ==는 같은 객체인가를, equals는 같은 내용인가를 묻습니다.", facts: s => { const C = M.REFS_CMP[M.refsAt(M.U(s, 'refs')).j]; return [[esc(C.e), tf(C.v)]]; } },
  whilemem: { text: "반복문의 변수입니다. sum은 누적하고, k는 세면서 반복문을 제어합니다.", facts: s => { const t = step(M.WHILE_T, 'while', s); return [['sum', t.sum], ['k', t.k ?? '—']]; } },
  whileout: { text: "반복문 뒤의 println은 조건이 마침내 거짓이 될 때 한 번 실행됩니다.", facts: () => [['prints', M.WHILE_SUM]] },
  trace: { text: "조건을 검사할 때마다 한 행씩입니다. 마지막 행은 거짓이며 반복이 거기서 끝납니다.", facts: () => [['checks', M.WHILE_TESTS], ["본문 실행", M.WHILE_BODY]] },
  never: { text: "첫 검사에서 조건이 거짓이므로 본문은 0번 실행됩니다.", facts: () => [["시작할 때의 k", M.ERR[0].k0], ["본문 실행", 0]] },
  forever: { text: "k는 1에서 2씩 늘어나므로 6이 되지 않습니다. k != 6은 항상 참이어서 반복이 끝나지 않습니다.", facts: () => [['k', `${M.ERR_R[1].ks.slice(0, 6).join(', ')}, …`]] },
  offby: { text: "k가 5일 때 k &lt; 5는 거짓이므로 5는 출력되지 않습니다. 한 번 모자란 반복입니다.", facts: () => [['prints', M.ERR_PRINT], ['fix', esc(`k <= ${M.ERR[2].want}`)]] },
  forinit: { text: "초기화는 다른 어떤 것보다 먼저 한 번 실행되며, 반복 제어 변수를 선언합니다.", facts: () => [['runs', forCount('init')]] },
  forring: { text: "반복문은 검사, 본문, 갱신, 다시 검사 순서입니다. 갱신은 본문 전체가 끝난 뒤에 옵니다.", facts: () => [['checks', forCount('test')], ['body', forCount('body')], ['updates', forCount('update')]] },
  formem: { text: "반복 제어 변수와 출력입니다.", facts: s => { const t = step(M.FOR_T, 'for', s); return [['i', t.i], ['printed', t.out.join(', ') || '—']]; } },
  digits: { text: "n % 10은 마지막 자릿수이고, n / 10은 그것을 떼어 냅니다. n이 0이 될 때까지 반복합니다.", facts: s => { const t = step(M.DIG_T, 'dig', s); return [['n', t.n], ['d', t.d ?? '—']]; } },
  acc: { text: "반복문 앞에서 선언하고 안에서 갱신합니다. 합, 최댓값, 홀수인 자릿수의 개수입니다.", facts: s => { const t = step(M.DIG_T, 'dig', s); return [['sum', t.sum], ['max', t.max], ['odd', t.odd], ['average', `${D.sum} / ${M.DIG_COUNT} = ${M.DIG_AVG}`]]; } },
  rev: { text: "각 문자를 지금까지 만든 문자열의 앞에 붙이므로 마지막 문자가 맨 앞에 옵니다.", facts: () => [['word', `"${M.STR.word}"`], ['rev', `"${M.REV}"`]] },
  cnt: { text: "두 글자짜리 창이 움직입니다. 창의 부분 문자열이 목표와 같을 때마다 count가 늘어납니다.", facts: () => [['windows', M.CNT_T.length], ['matches', M.CNT]] },
  grid: { text: "각 행은 바깥쪽 반복문의 한 번이고, 각 칸은 안쪽 반복문의 한 번입니다. 안쪽 반복문이 끝나야 바깥쪽이 넘어갑니다.", facts: s => { const t = step(M.GRID_T, 'grid', s); return [['r', t.r], ['c', Math.min(t.c, G.cols - 1)], ["안쪽 본문 실행", `${t.inner} of ${M.GRID_INNER}`]]; } },
  gridout: { text: "print는 같은 줄에 이어 쓰고, println은 각 행이 끝날 때마다 줄을 끝냅니다.", facts: () => M.GRID_OUT.map((l, r) => [`row ${r}`, l.trimEnd()]) },
  rtone: { text: "반복문 하나입니다. 본문이 n번 실행됩니다.", facts: s => { const n = M.rtAt(M.U(s, 'rt')); return [['n', n], ["count++ 실행", M.countOne(n)], ["i < n 검사", M.testsOne(n)]]; } },
  rttwo: { text: "중첩 반복문입니다. n번 도는 반복문을 n번 반복하므로 모두 n × n번입니다.", facts: s => { const n = M.rtAt(M.U(s, 'rt')); return [['n', n], ["count++ 실행", M.countTwo(n)]]; } },
};
