// Chapter 2, page by page: water waves (linear wave theory). Text and charts on the left page; on the right, the
// camera, the lit thing and the scene. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample } from '../flow.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const W = M.SWELL, SH = M.SHALLOW, GR = M.GROUP, SO = M.SHOAL, TS = M.TSUNAMI;

export const PAGES = [
  {
    kicker: "第2章", title: "水面波", sub: "エネルギーは動き、水は留まる",
    body: `
      <p class="lede">うねりは大洋を横切りますが、その中の水は横切りません。各粒子は小さな輪を一周して元の場所に戻り、先へ進むのは<b>形</b>と<b>エネルギー</b>だけです。</p>
      <p>図は、周期 ${W.T} s、長さ ${W.H} m のうねりです。波頭は ${f(W.L, 0)} m 間隔で、${f(W.c, 1)} m/s で進みます。点はどれも水の粒子で、波1つにつき1回りします。赤い点は水面にあります。</p>
      <p>この章では<b>線形（エアリー）波理論</b>を使います。静かな水の上の、水面の傾きが小さい小さな波です。長い波が短い波を追い越す理由、津波がジェット機の速さで大洋を渡る理由、波が浜辺で急になって砕ける理由を説明します。</p>
      <p class="hintline">動きは実際の ${M.DRAW}× に拡大して描いています。</p>`,
    cam: cam('orbits', 23, { az: -12, el: 8 }), lit: 'swell', look: {}, scene: 'orbits',
    fig: "うねりの下を回る粒子",
  },
  {
    kicker: '2.1', title: "波を表す", sub: "高さ、長さ、周期、速さ",
    body: `
      <p class="lede">小さな波の水面は、進行するコサインです。</p>
      <div class="eq">${tex(String.raw`\eta(x, t) = \frac{H}{2}\cos(kx - \omega t), \qquad k = \frac{2\pi}{\lambda},\quad \omega = \frac{2\pi}{T}`)}</div>
      <p><b>波高</b> <i>H</i> は山から谷まで（${W.H} m）、<b>波長</b> λ は山から山まで（${f(W.L, 1)} m）、<b>周期</b> <i>T</i> は一点を波頭が通る間隔の時間（${W.T} s）です。波頭は1周期に1波長進むので、その速さ、<b>位相速度</b>（波速）は</p>
      <div class="eq">${tex(String.raw`c = \frac{\lambda}{T} = \frac{\omega}{k} = ${f(W.c, 1)}\text{ m/s}`)}</div>
      <p>ここでの「小さい」とは、<b>波形勾配</b> <i>H</i>/λ = ${f(W.steep, 3)} のことです。それが数パーセントの間は、線形理論が成り立ちます。</p>
      <p class="hintline">高さは長さの約 9× に拡大して描いています。</p>`,
    cam: cam('anatomy', 23, { az: -6, el: 5 }), lit: 'crest', look: {}, scene: 'anatomy',
    fig: "波高、波長、動く波頭",
  },
  {
    kicker: '2.2', title: "分散関係", sub: "長い波ほど速く進む",
    body: `
      <p class="lede">重力は持ち上がった波頭を引き下げ、水の慣性はそれを水平の位置の先まで運びます。この釣り合いを水面の条件として、下の流れのラプラス方程式を解くと、振動数が波数と水深 <i>h</i> に結びつきます。</p>
      <div class="eq">${tex(String.raw`\omega^2 = g k \tanh(kh)`)}</div>
      <p>したがって、速さ <i>c</i> = ω/<i>k</i> は波長に依存します。水面波は<b>分散性</b>です。二つの極限があります。</p>
      <div class="eq">${tex(String.raw`kh \gg 1:\; c = \sqrt{\frac{g\lambda}{2\pi}} \qquad\quad kh \ll 1:\; c = \sqrt{g h}`)}</div>
      <p>深水（<i>h</i> &gt; λ/2）では、底の影響を受けず、長い波ほど速く進みます。浅水（<i>h</i> &lt; λ/20）では、どの波も同じ √(<i>gh</i>) まで遅くなります。この図では <i>h</i> = ${M.DISP_H} m です。短い波は深水の曲線に沿い、長い波は ${f(M.cShallow(M.DISP_H))} m/s で頭打ちになります。ここに届く周期 ${W.T} s のうねりは、${f(M.DISP.swell)} m/s に遅くなり、${f(M.DISP.swellL, 1)} m に短くなっていますが、周期は変わりません。</p>`,
    cam: cam('disp', 25, { az: -6, el: 5, dx: 0.4 }), lit: 'disp', look: {}, scene: 'disp',
    fig: "水深 10 m での、波長に対する波の速さ",
  },
  {
    kicker: '2.3', title: "深水", sub: "深さとともに薄れる円",
    body: `
      <p class="lede">深水波の下では、各粒子は円を描いて動きます。水面での半径は <i>H</i>/2 = ${f(W.a, 1)} m、速さは ${tex.inline(String.raw`a\omega`)} = ${f(W.u)} m/s で、波頭の ${f(W.c, 1)} m/s よりずっと小さな値です。下へ行くほど円は指数関数的に小さくなります。</p>
      <div class="eq">${tex(String.raw`r(z) = \frac{H}{2}\,e^{kz} \qquad (z \le 0)`)}</div>
      <p>波長の半分の深さ（${f(W.L / 2, 0)} m）では、軌道は水面の <i>e</i><sup>−π</sup> = ${f(100 * W.half, 1)}% で、そこにいる潜水艦は嵐をほとんど感じません。「深い」が <i>h</i> &gt; λ/2 を意味するのもそのためで、底には届かないのです。</p>
      <p>深水では <i>c</i> = <i>gT</i>/2π、λ = <i>gT</i>²/2π なので、周期 ${W.T} s のうねりの長さは ${f(W.L, 0)} m です。浜辺で波の周期を測れば、波がどれだけ遠くから、どれだけの速さで来たかがわかります。</p>
      <div class="charts">${chart({ x0: 0, x1: 80, y0: 0, y1: 100, xlabel: "水面からの深さ (m)", ylabel: "軌道の大きさ、水面の値に対する %", label: "深さに対する軌道の大きさ：半波長の深さで4パーセントまで指数関数的に減る", h: 140,
        series: [{ pts: sample(d => 100 * M.decay(-d), 0, 80) }], marks: [[W.L / 2, 100 * W.half, 'λ/2', -10, -10]] })}</div>`,
    cam: cam('orbits', 20, { az: -4, el: 3 }), lit: 'decay', look: {}, scene: 'orbits',
    fig: "深さとともに縮む軌道",
  },
  {
    kicker: '2.4', title: "浅水と津波", sub: "どの波も √(gh)",
    body: `
      <p class="lede">波が水深よりずっと長いと、軌道は<b>だ円</b>に平たくなります。水は、底でも上面とほとんど同じだけ前後に揺れ、速さは波長に依存しなくなります。この水深 ${SH.h} m の大陸棚では、周期 ${SH.T} s の波の長さは ${f(SH.L, 0)} m（<i>h</i>/λ = ${f(SH.ratio, 3)}）で、${f(SH.c, 2)} m/s で進みます。√(<i>gh</i>) は ${f(SH.cs, 2)} m/s です。</p>
      <p><b>津波</b>は、地震が海底を持ち上げて起こり、波長が非常に長いことがあるので、深い大洋でさえ津波にとっては浅い水です。</p>
      <table class="data"><tr><th></th><th>水深</th><th><i>c</i> = √(<i>gh</i>)</th></tr>
        ${TS.map(t => `<tr><td>${t.where}</td><td>${t.h.toLocaleString('en-US')} m</td><td>${f(t.c, 0)} m/s = ${f(t.kmh, 0)} km/h</td></tr>`).join('')}</table>
      <p>浅い所に近づくと、旅客機の速さから走る速さにまで遅くなります。後ろが前に追いつき、波は短くなり、そのエネルギーは波の高さに積み上がります。</p>
      <p class="hintline">横方向の動きは実際の ${M.XDRAW}× に拡大して描いています。</p>`,
    cam: cam('shallow', 22, { az: -6, el: 4 }), lit: 'ellipses', look: {}, scene: 'shallow',
    fig: "浅い大陸棚の平たい軌道",
  },
  {
    kicker: '2.5', title: "群速度", sub: "エネルギーは自分の速さで進む",
    body: `
      <p class="lede">長さがわずかに違う二つの波を足すと、うなりが生じ、波頭は<b>包絡線</b>の下にまとまります。各波頭は位相速度で進みますが、包絡線とそのエネルギーは<b>群速度</b>で進みます。</p>
      <div class="eq">${tex(String.raw`c_g = \frac{d\omega}{dk} = \frac{c}{2}\left(1 + \frac{2kh}{\sinh 2kh}\right)`)}</div>
      <p>深水では <i>c</i><sub>g</sub> = <i>c</i>/2、浅水では <i>c</i><sub>g</sub> = <i>c</i> です。ここでは、長さ ${f(GR.L1, 1)} m と ${f(GR.L2, 1)} m の二つの深水波で、波頭は ${f(GR.c, 2)} m/s、包絡線は ${f(GR.cg, 2)} m/s で進みます。</p>
      <p>赤い波頭を追ってください。群の後ろで生まれ、真ん中を通るときに大きくなり、先頭で消えます。遠くの嵐のうねりは、こうした群（「セット」）として届き、そのエネルギーは <i>c</i> ではなく <i>c</i><sub>g</sub> で大洋を渡ってきました。</p>
      <p class="hintline">実際より ${GR.speed}× 速く表示。高さは縮尺どおりではありません。</p>`,
    cam: cam('group', 22, { az: -6, el: 4 }), lit: 'envelope', look: {}, scene: 'group',
    fig: "遅い包絡線の中を走る波頭",
  },
  {
    kicker: '2.6', title: "浅水変形と砕波", sub: "遅く、短く、高く、そして倒れる",
    body: `
      <p class="lede">岸に近づくと、波は周期を保ったまま遅くなるので、短くなります。この周期 ${SO.T} s の波は、水深 ${SO.h0} m では長さ ${f(SO.L0, 0)} m、砕ける所では ${f(SO.Lb, 0)} m です。エネルギーフラックス、つまり単位面積あたりのエネルギーに <i>c</i><sub>g</sub> をかけたものは行き場がないので、<i>c</i><sub>g</sub> が下がると高さが上がります。</p>
      <div class="eq">${tex(String.raw`H\sqrt{c_g} = \text{constant} \quad\Rightarrow\quad \frac{H}{H_0} = \sqrt{\frac{c_{g0}}{c_g}}`)}</div>
      <p>波は、波頭を支えきれなくなると砕けます。浅水では <i>H</i> ≈ ${SO.gamma}<i>h</i>（マッコーワンの限界）のとき、深水では波形勾配が約 1/7 を超えたときです。この ${SO.H0} m の波は ${f(SO.Hb)} m まで高くなり、水深 ${f(SO.hb)} m、海岸線から ${f(SO.len - SO.xb, 0)} m の所で砕けます。</p>
      <div class="charts">${chart({ x0: 0, x1: SO.h0, y0: 0, y1: 2, xlabel: "深さ h (m)", ylabel: "波高 H (m)", label: "浅水変形中の水深に対する波高と、砕波線 H = 0.78h", h: 140, xlabels: [0, SO.h0],
        series: [{ pts: sample(h => M.heightAt(h), SO.hb, SO.h0) }, { cls: 'trend', pts: [[0, 0], [2 / SO.gamma, 2]], tag: [1.5, SO.gamma * 1.5, "H = 0.78h"] }], marks: [[SO.hb, SO.Hb, 'breaks', 8, 4]] })}</div>`,
    cam: cam('shoal', 22, { az: -8, el: 4 }), lit: 'break', look: {}, scene: 'shoal',
    fig: "浜辺で浅水変形し砕ける波",
  },
];

export const PLATES = {
  swell: { text: `各粒子は波の1周期に1回、輪を一周します。その速さは波頭よりずっと小さく、形は先へ進み、水は進みません。`,
    facts: () => [['T', `${W.T} s`], ["λ = gT²/2π", `${f(W.L, 1)} m`], ["c = λ/T", `${f(W.c, 2)} m/s`], ["軌道速度 aω", `${f(W.u, 2)} m/s`]] },
  decay: { text: `軌道は、深さ λ/2π ごとに e 分の1に縮みます（ここでは ${f(1 / W.k, 1)} m）。`,
    facts: () => [['k', `${f(W.k, 4)} 1/m`], ["8 m のとき", `${f(100 * M.decay(-8), 1)}%`], ["28 m のとき", `${f(100 * M.decay(-28), 1)}%`], ["λ/2 のとき", `${f(100 * W.half, 1)}%`]] },
  anatomy: { text: `小さな波の水面：右へ動くコサイン。`,
    facts: () => [['H', `${W.H} m`], ['λ', `${f(W.L, 1)} m`], ['T', `${W.T} s`], ['H/λ', f(W.steep, 4)]] },
  crest: { text: `波頭は1周期で1波長進みます。`,
    facts: () => [["k = 2π/λ", `${f(W.k, 4)} 1/m`], ["ω = 2π/T", `${f(W.w, 4)} 1/s`], ["c = ω/k", `${f(W.c, 2)} m/s`]] },
  disp: { text: `波長ごとに固有の速さがあります。水深 10 m では、短い波は底を感じず深水の曲線に沿い、長い波は √(gh) に押さえられます。`,
    facts: () => [['h', `${M.DISP_H} m`], ["λ = 20 m", `${f(M.cOfLambda(20, M.DISP_H), 2)} m/s`], ["λ = 100 m", `${f(M.cOfLambda(100, M.DISP_H), 2)} m/s`], ["λ = 300 m", `${f(M.cOfLambda(300, M.DISP_H), 2)} m/s`], ['√(gh)', `${f(M.cShallow(M.DISP_H), 2)} m/s`]] },
  limits: { text: `深水の線は √λ に従って限りなく上がり、浅水の線は水平です。本当の曲線は前者から離れ、後者に合流します。`,
    facts: () => [["深水、λ = 20 m", `${f(M.cDeep(20), 2)} m/s`], ["浅水、h = 10 m", `${f(M.cShallow(M.DISP_H), 2)} m/s`]] },
  shallow: { text: `浅い大陸棚の長い波：速さは水深だけで決まります。`,
    facts: () => [['h', `${SH.h} m`], ['T', `${SH.T} s`], ['λ', `${f(SH.L, 1)} m`], ['c', `${f(SH.c, 2)} m/s`], ['√(gh)', `${f(SH.cs, 2)} m/s`]] },
  ellipses: { text: `底の近くでは鉛直の動きはなくなります（水は床を通れません）が、横への振れは上面とほとんど同じ大きさです。`,
    facts: () => [0.4, 3.4].flatMap(z => { const [A, Bv] = M.ellipse(z); return [[`底から ${f(z, 1)} m 上：横方向`, `${f(A, 2)} m`], [`底から ${f(z, 1)} m 上：上下方向`, `${f(Bv, 3)} m`]]; }) },
  group: { text: `長さがほぼ等しい二つの波の和：波頭がそろう所では和が高く、半拍後には打ち消し合います。`,
    facts: () => [["λ₁、λ₂", `${f(GR.L1, 1)} m、${f(GR.L2, 1)} m`], ["1つ目のグループ", `長さ ${f(GR.packet, 0)} m`], ["波頭 c", `${f(GR.c, 2)} m/s`]] },
  envelope: { text: `包絡線は、二つの波の間のゆっくりしたうなりです。Δω/Δk、つまり群速度で進みます。`,
    facts: () => [['Δω/Δk', `${f(GR.cg, 2)} m/s`], ["c_g / c", f(GR.cg / GR.c, 3)]] },
  beach: { text: `水が浅くなると波は遅く短くなり、同じエネルギーフラックスを運ぶために高さが増します。`,
    facts: () => [["沖：h、H、λ", `${SO.h0} m、${SO.H0} m、${f(SO.L0, 1)} m`], ["砕波点：h、H、λ", `${f(SO.hb, 2)} m、${f(SO.Hb, 2)} m、${f(SO.Lb, 1)} m`]] },
  break: { text: `この線を過ぎると、波頭は下の水より先に進んで、崩れ波や巻き波になります。砕けた波は段波として岸へ走り、その高さは 0.78h 付近に保たれます。`,
    facts: () => [["砕波時の H / h", f(SO.Hb / SO.hb, 3)], ["岸からの距離", `${f(SO.len - SO.xb, 1)} m`]] },
};
