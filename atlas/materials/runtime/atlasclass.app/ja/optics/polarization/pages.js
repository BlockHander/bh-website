// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = M.fresnel(M.TH_B);

export const PAGES = [
  {
    kicker: "第7章", title: "偏光", sub: "光が振動する向き",
    body: `
      <p class="lede">光は横波で、その電場は進む向きと直角に振れます。どちらの向きに振れるかが偏光で、目には見えませんが、サングラスからすべての液晶画面まで、技術のあらゆるところで使われています。</p>
      <p>図では、あらゆる向きに振れる無偏光が、2枚の偏光板に出会います。1枚目はその半分を通し、通った光は1つの向きだけに振れています。θ だけ回した2枚目は、その cos² θ の割合を通します。90° では何も通りません。</p>
      <p>この章では、偏光の状態に名前をつけ、光がどのように偏光するかをたどります。偏光板を通る場合、ブルースター角での反射、一方向を遅くする結晶、そして空での散乱です。</p>
    `,
    cam: { target: [ST.malus, -1.2, 0], az: 28, el: 14, dist: 40 }, lit: 'after', look: {}, scene: 'malus',
    fig: "2枚の偏光板を通る光",
  },
  {
    kicker: '7.1', title: "偏光の状態", sub: "直線、円、楕円",
    body: `
      <p class="lede">ビームを横切る電場は、<i>y</i> 成分と <i>z</i> 成分の和です。それぞれ光の振動数で振れ、大切なのは一方がもう一方よりどれだけ遅れているか、つまり位相 φ です。</p>
      <div class="eq">${tex(String.raw`E_y = E\cos(kx-\omega t), \quad E_z = E\cos(kx-\omega t-\varphi)`)}</div>
      <ul>
        <li><b>φ = 0 または π:</b> 2つの成分がいっしょに上下し、電場は1本の直線に沿って往復します。これが<b>直線</b>偏光で、ここでは ±45° の向きです。</li>
        <li><b>φ = ±π/2</b> で、成分の大きさが等しいとき: 一方が最大のときにもう一方はゼロで、電場は一定の長さのまま回ります。これが<b>円</b>偏光で、先端はビームに沿ってらせんを描きます。</li>
        <li>それ以外は<b>楕円</b>偏光で、一般的な場合です。</li>
      </ul>
      <p>図では、φ が1周し、右側の正面から見た図が3つすべてを順にたどります。太陽や電球の光は<b>無偏光</b>です。向きがランダムに、とても追えないほど速く変わるので、平均すると特定の向きをもちません。</p>
    `,
    cam: { target: [ST.states + 2, 0, 0], az: 22, el: 18, dist: 48 }, lit: 'eField', look: {}, scene: 'states',
    fig: "ビームに沿った電場",
  },
  {
    kicker: '7.2', title: "偏光板とマリュスの法則", sub: "I = I₀ cos² θ",
    body: `
      <p class="lede">偏光板は、透過軸に沿った電場の成分を通し、残りを吸収します。エドウィン・ランドのプラスチックシートの偏光板(1929年から)は、一方向にそろえた長い分子でこれを行います。</p>
      <p>軸に対して角度 θ の直線偏光は、成分 <i>E</i> cos θ が残り、強度は電場の2乗に比例するので、次のようになります。</p>
      <div class="eq">${tex(String.raw`I = I_0\cos^{2}\theta`)}</div>
      <p>これがマリュスの法則です(エティエンヌ=ルイ・マリュス、1809年)。あらゆる向きについて平均した無偏光は、cos² θ の平均が ½ なので、1枚目の偏光板でちょうど半分を失います。</p>
      <p>90° の2枚の偏光板は何も通しません。その間に45° で3枚目を入れると、光はまた通ります。½ × cos² 45° × cos² 45° = ${M.THREE_POL.toFixed(3)} で、元の8分の1です。偏光板は光をさえぎるだけではなく、新しい向きを決めます。液晶画面はこのようにはたらきます。直交した偏光板の間の液晶が、画素ごとに光の向きを回したり、回さなかったりします。</p>
    `,
    cam: { target: [ST.malus, -1.2, 0], az: 28, el: 14, dist: 40 }, lit: 'malusPlot', look: {}, scene: 'malus',
    fig: "マリュスの法則",
  },
  {
    kicker: '7.3', title: "反射による偏光", sub: "ブルースター角",
    body: `
      <p class="lede">ガラスや水で反射する光は、2つの成分で反射のしかたが違います。入射面に垂直な電場の <b>s</b> 成分と、入射面内の電場の <b>p</b> 成分です。</p>
      <p>ある1つの角度では、p 成分がまったく反射せず、反射光は純粋に s 偏光になります。デイヴィッド・ブルースターが1815年に見つけました。</p>
      <div class="eq">${tex(String.raw`\tan\theta_B = \frac{n_2}{n_1}`)}</div>
      <p>ガラス(<i>n</i> = ${M.BR.n2.toFixed(2)})では θ<sub>B</sub> = ${M.TH_B.toFixed(1)}°、水では ${M.TH_B_WATER.toFixed(1)}° です。この角度では、反射光線と屈折光線がちょうど 90° になります。ガラス中の p 電場は反射の向きにまっすぐ放射しなければならなくなりますが、振動する電荷にはそれができません。</p>
      <p>図では、角度が ${M.BR.lo}° から ${M.BR.hi}° まで変わります。正面からは両方の成分が ${(M.R0 * 100).toFixed(0)}% 反射し、θ<sub>B</sub> では p が 0 に下がり、s は ${(f.Rs * 100).toFixed(1)}% です。道路や湖面のぎらつきは、このため主に水平方向に偏光しているので、偏光サングラスは垂直方向の透過軸をもっています。</p>
    `,
    cam: { target: [ST.brewster - 3.5, -3.4, 0], az: 0, el: 6, dist: 40 }, lit: 'reflected', look: {}, scene: 'brewster',
    fig: "ブルースター角",
  },
  {
    kicker: '7.4', title: "複屈折と波長板", sub: "一方向が他方より遅い",
    body: `
      <p class="lede">ある結晶では、一方の軸に沿って偏光した光は、もう一方の軸に沿った光より遅く進みます。その結晶には屈折率が2つあります。方解石では ${M.CC.no.toFixed(3)} と ${M.CC.ne.toFixed(3)} で、あまりに違うので、方解石のブロックを通して見たものは、2つの像に見えます。</p>
      <p>両方の軸がビームを横切るように切り出した薄い板は、遅いほうの成分を、次の位相だけ遅らせます。</p>
      <div class="eq">${tex(String.raw`\Gamma = \frac{2\pi\,\Delta n\, t}{\lambda}`)}</div>
      <p>軸に対して 45° に偏光した光を入れると、2つの成分は等しくなります。<b>1/4 波長板</b>(Γ = π/2)はそれを円偏光に変え、<b>1/2 波長板</b>(Γ = π)はそれを再び直線偏光にして、もう一方の対角線の向きに反転させます。図では、Γ が 0 から π まで変わって戻ります。</p>
      <p>水晶の差はわずか Δ<i>n</i> = ${(M.QZ.ne - M.QZ.no).toFixed(4)} なので、ナトリウム光(${M.QZ.lam} nm)用の 1/4 波長板の厚さは ${M.QUARTER.toFixed(1)} µm です。方解石なら ${M.QUARTER_CALCITE.toFixed(2)} µm で、薄すぎてつくれません。円偏光は、多くの3D映画用メガネが、それぞれの目に別の映像を送る方法です。</p>
    `,
    cam: { target: [ST.plate + 3, 0, 0], az: 22, el: 18, dist: 50 }, lit: 'outLight', look: {}, scene: 'plate',
    fig: "波長板",
  },
  {
    kicker: '7.5', title: "散乱による偏光", sub: "青い空、赤い夕焼け",
    body: `
      <p class="lede">太陽光は、空気分子のそれぞれの中の電子を、その電場に沿って振動させます。振動する電荷は、自分の運動の線に沿った向きを除いて、あらゆる向きに放射します。</p>
      <p>分子は波長よりずっと小さいので、1/λ⁴ に比例して散乱します(レイリー卿、1871年)。450 nm の青い光は、700 nm の赤い光の ${M.BLUE_RED.toFixed(2)} 倍強く散乱され、空は青く光ります。(太陽光には紫が少なく、目も紫に対して感度が低いので、空は紫になりません。)夕焼けでは、光がとても多くの空気を通るので、青の大部分は途中で散乱されて失われ、赤が残ります。</p>
      <p>太陽から 90° の空を見てください。あなたに届く光は、視線を横切る振動からしか来られないので、強く偏光しています。図では、真上へ散乱された光は <i>z</i> に沿ってだけ振れます。そこを見ながら偏光サングラスを回すと、空が暗くなります。ミツバチは、このパターンを読んで方角を知ります。</p>
    `,
    cam: { target: [ST.scatter - 3, -0.8, 0], az: 22, el: 14, dist: 44 }, lit: 'scatterUp', look: {}, scene: 'scatter',
    fig: "レイリー散乱",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const fx = (s, k, fn) => fn(M.T(s, k));
const deg = x => `${x.toFixed(1)}°`;
const pct = x => `${(x * 100).toFixed(1)}%`;
export const PLATES = {
  eY: { text: "電場の y 成分。ビームに沿った余弦波。", facts: () => [] },
  eZ: { text: "z 成分。同じ波が、位相 φ だけ遅れている。", facts: s => fx(s, 'states', c => [['φ', `${(M.phiOf(c) / Math.PI).toFixed(2)}π`]]) },
  eField: { text: "ビームに沿った各点での全電場: y 成分と z 成分を矢印として足したもの。", facts: s => fx(s, 'states', c => [['state', M.stateName(M.phiOf(c))]]) },
  endOn: { text: "ビームを正面から見た図: 電場の先端が1周期でたどる軌跡。直線、円、または楕円。", facts: s => fx(s, 'states', c => [['state', M.stateName(M.phiOf(c))]]) },
  unpol: { text: "無偏光。電場はランダムに変わる向きに振れる。", facts: () => [['intensity', 'I₀']] },
  pol1: { text: "1枚目の偏光板。透過軸は垂直。無偏光の半分を通す。", facts: () => [['passes', "½ I₀"]] },
  between: { text: "偏光板の間の光: 1枚目の軸に沿った直線偏光。", facts: () => [['intensity', "½ I₀"]] },
  pol2: { text: "2枚目の偏光板(検光子)。1枚目から θ だけ回してある。", facts: s => fx(s, 'malus', c => [['θ', deg(M.malusAngle(c))]]) },
  after: { text: "両方を通った光: 2枚目の軸に沿って偏光し、強度は ½ I₀ cos² θ。", facts: s => fx(s, 'malus', c => [['intensity', `${(0.5 * M.malus(M.malusAngle(c))).toFixed(3)} I₀`]]) },
  malusPlot: { text: "マリュスの法則: 2枚の偏光板の間の角度に対する、両方を通った強度。", facts: s => fx(s, 'malus', c => [['θ', deg(M.malusAngle(c))], ["cos² θ", M.malus(M.malusAngle(c)).toFixed(3)]]) },
  glass: { text: `ガラス、n = ${M.BR.n2.toFixed(2)}。`, facts: () => [["ブルースター角", deg(M.TH_B)]] },
  incident: { text: "届く無偏光: s(紙面に垂直)と p(紙面内)の成分が等しい。", facts: s => fx(s, 'brewster', c => [['θ', deg(M.brTheta(c))]]) },
  reflected: { text: "反射光。p 成分はブルースター角で消え、純粋に s 偏光になる。", facts: s => fx(s, 'brewster', c => { const r = M.fresnel(M.brTheta(c)); return [["s 反射", pct(r.Rs)], ["p 反射", pct(r.Rp)]]; }) },
  refracted: { text: "ガラスに入る光。スネルの法則で法線に近づくように曲がる。", facts: s => fx(s, 'brewster', c => [["屈折角", deg(M.snellT(M.brTheta(c)))]]) },
  fresnelPlot: { text: "空気からガラスへの、各角度での s 光と p 光の反射の割合(フレネルの式)。p の曲線はブルースター角でゼロに触れる。", facts: () => [['head-on', pct(M.R0)], ["p がゼロになるのは", deg(M.TH_B)]] },
  plate: { text: "波長板: 複屈折をもつ結晶の薄片で、2つの軸がビームを横切る。", facts: s => fx(s, 'plate', c => [['Γ', `${(M.gammaOf(c) / (2 * Math.PI)).toFixed(3)} λ`], ["水晶の厚さ", `${M.thickOf(M.gammaOf(c)).toFixed(1)} µm`]]) },
  axes: { text: "速軸(赤)と遅軸(青)。遅軸に沿って偏光した光は遅れる。", facts: () => [["水晶、速軸", `n = ${M.QZ.no}`], ["水晶、遅軸", `n = ${M.QZ.ne}`]] },
  inLight: { text: "届く光。軸に対して 45° の直線偏光。", facts: () => [] },
  outLight: { text: "出ていく光。遅い成分が Γ だけ遅れる。", facts: s => fx(s, 'plate', c => [['Γ', `${(M.gammaOf(c) / (2 * Math.PI)).toFixed(3)} λ`]]) },
  exitEnd: { text: "出ていく光を正面から見た図: Γ = 0 では直線、1/4 波長では円、1/2 波長ではもう一方の対角線。", facts: () => [["1/4 波長の水晶", `${M.QUARTER.toFixed(1)} µm`]] },
  sunlight: { text: "太陽光、無偏光。電場は y 方向と z 方向に等しい割合で振れる。", facts: () => [] },
  molecule: { text: "空気分子。波長の約千分の一の大きさ。その電子が電場とともに振れて放射する。", facts: () => [] },
  scatterUp: { text: "真上へ散乱された光。y 方向の振動は自分の線に沿っては放射できないので、z 成分だけがこちらへ来る。つまり偏光している。", facts: () => [] },
  forward: { text: "進み続けるビーム。青い光が少し散乱されて失われている。", facts: () => [] },
  scatterPlot: { text: "波長に対するレイリー散乱。700 nm の赤い光と比べている。", facts: s => fx(s, 'scatter', c => [['λ', `${M.lamOf(c).toFixed(0)} nm`], ['relative', `${M.rayleighRel(M.lamOf(c)).toFixed(2)}×`]]) },
};
