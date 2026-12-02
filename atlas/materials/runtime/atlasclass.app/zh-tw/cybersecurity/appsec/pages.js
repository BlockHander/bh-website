// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number, query result, path, permission string, digest and log line comes from model.js. Every
// person, organization, file, address and log is hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${esc(s)}</code>`;
const list = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
const n0 = v => v.toLocaleString('en-US');
const rowsN = n => (n === 1 ? "1 列" : `${n} rows`);
const Q_OK = M.query(M.SQL_OK), Q_BAD = M.query(M.SQL_BAD);
const own = M.reach(false).filter(Boolean).length;
const hours = `${M.clock(M.HOURS[0])}–${M.clock(M.HOURS[1])}`;
const reqRow = ([p, o], j) => [M.clock(M.REQ_HOUR(j)), M.PEOPLE[p][0], M.PEOPLE[p][1], M.OBJECTS[o][0], M.REQ_OUT[j] ? `被${M.REQ_OUT[j]}拒絕` : 'allowed'];
const blpRow = ([op, o]) => [`${op} ${M.LEVELS[o]}`, M.blp(op, M.SUBJ, o) ? 'allowed' : op === 'read' ? "拒絕：不可向上讀取" : "拒絕：不可向下寫入"];
const numRows = M.NUM_SEQ.map(s => [c(`chmod ${s} test`), c(M.rwx(M.fromOctal(s))), ['owner', 'group', 'other'].map((w, i) => `${w} ${M.rwx(M.fromOctal(s)).slice(3 * i, 3 * i + 3)}`).join(', ')]);
const symRows = M.SYM_SEQ.map((cmd, i) => [c(`chmod ${cmd} ${M.PFILE.name}`), c(M.rwx(i ? M.SYM_MODES[i - 1] : M.SYM_START)), c(M.rwx(M.SYM_MODES[i])), M.octal(M.SYM_MODES[i])]);
const keyRows = [1, 2, 3, 8].map(n => [n, n0(M.keyspace(n)), n0(M.avgGuess(n))]);
const flagged = M.LOG.map((r, i) => [i + 1, M.LOG_TAGS[i]]).filter(r => r[1]);

export const PAGES = [
  {
    kicker: "第 5 章", title: "保護應用程式與資料", sub: "對資料、存取控制、密碼學與偵測的攻擊",
    body: `
      <p class="lede">登入表單會要求輸入姓名。如果應用程式把輸入的內容原封不動貼進資料庫查詢，輸入的內容就能<b>變成查詢的一部分</b>。</p>
      <p>在圖中（一個假設的應用程式，users 資料表有 ${M.USERS.length} 列），輸入「${esc(M.SQL_OK)}」會組成這個查詢</p>
      ${pre([Q_OK], { b: [0] })}
      <p>並回傳 ${rowsN(M.SQL_ROWS_OK.length)}。輸入 ${c(M.SQL_BAD)} 則組成</p>
      ${pre([Q_BAD], { r: [0] })}
      <p>引號讓姓名提前結束，${c("OR '1'='1'")} 對每一列都成立，而 ${c(';--')} 結束這個陳述式，並把其餘部分變成註解。資料庫於是回傳全部 ${M.SQL_ROWS_BAD.length} 列。</p>
      <p>本章是 AP 網路安全的第 5 單元，<b>保護應用程式與資料</b>（約 30 堂課）：攻擊者如何攻擊應用程式與資料（5.1）、管理與存取控制（5.2）、以對稱式密碼學保護儲存的資料（5.3）、非對稱式密碼學（5.4）、保護應用程式（5.5），以及在日誌中偵測對資料與應用程式的攻擊（5.6）。</p>
      <p>考試依技能而非單元配分：分析風險、降低風險與偵測攻擊，各占 25–40%。其申論題最後會要求考生從網頁伺服器日誌中找出一個應用程式攻擊，並指出顯示攻擊的那幾行。</p>`,
    cam: { target: [ST.sqli - 0.6, 2.6, 0], az: -4, el: 12, dist: 50 }, lit: 'query', look: {}, scene: 'sqli',
    fig: "一個輸入欄位，兩種查詢",
  },
  {
    kicker: '5.1', title: "檔案、帳號與薄弱的存取控制", sub: "攻擊者能碰到什麼",
    body: `
      <p class="lede">竊取、修改資料或使人無法存取資料，往往是攻擊者的最終目標。三種弱點會把資料拱手送上。</p>
      <p><b>未加密的檔案。</b>只要能接觸到存放檔案的裝置或硬碟，攻擊者就能讀取任何未加密的檔案。</p>
      <p><b>具有管理權限的使用者。</b>電腦有標準使用者與管理使用者。管理使用者可以控制系統設定，通常能存取任何檔案或應用程式。如果一般使用者被賦予管理權限，而攻擊者入侵了該使用者的帳號，攻擊者就在系統上取得了提升的權限。</p>
      <p>圖（假設情境）中顯示同一個帳號 sam 被入侵兩次。以標準使用者的身分，它只能存取 sam 自己的 ${own} 個檔案。以管理員的身分，同一個被盜帳號可以存取全部 ${M.FILES.length} 個，包括人資部門的薪資與系統設定。</p>
      <p><b>薄弱的存取控制設定。</b>當存取控制設定薄弱時，許多使用者可以檢視（有時還能編輯）自己根本不需要的檔案。攻擊者利用這一點來竊取或破壞檔案，或癱瘓應用程式。</p>`,
    cam: { target: [ST.files + 0.4, 1.2, 0], az: -4, el: 16, dist: 54 }, lit: 'acct', look: {}, scene: 'files',
    fig: "標準帳號與管理帳號",
  },
  {
    kicker: '5.1', title: "輸入、驗證與 SQL 注入", sub: "當輸入的字元改變了程式",
    body: `
      <p class="lede">應用程式是在電腦上執行指令的程式：它們是<b>可執行的資料</b>。有些在使用者的電腦上本機執行；有些像網頁應用程式，則在伺服器上執行，透過網路存取。</p>
      <p>許多應用程式透過開放式欄位接收輸入，使用者可以輸入任何字元。開發人員應檢查輸入是否符合預期（要求輸入項目數量時應為數字），並拒絕任何超出預期參數的內容。在處理之前先檢查輸入稱為<b>資料驗證</b>。略過這一步的應用程式容易遭受<b>注入式攻擊</b>：在欄位中輸入非預期的字元字串，以改變程式的行為。</p>
      <p><b>結構化查詢語言（SQL）</b>用來向資料庫請求資訊並對其進行變更。若應用程式以未經驗證或未經清理的輸入來組成查詢，就容易遭受 <b>SQL 注入</b>：把 SQL 指令與控制字元放進輸入欄位。</p>
      <p>結果可能是<b>機密性</b>遭到破壞，即應用程式回傳了不該回傳的內容（圖中原本應回傳 ${M.SQL_ROWS_OK.length} 列，卻回傳了 ${M.SQL_ROWS_BAD.length} 列），或是<b>完整性</b>遭到破壞，即資料庫中的資料被修改或刪除。</p>
      <p>在欄位或日誌中，明顯的跡象有：引號、像 ${c("OR 1=1")} 這種恆為真的條件、雙破折號 ${c('--')}，以及 WHERE、FROM 和 IN 等 SQL 控制字詞。</p>`,
    cam: { target: [ST.sqli + 2.2, 2.4, 0], az: -10, el: 16, dist: 40 }, lit: 'users', look: {}, scene: 'sqli',
    fig: "回傳每一列",
  },
  {
    kicker: '5.1', title: "跨站腳本攻擊", sub: "在別人的瀏覽器中執行的腳本",
    body: `
      <p class="lede">網站以 HTML 撰寫，許多網站使用 JavaScript 產生動態內容。JavaScript 在<b>訪客的瀏覽器中</b>執行，因此能接觸到儲存在瀏覽器中的敏感資料：使用者名稱、密碼、加密金鑰。</p>
      <p><b>跨站腳本攻擊（XSS）</b>會把惡意程式碼注入網站，然後由使用者的瀏覽器執行。圖（假設的網站與訪客）以無害的替代物 ${c(M.XSS.script)} 示範兩種類型：</p>
      <p><b>反射型（Type I）。</b>程式碼嵌在連結中。訪客點擊後，網站把程式碼回傳到頁面中，只有那一位訪客的瀏覽器會執行它：每點擊一次，就有 ${M.XSS_VICTIMS.reflected} 位受害者。</p>
      <p><b>儲存型（Type II）。</b>程式碼透過留言欄位、論壇貼文或訪客紀錄被植入網站本身。每位造訪該頁面的使用者都會執行它：圖中是全部 ${M.XSS_VICTIMS.stored} 位訪客。</p>
      <p>無論哪一種，都是因為網站沒有驗證所接受的內容。在輸入或日誌中，指標是可疑的標籤，尤其是 ${c('<script>…</script>')}。</p>`,
    cam: { target: [ST.xss - 1.0, 2.0, 0], az: -6, el: 22, dist: 50 }, lit: 'visitors', look: {}, scene: 'xss',
    fig: "以連結反射，在留言中儲存",
  },
  {
    kicker: '5.1', title: "緩衝區溢位", sub: "輸入的資料量超出為它預留的記憶體",
    body: `
      <p class="lede">應用程式接收輸入時，會把它寫進<b>緩衝區</b>：記憶體中一段指定且大小固定的區域。</p>
      <p>圖中的緩衝區可容納 ${M.BUF.size} 位元組。「${M.BUF.ok}」（${M.BUF.ok.length} 位元組）放得下。${M.BUF.bad.length} 位元組的輸入就放不下：最後 ${M.BUF.over} 位元組會<b>溢出到相鄰的記憶體</b>，覆寫程式存放在那裡的任何內容。</p>
      <p><b>緩衝區溢位攻擊</b>是刻意把超過配置量的資料送進記憶體。它可能使系統當機，或讓系統執行超出程式安全政策範圍的程式碼，讓攻擊者得以存取、修改或刪除檔案。</p>
      <p>防禦方法是在寫入之前先檢查輸入的長度（邊界檢查）：${M.BUF.bad.length} &gt; ${M.BUF.size}，所以這筆輸入會被拒絕。</p>
      <p>對網頁應用程式而言，嘗試溢位會表現為異常長的欄位：URL、cookie、查詢字串，或整個請求。在最後一頁圖中的日誌裡，有一筆請求帶著 ${n0(M.LONG)} 位元組的使用者名稱。</p>`,
    cam: { target: [ST.buf + 0.6, 1.4, 0], az: -4, el: 12, dist: 42 }, lit: 'adjacent', look: {}, scene: 'buf',
    fig: "十二位元組塞進八位元組",
  },
  {
    kicker: '5.1', title: "目錄遍歷", sub: "爬出網頁資料夾的路徑",
    body: `
      <p class="lede">執行網頁應用程式的檔案儲存在伺服器的目錄中。瀏覽器以 HTTP <b>GET 請求</b>索取其中一個檔案，這會存取伺服器檔案系統中某處的檔案。</p>
      <p>CED 的範例：伺服器把網站的圖片存放在 ${c(M.BASE + '/')}。攻擊者把圖片的請求改成 ${c(M.REQ_BAD)}。</p>
      ${pre([M.GET(M.REQ_OK), M.GET(M.REQ_BAD)], { b: [0], r: [1] })}
      <p>每個 ${c('..')} 往上移動一層目錄。從 ${c(M.BASE)} 出發，其中 ${M.UPS} 個會爬過 ${M.WALK_BAD.slice(1, M.UPS + 1).map(c).join(' → ')}，也就是根目錄；從那裡路徑再向下到 ${c(M.WALK_BAD.at(-1))}，這個檔案列出了裝置上每個已授權的使用者名稱。</p>
      <p>在<b>目錄遍歷攻擊</b>中，攻擊者修改 URL 與 GET 請求，以存取伺服器檔案系統上的敏感資料。伺服器日誌中的指標是含有 ${c('../')} 序列的路徑。防禦方法是驗證：算出路徑實際上會走到哪裡（${c(M.WALK_BAD.at(-1))}），拒絕網站根目錄以外的任何路徑，並讓網頁伺服器只擁有它所需的最低存取權限。</p>`,
    cam: { target: [ST.trav - 0.6, 4.0, 0], az: -4, el: 6, dist: 42 }, lit: 'req', look: {}, scene: 'trav',
    fig: "往上三層，再往下到 passwd",
  },
  {
    kicker: '5.1', title: "資料的風險", sub: "機密性、完整性、可用性",
    body: `
      <p class="lede">資料安全風險可能危及 CIA 三要素的每一個部分。</p>
      <p><b>機密性</b>：未經授權的人能存取敏感資料；<b>完整性</b>：資料可能被操縱或改動而偏離原本的狀態；<b>可用性</b>：資料可能被破壞或加密，使其他人無法存取。圖中三個假設的檔案各遭受其中一種。</p>
      <p>風險有多高，取決於資料有多敏感，以及該漏洞被利用的可能性有多大。CED 的範例：</p>
      ${tbl(['risk', 'example', 'why'], M.RISKS.map(r => [r[0], r[1], r[2]]))}
      <p>高風險通常涉及高度敏感的資料（例如受法律或法規規範的資料），並且是透過極可能被利用的漏洞而暴露。中度風險涉及敏感資料，但加密不夠強，或存取控制不夠嚴格。低風險涉及較不敏感的資訊，金鑰較短或存取控制較鬆散。</p>`,
    cam: { target: [ST.cia, 1.2, 0], az: -4, el: 14, dist: 44 }, lit: 'integ', look: {}, scene: 'cia',
    fig: "被讀取、被改動、被鎖住",
  },
  {
    kicker: '5.2', title: "靜態、傳輸中、使用中的資料", sub: "資料的狀態決定它的保護方式",
    body: `
      <p class="lede">組織會依據所蒐集、儲存、處理與傳輸的資料類型，以及資料所處的<b>狀態</b>來實施安全控制。</p>
      <p><b>靜態資料</b>儲存在硬碟上。要保護實體硬碟不被破壞或竊取；並加密資料，讓小偷無法立刻讀取。</p>
      <p><b>傳輸中的資料</b>正從一個裝置傳送到另一個裝置。透過纜線等實體媒介傳輸時，要保護媒介；並加密資料，讓任何攔截者無法立刻讀取。</p>
      <p><b>使用中的資料</b>正由軟體或人員處理。存取控制限制誰（或什麼）能以不同方式（檢視或編輯）使用資料。資料<b>必須解密才能使用</b>，這就是為什麼圖中的掛鎖在筆電處被取下，改由存取控制接手。</p>`,
    cam: { target: [ST.states + 0.2, 0.8, 0], az: -4, el: 20, dist: 46 }, lit: 'transit', look: {}, scene: 'states',
    fig: "同一個檔案的三種狀態",
  },
  {
    kicker: '5.2', title: "受規範的資料與管理控制", sub: "PII、PHI、PCI；密碼學與網頁應用程式政策",
    body: `
      <p class="lede">組織依敏感程度將資料分類，越敏感的資料給予越多的安全保護。法律與法規要求某些資料必須依特定規則來儲存、傳輸與處理。</p>
      ${tbl(['kind', 'includes', 'rule'], [
        ["<b>PII</b>，個人可識別資訊", "姓名、簽名、電話號碼、地址、生物特徵資料、社會安全號碼、出生日期、電子郵件地址", "1974 年《隱私法》；針對 13 歲以下兒童的 COPPA（1998）"],
        ["<b>PHI</b>，受保護的健康資訊", "檢驗結果、治療紀錄、醫院紀錄、就診筆記、醫療服務提供者的付款紀錄", "HIPAA（1996）"],
        ["<b>PCI</b>，支付卡資訊", "姓名、帳號、到期日、地址、CVV 碼", 'PCI-DSS']])}
      <p>圖中將一筆假設紀錄的 ${M.FIELDS.length} 個欄位進行分類。蒐集受規範資料的組織會為它們加上<b>標籤</b>，並訂定符合儲存、傳輸與處理規則的政策。</p>
      <p>這裡適用兩種管理控制。<b>密碼學政策</b>規定可接受的加密方式：特定用途所核准的演算法、金鑰長度的最小或最大值，以及產生與儲存金鑰的要求。<b>網頁應用程式安全政策</b>規定應用程式何時要進行安全評估、依風險等級修補漏洞的期限，以及評估如何進行（特定工具或框架）。</p>`,
    cam: { target: [ST.labels + 1.0, 2.2, 0], az: -4, el: 12, dist: 50 }, lit: 'recordbox', look: {}, scene: 'labels',
    fig: "一筆紀錄，三種受規範的資料",
  },
  {
    kicker: '5.2', title: "存取控制模型", sub: "RBAC、RuBAC、DAC 與最小權限",
    body: `
      <p class="lede">存取控制規定哪些使用者或應用程式（<b>主體</b>）可以對哪些檔案或應用程式（<b>客體</b>）進行存取、修改、新增或移除（<b>操作</b>）。存取控制模型說明這是如何決定的。</p>
      <p><b>角色型存取控制（RBAC）</b>為每個主體指派一個角色，並定義哪些角色對哪些客體擁有哪些存取權：只有會計人員能使用薪資軟體。</p>
      <p><b>規則型存取控制（RuBAC）</b>檢查一組規則，並依規則允許或拒絕存取。它通常疊加在另一種模型之上。在圖（假設情境）中，有一條規則在當地時間 ${hours} 以外關閉薪資軟體，即使是會計人員也一樣：</p>
      ${tbl(['time', 'subject', 'role', 'object', 'result'], M.REQS.map(reqRow))}
      <p><b>自主式存取控制（DAC）</b>讓主體能設定其他主體對自己所擁有客體的存取權；管理員（超級使用者）可以推翻這些設定。CED 的範例：Bob 建立一個檔案，讓 Alice 可以編輯，讓 Frank 只能檢視，並拒絕其他所有人。</p>
      <p>無論採用哪種模型，都適用<b>最小權限原則</b>：只給每個實體執行其功能所需的存取權，不多給。</p>`,
    cam: { target: [ST.models - 0.6, 1.4, 0], az: -4, el: 34, dist: 50 }, lit: 'rubac', look: {}, scene: 'models',
    fig: "先檢查角色，再檢查規則",
  },
  {
    kicker: '5.2', title: "強制式存取控制", sub: "Bell-LaPadula：向上寫、向下讀",
    body: `
      <p class="lede"><b>強制式存取控制（MAC）</b>依嚴格的規則，規定每個層級的主體對高於、等於與低於自己層級的客體可以做什麼。層級由外部管理員指派。</p>
      <p><b>Bell-LaPadula 模型</b>是政府與軍方常用的 MAC 模型。它有兩項性質：</p>
      <p><b>簡單安全性質</b>：主體不得讀取高於自己層級的客體。<b>* (Star) 安全性質</b>：主體不得寫入低於自己層級的客體。合起來就是<b>向上寫、向下讀</b>（WURD）。</p>
      <p>圖中的主體被授權到 ${M.LEVELS[M.SUBJ]}：</p>
      ${tbl(['operation', 'result'], M.BLP_OPS.map(blpRow))}
      <p>向下讀不會洩漏任何高於主體授權等級的內容；向上寫不會把機密複製到權限較低的主體能讀到的地方。</p>`,
    cam: { target: [ST.blp + 0.4, 3.0, 0], az: -6, el: 8, dist: 40 }, lit: 'op', look: {}, scene: 'blp',
    fig: "向下讀，向上寫",
  },
  {
    kicker: '5.2', title: "Linux 權限：ls -l 與 chmod", sub: "九個位元，三個數字",
    body: `
      <p class="lede"><b>授權</b>是賦予某個實體對資源的某種存取權。在 Linux 上，每個檔案有三種存取類型，順序固定：<b>r</b>ead（檢視內容）、<b>w</b>rite（做出變更）、e<b>x</b>ecute（執行程式）。${c('-')} 表示沒有該權限：只有讀取與執行就是 ${c('r-x')}。</p>
      <p>這些權限針對三種實體設定，順序也固定：檔案的<b>擁有者</b>、它的<b>群組</b>，以及所有<b>其他</b>使用者，之間不加空格，例如 ${c('rwxrwxrwx')}。${c("ls -l")} 會顯示它們；結尾的 ${c('+')} 表示還設有更多權限，可用 ${c('getfacl')} 檢視。</p>
      <p>${c('chmod')} 用來變更它們。在<b>數字法</b> ${c("chmod ### filename")} 中，每個數字（擁有者、群組、其他）以 4 代表讀取、2 代表寫入、1 代表執行相加；0 代表都沒有。所以 3 是寫入與執行，5 是讀取與執行，6 是讀取與寫入，7 是三者皆有。</p>
      ${tbl(['command', "ls -l 顯示", 'meaning'], numRows)}
      <p>圖中對一個假設的檔案 ${c(M.PFILE.name)} 執行這些指令：每個改變的位元都會翻成紅色。</p>`,
    cam: { target: [ST.perms, 2.8, 0], az: -4, el: 8, dist: 34 }, lit: 'bits9', look: { sym: 0 }, scene: 'perms',
    fig: "以數字使用 chmod",
  },
  {
    kicker: '5.2', title: "chmod 的符號法", sub: "一次新增或移除一個權限",
    body: `
      <p class="lede"><b>符號法</b>是 ${c("chmod 實體+權限 檔名")}（移除則用 ${c('-')}）。</p>
      <p>實體：${c('u')} 是擁有者，${c('g')} 是群組，${c('o')} 是其他人，${c('a')} 是全部。權限：${c('r')}、${c('w')}、${c('x')}。實體與權限可以合併在同一道指令中：${c("chmod ug+rx testfile")} 會為擁有者與群組加上讀取和執行。</p>
      <p>圖中從 ${c(M.rwx(M.SYM_START))}（${M.octal(M.SYM_START)}）的 ${c(M.PFILE.name)} 開始，並執行：</p>
      ${tbl(['command', 'before', 'after', 'octal'], symRows)}
      <p>+ 只會新增，− 只會移除，所以已經設定（或已經清除）的位元會維持原樣。</p>
      <p>最小權限的權限檢查：${c(M.rwx(M.fromOctal('777')))}（777）讓系統上的每個使用者都能修改並執行該檔案，幾乎沒有檔案需要這樣。</p>`,
    cam: { target: [ST.perms, 2.8, 0], az: 4, el: 8, dist: 34 }, lit: 'term', look: { sym: 1 }, scene: 'perms',
    fig: "以符號使用 chmod",
  },
  {
    kicker: '5.3', title: "對稱式加密與 AES", sub: "一把金鑰負責上鎖與開鎖",
    body: `
      <p class="lede">密碼學的目的是隱藏資訊。加密演算法把資訊（<b>明文</b>）與預先定義的<b>金鑰</b>結合，產生<b>密文</b>；解密則把這個過程倒轉。</p>
      <p>可能的金鑰數量稱為<b>金鑰空間</b>：它越大，攻擊者靠運氣找到正確金鑰所需的時間就越長。<b>對稱式</b>演算法用同一把金鑰加密與解密；<b>非對稱式</b>演算法則用兩把不同的金鑰。</p>
      <p><b>區塊</b>加密處理固定大小的資料塊，每個輸入區塊產生一個輸出區塊；<b>串流</b>加密則連續處理輸入，一次一個元素。</p>
      <p>最常見的對稱式演算法是<b>進階加密標準（AES）</b>，用於 Wi-Fi、網頁瀏覽、磁碟加密，也內建於處理器中。它是區塊加密，區塊為 ${M.AES.bits} 位元（${M.AES.block} 位元組），金鑰為 ${list(M.AES.keys.map(String))} 位元：金鑰越長越安全，但也越慢。圖中 ${M.AES.len} 位元組的訊息（假設）填滿 ${M.AES.blocks} 個區塊，最後一個區塊有填補。</p>
      <p>加密可以在命令列、用 AES Crypt 這類軟體，或用網頁工具完成。使用 OpenSSL 時（金鑰由所輸入的密碼衍生）：</p>
      ${pre([M.OSSL_ENC, M.OSSL_DEC])}`,
    cam: { target: [ST.aes, 2.0, 0], az: -4, el: 10, dist: 46 }, lit: 'aeskey', look: {}, scene: 'aes',
    fig: "三個區塊，一把金鑰",
  },
  {
    kicker: '5.4', title: "非對稱式加密", sub: "一把公開金鑰與一把私密金鑰",
    body: `
      <p class="lede">非對稱式加密讓人們能安全通訊，<b>而不必事先約定共用的秘密金鑰</b>。</p>
      <p>每個將要接收資料的實體，先產生一組<b>金鑰對</b>：長度相同的二進位字串，一起產生，彼此互為數學上的反運算。任一把金鑰都能加密，但只有金鑰對中的另一把才能解密。</p>
      <p>其中一把是<b>公開金鑰</b>，公開讓任何人檢視與使用。另一把是<b>私密金鑰</b>，必須安全保存。如果它外洩、被分享、被竊、損毀或遭到入侵，就必須刪除這組金鑰對並產生新的：安全性取決於私密金鑰。</p>
      <p>要安全地傳送資訊，傳送者用<b>接收者的公開金鑰</b>加密。只有持有對應私密金鑰的接收者才能解密。圖中竊聽者也拿到了公開金鑰，但沒有幫助。</p>
      <p>常見的非對稱式演算法有 <b>RSA</b> 與<b>橢圓曲線密碼學（ECC）</b>，用於數位簽章與數位憑證等。使用 OpenSSL：產生 2048 位元的 RSA 金鑰對、取出公開金鑰、用它加密，再用私密金鑰解密：</p>
      ${pre(M.OSSL_RSA)}`,
    cam: { target: [ST.pair + 0.6, 1.8, 0.8], az: -4, el: 18, dist: 54 }, lit: 'privkey', look: {}, scene: 'pair',
    fig: "用公開金鑰鎖上，用私密金鑰打開",
  },
  {
    kicker: '5.4', title: "金鑰長度", sub: "每多一位元，金鑰空間就加倍",
    body: `
      <p class="lede">金鑰越長，金鑰空間越大。<i>n</i> 位元的金鑰，其金鑰空間為 2<sup><i>n</i></sup>。</p>
      <p>攻擊者隨機猜測，平均需要猜 2<sup><i>n</i></sup>/2 = 2<sup><i>n</i>−1</sup> 次才找到金鑰：也就是金鑰空間的一半。圖中每個方塊代表一把可能的金鑰；每多一位元，方塊群就加倍，而搜尋（藍色）在走到一半時就找到正確的金鑰（紅色）。</p>
      ${tbl(["位元 <i>n</i>", "金鑰數 2<sup><i>n</i></sup>", "平均猜測次數 2<sup><i>n</i>−1</sup>"], keyRows)}
      <p>以 AES 來說，2<sup>${M.AES.keys[0]}</sup> ≈ ${M.sci(M.keyspace(M.AES.keys[0]))}，2<sup>${M.AES.keys[2]}</sup> ≈ ${M.sci(M.keyspace(M.AES.keys[2]))}。</p>
      <p>金鑰越長越安全，但加密與解密也要花更多時間。電腦猜測的速度不斷加快，所以建議的金鑰長度會不時調高。</p>
      <p>金鑰長度只能在<b>同一種演算法內</b>比較：AES 256 位元金鑰比 AES 128 位元金鑰更安全，RSA 4096 位元金鑰比 RSA 2048 位元金鑰更安全，但 RSA 金鑰與 AES 金鑰不能用長度來比較。</p>`,
    cam: { target: [ST.keys + 1.4, 2.6, 0], az: -8, el: 18, dist: 40 }, lit: 'space', look: {}, scene: 'keys',
    fig: "不斷加倍的金鑰空間",
  },
  {
    kicker: '5.5', title: "設計即安全；清理輸入", sub: "把安全內建進去，並清理使用者輸入的內容",
    body: `
      <p class="lede"><b>設計即安全（Secure by design）</b>是一項倡議，要求公司在產品開發的每個階段（包括設計）都把安全內建進去：安全是一項設計原則，而不只是技術功能。</p>
      <p>它的三項原則：公司應<b>對客戶的安全成果負責</b>，打造符合客戶安全需求的產品；<b>採取徹底的透明與問責</b>，迅速分享安全消息與更新；以及<b>建立組織架構與領導力</b>，以安全優先的態度運作。</p>
      <p>它包括<b>預設即安全（secure by default）</b>：安全功能在開箱時就已啟用，使用者不必開啟任何設定，軟體與裝置就是安全的。</p>
      <p>應用程式處理輸入時，通常會用特殊的<b>控制字元</b>將它包住：單引號、雙引號與分號。程式應讓輸入先通過一個函式，檢查它是否符合預期條件且不含控制字元。這個函式可以移除可能有惡意的字元來<b>清理</b>輸入，或是向使用者顯示錯誤並要求重新輸入。這能防範 SQL 注入、XSS 與目錄遍歷。</p>
      ${tbl(['typed', "清理後", 'result'], M.SAN_IN.map((s, k) => [c(s), c(M.SAN_OUT[k]), k === 2 ? "顯示為文字，沒有腳本" : rowsN(M.SAN_ROWS[k])]))}`,
    cam: { target: [ST.san - 0.6, 1.8, 0.4], az: -4, el: 14, dist: 44 }, lit: 'sanitizer', look: {}, scene: 'san',
    fig: "已移除控制字元",
  },
  {
    kicker: '5.6', title: "偵測對資料的攻擊", sub: "稽核紀錄、蜜罐與 DLP",
    body: `
      <p class="lede">裝置會追蹤並記錄資料何時被誰存取。記錄並監控使用者活動稱為<b>稽核紀錄（accounting）</b>。</p>
      <p>分析這些日誌可以發現試圖存取、複製、移動或刪除資料的攻擊者。可疑的活動包括：存取通常不會被存取的檔案、在使用者的正常模式（時段、地點、裝置類型）之外存取檔案，以及嘗試刪除或複製敏感檔案。在圖中假設的日誌裡：</p>
      ${pre(M.ACCESS.map(M.accessLine), { r: M.ACCESS.map((r, i) => (r[0] >= '20' ? i : -1)).filter(i => i >= 0) })}
      <p><b>蜜罐</b>是一個看起來很有價值（信用卡號、PII、密碼）、但裝的是假資料的檔案。沒有任何正當理由去開啟它，所以任何存取都是惡意活動的指標，並會觸發警報：這裡是第 ${M.ALERT_AT + 1} 行，${c(M.HONEY)}。</p>
      <p>選擇偵測型控制措施時要權衡<b>成本</b>（蜜罐與雜湊檢查成本低；第三方的<b>資料外洩防護（DLP）</b>服務會監控整個組織的資料存取、使用與傳輸，效果強但成本較高）、資料的<b>敏感度或關鍵程度</b>（較可能成為目標的資料值得更密切的監控），以及資料的<b>分類</b>（私人、教育、醫療或金融資料通常有法律規定的監控要求）。</p>
      <p>時機很重要。DLP 工具、蜜罐與即時的自動化日誌分析會在攻擊<b>進行時</b>發出警報；日誌分析需要自動化才能跟上。事後的日誌分析與雜湊檢查則在攻擊<b>發生後</b>才發現。這些方法都可能漏掉：雜湊只能偵測被改動的資料，無法偵測被檢視或原封不動被竊的資料；蜜罐則抓不到從未碰它的攻擊者。</p>`,
    cam: { target: [ST.honey - 0.8, 2.2, 0], az: -4, el: 10, dist: 54 }, lit: 'honeyfile', look: {}, scene: 'honey',
    fig: "午夜被開啟的蜜罐",
  },
  {
    kicker: '5.6', title: "驗證檔案的雜湊", sub: "摘要變了，代表檔案變了",
    body: `
      <p class="lede">密碼學雜湊函數是<b>可重現的</b>：相同的輸入永遠得到相同的輸出。所以可以對檔案做雜湊、記錄摘要，之後再對檔案做一次雜湊。如果兩個摘要不同，檔案在這期間就被改動過。</p>
      <p>圖中假設的 ${c(M.HFILE.name)} 內容為「${esc(M.HFILE.before)}」。它的 SHA-256 摘要被記錄下來：</p>
      ${pre([M.H_BEFORE.slice(0, 32), M.H_BEFORE.slice(32)], { b: [0, 1] })}
      <p>有人改了一個字元，把 $1,200 改成 $9,200。再做一次雜湊：</p>
      ${pre([M.H_AFTER.slice(0, 32), M.H_AFTER.slice(32)], { r: [0, 1] })}
      <p>64 個十六進位數字中，兩個摘要只有 ${M.H_SAME} 個位置相同：檔案已被改動。</p>
      <p>雜湊可以在命令列、網站或專用軟體上計算：</p>
      ${tbl(['shell', 'command'], M.HASH_CMDS.map(([sh, cmd]) => [sh, c(cmd)]))}`,
    cam: { target: [ST.hash + 0.4, 2.4, 0], az: -4, el: 8, dist: 46 }, lit: 'digests', look: {}, scene: 'hash',
    fig: "改了一個字元，摘要就變了",
  },
  {
    kicker: '5.6', title: "閱讀網頁伺服器日誌", sub: "每種應用程式攻擊都會留下痕跡",
    body: `
      <p class="lede">檢閱記錄使用者輸入的應用程式日誌與伺服器日誌，就能發現應用程式攻擊。圖中的日誌（假設，${M.LOG.length} 筆請求）每種攻擊各有一筆：</p>
      ${pre(M.LOG.map(M.logLine), { r: M.LOG_TAGS.map((t, i) => (t ? i : -1)).filter(i => i >= 0) })}
      ${tbl(['attack', 'indicator', 'line'], M.INDICATORS.slice().reverse().map(([nm, , what]) => [nm, esc(what), flagged.filter(f => f[1] === nm).map(f => f[0]).join(', ')]))}
      <p><b>SQL 注入</b>：單引號或雙引號、像 ${c("OR 1=1")} 這樣的布林條件、雙破折號 ${c('--')}（SQL 中的註解），或（大寫的）SQL 控制字詞，如 WHERE、IN、FROM。</p>
      <p><b>XSS</b>：使用者輸入中有可疑的標籤，尤其是 ${c('<script>…</script>')}。</p>
      <p><b>目錄遍歷</b>：GET 請求的路徑中含有 ${c('../')} 序列。</p>
      <p><b>緩衝區溢位</b>：URL、cookie、查詢字串或整個請求中有很長的字串。這裡是 ${n0(M.LONG)} 位元組的使用者名稱，因為超過 ${M.URL_MAX} 位元組（假設的上限）而被標記。</p>`,
    cam: { target: [ST.logs - 1.4, 2.4, 0], az: -2, el: 4, dist: 44 }, lit: 'weblog', look: {}, scene: 'logs',
    fig: "逐次攻擊的存取日誌",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  form: { text: "開放式輸入欄位：使用者可以輸入任何字元。沒有驗證的話，這些字元會全部進入查詢。", facts: s => [['typed', esc(M.sqliAt(at(s, 'sqli')).input)]] },
  query: { text: "應用程式組成的查詢：輸入被貼在兩個引號之間。", facts: s => [['query', c(M.query(M.sqliAt(at(s, 'sqli')).input))]] },
  users: { text: `users 資料表（${M.USERS.length} 列假設資料）。被回傳的列向前滑出。`, facts: s => { const q = M.sqliAt(at(s, 'sqli')); return [['returned', `${q.rows.length} of ${M.USERS.length}`]]; } },
  drive6: { text: "一顆存放未加密檔案的硬碟：任何能接觸到硬碟的人都能讀取。", facts: () => M.FILES.map(([o, f]) => [o, f]) },
  acct: { text: "被入侵的帳號。它的權限決定攻擊者能接觸到什麼。", facts: s => { const f = M.filesAt(at(s, 'files')); return [['privileges', f.admin ? 'administrative' : 'standard'], ["可存取的檔案", M.reach(f.admin).filter(Boolean).length]]; } },
  site5: { text: "網站。它的留言板接受任何貼上的內容，沒有經過驗證。", facts: s => [["儲存的腳本", M.xssAt(at(s, 'xss')).stored ? 'yes' : 'no']] },
  adv5: { text: "攻擊者精心製作腳本，並透過連結或儲存的留言送達受害者。", facts: () => [['script', c(M.XSS.script)]] },
  visitors: { text: "訪客的瀏覽器。腳本在這裡執行，可以存取瀏覽器儲存的內容。", facts: s => { const x = M.xssAt(at(s, 'xss')); return [['kind', x.stored ? "儲存型（Type II）" : "反射型（Type I）"], ["已執行腳本", x.run.filter(r => r > 0.5).length]]; } },
  buffer: { text: `緩衝區：${M.BUF.size} 位元組，大小固定。`, facts: s => [['written', `${Math.min(M.bufAt(at(s, 'buf')).shown.length, M.BUF.size)} / ${M.BUF.size} 位元組`]] },
  adjacent: { text: "緊接在緩衝區之後的記憶體，存放程式所依賴的其他資料。溢位會將它覆寫。", facts: s => [['overwritten', `${Math.max(0, M.bufAt(at(s, 'buf')).shown.length - M.BUF.size)} bytes`]] },
  bufin: { text: "輸入。邊界檢查會在寫入前，將其長度與緩衝區的大小相比較。", facts: s => { const b = M.bufAt(at(s, 'buf')); return [['length', b.input.length], ['buffer', M.BUF.size]]; } },
  tree: { text: "伺服器的檔案系統，從根目錄開始。", facts: () => [['images', c(M.BASE)], ['target', c(M.WALK_BAD.at(-1))]] },
  webroot: { text: "網站根目錄：檔案系統中，網站唯一應該提供的部分。", facts: () => [["網站根目錄", c(M.BASE.split('/').slice(0, 3).join('/'))]] },
  req: { text: "被請求的路徑，一次追蹤一段。每個 .. 往上爬一層目錄。", facts: s => { const v = M.travAt(at(s, 'trav')); return [['request', c(v.bad ? M.REQ_BAD : M.REQ_OK)], ["解決到", c(v.path.at(-1))]]; } },
  conf: { text: "機密性喪失：檔案被未經授權的人讀取。", facts: () => [['file', M.CIA[0][2]]] },
  integ: { text: "完整性喪失：檔案被改動而偏離原本的狀態。", facts: () => [['file', M.CIA[1][2]]] },
  avail: { text: "可用性喪失：檔案被破壞或加密，使其他人無法使用。", facts: () => [['file', M.CIA[2][2]]] },
  rest: { text: "靜態資料：儲存在硬碟上。保護硬碟；加密資料。", facts: () => [["以下列方式保護", M.STATES[0][2]]] },
  transit: { text: "傳輸中的資料：從一個裝置傳送到另一個裝置。保護媒介；加密資料。", facts: () => [["以下列方式保護", M.STATES[1][2]]] },
  use: { text: "使用中的資料：由軟體或人員處理。它必須是未加密的，所以由存取控制來保護。", facts: () => [["以下列方式保護", M.STATES[2][2]]] },
  data: { text: "同一份資料在各個狀態下的樣子；掛鎖代表它的加密。", facts: s => { const d = M.statesAt(at(s, 'states')); return [['state', d.open > 0.5 ? "使用中" : d.go2 > 0.01 ? "傳輸中" : "靜止"]]; } },
  recordbox: { text: "一筆假設的客戶紀錄。", facts: () => M.FIELDS.map(([f, k]) => [f, k]) },
  binPII: { text: "個人可識別資訊：能識別出某個人的資料。", facts: () => [['rule', M.LAWS.PII[1]]] },
  binPHI: { text: "受保護的健康資訊：健康、治療與醫療費用支付。", facts: () => [['rule', M.LAWS.PHI[1]]] },
  binPCI: { text: "支付卡資訊：處理一筆刷卡付款所需的資料。", facts: () => [['rule', M.LAWS.PCI[1]]] },
  people: { text: "主體，各被指派一個角色（假設）。", facts: () => M.PEOPLE.map(([n, r]) => [n, r]) },
  rbac: { text: "角色檢查：會計人員可使用薪資軟體，工程師可使用設計檔案。", facts: () => M.OBJECTS.map(([o, r]) => [o, `${r}s`]) },
  rubac: { text: `疊加在上面的一條規則：無論什麼角色，當地時間 ${hours} 以外都不能存取薪資。`, facts: s => { const h = M.modelsAt(at(s, 'models')).h; return [["當地時間", M.clock(h)], ['rule', M.inHours(h) ? 'open' : 'closed']]; } },
  objs: { text: "被保護的客體。", facts: () => M.OBJECTS.map(([o, r]) => [o, `role: ${r}`]) },
  levels: { text: "分級等級，從 Unclassified 到 Top Secret，由管理員指派。", facts: () => M.LEVELS.map((l, i) => [i + 1, l]) },
  subject: { text: `主體，被授權到 ${M.LEVELS[M.SUBJ]}。`, facts: () => [["可讀取", M.LEVELS.filter((l, i) => M.blp('read', M.SUBJ, i)).join(', ')], ["可寫入", M.LEVELS.filter((l, i) => M.blp('write', M.SUBJ, i)).join(', ')]] },
  op: { text: "一次一個操作：資訊向下流向主體（讀取），或由主體向上流出（寫入）。", facts: s => { const b = M.blpAt(at(s, 'blp')); return [['operation', `${b.op[0]} ${M.LEVELS[b.op[1]]}`], ['result', b.ok ? 'allowed' : 'refused']]; } },
  bits9: { text: "九個權限位元：擁有者、群組與其他人各有 r w x。每一組相加成一個八進位數字（4 + 2 + 1）。", facts: s => { const p = M.permsAt(at(s, 'perms'), false); return [['permissions', c(M.rwx(p.mode))], ['octal', M.octal(p.mode)]]; } },
  term: { text: "終端機：chmod 指令，以及顯示結果的 ls -l。", facts: s => { const p = M.permsAt(at(s, 'perms'), true); return [['command', c(p.cmd)], ["ls -l", c(M.rwx(p.mode))]]; } },
  plain: { text: `明文，${M.AES.len} 位元組，切成 ${M.AES.block} 位元組的區塊；最後一個有填補。`, facts: () => M.AES.chunks.map((ch, i) => [`block ${i + 1}`, esc(ch)]) },
  aesenc: { text: "AES 加密：每個明文區塊與金鑰輸入，輸出一個密文區塊。", facts: () => [['block', `${M.AES.bits} bits`], ['command', c(M.OSSL_ENC)]] },
  aesdec: { text: "用同一把金鑰做 AES 解密，就能還原明文。", facts: () => [['command', c(M.OSSL_DEC)]] },
  aeskey: { text: "兩台機器使用的同一把金鑰：對稱式加密。", facts: () => [["金鑰長度", M.AES.keys.join(', ') + ' bits']] },
  sender: { text: "傳送者用接收者的公開金鑰加密。", facts: () => [['uses', "接收者的公開金鑰"]] },
  receiver: { text: "接收者產生金鑰對，公開公開金鑰，保管私密金鑰。", facts: () => [['command', c(M.OSSL_RSA[0])]] },
  eve: { text: "竊聽者也可以拿到公開金鑰。但它無法解密自己加密的內容。", facts: () => [["可解密", 'no']] },
  pubkey: { text: "公開金鑰：公開給任何人用來加密。", facts: () => [['shared', "與所有人共用"]] },
  privkey: { text: "私密金鑰：安全保存。如果它外洩，這組金鑰對就會被刪除並產生新的。", facts: () => [['shared', "不與任何人共用"]] },
  msg5: { text: "訊息：用公開金鑰鎖上後成為密文。", facts: s => [['state', M.pairAt(at(s, 'pair')).open > 0.5 ? 'decrypted' : M.pairAt(at(s, 'pair')).lock > 0.5 ? 'encrypted' : 'plaintext']] },
  space: { text: "金鑰空間：每把可能的金鑰是一個方塊。藍色方塊已被猜過；紅色的是金鑰。", facts: s => { const n = M.keysAt(at(s, 'keys')).n; return [['bits', n], ['keys', M.keyspace(n)], ["平均猜測次數", M.avgGuess(n)]]; } },
  sanin: { text: "輸入的原貌。控制字元以紅色標示。", facts: s => [['input', c(M.SAN_IN[M.sanAt(at(s, 'san')).k])]] },
  sanitizer: { text: "驗證函式：在使用輸入之前，先移除可能有惡意的字元。", facts: () => [['removes', [...M.CONTROL, ...M.TAGS].map(c).join(' ')]] },
  sanout: { text: "應用程式實際使用的內容。", facts: s => { const k = M.sanAt(at(s, 'san')).k; return [['output', c(M.SAN_OUT[k])]]; } },
  acclog: { text: "檔案共用的存取日誌：稽核紀錄。紅色行落在正常模式之外。", facts: () => M.ACCESS.map(r => [r[0], `${r[1]} ${r[2]} ${r[3]}`]) },
  share: { text: "檔案共用（假設）。", facts: () => [['files', M.SHARE.length]] },
  honeyfile: { text: "蜜罐：它看起來很有價值，但資料是假的，所以沒有人有理由去開啟它。", facts: s => [['alert', M.honeyAt(at(s, 'honey')).alarm > 0.5 ? `被 ${M.ACCESS[M.ALERT_AT][1]} 開啟` : "尚無"]] },
  hfile: { text: "被檢查的檔案。", facts: () => [['before', esc(M.HFILE.before)], ['after', esc(M.HFILE.after)]] },
  hasher5: { text: "SHA-256：可重現，所以未改動的檔案永遠得到已記錄的摘要。", facts: () => [['digest', "256 位元，64 個十六進位數字"]] },
  digests: { text: "已記錄的摘要與新的摘要。紅色數字表示不同。", facts: () => [['recorded', c(M.H_BEFORE.slice(0, 16) + '…')], ['now', c(M.H_AFTER.slice(0, 16) + '…')], ["相同的數字", `64 中的 ${M.H_SAME}`]] },
  weblog: { text: "網頁伺服器的存取日誌（假設）。帶有攻擊指標的行會變紅。", facts: () => flagged.map(([n, t]) => [`line ${n}`, t]) },
  scanner: { text: "檢查：逐行測試每一行是否有各種攻擊的指標。", facts: () => M.INDICATORS.map(([nm, , w]) => [nm, esc(w)]) },
};
