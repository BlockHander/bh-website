// Chapter 7 of Statics, page by page: dry friction (the Coulomb model and the angle of friction, slipping or tipping,
// a ladder, wedges, and a rope wrapped round a post). Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const TI = M.TILT, TP = M.TIP, LA = M.LAD, WE = M.WED, BE = M.BELT;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -8, el: o.el ?? 8, dist: o.dist ?? 14 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const at75 = M.ladderNeeds(75);

export const PAGES = [
  {
    kicker: "第7章", title: "摩擦力", sub: "必要なだけしか押し返さない力",
    body: `
      <p class="lede">板の上に物体を置き、板を傾けます。しばらくは何も起こりません。面が斜面に沿って、物体を支えるのにちょうど足りるだけ押し返すからです。そして、ある瞬間に一気にすべり出します。</p>
      <p>これが<b>乾燥摩擦</b>です。物体が止まっているあいだ、摩擦力 <i>F</i> はつり合いに必要な大きさになり、その上限は垂直抗力 <i>N</i> で決まります。</p>
      <div class="eq">${tex(String.raw`F \le \mu_s N \quad\text{(holding)}, \qquad F = \mu_k N \quad\text{(sliding)}`)}</div>
      <p><i>μ</i><sub>s</sub> は<b>静止摩擦係数</b>です。すでにすべっている面の <i>μ</i><sub>k</sub>(動摩擦係数)は、ふつう四分の一ほど小さくなります。どちらも、接している面積の大きさにはよりません。木と木では、およそ0.3から0.7です。</p>
      <p>斜面では <i>F</i> = <i>W</i> sin <i>θ</i>、<i>N</i> = <i>W</i> cos <i>θ</i> です。<i>F</i> = <i>μ</i><sub>s</sub><i>N</i> になるとすべり出します。このときの角が<b>静止摩擦角</b>です。</p>
      <div class="eq">${tex(String.raw`\tan\phi_s = \mu_s`)}</div>
      <p>この ${TI.m} kg の物体(<i>W</i> = ${f(TI.W)} N)は <i>μ</i><sub>s</sub> = ${TI.mus} なので、重さによらず ${f(TI.phi, 1)}° ですべり出します。そのとき <i>N</i> = ${f(TI.W * Math.cos(M.rad(TI.phi)))} N、<i>F</i> = ${f(TI.W * Math.sin(M.rad(TI.phi)))} N で、ちょうど限界です。</p>`,
    cam: cam('tilt', 1.5, { dist: 13.5 }), lit: 'tilt', scene: 'tilt', look: {},
    fig: "摩擦角まで傾く斜面上の物体",
  },
  {
    kicker: '7.1', title: "すべるか、転倒するか", sub: "つり合いを失う二つの道",
    body: `
      <p class="lede">箱を横から押すと、二通りの壊れ方があります。<b>すべる</b>か、前の角を軸に<b>転倒する</b>かです。それぞれの押す力を求めると、小さいほうが先に起こります。</p>
      <p>この箱は重さ ${TP.W} N、幅 ${TP.b} m で、側面の ${TP.h} m の高さを押します。<i>μ</i><sub>s</sub> = ${TP.mus} です。</p>
      <p><b>すべり:</b><i>N</i> = <i>W</i> で、摩擦が限界に達するのは次のときです。</p>
      <div class="eq">${tex(String.raw`P = \mu_s W = 0.4(500) = 200\ \text{N}`)}</div>
      <p><b>転倒:</b>転倒する直前には、床は前の角でしか接しないので、<i>N</i> と <i>F</i> はそこに作用します。その角のまわりのモーメントは次のとおりです。</p>
      <div class="eq">${tex(String.raw`P(0.8) = 500(0.5) \;\Rightarrow\; P = 312.5\ \text{N}`)}</div>
      <p>200 N のほうが先なので、箱はすべります。<i>N</i> に注目しましょう。押す力が増すと、その作用線は前へ <i>x</i> = <i>Ph</i>/<i>W</i> だけ移り、200 N では ${f(TP.Pslip * TP.h / TP.W, 2)} m に達します。それでも半幅の 0.5 m の内側です。</p>
      <p>${TP.hEq} m より高い位置を押すと、転倒させる力が 200 N を下回り、先に転倒します。背の高い箱を低い位置で押すのはそのためです。</p>`,
    cam: cam('tip', 1.1, { dist: 13 }), lit: 'tip', scene: 'tip', look: {},
    fig: "横から押される箱",
  },
  {
    kicker: '7.2', title: "立てかけたはしご", sub: "どこまで寝かせるとすべるか",
    body: `
      <p class="lede">長さ ${LA.L} m、重さ ${LA.W} N のはしごが、なめらかな壁に立てかけられています。壁はまっすぐ外向きにしか押せないので、足もとが外へすべらないようにしているのは床の摩擦だけです。</p>
      <p>式は三つ、未知数も三つです。足もとの <i>N</i><sub>A</sub> と <i>F</i><sub>A</sub>、壁での <i>N</i><sub>B</sub> です。</p>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ N_A = 150\ \text{N}, \qquad \Sigma M_A = 0:\ N_B\,L\sin\theta = W\,\tfrac{L}{2}\cos\theta`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_x = 0:\ F_A = N_B = \frac{W}{2\tan\theta}`)}</div>
      <p>75° では、足もとに必要なのは、床が出せる ${f(at75.Fmax, 0)} N のうち ${f(at75.F)} N だけです(<i>μ</i> = ${LA.mu})。もっと寝かせると必要な力は大きくなります。次のときに限界に等しくなります。</p>
      <div class="eq">${tex(String.raw`\tan\theta = \frac{1}{2\mu} \;\Rightarrow\; \theta_\text{min} = 59.0^\circ`)}</div>
      <p>長さと重さは打ち消し合い、角を決めるのは <i>μ</i> だけです。実際のはしごは 75°(高さと底の比が4対1)の近くに立てかけるので、限界からは十分に離れています。</p>`,
    cam: cam('ladder', 2.2, { dist: 20 }), lit: 'ladder', scene: 'ladder', look: {},
    fig: "すべり出すまで寝かせていくはしご",
  },
  {
    kicker: '7.3', title: "くさび", sub: "小さな力で大きく持ち上げる",
    body: `
      <p class="lede"><b>くさび</b>は、横向きの押す力を大きな持ち上げる力に変えます。ここでは、なめらかな鉛直のガイドに入った ${WE.W} kN の物体の下に、${WE.a}° のくさびを打ち込みます。くさびの両面で <i>μ</i><sub>s</sub> = ${WE.mu} です。</p>
      <p>物体とくさびを別々に描きます。各面の摩擦は、これから起こるすべりに逆らう向きに働きます。まず物体だけを考えて、鉛直方向では次のようになります。</p>
      <div class="eq">${tex(String.raw`N_2\cos 10^\circ - 0.25\,N_2\sin 10^\circ = 8 \;\Rightarrow\; N_2 = 8.50\ \text{kN}`)}</div>
      <p>くさびの鉛直方向からは、床の垂直抗力 <i>N</i><sub>3</sub> = ${f(WE.N3, 0)} kN が求まります。水平方向からは、くさびが受ける押す力が求まります。</p>
      <div class="eq">${tex(String.raw`P = N_2(\sin 10^\circ + 0.25\cos 10^\circ) + 0.25\,N_3 = 5.57\ \text{kN}`)}</div>
      <p>面がなめらかなら ${f(WE.P0, 2)} kN で足ります。摩擦のせいで、労力のほとんどが消費されるのです。でも、その分を取り返してくれます。押す力をなくしても、くさびはその場にとどまります。引き抜くには ${f(-WE.Pout, 2)} kN の引く力が要ります。くさびは<b>自己ロック</b>します。ドアストッパーが働くのはこのためです。</p>`,
    cam: cam('wedge', 1.5, { dist: 15 }), lit: 'wedge', scene: 'wedge', look: {},
    fig: "ガイド内の物体の下に打ち込まれるくさび",
  },
  {
    kicker: '7.4', title: "ベルト摩擦", sub: "巻くたびに握る力が増える",
    body: `
      <p class="lede">ロープを柱に巻いて引きます。巻きつけた部分では、あらゆる点で摩擦がわずかずつ支えるので、張力は場所によって変わります。そのわずかな分を足し合わせると、次のようになります。</p>
      <div class="eq">${tex(String.raw`T_2 = T_1\,e^{\mu\beta}`)}</div>
      <p><i>T</i><sub>2</sub> は大きいほうの張力で、ロープがすべろうとする側のものです。<i>β</i> は巻きつけ角で、<b>ラジアン</b>で表します。柱の半径は式に現れません。</p>
      ${tbl(['wrap', "<i>β</i>", "支える力 <i>T</i><sub>1</sub>"], [["半周", 'π', `${f(M.holdOf(Math.PI))} N`], ["一回転", '2π', `${f(M.BELT_1)} N`], ["一周半", '3π', `${f(M.BELT_15)} N`]])}
      <p>荷重が ${BE.T2} N で <i>μ</i> = ${BE.mu} のとき、半周巻くごとに支える力は <i>e</i><sup>0.3π</sup> = ${f(Math.exp(BE.mu * Math.PI), 2)} で割られます。数周巻けば、人の手で船を支えられます。船乗りのクリートや、岸壁のボラードが働くしくみです。ベルトが滑車をすべらずに駆動できる限界も、同じ法則で決まります。</p>`,
    cam: cam('belt', 1.8, { dist: 11 }), lit: 'belt', scene: 'belt', look: {},
    fig: "柱に巻きつけたロープ",
  },
];

export const PLATES = {
  tilt: { text: "摩擦力(赤)は傾きとともに大きくなり、摩擦角で限界 μsN に達する。",
    facts: s => { const p = M.tiltAt(M.T(s, 'tilt')); return [["<i>θ</i>", `${f(p.th)}°`], ["必要な <i>F</i>", `${f(p.F)} N`], ["<i>μ</i><sub>s</sub><i>N</i>", `${f(p.Fmax)} N`], ["すべり出す角", `${f(TI.phi)}°`]]; } },
  tip: { text: "押す力が増すと、垂直抗力は前の角のほうへ移る。先に摩擦が限界に達する。",
    facts: s => { const p = M.tipAt(M.T(s, 'tip')); return [["<i>P</i>", `${f(p.P)} N`], ["<i>x</i>", `${f(p.x, 2)} m`], ["すべり出す角", `${f(TP.Pslip, 0)} N`], ["転倒角", `${f(TP.Ptip)} N`]]; } },
  ladder: { text: "足もとに必要な摩擦力(赤)と限界 μN(印)。両者は 59° で一致する。",
    facts: s => { const th = M.ladderAt(M.T(s, 'ladder')), r = M.ladderNeeds(th); return [["<i>θ</i>", `${f(th)}°`], ["必要な <i>F</i><sub>A</sub>", `${f(r.F)} N`], ["<i>μN</i><sub>A</sub>", `${f(r.Fmax, 0)} N`], ["<i>θ</i><sub>min</sub>", `${f(LA.thMin)}°`]]; } },
  wedge: { text: "物体とくさび。すべりが起こる三つの面すべてで、摩擦が運動に逆らう。",
    facts: () => [["<i>N</i><sub>2</sub>", `${f(WE.N2, 2)} kN`], ["<i>P</i>", `${f(WE.P, 2)} kN`], ['smooth', `${f(WE.P0, 2)} kN`], ["引き抜くには", `${f(-WE.Pout, 2)} kN`]] },
  belt: { text: "ロープ、柱、荷重。巻きつけ角が一ラジアン増えるごとに、支える力は e^(−0.3) 倍になる。",
    facts: s => { const b = M.beltAt(M.T(s, 'belt')); return [["<i>β</i>", `${f(b / Math.PI, 2)}π`], ["<i>T</i><sub>2</sub>", `${BE.T2} N`], ["<i>T</i><sub>1</sub>", `${f(M.holdOf(b))} N`]]; } },
};
