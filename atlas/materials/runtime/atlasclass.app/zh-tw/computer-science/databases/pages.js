// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number, table and query comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

const code = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const tbl = (cols, rows, pk = []) => `<table class="data"><tr>${cols.map((c, i) => `<th>${pk.includes(i) ? `<u>${c}</u>` : c}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</table>`;
const S = M.STUDENTS, C = M.COURSES, T = M.TEACHERS, EN = M.ENROL, F = M.FLAT, G = M.AGG.groups, B = M.BANK, VW = M.VIEW;
const f1 = v => v.toFixed(1), f2 = v => v.toFixed(2);

export const PAGES = [
  {
    kicker: "第 10 章 · IB Computer Science", title: "資料庫", sub: "表、鍵、正規化與 SQL",
    body: `
      <p class="lede">資料庫把每個事實只保存一次，放在它應在的表中，並用鍵把各表連接起來，這樣程式就能提出精確的問題並得到一個一致的答案。</p>
      <p>圖是一個小型學校資料庫，整章都用它：<b>Students</b>、<b>Courses</b>、<b>Teachers</b>，以及 <b>Enrolments</b>，後者記錄哪名學生修哪門課程以及成績（1–7）。每次一條選課記錄，它的鍵伸向其他幾張表，四列簡短的資料拼出一整句資訊。</p>
      <p>本章面向 IB Computer Science 主題 A3：資料庫基礎（A3.1）、資料庫設計（A3.2）與用 SQL 進行資料庫程式設計（A3.3）。最後三頁，即聚合函式、檢視與交易，僅限 HL。這裡所有的資料集都是假設的。</p>`,
    cam: { target: [ST.title - 0.45, 0.4, 0], az: -8, el: 6, dist: 37 }, lit: 'tlinks', look: {}, scene: 'title',
    fig: "一個學校資料庫",
  },
  {
    kicker: "A3.1 · IB Computer Science", title: "為什麼要用資料庫？", sub: "資料、資訊，以及每個事實的唯一一份副本",
    body: `
      <p class="lede"><b>資料</b>是原始的值（B12、6、Ms Rao）；<b>資訊</b>是在上下文中被賦予意義的資料（“Ms Rao 在 B12 房間教課”）。<b>資料庫</b>是有組織的、持久的相關資料集合，由<b>資料庫管理系統</b>（DBMS）管理，它負責儲存資料、回答查詢、執行規則，並控制誰可以讀取或修改什麼。</p>
      <p>圖的左邊是一個<b>平面檔案</b>：一張寬表，每條選課記錄一列。Ms Rao 的房間被複製到她所教課程的每一列中，共 ${F.copies.length} 次。這種重複就是<b>資料冗餘</b>。當她搬到 ${F.newRoom} 時，一次倉促的編輯改了 ${F.edited} 份副本，漏掉了 ${F.missed.length} 份：現在文件說了兩種不同的話，這就是<b>資料一致性</b>的喪失（一種<i>更新異常</i>）。</p>
      <p><b>關聯式資料庫</b>把每個事實只存一次。她的房間只存在 Teachers 的一列裡；修改它只需一次更新，每個需要它的查詢都會看到新的值。</p>
      <p>好處：冗餘更少，一致性與完整性由 DBMS 強制保證，多使用者同時使用，透過存取權限保證安全，並且有查詢語言。代價：設計的工作量、需要執行與維護的 DBMS，以及需要用連接把拆開的東西重新組合起來。</p>`,
    cam: { target: [ST.flat - 0.7, 0.4, 0], az: -8, el: 6, dist: 34 }, lit: 'flatcopies', look: {}, scene: 'flat',
    fig: "一個事實，六份副本",
  },
  {
    kicker: "A3.1 · IB Computer Science", title: "表、記錄與欄位", sub: "以及主鍵",
    body: `
      <p class="lede">關聯式資料庫是一組<b>表</b>（關係）。每條<b>記錄</b>（列、元組）是一個事物，比如一名學生；每個<b>欄位</b>（欄、屬性）是每條記錄的一個屬性，比如每名學生的姓名。</p>
      ${tbl(S.cols, S.rows, [0])}
      <p><b>主鍵</b>（帶底線）是其值能唯一確定一條記錄的欄位或欄位集合。它必須<b>唯一</b>，並且<b>永不為空</b>（null）。姓名不適合做鍵，因為兩名學生可能同名；而生成的 <code>student_id</code> 是個好鍵。</p>
      <p>圖先點亮一條記錄，再點亮一個欄位，然後點亮鍵。最後，一個 <code>student_id</code> 為 ${M.DUP[0]} 的新列到來：這個鍵已經屬於 ${M.student(M.DUP[0])[1]}，所以 DBMS 拒絕這次插入。這就是<b>實體完整性</b>。</p>
      <p><b>候選鍵</b>是任何可以充當主鍵的欄位集合；<b>輔助鍵</b>是用來搜尋或排序的欄位，不必唯一（如 <code>name</code>）。</p>`,
    cam: { target: [ST.parts - 1.0, 0.4, 0], az: -8, el: 6, dist: 30 }, lit: 'precord', look: {}, scene: 'parts',
    fig: "記錄、欄位、鍵",
  },
  {
    kicker: "A3.1 · IB Computer Science", title: "外來鍵與複合鍵", sub: "表如何相互指向",
    body: `
      <p class="lede"><b>外來鍵</b>是一張表中的欄位，其值必須與另一張表的主鍵匹配。關聯式資料庫就是這樣在不複製資料的情況下連接各列的。</p>
      <p>在 Enrolments 中，<code>student_id</code> 是指向 Students 的外來鍵，<code>course_id</code> 是指向 Courses 的外來鍵。圖依次走過 ${EN.rows.length} 條選課記錄：每條記錄的鍵伸向它所指的那一名學生與那一門課程。</p>
      <p>這兩個欄位在 Enrolments 中都不唯一：學生 101 出現了兩次，CS 出現了 ${EN.rows.filter(r => r[1] === 'CS').length} 次。但<i>這一對</i>（<code>student_id</code>、<code>course_id</code>）是唯一的，所以它就是主鍵。由兩個或更多欄位組成的鍵稱為<b>複合鍵</b>（也叫組合鍵或連接鍵）。</p>
      <p><b>參照完整性</b>：每個外來鍵的值都必須作為主鍵存在於它所指向的表中。DBMS 會拒絕對一門不存在的課程的選課記錄，也會拒絕（或級聯）刪除仍被選課記錄引用的課程。</p>`,
    cam: { target: [ST.keys - 0.5, 0.5, 0], az: -8, el: 6, dist: 35 }, lit: 'klinks', look: {}, scene: 'keys',
    fig: "起指向作用的鍵",
  },
  {
    kicker: "A3.1 · IB Computer Science", title: "關係與 ER 圖", sub: "一對一、一對多、多對多",
    body: `
      <p class="lede"><b>實體關係圖</b>（ERD）把每個實體（資料庫儲存的一類事物，會成為一張表）畫成一個方框，把每個聯繫畫成一條線，線的兩端表示數量：一道短槓表示<b>一</b>，鴉腳符號表示<b>多</b>。</p>
      <table class="data"><tr><th>聯繫</th><th>類型</th><th>意義</th></tr>${M.REL.map(([a, b, t, m]) => `<tr><td>${a} – ${b}</td><td>${t}</td><td>${m}</td></tr>`).join('')}</table>
      <p>學生與課程是<b>多對多</b>（M:N）：一個學生修多門課程，一門課程有多名學生。關係表無法直接表示這種聯繫，因為每個欄位在一列中只能帶一個外來鍵值。所以圖中用一個<b>連接實體</b>（關聯表）Enrolment 取代 M:N 這條線，它與兩側各用一條一對多的線相連。它的鍵是兩個外來鍵組成的一對，而且正適合存放關於這種配對的事實，例如成績。</p>
      <p>ERD 屬於<b>概念模式</b>（資料的意義）。<b>邏輯模式</b>把它轉成表、欄位、鍵與類型；<b>物理模式</b>則是 DBMS 在磁碟上儲存它們的方式（檔案、索引）。</p>`,
    cam: { target: [ST.erd, 0.2, 0], az: -8, el: 6, dist: 32 }, lit: 'elines', look: {}, scene: 'erd',
    fig: "化解多對多",
  },
  {
    kicker: "A3.2 · IB Computer Science", title: "資料類型與完整性", sub: "每個欄位有類型，每張表有規則",
    body: `
      <p class="lede">每個欄位都有一個<b>資料類型</b>，它決定欄位能存什麼，以及如何儲存與比較。常見的 SQL 類型：數字用 <code>INTEGER</code>、<code>DECIMAL(p, s)</code> 或 <code>REAL</code>，文字用 <code>CHAR(n)</code>（定長）與 <code>VARCHAR(n)</code>（最多 n 個字元），還有 <code>DATE</code>/<code>TIME</code> 與 <code>BOOLEAN</code>。</p>
      <p>表及其規則用<b>資料定義語言</b>（DDL）來定義：</p>
      ${code(["CREATE TABLE Enrolments (", "  student_id INTEGER REFERENCES Students(student_id),", "  course_id  CHAR(2) REFERENCES Courses(course_id),", "  grade      INTEGER NOT NULL CHECK (grade BETWEEN 1 AND 7),", "  PRIMARY KEY (student_id, course_id)", ');'])}
      <p>圖中嘗試了 ${M.TRIES.length} 次插入。（${M.TRIES[0].row.join(', ')}）通過了所有規則。（${M.TRIES[1].row.join(', ')}）未通過 <code>CHECK</code>（一條<b>驗證</b>規則）；（${M.TRIES[2].row.join(', ')}）指向一門不存在的課程（參照完整性）；（${M.TRIES[3].row.join(', ')}）把文字放進了 <code>INTEGER</code> 欄位。</p>
      <p><b>資料完整性</b>指資料準確且一致。約束用來保護它：類型、<code>NOT NULL</code>、<code>UNIQUE</code>、<code>CHECK</code>、主鍵（實體完整性）與外來鍵（參照完整性）。驗證只檢查資料是否合理，不檢查它是否真實：學生實際得 6 分，卻錄入 5 分，照樣通過所有規則。</p>`,
    cam: { target: [ST.types + 0.6, 0.4, 0], az: -8, el: 6, dist: 31 }, lit: 'tnew', look: {}, scene: 'types',
    fig: "依規則檢查的插入",
  },
  {
    kicker: "A3.2 · IB Computer Science", title: "第一正規形", sub: "每個單元格一個值",
    body: `
      <p class="lede"><b>正規化</b>透過一步一步（正規形）地整理表來消除冗餘。每一步解決一種依賴。</p>
      <p>未正規化時，一個學生的課程以列表形式放在一個單元格裡：Ana 的是“${M.UNF[0].cs.join(', ')}”。這叫<b>重複組</b>。這樣既不易搜尋、統計，也無法給每門課程附上成績。</p>
      <p>當每個欄位只含一個原子值、沒有重複組、且每條記錄唯一（有主鍵）時，表屬於<b>第一正規形</b>（1NF）。圖中把每個列表展開成每門課程一列：${M.UNF.length} 列變成 ${M.NF1.rows.length} 列。現在沒有任何單個欄位是唯一的，所以鍵是複合鍵（<code>student_id</code>, <code>course_id</code>）。</p>
      <p>接下來兩頁使用的 1NF 表，附有每門課程的教師與教室：</p>
      ${tbl(M.NF1.cols, M.NF1.rows.slice(0, 4).concat([['…', '…', '…', '…', '…', '…']]), [0, 2])}
      <p>它有 ${M.NF1.rows.length} 列 × ${M.NF1.cols.length} 個欄位 = ${M.NF1.cells} 個單元格，仍有大量重複：Ana 的姓名出現 ${M.nameCopies.nf1} 次，教師 T1 的教室出現 ${M.roomCopies.nf1} 次。</p>`,
    cam: { target: [ST.nf1 + 0.6, 0.6, 0], az: -8, el: 6, dist: 30 }, lit: 'unf', look: {}, scene: 'nf1',
    fig: "一個列表展開成多列",
  },
  {
    kicker: "A3.2 · IB Computer Science", title: "第二正規形", sub: "每個欄位都依賴於整個鍵",
    body: `
      <p class="lede">當表屬於 1NF，且每個非鍵欄位都依賴於<b>整個</b>主鍵、而不只是其中一部分時，表屬於<b>第二正規形</b>（2NF）。只有複合鍵才有“部分”，所以鍵為單個欄位的 1NF 表本來就是 2NF。</p>
      <p>在這個 1NF 表中，鍵是（<code>student_id</code>, <code>course_id</code>）。逐個檢查非鍵欄位：</p>
      <table class="data"><tr><th>欄位</th><th>依賴於</th><th>因此</th></tr>
        <tr><td>name</td><td>僅 student_id</td><td>部分依賴：移到 Students</td></tr>
        <tr><td>teacher_id, room</td><td>僅 course_id</td><td>部分依賴：移到 Courses</td></tr>
        <tr><td>grade</td><td>兩者都依賴</td><td>留在 Enrolments</td></tr></table>
      <p>圖中把每個單元格送到新的表中，重複的副本隨之合併：Students 有 ${M.NF2.students.length} 列，Courses 有 ${M.NF2.courses.length} 列，Enrolments 保留 ${M.NF2.enrol.length} 列。Ana 的姓名只存 ${M.nameCopies.nf2} 次，而不是 ${M.nameCopies.nf1} 次；T1 的教室存 ${M.roomCopies.nf2} 次，而不是 ${M.roomCopies.nf1} 次。</p>
      <p>這樣拆分是<b>無損</b>的：把這三張表依鍵連接起來，能還原原表的每一列。</p>`,
    cam: { target: [ST.nf2, 0.6, 0], az: -8, el: 6, dist: 34 }, lit: 'nf2', look: {}, scene: 'nf2',
    fig: "消除部分依賴",
  },
  {
    kicker: "A3.2 · IB Computer Science", title: "第三正規形", sub: "沒有欄位依賴於另一個非鍵欄位",
    body: `
      <p class="lede">當表屬於 2NF，且沒有<b>傳遞依賴</b>時，表屬於<b>第三正規形</b>（3NF）：沒有非鍵欄位依賴於另一個非鍵欄位。通俗地說，每個非鍵欄位都依賴於“鍵、整個鍵，且僅依賴於鍵”。</p>
      <p>2NF 之後的 Courses 仍有一個傳遞依賴：<code>course_id</code> → <code>teacher_id</code> → <code>room</code>。教室屬於教師，而不屬於課程，所以 T1 的教室依她所教的每門課程各存一次（共 ${M.roomCopies.nf2} 次）。圖中把 <code>room</code> 移到一張以 <code>teacher_id</code> 為鍵的新表 Teachers，它則作為外來鍵留在 Courses 中。現在 T1 的教室只存 ${M.roomCopies.nf3} 次。</p>
      <p>3NF 的結果：</p>
      ${tbl(['student_id', 'name'], M.NF2.students.slice(0, 2).concat([['…', '…']]), [0])}
      ${tbl(['course_id', 'teacher_id'], M.NF3.courses, [0])}
      ${tbl(['teacher_id', 'room'], M.NF3.teachers, [0])}
      <p>再加上 Enrolments（<u>student_id</u>、<u>course_id</u>、grade）。<b>反正規化</b>是有意回退一步，儲存一份副本，以避免在讀取密集的系統（報表或資料倉庫）中進行代價高昂的連接，代價是要讓這些副本保持一致。</p>`,
    cam: { target: [ST.nf3, 0.9, 0], az: -8, el: 6, dist: 27 }, lit: 'nf3', look: {}, scene: 'nf3',
    fig: "消除傳遞依賴",
  },
  {
    kicker: "A3.3 · IB Computer Science", title: "SELECT、WHERE、ORDER BY", sub: "向一張表提問",
    body: `
      <p class="lede"><b>SQL</b>（結構化查詢語言）有一部分是 <b>DDL</b>，用來定義結構（<code>CREATE</code>、<code>ALTER</code>、<code>DROP</code>），另一部分是 <b>DML</b>，用來查詢與修改資料（<code>SELECT</code>、<code>INSERT</code>、<code>UPDATE</code>、<code>DELETE</code>）。</p>
      ${code(M.SELECT)}
      <p><code>FROM</code> 指明表；<code>WHERE</code> 只保留條件為真的列；<code>SELECT</code> 列出要傳回的欄位；<code>ORDER BY … DESC</code> 把結果從高到低排序（<code>ASC</code> 是預設值，從低到高）。圖中測試了全部 ${EN.rows.length} 列；有 ${M.SELECT.out.length} 列通過，並依順序輸出：</p>
      ${tbl(['student_id', 'grade'], M.SELECT.out)}
      <p>條件可用 <code>AND</code>、<code>OR</code>、<code>NOT</code> 組合，並用 <code>=</code>、<code>&lt;&gt;</code>、<code>&lt;</code>、<code>&gt;=</code>、<code>BETWEEN</code>、<code>IN (…)</code> 與 <code>LIKE</code> 比較（<code>%</code> 代表任意一串字元：<code>name LIKE 'C%'</code>）。<code>SELECT *</code> 傳回每個欄位；<code>SELECT DISTINCT</code> 去掉重複的列。</p>
      <p>在 Python 中，使用標準的 <code>sqlite3</code> 模組（<code>?</code> 佔位符讓值不進入 SQL 文字，從而防止 SQL 注入）：</p>
      ${code(M.PY)}
      <p>在 Java 中，同樣的查詢通過 JDBC 執行，使用 <code>PreparedStatement</code> 及其 <code>setString(1, "CS")</code>，並從 <code>ResultSet</code> 中讀取各列。</p>`,
    cam: { target: [ST.select - 1.4, 1.0, 0], az: -6, el: 4, dist: 34 }, lit: 'sresult', look: {}, scene: 'select',
    fig: "查詢經過的列",
  },
  {
    kicker: "A3.3 · IB Computer Science", title: "連接表", sub: "把外來鍵與它的主鍵匹配",
    body: `
      <p class="lede">正規化的資料被拆分到多張表中；<b>連接</b>透過匹配鍵相等的列，把它們重新合在一起，供一次查詢使用。</p>
      ${code(M.JOIN)}
      <p>對 CS 的每條選課記錄，DBMS 找出 <code>student_id</code> 與之相等的學生，並用兩邊的欄位構成一列結果。圖中畫出了每一次匹配：</p>
      ${tbl(['name', 'grade'], M.JOIN.out)}
      <p>當兩張表都有同名欄位時，欄位寫成 <code>Table.field</code>。這是<b>內連接</b>：另一側沒有匹配的列（沒有選 CS 的學生）會被排除。</p>
      <p>同樣的結果也可以把兩張表都寫在 <code>FROM</code> 中，把匹配條件寫在 <code>WHERE</code> 中：<code>FROM Students, Enrolments WHERE Students.student_id = Enrolments.student_id AND …</code>。忘了寫匹配條件，就會讓每一列與每一列配對：${S.rows.length} × ${EN.rows.length} = ${S.rows.length * EN.rows.length} 列，其中幾乎都沒有意義。</p>`,
    cam: { target: [ST.join - 1.4, 1.2, 0], az: -6, el: 4, dist: 35 }, lit: 'jresult', look: {}, scene: 'join',
    fig: "逐條匹配的連接",
  },
  {
    kicker: "A3.3 · IB Computer Science", title: "INSERT、UPDATE、DELETE", sub: "修改資料",
    body: `
      <p class="lede">三條 DML 語句會改變表中的內容。圖中依次在 Students 上執行它們：</p>
      ${code(M.DML)}
      <p><code>INSERT INTO … VALUES (…)</code> 新增一列（${S.rows.length} 列變成 ${M.DML.rowsAfter[0]} 列）；所填的值必須滿足每一條約束。<code>UPDATE … SET … WHERE</code> 修改 <code>WHERE</code> 匹配到的每一列的欄位：這裡是一列。<code>DELETE FROM … WHERE</code> 刪除每一條匹配的列（回到 ${M.DML.rowsAfter[2]} 列）。</p>
      <p><code>WHERE</code> 是危險的部分。不帶 <code>WHERE</code> 的 <code>UPDATE Students SET year = 12;</code> 會修改全部 ${S.rows.length + 1} 列，而 <code>DELETE FROM Students;</code> 會清空整張表。依主鍵匹配則恰好只改一列。</p>
      <p>刪除一個仍有選課記錄的學生，會讓外來鍵指向不存在的東西；參照完整性使 DBMS 拒絕這樣做，或者，如果該鍵聲明了 <code>ON DELETE CASCADE</code>，就連選課記錄一起刪除。</p>`,
    cam: { target: [ST.dml - 1.0, 1.0, 0], az: -6, el: 4, dist: 33 }, lit: 'dnew', look: {}, scene: 'dml',
    fig: "列被新增、修改、刪除",
  },
  {
    kicker: "A3.3 · IB Computer Science HL", title: "聚合函式", sub: "COUNT、SUM、AVG、GROUP BY、HAVING",
    body: `
      <p class="lede"><b>聚合函式</b>把多列歸約為一個值：<code>COUNT</code>、<code>SUM</code>、<code>AVG</code>、<code>MAX</code>、<code>MIN</code>。對整個 Enrolments，<code>COUNT(*)</code> 是 ${M.AGG.all.count}，<code>SUM(grade)</code> 是 ${M.AGG.all.sum}，<code>AVG(grade)</code> 是 ${f2(M.AGG.all.avg)}。</p>
      ${code(M.AGG)}
      <p><code>GROUP BY course_id</code> 把列依課程分成一組一組；然後對每組分別計算聚合，每組得到一列匯總。<code>HAVING</code> 在聚合之後篩選<i>組</i>，就像 <code>WHERE</code> 在聚合之前篩選<i>列</i>一樣。</p>
      <table class="data"><tr><th>course_id</th><th>成績</th><th>COUNT(*)</th><th>SUM</th><th>AVG(grade)</th><th>HAVING COUNT(*) ≥ ${M.AGG.min}</th></tr>
        ${G.map(g => `<tr><td>${g.c}</td><td>${g.grades.join(', ')}</td><td>${g.count}</td><td>${g.sum}</td><td>${f2(g.avg)}</td><td>${g.keep ? 'kept' : 'dropped'}</td></tr>`).join('')}</table>
      <p>所以該查詢傳回 ${M.AGG.out.length} 列。對聚合的條件（<code>COUNT(*) &gt;= 3</code>）不能放在 <code>WHERE</code> 中，因為 <code>WHERE</code> 執行時，組還不存在。</p>`,
    cam: { target: [ST.agg - 0.4, 1.0, 0], az: -6, el: 4, dist: 35 }, lit: 'agroups', look: {}, scene: 'agg',
    fig: "被分組並匯總的列",
  },
  {
    kicker: "A3.3 · IB Computer Science HL", title: 'Views', sub: "一個看起來像表的已儲存查詢",
    body: `
      <p class="lede"><b>檢視</b>是一條有名字、被儲存下來的查詢。讀取它就像讀取一張表，但它自己不儲存任何列：每次使用時，DBMS 都會針對基表執行它的查詢。</p>
      ${code(M.VIEW)}
      <p>此後，<code>SELECT * FROM CSGrades ORDER BY grade DESC;</code> 的用法就像對表的查詢。圖中，Fay 的成績在基表裡從 ${VW.from} 改為 ${VW.to}；檢視本身就是查詢，所以下次讀取時會顯示 ${VW.to}。什麼都不必複製，也不必保持同步。</p>
      <p>檢視的用途：</p>
      <ul><li><b>簡化</b>：把許多使用者都需要的複雜連接簡化成一個名字；</li>
        <li><b>保障安全</b>：可以只授予使用者檢視的存取權而不授予表的存取權，於是他們只能看到 ${VW.cols} 個選定的欄位與僅限 CS 的列，永遠看不到其餘 ${VW.hidden} 個欄位；</li>
        <li><b>讓程式繼續可用</b>：即使其下的表被重新設計。</li></ul>
      <p><b>物化檢視</b>確實儲存它的結果，以提高速度，而且在基礎資料變化時必須刷新。</p>`,
    cam: { target: [ST.view - 1.4, 1.0, 0], az: -6, el: 4, dist: 34 }, lit: 'vview', look: {}, scene: 'view',
    fig: "檢視跟隨它的基表",
  },
  {
    kicker: "A3.3 · IB Computer Science HL", title: "交易與 ACID", sub: "要麼全部完成，要麼全部不做",
    body: `
      <p class="lede"><b>交易</b>是資料庫管理系統（DBMS）當作一個整體來處理的一組操作。把 ${B.x} 從帳戶 A 轉到帳戶 B 是兩次更新；如果只做了一半，錢就憑空消失了。</p>
      ${code(M.TXN)}
      <p>在圖中第一次執行時，系統在扣款之後崩潰。DBMS 會<b>回滾</b>：A 恢復到 ${B.a}，就像什麼都沒發生過。第二次執行時兩次更新都完成了，<code>COMMIT</code> 使它們永久生效：A 為 ${B.a - B.x}，B 為 ${B.b + B.x}。轉帳前後總額都是 ${B.total}；只有在未完成的交易內部，它才是 ${B.total - B.x}。</p>
      <p>交易保證四個特性，合稱 <b>ACID</b>:</p>
      <table class="data"><tr><th>特性</th><th>意義</th></tr>
        <tr><td>原子性（Atomicity）</td><td>交易要麼全部發生，要麼完全不發生（回滾會撤銷做了一半的交易）</td></tr>
        <tr><td>一致性（Consistency）</td><td>它把資料庫從一個有效狀態帶到另一個有效狀態；交易結束後每條約束都成立</td></tr>
        <tr><td>隔離性（Isolation）</td><td>並行的交易看不到彼此尚未完成的修改；結果就像它們一個接一個地執行</td></tr>
        <tr><td>持久性（Durability）</td><td>一旦提交，修改就能經受崩潰或斷電（它會先寫入磁碟上的日誌）</td></tr></table>
      <p>隔離性靠<b>鎖</b>來實現：兩個職員同時預訂最後一個座位，不能兩人都成功。沒有它，一個交易的更新可能覆蓋另一個交易的更新（丟失更新）。</p>`,
    cam: { target: [ST.acid - 1.6, 1.4, 0], az: -6, el: 4, dist: 31 }, lit: 'achunk', look: {}, scene: 'acid',
    fig: "一次轉帳，先回滾，再提交",
  },
];

const enrolOf = s => EN.rows[M.keysAt(M.U(s, 'title')).i];
export const PLATES = {
  tstudents: { text: "每個學生一列。student_id 是主鍵：沒有兩個學生共用同一個。", facts: () => [['rows', S.rows.length], ['fields', S.cols.join(', ')]] },
  tenrol: { text: "每個學生的每門課一列。它含有兩個外來鍵與成績，成績是屬於這一配對的唯一事實。", facts: s => { const e = enrolOf(s); return [['rows', EN.rows.length], ["這一列", `(${e[0]}, ${e[1]}, ${e[2]})`]]; } },
  tcourses: { text: "每門課一列；teacher_id 是指向 Teachers 的外來鍵。", facts: () => [['rows', C.rows.length]] },
  tteachers: { text: "每位教師一列。每間教室只存放在這裡，別處沒有。", facts: () => [['rows', T.rows.length]] },
  tlinks: { text: "外來鍵存放另一張表主鍵的值。順著這些鍵走，就能由簡短的列重建完整的全貌。", facts: s => { const e = enrolOf(s), c = M.course(e[1]); return [['student', M.student(e[0])[1]], ['course', c[1]], ['teacher', M.teacher(c[2])[1]]]; } },
  flatfile: { text: "平面檔案：一張表裝下所有內容，所以有關教師的事實在每個提到她的列裡都重複一遍。", facts: () => [['rows', F.rows.length], ["同一個房間的多份副本", F.copies.length]] },
  flatcopies: { text: `${F.t} 所授課程的每一列都重複她的教室。一改，每一份副本都得跟著改。`, facts: s => { const a = M.flatAt(M.U(s, 'flat')); return [['copies', F.copies.length], ['updated', Math.min(F.edited, Math.floor(a.done + 1e-9))], ['missed', a.clash > 0.5 ? F.missed.length : 0]]; } },
  flatrel: { text: "在關聯式設計中，教室只在 Teachers 裡存一次。更新一次，不留任何不一致。", facts: () => [["該房間的多份副本", 1]] },
  ptable: { text: "表（關係）：記錄為列，欄位為欄。帶底線的欄位是主鍵。", facts: () => [['records', S.rows.length], ['fields', S.cols.length], ["主鍵", 'student_id']] },
  precord: { text: "一條記錄是一列；一個欄位是一欄；主鍵用來標識每條記錄。", facts: s => { const a = M.partsAt(M.U(s, 'parts')); return [['showing', ["一條記錄", "a field", "主鍵", "一次被拒絕的插入"][a.k]]]; } },
  pnew: { text: `插入一條鍵為 ${M.DUP[0]} 的記錄，而這個鍵已被使用。主鍵必須唯一，所以 DBMS 拒絕它。`, facts: () => [["新列", M.DUP.join(', ')], ["鍵已被……佔用", M.student(M.DUP[0])[1]]] },
  kstudents: { text: "student_id 外來鍵所指向的表。", facts: () => [["主鍵", 'student_id']] },
  kenrol: { text: "兩個外來鍵，合起來構成複合主鍵：任何一對都不會出現兩次。", facts: s => { const e = EN.rows[M.keysAt(M.U(s, 'keys')).i]; return [['key', `(${e[0]}, ${e[1]})`], ["不同的配對", new Set(EN.rows.map(r => `${r[0]}${r[1]}`)).size], ['rows', EN.rows.length]]; } },
  kcourses: { text: "course_id 外來鍵所指向的表。", facts: () => [["主鍵", 'course_id']] },
  klinks: { text: "每個外來鍵的值都必須與某個已存在的主鍵匹配：參照完整性。", facts: s => { const e = EN.rows[M.keysAt(M.U(s, 'keys')).i]; return [['student_id', `${e[0]} → ${M.student(e[0])[1]}`], ['course_id', `${e[1]} → ${M.course(e[1])[1]}`]]; } },
  estudent: { text: "一個實體：成為表 Students。", facts: () => [['attributes', S.cols.join(', ')]] },
  ecourse: { text: "一個實體：成為表 Courses。", facts: () => [['attributes', C.cols.join(', ')]] },
  eenrol: { text: "連結（關聯）實體。它把一個多對多關係變成兩個一對多關係。", facts: () => [['key', "(student_id, course_id)"], ["這裡的列數", EN.rows.length]] },
  eteacher: { text: "一個實體：一位教師教多門課。", facts: () => [['attributes', T.cols.join(', ')]] },
  elocker: { text: "一對一關係：每個學生有一個儲物櫃，每個儲物櫃對應一個學生。", facts: () => [['relationship', '1:1']] },
  elines: { text: "關係線。一道短垂線表示“一”端，鳥爪形表示“多”端。", facts: s => [['Student–Course', M.erdAt(M.U(s, 'erd')).split > 0.5 ? "由 Enrolment 化解" : 'M:N'], ['Teacher–Course', '1:M']] },
  ttable: { text: "模式為每個欄位指定類型，並為表指定約束。", facts: () => M.TYPES.map(([f, t, c]) => [f, `${t}, ${c}`]) },
  tnew: { text: "每次插入都會先對照所有規則檢查，然後才儲存。", facts: s => { const t = M.TRIES[M.typesAt(M.U(s, 'types')).k]; return [['row', t.row.join(', ')], ['result', t.why]]; } },
  unf: { text: "一個單元格裡放一個列表，就是重複組。第一正規形（1NF）讓每個值各佔一列。", facts: s => M.nf1At(M.U(s, 'nf1')).split > 0.5 ? [['rows', M.NF1.rows.length], ['key', "(student_id, course_id)"]] : [['rows', M.UNF.length], ["單元格裡的課程", "一個列表"]] },
  nf2: { text: "只依賴複合鍵一部分的欄位，移到以該部分為鍵的表中。重複的副本合併。", facts: () => [["學生", `${M.NF2.students.length} rows`], ["選課記錄", `${M.NF2.enrol.length} rows`], ["課程", `${M.NF2.courses.length} rows`], ["Ana 姓名的副本", `${M.nameCopies.nf1} → ${M.nameCopies.nf2}`]] },
  nf3: { text: "room 依賴於 teacher_id，而它是非鍵欄位：這是傳遞依賴。它移到 Teachers 中。", facts: () => [["T1 房間的副本", `${M.roomCopies.nf2} → ${M.roomCopies.nf3}`]] },
  sscan: { text: "WHERE 檢查每一列；只有條件為真的列才繼續往下走。", facts: s => { const a = M.selectAt(M.U(s, 'select')); return [["已檢驗的列數", Math.min(EN.rows.length, Math.floor(a.scan))], ['passing', M.SELECT.pass.slice(0, Math.floor(a.scan)).filter(Boolean).length]]; } },
  sresult: { text: "結果集：通過檢查的列的所選欄位，依 ORDER BY 排序。", facts: () => [['rows', M.SELECT.out.length], ['first', M.SELECT.out[0].join(', ')]] },
  jstudents: { text: "連接依主鍵去取的那些列。", facts: () => [['rows', S.rows.length]] },
  jenrol: { text: "CS 課程的選課記錄，每條都帶著用於匹配的 student_id。", facts: () => [["CS 列", M.JOIN.pairs.length]] },
  jresult: { text: "每個結果列把一個學生的姓名與該學生的 CS 成績合在一起。", facts: s => [["至今的列數", M.joinAt(M.U(s, 'join')).done]] },
  dtable: { text: "被修改的表。", facts: s => { const a = M.dmlAt(M.U(s, 'dml')); return [['rows', a.k < 2 || a.ins > 0.5 ? S.rows.length + 1 : S.rows.length]]; } },
  dnew: { text: "由 INSERT 新增、由 UPDATE 修改、由 DELETE 刪除的列。", facts: s => { const a = M.dmlAt(M.U(s, 'dml')); return [['statement', ['INSERT', 'UPDATE', 'DELETE'][a.k]], ['year', a.year]]; } },
  atable: { text: "要被分組的列。", facts: () => [['rows', EN.rows.length], ["AVG(grade) 總體", f2(M.AGG.all.avg)]] },
  agroups: { text: "每門課一組；每組壓縮成一列聚合值。HAVING 把沒通過其條件的組去掉。", facts: () => G.map(g => [g.c, `count ${g.count},avg ${f2(g.avg)}${g.keep ? '' : ' (dropped)'}`]) },
  vbase: { text: "基表：列真正存放的地方。", facts: s => [["Fay 的 CS 成績", M.viewAt(M.U(s, 'view')).base]] },
  vview: { text: "檢視只存放它的查詢。讀取檢視就會執行這條查詢，所以它總是顯示基表現在的樣子。", facts: s => [["檢視中 Fay 的成績", M.viewAt(M.U(s, 'view')).view], ["已儲存的列數", 0]] },
  aacct: { text: "兩個帳戶。一次轉帳必須兩個都改，或者都不改。", facts: s => { const a = M.acidAt(M.U(s, 'acid')); return [['A', a.a], ['B', a.b], ['total', a.a + a.b]]; } },
  achunk: { text: `轉移中的 ${B.x}。在 COMMIT 之前，這項修改都可以回滾。`, facts: s => { const a = M.acidAt(M.U(s, 'acid')); return [['run', a.h ? 'committed' : "已回滾"], ['amount', B.x]]; } },
};
