// Chapter 2, page by page: pressure in a fluid at rest. Text on the left page; on the right, the camera, the one lit
// thing and which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample, rows, f, big } from '../charts.js';

const cam = (k, dist, { dx = 0, dy = 0, az = -12, el = 10 } = {}) => ({ target: [SPOT[k] + dx, dy, 0], az, el, dist: dist * 3.6 });
const flat = (k, dist, dy = 1.9) => ({ target: [SPOT[k], dy, 0], az: 0, el: 3, dist: dist * 3.6 });
const kPa = (p, n = 1) => `${f(p / 1000, n)} kPa`;
const ph = (k, s) => M.phase(k, s);
const EX = M.MANO_EX, PA_EX = M.manoPA(EX.h1, EX.h2);

export const PAGES = [
  {
    kicker: "第2章", title: "圧力と流体静力学 ", sub: "あらゆる方向への同じ押し ",
    body: `
      <p class="lede">静止した流体はせん断応力を受け持てない(第1章)ので、その一部が別の部分に及ぼせる力は、両者の間の面をまっすぐ押す力だけです。これが<b>圧力</b>で、単位面積あたりの力、単位はパスカルです(1 Pa = 1 N/m²)。</p>
      <p>静止した水から小さなくさびを切り出します。3つの面には圧力 <i>p<sub>x</sub></i>、<i>p<sub>z</sub></i>、<i>p<sub>s</sub></i> がかかります。重さは体積 δ<i>x</i> δ<i>z</i> に比例し、圧力による力は面積 δ<i>x</i> と δ<i>z</i> に比例するので、くさびを1点まで小さくすると重さは無視でき、力のつり合いから</p>
      <div class="eq">${tex(String.raw`p_x = p_z = p_s`)}</div>
      <p>が、斜めの面のどんな角度 θ でも成り立ちます。<b>1点での圧力は、あらゆる方向で同じです</b>(パスカルの原理)。圧力はスカラー、つまり各点での1つの数で、この章では静止した流体のあらゆる場所でそれを求めます。</p>
      <p class="hintline">どの矢印も同じ長さです。角度によらず、圧力はどの面でも同じです。</p> `,
    cam: cam('wedge', 3.6, { dy: 0.6, dx: 0.1, el: 8 }), lit: 'wedge', look: {}, scene: 'wedge',
    fig: "静止した水のくさび ",
  },
  {
    kicker: '2.1', title: "圧力は深さとともに増える ", sub: "流体静力学の基本式 ",
    body: `
      <p class="lede">1辺 ${f(M.ELEM.d * 100, 0)} cm の小さな水の立方体が沈んでいくのを追います。立方体はつり合いを保つので、下の面を押し上げる力は、上の面を押し下げる力より、立方体の重さちょうどだけ大きくなければなりません。</p>
      <p>厚さ <i>dz</i>、面積 <i>A</i> の薄い層について、<i>z</i> を上向きにして書くと、<i>p A</i> − (<i>p</i> + <i>dp</i>)<i>A</i> − γ<i>A dz</i> = 0 なので、</p>
      <div class="eq">${tex(String.raw`\frac{dp}{dz} = -\gamma`)}</div>
      <p>圧力は、上へ行くと比重量に等しい割合で下がります。横方向には、まったく変わりません。静止した流体にはたらく水平方向の力は、互いにつり合うだけなので、<b>同じつながった流体の中の同じ深さの点は、同じ圧力をもちます</b>。</p>
      ${rows(['depth', "上面を押し下げる力 ", "下面を押し上げる力 ", 'weight'], [1, 2, 4].map(h => { const F = M.elemForces(h); return [`${h} m`, `${f(F.top, 1)} N`, `${f(F.bot, 1)} N`, `${f(F.W, 2)} N`]; }))}
      <p>どの深さでも、その差は立方体の重さ ${f(M.elemForces(1).W, 2)} N で、両方の押す力が増えても変わりません。</p>
      <p class="hintline">ゲージ圧、20 °C の水(γ = ${big(M.GAMMA_W)} N/m³)。</p> `,
    cam: cam('element', 5.2, { dy: 2.6, el: 6 }), lit: 'elem', look: {}, scene: 'element',
    fig: "沈んでいく水の立方体 ",
  },
  {
    kicker: '2.2', title: "静水圧 ", sub: "深さだけが効く ",
    body: `
      <p class="lede">液体では γ は一定で、圧力 <i>p</i><sub>0</sub> の自由表面から深さ <i>h</i> まで <i>dp</i>/<i>dz</i> = −γ を積分すると、</p>
      <div class="eq">${tex(String.raw`p = \gamma h + p_0`)}</div>
      <p>容器については何も出てきません。3つの容器に入っている水の量は大きく違いますが、1つの通路を共有しているので、水は同じ高さにあり、それぞれの底(${f(M.VESSELS.h0 + M.VESSELS.base, 2)} m の深さ)の圧力は同じ ${kPa(M.pBottom(M.VESSELS.h0 + M.VESSELS.base), 2)}(ゲージ圧)です。これは人々を驚かせ、<b>静水力学のパラドックス</b>と呼ばれました。</p>
      <p>水についての目安:深さ 1 m ごとに約 ${f(M.GAMMA_W / 1000, 1)} kPa、つまり ${f(M.P_ATM / M.GAMMA_W, 1)} m ごとに 1 気圧ずつ増えます。</p>
      <p>同じ考え方で<b>油圧ジャッキ</b>が働きます。小さなピストンを押すと、つながった流体のどこでも圧力が上がり、面積が 100 倍のピストンには 100 倍の力がかかります。</p> `,
    cam: cam('paradox', 4.0, { dy: 0.6, el: 9 }), lit: 'vessels', look: {}, scene: 'paradox',
    fig: "3つの容器、1つの水位 ",
  },
  {
    kicker: '2.3', title: "絶対圧、ゲージ圧、真空 ", sub: "圧力をどのゼロから測るか ",
    body: `
      <p class="lede"><b>絶対圧</b>は完全な真空から測ります。ほとんどの圧力計は、そのかわりに、まわりの大気との差を読みます。これが<b>ゲージ圧</b>です。大気圧より低いとき、その不足分はしばしば<b>真空度</b>と呼ばれます。</p>
      <div class="eq">${tex(String.raw`p_\text{gauge} = p_\text{abs} - p_\text{atm}`)}</div>
      <p>標準大気圧 ${big(M.P_ATM)} Pa では、</p>
      ${rows(['', 'absolute', 'gauge'], [['A', kPa(M.PT_A, 0), kPa(M.gauge(M.PT_A))], ['B', kPa(M.PT_B, 0), `${kPa(M.gauge(M.PT_B))}(${kPa(-M.gauge(M.PT_B))} の真空度) `]])}
      <p>「32 psi」のタイヤは、ゲージ圧で 32 psi、絶対圧では約 47 psi です。絶対圧は負にはなりませんが、ゲージ圧は負になり、海面では −${f(M.P_ATM / 1000, 1)} kPa まで下がります。</p>
      <p>どちらを使うか。理想気体の状態方程式と蒸気圧には絶対圧が必要です。反対側が空気の壁にはたらく力にはゲージ圧が必要です。大気は両側を押して打ち消し合うからです。</p> `,
    cam: flat('scales', 5.4), lit: 'gauge', look: {}, scene: 'scales',
    fig: "1つの圧力を、2つのゼロから測る ",
  },
  {
    kicker: '2.4', title: "気圧計 ", sub: "大気を量る ",
    body: `
      <p class="lede">管に水銀を満たし、片端をふさいで、皿の中に逆さに立てます。水銀は、大気が支えられる量だけ管に残るまで下がります。その上はほぼ真空で、約 0.16 Pa の水銀蒸気だけがあります。エヴァンジェリスタ・トリチェリは 1643 年にこれを行いました。</p>
      <div class="eq">${tex(String.raw`p_\text{atm} = \gamma h + p_\text{vapor}`)}</div>
      <p>20 °C(γ = ${big(M.GAMMA_HG)} N/m³)では、標準大気圧は ${f(M.baroHg() * 1000, 0)} mm を支えます。標準の 760 mm は 0 °C の水銀の値で、それはわずかに密度が高いのです。</p>
      <p>水の気圧計には ${f(M.baroW(), 2)} m が必要で、その蒸気圧も無視できなくなります。20 °C での ${f(M.PV_W / 1000, 2)} kPa が、水柱を ${f(M.PV_W / M.GAMMA_W * 100, 0)} cm 低くします。</p>
      <p>気象の系が通ると、大気の圧力は数キロパスカル変動し、水銀はそれに従います。水銀柱が下がっていれば、低気圧が近づいています。</p> `,
    cam: cam('baro', 2.4, { dy: 0.65, el: 8 }), lit: 'hgbaro', look: {}, scene: 'baro',
    fig: "水銀と水の気圧計 ",
  },
  {
    kicker: '2.5', title: "U字管マノメーター ", sub: "液柱から求める圧力 ",
    body: `
      <p class="lede">重い液体を入れたU字管は、可動部なしで圧力を読み取ります。規則は、一方の端から始めて、<b>下へ行くときは γ<i>h</i> を足し、上へ行くときは引き</b>、もう一方の端で終えることです。</p>
      <p>A の管から、水の中を下って水銀まで行き、その水銀を上って、大気圧(ゲージ圧0)に開いた端まで行くと、</p>
      <div class="eq">${tex(String.raw`p_A + \gamma_w h_1 - \gamma_\text{Hg} h_2 = 0`)}</div>
      <p><i>h</i><sub>1</sub> = ${f(EX.h1 * 100, 0)} cm、<i>h</i><sub>2</sub> = ${f(EX.h2 * 100, 0)} cm のとき、</p>
      <div class="eq">${tex(String.raw`p_A = ${big(M.GAMMA_HG)}(${EX.h2}) - ${big(M.GAMMA_W)}(${EX.h1}) = ${big(PA_EX)}\ \text{Pa}`)}</div>
      <p>ゲージ圧で約 ${kPa(PA_EX)} です。水銀を使うのは密度がとても大きいからで、水の ${f(M.GAMMA_HG / M.GAMMA_W, 1)} 倍あり、大きな圧力が短い管に収まります。小さな圧力には、軽い液体のほうが長くて読み取りやすい液柱になります。</p> `,
    cam: cam('manometer', 2.6, { dy: 0.95, dx: -0.3, el: 6 }), lit: 'utube', look: {}, scene: 'manometer',
    fig: "水道管につないだU字管マノメーター ",
  },
  {
    kicker: '2.6', title: "傾斜マノメーター ", sub: "小さな読みを引き伸ばす ",
    body: `
      <p class="lede">空気ダクトや低速風洞でよくある ${M.inclDp(0.5)} Pa の圧力差は、水をわずか ${f(M.inclDp(0.5) / M.GAMMA_W * 1000, 1)} mm しか持ち上げず、読み取りにくくなります。管を小さな角度 θ に傾けると、同じ高さまで上がるために、液体は管に沿って長さ ℓ だけ進まなければなりません。</p>
      <div class="eq">${tex(String.raw`\Delta p = \gamma\,\ell\sin\theta \quad\Rightarrow\quad \ell = \frac{\Delta p}{\gamma \sin\theta}`)}</div>
      <p>θ = ${M.INCL.theta}° では、読みは 1/sin θ = ${f(1 / Math.sin(M.INCL.theta * Math.PI / 180), 2)} 倍に引き伸ばされ、${M.inclDp(0.5)} Pa は管に沿って ${f(M.inclLength(M.inclDp(0.5)) * 1000, 0)} mm と読めます。</p>
      <p>液だめは管よりずっと広くしてあるので、その水位はほとんど下がらず、読みは管だけから取れます。</p>
      <p class="hintline">管の中は水。読みは10倍の大きさで描いています。</p> `,
    cam: cam('inclined', 2.2, { dy: 0.55, el: 8 }), lit: 'incl', look: {}, scene: 'inclined',
    fig: "傾斜管マノメーター ",
  },
  {
    kicker: '2.7', title: "標準大気 ", sub: "流体そのものが圧縮されるとき ",
    body: `
      <p class="lede">空気の密度は高さとともに下がるので、<i>dp</i>/<i>dz</i> = −γ の γ は一定ではありません。これに ρ = <i>p</i>/(<i>RT</i>) を入れると、</p>
      <div class="eq">${tex(String.raw`\frac{dp}{dz} = -\frac{g\,p}{R\,T(z)}`)}</div>
      <p><b>米国標準大気</b>は <i>T</i>(<i>z</i>) を定めています。海面で ${f(M.ATM.T0 - 273.15, 0)} °C、${big(M.P_ATM)} Pa で、対流圏では 1 km あたり ${M.ATM.beta * 1000} K ずつ冷え、11 km まで続きます。積分すると、</p>
      <div class="eq">${tex(String.raw`p = p_0\left(1 - \frac{\beta z}{T_0}\right)^{g/(R\beta)}, \qquad \frac{g}{R\beta} = ${f(M.EXP, 2)}`)}</div>
      ${rows(['z', 'T', 'p', 'ρ'], [0, 1600, 5000, 11000].map(z => [`${f(z / 1000, 1)} km`, `${f(M.tAt(z) - 273.15, 1)} °C`, kPa(M.pStd(z)), `${f(M.rhoStd(z), 3)} kg/m³`]))}
      <p>空気を海面の密度の非圧縮性とみなすと、大気は ${f(M.ZTOP / 1000, 1)} km でなくなってしまいます。ただし、数百メートルの範囲では密度はほとんど変わらないので、建物や気球には一定の γ で十分です。</p> `,
    cam: flat('atmos', 5.4), lit: 'std', look: {}, scene: 'atmos',
    fig: "高度に対する圧力 ",
  },
];

export const PLATES = {
  wedge: { text: "くさびにはたらく力(奥行き 1 m あたり)。水平方向では p_x δz が、斜めの面の分 p_s δs sin θ とつり合い、鉛直方向では p_z δx が p_s δs cos θ とつり合います。δz = δs sin θ、δx = δs cos θ なので、圧力は等しくなります。", facts: s => { const th = M.wedgeAngle(ph('wedge', s)), w = M.wedgeForces(th, 0.01); return [['θ', `${f(th * 180 / Math.PI, 0)}°`], ["p_x = p_z ", kPa(M.WEDGE.p, 0)], ['p_s', kPa(w.ps, 0)]]; } },
  elem: { text: "つり合っている立方体:下からの押す力は、どの深さでも、上からの押す力より、重さちょうどだけ大きくなります。", facts: s => { const h = M.elemDepth(ph('element', s)), F = M.elemForces(h); return [["深さ(中心) ", `${f(h, 2)} m`], ["上から ", `${f(F.top, 1)} N`], ["下から", `${f(F.bot, 1)} N`], ['difference', `${f(F.bot - F.top, 2)} N`], ['weight', `${f(F.W, 2)} N`]]; } },
  column: { text: "立方体の上面の上にある水の柱。その重さに、上にある大気を加えたものが、その面を押す力です。", facts: s => { const h = M.elemDepth(ph('element', s)) - M.ELEM.d / 2; return [['height', `${f(h, 2)} m`], ["1 m² あたりの重さ ", `${f(M.GAMMA_W * h / 1000, 2)} kN`], ["ゲージ p ", kPa(M.GAMMA_W * h, 2)]]; } },
  vessels: { text: "容器は1つの水を共有しているので、自由表面は同じ高さにあり、各底面の圧力は、容器の中身によらず γh です。", facts: s => { const h = M.vesselLevel(ph('paradox', s)) + M.VESSELS.base; return [["深さ h", `${f(h, 2)} m`], ["p = γh ", kPa(M.pBottom(h), 2)], ['absolute', kPa(M.pBottom(h) + M.P_ATM)]]; } },
  abs: { text: "絶対圧は、完全な真空であるゼロから数えます。その場所の大気圧は、その目盛上の1点です。", facts: () => [["標準大気 ", `${big(M.P_ATM)} Pa `], ['A', kPa(M.PT_A, 0)], ['B', kPa(M.PT_B, 0)]] },
  gauge: { text: "ゲージ圧は大気から数えます。それより上は正、下は真空度です。", facts: s => { const p = M.scaleAt(ph('scales', s)); return [["読み、絶対圧 ", kPa(p)], ['gauge', kPa(M.gauge(p))]]; } },
  hgbaro: { text: "水銀柱。その単位面積あたりの重さが、大気が皿を押す力で、天気によって上下します。", facts: s => { const p = M.weather(ph('baro', s)); return [['p_atm', kPa(p, 2)], ["h = p/γ ", `${f(M.baroHg(p) * 1000, 0)} mm`]]; } },
  wbaro: { text: "水(高さを10分の1にして描画)。蒸気圧が上部を満たし、水柱を約 24 cm 低くします。", facts: s => { const p = M.weather(ph('baro', s)); return [["h = (p − p_v)/γ ", `${f(M.baroW(p), 2)} m`], ["20 °C での p_v ", `${M.PV_W} Pa `]]; } },
  utube: { text: "管に沿ってたどります。A から界面まで下りながら γ_w h₁ を足し、開いた表面まで上りながら γ_Hg h₂ を引くと、合計はゲージ圧0になります。", facts: s => { const p = M.pAAt(ph('manometer', s)), x = M.manoX(p); return [['h₁', `${f((M.MANO.H1 + x) * 100, 1)} cm`], ['h₂', `${f(2 * x * 100, 1)} cm`], ["γ_Hg h₂ − γ_w h₁ ", kPa(M.manoPA(M.MANO.H1 + x, 2 * x), 2)]]; } },
  pipeA: { text: "水道管。A での圧力が左の脚の水を押し下げ、水銀の余分な高さがそれとつり合います。", facts: s => [["p_A ゲージ ", kPa(M.pAAt(ph('manometer', s)), 1)]] },
  incl: { text: "10° に傾けた管。液体は高さ Δh = Δp/γ だけ上がりますが、管に沿っては長さ ℓ = Δh/sin θ だけ進み、これが読み取る値です。", facts: s => { const dp = M.inclDp(ph('inclined', s)), l = M.inclLength(dp); return [["Δp", `${f(dp, 0)} Pa `], ["Δh ", `${f(l * Math.sin(M.INCL.theta * Math.PI / 180) * 1000, 2)} mm`], ['ℓ', `${f(l * 1000, 1)} mm`]]; } },
  std: { text: "標準大気:平均的な大気のモデルで、航空機の評価や高度計の較正に使われます。", facts: s => { const z = M.altAt(ph('atmos', s)); return [['z', `${f(z / 1000, 2)} km`], ['T', `${f(M.tAt(z) - 273.15, 1)} °C`], ['p', kPa(M.pStd(z))], ['ρ', `${f(M.rhoStd(z), 3)} kg/m³`]]; } },
  incomp: { text: "比較のための2つの単純な大気。密度が一定なら圧力は直線的に下がり、温度が一定なら指数関数的に下がります。p = p₀e^(−gz/RT)。", facts: () => [["密度一定:なくなる高さ ", `${f(M.ZTOP / 1000, 2)} km`], ["15 °C 一定:11 km での p ", kPa(M.pIsoT(11000))], ["標準:11 km での p ", kPa(M.pStd(11000))]] },
};
