// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const SG_CAM = { target: [ST.sg - 1.0, 0.1, 0], az: 10, el: 10, dist: 42 };

export const PAGES = [
  {
    kicker: "第7章", title: "スピンと量子もつれ", sub: "回転のない角運動量と、信号のない相関",
    body: `
      <p class="lede">1922年、オットー・シュテルンとヴァルター・ゲルラッハは、下から上へ向かって磁場が強くなる磁石の中に銀原子を通しました。あらゆる傾きの小さな磁針なら、線状に広がるはずです。ところが原子は2か所に着き、その間にはまったく着きませんでした。</p>
      <p>この2か所は電子の<b>スピン</b>によるものです。何かが回転しているわけではない角運動量で、どの軸に沿っても +ħ/2 か −ħ/2 のどちらかしかとりません。たった2つの数で記述でき、最も単純な量子系であり、<b>量子ビット</b>です。</p>
      <p>この章は、シュテルン・ゲルラッハの実験から、その数学(スピノル、パウリ行列、ブロッホ球)、磁場の中でのふるまい、粒子が同一のときに起こること(排他原理)、そして1つの状態を共有する2つのスピン、つまり<b>量子もつれ</b>と、局所的な理論ではそれを再現できないというベルの証明までをたどります。</p>`,
    cam: SG_CAM, lit: 'spots', look: {}, scene: 'sg',
    fig: "広がりではなく、2つの点",
  },
  {
    kicker: '7.1', title: "シュテルン・ゲルラッハの実験", sub: "上向きか下向きしかない磁気モーメント",
    body: `
      <p class="lede">高さとともに変化する磁場の中の磁気モーメント μ は、勾配に沿った力を受けます。</p>
      <div class="eq">${tex(String.raw`F_z = \mu_z\,\frac{\partial B_z}{\partial z}`)}</div>
      <p>銀原子は47個の電子をもち、46個は対をつくり、最後の1個は s 状態(ℓ = 0)にあるので、原子のモーメントはその電子のスピンのモーメント μ<sub><i>z</i></sub> = ±μ<sub>B</sub> です。ここで μ<sub>B</sub> = <i>e</i>ħ/2<i>m</i><sub>e</sub> = ${(M.MU_B_J * 1e24).toFixed(3)} × 10<sup>−24</sup> J/T は<b>ボーア磁子</b>です。</p>
      <p><b>例。</b>勾配 10 T/cm(${M.AG.G} T/m)、原子の速さ ${M.AG.v} m/s、磁石の長さ ${M.AG.L * 100} cm とします。力は μ<sub>B</sub> × ${M.AG.G} = ${(M.SG_F * 1e21).toFixed(2)} × 10<sup>−21</sup> N です。銀原子(108 u = ${(M.AG.m * 1e25).toFixed(2)} × 10<sup>−25</sup> kg)は ${(M.SG_A / 1e4).toFixed(2)} × 10<sup>4</sup> m/s<sup>2</sup> で、<i>t</i> = ${(M.SG_T * 1e6).toFixed(0)} μs の間加速されます。</p>
      <div class="eq">${tex(String.raw`z = \tfrac12 a t^2 = \tfrac12\,(${(M.SG_A / 1e4).toFixed(2)}\times10^{4})(${(M.SG_T * 1e6).toFixed(0)}\times10^{-6})^2 = ${(M.SG_Z * 1e3).toFixed(3)}\ \text{mm}`)}</div>
      <p>それぞれの向きに、約 1/4 mm 離れた2つの点ができます。実験がとても難しかったのはこのためです。(図ではこの分裂を誇張しています。)</p>
      <p>シュテルンとゲルラッハは、この結果をボーアの軌道の「空間量子化」の証明と考えました。正しい解釈は1925年に、サミュエル・ゴーズミットとジョージ・ウーレンベックが、電子そのものが角運動量 ħ/2 をもつと提案したときに出ました。これが<b>スピン</b>で、量子数は <i>s</i> = ½ なので、<i>S<sub>z</sub></i> = <i>m<sub>s</sub></i>ħ、<i>m<sub>s</sub></i> = ±½、|<b>S</b>| = √(<i>s</i>(<i>s</i> + 1)) ħ = (√3/2)ħ です。</p>`,
    cam: SG_CAM, lit: 'atoms', look: {}, scene: 'sg',
    fig: "上向きか下向き。その中間はない",
  },
  {
    kicker: '7.2', title: "スピノルとパウリ行列", sub: "スピンを表す2つの数",
    body: `
      <p class="lede">スピン ½ の状態は<b>スピノル</b>で、<i>z</i> 軸に沿った上向きと下向きに対する2つの複素振幅です。</p>
      <div class="eq">${tex(String.raw`\chi = a\,|{\uparrow}\rangle + b\,|{\downarrow}\rangle = \begin{pmatrix} a \\ b \end{pmatrix}, \qquad |a|^2 + |b|^2 = 1`)}</div>
      <p>スピンの成分は <b>S</b> = (ħ/2)<b>σ</b> で、ヴォルフガング・パウリの行列(1927年)を使います。</p>
      <div class="eq">${tex(String.raw`\sigma_x = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}, \quad \sigma_y = \begin{pmatrix} 0 & -i \\ i & 0 \end{pmatrix}, \quad \sigma_z = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}`)}</div>
      <p>どれも固有値は ±1 なので、どの成分を測っても ±ħ/2 が得られます。それらは交換しない([<i>S<sub>x</sub></i>, <i>S<sub>y</sub></i>] = <i>i</i>ħ<i>S<sub>z</sub></i>)ので、<i>S<sub>x</sub></i> と <i>S<sub>z</sub></i> が同時に確定しているスピンはありません。<i>S<sub>x</sub></i> の固有状態は次のとおりです。</p>
      <div class="eq">${tex(String.raw`|{\pm x}\rangle = \frac{1}{\sqrt2}\big(|{\uparrow}\rangle \pm |{\downarrow}\rangle\big), \qquad |\langle{\pm x}|{\uparrow}\rangle|^2 = \frac12`)}</div>
      <p>図では3つの磁石をつなげています。最初の磁石は <i>z</i> に沿った上向きのスピンだけを通します(原子の半分)。2つ目は <i>x</i> に沿って、それを 50/50 に分け、+<i>x</i> だけを通します(1/4)。もし原子がまだ <i>z</i> に沿って上向きだったことを「覚えて」いるなら、3つ目の磁石はすべてを上向きにするはずです。ところが再び均等に分け、それぞれ 1/8 になります。<i>S<sub>x</sub></i> を測ると <i>S<sub>z</sub></i> の値が消えてしまうのです。交換子が示すとおりです。</p>`,
    cam: { target: [ST.seq + 0.7, 0, 0], az: 8, el: 10, dist: 46 }, lit: 'seqatoms', look: {}, scene: 'seq',
    fig: "x を測ると z が消える",
  },
  {
    kicker: '7.3', title: "磁場の中のスピン", sub: "ブロッホ球とラーモア歳差運動",
    body: `
      <p class="lede">全体の位相を除いて、すべてのスピノルは2つの角度で書けます。</p>
      <div class="eq">${tex(String.raw`\chi = \cos\frac{\theta}{2}\,|{\uparrow}\rangle + e^{i\phi}\sin\frac{\theta}{2}\,|{\downarrow}\rangle`)}</div>
      <p>したがって、すべての状態は球、つまり<b>ブロッホ球</b>の上の点であり、方向 (θ, φ) に沿って上向きのスピンです。<i>z</i> に沿った上向きと下向きは反対の極で、±<i>x</i> は赤道上にあります。図のスピンは θ = ${M.BLOCH.th}° 傾いているので、<i>z</i> に沿った測定で上向きが得られる確率は cos<sup>2</sup>30° = ${M.P_UP.toFixed(2)} です。</p>
      <p><i>z</i> 軸に沿った磁場 <b>B</b> の中では、エネルギーは <i>H</i> = −γ<b>B</b>·<b>S</b> で、スピンは<b>歳差運動</b>をします。θ は一定のまま φ が一定の割合で回り、その振動数はラーモア振動数です。</p>
      <div class="eq">${tex(String.raw`\omega = \gamma B, \qquad \frac{\gamma_e}{2\pi} = ${(M.F_E / 1e9).toFixed(1)}\ \text{GHz/T}, \qquad \frac{\gamma_p}{2\pi} = ${(M.F_P / 1e6).toFixed(2)}\ \text{MHz/T}`)}</div>
      <p>電子でも陽子でも同じ形です(大きさについて。電子は逆向きに回ります)。上向きと下向きの確率は変わらず、その間の位相だけが変わります。これが磁気共鳴です。病院の 1.5 T の MRI は水の中の陽子を ${(M.MRI[0] / 1e6).toFixed(1)} MHz で駆動し、3 T では ${(M.MRI[1] / 1e6).toFixed(1)} MHz です。</p>
      <p>360° 回すと、χ は −χ になります。スピノルが元に戻るには 720° 必要です。この符号は1個のスピンでは見えませんが、干渉には現れ、1975年に中性子で測定されました。</p>`,
    cam: { target: [ST.bloch - 0.4, 0, 0], az: 20, el: 14, dist: 22 }, lit: 'spin', look: {}, scene: 'bloch',
    fig: "B のまわりで歳差運動するスピン",
  },
  {
    kicker: '7.4', title: "2つのスピンと同種粒子", sub: "一重項、三重項、排他原理",
    body: `
      <p class="lede">スピン ½ の粒子2個には4つの状態があります。合成すると、入れ替えに対して対称な全スピン <i>S</i> = 1 の<b>三重項</b>と、反対称な <i>S</i> = 0 の<b>一重項</b>になります。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} S = 1&: \quad |{\uparrow\uparrow}\rangle, \quad \tfrac{1}{\sqrt2}\big(|{\uparrow\downarrow}\rangle + |{\downarrow\uparrow}\rangle\big), \quad |{\downarrow\downarrow}\rangle \\ S = 0&: \quad \tfrac{1}{\sqrt2}\big(|{\uparrow\downarrow}\rangle - |{\downarrow\uparrow}\rangle\big)\end{aligned}`)}</div>
      <p>同種の粒子は、原理的にも区別できないので、入れ替えで状態が変わるのは符号だけです。スピンが整数の粒子(光子、ヘリウム4の原子)は<b>ボース粒子</b>で、対称です。スピンが半整数の粒子(電子、陽子、中性子)は<b>フェルミ粒子</b>で、反対称です。箱の中の2粒子で、一方が状態 1、もう一方が状態 2 にあるとき、</p>
      <div class="eq">${tex(String.raw`\psi_\pm(x_1, x_2) = \frac{1}{\sqrt2}\big[\phi_1(x_1)\phi_2(x_2) \pm \phi_2(x_1)\phi_1(x_2)\big]`)}</div>
      <p>反対称のほうは、<i>x</i><sub>1</sub> = <i>x</i><sub>2</sub> となるところ(図の対角線)ではどこでも 0 になります。フェルミ粒子は、同じスピン状態では同じ場所に見つかることはなく、2つが同じ状態にあれば ψ は完全に消えます。これが<b>パウリの排他原理</b>(1925年)で、周期表をつくり、物質が潰れないようにしています。ボース粒子はその逆で、集まります。</p>
      <p><b>例。</b>2つとも箱の左半分にいる確率は、区別できる粒子では 1/4 です。重なり ∫<sub>0</sub><sup><i>L</i>/2</sup>φ<sub>1</sub>φ<sub>2</sub> <i>dx</i> = 4/3π = ${M.OVL.toFixed(3)} を使うと、ボース粒子では 1/4 + ${(M.OVL ** 2).toFixed(3)} = ${M.BOTH_LEFT.bose.toFixed(3)}、同じスピンのフェルミ粒子では 1/4 − ${(M.OVL ** 2).toFixed(3)} = ${M.BOTH_LEFT.fermi.toFixed(3)} となります。力がまったくないのに、実効的な引力と斥力が生じるのです。</p>`,
    cam: { target: [ST.pair, -0.6, 0], az: 0, el: 32, dist: 30 }, lit: 'fermi', look: {}, scene: 'pair',
    fig: "フェルミ粒子は対角線を避ける",
  },
  {
    kicker: '7.5', title: "量子もつれとベルの定理", sub: "どの局所理論にも再現できない相関",
    body: `
      <p class="lede">一重項の2つのスピンを、反対の向きに送り出します。どちらにも固有のスピンの向きはなく、状態をもつのは対だけです。同じ軸に沿って測ると、2つは必ず食い違います。角度 θ だけ離して測ると、</p>
      <div class="eq">${tex(String.raw`E(\theta) = P_{\text{same}} - P_{\text{opposite}} = -\cos\theta`)}</div>
      <p>それぞれの人が単独で見るのは、相手が何をしても、ランダムな 50/50 の列です。したがって、メッセージは送れません。ところが、あとで記録を比べると、相関があります。アインシュタイン、ポドルスキー、ローゼン(1935年)は、結果は理論に含まれない「隠れた変数」によってあらかじめ決まっているはずだと論じました。</p>
      <p>ジョン・ベル(1964年)は、これが検証できることを示しました。局所的な隠れた変数の理論はどれも、両側に2つずつの設定について、<b>CHSH 不等式</b>(1969年)に従います。</p>
      <div class="eq">${tex(String.raw`S = \big|E(a, b) - E(a, b') + E(a', b) + E(a', b')\big| \le 2`)}</div>
      <p>量子力学では、<i>a</i> = 0°、<i>a</i>′ = 90°、<i>b</i> = 45°、<i>b</i>′ = 135° のとき、大きさ 1/√2 の4つの相関が得られ、</p>
      <div class="eq">${tex(String.raw`S = 4 \times \tfrac{1}{\sqrt2} = 2\sqrt2 = ${M.S_Q.toFixed(3)} > 2`)}</div>
      <p>図では、赤い曲線は、単純な局所モデルが最もよく到達できる値(青の直線)から、0°、90°、180° 以外のあらゆる場所で離れています。実験は量子力学を支持しています。フリードマンとクラウザー(1972年)、アラン・アスペのグループ(1982年。光子が飛んでいる間に設定を切り替えた)、そして2015年には、抜け穴のない3つの検証(デルフト、ウィーン、NIST)です。アスペ、ジョン・クラウザー、アントン・ツァイリンガーは2022年のノーベル賞を共同受賞しました。(光子では角度が半分になり、22.5° 離れた偏光板が 45° の役割を果たします。)</p>`,
    cam: { target: [ST.bell, 0.4, 0], az: 0, el: 6, dist: 28 }, lit: 'equantum', look: {}, scene: 'bell',
    fig: "量子論は、どの局所モデルも上回る",
  },
];

export const PLATES = {
  oven: { text: "銀の熱いオーブンと、原子を細いビームにするスリット。", facts: () => [['atom', "銀、108 u"]] },
  magnet: { text: "溝のある極の上に置かれた鋭い極。鋭い縁の近くで磁場がはるかに強く、高さとともに変化する。", facts: () => [["勾配(例)", "10 T/cm"]] },
  screen: { text: "原子が着くガラス板。", facts: () => [] },
  classical: { text: "古典物理学の予測。あらゆる傾きのモーメントが、上から下まであらゆる大きさだけ偏向される。", facts: () => [] },
  atoms: { text: "飛んでいる銀原子。どれも同じ大きさだけ、ランダムに上か下に押される。", facts: s => [['launched', `${M.sgCount(s.c)}`], ['force', `${(M.SG_F * 1e21).toFixed(2)} × 10⁻²¹ N`]] },
  spots: { text: "原子が着く場所。スピン上向きとスピン下向きの2か所で、それぞれ原子の半分。", facts: () => [["Sz", '±ħ/2'], ["分裂(例)", `${(2 * M.SG_Z * 1e3).toFixed(2)} mm`]] },
  boxes: { text: "3つのシュテルン・ゲルラッハ磁石。z に沿ったもの、x に沿ったもの、もう一度 z に沿ったもの。", facts: () => [] },
  blocks: { text: "ビームの遮蔽。最初の磁石の下向きのビームと、2つ目の −x のビームは捨てられる。", facts: () => [] },
  detectors: { text: "最後の磁石の後ろのカウンター。z に沿った上向きと下向きで、等しい。", facts: () => [['each', "原子の ⅛"]] },
  beams: { text: "原子が捨てられるにつれて細くなるビーム。1、½、¼、そして ⅛ と ⅛。", facts: () => [["z のあと", '½'], ["x のあと", '¼'], ["z のあと", '⅛ + ⅛']] },
  seqatoms: { text: "原子。z に沿って上向きで、次に +x だったものは、最後の磁石を出るとき、z に沿って上向きか下向きかがランダムになる。", facts: () => [["最後での P(上向き)", '0.5']] },
  sphere: { text: "ブロッホ球。各点は「その方向に沿ってスピン上向き」という状態。向かい合う点は反対のスピン。", facts: () => [] },
  bfield: { text: "z 軸に沿った磁場。", facts: () => [['electron', `${(M.F_E / 1e9).toFixed(1)} GHz/T`], ['proton', `${(M.F_P / 1e6).toFixed(2)} MHz/T`]] },
  trace: { text: "スピンの軌跡。傾きが一定の円。回っても上向きと下向きの確率は変わらない。", facts: () => [['θ', `${M.BLOCH.th}°`]] },
  spin: { text: "球上でのスピンの向き。ラーモア振動数で B のまわりを歳差運動する。", facts: s => [['θ', `${M.BLOCH.th}°`], ['φ', `${(M.blochPhi(s.c) * 180 / Math.PI).toFixed(0)}°`], ['P(up)', M.P_UP.toFixed(2)]] },
  bose: { text: "対称な状態で、2つが x₁ と x₂ に見つかる確率。2つが一緒にいる対角線に沿って最も高い。", facts: () => [["両方とも左半分", M.BOTH_LEFT.bose.toFixed(3)]] },
  fermi: { text: "反対称な状態での同じ図。対角線に沿ってすべて 0。同じスピンの同種のフェルミ粒子は、決して同じ場所にいない。", facts: () => [["両方とも左半分", M.BOTH_LEFT.fermi.toFixed(3)]] },
  diag: { text: "直線 x₁ = x₂ と、それぞれの面でその上を滑る点。", facts: s => { const x = M.pairS(s.c); return [['x', `${x.toFixed(2)} L`], ['bosons', M.pairD(x, x, 1).toFixed(2)], ['fermions', M.pairD(x, x, -1).toFixed(2)]]; } },
  source: { text: "一重項状態にあるスピン対の源。全スピンが 0 なので、共通のどの軸に沿っても反対になる。", facts: () => [] },
  alice: { text: "アリスの検出器。z に沿って固定。彼女の結果だけを見ると、ランダムな 50/50 の列。", facts: () => [['a', '0°']] },
  bob: { text: "ボブの検出器。0° から 180° まで振って戻る。彼の結果だけを見ても 50/50。", facts: s => [['b', `${M.bobDeg(s.c).toFixed(0)}°`]] },
  pairs: { text: "1回に1対。各結果(赤の +、青の −)はランダムで、比べると sin²(θ/2) の確率で一致する。", facts: s => { const d = M.bobDeg(s.c); return [['P(same)', (Math.sin(d * Math.PI / 360) ** 2).toFixed(2)]]; } },
  equantum: { text: "量子の相関 E(θ) = −cos θ。現在の角度を印で示している。", facts: s => { const d = M.bobDeg(s.c); return [['θ', `${d.toFixed(0)}°`], ['E', M.E_Q(d).toFixed(3)], ["CHSH の S", M.S_Q.toFixed(3)]]; } },
  elocal: { text: "各粒子が指示書をもつ単純な局所モデルは、直線になる。ベルの定理は、どの局所モデルも 2√2 に達しえないことを示す。", facts: s => { const d = M.bobDeg(s.c); return [['E', M.E_LHV(d).toFixed(3)], ["CHSH の限界", '2']] } },
};
