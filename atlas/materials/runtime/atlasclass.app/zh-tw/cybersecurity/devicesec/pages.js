// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number and every digest comes from model.js. Every person, password, device, address and log
// is hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${esc(s)}</code>`;
const list = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
const n0 = v => v.toLocaleString('en-US');
const [T0a, T0b] = M.TRY0;
const D5 = M.DIG5, h5 = M.HASH_BITS;
const rule = r => `${String(r[0]).padEnd(5)} ${String(r[1]).padEnd(3)} ${String(r[2]).padEnd(3)} port ${String(r[3]).padEnd(3)} ${String(r[4]).padEnd(11)} # ${r[5]}`;
const pk = p => `${p[0]} ${p[1]} port ${p[2]} ${p[0] === 'IN' ? 'from' : 'to'} ${p[3]}`;
const ip = k => M.IP18.find(r => r.kind === k);
const [BF, SP, CS, UN] = ["線上猜測（暴力破解）", "密碼噴灑", "憑證填充", "異常登入"].map(ip);
const lineNo = e => M.LOG18.indexOf(e) + 1;
const linesOf = r => M.LOG18.filter(e => e.ip === r.ip).map(lineNo);
const span = a => `${a[0]}–${a[a.length - 1]}`;
const setRows = M.SETS.map(([nm, n]) => [nm, n, M.sci(n ** M.LEN12), M.human(M.secs(n ** M.LEN12))]);
const lenRows = M.LENS12.map(L => [L, M.sci(94 ** L), M.human(M.secs(94 ** L))]);
const fwRows = M.PKTS15.map((p, i) => [pk(p), `rule ${M.FW15[i] + 1}`, M.RULES15[M.FW15[i]][0]]);

export const PAGES = [
  {
    kicker: "第 4 章", title: "保護裝置", sub: "惡意軟體、雜湊、身分驗證與日誌",
    body: `
      <p class="lede">裝置根本不需要知道你的密碼。它只需要知道你的密碼<b>雜湊</b>後是什麼。</p>
      <p>圖中（假設的使用者），${T0a.u} 輸入她的密碼。裝置把它送進雜湊函數，並將結果與為她儲存的雜湊值比對：${c(M.short(T0a.h))}。兩者相符，裝置解鎖。</p>
      <p>接著有人嘗試「${esc(T0b.p)}」，只差一個字母。它的雜湊值 ${c(M.short(T0b.h))} 和她的完全不像，所以登入失敗。</p>
      <p>本章是 AP 網路安全的第 4 單元，<b>保護裝置</b>（約 23 堂課）：裝置的種類與攻擊它們的惡意軟體（4.1）、裝置如何驗證使用者以及攻擊者如何攻擊密碼（4.2）、裝置如何受到保護（4.3），以及如何在日誌中偵測對它們的攻擊（4.4）。</p>
      <p>考試依技能而非單元配分：分析風險、降低風險與偵測攻擊，各占 25–40%。其申論題「裝置安全分析」會用到本單元的政策、日誌與防火牆規則。</p>`,
    cam: { target: [ST.login + 0.6, 1.4, 0], az: -6, el: 18, dist: 40 }, lit: 'hasher0', look: {}, scene: 'login',
    fig: "用雜湊來檢查的登入",
  },
  {
    kicker: '4.1', title: "運算裝置", sub: "伺服器、個人、手持、嵌入式",
    body: `
      <p class="lede">裝置儲存、處理並傳輸全世界的數位資料。CED 將它們分成四種。</p>
      <p><b>伺服器電腦</b>為其他電腦提供一種或多種服務（DNS、DHCP、FTP）。任何電腦都可以當伺服器；在企業中，伺服器通常比個人電腦擁有更強的處理能力與更大的儲存空間。</p>
      <p><b>個人電腦</b>是為一個人的工作或娛樂而設計：文書處理、平面設計、網頁瀏覽、媒體。包括桌上型、筆記型與輕便筆記型電腦。</p>
      <p><b>手持電腦</b>（行動電腦、資訊家電）體積較小，靠電池供電：平板、智慧型手機，以及智慧手錶之類的穿戴裝置。</p>
      <p><b>嵌入式電腦</b>是機器的一部分，針對機器的特殊元件採用特定的指令集。它們通常較慢、較便宜，儲存空間極小。內含嵌入式電腦的日常裝置常被稱為<b>物聯網（IoT）</b>裝置：在汽車、火車和飛機中；在關鍵基礎設施中（變電所的斷路器、水處理廠的泵浦）；在醫療設備中（靜脈輸液幫浦、MRI 掃描儀、心律調節器、胰島素幫浦）；以及在洗衣機、咖啡機和恆溫器中。</p>`,
    cam: { target: [ST.devices + 0.4, 1.0, 0], az: -6, el: 20, dist: 42 }, lit: 'kembedded', look: {}, scene: 'devices',
    fig: "四種運算裝置",
  },
  {
    kicker: '4.1', title: "惡意軟體", sub: "依功能分類的惡意軟體",
    body: `
      <p class="lede"><b>惡意軟體</b>是能損壞或破壞裝置或網路、或讓攻擊者存取裝置及其資料的惡意軟體程式。它常是更大計畫中的一項工具。</p>
      <p>圖中顯示前兩種的差別。<b>病毒</b>必須由使用者執行或開啟檔案才會啟動：同一個附件會送到全部 ${M.NPC} 台電腦，但只有使用者開啟它的那 ${M.infected(M.VIRUS_AT, M.RUN.malware)} 台會被感染。<b>蠕蟲</b>從一台電腦<b>在沒有人為互動的情況下</b>擴散到另一台：它自己就能傳到全部 ${M.NPC} 台。</p>
      <p><b>木馬</b>藏在看似無害的軟體中；<b>遠端存取木馬（RAT）</b>讓攻擊者能遠端存取目標。<b>勒索軟體</b>會加密裝置的檔案，並要求在限定時間內支付解密金鑰的贖金。<b>間諜軟體</b>追蹤使用者的行為並回報給攻擊者；<b>鍵盤記錄器</b>（軟體或硬體）記錄按鍵，從中可以取出使用者名稱與密碼。</p>
      <p><b>邏輯炸彈</b>只在符合設定條件時才觸發：某個時間與日期、某種類型或版本的作業系統、某個字元集。<b>Rootkit</b> 深入作業系統，控制它的幾乎每個層面，並且能讓自己對偵測隱形。</p>
      <p>大多數惡意軟體是一個檔案或一組檔案。<b>無檔案惡意軟體</b>存在於 RAM 中，並利用裝置上已安裝的合法程式。</p>`,
    cam: { target: [ST.malware, 0.4, 0], az: -4, el: 30, dist: 46 }, lit: 'worm', look: {}, scene: 'malware',
    fig: "蠕蟲會擴散；病毒會等待",
  },
  {
    kicker: '4.1', title: "裝置漏洞", sub: "裝置是如何被攻破的",
    body: `
      <p class="lede">以下每個弱點都能讓攻擊者造成損失、損壞、中斷或破壞。</p>
      <p><b>未修補的軟體。</b>攻擊者針對已知漏洞開發漏洞利用程式。在未修補的裝置上，漏洞利用可能使系統當機、監看使用者、開啟網路攝影機或麥克風，或奪取控制權並竊取或破壞資訊。</p>
      <p><b>薄弱的身分驗證。</b>攻擊者猜測使用者的密碼，或利用社交工程讓使用者說出密碼。</p>
      <p><b>沒有 BIOS 或 UEFI 密碼。</b>攻擊者可以啟動進入特殊模式（例如復原模式），取得較高的權限，或從外接硬碟載入自己的作業系統，並更改或建立使用者設定檔，包括更改密碼。</p>
      <p><b>自動執行（Autorun）。</b>如果啟用了自動執行，外接硬碟上的惡意軟體在插入的瞬間就會執行：就是圖中循環最後的那個隨身碟。</p>
      <p><b>開啟的連接埠。</b>攻擊者可以利用開啟的連接埠連上裝置。圖中（假設）探測嘗試連接埠 ${list(M.PORTS.map(p => p[0]))}；只有 ${M.OPEN_PORTS.join(', ')}（${M.PORTS.find(p => p[2])[1]}）是開啟的，那就是入口。</p>
      <p><b>沒有防火牆，或設定不當的防火牆</b>，無法過濾掉為了中斷或奪取裝置控制權而送來的惡意資料；<b>沒有防惡意軟體程式</b>，則讓裝置更容易被裝上惡意軟體。</p>`,
    cam: { target: [ST.weak - 1.2, 0.6, 0], az: -36, el: 24, dist: 42 }, lit: 'ports', look: {}, scene: 'weak',
    fig: "探測連接埠；一個自動執行的隨身碟",
  },
  {
    kicker: '4.1', title: "裝置漏洞帶來的風險", sub: "高、中、低",
    body: `
      <p class="lede">裝置漏洞帶來的風險，來自未經授權的存取或惡意軟體，它們讓攻擊者能冒充授權使用者、遠端控制裝置、加密其硬碟以勒索，或將其清除。</p>
      <p>風險有多高，取決於裝置的<b>關鍵程度</b>、它提供的服務和儲存的資料，再加上該漏洞被利用的可能性。CED 的三個範例，由高到低：</p>
      ${tbl(['risk', 'example', 'why'], [
        [M.RISKS[0][0], M.RISKS[0][1], "可能危及敏感資料或關鍵運作"],
        [M.RISKS[1][0], M.RISKS[1][1], "薄弱的身分驗證要求"],
        [M.RISKS[2][0], M.RISKS[2][1], "即使被利用影響也很小"],
      ])}
      <p><b>高</b>風險可能危及敏感資料或關鍵運作。<b>中</b>風險來自薄弱的身分驗證要求，或較不可能被利用的漏洞。<b>低</b>風險是即使被利用也影響很小的漏洞。</p>
      <p>評估一個裝置，意味著記錄每個漏洞的可能性與嚴重程度，然後先緩解最高的。</p>`,
    cam: { target: [ST.risk, 1.2, 0], az: -4, el: 16, dist: 38 }, lit: 'riskhigh', look: {}, scene: 'risk',
    fig: "三個漏洞，依序排名",
  },
  {
    kicker: '4.2', title: "雜湊函數", sub: "任何輸入，固定長度的摘要",
    body: `
      <p class="lede"><b>密碼學雜湊函數</b>（訊息摘要函數）接收任意長度的二進位資料，依固定的一組指令處理，並輸出固定長度的二進位字串：即<b>雜湊值</b>（也稱為檢查碼或訊息摘要）。</p>
      <p>知名的有：MD5；SHA-1、SHA-256 與 SHA-512（安全雜湊演算法）；NTHash；RIPEMD-160。圖中使用 SHA-256，它的摘要永遠是 ${h5['SHA-256']} 位元，寫成 ${M.hexLen(h5['SHA-256'])} 個十六進位數字。</p>
      ${tbl(['input', 'SHA-256'], M.INPUTS5.map((s, i) => [esc(s), c(M.short(D5[i], 16))]))}
      <p>四項性質：<b>可重現</b>，相同的輸入永遠得到相同的雜湊值（兩次都是「${M.INPUTS5[0]}」）；<b>固定長度</b>，${M.INPUTS5[0].length} 個字元或 ${M.INPUTS5[3].length} 都是 ${M.hexLen(h5['SHA-256'])} 位數；<b>抗原像性</b>，給定雜湊值，不可能算出輸入；<b>抗碰撞性</b>，很難找到兩個雜湊值相同的輸入。</p>
      <p>把一個字母從「${M.INPUTS5[0]}」改成「${M.INPUTS5[1]}」，${M.hexLen(h5['SHA-256'])} 個數字中有 ${M.DIFF5[1].length} 個會改變（圖中的紅色）。所以雜湊可以證明資料沒有被改動：只要有任何一點改變，摘要就會不同。</p>`,
    cam: { target: [ST.hash + 0.2, 0.8, 0], az: -4, el: 16, dist: 48 }, lit: 'digest5', look: {}, scene: 'hash',
    fig: "改一個字母，整個摘要都變了",
  },
  {
    kicker: '4.2', title: "碰撞", sub: "輸入比輸出多",
    body: `
      <p class="lede"><i>n</i> 位元的雜湊有 2<sup><i>n</i></sup> 種可能的輸出。可能的輸入數量是無限的，所以兩個不同的輸入勢必會產生相同的雜湊值：即<b>碰撞</b>。</p>
      <p>圖中把它縮小到看得見的程度：一個玩具的 ${M.TOY_BITS} 位元雜湊（SHA-256 的第一個十六進位數字）只有 2<sup>${M.TOY_BITS}</sup> = ${M.TOY_OUT} 種輸出。丟進 ${M.WORDS6.length} 個單字，必定有某個輸出被打中兩次。這裡很早就發生了：第 ${M.FIRST6 + 1} 個單字「${M.WORDS6[M.FIRST6]}」落在輸出 ${M.BIN6[M.FIRST6]}，而它已經被「${M.WORDS6[M.PARTNER6]}」佔用了。</p>
      <p>真正的雜湊有非常多種輸出（SHA-256 為 2<sup>${h5['SHA-256']}</sup>），靠嘗試輸入來找碰撞是辦不到的。這就是<b>抗碰撞</b>的意思：碰撞存在，但很難找到。</p>
      <p>攻擊者試圖<b>強迫產生碰撞</b>來破壞雜湊函數。如果存在能對某個雜湊函數強迫產生碰撞的有效演算法，它就會被<b>棄用</b>：不再用於安全的場合。${list(M.DEPRECATED)} 已被棄用。</p>
      ${tbl(['hash', 'bits', 'outputs', ''], Object.entries(h5).map(([k, b]) => [k, b, `2<sup>${b}</sup>`, M.DEPRECATED.includes(k) ? 'deprecated' : '']))}`,
    cam: { target: [ST.collide, 1.4, 0], az: -4, el: 14, dist: 38 }, lit: 'balls6', look: {}, scene: 'collide',
    fig: "十七個單字，十六種輸出",
  },
  {
    kicker: '4.2', title: "儲存密碼", sub: "雜湊，並加鹽",
    body: `
      <p class="lede">以密碼為基礎的服務絕不應以明文儲存密碼：只要攻擊者拿到 user:password 目錄，就一次知道所有使用者的密碼。</p>
      <p>取而代之的是，每個密碼都經過雜湊，並儲存<b>雜湊值</b>。登入時，輸入的密碼會被雜湊，並與儲存的雜湊值比對；如果相符，使用者就通過驗證（開場那張圖）。</p>
      <p>雜湊是可重現的，所以兩位使用者若用相同的密碼，目錄中就會出現相同的雜湊值。圖中（假設）${M.USERS7[0][0]} 與 ${M.USERS7[1][0]} 都選了「${M.PW7}」：兩人都儲存了 ${c(M.short(M.PLAIN7[0]))}，破解一個就等於破解兩個。</p>
      <p>為了防止這種情況，會將一小段隨機位元，稱為<b>鹽值</b>，與每位使用者的密碼一起做雜湊。每位使用者的鹽值都是唯一的，所以相同的密碼會得到不同的雜湊值：</p>
      ${tbl(['user', 'salt', "SHA-256（鹽值 + 密碼）"], M.USERS7.map(([u, s], i) => [u, c(s), c(M.short(M.SALTED7[i], 16))]))}
      <p>鹽值與雜湊值存放在一起；它不是秘密。它的作用是讓每位使用者的雜湊值都不一樣。</p>`,
    cam: { target: [ST.salt, 0.8, 0], az: -4, el: 18, dist: 52 }, lit: 'salt7', look: {}, scene: 'salt',
    fig: "相同的密碼，不同的鹽值",
  },
  {
    kicker: '4.2', title: "線上與離線攻擊", sub: "在入口處，或針對被竊的檔案",
    body: `
      <p class="lede">如果攻擊者取得了合法使用者的密碼，而組織又沒有啟用 MFA 或其他保護措施，攻擊者就能使用該使用者的所有存取權與權限。</p>
      <p>密碼攻擊分為<b>線上</b>與<b>離線</b>。<b>線上</b>攻擊是在運作中的身分驗證入口嘗試 user:password 組合。<b>離線</b>攻擊則是已經取得 user:password 資料庫，並在攻擊者自己的電腦上對它進行攻擊，這會<b>繞過任何帳號鎖定</b>。</p>
      <p>圖中對 devon 用同樣的 ${M.GUESS8.length} 個常見密碼（假設）以兩種方式攻擊，他的密碼是其中最後一個。在入口處，帳號在 ${M.LOCK} 次無效嘗試後被鎖定，所以第 ${M.HIT8 + 1} 次猜測永遠不會被嘗試。離線時，每個猜測都會被雜湊並與被竊的雜湊值比對，沒有任何東西能阻止這個過程，第 ${M.HIT8 + 1} 次猜測「${M.GUESS8[M.HIT8]}」就命中了。</p>
      <p>雜湊無法反推；離線工具只是不斷對候選密碼做雜湊，直到有一個與擷取到的雜湊值相符，然後那個密碼就能登入真正的帳號。</p>`,
    cam: { target: [ST.onoff + 0.6, 0.8, 0], az: -4, el: 22, dist: 48 }, lit: 'offline8', look: {}, scene: 'onoff',
    fig: "被鎖定的入口；被竊的雜湊值",
  },
  {
    kicker: '4.2', title: "噴灑與憑證填充", sub: "利用習慣的線上攻擊",
    body: `
      <p class="lede">許多使用者設定容易猜到的密碼，也有許多人儘管被警告過，仍在各處重複使用同一個密碼（或其變化版）。</p>
      <p><b>密碼噴灑</b>是拿一個常見密碼去嘗試許多不同的帳號。圖中（左側，假設）「${M.SPRAY.pw}」對 ${M.SPRAY.users.length} 個帳號各試一次，其中 ${M.SPRAY.weak} 個成功了。每個帳號只試一次，就不會超過各帳號的鎖定上限。</p>
      <p>有些服務和裝置（交換器、路由器、IoT 裝置）出廠時就帶有<b>預設的管理使用者與密碼</b>。<b>憑證填充</b>是用常見的預設憑證，或被竊的帳號憑證來嘗試存取。圖中（右側）把一份預設帳密清單拿去試 ${M.STUFF.device}；${c(M.STUFF.pairs[M.STUFF.works].join(':'))} 從未被更改。</p>
      <p>被竊的憑證來自資料外洩：當組織的使用者資料庫被竊，使用者名稱、電子郵件和密碼會被出售或張貼在網路上，攻擊者經常一開始就拿目標外洩的憑證去其他服務嘗試。重複使用會把一次外洩變成多次。</p>`,
    cam: { target: [ST.spray - 0.4, 0.6, 0], az: -4, el: 26, dist: 54 }, lit: 'spray9', look: {}, scene: 'spray',
    fig: "一組密碼，許多帳號；許多組帳密，一台路由器",
  },
  {
    kicker: '4.2', title: "暴力破解、字典攻擊與彩虹表", sub: "針對雜湊的離線攻擊",
    body: `
      <p class="lede">離線攻擊使用自動化的雜湊破解工具：對可能的密碼做雜湊，並與擷取到的雜湊值逐一比對。</p>
      <p><b>暴力破解</b>攻擊會測試使用者<b>所有</b>可能的密碼。${M.PIN.digits} 位數的 PIN 有 ${M.PIN.base}<sup>${M.PIN.digits}</sup> = ${n0(M.PIN_ALL)} 種可能：最多猜 ${n0(M.PIN_ALL)} 次，平均 ${n0(M.PIN_AVG)} 次。<b>字典</b>攻擊只測試一份<b>常見密碼清單</b>，數量少得多，並能找出清單上的任何密碼。</p>
      <p><b>彩虹表</b>攻擊事先把一份常見密碼清單做雜湊，建成一張包含每個密碼及其雜湊值的表，並<b>依雜湊值排序</b>。擷取到的雜湊值只要在表中搜尋即可。圖中（假設）表中有 ${M.DICT10.length} 個密碼；在 ${M.BREACH10.length} 個擷取到的雜湊值中，找到了 ${M.FOUND10.length} 個（${list(M.FOUND10.map(f => f.u))}）。${M.BREACH10.find(b => !M.look10(b.h)).u} 的長隨機密碼不在表中。</p>
      <p>鹽值能擊敗這張表。加了鹽值 ${c(M.SALT10)} 之後，「monkey」的雜湊值變成 ${c(M.short(M.SALTED10))}，不在任何預先算好的表中：攻擊者得為每個鹽值重新建立一張表。</p>`,
    cam: { target: [ST.crack - 1.6, 1.0, 0], az: -4, el: 12, dist: 44 }, lit: 'rainbow', look: {}, scene: 'crack',
    fig: "彩虹表查詢",
  },
  {
    kicker: '4.2', title: "身分驗證因素", sub: "知道、擁有、本身、位置",
    body: `
      <p class="lede"><b>身分驗證機制</b>是驗證使用者身分的技術控制措施，讓只有授權的使用者能存取系統。使用者提供的證明稱為<b>因素</b>。</p>
      ${tbl(['factor', "它是什麼", 'examples'], M.FACTORS.map(([k, w, e]) => [k, w, e]))}
      <p><b>知識因素</b>必須讓攻擊者難以猜到，這也可能讓使用者更難記住。<b>持有因素</b>是使用者獨有的物品；越難取得或複製，就越安全。<b>生物特徵因素</b>測量身體（指紋、掌紋、臉、虹膜或視網膜、聲音），由於每個人都獨一無二，所以很難複製。<b>位置因素</b>使用 Wi-Fi 訊號、GPS、時區設定與 IP 位址，並以規則依位置允許或拒絕存取。</p>
      <p><b>多重要素驗證（MFA）</b>使用不只一種因素。它比單一因素驗證更安全，因為使用者必須提供至少兩個獨立的因素。圖中，門只有在輸入密碼（${M.FACTORS[M.MFA[0]][0]}）與使用者手機上的驗證碼（${M.FACTORS[M.MFA[1]][0]}）之後才會開啟：光有被盜的密碼是不夠的。</p>`,
    cam: { target: [ST.factors + 0.2, 1.0, 0], az: -4, el: 18, dist: 44 }, lit: 'mfa', look: {}, scene: 'factors',
    fig: "四種因素；兩個才能開門",
  },
  {
    kicker: '4.2', title: "登入設定", sub: "複雜度、長度、期限、歷史、鎖定",
    body: `
      <p class="lede">登入設定是在裝置上設定的。每一項都會讓密碼攻擊變慢，或讓密碼的有效期變短。</p>
      <p><b>複雜度</b>：新密碼必須在每一組字元中至少包含一個字元：大寫字母（A–Z）、小寫字母（a–z）、數字（0–9），以及 ${M.SPECIAL.length} 種特殊字元。字元組越多，每個字元的可能性就越多。對 ${M.LEN12} 個字元，以及一個假設每秒猜 ${M.sci(M.RATE12)} 次的離線工具而言：</p>
      ${tbl(['sets', 'characters', `${M.LEN12} 個字元的密碼`, "全部試完需要"], setRows)}
      <p><b>最小長度</b>：每多一個字元，可能性又會再乘上一倍。在全部 ${M.SETS[3][1]} 種字元的情況下：</p>
      ${tbl(['length', 'passwords', "全部試完需要"], lenRows)}
      <p><b>最長密碼使用期限</b>會要求每隔幾天更換一次，通常是 ${M.LOCKOUT.age.join(' or ')}；這可能把持有舊密碼的攻擊者擋在門外，不過有些國家標準建議不要強制更換，因為這會讓人養成像 PasswordFall2028 這樣的模式。<b>密碼歷史</b>會儲存先前 ${M.LOCKOUT.history.join('–')} 個雜湊值，讓使用者不能重複使用。<b>鎖定</b>是在 ${M.LOCKOUT.after.join('–')} 次無效嘗試後將帳號鎖定一段時間，這能阻止攻擊者在線上無止境地猜測。</p>`,
    cam: { target: [ST.settings + 0.2, 1.6, 0], az: -4, el: 8, dist: 40 }, lit: 'bars12', look: {}, scene: 'settings',
    fig: "依字元組與長度計算的可能密碼數",
  },
  {
    kicker: '4.3', title: "裝置安全政策", sub: "管理控制",
    body: `
      <p class="lede">政策是<b>管理控制</b>：規定組織裝置如何使用的書面規則。</p>
      <p><b>可接受使用政策</b>描述使用者在組織的裝置上被允許、禁止或被要求做什麼：封鎖特定網站或某類網站（社群媒體、遊戲）、要求保持軟體更新、允許周邊裝置、禁止外接硬碟或媒體。</p>
      <p><b>密碼政策</b>規定對密碼的要求：最小或最大長度；使用者可保留密碼的最短或最長時間；禁止重複使用；組成規則（不得使用字典單字、字元組要求）；以及建議使用安全的密碼管理工具，而不是把密碼寫下來。</p>
      <p><b>軟體安裝政策</b>規定使用者可以安裝哪些軟體（如果有的話），通常並附有流程，讓使用者申請其角色所需的軟體：禁止安裝、申請流程、核准軟體清單。</p>
      <p>圖中各顯示一個例子（假設）。政策規定必須發生什麼；登入設定和主機防火牆這類技術控制措施，則是裝置如何落實它的方法。</p>`,
    cam: { target: [ST.policy, 1.6, 0], az: -4, el: 8, dist: 54 }, lit: 'pol1', look: {}, scene: 'policy',
    fig: "三項政策",
  },
  {
    kicker: '4.3', title: "防惡意軟體與更新", sub: "簽章、隔離與修補程式",
    body: `
      <p class="lede"><b>防惡意軟體程式</b>（有時稱為防毒軟體）會隔離並移除可能損壞、監視或破壞系統的惡意軟體。</p>
      <p>惡意軟體含有使其可被偵測的指標，稱為<b>簽章</b>。軟體維護一個惡意軟體簽章資料庫，定期掃描裝置上的檔案，並逐一與資料庫比對；符合的會被隔離並移除。圖中（假設）簽章是檔案的 SHA-256 雜湊值：在 ${M.FILES14.length} 個檔案中，有 ${M.BAD14.filter(Boolean).length} 個符合（${list(M.FILES14.filter((_, i) => M.BAD14[i]).map(f => c(f[0])))}）並被送進隔離區。</p>
      <p>當作業系統或軟體發現漏洞時，廠商會修復並發送<b>更新</b>；小型的更新稱為<b>修補程式</b>。讓作業系統與應用程式保持在最新版本，可以防止攻擊者利用<b>已知</b>漏洞。</p>
      <p>圖的右側，同一個漏洞利用程式打到兩台筆電：一台仍是版本 ${M.PATCH.old}，被它接管；另一台已修補到 ${M.PATCH.fixed}，它需要的破口已經不存在。</p>`,
    cam: { target: [ST.antimal - 0.6, 0.8, 0], az: -4, el: 20, dist: 58 }, lit: 'scanner', look: {}, scene: 'antimal',
    fig: "簽章掃描；一台已修補與一台未修補的筆電",
  },
  {
    kicker: '4.3', title: "主機型防火牆", sub: "依序套用規則，第一個符合的生效",
    body: `
      <p class="lede"><b>主機型防火牆</b>允許或拒絕進出單一裝置的流量，是在主機位於遭入侵的網路上時額外的一層安全防護。</p>
      <p>它是裝置上依一組規則（<b>ACL</b>）運作的軟體，就像網路防火牆一樣。規則是<b>依序套用，第一條符合的規則</b>決定結果。規則可依來源或目的連接埠或 IP 位址、服務、協定或應用程式來允許或拒絕。圖中的筆電（假設，${M.HOST15}）：</p>
      ${pre(M.RULES15.map((r, i) => `${i + 1}  ${rule(r)}`))}
      ${tbl(['packet', "第一個符合的", 'result'], fwRows)}
      <p>來自 ${M.PKTS15[2][3]} 的 SSH 封包不會被規則 2 擋下，因為它不符合該規則；它會往下落到預設拒絕。主機防火牆也可以封鎖<b>出站</b>流量：規則 1 擋下出站的 FTP，所以擁有遠端存取權的攻擊者無法用 FTP 把檔案外傳到自己的伺服器。</p>
      <p>主機防火牆應該一律封鎖裝置不需要的連接埠和服務。</p>`,
    cam: { target: [ST.fw, 0.8, 0], az: -4, el: 18, dist: 50 }, lit: 'acl', look: {}, scene: 'fw',
    fig: "由上往下閱讀的 ACL",
  },
  {
    kicker: '4.4', title: "入侵指標", sub: "日誌與檔案揭露的線索",
    body: `
      <p class="lede">運算系統會記錄系統程序與設定、登入嘗試、檔案下載嘗試與使用者動作。日誌可以用來重建事件發生前與發生期間的情況。</p>
      <p><b>入侵指標（IoC）</b>是攻擊者已經入侵裝置或網路的證據。<b>驗證日誌</b>記錄每一次嘗試登入，所以分析它們可以揭露被嘗試的攻擊。圖中各顯示一種類型的一個例子（假設）：</p>
      <p><b>主機型 IoC</b>，在日誌與設定值中找到：異常建立或修改的檔案、非預期的程序或服務、未經授權的設定變更、未經授權的軟體安裝或更新。</p>
      <p><b>檔案型 IoC</b>，在檔案中找到，通常是可執行檔：雜湊值與已知惡意軟體相符的檔案（這裡是 ${c(M.IOC_FILE.name)}，${c(M.short(M.IOC_FILE.hash, 16))}）、已知由某些惡意軟體建立的檔名、與惡意活動相關的檔案路徑。</p>
      <p><b>行為型 IoC</b>，在驗證與存取日誌中找到：多次登入失敗、異常的登入時間或地點、未經授權嘗試存取敏感資料、嘗試提升權限。</p>`,
    cam: { target: [ST.ioc, 1.4, 0], az: -4, el: 8, dist: 54 }, lit: 'ioc_file', look: {}, scene: 'ioc',
    fig: "主機、檔案與行為指標",
  },
  {
    kicker: '4.4', title: "選擇偵測方法", sub: "效能、成本、關鍵程度",
    body: `
      <p class="lede">偵測工具會使用裝置的記憶體和處理能力，所以選擇時要權衡<b>效能</b>、<b>成本</b>，以及裝置的<b>敏感度或關鍵程度</b>。</p>
      <p><b>異常型</b>工具比<b>簽章型</b>工具耗用更多資源。圖中（假設的單位），簽章工具需要 ${M.TOOLS17.signature}，異常工具需要 ${M.TOOLS17.anomaly}：伺服器和筆電兩種都能執行，手機只能執行簽章工具，而恆溫器兩種都不行，就像許多嵌入式裝置一樣。</p>
      <p><b>成本</b>：每台要監控的裝置都要有軟體授權。有些組織會向第三方購買<b>端點偵測與回應（EDR）</b>：價格昂貴，但能對組織的所有裝置採取統一的做法，通常附有集中式的警報平台。</p>
      <p><b>關鍵程度</b>：儲存敏感資料或提供關鍵服務的裝置更可能成為目標，並在可能時適合採用<b>混合</b>模式，也就是兩種方法並用：圖中的伺服器就是這樣。</p>
      <p>評估一種方法的影響：簽章偵測<b>比較快</b>，而耗用大量資源的工具會拖慢裝置的效能。簽章偵測的<b>誤報率低</b>，但<b>比較容易被攻擊者繞過</b>。而從攻擊的<b>階段</b>來看，攻擊者到了裝置上，就已經通過了實體與網路控制；在那裡偵測並阻止他們，仍然可以保護敏感資料與關鍵服務。</p>`,
    cam: { target: [ST.choose, 1.4, 0], az: -4, el: 10, dist: 42 }, lit: 'ano17', look: {}, scene: 'choose',
    fig: "各個裝置能執行什麼",
  },
  {
    kicker: '4.4', title: "閱讀驗證日誌", sub: "每種密碼攻擊都會留下一種模式",
    body: `
      <p class="lede">線上密碼攻擊可以在驗證日誌中被偵測到。離線攻擊則<b>不能</b>：它們發生在攻擊者的電腦上。</p>
      <p>圖中的日誌（假設的主機 plant-hmi，${M.LOG18.length} 行）每種模式各有一例：</p>
      ${pre(M.LOG18.map((e, i) => `${String(i + 1).padStart(2)} ${M.logLine(e).replace('Nov 10 ', '').replace(' plant-hmi', '')}`), { r: M.LOG18.map((e, i) => (M.kindOf(e) === 'normal' ? -1 : i)).filter(i => i >= 0) })}
      <p><b>一位使用者，多次錯誤密碼</b>：第 ${span(linesOf(BF))} 行，來自 ${BF.ip} 的 ${[...BF.users][0]} 帳號在 ${BF.span} 秒內失敗 ${BF.fails} 次，這是針對單一帳號的線上攻擊。</p>
      <p><b>密碼噴灑</b>：許多使用者在幾秒之內，從同一個 IP 位址（或不尋常的位址）嘗試登入。第 ${span(linesOf(SP))} 行：來自 ${SP.ip} 的 ${SP.users.size} 個帳號，在 ${SP.span} 秒內。</p>
      <p><b>憑證填充</b>：短時間內連續出現一系列預設的 user:password 組合，通常來自同一個 IP。第 ${span(linesOf(CS))} 行：來自 ${CS.ip} 的 ${list([...CS.users])}，在 ${CS.span} 秒內。</p>
      <p><b>被盜的密碼</b>：授權使用者從意想不到的地點或 IP，或在異常的時間登入。第 ${linesOf(UN)[0]} 行：${[...UN.users][0]}，於 ${M.LOG18.find(e => e.ip === UN.ip).time} 從 ${UN.ip} 被接受。如果 user:password 雜湊資料庫遭到入侵，其中每個密碼都必須視為不安全，並強制所有使用者重設。</p>`,
    cam: { target: [ST.authlog + 2.0, 0.6, 0], az: -2, el: 6, dist: 58 }, lit: 'log18', look: {}, scene: 'authlog',
    fig: "逐次攻擊的驗證日誌",
  },
];

const at = (s, k) => M.T(s, k);
const PW = 'hypothetical';
export const PLATES = {
  portal0: { text: "登入：一個使用者名稱，與為它輸入的密碼。", facts: s => { const l = M.loginAt(at(s, 'login')), t = M.TRY0[l.k]; return [['user', t.u], ['typed', esc(t.p)]]; } },
  hasher0: { text: "雜湊函數（SHA-256）：密碼進去，固定長度的摘要出來。裝置從不儲存密碼本身。", facts: s => { const t = M.TRY0[M.loginAt(at(s, 'login')).k]; return [['digest', c(M.short(t.h, 16))]]; } },
  table0: { text: `儲存的雜湊值，每位使用者一個（${PW} 位使用者）。輸入內容的摘要，會與該使用者那一列比對。`, facts: () => M.STORED0.map(([u, h]) => [u, c(M.short(h))]) },
  lock0: { text: "裝置：只有兩個雜湊值完全相符才會解鎖。", facts: s => { const l = M.loginAt(at(s, 'login')); return [['result', l.res > 0.5 ? (M.TRY0[l.k].ok ? "相符：已解鎖" : "不符：已鎖定") : 'comparing']]; } },
  kserver: { text: M.KINDS[0][2][0].toUpperCase() + M.KINDS[0][2].slice(1) + "；通常比個人電腦擁有更強的處理能力與更大的儲存空間。", facts: () => [['kind', 'server']] },
  kpersonal: { text: "為一個人設計：工作與娛樂。", facts: () => [['kind', "個人電腦"]] },
  khandheld: { text: "比個人電腦小，靠電池供電。", facts: () => [['kind', 'handheld']] },
  kembedded: { text: "屬於機器一部分的電腦：較慢、較便宜、儲存空間極小，有特定的指令集。日常常見的就是 IoT 裝置。", facts: () => [['kind', "嵌入式（IoT）"]] },
  worm: { text: "蠕蟲自己從一台電腦擴散到另一台電腦，不需要人為互動。", facts: s => [['infected', `${M.infected(M.WORM_AT, at(s, 'malware'))} of ${M.NPC}`], ["已開啟的檔案", 0]] },
  virus: { text: "病毒必須由使用者執行或開啟檔案才會啟動。同一個附件會送到每一台電腦。", facts: s => [['infected', `${M.infected(M.VIRUS_AT, at(s, 'malware'))} of ${M.NPC}`], ["收到的附件", M.NPC]] },
  laptop3: { text: "一台沒有 BIOS/UEFI 密碼、且啟用了自動執行的筆電（假設）。", facts: () => [['autorun', 'enabled']] },
  ports: { text: "筆電上的連接埠。關閉的會拒絕探測；開啟的則讓攻擊者連上。", facts: () => M.PORTS.map(([p, nm, o]) => [`${p} ${nm}`, o ? 'open' : 'closed']) },
  probe: { text: "攻擊者的探測，一次一個連接埠。", facts: s => { const w = M.weakAt(at(s, 'weak')); return [['probing', w.k >= 0 && w.k < M.PORTS.length ? `port ${M.PORTS[w.k][0]}` : '—']]; } },
  usb: { text: "一顆帶有惡意軟體的外接硬碟。啟用自動執行時，一插入就會執行。", facts: s => [['malware', M.weakAt(at(s, 'weak')).run ? 'running' : "尚未"]] },
  riskhigh: { text: M.RISKS[0][1] + '.', facts: () => [['risk', 'high'], ['why', "敏感資料、關鍵運作"]] },
  riskmod: { text: M.RISKS[1][1] + '.', facts: () => [['risk', 'moderate'], ['why', "薄弱的驗證"]] },
  risklow: { text: M.RISKS[2][1] + '.', facts: () => [['risk', 'low'], ['why', "即使被利用影響也很小"]] },
  inputs5: { text: "任意長度的輸入。", facts: s => { const k = M.hashAt(at(s, 'hash')).k; return [['input', esc(M.INPUTS5[k])], ['characters', M.INPUTS5[k].length]]; } },
  hasher5: { text: "SHA-256：對每個輸入都使用同一組指令。", facts: () => [['output', `${M.HASH_BITS['SHA-256']} bits`]] },
  digest5: { text: "摘要：永遠是 64 個十六進位數字。紅色數字與「apple」的摘要不同。", facts: s => { const k = M.hashAt(at(s, 'hash')).k; return [["改變的位數", `64 中的 ${M.DIFF5[k].length}`]]; } },
  bins6: { text: `${M.TOY_BITS} 位元玩具雜湊的 ${M.TOY_OUT} 種輸出。`, facts: () => [['outputs', `2^${M.TOY_BITS} = ${M.TOY_OUT}`]] },
  balls6: { text: "單字落入其雜湊值所指的輸出。第一個落在已被佔用輸出上的就是碰撞（紅色）。", facts: s => { const n = M.collideAt(at(s, 'collide')); return [["已放入的單字", n], ["第一次碰撞", n > M.FIRST6 ? `${M.WORDS6[M.FIRST6]} and ${M.WORDS6[M.PARTNER6]}` : "尚無"]]; } },
  salt7: { text: "每位使用者一個唯一的隨機鹽值，與密碼一起做雜湊。", facts: () => M.USERS7.map(([u, s]) => [u, c(s)]) },
  table7: { text: "儲存的目錄。沒有鹽值時，相同的密碼會顯示為相同的雜湊值（紅色）。", facts: s => { const st = M.saltAt(at(s, 'salt')); return [['salted', st.salted ? "是：雜湊值不同" : "否：雜湊值相同"]]; } },
  portal8: { text: `線上攻擊：對運作中的登入入口猜測。帳號在 ${M.LOCK} 次無效嘗試後鎖定。`, facts: s => [['tried', `${M.triedOnline(at(s, 'onoff'))} of ${M.GUESS8.length}`], ['locked', M.triedOnline(at(s, 'onoff')) >= M.LOCK ? 'yes' : 'no']] },
  offline8: { text: "離線攻擊：被竊的雜湊值在攻擊者自己的電腦上。不會鎖定；每個猜測都被雜湊並比對。", facts: () => [["被竊的雜湊值", c(M.short(M.HASH8))], ['match', `guess ${M.HIT8 + 1}`]] },
  spray9: { text: `密碼噴灑：一個常見密碼（「${M.SPRAY.pw}」）對許多帳號，各試一次。`, facts: () => [['accounts', M.SPRAY.users.length], ["成功的有", M.SPRAY.weak]] },
  stuff9: { text: "憑證填充：預設（或被竊）的 user:password 組合在一台裝置上逐一嘗試。", facts: () => [['pairs', M.STUFF.pairs.length], ['worked', c(M.STUFF.pairs[M.STUFF.works].join(':'))]] },
  rainbow: { text: "彩虹表：常見密碼事先做好雜湊，並依雜湊值排序，所以查詢很快。", facts: () => [['passwords', M.DICT10.length]] },
  captured: { text: "從被入侵的資料庫擷取的雜湊值，逐一查詢；最後一個有加鹽。", facts: s => { const k = M.crackAt(at(s, 'crack')).k, b = M.BREACH10[k]; return [["向上看", b ? b.u : "一個加鹽的雜湊值"], ['found', b ? (M.look10(b.h) ?? "不在表中") : "不在表中"]]; } },
  f_knowledge: { text: M.FACTORS[0][1] + ': ' + M.FACTORS[0][2] + '.', facts: () => [['factor', 'knowledge']] },
  f_possession: { text: M.FACTORS[1][1] + ': ' + M.FACTORS[1][2] + '.', facts: () => [['factor', 'possession']] },
  f_biometric: { text: M.FACTORS[2][1] + ': ' + M.FACTORS[2][2] + '.', facts: () => [['factor', 'biometric']] },
  f_location: { text: M.FACTORS[3][1] + ': ' + M.FACTORS[3][2] + '.', facts: () => [['factor', 'location']] },
  mfa: { text: "多重要素驗證：這扇門需要兩個獨立的因素，一個密碼與一個手機驗證碼。", facts: s => { const f = M.factorsAt(at(s, 'factors')); return [["已給出的因素", (f.one > 0.5) + (f.two > 0.5)], ['door', f.open > 0.5 ? 'open' : 'shut']]; } },
  bars12: { text: `隨著加入字元組，${M.LEN12} 個字元的密碼有多少種（高度：該數量的位數）。`, facts: () => M.SETS.map(([nm, n]) => [nm, M.sci(n ** M.LEN12)]) },
  lens12: { text: "隨著長度增加，用全部 94 種字元可組成多少種密碼。", facts: () => M.LENS12.map(L => [`${L} characters`, M.sci(94 ** L)]) },
  pol0: { text: "可接受使用：在組織的裝置上被允許、禁止或被要求的事項。", facts: () => [['rules', M.POLICIES[0][1].length]] },
  pol1: { text: "密碼：長度、期限、重複使用、組成方式，以及密碼管理員。", facts: () => [['rules', M.POLICIES[1][1].length]] },
  pol2: { text: "軟體安裝：使用者可以安裝什麼，以及如何申請更多。", facts: () => [['rules', M.POLICIES[2][1].length]] },
  scanner: { text: "掃描：把每個檔案的簽章（它的雜湊值）與資料庫比對。", facts: s => { const k = M.antimalAt(at(s, 'antimal')).k; return [['scanning', k >= 0 && k < M.FILES14.length ? c(M.FILES14[k][0]) : '—']]; } },
  sigdb: { text: "簽章資料庫：已知惡意軟體的雜湊值。", facts: () => M.SIG14.map((h, i) => [`${i + 1}`, c(M.short(h))]) },
  quar: { text: "隔離：符合的檔案被隔離，然後移除。", facts: () => [['quarantined', M.BAD14.filter(Boolean).length]] },
  patch: { text: `同一個漏洞利用程式，對版本 ${M.PATCH.old}（未修補）與 ${M.PATCH.fixed}（已修補）。`, facts: () => [['unpatched', "被接管"], ['patched', 'unaffected']] },
  acl: { text: "由上往下閱讀的 ACL。第一條符合封包的規則決定結果；最後一條規則拒絕其餘所有。", facts: s => { const k = M.fwAt(at(s, 'fw')).k; return [['packet', pk(M.PKTS15[k])], ["第一個符合的", `規則 ${M.FW15[k] + 1}:${M.RULES15[M.FW15[k]][0]}`]]; } },
  hostfw: { text: `圍繞著一台筆電 ${M.HOST15} 的主機防火牆：它過濾進出的流量。`, facts: () => [['host', M.HOST15]] },
  pkts15: { text: "進出的封包。被允許的通過（藍色）；被拒絕的在防火牆停下（紅色）。", facts: s => { const k = M.fwAt(at(s, 'fw')).k; return [['result', M.RULES15[M.FW15[k]][0]]]; } },
  ioc_host: { text: "主機型：在日誌與設定值中找到。", facts: () => M.IOCS[0][3].map((l, i) => [`${i + 1}`, esc(l)]) },
  ioc_file: { text: "檔案型：在檔案中找到，通常是可執行檔。", facts: () => [['file', c(M.IOC_FILE.name)], ['hash', c(M.short(M.IOC_FILE.hash))], ["已知惡意軟體", M.KNOWN16.includes(M.IOC_FILE.hash) ? 'yes' : 'no']] },
  ioc_behavior: { text: "行為型：在驗證與存取日誌中找到。", facts: () => M.IOCS[2][3].map((l, i) => [`${i + 1}`, esc(l)]) },
  dev17: { text: "四個裝置，以及每個裝置能撥給偵測工具的資源（假設的單位）。", facts: () => M.DEV17.map(([, nm, cap]) => [nm, cap]) },
  sig17: { text: `簽章型工具：${M.TOOLS17.signature} 單位。較快、誤報少、較容易被繞過。`, facts: () => [["可執行於", list(M.DEV17.filter(d => d[2] >= M.TOOLS17.signature).map(d => d[1]))]] },
  ano17: { text: `異常型工具：${M.TOOLS17.anomaly} 單位。耗用更多資源，能抓到沒有簽章的威脅。`, facts: () => [["可執行於", list(M.DEV17.filter(d => d[2] >= M.TOOLS17.anomaly).map(d => d[1]))]] },
  log18: { text: "逐行檢視驗證日誌。紅色行屬於某種攻擊模式。", facts: s => { const n = M.authAt(at(s, 'authlog')).n, e = M.LOG18[Math.max(0, n - 1)]; return [['line', n], ['pattern', M.kindOf(e)]]; } },
  tally: { text: "依來源 IP 分組的嘗試：失敗次數、嘗試的帳號數、從第一次到最後一次的秒數。", facts: () => M.IP18.filter(r => r.kind !== 'normal').map(r => [r.ip, (r.users.size > 1 ? `${r.kind}：${r.fails} 次失敗，${r.users.size} 個帳號` : `${r.kind}：${r.fails} 次失敗，1 個帳號`)]) },
};
