// Chapter 3, page by page: drag. Pressure drag and skin friction; the boundary layer; laminar and turbulent friction;
// separation; streamlining; the drag crisis. Every number from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const e = (x, n = 2) => { const p = Math.floor(Math.log10(x)); return `${(x / 10 ** p).toFixed(n)} × 10<sup>${p}</sup>`; };
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const P = M.PLATE;

export const PAGES = [
  {
    kicker: "第3章", title: "抗力", sub: "圧力抗力と摩擦抗力",
    body: `
      <p class="lede">粘性のない理想流れでは、物体に抗力はまったく生じません。実際の空気はわずかに粘り気があり、その粘り気が二つの仕方で抗力を生みます。</p>
      <p><b>摩擦抗力</b>: 空気が表面にこすれます。<b>圧力抗力</b>(形状抗力とも言います): 流れが物体の後ろで剥がれて後流ができ、そこでは圧力が低いままなので、前から押す力と後ろから押す力がつり合いません。</p>
      <p>海面で ${P.V} m/s の風を受ける、同じ1 m四方の板(<i>q</i> = ${f(P.q, 1)} Pa):</p>
      <table class="data">
        <tr><th></th><th>おもな抗力</th><th>抗力</th></tr>
        <tr><td>正面向き</td><td>圧力、<i>C<sub>D</sub></i> ≈ ${P.CD_NORMAL}</td><td>${f(P.Dn, 1)} N</td></tr>
        <tr><td>縁向き</td><td>摩擦、両面</td><td>${f(P.Df, 3)} N</td></tr>
      </table>
      <p>縁向きでは約 ${Math.round(P.ratio / 10) * 10} 分の1になります。抗力は揚力と同じように、係数に動圧と面積をかけて表します。</p>
      <div class="eq">${tex(String.raw`D = q_\infty S\, C_D`)}</div>
      <p class="hintline">抗力の矢印: 正面向きは1 Nあたり8 cm、縁向きは見えるように、それを十倍に長くしています。</p>
`,
    cam: { target: at('kinds', 0.4, 1.5), az: -18, el: 12, dist: 16 }, lit: 'kinds', scene: 'kinds', look: {},
    fig: "正面向きと縁向きの同じ板",
  },
  {
    kicker: '3.1', title: "境界層", sub: "粘性のはたらく場所",
    body: `
      <p class="lede">表面に触れた空気は表面にくっつき、そこでの速さはゼロです(<b>すべりなし条件</b>)。少し離れると、空気は主流の速さで動いています。速さがゼロから増えていくこの薄い層が<b>境界層</b>で、摩擦のほとんどはこの中で起こります。</p>
      <p>平板では、前縁で厚さがゼロから始まり、下流に行くほど厚くなります。層流の厚さ(主流の速さの99%に達するところまで)は、ブラジウスによると次のようになります。</p>
      <div class="eq">${tex(String.raw`\delta \approx \frac{5.0\,x}{\sqrt{Re_x}}, \qquad Re_x = \frac{\rho V x}{\mu}`)}</div>
      <p>つまり厚さは √<i>x</i> に比例して増えます。1 mの板に沿って ${P.V} m/s で流れると、後縁でもわずか ${f(M.deltaLam(1) * 1000, 1)} mm です(<i>Re</i> = ${e(P.Re)})。図では40倍の厚さで描いています。</p>
      <p>境界層の外側の流れはほぼ理想流れで、だから前の章の非粘性の理論でも揚力が正しく求められました。層の内側では、壁面でのせん断応力 τ<sub><i>w</i></sub> = μ(∂<i>u</i>/∂<i>y</i>) が摩擦抗力になります。</p>
      <p class="hintline">青い矢印: それぞれの高さでの速さ。赤いプローブは動きながら δ を測ります。</p>
`,
    cam: { target: at('layer', 0, 1.0), az: -10, el: 8, dist: 13.5 }, lit: 'layer', scene: 'layer', look: {},
    fig: "平板に沿う境界層",
  },
  {
    kicker: '3.2', title: "層流と乱流", sub: "なめらかな層から渦へ",
    body: `
      <p class="lede">前縁の近くでは、境界層は<b>層流</b>です。空気がなめらかな層になって、重なり合ってすべります。さらに下流では小さな乱れが成長し、渦だらけの<b>乱流</b>になります。なめらかな板でこの変化、つまり<b>遷移</b>が起こるのは <i>Re<sub>x</sub></i> = ${e(M.RE_CRIT, 0)} のあたりです。表面が粗いときや、流れが乱れているときは、もっと早く起こります。</p>
      <p>乱流の境界層は厚く、その渦が速い空気を壁のほうへ運んでくるので、壁の近くの速度分布はふくらみ、摩擦も強くなります。長さ <i>L</i> の板全体での摩擦係数は次のとおりです。</p>
      <div class="eq">${tex(String.raw`C_f = \frac{1.328}{\sqrt{Re_L}}\ \ \text{laminar}, \qquad C_f \approx \frac{0.074}{Re_L^{1/5}}\ \ \text{turbulent}`)}</div>
      <p><i>Re<sub>L</sub></i> = 10⁶ のとき、層流は ${f(M.cfLam(1e6) * 1000, 2)} × 10⁻³、乱流は ${f(M.cfTurb(1e6) * 1000, 2)} × 10⁻³ で、${f(M.cfTurb(1e6) / M.cfLam(1e6), 1)} 倍になります。実際のなめらかな板は、遷移点までは層流、その先は乱流です(赤い点)。</p>
`,
    cam: { target: at('cf', 0.8, 2.0), az: -6, el: 5, dist: 21 }, lit: 'cf', scene: 'cf', look: {},
    fig: "レイノルズ数と摩擦係数",
  },
  {
    kicker: '3.3', title: "剥離", sub: "流れが剥がれるとき",
    body: `
      <p class="lede">物体の後ろ側では、圧力が再び上がります。これが<b>逆圧力勾配</b>です。主流にはそれを登るだけの運動量がありますが、境界層の奥にある遅い空気にはありません。その空気は止まって逆流し、流れは表面から<b>剥離</b>して、広く渦巻く後流ができます。</p>
      <p>理想流れ(左)では、円柱のまわりの圧力は <i>C<sub>p</sub></i> = 1 − 4 sin²θ で、前と後ろで同じなので力が打ち消し合い、<i>c<sub>d</sub></i> = 0 になります。</p>
      <p>ふつうのレイノルズ数での実際の流れ(右)では、境界層は θ = ${f(M.CYL.sep / Math.PI * 180, 0)}° あたりで剥離し、後ろ側全体が <i>C<sub>p</sub></i> ≈ ${f(M.CYL.cpBase, 1)} の後流の中に入ります。前は押し、後ろは引きます。この単純化した圧力を積分すると <i>c<sub>d</sub></i> = ${f(M.CD_REAL, 2)} となり、長い円柱の測定値 ≈ ${M.CD_CYL_MEASURED} に近い値です。</p>
      <div class="eq">${tex(String.raw`c_d = \tfrac12 \oint C_p \cos\theta\, d\theta`)}</div>
      <p>剥離は翼の失速の原因でもあります。失速角を超えると、境界層が上面から離れてしまうのです。</p>
`,
    cam: { target: at('separation', 0.6, 1.8), az: -4, el: 8, dist: 21 }, lit: 'separation', scene: 'separation', look: {},
    fig: "円柱まわりの理想流れと剥離した流れ",
  },
  {
    kicker: '3.4', title: "流線形にする", sub: "圧力を回復させる",
    body: `
      <p class="lede">圧力抗力をなくす方法は、長くゆるやかに細くなる尾部をつけることです。そうすると圧力がゆっくり上がるので、境界層はほぼ最後まで表面に付着し、後ろ側が前向きに押される力は、前側が後ろ向きに押される力とほとんど同じ大きさになります。</p>
      <p>その代わり表面積が増えて摩擦も増えますが、摩擦はずっと小さいものです。よく流線形にした支柱は、その太さの約十分の一の丸いワイヤーと同じ程度の抗力になります。初期の飛行機で支柱やワイヤーに整形覆いをつけたのも、翼型があの形をしているのも、そのためです。</p>
      <p>翼断面では、この二つをまとめて<b>形状抗力(プロファイル抗力)</b> <i>c<sub>d</sub></i> と呼びます。摩擦と、剥離による圧力抗力の合計です。実際の有限翼では、揚力がもう一つの抗力を生みます(第4章)。</p>
`,
    cam: { target: at('streamline', 0.4, 1.6), az: -6, el: 8, dist: 16 }, lit: 'streamline', scene: 'streamline', look: {},
    fig: "支柱とワイヤー、抗力はほぼ同じ",
  },
  {
    kicker: '3.5', title: "抗力危機", sub: "ゴルフボールにディンプルがある理由",
    body: `
      <p class="lede">なめらかな球の抗力係数は、広い範囲のレイノルズ数で ${f(M.cdSmooth(1e5), 2)} の近くにありますが、<i>Re</i> = 3 × 10⁵ のあたりで約四分の一に下がります。これが<b>抗力危機</b>です。</p>
      <p>それより下では、層流の境界層が球のいちばん太いところより手前で早く剥離し、広い後流ができます。それより上では、境界層が先に乱流になります。乱流の渦は壁に運動量を送り続けるので、境界層はいちばん太いところを過ぎても表面に付着します。後流は狭まり、摩擦は増えても圧力抗力は減ります。</p>
      <p>ディンプルは、境界層を早く乱流にします。直径 ${f(M.GOLF.d * 1000, 1)} mm のゴルフボールを ${M.GOLF.V} m/s で打ち出すと <i>Re</i> = ${e(M.GOLF.Re)} で、なめらかな球の危機よりは下、ディンプルつきのボールの危機よりは上にあります。そのため、ディンプルで抗力が約半分になり、ボールはずっと遠くまで飛びます。</p>
      <p class="hintline">曲線は測定された傾向を描いたスケッチで、データではありません。灰色の後流は、危機を過ぎると狭くなります。</p>
`,
    cam: { target: at('crisis', -0.4, 2.0), az: -6, el: 5, dist: 20 }, lit: 'crisis', scene: 'crisis', look: {},
    fig: "レイノルズ数と球の抗力",
  },
];

export const PLATES = {
  kinds: { text: `正面向きでは、空気は前に積み上がり(高圧)、後ろで渦を巻きます(低圧)。縁向きでは、二つの面に沿ってこすれるだけです。同じ板、同じ風でも、抗力は何百倍も違います。`,
    facts: () => [["5 m/s での q", `${f(P.q, 2)} Pa `], ["正面向き: C_D q S", `${P.CD_NORMAL} × ${f(P.q, 2)} × 1 = ${f(P.Dn, 1)} N`], ["縁向き: 2 C_f q S", `2 × ${f(M.cfLam(P.Re), 5)} × ${f(P.q, 2)} = ${f(P.Df, 3)} N`], ['Re_L', e(P.Re)]] },
  layer: { text: `それぞれの矢印の組は、一つの場所での速度分布です。壁ではゼロ、赤い縁では 5 m/s の全速度になります。壁の抗力がより多くの空気に広がっていくので、境界層は進むほど厚くなります。`,
    facts: s => { const x = M.probeX(s.c); return [["位置 x のプローブ", `${f(x, 2)} m`], ['Re_x', e(M.reOf(M.PLATE.V, x))], ["δ = 5.0x/√Re_x", `${f(M.deltaLam(x) * 1000, 2)} mm`], ["壁面せん断応力 τ_w", `${f(M.tauW(x), 4)} Pa `]]; } },
  cf: { text: `青い曲線は層流の平板、黒い曲線は前縁からずっと乱流の平板です。実際のなめらかな板は層流から始まり、遷移の後は乱流の曲線より 1700/Re だけ下を進みます。`,
    facts: s => { const Re = M.cfRe(s.c); return [['Re_L', e(Re)], ["層流 C_f", `${f(M.cfLam(Re) * 1000, 3)} × 10⁻³`], ["乱流 C_f", `${f(M.cfTurb(Re) * 1000, 3)} × 10⁻³`], ["なめらかな平板", `${f(M.cfPlate(Re) * 1000, 3)} × 10⁻³`]]; } },
  separation: { text: `矢印は各円柱のまわりの C_p を示し、吸引になっているところは赤です。左では、前後で鏡映対称なので抗力はありません。右では、後ろ半分がほぼ一様な吸引の後流の中にあり、円柱は下流へ引かれます。`,
    facts: () => [["理想 c_d", f(Math.abs(M.CD_IDEAL), 3)], ["剥離角", `${f(M.CYL.sep / Math.PI * 180, 0)}°`], ["背圧 C_p", f(M.CYL.cpBase, 1)], ["単純化した c_d", f(M.CD_REAL, 2)], ["測定値(長い円柱)", `≈ ${M.CD_CYL_MEASURED}`]] },
  streamline: { text: `支柱の空気は尾部をなめらかに、ほとんど乱れずに離れます。ワイヤーは小さくても、自分と同じ幅の後流ができます。赤い矢印は同じ長さで、抗力はほぼ同じです。`,
    facts: () => [['strut', "尾部近くまで付着、おもに摩擦"], ['wire', "剥離、おもに圧力抗力"], ["抗力が等しくなる太さの比", `約${M.STRUT.ratio} : 1`]] },
  crisis: { text: `抗力の矢印と後流は、なめらかな球の曲線に従います。危機を過ぎると乱流の境界層が後ろまで付着し、後流が縮んで、抗力は約四分の三減ります。`,
    facts: s => { const Re = M.crisisRe(s.c); return [["Re ", e(Re)], ["なめらか C_D(スケッチ)", f(M.cdSmooth(Re), 2)], ["ディンプルつき C_D(スケッチ)", f(M.cdDimpled(Re), 2)], ["ゴルフのドライブの Re", e(M.GOLF.Re)]]; } },
};
