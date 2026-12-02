// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { SC } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const r0 = x => f(x, 0);
const S = M.SCH, G = M.GRIF, K = M.KX, CH = M.CHARPY, FT = M.FAT;
const hp100 = M.hallPetch(M.HP_D[0]), hp10 = M.hallPetch(M.HP_D[1]);
const steelKnee = M.lifeAt(M.SN.steel.limit, 'steel');

export const PAGES = [
  {
    kicker: "第 4 章", title: "強化與失效", sub: "滑移、斷裂、疲勞與潛變",
    body: `
      <p class="lede">一條長一毫米的裂縫,就能讓額定承載能力高出許多倍的板材失效。為什麼?</p>
      <p>力線穿過受力的板材,就像水流過水道。裂縫是力線無法跨越的缺口,所以力線在裂縫兩端擠在一起(紅色),那裡的應力遠高於板材整體承受的應力。圖中的板材被拉伸,板上有一條尖銳的裂縫。</p>
      <p>這一章分成兩半。前半討論金屬如何以滑移產生塑性變形,以及工程師讓滑移更困難的方法:縮小晶粒、合金化、冷加工,還有熱如何消除冷加工的效果。後半討論材料如何破壞:斷裂與裂縫處的應力、斷裂韌性、衝擊試驗與延性–脆性轉變、反覆負載下的疲勞,以及高溫下的潛變。</p>
`,
    cam: { target: [SC.crack, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'flow', look: {}, scene: 'crack',
    fig: "裂縫周圍的力線",
  },
  {
    kicker: '4.1', title: "滑移系統", sub: "差排移動所在的平面與方向",
    body: `
      <p class="lede">金屬以<b>滑移</b>產生塑性變形:整個原子面彼此滑過,一次由一條差排帶動(第 2 章)。圖中拉伸一個單晶,它的薄層沿著一個傾斜的平面滑動。</p>
      <p>滑移並不會發生在任意的平面上。它偏好原子排列最緊密的平面,而且在這些平面內沿著最緊密的方向,因為原子只需移動最短的一步。一個平面加上其中的一個方向,就是一個<b>滑移系統</b>。</p>
      <table class="data"><tr><th>結構</th><th>例子</th><th>平面</th><th>方向</th><th>系統數</th></tr>
        ${M.SLIP.map(([s, ex, p, d, n]) => `<tr><td>${s}</td><td>${ex}</td><td>${p}</td><td>${d}</td><td>${n}</td></tr>`).join('')}</table>
      <p>FCC 與 BCC 金屬有 12 個或更多的滑移系統(BCC 也會在其他平面上滑移),所以幾乎任何方位的晶粒都有一個隨時可滑移的系統:它們通常有延性。HCP 金屬只容易在底面上滑移,只有 3 個系統,往往比較脆。</p>
`,
    cam: { target: [SC.slip, 0, 0], az: 18, el: 10, dist: 30 }, lit: 'slipband', look: {}, scene: 'slip',
    fig: "正在滑移的單晶",
  },
  {
    kicker: '4.2', title: "分解剪應力", sub: "只有沿著滑移系統的那部分負載會推動滑移",
    body: `
      <p class="lede">差排在剪力下移動,但拉伸試驗是沿著棒材的軸向直拉。這個拉力中作用在滑移系統上的剪力部分,就是<b>分解剪應力</b>:</p>
      <div class="eq">${tex(String.raw`\tau_R = \sigma\cos\varphi\cos\lambda`)}</div>
      <p>φ 是負載與滑移面法線(紅色)之間的夾角,λ 是負載與滑移方向(藍色)之間的夾角。乘積 cos φ cos λ 是<b>施密德因子</b>;它的最大可能值是 ${f(M.SCHMID_MAX, 1)},出現在 φ = λ = 45° 時。當某個系統上的 τ<sub><i>R</i></sub> 達到<b>臨界分解剪應力</b> τ<sub>crss</sub>(這是金屬的一項性質)時,滑移就開始了。</p>
      <p><b>範例。</b>一個 BCC 鐵單晶沿著 [010] 方向被拉伸,σ = ${S.sigma} MPa。滑移發生在 (110) 平面上、[1̄11] 方向,τ<sub>crss</sub> = ${S.crss} MPa。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\cos\varphi &= \frac{(0,1,0)\cdot(1,1,0)}{1\cdot\sqrt2} = ${f(M.COS_PHI, 3)}\quad(\varphi = ${r0(M.PHI)}^\circ)\\ \cos\lambda &= \frac{(0,1,0)\cdot(-1,1,1)}{1\cdot\sqrt3} = ${f(M.COS_LAM, 3)}\quad(\lambda = ${f(M.LAM, 1)}^\circ)\\ \tau_R &= (${S.sigma})(${f(M.COS_PHI, 3)})(${f(M.COS_LAM, 3)}) = ${f(M.TAU_R, 1)}\ \text{MPa}\end{aligned}`)}</div>
      <p>這低於 τ<sub>crss</sub>,所以這個負載不會使晶體滑移。當 σ 達到 τ<sub>crss</sub>/(cos φ cos λ) = ${f(M.SIGMA_Y, 1)} MPa 時滑移才開始,這就是這個晶體的降伏強度。</p>
`,
    cam: { target: [SC.slip + 0.6, 0.4, 0], az: 0, el: 6, dist: 27 }, lit: 'angles', look: { angles: 1 }, scene: 'slip',
    fig: "施密德角 φ 與 λ",
  },
  {
    kicker: '4.3', title: "晶粒尺寸強化", sub: "晶界會擋住差排",
    body: `
      <p class="lede">工程師讓金屬變強的準則:讓差排更難移動。第一種方法是使晶粒變小。</p>
      <p>差排抵達晶界時,會遇到一個轉了另一個方向的晶體:它的滑移面無法延伸穿過晶界。差排在晶界處堆積起來,單位體積內的晶界越多,維持塑性流動所需的應力就越高。許多金屬遵循<b>霍爾–佩奇方程</b>:</p>
      <div class="eq">${tex(String.raw`\sigma_y = \sigma_0 + k_y\,d^{-1/2}`)}</div>
      <p><i>d</i> 是平均晶粒直徑,σ<sub>0</sub> 與 <i>k<sub>y</sub></i> 是該金屬的常數。以一種假想的黃銅為例,σ<sub>0</sub> = ${M.HP.s0} MPa,<i>k<sub>y</sub></i> = ${M.HP.ky} MPa·m<sup>½</sup>,把晶粒從 ${M.HP_D[0] * 1e6} µm 細化到 ${M.HP_D[1] * 1e6} µm,降伏強度就從 ${r0(hp100)} 升到 ${r0(hp10)} MPa(藍色點)。</p>
      <p>和大多數其他強化方法不同,晶粒細化往往也能提高韌性。做法是控制凝固的速度,或先塑性變形再熱處理(4.5)。</p>
`,
    cam: { target: [SC.hp, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'hpline', look: {}, scene: 'hp',
    fig: "降伏強度與晶粒尺寸的關係",
  },
  {
    kicker: '4.4', title: "固溶強化與應變硬化", sub: "合金化與冷加工",
    body: `
      <p class="lede">還有兩種阻擋差排的方法:在差排的路徑上放入外來原子,或在金屬中塞滿大量差排,讓它們彼此阻擋。</p>
      <p><b>固溶強化。</b>大小不同的溶質原子會使周圍的晶格產生應變(第 2 章)。差排本身的應變場與溶質的應變場配對時會降低能量,所以溶質會聚集在差排處,把它們釘住。純金屬幾乎總是比它的合金軟:在銅中加入鎳,會同時提高它的降伏強度與抗拉強度。</p>
      <p><b>應變硬化</b>(冷加工)就是拉伸試驗中所見的強化:在遠低於熔點的溫度下進行塑性變形。變形使差排增多,從退火金屬中每 mm<sup>3</sup> 約 10<sup>${Math.log10(M.RHO.annealed)}</sup> mm 的差排線,增加到重度加工後的約 10<sup>${Math.log10(M.RHO.worked)}</sup>,而且它們會互相纏結(紅色,在滾輪之後)。冷加工的量以截面積的變化來衡量:</p>
      <div class="eq">${tex(String.raw`\%\text{CW} = \frac{A_0 - A_d}{A_0}\times100`)}</div>
      <p><b>範例。</b>一根直徑 ${M.CW.d0} mm 的銅棒被拉製成 ${M.CW.dd} mm。對圓形截面,面積與直徑的平方成正比:</p>
      <div class="eq">${tex(String.raw`\%\text{CW} = \frac{${M.CW.d0}^2 - ${M.CW.dd}^2}{${M.CW.d0}^2}\times100 = ${f(M.CW_PCT, 1)}\%`)}</div>
      <p>冷加工換來強度與硬度,代價是延性。</p>
`,
    cam: { target: [SC.cold, 0, 0], az: 18, el: 16, dist: 34 }, lit: 'disloc', look: {}, scene: 'cold',
    fig: "冷軋使差排增多",
  },
  {
    kicker: '4.5', title: "回復、再結晶與晶粒成長", sub: "熱會消除冷加工的效果",
    body: `
      <p class="lede">加熱經冷加工的金屬,儲存的應變能會分三個階段釋放。</p>
      <p><b>回復。</b>原子更容易擴散,差排重新排列成能量較低的組態,一些內應力得到鬆弛。晶粒看起來沒有變;導電性與導熱性則恢復了。</p>
      <p><b>再結晶。</b>新的、無應變的晶粒在變形的晶粒中成核(圖中紅色),並長大直到取代它們。強度與硬度退回接近退火後的數值,延性也回來了。<b>再結晶溫度</b>是約一小時內完成這個過程的溫度,通常是以克耳文表示的熔點的三分之一到二分之一(純金屬約為 0.3,某些合金可到 0.7):</p>
      <table class="data"><tr><th>金屬</th><th><i>T<sub>R</sub></i> (°C)</th><th><i>T<sub>m</sub></i> (°C)</th></tr>
        ${M.TRX.map(([n, tr, tm]) => `<tr><td>${n}</td><td>${tr < 0 ? '−' + -tr : tr}</td><td>${tm}</td></tr>`).join('')}</table>
      <p>鉛在低於室溫時就會再結晶,所以它根本無法在室溫下冷加工。在 <i>T<sub>R</sub></i> 以上變形稱為<b>熱加工</b>:金屬始終保持柔軟而有延性。</p>
      <p><b>晶粒成長。</b>在高溫下維持更久,大晶粒會以小晶粒為代價長大,以減少晶界的總面積。晶粒越大,金屬越弱(4.3),所以退火時間要加以控制。</p>
`,
    cam: { target: [SC.anneal, 0, 0], az: 0, el: 6, dist: 28 }, lit: 'newgrains', look: {}, scene: 'anneal',
    fig: "新晶粒取代加工後的晶粒",
  },
  {
    kicker: '4.6', title: "裂縫", sub: "延性與脆性,以及裂縫處的應力",
    body: `
      <p class="lede"><b>斷裂</b>是在應力下分離成幾塊。它有兩種:<b>延性</b>斷裂,伴隨大量塑性變形與緩慢的裂縫擴展;<b>脆性</b>斷裂,變形很小,裂縫迅速竄行。</p>
      <p>延性斷裂會事先給出警訊,而且吸收的能量多得多。延性金屬會頸縮,頸部內部出現小空洞,並連成一條裂縫,最後一圈金屬在約 45° 處被剪斷:這就是<b>杯錐狀</b>斷口。脆性斷裂會穿過晶粒(穿晶,沿著解理面)或沿著晶界(沿晶),斷面平整。</p>
      <p>脆性材料實際測得的斷裂強度遠低於原子鍵所應允許的,因為每種真實材料都有微小的缺陷。在長度為 <i>a</i>(表面裂縫,或內部裂縫的一半)、尖端曲率半徑為 ρ<sub><i>t</i></sub> 的橢圓形裂縫尖端,應力會升高到</p>
      <div class="eq">${tex(String.raw`\sigma_m = 2\sigma_0\left(\frac{a}{\rho_t}\right)^{1/2}`)}</div>
      <p>其中 σ<sub>0</sub> 是施加的應力。對一條假想的表面裂縫,深 ${G.a} mm、尖端半徑 ${G.rho * 1000} µm、承受 ${G.s0} MPa,<b>應力集中因子</b>是 <i>K<sub>t</sub></i> = σ<sub><i>m</i></sub>/σ<sub>0</sub> = ${r0(M.KT)}:尖端感受到的應力為 ${r0(M.SIGMA_TIP)} MPa。在延性金屬中,尖端會降伏並變鈍,使應力集中降低;在脆性材料中則不會。</p>
`,
    cam: { target: [SC.crack, 0, 0], az: 0, el: 6, dist: 28 }, lit: 'tips', look: {}, scene: 'crack',
    fig: "集中在裂縫尖端的應力",
  },
  {
    kicker: '4.7', title: "斷裂韌性", sub: "材料能容忍多大的裂縫",
    body: `
      <p class="lede">每個結構都有裂縫。問題在於它現有的那條裂縫會不會擴展。<b>斷裂韌性</b>回答了這個問題。</p>
      <p>當裂縫尖端附近的應力超過一個臨界值時,裂縫就會擴展,這給出應力與裂縫長度的一個臨界組合:</p>
      <div class="eq">${tex(String.raw`K_c = Y\sigma_c\sqrt{\pi a}`)}</div>
      <p><i>Y</i> 是接近 1 的數,取決於裂縫與零件的幾何形狀。對於厚到使尖端的材料無法向側邊收縮的板材(<b>平面應變</b>),<i>K<sub>c</sub></i> 會達到最低值,即<b>平面應變斷裂韌性</b> <i>K</i><sub>Ic</sub>,這是材料的性質:</p>
      <table class="data"><tr><th>材料</th><th><i>K</i><sub>Ic</sub> (MPa√m)</th></tr>
        ${M.KIC.map(([n, k]) => `<tr><td>${n}</td><td>${k}</td></tr>`).join('')}</table>
      <p><b>範例。</b>一塊寬的假想鋁合金板,<i>K</i><sub>Ic</sub> = ${K.Kic} MPa√m,σ<sub><i>y</i></sub> = ${K.sy} MPa,設計成承受其降伏強度的 ${r0(K.frac * 100)}%,即 ${f(K.s, 1)} MPa,<i>Y</i> = ${K.Y}。它能容忍的最長表面裂縫:</p>
      <div class="eq">${tex(String.raw`a_c = \frac{1}{\pi}\left(\frac{K_{Ic}}{Y\sigma}\right)^2 = \frac{1}{\pi}\left(\frac{${K.Kic}}{${f(K.s, 1)}}\right)^2 = ${f(M.KX_A * 1000, 1)}\ \text{mm}`)}</div>
      <p>在圖上,<i>a<sub>c</sub></i> 左邊的裂縫在設計應力下是安全的(藍色);更長的裂縫就會擴展。檢查時必須找出比這更短的所有裂縫。</p>
`,
    cam: { target: [SC.kic, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'critical', look: {}, scene: 'kic',
    fig: "臨界裂縫長度",
  },
  {
    kicker: '4.8', title: "衝擊試驗", sub: "夏比試驗與延性–脆性轉變",
    body: `
      <p class="lede">有些在拉伸試驗中會彎曲的鋼,在寒冷的日子被敲擊時卻會碎裂。衝擊試驗能發現這一點。</p>
      <p>在<b>夏比試驗</b>中,一個沉重的擺錘從高度 <i>h</i><sub>0</sub> 釋放,向下擺動,在弧線底部撞斷一根有缺口的試棒。試棒吸收的能量就是擺錘損失的能量:擺錘只升到 <i>h<sub>f</sub></i>。</p>
      <div class="eq">${tex(String.raw`E = mg(h_0 - h_f)`)}</div>
      <p>對一個假想的 ${CH.m} kg 擺錘,從 ${CH.h0} m 處落下,撞斷後升到 ${M.CH_HF} m,<i>E</i> = (${CH.m})(${CH.g})(${f(CH.h0 - M.CH_HF, 1)}) = ${r0(M.CH_E)} J。</p>
      <p>在許多溫度下重複這個試驗,就得到右邊的曲線。BCC 金屬(包括低強度鋼)呈現<b>延性–脆性轉變</b>:高於某個溫度範圍時很韌,低於它時則很脆。鋁與銅合金等 FCC 金屬始終保持延性,沒有這種轉變。第二次世界大戰期間,焊接的鋼製船隻在冷水中斷成兩截,因為它們的鋼處於轉變溫度以下。結構必須在轉變溫度以上使用。</p>
`,
    cam: { target: [SC.charpy + 1.2, 0, 0], az: 0, el: 4, dist: 44 }, lit: 'dbtt', look: {}, scene: 'charpy',
    fig: "夏比擺錘與轉變曲線",
  },
  {
    kicker: '4.9', title: "疲勞", sub: "反覆負載下的失效",
    body: `
      <p class="lede">把迴紋針來回彎折,它會在一個本來能輕易承受一次的負載下折斷。這就是<b>疲勞</b>,約 90% 的金屬失效都由它造成,而且往往毫無警告。</p>
      <p>波動的應力以它的最大值與最小值來描述,由此得出<b>平均應力</b>、<b>應力範圍</b>、<b>應力振幅</b>與<b>應力比</b>:</p>
      <div class="eq">${tex(String.raw`\sigma_m = \frac{\sigma_{max} + \sigma_{min}}{2},\quad \sigma_r = \sigma_{max} - \sigma_{min},\quad \sigma_a = \frac{\sigma_r}{2},\quad R = \frac{\sigma_{min}}{\sigma_{max}}`)}</div>
      <p>對圖中的假想循環,σ<sub><i>max</i></sub> = ${FT.smax} MPa,σ<sub><i>min</i></sub> = ${FT.smin < 0 ? '−' + -FT.smin : FT.smin} MPa:σ<sub><i>m</i></sub> = ${FT.sm} MPa,σ<sub><i>r</i></sub> = ${FT.sr} MPa,σ<sub><i>a</i></sub> = ${FT.sa} MPa,<i>R</i> = ${f(FT.R, 1)}。</p>
      <p>在許多振幅下試驗,得到 <b>S–N 曲線</b>:應力振幅對失效循環數,以對數尺度表示。鋼與鈦在<b>疲勞限</b>處趨於水平(這裡是 ${M.SN.steel.limit} MPa,在約 ${f(steelKnee / 1e6, 1)} 百萬次循環時達到):低於它就永遠不會因疲勞而失效。鋁與銅合金沒有疲勞限,所以以固定壽命下的<b>疲勞強度</b>來表示,這裡是 10<sup>8</sup> 次循環時的 ${r0(M.AL_S)} MPa。(兩條曲線都是假想的。)</p>
      <p>疲勞裂縫從表面缺陷或應力集中處開始,每個循環擴展一點,留下海灘紋與疲勞條紋,然後剩餘的截面迅速斷裂。光滑的表面、圓角,以及表面壓應力(珠擊處理)都能延長疲勞壽命。</p>
`,
    cam: { target: [SC.fatigue - 1.2, 0, 0], az: 0, el: 4, dist: 42 }, lit: 'snsteel', look: {}, scene: 'fatigue',
    fig: "一個應力循環與兩條 S–N 曲線",
  },
  {
    kicker: '4.10', title: "潛變", sub: "高溫下在穩定負載中緩慢伸長",
    body: `
      <p class="lede">渦輪葉片、蒸汽管與鍋爐零件在高溫下承受穩定的負載,並緩慢伸長。這種隨時間變化的變形就是<b>潛變</b>。對金屬而言,在以克耳文表示的熔點約 0.4 倍以上時就要留意。</p>
      <p>讓一根高溫的棒材承受固定負載,畫出應變對時間的圖:這就是<b>潛變曲線</b>。在瞬間的彈性伸長之後,接著是三個階段:</p>
      <p><b>初期</b>潛變:速率下降,因為應變硬化勝過回復。<b>第二期</b>(穩態)潛變:硬化與回復達成平衡,速率保持不變;這是最長的階段,它的斜率,即<b>穩態潛變速率</b>,是長壽命零件的主要設計數值。<b>第三期</b>潛變:隨著空洞出現、晶界分離或棒材頸縮,速率攀升,最後以<b>破斷</b>告終。</p>
      <p>圖中這種假想合金的穩態速率是每小時 ${f(M.CREEP.rate * 1e4, 1)} × 10<sup>−4</sup>,約在 ${r0(M.CREEP_TF)} 小時後破斷。提高應力或溫度,會提高穩態速率並縮短破斷壽命。耐潛變合金會用高熔點、固溶體、細小的析出物,以及大晶粒或單晶(晶界較少,可供滑動)。</p>
`,
    cam: { target: [SC.creep - 0.3, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'creepcurve', look: {}, scene: 'creep',
    fig: "潛變試驗與它的曲線",
  },
];

export const PLATES = {
  plate: { text: "一塊從兩端被拉的板。離裂縫遠處,應力就是負載除以面積。", facts: () => [["外加應力", 'σ₀']] },
  crackline: { text: "一條垂直於負載的尖銳內部裂縫,長 2a。應力就聚集在它的兩端。", facts: () => [['length', '2a'], ["尖端半徑", 'ρ_t']] },
  flow: { text: "原本會穿過裂縫的力線必須繞過它,在裂縫尖端擠在一起。", facts: () => [["K_t (4.6)", r0(M.KT)]] },
  far: { text: "遠離裂縫的力線,間距均勻:那裡的應力就是外加應力。", facts: () => [['stress', 'σ₀']] },
  load: { text: "作用在板上的拉伸負載。", facts: s => [['now', `${f(0.5 + 0.5 * M.sweep(M.U(s, 'crack'), 0, 1), 2)} × 全負載`]] },
  tips: { text: "裂縫尖端,應力最高的地方。對 4.6 的裂縫,它是外加應力的 2(a/ρ_t)^½ 倍。", facts: () => [['a', `${G.a} mm`], ['ρ_t', `${G.rho * 1000} µm`], ["σ₀ 時的 σ_m = " + G.s0 + ' MPa', `${r0(M.SIGMA_TIP)} MPa`]] },
  crystal: { text: "一個沿軸向被拉的單晶。它靠薄層在同一組滑移面上彼此滑動而變形。", facts: s => [['slip', `全負載的 ${f(M.slipAt(M.U(s, 'slip')), 2)}`]] },
  slipband: { text: "滑移方向:每個薄層沿著它的滑移面,朝密堆積方向移動。", facts: () => [['FCC', '{111}⟨110⟩'], ['BCC', '{110}⟨111⟩'], ['HCP', '{0001}⟨112̄0⟩']] },
  tension: { text: "沿著晶體軸向的拉伸負載。", facts: () => [["σ (4.2)", `${S.sigma} MPa`]] },
  angles: { text: "負載軸(黑色)、與它夾角為 φ 的滑移面法線(紅色),以及與它夾角為 λ 的滑移方向(藍色)。", facts: () => [['φ', `${r0(M.PHI)}°`], ['λ', `${f(M.LAM, 1)}°`], ["施密德因子", f(M.SCHMID, 3)], ['τ_R', `${f(M.TAU_R, 1)} MPa`]] },
  hpline: { text: "一種假想黃銅的霍爾–佩奇直線:降伏強度隨晶粒尺寸的平方根倒數上升。", facts: s => { const x = M.hpDinv(M.U(s, 'hp')); return [['σ₀', `${M.HP.s0} MPa`], ['k_y', `${M.HP.ky} MPa·m^½`], ["目前的 d", `${r0(1e6 / x ** 2)} µm`], ["目前的 σ_y", `${r0(M.HP.s0 + M.HP.ky * x)} MPa`]]; } },
  hpmark: { text: "同一種黃銅的兩種晶粒尺寸。", facts: () => [["100 µm", `${r0(hp100)} MPa`], ["10 µm", `${r0(hp10)} MPa`]] },
  rolls: { text: "兩個滾輪在室溫下把板坯壓薄:冷軋。", facts: () => [] },
  slab: { text: "板坯,在滾輪前後。它的體積不變,所以變薄時就會變長。", facts: () => [["棒材範例的 %CW", `${f(M.CW_PCT, 1)}%`]] },
  disloc: { text: "差排:退火金屬中很少,軋製後很多。它們互相妨礙,所以加工後的金屬更難進一步變形。", facts: () => [['annealed', "~10⁵ mm/mm³"], ["重度加工", "~10¹⁰ mm/mm³"]] },
  worked: { text: "冷加工的晶粒,被軋製壓扁,並充滿差排。", facts: () => [] },
  newgrains: { text: "新的、無應變的晶粒在加工後的金屬中成核並長大,直到取代它。維持更久,它們會變粗。", facts: s => { const a = M.annealAt(M.U(s, 'anneal')); return [['stage', a.grow > 0.05 ? "晶粒成長" : a.recrys > 0.98 ? 'recrystallized' : a.recrys > 0.02 ? 'recrystallizing' : 'cold-worked']]; } },
  kcurve: { text: "在 4.7 的假想板中,各種長度的裂縫開始擴展時的應力。", facts: s => { const a = M.kicA(M.U(s, 'kic')); return [['K_Ic', `${K.Kic} MPa√m`], ["目前的 a", `${f(a * 1000, 1)} mm`], ["目前的 σ_c", `${r0(M.sigmaC(K.Kic, K.Y, a))} MPa`]]; } },
  design: { text: "設計應力,是降伏強度的一部分。", facts: () => [['σ_y', `${K.sy} MPa`], ['σ', `${f(K.s, 1)} MPa`]] },
  critical: { text: "臨界裂縫長度:在設計應力下,這麼長的裂縫就會擴展。", facts: () => [['a_c', `${f(M.KX_A * 1000, 1)} mm`]] },
  pendulum: { text: "擺錘:從 h₀ 釋放,撞斷試片,擺升到 h_f。它損失的能量用在撞斷試片上。", facts: () => [['m', `${CH.m} kg`], ['h₀', `${CH.h0} m`], ['h_f', `${M.CH_HF} m`], ['E', `${r0(M.CH_E)} J`]] },
  specimen: { text: "一根有 V 形缺口的方棒,放在兩個支撐上,在缺口的對面被敲擊。", facts: () => [] },
  dbtt: { text: "一種假想 BCC 鋼的衝擊能量與溫度的關係:溫暖時高而有延性,寒冷時低而脆。", facts: s => { const tc = M.sweep(M.U(s, 'charpy'), -90, 90); return [["目前的 T", `${r0(tc)} °C`], ['energy', `${r0(M.dbtt(tc))} J`]]; } },
  fcc: { text: "一種假想的 FCC 鋁合金:在每個溫度下都吸收中等的能量,沒有轉變。", facts: () => [] },
  snsteel: { text: "一種假想鋼的應力振幅與失效循環數的關係。低於疲勞限時,它永遠不會因疲勞而失效。", facts: () => [["疲勞限", `${M.SN.steel.limit} MPa`], ["達到限值的距離", `${f(steelKnee / 1e6, 1)} × 10⁶ 次循環`]] },
  snal: { text: "一種假想的鋁合金:它的曲線持續下降,所以在任何應力振幅下最終都會失效。", facts: () => [["10⁸ 次循環時", `${r0(M.AL_S)} MPa`]] },
  cycle: { text: "三個循環的應力,在拉伸最大值與壓縮最小值之間。", facts: () => [['σ_m', `${FT.sm} MPa`], ['σ_a', `${FT.sa} MPa`], ['R', f(FT.R, 1)]] },
  creepbar: { text: "一根在高溫下吊著重物的棒材。在固定負載下它不斷伸長。", facts: s => [['strain', f(M.creepE(M.creepT(M.U(s, 'creep'))), 3)]] },
  creepcurve: { text: "一種假想合金的應變與時間的關係:快速的初期階段、長而筆直的第二期階段、第三期階段,然後破斷。", facts: s => { const t = M.creepT(M.U(s, 'creep')); return [['t', `${r0(t)} h`], ['ε', f(M.creepE(t), 3)], ['rupture', `${r0(M.CREEP_TF)} h`]]; } },
  rate: { text: "穩態潛變速率,即第二期階段的斜率。", facts: () => [['ε̇_s', `每小時 ${f(M.CREEP.rate * 1e4, 1)} × 10⁻⁴`]] },
};
