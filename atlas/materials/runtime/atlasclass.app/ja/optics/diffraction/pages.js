// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const S = M.SS;
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e}</sup>`; };
const st = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} \\times 10^{${e}}`; };
const g532 = [1, 2, 3, 4].map(m => M.orderAngle(m, 532));

export const PAGES = [
  {
    kicker: "第6章", title: "回折", sub: "スリット、開口、回折格子",
    body: `
      <p class="lede">光が縁を通り過ぎたり開口を通ったりすると、影の中へ広がります。これは第5章と同じ干渉ですが、今度は1つの開口のあらゆる点から出た波どうしの干渉で、像をどこまで鮮明にできるかに厳しい限界を与えます。</p>
      <p>図では、1 mm あたり数百本のスリットをもつ回折格子が白色光を分けます。まっすぐ進む光ではすべての色が一緒ですが、両側では色ごとに別の角度で出ていきます。青は曲がり方が最も小さく、赤は最も大きく、これが次数ごとにくり返されます。スリットの間隔がせまくなると、広がりは大きくなります。</p>
      <p>この章は、波の広がりについてのホイヘンスの考え方から始め、1つのスリットと円形レンズの模様を導き、回折格子と、原子の間隔を明らかにするX線回折で終わります。</p>
    `,
    cam: { target: [ST.grating + 4, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'orders', look: {}, scene: 'grating',
    fig: "回折格子は光を次数に広げる",
  },
  {
    kicker: '6.1', title: "ホイヘンスの原理", sub: "どの点も新しい波源",
    body: `
      <p class="lede">クリスティアーン・ホイヘンス(1678年)によれば、波面上のどの点も小さな球面の素元波の波源としてはたらき、少し後の波面は、それらすべてに接する面です。</p>
      <p>広がった波では、これは同じ平面の波頭を再現するだけです。障壁のすきまでは、縁から出る素元波の隣にそれをまっすぐにそろえるものがないので、すきまを過ぎた波頭は影の中へ回り込みます。これが<b>回折</b>です。のちにフレネルが、素元波どうしが干渉することを付け加え、次のページの明暗の方向が説明されました。</p>
      <p>波がどれだけ広がるかは、すきま <i>a</i> と波長の比で決まります。最初に暗くなる方向は次の式で表されます。</p>
      <div class="eq">${tex(String.raw`\sin\theta = \frac{\lambda}{a}`)}</div>
      <p>図では、すきまを ${M.HUY.hi}λ から ${M.HUY.lo}λ まで狭めると、破線は ±${M.spreadOf(M.HUY.hi).toFixed(0)}° から ±${M.spreadOf(M.HUY.lo).toFixed(0)}° へ開きます。戸口(約1メートル)は光の波長の2百万倍の幅なので、光はほとんど広がらずに通り抜け、くっきりした影をつくります。波長が1メートル前後の音は、戸口の向こうへ回り込みます。この違いが、ふだんの大きさの世界で光に幾何光学が使える理由です。</p>
    `,
    cam: { target: [ST.huygens + 2.2, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'spread', look: {}, scene: 'huygens',
    fig: "すきまを通って広がる波",
  },
  {
    kicker: '6.2', title: "単スリット", sub: "スリットの上半分と下半分が打ち消し合うところが暗い",
    body: `
      <p class="lede">幅 <i>a</i> のスリットを2つの半分に分けます。上の縁から出た光線が下の縁から出た光線より λ だけ長く進む角度では、上半分のどの素元波にも、半波長遅れた下半分の相手があり、2つずつ打ち消し合って暗くなります。</p>
      <div class="eq">${tex(String.raw`a\sin\theta = m\lambda, \qquad m = \pm 1, \pm 2, \ldots \quad \text{(dark)}`)}</div>
      <p>すべての素元波を足し合わせると、強度は次のようになります。</p>
      <div class="eq">${tex(String.raw`I = I_0\left(\frac{\sin\beta}{\beta}\right)^{2}, \qquad \beta = \frac{\pi a \sin\theta}{\lambda}`)}</div>
      <p>中央の明るい帯は、両側の最初の暗線まで広がります。そのため、距離 <i>L</i> のスクリーン上での幅は <b>2λ<i>L</i>/<i>a</i></b> で、側方の帯の2倍です。最初の側方の帯の明るさは、中央のわずか ${(M.SIDE1 * 100).toFixed(1)}% です。ヘリウムネオン光(${S.lam} nm)、幅 ${S.ex.toFixed(2)} mm のスリット、${S.L.toFixed(2)} m 先のスクリーンでは、中央の幅は ${M.SS_W.toFixed(1)} mm になります。</p>
      <p>図では、スリットを ${S.hi} mm から ${S.lo} mm まで狭めると、模様が広がります。開口が小さいほど、光は広く広がります。開口の大きさと光が広がる角度の間のこの反比例の関係が、回折の核心です。二重スリットの縞(第5章)は、この模様の細かい目盛りにあたります。スリット幅が包絡線を決め、スリットの間隔がその内側の縞を決めます。</p>
    `,
    cam: { target: [ST.single, 3.8, 0], az: 0, el: 6, dist: 34 }, lit: 'central', look: {}, scene: 'single',
    fig: "単スリットの模様",
  },
  {
    kicker: '6.3', title: "円形開口と分解能", sub: "レイリーの基準",
    body: `
      <p class="lede">レンズや鏡は円形の開口です。遠くの点光源をそれを通して見ると、像は点にならず、<b>エアリーパターン</b>と呼ばれる、かすかな輪をまとった明るい円板になります。最初の暗い輪は次の位置にあります。</p>
      <div class="eq">${tex(String.raw`\sin\theta = 1.22\,\frac{\lambda}{D}`)}</div>
      <p>1.22 は円形という形からくる値で、ベッセル関数 <i>J</i><sub>1</sub> の最初の零点 ${M.FIRST_ZERO} を π で割ったものです。</p>
      <p>2つの星や紙の上の2つの点のような2つの点光源は、エアリー円板が重ならないときにだけ見分けられます。レイリー卿の基準では、一方の中心がもう一方の最初の暗い輪に重なるとき、2つは<b>ぎりぎり分解された</b>といいます。このとき、ピークの間で合計はおよそ ${(73.5).toFixed(1)}% まで下がります。図では、間隔がその限界の ${M.AI.lo} 倍から ${M.AI.hi} 倍まで変化します。</p>
      <p>直径 ${M.EYE.D * 1000} mm の目の瞳孔で、緑色の光(${M.EYE.lam * 1e9} nm)の場合は次のようになります。</p>
      <div class="eq">${tex(String.raw`\theta = 1.22\,\frac{${M.EYE.lam * 1e9} \times 10^{-9}\ \text{m}}{${M.EYE.D} \ \text{m}} = ${st(M.EYE_TH)}\ \text{rad}`)}</div>
      <p>約 ${(M.EYE_TH * 180 / Math.PI * 60).toFixed(2)} 分角で、実際の目の視力に近い値です。ハッブル宇宙望遠鏡の ${M.HUBBLE.D} m の鏡では ${sci(M.HUBBLE_TH)} rad、つまり ${(M.HUBBLE_TH * M.RAD2ARCSEC).toFixed(3)} 秒角に達します。大きな望遠鏡は、より暗い光だけでなく、より細かい部分も見分けます。同じ限界が顕微鏡を波長のおよそ半分に制限し、ブルーレイディスクを読み取るレーザーのスポットの大きさも決めています。</p>
    `,
    cam: { target: [ST.airy, 1.6, 0], az: 0, el: 6, dist: 34 }, lit: 'sumAiry', look: {}, scene: 'airy',
    fig: "レイリーの基準",
  },
  {
    kicker: '6.4', title: "回折格子", sub: "多数のスリット、鋭い方向",
    body: `
      <p class="lede"><b>回折格子</b>は、間隔 <i>d</i> で等間隔に並んだ非常に多くのスリット(または溝)です。そのすべてからの波がそろうのは、隣り合う波の行路差が波長の整数倍になる方向だけです。</p>
      <div class="eq">${tex(String.raw`d\sin\theta = m\lambda`)}</div>
      <p>これは二重スリットと同じ条件ですが、波源が数千になると、明線はとても細くなり、その間の光はほぼ完全に打ち消されます。1 mm あたり ${M.GR.lpmm} 本の回折格子では <i>d</i> = ${M.dOf(M.GR.lpmm).toFixed(0)} nm です。緑色のレーザー光(532 nm)は、1次で ${g532[0].toFixed(1)}°、2次で ${g532[1].toFixed(1)}°、3次で ${g532[2].toFixed(1)}° に出ます。4次には sin θ > 1 が必要なので、存在しません。</p>
      <p>波長ごとに角度が異なるので、回折格子は分光器になります。プリズムより直線的で、分散も大きくなります。図では、目盛りが 1 mm あたり ${M.GR.lo} 本から ${M.GR.hi} 本へ密になり、色のついた次数が外側へ広がります。</p>
      <p>どこまで近い2つの波長を分けられるかを表すのが<b>分解能</b>で、光が当たっている本数 <i>N</i> と次数の積です。</p>
      <div class="eq">${tex(String.raw`R = \frac{\lambda}{\Delta\lambda} = mN`)}</div>
      <p>ナトリウムの2本の黄色い線、${M.NA_D[0]} nm と ${M.NA_D[1]} nm を分けるには <i>R</i> ≈ ${M.NA_R.toFixed(0)} が必要で、1次では少なくとも ${M.linesNeeded(1)} 本が必要です。CD や DVD の虹色の輝きは、トラックの間隔が反射回折格子としてはたらいているものです。</p>
    `,
    cam: { target: [ST.grating + 4, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'gAngle', look: {}, scene: 'grating',
    fig: "回折格子",
  },
  {
    kicker: '6.5', title: "X 線回折", sub: "回折格子としての結晶",
    body: `
      <p class="lede">X線の波長は 0.1 nm 付近で、固体中の原子の間隔と同じ程度です。結晶の原子面はそれぞれX線のビームをわずかに反射し、反射波がそろう角度でだけ強め合います。</p>
      <p>1つ下の面で反射する光線は、余分に 2<i>d</i> sin θ だけ進みます。ここで θ は面から測った視射角です。強い反射が起こるには、これが波長の整数倍でなければなりません。これが<b>ブラッグの条件</b>です(W. H. ブラッグと W. L. ブラッグ、1913年)。</p>
      <div class="eq">${tex(String.raw`2d\sin\theta = m\lambda`)}</div>
      <p>岩塩の立方格子は1辺が ${M.NACL.a.toFixed(3)} nm で、ある一組の面は ${M.NACL.d.toFixed(3)} nm 間隔です。銅の Kα X線(λ = ${M.CU_KA} nm)は、次の角度でこれらの面から反射します。</p>
      <div class="eq">${tex(String.raw`\theta_1 = \sin^{-1}\frac{${M.CU_KA}}{2(${M.NACL.d.toFixed(3)})} = ${M.braggAngle(1).toFixed(2)}^\circ, \qquad \theta_2 = ${M.braggAngle(2).toFixed(2)}^\circ`)}</div>
      <p>図では、ビームの角度が ${M.BR.lo}° から ${M.BR.hi}° まで変化し、遠回り(赤)は ${M.braggAngle(1).toFixed(1)}° でちょうど1波長分になります。逆にたどると、測った角度から面の間隔がわかり、間隔から構造がわかります。こうして、塩や金属の原子の並びや、1953年にはDNAの二重らせんが解き明かされました。</p>
    `,
    cam: { target: [ST.bragg, -0.4, 0], az: 0, el: 6, dist: 42 }, lit: 'extra', look: {}, scene: 'bragg',
    fig: "ブラッグ反射",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const fx = (s, k, fn) => fn(M.T(s, k));
const deg = x => `${x.toFixed(1)}°`;
export const PLATES = {
  gap: { text: "障壁のすきま。幅は数波長で、ループの間に狭まったり広がったりする。", facts: s => fx(s, 'huygens', c => [['a', `${M.gapOf(c).toFixed(1)} λ`]]) },
  plane: { text: "到達する平面波。まっすぐな波頭が1波長ごとに並ぶ。", facts: () => [] },
  spread: { text: "すきまを過ぎた波頭。中央ではまっすぐで、各縁では影の中へ回り込む。", facts: s => fx(s, 'huygens', c => [["最初の暗線", `±${deg(M.spreadOf(M.gapOf(c)))}`]]) },
  wavelets: { text: "すきまの各点から出るホイヘンスの素元波。それぞれ半円状に広がり、新しい波頭はそのすべてに接する。", facts: () => [] },
  slitPattern: { text: "ヘリウムネオン光が1つのスリットを通った、1 m 先のスクリーン上の強度。", facts: s => fx(s, 'single', c => [['a', `${M.slitA(c).toFixed(3)} mm`], ['λ', `${S.lam} nm`]]) },
  darks: { text: "最初の暗線。a sin θ = ±λ のところで、スリットの2つの半分が打ち消し合う。", facts: s => fx(s, 'single', c => [['at', `±${M.darkY(1, M.slitA(c)).toFixed(2)} mm`]]) },
  central: { text: "中央の明るい帯。幅は 2λL/a で、各側方の帯の2倍。", facts: s => fx(s, 'single', c => [['width', `${M.centralWidth(M.slitA(c)).toFixed(1)} mm`]]) },
  starA: { text: "最初の点光源の像。エアリー円板とそのかすかな輪。", facts: () => [["最初の暗い輪", "sin θ = 1.22 λ/D"]] },
  starB: { text: "2つ目の光源の像。同じ形で、2つの角度間隔だけずれている。", facts: s => fx(s, 'airy', c => [['separation', `${M.sepOf(c).toFixed(2)} × 1.22λ/D`]]) },
  sumAiry: { text: "足し合わせた2つの強度。検出器や網膜が受け取るもの。レイリーの限界より小さいと、ピークの間のくぼみは消える。", facts: s => fx(s, 'airy', c => { const sep = M.sepOf(c), dx = sep * M.FIRST_ZERO, mid = 2 * M.airy(dx / 2), peak = 1 + M.airy(dx); return [["ピークの間のくぼみ", `ピークの ${(mid / peak * 100).toFixed(0)}%`]]; }) },
  grating: { text: "回折格子。等間隔に並んだ多数の平行なスリット。", facts: s => fx(s, 'grating', c => { const lp = M.gratingLines(c); return [["1 mm あたりの本数", lp.toFixed(0)], ['d', `${M.dOf(lp).toFixed(0)} nm`]]; }) },
  beamIn: { text: "白色光。ここでは3色で、青 450 nm、緑 532 nm、赤 650 nm。", facts: () => [] },
  orders: { text: "次数。0次ではすべての色がまっすぐ通り抜け、それより高い次数では色ごとに別の角度で出ていく。", facts: s => fx(s, 'grating', c => { const lp = M.gratingLines(c); return M.GR.lam.map(l => [`${l} nm、m = 1`, deg(M.orderAngle(1, l, lp))]); }) },
  gAngle: { text: "緑色の光の1次の角度。sin θ = λ/d のとき。", facts: s => fx(s, 'grating', c => [['θ₁', deg(M.orderAngle(1, 532, M.gratingLines(c)))]]) },
  crystal: { text: `岩塩。原子の面は ${M.NACL.d.toFixed(3)} nm 間隔(ナトリウムと塩素が交互に並ぶ)。`, facts: () => [['d', `${M.NACL.d.toFixed(3)} nm`]] },
  xIn: { text: `銅の Kα X線、λ = ${M.CU_KA} nm。`, facts: s => fx(s, 'bragg', c => [['θ', deg(M.braggTheta(c))]]) },
  xOut: { text: "続く面からの反射。そろったときにだけ強く強め合う。", facts: s => fx(s, 'bragg', c => { const p = M.braggPath(M.braggTheta(c)); return [["2d sin θ", `${p.toFixed(2)} λ`], ["そろっている", Math.abs(p - Math.round(p)) < 0.05 && Math.round(p) > 0 ? 'yes' : 'no']]; }) },
  extra: { text: "下の光線の余分な行程。入るときに d sin θ、出るときに d sin θ。", facts: s => fx(s, 'bragg', c => [["2d sin θ", `${(2 * M.NACL.d * Math.sin(M.braggTheta(c) * Math.PI / 180)).toFixed(4)} nm`]]) },
  glance: { text: "視射角 θ。面から測る(ほかの光学のように法線からではない)。", facts: s => fx(s, 'bragg', c => [['θ', deg(M.braggTheta(c))], ["m = 1 になる角度", deg(M.braggAngle(1))]]) },
};
