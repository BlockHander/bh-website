// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { pre, outPre, outLines, memPlates, valueOf } from '../run.js';

const cam = (scene, dx = -0.5, dy = 0.4, dist = 28, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const val = (t, n) => valueOf(t.steps.at(-1), n);
const maxDepth = t => Math.max(...t.steps.map(s => s.frames.length));
const [aA, aB] = outLines(T.area)[0].split(' ');
const [scCount, scResult] = outLines(T.scope)[0].split(' ');
const limit = outLines(T.deep)[0];
// what each call of a function returned, in order, read off the trace
const returns = (t, fn) => t.steps.filter(s => s.frames.at(-1)?.fn === fn && s.frames.at(-1).ret).map(s => s.frames.at(-1).ret.v);
const [sq3, sq4] = returns(T.stack, 'square');

export const PAGES = [
  {
    kicker: "3장", title: "함수", sub: "호출, 프레임, 재귀",
    body: `
      <p class="lede"><b>함수</b>는 이름이 붙은 코드 블록으로, <b>호출</b>될 때 실행됩니다. <b>매개변수</b>로 값을 받고 <code>return</code>으로 값을 하나 돌려줍니다.</p>
      ${pre(T.area.code)}
      ${outPre(T.area)}
      <p><code>def</code>는 본문을 실행하지 않습니다. 함수 객체를 만들고 <code>=</code>처럼 이름 <code>area</code>를 거기에 바인딩합니다. 그림의 첫 단계가 그 화살표를 그립니다.</p>
      <p><b>호출</b> <code>area(3, 4)</code>은 호출을 위한 새 <b>프레임</b>을 만들고, 매개변수 <code>w</code>와 <code>h</code>를 인자 3과 4에 바인딩한 뒤, 그 안에서 본문을 실행합니다. <code>return w * h</code>가 호출을 끝내고, 그 값 12가 호출 자리를 대신하므로 <code>a</code>는 ${aA}이(가) 됩니다. 그 뒤 프레임은 사라집니다. 두 번째 호출은 자기만의 새 프레임을 받고, <code>w</code>는 <code>a</code>의 값에 바인딩되어 ${aB}을(를) 줍니다.</p>
      <p>함수 덕분에 프로그램을 작은 조각으로 작성하고, 테스트하고, 읽을 수 있으며, 조각을 복사하지 않고 다시 쓸 수 있습니다. 이것이 <b>분해</b>입니다. 좋은 함수는 한 가지 일만 하고, 이름이 그 일을 말해 줍니다.</p>`,
    cam: cam('area'), lit: 'areaF', look: {}, scene: 'area',
    fig: "호출마다 프레임이 생긴다",
  },
  {
    kicker: '3.1', title: "매개변수와 인자", sub: "위치, 키워드, 기본값",
    body: `
      <p class="lede"><b>매개변수</b>는 함수 정의에 있는 이름이고, <b>인자</b>는 호출이 넘겨 주는 값입니다. 호출할 때마다 매개변수가 자기만의 프레임 안에서 인자에 바인딩됩니다.</p>
      ${pre(T.greet.code)}
      ${outPre(T.greet)}
      <p>인자는 <b>위치</b>에 따라 매개변수와 짝지어집니다. 첫 인자는 첫 매개변수에 대응합니다. <b>기본값</b>이 있는 매개변수(<code>greeting="Hello"</code>)는 생략할 수 있습니다. 첫 번째 호출은 인자를 하나만 넘기므로 <code>greeting</code>은 <code>"Hello"</code>입니다. <b>키워드 인자</b>는 매개변수 이름을 지정하므로 순서가 더 이상 중요하지 않습니다. 세 번째 호출은 <code>greeting</code>을 먼저 넘깁니다.</p>
      <p>기본값이 있는 매개변수는 없는 매개변수 뒤에 옵니다. 호출은 기본값이 없는 매개변수를 모두 채워야 합니다.</p>
      ${pre(T.missing.code)}
      ${outPre(T.missing)}
      <p>기본값은 호출할 때마다가 아니라 <code>def</code>가 실행될 때 한 번 계산됩니다. 숫자나 문자열에서는 문제가 없지만, 기본값이 리스트이면 모든 호출이 공유하는 리스트 하나가 됩니다. 그러니 <code>items=None</code>으로 쓰고 리스트는 함수 안에서 만드세요.</p>`,
    cam: cam('greet'), lit: 'greetF', look: {}, scene: 'greet',
    fig: "호출 세 번, 프레임 세 개",
  },
  {
    kicker: '3.2', title: "return과 print", sub: "값을 돌려주는 것과 보여 주는 것은 다르다",
    body: `
      <p class="lede"><code>print</code>는 콘솔에 값을 보여 줍니다. <code>return</code>은 함수를 호출한 코드에 값을 돌려줍니다. 셸에서는 둘 다 값이 나타나므로 헷갈리기 쉽습니다.</p>
      ${pre(T.ret.code)}
      ${outPre(T.ret)}
      <p><code>show(5)</code>는 10을 출력하지만 아무것도 반환하지 않으며, <code>return</code> 없이 끝나는 함수는 <code>None</code>을 반환합니다. 그래서 <code>a</code>는 ${val(T.ret, 'a')}이고, 마지막 줄이 그것을 출력합니다. <code>double(5)</code>는 아무것도 출력하지 않고 10을 반환하므로 <code>b</code>는 ${val(T.ret, 'b')}이며, 프로그램이 계속 쓸 수 있는 값입니다.</p>
      <p>결과를 반환하는 함수를 선호하세요. 반환된 값은 출력하고, 저장하고, 비교하고, 다른 함수에 넘길 수 있지만, 출력된 값은 읽을 수밖에 없습니다. <code>return</code>은 반복문 안에서도 호출을 즉시 끝내므로, 함수는 답을 알자마자 반환할 수 있습니다.</p>`,
    cam: cam('ret'), lit: 'retF', look: {}, scene: 'ret',
    fig: "print할까, return할까",
  },
  {
    kicker: '3.3', title: "지역 이름과 전역 이름", sub: "호출마다 자기 것이 있다",
    body: `
      <p class="lede">함수 안에서 대입한 이름은 <b>지역</b> 이름입니다. 그 호출의 프레임에 있고, 호출이 반환되면 사라집니다. 모든 함수 밖에서 대입한 이름은 <b>전역</b> 이름입니다.</p>
      ${pre(T.scope.code)}
      ${outPre(T.scope)}
      <p>그림에는 <code>count</code>가 두 개 있습니다. <code>bump</code> 안에서 <code>count = 99</code>를 대입하면 <code>bump</code>의 프레임에 새 지역 이름이 생기고, 전역 <code>count</code>는 그대로입니다. 그래서 프로그램은 ${scCount}과(와) ${scResult}을(를) 출력합니다.</p>
      <p>이름을 찾을 때 파이썬은 지역 프레임, 바깥 함수의 프레임들, 전역 이름, 그리고 <code>print</code>나 <code>len</code> 같은 내장 이름 순으로 찾습니다(“LEGB” 규칙). 그래서 함수는 대입하지 않은 전역 이름을 <i>읽을</i> 수 있습니다. 하지만 함수가 본문 어디에서든 어떤 이름에 대입하면, 그 이름은 함수 전체에서 지역 이름입니다.</p>
      ${pre(T.noglobal.code)}
      ${outPre(T.noglobal)}
      ${pre(T.glob.code)}
      ${outPre(T.glob)}
      <p><code>global total</code>은 <code>total</code>이 전역 이름을 뜻한다고 선언합니다. 동작하기는 하지만, 전역 이름을 바꾸는 함수는 인자를 받고 결과를 반환하는 함수보다 테스트하고 재사용하기 어렵습니다. 되도록 아껴 쓰세요.</p>`,
    cam: cam('scope'), lit: 'scopeF', look: {}, scene: 'scope',
    fig: "count라는 이름 두 개",
  },
  {
    kicker: '3.4', title: "객체 넘기기", sub: "매개변수는 호출한 쪽의 객체를 가리킨다",
    body: `
      <p class="lede">함수를 호출하면 각 매개변수가 인자가 가리키는 <i>같은 객체</i>에 바인딩됩니다. 아무것도 복사되지 않습니다. 그래서 받은 객체가 바뀔 수 있는 객체이면 함수가 그것을 바꿀 수 있습니다.</p>
      ${pre(T.mutate.code)}
      ${outPre(T.mutate)}
      <p><b>리스트</b>(4장)는 바뀔 수 있는 객체입니다. <code>add_item</code>에서 <code>items</code>와 <code>nums</code>는 리스트 하나를 가리키고, <code>items.append(4)</code>가 그것을 바꿉니다. 호출한 쪽에서 4가 보입니다.</p>
      <p><code>replace</code>는 다릅니다. <code>items = [0]</code>은 새 리스트를 만들고 지역 이름 <code>items</code>를 거기에 다시 바인딩합니다. 호출한 쪽의 리스트는 그대로이고, 새 리스트는 호출이 반환되면 사라집니다. 그림은 호출 프레임에서 나오는 두 화살표를 모두 보여 줍니다.</p>
      <p>파이썬은 모든 인자를 이렇게 넘깁니다(“객체 참조에 의한 전달”). 바뀔 수 없는 정수, 실수, 문자열, 튜플은 복사본을 넘기는 것처럼 보입니다. 리스트, 딕셔너리, 직접 만든 클래스의 객체는 함수가 바꾼 내용이 함수 밖에서도 보이는데, 유용하지만 의도하지 않았을 때는 버그의 원인이 됩니다.</p>`,
    cam: cam('mutate'), lit: 'mutateR', look: {}, scene: 'mutate',
    fig: "객체를 바꾸거나, 이름을 다시 바인딩하거나",
  },
  {
    kicker: '3.5', title: "호출 스택", sub: "함수가 함수를 호출하기",
    body: `
      <p class="lede">함수는 다른 함수를 호출할 수 있습니다. 호출한 쪽은 자기 프레임을 유지한 채, 자신이 한 호출이 반환될 때까지 기다립니다. 이렇게 기다리는 프레임들이 <b>호출 스택</b>을 이룹니다.</p>
      ${pre(T.stack.code)}
      ${outPre(T.stack)}
      <p>그림은 스택이 커졌다 줄어드는 모습을 보여 줍니다. <code>print(sum_sq(3, 4))</code>는 <code>sum_sq</code>를 호출하고, 그 프레임에는 <code>a</code>와 <code>b</code>가 있습니다. 이 함수가 <code>square(3)</code>을 호출하면 맨 위에 세 번째 프레임이 생기고, 그 호출은 ${sq3}을(를) 반환한 뒤 사라집니다. 이어서 <code>square(4)</code>가 새 프레임을 받아 ${sq4}을(를) 반환합니다. <code>sum_sq</code>는 둘을 더해 ${outLines(T.stack)[0]}을(를) 반환합니다.</p>
      <p>가장 깊을 때 스택에는 프레임이 ${maxDepth(T.stack)}개 있습니다. 전역 프레임, <code>sum_sq</code>, <code>square</code>입니다. 실행 중인 것은 맨 위 프레임뿐입니다. 트레이스백(1.1쪽)은 이 스택을 전역 프레임부터 오류가 난 호출까지 차례로 출력한 것입니다.</p>`,
    cam: cam('stack'), lit: 'stackF', look: {}, scene: 'stack',
    fig: "스택 위의 프레임",
  },
  {
    kicker: '3.6', title: "재귀", sub: "자기 자신을 호출하는 함수",
    body: `
      <p class="lede"><b>재귀</b> 함수는 문제를 더 작게 만든 버전에 대해 자기 자신을 호출합니다. 호출이 멈추려면 바로 답할 수 있을 만큼 작은 <b>기저 조건</b>이 필요합니다.</p>
      ${pre(T.fact.code)}
      ${outPre(T.fact)}
      <p><i>n</i>!(<i>n</i> 팩토리얼)은 1 × 2 × … × <i>n</i>이고, <i>n</i>! = <i>n</i> × (<i>n</i> − 1)!입니다. 그림은 <code>fact(3)</code>을 실행합니다. 아직 답할 수 없습니다. <code>fact(2)</code>가 필요하고, 그것은 기저 조건인 <code>fact(1)</code>이 필요하며, 이 호출은 1을 반환합니다. 기다리는 호출마다 자기만의 <code>n</code>이 있는 프레임이 따로 있어서, <code>fact</code>의 프레임 ${maxDepth(T.fact) - 1}개가 스택에 동시에 있습니다.</p>
      <p>그다음 반환이 풀려 나옵니다. <code>fact(1)</code>은 ${returns(T.fact, 'fact')[0]}, <code>fact(2)</code>는 2 × 1 = ${returns(T.fact, 'fact')[1]}, <code>fact(3)</code>은 3 × 2 = ${outLines(T.fact)[0]}을(를) 줍니다.</p>
      ${pre(T.deep.code)}
      ${outPre(T.deep)}
      <p>기저 조건이 없으면 호출이 멈추지 않습니다. 파이썬은 기본적으로 스택에 프레임을 ${limit}개까지 허용하고(<code>sys.getrecursionlimit()</code>), 그 이상이면 <code>${T.deep.err.type}</code>를 일으킵니다. 모든 재귀 함수는 반복문으로도 쓸 수 있습니다. 재귀는 문제 자체가 더 작은 같은 문제로 이루어져 있을 때(리스트의 반쪽을 정렬하는 경우처럼, 7장) 가장 분명합니다.</p>`,
    cam: cam('fact', -0.5, 0.2), lit: 'factF', look: {}, scene: 'fact',
    fig: "세 프레임 깊이의 fact(3)",
  },
  {
    kicker: '3.7', title: "값으로서의 함수", sub: "그리고 테스트하기",
    body: `
      <p class="lede">함수도 다른 것과 마찬가지로 객체입니다. 이름이 그것을 가리키고, 다른 함수에 넘기거나, 저장하거나, 반환할 수 있습니다. 괄호가 없으면 <code>inc</code>는 함수 자체이고, 괄호를 붙인 <code>inc(5)</code>는 그것을 호출합니다.</p>
      ${pre(T.higher.code)}
      ${outPre(T.higher)}
      <p><code>apply_twice</code>는 함수 <code>f</code>를 받아 두 번 호출합니다. <code>inc</code>로는 2를 더해 ${outLines(T.higher)[0]}을(를) 주고, 내장 함수 <code>abs</code>로는 ${outLines(T.higher)[1]}을(를) 줍니다. 그림은 <code>f</code>가 <code>inc</code>와 같은 함수 객체를 가리키는 것을 보여 줍니다.</p>
      <p><code>def</code> 줄 바로 아래의 문자열은 <b>독스트링</b>입니다. 함수가 하는 일을 설명하며, <code>help(apply_twice)</code>가 그것을 보여 줍니다.</p>
      <p><code>assert</code>는 조건을 검사하고, 거짓이면 <code>AssertionError</code>를 일으킵니다. 답을 아는 입력에 대한 assert 몇 개가 가장 간단한 <b>테스트</b>입니다. 마지막 줄은 조용히 통과합니다. 틀린 함수는 크게 실패합니다.</p>
      ${pre(T.failing.code)}
      ${outPre(T.failing)}
      <p>평범한 경우와 경계 경우를 테스트하세요. 0, 빈 값, 항목 하나, 음수 같은 경우입니다.</p>`,
    cam: cam('higher'), lit: 'higherR', look: {}, scene: 'higher',
    fig: "인자로 넘긴 함수",
  },
];

export const PLATES = M.SCENES.reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {});
