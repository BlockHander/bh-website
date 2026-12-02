// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Notes and counts come from model.js (and ../theory.js); every example plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const { T, sh } = M;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const bar = tune => { let b = 0; return tune.map(([n, d], i) => { const t = (b > 0 && b % 4 === 0 ? '| ' : '') + n + { 0.5: 'e', 1: 'q', 1.5: 'q.', 2: 'h' }[d]; b += d; return t; }).join(' '); };

export const PAGES = [
  {
    kicker: "7장", title: "선율, 화성, 짜임새", sub: "곡조, 그 아래에 있는 것, 그리고 겹들이 쌓이는 방식",
    body: `
      <p class="lede"><b>선율</b>은 하나씩 이어서 들리는 단일 음의 선으로, 곡조로 들립니다. 흥얼거리는 부분입니다.</p>
      <p>이것은 베토벤의 교향곡 9번(1824)에 나오는 “Ode to Joy”의 주제입니다. 음표를 지나는 선을 그으면 선율의 <b>윤곽</b>, 곧 모양이 보입니다. 올라가고, 내려가고, 다시 올라갔다가 가라앉습니다.</p>
      ${score({ clef: 'treble', time: '4/4', notes: bar(M.ODE), play: true, bpm: 110, label: "C장조로 쓴 “Ode to Joy”" })}
      <p>선율은 음악의 문장인 <b>악구</b>로 묶입니다. 이 선율은 ${M.beats(M.ODE) / 4}마디짜리 악구 하나이며, ${sh(M.ODE.at(-1)[0])}에서 쉬며 끝나서 숨을 쉬는 것 같습니다.</p>
      <p>이 단원은 선율과 그것을 이어 주는 것을 다룹니다. <b>화성</b>(선율 아래의 화음), <b>짜임새</b>(몇 겹의 소리가 동시에 울리는가), <b>음색</b>(각 소리의 빛깔)입니다.</p>`,
    cam: cam('melody', 72, { dx: 0, dy: 3 }), lit: 'contour', look: {}, scene: 'melody',
    fig: "“Ode to Joy”의 윤곽",
  },
  {
    kicker: '7.1', title: "순차 진행과 도약", sub: "선율이 움직이는 방식",
    body: `
      <p class="lede">선율은 한 음에서 다음 음으로 갈 때 <b>같은 음을 되풀이</b>하거나, <b>순차 진행</b>(다음 음 이름으로)하거나, <b>도약</b>(하나 이상 건너뜀)할 수 있습니다.</p>
      ${tbl(['tune', 'repeats', 'steps', 'leaps'], [["“Ode to Joy”", M.countOf(M.ODE, 'repeat'), M.countOf(M.ODE, 'step'), M.countOf(M.ODE, 'leap')], ["“Twinkle, Twinkle”", M.countOf(M.TWINKLE, 'repeat'), M.countOf(M.TWINKLE, 'step'), M.countOf(M.TWINKLE, 'leap')]])}
      <p>대부분 순차 진행으로 움직이는 선율을 <b>순차 진행 선율</b>이라고 하며, 부드럽고 부르기 쉽습니다. 도약이 많은 선율은 <b>도약 진행 선율</b>이며, 들쭉날쭉하고 극적입니다.</p>
      <p>“Twinkle, Twinkle”은 ${M.biggestLeap(M.TWINKLE)}도의 도약으로 시작하여, ${sh(M.TWINKLE[1][0])}에서 ${sh(M.TWINKLE[2][0])}까지 올라간 뒤 순차 진행으로 걸어서 내려옵니다. 도약 뒤에는 반대 방향의 순차 진행이 따라오는 경우가 많으며, 이것이 선을 균형 잡아 줍니다.</p>
      ${listen(M.tokens(M.TWINKLE), { bpm: 110, text: "“Twinkle, Twinkle”" })}`,
    cam: cam('steps', 52, { dy: 3.2 }), lit: 'twinkle', look: {}, scene: 'steps',
    fig: "순차 진행과 도약",
  },
  {
    kicker: '7.2', title: "화성", sub: "선율 아래의 화음",
    body: `
      <p class="lede"><b>화성</b>은 둘 이상의 음이 동시에 울리는 것, 그리고 선율 아래에서 화음이 움직이는 방식입니다.</p>
      <p>“Twinkle, Twinkle”은 6장의 주요 화음 I, IV, V 세 개만으로 화성을 붙일 수 있습니다. 선율의 각 음은 그 아래의 화음에 속합니다.</p>
      ${tbl(['chord', 'notes'], Object.entries(M.CHORDS).map(([k, ns]) => [k, ns.map(sh).join(' ')]))}
      <p>부드럽게 어우러지는 음은 <b>협화음</b>입니다. 부딪히며 다음으로 나아가고 싶어 하는 음은 <b>불협화음</b>입니다. 불협화음은 나쁜 것이 아닙니다. 긴장을 만들고, 협화음으로의 <b>해결</b>은 도착한 느낌을 줍니다.</p>
      ${listen(`${M.tokens(M.TWINKLE)} ||| ${M.harmonyTokens()}`, { bpm: 100, text: "선율과 화음이 함께" })}`,
    cam: cam('harmony', 50, { dx: 0.5, dy: 3 }), lit: 'chords', look: {}, scene: 'harmony',
    fig: "“Twinkle” 아래의 화음",
  },
  {
    kicker: '7.3', title: "질감", sub: "몇 겹인지, 그리고 서로 어떤 관계인지",
    body: `
      <p class="lede">음악에서 <b>짜임새</b>는 소리의 겹이 어떻게 맞물리는가입니다. 크게 세 가지가 있습니다.</p>
      ${tbl(['texture', "들리는 것", 'example'], M.TEXTURES.map(([n, d], i) => [n, d, ["혼자 노래하는 한 사람", "화음을 치며 반주하는 기타와 함께 노래하는 가수", "돌림노래, 각 성부가 저마다의 선"][i]]))}
      <p>돌림노래 “Row, Row, Row Your Boat”에서는 ${M.ROUND_VOICES}개 모둠이 같은 선율을 부르며, 각 모둠은 앞 모둠보다 ${M.ROUND_WAIT}마디 늦게 시작합니다. 모든 성부가 온전한 선율이므로 짜임새는 폴리포니(다성)입니다.</p>
      ${listen(M.ROW, { bpm: 150, text: "한 성부" })} ${listen(M.round(), { bpm: 150, text: `${M.ROUND_VOICES}성부 돌림노래` })}
      <p>얇은 짜임새는 맑고 단순하게 들리고, 두꺼운 짜임새는 풍성하고 바쁘게 들립니다. 작곡가는 새로운 부분을 표시하려고 짜임새를 바꾸는 일이 많습니다.</p>`,
    cam: cam('texture', 58, { dx: 3, dy: 4 }), lit: 'tex_polyphonic', look: {}, scene: 'texture',
    fig: "1겹, 2겹, 3겹",
  },
  {
    kicker: '7.4', title: "음색", sub: "소리의 빛깔",
    body: `
      <p class="lede"><b>음색</b>(영어로 timbre)은 플루트와 트럼펫이 같은 음을 같은 세기로 연주해도 다르게 들리게 하는 것입니다.</p>
      <p>오케스트라의 악기는 소리를 내는 방법에 따라 네 가지 악기군으로 나뉩니다.</p>
      ${tbl(['family', "소리를 내는 방법", 'instruments'], M.FAMILIES.map(([n, eg], i) => [n, ["활이나 손가락으로 줄을 울려 진동시킴", "구멍이나 리드에 공기를 불어 넣음", "연주자의 입술이 컵 모양 마우스피스 안에서 떨림", "치거나, 흔들거나, 긁음"][i], eg]))}
      <p>그림은 각 악기군마다 단순화한 파동을 그립니다. 부드러운 파동은 순수하고 부드럽게 들리고, 날카로운 굴곡이 많은 파동은 밝고 윙윙거리게 들립니다.</p>
      ${listen('C5q E5q G5q C6h', { bpm: 100, timbre: 'flute', text: "플루트" })} ${listen('C5q E5q G5q C6h', { bpm: 100, timbre: 'trumpet', text: "트럼펫" })} ${listen('C5q E5q G5q C6h', { bpm: 100, timbre: 'strings', text: "줄" })}`,
    cam: cam('timbre', 50, { dy: 3.4 }), lit: 'wave', look: {}, scene: 'timbre',
    fig: "4가지 악기군, 4가지 파형",
  },
];

export const PLATES = {
  staff7: { text: "높은음자리 오선.", facts: () => [['lines', '5']] },
  ode: { text: "다장조로 연주한 “환희의 송가” 주제.", facts: () => [['notes', `${M.ODE.length}`], ['beats', `${M.beats(M.ODE)}`], ['leaps', `${M.countOf(M.ODE, 'leap')}`]] },
  contour: { text: "선율선: 음들을 이은 선으로, 선율의 모양을 보여 줍니다.", facts: () => { const [lo, hi] = M.range(M.ODE); return [['lowest', T.show(M.ODE.find(([n]) => T.midi(n) === lo)[0])], ['highest', T.show(M.ODE.find(([n]) => T.midi(n) === hi)[0])]]; } },
  odeSteps: { text: "시간에 따른 음높이로 나타낸 “환희의 송가”.", facts: () => [['steps', `${M.countOf(M.ODE, 'step')}`], ['leaps', `${M.countOf(M.ODE, 'leap')}`], ['repeats', `${M.countOf(M.ODE, 'repeat')}`]] },
  twinkle: { text: "시간에 따른 음높이로 나타낸 “반짝반짝 작은 별”.", facts: () => [['steps', `${M.countOf(M.TWINKLE, 'step')}`], ['leaps', `${M.countOf(M.TWINKLE, 'leap')}`], ["가장 큰 도약", `${M.biggestLeap(M.TWINKLE)}도`]] },
  tune: { text: "음마다 블록 하나씩, 높은 블록일수록 높은 음입니다.", facts: () => [['notes', `${M.TWINKLE.length}`]] },
  chords: { text: "선율 아래의 화음: I, IV, V.", facts: () => Object.entries(M.CHORDS).map(([k, ns]) => [k, ns.map(sh).join(' ')]) },
  ...Object.fromEntries(M.TEXTURES.map(([n, d, l]) => [`tex_${n}`, { text: `${n[0].toUpperCase() + n.slice(1)}: ${d}.`, facts: () => [["그림 속의 층", `${l}`]] }])),
  ...Object.fromEntries(M.FAMILIES.map(([n, eg]) => [`fam_${n}`, { text: `${n}.`, facts: () => [['includes', eg]] }])),
  wave: { text: "악기군이 내는 소리를 단순하게 나타낸 파형: 플루트는 부드럽고, 금관악기는 날카롭습니다.", facts: s => [['family', M.FAMILIES[M.famAt(s).k][0]]] },
};
