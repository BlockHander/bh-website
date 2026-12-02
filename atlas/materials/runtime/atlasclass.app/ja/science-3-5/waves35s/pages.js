// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const code = s => s.split('').join(' ').replace(/\./g, '•').replace(/-/g, '–');

export const PAGES = [
  {
    kicker: "第5章", title: "波と情報", sub: "さざ波、パターン、暗号",
    body: `
      <p class="lede"><b>波</b>とは、動いていくパターンです。波はエネルギーを場所から場所へ運び、パターンは知らせを運ぶことができます。</p>
      <p>図では、波が水の上を左から右へ進みます。赤いうきは波にのって、山では上がり、谷では下がります。</p>`,
    cam: { target: [ST.wave, 0.2, 0], az: -18, el: 22, dist: 34 }, lit: 'water1', look: {}, scene: 'wave',
    fig: "水の波",
  },
  {
    kicker: "5.1 · 4年生", title: "波のつくり", sub: "山、谷、ふれはば、波長",
    body: `
      <p class="lede">水の波には、高いところと低いところが規則正しくならぶパターンがあります。</p>
      <ul class="rules">
        <li><b>山</b>は高いところ、<b>谷</b>は低いところです。</li>
        <li><b>ふれはば</b>は、山が静かな水面よりどれだけ高くなるかです。ここでは${M.AMP} mです（作った大きさ）。</li>
        <li><b>波長</b>は、山から次の山までの距離です。ここでは${M.LAMBDA} mです。</li>
      </ul>
      <p>新しい山が${M.PERIOD}秒ごとにうきに届きます。${M.RUN}秒間に、${M.CRESTS}個の山が通りすぎます。</p>`,
    cam: { target: [ST.wave, 0.6, 0], az: 0, el: 10, dist: 32 }, lit: 'amp1', look: {}, scene: 'wave',
    fig: "振幅と波長",
  },
  {
    kicker: "5.2 · 4年生", title: "波はものを動かす", sub: "エネルギーは進み、水は進まない",
    body: `
      <p class="lede">赤いうきを見てください。上下にゆれますが、同じ場所にとどまっています。</p>
      <p>波は水の上を進みますが、水そのものは波といっしょには進みません。波が運ぶのは<b>エネルギー</b>です。そのエネルギーが、うきを持ち上げ、また落とします。</p>
      <p>岸に着いた波は、砂を動かしたり、ものをたおしたりします。遠くから運んできたエネルギーがそうさせるのです。</p>`,
    cam: { target: [ST.wave, 0.4, 1], az: -30, el: 14, dist: 26 }, lit: 'float1', look: {}, scene: 'wave',
    fig: "その場でゆれるうき",
  },
  {
    kicker: '5.3 · Grade 4', title: "大きな波ほど、エネルギーが大きい", sub: "ふれはば、そして波としての音",
    body: `
      <p class="lede">ふれはばが大きい波は、より多くのエネルギーを運びます。</p>
      <p>図の2つの波は、同じ波長です。大きい波のふれはばは${M.BIG} mで、小さい波の${M.SMALL} mの${M.TIMES}倍です（作った大きさ）。うきも${M.TIMES}倍の高さまで持ち上がります。</p>
      <p><b>音</b>も波です。太鼓の皮は<b>しんどう</b>し、とても速く前後に動きます。それが空気をおし、波が空気の中を通って耳に届きます。太鼓を強くたたくと、しんどうが大きくなり、大きな音がします。</p>`,
    cam: { target: [ST.compare + 1, 0, 0], az: -20, el: 26, dist: 32 }, lit: 'big3', look: {}, scene: 'compare',
    fig: "小さい波と大きい波",
  },
  {
    kicker: '5.4 · Grade 4', title: "パターンは知らせを運ぶ", sub: "モールス信号",
    body: `
      <p class="lede">パターンは、知らせを運ぶことができます。<b>モールス信号</b>では、文字ごとに、短い信号（点）と長い信号（線）のパターンがあります。</p>
      ${rows(['letter', 'code'], ['S', 'O', 'E', 'T'].map(l => [l, code(M.MORSE[l])]))}
      <p>ランプは、助けをよぶ合図<b>${M.WORD}</b>を点滅させます：${M.marks.map(code).join('  ')}。線は点の${M.DASH}倍の長さで、文字と文字の間には、もっと長い間があります。</p>
      <p>同じパターンは、ピーという音や太鼓の音のような音でも、船からの点滅のような光でも送れます。</p>`,
    cam: { target: [ST.morse, 1.1, 0], az: 0, el: 22, dist: 28 }, lit: 'code4', look: {}, scene: 'morse',
    fig: "点滅で送るSOS",
  },
  {
    kicker: '5.5 · Grade 4', title: "1と0の暗号", sub: "コンピューターが絵を送るしくみ",
    body: `
      <p class="lede">コンピューターやスマートフォンは、言葉も、音も、絵も、たった2つの信号のパターンで送ります。オンとオフで、<b>1</b>と<b>0</b>と書きます。これが<b>デジタル</b>の暗号です。</p>
      <p>この絵は、${M.COLS}×${M.ROWS}ますのます目です。それぞれのますは、1つの数で送られます。1は色がついている、0は空白という意味です。ますは1つずつ、1行ずつとどき、ハートがあらわれます。</p>
      <p>暗号には${M.CELLS}個の数があり、そのうち${M.ONES}個が1です。本物の写真も同じしくみで、ますの数が何百万にもなるだけです。</p>`,
    cam: { target: [ST.pixels + 0.8, 0, 0], az: 0, el: 58, dist: 26 }, lit: 'ones5', look: {}, scene: 'pixels',
    fig: "ハートを1ますずつ",
  },
];

export const PLATES = {
  water1: { text: "水面。山と谷のパターンが右へ進む。", facts: () => [['wavelength', `${M.LAMBDA} m`], ['amplitude', `${M.AMP} m`]] },
  calm1: { text: "静かな水面：波がないときの水の高さ。", facts: () => [] },
  float1: { text: "うき。波が通りすぎる間、同じ場所で上下にゆれる。", facts: s => [["今の高さ", `${M.height(0, s.c).toFixed(1)} m`], ["通りすぎた山", String(M.passed(s.c))]] },
  amp1: { text: "ふれはば：静かな水面から山のてっぺんまで。", facts: () => [['amplitude', `${M.AMP} m`]] },
  wl1: { text: "波長：山から次の山まで。", facts: () => [['wavelength', `${M.LAMBDA} m`], ["山が通りすぎる間かく", `${M.PERIOD} s`]] },
  small3: { text: "小さい波。うきを少ししか持ち上げない。", facts: () => [['amplitude', `${M.SMALL} m`]] },
  big3: { text: "同じ波長の大きい波。より多くのエネルギーを運ぶ。", facts: () => [['amplitude', `${M.BIG} m`], ["小さい波の何倍か", String(M.TIMES)]] },
  lamp4: { text: "信号ランプ。短い点滅が点、長い点滅が線。", facts: s => [['lamp', M.flashAt(s.c) >= 0 ? 'on' : 'off']] },
  code4: { text: `知らせ${M.WORD}。点滅1回ごとに1つのしるし。赤いしるしが、今送られている。`, facts: () => M.marks.map((m, i) => [M.WORD[i], code(m)]) },
  grid5: { text: "絵：ますのます目を、1つずつ送る。", facts: s => [["受け取ったます", `${M.sent(s.c)} of ${M.CELLS}`]] },
  ones5: { text: "1：ハートをつくる、色のついたます。", facts: () => [['1s', String(M.ONES)]] },
  zeros5: { text: "0：ハートのまわりの、空白のます。", facts: () => [['0s', String(M.CELLS - M.ONES)]] },
};
