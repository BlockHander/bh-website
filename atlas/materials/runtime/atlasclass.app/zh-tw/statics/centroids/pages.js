// Chapter 8 of Statics, page by page: centroids and area moments of inertia (center of gravity, centroids by
// integration, composite areas, the second moment of area, the parallel-axis theorem, the radius of gyration).
// Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const e6 = (x, n = 2) => `${f(x / 1e6, n)} × 10<sup>6</sup>`;
const LP = M.LP, TS = M.TS, PK = M.PLK, IB = M.IB, SQ = M.SQ;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -8, el: o.el ?? 6, dist: o.dist ?? 11 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const [WEB, FL] = TS.parts;

export const PAGES = [
  {
    kicker: "第 8 章", title: "形心", sub: "物體的平衡點在哪裡",
    body: `
      <p class="lede">物體的每一小部分都有重量，但在求平衡時，我們可以用一個力取代全部：總重量，作用在<b>重心</b> <i>G</i>。</p>
      <p>對於厚度與材料均勻的平板，<i>G</i> 就是其面積的<b>形心</b>，也就是面積的平均位置：</p>
      <div class="eq">${tex(String.raw`\bar{x} = \frac{\Sigma \tilde{x} A}{\Sigma A}, \qquad \bar{y} = \frac{\Sigma \tilde{y} A}{\Sigma A}`)}</div>
      <p>把平板掛在一根銷上，它會轉到 <i>G</i> 在銷的正下方才停下，因為在其他位置，重量會對銷產生力矩。沿鉛垂線畫一條線，再從第二個孔懸吊，兩條線的交點就是 <i>G</i>。</p>
      <p>這塊 L 形板的兩臂長 ${LP.a} m、寬 ${LP.t} m。把它分成直立部分（${f(LP.parts[0].A, 2)} m²）與底部（${f(LP.parts[1].A, 2)} m²）：</p>
      <div class="eq">${tex(String.raw`\bar{x} = \frac{0.1(0.16) + 0.5(0.12)}{0.28} = 0.271\ \text{m}`)}</div>
      <p>而 <i>ȳ</i> = ${f(LP.y, 3)} m，由對稱性可得。這一點落在轉角的空隙中，不在金屬上：形心不一定位於物體之內。</p>`,
    cam: cam('cg', 2.3, { dist: 14 }), lit: 'cg', scene: 'cg', look: {},
    fig: "用兩個孔懸吊的 L 形板",
  },
  {
    kicker: '8.1', title: "用積分求形心", sub: "把細條帶加起來",
    body: `
      <p class="lede">若邊緣是曲線或斜線，就把面積切成細條帶，讓總和變成積分：</p>
      <div class="eq">${tex(String.raw`\bar{y} = \frac{\int \tilde{y}\, dA}{\int dA}`)}</div>
      <p>對底為 <i>b</i>、高為 <i>h</i> 的三角形，高度 <i>y</i> 處的條帶寬為 <i>b</i>(<i>h</i> − <i>y</i>)/<i>h</i>，所以 d<i>A</i> = (<i>b</i>/<i>h</i>)(<i>h</i> − <i>y</i>) d<i>y</i>：</p>
      <div class="eq">${tex(String.raw`\int_0^h y\,\frac{b}{h}(h - y)\,dy = \frac{bh^2}{6}, \qquad \int dA = \frac{bh}{2}, \qquad \bar{y} = \frac{h}{3}`)}</div>
      <p>不論三角形的形狀如何，形心都在從底往上三分之一的位置：靠近底邊的寬條帶把平均位置往下拉。</p>
      <p>對半徑為 <i>r</i> 的半圓盤做同樣的積分，得到 <i>ȳ</i> = 4<i>r</i>/3π = ${f(M.SEMI, 3)}<i>r</i>（在直徑上方）。工程師很少做兩次積分：手冊列出了標準形狀的形心，組合面積就用它們來組成。</p>`,
    cam: cam('integrate', 1.9, { dist: 13 }), lit: 'integrate', scene: 'integrate', look: {},
    fig: "被細條帶掃過的三角形",
  },
  {
    kicker: '8.2', title: "組合面積", sub: "你已經熟悉的形狀",
    body: `
      <p class="lede">大多數截面是由矩形、三角形和圓組成的。求出每一塊的面積與形心，再取加權平均。孔洞視為<b>負面積</b>。</p>
      <p>這個 T 形截面是在 ${TS.ww} × ${TS.wh} mm 的腹板上放一塊 ${TS.fw} × ${TS.ft} mm 的翼板。從底部量起 <i>ỹ</i>：</p>
      ${tbl(['part', "<i>A</i> (mm²)", "<i>ỹ</i> (mm)", "<i>ỹA</i> (mm³)"], [['web', WEB.A, WEB.y, WEB.y * WEB.A], ['flange', FL.A, FL.y, FL.y * FL.A], ['total', TS.A, '', TS.parts.reduce((s, p) => s + p.y * p.A, 0)]])}
      <div class="eq">${tex(String.raw`\bar{y} = \frac{320\,000}{4000} = 80\ \text{mm}`)}</div>
      <p>由對稱性，<i>x̄</i> 在腹板的中心線上。兩部分面積相等，所以形心位於兩者形心的正中間。</p>`,
    cam: cam('composite', 1.7, { dist: 14 }), lit: 'composite', scene: 'composite', look: {},
    fig: "拆開的 T 形截面",
  },
  {
    kicker: '8.3', title: "面積的慣性矩", sub: "面積離軸有多分散",
    body: `
      <p class="lede">樑靠拉伸與壓縮材料來抵抗彎曲，而離彎曲軸愈遠的材料貢獻愈大。衡量這件事的量是<b>面積二次矩</b>，也稱面積慣性矩：</p>
      <div class="eq">${tex(String.raw`I_x = \int y^2\, dA`)}</div>
      <p>每一條帶按它到軸的距離 <i>y</i> 的平方計入。對寬 <i>b</i>、深 <i>h</i> 的矩形，繞通過其形心的軸：</p>
      <div class="eq">${tex(String.raw`\bar{I} = \frac{b h^3}{12}`)}</div>
      <p>把 ${PK.b} × ${PK.h} mm 的木板平放，<i>Ī</i> = ${e6(PK.flat)} mm⁴。把它側立，<i>Ī</i> = ${e6(PK.edge)} mm⁴：是原來的 ${f(PK.edge / PK.flat, 0)} 倍，即 200/50 的平方。這就是樓板格柵要側立的原因。</p>`,
    cam: cam('inertia', 2.0, { dist: 13 }), lit: 'inertia', scene: 'inertia', look: {},
    fig: "木板從平放轉成側立",
  },
  {
    kicker: '8.4', title: "平行軸定理", sub: "移動慣性矩的軸",
    body: `
      <p class="lede">手冊給出各形狀繞自身形心軸的 <i>Ī</i>。要把它換算到相距 <i>d</i> 的平行軸：</p>
      <div class="eq">${tex(String.raw`I = \bar{I} + A d^2`)}</div>
      <p><i>Ad</i>² 這一項永遠不為負，所以繞形心軸的 <i>I</i> 最小。</p>
      <p>8.2 的 T 形截面，繞它自己往上 80 mm 的形心軸：每一部分距離該軸 ${f(Math.abs(WEB.d), 0)} mm。</p>
      ${tbl(['part', "<i>Ī</i> (mm⁴)", "<i>Ad</i>² (mm⁴)", "<i>I</i> (mm⁴)"], TS.parts.map(p => [p.name, e6(p.I, 3), e6(p.Ad2, 3), e6(p.Ix, 3)]).concat([['T-section', '', '', e6(TS.I, 3)]]))}
      <p>翼板自己的 <i>Ī</i> 很小，但它離軸很遠：<i>Ad</i>² 這一項幾乎承擔了全部。</p>`,
    cam: cam('parallel', 1.8, { dist: 13 }), lit: 'parallel', scene: 'parallel', look: {},
    fig: "T 形截面，逐部分計算",
  },
  {
    kicker: '8.5', title: "迴轉半徑", sub: "以及樑為何做成工字形",
    body: `
      <p class="lede"><b>迴轉半徑</b>把一個截面濃縮成一個數：若把全部面積集中成一條細帶放在這個距離處，會得到相同的 <i>I</i>。</p>
      <div class="eq">${tex(String.raw`k = \sqrt{\frac{I}{A}}`)}</div>
      <p>取 ${IB.A} mm² 的鋼。做成實心方棒（邊長 ${f(SQ.s)} mm）時，<i>I</i> = ${e6(SQ.I)} mm⁴，<i>k</i> = ${f(SQ.k)} mm。改成高 ${IB.hw + 2 * IB.tf} mm 的工字樑，翼板為 ${IB.bf} × ${IB.tf} mm，腹板厚 ${IB.tw} mm：</p>
      <div class="eq">${tex(String.raw`I = \frac{20(160)^3}{12} + 2\Big[\frac{100(20)^3}{12} + 2000(90)^2\Big] = 39.36 \times 10^6\ \text{mm}^4`)}</div>
      <p>同樣的鋼，抗彎能力是原來的 ${f(IB.ratio)} 倍，<i>k</i> = ${f(IB.k)} mm。翼板位在彎曲應力最大處；腹板只負責把它們隔開。</p>
      <p>在材料力學中，<i>k</i> 也決定柱的細長程度，因此決定它多容易挫曲。</p>`,
    cam: cam('ibeam', 2.0, { dist: 12 }), lit: 'ibeam', scene: 'ibeam', look: {},
    fig: "方棒改成工字樑",
  },
];

export const PLATES = {
  cg: { text: "不論從哪個孔懸吊，板子都會轉到形心 G 在銷的正下方。",
    facts: () => [['area', `${f(LP.A, 2)} m²`], ["<i>x̄</i>", `${f(LP.x, 3)} m`], ["<i>ȳ</i>", `${f(LP.y, 3)} m`]] },
  integrate: { text: "高度 y 處的一條帶 dA；從底到頂點全部加起來，它們的平均高度是 h/3。",
    facts: s => { const p = M.triAt(M.T(s, 'integrate')); return [["<i>y</i>", `${f(Math.min(p.y, M.TRI.h), 2)} m`], ["條帶寬", `${f(M.triWidth(Math.min(p.y, M.TRI.h)), 2)} m`], ["<i>ȳ</i>", `${f(M.TRI.y, 2)} m`]]; } },
  composite: { text: "T 形分成腹板與翼板，各有自己的形心；合起來在往上 80 mm 處。",
    facts: () => [['web', `${WEB.A} mm² 位於 ${WEB.y} mm`], ['flange', `${FL.A} mm² 位於 ${FL.y} mm`], ["<i>ȳ</i>", `${TS.y} mm`]] },
  inertia: { text: "軸不動；把木板轉動，它的面積就離軸更遠。",
    facts: s => { const phi = M.plankAt(M.T(s, 'inertia')); return [['turned', `${f(phi * 180 / Math.PI, 0)}°`], ["<i>I</i>", `${e6(M.plankI(phi))} mm⁴`], ['flat', `${e6(PK.flat)} mm⁴`], ["側立", `${e6(PK.edge)} mm⁴`]]; } },
  parallel: { text: "各部分自己的形心軸，以及它到 T 形形心軸的距離 d。",
    facts: () => [['web', `${e6(WEB.Ix, 3)} mm⁴`], ['flange', `${e6(FL.Ix, 3)} mm⁴`], ["<i>I</i>", `${e6(TS.I, 3)} mm⁴`]] },
  ibeam: { text: "同樣面積的鋼，翼板移到離軸很遠的地方。",
    facts: s => { const m = M.morph(M.ibAt(M.T(s, 'ibeam'))); return [['area', `${IB.A} mm²`], ["<i>I</i>", `${e6(m.I)} mm⁴`], ["<i>k</i>", `${f(Math.sqrt(m.I / IB.A))} mm`]]; } },
};
