// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Every poem and line quoted comes from model.js.
//   Burns, "A Red, Red Rose" (1794): https://www.gutenberg.org/ebooks/1279
//   Dickinson, "Hope is the thing with feathers" (Poems, Second Series, 1891): https://www.gutenberg.org/ebooks/12242
//   Frost, "Nothing Gold Can Stay" (New Hampshire, 1923): https://www.gutenberg.org/ebooks/58611
import * as M from './model.js';
import { ST } from './world.js';

const poem = (lines, src) => `<ol class="passage" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${lines.map((l, i) => l ? `<li${i && !lines[i - 1] ? ' style="margin-top: .9em"' : ''}>${l}</li>` : '').join('')}</ol><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const [simile, metaphor] = M.COMPARE;

export const PAGES = [
  {
    kicker: "3장", title: "시와 비유적 표현", sub: "하나를 다른 것에 빗대어 말하기",
    body: `
      <p class="lede">시인은 적은 말에 많은 뜻을 담습니다. 비교하고, 소리를 되풀이하고, 뜻뿐 아니라 느낌까지 생각해 말을 고릅니다.</p>
      <p>글자 그대로의 뜻보다 더 많은 것을 뜻하는 언어를 <b>비유적 표현</b>이라고 합니다. Robert Burns가 사랑하는 사람이 “like a red, red rose”라고 쓸 때, 꽃잎이 있다는 뜻이 아닙니다. 장미처럼 아름답고 싱그럽다는 뜻입니다. 그림은 그런 특징이 장미에서 사랑하는 사람에게로 건너가는 모습을 보여 줍니다.</p>`,
    cam: { target: [ST.compare, 0.3, 0], az: 0, el: 6, dist: 52 }, lit: 'traits', look: {}, scene: 'compare',
    fig: "비교를 건너가는 특징",
  },
  {
    kicker: "3.1 · 6학년", title: "직유와 은유", sub: "“like”가 있는 비교와 없는 비교",
    body: `
      <p class="lede"><b>직유</b>는 서로 다른 두 가지를 <i>like</i>나 <i>as</i>(~처럼, ~같이)로 비교합니다. <b>은유</b>는 한 가지가 다른 것<i>이다</i>라고 말하며 곧바로 비교합니다.</p>
      ${poem(M.BURNS, "Robert Burns, “A Red, Red Rose” (1794), 1–4행")}
      <p>Burns는 직유를 두 번 씁니다. 사랑하는 사람은 장미(아름답고 “newly sprung”)와 같고, 또 선율(달콤하고 음이 맞는)과 같습니다.</p>
      ${poem(M.HOPE.slice(0, 1), "Emily Dickinson, 1891, 1행")}
      <p>Dickinson의 비교에는 <i>like</i>가 없습니다. 희망은 그냥 “the thing with feathers”입니다. 이것이 은유입니다. 비교를 설명하려면 <b>설명 대상</b>(${simile.main}; ${metaphor.main}), <b>비유하는 대상</b>(${simile.comp}; ${metaphor.comp}), 그리고 건너가는 특징을 말하세요.</p>`,
    cam: { target: [ST.compare, 0.3, 0], az: -8, el: 8, dist: 46 }, lit: 'traits', look: {}, scene: 'compare',
    fig: "위는 직유, 아래는 은유",
  },
  {
    kicker: "3.2 · 7학년", title: "확장된 은유와 의인법", sub: "계속 이어지는 비교, 그리고 사람의 특징을 입은 것들",
    body: `
      <p class="lede"><b>확장된 은유</b>는 하나의 비교를 여러 줄에 걸쳐 이어 갑니다.</p>
      ${poem(M.HOPE, "Emily Dickinson, “Hope is the thing with feathers,” 1891년 첫 출판, 1–2연")}
      <p>새는 시에서 떠나지 않습니다. 새에게는 ${M.BIRD_WORDS.slice(0, 1)}이(가) 있고, ${M.BIRD_WORDS.slice(1, 3).join(' and ')}, ${M.BIRD_WORDS[3]}. 새는 “sweetest in the gale”이고, “kept so many warm”입니다. 세부 하나하나가 희망에 대해 말해 줍니다. 희망은 우리 안에 살고, 힘든 때에도 계속되며, 다른 이들을 위로합니다.</p>
      <p><b>의인법</b>은 사람이 아닌 것에 사람의 성질을 줍니다. Robert Frost의 “Nothing Gold Can Stay”에서 자연에는 여성을 가리키는 대명사가 붙습니다. “${M.FROST[1]}”</p>`,
    cam: { target: [ST.hope + 0.6, -0.4, 0], az: 0, el: 6, dist: 44 }, lit: 'birdLines', look: {}, scene: 'hope',
    fig: "새, 줄마다",
  },
  {
    kicker: "3.3 · 7학년", title: "시의 소리", sub: "운, 압운 구조, 두운",
    body: `
      <p class="lede">시는 귀로 듣도록 만들어집니다. 되풀이되는 소리는 줄을 서로 묶고 말을 돋보이게 합니다.</p>
      ${poem(M.FROST, "Robert Frost, “Nothing Gold Can Stay,” from <i>New Hampshire</i> (1923)")}
      <p><b>각운</b>은 줄 끝소리를 되풀이합니다. ${M.END.filter((_, i) => i % 2 === 0).map((w, k) => `${w}/${M.END[2 * k + 1]}`).join(', ')}. <b>압운 구조</b>는 새로운 끝소리가 나올 때마다 다음 알파벳 글자를 붙여 나타냅니다. 이 시는 <i>${M.SCHEME}</i>이며, 운이 맞는 두 줄씩 네 쌍, 곧 <b>2행 연</b>입니다.</p>
      <p><b>두운</b>은 가까이 놓인 낱말들에서 첫 자음 소리를 되풀이합니다. “${M.FROST[M.ALLIT[0].line]}”(${M.ALLIT[0].sound})와 “${M.FROST[M.ALLIT[1].line]}”(${M.ALLIT[1].sound})가 그 예입니다. 되풀이되는 소리는 시행을 느리게 하고 기억하기 쉽게 만듭니다.</p>`,
    cam: { target: [ST.sound - 1.2, -0.2, 0], az: 0, el: 6, dist: 46 }, lit: 'rhymes', look: {}, scene: 'sound',
    fig: "2행 연과 두운",
  },
  {
    kicker: "3.4 · 6학년", title: "함축적 의미와 어조", sub: "낱말이 지닌 느낌",
    body: `
      <p class="lede">낱말의 <b>사전적 의미</b>는 사전에 나오는 뜻입니다. <b>함축적 의미</b>는 그 낱말에 따라오는 느낌이나 생각입니다.</p>
      <p>문장 하나를 세 가지로 읽어 보세요. “${M.TONE.frame[0]} ___ ${M.TONE.frame[1]}” ${M.TONE.words.map(t => `<i>${t.w}</i>을(를) 쓰면 ${t.feel} 느낌이 납니다.`).join(' ')}</p>
      <p>세 동사는 모두 공기가 움직였다는 뜻입니다. 함축적 의미만 달라지고, 그에 따라 <b>어조</b>, 곧 독자가 느끼는 글쓴이의 태도도 달라집니다. 시인은 이를 생각하며 낱말을 고릅니다. Dickinson의 폭풍은 “sore”하고 새를 “abash”하려 합니다. 두 낱말 모두 폭풍을 그저 센 것이 아니라 잔인하게 느끼게 합니다.</p>`,
    cam: { target: [ST.tone, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'word', look: {}, scene: 'tone',
    fig: "문장 하나, 어조 셋",
  },
  {
    kicker: "3.5 · 8학년", title: "형식은 어떻게 의미를 만드는가", sub: "행, 연, 구조",
    body: `
      <p class="lede">시의 <b>형식</b>, 곧 행과 연과 짜임은 시가 말하는 것의 일부입니다.</p>
      <p>“Nothing Gold Can Stay”는 짧은 여덟 줄이 2행 연 네 개로 이루어져 있습니다. 2행 연마다 황금빛 무언가에서 한 계단씩 내려옵니다. ${M.STEPS.map(s => s.fall).join('; ')}. 마지막 줄 “${M.FROST[7]}”은 그 계단들이 보여 준 규칙을 말합니다.</p>
      <p>형식이 의미와 맞아떨어집니다. 황금빛 순간이 짧듯이 줄도 짧고, 시는 시작하자마자 거의 끝납니다. Dickinson의 시는 다르게 움직입니다. 네 줄짜리 연 세 개(<b>4행 연</b>)로 이루어집니다. 첫째 연은 희망이 무엇인지 말하고, 둘째 연은 폭풍 속에서 희망을 시험하며, 셋째 연은 희망이 대가로 “a crumb”조차 바란 적이 없다고 말합니다.</p>
      <p>형식을 분석하려면 이렇게 물어보세요. 시는 어떻게 나뉘어 있는가, 한 부분에서 다음 부분으로 가며 무엇이 달라지는가, 시인은 왜 이렇게 지었을까?</p>`,
    cam: { target: [ST.form - 0.4, 0.4, 0], az: -10, el: 10, dist: 46 }, lit: 'gold', look: {}, scene: 'form',
    fig: "네 계단 아래로",
  },
];

export const PLATES = {
  comp: { text: "비유하는 대상: 시인이 빗대는 것입니다.", facts: () => M.COMPARE.map(c => [c.kind, c.comp]) },
  main: { text: "설명 대상: 비교가 말하려는 것입니다.", facts: () => M.COMPARE.map(c => [c.kind, c.main]) },
  traits: { text: "각 비교가 건너 주는 특징입니다.", facts: () => M.COMPARE.map(c => [c.main, c.traits.join(', ')]) },
  hopeText: { text: "Dickinson의 시: 세 개의 4행 연 가운데 처음 두 연입니다.", facts: () => [['lines', `${M.HOPE.filter(l => l).length}`]] },
  birdLines: { text: "새를 계속 날게 하는 줄: 확장된 은유입니다.", facts: s => [["지금까지 표시한 것", `${M.birdAt(M.U(s, 'hope'))} of ${M.BIRD_LINES.length}`]] },
  frost: { text: "Frost의 시: 여덟 줄, 2행 연 네 개입니다.", facts: () => [["압운 구조", M.SCHEME]] },
  rhymes: { text: "각운이 쌍으로 이어집니다.", facts: s => { const k = M.pairAt(M.U(s, 'sound')); return [['now', `${M.END[2 * k]} / ${M.END[2 * k + 1]}`]]; } },
  allit: { text: "두운: 되풀이되는 첫소리입니다.", facts: () => M.ALLIT.map(a => [`${a.sound}-sound`, a.words.join(', ')]) },
  sentence: { text: "동사 자리가 비어 있는 문장 하나입니다.", facts: () => [] },
  word: { text: "동사: 사전적 의미는 매번 같고, 함축적 의미는 다릅니다.", facts: s => { const t = M.TONE.words[M.toneAt(M.U(s, 'tone'))]; return [['word', t.w], ['feels', t.feel]]; } },
  dial: { text: "문장이 풍기는 어조입니다. 차분함에서 위협적임까지 있습니다.", facts: () => [] },
  steps: { text: "네 개의 2행 연을 네 계단으로 나타냈습니다.", facts: () => [['couplets', `${M.STEPS.length}`]] },
  gold: { text: "황금빛 무언가가 계단마다 금빛을 잃습니다.", facts: s => [['couplet', `${Math.min(4, Math.floor(M.stepAt(M.U(s, 'form'))) + 1)} of ${M.STEPS.length}`]] },
};
