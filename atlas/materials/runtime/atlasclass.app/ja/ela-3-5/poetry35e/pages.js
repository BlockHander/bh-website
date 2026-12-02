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
    kicker: "第3章", title: "詩・劇・比喩表現", sub: "連、直ゆ、いんゆ、台本",
    body: `
      <p class="lede">詩や劇は、物語とはちがう作りになっています。そして、どんな形の書き手も、おどろきのある言葉を使って、読む人に思いうかべさせます。</p>
      ${poem(M.SHADOW.slice(0, 4), M.SRC.replace('stanzas 1–2', 'stanza 1'))}
      <p>図は、この詩を行のならんだ1ページとして見せます。赤いむすびに注目しましょう。韻をふむ行をむすんでいます。</p>`,
    cam: cam('stanza', 10, { az: -8, el: 6, dx: -1.2, dy: 0.2 }), lit: 'stRhymes', look: {}, scene: 'stanza',
    fig: "韻をむすんだ詩",
  },
  {
    kicker: "3.1 · 3–4年生", title: "詩の部分", sub: "行、連、韻、リズム",
    body: `
      <p class="lede">詩は、ページのはしまで続く文ではなく、<b>行</b>で書かれます。行は、物語の段落のように、<b>連</b>にまとめられます。</p>
      ${poem(M.SHADOW, M.SRC)}
      <ul class="rules">
        <li>この詩は、${M.STANZAS}つの連に${M.LINES}行あります。（詩のつづきには、あと2つ連があります。）</li>
        <li><b>韻</b>は、同じ音でおわる言葉です。ここでは、行が2つずつ韻をふんでいます: ${M.RHYMES.map(r => `<i>${r[2]}</i>`).join(', ')}。</li>
        <li><b>リズム</b>は、声に出して読むときに聞こえる拍です。たたいてみましょう。“I <b>have</b> a <b>lit</b>tle <b>sha</b>dow.” 一定の拍は<b>meter</b>（韻律）といいます。</li>
      </ul>
      <p>詩について書くときは、段落や文ではなく、<b>連</b>と<b>行</b>と言います。“In stanza 2, line 3, the shadow shoots up.”</p>`,
    cam: cam('stanza', 10, { az: 6, el: 4, dx: -1.2, dy: 0.2 }), lit: 'stPoem', look: {}, scene: 'stanza',
    fig: "2つの連、4組の韻",
  },
  {
    kicker: "3.2 · 4–5年生", title: "直ゆとあんゆ", sub: "あるものを、別のものにたとえる",
    body: `
      <p class="lede"><b>直ゆ</b>は、ちがう2つのものを、<b>like</b>や<b>as</b>を使ってくらべます。<b>あんゆ</b>は、その言葉を使わずにくらべます。あるものが別のもので<i>ある</i>と言います。</p>
      ${quote(S.line, "Stevenson, “My Shadow,” stanza 2, line 3")}
      <p>かげは、${S.comp}にたとえられています。ボールのとくちょうが、すべてかげに合うわけではありません。意味が通るものだけが、うつります。</p>
      ${rows(["ボールのとくちょう", "かげに合うか"], S.traits.map(([t, f]) => [t, f ? 'yes' : 'no']))}
      ${quote(M.METAPHOR.line, "Atlasのために書いたあんゆ")}
      <p>ろうかは、本当の川ではありません。ただ、${M.METAPHOR.carries}のです。</p>`,
    cam: cam('simile', 10.5, { az: 6, el: 6, dy: 0.2 }), lit: 'smTraits', look: {}, scene: 'simile',
    fig: "直ゆでうつるもの",
  },
  {
    kicker: "3.3 · 4–5年生", title: "ぎ人法とこ大ひょうげん", sub: "ものを生きているようにし、ほんとうより大きく言う",
    body: `
      <p class="lede"><b>ぎ人法</b>は、人ではないものに、人のうごきや気持ちをあたえます。</p>
      ${quote(M.PERS.line, "Atlas用に作成")}
      <p>車は、本当にはせきをしたり、うめいたり、ことわったりできません。人のうごきを使うと、古い車がくるしそうに走るのが聞こえて、坂をがんばってのぼるようすが目にうかびます。</p>
      <p><b>こ大ひょうげん</b>は、だれも本当とは思わない、とても大きなおおげさな言い方です。“${M.HYPER.line}”は、${M.HYPER.means}という意味です。</p>
      <p>どちらも<b>ひゆ</b>の仲間です。言葉どおりの意味よりも多くのことや、ちがうことを言う言葉です。</p>`,
    cam: cam('pers', 9, { az: -8, el: 6, dx: 0.4, dy: 0 }), lit: 'psHuman', look: {}, scene: 'pers',
    fig: "人のようにふるまう車",
  },
  {
    kicker: "3.4 · 4–5年生", title: "イディオム、ことわざ、格言", sub: "言葉どおりの意味ではない言い方",
    body: `
      <p class="lede"><b>イディオム</b>は、意味が言葉とはちがう言い方です。格言やことわざは、教えをくれる古い言い方です。</p>
      ${rows(['saying', 'kind', "言葉が言うこと", "意味"], M.IDIOMS.map(i => [i.say, i.kind, i.literal, i.means]))}
      <p>図では、ポインターが、言葉がえがく絵から、その言い方の意味へゆれます。ひとつひとつの言葉では意味が通らないときは、イディオムではないかと考えましょう。</p>`,
    cam: cam('idiom', 12.5, { az: 6, el: 4, dx: 0.6 }), lit: 'idMeaning', look: {}, scene: 'idiom',
    fig: "言葉から意味へ",
  },
  {
    kicker: "3.5 · 4年生", title: "劇", sub: "えんじるために書かれた物語",
    body: `
      <p class="lede"><b>劇</b>（ドラマ）は、ぶたいの上で、えんじる人が話す物語です。<b>台本</b>として書かれます。</p>
      ${quote(script, "“The Lost Mitten”、Atlasのために書いたもの")}
      <ul class="rules">
        <li><b>登場人物</b>の一覧は、だれが劇に出るかを書いています。</li>
        <li><b>場面せっ定</b>は、いつ、どこで起こるかを教えます。</li>
        <li><b>せりふ</b>は、登場人物が言うことです。1行ごとに、話す人の名前から始まります。</li>
        <li><b>ト書き</b>は、かっこの中にななめの字で書かれ、えんじる人にどう動き、どう話すかを教えます。声に出して読みません。</li>
      </ul>
      <p>劇は、章ではなく、<b>幕</b>と<b>場</b>に分かれます。</p>`,
    cam: cam('stage', 12.5, { az: 8, el: 8, dx: -1.6, dy: -0.4 }), lit: 'drScript', look: {}, scene: 'stage',
    fig: "台本とぶたい",
  },
  {
    kicker: "3.6 · 3–5年生", title: "音とイメージ", sub: "聞こえ、見え、感じる言葉",
    body: `
      <p class="lede">書き手は、音のひびきと、心にうかぶ絵のために、言葉をえらびます。</p>
      <ul class="rules">
        <li><b>オノマトペ</b>は、指すものの音に似た言葉です: ${M.SOUNDS.map(s => `<i>${s}</i>`).join(', ')}。</li>
        <li><b>頭韻</b>は、近くにならんだ言葉が、同じ音で始まることです: “${M.ALLIT}”</li>
        <li><b>イメージ表現</b>は、感覚にうったえる言葉です。</li>
      </ul>
      ${rows(['sense', 'words'], M.IMAGERY)}
      <p>1つ1つのえらびが何をくわえるかを考えましょう。“Thunder grumbled”は、音であり、気分でもあります。おこったように聞こえるあらしです。</p>`,
    cam: cam('sound', 13, { az: -6, el: 4, dx: 3.4 }), lit: 'snWord', look: {}, scene: 'sound',
    fig: "広がっていく音の言葉",
  },
];

export const PLATES = {
  stPoem: { text: "1本のぼうが、詩の1行です。長さは行の長さです。すき間が連をわけます。", facts: () => [['lines', String(M.LINES)], ['stanzas', String(M.STANZAS)]] },
  stRhymes: { text: "1本のむすびが、韻をふむ2つの行をむすびます。", facts: () => M.RHYMES.map(r => [`${r[0] + 1}行めと${r[1] + 1}行め`, r[2]]) },
  smComp: { text: `${S.comp}: かげがたとえられているもの。`, facts: () => [['comparison', S.comp]] },
  smMain: { text: `${S.main}: 直ゆが話していること。`, facts: () => [["主題", S.main]] },
  smTraits: { text: "合うとくちょうはうつり、ほかは残ります。", facts: () => S.traits.map(([t, f]) => [t, f ? "うつる" : 'stays']) },
  psCar: { text: "車。人ではありません。", facts: () => [['thing', M.PERS.thing]] },
  psHuman: { text: "書き手が車にあたえた、人のうごき。", facts: () => M.PERS.human.map((w, i) => [`action ${i + 1}`, w]) },
  idSaying: { text: "言い方を、言葉どおりに。", facts: () => [['saying', M.IDIOMS[0].say]] },
  idLiteral: { text: "言葉が文字どおりに言うこと。", facts: () => [['literal', M.IDIOMS[0].literal]] },
  idMeaning: { text: "その言い方の意味。", facts: () => [['meaning', M.IDIOMS[0].means]] },
  drScript: { text: "台本を1行ずつ。赤い行が、いま読んでいる行です。", facts: s => [['now', M.SCRIPT[M.line5(s.c)][0]]] },
  drStage: { text: "えんじる人が台本をえんじる場所。", facts: () => [['setting', "雪のふる遊び場"]] },
  snWord: { text: "指すものの音に似た言葉。", facts: s => [['word', M.word6(s.c)]] },
  snRipples: { text: "音が広がっていく。", facts: () => [['kind', 'onomatopoeia']] },
};
