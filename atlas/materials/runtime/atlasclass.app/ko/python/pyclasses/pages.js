// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { pre, outPre, outLines, memPlates } from '../run.js';

const cam = (scene, dx = -0.2, dy = 0.6, dist = 30, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const [aBal, bBal] = outLines(T.account)[0].split(' ');
const [ptStr, ptEq, ptIs] = outLines(T.point)[0].match(/^(\(.*\)) (\w+) (\w+)$/).slice(1);
const [dA, dB, dC] = outLines(T.dogs)[0].split(' ');
const [ty0, ty1, ty2, ln] = outLines(T.objects)[0].split(' ');
const fin = outLines(T.finally), mro = outLines(T.mro)[0].split(' ');

export const PAGES = [
  {
    kicker: "6단원", title: "클래스와 예외", sub: "나만의 타입 만들기",
    body: `
      <p class="lede"><b>클래스</b>는 새로운 종류의 객체를 정의합니다. 각 객체가 어떤 데이터를 담고 무엇을 할 수 있는지를 정합니다. 클래스로 만든 각 객체는 <b>인스턴스</b>이며, 자기만의 <b>속성</b>을 가집니다.</p>
      ${pre(T.account.code)}
      ${outPre(T.account)}
      <p><code>Account("Ada")</code>는 비어 있는 새 Account 객체를 만들고 그 객체에 대해 <code>__init__</code> 메서드를 호출합니다. 이때 <code>self</code>는 새 객체를, <code>owner</code>는 "Ada"를 가리킵니다. <code>self.owner = owner</code>는 그 객체에 속성을 저장합니다. 그림은 각 객체를 속성을 담은 판으로 그립니다.</p>
      <p><code>a</code>와 <code>b</code>는 같은 클래스의 서로 다른 객체이므로, <code>a.deposit(50)</code>은 <code>a</code>의 balance만 바꿉니다. 프로그램은 ${aBal}과(와) ${bBal}을(를) 출력합니다.</p>
      <p>클래스는 데이터와 그 데이터를 다루는 함수(<b>메서드</b>)를 하나로 묶습니다. 그래서 Account를 쓰는 코드는 <code>deposit</code>을 호출할 뿐, balance가 어떻게 저장되는지 알 필요가 없습니다. 이것이 <b>캡슐화</b>이며, <b>객체 지향 프로그래밍</b>의 출발점입니다.</p>`,
    cam: cam('account'), lit: 'accountH', look: {}, scene: 'account',
    fig: "계좌 두 개, 클래스 하나",
  },
  {
    kicker: '6.1', title: "self와 메서드", sub: "메서드가 다루는 객체",
    body: `
      <p class="lede"><b>메서드</b>는 클래스 안에 정의된 함수입니다. 객체에 대해 <code>c.tick()</code>처럼 호출하면 그 객체가 첫 번째 매개변수로 전달되며, 관례상 이름은 <code>self</code>입니다.</p>
      ${pre(T.counter.code)}
      ${outPre(T.counter)}
      <p><code>c.tick()</code>과 <code>Counter.tick(c)</code>는 같은 호출입니다. 파이썬은 <code>c</code>의 클래스에서 <code>tick</code>을 찾아 <code>c</code>를 <code>self</code>로 전달합니다. 그림은 호출의 프레임과, <code>self</code>에서 객체로 향하는 화살표를 보여 주므로 <code>self.n += 1</code>은 <code>c</code>의 속성을 바꿉니다. 두 번 호출하면 ${outLines(T.counter)[0]}이(가) 됩니다.</p>
      ${pre(T.noself.code)}
      ${outPre(T.noself)}
      <p>메서드의 매개변수에서 <code>self</code>를 빼먹는 것은 흔한 오류입니다. 호출은 여전히 객체를 전달하지만 그것을 받을 곳이 없습니다. 메서드 안에서 객체의 속성과 다른 메서드에는 <code>self</code>를 통해 접근합니다. 그냥 <code>n</code>이라고 쓰면 지역 이름이 됩니다.</p>`,
    cam: cam('counter'), lit: 'counterF', look: {}, scene: 'counter',
    fig: "self는 그 객체이다",
  },
  {
    kicker: '6.2', title: "특수 메서드", sub: "객체를 출력하고 비교하기",
    body: `
      <p class="lede">이름이 밑줄 두 개로 시작하고 끝나는 메서드는 <b>특수 메서드</b>(“던더” 메서드)입니다. 파이썬이 알아서 호출해 줍니다. 객체가 만들어질 때는 <code>__init__</code>, 출력할 때는 <code>__str__</code>, <code>==</code>에는 <code>__eq__</code>를 호출합니다.</p>
      ${pre(T.point.code)}
      ${outPre(T.point)}
      <p><code>print(p)</code>는 <code>p.__str__()</code>을 호출하여 ${ptStr}을(를) 출력합니다. <code>p == q</code>는 <code>p.__eq__(q)</code>를 호출하여 좌표를 비교하므로 ${ptEq}입니다. 하지만 <code>p is q</code>는 ${ptIs}입니다. 그림에서 두 객체는 값은 같지만 같은 객체는 아닙니다.</p>
      ${pre(T.repr.code)}
      ${outPre(T.repr)}
      <p><code>__eq__</code>가 없으면 <code>==</code>는 <code>is</code>로 대신 비교하므로, 겉보기에 같은 두 객체도 False로 비교됩니다. <code>__str__</code>이 없으면 객체는 <code>&lt;__main__.Plain object at 0x…&gt;</code>처럼 출력됩니다. 그 밖에도 <code>len()</code>에 쓰이는 <code>__len__</code>, <code>&lt;</code>(그래서 정렬에도)에 쓰이는 <code>__lt__</code>, <code>+</code>에 쓰이는 <code>__add__</code> 등이 있습니다.</p>`,
    cam: cam('point'), lit: 'pointH', look: {}, scene: 'point',
    fig: "같지만 같은 객체는 아니다",
  },
  {
    kicker: '6.3', title: "클래스 속성과 인스턴스 속성", sub: "공유되거나, 각자 따로 갖거나",
    body: `
      <p class="lede">메서드 밖, 클래스 본문에서 대입한 이름은 모든 인스턴스가 공유하는 <b>클래스 속성</b>입니다. <code>self</code>를 통해 설정한 속성은 <b>인스턴스 속성</b>이며, 객체마다 하나씩 따로 있습니다.</p>
      ${pre(T.dogs.code)}
      ${outPre(T.dogs)}
      <p><code>a.kind</code>를 찾을 때는 먼저 <code>a</code> 자신의 속성을 확인합니다. <code>kind</code>가 없으면 클래스로 넘어가 ${dA}을(를) 찾습니다. <code>b.kind = "robot"</code>은 클래스를 바꾸지 않고, <code>b</code>에 자기만의 인스턴스 속성을 만들어 클래스의 속성을 가립니다. 그래서 <code>b.kind</code>는 ${dB}이고, <code>Dog.kind</code>는 여전히 ${dC}입니다. 그림은 클래스와 그 속성을 두 강아지 위쪽에 그립니다.</p>
      <p>모든 인스턴스가 공유하는 상수에는 클래스 속성을 쓰세요. 리스트인 클래스 속성도 공유되므로, 여기에 <code>self.items.append(x)</code>를 하면 모든 인스턴스의 리스트가 바뀝니다. 각 인스턴스에는 <code>__init__</code>에서 자기만의 리스트를 주세요.</p>`,
    cam: cam('dogs'), lit: 'dogsH', look: {}, scene: 'dogs',
    fig: "클래스와 강아지 두 마리",
  },
  {
    kicker: '6.4', title: "상속", sub: "다른 클래스를 바탕으로 만든 클래스",
    body: `
      <p class="lede">클래스는 다른 클래스를 <b>상속</b>할 수 있습니다. <code>class Square(Shape)</code>는 Shape의 모든 메서드를 물려받고, 자기만의 메서드를 더하거나 새 버전으로 <b>오버라이드</b>(재정의)할 수 있습니다.</p>
      ${pre(T.shapes.code)}
      ${outPre(T.shapes)}
      <p><code>Square.__init__</code>은 <code>super().__init__("square")</code>를 호출해 같은 객체에 Shape의 초기 설정을 실행한 다음 <code>side</code>를 더합니다. 그림은 그 순간을 보여 줍니다. 스택에 <code>__init__</code> 프레임이 둘 있고, 둘 다 <code>self</code>가 새 객체 하나를 가리킵니다.</p>
      <p><code>s.describe()</code>는 Square에 없으므로 파이썬은 Shape에서 찾습니다. 그 안의 <code>self.area()</code>는 객체의 클래스인 Square부터 다시 <code>area</code>를 찾아 오버라이드한 것을 만나 ${outLines(T.shapes)[0]}을(를) 얻습니다. Shape의 메서드가 도형 종류마다 알맞은 버전을 호출하는 것을 <b>다형성</b>이라고 합니다.</p>
      ${pre(T.mro.code)}
      ${outPre(T.mro)}
      <p>B가 A를 상속하면 B 객체는 A이기도 합니다. <code>isinstance(B(), A)</code>는 ${mro[1]}이고, 반대는 ${mro[3]}입니다. 상속은 “~는 ~이다(is a)” 관계에 쓰세요. “~를 가진다(has a)” 관계(자동차는 엔진을 가진다)에서는 다른 객체를 속성으로 저장하세요.</p>`,
    cam: cam('shapes', 0, 0.1, 31), lit: 'shapesF', look: {}, scene: 'shapes',
    fig: "같은 객체에 대한 super().__init__",
  },
  {
    kicker: '6.5', title: "예외 처리", sub: "try와 except",
    body: `
      <p class="lede">실행 중에 생긴 오류는 <b>예외</b>를 일으키고, 누군가 잡지 않으면 프로그램이 끝납니다. 실패할 수 있는 코드는 <code>try</code> 블록에 넣고, 그 종류의 예외가 일어나면 해당 <code>except</code> 블록이 실행됩니다.</p>
      ${pre(T.catch.code)}
      ${outPre(T.catch)}
      <p><code>int("x")</code>는 <code>ValueError</code>를 일으킵니다. <code>try</code> 블록의 나머지는 건너뛰고, 맞는 <code>except</code>가 실행되며, 반복문은 계속됩니다. 그래서 합계는 ${outLines(T.catch).at(-1)}입니다. 그림에서 밝게 표시된 줄은 실패한 줄에서 곧바로 <code>except</code>로 건너뜁니다.</p>
      ${pre(T.finally.code)}
      ${outPre(T.finally)}
      <p><code>finally</code> 블록은 <code>try</code>가 반환하는 경우에도 항상 실행됩니다. 각 호출은 값이 돌아오기 전에 “checked”를 출력하므로, 두 줄 모두 ${fin.at(-1)}보다 먼저 나옵니다. (except 뒤에 오는 <code>else</code> 블록은 아무 예외도 일어나지 않았을 때만 실행됩니다.)</p>
      ${pre(T.uncaught.code)}
      ${outPre(T.uncaught)}
      <p>예상할 수 있고 처리할 수 있는 예외만 이름을 지정해서 잡으세요. 여기서 오류는 <code>IndexError</code>인데 <code>except KeyError</code>는 이것과 맞지 않으므로 잡히지 않습니다. 이름 없는 <code>except:</code>는 진짜 버그까지 숨길 수 있습니다.</p>`,
    cam: cam('catch'), lit: 'catchC', look: {}, scene: 'catch',
    fig: "실패한 부분 건너뛰기",
  },
  {
    kicker: '6.6', title: "예외 일으키기", sub: "잘못된 입력 거부하기",
    body: `
      <p class="lede">직접 작성한 코드도 <code>raise</code>로 오류를 알릴 수 있습니다. 예외 타입과 메시지를 줍니다. <code>return</code>처럼 함수를 즉시 끝내지만, 호출한 쪽은 값 대신 예외를 받습니다.</p>
      ${pre(T.raise.code)}
      ${outPre(T.raise)}
      <p>첫 번째 호출은 7을 반환합니다. 두 번째는 잔액보다 많이 요구하므로 <code>withdraw</code>가 <code>ValueError</code>를 일으킵니다. 그 프레임은 사라지고, <code>left</code>에 대한 대입은 일어나지 않으며, 호출한 쪽의 <code>except</code>가 예외를 잡습니다. <code>as e</code>는 예외를 이름에 바인딩하고, 그것을 출력하면 메시지가 나옵니다. <code>left</code>는 여전히 ${outLines(T.raise).at(-1)}입니다.</p>
      <p>−1 같은 특수한 값을 반환하는 것보다 예외를 일으키는 편이 낫습니다. 호출하는 쪽이 그 값을 확인하는 것을 잊을 수 있기 때문입니다. 알맞은 타입을 고르세요. 잘못된 값에는 <code>ValueError</code>, 잘못된 타입에는 <code>TypeError</code>입니다. 프로그램은 <code>Exception</code>을 상속하는 클래스로 자기만의 예외를 정의할 수도 있습니다.</p>`,
    cam: cam('raise'), lit: 'raiseF', look: {}, scene: 'raise',
    fig: "호출한 쪽에서 잡은 예외",
  },
  {
    kicker: '6.7', title: "모든 것은 객체다", sub: "함수와 클래스도 포함해서",
    body: `
      <p class="lede">파이썬에서는 모든 값이 타입을 가진 객체입니다. 정수와 문자열은 물론 함수와 클래스도 그렇습니다. 그래서 이름에서 객체로 향하는 화살표라는 그림 하나로 이 책의 모든 프로그램을 설명할 수 있었습니다.</p>
      ${pre(T.objects.code)}
      ${outPre(T.objects)}
      <p><code>p</code>의 타입은 클래스 ${ty0}입니다. 객체를 만든 뒤에도 속성을 추가할 수 있습니다. 여기서 <code>p.name</code>이 그렇습니다(가능하지만 모든 속성을 <code>__init__</code>에서 설정하는 편이 더 분명합니다). <code>f = len</code>은 내장 함수에 다른 이름을 하나 붙이며, 그 타입은 ${ty1}입니다. <code>f(p.name)</code>은 그것을 호출해 ${ln}을(를) 얻습니다. 클래스 <code>Pet</code> 자체도 타입이 ${ty2}인 객체입니다.</p>
      ${pre(T.attrs.code)}
      ${outPre(T.attrs)}
      <p>정수에도 메서드가 있습니다. <code>dir(x)</code>는 객체의 속성을 나열하고 <code>help(x)</code>는 그 설명을 보여 줍니다. 낯선 객체로 무엇을 할 수 있는지 알아내는 가장 빠른 방법입니다.</p>`,
    cam: cam('objects'), lit: 'objectsH', look: {}, scene: 'objects',
    fig: "객체, 함수, 클래스",
  },
];

export const PLATES = M.SCENES.reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {});
