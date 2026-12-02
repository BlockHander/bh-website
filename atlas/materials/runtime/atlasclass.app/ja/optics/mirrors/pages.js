// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, UNIT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 1) => (x < -5e-4 ? '-' : '') + Math.abs(x).toFixed(n);
const g = x => +x.toFixed(2) + '';
const CV = M.CONCAVE, CX = M.CONVEX;
const si = (O, so) => M.imageAt(O.f, so);
const mid = (X, [x0, x1]) => X + (x0 + x1) / 2 * UNIT;
const cases = O => `<table class="data">
        <tr><th><i>s</i><sub>o</sub> (cm)</th><th><i>s</i><sub>i</sub> (cm)</th><th><i>M</i></th><th>像</th></tr>
        ${O.stops.map(so => `<tr><td>${g(so)}</td><td>${f(si(O, so), 2)}</td><td>${f(M.magOf(O.f, so), 2)}</td><td>${M.kindOf(O.f, so)}</td></tr>`).join('')}
      </table>`;
const worked = (O, so) => String.raw`\begin{aligned}\frac{1}{s_i} &= \frac{1}{f} - \frac{1}{s_o} = \frac{1}{${t(O.f, 0)}} - \frac{1}{${g(so)}} \\ s_i &= ${t(si(O, so), 2)}\ \text{cm} \\ M &= -\frac{s_i}{s_o} = ${t(M.magOf(O.f, so), 2)}\end{aligned}`;

export const PAGES = [
  {
    kicker: "第2章", title: "鏡と反射", sub: "平面鏡、球面鏡、コーナーミラー",
    body: `
      <p class="lede">鏡は、反射の法則 θ<sub>i</sub> = θ<sub>r</sub> に従って、各光線を送り返します。鏡を曲げると、物体の1点から出た光線を、再び1点に集めて像をつくることができます。</p>
      <p>図では、赤い矢印が凹面鏡の軸に沿って動きます。その先端から出た3本の光線が反射して、青い像の先端で交わります。物体が焦点を過ぎるにつれて、像は大きくなったり小さくなったり、正立になったり、鏡の後ろに移ったりします。</p>
      <p>この章は、平面鏡から始め、曲面鏡がどこで焦点を結び、その規則がどこで成り立たなくなるかを調べ、あらゆる場合に成り立つ鏡の式を導き、光を来た方向へそのまま送り返す鏡で終わります。</p>
    `,
    cam: { target: [mid(ST.concave, CV.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'cvImage', look: {}, scene: 'concave',
    fig: "凹面鏡は像をつくる",
  },
  {
    kicker: '2.1', title: "平面鏡", sub: "鏡に必要な高さ",
    body: `
      <p class="lede">物体の各点から出た光線は、平らな鏡で反射して広がります。逆にたどると、鏡の後ろの1点で交わります。その点は、物体が鏡の前にあるのと同じ距離だけ後ろにあります。これが<b>虚像</b>で、正立していて、大きさは同じです。</p>
      <div class="eq">${tex(String.raw`s_i = -s_o, \qquad M = 1`)}</div>
      <p>像は前後が反転していますが、左右は反転していません。鏡を指している手の像は、鏡から外へ向かって指します。鏡の中で文字が逆に読めるのはこのためです。</p>
      <p><b>全身を見るには、どれだけの高さの鏡が必要でしょうか。</b>図では、身長 ${M.PERSON.h} cm、目の高さ ${M.PERSON.eye} cm の人が、壁の鏡の前に立っています。頭のてっぺんからの光線は、2つの高さの中間の ${M.TOP_HIT} cm で反射して目に届きます。足からの光線は、床と目の中間の ${M.FOOT_HIT} cm で反射します。鏡に必要なのは、その間の帯だけです。</p>
      <div class="eq">${tex(String.raw`${M.TOP_HIT} - ${M.FOOT_HIT} = ${M.MIRROR_NEED}\ \text{cm} = \tfrac{1}{2}\,(${M.PERSON.h}\ \text{cm})`)}</div>
      <p>身長の半分で、距離には関係しません。人が ${M.PL.lo} cm から ${M.PL.hi} cm の距離まで歩いても、2つの反射点は動きません。</p>
      <p>θ<sub>i</sub> = θ<sub>r</sub> から、さらに2つのことがわかります。鏡を角度 φ だけ回すと、反射光線は 2φ だけ回ります。レーザースキャナーや昔の検流計は、これで小さな回転を拡大しています。また、角度 α をなす2枚の鏡は、360°/α − 1 が整数のとき、その数の像をつくります。90° では ${M.imagesOf(90)} 個、60° では ${M.imagesOf(60)} 個です。</p>
    `,
    cam: { target: [ST.plane, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'need', look: {}, scene: 'plane',
    fig: "身長の半分の鏡",
  },
  {
    kicker: '2.2', title: "球面鏡と近軸近似", sub: "平行光線がほぼ1点で交わるところ",
    body: `
      <p class="lede">半径 <i>R</i> の凹面の球面鏡は、その前方、距離 <i>R</i> のところに曲率中心 <i>C</i> があります。鏡へのすべての法線は <i>C</i> を通るので、反射の法則は鏡のどこでも使えます。</p>
      <p>軸に平行で高さ <i>h</i> の光線は、法線が軸と角度 θ をなす位置で鏡に当たり、sin θ = <i>h</i>/<i>R</i> です。法線の反対側へ θ で反射し、<i>C</i> から距離 <i>R</i>/(2 cos θ) のところで軸と交わるので、鏡から測ると次のようになります。</p>
      <div class="eq">${tex(String.raw`x = R - \frac{R}{2\cos\theta}`)}</div>
      <p>軸に近い光線(<b>近軸</b>光線)では、cos θ ≈ 1 となり、すべてが<b>焦点</b> <i>F</i> で交わります。</p>
      <div class="eq">${tex(String.raw`f = \frac{R}{2} = \frac{${M.R}\ \text{cm}}{2} = ${M.F}\ \text{cm}`)}</div>
      <p>軸から遠いと、<i>F</i> の手前で交わります。この ${M.R} cm の鏡で <i>h</i> = ${M.CA.ex} cm の光線は、${M.crossAt(M.CA.ex).toFixed(2)} cm で交わり、鏡に ${M.LSA(M.CA.ex).toFixed(2)} cm 近くなります。このぼけが<b>球面収差</b>です。交わる光線がつくる明るい包絡線は<b>カスティック</b>(火線)で、コーヒーカップの底にできる光の曲線がそれです。図では、開口が ${M.CA.lo} cm から ${M.CA.hi} cm まで広がり、縁の光線(赤)が <i>F</i> から離れていきます。</p>
      <p><b>放物面</b>の鏡は、高さ <i>h</i> での深さが <i>h</i>²/(4<i>f</i>) で、軸に平行なすべての光線を1点に送ります。軸の近くでは、放物線と半径 2<i>f</i> の球は一致するので、以下の近軸の規則は両方で成り立ちます。大きな望遠鏡の鏡は放物面(またはもっと複雑な形)で、車のヘッドライトは同じ形を逆向きに使い、電球を <i>F</i> に置きます。</p>
    `,
    cam: { target: [ST.caustic - 4.4, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'edge', look: {}, scene: 'caustic',
    fig: "球面収差",
  },
  {
    kicker: '2.3', title: "凹面鏡と鏡の式", sub: "あらゆる場合に成り立つ1つの式",
    body: `
      <p class="lede">物体の先端から出る3本の<b>主要な光線</b>が、像の位置を決めます。軸に平行な光線は <i>F</i> を通って反射します。<i>F</i> を通る光線は平行に反射します。頂点に向かう光線は、軸について対称に反射します。</p>
      <p>その図の相似な三角形から、近軸光線について、<b>鏡の式</b>と<b>倍率</b>が得られます。</p>
      <div class="eq">${tex(String.raw`\frac{1}{s_o} + \frac{1}{s_i} = \frac{1}{f} = \frac{2}{R}, \qquad M = \frac{h_i}{h_o} = -\frac{s_i}{s_o}`)}</div>
      <p>符号については、<i>s</i><sub>i</sub> > 0 は鏡の前にできる実像、<i>s</i><sub>i</sub> < 0 は鏡の後ろにできる虚像を表し、<i>M</i> < 0 は倒立を意味します。<i>f</i> = +${M.F} cm、物体が ${g(CV.ex)} cm のところにあるとき、次のようになります。</p>
      <div class="eq">${tex(worked(CV, CV.ex))}</div>
      ${cases(CV)}
      <p><i>C</i> より遠いと、像は実像で、倒立し、縮小されます。<i>C</i> では同じ大きさです。<i>C</i> と <i>F</i> の間では拡大されます。<i>F</i> では光線が平行に出て、像はできません。<i>F</i> の内側では、像は虚像で、正立し、拡大されます。この最後の場合が、ひげそりや化粧用の鏡です。</p>
    `,
    cam: { target: [mid(ST.concave, CV.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'cvRay1', look: {}, scene: 'concave',
    fig: "凹面鏡",
  },
  {
    kicker: '2.4', title: "凸面鏡", sub: "広い視野、小さな像",
    body: `
      <p class="lede"><b>凸</b>面鏡は物体の側にふくらんでいます。平行な光線は、その後ろの焦点から来たかのように反射するので、焦点距離は負になります。ここでは <i>f</i> = −<i>R</i>/2 = ${f(CX.f, 0)} cm です。</p>
      <p>同じ鏡の式が成り立ちます。物体が ${g(CX.ex)} cm 先にあるとき、次のようになります。</p>
      <div class="eq">${tex(worked(CX, CX.ex))}</div>
      ${cases(CX)}
      <p>実物体では 1/<i>s</i><sub>i</sub> = 1/<i>f</i> − 1/<i>s</i><sub>o</sub> は負になるので、凸面鏡はいつも、鏡と <i>F</i> の間に<b>虚像で、正立し、縮小された</b>像をつくります。そのかわり、広い視野が得られます。店の防犯ミラーや、車の助手席側のミラーがそうです。</p>
      <p>一般的な助手席側のミラーは <i>R</i> ≈ ${g(M.CAR.R / 100)} m なので、<i>f</i> = ${f(M.CAR_F / 100, 1)} m です。${g(M.CAR.so / 100)} m 後ろの車は <i>s</i><sub>i</sub> = ${f(M.CAR_SI / 100, 2)} m、<i>M</i> = ${M.CAR_M.toFixed(4)} のところに見え、像は車の大きさの 1/${(1 / M.CAR_M).toFixed(0)} で、平面鏡で見るより小さくなります。脳は大きさで距離を判断するので、車を実際より遠くにあると思います。そのため、ガラスには「鏡に映る物体は、見た目より近くにあります」という注意が刻まれています。</p>
    `,
    cam: { target: [mid(ST.convex, CX.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'cxImage', look: {}, scene: 'convex',
    fig: "凸面鏡",
  },
  {
    kicker: '2.5', title: "コーナーミラーと再帰反射体", sub: "光をそのまま送り返す",
    body: `
      <p class="lede">反射のたびに、光線の鏡の法線方向の成分が反転します。角度 α で交わる鏡で2回続けて反射すると、光線は、どの方向から来ても、一定の角度だけ向きを変えます。</p>
      <div class="eq">${tex(String.raw`\delta = 360^\circ - 2\alpha`)}</div>
      <p>図では、鏡の間の角度が ${M.CO.lo}° から ${M.CO.hi}° まで変わり、出ていく青い光線は、その2倍だけ振れます。α = 90° では偏角は ${M.deviationOf(90)}° です。光線が両方の鏡に当たりさえすれば、角度に関係なく、来た道とちょうど逆向きに出ていきます。</p>
      <p>直角に交わる3枚の鏡、<b>コーナーキューブ</b>は、同じことを3次元で行います。反射のたびに、方向の成分が1つずつ反転するので、(<i>x</i>, <i>y</i>, <i>z</i>) は (−<i>x</i>, −<i>y</i>, −<i>z</i>) になります。自転車の反射板や道路標識は、小さなコーナーキューブを並べたものを使っています。アポロ11号、14号、15号が月に残したコーナーキューブの列は、今も地球から撃たれたレーザーパルスを送り返しています。往復の時間を測ると、地球と月の距離をミリメートルの精度で測れ、月が1年に約 3.8 cm 遠ざかっていることもわかります。</p>
    `,
    cam: { target: [ST.corner + 2.2, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'cornerRay', look: {}, scene: 'corner',
    fig: "角度をなす2枚の鏡",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cm = x => `${f(x)} cm`, deg = x => `${x.toFixed(1)}°`;
const fx = (s, k, fn) => fn(M.T(s, k));
const imgFacts = (scene, O) => s => fx(s, scene, c => { const so = M.soOf(scene, c), i = si(O, so); return Number.isFinite(i) && Math.abs(i) < 1e4 ? [["<i>s</i><sub>o</sub>", cm(so)], ["<i>s</i><sub>i</sub>", cm(i)], ['M', M.magOf(O.f, so).toFixed(2)], ['image', M.kindOf(O.f, so)]] : [["<i>s</i><sub>o</sub>", cm(so)], ['image', M.kindOf(O.f, so)]]; });
function imagePlates(p, scene, O, optic, rays) {
  return {
    [`${p}Optic`]: { text: optic, facts: () => [['f', cm(O.f)], ['R', cm(M.R)]] },
    [`${p}Object`]: { text: `物体: 軸上にある高さ ${O.h} cm の赤い矢印。出入りして ${O.stops.map(g).join(', ')} cm で止まる。`, facts: s => fx(s, scene, c => [["<i>s</i><sub>o</sub>", cm(M.soOf(scene, c))], ["<i>h</i><sub>o</sub>", cm(O.h)]]) },
    [`${p}Image`]: { text: "矢印の先の像は、先から出た光線が交わる点（実像、実線）、または逆にたどったときに光線が出てくるように見える点（虚像、薄い色）にできます。", facts: imgFacts(scene, O) },
    [`${p}Ray1`]: { text: rays[0], facts: imgFacts(scene, O) },
    [`${p}Ray2`]: { text: rays[1], facts: imgFacts(scene, O) },
    [`${p}Ray3`]: { text: rays[2], facts: imgFacts(scene, O) },
  };
}
export const PLATES = {
  wall: { text: "鏡のかかった壁。2つの反射点の間の部分だけが鏡であればよい。", facts: () => [] },
  need: { text: `必要な鏡: ${M.FOOT_HIT} cm(目の高さの半分)から ${M.TOP_HIT} cm(目と頭のてっぺんの中間)まで。身長の半分で、どれだけ離れて立っても変わらない。`, facts: () => [["下の縁", `${M.FOOT_HIT} cm`], ["上の縁", `${M.TOP_HIT} cm`], ['length', `${M.MIRROR_NEED} cm`]] },
  person: { text: `身長 ${M.PERSON.h} cm、目の高さ ${M.PERSON.eye} cm の人が、鏡に近づいたり離れたりして歩く。`, facts: s => fx(s, 'plane', c => [['distance', cm(M.planeD(c))]]) },
  mirrorImage: { text: "像: 虚像で、正立し、大きさは同じで、人が鏡の前にいるのと同じ距離だけ鏡の後ろにある。", facts: s => fx(s, 'plane', c => [["<i>s</i><sub>i</sub>", cm(-M.planeD(c))], ['M', '1']]) },
  sightRays: { text: "目に届く、頭のてっぺんからの光線と足からの光線。それぞれ、目から像のその点への線が鏡を横切るところで反射する。", facts: () => [["頭の光線が反射する位置", `${M.TOP_HIT} cm`], ["足の光線が反射する位置", `${M.FOOT_HIT} cm`]] },
  sphere: { text: `半径 ${M.R} cm の凹面の球面鏡。法線はすべて曲率中心 C を通る。`, facts: () => [['R', cm(M.R)], ["f = R/2", cm(M.F)]] },
  focus: { text: "鏡と C の中間にある近軸の焦点 F と、C そのもの。軸に近い光線は F で軸と交わる。", facts: () => [['F', `鏡から ${M.F} cm`], ['C', `${M.R} cm`]] },
  parallel: { text: "軸に平行に、鏡の開口全体にわたるさまざまな高さで届く光線。それぞれ、自分の法線について θ_i = θ_r に従う。", facts: s => fx(s, 'caustic', c => [['half-opening', cm(M.capOf(c))]]) },
  edge: { text: "縁の光線。軸から最も遠い。F の手前で軸と交わる: 球面収差。", facts: s => fx(s, 'caustic', c => { const h = M.capOf(c); return [['height', cm(h)], ["交わる位置", `${M.crossAt(h).toFixed(2)} cm`], ["F の手前", `${M.LSA(h).toFixed(2)} cm`]]; }) },
  ...imagePlates('cv', 'concave', CV, `半径 ${M.R} cm の凹面鏡。軸に平行な近軸光線は、前方 ${M.F} cm の F を通って反射する。`,
    ["光軸に平行に届き、F を通って反射します（物体が F の内側にあるときは、奥の1点から出たかのように遠ざかります）。", "F を通り（物体が F の内側にあるときは、F の方向から来て）、光軸に平行に反射します。", "頂点に当たる。そこでは法線が軸なので、反対側へ同じ角度で反射する。"]),
  ...imagePlates('cx', 'convex', CX, `半径 ${M.R} cm の凸面鏡。焦点は奥 ${M.F} cm にあり、f = ${f(CX.f, 0)} cm です。`,
    ["光軸に平行に届き、鏡の奥の F から来たかのように反射します。", "鏡の奥の F に向かって進み、光軸に平行に反射します。", "頂点に当たり、光軸の反対側へ同じ角度で反射します。"]),
  mirrorA: { text: "盤の下側に沿った鏡 A。光線が最初に当たる。", facts: () => [] },
  mirrorB: { text: "頂点で A にちょうつがいでつながれた鏡 B。2枚の間の角度が前後に変わる。", facts: s => fx(s, 'corner', c => [['α', deg(M.cornerAngle(c))]]) },
  cornerRay: { text: "光線: 入射(赤)、A で反射、B で反射、出射(青)。2回の反射で、最初の向きに関係なく 360° − 2α だけ向きが変わる。", facts: s => fx(s, 'corner', c => { const a = M.cornerAngle(c); return [['α', deg(a)], ['reflections', `${M.cornerPath(a).hits}`], ["回転した角度", deg(M.turned(a))]]; }) },
  cornerAngle: { text: "鏡の間の角度 α。90° では光線はまっすぐ戻る。", facts: s => fx(s, 'corner', c => [['α', deg(M.cornerAngle(c))], ["360° − 2α", deg(M.deviationOf(M.cornerAngle(c)))]]) },
};
