// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { code, pre, outPre, tbl, outLines, memPlates, valueOf } from '../run.js';

const cam = (scene, dx = 0, dy = 0.5, dist = 29, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const val = (t, n) => valueOf(t.steps.at(-1), n);
// counts after each pass of the word loop
const countRows = T.count.steps.filter(s => s.line === 3).map(s => [code(valueOf(s, 'w')), code(valueOf(s, 'counts'))]);
const [h12, h20, hm3] = outLines(T.hashes)[0].split(' '), mods = outLines(T.hashes)[1].split(' ');
const opsAfter = i => valueOf(T.ops.steps[i], 'ages');
const [fileTotal] = outLines(T.files);
const totals = [...new Set(T.files.steps.map(s => valueOf(s, 'total')))];
const so = outLines(T.setops);
const [, recAvg] = outLines(T.records)[0].split(' ');

export const PAGES = [
  {
    kicker: "5장", title: "딕셔너리, 집합, 파일", sub: "키로 값 찾아보기",
    body: `
      <p class="lede"><b>딕셔너리</b>(<code>dict</code>)는 <b>키–값 쌍</b>을 저장합니다. 키를 주면 값을 돌려줍니다. 리스트는 위치로 찾지만, 딕셔너리는 단어처럼 키가 될 수 있는 것이면 무엇으로든 찾습니다.</p>
      ${pre(T.count.code)}
      ${outPre(T.count)}
      <p>단어 세기가 대표적인 쓰임입니다. <code>counts.get(w, 0)</code>은 <code>w</code>를 찾아, 아직 없으면 0을 줍니다. <code>counts[w] = … + 1</code>은 그 키로 새 개수를 저장합니다. 그림은 패스마다 딕셔너리가 커지는 모습을 보여 줍니다.</p>
      ${tbl(['w', "이후의 counts"], countRows)}
      <p>두 번째 <code>"the"</code>는 이미 있는 키를 찾으므로 새 쌍을 만들지 않고 개수만 2로 올라갑니다. 딕셔너리의 키는 중복되지 않습니다.</p>
      <p>딕셔너리는 쌍이 몇 개든 키를 찾는 데 걸리는 시간이 거의 같습니다. 리스트에서 찾으면 리스트가 커질수록 느려집니다. 다음 쪽에서 그 이유를 알아봅니다.</p>`,
    cam: cam('count'), lit: 'countH', look: {}, scene: 'count',
    fig: "단어 세기",
  },
  {
    kicker: '5.1', title: "해싱", sub: "딕셔너리가 키를 찾는 방법",
    body: `
      <p class="lede">딕셔너리는 쌍을 칸이 줄지어 있는 <b>해시 테이블</b>에 보관합니다. 키를 저장하거나 찾을 때 파이썬은 키의 <b>해시</b>라는 숫자를 계산하고 그것으로 칸을 고릅니다. 그래서 탐색하지 않고 곧바로 그 칸으로 갈 수 있습니다.</p>
      ${pre(T.hashtab.code)}
      ${outPre(T.hashtab)}
      <p>그림은 칸이 ${M.SLOTS}개인 테이블과 가장 단순한 규칙인 칸 = 해시 % ${M.SLOTS}을 씁니다. 작은 정수의 해시는 그 정수 자체입니다(<code>hash(12)</code>는 ${h12}, <code>hash(-3)</code>은 ${hm3}). 그래서 12는 ${mods[0]}번 칸으로 갑니다. 그런데 20 % ${M.SLOTS}도 ${mods[1]}입니다. 이것이 <b>충돌</b>입니다. 그림은 20을 다음 빈 칸인 ${M.PLACED[1].slot}번으로 옮기고, 이어서 5는 자기 칸 ${mods[2]}번이 차 있는 것을 보고 ${M.PLACED[2].slot}번으로 넘어갑니다.</p>
      <p><code>colors[${M.LOOK}]</code>를 찾을 때도 같은 길을 되짚습니다. 해시를 구하고, ${M.PLACED[2].home}번 칸으로 가서, 다른 키가 있으면 다음으로 넘어가 ${M.LOOK}을(를) 찾습니다. 충돌이 적으면 테이블 크기와 상관없이 한두 단계면 됩니다.</p>
      <p>이것은 단순화한 그림입니다. 실제 파이썬의 테이블은 다음 칸이 아니라 뒤섞인 순서로 칸을 건너뛰며, 3분의 2가 차면 (모든 키를 다시 해시하여) 커져서 충돌이 드물게 유지됩니다. 문자열에도 해시가 있으며, 문자들로 계산합니다.</p>`,
    cam: cam('hash', -0.4, 0.8), lit: 'table', look: {}, scene: 'hash',
    fig: "자기 칸을 찾는 키",
  },
  {
    kicker: '5.2', title: "딕셔너리 사용하기", sub: "찾기, 추가, 변경, 삭제",
    body: `
      <p class="lede"><code>d[key]</code>는 값을 가져오고, <code>d[key] = value</code>는 쌍을 추가하거나 키가 이미 있으면 값을 바꾸며, <code>del d[key]</code>는 쌍을 삭제합니다.</p>
      ${pre(T.ops.code)}
      ${outPre(T.ops)}
      ${tbl(['line', "이후의 ages"], T.ops.code.slice(1, 4).map((l, i) => [code(l), code(opsAfter(i + 1))]))}
      <p><code>ages["Bo"] = 17</code>은 Bo의 값을 바꿀 뿐, 두 번째 <code>"Bo"</code>를 추가하지 않습니다. 없는 키를 대괄호로 요청하면 마지막 줄처럼 <code>KeyError</code>가 일어납니다.</p>
      ${pre(T.keyerr.code)}
      ${outPre(T.keyerr)}
      <p><code>get(key, default)</code>는 오류 대신 기본값을 주고, 그냥 <code>get(key)</code>는 None을 줍니다. <code>setdefault</code>는 키가 없을 때만 쌍을 추가합니다. <code>key in d</code>는 값이 아니라 키를 검사합니다.</p>`,
    cam: cam('ops'), lit: 'opsH', look: {}, scene: 'ops',
    fig: "추가, 변경, 삭제된 쌍",
  },
  {
    kicker: '5.3', title: "딕셔너리 반복하기", sub: "키, 값, 항목",
    body: `
      <p class="lede">딕셔너리에 대한 <code>for</code> 반복문은 키를 줍니다. <code>d.values()</code>는 값을, <code>d.items()</code>는 각 쌍을 튜플로 주며, 반복문이 이를 언패킹할 수 있습니다.</p>
      ${pre(T.items.code)}
      ${outPre(T.items)}
      <p>반복문은 각 쌍을 <code>item</code>과 <code>n</code>으로 언패킹하고, 남은 개수가 없는 항목을 모읍니다. <code>sum(stock.values())</code>는 값을 모두 더해 ${outLines(T.items)[0].split(' ').at(-1)}을(를) 줍니다.</p>
      ${pre(T.order.code)}
      ${outPre(T.order)}
      <p>파이썬 3.7부터 딕셔너리는 키를 추가된 순서대로 유지하므로 “b”가 “a”보다 앞에 옵니다. <code>sorted(d)</code>는 정렬된 키를 줍니다. 딕셔너리를 반복하는 동안에는 키를 추가하거나 삭제하지 마세요. 파이썬이 <code>RuntimeError</code>를 일으킵니다. 대신 <code>list(d)</code>를 반복하세요.</p>`,
    cam: cam('items'), lit: 'itemsF', look: {}, scene: 'items',
    fig: "언패킹된 각 쌍",
  },
  {
    kicker: '5.4', title: "세트", sub: "중복 없는 항목, 순서 없음",
    body: `
      <p class="lede"><b>집합</b>은 중복도 순서도 없이 항목을 담습니다. 값이 없는 키로만 된 딕셔너리와 비슷합니다. <code>x in s</code> 검사는 딕셔너리의 키처럼 해싱으로 빠르게 이루어집니다.</p>
      ${pre(T.sets.code)}
      ${outPre(T.sets)}
      ${tbl(['operation', 'gives'], [["<code>a &amp; b</code>", "양쪽에 모두 있는 항목(교집합)"], ["<code>a | b</code>", "어느 한쪽에라도 있는 항목(합집합)"], ["<code>a - b</code>", "a에는 있고 b에는 없는 항목(차집합)"], ["<code>a &lt;= b</code>", "a의 모든 항목이 b에 있으면 True(부분집합)"]])}
      <p><code>set([3, 1, 3, 2])</code>는 중복된 3을 버립니다. 그림은 각 집합을 인덱스 번호 없이 항목이 늘어선 한 줄로 그립니다. 집합에는 위치가 없기 때문입니다. <code>a[0]</code>은 <code>TypeError</code>입니다.</p>
      ${pre(T.setops.code)}
      ${outPre(T.setops)}
      <p>집합은 서로 다른 항목을 빠르게 찾는 방법입니다. “banana”에는 서로 다른 글자가 ${so[0].split(' ')[0]}개 있습니다. 빈 집합은 <code>set()</code>입니다. <code>{}</code>는 빈 딕셔너리이기 때문입니다.</p>`,
    cam: cam('sets'), lit: 'setsH', look: {}, scene: 'sets',
    fig: "양쪽, 어느 한쪽, 한쪽에만",
  },
  {
    kicker: '5.5', title: "키가 될 수 있는 것", sub: "해시 가능한 값",
    body: `
      <p class="lede">키는 <b>해시 가능</b>해야 합니다. 해시가 바뀌면 딕셔너리가 엉뚱한 칸을 찾게 되기 때문입니다. 정수, 문자열, 그런 값들의 튜플처럼 바뀔 수 없는 값은 해시 가능합니다. 리스트, 딕셔너리, 집합은 그렇지 않습니다.</p>
      ${pre(T.keys.code)}
      ${outPre(T.keys)}
      <p>좌표 튜플은 격자 칸의 키로 알맞습니다. 그 자리에 리스트를 쓰면 <code>TypeError</code>가 일어납니다. 리스트는 저장된 뒤에 바뀔 수 있고, 그러면 해시도 바뀌기 때문입니다.</p>
      ${pre(T.unhash.code)}
      ${outPre(T.unhash)}
      <p>같은 값은 해시도 같으므로, 같은 객체가 아니어도 그 키와 같은 값이면 무엇으로든 키를 찾을 수 있습니다. 값에는 그런 규칙이 없습니다. 딕셔너리의 값은 리스트를 포함해 무엇이든 될 수 있습니다.</p>`,
    cam: cam('keys'), lit: 'keysH', look: {}, scene: 'keys',
    fig: "키로 쓰는 튜플",
  },
  {
    kicker: '5.6', title: "중첩된 데이터", sub: "딕셔너리의 리스트",
    body: `
      <p class="lede">실제 데이터는 중첩됩니다. 레코드의 리스트이고, 각 레코드는 필드로 된 딕셔너리입니다. 바깥에서 안쪽으로 한 단계씩 인덱스를 따라 들어갑니다.</p>
      ${pre(T.records.code)}
      ${outPre(T.records)}
      <p><code>ada</code>와 <code>people[0]</code>은 같은 딕셔너리인 첫 번째 레코드를 가리키며, <code>people[0]["name"]</code>은 그 이름입니다. 반복문은 레코드를 차례로 꺼내 <code>"born"</code> 필드를 더하고, <code>//</code>는 정수 평균 ${recAvg}을(를) 줍니다.</p>
      <p>그림은 리스트를 그리는데, 이 리스트는 딕셔너리 ${val(T.records, 'people').split('{').length - 1}개를 가리키고 각 딕셔너리는 자기 값들을 가리킵니다. 늘 보던 프레임과 화살표 그림이 한 단계 더 깊어진 것입니다. 웹 데이터 대부분이 쓰는 형식인 JSON은 이런 리스트와 딕셔너리에 그대로 대응합니다(파이썬의 <code>json</code> 모듈이 읽고 씁니다).</p>`,
    cam: cam('records', 0, 0.6, 30), lit: 'recordsH', look: {}, scene: 'records',
    fig: "레코드의 리스트",
  },
  {
    kicker: '5.7', title: "파일 읽고 쓰기", sub: "with open",
    body: `
      <p class="lede"><code>open(name)</code>은 텍스트 파일을 열고, 파일에 대한 <code>for</code> 반복문은 줄을 하나씩 줍니다. 각 줄은 줄바꿈으로 끝납니다. <code>with</code>는 오류가 나더라도 블록이 끝나면 파일을 닫습니다.</p>
      ${pre(T.files.code)}
      ${outPre(T.files)}
      <p>파일 <code>scores.txt</code>에는 이름과 점수로 된 줄이 ${M.FILE.length}개 있습니다. 각 줄에서 줄바꿈을 떼고, 쉼표에서 나누어 언패킹하며, <code>int</code>가 점수 텍스트를 숫자로 바꿉니다. 합계는 ${totals.join(', ')}이(가) 됩니다.</p>
      ${pre(T.write.code)}
      ${outPre(T.write)}
      <p>모드 <code>"w"</code>는 파일을 쓰기용으로 열고 안에 있던 내용을 지웁니다(<code>"a"</code>는 끝에 덧붙입니다). <code>write</code>는 줄바꿈을 더하지 않으므로 <code>\\n</code>을 직접 써야 합니다. <code>read()</code>는 파일 전체를 문자열 하나로 줍니다.</p>
      ${pre(T.missing.code)}
      ${outPre(T.missing)}
      <p>없는 파일을 열면 <code>FileNotFoundError</code>가 일어납니다(잡는 방법은 6장에서 다룹니다). <code>"scores.txt"</code> 같은 상대 경로 이름은 프로그램이 실행되는 폴더에서 찾습니다.</p>`,
    cam: cam('files', 0.4, 0.4, 30), lit: 'file', look: {}, scene: 'files',
    fig: "줄 단위로 읽는 파일",
  },
];

const ha = s => M.hashAt(M.U(s, 'hash'));
export const PLATES = {
  ...M.MEM.reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {}),
  table: { text: `칸이 ${M.SLOTS}개인 해시 테이블. 키는 hash(key) % ${M.SLOTS}번 칸으로 간다. 그 칸에 다른 키가 있으면 다음으로 넘어간다(여기서는 다음 칸). 키를 찾을 때도 같은 길을 되짚는다.`,
    facts: s => M.PLACED.filter((_, j) => j < ha(s).done).map(P => [`key ${P.key}`, `slot ${P.slot}${P.tried.length ? ` (${P.home}번 칸이 차 있었음)` : ''}`]).concat([['slots', M.SLOTS]]).slice(0, 6) },
  key: { text: "저장하거나 찾는 중인 키. 값으로 계산한 숫자인 해시가 먼저 어디를 볼지 정한다.", facts: s => [['key', ha(s).P.key], ["해시 % 8", ha(s).P.home], ["들어가는 칸", `slot ${ha(s).P.slot}`]] },
  file: { text: `프로그램이 읽는 파일, 텍스트 ${M.FILE.length}줄. 열린 파일에 대한 for 반복문은 한 번에 한 줄씩 가져온다.`, facts: () => M.FILE.map((l, i) => [`line ${i + 1}`, l]) },
};
