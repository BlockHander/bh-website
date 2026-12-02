// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const winter = M.HOURS5[11], summer = M.HOURS5[5];

export const PAGES = [
  {
    kicker: "第6章", title: "空のパターン", sub: "太陽、月、星",
    body: `
      <p class="lede">毎朝、太陽がのぼる。毎晩、しずむ。</p>
      <p>太陽は<b>東</b>からのぼる。昼には、空の高いところにある。そして<b>西</b>にしずむ。</p>
      <p>空には、パターンがある。同じことが何度もくり返されるので、次に何が起こるかがわかる。</p>
      <p class="note">太陽を直接見てはいけません。目をいためることがあります。</p>`,
    cam: cam('open', 34, { dy: 2.6 }), lit: 'sun0', look: {}, scene: 'open',
    fig: "1日の太陽の道すじ",
  },
  {
    kicker: "6.1 · 1年生", title: "1日のかげの変化", sub: "長い、短い、長い",
    body: `
      <p class="lede">棒が、日なたに立っている。そのかげは、太陽と反対の向きにのびる。</p>
      <p>朝は、太陽がひくい。かげは長い。</p>
      <p>昼は、太陽が高い。かげは短い。</p>
      <p>夕方は、太陽がまたひくくなる。かげはまた長くなるが、今度は反対の向きにのびる。</p>`,
    cam: cam('shadow', 31, { dy: 2.4 }), lit: 'shadow1', look: {}, scene: 'shadow',
    fig: "1日のぼうのかげ",
  },
  {
    kicker: '6.2 · Grade 1', title: "昼と夜", sub: "地球が回る",
    body: `
      <p class="lede">太陽は、地球の半分を照らす。その半分は昼。もう半分は夜。</p>
      <p>地球は、${M.HOURS}時間ごとに1回転する。回ると、あなたの家は光の中に入り、そして光から出る。</p>
      <p>だから、太陽はのぼったりしずんだりするように見える。ほんとうに回っているのは、地球だ。</p>`,
    cam: cam('spin', 32, { dy: 0.8, dx: -1.6, el: 14 }), lit: 'you2', look: {}, scene: 'spin',
    fig: "地球が回って、昼から夜へ",
  },
  {
    kicker: "6.3 · 1年生", title: "月のかたち", sub: "毎月くり返すパターン",
    body: `
      <p class="lede">月は、かたちがかわるように見える。ほんとうにかわっているわけではない。</p>
      <p>太陽は、いつも月の半分を照らしている。月が地球のまわりを回ると、照らされた半分が、多く見えたり少なく見えたりする。</p>
      <p>細い<b>三日月</b>から、<b>半月</b>、まるい<b>満月</b>になり、またもどる。約${M.MONTH}日かかる。そして、また最初からはじまる。</p>`,
    cam: cam('moon', 30, { dy: 1.6 }), lit: 'moon3', look: {}, scene: 'moon',
    fig: "1か月の月のかたち",
  },
  {
    kicker: "6.4 · 1年生", title: "Stars", sub: "いつもそこにある",
    body: `
      <p class="lede">夜は、たくさんの星が見える。昼は、見えない。</p>
      <p>星は、昼もそこにある。太陽の光がとても明るくて、星をかくしてしまう。</p>
      <p>太陽も、星の1つ。わたしたちにいちばん近い星だ。</p>`,
    cam: cam('stars', 31, { dy: 3.0 }), lit: 'stars4', look: {}, scene: 'stars',
    fig: "夜になると、星が出てくる",
  },
  {
    kicker: "6.5 · 1年生", title: "長い日、短い日", sub: "1年をとおした昼の時間",
    body: `
      <p class="lede">昼の時間が長い日と、短い日がある。</p>
      <p>棒グラフは、毎月1日ぶんの、シカゴの昼の時間を表している。</p>
      <p>12月は、昼の時間が約${winter}時間しかない。6月は約${summer}時間ある。</p>
      <p>冬は、日が短い。夏は、日が長い。このパターンは、毎年くり返される。</p>`,
    cam: cam('year', 32, { dy: 2.8, dx: -0.3 }), lit: 'chart5', look: {}, scene: 'year',
    fig: "シカゴの昼の時間",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  land0: { text: "南を向いている。東は左、西は右。", facts: () => [['sunrise', 'east'], ['sunset', 'west']] },
  sun0: { text: "東で上がり、西で下がる。", facts: s => [['time', M.clockText(s.c)], ["1日の一部", M.part(s.c)]] },
  post1: { text: "太陽の光をさえぎって、かげを作る。", facts: () => [['height', `${M.POST} m`]] },
  sun1: { text: "朝と夕方はひくく、昼は高い。", facts: s => [["空での高さ", M.night(s.c) ? 'down' : `${Math.round(M.alt(s.c))}°`]] },
  shadow1: { text: "太陽がひくいと、長い。高いと、短い。", facts: s => [['time', M.clockText(s.c)], ['shadow', M.night(s.c) || !isFinite(M.shadow(s.c)) ? '—' : `${M.shadow(s.c).toFixed(1)} m`]] },
  sun2: { text: "太陽に向いている半分の地球を照らす。", facts: () => [['lights', "地球の半分"]] },
  earth2: { text: "1日に1回転する。", facts: () => [["一回転", `${M.HOURS} hours`]] },
  you2: { text: "あなたの家は、昼の側に入り、そして夜の側に入る。", facts: s => [['now', M.facing2(s.c) ? 'day' : 'night']] },
  row3: { text: "かたちは順番に進み、また最初からはじまる。", facts: () => [["すべてのかたち", `約${M.MONTH}日`]] },
  moon3: { text: "照らされた半分が、多く見えたり少なく見えたりする。", facts: s => [['shape', M.PHASES[M.phase3(s.c)]], ["新月からの日数", `${M.day3(s.c)}`]] },
  sky4: { text: "昼は明るい。夜はくらい。", facts: s => [['now', M.dark4(s.c) > 0.6 ? 'night' : 'day']] },
  stars4: { text: "いつもそこにある。昼は、日光にかくされる。", facts: () => [["えがいた星", `${M.STARS}`]] },
  sun4: { text: "いちばん近い星。その光が、ほかの星をかくす。", facts: () => [] },
  chart5: { text: "夏は昼が長く、冬は短い。", facts: s => [[M.MONTHS[M.month5(s.c)], `約${M.HOURS5[M.month5(s.c)]}時間`], ["12月", `約${winter}時間`], ["6月", `約${summer}時間`]] },
};
