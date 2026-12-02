// Chapter 2, page by page: airfoils and lift. What an airfoil is, the pressure round it, how it turns the air, where
// circulation comes from, the lift curve and the pitching moment. Every number from model.js (thin-airfoil theory and
// exact Joukowski flows).
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';
import { chart, sample } from '../chart.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const d = a => a / M.DEG;
const cp = M.cpCurves();

export const PAGES = [
  {
    kicker: "第2章", title: "翼型と揚力", sub: "翼断面の形",
    body: `
      <p class="lede">翼を前から後ろへ切ると、その切り口が<b>翼型</b>です。丸い<b>前縁</b>、とがった<b>後縁</b>、そのあいだの少し厚く、少し湾曲した形でできています。</p>
      <p><b>翼弦線</b>は前縁と後縁を結ぶ線で、その長さが翼弦長 <i>c</i> です。上面と下面の中間を通るのが<b>平均キャンバー線</b>で、それが翼弦から上にどれだけふくらむかが<b>キャンバー</b>です。<b>迎角</b> α は、相対風から翼弦まで測った角です。</p>
      <p>NACA(NASA の前身)は、翼型を数字で分類しました。4桁シリーズでは、NACA ${M.NACA.name} は次の意味です。</p>
      <table class="data">
        <tr><td>2</td><td>最大キャンバーは翼弦の ${f(M.NACA.m * 100, 0)}%</td></tr>
        <tr><td>4</td><td>その位置は前縁から翼弦の ${f(M.NACA.p * 100, 0)}%</td></tr>
        <tr><td>12</td><td>最大厚さは翼弦の ${f(M.NACA.t * 100, 0)}%(ここでは ${f(M.TMAX.x * 100, 0)}% の位置)</td></tr>
      </table>
      <p>対称な断面(NACA 0012)にはキャンバーがなく、α = 0 では揚力を生みません。キャンバーがあると、迎角ゼロでも揚力が出ます。薄翼理論では、2412 の<b>零揚力角</b>は α<sub>L0</sub> = ${f(d(M.AL0), 2)}° になります。</p>
      <p class="hintline">断面は ${6}° です。クリックすると、数値が見られます。</p>
`,
    cam: { target: at('naca', 0.0, 1.55), az: -4, el: 4, dist: 9.5 }, lit: 'naca', scene: 'naca', look: {},
    fig: "NACA 2412",
  },
  {
    kicker: '2.1', title: "表面にはたらく圧力", sub: "揚力の生まれるところ",
    body: `
      <p class="lede">空気が翼を押す仕方は二つだけです。表面に垂直な圧力と、表面に沿った摩擦です。揚力は、ほとんど圧力によるものです。</p>
      <p>圧力は<b>圧力係数</b>で表します。主流の圧力からの変化を、主流の動圧を単位にして表したものです。</p>
      <div class="eq">${tex(String.raw`C_p = \frac{p - p_\infty}{q_\infty} = 1 - \left(\frac{V}{V_\infty}\right)^2`)}</div>
      <p>(二つめの形は、低速流れでのベルヌーイの式によるものです。)空気が止まるところでは <i>C<sub>p</sub></i> = 1 で、空気が主流より速い所ではどこでも負になります。${d(M.JOUK.alpha).toFixed(0)}° のこの断面では、空気が機首と上面のまわりを勢いよく流れ、<i>C<sub>p</sub></i> は ${f(M.CP_MIN, 2)} まで下がります。下面では空気が遅くなり、少し上向きに押します。</p>
      <p>揚力の大部分は、上面の<b>吸引</b>によるものです。表面のまわりで <i>C<sub>p</sub></i> を足し合わせると、全体で揚力係数は ${f(M.liftFromPressure().cl, 3)} になります。</p>
      <div class="charts">${chart({ x0: 0, x1: 1, y0: -1, y1: 2.2, flipY: true, xlabel: 'x/c', ylabel: "−Cp(吸引を上向きに)", label: "翼弦に沿った圧力係数: 上面の機首近くに大きな吸引ピーク、下面にはわずかな正の圧力", h: 160, ylabels: ['2.2', '−1'],
        series: [{ pts: cp.up, tag: [0.35, -cp.up.find(p => p[0] > 0.35)[1] + 0.25, 'upper'] }, { pts: cp.lo, cls: 'trend', tag: [0.6, -cp.lo.find(p => p[0] > 0.6)[1] - 0.15, 'lower'] }] })}</div>
      <p class="hintline">赤い矢印は外向きに引き(吸引)、黒い矢印は内向きに押します。矢印の長さは |<i>C<sub>p</sub></i>| です。</p>
`,
    cam: { target: at('pressure', -0.3, 1.8), az: -4, el: 6, dist: 13 }, lit: 'pressure', scene: 'pressure', look: {},
    fig: "上は吸引、下は圧力",
  },
  {
    kicker: '2.2', title: "空気を曲げる", sub: "吹きおろしと、先に着く上面",
    body: `
      <p class="lede">赤いタイムラインを見てください。翼のはるか前方で同時に出発した空気のかたまりの列です。翼のところで、列は二つに分かれます。上を通るかたまりは、下を通るかたまりに追いつくだけではなく、後縁に<b>先に</b>着き、もとの隣どうしには二度と出会いません。</p>
      <p>ですから、よくある説明、つまり「上の空気は後縁で下の空気と再び出会うはずだから、速く流れなければならない」というのは誤りです。出会わせる力は何もありません。上面で空気が速くなるのは、断面が流れを曲げるからで、流れを曲げる圧力の場は、揚力を生む圧力の場と同じものです。</p>
      <p>翼の後ろでは流線が下向きに傾きます。翼が空気に下向きの運動量、つまり<b>吹きおろし</b>を与えたのです。ニュートンの第3法則により、空気は翼を上に押します。圧力で見た揚力と運動量で見た揚力は、同じ揚力を二通りに数えたものです。</p>
`,
    cam: { target: at('turning', 0.3, 1.6), az: 0, el: 5, dist: 23 }, lit: 'turning', scene: 'turning', look: {},
    fig: "翼のところで分かれるタイムライン",
  },
  {
    kicker: '2.3', title: "循環", sub: "クッタ・ジューコフスキーの定理",
    body: `
      <p class="lede">流れの中で円柱を回すと、円柱は空気を引きずって回ります。片側の流れは速くなり、反対側は遅くなります。その圧力の差で円柱は横に押されます。回転するボールが曲がる<b>マグヌス効果</b>です。</p>
      <p>渦の強さが<b>循環</b> Γ で、物体を囲む任意の閉じた経路に沿った速度の線積分です。<b>クッタ・ジューコフスキーの定理</b>によれば、理想流れの中にある<i>どんな</i>二次元物体でも、単位スパンあたりの揚力は Γ だけで決まります。</p>
      <div class="eq">${tex(String.raw`L' = \rho_\infty V_\infty \Gamma, \qquad \Gamma = \oint \mathbf V \cdot d\mathbf s`)}</div>
      <p>翼断面が揚力を生むのは、そのまわりの流れが循環をもっているからです。実際の例を見ましょう。海面で翼弦長 ${M.KJ.c} m、${M.KJ.V} m/s、<i>c<sub>l</sub></i> = ${M.KJ.cl} のとき、<i>L</i>′ = <i>q</i><sub>∞</sub><i>c c<sub>l</sub></i> = スパン 1 m あたり ${f(M.KJ.L, 0)} N で、Γ = ${f(M.KJ.gamma, 0)} m²/s になります。</p>
      <p>同じ理想流れの理論は、抗力が<b>まったくない</b>ことも予測します(ダランベールのパラドックス)。抗力には粘性が必要です(第3章)。</p>
      <p class="hintline">二つの赤い点は円柱上で空気が止まる場所で、回転すると二つとも下に引かれます。</p>
`,
    cam: { target: at('cylinder', 0, 1.8), az: -4, el: 6, dist: 17 }, lit: 'cylinder', scene: 'cylinder', look: {},
    fig: "流れの中で回転する円柱",
  },
  {
    kicker: '2.4', title: "クッタの条件", sub: "翼が循環を決めるしくみ",
    body: `
      <p class="lede">理想流れでは、断面にどんな循環があってもかまいません。循環がないとき(左)は、下面に沿ってきた空気がとがった後縁をぐるっと回って、上面のよどみ点に行きます。この向きの変化には無限の速さが必要で、わずかに粘性のある実際の空気にはできません。</p>
      <p>そのかわり、流れは、とがった後縁から両面の空気がなめらかに離れるように落ち着きます。これが<b>クッタの条件</b>で、Γ を決めます。</p>
      <div class="eq">${tex(String.raw`\text{flow leaves the trailing edge smoothly} \;\Rightarrow\; \Gamma \;\Rightarrow\; c_l`)}</div>
      <p>この断面が ${d(M.JOUK.alpha).toFixed(0)}° のとき、<i>c<sub>l</sub></i> = ${f(M.J.cl, 3)} になります。翼が動き始めるとき、流れはしばらく後縁を回り込み、<b>出発渦</b>を放出します。それは下流へ運ばれ、大きさが等しく向きが逆の循環が翼に束縛されて残ります。</p>
      <p class="hintline">左: Γ = 0、揚力なし。右: クッタの循環。赤い点: よどみ点。</p>
`,
    cam: { target: at('kutta', 0, 1.9), az: 0, el: 5, dist: 18 }, lit: 'kutta', scene: 'kutta', look: {},
    fig: "クッタの条件がない場合とある場合",
  },
  {
    kicker: '2.5', title: "揚力曲線", sub: "迎角に対する揚力係数",
    body: `
      <p class="lede">単位スパンあたりの揚力は、係数に動圧と翼弦長をかけた形で書きます。</p>
      <div class="eq">${tex(String.raw`L' = q_\infty\, c\, c_l, \qquad c_l = 2\pi(\alpha - \alpha_{L0})`)}</div>
      <p><b>薄翼理論</b>はこの直線を与えます。傾きはどの薄い断面でも 1 ラジアンあたり 2π、つまり 1 度あたり ${f(2 * Math.PI * M.DEG, 3)} で、切片はキャンバーで決まります。2412 では、α = 0 で <i>c<sub>l</sub></i> = ${f(M.clThin(0), 3)}、5° で ${f(M.clThin(5 * M.DEG), 3)} です。</p>
      <p>実際の断面は、迎角が大きくなって空気が上面に沿って流れられなくなり、上面から剥がれる<b>失速</b>までは、この直線に従います。揚力は増えなくなって減り、抗力は急に増えます。ふつうの翼型は、形やレイノルズ数によりますが、12° から 18° のあたりで、<i>c<sub>l</sub></i> が 1.2 から 1.8 くらいで失速します。</p>
      <p class="hintline">太い曲線は説明用です。${d(M.LIFT.a1).toFixed(0)}° までは理論の直線で、丸みを帯びて ${d(M.LIFT.aS).toFixed(0)}° で <i>c</i><sub><i>l</i>,max</sub> = ${f(M.CL_MAX, 2)} になり、その後は失速します。</p>
`,
    cam: { target: at('liftcurve', 0.8, 1.9), az: -4, el: 4, dist: 27 }, lit: 'liftcurve', scene: 'liftcurve', look: {},
    fig: "迎角に対する揚力",
  },
  {
    kicker: '2.6', title: "モーメントと圧力中心", sub: "揚力がはたらく場所",
    body: `
      <p class="lede">圧力は断面をねじる向きにもはたらきます。揚力の矢印は、どこに描けばよいでしょうか。モーメントも一緒に考えるなら、どこでもかまいません。いちばん扱いやすいのは、α が変わってもモーメントが変わらない点で、これが<b>空力中心</b>です。薄翼理論では、それは<b>1/4翼弦点</b>にあります。</p>
      <div class="eq">${tex(String.raw`c_{m,c/4} = \frac{\pi}{4}(A_2 - A_1) = \text{const}`)}</div>
      <p>2412 では、理論は ${f(M.CM4, 3)} を与えます。どの迎角でも、小さな頭下げのねじりがあるということです。(対称な断面にはありません。)</p>
      <p>揚力だけで正しいモーメントを与える点、つまり<b>圧力中心</b>は動きます。</p>
      <div class="eq">${tex(String.raw`\frac{x_{cp}}{c} = \frac14 - \frac{c_{m,c/4}}{c_l}`)}</div>
      <p>2° では ${f(M.xcp(2 * M.DEG), 3)}<i>c</i>、8° では ${f(M.xcp(8 * M.DEG), 3)}<i>c</i> にあります。揚力が増えると前へ進み、揚力がゼロに近づくと大きく後ろへ下がります。設計者が空力中心を使うのは、そのためです。</p>
`,
    cam: { target: at('moment', -0.6, 1.7), az: -4, el: 5, dist: 12 }, lit: 'moment', scene: 'moment', look: {},
    fig: "c/4 での揚力と、動く圧力中心",
  },
];

export const PLATES = {
  naca: { text: `NACA 2412 の輪郭は、そのキャンバー線の上に、標準的な厚みの形を直角にのせてつくります。薄翼理論では、零揚力角とモーメントを求めるのにキャンバー線だけで足ります。`,
    facts: () => [["最大キャンバー", `翼弦の ${f(M.NACA.m * 100, 0)}%、位置は翼弦の ${f(M.NACA.p * 100, 0)}%`], ["最大厚さ", `翼弦の ${f(M.TMAX.t * 100, 1)}%、位置は翼弦の ${f(M.TMAX.x * 100, 0)}%`], ["零揚力角 α_L0", `${f(d(M.AL0), 2)}°`], ["c/4 まわりの c_m", f(M.CM4, 3)]] },
  pressure: { text: `各矢印は一点での圧力係数で、表面に垂直です。風に直角の向きに分けて足し合わせると揚力になります。風に沿った向きでは、理想流れでは正確に打ち消し合うので、抗力はありません。`,
    facts: () => { const r = M.liftFromPressure(); return [["迎角", `${d(M.JOUK.alpha).toFixed(0)}°`], ["吸引ピーク C_p", f(M.CP_MIN, 2)], ["圧力から求めた c_l", f(r.cl, 4)], ["2Γ/(V∞c) から求めた c_l", f(M.J.cl, 4)], ["圧力から求めた c_d", f(Math.abs(r.cd), 4)]]; } },
  turning: { text: `赤いかたまりは、縦の列にして放しました。上面では先に進み、下面では遅れ、断面の後ろでは流線が下向きに傾いています。これが、翼が空気に与えた運動量を運ぶ吹きおろしです。`,
    facts: () => [["迎角", `${d(M.JOUK.alpha).toFixed(0)}°`], ['c_l', f(M.J.cl, 3)], ["上と下のかたまりは、再び出会うか", 'no']] },
  cylinder: { text: `回転が空気を引きずって回します。上では速く、下では遅くなるので、上の圧力は低くなります。よどみ点は円柱に沿って下へずれます。揚力は ρVΓ で、風から 90° の向き、回転が流れと同じ向きになる側を向きます。`,
    facts: () => [["Γ / (V R)", f(M.CYL.gamma / M.CYL.R, 2)], ["よどみ点", `軸より ${f(Math.asin(M.CYL_SIN) / M.DEG, 1)}° 下`], ["直径あたりの揚力係数", f(M.CYL_CL, 2)]] },
  kutta: { text: `左は Γ = 0 で、よどみ点が後縁近くの上面にあり、下からの流れはとがった縁を回ってそこへ向かいます。右では、循環がその点を後縁そのものまで動かしています。`,
    facts: () => [["左: Γ", "0、よって c_l = 0"], ["右: Γ / (V∞ R)", f(M.J.gamma / M.J.R, 3)], ["右: c_l", f(M.J.cl, 3)]] },
  liftcurve: { text: `破線の理論直線は、1 ラジアンあたり 2π の割合でどこまでも上がります。実際の断面の曲線は、流れが上面から剥離する失速で丸くなって下がります。`,
    facts: s => { const a = M.liftA(s.c); return [['α', `${f(d(a), 1)}°`], ["薄翼の c_l", f(M.clThin(a), 3)], ["説明用の c_l", f(M.clModel(a), 3)], ['c_l,max', `${d(M.LIFT.aS).toFixed(0)}° で ${f(M.CL_MAX, 2)}`]]; } },
  moment: { text: `黒い矢印は1/4翼弦点に置いた揚力で、頭下げのモーメントが一定のままついています。赤い矢印は同じ揚力を圧力中心だけに置いたもので、それだけで同じモーメントになります。`,
    facts: s => { const a = M.momA(s.c); return [['α', `${f(d(a), 1)}°`], ['c_l', f(M.clThin(a), 3)], ['c_m,c/4', f(M.CM4, 4)], ["x_cp / c", f(M.xcp(a), 3)]]; } },
};
