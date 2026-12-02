// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and every number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// a listing on the page; note(i) may add a comment after line i
const pre = (lines, note = () => '') => `<pre class="code">${lines.map((l, i) => esc(l) + (note(i) ? `   <span class="c">// ${esc(note(i))}</span>` : '')).join('\n')}</pre>`;
const list = a => `{${a.join(', ')}}`;
const brk = a => `[${a.join(', ')}]`;
const C = s => `<code>${esc(s)}</code>`;
const S = M.ALGO_STATS, LIN = M.LIN_T.map(t => M.linearSearch(M.LIN_A, t)), BIN = M.BIN_T.map(t => M.binarySearch(M.BIN_A, t));
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const insPasses = M.insertionPasses(M.SORT_A);
const passTable = `<table class="data"><tr><th>패스 후</th><th>선택 정렬</th><th>삽입 정렬</th></tr>${M.SEL_RUN.passes.map((p, k) => `<tr><td>${k + 1}</td><td>${C(list(p))}</td><td>${C(list(insPasses[k]))}</td></tr>`).join('')}</table>`;
const methods = `<table class="data"><tr><th>메서드</th><th>하는 일</th></tr>
  <tr><td>${C("int size()")}</td><td>요소의 개수</td></tr>
  <tr><td>${C("boolean add(E obj)")}</td><td>obj를 끝에 덧붙이고 true를 반환</td></tr>
  <tr><td>${C("void add(int index, E obj)")}</td><td>obj를 index(0 ≤ index ≤ size)에 삽입하고, index 이상 위치의 요소를 오른쪽으로 옮김. size가 1 늘어남</td></tr>
  <tr><td>${C("E get(int index)")}</td><td>index 위치의 요소를 반환</td></tr>
  <tr><td>${C("E set(int index, E obj)")}</td><td>index 위치의 요소를 obj로 바꾸고, 그 자리에 있던 요소를 반환</td></tr>
  <tr><td>${C("E remove(int index)")}</td><td>index 위치의 요소를 제거하고, 그 위의 요소를 왼쪽으로 옮김. size가 1 줄어듦. 제거한 요소를 반환</td></tr></table>`;
const scanner = `<table class="data"><tr><th>멤버</th><th>하는 일</th></tr>
  <tr><td>${C('File(String pathname)')}</td><td>이름을 가진 파일의 File</td></tr>
  <tr><td>${C('Scanner(File f)')}</td><td>파일을 읽는 Scanner</td></tr>
  <tr><td>${C("int nextInt()")}, ${C("double nextDouble()")}, ${C("boolean nextBoolean()")}</td><td>다음 int, double, boolean. 다음 토큰이 그 자료형이 아니면 ${C('InputMismatchException')} 발생</td></tr>
  <tr><td>${C("String next()")}</td><td>다음 토큰을 String으로 반환</td></tr>
  <tr><td>${C("String nextLine()")}</td><td>현재 줄의 나머지(다른 Scanner 메서드 바로 뒤에서는 빈 문자열일 수 있음)</td></tr>
  <tr><td>${C("boolean hasNext()")}</td><td>읽을 토큰이 더 있으면 true</td></tr>
  <tr><td>${C("void close()")}</td><td>스캐너와 파일을 닫음</td></tr></table>`;
const R = M.CREATE_RUN, DR = M.DATA_RUN, G = M.GRID_RUN;
const SCORE_AFTER = M.SCORE_PTS.map(p => p + M.SCORE_BONUS).join(' and '), LIN_ALL = M.BIN_A.length;

export const PAGES = [
  {
    kicker: "4장", title: "데이터 컬렉션", sub: "배열, ArrayList, 탐색, 정렬",
    body: `
      <p class="lede"><b>컬렉션</b>은 관련된 여러 값을 하나의 이름으로 보관합니다. <b>1차원 배열</b>, <b>ArrayList</b>, <b>2차원 배열</b>이 있습니다. 각 값인 <b>요소</b>는 0부터 세는 <b>인덱스</b>로 접근합니다.</p>
      <p>그림은 <b>삽입 정렬</b>로 정렬되는 ${C(`int[] a = ${list(M.COVER)};`)}입니다. 다음 요소(빨강)를 꺼내 들고, 정렬된 부분(파랑)을 오른쪽으로 밀어 빈자리를 만든 뒤, 그 자리에 놓습니다. 이 ${M.COVER.length}개의 값을 정렬하는 데 비교 ${M.COVER_SORT.cmp}번과 이동 ${M.COVER_SORT.shifts}번이 들고, 결과는 ${C(list(M.COVER_SORT.a))}입니다.</p>
      <p>AP Computer Science A 4단원은 가장 큰 단원으로, 객관식 영역의 <b>30–40%</b>를 차지하며 자유 응답 네 문항 중 두 문항(ArrayList를 이용한 데이터 분석, 2차원 배열)의 주제입니다.</p>
      <p>흐름은 다음과 같습니다. 데이터와 윤리(4.1–4.2), 배열의 생성, 순회, 표준 알고리즘(4.3–4.5), 텍스트 파일 읽기(4.6), 래퍼 클래스(4.7), ArrayList(4.8–4.10), 2차원 배열(4.11–4.13), 탐색과 정렬(4.14–4.15), 재귀와 이진 탐색, 병합 정렬(4.16–4.17).</p>`,
    cam: cam([0, 0.8, 0], 22), lit: 'cArr', look: { p: 0 }, scene: 'cover',
    fig: "배열의 삽입 정렬",
  },
  {
    kicker: '4.1–4.2', title: "데이터 집합과 그 안의 사람들", sub: "개인 정보 보호, 편향, 데이터 품질",
    body: `
      <p class="lede"><b>데이터 집합</b>은 구체적인 정보의 모음입니다. 데이터 집합으로 질문에 답하려면 프로그램이 값을 한 번에 하나씩 읽고, 원하는 결과에 맞게 각각을 처리합니다.</p>
      <p>그림은 가상의 데이터 집합입니다. 걸음 수 측정 앱의 하루치 레코드를 표와 차트로 나타냈습니다(차트나 표는 알고리즘을 계획하기에 좋습니다). 평균을 구하려면 프로그램이 레코드를 하나씩 읽습니다. 걸음 수 값이 있으면 합계에 더하고 개수에 1을 더하며, 마지막에 나눕니다. 레코드 ${M.DATA.length}개 중 ${DR.count}개에 값이 있고 합계는 ${DR.total}이므로 평균은 ${DR.avg}걸음입니다.</p>
      <p><b>데이터 품질.</b> 어떤 데이터 집합은 <b>불완전</b>하거나 <b>부정확</b>한 데이터를 담고 있어서, 이를 쓰는 프로그램이 잘못 작동하거나 비효율적으로 작동할 수 있습니다. 여기서는 레코드 하나에 값이 없습니다. 이를 0으로 센 프로그램은 더 낮은 평균을 보고할 것입니다.</p>
      <p><b>편향.</b> 프로그래머는 데이터 집합을 써서 결론을 내리거나 외삽하기 전에 데이터가 어떻게 수집되었는지, 그 방법에 편향이 생길 가능성은 없는지 알아야 합니다. 이 데이터는 앱 사용자에게서만 얻었고 ${M.DATA_MISSING_AGE}에 해당하는 사람이 없으므로, 그들에 대해서는 아무것도 말해 주지 않습니다. <b>알고리즘 편향</b>은 프로그램에서 체계적이고 반복적으로 일어나는 오류로, 특정 사용자 집단에 불공정한 결과를 만듭니다.</p>
      <p><b>적합성.</b> 한 가지 질문을 위해 모은 데이터 집합은 다른 질문에는 올바른 답을 주지 못할 수 있습니다. 앱 사용자가 기록한 걸음 수는 그 사용자들의 하루를 나타낼 수는 있어도, 한 도시 전체가 얼마나 활동적인지는 알려 주지 못합니다.</p>
      <p><b>개인 정보 보호.</b> 컴퓨터 시스템에 개인 데이터를 수집하고 저장하면 개인의 프라이버시가 위험해집니다. 프로그램을 개발할 때 프로그래머는 이를 지키려고 노력해야 합니다. 여기서는 이름을 밝히지 않았고, 프로그램은 평균을 내는 데 필요한 걸음 수만 씁니다.</p>`,
    cam: cam([ST.data - 0.45, -1.1, 0], 29), lit: 'dRead', look: { p: 1 }, scene: 'data',
    fig: "레코드를 하나씩 읽는 데이터 집합",
  },
  {
    kicker: '4.3', title: "배열 만들기", sub: "new, 길이, 인덱스 0부터 길이 − 1까지",
    body: `
      <p class="lede"><b>배열</b>은 기본 자료형 값이든 객체 참조든 <b>같은 자료형</b>의 값 여러 개를 저장합니다. <b>길이</b>는 만들 때 정해지며 바꿀 수 없습니다.</p>
      ${pre(M.CREATE, i => [`요소 ${R.scores.length}개, 모두 0`, '', '', `${R.scores[4]}`, `${R.n}`, R.error][i])}
      <p><b>new</b>로 만들면 모든 요소가 그 자료형의 기본값으로 시작합니다. int는 <b>0</b>, double은 <b>0.0</b>, boolean은 <b>false</b>, String 같은 참조형은 <b>null</b>입니다. ${C('scores.length')}은(는) 길이이며 속성입니다(괄호가 없습니다).</p>
      <p><b>대괄호</b>로 인덱스를 써서 요소에 접근하고 수정합니다. 유효한 인덱스는 <b>0부터 length − 1까지</b>이며, 여기서는 0부터 ${R.n - 1}까지입니다. ${C(`scores[${R.n}]`)}은(는) 끝을 넘어선 것이어서 <b>${R.error}</b>이(가) 발생하며, 음수 인덱스도 마찬가지입니다.</p>
      <p><b>초기화 리스트</b>는 배열을 한 번에 만들고 채웁니다. 길이는 값의 개수입니다.</p>
      ${pre(M.SNIP.init, i => ['', "{null, null, null}", '4', '7', 'null'][i])}`,
    cam: cam([ST.create + 0.9, 0.2, 0], 31), lit: 'crArr', look: { p: 2 }, scene: 'create',
    fig: "new int[5], 그다음 끝을 넘어선 인덱스",
  },
  {
    kicker: '4.4', title: "배열 순회", sub: "인덱스 for, while, 향상된 for",
    body: `
      <p class="lede"><b>순회</b>는 반복문으로 배열의 모든 요소, 또는 순서가 있는 일부 요소에 접근하는 것입니다.</p>
      <p>인덱스 <b>for</b> 반복문이나 <b>while</b> 반복문은 인덱스로 각 요소에 접근하므로 배열을 바꿀 수 있습니다. 그림의 윗줄은 ${C(`a = ${list(M.TRAV_A)}`)}의 모든 요소를 두 배로 만들어 ${C(list(M.TRAV_RUN.a))}이(가) 됩니다. 각 요소를 출력하는 <b>while</b> 반복문 순회는 다음과 같습니다.</p>
      ${pre(M.SNIP.whileT)}
      <p><b>향상된 for</b> 반복문 ${C("for (int v : b)")}에는 인덱스가 없습니다. 돌 때마다 <b>향상된 for 반복 변수</b> v에 다음 요소의 <b>사본</b>이 대입됩니다. v에 새 값을 대입해도 바뀌는 것은 사본이고 <b>배열은 그대로입니다</b>. 아랫줄 반복문이 끝난 뒤에도 b는 여전히 ${C(list(M.TRAV_RUN.b))}입니다.</p>
      <p>배열이 <b>객체 참조</b>를 담고 있으면 변수는 참조의 사본이므로, 그것에 메서드를 호출하면 객체의 속성이 바뀔 수 있습니다. 그래도 변수에 새 객체를 대입하면 배열은 아무것도 바뀌지 않습니다. 점수를 더하는 ${C('addBonus')}이(가) 있는 클래스 Score와, ${M.SCORE_PTS.join(' and ')}점짜리 Score를 담은 ${C(`scores`)}이(가) 있다고 하면:</p>
      ${pre(M.SNIP.objects, i => ['', `Score의 점수가 이제 ${SCORE_AFTER}점이다`, '', "배열은 그대로이다"][i])}
      <p>향상된 for 반복문은 모두 인덱스 for 반복문이나 while 반복문으로 다시 쓸 수 있지만, 인덱스 반복문을 모두 향상된 for 반복문으로 다시 쓸 수는 없습니다(요소에 대입할 수 없고, 일부 인덱스만 방문할 수도 없기 때문입니다).</p>`,
    cam: cam([ST.trav + 0.8, 0.05, 0], 25), lit: 'tvV', look: { p: 3 }, scene: 'trav',
    fig: "인덱스 for는 배열을 바꾸고, 향상된 for는 사본을 쓴다",
  },
  {
    kicker: '4.5', title: "배열 알고리즘", sub: "표준 순회",
    body: `
      <p class="lede">순회로 이루어진 몇 가지 표준 알고리즘으로 대부분의 배열 문제를 풉니다. ${C(`int[] a = ${list(M.ALGO_A)};`)}에서:</p>
      <p><b>최솟값 또는 최댓값.</b> 첫 요소로 시작해서 더 큰(또는 더 작은) 요소가 나타날 때마다 바꿉니다. 그림은 ${M.ALGO_RUN.max}을(를) 찾습니다. 0이 아니라 a[0]에서 시작해야 값이 모두 음수일 때도 맞습니다.</p>
      <p><b>합 또는 평균.</b> 나누기 전에 형변환하지 않으면 정수 나눗셈이 소수 부분을 버립니다.</p>
      ${pre(M.SNIP.sum, i => i === 3 ? `${S.avg}` : '')}
      <p>어떤 성질을 <b>적어도 하나</b> 가졌는지, <b>모두</b> 가졌는지, <b>몇 개</b>가 가졌는지:</p>
      ${pre([...M.SNIP.any, ...M.SNIP.all, ...M.SNIP.count], i => i === 3 ? `${S.anyNeg}` : i === 7 ? `${S.allPos}` : i === 11 ? `${S.evens}` : '')}
      <p><b>연속한 쌍</b>(a[i + 1]이 있도록 한 칸 일찍 멈춥니다)과 <b>중복</b>(각 요소를 뒤의 모든 요소와 비교합니다):</p>
      ${pre([...M.SNIP.pairs, ...M.SNIP.dup], i => i === 3 ? `${S.rises}` : i === 8 ? `${S.dup}` : '')}
      <p><b>이동 또는 회전</b>: 밀려나는 요소를 저장하고, 나머지를 한 칸씩 옮긴 뒤, 반대쪽 끝에 넣습니다. 왼쪽으로 회전하면 ${C(list(S.rotL))}이(가) 됩니다.</p>
      ${pre(M.SNIP.rotate)}
      <p><b>뒤집기</b>: 양 끝을 교환하며 안쪽으로 이동하고, a.length / 2번 교환합니다(여기서는 ${M.ALGO_RUN.swaps}번이며, 가운데 요소는 그대로입니다). 교환에는 temp가 필요합니다. 없으면 첫 대입이 값을 복사하기 전에 덮어씁니다. 그림은 ${C(list(M.ALGO_RUN.reversed))}에서 끝납니다.</p>`,
    cam: cam([ST.algo + 0.6, 3.8, 0], 28), lit: 'agArr', look: { p: 4 }, scene: 'algo',
    fig: "최댓값을 찾은 뒤 뒤집기",
  },
  {
    kicker: '4.6', title: "텍스트 파일 읽기", sub: "File, Scanner, throws IOException",
    body: `
      <p class="lede"><b>파일</b>은 프로그램이 실행되지 않을 때도 남는 데이터의 저장소이며, 프로그램은 실행하는 동안 이를 읽을 수 있습니다.</p>
      <p>파일은 <b>File</b> 클래스와 <b>Scanner</b> 클래스로 프로그램에 연결합니다. 파일 이름으로 File을 만든 뒤 그 File로 Scanner를 만듭니다. 그림은 ${M.FILE_LINES.length}줄에 숫자 ${M.FILE_TOKENS.length}개가 든 ${C(M.FILE_NAME)}을(를) 읽어 배열에 담습니다.</p>
      ${pre(M.SNIP.fileMethod)}
      <p>파일이 열리지 않을 수도 있고(이름이 틀렸을 때 등), 그럴 때 어떻게 할지 프로그램이 밝히도록 Java가 요구합니다. 한 가지 방법은 메서드 헤더에 <b>throws IOException</b>을 덧붙이는 것입니다. 파일을 열 수 없으면 프로그램이 종료됩니다. File과 IOException은 <b>java.io</b> 패키지에 있으므로(Scanner는 java.util에 있습니다) import 문이 필요합니다.</p>
      <p>반복문 조건으로 <b>hasNext</b>를 쓰면 데이터가 떨어질 때까지 읽습니다. 다 읽으면 파일을 <b>close</b>합니다.</p>
      ${scanner}
      <p>한 줄을 통째로 읽어 ${C('split')}(으)로 자를 수 있습니다. 이 메서드는 인수와 일치하는 부분 사이의 조각을 String 배열로 반환하며, ${C('Integer.parseInt')}은(는) 조각을 int로 바꿉니다(4.7).</p>
      ${pre(M.SNIP.split, i => ['', "{\"Ada\", \"90\"}", '', '90'][i])}
      <p>과정과 시험 범위 밖: 키보드 입력, 같은 입력 원본에서 nextLine과 다른 Scanner 메서드를 함께 쓰는 코드(공백을 처리하는 방식이 달라 맞춰 주어야 합니다), 그리고 split이 받는 정규 표현식의 특수한 성질.</p>`,
    cam: cam([ST.file - 0.5, 3.3, 0], 36), lit: 'flArr', look: { p: 5 }, scene: 'file',
    fig: "파일의 토큰을 배열에 담기",
  },
  {
    kicker: '4.7', title: "래퍼 클래스", sub: "Integer, Double, 오토박싱, 언박싱",
    body: `
      <p class="lede"><b>Integer</b>와 <b>Double</b>은 객체가 각각 int 하나, double 하나를 담는 클래스입니다. <b>java.lang</b>에 있으므로 import가 필요 없습니다.</p>
      ${pre(M.WRAP_CODE, i => ['autoboxing', 'unboxing', `새 Integer, ${M.WRAP_RUN.x}`][i])}
      <p><b>오토박싱</b>은 컴파일러가 int를 Integer로, double을 Double로 자동 변환하는 것입니다. 기본 자료형 값을 래퍼 클래스 변수에 대입하거나 래퍼 클래스를 기대하는 메서드에 넘길 때 일어납니다. <b>언박싱</b>은 그 반대로, 래퍼 객체를 기본 자료형 변수에 대입하거나 기본 자료형을 기대하는 메서드에 넘길 때 일어납니다.</p>
      <p>Integer와 Double 객체는 <b>불변</b>입니다. 한 번 만들면 바꿀 수 없습니다. ${C("x = x + 1")}은(는) x가 참조하는 객체를 바꾸지 않습니다. ${M.WRAP_RUN.y}을(를) 언박싱하고 1을 더해 <b>새</b> Integer ${M.WRAP_RUN.x}(으)로 박싱하며, x는 이제 그것을 참조하고 옛 객체(회색)는 그대로입니다. y는 값의 사본이었으므로 여전히 ${M.WRAP_RUN.y}입니다.</p>
      <p>ArrayList 같은 컬렉션은 객체 참조만 담을 수 있으므로 래퍼 클래스가 중요합니다. ${C("ArrayList<Integer>")}은(는) 오토박싱으로 int를 받고 언박싱으로 돌려줍니다. 클래스 메서드 두 개로 String을 숫자로 바꿉니다.</p>
      ${pre(M.SNIP.parse, i => ['42', '2.5', '', 'autoboxed', "언박싱: 42"][i])}`,
    cam: cam([ST.wrap - 0.55, 0.45, 0], 22), lit: 'wpObj', look: { p: 6 }, scene: 'wrap',
    fig: "박싱, 언박싱, 새 Integer",
  },
  {
    kicker: '4.8', title: "ArrayList 메서드", sub: "커지고 줄어드는 리스트",
    body: `
      <p class="lede"><b>ArrayList</b>는 크기를 바꿀 수 있습니다. 요소를 추가하고 제거할 수 있으며 크기에 맞게 커지고 줄어듭니다. 기본 자료형이 아니라 <b>객체 참조</b>를 담습니다.</p>
      ${pre(M.ALIST_CODE, i => ['', '', '', '', '', `old는 "${M.ALIST_RUN.old}"`, `gone은 "${M.ALIST_RUN.gone}"`][i])}
      <p>${C('ArrayList()')}은(는) 빈 리스트를 만듭니다. ${C("ArrayList<E>")}의 <b>타입 매개변수</b>는 요소의 자료형을 정하고, 따라서 메서드의 매개변수와 반환값의 자료형도 정합니다. ${C("ArrayList<String>")}을(를) 쓰면 컴파일러가 컴파일할 때 오류를 잡아 주지만, 그냥 ${C('ArrayList')}은(는) 이를 실행 시간으로 미룹니다. ArrayList는 <b>java.util</b>에 있습니다. ${C("import java.util.ArrayList;")}</p>
      <p>인덱스는 <b>0부터 size() − 1까지</b>입니다. 그림에서 ${C('add(1, "Bo")')}은(는) Lin과 Raj를 오른쪽으로 밀어 자리를 만들고, ${C('set')}은(는) 아무것도 옮기지 않고 바꾼 뒤 바뀐 요소를 반환하며, ${C('remove(0)')}은(는) 모든 요소를 왼쪽으로 옮겨 빈틈을 메우고 제거한 요소를 반환합니다. 리스트는 ${C(brk(M.ALIST_RUN.list))}이(가) 되고 크기는 ${M.ALIST_RUN.size}입니다.</p>
      ${methods}
      <p>배열의 크기는 ${C('a.length')}, String의 크기는 ${C('s.length()')}, ArrayList의 크기는 ${C('list.size()')}입니다.</p>`,
    cam: cam([ST.alist + 0.2, 3.6, 0], 29), lit: 'alList', look: { p: 7 }, scene: 'alist',
    fig: "추가, 삽입, 변경, 제거",
  },
  {
    kicker: '4.9', title: "ArrayList 순회", sub: "요소를 건너뛰지 않고 삭제하기",
    body: `
      <p class="lede">ArrayList도 배열처럼 순회하며, 길이는 ${C('size()')}, 요소는 ${C('get(i)')}(으)로 접근합니다. 순회에는 반복(반복문)이나 재귀(4.16)를 쓸 수 있습니다.</p>
      <p>순회하는 중에 삭제할 때는 조심해야 합니다. ${C('remove(i)')}은(는) 뒤의 모든 요소를 한 칸씩 왼쪽으로 옮기므로 다음 요소가 인덱스 i에 오고, 반복문의 ${C('i++')}이(가) 그것을 검사하지 않고 건너뜁니다. 윗줄은 ${C(brk(M.SKIP_A))}에서 앞으로 가며 짝수를 제거합니다. ${M.SKIP_F.skipped.join(' and ')}이(가) 방금 검사한 자리로 미끄러져 와서 한 번도 검사되지 않고, 리스트는 짝수가 남은 채 ${C(brk(M.SKIP_F.list))}(으)로 끝납니다.</p>
      ${pre(M.SKIP_FWD, i => i === 2 ? `다음 요소를 건너뜀` : '')}
      <p>고치는 방법은 둘입니다. <b>뒤에서부터</b> 순회하면 제거가 이미 검사한 요소만 움직입니다(아랫줄, 결과 ${C(brk(M.SKIP_B.list))}). 또는 앞으로 가되 <b>아무것도 제거하지 않았을 때만 i를 증가</b>시킵니다.</p>
      ${pre(M.SNIP.removeWhile, i => i === 7 ? brk(M.SKIP_B.list) : '')}
      <p>0부터 size() − 1 밖의 인덱스는 <b>IndexOutOfBoundsException</b>이 발생합니다. 또 <b>향상된 for</b> 반복문으로 순회하는 동안 ArrayList의 크기를 바꾸면 <b>ConcurrentModificationException</b>이 발생할 수 있으므로, 향상된 for 반복문 안에서는 요소를 추가하거나 제거하지 마세요.</p>`,
    cam: cam([ST.skip - 0.5, 0.55, 0], 28), lit: 'skF', look: { p: 8 }, scene: 'skip',
    fig: "앞에서부터 제거하면 건너뛰고, 뒤에서부터는 건너뛰지 않는다",
  },
  {
    kicker: '4.10', title: "ArrayList 알고리즘", sub: "삽입, 삭제, 컬렉션 둘을 동시에",
    body: `
      <p class="lede">모든 표준 배열 알고리즘(4.5)은 get, set, size()로 ArrayList에서도 작동합니다. 리스트에 자연스러운 알고리즘이 둘 더 있습니다. 요소 <b>삽입</b>과 <b>삭제</b>입니다.</p>
      ${pre(M.INSERT_CODE)}
      <p>그림은 리스트의 순서를 유지합니다. ${C(brk(M.INSERT_START))}에 ${M.INSERT_VALS[0]}을(를) 삽입하려고 i가 그보다 작은 요소를 모두 지나 ${M.INSERT_RUN.at[0]}에서 멈추고, ${C(`add(${M.INSERT_RUN.at[0]}, ${M.INSERT_VALS[0]})`)}이(가) 더 큰 요소를 오른쪽으로 옮깁니다. ${M.INSERT_VALS[1]}은(는) 모든 요소보다 크므로 i가 size()에 닿아 끝에 추가됩니다. add의 인덱스는 0부터 size까지 가능하므로 ${C('add(size(), val)')}도 허용됩니다. 리스트는 ${C(brk(M.INSERT_RUN.list))}이(가) 됩니다.</p>
      <p>검사 순서가 중요합니다. ${C("i < list.size()")}을(를) 먼저 검사하므로 ${C('list.get(i)')}은(는) i가 size()와 같을 때 호출되지 않습니다(단락 평가).</p>
      <p>어떤 알고리즘은 <b>컬렉션 여러 개를 동시에</b> 순회하며, 모두에 인덱스 하나를 씁니다. 여기서는 나란한 배열 두 개 ${C(`names = ${list(M.PAR_NAMES.map(s => `"${s}"`))}`)}와 ${C(`scores = ${list(M.PAR_SCORES)}`)}으로 통과한 사람의 리스트를 만듭니다.</p>
      ${pre(M.SNIP.parallel, i => i === 3 ? brk(M.PAR_RUN) : '')}
      <p>이것이 ArrayList를 이용한 데이터 분석 자유 응답 문항의 형태입니다. 순회하고, 검사하고, 리스트를 만들거나 바꿉니다.</p>`,
    cam: cam([ST.insert - 0.4, 2.85, 0], 29), lit: 'inList', look: { p: 9 }, scene: 'insert',
    fig: "순서대로 삽입",
  },
  {
    kicker: '4.11', title: "2차원 배열", sub: "배열의 배열",
    body: `
      <p class="lede"><b>2차원 배열</b>은 <b>배열의 배열</b>로 저장됩니다. 바깥 배열의 요소가 행 배열에 대한 참조입니다. 1차원 배열과 비슷하게 만들고 인덱스를 쓰며, 크기는 만들 때 정해지고, 기본 자료형이나 객체 참조를 담을 수 있습니다.</p>
      ${pre(M.GRID_CODE, i => ["0으로 채운 행 3개, 열 4개", '', "사본이 아니라 같은 행", "grid[1][0]도 5이다", `${G.r}`, `${G.c}`][i])}
      <p><b>[행][열]</b>로 요소 하나에 접근하고 수정합니다. 시험에서는 첫 번째 인덱스가 행, 두 번째가 열입니다. 대괄호 한 쌍 ${C('grid[1]')}은(는) 행 전체, 곧 1차원 배열입니다. 그 행에 대한 참조이므로 ${C('row[0]')}을(를) 바꾸면 ${C('grid[1][0]')}도 바뀝니다.</p>
      <p><b>grid.length</b>는 행의 수 ${G.r}이고, <b>grid[0].length</b>는 열의 수 ${G.c}입니다. 유효한 행 인덱스는 0부터 ${G.r - 1}까지, 열 인덱스는 0부터 ${G.c - 1}까지이며, 그 밖에는 ArrayIndexOutOfBoundsException이 발생합니다. new로 만든 요소는 1차원 배열과 같은 기본값을 가집니다.</p>
      <p>초기화 리스트는 행 리스트의 리스트입니다.</p>
      ${pre(M.SNIP.init2D, i => ['', '{1, 2, 3}', '4', '2 3'][i])}
      <p>직사각형 2차원 배열(모든 행의 길이가 같은 것)만 과정에 포함됩니다.</p>`,
    cam: cam([ST.grid - 0.2, 1.4, 0], 27), lit: 'grOuter', look: { p: 10 }, scene: 'grid',
    fig: "바깥 배열이 참조하는 행",
  },
  {
    kicker: '4.12', title: "2차원 배열 순회", sub: "행 우선 순서와 열 우선 순서",
    body: `
      <p class="lede"><b>중첩 반복문</b>으로 2차원 배열을 순회합니다. 한 반복문이 행이나 열을 고르고, 다른 반복문이 그것을 따라 걸어갑니다.</p>
      <p><b>행 우선 순서</b>는 행을 차례로 가로질러 갑니다. 바깥 반복문이 행을 고릅니다. <b>열 우선 순서</b>는 열을 차례로 내려갑니다. 바깥 반복문이 열을 고릅니다. 그림의 1부터 ${M.ORDER_RUN.row.length}까지의 격자에서:</p>
      <table class="data"><tr><th>순서</th><th>출력</th></tr><tr><td>행 우선</td><td>${C(M.ORDER_RUN.row.join(' '))}</td></tr><tr><td>열 우선</td><td>${C(M.ORDER_RUN.col.join(' '))}</td></tr></table>
      <p>둘 다 행 인덱스는 ${C('g.length')}에, 열 인덱스는 ${C('g[0].length')}에 쓰이고 접근은 ${C('g[r][c]')}으로 같으며, 바깥에 놓이는 반복문만 달라집니다. 유일하게 정해지는 다른 순서(열 하나, 대각선, 테두리)는 같은 종류의 중첩 반복문이나 단일 반복문입니다.</p>
      <p><b>향상된 for</b> 반복문에서는 바깥 변수가 행이므로 자료형이 ${C('int[]')}이고, 안쪽 변수는 요소인 ${C('int')}입니다. 이것은 언제나 행 우선입니다.</p>
      ${pre(M.SNIP.enhanced2D, i => i === 3 ? `${M.ORDER_RUN.row.reduce((a, b) => a + b, 0)}` : '')}
      <p>1차원과 마찬가지로 향상된 for 반복 변수에 대입해도 배열은 바뀌지 않습니다.</p>`,
    cam: cam([ST.order - 0.7, 0.3, 0], 37), lit: 'orRow', look: { p: 11 }, scene: 'order',
    fig: "행 우선과 열 우선",
  },
  {
    kicker: '4.13', title: "2차원 배열 알고리즘", sub: "행 하나, 열 하나, 또는 격자 전체",
    body: `
      <p class="lede">표준 알고리즘은 모두 2차원으로 이어집니다. 배열 전체, 또는 지정한 행, 열, 그 밖의 일부에 적용합니다. 최솟값 또는 최댓값, 합 또는 평균, 적어도 하나, 모두, 몇 개, 연속한 쌍, 중복, 행이나 열의 이동 또는 회전, 뒤집기가 있습니다.</p>
      <p>그림은 열 우선으로 각 열의 합을 구합니다. sums 배열에는 열마다 한 칸이 있으므로 ${C('grid[0].length')}(으)로 만듭니다.</p>
      ${pre(M.GSUM_CODE, i => i === 3 ? `sums는 ${list(M.GSUM_RUN)}` : '')}
      <p>한 행은 행 인덱스를 고정하고 열에 대해 반복합니다. ${C('r')}행의 최댓값(여기서는 1행, ${C(list(M.GSUM_G[1]))}):</p>
      ${pre(M.SNIP.rowMax, i => i === 3 ? `${Math.max(...M.GSUM_G[1])}` : '')}
      <p>한 열은 열을 고정하고 ${C('grid.length')}까지 행에 대해 반복합니다. 두 경계를 혼동하는 것이 2차원의 고전적인 버그입니다. 정사각형이 아닌 격자에서는 ArrayIndexOutOfBoundsException이 발생하고, 두 길이가 같은 정사각형에서는 드러나지 않습니다.</p>
      <p>이것이 2차원 배열 자유 응답 문항입니다. 격자의 전체나 일부를 순회하며 계산하고, 검사하고, 재배열합니다.</p>`,
    cam: cam([ST.gsum - 1.1, 1.15, 0], 31), lit: 'gsSums', look: { p: 12 }, scene: 'gsum',
    fig: "각 열의 합",
  },
  {
    kicker: '4.14', title: "선형 탐색", sub: "요소를 차례로 확인한다",
    body: `
      <p class="lede"><b>선형 탐색</b>은 원하는 값을 찾거나 모두 확인할 때까지 요소를 순서대로 확인합니다. 배열이든 ArrayList든, 정렬되어 있든 아니든 쓸 수 있고, 어느 쪽 끝에서든 시작할 수 있습니다.</p>
      ${pre(M.LINEAR_CODE)}
      <p>그림에서 ${C(`arr = ${list(M.LIN_A)}`)}입니다. ${M.LIN_T[0]}을(를) 찾으면 비교 ${LIN[0].cmp}번 만에 ${LIN[0].at}을(를) 반환합니다. 없는 ${M.LIN_T[1]}을(를) 찾으면 요소 ${LIN[1].cmp}개를 모두 확인하고 −1을 반환합니다.</p>
      <p>${C("-1을 반환")}은(는) 반복문 뒤에 있습니다. 탐색은 모든 요소를 확인한 뒤에야 “찾지 못함”이라고 말할 수 있습니다. 반복문 안의 else에 넣으면 처음 일치하지 않는 요소에서 −1을 반환합니다.</p>
      <p><b>2차원 배열</b>에서는 각 행에 접근한 뒤 그 행을 탐색합니다.</p>
      ${pre(M.SNIP.search2D)}`,
    cam: cam([ST.linear - 0.3, 2.75, 0], 32), lit: 'lnArr', look: { p: 13 }, scene: 'linear',
    fig: "선형 탐색: 찾은 경우와 못 찾은 경우",
  },
  {
    kicker: '4.15', title: "선택 정렬과 삽입 정렬", sub: "리스트를 순서대로 놓는 두 가지 방법",
    body: `
      <p class="lede">선택 정렬과 삽입 정렬은 배열이나 ArrayList를 위한 반복적 정렬 알고리즘입니다. 둘 다 패스마다 요소 하나씩 정렬된 부분을 왼쪽에서부터 키워 갑니다.</p>
      <p><b>선택 정렬</b>은 정렬되지 않은 부분에서 <b>가장 작은 요소를 거듭 선택</b>해, 정렬된 부분 끝의 올바른 <b>최종</b> 위치와 교환합니다(또는 가장 큰 요소를 선택해 오른쪽부터 채웁니다).</p>
      ${pre(M.SELECTION)}
      <p><b>삽입 정렬</b>은 정렬되지 않은 부분의 다음 요소를 정렬된 부분의 올바른 위치(최종 위치일 필요는 없습니다)에 <b>삽입</b>하며, 자리를 만들려고 정렬된 요소를 오른쪽으로 옮깁니다(코드는 첫 페이지에 있습니다).</p>
      <p>그림은 ${C(list(M.SORT_A))}에 둘 다 실행합니다. 선택 정렬은 데이터가 어떻게 시작하든 늘 n(n − 1)/2번 비교하며, 요소 ${M.SORT_A.length}개이면 ${M.SEL_RUN.cmp}번입니다. 삽입 정렬은 ${M.INS_RUN.cmp}번 비교했습니다. 키가 들어갈 자리를 찾는 즉시 비교를 멈추므로, 이미 거의 정렬된 데이터에서는 훨씬 적게 일합니다.</p>
      ${passTable}
      <p>시험에서는 몇 번의 패스 뒤의 배열을 보여 주고 어떤 정렬인지 묻는 일이 많습니다. 선택 정렬은 패스를 거친 뒤 정렬된 부분에 전체에서 가장 작은 값들이 있고, 삽입 정렬은 패스를 거친 뒤 정렬된 부분에 처음의 값들이 순서대로 있습니다.</p>
      <p>과정에 포함된 것은 선택 정렬, 삽입 정렬, 병합 정렬(4.17)뿐입니다.</p>`,
    cam: cam([ST.sorts - 0.4, -1.75, 0], 29), lit: 'soIns', look: { p: 14 }, scene: 'sorts',
    fig: "위는 선택 정렬, 아래는 삽입 정렬",
  },
  {
    kicker: '4.16', title: "재귀", sub: "자기 자신을 호출하는 메서드",
    body: `
      <p class="lede"><b>재귀 메서드</b>는 자기 자신을 호출합니다. 재귀를 멈추는 <b>기저 조건</b>이 하나 이상 있고, <b>재귀 호출</b>도 하나 이상 있습니다. 재귀는 반복의 또 다른 형태입니다.</p>
      ${pre(M.SUMTO)}
      <p>호출마다 매개변수를 포함한 <b>자신만의 지역 변수</b>가 있습니다. 그림은 호출 하나당 프레임 하나를 쌓습니다. ${C(`sumTo(${M.SUM_N})`)}이(가) ${C(`sumTo(${M.SUM_N - 1})`)}을(를) 호출하고 기다리는 식으로 내려가 기저 조건인 ${C('sumTo(0)')}에 이르면, 다시 호출하지 않고 0을 반환합니다. 그다음 기다리던 프레임이 차례로 끝나며 돌아온 값에 자신의 n을 더합니다. ${C(`sumTo(${M.SUM_N})`)}은(는) ${M.SUM_RES}입니다.</p>
      <p>반복문의 제어 변수가 반복문의 진행 상황을 나타내듯, 매개변수 값은 재귀의 진행 상황을 나타냅니다. 여기서 n은 ${Array.from({ length: M.SUM_N + 1 }, (_, k) => M.SUM_N - k).join(', ')}으로 변하며, 호출할 때마다 기저 조건에 한 걸음씩 가까워집니다. 기저 조건에 이르지 못하는 호출은 프로그램이 프레임을 둘 메모리가 바닥날 때까지 재귀를 계속합니다.</p>
      <p>모든 재귀 풀이는 반복문으로 쓸 수 있고, 그 반대도 마찬가지입니다. 같은 합을 반복문으로 구하면 다음과 같습니다.</p>
      ${pre(M.SNIP.sumToLoop, i => i === 2 ? `${M.SUM_RES}, n이 ${M.SUM_N}일 때` : '')}
      <p>시험에서 재귀는 읽고 추적하는 문제로만 나오고 직접 쓰지는 않습니다. <b>재귀 코드를 작성하는 것은 과정과 시험 범위 밖입니다</b>. 추적하려면 각 호출을 매개변수와 함께 적고, 기저 조건을 찾은 다음, 거꾸로 올라오면 됩니다.</p>`,
    cam: cam([ST.stack - 1.25, 0.3, 0], 27), lit: 'stStack', look: { p: 15 }, scene: 'stack',
    fig: "sumTo(4)의 호출 스택",
  },
  {
    kicker: '4.17', title: "이진 탐색", sub: "호출할 때마다 정렬된 배열을 반으로 나눕니다",
    body: `
      <p class="lede"><b>이진 탐색</b>은 데이터가 <b>정렬된 순서</b>여야 합니다. 가운데 요소에서 시작해 재귀 호출할 때마다 배열이나 ArrayList의 절반을 제외하며, 값을 찾거나 모두 제외할 때까지 계속합니다.</p>
      ${pre(M.BINARY)}
      <p>그림에서 정렬된 값 ${M.BIN_A.length}개에 대해 ${C('search(a, target, 0, a.length - 1)')}(으)로 호출했습니다. ${M.BIN_T[0]}의 경우 mid는 ${BIN[0].calls.map(c => c.mid).join(', then ')}이고, ${BIN[0].calls.length}번 호출한 뒤 ${BIN[0].at}을(를) 반환합니다. 없는 값인 ${M.BIN_T[1]}의 경우 mid는 ${BIN[1].calls.filter(c => c.mid !== null).map(c => c.mid).join(', ')}이고, 이어서 low가 high를 넘어서면 ${BIN[1].calls.length}번째 호출이 −1을 반환합니다. 선형 탐색이라면 “찾지 못함”이라고 답하기까지 ${LIN_ALL}개의 요소를 확인했을 것입니다.</p>
      <p>${C("(low + high) / 2")}은(는) 정수 나눗셈이므로 mid는 내림됩니다. 이진 탐색은 대개 선형 탐색보다 효율적입니다. 비교할 때마다 남은 범위가 반으로 줄기 때문입니다. 반복문으로도, 재귀로도 쓸 수 있습니다.</p>
      ${pre(M.SNIP.binIter)}
      <p>재귀로 <b>String, 배열, ArrayList</b>를 순회할 수 있습니다. 첫 부분은 직접 처리하고 나머지는 재귀 호출에 맡깁니다. 다음은 String에서 x의 개수를 세는 코드이며, ${C(`countX("${M.COUNTX_S}")`)}은(는) ${M.COUNTX_RUN}을(를) 반환합니다.</p>
      ${pre(M.SNIP.countX)}
      <p>이 과정에는 선형 탐색과 이진 탐색만 나옵니다.</p>`,
    cam: cam([ST.bsearch - 1.1, 5.15, 0], 33), lit: 'bsArr', look: { p: 16 }, scene: 'bsearch',
    fig: "이진 탐색, 호출별로",
  },
  {
    kicker: '4.17', title: "병합 정렬", sub: "나눈 다음 병합",
    body: `
      <p class="lede"><b>병합 정렬</b>은 배열이나 ArrayList를 정렬하는 재귀 알고리즘입니다. 배열을 요소가 하나가 될 때까지 계속 더 작은 부분 배열로 나눈 다음, 정렬된 부분 배열을 순서대로 다시 합쳐 최종 정렬된 배열을 만듭니다.</p>
      <p>요소가 하나인 부분 배열은 이미 정렬되어 있습니다. 이것이 기저 조건입니다. 정렬된 두 부분 배열을 병합할 때는 각각의 맨 앞 요소만 있으면 됩니다. 더 작은 쪽을 꺼내고 넘어가는 일을 반복합니다. 그림은 ${C(list(M.MERGE_A))}을(를) 정렬합니다.</p>
      <table class="data"><tr><th>단계</th><th>부분 배열</th></tr>${M.MERGE_RUN.levels.map((L, k) => `<tr><td>${k ? `${L[0].length}개씩 병합` : "1개씩으로 나눔"}</td><td>${C(L.map(g => list(g)).join(' '))}</td></tr>`).join('')}</table>
      <p>쓰는 방법 중 하나입니다. 병합 단계에서는 임시 배열을 사용합니다.</p>
      ${pre(M.SNIP.mergeSort)}
      <p>시험에서는 한 단계의 결과를 묻습니다. 나누기가 끝난 뒤 어떤 부분 배열이 있는지, 또는 특정 병합 뒤에 배열에 무엇이 들어 있는지입니다. 병합 정렬은 큰 데이터에서 보통 선택 정렬이나 삽입 정렬보다 훨씬 빠르지만, 대신 추가 배열이 필요합니다. 선택 정렬, 삽입 정렬, 병합 정렬 외의 정렬 알고리즘은 과정 범위 밖입니다.</p>`,
    cam: cam([ST.merge, 0.1, 0], 32, -3, 4), lit: 'mgTree', look: { p: 17 }, scene: 'merge',
    fig: "병합 정렬: 나눈 다음 병합",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  cArr: { text: `${M.COVER.length}의 int 배열을 삽입 정렬로 제자리 정렬합니다. 빨간색은 자리를 찾는 키, 파란색은 정렬된 부분입니다.`, facts: s => [['now', M.at(s, 'cover').cur.ro], ["비교 횟수 합계", M.COVER_SORT.cmp], ["이동 횟수 합계", M.COVER_SORT.shifts]] },
  dTable: { text: "가상의 데이터 집합입니다. 사용자 한 명당 레코드 하나이고 이름은 감췄습니다. 각 행이 프로그램이 읽는 데이터 하나입니다.", facts: () => [['records', M.DATA.length], ["steps 값이 있는 경우", DR.count]] },
  dBars: { text: "같은 값을 차트로 나타냈습니다. 차트나 표는 알고리즘을 쓰기 전에 계획하는 데 도움이 됩니다.", facts: () => [['largest', Math.max(...M.DATA.filter(d => d.steps !== null).map(d => d.steps))], ['smallest', Math.min(...M.DATA.filter(d => d.steps !== null).map(d => d.steps))]] },
  dGap: { text: `${M.DATA_MISSING_AGE}세인 사람은 데이터에 없습니다. 그들에 대해서도, 모든 사람에 대해서도 이 데이터로는 결론을 내릴 수 없습니다.`, facts: () => [["이 집단의 레코드 수", 0]] },
  dRead: { text: "지금 읽는 레코드입니다. 값을 하나씩 가져와 처리합니다. 값이 있으면 합계에 더하고 개수를 세며, 없으면 건너뜁니다.", facts: s => { const k = M.dataAt(s), st = k >= 0 ? DR.steps[Math.min(k, M.DATA.length - 1)] : { total: 0, count: 0 }; return [['total', st.total], ['count', st.count], ["마지막에 구한 평균", DR.avg]]; } },
  crArr: { text: "new int[5]: 요소 다섯 개, 값을 대입하기 전에는 모두 0입니다. 유효한 인덱스는 0부터 4까지입니다.", facts: nowFacts('create') },
  crN: { text: "n = scores.length: length 속성이며, 배열을 만들 때 정해집니다.", facts: () => [['scores.length', R.n], ["마지막 유효 인덱스", R.n - 1]] },
  crDef: { text: "new가 요소 자료형별로 채워 주는 기본값입니다.", facts: () => M.DEFAULTS.map(([t, v]) => [t, v]) },
  tvA: { text: "인덱스를 쓰는 반복문은 요소 자체인 a[i]에 접근하므로 a[i] = a[i] * 2는 배열을 바꿉니다.", facts: () => [['before', list(M.TRAV_A)], ['after', list(M.TRAV_RUN.a)]] },
  tvB: { text: "향상된 for 반복문은 v에 각 요소의 복사본을 주므로 b는 변하지 않습니다.", facts: () => [['before', list(M.TRAV_A)], ['after', list(M.TRAV_RUN.b)]] },
  tvV: { text: "향상된 for 반복문의 변수는 현재 요소의 복사본입니다. 이것을 두 배로 해도 복사본만 두 배가 됩니다.", facts: nowFacts('trav') },
  agArr: { text: "인덱스로 순회하는 배열 a입니다. 한 번은 최댓값을 찾고, 한 번은 뒤집습니다.", facts: nowFacts('algo') },
  agMax: { text: "max는 a[0]으로 시작하고, 더 큰 요소가 나올 때마다 바뀝니다.", facts: () => [['maximum', M.ALGO_RUN.max]] },
  agTemp: { text: "temp는 교환하는 동안 값 하나를 보관하므로 첫 번째 대입에서 값을 잃지 않습니다.", facts: () => [["뒤집는 데 필요한 교환 횟수", M.ALGO_RUN.swaps]] },
  flArr: { text: "scores는 nextInt()로 파일에서 한 번에 하나씩 채워집니다.", facts: nowFacts('file') },
  flSheet: { text: `${M.FILE_NAME}: 공백으로 구분된 토큰으로 이루어진 텍스트 파일이며, 순서대로 읽습니다.`, facts: () => [['lines', M.FILE_LINES.length], ['tokens', M.FILE_TOKENS.length]] },
  wpX: { text: "Integer 변수는 숫자 자체가 아니라 Integer 객체에 대한 참조(화살표)를 가집니다.", facts: () => [["마지막의 x", M.WRAP_RUN.x]] },
  wpY: { text: "int 변수는 값 자체를 가집니다. 언박싱으로 5가 복사되었습니다.", facts: () => [['y', M.WRAP_RUN.y]] },
  wpObj: { text: "Integer 객체는 불변입니다. x + 1은 새 객체를 만들고, 기존 객체는 바뀌지 않습니다.", facts: nowFacts('wrap') },
  alList: { text: "ArrayList<String>입니다. 요소를 추가하고 삭제하면 크기가 바뀌고, 뒤의 요소가 이동합니다.", facts: nowFacts('alist') },
  alVars: { text: "set과 remove는 그 인덱스에 있던 요소를 반환합니다.", facts: () => [["set이 반환한 값", `"${M.ALIST_RUN.old}"`], ["remove가 반환한 값", `"${M.ALIST_RUN.gone}"`]] },
  skF: { text: "앞으로 순회: remove(i) 뒤에는 다음 요소가 i에 있으므로, i++가 그 요소를 확인 없이 지나칩니다.", facts: () => [['result', brk(M.SKIP_F.list)], ["확인하지 않음", M.SKIP_F.skipped.join(', ')]] },
  skB: { text: "뒤로 순회: remove(i)는 이미 확인한 요소만 옮기므로 건너뛰는 요소가 없습니다.", facts: () => [['result', brk(M.SKIP_B.list)]] },
  inList: { text: "증가하는 순서로 유지되는 리스트입니다. 각 값은 요소가 그 값보다 작지 않은 첫 번째 인덱스에 추가됩니다.", facts: nowFacts('insert') },
  inVal: { text: "삽입할 값입니다.", facts: () => M.INSERT_VALS.map((v, k) => [`${v}을(를) 추가한 위치`, M.INSERT_RUN.at[k]]) },
  grOuter: { text: "바깥쪽 배열: grid.length개의 요소가 있고, 각각 행에 대한 참조입니다.", facts: () => [['grid.length', G.r]] },
  grRows: { text: "각 행은 길이가 grid[0].length인 int[]입니다.", facts: () => [['grid[0].length', G.c], ['grid[1]', list(G.grid[1])]] },
  grRow: { text: "row = grid[1]은 참조를 복사하므로 row와 grid[1]은 같은 배열입니다.", facts: () => [['row', list(G.grid[1])]] },
  orRow: { text: "행 우선: 바깥쪽 반복문이 행을 고르고, 각 행을 차례로 가로질러 갑니다.", facts: () => [['prints', M.ORDER_RUN.row.join(' ')]] },
  orCol: { text: "열 우선: 바깥쪽 반복문이 열을 고르고, 각 열을 차례로 내려갑니다.", facts: () => [['prints', M.ORDER_RUN.col.join(' ')]] },
  gsGrid: { text: "3 × 4 격자를 열마다 위에서 아래로 읽습니다.", facts: nowFacts('gsum') },
  gsSums: { text: "sums[c]는 열 c의 합을 구합니다.", facts: () => [['sums', list(M.GSUM_RUN)]] },
  lnArr: { text: "인덱스 0부터 하나씩 확인합니다. 제외된 요소는 어두워집니다.", facts: nowFacts('linear') },
  lnT: { text: "찾는 값입니다.", facts: () => M.LIN_T.map((t, k) => [`${t}`, `비교 ${LIN[k].cmp}번 만에 ${LIN[k].at}을(를) 반환`]) },
  soSel: { text: "선택 정렬: 남은 요소 중 가장 작은 것(빨간색)이 최종 위치로 교환됩니다.", facts: () => [['comparisons', M.SEL_RUN.cmp], ['sorted', list(M.SEL_RUN.a)]] },
  soIns: { text: "삽입 정렬: 키(빨간색)를 빼내고, 더 큰 정렬된 요소들이 오른쪽으로 이동한 뒤, 키가 제자리에 들어갑니다.", facts: () => [['comparisons', M.INS_RUN.cmp], ['shifts', M.INS_RUN.shifts]] },
  stStack: { text: "호출마다 프레임이 하나씩 있고, 각 프레임에는 자신의 n이 있습니다. 호출은 기저 조건까지 쌓였다가 거꾸로 반환됩니다.", facts: nowFacts('stack') },
  stRet: { text: "끝난 호출이 반환하는 값이며, 아래에서 기다리는 호출에 전달됩니다.", facts: () => [[`sumTo(${M.SUM_N})`, M.SUM_RES]] },
  bsArr: { text: "정렬됨. 호출마다 a[mid]를 비교해 남은 범위의 절반을 제외합니다(어둡게 표시).", facts: nowFacts('bsearch') },
  bsT: { text: "찾는 값입니다.", facts: () => M.BIN_T.map((t, k) => [`${t}`, `returns ${BIN[k].at}`]) },
  mgTree: { text: "병합 정렬: 요소 하나가 될 때까지 나눈 다음, 정렬된 구간 두 개씩 다시 병합해 올라갑니다.", facts: s => [['now', M.at(s, 'merge').cur.ro], ['sorted', list(M.MERGE_RUN.a)]] },
};
