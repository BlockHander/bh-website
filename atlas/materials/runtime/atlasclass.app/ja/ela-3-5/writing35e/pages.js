// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The report and the story come from model.js. Kickers name the Common Core standards.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sample = t => `<p style="font: italic 16px/1.5 var(--serif); color: var(--strong); padding-left: 14px; border-left: 2px solid var(--red)">${t}</p>`;

export const PAGES = [
  {
    kicker: "第6章", title: "説明文と物語文を書く", sub: "事実はグループに、物語はじゅんじょに",
    body: `
      <p class="lede">説明する文章は、読む人に話題について教えます。物語の文章は、お話を語ります。どちらも計画が必要です。</p>
      <p>${M.TOPIC.toLowerCase()}についてのレポートを書く前に、事実を分けましょう。図では、事実が1つずつ、その小さな話題の箱に入ります: ${M.GROUPS.join(', ')}。</p>
      <p>箱の1つ1つが、1つの段落になります。このステップで、メモの山がレポートになります。</p>`,
    cam: cam('sortbox', 11, { az: -8, el: 8, dy: 0.6 }), lit: 'gbFacts', look: {}, scene: 'sortbox',
    fig: "小さな話題に分けた事実",
  },
  {
    kicker: "6.1 · 3–5年生", title: "はじめに書いて、まとめる", sub: "レポートの形",
    body: `
      <p class="lede">説明する文章は、まず<b>話題を紹介</b>して、それから<b>関係のある情報をまとめ</b>ます。</p>
      ${rows(['subtopic', 'facts'], M.GROUPS.map((g, i) => [g, M.FACTS.filter(f => f[1] === i).map(f => f[0]).join('; ')]))}
      <p>グループごとに、自分の段落があり、自分の<b>見出し</b>がつくこともよくあります。絵、図、グラフも説明の助けになります。</p>
      ${sample("Octopuses are some of the strangest animals in the sea. They have amazing bodies, clever ways to catch food, and even cleverer ways to hide.")}
      <p>このはじめの文章は、話題の名前をあげ、3つのグループを予告しています。</p>`,
    cam: cam('sortbox', 11, { az: 8, el: 6, dy: 0.6 }), lit: 'gbBoxes', look: {}, scene: 'sortbox',
    fig: "3つの小さな話題、3つの段落",
  },
  {
    kicker: "6.2 · 4–5年生", title: "話題をふくらませる", sub: "事実、定義、例、引用",
    body: `
      <p class="lede">段落は、いろいろな種類の情報で考えを<b>ふくらませる</b>と、強くなります。</p>
      ${rows(['kind', 'example'], M.KINDS)}
      <p>種類をまぜましょう。定義は新しい言葉の助けになります。例は事実を思いうかべやすくします。専門家の引用は、重みをくわえます。</p>
      <p>さいごに、話題をまとめる<b>むすびの文</b>をそえます。“Octopuses survive by being clever.”</p>`,
    cam: cam('develop', 9.5, { az: -6, el: 6, dx: -0.6, dy: 0.6 }), lit: 'dvPieces', look: {}, scene: 'develop',
    fig: "つみ上げられた話題",
  },
  {
    kicker: "6.3 · 4–5年生", title: "正確な言葉", sub: "ほぼ合っている言葉ではなく、ぴったりの言葉",
    body: `
      <p class="lede"><b>正確な</b>言葉は、言いたいことをそのまま言います。読む人が見て、聞いて、わかる助けになります。</p>
      ${rows(['vague', 'precise'], M.PRECISE)}
      <p>説明する文章では、その分野の言葉である<b>専門用語</b>も使います: ${M.DOMAIN.map(w => `<i>${w}</i>`).join(', ')}。どの言葉も、はじめて使うときに説明しましょう。</p>
      <p>物語でも、力強い動詞や感覚の言葉が同じはたらきをします。“the dog went”ではなく、“the dog bolted”と書きます。</p>`,
    cam: cam('precise', 9.5, { az: 6, el: 4, dx: -1.2, dy: 0 }), lit: 'prPrecise', look: {}, scene: 'precise',
    fig: "あいまいな言葉を取りかえる",
  },
  {
    kicker: "6.4 · 3–5年生", title: "物語を書く", sub: "語り手、人物、じゅんばんに起こる出来事",
    body: `
      <p class="lede"><b>物語の文章</b>（ナラティブ）は、本当の出来事やそうぞうの出来事を語ります。まず、<b>状きょう</b>をととのえます。だれが、どこで、何が起こっているかです。</p>
      ${rows(['part', 'event'], M.STORY)}
      <p>語り手と人物は、早めに紹介します。それから、出来事を意味が通るじゅんじょで進め、1つが次につながるようにします。</p>
      <p>よい物語は、<b>問題</b>を中心にしています。ここでは、Maya が高とびこみ台をこわがることです。</p>`,
    cam: cam('timeline', 11, { az: -8, el: 8, dy: 0.4 }), lit: 'tlMaya', look: {}, scene: 'timeline',
    fig: "物語を、出来事ごとに",
  },
  {
    kicker: "6.5 · 3〜5年生", title: "言わずに、見せる", sub: "会話と描写",
    body: `
      <p class="lede">人物の気持ちを読む人に言ってしまうかわりに、行動、会話、くわしい書き方で<b>見せ</b>ましょう。</p>
      ${sample(M.TELL)}
      <p>これは、言ってしまう書き方です。こちらが、見せる書き方です。</p>
      ${sample("Maya’s knees shook on the ladder. She counted the steps out loud. At the top, her toes curled over the edge. “Is it always this high?” she whispered.")}
      <p>読む人は、Maya がふあんなのだと気づいて、いっしょにふあんを感じます。<b>会話</b>（人物が言うこと）と<b>描写</b>（人物がすることと、見たり聞いたり感じたりできること）が、見せるはたらきをします。</p>`,
    cam: cam('show', 10, { az: 6, el: 4, dy: 0.4 }), lit: 'swShow', look: {}, scene: 'show',
    fig: "人物のまわりに集まる、見せるくわしい書き方",
  },
  {
    kicker: "6.6 · 3–5年生", title: "つなぎの言葉と結び", sub: "時間をたどり、よくおわる",
    body: `
      <p class="lede"><b>つなぎの言葉</b>（トランジション）は、いつ起こるかを読む人に教え、物語が場所や人のあいだを動くのを助けます。</p>
      ${rows(["見せるために", 'transitions'], M.TRANSITIONS)}
      <p>図では、Maya の物語が1本の線に、お父さんの物語が別の線にあります。<i>Meanwhile</i>と<i>at the same moment</i>が、2本のあいだをジャンプします。</p>
      <p>出来事から自然につながって、終わった感じをあたえる<b>結び</b>でしめくくります。</p>
      ${sample(M.ENDING)}`,
    cam: cam('tracks', 11, { az: -6, el: 6 }), lit: 'trToken', look: {}, scene: 'tracks',
    fig: "つなぎの言葉でつながった、出来事の2本の線",
  },
];

export const PLATES = {
  gbBoxes: { text: "小さな話題ごとに1つの箱。どれも1つの段落になる。", facts: () => M.GROUPS.map((g, i) => [g, `${M.FACTS.filter(f => f[1] === i).length} facts`]) },
  gbFacts: { text: "事実。1つ1つが、その小さな話題に分けられる。", facts: () => M.FACTS.map(([t, g]) => [M.GROUPS[g], t]) },
  dvTopic: { text: "段落がふくらませる話題。", facts: () => [['topic', "タコがかくれるしかた"]] },
  dvPieces: { text: "情報の種類ごとに、話題に何かがくわわる。", facts: () => M.KINDS.map(([k]) => [k, 'added']) },
  prVague: { text: "あいまいな言葉。ほぼ合っている。", facts: () => M.PRECISE.map(p => [p[0], '→ ' + p[1]]) },
  prPrecise: { text: "正確な言葉。ぴったり合っている。", facts: () => M.PRECISE.map(p => [p[1], "かわりに " + p[0]]) },
  tlEvents: { text: "出来事を、じゅんばんに。", facts: () => M.STORY.map(([p, t]) => [p, t]) },
  tlMaya: { text: "Maya が物語の中を進む。", facts: s => [['now', M.STORY[Math.round(M.walk4(s.c))][1]]] },
  swTell: { text: "言ってしまう文。", facts: () => [['telling', M.TELL]] },
  swMaya: { text: "はしごの上にいる Maya。", facts: () => [['feeling', "nervous（言わずに、見せた）"]] },
  swShow: { text: "気持ちを見せるくわしい書き方。", facts: () => M.SHOW.map((t, i) => [`detail ${i + 1}`, t]) },
  trTracks: { text: "同時に起こる、出来事の2本の線。", facts: () => M.TRACKS.map((t, r) => [r ? "Dad" : "マヤ", t.join(' → ')]) },
  trToken: { text: "いまの物語の場所と、そこへつれてきたつなぎの言葉。", facts: s => [['transition', M.HOPS[M.hop6(s.c)][0]]] },
};
