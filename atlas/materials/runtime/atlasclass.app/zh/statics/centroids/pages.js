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
    kicker: "第8章", title: "形心", sub: "物体的平衡点所在",
    body: `
      <p class="lede">物体的每一小块都有重力，但在平衡问题中，我们可以用一个力来代替全部：总重力，作用在<b>重心</b> <i>G</i> 上。</p>
      <p>对于厚度和材料都均匀的平板，<i>G</i> 就是其面积的<b>形心</b>，即面积的平均位置：</p>
      <div class="eq">${tex(String.raw`\bar{x} = \frac{\Sigma \tilde{x} A}{\Sigma A}, \qquad \bar{y} = \frac{\Sigma \tilde{y} A}{\Sigma A}`)}</div>
      <p>把平板挂在一个销钉上，它会转动到 <i>G</i> 正好位于销钉正下方为止，因为在其他位置，重力会对销钉产生力矩。沿竖直方向画出这条线，再从第二个孔悬挂一次，两条线的交点就是 <i>G</i>。</p>
      <p>这块 L 形板的两条边长 ${LP.a} m，宽 ${LP.t} m。把它分成竖直部分（${f(LP.parts[0].A, 2)} m²）和底脚部分（${f(LP.parts[1].A, 2)} m²）：</p>
      <div class="eq">${tex(String.raw`\bar{x} = \frac{0.1(0.16) + 0.5(0.12)}{0.28} = 0.271\ \text{m}`)}</div>
      <p>由对称性得 <i>ȳ</i> = ${f(LP.y, 3)} m。这个点落在拐角的空隙里，不在金属上：形心不一定位于物体之内。</p>`,
    cam: cam('cg', 2.3, { dist: 14 }), lit: 'cg', scene: 'cg', look: {},
    fig: "悬挂在两个孔上的 L 形板",
  },
  {
    kicker: '8.1', title: "用积分求形心", sub: "把薄窄条加起来",
    body: `
      <p class="lede">对于边缘是曲线或斜线的面积，把它切成薄窄条，让求和变成积分：</p>
      <div class="eq">${tex(String.raw`\bar{y} = \frac{\int \tilde{y}\, dA}{\int dA}`)}</div>
      <p>对于底为 <i>b</i>、高为 <i>h</i> 的三角形，高度 <i>y</i> 处的窄条宽 <i>b</i>(<i>h</i> − <i>y</i>)/<i>h</i>，所以 d<i>A</i> = (<i>b</i>/<i>h</i>)(<i>h</i> − <i>y</i>) d<i>y</i>：</p>
      <div class="eq">${tex(String.raw`\int_0^h y\,\frac{b}{h}(h - y)\,dy = \frac{bh^2}{6}, \qquad \int dA = \frac{bh}{2}, \qquad \bar{y} = \frac{h}{3}`)}</div>
      <p>无论三角形形状如何，形心都在高度的三分之一处：靠近底边的宽窄条把平均值拉低了。</p>
      <p>对半径为 <i>r</i> 的半圆盘做同样的积分，得到在直径上方 <i>ȳ</i> = 4<i>r</i>/3π = ${f(M.SEMI, 3)}<i>r</i> 处。工程师很少做二重积分：表中列出了标准图形的形心，组合截面就用它们来拼出。</p>`,
    cam: cam('integrate', 1.9, { dist: 13 }), lit: 'integrate', scene: 'integrate', look: {},
    fig: "被一条薄窄条扫过的三角形",
  },
  {
    kicker: '8.2', title: "组合截面", sub: "你已经熟悉的图形",
    body: `
      <p class="lede">大多数截面由矩形、三角形和圆组成。分别求出每一部分的面积和形心，再求加权平均。孔洞按<b>负面积</b>计算。</p>
      <p>这个 T 形截面是一块 ${TS.fw} × ${TS.ft} mm 的翼缘叠在一块 ${TS.ww} × ${TS.wh} mm 的腹板上。从底部量起 <i>ỹ</i>：</p>
      ${tbl(['part', "<i>A</i> (mm²)", "<i>ỹ</i> (mm)", "<i>ỹA</i> (mm³)"], [['web', WEB.A, WEB.y, WEB.y * WEB.A], ['flange', FL.A, FL.y, FL.y * FL.A], ['total', TS.A, '', TS.parts.reduce((s, p) => s + p.y * p.A, 0)]])}
      <div class="eq">${tex(String.raw`\bar{y} = \frac{320\,000}{4000} = 80\ \text{mm}`)}</div>
      <p>由对称性，<i>x̄</i> 在腹板的中心线上。两部分面积相等，所以形心正好在它们两个形心的中间。</p>`,
    cam: cam('composite', 1.7, { dist: 14 }), lit: 'composite', scene: 'composite', look: {},
    fig: "拆开的 T 形截面",
  },
  {
    kicker: '8.3', title: "面积的惯性矩", sub: "面积离轴有多远",
    body: `
      <p class="lede">梁靠材料的拉伸和压缩来抵抗弯曲，而远离弯曲轴的材料作用要大得多。衡量这一点的量是<b>面积二阶矩</b>，也叫面积惯性矩：</p>
      <div class="eq">${tex(String.raw`I_x = \int y^2\, dA`)}</div>
      <p>每一窄条的贡献与它到轴的距离 <i>y</i> 的平方成正比。对于宽 <i>b</i>、高 <i>h</i> 的矩形，关于过形心的轴：</p>
      <div class="eq">${tex(String.raw`\bar{I} = \frac{b h^3}{12}`)}</div>
      <p>把一块 ${PK.b} × ${PK.h} mm 的木板平放，<i>Ī</i> = ${e6(PK.flat)} mm⁴。把它侧立起来，<i>Ī</i> = ${e6(PK.edge)} mm⁴：是前者的 ${f(PK.edge / PK.flat, 0)} 倍，即 200/50 的平方。这就是楼板搁栅要侧立着放的原因。</p>`,
    cam: cam('inertia', 2.0, { dist: 13 }), lit: 'inertia', scene: 'inertia', look: {},
    fig: "木板从平放转为侧立",
  },
  {
    kicker: '8.4', title: "平行轴定理", sub: "移动惯性矩的参考轴",
    body: `
      <p class="lede">表中给出的是各图形关于自身形心轴的 <i>Ī</i>。要把它换算到相距 <i>d</i> 的平行轴上：</p>
      <div class="eq">${tex(String.raw`I = \bar{I} + A d^2`)}</div>
      <p><i>Ad</i>² 这一项永远不为负，所以关于形心轴的 <i>I</i> 最小。</p>
      <p>8.2 中的 T 形截面，关于它自己位于上方 80 mm 处的形心轴：每一部分到该轴的距离为 ${f(Math.abs(WEB.d), 0)} mm。</p>
      ${tbl(['part', "<i>Ī</i> (mm⁴)", "<i>Ad</i>² (mm⁴)", "<i>I</i> (mm⁴)"], TS.parts.map(p => [p.name, e6(p.I, 3), e6(p.Ad2, 3), e6(p.Ix, 3)]).concat([['T-section', '', '', e6(TS.I, 3)]]))}
      <p>翼缘自身的 <i>Ī</i> 很小，但它离轴很远：几乎全靠 <i>Ad</i>² 这一项起作用。</p>`,
    cam: cam('parallel', 1.8, { dist: 13 }), lit: 'parallel', scene: 'parallel', look: {},
    fig: "T 形截面，逐部分计算",
  },
  {
    kicker: '8.5', title: "回转半径", sub: "以及梁为什么做成工字形",
    body: `
      <p class="lede"><b>回转半径</b>把一个截面浓缩成一个数：如果把全部面积集中在一条薄窄条里，放在这个距离处，就会有相同的 <i>I</i>。</p>
      <div class="eq">${tex(String.raw`k = \sqrt{\frac{I}{A}}`)}</div>
      <p>取 ${IB.A} mm² 的钢材。做成实心方钢（边长 ${f(SQ.s)} mm）时，<i>I</i> = ${e6(SQ.I)} mm⁴，<i>k</i> = ${f(SQ.k)} mm。改做成高 ${IB.hw + 2 * IB.tf} mm 的工字梁，翼缘为 ${IB.bf} × ${IB.tf} mm，腹板厚 ${IB.tw} mm：</p>
      <div class="eq">${tex(String.raw`I = \frac{20(160)^3}{12} + 2\Big[\frac{100(20)^3}{12} + 2000(90)^2\Big] = 39.36 \times 10^6\ \text{mm}^4`)}</div>
      <p>同样多的钢，抗弯能力是原来的 ${f(IB.ratio)} 倍，<i>k</i> = ${f(IB.k)} mm。翼缘位于弯曲应力最大的地方；腹板只是把它们隔开。</p>
      <p>在材料力学中，<i>k</i> 还决定柱子的细长程度，也就决定了它有多容易屈曲。</p>`,
    cam: cam('ibeam', 2.0, { dist: 12 }), lit: 'ibeam', scene: 'ibeam', look: {},
    fig: "方钢改成工字梁",
  },
];

export const PLATES = {
  cg: { text: "无论从哪个孔悬挂，平板都会转到形心 G 位于销钉正下方为止。",
    facts: () => [['area', `${f(LP.A, 2)} m²`], ["<i>x̄</i>", `${f(LP.x, 3)} m`], ["<i>ȳ</i>", `${f(LP.y, 3)} m`]] },
  integrate: { text: "高度 y 处的一条窄条 dA；从底边到顶点求和，平均高度是 h/3。",
    facts: s => { const p = M.triAt(M.T(s, 'integrate')); return [["<i>y</i>", `${f(Math.min(p.y, M.TRI.h), 2)} m`], ["窄条宽度", `${f(M.triWidth(Math.min(p.y, M.TRI.h)), 2)} m`], ["<i>ȳ</i>", `${f(M.TRI.y, 2)} m`]]; } },
  composite: { text: "T 形截面分成腹板和翼缘，各有自己的形心；合起来，形心在上方 80 mm 处。",
    facts: () => [['web', `${WEB.A} mm² 位于 ${WEB.y} mm 处`], ['flange', `${FL.A} mm² 位于 ${FL.y} mm 处`], ["<i>ȳ</i>", `${TS.y} mm`]] },
  inertia: { text: "轴不动；把木板转过来，它的面积就离轴更远。",
    facts: s => { const phi = M.plankAt(M.T(s, 'inertia')); return [['turned', `${f(phi * 180 / Math.PI, 0)}°`], ["<i>I</i>", `${e6(M.plankI(phi))} mm⁴`], ['flat', `${e6(PK.flat)} mm⁴`], ["侧立", `${e6(PK.edge)} mm⁴`]]; } },
  parallel: { text: "各部分自己的形心轴，以及它到 T 形截面形心轴的距离 d。",
    facts: () => [['web', `${e6(WEB.Ix, 3)} mm⁴`], ['flange', `${e6(FL.Ix, 3)} mm⁴`], ["<i>I</i>", `${e6(TS.I, 3)} mm⁴`]] },
  ibeam: { text: "同样面积的钢，翼缘移到远离轴的地方。",
    facts: s => { const m = M.morph(M.ibAt(M.T(s, 'ibeam'))); return [['area', `${IB.A} mm²`], ["<i>I</i>", `${e6(m.I)} mm⁴`], ["<i>k</i>", `${f(Math.sqrt(m.I / IB.A))} mm`]]; } },
};
