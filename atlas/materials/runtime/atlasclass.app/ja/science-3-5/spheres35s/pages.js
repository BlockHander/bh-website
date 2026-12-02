// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const cap = s => s[0].toUpperCase() + s.slice(1);
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第10章", title: "地球の圏と水", sub: "陸、水、空気、生き物がいっしょに",
    body: `
      <p class="lede">地球には、<b>圏</b>とよばれる4つの大きな部分があります。陸、水、空気、そして生き物です。</p>
      <p>これらは、はなれているわけではありません。雨は空気から陸にふります。植物は土に育ち、水をのみます。魚は海を泳ぎます。それぞれの圏は、ほかの圏をいつも変えています。</p>`,
    cam: { target: [ST.spheres, 1.2, 0], az: -10, el: 12, dist: 46 }, lit: 'hydro1', look: {}, scene: 'spheres',
    fig: "地球の断面",
  },
  {
    kicker: "10.1 · 5年生", title: "地球の4つの圏", sub: "岩石、水、空気、生き物",
    body: `
      <p class="lede">科学者は、地球を4つの圏に分けます：</p>
      ${rows(['sphere', "それは何か"], M.SPHERES.map(([n, d]) => [`<b>${cap(n)}</b>`, d]))}
      <p>雲は、小さな水のつぶでできているので、水圏の一部です。木は生物圏の一部です。木が育つ土は、地圏の一部です。</p>`,
    cam: { target: [ST.spheres, 1.2, 0], az: 14, el: 14, dist: 44 }, lit: 'geo1', look: {}, scene: 'spheres',
    fig: "4つの圏",
  },
  {
    kicker: "10.2 · 5年生", title: "圏はたがいにはたらきあう", sub: "それぞれが、ほかの圏を変える",
    body: `
      <p class="lede">圏は、たがいにはたらきあいます。たとえば、つぎのようなことがあります：</p>
      <ul class="rules">${M.LINKS.map(([a, b, d]) => `<li><b>${cap(a)}と${b}：</b>${d}。</li>`).join('')}</ul>
      <p>図では、雨が丘を流れ下り、砂（赤）をふもとに運んで、つもらせます。木の根は割れ目にのび、少しずつ岩を2つに割ります。</p>`,
    cam: { target: [ST.interact - 1, 2, 0], az: 8, el: 12, dist: 42 }, lit: 'sand2', look: {}, scene: 'interact',
    fig: "雨、砂、根",
  },
  {
    kicker: "10.3 · 5年生", title: "地球の水はどこにあるか", sub: "ほとんどが塩水",
    body: `
      <p class="lede">地球の水の約${M.SALTY_PCT}％は塩水です。淡水は${M.ALL[2][1]}％だけで、そのほとんどはこおっています。</p>
      ${rows(["地球の水すべて", 'share'], M.ALL.map(([n, p]) => [cap(n), `${p}%`]))}
      ${rows(["淡水", 'share'], M.FRESH.map(([n, p]) => [cap(n), `${p}%`]))}
      <p>地球のすべての水を、${M.BOTTLE / 1000}リットル（${M.BOTTLE} mL）のボトルに入れたとします。淡水はわずか${M.FRESH_ML} mLで、そのうち約${M.ICE_ML} mLは氷です。湖、川、沼、しめった土、空気、こおった地面の水をぜんぶ合わせても、約${M.SURFACE_ML} mL、ほんの数てきです。</p>
      <p class="small">割合は、米国地質調査所（USGS）水科学スクールより、Gleick（1996）にもとづく。</p>`,
    cam: { target: [ST.water, 0.4, 0], az: 0, el: 6, dist: 44 }, lit: 'fresh3', look: {}, scene: 'water',
    fig: "すべての水、そして淡水の部分",
  },
  {
    kicker: "10.4 · 5年生", title: "地球の資源を守る", sub: "人や町にできること",
    body: `
      <p class="lede">人は毎日、陸、水、空気を使っています。地域の人々は、科学を使ってそれらを守ります。</p>
      <ul class="rules">${M.ACTIONS.map(([a, d]) => `<li><b>${cap(a)}:</b> ${d}.</li>`).join('')}</ul>
      <p>小さな変化も積み重なります。シャワーが1分間に${M.SHOWER.perMin}リットルの水を使うとします（作った数です）。${M.SHOWER.long}分のシャワーでは${M.LONG_L}リットルを使います。${M.SHOWER.short}分のシャワーでは${M.SHORT_L}リットルで、${M.SAVED_L}リットルの節約になります。1週間、毎日なら、${M.SAVED_WEEK}リットルです。</p>`,
    cam: { target: [ST.protect + 1, 2, 0], az: -10, el: 12, dist: 38 }, lit: 'short4', look: {}, scene: 'protect',
    fig: "2つのシャワーの水",
  },
];

export const PLATES = {
  geo1: { text: "地圏：岩石、土、砂、そして地球の熱い中心まで。", facts: () => [] },
  hydro1: { text: "水圏：海に加えて、すべての川、湖、雲、氷河、地下水のしずく。", facts: () => [['salty', `${M.SALTY_PCT}%`], ['fresh', `${M.ALL[2][1]}%`]] },
  atmo1: { text: "大気圏：地球をとりまく空気。天気や雲はここで起こる。", facts: () => [] },
  bio1: { text: "生物圏：木や人から海の魚まで、すべての生き物。", facts: () => [] },
  hill2: { text: "雨がふるたびに、少しずつけずられる、岩と土の丘。", facts: () => [] },
  rain2: { text: "空気から落ちた雨は、小川になって丘を流れ下る。水は土地のかたちを変える。", facts: s => [['raining', M.raining(s.c) > 0.3 ? 'yes' : 'no']] },
  sand2: { text: "水に運ばれる砂。水がおそくなるところで落ち、つもる。", facts: () => [] },
  rock2: { text: "育つ根に割られた岩。生き物も土地を変える。", facts: s => [['split', `${Math.round(M.crack(s.c) * 100)}％まで到達`]] },
  tree2: { text: "岩の割れ目に根をのばす木。", facts: () => [] },
  ocean3: { text: "海：塩水なので、この水はのめない。", facts: () => [['share', `${M.ALL[0][1]}%`]] },
  salty3: { text: "塩分のある地下水と塩湖。", facts: () => [['share', `${M.ALL[1][1]}%`]] },
  fresh3: { text: "地球上のすべての淡水：全体のほんの細い一部。", facts: () => [['share', `${M.ALL[2][1]}%`], ["1リットルのボトルでは", `${M.FRESH_ML} mL`]] },
  ice3: { text: "氷床と氷河：淡水だが、こおっている。", facts: () => [["淡水の割合", `${M.FRESH[0][1]}%`], ["ボトルの中では", `約 ${M.ICE_ML} mL`]] },
  ground3: { text: "地面の下の淡水の地下水。井戸でくみ上げられる。", facts: () => [["淡水の割合", `${M.FRESH[1][1]}%`]] },
  surface3: { text: "湖、川、沼、しめった土、空気、こおった地面：氷でも地下水でもない淡水。", facts: () => [["淡水の割合", `${M.FRESH[2][1]}%`], ["ボトルの中では", `約 ${M.SURFACE_ML} mL`]] },
  zoom3: { text: 'The right column is the fresh-water sliver, stretched to full height.', facts: () => [] },
  floor4: { text: "家。家族がどれだけ水を使うかを決める。", facts: () => [] },
  long4: { text: `${M.SHOWER.long}分のシャワー（作った数）。`, facts: () => [["使った水", `${M.LONG_L} L`]] },
  short4: { text: `${M.SHOWER.short}分のシャワー：同じシャワーで、時間は半分。`, facts: () => [["使った水", `${M.SHORT_L} L`]] },
  saved4: { text: "短いシャワーで節約できた水。", facts: () => [["1回のシャワーで", `${M.SAVED_L} L`], ["1週間で", `${M.SAVED_WEEK} L`]] },
  more4: { text: "リサイクルや公園を守ることも役立つ：ごみがへり、植物や動物のすみかが残る。", facts: () => [] },
};
