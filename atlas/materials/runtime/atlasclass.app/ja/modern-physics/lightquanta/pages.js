// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };

export const PAGES = [
  {
    kicker: "第4章", title: "粒子としての光", sub: "黒体、光電子、X線、コンプトン効果",
    body: `
      <p class="lede">1900年には、光は波でした。回折し、干渉し、マクスウェルの方程式に従います。ところがいくつかの実験は、それに合いませんでした。どれも、ある奇妙な考えで説明できます。光のエネルギーは塊、つまり<b>光子</b>として届き、それぞれが次のエネルギーをもつというものです。</p>
      <div class="eq">${tex(String.raw`E = hf = \frac{hc}{\lambda}, \qquad p = \frac{h}{\lambda}`)}</div>
      <p>ここで、プランク定数は <i>h</i> = 6.626 × 10<sup>−34</sup> J·s です。原子で使う単位では <i>hc</i> = ${M.HC.toFixed(0)} eV·nm で、${M.EX2.lam} nm の紫色の光子は ${f(M.EX2_E, 2)} eV をもちます。</p>
      <p>この図は証拠を順にたどります。熱い物体の輝き、金属からたたき出される電子、X線とそのはっきりした限界、ビリヤードの球のように電子に当たって跳ね返るX線、そして物質に変わる光子です。</p>`,
    cam: { target: [ST.photo + 0.4, 0.2, 0], az: 0, el: 4, dist: 33 }, lit: 'photons', look: {}, scene: 'photo',
    fig: "光が金属から電子をたたき出す",
  },
  {
    kicker: '4.1', title: "黒体放射", sub: "プランクの量子",
    body: `
      <p class="lede">どんな物体も、温度で決まるスペクトルで光っています。入ってくる光をすべて吸収する理想的な物体、<b>黒体</b>は、物質によらない共通の曲線で光ります。高温の物体はどの波長でも明るく、ピークは短い波長側に動きます。これが<b>ウィーンの変位則</b>です。</p>
      <div class="eq">${tex(String.raw`\lambda_{\max}T = 2.898\times 10^{-3}\ \text{m}\cdot\text{K}`)}</div>
      <p>単位面積あたりの全放射パワーは <i>σT</i><sup>4</sup> に比例して増えます(ステファン・ボルツマンの法則、σ = 5.670 × 10<sup>−8</sup> W/m<sup>2</sup>·K<sup>4</sup>)。</p>
      <p><b>例。</b>太陽の表面は ${M.SUN_T} K なので、ピークは青緑色の ${f(M.SUN_PEAK, 0)} nm にあり、1平方メートルあたり ${sci(M.SUN_FLUX)} W を放射します。皮膚は ${M.BODY_T} K で、ピークは赤外線の ${f(M.BODY_PEAK, 2)} μm にあり、サーモグラフィーカメラが見ているのはこの光です。</p>
      <p>古典物理学では、熱い空洞の中の光のすべてのモードに、エネルギーが等しく分配されます。短い波長ではモードが無限にあるので、紫外線に向かって明るさが限りなく増えると予測してしまいます(灰色の曲線)。これが<b>紫外発散</b>です。1900年、プランクは、エネルギーが量子 <i>hf</i> の単位でしかやり取りされないと仮定して、正しい曲線を見つけました。短い波長の量子は、使える熱エネルギー <i>kT</i> より高くつくので、それらのモードはほとんど励起されず、曲線は下がります。</p>`,
    cam: { target: [ST.blackbody - 0.4, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'planck', look: {}, scene: 'blackbody',
    fig: "プランクの曲線と紫外発散",
  },
  {
    kicker: '4.2', title: "光電効果", sub: "Kmax = hf − φ",
    body: `
      <p class="lede">きれいな金属に光を当てると、電子がたたき出されます。波の考え方では説明できない事実が3つあります。<b>限界振動数</b>より低いと、どんなに明るい光でも電子は出ません。電子の最大エネルギーは、明るさではなく振動数で決まります。そして、暗い光でもすぐに電子が出ます。</p>
      <p>1905年のアインシュタインの説明では、光子は1個ごとにエネルギー <i>hf</i> のすべてを電子1個に与え、電子は脱出するために少なくとも<b>仕事関数</b> φ を使います。</p>
      <div class="eq">${tex(String.raw`K_{\max} = hf - \phi = eV_{\text{stop}}`)}</div>
      <p>光が明るいと光子が増えるので電子も増えますが、速くはなりません。最も速い電子を止める阻止電圧 <i>V</i><sub>stop</sub> から <i>K</i><sub>max</sub> がわかります。<i>f</i> に対してグラフにすると、どの金属でも傾き <i>h</i> の直線になります。これが1916年のミリカンによる <i>h</i> の測定です。</p>
      <p><b>例。</b>ナトリウムの φ は ${M.NA.phi} eV です。限界振動数は <i>f</i><sub>0</sub> = φ/<i>h</i> = ${sci(M.F0)} Hz、波長にすると λ = ${f(M.L0, 0)} nm です。${M.EX2.lam} nm の紫色の光では、</p>
      <div class="eq">${tex(String.raw`E = \frac{${M.HC.toFixed(0)}\ \text{eV}\cdot\text{nm}}{${M.EX2.lam}\ \text{nm}} = ${M.EX2_E.toFixed(2)}\ \text{eV}, \qquad K_{\max} = ${M.EX2_E.toFixed(2)} - ${M.NA.phi} = ${M.EX2_K.toFixed(2)}\ \text{eV}`)}</div>
      <p>阻止電圧は ${f(M.EX2_K, 2)} V で、最も速い電子は ${sci(M.EX2_V, 1)} m/s で飛び出します。650 nm(1.91 eV)の赤い光では、電子は1つも出ません。</p>`,
    cam: { target: [ST.photo + 0.4, 0.2, 0], az: 0, el: 4, dist: 33 }, lit: 'kline', look: {}, scene: 'photo',
    fig: "Kmax は明るさではなく振動数で増える",
  },
  {
    kicker: '4.3', title: "X線", sub: "光電効果の逆",
    body: `
      <p class="lede">X線管では、電圧 <i>V</i> で加速された電子が金属のターゲットに衝突します。急に減速するとき、電子はX線を出します。これは制動放射(<i>bremsstrahlung</i>、「ブレーキの放射」)とよばれる連続スペクトルで、その上にターゲットの原子による鋭い線が重なります。</p>
      <p>スペクトルは、ある最短波長でぴたりと止まります。そこは、電子1個が運動エネルギー <i>eV</i> のすべてを光子1個に渡した所です。</p>
      <div class="eq">${tex(String.raw`\lambda_{\min} = \frac{hc}{eV}`)}</div>
      <p><b>例。</b>${M.EX3.kv} kV では、λ<sub>min</sub> = ${M.HC.toFixed(0)} eV·nm / ${M.EX3.kv * 1000} eV = ${f(M.EX3_L, 4)} nm、つまり ${f(M.EX3_L * 1000, 1)} pm です。電圧を上げると限界は短い波長側に動きますが、銅の線(K<sub>α</sub> は ${M.CU.ka} nm)は原子に固有なので動きません。</p>
      <p>X線の波長は原子の間隔と同程度なので、結晶は回折格子として働きます。間隔 <i>d</i> の隣り合う面で反射した線は、余分に 2<i>d</i> sin θ だけ進み、それが波長の整数倍のとき強め合います。これが<b>ブラッグの法則</b>です。</p>
      <div class="eq">${tex(String.raw`2d\sin\theta = n\lambda`)}</div>
      <p>岩塩(<i>d</i> = ${M.NACL.d} nm)に銅の K<sub>α</sub> を当てると、1次は θ = ${f(M.BRAGG, 1)}°、2次は ${f(M.BRAGG2, 1)}° で反射します。</p>`,
    cam: { target: [ST.xray - 1.0, -0.6, 0], az: 0, el: 4, dist: 38 }, lit: 'cutoff', look: {}, scene: 'xray',
    fig: "hc/eV での鋭い限界",
  },
  {
    kicker: '4.4', title: "コンプトン効果", sub: "光子は運動量をもつ",
    body: `
      <p class="lede">1923年、アーサー・コンプトンは、黒鉛のゆるく束縛された電子でX線を散乱させ、散乱後のX線の波長が、角度だけで決まる量だけ長くなることを見つけました。波はこうは振る舞いません。ビリヤードの球はこう振る舞います。</p>
      <p>X線を運動量 <i>h</i>/λ の光子として、静止した電子との衝突を考え、相対論的なエネルギーと運動量を保存させます(第3章)。結果は次のとおりです。</p>
      <div class="eq">${tex(String.raw`\lambda' - \lambda = \frac{h}{m_e c}(1 - \cos\theta), \qquad \frac{h}{m_e c} = ${M.LC}\ \text{pm}`)}</div>
      <p><b>例。</b>波長 λ = ${M.EX4.lam} pm のモリブデンのX線を ${M.EX4.th}° に散乱させると、散乱後は ${f(M.EX4_L2, 1)} pm になります。そのエネルギーは ${f(M.EX4_E, 2)} keV から ${f(M.EX4_E2, 2)} keV に下がり、残りの ${f(M.EX4_K, 2)} keV を電子が反跳で受け取ります。</p>
      <p>波長のずれは 2<i>h</i>/<i>m<sub>e</sub>c</i> = ${f(2 * M.LC, 2)} pm を超えることはなく、そのため光ではまったく見えません。500 nm の波長に対しては 100,000 分の1です。(図では、波長の変化を実際よりずっと大きく描いています。)</p>`,
    cam: { target: [ST.compton - 0.3, 0, 0], az: 0, el: 4, dist: 34 }, lit: 'scattered', look: {}, scene: 'compton',
    fig: "光子が電子に当たって跳ね返る",
  },
  {
    kicker: '4.5', title: "対生成と対消滅", sub: "光が物質に変わり、また光に戻る",
    body: `
      <p class="lede">十分なエネルギーをもつガンマ線が原子核の近くを通ると、消えてなくなり、その代わりに電子とその反粒子の<b>陽電子</b>が現れることがあります。陽電子は電子と同じ質量で、反対の電荷をもつので、磁場の中では2つが逆向きに曲がります(1932年にアンダーソンはこの方法で陽電子を発見しました)。</p>
      <p>光子は2つの静止エネルギーの両方をまかなう必要があるので、しきい値は次のとおりです。</p>
      <div class="eq">${tex(String.raw`E_\gamma \ge 2m_ec^2 = ${M.THRESH.toFixed(3)}\ \text{MeV}`)}</div>
      <p><b>例。</b>${f(M.EX5.E, 2)} MeV のガンマ線は、${f(M.EX5.E, 2)} − ${M.THRESH.toFixed(3)} = ${f(M.EX5_K, 3)} MeV の運動エネルギーを2つで分け合う対をつくります。</p>
      <p>原子核が必要です。光子では <i>E</i> = <i>pc</i> ですが、質量をもつ粒子の対ではどれも <i>E</i> &gt; <i>pc</i> になります。何もない空間では、エネルギーと運動量を同時に保存できないのです。原子核が余った運動量を引き受け、そのときのエネルギーはごくわずかなので無視できます。</p>
      <p>逆のことも起こります。ゆっくりした陽電子が電子に出会うと、両方が消えて ${f(M.ANN_E, 0)} keV のガンマ線2本になり、全運動量がゼロのままになるよう背中合わせに飛び去ります。PET 装置は、この光子の対を検出して、トレーサーの位置を突き止めます。</p>`,
    cam: { target: [ST.pair, 0.2, 0], az: 0, el: 4, dist: 31 }, lit: 'pairs', look: {}, scene: 'pair',
    fig: "ガンマ線が電子と陽電子になる",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  visible: { text: "可視光の帯域、0.38 から 0.75 μm。6000 K 付近の星はこの内側にピークをもつ。", facts: () => [['violet', "0.38 μm"], ['red', "0.75 μm"]] },
  fixed: { text: "4000、5000、6000 K でのプランクの曲線。どの波長でも、温度が高いほど上にある。", facts: () => [["ピーク、4000 K", `${M.peakUm(4000).toFixed(3)} μm`], ["ピーク、6000 K", `${M.peakUm(6000).toFixed(3)} μm`]] },
  planck: { text: "現在の温度でのプランクの法則。6000 K のピークが 1 になるようにスケールしてある。", facts: s => { const T = M.bbT(s.c); return [['T', `${T.toFixed(0)} K`], ['λmax', `${M.peakUm(T).toFixed(3)} μm`], ['σT⁴', `${sci(M.SIGMA * T ** 4)} W/m²`]]; } },
  rj: { text: "古典物理学の答え、レイリー・ジーンズの法則。長い波長では合っているが、短い波長では限りなく増えて不合理になる。", facts: () => [["に比例して増える", '1/λ⁴']] },
  wien: { text: "温度が変わるときにピークがたどる道筋：λmax T = 2.898 × 10⁻³ m·K。", facts: () => [["太陽", `${f(M.SUN_PEAK, 0)} nm`], ['skin', `${f(M.BODY_PEAK, 2)} μm`]] },
  plate: { text: "きれいなナトリウムの表面。電子が脱出するには仕事関数が必要。", facts: () => [['φ', `${M.NA.phi} eV`], ['threshold', `${f(M.L0, 0)} nm`]] },
  photons: { text: "現在の振動数の光子。明るさによらず、エネルギーは hf。", facts: s => { const fq = M.peF(s.c); return [['f', `${(fq / 1e14).toFixed(2)} × 10¹⁴ Hz`], ['λ', `${(M.C / fq * 1e9).toFixed(0)} nm`], ['hf', `${(M.H_EV * fq).toFixed(2)} eV`]]; } },
  electrons: { text: "吸収された光子1個につき1個の光電子。最も速いものは Kmax = hf − φ をもつ。", facts: s => { const k = M.kmax(M.peF(s.c)); return [["Kmax", k > 0 ? `${k.toFixed(2)} eV` : "放出なし"]]; } },
  kline: { text: "振動数に対する Kmax：傾き h の直線で、限界振動数 f₀ でゼロを横切り、−φ まで延長してある。", facts: () => [['slope', "4.14 × 10⁻¹⁵ eV/Hz"], ['f₀', `${(M.F0 / 1e14).toFixed(2)} × 10¹⁴ Hz`]] },
  spectrum: { text: "銅ターゲットの管のスペクトル：制動放射と、銅の Kα 線、Kβ 線。", facts: s => [['V', `${M.xrV(s.c).toFixed(1)} kV`], ["Kα", `${M.CU.ka} nm`], ["Kβ", `${M.CU.kb} nm`]] },
  cutoff: { text: "管がつくれる最短の波長：電子1個の運動エネルギー eV のすべてが光子1個になる。", facts: s => { const kv = M.xrV(s.c); return [['V', `${kv.toFixed(1)} kV`], ['λmin', `${(M.lmin(kv) * 1000).toFixed(1)} pm`]]; } },
  crystal: { text: "岩塩：ナトリウムイオンと塩化物イオンが 0.282 nm 間隔の面に並ぶ。", facts: () => [['d', `${M.NACL.d} nm`]] },
  bragg: { text: "隣り合う面で反射する2本の線。下の線は 2d sin θ だけ余分に進み(青)、それが波長の整数倍のとき強め合う。", facts: () => [['λ', `${M.CU.ka} nm`], ["θ、1次", `${f(M.BRAGG, 1)}°`], ["θ、2次", `${f(M.BRAGG2, 1)}°`]] },
  incoming: { text: "入射するX線の光子。", facts: () => [['λ', `${M.EX4.lam} pm`], ['E', `${f(M.EX4_E, 2)} keV`]] },
  scattered: { text: "散乱された光子。波長が長くなっている(変化は実際よりずっと大きく描いてある)。", facts: s => { const a = M.coAngle(s.c), l = M.EX4.lam + M.dLam(a); return [['θ', `${a}°`], ['λ′', `${l.toFixed(2)} pm`], ['E′', `${(M.HC / l).toFixed(2)} keV`]]; } },
  electron: { text: "光子が失った運動量とエネルギーを受け取って、はじき飛ばされた電子。", facts: s => { const a = M.coAngle(s.c), l = M.EX4.lam + M.dLam(a); return [['K', `${(M.EX4_E - M.HC / l).toFixed(3)} keV`]]; } },
  shift: { text: "角度に対するコンプトンのずれ：正面ではゼロ、90° で 2.43 pm、真後ろで 4.85 pm。", facts: s => { const a = M.coAngle(s.c); return [['θ', `${a}°`], ["Δλ", `${M.dLam(a).toFixed(2)} pm`]]; } },
  nucleus: { text: "重い原子核。単独の光子が対に渡せない運動量を引き受け、エネルギーはほとんど受け取らない。", facts: () => [] },
  gamma: { text: "対生成のしきい値を超えるガンマ線の光子。", facts: () => [['E', `${M.EX5.E.toFixed(2)} MeV`], ['threshold', `${M.THRESH.toFixed(3)} MeV`]] },
  pairs: { text: "電子(青)と陽電子(赤)。紙面に向かう磁場の中で逆向きに曲がり、エネルギーを失ってらせんを描いて内側へ向かう。", facts: () => [["静止エネルギー、各粒子", `${M.ME} MeV`], ["運動エネルギーの配分", `${M.EX5_K.toFixed(3)} MeV`]] },
  annihilation: { text: "ゆっくりした陽電子が電子に出会う。両方が消えて、背中合わせの2つの光子になる。", facts: () => [["光子それぞれ", `${f(M.ANN_E, 0)} keV`], ['λ', `${M.ANN_L.toFixed(2)} pm`]] },
};
