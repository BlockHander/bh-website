// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const g = x => +x.toFixed(2) + '';
const O = M.MIC, T = M.TEL;

export const PAGES = [
  {
    kicker: "第4章", title: "光学機器", sub: "目、拡大鏡、顕微鏡、望遠鏡",
    body: `
      <p class="lede">光学機器は、最後の像が目で使える位置にできて、より大きく、あるいはより明るく、またはその両方になるように並べた、数枚のレンズです。</p>
      <p>図では、望遠鏡が星からの平行光を焦点距離の長い対物レンズに通して1点に集め、焦点距離の短い接眼レンズから送り出します。光は再び平行になりますが、${Math.abs(M.TEL_M)} 倍だけ傾きが大きくなっています。星が空を動くと、その像はそれだけ大きく振れます。</p>
      <p>この章は、ほかのすべてが役立てられる器官である目から始め、第3章のレンズを使って、拡大鏡、複合顕微鏡、望遠鏡を組み立て、最後に、それらすべてを制限するものを扱います。つまり、どれだけの光が入るか、そして実際のレンズがどれだけ鋭く焦点を結べるかです。</p>
    `,
    cam: { target: [ST.telescope + 6.8, 0, 0], az: 0, el: 6, dist: 54 }, lit: 'telOut', look: {}, scene: 'telescope',
    fig: "屈折望遠鏡",
  },
  {
    kicker: '4.1', title: "眼", sub: "屈折力を変えられるレンズ",
    body: `
      <p class="lede">目は2つの要素で焦点を合わせます。光を曲げる働きの約3分の2を担う曲面の角膜と、その奥の水晶体です。網膜が ${M.RETINA} cm 奥にある1枚の薄いレンズとみなすと(<b>簡略眼</b>)、無限遠に合わせたリラックスした目の屈折力は次のようになります。</p>
      <div class="eq">${tex(String.raw`P = \frac{1}{${(M.RETINA / 100).toFixed(4)}\ \text{m}} = ${M.P_RELAXED.toFixed(1)}\ \text{D}`)}</div>
      <p>像までの距離は一定なので、近くの物体に焦点を合わせるには、目は水晶体を強くしなければなりません。筋肉が水晶体を丸くふくらませます。これが<b>調節</b>です。標準の<b>近点</b> ${M.NEAR} cm に焦点を合わせるには、屈折力が 1/${(M.NEAR / 100).toFixed(2)} m = ${M.ACCOMMODATION.toFixed(1)} D だけ増え、${M.P_NEAR.toFixed(1)} D になる必要があります。図では、物体が遠くから ${M.NEAR} cm まで近づき、水晶体が厚くなって像を網膜上に保ちます。</p>
      <p>この範囲は年齢とともにせまくなり、60歳ごろには約 1 D になります。老眼鏡が中年になって必要になるのはこのためです(<b>老視</b>)。</p>
      <p><b>近視</b>の目は、長さに対して屈折力が強すぎ、<b>遠点</b>より遠くに焦点を合わせられません。遠点が ${M.MYOPE.far} cm のとき、凹レンズは遠くの物体を ${M.MYOPE.far} cm 先にあるように見せる必要があるので、<i>f</i> = ${f(M.MYOPE_F, 0)} cm、<i>P</i> = ${f(M.MYOPE_P, 1)} D となります。近点が ${M.HYPER.near} cm の<b>遠視</b>の目には、${M.NEAR} cm 先の本のページの像を ${M.HYPER.near} cm のところにつくる凸レンズが必要です。</p>
      <div class="eq">${tex(String.raw`\frac{1}{f} = \frac{1}{${M.NEAR}} - \frac{1}{${M.HYPER.near}} \;\Rightarrow\; f = ${M.HYPER_F.toFixed(1)}\ \text{cm},\ P = +${M.HYPER_P.toFixed(1)}\ \text{D}`)}</div>
    `,
    cam: { target: [ST.eye - 1.7, 0, 0], az: 0, el: 6, dist: 42 }, lit: 'eyeLens', look: {}, scene: 'eye',
    fig: "目は調節する",
  },
  {
    kicker: '4.2', title: "拡大鏡", sub: "大きさではなく角度を大きくする",
    body: `
      <p class="lede">ものがどれだけ大きく見えるかは、目で見込む角度で決まります。近づけると角度は大きくなりますが、目は ${M.NEAR} cm より近くには焦点を合わせられません。凸レンズを使えば、それでも近づけて見られます。</p>
      <p>物体をレンズの焦点に置くと、光線は平行になって出ます。リラックスした目には無限遠の虚像が見え、見込む角度は <i>h</i>/${M.NEAR} cm ではなく <i>h</i>/<i>f</i> になります。<b>角倍率</b>は次のとおりです。</p>
      <div class="eq">${tex(String.raw`m_\theta = \frac{${M.NEAR}\ \text{cm}}{f} = \frac{${M.NEAR}}{${M.MAG.f}} = ${M.MAG_INF}`)}</div>
      <p>物体を <i>F</i> の少し内側の ${M.MAG_SO_NEAR.toFixed(2)} cm へ動かすと、虚像は目が焦点を合わせられる最も近い ${M.NEAR} cm まで近づき、倍率は 1 + ${M.NEAR}/<i>f</i> = ${M.MAG_NEAR} に上がります。図では、物体が ${M.MAG_SO_NEAR.toFixed(2)} cm と ${M.MAG.far} cm の間を動き、破線の光線をたどると、物体と同じ側のレンズから ${M.NEAR} cm と ${f(-M.imageAt(M.MAG.f, M.MAG.far), 0)} cm の間に、大きな正立像があります。物体を <i>F</i> まで押し出すと、その像は無限遠へ遠ざかります。</p>
      <p>焦点距離が短いほど拡大率は大きくなりますが、強い単レンズはひどくゆがみます。実用的な拡大鏡は約 10× までです。それ以上には、2枚のレンズのほうが適しています。</p>
    `,
    cam: { target: [ST.magnifier - 6.3, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'magImage', look: {}, scene: 'magnifier',
    fig: "拡大鏡",
  },
  {
    kicker: '4.3', title: "複合顕微鏡", sub: "2段階の拡大",
    body: `
      <p class="lede">顕微鏡の<b>対物レンズ</b>は焦点距離の短いレンズで、焦点のすぐ外に置いた試料の、拡大された倒立実像をつくります。拡大鏡である<b>接眼レンズ</b>が、その像をさらに拡大します。</p>
      <p>図では、対物レンズは <i>f</i> = ${O.fo} cm、試料は ${O.so} cm にあるので、最初の像は次の位置にできます。</p>
      <div class="eq">${tex(String.raw`s_i = \frac{1}{1/${O.fo} - 1/${O.so}} = ${M.MIC_SI.toFixed(0)}\ \text{cm}, \qquad m_o = -\frac{${M.MIC_SI.toFixed(0)}}{${O.so}} = ${f(M.MIC_MO, 0)}`)}</div>
      <p>接眼レンズ(<i>f</i> = ${O.fe} cm)は、その像が焦点にくるように、対物レンズから ${M.MIC_X.toFixed(1)} cm のところに置かれます。そのため光は平行に出て、接眼レンズは ${M.NEAR}/${O.fe} = ${M.MIC_ME}× を加えます。全体の倍率はその積で、${f(M.MIC_M, 0)} です。</p>
      <p>実際の機器では、最初の像は対物レンズの焦点から標準の<b>鏡筒長</b> <i>L</i> だけ先にできるので、次のようになります。</p>
      <div class="eq">${tex(String.raw`M = -\frac{L}{f_o}\cdot\frac{${M.NEAR}\ \text{cm}}{f_e} = -\frac{${M.LAB.L}}{${M.LAB.fo}}\cdot\frac{${M.NEAR}}{${M.LAB.fe}} = ${f(M.LAB_M, 0).replace('−', '-')}`)}</div>
      <p>これは、${M.LAB.L * 10} mm の鏡筒、${M.LAB.fo * 10} mm の対物レンズ(40× と刻印)、${M.LAB.fe * 10} mm の接眼レンズ(10×)の場合です。約 1000× より大きく拡大しても、それ以上細部は見えません。回折(第6章)によって、光の波長のおよそ半分より細かいものはぼけてしまうからです。</p>
    `,
    cam: { target: [ST.microscope + 7.2, 0, 0], az: 0, el: 6, dist: 44 }, lit: 'micRays', look: {}, scene: 'microscope',
    fig: "複合顕微鏡",
  },
  {
    kicker: '4.4', title: "望遠鏡", sub: "角度を拡大する",
    body: `
      <p class="lede">星は事実上、無限遠にあります。その光は、星の角度 θ だけ傾いた平行光線として届きます。望遠鏡の対物レンズは、それらを焦点面上の、軸から <i>f</i><sub>o</sub> tan θ だけ離れた1点に集めます。</p>
      <p>接眼レンズは同じ焦点面を共有しているので(鏡筒の長さは <i>f</i><sub>o</sub> + <i>f</i><sub>e</sub>)、光は再び平行になって新しい角度 θ′ で出ていきます。このとき tan θ′ = (<i>f</i><sub>o</sub>/<i>f</i><sub>e</sub>) tan θ です。角倍率は次のとおりです。</p>
      <div class="eq">${tex(String.raw`M = -\frac{f_o}{f_e} = -\frac{${T.fo}}{${T.fe}} = ${f(M.TEL_M, 0).replace('−', '-')}`)}</div>
      <p>マイナスの符号は、2枚の凸レンズでできた<b>ケプラー式</b>望遠鏡では、空が上下逆に見えることを表します。図では、星が ${f(T.lo)}° と ${f(T.hi)}° の間を動き、出ていく光は ${f(M.telOut(T.hi))}° と ${f(M.telOut(T.lo))}° の間で振れます。<b>ガリレオ式</b>望遠鏡は、焦点の手前に置いた凹レンズの接眼レンズを使い、オペラグラスのように正立像が見えます。</p>
      <p>対物レンズ ${M.SCOPE.fo} mm、接眼レンズ ${M.SCOPE.fe} mm の小さな屈折望遠鏡は ${M.SCOPE_M}× に拡大します。直径約 ${M.MOON}° の満月は、視野の ${(M.MOON * M.SCOPE_M).toFixed(0)}° を占めます。ただし、倍率が一番大切なわけではありません。望遠鏡のより大きな役目は、対物レンズの面積に比例する集光と、直径に比例する細部の分解です(第6章)。</p>
    `,
    cam: { target: [ST.telescope + 6.8, 0, 0], az: 0, el: 6, dist: 54 }, lit: 'telImage', look: {}, scene: 'telescope',
    fig: "屈折望遠鏡",
  },
  {
    kicker: '4.5', title: "絞りと収差", sub: "F値と、レンズ1枚では足りない理由",
    body: `
      <p class="lede"><b>開口絞り</b>は、カメラのレンズの虹彩絞りや目の瞳孔のように、レンズが受け入れる光線の束を制限します。その直径 <i>D</i> が<b>F値</b>を決めます。</p>
      <div class="eq">${tex(String.raw`N = \frac{f}{D}`)}</div>
      <p>像の各点に届く光は、絞りの面積を像の面積で割ったものに比例し、<i>D</i>²/<i>f</i>²、つまり 1/<i>N</i>² に比例します。カメラの絞りは √2 ずつ変わります。${M.STOPS.map(n => `<i>f</i>/${n}`).join(', ')}。1段ごとに光は半分になります。<i>f</i>/2.8 から <i>f</i>/4 では、(4/2.8)² = ${M.lightRatio(2.8, 4).toFixed(2)} 倍に減ります。絞りを小さくすると、光の円錐が細くなるので被写界深度も深くなります。</p>
      <p>実際のレンズには<b>収差</b>があります。縁を通る光線は、中心を通る光線より手前で焦点を結び(第2章の鏡の球面収差と同じ)、また分散も起こります。第1章のフリントガラスの単レンズは、黄色い光で <i>f</i> = ${M.AP.f} cm のとき、青い光を次の位置に集めます。</p>
      <div class="eq">${tex(String.raw`f_F = f_d\,\frac{n_d - 1}{n_F - 1} = ${M.F_BLUE.toFixed(2)}\ \text{cm}`)}</div>
      <p>赤い光は ${M.F_RED.toFixed(2)} cm で、両者は ${(M.LCA * 10).toFixed(1)} mm 離れます。これが<b>色収差</b>で、すべての縁に色のふちどりができます。図では、絞りが開閉します。色ごとの焦点の位置は変わりませんが、その間のぼけは <i>D</i> とともに大きくなります。解決策は<b>色消しダブレット</b>で、凸レンズのクラウンガラスに、弱い凹レンズのフリントガラスを貼り合わせたもので、2つの波長で分散が打ち消し合います。最初のものはチェスター・ムーア・ホールが1730年代につくり、ジョン・ドロンドが1758年に特許を取りました。</p>
    `,
    cam: { target: [ST.aperture + 6, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'stop', look: {}, scene: 'aperture',
    fig: "開口絞りと色収差",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cm = x => `${f(x)} cm`, deg = x => `${f(x, 2)}°`;
const fx = (s, k, fn) => fn(M.T(s, k));
export const PLATES = {
  globe: { text: `簡略眼として描いた目。1枚のレンズの ${M.RETINA} cm 後ろに網膜がある。`, facts: () => [["レンズから網膜まで", cm(M.RETINA)]] },
  retina: { text: "目の奥にある光に敏感な層、網膜。像がここに結ばれるとくっきり見える。", facts: () => [["像までの距離", cm(M.RETINA)]] },
  eyeLens: { text: "角膜と水晶体を合わせた、目の焦点を合わせる力。近くの物体では、筋肉が水晶体を丸くして屈折力を増やす。", facts: s => fx(s, 'eye', c => { const V = M.eyeV(c); return [['object', Number.isFinite(M.eyeS(V)) ? cm(M.eyeS(V)) : "遠方"], ['power', `${(M.P_RELAXED + V).toFixed(1)} D`]]; }) },
  eyeRays: { text: "正面の1点から出た光線。点が近いほど届くときの広がりが大きく、レンズはそれだけ強く曲げなければならない。", facts: s => fx(s, 'eye', c => [["広がり(バージェンス)", `${M.eyeV(c).toFixed(2)} D`]]) },
  magLens: { text: `拡大鏡、f = +${M.MAG.f} cm。`, facts: () => [['f', cm(M.MAG.f)], ["像は ∞ に", `${M.MAG_INF}×`], ["像は 25 cm に", `${M.MAG_NEAR}×`]] },
  magObject: { text: `高さ ${M.MAG.h} cm の物体が、F と ${M.MAG_SO_NEAR.toFixed(2)} cm の間を動く。`, facts: s => fx(s, 'magnifier', c => [["<i>s</i><sub>o</sub>", cm(M.magSo(c))]]) },
  magImage: { text: "虚像。正立で、拡大されていて、目が焦点を合わせられるほど遠くにある。", facts: s => fx(s, 'magnifier', c => { const so = M.magSo(c), si = M.imageAt(M.MAG.f, so); return [["<i>s</i><sub>i</sub>", Math.abs(si) > 1e4 ? '∞' : cm(si)], ["角倍率", `${(M.NEAR / M.MAG.f + (Math.abs(si) > 1e4 ? 0 : M.NEAR / Math.abs(si))).toFixed(2)}×`]]; }) },
  magRays: { text: "先端から出る2本の光線。1本は軸に平行で、反対側の F を通って出る。もう1本は中心を通ってまっすぐ進む。逆にたどると、虚像の位置で交わる。", facts: () => [] },
  objective: { text: `対物レンズ、f = ${O.fo} cm。試料の拡大された倒立実像をつくる。`, facts: () => [["<i>f</i><sub>o</sub>", cm(O.fo)], ["<i>m</i><sub>o</sub>", f(M.MIC_MO, 0)]] },
  eyepiece: { text: `接眼レンズ、f = ${O.fe} cm、対物レンズから ${M.MIC_X.toFixed(1)} cm。最初の像のための拡大鏡。`, facts: () => [["<i>f</i><sub>e</sub>", cm(O.fe)], ["<i>m</i><sub>e</sub>", `${M.MIC_ME}×`]] },
  specimen: { text: `試料。対物レンズの前 ${O.so} cm にあり、焦点のすぐ外側にある。`, facts: () => [["<i>s</i><sub>o</sub>", cm(O.so)]] },
  micImage: { text: "最初の実像。接眼レンズの焦点にある。", facts: () => [['at', cm(M.MIC_SI)], ['size', `試料の ${Math.abs(M.MIC_MO)}×、倒立`]] },
  micRays: { text: "試料の上端から出る3本の光線。最初の像で交わり、接眼レンズからは、リラックスした目のために平行になって出ていく。", facts: () => [['total', `${f(M.MIC_M, 0)}×`]] },
  telObjective: { text: `対物レンズ、f = ${T.fo} cm。`, facts: () => [["<i>f</i><sub>o</sub>", cm(T.fo)]] },
  telEyepiece: { text: `接眼レンズ、f = ${T.fe} cm、対物レンズの ${T.fo + T.fe} cm 後ろ。`, facts: () => [["<i>f</i><sub>e</sub>", cm(T.fe)], ['M', f(M.TEL_M, 0)]] },
  telImage: { text: "星の像。2つのレンズが共有する焦点面上の1点。", facts: s => fx(s, 'telescope', c => [['height', cm(T.fo * Math.tan(M.telA(c) * Math.PI / 180))]]) },
  telIn: { text: "遠くの星からの平行光。小さな角度で届く。", facts: s => fx(s, 'telescope', c => [['θ', deg(M.telA(c))]]) },
  telOut: { text: "接眼レンズから出る光。再び平行になり、軸の反対側へより大きな角度で出る。見える像は倒立している。", facts: s => fx(s, 'telescope', c => [['θ′', deg(-M.telOut(M.telA(c)))], ["tan θ′ / tan θ", f(M.TEL_M, 0)]]) },
  apLens: { text: `高屈折率のフリントガラスの単レンズ、黄色い光で f = ${M.AP.f} cm。`, facts: () => [["f(青)", cm(M.F_BLUE)], ["f(赤)", cm(M.F_RED)]] },
  stop: { text: "開口絞り。直径 D まで開くと、D² に比例して光が入り、つまり 1/N² に比例する。", facts: s => fx(s, 'aperture', c => { const D = M.apD(c); return [['D', cm(D)], ['N', `f/${M.fNumber(D).toFixed(1)}`]]; }) },
  apRed: { text: "赤い光。ガラスによる曲がり方が最も小さいので、焦点は最も遠くになる。", facts: () => [['focus', cm(M.F_RED)]] },
  apBlue: { text: "青い光。ガラスによる曲がり方が最も大きいので、焦点は最も近くになる。", facts: () => [['focus', cm(M.F_BLUE)], ["赤 − 青", cm(M.LCA)]] },
};
