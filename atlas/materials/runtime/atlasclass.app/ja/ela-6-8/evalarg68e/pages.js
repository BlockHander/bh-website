// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The argument, its facts and every example come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const [r1, r2, r3] = M.REASONS;

export const PAGES = [
  {
    kicker: "第5章", title: "論証を評価する", sub: "その主張は、よくささえられているか",
    body: `
      <p class="lede"><b>議論</b>は、ある主張が正しいと、あなたに思わせようとします。受け入れる前に、どれくらいよく組み立てられているかをためしましょう。</p>
      <p>この章では、生徒が学校の委員会に出した手紙の中の1つの議論をくらべます。“${M.CLAIM}” 図は、これを建てもののように組み立てます。いちばん上に主張、それをささえる理由、いちばん下にしょうこです。</p>`,
    cam: { target: [ST.build, -0.4, 0], az: 0, el: 8, dist: 53 }, lit: 'claim', look: {}, scene: 'build',
    fig: "論証を組み立てる",
  },
  {
    kicker: "5.1 · 6年生", title: "主張、理由、しょうこ", sub: "議論の3つの部分",
    body: `
      <p class="lede"><b>主張</b>は、書き手があなたに信じてほしいことです。<b>理由</b>は、なぜそれが正しいかを言います。<b>しょうこ</b>（事実、数、例、専門家の話）は、それぞれの理由が正しいことを見せます。</p>
      <p>手紙は、3つの理由をあげています。“${r1.reason}”: そのしょうこは、${r1.evidence}ということです。“${r2.reason}”: ${r2.evidence}。</p>
      <p>3つめの理由“${r3.reason}”には、しょうこがまったくなく、しかもみんなに当てはまるわけでもありません。図では、その下に何もなく、かたむいています。議論をたどるときは、どの理由にもしょうこがあるかたしかめましょう。しょうこのない理由は、主張をささえません。</p>`,
    cam: { target: [ST.build, -0.4, 0], az: -10, el: 10, dist: 48 }, lit: 'reasons', look: {}, scene: 'build',
    fig: "下に何もない理由",
  },
  {
    kicker: "5.2 · 8年生", title: "関係があって、じゅうぶんなしょうこ", sub: "合っているか。数はたりているか",
    body: `
      <p class="lede">よいしょうこは<b>関係がある</b>ものです。ささえる理由について書いています。そして<b>じゅうぶん</b>です。なっとくさせるのに、たりる数があります。</p>
      <p>理由“${r1.reason}”のために、3つのしょうこが出されています。${M.OFFERED.map(o => `“${o.text}”は${o.relevant ? 'relevant' : 'irrelevant'}。`).join(' ')}</p>
      <p>関係のある事実が1つあれば助けになります。ちがう種類の資料（専門家の見つけたことと地元の調査）から2つあれば、ずっと強くなります。関係のないしょうこは、どんなに本当でも、何もくわえません。図では落ちてしまいます。読む議論の中でも気をつけましょう。議論を実さいより長く、強く見せてしまうことがあるからです。</p>`,
    cam: { target: [ST.relevant + 1.4, -0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'offered', look: {}, scene: 'relevant',
    fig: "合うしょうこと、落ちるしょうこ",
  },
  {
    kicker: "5.3 · 6年生", title: "事実と意見", sub: "たしかめられることと、議論できること",
    body: `
      <p class="lede"><b>事実</b>は、たしかめて、本当かうそかを決められます。<b>意見</b>は、人によって考えがちがうことのある、思いや判断です。</p>
      <p>${M.STATEMENTS.map(s => `“${s.text}” ${s.fact ? "は事実です" : "は意見です"}.`).join(' ')}</p>
      <p>意見は、言葉でわかります。<i>best, worst, should, amazing</i>などです。議論には両方が必要です。主張はたいてい意見で、しょうこは事実であるべきです。“しょうこ”がまた意見になっている議論は、弱いです。</p>`,
    cam: { target: [ST.factop, 0, 0], az: 0, el: 8, dist: 53 }, lit: 'facts', look: {}, scene: 'factop',
    fig: "事実と意見を分ける",
  },
  {
    kicker: "5.4 · 7年生", title: "視点とかたより", sub: "書き手が入れなかったこと",
    body: `
      <p class="lede">どの議論にも<b>視点</b>があります。一方の側をふ公平に出すと、<b>かたより</b>があります。もう一方の側を入れなかったり、感情の強い言葉を使ったりします。</p>
      <p>あとから始めることに賛成する場合: ${M.FOR.join('; ')}。反対する場合: ${M.AGAINST.join('; ')}。公平な書き手は、両方をくらべて、そのうえで一方の側の意見を言います。かたよった書き手は、もう一方を入れず、てんびんがかたむきます。</p>
      <p><b>感情の強い言葉</b>は、強い気持ちのために選ばれた言葉です: ${M.LOADED.map(w => `“${w.loaded}”（“${w.plain}”のかわり）`).join(', ')}。書き手のねらいは何か、何がぬけているか、言葉は公平か、たずねましょう。</p>`,
    cam: { target: [ST.bias, 0.6, 0], az: 0, el: 6, dist: 48 }, lit: 'kept', look: {}, scene: 'bias',
    fig: "かたむいたてんびん",
  },
  {
    kicker: "5.5 · 8年生", title: "誤り", sub: "ささえに見えるだけの考え方",
    body: `
      <p class="lede"><b>誤り</b>（フォラシー）は、考え方のまちがいです。なっとくできそうに聞こえますが、主張を証明しません。</p>
      <table class="data"><tr><th>誤り</th><th>例</th><th>まちがい</th></tr>${M.FALLACIES.map(f => `<tr><td>${f.name}</td><td>“${f.example}”</td><td>${f.flaw}</td></tr>`).join('')}</table>
      <p>どれも主張の下の柱に見えますが、重さをささえられません。見つけたら、名前をつけて、まちがいを説明しましょう。</p>`,
    cam: { target: [ST.fallacy, -0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'tested', look: {}, scene: 'fallacy',
    fig: "くずれる5本の柱",
  },
];

export const PLATES = {
  evidence: { text: "しょうこ: それぞれの理由の下の事実。", facts: () => M.REASONS.filter(r => r.evidence).map(r => [r.reason, r.evidence]) },
  reasons: { text: "理由: 主張がなぜ正しいか。1つは、下にしょうこがない。", facts: () => M.REASONS.map((r, i) => [`reason ${i + 1}`, r.evidence ? 'supported' : "しょうこなし"]) },
  claim: { text: "主張: 手紙が委員会に信じてほしいこと。", facts: () => [['claim', M.CLAIM]] },
  reason: { text: "ささえを待つ、1つの理由。", facts: () => [['reason', M.REASONS[0].reason]] },
  offered: { text: "理由のために出されたしょうこ。1つずつ。", facts: s => { const o = M.OFFERED[M.offerAt(M.U(s, 'relevant'))]; return [["この1つ", o.relevant ? 'relevant' : 'irrelevant']]; } },
  facts: { text: "事実: たしかめられる文。", facts: () => [['facts', `${M.STATEMENTS.filter(s => s.fact).length}`]] },
  opinions: { text: "意見: 人によって考えがちがう判断。", facts: () => [['opinions', `${M.STATEMENTS.filter(s => !s.fact).length}`]] },
  statements: { text: "始まる時間についての手紙の文。", facts: s => { const d = M.STATEMENTS[M.sortAt(M.U(s, 'factop'))]; return [["これ", d.fact ? 'fact' : 'opinion']]; } },
  stand: { text: "てんびんの支点。", facts: () => [] },
  beam: { text: "はり。両方の側をくらべると、水平になる。", facts: s => [['tipped', M.omitU(M.U(s, 'bias')) > 0.5 ? 'yes' : 'no']] },
  kept: { text: "書き手が残した側。", facts: () => M.FOR.map((t, i) => [`point ${i + 1}`, t]) },
  omitted: { text: "かたよった書き手が入れなかった側。", facts: () => M.AGAINST.map((t, i) => [`point ${i + 1}`, t]) },
  fclaim: { text: "ささえに見えるものの上にのった主張。", facts: () => [] },
  fallacies: { text: "よくある5つの誤り。", facts: () => M.FALLACIES.map(f => [f.name, f.flaw]) },
  tested: { text: "ためされている誤り。くずれる。", facts: s => { const f = M.FALLACIES[M.fallAt(M.U(s, 'fallacy'))]; return [['fallacy', f.name], ['flaw', f.flaw]]; } },
};
