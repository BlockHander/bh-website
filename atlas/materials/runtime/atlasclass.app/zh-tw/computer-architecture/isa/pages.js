// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every encoding, address and register value comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const pre = lines => `<pre class="code">${lines.map(l => l.replace(/&/g, '&amp;').replace(/</g, '&lt;')).join('\n')}</pre>`;
const h4 = x => M.hex(x, 4);
const fieldRow = fs => fs.map(([n, w, v]) => `${n} ${c(M.bits(v, w))}`).join(' · ');

export const PAGES = [
  {
    kicker: "第 4 章", title: "指令集", sub: "處理器的語彙：RISC-V",
    body: `      <p class="lede">處理器只懂一小串命令：把這些暫存器相加、載入這個字、跳到那裡。這串命令，加上把每道命令寫成位元的規則，就是它的<b>指令集架構</b>（ISA）。</p>
      <p>ISA 是軟體和硬體之間的契約。編譯器把 ${c(M.C_LINE)} 變成指令，組譯器把每道指令變成一個 32 位元的數，任何實作這個 ISA 的處理器，不論快慢，都以同樣的方式執行這個數。</p>
      <p>圖中追蹤一道敘述。假設暫存器 ${c('x6')} 裡是 ${c('b')}，${c('x7')} 裡是 ${c('c')}，${c('x5')} 裡是 ${c('a')}，編譯器會產生 ${c(M.ASM_LINE)}，組譯器再把它編碼成 ${c(M.hex(M.ADD_W))}。</p>
      <p>本書使用 <b>RISC-V</b>（讀作「risk five」），這是 2010 年起源於加州大學柏克萊分校的開放 ISA，現在從微控制器到資料中心晶片都在使用。任何人都可以免授權費地製作它，而且它的基本指令集小到能夠整套學完：本章涵蓋 32 位元基本整數指令集 RV32I 的大部分內容。這些概念也適用於 Arm 和 x86。</p>`,
    cam: { target: [ST.compile, 0.6, 0], az: 0, el: 6, dist: 34 }, lit: 'asmline', look: {}, scene: 'compile',
    fig: "一道敘述，編譯之後",
  },
  {
    kicker: '4.1', title: "儲存程式", sub: "指令就是記憶體中的資料",
    body: `      <p class="lede">所有現代電腦背後的想法：程式和資料存放在同一塊記憶體裡，都是數字。要執行不同的程式，只要載入不同的數字。</p>
      <p>一個特殊的暫存器，<b>程式計數器</b>（PC），存放下一道指令的位址。處理器不斷重複同一個週期：</p>
      <ol><li><b>提取</b>：取出 PC 所指位址的 32 位元字；</li><li><b>解碼</b>：判斷是哪種運算、用到哪些暫存器；</li><li><b>執行</b>；</li><li>把 PC 加 4（一道指令是 4 位元組），除非這道指令是自己設定 PC 的分支或跳轉。</li></ol>
      <p>圖中的四道指令放在連續的字位址：</p>
      ${tbl(['address', 'instruction', "機器碼"], M.FETCH.map(([a, i], k) => [c(a), c(i), c(M.hex(M.FETCH_W[k]))]))}
      <p>沒有任何標記說明這些字是程式碼。如果 PC 指到程式的資料，處理器就會把資料當成指令來解碼。作業系統會把記憶體分頁標示為可執行或不可執行，就是為了阻止攻擊者利用這一點。</p>`,
    cam: { target: [ST.fetch, 1.4, 0], az: 0, el: 6, dist: 38 }, lit: 'pc', look: {}, scene: 'fetch',
    fig: "從記憶體提取",
  },
  {
    kicker: '4.2', title: "暫存器", sub: "32 個暫存器，以及使用它們的慣例",
    body: `      <p class="lede">RISC-V 的算術只在暫存器之間進行。共有 32 個，從 ${c('x0')} 到 ${c('x31')}，在 RV32I 中每個都是 32 位元寬。</p>
      <p>為什麼這麼少？暫存器每個週期都要讀取，所以必須又小又快；而且一道指令的 32 位元裡最多要指名三個暫存器：有 32 個暫存器時，每個名稱需要 5 位元。放不下的值就留在記憶體。</p>
      <p>${c('x0')} 永遠讀出 0，寫入也會被忽略。光靠這一個暫存器，許多指令就等於免費：複製是 ${c("addi x5, x6, 0")}，載入小常數是 ${c("addi x5, x0, 42")}。</p>
      <p>硬體對其他 31 個一視同仁，但軟體約定了各自的角色，也就是<b>呼叫慣例</b>，讓分別編譯的函式能互相呼叫。組合語言程式碼使用角色名稱：</p>
      ${tbl(['name', 'registers', 'role'], M.ROLE.map(([n, r, idx]) => [c(n), idx.map(i => `x${i}`).join(', ').replace(/x10, x11, x12, x13, x14, x15, x16, x17/, 'x10–x17').replace('x5, x6, x7, x28, x29, x30, x31', 'x5–x7, x28–x31').replace('x8, x9, x18, x19, x20, x21, x22, x23, x24, x25, x26, x27', 'x8, x9, x18–x27'), r]))}`,
    cam: { target: [ST.regs, 0.6, 0], az: 0, el: 6, dist: 54 }, lit: 'rf32', look: {}, scene: 'regs',
    fig: "三十二個暫存器",
  },
  {
    kicker: '4.3', title: "算術指令", sub: "三個暫存器，或兩個暫存器加一個常數",
    body: `      <p class="lede">算術指令指定一個目的地和兩個來源：${c("add rd, rs1, rs2")} 的意思是 rd = rs1 + rs2。</p>
      <p>圖中執行三道，從 ${c('x6')} = ${M.ARITH0.t1} 和 ${c('x7')} = ${M.ARITH0.t2} 開始：</p>
      ${tbl(['instruction', 'effect', 'result'], [[c(M.ARITH[0].line), "x5 = x6 + x7", `x5 = ${M.ARITH_RUN.trace[0].R[5]}`], [c(M.ARITH[1].line), "x28 = x6 − x7", `x28 = ${M.ARITH_RUN.trace[1].R[28]}`], [c(M.ARITH[2].line.replace('-', '−')), "x5 = x5 + (−2)", `x5 = ${M.ARITH_RUN.trace[2].R[5]}`]])}
      <p>最後一道是<b>立即值</b>指令：第二個運算元是寫在指令裡面的常數。它有 12 位元，所以範圍從 ${M.IMM_RANGE[0]} 到 ${M.IMM_RANGE[1]}。沒有 ${c('subi')}：用 ${c('addi')} 加負的常數就行了。更大的常數分兩步建立：${c('lui')}（載入高 20 位元），再用 ${c('addi')}；組譯器的 ${c('li')} 會替你做這件事。</p>
      <p>同樣的模式涵蓋邏輯和移位運算：${c('and')}、${c('or')}、${c('xor')}、${c('sll')}、${c('srl')}、${c('sra')}、${c('slt')}，每一個都有立即值形式（${c('andi')}、${c('slli')}、…）。乘法和除法在 M 擴充中（${c('mul')}、${c('div')}），幾乎每個 RISC-V 處理器都包含它。</p>`,
    cam: { target: [ST.arith - 0.6, 1.0, 0], az: 0, el: 6, dist: 38 }, lit: 'aralu', look: {}, scene: 'arith',
    fig: "運算元進去，結果出來",
  },
  {
    kicker: '4.4', title: "記憶體：載入與儲存", sub: "唯一會碰到記憶體的指令",
    body: `      <p class="lede">RISC-V 是<b>載入／儲存</b>架構：算術只在暫存器上進行，只有載入和儲存指令能在暫存器和記憶體之間搬移資料。</p>
      <p>記憶體是一個巨大的位元組陣列，每個位元組都有位址。一個 32 位元的字佔 4 個連續位元組，所以 ${c('int')} 陣列的元素相隔 4 個位址：A[<i>i</i>] 位於 base + 4<i>i</i>。</p>
      <p>載入指令指定一個基底暫存器和一個常數位移量：${c(`lw x9, ${M.LW.imm}(x10)`)} 載入位址 x10 + ${M.LW.imm} 的字。陣列位於 ${c(h4(M.BASE))}，放在 x10 時，位址是 ${c(h4(M.LW_ADDR))}，也就是元素 A[${M.LW_INDEX}]，x9 會變成 ${M.LW_VAL}。儲存則相反：在 ${c("addi x9, x9, 1")} 之後，${c(`sw x9, ${M.SW.imm}(x10)`)} 把 ${M.STORE_VAL} 寫入 A[3]。</p>
      <p>一個字中哪個位元組排在最前面？RISC-V 是<b>小端序</b>：最低有效位元組放在最低的位址。字 ${c(M.hex(M.ENDIAN.word))} 存在 ${c(h4(M.ENDIAN.at))} 時，排列成 ${M.BYTES_LE.map(b => c(b.toString(16).toUpperCase().padStart(2, '0'))).join(' ')}。x86 和大多數 Arm 系統也是小端序；網路協定則以大端序傳送。</p>
      <p>其他大小有各自的載入指令：${c('lb')} 和 ${c('lbu')}（一個位元組，分別做符號擴充或零擴充）、${c('lh')} 和 ${c('lhu')}（2 位元組），以及儲存指令 ${c('sb')}、${c('sh')}。</p>`,
    cam: { target: [ST.memory, 0, 0], az: 0, el: 6, dist: 48 }, lit: 'addr', look: {}, scene: 'memory',
    fig: "一次載入與一次儲存",
  },
  {
    kicker: '4.5', title: "分支與迴圈", sub: "改變程式計數器",
    body: `      <p class="lede">判斷和迴圈來自<b>分支</b>：這類指令比較兩個暫存器，如果條件成立，就把 PC 設成另一個位址，而不是 PC + 4。</p>
      ${tbl(['branch', "跳轉條件"], [[c("beq rs1, rs2, L"), "rs1 = rs2"], [c("bne rs1, rs2, L"), "rs1 ≠ rs2"], [c("blt rs1, rs2, L"), "rs1 &lt; rs2（有號）"], [c("bge rs1, rs2, L"), "rs1 ≥ rs2（有號）"], [c("bltu, bgeu"), "同上，無號"]])}
      <p>${c("j L")} 一定跳轉（它就是 ${c("jal x0, L")}）。RISC-V 沒有「大於就分支」的指令：把 ${c('blt')} 的兩個運算元對調即可。</p>
      <p>圖中執行一個迴圈，把位於 ${c(h4(M.BASE))} 的 ${M.N_ARR} 個元素的陣列加總（它的位址放在 ${c('a0')}）：</p>
      ${pre(M.LOOP.map(l => l.line))}
      <p>它共執行 ${M.LOOP_STEPS} 道指令，最後在 ${c('t1')} 留下 sum = ${M.LOOP_SUM}。每一輪花 7 道指令，編譯器可以把它精簡，例如讓指標逐步前進，而不是每次重算 ${c("i × 4")}。迴圈開頭的測試執行了 ${M.N_ARR + 1} 次：最後一次跳出迴圈。</p>`,
    cam: { target: [ST.loop - 2.6, 0.8, 0], az: 0, el: 6, dist: 58 }, lit: 'loopregs', look: {}, scene: 'loop',
    fig: "加總陣列的迴圈",
  },
  {
    kicker: '4.6', title: "機器碼", sub: "指令格式",
    body: `      <p class="lede">每道 RISC-V 指令都是 32 位元，切成數個欄位。少數幾種固定的版面，也就是<b>格式</b>，涵蓋了所有指令。</p>
      <ul><li><b>R 型</b>（三個暫存器）：${fieldRow(M.fieldsR(M.ADD_W))}。這就是 ${c("add x5, x6, x7")} = ${c(M.hex(M.ADD_W))}。</li>
      <li><b>I 型</b>（一個暫存器和一個 12 位元常數；載入指令也是）：${fieldRow(M.fieldsI(M.ADDI.w))}，也就是 ${c("addi x5, x6, −12")} = ${c(M.hex(M.ADDI.w))}。常數用二補數表示。</li>
      <li><b>S 型</b>（儲存指令）：常數被拆開放在 rs2 前後，讓 rs1 和 rs2 保持在 R 型的位置：${c(`sw x9, ${M.SW.imm}(x10)`)} = ${c(M.hex(M.SW.w))}。</li></ul>
      <p><b>opcode</b>（最低 7 位元）決定格式和指令家族；<b>funct3</b> 和 <b>funct7</b> 在家族內挑出運算：${c('add')} 和 ${c('sub')} 只差一個 funct7 位元。B 型（分支）、U 型（${c('lui')}）和 J 型（${c('jal')}）也用同樣的方式重新排列常數。</p>
      <p>為什麼這麼講究？因為每種格式的暫存器欄位都在同一個位置，硬體不必等到弄清楚是哪道指令，就能開始讀暫存器；每個常數的符號位元也永遠是第 31 位元。規律就是速度。</p>`,
    cam: { target: [ST.encode + 0.2, 0.4, 0], az: 0, el: 6, dist: 48 }, lit: 'rtype', look: {}, scene: 'encode',
    fig: "三種格式",
  },
  {
    kicker: '4.7', title: "程序呼叫與堆疊", sub: "jal、ret 與暫存器的保存",
    body: `      <p class="lede">呼叫函式時，要跳到那個函式，之後再回來。${c("jal ra, square")} 做的是第一步：它把下一道指令的位址（PC + 4）存進 ${c('ra')}，然後跳過去。</p>
      <p>函式用 ${c("jalr x0, 0(ra)")} 返回，寫成 ${c('ret')}：跳到 ${c('ra')} 裡的位址。引數放在 ${c('a0')}–${c('a7')}，結果從 ${c('a0')} 傳回。圖中計算 ${M.ARG} 的平方：${c('a0')} 進去時是 ${M.ARG}，出來時是 ${M.RET}。</p>
      <p>呼叫其他函式的函式會蓋掉 ${c('ra')}，所以必須先把它存進記憶體的<b>堆疊</b>。堆疊從高位址往下長，${c('sp')} 指向堆疊頂端。函式用 ${c('sp')} 減去一個數（${M.FRAME} 位元組，讓 ${c('sp')} 保持是 16 的倍數）來建立一個<b>堆疊框</b>，存下必須保留的內容，並在返回前全部還原：</p>
      ${pre(M.CALL.map(c0 => c0[0]))}
      <p>（這個 ${c('square')} 沒有呼叫其他函式，所以這裡不需要保存 ${c('ra')}；之所以寫出來，是因為每個非葉函式都必須這麼做。）同一個堆疊框也存放被保存的 ${c('s')} 暫存器和區域變數。每次呼叫都有自己的堆疊框，所以遞迴自然就能運作。</p>`,
    cam: { target: [ST.call - 1.8, 0.6, 0], az: 0, el: 6, dist: 58 }, lit: 'stack', look: {}, scene: 'call',
    fig: "一次呼叫、一個堆疊框、一次返回",
  },
  {
    kicker: '4.8', title: "RISC 與 CISC", sub: "設計指令集的兩種方式",
    body: `      <p class="lede">RISC-V 是 <b>RISC</b>（精簡指令集電腦）：指令簡單、長度固定，運算只在暫存器上進行。多數個人電腦使用的 x86 則是 <b>CISC</b>（複雜指令集電腦）。</p>
      ${tbl(['', "RISC（RISC-V、Arm）", "CISC（x86）"], [["指令長度", `固定：${M.RV_LEN} 位元組`, `1 到 ${M.X86_MAX} 位元組`], ["記憶體運算元", "只有載入和儲存", "多數指令都能使用記憶體"], ['registers', "31 個通用暫存器加零暫存器", "16 個通用暫存器（x86-64）"], ['decoding', "簡單，可以平行", "必須找出每道指令在哪裡結束"]])}
      <p>圖中把四道 x86 指令首尾相接，每道的長度（位元組）為：${M.X86.map(([a, h]) => `${c(a)}: ${h.split(' ').length} (${c(h)})`).join(', ')}。解碼器要先算出這一道指令的長度，才知道下一道從哪裡開始。RISC-V 的字永遠每 4 位元組開始一個。</p>
      <p>CISC 出現在記憶體稀少、程式靠手寫的年代：程式碼緊湊，指令強大。今天的 x86 處理器會在內部把指令轉成簡單的類 RISC 運算，差別主要在解碼器。RISC-V 也有選用的壓縮擴充，提供 2 位元組的指令來讓程式碼更緊湊，但仍然只有兩種長度。</p>`,
    cam: { target: [ST.cisc, 0.6, 0], az: 0, el: 6, dist: 46 }, lit: 'x86bytes', look: {}, scene: 'cisc',
    fig: "固定長度與可變長度",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  csrc: { text: "高階語言中的一道敘述。", facts: () => [['C', M.C_LINE]] },
  asmline: { text: "編譯器的輸出：一道 RISC-V 指令。", facts: () => [['assembly', M.ASM_LINE]] },
  mcode: { text: "組譯器的輸出：一個 32 位元的字。", facts: () => [['hex', M.hex(M.ADD_W)]] },
  imem: { text: "指令是記憶體中的字，彼此相隔 4 位元組。", facts: s => { const k = M.fetchAt(at(s, 'fetch')).k; return [['address', M.FETCH[k][0]], ['word', M.hex(M.FETCH_W[k])]]; } },
  pc: { text: "PC 存放正在提取的指令的位址；它通常會加 4。", facts: s => [['PC', M.FETCH[M.fetchAt(at(s, 'fetch')).k][0]]] },
  cpu: { text: "提取、解碼、執行、更新 PC：永遠循環。", facts: s => [['executing', M.FETCH[M.fetchAt(at(s, 'fetch')).k][1]]] },
  rf32: { text: "32 個暫存器；x0 永遠是 0。名稱依呼叫慣例而定。", facts: s => { const r = M.ROLE[M.regsAt(at(s, 'regs')).k]; return [['group', r[0]], ['role', r[1]]]; } },
  arregs: { text: "指令讀取和寫入的暫存器。", facts: s => { const k = M.arithAt(at(s, 'arith')).k, R = M.ARITH_RUN.trace[k].R; return [['x5', R[5]], ['x6', R[6]], ['x7', R[7]], ['x28', R[28]]]; } },
  aralu: { text: "ALU 執行運算。", facts: s => [['instruction', M.ARITH[M.arithAt(at(s, 'arith')).k].line]] },
  dmem: { text: "陣列的字，彼此相隔 4 位元組（假設的值）。", facts: () => M.ARR.map((v, i) => [`A[${i}] 位於 ${h4(M.BASE + 4 * i)}`, v]) },
  base: { text: "載入或儲存會把一個常數位移量加到基底暫存器上。", facts: () => [["基底 x10", h4(M.BASE)], ["載入位移量", M.LW.imm], ["儲存位移量", M.SW.imm]] },
  addr: { text: "有效位址：基底 + 位移量。", facts: () => [['load', `${h4(M.BASE)} + ${M.LW.imm} = ${h4(M.LW_ADDR)}`], ['store', `${h4(M.BASE)} + ${M.SW.imm} = ${h4(M.BASE + M.SW.imm)}`]] },
  endian: { text: "小端序：最低有效位元組在最前面。", facts: () => M.BYTES_LE.map((b, i) => [h4(M.ENDIAN.at + i), b.toString(16).toUpperCase().padStart(2, '0')]) },
  loopregs: { text: "每道指令之後，迴圈中暫存器的值。", facts: s => { const R = M.loopAt(at(s, 'loop')).step.R; return [["i (t0)", R[5]], ["sum (t1)", R[6]]]; } },
  array4: { text: "被加總的陣列（假設的值）。", facts: () => [['values', M.ARR.join(', ')], ['sum', M.LOOP_SUM]] },
  rtype: { text: "R 型：funct7、rs2、rs1、funct3、rd、opcode。", facts: () => M.fieldsR(M.ADD_W).map(([n, w, v]) => [n, M.bits(v, w)]) },
  itype: { text: "I 型：一個 12 位元二補數常數取代 funct7 和 rs2。", facts: () => M.fieldsI(M.ADDI.w).map(([n, w, v]) => [n, M.bits(v, w)]) },
  stype: { text: "S 型：常數被拆開，讓 rs1 和 rs2 保持在原位。", facts: () => M.fieldsS(M.SW.w).map(([n, w, v]) => [n, M.bits(v, w)]) },
  stack: { text: "堆疊往下長；堆疊框存放被保存的暫存器和區域變數。", facts: s => { const c0 = M.callAt(at(s, 'call')); return [['sp', M.hex(c0.sp)], ["已保存 ra", c0.saved ? 'yes' : 'no']]; } },
  sp: { text: `sp 往下移 ${M.FRAME} 位元組來建立堆疊框，再往上移回來釋放它。`, facts: s => [['sp', M.hex(M.callAt(at(s, 'call')).sp)]] },
  callregs: { text: "ra 存放返回位址；a0 先存引數，再存結果。", facts: s => [['ra', M.hex(M.RA)], ['a0', M.callAt(at(s, 'call')).a0]] },
  rvbytes: { text: "RISC-V：每道指令都是 4 位元組，且對齊。", facts: () => [['length', `${M.RV_LEN} bytes`]] },
  x86bytes: { text: `x86：指令長度從 1 到 ${M.X86_MAX} 位元組。`, facts: () => M.X86.map(([a, h]) => [a, `${h.split(' ').length} B: ${h}`]) },
};
