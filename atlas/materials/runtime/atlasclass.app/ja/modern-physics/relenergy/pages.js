// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const MV = M.MEV;

export const PAGES = [
  {
    kicker: "第3章", title: "相対論的エネルギー", sub: "運動量、E = mc² と粒子反応",
    body: `
      <p class="lede">空間と時間が座標系によって変わるなら、運動量とエネルギーも変わらなければなりません。そうでないと、運動量保存則がある座標系では成り立ち、別の座標系では成り立たなくなります。この修正は、日常の速さではわずかで、<i>c</i> に近づくと非常に大きくなります。</p>
      <p>その中心となるのが図の直角三角形です。1辺は粒子の静止エネルギー <i>mc</i><sup>2</sup> で、決して変わりません。もう1辺は運動量に <i>c</i> をかけたもので、速くなるほど大きくなります。斜辺は全エネルギー <i>E</i> です。質量のない光子は、この三角形が平らにつぶれたもので、<i>E</i> = <i>pc</i> です。</p>
      <p>ここから、質量に閉じ込められたエネルギー、原子核のような束縛系で失われている質量、そしてあらゆる粒子の崩壊と衝突の収支が出てきます。</p>`,
    cam: { target: [ST.triangle - 0.8, -0.8, 0], az: 0, el: 4, dist: 32 }, lit: 'total', look: {}, scene: 'triangle',
    fig: "E² = (pc)² + (mc²)²",
  },
  {
    kicker: '3.1', title: "相対論的運動量", sub: "p = γmv",
    body: `
      <p class="lede">速度のローレンツ変換を使うと、ニュートンの運動量 <i>mv</i> は、異なる座標系から見た衝突では保存されません。どの座標系でも保存される量は、</p>
      <div class="eq">${tex(String.raw`\vec p = \gamma m \vec v = \frac{m\vec v}{\sqrt{1 - v^2/c^2}}`)}</div>
      <p>ここで <i>m</i> は粒子の質量で、どの座標系でも同じです。低速では γ ≈ 1 で、これはニュートンの <i>mv</i> になります。<i>c</i> に近づくと、速さは <i>c</i> を超えないまま、運動量は限りなく大きくなります。</p>
      <p><b>例。</b>${M.EX1.beta}<i>c</i> の電子では γ = ${f(M.EX1_RATIO, 2)} なので、運動量はニュートンの値の ${f(M.EX1_RATIO, 2)} 倍です。</p>
      <div class="eq">${tex(String.raw`p = (${M.EX1_RATIO.toFixed(2)})(9.109\times 10^{-31})(${M.EX1.beta})(${(M.C / 1e8).toFixed(3)}\times 10^{8}) = ${ts(M.EX1_P)}\ \text{kg}\cdot\text{m/s}`)}</div>
      <p>ニュートンの第2法則は <i>F</i> = <i>dp</i>/<i>dt</i> の形で残ります。一定の力は <i>p</i> を一定の割合で増やしますが、運動量が1単位増えるたびに得られる速さは小さくなります。右のグラフでは、静止状態から一定の力が働いています。ニュートンの速さは <i>c</i> を超えますが、本当の速さは c に近づくだけで、決して届きません。質量をもつ粒子を光速まで押し上げられないのは、このためです。</p>`,
    cam: { target: [ST.momentum - 0.2, -0.6, 0], az: 0, el: 4, dist: 38 }, lit: 'prel', look: {}, scene: 'momentum',
    fig: "運動量は限りなく増え、速さは c より小さいまま",
  },
  {
    kicker: '3.2', title: "エネルギーと質量", sub: "E = γmc²、そして静止エネルギー mc²",
    body: `
      <p class="lede">静止状態から粒子を加速するときにする仕事は、<i>F</i> = <i>dp</i>/<i>dt</i> と <i>p</i> = γ<i>mv</i> を使うと、運動エネルギーになります。</p>
      <div class="eq">${tex(String.raw`K = (\gamma - 1)\,mc^2`)}</div>
      <p>これは <i>K</i> = γ<i>mc</i><sup>2</sup> − <i>mc</i><sup>2</sup> と分けて書けます。<b>全エネルギー</b> <i>E</i> = γ<i>mc</i><sup>2</sup> から、静止していてももっている<b>静止エネルギー</b> <i>E</i><sub>0</sub> = <i>mc</i><sup>2</sup> を引いたものです。低速では (γ − 1)<i>mc</i><sup>2</sup> ≈ ½<i>mv</i><sup>2</sup> で、ニュートンの値になります。<i>c</i> に近づくと、限りなく大きくなります。</p>
      <p><b>例。</b>電子(<i>mc</i><sup>2</sup> = ${MV.e} MeV)を静止状態から ${f(M.EX2.K, 2)} MV で加速すると、<i>K</i> = ${f(M.EX2.K, 2)} MeV を得ます。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\gamma &= 1 + \frac{K}{mc^2} = 1 + \frac{${M.EX2.K.toFixed(2)}}{${MV.e}} = ${M.EX2_G.toFixed(3)} \\ \frac{v}{c} &= \sqrt{1 - 1/\gamma^2} = ${M.EX2_B.toFixed(3)}\end{aligned}`)}</div>
      <p>全エネルギーは ${f(M.EX2_E, 3)} MeV です。ニュートンの ½<i>mv</i><sup>2</sup> = <i>K</i> を使うと <i>v</i> = ${f(M.EX2_BCL, 2)}<i>c</i> になり、光より速くなってしまいます。</p>
      <p>静止エネルギーは大きなものです。どんなものでも1グラムなら <i>mc</i><sup>2</sup> = (10<sup>−3</sup> kg)(${(M.C / 1e8).toFixed(3)} × 10<sup>8</sup> m/s)<sup>2</sup> = ${sci(M.GRAM_J)} J で、約 ${f(M.GRAM_TNT / 1000, 0)} 千トンの TNT のエネルギーです。素粒子物理学者は質量を MeV/<i>c</i><sup>2</sup> で測ります。電子は ${MV.e} MeV/<i>c</i><sup>2</sup>、陽子は ${MV.p} です。</p>`,
    cam: { target: [ST.energy - 1.6, -0.8, 0], az: 0, el: 4, dist: 33 }, lit: 'krel', look: {}, scene: 'energy',
    fig: "v → c で運動エネルギーは限りなく増える",
  },
  {
    kicker: '3.3', title: "エネルギーと運動量をあわせて", sub: "E² = (pc)² + (mc²)²",
    body: `
      <p class="lede"><i>E</i> = γ<i>mc</i><sup>2</sup> と <i>p</i> = γ<i>mv</i> から <i>v</i> を消去すると、物理学者が最もよく使う関係が得られます。</p>
      <div class="eq">${tex(String.raw`E^2 = (pc)^2 + (mc^2)^2, \qquad \frac{v}{c} = \frac{pc}{E}`)}</div>
      <p>これが図の直角三角形です。この式の価値は、速さを必要としないことにあります。運動量は磁場中の飛跡の曲がり方から、エネルギーはカロリメーターで測ります。運動量は MeV/<i>c</i> で表すので、<i>pc</i> は MeV になります。</p>
      <p><b>例。</b>陽子の運動量は ${(M.EX3.p / 1000).toFixed(2)} GeV/<i>c</i> = ${M.EX3.p} MeV/<i>c</i> です。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E &= \sqrt{${M.EX3.p}^2 + ${MV.p}^2} = ${M.EX3_E.toFixed(0)}\ \text{MeV} \\ K &= E - mc^2 = ${M.EX3_K.toFixed(0)}\ \text{MeV} \\ v &= \frac{pc}{E}\,c = ${M.EX3_B.toFixed(3)}c\end{aligned}`)}</div>
      <p>光子のように質量のない粒子では <i>E</i> = <i>pc</i> で、<i>v</i>/<i>c</i> = <i>pc</i>/<i>E</i> = 1 なので、必ず <i>c</i> で動きます。<i>pc</i> ≫ <i>mc</i><sup>2</sup> のときは、どんな粒子も <i>E</i> ≈ <i>pc</i> で、ほぼ <i>c</i> で動きます。これが<b>極相対論的</b>な粒子です。</p>
      <p>静止エネルギーはどの座標系でも同じです。<i>E</i> と <i>p</i> は変わりますが、<i>E</i><sup>2</sup> − (<i>pc</i>)<sup>2</sup> は、間隔が変わらないのと同じように、変わりません。</p>`,
    cam: { target: [ST.triangle - 0.8, -0.8, 0], az: 0, el: 4, dist: 32 }, lit: 'pc', look: {}, scene: 'triangle',
    fig: "エネルギーと運動量の三角形",
  },
  {
    kicker: '3.4', title: "質量と結合エネルギー", sub: "束縛された系は、部品の合計より軽い",
    body: `
      <p class="lede">エネルギーには質量があります。系の質量は、その系自身の静止系での全エネルギーを <i>c</i><sup>2</sup> で割ったものです。部品が結合してエネルギーを放出すると、束縛された系の質量は、ばらばらだったときの部品の質量より小さくなります。その差に <i>c</i><sup>2</sup> をかけたものが<b>結合エネルギー</b>で、系を再びばらばらにするのに必要なエネルギーです。</p>
      <p><b>例。</b>陽子と中性子がたがいを捕らえて、重水素の原子核である重陽子になり、ガンマ線を放出します。単位は MeV/<i>c</i><sup>2</sup> で、</p>
      <div class="eq">${tex(String.raw`\begin{aligned}m_p + m_n &= ${MV.p} + ${MV.n} = ${(MV.p + MV.n).toFixed(3)} \\ m_d &= ${MV.d} \\ E_B &= ${(MV.p + MV.n).toFixed(3)} - ${MV.d} = ${M.D_B.toFixed(3)}\ \text{MeV}\end{aligned}`)}</div>
      <p>質量の ${f(M.D_FRAC * 100, 2)}% にあたり、それをガンマ線が持ち去ります。少なくとも ${f(M.D_B, 2)} MeV のガンマ線を重陽子に当てると、再び分けることができます。</p>
      <p>原子でも同じことが言えますが、小さすぎて気づきません。水素の 13.6 eV の結合は、質量の ${sci(M.H_FRAC)} です。原子核の結合は、粒子1個あたり約百万倍大きく、そのため核反応は化学反応より何百万倍も多くのエネルギーを放出します(第6章)。</p>`,
    cam: { target: [ST.binding + 0.6, -0.6, 0], az: 0, el: 4, dist: 30 }, lit: 'massbars', look: {}, scene: 'binding',
    fig: "重陽子は部品より軽い",
  },
  {
    kicker: '3.5', title: "粒子の崩壊", sub: "エネルギーと運動量の両方が保存される",
    body: `
      <p class="lede">崩壊や衝突では、全エネルギー(静止エネルギーを含む)と全運動量の両方が保存されます。質量は保存されません。静止エネルギーは運動エネルギーになり、また戻ることができます。</p>
      <p><b>例。</b>静止した正のパイ中間子(${MV.pi} MeV/<i>c</i><sup>2</sup>)が、ミュー粒子(${MV.mu} MeV/<i>c</i><sup>2</sup>)とニュートリノ(質量ゼロとする)に崩壊します。パイ中間子の運動量はゼロだったので、2つは大きさが等しく向きが反対の運動量 <i>p</i> で飛び去ります。エネルギー保存は、</p>
      <div class="eq">${tex(String.raw`\begin{aligned}m_\pi c^2 &= \sqrt{(pc)^2 + (m_\mu c^2)^2} + pc \\ pc &= \frac{(m_\pi c^2)^2 - (m_\mu c^2)^2}{2\,m_\pi c^2} = ${M.PI_P.toFixed(1)}\ \text{MeV}\end{aligned}`)}</div>
      <p>ミュー粒子のエネルギーは √(${M.PI_P.toFixed(1)}<sup>2</sup> + ${MV.mu}<sup>2</sup>) = ${M.PI_EMU.toFixed(1)} MeV なので、運動エネルギーはわずか ${f(M.PI_KMU, 2)} MeV で、速さは <i>pc</i>/<i>E</i> = ${f(M.PI_BMU, 3)}<i>c</i> です。ニュートリノはほぼ <i>c</i> で、${M.PI_ENU.toFixed(1)} MeV をもちます。失われた ${f(M.PI_Q, 1)} MeV の静止エネルギーは分け合われますが、とても不均等です。運動量が等しいと、軽いほうの粒子がエネルギーの大部分をもちます。</p>
      <p>静止した状態からの崩壊は、親粒子の静止エネルギーが生成物の静止エネルギーの合計以上のときだけ可能です。同じ収支の計算が、加速器が新しい粒子をつくるのに必要な<b>しきい値</b>のエネルギーを決めます。</p>`,
    cam: { target: [ST.decay + 0.6, 0.3, 0], az: 0, el: 4, dist: 28 }, lit: 'muon', look: {}, scene: 'decay',
    fig: "運動量は等しく、エネルギーは等しくない",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  rest: { text: "静止エネルギー mc²：粒子が自分の静止系でもつエネルギー。どの観測者も同じ値で一致する。", facts: () => [['electron', `${MV.e} MeV`], ['proton', `${MV.p} MeV`]] },
  pc: { text: "運動量に c をかけたもの。速さが c に近づくと限りなく大きくなる。", facts: s => { const p = M.triP(s.c); return [['p', `${p.toFixed(2)} mc`], ['v', `${(p / Math.hypot(p, 1)).toFixed(3)}c`]]; } },
  total: { text: "全エネルギー E、つまり斜辺。mc² の長さを超えるうすい部分が運動エネルギー。", facts: s => { const p = M.triP(s.c), e = Math.hypot(p, 1); return [['E', `${e.toFixed(3)} mc²`], ['K', `${(e - 1).toFixed(3)} mc²`], ["γ = E/mc²", e.toFixed(3)]]; } },
  photon: { text: "光子には静止エネルギーがない：三角形に縦の辺がなく、ちょうど E = pc になる。", facts: () => [['mc²', '0'], ['v', 'c']] },
  prel: { text: "v に対する p = γmv。低速ではニュートンの mv に等しく、c に向かって限りなく大きくなる。", facts: s => { const b = M.momBeta(s.c); return [['v', `${b.toFixed(2)}c`], ['p', `${M.pRel(b).toFixed(2)} mc`], ['γ', M.gamma(b).toFixed(3)]]; } },
  pcl: { text: "ニュートンの運動量 mv。v = c で mc に達し、さらに増え続ける。", facts: () => [] },
  push: { text: "静止状態から一定の力を受けたときの速さ：v/c = (Ft/mc)/√(1 + (Ft/mc)²)。ニュートンの直線は Ft = mc で c を超える。", facts: s => { const t = 4 * M.phase(s.c, M.MOM.run) / M.MOM.run; return [['Ft/mc', t.toFixed(2)], ['v', `${M.vOfT(t).toFixed(3)}c`]]; } },
  krel: { text: "v に対する K = (γ − 1)mc²。低速では ½mv² に一致し、c の近くで限りなく大きくなる。", facts: s => { const b = M.eneBeta(s.c); return [['v', `${b.toFixed(2)}c`], ['K', `${M.kRel(b).toFixed(3)} mc²`], ['½mv²', `${M.kCl(b).toFixed(3)} mc²`]]; } },
  kcl: { text: "ニュートンの ½mv²。v = c でも ½mc² にしかならない。", facts: () => [] },
  ebar: { text: "全エネルギー γmc² を棒で表したもの：静止エネルギー(灰色)の上に運動エネルギー(赤)が積まれる。", facts: s => { const b = M.eneBeta(s.c); return [['E', `${M.gamma(b).toFixed(3)} mc²`], ['K', `${M.kRel(b).toFixed(3)} mc²`]]; } },
  nucleons: { text: "陽子(灰色)と中性子(白)。離れて静止しているとき、質量はそのまま足し算になる。", facts: () => [["mp + mn", `${(MV.p + MV.n).toFixed(3)} MeV/c²`]] },
  gammaray: { text: "結合するときに放出されるガンマ線。結合エネルギーと、それとともに失われた質量を持ち去る。", facts: () => [['E', `${M.D_B.toFixed(3)} MeV`]] },
  massbars: { text: "前後の質量。1874.5 MeV/c² から上に描いてある。赤い部分が、ガンマ線として出ていった質量。", facts: () => [['before', `${(MV.p + MV.n).toFixed(3)} MeV/c²`], ['deuteron', `${MV.d} MeV/c²`], ["結合エネルギー", `${M.D_B.toFixed(3)} MeV`]] },
  pion: { text: "静止した正のパイ中間子。崩壊する直前で、エネルギーはあるが運動量はない。", facts: () => [['mπc²', `${MV.pi} MeV`], ['p', '0']] },
  muon: { text: "ミュー粒子。重いので、運動量を増やしても速さはあまり増えない：エネルギーの大部分は静止エネルギー。", facts: () => [['p', `${M.PI_P.toFixed(2)} MeV/c`], ['E', `${M.PI_EMU.toFixed(2)} MeV`], ['K', `${M.PI_KMU.toFixed(2)} MeV`], ['v', `${M.PI_BMU.toFixed(3)}c`]] },
  neutrino: { text: "ほぼ質量のないニュートリノ：運動量はミュー粒子と同じ大きさで、E = pc、ほぼ c で動く。", facts: () => [['p', `${M.PI_P.toFixed(2)} MeV/c`], ['E', `${M.PI_ENU.toFixed(2)} MeV`]] },
};
