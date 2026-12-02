// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The essay plan, the story and every example come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;

export const PAGES = [
  {
    kicker: "第7章", title: "説明文と物語文を書く", sub: "わかりやすく説明すること、そして物語をうまく語ること",
    body: `
      <p class="lede">説明文は、読み手が理解できるように、トピックを説明します。物語文は、読み手がその中を生きられるように、物語を語ります。</p>
      <p>どちらも、順序が大切です。説明文は、事実をセクションに分けます。物語は、出来事を順に並べ、どの場面にいちばん多くのことばを使うかを決めます。図は、${M.TOPIC.toLowerCase()}についての事実を、文章のセクションに分けるところから始まります。</p>`,
    cam: { target: [ST.organize, 0.4, 0], az: 0, el: 8, dist: 57 }, lit: 'topic', look: {}, scene: 'organize',
    fig: "事実をセクションに",
  },
  {
    kicker: "7.1 · 6年生", title: "説明文を組み立てる", sub: "導入、セクション、結論",
    body: `
      <p class="lede">説明文は、トピックを紹介し、関連する情報をセクションにまとめ、結論で終わります。</p>
      <p>トピック、${M.TOPIC.toLowerCase()}は、3つのセクションに分かれます。${M.SECTIONS.join(', ')}。${M.SECTIONS.map((sct, i) => `${sct}の下に：${M.FACTS.filter(f => f.sec === i).map(f => f.text).join('; ')}。`).join(' ')}</p>
      <p>各セクションは1つの段落になり、その内容を読み手に伝える話題の文がつきます。長いレポートでは、見出しも役立ちます。結論は、各セクションをまとめます。これらの事実は、なぜ大切なのでしょうか。</p>`,
    cam: { target: [ST.organize, 0.4, 0], az: -8, el: 10, dist: 52 }, lit: 'facts', look: {}, scene: 'organize',
    fig: "3つのセクション",
  },
  {
    kicker: "7.2 · 7年生", title: "トピックを展開する", sub: "事実、定義、細部、例、引用",
    body: `
      <p class="lede">トピックは、いろいろな種類の、<b>関連のある</b>支えで展開します。</p>
      <table class="data"><tr><th>種類</th><th>ウミガメについて</th></tr>${M.SUPPORT.map(s => `<tr><td>${s.kind}</td><td>${s.ex}</td></tr>`).join('')}</table>
      <p><b>正確なことば</b>を使いましょう。“baby turtle thing” ではなく <i>hatchling</i> です。読み手が知らないかもしれないことばは、定義します。そして、改まった文体を保ちます。説明文は説明するもので、おしゃべりではありません。</p>`,
    cam: { target: [ST.support, -0.4, 0], az: 0, el: 6, dist: 52 }, lit: 'adding', look: {}, scene: 'support',
    fig: "5種類の支え",
  },
  {
    kicker: "7.3 · 6年生", title: "物語を順に語る", sub: "語り手、登場人物、順序",
    body: `
      <p class="lede">物語文は、状況と語り手を示すところから始まり、はっきりした順序で出来事を進めます。</p>
      <p>物語：${M.STORY.map((t, i) => `(${i + 1}) ${t}`).join('; ')}。</p>
      <p>語り手は${M.NARRATOR}です。どの出来事も、次の出来事につながります。タグが Maya を Alder Lane へ向かわせ、なかった番号が近所の人へ向かわせ、その人が Birch Street へ向かわせます。原因がはっきりした物語は、どこかへ向かっていると感じられます。</p>`,
    cam: { target: [ST.sequence - 1, 0.6, 0], az: 0, el: 6, dist: 52 }, lit: 'narrator', look: {}, scene: 'sequence',
    fig: "順に並んだ5つの出来事",
  },
  {
    kicker: "7.4 · 7年生", title: "テンポ、会話、描写", sub: "大切なところで、ゆっくりにする",
    body: `
      <p class="lede"><b>テンポ</b>（pacing）は、物語が進む速さです。じょうずな書き手は、ふつうの部分は要約し、大切な場面ではゆっくりにします。</p>
      <p>探すところは、数文で語れます。ドアのところの場面には、1ページがふさわしいです。${M.SLOW.join(', ')}。具体的な<b>描写</b>（見えるもの、音、気持ち）と<b>会話</b>は、時間をゆっくりにして、読み手が Maya と同じようにその瞬間を感じられるようにします。</p>
      ${q("“Scout?” the girl whispered. The dog’s whole body was shaking, and then he was in her arms, rain and all.")}
      <p>どの場面についても問いましょう。ここは、急いで通りぬけるところか、じっくり入りこむところか。</p>`,
    cam: { target: [ST.pacing, 0.4, 0], az: 0, el: 8, dist: 47 }, lit: 'moment', look: {}, scene: 'pacing',
    fig: "のばされた、重要な瞬間",
  },
  {
    kicker: "7.5 · 8年生", title: "時間の移り変わりと、結末", sub: "読み手を運ぶつなぎことば",
    body: `
      <p class="lede">物語が時間や場所をとぶとき、<b>つなぎことば</b>が読み手に知らせます。過去へもどることを、<b>回想</b>（flashback）といいます。</p>
      ${M.SHIFTS.map(s => q(s.words)).join('')}
      <p>“Four years earlier” は、読み手を過去へ連れていき、“Now” は連れもどします。回想は、なぜ迷い犬が Maya にとってそれほど大切なのかを説明します。彼女自身が、ペットを失ったことがあるからです。</p>
      <p>物語の<b>結論</b>は、起こったことをふり返ります。ただ “and then I went home” ではなく、Maya が理解したことです。“I never found Pepper. But I knew exactly what that girl felt, and I was glad I had knocked.”</p>`,
    cam: { target: [ST.shift, 0.2, 0], az: 0, el: 6, dist: 49 }, lit: 'bridges', look: {}, scene: 'shift',
    fig: "過去へ、そしてもどる",
  },
];

export const PLATES = {
  topic: { text: "文章のトピック。", facts: () => [['topic', M.TOPIC]] },
  sections: { text: "セクション：トピックの各部分に1つずつ。", facts: () => M.SECTIONS.map((s, i) => [`section ${i + 1}`, s]) },
  facts: { text: "事実。それぞれ、そのセクションに置かれる。", facts: () => [['facts', `${M.FACTS.length}`]] },
  subject: { text: "トピックが、その支えの中心にある。", facts: () => [['topic', M.TOPIC]] },
  kinds: { text: "5種類の支え。", facts: () => M.SUPPORT.map(s => [s.kind, s.ex]) },
  adding: { text: "いま加えている支え。", facts: s => { const k = M.SUPPORT[M.supportAt(M.U(s, 'support'))]; return [['kind', k.kind], ['example', k.ex]]; } },
  line: { text: "物語の出来事を、順に。", facts: () => [['events', `${M.STORY.length}`]] },
  events: { text: "どの出来事も、次の出来事へつながる。", facts: () => M.STORY.map((t, i) => [`${i + 1}`, t]) },
  narrator: { text: "Maya、語り手。", facts: () => [["視点", M.NARRATOR]] },
  summarized: { text: "すばやく、要約して語られる出来事。", facts: () => [] },
  moment: { text: "ゆっくりにされた、重要な瞬間。", facts: () => M.SLOW.map((t, i) => [`detail ${i + 1}`, t]) },
  now: { text: "物語の現在。", facts: () => M.SHIFTS.filter(s => s.when === 'now').map(s => [s.at, s.words]) },
  past: { text: "過去：回想。", facts: () => M.SHIFTS.filter(s => s.when === 'past').map(s => [s.at, s.words]) },
  bridges: { text: "読み手を時から時へ運ぶ、つなぎことば。", facts: () => [['back', "“Four years earlier”"], ['forward', '“Now”']] },
  reader: { text: "物語がいまどこにいるか、瞬間ごとに。", facts: s => [["いまは", M.SHIFTS[Math.min(2, Math.floor(M.shiftU(M.U(s, 'shift'))))].at]] },
};
