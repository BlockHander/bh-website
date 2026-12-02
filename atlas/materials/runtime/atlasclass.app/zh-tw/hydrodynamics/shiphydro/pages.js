// Chapter 3, page by page: bodies moving through water (ship waves, resistance, model tests, cavitation). Every
// number comes from model.js; the boundary layer and drag themselves are Fluids' and are only used here.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample } from '../flow.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e}</sup>`; };
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const K = M.KELVIN, HL = M.HULL, SP = M.SHIP, MD = M.MODEL, PR = M.PROP;
const deg = r => f(r * 180 / Math.PI, 2);

export const PAGES = [
  {
    kicker: "第 3 章", title: "水中的物體", sub: "船、模型與螺旋槳",
    body: `
      <p class="lede">在水中前進的物體要付出兩次代價。像在空氣中的物體一樣,它的表面會拖著邊界層走(流體力學)。但在水面上它還會製造<b>波</b>,它身後留下的每一道波,都帶走了引擎必須供應的能量。</p>
      <p>圖中從上方俯視一艘以 ${K.V} m/s 前進的船,取船自己的參考系:水從旁流過,尾跡靜止不動。波峰彼此相隔 ${f(K.L, 1)} m,全都位於半角為 ${deg(K.half)}° 的楔形之內,不管船速是多少。</p>
      <p>這一章要解釋那個楔形、為什麼排水型船體會撞上「船體速度」這道牆、一個 40 cm 的模型在水槽中如何預測船的阻力,以及為什麼快速的螺旋槳會冒泡。</p>`,
    cam: cam('wake', 25, { el: 40, dx: -0.6 }), lit: 'wedge', look: {}, scene: 'wake',
    fig: "從上方看一艘船的尾波",
  },
  {
    kicker: '3.1', title: "凱爾文尾波", sub: "每艘船都是同一個角度",
    body: `
      <p class="lede">船不斷擾動水,向各個方向發出深水波。只有與船保持同步的波才能留下穩定的圖樣:與航向夾角為 θ 的波,其相速度必須是 <i>V</i> cos θ。</p>
      <p>正後方(θ = 0)是<b>橫波</b>,<i>c</i> = <i>V</i>,所以根據第 2 章</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{2\pi V^2}{g} = ${f(K.L, 1)}\text{ m}`)}</div>
      <p>θ 較大的波較短,形成兩側的<b>發散波</b>。由於能量以群速度移動,在深水中是相速度的一半,所以圖樣充滿一個半角為</p>
      <div class="eq">${tex(String.raw`\sin^{-1}\tfrac13 = ${deg(K.half)}^\circ`)}</div>
      <p>的楔形。凱爾文爵士在 1887 年找到了它。一隻鴨子和一艘貨輪形成的角度相同;只有波長不同,它隨 <i>V</i>² 改變。</p>`,
    cam: cam('wake', 21, { el: 55, dx: -1.2 }), lit: 'crests', look: {}, scene: 'wake',
    fig: "楔形內的橫波與發散波波峰",
  },
  {
    kicker: '3.2', title: "船體速度", sub: "被自己的波困住",
    body: `
      <p class="lede">排水型船體在船首形成一個波峰,身後是橫波。船加速時,波按 <i>V</i>² 變長。當波長與船身一樣長時,船尾坐在下一個波峰上,船體騎在兩峰之間的波谷裡:這個速度就是<b>船體速度</b>,</p>
      <div class="eq">${tex(String.raw`V_h = \sqrt{\frac{gL}{2\pi}}, \qquad \mathrm{Fn} = \frac{V_h}{\sqrt{gL}} = \frac{1}{\sqrt{2\pi}} = ${f(HL.Fn, 3)}`)}</div>
      <p>對於水線長 ${HL.L} m 的船,<i>V</i><sub>h</sub> = ${f(HL.Vh)} m/s = ${f(HL.kn, 1)} 節(水手的經驗公式 1.34√<i>L</i><sub>ft</sub> 得 ${f(HL.rule, 1)})。再快就得爬上船首波:興波阻力急遽上升,這就是這類船很少超過它的原因,也是滑行船體改為離開水面的原因。</p>
      <p>比值 <i>V</i>/√(<i>gL</i>) 又是<b>福祿數</b>,這次用的是船體長度。</p>`,
    cam: cam('hull', 23, { az: -6, el: 4 }), lit: 'ownwave', look: {}, scene: 'hull',
    fig: "船體與它自己的波",
  },
  {
    kicker: '3.3', title: "電阻", sub: "摩擦與興波",
    body: `
      <p class="lede">依威廉·福祿的方法,船的阻力分成取決於雷諾數的<b>表面摩擦</b>,以及取決於福祿數的<b>剩餘</b>部分(主要是興波):</p>
      <div class="eq">${tex(String.raw`R = \tfrac12 \rho V^2 S\,(C_F + C_R)`)}</div>
      <p><i>S</i> 是濕表面積。造船工程師對 <i>C</i><sub>F</sub> 採用 ITTC 1957 相關線,一條帶有餘裕的平板定律:</p>
      <div class="eq">${tex(String.raw`C_F = \frac{0.075}{(\log_{10}\mathrm{Re} - 2)^2}`)}</div>
      <p>對於這艘 ${SP.L} m 的船體,在海水中以 ${SP.V} m/s 航行,Re = ${sci(SP.Re)},<i>C</i><sub>F</sub> = ${f(SP.CF, 5)},且 <i>S</i> = ${SP.S} m² 時,摩擦力為 ${f(SP.RF, 0)} N,相當於約 ${f(SP.PF / 1000, 2)} kW 的推進功率。摩擦力的增長比 <i>V</i>² 略慢;興波部分在低速時很小,到船體速度附近就超過了它。</p>`,
    cam: cam('resist', 24, { az: -6, el: 4 }), lit: 'friction', look: {}, scene: 'resist',
    fig: "表面摩擦與速度的關係",
  },
  {
    kicker: '3.4', title: "模型試驗", sub: "拖曳水槽中的福祿縮尺",
    body: `
      <p class="lede">要預測船的波,就以相同的福祿數拖曳一個模型:它的波形狀相同,只是較小。在 1 : ${MD.scale} 的比例下,${SP.L} m 的船變成 ${f(MD.L * 100, 0)} cm 的模型,而且</p>
      <div class="eq">${tex(String.raw`V_m = \frac{V_s}{\sqrt{${MD.scale}}} = ${f(MD.V, 2)}\text{ m/s}`)}</div>
      <p>船的波長 ${f(MD.Lw, 2)} m,模型的波長 ${f(MD.Lwm * 100, 1)} cm:恰好是 1/${MD.scale}。興波力隨排水量縮放,即 ${MD.scale}³ = ${MD.force.toLocaleString('en-US')} 倍。</p>
      <p>問題是:雷諾數無法同時吻合。模型的雷諾數是 ${sci(MD.Re)},比船的小約 ${f(MD.reRatio, 0)} 倍,所以它的表面摩擦係數較大(${f(MD.CFm, 5)} 對 ${f(SP.CF, 5)})。<b>福祿法</b>可以處理這個問題:量測模型的總阻力,用 ITTC 線減去它的摩擦,把剩下的部分按福祿律放大,再加回船自己的摩擦。</p>`,
    cam: cam('ship', 21, { az: -4, el: 4, dy: -1.3 }), lit: 'model', look: {}, scene: 'scale',
    fig: "一艘船與它 1 : 25 的模型,產生相同的波",
  },
  {
    kicker: '3.5', title: "空蝕", sub: "水在低溫下沸騰的時候",
    body: `
      <p class="lede">水流過螺旋槳葉片而加速的地方,壓力會依白努利原理下降。若壓力降到<b>蒸氣壓</b>(20 °C 時為 ${f(M.P_VAP / 1000, 2)} kPa),水就在海水溫度下沸騰:形成蒸氣氣泡,接著在下游處猛烈潰滅,把金屬打出凹坑並發出轟鳴。</p>
      <p><b>空蝕數</b>把高於蒸氣壓的餘裕與動壓相比:</p>
      <div class="eq">${tex(String.raw`\sigma = \frac{p - p_v}{\tfrac12 \rho V^2}`)}</div>
      <p>葉片上的壓力係數低於 −σ 的地方就開始空蝕。對於水下 ${PR.depth} m 的葉尖(<i>p</i> = ${f(PR.p / 1000, 1)} kPa),遇到 ${PR.V} m/s 的水流,σ = ${f(PR.sigma, 3)}。在這個截面示意的壓力曲線上,吸力峰值為 ${f(M.CP_PEAK, 2)},所以速度超過約 ${f(PR.Vi, 1)} m/s 就會空蝕。</p>
      <p>更深的水(<i>p</i> 更高)或更慢的葉尖(<i>V</i> 更低)會使 σ 增大:大而慢的螺旋槳,以及位於水面下夠深處的螺旋槳,都能保持安靜。</p>`,
    cam: cam('cav', 21, { az: -6, el: 4 }), lit: 'sigma', look: {}, scene: 'cav',
    fig: "吸力峰值與下降中的 σ",
  },
];

export const PLATES = {
  crests: { text: `這個圖樣在船的參考系中是穩定的。每條波峰線都由凱爾文的解畫出:船正後方是橫向弧線,發散波峰向外延伸到楔形上的尖點。`,
    facts: () => [['V', `${K.V} m/s`], ["橫波 λ = 2πV²/g", `${f(K.L, 2)} m`], ["沿尖點的波傳播的角度為", `與航向夾 ${deg(K.cusp)}°`]] },
  wedge: { text: `楔形的半角來自深水中群速度是相速度的一半。它在任何速度下都相同。`,
    facts: () => [['sin⁻¹(1/3)', `${deg(K.half)}°`], ["尾波全角", `${deg(2 * K.half)}°`]] },
  boat: { text: `從上方畫出的船。在它的參考系中,水以它的速度從旁流過。`,
    facts: () => [['V', `${K.V} m/s`], ["k₀ = g/V²", `${f(K.k0, 4)} 1/m`]] },
  hull: { text: `一艘 ${HL.L} m 的排水型船體。船首推起一個波峰;橫波拖在它後面。`,
    facts: () => [['L', `${HL.L} m`], ["船體速度 √(gL/2π)", `${f(HL.Vh, 2)} m/s`], ["以節為單位", f(HL.kn, 2)], ["船體速度時的 Fn", f(HL.Fn, 3)]] },
  ownwave: { text: `紅色跨距是船體之波的一個波長,2πV²/g。在船體速度時,它與船體等長。`,
    facts: () => [["0.6 V_h 時的 λ", `${f(M.waveLen(0.6 * HL.Vh), 2)} m`], ["V_h 時的 λ", `${f(M.waveLen(HL.Vh), 2)} m`], ["1.25 V_h 時的 λ", `${f(M.waveLen(1.25 * HL.Vh), 2)} m`]] },
  friction: { text: `由 ITTC 線得到的表面摩擦。C_F 隨 Re 增大而緩慢下降,所以 R_F 的增長比 V² 略慢。`,
    facts: () => [["在 1 m/s 時", `${f(M.friction(1), 0)} N`], ["在 3 m/s 時", `${f(M.friction(3), 0)} N`], ["在 6 m/s 時", `${f(M.friction(6), 0)} N`], ["3 m/s 時的 C_F", f(SP.CF, 5)]] },
  hullspeed: { text: `${HL.L} m 船體的船體速度。低於它時,摩擦是阻力的大部分;高於它時,興波占主導。`,
    facts: () => [['V_h', `${f(HL.Vh, 2)} m/s`], ["Fn", f(HL.Fn, 3)]] },
  ship: { text: `實尺寸的船。它的波取決於 Fn;它的摩擦取決於 Re。`,
    facts: () => [["L、V", `${SP.L} m, ${SP.V} m/s`], ["Fn", f(MD.FnShip, 4)], ["Re", `${f(SP.Re / 1e7, 3)} × 10⁷`]] },
  model: { text: `相同福祿數下的模型。它的波形是船的波形縮小 25 倍。`,
    facts: () => [["L、V", `${f(MD.L, 2)} m, ${f(MD.V, 2)} m/s`], ["Fn", f(MD.Fn, 4)], ["Re", `${f(MD.Re / 1e5, 3)} × 10⁵`], ["C_F(模型,船)", `${f(MD.CFm, 5)}, ${f(SP.CF, 5)}`]] },
  foil: { text: `一個葉片截面(畫得比實際厚兩倍)。水在它彎曲的吸力面上加速。`,
    facts: () => [["葉尖深度", `${PR.depth} m`], ["該處壓力", `${f(PR.p / 1000, 1)} kPa`], ["蒸氣壓", `${f(M.P_VAP / 1000, 2)} kPa`]] },
  cp: { text: `葉片表面比自由流壓力低多少,單位是 ½ρV²。僅為示意,峰值靠近前緣,與真實截面相同。`,
    facts: () => [["峰值 −C_p", f(M.CP_PEAK, 3)]] },
  sigma: { text: `σ 是水在沸騰前的壓力餘裕,單位是 ½ρV²。吸力超過它的地方,就會形成空腔。`,
    facts: () => [["25 m/s、3 m 時的 σ", f(PR.sigma, 3)], ["起始速度", `${f(PR.Vi, 1)} m/s`]] },
};
