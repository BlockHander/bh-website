// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const deg = th => th * 180 / Math.PI;
const BAL = [3, 4, 5, 6].map(n => M.lineNm(2, n));
const BASE = 6.626e-34 / (0.145 * 40);                                              // a baseball's wavelength

export const PAGES = [
  {
    kicker: "第 5 章", title: "原子", sub: "從原子核到量子化軌道,再到物質波",
    body: `
      <p class="lede">1900 年時,沒有人知道原子內部長什麼樣子。三十年間,五項實驗拼出了這幅圖像:微小而沉重的原子核;只在特定波長放出的光;能階;只能以固定份量損失能量的電子;以及像波一樣繞射的電子。</p>
      <p>圖中是波耳 1913 年的模型,它把這些想法連了起來。電子只在特定軌道上繞著質子運行,能量為 <i>E<sub>n</sub></i> = −13.6 eV/<i>n</i><sup>2</sup>。從 <i>n</i> = 3 躍遷到 <i>n</i> = 2 時,它放出一個能量為 ${f(M.EX3_E, 2)} eV 的光子:這就是氫的紅色譜線,波長 ${f(M.EX3_L, 0)} nm。</p>
      <p>波耳模型不是最終答案,量子力學用波函數取代了它的軌道。但它能完全正確地算出氫的能量,也讓這些概念得以串連起來。</p>`,
    cam: { target: [ST.bohr - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'photon', look: {}, scene: 'bohr',
    fig: "電子從 n = 3 降到 n = 2",
  },
  {
    kicker: '5.1', title: "原子核", sub: "拉塞福散射",
    body: `
      <p class="lede">湯姆森把原子想成一團帶正電的球,電子散布其中。1909 年,蓋革與馬士登用 α 粒子轟擊只有幾百個原子厚的金箔。幾乎所有粒子都直接穿過,但大約每 8000 個中有 1 個被反彈回來,偏轉超過 90°。</p>
      <p>散開的電荷不可能做到這一點。拉塞福在 1911 年證明,只有當所有正電荷與幾乎所有質量都集中在一個微小的<b>原子核</b>裡,才符合結果。以瞄準距離 <i>b</i> 經過的 α 粒子受到排斥,沿雙曲線偏轉角度 θ,其中</p>
      <div class="eq">${tex(String.raw`b = \frac{d}{2}\cot\frac{\theta}{2}, \qquad N(\theta) \propto \frac{1}{\sin^4(\theta/2)}`)}</div>
      <p>其中 <i>d</i> 是正面碰撞的最近距離,此時所有動能都已轉為電位能。</p>
      <p><b>例題。</b>一個 ${M.RU.K} MeV 的 α 粒子(電荷 2<i>e</i>)正對著金(<i>Z</i> = ${M.RU.Z})飛去。已知 <i>ke</i><sup>2</sup> = ${M.KE2} MeV·fm:</p>
      <div class="eq">${tex(String.raw`d = \frac{k(2e)(${M.RU.Z}e)}{K} = \frac{(${M.KE2})(2)(${M.RU.Z})}{${M.RU.K}}\ \text{fm} = ${M.D_HEAD.toFixed(1)}\ \text{fm}`)}</div>
      <p>所以原子核的寬度小於 30 fm(金原子核的半徑約為 ${f(M.RU.R, 0)} fm),而原子的寬度約 0.14 nm:原子核約小 20,000 倍。瞄準中心 <i>d</i>/2 = ${f(M.EX1_B90, 1)} fm 以內的 α 粒子,會偏轉超過 90°。</p>`,
    cam: { target: [ST.rutherford - 0.4, 0, 0], az: 0, el: 4, dist: 31 }, lit: 'alphas', look: {}, scene: 'rutherford',
    fig: "多數 α 粒子穿過;少數被反彈",
  },
  {
    kicker: '5.2', title: "線光譜", sub: "芮得柏公式",
    body: `
      <p class="lede">單一元素的熱氣體發出的不是普朗克的平滑曲線。它只在少數幾個尖銳的波長放出光,那是它的指紋;光穿過它時,吸收的也正是這幾個波長。氫的可見光譜線在 ${BAL.map(l => f(l, 1)).join(', ')} nm。</p>
      <p>1885 年,巴耳末找出了規律;芮得柏把它推廣。氫的每一條譜線都符合</p>
      <div class="eq">${tex(String.raw`\frac{1}{\lambda} = R\left(\frac{1}{n_f^2} - \frac{1}{n_i^2}\right), \qquad R = 1.097\times 10^{7}\ \text{m}^{-1}`)}</div>
      <p>其中整數 <i>n<sub>i</sub></i> &gt; <i>n<sub>f</sub></i>。每個 <i>n<sub>f</sub></i> 對應一個譜線系:<i>n<sub>f</sub></i> = 1 是紫外線區的萊曼系,2 是可見光區的巴耳末系,3 是紅外線區的帕申系。隨著 <i>n<sub>i</sub></i> 變大,譜線越擠越近,逼近一個極限。</p>
      <p><b>例題。</b>第一條巴耳末線,<i>n<sub>i</sub></i> = 3:</p>
      <div class="eq">${tex(String.raw`\frac{1}{\lambda} = (1.097\times10^7)\left(\frac{1}{4} - \frac{1}{9}\right) = 1.524\times 10^{6}\ \text{m}^{-1}, \qquad \lambda = ${M.HALPHA.toFixed(1)}\ \text{nm}`)}</div>
      <p>巴耳末系在 <i>n<sub>i</sub></i> → ∞ 時結束:λ = 4/<i>R</i> = ${f(M.BALMER_LIMIT, 1)} nm。光的公式裡出現整數,暗示原子裡有某種東西是可以數的。</p>`,
    cam: { target: [ST.spectra - 0.2, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'balmer', look: {}, scene: 'spectra',
    fig: "三個譜線系,各自擠向一個極限",
  },
  {
    kicker: '5.3', title: "波耳模型", sub: "Eₙ = −13.6 eV / n²",
    body: `
      <p class="lede">繞行的電子有加速度,依古典物理它應該輻射能量、螺旋向內,約在 10<sup>−11</sup> s 內墜入質子。波耳直接禁止了這件事。他的假設是:電子只在角動量為 ħ = <i>h</i>/2π 的整數倍的軌道上運動;在那些軌道上不輻射;只有在軌道之間躍遷時才放出或吸收光子,滿足 <i>hf</i> = <i>E<sub>i</sub></i> − <i>E<sub>f</sub></i>。</p>
      <p>把 <i>mvr</i> = <i>n</i>ħ 與庫侖力 <i>mv</i><sup>2</sup>/<i>r</i> = <i>ke</i><sup>2</sup>/<i>r</i><sup>2</sup> 結合起來:</p>
      <div class="eq">${tex(String.raw`r_n = n^2 a_0,\ \ a_0 = ${M.A0}\ \text{nm}, \qquad E_n = -\frac{13.6\ \text{eV}}{n^2}`)}</div>
      <p>基態是 <i>n</i> = 1,比靜止的自由電子低 13.6 eV:這就是氫的游離能。在基態時,電子的速率為 2.19 × 10<sup>6</sup> m/s,約為 <i>c</i>/137。</p>
      <p><b>例題。</b>從 <i>n</i> = 3 躍遷到 <i>n</i> = 2:</p>
      <div class="eq">${tex(String.raw`E = 13.6\left(\frac{1}{4} - \frac{1}{9}\right) = ${M.EX3_E.toFixed(2)}\ \text{eV}, \qquad \lambda = \frac{${M.HC.toFixed(0)}}{${M.EX3_E.toFixed(3)}} = ${M.EX3_L.toFixed(0)}\ \text{nm}`)}</div>
      <p>波耳公式就是芮得柏公式,只是 <i>R</i> = 13.6 eV/<i>hc</i> = 1.097 × 10<sup>7</sup> m<sup>−1</sup> 是推導出來的,而不是擬合出來的。它不適用於多於一個電子的原子,而軌道本身後來也被證明是錯的;能量則在量子力學中保留了下來。</p>`,
    cam: { target: [ST.bohr - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'levels', look: {}, scene: 'bohr',
    fig: "軌道在 n²a₀,能階在 −13.6/n²",
  },
  {
    kicker: '5.4', title: "法蘭克–赫茲實驗", sub: "用碰撞找出能階",
    body: `
      <p class="lede">光譜透過光讓我們看見能階。1914 年,詹姆斯·法蘭克與古斯塔夫·赫茲則用電子去撞原子,找到了能階。</p>
      <p>熱陰極發出的電子穿過汞蒸氣,被加速朝向電壓為 <i>V</i> 的柵極。過了柵極後,一個小小的反向電壓會擋回能量太低的電子,所以板極電流算的是帶著多餘能量抵達的電子。</p>
      <p>隨著 <i>V</i> 升高,電流上升,直到 <i>V</i> 達到 ${M.FH.ex} V。這時電流驟降:帶有 ${M.FH.ex} eV 的電子現在可以把剛好這麼多的能量交給汞原子,使它躍升到第一激發態,自己則一點能量也不剩。在 ${(2 * M.FH.ex).toFixed(1)} V 時它們能這樣做兩次,在 ${(3 * M.FH.ex).toFixed(1)} V 時三次。能量較少的碰撞是彈性的:汞原子要嘛吸收 ${M.FH.ex} eV,要嘛什麼也不吸收。</p>
      <p>被激發的原子接著落回低能階,放出紫外線,波長為</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{hc}{E} = \frac{${M.HC.toFixed(0)}\ \text{eV}\cdot\text{nm}}{${M.FH.ex}\ \text{eV}} = ${M.FH_L.toFixed(0)}\ \text{nm}`)}</div>
      <p>這正是汞的強譜線 253.7 nm。同樣的能量間隔,用碰撞看到,也用光看到。</p>`,
    cam: { target: [ST.franck - 1.4, -0.6, 0], az: 0, el: 4, dist: 32 }, lit: 'fhcurve', look: {}, scene: 'franck',
    fig: "每隔 4.9 伏特出現一次下降",
  },
  {
    kicker: '5.5', title: "物質波", sub: "λ = h/p",
    body: `
      <p class="lede">如果光這種波會以粒子的形式出現,也許粒子也是波。1924 年,德布羅意提出每個粒子都有波長</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{h}{p}`)}</div>
      <p>這解釋了波耳的規則:當整數個波長剛好繞軌道一圈時,該軌道才被允許,2π<i>r</i> = <i>n</i>λ;再代入 λ = <i>h</i>/<i>mv</i>,正好就是 <i>mvr</i> = <i>n</i>ħ。在其他軌道上,波會與自己干涉而相消。</p>
      <p>對於經過 <i>V</i> 伏特加速的電子,<i>p</i> = √(2<i>meV</i>),λ = 1.226 nm/√<i>V</i>。</p>
      <p><b>例題。</b>1927 年,戴維森與革末把 ${M.DG.V} eV 的電子射向鎳晶體,在 ${M.DG.th}° 處發現強烈的反射。預測的波長為</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{1.226}{\sqrt{${M.DG.V}}}\ \text{nm} = ${M.DG_L.toFixed(3)}\ \text{nm}`)}</div>
      <p>把表面的原子列(<i>d</i> = ${M.DG.d} nm)當成光柵,峰值需要滿足 <i>d</i> sin θ = λ:(${M.DG.d})(sin ${M.DG.th}°) = ${M.DG_LX.toFixed(3)} nm。電子會繞射。</p>
      <p>一顆投出的棒球(0.145 kg,速率 40 m/s)的 λ = ${f(BASE * 1e34, 2)} × 10<sup>−34</sup> m:小到任何波動效應都無法顯現。物質波只在原子尺度才重要,那正是量子力學研究的對象。</p>`,
    cam: { target: [ST.waves - 0.4, -0.2, 0], az: 0, el: 4, dist: 31 }, lit: 'standing', look: {}, scene: 'waves',
    fig: "電子也是波",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  gold: { text: "一顆金原子核,畫得極度放大:它的半徑約 7 fm,含有 79 個質子與 118 個中子。", facts: () => [['Z', `${M.RU.Z}`], ['radius', `${f(M.RU.R, 1)} fm`]] },
  closest: { text: "正面最近距離的圓:7.7 MeV 的 α 粒子在此停下並折返。", facts: () => [['d', `${M.D_HEAD.toFixed(1)} fm`], ["K → U", `${M.RU.K} MeV`]] },
  alphas: { text: "以不同瞄準距離射出的 α 粒子。瞄得越近,偏轉越大。", facts: () => [["偏轉 90° 的 b", `${f(M.EX1_B90, 1)} fm`], ["偏轉 162° 的 b", `${f(M.D_HEAD * 0.08, 1)} fm`]] },
  thomson: { text: "湯姆森的原子把電荷散開,所以沒有任何 α 粒子會偏轉超過零點幾度。", facts: () => [] },
  lyman: { text: "萊曼系:躍遷到 n = 1,全在紫外線區。", facts: s => { const n = M.SERIES[0].ns[M.spIndex(s.c)]; return [['line', `${n} → 1`], ['λ', `${M.lineNm(1, n).toFixed(1)} nm`], ['limit', `${(1e9 / M.RH).toFixed(1)} nm`]]; } },
  balmer: { text: "巴耳末系:躍遷到 n = 2。前四條譜線是可見光。", facts: s => { const n = M.SERIES[1].ns[M.spIndex(s.c)]; return [['line', `${n} → 2`], ['λ', `${M.lineNm(2, n).toFixed(1)} nm`], ['limit', `${M.BALMER_LIMIT.toFixed(1)} nm`]]; } },
  paschen: { text: "帕申系:躍遷到 n = 3,在紅外線區。", facts: s => { const n = M.SERIES[2].ns[M.spIndex(s.c)]; return [['line', `${n} → 3`], ['λ', `${M.lineNm(3, n).toFixed(1)} nm`], ['limit', `${(9e9 / M.RH).toFixed(1)} nm`]]; } },
  orbits: { text: "波耳軌道 n = 1、2、3,半徑為 a₀、4a₀、9a₀。", facts: () => [['r₁', `${M.rn(1).toFixed(4)} nm`], ['r₂', `${M.rn(2).toFixed(4)} nm`], ['r₃', `${M.rn(3).toFixed(4)} nm`]] },
  proton: { text: "質子,氫的原子核。", facts: () => [] },
  electron: { text: "處於定態的電子:角動量 nħ,不輻射。", facts: s => { const n = M.boU(s.c) > M.BO.jump ? 2 : 3; return [['n', `${n}`], ['E', `${M.En(n).toFixed(2)} eV`], ['r', `${M.rn(n).toFixed(3)} nm`]]; } },
  photon: { text: "從 3 → 2 躍遷放出的光子:Hα 線。", facts: () => [['E', `${M.EX3_E.toFixed(3)} eV`], ['λ', `${M.EX3_L.toFixed(0)} nm`]] },
  levels: { text: "氫的能階,Eₙ = −13.6 eV / n²。零是靜止的自由電子。", facts: () => [1, 2, 3, 4].map(n => [`E${n}`, `${M.En(n).toFixed(2)} eV`]) },
  tube: { text: "陰極、汞蒸氣、電壓為 +V 的柵極,以及比柵極略低的板極。", facts: s => [['V', `${M.fhV(s.c).toFixed(1)} V`]] },
  fhelectron: { text: "穿過管子的電子。它的能量隨距離上升,直到足以激發一個原子。", facts: s => [['excitations', `${Math.floor(M.fhV(s.c) / M.FH.ex)}`]] },
  mercury: { text: "汞原子,在電子剛好具有 4.9 eV 的地方被撞擊。", facts: () => [["第一激發態", `${M.FH.ex} eV`]] },
  uv: { text: "被激發的原子放出的紫外線光子。", facts: () => [['λ', `${M.FH.line} nm`]] },
  fhcurve: { text: "板極電流對柵極電壓:峰值相隔 4.9 V,每個峰之後都急遽下降。", facts: s => { const v = M.fhV(s.c); return [['V', `${v.toFixed(1)} V`], ['current', `${M.current(v).toFixed(2)} (arb.)`]]; } },
  standing: { text: "繞軌道一圈的德布羅意波,有 n 個整數波長。只有這樣才能不相消地容納。", facts: s => [['n', `${M.dbN(s.c)}`], ['2πr', `${M.dbN(s.c)} λ`]] },
  nickel: { text: "鎳晶體的表面。", facts: () => [['d', `${M.DG.d} nm`]] },
  beam: { text: "經過 54 V 加速的電子。", facts: () => [['K', `${M.DG.V} eV`], ['λ', `${M.DG_L.toFixed(3)} nm`]] },
  lobe: { text: "散射強度對角度(以極座標圖畫出):在 50° 處有一個峰,正如波長 0.167 nm 的波的繞射所預測的。", facts: () => [['θ', `${M.DG.th}°`], ["d sin θ", `${M.DG_LX.toFixed(3)} nm`]] },
};
