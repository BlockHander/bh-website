// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { AT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -0.5 * 10 ** -n ? '−' : '') + Math.abs(x).toFixed(n);
const v3 = (a, n = 2) => `⟨${a.map(x => f(x, n)).join(', ')}⟩`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// a camera on scene k, looking at math point (x, y, z): world X = x, Y = z, Z = −y
const cam = (k, [x, y, z], az = 135, el = 20, dist = 19) => ({ target: [AT[k][0] + x, z, -y], az, el, dist });

export const PAGES = [
  {
    kicker: "第2章", title: "空間曲線", sub: "3次元を動く点",
    body: `
      <p class="lede">平面の曲線には <i>t</i> の関数が2つ必要だった。空間の曲線には3つ、座標ごとに1つずつ必要で、微積分は、そのそれぞれに別々に働く。</p>
      <p>図は<b>らせん</b>、つまりバネやらせん階段の形をなぞる。一定の割合で上りながら円を描くので、床への影は円で、高さは時計のようなものである。</p>
      <p>この章では、空間曲線について、運動にとって大切な問いを立てる。どちらへ向かっているか。長さはどれだけか。どれだけ急に曲がるか。そして動く物体では、速度と加速度は何か。</p>`,
    cam: cam('helix', [0, 0, 1.6], 135, 22, 19), lit: 'hCurve', look: {}, scene: 'helix',
    fig: "らせんとその影",
  },
  {
    kicker: '2.1', title: "ベクトル値関数", sub: "3つの座標、1つのパラメータ",
    body: `
      <p class="lede"><b>ベクトル値関数</b>は、<i>t</i> の各値にベクトルを1つ対応させる。原点から描くと、ベクトルの先端は<b>空間曲線</b>をなぞる。</p>
      <div class="eq">${tex(String.raw`\mathbf r(t) = \langle 2\cos t,\ 2\sin t,\ t/4\rangle`)}</div>
      <p>最初の2つの成分だけで <i>x</i>² + <i>y</i>² = 4 を満たす。したがってどの点も、<i>z</i> 軸の周りの半径 2 の円柱の上にあり、床への影はその円である。3つ目の成分は一定の割合で上がり、1周につき π/2 ≈ ${f(M.PITCH, 3)} 上昇する。</p>
      <p><b>r</b>(<i>t</i>) の極限、連続性、微分、積分は、すべて<b>成分ごと</b>にとる。</p>
      <div class="eq">${tex(String.raw`\lim_{t\to a}\mathbf r(t) = \left\langle \lim_{t\to a} x(t),\ \lim_{t\to a} y(t),\ \lim_{t\to a} z(t)\right\rangle`)}</div>
      <p>したがって、<b>r</b> は3つの成分がすべて連続なところで連続である。らせんはすべての <i>t</i> で連続である。</p>`,
    cam: cam('helix', [0, 0, 1.6], 145, 18, 18), lit: 'hShadow', look: {}, scene: 'helix',
    fig: "r(t) = ⟨2 cos t, 2 sin t, t/4⟩",
  },
  {
    kicker: '2.2', title: "微分と接線", sub: "割線ベクトルの極限",
    body: `
      <p class="lede">微分は割線ベクトル、つまり <b>r</b>(<i>t</i>) から <b>r</b>(<i>t</i> + <i>h</i>) への弦を <i>h</i> で割ったものの極限である。</p>
      <div class="eq">${tex(String.raw`\mathbf r'(t) = \lim_{h\to0}\frac{\mathbf r(t+h) - \mathbf r(t)}{h} = \langle x'(t),\ y'(t),\ z'(t)\rangle`)}</div>
      <p>らせんでは <b>r</b>′(<i>t</i>) = ⟨−2 sin <i>t</i>, 2 cos <i>t</i>, 1/4⟩ である。<i>t</i> = π/3 では点は (1, √3, π/12)、<b>r</b>′ = ⟨−√3, 1, 1/4⟩ となる。青い割線は、<i>h</i> が小さくなるにつれて、赤い接ベクトルに重なっていく。</p>
      ${rows(["<i>h</i>", ...M.HS.map(String)], [["<i>x</i> の部分", ...M.HS.map(h => f(M.secant(M.TS, h)[0], 3))]])}
      <p>極限は −√3 ≈ −1.732 である。その点での<b>接線</b>は <b>r</b>′ に沿う。(1, √3, π/12) + <i>s</i>⟨−√3, 1, 1/4⟩ である。長さで割ると<b>単位接ベクトル</b> <b>T</b> = <b>r</b>′/|<b>r</b>′| が得られる。</p>
      <p>ふつうの規則は成り立つが、2つの積に注意する。(<b>u</b> · <b>v</b>)′ = <b>u</b>′ · <b>v</b> + <b>u</b> · <b>v</b>′ で、× でも同じ形になるが、順序は保つ。</p>`,
    cam: cam('tangent', [0.5, 1, 1], 120, 22, 16), lit: 'tSecant', look: {}, scene: 'tangent',
    fig: "r′ に近づく割線",
  },
  {
    kicker: '2.3', title: "弧の長さ", sub: "速さを足し合わせる",
    body: `
      <p class="lede">短い時間 <i>dt</i> の間に、点は距離 |<b>r</b>′(<i>t</i>)| <i>dt</i> だけ動く。これらを足し合わせると、曲線の<b>長さ</b>が得られる。</p>
      <div class="eq">${tex(String.raw`L = \int_a^b |\mathbf r'(t)|\,dt = \int_a^b \sqrt{x'^2 + y'^2 + z'^2}\,dt`)}</div>
      <p>らせんでは速さが変わらない。|<b>r</b>′| = √(4 sin² <i>t</i> + 4 cos² <i>t</i> + 1/16) = √65/4 ≈ ${f(M.SPEED, 4)} である。したがって1周の長さは次のとおりである。</p>
      <div class="eq">${tex(String.raw`L = \int_0^{2\pi} \frac{\sqrt{65}}{4}\,dt = \frac{\pi\sqrt{65}}{2} \approx ${f(M.TURN, 3)}`)}</div>
      <p>これは影の円周 4π ≈ ${f(4 * Math.PI, 3)} より少し長い。曲線が上りもするからである。赤い弦は、下からこの長さに近づく。</p>
      ${rows(['chords', ...[3, 6, 12, 24].map(String)], [['total', ...[3, 6, 12, 24].map(n => f(M.chordLen(n), 3))]])}
      <p>曲線に沿って測ると、<b>弧長パラメータ</b> <i>s</i> = (√65/4)<i>t</i> が得られる。<i>s</i> で表した曲線は、速さ 1 で動く。</p>`,
    cam: cam('arc', [0, 0, 0.8], 140, 26, 16), lit: 'aChords', look: {}, scene: 'arc',
    fig: "1周に近づく弦",
  },
  {
    kicker: '2.4', title: "曲率", sub: "曲線がどれだけ急に曲がるか",
    body: `
      <p class="lede"><b>曲率</b> κ は、曲線に沿って単位距離進むあたりに、単位接ベクトルがどれだけ速く回るかである。直線では κ = 0、半径 <i>ρ</i> の円では κ = 1/<i>ρ</i> である。</p>
      <div class="eq">${tex(String.raw`\kappa = \left|\frac{d\mathbf T}{ds}\right| = \frac{|\mathbf r'(t) \times \mathbf r''(t)|}{|\mathbf r'(t)|^3}`)}</div>
      <p>らせんでは <b>r</b>″ = ⟨−2 cos <i>t</i>, −2 sin <i>t</i>, 0⟩ で、公式は一定の値を与える。</p>
      <div class="eq">${tex(String.raw`\kappa = \frac{a}{a^2 + b^2} = \frac{2}{4 + \frac1{16}} = \frac{32}{65} \approx ${f(M.KAPPA, 4)}`)}</div>
      <p>これは、半径 2 の影の円の 1/2 より少し小さい。上ることで、曲線はまっすぐに近づく。</p>
      <p>青い<b>接触円</b>(「キスする」円)の半径は 1/κ = 65/32 ≈ ${f(M.RHO, 3)} で、その点で曲線にいちばんよく合う円である。グラフ <i>y</i> = <i>f</i>(<i>x</i>) では κ = |<i>f</i>″|/(1 + <i>f</i>′²)<sup>3/2</sup> となる。放物線 <i>y</i> = <i>x</i>² は頂点で κ = 2 で、放物線がまっすぐになるにつれて、曲率は 0 に近づいていく。</p>`,
    cam: cam('curv', [0, 0, 1.6], 135, 18, 19), lit: 'kCircle', look: {}, scene: 'curv',
    fig: "いちばんよく合う円",
  },
  {
    kicker: '2.5', title: "動く枠", sub: "T, N, B",
    body: `
      <p class="lede">各点で、互いに垂直な3つの単位ベクトルが曲線とともに動く。</p>
      <div class="eq">${tex(String.raw`\mathbf T = \frac{\mathbf r'}{|\mathbf r'|},\qquad \mathbf N = \frac{\mathbf T'}{|\mathbf T'|},\qquad \mathbf B = \mathbf T \times \mathbf N`)}</div>
      <p><b>T</b> は曲線が進む向きを指す。<b>N</b> は曲がる向き、つまり接触円の中心の向きを指す。<b>B</b>(<b>従法線</b>)は、曲線が曲がっている平面に垂直である。</p>
      <p>らせんでは、<b>N</b> = ⟨−cos <i>t</i>, −sin <i>t</i>, 0⟩ は常に、床と水平に軸へ真っすぐ向かう。従法線は ⟨sin <i>t</i>, −cos <i>t</i>, 8⟩/√65 で、鉛直から ${f(Math.acos(8 / Math.sqrt(65)) * 180 / Math.PI, 1)}° 傾いたままらせんとともに回る。</p>
      <p><b>B</b> がどれだけ速く回るかが<b>ねじれ率</b>、つまり平面から外れてねじれる度合いである。平らな曲線のねじれ率は 0 である。らせんのねじれ率は一定で 4/65 である。</p>`,
    cam: cam('frame', [0, 0, 1.6], 150, 20, 17), lit: 'fN', look: {}, scene: 'frame',
    fig: "らせんに乗る T, N, B",
  },
  {
    kicker: '2.6', title: "空間の運動", sub: "速度と加速度",
    body: `
      <p class="lede">動く物体では、<b>r</b>′ が<b>速度</b> <b>v</b>、|<b>v</b>| が<b>速さ</b>、<b>v</b>′ が<b>加速度</b> <b>a</b> である。逆向きには、加速度を積分し、初期値を使う。</p>
      <p>ボールが地面を <b>v</b>(0) = ⟨3, 2, 8⟩ m/s で離れ、重力が <b>a</b> = ⟨0, 0, −9.8⟩ m/s² を与える。<b>r</b>(0) = <b>0</b> から2回積分すると次のようになる。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf v(t) &= \langle 3,\ 2,\ 8 - 9.8t\rangle \\ \mathbf r(t) &= \langle 3t,\ 2t,\ 8t - 4.9t^2\rangle \end{aligned}`)}</div>
      <p><i>z</i>′ = 0 のとき、つまり <i>t</i> = 8/9.8 ≈ ${f(M.TTOP, 3)} s で最高点に達し、高さは ${f(M.ZTOP, 3)} m である。<i>t</i> = 16/9.8 ≈ ${f(M.TLAND, 3)} s で着地し、発射点から地面に沿って ${f(M.RANGE, 2)} m の位置である。</p>
      <p>加速度は、経路に沿う部分と経路を横切る部分に分かれる。<b>a</b> = <i>a</i><sub>T</sub><b>T</b> + <i>a</i><sub>N</sub><b>N</b> である。</p>
      <div class="eq">${tex(String.raw`a_T = \frac{\mathbf v \cdot \mathbf a}{|\mathbf v|}, \qquad a_N = \frac{|\mathbf v \times \mathbf a|}{|\mathbf v|} = \kappa|\mathbf v|^2`)}</div>
      <p>発射の瞬間は <i>a</i><sub>T</sub> ≈ ${f(M.aT(0), 2)} m/s² なので、ボールは減速している。最高点では <i>a</i><sub>T</sub> = 0 で、9.8 m/s² のすべてが経路を曲げる。</p>`,
    cam: cam('motion', [2.4, 1.6, 1.5], 38, 14, 18), lit: 'mAcc', look: {}, scene: 'motion',
    fig: "空間の放物運動",
  },
];

export const PLATES = {
  hCurve: { text: "らせん r(t) = ⟨2 cos t, 2 sin t, t/4⟩(0 ≤ t ≤ 4π): z 軸の周りを2周し、1周につき π/2 上る。", facts: s => [['t', f(s.helix)], ['r(t)', v3(M.R(s.helix))]] },
  hShadow: { text: "各点を床に落とすと、らせんは円 x² + y² = 4 になる。失われた高さは t/4 である。", facts: s => [['shadow', `(${f(M.R(s.helix)[0])}, ${f(M.R(s.helix)[1])}, 0)`], ["失われた高さ", f(M.R(s.helix)[2])]] },
  hPoint: { text: "原点から描いた位置ベクトル r(t) の先端の点。", facts: s => [['|r(t)|', f(M.len(M.R(s.helix)), 3)], ['speed', `√65/4 ≈ ${f(M.SPEED, 3)}`]] },
  tCurve: { text: "らせんと、t = π/3 での点: (2 cos π/3, 2 sin π/3, π/12) = (1, √3, π/12)。", facts: () => [['r(π/3)', v3(M.R(M.TS), 3)]] },
  tSecant: { text: "r(t + h) への弦を h で割ったもの。h が小さくなると、接線に重なり、長さは速さに近づく。", facts: s => [['h', `${s.tangent}`], ['secant', v3(M.secant(M.TS, s.tangent), 3)], ['length', f(M.len(M.secant(M.TS, s.tangent)), 3)]] },
  tDeriv: { text: "微分 r′(π/3) = ⟨−√3, 1, 1/4⟩ を点から描いたものと、それを通る接線。", facts: () => [['r′(π/3)', v3(M.R1(M.TS), 3)], ['|r′|', f(M.SPEED, 4)], ['T', v3(M.Tv(M.TS), 3)]] },
  aCurve: { text: "らせんの1周、0 ≤ t ≤ 2π。速さが一定なので、長さは速さ × 時間である。", facts: () => [['length', `π√65/2 ≈ ${f(M.TURN, 4)}`], ["影の円", `4π ≈ ${f(4 * Math.PI, 4)}`]] },
  aChords: { text: "t について等間隔な点の間の直線の弦。どれも、またぐ弧より短いので、合計は下から長さに近づく。", facts: s => [['chords', `${s.arc}`], ['total', f(M.chordLen(s.arc), 4)], ["不足分", f(M.TURN - M.chordLen(s.arc), 4)]] },
  kCurve: { text: "らせんのどの点も他の点と同じなので、曲率はどこでも同じである。", facts: () => [['κ', `32/65 ≈ ${f(M.KAPPA, 4)}`], ["影の円の κ", '1/2']] },
  kCircle: { text: "接触円は T と N の平面にあり、半径は 1/κ で、中心は N に沿って 1/κ の距離にある。その点で、曲線の位置、向き、曲がり方に一致する。", facts: s => [['radius', f(M.RHO, 4)], ['center', v3(M.add(M.R(s.curv), M.mul(M.RHO, M.Nv(s.curv))))]] },
  kPoint: { text: "円が接する点。中心は z 軸を少し越えたところにあり、65/32 − 2 = 1/32 だけ外側である。", facts: s => [['r(t)', v3(M.R(s.curv))]] },
  fCurve: { text: "らせんと、いまの点に描いた枠。", facts: s => [['t', f(s.frame)]] },
  fT: { text: "単位接ベクトル T = r′/|r′|。どこでも同じ角度で上る。その z 成分はいつも 1/√65 ≈ 0.124。", facts: s => [['T', v3(M.Tv(s.frame), 3)]] },
  fN: { text: "主法線 N = T′/|T′|。曲率の中心を向く。らせんでは、水平に、軸へ真っすぐ向かう。", facts: s => [['N', v3(M.Nv(s.frame), 3)], ["T · N", '0']] },
  fB: { text: "従法線 B = T × N。曲がる平面に垂直。らせんでは、どの点でも同じだけ傾き、らせんとともに回る。", facts: s => [['B', v3(M.Bv(s.frame), 3)], ["鉛直からの角", `${f(Math.acos(8 / Math.sqrt(65)) * 180 / Math.PI, 1)}°`]] },
  mPath: { text: "ボールの経路。発射点を通り ⟨3, 2⟩ の向きの鉛直な平面内の放物線。その下の薄い線は影である。", facts: () => [['top', `${f(M.TTOP, 3)} s で ${f(M.ZTOP, 3)} m`], ['range', `${f(M.RANGE, 3)} m`]] },
  mBall: { text: "時刻 t でのボールと、一定の √13 ≈ 3.606 m/s で動く地面への影。", facts: s => [['t', `${f(s.motion)} s`], ['r', `${v3(M.P(s.motion))} m`]] },
  mVel: { text: "経路に接する速度。1 m/s あたり 0.25 m で描いた。変わるのは z 成分だけである。", facts: s => [['v', `${v3(M.PV(s.motion))} m/s`], ['speed', `${f(M.len(M.PV(s.motion)))} m/s`]] },
  mAcc: { text: "重力の加速度。どの瞬間も真下に 9.8 m/s² で、1 m/s² あたり 0.1 m で描いた。v に沿う成分が、上りではボールを減速させ、下りでは加速させる。", facts: s => [['a_T', `${f(M.aT(s.motion))} m/s²`], ['a_N', `${f(M.aN(s.motion))} m/s²`]] },
};
