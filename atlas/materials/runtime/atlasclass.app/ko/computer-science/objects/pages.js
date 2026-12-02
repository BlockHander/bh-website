// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and every value comes from model.js; each snippet was compiled and run (Java 8).
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

// a listing, with what each line prints (or a note) as a comment beside it
const pre = (lines, notes = []) => `<pre class="code">${lines.map((l, i) => esc(l) + (notes[i] ? `   <span class="c">// ${esc(String(notes[i]))}</span>` : '')).join('\n')}</pre>`;
const out = text => `<pre class="code"><span class="c">${esc(text)}</span></pre>`;
const cam = (scene, dx = -0.2, dy = 0.3, dist = 28, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const R = M.REFS, A = M.ARITH, C = M.COMP, P = M.POW, RD = M.RAND, B0 = M.BOOKS[0], CMP = M.CMP;
const [syn, exc, lgc] = M.COMPILE;
const rollCounts = M.rollCounts(RD.k);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const code = s => `<code>${esc(String(s))}</code>`;

export const PAGES = [
  {
    kicker: "1장", title: "객체와 메서드 사용", sub: "값, 참조, 그리고 이를 사용하는 메서드",
    body: `
      <p class="lede">변수는 메모리에 있는 이름 붙은 상자입니다. <b>기본</b> 자료형 변수는 값을 담고, <b>참조</b> 변수는 <b>객체</b>의 위치를 담습니다.</p>
      ${pre(R.lines, ['', `copy는 자신만의 ${R.score}을(를) 가짐`, `score는 여전히 ${R.score}`, "참조", "같은 참조"])}
      <p>그림은 이 줄들을 실행합니다. ${code("copy = score")}은(는) 값 ${R.score}을(를) 두 번째 상자에 복사하므로, ${code('copy')}이(가) ${R.later}이(가) 되어도 ${code('score')}은(는) 그대로입니다. ${code('name')}에는 문자가 하나도 들어 있지 않습니다. 이 상자에는 메모리의 다른 곳에 만들어진 String 객체를 가리키는 화살표(빨간색)가 들어 있습니다. ${code("other = name")}은(는) 객체가 아니라 화살표를 복사합니다. 화살표는 둘, 객체는 하나입니다.</p>
      <p>이 차이는 Java 전체와 이 장 전체에 걸쳐 나타납니다. 변수가 무엇을 담는지, 메서드가 무엇을 받고 무엇을 돌려주는지, ${code('new')}이(가) 무엇을 만드는지, 그리고 String이 한번 만들어지면 왜 바뀌지 않는지가 모두 여기서 나옵니다.</p>
      <p>이 장은 AP Computer Science A의 1단원 <b>객체와 메서드 사용</b>이며, 객관식 점수의 15–25%를 차지합니다. 내용은 컴파일과 오류(1.1), 자료형·식·대입(1.2–1.6), 라이브러리·문서화·메서드(1.7–1.11), 객체와 객체 생성(1.12–1.14), String(1.15)입니다. 시험의 객관식 42문항에는 Java Quick Reference가 함께 제공되며, 여기에는 사용할 수 있는 모든 라이브러리 메서드가 나와 있습니다. 자유 응답 첫 번째 문항에서는 String 메서드를 호출합니다.</p>`,
    cam: cam('refs', -0.2, 0.3), lit: 'refs', look: {}, scene: 'refs',
    fig: "기본 자료형과 참조",
  },
  {
    kicker: '1.1', title: "알고리즘, 프로그램, 컴파일러", sub: "그리고 세 가지 오류",
    body: `
      <p class="lede"><b>알고리즘</b>은 작업을 완수하거나 문제를 해결하는 단계별 과정입니다. 말로 쓸 수도, 그림으로 그릴 수도, 프로그램으로 쓸 수도 있습니다.</p>
      <p><b>순차</b>는 단계를 순서대로 놓은 것으로, 한 번에 하나씩 실행됩니다. Java 메서드는 흐름을 바꾸는 것이 없는 한 문장을 위에서 아래로 실행합니다.</p>
      <p>코드는 아무 텍스트 편집기로나 쓸 수 있지만, 대부분의 프로그래머는 코드를 쓰고 컴파일하고 실행하는 도구가 있는 <b>통합 개발 환경</b>(IDE)을 사용합니다. <b>컴파일러</b>는 소스 코드의 일부 오류를 검사하고 번역합니다. Java 컴파일러는 바이트코드를 만들고, 이것을 Java 가상 머신(JVM)이 실행합니다. 컴파일러가 찾은 오류는 프로그램을 실행하기 전에 반드시 고쳐야 합니다.</p>
      <p>그림은 프로그램 세 개를 차례로 보내며, 각각 한 종류의 오류가 있습니다.</p>
      ${pre(syn.lines, ["; 빠짐"])}
      <p><b>구문 오류</b>는 언어의 규칙을 어긴 것입니다. 컴파일러가 이를 찾아내고(${code(syn.msg)}) 아무것도 실행되지 않습니다.</p>
      ${pre(exc.lines)}
      <p><b>런타임 오류</b>는 프로그램이 실행되는 동안 발생하며, 대개 프로그램이 비정상적으로 끝납니다. 이것은 <b>예외</b>입니다. 컴파일러가 찾지 못한 오류로, 실행의 정상적인 흐름을 끊습니다(${code(exc.msg)}).</p>
      ${pre(lgc.lines, ['', `prints ${lgc.out}`])}
      <p><b>논리 오류</b>는 컴파일되고 실행되지만 올바르지 않게 동작합니다. ${lgc.lines[0].match(/\((.*)\)/)[1].replace(' + ', ' and ')}의 평균은 ${lgc.want}이어야 합니다. 특정 데이터로 <b>테스트</b>하고 기대한 결과와 비교해야만 찾을 수 있습니다. (왜 ${lgc.out}이(가) 출력되는지는 1.3페이지에 있습니다.)</p>`,
    cam: cam('compile', 0, 0.6, 30.5), lit: 'compiler', look: {}, scene: 'compile',
    fig: "컴파일한 다음 실행",
  },
  {
    kicker: '1.2', title: "변수와 자료형", sub: "int, double, boolean, 참조",
    body: `
      <p class="lede"><b>자료형</b>은 값의 집합과 그 값에 대한 연산입니다. 모든 자료형은 <b>기본</b> 자료형이거나 <b>참조</b> 자료형입니다.</p>
      <p>이 과정에서는 숫자와 불 값을 위한 기본 자료형 세 가지를 사용합니다.</p>
      ${tbl(['type', 'values', 'examples'], [["<code>int</code>", 'integers', '<code>7</code>, <code>-40</code>, <code>0</code>'], ["<code>double</code>", "실수", '<code>2.5</code>, <code>7.0</code>, <code>-0.01</code>'], ["<code>boolean</code>", "<code>true</code> 또는 <code>false</code>", "<code>true</code>"]])}
      <p>Java에는 다른 기본 자료형이 다섯 개 더 있지만(<code>long</code>, <code>short</code>, <code>byte</code>, <code>float</code>, <code>char</code>), 과정과 시험 범위 밖입니다. String처럼 기본 자료형이 아닌 것은 모두 객체이며, 그 자료형은 <b>참조 자료형</b>입니다.</p>
      <p><b>변수</b>는 값을 담는 저장 공간이며, 프로그램이 실행되는 동안 값이 바뀔 수 있습니다. 모든 변수에는 <b>이름</b>과 <b>자료형</b>이 있고, 기본 자료형의 변수는 그 자료형의 값을 담습니다.</p>
      ${pre(M.TYPES.map(t => t.line), M.TYPES.map(t => t.error ? "컴파일되지 않음" : t.lit !== t.stored ? `stores ${t.stored}` : ''))}
      <p>int는 double에 들어갑니다. ${code("double w = 7;")}은(는) ${M.TYPES[3].stored}을(를) 저장합니다. double은 int에 들어가지 않으므로 ${code("int m = 2.5;")}은(는) 컴파일 오류입니다. <i>${M.TYPE_ERR}</i></p>
      <p>값이 될 수 있는 것을 보고 자료형을 고르세요. 학생 수는 <code>int</code>, 가격이나 평균은 <code>double</code>, 전등이 켜져 있는지는 <code>boolean</code>입니다.</p>`,
    cam: cam('types', -0.2, 0.6), lit: 'typed', look: {}, scene: 'types',
    fig: "자료형이 있는 변수",
  },
  {
    kicker: '1.3', title: "출력과 문자열 리터럴", sub: "print, println, 이스케이프 시퀀스",
    body: `
      <p class="lede"><code>System.out.print</code>와 <code>System.out.println</code>은 화면에 정보를 표시합니다. <code>println</code>은 출력한 뒤 커서를 새 줄로 옮기고, <code>print</code>는 커서를 그대로 둡니다.</p>
      <p><b>리터럴</b>은 고정된 값을 코드로 나타낸 것입니다. <code>7</code>, <code>2.5</code>, <code>true</code>가 그 예입니다. <b>문자열 리터럴</b>은 큰따옴표로 묶은 문자들의 나열입니다. <code>"CSA"</code>가 그 예입니다.</p>
      <p>어떤 문자는 따옴표 안에 곧바로 입력할 수 없습니다. <b>이스케이프 시퀀스</b>는 백슬래시로 시작하며 특별한 뜻이 있습니다. 이 과정에서는 세 가지를 사용합니다.</p>
      ${tbl(["이스케이프 시퀀스", 'means'], [['<code>\\"</code>', "큰따옴표"], ['<code>\\\\</code>', "백슬래시"], ["<code>\\n</code>", "줄 바꿈"]])}
      ${pre(M.PRINT)}
      <p>그러면 콘솔에는 다음과 같이 나타납니다(그림이 한 글자씩 입력합니다).</p>
      ${out(M.consoleAt(M.PRINT.length))}
      <p>첫 번째 <code>print</code>는 커서를 <code>AP </code> 뒤에 두므로, <code>CSA</code>가 같은 줄에 놓입니다. 마지막 줄에서 <code>\\\\</code>는 백슬래시 하나를 출력하고, <code>\\n</code>은 문자열 중간에서 새 줄을 시작합니다.</p>`,
    cam: cam('print', -0.2, 0.8), lit: 'console', look: {}, scene: 'print',
    fig: "콘솔",
  },
  {
    kicker: '1.3', title: "산술식", sub: "정수 나눗셈, 나머지, 우선순위",
    body: `
      <p class="lede">산술식은 숫자 값, 변수, 그리고 연산자 <code>+</code>, <code>-</code>, <code>*</code>, <code>/</code>, <code>%</code>를 결합한 것입니다. <code>int</code> 두 값을 연산하면 <code>int</code>가 되고, <code>double</code>이 하나라도 있으면 <code>double</code>이 됩니다.</p>
      ${pre(A.lines, A.out)}
      <p>int 두 값을 나누면 몫의 <b>정수 부분</b>만 남습니다. 블록 ${A.a}개로는 ${A.b}개씩 묶은 완전한 묶음이 ${A.q}개 만들어집니다. <b>나머지 연산자</b> <code>%</code>는 남은 것을 구합니다. ${A.r} 나눗셈에 double이 있으면 결과는 몫 그 자체인 ${A.out[2]}입니다. (이 과정에서는 <code>%</code>를 <code>a ≥ 0</code>, <code>b &gt; 0</code>일 때만 사용합니다.)</p>
      <p><b>우선순위</b>: <code>*</code>, <code>/</code>, <code>%</code>가 <code>+</code>, <code>-</code>보다 먼저 적용됩니다. 우선순위가 같은 연산자는 왼쪽에서 오른쪽으로 계산하며, 괄호는 묶는 방식을 바꿉니다. 컴파일러는 컴파일할 때 이런 방식으로 값을 연산자와 묶습니다.</p>
      ${tbl(['expression', 'value'], M.PREC.map(([e, v]) => [code(e), code(v)]))}
      <p><code>1 / 2 * 4.0</code>에서 <code>1 / 2</code>는 정수 나눗셈이므로, double이 나오기 전에 이미 ${M.idiv(1, 2)}입니다.</p>
      <p>int를 int 0으로 나누면 그 줄이 실행될 때 <b>ArithmeticException</b>이 발생합니다. (double로 0을 나누는 것과 그때 생기는 특별한 double 값은 과정 범위 밖입니다.)</p>`,
    cam: cam('arith', -0.2, 0.4), lit: 'blocks', look: {}, scene: 'arith',
    fig: "17을 5로 나누기",
  },
  {
    kicker: '1.4', title: "대입문과 입력", sub: "오른쪽을 계산해 왼쪽에 저장",
    body: `
      <p class="lede"><b>대입 연산자</b> <code>=</code>는 오른쪽의 식을 하나의 값으로 계산해 왼쪽의 변수에 저장합니다.</p>
      <p>변수는 식에서 사용하기 전에 값을 받아야 하며, 그 값은 호환되는 자료형이어야 합니다. 첫 번째 대입이 변수를 <b>초기화</b>합니다. 이후의 대입은 값을 바꾸며, 이전 값은 사라집니다.</p>
      ${pre(M.SWAP.lines, M.SWAP.lines.map((_, k) => { const m = M.swapAfter(k); return Object.entries(m).map(([v, x]) => `${v} ${x}`).join(', '); }))}
      <p>그래서 두 변수의 값을 교환하려면 세 번째 변수가 필요합니다. <code>temp</code>가 없으면 <code>a = b</code>가 b가 가져가기 전에 a의 ${M.SWAP.a}을(를) 없애 버립니다. 그림은 복사본을 상자에서 상자로 옮깁니다. 원본은 자기 값을 그대로 가집니다.</p>
      <p>프로그램이 실행될 때 식은 하나의 값으로 계산되고, 그 값에는 자료형이 있습니다. <code>a + b</code>는 <code>int</code>이고, <code>a + 0.5</code>는 <code>double</code>입니다. <code>count = count + 1</code> 같은 문장은 등식이 아닙니다. count를 읽어 1을 더한 다음 결과를 다시 저장합니다.</p>
      <p>참조 변수에는 새 객체나 <code>null</code>을 대입할 수 있습니다. 리터럴 <b><code>null</code></b>은 그 참조가 어떤 객체와도 연결되어 있지 않다는 뜻입니다.</p>
      <p><code>a = b = 4;</code>처럼 식 안에서 대입하는 것은 과정 범위 밖입니다.</p>
      <p><b>입력</b>은 촉각, 청각, 시각, 텍스트일 수 있습니다. <code>Scanner</code> 클래스는 키보드로 입력한 텍스트를 읽는 방법 중 하나이며, 시험에서는 특정한 사용자 입력 방식을 묻지 않습니다.</p>`,
    cam: cam('assign', -0.2, 0.6), lit: 'copy', look: {}, scene: 'assign',
    fig: "교환",
  },
  {
    kicker: '1.5', title: "형변환", sub: "버림, 확대, 반올림",
    body: `
      <p class="lede">형변환 연산자 <code>(int)</code>와 <code>(double)</code>은 값을 한 기본 자료형에서 다른 기본 자료형으로 바꿉니다.</p>
      <p>double을 int로 형변환하면 <b>버려집니다</b>. 소수점 아래 숫자가 잘려 나가므로, 부호와 상관없이 값은 0 쪽으로 움직입니다.</p>
      ${tbl(['expression', 'value'], M.CASTEX.map(([e, v]) => [code(e), code(v)]))}
      <p>형변환은 바로 뒤에 오는 값에 적용됩니다. <code>(double) 7 / 2</code>는 7을 형변환한 다음 double로 나눕니다. <code>(double) (7 / 2)</code>는 정수 나눗셈을 먼저 하고 그 결과인 ${M.CASTEX[4][1]}을(를) 형변환합니다.</p>
      <p>일부 코드는 int를 double로 자동으로 <b>확대</b>합니다. <code>1 + 2.5</code>에서, 그리고 int를 double 변수에 저장할 때(1.2페이지)입니다.</p>
      <p>double을 가장 가까운 정수로 <b>반올림</b>하려면, 0에서 멀어지는 쪽으로 반 단위만큼 옮긴 다음 버립니다. <code>(int) (x + 0.5)</code>는 0 이상인 <code>x</code>에, <code>(int) (x - 0.5)</code>는 음수인 <code>x</code>에 씁니다.</p>
      ${tbl(['x', "(int) x", 'rounded'], M.CASTS.map(x => [code(x), code(M.trunc(x)), code(M.round(x))]))}
      <p>그림은 이것들을 각각 형변환합니다. 빨간색은 0 쪽으로 버리고, 파란색은 반만큼 옮긴 다음 버립니다.</p>`,
    cam: cam('cast', -0.2, 0.6), lit: 'trunc', look: {}, scene: 'cast',
    fig: "버림과 반올림",
  },
  {
    kicker: '1.5', title: "변수의 범위", sub: "정수 오버플로와 반올림 오차",
    body: `
      <p class="lede"><code>int</code>는 정해진 크기의 메모리, 즉 ${M.INT.bytes}바이트에 저장되므로 범위가 있습니다. <code>Integer.MIN_VALUE</code>부터 <code>Integer.MAX_VALUE</code>까지이며, 양 끝을 포함합니다.</p>
      ${tbl(['constant', 'value'], [["<code>Integer.MAX_VALUE</code>", code(M.INT.max)], ["<code>Integer.MIN_VALUE</code>", code(M.INT.min)]])}
      ${pre(M.OVF.lines, M.OVF.lines.map((_, k) => `n은 ${M.ovfAfter(k)}`))}
      <p>식의 계산 결과가 int 범위를 벗어나면 <b>정수 오버플로</b>가 일어납니다. 결과는 범위 안의 int이지만 기대한 값이 아닙니다. <code>MAX_VALUE</code>보다 1 큰 값은 <code>MIN_VALUE</code>입니다. 그림은 int를 원(비율은 맞지 않음)으로 그리고 이음매를 맨 위에 둡니다. 오류 메시지는 없으며, 프로그램은 잘못된 수로 계속 진행합니다.</p>
      <p>double은 한계가 다릅니다. double도 정해진 크기의 메모리에 저장되므로, 담을 수 있는 것보다 더 정밀한 결과는 표현할 수 있는 가장 가까운 값으로 반올림됩니다. 이것이 <b>반올림 오차</b>입니다.</p>
      ${pre([`System.out.println(${M.ROUNDOFF.a} + ${M.ROUNDOFF.b});`], [M.ROUNDOFF.sum])}
      <p>${M.ROUNDOFF.a}도 ${M.ROUNDOFF.b}도 정확한 이진수 형태가 없어서, 작은 오차가 합에 나타납니다. 반올림 오차를 피하려면 가능한 한 int 값을 사용하세요. 돈은 달러가 아니라 센트 단위로 셉니다. (이를 피하는 특별한 십진 자료형은 과정 범위 밖입니다.)</p>`,
    cam: cam('overflow', -0.2, 0.4), lit: 'n', look: {}, scene: 'overflow',
    fig: "int 원",
  },
  {
    kicker: '1.6', title: "복합 대입 연산자", sub: "+=, −=, *=, /=, %=, ++, −−",
    body: `
      <p class="lede"><b>복합 대입 연산자</b>는 변수의 값과 오른쪽 값 사이의 산술 연산을 한 다음, 그 결과를 변수에 대입합니다.</p>
      <p><code>score += 5</code>는 <code>score = score + 5</code>와 같은 일을 합니다. <code>-=</code>, <code>*=</code>, <code>/=</code>, <code>%=</code>도 마찬가지이며, int에 <code>/=</code>를 쓰면 정수 나눗셈입니다.</p>
      <p><b>후위 증가</b> 연산자 <code>++</code>는 숫자 변수에 1을 더해 저장하고, <b>후위 감소</b> 연산자 <code>--</code>는 1을 뺍니다.</p>
      ${pre(C.lines, C.vals.map(v => `score는 ${v}`))}
      <p>그림은 이 줄들을 실행하며 각 값을 테이프에 남깁니다. 종이에서도 같은 방식으로 추적하세요. 한 줄에 새 값 하나입니다.</p>
      <p>전위 형태(<code>++x</code>)와 다른 식 안에서의 증가(<code>arr[x++]</code>)는 과정 범위 밖입니다.</p>`,
    cam: cam('compound', -0.2, 0.6), lit: 'score', look: {}, scene: 'compound',
    fig: "변수 하나, 여러 번의 대입",
  },
  {
    kicker: '1.7–1.8', title: "라이브러리, API, 주석", sub: "직접 쓰지 않은 클래스 사용하기",
    body: `
      <p class="lede"><b>라이브러리</b>는 클래스의 모음입니다. <b>API</b>(애플리케이션 프로그래밍 인터페이스) 명세는 프로그래머에게 그 사용법을 알려 줍니다.</p>
      <p><b>클래스</b>는 참조 자료형을 정의합니다. 라이브러리 클래스는 <b>패키지</b>로 묶여 있습니다. String과 Math는 <code>java.lang</code>에, Scanner와 ArrayList는 <code>java.util</code>에 있습니다. 기존 클래스는 코드를 보지 않고도 객체를 만드는 데 쓸 수 있으며, 문서화 덕분에 사용할 수 있습니다.</p>
      <p>클래스의 <b>속성</b>은 그 클래스와 관련된 데이터로, 변수에 저장됩니다. String의 문자들이 그 예입니다. 클래스의 <b>행동</b>은 인스턴스가 할 수 있는 일, 또는 인스턴스에 할 수 있는 일이며, <b>메서드</b>로 정의됩니다. <code>length()</code>와 <code>substring</code>이 그 예입니다.</p>
      <p><b>주석</b>은 코드를 처음 쓴 프로그래머와 다른 사람에게 코드를 설명합니다. 컴파일러는 주석을 무시하고 주석은 실행되지 않습니다. Java에는 세 종류가 있습니다.</p>
      ${pre(['// a comment to the end of the line', '/* a block of comment,', "   여러 줄에 걸친 */", '/** a Javadoc comment, used to make API documentation */'])}
      <p>그림은 String을 선반에서 꺼내 <code>substring</code>의 문서를 펼칩니다.</p>
      <p><b>사전 조건</b>은 메서드가 기대한 대로 동작하려면 메서드가 실행되기 직전에 참이어야 하는 조건입니다. 메서드가 이를 검사하리라고 기대하지는 않습니다. <code>substring</code>을 호출할 때 <code>to</code>가 끝을 넘으면 사전 조건을 어기게 되고, 그 결과는 친절한 답이 아니라 예외입니다.</p>
      <p><b>사후 조건</b>은 메서드가 실행된 뒤에 언제나 참이어야 하는 조건입니다. 반환되는 값이나 이후 객체 속성의 값처럼 결과를 설명합니다.</p>`,
    cam: cam('api', -0.2, 0.3), lit: 'doc', look: {}, scene: 'api',
    fig: "라이브러리와 그 문서",
  },
  {
    kicker: '1.9', title: "메서드 시그니처", sub: "매개변수, 인수, 반환값",
    body: `
      <p class="lede"><b>메서드</b>는 호출될 때만 실행되는, 이름 붙은 코드 블록입니다. <b>블록</b>은 중괄호로 묶은 모든 코드입니다.</p>
      <p><b>절차 추상화</b>: 메서드가 어떻게 쓰였는지 몰라도 무엇을 하는지만 알면 사용할 수 있습니다. 헤더에 필요한 정보가 나와 있습니다.</p>
      ${pre(["public static double pow(double base, double exponent)"])}
      <p><b>매개변수</b>는 헤더에 선언되어 메서드 안에서 쓰이는 변수입니다(<code>base</code>, <code>exponent</code>). <b>메서드 시그니처</b>는 메서드의 이름과 매개변수 자료형의 순서 있는 목록입니다. <code>pow(double, double)</code>이 그 예입니다. 매개변수가 없는 메서드는 목록이 비어 있습니다. <code>length()</code>가 그 예입니다.</p>
      <p><b>인수</b>는 메서드를 호출할 때 전달하는 값입니다. 인수는 매개변수와 개수와 순서가 같아야 합니다. 인수는 <b>값으로 전달</b>됩니다. 각 매개변수는 인수의 복사본으로 시작합니다. 그림에서 ${P.base}과(와) ${P.exp}은(는) 복사본 ${P.args[0]}과(와) ${P.args[1]}이(가) 됩니다.</p>
      ${pre(P.lines, ['', P.r])}
      <p><b>void가 아닌</b> 메서드는 반환형의 값을 반환합니다. 이를 쓰려면 변수에 저장하거나 식에 사용합니다. <b>void</b> 메서드는 아무것도 반환하지 않으므로 식의 일부가 될 수 없습니다. <code>int x = System.out.println(5);</code>는 컴파일되지 않습니다.</p>
      <p>이름이 같고 시그니처가 다른 메서드가 여러 개 있으면 메서드가 <b>오버로딩</b>되었다고 합니다. <code>Math.abs(int)</code>와 <code>Math.abs(double)</code>이 그 예입니다. 인수에 따라 어느 것이 실행될지 정해집니다.</p>
      <p>호출은 문장의 순서를 끊습니다. 메서드의 문장이 먼저 실행되고, 마지막 문장(또는 <code>return</code>)이 실행되면 제어가 호출 바로 다음으로 돌아옵니다.</p>`,
    cam: cam('method', -0.2, 0.4), lit: 'pow', look: {}, scene: 'method',
    fig: "기계로서의 메서드",
  },
  {
    kicker: '1.10–1.11', title: "클래스 메서드와 Math 클래스", sub: "정적 메서드와 Math.random()",
    body: `
      <p class="lede"><b>클래스 메서드</b>는 특정 객체가 아니라 클래스에 속합니다. 헤더에 키워드 <code>static</code>이 있고, 클래스 이름과 점 연산자로 호출합니다. <code>Math.sqrt(2.0)</code>이 그 예입니다. 메서드를 정의한 클래스 안에서는 클래스 이름을 생략할 수 있습니다.</p>
      <p><b>Math</b> 클래스는 <code>java.lang</code>에 있어서 import 없이 쓸 수 있으며, 클래스 메서드만 있습니다. Java Quick Reference에는 다섯 가지가 나와 있습니다.</p>
      ${tbl(['method', 'returns'], [["<code>static int abs(int x)</code>", "int의 절댓값"], ["<code>static double abs(double x)</code>", "double의 절댓값"], ["<code>static double pow(double base, double exponent)</code>", "base의 exponent제곱"], ["<code>static double sqrt(double x)</code>", "음이 아닌 제곱근"], ["<code>static double random()</code>", "0.0 이상 1.0 미만의 double"]])}
      <p><code>Math.random()</code>의 범위는 0.0을 포함하고(<b>포함</b> 끝점) 1.0을 포함하지 않습니다(<b>제외</b> 끝점). 산술과 형변환으로 원하는 범위로 옮깁니다.</p>
      ${pre([RD.line])}
      <p>그림은 단계별로 보여 줍니다. <code>* ${RD.n}</code>는 [0.0, 1.0)을 [0.0, ${RD.n}.0)으로 늘립니다. <code>(int)</code>는 각 부분을 0, 1, …, ${RD.n - 1}(으)로 버려서 ${RD.n}개의 같은 부분이 되므로 ${RD.n}개의 값이 똑같이 나올 수 있습니다. <code>+ ${RD.lo}</code>는 이를 ${RD.lo}, …, ${RD.lo + RD.n - 1}(으)로 옮깁니다. 일반적으로 <code>(int) (Math.random() * count) + low</code>는 <code>count</code>개의 int 중 하나를 주며, 그 시작은 <code>low</code>입니다.</p>
      <p>${RD.k}번 굴린 결과는 ${rollCounts.map((n, i) => `${n} on ${i + RD.lo}`).join(', ')}이었습니다. 짧게 반복하면 똑같이 나올 수 있다는 것이 똑같이 자주 나온다는 뜻은 아닙니다.</p>`,
    cam: cam('random', -0.2, 0.3), lit: 'range', look: {}, scene: 'random',
    fig: "확대하고 옮긴 Math.random()",
  },
  {
    kicker: '1.12', title: "객체: 클래스의 인스턴스", sub: "설계도와 그것이 만드는 것",
    body: `
      <p class="lede"><b>클래스</b>는 객체의 속성과 행동을 정식으로 구현한 것, 곧 설계도입니다. <b>객체</b>는 클래스의 구체적인 <b>인스턴스</b>로, 그 속성에 대해 자신만의 값을 가집니다.</p>
      <p>그림은 가상의 클래스 Book을 사용합니다. 속성은 두 가지(제목과 쪽수)이고 행동도 두 가지(<code>getTitle()</code>과 <code>getPages()</code>)입니다. 이 클래스로 찍어 낸 Book마다 자기 제목과 쪽수가 있습니다. ${M.BOOKS.map(b => `"${b.title}", ${b.pages}`).join('; ')}</p>
      <p>관련된 클래스들은 공통 속성과 행동을 한 클래스, 곧 <b>상위 클래스</b>에 두어 함께 쓸 수 있습니다. 이를 확장한 클래스인 <b>하위 클래스</b>는 같은 코드를 다시 쓰지 않고도 그 속성과 행동을 이어받습니다. 이것이 <b>상속</b> 관계입니다. (상속을 설계하고 쓰는 것은 과정 범위 밖입니다.)</p>
      <p>Java의 모든 클래스는 <b>Object</b> 클래스의 하위 클래스이므로, 모든 객체에 <code>toString()</code>이나 <code>equals</code> 같은 메서드가 있습니다.</p>
      <p>참조 자료형 변수는 <b>객체 참조</b>를 담습니다. 객체의 메모리 주소라고 생각할 수 있으며, 그림의 화살표가 이것이고 객체 자체는 아닙니다.</p>
      ${pre(["Book b;", "String s;"], ["b는 Book에 대한 참조를 담을 수 있음", "s는 String에 대한 참조를 담을 수 있음"])}`,
    cam: cam('blueprint', -0.2, 0.4), lit: 'class', look: {}, scene: 'blueprint',
    fig: "클래스와 그 객체",
  },
  {
    kicker: '1.13', title: "객체 생성과 저장", sub: "new, 생성자, null",
    body: `
      <p class="lede">객체는 키워드 <b><code>new</code></b> 뒤에 클래스의 <b>생성자</b> 중 하나를 호출해 만듭니다.</p>
      <p>생성자의 이름은 클래스 이름과 같습니다. 생성자의 <b>시그니처</b>는 그 이름과 매개변수 자료형의 순서 있는 목록이며, 헤더에는 매개변수의 자료형과 이름이 나옵니다. 가상의 Book 문서에는 다음이 나와 있습니다.</p>
      ${pre(M.BOOK_DOC)}
      <p>시그니처가 다른 생성자가 두 개 있습니다. 생성자가 <b>오버로딩</b>되었으며, 인수에 따라 어느 것이 호출될지 정해집니다. <code>new Book("${B0.title}")</code>은 두 번째를 호출합니다.</p>
      ${pre(M.NEWOBJ)}
      <p>그림은 첫 번째 줄을 순서대로 실행합니다. <code>new</code>가 Book을 위한 메모리를 만들고, 생성자가 실행되어 매개변수가 속성의 초깃값을 정합니다. 그다음 새 객체에 대한 참조가 <code>b</code>에 저장됩니다. 메서드 호출처럼 생성자 호출도 문장의 순서를 끊으며, 마지막 문장이 실행되면 제어가 호출 바로 다음으로 돌아옵니다.</p>
      <p>생성자 인수는 매개변수 자료형과 개수와 순서가 맞아야 하며 값으로 전달됩니다. <code>new Book(${B0.pages}, "${B0.title}")</code>는 int 다음에 String을 받는 생성자가 없으므로 컴파일되지 않습니다.</p>
      <p>참조 자료형 변수는 객체 참조를 담거나, 객체가 없으면 <code>null</code>을 담습니다. <code>c</code>는 아무것도 가리키지 않습니다.</p>`,
    cam: cam('newobj', -0.2, 0.4), lit: 'nobj', look: {}, scene: 'newobj',
    fig: "new Book(…)",
  },
  {
    kicker: '1.14', title: "인스턴스 메서드 호출", sub: "점 연산자와 null",
    body: `
      <p class="lede"><b>인스턴스 메서드</b>는 클래스의 객체에 대해 호출하며, 객체 이름, 점 연산자, 메서드를 씁니다. <code>b.getPages()</code>가 그 예입니다.</p>
      ${pre(M.CALL, [`p는 ${B0.pages}`, 'NullPointerException'])}
      <p>호출은 <code>b</code>에 있는 참조를 따라 그 객체로 가서 그 객체에 대해 <code>getPages()</code>를 실행하고, 반환된 int(${B0.pages})는 <code>p</code>에 저장됩니다. 다른 Book 객체라면 자신의 쪽수로 답할 것입니다.</p>
      <p><code>c</code>는 <code>null</code>입니다. 화살표를 따라갈 객체가 없습니다. null 참조에 메서드를 호출하면 그 줄이 실행될 때 <b>NullPointerException</b>이 발생합니다. 컴파일은 됩니다. 컴파일러는 Book에 <code>getPages()</code>가 있는지만 확인하기 때문입니다.</p>
      <p>1.10페이지의 클래스 메서드와 비교해 보세요. <code>Math.sqrt(x)</code>는 클래스에 대해 호출하고, <code>s.length()</code>는 String 객체 하나에 대해 호출하여 그 문자열에 대해서만 답합니다.</p>`,
    cam: cam('call', -0.2, 0.3), lit: 'callpt', look: {}, scene: 'call',
    fig: "참조를 통한 호출",
  },
  {
    kicker: '1.15', title: "String 객체", sub: "불변이며, 연결하면 새 객체가 만들어짐",
    body: `
      <p class="lede"><b>String</b> 객체는 문자들의 나열을 나타냅니다. 문자열 리터럴 <code>"cat"</code>으로 만들거나 생성자 <code>new String("cat")</code>으로 만듭니다. String은 <code>java.lang</code>에 있어서 기본으로 사용할 수 있습니다.</p>
      <p>String 객체는 <b>불변</b>입니다. 한번 만들어지면 그 문자는 바뀌지 않습니다. String에 대해 호출한 메서드는 그것을 바꾸지 않고 새 값을 반환합니다.</p>
      ${pre(M.CONCAT_RUN.map(r => r.line), M.CONCAT_RUN.map(r => `${r.v}은(는) "${r.s}"`))}
      <p><code>+</code>와 <code>+=</code>는 String을 <b>연결</b>하여 <b>새</b> String 객체를 만듭니다. 그림에서 <code>s = s + "s"</code>는 "${M.CONCAT_RUN[1].s}"을(를) 만들어 s가 그것을 가리키게 하고, "${M.CONCAT_RUN[0].s}" 객체는 여전히 "${M.CONCAT_RUN[0].s}" 그대로입니다.</p>
      <p>기본 자료형을 String과 연결하면 String으로 바뀝니다. <code>+</code>는 왼쪽에서 오른쪽으로 계산하므로 String이 처음 나오는 위치가 중요합니다. <code>${M.CONCAT_RUN[2].line.split(' = ')[1].slice(0, -1)}</code>에서는 각 숫자가 텍스트로 이어 붙고, <code>${M.CONCAT_RUN[3].line.split(' = ')[1].slice(0, -1)}</code>에서는 1 + 2를 int로 먼저 더합니다.</p>
      <p>어떤 객체든 String과 연결할 수 있습니다. Java는 그 객체의 <code>toString</code> 메서드를 호출하며, 이 메서드는 모든 클래스가 Object로부터 물려받고 객체를 나타내는 문자열을 반환합니다. 하위 클래스는 흔히 이것을 <b>오버라이딩</b>합니다(상위 클래스와 시그니처가 같고 자신만의 동작을 하는 public 메서드). 이런 오버라이딩을 직접 쓰는 것은 과정 범위 밖입니다.</p>`,
    cam: cam('concat', -0.2, 0.5), lit: 'sobjs', look: {}, scene: 'concat',
    fig: "연결하면 새 객체가 만들어짐",
  },
  {
    kicker: '1.15', title: "String 메서드", sub: "인덱스, 길이, substring, indexOf",
    body: `
      <p class="lede">String의 문자에는 0부터 길이보다 1 작은 값까지의 <b>인덱스</b>가 있습니다. 이 범위를 벗어난 인덱스를 쓰면 <b>StringIndexOutOfBoundsException</b>이 발생합니다.</p>
      <p>Java Quick Reference에는 다음 String 메서드(와 생성자)가 나와 있습니다. <code>split</code>은 4.6 주제의 텍스트 파일과 함께 나옵니다.</p>
      ${tbl(['method', 'returns'], [["<code>int length()</code>", "문자의 개수"], ["<code>String substring(int from, int to)</code>", "인덱스 <code>from</code>부터 인덱스 <code>to - 1</code>까지의 문자들"], ["<code>String substring(int from)</code>", "<code>substring(from, length())</code>"], ["<code>int indexOf(String str)</code>", "<code>str</code>가 처음 나오는 위치의 인덱스. 없으면 −1"], ["<code>boolean equals(Object other)</code>", "다음 페이지"], ["<code>int compareTo(String other)</code>", "다음 페이지"]])}
      ${pre([`String s = "${M.WORD}";`, ...M.SOPS.map(o => o.code + ';')], ['', ...M.SOPS.map(o => o.res)])}
      <p><code>to</code>는 <b>제외되는</b> 첫 번째 인덱스이므로 <code>substring(from, to)</code>에는 <code>to - from</code>개의 문자가 있습니다. <code>indexOf</code>는 처음 나온 위치만 찾습니다. "NA"는 인덱스 ${M.WORD.indexOf('NA', M.SOPS[3].at + 1)}에서도 시작합니다.</p>
      <p><code>index</code>에 있는 문자 하나만 담은 문자열은 <code>substring(index, index + 1)</code>입니다.</p>`,
    cam: cam('tiles', -0.2, 0.5), lit: 'chars', look: {}, scene: 'tiles',
    fig: "인덱스 위의 타일",
  },
  {
    kicker: '1.15', title: "문자열 비교", sub: "equals, compareTo, 그리고 ==가 아닌 이유",
    body: `
      <p class="lede"><code>equals</code>는 두 String이 같은 문자열을 가지고 있는지 묻습니다. <code>compareTo</code>는 어느 쪽이 먼저인지 묻습니다.</p>
      ${pre(CMP.lines, CMP.out)}
      <p><code>a</code>와 <code>b</code>는 같은 문자를 가진 서로 다른 두 객체를 참조합니다. <code>a.equals(b)</code>는 문자를 쌍마다 비교하므로 ${CMP.out[3]}입니다. <code>a == b</code>는 참조를, 곧 같은 객체를 가리키는지를 비교하므로 ${CMP.out[2]}입니다. String은 <code>equals</code>로 비교하세요. (<code>==</code>로 참조를 비교하는 내용은 2.6 주제에서 다시 나옵니다.)</p>
      <p><code>a.compareTo(other)</code>는 <code>a</code>가 <code>other</code>보다 앞이면 0보다 작은 값을, 둘이 같으면 0을, <code>a</code>가 뒤이면 0보다 큰 값을 반환합니다. String은 알파벳 순서로 정렬되며, 처음으로 다른 문자가 순서를 정합니다. "${CMP.a}"과(와) "${CMP.c}"은(는) 인덱스 ${CMP.diff}까지 같고, 거기서 '${CMP.a[CMP.diff]}'이(가) '${CMP.c[CMP.diff]}'보다 뒤에 오므로 결과는 양수입니다. 부호만 믿으세요. Quick Reference가 보장하는 것은 그것뿐입니다.</p>
      <p>이 과정에서는 <code>equals</code>를 String과 다른 String을 비교하는 데만 사용합니다.</p>`,
    cam: cam('compare', -0.2, 0.5), lit: 'cmpobjs', look: {}, scene: 'compare',
    fig: "문자는 같고 객체는 다름",
  },
];

const step = (s, key, n) => M.stepAt(M.U(s, key), n);
export const PLATES = {
  cells: { text: "각 변수는 이름과 자료형이 있는 메모리 속 상자입니다. int 상자는 값을 담고, String 상자는 참조를 담습니다.", facts: s => { const m = M.refsAfter(step(s, 'refs', 5).k); return [['score', m.score ?? '—'], ['copy', m.copy ?? '—']]; } },
  object: { text: "String 객체: 문자는 어떤 변수가 아니라 여기에 있습니다.", facts: () => [['characters', `"${R.name}"`], ["이를 가리키는 참조", "name과 other"]] },
  refs: { text: "참조는 화살표로 그립니다. other = name은 화살표를 복사하므로 두 변수가 같은 객체 하나를 참조합니다.", facts: () => [['objects', '1'], ['references', '2']] },
  value: { text: "상자 사이를 오가는 기본 자료형 값입니다. 대입하면 복사되고, 원래 상자는 자기 값을 그대로 가집니다.", facts: () => [['copied', R.score], ["그다음 copy를 다음 값으로 설정", R.later]] },
  pipeline: { text: "소스 코드가 바이트코드로 컴파일되고, 이것을 Java 가상 머신이 실행합니다. 오류는 발견된 곳에서 프로그램을 멈춥니다.", facts: () => M.STATIONS.map((n, i) => [`${i + 1}`, n]) },
  compiler: { text: "컴파일러가 언어의 규칙에 맞는지 코드를 검사합니다. 구문 오류는 여기서 잡히며, 무엇이든 실행하기 전에 고쳐야 합니다.", facts: () => [['catches', "구문 오류"], ['message', syn.msg]] },
  jvm: { text: "JVM이 프로그램을 실행합니다. 예외 같은 런타임 오류는 여기서 프로그램을 비정상적으로 멈춥니다.", facts: () => [['catches', "런타임 오류"], ['message', exc.msg]] },
  program: { text: "프로그램 세 개, 각각 한 종류의 오류가 있습니다. 구문 오류, 런타임 오류, 논리 오류입니다.", facts: s => { const a = M.compileAt(M.U(s, 'compile')); return [['program', `3개 중 ${a.pass + 1}개`], ['error', M.COMPILE[a.pass].kind]]; } },
  typed: { text: "기본 자료형 세 가지의 변수 다섯 개입니다. 자료형은 값의 집합입니다. int 상자에는 정수, double 상자에는 실수, boolean 상자에는 true 또는 false가 들어갑니다.", facts: () => M.TYPES.map(t => [t.line, t.error ? "컴파일 오류" : t.stored]) },
  literal: { text: "리터럴은 코드에 쓴 그대로의 값입니다. int 리터럴은 double 변수로 확대되어 들어가고, double 리터럴은 int 변수에 들어가지 않습니다.", facts: () => [["7을 double에", M.TYPES[3].stored], ["2.5를 int에", "컴파일 오류"]] },
  console: { text: "콘솔입니다. print는 출력한 내용 뒤에 커서를 두고, println은 커서를 새 줄로 옮깁니다. 이스케이프 시퀀스: \\\" \\\\ \\n.", facts: () => M.consoleAt(M.PRINT.length).split('\n').map((l, i) => [`line ${i + 1}`, esc(l)]) },
  blocks: { text: `블록 ${A.a}개를 ${A.b}개씩 나눕니다. 완전한 묶음은 ${A.a} / ${A.b}, 남는 블록은 ${A.a} % ${A.b}입니다.`, facts: () => A.lines.map((l, i) => [esc(l.slice(19, -2)), A.out[i]]) },
  fraction: { text: `나눗셈에 double이 있으면 남은 블록은 묶음의 일부분으로 계산됩니다. ${A.b} 중 ${A.r}입니다.`, facts: () => [[`${A.a}.0 / ${A.b}`, A.out[2]]] },
  vars: { text: "int 변수 세 개입니다. 대입할 때마다 상자의 값이 바뀌고, 이전 값은 사라집니다.", facts: s => { const m = M.swapAfter(step(s, 'assign', 5).k); return ['a', 'b', 'temp'].map(v => [v, m[v] ?? '—']); } },
  copy: { text: "오른쪽 식의 값이 왼쪽 변수에 복사됩니다.", facts: () => [['before', `a ${M.SWAP.a}, b ${M.SWAP.b}`], ['after', `a ${M.swapAfter(4).a}, b ${M.swapAfter(4).b}`]] },
  numline: { text: "수직선이며, 눈금에 int가 있습니다.", facts: () => M.CASTS.map(x => [`x = ${x}`, `(int) ${M.trunc(x)}, 반올림 ${M.round(x)}`]) },
  double: { text: "형변환하기 전의 double입니다.", facts: s => [['x', M.castAt(M.U(s, 'cast')).x]] },
  trunc: { text: "(int)는 소수점 아래 숫자를 잘라 냅니다. 양수는 내려가고 음수는 올라갑니다. 언제나 0 쪽입니다.", facts: s => { const x = M.castAt(M.U(s, 'cast')).x; return [['x', x], ["(int) x", M.trunc(x)]]; } },
  round: { text: "0.5를 더하고(x가 음수이면 빼고) 버립니다. 가장 가까운 정수가 됩니다.", facts: s => { const x = M.castAt(M.U(s, 'cast')).x; return [['x', x], [`(int) (x ${x >= 0 ? '+' : '-'} 0.5)`, M.round(x)]]; } },
  ring: { text: `모든 int를 순서대로 원(비율은 맞지 않음)으로 나타냈습니다. ${M.INT.bytes}바이트에 MIN_VALUE부터 MAX_VALUE까지의 값이 들어 있습니다. MAX_VALUE에 1을 더하면 이음매를 넘어갑니다.`, facts: () => [['MAX_VALUE', M.INT.max], ['MIN_VALUE', M.INT.min]] },
  n: { text: "n을 한 번에 1씩 더합니다. MAX_VALUE를 넘으면 MIN_VALUE로 돌아갑니다. 오류 없이 일어나는 정수 오버플로입니다.", facts: s => { const st = step(s, 'overflow', M.OVF.lines.length); return [['n', M.ovfAfter(Math.max(st.k, 0))]]; } },
  score: { text: "복합 대입으로 바뀌는 int 변수 하나입니다.", facts: s => { const st = step(s, 'compound', C.lines.length); return [['line', st.k >= 0 ? esc(C.lines[st.k]) : '—'], ['score', st.k >= 0 ? C.vals[st.k] : '—']]; } },
  tape: { text: "각 줄 다음의 score 값을 순서대로 나타냅니다.", facts: () => C.lines.map((l, i) => [esc(l), C.vals[i]]) },
  op: { text: "x op= y는 x = x op y를 뜻합니다. 이전 값에 대해 산술 연산을 하고 나서 대입합니다.", facts: () => [["score += 5", "score = score + 5"], ['score++', "score = score + 1"]] },
  library: { text: "패키지로 묶인 클래스입니다. String과 Math처럼 java.lang에 있는 클래스는 기본으로 사용할 수 있습니다.", facts: () => M.PKGS.map(p => [p.name, p.classes.join(', ')]) },
  doc: { text: "Javadoc 주석에 나온 문서입니다. substring이 하는 일, 사전 조건, 시그니처가 있어서 코드를 보지 않고도 사용할 수 있습니다.", facts: () => [['signature', 'substring(int, int)'], ['returns', "새 String"]] },
  pow: { text: "Math.pow: double 매개변수 두 개를 받고 double을 반환합니다. int 인수는 double 매개변수로 확대됩니다.", facts: () => [['signature', 'pow(double, double)'], ['returns', P.r]] },
  println: { text: "println은 void입니다. 출력만 하고 저장할 값은 반환하지 않습니다.", facts: () => [['prints', P.r], ['returns', 'nothing']] },
  result: { text: "r은 호출이 반환한 값을 저장합니다.", facts: () => [['r', P.r]] },
  args: { text: "인수입니다. 각 매개변수는 인수의 복사본으로 시작합니다. 값에 의한 호출입니다.", facts: () => [['base', P.args[0]], ['exponent', P.args[1]]] },
  ret: { text: "메서드의 반환형인 double의 반환값입니다.", facts: () => [['Math.pow(' + P.base + ', ' + P.exp + ')', P.r]] },
  range: { text: "Math.random()의 범위를 곱셈으로 늘리고, (int)로 잘라 정수로 만들고, 덧셈으로 옮깁니다.", facts: () => [['Math.random()', "0.0 ≤ x < 1.0"], [`* ${RD.n}`, `0.0 ≤ x < ${RD.n}.0`], ['(int)', `0 … ${RD.n - 1}`], [`+ ${RD.lo}`, `${RD.lo} … ${RD.lo + RD.n - 1}`]] },
  bars: { text: `${RD.k}번 굴렸습니다. 각 값이 범위에서 똑같은 몫을 차지하므로 나올 가능성이 모두 같습니다.`, facts: s => M.rollCounts(M.randAt(M.U(s, 'random')).drop).map((n, i) => [`${i + RD.lo}`, n]) },
  roll: { text: "한 번 굴리기: 임의의 double이 식을 거쳐 int가 됩니다.", facts: () => [["각 값이 나올 확률", `${RD.n}분의 1`]] },
  class: { text: "클래스: 모든 Book이 가진 속성과 모든 Book이 할 수 있는 행동의 이름을 붙인 설계도입니다. 가상의 예입니다.", facts: () => [['attributes', "title, pages"], ['behaviors', 'getTitle(), getPages()']] },
  objclass: { text: "Object, Java 모든 클래스의 상위 클래스입니다.", facts: () => [["Book은", "Object의 하위 클래스"]] },
  instances: { text: "객체: Book의 인스턴스이며, 각각 자신만의 속성 값이 있습니다.", facts: () => M.BOOKS.map((b, i) => [`object ${i + 1}`, `"${b.title}", ${b.pages}`]) },
  nvars: { text: "Book 자료형의 참조 변수입니다. b는 참조를 담게 되고, c는 null을 담습니다.", facts: () => [['b', "참조"], ['c', 'null']] },
  nobj: { text: "new가 만든 객체입니다. 생성자가 매개변수로 속성을 설정했습니다.", facts: () => [['title', `"${B0.title}"`], ['pages', B0.pages]] },
  nref: { text: "새 객체에 대한 참조이며, 맨 마지막에 b에 저장됩니다.", facts: () => [['b', "→ Book 객체"]] },
  nargs: { text: "생성자의 인수가 순서대로 매개변수에 복사됩니다. String 다음에 int입니다.", facts: () => [['signature', 'Book(String, int)']] },
  cvars: { text: "b는 Book을 참조하고, c는 null입니다.", facts: () => [['b', "→ Book"], ['c', 'null']] },
  cobj: { text: "b가 참조하는 객체입니다. getPages()는 자신의 쪽수로 답합니다.", facts: () => [['pages', B0.pages]] },
  cref: { text: "호출은 이 화살표를 따라 객체로 갑니다.", facts: () => [['b.getPages()', B0.pages]] },
  p: { text: "p는 getPages()가 반환한 int를 저장합니다.", facts: () => [['p', B0.pages]] },
  callpt: { text: "메서드 호출은 참조를 따라 갑니다. c에서는 따라갈 것이 없습니다. NullPointerException이 발생합니다.", facts: s => { const c = M.callAt(M.U(s, 'call')); return [['call', c.line >= 0 ? M.CALL[c.line] : '—'], ['result', c.npe ? 'NullPointerException' : c.back > 0.98 ? B0.pages : '—']]; } },
  cret: { text: "반환된 int가 p에 복사됩니다.", facts: () => [['value', B0.pages]] },
  svars: { text: "String 변수는 문자가 아니라 참조를 담습니다.", facts: () => M.CONCAT_RUN.filter((r, i, a) => a.findLastIndex(x => x.v === r.v) === i).map(r => [r.v, `"${r.s}"`]) },
  sobjs: { text: "String 객체입니다. 연결할 때마다 새 객체가 만들어졌고, 바뀐 것은 하나도 없습니다.", facts: () => M.CONCAT_RUN.map((r, i) => [`object ${i + 1}`, `"${r.s}"`]) },
  srefs: { text: "s는 새 객체를 가리키게 되었습니다. 이전 객체는 바뀌지 않았고, 이제 여기 있는 어떤 변수도 그것을 참조하지 않습니다.", facts: () => [["이전의 s", `"${M.CONCAT_RUN[0].s}"`], ["이후의 s", `"${M.CONCAT_RUN[1].s}"`]] },
  chars: { text: `"${M.WORD}": 인덱스 0부터 ${M.WORD.length - 1}까지 문자 ${M.WORD.length}개.`, facts: s => { const op = M.SOPS[M.sopAt(M.U(s, 'tiles')).i]; return [['call', op.code], ['returns', op.res]]; } },
  window: { text: "indexOf는 문자열을 따라 텍스트를 밀면서 처음으로 일치하는 곳에서 멈춥니다. 일치하는 곳이 없으면 −1입니다.", facts: () => M.SOPS.filter(o => o.find).map(o => [o.code, o.res]) },
  bounds: { text: "from은 가져오는 첫 번째 인덱스이고, to는 제외되는 첫 번째 인덱스입니다.", facts: () => M.SOPS.filter(o => o.from !== undefined).map(o => [o.code, o.res]) },
  cmpvars: { text: "서로 다른 두 객체에 대한 참조를 담은 String 변수 두 개입니다.", facts: () => [["a == b", CMP.out[2]]] },
  cmpobjs: { text: "문자가 같은 두 객체입니다. equals는 문자를 비교하고, ==는 어느 객체인지를 비교합니다.", facts: () => [['a.equals(b)', CMP.out[3]], ["a == b", CMP.out[2]]] },
  cmppeach: { text: `compareTo는 문자를 하나씩 비교하며, 처음으로 다른 곳이 순서를 정합니다.`, facts: () => [["처음으로 다른 곳", `index ${CMP.diff}`], [`"${CMP.a}".compareTo("${CMP.c}")`, 'positive']] },
  cmprefs: { text: "참조입니다. a == b는 두 화살표가 한 객체를 가리킬 때만 true입니다.", facts: () => [["같은 객체", 'no']] },
};
