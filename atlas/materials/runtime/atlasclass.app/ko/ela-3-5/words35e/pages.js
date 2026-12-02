// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every word comes from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const B = M.BUILD, R = M.ROOT;

export const PAGES = [
  {
    kicker: "1장", title: "낱말 공부", sub: "접두사, 접미사, 어근, 긴 낱말",
    body: `
      <p class="lede">긴 낱말 중에는 더 작은 부분으로 만들어진 것이 많습니다. 그 부분을 알면 낱말의 뜻을 짐작할 수 있는 경우가 많습니다.</p>
      <p>그림에서 접두사 <b>${B.pre}</b>와 접미사 <b>${B.suf}</b>가 기본 낱말 <b>${B.root}</b>에 미끄러져 붙습니다. 합치면 <b>${B.word}</b>가 되고, 뜻은 ${B.means}입니다.</p>
      <p>이 단원에서는 낱말의 부분, 긴 낱말을 음절로 나누는 방법, 그리고 새 낱말 둘레의 낱말이 뜻을 이해하는 데 어떻게 도움이 되는지를 알아봅니다.</p>`,
    cam: cam('build', 8, { az: -8, el: 6, dy: 0.4 }), lit: 'bdWord', look: {}, scene: 'build',
    fig: "세 부분으로 만든 낱말",
  },
  {
    kicker: "1.1 · 3학년", title: "접두어", sub: "낱말 앞에 붙는 부분",
    body: `
      <p class="lede"><b>접두사</b>는 기본 낱말의 앞에 붙는 낱말 부분입니다. 낱말의 뜻을 바꿉니다.</p>
      <p>기본 낱말은 <b>heat</b>처럼 혼자서도 낱말이 됩니다. “앞에”라는 뜻의 <b>pre</b>를 붙이면 <b>preheat</b>가 됩니다. 앞서 데운다는 뜻입니다.</p>
      ${rows(['prefix', 'meaning', 'example'], M.PREFIX.map(p => [p.pre, p.means, `${p.base} → <b>${p.word}</b>`]))}
      <p>접두사가 있는 새 낱말을 읽으려면 접두사를 가리고 기본 낱말을 읽은 다음, 접두사의 뜻을 그 앞에 붙여 보세요.</p>`,
    cam: cam('prefix', 10, { az: 8, el: 5, dx: 0.6, dy: -0.2 }), lit: 'pfRows', look: {}, scene: 'prefix',
    fig: "기본 낱말에 붙는 접두사",
  },
  {
    kicker: "1.2 · 3학년", title: "접미사", sub: "낱말 뒤에 붙는 부분",
    body: `
      <p class="lede"><b>접미사</b>는 기본 낱말의 뒤에 붙는 낱말 부분입니다. 뜻을 바꾸고, 낱말의 종류도 바꾸는 경우가 많습니다.</p>
      ${rows(['suffix', 'meaning', 'example', "낱말의 종류"], M.SUFFIX.map(s => [s.suf, s.means, `${s.base} → <b>${s.word}</b>`, s.kind]))}
      <p><b>Careful</b>과 <b>careless</b>는 기본 낱말이 같지만 뜻은 반대입니다. 접미사가 차이를 만듭니다.</p>
      <p>접두사와 접미사가 한 낱말에 함께 붙을 수도 있습니다. <b>agree</b>, <b>agreeable</b>, <b>disagreeable</b>.</p>`,
    cam: cam('suffix', 10, { az: -8, el: 5, dx: 1.6, dy: -0.2 }), lit: 'sfRows', look: {}, scene: 'suffix',
    fig: "기본 낱말에 붙는 접미사",
  },
  {
    kicker: "1.3 · 4–5학년", title: "그리스어와 라틴어 어근", sub: "어근 하나, 낱말 여러 개",
    body: `
      <p class="lede"><b>어근</b>은 낱말의 중심 부분이지만, 보통 혼자서는 낱말이 되지 못합니다. 영어 어근 중에는 그리스어와 라틴어에서 온 것이 많습니다.</p>
      <p>${R.from} 어근 <b>${R.root}</b>은(는) “${R.means}”라는 뜻입니다. 한가운데를 둘러싼 모든 낱말에 들어 있습니다.</p>
      ${rows(['word', 'parts', 'meaning'], M.GRAPH.map(w => [`<b>${w.word}</b>`, `${w.part} (${w.partMeans}) + graph`, w.means]))}
      <p>알아 두면 좋은 어근이 더 있습니다.</p>
      ${rows(['root', 'meaning', 'words'], M.MORE_ROOTS)}
      <p>새 낱말을 만나면 아는 어근이 있는지 찾아보세요. <b>Company</b>와 <b>companion</b>은 어근이 같아서, 하나를 알면 다른 하나를 이해하기 쉽습니다.</p>`,
    cam: cam('roots', 11, { az: 6, el: 6, dy: -0.4 }), lit: 'rtWords', look: {}, scene: 'roots',
    fig: "어근 graph와 그 낱말들",
  },
  {
    kicker: "1.4 · 3–4학년", title: "긴 낱말의 음절", sub: "말할 수 있는 부분으로 나누기",
    body: `
      <p class="lede"><b>음절</b>은 낱말에서 모음 소리가 하나 있는 부분입니다. 긴 낱말을 음절로 나누어 한 부분씩 읽어 보세요.</p>
      <p>그림에서는 낱말마다 갈라지고, 음절마다 그 모음 소리를 나타내는 빨간 점이 하나씩 떠오릅니다: ${M.SYLL.map(s => `<b>${s.join('·')}</b>`).join(', ')}.</p>
      <ul class="rules">
        <li>낱말에 맞춰 손뼉을 치거나 턱 밑에 손을 대 보세요. 한 번 칠 때마다 한 음절입니다.</li>
        <li>모음 사이의 자음이 둘이면 보통 그 사이에서 나뉩니다: <b>rab·bit</b>, <b>fan·tas·tic</b>.</li>
        <li><b>닫힌</b> 음절은 자음으로 끝나고 짧은 모음이 있습니다: <b>${M.TYPES4.closed[0]}</b>. <b>열린</b> 음절은 모음으로 끝나고 긴 모음이 있습니다: <b>${M.TYPES4.open[0]}</b>, <b>ro·bot</b>에서처럼.</li>
        <li>접두사와 접미사는 그 자체로 음절인 경우가 많습니다: <b>re·fill</b>, <b>care·ful</b>.</li>
      </ul>`,
    cam: cam('syll', 11, { az: -6, el: 5, dx: 0.4, dy: 0 }), lit: 'syWords', look: {}, scene: 'syll',
    fig: "음절로 나뉘는 낱말",
  },
  {
    kicker: "1.5 · 4–5학년", title: "문맥 단서", sub: "모르는 낱말 둘레의 낱말",
    body: `
      <p class="lede"><b>문맥</b>은 낱말 둘레에 있는 낱말과 문장입니다. 새 낱말의 뜻을 알려 주는 단서가 되는 경우가 많습니다.</p>
      <p>“${M.CTX.words.join(' ')}” <b>treacherous</b>는 무슨 뜻일까요? 단서 낱말이 알려 줍니다. 부서진 바위와 미끄러운 얼음입니다. 그래서 <b>treacherous</b>는 <b>${M.CTX.means}</b>라는 뜻입니다.</p>
      <p>단서에는 여러 종류가 있습니다.</p>
      ${rows(['clue', 'sentence'], M.CTX_KINDS)}
      <p>짐작한 뜻이 맞는지 확인하세요. 낱말 자리에 내가 짐작한 뜻을 넣고 문장을 다시 읽어 보세요. 말이 되면 아마 맞을 것입니다.</p>`,
    cam: cam('context', 17, { az: 6, el: 6, dy: 0.6 }), lit: 'cxClues', look: {}, scene: 'context',
    fig: "새 낱말을 가리키는 단서 낱말",
  },
  {
    kicker: "1.6 · 3–5학년", title: "뜻의 미묘한 차이", sub: "가깝지만 같지는 않은 낱말",
    body: `
      <p class="lede">뜻이 거의 같은 낱말이 있습니다. 둘 중 무엇을 고르느냐에 따라 문장이 전하는 내용이 달라집니다.</p>
      <p>이 네 낱말은 누군가가 얼마나 확신하는지를 말해 줍니다. 가장 덜 확신하는 것에서 가장 확신하는 것으로 올라갑니다: <b>${M.SURE.join('</b>, <b>')}</b>.</p>
      <p>“Sam <b>wondered</b> if the dog took the sock”는 전혀 확신하지 못한다는 뜻입니다. “Sam <b>knew</b> the dog took the sock”는 확실하다는 뜻입니다.</p>
      <ul class="rules">
        <li><b>동의어</b>는 뜻이 비슷한 낱말입니다: <i>${M.SIZE6[0]}</i>와 <i>${M.SIZE6[1]}</i>. 완전히 같은 경우는 드뭅니다. tiny는 small보다 더 작습니다.</li>
        <li><b>반의어</b>는 뜻이 반대인 낱말입니다: <i>careful</i>과 <i>careless</i>.</li>
        <li><b>동형이의어</b>는 철자는 같지만 뜻이 다른 낱말입니다: 날아다니는 <i>bat</i>와 야구에서 쓰는 <i>bat</i>.</li>
      </ul>`,
    cam: cam('shades', 11, { az: -8, el: 8, dy: 0.2 }), lit: 'shToken', look: {}, scene: 'shades',
    fig: "wondered에서 knew까지",
  },
];

export const PLATES = {
  bdWord: { text: `${B.pre} + ${B.root} + ${B.suf} = ${B.word}: ${B.means}.`, facts: () => [['prefix', B.pre], ["기본 낱말", B.root], ['suffix', B.suf]] },
  pfRows: { text: "접두사마다 기본 낱말에 미끄러져 붙으며 뜻을 바꿉니다.", facts: () => M.PREFIX.map(p => [p.pre, p.means]) },
  sfRows: { text: "접미사마다 기본 낱말의 끝에 미끄러져 붙습니다.", facts: () => M.SUFFIX.map(s => [s.suf, s.means]) },
  rtRoot: { text: `${R.root}: ${R.from}은(는) “${R.means}”라는 뜻.`, facts: () => [['root', R.root], ['means', R.means]] },
  rtWords: { text: "살 하나에 놓인 낱말은 모두 어근이 같습니다.", facts: s => { const w = M.GRAPH[M.spoke(s.c)]; return [['word', w.word], ['parts', `${w.part} + graph`], ['means', w.means]]; } },
  syWords: { text: "음절마다 모음 소리가 하나씩: 빨간 점 하나.", facts: () => M.SYLL.map(p => [p.join(''), p.join('·')]) },
  cxSentence: { text: "빨간 낱말이 새 낱말이고, 파란 낱말은 단서입니다.", facts: () => [["새 낱말", M.CTX.words[M.CTX.unknown].replace(',', '')], ['clues', M.CTX.clues.map(k => M.CTX.words[k].replace('.', '')).join(', ')]] },
  cxClues: { text: "부서진 바위와 미끄러운 얼음: 오솔길이 위험하다.", facts: () => [['meaning', M.CTX.means]] },
  shSteps: { text: "한 단계씩 올라갈수록 말하는 사람이 더 확신합니다.", facts: () => M.SURE.map((w, i) => [`step ${i + 1}`, w]) },
  shToken: { text: "고른 낱말이 Sam이 얼마나 확신하는지 읽는 사람에게 알려 줍니다.", facts: s => [['word', M.SURE[M.step6(s.c)]]] },
};
