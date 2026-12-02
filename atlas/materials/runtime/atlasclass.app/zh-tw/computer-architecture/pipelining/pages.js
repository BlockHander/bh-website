// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const big = n => n.toLocaleString('en-US');
// a diagram scene: its grid spans x0 .. x0 + cols × CW, with the instruction names to its left
const DCAM = (x, y = 0.6, dist = 52) => ({ target: [x - 2.2, y, 0], az: 0, el: 4, dist });

export const PAGES = [
  {
    kicker: "第 6 章", title: "管線化", sub: "讓指令重疊執行",
    body: `      <p class="lede">洗衣店有洗衣機、烘乾機和摺衣桌。一次只處理一批衣服，從頭做到尾，你在烘乾和摺衣時，洗衣機就閒著。第一批一移到烘乾機，就開始洗下一批，每台機器就都不會閒著。</p>
      <p>第 5 章的單週期處理器一次只做一道指令。資料記憶體在處理載入指令時，指令記憶體、暫存器檔案和 ALU 都閒著。</p>
      <p><b>管線化</b>處理器把資料路徑切成五級，每兩級之間放一個暫存器，每個週期啟動一道新指令。每道指令仍然要經過每一級，但同時有五道指令在進行，每一級一道，就像那些洗衣批次一樣。</p>
      <p>每道指令花的時間和以前一樣長（其實還略長一點）。改善的是<b>吞吐量</b>：每秒能完成多少道指令。</p>`,
    cam: { target: [ST.pipe0, -0.6, 0], az: 0, el: 6, dist: 56 }, lit: 'line', look: {}, scene: 'pipe0',
    fig: "指令的生產線",
  },
  {
    kicker: '6.1', title: "五個階段", sub: "以及它們允許的時脈",
    body: `      <p class="lede">經典的 RISC 管線把每道指令分成五個步驟，每一步都是第 5 章資料路徑的一個切片。</p>
      ${tbl(['stage', "作用", 'delay'], M.STAGES.map(s => [s, M.SNAME[s], `${M.SD[s]} ps`]))}
      <p>這些延遲使用和第 5 章相同的假設元件時間。各級之間的管線暫存器把每道指令的值保留給下一級，每一個要花時脈到輸出時間加上設定時間：${M.DL.pcq} + ${M.DL.setup} = ${M.REG} ps。</p>
      <p>時脈必須容得下<b>最慢的一級</b>：T<sub>c</sub> = ${Math.max(...M.STAGES.map(s => M.SD[s]))} + ${M.REG} = <b>${M.TC_P} ps</b>，而單週期設計是 ${M.TC_SC} ps。所以管線完成指令的速度是 ${M.SPEED_IDEAL} 倍，而不是 5 倍：各級的時間不相等（快的要等），而且暫存器還增加額外負擔。</p>
      <p>現在一道指令從提取到寫回要花 5 × ${M.TC_P} = ${M.LAT_P} ps，比 ${M.TC_SC} ps 長。管線化是用延遲換吞吐量。</p>`,
    cam: { target: [ST.stages - 2.0, 1.0, 0], az: 0, el: 4, dist: 52 }, lit: 'stagebars', look: {}, scene: 'stages',
    fig: "五個更短的週期",
  },
  {
    kicker: '6.2', title: "管線圖", sub: "k + n − 1 個週期",
    body: `      <p class="lede"><b>管線圖</b>每道指令畫一列，每個時脈週期畫一欄。每道指令比前一道晚一個週期進入，所以它那一列向右移一欄。</p>
      <p>讀一欄，就能看到處理器在那個週期做什麼：在第 5 個週期，第一道指令在寫回，第五道指令正在被提取。第一道指令在第 5 個週期完成；之後每個週期完成一道。</p>
      <p>有 <i>k</i> 級時，<i>n</i> 道指令需要 <b><i>k</i> + <i>n</i> − 1</b> 個週期：<i>k</i> 個週期填滿管線，之後每道剩下的指令一個週期。這裡是 ${M.STAGES.length} + ${M.DIAG.length} − 1 = ${M.DIAG_CYCLES}。</p>
      <p>${big(M.N_BIG)} 道指令：${big(M.CYC_BIG)} 個週期 × ${M.TC_P} ps = ${M.NS_P} ns，而單週期是 ${big(M.N_BIG)} × ${M.TC_SC} ps = ${M.NS_SC} ns，加速比為 ${M.SPEED_BIG}。程式夠長時，填滿的時間就不重要了，CPI 趨近 1。</p>`,
    cam: DCAM(ST.diagram + 2.5, 0.0, 56), lit: 'd_diagram', look: {}, scene: 'diagram',
    fig: "每道指令一列",
  },
  {
    kicker: '6.3', title: "資料危障", sub: "需要的值還沒寫入",
    body: `      <p class="lede">這張圖假設每道指令彼此獨立。真實的程式碼不是這樣：</p>
      <p>${c(M.HAZ[0].asm)}<br>${c(M.HAZ[1].asm)}</p>
      <p>${c('sub')} 需要 ${c('add')} 算出的 ${c('x5')}。但 ${c('add')} 要到 WB（第 5 個週期）才把 ${c('x5')} 寫進暫存器檔案，而 ${c('sub')} 會在 ID（第 3 個週期）讀它。這時讀到的是舊值。這叫<b>寫後讀（RAW）危障</b>。</p>
      <p>最簡單的解法是<b>暫停</b>：讓 ${c('sub')} 停在 ID，直到值被寫入。暫存器檔案在一個週期的前半寫入，後半讀取，所以 ${c('sub')} 可以在第 5 個週期讀取，也就是 ${c('add')} 寫入的同一個週期。這要浪費 ${M.HAZ_STALLS} 個週期，而相依的指令到處都是。</p>`,
    cam: DCAM(ST.hazard + 0.5, 0.6, 50), lit: 'd_hazard', look: {}, scene: 'hazard',
    fig: "sub 等待 add",
  },
  {
    kicker: '6.4', title: "轉送", sub: "在寫回之前就使用結果",
    body: `      <p class="lede">${c('sub')} 需要的值遠在 WB 之前就已存在：ALU 在第 3 個週期結束時算出它，它就放在 EX 之後的管線暫存器中。</p>
      <p><b>轉送</b>（或稱旁路）加了幾條線，把 EX 之後和 MEM 之後的管線暫存器接回 ALU 的輸入，並用多工器來選擇。<b>危障偵測單元</b>會比較暫存器編號：如果 EX 中的指令要讀的暫存器，是前面一或兩道指令即將寫入的，它就選擇轉送來的值，而不是暫存器檔案中過時的值。</p>
      <p>圖中，${c('sub')} 直接從 ${c('add')} 的 EX 級取得 ${c('x5')}（紅色），而落後兩道的 ${c('or')} 則從 MEM 級取得（藍色）。沒有暫停：這三道仍然每個週期完成一道。</p>`,
    cam: DCAM(ST.forward + 0.5, 0.8, 50), lit: 'd_forward', look: {}, scene: 'forward',
    fig: "往前送的值",
  },
  {
    kicker: '6.5', title: "載入使用危障", sub: "轉送也消除不了的那一次暫停",
    body: `      <p class="lede">載入指令不一樣。它的值是在 MEM 結束時從資料記憶體出來，而不是在 EX：</p>
      <p>${c(M.LU[0].asm)}<br>${c(M.LU[1].asm)}</p>
      <p>${c('add')} 在它的 EX 開頭（第 4 個週期）就需要 ${c('x5')}，但載入指令要到第 4 個週期結束才拿到它。沒有任何線路能把值及時送回去。危障偵測單元必須讓 ${c('add')} 暫停<b>一個週期</b>（一個<b>氣泡</b>代替它沿著管線往下走），然後再從 MEM 級轉送。</p>
      <p>編譯器會用<b>排程</b>來幫忙：它把一道獨立的指令移到載入指令和使用它的指令之間，這個空位就能做有用的事，而不是暫停。</p>`,
    cam: DCAM(ST.loaduse + 0.0, 0.6, 50), lit: 'd_loaduse', look: {}, scene: 'loaduse',
    fig: "一個氣泡",
  },
  {
    kicker: '6.6', title: "控制危障", sub: "下一道是哪一道指令？",
    body: `      <p class="lede">管線每個週期提取一道新指令，但在分支之後它不知道該提取哪一道：分支要到 EX 才決定。</p>
      <p>最簡單的策略是<b>預測不跳轉</b>：照順序繼續提取後面的指令。如果分支沒有跳轉，就沒有損失。如果分支跳轉了，跟在它後面提取的兩道指令就是錯的；它們會被<b>清除</b>（在寫入任何東西之前變成氣泡），然後從目標位址重新開始提取。</p>
      <p>所以在這裡，一次跳轉的分支要花 ${M.BR_PENALTY} 個週期。把分支的判斷提前（到 ID），可以降到 1 個週期，代價是 ID 要多一些硬體。更深的管線判斷得更晚，損失更多：Intel 的 Pentium 4 有 20 級的管線，後來增加到 31 級。</p>
      <p>分支大約佔六、七道指令中的一道，這些損失的週期會累積起來，所以處理器會設法猜得比「不跳轉」更準。</p>`,
    cam: DCAM(ST.branch + 1.4, 1.2, 52), lit: 'd_branch', look: {}, scene: 'branch',
    fig: "清除兩道指令",
  },
  {
    kicker: '6.7', title: "分支預測", sub: "從歷史紀錄來猜",
    body: `      <p class="lede"><b>動態分支預測器</b>用一個以分支位址為索引的小表，記住每個分支以前的行為。</p>
      <p><b>1 位元</b>預測器就猜分支上一次做了什麼。以一個執行 ${M.LOOP_N} 次的迴圈為例：它的分支跳轉 ${M.LOOP_N - 1} 次，然後不跳轉 1 次來離開迴圈。1 位元預測器在離開時猜錯，下次迴圈再開始時又猜錯一次，因為它上次看到的是「不跳轉」：${M.LOOP_N} 次中錯 ${M.MISS1} 次，正確率 ${M.ACC1 * 100}%。</p>
      <p><b>2 位元</b>預測器是一個有四種狀態的飽和計數器。跳轉讓它往上，不跳轉讓它往下；在上面兩個狀態它預測跳轉。它要連續猜錯兩次才會改變想法，所以唯一的那次離開只會讓它變弱：${M.LOOP_N} 次中錯 ${M.MISS2} 次，正確率 ${M.ACC2 * 100}%。</p>
      <p>現代的預測器結合許多分支的歷史紀錄，在一般的程式碼上，正確率遠高於 95%。</p>`,
    cam: { target: [ST.predict - 0.6, 0.2, 0], az: 0, el: 4, dist: 46 }, lit: 'counter', look: {}, scene: 'predict',
    fig: "猜錯次數：1 位元對 2 位元",
  },
  {
    kicker: '6.8', title: "有暫停時的 CPI", sub: "真正的加速比",
    body: `      <p class="lede">每次暫停和清除都會增加週期，所以真實管線的 CPI 會比 1 略高。以一個假設的程式為例：</p>
      ${tbl(['', 'share', 'cost'], [["載入後緊接著使用", `${M.MIX.loads * 100}% × ${M.MIX.loadUse * 100}%`, "1 個週期"], ["預測錯誤的分支", `${M.MIX.branches * 100}% × ${M.MIX.mispredict * 100}%`, `${M.BR_PENALTY} cycles`]])}
      <p>CPI = 1 + ${M.MIX.loads} × ${M.MIX.loadUse} × 1 + ${M.MIX.branches} × ${M.MIX.mispredict} × ${M.BR_PENALTY} = 1 + ${M.CPI_LU} + ${M.CPI_BR} = <b>${M.CPI_P}</b>。</p>
      <p>依據鐵律，每道指令的時間 = CPI × T<sub>c</sub> = ${M.CPI_P} × ${M.TC_P} = ${M.PS_P} ps，而單週期是 ${M.TC_SC} ps：快了 <b>${M.SPEED_REAL} 倍</b>。危障吃掉了理想的 ${M.SPEED_IDEAL} 倍中的一部分，但管線化仍然大幅領先，這就是每個現代處理器都採用管線化的原因。</p>`,
    cam: { target: [ST.cpi - 1.0, 0.4, 0], az: 0, el: 4, dist: 46 }, lit: 'cpibar', look: {}, scene: 'cpi',
    fig: "週期都花到哪裡去了",
  },
  {
    kicker: '6.9', title: "超越簡單管線", sub: "超純量與亂序執行",
    body: `      <p class="lede">管線每個週期最多完成一道指令。想要更快，處理器就一次啟動好幾道。</p>
      <p><b>超純量</b>處理器有好幾份資料路徑。圖中的雙寬處理器每個週期提取、解碼並執行兩道指令：${M.WIDE_N} 道獨立的指令用 ${M.WIDE_CYCLES} 個週期，穩定狀態下每個週期 ${M.WIDE_IPC} 道指令（IPC），也就是 CPI 為 1/${M.WIDE_IPC}。今天的高階核心寬度是四到八或更多。</p>
      <p>寬度只有在有獨立指令可用時才有幫助。<b>亂序執行</b>處理器會往前看一個即將到來的指令視窗，只要輸入準備好就啟動，而不是依程式順序等待。<b>暫存器更名</b>消除因重複使用暫存器名稱而產生的假相依，重排緩衝區則依程式順序提交結果，所以程式察覺不到差別。</p>
      <p>配合分支預測，一個核心就能讓數百道指令同時進行。</p>`,
    cam: DCAM(ST.wide + 1.5, 0.2, 56), lit: 'd_wide', look: {}, scene: 'wide',
    fig: "每個週期兩道指令",
  },
];

const at = (s, k) => M.T(s, k);
const cyc = (s, key, n) => M.cycleAt(at(s, key), key, n);
export const PLATES = {
  line: { text: "五級管線：每個週期進入一道指令。", facts: () => M.STAGES.map(s => [s, M.SNAME[s]]) },
  single: { text: "單週期：每道指令都要等最慢的那一道。", facts: () => [['cycle', `${M.TC_SC} ps`], ['CPI', 1]] },
  stagebars: { text: "每一級分到一個時脈週期；快的要等。", facts: () => [...M.STAGES.map(s => [s, `${M.SD[s]} ps`]), ['register', `${M.REG} ps`], ["Tc", `${M.TC_P} ps`]] },
  d_diagram: { text: "五級管線中的五道指令。", facts: s => [['cycle', cyc(s, 'diagram', M.DIAG_CYCLES)], ['total', `${M.DIAG_CYCLES} cycles`]] },
  d_hazard: { text: "沒有轉送時，sub 停在 ID，直到 add 寫入 x5。", facts: () => [['stalls', M.HAZ_STALLS], ["x5 已寫入", "第 5 個週期"]] },
  d_forward: { text: "轉送：結果從管線暫存器直接送到 ALU。", facts: () => [['stalls', 0], ["送給 sub", "來自 EX"], ["送給 or", "來自 MEM"]] },
  d_loaduse: { text: "載入的值要到 MEM 之後才準備好：一個氣泡。", facts: () => [['stalls', 1]] },
  d_branch: { text: "跳轉的分支會清除跟在它後面提取的指令。", facts: () => [["決定於", 'EX'], ['penalty', `${M.BR_PENALTY} cycles`]] },
  trace: { text: "迴圈分支的結果，以及各預測器猜錯的次數（紅色）。", facts: () => [['1-bit', `正確率 ${M.ACC1 * 100}%`], ['2-bit', `正確率 ${M.ACC2 * 100}%`]] },
  counter: { text: "2 位元飽和計數器。", facts: s => { const k = M.predictAt(at(s, 'predict')).k, x = M.P2[k]; return [['branch', k + 1], ['state', M.STATE2[x.st]], ['predicts', x.p ? 'taken' : "不跳轉"], ['actual', x.y ? 'taken' : "不跳轉"]]; } },
  cpibar: { text: "CPI：每道一個週期，再加上暫停和清除。", facts: () => [['load-use', M.CPI_LU], ['branches', M.CPI_BR], ['CPI', M.CPI_P]] },
  timebar: { text: "依據鐵律算出的每道指令時間。", facts: () => [['single-cycle', `${M.TC_SC} ps`], ['pipelined', `${M.PS_P} ps`], ['speedup', `${M.SPEED_REAL}×`]] },
  d_wide: { text: "雙寬超純量：每一級兩道指令。", facts: s => [['cycle', cyc(s, 'wide', M.WIDE_CYCLES)], ['IPC', M.WIDE_IPC]] },
};
