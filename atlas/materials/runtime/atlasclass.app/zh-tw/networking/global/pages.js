// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number, address and line of output comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const C = s => `<code>${esc(s)}</code>`;
const list = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
const arrow = p => p.join(' → ');
const N = M.NAT, B6 = M.V6, E6 = M.V6EX;
const hopTrans = M.ROUTE0.length - 1, G_R = M.NET_R;

export const PAGES = [
  {
    kicker: "第 4 章", title: "管理全球的連線", sub: "協定、路由與防衛大型網路",
    body: `
      <p class="lede">在雜貨店結帳櫃檯刷卡付款,資料並不會留在店內。它經由商店的閘道器送出,穿過網際網路服務供應商(ISP)經營的路由器,抵達付款伺服器;核准的回應也沿同一條路徑回來。</p>
      <p>圖中(假設的商店)請求要經過 ${hopTrans} 個躍點:${arrow(['checkout', 'gateway', "ISP 路由器", "ISP 路由器", "付款伺服器"])}。這條路徑上只要有一處斷掉,結帳櫃檯就無法刷卡。</p>
      <p>本章是 AP Networking 的第 4 單元<b>管理全球的連線</b>,也是課程四個單元中的最後一個。第 1–3 單元由外而內,從單一裝置,到共用的家用或小型辦公室網路,再到有許多裝置的區域網路;第 4 單元則把這些網路連到世界其他地方。</p>
      <p>內容包括網路故障或失效時會發生什麼事(4.1)、協定與 OSI 和 TCP/IP 模型(4.2)、命令列與安全檔案傳輸(4.3)、資料如何在網路之間傳送(4.4)、監控並防衛大型網路(4.5),以及用 IPv6 和備援設計出可靠且能成長的網路(4.6)。</p>`,
    cam: { target: [ST.open - 0.2, 0, 0.2], az: -6, el: 36, dist: 46 }, lit: 'pay0', look: {}, scene: 'open',
    fig: "付款穿越網際網路",
  },
  {
    kicker: '4.1', title: "CIA 三要素", sub: "機密性、完整性、可用性",
    body: `
      <p class="lede">機密性、完整性與可用性是安全且可靠的網路通訊的基礎,合稱 <b>CIA 三要素</b>。</p>
      <p><b>機密性</b>是指${M.CIA[0].means}。<b>完整性</b>是指${M.CIA[1].means}。<b>可用性</b>是指${M.CIA[2].means}。</p>
      ${tbl(["當這一項受到破壞時", "入侵的證據"], M.CIA.map(c => [`<b>${c.name}</b>`, c.signs.join('; ')]))}
      <p>三要素的破壞往往<b>同時</b>發生,衝擊也更大。圖中每根支柱依序失效,最後三根同時失效。在本單元情境的雜貨店裡,價格錯誤和有貨卻顯示缺貨屬於完整性;付款不穩定屬於可用性;看見卡號離開網路則是機密性。</p>
      <p>要找出事件的完整範圍,得調查發生了什麼事、誰受到影響,以及資料或服務受到什麼衝擊,方法是檢視${list(M.INVESTIGATE)}。</p>`,
    cam: { target: [ST.cia, 2.4, 0], az: -4, el: 12, dist: 38 }, lit: 'conf', look: {}, scene: 'cia',
    fig: "CIA 三要素",
  },
  {
    kicker: '4.1', title: "連線失效時", sub: "時機、系統與長期影響",
    body: `
      <p class="lede">網路連線支撐著重要的工作:通訊、資料存取與服務提供。連線不穩時,使用者和員工可能無法使用關鍵系統,導致延誤、錯誤或生產力下降。</p>
      <p>影響取決於中斷的<b>時機</b>和受影響的<b>系統類型</b>。圖中是一家假設商店某個星期六的 ${M.TX_DAY} 筆刷卡付款,時間從 ${M.clock(M.HOURS.from)} 到 ${M.clock(M.HOURS.from + M.HOURS.tx.length)}。同樣 ${M.OUT.len} 小時的中斷,在接近中午的尖峰(${M.clock(M.OUT.peak)}–${M.clock(M.OUT.peak + M.OUT.len)})會損失 ${M.MISS_PEAK} 筆付款,但在冷清的晚上(${M.clock(M.OUT.low)}–${M.clock(M.OUT.low + M.OUT.len)})只損失 ${M.MISS_LOW} 筆:在尖峰時段中斷,衝擊比在使用量低的時段更大。</p>
      <p>對緊急應變、電力或供水等<b>關鍵基礎設施</b>而言,任何時候中斷都可能造成嚴重後果。在食品供應鏈、醫療和軍事等領域,連線中斷可能造成嚴重的功能性或公共安全後果。</p>
      <p>長時間或反覆的中斷會帶來<b>長期</b>後果:錯失交易或生產力下降造成的財務損失;讓顧客或投資人卻步的名譽損害;以及公眾信任的流失,尤其是公共機構與關鍵服務。</p>`,
    cam: { target: [ST.outage, 0.9, 0], az: -3, el: 6, dist: 34 }, lit: 'outwin', look: {}, scene: 'outage',
    fig: "一次中斷,兩個時段",
  },
  {
    kicker: '4.2', title: "找出目的地的協定", sub: "MAC 與 ARP、IP、DHCP、DNS",
    body: `
      <p class="lede"><b>網路協定</b>定義了規則,確保資料在傳輸過程中被辨識並正確處理。有些協定用來識別裝置和網路,使資料被導向正確的目的地。</p>
      ${tbl(["協定或位址", "作用"], [["MAC 位址與 ARP", "識別區域網路上的裝置"], ["IP 位址", "識別本地與遠端的裝置"], ['DHCP', "自動為裝置分配 IP 位址"], ['DNS', "把網域名稱轉換成 IP 位址"]])}
      <p>圖中跟著一台筆電加入網路的過程。<b>DHCP</b>:它要求一個位址,DHCP 伺服器(此處是閘道器路由器)分配 ${M.DHCP.ip},子網路遮罩為 ${M.DHCP.mask},閘道器為 ${M.DHCP.gw},並提供一台 DNS 伺服器。</p>
      <p><b>DNS</b>:使用者輸入 ${M.DNS.name};筆電詢問 DNS 伺服器,伺服器回答 Google 的其中一個公開 IP 位址,例如 ${M.DNS.ip}(課程框架中的例子)。名稱是給人看的;網路是依位址來路由。</p>
      <p><b>ARP</b>:要把訊框交給閘道器,筆電需要閘道器的 MAC 位址。它向區域網路上的每台裝置廣播「誰擁有 ${M.DHCP.gw}?」,閘道器以 ${M.MAC.gw} 回答。</p>`,
    cam: { target: [ST.address - 0.8, 1.2, -1.4], az: -6, el: 30, dist: 54 }, lit: 'asks', look: {}, scene: 'address',
    fig: "DHCP、DNS 和 ARP",
  },
  {
    kicker: '4.2', title: "打包與提供服務的協定", sub: "ICMP、TCP 和 UDP;檔案、網頁與電子郵件",
    body: `
      <p class="lede">還有其他協定定義資料如何打包與驗證。</p>
      <p><b>ICMP</b> 回報資料傳輸過程中的傳輸時間與錯誤;<b>ping</b> 和 <b>traceroute</b> 等工具就是用它。</p>
      <p><b>TCP</b>(傳輸控制協定)是<b>連線導向</b>的:它追蹤確認回應並重送遺失的資料。需要完整而正確的傳輸時用它。<b>UDP</b>(使用者資料包協定)是<b>無連線</b>的:速度比正確性更重要時用它,例如串流或線上遊戲。</p>
      <p>圖中兩條通道都遺失了 ${M.TU.n} 片中的第 ${M.TU.lost + 1} 片。TCP 沒收到它的確認回應,就再送一次;全部 ${M.TU.n} 片都到齊。UDP 不回傳任何東西,也不重送:${M.TU.n} 片中只有 ${M.TU.n - 1} 片抵達,但比較快。</p>
      <p>還有一些協定讓使用者與內容和服務互動,它們定義資料如何被請求、傳送和接收:</p>
      ${tbl(['protocol', "用途", 'port'], M.SERVICES)}`,
    cam: { target: [ST.proto - 0.2, 0.3, 0.2], az: -4, el: 36, dist: 44 }, lit: 'tcp', look: {}, scene: 'proto',
    fig: "TCP 會重送;UDP 不會",
  },
  {
    kicker: '4.2', title: "OSI 與 TCP/IP 模型", sub: "各層,以及資料在每一層的稱呼",
    body: `
      <p class="lede"><b>OSI</b>(開放式系統互連)與 <b>TCP/IP</b> 模型描述電腦如何在網路上通訊,也為網路裝置、協定和資料提供共通的語言。</p>
      <p>OSI 模型依功能把協定分成七層。它們對應到 TCP/IP 的四層:OSI 第 1–2 層對應網路存取層,第 3 層對應網際網路層,第 4 層對應傳輸層,第 5–7 層(常稱為<b>上層</b>)對應應用層。</p>
      ${tbl(["OSI 層", 'includes', 'PDU', "TCP/IP 層"], M.OSI.map(([n, nm, pdu, has]) => [`${n} · ${nm}`, n >= 5 ? "上層:應用層協定,例如 DNS、HTTPS" : has, pdu, M.tcpipOf(n)]))}
      <p><b>協定資料單元</b>(PDU)是在網路上傳送的單一資訊單位:資料加上傳送它所需的協定資訊。每經過一層,隨著被加上更多資訊而<b>封裝</b>,它的形式也跟著改變。圖中的資料(紅色)沿著發送端的協定堆疊往下走:傳輸層標頭形成<b>區段</b>,網路層標頭形成<b>封包</b>,資料連結層的標頭和標尾形成<b>訊框</b>,實體層再把它當作<b>位元</b>送出。TCP/IP 的網路存取層涵蓋位元與訊框。</p>`,
    cam: { target: [ST.osi - 0.2, 2.3, 0.4], az: -6, el: 12, dist: 38 }, lit: 'pdu', look: {}, scene: 'osi',
    fig: "沿堆疊往下:封裝",
  },
  {
    kicker: '4.2', title: "逐層疑難排解", sub: "由下而上、由上而下、從中間開始",
    body: `
      <p class="lede">OSI 與 TCP/IP 模型的各層可以用來組織疑難排解的步驟。運用模型可以把問題限縮到某一層,例如實體層的纜線問題或傳輸層的防火牆問題,並告訴你從哪裡開始、下一步檢查什麼。</p>
      ${tbl(['layer', 'includes'], M.TLAYERS.map(([a, b]) => [a, b]))}
      <p>採用哪一種方法,要看症狀而定:</p>
      ${tbl(['approach', 'starts'], M.APPROACH.map(([a, b]) => [a, b]))}
      <p>圖中的故障是防火牆規則,位於傳輸層。由下而上要檢查 ${M.checksTo(M.APPROACH[0][2])} 層才會碰到它;由上而下和從中間開始,各是 ${M.checksTo(M.APPROACH[1][2])} 層。如果是纜線沒插好,由下而上會最先發現。連線指示燈不亮,建議從最底層開始;只有一個應用程式出問題而其他正常,建議從最上層開始。</p>`,
    cam: { target: [ST.trouble + 1.0, 2.2, 0], az: -4, el: 12, dist: 36 }, lit: 'checker', look: {}, scene: 'trouble',
    fig: "穿過各層的三種方式",
  },
  {
    kicker: '4.3', title: "命令列", sub: "路徑、提示符號與工作目錄",
    body: `
      <p class="lede"><b>GUI</b> 可能比較直覺,但 <b>CLI</b>(命令列介面)讓工作容易自動化與重複執行。許多裝置只有 CLI:它佔用的空間比 GUI 少、耗用的處理能力也比 GUI 少,把更多資源留給使用者的工作、應用程式和儲存空間。</p>
      <p>在 <b>Linux</b> 中,位置從根目錄 ${C('/')} 開始,後面接著一層層巢狀目錄的名稱。在 ${C('/home/user/Desktop')} 中,home 是根目錄下的一個目錄,user 在 home 裡,Desktop 在 user 裡。許多 shell 以錢字號 ${C('$')} 作為提示符號;波浪號 ${C('~')} 代表目前使用者的家目錄:</p>
      ${pre([`${M.prompt('/home/user/Desktop')}`, `${M.prompt(M.HOME)}`])}
      <p>第一個是在 Desktop 中等待輸入,第二個是在使用者的家目錄中等待輸入。<b>命令提示字元</b>是 Windows 專有的 CLI,路徑以磁碟機代號開頭,如 ${C(M.WIN.path)},顯示一個右角括號就表示準備好了:${C(M.WIN.prompt)}。</p>
      <p><b>絕對路徑</b>從根目錄(${C('/home/user/Desktop')})開始;<b>相對路徑</b>從工作目錄開始:從 ${C(M.HOME)} 出發,相對路徑 ${C("Desktop")} 的意思是 ${C('/home/user/Desktop')}。圖中的工作目錄(紅色)會隨著操作進行而移動。</p>`,
    cam: { target: [ST.cli + 0.4, 1.9, 0], az: -2, el: 6, dist: 46 }, lit: 'cwd', look: {}, scene: 'cli',
    fig: "一個檔案系統與一次操作",
  },
  {
    kicker: '4.3', title: "指令、選項與引數", sub: "cd、ls、dir、pwd、help 和 man",
    body: `
      <p class="lede">CLI 指令遵循同一種語法:<b>指令</b>、<b>選項</b>、<b>引數</b>。指令是要執行的程式;選項(也稱為開關或旗標,常以破折號開頭)改變它的運作方式或輸出;引數則指出它要處理的對象,例如檔案或路徑。</p>
      ${tbl(['command', "作用"], [[C('ls'), "列出工作目錄,不含隱藏檔案"], [C("ls -a"), "全部列出,連隱藏的檔案和目錄也包括"], [C("ls user1"), "列出 user1 目錄,不含隱藏檔案"], [C("ls -a user1"), "列出 user1,連隱藏檔案也列出"]])}
      <p>要在目錄間移動:${C('cd')} 切換工作目錄,${C('ls')} 列出目錄內容(Mac/Linux),${C('dir')} 檢視目錄(Windows),${C('pwd')} 顯示工作目錄(Mac/Linux)。使用 ${C('cd')} 時:</p>
      ${tbl(['command', "移動到"], [[C("cd subdirectory_name"), "目前位置的子目錄"], [C("cd .."), "朝根目錄方向退一層"], [C("cd ~"), "家目錄"], [C("cd /"), "根目錄"]])}
      <p>圖中的操作依序執行 ${list(M.SESSION.map(s => C(s.c)))}。以點開頭的名稱,如 ${C('.bashrc')},是隱藏的:只有加上 ${C('-a')} 才會顯示。</p>
      <p>${C('help')} 提供指令的概要;${C('man')} 提供它的詳細說明文件、每個選項及其用法。</p>`,
    cam: { target: [ST.cli + 4.6, 2.2, 0], az: -2, el: 6, dist: 28 }, lit: 'term', look: {}, scene: 'cli',
    fig: "一次操作,逐個指令",
  },
  {
    kicker: '4.3', title: "安全檔案傳輸", sub: "SSH 與 SFTP",
    body: `
      <p class="lede"><b>SSH</b>(安全殼層)是在 CLI 中用來安全連線到遠端系統的協定。它會加密使用者與遠端裝置之間交換的所有資料。</p>
      <p><b>SFTP</b>(安全檔案傳輸協定)在裝置之間傳輸檔案。它用 SSH 建立連線,所以包括登入憑證在內的所有資料,在傳送途中都經過加密。SSH 和 SFTP 都使用<b>連接埠 ${M.SFTP.port}</b>。</p>
      <p>連線以 ${C("sftp <remote_username>@<remote_hostname_or_IP_address>")} 開始。要連到 ${M.SFTP.host} 上的使用者 ${M.SFTP.user}(框架中的例子):</p>
      ${pre(M.SFTP_LINES.map(([, l]) => l))}
      <p>接著使用者輸入密碼;基於安全考量,輸入時畫面上不會顯示任何東西。在連線中,${C('ls')}、${C('cd')} 和 ${C('pwd')} 作用於<b>遠端</b>裝置。${C("get filename")} 從遠端裝置<b>下載</b>檔案到本機;${C("put filename")} 則從本機<b>上傳</b>檔案到遠端。</p>`,
    cam: { target: [ST.sftp, 2.2, -0.6], az: -4, el: 14, dist: 42 }, lit: 'tunnel', look: {}, scene: 'sftp',
    fig: "透過 SSH 的 SFTP 連線",
  },
  {
    kicker: '4.4', title: "離開區域網路", sub: "預設閘道器與 NAT",
    body: `
      <p class="lede">要為資料編定位址,發送端主機會拿自己的 IPv4 位址和子網路遮罩,與目的地的比較。如果目的地在<b>不同的網路</b>上,資料就會送到<b>預設閘道器</b>,並且必須經過一台或多台路由器。</p>
      <p>圖中的筆電是 ${N.priv},遮罩為 ${N.mask}:它的網路是 ${M.netOf(N.priv, N.mask)}。網頁伺服器 ${N.server} 在另一個網路 ${M.netOf(N.server, N.mask)} 上,所以封包要送到閘道器 ${N.gw}。送往 ${N.peer}(網路 ${M.netOf(N.peer, N.mask)})的封包則會直接送過去。</p>
      <p><b>網路位址轉譯</b>(NAT)讓使用私有 IP 位址的內部裝置,能向外部裝置傳送資料並接收資料。閘道器把每個送出封包的來源位址換成它唯一的對外位址,所以許多裝置共用一個公開 IP 位址。NAT 節省公開位址,也增加一層安全性。</p>
      <p>在框架的例子中,路由器在流量離開時,把 ${N.priv} 換成它的公開位址 ${N.pub}。網頁伺服器的回應以 ${N.pub} 為目的地,路由器再把目的地轉換回 ${N.priv},把它送到正確的裝置。</p>`,
    cam: { target: [ST.nat + 0.2, 0.6, 0], az: -4, el: 34, dist: 49 }, lit: 'natpk', look: {}, scene: 'nat',
    fig: "閘道器上的 NAT",
  },
  {
    kicker: '4.4', title: "路由表與度量值", sub: "度量值最低者勝出",
    body: `
      <p class="lede">路由器和具備路由功能的交換器用<b>路由表</b>來決定封包往哪裡送:表中列出已知的網路,以及到每個網路的最佳路徑。<b>躍點</b>指的是從一台路由器轉送到下一台的每一次;第一躍經過閘道器,之後的躍點常經過 ISP 經營的路由器。到了目的地網路,最後一台路由器依私有 IP 位址把封包交給裝置。</p>
      <p>路由表的一筆項目包含目的地網路的位址和子網路遮罩、下一躍點的位址、通往下一躍點的實體介面,以及<b>度量值</b>:衡量成本的數值,例如躍點數或時間。圖中 R1 有兩條通往 ${M.DEST.net}/${M.prefix(M.DEST.mask)} 的路由:經由 R2(度量值 ${M.metricVia('R2', M.COST)})和經由 R3(度量值 ${M.metricVia('R3', M.COST)})。度量值較低者勝出:${arrow(M.BEST.p)}。</p>
      <p>路由可以<b>靜態</b>設定,也可以由路由協定<b>動態</b>設定,路由協定規定路由器如何彼此溝通並選擇路徑。度量值反映距離、速度或頻寬等狀況,並隨壅塞、故障或連結速度而改變。當 R3–R5 壅塞時,它的度量值升到 ${M.JAM.cost},經由 R3 的路由成本變成 ${M.metricVia('R3', M.COST_JAM)},流量就改走 ${arrow(M.BEST_JAM.p)}。</p>
      ${tbl(['protocol', "選路依據"], [['RIP', "躍點數:來源與目的地之間最少的路由器數"], ['OSPF', "連結速度與頻寬,必要時重新選路以使用最短路徑"], ['BGP', "在 ISP 經營的網際網路大區段之間路由封包"], ['IS-IS', "連結狀態,用來計算最可靠的路徑"]])}
      <p>不同的協定計算度量值的方式不同:以躍點數計算的 RIP,會一直把這筆流量送往 ${arrow(M.FEWEST)}(${M.FEWEST.length - 1} 個躍點)。</p>`,
    cam: { target: [ST.rtable + 0.6, 1.4, -0.8], az: -4, el: 28, dist: 53 }, lit: 'rtab', look: {}, scene: 'rtable',
    fig: "一張路由表;一個度量值改變",
  },
  {
    kicker: '4.4', title: "追蹤一條路由", sub: "traceroute 和 tracert",
    body: `
      <p class="lede"><b>traceroute</b>(Mac/Linux)和 <b>tracert</b>(Windows)是命令列工具,以每個躍點的 IPv4 位址,顯示封包從來源網路到目的地網路的路徑。</p>
      <p>輸出的每一行是一個躍點:它的 IP 位址或網域名稱,以及到它的回應時間(此處為三次嘗試)。</p>
      ${pre([`traceroute to ${M.TRACE.dest} (${M.TRACE.dest}), 30 hops max`, ...M.HOPS.map((_, i) => M.traceLine(i, false))])}
      <p>這些輸出可以用來<b>計算躍點數</b>(此處為 ${M.HOPS.length})、找出<b>延遲</b>,以及找出<b>故障點</b>。回應時間在第 ${M.BIG_JUMP[0]} 躍跳增約 ${M.BIG_JUMP[1].toFixed(1)} ms:延遲出在第 ${M.BIG_JUMP[0] - 1} 躍與第 ${M.BIG_JUMP[0]} 躍之間的連結(也許是條長途連結)。圖中的第二次掃描,連結在第 ${M.TRACE.fail} 躍之後中斷:第 ${M.TRACE.fail} 躍仍有回應,之後每一行都是 ${C('* * *')},沒有回覆。故障就在最後一個有回應的躍點的下一段。</p>`,
    cam: { target: [ST.trace, 2.0, -0.6], az: -4, el: 20, dist: 51 }, lit: 'tout', look: {}, scene: 'trace',
    fig: "traceroute,逐躍點",
  },
  {
    kicker: '4.5', title: "受管理網路內部的威脅", sub: "誤用、實體存取、橫向移動",
    body: `
      <p class="lede">並非每個威脅都來自外部。在大型受管理網路中,三種常見威脅的衝擊如下:</p>
      <p><b>使用者誤用。</b>未經授權的存取、資料外洩或服務中斷,可能來自無意或有意的誤用:有人存取超出自己角色的資源、不當處理資料,或不遵守安全程序。</p>
      <p><b>實體存取。</b>進入安全區域的人可以直接接觸連上網路的裝置、竊取資料或破壞設備。<b>尾隨進入</b>、<b>跟隨進入</b>以及筆電和伺服器遭竊,都繞過了實體存取控制,提高內部被入侵的風險。</p>
      <p><b>橫向移動。</b>敵對者或惡意軟體在網路中移動,可能造成大範圍的資料外洩、服務中斷或失去管理控制。在缺乏內部監控、存取控制邊界或遏制機制的分段網路或大型網路中,更容易發生。</p>
      <p>圖中一台受感染的電腦在扁平網路上擴散到全部 ${M.LAT.n} 台。分成防火牆後面的兩個區段後,同樣的感染只停在 ${M.LAT.seg}:<b>網路分段</b>限制裝置群組之間的存取,並限制橫向移動。</p>`,
    cam: { target: [ST.threat + 1.2, 0.4, 0], az: -4, el: 42, dist: 53 }, lit: 'fw', look: {}, scene: 'threat',
    fig: "橫向移動被遏止",
  },
  {
    kicker: '4.5', title: "選擇安全控制措施", sub: "政策、實體控制、存取",
    body: `
      <p class="lede">組織會結合多種<b>安全控制措施</b>,來減輕不同弱點的衝擊。管理員衡量每種威脅的可能性與衝擊,選擇符合成本效益、可擴充且適合受管理環境的控制措施。</p>
      <p><b>政策與程序</b>透過定義可接受的行為,並讓系統與資料的使用方式標準化,減少與使用者有關的弱點,降低設定錯誤、處理不當和不當存取:</p>
      ${tbl(['policy', 'defines'], M.POLICIES)}
      <p><b>實體控制</b>減輕直接接觸裝置的衝擊:以圍籬、攝影機和現場保全來嚇阻;以讀卡機和門禁管制緩衝室來控制進出;把裝置鎖在安全的房間或伺服器機櫃裡;在桌上型電腦和筆電上加纜線鎖;以及訓練員工辨識並因應社交工程。</p>
      <p><b>對付未經授權的存取:</b>強式密碼政策和帳號鎖定設定;<b>最小權限</b>原則;裝置群組之間的網路分段以限制橫向移動;用防火牆阻擋未經授權的流量進入受保護的系統;以及用網路監控偵測可疑活動並發出警示。</p>`,
    cam: { target: [ST.threat + 4.8, 0.4, 0], az: -4, el: 40, dist: 40 }, lit: 'segd', look: {}, scene: 'threat',
    fig: "分段之間的防火牆",
  },
  {
    kicker: '4.5', title: "讀懂 IDS 和 IPS 日誌", sub: "威脅,以及並非攻擊的問題",
    body: `
      <p class="lede"><b>IDS</b>(入侵偵測系統)和 <b>IPS</b>(入侵防護系統)工具會監控並分析流量,尋找可疑或惡意行為的跡象。IDS 監控流量,偵測到威脅時<b>發出警示</b>;IPS 檢查流量,並能立即<b>封鎖</b>可疑流量。</p>
      <p>圖中 IDS 監看流量的副本,每遇到一個惡意封包就發出警示;串接在線路中的 IPS 則把它們擋下。</p>
      <p>定期檢視它們的日誌,能及早發現可疑活動以便更快回應,也有助於改進安全政策並減少誤報。一份假設的日誌:</p>
      ${pre(M.LOG.map(([t, l, m]) => `${t}  ${l.padEnd(5)}  ${m}`))}
      ${tbl(["安全威脅的指標", "效能或設定問題的指標"], [["反覆的登入失敗", "流量或封包速率突然增加"], ["上班時間以外的存取嘗試", "頻繁的封包遺失或逾時錯誤"], ["連線到已知的惡意 IP 位址", "協定遭誤用,或服務出現非預期的行為"], ["惡意軟體特徵碼或可疑檔案的警示", "反覆的連線失敗或服務中斷"], ["未經授權的網路掃描", '']])}
      <p>前 ${M.LOG.filter(l => l[3] === 'threat').length} 行顯示有攻擊者(紅色);後 ${M.LOG.filter(l => l[3] === 'performance').length} 行顯示技術問題,不一定是誰造成的,但仍會影響可用性與可靠性(藍色)。</p>`,
    cam: { target: [ST.ids, 1.8, -0.4], az: -4, el: 22, dist: 51 }, lit: 'ipswall', look: {}, scene: 'ids',
    fig: "IDS 發出警示;IPS 負責封鎖",
  },
  {
    kicker: '4.5', title: "設定 VLAN", sub: "一份規劃、ID、連接埠與一次檢查",
    body: `
      <p class="lede"><b>VLAN</b>(虛擬區域網路)依部門、使用者角色或裝置類型,在邏輯上把裝置分隔成彼此隔離的群組。VLAN 限制廣播流量、減少壅塞,並有助於限制對敏感系統的存取。不同 VLAN 中的裝置無法互相通訊,除非啟用路由。</p>
      <p>設定 VLAN 要從<b>分段規劃</b>開始,依功能或安全等級為使用者或裝置分組。每個 VLAN 有唯一的 <b>VLAN ID</b>,也可以取名稱。裝置連到設定了該 ID 的交換器連接埠,就加入該 VLAN。框架中的家用範例:</p>
      ${tbl(['VLAN', 'ports', 'devices'], M.VLANS.map(([id, , ps, d]) => [id, `${ps[0]}–${ps[ps.length - 1]}`, d]))}
      <p><b>存取埠</b>把一台裝置連到單一 VLAN;<b>主幹埠</b>在交換器或路由器之間傳送來自許多 VLAN 的流量。在交換器上,透過 CLI 或 GUI:建立 VLAN、給它 ID,並指定它的連接埠;連在這些連接埠上的裝置會自動加入。</p>
      <p>驗證方式:同一個 VLAN 的裝置應該能互相連通,不同 VLAN 的裝置則只有在設定了路由時才能連通,${C('ping')} 和 ${C('traceroute')} 可以測試這一點;${C("show vlan brief")} 列出每個 VLAN 及其連接埠。圖中依序從各個 VLAN 發出的廣播,都只到達自己的連接埠。</p>`,
    cam: { target: [ST.vlan, 2.0, 0], az: -4, el: 22, dist: 46 }, lit: 'bcast', look: {}, scene: 'vlan',
    fig: "一台交換器上的四個 VLAN",
  },
  {
    kicker: '4.6', title: "IPv6", sub: "128 位元,寫得簡短",
    body: `
      <p class="lede"><b>IPv6</b> 的誕生,是為了支援連上網際網路的裝置快速增加,並因應預期中 IPv4 位址空間的耗盡。</p>
      <p>IPv6 位址有 <b>${B6.bits} 位元</b>,通常分成 <b>${B6.hextets} 個十六位元組</b>,每組 ${B6.per} 位元,以十六進位書寫並用冒號隔開。這樣共有 2<sup>${B6.bits}</sup> ≈ ${M.sci(M.SPACE6)} 個位址,足以讓每台裝置都有全球唯一、可路由的位址;IPv4 的 32 位元只有 2<sup>32</sup> = ${Number(M.SPACE4).toLocaleString('en-US')} 個。</p>
      <p><b>壓縮</b>形式會去掉每組開頭的零,並把連續全為零的組換成兩個冒號 ${C('::')}(一個位址中只能用一次,否則無法還原)。框架中的範例:</p>
      ${tbl(['full', 'compressed'], E6.map(a => [C(a), C(M.compress(a))]))}
      <p>圖中每個位址先去掉開頭的零,再把連續的零(紅色)縮成 ${C('::')}。IPv6 因為標頭與路由流程簡化,傳輸資料也比 IPv4 更有效率。</p>`,
    cam: { target: [ST.ipv6, 1.6, 0], az: -2, el: 4, dist: 32 }, lit: 'zrun', look: {}, scene: 'ipv6',
    fig: "壓縮一個 IPv6 位址",
  },
  {
    kicker: '4.6', title: "為可靠性而設計", sub: "備援、監控、控制措施、修補程式",
    body: `
      <p class="lede"><b>備援</b>藉由準備好備用方案,以防主要系統故障,來提高可靠性。</p>
      <p>常見的策略:用發電機或 <b>UPS</b> 提供備用電力;備用路由器和交換器;主要 ISP 中斷時改用行動網路或衛星網際網路;以及定期備份重要資料。圖中主要路由器故障,由備用路由器接手流量(藍色);ISP 中斷,由行動網路連線接手;停電了,UPS 讓所有設備持續運作。</p>
      <p><b>監控與警示</b>工具藉由快速偵測故障或可疑活動,幫助確保可用性:圖中每次故障都會發出警示。</p>
      <p>防火牆、入侵防護系統和存取控制等<b>安全控制措施</b>,降低攻擊或設定錯誤造成中斷的風險。</p>
      <p>套用並記錄<b>軟體更新與修補程式</b>,能降低故障的風險,也能在真的發生中斷時縮短復原時間。</p>`,
    cam: { target: [ST.redund + 0.2, 0.8, 0], az: -4, el: 34, dist: 51 }, lit: 'flow', look: {}, scene: 'redund',
    fig: "接手運作的備援",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  net0: { text: "一家商店的網路(結帳終端機、庫存伺服器、閘道器)連到 ISP 路由器,並經由它們連到付款伺服器。", facts: () => [['devices', Object.keys(M.NET0.at).length], ['route', `${M.ROUTE0.length - 1} hops`]] },
  pay0: { text: "一筆刷卡付款送出(紅色),核准回傳(藍色),一台路由器接一台。", facts: () => [["每趟躍點數", M.ROUTE0.length - 1]] },
  conf: { text: `機密性:${M.CIA[0].means}。`, facts: () => M.CIA[0].signs.map((x, i) => [`sign ${i + 1}`, x]) },
  integ: { text: `完整性:${M.CIA[1].means}。`, facts: () => M.CIA[1].signs.map((x, i) => [`sign ${i + 1}`, x]) },
  avail: { text: `可用性:${M.CIA[2].means}。`, facts: () => M.CIA[2].signs.map((x, i) => [`sign ${i + 1}`, x]) },
  triad: { text: "安全且可靠的網路通訊要靠這三者。破壞往往同時發生,衝擊更大。", facts: s => { const c = M.ciaAt(at(s, 'cia')); return [["現在失效", c.on > 0.5 ? (c.k === 3 ? "三者皆是" : M.CIA[c.k].name) : 'none']]; } },
  txbars: { text: "一家假設商店在某個星期六每小時的刷卡付款筆數。", facts: () => [["全天", M.TX_DAY], ["最忙的一小時", `${M.clock(M.HOURS.from + M.HOURS.tx.indexOf(Math.max(...M.HOURS.tx)))}, ${Math.max(...M.HOURS.tx)}`]] },
  outwin: { text: `同樣 ${M.OUT.len} 小時的中斷發生在兩個時段。時機改變了衝擊。`, facts: () => [[`at ${M.clock(M.OUT.peak)}`, `${M.MISS_PEAK} missed`], [`at ${M.clock(M.OUT.low)}`, `${M.MISS_LOW} missed`]] },
  lan1: { text: "一個區域網路(筆電、手機,以及兼作 DHCP 伺服器的閘道器)和網際網路上的一台 DNS 伺服器。", facts: () => [['gateway', M.DHCP.gw], ["DNS 伺服器", M.DHCP.dns]] },
  asks: { text: "DHCP 分配位址;DNS 把名稱轉成位址;ARP 找出與區域 IP 位址對應的 MAC 位址。", facts: s => { const a = M.addressAt(at(s, 'address')); return [['now', M.ADDR_STEPS[a.k][0]], ['', M.ADDR_STEPS[a.k][1]]]; } },
  card: { text: "筆電一步步學到了什麼。", facts: () => [["IP 位址", M.DHCP.ip], [M.DNS.name, M.DNS.ip], ["閘道器 MAC", M.MAC.gw]] },
  lanes2: { text: `每條通道:一個發送端、一條連結和一個接收端。兩條通道都遺失了第 ${M.TU.lost + 1} 片。`, facts: () => [['pieces', M.TU.n]] },
  tcp: { text: "TCP:連線導向。每個區段都有確認回應;遺失的會重送。用於完整、正確的傳輸。", facts: () => [['delivered', `${M.TU.n} of ${M.TU.n}`], ["完成於", `${M.TCP_DONE.toFixed(1)} s`]] },
  udp: { text: "UDP:無連線。不確認也不重送。用於求快:串流、線上遊戲。", facts: () => [['delivered', `${M.TU.n - 1} of ${M.TU.n}`], ["完成於", `${M.UDP_DONE.toFixed(1)} s`]] },
  osi: { text: "OSI 模型:七層,依功能組織。", facts: () => M.OSI.map(([n, nm, pdu]) => [`${n} ${nm}`, pdu]) },
  tcpip: { text: "TCP/IP 模型:四層。網路存取層是 OSI 的第 1–2 層;網際網路層是第 3 層;傳輸層是第 4 層;應用層是第 5–7 層。", facts: () => M.TCPIP.map(([nm, , pdu]) => [nm, pdu]) },
  pdu: { text: "協定資料單元:在傳輸層、網路層和資料連結層被加上標頭(資料連結層另加標尾)包起來,再以位元送出。", facts: s => { const o = M.osiAt(at(s, 'osi')); return [['layer', `${o.layer} · ${M.OSI[o.layer - 1][1]}`], ['PDU', M.OSI[o.layer - 1][2]]]; } },
  tstack: { text: "每一層有什麼,從底部的纜線到頂部的軟體。", facts: () => M.TLAYERS.map(([a, b]) => [a, b]) },
  checker: { text: "檢查依照該方法的順序,一次移動一層,直到找到故障為止。", facts: s => { const t = M.troubleAt(at(s, 'trouble')); return [['approach', M.APPROACH[t.k][0]], ["檢查到故障為止的層數", M.checksTo(M.APPROACH[t.k][2])]]; } },
  fs: { text: "Linux 檔案系統:根目錄 /,以及巢狀在其中的目錄。以點開頭的名稱是隱藏的。", facts: () => [["家目錄", M.HOME], ["此處隱藏", '.bashrc, .profile']] },
  cwd: { text: "工作目錄:指令執行的地方,也是相對路徑的起點。", facts: s => { const c = M.cliAt(at(s, 'cli')), S = M.SESSION[c.k]; return [['now', c.move > 0.5 ? S.after : S.before]]; } },
  term: { text: "終端機:顯示工作目錄的提示符號、輸入的指令,以及它的輸出。", facts: s => { const c = M.cliAt(at(s, 'cli')); return [['command', M.SESSION[c.k].c], ['output', M.SESSION[c.k].out || "無:提示符號會改變"]]; } },
  ends: { text: `本機裝置,以及遠端主機 ${M.SFTP.host}。`, facts: () => [['user', M.SFTP.user], ["遠端家目錄", M.SFTP.home]] },
  tunnel: { text: "SSH 連線:包括憑證在內的所有資料,在兩端之間都經過加密。", facts: () => [['port', M.SFTP.port], ["使用者", "SSH 與 SFTP"]] },
  files: { text: "get 從遠端裝置下載到本機;put 從本機上傳到遠端。", facts: () => [['get', M.SFTP.get], ['put', M.SFTP.put]] },
  term2: { text: "在本機 CLI 輸入的 SFTP 連線。輸入密碼時不會顯示出來。", facts: () => [['connect', `sftp ${M.SFTP.user}@${M.SFTP.host}`]] },
  lan2: { text: `一個家用網路 ${M.netOf(N.priv, N.mask)}/${M.prefix(N.mask)},位於只有一個公開位址的閘道器後面。`, facts: () => [['private', `${N.priv}, ${N.peer}`], ['public', N.pub]] },
  natpk: { text: "送出時,閘道器把私有的來源位址換成它的公開位址;收到時,再把目的地轉換回去。", facts: s => { const n = M.natAt(at(s, 'nat')); return [['now', n.back > 0 ? `回覆 ${N.pub} → ${N.priv}` : `來自 ${N.priv} → ${N.pub}`]]; } },
  rnet: { text: "以連結相連的路由器,每條連結都有度量值。度量值越低,路由越有效率。", facts: () => G_R.links.filter(([, b]) => b !== 'D').map(([a, b]) => [`${a}–${b}`, M.COST[M.ekey(a, b)]]) },
  rpath: { text: "總度量值最低的路由。度量值改變時,它也會改變。", facts: s => { const r = M.rtableAt(at(s, 'rtable')), b = r.jam ? M.BEST_JAM : M.BEST; return [['route', arrow(b.p)], ['metric', b.cost]]; } },
  rtab: { text: "R1 的路由表:同一個目的地網路有兩筆項目。使用度量值較低的那一筆。", facts: s => { const j = M.rtableAt(at(s, 'rtable')).jam, c = j ? M.COST_JAM : M.COST; return [["經由 R2", M.metricVia('R2', c)], ["經由 R3", M.metricVia('R3', c)]]; } },
  hops: { text: "從你的電腦出發的路徑:閘道器、ISP 路由器、目的地。", facts: () => [['hops', M.HOPS.length]] },
  tfail: { text: `連結在第 ${M.TRACE.fail} 躍之後中斷:更遠的躍點都不會有回應。`, facts: () => [["最後一個有回應的躍點", `${M.TRACE.fail}: ${M.HOPS[M.TRACE.fail - 1][0]}`]] },
  tout: { text: "traceroute 的輸出:每個躍點一行,含它的位址和三次回應時間。", facts: () => [['hops', M.HOPS.length], ["最大的跳增", `第 ${M.BIG_JUMP[0]} 躍,+${M.BIG_JUMP[1].toFixed(1)} ms`]] },
  flat: { text: "扁平網路:裡面沒有任何東西能阻止被入侵的裝置連到其他裝置。", facts: s => [['compromised', `${M.infected(at(s, 'threat'), false)} of ${M.LAT.n}`]] },
  segd: { text: "同樣的裝置分在兩個區段,中間有存取控制邊界。", facts: s => [['compromised', `${M.infected(at(s, 'threat'), true)} of ${M.LAT.n}`]] },
  fw: { text: "區段之間的防火牆擋下未經授權的流量,遏止入侵擴大。", facts: () => [['limits', "橫向移動"]] },
  line: { text: "從網際網路到網路交換器的流量。", facts: () => [['packets', M.STREAM.n], ['malicious', M.STREAM.bad.length]] },
  idsbox: { text: "IDS 監控流量,偵測到威脅時發出警示。它不會阻止流量。", facts: () => [['action', 'alert']] },
  ipswall: { text: "IPS 串接在線路中檢查流量,可以立即封鎖可疑流量。", facts: () => [['action', 'block']] },
  stream: { text: "封包:正常的(紙色)和惡意的(紅色)。", facts: () => [['malicious', M.STREAM.bad.map(i => `packet ${i + 1}`).join(', ')]] },
  log: { text: "日誌行:威脅的指標(紅色)和效能或設定問題的指標(藍色)。", facts: () => [['threat', M.LOG.filter(l => l[3] === 'threat').length], ['performance', M.LOG.filter(l => l[3] === 'performance').length]] },
  switch: { text: `一台有 ${M.PORTS} 個存取埠的交換器,每個連接埠都設定了 VLAN ID。`, facts: () => M.VLANS.map(([id, nm, ps]) => [`VLAN ${id} ${nm}`, `ports ${ps.join(', ')}`]) },
  vdevs: { text: "依功能分組的裝置:辦公室、智慧型與 IoT、影音、家人。", facts: () => M.VLANS.map(([id, , , d]) => [`VLAN ${id}`, d]) },
  bcast: { text: "廣播只會到達發送端所屬 VLAN 的連接埠。", facts: s => { const v = M.vlanAt(at(s, 'vlan')); return [["來自連接埠", v.from], ['VLAN', M.vlanOf(v.from)]]; } },
  vbrief: { text: "show vlan brief:每個 VLAN、它的名稱與狀態,以及它的連接埠。", facts: () => [['VLANs', M.VLANS.length]] },
  hextets: { text: `${B6.hextets} 個十六位元組,每組 ${B6.per} 位元,以十六進位表示。`, facts: s => { const v = M.ipv6At(at(s, 'ipv6')); return [['full', E6[v.k]], ['compressed', M.compress(E6[v.k])]]; } },
  zrun: { text: "連續全為零的十六位元組中最長的一段,以 :: 取代(每個位址只能用一次)。", facts: () => [['addresses', `2^${B6.bits}`]] },
  rnet2: { text: "一台交換器、兩台路由器、兩條通往網際網路的路。", facts: () => [['routers', 2], ["出口", 2]] },
  ups: { text: "不斷電系統:市電中斷時提供備用電力。", facts: s => [['power', M.redundAt(at(s, 'redund')).k === 3 ? "來自 UPS" : 'mains']] },
  failpt: { text: "這一階段中失效的部分。", facts: s => { const r = M.redundAt(at(s, 'redund')); return [['stage', M.FAILS[r.k][0]], ["接手的是", M.FAILS[r.k][1]]]; } },
  flow: { text: "從網路到網際網路的流量:走平常路徑時是紅色,走備援路徑時是藍色。", facts: s => { const r = M.redundAt(at(s, 'redund')); return [['route', arrow(M.RED_ROUTES[r.k])]]; } },
};
