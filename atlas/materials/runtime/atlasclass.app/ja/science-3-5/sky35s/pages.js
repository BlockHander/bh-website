// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const k = n => n.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "第11章", title: "太陽・星・重力・影", sub: "地球の自転と公転で見えるもの",
    body: `
      <p class="lede">毎日、太陽は空を横ぎるように見え、かげはふれて長さが変わります。夜になると、星が出てきます。</p>
      <p>じつは、太陽が空を動いているのではありません。地球が自転しているのです。この章では、地球の自転、太陽のまわりの公転、そして重力で、見えるものがどう説明できるかを見ます。</p>`,
    cam: { target: [ST.shadow, 2.5, 0], az: 18, el: 22, dist: 58 }, lit: 'sun3', look: {}, scene: 'shadow',
    fig: "1日のぼうのかげ",
  },
  {
    kicker: "11.1 · 5年生", title: "重力は下に引く", sub: "下とは、地球の中心のほうこと",
    body: `
      <p class="lede"><b>重力</b>は、ものどうしが引きあう力です。地球の重力は、すべてのものを地球の<b>中心</b>に向かって引きます。</p>
      <p>地球は球なので、「下」は場所によってちがいます。図では、地球の4つの側に人が立っています。それぞれがボールを落とすと、どのボールも中心に向かって落ち、その人の足もとの地面に落ちます。</p>
      <p>だから、地球の反対側にいる人も落ちません。その人にとっても、下は地球の中心のほうなのです。</p>`,
    cam: { target: [ST.gravity, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'pull1', look: {}, scene: 'gravity',
    fig: "下は地球の中心のほう",
  },
  {
    kicker: "11.2 · 5年生", title: "太陽は星", sub: "近いので、より明るく見える",
    body: `
      <p class="lede">太陽は、夜に見える星と同じ<b>星</b>です。ずっと大きく明るく見えるのは、ずっと近くにあるからです。</p>
      <p>太陽までは約${M.SUN_MKM}百万kmあります。太陽の光が地球に届くまで、約${M.SUN_LIGHT[0]}分${M.SUN_LIGHT[1]}秒かかります。いちばん近いつぎの星、プロキシマ・ケンタウリは、約${M.PROXIMA_SHOW}光年はなれています。その光が届くまでに${Math.floor(M.PROXIMA_SHOW)}年以上かかります。太陽の約${k(M.TIMES_FARTHER)}倍の遠さです。</p>
      <p>まったく同じ2つのランプでも、同じことがわかります（作った例です）。1つはあなたから${M.LAMPS.near} m、もう1つは${M.LAMPS.far} mのところにあります。近いほうがずっと明るく見えます。</p>
      <p class="small">距離：天文単位（IAU）と、ガイア衛星によるプロキシマ・ケンタウリの測定。</p>`,
    cam: { target: [ST.stars + 0.5, 1.6, 0], az: 0, el: 10, dist: 56 }, lit: 'sun2', look: {}, scene: 'stars',
    fig: "近い星と遠い星",
  },
  {
    kicker: "11.3 · 5年生", title: "1日のかげの変化", sub: "長さと向きが変わる",
    body: `
      <p class="lede"><b>かげ</b>は、ものが日光をさえぎる場所にできます。かげは、いつも太陽と反対のほうをさします。</p>
      <p>朝は、太陽が東の低いところにあるので、ぼうのかげは長く、西をさします。正午は、太陽がいちばん高いので、かげはいちばん短くなります。夕方は、太陽が西の低いところにあり、かげはまた長くなって、東をさします。</p>
      <p>作った日の、${M.POST} mのぼうです：</p>
      ${rows(['time', "太陽の高さ", 'shadow', "かげのさす向き"], M.TABLE_H.map(h => [M.clock(h), `${Math.round(M.sunAlt(h))}°`, `${M.r2(M.shadowLen(h)).toFixed(2)} m`, M.way(M.sunAz(h) + 180)]))}`,
    cam: { target: [ST.shadow, 2.5, 0], az: -20, el: 30, dist: 48 }, lit: 'shadow3', look: {}, scene: 'shadow',
    fig: "かげはふれて、短くなる",
  },
  {
    kicker: "11.4 · 5年生", title: "昼と夜", sub: "地球は1日に1回自転する",
    body: `
      <p class="lede">地球は<b>地軸</b>を中心に、${M.DAY_H}時間に1回自転します。これが1日です。</p>
      <p>太陽に照らされるのは、太陽に向いた地球の半分だけです。その半分が<b>昼</b>です。反対の半分は<b>夜</b>です。地球が回ると、どの場所も、昼から夜、そしてまた昼へと運ばれます。</p>
      <p>地球は1時間に${M.DEG_PER_H}°回ります。東に向かって回るので、太陽は東からのぼり、西にしずむように見えます。</p>`,
    cam: { target: [ST.spin - 2.5, 0, 0], az: 16, el: 20, dist: 38 }, lit: 'person4', look: {}, scene: 'spin',
    fig: "日光の中で回る地球",
  },
  {
    kicker: "11.5 · 5年生", title: "1年の星のうつりかわり", sub: "地球の公転で夜空が変わる",
    body: `
      <p class="lede">地球は太陽のまわりも回っています。1周、つまり<b>公転</b>は1年で、約${M.YEAR_D}日かかります。</p>
      <p>夜、私たちは太陽と反対がわの、地球の暗いほうから外を見ています。地球が軌道を進むと、夜のがわが向く星がかわります。そのため、<b>星座</b>とよばれる星のならびの中には、1年のうち決まった時期にしか見えないものがあります。</p>
      <p>北半球では、${M.SKY[0][0]}は${M.SKY[0][1]}の夕方の空に光ります。${M.SKY[1][0]}は${M.SKY[1][1]}の夕方の空に光ります。</p>`,
    cam: { target: [ST.orbit, 0, 0], az: 0, el: 28, dist: 62 }, lit: 'earth5', look: {}, scene: 'orbit',
    fig: "地球の公転と2つの星座",
  },
];

export const PLATES = {
  ground3: { text: "平らな地面。北、南、東、西のしるしがある。", facts: () => [] },
  post3: { text: `高さ${M.POST} mのぼう。後ろの日光をさえぎる。`, facts: () => [['height', `${M.POST} m`]] },
  shadow3: { text: "ぼうのかげ。太陽と反対のほうをさし、太陽がいちばん高いときにいちばん短い。", facts: s => { const h = M.hourOf(s.c); return [['time', M.clock(h)], ['length', M.shadowText(h)], ['points', M.way(M.sunAz(h) + 180)]]; } },
  sun3: { text: "作った日の太陽：東からのぼり、正午に南でいちばん高くなり、西にしずむ。", facts: s => { const h = M.hourOf(s.c); return [['time', M.clock(h)], ['height', `${Math.round(M.sunAlt(h))}°`]]; } },
  path3: { text: "空を横ぎる太陽の通り道。地球の自転でできる。", facts: () => [['highest', `正午に${M.NOON_ALT}°`]] },
  earth1: { text: "地球、1つの球。重力が中心に向かって引く。", facts: () => [] },
  people1: { text: "地球の4つの側に立つ人たち。どの人にとっても、下は中心のほう。", facts: () => [] },
  balls1: { text: "どの人が落としたボールも、地球の中心に向かって落ちる。", facts: () => [] },
  pull1: { text: "重力が引く向き：どの矢印も地球の中心をさす。", facts: () => [["落ちるボールは速くなる", `1秒ごとに${M.G} m/s`]] },
  earth2: { text: "星を見る場所、地球。", facts: () => [] },
  sun2: { text: "太陽：星で、私たちにいちばん近い星。", facts: () => [['distance', `約${M.SUN_MKM}百万km`], ["光がかかる時間", `${M.SUN_LIGHT[0]}分${M.SUN_LIGHT[1]}秒`]] },
  view2: { text: "地球から見たそれぞれの星の大きさ：星の大きさを、距離でわったもの。", facts: () => [] },
  star2: { text: "太陽と同じ大きさの星。でもずっと遠いので、ぼんやりした点に見える。", facts: () => [["プロキシマ・ケンタウリ", `${M.PROXIMA_SHOW} light-years`], ["太陽の何倍の遠さか", `about ${k(M.TIMES_FARTHER)}`]] },
  light2: { text: "地球へ向かう光。遠い星の光は、届くまでに何年もかかる。", facts: () => [] },
  earth4: { text: "太陽に片側だけ照らされた地球。", facts: () => [] },
  axis4: { text: "地軸：地球が回るときの中心の線。", facts: () => [["一回転", `${M.DAY_H} hours`]] },
  equator4: { text: "地球といっしょに回る赤道。", facts: () => [['turns', `1時間に${M.DEG_PER_H}°`]] },
  person4: { text: "自転で、昼から夜へ運ばれる人。", facts: s => [["現地時間", M.clock(M.hourAt(s.c))]] },
  sun5: { text: "地球の軌道の中心にある太陽。", facts: () => [] },
  orbit5: { text: "太陽のまわりの地球の通り道。1周で1年。", facts: () => [["1周", `${M.YEAR_D} days`]] },
  earth5: { text: "地球。矢印は、夜のがわが向いている方向を示す。", facts: s => [["夜空に見えるもの", M.facing(s.c) < 0 ? "ほかの星" : M.SKY[M.facing(s.c)][0]]] },
  stars05: { text: `${M.SKY[0][0]}、北半球の冬の夕方の空に見える星座。`, facts: () => [] },
  stars15: { text: `${M.SKY[1][0]}、北半球の夏の夕方の空に見える星座。`, facts: () => [] },
};
