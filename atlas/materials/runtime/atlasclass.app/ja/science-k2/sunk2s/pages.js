// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "第2章", title: "日光・あたたかさ・天気", sub: "太陽は、地面をあたためる",
    body: `
      <p class="lede">日光は、ものをあたたかくする。</p>
      <p>クラスで、2本の温度計を外におく。1本は日光のあたるところ。もう1本は日かげ。</p>
      <p>朝は、どちらも${M.START0}°。昼には、日なたのは${M.SUN0}°。日かげのは${M.SHADE0}°。</p>
      <p>赤い線は、<b>あたたかく</b>なると上がる。</p>`,
    cam: cam('open', 27, { dy: 2.6 }), lit: 'inSun0', look: {}, scene: 'open',
    fig: "日なたと日かげ",
  },
  {
    kicker: "2.1 · 幼稚園", title: "太陽はものをあたためる", sub: "砂、岩、水",
    body: `
      <p class="lede">太陽が、砂、岩、水を照らす。</p>
      <p>クラスで、朝にそれらをしらべる。3つとも${M.START1}°。</p>
      <p>昼に、もう一度しらべる：</p>
      <table class="data"><tr><th>もの</th>${M.THINGS1.map(([n]) => `<td>${n}</td>`).join('')}</tr><tr><th>昼</th>${M.THINGS1.map(([, t]) => `<td>${t}°</td>`).join('')}</tr></table>
      <p>3つとも、日光であたたかくなった。ほかより、よくあたたまったものもある。</p>`,
    cam: cam('warm', 28, { dy: 2.4 }), lit: 'sand1', look: {}, scene: 'warm',
    fig: "太陽の下の、砂、岩、水",
  },
  {
    kicker: '2.2 · Kindergarten', title: "かげを作ろう", sub: "日光をさえぎって、すずしくする",
    body: `
      <p class="lede">校庭の一か所が、あつくなる。</p>
      <p>クラスで<b>日よけ</b>を作る。日よけは、日光をさえぎる。</p>
      <p>日なたでは、その場所は${M.OPEN2}°。日よけの下は、${M.UNDER2}°。</p>
      <p>木、かさ、屋根も、かげを作ることができる。</p>`,
    cam: cam('shade', 27, { dy: 2.6 }), lit: 'shade2', look: {}, scene: 'shade',
    fig: "あつい場所にかけた日よけ",
  },
  {
    kicker: "2.3 · 幼稚園", title: "天気とは？", sub: "空を見上げて、温度計を見る",
    body: `
      <p class="lede"><b>天気</b>とは、今日の空と空気のようすのこと。</p>
      <p>${M.KINDS3.slice(0, -1).join(", ")}の日も、${M.KINDS3.at(-1)}の日もある。風が強い日もある。</p>
      <p>空を見る。温度計を読んで、どのくらいあたたかいかを知る。</p>
      <p>天気は、日によってかわる。</p>`,
    cam: cam('weather', 27, { dy: 2.6 }), lit: 'sky3', look: {}, scene: 'weather',
    fig: "4つの天気",
  },
  {
    kicker: "2.4 · 幼稚園", title: "天気にはパターンがある", sub: "日数を数える",
    body: `
      <p class="lede">クラスで、${M.MONTH4}の毎日の天気に印をつける。</p>
      <table class="data"><tr><th>天気</th>${M.TALLY4.map(([n]) => `<td>${n}</td>`).join('')}</tr><tr><th>日数</th>${M.TALLY4.map(([, d]) => `<td>${d}</td>`).join('')}</tr></table>
      <p>${cap(M.most4)}の日がいちばん多かった。${cap(M.least4)}の日がいちばん少なかった。</p>
      <p>毎年くり返されるパターンもある。夏はあたたかい。冬はさむい。</p>`,
    cam: cam('chart', 26, { dy: 2.2 }), lit: 'most4', look: {}, scene: 'chart',
    fig: `${M.MONTH4}のわたしたちの天気`,
  },
  {
    kicker: "2.5 · 幼稚園", title: "嵐にそなえよう", sub: "天気予報は、これから何が来るかを教えてくれる",
    body: `
      <p class="lede"><b>天気予報</b>は、これからの天気を教えてくれる。</p>
      <p>この予報は、嵐が来ると言っている。家族は、嵐が来る前に家の中に入る。</p>
      <p>嵐は、強い風、大雨、かみなりをもたらすことがある。雷の音が聞こえたら、家の中に入ろう。</p>`,
    cam: cam('storm', 29, { dy: 2.4 }), lit: 'forecast5', look: {}, scene: 'storm',
    fig: "嵐が近づく",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  sun0: { text: "太陽の光が、地面をあたためる。", facts: () => [["照らす", "ひらけた地面"]] },
  inSun0: { text: "これは、日光のあたる場所にある。", facts: s => [['now', `${M.sun0(s.c)}°`], ["昼", `${M.SUN0}°`]] },
  inShade0: { text: "これは、日よけの下にある。", facts: s => [['now', `${M.shade0(s.c)}°`], ["昼", `${M.SHADE0}°`]] },
  sun1: { text: "太陽は、3つともを照らしている。", facts: () => [['morning', `それぞれ${M.START1}°`]] },
  sand1: { text: "太陽の下の砂。", facts: s => [['now', `${M.temp1(0, s.c)}°`], ["昼", `${M.THINGS1[0][1]}°`]] },
  rock1: { text: "太陽の下の岩。", facts: s => [['now', `${M.temp1(1, s.c)}°`], ["昼", `${M.THINGS1[1][1]}°`]] },
  water1: { text: "太陽の下の水。", facts: s => [['now', `${M.temp1(2, s.c)}°`], ["昼", `${M.THINGS1[2][1]}°`]] },
  sun2: { text: "昼の太陽が、まっすぐ照らす。", facts: () => [["ひらけた地面で", `${M.OPEN2}°`]] },
  shade2: { text: "日よけが、日光をさえぎる。", facts: s => [['spot', M.cover2(s.c) > 0.5 ? 'shaded' : "日なた"]] },
  spot2: { text: "日よけの下の場所は、すずしいまま。", facts: s => [['now', `${M.ground2(s.c)}°`], ["日なた", `${M.OPEN2}°`], ["日陰", `${M.UNDER2}°`]] },
  sky3: { text: "空は、日によってかわる。", facts: s => [['now', M.KINDS3[M.kind3(s.c)]]] },
  therm3: { text: "温度計で、どのくらいあたたかいかがわかる。", facts: s => [['now', `${M.TEMP3[M.KINDS3[M.kind3(s.c)]]}°`]] },
  chart4: { text: `${M.MONTH4}の1日ごとに、1つ印をつける。`, facts: () => M.TALLY4.map(([n, d]) => [n, `${d}`]) },
  most4: { text: `${cap(M.most4)}の日がいちばん多かった。`, facts: () => [['days', `${M.TALLY4.find(([n]) => n === M.most4)[1]}`]] },
  house5: { text: "嵐のときは、家の中が安全な場所。", facts: () => [["中に入る", "嵐の前に"]] },
  family5: { text: "予報を聞いて、じゅんびした。", facts: s => [['where', M.inside5(s.c) > 0.9 ? 'inside' : "中に入っていく"]] },
  storm5: { text: "黒い雲、雨、かみなり。", facts: s => [['now', M.stage5(s.c)]] },
  forecast5: { text: "天気予報は、これから来る天気を教えてくれる。", facts: s => [['says', M.stage5(s.c)]] },
};
