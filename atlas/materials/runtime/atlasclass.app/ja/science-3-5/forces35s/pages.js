// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第1章", title: "力と磁石", sub: "押す力・引く力・つりあい・磁石",
    body: `
      <p class="lede"><b>力</b>は、押すことや引くことです。力は、ものを動かし始めたり、止めたり、速くしたり、おそくしたり、向きを変えたりします。</p>
      <p>図では、2つのチームが綱を引きあっています。引く力が等しいあいだ、綱は止まったままです。5人目の子が一方に加わると、綱はそちらへ動きます。</p>`,
    cam: { target: [ST.tug, 1.4, 0], az: -14, el: 12, dist: 34 }, lit: 'rope1', look: {}, scene: 'tug',
    fig: "綱引き",
  },
  {
    kicker: "1.1 · 3年生", title: "押す力と引く力", sub: "どの力にも、強さと向きがある",
    body: `
      <p class="lede">どの力にも<b>強さ</b>と<b>向き</b>があります。力は矢印で表します。矢印は力の向きを指し、長い矢印ほど強い力です。</p>
      <p>ボールは一直線にころがります。横から押されるまで、何もボールの向きを変えません。押す力はボールの<b>向き</b>を変え、ボールは約 ${M.TURN}° 曲がってころがっていきます。</p>
      <p>ボールが動いている向きと同じ向きに押すと、速くなります。動きと反対向きに押すと、おそくなったり止まったりします。</p>`,
    cam: { target: [ST.push, 0.6, -1], az: -18, el: 42, dist: 30 }, lit: 'push2', look: {}, scene: 'push',
    fig: "押されて、ころがるボールが曲がる",
  },
  {
    kicker: "1.2 · 3年生", title: "つりあった力とつりあっていない力", sub: "等しい引きは打ち消しあい、等しくない引きはものを動かす",
    body: `
      <p class="lede">ものにはたらく力が等しくて反対向きのとき、力は<b>つりあっている</b>といいます。ものは動き始めません。</p>
      <p>ここでは、どの子も同じ強さで引きます。${M.LEFT}が左に、${M.RIGHT}が右に引いています。つりあっているので、旗は真ん中の線の上にあります。</p>
      <p>そこへ、右のチームに5人目の子が加わります。すると、右に引くのが ${M.RIGHT2}、左に引くのは ${M.LEFT} だけです。力は<b>つりあっていない</b>ので、綱は右へ動きます。</p>
      <p>机の上の本にも、つりあった力がはたらいています。重力が下に引き、机が同じ強さで上に押しています。</p>`,
    cam: { target: [ST.tug, 1.6, 0], az: 0, el: 8, dist: 32 }, lit: 'forces1', look: {}, scene: 'tug',
    fig: "4人対4人、そして4人対5人",
  },
  {
    kicker: '1.3 · Grade 3', title: "くり返しの動き", sub: "動きがくり返されると、予想できる",
    body: `
      <p class="lede">動きの中には、<b>きまり</b>をもってくり返されるものがあります。きまりが見えれば、次に何が起こるか予想できます。</p>
      <p>長さ約 ${M.LEN} mの鎖のブランコは、約 ${M.PERIOD} 秒に1回、行って帰ってきます。両はしでおそくなり、ちょっと止まって、もどってきます。</p>
      <p>だから予想できます。${M.PREDICT_N} 回ゆれると、約 ${M.PREDICT_T} 秒かかります。ほかにも予想できるきまりがあります。坂をころがり下りるボール、上下するシーソー、回っているこまです。</p>`,
    cam: { target: [ST.swing, 2.4, 0], az: 10, el: 6, dist: 26 }, lit: 'bob3', look: {}, scene: 'swing',
    fig: "リズムを守るブランコ",
  },
  {
    kicker: '1.4 · Grade 3', title: "磁石と静電気", sub: "ふれなくてもはたらく力",
    body: `
      <p class="lede"><b>磁石</b>は、ふれなくても鉄や鋼を引きつけます。木・プラスチック・紙・ガラス・アルミニウムは引きつけません。</p>
      <p>どの磁石にも<b>N極</b>と<b>S極</b>があります。反対の極どうしは<b>引きあいます</b>（引きよせあう）。同じ極どうしは<b>しりぞけあいます</b>（おしのけあう）。図では、自由に動ける磁石がすべってきて、向きを変えられ、はじかれます。</p>
      <p>磁石が近いほど、力は強くなります。あるクラスが、1つの磁石を何まいもの紙ごしにためしました（作った結果です）。</p>
      ${rows(['gap', "くっついたクリップの数"], M.CLIPS.map(([cm, n]) => [`${cm} cm`, String(n)]))}
      <p><b>静電気</b>も、ふれなくてもはたらきます。風船を髪にこすると、風船が髪を引きよせます。</p>`,
    cam: { target: [ST.magnets + 1.6, 1, 0], az: -8, el: 18, dist: 28 }, lit: 'magB4', look: {}, scene: 'magnets',
    fig: "2本の棒磁石",
  },
  {
    kicker: "1.5 · 3年生", title: "磁石で問題を解決する", sub: "条件・制約・テスト",
    body: `
      <p class="lede">エンジニアは問題を解決します。まず、<b>条件</b>（設計がしなければならないこと）と<b>制約</b>（お金や材料などの限り）を書き出します。</p>
      <p>問題：戸棚の戸が、ずっと開いてしまいます。あるクラスが、磁石のとめ具を計画します（作った数です）。</p>
      <ul class="rules">
        <li>条件：戸を閉じておけるほど強いこと（紙クリップを ${M.NEED.min} 個以上ささえる）。ただし子どもが開けやすいこと（${M.NEED.max} 個より多くはささえない）。</li>
        <li>制約：値段が $${M.NEED.cost} 以下。</li>
      </ul>
      ${rows(['design', 'magnet', "ささえたクリップ", 'cost'], M.DESIGNS.map(([n, m, k, c]) => [n, m, String(k), `$${c}`]))}
      <p>どの設計も、同じ方法でテストします。すべての条件と制約に合うのは、デザイン ${M.BEST} だけです。</p>`,
    cam: { target: [ST.latch + 0.6, 1.5, 0.8], az: 28, el: 18, dist: 24 }, lit: 'magnet5', look: {}, scene: 'latch',
    fig: "磁石のとめ具",
  },
];

export const PLATES = {
  floor1: { text: "地面。真ん中に線がひいてある。", facts: () => [] },
  rope1: { text: "綱。赤い旗が、動く向きを示す。", facts: s => [['moved', `右へ ${M.shift(s.c).toFixed(1)} m`]] },
  left1: { text: `左に引く子どもが ${M.LEFT} 人。どの子も同じ強さ。`, facts: () => [['pullers', String(M.LEFT)]] },
  right1: { text: "右のチーム。赤い子が途中から加わる。", facts: s => [['pullers', String(M.pullsAt(s.c)[1])]] },
  forces1: { text: "2つの引きを矢印で表したもの。矢印が同じ長さならつりあっている。片方が強いと赤い矢印が出る。", facts: s => { const [l, r] = M.pullsAt(s.c); return [['left', String(l)], ['right', String(r)], ['forces', l === r ? 'balanced' : 'unbalanced']]; } },
  floor2: { text: "平らな床。ボールの向きを変えるものは何もない。", facts: () => [] },
  ball2: { text: "ボールは、力が動きを変えるまで、まっすぐにころがり続ける。", facts: () => [["押されて曲がった", `${M.TURN}°`]] },
  path2: { text: "通った道：直線、押されたところで曲がり、新しい直線。", facts: () => [] },
  push2: { text: "横からの押す力。その向きで、ボールの曲がる方向が決まる。", facts: () => [] },
  motion2: { text: "青い矢印は、ボールが動いている向きを示す。", facts: () => [] },
  frame3: { text: "ブランコの枠が、鎖の上のはしを動かないようにささえている。", facts: () => [] },
  bob3: { text: `長さ ${M.LEN} mの鎖のブランコ。毎回、同じリズムを守る。`, facts: s => [["1回のゆれ", `約 ${M.PERIOD} 秒`], ["これまでの往復回数", String(M.swingsDone(s.c))]] },
  ends3: { text: "ブランコの両はし。どちらでも、ちょっと止まる。", facts: () => [["真下からのはなれ", `${M.AMP}°`]] },
  table4: { text: "なめらかな机。磁石がすべれる。", facts: () => [] },
  magA4: { text: "動かないように持った棒磁石。N極（赤）は右を向いている。", facts: () => [] },
  magB4: { text: "自由にすべる磁石。S極がN極に向かうと引きよせられ、向きを変えてN極がN極に向かうと、はじかれる。", facts: s => [["向きあう極", M.attracts(s.c) ? "SとN" : "NとN"], ['force', M.attracts(s.c) ? 'attract' : 'repel']] },
  force4: { text: "自由に動く磁石にはたらく磁石の力。磁石が近いほど強い。", facts: () => M.CLIPS.map(([cm, n]) => [`すきま ${cm} cm`, `${n} clips`]) },
  cabinet5: { text: "戸が閉まったままにならない戸棚。", facts: () => [] },
  magnet5: { text: `とめ具の磁石、デザイン ${M.BEST}：戸をささえるのに十分な強さで、開けやすい。`, facts: () => { const d = M.DESIGNS.find(x => x[0] === M.BEST); return [["ささえたクリップ", String(d[2])], ['cost', `$${d[3]}`]]; } },
  door5: { text: "戸。ふちの鋼の板が磁石に引きつけられる。", facts: s => [['door', M.doorOpen(s.c) < 0.02 ? 'shut' : 'open']] },
};
