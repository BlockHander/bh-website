// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number and control value comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const E = M.EX;
const CAM = x => ({ target: [x + 0.2, 1.6, 0], az: 0, el: 4, dist: 74 });
const big = n => n.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "第 5 章", title: "單週期處理器", sub: "資料路徑及其控制",
    body: `
      <p class="lede">第 2 章和第 3 章給了我們零件:加法器、ALU、多工器、暫存器、記憶體。第 4 章給了我們指令。現在我們把零件接起來,讓它們執行指令。</p>
      <p>圖中是一個完整的 RISC-V 處理器,支援四類指令:${c('lw')}、${c('sw')}、像 ${c('add')} 這類 R 型算術指令,以及 ${c('beq')}。它是 Harris 與 Harris 教科書所教的設計,略加簡化。</p>
      <p>它是<b>單週期</b>:每條指令從一個時脈邊緣開始,到下一個邊緣結束。在邊緣時 PC 載入下一個位址;在週期中,指令由左向右流經組合邏輯;在下一個邊緣,結果被寫入暫存器或記憶體。</p>
      <p>任何處理器的兩半在這裡都看得見。<b>資料路徑</b>搬移並轉換資料:就是底部那些寬的匯流排。上方的<b>控制單元</b>讀取指令的運算碼,設定多工器和寫入致能,讓資料路徑做對的事。看看這四種指令各自點亮哪一條路線。</p>`,
    cam: CAM(ST.dp0), lit: 'dpall', look: {}, scene: 'dp0',
    fig: "四條指令,四條路徑",
  },
  {
    kicker: '5.1', title: "資料路徑的元件", sub: "每個方塊的功能",
    body: `
      <p class="lede">資料路徑中的每個方塊,都是前面各章中的某個電路。</p>
      ${tbl(['element', "作用"], M.PARTS.map(([, n, d]) => [n, d]))}
      <p>狀態只存在三個地方:PC、暫存器檔案和資料記憶體。每一個都在時脈邊緣寫入(而且只在它的寫入致能開啟時)。其他的一切,包括讀取記憶體,都被視為組合邏輯:給一個位址,資料在一段延遲後輸出。</p>
      <p>這個設計把指令和資料放在不同的記憶體中,所以一個週期可以同時取一條指令並載入一個字。真實的處理器只有一個主記憶體,但有分開的指令與資料<b>快取</b>(第 7 章),作用相同。</p>`,
    cam: CAM(ST.parts), lit: 'p_rf', look: {}, scene: 'parts',
    fig: "元素",
  },
  {
    kicker: '5.2', title: "執行載入指令", sub: E.lw.asm,
    body: `
      <p class="lede">載入指令幾乎用到每一個方塊,所以最適合先追蹤它:${c(E.lw.asm)}。</p>
      <ol><li>PC 把位址送到指令記憶體,指令記憶體輸出指令。</li>
      <li>它的 rs1 欄位(${c('x9')})送到暫存器檔案的第一個讀取埠:${c('x9')} = ${c(M.hex(E.lw.regs.x9))}。同時,擴充器取出常數 8 並做符號擴充。</li>
      <li>ALUSrc 多工器選擇常數,ALU 相加:${M.hex(E.lw.regs.x9)} + 8 = ${M.hex(E.lw.addr)}。</li>
      <li>資料記憶體讀取那個位址:${E.lw.val}(假設的內容)。</li>
      <li>結果多工器選擇記憶體的輸出,它連同 rd(${c('x6')})作為位址,送到暫存器檔案的寫入埠。在時脈邊緣,${c('x6')} 變成 ${E.lw.val}。</li></ol>
      <p>同時,PC + 4 加法器(藍色)已算出下一個位址,PC 在同一個邊緣載入它。圖中每條連線會在訊號到達時亮起。</p>`,
    cam: CAM(ST.lw), lit: 'dp_lw', look: {}, scene: 'lw',
    fig: "載入指令的路徑",
  },
  {
    kicker: '5.3', title: "執行儲存指令", sub: E.sw.asm,
    body: `
      <p class="lede">儲存指令形成位址的方式和載入指令完全一樣,然後是寫入而不是讀取:${c(E.sw.asm)}。</p>
      <p>ALU 由 ${c('x9')} 和符號擴充後的常數算出 ${M.hex(E.sw.regs.x9)} + 4 = ${M.hex(E.sw.addr)}。第二個讀取埠提供資料,${c('x7')} = ${E.sw.regs.x7},它直接送到記憶體的寫入資料輸入。</p>
      <p>有兩個控制訊號和載入指令不同。<b>MemWrite</b> 是 1,所以記憶體在時脈邊緣把 ${E.sw.regs.x7} 存進 ${M.hex(E.sw.addr)}。<b>RegWrite</b> 是 0,所以送到暫存器檔案寫入埠的任何東西都會被忽略:儲存指令不會改變任何暫存器。</p>
      <p>立即值擴充器的運作也不同:儲存指令的常數被分在兩個欄位中(第 4 章的 S 型格式),所以控制單元設定 <b>ImmSrc</b>,告訴它要收集哪些位元。</p>`,
    cam: CAM(ST.sw), lit: 'dp_sw', look: {}, scene: 'sw',
    fig: "儲存指令的路徑",
  },
  {
    kicker: '5.4', title: "執行 R 型指令", sub: E.rtype.asm,
    body: `
      <p class="lede">R 型指令讀取兩個暫存器,在 ALU 中對它們運算,再寫入結果:${c(E.rtype.asm)}。</p>
      <p>兩個讀取埠都用到:${c('x6')} = ${E.rtype.regs.x6},${c('x7')} = ${E.rtype.regs.x7}。<b>ALUSrc</b> 是 0,所以多工器傳遞第二個暫存器,而不是常數。ALU 控制由指令的 funct3 和 funct7 欄位設定,選擇加法:${E.rtype.regs.x6} + ${E.rtype.regs.x7} = ${E.rtype.val}。</p>
      <p>不需要資料記憶體。<b>ResultSrc</b> 是 0,所以結果多工器取 ALU 的輸出,而 <b>RegWrite</b> 開啟,${c('x5')} 在時脈邊緣變成 ${E.rtype.val}。</p>
      <p>同樣的連線也供 ${c('sub')}、${c('and')}、${c('or')} 和 ${c('slt')} 使用:只有 ALU 控制不同。加入 ${c('addi')} 的成本也幾乎是零:它就是把 ALUSrc 設為常數的 R 型路徑,像是不用記憶體的載入指令。</p>`,
    cam: CAM(ST.rtype), lit: 'dp_rtype', look: {}, scene: 'rtype',
    fig: "add 指令的路徑",
  },
  {
    kicker: '5.5', title: "執行分支指令", sub: E.beq.asm,
    body: `
      <p class="lede">分支指令決定下一條指令從哪裡來:如果 ${c('x5')} 等於 ${c('x6')},${c(E.beq.asm)} 就向前跳 16 位元組。</p>
      <p>ALU 把兩個暫存器相減(${E.beq.regs.x5} − ${E.beq.regs.x6} = 0),並升起它的<b>零</b>旗標。同時,分支加法器算出目標:PC(${M.hex(E.beq.pc)})加上符號擴充後的位移量 16,得到 ${M.hex(E.beq.target)}。</p>
      <p>接著 PC 多工器做選擇:如果指令是分支<i>而且</i>零旗標為 1,就選目標;否則選 PC + 4。這個選擇訊號是 <b>PCSrc</b> = Branch AND Zero。這裡兩個暫存器相等,所以下一個 PC 是 ${M.hex(E.beq.next)}。</p>
      <p>位移量是相對於分支指令自己的位址,所以程式碼可以載入記憶體中的任何地方,分支仍然有效。RISC-V 的分支位移量一律是偶數(指令位在偶數位址),所以 B 型格式不儲存最低位元,讓範圍加倍到 ±4 KiB。</p>`,
    cam: CAM(ST.beq), lit: 'dp_beq', look: {}, scene: 'beq',
    fig: "成立的分支的路徑",
  },
  {
    kicker: '5.6', title: "控制單元", sub: "從運算碼到控制訊號",
    body: `
      <p class="lede">控制單元是組合邏輯,以運算碼為輸入,控制訊號為輸出。它的全部工作就是一張真值表:</p>
      ${tbl(['instruction', 'opcode', ...M.SIGNALS], M.KINDS.map(k => [M.KNAME[k], c(M.CONTROL[k].op), ...M.SIGNALS.map(s => M.CONTROL[k][s])]))}
      <ul><li><b>RegWrite</b>:在邊緣寫入暫存器檔案。<b>MemWrite</b>:寫入資料記憶體。</li><li><b>ALUSrc</b>:ALU 的第二個運算元來自暫存器(0)或常數(1)。</li><li><b>ResultSrc</b>:寫回 ALU 的結果(0)或載入的字(1)。</li><li><b>ImmSrc</b>:要擴充哪一種格式的常數。<b>Branch</b>:這是一條分支指令。</li><li><b>ALUOp</b>:加法(00)、減法(01),或查看 funct3 和 funct7(10)。第二個小解碼器把它變成第 2 章的 ALU 控制。</li></ul>
      <p>x 是「無關項」:對那條指令來說,資料路徑沒有任何部分使用該訊號(儲存指令不寫入暫存器,所以結果來源不重要)。無關項讓邏輯能進一步簡化。</p>`,
    cam: { target: [ST.control, 4.0, 0], az: 0, el: 4, dist: 78 }, lit: 'ctltable', look: {}, scene: 'control',
    fig: "控制訊號",
  },
  {
    kicker: '5.7', title: "效能", sub: "最慢的指令決定時脈",
    body: `
      <p class="lede">一個程式要花多久?三個因素,也就是處理器效能的<b>鐵律</b>:</p>
      <p><b>CPU 時間 = 指令數 × 每指令週期數(CPI)× 時脈週期</b></p>
      <p>在單週期處理器中,CPI 剛好是 1,但時脈週期必須容得下最慢的指令。以下是假設的元件延遲(${Object.entries(M.DL).map(([k, v]) => `${k} ${v} ps`).join(', ')}),每條指令的關鍵路徑是:</p>
      ${tbl(['instruction', 'path', 'delay'], M.KINDS.map(k => [M.KNAME[k], M.DELAYS[k].map(d => d[1]).join(' + '), `${M.pathPs(k)} ps`]))}
      <p>載入指令最慢:它要經過兩個記憶體。所以 T<sub>c</sub> = ${M.TC} ps(${M.GHZ.toFixed(2)} GHz),每條指令都要付出這個時間,連只需 ${M.pathPs('rtype')} ps 的 add 也一樣。一個有 ${big(M.IC)} 條指令的程式要花 ${big(M.IC)} × ${M.CPI} × ${M.TC} ps = ${M.CPU_S} s。</p>
      <p>這種浪費就是單週期設計的缺點。真實的處理器把每條指令拆成幾個步驟,每個步驟用一個較短的週期,並讓不同指令的步驟重疊:這就是管線化,見第 6 章。</p>`,
    cam: { target: [ST.perf - 0.4, 0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'paths', look: {}, scene: 'perf',
    fig: "每條指令的路徑",
  },
  {
    kicker: '5.8', title: "安達爾定律", sub: "加速一部分的工作",
    body: `
      <p class="lede">讓電腦的某一部分變快,整體加速的幅度會比你期望的小,因為其餘部分仍然一樣慢。Gene Amdahl 在 1967 年把這件事量化了。</p>
      <p>如果有一個比例 <i>f</i> 的時間花在你改進的那一部分,而你讓那一部分快 <i>s</i> 倍,整體加速比是</p>
      <p><b>加速比 = 1 / ((1 − <i>f</i>) + <i>f</i> / <i>s</i>)</b></p>
      <p>圖中取 <i>f</i> = ${M.AM.f},把紅色的部分加速到 ${M.AM.s}×。整體:1 / (${(1 - M.AM.f).toFixed(1)} + ${M.AM.f} / ${M.AM.s}) = <b>${M.AM_SPEEDUP}×</b>,不是 ${M.AM.s}×。即使速度無限快的部分,也只是讓紅色長條消失:極限是 1 / (1 − <i>f</i>) = ${M.AM_LIMIT}×。</p>
      <p>設計者處處應用的兩個教訓:<b>讓常見的情況快</b>,因為只有 <i>f</i> 大時才划算;以及對平行運算來說,不能平行執行的部分會限制加速比,不論加多少處理器。如果有 95% 的工作可平行,一千個核心也不到 20×。</p>`,
    cam: { target: [ST.amdahl + 0.4, 0, 0], az: 0, el: 6, dist: 44 }, lit: 'after', look: {}, scene: 'amdahl',
    fig: "加速 80% 的工作",
  },
];

const at = (s, k) => M.T(s, k);
const sig = k => M.SIGNALS.map(s => [s, M.CONTROL[k][s]]);
export const PLATES = {
  dpall: { text: "單週期資料路徑:每條指令在一個時脈週期內完成。", facts: s => [['instruction', M.EX[M.KINDS[M.dp0At(at(s, 'dp0')).k]].asm]] },
  ...Object.fromEntries(M.PARTS.map(([k, n, d]) => [`p_${k}`, { text: `${n}: ${d}.`, facts: () => [['element', n]] }])),
  p_wires: { text: "匯流排:每條 32 條線,畫成一條線。", facts: () => [['width', "32 位元"]] },
  dp_lw: { text: "載入指令:暫存器 + 常數 → 位址 → 記憶體 → 暫存器。", facts: () => [...sig('lw').slice(0, 5), ['loads', `${M.EX.lw.val} 進入 x6`]] },
  dp_sw: { text: "儲存指令:暫存器 + 常數 → 位址;第二個暫存器被寫入記憶體。", facts: () => [...sig('sw').slice(0, 5), ['stores', `${M.EX.sw.regs.x7} at ${M.hex(M.EX.sw.addr)}`]] },
  dp_rtype: { text: "R 型指令:兩個暫存器經過 ALU,回到一個暫存器。", facts: () => [...sig('rtype').slice(0, 5), ['x5', M.EX.rtype.val]] },
  dp_beq: { text: "分支指令:相減來比較;如果為零,就 PC + 位移量。", facts: () => [["樹枝", 1], ['zero', +M.EX.beq.taken], ["下一個 PC", M.hex(M.EX.beq.next)]] },
  dpctl: { text: "由控制單元設定的資料路徑。", facts: s => [['instruction', M.KNAME[M.KINDS[M.controlAt(at(s, 'control')).k]]]] },
  ctltable: { text: "主解碼器的真值表。", facts: s => sig(M.KINDS[M.controlAt(at(s, 'control')).k]) },
  paths: { text: "每條指令的關鍵路徑,由各元件的延遲加總而得(假設)。", facts: () => M.KINDS.map(k => [M.KNAME[k], `${M.pathPs(k)} ps`]) },
  clockline: { text: "時脈週期必須容得下最慢的指令。", facts: () => [["Tc", `${M.TC} ps`], ['frequency', `${M.GHZ.toFixed(2)} GHz`]] },
  before: { text: "之前:要改進的部分和其餘部分。", facts: () => [['f', M.AM.f], ['rest', +(1 - M.AM.f).toFixed(2)]] },
  after: { text: "之後:只有改進的部分縮短。", facts: s => { const sp = M.amdahlAt(at(s, 'amdahl')).s; return [["加速的部分", `${sp.toFixed(2)}×`], ['overall', `${M.amdahl(M.AM.f, sp).toFixed(2)}×`], ['limit', `${M.AM_LIMIT}×`]]; } },
};
