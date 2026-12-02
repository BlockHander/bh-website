// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { code, pre, outPre, tbl, outLines, memPlates, valueOf } from '../run.js';

const cam = (scene, dx = 0, dy = 0.5, dist = 29, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const val = (t, n) => valueOf(t.steps.at(-1), n);
// xs after each line of the methods program, read off the trace (a step holds the values after its line ran)
const mSteps = T.methods.steps;
const methodRows = T.methods.code.slice(1, -1).map((l, i) => [code(l), code(valueOf(mSteps[i + 1], 'xs'))]);
// best after each pass of the max loop: the values best took
const bests = [...new Set(T.maxloop.steps.map(s => valueOf(s, 'best')).filter(v => v !== undefined))];
const lo = outLines(T.listops), so = outLines(T.sortnone), sg = outLines(T.single);
const [fnd, cnt] = outLines(T.strmeth)[2].split(' ');
const sl = i => `${code(M.SLICES[i].text)} is ${code(outLines(T.slices)[i])}`;

export const PAGES = [
  {
    kicker: "4장", title: "리스트, 튜플, 문자열", sub: "시퀀스, 그리고 한 리스트를 가리키는 두 이름",
    body: `
      <p class="lede"><b>리스트</b>는 값의 시퀀스를 순서대로 담으며 대괄호로 씁니다. 정수나 문자열과 달리 리스트는 <b>바뀔</b> 수 있습니다. 항목을 추가하고, 삭제하고, 바꿔도 여전히 같은 리스트입니다.</p>
      ${pre(T.alias.code)}
      ${outPre(T.alias)}
      <p><code>b = a</code>는 리스트를 복사하지 않습니다. <code>b</code>가 <code>a</code>와 같은 리스트 객체를 가리키게 할 뿐이므로, <code>b.append(4)</code>는 두 이름이 함께 보는 리스트 하나를 바꿉니다. 그림은 그 리스트로 향하는 화살표 두 개를 그립니다. 한 객체를 가리키는 두 이름은 <b>별칭</b>(alias)입니다.</p>
      <p><code>a[:]</code>는 리스트 전체의 슬라이스(4.1쪽)로, 같은 항목으로 새 리스트를 만듭니다. <code>c</code>는 그 복사본을 가리키므로 거기에 5를 추가해도 <code>a</code>는 그대로입니다. <code>list(a)</code>와 <code>a.copy()</code>도 같은 종류의 복사본을 만듭니다.</p>
      <p><b>튜플</b>(4.4쪽)은 바뀔 수 없는 시퀀스이고, <b>문자열</b>은 역시 바뀔 수 없는 문자의 시퀀스입니다. 세 가지 모두 인덱싱, 슬라이싱, <code>len</code>, <code>in</code>, <code>for</code>를 공유합니다.</p>`,
    cam: cam('alias'), lit: 'aliasR', look: {}, scene: 'alias',
    fig: "이름 두 개, 리스트 하나",
  },
  {
    kicker: '4.1', title: "인덱싱과 슬라이싱", sub: "0부터 세는 위치, 그 사이의 창",
    body: `
      <p class="lede">각 항목에는 0부터 센 위치인 <b>인덱스</b>가 있습니다. <code>nums[0]</code>은 첫 번째 항목이고 <code>nums[len(nums) - 1]</code>은 마지막 항목입니다. 음수 인덱스는 끝에서부터 세므로 <code>nums[-1]</code>도 마지막 항목입니다.</p>
      ${pre(T.slices.code)}
      ${outPre(T.slices)}
      <p><b>슬라이스</b> <code>nums[start:stop]</code>는 인덱스 <code>start</code>부터 <code>stop</code> 직전까지의 항목으로 된 새 리스트이며, <code>range</code>와 같습니다. 인덱스를 항목 사이의 울타리 기둥이라고 떠올려 보세요. 그림은 기둥을 파란색으로 그리고, 슬라이스는 그 사이에 놓인 것을 가져갑니다. 그래서 ${sl(0)}, 항목 ${M.SLICES[0].idx.length}개입니다.</p>
      ${tbl(['slice', 'takes'], [["<code>s[:stop]</code>", "처음부터"], ["<code>s[start:]</code>", "끝까지"], ["<code>s[-k:]</code>", "마지막 k개 항목"], ["<code>s[::step]</code>", "step번째마다 하나씩"], ["<code>s[::-1]</code>", "모든 항목을 거꾸로"]])}
      <p>세 번째 숫자는 <b>증가량</b>(step)입니다. ${sl(4)}. 증가량이 음수이면 슬라이스는 거꾸로 가며 ${code('nums[::-1]')}은(는) 뒤집은 리스트입니다. 그림은 슬라이스가 가져가는 순서대로 항목에 번호를 붙입니다.</p>
      ${pre(T.oob.code)}
      ${outPre(T.oob)}
      <p>슬라이스는 범위를 리스트 안으로 잘라 내므로, ${code('nums[1:10]')}은(는) 그냥 끝에서 멈춥니다. 끝을 넘는 인덱스는 오류입니다. 항목이 3개인 리스트의 인덱스는 0, 1, 2입니다.</p>`,
    cam: cam('slices', 0, 0.3), lit: 'list', look: {}, scene: 'slices',
    fig: "울타리 기둥 사이의 슬라이스",
  },
  {
    kicker: '4.2', title: "리스트 바꾸기", sub: "리스트를 그 자리에서 바꾸는 메서드",
    body: `
      <p class="lede"><b>메서드</b>는 객체에 속한 함수로, <code>xs.append(5)</code>처럼 점을 붙여 호출합니다. 리스트의 메서드는 그 리스트를 <b>그 자리에서</b> 바꿉니다. 새 리스트는 만들어지지 않습니다.</p>
      ${pre(T.methods.code)}
      ${outPre(T.methods)}
      ${tbl(['line', "이후의 xs"], methodRows)}
      <p><code>append</code>는 끝에 추가하고, <code>insert(i, x)</code>는 인덱스 i에 넣으면서 나머지를 한 칸씩 밉니다. 인덱스에 대입하면 항목 하나가 바뀝니다. <code>pop()</code>은 마지막 항목을 삭제하고 그것을 반환하므로 <code>last</code>는 ${val(T.methods, 'last')}입니다. <code>remove(x)</code>는 x와 같은 첫 항목을 삭제합니다. <code>sort()</code>는 항목을 순서대로 놓습니다.</p>
      ${pre(T.sortnone.code)}
      ${outPre(T.sortnone)}
      <p>리스트를 바꾸는 메서드는 <code>None</code>을 반환하므로 <code>print(ys.sort())</code>는 ${so[0]}을(를) 출력하고, <code>ys = ys.sort()</code>는 리스트를 잃어버리게 됩니다. 내장 <code>sorted</code>는 인자를 그대로 두고 정렬된 새 리스트를 반환합니다.</p>
      ${pre(T.listops.code)}
      ${outPre(T.listops)}
      <p><code>len</code>, <code>in</code>, <code>sum</code>, <code>min</code>, <code>max</code>는 숫자 리스트라면 무엇에든 쓸 수 있습니다. <code>+</code>와 <code>*</code>는 새 리스트를 만들고, <code>index(x)</code>는 x가 처음 있는 위치를 찾습니다.</p>`,
    cam: cam('methods'), lit: 'methodsH', look: {}, scene: 'methods',
    fig: "한 리스트, 그 자리에서 바뀜",
  },
  {
    kicker: '4.3', title: "리스트 반복하기", sub: "항목을 차례로",
    body: `
      <p class="lede"><code>for t in temps</code>는 <code>t</code>를 리스트의 각 항목에 순서대로 바인딩합니다. 누적 변수(2.5쪽)를 쓰면 반복문으로 합계, 개수, 가장 큰 값을 구할 수 있습니다.</p>
      ${pre(T.maxloop.code)}
      ${outPre(T.maxloop)}
      <p><code>best</code>는 첫 번째 항목 ${bests[0]}에서 시작합니다. 패스마다 다음 온도를 지금까지의 최고와 비교해 더 큰 쪽을 남기며, <code>best</code>는 ${bests.join(', then ')}으로 바뀝니다. 내장 <code>max(temps)</code>도 같은 답을 주는데, 반복문은 그 동작 원리입니다.</p>
      <p><code>best</code>를 0이 아니라 첫 번째 항목에서 시작하면 음수로 된 리스트에서도 반복문이 맞게 동작합니다.</p>
      ${pre(T.enum.code)}
      ${outPre(T.enum)}
      <p><code>enumerate</code>는 위치도 필요할 때 각 항목과 그 인덱스를 함께 줍니다. 리스트의 항목을 바꾸려면 인덱스를 따라 <code>for i in range(len(xs))</code>로 반복하며 <code>xs[i]</code>에 대입하세요. 반복 변수에 대입하면 그 이름만 다시 바인딩될 뿐입니다.</p>`,
    cam: cam('maxloop'), lit: 'maxloopF', look: {}, scene: 'maxloop',
    fig: "지금까지 가장 큰 값",
  },
  {
    kicker: '4.4', title: "튜플", sub: "고정된 시퀀스와 언패킹",
    body: `
      <p class="lede"><b>튜플</b>은 괄호로 쓰는 시퀀스로, 한 번 만들면 바뀔 수 없습니다. 점의 두 좌표처럼 함께 속하는 값에 알맞습니다.</p>
      ${pre(T.tuples.code)}
      ${outPre(T.tuples)}
      <p><b>언패킹</b>은 시퀀스의 항목을 여러 이름에 한꺼번에 대입합니다. <code>x, y = point</code>는 x에 ${val(T.tuples, 'x')}, y에 ${val(T.tuples, 'y')}을(를) 줍니다. <code>a, b = b, a</code>의 오른쪽은 어느 이름도 바뀌기 전에 만들어진 튜플이므로 임시 이름 없이 두 값을 맞바꿉니다. 마지막 줄은 튜플을 바꾸려다 실패합니다.</p>
      ${pre(T.single.code)}
      ${outPre(T.single)}
      <p>튜플을 만드는 것은 괄호가 아니라 쉼표입니다. <code>(5)</code>는 그냥 5이고, 항목이 하나인 튜플은 <code>(5,)</code>입니다. 문자열도 시퀀스이므로 <code>len</code>, <code>in</code>, 슬라이싱을 쓸 수 있습니다. <code>"Ada"[::-1]</code>은 ${code(sg[1].split(' ')[2])}입니다.</p>
      <p>튜플은 바뀔 수 없으므로 딕셔너리의 키가 될 수 있고(5장), 함수는 <code>return lo, hi</code>처럼 튜플을 반환해 값을 여러 개 돌려줄 수 있습니다.</p>`,
    cam: cam('tuples'), lit: 'tuplesH', look: {}, scene: 'tuples',
    fig: "언패킹된 튜플",
  },
  {
    kicker: '4.5', title: "String 메서드", sub: "각각 새 문자열을 만든다",
    body: `
      <p class="lede">문자열은 바뀔 수 없으므로 문자열 메서드는 그 문자열을 바꾸지 않고 새 문자열을 반환합니다. 메서드는 이어 붙일 수 있고, 각각 앞 메서드의 결과에 작용합니다.</p>
      ${pre(T.strmeth.code)}
      ${outPre(T.strmeth)}
      <p><code>strip()</code>은 양 끝의 공백을 없앱니다. <code>split(",")</code>는 쉼표마다 문자열을 잘라 문자열의 리스트를 만들고, <code>" ".join(...)</code>은 반대로 문자열 리스트를 사이에 공백을 넣어 이어 붙입니다. <code>line</code> 자체는 바뀌지 않으며, 그림은 그것을 그대로 두고 각 메서드의 결과를 새 객체로 보여 줍니다.</p>
      ${tbl(['method', 'returns'], [["<code>s.upper()</code>, <code>s.lower()</code>", "문자열을 대문자 또는 소문자로"], ["<code>s.strip()</code>", "양 끝의 공백을 뺀 문자열"], ["<code>s.split(sep)</code>", "각 sep 사이의 부분들로 된 리스트"], ["<code>sep.join(parts)</code>", "부분들을 sep으로 이어 붙인 문자열"], ["<code>s.replace(a, b)</code>", "모든 a를 b로 바꾼 문자열"], ["<code>s.find(t)</code>", "t가 처음 시작하는 인덱스, 없으면 −1"], ["<code>s.count(t)</code>", "t가 나타나는 횟수"]])}
      <p><code>clean.find("Love")</code>는 ${fnd}입니다. “Love”는 인덱스 ${fnd}에서 시작합니다. “Ada”의 대문자 A는 소문자 a와 다른 문자이므로 <code>count("a")</code>는 ${cnt}입니다.</p>`,
    cam: cam('strmeth'), lit: 'strmethH', look: {}, scene: 'strmeth',
    fig: "새 문자열을 하나씩",
  },
  {
    kicker: '4.6', title: "리스트 컴프리헨션", sub: "식 하나로 만드는 리스트",
    body: `
      <p class="lede"><b>리스트 컴프리헨션</b>은 반복문으로 리스트를 한 줄에 만듭니다. <code>[expression for name in sequence if condition]</code> 형태입니다.</p>
      ${pre(T.comp.code)}
      ${outPre(T.comp)}
      <p><code>evens</code>는 <code>nums</code>의 <code>n</code> 중 <code>n % 2 == 0</code>인 것만 남겨 ${outLines(T.comp)[0]}이(가) 됩니다. <code>squares</code>에는 조건이 없고 각 값을 변환합니다. 첫 번째 컴프리헨션은 다음 반복문과 같은 일을 합니다.</p>
      ${pre(["evens = []", "for n in nums:", "    if n % 2 == 0:", '        evens.append(n)'])}
      <p>각 항목이 식 하나로 만들어질 때 컴프리헨션을 쓰세요. 본문에 여러 단계가 필요하면 반복문이 더 분명합니다.</p>`,
    cam: cam('comp'), lit: 'compH', look: {}, scene: 'comp',
    fig: "거르고, 변환하기",
  },
  {
    kicker: '4.7', title: "리스트의 리스트", sub: "격자, 그리고 공유되는 행",
    body: `
      <p class="lede">리스트는 리스트를 담을 수 있습니다. 행으로 된 격자는 행 리스트의 리스트이고, <code>grid[r][c]</code>는 r행의 c열 항목입니다.</p>
      ${pre(T.grid.code)}
      ${outPre(T.grid)}
      <p>컴프리헨션은 행마다 <code>[0] * 3</code>을 한 번씩 실행하므로, <code>grid</code>에는 서로 다른 행 리스트가 두 개 있고 <code>grid[0][1] = 5</code>는 첫 번째 행만 바꿉니다.</p>
      <p><code>[[0] * 3] * 2</code>는 다릅니다. 행을 하나 만들고 그 <i>참조</i>를 되풀이합니다. <code>bad</code>의 두 칸은 같은 리스트를 가리키므로(그림의 두 화살표가 만납니다) <code>bad[0][1]</code>을 설정하면 “두 행” 모두 바뀝니다. 이 장의 첫 쪽에서 본 별칭 문제가 다시 나타난 것입니다.</p>
      <p>격자를 반복하려면 반복문을 중첩하세요. <code>for row in grid:</code> 안에 <code>for x in row:</code>를 씁니다.</p>`,
    cam: cam('grid', -0.6, 0.8, 30), lit: 'gridR', look: {}, scene: 'grid',
    fig: "두 개의 행, 또는 한 행을 두 번",
  },
];

const sa = s => M.sliceAt(M.U(s, 'slices'));
export const PLATES = {
  ...M.MEM.reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {}),
  list: { text: "리스트 nums: 항목 여섯 개. 각각 0부터 센 인덱스(아래)나 음수 인덱스로 끝에서부터 센 위치(그 아래)가 있다. 슬라이스가 가져가는 항목은 올라오며, 가져가는 순서대로 번호가 붙는다.", facts: s => [['slice', sa(s).S.text], ['indices', sa(s).S.idx.join(', ')], ['result', `[${sa(s).S.vals.join(', ')}]`]] },
  posts: { text: "start와 stop은 울타리 기둥처럼 항목 사이에 놓인다. 슬라이스는 그 사이의 모든 것을 가져가므로 항목이 stop − start개이다.", facts: s => sa(s).S.c === 1 ? [['start', sa(s).S.idx[0]], ['stop', sa(s).S.idx.at(-1) + 1], ['items', sa(s).S.idx.length]] : [['step', sa(s).S.c], ['note', "step이 있으면 항목에 대신 번호가 붙는다"]] },
};
