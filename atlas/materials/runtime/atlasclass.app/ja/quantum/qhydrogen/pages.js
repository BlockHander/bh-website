// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const ORB_CAM = { target: [ST.orbitals - 0.4, -0.1, 0], az: 0, el: 8, dist: 42 };
const LEV_CAM = { target: [ST.levels - 0.5, 0.1, 0], az: 0, el: 4, dist: 31 };
const nm = x => (x < 1000 ? x.toFixed(1) : x.toFixed(0));

export const PAGES = [
  {
    kicker: "第6章", title: "水素原子", sub: "1個の陽子と1個の電子、厳密に解ける",
    body: `
      <p class="lede">水素は、量子力学が厳密に解ける唯一の原子です。1926年、エルヴィン・シュレーディンガーは陽子のクーロン引力を新しい方程式に入れ、ボーアの場当たり的な軌道なしに、ボーアのエネルギー準位と、状態の形である<b>軌道</b>を導きました。</p>
      <p>図はそのうち3つを点の雲として示しています。1つ1つの点は電子が見つかるかもしれない場所で、|ψ|<sup>2</sup> からランダムに描いたものです。1s の基底状態は球、2p は2つのふくらみ、3d<sub><i>z</i>²</sub> は2つのふくらみと輪をもちます。どれも軸のまわりをゆっくり回っていて、これらが3次元の形であることを思い出させてくれます。</p>
      <p>各状態は3つの整数で決まります。<i>n</i>(エネルギーと大きさ)、ℓ(角運動量と形)、<i>m</i>(向き)です。この章では、それらがどこから来るのかと、それらが何を説明するのかを調べます。水素のスペクトルと、周期表の並びです。</p>`,
    cam: ORB_CAM, lit: 'p2', look: {}, scene: 'orbitals',
    fig: "1個の電子の3つの状態",
  },
  {
    kicker: '6.1', title: "中心力ポテンシャル", sub: "r と角度を分離する",
    body: `
      <p class="lede">電子は陽子のクーロン引力を受けます。それは距離 <i>r</i> だけに依存します。</p>
      <div class="eq">${tex(String.raw`V(r) = -\frac{e^2}{4\pi\varepsilon_0\,r}`)}</div>
      <p><i>r</i> だけに依存するポテンシャルなら、球座標でのシュレーディンガー方程式は変数分離できます。どの定常状態も、動径部分と角度部分の積です。</p>
      <div class="eq">${tex(String.raw`\psi_{n\ell m}(r, \theta, \phi) = R_{n\ell}(r)\,Y_\ell^m(\theta, \phi)`)}</div>
      <p>角度部分である<b>球面調和関数</b> <i>Y</i><sub>ℓ</sub><sup><i>m</i></sup> は、どの中心力ポテンシャルでも同じです(6.2)。<i>V</i> を知っているのは動径方程式だけです。<i>u</i> = <i>rR</i> とすると、第3章と同じような1次元の問題になり、<b>有効ポテンシャル</b>の中で扱えます。</p>
      <div class="eq">${tex(String.raw`-\frac{\hbar^2}{2m}\frac{d^2u}{dr^2} + \Big[V(r) + \frac{\hbar^2\,\ell(\ell+1)}{2mr^2}\Big]u = Eu`)}</div>
      <p>加わった項は<b>遠心力の障壁</b>です。角運動量が大きいほど、電子を原子核から強く遠ざけます。これを解くと、基底状態と、原子の自然な長さである<b>ボーア半径</b>が得られます。</p>
      <div class="eq">${tex(String.raw`\psi_{100} = \frac{e^{-r/a_0}}{\sqrt{\pi a_0^3}}, \qquad a_0 = \frac{4\pi\varepsilon_0\hbar^2}{m_e e^2} = ${M.A0.toFixed(4)}\ \text{nm}`)}</div>
      <p>厳密には、陽子も動きます。<i>m</i><sub>e</sub> の代わりに<b>換算質量</b> μ = <i>m</i><sub>e</sub><i>m</i><sub>p</sub>/(<i>m</i><sub>e</sub> + <i>m</i><sub>p</sub>) を使うと、すべてのエネルギーが ${M.MU_RED.toFixed(5)} 倍になります。この補正は、この章のすべての数値に含まれています。</p>`,
    cam: { target: [ST.orbitals - 5.6, -0.1, 0], az: 0, el: 8, dist: 15 }, lit: 's1', look: {}, scene: 'orbitals',
    fig: "基底状態、1s",
  },
  {
    kicker: '6.2', title: "角運動量", sub: "L² と1つの成分。3つすべては決して定まらない",
    body: `
      <p class="lede">角運動量 <b>L</b> = <b>r</b> × <b>p</b> は、交換しない3つの演算子になります。[<i>L̂<sub>x</sub></i>, <i>L̂<sub>y</sub></i>] = <i>i</i>ħ<i>L̂<sub>z</sub></i> と、その巡回置換です。したがって、<b>L</b> ベクトルが確定している状態はありません。同時に確定できるのは、その大きさと1つの成分(慣例では <i>L<sub>z</sub></i>)です。</p>
      <div class="eq">${tex(String.raw`\hat L^2\,Y_\ell^m = \ell(\ell+1)\hbar^2\,Y_\ell^m, \qquad \hat L_z\,Y_\ell^m = m\hbar\,Y_\ell^m`)}</div>
      <p>ここで ℓ = 0, 1, 2, … 、<i>m</i> = −ℓ, …, ℓ で、2ℓ + 1 個の値をとります。図は ℓ = 2 を示しています。大きさは √(ℓ(ℓ + 1)) ħ = √6 ħ = ${M.L_MAG.toFixed(3)}ħ ですが、<i>L<sub>z</sub></i> は 2ħ、ħ、0、−ħ、−2ħ のどれかしかとれません。したがって <b>L</b> は、<i>z</i> 軸と決まった角度をなす5つの円錐のどれかの上にあり、<i>x</i> 成分と <i>y</i> 成分は不確定のままです(<b>L</b> が円錐のまわりを回るように描かれています)。</p>
      <div class="eq">${tex(String.raw`\cos\theta = \frac{m}{\sqrt{\ell(\ell+1)}}: \quad \theta = ${M.CONES.map(c => c.deg.toFixed(1)).join(String.raw`^\circ,\ `)}^\circ`)}</div>
      <p><i>m</i> = ℓ でも、<b>L</b> は軸から ${M.CONES[0].deg.toFixed(1)}° ずれています。もし <i>z</i> 軸に沿っていたら、<i>L<sub>x</sub></i> と <i>L<sub>y</sub></i> がどちらも 0 と確定してしまい、交換関係がそれを禁じます。ℓ = 0, 1, 2, 3 に対する文字 s, p, d, f は、19世紀のスペクトル線の記述に由来します。sharp、principal、diffuse、fundamental です。</p>`,
    cam: { target: [ST.angmom + 0.5, -0.5, 0], az: 22, el: 14, dist: 28 }, lit: 'lvec', look: {}, scene: 'angmom',
    fig: "ℓ = 2 の5つの円錐",
  },
  {
    kicker: '6.3', title: "エネルギー準位とスペクトル", sub: "Eₙ = −13.6 eV/n²",
    body: `
      <p class="lede">動径方程式が規格化できる解をもつのは、次の場合だけです。</p>
      <div class="eq">${tex(String.raw`E_n = -\frac{m_e e^4}{2(4\pi\varepsilon_0)^2\hbar^2}\,\frac{1}{n^2} = -\frac{13.6\ \text{eV}}{n^2}, \qquad n = 1, 2, 3, \ldots`)}</div>
      <p>ℓ = 0 から <i>n</i> − 1 までです。エネルギーは <i>n</i> だけで決まるので、準位 <i>n</i> には <i>n</i><sup>2</sup> 個の状態があります(スピンを数えると 2<i>n</i><sup>2</sup>)。換算質量を使うと <i>E</i><sub>1</sub> = −${M.ION.toFixed(3)} eV で、これは水素で測定されたイオン化エネルギーです。図では、準位を ℓ ごとの列に並べています。</p>
      <p>準位間の遷移では、その差のエネルギーをもつ光子が1個放出または吸収されます。これが<b>リュードベリの式</b>です(1888年にスペクトル線から見つかりました)。</p>
      <div class="eq">${tex(String.raw`\frac{1}{\lambda} = R_{\text{H}}\Big(\frac{1}{n_f^2} - \frac{1}{n_i^2}\Big), \qquad R_{\text{H}} = 1.0968\times10^{7}\ \text{m}^{-1}`)}</div>
      <p><i>n</i> = 1 への遷移は紫外線の<b>ライマン</b>系列、<i>n</i> = 2 へは可視光の<b>バルマー</b>系列(Hα ${nm(M.H_A)} nm は赤、Hβ ${nm(M.H_B)} nm)、<i>n</i> = 3 へは赤外線の<b>パッシェン</b>系列です。(ここでの波長は真空中のもので、空気中では Hα は 656.3 nm です。)</p>
      <p>すべての遷移が起こるわけではありません。光子は角運動量を1単位もつので、ふつうの(電気双極子)遷移では ℓ はちょうど1だけ変わります。<b>Δℓ = ±1</b> です。図は1個の電子を追っています。${nm(M.ABS_41)} nm の紫外線の光子が 1s から 4p へ持ち上げます。電子は 3d(${nm(M.PA_A)} nm、パッシェン α)、2p(${nm(M.H_A)} nm、Hα)、1s(${nm(M.LY_A)} nm、ライマン α)へと落ちていきます。2s 状態には、ℓ が1つ違う低い状態がないので、寿命は約 0.12 s で、2p(1.6 ns)の約 80 × 10⁶ 倍も長くなります。</p>
      <p>さらに細かい効果がこれらの準位をわずかに分けます。相対論とスピン軌道相互作用(<b>微細構造</b>、エネルギーのおよそ α<sup>2</sup> ≈ 5 × 10<sup>−5</sup> で、α ≈ 1/${(1 / M.ALPHA_FS).toFixed(0)})と、陽子の磁気です。陽子の磁気による 1s の 5.9 × 10<sup>−6</sup> eV の分裂が、銀河全体の水素を地図にする 21 cm の電波の線を生みます。</p>`,
    cam: LEV_CAM, lit: 'photons6', look: {}, scene: 'levels',
    fig: "光子1個で上がり、3個で下りる",
  },
  {
    kicker: '6.4', title: "動径波動関数", sub: "電子が原子核からどれだけ離れているか",
    body: `
      <p class="lede">電子が <i>r</i> と <i>r</i> + <i>dr</i> の間のどの方向かに見つかる確率は動径確率密度で、これは各殻の面積を数えに入れています。</p>
      <div class="eq">${tex(String.raw`P(r)\,dr = r^2\,|R_{n\ell}(r)|^2\,dr, \qquad R_{10} = \frac{2}{a_0^{3/2}}\,e^{-r/a_0}`)}</div>
      <p>1s では、ピークはボーア半径 <i>r</i> = <i>a</i><sub>0</sub> にありますが、長い裾があるので平均はもっと外側です。</p>
      <div class="eq">${tex(String.raw`\langle r\rangle = \frac{a_0}{2}\big[3n^2 - \ell(\ell+1)\big] = 1.5\,a_0 \ \text{for 1s}`)}</div>
      <p>影をつけた面積は、電子が <i>r</i> より内側に見つかる確率です。ボーア半径の内側では 1 − 5<i>e</i><sup>−2</sup> = ${M.IN_A0.toFixed(3)} で、電子はその内側よりも外側にいることのほうが多いのです。</p>
      <p>各 <i>R</i><sub><i>n</i>ℓ</sub> には <i>n</i> − ℓ − 1 個の<b>動径節</b>があります。電子が決して見つからない球面で、2s では <i>r</i> = ${M.NODE_2S}<i>a</i><sub>0</sub> に1つあります。ℓ = <i>n</i> − 1 の状態には節がなく、ピークは <i>n</i><sup>2</sup><i>a</i><sub>0</sub> にあります(2p では 4<i>a</i><sub>0</sub>、3d では 9<i>a</i><sub>0</sub>)。これは、最も見つかりやすい距離としてのボーアの軌道半径です。原子は <i>n</i><sup>2</sup> に比例して大きくなり、<i>n</i> = 100 の状態では水素の直径は約1マイクロメートルです。</p>`,
    cam: { target: [ST.radial - 0.6, -0.4, 0], az: 0, el: 4, dist: 27 }, lit: 'inside', look: {}, scene: 'radial',
    fig: "最も見つかりやすいのは a₀、平均は 1.5 a₀",
  },
  {
    kicker: '6.5', title: "軌道と量子数", sub: "n, ℓ, m:化学の形",
    body: `
      <p class="lede">軌道とは、|ψ<sub><i>n</i>ℓ<i>m</i></sub>|<sup>2</sup> を空間に描いたものです。形は <i>Y</i><sub>ℓ</sub><sup><i>m</i></sup> から、大きさは <i>R</i><sub><i>n</i>ℓ</sub> から決まります。</p>
      <div class="eq">${tex(String.raw`|\psi_{100}|^2 \propto e^{-2r/a_0}, \quad |\psi_{210}|^2 \propto r^2e^{-r/a_0}\cos^2\theta, \quad |\psi_{320}|^2 \propto r^4e^{-2r/3a_0}(3\cos^2\theta - 1)^2`)}</div>
      <p>s 状態は球対称です。2p<sub><i>z</i></sub> は θ = 90° の面で 0 になり、<i>z</i> 軸に沿った2つのふくらみになります。3d<sub><i>z</i>²</sub> は 3 cos<sup>2</sup>θ = 1 となる θ = 54.7° と 125.3° の2つの円錐で 0 になり、2つのふくらみと輪になります。各軌道には ℓ 個の角度節(平面または円錐)と <i>n</i> − ℓ − 1 個の動径節があり、合わせて <i>n</i> − 1 個です。</p>
      <p>図の雲は、それぞれ ${M.CLOUD_N} 個の点で、これらの密度からランダムに描いたものです。縮尺はそれぞれ異なります(棒を見てください)。<i>m</i> = ±1 の状態は <i>z</i> 軸のまわりの輪です。化学では、これらを2つずつ足して実数の p<sub><i>x</i></sub> 軌道と p<sub><i>y</i></sub> 軌道をつくります。これらは p<sub><i>z</i></sub> を別の軸に向けたものです。</p>
      <p>電子がもっと多い原子でも同じ名前が残りますが、エネルギーは ℓ にも依存するようになります。電子のスピン(<i>m<sub>s</sub></i> = ±½、第7章)と、2つの電子が4つの量子数すべてを共有しないという規則を加えると、殻には 2、8、18、32 個が入ります。これが周期表の行です。</p>`,
    cam: { target: [ST.orbitals + 4.6, -0.1, 0], az: 0, el: 8, dist: 18 }, lit: 'd3', look: {}, scene: 'orbitals',
    fig: "2つのふくらみと輪:3d",
  },
];

export const PLATES = {
  nuclei: { text: "陽子、z 軸、各雲の縮尺の棒。この縮尺では、陽子は小さすぎて見えない。", facts: () => [["陽子の半径", "0.84 fm"], ['a₀', `${M.A0.toFixed(4)} nm`]] },
  s1: { text: "1s の基底状態。球状の雲で、陽子のところが最も濃い。", facts: () => [["n, ℓ, m", '1, 0, 0'], ['E', `${M.LEV[0].toFixed(2)} eV`], ['⟨r⟩', "1.5 a₀"]] },
  p2: { text: "m = 0 の 2p 状態(2p_z)。z 軸に沿った2つのふくらみで、間の面には何もない。", facts: () => [["n, ℓ, m", '2, 1, 0'], ['E', `${M.LEV[1].toFixed(2)} eV`], ['⟨r⟩', "5 a₀"]] },
  d3: { text: "m = 0 の 3d 状態(3d_z²)。z 軸に沿った2つのふくらみと、中央の輪。2つの円錐の 0 で分けられている。", facts: () => [["n, ℓ, m", '3, 2, 0'], ['E', `${M.LEV[2].toFixed(2)} eV`], ['⟨r⟩', "10.5 a₀"]] },
  zaxis: { text: "z 軸。L の成分が確定する方向。", facts: () => [] },
  cones: { text: "ℓ = 2 では、L は m ごとに1つ、5つの円錐のどれかの上にしかありえない。どの円錐も母線の長さは √6 ħ で等しい。", facts: () => M.CONES.map(c => [`m = ${c.m}`, `${c.deg.toFixed(1)}°`]) },
  lvec: { text: "角運動量ベクトル。その大きさと z 成分は確定し、x 成分と y 成分は確定しない。円錐のまわりを回るように描かれている。", facts: s => { const m = M.angM(s.c); return [['|L|', `${M.L_MAG.toFixed(3)} ħ`], ['m', `${m}`], ["z 軸との角度", `${M.coneAngle(2, m).toFixed(1)}°`]]; } },
  lz: { text: "z 成分 Lz = mħ。ħ の整数倍。", facts: s => [["Lz", `${M.angM(s.c)} ħ`]] },
  levels6: { text: "エネルギー準位を ℓ(s, p, d, f)ごとの列に並べたもの。水素では、エネルギーは n だけで決まる。", facts: () => M.LEV.slice(0, 4).map((e, i) => [`n = ${i + 1}`, `${e.toFixed(3)} eV`]) },
  ionize: { text: "E = 0:これより上では、電子はもう束縛されていない。", facts: () => [["イオン化エネルギー", `${M.ION.toFixed(3)} eV`]] },
  electron6: { text: "電子が 1s → 4p → 3d → 2p → 1s と遷移する。どの段階でも ℓ は1だけ変わる。", facts: s => { const t = M.specAt(s.c); return [['now', `${t.from[0]}${'spdf'[t.from[1]]} → ${t.to[0]}${'spdf'[t.to[1]]}`]]; } },
  photons6: { text: "光子。青は吸収され、赤は放出される。どれも2つの準位のちょうど差のエネルギーをもち、波長は λ = hc/ΔE。", facts: s => { const t = M.specAt(s.c), dE = Math.abs(M.hEr(t.from[0]) - M.hEr(t.to[0])); return [['ΔE', `${dE.toFixed(3)} eV`], ['λ', `${nm(M.HC / dE)} nm`]]; } },
  r1s: { text: "1s の P(r):a₀ に1つのピーク。", facts: () => [['peak', "1 a₀"], ['⟨r⟩', "1.5 a₀"]] },
  r2s: { text: "2s の P(r):小さな内側のこぶ、2a₀ の節、そして主なピーク。", facts: () => [['node', "2 a₀"], ['⟨r⟩', "6 a₀"]] },
  r2p: { text: "2p の P(r):4a₀ に1つのピークがあり、節はない。", facts: () => [['peak', "4 a₀"], ['⟨r⟩', "5 a₀"]] },
  r3d: { text: "3d の P(r):9a₀ に1つのピークがあり、節はない。", facts: () => [['peak', "9 a₀"], ['⟨r⟩', "10.5 a₀"]] },
  inside: { text: "影をつけた面積:1s の電子が r より内側に見つかる確率。", facts: s => { const r = M.radR(s.c); return [['r', `${r.toFixed(2)} a₀`], ['P(closer)', M.cumP(1, 0, r).toFixed(3)]]; } },
  mean1s: { text: "1s の最も見つかりやすい距離(破線、a₀)と平均(実線、1.5a₀)。", facts: () => [["最も見つかりやすい", "1 a₀"], ['average', "1.5 a₀"]] },
};
