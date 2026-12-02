// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const TEN = { target: [ST.ten, 2.0, 0.4], az: 0, el: 12, dist: 56 };
const group = g => M.TEN.filter(t => t[2] === g);

export const PAGES = [
  {
    kicker: "第5章", title: "権利章典と市民権", sub: "権利と、それを守るしくみ",
    body: `
      <p class="lede">合衆国憲法の最初の10か条の修正は<b>権利章典</b>と呼ばれます。政府が奪ってはならない自由が書かれています。</p>
      <p>図の板は1枚が1つの修正条項で、順番に読まれます。憲法は政府がどう動くかを定め、権利章典は政府が人々に対してしてはならないことを定めています。</p>
      <p>この章では、10か条を読み、修正条項がどのように加えられるかを見て、権利と責任をもつ市民とは何かを考えます。</p>`,
    cam: TEN, lit: 'first', look: { first: 1, accused: 1, other: 1 }, scene: 'ten',
    fig: "10の修正条項",
  },
  {
    kicker: '5.1', title: "権利章典をつくる", sub: '1789–1791',
    body: `
      <p class="lede">反連邦派は権利章典を求めていました。連邦派は、憲法の批准を得るためにそれを約束し、約束を守りました。</p>
      <p>1789年、最初の連邦議会で、<b>ジェームズ・マディソン</b>が州憲法やバージニア権利宣言をもとに修正案を起草しました。${M.BOR.passed}に、議会は${M.BOR.proposed}の修正案を各州に送りました。</p>
      <p>そのとき州は${M.BOR.states}あったので、その4分の3にあたる${M.needOf(M.BOR.states, 3 / 4)}が批准する必要がありました。${M.BOR.ratified}に、権利章典となる${M.BOR.kept}が批准されました。（残る2つのうち1つは、1992年にようやく修正第27条として批准されました。）</p>
      <p>権利章典は、はじめは連邦政府だけを制限していました。南北戦争のあと、修正第14条が、どの州も「法の適正な手続きによらずに」生命、自由、財産を奪ってはならないと定め、のちに裁判所は権利章典のほとんどを州にも適用しました。</p>`,
    cam: TEN, lit: 'other', look: { first: 1, accused: 1, other: 1 }, scene: 'ten',
    fig: "権利章典、1791年批准",
  },
  {
    kicker: '5.2', title: "修正第1条", sub: "5つの自由",
    body: `
      <p class="lede">修正第1条は、1つの文で5つの自由を守っています。</p>
      <blockquote>“${M.FIRST}”</blockquote>
      <table class="data"><tr><th>自由</th><th>守られるもの</th></tr>
        ${row('religion', "政府は国教を定めたり、人々が信仰を実践するのを止めたりしてはならない")}
        ${row('speech', "考えを言うこと。政府を批判してもよい")}
        ${row('press', "新聞などのメディアが、政府の許可なしに報道すること")}
        ${row('assembly', "会合やデモ行進のように、平和的に集まること")}
        ${row('petition', "問題を直すよう政府に求めること")}</table>
      <p>これらの権利には限界があります。たとえば裁判所は、暴力をほのめかす発言を政府が罰してもよいと判断してきました。また、他人の評判を傷つけるうそを言えば訴えられることもあります。しかし、人気のない考えをもっているというだけで、政府が人を罰することはできません。</p>`,
    cam: { target: [ST.five, 2.2, 0], az: 0, el: 12, dist: 46 }, lit: 'freedoms', look: {}, scene: 'five',
    fig: "5つの自由",
  },
  {
    kicker: '5.3', title: "罪に問われた人の権利", sub: "修正第4条、第5条、第6条、第8条",
    body: `
      <p class="lede">10か条のうち4つは、政府が犯罪の疑いをかけたり罪に問うたりした人を守っています。植民地の人々は、イギリス兵が家を捜索したことや、陪審のない裁判をおぼえていました。</p>
      <ul class="rules">${group('accused').map(([n, w]) => `<li><b>${n}:</b> ${w}.</li>`).join('')}</ul>
      <p>修正第5条は、だれも「法の適正な手続きによらずに、生命、自由、財産を奪われない」と定めています。政府は公正で決められた手続きに従わなければなりません。第8条はこう書かれています。</p>
      <blockquote>“${M.EIGHTH}”</blockquote>
      <p>これらの権利は、罪に問われたすべての人のものです。有罪でも無罪でも変わりません。有罪かどうかを決めるのは裁判で、それまでは被告人は無罪と推定されます。</p>`,
    cam: TEN, lit: 'accused', look: { accused: 1 }, scene: 'ten',
    fig: "被告人の権利",
  },
  {
    kicker: '5.4', title: "そのほかの権利", sub: "修正第2条、第3条、第7条、第9条、第10条",
    body: `
      <ul class="rules">${group('other').map(([n, w]) => `<li><b>${n}:</b> ${w}.</li>`).join('')}</ul>
      <p>第9条は、マディソンの心配に答えるものです。いくつかの権利を列挙すると、人々にはほかの権利がないと思われるかもしれない、という心配です。第9条は、その一覧がすべてではないと述べています。</p>
      <p>第10条は連邦制をまとめています。</p>
      <blockquote>“${M.TENTH}”</blockquote>`,
    cam: TEN, lit: 'other', look: { other: 1 }, scene: 'ten',
    fig: "そのほかの権利",
  },
  {
    kicker: '5.5', title: "憲法の修正", sub: "第5条",
    body: `
      <p class="lede">憲法の起草者たちは、憲法に変更が必要になると知っていたので、第5条で修正のしかたを定めました。広い支持のある変更だけが通るように、難しくしました。</p>
      <ol>
        <li><b>発議：</b>連邦議会の両院の3分の2が賛成する（または、州の3分の2が全国会議を求める。これは一度も起きていません）。</li>
        <li><b>批准：</b>州の4分の3が承認する。</li>
      </ol>
      <p>今日では、下院議員${M.AMEND.house}人のうち${M.NEED.house}人、上院議員${M.AMEND.senate}人のうち${M.NEED.senate}人、州${M.AMEND.states}州のうち${M.NEED.states}州が必要という意味です。1789年以来、加えられた修正条項は${M.AMEND.total}だけです。あとから加えられたものをいくつか挙げます。</p>
      <table class="data"><tr><th>修正条項</th><th>批准</th><th>内容</th></tr>${M.LATER.map(([n, y, w]) => row(n, y, w)).join('')}</table>`,
    cam: { target: [ST.amend - 2.5, 3.2, 0], az: 0, el: 14, dist: 54 }, lit: 'states50', look: {}, scene: 'amend',
    fig: "3分の2、そして4分の3",
  },
  {
    kicker: '5.6', title: "市民：権利と責任", sub: "出生または帰化によって",
    body: `
      <p class="lede">アメリカ合衆国で生まれた人はだれでも市民です（修正第14条）。移民は<b>帰化</b>によって市民になることができます。</p>
      <p>帰化するには、ふつう、少なくとも${M.NAT.age}であること、永住者としてアメリカに${M.NAT.years}年住んでいること（市民と結婚している場合は${M.NAT.married}）、英語と公民のテストに合格すること、そして忠誠の誓いをすることが必要です。図はその道のりをたどります。</p>
      <table class="data"><tr><th>市民がしなければならないこと</th><th>よい市民がさらにすること</th></tr>
        ${row("法律を守る", "選挙で投票する")}
        ${row("税金を納める", "社会の問題について情報を得る")}
        ${row("呼ばれたら陪審員を務める", "地域を助け、意見を言う")}
        ${row("選抜徴兵登録をする（18〜25歳の男性）", "他の人の権利や意見を尊重する")}</table>
      <p>憲法の約束は、権利を使い、自分の役割を果たす市民がいてこそ成り立ちます。いちばん分かりやすい例が投票です。修正第26条（1971年）以来、市民は18歳で投票できます。</p>`,
    cam: { target: [ST.citizen + 1, 1.4, 0], az: 0, el: 20, dist: 46 }, lit: 'newcitizen', look: {}, scene: 'citizen',
    fig: "市民になる",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  first: { text: "修正第1条：宗教、言論、出版、集会、請願。", facts: () => [['ratified', M.BOR.ratified]] },
  accused: { text: "罪に問われた人の権利：修正第4条、第5条、第6条、第8条。", facts: () => group('accused').map(([n, w]) => [n, w]) },
  other: { text: "そのほかの権利：修正第2条、第3条、第7条、第9条、第10条。", facts: () => group('other').map(([n, w]) => [n, w]) },
  beam: { text: "修正第1条：1つの文、5つの自由。", facts: () => [] },
  freedoms: { text: "修正第1条の5つの自由。", facts: s => [['now', M.FIVE[M.fiveAt(s.c)]]] },
  congress: { text: "連邦議会は、各院の3分の2の賛成で修正条項を発議する。", facts: () => [["下院", `${M.NEED.house} of ${M.AMEND.house}`], ["上院", `${M.NEED.senate} of ${M.AMEND.senate}`]] },
  states50: { text: "修正条項は、州の4分の3が批准しなければならない。", facts: s => [["これまでに批准", `${M.statesN(s.c)}`], ['needed', `${M.NEED.states} of ${M.AMEND.states}`]] },
  path: { text: "帰化：移民が市民になるための段階。", facts: () => M.STEPS.map((t, i) => [`step ${i + 1}`, t]) },
  newcitizen: { text: "市民になる移民。", facts: s => [["完了した手順", `${Math.min(M.stepNow(s.c), M.STEPS.length)} of ${M.STEPS.length}`]] },
  born: { text: "出生による市民：アメリカ合衆国で生まれたすべての人（修正第14条）。", facts: () => [] },
};
