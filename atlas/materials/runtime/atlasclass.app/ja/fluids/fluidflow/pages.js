// Chapter 4, page by page: fluid in motion, described as a field, held together by conservation of mass, and
// traded between pressure, speed and height by Bernoulli. Text on the left page; on the right, the camera, the one
// lit thing and the readout. Numbers from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';
import { rows, f, big } from '../charts.js';

const cam = (k, dist, { dx = 0, dy = 0, az = -12, el = 10 } = {}) => ({ target: [SPOT[k] + dx, dy, 0], az, el, dist: dist * 10 });
const ph = (k, s) => M.phase(k, s);
const B = M.BERN, N = M.NOZ, J = M.JET, E = M.EGL;
const kPa = (p, n = 1) => `${f(p / 1000, n)} kPa`;

export const PAGES = [
  {
    kicker: "第4章", title: "流れ場とベルヌーイ ", sub: "運動する流体 ",
    body: `
      <p class="lede">動いている流体は、1つの速度をもつ1つの物体ではありません。流体のどの点もそれぞれの速度をもつので、流体力学では流れを<b>速度場</b>、つまりすべての点とすべての瞬間での速度として記述します。</p>
      <div class="eq">${tex(String.raw`\mathbf V(x, y, z, t) = u\,\hat{\mathbf i} + v\,\hat{\mathbf j} + w\,\hat{\mathbf k}`)}</div>
      <p>図は、壁にまっすぐ向かって流れ、向きを変える水です。<i>u</i> = <i>kx</i>、<i>v</i> = −<i>ky</i>、<i>k</i> = ${M.K} s⁻¹ です。原点では速度が0で、そこが<b>よどみ点</b>です。ここには時間に依存するものがないので、流れは<b>定常</b>です。</p>
      <p><b>流線</b>は、すべての点で速度に接する線です。流線に沿って d<i>y</i>/d<i>x</i> = <i>v</i>/<i>u</i> = −<i>y</i>/<i>x</i> であり、これを積分すると</p>
      <div class="eq">${tex(String.raw`xy = \text{constant}`)}</div>
      <p>双曲線の族になります。定常流では、流線は粒子がたどる経路でもあります。青い点は流線に乗って流れ込み、壁の近くで減速し、横へ速く流れ去ります。</p> `,
    cam: cam('field', 2.2, { dy: 2.1, el: 4, az: -6 }), lit: 'flow', look: {}, scene: 'field',
    fig: "壁に向かう流れ ",
  },
  {
    kicker: '4.1', title: "粒子を追う ", sub: "ラグランジュの見方とオイラーの見方 ",
    body: `
      <p class="lede">流れの見方は2通りあります。1つの粒子を追いかけてそれに起こることを記録する方法(<b>ラグランジュ</b>の見方)と、1つの点に立ってそこを通るものを記録する方法(<b>オイラー</b>の見方)です。測定できるのは場なので、流体力学ではたいてい後者を使います。</p>
      <p>(2, 1) の探針は、いつまでも同じ速度を示します。流れが定常だからです。それでも (${M.P41.x0}, ${M.P41.y0}) から放した粒子は ${f(Math.hypot(...M.vel(M.P41.x0, M.P41.y0)), 2)} m/s から減速し、向きを変え、再び加速します。速度の異なる場所へ<i>動いていく</i>ために加速するのです。粒子の加速度は、場の<b>物質微分</b>です。</p>
      <div class="eq">${tex(String.raw`\mathbf a = \underbrace{\frac{\partial \mathbf V}{\partial t}}_{\text{local}} + \underbrace{u\frac{\partial \mathbf V}{\partial x} + v\frac{\partial \mathbf V}{\partial y} + w\frac{\partial \mathbf V}{\partial z}}_{\text{convective}}`)}</div>
      <p>ここでは局所的な項は0で、対流項は0ではありません。</p>
      <div class="eq">${tex(String.raw`a_x = u\frac{\partial u}{\partial x} = k^2x`)}</div>
      <div class="eq">${tex(String.raw`a_y = v\frac{\partial v}{\partial y} = k^2y`)}</div>
      <p>探針の位置では |<b>a</b>| = <i>k</i>²√5 = ${f(Math.hypot(...M.accelAt(2, 1)), 3)} m/s² です。定常流は加速のない流れという意味ではありません。</p> `,
    cam: cam('accel', 1.9, { dx: 0.2, dy: 2.1, el: 4, az: -8 }), lit: 'particle', look: {}, scene: 'accel',
    fig: "1つの粒子と探針 ",
  },
  {
    kicker: '4.2', title: "質量保存 ", sub: "入った分だけ出ていく",
    body: `
      <p class="lede">質量は生まれも消えもしないので、管の中の定常流では、毎秒すべての断面を通る質量は同じです。密度が変わらない液体では、体積流量も同じです。</p>
      <div class="eq">${tex(String.raw`\dot m = \rho A_1V_1 = \rho A_2V_2`)}</div>
      <div class="eq">${tex(String.raw`Q = A_1V_1 = A_2V_2`)}</div>
      <p>ここで <i>V</i> は断面にわたる平均速度です。水は直径 ${f(N.D1 * 100, 0)} cm の管から速さ ${f(N.V1, 0)} m/s でノズルに入ります。</p>
      <div class="eq">${tex(String.raw`Q = \tfrac{\pi}{4}(${N.D1})^2(${f(N.V1, 0)}) = ${f(M.nozQ() * 1000, 2)}\ \text{L/s}`)}</div>
      <div class="eq">${tex(String.raw`V_2 = V_1\left(\frac{D_1}{D_2}\right)^2 = ${f(M.nozV2(), 0)}\ \text{m/s}`)}</div>
      <p>直径が半分になると面積は4分の1になるので、水は4倍の速さで流れなければなりません。質量流量は ρ<i>Q</i> = ${f(M.nozMdot(), 1)} kg/s で、どの断面でも同じです。</p>
      <p>点に注目してください。2つの点の間の水の薄片はどれも同じ体積をもつので、細い端に入ると薄片は引き伸ばされます。ホースを親指でふさぐと水が勢いよく飛び出す理由はこれです。</p> `,
    cam: cam('continuity', 1.25, { dy: 0.9, el: 10, az: -14 }), lit: 'nozzle', look: {}, scene: 'continuity',
    fig: "ノズルを通る水 ",
  },
  {
    kicker: '4.3', title: "ベルヌーイの式 ", sub: "圧力、速さ、高さのやりとり ",
    body: `
      <p class="lede">摩擦のない状態で、流線に沿って動く粒子にニュートンの第2法則を適用します。力は圧力と重さだけです。流線に沿って積分すると、定常の非圧縮性流れでは、</p>
      <div class="eq">${tex(String.raw`p + \tfrac12\rho V^2 + \gamma z = \text{constant}`)}</div>
      <p>が流線に沿って成り立ちます。γ で割ると、各項は高さ、つまり<b>水頭</b>になります。圧力水頭 <i>p</i>/γ、速度水頭 <i>V</i>²/2<i>g</i>、位置水頭 <i>z</i> です。その和である全水頭は一定のままです。</p>
      <p>管は ${B.z2} m 上りながら、${f(B.D1 * 100, 0)} cm から ${f(B.D2 * 100, 0)} cm へ細くなります。1 では <i>p</i> = ${kPa(B.p1, 0)}、<i>V</i> = ${B.V1} m/s です。連続の式から <i>V</i><sub>2</sub> = ${f(M.bernV2(), 0)} m/s が得られ、ベルヌーイの式から</p>
      <div class="eq">${tex(String.raw`p_2 = p_1 + \tfrac12\rho\,(V_1^2 - V_2^2) - \gamma\,\Delta z`)}</div>
      <p>となり、${kPa(M.bernP2(), 1)} になります。水頭で表すと次のとおりです。</p>
      ${rows(['', 'z', 'p/γ', 'V²/2g', 'total'], [[1, 0, B.p1, B.V1], [2, B.z2, M.bernP2(), M.bernV2()]].map(([i, z, p, V]) => [`station ${i}`, `${f(z, 2)} m`, `${f(p / M.GAMMA, 2)} m`, `${f(V * V / (2 * M.G), 2)} m`, `${f(M.head(p, V, z), 2)} m`]))}
      <p>圧力は ${f((B.p1 - M.bernP2()) / 1000, 1)} kPa 下がりますが、そのうち ${f(M.GAMMA * B.z2 / 1000, 1)} kPa は上昇の分、${f(M.RHO * (M.bernV2() ** 2 - B.V1 ** 2) / 2000, 1)} kPa は速さの分です。ベルヌーイの式は、仮定が成り立つ範囲でしか当てになりません。定常、非圧縮性、摩擦なし、1本の流線に沿うこと、です。</p> `,
    cam: cam('bernoulli', 2.1, { dx: 0.2, dy: 2.0, el: 6, az: -14 }), lit: 'heads', look: {}, scene: 'bernoulli',
    fig: "上りながら細くなる管 ",
  },
  {
    kicker: '4.4', title: "静圧、動圧、よどみ圧 ", sub: "管で速さを測る ",
    body: `
      <p class="lede">流線が物体の先端に出会うところでは、流体が止まります。同じ高さで、上流の点とそのよどみ点の間でベルヌーイの式を使うと、</p>
      <div class="eq">${tex(String.raw`\underbrace{p_3}_{\text{stagnation}} = \underbrace{p}_{\text{static}} + \underbrace{\tfrac12\rho V^2}_{\text{dynamic}}`)}</div>
      <p><b>ピトー静圧管</b>は両方を測ります。先端の穴 3 は流れに向かっていてよどみ圧を受け、側面の穴 4 は流れに平行で静圧を受けます。その差から速さが求まります。</p>
      <div class="eq">${tex(String.raw`V = \sqrt{\frac{2(p_3 - p_4)}{\rho}}`)}</div>
      <p>速さ ${M.PITOT.V} m/s の空気(ρ = ${M.RHO_AIR} kg/m³)では ½ρ<i>V</i>² = ${f(M.dynP(M.PITOT.V), 0)} Pa で、水マノメーターを ${f(M.manoH(M.PITOT.V) * 1000, 1)} mm 押し上げます。読みは <i>V</i>² に比例するので、${f(M.PITOT.V / 2, 1)} m/s では4分の1の高さです。すべての旅客機が対気速度を測るためにピトー管を備えています。</p>
      ${rows(['airspeed', '½ρV²', "水柱 "], [10, 20, 30].map(v => [`${v} m/s`, `${f(M.dynP(v), 0)} Pa `, `${f(M.manoH(v) * 1000, 1)} mm`]))} `,
    cam: cam('pitot', 1.15, { dx: 0.1, dy: 1.45, el: 6, az: -14 }), lit: 'pitot', look: {}, scene: 'pitot',
    fig: "空気の流れの中のピトー静圧管 ",
  },
  {
    kicker: '4.5', title: "自由噴流 ", sub: "トリチェリの定理と縮流 ",
    body: `
      <p class="lede">水面から ${J.h} m 下の小さな穴からタンクを出る水を考えます。水面(静止、大気圧)から噴流(大気圧)へ流線をとります。圧力は消え、高さが速さになります。</p>
      <div class="eq">${tex(String.raw`V = \sqrt{2gh} = ${f(M.jetV(), 2)}\ \text{m/s}`)}</div>
      <p>これは、同じ高さから落とした石の速さです(トリチェリ、1643年)。出てしまえば、噴流はどこでも大気圧なので、水の1滴1滴は投射体になります。${J.yh} m の高さから ${f(M.jetFlight(), 3)} s 落下し、${f(M.jetRange(), 2)} m 先に落ちます。2√(<i>hy</i>) です。</p>
      <p>流量は、穴の面積に <i>V</i> をかけただけではありません。縁の鋭い穴では流線が急には曲がれないので、噴流は穴のすぐ外でさらに細くなり、穴の面積の約 ${f(J.Cc * 100, 0)}% の<b>縮流</b>(vena contracta)になります。<i>A</i>√(2<i>gh</i>) = ${f(M.jetQideal() * 1000, 2)} L/s、<i>C<sub>c</sub></i> = ${J.Cc} とすると、</p>
      <div class="eq">${tex(String.raw`Q = C_c\,A\sqrt{2gh} = ${f(M.jetQ() * 1000, 2)}\ \text{L/s}`)}</div> `,
    cam: cam('jet', 1.9, { dx: 0.9, dy: 1.5, el: 6, az: -10 }), lit: 'jet', look: {}, scene: 'jet',
    fig: "タンクからの噴流 ",
  },
  {
    kicker: '4.6', title: "流量計 ", sub: "ベンチュリ計 ",
    body: `
      <p class="lede">管をなめらかに絞ってのど部をつくり、再び広げます。水はのど部で加速するので、圧力が下がります。その降下を測れば、連続の式とベルヌーイの式から流量が求まります。β = <i>D</i><sub>2</sub>/<i>D</i><sub>1</sub> として、</p>
      <div class="eq">${tex(String.raw`Q = A_2\sqrt{\frac{2(p_1 - p_2)}{\rho\,(1 - \beta^4)}}`)}</div>
      <p>この流量計は ${f(M.VEN.D1 * 100, 0)} cm から ${f(M.VEN.D2 * 100, 1)} cm ののど部へ絞られています(β = ${f(M.beta(), 1)})。降下が ${kPa(M.VEN.dp, 0)} なら、</p>
      <div class="eq">${tex(String.raw`V_2 = \sqrt{\frac{2(${big(M.VEN.dp)})}{${M.RHO}(${f(1 - M.beta() ** 4, 4)})}} = ${f(M.venQ() / M.area(M.VEN.D2), 2)}\ \text{m/s}`)}</div>
      <p>がのど部での速さとなり、<i>Q</i> = <i>A</i><sub>2</sub><i>V</i><sub>2</sub> = ${f(M.venQ() * 1000, 1)} L/s です。流量計をまたぐ水銀のU字管は、降下を Δ<i>h</i> = (<i>p</i><sub>1</sub> − <i>p</i><sub>2</sub>)/[γ(SG<sub>Hg</sub> − 1)] = ${f(M.venHg(M.VEN.dp) * 1000, 0)} mm として示します。圧力降下は <i>Q</i>² に比例するので、流量が半分なら降下は4分の1を示します。</p>
      <p>実際の流量計は、摩擦を無視しているため、やや大きめに読みます。0.98 付近の流量係数で補正します。のど部のあとのなめらかなディフューザーが圧力の大部分を回復するので、ベンチュリ管は単純なオリフィス板よりエネルギーの無駄がはるかに少なくなります。</p> `,
    cam: cam('venturi', 1.4, { dy: 1.05, el: 8, az: -12 }), lit: 'venturi', look: {}, scene: 'venturi',
    fig: "水銀U字管つきベンチュリ計 ",
  },
  {
    kicker: '4.7', title: "エネルギー線と動水勾配線 ", sub: "絵として描いたベルヌーイ ",
    body: `
      <p class="lede">管に沿って全水頭をグラフにすると、<b>エネルギー線</b>(EGL)になります。速度水頭を除くと<b>動水勾配線</b>(HGL)になり、これは管に取り付けた細い管の中で水が上がる高さです。</p>
      <div class="eq">${tex(String.raw`\text{EGL} = \frac p\gamma + \frac{V^2}{2g} + z`)}</div>
      <div class="eq">${tex(String.raw`\text{HGL} = \frac p\gamma + z`)}</div>
      <p>摩擦がなければ、EGL は貯水池の水面 ${E.H} m で水平です。その ${f(E.H - E.z, 0)} m 下にあるノズルが速さを決めます。<i>V</i><sub>jet</sub> = √(2<i>g</i>·${f(E.H - E.z, 0)}) = ${f(M.eglVexit(), 2)} m/s なので、直径 ${f(E.D * 100, 0)} cm の管では <i>V</i> = ${f(M.eglVpipe(), 2)} m/s となり、</p>
      <div class="eq">${tex(String.raw`\text{HGL} = ${E.H} - \frac{${f(M.eglVpipe(), 3)}^2}{2(9.81)} = ${f(M.hglPipe(), 2)}\ \text{m}`)}</div>
      <p>管に沿った細管はどれも、その線まで水で満たされます。ノズル出口では大気圧なので、HGL は噴流そのものまで下がります。</p>
      <p>管が HGL より上に出る所では、管内の圧力は大気圧より低くなります。十分高く上がると蒸気圧(20 °C で ${f(M.PV / 1000, 2)} kPa)に達し、水が沸騰します。これが<b>キャビテーション</b>です。ここでは、基準面より ${f(M.liftLimit(), 1)} m 上、つまり HGL より ${f(M.liftLimit() - M.hglPipe(), 1)} m 上のこぶがあればそうなります。第6章では摩擦を加え、両方の線が右下がりに傾きます。</p> `,
    cam: cam('egl', 1.9, { dx: -0.2, dy: 1.4, el: 6, az: -12 }), lit: 'lines', look: {}, scene: 'egl',
    fig: "ノズルから排水される貯水池 ",
  },
];

export const PLATES = {
  flow: { text: "u = kx、v = −ky の流線:双曲線 xy = C。密集しているところは流れが速く、よどみ点の近くでは広がって遅くなります。", facts: () => [['k', `${M.K} s⁻¹`], ["(2, 1) での速さ ", `${f(Math.hypot(...M.vel(2, 1)), 3)} m/s`], ["(0, 0) での速さ ", "0(よどみ) "]] },
  vfield: { text: "場のすべての点に矢印があります。向きは速度の向き、長さは速さです。記述するのは場であって、特定の粒子ではありません。", facts: () => [['u', 'kx'], ['v', '−ky'], ['speed', "k√(x² + y²) "]] },
  particle: { text: "粒子の速度(青)と加速度(赤)。流れが定常なので、その経路は流線です。", facts: s => { const [x, y] = M.path(M.P41.x0, M.P41.y0, M.p41t(ph('accel', s))); return [['position', `(${f(x, 2)}, ${f(y, 2)})`], ['speed', `${f(Math.hypot(...M.vel(x, y)), 3)} m/s`], ['acceleration', `${f(Math.hypot(...M.accelAt(x, y)), 3)} m/s²`]]; } },
  probe: { text: "場の中の固定された1点。そこを通るものは粒子ごとに変わりますが、速度の読みは変わりません:∂V/∂t = 0。", facts: () => [['velocity', `(${f(M.vel(2, 1)[0], 2)}, ${f(M.vel(2, 1)[1], 2)}) m/s `], ['∂V/∂t', '0'], ["通るものの a ", `${f(Math.hypot(...M.accelAt(2, 1)), 3)} m/s²`]] },
  nozzle: { text: "どの断面でも毎秒の体積は同じなので、速さは 1/D² に比例します。図は実物の6倍で描いています。", facts: () => [['Q', `${f(M.nozQ() * 1000, 2)} L/s`], ['V₁', `${f(N.V1, 1)} m/s`], ['V₂', `${f(M.nozV2(), 1)} m/s`], ['ṁ', `${f(M.nozMdot(), 2)} kg/s`]] },
  bpipe: { text: "管は 3 m 上り(実寸で描画)、直径(3倍で描画)は半分になります。速さは4倍になり、圧力はその両方の分だけ下がります。", facts: () => [['V₁', `${B.V1} m/s`], ['V₂', `${f(M.bernV2(), 1)} m/s`], ['p₁', kPa(B.p1, 0)], ['p₂', kPa(M.bernP2(), 1)]] },
  heads: { text: "各棒は、位置(濃い色)、圧力水頭(紙色)、速度水頭(青)を積み重ねたものです。棒はそれぞれ違いますが、上端は1本の赤い線の上にそろいます。", facts: () => [["1 での全水頭 ", `${f(M.head(B.p1, B.V1, 0), 2)} m`], ["2 での全水頭 ", `${f(M.head(M.bernP2(), M.bernV2(), B.z2), 2)} m`], ["2 での V²/2g ", `${f(M.bernV2() ** 2 / (2 * M.G), 2)} m`]] },
  pitot: { text: "空気は先端(赤)で止まり、その圧力は静圧に ½ρV² を加えたものです。側面の穴は、空気が通り過ぎるのを見るので静圧です。", facts: s => { const V = M.pitotSpeedAt(ph('pitot', s)); return [['airspeed', `${f(V, 1)} m/s`], ['½ρV²', `${f(M.dynP(V), 0)} Pa `], ["空気の ρ ", `${M.RHO_AIR} kg/m³`]]; } },
  pmano: { text: "マノメーターは穴 3 と 4 につながっています。水は静圧側より h だけ高く立ち、γh = p₃ − p₄ です。水柱は5倍で描いています。", facts: s => { const V = M.pitotSpeedAt(ph('pitot', s)); return [["p₃ − p₄ ", `${f(M.dynP(V), 0)} Pa `], ['h', `${f(M.manoH(V) * 1000, 1)} mm`], ["V = √(2Δp/ρ) ", `${f(M.speedFromDp(M.dynP(V)), 1)} m/s`]]; } },
  tankj: { text: "水面は静止していて大気圧です。穴より h 高い位置にある全水頭が、穴ですべて速さに変わります。", facts: () => [["水頭 h ", `${J.h} m`], ['hole', `${f(J.d * 100, 0)} cm`], ["穴の高さ ", `${J.yh} m`]] },
  jet: { text: "自由噴流:内も外も大気圧なので、各水滴には重力だけがはたらき、噴流は放物線になります。", facts: () => [['V', `${f(M.jetV(), 2)} m/s`], ["滞空時間", `${f(M.jetFlight(), 3)} s`], ['range', `${f(M.jetRange(), 2)} m`], ["Q (C_c = 0.61) ", `${f(M.jetQ() * 1000, 2)} L/s`]] },
  venturi: { text: "なめらかに絞られたのど部と、ゆっくり広がる拡大部。のど部で流れは4倍に加速し(β = 0.5)、そこで圧力が下がります。", facts: s => { const Q = M.venQAt(ph('venturi', s)); return [['Q', `${f(Q * 1000, 1)} L/s`], ['V₁', `${f(Q / M.area(M.VEN.D1), 2)} m/s`], ['V₂', `${f(Q / M.area(M.VEN.D2), 2)} m/s`], ["p₁ − p₂ ", kPa(M.venDp(Q), 1)]]; } },
  vmano: { text: "水の下の水銀(濃い色):のど部の圧力が低いので、のど部側の水銀面が高く立っています。その高さは3倍で描いています。", facts: s => { const Q = M.venQAt(ph('venturi', s)); return [["p₁ − p₂ ", kPa(M.venDp(Q), 1)], ["Δh 水銀 ", `${f(M.venHg(M.venDp(Q)) * 1000, 0)} mm`], ["水銀の比重 ", f(M.RHO_HG / M.RHO, 2)]]; } },
  epipe: { text: `直径 ${f(E.D * 100, 0)} cm の管が直径 ${f(E.d * 100, 0)} cm のノズルで終わっています。取り付けた細管はピエゾメーターで、それぞれ管の圧力水頭まで満たされます。`, facts: () => [["管内の V ", `${f(M.eglVpipe(), 2)} m/s`], ["ノズルでの V ", `${f(M.eglVexit(), 2)} m/s`], ['Q', `${f(M.eglQ() * 1000, 1)} L/s`]] },
  lines: { text: "EGL(赤)は全水頭で、HGL(青)はその V²/2g 下にあります。管が加速する所では、両者の間隔が広がります。", facts: () => [['EGL', `${E.H} m`], ["管内の HGL ", `${f(M.hglPipe(), 2)} m`], ["管内の圧力水頭 ", `${f(M.hglPipe() - E.z, 2)} m`], ["これより上でキャビテーション ", `${f(M.liftLimit(), 1)} m`]] },
};
