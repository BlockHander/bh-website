// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number and every program comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

const code = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const neg = v => `${v}`.replace('-', '−');
const list = a => `[${a.map(neg).join(', ')}]`;
const pc = v => `${Math.round(v * 100)}%`;
const supN = n => `2<sup>${n}</sup>`;
const B = M.B2D, D = M.D2B, R = M.RLE, L = M.LOSSY, C = M.CORR, Mt = M.META, Cl = M.CLEAN, Bi = M.BIAS, F = M.FILTER, Ch = M.CHART, [PA, PB] = M.PASSES;
const b2dTable = `<table class="data"><tr><th>位置</th>${M.PV(8).map((_, i) => `<td>${7 - i}</td>`).join('')}</tr>
  <tr><th>位值</th>${M.PV(8).map((pv, i) => `<td>${supN(7 - i)} = ${pv}</td>`).join('')}</tr>
  <tr><th>位元</th>${[...B.bits].map(b => `<td>${b}</td>`).join('')}</tr></table>`;
const d2bTable = `<table class="data"><tr><th>位值</th><th>剩餘</th><th>放得下？</th><th>位元</th><th>之後剩下</th></tr>
  ${D.steps.map(s => `<tr><td>${s.pv}</td><td>${s.rem}</td><td>${s.fits ? 'yes' : 'no'}</td><td>${+s.fits}</td><td>${s.after}</td></tr>`).join('')}</table>`;
const N26 = 26, CA = M.fromBin(M.CMP.a), CB = M.fromBin(M.CMP.b), cmpPos = 7 - M.CMP.at;
const half = Math.floor(Bi.max / 2);

export const PAGES = [
  {
    kicker: "第2章", title: "資料", sub: "位元、壓縮與資訊",
    body: `
      <p class="lede">電腦存放的一切，無論是數字、名字、照片還是歌曲，本質上都是一串位元的型樣。</p>
      <p><b>位元</b>（<b>binary digit</b>，二進位數字的縮寫）不是 0 就是 1。運算裝置以<b>數位</b>方式表示資料：任何值最底層的組成都是位元。</p>
      <p>圖中以二進位計數。每個方塊是一個位元，紙色面代表 0，紅色面代表 1，下方是它的位值 ${M.PV(8).join(', ')}。每一步加 1：最右邊的位元翻轉，凡是由 1 翻成 0 的地方，進位就向左傳一位，就像 ${M.toBin(7, 8)}（7）變成 ${M.toBin(8, 8)}（8）時一樣。</p>
      <p>程式把資料值存放在<b>變數</b>、項目的<b>串列</b>，或獨立的<b>常數</b>中，並把它們當作輸入傳給程序，再取回輸出。不論形式為何，這些值都以位元儲存，再由程式轉換成人可以閱讀的形式。</p>
      <p>本章是 AP Computer Science Principles 的大概念 2「資料」，占選擇題考試的 17–22%：二進位數（2.1）、資料壓縮（2.2）、從資料中擷取資訊（2.3）以及用程式處理資料（2.4）。</p>`,
    cam: { target: [ST.count, 0, 0], az: -10, el: 8, dist: 32 }, lit: 'tiles', look: {}, scene: 'count',
    fig: "以二進位計數",
  },
  {
    kicker: '2.1', title: "一種型樣，多種意義", sub: "位元被歸組成抽象化",
    body: `
      <p class="lede"><b>位元組</b>是 8 個位元。位元組本身沒有意義：它的意義取決於讀取它的程式把它當作什麼。</p>
      <p><b>抽象化</b>是專注於主要概念以降低複雜度的過程。它隱藏與手邊問題無關的細節，並把相關而有用的細節整合在一起，讓你思考概念本身，而不是位元。</p>
      <p>位元可以被歸組來表示抽象化，包括（但不限於）<b>數字</b>、<b>字元</b>和<b>顏色</b>。圖中把一個位元組 <code>${M.BYTE.bits}</code> 以三種方式讀取：</p>
      <table class="data"><tr><th>讀成</th><th>代表</th></tr>
        <tr><td>二進位數</td><td>${M.BYTE.v}</td></tr>
        <tr><td>字元（ASCII 與 Unicode 碼 ${M.BYTE.v}）</td><td>字母 ${M.BYTE.char}</td></tr>
        <tr><td>像素的亮度，0（黑）到 255（白）</td><td>深灰色</td></tr></table>
      <p>所以<b>同一串位元在不同情境下，可能表示不同型別的資料</b>。彩色影像通常每個像素存三個這樣的數，紅、綠、藍各一個：3 位元組，24 位元。</p>`,
    cam: { target: [ST.abstr, 0.2, 0], az: -8, el: 8, dist: 34 }, lit: 'byte', look: {}, scene: 'abstr',
    fig: "一個位元組，三種讀法",
  },
  {
    kicker: '2.1', title: "二進位轉十進位", sub: "位值，從右邊起編號，由 0 開始",
    body: `
      <p class="lede">進位制（包括二進位與十進位）用來表示資料。<b>十進位</b>（以 10 為基底）只用數字 0–9；<b>二進位</b>（以 2 為基底）只用 0 和 1。</p>
      <p>和十進位一樣，數字的<b>位置</b>決定它的值：數值等於該數字乘以其位置的<b>位值</b>。位值是基底的位置次方，位置從<b>最右邊的 0</b> 開始編號，往左每次加 1。在十進位中，305 = 3 × 10<sup>2</sup> + 0 × 10<sup>1</sup> + 5 × 10<sup>0</sup>。</p>
      <p>在二進位中，每一位的值都是它右邊那一位的兩倍。對於 <code>${B.bits}</code>：</p>
      ${b2dTable}
      <p>把位元為 1 的位置的位值加起來：${B.terms.join(' + ')} = <b>${B.v}</b>。位元為 0 就加 0。圖從左到右讀取；每個 1 都把它的位值丟進總和裡。</p>`,
    cam: { target: [ST.b2d, 0, 0], az: -8, el: 6, dist: 33 }, lit: 'b2dsum', look: {}, scene: 'b2d',
    fig: `十進位的 ${B.bits}`,
  },
  {
    kicker: '2.1', title: "十進位轉二進位", sub: "取放得下的最大位值",
    body: `
      <p class="lede">要把正整數寫成二進位，從最大的位值往下做：位值放得進剩下的數，就寫 1 並減掉它；放不進，就寫 0。</p>
      <p>以八個位元表示 ${D.v}：</p>
      ${d2bTable}
      <p>所以 ${D.v} = <code>${D.bits}</code>：${D.steps.filter(s => s.fits).map(s => s.pv).join(' + ')} = ${D.v}。前面的 0 不影響大小，所以 <code>${D.bits}</code> 和 <code>${D.bits.replace(/^0+/, '')}</code> 是同一個數。</p>
      <p>第二種方法：一再除以 2，再由最後一個餘數讀到第一個。${D.div.map(d => `${d.n} ÷ 2 = ${d.q} 餘 ${d.r}`).join('; ')}。往上讀：<code>${D.div.map(d => d.r).reverse().join('')}</code>。</p>
      <p>圖中藍色長條是 ${D.v} 剩下的部分；每個 1 都從長條上折下它的位值，並把它的方塊翻成紅色。</p>`,
    cam: { target: [ST.d2b, 0, 0], az: -8, el: 6, dist: 33 }, lit: 'd2brem', look: {}, scene: 'd2b',
    fig: `二進位的 ${D.v}`,
  },
  {
    kicker: '2.1', title: "n 位元，2ⁿ 個值", sub: "以及比較二進位數",
    body: `
      <p class="lede">一個位元有 2 種型樣。每多一個位元，數量就加倍：每個舊的型樣前面加 0 一次，再加 1 一次。所以 <b><i>n</i> 個位元有 2<sup><i>n</i></sup> 種型樣</b>。</p>
      <p>圖把它們建構出來：${[1, 2, 3, 4].map(n => n > 1 ? `${n} bits, ${M.VALUES(n)}` : `1 位元, ${M.VALUES(1)}`).join('; ')}。一個位元組有 2<sup>8</sup> = ${M.VALUES(8)} 種型樣，即整數 0 到 ${M.VALUES(8) - 1}。最大的 <i>n</i> 位元數全是 1：2<sup><i>n</i></sup> − 1。</p>
      <p>要讓 ${N26} 個字母各有自己的型樣，需要幾個位元？2<sup>${M.bitsFor(N26) - 1}</sup> = ${M.VALUES(M.bitsFor(N26) - 1)} 不夠；2<sup>${M.bitsFor(N26)}</sup> = ${M.VALUES(M.bitsFor(N26))} 夠了：<b>${M.bitsFor(N26)} 位元</b>。</p>
      <p><b>比較與排序。</b>讓兩個數有相同的位元數（前面補 0），再從左邊開始掃描。第一個不同的位置決定結果：那個位置是 1 的數比較大，因為那一個位值比它右邊所有位的總和還大（2<sup><i>p</i></sup> &gt; 2<sup><i>p</i></sup> − 1）。</p>
      <p><code>${M.CMP.a}</code> 和 <code>${M.CMP.b}</code> 在位置 ${cmpPos}（${2 ** cmpPos} 的位）第一次不同，第一個數在那裡是 1：${CA} &gt; ${CB}，不管後面的位元是什麼。</p>`,
    cam: { target: [ST.double - 0.6, -0.4, 0], az: -8, el: 6, dist: 33 }, lit: 'patterns', look: {}, scene: 'double',
    fig: "每多一個位元，型樣加倍",
  },
  {
    kicker: '2.1', title: "固定位元數的限制", sub: "溢位與捨入",
    body: `
      <p class="lede">在許多程式語言中，整數用固定數量的位元表示。這限制了整數值的範圍以及對它們進行的運算，並可能造成<b>溢位</b>或其他錯誤。</p>
      <p>圖中的計數器（假設的）有 ${M.REG.bits} 個位元：能存 0 到 ${M.REG.max}。把 ${M.REG.max}（<code>${M.toBin(M.REG.max, 4)}</code>）加 1 需要第五個位元；進位無處可去，計數器顯示 0。這就是溢位。</p>
      <p>其他語言提供一種抽象化，整數的大小只受電腦記憶體大小的限制。<b>考試參考表上的語言就是其中之一</b>：它的整數不會溢位。</p>
      <p>實數（有小數部分）也存在固定數量的位元中，這限制了它們的範圍以及對它們進行的運算，並可能造成<b>捨入</b>和其他錯誤：<b>有些實數只能以近似值儲存</b>。有 ${M.FRAC.bits} 個小數位元時（圖中，假設的），只存在 1/${2 ** M.FRAC.bits} = ${M.FRAC.q} 的倍數；${M.TENTH.x} 被存成 ${M.TENTH.st}，差了 ${M.TENTH.err.toFixed(3)}。</p>
      <p>真實的語言用的位元多得多，所以誤差小得多，但並未消失：在許多語言中，<code>0.1 + 0.2</code> 的結果是 <code>${M.POINT3}</code>。實數的具體範圍限制不在本課程與考試的範圍內。</p>`,
    cam: { target: [ST.limits, 0, 0], az: -8, el: 6, dist: 33 }, lit: 'reg', look: {}, scene: 'limits',
    fig: "溢位與捨入",
  },
  {
    kicker: '2.1', title: "類比資料的取樣", sub: "數位近似",
    body: `
      <p class="lede"><b>類比資料</b>的值隨時間平滑地改變，而不是以離散的間隔改變：音樂的音高與音量、一幅畫的顏色、短跑選手在比賽中的位置。</p>
      <p>電腦儲存的是位元，所以只能近似類比資料。用數位資料近似真實世界的類比資料，是<b>抽象化</b>的一個例子。</p>
      <p>類比資料可以用<b>取樣</b>來相當精確地以數位近似：以固定間隔測量類比訊號的值，每個測量值稱為<b>樣本</b>。每個樣本都經過測量，以算出儲存它所需的確切位元。</p>
      <p>圖把同一個平滑訊號取樣兩次。第一次取 ${PA.n} 個樣本，每個四捨五入到 ${PA.levels} 個等級之一（${PA.b} 位元）：${PA.n} × ${PA.b} = ${PA.total} 位元，是粗糙的階梯。第二次取 ${PB.n} 個樣本，${PB.levels} 個等級（${PB.b} 位元）：${PB.n} × ${PB.b} = ${PB.total} 位元，階梯更貼近曲線（它與訊號的平均距離減少了 ${pc(1 - PB.err / PA.err)}）。</p>
      <p>樣本越多、每個樣本的位元越多，近似就越接近，但儲存或傳送所需的位元也越多。再多有限個樣本也無法使它變得精確。</p>`,
    cam: { target: [ST.sample, 0, 0], az: -8, el: 6, dist: 35 }, lit: 'samples', look: {}, scene: 'sample',
    fig: "對平滑訊號取樣",
  },
  {
    kicker: '2.2', title: "無損壓縮", sub: "變小了，又能完全還原",
    body: `
      <p class="lede"><b>資料壓縮</b>可以縮小傳送或儲存的資料的大小（位元數）。<b>無損</b>演算法通常可以縮小它，同時保證能完整重建原始資料。</p>
      <p>圖中這一列有 ${R.before} 個像素，每個一位元組：${R.before} 位元組（假設的）。<b>連續長度編碼</b>把同一種顏色的每一段連續像素存成一個計數和一種顏色：<code>${R.code}</code>，${R.runs.length} 段 × 2 位元組 = ${R.after} 位元組。</p>
      <p>解碼寫出 ${R.runs.map(r => `${r.n} ${M.COLOUR[r.c]}`).join(', ')}：和原來那一列一模一樣，每個像素都對得上。什麼都沒有遺失，所以<b>位元變少不一定表示資訊變少</b>。</p>
      <p>縮小多少，同時取決於原始資料中<b>冗餘的多寡</b>與所用的<b>壓縮演算法</b>。很長的連續段壓縮得很好。每個像素就換一種顏色的一列（<code>${R.alt.slice(0, 6)}…</code>）有 ${R.alt.length} 段長度為 1 的連續段：編碼後要 ${R.altAfter} 位元組，比原來的 ${R.alt.length} 還多。</p>`,
    cam: { target: [ST.rle, 0, 0], az: -8, el: 6, dist: 33 }, lit: 'runs', look: {}, scene: 'rle',
    fig: "連續長度編碼",
  },
  {
    kicker: '2.2', title: "有損壓縮", sub: "還要更小，但只是近似",
    body: `
      <p class="lede"><b>有損</b>演算法可以大幅減少儲存或傳送的位元數，但只能重建原始資料的<b>近似值</b>。</p>
      <p>圖中的 ${L.v.length} 個像素（假設的亮度，每個一位元組）只保留每一對的平均值：${L.kept.length} 位元組，大小減半。解碼時，每個像素都得到它那一對的平均值：${L.v.length} 個中有 ${L.changed} 個和原來不同，差距最多 ${L.maxErr}。灰色的幽靈是原來的值，而這 ${L.kept.length} 位元組裡沒有任何東西能把它們找回來：${L.v[0]}、${L.v[1]} 這一對和 ${L.kept[0]}、${L.kept[0]} 這一對，平均值都是 ${L.kept[0]}。</p>
      <p>有損演算法通常能比無損演算法減少<b>更多</b>位元。選哪一種，取決於情況：</p>
      <table class="data"><tr><th>最重要的是什麼</th><th>通常選擇</th></tr>
        <tr><td>品質，或能完全重建原始資料（程式檔、文字文件）</td><td>無損</td></tr>
        <tr><td>將資料大小或傳輸時間降到最小（在慢速連線上串流影片）</td><td>有損</td></tr></table>`,
    cam: { target: [ST.lossy, 0.4, 0], az: -8, el: 6, dist: 33 }, lit: 'approx', look: {}, scene: 'lossy',
    fig: "對像素成對取平均",
  },
  {
    kicker: '2.3', title: "從資料得到資訊", sub: "型樣，以及它們無法證明的事",
    body: `
      <p class="lede"><b>資訊</b>是從資料中擷取出來的事實與型樣的集合。資料提供了找出趨勢、建立關聯和解決問題的機會。</p>
      <p>圖中畫出海邊小鎮 ${C.n} 個假設的日子：賣出的冰淇淋對上曬傷的案例。一個上升，另一個也跟著上升：這是很強的<b>相關性</b>（相關係數 <i>r</i> = ${C.r.toFixed(2)}；1 代表完美的直線）。</p>
      <p>冰淇淋不會造成曬傷。依溫度替這些日子上色，原因就顯現了：那 ${C.hotN} 個炎熱的日子（紅色，${C.hot} °C 以上）帶來更多冰淇淋，也帶來更多陽光。<b>在資料中發現的相關性不一定表示存在因果關係</b>；要了解這個關係的確切性質，需要更多研究。</p>
      <p>在這裡，光靠銷售紀錄無法顯示這一點。單一來源常常不包含得出結論所需的資料，必須將來自多個來源的資料（銷售、診所就診、天氣紀錄）<b>合併</b>。</p>`,
    cam: { target: [ST.corr, 0, 0], az: -8, el: 6, dist: 33 }, lit: 'points', look: {}, scene: 'corr',
    fig: "有相關，但不是因果",
  },
  {
    kicker: '2.3', title: "中介資料", sub: "關於資料的資料",
    body: `
      <p class="lede"><b>中介資料</b>是關於資料的資料。照片是資料；它的中介資料可能包括建立日期、檔案大小、尺寸和標籤。</p>
      <p><b>對中介資料所做的更改與刪除，不會改變主要資料。</b>圖中刪除了標籤「日落」；${Mt.w * Mt.h} 個像素沒有一個改變。</p>
      <p>中介資料用於<b>尋找、組織和管理</b>資訊：相簿可以列出 ${Mt.date} 拍的所有照片，或所有標記為「海灘」的照片，而不必看任何一個像素。中介資料提供額外的資訊，提高資料的有效利用，並讓資料得以被結構化和組織。</p>
      <p>考試時，情境會給出蒐集到的資料與中介資料，並問能找出什麼。要問每個欄位記錄了什麼。只有日期和標籤的相簿，能回答「6 月拍了幾張照片？」，但不能回答「這張照片是在哪裡拍的？」：沒有任何欄位記錄地點。</p>`,
    cam: { target: [ST.meta, 0.2, 0], az: -8, el: 6, dist: 33 }, lit: 'tag', look: {}, scene: 'meta',
    fig: "一張照片與它的中介資料",
  },
  {
    kicker: '2.3', title: "清理資料", sub: "使其一致，但不改變意義",
    body: `
      <p class="lede">無論大小，資料集都會帶來挑戰：需要<b>清理</b>資料、<b>不完整</b>的資料、<b>無效</b>的資料，以及需要<b>合併</b>資料來源。處理資料的能力取決於使用者及其工具的能力。</p>
      <p>依資料蒐集的方式，資料可能不一致。使用者在開放欄位中輸入時，縮寫、拼法和大小寫的方式因人而異。圖中的註冊表單（假設的）對 ${Cl.after} 個城市有 ${Cl.before} 種不同的拼法。</p>
      <p><b>清理</b>用同一個詞取代所有等價的縮寫、拼法和大小寫，讓資料變得一致，而不改變它們的意義：${Cl.changed} 筆資料被改寫，${Cl.before} 種拼法變成 ${Cl.after}。現在，統計各城市註冊人數的程式就能算對了。</p>
      <p>清理無法憑空補上缺少的資料。有一列沒有年齡（不完整），有一列給的是 ${Cl.rows.find(r => Cl.flag(r) === 'invalid')[1]}（無效）；它們會被標記起來，等待檢查或排除在分析之外，而不是用猜的。</p>`,
    cam: { target: [ST.clean, -0.2, 0], az: -8, el: 6, dist: 33 }, lit: 'table', look: {}, scene: 'clean',
    fig: "清理開放欄位的表單",
  },
  {
    kicker: '2.3', title: "偏誤與規模", sub: "更多資料不等於更好的資料",
    body: `
      <p class="lede"><b>偏誤</b>的問題，常常來自所蒐集資料的類型或來源。<b>光是蒐集更多資料，並不能消除偏誤。</b></p>
      <p>圖中的民調（假設的）只觸及母體的左半邊，例如某個網站的讀者。在整個母體中，${pc(Bi.pop)} 持紅色的意見。收到 ${half} 份回答後，民調說是 ${pc(M.biasShare(half))}；收到 ${Bi.max} 份後，是 ${pc(M.biasShare(Bi.max))}。回答多了一倍，卻仍是同樣錯誤的圖像，因為每一份回答都來自同一個不具代表性的來源。</p>
      <p>大小仍然重要：資料集的大小會影響能從中擷取的資訊量。但<b>大型資料集很難用單一電腦處理</b>，可能需要<b>平行系統</b>，也就是許多處理器同時處理資料的各個部分。</p>
      <p>處理資料集時，系統的<b>可擴充性</b>是一項重要的考量，因為系統的運算能力會影響資料集如何被處理與儲存。</p>`,
    cam: { target: [ST.bias, -0.2, 0], az: -8, el: 8, dist: 32 }, lit: 'reach', look: {}, scene: 'bias',
    fig: "只觸及部分人的民調",
  },
  {
    kicker: '2.4', title: "篩選與轉換", sub: "處理串列的程式",
    body: `
      <p class="lede">程式可以用來處理資料以取得資訊。<b>搜尋工具</b>有助於有效率地找到資訊，而<b>資料篩選系統</b>是在資料中找出資訊與辨識型樣的重要工具。</p>
      <p><b>篩選</b>只保留符合某個條件的元素，例如只保留串列中的正數，或只保留報名樂隊的學生：</p>
      ${code(M.FILTER_CODE)}
      <p>圖以紅色標出正在執行的那一行。每個 <code>n</code> 都會被測試；只有 <code>n &gt; 0</code> 的才會被附加。<code>positives</code> 最後是 ${list(F.out)}；0 不會被保留，因為 <code>0 &gt; 0</code> 是 false。</p>
      <p><b>轉換</b>會改變每個元素，例如把串列中的每個元素加倍，或在每筆學生紀錄中加上家長的電子郵件。先有 <code>doubled ← []</code>：</p>
      ${code(M.DOUBLE_CODE)}
      <p><code>doubled</code> 最後是 ${list(F.doubled)}。洞見可以來自對資料的轉譯與轉換，而且用程式轉換資料時，<b>型樣可能浮現</b>。程式設計師也用程式來篩選與清理資料。</p>`,
    cam: { target: [ST.filter - 0.1, 0.4, 0], az: -6, el: 4, dist: 37 }, lit: 'data', look: {}, scene: 'filter',
    fig: "篩選串列",
  },
  {
    kicker: '2.4', title: "合併與視覺化", sub: "由多個數得出一個數，以及圖表",
    body: `
      <p class="lede"><b>合併或比較</b>資料，是把許多值化簡成一個答案：把一串數字加總，或找出 GPA 最高的學生。<b>視覺化</b>則是把資料集顯示成圖表、圖形或其他視覺表示。</p>
      <p>某個社團記錄了 ${Ch.weeks.length} 週的報名人數（假設的）：<code>signups ← ${list(Ch.weeks)}</code>。</p>
      ${code(M.CHART_CODE)}
      <p>它顯示 <code>${Ch.total} ${Ch.most}</code>：${Ch.weeks.length} 週，總共 ${Ch.total} 人報名，最多的一週有 ${Ch.most} 人。<code>most</code> 從 <code>signups[1]</code>（第一個值）開始，而不是 0，所以即使每個值都是負數，它仍然有效。程式執行時，圖把每一週畫成一根長條：圖表隨著資料被讀入而成形。</p>
      <p>表格、圖解、文字和其他視覺工具，可以用來傳達從資料中得到的洞見與知識。<b>試算表</b>之類的程式，有助於有效率地組織資訊並找出趨勢。</p>
      <p>程式的使用方式是<b>迭代且互動</b>的：看圖表、提出新問題、再次篩選或轉換。合併資料來源、對資料做<b>分群</b>（把相似的項目歸在一起）以及對資料做<b>分類</b>（把項目分入各類別），都是用程式從資料中獲得洞見與知識的一部分。</p>`,
    cam: { target: [ST.chart - 0.5, 0, 0], az: -6, el: 4, dist: 38 }, lit: 'bars', look: {}, scene: 'chart',
    fig: "總和、最大值與圖表",
  },
];

export const PLATES = {
  rail: { text: "在二進位中，每個位置的值都是它右邊那一位的兩倍：右邊是 2<sup>0</sup> = 1，到位元組的最左邊是 2<sup>7</sup> = 128。", facts: () => [['places', M.PV(8).join(', ')], ["八個位值的總和", M.VALUES(8) - 1]] },
  tiles: { text: "八個位元，一個位元組。往上數時，最右邊的位元每一步都會翻轉；1 變成 0 時會進位到下一位，所以進位會向左傳遞。", facts: s => { const c = M.countAt(M.U(s, 'count')); return [['bits', M.toBin(c.v, 8)], ['value', c.v], ["翻轉的位元", [...M.toBin(c.v ^ c.prev, 8)].filter(b => b === '1').length]]; } },
  value: { text: "十進位值是位元為 1 的位置的位值之和：同樣的資料，翻譯成人可以閱讀的形式。", facts: s => { const c = M.countAt(M.U(s, 'count')); return [['binary', M.toBin(c.v, 8)], ['decimal', c.v]]; } },
  byte: { text: "八個位元。這個型樣本身並不會說明它是數字、字母還是顏色：由讀取它的程式決定。", facts: () => [['bits', M.BYTE.bits], ['bytes', 1]] },
  asnum: { text: "以二進位位值來讀，這個位元組是一個整數。", facts: () => [['value', `${M.PV(8).filter((_, i) => M.BYTE.bits[i] === '1').join(' + ')} = ${M.BYTE.v}`]] },
  aschar: { text: "字元編碼給每個字元一個數字。在 ASCII 以及擴充它的 Unicode 中，大寫字母 A 的編碼是 65。", facts: () => [['code', M.BYTE.v], ['character', M.BYTE.char]] },
  ascol: { text: "當作從 0（黑）到 255（白）的亮度來讀，這個位元組就是一個灰色像素。彩色像素通常用三個位元組：紅、綠、藍。", facts: () => [['brightness', `${M.BYTE.v}（最大 255）`]] },
  b2dbits: { text: "正在轉換的二進位數。位置從右邊起編號，由 0 開始。", facts: () => [['bits', B.bits], ["1 的位元", B.terms.length]] },
  reader: { text: "一次一個位置：位元乘以它的位值。0 不貢獻任何東西。", facts: s => { const c = M.scanAt(M.U(s, 'b2d')); return c.i >= 0 && c.i < 8 ? [['position', 7 - c.i], ["位值", M.PV(8)[c.i]], ['bit', B.bits[c.i]]] : [['position', '—']]; } },
  b2dsum: { text: "十進位值：各個 1 位元的位值相加。", facts: s => { const c = M.scanAt(M.U(s, 'b2d')); return [["目前總和", M.b2dSum(c.i, c.p)], ['final', B.v]]; } },
  d2bbits: { text: "正在寫下的位元，從最大的位值往下。", facts: s => { const c = M.scanAt(M.U(s, 'd2b')); return [["目前已寫", D.bits.slice(0, Math.max(0, Math.min(8, c.i + (c.p > 0.6 ? 1 : 0))))], ['result', D.bits]]; } },
  d2brem: { text: "還剩下要寫的部分。放得下的位值都會從中減掉；變成 0 時，其餘的位元都是 0。", facts: s => { const c = M.scanAt(M.U(s, 'd2b')); return [['remaining', M.d2bRem(c.i, c.p)], ["起始值", D.v]]; } },
  patterns: { text: "1、2、3 和 4 位元的所有型樣。每一欄都是前一欄的兩倍，一次在前面加 0，一次加 1，所以數量加倍。", facts: () => [1, 2, 3, 4].map(n => [n > 1 ? `${n} bits` : "1 位元", `${M.VALUES(n)} patterns`]) },
  reg: { text: `假設的計數器，固定 ${M.REG.bits} 位元：值為 0 到 ${M.REG.max}，不能再多。`, facts: s => { const r = M.regAt(M.U(s, 'limits')); return [['bits', M.toBin(r.v, 4)], ['value', r.v], ['largest', M.REG.max]]; } },
  nobit: { text: `${M.REG.max} + 1 = ${M.REG.max + 1} 需要第五個位元。沒有，所以進位遺失，計數器顯示 0：溢位。`, facts: () => [[`${M.REG.max} + 1 需要`, `${M.toBin(M.REG.max + 1, 5)}（5 位元）`], ['stored', M.toBin(0, 4)]] },
  fline: { text: `有 ${M.FRAC.bits} 個小數位元時，只能儲存 ${M.FRAC.q} 的倍數，即刻度線。`, facts: () => [['step', M.FRAC.q], ["從 0 到 1 的值", 2 ** M.FRAC.bits + 1]] },
  ftrue: { text: "我們原本要儲存的實數。", facts: s => [["真值", M.fracX(M.U(s, 'limits')).toFixed(4)]] },
  fstored: { text: "位元能存放的最接近的值。兩者的差距就是捨入誤差。", facts: s => { const x = M.fracX(M.U(s, 'limits')); return [['stored', M.stored(x).toFixed(3)], ["捨入誤差", Math.abs(M.stored(x) - x).toFixed(4)]]; } },
  wave: { text: "類比訊號：它的值平滑地改變，沒有階梯。", facts: () => [['kind', 'analog']] },
  samples: { text: "樣本：以固定間隔測量訊號，每個值四捨五入到位元所允許的最接近的等級。階梯就是數位近似。", facts: s => { const P = M.PASSES[M.sampleAt(M.U(s, 'sample')).k]; return [['samples', P.n], ["每個樣本的位元數", P.b], ['levels', P.levels], ["總位元數", P.total]]; } },
  scanner: { text: "取樣器每隔一個間隔測量一次，間隔固定。", facts: s => { const P = M.PASSES[M.sampleAt(M.U(s, 'sample')).k]; return [['interval', `訊號的 1/${P.n}`]]; } },
  row: { text: `${R.before} 個像素，每個一位元組（假設的）。同一種顏色的長連續段是冗餘，壓縮可以把它去掉。`, facts: () => [['pixels', R.before], ['bytes', R.before]] },
  runs: { text: "每一段連續像素存成一個計數和一種顏色。解碼時把每種顏色重複計數那麼多次：就是原來的那一列。", facts: () => [['encoded', R.code], ['bytes', R.after], ['lossless', 'yes']] },
  lbase: { text: "一列中的像素；長條的高度是像素的亮度。", facts: () => [['pixels', L.v.length]] },
  orig: { text: "原本的亮度，在這裡只當作灰色幽靈保留，供比較用。壓縮後的資料已不再包含它們。", facts: () => [['values', L.v.join(', ')]] },
  approx: { text: "每一對只存一個平均值；解碼時，這一對的兩個像素都得到這個平均值。", facts: () => [['stored', L.kept.join(', ')], ['bytes', `${L.v.length} → ${L.kept.length}`], ["改變的像素", L.changed], ["最大的改變", L.maxErr]] },
  points: { text: `${C.n} 個假設的日子。紅色的日子在 ${C.hot} °C 以上，藍色的日子較涼。`, facts: s => [["顯示的日子", M.corrAt(M.U(s, 'corr')).k], ["炎熱的日子", C.hotN]] },
  trend: { text: "趨勢：冰淇淋越多，曬傷越多。這是相關，不是因果：炎熱是兩者共同的原因。", facts: () => [['r', C.r.toFixed(2)]] },
  image: { text: "主要資料：照片的像素。", facts: () => [['pixels', Mt.w * Mt.h], ["像素資料", `${Mt.bytes} 位元組（每個像素 3 個）`]] },
  tag: { text: "關於照片的資料：它的名稱、日期、大小和標籤。編輯或刪除它不會動到像素。", facts: s => [['tags', M.metaAt(M.U(s, 'meta')).edit < 0.5 ? Mt.tags0 : Mt.tags1], ["改變的像素", 0]] },
  table: { text: "在開放欄位中輸入的內容：同一個城市被用好幾種方式拼寫、縮寫和大小寫。", facts: s => { const n = Math.min(Cl.rows.length, Math.floor(M.cleanAt(M.U(s, 'clean')).done + 0.5)); return [["已清理的列", `${n} of ${Cl.rows.length}`], ["清理前的拼法", Cl.before], ['after', Cl.after]]; } },
  flags: { text: "一個缺少的值（不完整）和一個不可能的值（無效）。清理只會標記它們，不會編造一個值。", facts: () => Cl.rows.filter(r => Cl.flag(r)).map(r => [r[0], `年齡「${r[1]}」：${Cl.flag(r)}`]) },
  sweep: { text: "清理的過程把每一種等價的拼法換成一個標準詞。意義不變。", facts: () => [["已改寫的資料", Cl.changed]] },
  pop: { text: "整個母體（假設的）。每個點是一個人；紅色和藍色是兩種意見。", facts: () => [['people', Bi.dots.length], ['red', pc(Bi.pop)]] },
  reach: { text: "民調唯一能觸及的人。不論其中有多少人回答，樣本都來自同一個來源，所以偏誤仍然存在。", facts: s => { const n = M.biasAt(M.U(s, 'bias')).n; return [['answers', n], ["回答中的紅色", n ? pc(M.biasShare(n)) : '—'], ["母體中的紅色", pc(Bi.pop)]]; } },
  data: { text: "正在被篩選的串列。FOR EACH 依序走訪它的項目，從第一個到最後一個。", facts: s => { const a = M.filterAt(M.U(s, 'filter')); return [['data', list(F.data)], ['n', a.i >= 0 ? neg(F.data[a.i]) : '—']]; } },
  out: { text: "結果：只有 n > 0 為 true 的項目，順序和原來相同。", facts: s => [['positives', list(F.out.slice(0, M.filterAt(M.U(s, 'filter')).n))]] },
  nvar: { text: "迴圈變數：依序取 data 的每個項目，是其值的副本。", facts: s => { const a = M.filterAt(M.U(s, 'filter')); return [['n', a.i >= 0 ? neg(F.data[a.i]) : '—']]; } },
  bars: { text: "圖表：每週一根長條，程式讀到每個值時就畫出來。", facts: s => [["已畫出的週數", Math.floor(M.chartAt(M.U(s, 'chart')).bars)], ['data', list(Ch.weeks)]] },
  most: { text: "到目前為止看到的最大值。每個新值都與它比較，更大就取代它。", facts: s => [['most', Ch.weeks[M.chartAt(M.U(s, 'chart')).best]]] },
  vars: { text: "total 把每個值加起來；most 保留最大的。這是把許多值合併成一個的兩種方式。", facts: s => { const a = M.chartAt(M.U(s, 'chart')); return [['total', a.total], ['most', Ch.weeks[a.best]]]; } },
};
