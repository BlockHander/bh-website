// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every word and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const of = k => M.WORDS1.filter(([, x]) => x === k).map(([w]) => w).join(', ');

export const PAGES = [
  {
    kicker: "7장", title: "문법과 낱말", sub: "낱말이 함께 일하는 방법",
    body: `
      <p class="lede">낱말은 블록과 같아요. 낱말을 이어 붙여 문장을 만들어요.</p>
      <p><b>${M.SENT0.map(w => w[0]).join(' ').replace(' .', '.')}</b>에서 낱말 frog는 누구인지 알려 줘요. 낱말 jumps는 개구리가 무엇을 하는지 알려 줘요.</p>
      <p>이 단원에서는 여러 종류의 낱말과 좋은 문장을 만드는 방법을 배워요.</p>`,
    cam: cam('open', 18, { dy: 0.3, el: 8 }), lit: 'verb0', look: {}, scene: 'open',
    fig: "블록으로 만든 문장",
  },
  {
    kicker: "7.1 · 유치원과 1학년", title: "명사와 동사", sub: "이름을 나타내는 낱말과 움직임을 나타내는 낱말",
    body: `
      <p class="lede"><b>명사</b>는 사람, 장소, 물건의 이름이에요. ${of('noun')}.</p>
      <p><b>동사</b>는 움직임, 곧 우리가 하는 일이에요. ${of('verb')}.</p>
      <p>낱말이 각자의 쟁반으로 들어가는 모습을 지켜보세요.</p>`,
    cam: cam('sort', 24, { dy: 0.2 }), lit: 'verbs1', look: {}, scene: 'sort',
    fig: "명사와 동사 나누기",
  },
  {
    kicker: "7.2 · 유치원과 1학년", title: "2개 이상", sub: "-s 또는 -es 붙이기",
    body: `
      <p class="lede">둘 이상을 나타낼 때는 보통 <b>-s</b>를 붙여요. ${M.PL2.filter(([, e]) => e === 's').map(([w]) => `${w}, ${w}s`).join('; ')}.</p>
      <p>낱말이 s, x, ch, sh로 끝나면 <b>-es</b>를 붙여요. ${M.PL2.filter(([, e]) => e === 'es').map(([w]) => `${w}, ${w}es`).join('; ')}.</p>
      <p>boxes를 소리 내어 말해 보세요. 끝에서 소리가 더 들려요.</p>`,
    cam: cam('plural', 22, { dy: 0.1 }), lit: 'end22', look: {}, scene: 'plural',
    fig: "하나와 둘 이상",
  },
  {
    kicker: "7.3 · 유치원과 1학년", title: "대문자와 끝 부호", sub: "문장 고치기",
    body: `
      <p class="lede"><b>대문자</b>를 쓰는 경우는 이래요.</p>
      <ul class="rules">
        <li>문장의 첫 낱말</li>
        <li>Sam처럼 사람 이름</li>
        <li>Monday처럼 요일 이름</li>
        <li>낱말 I</li>
      </ul>
      <p>말해 주는 문장은 <b>마침표</b>로 끝내요. <b>${M.FIXED3.join(' ')}${M.END3}</b></p>`,
    cam: cam('caps', 24, { dy: 0.2 }), lit: 'end3', look: {}, scene: 'caps',
    fig: "대문자와 끝 부호 고치기",
  },
  {
    kicker: "7.4 · 1–2학년", title: "완전한 문장", sub: "누가·무엇이 부분과 하는 일 부분",
    body: `
      <p class="lede">완전한 문장에는 두 부분이 있어요.</p>
      <p><b>누가·무엇이 부분</b>은 누구인지 또는 무엇인지 말해 줘요. <b>하는 일 부분</b>은 그것이 무엇을 하는지 말해 줘요.</p>
      <ul class="rules">${M.SENT4.map(([a, b]) => `<li><b>${a}</b> ${b}</li>`).join('')}</ul>
      <p>“${M.SENT4[0][0]}”만으로는 문장이 아니에요. 새는 무엇을 할까요?</p>`,
    cam: cam('sentences', 24, { dy: 0.2 }), lit: 'telling40', look: {}, scene: 'sentences',
    fig: "문장 만들기",
  },
  {
    kicker: "7.5 · 1–2학년", title: "낱말의 부분", sub: "있는 낱말로 새 낱말 만들기",
    body: `
      <p class="lede"><b>접두사</b>는 낱말의 앞에 붙어요. 낱말의 뜻을 바꿔요.</p>
      <ul class="rules">${M.PARTS5.filter(([p]) => M.PREFIX5.includes(p)).map(([p, w, m]) => `<li><b>${p}</b> + ${w} = <b>${p}${w}</b>: ${m}</li>`).join('')}</ul>
      <p>작은 낱말 두 개가 합쳐서 새 낱말 하나를 만들기도 해요. 이것을 <b>합성어</b>라고 해요.</p>
      <ul class="rules">${M.PARTS5.filter(([p]) => !M.PREFIX5.includes(p)).map(([p, w, m]) => `<li>${p} + ${w} = <b>${p}${w}</b>: ${m}</li>`).join('')}</ul>`,
    cam: cam('wordparts', 26, { dx: 1.2, dy: 0.2 }), lit: 'part50', look: {}, scene: 'wordparts',
    fig: "접두사와 합성어",
  },
];

// breakdowns, one per assembly in world.js
const each = (xs, f) => Object.fromEntries(xs.flatMap(f));
export const PLATES = {
  the0: { text: "“The”는 명사 앞에 와요.", facts: () => [['kind', "작은 낱말"]] },
  noun0: { text: "“frog”는 명사예요. 문장이 누구에 대한 것인지 알려 줘요.", facts: () => [['kind', 'noun']] },
  verb0: { text: "“jumps”는 동사예요. 개구리가 무엇을 하는지 알려 줘요.", facts: () => [['kind', 'verb']] },
  end0: { text: "마침표가 문장을 끝내요.", facts: () => [['mark', '.']] },
  nouns1: { text: "명사는 사람, 장소, 물건의 이름이에요.", facts: () => [['nouns', of('noun')]] },
  verbs1: { text: "동사는 움직임이에요.", facts: () => [['verbs', of('verb')]] },
  words1: { text: "나눌 낱말들이에요.", facts: s => [['sorted', `${M.sort1(s.c)} of ${M.WORDS1.length}`]] },
  ...each(M.PL2, ([w, e], r) => [[`word2${r}`, { text: `${w} 한 개.`, facts: () => [['one', w], ['more', `${w}${e}`]] }], [`end2${r}`, { text: `둘 이상이면 -${e}을(를) 붙여요.`, facts: () => [['ending', `-${e}`]] }]]),
  sent3: { text: "고친 문장이에요.", facts: () => M.CAPS3.map(j => [M.FIXED3[j].replace(',', ''), M.WHY3[j]]) },
  end3: { text: "마침표는 말해 주는 문장을 끝내요.", facts: () => [["끝 부호", M.END3]] },
  ...each(M.SENT4, ([a, b], r) => [[`naming4${r}`, { text: `${a}: 누가·무엇이 부분.`, facts: () => [['tells', "누구 또는 무엇"]] }], [`telling4${r}`, { text: `${b.replace('.', '')}: 하는 일 부분.`, facts: () => [['tells', "그들이 하는 일"]] }]]),
  ...each(M.PARTS5, ([p, w, m], r) => [[`base5${r}`, { text: `낱말 ${w}.`, facts: () => [['word', w]] }], [`part5${r}`, { text: `${p}${w}: ${m}.`, facts: () => [["새 낱말", `${p}${w}`]] }]]),
};
