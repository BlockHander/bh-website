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
    kicker: "第3章", title: "水中の物体", sub: "船、模型、プロペラ",
    body: `
      <p class="lede">水中を進む物体は、二重の代価を払います。空気中の物体と同じく、表面に沿って境界層を引きずります（流体の章）。しかし水面では<b>波</b>もつくり、後ろに残した波はどれも、エンジンが供給しなければならなかったエネルギーを運び去ります。</p>
      <p>図は、速さ ${K.V} m/s で進む船を、船と一緒に動く座標系で真上から見たものです。水は船のそばを流れ過ぎ、航跡は静止しています。波頭は ${f(K.L, 1)} m 間隔で並び、船の速さにかかわらず、すべて半角 ${deg(K.half)}° のくさびの内側にあります。</p>
      <p>この章では、そのくさびの理由、排水型の船体が「船体速度」で壁にぶつかる理由、水槽の 40 cm の模型で船の抵抗を予測できる理由、そして高速のプロペラが泡立つ理由を説明します。</p>`,
    cam: cam('wake', 25, { el: 40, dx: -0.6 }), lit: 'wedge', look: {}, scene: 'wake',
    fig: "上から見た船の航跡",
  },
  {
    kicker: '3.1', title: "ケルビン波", sub: "どの船にも同じ角度",
    body: `
      <p class="lede">船は水をたえず乱し、あらゆる方向へ深水波を送り出します。船についていける波だけが定常な模様として残ります。針路と角度 θ をなす向きに進む波は、位相速度が <i>V</i> cos θ でなければなりません。</p>
      <p>真後ろ（θ = 0）が<b>横波</b>で、<i>c</i> = <i>V</i> なので、2章から</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{2\pi V^2}{g} = ${f(K.L, 1)}\text{ m}`)}</div>
      <p>θ が大きい波は短く、両側の<b>発散波</b>になります。エネルギーは群速度、つまり深水では位相速度の半分で進むので、模様は半角</p>
      <div class="eq">${tex(String.raw`\sin^{-1}\tfrac13 = ${deg(K.half)}^\circ`)}</div>
      <p>のくさびを埋めます。ケルビン卿が1887年に見いだしました。アヒルも貨物船も同じ角度をつくり、変わるのは波長だけで、<i>V</i>² に比例します。</p>`,
    cam: cam('wake', 21, { el: 55, dx: -1.2 }), lit: 'crests', look: {}, scene: 'wake',
    fig: "くさびの内側の横波と発散波の波頭",
  },
  {
    kicker: '3.2', title: "船体速度", sub: "自分の波に閉じ込められる",
    body: `
      <p class="lede">排水型の船体は、船首に波頭を、その後ろに横波をつくります。速くなると、波は <i>V</i>² に比例して長くなります。波が船体と同じ長さになると、船尾は次の波頭に乗り、船体は波の間の谷にはまります。この速さが<b>船体速度</b>です。</p>
      <div class="eq">${tex(String.raw`V_h = \sqrt{\frac{gL}{2\pi}}, \qquad \mathrm{Fn} = \frac{V_h}{\sqrt{gL}} = \frac{1}{\sqrt{2\pi}} = ${f(HL.Fn, 3)}`)}</div>
      <p>水線長 ${HL.L} m なら、<i>V</i><sub>h</sub> = ${f(HL.Vh)} m/s = ${f(HL.kn, 1)} ノットです（船乗りの経験則 1.34√<i>L</i><sub>ft</sub> では ${f(HL.rule, 1)}）。それ以上に速く進むには、船首波を登らなければなりません。造波抵抗が急に増えるので、こうした船がそれを超えることはまれで、滑走艇が水面から浮き上がるのもそのためです。</p>
      <p>比 <i>V</i>/√(<i>gL</i>) は、船体の長さを使った、またしても<b>フルード数</b>です。</p>`,
    cam: cam('hull', 23, { az: -6, el: 4 }), lit: 'ownwave', look: {}, scene: 'hull',
    fig: "船体と、その波",
  },
  {
    kicker: '3.3', title: "抵抗", sub: "摩擦と造波",
    body: `
      <p class="lede">船の抵抗は、ウィリアム・フルードにならって、レイノルズ数に依存する<b>摩擦抵抗</b>と、フルード数に依存する<b>剰余</b>抵抗（主に造波）に分けられます。</p>
      <div class="eq">${tex(String.raw`R = \tfrac12 \rho V^2 S\,(C_F + C_R)`)}</div>
      <p><i>S</i> は浸水表面積です。<i>C</i><sub>F</sub> には、造船技術者は ITTC 1957 相関線を使います。余裕を見込んだ平板の法則です。</p>
      <div class="eq">${tex(String.raw`C_F = \frac{0.075}{(\log_{10}\mathrm{Re} - 2)^2}`)}</div>
      <p>この長さ ${SP.L} m の船体が海水中を ${SP.V} m/s で進むとき、Re = ${sci(SP.Re)}、<i>C</i><sub>F</sub> = ${f(SP.CF, 5)} で、<i>S</i> = ${SP.S} m² なら摩擦は ${f(SP.RF, 0)} N、推力出力にして約 ${f(SP.PF / 1000, 2)} kW です。摩擦は <i>V</i>² よりやや遅く増えます。低速では小さい造波抵抗が、船体速度付近でそれを追い越します。</p>`,
    cam: cam('resist', 24, { az: -6, el: 4 }), lit: 'friction', look: {}, scene: 'resist',
    fig: "速度に対する摩擦抵抗",
  },
  {
    kicker: '3.4', title: "模型試験", sub: "曳航水槽でのフルード相似",
    body: `
      <p class="lede">船の波を予測するには、同じフルード数で模型を曳航します。すると波は同じ形で、小さくなるだけです。縮尺 1 : ${MD.scale} で、長さ ${SP.L} m の船は ${f(MD.L * 100, 0)} cm の模型になり、</p>
      <div class="eq">${tex(String.raw`V_m = \frac{V_s}{\sqrt{${MD.scale}}} = ${f(MD.V, 2)}\text{ m/s}`)}</div>
      <p>船の波は長さ ${f(MD.Lw, 2)} m、模型の波は ${f(MD.Lwm * 100, 1)} cm で、ちょうど 1/${MD.scale} です。造波力は排水量に比例して変わり、${MD.scale}³ = ${MD.force.toLocaleString('en-US')} 倍です。</p>
      <p>難点は、レイノルズ数を同時には合わせられないことです。模型の値は ${sci(MD.Re)} で、船よりおよそ ${f(MD.reRatio, 0)} 倍小さいので、摩擦係数は大きくなります（${f(MD.CFm, 5)} に対して ${f(SP.CF, 5)}）。<b>フルードの方法</b>がこれを処理します。模型の全抵抗を測り、ITTC の線から模型の摩擦を引き、残りをフルード則で拡大し、最後に船自身の摩擦を足し戻します。</p>`,
    cam: cam('ship', 21, { az: -4, el: 4, dy: -1.3 }), lit: 'model', look: {}, scene: 'scale',
    fig: "船と 1 : 25 の模型、同じ波",
  },
  {
    kicker: '3.5', title: "キャビテーション", sub: "水が常温で沸騰するとき",
    body: `
      <p class="lede">プロペラ翼の上で水が速くなると、ベルヌーイの言うとおり圧力が下がります。<b>蒸気圧</b>（20 °C で ${f(M.P_VAP / 1000, 2)} kPa）まで下がると、水は海水温で沸騰します。蒸気の気泡ができ、少し先で激しくつぶれて、金属に孔食を起こし、轟音を立てます。</p>
      <p><b>キャビテーション数</b>は、蒸気圧より上の余裕を動圧と比べたものです。</p>
      <div class="eq">${tex(String.raw`\sigma = \frac{p - p_v}{\tfrac12 \rho V^2}`)}</div>
      <p>キャビテーションは、翼の圧力係数が −σ を下回る所で始まります。翼端が水深 ${PR.depth} m（<i>p</i> = ${f(PR.p / 1000, 1)} kPa）にあり、${PR.V} m/s の水に当たるとき、σ = ${f(PR.sigma, 3)} です。この断面の例示的な圧力曲線では、負圧のピークが ${f(M.CP_PEAK, 2)} なので、約 ${f(PR.Vi, 1)} m/s より上でキャビテーションが起こります。</p>
      <p>水深が深い（<i>p</i> が高い）か、翼端が遅い（<i>V</i> が低い）と σ が上がります。大きくて遅いプロペラ、そして水面よりずっと下のプロペラは、静かなままです。</p>`,
    cam: cam('cav', 21, { az: -6, el: 4 }), lit: 'sigma', look: {}, scene: 'cav',
    fig: "負圧のピークと、下がる σ",
  },
];

export const PLATES = {
  crests: { text: `模様は船の座標系では定常です。各波頭の線はケルビンの解から描かれています。真後ろには横波の弧、くさびの先端の尖点まで伸びる発散波の波頭があります。`,
    facts: () => [['V', `${K.V} m/s`], ["横波 λ = 2πV²/g", `${f(K.L, 2)} m`], ["尖点に沿った波の速さ", `針路から ${deg(K.cusp)}°`]] },
  wedge: { text: `くさびの半角は、深水の群速度が位相速度の半分であることから決まります。どの速さでも同じです。`,
    facts: () => [['sin⁻¹(1/3)', `${deg(K.half)}°`], ["航跡の全角", `${deg(2 * K.half)}°`]] },
  boat: { text: `上から描いた船。船の座標系では、水が船の速さで流れ過ぎていきます。`,
    facts: () => [['V', `${K.V} m/s`], ["k₀ = g/V²", `${f(K.k0, 4)} 1/m`]] },
  hull: { text: `長さ ${HL.L} m の排水型船体。船首が波頭を押し上げ、横波が後ろに続きます。`,
    facts: () => [['L', `${HL.L} m`], ["船体速度 √(gL/2π)", `${f(HL.Vh, 2)} m/s`], ["ノット単位", f(HL.kn, 2)], ["船体速度でのFn", f(HL.Fn, 3)]] },
  ownwave: { text: `赤い範囲は船体がつくる波の1波長、2πV²/g です。船体速度のとき、船体の長さに一致します。`,
    facts: () => [["0.6 V_h のときの λ", `${f(M.waveLen(0.6 * HL.Vh), 2)} m`], ["V_h のときの λ", `${f(M.waveLen(HL.Vh), 2)} m`], ["1.25 V_h のときの λ", `${f(M.waveLen(1.25 * HL.Vh), 2)} m`]] },
  friction: { text: `ITTC の線による摩擦抵抗。Re が大きくなると C_F はゆっくり下がるので、R_F は V² よりやや遅く増えます。`,
    facts: () => [["1 m/s のとき", `${f(M.friction(1), 0)} N`], ["3 m/s のとき", `${f(M.friction(3), 0)} N`], ["6 m/s のとき", `${f(M.friction(6), 0)} N`], ["3 m/s のときの C_F", f(SP.CF, 5)]] },
  hullspeed: { text: `長さ ${HL.L} m の船体の船体速度。それ以下では、抵抗の大半は摩擦です。それ以上では、造波が支配します。`,
    facts: () => [['V_h', `${f(HL.Vh, 2)} m/s`], ["Fn", f(HL.Fn, 3)]] },
  ship: { text: `実物大の船。波は Fn に、摩擦は Re に依存します。`,
    facts: () => [["L、V", `${SP.L} m, ${SP.V} m/s`], ["Fn", f(MD.FnShip, 4)], ["Re ", `${f(SP.Re / 1e7, 3)} × 10⁷`]] },
  model: { text: `同じフルード数の模型。波の模様は船のものを25分の1に縮めたものです。`,
    facts: () => [["L、V", `${f(MD.L, 2)} m, ${f(MD.V, 2)} m/s`], ["Fn", f(MD.Fn, 4)], ["Re ", `${f(MD.Re / 1e5, 3)} × 10⁵`], ["C_F（模型、船）", `${f(MD.CFm, 5)}, ${f(SP.CF, 5)}`]] },
  foil: { text: `翼断面（実際の2倍の厚さで描画）。水は曲がった負圧側の面の上で速くなります。`,
    facts: () => [["翼端の水深", `${PR.depth} m`], ["その場所の圧力", `${f(PR.p / 1000, 1)} kPa`], ["蒸気圧", `${f(M.P_VAP / 1000, 2)} kPa`]] },
  cp: { text: `翼の表面が自由流の圧力よりどれだけ下がるか、½ρV² を単位にしたもの。例示的なもので、実際の断面と同じく前縁近くにピークがあります。`,
    facts: () => [["ピーク −C_p", f(M.CP_PEAK, 3)]] },
  sigma: { text: `σ は、水が沸騰するまでにもつ圧力の余裕で、½ρV² を単位にします。負圧がそれを超える所に空洞ができます。`,
    facts: () => [["25 m/s、3 m のときの σ", f(PR.sigma, 3)], ["発生速度", `${f(PR.Vi, 1)} m/s`]] },
};
