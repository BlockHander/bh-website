// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every list comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => xs.slice(0, -1).join(', ') + ' and ' + xs.at(-1);

export const PAGES = [
  {
    kicker: "第 1 章", title: "線條與形狀", sub: "藝術家畫出的第一批記號",
    body: `
      <p class="lede"><b>線條</b>是一個移動的點留下的路徑。</p>
      <p>把鉛筆放在紙上,移動它。鉛筆尖就像出去散步。它走過的地方就是一條線。</p>
      <p>藝術家用線條畫出邊緣、做出形狀,也表現感覺。每一幅畫都從這裡開始。</p>`,
    cam: cam('open', 32, { el: 8 }), lit: 'dot', look: {}, scene: 'open',
    fig: "一個點去散步",
  },
  {
    kicker: "1.1 · K–2 年級", title: "線條的種類", sub: "直線、曲線、鋸齒線、波浪線、螺旋線、虛線",
    body: `
      <p class="lede">線條有很多種。這裡有 ${M.KINDS.length} 種。</p>
      <ul class="rules">
        <li><b>直</b>線從不彎曲。</li>
        <li><b>曲</b>線彎得很圓滑。</li>
        <li><b>鋸齒</b>線有尖尖的轉角。</li>
        <li><b>波浪</b>線一上一下地彎,一再重複。</li>
        <li><b>螺旋</b>線繞著中心捲起來。</li>
        <li><b>虛</b>線會停下來,又開始。</li>
      </ul>
      <p>線條也可以粗或細、長或短。試著把每一種都畫畫看。</p>`,
    cam: cam('kinds', 36, { dx: 0.4 }), lit: 'zigzag', look: {}, scene: 'kinds',
    fig: "六種線條",
  },
  {
    kicker: "1.2 · 1–3 年級", title: "有感覺的線條", sub: "線條走的方向,會改變它給人的感覺",
    body: `
      <p class="lede">線條指的方向,可以讓一幅畫帶有某種感覺。</p>
      <p><b>水平</b>線是躺著的,像地面或平靜的湖。它給人平靜、休息的感覺。</p>
      <p><b>垂直</b>線是站著的,像樹木和高樓。它給人高大、強壯的感覺。</p>
      <p><b>斜</b>線是傾斜的。它們看起來好像會倒下或跑起來,所以給人移動、忙碌的感覺。</p>`,
    cam: cam('feel', 36, { dy: -0.6 }), lit: 'diagonal', look: {}, scene: 'feel',
    fig: "水平、垂直、斜線",
  },
  {
    kicker: "1.3 · K–2 年級", title: "線條做出形狀", sub: "一條封閉的線就做出一個形狀",
    body: `
      <p class="lede">當一條線回到它開始的地方,就做出一個<b>形狀</b>。</p>
      <p>形狀是平的。它有高和寬。它有裡面和外面。</p>
      <p>這裡一條線封閉了 ${M.SHAPES.length} 次:一個${list(M.SHAPES.map(s => s[0]))}。</p>
      <p>圓形沒有直邊。三角形有 ${M.SHAPES[2][1]}。正方形和長方形各有 ${M.SHAPES[1][1]}。</p>`,
    cam: cam('geo', 36), lit: 'triangle', look: {}, scene: 'geo',
    fig: "四條封閉的線",
  },
  {
    kicker: "1.4 · 2–4 年級", title: "幾何形狀與有機形狀", sub: "量得出來的形狀與自由的形狀",
    body: `
      <p class="lede">形狀分成兩大家族。</p>
      <p><b>幾何</b>形狀精確而規則,像${list(M.GEOMETRIC)}。你可以用尺或圓規畫出它們。</p>
      <p><b>有機</b>形狀自由而不規則,像${list(M.ORGANIC)}。它們是我們在大自然裡找到的形狀。</p>
      <p>許多藝術作品兩種都會用。一幅城市的畫可能滿是幾何形狀;一幅花園的畫,則滿是有機形狀。</p>`,
    cam: cam('organic', 34, { dx: 0.4 }), lit: 'traced', look: {}, scene: 'organic',
    fig: "形狀的兩個家族",
  },
  {
    kicker: "1.5 · 3–5 年級", title: "輪廓線", sub: "畫出物體的邊緣",
    body: `
      <p class="lede"><b>輪廓線</b>沿著物體的邊緣走。</p>
      <p>要畫輪廓,先看著物體的邊緣。讓眼睛沿著它慢慢移動。讓你的鉛筆用同樣的方式、同樣的速度移動。</p>
      <p>多看物體,少看紙。線條可能會有點抖。沒關係:輪廓畫呈現的是你看得有多仔細。</p>
      <p>裡面的線,像袖子的摺痕,也可以是輪廓。</p>`,
    cam: cam('contour', 30, { dx: 0.3 }), lit: 'drawing', look: {}, scene: 'contour',
    fig: "沿著花瓶的邊緣描畫",
  },
];

// breakdowns, one per assembly in world.js
const kind = k => ({ text: `一條${k}線。`, facts: () => [['kind', k], ["其中之一", `${M.KINDS.length} kinds`]] });
export const PLATES = {
  page0: { text: "紙:畫畫發生的空間。", facts: () => [['shape', 'rectangle']] },
  walk: { text: "這個點到目前為止走過的路徑。", facts: s => [['drawn', `${Math.round(M.walk(s.c) * 100)}%`]] },
  dot: { text: "一個會移動的點。它走過的地方就是線。", facts: () => [['makes', "一條線"]] },
  page1: { text: "六條線,一條在另一條下面。", facts: () => [['lines', `${M.KINDS.length}`]] },
  ...Object.fromEntries(M.KINDS.map(k => [k, kind(k)])),
  horizontal: { text: "躺著,像地面。", facts: () => [['feels', M.FEEL[0][1]]] },
  vertical: { text: "站著,像一棵樹。", facts: () => [['feels', M.FEEL[1][1]]] },
  diagonal: { text: "傾斜著,好像快要倒下或跑起來。", facts: () => [['feels', M.FEEL[2][1]]] },
  page3: { text: "四條封閉的線。", facts: () => [['shapes', `${M.SHAPES.length}`]] },
  ...Object.fromEntries(M.SHAPES.map(([k, n]) => [k, { text: `${k}:一條封閉的線。`, facts: () => [["直邊", `${n}`]] }])),
  geometric: { text: "精確的形狀,用測量做出來。", facts: () => [['examples', M.GEOMETRIC.join(', ')]] },
  organic: { text: "自由的形狀,像大自然裡的那些。", facts: () => [['examples', M.ORGANIC.join(', ')]] },
  traced: { text: "有機形狀的邊緣是彎曲的。", facts: () => [["直邊", '0']] },
  vase: { text: "被畫的東西。", facts: () => [['form', "一個立體物"]] },
  eye: { text: "慢慢地看著邊緣。", facts: () => [["看著", "受詞"]] },
  drawing: { text: "一條沿著邊緣走的線。", facts: s => [['traced', `${Math.round(M.contour(s.c) * 100)}%`]] },
};
