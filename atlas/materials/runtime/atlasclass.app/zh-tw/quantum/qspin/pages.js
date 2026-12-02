// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const SG_CAM = { target: [ST.sg - 1.0, 0.1, 0], az: 10, el: 10, dist: 42 };

export const PAGES = [
  {
    kicker: "第 7 章", title: "自旋與糾纏", sub: "沒有旋轉的角動量，以及沒有訊號的關聯",
    body: `
      <p class="lede">1922 年，奧托·史特恩與瓦爾特·革拉赫讓銀原子穿過一個磁場由下往上增強的磁鐵。以每種傾角排列的微小指南針，本應散成一條線。結果原子落在兩個點上，中間什麼也沒有。</p>
      <p>這兩個點就是電子的<b>自旋</b>：它是一種角動量，但沒有任何東西在旋轉，沿著任何軸，它都只能是 +ħ/2 或 −ħ/2。它只需要兩個數就能描述，因此是最簡單的量子系統，也就是<b>量子位元</b>。</p>
      <p>本章從史特恩–革拉赫實驗開始，追蹤自旋到它的數學（旋量、包立矩陣、布洛赫球）、它在磁場中的行為、粒子全同時會發生什麼（不相容原理），最後是共用同一個態的兩個自旋：<b>糾纏</b>，以及貝爾證明沒有任何定域理論能複製它。</p>`,
    cam: SG_CAM, lit: 'spots', look: {}, scene: 'sg',
    fig: "兩個點，而不是一片模糊",
  },
  {
    kicker: '7.1', title: "史特恩–革拉赫實驗", sub: "只有向上或向下的磁矩",
    body: `
      <p class="lede">磁矩 μ 在隨高度變化的磁場中，會受到沿梯度方向的力：</p>
      <div class="eq">${tex(String.raw`F_z = \mu_z\,\frac{\partial B_z}{\partial z}`)}</div>
      <p>銀原子有 47 個電子；其中 46 個兩兩配對，最後一個位於 s 態（ℓ = 0），所以原子的磁矩就是那個電子的自旋磁矩，μ<sub><i>z</i></sub> = ±μ<sub>B</sub>，其中 μ<sub>B</sub> = <i>e</i>ħ/2<i>m</i><sub>e</sub> = ${(M.MU_B_J * 1e24).toFixed(3)} × 10<sup>−24</sup> J/T，稱為<b>波耳磁子</b>。</p>
      <p><b>例題。</b>取梯度 10 T/cm（${M.AG.G} T/m）、原子速度 ${M.AG.v} m/s、磁鐵長 ${M.AG.L * 100} cm。力為 μ<sub>B</sub> × ${M.AG.G} = ${(M.SG_F * 1e21).toFixed(2)} × 10<sup>−21</sup> N。一個銀原子（108 u = ${(M.AG.m * 1e25).toFixed(2)} × 10<sup>−25</sup> kg）以 ${(M.SG_A / 1e4).toFixed(2)} × 10<sup>4</sup> m/s<sup>2</sup> 的加速度加速 <i>t</i> = ${(M.SG_T * 1e6).toFixed(0)} μs：</p>
      <div class="eq">${tex(String.raw`z = \tfrac12 a t^2 = \tfrac12\,(${(M.SG_A / 1e4).toFixed(2)}\times10^{4})(${(M.SG_T * 1e6).toFixed(0)}\times10^{-6})^2 = ${(M.SG_Z * 1e3).toFixed(3)}\ \text{mm}`)}</div>
      <p>各向兩側偏轉，兩個點相距約四分之一毫米，這就是這個實驗為何如此難做。（圖中誇大了分裂的程度。）</p>
      <p>史特恩與革拉赫把這個結果當作波耳軌道「空間量子化」的證據。正確的解讀在 1925 年出現，當時塞繆爾·古德史密特與喬治·烏倫貝克提出電子本身帶有角動量 ħ/2：<b>自旋</b>，量子數為 <i>s</i> = ½，所以 <i>S<sub>z</sub></i> = <i>m<sub>s</sub></i>ħ，其中 <i>m<sub>s</sub></i> = ±½，而 |<b>S</b>| = √(<i>s</i>(<i>s</i> + 1)) ħ = (√3/2)ħ。</p>`,
    cam: SG_CAM, lit: 'atoms', look: {}, scene: 'sg',
    fig: "向上或向下，絕不在中間",
  },
  {
    kicker: '7.2', title: "旋量與包立矩陣", sub: "自旋用兩個數描述",
    body: `
      <p class="lede">自旋為 ½ 的態是一個<b>旋量</b>：兩個複機率幅，分別對應沿 <i>z</i> 軸的向上與向下。</p>
      <div class="eq">${tex(String.raw`\chi = a\,|{\uparrow}\rangle + b\,|{\downarrow}\rangle = \begin{pmatrix} a \\ b \end{pmatrix}, \qquad |a|^2 + |b|^2 = 1`)}</div>
      <p>自旋分量為 <b>S</b> = (ħ/2)<b>σ</b>，其中的矩陣是沃爾夫岡·包立的矩陣（1927 年）：</p>
      <div class="eq">${tex(String.raw`\sigma_x = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}, \quad \sigma_y = \begin{pmatrix} 0 & -i \\ i & 0 \end{pmatrix}, \quad \sigma_z = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}`)}</div>
      <p>每個矩陣的本徵值都是 ±1，所以每個分量測得的都是 ±ħ/2。它們不可交換（[<i>S<sub>x</sub></i>, <i>S<sub>y</sub></i>] = <i>i</i>ħ<i>S<sub>z</sub></i>），所以沒有任何自旋能同時具有確定的 <i>S<sub>x</sub></i> 與 <i>S<sub>z</sub></i>。<i>S<sub>x</sub></i> 的本徵態為</p>
      <div class="eq">${tex(String.raw`|{\pm x}\rangle = \frac{1}{\sqrt2}\big(|{\uparrow}\rangle \pm |{\downarrow}\rangle\big), \qquad |\langle{\pm x}|{\uparrow}\rangle|^2 = \frac12`)}</div>
      <p>圖中把三個磁鐵串接起來。第一個只保留沿 <i>z</i> 軸向上的自旋（一半的原子）。第二個沿 <i>x</i> 軸，把它們以 50/50 分開，並保留 +<i>x</i>（四分之一）。如果原子還「記得」自己沿 <i>z</i> 軸向上，第三個磁鐵就會讓它們全部向上。但它又把它們平均分開，各占八分之一：測量 <i>S<sub>x</sub></i> 抹去了 <i>S<sub>z</sub></i> 的值，正如對易子所說的。</p>`,
    cam: { target: [ST.seq + 0.7, 0, 0], az: 8, el: 10, dist: 46 }, lit: 'seqatoms', look: {}, scene: 'seq',
    fig: "測量 x 會抹去 z",
  },
  {
    kicker: '7.3', title: "磁場中的自旋", sub: "布洛赫球與拉莫進動",
    body: `
      <p class="lede">除了整體相位之外，每個旋量都可以用兩個角度寫出：</p>
      <div class="eq">${tex(String.raw`\chi = \cos\frac{\theta}{2}\,|{\uparrow}\rangle + e^{i\phi}\sin\frac{\theta}{2}\,|{\downarrow}\rangle`)}</div>
      <p>所以每個態都是一個球面上的點，這個球稱為<b>布洛赫球</b>，並且是沿方向 (θ, φ) 的自旋向上態。沿 <i>z</i> 軸的向上與向下是相反的兩極；±<i>x</i> 位於赤道上。圖中的自旋傾斜了 θ = ${M.BLOCH.th}°，所以沿 <i>z</i> 軸測量得到向上的機率是 cos<sup>2</sup>30° = ${M.P_UP.toFixed(2)}。</p>
      <p>在沿 <i>z</i> 方向的磁場 <b>B</b> 中，能量為 <i>H</i> = −γ<b>B</b>·<b>S</b>，自旋會<b>進動</b>：φ 穩定地轉動而 θ 保持不變，其拉莫頻率為</p>
      <div class="eq">${tex(String.raw`\omega = \gamma B, \qquad \frac{\gamma_e}{2\pi} = ${(M.F_E / 1e9).toFixed(1)}\ \text{GHz/T}, \qquad \frac{\gamma_p}{2\pi} = ${(M.F_P / 1e6).toFixed(2)}\ \text{MHz/T}`)}</div>
      <p>對電子與質子皆然（就大小而言；電子轉的方向相反）。向上與向下的機率始終不變；只有它們之間的相位改變。這就是磁共振：醫院 1.5 T 的 MRI 掃描儀以 ${(M.MRI[0] / 1e6).toFixed(1)} MHz 驅動水中的質子，3 T 時則是 ${(M.MRI[1] / 1e6).toFixed(1)} MHz。</p>
      <p>完整轉 360° 會使 χ 變成 −χ：旋量需要轉 720° 才會回到自己。這個正負號在單一自旋上看不見，但會出現在干涉中，並在 1975 年用中子測量到。</p>`,
    cam: { target: [ST.bloch - 0.4, 0, 0], az: 20, el: 14, dist: 22 }, lit: 'spin', look: {}, scene: 'bloch',
    fig: "繞著 B 進動的自旋",
  },
  {
    kicker: '7.4', title: "兩個自旋與全同粒子", sub: "單態、三重態與不相容原理",
    body: `
      <p class="lede">兩個自旋為 ½ 的粒子有四個態。合起來，它們形成總自旋 <i>S</i> = 1 的<b>三重態</b>，交換兩者時是對稱的，以及 <i>S</i> = 0 的<b>單態</b>，是反對稱的：</p>
      <div class="eq">${tex(String.raw`\begin{aligned} S = 1&: \quad |{\uparrow\uparrow}\rangle, \quad \tfrac{1}{\sqrt2}\big(|{\uparrow\downarrow}\rangle + |{\downarrow\uparrow}\rangle\big), \quad |{\downarrow\downarrow}\rangle \\ S = 0&: \quad \tfrac{1}{\sqrt2}\big(|{\uparrow\downarrow}\rangle - |{\downarrow\uparrow}\rangle\big)\end{aligned}`)}</div>
      <p>全同粒子即使在原則上也無法區分，所以交換它們只能使態改變一個正負號。自旋為整數的粒子（光子、氦-4 原子）是<b>玻色子</b>：對稱。自旋為半整數的粒子（電子、質子、中子）是<b>費米子</b>：反對稱。對盒子中的兩個粒子，一個在態 1，一個在態 2：</p>
      <div class="eq">${tex(String.raw`\psi_\pm(x_1, x_2) = \frac{1}{\sqrt2}\big[\phi_1(x_1)\phi_2(x_2) \pm \phi_2(x_1)\phi_1(x_2)\big]`)}</div>
      <p>反對稱的那個在 <i>x</i><sub>1</sub> = <i>x</i><sub>2</sub> 處（圖中的對角線）處處為零：費米子絕不會在同一位置、同一自旋態被找到，而且如果兩者處於同一個態，ψ 就會完全消失。這就是<b>包立不相容原理</b>（1925 年），它造就了週期表，並使物質不致塌縮。玻色子則相反，會聚集在一起。</p>
      <p><b>例題。</b>對可區分的粒子，兩者都在盒子左半邊的機率是 ¼。以重疊積分 ∫<sub>0</sub><sup><i>L</i>/2</sup>φ<sub>1</sub>φ<sub>2</sub> <i>dx</i> = 4/3π = ${M.OVL.toFixed(3)} 計算，玻色子是 ¼ + ${(M.OVL ** 2).toFixed(3)} = ${M.BOTH_LEFT.bose.toFixed(3)}，自旋相同的費米子是 ¼ − ${(M.OVL ** 2).toFixed(3)} = ${M.BOTH_LEFT.fermi.toFixed(3)}：這相當於一種吸引與排斥，卻完全沒有力。</p>`,
    cam: { target: [ST.pair, -0.6, 0], az: 0, el: 32, dist: 30 }, lit: 'fermi', look: {}, scene: 'pair',
    fig: "費米子避開對角線",
  },
  {
    kicker: '7.5', title: "糾纏與貝爾定理", sub: "沒有任何定域理論能匹配的關聯",
    body: `
      <p class="lede">把單態的兩個自旋朝相反方向送出。兩者各自都沒有自己的自旋方向；只有這一對才有一個態。沿同一軸測量時，兩者的結果永遠相反。沿夾角為 θ 的兩軸測量時：</p>
      <div class="eq">${tex(String.raw`E(\theta) = P_{\text{same}} - P_{\text{opposite}} = -\cos\theta`)}</div>
      <p>每個人單獨看到的是隨機的 50/50 序列，不論另一個人做什麼，所以無法傳遞訊息。但事後比較紀錄，兩者是有關聯的。愛因斯坦、波多斯基與羅森（1935 年）因此主張，結果必定是由理論遺漏的「隱變數」事先決定的。</p>
      <p>約翰·貝爾（1964 年）指出這可以被檢驗。任何定域隱變數理論都遵守 <b>CHSH 不等式</b>（1969 年），其中每一方有兩種設定：</p>
      <div class="eq">${tex(String.raw`S = \big|E(a, b) - E(a, b') + E(a', b) + E(a', b')\big| \le 2`)}</div>
      <p>量子力學在 <i>a</i> = 0°、<i>a</i>′ = 90°、<i>b</i> = 45°、<i>b</i>′ = 135° 時，給出四個大小為 1/√2 的關聯，以及</p>
      <div class="eq">${tex(String.raw`S = 4 \times \tfrac{1}{\sqrt2} = 2\sqrt2 = ${M.S_Q.toFixed(3)} > 2`)}</div>
      <p>圖中紅色曲線在 0°、90° 與 180° 以外的每個地方，都比簡單定域模型所能做到的最好結果（藍色，一條直線）彎得更遠。實驗站在量子力學這一邊：弗里德曼與克勞澤（1972 年）、阿蘭·阿斯佩的團隊（1982 年，在光子飛行途中切換設定），以及 2015 年的三個無漏洞檢驗（台夫特、維也納、NIST）。阿斯佩、約翰·克勞澤與安東·蔡林格共同獲得 2022 年諾貝爾獎。（對光子而言，角度要減半：相隔 22.5° 的偏振片相當於 45°。）</p>`,
    cam: { target: [ST.bell, 0.4, 0], az: 0, el: 6, dist: 28 }, lit: 'equantum', look: {}, scene: 'bell',
    fig: "量子勝過任何定域模型",
  },
];

export const PLATES = {
  oven: { text: "一座盛著銀的高溫爐，和一道把原子整成細束的狹縫。", facts: () => [['atom', "銀，108 u"]] },
  magnet: { text: "尖銳的磁極在上，有溝槽的磁極在下：尖邊附近磁場強得多，所以磁場隨高度而變。", facts: () => [["梯度（例）", "10 T/cm"]] },
  screen: { text: "原子落下的玻璃板。", facts: () => [] },
  classical: { text: "古典物理的預測：磁矩有各種傾角，從上到下偏轉各種大小。", facts: () => [] },
  atoms: { text: "飛行中的銀原子。每一個都被隨機地向上或向下推動相同的量。", facts: s => [['launched', `${M.sgCount(s.c)}`], ['force', `${(M.SG_F * 1e21).toFixed(2)} × 10⁻²¹ N`]] },
  spots: { text: "落點：兩個點，自旋向上與自旋向下，各占一半的原子。", facts: () => [["Sz", '±ħ/2'], ["分裂（例）", `${(2 * M.SG_Z * 1e3).toFixed(2)} mm`]] },
  boxes: { text: "三個史特恩–革拉赫磁鐵：沿 z、沿 x，再沿 z。", facts: () => [] },
  blocks: { text: "射束擋板：第一個磁鐵的向下射束與第二個磁鐵的 −x 射束被丟棄。", facts: () => [] },
  detectors: { text: "最後一個磁鐵之後的計數器：沿 z 向上與向下，相等。", facts: () => [['each', "⅛ 的原子"]] },
  beams: { text: "射束隨原子被丟棄而變細：1、½、¼，然後是 ⅛ 與 ⅛。", facts: () => [["z 之後", '½'], ["x 之後", '¼'], ["z 之後", '⅛ + ⅛']] },
  seqatoms: { text: "原子。先沿 z 向上、再沿 +x 的原子，從最後一個磁鐵出來時，沿 z 是隨機向上或向下。", facts: () => [["最後向上的機率", '0.5']] },
  sphere: { text: "布洛赫球：每個點代表「沿該方向自旋向上」的態。相對的點是相反的自旋。", facts: () => [] },
  bfield: { text: "沿 z 軸的磁場。", facts: () => [['electron', `${(M.F_E / 1e9).toFixed(1)} GHz/T`], ['proton', `${(M.F_P / 1e6).toFixed(2)} MHz/T`]] },
  trace: { text: "自旋的路徑：傾角固定的圓。轉動時，向上與向下的機率保持不變。", facts: () => [['θ', `${M.BLOCH.th}°`]] },
  spin: { text: "自旋在球面上的方向，以拉莫頻率繞著 B 進動。", facts: s => [['θ', `${M.BLOCH.th}°`], ['φ', `${(M.blochPhi(s.c) * 180 / Math.PI).toFixed(0)}°`], ['P(up)', M.P_UP.toFixed(2)]] },
  bose: { text: "在 x₁ 與 x₂ 找到兩者的機率，對稱態：沿對角線最高，也就是兩者在一起的地方。", facts: () => [["兩者都在左半邊", M.BOTH_LEFT.bose.toFixed(3)]] },
  fermi: { text: "反對稱態的同樣圖：沿整條對角線為零。自旋相同的全同費米子絕不會在同一位置。", facts: () => [["兩者都在左半邊", M.BOTH_LEFT.fermi.toFixed(3)]] },
  diag: { text: "直線 x₁ = x₂，以及在每個曲面上沿它滑動的一個點。", facts: s => { const x = M.pairS(s.c); return [['x', `${x.toFixed(2)} L`], ['bosons', M.pairD(x, x, 1).toFixed(2)], ['fermions', M.pairD(x, x, -1).toFixed(2)]]; } },
  source: { text: "單態自旋對的來源：總自旋為零，所以沿任何共同的軸，它們都相反。", facts: () => [] },
  alice: { text: "愛麗絲的分析器，固定沿 z 軸。她單獨的結果是隨機的 50/50 序列。", facts: () => [['a', '0°']] },
  bob: { text: "鮑伯的分析器，從 0° 擺到 180° 再擺回來。他單獨的結果也是 50/50。", facts: s => [['b', `${M.bobDeg(s.c).toFixed(0)}°`]] },
  pairs: { text: "一次一對。每個結果（紅色 +，藍色 −）都是隨機的；比較之下，兩者相同的機率是 sin²(θ/2)。", facts: s => { const d = M.bobDeg(s.c); return [['P(same)', (Math.sin(d * Math.PI / 360) ** 2).toFixed(2)]]; } },
  equantum: { text: "量子關聯 E(θ) = −cos θ，並標出目前的角度。", facts: s => { const d = M.bobDeg(s.c); return [['θ', `${d.toFixed(0)}°`], ['E', M.E_Q(d).toFixed(3)], ["CHSH S", M.S_Q.toFixed(3)]]; } },
  elocal: { text: "簡單的定域模型，每個粒子帶著指令：一條直線。貝爾定理說，沒有任何定域模型能達到 2√2。", facts: s => { const d = M.bobDeg(s.c); return [['E', M.E_LHV(d).toFixed(3)], ["CHSH 極限", '2']] } },
};
