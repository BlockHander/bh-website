// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The texts come from model.js; “My Shadow” is quoted exactly from its 1885 edition
// (source in model.js). Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const PS = 'font: 16px/1.5 var(--serif); color: var(--strong)';
const src = s => `<p style="font: 12px var(--mono); color: var(--muted)">${s}</p>`;
const poem = (lines, from) => { let gap = false; return `<ol class="passage" style="${PS}; padding-left: 2.6em; margin: 8px 0 6px">${lines.map(l => { if (!l) { gap = true; return ''; } const s = gap ? ' style="margin-top: .9em"' : ''; gap = false; return `<li${s}>${l}</li>`; }).join('')}</ol>${src(from)}`; };
const quote = (t, from) => `<blockquote style="${PS}; border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${t}</blockquote>${from ? src(from) : ''}`;
const script = M.SCRIPT.map(([k, t]) => k === 'title' ? `<b>${t}</b>` : k === 'direction' ? `<i>${t}</i>` : t.replace(/\(([^)]*)\)/g, '<i>($1)</i>')).join('<br>');
const S = M.SIMILE;

export const PAGES = [
  {
    kicker: "3장", title: "시, 극, 비유적 표현", sub: "연, 직유, 은유, 대본",
    body: `
      <p class="lede">시와 극은 이야기와 다르게 짜여 있습니다. 그리고 어떤 글이든 글쓴이는 놀라운 방식으로 낱말을 써서 여러분이 눈앞에 그려 보도록 도와줍니다.</p>
      ${poem(M.SHADOW.slice(0, 4), M.SRC.replace('stanzas 1–2', 'stanza 1'))}
      <p>그림은 이 시를 행이 모인 한 장으로 보여 줍니다. 빨간 이음선을 보세요. 운이 맞는 행끼리 이어 줍니다.</p>`,
    cam: cam('stanza', 10, { az: -8, el: 6, dx: -1.2, dy: 0.2 }), lit: 'stRhymes', look: {}, scene: 'stanza',
    fig: "운이 이어진 시",
  },
  {
    kicker: "3.1 · 3–4학년", title: "시의 부분", sub: "행, 연, 운, 리듬",
    body: `
      <p class="lede">시는 쪽 끝까지 이어지는 문장이 아니라 <b>행</b>으로 씁니다. 행은 이야기의 문단처럼 <b>연</b>으로 묶입니다.</p>
      ${poem(M.SHADOW, M.SRC)}
      <ul class="rules">
        <li>이 시는 ${M.STANZAS}개의 연에 ${M.LINES}개의 행이 있습니다(시의 나머지 부분에는 연이 2개 더 있습니다).</li>
        <li><b>운</b>: 같은 소리로 끝나는 낱말. 여기서는 행이 둘씩 짝지어 운이 맞습니다: ${M.RHYMES.map(r => `<i>${r[2]}</i>`).join(', ')}.</li>
        <li><b>리듬</b>: 소리 내어 읽을 때 들리는 박자. 손으로 두드려 보세요: “I <b>have</b> a <b>lit</b>tle <b>sha</b>dow.” 일정한 박자를 <b>운율</b>이라고 합니다.</li>
      </ul>
      <p>시에 대해 쓸 때는 문단과 문장이 아니라 <b>연</b>과 <b>행</b>이라고 말합니다. “In stanza 2, line 3, the shadow shoots up.”</p>`,
    cam: cam('stanza', 10, { az: 6, el: 4, dx: -1.2, dy: 0.2 }), lit: 'stPoem', look: {}, scene: 'stanza',
    fig: "연 둘, 운 넷",
  },
  {
    kicker: "3.2 · 4–5학년", title: "직유와 은유", sub: "하나가 다른 것과 같다고 말하기",
    body: `
      <p class="lede"><b>직유</b>는 <b>like</b>나 <b>as</b>를 써서 서로 다른 두 가지를 견줍니다. <b>은유</b>는 그런 낱말 없이 견줍니다. 하나가 다른 것<i>이라고</i> 말합니다.</p>
      ${quote(S.line, "Stevenson, “My Shadow,” 2연 3행")}
      <p>그림자를 ${S.comp}에 견주었습니다. 공의 특징이 모두 그림자에 맞는 것은 아닙니다. 말이 되는 특징만 옮겨 갑니다.</p>
      ${rows(["공의 특징", "그림자에 맞는가?"], S.traits.map(([t, f]) => [t, f ? 'yes' : 'no']))}
      ${quote(M.METAPHOR.line, "Atlas를 위해 쓴 은유")}
      <p>복도는 정말 강이 아닙니다. 복도는 ${M.METAPHOR.carries}.</p>`,
    cam: cam('simile', 10.5, { az: 6, el: 6, dy: 0.2 }), lit: 'smTraits', look: {}, scene: 'simile',
    fig: "직유에서 옮겨 가는 것",
  },
  {
    kicker: "3.3 · 4–5학년", title: "의인법과 과장법", sub: "사물에 생명을 주고, 사실보다 부풀리기",
    body: `
      <p class="lede"><b>의인법</b>은 사람이 아닌 것에 사람의 행동이나 느낌을 줍니다.</p>
      ${quote(M.PERS.line, "Atlas를 위해 씀")}
      <p>자동차는 정말로 기침하거나 끙끙거리거나 거부할 수 없습니다. 이런 사람의 행동 덕분에 낡은 자동차가 힘겹게 애쓰는 소리가 들리고, 언덕을 힘들게 오르는 모습이 눈에 그려집니다.</p>
      <p><b>과장법</b>은 아무도 믿지 않을 만큼 크게 부풀려 말하는 것입니다. “${M.HYPER.line}”은(는) ${M.HYPER.means}이라는 뜻입니다.</p>
      <p>둘 다 <b>비유적 표현</b>입니다. 글자 그대로의 뜻보다 더 많은 것, 또는 다른 것을 뜻하는 말입니다.</p>`,
    cam: cam('pers', 9, { az: -8, el: 6, dx: 0.4, dy: 0 }), lit: 'psHuman', look: {}, scene: 'pers',
    fig: "사람처럼 행동하는 자동차",
  },
  {
    kicker: "3.4 · 4–5학년", title: "관용 표현, 격언, 속담", sub: "말 그대로의 뜻이 아닌 말",
    body: `
      <p class="lede"><b>관용 표현</b>은 뜻이 낱말 하나하나의 뜻과 다른 말입니다. 격언과 속담은 충고를 주는 오래된 말입니다.</p>
      ${rows(['saying', 'kind', "낱말의 말뜻", "의미"], M.IDIOMS.map(i => [i.say, i.kind, i.literal, i.means]))}
      <p>그림에서 바늘이 낱말이 만드는 그림에서 그 말의 뜻으로 움직입니다. 낱말 하나하나로는 말이 안 되는 구절은 관용 표현인지 생각해 보세요.</p>`,
    cam: cam('idiom', 12.5, { az: 6, el: 4, dx: 0.6 }), lit: 'idMeaning', look: {}, scene: 'idiom',
    fig: "낱말에서 뜻으로",
  },
  {
    kicker: "3.5 · 4학년", title: "극", sub: "무대에서 공연하려고 쓴 이야기",
    body: `
      <p class="lede"><b>극</b>, 곧 연극은 배우들이 무대에서 들려주는 이야기입니다. 글로는 <b>대본</b>으로 씁니다.</p>
      ${quote(script, "“The Lost Mitten,” Atlas를 위해 씀")}
      <ul class="rules">
        <li><b>등장인물</b> 목록은 연극에 누가 나오는지 알려 줍니다.</li>
        <li><b>배경</b>은 어디서 언제 일어나는 일인지 알려 줍니다.</li>
        <li><b>대사</b>는 등장인물이 하는 말입니다. 각 줄은 말하는 사람의 이름으로 시작합니다.</li>
        <li><b>지문</b>은 괄호 안에 기울임꼴로 쓰며, 배우가 어떻게 움직이고 말할지 알려 줍니다. 소리 내어 읽지 않습니다.</li>
      </ul>
      <p>연극은 장 대신 <b>막</b>과 <b>장면</b>으로 나뉩니다.</p>`,
    cam: cam('stage', 12.5, { az: 8, el: 8, dx: -1.6, dy: -0.4 }), lit: 'drScript', look: {}, scene: 'stage',
    fig: "대본과 무대",
  },
  {
    kicker: "3.6 · 3–5학년", title: "소리와 심상", sub: "귀로 듣고, 눈으로 보고, 느낄 수 있는 낱말",
    body: `
      <p class="lede">글쓴이는 낱말의 소리와 낱말이 머릿속에 그려 주는 그림을 보고 낱말을 고릅니다.</p>
      <ul class="rules">
        <li><b>의성어</b>: 가리키는 것의 소리와 비슷하게 들리는 낱말: ${M.SOUNDS.map(s => `<i>${s}</i>`).join(', ')}.</li>
        <li><b>두운</b>: 가까이 있는 낱말들이 같은 소리로 시작하는 것: “${M.ALLIT}”</li>
        <li><b>심상</b>: 감각에 호소하는 낱말.</li>
      </ul>
      ${rows(['sense', 'words'], M.IMAGERY)}
      <p>고른 낱말마다 무엇을 더해 주는지 물어보세요. “Thunder grumbled”는 소리이면서 분위기이기도 합니다. 짜증 난 듯 소리 내는 폭풍입니다.</p>`,
    cam: cam('sound', 13, { az: -6, el: 4, dx: 3.4 }), lit: 'snWord', look: {}, scene: 'sound',
    fig: "물결처럼 퍼지는 소리 흉내말",
  },
];

export const PLATES = {
  stPoem: { text: "막대 하나가 시의 한 행이며, 행의 길이만큼 깁니다. 틈은 연을 나눕니다.", facts: () => [['lines', String(M.LINES)], ['stanzas', String(M.STANZAS)]] },
  stRhymes: { text: "이음선 하나는 운이 맞는 두 행을 잇습니다.", facts: () => M.RHYMES.map(r => [`${r[0] + 1}행과 ${r[1] + 1}행`, r[2]]) },
  smComp: { text: `${S.comp}: 그림자를 견주는 대상.`, facts: () => [['comparison', S.comp]] },
  smMain: { text: `${S.main}: 직유가 이야기하는 것.`, facts: () => [["main subject", S.main]] },
  smTraits: { text: "어울리는 특징은 옮겨 가고, 나머지는 남습니다.", facts: () => S.traits.map(([t, f]) => [t, f ? "옮겨 감" : 'stays']) },
  psCar: { text: "자동차: 사람이 아닙니다.", facts: () => [['thing', M.PERS.thing]] },
  psHuman: { text: "글쓴이가 자동차에 준 사람의 행동.", facts: () => M.PERS.human.map((w, i) => [`action ${i + 1}`, w]) },
  idSaying: { text: "그 말을 낱말 그대로.", facts: () => [['saying', M.IDIOMS[0].say]] },
  idLiteral: { text: "낱말이 글자 그대로 말하는 것.", facts: () => [['literal', M.IDIOMS[0].literal]] },
  idMeaning: { text: "그 말이 뜻하는 것.", facts: () => [['meaning', M.IDIOMS[0].means]] },
  drScript: { text: "대본을 한 줄씩. 빨간 줄이 지금 읽고 있는 줄입니다.", facts: s => [['now', M.SCRIPT[M.line5(s.c)][0]]] },
  drStage: { text: "배우들이 대본을 공연하는 곳.", facts: () => [['setting', "눈 덮인 놀이터"]] },
  snWord: { text: "가리키는 것의 소리와 비슷하게 들리는 낱말.", facts: s => [['word', M.word6(s.c)]] },
  snRipples: { text: "퍼져 나가는 소리.", facts: () => [['kind', 'onomatopoeia']] },
};
