// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const Y = M.YOUNG;
const pct = x => `${(x * 100).toFixed(2)}%`;

export const PAGES = [
  {
    kicker: "第5章", title: "干渉", sub: "2つの波、縞、薄膜",
    body: `
      <p class="lede">1本のレーザーを2つの細いスリットに通すと、その先のスクリーン上の光は、2本の明るい線ではなく、明暗の縞の列になります。2つのスリットからの波が同じ位相で届くところでは強め合い、半波長ずれて届くところでは打ち消し合います。</p>
      <p>図では、波頭が各スリットから半円状に広がり、一方は赤、もう一方は青で示されています。スクリーン上を点が動き、2つの行路の長さが比べられます。波長の整数倍だけ違うところは明るく、その中間は暗くなります。</p>
      <p>光線ではこれを説明できません。光を波として扱う必要があります。この章では、波がいつ強め合い、打ち消し合うかを示し、その1つの規則を、ヤングのスリット、薄膜とコーティング、マイケルソン干渉計、ニュートンリングへとたどります。</p>
    `,
    cam: { target: [ST.young + 5, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'paths', look: {}, scene: 'young',
    fig: "2つのスリット",
  },
  {
    kicker: '5.1', title: "重ね合わせとコヒーレンス", sub: "波は足し合わさるが、強度は足し合わさるとは限らない",
    body: `
      <p class="lede">2つの光の波が重なるところでは、電場が足し合わされます。これが<b>重ね合わせの原理</b>で、マクスウェルの方程式が線形であることから成り立ちます。</p>
      <p>振幅 <i>A</i> が等しく、周波数も同じで、位相 δ だけずれた2つの波は、足し合わさって振幅 2<i>A</i>|cos(δ/2)| の波になります。強度は振幅の2乗に比例するので、次のようになります。</p>
      <div class="eq">${tex(String.raw`I = 4 I_0 \cos^2\frac{\delta}{2}`)}</div>
      <p>ここで <i>I</i><sub>0</sub> は波が1つだけのときの強度です。位相がそろっているとき(δ = 0, 2π, …)、強度は 2<i>I</i><sub>0</sub> ではなく 4<i>I</i><sub>0</sub> になります。これが<b>強め合う</b>干渉です。半周期ずれると(δ = π, 3π, …)ゼロになります。これが<b>弱め合う</b>干渉です。エネルギーは失われるのではなく、移動します。δ について平均すると、強度は 2<i>I</i><sub>0</sub> です。図では、δ が1周し、和は大きくなったり消えたりします。</p>
      <p>2つの波の行路差 Δ は、次の位相差を生みます。</p>
      <div class="eq">${tex(String.raw`\delta = 2\pi\,\frac{\Delta}{\lambda}`)}</div>
      <p>したがって、明るくなるには Δ = <i>m</i>λ、暗くなるには Δ = (<i>m</i> + ½)λ が必要です。これが現れるのは、波の間の位相が一定に保たれる場合だけで、波は<b>コヒーレント</b>(可干渉)でなければなりません。別々の2つのランプはそうではありません。位相が1ナノ秒の間に何度もふらつき、縞は洗い流されます。干渉の実験では、1本のビームを2つに分けます。それでも行路差は、光の<b>可干渉距離</b>の範囲に収まっていなければなりません。白色光ではおよそ1マイクロメートルで、石けん膜が薄いときにだけ色を示すのはこのためです。安定化されたレーザーでは数百メートルにもなります。</p>
    `,
    cam: { target: [ST.superpose + 6, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'sum', look: {}, scene: 'superpose',
    fig: "2つの波とその和",
  },
  {
    kicker: '5.2', title: "ヤングの二重スリット", sub: "行路が波長の整数倍だけ違うところが明るい",
    body: `
      <p class="lede">1800年代の初めのトーマス・ヤングの実験は、光が波であることの、最初の説得力のある証拠でした。1つの光源からの光が、間隔 <i>d</i> の2つのスリットを通ります。2つのスリットは、2つのコヒーレントな光源としてはたらきます。</p>
      <p>遠くのスクリーン上の、角度 θ の点に対して、一方のスリットからの行路は <i>d</i> sin θ だけ長くなります。明線と暗線は次の位置にできます。</p>
      <div class="eq">${tex(String.raw`d\sin\theta = m\lambda \ \ \text{(bright)}, \qquad d\sin\theta = \left(m + \tfrac{1}{2}\right)\lambda \ \ \text{(dark)}`)}</div>
      <p>距離 <i>L</i> のスクリーンでは、小さい角度(sin θ ≈ tan θ = <i>y</i>/<i>L</i>)で、明線は等間隔に並びます。</p>
      <div class="eq">${tex(String.raw`\Delta y = \frac{\lambda L}{d}`)}</div>
      <p>ヘリウムネオンレーザー(λ = ${Y.lam} nm)を ${Y.d} mm 間隔のスリットに通し、${Y.L.toFixed(2)} m 先のスクリーンに当てると、縞の間隔は ${M.Y_DY.toFixed(2)} mm になります。最初の明線は中心からわずか ${M.Y_TH1.toFixed(3)}° のところにあります。Δ<i>y</i>、<i>L</i>、<i>d</i> を測れば λ がわかります。ヤングが最初に光の波長を求めたのはこの方法です。</p>
      <p>波長を単位として描いた図では、スリットは ${M.YF.d}λ 間隔、スクリーンは ${M.YF.L}λ 先にあり、縞の間隔はおよそ ${M.YF_DY}λ です。スクリーンの横の曲線は強度で、cos²(πΔ/λ) です。(実際のスリットには幅もあり、それが外側の縞を暗くすることは第6章で示します。)</p>
    `,
    cam: { target: [ST.young + 5, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'screen', look: {}, scene: 'young',
    fig: "ヤングの二重スリット",
  },
  {
    kicker: '5.3', title: "薄膜", sub: "シャボン玉とコーティングされたレンズ",
    body: `
      <p class="lede">薄膜は、その両方の表面から光を反射します。2つの反射は重なり、膜の厚さがその間の行路を決めます。</p>
      <p>2番目の反射は、屈折率 <i>n</i> の膜の中を 2<i>t</i> だけ余分に進むので、光路の差は 2<i>nt</i> です(ほぼ垂直入射のとき)。もう1つ規則があります。屈折率が<b>大きい</b>媒質での反射では、波の位相が π(半波長)反転し、屈折率が小さい媒質での反射では反転しません。</p>
      <p>ガラス(<i>n</i> = ${M.N_GLASS})の上の MgF<sub>2</sub>(<i>n</i> = ${M.N_MGF2})の<b>反射防止コーティング</b>では、どちらの反射も屈折率が大きい側での反射なので、どちらも反転し、2<i>nt</i> だけが効きます。2<i>nt</i> = λ/2 のとき、2つは打ち消し合います。これが 1/4 波長の層です。</p>
      <div class="eq">${tex(String.raw`t = \frac{\lambda}{4n} = \frac{${M.AR.lam}\ \text{nm}}{4(${M.N_MGF2})} = ${M.AR_T.toFixed(1)}\ \text{nm}`)}</div>
      <p>何もないガラスは、各表面で光の ((<i>n</i> − 1)/(<i>n</i> + 1))² = ${pct(M.R_BARE)} を反射します。このコーティングは、${M.AR.lam} nm でこれを約 ${pct(M.R_COATED)} まで下げます。2つの反射の強さが等しくないので、打ち消しは完全ではなく、スペクトルの両端に向かって弱まります。コーティングされたレンズがうっすら紫に見えるのはこのためです。図では、コーティングが ${M.FILM.lo} nm から ${M.FILM.hi} nm まで厚くなり、反射率の谷がスペクトル上を動き、λ = 4<i>nt</i> のところにきます。</p>
      <p>空気中の<b>シャボン膜</b>では、反転は(前の面での)1回だけなので、2<i>nt</i> = (<i>m</i> + ½)λ のとき、その波長を最も強く反射します。${M.AR.lam} nm を強く反射する最も薄い膜の厚さは ${M.SOAP_T.toFixed(0)} nm です。膜が水分を失って、可視光の最短波長の約 1/4 より薄くなると、すべての色が打ち消し合い、割れる直前に膜は黒くなります。</p>
    `,
    cam: { target: [ST.film - 1, 0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'coatRefl', look: {}, scene: 'film',
    fig: "反射防止コーティング",
  },
  {
    kicker: '5.4', title: "マイケルソン干渉計", sub: "波長で測る",
    body: `
      <p class="lede">アルバート・マイケルソンの干渉計(1881年)は、ハーフミラーで1本のビームを2つに分け、その半分ずつを2本の腕に通して鏡へ送り、検出器の上でもう一度合わせます。</p>
      <p>一方の鏡を距離 <i>d</i> だけ動かすと、そのビームの往復は 2<i>d</i> だけ長くなります。2<i>d</i> が1波長ぶん増えるたびに、検出器は明暗のサイクルを1回、つまり縞を1本通ります。</p>
      <div class="eq">${tex(String.raw`2d = N\lambda`)}</div>
      <p>ヘリウムネオン光(${M.MICH.lam} nm)の縞を ${M.MICH.N} 本数えたということは、鏡が次の距離だけ動いたということです。</p>
      <div class="eq">${tex(String.raw`d = \frac{${M.MICH.N} \times ${M.MICH.lam}\ \text{nm}}{2} = ${M.MICH_D.toFixed(4)}\ \text{mm}`)}</div>
      <p>図では、鏡が ${M.MF.hi} 波長ぶん(大きく拡大して描いてあります)進んで戻り、検出器の明るさは各方向で ${2 * M.MF.hi} 回、上がったり下がったりします。</p>
      <p>マイケルソンとモーリーは1887年に、光を運ぶエーテルの中での地球の運動を調べるためにこれを使い、何も見つけませんでした。同じ配置で腕の長さが ${M.LIGO.arm} km のものがLIGOで、2015年に重力波を初めて検出しました。約 10<sup>−21</sup> のひずみをもつ重力波が通過すると、腕の長さは約 ${(M.LIGO_DL / 1e-18).toFixed(0)} × 10<sup>−18</sup> m 変化します。これは陽子の幅の約 1/400 です。</p>
    `,
    cam: { target: [ST.michelson + 0.4, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'mirror2', look: {}, scene: 'michelson',
    fig: "マイケルソン干渉計",
  },
  {
    kicker: '5.5', title: "ニュートンリング", sub: "レンズ自身の反射でレンズを検査する",
    body: `
      <p class="lede">ゆるやかに曲がったレンズを、平らなガラス板の上にのせます。その間には空気のくさびができ、中心では厚さがゼロで、外へ向かって、半径 <i>R</i> のレンズ面で <i>t</i> = <i>r</i>²/2<i>R</i> のように厚くなります。</p>
      <p>光は、レンズの下面と板の上面で反射します。2番目の反射(空気からガラスへの反射)は位相が反転し、1番目は反転しません。そのため、余分な行程 2<i>t</i> が波長の整数倍になるところで2つは打ち消し合い、中心もそうなので、中心は暗くなります。暗い輪は次の位置にできます。</p>
      <div class="eq">${tex(String.raw`2t = m\lambda \quad\Rightarrow\quad r_m = \sqrt{m\lambda R}`)}</div>
      <p>ナトリウムの光(${M.NR.lam} nm)と <i>R</i> = ${M.NR.R.toFixed(2)} m では、最初の3つの暗い輪の半径は ${[1, 2, 3].map(m => M.ringR(m).toFixed(3)).join(', ')} mm です。<i>r</i> は √<i>m</i> でしか大きくならないので、輪は外へいくほど混み合い、√λ に比例して大きくなります。図では、波長が ${M.NR.lo} nm から ${M.NR.hi} nm まで変わり、輪が伸び縮みします。</p>
      <p>ニュートンは、光が波であることを認めないまま、この輪を著書<i>光学(Opticks)</i>(1704年)に記しました。光学技師は今もこの効果を使っています。正しい形の原器面にレンズを重ねたとき、良いレンズなら、整った輪がいくつか見えるか、まったく見えず、そうでなければ、片寄った輪が見えます。</p>
    `,
    cam: { target: [ST.rings, -0.8, 0], az: 0, el: 6, dist: 48 }, lit: 'ringsTop', look: {}, scene: 'rings',
    fig: "ニュートンリング",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const fx = (s, k, fn) => fn(M.T(s, k));
const pi = d => `${(d / Math.PI).toFixed(2)}π`;
export const PLATES = {
  wave1: { text: "1つの波。振幅は 1。", facts: () => [['amplitude', '1'], ['intensity', 'I₀']] },
  wave2: { text: "同じ周波数と振幅の2つ目の波。位相 δ だけずれている。", facts: s => fx(s, 'superpose', c => [['δ', pi(M.deltaOf(c))]]) },
  sum: { text: "2つを各点で足し合わせたもの。振幅は 2|cos(δ/2)|、強度は1つの波の 4 cos²(δ/2) 倍。", facts: s => fx(s, 'superpose', c => { const d = M.deltaOf(c); return [['δ', pi(d)], ['amplitude', M.ampOf(d).toFixed(2)], ['intensity', `${M.intensity(d).toFixed(2)} I₀`]]; }) },
  slits: { text: "2つの細いスリットのある障壁。1つの光源からの光が両方を通るので、2つはコヒーレントな光源としてはたらく。", facts: () => [["d(描画)", `${M.YF.d} λ`]] },
  screen: { text: "スクリーン。その横に強度が描かれている。2つの行路が波長の整数倍だけ違うところが明るい。", facts: () => [["L(描画)", `${M.YF.L} λ`], ["間隔 ≈ λL/d", `${M.YF_DY} λ`]] },
  waves: { text: "波頭は1波長ごと。左から届く平面波と、各スリットから広がる半円。波頭と波頭が出会うところは明るい。", facts: () => [] },
  paths: { text: "スクリーン上の1点への2つの行路。その差 Δ(波長単位)が、その点の明るさを決める。", facts: s => fx(s, 'young', c => { const y = M.probeY(c); return [['height', `${y.toFixed(2)} λ`], ['Δ', `${Math.abs(M.pathDiff(y)).toFixed(2)} λ`], ['brightness', `${(M.youngI(y) * 100).toFixed(0)}%`]]; }) },
  coatGlass: { text: `ガラス、屈折率 ${M.N_GLASS}。何もないと、垂直入射で光の ${pct(M.R_BARE)} を反射する。`, facts: () => [['n', `${M.N_GLASS}`]] },
  coat: { text: `空気とガラスの間の、フッ化マグネシウムのコーティング。屈折率 ${M.N_MGF2}。`, facts: s => fx(s, 'film', c => [['t', `${M.filmT(c).toFixed(0)} nm`], ["550 nm で 1/4 波長", `${M.AR_T.toFixed(1)} nm`]]) },
  coatIn: { text: "ほぼ真下に届く光(反射した光線を見分けられるように傾けて描いてある)。", facts: () => [] },
  coatRefl: { text: "コーティングの表面での反射(赤)と、その下のガラスでの反射(青)。どちらも位相が反転し、青のほうが 2nt だけ余分に進む。", facts: s => fx(s, 'film', c => { const th = M.filmT(c); return [['2nt', `${(2 * M.N_MGF2 * th).toFixed(0)} nm`], ["最もよく打ち消し合うのは", `${M.filmMin(th).toFixed(0)} nm`]]; }) },
  coatPlot: { text: "可視スペクトル全体にわたる、コーティングされた面の反射率。何もないガラス(灰色の線)と比較している。", facts: s => fx(s, 'film', c => { const th = M.filmT(c), lm = M.filmMin(th); return [["最小になるのは", `${lm.toFixed(0)} nm`], ["550 nm での R", pct(M.filmR(th, 550))]]; }) },
  splitter: { text: "45° に置いたハーフミラー。光の半分を通し、半分を反射する。", facts: () => [] },
  mirror1: { text: "固定された鏡。一方の腕の端にある。", facts: () => [] },
  mirror2: { text: "可動鏡。λ/2 動くごとに往復が λ 増え、縞が1本、検出器の上を通る。", facts: s => fx(s, 'michelson', c => { const d = M.michD(c); return [['moved', `${d.toFixed(2)} λ`], ["通過した縞", (2 * d).toFixed(2)]]; }) },
  laser: { text: `ヘリウムネオンレーザー、${M.MICH.lam} nm。2本の腕の差よりずっと長い範囲でコヒーレント。`, facts: () => [['λ', `${M.MICH.lam} nm`]] },
  detector: { text: "検出器。2つのビームが再び合わさるところ。明るさは cos²(2πd/λ)。", facts: s => fx(s, 'michelson', c => [['brightness', `${(M.michI(M.michD(c)) * 100).toFixed(0)}%`]]) },
  beams: { text: "レーザービーム。2本の腕に分かれ、再び合わさる。", facts: () => [] },
  ringsTop: { text: "上から見た反射光の輪。レンズが板に触れる中心は暗い。", facts: s => fx(s, 'rings', c => { const l = M.ringLam(c); return [['λ', `${l.toFixed(0)} nm`], ['r₁', `${M.ringR(1, l).toFixed(3)} mm`], ['r₂', `${M.ringR(2, l).toFixed(3)} mm`]]; }) },
  ringsPlot: { text: "直径に沿った反射光の明るさ: sin²(2πt/λ)。すきまが λ/2 の整数倍のところでゼロ。", facts: () => [] },
  gapPlot: { text: `半径 ${M.NR.R.toFixed(2)} m のレンズ面の下の空気のすきまの厚さ: t = r²/2R。輪のところで数百ナノメートル。`, facts: () => [["r = 1 mm での t", `${M.gap(1).toFixed(0)} nm`]] },
};
