// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });

export const PAGES = [
  {
    kicker: "第4章", title: "光と音", sub: "ふるわせると音が聞こえ、照らすと見える",
    body: `
      <p class="lede">たいこをたたく。皮がふるえる。音が聞こえる。</p>
      <p>上に米をのせる。たたくたびに、米がはねる。</p>
      <p>ふるえが音をつくる。そして、音がものをふるわせることもある。</p>`,
    cam: cam('open', 22, { dy: 2.0, dx: 0.6 }), lit: 'grains0', look: {}, scene: 'open',
    fig: "たいこと、はねる米",
  },
  {
    kicker: "4.1 · 1年生", title: "ふるえると音が出る", sub: "はじいた弦",
    body: `
      <p class="lede">ピンと張った糸をはじく。糸は、とてもはやく行ったり来たりしてふるえる。</p>
      <p>ふるえているあいだは、音が聞こえる。ふるえが止まると、音も止まる。</p>
      <p>はやく行ったり来たりすることを、<b>しんどう</b>（ふるえる）という。音は、しんどうするものから出る。</p>
      <p>のどにさわって、ハミングしてみよう。ぶるぶるするのがわかるかな。</p>`,
    cam: cam('string', 22, { dy: 2.0 }), lit: 'string1', look: {}, scene: 'string',
    fig: "はじいた弦",
  },
  {
    kicker: '4.2 · Grade 1', title: "光があるから見える", sub: "くらい箱の中のボール",
    body: `
      <p class="lede">とじた箱の中にボールがある。中はくらい。ボールは見えない。</p>
      <p>懐中電灯をつける。光がボールにあたる。光はボールではねかえって、あなたの目に入る。</p>
      <p>これで見える。ものが見えるのは、<b>光</b>があるときだけ。</p>`,
    cam: cam('see', 22, { dy: 2.0, dx: -0.4 }), lit: 'light2', look: {}, scene: 'see',
    fig: "くらい、そして明るい",
  },
  {
    kicker: "4.3 · 1年生", title: "通すか、さえぎるか", sub: "すきとおる、くもる、光をとおさない",
    body: `
      <p class="lede">かべに光をあてる。まえに板をおく。</p>
      <ul class="rules">${M.SHEETS3.map(s => `<li><b>${s.name}</b>は${s.kind}：${s.pass === 1 ? "ほとんどの光が通る" : s.pass > 0 ? "光の一部が通る" : "光がまったく通らない"}。</li>`).join('')}</ul>
      <p>光がさえぎられると、うしろにくらいところができる。そのくらいところが<b>かげ</b>。</p>`,
    cam: cam('block', 25, { dy: 1.8 }), lit: 'sheet3', look: {}, scene: 'block',
    fig: "光にさしこむ3まいの板",
  },
  {
    kicker: "4.4 · 1年生", title: "かがみ", sub: "光がはねかえる",
    body: `
      <p class="lede">光がかがみにあたって、はねかえる。</p>
      <p>光に正面をむけると、かがみは光をまっすぐもどす。かがみを少し回すと、光は新しい向きに進む。</p>
      <p>ちょうどよく回せば、光はまとにあたる。</p>`,
    cam: cam('mirror', 25, { dy: 2.0, dx: -0.4 }), lit: 'mirror4', look: {}, scene: 'mirror',
    fig: "かがみで光をねらう",
  },
  {
    kicker: "4.5 · 1年生", title: "遠くにいる人と話す", sub: "音や光でメッセージを送る",
    body: `
      <p class="lede">コップに向かって話す。声が糸をふるわせる。ふるえは、糸をつたって、もう1つのコップまで行く。</p>
      <p>遠くにいる友だちに、声が聞こえる。</p>
      <p>光でもメッセージを送れる。懐中電灯を${M.BLINKS5}回ピカピカさせる。それは「ここにいるよ」という意味かもしれない。</p>
      <p>人は、電話や船の明かりのように、遠くの人と話すための道具をたくさん作ってきた。</p>`,
    cam: cam('phone', 26, { dy: 1.1 }), lit: 'phone5', look: {}, scene: 'phone',
    fig: "コップ電話と、懐中電灯の合図",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  drum0: { text: "たたくと、皮がふるえる。", facts: s => [['skin', M.shake0(s.c) > 0.1 ? 'shaking' : 'still']] },
  stick0: { text: "ばちがたいこをたたく。", facts: () => [["くり返しでたたく", `${M.HITS0}`]] },
  grains0: { text: "皮の上の米は、ふるえるとはねる。", facts: s => [['rice', M.jump0(s.c) > 0.05 ? 'jumping' : 'resting']] },
  posts1: { text: "くいが糸をピンと張っている。", facts: () => [] },
  string1: { text: "はじくと、しんどうして音が出る。", facts: s => [['sound', M.sounding1(s.c) ? 'yes' : 'no']] },
  box2: { text: "とじると、中はくらい。", facts: s => [['inside', M.on2(s.c) > 0.5 ? 'lit' : 'dark']] },
  ball2: { text: "光がものではねかえって目にとどくと、見える。", facts: s => [["見えるかな？", M.on2(s.c) > 0.5 ? 'yes' : 'no']] },
  light2: { text: "懐中電灯は光を出す。", facts: s => [['flashlight', M.on2(s.c) > 0.5 ? 'on' : 'off']] },
  torch3: { text: "光がかべにあたる。", facts: () => [] },
  wall3: { text: "光があたるところは明るく、かげはくらい。", facts: s => [['spot', M.passNow3(s.c) > 0.9 ? 'bright' : M.passNow3(s.c) > 0.2 ? 'dim' : 'shadow']] },
  sheet3: { text: "光を通す板もあれば、さえぎる板もある。", facts: s => [['sheet', M.SHEETS3[M.which3(s.c)].name], ["それは", M.SHEETS3[M.which3(s.c)].kind]] },
  torch4: { text: "光がかがみにあたる。", facts: () => [] },
  mirror4: { text: "光がはねかえる。回して、ねらいをさだめよう。", facts: s => [['turned', `${Math.round(-M.TURN4(s.c))}°`]] },
  target4: { text: "かがみをちょうどよく回すと、光がとどく。", facts: s => [['hit?', M.onTarget4(s.c) ? 'yes' : 'no']] },
  phone5: { text: "声が糸をふるわせる。友だちに聞こえる。", facts: s => [['string', M.talk5(s.c) > 0.1 ? 'shaking' : 'still']] },
  lamp5: { text: "光のてんめつが、メッセージを運ぶ。", facts: s => [['blinks', `${M.blinksSeen5(s.c)} of ${M.BLINKS5}`]] },
};
