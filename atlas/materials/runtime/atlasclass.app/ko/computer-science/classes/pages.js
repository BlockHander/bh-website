// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and every value comes from model.js (each one compiled and run by javac/java).
import * as M from './model.js';
import { ST } from './world.js';

const pre = lines => `<pre class="code">${lines.map(M.esc).join('\n')}</pre>`;
const c = s => `<code>${M.esc(s)}</code>`;
const ind = (lines, n = 2) => lines.map(l => l ? ' '.repeat(n) + l : l);
const P = M.P, last = a => a[a.length - 1];
const lvSteps = M.LV_TRACE.filter(t => t.line === 5);
const testTable = `<table class="data"><tr><th>호출</th><th>기댓값</th><th>반환값</th><th></th></tr>${M.TEST_RES.map(t => `<tr><td>${c(`percent(${t.a}, ${t.b})`)}</td><td>${t.e}</td><td>${t.got}</td><td>${t.pass ? 'pass' : 'fail'}</td></tr>`).join('')}</table>`;
const defTable = `<table class="data"><tr><th>필드</th><th>자료형</th><th>기본값</th></tr>${M.LAMP.map(f => `<tr><td>${c(f.n)}</td><td>${c(f.t)}</td><td>${c(f.d)}</td></tr>`).join('')}</table>`;
const bonusSteps = M.SC_TRACE.filter(t => t.line === 5).map(t => t.bonus);

export const PAGES = [
  {
    kicker: "3장", title: "클래스 만들기", sub: "설계도와 그것이 만드는 객체",
    body: `
      <p class="lede"><b>클래스</b>는 설계도입니다. 각 객체가 가지는 데이터와 할 수 있는 일을 정해 둡니다. 클래스로 만든 모든 객체는 그 클래스의 <b>인스턴스</b>이며, 자기만의 값을 가집니다.</p>
      <p>다음은 게임의 플레이어를 나타내는 작은 클래스입니다(이 단원 내내 쓰는 예제입니다). 점수와 목숨 수라는 두 데이터를 가지고, 생성자 하나와 메서드 두 개가 있습니다.</p>
      ${pre(M.BLUEPRINT)}
      <p>그림은 생성자 호출을 차례로 세 번 실행합니다.</p>
      ${pre(M.STAMP_CALLS)}
      <p>${c('new')}는 호출할 때마다 따로 떨어진 객체를 만들며, 각 객체는 자기만의 ${c('score')}과(와) ${c('lives')}을(를) 가집니다. ${c(M.STAMP[0].v)}, ${c(M.STAMP[1].v)}, ${c(M.STAMP[2].v)}은(는) 객체 자체를 담지 않고, 각각 객체 하나에 대한 <b>참조</b>(화살표)를 담습니다. 클래스는 하나이고 객체는 셋이며, 상태는 모두 다릅니다.</p>
      <p>1단원과 2단원에서는 다른 사람이 만든 클래스(${c("줄")}, ${c("Math")})를 썼습니다. 이 단원은 AP Computer Science A 3단원 <b>클래스 만들기</b>로, 객관식 점수의 10–18%를 차지합니다. 추상화를 이용한 클래스 설계(3.1)와 프로그램이 미치는 영향 생각하기(3.2)를 거쳐 클래스 작성으로 들어갑니다. 클래스의 구성(3.3), 생성자(3.4), 메서드(3.5–3.6), 클래스 변수와 클래스 메서드(3.7), 범위(3.8), ${c('this')}(3.9)를 다룹니다. 자유 응답 문항 2번 클래스 설계는 이런 클래스를 통째로 작성하라고 요구합니다.</p>
      <p>Java 클래스는 서로 상속할 수도 있지만, 상속의 설계와 작성은 AP 과정 밖이므로 이 단원에서는 쓰지 않습니다.</p>`,
    cam: { target: [ST.stamp - 0.1, 0.2, 0], az: -8, el: 5, dist: 28 }, lit: 'objects', look: {}, scene: 'stamp',
    fig: "클래스 하나, 객체 셋",
  },
  {
    kicker: '3.1', title: "추상화", sub: "어떻게가 아니라 무엇을 하는가",
    body: `
      <p class="lede"><b>추상화</b>는 핵심 아이디어에 집중하여 복잡성을 줄이는 일입니다. 지금 다루는 문제와 상관없는 세부 사항은 감추고, 관련 있는 것은 하나로 묶습니다.</p>
      <p><b>데이터 추상화</b>는 데이터가 무엇을 뜻하는지와 어떻게 표현되는지를 분리합니다. ${c('score')}은(는) 숫자 하나에 이름을 붙이며, ${c("Player")}을(를) 쓰는 코드는 그 값이 어떻게 저장되는지가 아니라 “점수”를 다룹니다. 데이터는 변수 하나일 수도 있고, 클래스의 필드처럼 데이터의 모음일 수도 있습니다.</p>
      <p><b>절차 추상화</b>는 처리 과정에 이름을 붙여, 메서드가 <i>어떻게</i> 하는지는 모르고 <i>무엇을</i> 하는지만 알아도 쓸 수 있게 합니다. 이 메서드를 호출하는 쪽에 필요한 것은 시그니처와 반환하는 값뿐입니다.</p>
      ${pre([M.SUM_SIG, '{', ...ind(M.SUM_LOOP), '}'])}
      <p>${c(M.SUM_CALL)}은(는) ${c('t')}을(를) ${M.SUM_T}(으)로 정합니다. 나중에 프로그래머가 ${M.SUM_ADDS(M.SUM.n)}개의 수를 하나씩 더하는 반복문을, ${c('n')}이 얼마든 덧셈, 곱셈, 나눗셈의 세 연산만 쓰는 공식으로 바꿉니다.</p>
      ${pre([M.SUM_SIG, '{', ...ind(M.SUM_FORMULA), '}'])}
      <p>${c(`sumTo(${M.SUM.n})`)}은(는) 여전히 ${M.sumFormula(M.SUM.n)}을(를) 반환합니다. 시그니처와 메서드가 하는 일은 그대로이므로, 내부는 (더 빠르게, 더 효율적으로, 더 적은 저장 공간으로) <b>메서드 사용자에게 알리지 않고</b> 바꿀 수 있습니다. 어디에서도 호출을 고칠 필요가 없습니다. 그림은 뚜껑을 닫은 채 본문을 바꿔 가며 두 버전을 모두 실행합니다.</p>`,
    cam: { target: [ST.abstr - 0.4, 0.1, 0], az: -8, el: 6, dist: 28 }, lit: 'blackbox', look: {}, scene: 'abstr',
    fig: "시그니처 하나, 본문 둘",
  },
  {
    kicker: '3.1', title: "클래스 설계", sub: "코드를 쓰기 전에 속성과 동작을 정한다",
    body: `
      <p class="lede">클래스를 쓰기 전에 설계합니다. <b>속성</b>(데이터)과 <b>동작</b>(메서드)을 정하는 일입니다. 설계는 자연어로 쓰거나 다이어그램으로 그릴 수 있습니다.</p>
      <p>자연어로 쓰면 이렇습니다. <i>플레이어는 점수, 목숨 수, 판 위의 위치를 가진다. 모든 플레이어는 지금까지 만들어진 플레이어 수를 공유한다. 플레이어는 자기 점수를 알려 주고, 점수를 얻고, 한 라운드를 할 수 있다. 주사위를 굴리고, 움직이고, 이겼는지 확인한다.</i> 그림의 다이어그램도 모든 속성과 동작을 나열하여 같은 내용을 나타냅니다.</p>
      <p><b>속성</b>은 클래스 안에서 메서드나 생성자 밖에 정의한 데이터 추상화입니다. <b>인스턴스 변수</b>는 값이 인스턴스마다 다른 속성입니다(각 플레이어 자신의 ${c('score')}). <b>클래스 변수</b>는 모든 인스턴스가 공유하는 속성입니다(하나뿐인 ${c('count')}, 3.7).</p>
      <p><b>메서드 분해</b>는 큰 동작을 더 작은 동작으로 나누어 각각을 메서드로 만드는 일입니다.</p>
      ${pre([...M.PLAYROUND, '', ...M.HELPERS])}
      <p>각 조각은 짧고 이름이 있으며 다시 쓸 수 있습니다. 플레이어를 움직이는 다른 코드는 코드를 되풀이하지 않고 ${c('move')}을(를) 호출합니다. 여러 동작이 공통으로 쓰는 부분도 절차 추상화로 뽑아 내어 코드를 중복하지 않고 일반화할 수 있습니다. 재사용은 복잡성을 다루는 방법입니다.</p>
      <p><b>매개변수는 메서드를 일반화</b>합니다. ${c('addPoints(int pts)')}은(는) 어떤 점수든 더합니다. 매개변수가 없다면 ${c('addTen()')}, ${c('addFifty()')} 등을 따로 만들어야 합니다. 메서드 하나로 여러 인수를 모두 처리합니다.</p>`,
    cam: { target: [ST.design + 0.1, 0.3, 0], az: -8, el: 5, dist: 28 }, lit: 'decomp', look: {}, scene: 'design',
    fig: "설계와 분해된 동작",
  },
  {
    kicker: '3.2', title: "프로그램 설계의 영향", sub: "신뢰성, 영향, 법",
    body: `
      <p class="lede"><b>시스템 신뢰성</b>은 프로그램이 정해진 조건에서 실패 없이 기대한 대로 작업을 수행하는 것입니다. 프로그래머는 다양한 조건에서 테스트하여 프로그램을 최대한 신뢰할 수 있게 만듭니다.</p>
      <p>이 메서드는 전체에서 부분이 차지하는 비율을 백분율로 구하려는 것입니다(명시된 조건: ${c('whole')}은(는) 0보다 크다).</p>
      ${pre([M.PCT_SIG, '{', '  ' + M.PCT_BUG, '}'])}
      ${testTable}
      <p>처음 ${M.TEST_RES.findIndex(t => !t.pass)}개의 테스트는 통과하므로, 거기서 멈춘 테스터라면 끝났다고 할 것입니다. 나머지는 실패합니다. ${c("part / whole")}은(는) 정수 나눗셈이므로 부분이 전체보다 작으면 늘 0입니다. ${M.TESTS.length}개 중 ${M.TESTS_FAILED}개가 실패합니다. 먼저 곱하는 ${c(M.PCT_FIX)}은(는) ${M.TESTS.length}개를 모두 통과합니다.</p>
      <p>프로그램은 <b>사회, 경제, 문화</b>에 유익하거나 해로운 영향을 줍니다. 필요를 채우거나 문제를 풀려고 쓴 프로그램도 의도한 쓰임을 넘어 <b>의도하지 않은 해로운 영향</b>을 줄 수 있습니다. 예를 들어 운전자의 시간을 아끼려고 만든 가상의 길 찾기 앱이 많은 차량을 조용한 주택가 골목으로 보내기도 합니다.</p>
      <p><b>법적 문제와 지식재산</b>: 프로그래머는 다른 사람이 <b>오픈 소스</b>로 공개한 코드를 자주 재사용합니다. 라이선스 조건에 따라 자유롭게 쓸 수 있습니다. 오픈 소스로 공개하지 않은 코드는 소유자의 것이므로, 프로그램에 넣기 전에 소유자의 <b>허락</b>을 받아야 하고 대개 구매해야 합니다.</p>`,
    cam: { target: [ST.impact, -0.2, 0], az: -6, el: 6, dist: 28 }, lit: 'tests', look: {}, scene: 'impact',
    fig: "다양한 조건에서 테스트",
  },
  {
    kicker: '3.3', title: "클래스의 구성", sub: "public, private, 캡슐화",
    body: `
      <p class="lede"><b>데이터 캡슐화</b>는 클래스의 구현 세부 사항을 다른 클래스에서 보이지 않게 숨기는 것입니다. 키워드 ${c('public')}와(과) ${c('private')}은(는) 클래스, 클래스의 데이터, 생성자, 메서드에 누가 접근할 수 있는지를 정합니다.</p>
      <p>${c('private')}은(는) 접근을 그것을 선언한 클래스로 제한하고, ${c('public')}은(는) 클래스 밖에서도 접근할 수 있게 합니다. 이 과정에서 <b>클래스는 항상 ${c('public')}</b>이며 키워드 ${c('class')}(으)로 선언하고, <b>생성자는 항상 ${c('public')}</b>입니다.</p>
      <p><b>인스턴스 변수</b>는 객체에 속하며, 객체마다 자기 사본을 가집니다. 인스턴스 변수를 캡슐화하려면 접근을 클래스 안으로 한정합니다. 클래스의 명세가 다르게 정하지 않는 한 ${c('private')}(으)로 선언합니다.</p>
      <p>메서드는 둘 중 어느 쪽이든 될 수 있습니다. ${c('public')} 메서드는 클래스 안팎에서 호출할 수 있고, ${c('private')} 메서드(앞 페이지의 ${c('rollDie')} 같은)는 클래스 안에서만 호출할 수 있습니다.</p>
      <p>그림에서는 다른 클래스의 코드가 두 가지 방법으로 안에 들어가려 합니다.</p>
      ${pre(M.ANAT_CALLS)}
      <p>두 번째 줄은 컴파일되지 않습니다: <i>${M.ANAT_ERR}</i>. 세 번째 줄은 벽에 난 문인 public 메서드를 거치므로 ${c('score')}이(가) ${P.s + M.ANAT.add}이(가) 됩니다. ${c("Player")}의 필드를 만지는 것은 그 자신의 메서드뿐이므로, 필드를 어떻게 저장하는지 검사하거나 바꿔도 다른 클래스가 망가지지 않습니다.</p>`,
    cam: { target: [ST.anatomy - 0.1, 0.4, 0], az: -10, el: 8, dist: 28 }, lit: 'doors', look: {}, scene: 'anatomy',
    fig: "private 필드, public 문",
  },
  {
    kicker: '3.4', title: "생성자", sub: "객체의 첫 상태 정하기",
    body: `
      <p class="lede">객체의 <b>상태</b>는 어느 한 시점의 속성과 그 값으로, 인스턴스 변수가 정합니다. 플레이어는 점수를 <i>가지고</i> 목숨을 <i>가집니다</i>. 이런 관계가 <b>has-a</b> 관계입니다.</p>
      <p><b>생성자</b>는 객체의 초기 상태를 정하며, 모든 인스턴스 변수의 시작 값을 포함해야 합니다. 생성자는 클래스와 이름이 같고 반환형이 없습니다.</p>
      ${pre(M.CTOR)}
      <p>${c(M.CTOR_CALL)}을(를) 실행하면 그림이 각 단계를 보여 줍니다.</p>
      <ol><li>${c('new')}이(가) 새 ${c("Player")} 객체를 위한 메모리를 할당합니다(필드는 0으로 시작합니다).</li>
      <li>생성자의 매개변수가 인수를 받습니다. ${c('s')}은(는) ${P.s}, ${c('l')}은(는) ${P.l}입니다.</li>
      <li>본문이 그 값을 필드에 복사합니다. ${c('score')}은(는) ${P.s}, ${c('lives')}은(는) ${P.l}이(가) 됩니다.</li>
      <li>매개변수는 사라지고, 새 객체에 대한 참조가 반환되어 ${c('p')}에 저장됩니다.</li></ol>
      <p>생성자에 매개변수가 있으면, 그 값으로 인스턴스 변수를 초기화합니다.</p>`,
    cam: { target: [ST.ctor - 0.2, 0.6, 0], az: -8, el: 5, dist: 28 }, lit: 'cobj', look: {}, scene: 'ctor',
    fig: "new Player(40, 3), 단계별로",
  },
  {
    kicker: '3.4', title: "기본 생성자", sub: "생성자를 쓰지 않았을 때",
    body: `
      <p class="lede">클래스에 생성자가 하나도 없으면 Java가 매개변수 없는 생성자인 <b>기본 생성자</b>를 제공하며, 모든 인스턴스 변수는 그 자료형의 <b>기본값</b>을 받습니다.</p>
      ${pre([...M.LAMP_CLASS, '', M.LAMP_CALL])}
      ${defTable}
      <p>숫자는 0으로 시작하고, boolean은 ${c('false')}이며, 모든 참조형(${c("줄")}이나 다른 클래스)은 ${c('null')}입니다. ${c('m.room')}은(는) 아직 어떤 객체도 참조하지 않습니다.</p>
      <p>Java는 클래스에 생성자가 없을 때만 기본 생성자를 제공합니다. ${c("Player")}에는 자체 생성자가 있으므로 ${c(M.NO_DEFAULT.code)}은(는) 컴파일되지 않습니다(<i>${M.NO_DEFAULT.err}</i>).</p>`,
    cam: { target: [ST.defaults - 0.2, 0.3, 0], az: -8, el: 5, dist: 28 }, lit: 'lamp', look: {}, scene: 'defaults',
    fig: "기본값",
  },
  {
    kicker: '3.5', title: "값을 반환하는 메서드", sub: "void와 non-void",
    body: `
      <p class="lede"><b>void</b> 메서드는 값을 반환하지 않습니다. 헤더의 메서드 이름 앞에 ${c('void')}이(가) 있습니다. <b>non-void</b> 메서드는 값 하나를 반환하며, 헤더에서 ${c('void')} 자리에 반환형이 있습니다.</p>
      <p>non-void 메서드에서는 반환형과 호환되는 ${c('return')} 식을 계산하여 그 값을 반환합니다. 이것이 <b>값에 의한 반환</b>입니다.</p>
      ${pre(M.LEVEL)}
      <p>${c('return')} 키워드는 제어 흐름을 메서드(또는 생성자)를 호출한 곳으로 되돌려 보냅니다. 선택문이나 반복문 안의 ${c('return')}은(는) 그 문장을 멈추고 메서드를 곧바로 빠져나갑니다. ${c(M.LEVEL_CALL)}을(를) 추적해 봅시다.</p>
      <ul>${lvSteps.map(t => `<li>${c('level')}은(는) ${t.level}입니다. ${M.LV.points} &lt; ${t.level * M.LV.step}은(는) ${t.test}${t.test ? `이므로 ${c("return level;")}은(는) ${t.level}을(를) 돌려보냅니다` : ''}입니다.</li>`).join('')}</ul>
      <p>${c('lv')}은(는) ${M.LV_RET}입니다. 반복문은 조건을 다시 검사하지 않고, ${c(`return ${M.LV.top};`)}은(는) 이번 호출에서 실행되지 않습니다.</p>
      <p>${c('return')} 뒤에 순서대로 놓인 코드는 절대 실행되지 않습니다. Java는 같은 블록에서 ${c('return')} 바로 뒤에 오는 문장을 컴파일하지 않습니다(<i>${M.UNREACH.err}</i>).</p>
      ${pre(M.UNREACH.code)}`,
    cam: { target: [ST.ret - 0.2, 0.6, 0], az: -8, el: 5, dist: 28 }, lit: 'lret', look: {}, scene: 'ret',
    fig: "return, 반복문 밖으로",
  },
  {
    kicker: '3.5', title: "접근자와 설정자", sub: "필드 읽기, 필드 바꾸기",
    body: `
      <p class="lede"><b>접근자</b> 메서드는 다른 클래스의 객체가 인스턴스 변수나 클래스 변수 값의 사본을 얻게 해 줍니다. non-void입니다.</p>
      <p><b>설정자</b>(변경자) 메서드는 인스턴스 변수나 클래스 변수의 값을 바꿉니다. 흔히 void입니다.</p>
      ${pre(["public int getScore()", '{', "  return score;", '}', '', "public void addPoints(int pts)", '{', "  score += pts;", '}', '', "public void loseLife()", '{', '  lives--;', '}'])}
      <p>그림은 다음을 실행합니다.</p>
      ${pre(M.AM_CALLS)}
      <p>${c(`addPoints(${M.AM.add})`)}은(는) 설정자입니다. ${c('score')}이(가) ${M.AM_TRACE[0].score}에서 ${M.AM_TRACE[1].score}(으)로 바뀝니다. ${c('getScore()')}은(는) 접근자입니다. ${c('s')}은(는) 사본 ${M.AM_TRACE[2].s}을(를) 받으므로, 나중에 ${c('s')}을(를) 바꿔도 객체는 건드리지 않습니다. ${c('loseLife()')}은(는) 설정자입니다. ${c('lives')}이(가) ${M.AM_TRACE[2].lives}에서 ${M.AM_TRACE[3].lives}(으)로 바뀝니다.</p>
      <p>private 필드와 접근자, 설정자가 함께 작동하는 것이 캡슐화입니다. 다른 클래스는 클래스가 허용하는 방식으로만 플레이어를 읽고 바꿀 수 있습니다(${c('lives')}은(는) ${c('loseLife()')}을(를) 통해 한 번에 하나씩 줄어들기만 합니다).</p>`,
    cam: { target: [ST.accmut - 0.2, 0.2, 0], az: -8, el: 5, dist: 28 }, lit: 'amobj', look: {}, scene: 'accmut',
    fig: "설정자, 접근자, 설정자",
  },
  {
    kicker: '3.5', title: "기본 자료형 매개변수", sub: "매개변수는 사본을 받는다",
    body: `
      <p class="lede">매개변수가 있는 메서드는 매개변수로 값을 받아 그 값으로 작업합니다. 인수가 기본 자료형 값이면, 매개변수는 그 값의 <b>사본</b>으로 초기화됩니다.</p>
      <p>${c('addPoints')}을(를) 끝에서 매개변수를 재설정하도록 이렇게 썼다고 해 봅시다.</p>
      ${pre(M.PR_METHOD)}
      ${pre(M.PR_CALLS)}
      <p>호출은 ${c('bonus')}의 ${M.PR.bonus}을(를) ${c('pts')}에 복사합니다. ${c("score += pts;")}은(는) 점수를 ${M.PR_SCORE}(으)로 만듭니다. ${c("pts = 0;")}은(는) 사본만 바꿉니다. <b>매개변수를 바꿔도 인수에는 영향이 없습니다</b>. 메서드가 반환되면 ${c('pts')}은(는) 사라지고, 마지막 줄은 ${M.PR_PRINT}을(를) 출력합니다.</p>`,
    cam: { target: [ST.prim - 0.2, 0.3, 0], az: -8, el: 5, dist: 28 }, lit: 'pframe', look: {}, scene: 'prim',
    fig: "값의 사본",
  },
  {
    kicker: '3.6', title: "참조 전달", sub: "같은 객체를 가리키는 두 번째 화살표",
    body: `
      <p class="lede">인수가 객체 참조이면, 매개변수는 <b>그 참조의 사본</b>으로 초기화됩니다. 객체의 새로운 독립 사본은 만들어지지 않으며, 매개변수와 인수는 같은 객체를 참조합니다.</p>
      <p>그 객체가 변경 가능하면 메서드는 참조로 객체의 상태를 바꿀 수 있습니다. 클래스 ${c("Coach")}에서:</p>
      ${pre(M.REF_METHOD)}
      ${pre(["Coach coach = new Coach();", ...M.REF_CALLS])}
      <ul><li>호출은 ${c('p')}의 참조를 ${c('q')}에 복사합니다. 화살표 둘이 객체 하나를 가리킵니다.</li>
      <li>${c(`q.addPoints(${M.REF.add});`)}은(는) 그 객체를 바꿉니다. ${c('p')}에도 그 변화가 보이며, 점수는 이제 ${M.REF_PRINT}입니다.</li>
      <li>${c(`q = new Player(${M.REF.s2}, ${M.REF.l2});`)}은(는) ${c('q')}의 화살표만 새 객체로 옮깁니다. ${c('p')}은(는) 그대로입니다.</li>
      <li>${c(`q.addPoints(${M.REF.add2});`)}은(는) 새 객체를 바꿉니다(점수 ${M.REF_B}). ${c('p')}의 객체는 바꾸지 않습니다.</li>
      <li>${c('train')}이(가) 반환되면 ${c('q')}은(는) 사라지고, 두 번째 플레이어를 참조하는 것은 더 이상 없습니다. 프로그램은 ${M.REF_PRINT}을(를) 출력합니다.</li></ul>
      <p>매개변수로 객체를 바꾸면 호출한 쪽에서도 보이지만, 매개변수를 다시 대입하면 보이지 않습니다. 명세가 요구하지 않는 한, 매개변수로 받은 변경 가능한 객체는 수정하지 않는 것이 좋습니다.</p>`,
    cam: { target: [ST.ref - 0.2, 0.3, 0], az: -8, el: 5, dist: 28 }, lit: 'rframe', look: {}, scene: 'ref',
    fig: "화살표 둘, 객체 하나",
  },
  {
    kicker: '3.6', title: "참조 반환", sub: "그리고 들어오는 것을 복사하기",
    body: `
      <p class="lede">메서드의 반환 식이 객체 참조로 계산되면, 객체의 새 사본에 대한 참조가 아니라 <b>그 참조</b>가 반환됩니다.</p>
      ${pre(M.TEAM)}
      ${pre(M.RR_CALLS)}
      <p>${c('t.getCaptain()')}은(는) ${c('captain')}에 든 참조를 반환하므로, ${c('c')}은(는) 팀의 실제 주장을 참조합니다. ${c(`c.addPoints(${M.RR.add});`)}은(는) 그 플레이어 하나를 바꾸고, 마지막 줄은 ${M.RR_PRINT}을(를) 출력합니다.</p>
      <p>들어오는 값에도 같은 주의가 필요합니다(3.4). <b>변경 가능한 객체가 생성자 매개변수</b>일 때는 인스턴스 변수를 그 객체의 <b>사본</b>으로 초기화해야 합니다. 그래야 호출한 쪽 객체에 대한 참조를 들고 있지 않아서, 클래스의 메서드가 원래 객체를 바꿀 수 없습니다. ${c("Player")}에 접근자 ${c('getLives')}이(가) 있을 때:</p>
      ${pre(M.TEAM_COPY)}
      <p>메서드는 매개변수 객체의 private 필드와 메서드를, 그 매개변수가 메서드 자신의 클래스와 같은 자료형일 때만 쓸 수 있습니다. ${c("Player")} 안에서는 이것이 컴파일됩니다.</p>
      ${pre(M.BEATS)}
      <p>${c("Team")} 안에서는 ${c("return captain.score;")}이(가) 컴파일되지 않습니다(<i>${M.PEEK.err}</i>). ${c("Team")}은(는) ${c('captain.getScore()')}을(를) 호출해야 합니다.</p>`,
    cam: { target: [ST.retref - 0.2, 0.4, 0], az: -8, el: 5, dist: 28 }, lit: 'captain', look: {}, scene: 'retref',
    fig: "반환된 참조",
  },
  {
    kicker: '3.7', title: "클래스 변수", sub: "static: 사본 하나를 공유한다",
    body: `
      <p class="lede"><b>클래스 변수</b>는 클래스에 속하며, 클래스의 모든 객체가 <b>사본 하나</b>를 공유합니다. 자료형 앞에 키워드 ${c('static')}을(를) 붙여 선언합니다.</p>
      ${pre(M.COUNT_CLASS)}
      <p>객체마다 자기만의 ${c('score')}와(과) ${c('lives')}을(를) 가지지만, ${c('count')}은(는) 클래스에 하나만 있습니다. 생성자를 호출할 때마다 1씩 더해지므로, 그림에서 세 번 호출하고 나면 ${M.countAfter(M.STAMP.length)}이(가) 됩니다.</p>
      ${pre(M.STAMP_CALLS)}
      <p>${c('public')} 클래스 변수는 어떤 객체가 아니라 클래스에 속하므로, 클래스 밖에서 <b>클래스 이름</b>과 점 연산자로 접근합니다. ${c('final')}(으)로 선언한 변수는 수정할 수 없습니다.</p>
      ${pre([`public static final int ${M.COUNT_FINAL.name} = ${M.COUNT_FINAL.v};`])}
      <p>어느 클래스든 ${c(`Player.${M.COUNT_FINAL.name}`)}을(를) 읽을 수 있고(${M.COUNT_FINAL.v}), 어떤 코드도 바꿀 수 없습니다. ${c('count')}은(는) private이므로 다른 클래스는 클래스 메서드(다음 페이지)로 읽습니다.</p>`,
    cam: { target: [ST.statv - 0.1, 0.2, 0], az: -8, el: 5, dist: 28 }, lit: 'countcell', look: {}, scene: 'statv',
    fig: "모든 Player가 공유하는 count 하나",
  },
  {
    kicker: '3.7', title: "클래스 메서드", sub: "static 메서드와 접근할 수 있는 것",
    body: `
      <p class="lede"><b>클래스 메서드</b>(${c('static')}(으)로 선언)도 클래스에 속하며, 클래스 이름으로 호출합니다. ${c('Player.getCount()')}은(는) ${M.countAfter(M.STAMP.length)}을(를) 반환합니다.</p>
      ${pre(M.STATM)}
      <p>클래스 메서드는 클래스 변수에 <b>접근하고 바꿀 수 있고</b>, 다른 클래스 메서드를 호출할 수 있습니다. ${c('getCount')}은(는) ${c('count')}을(를) 반환합니다.</p>
      <p>클래스 메서드는 매개변수로 클래스의 인스턴스를 전달받지 않는 한 인스턴스 변수에 <b>접근하거나 바꿀 수 없고</b>, 인스턴스 메서드를 호출할 수 없습니다. ${c('reset')}은(는) 컴파일되지 않습니다(<i>${M.STATM_ERR}</i>). ${c('score')}이(가) 셋 있는데, 클래스 메서드에는 누구의 것인지 알려 줄 자기만의 객체가 없기 때문입니다.</p>
      <p>${c('doubled')}은(는) 인스턴스를 받습니다. ${c('q')}을(를) 통해 그 플레이어에 ${c('getScore()')}을(를) 호출합니다. ${c(`Player.doubled(${M.STAMP[1].v})`)}은(는) 2 × ${M.STAMP[1].s} = ${M.STATM_DOUBLED}을(를) 반환합니다.</p>`,
    cam: { target: [ST.statm - 0.1, 0.2, 0], az: -8, el: 5, dist: 28 }, lit: 'smreach', look: {}, scene: 'statm',
    fig: "클래스 메서드가 접근할 수 있는 것",
  },
  {
    kicker: '3.8', title: "범위", sub: "변수를 쓸 수 있는 곳",
    body: `
      <p class="lede"><b>지역 변수</b>는 코드 블록의 헤더나 본문에서 선언하며, 선언한 블록 안에서만 쓸 수 있습니다.</p>
      <p>생성자와 메서드도 블록이므로 <b>매개변수도 지역 변수</b>이며, 그 생성자나 메서드 안에서만 쓸 수 있습니다. 지역 변수는 ${c('public')}나 ${c('private')}(으)로 선언할 수 없습니다.</p>
      ${pre(M.BONUS)}
      <p>그림은 점수가 ${P.s}인 플레이어에 ${c(M.SC_CALL)}을(를) 실행합니다.</p>
      <ul><li>${c('level')}(매개변수)은(는) 호출이 시작될 때 나타나 ${M.SC.level}을(를) 담습니다.</li>
      <li>${c('bonus')}은(는) 선언되는 자리에 나타나 메서드가 끝날 때까지 삽니다.</li>
      <li>${c('for')} 헤더에서 선언한 ${c('k')}은(는) 반복문 안에서만 존재합니다. ${c('bonus')}이(가) ${bonusSteps.join(', then ')}이(가) 되고, 그다음 ${c(`k <= level`)}은(는) 거짓이어서 ${c('k')}은(는) 사라집니다. 반복문 뒤의 ${c(M.K_AFTER.line)}은(는) 컴파일되지 않습니다(<i>${M.K_AFTER.err}</i>).</li>
      <li>${c("score += bonus;")}은(는) 점수를 ${M.SC_SCORE}(으)로 만듭니다. 메서드가 끝나면 ${c('level')}과(와) ${c('bonus')}은(는) 사라지고, 객체의 일부인 필드 ${c('score')}은(는) 남습니다.</li></ul>`,
    cam: { target: [ST.scope - 0.1, 0.4, 0], az: -8, el: 5, dist: 28 }, lit: 'sframe', look: {}, scene: 'scope',
    fig: "지역 변수는 블록이 실행되는 동안만 있다",
  },
  {
    kicker: '3.8', title: "가려짐", sub: "필드와 이름이 같은 매개변수",
    body: `
      <p class="lede">지역 변수나 매개변수가 인스턴스 변수와 이름이 같으면, 그 메서드나 생성자 안에서 그 이름은 인스턴스 변수가 아니라 <b>지역 변수</b>를 가리킵니다.</p>
      <p>생성자의 매개변수에 필드와 같은 이름을 붙이면 읽기는 좋지만:</p>
      ${pre(M.SHADOW)}
      ${pre(M.SH_CALLS)}
      <p>생성자 안에서 ${c('score')}은(는) 매개변수를 뜻합니다. ${c("score = score;")}은(는) 매개변수를 자기 자신에게 대입하므로, 필드는 설정되지 않고 기본값 그대로입니다. 프로그램은 ${M.SH_PRINT[0]}을(를) 출력합니다.</p>
      <p>불평 없이 컴파일되고, 실수는 프로그램을 실행할 때에야 드러납니다. 다음 페이지에서 고칩니다.</p>`,
    cam: { target: [ST.shadow + 0.3, 0.4, 0], az: -8, el: 5, dist: 28 }, lit: 'shframe', look: { fix: 0 }, scene: 'shadow',
    fig: "score = score;",
  },
  {
    kicker: '3.9', title: "this 키워드", sub: "현재 객체에 대한 참조",
    body: `
      <p class="lede">인스턴스 메서드나 생성자 안에서 키워드 <b>${c('this')}</b>은(는) <b>현재 객체</b>, 즉 메서드나 생성자가 호출된 객체에 대한 참조를 담은 특별한 변수입니다.</p>
      ${pre(M.THIS)}
      <p>${c('this.score')}은(는) 만들고 있는 객체의 필드이고, 그냥 ${c('score')}은(는) 여전히 매개변수입니다. 이제 필드가 ${P.s}와(과) ${P.l}을(를) 받고, 프로그램은 ${M.SH_PRINT[1]}을(를) 출력합니다. 그림에서 ${c('this')}은(는) 호출 안쪽에서 객체 자신으로 향하는 화살표입니다.</p>
      <p>${c('this')}은(는) 현재 객체를 인수로 넘길 수도 있습니다. ${c("Player")}은(는) 자기 자신을 코치에게 맡길 수 있습니다(3.6 페이지).</p>
      ${pre(M.ASK)}
      <p>${c("p.askCoach(new Coach())")}은(는) ${c('p')} 자신을 훈련시킵니다. 점수는 ${M.REF_PRINT}이(가) 됩니다.</p>
      <p><b>클래스 메서드에는 ${c('this')}이(가) 없습니다</b>. 객체에 대해 호출되는 것이 아니기 때문입니다. 클래스 메서드에서 쓰면 컴파일되지 않습니다(<i>${M.STATIC_THIS.err}</i>).</p>`,
    cam: { target: [ST.shadow + 0.3, 0.4, 0], az: -8, el: 5, dist: 28 }, lit: 'shobj', look: { fix: 1 }, scene: 'shadow',
    fig: "this.score = score;",
  },
];

// breakdowns: one per assembly; facts are live where the figure moves
const stamp = s => M.stampAt(M.U(s, 'stamp'));
export const PLATES = {
  blueprint: { text: "클래스: 모든 Player가 가지는 데이터(score, lives), 그것을 정하는 생성자, 그것을 쓰는 메서드를 정해 둔 설계도. 자기 점수는 가지고 있지 않다.", facts: () => [['fields', "score, lives"], ['constructor', 'Player(int s, int l)'], ['methods', "getScore, addPoints"]] },
  objects: { text: "new를 할 때마다 따로 떨어진 객체가 생긴다. 각 객체는 인수로 생성자가 정한 자기만의 score와 lives를 가진다.", facts: s => { const k = stamp(s).k; return M.STAMP.map((o, i) => [o.v, i <= k ? `score ${o.s}, lives ${o.l}` : '—']); } },
  refs: { text: "클래스 자료형의 변수는 객체가 아니라 객체에 대한 참조(화살표)를 담는다.", facts: () => M.STAMP.map(o => [o.v, `→ new Player(${o.s}, ${o.l})로 만든 Player`]) },
  blackbox: { text: "밖에서 본 메서드: 시그니처와 하는 일. 호출하는 쪽을 바꾸지 않고 본문을 바꿀 수 있다.", facts: s => { const a = M.abstrAt(M.U(s, 'abstr')); return [['signature', M.SUM_SIG], ["현재 본문", a.body ? 'formula' : 'loop'], [`sumTo(${M.SUM.n})`, String(M.SUM_T)]]; } },
  callsite: { text: "호출: 인수가 들어가고 값이 돌아온다. 호출하는 쪽은 어떻게 하는지 보지 못한다.", facts: () => [['call', M.SUM_CALL], ['t', String(M.SUM_T)]] },
  diagram: { text: "설계: 코드를 쓰기 전에, 클래스의 모든 속성과 모든 동작.", facts: () => [['attributes', String(M.DIAGRAM.attrs.length)], ['behaviors', String(M.DIAGRAM.behaviors.length)]] },
  decomp: { text: "메서드 분해: playRound는 각각 한 가지 일을 하는 더 작은 메서드 셋으로 만들어진다.", facts: s => { const k = M.designAt(M.U(s, 'design')).k; return [["playRound가 호출하는 것", M.PARTS.join(', ')], ['now', k >= 0 ? M.PARTS[k] : '—']]; } },
  pct: { text: "테스트 대상 메서드. part / whole은 정수 나눗셈이어서 part가 whole보다 작으면 0이다.", facts: () => [['bug', M.PCT_BUG], ['fix', M.PCT_FIX]] },
  tests: { text: "다양한 조건에서 테스트한다. 전형적인 경우는 통과하고, 부분이 전체보다 작은 경우가 버그를 찾아낸다.", facts: s => { const t = M.impactAt(M.U(s, 'impact')); const r = M.TEST_RES[Math.max(t.k, 0)]; return [['test', `percent(${r.a}, ${r.b})`], ['expected', String(r.e)], ['returned', String(r.got)], ["모두 실패", `${M.TESTS_FAILED} of ${M.TESTS.length}`]]; } },
  shell: { text: "객체의 필드는 private이다. Player 클래스 안의 코드만 쓸 수 있다.", facts: s => [['score', String(M.anatAt(M.U(s, 'anatomy')).done > 0.5 ? P.s + M.ANAT.add : P.s)], ['lives', String(P.l)]] },
  doors: { text: "public 메서드는 문이다. 다른 클래스는 그것을 거쳐야만 필드에 닿는다.", facts: () => [['public', 'getScore(), addPoints(int pts)'], ['private', "score, lives"]] },
  caller: { text: "다른 클래스의 코드. p.score는 컴파일할 때 거부되고, p.addPoints는 허용된다.", facts: () => [["p.score += 10", "컴파일되지 않음"], [`p.addPoints(${M.ANAT.add})`, `score ${P.s + M.ANAT.add}`]] },
  cobj: { text: "new가 객체에 할당한 메모리. 필드는 기본값으로 시작하고, 생성자 본문이 값을 정한다.", facts: s => { const c = M.ctorAt(M.U(s, 'ctor')); return [['score', String(c.s > 0.98 ? P.s : 0)], ['lives', String(c.l > 0.98 ? P.l : 0)]]; } },
  cframe: { text: "생성자의 매개변수: 인수를 담는 지역 변수로, 실행되는 동안만 있다.", facts: () => [['s', String(P.s)], ['l', String(P.l)]] },
  cvar: { text: "p는 생성자 호출이 반환하는 참조를 받는다.", facts: s => [['p', M.ctorAt(M.U(s, 'ctor')).ref > 0.5 ? "→ 새 Player" : "아직 설정 안 됨"]] },
  lamp: { text: "생성자를 쓰지 않았으므로 Java의 기본 생성자가 이 객체를 만들었다. 모든 필드가 자료형의 기본값이다.", facts: () => M.LAMP.map(f => [`${f.t} ${f.n}`, f.d]) },
  lvar: { text: "m은 새 Lamp를 참조한다.", facts: () => [['m', "→ 그 Lamp"]] },
  lframe: { text: "호출의 매개변수와 지역 변수가 추적을 따라 변한다.", facts: s => { const r = M.retAt(M.U(s, 'ret')), t = r.k >= 0 ? M.LV_TRACE[r.k] : null; return [['points', String(M.LV.points)], ['level', t ? String(t.level) : '—'], ['line', t ? M.LEVEL[t.line].trim() : '—']]; } },
  lret: { text: "return은 값을 호출한 곳으로 돌려보내고, 반복문까지 통째로 메서드를 빠져나간다.", facts: () => [['returned', String(M.LV_RET)], ["반복문 검사 횟수", String(M.LV_TRACE.filter(t => t.line === 3).length)]] },
  amobj: { text: "객체: 필드는 설정자로만 바뀐다.", facts: s => { const a = M.accmutAt(M.U(s, 'accmut')), t = M.amNow(a); return [['score', String(t.score)], ['lives', String(t.lives)]]; } },
  amvars: { text: "p는 참조를 담고, s는 score의 사본인 자기만의 int를 담는다.", facts: () => [['s', String(M.AM_TRACE[2].s)]] },
  pobj: { text: "객체의 score가 점수를 더한다.", facts: () => [["이후 score", String(M.PR_SCORE)]] },
  pcaller: { text: "호출한 쪽의 bonus: 메서드는 그 값의 사본을 받았으므로 그대로이다.", facts: () => [['bonus', String(M.PR.bonus)], ['printed', String(M.PR_PRINT)]] },
  pframe: { text: "pts: bonus 값의 사본. 0으로 정해도 메서드 밖에는 아무 영향이 없다.", facts: s => { const r = M.primAt(M.U(s, 'prim')); return [['pts', r.k >= 4 ? '0' : r.k >= 2 ? String(M.PR.bonus) : '—']]; } },
  rA: { text: "p의 Player. q를 통해 바뀌었으므로 p에서도 변화가 보인다.", facts: () => [['score', `${P.s} → ${M.REF_PRINT}`]] },
  rB: { text: "train 안에서 만든 Player. q만 참조하며, train이 반환되면 아무도 참조하지 않는다.", facts: () => [['score', `${M.REF.s2} → ${M.REF_B}`]] },
  rp: { text: "p: 화살표는 움직이지 않는다.", facts: () => [['printed', String(M.REF_PRINT)]] },
  rframe: { text: "q: p의 참조의 사본. q를 다시 대입하면 q의 화살표만 움직인다.", facts: s => { const r = M.refAt(M.U(s, 'ref')); return [["q가 참조하는 것", r.k >= 3 ? "새 Player" : r.k >= 1 ? "p의 Player" : '—']]; } },
  team: { text: "Team: captain 필드가 Player에 대한 참조를 담는다.", facts: () => [['captain', "→ 한 Player"]] },
  captain: { text: "Player 하나에 두 길로 닿는다. t의 captain을 통해서, 그리고 c를 통해서. 어느 쪽으로 바꿔도 그 객체가 바뀐다.", facts: s => { const r = M.retrefAt(M.U(s, 'retref')); return [['score', String(r.k >= 2 ? M.RR_PRINT : M.RR.s)]]; } },
  rvars: { text: "t는 팀을 참조하고, c는 getCaptain이 반환하는 참조를 받는다.", facts: () => [['printed', String(M.RR_PRINT)]] },
  classplate: { text: "클래스와 하나뿐인 클래스 변수 count.", facts: () => [['declaration', "private static int count = 0;"]] },
  countcell: { text: "count: 클래스에 속한 사본 하나. 생성자를 호출할 때마다 1씩 늘어난다.", facts: s => { const st = M.statvAt(M.U(s, 'statv')); return [["만든 객체", String(st.k < 0 ? 0 : st.k + (st.p > 0.5 ? 1 : 0))]]; } },
  sobjs: { text: "객체마다 자기 인스턴스 변수가 있지만, 자기만의 count를 가진 객체는 없다.", facts: () => M.STAMP.map(o => [o.v, `score ${o.s}, lives ${o.l}`]) },
  smclass: { text: "클래스: 클래스 변수 count와 클래스 메서드.", facts: () => [['count', String(M.countAfter(M.STAMP.length))]] },
  smobjs: { text: "객체 셋, 점수 셋. 클래스 메서드는 매개변수 없이는 누구의 것인지 말할 수 없다.", facts: () => M.STAMP.map(o => [o.v, `score ${o.s}`]) },
  smreach: { text: "클래스 메서드가 접근할 수 있는 것: 클래스 변수와 클래스 메서드는 바로, 인스턴스 변수와 메서드는 매개변수를 통해서만.", facts: s => { const k = M.statmAt(M.U(s, 'statm')).k; return [['now', ["getCount: count", "reset: 거부됨", `doubled(${M.STAMP[1].v}): ${M.STATM_DOUBLED}`][Math.max(k, 0)]]]; } },
  sobj: { text: "객체: score는 필드이므로 호출이 끝나도 남는다.", facts: () => [['score', `${P.s} → ${M.SC_SCORE}`]] },
  sframe: { text: "호출의 지역 변수. level과 bonus는 메서드 전체 동안 살고, k는 for 반복문 안에서만 산다.", facts: s => { const r = M.scopeAt(M.U(s, 'scope')), t = r.k >= 0 ? M.SC_TRACE[r.k] : null; return [['level', t && t.level !== undefined ? String(t.level) : '—'], ['bonus', t && t.bonus !== undefined ? String(t.bonus) : '—'], ['k', t && t.k !== undefined ? String(t.k) : '—']]; } },
  shobj: { text: "만들고 있는 객체: 생성자가 이름을 부른 필드만 값이 정해진다.", facts: (s, look) => [['printed', `score = score;를 쓴 ${M.SH_PRINT[0]}, this.score = score;를 쓴 ${M.SH_PRINT[1]}`]] },
  shframe: { text: "매개변수 score와 lives가 필드를 가린다. this는 만들고 있는 객체에 대한 참조이다.", facts: () => [['score', String(P.s)], ['lives', String(P.l)]] },
  shvar: { text: "p는 새 Player에 대한 참조를 받는다.", facts: () => [['p', "→ 새 Player"]] },
};
