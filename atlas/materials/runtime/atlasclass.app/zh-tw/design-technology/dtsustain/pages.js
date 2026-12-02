// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, O = M.OBS, K = M.KET, C = M.CAN, F = M.FLOW, D = M.DIS, Fz = M.FAST, L = M.LCA, E = M.ECO;
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "第 4 章", title: "可持續設計", sub: "責任、循環經濟與生命週期",
    body: `
      <p class="lede">每件產品都有一生：它的材料被開採或種植出來，它被製造、運輸、使用，最後被丟棄、再利用或回收。每個階段發生的大部分事情，在繪圖板上就已經確定了。</p>
      <p>本章從<b>設計師的責任</b>開始：對使用者、對製造產品的人，以及對地球的責任，包括產品應該用多久、能不能修。然後是<b>可持續設計</b>與<b>循環經濟</b>的策略，它們的目的是讓產品與材料繼續使用，而不是進入垃圾填埋場。</p>
      <p>最後是評判設計的工具：對照標準、結合真實使用者的<b>產品分析</b>，以及（在 HL 中）把產品從搖籃到墳墓的影響累加起來的<b>生命週期評估</b>。一件產品貫穿這幾頁：一隻飲料瓶。</p>`,
    cam: { target: [ST.life, 0.5, 0], az: 0, el: 34, dist: 62 }, lit: 'bottle', look: {}, scene: 'life',
    fig: "一隻瓶子的生命週期",
  },
  {
    kicker: "C1.1 · IB Design Technology", title: "設計師的責任", sub: "倫理與計劃性報廢",
    body: `
      <p class="lede">設計師的決定影響遠遠超出產品本身：涉及使用它的人、製造它的人，以及製造它所用的、最終也要回到的環境。</p>
      <p><b>合乎倫理的設計</b>指的是：產品安全，對自己的功能如實相告；包容不同能力、年齡與文化的人；製造時不剝削工人；並且尊重使用者的隱私與資料。設計師還要選擇是否要去設計：有些任務書應該受到質疑。</p>
      <p><b>計劃性報廢</b>是把產品設計成使用壽命有限，以便更早地被替換。它有幾種形式：</p>
      ${tbl(['kind', "它如何結束產品的壽命"], [["<b>功能性</b>", "過早磨損的零件、無法更換的電池"], ["<b>技術性</b>", "停止的軟體更新、舊產品無法滿足的新標準"], ["<b>感知性</b>（款式）", "時尚與行銷讓一件還能用的產品顯得過時"]])}
      <p>它賣出更多產品，但每件產品都帶著製造它的影響。圖中，在 ${O.years} 年裡，設計壽命為 ${O.short} 年的手機要買 ${O.nShort} 次，設計壽命為 ${O.long} 年的手機要買 ${O.nLong} 次。每部的製造約產生 ${O.co2} kg CO₂e（假想），也就是 ${O.cShort} kg 對 ${O.cLong} kg：同樣的使用，製造手機的排放減半。</p>`,
    cam: { target: [ST.obsolete + 1.8, 1.0, 0], az: 0, el: 6, dist: 48 }, lit: 'short', look: {}, scene: 'obsolete',
    fig: "十年裡的兩部手機",
  },
  {
    kicker: "C1.1 · IB Design Technology", title: "維修權", sub: "設計成可修理的產品",
    body: `
      <p class="lede"><b>維修權</b>的理念是：所有者以及獨立的維修者，應該能夠修理他們購買的產品，並且能獲得零件、工具與資訊。</p>
      <p>歐盟與美國的幾個州現在已有法律，要求一些製造商在若干年內提供備件與維修手冊。法國自 2021 年起要求許多電子產品標明滿分 10 分的<b>可維修性指數</b>，它由下列這類標準構成，每項滿分 10 分：</p>
      ${tbl(['criterion', "手機 A", "手機 B"], M.RCRIT.map((c, i) => [c, M.RSCORE.A[i], M.RSCORE.B[i]]).concat([["<b>指數</b>（平均值）", `<b>${f(M.RIX.A, 1)}</b>`, `<b>${f(M.RIX.B, 1)}</b>`]]))}
      <div class="eq">${tex(String.raw`\text{A: } \frac{${M.RSCORE.A.join('+')}}{${M.RCRIT.length}} = ${f(M.RIX.A, 1)} \qquad \text{B: } \frac{${M.RSCORE.B.join('+')}}{${M.RCRIT.length}} = ${f(M.RIX.B, 1)}`)}</div>
      <p>（手機與分數都是假想的；真正的指數對各項標準與子標準有加權。）圖中，手機 A 用四顆標準螺釘拆開：電池與螢幕幾分鐘就能換。手機 B 的螢幕與電池是用膠黏的；撐開它有弄壞螢幕的風險。為維修而設計，就是用標準緊韌體而不是膠、用模組化的零件、出售備件，以及公布手冊。</p>`,
    cam: { target: [ST.repair, 1.4, 0], az: 0, el: 30, dist: 44 }, lit: 'phoneA', look: {}, scene: 'repair',
    fig: "一部用螺絲固定的手機與一部用膠黏住的手機",
  },
  {
    kicker: "C2.1 · IB Design Technology", title: "可持續性設計", sub: "三大支柱",
    body: `
      <p class="lede"><b>可持續發展</b>是在滿足當代人需要的同時，不損害後代人滿足他們需要的能力。可持續的產品要同時在三個方面做到這一點。</p>
      ${tbl(['pillar', "設計師會問"], [["<b>環境</b>", "它用了多少材料與能量？它排放什麼？最後它會怎樣？"], ["<b>社會</b>", "對製造、使用與處理它的人來說，它是否安全、公平？它是否滿足了他們的需要？"], ["<b>經濟</b>", "它能不能以一個讓企業及其工人維持下去的價格來製造與銷售？"]])}
      <p>只滿足一兩個支柱的產品並不可持續：由被剝削的工人製造的、便宜且可回收的產品，通不過社會這一關；沒人買得起的、合乎倫理且影響很小的產品，通不過經濟這一關。圖中把三者滑到一起；可持續性就在它們重疊的地方。同時報告這三方面的企業，談的是<b>三重底線</b>：人、地球、利潤。</p>
      <p><b>生態設計</b>把環境這根支柱變成在生命週期每個階段實施的策略：選擇影響小的材料、少用材料、讓生產高效、減少包裝和運輸、減少使用中的能耗與耗材、讓產品經久耐用，並規劃它的報廢階段。</p>`,
    cam: { target: [ST.pillars, 2.2, 0], az: 0, el: 0, dist: 46 }, lit: 'core', look: {}, scene: 'pillars',
    fig: "環境、社會、經濟",
  },
  {
    kicker: "C2.1 · IB Design Technology", title: "更少的材料、更長的壽命、更少的能量", sub: "非物質化、耐用性、使用中的能耗",
    body: `
      <p class="lede"><b>非物質化</b>是用更少的材料提供同樣的功能。1970 年代初的鋁製飲料罐重約 ${f(C.m0, 1)} g（約每磅 ${C.then} 個），今天約重 ${f(C.m1, 1)} g（約每磅 ${C.now} 個）：裝同樣的飲料，金屬少了 ${r0(C.cut)}%。再進一步，產品就變成了服務：音樂改為流媒體而不是光子，汽車改為共享而不是擁有。</p>
      <p><b>耐用性</b>把製造一件產品的影響分攤到更多年的使用中。一件產品用的時間長一倍，製造它的影響每年就減半。</p>
      <p>對耗能的產品來說，<b>使用</b>階段往往最重要。一把 ${K.P / 1000} kW 的水壺把水從 ${K.t0} °C 加熱到 ${K.t1} °C:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}Q_\text{full} &= mc\Delta T = ${K.full}\times${K.c}\times${K.dT} = ${r0(K.Qfull / 1000)}\ \text{kJ}\\ Q_\text{mug} &= ${K.cup}\times${K.c}\times${K.dT} = ${r0(K.Qcup / 1000)}\ \text{kJ}\end{aligned}`)}</div>
      <p>只燒需要的量，每次節省 ${f(K.save, 3)} kWh；每天燒 ${K.boils} 次，一把水壺一年就能節省約 ${r0(K.year)} kWh。圖中，一杯水 ${r0(K.tCup)} s 就燒開了，滿壺要 ${r0(K.tFull)} s。設計可以引導習慣：清晰的水位計、一杯水的最低刻度線、只加熱出水量的水壺。</p>`,
    cam: { target: [ST.energy - 1.5, 2.6, 0], az: 0, el: 10, dist: 52 }, lit: 'ebars', look: {}, scene: 'energy',
    fig: "一壺滿水與一杯的量",
  },
  {
    kicker: "C2.2 · IB Design Technology", title: "循環經濟", sub: "線性與循環",
    body: `
      <p class="lede">大多數產品遵迴<b>線性經濟</b>：取材料、做產品、使用、丟棄。每件新產品都需要新材料，舊的變成廢物。</p>
      <p><b>循環經濟</b>則把廢物從設計中去除。依艾倫·麥克阿瑟基金會的詮述，它的三項原則是：消除廢物與污染，使產品與材料以最高價值循環，以及再生自然系統。</p>
      <p>圖中，${F.n} 件產品一件接一件地製造。在直線模式中，每件都取一份新材料，最後進入垃圾填埋場：一共 ${F.n} 份。在循環模式中，每件產品回收 ${r0(F.r * 100)}%，做成下一件：</p>
      <div class="eq">${tex(String.raw`\text{new material} = 1 + (${F.n} - 1)(1 - ${F.r}) = ${f(F.virgin, 2)}\ \text{loads}`)}</div>
      <p>是直線模式數字的三分之一，有 ${f(F.n - F.virgin, 2)} 份材料沒有進入垃圾填埋場。真實的回收從來不是完全的：材料會損失、降級或被污染，所以循環經濟還需要一開始就用得更少、也更耐用的產品。</p>`,
    cam: { target: [ST.flow + 0.5, 1.4, 0], az: 0, el: 6, dist: 54 }, lit: 'circular', look: {}, scene: 'flow',
    fig: "線性與循環",
  },
  {
    kicker: "C2.2 · IB Design Technology", title: "蝴蝶圖", sub: "技術循環與生物循環",
    body: `
      <p class="lede">艾倫·麥克阿瑟基金會的<b>蝴蝶圖</b>描繪了材料在循環經濟中如何流動。中間是價值鏈，從材料到零件、產品、服務與使用者。兩側的循環是它的翅膀。</p>
      <p><b>技術循環</b>針對不會被用盡的材料：金屬、塑膠、電子產品。它的各個循環，由內向外：</p>
      ${tbl(['loop', "發生了什麼"], [["<b>維護、修理</b>", "使用者讓產品保持正常使用"], ["<b>再使用、再分配</b>", "它依原樣轉交給另一位使用者"], ["<b>翻新、再製造</b>", "它被修復，或用舊零件重建到如同新品"], ["<b>回收</b>", "它被分解成原物料"]])}
      <p>最內層的循環保留的價值最多：修理一件產品，保住了它零件中全部的能量與人工，而回收只保住材料，代價是再加工。所以設計師力求選擇最緊的循環。</p>
      <p><b>生物循環</b>針對被消耗的材料，如食物、棉花與木材。它們在價值遞減的用途中<b>逐級利用</b>（木材到中花板再到燃料），提取生物化學品，然後通過堆肥或厭氧消化回到土壤，後者還能產生沼氣。混合了兩者的產品，如棉滌混紡，不屬於任何一個循環。</p>`,
    cam: { target: [ST.butterfly, 1.5, 0], az: 0, el: 4, dist: 52 }, lit: 'inner', look: {}, scene: 'butterfly',
    fig: "技術循環與生物循環",
  },
  {
    kicker: "C2.2 · IB Design Technology", title: "可拆卸設計", sub: "與再製造",
    body: `
      <p class="lede"><b>面向拆卸的設計</b>使產品能很快拆開，這樣它就可以被修理、升級、再製造，或分與成純淨的材料以便回收。</p>
      <ul>
        <li>更少的零件，更少種類的材料；</li>
        <li>用螺釘與卡扣，而不是膠、焊接或鉚釘；用標準的緊韌體頭；</li>
        <li>可拔插的模組：電池用連接器，而不是焊死；</li>
        <li>材料標明其類型（如塑膠上的樹脂程式碼）。</li>
      </ul>
      <p>圖中，設計 A 用 ${D.A.screw} 顆螺釘、${D.A.snap} 個卡扣與一個插接連接器拆開。每個緊韌體的用時分別是 ${Fz.screw} s、${Fz.snap} s 與 ${Fz.plug} s（假想），每個必須加熱並撐開的膠接點用 ${Fz.glue} s:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t_A &= ${D.A.screw}(${Fz.screw}) + ${D.A.snap}(${Fz.snap}) + ${D.A.plug}(${Fz.plug}) = ${D.tA}\ \text{s}\\ t_B &= ${D.B.screw}(${Fz.screw}) + ${D.B.glue}(${Fz.glue}) + ${D.B.plug}(${Fz.plug}) = ${D.tB}\ \text{s}\end{aligned}`)}</div>
      <p><b>再製造</b>使用過的產品恢復到如同新品的狀態，並帶保修：它被拆開、清潔、檢查，磨損的零件被更換，然後重新組裝。汽車發動機與變速箱、列印機墨盒與辦公家具通常都被再製造，用掉的材料與能量只是新品的一小部分。只有產品容易拆開，這才劃算。</p>`,
    cam: { target: [ST.disasm + 1.5, 1.8, 0], az: 16, el: 18, dist: 46 }, lit: 'battery', look: {}, scene: 'disasm',
    fig: "一個與時間賽跑的產品拆解",
  },
  {
    kicker: "C3.1 · IB Design Technology", title: "產品分析與評價", sub: "標準與使用者試用",
    body: `
      <p class="lede"><b>產品分析</b>對照一組標準評判一件現有的產品：從中學習、與對手比較，或是對照規格說明評價一個原型。</p>
      <p>典型的標準有功能、人機工程、美學、耐用性、成本、材料與製造、安全以及可持續性。證據來自幾種方法：<b>使用者試用</b>，即人們在真實環境中使用產品並報告；<b>效能測試</b>（跌落測試、限時任務、測量）；<b>專家評估</b>；以及與競爭產品的<b>對標</b>。</p>
      <p>這裡由五位使用者組成的小組，對兩隻瓶子的六項標準依 1 到 5 打分（假想）。圖中畫出的是平均分：</p>
      ${tbl(['criterion', "瓶子 X", "瓶子 Y"], M.ACRIT.map((c, i) => [c, f(M.MEANS.X[i], 1), f(M.MEANS.Y[i], 1)]).concat([["<b>總體</b>", `<b>${f(M.OVERALL.X, 2)}</b>`, `<b>${f(M.OVERALL.Y, 2)}</b>`]]))}
      <p>X 在功能與外觀上勝出；Y 在人機工程、耐用性與可持續性上，以及總體上勝出。雷達圖一眼就能顯示這種形狀。評價應該說明證據有多可靠：五位使用者是個小樣本，也許缺乏代表性；分數是主觀的；這些標準可能應該有不同的權重。</p>`,
    cam: { target: [ST.analysis, 1.8, 0], az: 0, el: 0, dist: 46 }, lit: 'prodX', look: {}, scene: 'analysis',
    fig: "兩個瓶子在六項標準上的比較",
  },
  {
    kicker: "C3.2 · IB Design Technology HL", title: "生命週期評價", sub: "從搖籃到墳墓",
    body: `
      <p class="lede"><b>生命週期評估</b>（LCA）度量產品整個一生對環境的影響，這樣就可以比較設計，並找出其中最糟的階段。</p>
      <p>它由 ISO 14040 標準化，分四個階段：<b>目標與範圍</b>（比較什麼，以及<b>功能單位</b>，如攜帶一杯飲料）；<b>清單分析</b>（每個階段輸入的每一種材料與能量，以及輸出的每一種排放與廢物）；<b>影響評價</b>（這些流量造成什麼：全球變暖、酸化、資源耗竭）；以及<b>結果解釋</b>。</p>
      <p>各個階段是原物料、製造、分銷、使用與報廢。只做到工廠大門的研究是<b>搖籃到大門</b>；做到處置的是<b>搖籃到墳墓</b>；材料變成新產品的是<b>搖籃到搖籃</b>。</p>
      <p>圖中逐階段建立一隻 ${M.PET.m * 1000} g 一次性 PET 瓶的能量清單（粗略的典型值）：</p>
      ${tbl(['stage', "能量（MJ）"], M.STAGES.map((s, i) => [s, f(L.pet[i], 2)]).concat([["<b>總和</b>", `<b>${f(L.petEach, 2)}</b>`]]))}
      <p>原物料，${M.PET.m * 1000} g，約 ${M.PET.ee} MJ/kg，佔總量的 ${r0(L.pet[0] / L.petEach * 100)}%。所以更輕的瓶子或再生 PET，攻的是最大的那個階段。</p>`,
    cam: { target: [ST.stages, 2.6, 0], az: 0, el: 12, dist: 54 }, lit: 'stagebars', look: {}, scene: 'stages',
    fig: "一隻 PET 瓶逐階段的能量",
  },
  {
    kicker: "C3.2 · IB Design Technology HL", title: "比較兩隻瓶子", sub: "一次 LCA 比較",
    body: `
      <p class="lede">LCA 在比較時最有用。這裡的功能單位是裝滿一次 500 mL 的瓶子，兩個選項是每次用一隻新的一次性 PET 瓶，或者用一隻每次用後清洗的可重複使用不鏽鋼瓶。</p>
      ${tbl(['stage', "PET(MJ)", "鋼（MJ）"], M.STAGES.map((s, i) => [s, f(L.pet[i], 2), i === 3 ? `每次使用 ${f(L.steel[i], 2)}` : f(L.steel[i], 2)]))}
      <p>鋼瓶（${M.STEEL.m * 1000} g，約 ${M.STEEL.ee} MJ/kg）一開始就落後 ${f(L.steelFixed, 1)} MJ，之後每次使用只增加清洗的 ${L.steelUse} MJ;PET 每次使用增加 ${f(L.petEach, 2)} MJ。它們在下列情況下損益平衡：</p>
      <div class="eq">${tex(String.raw`${f(L.steelFixed, 1)} + ${L.steelUse}n = ${f(L.petEach, 2)}n \;\Rightarrow\; n = \frac{${f(L.steelFixed, 1)}}{${f(L.petEach, 2)} - ${L.steelUse}} = ${f(L.even, 1)}`)}</div>
      <p>所以從第 ${Math.ceil(L.even)} 次使用起，鋼瓶用掉的能量就更少。答案取決於假設（這裡是粗略的典型值）：用冷水手洗，它會更早損益平衡；用了十次就丟掉，它就永遠不會。好的 LCA 會說明它的假設，並檢驗結果對假設有多敏感。</p>`,
    cam: { target: [ST.compare + 0.5, 2.0, 0], az: 0, el: 4, dist: 52 }, lit: 'even', look: {}, scene: 'compare',
    fig: "能量與使用次數的關係",
  },
  {
    kicker: "C3.2 · IB Design Technology HL", title: "生態指標", sub: "用一個數字代表多種影響",
    body: `
      <p class="lede">完整的 LCA 會給出許多單獨的影響。<b>生態指標</b>方法把它們加權成一個單一的分數，設計師就能快速比較各個選項。</p>
      <p>例如，<b>生態指標 99</b> 對人類健康、生態系統與資源的損害建模，給這三項加權，並以每千克材料、每千瓦時、每噸公里運輸的<b>毫點</b>（mPt）給出分數。設計師把每個量乘以它的指標再相加。</p>
      <p>用示意性的指標，PET 為 ${M.EI.pet} mPt/kg，不鏽鋼為 ${M.EI.steel} mPt/kg:</p>
      ${tbl(['stage', "PET(mPt)", "鋼（mPt）"], M.STAGES.map((s, i) => [s, f(E.pet[i], 1), i === 3 ? `每次使用 ${f(E.steel[i], 1)}` : f(E.steel[i], 1)]).concat([["<b>製造並交付</b>", `每隻瓶子 <b>${f(E.petEach, 1)}</b>`, `<b>${f(E.steelFixed, 1)}</b>`]]))}
      <div class="eq">${tex(String.raw`n = \frac{${f(E.steelFixed, 1)}}{${f(E.petEach, 1)} - ${E.steelUse}} = ${f(E.even, 1)}\ \text{uses}`)}</div>
      <p>單一分數把損益平衡點放在約 ${r0(E.even)} 次使用，而不是 ${r0(L.even)} 次：單一分數把鋼的材料影響看得比單看能量所顯示的更重。生態指標比較起來又快又容易，但加權是一種價值判斷，而且一個數字掩蓋了是哪些影響在起主導作用；它們更適合早期的設計決策，而不是最終的結論。</p>`,
    cam: { target: [ST.eco + 1, 2.0, 0], az: 0, el: 6, dist: 46 }, lit: 'ecobars', look: {}, scene: 'eco',
    fig: "隨使用次數增加的生態點數",
  },
];

export const PLATES = {
  ring: { text: "生命週期：五個階段，如果瓶子被回收，就回到起點。", facts: () => [] },
  ...Object.fromEntries(M.STAGES.map((s, i) => [`st_${i}`, { text: `${cap(s)}.`, facts: () => [] }])),
  bottle: { text: "一隻 PET 飲料瓶走過它的一生。", facts: s => [['stage', M.STAGES[M.cycle(s, 'life', 5).k]]] },
  short: { text: `設計壽命為 ${O.short} 年的手機。`, facts: () => [["10 年裡的手機", `${O.nShort}`], ["製造它們產生的 CO₂e", `${O.cShort} kg`]] },
  long: { text: `設計壽命為 ${O.long} 年的手機。`, facts: () => [["10 年裡的手機", `${O.nLong}`], ["製造它們產生的 CO₂e", `${O.cLong} kg`]] },
  cursor: { text: "年份流逝。", facts: s => [['year', f(O.years * M.smooth(0.03, 0.85, M.U(s, 'obsolete')), 1)]] },
  phoneA: { text: "手機 A：螢幕、主機板、電池與後蓋都能拆開。", facts: () => [['repairability', `${f(M.RIX.A, 1)}/10`]] },
  phoneB: { text: "手機 B：用膠黏著；螢幕幾乎掀不起來。", facts: () => [['repairability', `${f(M.RIX.B, 1)}/10`]] },
  screws: { text: "四顆標準螺釘把手機 A 固定在一起。", facts: () => [] },
  glue: { text: "手機 B 螢幕周圍的黏合劑。", facts: () => [] },
  pboard: { text: "可持續性的三大支柱。", facts: () => [] },
  env: { text: "環境：資源、能量、排放、廢物。", facts: () => [] },
  soc: { text: "社會：健康、安全、公平的勞動、社區。", facts: () => [] },
  econ: { text: "經濟：成本、利潤、就業。", facts: () => [] },
  core: { text: "三者都重疊的地方：可持續設計。", facts: () => [] },
  kfull: { text: `一把裝到 ${K.full} L 的水壺。`, facts: () => [["燒開所需的能量", `${r0(K.Qfull / 1000)} kJ`], ['time', `${r0(K.tFull)} s`]] },
  kcup: { text: `一把裝 ${K.cup} L 的水壺，一杯水與最低量。`, facts: () => [["燒開所需的能量", `${r0(K.Qcup / 1000)} kJ`], ['time', `${r0(K.tCup)} s`]] },
  ebars: { text: "到目前為止輸入水中的能量，Q = mcΔT。", facts: () => [["每次燒水節省的量", `${f(K.save, 3)} kWh`], ["一年", `${r0(K.year)} kWh`]] },
  linear: { text: "獲取、製造、使用、丟棄。", facts: () => [["新材料", `${F.n} 件產品用 ${F.n} 份材料`]] },
  landfill: { text: "垃圾填埋場，隨每件產品而增長。", facts: () => [] },
  circular: { text: `每件產品回收 ${r0(F.r * 100)}% 的循環。`, facts: () => [["新材料", `${F.n} 件產品用 ${f(F.virgin, 2)} 份材料`]] },
  spine: { text: "價值鏈：材料、零件、產品、服務、使用者。", facts: () => [] },
  inner: { text: "維護與修理：最緊的一個循環。", facts: () => [] },
  tech: { text: "技術循環：再使用、再製造、回收。", facts: () => [] },
  bio: { text: "生物循環：逐級利用、生物化學品、堆肥與沼氣。", facts: () => [] },
  housing: { text: "外殼：一個托盤與一個蓋子。", facts: () => [] },
  fixings: { text: "緊韌體，依順序拆下。", facts: () => [['screws', `${D.A.screw} × ${Fz.screw} s`], ['snap-fits', `${D.A.snap} × ${Fz.snap} s`], ['connector', `${D.A.plug} × ${Fz.plug} s`]] },
  battery: { text: "電池，最常被更換的零件。", facts: () => [["取出於", `${D.tA} s`]] },
  dbars: { text: "取出電池的時間。", facts: () => [['A', `${D.tA} s`], ["B（膠黏）", `${D.tB} s`]] },
  radar: { text: "六項標準，依 1–5 打分；每個分數處有一圈。", facts: () => [] },
  prodX: { text: "瓶子 X：評審組平均得分。", facts: () => M.ACRIT.map((c, i) => [c, f(M.MEANS.X[i], 1)]) },
  prodY: { text: "瓶子 Y：評審組平均得分。", facts: () => M.ACRIT.map((c, i) => [c, f(M.MEANS.Y[i], 1)]) },
  stations: { text: "生命週期的五個階段。", facts: () => [] },
  petbottle: { text: `一隻 ${M.PET.m * 1000} g 的 PET 瓶。`, facts: () => [['material', `${M.PET.ee} MJ/kg`]] },
  stagebars: { text: "每個階段的能量，每隻瓶子的 MJ（粗略的典型值）。", facts: () => M.STAGES.map((s, i) => [s, f(L.pet[i], 2)]) },
  petline: { text: "一次性 PET：每次使用都要一隻新瓶。", facts: () => [["每次使用", `${f(L.petEach, 2)} MJ`]] },
  steelline: { text: "一隻可重複使用的鋼瓶，每次用後清洗。", facts: () => [["製造與運送", `${f(L.steelFixed, 1)} MJ`], ["每次使用", `${L.steelUse} MJ`]] },
  even: { text: "損益平衡的使用次數。", facts: () => [['n', f(L.even, 1)]] },
  ecobars: { text: "隨使用次數增多的生態指標分數（示意值）。", facts: () => [['break-even', `${f(E.even, 1)} uses`]] },
};
