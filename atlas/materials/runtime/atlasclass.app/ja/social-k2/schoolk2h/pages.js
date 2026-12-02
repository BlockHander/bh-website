// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.6, dz = 0, az = 0, el = 34 } = {}) => ({ target: [ST[k] + dx, dy, dz], az, el, dist });

export const PAGES = [
  {
    kicker: "第1章", title: "わたしと学校", sub: "グループ、きまり、じゅんばん",
    body: `
      <p class="lede">あなたは1人の人です。そして、クラスの一員でもあります。</p>
      <p>このクラスには、子どもが${M.KIDS0}人と先生が1人います。赤い子が<b>わたし</b>です。</p>
      <p>話したいときは、手をあげます。</p>`,
    cam: cam('open', 22, { dz: 0.4 }), lit: 'me0', look: {}, scene: 'open',
    fig: "わたしの教室",
  },
  {
    kicker: '1.1', title: "わたしはグループの一員", sub: "わたしから地域まで",
    body: `
      <p class="lede"><b>グループ</b>とは、いっしょにいる人たちのことです。</p>
      <p>わたしはたくさんのグループに入っています。ひとつ前のグループより、ひとつ先のグループのほうが大きくなります。</p>
      <ul class="rules">${M.GROUPS1.map(g => `<li>${g}</li>`).join('')}</ul>
      <p>グループは、リーダーだけでなく、みんなで助けあいます。</p>`,
    cam: cam('groups', 27, { dz: -0.6, el: 46 }), lit: 'me1', look: {}, scene: 'groups',
    fig: "わたしと、まわりのグループ",
  },
  {
    kicker: '1.2', title: "きまりがあるわけ", sub: "きまりは、安全とこうへいを守る",
    body: `
      <p class="lede"><b>きまり</b>は、なにをするかを教えてくれます。</p>
      <p>きまりは、わたしたちを<b>安全</b>にします。きまりは、ものごとを<b>こうへい</b>にします。</p>
      <p>ここでのきまりは、1人ずつ、列になって歩くことです。そうすれば、ドアのところでだれもおされません。</p>`,
    cam: cam('door', 25, { az: -20 }), lit: 'line2', look: {}, scene: 'door',
    fig: "1人ずつ",
  },
  {
    kicker: '1.3', title: "いろいろな場所のきまり", sub: "学校でも、家でも、道路でも",
    body: `
      <p class="lede">きまりは、学校だけでなく、いろいろな場所にあります。</p>
      <ul class="rules">
        <li><b>家で：</b>おもちゃをかたづけます。</li>
        <li><b>公園で：</b>すべり台は、じゅんばんにつかいます。</li>
        <li><b>道路で：</b>車は止まれの標識で止まります。人は横断歩道をわたります。</li>
      </ul>
      <p>町や国ぜんたいのきまりは、<b>法律</b>とよばれます。</p>`,
    cam: cam('street', 23, { el: 38 }), lit: 'stop3', look: {}, scene: 'street',
    fig: "止まって、それからわたる",
  },
  {
    kicker: '1.4', title: "せきにんをもつ人", sub: "リーダーは、きまりを守る助けをする",
    body: `
      <p class="lede">人には、<b>せきにんをもつ</b>人がいます。その人たちには、やくわりがあります。</p>
      <ul class="rules">${M.LEADERS4.map(([who, where, job]) => `<li><b>${who}</b>は${where}のせきにんをもっています。${who}は${job}。</li>`).join('')}</ul>
      <p>わたしたちは、その人たちの話を聞きます。その人たちは、わたしたちを安全に守る助けをしてくれます。</p>`,
    cam: cam('charge', 26, { el: 30 }), lit: 'guard4', look: {}, scene: 'charge',
    fig: "だれが、どこでせきにんをもつか",
  },
  {
    kicker: '1.5', title: "じゅんばんに話す", sub: "聞いてから、話す",
    body: `
      <p class="lede">グループでは、<b>じゅんばん</b>に話します。</p>
      <p>話す子が、話し合いぼうを持って話します。ほかの子は聞きます。そのあと、ぼうは次の子にわたります。</p>
      <p>友だちは、ちがうことを考えているかもしれません。それでいいのです。聞いて、やさしくしましょう。</p>`,
    cam: cam('circle', 19, { el: 44 }), lit: 'stick5', look: {}, scene: 'circle',
    fig: "円をまわる",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  room0: { text: "教室は、いっしょに学ぶ場所です。", facts: () => [['children', `${M.KIDS0}`], ['teachers', '1']] },
  kids0: { text: "クラスのみんな。", facts: () => [['children', `${M.KIDS0}`], ['rows', `${M.ROWS0}`]] },
  me0: { text: "1人の子：わたし。話すときは手をあげます。", facts: s => [['hand', M.hand0(s.c) > 0.5 ? 'up' : 'down']] },
  teacher0: { text: "先生は、クラスが学ぶのを助けます。", facts: () => [["せきにんをもつもの", "クラス"]] },
  me1: { text: "いちばん小さいグループは、わたしだけです。", facts: () => [['people', '1']] },
  family1: { text: "わたしの家族：いっしょにくらしている人たち。", facts: () => [['group', 'family']] },
  class1: { text: "わたしのクラス：クラスメイトと先生。", facts: () => [['group', 'class']] },
  school1: { text: "わたしの学校：すべてのクラスをあわせたもの。", facts: () => [['group', 'school']] },
  town1: { text: "わたしの地域：近くにすんで、はたらく人たち。", facts: () => [['group', 'community']] },
  door2: { text: "いちどに通れる子は1人だけです。", facts: s => [['through', `${M.through2(s.c)} of ${M.LINE2}`]] },
  line2: { text: "きまり：1人ずつ、列になって歩く。", facts: s => [["一列に", `${M.LINE2}`], ['through', `${M.through2(s.c)}`]] },
  road3: { text: "横断歩道は、わたる場所をしめします。", facts: () => [["わたる場所", "横断歩道"]] },
  stop3: { text: "止まれの標識は、運転する人へのきまりです。", facts: () => [['drivers', 'stop']] },
  car3: { text: "車は止まって、待ちます。", facts: s => [['car', M.stopped3(s.c) ? 'stopped' : 'moving']] },
  walkers3: { text: "左右を見ます。車が止まったらわたります。", facts: () => [['children', `${M.CROSSERS3}`]] },
  teacher4: { text: M.LEADERS4[0][2] + '.', facts: () => [["せきにんをもつもの", M.LEADERS4[0][1]]] },
  principal4: { text: M.LEADERS4[1][2] + '.', facts: () => [["せきにんをもつもの", M.LEADERS4[1][1]]] },
  guard4: { text: M.LEADERS4[2][2] + '.', facts: s => [['sign', M.paddle4(s.c) > 0.5 ? "上：止まれ" : 'down']] },
  circle5: { text: "1人が話します。ほかの人は聞きます。", facts: () => [['children', `${M.CIRCLE5}`]] },
  stick5: { text: "話し合いぼうは、円をまわります。", facts: s => [['turn', `${M.speaker5(s.c) + 1} of ${M.CIRCLE5}`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/schoolk2h.mjs
