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
    kicker: "第8章", title: "図心", sub: "物体がつり合う点",
    body: `
      <p class="lede">物体のどの部分にも重さがありますが、つり合いを考えるときは、そのすべてを一つの力、つまり<b>重心</b> <i>G</i> に作用する全重量に置き換えられます。</p>
      <p>厚さと材質が一様な平らな板では、<i>G</i> はその面積の<b>図心</b>、つまり面積の平均位置です。</p>
      <div class="eq">${tex(String.raw`\bar{x} = \frac{\Sigma \tilde{x} A}{\Sigma A}, \qquad \bar{y} = \frac{\Sigma \tilde{y} A}{\Sigma A}`)}</div>
      <p>板をピンから吊るすと、<i>G</i> がピンの真下にくるまで回ります。それ以外の位置では、重さがピンのまわりにモーメントをもつからです。鉛直線を引き、別の穴から吊るしてもう一度引くと、二本の線は <i>G</i> で交わります。</p>
      <p>このL形の板は、脚の長さが ${LP.a} m、幅が ${LP.t} m です。立っている部分(${f(LP.parts[0].A, 2)} m²)と足の部分(${f(LP.parts[1].A, 2)} m²)に分けます。</p>
      <div class="eq">${tex(String.raw`\bar{x} = \frac{0.1(0.16) + 0.5(0.12)}{0.28} = 0.271\ \text{m}`)}</div>
      <p>そして対称性から <i>ȳ</i> = ${f(LP.y, 3)} m です。この点は角のすき間にあり、金属の外側です。図心が物体の中にあるとは限りません。</p>`,
    cam: cam('cg', 2.3, { dist: 14 }), lit: 'cg', scene: 'cg', look: {},
    fig: "二つの穴から吊るしたL形の板",
  },
  {
    kicker: '8.1', title: "積分による図心", sub: "細片を足し合わせる",
    body: `
      <p class="lede">縁が曲線や斜めの線になっている面積は、細い細片に切り分け、和を積分に置き換えます。</p>
      <div class="eq">${tex(String.raw`\bar{y} = \frac{\int \tilde{y}\, dA}{\int dA}`)}</div>
      <p>底辺 <i>b</i>、高さ <i>h</i> の三角形では、高さ <i>y</i> の細片の幅は <i>b</i>(<i>h</i> − <i>y</i>)/<i>h</i> なので、d<i>A</i> = (<i>b</i>/<i>h</i>)(<i>h</i> − <i>y</i>) d<i>y</i> です。</p>
      <div class="eq">${tex(String.raw`\int_0^h y\,\frac{b}{h}(h - y)\,dy = \frac{bh^2}{6}, \qquad \int dA = \frac{bh}{2}, \qquad \bar{y} = \frac{h}{3}`)}</div>
      <p>三角形の形によらず、図心は底辺から三分の一の高さにあります。底に近い幅の広い細片が平均を下に引くからです。</p>
      <p>半径 <i>r</i> の半円で同じ積分をすると、直径から上へ <i>ȳ</i> = 4<i>r</i>/3π = ${f(M.SEMI, 3)}<i>r</i> になります。技術者が二回も積分することはまずありません。標準的な形の図心は表にまとめられていて、合成断面はそれらから組み立てます。</p>`,
    cam: cam('integrate', 1.9, { dist: 13 }), lit: 'integrate', scene: 'integrate', look: {},
    fig: "細片で掃いた三角形",
  },
  {
    kicker: '8.2', title: "合成断面", sub: "すでに知っている形",
    body: `
      <p class="lede">ほとんどの断面は、長方形、三角形、円からできています。それぞれの面積と図心を求め、重みつき平均をとります。穴は<b>負の面積</b>として数えます。</p>
      <p>このT形断面は、${TS.fw} × ${TS.ft} mm のフランジが ${TS.ww} × ${TS.wh} mm のウェブの上に載ったものです。<i>ỹ</i> は底から測ります。</p>
      ${tbl(['part', "<i>A</i> (mm²)", "<i>ỹ</i> (mm)", "<i>ỹA</i> (mm³)"], [['web', WEB.A, WEB.y, WEB.y * WEB.A], ['flange', FL.A, FL.y, FL.y * FL.A], ['total', TS.A, '', TS.parts.reduce((s, p) => s + p.y * p.A, 0)]])}
      <div class="eq">${tex(String.raw`\bar{y} = \frac{320\,000}{4000} = 80\ \text{mm}`)}</div>
      <p>対称性から、<i>x̄</i> はウェブの中心線上にあります。二つの部分は面積が等しいので、図心は両者の図心の中間です。</p>`,
    cam: cam('composite', 1.7, { dist: 14 }), lit: 'composite', scene: 'composite', look: {},
    fig: "分解したT形断面",
  },
  {
    kicker: '8.3', title: "断面二次モーメント", sub: "面積が軸からどれだけ離れているか",
    body: `
      <p class="lede">はりは、材料を引き伸ばしたり押し縮めたりして曲げに抵抗し、曲げの軸から遠い材料ほどずっとよく働きます。その尺度が<b>断面二次モーメント</b>(面積の慣性モーメント)です。</p>
      <div class="eq">${tex(String.raw`I_x = \int y^2\, dA`)}</div>
      <p>各細片は、軸からの距離 <i>y</i> の2乗で効いてきます。幅 <i>b</i>、高さ <i>h</i> の長方形で、図心を通る軸まわりでは次のようになります。</p>
      <div class="eq">${tex(String.raw`\bar{I} = \frac{b h^3}{12}`)}</div>
      <p>${PK.b} × ${PK.h} mm の板を寝かせると <i>Ī</i> = ${e6(PK.flat)} mm⁴ です。縦に立てると <i>Ī</i> = ${e6(PK.edge)} mm⁴ で、${f(PK.edge / PK.flat, 0)}倍、つまり 200/50 の二乗になります。床の根太を縦にして置くのはこのためです。</p>`,
    cam: cam('inertia', 2.0, { dist: 13 }), lit: 'inertia', scene: 'inertia', look: {},
    fig: "寝かせた状態から縦に立てた板",
  },
  {
    kicker: '8.4', title: "平行軸の定理", sub: "断面二次モーメントを移す",
    body: `
      <p class="lede">表には、各形の自分の図心軸まわりの <i>Ī</i> が載っています。これを距離 <i>d</i> だけ離れた平行な軸まわりに移すには、次のようにします。</p>
      <div class="eq">${tex(String.raw`I = \bar{I} + A d^2`)}</div>
      <p><i>Ad</i>² の項は負にならないので、<i>I</i> は図心軸まわりで最小になります。</p>
      <p>8.2 のT形断面を、自身の図心軸(80 mm の高さ)のまわりで考えます。各部分はそこから ${f(Math.abs(WEB.d), 0)} mm の位置にあります。</p>
      ${tbl(['part', "<i>Ī</i> (mm⁴)", "<i>Ad</i>² (mm⁴)", "<i>I</i> (mm⁴)"], TS.parts.map(p => [p.name, e6(p.I, 3), e6(p.Ad2, 3), e6(p.Ix, 3)]).concat([['T-section', '', '', e6(TS.I, 3)]]))}
      <p>フランジ自身の <i>Ī</i> は小さいのですが、軸から遠くにあるので、ほとんどの働きを <i>Ad</i>² の項が担います。</p>`,
    cam: cam('parallel', 1.8, { dist: 13 }), lit: 'parallel', scene: 'parallel', look: {},
    fig: "T形断面を部分ごとに",
  },
  {
    kicker: '8.5', title: "断面二次半径", sub: "はりがI形をしている理由",
    body: `
      <p class="lede"><b>断面二次半径</b>は、断面を一つの数にまとめます。面積全体を細いひも状に集めたとき、同じ <i>I</i> になる距離です。</p>
      <div class="eq">${tex(String.raw`k = \sqrt{\frac{I}{A}}`)}</div>
      <p>鋼 ${IB.A} mm² を考えます。中実の正方形棒(1辺 ${f(SQ.s)} mm)では <i>I</i> = ${e6(SQ.I)} mm⁴、<i>k</i> = ${f(SQ.k)} mm です。これを高さ ${IB.hw + 2 * IB.tf} mm、フランジ ${IB.bf} × ${IB.tf} mm、ウェブ ${IB.tw} mm のI形はりに作り替えると、次のようになります。</p>
      <div class="eq">${tex(String.raw`I = \frac{20(160)^3}{12} + 2\Big[\frac{100(20)^3}{12} + 2000(90)^2\Big] = 39.36 \times 10^6\ \text{mm}^4`)}</div>
      <p>同じ鋼でも曲げにくさは${f(IB.ratio)}倍になり、<i>k</i> = ${f(IB.k)} mm です。フランジは曲げ応力がいちばん大きい場所にあり、ウェブはそれらを離して保つだけです。</p>
      <p>材料力学では、<i>k</i> は柱の細長さ、つまり座屈しやすさも決めます。</p>`,
    cam: cam('ibeam', 2.0, { dist: 12 }), lit: 'ibeam', scene: 'ibeam', look: {},
    fig: "I形のはりに作り替えた正方形棒",
  },
];

export const PLATES = {
  cg: { text: "どちらの穴から吊るしても、図心 G がピンの真下にくるまで板は回る。",
    facts: () => [['area', `${f(LP.A, 2)} m²`], ["<i>x̄</i>", `${f(LP.x, 3)} m`], ["<i>ȳ</i>", `${f(LP.y, 3)} m`]] },
  integrate: { text: "高さ y にある一本の細片 dA。底から頂点まで足し合わせると、平均の高さは h/3 になる。",
    facts: s => { const p = M.triAt(M.T(s, 'integrate')); return [["<i>y</i>", `${f(Math.min(p.y, M.TRI.h), 2)} m`], ["細片の幅", `${f(M.triWidth(Math.min(p.y, M.TRI.h)), 2)} m`], ["<i>ȳ</i>", `${f(M.TRI.y, 2)} m`]]; } },
  composite: { text: "ウェブとフランジに分けたT形。それぞれに自分の図心があり、全体では 80 mm の高さにある。",
    facts: () => [['web', `${WEB.A} mm²、高さ ${WEB.y} mm`], ['flange', `${FL.A} mm²、高さ ${FL.y} mm`], ["<i>ȳ</i>", `${TS.y} mm`]] },
  inertia: { text: "軸は動かない。板を回すと、面積が軸から遠ざかる。",
    facts: s => { const phi = M.plankAt(M.T(s, 'inertia')); return [['turned', `${f(phi * 180 / Math.PI, 0)}°`], ["<i>I</i>", `${e6(M.plankI(phi))} mm⁴`], ['flat', `${e6(PK.flat)} mm⁴`], ["縦置き", `${e6(PK.edge)} mm⁴`]]; } },
  parallel: { text: "各部分自身の図心軸と、T形の図心軸からの距離 d。",
    facts: () => [['web', `${e6(WEB.Ix, 3)} mm⁴`], ['flange', `${e6(FL.Ix, 3)} mm⁴`], ["<i>I</i>", `${e6(TS.I, 3)} mm⁴`]] },
  ibeam: { text: "同じ量の鋼で、フランジを軸から遠くに移した。",
    facts: s => { const m = M.morph(M.ibAt(M.T(s, 'ibeam'))); return [['area', `${IB.A} mm²`], ["<i>I</i>", `${e6(m.I)} mm⁴`], ["<i>k</i>", `${f(Math.sqrt(m.I / IB.A))} mm`]]; } },
};
