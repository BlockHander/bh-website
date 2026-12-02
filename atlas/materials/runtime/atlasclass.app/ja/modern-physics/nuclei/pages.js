// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const MS = M.MASS;
const lam = Math.LN2 / (M.RA.half * M.YEAR), NRA = M.NA / M.RA.A;

export const PAGES = [
  {
    kicker: "第6章", title: "原子核", sub: "大きさ、結合、崩壊、核分裂と核融合",
    body: `
      <p class="lede">原子核は陽子と中性子、あわせて<b>核子</b>でできていて、陽子どうしの電気的な反発に逆らって、強い核力で束ねられています。原子核は <sup>A</sup>X と書き、陽子が <i>Z</i> 個、中性子が <i>N</i> 個、質量数は <i>A</i> = <i>Z</i> + <i>N</i> です。</p>
      <p>この図は、この章をまとめる1枚のグラフ、<i>A</i> に対する核子あたりの結合エネルギーを示しています。軽い原子核では急に上がり、鉄とニッケルの付近で約 8.8 MeV のピークをつくり、ウランに向かってゆるやかに下がります。原子核は、できるときは上り坂に向かって動きます。軽いものは融合して、重いものは分裂してエネルギーを放出します。</p>
      <p>この章では、原子核の大きさ、壊れる原子核がある理由、放射性崩壊の法則、そして原子力と星を支える数値を見ていきます。</p>`,
    cam: { target: [ST.binding - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'curve', look: {}, scene: 'binding',
    fig: "核子あたりの結合エネルギー",
  },
  {
    kicker: '6.1', title: "大きさと密度", sub: "R = 1.2 fm A^(1/3)",
    body: `
      <p class="lede">ラザフォードのような散乱実験を、もっと速い粒子で行うと、原子核の大きさが測れます。どの原子核も、次の1つの規則に合います。</p>
      <div class="eq">${tex(String.raw`R = R_0A^{1/3}, \qquad R_0 = 1.2\ \text{fm}`)}</div>
      <p>ここで 1 fm = 10<sup>−15</sup> m です。体積 ∝ <i>R</i><sup>3</sup> ∝ <i>A</i> なので、袋に詰めた球のように、核子はどれも同じ広さを占めます。核物質は、ほとんど圧縮できない液体です。</p>
      <p><b>例。</b>鉄56では <i>R</i> = 1.2 × 56<sup>1/3</sup> = ${f(M.radius(56), 2)} fm、ウラン238では ${f(M.radius(238), 2)} fm です。どの原子核も密度は同じで、</p>
      <div class="eq">${tex(String.raw`\rho = \frac{m_u}{\frac43\pi R_0^3} = \frac{1.66\times10^{-27}\ \text{kg}}{\frac43\pi(1.2\times10^{-15}\ \text{m})^3} = ${ts(M.DENS, 1)}\ \text{kg/m}^3`)}</div>
      <p>小さじ1杯分で約10億トンになります。中性子星はこれでできています。</p>`,
    cam: { target: [ST.size - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'u238', look: {}, scene: 'size',
    fig: "縮尺をそろえた4つの原子核",
  },
  {
    kicker: '6.2', title: "結合エネルギー", sub: "核エネルギーを決める曲線",
    body: `
      <p class="lede">原子核の質量は、ばらばらの陽子と中性子の質量の合計より軽くなります(第3章)。その差が結合エネルギーです。原子質量を使うと電子が打ち消し合うので、</p>
      <div class="eq">${tex(String.raw`B = \left(Zm_{\text{H}} + Nm_n - M\right)c^2, \qquad 1\ \text{u} = ${M.U}\ \text{MeV}/c^2`)}</div>
      <p><b>例。</b>ヘリウム4：2(${M.MH}) + 2(${M.MN}) − ${MS.He4} = ${f(2 * M.MH + 2 * M.MN - MS.He4, 6)} u なので、<i>B</i> = ${f(M.HE_B, 1)} MeV、核子あたり ${f(M.HE_B / 4, 2)} MeV です。これほど軽い原子核にしては、並外れて強く結びついています。</p>
      <p>核子あたりの <i>B</i>/<i>A</i> は、軽い原子核では、加わった核子が結びつく相手が増えるため急に上がり、ニッケル62(${f(M.NI_BA, 3)} MeV)と鉄56(${f(M.FE_BA, 3)} MeV)でピークになります。それより先では、陽子の反発が原子核全体に届くのに対して強い力は近くの核子にしか届かないため、反発がしだいに勝ちます。ウラン238では ${f(M.perN(92, 238, MS.U238), 2)} MeV まで下がります。</p>
      <p>この曲線は、ヴァイツゼッカーの式でほぼ表せます。この式は原子核を電荷をもつ液滴とみなし、体積の項から、表面の項、クーロン反発、陽子と中性子の数が不ぞろいなことへの罰則を引きます。</p>`,
    cam: { target: [ST.binding - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'iron', look: {}, scene: 'binding',
    fig: "鉄付近のピーク",
  },
  {
    kicker: '6.3', title: "放射性崩壊", sub: "N = N₀e^(−λt)",
    body: `
      <p class="lede">不安定な原子核は、でたらめな瞬間に崩壊します。年をとることはなく、次の1秒で崩壊する確率は一定の λ、つまり<b>崩壊定数</b>です。そのため試料は指数関数的に減り、<b>半減期</b>ごとに半分になります。</p>
      <div class="eq">${tex(String.raw`N = N_0e^{-\lambda t}, \qquad T_{1/2} = \frac{\ln 2}{\lambda}`)}</div>
      <p>1秒あたりの崩壊数である<b>放射能</b>は <i>A</i> = λ<i>N</i> で、単位はベクレル(1 Bq = 1秒に1回の崩壊)です。同じ半減期で減っていきます。</p>
      <p><b>例。</b>ラジウム226を1グラム(<i>T</i><sub>½</sub> = ${M.RA.half} 年)もつと、<i>N</i> = ${sci(NRA)} 個の原子核があり、λ = ln 2/(${M.RA.half} × 3.156 × 10<sup>7</sup> s) = ${sci(lam)} s<sup>−1</sup> です。</p>
      <div class="eq">${tex(String.raw`A = \lambda N = ${ts(M.RA_ACT)}\ \text{Bq}`)}</div>
      <p>約1キュリーで、この単位はラジウムをもとに定められました。<b>放射性炭素年代測定</b>では炭素14(<i>T</i><sub>½</sub> = ${M.C14.half} 年)を使います。生きている間は一定の割合に保たれ、死ぬと崩壊していきます。生きていたときの 1/8 の放射能をもつ骨は、半減期3回分、つまり ${M.EX3_T.toLocaleString('en-US')} 年前のものです。</p>`,
    cam: { target: [ST.decay - 0.4, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'law', look: {}, scene: 'decay',
    fig: "半減期ごとに半分になる",
  },
  {
    kicker: '6.4', title: "アルファ崩壊、ベータ崩壊、ガンマ崩壊", sub: "崩壊の3つの形、それぞれに Q がある",
    body: `
      <p class="lede">崩壊が起こるのは、生成物の質量が親核より軽いときだけです。その質量差が放出されるエネルギー <i>Q</i> です。</p>
      <p><b>アルファ崩壊</b>：重い原子核が <sup>4</sup>He の原子核を放出します。ウラン238では、</p>
      <div class="eq">${tex(String.raw`\begin{aligned}{}^{238}\text{U} &\to {}^{234}\text{Th} + \alpha \\ Q &= (${MS.U238} - ${MS.Th234} - ${MS.He4})(${M.U}) = ${M.QA.toFixed(2)}\ \text{MeV}\end{aligned}`)}</div>
      <p>運動量は等しく分け合うので、軽いアルファ粒子がエネルギーの大部分を持ち、毎回 ${f(M.KA, 2)} MeV の鋭い線になります。</p>
      <p><b>ベータ崩壊</b>：中性子が陽子になり、電子と反ニュートリノが出ていきます。炭素14 → 窒素14では ${f(M.QB * 1000, 0)} keV が放出されます。生成物が3つあるので、エネルギーはどんな比率でも分けられ、電子のエネルギーは最大 <i>Q</i> までの幅をもって出てきます。この幅から、1930年にパウリは、見えない粒子ニュートリノが残りを持ち去っていると考えました。(β<sup>+</sup> 崩壊では、陽子が中性子になり、陽電子が放出されます。)</p>
      <p><b>ガンマ崩壊</b>：励起状態に残された原子核が低い状態に下り、原子と同じように光子を出しますが、エネルギーは百万倍もあります。コバルト60はベータ崩壊してニッケル60になり、そこから ${M.CO60[0]} MeV と ${M.CO60[1]} MeV のガンマ線を出します。</p>`,
    cam: { target: [ST.modes, -0.4, 0], az: 0, el: 4, dist: 33 }, lit: 'beta', look: {}, scene: 'modes',
    fig: "アルファ崩壊、ベータ崩壊、ガンマ崩壊",
  },
  {
    kicker: '6.5', title: "核分裂と核融合", sub: "曲線を両端から登る",
    body: `
      <p class="lede">ゆっくりした中性子を吸収したウラン235の原子核は、揺れて伸び、2つに分かれ、2個か3個の中性子を放出します。典型的な分裂の1つは次のとおりです。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}{}^{235}\text{U} + n &\to {}^{141}\text{Ba} + {}^{92}\text{Kr} + 3n \\ Q &= ${M.QF.toFixed(0)}\ \text{MeV}\end{aligned}`)}</div>
      <p>放射性の破片は崩壊しながらさらにエネルギーを出し、分裂1回あたり合計約 200 MeV になります。1キログラムあたり ${sci(M.FISS_JKG, 1)} J で、燃焼の何百万倍にもなります。放出された中性子がさらに原子核を分裂させる<b>連鎖反応</b>が起こり、原子炉ではそれを制御します。</p>
      <p>軽い側では、原子核は融合してエネルギーを放出します。建設中の核融合炉では、重水素と三重水素を使います。</p>
      <div class="eq">${tex(String.raw`{}^{2}\text{H} + {}^{3}\text{H} \to {}^{4}\text{He} + n, \qquad Q = ${M.QDT.toFixed(1)}\ \text{MeV}`)}</div>
      <p>原子核どうしが反発するので、核融合は困難です。強い力が届く距離まで近づくだけの速さで衝突する必要があり、温度は約 100 × 10⁶ ケルビンです。太陽は 約 15 × 10⁶ ケルビンで、トンネル効果(量子的な効果)によって、ゆっくりとそれを成し遂げています。陽子・陽子連鎖反応は、4つの陽子をヘリウム4に変え、${f(M.QPP, 1)} MeV を放出します。</p>`,
    cam: { target: [ST.fission + 0.2, 0.2, 0], az: 0, el: 4, dist: 32 }, lit: 'fragments', look: {}, scene: 'fission',
    fig: "ウランは分裂し、水素は融合する",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const sz = (A, nm) => ({ text: `${nm}：ほかと縮尺をそろえて描いてある。陽子は灰色、中性子は白。`, facts: () => [['A', `${A}`], ['R', `${M.radius(A).toFixed(2)} fm`]] });
export const PLATES = {
  he4: sz(4, 'Helium-4'), c12: sz(12, 'Carbon-12'), fe56: sz(56, 'Iron-56'), u238: sz(238, 'Uranium-238'),
  scalebar: { text: "5 fm のスケールバー。原子は約 100,000 倍の大きさ。", facts: () => [] },
  curve: { text: "安定な原子核の谷に沿った、ヴァイツゼッカーの式による核子あたりの結合エネルギー。", facts: s => { const A = M.bcA(s.c); return [['A', A.toFixed(0)], ['B/A', `${M.semf(A).toFixed(2)} MeV`]]; } },
  data: { text: "原子質量から求めた測定値。", facts: () => M.NUC.filter(n => ['⁴He', '⁵⁶Fe', '²³⁸U'].includes(n[0])).map(([nm, Z, A, m]) => [nm, `${M.perN(Z, A, m).toFixed(3)} MeV`]) },
  iron: { text: "曲線のピーク、A = 60 付近。ここから先では、別のものに変わってエネルギーを放出することはできない。", facts: () => [['⁶²Ni', `${M.NI_BA.toFixed(3)} MeV`], ['⁵⁶Fe', `${M.FE_BA.toFixed(3)} MeV`]] },
  arrows: { text: "核融合は急な左側を登り、核分裂は右側から曲線の中央に向かって滑り下りる。", facts: () => [] },
  sample: { text: "144個の放射性原子核(青)。それぞれがでたらめな瞬間に崩壊し、灰色の点は崩壊したもの。", facts: s => { const t = M.deT(s.c); return [['left', `${M.LIFE.filter(l => l > t).length}`], ['t', `${t.toFixed(2)} T½`]]; } },
  law: { text: "指数法則：半減期1回で半分、2回で4分の1、と続く。", facts: s => { const t = M.deT(s.c); return [["N/N₀ の期待値", (2 ** -t).toFixed(3)]]; } },
  count: { text: "試料の実際の個数。ランダムなので、曲線のまわりをゆらぐ。", facts: s => { const t = M.deT(s.c); return [['N/N₀', (M.LIFE.filter(l => l > t).length / M.DE.n).toFixed(3)]]; } },
  alpha: { text: "アルファ崩壊：⁴He の原子核が Q のほぼすべてを持って出ていく。", facts: () => [['Q', `${M.QA.toFixed(2)} MeV`], ["Kα", `${M.KA.toFixed(2)} MeV`]] },
  beta: { text: "ベータ崩壊：中性子が陽子になり、電子と反ニュートリノがエネルギーを分け合う。", facts: () => [['Q', `${(M.QB * 1000).toFixed(0)} keV`]] },
  gammad: { text: "ガンマ崩壊：励起した原子核が光子を出して基底状態に落ち着く。", facts: () => [['γ₁', `${M.CO60[0]} MeV`], ['γ₂', `${M.CO60[1]} MeV`]] },
  spectrum: { text: "炭素14のベータ崩壊での電子のエネルギーの幅：ゼロから Q まで連続している。", facts: () => [['Q', `${(M.QB * 1000).toFixed(0)} keV`]] },
  uranium: { text: "ウラン235(核子数は 235 より少なく描いてある)。", facts: () => [['Z', '92'], ['N', '143']] },
  neutrons: { text: "中性子：1個が吸収され、2個か3個が放出される。", facts: () => [] },
  fragments: { text: "電気的な反発で押し離される2つの分裂片：エネルギーの大部分はその運動エネルギー。", facts: () => [["Q(即発)", `${M.QF.toFixed(0)} MeV`], ["崩壊を含む合計", "≈ 200 MeV"]] },
  fusion: { text: "重水素と三重水素が融合して、ヘリウム4と高速の中性子になる。", facts: () => [['Q', `${M.QDT.toFixed(1)} MeV`], ['neutron', "14.1 MeV"], ['⁴He', "3.5 MeV"]] },
};
