// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The essay and every example come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;

export const PAGES = [
  {
    kicker: "第6章", title: "論証を書く", sub: "主張、それを支えるもの、反対側",
    body: `
      <p class="lede">5章では、ほかの人の議論をテストしました。今度は、自分で組み立てます。</p>
      <p>意見文は、<b>主張</b>を述べ、<b>理由</b>と<b>根拠</b>でそれを支え、反対側に答え、最後に、その主張がなぜ大切かを読み手に思い出させて終わります。この章では、どの生徒にも意見がある問い、「学校は何時に始まるべきか」で、意見文を書きます。</p>`,
    cam: { target: [ST.funnel, -0.6, 0], az: 0, el: 8, dist: 57 }, lit: 'claim', look: {}, scene: 'funnel',
    fig: "トピックを絞って主張にする",
  },
  {
    kicker: "6.1 · 6年生", title: "論じられる主張", sub: "トピックから主張へ",
    body: `
      <p class="lede">強い主張は、<b>論じられる</b>（反対する人がいうる）もので、<b>具体的</b>で、<b>理由</b>がついています。</p>
      <p>トピックから始めて、絞っていきます。${M.FUNNEL.slice(0, 3).join(' → ')} → 主張：</p>
      ${q(M.CLAIM)}
      <p>主張のように見えて、そうではない文もあります。${M.TESTS.map(t => `“${t.not}”は${t.why}。`).join(' ')}</p>
      <p>主張は、たいてい導入の終わりに置きます。その前に、なぜその問いが大切かを読み手に示す文を、1、2文入れます。</p>`,
    cam: { target: [ST.funnel, -0.6, 0], az: -8, el: 8, dist: 55 }, lit: 'claim', look: {}, scene: 'funnel',
    fig: "絞って主張にする",
  },
  {
    kicker: "6.2 · 6年生", title: "本論段落", sub: "論点、根拠、説明",
    body: `
      <p class="lede">本論の段落は、どれも1つの理由を証明します。確かな型は、<b>論点</b>を示し、<b>根拠</b>をあげ、その根拠がなぜ論点を証明するのかを<b>説明</b>することです。</p>
      ${M.BODY.map(b => q(`<b>${b.part}:</b> ${b.text}`)).join('')}
      <p>説明は、書き手がいちばんよく省く部分ですが、いちばん大切です。根拠は、ひとりでは語りません。それが何を示すのか、あなたの主張とどうつながるのかを言いましょう。出典も示すと（“The American Academy of Pediatrics recommended…”）、読み手が信頼できます。</p>`,
    cam: { target: [ST.body, 0.4, 0], az: 0, el: 6, dist: 52 }, lit: 'writing', look: {}, scene: 'body',
    fig: "論点、根拠、説明",
  },
  {
    kicker: "6.3 · 7年生", title: "対立意見と再反論", sub: "相手側に答える",
    body: `
      <p class="lede"><b>対立意見</b>（counterclaim）は、反対側のいちばん強い論点です。<b>再反論</b>（rebuttal）は、それに答えます。</p>
      ${q(M.COUNTER)}${q(M.REBUT)}
      <p>反対側を取り上げても、あなたの議論は弱まりません。むしろ強まります。問いをよく考えたことが伝わりますし、読み手の疑いが固まる前に答えることができます。対立意見は公平に述べ、そのうえで、あなたの主張がそれでも成り立つ理由を示しましょう。</p>`,
    cam: { target: [ST.counter, -0.4, 0], az: 0, el: 8, dist: 47 }, lit: 'rebuttal', look: {}, scene: 'counter',
    fig: "押す力と、押し返す力",
  },
  {
    kicker: "6.4 · 6年生", title: "Transitions(つなぎ言葉)", sub: "部分をつなぐことば",
    body: `
      <p class="lede"><b>つなぎことば</b>（transitions）は、文章の各部分が次の部分とどうつながるかを示します。</p>
      <table class="data"><tr><th>つなぎことば</th><th>示すこと</th></tr>${M.JOINS.map((j, i) => `<tr><td><i>${j}</i></td><td>${M.JOIN_KIND[i]}</td></tr>`).join('')}</table>
      <p>それがないと、文章は、ばらばらの考えの一覧のように読めます。あれば、読み手は議論がどこへ向かうのかがいつもわかります。本当の関係を表すつなぎことばを選びましょう。対比には <i>however</i>、結果には <i>as a result</i>、例には <i>for example</i> です。</p>`,
    cam: { target: [ST.transitions, -0.2, 0], az: 0, el: 6, dist: 52 }, lit: 'joins', look: {}, scene: 'transitions',
    fig: "6つの部分、5つのつなぎ目",
  },
  {
    kicker: "6.5 · 7年生", title: "改まった文体と結論", sub: "真剣に受けとめてもらえる書き方",
    body: `
      <p class="lede">議論には、<b>改まった文体</b>を使います。俗語を使わず、正確なことばを選び、落ち着いた調子で、“you know what I mean” のような言い方はしません。</p>
      ${M.STYLES.map(s => q(`<b>${s.level}:</b> ${s.text}`)).join('')}
      <p><b>結論</b>は、議論から導かれます。主張を新しいことばで言い直し、理由をまとめ、それがなぜ大切かを読み手に残します。“A later start would let students arrive rested and ready to learn, which is the whole point of school.”</p>`,
    cam: { target: [ST.style, -1, 0], az: 0, el: 8, dist: 52 }, lit: 'version', look: {}, scene: 'style',
    fig: "くだけた文体から改まった文体へ",
  },
];

export const PLATES = {
  topics: { text: "トピックを、1段ずつ絞る。", facts: () => M.FUNNEL.slice(0, 3).map((t, i) => [`step ${i + 1}`, t]) },
  claim: { text: "主張：論じられ、具体的で、理由がある。", facts: () => [['claim', M.CLAIM]] },
  idea: { text: "書き手の考え。落ちながら絞られていく。", facts: s => [['step', `${Math.min(4, Math.floor(M.funnelAt(M.U(s, 'funnel'))) + 1)} / 4`]] },
  paragraph: { text: "3つの部分でできた本論の段落。", facts: () => M.BODY.map(b => [b.part, b.text]) },
  writing: { text: "いま書いている部分。", facts: s => [['part', M.BODY[Math.min(2, Math.floor(M.bodyAt(M.U(s, 'body'))))].part]] },
  link: { text: "説明は、根拠を論点に結びつける。", facts: () => [] },
  own: { text: "あなたの主張。持ちこたえている。", facts: () => [] },
  counterclaim: { text: "対立意見：反対側のいちばん強い論点。", facts: () => [['counterclaim', M.COUNTER]] },
  rebuttal: { text: "再反論：対立意見へのあなたの答え。", facts: () => [['rebuttal', M.REBUT]] },
  parts: { text: "意見文の各部分を、順に。", facts: () => M.PARTS.map((p, i) => [`${i + 1}`, p]) },
  joins: { text: "各部分を次につなぐ、つなぎことば。", facts: () => M.JOINS.map((j, i) => [j, M.JOIN_KIND[i]]) },
  steps: { text: "同じ考えを、くだけた言い方から改まった言い方へ。", facts: () => M.STYLES.map(s => [s.level, s.text]) },
  version: { text: "あなたの文が、改まった文体へ上っていく。", facts: s => [['now', M.STYLES[Math.min(2, Math.round(M.climb(M.U(s, 'style'))))].level]] },
};
