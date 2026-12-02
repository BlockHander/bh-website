// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number, waveform and state comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const T = M.TM;

export const PAGES = [
  {
    kicker: "第 3 章", title: "循序邏輯", sub: "會記憶的電路",
    body: `      <p class="lede">第 2 章的電路會遺忘：輸入一改，舊的輸出就消失了。電腦必須記住東西，從下一道指令的位址到每一個變數。記憶來自一個訣竅：<b>回授</b>。</p>
      <p>把兩個反相器接成一個環。如果 Q 是 1，下面的反相器讓 Q̄ 變成 0，上面的反相器又把這個 0 變回 1。這個環能自己維持：它是<b>雙穩態</b>，有兩個穩定狀態，只要有電，就會停在其中一個狀態。</p>
      <p>要儲存一個新的位元，必須有東西把這個環強迫推到另一個狀態，也就是圖中紅色的推力。之後它就同樣牢固地保持新的值。</p>
      <p>有記憶的電路是<b>循序</b>電路：它們的輸出取決於先前發生過的事，而不只是現在的輸入。本章用那個環做出閂鎖器和正反器，再做出暫存器、計數器和狀態機，最後談它們允許的時脈速度，以及組成記憶體的儲存單元陣列。</p>`,
    cam: { target: [ST.loop, 0.6, 0], az: 0, el: 6, dist: 34 }, lit: 'ring', look: {}, scene: 'loop',
    fig: "兩個反相器保持一個位元",
  },
  {
    kicker: '3.1', title: "SR 閂鎖器", sub: "設定、重設與保持",
    body: `      <p class="lede">把反相器換成 NOR 閘，這個環就多了兩個可以推動它的輸入：S（設定）和 R（重設）。</p>
      <p>NOR 只有在兩個輸入都是 0 時才輸出 1。所以 R 為 1 會強迫 Q 變成 0，S 為 1 會強迫 Q̄ 變成 0，使 Q 變成 1。兩者都是 0 時，每個 NOR 只是把另一個的輸出反相，閂鎖器就<b>保持</b>。</p>
      ${tbl(['S', 'R', 'Q', 'meaning'], [['0', '0', "Q（不變）", 'hold'], ['1', '0', '1', 'set'], ['0', '1', '0', 'reset'], ['1', '1', "0（Q̄ 為 0）", "不允許"]])}
      <p>圖中依序執行保持、設定、保持、重設、保持。請注意第三步：S 已經回到 0，Q 卻仍然是 1。這就是記憶。</p>
      <p>要避免 S = R = 1：它會讓兩個輸出都是 0，Q 和 Q̄ 就不再相反，之後兩個輸入同時降到 0 時，閂鎖器可能停在任何一邊。下一頁的 D 閂鎖器就是設計成不會發生這種情況。</p>`,
    cam: { target: [ST.sr, 0.4, 0], az: 0, el: 6, dist: 36 }, lit: 'srl', look: {}, scene: 'sr',
    fig: "一個 SR 閂鎖器",
  },
  {
    kicker: '3.2', title: "D 閂鎖器", sub: "時脈為高電位時是透明的",
    body: `      <p class="lede">SR 閂鎖器問的是「設定還是重設？」。多數電路想問的是更簡單的事：「現在就存下這個位元。」<b>D 閂鎖器</b>就是這樣做的。</p>
      <p>它有一個資料輸入 D 和一個時脈輸入 CLK。SR 閂鎖器前面的兩個閘讓 S = D、R = NOT D，但只在 CLK 為 1 的時候。所以：</p>
      <ul><li>CLK 為 1 時，閂鎖器是<b>透明的</b>：Q 跟著 D；</li><li>CLK 為 0 時，它是<b>不透明的</b>：Q 保持 CLK 下降時 D 的值。</li></ul>
      <p>圖中的陰影帶是 CLK 為 1 的時間。在陰影帶裡，紅色的 Q 複製 D，包括第二個高電位階段中的短暫突波；在陰影帶外，Q 是平的。</p>
      <p>透明就是問題所在。如果閂鎖器的輸出餵進邏輯，邏輯又餵回它自己的輸入，一個值就可能在一個高電位階段中繞著迴路跑好幾圈。設計者要的是每個值在每個時脈週期恰好前進一步，這正是正反器提供的。</p>`,
    cam: { target: [ST.dlatch - 2.6, 0.4, 0], az: 0, el: 4, dist: 56 }, lit: 'latchwave', look: {}, scene: 'dlatch',
    fig: "D 閂鎖器的波形",
  },
  {
    kicker: '3.3', title: "D 型正反器", sub: "每個上升緣取樣一次",
    body: `      <p class="lede">把兩個 D 閂鎖器串在一起，並用相反的時脈，就得到一個 <b>D 型正反器</b>：它只在 CLK 從 0 升到 1 的那一瞬間，把 D 複製到 Q。</p>
      <p>第一個閂鎖器（主）在 CLK 為 0 時透明；第二個（從）在 CLK 為 1 時透明。它們不會同時透明，所以資料只能在時脈上升、主閂鎖器關閉而從閂鎖器打開的那一刻通過。其他任何時候 Q 都保持不變。</p>
      <p>比較圖中兩條 Q 的軌跡。正反器只在 ${M.EDGES.length} 個上升緣（紅線）改變。第二個週期中 D 的突波，閂鎖器讓它通過了，卻永遠到不了正反器的 Q，因為它前後兩個邊緣處的 D 都是 0。</p>
      <p>這是<b>同步</b>設計的基礎，幾乎所有數位晶片都採用：所有狀態都存在同一個時脈的正反器裡，在兩個邊緣之間，組合邏輯算出下一個狀態。一切每個週期恰好前進一步。正反器符號上的小三角形標示它的邊緣觸發時脈輸入。</p>`,
    cam: { target: [ST.dff - 2.6, 0.2, 0], az: 0, el: 4, dist: 56 }, lit: 'ffwave', look: {}, scene: 'dff',
    fig: "D 型正反器與閂鎖器的比較",
  },
  {
    kicker: '3.4', title: "暫存器與暫存器檔案", sub: "排成一列的正反器",
    body: `      <p class="lede"><b>暫存器</b>是共用一個時脈的 <i>n</i> 個正反器，儲存一個 <i>n</i> 位元的值。32 位元的暫存器就是 32 個正反器。</p>
      <p>處理器把工作中的值放在<b>暫存器檔案</b>裡：一組暫存器，加上用來讀寫它們的埠。RISC-V 有 32 個 32 位元的暫存器（在 32 位元的版本中），名稱是 ${c('x0')} 到 ${c('x31')}。圖中顯示 ${M.NREG} 個，內容是編出來的。</p>
      <ul><li><b>讀取埠</b>是組合式的：給一個暫存器編號，它的值就透過多工器出來。兩個讀取埠讓像 ${c('add')} 這樣的指令能同時讀出兩個運算元。這裡讀的是 ${c(`x${M.READ[0]}`)} 和 ${c(`x${M.READ[1]}`)}。</li>
      <li><b>寫入埠</b>只在時脈邊緣改變暫存器。解碼器把暫存器編號變成獨熱的致能訊號，所以只有那個暫存器會載入寫入的資料。這裡 ${M.WRITE.value} 被寫入 ${c(`x${M.WRITE.reg}`)}。</li></ul>
      <p>因為寫入發生在邊緣，讀取可以隨時進行，所以一道指令可以在同一個週期讀取並寫入同一個暫存器，而它讀到的是舊的值。在 RISC-V 中，${c('x0')} 被接線固定為 0：對它的寫入會被丟棄。</p>`,
    cam: { target: [ST.regfile + 1.0, 0.2, 0], az: 0, el: 6, dist: 52 }, lit: 'wport', look: {}, scene: 'regfile',
    fig: "暫存器檔案",
  },
  {
    kicker: '3.5', title: "計數器", sub: "迴路中的暫存器和加法器",
    body: `      <p class="lede">最簡單又有用的循序電路是計數：一個暫存器，它的輸出經過一個加 1 的加法器，再回到暫存器的輸入。</p>
      <p>在兩個時脈邊緣之間，加法器算出 count + 1。每個上升緣，暫存器載入它。所以暫存器依序是 0、1、2、…、${M.CMAX - 1}，然後繞回 0，因為 ${M.CB} 位元能存 ${M.CMAX} 個值（第 1 章的溢位，這次派上用場了）。</p>
      <p>每個處理器的中心都有一個這樣的東西：<b>程式計數器</b>（PC），它存放下一道指令的位址，通常每個週期加 4（一道 32 位元指令）。第 5 章會加上多工器，讓分支可以載入別的值。</p>
      <p>處理器也會計算週期數，用來計時程式碼。RISC-V 有一個 64 位元的週期計數器；在 ${M.GHZ} GHz 時，32 位元計數器 ${M.WRAP32.toFixed(2)} 秒後就會繞回，而 64 位元的可以撐大約 ${Math.round(M.WRAP64)} 年。</p>`,
    cam: { target: [ST.counter, 0, 0], az: 0, el: 6, dist: 36 }, lit: 'creg', look: {}, scene: 'counter',
    fig: "3 位元計數器",
  },
  {
    kicker: '3.6', title: "有限狀態機", sub: "狀態、輸入、下一個狀態",
    body: `      <p class="lede">任何循序電路都是一個<b>有限狀態機</b>（FSM）：一個存放目前狀態的暫存器，一組由狀態和輸入算出下一個狀態的邏輯，以及一組算出輸出的邏輯。</p>
      <p>圖中是個經典例子：兩條交叉道路 A 和 B 的紅綠燈控制器，感測器 TA 和 TB 回報車流。它有 ${M.STATES.length} 個狀態，所以用 ${M.NBITS} 個正反器：</p>
      ${tbl(['state', "A 燈", "B 燈", "下一個狀態"], [['S0', 'green', 'red', "有 TA 時停在 S0，否則去 S1"], ['S1', 'yellow', 'red', 'S2'], ['S2', 'red', 'green', "有 TB 時停在 S2，否則去 S3"], ['S3', 'red', 'yellow', 'S0']])}
      <p>每個時脈週期，狀態機讀取感測器，沿著一個箭頭移動。輸出，也就是兩盞燈，只取決於狀態：這是 <b>Moore</b> 機。在 <b>Mealy</b> 機中，輸出也可以直接取決於輸入，這能省下一些狀態，但輸出會在時脈邊緣之間改變。</p>
      <p>設計一個狀態機是有步驟可循的：畫出狀態圖，用二進位替狀態編號，寫出下一狀態和輸出的真值表，再像第 2 章那樣把它們做出來。處理器的控制單元就是這種狀態機，只是更大。</p>`,
    cam: { target: [ST.fsm + 0.2, 0.4, 0], az: 0, el: 6, dist: 40 }, lit: 'states', look: {}, scene: 'fsm',
    fig: "紅綠燈控制器",
  },
  {
    kicker: '3.7', title: "時序與時脈週期", sub: "時脈最快能多快",
    body: `      <p class="lede">在時脈邊緣，暫存器 1 送出一個新的值。它必須穿過邏輯，並在下一個邊緣之前一點點抵達暫存器 2。這場競賽決定了時脈週期。</p>
      <p>三個延遲，數值是假設的：</p>
      <ul><li><b>t<sub>pcq</sub></b>，時脈到 Q：邊緣之後，暫存器 1 的輸出多久才改變（${T.pcq} ps）；</li><li><b>t<sub>pd</sub></b>：通過邏輯的關鍵路徑（${T.pd} ps）；</li><li><b>t<sub>setup</sub></b>：暫存器 2 的輸入必須在邊緣之前多久就保持穩定（${T.setup} ps）。</li></ul>
      <p>時脈週期必須涵蓋這三者：</p>
      <p><b>T<sub>c</sub> ≥ t<sub>pcq</sub> + t<sub>pd</sub> + t<sub>setup</sub></b> = ${T.pcq} + ${T.pd} + ${T.setup} = ${M.TC} ps</p>
      <p>所以時脈最高可以跑到 1 / ${M.TC} ps ≈ ${M.FMAX.toFixed(2)} GHz。要更快，就縮短暫存器之間的邏輯（第 6 章把它切成管線級）。</p>
      <p>還有第二條規則。暫存器 2 的輸入在邊緣之後也必須保持穩定一段<b>保持時間</b>（${T.hold} ps），所以最快的路徑不能太快：t<sub>ccq</sub> + t<sub>cd</sub> ≥ t<sub>hold</sub>，其中 t<sub>ccq</sub> 和 t<sub>cd</sub> 是最短的延遲。這裡 ${T.ccq} + ${T.cd} = ${T.ccq + T.cd} ≥ ${T.hold} ps，所以滿足。保持時間違規不能靠放慢時脈來修正，所以它是更可怕的錯誤。</p>`,
    cam: { target: [ST.timing, 0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'budget', look: {}, scene: 'timing',
    fig: "一個週期的時間預算",
  },
  {
    kicker: '3.8', title: "記憶體陣列", sub: "SRAM 與 DRAM",
    body: `      <p class="lede">暫存器很快，但面積大。要儲存數百萬或數十億個位元，晶片使用<b>記憶體陣列</b>：由微小的儲存單元排成的格子，每個單元存一個位元。</p>
      <p>格子的每一列是一個字。位址送到<b>解碼器</b>，它拉高一條<b>字元線</b>；那一列的每個單元都連到它所在欄的<b>位元線</b>；每一欄底部的<b>感測放大器</b>把微弱的訊號變成乾淨的 0 或 1。圖中一次一個位址地讀取它的 ${M.ROWS} 列。</p>
      ${tbl(['', 'SRAM', 'DRAM'], [["一個單元是", `${M.SRAM_T} 個電晶體：兩個交叉耦合的反相器和兩個存取電晶體`, `${M.DRAM_T} 個電晶體和一個電容`], ["保存它的位元", "只要有電", `以電荷的形式，而電荷會漏掉：每一列都要在幾毫秒內重寫（更新），DDR4 標準是 ${M.REFRESH_MS} ms`], ['speed', 'fast', 'slower'], ["密度與每位元成本", "密度低，昂貴", "密度高，便宜"], ["用於", "快取、暫存器檔案", "主記憶體"]])}
      <p>SRAM 單元就是開頭那個反相器環，再加上兩個開關。DRAM 單元小得多，所以主記憶體用 DRAM，但也因此讀取很慢：電容上的電荷必須先被感測，再寫回去。斷電時兩者都會失去內容；能保存資料的儲存裝置（快閃記憶體、磁碟）是另一種技術。第 7 章會把這些記憶體排成一個階層。</p>`,
    cam: { target: [ST.sram - 1.2, 0.4, 0], az: 0, el: 6, dist: 38 }, lit: 'array', look: {}, scene: 'sram',
    fig: "4 × 4 記憶體陣列",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  ring: { text: "兩個反相器接成環：每個輸出保持另一個的輸入。雙穩態。", facts: s => { const q = M.loopAt(at(s, 'loop')).q; return [['Q', q], ['Q̄', 1 - q]]; } },
  write0: { text: "寫入就是暫時壓過這個環。", facts: () => [['after', "這個環保持新的值"]] },
  srl: { text: "兩個交叉耦合的 NOR 閘：S 把 Q 設為 1，R 把它重設為 0，兩者都是 0 則保持。", facts: s => { const r = M.srAt(at(s, 'sr')); return [["S R", `${r.s} ${r.r}`], ["Q Q̄", `${r.q} ${r.qb}`], ['action', M.SR_SEQ[r.k][2]]]; } },
  latchsym: { text: "D 閂鎖器：CLK 為 1 時 Q 跟著 D，CLK 為 0 時保持。", facts: () => [["透明的條件", "CLK = 1"]] },
  latchwave: { text: "四個時脈週期中的 CLK、D 和閂鎖器的 Q。", facts: s => { const i = M.waveAt(at(s, 'dlatch'), 'dlatch').i; return [['CLK', M.CLK[i]], ['D', M.DIN[i]], ['Q', M.QL[i]]]; } },
  ffsym: { text: `D 型正反器：${M.FF_LATCHES} 個閂鎖器，主和從，使用相反的時脈相位。`, facts: () => [["更新於", "只在上升緣"]] },
  ffwave: { text: "正反器的 Q 只在上升緣改變；下方顯示閂鎖器的 Q 以供比較。", facts: s => { const i = M.waveAt(at(s, 'dff'), 'dff').i; return [['CLK', M.CLK[i]], ['D', M.DIN[i]], ["Q（正反器）", M.QF[i]], ["Q（閂鎖器）", M.QL[i]]]; } },
  regs: { text: `暫存器檔案：這裡有 ${M.NREG} 個暫存器，每個 ${M.RW} 位元（內容是假設的）。`, facts: () => M.REGS0.slice(0, 4).map((v, r) => [`x${r}`, v]) },
  wport: { text: "寫入埠：解碼器致能一個暫存器；它在時脈邊緣載入。", facts: s => [['register', `x${M.WRITE.reg}`], ['value', M.regAt(at(s, 'regfile')).edge ? `${M.WRITE.value} (written)` : `${M.REGS0[M.WRITE.reg]}（邊緣之前）`]] },
  rports: { text: "兩個讀取埠：組合式的，所以值立刻出來。", facts: () => M.READ.map((r, k) => [`RD${k + 1}`, `x${r} = ${M.REGS0[r]}`]) },
  creg: { text: `${M.CB} 位元暫存器：它的正反器保存計數值。`, facts: s => [['count', M.counterAt(at(s, 'counter')).n]] },
  inc: { text: "加法器在兩個邊緣之間計算 count + 1。", facts: s => [['next', M.counterAt(at(s, 'counter')).next]] },
  cclk: { text: "每個上升緣，暫存器載入 count + 1。", facts: () => [["在此之後繞回", M.CMAX - 1]] },
  states: { text: "狀態圖：四個狀態，每個轉移一個箭頭。", facts: s => { const f = M.fsmAt(at(s, 'fsm')); return [['state', M.STATES[f.s][0]], ["TA TB", `${f.ta} ${f.tb}`]]; } },
  lights: { text: "輸出只取決於狀態（Moore 機）。", facts: s => { const st = M.STATES[M.fsmAt(at(s, 'fsm')).s]; return [["A 燈", st[1]], ["B 燈", st[2]]]; } },
  path: { text: "暫存器 1 在一個邊緣送出；暫存器 2 在下一個邊緣擷取。", facts: () => [['logic', `${T.pd} ps`]] },
  budget: { text: "Tc ≥ tpcq + tpd + tsetup（假設的值）。", facts: () => [["Tc", `${M.TC} ps`], ['fmax', `${M.FMAX.toFixed(2)} GHz`], ['hold', `${T.ccq} + ${T.cd} ≥ ${T.hold} ps`]] },
  array: { text: "位元單元的格子；每一列是一個字。", facts: s => { const k = M.sramAt(at(s, 'sram')).k; return [['address', k], ['word', M.ARR[k].join('')]]; } },
  decoder: { text: "解碼器恰好拉高一條字元線。", facts: s => [["字元線", M.sramAt(at(s, 'sram')).k]] },
  bitlines: { text: "位元線把被選中那一列的位元送到感測放大器。", facts: s => [['read', M.ARR[M.sramAt(at(s, 'sram')).k].join('')]] },
};
