// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, LIVE } from './world.js';
import { tex } from '../engine/tex.js';

const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const f2 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(2);
const G = M.GLY;
// worked examples: histidine and aspartate side chains at the pH of blood
const His = M.AMINO.find(a => a[0] === 'His'), Asp = M.AMINO.find(a => a[0] === 'Asp');
const hisRatio = 10 ** (M.PH_CELL - His[3]), hisProt = 100 / (1 + hisRatio);
const aspRatio = 10 ** (M.PH_CELL - Asp[3]);
const mass300 = 300 * M.RESIDUE / 1000;
const levY = 10 ** (M.levYears - Math.floor(M.levYears));
const byClass = k => M.AMINO.filter(a => a[2] === k);
const sci = (m, e) => `${m.toFixed(1)} × 10<sup>${e}</sup>`;

export const PAGES = [
  {
    kicker: "第 1 章", title: "胺基酸與蛋白質", sub: "20 種建構單元,一種摺疊形狀",
    body: `
      <p class="lede">每種生物體內的每一種蛋白質,都是由同樣的 ${M.STANDARD} 種胺基酸組成的長鏈。這些胺基酸的排列順序決定長鏈如何摺疊,而摺疊方式決定蛋白質的功能。</p>
      <p>圖中是丙胺酸,第二簡單的胺基酸,旁邊是它的鏡像。兩者的中心都是一個 <b>α 碳</b>,連著 4 個不同的基團:胺基(藍色的氮)、羧基(紅色的氧)、一個氫,以及一條側鏈,即 <b>R 基</b>(紅色的碳)。各種胺基酸之間唯一不同的部分就是 R 基。</p>
      <p>本章由單一胺基酸談到摺疊好的蛋白質:胺基酸如何得到與失去質子、20 種側鏈各有什麼特性、肽鍵如何把它們連成剛硬的骨架,以及這條骨架如何盤繞成螺旋與摺板,並摺疊成能運作的形狀。</p>
      <p>本章預設你已學過普通化學:酸與鹼、共價鍵與非共價鍵,以及自由能。</p>`,
    cam: { target: [ST.aa, 0, 0], az: 0, el: 8, dist: 36 }, lit: null, look: {}, scene: 'aa',
    fig: "丙胺酸與它的鏡像",
  },
  {
    kicker: '1.1', title: "胺基酸", sub: "帶有 4 個不同基團的 α 碳",
    body: `
      <p class="lede">α-胺基酸的胺基與羧基連在同一個碳上,即 α 碳,此碳上還連著一個氫與一個 R 基。</p>
      <p>α 碳周圍有 4 個不同的基團,所以它是<b>手性中心</b>:這個分子與它的鏡像無法疊合,就像左手無法與右手重疊一樣。這兩種形式是<b>鏡像異構物</b>,分別稱為 <b>L</b> 與 <b>D</b>。只有甘胺酸例外,它的 R 基是第二個氫,因此沒有手性中心。</p>
      <p>蛋白質中的胺基酸全都是 <b>L</b> 型。核糖體,以及把胺基酸裝載到 tRNA 上的酵素,都只辨識 L 型。D-胺基酸在自然界中也存在,見於細菌的細胞壁與某些肽類抗生素,但它們是由其他酵素放進去的。</p>
      <p>在 pH 7 附近的水中,兩端都不是電中性。羧基已經釋出質子(–COO<sup>−</sup>),胺基則接收了一個質子(–NH<sub>3</sub><sup>+</sup>)。同時帶有兩種電荷、淨電荷為零的分子稱為<b>兩性離子</b>,如圖所示。</p>
      <p>胺基酸連接成蛋白質後稱為<b>殘基</b>:每個胺基酸為了與下一個相連,都失去了一個水,剩下的就是殘基。一個殘基平均重 ${M.RESIDUE} 道爾頓,所以含 300 個殘基的蛋白質,質量約為 300 × ${M.RESIDUE} = ${mass300} kDa。</p>`,
    cam: { target: [ST.aa, 0, 0], az: 0, el: 10, dist: 32 }, lit: 'lAla', look: {}, scene: 'aa',
    fig: "L 與 D:互為鏡像",
  },
  {
    kicker: '1.2', title: "胺基酸的酸性與鹼性", sub: "pKa、滴定與等電點",
    body: `
      <p class="lede">胺基酸至少帶有兩個能釋出質子的基團。哪些基團已經釋出質子取決於 pH,這又決定了分子所帶的電荷。</p>
      <p><b>韓德森–哈塞爾巴赫方程式</b>把 pH 與某個基團兩種形式的比值連結起來:</p>
      <div class="eq">${tex(String.raw`\mathrm{pH} = \mathrm{p}K_a + \log\frac{[\mathrm{A^-}]}{[\mathrm{HA}]}`)}</div>
      <p>當 pH = p<i>K</i><sub>a</sub> 時,兩種形式的量相等。pH 每比 p<i>K</i><sub>a</sub> 高 1 個單位,比值就乘以 10。</p>
      <p>圖中以鹼滴定甘胺酸,起點是完全質子化的狀態。曲線有兩個平台,每個基團各一個。在第一個平台附近,p<i>K</i><sub>a1</sub> = ${G.pKa1},羧基釋出質子;在第二個平台附近,p<i>K</i><sub>a2</sub> = ${G.pKa2},胺基釋出質子。每個平台都是<b>緩衝</b>區:加入的鹼用來移除質子,所以 pH 變化很小。</p>
      <p>兩者之間的<b>等電點</b>處,幾乎每個分子都是兩性離子,淨電荷為零。對於沒有可解離側鏈的胺基酸,pI 是兩個 p<i>K</i><sub>a</sub> 的平均值:</p>
      <div class="eq">${tex(String.raw`\mathrm{pI} = \tfrac{1}{2}(${G.pKa1} + ${G.pKa2}) = ${M.pI.toFixed(2)}`)}</div>
      <p><b>例題。</b>組胺酸側鏈的 p<i>K</i><sub>a</sub> 為 ${His[3].toFixed(2)}。在 pH ${M.PH_CELL} 時,[A<sup>−</sup>]/[HA] = 10<sup>${f1(M.PH_CELL - His[3])}</sup> = ${f1(hisRatio)},所以有 ${f1(hisProt)}% 的組胺酸側鏈帶著質子。由於它的 p<i>K</i><sub>a</sub> 接近 7,組胺酸能在細胞的 pH 下給出或接收質子,這就是它出現在這麼多酵素活性位的原因。天冬胺酸側鏈(p<i>K</i><sub>a</sub> ${Asp[3]})的去質子化比例約為 ${Math.round(aspRatio).toLocaleString('en-US')} 比 1。</p>`,
    cam: { target: [ST.titr, -0.6, 0], az: 0, el: 4, dist: 44 }, lit: 'curve', look: {}, scene: 'titr',
    fig: "以鹼滴定甘胺酸",
  },
  {
    kicker: '1.3', title: "20 種側鏈", sub: "依與水的作用方式分組",
    body: `
      <p class="lede">R 基使 20 種胺基酸各不相同。它們依極性分組,也就是與水作用的強弱。</p>
      <table class="data">
        <tr><th>類別</th><th>胺基酸</th></tr>
        ${M.CLASSES.map(C => `<tr><td>${C.name}</td><td>${byClass(C.k).map(a => `${a[0]} (${a[1]})`).join(', ')}</td></tr>`).join('')}
      </table>
      <ul>
        <li><b>非極性、脂肪族</b>側鏈是烴類。在摺疊好的蛋白質內部,它們聚在一起,遠離水。甘胺酸最小,也最有彈性;脯胺酸的側鏈繞回自己的胺基,形成堅硬的彎折。</li>
        <li><b>芳香族</b>側鏈帶有環。酪胺酸與色胺酸在 280 nm 吸收紫外光,蛋白質濃度通常就是這樣測定的。</li>
        <li><b>極性、不帶電</b>側鏈能與水形成氫鍵。兩個半胱胺酸可被氧化形成共價的<b>雙硫鍵</b>,把蛋白質的不同部分鎖在一起。</li>
        <li><b>帶電</b>側鏈在 pH 7 時完全解離(組胺酸只有部分):離胺酸與精胺酸帶正電,天冬胺酸與麩胺酸帶負電。它們位於表面,並形成離子鍵(<b>鹽橋</b>)。</li>
      </ul>
      <p>側鏈的 p<i>K</i><sub>a</sub>:${M.AMINO.filter(a => a[3]).map(a => `${a[0]} ${a[3].toFixed(2)}`).join(', ')}。</p>`,
    cam: { target: [ST.side, 0, 0], az: 0, el: 4, dist: 42 }, lit: 'cls0', look: {}, scene: 'side',
    fig: "20 種胺基酸,依類別分",
  },
  {
    kicker: '1.4', title: "肽鍵", sub: "剛硬且平坦,每個殘基有 2 個可轉動處",
    body: `
      <p class="lede">肽鍵把一個胺基酸的羧基碳與下一個胺基酸的胺基氮連起來,同時釋出一個水。共振使它變得剛硬。</p>
      <p>氮的孤對電子與羰基共用,所以 C–N 鍵有部分雙鍵的性質。它的長度是 ${M.BOND.CN} Å:介於 C–N 單鍵(${M.BOND.single} Å)與 C=N 雙鍵(${M.BOND.double} Å)之間。它不能旋轉。它周圍的 6 個原子,即兩個 α 碳、C、O、N 與它的 H,位在同一平面上,稱為<b>肽基</b>,幾乎總是呈<i>反式</i>排列,兩個 α 碳位於相反兩側。</p>
      <p>因此骨架就像一串平板,以 α 碳為鉸鏈相連。每個殘基只有 2 個可轉動的鍵:<b>φ</b>(phi),繞 N–Cα 鍵;以及 <b>ψ</b>(psi),繞 Cα–C 鍵。蛋白質骨架的形狀,就是它所有 (φ, ψ) 數對的清單。</p>
      <p>大多數數對會使原子彼此撞在一起。允許的數對畫在<b>拉氏圖</b>上,集中在 2 個區域:右手 α 螺旋,約在 (${M.ANGLES.helix[0]}°, ${M.ANGLES.helix[1]}°);以及 β 摺板,約在 (${M.ANGLES.sheet[0]}°, ${M.ANGLES.sheet[1]}°)。圖中的模型就在兩者之間擺動。</p>`,
    cam: { target: [ST.pep, 0, 0], az: 18, el: 14, dist: 30 }, lit: 'plane1', look: {}, scene: 'pep',
    fig: "肽平面繞 φ 與 ψ 轉動",
  },
  {
    kicker: '1.5', title: "螺旋與摺板", sub: "二級結構,由骨架氫鍵維持",
    body: `
      <p class="lede">二級結構是規則、重複的骨架形狀,靠骨架自身 C=O 與 N–H 基團之間的氫鍵維持。</p>
      <p><b>α 螺旋。</b>骨架盤繞成右手螺旋,每圈 ${M.HELIX.perTurn} 個殘基。每個殘基沿軸上升 ${M.HELIX.rise} Å,所以一圈是 ${M.HELIX.perTurn} × ${M.HELIX.rise} = ${M.pitch.toFixed(1)} Å。第 <i>n</i> 個殘基的 C=O 與第 <i>n</i> + ${M.HB_GAP} 個殘基的 N–H 形成氫鍵,所以螺旋內每個骨架的 C=O 與 N–H 都有鍵結,氫鍵幾乎與軸平行。側鏈朝外。</p>
      <p><b>β 摺板。</b>骨架幾乎完全伸展,呈鋸齒狀,每個殘基約 ${M.SHEET.rise} Å。兩條或更多條股並排,在彼此之間形成氫鍵,可以是<b>平行</b>(股的方向相同)或<b>反平行</b>(方向相反,如圖所示)。側鏈交替朝摺板的上方與下方。</p>
      <p>有些殘基偏好其中一種結構。脯胺酸會破壞螺旋(它的氮沒有 H 可提供,環又擋住轉折);甘胺酸太有彈性,常見於連接各股的緊密 <b>β 轉角</b>。</p>
      <p><b>例題。</b>含 36 個殘基的螺旋有 36 / ${M.HELIX.perTurn} = ${36 / M.HELIX.perTurn} 圈,長度為 36 × ${M.HELIX.rise} = ${36 * M.HELIX.rise} Å;同樣 36 個殘基若成為 β 股,則伸展約 36 × ${M.SHEET.rise} = ${36 * M.SHEET.rise} Å。</p>`,
    cam: { target: [ST.helix, 0, 0], az: 0, el: 8, dist: 38 }, lit: 'hbonds', look: {}, scene: 'helix',
    fig: "α 螺旋與 β 摺板",
  },
  {
    kicker: '1.6', title: "摺疊", sub: "三級與四級結構,以及它為何穩固",
    body: `
      <p class="lede">長鏈摺疊成三級結構,是因為摺疊後的形式自由能較低。差距很小,而資訊就在序列之中。</p>
      <p><b>三級結構</b>是整條長鏈的 3D 排列;<b>四級結構</b>則是數條長鏈如何拼合在一起。兩者主要靠弱作用力維持:<b>疏水效應</b>(非極性側鏈被埋起來,釋放原本被迫有序排列的水,使熵增加)、氫鍵、鹽橋、凡得瓦接觸,以及在某些蛋白質中的雙硫鍵。</p>
      <p>摺疊要拿長鏈自身的熵去換這些作用力,兩者幾乎抵消。典型的摺疊蛋白質只比未摺疊的形式穩定 ${M.FOLD.dGlo}–${M.FOLD.dGhi} kJ/mol,相當於幾個氫鍵的能量。這就是熱、極端 pH、清潔劑或尿素那麼容易使蛋白質<b>變性</b>的原因。</p>
      <p><b>安芬森的實驗。</b>核糖核酸酶以尿素變性並還原其雙硫鍵後,在緩慢除去尿素時,重新摺疊成有活性的酵素。序列本身就含有摺疊所需的資訊。</p>
      <p><b>列文塔爾悖論。</b>一條 ${M.LEVINTHAL.n} 個殘基的長鏈,每個殘基能採取 ${M.LEVINTHAL.states} 種形狀,共有 ${M.LEVINTHAL.states}<sup>${M.LEVINTHAL.n}</sup> = 10<sup>${M.levCount}</sup> 種構形。每 10<sup>${Math.log10(M.LEVINTHAL.tryS)}</sup> 秒取樣一種,約需 ${sci(levY, Math.floor(M.levYears))} 年。真實的蛋白質在毫秒到秒之間就摺疊完成,所以摺疊不是隨機搜尋:長鏈沿著<b>摺疊漏斗</b>滑下,每個部分摺疊的狀態都比上一個更低、更緊密。許多蛋白質還有<b>分子伴護蛋白</b>幫忙,防止半摺疊的長鏈結成一團。</p>`,
    cam: { target: [ST.fold, 0, 0], az: 0, el: 22, dist: 38 }, lit: 'chain', look: {}, scene: 'fold',
    fig: "沿摺疊漏斗而下",
  },
];

export const PLATES = {
  lAla: { text: "L-丙胺酸,即蛋白質中所見的形式。α 碳連著 4 個不同的基團:胺基、羧基、氫,以及甲基 R 基。", facts: () => [["手性中心", "α 碳"], ["pH 7 時的淨電荷", "0(兩性離子)"]] },
  dAla: { text: "D-丙胺酸:原子相同、鍵結方式相同,但經過反射。任何旋轉都無法使它與 L 型重疊。", facts: () => [["存在於蛋白質中", 'never'], ["用於", "細菌細胞壁"]] },
  mirror: { text: "鏡子交換了 α 碳周圍的兩個基團。甘胺酸在那裡有兩個氫,所以它的鏡像就是自己。", facts: () => [] },
  curve: { text: "pH 對加入鹼量的關係。每一段平坦處都是一個緩衝區:一個基團正在交換它的質子。", facts: s => { const e = M.titrE(s.c); return [["已加入的 OH⁻", `${f2(e)} eq`], ['pH', f2(M.titrPH(e))]]; } },
  pka: { text: "在每個 pKa 處,該基團有一半失去了質子。pI 位於兩者的正中間。", facts: () => [["pKa₁(–COOH)", `${G.pKa1}`], ["pKa₂(–NH₃⁺)", `${G.pKa2}`], ['pI', M.pI.toFixed(2)]] },
  forms: { text: "目前 pH 下甘胺酸各種形式的占比:陽離子、兩性離子、陰離子。", facts: s => { const F = M.glyForms(M.titrPH(M.titrE(s.c))); return [['cation', `${Math.round(F[0] * 100)}%`], ['zwitterion', `${Math.round(F[1] * 100)}%`], ['anion', `${Math.round(F[2] * 100)}%`]]; } },
  ...Object.fromEntries(M.CLASSES.map((C, k) => [`cls${k}`, { text: `${C.name}的側鏈。`, facts: () => byClass(C.k).map(a => [`${a[0]} (${a[1]})`, a[3] ? `側鏈 pKa ${a[3].toFixed(2)}` : '']) }])),
  plane1: { text: "一個肽基:6 個原子在同一平面上。紅色的 C–N 肽鍵有部分雙鍵性質,所以不能轉動。", facts: () => [['C–N', `${M.BOND.CN} Å`], ["單鍵、雙鍵", `${M.BOND.single}、${M.BOND.double} Å`]] },
  plane2: { text: "下一個肽基。它與第一個肽基之間的夾角,只由它們之間 α 碳上的 φ 與 ψ 決定。", facts: () => [['φ', `${Math.round(LIVE.phi)}°`], ['ψ', `${Math.round(LIVE.psi)}°`]] },
  rgroup: { text: "殘基 2 的側鏈,位於兩個平面之間的 α 碳上。體積大的側鏈會排除許多 (φ, ψ) 數對。", facts: () => [] },
  helix: { text: "右手 α 螺旋:骨架盤繞,側鏈朝外。每隔 4 個殘基標成紅色。", facts: () => [["每圈殘基數", `${M.HELIX.perTurn}`], ["每個殘基的上升量", `${M.HELIX.rise} Å`], ['pitch', `${M.pitch.toFixed(1)} Å`]] },
  hbonds: { text: "骨架氫鍵:在螺旋內,從殘基 n 到 n + 4;在摺板中,則直接橫跨各股之間。", facts: () => [["螺旋,n 的 C=O 連到下列殘基的 N–H:", `n + ${M.HB_GAP}`]] },
  sheet: { text: "兩條方向相反的伸展股,彼此之間以氫鍵相連。", facts: () => [["每個殘基", `約 ${M.SHEET.rise} Å`]] },
  funnel: { text: "能量地形的示意圖。邊緣很寬(無數種未摺疊的形狀);底部很窄(唯一的天然形狀)。", facts: () => [["摺疊的穩定度", `${M.FOLD.dGlo}–${M.FOLD.dGhi} kJ/mol`]] },
  chain: { text: "正在摺疊的長鏈:每往下一步都更緊密、自由能更低,直到抵達天然狀態。", facts: s => [['progress', `${Math.round(M.foldU(s.c) * 100)}%`]] },
  native: { text: "天然狀態:摺疊完成、能運作的蛋白質。光靠它的序列就決定了它落在哪裡。", facts: () => [] },
};
export const PRACTICE = {};   // the paid questions are in problems/aminoacids.mjs
