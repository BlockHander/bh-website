// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every place, name and step comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.4, dz = 0, az = 0, el = 40 } = {}) => ({ target: [ST[k] + dx, dy, dz], az, el, dist });

export const PAGES = [
  {
    kicker: "第3章", title: "地図と地球儀", sub: "地図の凡例、方位、陸地と水",
    body: `
      <p class="lede"><b>地球儀</b>は、地球の模型です。地球と同じように丸いです。</p>
      <p>青は水です。白は陸地です。赤いピンは、アメリカ合衆国にあります。</p>
      <p>地球の大部分は、水でおおわれています。100のうち、約${M.WATER}です。</p>`,
    cam: cam('open', 24, { dy: 0, el: 10 }), lit: 'here0', look: {}, scene: 'open',
    fig: "地球儀としての地球",
  },
  {
    kicker: '3.1', title: "上から見た絵", sub: "地図とは何か",
    body: `
      <p class="lede"><b>地図</b>は、ある場所を、上から見た絵です。</p>
      <p>鳥が町の上をとんでいるところを思いうかべてください。家の屋根、木、道路が見えます。</p>
      <p>町がぺちゃんこになるのを見てください。いま、地図になりました。自分の部屋や学校の地図もつくれます。</p>`,
    cam: cam('above', 28, { el: 52 }), lit: 'school1', look: {}, scene: 'above',
    fig: "町、そして町の地図",
  },
  {
    kicker: '3.2', title: "地図の凡例", sub: "記号の意味",
    body: `
      <p class="lede">地図は、<b>記号</b>を使います。記号は、本物のものを表す小さなかたちです。</p>
      <p><b>凡例</b>は、それぞれの記号が何を意味するかを教えてくれます。</p>
      <table class="data"><tr><th>記号</th><th>意味</th></tr>${M.KEY2.map(([k, s]) => `<tr><td>${s}</td><td>${k}</td></tr>`).join('')}</table>
      <p>凡例で記号をさがします。それから、地図の上でさがします。</p>`,
    cam: cam('key', 28, { el: 72, dx: 0.5 }), lit: 'key2', look: {}, scene: 'key',
    fig: "地図と凡例",
  },
  {
    kicker: '3.3', title: "どっちの方向？", sub: "北、南、東、西",
    body: `
      <p class="lede">4つの主な<b>方位</b>があります。北、南、東、西です。</p>
      <p>たいていの地図では、北が上です。南が下です。東が右です。西が左です。</p>
      <p><b>方位記号</b>が、方位を示します。</p>
      <p>公園へ行くには、北へ${M.NORTH3}ブロック歩きます。それから、東へ${M.EAST3}ブロック歩きます。</p>`,
    cam: cam('compass', 27, { el: 74, dx: 0.6 }), lit: 'walker3', look: {}, scene: 'compass',
    fig: "公園へ歩く道",
  },
  {
    kicker: '3.4', title: "陸と水", sub: "地形と水の広がり",
    body: `
      <p class="lede">地球には、たくさんの種類の陸地と水があります。</p>
      <ul class="rules">${M.FORMS4.map(([k, what]) => `<li><b>${k}</b>は、${what}。</li>`).join('')}</ul>`,
    cam: cam('land', 26, { el: 42 }), lit: 'pin4', look: {}, scene: 'land',
    fig: "陸と水",
  },
  {
    kicker: '3.5', title: "大陸と海洋", sub: "いちばん大きな陸地と、いちばん大きな水",
    body: `
      <p class="lede">いちばん大きな陸地のかたまりを、<b>大陸</b>といいます。大陸は${M.CONTINENTS.length}あります。</p>
      <p>${M.CONTINENTS.map(([n]) => n).join(', ')}。</p>
      <p>いちばん大きな水の広がりを、<b>海洋</b>といいます。海洋は${M.OCEANS.length}あります。</p>
      <p>${M.OCEANS.map(([n]) => n.replace(' Ocean', '')).join(', ')}。</p>
      <p>アメリカ合衆国は、北アメリカ大陸にあります。</p>`,
    cam: cam('world', 24, { dy: 0, el: 10 }), lit: 'world5', look: {}, scene: 'world',
    fig: "地球儀が回る",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  earth0: { text: "地球儀は、地球の小さくて丸い模型です。", facts: () => [['water', `100のうち約${M.WATER}`], ['continents', `${M.CONTINENTS.length}`], ['oceans', `${M.OCEANS.length}`]] },
  here0: { text: "アメリカ合衆国は、北アメリカにあります。", facts: () => [['continent', "北アメリカ"]] },
  town1: { text: "家、木、道路のある町。", facts: s => [["見え方:", M.flat1(s.c) > 0.5 ? "地図" : "町"]] },
  school1: { text: "上から見ると、学校はただのかたちです。", facts: s => [['height', M.flat1(s.c) > 0.5 ? 'flat' : 'tall']] },
  map2: { text: "地図になった町。", facts: () => [["見る方向", 'above']] },
  school2: { text: "記号になった学校。", facts: () => [['symbol', "赤い四角"]] },
  key2: { text: "凡例は、それぞれの記号の意味を教えてくれます。", facts: s => [[M.KEY2[M.key2(s.c)][1], M.KEY2[M.key2(s.c)][0]]] },
  grid3: { text: "通りが交わって、ブロックができます。", facts: () => [["歩いたブロック", `${M.NORTH3 + M.EAST3}`]] },
  home3: { text: "歩きはじめるのは、家から。", facts: () => [['start', 'home']] },
  park3: { text: "歩きおわるのは、公園。", facts: () => [['north', `${M.NORTH3} blocks`], ['east', `${M.EAST3} blocks`]] },
  compass3: { text: "地図の上が北です。", facts: () => [['up', 'north'], ['down', 'south'], ['right', 'east'], ['left', 'west']] },
  walker3: { text: "はじめに北、そして東。", facts: s => [['now', M.dir3(s.c)]] },
  land4: { text: "山、丘、平野、島。", facts: () => M.FORMS4.filter(([k]) => ['mountain', 'hill', 'plain', 'island'].includes(k)).map(([k, w]) => [k, w]) },
  water4: { text: "川、みずうみ、そして海。", facts: () => M.FORMS4.filter(([k]) => ['river', 'lake', 'ocean'].includes(k)).map(([k, w]) => [k, w]) },
  pin4: { text: "いま名前が出ているもの。", facts: s => [[M.FORMS4[M.form4(s.c)][0], M.FORMS4[M.form4(s.c)][1]]] },
  world5: { text: "地球儀は、地球が毎日回るように回ります。", facts: s => [["正面", M.facing(s.c)], ['continents', `${M.CONTINENTS.length}`], ['oceans', `${M.OCEANS.length}`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/mapsk2h.mjs
