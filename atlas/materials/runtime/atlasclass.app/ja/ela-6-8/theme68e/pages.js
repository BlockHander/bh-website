// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The story and every line quoted come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;
const story = M.PARTS.map(p => q(p.lines.map(i => M.STORY[i]).join(' '))).join('');

export const PAGES = [
  {
    kicker: "第2章", title: "テーマと視点", sub: "物語が何を意味するか、そして誰が語っているか",
    body: `
      <p class="lede">物語は、何が起こるかだけではありません。出来事の下には<b>主題</b>（theme）があり、どの物語も<b>視点</b>（point of view）から語られます。</p>
      <p>この章では、とても短い物語 “The Seed Jars” を読みます。</p>
      ${story}`,
    cam: { target: [ST.theme + 0.5, 0.6, 0], az: 0, el: 6, dist: 60 }, lit: 'theme', look: {}, scene: 'theme',
    fig: "細部が主題へと立ちのぼる",
  },
  {
    kicker: "2.1 · 6年生", title: "話題と主題", sub: "1つのことばか、1つのメッセージか",
    body: `
      <p class="lede"><b>話題</b>（topic）は、物語が何についてかを、1語か2語で言ったものです。<b>主題</b>は、その話題について物語が何を言っているかを、1つの文で言ったものです。</p>
      <p>“The Seed Jars” の話題は${M.TOPIC}です。その主題は、気前のよさについての主張です。「${M.THEME}」</p>
      <p>物語は、主題をめったに書きません。細部から、とくに何が変わるか、対立がどう終わるかから、読みとります。ここでは、${M.DETAILS.filter(d => d.theme).map(d => d.text).join(', ')}。“${M.DETAILS.find(d => !d.theme).text}” のような細部が主題より下にあるのが、ポイントです。すべての細部が主題を運ぶわけではないのです。</p>
      <p>主題は、1つのことば（“generosity”）ではなく、あらすじのまとめ（“a man lends seeds”）でもありません。試してみましょう。この物語をこえて、人生にもあてはまりますか。</p>`,
    cam: { target: [ST.theme + 0.5, 0.6, 0], az: -8, el: 8, dist: 54 }, lit: 'theme', look: {}, scene: 'theme',
    fig: "主題を運ぶ4つの細部",
  },
  {
    kicker: "2.2 · 7年生", title: "主題はどう育つか", sub: "始め、中ほど、終わりが、それぞれ加える",
    body: `
      <p class="lede">主題は、文章全体を通して作られます。各部分が、それぞれの役目を果たします。</p>
      <p>${M.DEVELOP.map(d => `<b>${d.part}</b>は${d.adds}。`).join(' ')}</p>
      <p>主題がどう育つかを分析するには、物語がどこから始まるか、何が登場人物を試すか、対立がどう決着するかを見ます。終わりは、始めを裏づけたり、ひっくり返したりすることがよくあります。笑っていた近所の人たちが、種を持ってくる人たちなのです。</p>`,
    cam: { target: [ST.develop, 0.4, 0], az: 0, el: 6, dist: 52 }, lit: 'growth', look: {}, scene: 'develop',
    fig: "主題を、部分ごとに",
  },
  {
    kicker: "2.3 · 6年生", title: "客観的な要約", sub: "重要な出来事を、順に、意見なしで",
    body: `
      <p class="lede"><b>要約</b>（summary）は、おもな出来事を、順に、自分のことばで、短く語り直したものです。<b>客観的な</b>要約は、あなたの意見をふくみません。</p>
      <p>図では、それぞれの文が分けられます。重要な出来事は入れます。${M.SORT.filter(d => d.keep).map(d => d.text).join('; ')}。意見（“${M.SORT.filter(d => d.why === 'an opinion').map(d => d.text).join('”, “')}”）と小さな細部（“${M.SORT.find(d => d.why === 'a minor detail').text}”）は切りすてます。</p>
      <p>意見かどうかのテスト：ほかの人が、もっともな理由で反対するかもしれませんか。小さな細部かどうかのテスト：それがなくても、物語の意味は通りますか。</p>`,
    cam: { target: [ST.summary, 0.4, 0], az: 0, el: 8, dist: 52 }, lit: 'sumtray', look: {}, scene: 'summary',
    fig: "要約を分ける",
  },
  {
    kicker: "2.4 · 6年生", title: "Point of view", sub: "誰が物語を語るか、そして語り手がどれだけ知っているか",
    body: `
      <p class="lede"><b>視点</b>は、物語が語られる立場です。</p>
      <p><b>一人称</b>では、登場人物が “I” を使って物語を語ります。${M.SAMPLES.first}私たちは、その登場人物が知っていることと考えていることしか知りません。</p>
      <p><b>三人称限定</b>では、物語の外にいる語り手が “he”、“she”、“they” を使いますが、1人の登場人物の考えだけをたどります。${M.SAMPLES.limited}</p>
      <p><b>全知の三人称</b>では、語り手がすべての登場人物の考えを、そして未来さえも知っています。${M.SAMPLES.omni}</p>
      <p>視点が、読み手が何を知れるかを決めます。一人称の語り手は、ほかの人について思いちがいをしているかもしれません。私たちは、その人たちを外側からしか見ないからです。</p>`,
    cam: { target: [ST.pov - 1, 1.2, 0], az: 0, el: 10, dist: 50 }, lit: 'narrator', look: {}, scene: 'pov',
    fig: "3つの視点",
  },
  {
    kicker: "2.5 · 8年生", title: "劇的アイロニー", sub: "読み手が、登場人物より多くを知っているとき",
    body: `
      <p class="lede"><b>劇的アイロニー</b>（dramatic irony）は、登場人物が知っていることと、読み手が知っていることとの差です。</p>
      <p>“The Seed Jars” を別の語り方で想像してみましょう。秋に、読み手には${M.IRONY.secret}ことが示されますが、一方で${M.IRONY.thinks}。彼が心配する場面は、どれも、これまでとちがって読めます。彼が知らないことを、私たちは知っているからです。</p>
      <p>この差は、<b>サスペンス</b>（彼は間に合って気づくだろうか）や<b>ユーモア</b>（登場人物が自信満々にまちがえる）を生むことがあります。これを見つけたら、読み手に秘密を教えることで、作者が何を得るのかを考えましょう。</p>`,
    cam: { target: [ST.irony, 0.6, 0], az: 24, el: 14, dist: 46 }, lit: 'secret', look: {}, scene: 'irony',
    fig: "壁のむこう",
  },
];

export const PLATES = {
  story: { text: "“The Seed Jars” を、1行ずつ。細部はここから来ます。", facts: () => [['lines', `${M.STORY.length}`]] },
  theme: { text: "主題：物語が話題について何を言っているか、1つの文で。", facts: () => [['topic', M.TOPIC], ['theme', M.THEME]] },
  details: { text: "物語の細部。4つが主題を運び、1つは運びません。", facts: () => [["主題を運ぶ", `${M.DETAILS.filter(d => d.theme).length} of ${M.DETAILS.length}`]] },
  parts: { text: "物語の始め、中ほど、終わり。", facts: () => [['parts', M.PARTS.map(p => p.name).join(', ')]] },
  growth: { text: "各部分のあと、主題がどれだけできあがっているか（読みとり）。", facts: s => { const p = M.developAt(M.U(s, 'develop')); const d = M.DEVELOP[Math.min(2, Math.floor(p))]; return [['part', d.part], ['adds', d.adds]]; } },
  sumtray: { text: "要約：重要な出来事だけを、順に。", facts: () => [['kept', `${M.SORT.filter(d => d.keep).length}`]] },
  cutbin: { text: "客観的な要約が入れないもの。", facts: () => [['cut', `${M.SORT.filter(d => !d.keep).length}`]] },
  items: { text: "物語についての文を、1つずつ分けます。", facts: s => { const d = M.SORT[M.sortAt(M.U(s, 'summary'))]; return [["これ", d.text], ['is', d.why]]; } },
  cast: { text: "物語の登場人物。", facts: () => [['characters', M.CAST.join(', ')]] },
  narrator: { text: "語り手：物語を語る声。", facts: s => [["視点", M.POVS[M.povAt(M.U(s, 'pov'))].name]] },
  view: { text: "語り手に見えるもの：語りが入りこめる心。", facts: s => { const P = M.POVS[M.povAt(M.U(s, 'pov'))]; return [["入った心", P.sees.map(i => M.CAST[i]).join(', ')]]; } },
  wall: { text: "登場人物と真実のあいだにあるもの。", facts: () => [] },
  secret: { text: "読み手は知っていて、登場人物は知らないこと。", facts: () => [['secret', M.IRONY.secret]] },
  character: { text: "Mr. Abara、壁の手前側にいる。", facts: () => [['thinks', M.IRONY.thinks.replace('Mr. Abara thinks ', '')]] },
  reader: { text: "読み手。壁のむこうが見える。", facts: () => [] },
};
