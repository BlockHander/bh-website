// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);
const k = n => n.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "第 6 章", title: "身體結構與感官", sub: "幫助生物生存的各個部分",
    body: `
      <p class="lede">每一種生物都是由許多部分組成的。每個部分都有一項工作,幫助它生活、成長,並生出更多同類。</p>
      <p>圖中,水從植物的根往上爬,經過莖,到達葉子。後面的頁面會看動物的內部、跟著光線進入眼睛,還會看一個小孩接球。</p>`,
    cam: { target: [ST.plant, 1.4, 0], az: -14, el: 10, dist: 26 }, lit: 'flower1', look: {}, scene: 'plant',
    fig: "一株開花的植物",
  },
  {
    kicker: "6.1 · 4 年級", title: "植物的各部分與它們的工作", sub: "根、莖、葉、花和刺",
    body: `
      <p class="lede">植物的各個部分一起合作,讓它活下去。每個部分都有自己的工作。</p>
      ${rows(['part', "它的職責"], M.PLANT.map(([a, b]) => [cap(a), b]))}
      <p>看看藍色的水。它從根進去,沿著莖往上,再送到葉子。有些部分是<b>外部</b>構造,像是刺和花。有些是<b>內部</b>構造,像是莖裡面運送水的細小管子。</p>`,
    cam: { target: [ST.plant, 0.8, 0], az: 12, el: 8, dist: 26 }, lit: 'stem1', look: {}, scene: 'plant',
    fig: "水在植物裡往上爬",
  },
  {
    kicker: "6.2 · 4 年級", title: "動物的內部與外部", sub: "讓身體運作的器官",
    body: `
      <p class="lede">動物的身體內部和外部都有各個部分。每一個都幫助動物生存。</p>
      ${rows(['inside', "它的職責"], M.ORGANS.map(([a, b]) => [cap(a), b]))}
      <p>圖中,紅色的心臟在跳動,藍色的肺充滿了空氣。休息時,成年人的心臟每分鐘跳約 ${M.HEART.lo} 到 ${M.HEART.hi} 次。</p>
      <p>外部的部分也有幫助:${M.OUTSIDE.map(([a, b]) => `${a} ${b}`).join('; ')}。</p>`,
    cam: { target: [ST.body, 3.6, 0], az: -10, el: 6, dist: 28 }, lit: 'heart2', look: {}, scene: 'body',
    fig: "身體裡面的器官",
  },
  {
    kicker: "6.3 · 4 年級", title: "我們怎麼看見東西", sub: "光從物體反射,進入我們的眼睛",
    body: `
      <p class="lede">當光從一個物體反射出來,進入你的眼睛,你就看見了這個物體。</p>
      <p>燈會自己發光。蘋果不會。燈的光照到蘋果,然後反射出去。其中一些光線進入眼睛,所以眼睛看見了蘋果。</p>
      <p>接著燈關了。沒有光從蘋果反射出來,所以眼睛什麼也看不見。這就是你在黑暗的房間裡看不見東西的原因。</p>
      <p>光的速度非常快。它每秒約走 ${k(M.LIGHT_KM_S)} 公里。</p>`,
    cam: { target: [ST.see + 0.3, 2.4, 0], az: 0, el: 10, dist: 32 }, lit: 'light3', look: {}, scene: 'see',
    fig: "燈、蘋果、眼睛",
  },
  {
    kicker: "6.4 · 4 年級", title: "感覺、大腦與反應", sub: "感覺到、想一想,然後行動",
    body: `
      <p class="lede">你的感覺器官蒐集資訊。你的大腦理解這些資訊,並決定要怎麼做。</p>
      <p>五種感覺是${M.SENSES.map(([a, b]) => `${a} (${b})`).join(', ')}。</p>
      <p>圖中,眼睛看見一顆球。訊息傳到大腦。大腦把訊息送給手臂,手就接住了球。這一切不到一秒鐘。</p>
      <p>大腦也會<b>記住</b>。多練習,你就接得更快。在一次虛構的班級測驗中,每試一次,掉下來的尺在被接住前掉得越來越短:</p>
      ${rows(['try', ...M.TRIES.map((_, i) => i + 1)], [["尺掉下的距離(公分)", ...M.TRIES]])}`,
    cam: { target: [ST.react + 0.5, 2.4, 0], az: -14, el: 8, dist: 24 }, lit: 'nerves4', look: {}, scene: 'react',
    fig: "看見球並接住它",
  },
];

export const PLATES = {
  soil1: { text: "土壤留住水分,也留住根。", facts: () => [] },
  roots1: { text: `根:${M.PLANT[0][1]}。`, facts: () => [] },
  stem1: { text: `莖${M.PLANT[1][1]}。`, facts: () => [] },
  thorns1: { text: `刺${M.PLANT[4][1]}。`, facts: () => [] },
  leaves1: { text: `葉子${M.PLANT[2][1]}。`, facts: () => [] },
  flower1: { text: `花${M.PLANT[3][1]}。`, facts: () => [] },
  water1: { text: "來自土壤的水,從根進入,沿著莖往上到葉子。", facts: () => [] },
  skin2: { text: `皮膚:${M.OUTSIDE[0][1]}。`, facts: () => [] },
  brain2: { text: `大腦${M.ORGANS[0][1]}。`, facts: () => [] },
  lungs2: { text: `肺${M.ORGANS[2][1]}。`, facts: () => [["圖中的呼吸", `每分鐘 ${M.perMinute(M.BREATH)}`]] },
  heart2: { text: `心臟${M.ORGANS[1][1]}。`, facts: () => [["休息中的成年人", `每分鐘 ${M.HEART.lo}–${M.HEART.hi} 次`], ["見圖中", `每分鐘 ${M.perMinute(M.BEAT)}`]] },
  stomach2: { text: `胃${M.ORGANS[3][1]}。`, facts: () => [] },
  table3: { text: "一張讓蘋果放著的桌子。", facts: () => [] },
  lamp3: { text: "燈會自己發光。", facts: s => [['lamp', M.lampOn(s.c) ? 'on' : 'off']] },
  apple3: { text: "蘋果自己不會發光。我們是靠從它反射出來的光看見它的。", facts: () => [] },
  eye3: { text: "只有蘋果的光進入眼睛時,眼睛才看得見蘋果。", facts: s => [["看見蘋果", M.lampOn(s.c) ? 'yes' : 'no']] },
  light3: { text: "燈的光,從蘋果反射,進入眼睛。", facts: () => [['speed', `每秒約 ${k(M.LIGHT_KM_S)} 公里`]] },
  dark3: { text: "燈關掉時,沒有光從蘋果反射出來,所以什麼也看不見。", facts: () => [] },
  kid4: { text: "一個快要接到球的小孩。", facts: s => [['now', M.STEP(s.c)]] },
  eyes4: { text: "眼睛感覺到球飛過來。", facts: () => [] },
  arms4: { text: "大腦送出訊息時,手臂和雙手就會移動。", facts: () => [] },
  ball4: { text: "一顆朝小孩丟過來的球。", facts: () => [] },
  nerves4: { text: "訊息:從眼睛到大腦,再從大腦到手臂。", facts: s => [['now', M.STEP(s.c)]] },
};
