// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number and truth table comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const b8 = x => x.toString(2).padStart(M.AW, '0').replace(/(\d{4})(\d{4})/, '$1 $2');
const sup = n => String(n).split('').map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d] ?? d).join('');
const ov = s => `<span style="text-decoration: overline">${s}</span>`;

export const PAGES = [
  {
    kicker: "第2章", title: "組合邏輯", sub: "輸出只取決於當下輸入的電路",
    body: `
      <p class="lede">第 1 章是在紙上把數字相加。處理器則用電路把它們相加,這些電路由少數幾種簡單的零件組成,稱為邏輯閘。</p>
      <p>圖中是一個<b>全加器</b>:五個閘把三個位元相加,也就是一欄的兩個位元和進來的進位,產生一個和位元與一個進位輸出。它逐一走過輸入的全部八種組合。紅色導線攜帶 1,灰色的攜帶 0。</p>
      ${tbl(['A', 'B', "Cin", "Cout", 'S'], M.FA_ROWS.map(r => [r.a, r.b, r.c, r.cout, r.s]))}
      <p>它的輸出只取決於此刻的輸入:它沒有記憶。這樣的電路稱為<b>組合</b>電路。本章從電晶體開始把它們建立起來:邏輯閘、布林代數、多工器、加法器,最後是 <b>ALU</b>,也就是處理器的算術核心。第 3 章再加入記憶。</p>`,
    cam: { target: [ST.fa0 - 0.4, 0.8, 0], az: 0, el: 6, dist: 46 }, lit: 'fa', look: {}, scene: 'fa0',
    fig: "一個全加器,每一列",
  },
  {
    kicker: '2.1', title: "當作開關的電晶體", sub: "CMOS:一個開關在上,一個開關在下",
    body: `
      <p class="lede">數位晶片中的電晶體被當作開關使用,由一條導線控制它的開與關。現代處理器有數十億個電晶體。</p>
      <p>晶片使用兩種電晶體,合稱 <b>CMOS</b>(互補式金屬氧化物半導體):</p>
      <ul><li><b>nMOS</b> 電晶體在閘極為 1 時導通;</li><li><b>pMOS</b> 電晶體在閘極為 0 時導通(符號上的小圓圈)。</li></ul>
      <p>最簡單的閘,反相器(NOT),各用一個。pMOS 把輸出接到電源,nMOS 接到接地,輸入同時驅動兩者。當 A 是 0,pMOS 導通,把 Y 往上拉到 1。當 A 是 1,nMOS 導通,把 Y 往下拉到 0。每次剛好只有一個導通,所以輸出永遠受到驅動,電源與接地之間幾乎沒有電流流過,這就是 CMOS 閒置時耗電極少的原因。</p>
      <p>同樣的想法可以建出每一種閘。NAND 把兩個 pMOS 並聯在輸出上方,兩個 nMOS 串聯在輸出下方:共 ${M.NAND_T} 個電晶體。AND 就是 NAND 後面接一個反相器,共 ${M.AND_T} 個電晶體,所以設計者習慣用 NAND 和 NOR 來思考。</p>`,
    cam: { target: [ST.cmos, 0, 0], az: 0, el: 4, dist: 42 }, lit: 'fets', look: {}, scene: 'cmos',
    fig: "CMOS 反相器",
  },
  {
    kicker: '2.2', title: "邏輯閘", sub: "六種函數及其真值表",
    body: `
      <p class="lede">閘接收位元並輸出一個位元。它的<b>真值表</b>列出每一種輸入組合的輸出:有 <i>n</i> 個輸入時,有 2${sup('n')} 列。</p>
      ${tbl(['A', 'B', 'AND', 'OR', 'XOR', 'NAND', 'NOR'], M.rows(2).map(([a, b]) => [a, b, ...M.GATES.slice(0, 5).map(g => g[1](a, b))]))}
      <ul>${M.GATES.map(([n, , d]) => `<li><b>${n}</b>:${d}時為 1。</li>`).join('')}</ul>
      <p>在布林記號中,AND 寫成乘積(<i>AB</i>),OR 寫成和(<i>A</i> + <i>B</i>),XOR 寫成 <i>A</i> ⊕ <i>B</i>,NOT 則用上橫線(${ov("<i>A</i>")})或撇號表示。</p>
      <p>光是 NAND 就能建出其他每一種閘:NOT A 就是 A NAND A,AND 是 NAND 再接 NOT,OR 是輸入反相後的 NAND(下一頁)。NOR 也一樣。有這種性質的閘稱為<b>通用閘</b>。</p>`,
    cam: { target: [ST.gates, 1.4, 0], az: 0, el: 6, dist: 48 }, lit: 'six', look: {}, scene: 'gates',
    fig: "六種閘,四列",
  },
  {
    kicker: '2.3', title: "布林代數", sub: "改寫電路的規則",
    body: `
      <p class="lede">布林代數讓你把電路改寫成更小或更快、但計算同一個函數的電路。</p>
      <p>大部分規則看起來像一般的代數:<i>A</i>·1 = <i>A</i>、<i>A</i> + 0 = <i>A</i>,以及 <i>A</i>(<i>B</i> + <i>C</i>) = <i>AB</i> + <i>AC</i>。有些則不然:<i>A</i> + <i>A</i> = <i>A</i>、<i>A</i> + 1 = 1、<i>A</i> + ${ov("<i>A</i>")} = 1、<i>A</i>${ov("<i>A</i>")} = 0,以及 <i>A</i> + <i>AB</i> = <i>A</i>。</p>
      <p>最有用的一對是<b>笛摩根定律</b>:</p>
      <p>${ov("<i>AB</i>")} = ${ov("<i>A</i>")} + ${ov("<i>B</i>")} &nbsp;&nbsp;且&nbsp;&nbsp; ${ov("<i>A</i> + <i>B</i>")} = ${ov("<i>A</i>")}·${ov("<i>B</i>")}</p>
      <p>用文字說:NAND 就是輸入反相的 OR,NOR 就是輸入反相的 AND。圖中以真值表唯一能用的方式來驗證第一個定律,也就是逐列檢查:</p>
      ${tbl(['A', 'B', 'NAND', "NOT A 或 NOT B"], M.DM_ROWS.map(r => [r.a, r.b, r.nand, r.orInv]))}
      <p>「推移小圓圈」是設計者使用它的方法:如果閘從 AND 改成 OR(或反過來),而且經過它的其他每條導線都被反相,反相器就可以穿過閘滑動。</p>`,
    cam: { target: [ST.demorgan + 0.4, 0.6, 0], az: 0, el: 6, dist: 44 }, lit: 'orinv', look: {}, scene: 'demorgan',
    fig: "兩個電路,一個函數",
  },
  {
    kicker: '2.4', title: "從真值表到電路", sub: "積之和",
    body: `
      <p class="lede">任何真值表都可以機械式地變成電路:輸出為 1 的每一列用一個 AND,再用一個 OR 把它們合起來。</p>
      <p>圖中的函數是<b>多數</b>:A、B、C 中至少有兩個是 1 時,Y 為 1。它在 ${M.MINTERMS.length} 列上是 1:</p>
      ${tbl(['A', 'B', 'C', 'Y'], M.MAJ_ROWS.map(r => [r.a, r.b, r.c, r.y]))}
      <p>這些列各是一個乘積(一個<b>最小項</b>):${ov("<i>A</i>")}<i>BC</i>、<i>A</i>${ov("<i>B</i>")}<i>C</i>、<i>AB</i>${ov("<i>C</i>")}、<i>ABC</i>。它們的 OR 就是<b>積之和</b>,正確但很大:四個 3 輸入的 AND 和一個 OR。</p>
      <p>化簡。<i>ABC</i> 可以和其他每一項合併:${ov("<i>A</i>")}<i>BC</i> + <i>ABC</i> = <i>BC</i>(${ov("<i>A</i>")} + <i>A</i>) = <i>BC</i>,<i>AC</i> 和 <i>AB</i> 也一樣(規則 <i>X</i> + <i>X</i> = <i>X</i> 讓 <i>ABC</i> 可以用三次)。結果就是圖中的電路:</p>
      <p><b>Y = <i>AB</i> + <i>AC</i> + <i>BC</i></b></p>
      <p><b>卡諾圖</b>能用眼睛做同樣的分組,最多大約四個輸入;設計工具則用演算法處理數千個輸入。全加器的進位輸出就是這個多數函數。</p>`,
    cam: { target: [ST.sop - 0.4, 0.6, 0], az: 0, el: 6, dist: 57 }, lit: 'sopc', look: {}, scene: 'sop',
    fig: "三個的多數",
  },
  {
    kicker: '2.5', title: "多工器與解碼器", sub: "選擇與選取",
    body: `
      <p class="lede">處理器充滿了選擇:讀哪個暫存器、寫回哪個值、下一個位址是什麼。做選擇的零件就是<b>多工器</b>。</p>
      <p>2 對 1 多工器(<b>mux</b>)有兩個資料輸入 D0 和 D1,以及一個選擇輸入 S。當 S 是 0,輸出是 D0;當 S 是 1,輸出是 D1:</p>
      <p>Y = ${ov("<i>S</i>")}·D0 + <i>S</i>·D1</p>
      <p>每個 AND 只在選擇輸入允許時,才讓它的資料輸入通過,而 OR 取通過的那一個。有 2${sup('k')} 個輸入的多工器需要 <i>k</i> 個選擇位元。更寬的資料只是重複這個電路:32 位元的 2 對 1 多工器就是 32 個共用同一個 S 的多工器。</p>
      <p><b>解碼器</b>做相反的工作:<i>n</i> 個輸入位元恰好啟動 2${sup('n')} 個輸出中的一個。給 2 對 4 解碼器 ${c('10')},會升起輸出 ${M.DEC(1, 0).indexOf(1)}。解碼器用來選擇暫存器檔案中的暫存器,或記憶體中的一列。</p>
      ${tbl(['A1', 'A0', 'Y0', 'Y1', 'Y2', 'Y3'], M.rows(2).map(([a1, a0]) => [a1, a0, ...M.DEC(a1, a0)]))}`,
    cam: { target: [ST.mux + 1.6, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'muxg', look: {}, scene: 'mux',
    fig: "2 對 1 多工器",
  },
  {
    kicker: '2.6', title: "加法器", sub: "半加器與全加器",
    body: `
      <p class="lede">把兩個位元相加,得到一個 2 位元的答案:1 + 1 = ${c('10')}。它的低位元是 A XOR B,高位元是 A AND B。</p>
      ${tbl(['A', 'B', "C(進位)", "S(和)"], M.HA_ROWS.map(r => [r.a, r.b, r.c, r.s]))}
      <p>這就是<b>半加器</b>:一個 XOR 和一個 AND。它之所以叫「半」,是因為沒有進位輸入,所以只能加最右邊那一欄。</p>
      <p>其他每一欄都有三個位元要加。本章第一頁的<b>全加器</b>就是兩個半加器加一個 OR:</p>
      <p>S = <i>A</i> ⊕ <i>B</i> ⊕ C<sub>in</sub> &nbsp;&nbsp; C<sub>out</sub> = <i>AB</i> + C<sub>in</sub>(<i>A</i> ⊕ <i>B</i>)</p>
      <p>用文字讀這個進位:一欄會進位輸出,如果它自己<b>產生</b>進位(<i>AB</i>:兩個位元都是 1),或者它<b>傳遞</b>進來的進位(剛好一個位元是 1,而且 C<sub>in</sub> 是 1)。這兩個概念,產生與傳遞,是更快的加法器的基礎。</p>`,
    cam: { target: [ST.half - 0.4, 0.6, 0], az: 0, el: 6, dist: 34 }, lit: 'ha', look: {}, scene: 'half',
    fig: "半加器",
  },
  {
    kicker: '2.7', title: "漣波進位加法器", sub: "每個位元一個全加器,以及等待",
    body: `
      <p class="lede">要把 <i>n</i> 位元的數相加,就把 <i>n</i> 個全加器並排放,並把每個進位輸出接到下一個進位輸入。</p>
      <p>圖中用 ${M.RW} 個全加器把 ${M.RA} + ${M.RB}(${c(M.RA.toString(2).padStart(4, '0'))} + ${c(M.RB.toString(2).padStart(4, '0'))})相加。位元 0 在右邊,進位輸入為 0。答案 ${M.RSUM} 需要第五個位元:最後一級的進位輸出。</p>
      <p>麻煩在時間。位元 3 要等它的進位輸入穩定後,才能知道它的和,而那要等位元 2,位元 2 又要等位元 1。進位<b>漣漪般</b>穿過每一級。如果一級從進位輸入到進位輸出要 ${M.T_FA} ps(假設),${M.W32} 位元的漣波加法器可能要 ${M.W32} × ${M.T_FA} = ${M.T32} ps,也就是 ${M.T32 / 1000} ns。以每個時脈週期做一次加法來算,光這一點就會把時脈限制在約 ${(1000 / M.T32).toFixed(2)} GHz。</p>
      <p>更快的加法器把進位平行算出來。<b>先行進位</b>加法器根據整組位元的產生與傳遞訊號,一次判斷進位是否離開這一組。前綴加法器把延遲降到隨 log₂ <i>n</i> 而不是 <i>n</i> 增長,代價是更多的閘。減法不需要新的加法器:A − B = A + ${ov('B')} + 1,也就是把 B 反相,並把進位輸入設為 1(第 1 章的 2 的補數)。</p>`,
    cam: { target: [ST.ripple, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'carrychain', look: {}, scene: 'ripple',
    fig: "4 位元漣波進位加法器",
  },
  {
    kicker: '2.8', title: "ALU", sub: "一個方塊,多種運算",
    body: `
      <p class="lede"><b>算術邏輯單元</b>計算指令要求的任何運算:加、減、AND、OR、比較。它就是一個加法器加上一些閘,再由一個多工器選擇結果。</p>
      <p>少數幾個控制位元決定運算。在 RISC-V 常見的教科書設計(Harris 與 Harris)中,用三個位元來決定:</p>
      ${tbl(["ALU 控制", 'operation', `A = ${M.AA}, B = ${M.AB}`], M.OPS.map(([n, f, code]) => [c(code), n, `${b8(f(M.AA, M.AB))} = ${f(M.AA, M.AB)}`]))}
      <p>減法重複使用加法器:把 B 反相,並把進位輸入設為 1,得到 ${M.AA} + ${b8((~M.AB) & 255)} + 1 = ${M.SUBX}(8 位元)。<b>小於則設定</b>(slt)在 A &lt; B 時輸出 1,否則輸出 0;它是由 A − B 的符號算出的(並針對溢位修正)。</p>
      <p>ALU 也會回報<b>零旗標</b>,當結果的每個位元都是 0 時為 1。像「如果 A 等於 B」這樣的分支,會先相減再檢查零旗標;第 5 章把它接到程式計數器。</p>`,
    cam: { target: [ST.alu, 0.6, 0], az: 0, el: 6, dist: 44 }, lit: 'alu', look: {}, scene: 'alu',
    fig: "ALU,五種運算",
  },
  {
    kicker: '2.9', title: "傳遞延遲", sub: "關鍵路徑決定速度",
    body: `
      <p class="lede">閘不會立刻回應。它的<b>傳遞延遲</b>是從輸入改變到輸出穩定的時間,在現代晶片中是幾十皮秒。</p>
      <p>電路的延遲,就是從任何輸入到任何輸出之中最慢那條路徑的延遲,也就是<b>關鍵路徑</b>。假設各閘的延遲如下:</p>
      ${tbl(['gate', 'delay'], [['XOR', `${M.D.xor} ps`], ['AND', `${M.D.and} ps`], ['OR', `${M.D.or} ps`]])}
      <p>通過全加器的各條路徑是:</p>
      ${tbl(['path', 'delay'], M.PATHS.map(p => [p[0], `${M.pathDelay(p)} ps`]))}
      <p>關鍵路徑是 <b>${M.CRIT[0]}</b>,${M.pathDelay(M.CRIT)} ps。和比較早準備好,但在輸入改變後 ${M.pathDelay(M.CRIT)} ps 之前,沒有任何輸出可以信任。</p>
      <p>時脈速度就是從這裡來的。第 3 章把暫存器放在一塊邏輯的前後;時脈的速度不能快過它們之間最慢路徑穩定下來的時間。設計者用更快的結構(先行加法器)、串聯更少的閘,或把工作分成幾級來縮短關鍵路徑,這就是管線化(第 6 章)。</p>`,
    cam: { target: [ST.delay - 0.4, 0.6, 0], az: 0, el: 6, dist: 46 }, lit: 'fadelay', look: {}, scene: 'delay',
    fig: "關鍵路徑",
  },
];

const at = (s, k) => M.T(s, k);
const faRow = s => M.FA_ROWS[M.rowAt(at(s, 'fa0'), M.RUN.fa0, 3)];
export const PLATES = {
  fa: { text: "全加器:S = A ⊕ B ⊕ Cin,Cout = AB + Cin(A ⊕ B)。", facts: s => { const r = faRow(s); return [['inputs', `${r.a} ${r.b} ${r.c}`], ["Cout S", `${r.cout} ${r.s}`]]; } },
  rails: { text: "電源電壓是邏輯 1,接地是邏輯 0。", facts: () => [['1', 'VDD'], ['0', 'ground']] },
  fets: { text: "pMOS 在閘極為 0 時導通;nMOS 在閘極為 1 時導通。每次剛好只有一個導通。", facts: s => { const a = M.cmosAt(at(s, 'cmos')).a; return [['pMOS', a ? 'off' : 'on'], ['nMOS', a ? 'on' : 'off']]; } },
  outnode: { text: "輸出接到電源或接地,絕不同時接到兩者。", facts: s => [['Y', 1 - M.cmosAt(at(s, 'cmos')).a]] },
  input: { text: "輸入同時驅動兩個閘極。", facts: s => [['A', M.cmosAt(at(s, 'cmos')).a]] },
  six: { text: "六種基本閘,全都給同樣的輸入。", facts: s => { const [a, b] = M.rows(2)[M.rowAt(at(s, 'gates'), M.RUN.gates, 2)]; return M.GATES.map(([n, f]) => [n, n === 'NOT' ? f(a) : f(a, b)]); } },
  nand1: { text: "NAND:只有兩個輸入都是 1 時才是 0。", facts: () => M.DM_ROWS.map(r => [`${r.a} ${r.b}`, r.nand]) },
  orinv: { text: "把每個輸入反相,再做 OR:得到和 NAND 相同的真值表(笛摩根定律)。", facts: () => M.DM_ROWS.map(r => [`${r.a} ${r.b}`, r.orInv]) },
  ttable: { text: "多數:兩個或更多輸入是 1 時為 1。", facts: () => [["Y = 1 的列", M.MINTERMS.length], ['of', 8]] },
  sopc: { text: "Y = AB + AC + BC:三個 AND,再接 OR。", facts: s => { const r = M.MAJ_ROWS[M.rowAt(at(s, 'sop'), M.RUN.sop, 3)]; return [["A B C", `${r.a} ${r.b} ${r.c}`], ['Y', r.y]]; } },
  muxg: { text: "Y = S̄·D0 + S·D1。", facts: s => { const r = M.MUX_ROWS[M.rowAt(at(s, 'mux'), M.RUN.mux, 3)]; return [['S', r.s], ["D0, D1", `${r.d0}, ${r.d1}`], ['Y', r.y]]; } },
  muxsym: { text: "多工器的符號:輸入在寬的那一邊,選擇在斜邊上。", facts: () => [['inputs', "2ᵏ 個資料,k 個選擇"]] },
  ha: { text: "半加器:S = A ⊕ B,C = AB。", facts: s => { const r = M.HA_ROWS[M.rowAt(at(s, 'half'), M.RUN.half, 2)]; return [["A + B", `${r.a} + ${r.b}`], ["C S", `${r.c} ${r.s}`]]; } },
  chain: { text: `${M.RW} 個全加器,位元 0 在右邊。`, facts: () => [['A', M.RA.toString(2).padStart(4, '0')], ['B', M.RB.toString(2).padStart(4, '0')]] },
  carrychain: { text: `進位通過每一級:每級 ${M.T_FA} ps(假設)。`, facts: s => [["已穩定的級數", Math.min(M.rippleAt(at(s, 'ripple')).k, M.RW)], ["32 位元的最壞情況", `${M.T32} ps`]] },
  sums: { text: "每個和位元要等它的進位輸入到達後,才成為最終結果。", facts: () => [['sum', `${M.RIP.c[M.RW]}${[...M.RIP.s].reverse().join('')} = ${M.RSUM}`]] },
  alu: { text: "ALU:一個加法器、邏輯閘,以及一個選擇結果的多工器。", facts: s => { const o = M.OPS[M.aluAt(at(s, 'alu')).k]; return [['operation', o[0]], ['result', o[1](M.AA, M.AB)]]; } },
  operands: { text: "兩個 8 位元運算元。", facts: () => [['A', b8(M.AA)], ['B', b8(M.AB)]] },
  aluout: { text: "結果,以及零旗標(結果為 0 時為 1)。", facts: s => { const r = M.OPS[M.aluAt(at(s, 'alu')).k][1](M.AA, M.AB); return [['result', r], ['zero', +(r === 0)]]; } },
  aluctl: { text: "來自指令的控制位元選擇運算。", facts: () => M.OPS.map(([n, , code]) => [code, n]) },
  fadelay: { text: "從輸入到輸出的每一條路徑;最慢的是關鍵路徑。", facts: s => { const p = M.PATHS[M.delayAt(at(s, 'delay')).k]; return [['path', p[0]], ['delay', `${M.pathDelay(p)} ps`], ['critical', `${M.pathDelay(M.CRIT)} ps`]]; } },
};
