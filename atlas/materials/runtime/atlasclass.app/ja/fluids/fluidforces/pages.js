// Chapter 3, page by page: the forces still water puts on walls, gates and floating things, and water that moves
// as a solid. Text on the left page; on the right, the camera, the one lit thing and the readout. Numbers from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';
import { rows, f, big } from '../charts.js';

const cam = (k, dist, { dx = 0, dy = 0, az = -12, el = 10 } = {}) => ({ target: [SPOT[k] + dx, dy, 0], az, el, dist: dist * 5 });
const kN = (F, n = 1) => `${f(F / 1000, n)} kN`;
const ph = (k, s) => M.phase(k, s);
const Q = M.GATE, R = M.ARC.R;

export const PAGES = [
  {
    kicker: "第3章", title: "面にはたらく力と浮力 ", sub: "圧力を足し合わせる ",
    body: `
      <p class="lede">第2章では、静止した水の各点での圧力を求めました。ダム、水門、船体を設計する技術者が必要とするのは合計、つまり1つの力の大きさと作用点です。</p>
      <p>幅 ${M.WALL.b} m の鉛直な壁が水深 ${M.WALL.H} m の水をせき止めているとき、圧力は水面での0から底での γ<i>H</i> = ${f(M.GAMMA * M.WALL.H / 1000, 1)} kPa まで増えます。矢印で描くと三角形になり、これが<b>圧力プリズム</b>です。その体積が力で、力は図心を通ってはたらきます。</p>
      <div class="eq">${tex(String.raw`F_R = \tfrac12(\gamma H)(H)(b) = ${f(M.wallF() / 1000, 1)}\ \text{kN}`)}</div>
      <p>三角形の図心は、広い側の端から3分の1の高さにあるので、<i>F<sub>R</sub></i> は底から ${f(M.WALL.H / 3, 0)} m 上、水面から ${f(M.wallYR(M.WALL.H), 0)} m 下にはたらきます。力は水深の<i>2乗</i>に比例して増えます。水の深さが2倍なら力は4倍になり、ダムが底で最も厚い理由です。</p>
      <p>大気は壁の両側を押して打ち消し合うので省いています。この章の圧力はすべてゲージ圧です。</p> `,
    cam: cam('prism', 3.4, { dy: 1.4, dx: -0.6, az: -28, el: 12 }), lit: 'prismP', look: {}, scene: 'prism',
    fig: "壁とその圧力プリズム ",
  },
  {
    kicker: '3.1', title: "平面にはたらく力 ", sub: "F = γ h_c A ",
    body: `
      <p class="lede">どんな角度の平らな面でも、面全体で <i>p dA</i> = γ<i>h dA</i> を足し合わせます。<i>h dA</i> の積分は、面積に図心の深さをかけたものなので、答えは単純です。</p>
      <div class="eq">${tex(String.raw`F_R = \gamma\,h_c\,A`)}</div>
      <p>大きさは、形や傾きによらず、図心での圧力に面積をかけたものです。向きは面に垂直です。</p>
      <p>水門は ${Q.L} m × ${Q.b} m で、傾き ${Q.theta}° の壁にあり、上端は斜面に沿って ${Q.y1} m の位置にあります。図心は斜面に沿って ${f(M.gateYc(), 2)} m の位置なので、</p>
      <div class="eq">${tex(String.raw`h_c = ${f(M.gateYc(), 2)}\sin ${Q.theta}^\circ = ${f(M.gateHc(), 3)}\ \text{m}, \qquad F_R = ${big(M.GAMMA)}(${f(M.gateHc(), 3)})(${f(M.gateA(), 1)}) = ${f(M.gateF() / 1000, 1)}\ \text{kN}`)}</div>
      <p>水位が上下すると、<i>h<sub>c</sub></i> はそれに1対1でついていき、力も同じように変わります。</p> `,
    cam: cam('plane', 3.2, { dy: 1.7, dx: -1.2, az: -26, el: 12 }), lit: 'gate', look: {}, scene: 'plane',
    fig: "傾いた水門 ",
  },
  {
    kicker: '3.2', title: "圧力中心 ", sub: "力のはたらく点 ",
    body: `
      <p class="lede">力は図心にはたらくわけではありません。圧力は深さとともに増えるので、面の下のほうがより強く押され、合力は下寄りの<b>圧力中心</b>にはたらきます。水面の線のまわりでモーメントをつり合わせると、</p>
      <div class="eq">${tex(String.raw`y_R = y_c + \frac{I_{xc}}{y_c A}`)}</div>
      <p>ここで <i>y</i> は自由表面から面の平面に沿って測り、<i>I<sub>xc</sub></i> は図心を通る水平軸のまわりの面積の断面二次モーメントです(長方形では <i>bh</i>³/12)。</p>
      ${rows(["水門の上端 ", 'y_c', 'y_R', "y_R − y_c "], [0, 0.5, 1.5, 3].map(d => [`下へ ${f(d, 1)} m`, `${f(M.copYc(d), 2)} m`, `${f(M.copYR(d), 3)} m`, `${f((M.copYR(d) - M.copYc(d)) * 100, 1)} cm`]))}
      <p>水面にある ${M.COP.h} m の水門では、圧力中心は上から3分の2のところにあります。水門を下げると、面全体の圧力はよりいっそう一様に近づき、差は 1/<i>y<sub>c</sub></i> に比例して縮まります。3.1 の傾いた水門では、<i>y<sub>R</sub></i> = 斜面に沿って ${f(M.gateYR(), 3)} m で、図心より ${f((M.gateYR() - M.gateYc()) * 100, 1)} cm 下です。</p> `,
    cam: cam('cop', 3.4, { dy: 2.4, dx: -0.4, az: -22, el: 6 }), lit: 'gate2', look: {}, scene: 'cop',
    fig: "深くなる水門 ",
  },
  {
    kicker: '3.3', title: "曲面 ", sub: "力を2つの成分に分ける ",
    body: `
      <p class="lede">曲面では圧力の矢印があらゆる方向を向くので、成分に分けて足し合わせます。面に接する水の自由物体を描いて、つり合いを考えます。</p>
      <ul>
        <li><b>水平成分</b> <i>F<sub>H</sub></i> は、面の鉛直投影にはたらく力に等しくなります。平らな ${R} m × ${M.ARC.b} m の長方形で、${kN(M.arcFH(), 2)} です。</li>
        <li><b>鉛直成分</b> <i>F<sub>V</sub></i> は、面の上から自由表面までの水の重さに等しくなります。四分円の形の水で、γ(π<i>R</i>²/4)<i>b</i> = ${kN(M.arcFV(), 2)} です。</li>
      </ul>
      <div class="eq">${tex(String.raw`F_R = \sqrt{F_H^2 + F_V^2} = ${f(M.arcF() / 1000, 1)}\ \text{kN}, \qquad \tan\theta = \frac{F_V}{F_H} \Rightarrow \theta = ${f(M.arcAngle() * 180 / Math.PI, 1)}^\circ`)}</div>
      <p>円形の水門には、作用点を知る近道があります。圧力の矢印はすべて半径に沿っているので、合力は円の中心を通ります。放水路の曲面(テンター)ゲートが中心のピンで回転するのはそのためです。水の押す力はそのまわりにモーメントをつくりません。</p> `,
    cam: cam('curved', 3.6, { dy: 1.4, dx: -0.4, az: -18, el: 8 }), lit: 'comps', look: {}, scene: 'curved',
    fig: "四分円の水門 ",
  },
  {
    kicker: '3.4', title: "浮力", sub: "アルキメデスの原理",
    body: `
      <p class="lede">水没した物体のどの面も圧力に押され、底は上面より深いので、合計の押す力は上向きになります。その大きさは、物体が排除した流体の重さにちょうど等しくなります。</p>
      <div class="eq">${tex(String.raw`F_B = \gamma V_\text{displaced}`)}</div>
      <p>この力は、排除された体積の図心、つまり<b>浮心</b>を通ってはたらきます。(物体を水に置き換えたと考えてください。その水はその場に浮いているので、まわりの圧力がちょうどその重さを支えているはずです。)</p>
      <p>コンクリートの球は直径 ${f(M.BALL.r * 200, 0)} cm、体積 ${f(M.ballV(), 4)} m³、重さ ${f(M.ballW(), 0)} N です。完全に沈めると ${f(M.ballV() * M.RHO_W, 1)} kg の水を排除するので、<i>F<sub>B</sub></i> = ${f(M.buoyF(2 * M.BALL.r), 0)} N となり、ケーブルが支えるのは ${f(M.tension(2 * M.BALL.r), 0)} N、つまり重さの ${f(M.tension(2 * M.BALL.r) / M.ballW() * 100, 0)}% だけです。</p>
      <p>一部だけ沈めたとき、排除された体積は球欠で、深さ <i>s</i> に対して π<i>s</i>²(3<i>r</i> − <i>s</i>)/3 です。浮力はゆっくり、次に急に、そしてまたゆっくり増えます。完全に沈むと増えなくなり、深さは関係なくなります。</p> `,
    cam: cam('buoy', 2.6, { dy: 1.0, el: 8 }), lit: 'sphere', look: {}, scene: 'buoy',
    fig: "水に沈めていく球 ",
  },
  {
    kicker: '3.5', title: "安定性 ", sub: "まっすぐに浮くものがある理由 ",
    body: `
      <p class="lede">浮かぶ物体は、重心 G を通る重さと、浮心 B を通る浮力が等しく、同じ鉛直線上にあるときつり合います。それが<i>安定</i>かどうかは、傾いたときに何が起こるかで決まります。</p>
      <p>箱を傾けると、排除される水の形が変わります。低い側が増え、高い側が減るので、B は低い側へ移ります。浮力の作用線は、中心線を<b>メタセンター</b> M で横切ります。M が G より上にあれば、重さと浮力が偶力をつくり、箱をまっすぐに起こします。</p>
      <div class="eq">${tex(String.raw`\overline{GM} = \overline{KB} + \frac{I}{V} - \overline{KG}`)}</div>
      <p>ここで <i>I</i> は、横揺れの軸まわりの喫水線面積の断面二次モーメント、<i>V</i> は排除された体積です。この箱は幅 ${M.BARGE.B} m、喫水 ${f(M.draft(), 1)} m で浮かんでいて、<i>BM</i> = <i>B</i>²/(12<i>d</i>) = ${f(M.BM(), 3)} m、<i>KB</i> = ${f(M.KB(), 2)} m、<i>KG</i> = ${f(M.KG(), 2)} m なので、<i>GM</i> = ${f(M.GM(), 3)} m で安定です。</p>
      <p>喫水線の幅が広いと <i>I</i> が大きくなります。いかだが傾きにくく、丸太が簡単に転がるのはそのためです。</p> `,
    cam: cam('stability', 2.6, { dy: 1.3, el: 4, az: -6 }), lit: 'barge', look: {}, scene: 'stability',
    fig: "横揺れする浮かぶ箱 ",
  },
  {
    kicker: '3.6', title: "剛体運動:加速 ", sub: "傾いた自由表面 ",
    body: `
      <p class="lede">流体静力学は、せん断なしに動く流体も扱います。すべての粒子が同じ加速度をもち、固体のように固まっている場合です。このとき、静水圧のつり合いに代わって、流体要素についてのニュートンの第2法則を使います。</p>
      <div class="eq">${tex(String.raw`\frac{\partial p}{\partial x} = -\rho a_x, \qquad \frac{\partial p}{\partial z} = -\rho(g + a_z)`)}</div>
      <p>自由表面を含む等圧線は傾き、実効重力 <b>g</b> − <b>a</b> に垂直になります。</p>
      <div class="eq">${tex(String.raw`\tan\theta = \frac{a_x}{g + a_z}`)}</div>
      <p><i>a<sub>x</sub></i> = ${M.CART.a} m/s² では水面は ${f(M.surfDeg(M.CART.a), 1)}° 傾き、長さ ${M.CART.w} m のタンクでは、水が後ろの壁を ${f(M.rearRise(M.CART.a) * 100, 1)} cm 上ります。タンクローリーがこぼさずにブレーキをかけるのに必要な余裕高は、これだけです。</p> `,
    cam: cam('accel', 2.4, { dy: 0.8, el: 8 }), lit: 'cart', look: {}, scene: 'accel',
    fig: "加速する台車の上のタンク ",
  },
  {
    kicker: '3.7', title: "剛体運動:回転 ", sub: "放物面の自由表面 ",
    body: `
      <p class="lede">水の入った缶を一定の速さで回すと、壁に引きずられて全体が速さに達したあと、固体のように回ります。すべての粒子が円運動をし、軸に向かって <i>rω</i>² で加速しています。それをまかなうために圧力は外向きに増えなければならず、∂<i>p</i>/∂<i>r</i> = ρ<i>rω</i>² となり、自由表面は放物面になります。</p>
      <div class="eq">${tex(String.raw`z = z_0 + \frac{\omega^2 r^2}{2g}`)}</div>
      <p>半径 ${f(M.SPIN.R * 100, 0)} cm の缶を ${M.SPIN.w} rad/s(${f(M.rpm(M.SPIN.w), 0)} rpm)で回すと、壁での水面は中心での水面より ${f(M.paraRise(M.SPIN.w) * 100, 1)} cm 高くなります。放物面の体積は、それを囲む円柱の体積のちょうど半分なので、中心はその半分の ${f(M.paraRise(M.SPIN.w) * 50, 1)} cm 下がり、壁は残りの半分だけ上がります。</p>
      <p>溶けたガラスや水銀の入った桶を回すと、表面は完全な放物面鏡になります。液体鏡望遠鏡はこうしてつくられます。</p> `,
    cam: cam('spin', 2.0, { dy: 0.55, el: 22 }), lit: 'spin', look: {}, scene: 'spin',
    fig: "回転する水の缶 ",
  },
];

export const PLATES = {
  wall: { text: "壁は圧力プリズム全体を受け止めます。底での曲げモーメントは F_R に H/3 をかけたもので、水深の3乗に比例して増えます。", facts: s => { const h = M.wallLevel(ph('prism', s)); return [['depth', `${f(h, 2)} m`], ["F_R = γh²b/2 ", kN(M.wallF(h))], ["底でのモーメント ", `${f(M.wallF(h) * h / 3 / 1000, 1)} kN·m`]]; } },
  prismP: { text: "圧力プリズム:各深さでの γh を矢印で描いたものです。その体積が力で、3分の1の高さにある図心が作用点です。", facts: s => { const h = M.wallLevel(ph('prism', s)); return [["底の圧力 γh ", `${f(M.GAMMA * h / 1000, 1)} kPa`], ['F_R', kN(M.wallF(h))], ["作用点の深さ ", `${f(M.wallYR(h), 2)} m`]]; } },
  gate: { text: "水門:圧力はどこでも面に垂直で、斜面に沿って下るほど大きくなります。合計は、図心での圧力に面積をかけたものです。", facts: s => { const q = M.gateAt(ph('plane', s)); return [['h_c', `${f(M.gateHc(q), 3)} m`], ['A', `${f(M.gateA(q), 2)} m²`], ['F_R', kN(M.gateF(q), 2)], ['y_R', `斜面を ${f(M.gateYR(q), 3)} m 下る`]]; } },
  gate2: { text: "図心(黒)と圧力中心(赤)。両者の間隔は I/(y_c A) で、水門が深くなるほど縮まります。", facts: s => { const d = M.copTop(ph('cop', s)); return [["上端の深さ ", `${f(d, 2)} m`], ['F_R', kN(M.copF(d), 2)], ['y_c', `${f(M.copYc(d), 3)} m`], ['y_R', `${f(M.copYR(d), 3)} m`]]; } },
  arc: { text: "水門の圧力。矢印はすべて半径に沿っています。合わさって、円の中心を通る1つの力になります。", facts: () => [['radius', `${R} m`], ['width', `${M.ARC.b} m`], ["底での圧力 ", `${f(M.GAMMA * R / 1000, 1)} kPa`]] },
  comps: { text: "F_H は鉛直投影にはたらく力、F_V は水門の上にある四分円の水の重さです。その合力は中心を通ります。", facts: () => [["F_H = γ(R/2)(Rb) ", kN(M.arcFH(), 2)], ["F_V = γ(πR²/4)b ", kN(M.arcFV(), 2)], ['F_R', kN(M.arcF(), 2)], ["水平より下の角度 ", `${f(M.arcAngle() * 180 / Math.PI, 1)}°`]] },
  sphere: { text: "球にはたらく力:重さは下向き、張力と浮力は上向きです。どの深さでもつり合うので、ケーブルの張力は重さから浮力を引いたものです。", facts: s => { const sk = M.sunk(ph('buoy', s)); return [['sunk', `${f(M.BALL.r * 200, 0)} のうち ${f(Math.min(Math.max(sk, 0), 2 * M.BALL.r) * 100, 1)} cm `], ["排除された V ", `${f(M.capV(sk) * 1000, 1)} L`], ['F_B', `${f(M.buoyF(sk), 0)} N`], ["T = W − F_B ", `${f(M.tension(sk), 0)} N`]]; } },
  barge: { text: "G は箱の中で動きません。傾くと B は低い側へ移ります。浮力の作用線は G より上の M で中心線を横切るので、偶力が箱を起こします。", facts: s => { const t = M.rollDeg(ph('stability', s)) * Math.PI / 180; return [['heel', `${f(t * 180 / Math.PI, 1)}°`], ['GM', `${f(M.GM(), 3)} m`], ["横へ移った B ", `${f(M.bShift(t).y * 100, 1)} cm`], ["復原てこ GZ ", `${f(M.rightingArm(Math.abs(t)) * 100, 1)} cm`]]; } },
  cart: { text: "自由表面は g − a に垂直です。これは、加速するタンクの中で水が感じる重力です。", facts: s => { const a = M.accelAt(ph('accel', s)); return [['a_x', `${f(a, 2)} m/s²`], ["tan θ = a/g ", f(M.slope(a), 3)], ['θ', `${f(M.surfDeg(a), 1)}°`], ["後ろでの上昇 ", `${f(M.rearRise(a) * 100, 1)} cm`]]; } },
  spin: { text: "各粒子は円運動をします。外向きに増える圧力が向心加速度をまかない、自由表面はその圧力に従います。", facts: s => { const w = M.omegaAt(ph('spin', s)); return [['ω', `${f(w, 2)} rad/s`], ["中心より高い壁 ", `${f(M.paraRise(w) * 100, 1)} cm`], ["中心の深さ ", `${f(M.surfaceAt(0, w) * 100, 1)} cm`], ["壁の深さ ", `${f(M.surfaceAt(M.SPIN.R, w) * 100, 1)} cm`]]; } },
};
