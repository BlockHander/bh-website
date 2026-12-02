// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const H = M.HEIGHTS5;

export const PAGES = [
  {
    kicker: "第1章", title: "押す力と引く力", sub: "ものを動かすもの",
    body: `
      <p class="lede">カートがじっとしている。ひとりでには動かない。</p>
      <p>カートを<b>おす</b>。あなたから遠ざかるように動く。</p>
      <p>カートを<b>ひく</b>。あなたのほうへ動く。</p>
      <p>おす力とひく力は、ものを動かす。ものを止めたり、向きを変えたりもできる。</p>`,
    cam: cam('open', 29, { dy: 1.4, dx: -0.8 }), lit: 'force0', look: {}, scene: 'open',
    fig: "おす力とひく力",
  },
  {
    kicker: "1.1 · 幼稚園", title: "start と stop", sub: "おす力は、どちらもできる",
    body: `
      <p class="lede">ボールはじっとしている。何も動かしていない。</p>
      <p>おすと、ボールは転がりだす。おした向きに転がる。</p>
      <p>それから、反対向きにおすと、止まる。</p>
      <p>じっとしているものは、おす力やひく力で動かされるまで、じっとしている。</p>`,
    cam: cam('startstop', 25, { dy: 1.2, dx: 0.3 }), lit: 'push1', look: {}, scene: 'startstop',
    fig: "ボールを動かして、止める",
  },
  {
    kicker: "1.2 · 幼稚園", title: "弱くと強く", sub: "おす力は、どのくらい強い？",
    body: `
      <p class="lede">2つのボールを、2回おす。</p>
      <p>上のボールは、弱くおす。${M.SOFT2}歩ぶん転がる。</p>
      <p>下のボールは、強くおす。${M.HARD2}歩ぶん転がる。</p>
      <p>強くおすと、ものは<b>はやく</b>、そして<b>遠く</b>まで進む。</p>`,
    cam: cam('strength', 32, { dy: 1.2, dx: -0.2 }), lit: 'hard2', look: {}, scene: 'strength',
    fig: "弱くおす、強くおす",
  },
  {
    kicker: "1.3 · 幼稚園", title: "向きをかえる", sub: "おす力で、進む向きをかえられる",
    body: `
      <p class="lede">ボールが、かべに向かって転がる。</p>
      <p>かべにぶつかる。かべがおしかえす。ボールは、反対向きに転がる。</p>
      <p>おす力は、ものの動く<b>向き</b>をかえることができる。</p>`,
    cam: cam('direction', 23, { dy: 1.2, dx: -0.2 }), lit: 'wall3', look: {}, scene: 'direction',
    fig: "かべで向きをかえるボール",
  },
  {
    kicker: "1.4 · 幼稚園", title: "ぶつかった！", sub: "2つのものがふれあうとき",
    body: `
      <p class="lede">転がるボールが、じっとしているブロックにぶつかる。</p>
      <p>ボールがブロックをおす。ブロックは${M.SLIDE4}歩ぶん動く。</p>
      <p>ブロックも、ボールをおす。ボールは止まる。</p>
      <p>ものがぶつかると、おたがいをおしあう。</p>`,
    cam: cam('bump', 24, { dy: 1.2, dx: -0.2 }), lit: 'block4', look: {}, scene: 'bump',
    fig: "ブロックにぶつかるボール",
  },
  {
    kicker: "1.5 · 幼稚園〜2年生", title: "考えをためす", sub: "どのスロープなら、ゴールにとどく？",
    body: `
      <p class="lede">ボールは、ゴールをこえて転がらなければならない。ゴールは${M.GOAL5}歩先にある。</p>
      <p>クラスで、スロープを${H.length}回ためす。高さはブロック${H.join(', ')}こ分。毎回、何歩転がったかを数える。</p>
      <table class="data"><tr><th>ブロックの高さ</th>${H.map(h => `<td>${h}</td>`).join('')}</tr><tr><th>転がった歩数</th>${H.map(h => `<td>${M.dist5(h)}</td>`).join('')}</tr></table>
      <p>スロープが高いほど、ボールははやく、遠くまで進む。ゴールをこえるのは、ブロック${H.find(M.reaches5)}こ分のスロープだけ。</p>
      <p>やってみよう。数えよう。そして、<b>うまくいく</b>考えをえらぼう。</p>`,
    cam: cam('ramp', 33, { dy: 1.6, dx: -1.6 }), lit: 'goal5', look: {}, scene: 'ramp',
    fig: "3つの高さでためしたスロープ",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  you0: { text: "おすのも、ひくのも、あなた。", facts: s => [['now', M.phase0(s.c)]] },
  cart0: { text: "カートは、おしたりひいたりしたときだけ動く。", facts: s => [["スタートからの歩数", `${Math.round(M.cart0(s.c))}`]] },
  force0: { text: "おすと遠ざかる。ひくと、あなたのほうへ来る。", facts: s => [['now', M.phase0(s.c)]] },
  ball1: { text: "おされるまで、じっとしている。もう一度おされるまで、転がっている。", facts: s => [['ball', M.moving1(s.c) ? 'rolling' : 'still']] },
  push1: { text: "このおす力で、ボールが転がりだす。", facts: () => [['push', "転がる向き"]] },
  stop1: { text: "このおす力は、転がる向きと反対。ボールを止める。", facts: () => [['push', "逆向きに数えると"], ['rolled', `${M.STOP1} steps`]] },
  soft2: { text: "弱くおす：ゆっくりで、遠くない。", facts: () => [['steps', `${M.SOFT2}`]] },
  hard2: { text: "強くおす：はやくて、遠い。", facts: () => [['steps', `${M.HARD2}`]] },
  ball3: { text: "同じボールが、行って、もどってくる。", facts: s => [['going', M.goingOut3(s.c) ? "かべに向かって" : 'back']] },
  wall3: { text: "かべがおしかえして、ボールの向きをかえる。", facts: () => [["かべまでの歩数", `${M.WALL3}`]] },
  ball4: { text: "転がるボールがブロックをおして、止まる。", facts: () => [['rolled', `${M.GAP4} steps`]] },
  block4: { text: "ぶつかった力が、じっとしているブロックをおす。ブロックは動く。", facts: () => [['slid', `${M.SLIDE4} steps`]] },
  ramp5: { text: "スロープが高いと、ボールははやい。", facts: s => [["ブロックの高さ", `${H[M.trial5(s.c)]}`], ["転がった歩数", `${M.dist5(H[M.trial5(s.c)])}`]] },
  ball5: { text: "毎回、上から手をはなす。おさない。", facts: s => [["転がった歩数", `${M.dist5(H[M.trial5(s.c)])}`]] },
  goal5: { text: `ボールは、${M.GOAL5}歩をこえて転がらなければならない。`, facts: () => H.map(h => [`${h} block${h > 1 ? ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '') : ''}`, M.reaches5(h) ? "それより先へ" : 'short']) },
};
