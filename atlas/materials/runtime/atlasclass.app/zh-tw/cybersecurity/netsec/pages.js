// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number, address and rule comes from model.js. Every organization, address, MAC, name and log
// is hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${esc(s)}</code>`;
const list = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
const rules = (rs, pre0 = "規則") => rs.map((r, i) => `${pre0} ${i + 1}: ${M.ruleText(r)}`);
const N = M.NET, A = M.ARP, F = M.FLOOD, D = M.DNS, Sm = M.SMURF, W = M.WIFI;
const [PK0, PK1, PK2] = M.NET_PK;
const full = M.macTable(M.RUN.flood * 0.8, false), safe = M.macTable(M.RUN.flood * 0.8, true);
const ai = [M.AI.lo, 50, M.AI.hi].map(th => [th, M.aiCounts(th)]);
const out = M.ANOM.today.map((v, i) => [i, v]).filter(([i]) => M.ANOM_OUT[i]);

export const PAGES = [
  {
    kicker: "第 3 章", title: "保護網路", sub: "對網路的攻擊、阻止它們的控制措施，以及如何偵測",
    body: `
      <p class="lede">資料在裝置之間移動，給了攻擊者新的破口。防禦者要決定網路如何<b>劃分</b>、<b>防火牆</b>設在哪裡，以及它們<b>監看</b>什麼。</p>
      <p>圖中（假設的組織），一台網頁伺服器位於兩道防火牆之間的<b>屏蔽子網路</b>。防火牆 A 讓 ${esc(PK0.name)}（${M.pkText(PK0.p)}）通過。它拒絕 ${esc(PK1.name)}。而且如果網頁伺服器日後被入侵，防火牆 B 仍然會拒絕 ${esc(PK2.name)}。</p>
      <p>本章是 AP 網路安全的第 3 單元，<b>保護網路</b>（約 26 堂課）：常見的網路攻擊及其風險（3.1）、管理控制與無線安全（3.2）、分段（3.3）、防火牆及其規則（3.4），以及用自動化工具與日誌檔案偵測網路攻擊（3.5）。</p>
      <p>考試依技能而非單元配分：分析風險、降低風險與偵測攻擊，各占 25–40%。這三項在這裡都會出現：判斷網路漏洞的風險、設定防火牆，以及在日誌中找出攻擊。</p>`,
    cam: { target: [ST.net, 1.0, 0.4], az: -4, el: 34, dist: 60 }, lit: 'dmz', look: {}, scene: 'net',
    fig: "兩道防火牆之間的屏蔽子網路",
  },
  {
    kicker: '3.1', title: "ARP 污染", sub: "區域網路上的路徑中攻擊",
    body: `
      <p class="lede">預設閘道器使用<b>位址解析協定（ARP）</b>建立一張表，將每個 IP 位址與一個 MAC 位址配對。訊框會送往表中所指的那個 MAC。</p>
      <p>在 <b>ARP 污染</b>攻擊中，攻擊者向預設閘道器發送偽造的 ARP 封包。它們把目標的 IP 位址連結到攻擊者的 MAC 位址，使攻擊者的裝置收到原本要給目標的流量。像這樣偽造 MAC 位址稱為 <b>MAC 欺騙</b>。</p>
      ${pre(["IP 位址          MAC 位址", `${A.gw.ip.padEnd(15)} ${A.gw.mac}`, `${A.target.ip.padEnd(15)} ${A.attacker.mac}`, `${A.attacker.ip.padEnd(15)} ${A.attacker.mac}`], { r: [2, 3] })}
      <p>圖中（假設），${A.forged} 個偽造的回覆宣稱「${A.target.ip} is-at ${A.attacker.mac}」。閘道器中筆電那一列現在存的是攻擊者的 MAC，所以要給 ${A.target.ip} 的訊框繞道經過攻擊者，攻擊者留下一份副本再把它們送出去。</p>
      <p>這是一種<b>路徑中攻擊</b>（中間人攻擊）：攻擊者坐在雙方之間的資料串流中，擷取雙方的資料，並在送出之前複製或改動。雙方都以為自己在直接與對方通訊。</p>
      <p>破綻就在表裡：<b>兩個 IP 位址配對到同一個 MAC</b>。</p>`,
    cam: { target: [ST.arp, 1.4, 0], az: -4, el: 22, dist: 50 }, lit: 'arpattacker', look: {}, scene: 'arp',
    fig: "偽造的回覆改寫了 ARP 表",
  },
  {
    kicker: '3.1', title: "MAC 氾濫", sub: "迫使交換器廣播",
    body: `
      <p class="lede">交換器會學習哪個 MAC 位址位於哪個連接埠，並讓每個訊框只從一個連接埠送出。它的 MAC 位址表大小是固定的。</p>
      <p>在 <b>MAC 泛洪</b>攻擊中，攻擊者向交換器送出大量乙太網路訊框，每個訊框都來自不同的 MAC 位址。圖中（假設），表中可容納 ${F.cap} 個位址。連接埠 ${F.port} 上的攻擊者從虛構的位址送出 ${F.fakes} 個訊框，把真正的項目擠了出去（${F.cap} 列中有 ${full.rows.filter(r => r.fake).length} 列是假的）。</p>
      <p>交換器不再知道 PC 3 在哪裡。當 PC 1 向 PC 3 送出訊框時，交換器退回到廣播模式：訊框從<b>每一個</b>連接埠送出，攻擊者也拿到一份副本。</p>
      <p>一旦訊框被廣播，攻擊者就能蒐集所有訊框，這可能洩漏敏感資訊。這就是<b>竊聽</b>（或<b>嗅探</b>）：擷取傳輸中的資料，並記錄與複製。</p>
      <p>除非在交換器上啟用了<b>連接埠安全</b>（3.3），否則實際接上開放資料連接埠的攻擊者可以這麼做、發動 DoS 攻擊，或欺騙 MAC 位址。</p>`,
    cam: { target: [ST.flood, 1.8, 0], az: -6, el: 20, dist: 48 }, lit: 'flooder', look: { ps: 0 }, scene: 'flood',
    fig: "被假位址灌滿的 MAC 表",
  },
  {
    kicker: '3.1', title: "DNS 污染", sub: "被植入的記錄，一個假的登入頁面",
    body: `
      <p class="lede">瀏覽器向 DNS 伺服器詢問某個名稱的 IP 位址。伺服器上存的是什麼記錄，瀏覽器就會前往那裡。</p>
      <p>在 <b>DNS 污染</b>攻擊中，攻擊者假冒權威名稱伺服器（NS），把假的 DNS 記錄植入 DNS 伺服器。詢問該名稱的瀏覽器會被導向一個為了竊取憑證而建的惡意網站。</p>
      ${pre([`之前：  ${D.name}  A  ${D.real}`, `之後：  ${D.name}  A  ${D.fake}`], { r: [1] })}
      <p>圖中（假設），第一次造訪抵達 ${D.real} 的真正網站。接著攻擊者植入一筆記錄，把 ${D.name} 指向 ${D.fake}。下一次查詢就回傳假位址，使用者於是在一個仿冒的頁面中輸入使用者名稱與密碼。</p>
      <p>這就是<b>憑證蒐集</b>：攻擊者架設一個看起來像真網站的假登入網站，使用者輸入真正的憑證，攻擊者便擷取並使用它們。</p>
      <p>DNS 污染很難偵測。其中一個跡象出現在真網站這一側：組織網站的流量突然、而且無法以其他原因解釋地<b>下降</b>，就表示應該檢查它的 DNS 記錄。</p>`,
    cam: { target: [ST.dns - 0.5, 1.4, 0], az: -4, el: 24, dist: 56 }, lit: 'fakesite', look: {}, scene: 'dns',
    fig: "被植入的 DNS 記錄",
  },
  {
    kicker: '3.1', title: "Smurf 攻擊與阻斷服務", sub: "一個請求，每台裝置都回覆",
    body: `
      <p class="lede"><b>阻斷服務（DoS）</b>攻擊使授權使用者無法使用某個系統或資源。<b>Smurf 攻擊</b>試圖用網際網路控制訊息協定（ICMP）請求來做到這一點。</p>
      <p>攻擊者送出 ICMP 請求，以<b>受害者</b>的位址作為來源，目的地是網路的<b>廣播位址</b>。閘道器把每個請求傳給網路上的每台裝置，而每台裝置都向受害者回覆。</p>
      ${pre([`ICMP echo-request  src ${Sm.victim}  dst ${Sm.bcast}`, `ICMP echo-request  src ${Sm.victim}  dst ${Sm.bcast}`, `ICMP echo-request  src ${Sm.victim}  dst ${Sm.bcast}`], { r: [0, 1, 2] })}
      <p>圖中（假設），網路 ${Sm.net} 有 ${Sm.hosts} 台裝置。攻擊者的每個請求（共 ${Sm.sent} 個）都變成 ${Sm.hosts} 個回覆，所以受害者收到 ${Sm.sent} × ${Sm.hosts} = ${M.SMURF_REPLIES}。在擁有數百台裝置的真實網路上，這股洪流可能阻擋正常的訊息。</p>
      <p>當多台裝置同時攻擊同一個目標時，就是<b>分散式阻斷服務（DDoS）</b>攻擊。</p>`,
    cam: { target: [ST.smurf + 0.6, 1.0, 0], az: -4, el: 30, dist: 60 }, lit: 'smurfadv', look: {}, scene: 'smurf',
    fig: "Smurf 攻擊向外擴散",
  },
  {
    kicker: '3.1', title: "攻擊者如何闖入", sub: "防火牆、連接埠、訊號與橫向移動",
    body: `
      <p class="lede">每個網路漏洞都能讓攻擊者竊取、中斷或破壞網路通訊。</p>
      <p><b>缺少或設定不當的防火牆</b>：攻擊者可以送入惡意流量來淹沒網路（DoS）、繪製其內部結構，或偽冒合法裝置。</p>
      <p><b>橫向移動</b>：已入侵一台裝置的攻擊者，常利用該存取權去入侵區域網路（LAN）上的其他裝置。</p>
      <p><b>開放的資料連接埠</b>：除非啟用了連接埠安全，否則接上交換器連接埠就能存取 LAN。攻擊者也可以把無線存取點接到開放的連接埠上，形成<b>非法存取點</b>：直接的無線存取 LAN，也許從建築物外就能進行，繞過所有防火牆。</p>
      <p><b>離開建築物的訊號</b>：圖中（假設），存取點的涵蓋範圍約 ${W.reach} m，而 ${M.WIFI_DOUT.toFixed(1)} m 外的外人能聽到它的信標訊框（SSID ${c(W.ssid)}，${W.enc}）。攻擊者可從那裡了解網路，並嘗試竊聽與密碼學攻擊，包括試圖破解無線加密。</p>
      <p><b>不驗證裝置和使用者的網路</b>，讓攻擊者更容易加入並從內部發動攻擊。</p>`,
    cam: { target: [ST.wifi + 1, 0.6, 0], az: -8, el: 48, dist: 52 }, lit: 'outsider', look: { secure: 0 }, scene: 'wifi',
    fig: "訊號洩漏到外面，以及一個非法存取點",
  },
  {
    kicker: '3.1', title: "網路漏洞帶來的風險", sub: "高、中、低",
    body: `
      <p class="lede">網路漏洞可能讓攻擊者攔截並更改傳輸中的資料、發動 DoS 攻擊，或橫向移動到更敏感或更關鍵的系統：這是對機密性、完整性與可用性的風險。</p>
      <p>風險結合了漏洞被利用的可能性，以及其影響的嚴重程度。利用網路漏洞通常需要進階的技術能力與知識，這會降低可能性。CED 的三個範例：</p>
      ${tbl(['risk', 'example', 'why'], M.RISKS.map(([lvl, ex, , , why]) => [lvl, ex, why]))}
      <p><b>高</b>風險讓攻擊者能輕易透過擷取流量、偽冒合法裝置或發動 DoS 攻擊造成重大影響。<b>中</b>風險可能讓攻擊者得知網路上系統或裝置的資訊。<b>低</b>風險難以利用，而且造成的負面影響可能極小。</p>
      <p><b>自動化漏洞掃描器</b>會檢查網路、裝置和應用程式有無已知漏洞並產生報告，通常附有每個漏洞的嚴重程度與緩解建議。</p>`,
    cam: { target: [ST.risk, 1.8, 0], az: -4, el: 16, dist: 44 }, lit: 'riskhigh', look: {}, scene: 'risk',
    fig: "三個網路漏洞，依序排名",
  },
  {
    kicker: '3.2', title: "管理控制", sub: "路由器、交換器、VPN 與無線政策",
    body: `
      <p class="lede">安全政策為某類網路設備設定<b>最低設定標準</b>。這些都是管理控制。</p>
      ${tbl(['policy', "可能包括"], [
        ["路由器安全", "禁止本機使用者帳號（登入須透過核准的驗證伺服器）；停用不必要的服務，例如 Telnet；要求有防火牆（可能是獨立的裝置）"],
        ["交換器安全", "禁止本機使用者帳號；要求連接埠安全；使用 MAC 過濾"],
        ['VPN', "哪些角色可以使用 VPN 連到內部網路；驗證要求（公開/私密金鑰系統或 MFA）；禁止分割通道"],
        ["無線安全", "透過可延伸驗證協定（EAP）向核准的伺服器驗證；以 AES 並依最低金鑰長度加密所有無線流量；停用信標訊框"],
      ])}
      <p><b>虛擬私人網路（VPN）</b>透過加密通道，將遠端員工的流量送到組織。使用<b>分割通道</b>（雙通道）時，筆電的部分流量會直接走到通道外的網際網路，就像圖中循環後半段那樣；VPN 政策禁止這麼做。</p>`,
    cam: { target: [ST.vpn, 1.6, 0], az: -4, el: 26, dist: 56 }, lit: 'tunnel', look: {}, scene: 'vpn',
    fig: "一個 VPN 通道與一個分割通道",
  },
  {
    kicker: '3.2', title: "無線安全", sub: "設定存取點",
    body: `
      <p class="lede">同一棟建築物，存取點已設定好。下面的每項設定都是 CED 列出的。</p>
      <p><b>停用信標訊框。</b>關閉信標廣播，攻擊者就更難找到網路並得知它的基本特性。</p>
      <p><b>控制方向與訊號強度</b>，讓訊號不會延伸到它原本要涵蓋的空間之外。圖中涵蓋範圍從 ${W.reach} m 降到 ${W.cut} m，落在最近的牆（距離 ${M.WIFI_WALL} m）內，在 ${M.WIFI_DOUT.toFixed(1)} m 外的外人就聽不到了。</p>
      <p><b>啟用強加密</b>，讓被攔截的無線訊框無法被讀取。WEP、WPS 和最初的 WPA 都有已知漏洞，是不安全的；<b>WPA3</b> 是目前最強的。圖中從 ${W.enc} 換到 ${W.strong}。</p>
      <p><b>啟用 MAC 過濾</b>，讓未經授權的裝置無法進入網路，並<b>要求使用者在加入時進行驗證</b>。</p>`,
    cam: { target: [ST.wifi + 1, 0.6, 0], az: -8, el: 48, dist: 52 }, lit: 'wap', look: { secure: 1 }, scene: 'wifi',
    fig: "訊號被限制在內部",
  },
  {
    kicker: '3.3', title: "網路分段", sub: "子網路、VLAN 與屏蔽子網路",
    body: `
      <p class="lede"><b>網路分段</b>將網路劃分為較小、彼此隔離的區段或子網路（<b>subnets</b>）。</p>
      <p>圖中，裝置 1 上的惡意軟體一次擴散到一台裝置。在扁平網路上，它能傳到全部 ${M.SEG.n} 台。分成 ${M.SUBNETS.join(' and ')} 之後，它只會傳到自己子網路內的 ${M.exposed(true)} 台。劃分網路可隔離流量，所以對某個子網路的攻擊無法傳到另一個子網路的裝置，而入侵也會暴露較少的裝置。</p>
      <p>三種技術：</p>
      <p><b>子網路劃分（Subnetting）</b>依 IP 定址建立子網路。</p>
      <p><b>VLAN</b>：交換器可以在邏輯上分隔那些實體連在同一批中央交換器上的裝置。</p>
      <p><b>屏蔽子網路</b>（非軍事區，DMZ）是用防火牆區域與規則建立的，位於網際網路等公共網路與內部網路之間。它通常是安全等級較低的區域，存放組織對外的資源，例如本章第一張圖中的網頁伺服器。</p>
      <p>不同區段可以套用不同的政策與控制措施：較高安全等級的區域與較低安全等級的區域。</p>`,
    cam: { target: [ST.seg + 1, 0.6, 0], az: -4, el: 46, dist: 66 }, lit: 'segmented', look: {}, scene: 'seg',
    fig: "扁平網路與分段網路中的入侵",
  },
  {
    kicker: '3.3', title: "連接埠安全", sub: "限制每個交換器連接埠的位址數量",
    body: `
      <p class="lede">交換器上的連接埠安全，透過限制可指派給單一交換器連接埠的位址數量，來防止 MAC 泛洪。</p>
      <p>同一台交換器，同樣是 3.1 中的 ${F.fakes} 個假訊框，不過現在連接埠安全設為每個連接埠 ${F.maxPerPort} 個位址。連接埠 ${F.port} 學到 ${F.maxPerPort} 之後就關閉；其餘的都被丟棄。</p>
      ${tbl(['', "已使用的列", "假的列", "還認得 PC 3 嗎？"], [
        ["沒有連接埠安全", `${full.rows.length} of ${F.cap}`, full.rows.filter(r => r.fake).length, full.rows.some(r => r.nm === 'PC 3') ? 'yes' : "不認得：訊框被灌向所有連接埠"],
        [`連接埠安全（每個連接埠 ${F.maxPerPort} 個）`, `${safe.rows.length} of ${F.cap}`, safe.rows.filter(r => r.fake).length, safe.rows.some(r => r.nm === 'PC 3') ? "認得：送到單一連接埠" : 'no'],
      ])}
      <p>表永遠不會被填滿，所以 PC 1 要給 PC 3 的訊框只會送到 PC 3 的連接埠。交換器安全政策（3.2）可以要求每台交換器都啟用連接埠安全。</p>`,
    cam: { target: [ST.flood, 1.8, 0], az: -6, el: 20, dist: 48 }, lit: 'switch', look: { ps: 1 }, scene: 'flood',
    fig: "連接埠安全關閉了泛洪的連接埠",
  },
  {
    kicker: '3.4', title: "防火牆的種類", sub: "無狀態、有狀態、新世代",
    body: `
      <p class="lede"><b>防火牆</b>允許或拒絕進出網路的網路流量。它是軟體，可架設在獨立的裝置上，或內建於路由器等其他裝置。</p>
      <p><b>無狀態</b>防火牆依封包標頭中的內容過濾：IP 位址、連接埠與協定。</p>
      <p><b>有狀態</b>防火牆（動態封包過濾）還會追蹤通過它的<b>連線狀態</b>，所以能依與連線相關的規則過濾：對進出的內容有更多控制。</p>
      <p><b>新世代防火牆（NGFW）</b>兩者兼具，並加上進階功能：入侵防禦、深度封包檢測，以及依應用程式類型過濾。</p>
      ${tbl(["封包（假設）", ...M.FW_TYPES.map(t => t[0])], M.FW_PKS.map(p => [esc(p.name), ...M.FW_TYPES.map((_, i) => (M.fwPass(i, p) ? 'passes' : "<b>已丟棄</b>"))]))}
      <p>圖中每個封包的標頭都是規則所允許的。只有有狀態防火牆和 NGFW 發現那個偽造的回覆不屬於任何連線，也只有 NGFW 會檢視被允許的工作階段內部。</p>`,
    cam: { target: [ST.fw + 0.4, 0.8, 0], az: -4, el: 34, dist: 52 }, lit: 'ngfw', look: {}, scene: 'fw',
    fig: "三道防火牆，三個封包",
  },
  {
    kicker: '3.4', title: "存取控制清單", sub: "依序檢查；第一個符合的決定結果",
    body: `
      <p class="lede">網路管理員撰寫<b>存取控制清單（ACL）</b>：防火牆用來允許或拒絕傳入與傳出流量的規則。</p>
      <p>典型的規則會指明<b>方向</b>（傳入或傳出）、<b>條件</b>（IP 位址、邏輯連接埠、服務或應用程式）與<b>動作</b>（允許或拒絕）。規則是<b>依序檢查</b>，第一條符合的規則就會被執行。</p>
      ${pre(rules(M.ACL))}
      ${tbl(["傳入的封包", "第一個符合的", 'result'], M.ACL_PK.map((p, i) => [M.pkText(p), `rule ${M.ACL_HIT[i] + 1}`, M.ACL[M.ACL_HIT[i]].act]))}
      <p>${M.ACL_PK[1].from} 想使用連接埠 443，規則 2 允許，但規則 1 先符合：它整個 ${M.ACL[0].from} 區塊都被拒絕。最後一條規則拒絕任何先前規則沒有允許的流量。</p>`,
    cam: { target: [ST.acl, 2.0, 0], az: -4, el: 16, dist: 50 }, lit: 'acltable', look: {}, scene: 'acl',
    fig: "由上往下閱讀的 ACL",
  },
  {
    kicker: '3.4', title: "規則順序", sub: "同樣的規則，不同的結果",
    body: `
      <p class="lede">規則是依序套用的，所以改變一組規則的順序，就可能改變哪些流量被允許或被拒絕。</p>
      <p>CED 的範例允許 SSH，並拒絕其他傳入的 TCP：</p>
      ${pre(rules(M.ORDER[0]))}
      <p>順序反過來，拒絕規則會先符合，並封鎖<b>所有</b>傳入的 TCP，包括 SSH：</p>
      ${pre(rules(M.ORDER[1]))}
      ${tbl(['packet', "CED 的順序", 'reversed'], M.ORDER_PK.map(p => [M.pkText(p), M.decide(M.ORDER[0], p), M.decide(M.ORDER[1], p)]))}
      <p>由此得出的經驗法則：把特定的例外放在它們所例外的寬泛規則之上，並且每次新增規則時，都要考慮過濾優先順序的先後。</p>`,
    cam: { target: [ST.order + 0.4, 2.2, 0], az: -4, el: 16, dist: 62 }, lit: 'order2', look: {}, scene: 'order',
    fig: "兩條規則，兩種順序",
  },
  {
    kicker: '3.4', title: "放置與設定防火牆", sub: "每個區段、每個入口都有一道防火牆",
    body: `
      <p class="lede">網路的每個區段都應該有一道防火牆來控制進出該區段的資料，內部網路與公共網際網路之間的每個入口與出口也一樣。</p>
      <p>各區段可能需要不同的安全防護，取決於其中的資料與服務，所以每道防火牆的安全等級都是獨立設定的。需求說明哪些流量、來自哪些來源或前往哪些目的地，會被允許或拒絕；規則再依來源或目的連接埠或 IP 位址、服務、協定或應用程式來過濾。</p>
      <p><b>防火牆 A</b>（假設的需求：外部人員可透過 HTTPS 連到網頁伺服器，其他一概不行）：</p>
      ${pre(rules(M.FW_A))}
      <p><b>防火牆 B</b>（只有內部網路 ${N.lan} 上的裝置可以連到檔案伺服器 ${N.file}）：</p>
      ${pre(rules(M.FW_B))}
      ${tbl(['packet', "決定者", 'result'], M.NET_PK.map(k => [esc(k.name), `防火牆 ${k.fw}，規則 ${k.rule + 1}`, k.verdict]))}
      <p>CED 自己的範例也是同樣的讀法：「Allow inbound TCP port 22 from ALL」允許任何地方的 SSH 進入；「Deny inbound TCP port 80 from 192.168.1.0/24」封鎖從 192.168.1.0 到 192.168.1.255 的網頁流量。</p>`,
    cam: { target: [ST.net, 1.0, 0.4], az: -4, el: 46, dist: 62 }, lit: 'fwB', look: {}, scene: 'net',
    fig: "兩道防火牆，各自獨立設定",
  },
  {
    kicker: '3.5', title: "自動化偵測工具", sub: "NIDS、NIPS 與 SIEM",
    body: `
      <p class="lede">自動化偵測工具分析從網路及其裝置（交換器與路由器、伺服器、防火牆、使用者電腦）蒐集的資料，這些資料通常彙整在<b>日誌檔</b>中。</p>
      <p><b>網路入侵偵測系統（NIDS）</b>分析這些資料，以判斷網路上是否正發生惡意活動。偵測到攻擊時，它會<b>產生警報</b>。圖中，NIDS 監看流量的副本：惡意封包觸發了警報，但仍然抵達伺服器。</p>
      <p><b>網路入侵防禦系統（NIPS）</b>做同樣的分析，並且還能<b>緩解或中止</b>攻擊：關閉連接埠、封鎖特定的 IP 或 MAC 位址，或拒絕特定的協定。圖中它位於流量路徑上，並擋下了封包。</p>
      <p><b>資安資訊與事件管理（SIEM）</b>系統從許多來源（防火牆、NIDS/NIPS、裝置日誌、應用程式日誌）蒐集並分析資料，找出可能表示攻擊的模式，並發出警報。資安分析師調查每則警報，判斷它是否為真正的威脅，然後依標準作業程序來解決或升級處理。</p>`,
    cam: { target: [ST.ids + 0.8, 0.8, 0], az: -4, el: 34, dist: 62 }, lit: 'nips', look: {}, scene: 'ids',
    fig: "NIDS 發出警報，NIPS 進行阻擋",
  },
  {
    kicker: '3.5', title: "威脅偵測中的 AI", sub: "一個可能性，與一個門檻",
    body: `
      <p class="lede">電腦會記錄使用者的每個動作，而防火牆、IDS、IPS 和其他感測器則記錄經過它們的所有流量。一個中型組織每天會記錄數百萬、甚至數千萬個資料點：超過任何人類團隊所能分析的量。</p>
      <p>威脅偵測團隊建立 AI 演算法，分析大量資料，並把模式分類為惡意或正常。這些模型是<b>機率性</b>的：它們回報一個百分比，也就是某件事屬於惡意的可能性。</p>
      <p>每個組織自行設定觸發警報的可能性<b>門檻</b>。圖中（假設：${M.AI.benign.length + M.AI.bad.length} 筆事件，其中 ${M.AI.bad.length} 筆是攻擊），門檻從 ${M.AI.lo}% 掃動到 ${M.AI.hi}%：</p>
      ${tbl(['threshold', 'alerts', "誤報", "漏掉的攻擊"], ai.map(([th, k]) => [`${th}%`, k.alerts, k.falseAlerts, k.missed]))}
      <p>設得<b>太高</b>，真正的攻擊就會沒被發現。設得<b>太低</b>，資安團隊就會被誤報淹沒。</p>`,
    cam: { target: [ST.ai + 0.4, 1.9, 0], az: -2, el: 8, dist: 46 }, lit: 'threshold', look: {}, scene: 'ai',
    fig: "分數對上一個可掃動的門檻",
  },
  {
    kicker: '3.5', title: "簽章型、異常型或混合型", sub: "選擇偵測方法並權衡其影響",
    body: `
      <p class="lede"><b>簽章型</b>偵測將資料與已知入侵指標（IoC）的資料庫比對，這些指標稱為<b>簽章</b>。<b>異常型</b>偵測則將資料與在未遭入侵系統上記錄的<b>基準線</b>比對，並對超出容許範圍的資料類型或數量發出警報。</p>
      <p>圖中，簽章檢查器抓到了已知的攻擊（${M.SIG.pks[1][0]} 在它的資料庫中），卻漏掉了新型攻擊：它還沒有簽章。異常圖（假設，基準線 ±${M.ANOM.tol * 100}%）標記了第 ${list(out.map(([i]) => i + 1))} 小時，在 ${list(out.map(([, v]) => v))}，而基準線是 ${list(out.map(([i]) => M.ANOM.base[i]))}。</p>
      <p>依 CED 的準則選擇方法：</p>
      ${tbl(['criterion', "指向"], [
        ["大量流量", "簽章型：較有效率，執行較快"],
        ["一致的流量模式", "異常型：它依賴這些模式"],
        ["敏感或關鍵的資料或服務", "混合型：兩種方法並用"],
        ["可能出現新型攻擊", "異常型（簽章無法偵測新的攻擊），當混合型成本太高時"],
      ])}
      <p>權衡影響：<b>速度</b>，簽章型較快，所以回應也較快。<b>成本</b>：異常型需要較昂貴的硬體，混合型最貴。<b>誤報（false positive）</b>：簽章型幾乎沒有；異常型和混合型較多，這會浪費時間，並導致<b>警報疲勞</b>，也就是回應人員在調查前就假定警報是假的。<b>漏報（false negative）</b>：簽章型系統比較容易被繞過，而漏掉一次攻擊可能導致損失、傷害、中斷或破壞。簽章資料庫必須隨時更新最新的 IoC。</p>`,
    cam: { target: [ST.sig - 0.5, 2.0, 0], az: -2, el: 14, dist: 66 }, lit: 'sigdb', look: {}, scene: 'sig',
    fig: "已知的攻擊被抓到，新型的被漏掉",
  },
  {
    kicker: '3.5', title: "日誌中的指標", sub: "每種網路攻擊留下的痕跡",
    body: `
      <p class="lede">網路 IoC 出現在網路流量中，通常在封包擷取檔裡：在來源與目的 IP 位址、連接埠與協定中。</p>
      ${pre(M.LOG.map(([t, l], i) => `${String(i + 1).padStart(2)}  ${t}  ${l}`), { r: M.IOC.flatMap(([ls]) => ls) })}
      ${tbl(['lines', 'indicator'], M.IOC.map(([ls, what]) => [ls.map(i => i + 1).join(', '), esc(what)]))}
      <p>CED 列出的網路 IoC：與已知惡意 IP 位址的連線；<b>未經授權的網路掃描</b>（第 ${M.IOC[0][0].map(i => i + 1).join(', ')} 行：來自同一個來源、在幾秒內掃過連接埠 ${M.SCAN_PORTS.join(', ')}）；流量異常的暴增或變慢；以及<b>連接埠與應用程式不符的流量</b>。</p>
      ${tbl(['attack', "如何偵測"], [
        ["邪惡雙子", "定期掃描看起來可疑或與本地合法 SSID 相似的 SSID；用訊號三角定位找出並停用該存取點"],
        ['jamming', "同一個實體空間內沒有任何無線裝置能連線；掃描無線頻段中的電磁（EM）雜訊"],
        ["ARP 污染", "異常的 ARP 訊息，尤其是重複的 MAC 位址；檢查預設閘道器的 ARP 表"],
        ["MAC 氾濫", "突然湧現大量帶有不同 MAC 位址的乙太網路訊框；檢查交換器的 MAC 表"],
        ["DNS 污染", "難以偵測；網站流量突然且無法解釋地下降，就表示要檢查 DNS 記錄"],
        ['smurf', "傳到廣播位址的 ICMP 請求突然增加"],
      ])}`,
    cam: { target: [ST.log - 0.6, 2.4, 0], az: -2, el: 6, dist: 56 }, lit: 'netlog', look: {}, scene: 'log',
    fig: "逐項指標的網路日誌",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  inet: { text: "公共網際網路：顧客與攻擊者都在這裡（假設的位址）。", facts: () => [['customer', N.customer], ['adversary', N.attacker]] },
  fwA: { text: "防火牆 A，位於網際網路與屏蔽子網路之間：只有送往網頁伺服器的 HTTPS 能進來。", facts: () => rules(M.FW_A).map((r, i) => [`rule ${i + 1}`, esc(r.replace(/^Rule \d+: /, ''))]) },
  dmz: { text: "屏蔽子網路（DMZ）：在防火牆之後，但仍可從外部連到。它存放對外的網頁伺服器，與內部網路分開。", facts: () => [["網頁伺服器", N.web], ['zone', "較低安全等級"]] },
  fwB: { text: "防火牆 B，位於 LAN 之前：更嚴格。從 LAN 外發起的任何流量都到不了檔案伺服器，即使來自屏蔽子網路也一樣。", facts: () => rules(M.FW_B).map((r, i) => [`rule ${i + 1}`, esc(r.replace(/^Rule \d+: /, ''))]) },
  lan: { text: "內部 LAN：員工電腦，以及存放敏感紀錄的檔案伺服器。", facts: () => [['network', N.lan], ["檔案伺服器", N.file]] },
  netpk: { text: "每個封包會被它遇到的每道防火牆檢查；第一條符合的規則決定結果。", facts: s => { const k = M.NET_PK[M.netAt(at(s, 'net')).k]; return [['packet', esc(k.name)], ['result', `防火牆 ${k.fw} 的 ${k.verdict}，規則 ${k.rule + 1}`]]; } },
  gateway: { text: "預設閘道器及其 ARP 表：每個 IP 位址都與一個 MAC 位址配對。", facts: s => [["筆電那一列", M.arpMac(at(s, 'arp'))]] },
  arplan: { text: "LAN：一台交換器連接著閘道器、筆電與攻擊者的裝置。", facts: () => [['laptop', `${A.target.ip} · ${A.target.mac}`]] },
  arpattacker: { text: "攻擊者送出偽造的 ARP 回覆，把筆電的 IP 連結到自己的 MAC（MAC 欺騙），然後複製訊框再送出去：這是路徑中攻擊。", facts: s => [['adversary', `${A.attacker.ip} · ${A.attacker.mac}`], ["保留的副本", M.arpCopied(at(s, 'arp'))]] },
  arpframes: { text: "給筆電的訊框。每個訊框離開時，會送往閘道器表中所指的那個 MAC。", facts: s => [["表中記載", M.arpMac(at(s, 'arp'))]] },
  switch: { text: `交換器及其 MAC 位址表（本圖中有 ${F.cap} 列）。啟用連接埠安全後，每個連接埠最多學習 ${F.maxPerPort} 個位址，然後關閉。`, facts: s => { const t = M.macTable(at(s, 'flood'), false); return [["已使用的列", `${t.rows.length} of ${F.cap}`], ["假的列", t.rows.filter(r => r.fake).length]]; } },
  floodpcs: { text: "三個合法的裝置，各接在自己的連接埠。", facts: () => F.legit.map(([nm, mac, p]) => [`${nm} · 連接埠 ${p}`, mac]) },
  flooder: { text: `連接埠 ${F.port} 上的攻擊者：一個接一個訊框，每個都來自不同的虛構 MAC 位址。`, facts: s => [["已送出的假訊框", M.macTable(at(s, 'flood'), false).sent]] },
  floodframe: { text: "PC 1 要給 PC 3 的訊框：如果交換器知道 PC 3 在哪裡，就送到一個連接埠；不知道就從每個連接埠送出。", facts: () => [["沒有連接埠安全", 'broadcast'], ["有連接埠安全", "只送給 PC 3"]] },
  browser: { text: "使用者的筆電向 DNS 伺服器詢問該名稱的位址，然後前往回傳的任何位址。", facts: () => [['name', D.name]] },
  resolver: { text: "DNS 伺服器依其快取的記錄回答。", facts: s => [['record', M.dnsAt(at(s, 'dns')).poisoned ? D.fake : D.real]] },
  realsite: { text: "真正的網站。污染之後，它的流量下降：這是該檢查 DNS 記錄的跡象。", facts: () => [['address', D.real]] },
  fakesite: { text: "仿冒的網站：一個假登入頁面，擷取使用者輸入的憑證（憑證蒐集）。", facts: () => [['address', D.fake]] },
  dnsadv: { text: "攻擊者假冒權威名稱伺服器，並植入一筆假記錄。", facts: () => [['planted', `${D.name} → ${D.fake}`]] },
  smurfadv: { text: "攻擊者向廣播位址送出 ICMP 請求，並以受害者的位址作為來源。", facts: () => [['requests', Sm.sent], ['to', Sm.bcast]] },
  smurfgw: { text: "閘道器把每個傳往廣播位址的請求，傳給網路上的每台裝置。", facts: () => [['devices', Sm.hosts]] },
  smurflan: { text: "每台裝置都回應這個請求，送往請求來源的位址：也就是受害者的位址。", facts: () => [['network', Sm.net]] },
  victim: { text: "受害者收到從未要求過的回覆，多到足以阻擋正常的訊息：這是阻斷服務。", facts: s => [['replies', `${M.smurfAt(at(s, 'smurf')).replies} of ${M.SMURF_REPLIES}`]] },
  building: { text: "無線網路原本要涵蓋的實體空間。", facts: () => [["距離存取點最近的牆", `${M.WIFI_WALL} m`]] },
  wap: { text: "無線存取點。已設定：關閉信標訊框、調低功率、WPA3、MAC 過濾與驗證。", facts: () => [["調整前的涵蓋範圍", `${W.reach} m`], ["調整後的涵蓋範圍", `${W.cut} m`]] },
  outsider: { text: "建築物外的攻擊者，接收信標訊框：SSID 與加密協定。", facts: () => [['distance', `${M.WIFI_DOUT.toFixed(1)} m`], ["聽得到，調整前", M.hearsOutside(false) ? 'yes' : 'no'], ["聽得到，調整後", M.hearsOutside(true) ? 'yes' : 'no']] },
  rogue: { text: "接在開放網路連接埠上的非法存取點：繞過防火牆、通往 LAN 的無線存取。", facts: () => [['defense', "連接埠安全、MAC 過濾"]] },
  riskhigh: { text: M.RISKS[0][1] + '.', facts: () => [['risk', 'high'], ['why', M.RISKS[0][4]]] },
  riskmod: { text: M.RISKS[1][1] + '.', facts: () => [['risk', 'moderate'], ['why', M.RISKS[1][4]]] },
  risklow: { text: M.RISKS[2][1] + '.', facts: () => [['risk', 'low'], ['why', M.RISKS[2][4]]] },
  remote: { text: "遠端員工的筆電，位於組織無法控制的網路上。", facts: () => [['authentication', "MFA 或金鑰對"]] },
  vinet: { text: "筆電與辦公室之間的公共網際網路。", facts: () => [["通道外的流量", 'unprotected']] },
  tunnel: { text: "VPN 通道：筆電的流量經過加密，送往辦公室的 VPN 閘道器。", facts: () => [['gateway', M.VPN.office]] },
  office: { text: "辦公室網路，只能透過 VPN 閘道器連入。", facts: () => [['gateway', M.VPN.office]] },
  splitsite: { text: "一個公開網站。使用分割通道時，筆電在通道外直接連到它。", facts: s => [["分割通道", M.vpnAt(at(s, 'vpn')).split > 0.5 ? "開啟（被禁止）" : 'off']] },
  vpnpolicy: { text: "VPN 政策：誰可以使用 VPN、如何驗證，以及禁止分割通道。", facts: () => [['kind', "管理控制"]] },
  flat: { text: "一個扁平網路：每台裝置都可以從任何其他裝置連到。", facts: s => [['infected', `${M.infectedAt(at(s, 'seg'), false)} of ${M.SEG.n}`]] },
  segmented: { text: "同樣的裝置分在兩個子網路，中間隔著一道防火牆：入侵只停留在其中一個。", facts: s => [['infected', `${M.infectedAt(at(s, 'seg'), true)} of ${M.SEG.n}`], ['subnets', M.SUBNETS.join(', ')]] },
  fwpk: { text: "同一個封包送到全部三道防火牆。", facts: s => { const p = M.FW_PKS[M.fwAt(at(s, 'fw')).k]; return [['packet', esc(p.name)], ["標頭被允許", p.header ? 'yes' : 'no'], ["屬於某個連線", p.state ? 'yes' : 'no'], ["內容乾淨", p.clean ? 'yes' : 'no']]; } },
  stateless: { text: "無狀態防火牆：依封包標頭（IP 位址、連接埠、協定）過濾。", facts: () => [["檢視", M.FW_TYPES[0][1]]] },
  stateful: { text: "有狀態防火牆（動態封包過濾）：還會追蹤每個連線的狀態。", facts: () => [["檢視", M.FW_TYPES[1][1]]] },
  ngfw: { text: "新世代防火牆：無狀態與有狀態過濾，加上入侵防禦、深度封包檢測與依應用程式過濾。", facts: () => [["檢視", M.FW_TYPES[2][1]]] },
  acltable: { text: "從頂端檢查的 ACL。第一條符合的規則被執行；最後一條規則拒絕其餘所有。", facts: s => { const a = M.aclAt(at(s, 'acl')); return [['packet', M.pkText(M.ACL_PK[a.k])], ["第一個符合的", `規則 ${a.hit + 1}:${M.ACL[a.hit].act}`]]; } },
  aclwall: { text: "網頁伺服器前面的防火牆。", facts: () => [['rules', M.ACL.length]] },
  aclpk: { text: "傳入的封包，一次一個。", facts: s => [['packet', M.pkText(M.ACL_PK[M.aclAt(at(s, 'acl')).k])]] },
  order1: { text: "CED 的順序：允許 SSH，然後拒絕其他傳入的 TCP。", facts: () => M.ORDER_PK.map(p => [M.pkText(p), M.decide(M.ORDER[0], p)]) },
  order2: { text: "反過來：拒絕規則先符合每個 TCP 封包，包括 SSH。", facts: () => M.ORDER_PK.map(p => [M.pkText(p), M.decide(M.ORDER[1], p)]) },
  nids: { text: "NIDS 分析流量的副本並產生警報。它不會阻止攻擊。", facts: () => [['response', 'alert']] },
  nips: { text: "NIPS 位於流量路徑上：它可以關閉連接埠、封鎖 IP 或 MAC 位址，或拒絕協定。", facts: () => [['response', 'block']] },
  siem: { text: "SIEM 從許多來源蒐集並分析資料，以找出攻擊模式；分析師調查它的警報。", facts: () => [['sources', M.LOG_SOURCES.join(', ')]] },
  aiplot: { text: "由 AI 模型評分的事件：每個事件屬於惡意的可能性（假設）。", facts: () => [["正常事件", M.AI.benign.length], ['attacks', M.AI.bad.length]] },
  threshold: { text: "警報門檻：分數達到或高於它的事件會觸發警報。", facts: s => { const th = M.aiThreshold(at(s, 'ai')), k = M.aiCounts(th); return [['threshold', `${Math.round(th)}%`], ["誤報", k.falseAlerts], ["漏掉的攻擊", k.missed]]; } },
  sigdb: { text: "簽章型偵測：快、幾乎沒有誤報，但在加入簽章之前，對新攻擊視而不見。", facts: () => [['signatures', M.SIG.db.join(', ')]] },
  anomaly: { text: `異常型偵測：把流量與在乾淨系統上記錄的基準線比對，容許範圍 ±${M.ANOM.tol * 100}%。`, facts: () => [["超出範圍的小時", out.map(([i]) => i + 1).join(', ')]] },
  netlog: { text: "網路日誌（假設）。每一組紅色行是一個指標。", facts: s => [['indicator', esc(M.IOC[M.logAt(at(s, 'log')).k][1])]] },
};
