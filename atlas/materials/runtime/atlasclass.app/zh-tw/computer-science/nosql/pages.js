// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

const code = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const n0 = M.N0, pc = v => `${Math.round(v * 100)}%`, f2 = v => v.toFixed(2);
const S = M.SCALE, D = M.DOCS, K = M.KV, G = M.G, C = M.COL, P = M.SP, W = M.WH, T = M.ETL, Cu = M.CUBE, Mi = M.MINE, Sh = M.SHARD, Cp = M.CAP;

export const PAGES = [
  {
    kicker: "第 12 章 · IB Computer Science HL", title: "非關聯式資料庫", sub: "NoSQL、資料倉庫與分散式資料",
    body: `
      <p class="lede">關係表適合大多數資料。但是，一個有一億使用者的網路服務、一個社交網路，或者要分析十年的銷售資料，可能需要把資料以別的形態，同時存放在許多台機器上。</p>
      <p>圖中展示了同一位客戶的四種存放方式：作為某個鍵下的一個值、作為巢狀文件、放在分成若干族的欄中，以及作為圖中的一個節點。每種形態會讓一些問題變得很快，讓另一些問題變得很慢。</p>
      <p>本章對應 IB 資訊科學 A3.4（HL）：替代型資料庫、資料倉庫及其支持的分析（OLAP、ETL、資料挖掘），以及分散式資料庫與它們的取捨。所有資料集都是假想的。</p>`,
    cam: { target: [ST.title, -0.3, 0], az: -8, el: 6, dist: 35 }, lit: 't1', look: {}, scene: 'title',
    fig: "一位顧客，四種形態",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "關聯式資料庫的局限", sub: "縱向擴展與橫向擴展",
    body: `
      <p class="lede">關聯式 DBMS 是為在一台伺服器上執行、並保證每個交易都滿足 ACID 而設計的。到了極大的規模，這種設計會碰到三個限制。</p>
      <p><b>擴展。</b>圖中，需求從每秒 ${n0(S.demand[0])} 個請求翻倍到 ${n0(S.demand.at(-1))} 個。<b>縱向擴展</b>（垂直擴展）是買一台更大的伺服器，但即使最大的也有上限，這裡是 ${n0(S.big)}：在 ${n0(S.demand.at(-1))} 時，它每秒要拒絕 ${n0(S.dropped.at(-1))}。<b>橫向擴展</b>（水平擴展）是增加普通伺服器，每台 ${n0(S.node)}，隨著需求增長加到 ${S.out.join(', ')} 台，沒有上限，但需要協調的機器更多了。</p>
      <p><b>跨機器的連接。</b>表一旦被拆分到許多伺服器上，連接就必須透過網路收集列，而在多台伺服器之間保持 ACID 交易很慢。</p>
      <p><b>固定的模式。</b>表的每一列都有相同的欄位；改變一張巨大表的結構是一項大操作。各條記錄各不相同的資料，或以新形態到來的資料，很難放進去。</p>
      <p><b>NoSQL</b>（“不僅僅是 SQL”）資料庫放寬了其中一些限制：靈活的模式或沒有模式、把資料放在一起儲存因而不需要連接，以及為橫向擴展而設計。多數為此放棄了一些一致性或查詢能力。</p>`,
    cam: { target: [ST.scale, 0.3, 0], az: -8, el: 6, dist: 29 }, lit: 'scaleout', look: {}, scene: 'scale',
    fig: "一台大伺服器，還是許多台",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "文件資料庫", sub: "自描述的巢狀記錄",
    body: `
      <p class="lede"><b>文件資料庫</b>（如 MongoDB）把每條記錄存成一個<b>文件</b>，通常是 JSON：欄位與值，可以巢狀列表與更多的文件。文件被分組放進集合，同一個集合裡的兩個文件不必有相同的欄位。</p>
      ${code(D.json)}
      <p>Ana 的訂單被<b>嵌入</b>她的文件裡，所以讀取一位客戶及其所有訂單只需一次查找，不需要連接。圖中，Ben 有電話，沒有郵箱也沒有訂單；Cai 有一個別人都沒有的 <code>vip</code> 欄位（${D.fields.join(', ')} 個頂層欄位）。查詢 <code>find({ "orders.items": "ink" })</code> 會深入巢狀的列表，找到 ${D.filter(d => d.orders.some(o => o.items.includes('ink'))).length} 位客戶。</p>
      <p>在 Python 中，文件是一個字典，<code>doc["orders"][0]["total"]</code> 是 ${D[0].orders[0].total}；在 Java 中，是 <code>Map&lt;String, Object&gt;</code>，或者每種文件類型一個類。</p>
      <p>適用於：商品目錄、內容、使用者資料、形態多變的資料。代價：資料在文件之間重複（產品名稱被複製進每個訂單），而且涉及許多文件之間關係的查詢比 SQL 連接更難。</p>`,
    cam: { target: [ST.doc - 0.4, 0.0, 0], az: -8, el: 6, dist: 30 }, lit: 'nested', look: {}, scene: 'doc',
    fig: "帶巢狀訂單的文件",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "鍵值儲存", sub: "一個鍵，一個值，即刻找到",
    body: `
      <p class="lede"><b>鍵值儲存</b>（如 Redis 或 DynamoDB）是最簡單的 NoSQL 模型：一本巨大的字典。每個值存放在一個唯一的鍵下，僅有的操作是 <code>PUT(key, value)</code>、<code>GET(key)</code> 與 <code>DELETE(key)</code>。儲存不會查看值的內部。</p>
      <p>查找很快，因為<b>雜湊函式</b>能把鍵直接變成位置。圖中的雜湊是鍵的字元碼之和，桶號是這個和 mod ${K.buckets}:</p>
      <table class="data"><tr><th>鍵</th><th>雜湊</th><th>桶</th></tr>${K.keys.map((k, i) => `<tr><td>${k}</td><td>${K.h[i]}</td><td>${K.b[i]}</td></tr>`).join('')}</table>
      <p>所以 <code>GET ${K.keys[3]}</code> 直接去桶 ${K.b[3]}，不用搜尋其他的桶：不管有多少個鍵，平均都只要固定的步數。兩個鍵可能落進同一個桶（<b>衝突</b>，這裡是 ${K.keys.filter((_, i) => K.b[i] === 2).join(' and ')}），這時桶裡就同時存放兩者。</p>
      <p>在 Python 中這就是 <code>dict</code>（<code>store["cart:17"] = ["pen", "ink"]</code>）；在 Java 中是 <code>HashMap&lt;String, String&gt;</code>。適用於：會話、快取、購物車、設定。做不到：依鍵以外的任何條件搜尋（“所有含墨水的購物車”）。</p>`,
    cam: { target: [ST.kv - 0.6, 0.3, 0], az: -8, el: 6, dist: 30 }, lit: 'hashfn', look: {}, scene: 'kv',
    fig: "鍵被雜湊到桶中",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "圖資料庫", sub: "把關係當作一等資料",
    body: `
      <p class="lede"><b>圖資料庫</b>（如 Neo4j）儲存<b>節點</b>（事物，帶屬性）與<b>邊</b>（關係，也可以帶屬性）。每個節點直接保存對鄰居的引用，所以沿著一個關係走只是一步，而不是一次搜尋。</p>
      <p>圖中通過沿邊向外走（廣度優先搜尋）找出 Ana 朋友的朋友：一跳之外有 ${G.h1.length} 人（${G.h1.join(', ')}），然後兩跳之外有 ${G.h2.length} 人（${G.h2.join(', ')}）。</p>
      ${code(["def friends_of_friends(graph, start):", "    hop1 = set(graph[start])", "    hop2 = set()", "    for f in hop1:", "        hop2 |= set(graph[f])", "    return hop2 - hop1 - {start}"])}
      <p>在關聯式資料庫中，同樣的問題要把 Friendships 表與它自己連接，每一跳連接一次；對幾百萬人做“六跳以內”的查詢會很慢，而圖遍歷只存取它到達的那些節點。</p>
      <p>適用於：社交網路、推薦（“買了這個的人……”）、詐騙團夥、路線規劃、知識圖譜。代價：不太適合對所有記錄求總數，也較難分散到多台伺服器上，因為邊會在伺服器之間穿過。</p>`,
    cam: { target: [ST.graph + 0.2, 0.4, 0], az: -8, el: 6, dist: 27 }, lit: 'gedges', look: {}, scene: 'graph',
    fig: "朋友的朋友",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "欄族儲存", sub: "依欄式儲存資料",
    body: `
      <p class="lede"><b>欄族</b>（寬欄）資料庫（如 Cassandra 或 HBase）把欄分組為存放在一起的族，並讓每一列有自己的一組欄，需要時可以有上百萬欄。一個相關的想法是<b>欄式儲存</b>，它在磁碟上把每一欄的值放在一起，而不是把每一列的值放在一起。</p>
      <p>圖中的表有 ${n0(C.rows)} 列、${C.cols} 欄，每格 ${C.bytes} 位元組：共 ${C.mb(C.table)} MB。要計算 <code>AVG(price)</code>，<b>列式儲存</b>必須把每一列完整讀出來才能拿到其中的價格，一共 ${C.mb(C.table)} MB。<b>欄式儲存</b>只讀價格這一欄，${C.mb(C.one)} MB，少了 ${C.ratio} 倍，而且同一類型的值挨在一起，壓縮效果也好。</p>
      <p>代價則在另一邊：寫入或讀取一整條記錄，要碰到每一欄的檔案。所以列式儲存適合交易（插入一個訂單、讀取一位客戶），欄式儲存適合分析（對幾百萬列求某個欄位的總和）。</p>
      <p>寬欄式儲存是為橫向擴展到許多伺服器、承受極高的寫入速率而建的：感測器讀數、事件日誌、訊息。</p>`,
    cam: { target: [ST.column, 0.4, 0], az: -8, el: 6, dist: 25 }, lit: 'cread', look: {}, scene: 'column',
    fig: "讀取多列，或一欄",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "空間資料庫、記憶體資料庫與雲資料庫", sub: "資料在哪裡、如何存放",
    body: `
      <p class="lede">有些資料庫與其說由資料模型來定義，不如說由它們為何而建來定義。</p>
      <p><b>空間資料庫</b>（如 PostGIS）儲存點、線與區域，並回答與位置有關的問題：“離我 ${P.r} km 以內有什麼？”“這個地址屬於哪個配送區？”<b>空間索引</b>避免去測量到每一個對象的距離。圖中，網格索引把地圖分成 ${P.grid * P.grid} 個格子；只有搜尋圓覆蓋到的 ${P.cells.length} 個格子才可能有答案，所以 ${P.n} 個地點中只檢查了 ${P.checked} 個，找到 ${P.hits} 個。（真實的系統使用更精細的結構，如 R 樹。）</p>
      <p><b>記憶體資料庫</b>（如 Redis）把資料放在記憶體（RAM）裡，而不是磁碟上。讀取主存大約比讀取固態硬子還快一千倍，所以它適合快取、排行榜與實時競價。RAM 會丟失資料而且昂貴，所以這類系統也會把日誌或快照寫到磁碟上，以便斷電後還能恢復。</p>
      <p><b>雲資料庫</b>由服務商執行，作為服務出租：不用買硬體，容量依需增長，備份與複製由對方處理。作為回報：持續的費用、依賴服務商與網路，以及資料存放在另一個組織的控制之下，可能還處在另一個國家的司法管轄之內。</p>`,
    cam: { target: [ST.spatial + 0.6, 0.2, 0], az: -8, el: 6, dist: 27 }, lit: 'spindex', look: {}, scene: 'spatial',
    fig: "網格索引上的半徑搜尋",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "資料倉庫", sub: "為分析而匯集的歷史資料",
    body: `
      <p class="lede">支撐企業日常運轉的資料庫是<b>操作型</b>資料庫，為<b>聯機交易處理</b>（OLTP）而建：對當前資料做大量小規模的讀寫。<b>資料倉庫</b>則是為分析而建的獨立儲存：使用者少，在多年的歷史資料上做巨大的只讀查詢。</p>
      <table class="data"><tr><th></th><th>操作型資料庫</th><th>資料倉庫</th></tr>
        <tr><td>目的</td><td>運轉當下的業務</td><td>隨時間分析業務</td></tr>
        <tr><td>資料</td><td>當前的，原地更新</td><td>歷史的，追加</td></tr>
        <tr><td>查詢</td><td>多而小，讀與寫</td><td>少而大，只讀</td></tr>
        <tr><td>設計</td><td>正規化</td><td>常為快速讀取而反正規化</td></tr></table>
      <p>倉庫中的資料是<b>面向主題的</b>（圍繞銷售、客戶、產品來組織）、<b>集成的</b>（來自多個來源，統一成一致的格式）、<b>隨時間變化的</b>（每條記錄都關聯一個日期，因此可以追蹤趨勢）以及<b>非易失的</b>（載入進來之後就不再改動）。</p>
      <p>圖中有三個系統每夜載入：${W.src.map(([n, r]) => `${n.toLowerCase()} ${n0(r)}`).join(', ')} 列，每夜 ${n0(W.night)}。經過 ${W.nights} 夜，倉庫裡有 ${n0(W.total)} 列，而操作型系統從未被分析人員的查詢拖慢。</p>`,
    cam: { target: [ST.warehouse - 0.8, -0.2, 0], az: -8, el: 6, dist: 32 }, lit: 'whstore', look: {}, scene: 'warehouse',
    fig: "每晚向倉庫載入資料",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "提取、轉換、載入", sub: "把資料送進倉庫",
    body: `
      <p class="lede"><b>ETL</b> 是資料到達倉庫的方式。<b>抽取</b>（Extract）從源系統複製記錄；<b>轉換</b>（Transform）清洗它們，並轉成倉庫統一的格式；<b>載入</b>（Load）把它們寫進去。</p>
      <p>圖中的 ${T.src.length} 條記錄來自三個互不一致的系統：</p>
      <table class="data"><tr><th>來源</th><th>日期</th><th>金額</th><th>客戶</th></tr>${T.src.map(r => `<tr><td>${r.from}</td><td>${r.date}</td><td>${r.amount || '(blank)'}</td><td>${r.email}</td></tr>`).join('')}</table>
      <p>轉換規則：歐盟商店寫成 日/月，美國商店寫成 月/日，所以兩者都變成 ISO 日期（<code>${T.out[0].date}</code>）；歐元依假想的每歐元 $${T.rate} 換成美元（€20.00 → $${f2(T.out[0].usd)}）；郵箱統一轉為小寫，這樣“ANA@…”和“ana@…”算同一位客戶；沒有金額的記錄被拒絕，留待檢查，而不是去猜。</p>
      <p>共載入 ${T.loaded.length} 條記錄，合計 $${f2(T.total)}，來自 ${T.customers} 位客戶；${T.rejected} 被拒絕。如果沒有轉換，倉庫會數出 ${new Set(T.src.map(r => r.email)).size} 位客戶，還會把 11/03 與 03/11 當成不同的日子。</p>
      <p>有些系統先載入，再在倉庫內部轉換（ELT）。無論哪種，資料質量的成敗都取決於轉換這一步。</p>`,
    cam: { target: [ST.etl + 1.0, 0.3, 0], az: -8, el: 6, dist: 35 }, lit: 'etlrows', look: {}, scene: 'etl',
    fig: "資料在進入時被清洗",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "OLAP", sub: "對資料立方體進行切片與上卷",
    body: `
      <p class="lede"><b>聯機分析處理</b>（OLAP）讓分析人員同時沿著多個<b>維度</b>探索倉庫資料。資料被想象成一個<b>立方體</b>：這裡是依產品（${Cu.prod.join(', ')}）、地區（${Cu.reg.join(', ')}）與季度劃分的銷售額：共 ${Cu.cells} 個單元格，總計 ${Cu.total} 件。</p>
      <ul><li><b>切片</b>：固定一個維度。僅 Q2 就是一張 ${Cu.prod.length} × ${Cu.reg.length} 的表，共 ${Cu.sliceTotal} 件：</li></ul>
      <table class="data"><tr><th>Q2</th>${Cu.reg.map(r => `<th>${r}</th>`).join('')}</tr>${Cu.prod.map((p, i) => `<tr><td>${p}</td>${Cu.sliceT[i].map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</table>
      <ul><li><b>切塊</b>：選出一個子立方體，例如 Q1–Q2 期間北區的鋼筆與便箋本。</li>
        <li><b>上卷</b>：把一個維度匯總掉。把地區與季度加起來，得到每種產品全年的銷量：${Cu.prod.map((p, i) => `${p} ${Cu.byProdYear[i]}`).join(', ')}。加成季度：${Cu.qtr.map((q, i) => `${q} ${Cu.byQtr[i]}`).join(', ')}。</li>
        <li><b>下鑽</b>：反過來，從全年到各季度，或從一個季度到各月。</li>
        <li><b>旋轉</b>：交換哪些維度作列、哪些作欄。</li></ul>
      <p>OLAP 回答的是人們已經知道該問的問題。接下來的資料挖掘，則尋找沒人問過的模式。</p>`,
    cam: { target: [ST.olap + 1.0, 0.4, 0], az: -26, el: 16, dist: 26 }, lit: 'cubeop', look: {}, scene: 'olap',
    fig: "一個被切片與上卷的銷售立方體",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "資料挖掘", sub: "找出沒人問起的模式",
    body: `
      <p class="lede"><b>資料挖掘</b>自動在大資料集中搜尋有用的模式。它的主要任務：</p>
      <ul><li><b>分類</b>：把記錄分到已知的類別（是否詐騙），從以往的例子中學習。</li>
        <li><b>聚類</b>：在沒有給定類別的情況下，把相似的記錄分組（客戶細分）。</li>
        <li><b>關聯規則</b>：一起出現的物品或事件。</li>
        <li><b>異常檢測</b>：與其餘記錄不同的記錄（一筆不尋常的刷卡交易）。</li>
        <li><b>迴歸與預測</b>：預測一個數，例如下個月的銷售額。</li></ul>
      <p>圖中在 ${Mi.n} 個購物籃中挖掘規則 <b>${Mi.a} → ${Mi.b}</b>。用兩個度量來判斷它：</p>
      <p><b>支持度</b> = 同時含兩者的購物籃 ÷ 全部購物籃 = ${Mi.both} ÷ ${Mi.n} = ${Mi.support}：這個模式有多常見。<br><b>信賴度</b> = 同時含兩者的購物籃 ÷ 含 ${Mi.a} 的購物籃 = ${Mi.both} ÷ ${Mi.nA} = ${Mi.conf}：規則適用時，它有多常成立。</p>
      <p>奶油本來就在 ${Mi.n} 個購物籃中的 ${Mi.nB} 個裡，即 ${Mi.nB / Mi.n}，所以這條規則把它出現的機率從 ${Mi.nB / Mi.n} 提高到 ${Mi.conf}（<b>提升度</b>為 ${Mi.lift}）。商店可以把它們擺在一起，或者買一樣送另一樣。挖掘出的模式是相關性，不是因果，而挖掘個人資料會引出 A4.4 中的隱私問題。</p>`,
    cam: { target: [ST.mining + 0.4, 0.0, 0], az: -8, el: 6, dist: 28 }, lit: 'rule', look: {}, scene: 'mining',
    fig: "購物籃中的關聯規則",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "分散式資料庫", sub: "一個資料庫分布在多台機器上",
    body: `
      <p class="lede"><b>分散式資料庫</b>把一個邏輯上的資料庫存放在多台伺服器上，通常還在多個地點，並向使用者呈現為一個整體。</p>
      <p><b>分區</b>（分片）把資料拆開：這裡用列鍵 mod ${Sh.nodes} 來選伺服器，所以 ${Sh.nodes} 台伺服器各存 ${Sh.rows} 列中的 ${Sh.per} 列，各承擔三分之一的工作。<b>複製</b>保留副本：每個分片也被複製到下一台伺服器，所以每一列都在 ${Sh.rf} 台伺服器上，每台伺服器存 ${Sh.held} 列。當伺服器 2 出故障時，每一列仍然在某台正常執行的伺服器上。</p>
      <p>好處：增加伺服器就能提高容量與速度；沒有單點故障；資料可以放在靠近使用者的地方（延遲更低），或放在規定的國家。代價：設計與執行更複雜；跨伺服器的查詢與交易更慢；而讓各副本保持同步，正是下一頁的難題。</p>
      <p>同樣的想法也能讓關聯式資料庫跨伺服器執行；多數 NoSQL 系統從一開始就圍繞它們來設計。</p>`,
    cam: { target: [ST.shard, 0.2, 0], az: -8, el: 6, dist: 33 }, lit: 'replicas', look: {}, scene: 'shard',
    fig: "列被分片並複製",
  },
  {
    kicker: "A3.4 · IB Computer Science HL", title: "一致性還是可用性？", sub: "CAP 權衡",
    body: `
      <p class="lede">副本之間透過網路把每次寫入複製給對方。如果網路發生<b>分區</b>，副本彼此到達不了，那麼到達一個副本的寫入就傳不到其餘副本，系統必須做出選擇。</p>
      <p>圖中的兩個副本都保存 x = ${Cp.x0}。鏈路中斷，一個客戶端向 A 寫入 x = ${Cp.x1}。</p>
      <ul><li><b>一致性優先（CP）</b>：A 拒絕這次寫入（或 B 拒絕讀取），直到鏈路恢復。給出的每個答案都是最新的，但有些請求得不到答案。</li>
        <li><b>可用性優先（AP）</b>：A 接受這次寫入，B 繼續以 x = ${Cp.x0} 回答讀取，這個值現在已經過時。鏈路恢復後，B 追趕上來：<b>最終一致性</b>。</li></ul>
      <p><b>CAP 定理</b>精確地表述了這一點：發生網路分區時，分散式系統不能同時保證一致性（每次讀取都看到最新的寫入）與可用性（每個請求都得到響應）。真實的網路中無法排除分區，所以選擇的是在分區<i>期間</i>放棄什麼；網路正常時，系統可以兩者兼顧。</p>
      <p>銀行餘額應該是 CP：寧可拒絕，也不要讓錢被花兩次。社交媒體的點贊數可以是 AP：短暫過時無傷大雅。許多 NoSQL 系統選擇可用性，並提供 <b>BASE</b>（基本可用、軟狀態、最終一致）來代替 ACID。</p>`,
    cam: { target: [ST.cap, 0.6, 0], az: -8, el: 6, dist: 28 }, lit: 'link', look: {}, scene: 'cap',
    fig: "一次分區，兩種選擇",
  },
];

export const PLATES = {
  t0: { text: "鍵值儲存：一個值只能通過它的鍵找到，僅此而已。", facts: () => [['lookup', "只能依鍵查找"]] },
  t1: { text: "文件儲存：一條自描述的記錄，可以巢狀列表與子文件。", facts: () => [['schema', 'flexible']] },
  t2: { text: "欄族儲存：欄被分組存放在一起；各列的欄可以不同。", facts: () => [['strength', "龐大而稀疏的表"]] },
  t3: { text: "圖儲存：節點以及節點之間的邊。", facts: () => [['strength', "沿關係查找"]] },
  scaleup: { text: "縱向擴展：換一台更強大的伺服器。簡單，但有上限。", facts: s => { const k = M.scaleAt(M.U(s, 'scale')).k; return [['demand', n0(S.demand[k])], ['served', n0(S.up[k])], ["背向光", n0(S.dropped[k])]]; } },
  scaleout: { text: "橫向擴展：更多普通伺服器分擔負載。", facts: s => { const k = M.scaleAt(M.U(s, 'scale')).k; return [['demand', n0(S.demand[k])], ['servers', S.out[k]], ['capacity', n0(S.out[k] * S.node)]]; } },
  docs: { text: "一個文件集合。每個文件帶著自己的欄位名，所以文件之間可以不同。", facts: () => D.map((d, i) => [d._id, `${D.fields[i]} fields`]) },
  nested: { text: "Ana 的訂單就在她的文件裡面：一次讀取就傳回客戶與每一個訂單。", facts: () => D[0].orders.map(o => [o.id, `$${o.total.toFixed(2)}`]) },
  buckets: { text: "儲存槽位。鍵的雜湊決定它的桶，所以查找直接去那裡。", facts: () => Array.from({ length: K.buckets }, (_, b) => [`bucket ${b}`, K.keys.filter((_, i) => K.b[i] === b).join(', ') || 'empty']) },
  hashfn: { text: "雜湊把鍵變成一個數；對桶數取模，就是一個位置。", facts: s => { const i = Math.min(K.keys.length - 1, Math.floor(M.kvAt(M.U(s, 'kv')).k)); return [['key', K.keys[i]], ['hash', K.h[i]], ['bucket', K.b[i]]]; } },
  kvpairs: { text: "每個鍵與它的值一起存放。值是不透明的：儲存無法在其中搜尋。", facts: () => K.keys.slice(0, 3).map((k, i) => [k, K.vals[i]]) },
  gnodes: { text: "人作為節點。紅色：離 Ana 一跳；藍色：兩跳。", facts: () => [["1 跳", G.h1.join(', ')], ["2 跳", G.h2.join(', ')]] },
  gedges: { text: "每條邊都被存成一個直接的連結，所以沿著它走不需要搜尋或連接。", facts: () => [['edges', G.edges.length]] },
  cgrid: { text: "表的一部分。每一塊是一個值。", facts: () => [['rows', n0(C.rows)], ['columns', C.cols], ['size', `${C.mb(C.table)} MB`]] },
  cread: { text: "為了計算 AVG（price），查詢從磁碟上讀取的內容。", facts: s => { const h = M.colAt(M.U(s, 'column')).h; return [['layout', h ? "依欄" : "依列"], ['read', `${h ? C.mb(C.one) : C.mb(C.table)} MB`]]; } },
  sppoints: { text: "帶座標儲存的地點。", facts: () => [['places', P.n]] },
  spindex: { text: "網格索引：把地圖分成格子。只搜尋圓碰到的格子。", facts: () => [['cells', P.grid * P.grid], ['searched', P.cells.length], ["已檢查的地點", `${P.checked} of ${P.n}`]] },
  spring: { text: "查詢：使用者半徑範圍內的每一個地點。", facts: () => [['radius', `${P.r} km`], ['found', P.hits]] },
  whsrc: { text: "操作型系統：運轉業務，只保留當前資料。", facts: () => W.src.map(([n, r]) => [n, `${n0(r)} rows/day`]) },
  whstore: { text: "倉庫：每夜的資料作為帶日期的一層追加進來，從不編輯。", facts: s => { const a = M.whAt(M.U(s, 'warehouse')), n = Math.min(5, a.night + (a.w > 0.6 ? 1 : 0)); return [["已載入的夜數", n], ['rows', n0(n * W.night)]]; } },
  etlstage: { text: "抽取從源頭複製；轉換清洗並轉換；載入寫入倉庫。", facts: () => [['sources', 3]] },
  etlrows: { text: "轉換前後的記錄。", facts: () => [['loaded', T.loaded.length], ['rejected', T.rejected], ['total', `$${f2(T.total)}`]] },
  cube: { text: "作為立方體的銷售額：每個小方塊是一種產品、一個地區與一個季度。", facts: () => [['cells', Cu.cells], ["總件數", Cu.total]] },
  cubeop: { text: "切片固定一個維度；上卷把一個維度匯總掉。", facts: s => { const k = M.olapAt(M.U(s, 'olap')).k; return k === 1 ? [['slice', 'Q2'], ['total', Cu.sliceTotal]] : Cu.prod.map((p, i) => [p, Cu.byProdYear[i]]); } },
  baskets: { text: "購物籃：被挖掘的交易。", facts: () => [['baskets', Mi.n]] },
  rule: { text: `如果一個購物籃裡有 ${Mi.a}，它往往也有 ${Mi.b}。`, facts: () => [['support', Mi.support], ['confidence', Mi.conf], ['lift', Mi.lift]] },
  nodes: { text: "共同保存一個資料庫的伺服器。", facts: () => [['servers', Sh.nodes], ["每個的列數", Sh.held]] },
  rows: { text: `主副本：列鍵 mod ${Sh.nodes} 選出伺服器。`, facts: () => [0, 1, 2].map(n => [`server ${n + 1}`, Sh.home.map((h, i) => h === n ? i + 1 : 0).filter(Boolean).join(', ')]) },
  replicas: { text: "副本放在下一台伺服器上，所以一台故障不會丟失任何資料。", facts: () => [["每列的副本數", Sh.rf]] },
  replicaA: { text: "接收寫入的副本。", facts: s => [['x', M.capAt(M.U(s, 'cap')).a]] },
  replicaB: { text: "提供讀取的副本。", facts: s => [['x', M.capAt(M.U(s, 'cap')).b]] },
  link: { text: "副本通過這條鏈路把每次寫入複製給對方。分區會把它切斷。", facts: s => [['link', M.capAt(M.U(s, 'cap')).cut > 0.5 ? 'cut' : 'up'], ['choice', M.capAt(M.U(s, 'cap')).h ? 'availability' : 'consistency']] },
  write: { text: `一個客戶端在副本 A 設定 x = ${Cp.x1}；另一個在 B 讀取 x。`, facts: () => [['write', `x = ${Cp.x1}`]] },
};
