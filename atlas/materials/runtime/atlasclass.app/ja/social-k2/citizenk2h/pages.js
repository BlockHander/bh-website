// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every count and year comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.9, dz = 0, az = 0, el = 26 } = {}) => ({ target: [ST[k] + dx, dy, dz], az, el, dist });
const [A, B] = M.CHOICES2;

export const PAGES = [
  {
    kicker: "第6章", title: "よい市民になる", sub: "投票、リーダー、シンボル",
    body: `
      <p class="lede"><b>市民</b>とは、地域や国の一員のことです。</p>
      <p>よい市民は、ルールを守り、ほかの人を助け、自分の地域を大切にします。</p>
      <p>多くの学校では、毎朝、旗が上がります。</p>`,
    cam: cam('open', 27, { dy: 1.8, dx: 0.8 }), lit: 'flag0', look: {}, scene: 'open',
    fig: "旗が上がる",
  },
  {
    kicker: '6.1', title: "よい市民", sub: "正直で、公平で、親切で、助けあう",
    body: `
      <p class="lede">よい市民は、ほかの人のことを思いやります。</p>
      <ul class="rules">
        <li><b>正直：</b>本当のことを言う。</li>
        <li><b>公平：</b>じゅんばんをまもり、わけあう。</li>
        <li><b>親切：</b>こまっている人を助ける。</li>
        <li><b>責任：</b>自分の仕事をして、ものを大切にする。</li>
      </ul>
      <p>クラスの友だちが本を${M.BOOKS1}さつ落としました。手伝いの子がひろって、かえしてあげます。</p>`,
    cam: cam('help', 17, { dy: 0.5, el: 30 }), lit: 'helper1', look: {}, scene: 'help',
    fig: "手をかす",
  },
  {
    kicker: '6.2', title: "投票", sub: "1人に1票",
    body: `
      <p class="lede">グループでなにかをえらぶときは、<b>投票</b>ができます。</p>
      <p>ひとりに<b>1</b>票です。どの票も同じ重さです。</p>
      <p>このクラスは、クラスで飼うペットを投票できめます。${A}か${B}です。${M.VOTERS2}人の子どもが投票します。${A}は${M.VOTES2[0]}票、${B}は${M.VOTES2[1]}票です。</p>
      <p>いちばん票が多いほうが勝ちます。${M.CHOICES2[M.WINNER2]}です。</p>`,
    cam: cam('vote', 22, { dy: 1.6 }), lit: 'hamster2', look: {}, scene: 'vote',
    fig: `${A}か${B}？`,
  },
  {
    kicker: '6.3', title: "リーダーと政府", sub: "町、州、国",
    body: `
      <p class="lede"><b>政府</b>とは、法律をつくり、町や州、国を動かす人たちのグループです。</p>
      <ul class="rules">${M.LEVELS3.map(([lvl, who, where]) => `<li><b>${who}</b>は、${lvl}${lvl === 'country' ? '. The president works in the White House, in Washington, D.C.' : ''}${lvl === 'state' ? `. Our country has ${M.STATES3} states` : ''}をひきいます。</li>`).join('')}</ul>
      <p>政府は、道路、学校、公園、消防などのサービスもしています。</p>
      <p>おとなの市民が投票して、これらのリーダーをえらびます。</p>`,
    cam: cam('leaders', 31, { dy: 0.6, el: 30 }), lit: 'pin3', look: {}, scene: 'leaders',
    fig: "だれがどこでひきいるか",
  },
  {
    kicker: '6.4', title: "わたしたちの国のシンボル", sub: "旗など",
    body: `
      <p class="lede"><b>シンボル</b>とは、ほかのなにかを表すものです。</p>
      <p>アメリカ合衆国の旗には、${M.STRIPES4}本のストライプがあります。赤が${M.RED4}本、白が${M.WHITE4}本です。ストライプは、最初の州になった${M.STRIPES4}の植民地を表しています。</p>
      <p>青い地に、白い星が${M.STARS4}個あります。${M.STARS4}の州ひとつにつき、星がひとつです。</p>
      <p>ほかのシンボルには、ハクトウワシ、自由の女神、自由の鐘があります。</p>`,
    cam: cam('flag', 25, { dy: 2.7, el: 8 }), lit: 'flag4', look: {}, scene: 'flag',
    fig: `${M.STRIPES4}本のストライプ、${M.STARS4}個の星`,
  },
  {
    kicker: '6.5', title: "独立記念日", sub: "わたしたちの国のたんじょう日",
    body: `
      <p class="lede">アメリカ合衆国にも、たんじょう日があります。<b>7月4日</b>です。</p>
      <p>${M.Y0}年7月4日、${M.STRIPES4}の植民地のリーダーたちは、イギリスから自由になると言いました。それを<b>独立宣言</b>に書きました。</p>
      <p>${M.Y0}年から${M.Y1}年までは${M.YEARS5}年間です。${M.Y1}年に、国は${M.YEARS5}歳になります。</p>`,
    cam: cam('july', 29, { dx: -1, dy: 0.8, el: 8 }), lit: 'now5', look: {}, scene: 'july',
    fig: `${M.Y0} から ${M.Y1} へ`,
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  school0: { text: "わたしたちの学校。", facts: () => [['flag', "毎日上がる"]] },
  pole0: { text: "旗がポールを上がっていく。", facts: s => [['flag', M.raise0(s.c) > 0.95 ? "最高点" : "上がる"]] },
  flag0: { text: "アメリカ合衆国の旗。", facts: () => [['stripes', `${M.STRIPES4}`], ['stars', `${M.STARS4}`]] },
  friend1: { text: "助けが必要な友だち。", facts: () => [['dropped', `${M.BOOKS1} books`]] },
  books1: { text: "落とした本。", facts: s => [['books', M.give1(s.c) > 0.99 || M.drop1(s.c) < 0.01 ? "手にもっている" : "ゆかにある"]] },
  helper1: { text: "よい市民は助ける。", facts: () => [['is', "親切で、助けあう"]] },
  votes2: { text: "ひとりに1票。", facts: s => [["投じられた票", `${M.cast2(s.c)} of ${M.VOTERS2}`]] },
  fish2: { text: `${A}への票。`, facts: s => [['votes', `${M.tally2(M.cast2(s.c))[0]}`]] },
  hamster2: { text: `${B}への票。`, facts: s => [['votes', `${M.tally2(M.cast2(s.c))[1]}`]] },
  town3: { text: "市長は、町や市をひきいます。", facts: () => [["はたらく場所", M.LEVELS3[0][2]]] },
  state3: { text: "知事は、州をひきいます。", facts: () => [["はたらく場所", M.LEVELS3[1][2]], ['states', `${M.STATES3}`]] },
  country3: { text: "大統領は、国をひきいます。", facts: () => [["はたらく場所", "ホワイトハウス"]] },
  pin3: { text: "いま名前が出ているリーダー。", facts: s => [[M.LEVELS3[M.level3(s.c)][0], M.LEVELS3[M.level3(s.c)][1]]] },
  flag4: { text: "ストライプは13の植民地、星は50の州を表します。", facts: s => [['stripes', `${M.stripes4(s.c)} of ${M.STRIPES4}`], ['stars', `${M.stars4(s.c)} of ${M.STARS4}`]] },
  line5: { text: `${M.Y0}年から${M.Y1}年まで。`, facts: () => [['years', `${M.YEARS5}`]] },
  declaration5: { text: "独立宣言。", facts: () => [['adopted', `${M.Y0}年7月4日`]] },
  now5: { text: "1776年からの年数。", facts: s => [['year', `${M.year5(s.c)}`], ["たった年数", `${M.year5(s.c) - M.Y0}`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/citizenk2h.mjs
