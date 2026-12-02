// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every fact from the AP Networking framework, Unit 2.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const P0 = M.PING_STATS[0], P1 = M.PING_STATS[1], [cA, cB, cC] = M.CLASSES;
const S = M.sohoById, wired = M.SOHO_LINKS.filter(l => l[2] === 'wired').length, wless = M.SOHO_LINKS.filter(l => l[2] === 'wireless').length;
const hexTable = tbl(['step', 'divide', 'quotient', 'remainder', "十六進位數字"], M.HEX_STEPS.map(([n, q, r], i) => [i + 1, `${n} ÷ 16`, q, r, M.hex(r)]));
const camTable = tbl(['device', "MAC 位址", 'port'], M.CAM.map(([d, m, p]) => [d, m, p]));
const classTable = tbl(['class', "網路 ID", "預設遮罩", "主機位址"], M.CLASSES.map(c => [c.cls, c.net > 1 ? `${c.net} octets` : "1 個八位元組", c.mask, `${M.comma(c.hosts)}(約 ${c.cls === 'A' ? "17 百萬" : c.cls === 'B' ? '65,000' : '254'})`]));
const kindTable = tbl(['kind', 'range', "用於"], [
  ...M.PRIVATE.map(([c, a, b]) => [`私有,${c} 類`, `${a}–${b}`, "只在區域網路內使用"]),
  ['APIPA', `${M.APIPA[0]}–${M.APIPA[1]}`, "沒有 DHCP 伺服器回應"],
  ['loopback', M.LOOPBACK, "裝置本身,用於測試"],
  ['public', "其餘所有位址", "可從網際網路連到"]]);
const mediaTable = tbl(['medium', 'cost', 'installation', 'speed', 'interference'], M.MEDIA.filter(m => m.id !== 'stp').map(m => [m.id === 'utp' ? "雙絞線(UTP 或 STP)" : m.name, m.cost, m.install, m.speed, m.id === 'utp' ? "高電磁干擾用 STP;大多數安裝用 UTP" : m.emi]));
const ruleTable = tbl(['#', 'action', 'direction', 'protocol', 'port', 'for'], M.RULES.map((r, i) => [i + 1, ...r]));
const ipv4Table = tbl(['octet', 'bits', 'decimal'], M.IPV4_BITS.split('.').map((b, i) => [i + 1, b, M.fromBits(b)]));
const gwParts = M.GATEWAY_PARTS;

export const PAGES = [
  {
    kicker: "第2章", title: "管理我們共用的連線", sub: "家用或小型辦公室網路",
    body: `      <p class="lede">一條網際網路連線,由家中或小型辦公室裡的每台裝置共用:這就是 <b>SOHO</b>(小型辦公室/家用辦公室)網路。</p>
      <p>圖中(假設情境),一台無線閘道器從 ISP 引入網際網路並分享出去。交換器連接有線裝置;有 ${wless} 台裝置無線連入。手機載入網站的同時,桌上型電腦在列印,筆電則把檔案存到網路儲存裝置,全都在同一個網路上同時進行。</p>
      <p>許多裝置共用時,可能出錯的地方更多,需要規劃的事也更多:哪個位址是誰的、該用哪條線或哪種連線、要保護什麼。</p>
      <p>這是 AP Networking 四個單元中的第 2 單元。第 1 單元管理的是單一裝置的連線;這個單元管理的是共用網路:對它做疑難排解(2.1)、連同位址一起記錄下來(2.2)、升級(2.3)、新增媒體伺服器等功能並檢查 AI 的建議(2.4),以及保護它(2.5、2.6)。第 3 單元則進入連線多得多的網路。</p>`,
    cam: { target: [ST.soho - 0.4, 0.2, -0.8], az: -6, el: 40, dist: 40 }, lit: 'flows', look: { doc: 0 }, scene: 'soho',
    fig: "一個 SOHO 網路",
  },
  {
    kicker: '2.1', title: "常見的修復方法與指示燈", sub: "對我的 SOHO 網路做疑難排解",
    body: `      <p class="lede">網路連線慢或完全沒有,是 SOHO 網路中常見的問題。它的任何裝置和實體連線都可能是來源。</p>
      <p>許多問題用<b>常見的解決方法</b>就能解決:重新啟動網路路由器或無線存取點;<b>重新插緊</b>(拔下再插回)鬆脫或拔掉的網路線;更換損壞的纜線或接頭。如果這樣還沒恢復,就繼續蒐集診斷資訊進行疑難排解。</p>
      <p>硬體故障或斷線,會顯示在路由器、交換器或存取點上的<b>指示燈</b>。查看裝置的說明書或標籤就能讀懂;通常是這樣:</p>
      ${tbl(['light', "可能表示"], [["恆亮或閃爍的綠燈", "正常運作"], ["紅色或橘色", "硬體問題或連線故障"], ['unlit', "連接埠或網路線故障,或網路線已拔掉"]])}
      <p>遇到紅色、橘色或熄滅的燈號時,試試<b>換一條乙太網路線</b>,或把網路線插到<b>另一個連接埠</b>。圖中(藍色代表綠燈),連接埠 ${M.LIGHTS.events[0].port + 1} 變紅,換成 ${M.LIGHTS.events[0].fixWith} 後修好;連接埠 ${M.LIGHTS.events[1].port + 1} 熄滅,用 ${M.LIGHTS.events[1].fixWith} 修好。</p>`,
    cam: { target: [ST.lights + 0.4, 0.6, 0.6], az: -6, el: 30, dist: 36 }, lit: 'leds', look: {}, scene: 'lights',
    fig: "讀懂交換器上的燈號",
  },
  {
    kicker: '2.1', title: "用 ping 測試", sub: "回應時間與遺失的封包",
    body: `      <p class="lede">網路壅塞或硬體故障,會使應用程式、網站和服務變慢或無法連上。命令列工具 <b>ping</b> 可檢查連線狀況與回應時間。</p>
      <p><code>ping ${M.PING.host}</code> 測試對外連線:它向 Google 的一台公用伺服器發送請求,並為每個回應計時。</p>
      <p><b>回應時間超過 ${M.PING.slow} ms</b> 或<b>遺失封包</b>,可能表示壅塞或硬體問題。<b>沒有回應,或 100% 封包遺失</b>,可能表示本地斷線或故障。</p>
      <p>圖中(假設的時間),使用 ${M.PING.runs[0].how} 的筆電收到 ${P0.sent} 個回應中的 ${P0.received} 個,遺失 ${P0.loss}%,平均 ${P0.avg} ms:壅塞或訊號微弱。</p>
      <p>回應時間超過 ${M.PING.slow} ms 或封包遺失超過 1–2% 時,試試<b>改用有線連線而不是無線</b>、<b>暫停大型下載</b>,或<b>把裝置移近存取點</b>。以乙太網路接上後,同一台筆電收到 ${P1.sent} 個回應中的 ${P1.received} 個,平均 ${P1.avg} ms。</p>`,
    cam: { target: [ST.ping - 0.6, 1.4, 0.2], az: -4, el: 22, dist: 44 }, lit: 'echo', look: {}, scene: 'ping',
    fig: "ping 8.8.8.8,無線與有線",
  },
  {
    kicker: '2.1', title: "檢查 IP 設定", sub: "APIPA 與迴路位址",
    body: `      <p class="lede">不正確的 IP 設定,會使裝置無法通訊。可用 <b>ipconfig</b>(Windows)或 <b>ifconfig</b>(Linux)檢查。</p>
      <p>位於 <b>${M.APIPA[0]}–${M.APIPA[1]}</b> 範圍內的位址是 <b>APIPA</b>(自動私有 IP 定址)位址:表示指派位址給裝置時出了問題。修復方法:中斷網路後重新連線,或釋放並更新位址:先 <code>ipconfig /release</code>,再 <code>ipconfig /renew</code>。</p>
      <p>圖中(假設情境),筆電顯示 ${M.IPC.apipa}。釋放並更新後,路由器上的 DHCP 伺服器給它 ${M.IPC.ip},遮罩 ${M.IPC.mask},閘道器 ${M.IPC.gw}。</p>
      <p>只有<b>迴路</b>位址 ${M.LOOPBACK} 表示裝置可能沒有連到任何網路:它只能把資料傳給自己。請確認它的 Wi-Fi 和網路卡已啟用,並重新啟動。</p>
      <p>接著<b>驗證</b>:裝置能連到網際網路或網路資源(共用磁碟機、印表機、伺服器),網站和服務載入不延遲。如果不行,就蒐集新的診斷資訊,嘗試進一步的解決方案。</p>`,
    cam: { target: [ST.ipcfg + 0.6, 1.4, 0.2], az: -4, el: 20, dist: 36 }, lit: 'ipccli', look: {}, scene: 'ipcfg',
    fig: "ipconfig、/release、/renew",
  },
  {
    kicker: '2.2', title: "節點、主機與 MAC 位址", sub: "記錄我的網路",
    body: `      <p class="lede"><b>節點</b>是連接到網路的任何裝置。<b>主機</b>是會傳送或接收資料的節點,例如電腦或印表機;主機常被稱為<b>終端裝置</b>。交換器、路由器和存取點是節點,但不是主機。</p>
      <p>裝置需要<b>網路介面卡</b>(NIC)才能連線。每張 NIC 都有一個 <b>MAC</b>(媒體存取控制)位址,也稱為實體位址或硬體位址。它被固化在 NIC 中,裝置換到另一個網路時也不會改變。</p>
      <p>MAC 位址是 <b>${M.MAC_BITS} 位元</b>的識別碼,以 ${M.HEX_DIGITS} 個十六進位數字寫成。前半段是 <b>OUI</b>(組織唯一識別碼),指出製造商(圖中的藍色);後半段指出裝置(紅色)。同一個位址的三種格式:</p>
      ${tbl(['format', 'example'], M.MAC_FORMATS.map((f, i) => [["無分隔符號", 'colons', 'hyphens'][i], f]))}
      <p><b>十六進位</b>是 16 進位制,數字為 0–9 和 A–F。一個十六進位數字代表 4 個位元,所以比二進位精簡得多。從十進位轉換時,除以 16,把餘數記為一個十六進位數字,再把商繼續除以 16,直到商為 0;然後從最後一個數字往前讀。${M.HEX.n} 是 ${M.HEX_OUT}:</p>
      ${hexTable}`,
    cam: { target: [ST.mac + 0.2, 1.0, 0.2], az: -4, el: 26, dist: 30 }, lit: 'oui', look: {}, scene: 'mac',
    fig: "一張 NIC 與它的 MAC 位址",
  },
  {
    kicker: '2.2', title: "CAM 表", sub: "交換器如何找到裝置",
    body: `      <p class="lede">交換器把實際連接到它的裝置的 MAC 位址,存在它的<b>內容可定址記憶體</b>(CAM)表中。</p>
      <p>這張表記錄每個 MAC 位址在哪個連接埠,所以交換器只會把資料送到目標裝置所在的連接埠,而不是廣播給所有連接埠。課程框架中的範例:</p>
      ${camTable}
      <p>當裝置 A 傳資料給裝置 B 時,交換器查詢 B 的 MAC 位址,只把資料轉送到連接埠 ${M.CAM[1][2]}。裝置 C 永遠看不到。圖中 A 先傳給 B,接著 C 傳給 A,每次表中都有一列亮起。</p>`,
    cam: { target: [ST.cam + 0.6, 0.8, 0.4], az: -4, el: 32, dist: 32 }, lit: 'camtable', look: {}, scene: 'cam',
    fig: "一台交換器與它的 CAM 表",
  },
  {
    kicker: '2.2', title: "IPv4 位址", sub: "四個八位元組中的 32 位元",
    body: `      <p class="lede"><b>IP</b>(網際網路協定)位址是指派給特定網路上某裝置的<b>邏輯</b>位址。裝置換到另一個網路時,它的 IP 位址通常會改變;MAC 位址則不會。</p>
      <p><b>IPv4</b> 位址是 32 位元的數字,分成四個 8 位元的區段,稱為<b>八位元組</b>。它以<b>點分十進位</b>書寫:每個八位元組寫成 0 到 255 的十進位數字,以句點分隔。</p>
      <p>要轉換一個八位元組,把其中為 1 的位元的位值(128、64、32、16、8、4、2、1)加起來。課程框架中的範例 ${M.IPV4_BITS} 是 ${M.IPV4}:</p>
      ${ipv4Table}
      <p>IPv4 位址有兩個部分:<b>網路 ID</b>,由區域網路上的所有裝置共用;以及<b>主機 ID</b>,用來識別網路上的每台裝置。</p>`,
    cam: { target: [ST.ipv4, 0.8, 0.2], az: -4, el: 24, dist: 34 }, lit: 'bits', look: {}, scene: 'ipv4',
    fig: "由位元轉成點分十進位",
  },
  {
    kicker: '2.2', title: "類別與子網路遮罩", sub: "網路位元與主機位元",
    body: `      <p class="lede">IPv4 位址的網路 ID 可能是 1–3 個八位元組,取決於網路的<b>類別</b>。主機 ID 的大小決定網路能容納多少台主機。</p>
      <p><b>有類別定址</b>把 IPv4 位址空間分成五個類別。D 類和 E 類保留給其他用途(多點傳播與實驗用途)。</p>
      ${classTable}
      <p>每個 IPv4 位址都配有一個<b>子網路遮罩</b>,標示出網路位元(遮罩中的 1)和主機位元(遮罩中的 0)。使用 255.255.0.0 時,前兩個八位元組是網路位元,後兩個是主機位元;使用 255.255.255.0 時,只有第四個八位元組用於主機位址。</p>
      <p>有 <i>h</i> 個位元的主機 ID,可得到 2<sup><i>h</i></sup> − 2 個主機位址:全 0 代表網路本身,全 1 是它的廣播位址。C 類:2<sup>${cC.hostBits}</sup> − 2 = ${cC.hosts}。B 類:2<sup>${cB.hostBits}</sup> − 2 = ${M.comma(cB.hosts)}。A 類:2<sup>${cA.hostBits}</sup> − 2 = ${M.comma(cA.hosts)}。就第一個八位元組而言,A 類位址以 ${cA.first.join('–')} 開頭,B 類以 ${cB.first.join('–')} 開頭,C 類以 ${cC.first.join('–')} 開頭。</p>`,
    cam: { target: [ST.mask, 0.8, 0.2], az: -4, el: 24, dist: 34 }, lit: 'maskblocks', look: {}, scene: 'mask',
    fig: "遮罩之下的位址",
  },
  {
    kicker: '2.2', title: "公有、私有、APIPA 與迴路", sub: "IPv4 位址的類型",
    body: `      <p class="lede"><b>公有</b>位址是獨一無二的,由 ISP 指派。它識別可從網際網路直接連到的裝置,用於在網際網路上以及與其他網路通訊。</p>
      <p><b>私有</b>位址只在區域網路(LAN)內使用:網際網路上的路由器會丟棄任何送往私有 IP 位址的資料。這增加了一層安全性,因為使用私有位址的裝置無法從外部直接存取。</p>
      ${kindTable}
      <p>當 <b>DHCP</b>(動態主機設定協定)伺服器,也就是自動指派並設定 IP 的伺服器,無法使用或設定錯誤時,<b>APIPA</b> 會自動為主機定址。<b>迴路</b>位址讓裝置能把資料傳給自己,以供測試;${M.LOOPBACK} 就是本機。</p>
      <p>圖中(假設的位址),筆電的請求透過路由器的公有位址 ${M.KINDS.pub} 送出;從網際網路送往 ${M.KINDS.stray}(私有位址)的資料被丟棄;筆電 ping ${M.LOOPBACK},它永遠不會離開筆電。</p>`,
    cam: { target: [ST.kinds + 0.2, 0.6, 0.2], az: -4, el: 34, dist: 38 }, lit: 'edge', look: {}, scene: 'kinds',
    fig: "內部用私有位址,外部用公有位址",
  },
  {
    kicker: '2.2', title: "ARP", sub: "從 IP 位址到 MAC 位址",
    body: `      <p class="lede"><b>位址解析協定</b>(ARP)把裝置的 IP 位址對應到它的 MAC 位址,使資料送達正確的裝置。</p>
      <p>要傳送給同一區域網路上的另一台裝置,裝置必須知道它的 MAC 位址。它會向網路上所有裝置發出一個 <b>ARP 請求</b>,內含它已知的目的地 IP 位址。</p>
      <p>只有擁有該 IP 位址的裝置會回答,回覆一個包含其 MAC 位址的 <b>ARP 回應</b>。</p>
      <p>圖中(假設的位址),筆電 ${M.ARP.from[1]} 問所有人「誰有 ${M.ARP.target[1]}?」。印表機回答「${M.ARP.target[1]} 位於 ${M.ARP.target[2]}」,只回給筆電。桌上型電腦和 NAS 忽略這個請求。</p>`,
    cam: { target: [ST.arp, 0.6, 0.4], az: -4, el: 34, dist: 36 }, lit: 'arpreq', look: {}, scene: 'arp',
    fig: "一次 ARP 請求與回應",
  },
  {
    kicker: '2.2', title: "記錄 SOHO 網路", sub: "裝置、位址與連線",
    body: `      <p class="lede"><b>網路拓樸圖</b>在網路建置前用來規劃,設定完成後用來記錄。它顯示路由器、交換器、存取點、伺服器和終端裝置,以<b>實線表示有線</b>連線、<b>虛線表示無線</b>連線,並標出每台裝置的 MAC 與 IP 位址,以協助疑難排解和擴充。</p>
      <p>SOHO 網路在單一區域網路上服務少數使用者。它通常包含路由器、交換器、存取點、終端裝置、防火牆和佈線:</p>
      ${tbl(['device', 'role'], [['router', "在區域網路與其他網路之間導引資料;常與數據機合為一體,透過 ISP 連上網際網路"], ['switch', "連接有線裝置,並管理區域網路內的流量"], ["無線存取點(WAP)", "連接到路由器或交換器,提供無線連線"], ["無線閘道器", `把 ${gwParts.slice(0, 3).join(', ')} 和 ${gwParts[3].replace('wireless access point', 'WAP')} 合而為一的單一裝置`], ['endpoints', "筆電、桌上型電腦、印表機、NAS、伺服器、3D 印表機、VoIP 電話、IoT 裝置、手機"]])}
      <p><b>雙絞線</b>(乙太網路)電纜是內部有線連線最常用的。<b>同軸電纜</b>和<b>光纖</b>常由 ISP 用來從外部連到 SOHO 路由器。</p>
      <p>圖中的拓樸圖:${wired} 條有線連結、${wless} 條無線連結,以及一條來自 ISP 的同軸線路。點一下閘道器,可把它拆成 ${gwParts.length} 個部分。</p>`,
    cam: { target: [ST.soho, 0.2, -0.8], az: -4, el: 52, dist: 46 }, lit: 'gateway', look: { doc: 1 }, scene: 'soho',
    fig: "網路拓樸圖",
  },
  {
    kicker: '2.3', title: "選擇終端裝置", sub: "升級我的網路",
    body: `      <p class="lede">要新增哪種終端裝置,取決於使用者需要做什麼。</p>
      ${tbl(['endpoint', 'examples', "最適合"], [['computers', "桌上型電腦、筆電、伺服器", "需要高互動性、多工或處理能力的工作:內容創作、軟體開發、資料分析"], ["IoT 裝置", "溫控器、家電、智慧電視、保全系統、健身追蹤器、醫療監測儀", "自動化工作、監控環境、串流媒體、遠端控制"], ["行動裝置", "智慧型手機、平板、掌上型遊戲裝置", "靈活的行動通訊、快速輸入資料、以行動方式使用應用程式"], ['specialized', "印表機與掃描器、VoIP 電話、銷售點(POS)終端機", "文件;網路語音通話;交易與庫存"]])}
      <p><b>物聯網</b>(IoT)裝置是能連到其他裝置和網際網路的日常用品。行動裝置是以無線方式連線的小型輕量終端裝置。</p>
      <p>影片剪輯者需要電腦;商店需要 POS 終端機;想在人到家之前先開暖氣的家庭,需要智慧溫控器。</p>`,
    cam: { target: [ST.endpoints, 0.6, 0.2], az: -4, el: 32, dist: 34 }, lit: 'ep0', look: {}, scene: 'endpoints',
    fig: "四種終端裝置",
  },
  {
    kicker: '2.3', title: "傳輸媒介", sub: "有線或無線",
    body: `      <p class="lede">為區域網路選擇傳輸媒介,要權衡裝置位置、效能需求、易受干擾程度、安裝難易度與成本。最佳選擇要為使用者在效能、可靠度與預算之間取得平衡。</p>
      ${mediaTable}
      <p><b>雙絞線</b>分為<b>無遮蔽</b>(UTP)和<b>有遮蔽</b>(STP),後者對干擾的防護更好。它適合需要比無線更快、更穩定連線的裝置:桌上型電腦、印表機、NAS。在 EMI(電磁干擾)較高的地方使用 STP,例如靠近空調設備、日光燈或其他會發出無線電訊號的電子設備處。</p>
      <p><b>無線</b>適合需要行動性的裝置:手機、平板、筆電、IoT。<b>同軸電纜</b>適合已經使用同軸接頭的網路,常見於使用有線電視網路的老建築。<b>光纖</b>用於超高頻寬、完全不受 EMI 影響或追求最大穩定度的場合;它很少用在 SOHO 區域網路內部。</p>
      <p>圖中,每種媒介都在日光燈旁傳送一個脈衝:雜訊在無線和 UTP 上最強,在 STP 和同軸上較弱,在光纖上則沒有。</p>`,
    cam: { target: [ST.media + 0.4, 0.6, 0.4], az: -4, el: 34, dist: 36 }, lit: 'fiber', look: {}, scene: 'media',
    fig: "五種媒介經過一個 EMI 干擾源",
  },
  {
    kicker: '2.3', title: "動態或靜態定址", sub: "DHCP,或永不改變的位址",
    body: `      <p class="lede"><b>動態</b> IP 位址是自動指派的,裝置重新連線時或經過一段固定時間後可能改變。<b>靜態</b> IP 位址則維持不變。</p>
      <p>動態定址適合需要彈性並要有效利用位址空間的網路。<b>DHCP</b> 自動進行指派與設定,只把位址給目前連線的裝置。</p>
      <p>圖中(假設情境),路由器從 ${M.POOL.net}.${M.POOL.first} 到 ${M.POOL.net}.${M.POOL.last} 發放位址,共 ${M.POOL.size} 個。筆電、手機和訪客平板進進出出;每台都取得最小的空閒位址,一台釋出的位址會被下一台重複使用。</p>
      <p>靜態定址用於需要固定位址的裝置:伺服器、印表機、遠端服務、保全系統。這裡的 ${M.STATIC.map(s => (s[0] === 'NAS' ? s[0] : s[0].toLowerCase())).join(', ').replace(/, ([^,]*)$/, ' and $1')} 保有 ${M.STATIC.map(s => s[1].split('.').pop()).join(', ').replace(/, ([^,]*)$/, ' and $1')},位於位址池之外。動態定址適合行動或臨時的裝置:平板、筆電、訪客。</p>
      <p>在缺乏管理人力的情況下,動態定址比較容易,所以常見於家庭和小型辦公室。靜態定址可精確控制,但需要手動設定並仔細追蹤,以避免 IP 位址衝突。</p>`,
    cam: { target: [ST.dhcp + 0.4, 0.6, 0.2], az: -4, el: 34, dist: 36 }, lit: 'dyn', look: {}, scene: 'dhcp',
    fig: "一個 DHCP 位址池與三個靜態位址",
  },
  {
    kicker: '2.4', title: "檢查 AI 的建議", sub: "我的網路上的進階功能",
    body: `      <p class="lede">AI 工具可以建議 SOHO 網路的設計、設定或修復方式。好的提示會提供細節:使用者人數、裝置類型、網際網路的用途和預算。含糊的提示可能導致不切實際或過度複雜的建議。</p>
      <p>AI 的建議可能包含不切實際的裝置、過度複雜的設置,以及不正確的 IP 定址方案。有些在技術上正確,卻不適合手上的這個網路。</p>
      <p>判斷建議的標準,是它是否滿足<b>效能</b>、<b>容易設定</b>、<b>無線涵蓋範圍</b>與<b>成本效益</b>的需求。它應該保有小型辦公室或家庭所期待的簡單,並且切實可行、安全、易於使用。</p>
      <p>圖中(假設情境),提示內容是 ${M.AI.prompt.users} 位使用者、${M.AI.prompt.devices}、$${M.AI.prompt.budget} 的預算。AI 建議 48 埠的可管理交換器、三個天花板存取點、一台防火牆設備和一台機架式伺服器:$${M.comma(M.AI.costS)},位址使用 ${M.AI.badNet},而這不是私有範圍。一台無線閘道器加一台小型交換器,$${M.AI.costF},就能滿足所有需求。</p>`,
    cam: { target: [ST.ai, 1.0, 0.2], az: -4, el: 26, dist: 42 }, lit: 'aisug', look: {}, scene: 'ai',
    fig: "AI 的設計與實際需求對照",
  },
  {
    kicker: '2.4', title: "媒體伺服器", sub: "本機檔案、遊戲與串流",
    body: `      <p class="lede"><b>媒體伺服器</b>是網路上的一台裝置,可向其他裝置串流內容、儲存共用檔案並主持多人遊戲。本機的伺服器比雲端或訂閱服務提供更多掌控、更快的存取和更好的隱私,而且往往成本更低。</p>
      <p>設定方式:</p>
      <ol>
        <li><b>選擇一台主機裝置</b>:電腦、遊戲主機或 NAS,要有足夠的處理能力、儲存空間和記憶體來回應其他裝置的請求。把它接上網路;建議使用有線,速度快又可靠。</li>
        <li><b>安裝或啟用檔案共用軟體</b>:用於媒體串流、遊戲主持或檔案共用。</li>
        <li><b>把檔案存放在主機上</b>,放在整理好的資料夾中,由伺服器軟體共用。</li>
        <li><b>給它靜態 IP 位址或主機名稱</b>,讓其他裝置隨時都找得到它。</li>
        <li><b>驗證</b>:從另一台裝置連線,開啟共用的檔案、媒體或遊戲。</li>
      </ol>
      <p>圖中(假設情境),位於 ${M.SERVER.ip} 的有線 NAS 共用 ${M.SERVER.folders.length} 個資料夾;電視串流播放一部電影,筆電開啟一份文件,遊戲主機加入一場遊戲。</p>`,
    cam: { target: [ST.server + 0.2, 0.8, 0.2], az: -4, el: 32, dist: 34 }, lit: 'nasbox', look: {}, scene: 'server',
    fig: "作為媒體伺服器的 NAS",
  },
  {
    kicker: '2.5', title: "安全弱點", sub: "找出安全需求",
    body: `      <p class="lede">沒有適當安全控制措施的 SOHO 網路,會有<b>未經授權存取</b>、<b>敏感資料外洩或遺失</b>,以及網際網路、檔案共用或列印等<b>服務中斷</b>的風險。薄弱的密碼、預設設定和沒人監控的裝置,都會提高風險。</p>
      <p>路由器和存取點若仍使用<b>預設</b>的使用者名稱、密碼或設定,這些資訊廣為人知或很容易猜到,敵對者就能闖入,更改網路設定或停用其安全控制措施。</p>
      <p>沒有更新或保護的裝置,例如<b>韌體過舊</b>,或帶有已知弱點的<b>不受信任的裝置</b>,可能導致資料遺失、裝置遭入侵或感染惡意軟體。</p>
      <p>一旦進入,敵對者可以<b>橫向移動</b>到其他系統和裝置,常見的途徑是不安全的 IoT 裝置,或憑證薄弱、沒人監控的不明訪客裝置。圖中,敵對者進入仍使用 ${M.LATERAL.weak} 的智慧攝影機,再從那裡移動到筆電,然後是 NAS:同一個網路,中間沒有任何阻礙。</p>`,
    cam: { target: [ST.lateral - 0.6, 0.4, 0.2], az: -4, el: 38, dist: 40 }, lit: 'attack', look: { ctl: 0 }, scene: 'lateral',
    fig: "從攝影機橫向移動",
  },
  {
    kicker: '2.5', title: "安全控制措施", sub: "降低弱點造成的風險",
    body: `      <p class="lede">要選擇控制措施,先找出弱點,以及它可能如何影響資料、裝置或服務。SOHO 的弱點往往來自設定錯誤、過時的軟體或不安全的裝置。</p>
      ${tbl(['vulnerability', 'controls'], [["路由器與存取點上的預設設定", "更改預設登入憑證;啟用 WPA2 或 WPA3 無線加密;停用 WPS"], ['firmware', "定期安裝韌體更新以取得安全修補;若有自動更新功能就啟用"], ["IoT 裝置", "更改它們的預設憑證;定期修補韌體和軟體;將它們隔離在與關鍵裝置和資料分開的網路區段,以限制橫向移動"], ["不明裝置", "與主網路分開的訪客網路:訪客可上網,內部裝置與資料保持隔離"]])}
      <p>圖中,同樣的攻擊遇上了這些控制措施:IoT 裝置在自己的區段,訪客在自己的網路。即使從攝影機進入,敵對者也只到得了區段的邊緣;如果攝影機的預設密碼已更改,它根本進不來。</p>`,
    cam: { target: [ST.lateral - 0.6, 0.4, 0.2], az: -4, el: 38, dist: 40 }, lit: 'segwall', look: { ctl: 1 }, scene: 'lateral',
    fig: "同一個網路,加以分段",
  },
  {
    kicker: '2.6', title: "防火牆與分段", sub: "實施防禦",
    body: `      <p class="lede"><b>防火牆</b>和<b>網路分段</b>是技術性控制措施,藉由限制流量在網路中的流動方式來限制未經授權的存取。</p>
      <p>兩者合用可建立安全<b>區域</b>,例如把訪客流量與內部系統分開,有助於阻止惡意軟體或敵對者橫向移動。</p>
      <p>防火牆藉由套用<b>規則</b>來限制允許進出網路的流量,規則會評估 IP 位址、連接埠與協定。允許的流量越少,資料外洩的風險越低。防火牆會從最上面開始,依規則檢查封包,第一條符合的規則就決定結果;最後一條規則拒絕其餘所有流量。圖中的規則(假設情境):</p>
      ${ruleTable}
      <p><b>分段</b>把網路分成較小的區段:它隔離敏感或高風險的裝置與資料、減少不必要的流量,並建立不同的安全區域。</p>`,
    cam: { target: [ST.firewall + 0.6, 0.8, 0.2], az: -4, el: 30, dist: 36 }, lit: 'fwrules', look: {}, scene: 'firewall',
    fig: "一個防火牆套用它的規則",
  },
  {
    kicker: '2.6', title: "為裝置分組", sub: "為了效能與安全而分段",
    body: `      <p class="lede">分段是依共同的角色、安全風險等級或效能需求,把裝置分組成區域。要衡量每台裝置的功能、安全風險與效能需求。</p>
      ${tbl(["分組依據", 'to', "例如"], [['role', "簡化疑難排解與擴充", "監視攝影機系統;媒體裝置(遊戲主機、串流伺服器);家人的裝置(筆電、平板、手機)"], ["風險等級", "隔離有弱點或不受信任的裝置,讓威脅無法擴散", "需要高安全性的辦公室電腦與伺服器;IoT 裝置(溫控器、音箱、智慧電視),往往有弱點;位於獨立無線區段的訪客裝置"], ["效能需求", "優先處理高頻寬或低延遲的流量", "用於線上遊玩的主機與電腦;用於串流的媒體伺服器;用於遠端影片剪輯或算圖的裝置"], ["使用者類型", "減少不必要的流量並簡化存取控制", "銷售、會計等辦公室部門;教師、學生與技術人員"]])}
      <p>圖中把同樣的 ${M.ZDEV.length} 台裝置(假設情境)依 ${M.GROUPINGS.map(g => `by ${g.by}`).join(', then ')} 分組。同一台裝置在不同方案下可屬於不同區域:智慧電視依角色是媒體裝置、依風險是常有弱點的 IoT 裝置,依效能則是串流裝置。</p>`,
    cam: { target: [ST.zones, 0.4, 0.4], az: -4, el: 40, dist: 44 }, lit: 'zpads', look: {}, scene: 'zones',
    fig: "同樣的裝置,三種分組方式",
  },
];

const at = (s, k) => M.T(s, k);
const ledWord = { steady: "恆亮(綠色)", flash: "閃爍(綠色)", red: 'red', off: 'unlit' };
export const PLATES = {
  net: { text: "一個 SOHO 網路:少數使用者的一個區域網路,位於通往 ISP 的一條連線之後。", facts: () => [['endpoints', M.ENDPOINTS0.length], ["有線連結", wired], ["無線連結", wless]] },
  gateway: { text: `無線閘道器:把 ${gwParts.join(', ').replace(/, ([^,]*)$/, ' and $1')} 合而為一的單一裝置。`, facts: () => [["IP 位址", S('gw').ip], ["MAC 位址", S('gw').mac]] },
  flows: { text: "同時共用網路的流量:手機上網、一份列印工作、存到 NAS 的一個檔案。", facts: () => M.FLOWS.map(f => [S(f[0]).name, `to ${S(f[f.length - 1]).name}`]) },
  sw4: { text: "交換器:連接有線裝置,並管理區域網路內的流量。每個連接埠都有一個指示燈。", facts: () => [['ports', M.LIGHTS.ports]] },
  leds: { text: "指示燈:恆亮或閃爍的綠燈是正常;紅色或橘色可能是硬體問題或連線故障;熄滅可能是連接埠或網路線故障,或網路線已拔掉。", facts: s => { const t = at(s, 'lights'); return Array.from({ length: M.LIGHTS.ports }, (_, p) => [`port ${p + 1}`, ledWord[M.ledAt(p, t)]]); } },
  cables: { text: "連到四台電腦的乙太網路線。常見的修復方法:重新插緊鬆脫的網路線、更換損壞的、試另一個連接埠。", facts: () => M.LIGHTS.events.map(e => [`port ${e.port + 1}`, e.fixWith]) },
  pinger: { text: "筆電、存取點,以及它與網際網路之間的閘道器。", facts: s => [['connection', M.PING.runs[M.pingAt(at(s, 'ping')).r].how]] },
  echo: { text: `每個回應請求(echo request)都送到 ${M.PING.host},回應再傳回來;往返時間會被計時。逾時沒有回應的請求就算遺失。`, facts: s => { const p = M.pingAt(at(s, 'ping')), st = M.PING_STATS[p.r]; return [['average', `${st.avg} ms`], ['loss', `${st.loss}%`], ['verdict', st.avg > M.PING.slow || st.loss > M.PING.lossOk ? "壅塞或硬體問題" : 'healthy']]; } },
  pingcli: { text: "命令提示字元:每個請求的回應,然後是統計資料。", facts: s => { const st = M.PING_STATS[M.pingAt(at(s, 'ping')).r]; return [['sent', st.sent], ['received', st.received], ['lost', `${st.lost} (${st.loss}%)`]]; } },
  ipclaptop: { text: "一台沒有正確位址的筆電:它連不到 DHCP 伺服器。", facts: s => [['address', M.ipcAt(at(s, 'ipcfg')).k >= 3 ? M.IPC.ip : M.IPC.apipa]] },
  dhcpsrv: { text: "路由器的 DHCP 伺服器,負責自動指派並設定 IP。", facts: () => [['gives', `${M.IPC.ip} / ${M.IPC.mask}`], ['gateway', M.IPC.gw]] },
  ipccli: { text: "ipconfig 會顯示 IP 設定。位於 169.254.x.x 的位址是 APIPA:表示沒有被指派到位址。/release 和 /renew 會再向 DHCP 要求一次。", facts: s => { const k = M.ipcAt(at(s, 'ipcfg')).k; return [['command', ['ipconfig', "ipconfig /release", "ipconfig /renew", 'ipconfig', `ping ${M.PING.host}`][k]], ['address', k >= 3 ? M.IPC.ip : k >= 1 ? 'none' : M.IPC.apipa]]; } },
  lease: { text: "DHCP 伺服器的回答:一個位址、一個子網路遮罩和一個預設閘道器。", facts: () => [["IPv4 位址", M.IPC.ip], ["子網路遮罩", M.IPC.mask], ["預設閘道器", M.IPC.gw]] },
  nic: { text: "網路介面卡:裝置連上網路所需要的東西。它的 MAC 位址被固化在其中。", facts: () => [["MAC 位址", M.MAC], ['bits', M.MAC_BITS]] },
  oui: { text: "前半段:組織唯一識別碼,用來識別製造商。", facts: () => [['OUI', M.MAC_BYTES.slice(0, 3).join(':')], ['bits', M.MAC_BITS / 2]] },
  devid: { text: "後半段:用來識別特定的裝置。", facts: s => { const k = M.macAt(at(s, 'mac')).k, b = M.MAC_BYTES[k]; return [["裝置部分", M.MAC_BYTES.slice(3).join(':')], [`byte ${b}`, `${parseInt(b, 16)} = ${M.toBits(parseInt(b, 16))}`]]; } },
  camsw: { text: "交換器:它學習哪個 MAC 位址在哪個連接埠,並只把資料轉送到那裡。", facts: () => [["使用中的連接埠", M.CAM.length]] },
  camhosts: { text: "三台裝置,各在自己的連接埠上,各有自己的 MAC 位址。", facts: () => M.CAM.map(([d, m]) => [d, m]) },
  frame: { text: "資料從一台裝置傳到另一台。交換器讀取目的地的 MAC 位址。", facts: s => { const c = M.camAt(at(s, 'cam')); return [['from', c.from], ['to', c.to], ["從連接埠送出", M.CAM.find(r => r[0] === c.to)[2]]]; } },
  camtable: { text: "CAM 表(內容可定址記憶體):MAC 位址對應到連接埠。", facts: s => { const c = M.camAt(at(s, 'cam')), r = M.CAM.find(x => x[0] === c.to); return [["已查到", r[1]], ['port', r[2]]]; } },
  bits: { text: "IPv4 位址:32 位元,分成 4 個 8 位元的八位元組。", facts: s => { const k = M.ipv4At(at(s, 'ipv4')).k, b = M.IPV4_BITS.split('.')[k]; return [[`octet ${k + 1}`, b], ['decimal', M.fromBits(b)]]; } },
  octetbox: { text: "每個八位元組寫成 0 到 255 的十進位數字,四個之間以句點分隔。", facts: () => [["點分十進位", M.IPV4]] },
  ipblocks: { text: "位址,逐個八位元組來看。", facts: s => { const [ip, mk] = M.MASKED[M.maskAt(at(s, 'mask')).k]; return [['address', ip], ["網路 ID", M.networkId(ip, mk)]]; } },
  maskblocks: { text: "子網路遮罩:其中為 255 的八位元組是網路位元,為 0 的八位元組是主機位元。", facts: s => { const [, mk] = M.MASKED[M.maskAt(at(s, 'mask')).k], c = M.CLASSES.find(x => x.mask === mk); return [['mask', mk], ['class', c.cls], ["主機位址", M.comma(c.hosts)]]; } },
  lanpad: { text: "區域網路:其中的裝置使用私有位址,無法從外部直接連到。", facts: () => [['laptop', M.KINDS.lan]] },
  edge: { text: "路由器:它的公有位址由 ISP 指派,是網際網路看得到的那一個。", facts: () => [["公有位址", M.KINDS.pub]] },
  inet: { text: "網際網路,其路由器會丟棄任何送往私有 IP 位址的資料。", facts: () => [["網頁伺服器", M.KINDS.web]] },
  kpk: { text: "三趟旅程:出去到網頁、從網際網路進來送往私有位址,以及送往迴路位址。", facts: s => { const k = M.kindsAt(at(s, 'kinds')).k; return [['now', ["經由公有位址送出", "已丟棄:目的地是私有位址", `${M.LOOPBACK}:筆電本身`][k]]]; } },
  arplan: { text: "一個區域網路:一台交換器和四台裝置。", facts: () => [['devices', M.ARP.hosts.length + 1]] },
  arpreq: { text: "ARP 請求,送給每一台裝置:「誰有這個 IP 位址?」", facts: () => [["詢問", M.ARP.target[1]], ['from', M.ARP.from[1]]] },
  arprep: { text: "ARP 回應,來自擁有該 IP 位址的那一台裝置:它的 MAC 位址。", facts: () => [[M.ARP.target[1], M.ARP.target[2]]] },
  ...Object.fromEntries(M.ENDPOINTS.map((g, i) => [`ep${i}`, { text: `${g.group[0].toUpperCase()}${g.group.slice(1)}:最適合 ${g.ideal}。`, facts: () => g.kinds.map(([, n], j) => [`${j + 1}`, n]) }])),
  ...Object.fromEntries(M.MEDIA.map(m => [m.id, { text: `${m.name}. ${m.emi[0].toUpperCase()}${m.emi.slice(1)}.`, facts: () => [['cost', m.cost], ['installation', m.install], ['speed', m.speed]] }])),
  emi: { text: "日光燈:電磁干擾(EMI)的來源,就像空調設備或會發出無線電訊號的電子設備。", facts: () => [["受影響最嚴重", "無線與 UTP"], ['immune', "光纖"]] },
  dhcpsrv2: { text: `路由器的 DHCP 伺服器與它的位址池:${M.POOL.net}.${M.POOL.first}–${M.POOL.last}。`, facts: s => [['pool', M.POOL.size], ["目前已租出", M.leasesAt(at(s, 'dhcp')).size]] },
  dyn: { text: "動態位址:只給目前連線的裝置,離開後就被重複使用。", facts: s => [...M.leasesAt(at(s, 'dhcp'))].map(([d, n]) => [d, `${M.POOL.net}.${n}`]) },
  static: { text: "靜態位址:手動設定,位於位址池之外,所以總是能在同一個地方找到這些裝置。", facts: () => M.STATIC.map(([d, ip]) => [d, ip]) },
  aiprompt: { text: "好的提示會指出使用者、裝置、網際網路的用途和預算。", facts: () => [['users', M.AI.prompt.users], ['devices', M.AI.prompt.devices], ['budget', `$${M.AI.prompt.budget}`]] },
  aisug: { text: `AI 的建議:對大型辦公室來說技術上可行,但在這裡過度複雜又超出預算,而且 ${M.AI.badNet} 不是私有範圍。`, facts: () => [['cost', `$${M.comma(M.AI.costS)}`], ['devices', M.AI.suggested.length]] },
  aifit: { text: "適合的方案:一台無線閘道器加一台小型交換器。簡單、實際,又在預算之內。", facts: () => [['cost', `$${M.AI.costF}`], ['devices', M.AI.fit.length]] },
  nasbox: { text: "主機:一台 NAS,以有線接入網路,有靜態位址,資料夾已共用。", facts: s => { const k = M.serverAt(at(s, 'server')).k; return [["IP 位址", M.SERVER.ip], ["主機名稱", M.SERVER.name], ["已完成的步驟", `${k} of ${M.SERVER.steps.length}`]]; } },
  clients: { text: "網路上的其他裝置,連到共用的媒體、檔案和遊戲。", facts: () => M.SERVER.clients.map(([c, f]) => [c, f]) },
  streams: { text: "驗證:其他裝置連到伺服器,並開啟它共用的內容。", facts: () => M.SERVER.clients.map(([c, f]) => [c, f]) },
  latnet: { text: "一個家用網路:一台路由器、一台筆電和一台 NAS、IoT 裝置,以及訪客的手機。", facts: () => [["IoT 裝置", M.LATERAL.iot.join(', ')], ["主要裝置", M.LATERAL.main.join(', ')], ['guest', M.LATERAL.guest.join(', ')]] },
  attack: { text: "敵對者的路徑:從一台薄弱的 IoT 裝置進入,再橫向移動到其餘裝置。", facts: s => { const d = M.latAt(at(s, 'lateral')).d; return [['reached', M.LATERAL.hops[Math.min(M.LATERAL.hops.length - 1, Math.floor(d + 1e-6))]], ["入侵途徑", M.LATERAL.weak]]; } },
  segwall: { text: "控制措施:IoT 裝置隔離在自己的區段、獨立的訪客網路,以及已更改的預設憑證。", facts: () => [["IoT 區段", "與關鍵裝置分開"], ['guests', "自己的網路"], ['Wi-Fi', "WPA3,WPS 關閉"]] },
  fwall: { text: "防火牆,位於區域網路與網際網路之間。", facts: () => [['rules', M.RULES.length]] },
  fwrules: { text: "規則,從最上面開始檢查;第一條符合的就決定結果。", facts: s => { const f = M.fwAt(at(s, 'firewall')); return [['packet', `${f.p[0]} ${f.p[1]} ${f.p[2]}`], ['matched', `rule ${f.rule + 1}`], ['action', M.RULES[f.rule][0]]]; } },
  fwpk: { text: "遇到防火牆的封包,每個都有方向、協定和連接埠。", facts: () => M.FW_PACKETS.map((p, i) => [`${i + 1}`, `${p.join(' ')}: ${M.RULES[M.ruleFor(p)][0]}`]) },
  zpads: { text: "區域:位於各自區段上的裝置群組。", facts: s => { const g = M.GROUPINGS[M.zonesAt(at(s, 'zones')).k]; return [["分組依據", g.by], ...g.zones.map(([z, ds]) => [z, ds.length])]; } },
  zdevs: { text: `同樣的 ${M.ZDEV.length} 台裝置,在每個方案下的樣子。`, facts: () => [['devices', M.ZDEV.length]] },
};
