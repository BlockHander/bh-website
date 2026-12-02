// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const minus = x => String(x).replace('-', '−');
const sup = n => String(n).split('').map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d] ?? d).join('');
const big = n => n.toLocaleString('en-US');
const A = M.ADD, W = M.WRAP, O = M.SOVF;

export const PAGES = [
  {
    kicker: "第 1 章", title: "位元與數字", sub: "由開關組成的機器如何存放數字",
    body: `
      <p class="lede">電腦內部只有開關,每個開關不是開就是關。從一首歌到一份試算表,它儲存的一切,都用這兩種狀態寫成。</p>
      <p>一個開關存放一個<b>位元</b>,也就是 0 或 1。八個位元組成一個<b>位元組</b>,一個位元組有 2${sup(M.N)} = ${M.SPAN} 種可能的樣式。圖中放的是其中一種:${c(M.bin(M.BYTE))}。</p>
      <p>它代表什麼?位元本身並沒有說。當作無號整數來讀,它是 ${M.BYTE}。當作文字來讀,ASCII 把 ${M.BYTE} 對應到字母 ${c(`'${M.BYTE_CHAR}'`)}。寫給人看,它是 ${c(M.hex(M.BYTE))}。意義來自使用這些位元的指令,而不是位元本身。</p>
      <p>本章談的是存放數字的各種樣式:正整數、負整數與分數。每種格式的位元數都是固定的,而意外就出在這個限制上:會繞回的總和、變成負數的正數,以及無法精確儲存的小數。</p>`,
    cam: { target: [ST.byte, 1.4, 0], az: 0, el: 8, dist: 56 }, lit: 'readings', look: {}, scene: 'byte',
    fig: "一個位元組，三種讀法",
  },
  {
    kicker: '1.1', title: "二進位位值", sub: "每一位的值是它右邊那一位的兩倍",
    body: `
      <p class="lede">十進位各位的值是 1、10、100。二進位各位的值是 1、2、4、8,依此類推:每一位是它右邊那一位的 2 倍。</p>
      <p>在 8 位元的數中,各位的值是 ${M.WEIGHTS.join(', ')}。最左邊的是<b>最高有效位元</b>,最右邊的是<b>最低有效位元</b>。數值就是位元為 1 的那些權重的總和:</p>
      <p>${c(M.bin(M.PLACE))} = ${M.PLACE_TERMS.join(' + ')} = <b>${M.PLACE}</b></p>
      <p>圖中由左到右讀取位元,並把每個權重加到累計的總和上。</p>
      <p><b>十進位轉二進位。</b>一再除以 2;把餘數由最後一個讀到第一個,就是各個位元:</p>
      ${tbl(['number', '÷ 2', 'remainder'], M.DIVS.map(([x, q, r]) => [x, q, r]))}
      <p>由下往上讀:${c(M.DIVS.map(d => d[2]).reverse().join(''))}。有 <i>n</i> 個位元時,最大的無號數是 2${sup('n')} − 1:8 位元是 ${M.SPAN - 1},16 位元是 ${big(2 ** 16 - 1)},32 位元是 ${big(2 ** 32 - 1)}。</p>`,
    cam: { target: [ST.place, 1.4, 0], az: 0, el: 8, dist: 45 }, lit: 'sum', look: {}, scene: 'place',
    fig: "把權重加起來",
  },
  {
    kicker: '1.2', title: "十六進位", sub: "四個位元一位數",
    body: `
      <p class="lede">很長的一排位元很難讀,也容易抄錯。十六進位(以 16 為底)把它們四個一組來寫。</p>
      <p>四個位元(一個<b>半位元組</b>)有 16 種樣式,剛好對應 16 個十六進位數字:0–9,然後 A、B、C、D、E、F 代表 10 到 15。所以每個十六進位數字代表一個半位元組,而一個位元組一定是兩個十六進位數字。</p>
      <p>把 ${c(M.bin(M.PLACE))} 拆成 ${c(M.bitsOf(M.NIBBLES[0], 4).join(''))} 和 ${c(M.bitsOf(M.NIBBLES[1], 4).join(''))}:${M.NIBBLES[0]} 是 ${c(M.HEX_DIGIT(M.NIBBLES[0]))},${M.NIBBLES[1]} 是 ${c(M.HEX_DIGIT(M.NIBBLES[1]))},所以這個位元組是 ${c(M.hex(M.PLACE))}。檢查:${M.NIBBLES[0]} × 16 + ${M.NIBBLES[1]} = ${M.PLACE}。</p>
      <p>前綴 ${c('0x')} 在 C、Java、Python 和組合語言中表示十六進位數。只要要把位元呈現給人看,就會遇到十六進位:記憶體位址(${c('0x7FFC0010')})、機器指令,以及網頁顏色,其中 #3D63A8 是三個位元組:紅 ${M.RGB[0]}、綠 ${M.RGB[1]}、藍 ${M.RGB[2]}。</p>
      ${tbl(['binary', 'hex', 'decimal'], [[c('1001'), '9', 9], [c('1010'), 'A', 10], [c('1100'), 'C', 12], [c('1111'), 'F', 15]])}`,
    cam: { target: [ST.hex, 0.6, 0], az: 0, el: 8, dist: 42 }, lit: 'hexdigits', look: {}, scene: 'hex',
    fig: "一個位元組寫成兩個十六進位數字",
  },
  {
    kicker: '1.3', title: "二進位加法", sub: "進位向左漣漪般傳遞",
    body: `
      <p class="lede">二進位加法就是你在學校學過的直式加法,只是只有兩個數字。</p>
      <p>在每一欄,把兩個位元和進來的進位相加。四種情況:</p>
      ${tbl(["該欄的總和", 'write', "進位輸出"], [['0', '0', '0'], ['1', '1', '0'], ["2(二進位 10)", '0', '1'], ["3(二進位 11)", '1', '1']])}
      <p>圖中把 ${A.a} 和 ${A.b} 從右邊開始逐欄相加。進位(紅色)每一步向左移一欄:</p>
      <p>${c(M.bin(A.a))} + ${c(M.bin(A.b))} = ${c(M.bin(A.sum))} = ${A.sum}</p>
      <p>這就是硬體中加法的全部。第 2 章會用邏輯閘把它建造出來:每一欄用一個小電路,也就是<b>全加器</b>,並把每個進位接到下一欄。因為進位可能一路通過每一欄,寬的加法器需要時間才能穩定下來,這會影響處理器能跑多快。</p>`,
    cam: { target: [ST.add, 2.0, 0], az: 0, el: 8, dist: 42 }, lit: 'carries', look: {}, scene: 'add',
    fig: "帶進位的加法",
  },
  {
    kicker: '1.4', title: "無號溢位", sub: "超過 255 之後,計數從 0 重新開始",
    body: `
      <p class="lede">暫存器能存的位元數是固定的。當總和需要多一個位元時,那個位元就無處可去。</p>
      <p>想像每個 8 位元樣式排在一個轉輪上,0 在最上方,順時針數到 ${M.SPAN - 1}。相加就是順時針移動。超過 ${M.SPAN - 1} 後下一步又回到 0,就像汽車的里程表。</p>
      <p>${W.a} + ${W.b} = ${W.true} 需要 9 個位元(${c(W.true.toString(2))})。暫存器只保留低 8 位:${c(M.bin(W.kept))} = <b>${W.kept}</b>。遺失的那個位元就是<b>進位輸出</b>。</p>
      <p>一般來說,<i>n</i> 位元的和等於真正的和<b>對 2${sup('n')} 取餘數</b>:這裡是 ${W.true} − ${M.SPAN} = ${W.kept}。當最高位元有進位輸出時,恰好就發生了無號溢位。</p>
      <p>C 和 C++ 規定無號運算就是這樣繞回;在有旗標的處理器上,硬體會用<b>進位旗標</b>回報(x86 和 Arm 有;RISC-V 則交給比較指令處理)。對電路來說,溢位不是錯誤:它就是固定寬度的意思。</p>`,
    cam: { target: [ST.wrap + 1.6, 1.0, 0], az: 0, el: 6, dist: 56 }, lit: 'pointer', look: {}, scene: 'wrap',
    fig: "無號轉輪",
  },
  {
    kicker: '1.5', title: "2 的補數", sub: "同一個轉輪上的負數",
    body: `
      <p class="lede">為了存放負數,每個現代處理器都使用<b>2 的補數</b>:同一個轉輪,把它的左半邊當作負數來讀。</p>
      <p>從 0 逆時針走是往下數:從 ${c('0000 0000')} 退一步是 ${c('1111 1111')},所以這個樣式代表 −1。從 ${c('1000 0000')} 到 ${c('1111 1111')} 的樣式是 −128 到 −1。8 位元的有號數範圍是 <b>${minus(M.RANGE[0])} 到 ${M.RANGE[1]}</b>;有 <i>n</i> 個位元時,範圍是 −2${sup('n−1')} 到 2${sup('n−1')} − 1。</p>
      <p>有兩個結果。當數是負數時,最高位元恰好是 1,所以它可以當作<b>符號位元</b>。而且最高位的值是 −128 而不是 128:${c(M.bin(M.NEG_OUT))} = −128 + ${M.NEG_OUT - 128} = ${minus(M.signed(M.NEG_OUT))}。</p>
      <p><b>求負數</b>時,把每個位元反相,再加 1:</p>
      ${tbl(['step', 'bits', 'value'], [['42', c(M.bin(M.NEG)), M.NEG], ['invert', c(M.bin(M.NEG_INV)), minus(M.signed(M.NEG_INV))], ["加 1", c(M.bin(M.NEG_OUT)), minus(M.signed(M.NEG_OUT))]])}
      <p>為什麼行得通:一個數加上它的反相是全 1,也就是 −1,所以反相等於 −<i>x</i> − 1,再加 1 就得到 −<i>x</i>。好處是加法器完全不用改:無號加法和有號加法是同一個電路。只有讀法不同。</p>`,
    cam: { target: [ST.twos + 1.4, 1.0, 0], az: 0, el: 6, dist: 56 }, lit: 'negate', look: {}, scene: 'twos',
    fig: "求 42 的負數",
  },
  {
    kicker: '1.6', title: "有號溢位", sub: "當兩個正數相加得到負數",
    body: `
      <p class="lede">在有號轉輪上,危險的邊界不在最上方,而在最下方,也就是 ${M.RANGE[1]} 與 ${minus(M.RANGE[0])} 之間。</p>
      <p>${O.a} + ${O.b} = ${O.true},超過 ${M.RANGE[1]}。加法器產生 ${c(M.bin(O.kept))},和無號的 ${O.kept} 是同樣的位元,但當作有號數來讀,它是 <b>${minus(O.read)}</b>。兩個正數產生了一個負數。</p>
      <p>規則:<b>只有當兩個運算元的符號相同,而結果的符號不同時,才會發生有號溢位。</b>正數加負數永遠不會溢位:結果落在兩者之間。越過轉輪頂端,從 −1 到 0,沒有問題:${minus(M.SOK.a)} + ${M.SOK.b} = ${M.SOK.read},有進位輸出,但沒有溢位。</p>
      ${tbl(['sum', "進位輸出", "有號溢位"], [[`${O.a} + ${O.b}`, 'no', 'yes'], [`${minus(M.SOK.a)} + ${M.SOK.b}`, 'yes', 'no']])}
      <p>所以進位輸出表示無號溢位,符號規則表示有號溢位;它們是不同的事件。在 C 中,有號溢位是未定義行為,真實的程式錯誤就因此而來:一個超過其型別最大值的計數器會變成負數。</p>`,
    cam: { target: [ST.sovf + 0.6, 1.0, 0], az: 0, el: 6, dist: 52 }, lit: 'opointer', look: {}, scene: 'sovf',
    fig: "越過溢位線",
  },
  {
    kicker: '1.7', title: "移位", sub: "乘以和除以 2 的次方",
    body: `
      <p class="lede">把每個位元向左移一位,數就變成兩倍,就像在十進位後面加一個 0 就乘以 10。</p>
      <p><b>左移</b> <i>k</i> 位(${c('<<')})把位元向左移 <i>k</i> 位,右邊補進 0,並乘以 2${sup('k')}:${M.SHL.x} ${c('<<')} ${M.SHL.k} = ${M.SHL.out},也就是 ${M.SHL.x} × ${2 ** M.SHL.k}。被推出左端的位元會遺失,所以這也可能溢位。</p>
      <p><b>右移</b>有兩種,因為左邊要補進什麼不同:</p>
      <ul><li><b>邏輯右移</b>補進 0:適用於無號數。${c(M.bin(M.SRL.x))} 變成 ${c(M.bin(M.SRL.out))} = ${M.SRL.out}。</li>
      <li><b>算術右移</b>複製符號位元:適用於有號數。同樣的 ${c(M.bin(M.SRA.x))}(−${M.NEG})變成 ${c(M.bin(M.SRA.out))} = ${minus(M.signed(M.SRA.out))}。</li></ul>
      <p>算術右移 <i>k</i> 位等於除以 2${sup('k')},並向 −∞ 捨去:−7 ${c('>>')} 1 是 −4,不是 −3。RISC-V 兩種都有:${c('srl')} 和 ${c('sra')}。</p>
      <p>編譯器會把乘以常數改成移位與加法,因為移位是一個便宜的運算:<i>x</i> × 10 = (<i>x</i> ${c('<<')} 3) + (<i>x</i> ${c('<<')} 1)。</p>`,
    cam: { target: [ST.shift, 1.4, 0], az: 0, el: 8, dist: 42 }, lit: 'sra', look: {}, scene: 'shift',
    fig: "向左與向右移位",
  },
  {
    kicker: '1.8', title: "浮點數", sub: "IEEE 754:二進位的科學記號",
    body: `
      <p class="lede">對於分數,以及非常大或非常小的數,處理器使用二進位科學記號,其標準是 <b>IEEE 754</b>。</p>
      <p>一個數寫成 ±1.<i>f</i> × 2${sup('e')},32 位元的<b>單精度</b>浮點數儲存三個欄位:</p>
      ${tbl(['field', 'bits', 'holds'], [['sign', M.F.sign, "0 表示正,1 表示負"], ['exponent', M.F.exp, `<i>e</i> + ${M.F.bias}(偏移量),所以負指數不需要符號`], ['fraction', M.F.frac, "二進位小數點後的位元;開頭的 1 是隱含的"]])}
      <p><b>編碼 ${minus(M.FLT)}。</b>用二進位表示,6.25 是 ${c('110.01')} = ${c('1.1001')} × 2${sup(M.FLT_POW)}。所以:</p>
      <ul><li>符號 ${M.FLT_S}(負);</li><li>指數 ${M.FLT_POW} + ${M.F.bias} = ${M.FLT_E} = ${c(M.bin(M.FLT_E))};</li><li>小數 ${c('1001')} 後面接 19 個 0。</li></ul>
      <p>全部 32 個位元:${c(M.hex(M.FLT_BITS, 8))}。解碼則反向進行:(−1)${sup(M.FLT_S)} × ${M.FLT_SIG} × 2${sup(M.FLT_POW)} = ${minus(M.FLT)}。</p>
      <p>指數欄位全 0 和全 1 的樣式是保留的:全 0 用於零和極小的<b>非正規</b>數,全 1 用於 ±無限大和 NaN(「非數字」,例如 0 ÷ 0 的結果)。64 位元的<b>雙精度</b>有 11 個指數位元(偏移量 1023)和 52 個小數位元。</p>`,
    cam: { target: [ST.float - 1.0, 1.6, 0], az: 0, el: 8, dist: 50 }, lit: 'decode', look: {}, scene: 'float',
    fig: "−6.25 的 32 位元浮點數",
  },
  {
    kicker: '1.9', title: "捨入與精度", sub: "浮點數之間的間隔會變大",
    body: `
      <p class="lede">浮點數的小數位元數是固定的,所以在每個 2 的次方與下一個之間,它只能存放這麼多個等距的值。</p>
      <p>圖中是一個只有 ${M.TOY.frac} 個小數位元的玩具浮點數:從 2${sup('e')} 到 2${sup('e+1')} 的每一段有 ${2 ** M.TOY.frac} 個值。在 1 和 2 之間,它們相距 ${M.GAP(0)};在 8 和 16 之間,相距 ${M.GAP(3)}。間隔每過一個 2 的次方就加倍,所以<b>相對</b>精度保持不變。如果要的值落在兩個值之間,就會捨入到較近的那一個。</p>
      <p>單精度浮點數有 23 個小數位元,所以有 24 個有效位元。超過 2${sup(24)} = ${big(M.BIG)} 後,它的間隔是 2,而 ${big(M.BIG + 1)} 會被存成 ${big(M.BIG_NEXT)}。這大約相當於 7 位十進位的精度;雙精度大約有 16 位。</p>
      <p><b>小數並不精確。</b>二進位的 0.1 會無限循環(${c('0.000110011001…')}),就像十進位的 1/3。浮點數儲存它能表示的最接近的值:${M.TENTH.toPrecision(12)}…。這就是為什麼在雙精度中 0.1 + 0.2 得到 ${M.SUM},為什麼程式比較浮點數時應該容許誤差、絕不能用 ${c('==')},也是為什麼金額要以整數的分來計算。</p>`,
    cam: { target: [ST.gaps - 0.4, 0.6, 0], az: 0, el: 8, dist: 46 }, lit: 'asked', look: {}, scene: 'gaps',
    fig: "浮點數能表示的值",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  byte0: { text: `一個位元組:八個位元,${M.SPAN} 種樣式。各位的值是 ${M.WEIGHTS.join(', ')}。`, facts: () => [['bits', M.bin(M.BYTE)], ['patterns', M.SPAN]] },
  readings: { text: "同樣的位元有三種讀法。由使用它們的指令決定是哪一種。", facts: () => M.READINGS.map(([a, b]) => [a, b]) },
  placebits: { text: "每個 1 貢獻它那一位的權重;每個 0 沒有貢獻。", facts: () => [['bits', M.bin(M.PLACE)], ["各個 1 的權重", M.PLACE_TERMS.join(' + ')]] },
  sum: { text: "累計的總和,刻度從 0 到 256。", facts: s => [["至目前為止", M.placeAt(at(s, 'place')).sum], ["全部八個位元", M.PLACE]] },
  nibbles: { text: "四個位元有 16 種樣式:一個十六進位數字。", facts: () => M.NIBBLES.map((n, h) => [h ? "低半位元組" : "高半位元組", `${M.bitsOf(n, 4).join('')} = ${n}`]) },
  hexdigits: { text: "十六進位數字 0–9 和 A–F(10–15):每個位元組兩個。", facts: () => [['byte', M.hex(M.PLACE)], ['decimal', `${M.NIBBLES[0]} × 16 + ${M.NIBBLES[1]} = ${M.PLACE}`]] },
  addends: { text: "要相加的兩個數。", facts: () => [['A', `${M.bin(A.a)} = ${A.a}`], ['B', `${M.bin(A.b)} = ${A.b}`]] },
  carries: { text: "總和為 2 或 3 的那一欄寫下它的低位元,並向下一欄進位 1。", facts: s => [["已完成的欄數", Math.min(M.addAt(at(s, 'add')).k, M.N)], ["進位 1 的數目", M.ADD_C.slice(1).filter(Boolean).length]] },
  sumrow: { text: "總和,從右邊開始逐欄寫下。", facts: () => [['sum', `${M.bin(A.sum)} = ${A.sum}`]] },
  wheel: { text: `8 位元的全部 ${M.SPAN} 種樣式。相加是順時針移動;${M.SPAN - 1} 之後是 0。`, facts: () => [['range', `0 到 ${M.SPAN - 1}`]] },
  pointer: { text: `${W.a} + ${W.b}:指標經過 ${M.SPAN - 1},停在 ${W.kept}。`, facts: s => [['now', M.wrapAt(at(s, 'wrap')).v], ["真正的和", W.true], ['kept', `${W.true} 對 ${M.SPAN} 取餘 = ${W.kept}`]] },
  word8: { text: "暫存器保留 8 個位元。第九個位元,也就是進位輸出,會遺失(或存進旗標)。", facts: s => { const w = M.wrapAt(at(s, 'wrap')); return [['bits', M.bin(w.v)], ["進位輸出", w.passed ? 1 : 0]]; } },
  swheel: { text: `同樣的樣式以 2 的補數來讀:${minus(M.RANGE[0])} 到 ${M.RANGE[1]}。每個負數的最高位元都是 1。`, facts: () => [['range', `${minus(M.RANGE[0])} to ${M.RANGE[1]}`], ['−1', M.bin(255)]] },
  negate: { text: "求負數:把每個位元反相,再加 1。", facts: () => [['42', M.bin(M.NEG)], ['inverted', M.bin(M.NEG_INV)], ['−42', `${M.bin(M.NEG_OUT)} (${M.hex(M.NEG_OUT)})`]] },
  owheel: { text: `有號溢位就是越過 ${M.RANGE[1]} 與 ${minus(M.RANGE[0])} 之間的界線。從 −1 越到 0 沒有問題。`, facts: () => [["溢位的條件", "運算元符號相同,結果的符號不同"]] },
  opointer: { text: `${O.a} + ${O.b}:真正的和 ${O.true} 放不下,位元讀成 ${minus(O.read)}。`, facts: s => [['now', minus(M.signed(M.sovfAt(at(s, 'sovf')).v))], ['bits', M.bin(O.kept)]] },
  shl: { text: "左移 k 位:乘以 2ᵏ,右邊補進 0。", facts: () => [['before', `${M.bin(M.SHL.x)} = ${M.SHL.x}`], ['after', `${M.bin(M.SHL.out)} = ${M.SHL.out}`]] },
  sra: { text: "算術右移:補進的是符號位元,所以負數仍然是負數。", facts: () => [['before', `${M.bin(M.SRA.x)} = −${M.NEG}`], ['after', `${M.bin(M.SRA.out)} = ${minus(M.signed(M.SRA.out))}`], ["改用邏輯右移", `${M.bin(M.SRL.out)} = ${M.SRL.out}`]] },
  fields: { text: "單精度:1 個符號位元、8 個指數位元、23 個小數位元。", facts: () => [['bits', M.hex(M.FLT_BITS, 8)], ['value', minus(M.FLT)]] },
  decode: { text: `值 = (−1)^s × 1.f × 2^(指數 − ${M.F.bias})。`, facts: () => [['sign', M.FLT_S], ['exponent', `${M.FLT_E} − ${M.F.bias} = ${M.FLT_POW}`], ['significand', M.FLT_SIG]] },
  line: { text: `具有 ${M.TOY.frac} 個小數位元的玩具浮點數的每一個值:間隔在每個 2 的次方處加倍。`, facts: () => M.TOY.e.map(e => [`${2 ** e} to ${2 ** (e + 1)}`, `gap ${M.GAP(e)}`]) },
  asked: { text: "要求的值,以及格式中最接近它的那個值。", facts: s => { const x = M.gapsAt(at(s, 'gaps')).x; const r = M.TOY_VALS.reduce((b, c) => Math.abs(c - x) < Math.abs(b - x) ? c : b); return [['asked', x.toFixed(3)], ['stored', r], ['error', Math.abs(r - x).toFixed(3)]]; } },
};
