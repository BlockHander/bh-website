// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, F = M.FEA, P = M.PRINT, L = M.LASER;
const yes = b => (b ? "滿足它" : "<b>不合格</b>");

export const PAGES = [
  {
    kicker: "第2章", title: "設計流程與原型製作", sub: "從設計任務書到經過測試的模型",
    body: `
      <p class="lede">沒有哪位設計師第一次就能把產品做對。想法被畫出來、做成模型、讓真實的人測試、再修改，一次又一遍，直到行得通。</p>
      <p>本章從頭到尾跟著一件產品走：一個手機桌面支架。它的側面輪廓是一個底座、一條傾斜的支臂與一道小小的擋邊；手機斜靠在支臂上，底部抵著擋邊。</p>
      <p>首先是設計師可以做的幾種<b>原型</b>，從快速的草圖到可工作的模型，再到電腦模擬。然後是把它們組織起來的<b>設計過程</b>：設計任務書、規格說明、構思、開發、測試與評價。最後是<b>建模</b>的技能：正投影圖、等軸測圖與爆炸圖，以及能在幾小時內把 CAD 檔案變成實物的快速原型機（3D 列印機與雷射切割機），可供<b>使用者測試</b>。</p>`,
    cam: { target: [ST.stand, 2.6, 0], az: 30, el: 18, dist: 52 }, lit: 'stand', look: {}, scene: 'stand',
    fig: "一個手機支架",
  },
  {
    kicker: "A2.2 · IB Design Technology", title: "原型製作技術", sub: "從低保真到高保真",
    body: `
      <p class="lede"><b>原型</b>是設計的早期版本，在做出真正的產品之前，用來探索或檢驗一個想法。它的<b>保真度</b>是它與最終產品在外觀、功能或兩者上有多相像。</p>
      ${tbl(['technique', "它是什麼", "適合"], [["<b>草圖</b>", "手繪的 2D 或 3D 圖，常帶注釋；用縮圖探索許多想法", "速度：幾分鐘就有想法，可以與任何人分享"], ["<b>CAD</b>", "電腦上的 2D 圖紙與 3D 實體或曲面模型", "幾何精確，容易修改，有可用於製造的文件"], ["<b>實物模型</b>", "卡紙、泡沫、黏土、木頭或 3D 列印件，常依比例縮小", "手中的形狀、尺寸與手感"], ["<b>實體模型（mock-up）</b>", "一個足尺模型，常常是一個空間或介面的，人們可以走進去或使用它", "與真實使用者一起檢查尺寸、夠得著的範圍與布局"]])}
      <p><b>低保真</b>原型（草圖、卡紙）又快又便宜，所以許多想法都可以試了就丟，而且因為看起來沒做完，使用者會毫無顧忌地批評。<b>高保真</b>原型（做好的列印件、可工作的模型）花的時間與錢更多，但能測試細節：準確的角度、表面處理、鉸鏈的咔嗒聲。保真度通常隨設計的發展而提高。</p>`,
    cam: { target: [ST.fidelity, 2.6, 0], az: 0, el: 16, dist: 80 }, lit: 'fidmark', look: {}, scene: 'fidelity',
    fig: "四個原型，保真度逐步提高",
  },
  {
    kicker: "A2.2 · IB Design Technology", title: "外觀原型與功能原型", sub: "看起來像，用起來也像",
    body: `
      <p class="lede">原型通常一次回答一個問題：<i>它看起來會怎樣?</i>或者<i>它能行嗎?</i></p>
      <p><b>外觀模型</b>（美學模型）看起來像產品，有它的顏色、表面處理、比例與品牌標識，但不能工作。它用來評判造型、收集使用者的反應，以及在投產之前用於行銷與拍照。<b>功能原型</b>（可工作的原型）像產品一樣工作，常常看起來粗糙，用來測試機構、強度、人機工程與裝配。一個只表明想法確實可行的早期功能模型叫<b>概念驗證</b>。</p>
      <p>只有在開發快結束時，兩者才合併為<b>預生產原型</b>，它既像產品又像產品一樣工作，儘可能用真實的工藝製造。</p>
      <p>圖中，一個塗了漆的支架模型放在一個卡紙原型旁邊，卡紙原型的支臂在腳部用銷釘固定。使用者用自己的手機試 50° 到 80° 的角度；多數人偏好約 60° 到 70°，這成為規格說明中的一項要求。</p>`,
    cam: { target: [ST.looks, 2.4, 0], az: 18, el: 16, dist: 62 }, lit: 'hinge', look: {}, scene: 'looks',
    fig: "外觀模型與功能原型",
  },
  {
    kicker: "A2.2 · IB Design Technology", title: "虛擬原型與有限元分析", sub: "測試一個尚不存在的設計",
    body: `
      <p class="lede"><b>虛擬原型</b>是經過模擬測試的 CAD 模型：零件能否裝配、能否在運動中不發生干涉，數字人體模型如何夠到控制裝置，空氣如何流過，以及零件在載荷下如何彎曲與受力。</p>
      <p><b>有限元分析</b>（FEA）把模型分成由小<b>單元</b>組成的網格，對每個單元求解它在設計者設定的載荷與支撐下如何變形。結果是應力與撓度的分布圖，顯示零件最先在哪裡失效，這樣就可以在那裡增加材料，在沒起作用的地方去掉材料。</p>
      <p><b>例子。</b>雷射切割支架的支臂是兩塊 ${F.b / 2} mm 的亞克力板（合計 <i>b</i> = ${F.b} mm，深 <i>h</i> = ${F.h} mm），長 ${r0(F.L)} mm，固定在底座上。一次用力的敲擊在它的頂部施加 ${F.F} N。彎曲應力在根部最大：</p>
      <div class="eq">${tex(String.raw`\sigma = \frac{M y}{I} = \frac{(${F.F})(${f(F.L, 1)})(${F.h / 2})}{${F.b}\times${F.h}^3/12} = ${f(F.sigma, 1)}\ \text{MPa}`)}</div>
      <p>與亞克力約 ${F.uts} MPa 的抗拉強度相比，安全係數是 ${f(F.fos, 1)}。末端的撓度為 <i>FL</i><sup>3</sup>/3<i>EI</i> = ${f(F.defl, 2)} mm（<i>E</i> = ${F.E / 1000} GPa）。圖中的單元依應力著色：根部是紅色，向末端逐漸消失。</p>
      <p>虛擬原型改起來又快又便宜，還能測試那些實際嘗試起來太昂貴或太危險的事。但它們的好壞取決於輸入的材料資料、載荷與支撐，所以結果要用實物測試來確認。</p>`,
    cam: { target: [ST.fea, -0.4, 0], az: 10, el: 14, dist: 40 }, lit: 'mesh', look: {}, scene: 'fea',
    fig: "一根劃分了網格、受載的懸臂樑",
  },
  {
    kicker: "B2.1 · IB Design Technology", title: "設計流程", sub: "雙鑽石模型",
    body: `
      <p class="lede">設計過程有許多種畫法，但大多在<b>發散</b>思維（向許多可能性展開）與<b>收斂</b>思維（收窄到最佳的一個）之間交替。<b>雙鑽石模型</b>（英國設計委員會，2005）把這一點畫了兩次。</p>
      ${tbl(['stage', 'thinking', "發生了什麼"], [["<b>發現</b>", 'divergent', "研究問題與使用者：觀察、訪談、現有產品"], ["<b>定義</b>", 'convergent', "理清所得發現；寫出設計任務書"], ["<b>開發</b>", 'divergent', "產生許多想法；畫草圖、做模型、做原型"], ["<b>交付</b>", 'convergent', "測試、改進並做出選擇；做出最終方案"]])}
      <p>第一個鑽石確保團隊解決的是<i>正確的問題</i>；第二個確保它用<i>正確的方法</i>解決。</p>
      <p>這個過程是<b>迭代</b>的，不是單向的直線：最後階段的測試常常把團隊送回去重新開發，甚至發現問題並不是他們所想的那樣。設計師經歷的步驟（任務書 → 規格說明 → 構思 → 開發 → 測試 → 評價）都包含在其中，接下來的兩頁會逐一講到。</p>`,
    cam: { target: [ST.diamond, 0, 0], az: 0, el: 4, dist: 60 }, lit: 'ideas', look: {}, scene: 'diamond',
    fig: "雙鑽石模型",
  },
  {
    kicker: "B2.1 · IB Design Technology", title: "設計任務書與規格", sub: "設計必須做到什麼？",
    body: `
      <p class="lede"><b>設計任務書</b>是對問題的簡短陳述：使用者是誰、他們需要什麼、使用情境，以及主要的限制。<b>設計規格說明</b>把它變成一份要求清單，每一項都<b>可測量</b>，這樣任何裝計都可以對照它來測試。</p>
      <p><b>任務書。</b>為在家學習的學生設計一個桌面支架，讓手機以舒適的觀看角度支撐著，用於影片通話。</p>
      ${tbl(['requirement', 'specification', "第一版設計", ''], M.SPEC.map(([a, b, c, ok]) => [a, b, c, yes(ok)]))}
      <p>“舒適的角度”無法測試；“與桌面成 60° 到 70°”就可以。好的規格說明涵蓋功能、使用者、人機工程、尺寸、材料、安全、成本、環境與製造。</p>
      <p><b>測試第一版設計。</b>厚度為 <i>t</i> 的手機靠在 θ = ${f(M.ARM.angle, 1)}° 的支臂上，需要底座上有 <i>t</i>/sin θ 的間隙，所以 ${M.GAP} mm 的間隙能放下的手機最厚為</p>
      <div class="eq">${tex(String.raw`t_{\max} = ${M.GAP}\sin ${f(M.ARM.angle, 1)}^\circ = ${f(M.MAXT, 1)}\ \text{mm}`)}</div>
      <p>這不滿足 12 mm 的要求：帶厚殼的手機會爬到擋邊上去。把擋邊向前移 ${M.GAP2 - M.GAP} mm，得到 ${M.GAP2} sin ${f(M.ARM.angle, 1)}° = ${f(M.MAXT2, 1)} mm，設計就改了。</p>`,
    cam: { target: [ST.spec, 2.6, 0], az: 12, el: 12, dist: 50 }, lit: 'testphone', look: {}, scene: 'spec',
    fig: "對照規格進行測試",
  },
  {
    kicker: "B2.1 · IB Design Technology", title: "創意、開發與評價", sub: "在多個概念之間做選擇",
    body: `
      <p class="lede">寫好規格說明後，團隊儘可能多地產生想法，把有希望的想法加以開發，並依據證據而不是個人喜好在它們之間做出選擇。</p>
      <p><b>構思</b>：頭腦風暴、畫縮略草圖、SCAMPER（替代、合併、改造、修改、另作他用、去除、反轉）、為每項功能列出各種選項的形態矩陣，以及研究現有產品。<b>開發</b>用更詳細的圖紙、模型與測試來完善選中的想法，確定材料、尺寸與如何製造。</p>
      <p><b>加權決策矩陣</b>把各個方案對照規格說明來比較。每項標準根據其重要性給一個權重；每個方案依滿分 5 分打分；把加權後的分數相加：</p>
      ${tbl(['concept', ...M.CRIT.map(([c, w]) => `${c} (×${w})`), 'total'], M.CONCEPTS.map(([n, d, sc], j) => [`<b>${n}</b>: ${d}`, ...sc.map(String), `<b>${M.TOTALS[j]}</b>`]))}
      <p>以方案 A 為例：${M.CONCEPTS[0][2].map((s, i) => `${s}×${M.CRIT[i][1]}`).join(' + ')} = ${M.MAXTOTAL} 中的 ${M.TOTALS[0]}。${M.CONCEPTS[M.BEST][0]} 勝出，但優勢很小：改變一個權重就可能改變答案，所以矩陣是支持決策，而不是替人做決定。</p>
      <p><b>評價</b>對照規格說明的每一點來評判最終設計，依據測試與使用者的證據，並指出接下來應該改進什麼。</p>`,
    cam: { target: [ST.matrix - 0.6, 0, 0], az: 0, el: 4, dist: 42 }, lit: 'winner', look: {}, scene: 'matrix',
    fig: "加權決策矩陣",
  },
  {
    kicker: "B2.2 · IB Design Technology", title: "正投影與等軸測圖", sub: "可以據此製作的圖紙",
    body: `
      <p class="lede"><b>正投影</b>圖把物體表示為一組平面檢視，每個檢視都正對著一個面，所以每個尺寸都能以真實長度表示出來。</p>
      <p>想象物體在一個玻璃盒子裡。正對每個面看過去，就把它的輪廓投影到玻璃上：<b>正檢視</b>（前立面）、<b>俯檢視</b>（頂檢視）與<b>側檢視</b>（側立面）。盒子被展開到紙上。在<b>第一角投影</b>（歐洲與世界大部分地區使用）中，物體位於觀察者與各投影面之間，所以俯檢視放在正檢視下方，從左邊看的檢視放在右邊（圖中把每個檢視投影到物體後面的平面上）；在<b>第三角投影</b>（美國）中，投影面在中間，所以俯檢視放在上方。圖紙上的一個符號會說明用的是哪一種。</p>
      <p>慣例：隱藏的邊用虛線，中心線用點畫線，尺寸以毫米為單位，圖紙有帶比例的標題欄。</p>
      <p><b>等軸測</b>圖是單一的立體檢視：垂直的稜保持垂直，另外兩條軸與水平線成 30° 畫出，三個方向上的長度都是真實的。它一眼就能顯示形狀，但會把圓畫成橢圓，而且更難標註尺寸。<b>透視</b>圖看起來更自然，線條相交於滅點，但沒有一個長度是真實的。</p>`,
    cam: { target: [ST.ortho - 1, -0.5, 0], az: 34, el: 24, dist: 58 }, lit: 'views', look: {}, scene: 'ortho',
    fig: "投影到玻璃盒上的檢視",
  },
  {
    kicker: "B2.2 · IB Design Technology", title: "爆炸圖", sub: "零件如何裝配在一起",
    body: `
      <p class="lede"><b>爆炸圖</b>把一個裝配位基畫成各零件沿著它們裝配的方向被拉開，這樣每個零件與它所在的位置一眼就能看到。</p>
      <p>零件沿著直的<b>中心線</b>（細點畫線）移動，中心線顯示回到原位的路徑；每個零件通常用<b>氣球標號</b>編號，與<b>零件清單</b>（物料清單）對應，清單給出名稱、數量與材料。爆炸圖出現在裝配說明書、維修手冊與平板包裝家具上。</p>
      <p>圖中把支架的平板包裝版本炸開：兩塊雷射切割的 ${M.LASER.sheet} mm 亞克力側板、三根壓入側板孔中的鋁橫桿，以及四個橡膠腳。</p>
      ${tbl(['part', 'quantity', 'material'], [["側板", 2, `${M.LASER.sheet} mm 亞克力`], ['crossbar', 3, "鋁管"], ['foot', 4, 'rubber']])}
      <p>CAD 軟體可以直接從裝配模型生成爆炸圖，還能為說明書製作裝配順序的動畫，或檢查每個零件是否真的能到達它的位置。</p>`,
    cam: { target: [ST.explode, 2.4, 0], az: 40, el: 22, dist: 50 }, lit: 'sideL', look: {}, scene: 'explode',
    fig: "一張爆炸圖",
  },
  {
    kicker: "B2.2 · IB Design Technology", title: "3D 列印", sub: "透過新增材料進行快速原型製作",
    body: `
      <p class="lede"><b>快速原型</b>直接由 CAD 檔案做出實物模型，只需幾小時，而不是生產零件的工裝所需的幾週。<b>3D 列印</b>（增材製造）一層一層地把零件堆出來。</p>
      <p>CAD 模型被導出（例如成為 STL 網格），並被<b>切片</b>成薄薄的水平層。最常見的<b>熔融沉積成型</b>（FDM）用噴嘴熔化塑膠絲（PLA、ABS、PETG），畫出每一層的輪廓與填充；然後列印平臺或噴嘴上移一層。<b>立體光固化</b>（SLA）用光固化液態樹脂，細節精細；<b>選擇性雷射燒結</b>（SLS）熔合粉末，不需要支撐。</p>
      <p><b>例子。</b>用 PLA 實心列印支架，側躺放置，使 ${M.WIDTH} mm 的寬度成為列印高度：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{layers} &= \frac{${M.WIDTH}\ \text{mm}}{${P.layer}\ \text{mm}} = ${P.layers}\\ V &= ${M.AREA}\ \text{mm}^2\times${M.WIDTH}\ \text{mm} = ${M.VOLUME}\ \text{mm}^3\\ t &= \frac{${M.VOLUME}}{${P.flow}\ \text{mm}^3/\text{s}} = ${P.time}\ \text{s} \approx ${f(P.time / 3600, 1)}\ \text{h}\end{aligned}`)}</div>
      <p>它的質量是 ${M.VOLUME} mm<sup>3</sup> × ${M.PLA * 1000} g/cm<sup>3</sup> = ${f(M.MASS, 0)} g。改用稀疏填充而不是實心列印，時間與質量都能減少。平放時不需要支撐，但這樣層就橫穿支臂，而那裡層間的結合最弱：列印方向是在時間、支撐、表面與強度之間的權衡。</p>
      <p>優點：形狀複雜、不需要工裝、單件便宜。局限：每個零件很慢、有可見的層紋、比模塑件弱。</p>`,
    cam: { target: [ST.print, 1.6, 0], az: 24, el: 64, dist: 40 }, lit: 'nozzle', look: {}, scene: 'print',
    fig: "逐層列印",
  },
  {
    kicker: "B2.2 · IB Design Technology", title: "雷射切割", sub: "由板材進行快速原型製作",
    body: `
      <p class="lede"><b>雷射切割機</b>依 2D 向量圖（例如 DXF 或 SVG 檔案），用聚焦的光束沿一條窄線熔化、燒蝕或汽化板材：亞克力、膠合板、MDF、卡紙、織物。它是<b>減材</b>的：零件從板上被切下來。</p>
      <p>線條可以被<b>切</b>透、<b>劃</b>痕，或者用較低的功率<b>雕刻</b>。平面零件用卡舌與槽口、指接卡或活動鉸鏈（一種讓板材能彎曲的切口圖案）拼成 3D 形狀。</p>
      <p>光束去掉一條窄帶，即<b>切縫</b>，這裡約 ${L.kerf} mm。對於必須緊密配合的零件，圖中的線條要偏移切縫的一半，即 ${L.kerf / 2} mm，這樣做出的零件才是真實尺寸。</p>
      <p><b>例子。</b>一塊側板的輪廓長 ${f(M.PERIM, 0)} mm。以 ${L.speed} mm/s 的速度切 ${L.sheet} mm 的亞克力：</p>
      <div class="eq">${tex(String.raw`t = \frac{${f(M.PERIM, 1)}\ \text{mm}}{${L.speed}\ \text{mm/s}} = ${f(L.time, 1)}\ \text{s}`)}</div>
      <p>優點：平面零件又快、又精確、又便宜；亞克力的邊緣切出來是拋光的。局限：只能用平板材料，有些材料會產生有毒煙氣（絕不能切 PVC），厚的或反光的金屬需要工業機器。</p>`,
    cam: { target: [ST.laser, 0.8, 0], az: 20, el: 52, dist: 40 }, lit: 'laser', look: {}, scene: 'laser',
    fig: "切割一塊側板",
  },
  {
    kicker: "B2.2 · IB Design Technology", title: "使用者測試與試用", sub: "真實的人，真實的任務",
    body: `
      <p class="lede">原型只有在它所面向的人使用之後才算得到驗證。<b>使用者測試</b>請有代表性的使用者用原型完成設定的任務，設計師在旁觀察與測量。</p>
      <p>典型的度量：每位使用者是否完成任務（<b>成功率</b>）、花了多長時間、犯了多少錯誤，以及使用者有多滿意（事後用評分量表或訪談）。使用者一邊做一邊“出聲思考”，設計師就能聽到原因。<b>使用者試用</b>則更進一步：使用者把產品帶到它真實的使用情境中，用幾天或幾週，並報告它如何融入自己的生活。不帶使用者的<b>效能測試</b>（跌落測試、載荷測試）與<b>專家評估</b>檢查使用者無法檢查的東西。</p>
      <p><b>例子。</b>六位使用者（假想）把帶厚殼的手機放到支架上。用時：${M.TRIAL.map(([n, t]) => `${n} ${t === null ? "放棄" : `${t} s`}`).join(', ')}。成功率 ${M.DONE.length}/${M.TRIAL.length} = ${f(M.SUCCESS, 0)}%；成功者的平均用時 (${M.DONE.map(t => t[1]).join(' + ')})/${M.DONE.length} = ${f(M.MEANT, 1)} s。P6 放棄了，因為厚殼放不過擋邊：這與規格說明測試發現的是同一個缺陷，現在得到了使用者的證實。</p>
      <p>在人身上做測試，只有在知情同意、有權隨時停止、結果匿名、且沒有傷害風險時才合乎倫理。</p>`,
    cam: { target: [ST.testing, 4.6, 0], az: 0, el: 6, dist: 56 }, lit: 'times', look: {}, scene: 'testing',
    fig: "六位使用者測試支架",
  },
];

export const PLATES = {
  stand: { text: "手機支架：一個底座、一條傾斜的支臂與一道擋邊，拉伸出 70 mm 寬。", facts: () => [["支臂角度", `${f(M.ARM.angle, 1)}°`], ['height', `${M.HEIGHT} mm`], ['footprint', `${M.SIDE[1][0]} × ${M.WIDTH} mm`]] },
  phone: { text: "一部手機，斜靠在支臂上，底部抵著擋邊。", facts: () => [['size', `${M.PHONE.len} × ${M.PHONE.wide} × ${M.PHONE.t} mm`]] },
  sketch: { text: "草圖：用鉛筆畫的輪廓。保真度最低，也最快。", facts: () => [['fidelity', 'low']] },
  mockup: { text: "卡紙模型：兩塊卡紙側板與三條卡紙條。可以用真實的手機來判斷尺寸與比例。", facts: () => [['fidelity', 'low']] },
  foam: { text: "泡沫模型：真實的造型，雕刻而成，沒有細節。", facts: () => [['fidelity', 'medium']] },
  printed: { text: "PLA 的 3D 列印件：真實的幾何形狀，材料也接近真實。", facts: () => [['fidelity', 'high']] },
  fidmark: { text: "聚焦的原型，從低保真到高保真。", facts: s => [['now', ['sketch', "紙板樣模", "泡沫模型", "3D 列印件"][M.cycle(s, 'fidelity', 4).k]]] },
  appearance: { text: "外觀模型：像產品一樣塗漆與做表面處理，帶一部假手機。它不能工作。", facts: () => [] },
  functional: { text: "卡紙的功能原型：粗糙，但它的支臂可以動，所以能測試角度。", facts: () => [] },
  hinge: { text: "支臂，在腳部用銷釘固定，使用者可以設定任意角度。", facts: s => [['angle', `${f(M.sweep(M.U(s, 'looks'), 50, 80), 0)}°`]] },
  fixed: { text: "固定支承：支臂的根部，依剛性建模。", facts: () => [] },
  mesh: { text: `支臂被劃分成 ${F.n} 個單元的網格，每個單元依它的彎曲應力著色。撓度放大到真實的 12 倍繪製。`, facts: () => [["最大 σ", `${f(F.sigma, 1)} MPa`], ["安全係數", f(F.fos, 1)], ["末端撓度", `${f(F.defl, 2)} mm`]] },
  load: { text: "載荷：對支臂頂部的一次用力敲擊。", facts: () => [['F', `${F.F} N`], ["根部彎矩", `${r0(F.M)} N mm`]] },
  diamonds: { text: "雙鑽石模型：發現、定義、開發、交付。", facts: () => [] },
  ideas: { text: "團隊的選項：發散時很多，收斂時很少。", facts: s => { const x = M.smooth(0.04, 0.92, M.U(s, 'diamond')); return [['stage', ["發現", "定義", "開發", "交付"][Math.min(3, Math.floor(x * 4))]]]; } },
  specstand: { text: "第一版設計，依規格製作。", facts: () => [['angle', `${f(M.ARM.angle, 1)}°`], ['gap', `${M.GAP} mm`]] },
  testphone: { text: "厚度從 6 mm 到 13 mm 的手機依次試用。超過間隙的極限，手機就爬到擋邊上。", facts: s => { const t = M.phoneT(M.U(s, 'spec')); return [['thickness', `${f(t, 1)} mm`], ['fits', t <= M.MAXT ? 'yes' : 'no']]; } },
  gap: { text: "底座上支臂與擋邊之間的間隙。", facts: () => [['gap', `${M.GAP} mm`], ["最厚的手機", `${f(M.MAXT, 1)} mm`]] },
  ...Object.fromEntries(M.CRIT.map(([c, w], i) => [`crit_${c}`, { text: `${c[0].toUpperCase() + c.slice(1)}，權重 ×${w}：每個方案滿分 5 分的得分乘以權重。`, facts: () => M.CONCEPTS.map(([n, , sc]) => [n, `${sc[i]} × ${w} = ${sc[i] * w}`]) }])),
  winner: { text: "加權總分最高的方案。", facts: () => M.CONCEPTS.map(([n], j) => [n, `${M.TOTALS[j]} / ${M.MAXTOTAL}`]) },
  solid: { text: "支架，在一個想象的玻璃盒子裡。", facts: () => [] },
  planes: { text: "玻璃盒子的三個面：前面、水平面與端面。", facts: () => [] },
  views: { text: "每個檢視是物體沿一個方向被壓平的結果：正檢視、俯檢視與側檢視（第一角）。", facts: () => [] },
  sideL: { text: "一塊側板，由亞克力雷射切割而成。", facts: () => [['material', `${M.LASER.sheet} mm 亞克力`], ['quantity', '2']] },
  sideR: { text: "另一塊側板。", facts: () => [] },
  bars: { text: "三根橫桿，壓入兩塊側板的孔中。", facts: () => [['quantity', '3']] },
  feet: { text: "側板下面的橡膠腳墊。", facts: () => [['quantity', '4']] },
  centre: { text: "中心線：零件回到原位所走的路徑。", facts: () => [] },
  printer: { text: "FDM 列印機：一個列印平臺，與一個帶著列印頭的龍門架。", facts: () => [["層高", `${P.layer} mm`]] },
  part: { text: `側躺著列印的支架：共 ${P.layers} 層，已畫出 ${M.SHOWN} 層。`, facts: s => [['progress', `${r0(100 * M.smooth(0.03, 0.85, M.U(s, 'print')))}%`], ['volume', `${M.VOLUME} mm³`], ["時間，實心", `${f(P.time / 3600, 1)} h`]] },
  nozzle: { text: "噴嘴描出每一層的輪廓，然後填充它。", facts: () => [['flow', `${P.flow} mm³/s`]] },
  sheet: { text: "切割機檯面上的一張亞克力板。", facts: () => [['thickness', `${L.sheet} mm`]] },
  cut: { text: "切割線，以及從板材上切下來的側板。", facts: s => [["已切割的部分", `${r0(M.PERIM * M.smooth(0.04, 0.7, M.U(s, 'laser')))} / ${r0(M.PERIM)} mm`], ['kerf', `${L.kerf} mm`]] },
  laser: { text: "雷射頭與它的光束，聚焦在板材表面。", facts: () => [['speed', `${L.speed} mm/s`], ['time', `${f(L.time, 1)} s`]] },
  users: { text: "六位測試使用者（假設）。", facts: () => [] },
  times: { text: "每位使用者安裝支架的用時。紅色：放棄了。", facts: () => [["成功率", `${f(M.SUCCESS, 0)}%`], ["平均用時", `${f(M.MEANT, 1)} s`]] },
};
