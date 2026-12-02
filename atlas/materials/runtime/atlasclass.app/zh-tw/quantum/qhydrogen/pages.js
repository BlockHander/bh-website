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
    kicker: "第 6 章", title: "氫原子", sub: "一個質子，一個電子，可精確求解",
    body: `
      <p class="lede">氫是量子力學唯一能精確求解的原子。1926 年，埃爾溫·薛丁格把質子的庫侖吸引力放進他的新方程式，結果得到了波耳的能階，而且不需要波耳那種人為設定的軌道，同時還得到各個態的形狀，也就是<b>軌域</b>。</p>
      <p>圖中以點雲呈現其中三個：每個點都是可能找到電子的位置，依 |ψ|<sup>2</sup> 隨機抽取。1s 基態是一個球，2p 有兩個波瓣，3d<sub><i>z</i>²</sub> 有兩個波瓣和一個環。每一個都繞著自己的軸緩慢轉動，提醒我們它們是三維的。</p>
      <p>每個態由三個整數決定：<i>n</i>（能量與大小）、ℓ（角動量與形狀）與 <i>m</i>（方向）。本章要找出它們從何而來，以及它們解釋了什麼：氫的光譜與週期表的排列。</p>`,
    cam: ORB_CAM, lit: 'p2', look: {}, scene: 'orbitals',
    fig: "同一個電子的三種態",
  },
  {
    kicker: '6.1', title: "中心位能", sub: "把 r 與角度分離",
    body: `
      <p class="lede">電子感受到質子的庫侖吸引力，它只與距離 <i>r</i> 有關：</p>
      <div class="eq">${tex(String.raw`V(r) = -\frac{e^2}{4\pi\varepsilon_0\,r}`)}</div>
      <p>對任何只與 <i>r</i> 有關的位能，球座標中的薛丁格方程式可以分離變數。每個定態都是徑向部分乘以角向部分：</p>
      <div class="eq">${tex(String.raw`\psi_{n\ell m}(r, \theta, \phi) = R_{n\ell}(r)\,Y_\ell^m(\theta, \phi)`)}</div>
      <p>角向部分，也就是<b>球諧函數</b> <i>Y</i><sub>ℓ</sub><sup><i>m</i></sup>，對每個中心位能都相同（6.2）。只有徑向方程式與 <i>V</i> 有關。令 <i>u</i> = <i>rR</i>，它就成為一個一維問題，如同第 3 章的那些問題，只是處於一個<b>有效位能</b>中：</p>
      <div class="eq">${tex(String.raw`-\frac{\hbar^2}{2m}\frac{d^2u}{dr^2} + \Big[V(r) + \frac{\hbar^2\,\ell(\ell+1)}{2mr^2}\Big]u = Eu`)}</div>
      <p>多出來的項是<b>離心位障</b>：角動量愈大，它把電子推離原子核的力就愈強。求解後得到基態以及原子的自然長度，也就是<b>波耳半徑</b>：</p>
      <div class="eq">${tex(String.raw`\psi_{100} = \frac{e^{-r/a_0}}{\sqrt{\pi a_0^3}}, \qquad a_0 = \frac{4\pi\varepsilon_0\hbar^2}{m_e e^2} = ${M.A0.toFixed(4)}\ \text{nm}`)}</div>
      <p>嚴格來說，質子也會運動。用<b>約化質量</b> μ = <i>m</i><sub>e</sub><i>m</i><sub>p</sub>/(<i>m</i><sub>e</sub> + <i>m</i><sub>p</sub>) 取代 <i>m</i><sub>e</sub>，會使每個能量都乘上因子 ${M.MU_RED.toFixed(5)}。這個修正已包含在本章的每一個數值中。</p>`,
    cam: { target: [ST.orbitals - 5.6, -0.1, 0], az: 0, el: 8, dist: 15 }, lit: 's1', look: {}, scene: 'orbitals',
    fig: "基態 1s",
  },
  {
    kicker: '6.2', title: "角動量", sub: "L² 與一個分量，不可能三個同時確定",
    body: `
      <p class="lede">角動量 <b>L</b> = <b>r</b> × <b>p</b> 變成三個不可交換的算符：[<i>L̂<sub>x</sub></i>, <i>L̂<sub>y</sub></i>] = <i>i</i>ħ<i>L̂<sub>z</sub></i>，其他依循環順序類推。所以沒有任何態具有確定的 <b>L</b> 向量。能夠同時確定的是它的長度與一個分量，習慣上取 <i>L<sub>z</sub></i>：</p>
      <div class="eq">${tex(String.raw`\hat L^2\,Y_\ell^m = \ell(\ell+1)\hbar^2\,Y_\ell^m, \qquad \hat L_z\,Y_\ell^m = m\hbar\,Y_\ell^m`)}</div>
      <p>其中 ℓ = 0, 1, 2, … 而 <i>m</i> = −ℓ, …, ℓ：共 2ℓ + 1 個值。圖中顯示的是 ℓ = 2。長度為 √(ℓ(ℓ + 1)) ħ = √6 ħ = ${M.L_MAG.toFixed(3)}ħ，但 <i>L<sub>z</sub></i> 只能是 2ħ、ħ、0、−ħ 或 −2ħ。所以 <b>L</b> 落在五個圓錐之一上，與 <i>z</i> 軸夾著確定的角度，而它的 <i>x</i> 與 <i>y</i> 分量是不確定的（圖中畫成 <b>L</b> 繞著圓錐轉動）。</p>
      <div class="eq">${tex(String.raw`\cos\theta = \frac{m}{\sqrt{\ell(\ell+1)}}: \quad \theta = ${M.CONES.map(c => c.deg.toFixed(1)).join(String.raw`^\circ,\ `)}^\circ`)}</div>
      <p>即使 <i>m</i> = ℓ，<b>L</b> 仍偏離軸 ${M.CONES[0].deg.toFixed(1)}°：如果它沿著 <i>z</i> 軸，<i>L<sub>x</sub></i> 與 <i>L<sub>y</sub></i> 就都確定為零，而這是對易關係所禁止的。ℓ = 0, 1, 2, 3 的字母 s、p、d、f，來自 19 世紀對光譜線的描述：sharp（銳）、principal（主）、diffuse（漫）、fundamental（基）。</p>`,
    cam: { target: [ST.angmom + 0.5, -0.5, 0], az: 22, el: 14, dist: 28 }, lit: 'lvec', look: {}, scene: 'angmom',
    fig: "ℓ = 2 的五個圓錐",
  },
  {
    kicker: '6.3', title: "能階與光譜", sub: "Eₙ = −13.6 eV/n²",
    body: `
      <p class="lede">徑向方程式只有在下列條件下才有可歸一化的解</p>
      <div class="eq">${tex(String.raw`E_n = -\frac{m_e e^4}{2(4\pi\varepsilon_0)^2\hbar^2}\,\frac{1}{n^2} = -\frac{13.6\ \text{eV}}{n^2}, \qquad n = 1, 2, 3, \ldots`)}</div>
      <p>其中 ℓ = 0 到 <i>n</i> − 1。能量只與 <i>n</i> 有關，所以第 <i>n</i> 能階有 <i>n</i><sup>2</sup> 個態（算入自旋則是 2<i>n</i><sup>2</sup> 個）。考慮約化質量後，<i>E</i><sub>1</sub> = −${M.ION.toFixed(3)} eV，這正是氫的游離能實測值。圖中的能階依 ℓ 排成直行。</p>
      <p>在能階之間躍遷會放出或吸收一個帶有能量差的光子，這就給出<b>芮得柏公式</b>（1888 年由譜線得出）：</p>
      <div class="eq">${tex(String.raw`\frac{1}{\lambda} = R_{\text{H}}\Big(\frac{1}{n_f^2} - \frac{1}{n_i^2}\Big), \qquad R_{\text{H}} = 1.0968\times10^{7}\ \text{m}^{-1}`)}</div>
      <p>躍遷到 <i>n</i> = 1 是紫外線的<b>萊曼</b>系，到 <i>n</i> = 2 是可見光的<b>巴耳末</b>系（Hα ${nm(M.H_A)} nm，紅色；Hβ ${nm(M.H_B)} nm），到 <i>n</i> = 3 是紅外線的<b>帕申</b>系。（這裡的波長是真空中的；在空氣中 Hα 是 656.3 nm。）</p>
      <p>並非每種躍遷都會發生。光子帶有一單位的角動量，所以在一般的（電偶極）躍遷中，ℓ 恰好改變一：<b>Δℓ = ±1</b>。圖中追蹤一個電子：一個 ${nm(M.ABS_41)} nm 的紫外線光子把它從 1s 提升到 4p；它先落到 3d（${nm(M.PA_A)} nm，帕申 α），再到 2p（${nm(M.H_A)} nm，Hα），最後到 1s（${nm(M.LY_A)} nm，萊曼 α）。2s 態在 ℓ 差一的位置沒有更低的態，所以壽命約為 0.12 s，比 2p（1.6 ns）長了約 80 百萬倍。</p>
      <p>更細微的效應會使這些能階略微分裂：相對論效應與自旋軌道耦合（<b>精細結構</b>，約為能量的 α<sup>2</sup> ≈ 5 × 10<sup>−5</sup> 倍，其中 α ≈ 1/${(1 / M.ALPHA_FS).toFixed(0)}），以及質子的磁性，它使 1s 分裂 5.9 × 10<sup>−6</sup> eV，產生 21 cm 的無線電譜線，可用來描繪整個銀河系中的氫。</p>`,
    cam: LEV_CAM, lit: 'photons6', look: {}, scene: 'levels',
    fig: "升一個光子，降三個",
  },
  {
    kicker: '6.4', title: "徑向波函數", sub: "電子離核多遠",
    body: `
      <p class="lede">在任何方向上，於 <i>r</i> 與 <i>r</i> + <i>dr</i> 之間找到電子的機率，是徑向機率密度，它計入了每個球殼的面積：</p>
      <div class="eq">${tex(String.raw`P(r)\,dr = r^2\,|R_{n\ell}(r)|^2\,dr, \qquad R_{10} = \frac{2}{a_0^{3/2}}\,e^{-r/a_0}`)}</div>
      <p>對 1s 而言，它在 <i>r</i> = <i>a</i><sub>0</sub>（波耳半徑）處達到峰值，但由於有一條長尾巴，平均值在更遠處：</p>
      <div class="eq">${tex(String.raw`\langle r\rangle = \frac{a_0}{2}\big[3n^2 - \ell(\ell+1)\big] = 1.5\,a_0 \ \text{for 1s}`)}</div>
      <p>陰影面積是在 <i>r</i> 以內找到電子的機率。在一個波耳半徑之內是 1 − 5<i>e</i><sup>−2</sup> = ${M.IN_A0.toFixed(3)}：電子在外面的時候比在裡面還多。</p>
      <p>每個 <i>R</i><sub><i>n</i>ℓ</sub> 都有 <i>n</i> − ℓ − 1 個<b>徑向節點</b>，也就是電子永遠找不到的球面：2s 有一個，位於 <i>r</i> = ${M.NODE_2S}<i>a</i><sub>0</sub>。ℓ = <i>n</i> − 1 的態沒有節點，並在 <i>n</i><sup>2</sup><i>a</i><sub>0</sub> 處達到峰值（2p 是 4<i>a</i><sub>0</sub>，3d 是 9<i>a</i><sub>0</sub>）：這就是波耳的軌道半徑，成為最可能出現的距離。原子隨 <i>n</i><sup>2</sup> 增大：在 <i>n</i> = 100 的態中，氫原子約有一微米寬。</p>`,
    cam: { target: [ST.radial - 0.6, -0.4, 0], az: 0, el: 4, dist: 27 }, lit: 'inside', look: {}, scene: 'radial',
    fig: "最可能在 a₀，平均為 1.5 a₀",
  },
  {
    kicker: '6.5', title: "軌域與量子數", sub: "n、ℓ、m：化學的形狀",
    body: `
      <p class="lede">軌域就是畫在空間中的 |ψ<sub><i>n</i>ℓ<i>m</i></sub>|<sup>2</sup>。它的形狀來自 <i>Y</i><sub>ℓ</sub><sup><i>m</i></sup>，大小來自 <i>R</i><sub><i>n</i>ℓ</sub>。</p>
      <div class="eq">${tex(String.raw`|\psi_{100}|^2 \propto e^{-2r/a_0}, \quad |\psi_{210}|^2 \propto r^2e^{-r/a_0}\cos^2\theta, \quad |\psi_{320}|^2 \propto r^4e^{-2r/3a_0}(3\cos^2\theta - 1)^2`)}</div>
      <p>s 態是球形。2p<sub><i>z</i></sub> 在 θ = 90° 的平面上為零：沿 <i>z</i> 軸有兩個波瓣。3d<sub><i>z</i>²</sub> 在 θ = 54.7° 與 125.3° 的兩個圓錐面上為零，此處 3 cos<sup>2</sup>θ = 1：有兩個波瓣和一個環。每個軌域有 ℓ 個角向節點（平面或圓錐面）與 <i>n</i> − ℓ − 1 個徑向節點，合計 <i>n</i> − 1 個。</p>
      <p>圖中的每個雲各有 ${M.CLOUD_N} 個點，依這些密度隨機抽取，並以不同的比例尺繪製（見長條）。<i>m</i> = ±1 的態是繞著 <i>z</i> 軸的環；化學家把它們成對相加，得到實數的 p<sub><i>x</i></sub> 與 p<sub><i>y</i></sub> 軌域，也就是 p<sub><i>z</i></sub> 沿其他軸的複本。</p>
      <p>在電子較多的原子中，同樣的標記仍然適用，只是能量現在也與 ℓ 有關。再加上電子的自旋（<i>m<sub>s</sub></i> = ±½，第 7 章），以及沒有兩個電子能共用全部四個量子數的規則，各殼層就可容納 2、8、18、32 個電子：這就是週期表的各列。</p>`,
    cam: { target: [ST.orbitals + 4.6, -0.1, 0], az: 0, el: 8, dist: 18 }, lit: 'd3', look: {}, scene: 'orbitals',
    fig: "兩個波瓣和一個環：3d",
  },
];

export const PLATES = {
  nuclei: { text: "質子、z 軸，以及每個雲的比例尺。質子太小了，在這個比例下完全看不見。", facts: () => [["質子半徑", "0.84 fm"], ['a₀', `${M.A0.toFixed(4)} nm`]] },
  s1: { text: "1s 基態：球形的雲，在質子處最密。", facts: () => [["n, ℓ, m", '1, 0, 0'], ['E', `${M.LEV[0].toFixed(2)} eV`], ['⟨r⟩', "1.5 a₀"]] },
  p2: { text: "m = 0 的 2p 態（2p_z）：沿 z 軸有兩個波瓣，中間的平面上什麼也沒有。", facts: () => [["n, ℓ, m", '2, 1, 0'], ['E', `${M.LEV[1].toFixed(2)} eV`], ['⟨r⟩', "5 a₀"]] },
  d3: { text: "m = 0 的 3d 態（3d_z²）：沿 z 軸有兩個波瓣，中間有一個環，被兩個為零的圓錐面隔開。", facts: () => [["n, ℓ, m", '3, 2, 0'], ['E', `${M.LEV[2].toFixed(2)} eV`], ['⟨r⟩', "10.5 a₀"]] },
  zaxis: { text: "z 軸：L 的分量可以確定的方向。", facts: () => [] },
  cones: { text: "對 ℓ = 2，L 只能落在五個圓錐之一上，每個 m 對應一個。每個圓錐的斜邊長度都相同，為 √6 ħ。", facts: () => M.CONES.map(c => [`m = ${c.m}`, `${c.deg.toFixed(1)}°`]) },
  lvec: { text: "角動量向量：它的長度與 z 分量是確定的，x 與 y 分量則不確定，畫成繞著圓錐轉動。", facts: s => { const m = M.angM(s.c); return [['|L|', `${M.L_MAG.toFixed(3)} ħ`], ['m', `${m}`], ["與 z 軸的夾角", `${M.coneAngle(2, m).toFixed(1)}°`]]; } },
  lz: { text: "z 分量 Lz = mħ，是 ħ 的整數倍。", facts: s => [["Lz", `${M.angM(s.c)} ħ`]] },
  levels6: { text: "能階，依 ℓ（s、p、d、f）排成直行。在氫原子中，能量只與 n 有關。", facts: () => M.LEV.slice(0, 4).map((e, i) => [`n = ${i + 1}`, `${e.toFixed(3)} eV`]) },
  ionize: { text: "E = 0：高於此值，電子就不再被束縛。", facts: () => [["游離能", `${M.ION.toFixed(3)} eV`]] },
  electron6: { text: "電子依 1s → 4p → 3d → 2p → 1s 躍遷：每一步 ℓ 都改變一。", facts: s => { const t = M.specAt(s.c); return [['now', `${t.from[0]}${'spdf'[t.from[1]]} → ${t.to[0]}${'spdf'[t.to[1]]}`]]; } },
  photons6: { text: "光子：藍色是被吸收的，紅色是放出的。每個光子恰好帶有兩個能階之間的能量，所以它的波長是 λ = hc/ΔE。", facts: s => { const t = M.specAt(s.c), dE = Math.abs(M.hEr(t.from[0]) - M.hEr(t.to[0])); return [['ΔE', `${dE.toFixed(3)} eV`], ['λ', `${nm(M.HC / dE)} nm`]]; } },
  r1s: { text: "1s 的 P(r)：只有一個峰，位於 a₀。", facts: () => [['peak', "1 a₀"], ['⟨r⟩', "1.5 a₀"]] },
  r2s: { text: "2s 的 P(r)：內側有一個小丘，在 2a₀ 處有一個節點，然後是主峰。", facts: () => [['node', "2 a₀"], ['⟨r⟩', "6 a₀"]] },
  r2p: { text: "2p 的 P(r)：一個峰，位於 4a₀，沒有節點。", facts: () => [['peak', "4 a₀"], ['⟨r⟩', "5 a₀"]] },
  r3d: { text: "3d 的 P(r)：一個峰，位於 9a₀，沒有節點。", facts: () => [['peak', "9 a₀"], ['⟨r⟩', "10.5 a₀"]] },
  inside: { text: "陰影面積：1s 電子比 r 更靠近核的機率。", facts: s => { const r = M.radR(s.c); return [['r', `${r.toFixed(2)} a₀`], ['P(closer)', M.cumP(1, 0, r).toFixed(3)]]; } },
  mean1s: { text: "1s 的最可能距離（虛線，a₀）與平均距離（實線，1.5a₀）。", facts: () => [["最可能", "1 a₀"], ['average', "1.5 a₀"]] },
};
