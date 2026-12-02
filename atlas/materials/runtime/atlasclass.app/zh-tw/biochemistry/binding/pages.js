// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const pc = x => `${Math.round(x * 100)}%`;
const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const f2 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(2);
const O = M.O2;
const hbL = M.thHb(O.lungs), hbT = M.thHb(O.tissue), hbE = M.thHb(O.exercise), mbL = M.thMb(O.lungs), mbT = M.thMb(O.tissue);
const p50low = M.p50pH(M.BOHR.pH1), hbTlow = M.thHb(O.tissue, p50low);
const fetT = M.thHb(O.tissue, M.FETAL), fetL = M.thHb(O.lungs, M.FETAL);
const K = M.KD.Kd, L4 = 4 * K;

export const PAGES = [
  {
    kicker: "第2章", title: "蛋白質的功能", sub: "一次結合一個次單元的氧",
    body: `
      <p class="lede">蛋白質所做的大部分事情都從結合開始:一個分子嵌入一個位點,蛋白質便抓住它、搬運它或改變它。氧的運輸最清楚地展現了結合。</p>
      <p>圖中畫出兩種氧結合蛋白在氧壓升高時被填滿的程度。<b>肌紅蛋白</b>(藍色)在肌肉中儲存氧;它是一條鏈,帶一個血基質。<b>血紅蛋白</b>(紅色)在紅血球中攜帶氧;它有 4 條鏈,每條各帶一個血基質,而且各次單元之間會互相溝通。</p>
      <p>這種溝通使血紅蛋白有了 S 形曲線,而 S 形正是它能在肺部抓取氧、在組織中卸下大部分氧的原因。</p>
      <p>本章一步步建立這個概念:一個結合位點與它的解離常數;為什麼只有一個位點的蛋白質無法有效輸送;4 個次單元如何在低親和力與高親和力狀態之間切換;如何測量協同性;以及酸、CO<sub>2</sub>、BPG、一氧化碳與單一胺基酸的改變,如何都透過這個開關發揮作用。</p>`,
    cam: { target: [ST.curves, 0, 0], az: 0, el: 4, dist: 44 }, lit: 'hb', look: {}, scene: 'curves',
    fig: "結合氧的兩種方式",
  },
  {
    kicker: '2.1', title: "一個結合位點", sub: "解離常數與雙曲線",
    body: `
      <p class="lede">蛋白質 P 可逆地結合配體 L:P + L ⇌ PL。平衡時,解離常數 <i>K</i><sub>d</sub> 把這三種濃度連結起來。</p>
      <div class="eq">${tex(String.raw`K_d = \frac{[\mathrm{P}][\mathrm{L}]}{[\mathrm{PL}]}, \qquad \theta = \frac{[\mathrm{PL}]}{[\mathrm{P}]+[\mathrm{PL}]} = \frac{[\mathrm{L}]}{[\mathrm{L}] + K_d}`)}</div>
      <p><i>θ</i>(theta)是已被填滿的結合位點所占的比例。當 [L] = <i>K</i><sub>d</sub> 時,<i>θ</i> = ½:<b><i>K</i><sub>d</sub> 就是填滿一半位點所需的配體濃度</b>。<i>K</i><sub>d</sub> 越小,結合越緊(親和力越高)。</p>
      <p>這條曲線是<b>雙曲線</b>。它起初上升很陡,之後隨著位點用完而趨於平緩:從填滿一半到填滿 90%,需要 9 倍的 <i>K</i><sub>d</sub>,而最後幾個位點要在很高的 [L] 下才會被填滿。</p>
      <p><b>例題。</b>圖中的蛋白質(假設的)<i>K</i><sub>d</sub> = ${K} µM。在 [L] = ${L4} µM 時,<i>θ</i> = ${L4}/(${L4} + ${K}) = ${f2(M.theta(L4, K))}:有 ${pc(M.theta(L4, K))} 的位點被填滿。</p>
      <p>對於 O<sub>2</sub> 這類氣體,濃度以分壓 <i>p</i>O<sub>2</sub> 表示,半飽和壓力稱為 P<sub>50</sub>。</p>`,
    cam: { target: [ST.kd, 0, 0], az: 0, el: 4, dist: 42 }, lit: 'kd', look: {}, scene: 'kd',
    fig: "填滿一個位點",
  },
  {
    kicker: '2.2', title: "儲存氧與攜帶氧", sub: "為什麼雙曲線無法有效輸送",
    body: `
      <p class="lede">載體必須在氧充足的地方結合氧,並在氧稀少的地方釋放它。只有單一位點、呈雙曲線的曲線,只能做到其中一件,無法兩者兼顧。</p>
      <p>在肺部,<i>p</i>O<sub>2</sub> 約為 ${O.lungs} torr(${f1(O.lungs * M.TORR_KPA)} kPa);在靜止的組織,約為 ${O.tissue} torr;在劇烈運動的肌肉中可降到 ${O.exercise}。</p>
      <table class="data">
        <tr><th></th><th>P<sub>50</sub>(torr)</th><th>肺部的 <i>θ</i></th><th>組織的 <i>θ</i></th><th>輸送量</th></tr>
        <tr><td>肌紅蛋白</td><td>${O.mbP50}</td><td>${pc(mbL)}</td><td>${pc(mbT)}</td><td>${pc(mbL - mbT)}</td></tr>
        <tr><td>血紅蛋白</td><td>${O.hbP50}</td><td>${pc(hbL)}</td><td>${pc(hbT)}</td><td>${pc(hbL - hbT)}</td></tr>
      </table>
      <p>肌紅蛋白結合得非常緊,在組織中仍幾乎是滿的,幾乎輸送不出任何氧。這正適合它的工作:在肌肉細胞內保存一份氧的儲備,只在肌肉極度缺氧時才釋放。</p>
      <p>血紅蛋白的曲線是<b>S 形</b>(sigmoid),在組織與肺部之間的範圍內最陡。它離開肺部時有 ${pc(hbL)} 飽和,在靜止組織中釋放出 ${pc(hbL - hbT)} 的氧。在運動中的肌肉裡,壓力為 ${O.exercise} torr,它只有 ${pc(hbE)} 飽和,所以輸送了 ${pc(hbL - hbE)}:曲線的陡峭部分會自動回應需求。</p>`,
    cam: { target: [ST.curves, 0, 0], az: 0, el: 4, dist: 44 }, lit: 'delivered', look: {}, scene: 'curves',
    fig: "肌紅蛋白與血紅蛋白",
  },
  {
    kicker: '2.3', title: "協同性", sub: "4 個次單元,2 種狀態",
    body: `
      <p class="lede">血紅蛋白的 4 個次單元一起在兩種形狀之間切換。一個血基質結合氧後,其他血基質就更容易結合:這是<b>正協同性</b>。</p>
      <p>血紅蛋白是由 2 條 α 鏈(${M.HB.alpha} 個殘基)與 2 條 β 鏈(${M.HB.beta} 個殘基)組成的四聚體,排列成 2 個 αβ 二聚體。每條鏈的摺疊方式都像肌紅蛋白,各帶一個血基質:卟啉環中的一個 Fe<sup>2+</sup> 離子,可結合一個 O<sub>2</sub>。</p>
      <ul>
        <li><b>T 態</b>(緊繃)親和力低。它靠次單元之間的鹽橋穩定,在沒有結合氧時占多數。</li>
        <li><b>R 態</b>(放鬆)親和力高。O<sub>2</sub> 結合時,鐵移入環的平面,並帶著一個組胺酸及其螺旋一起移動。這使 T 態的鹽橋受到拉扯;一個 αβ 二聚體相對於另一個轉動約 15°,整個四聚體轉換為 R 態。</li>
      </ul>
      <p>圖中,第一個 O<sub>2</sub> 要費力才能結合到 T 態分子上;當第二個與第三個結合時,二聚體轉動,其餘已處於 R 態的血基質很快就被填滿。氧離開時,過程則相反。結果是一條曲線:在低 <i>p</i>O<sub>2</sub> 時平坦,中段陡峭,接近飽和時又趨於平坦。</p>
      <p>有 2 種模型描述這個現象:<b>協同</b>(MWC)模型,4 個次單元同時切換;以及<b>序列</b>模型,每個次單元在結合時各自改變,並推動鄰近的次單元。血紅蛋白的行為大致符合協同模型的預測,但並不完全吻合。</p>`,
    cam: { target: [ST.tr, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'dimer1', look: {}, scene: 'tr',
    fig: "氧結合時由 T 態轉為 R 態",
  },
  {
    kicker: '2.4', title: "測量協同性", sub: "希爾方程式",
    body: `
      <p class="lede">希爾方程式只多用一個數,即希爾係數 <i>n</i><sub>H</sub>,就能擬合 S 形的結合曲線,並把它變成一條直線。</p>
      <div class="eq">${tex(String.raw`\theta = \frac{p\mathrm{O_2}^{\,n_H}}{p\mathrm{O_2}^{\,n_H} + \mathrm{P_{50}}^{\,n_H}} \quad\Longrightarrow\quad \log\frac{\theta}{1-\theta} = n_H \log p\mathrm{O_2} - n_H \log \mathrm{P_{50}}`)}</div>
      <p>以這種方式作圖(<b>希爾圖</b>),結合是一條斜率為 <i>n</i><sub>H</sub> 的直線,在 log P<sub>50</sub> 處穿過零點。</p>
      <ul>
        <li><i>n</i><sub>H</sub> = 1:沒有協同性,呈雙曲線。肌紅蛋白即是如此。</li>
        <li><i>n</i><sub>H</sub> &gt; 1:正協同性。血紅蛋白的約為 ${O.n}。</li>
        <li><i>n</i><sub>H</sub> &lt; 1:負協同性,結合一個配體會使下一個更難結合。</li>
      </ul>
      <p><i>n</i><sub>H</sub> 不會大於位點的數目(血紅蛋白為 4),只有 4 個位點同時結合時才會達到。${O.n} 表示協同性強,但並非完全。實測的血紅蛋白希爾圖在最兩端會彎成斜率 1,因為那裡的蛋白質幾乎完全處於 T 態或 R 態;圖中畫的是理想化的希爾直線。</p>
      <p><b>例題。</b>將 <i>p</i>O<sub>2</sub> 提高 10 倍,血紅蛋白的 <i>θ</i>/(1 − <i>θ</i>) 會乘以 10<sup>${O.n}</sup> ≈ ${Math.round(10 ** O.n)},而肌紅蛋白只乘以 10。</p>`,
    cam: { target: [ST.hill, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'hillHb', look: {}, scene: 'hill',
    fig: "希爾圖",
  },
  {
    kicker: '2.5', title: "調整曲線", sub: "H⁺、CO₂ 與 BPG",
    body: `
      <p class="lede">結合在血紅蛋白其他位置(而非血基質)的分子,會使它的曲線移動。它們是<b>別構</b>調節物,而且都偏好 T 態。</p>
      <p><b>波耳效應。</b>運作中的組織會產生 CO<sub>2</sub> 與酸。H<sup>+</sup> 使少數組胺酸質子化,這些組胺酸接著形成 T 態的鹽橋;CO<sub>2</sub> 以胺基甲酸鹽的形式結合在各鏈的胺基端,增加更多鹽橋。兩者都會降低親和力,使曲線恰好在需要氧的地方向右移。在全血中,pH 每下降 1 個單位,log P<sub>50</sub> 約上升 ${-M.BOHR.coef}:</p>
      <div class="eq">${tex(String.raw`\mathrm{P_{50}}(\mathrm{pH}\ ${M.BOHR.pH1}) = ${O.hbP50} \times 10^{${-M.BOHR.coef} \times ${f1(M.BOHR.pH0 - M.BOHR.pH1)}} = ${f1(p50low)}\ \text{torr}`)}</div>
      <p>在 ${O.tissue} torr 時,這會使血紅蛋白的飽和度從 ${pc(hbT)} 降到 ${pc(hbTlow)}:光靠酸就多釋放了 ${pc(hbT - hbTlow)} 的氧。</p>
      <p><b>BPG。</b>2,3-雙磷酸甘油酸結合在 T 態血紅蛋白的中央腔、兩條 β 鏈之間,並把它固定在 T 態。沒有 BPG 時,血紅蛋白的 P<sub>50</sub> 約為 ${M.STRIPPED} torr,結合太緊,什麼也輸送不了。在高海拔,紅血球會製造更多 BPG,使曲線進一步右移。</p>
      <p><b>胎兒血紅蛋白</b>以 γ 鏈取代 β 鏈。它們結合 BPG 的能力較差,所以胎兒血液的 P<sub>50</sub> 約為 ${M.FETAL} torr,而母親的是 ${O.hbP50}:在 ${O.tissue} torr 時,胎兒血紅蛋白會有 ${pc(fetT)} 飽和,而母親的只有 ${pc(hbT)},於是氧得以穿過胎盤,從母親傳到胎兒。</p>`,
    cam: { target: [ST.bohr, 0, 0], az: 0, el: 4, dist: 44 }, lit: 'shifted', look: {}, scene: 'bohr',
    fig: "曲線向右移",
  },
  {
    kicker: '2.6', title: "結合出問題時", sub: "一氧化碳與鐮狀細胞疾病",
    body: `
      <p class="lede">由於血紅蛋白的功能建立在兩種狀態與一個血基質上,任何一處的小改變都可能造成嚴重傷害。</p>
      <p><b>一氧化碳</b>與血基質鐵的結合力約比 O<sub>2</sub> 強 ${M.CO_X} 倍。結合了 CO 的血基質會把四聚體的其餘部分推向 R 態,使剩下的血基質緊抓住氧。攜帶 CO 的血紅蛋白不但攜帶的氧較少,釋放的氧也較少:它的曲線向左移,並失去 S 形。</p>
      <p><b>鐮狀細胞疾病</b>源自 β 鏈的一處改變:第 ${M.HB.sickle} 位殘基由麩胺酸(帶電)變成纈胺酸(非極性)。在去氧血紅蛋白中,纈胺酸形成一塊黏性的疏水區,恰好嵌入鄰近分子上的一個口袋。這些分子連成長纖維,把紅血球扭曲成堅硬的鐮刀形,這些細胞會堵塞細小血管,而且很早就被破壞。</p>
      <p>帶有一個對偶基因拷貝的人(鐮狀細胞特徵)大致健康,並能抵抗嚴重的瘧疾,所以這個對偶基因在瘧疾流行的地區很常見。</p>
      <p>這兩個例子都呈現了本章的一個主題:蛋白質的功能來自它的形狀,以及這個形狀能夠改變的方式。</p>`,
    cam: { target: [ST.tr, 0, 0], az: 20, el: 10, dist: 30 }, lit: 'dimer2', look: {}, scene: 'tr',
    fig: "血紅蛋白的兩個二聚體",
  },
];

export const PLATES = {
  hyper: { text: "配體濃度升高時被填滿位點的比例:一條永遠不會真正達到 1 的雙曲線。", facts: s => { const L = M.kdL(s.c); return [['[L]', `${f1(L)} µM`], ['θ', f2(M.theta(L, K))]]; } },
  kd: { text: "Kd:曲線穿過半滿的位置。Kd 越小,結合越緊。", facts: () => [["Kd(假設值)", `${K} µM`]] },
  proteins: { text: "10 個蛋白質分子。任何時刻都有 θ 的比例,其位點中帶著配體。", facts: s => [['filled', `10 人中有 ${Math.round(M.theta(M.kdL(s.c), K) * 10)} 人`]] },
  ligand: { text: "配體,來來去去。結合是可逆的:同一個分子不會一直結合著。", facts: () => [] },
  mb: { text: "肌紅蛋白:高親和力,雙曲線。在體內任何氧壓下幾乎都是滿的。", facts: () => [['P50', `${O.mbP50} torr`], ["30 torr 時的 θ", pc(mbT)]] },
  hb: { text: "血紅蛋白:親和力較低,S 形。在肺部是滿的,在組織中約半滿。", facts: () => [['P50', `${O.hbP50} torr`], ['nH', `${O.n}`], ["30 torr 時的 θ", pc(hbT)]] },
  sites: { text: "最關鍵的兩個壓力:富氧的肺部與缺氧的組織。", facts: () => [['lungs', `${O.lungs} torr`], ["靜止組織", `${O.tissue} torr`], ["運動中的肌肉", `${O.exercise} torr`]] },
  delivered: { text: "血紅蛋白一趟卸下的氧:它在肺部的 θ 減去在組織的 θ。", facts: () => [['hemoglobin', pc(hbL - hbT)], ['myoglobin', pc(mbL - mbT)]] },
  dimer1: { text: "一個 αβ 二聚體。由 T 態轉為 R 態時,它相對於另一個二聚體轉動約 15°。", facts: s => [["已結合 O₂", `4 個中的 ${M.bound(s.c)} 個`], ['state', M.rState(s.c) > 0.5 ? 'R' : 'T']] },
  dimer2: { text: "另一個 αβ 二聚體。在鐮狀細胞血紅蛋白中,每條 β 鏈在第 6 位上以纈胺酸取代了麩胺酸。", facts: () => [["α 鏈", `${M.HB.alpha} residues`], ["β 鏈", `${M.HB.beta} residues`]] },
  oxygen: { text: "每個 O₂ 結合一個血基質鐵,鐵仍維持 Fe²⁺。每結合一個,下一個就更容易結合。", facts: s => [["現已結合", `${M.bound(s.c)}`]] },
  hillMb: { text: "肌紅蛋白的希爾圖:斜率 1。", facts: () => [['nH', '1']] },
  hillHb: { text: "血紅蛋白的希爾圖:斜率 nH,在 log P50 處穿過零點。", facts: () => [['nH', `${O.n}`], ["log P50", Math.log10(O.hbP50).toFixed(2)]] },
  ph74: { text: "動脈血中的血紅蛋白,pH 7.4。", facts: () => [['P50', `${O.hbP50} torr`]] },
  shifted: { text: "pH 下降時的同一種血紅蛋白。H⁺ 穩定 T 態,所以曲線向右滑動。", facts: s => { const pH = M.pHNow(s.c); return [['pH', f2(pH)], ['P50', `${f1(M.p50pH(pH))} torr`], ["30 torr 時的 θ", pc(M.thHb(O.tissue, M.p50pH(pH)))]]; } },
  fetal: { text: "胎兒血紅蛋白(α₂γ₂):與 BPG 結合較弱,所以比母親的更緊緊抓住氧。", facts: () => [['P50', `約 ${M.FETAL} torr`]] },
  tissueLine: { text: "靜止組織,這個移動在此最重要。", facts: () => [['pO₂', `${O.tissue} torr`]] },
};
