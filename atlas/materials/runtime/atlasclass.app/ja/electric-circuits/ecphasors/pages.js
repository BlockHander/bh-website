// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const pol = (z, n = 2) => `${g(M.abs(z), n)}∠${g(M.deg(M.arg(z)), 2)}°`;
const { MAINS, PART } = M;
const XL = M.Z_L[1], XC = -M.Z_C[1];

export const PAGES = [
  {
    kicker: "第8章", title: "正弦波とフェーザ", sub: "複素数で扱う交流回路",
    body: `
      <p class="lede">電力網が届けるのは正弦波です。アメリカでは ${MAINS.Vrms} V、${MAINS.f} Hz。ラジオも音声も、信号処理の大部分も、正弦波でできています。そして線形回路を正弦波で駆動すると、過渡現象が消えたあとは、どこでも同じ周波数の正弦波で応答します。</p>
      <p>このような回路を微分で解くのは面倒です。この章のコツは、各正弦波を複素平面で回る矢印の影として扱うことで、これが<b>フェーザ</b>です。図では、コンセントの電圧をその形で表しています。長さ ${g(M.VM, 1)} V の矢印が毎秒 ${MAINS.f} 回転し、その実部（青）が各瞬間の電圧です。</p>
      <p>フェーザを使うと、コンデンサーとインダクターは複素数の抵抗になり、微分は掛け算になって、最初の五章の直流の手法がそのままどれも使えます。この章では次を学びます。</p>
      <ul class="rules">
        <li><b>正弦波</b>、<b>実効値</b>、<b>フェーザ</b></li>
        <li><b>インピーダンス</b>とフェーザによる回路解析</li>
        <li>交流<b>電力</b>：平均電力、無効電力、皮相電力、そして<b>力率</b></li>
      </ul>`,
    cam: cam('open', 25, { az: -6, el: 4, dx: 0.1 }), lit: 'opPhasor', look: {}, scene: 'open',
    fig: "回るフェーザと、それが描く波",
  },
  {
    kicker: '8.1', title: "正弦波", sub: "v = V_m cos(ωt + φ)",
    body: `
      <p class="lede">正弦波の電圧は次のように書きます。</p>
      <div class="eq">${tex(String.raw`v(t) = V_m\cos(\omega t + \phi)`)}</div>
      <p>三つの数で決まります。<b>振幅</b> <i>V<sub>m</sub></i>（ピーク値）、rad/s で表す<b>角周波数</b> ω、そして波を時間方向にずらす<b>位相</b> φ です。</p>
      <p>波は<b>周期</b> <i>T</i> = 2π/ω ごとに繰り返します。<b>周波数</b> <i>f</i> = 1/<i>T</i> はヘルツ（毎秒のサイクル数）なので、ω = 2π<i>f</i> です。アメリカの商用電源では：</p>
      ${rows(['', 'value'], [["周波数 <i>f</i>", `${MAINS.f} Hz`], ["角周波数 ω = 2π<i>f</i>", `${g(M.OMEGA, 1)} rad/s`], ["周期 <i>T</i> = 1/<i>f</i>", `${g(M.T_MS, 2)} ms`], ["振幅 <i>V<sub>m</sub></i>", `${g(M.VM, 1)} V`]])}
      <p>振幅は ${MAINS.Vrms} V ではありません。ラベルの ${MAINS.Vrms} V は<b>実効値</b>（8.2）で、ピーク値はその √二 倍の ${g(M.VM, 1)} V です。ヨーロッパの 230 V の電源は、ピークで約 325 V になります。</p>
      <p>2つの正弦波の周波数が同じなら、位相の差でどちらが先かがわかります。<i>v</i> = cos(ω<i>t</i> + 30°)、<i>i</i> = cos(ω<i>t</i> − 20°) なら、<i>v</i> は <i>i</i> より 50° <b>進んで</b>います。各ピークに 50° ぶん早く達します。正弦は 90° 遅れた余弦です：sin ω<i>t</i> = cos(ω<i>t</i> − 90°)。</p>`,
    cam: cam('sinusoid', 16, { az: 5 }), lit: 'snParts', look: {}, scene: 'sinusoid',
    fig: "コンセントの電圧",
  },
  {
    kicker: '8.2', title: "実効値", sub: "直流での等価値",
    body: `
      <p class="lede">正弦波の平均はゼロなので、平均では、それがどれだけの仕事をできるかはわかりません。発熱で大切なのは平均<i>電力</i>で、これは電圧の<i>二乗</i>に比例します。</p>
      <p>コンセントを ${M.LAMP} Ω のランプにつなぎます。電力 <i>v</i>²/<i>R</i>（赤）は、一周期に二回、0 から ${g(M.P_PEAK, 1)} W の間で振れます（ランプは ${2 * MAINS.f} Hz で明滅しますが、速すぎて見えません）。cos² の平均は ½ なので、平均はちょうどピークの半分、${g(M.P_LAMP, 1)} W（青）です。</p>
      <p><b>二乗平均平方根</b>（実効値）は、同じ平均電力を届ける直流電圧です。つまり、二乗の平均の平方根です。</p>
      <div class="eq">${tex(String.raw`V_{rms} = \sqrt{\frac{1}{T}\int_0^T v^2\,dt} = \frac{V_m}{\sqrt 2}`)}</div>
      <p>√2 が成り立つのは正弦波だけです。方形波の実効値はピーク値に等しくなります。実効値を使えば、直流の電力の式がそのまま使えます。</p>
      <div class="eq">${tex(String.raw`P = \frac{V_{rms}^2}{R} = \frac{${MAINS.Vrms}^2}{${M.LAMP}} = ${g(M.P_LAMP)}\ \text{W}`)}</div>
      <p>メーター、銘板、コンセントは、特に断らないかぎり実効値を示します。ランプには、実効値で ${g(MAINS.Vrms / M.LAMP, 3)} A、ピーク値で ${g(MAINS.Vrms / M.LAMP * Math.SQRT2, 3)} A が流れます。</p>`,
    cam: cam('rms', 16, { az: -5 }), lit: 'rmAverage', look: {}, scene: 'rms',
    fig: "ランプに入る電力",
  },
  {
    kicker: '8.3', title: "フェーザ", sub: "複素数で表した正弦波",
    body: `
      <p class="lede">オイラーの公式 <i>e<sup>jθ</sup></i> = cos θ + <i>j</i> sin θ により、余弦は回る複素数の実部になります（<i>i</i> は電流なので、技術者は √−1 を <i>j</i> と書きます）。</p>
      <div class="eq">${tex(String.raw`V_m\cos(\omega t + \phi) = \operatorname{Re}\big\{V_m e^{j\phi}\,e^{j\omega t}\big\}`)}</div>
      <p>回路内のすべての電圧と電流が因子 <i>e<sup>jωt</sup></i> を共有するので、それを省きます。残った、振幅と位相を一つにまとめた複素数が<b>フェーザ</b>です。</p>
      <div class="eq">${tex(String.raw`\mathbf V = V_m\angle\phi = V_m e^{j\phi}`)}</div>
      <p>同じ周波数の正弦波を足すことは、複素数を足すことになります。3 cos ω<i>t</i> + 4 sin ω<i>t</i> を考えましょう。フェーザでは 3∠0° + 4∠−90° = 3 − <i>j</i>4 で、その長さは √(3² + 4²) = ${g(M.abs(M.SUM))}、角度は ${g(M.deg(M.arg(M.SUM)), 2)}° です。</p>
      <div class="eq">${tex(String.raw`3\cos\omega t + 4\sin\omega t = 5\cos(\omega t - ${g(-M.deg(M.arg(M.SUM)), 2)}^\circ)`)}</div>
      <p>図では、二本の青い矢印が矢尻と矢元をつないで足し合わされ、一緒に回ります。赤い和の影が赤い波です。（ここでは ω = 1000 rad/s なので、一回転に 2π ms かかります。）</p>
      <p>微分すると <i>j</i>ω がかかります。<i>e<sup>jωt</sup></i> の d/d<i>t</i> は <i>j</i>ω<i>e<sup>jωt</sup></i> だからで、90° の回転と ω 倍の伸びです。積分すると <i>j</i>ω で割ります。これが、回路の微分方程式を代数に変えるしくみです。</p>`,
    cam: cam('phasors', 25, { az: 6, dx: 0.1 }), lit: 'phSum', look: {}, scene: 'phasors',
    fig: "二つのフェーザとその和",
  },
  {
    kicker: '8.4', title: "インピーダンス", sub: "Z = V/I",
    body: `
      <p class="lede">各素子の法則をフェーザで書きます。抵抗：<b>V</b> = <i>R</i><b>I</b>。インダクター：<i>v</i> = <i>L</i> d<i>i</i>/d<i>t</i> は <b>V</b> = <i>j</i>ω<i>L</i><b>I</b> になります。コンデンサー：<i>i</i> = <i>C</i> d<i>v</i>/d<i>t</i> は <b>I</b> = <i>j</i>ω<i>C</i><b>V</b> になります。どれも、複素数の<b>インピーダンス</b> <b>Z</b> = <b>V</b>/<b>I</b>（単位はオーム）をもつオームの法則です。</p>
      ${rows(['element', "<b>Z</b>", `${M.W} rad/s のとき`, "<i>v</i> に対する <i>i</i>"], [[`<i>R</i> = ${PART.R} Ω`, "<i>R</i>", `${g(M.Z_R[0])} Ω`, "同位相"], [`<i>L</i> = ${PART.L * 1e3} mH`, "<i>j</i>ω<i>L</i>", `<i>j</i>${g(XL)} Ω`, "90° 遅れる"], [`<i>C</i> = ${PART.C * 1e6} µF`, "1/<i>j</i>ω<i>C</i> = −<i>j</i>/ω<i>C</i>", `−<i>j</i>${g(XC)} Ω`, "90° 進む"]])}
      <p>インピーダンスの虚部が<b>リアクタンス</b> <i>X</i> です。インダクターのリアクタンス ω<i>L</i> は周波数とともに大きくなります。直流では短絡で、非常に高い周波数では開放です。コンデンサーのリアクタンス 1/ω<i>C</i> は周波数とともに小さくなります。直流では開放で、高い周波数では短絡です。どちらも第6章の直流の規則と合っています。</p>
      <p>グラフはインダクターを示しています。電流（赤）は電圧（青）より 四分の一周期遅れてピークになります。覚え方：<b>ELI the ICE man</b>。インダクター (L) では電圧 (E) が電流 (I) より先に来て、コンデンサー (C) では電流が電圧より先に来ます。</p>
      <p>インピーダンスは抵抗とまったく同じように合成できます。直列では足し算、並列ではその逆数（<b>アドミタンス</b> <b>Y</b> = 1/<b>Z</b>）が足し算になります。</p>`,
    cam: cam('impedance', 25, { az: -6, dx: 0.1 }), lit: 'imL', look: {}, scene: 'impedance',
    fig: "複素平面上のインピーダンス",
  },
  {
    kicker: '8.5', title: "フェーザによる回路解析", sub: "直流の方法を、複素数で",
    body: `
      <p class="lede">定常状態の交流回路を解くには、各電源をフェーザに、各素子をインピーダンスにし、直流の方法（KVL、KCL、分圧、節点法、メッシュ法、テブナン）のどれかで解き、そのあとフェーザを正弦波に戻します。</p>
      <p>図では、直列につないだ ${PART.R} Ω と ${PART.L * 1e3} mH を <i>v</i> = ${M.VS} cos(${M.W}<i>t</i>) V で駆動します。インダクターのインピーダンスは <i>j</i>(${M.W})(${PART.L}) = <i>j</i>${g(XL)} Ω なので、</p>
      <div class="eq">${tex(String.raw`\mathbf Z = ${PART.R} + j${g(XL)} = ${g(M.abs(M.Z_RL))}\angle ${g(M.deg(M.THETA), 2)}^\circ\ \Omega, \qquad \mathbf I = \frac{\mathbf V}{\mathbf Z} = \frac{${M.VS}\angle 0^\circ}{${g(M.abs(M.Z_RL))}\angle ${g(M.deg(M.THETA), 2)}^\circ} = ${g(M.abs(M.I5))}\angle {-${g(M.deg(M.THETA), 2)}^\circ}\ \text{A}`)}</div>
      <p>極形式の複素数の割り算は、長さを割り、角度を引きます。時間領域に戻すと、<i>i</i> = ${g(M.abs(M.I5))} cos(${M.W}<i>t</i> − ${g(M.deg(M.THETA), 2)}°) A です。電流は電源より ${g(M.deg(M.THETA), 2)}° 遅れます。</p>
      <p>各素子の電圧：<b>V</b><sub><i>R</i></sub> = <i>R</i><b>I</b> = ${pol(M.VR5)} V、<b>V</b><sub><i>L</i></sub> = <i>j</i>${g(XL)}<b>I</b> = ${pol(M.VL5)} V。ピーク値の和は ${g(M.abs(M.VR5) + M.abs(M.VL5))} V で電源の ${M.VS} V より大きくなりますが、KVL は成り立っています。ピークは別々の時刻に来るからです。矢印として矢尻と矢元をつなぐと、ちょうど ${M.VS}∠0°（赤）になります。</p>`,
    cam: cam('analysis', 25, { az: 6, dx: -0.1 }), lit: 'anSum', look: {}, scene: 'analysis',
    fig: "直列 RL 回路の電圧をフェーザで表す",
  },
  {
    kicker: '8.6', title: "交流電力", sub: "P、Q、S と力率",
    body: `
      <p class="lede">同じ RL 負荷に入る瞬時電力は <i>p</i> = <i>vi</i> です。電流が遅れているので、電源の二倍の周波数で ${g(M.P_AVG - M.S_APP)} W から ${g(M.P_AVG + M.S_APP)} W の間を振れます。周期の一部では<i>負</i>になり、これはインダクターがためたエネルギーを電源に返しているのです。</p>
      <p>その平均が<b>平均</b>（有効）<b>電力</b>で、仕事をして熱を生む部分です。</p>
      <div class="eq">${tex(String.raw`P = V_{rms}I_{rms}\cos\theta = ${g(M.VRMS)}\times${g(M.IRMS, 4)}\times${g(M.PF)} = ${g(M.P_AVG)}\ \text{W}`)}</div>
      <p>ここで θ は電圧と電流の間の角で、負荷インピーダンスの角度です。確かめましょう。そのすべてが抵抗に入ります。<i>I</i><sub>rms</sub>²<i>R</i> = ${g(M.IRMS ** 2, 3)} × ${PART.R} = ${g(M.IRMS ** 2 * PART.R)} W。</p>
      <p>あと二つの量で<b>電力の三角形</b>が完成します。</p>
      ${rows(['', 'formula', 'here', 'unit'], [["皮相電力 <i>S</i>", "<i>V</i><sub>rms</sub><i>I</i><sub>rms</sub>", g(M.S_APP), 'VA'], ["有効電力 <i>P</i>", "<i>S</i> cos θ", g(M.P_AVG), 'W'], ["無効電力 <i>Q</i>", "<i>S</i> sin θ", g(M.Q), 'var'], ["力率", "cos θ", g(M.PF), 'lagging']])}
      <p><i>Q</i> は、使われずに毎周期行き来するエネルギーを表します。<b>力率</b> <i>P</i>/<i>S</i> = cos θ は、電流のうちどれだけが有効な仕事をしているかを示します。ここでは ${g(M.PF * 100, 0)}% です。純粋な抵抗の力率は 1、純粋なインダクターやコンデンサーでは 0 です。</p>`,
    cam: cam('power', 25, { az: -6, dx: 0.1 }), lit: 'pwTriangle', look: {}, scene: 'power',
    fig: "瞬時電力と電力の三角形",
  },
  {
    kicker: '8.7', title: "力率改善", sub: "無効電流を打ち消す",
    body: `
      <p class="lede">電源は、ピーク値 ${g(M.abs(M.I5))} A の全電流を供給しなければなりませんが、仕事をするのはその一部だけです。残りも電線を温め、発電機に負担をかけるので、電力会社は大口の需要家（誘導性のモーターだらけの工場）に、悪い力率の料金を課します。</p>
      <p>対策は、負荷に並列にコンデンサーをつなぐことです。コンデンサーの電流は 90° 進み、インダクターの遅れの部分と反対なので、二つは打ち消し合います。<i>Q</i> = ${g(M.Q)} var を打ち消すには：</p>
      <div class="eq">${tex(String.raw`C = \frac{Q}{\omega V_{rms}^2} = \frac{${g(M.Q)}}{${M.W}\times ${g(M.VRMS)}^2} = ${g(M.C_PF * 1e6)}\ \mu\text{F}`)}</div>
      <p>図では、それを少しずつつないでいきます。負荷の電流は変わらず ${pol(M.I5)} A（青）。コンデンサーが真上に ${pol(M.IC7)} A を加え、電源の電流（赤）はその和で、フェーザでの KCL です。コンデンサーを完全につなぐと ${pol(M.I7)} A になり、電圧と同位相で、力率は 1 です。</p>
      ${rows(['', 'before', 'after'], [["電源電流（ピーク値）", `${g(M.abs(M.I5))} A`, `${g(M.abs(M.I7))} A`], ["力率", g(M.PF), '1'], ["有効電力", `${g(M.P_AVG)} W`, `${g(M.P_AVG)} W`], ["皮相電力", `${g(M.S_APP)} VA`, `${g(M.P_AVG)} VA`]])}
      <p>負荷は同じ ${g(M.P_AVG)} W を受け取り、電源が供給する電流は ${g((1 - M.abs(M.I7) / M.abs(M.I5)) * 100, 0)}% 少なくなります。電流の二乗に比例する配線の損失は、${g((1 - (M.abs(M.I7) / M.abs(M.I5)) ** 2) * 100, 0)}% 減ります。</p>`,
    cam: cam('pfc', 25, { az: 6, dx: -0.1 }), lit: 'pfSource', look: {}, scene: 'pfc',
    fig: "無効電流を打ち消すコンデンサー",
  },
];

const r = (x, n = 2) => f(x, n);
const ang = (z, n = 1) => `${r(M.abs(z), 2)}∠${r(M.deg(M.arg(z)), n)}°`;
export const PLATES = {
  opPhasor: { text: "フェーザ：ω で回る矢印。その実部（青）が現在の電圧。", facts: s => [['angle', `${r(M.deg(M.thM(s.c)) % 360, 0)}°`], ['v', `${r(M.vMains(M.scrollM(s.c)), 1)} V`]] },
  opWave: { text: "時間に対するコンセントの電圧。", facts: () => [['peak', `${r(M.VM, 1)} V`], ['rms', `${MAINS.Vrms} V`], ['f', `${MAINS.f} Hz`]] },
  snWave: { text: "正弦波：振幅、周波数、位相。", facts: s => [['t', `${r(M.scrollM(s.c), 2)} ms`], ['v', `${r(M.vMains(M.scrollM(s.c)), 1)} V`]] },
  snParts: { text: "振幅（軸からピークまで）と周期（ピークからピークまで）。", facts: () => [['V_m', `${r(M.VM, 1)} V`], ['T', `${r(M.T_MS)} ms`]] },
  rmPower: { text: "144 Ω のランプに入る電力：常に正で、一周期に二回ピークになる。", facts: s => [['p', `${r(M.pLamp(M.scrollM(s.c)), 1)} W`]] },
  rmAverage: { text: "平均電力：正弦波ではピークの半分。", facts: () => [['P', `${r(M.P_LAMP, 0)} W`], ['V_rms', `${MAINS.Vrms} V`]] },
  phParts: { text: "矢尻と矢元をつないで足した二つのフェーザと、それが表す波。", facts: () => [['first', '3∠0°'], ['second', '4∠−90°']] },
  phSum: { text: "和：一つのフェーザ、一つの正弦波。", facts: () => [['sum', ang(M.SUM, 2)]] },
  imR: { text: "抵抗のインピーダンス：実数。", facts: () => [['Z_R', `${PART.R} Ω`]] },
  imC: { text: "コンデンサーのインピーダンス：負の虚数。", facts: () => [['Z_C', `−j${r(XC, 0)} Ω`]] },
  imL: { text: "インダクターのインピーダンス：正の虚数。", facts: () => [['Z_L', `j${r(XL, 0)} Ω`]] },
  imWaves: { text: "インダクターの電圧と電流：電流が 四分の一周期遅れる。", facts: () => [['phase', "i は v より 90° 遅れる"]] },
  anCircuit: { text: "1000 rad/s で駆動した直列 RL 回路。", facts: () => [['Z', ang(M.Z_RL, 2) + ' Ω'], ['I', ang(M.I5, 2) + ' A']] },
  anParts: { text: "抵抗とインダクターの電圧は、直角をなす。", facts: () => [['V_R', ang(M.VR5) + ' V'], ['V_L', ang(M.VL5) + ' V']] },
  anSum: { text: "そのフェーザの和：電源の電圧。", facts: () => [['V_s', `${M.VS}∠0° V`]] },
  pwCurve: { text: "瞬時電力。周期の一部では負になる。", facts: s => [['p', `${r(M.p6(M.scrollW(s.c)), 1)} W`]] },
  pwAverage: { text: "その平均：有効電力。", facts: () => [['P', `${r(M.P_AVG, 0)} W`]] },
  pwTriangle: { text: "電力の三角形：底辺が有効電力、高さが無効電力、斜辺が皮相電力。", facts: () => [['S', `${r(M.S_APP, 0)} VA`], ['P', `${r(M.P_AVG, 0)} W`], ['Q', `${r(M.Q, 0)} var`], ['pf', r(M.PF)]] },
  pfCircuit: { text: "コンデンサーを並列につないだ RL 負荷。", facts: () => [['C', `${r(M.C_PF * 1e6)} µF`]] },
  pfCap: { text: "コンデンサーの電流：電圧より 90° 進む。", facts: s => [['I_C', `${r(M.abs(M.IC7) * M.pfK(s.c))} A`]] },
  pfLoad: { text: "負荷の電流：コンデンサーがあってもなくても同じ。", facts: () => [['I', ang(M.I5) + ' A']] },
  pfSource: { text: "電源が供給する電流：負荷とコンデンサーの和。", facts: s => { const I = M.iSrc(M.pfK(s.c)); return [['I', ang(I) + ' A'], ['pf', r(Math.cos(M.arg(I)))]]; } },
};
