// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, UNIT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 1) => (x < -5e-4 ? '-' : '') + Math.abs(x).toFixed(n);
const g = x => +x.toFixed(2) + '';
const CL = M.CONV, DL = M.DIV, S = M.SURF, P = M.PAIR, PX = M.PAIR_EX;
const si = (O, so) => M.imageAt(O.f, so);
const mid = (X, [x0, x1]) => X + (x0 + x1) / 2 * UNIT;
const cases = O => `<table class="data">
        <tr><th><i>s</i><sub>o</sub> (cm)</th><th><i>s</i><sub>i</sub> (cm)</th><th><i>M</i></th><th>像</th></tr>
        ${O.stops.map(so => `<tr><td>${g(so)}</td><td>${f(si(O, so), 2)}</td><td>${f(M.magOf(O.f, so), 2)}</td><td>${M.kindOf(O.f, so)}</td></tr>`).join('')}
      </table>`;
const worked = (O, so) => String.raw`\begin{aligned}\frac{1}{s_i} &= \frac{1}{f} - \frac{1}{s_o} = \frac{1}{${t(O.f, 0)}} - \frac{1}{${g(so)}} \\ s_i &= ${t(si(O, so), 2)}\ \text{cm} \\ M &= -\frac{s_i}{s_o} = ${t(M.magOf(O.f, so), 2)}\end{aligned}`;

export const PAGES = [
  {
    kicker: "第3章", title: "屈折とレンズ", sub: "曲面、薄いレンズ、レンズの組み合わせ",
    body: `
      <p class="lede">レンズは、ガラスの2つの曲面です。それぞれの面がスネルの法則で光を曲げ、物体の1点から出たすべての光線が像の1点に向かって曲がるように、曲率が選ばれています。</p>
      <p>図では、赤い矢印が凸レンズの軸に沿って動きます。その先端から出る3本の光線がレンズを通り、青い像で交わります。矢印が焦点の外側にあるあいだは実像で倒立し、内側に入ると虚像で正立します。</p>
      <p>この章では、1つの曲面からレンズを組み立て、その形から焦点距離を求め(レンズメーカーの式)、凸レンズと凹レンズの薄いレンズの式を使いこなし、続いて2枚のレンズを組み合わせます。これはあらゆる光学機器の出発点です。</p>
    `,
    cam: { target: [mid(ST.conv, CL.x), 0, 0], az: 4, el: 7, dist: 56 }, lit: 'clImage', look: {}, scene: 'conv',
    fig: "レンズが像をつくる",
  },
  {
    kicker: '3.1', title: "曲面での屈折", sub: "1つの面だけでもう像ができる",
    body: `
      <p class="lede">空気中の1点からの光が、ガラス棒の丸い端に当たります。各光線は、曲率中心の方を向く法線に対してそれぞれの角度で面に当たり、スネルの法則で曲がります。軸の近くでは、すべての光線がガラスの中の1点に向かって曲がります。</p>
      <p>近軸光線では sin θ ≈ θ となり、屈折率 <i>n</i><sub>1</sub> と <i>n</i><sub>2</sub> の間にある1つの球面について、幾何学から1つの式が得られます。</p>
      <div class="eq">${tex(String.raw`\frac{n_1}{s_o} + \frac{n_2}{s_i} = \frac{n_2 - n_1}{R}`)}</div>
      <p>ここでは曲率中心が面の後ろのガラス内にあるので、<i>R</i> は正です。<i>R</i> = +${S.R} cm、<i>n</i><sub>2</sub> = ${S.n2.toFixed(2)}、光源が ${S.ex} cm 先にあるとき、次のようになります。</p>
      <div class="eq">${tex(String.raw`\frac{${S.n2.toFixed(2)}}{s_i} = \frac{${(S.n2 - S.n1).toFixed(2)}}{${S.R}} - \frac{${S.n1.toFixed(2)}}{${S.ex}} \quad\Rightarrow\quad s_i = ${M.SURF_EX.toFixed(0)}\ \text{cm}`)}</div>
      <p>非常に遠くからの光(<i>s</i><sub>o</sub> → ∞)は、内側の <i>n</i><sub>2</sub><i>R</i>/(<i>n</i><sub>2</sub> − <i>n</i><sub>1</sub>) = ${M.SURF_F2.toFixed(0)} cm のところに焦点を結びます。目の角膜はこのようにはたらきます。目の焦点合わせの大部分は、この1つの曲面が担っています。</p>
      <p>平らな面は <i>R</i> → ∞ の場合で、<i>s</i><sub>i</sub> = −(<i>n</i><sub>2</sub>/<i>n</i><sub>1</sub>)<i>s</i><sub>o</sub> となります。これが<b>見かけの深さ</b>です。水の中を見下ろすと、深さ ${M.FISH.depth} cm の魚は、わずか ${M.FISH_SEEN.toFixed(0)} cm の深さに見えます(${M.FISH.depth} × ${M.N_AIR.toFixed(2)}/${M.N_WATER})。プールが実際より浅く見えるのはこのためです。</p>
    `,
    cam: { target: [ST.surface + 1.3, 0, 0], az: 0, el: 6, dist: 44 }, lit: 'surfRays', look: {}, scene: 'surface',
    fig: "ガラスの曲面",
  },
  {
    kicker: '3.2', title: "レンズメーカーの式", sub: "形から求める焦点距離",
    body: `
      <p class="lede">薄いレンズは、近くに並んだ2つの面です。1つ目の面がガラスの中に像をつくり、その像が2つ目の面の物体になります。厚さを無視して、1つの面の式を2回使うと、<b>レンズメーカーの式</b>が得られます。</p>
      <div class="eq">${tex(String.raw`\frac{1}{f} = (n - 1)\left(\frac{1}{R_1} - \frac{1}{R_2}\right)`)}</div>
      <p>各 <i>R</i> は、その曲率中心がレンズの向こう側(光が出ていく側)にあるとき正です。対称な両凸レンズでは <i>R</i><sub>1</sub> = +<i>R</i>、<i>R</i><sub>2</sub> = −<i>R</i> です。<i>n</i> = ${M.LM.n.toFixed(2)}、<i>R</i> = ${M.LM.ex} cm のとき、次のようになります。</p>
      <div class="eq">${tex(String.raw`\frac{1}{f} = ${(M.LM.n - 1).toFixed(2)}\left(\frac{1}{${M.LM.ex}} + \frac{1}{${M.LM.ex}}\right) \quad\Rightarrow\quad f = ${M.LM_EX.toFixed(0)}\ \text{cm}`)}</div>
      <p>片側を平らにすると(<i>R</i><sub>2</sub> → ∞)、<i>f</i> は倍の ${M.PCX.toFixed(0)} cm になります。図では、<i>R</i> が ${M.LM.hi} cm から ${M.LM.lo} cm まで下がって戻ります。レンズの曲がり方が急なほど、焦点は近くなります。</p>
      <p>係数 <i>n</i> − 1 は、実際には <i>n</i><sub>lens</sub>/<i>n</i><sub>around</sub> − 1 です。同じレンズを水中に入れると、この係数は ${(M.LM.n - 1).toFixed(2)} から ${(M.LM.n / M.N_WATER - 1).toFixed(3)} に下がり、焦点距離は ${M.LM_WATER.toFixed(0)} cm に伸びます。目は、空気から組織への屈折率の差をたよりにしているので、ゴーグルなしで水中を見るとぼやけて見えるのはこのためです。</p>
      <p>光学技師は、焦点距離のかわりに<b>屈折力</b>を使います。<i>f</i> をメートルで表したとき、<i>P</i> = 1/<i>f</i> をジオプター(D)で表します。${M.LM_EX.toFixed(0)} cm のレンズは +${M.power(M.LM_EX).toFixed(0)} D です。</p>
    `,
    cam: { target: [ST.lensmaker + 3, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'lmFocus', look: {}, scene: 'lensmaker',
    fig: "曲率から求めるレンズの焦点距離",
  },
  {
    kicker: '3.3', title: "凸レンズ", sub: "薄いレンズの式",
    body: `
      <p class="lede">薄いレンズは鏡と同じ式に従いますが、実像のときは像が反対側にできます。</p>
      <div class="eq">${tex(String.raw`\frac{1}{s_o} + \frac{1}{s_i} = \frac{1}{f}, \qquad M = -\frac{s_i}{s_o}`)}</div>
      <p>3本の主要な光線が像の位置を決めます。軸に平行に入り、遠い側の焦点を通って出る光線。近い側の焦点を通って入り、平行に出る光線。中心を通ってまっすぐ進む光線(そこでは2つの面が平行で、レンズは薄い)です。<i>f</i> = +${CL.f} cm、物体が ${g(CL.ex)} cm 先にあるとき、次のようになります。</p>
      <div class="eq">${tex(worked(CL, CL.ex))}</div>
      ${cases(CL)}
      <p>2<i>f</i> の外側では、カメラや目のように、実像で、倒立し、縮小されます。<i>f</i> と 2<i>f</i> の間では、プロジェクターのように、実像で、倒立し、拡大されます。<i>f</i> の内側では、拡大鏡のように、虚像で、正立し、拡大されます。</p>
    `,
    cam: { target: [mid(ST.conv, CL.x), 0, 0], az: 4, el: 7, dist: 56 }, lit: 'clRay1', look: {}, scene: 'conv',
    fig: "凸レンズ",
  },
  {
    kicker: '3.4', title: "凹レンズ", sub: "中央が薄く、常に虚像",
    body: `
      <p class="lede"><b>凹</b>レンズは中央が薄くなっています。レンズメーカーの式から、焦点距離は負になります。平行な光線は、近い側の焦点から出たかのように広がります。ここでは <i>f</i> = ${f(DL.f, 0)} cm です。</p>
      <p>主要な光線は次のとおりです。平行に入り、近い側の <i>F</i> から出たかのように出ていく光線。遠い側の <i>F</i> に向かって入り、平行に出る光線。中心を通ってまっすぐ進む光線。出ていった光線は交わりませんが、逆にたどる(破線)と、物体と同じ側で交わります。物体が ${g(DL.ex)} cm 先にあるとき、次のようになります。</p>
      <div class="eq">${tex(worked(DL, DL.ex))}</div>
      ${cases(DL)}
      <p>実物体であれば、像は常に<b>虚像で、正立し、縮小されて</b>、レンズと <i>F</i> の間にできます。近視用の眼鏡は凹レンズです。このレンズは ${f(M.power(DL.f), 0)} D です(第4章)。</p>
    `,
    cam: { target: [mid(ST.div, DL.x), 0, 0], az: 4, el: 7, dist: 54 }, lit: 'dlImage', look: {}, scene: 'div',
    fig: "凹レンズ",
  },
  {
    kicker: '3.5', title: "2枚のレンズの系", sub: "1枚目の像が、次のレンズの物体になる",
    body: `
      <p class="lede">2枚のレンズでは、1枚目の像を求め、それを2枚目の物体として扱います。倍率は掛け合わされます。</p>
      <p>図では、レンズ1(<i>f</i><sub>1</sub> = +${P.f1} cm)の前 ${P.so1} cm に物体があるので、その像は ${f(PX.si1, 0)} cm のところにでき、倒立し、<i>M</i><sub>1</sub> = ${f(PX.m1, 0)} です。レンズ2(<i>f</i><sub>2</sub> = +${P.f2} cm)はレンズ1の ${P.ex} cm 後ろにあるので、その像はレンズ2の ${f(PX.so2, 0)} cm 前にあります。</p>
      <div class="eq">${tex(String.raw`\frac{1}{s_{i2}} = \frac{1}{${P.f2}} - \frac{1}{${f(PX.so2, 0)}} \;\Rightarrow\; s_{i2} = ${f(PX.si2, 0)}\ \text{cm}, \qquad M = M_1 M_2 = (${t(PX.m1, 0)})(${t(PX.m2, 0)}) = ${t(PX.m, 0)}`)}</div>
      <p>最終像は実像で、正立し、物体の2倍の高さで、レンズ1から ${f(PX.x2, 0)} cm のところにできます。レンズ2が ${P.lo} cm と ${P.hi} cm の間を動くと、最初の像はそのままで、最終像は動いて大きさが変わります。</p>
      <p>接した薄いレンズは、屈折力が単純に足されて <i>P</i> = <i>P</i><sub>1</sub> + <i>P</i><sub>2</sub> となります。+${M.power(M.TOUCH.f1).toFixed(0)} D のレンズと ${f(M.power(M.TOUCH.f2), 0)} D のレンズを合わせると、+${M.power(M.TOUCH_F).toFixed(0)} D の1枚のレンズとしてはたらき、<i>f</i> = ${M.TOUCH_F.toFixed(1)} cm です。間隔 <i>d</i> だけ離すと、この組の焦点距離は次のようになります。</p>
      <div class="eq">${tex(String.raw`\frac{1}{f} = \frac{1}{f_1} + \frac{1}{f_2} - \frac{d}{f_1 f_2}`)}</div>
    `,
    cam: { target: [ST.pair + 5, 0, 0], az: 0, el: 6, dist: 50 }, lit: 'image2', look: {}, scene: 'pair',
    fig: "並んだ2枚のレンズ",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cm = x => `${f(x)} cm`;
const fx = (s, k, fn) => fn(M.T(s, k));
const imgFacts = (scene, O) => s => fx(s, scene, c => { const so = M.soOf(scene, c), i = si(O, so); return Number.isFinite(i) && Math.abs(i) < 1e4 ? [["<i>s</i><sub>o</sub>", cm(so)], ["<i>s</i><sub>i</sub>", cm(i)], ['M', M.magOf(O.f, so).toFixed(2)], ['image', M.kindOf(O.f, so)]] : [["<i>s</i><sub>o</sub>", cm(so)], ['image', M.kindOf(O.f, so)]]; });
function imagePlates(p, scene, O, optic, rays) {
  return {
    [`${p}Optic`]: { text: optic, facts: () => [['f', cm(O.f)], ['P', `${f(M.power(O.f), 0)} D`]] },
    [`${p}Object`]: { text: `物体: 軸上にある高さ ${O.h} cm の赤い矢印。出入りして ${O.stops.map(g).join(', ')} cm で止まる。`, facts: s => fx(s, scene, c => [["<i>s</i><sub>o</sub>", cm(M.soOf(scene, c))], ["<i>h</i><sub>o</sub>", cm(O.h)]]) },
    [`${p}Image`]: { text: "矢印の先の像は、先から出た光線が交わる点（実像、実線）、または逆にたどったときに光線が出てくるように見える点（虚像、薄い色）にできます。", facts: imgFacts(scene, O) },
    [`${p}Ray1`]: { text: rays[0], facts: imgFacts(scene, O) },
    [`${p}Ray2`]: { text: rays[1], facts: imgFacts(scene, O) },
    [`${p}Ray3`]: { text: rays[2], facts: imgFacts(scene, O) },
  };
}
export const PLATES = {
  rod: { text: `屈折率 ${S.n2.toFixed(2)} のガラス棒。丸い端の半径は ${S.R} cm で、その中心はガラスの中にある。`, facts: () => [['n₂', S.n2.toFixed(2)], ['R', cm(S.R)], ['F′', cm(M.SURF_F2)]] },
  surfObject: { text: "軸上の空気中の点光源。光線はガラスに向かって広がる。", facts: s => fx(s, 'surface', c => [["<i>s</i><sub>o</sub>", cm(M.surfSo(c))]]) },
  surfImage: { text: "像: 屈折した光線がガラスの中で交わる点。", facts: s => fx(s, 'surface', c => [["<i>s</i><sub>i</sub>", cm(M.surfImage(M.surfSo(c)))]]) },
  surfRays: { text: "光源からの光線。それぞれが、曲率中心を向く自分の法線でスネルの法則に従って曲がる。軸の近くでは、すべて像の位置で交わる。", facts: s => fx(s, 'surface', c => { const so = M.surfSo(c); return [["<i>s</i><sub>o</sub>", cm(so)], ["<i>s</i><sub>i</sub>", cm(M.surfImage(so))]]; }) },
  lmLens: { text: `屈折率 ${M.LM.n.toFixed(2)} の対称な両凸レンズ。R が小さくなるほど、面は急にカーブし、レンズは厚くなる。`, facts: s => fx(s, 'lensmaker', c => [["R₁ = −R₂", cm(M.lmR(c))]]) },
  lmFocus: { text: "焦点: 軸に平行な光線が、レンズを過ぎたあとで交わる点。", facts: s => fx(s, 'lensmaker', c => { const R = M.lmR(c), fl = M.lensmaker(M.LM.n, R, -R); return [['f', cm(fl)], ['P', `${M.power(fl).toFixed(1)} D`]]; }) },
  lmRays: { text: "軸に平行な光線。それぞれレンズで焦点に向かって曲がる。", facts: s => fx(s, 'lensmaker', c => { const R = M.lmR(c); return [['f', cm(M.lensmaker(M.LM.n, R, -R))]]; }) },
  ...imagePlates('cl', 'conv', CL, `薄い凸レンズ、f = +${g(CL.f)} cm：焦点は両側の ${g(CL.f)} cm のところにあります。`,
    ["軸に平行に届き、遠い側の焦点を通って出る(物体が F の内側にあるときは、近い側の焦点から出たかのように出る)。", "手前の焦点を通り（またはその方向から来て）、光軸に平行に出ていきます。", "レンズの中心を通る。そこでは2つの面が平行なので、まっすぐ進む。"]),
  ...imagePlates('dl', 'div', DL, `薄い凹レンズ、f = ${f(DL.f, 0)} cm。`,
    ["光軸に平行に届き、手前の焦点から来たかのように出ていきます。", "奥の焦点に向かって進み、光軸に平行に出ていきます。", "レンズの中心を通り、まっすぐ進む。"]),
  lens1: { text: `レンズ1、凸、f₁ = +${P.f1} cm。`, facts: () => [['f₁', cm(P.f1)], ["<i>s</i><sub>o1</sub>", cm(P.so1)], ["<i>s</i><sub>i1</sub>", cm(PX.si1)]] },
  lens2: { text: `レンズ2、凸、f₂ = +${P.f2} cm。レンズ1から ${P.lo} cm と ${P.hi} cm の間を動く。`, facts: s => fx(s, 'pair', c => { const d = M.pairD(c), r = M.pairImage(d); return [['d', cm(d)], ["<i>s</i><sub>o2</sub>", cm(r.so2)], ["<i>s</i><sub>i2</sub>", cm(r.si2)]]; }) },
  pairObject: { text: `物体。高さ ${P.h} cm で、レンズ1の前 ${P.so1} cm にある。`, facts: () => [['h', cm(P.h)]] },
  image1: { text: "レンズ1がつくる像: 実像で、倒立し、同じ大きさ。レンズ2はこれを物体として扱う。", facts: () => [['at', cm(PX.si1)], ['M₁', f(PX.m1, 2)]] },
  image2: { text: "レンズ2が最初の像からつくる最終像。2回倒立するので、正立している。", facts: s => fx(s, 'pair', c => { const r = M.pairImage(M.pairD(c)); return [["レンズ1から", cm(r.x2)], ['M', f(r.m, 2)]]; }) },
  pairRays: { text: "物体の先端から出る3本の光線を、両方のレンズを通してたどる。最初の像で交わり、さらに最終像でもう一度交わる。", facts: () => [] },
};
