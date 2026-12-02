// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const E = M.EVENT, [P, S, G] = M.SEGS, TR = M.TR, SB = M.SUB, A = M.SUB_A, B = M.SUB_B, PL = M.POOL;
const code = s => `<code>${s}</code>`;
const oct = a => a.split('.').map(M.octBits).join('.');
// whole sentences, one per case, so each translates as a sentence
const verdict = p => {
  const [a, b, c] = M.CMP, s1 = M.sameNet(a, b, p), s2 = M.sameNet(a, c, p);
  return s1 && s2 ? `${b} 和 ${c} 都與 ${a} 在同一個網路上` : s1 ? `${b} 與 ${a} 在同一個網路上，而 ${c} 不在`
    : s2 ? `${b} 與 ${a} 在不同的網路上，而 ${c} 與它在同一個網路上` : `${b} 和 ${c} 都與 ${a} 在不同的網路上`;
};
const aclTable = rules => tbl(['rule', 'action', 'direction', 'protocol', 'port', 'from'], rules.map(([n, a, pr, p]) => [n, a, 'inbound', pr, p, 'ALL']));
const firstHit = (proto, port) => M.ACL[M.firstMatch(M.ACL, proto, port)];

export const PAGES = [
  {
    kicker: "第 3 章", title: "管理大量的連線", sub: "規劃、建置、保護並修復一個分段的區域網路",
    body: `
      <p class="lede">一所學校舉辦電競錦標賽:選手、教練、工作人員、評審和觀眾都在同一個網路上,還有一場不能中斷的直播。</p>
      <p>如果只用一個扁平網路,觀眾的手機就會和執行直播的伺服器放在一起。所以網路要<b>分段</b>:選手、工作人員和訪客各自有一部分網路,各有各的位址範圍,再由路由器相連。</p>
      <p>圖中(一場假設的活動)一台選手的電腦要傳資料給直播電腦:經過選手的交換器,上到路由器,再下到工作人員的交換器。接著,一位訪客的手機透過自己的無線網路連上網際網路,完全不會碰到工作人員的區段。</p>
      <p>這是 AP Networking 四個單元中的第三個,第 3 單元:從單一裝置(第 1 單元)和小型辦公室或家用網路(第 2 單元),進展到<b>有許多區段的區域網路</b>,然後才是第 4 單元的全球網路。內容包括規劃網路(3.1)、用交換器和拓樸建置網路(3.2)、設定並驗證位址與無線存取(3.3)、保護它的邊界(3.4)和流量(3.5),以及記錄並疑難排解(3.6)。</p>`,
    cam: { target: [ST.lan + 4.6, 0.4, 0.6], az: -6, el: 36, dist: 77 }, lit: 'lanpk', look: { ai: 0, doc: 0 }, scene: 'lan',
    fig: "一個分段的活動網路",
  },
  {
    kicker: '3.1', title: "選擇終端裝置", sub: "裝置依使用者的角色而定",
    body: `
      <p class="lede">分段網路需要哪些裝置,取決於每個<b>使用者角色</b>和所需的<b>效能</b>。通常需要好幾種不同類型的裝置。</p>
      ${tbl(["活動中的角色", 'device', 'because'], M.ROLES.map(([r, d, w]) => [r, d, w]))}
      <p><b>筆電</b>適合需要跨多個以瀏覽器為基礎的平台工作、大量打字,或在多個應用程式間多工處理的使用者。<b>平板和智慧型手機</b>適合以行動方式存取表單或儀表板,快速檢視並更新資料。</p>
      <p>在高畫面更新率和低輸入延遲很重要的地方(電競、資安競賽、影片剪輯與算圖、大型資料分析),工作需要<b>遊戲主機、桌上型電腦或高效能筆電</b>。</p>
      <p><b>管理工作站和本地伺服器</b>應使用有<b>有線乙太網路埠</b>的桌上型電腦或高效能筆電,以穩定、一致地存取檔案代管和串流等管理工具。圖中的長條顯示每種角色所需的效能。</p>`,
    cam: { target: [ST.roles + 0.4, 0.8, 0.2], az: -4, el: 26, dist: 42 }, lit: 'rolesHi', look: {}, scene: 'roles',
    fig: "每種角色一種裝置",
  },
  {
    kicker: '3.1', title: "有線或無線,以及要多少", sub: "存取點、交換器連接埠、一台路由器",
    body: `
      <p class="lede">裝置採用哪種連線,取決於它的主要功能和所需的效能。</p>
      <p><b>無線</b>可以彈性擴充,讓許多裝置存取網路。用在<b>訪客網路</b>(訪客需要基本的網際網路存取,但不能碰到內部資源)、供一般使用者的<b>內部網路</b>,以及供管理者以行動且安全的方式存取管理工具與資料的<b>管理者網路</b>。</p>
      <p>一個無線存取點(<b>WAP</b>)通常支援 ${M.WAP.mobileLo}–${M.WAP.mobileHi} 台行動裝置,或最多 ${M.WAP.computers} 台電腦或筆電。訊號強度會隨距離以及牆壁或 EMI 等障礙物而減弱,所以大型或形狀不規則的空間可能需要好幾個。以每個存取點 ${M.WAP.mobileLo} 台來規劃,活動中的 ${E.phones} 支觀眾手機需要 ${E.phones} ÷ ${M.WAP.mobileLo} = ${M.WAPS_GUEST} 個存取點(每個 ${M.WAP.mobileHi} 台,共 ${M.WAPS_GUEST_HI} 個);工作人員的筆電和評審的平板還要再加 ${M.WAPS_STAFF} 個。</p>
      <p><b>有線</b>連線用於需要高可靠性、低延遲或大量資料傳輸的裝置:選手的遊戲電腦,以及管理工作站、伺服器和直播設備。每條有線連線都需要交換器上的一個<b>連接埠</b>,所以要數一數有線裝置、每台交換器的連接埠、纜線(數量與長度)以及交換器:</p>
      ${tbl(['', 'count'], [["有線裝置", `${E.gaming} + ${E.server} + ${E.stream} + ${E.mgmt} = ${M.WIRED}`], ["存取點,每個佔一個連接埠", M.WAPS], ["需要的連接埠", M.PORTS], [`每台 ${M.SW.ports} 埠交換器的空閒連接埠(1 個上行連接埠)`, M.SW_FREE], ['switches', `⌈${M.PORTS} ÷ ${M.SW_FREE}⌉ = ${M.SWITCHES}`]])}
      <p><b>路由器</b>連接各個區段,並依 IP 位址在它們之間導引資料。分段網路中的每台裝置都會被指定一個<b>預設閘道器</b>,也就是路由器,這樣它才能把資料送到其他區段或網際網路。</p>`,
    cam: { target: [ST.count - 0.6, 0.6, 0.4], az: -4, el: 32, dist: 46 }, lit: 'switches', look: {}, scene: 'count',
    fig: "計算存取點、連接埠和交換器",
  },
  {
    kicker: '3.2', title: "資料如何穿過各個區段", sub: "交換器或閘道器:由主機決定",
    body: `
      <p class="lede"><b>分段網路</b>把裝置分成幾個群組,以提升效能、管理與安全。每個區段有自己的 IP 位址範圍,通常對應某種使用者類型、某項功能或某個資源。區段可以用硬體在實體上建立,也可以用軟體設定在邏輯上建立。</p>
      <p>要傳送資料,主機會建立一個<b>封包</b>,它的標頭裡有來源 IP 位址、目的地 IP 位址,以及用於路由的其他資訊。主機會拿自己的 IPv4 位址和子網路遮罩,與目的地比較:</p>
      <p>如果目的地在<b>同一個區段</b>,資料就經由交換器直接送到目的地的 <b>MAC 位址</b>。圖中 ${TR.src}/${TR.p} 傳給 ${TR.near}:同一個網路,所以由交換器送達。</p>
      <p>如果目的地在<b>不同的網路或區段</b>,資料就送到<b>預設閘道器</b>,也就是路由器(${TR.gw})。路由器的<b>路由表</b>列出封包可以走的路由;它拿目的地位址比對各筆項目,再把封包轉送到正確區段的交換器,由交換器送達。${TR.far} 符合 ${M.RTABLE[M.lookup(TR.far)][0]},所以從 ${M.RTABLE[M.lookup(TR.far)][1]} 離開:</p>
      ${tbl(['destination', "傳送到"], M.RTABLE)}`,
    cam: { target: [ST.travel - 1.0, 1, 0], az: -4, el: 30, dist: 42 }, lit: 'rtable', look: {}, scene: 'travel',
    fig: "同一區段,另一區段",
  },
  {
    kicker: '3.2', title: "分段的方式", sub: "硬體、VLAN、子網路、SSID",
    body: `
      <p class="lede">依<b>敏感度</b>、<b>存取需求</b>和<b>流量需求</b>為裝置、應用程式和服務分組。把訪客存取、IoT 裝置、使用者工作站和內部服務分開,可以減少廣播訊息造成的壅塞,也限制敵對者橫向移動的能力。</p>
      ${tbl(['method', 'how', "適用時機"], [
        ['physical', "獨立的交換器、路由器或佈線,建立彼此隔離的子網路", "需要最大程度的隔離與安全:受限區域、獨立的部門。強大,但更複雜、成本更高"],
        ['VLANs', "一台交換器上的連接埠被分配給不同的虛擬區域網路", "部門、裝置類型或使用者角色共用硬體;不需要額外的硬體"],
        ['subnetting', "一個大型網路被劃分成較小的位址範圍", "防火牆必須在各 IP 群組之間執行規則,或必須限制廣播的範圍"],
        ["多個 SSID", "每個無線網路名稱對應到各自的 VLAN 或子網路", "工作人員和訪客等群組需要各自獨立的無線存取"]])}
      <p>圖的左邊是框架中的辦公室:電腦、VoIP 電話和印表機接在一台<b>受管理的交換器</b>上,它們的連接埠分屬 ${M.VLANS.length} 個 VLAN(${M.VLANS.map(v => `${v.id} ${v.name}`).join(', ')})。它們共用硬體,但每個 VLAN 的訊框只會到達自己的連接埠。</p>
      <p>右邊是一間測試實驗室,有自己的交換器和路由器,沒有接到任何其他東西:這是<b>實體分段</b>,就像框架中的大學範例。</p>`,
    cam: { target: [ST.seg + 1.2, 0.6, 0.6], az: -4, el: 32, dist: 40 }, lit: 'vlans', look: {}, scene: 'seg',
    fig: "一台交換器上的 VLAN;一間獨立的實驗室",
  },
  {
    kicker: '3.2', title: "有線拓樸", sub: "星狀、網狀與混合式",
    body: `
      <p class="lede">選擇<b>拓樸</b>要依網路的需求:<b>可靠性</b>、<b>成本</b>和<b>維護的難易</b>。現代網路通常採用星狀、網狀和混合式拓樸;匯流排和環狀因容錯與擴充能力有限,一般會避免使用。</p>
      <p>在<b>星狀</b>拓樸中,每個節點透過中央裝置(通常是交換器)間接連到其他所有節點。所有資料都經過它,所以網路容易擴充與疑難排解。在<b>網狀</b>拓樸中,每個節點直接連到其他所有節點:路徑多、容錯能力高,但需要更多纜線、裝置和管理。${M.TOPO_N} 個節點用星狀需要 ${M.STAR_LINKS} 條纜線,用完整網狀需要 ${M.TOPO_N} × ${M.TOPO_N - 1} ÷ 2 = ${M.MESH_LINKS} 條。</p>
      ${tbl(['', 'star', 'mesh'], [['reliability', "節點各自獨立連線,但中央交換器是單點故障", "更可靠:一條連線失效時,其他路徑繼續運作"], ['cost', "成本相對較低:佈線和硬體最少", "更昂貴也更複雜:連線和纜線很多"], ["建置與維護", "容易安裝、擴充與疑難排解;資源有限時很理想", "安裝、擴充與維護較複雜;有專人支援時很理想"]])}
      <p>圖中兩種拓樸各斷一條纜線:星狀少了一個節點,網狀則沒有損失。接著星狀的交換器故障,每個節點都被切斷。<b>混合式</b>結合星狀與網狀,在效能、可靠性和成本之間取得平衡,常見於各區段需求不同的大型區域網路。</p>`,
    cam: { target: [ST.topo, 0.4, 0.4], az: -4, el: 40, dist: 42 }, lit: 'mesh', look: {}, scene: 'topo',
    fig: "星狀與網狀,各一次故障",
  },
  {
    kicker: '3.2', title: "檢查 AI 產生的設計", sub: "有用的想法,使用前要先驗證",
    body: `
      <p class="lede">AI 工具可以為分段區域網路建議拓樸、分段策略和裝置。它的輸出好不好,取決於提示詞,而且一定要檢查。</p>
      <p>提示詞應該說明<b>技術需求</b>:流量走向、安全政策、備援需求和實體佈局的限制。提示詞不完整,可能得到有缺陷或不完整的設計。</p>
      <p>AI 的建議可能有<b>缺漏或不完整的區段</b>,可能只滿足部分需求,也可能使用並非最佳解的裝置或連線。一項建議在技術上可能正確,卻增加了<b>不必要的複雜度或成本</b>。</p>
      <p>圖中請 AI 設計活動網路,但提示詞完全沒提到觀眾。它的設計對選手和工作人員來說是正確的,卻<b>沒有訪客區段</b>:觀眾的手機只好加入工作人員的無線網路。</p>
      <p>AI 工具很適合用來產生想法,並找出需要留意或改進的地方。但在<b>實施之前</b>,一定要對照網路的需求、目標和限制,評估並驗證任何輸出。</p>`,
    cam: { target: [ST.lan + 2.6, 0.4, 0.6], az: -6, el: 36, dist: 54 }, lit: 'languest', look: { ai: 1, doc: 0 }, scene: 'lan',
    fig: "缺少一個區段的 AI 設計",
  },
  {
    kicker: '3.3', title: "靜態與動態位址", sub: "手動設定,或由 DHCP 租用",
    body: `
      <p class="lede"><b>靜態</b> IP 位址是手動指定的。<b>動態</b>位址則是由 DHCP 伺服器<b>租用</b>的,DHCP 伺服器管理一個可用位址的位址池。</p>
      <p>要在主機上設定靜態位址,開啟它的網路設定,輸入 <b>IP 位址</b>、<b>子網路遮罩</b>和<b>預設閘道器</b>。區域網路中的每個 IP 位址都必須是<b>唯一</b>的,而且<b>在網路的位址範圍內</b>。圖中的伺服器是靜態的,${PL.static}。</p>
      <p><b>DHCP 伺服器</b>通常內建在路由器或交換器中,會自動從位址池為主機分配位址。要設定位址池,開啟裝置的網頁介面或 CLI,然後:</p>
      ${tbl(['setting', "圖中(假設值)"], [["位址池的位址範圍", `${PL.first} – ${PL.last}`], ["子網路遮罩", PL.mask], ["預設閘道器", PL.gw], ["網路位址", PL.net], ["租期(更新頻率)", `${PL.lease} hours`]])}
      <p>在主機上,要開啟 DHCP,就在它的網路設定中選擇<b>自動取得 IP 位址</b>。</p>
      <p>接著用 ${code('ipconfig')}、${code('ifconfig')} 或網路設定來<b>驗證</b> IP 設定、子網路遮罩、預設閘道器和 MAC 位址是否與預期的設定相符。MAC 位址可能顯示為「Physical Address」、「Hardware Address」或「Ether Address」。</p>`,
    cam: { target: [ST.dhcp + 1.2, 1.2, 0], az: -4, el: 24, dist: 40 }, lit: 'pool', look: {}, scene: 'dhcp',
    fig: "一個租出位址的 DHCP 位址池",
  },
  {
    kicker: '3.3', title: "是同一個網路嗎?", sub: "網路位元、主機位元與遮罩",
    body: `
      <p class="lede">IPv4 位址有 32 位元。點分十進位把它寫成四個八位元組(<b>octet</b>),每組八位元,各轉成 0 到 255 的十進位數字:${M.CMP[0]} 就是 ${oct(M.CMP[0])}。</p>
      <p>這 32 位元分成<b>網路位元</b>和<b>主機位元</b>。與位址搭配的<b>子網路遮罩</b>說明哪些是哪一種:一串 1(網路位元)後面接一串 0(主機位元)。<b>CIDR 表示法</b>寫一個斜線,後面接 1 的個數:</p>
      ${tbl(['CIDR', "二進位遮罩", "點分十進位"], [24, 16, 26].map(p => [`/${p}`, `<span style="font-size:.86em">${M.bits32(M.maskNum(p)).match(/.{8}/g).join('.')}</span>`, M.mask(p)]))}
      <p>兩個 IPv4 位址的網路位元和遮罩相符時,就在<b>同一個網路</b>上。在遮罩下比較每個位址的網路部分;如果相同,網路就相同。</p>
      <p>使用 ${M.mask(24)} 時,前三個八位元組是網路位元:${M.CMP[0]} 和 ${M.CMP[1]} 都是 192.168.1,在同一個網路上,而 ${M.CMP[2]}(192.168.2)則不是。圖中對這幾個位址試了三種遮罩。在 /16 下只比較 192.168:${verdict(16)}。在 /26 下,網路位元延伸到最後一個八位元組的前兩位元,10 和 20 的開頭都是 00:${verdict(26)}。</p>`,
    cam: { target: [ST.mask - 0.8, 2.0, 0], az: -2, el: 8, dist: 42 }, lit: 'maskrow', look: {}, scene: 'mask',
    fig: "比較網路位元",
  },
  {
    kicker: '3.3', title: "連接並設定區域網路", sub: "先設計,再建置與驗證",
    body: `
      <p class="lede">網路設計要在連接任何裝置<b>之前</b>完成:找出裝置、佈線和網路需求,再選擇拓樸和設定。</p>
      ${tbl(["建置時需要", 'for'], [["合適的佈線", "連接裝置"], ["剝線鉗", "去除外層絕緣皮"], ["RJ45 等連接器", "把乙太網路纜線接到裝置"], ["壓接鉗", "把連接器接到纜線上"], ["線材整理與標示工具", "整理並固定纜線與電源線"], ["網路裝置與終端裝置", "網路本身"], ["護目鏡與手套", "人身安全"]])}
      <p><b>交換器</b>的密碼、IP 位址和子網路遮罩,可以在它的<b>管理主控台</b>的 CLI 或 GUI 中手動設定,主控台是透過<b>主控台纜線</b>連上的。圖中輸入的是 Cisco 風格的範例。</p>
      <p>要連到外部網路(包括網際網路)需要<b>路由器</b>(或閘道器)。要為它設定 IP 位址和子網路遮罩,使它成為區域裝置的<b>預設閘道器</b>。<b>WAP</b>(或無線路由器的無線功能)提供無線存取;要為它設定 SSID、無線安全設定、IP 位址和子網路遮罩。</p>
      <p><b>終端裝置</b>會取得符合網路的 IP 位址與遮罩,可以一台一台設定(靜態),也可以自動取得(DHCP)。然後用 ${code('ping')} 驗證,它會向某個位址傳送 <b>ICMP</b> 封包;連線正常的裝置會回應。${code(`ping ${M.GW1}`)} 則測試到閘道器的路徑。</p>`,
    cam: { target: [ST.build - 1.6, 1.2, 0.4], az: -4, el: 26, dist: 46 }, lit: 'console', look: {}, scene: 'build',
    fig: "設定、連接、驗證",
  },
  {
    kicker: '3.3', title: "一個內部無線網路和一個訪客無線網路", sub: "一個存取點上的兩個 SSID",
    body: `
      <p class="lede">大多數 WAP 都能建立<b>訪客網路</b>:可以上網,但無法存取內部網路,為主要網路多一層保護。</p>
      <p><b>先</b>設定<b>內部</b>無線網路,確保它的設定正確,而且內部裝置與資源能夠通訊:一個有強式密碼的 SSID、<b>WPA2 或 WPA3</b> 加密,以及<b>停用 WPS</b>。</p>
      <p>接著在路由器或存取點的設定中啟用訪客網路,通常是在網頁瀏覽器中輸入裝置的 IP 位址,並以管理者憑證登入。它的設定和任何無線網路一樣,要有<b>獨立的 SSID</b>、強式密碼,以及 WPA2 或 WPA3。</p>
      ${tbl(['SSID', 'security', 'for'], M.SSIDS.map(s => [s.name, s.sec, s.role]))}
      <p>訪客網路的其他措施:<b>限制裝置數量</b>、<b>停用對內部網路的存取</b>、設定<b>存取時段或連線時間上限</b>,以及啟用<b>強制入口網站</b>,讓使用者登入並同意使用條款。</p>
      <p>連上一台裝置來<b>驗證</b>:如圖所示,它應該能上網,但無法存取內部資源。</p>`,
    cam: { target: [ST.guest - 0.6, 0.8, 0], az: -4, el: 30, dist: 40 }, lit: 'guestnet', look: {}, scene: 'guest',
    fig: "訪客只能往外上網,不能往內",
  },
  {
    kicker: '3.4', title: "分段區域網路中的威脅與控制措施", sub: "最小權限,一個區段一個區段來",
    body: `
      <p class="lede">許多使用者類型和裝置會帶來三種常見的衝擊:<b>未經授權的存取</b>、<b>未經驗證的裝置連線</b>和<b>資料外洩</b>。存取控制維護資料的機密性、完整性與可用性。</p>
      <p>當使用者群組、裝置或資源<b>沒有妥善分隔</b>時,就會發生對管理系統或機密資料的未經授權存取;這也可能擾亂共用資源或影響生產力。薄弱的無線安全(簡單的密碼、<b>WEP</b> 等過時的加密,或完全沒有加密)會讓資料外洩。<b>不明裝置</b>可能攔截流量、散播惡意軟體或繞過控制措施。防火牆規則薄弱或設定錯誤時,敵對者可能在各區段之間<b>橫向移動</b>。</p>
      <p>控制措施遵循<b>最小權限原則</b>:使用者和裝置只取得它們所需的最低存取權限。</p>
      ${tbl(["要限制", 'controls'], [["未經授權的存取", "隔離的訪客無線網路;每個裝置群組有不同的 IP 範圍或 DHCP 位址池;實體分段"], ["薄弱的無線安全", "該區段專用的 SSID;強式密碼;WPA2 或 WPA3"], ["不明裝置", "MAC 位址過濾;把未使用的連接埠設為關閉;只為已知裝置保留 DHCP 位址"], ["橫向移動", "只有必要的服務(例如列印)能跨越區段;子網路之間採用預設拒絕規則"]])}
      <p>圖中一台不明的筆電插進一個啟用中卻沒人使用的連接埠,穿過設定錯誤的漏洞朝管理伺服器前進。接著套用控制措施:連接埠被設為關閉,漏洞被預設拒絕規則補上,只有列印仍可跨越。</p>`,
    cam: { target: [ST.threat - 0.2, 0.6, 0.4], az: -4, el: 38, dist: 40 }, lit: 'walls', look: {}, scene: 'threat',
    fig: "橫向移動,然後被封鎖",
  },
  {
    kicker: '3.4', title: "子網路劃分", sub: "借給網路的主機位元",
    body: `
      <p class="lede"><b>子網路劃分</b>把網路分成稱為<b>子網路</b>的較小區塊,有助於處理壅塞、安全與管理。主機位元被重新指定為網路位元,所以每個子網路的主機位址變少。</p>
      <p>${SB.net}/${SB.p} 有 ${SB.bits} 個主機位元:2<sup>${SB.bits}</sup> = ${SB.total} 個位址。第一個是<b>網路位址</b>,用來識別子網路;最後一個是<b>廣播位址</b>,會到達子網路中的每台裝置。<b>可用主機範圍</b>在兩者之間:${SB.usable} 個位址。有 <i>n</i> 個主機位元的網路可容納 2<sup><i>n</i></sup> − 2 台主機。</p>
      <p>把遮罩改成 ${M.mask(SB.half)}(/${SB.half})就分成兩個子網路:${SB.net} – ${M.SUB_HALVES[0].bc} 和 ${M.SUB_HALVES[1].net} – ${M.SUB_HALVES[1].bc},各有自己的網路位址和廣播位址。</p>
      <p>適當的大小是能容納所有主機<b>再加兩個</b>保留位址的<b>最小</b>區塊:</p>
      ${tbl(['subnet', 'hosts', "需要的位址數", 'block', "主機位元", 'mask', 'range'], [[`A`, A.h, A.h + 2, A.size, A.n, `/${A.p}`, `${A.net} – ${A.bc}`], [`B`, B.h, B.h + 2, B.size, B.n, `/${B.p}`, `${B.net} – ${B.bc}`]])}
      <p>子網路接著可以分配給 VLAN 或區段,作為安全區域。每個子網路需要<b>互不重疊</b>的範圍和遮罩,透過 CLI 或網路設定在路由器或交換器上設定。之後,驗證同一個子網路上的裝置之間能否連通。</p>`,
    cam: { target: [ST.subnet + 0.2, 0.4, 0.6], az: -4, el: 52, dist: 36 }, lit: 'grid', look: {}, scene: 'subnet',
    fig: "一個網路、兩個子網路、依需求調整大小的子網路",
  },
  {
    kicker: '3.5', title: "MAC 過濾", sub: "以及它所防止的 MAC 氾濫",
    body: `
      <p class="lede"><b>MAC 過濾</b>只允許經過核准的 MAC 位址。可以把交換器連接埠設為只允許有限或特定的一組 MAC 位址;其他一律拒絕。</p>
      <p>限制實體交換器連接埠上的 MAC 位址數量與範圍,能防止<b>未經授權的裝置</b>實際連上網路。</p>
      <p>交換器會學習哪個 MAC 位址在哪個連接埠,並存放在它的 <b>CAM 表</b>中,這樣就能只把每個訊框送到它該去的連接埠。在 <b>MAC 氾濫</b>中,某個裝置送出大量各不相同的 MAC 位址,使 CAM 表溢位、記憶體耗盡。</p>
      <p>交換器接著可能失效成 <b>fail-open</b> 狀態,把所有流量廣播給所有節點:造成壅塞,而且要給其他裝置的資料可能被<b>攔截</b>。圖中的表只有 ${M.CAM.size} 筆項目(真實的交換器可容納數千筆);來自連接埠 ${M.CAM.attacker} 的氾濫把它填滿,於是給連接埠 3 的訊框從每個連接埠都送了出來。</p>
      <p>MAC 過濾可以防止這種情況:連接埠 ${M.CAM.attacker} 限制只能有一個核准的位址,捏造的位址在連接埠就被丟棄,永遠進不了表。</p>`,
    cam: { target: [ST.mac - 0.4, 1.2, 0.2], az: -4, el: 26, dist: 38 }, lit: 'cam', look: {}, scene: 'mac',
    fig: "CAM 表被灌爆,然後是有過濾的連接埠",
  },
  {
    kicker: '3.5', title: "選擇防火牆", sub: "檢查得多深,以及它保護什麼",
    body: `
      <p class="lede"><b>防火牆</b>建立不同存取等級的區域,阻止未經授權的存取或跨區域的移動。要選擇防火牆,先問需要什麼等級的<b>檢查</b>(簡單過濾或深層封包檢查)、它保護的是<b>一台裝置、一個區域還是整個組織</b>,以及網路是否暴露在網際網路上、是否存有敏感資料,或有不受信任的使用者或裝置。</p>
      ${tbl(['filtering', "作用", 'suits'], M.FW_LEVEL)}
      ${tbl(['placement', 'protects'], M.FW_PLACE)}
      <p><b>邊界</b>防火牆處理大量流量,並對所有進出的流量套用範圍廣的政策。內部防火牆可以在公開網路與內部資源之間建立<b>受檢子網路</b>(<b>DMZ</b>):一個安全性較低、用來放置對外服務的區域。</p>
      <p>圖中來自網際網路的請求抵達受檢子網路中的網頁伺服器;從該區域朝內部區域網路去的封包被內部防火牆擋下;在不同網路間移動的筆電則帶著自己的主機型防火牆。</p>`,
    cam: { target: [ST.fw - 1.2, 0.8, 0.6], az: -4, el: 32, dist: 46 }, lit: 'perimeter', look: {}, scene: 'fw',
    fig: "邊界、受檢子網路、內部",
  },
  {
    kicker: '3.5', title: "防火牆規則", sub: "存取控制清單,由上而下",
    body: `
      <p class="lede">防火牆依規則<b>允許或拒絕</b>進入和送出的流量。一串規則就是<b>存取控制清單(ACL)</b>。它<b>依序由上往下</b>檢查,並套用<b>第一條符合的規則</b>。</p>
      <p>一條典型的規則會指出介面上的<b>方向</b>(進入或送出)、<b>條件</b>(IP 位址、邏輯連接埠、服務或應用程式)和<b>動作</b>(允許或拒絕)。常見的連接埠:</p>
      ${tbl(['protocol', 'port', ''], [...M.PORTS_OK.map(r => [...r]), ...M.PORTS_BAD.map(([a, p, d]) => [a, p, `${d}:有漏洞`])])}
      <p>ACL 應該關閉未使用和有漏洞的連接埠,同時保留需要的服務。框架中的範例保留 443、22 和 53,關閉 80 和 23:</p>
      ${aclTable(M.ACL)}
      <p>圖中各送一個封包通過它:HTTPS 符合規則 ${firstHit('TCP', 443)[0]},Telnet 符合規則 ${firstHit('TCP', 23)[0]},DNS 符合規則 ${firstHit('UDP', 53)[0]}。</p>
      <p><b>順序很重要</b>;把具體的規則放在範圍廣的規則上面。${M.ORDER.map(([n, a, pr, p]) => `${n} ${a} ${pr} ${p}`).join(', then ')} 允許 SSH 並拒絕其他所有進入的 TCP。順序顛倒的話,範圍廣的拒絕規則先符合,SSH 也會被拒絕。之後,驗證預期的存取可用、未經授權的存取被封鎖,例如用 ${code('ping')} 測試到其他區段的連線。</p>`,
    cam: { target: [ST.acl - 1.2, 1.4, 0], az: -4, el: 22, dist: 38 }, lit: 'aclrules', look: {}, scene: 'acl',
    fig: "一份 ACL,第一個符合的勝出",
  },
  {
    kicker: '3.6', title: "為網路建立文件", sub: "讓下一個人也能修好它",
    body: `
      <p class="lede"><b>文件記錄</b>讓網路的管理與疑難排解更有效率。它應該完整、清楚,讓所有使用者都能看懂,而且<b>有任何變動就要更新</b>。</p>
      <p><b>視覺化圖表</b>顯示拓樸,包括實體與邏輯分段、標示過的裝置,以及有線與無線連線。這張圖就是照這種方式畫出的活動網路:纜線用實線,無線連結用圓圈。</p>
      <p>裝置要有<b>一致而清楚的名稱與角色</b>(${['R', 'S1', 'sv', "Ws"].map(k => M.DOC[k][0]).join(', ')}),以便識別並疑難排解。</p>
      <p>要記錄 <b>IP 位址配置</b>,標明每台使用靜態位址的裝置,並註記有自己<b>防火牆規則或存取控制需求</b>的區段:</p>
      ${tbl(['segment', 'VLAN', 'network', 'gateway', "靜態裝置", "存取規則"], [
        [P.name, P.vlan, `${P.net}/${P.p}`, P.gw, M.DOC.S1[0], "到工作人員:只限直播流量"],
        [S.name, S.vlan, `${S.net}/${S.p}`, S.gw, ['S2', 'sv', 'st', 'mg', "Ws"].map(k => M.DOC[k][0]).join(', '), "管理工具:只限管理用電腦"],
        [G.name, G.vlan, `${G.net}/${G.p}`, G.gw, M.DOC.Wg[0], "只能上網;不能存取內部"]])}`,
    cam: { target: [ST.lan + 1.8, 0.6, 0.6], az: -6, el: 40, dist: 60 }, lit: 'lanrouter', look: { ai: 0, doc: 1 }, scene: 'lan',
    fig: "標示好的網路",
  },
  {
    kicker: '3.6', title: "診斷並修復分段的區域網路", sub: "找出原因、修復、驗證",
    body: `
      <p class="lede">常見問題:裝置<b>無法連線</b>、對內部資源的<b>存取受限</b>、<b>效能緩慢</b>。先試常見的解決辦法:重新啟動路由器、交換器或 WAP;重新啟動受影響的裝置;中斷後重新連線;檢查 SSID 和密碼。如果這些都沒用,就蒐集診斷資訊。</p>
      ${tbl(['cause', "如何辨識", 'solutions'], [
        ["DHCP 伺服器當機或位址池耗盡", `IP 設定顯示的是 <b>APIPA</b> 位址(169.254.x.x),無法連到區域網路以外`, "重新啟動 DHCP 伺服器;擴大位址池的範圍;縮短租期,讓位址更快回收"],
        ["閘道器或遮罩缺漏或錯誤", "把 IP 設定與網路的設定相比對", "指定正確的閘道器和遮罩;確認 DHCP 設定中包含網路資訊"],
        ["防火牆規則或限制", `${code('ping')} 個內部與外部位址`, "把允許規則放在範圍廣的拒絕規則之前;檢查拒絕規則;檢查方向、連接埠和協定;允許必要的送出流量"],
        ["訊號弱或受干擾", `無線訊號分析儀:低於 ${M.neg(M.SIGNAL.limit)} dBm 表示 WAP 太遠或被擋住;雜訊高表示有 EMI`, "移動 WAP;移除障礙物;讓它遠離微波爐和藍牙裝置"],
        ["電力不穩", `電力分析儀:在 ${M.POWER.nominal} V 的系統上低於 ${M.POWER.lo} V 或高於 ${M.POWER.hi} V;許多裝置同時短暫斷電,表示共用的迴路或迴路過載`, "把裝置移到另一個迴路;安裝 UPS"]])}
      <p>短於 5 秒的短暫中斷可能不會觸發任何軟體警示,卻會擾亂路由表或 DHCP 租約。圖中的電力日誌顯示,${M.POWER.log.length} 秒內有 ${M.POWER.dips} 次短暫降到 ${M.POWER.lo} V 以下。</p>
      <p>最後要<b>驗證</b>:裝置保持穩定連線,並能視需要存取內部與外部資源。</p>`,
    cam: { target: [ST.fix + 0.6, 1.0, 0.2], az: -4, el: 28, dist: 58 }, lit: 'fixwifi', look: {}, scene: 'fix',
    fig: "三個故障,找出並修復",
  },
];

const at = (s, k) => M.T(s, k);
const yes = b => (b ? 'yes' : 'no');
export const PLATES = {
  lanrouter: { text: "路由器連接各個區段與網際網路。每台裝置的預設閘道器,就是路由器在該裝置所屬區段上的位址。", facts: () => M.SEGS.map(s => [`gateway, ${s.name.toLowerCase()}`, s.gw]) },
  lanplayers: { text: `選手區段:遊戲電腦,以有線接到自己的交換器,VLAN ${P.vlan}。`, facts: () => [['network', `${P.net}/${P.p}`], ["活動中的遊戲電腦", E.gaming]] },
  lanstaff: { text: `工作人員區段:伺服器、直播電腦和管理用電腦以有線連接;教練和評審使用工作人員的 WAP。VLAN ${S.vlan}。`, facts: () => [['network', `${S.net}/${S.p}`], ['static', `${M.DOC.sv[0]} ${M.DOC.sv[1].split(' ')[0]}`]] },
  languest: { text: "訪客區段:觀眾的手機使用自己的無線網路,只能上網。", facts: () => [['network', `${G.net}/${G.p}`], ["在 AI 的設計中", 'missing']] },
  aimiss: { text: "訪客區段應該在的位置。提示詞完全沒提到觀眾,所以 AI 的設計中,觀眾的手機除了工作人員網路之外無處可去。", facts: () => [["設計中的區段", `${M.SEGS.length - 1} of ${M.SEGS.length}`], ['missing', "訪客無線網路"]] },
  topopk: { text: "從節點 1 到節點 4 的封包。在星狀拓樸中,它一定經過交換器;在網狀拓樸中,它直接過去,或繞過斷掉的纜線。", facts: s => { const t = M.topoAt(at(s, 'topo')); return [['star', t.hub > 0.5 ? "無路徑" : "經由交換器"], ['mesh', t.cut > 0.5 ? 'rerouted' : 'direct']]; } },
  lanpk: { text: "跨越網路的流量:一台選手的電腦經由路由器到直播電腦;一支訪客的手機直接連出去上網。", facts: s => { const l = M.lanAt(at(s, 'lan')); return [['now', l.k ? "訪客手機 → 網際網路" : "選手電腦 → 直播電腦"], ["經過路由器", 'yes']]; } },
  roles: { text: "每種角色的裝置,依使用者的工作內容與所需效能而挑選。", facts: () => M.ROLES.map(([r, d]) => [r, d]) },
  rolesHi: { text: "高效能的有線裝置:選手需要高畫面更新率和低輸入延遲;管理需要穩定的存取。", facts: () => M.ROLES.filter(r => r[5]).map(([r, d]) => [r, `${d},有線`]) },
  waps: { text: `觀眾的手機加入 WAP,每個 ${M.WAP.mobileLo} 支(取 ${M.WAP.mobileLo}–${M.WAP.mobileHi} 的低端)。`, facts: s => [['phones', `${M.countAt(at(s, 'count')).phones} of ${E.phones}`], ["訪客 WAP", M.WAPS_GUEST]] },
  switches: { text: `${M.SW.ports} 埠交換器。每台有線裝置和每個 WAP 都佔一個連接埠;每台交換器有一個連接埠是通往路由器的上行連接埠。`, facts: s => [["使用中的連接埠", `${M.countAt(at(s, 'count')).ports} of ${M.PORTS}`], ['switches', M.SWITCHES]] },
  gw: { text: "路由器:它連接各交換器的區段,也是每台裝置的預設閘道器。", facts: () => [['uplinks', M.SWITCHES]] },
  segA: { text: `區段 ${network(TR.src)}:發送端與同一台交換器上的一個鄰居。`, facts: () => [['sender', `${TR.src}/${TR.p}`], ['neighbor', TR.near]] },
  segB: { text: "另一個區段:自己的交換器和自己的範圍。", facts: () => [['server', TR.far]] },
  rtable: { text: "路由器與它的路由表。目的地位址會與每筆項目比對;封包朝符合的區段離開。", facts: () => M.RTABLE.map(([d, p]) => [d, p]) },
  frame: { text: "封包:標頭裡有來源與目的地 IP 位址。", facts: s => { const r = M.travelAt(at(s, 'travel')); const dst = r.k ? TR.far : TR.near; return [['from', TR.src], ['to', dst], ["同一個網路", yes(M.sameNet(TR.src, dst, TR.p))], ["送往", r.k ? `閘道器 ${TR.gw}` : "它的 MAC,經由交換器"]]; } },
  vlans: { text: "一台受管理的交換器,連接埠分配給 VLAN。硬體共用,流量在邏輯上分開。", facts: () => M.VLANS.map(v => [`VLAN ${v.id}`, v.name]) },
  vlanframes: { text: "一個訊框只會到達自己 VLAN 的連接埠。", facts: s => [["目前的 VLAN", `${M.VLANS[M.segAt(at(s, 'seg')).v].id}`]] },
  physical: { text: "一間有自己的交換器和路由器、與其餘部分分開的實驗室:實體分段,隔離最徹底,但成本較高。", facts: () => [["共用的硬體", 'none']] },
  star: { text: "星狀:每個節點都接在中央交換器上。便宜,容易疑難排解;交換器是單點故障。", facts: s => { const t = M.topoAt(at(s, 'topo')); return [['cables', M.STAR_LINKS], ["被切斷的節點", t.hub > 0.5 ? M.TOPO_N : t.cut > 0.5 ? 1 : 0]]; } },
  mesh: { text: "完整網狀:每個節點都與其他所有節點相連。故障時可以繞路;需要更多佈線與管理。", facts: s => { const t = M.topoAt(at(s, 'topo')); return [['cables', M.MESH_LINKS], ["斷掉的纜線", t.hub > 0.5 ? M.MESH_CUT.length : t.cut > 0.5 ? 1 : 0], ["被切斷的節點", 0]]; } },
  dhcpsrv: { text: "路由器的 DHCP 伺服器:從它的位址池租出位址,並附上遮罩和閘道器。", facts: () => [['mask', PL.mask], ['gateway', PL.gw], ['lease', `${PL.lease} h`]] },
  pool: { text: "位址池:一段可供租用的位址範圍。位址池之外的伺服器使用靜態位址。", facts: s => [['pool', `${PL.first} – ${PL.last}`], ['leased', `${M.dhcpAt(at(s, 'dhcp')).got} of ${PL.size}`], ["靜態伺服器", PL.static]] },
  leases: { text: "設為自動取得位址的主機,各自租到下一個空閒的位址。", facts: s => [['hosts', M.dhcpAt(at(s, 'dhcp')).got]] },
  ipcfg: { text: "第一台主機上的 ipconfig:對照規劃,檢查位址、遮罩、閘道器和 MAC。", facts: () => [['IPv4', M.POOL_ADDR[0]], ["Physical Address", M.MAC1]] },
  bits: { text: "三個位址,逐位元比較。在遮罩為 1 的部分,比較網路位元。", facts: () => M.CMP.map((a, i) => [`address ${i + 1}`, a]) },
  maskrow: { text: "子網路遮罩:網路位元為 1,主機位元為 0。", facts: s => { const m = M.maskAt(at(s, 'mask')); return [['CIDR', `/${m.p}`], ['mask', M.mask(m.p)], ["1 和 2", M.sameNet(M.CMP[0], M.CMP[1], m.p) ? "同一個網路" : 'different'], ["1 和 3", M.sameNet(M.CMP[0], M.CMP[2], m.p) ? "同一個網路" : 'different']]; } },
  console: { text: "一台筆電接在交換器的主控台纜線上,在 CLI 中設定它的密碼、IP 位址和遮罩。", facts: () => [["交換器 IP", M.SW_IP], ['mask', M.mask(24)]] },
  lanhw: { text: "區域網路:路由器(閘道器)、交換器、WAP 和終端裝置,在設計完成後依序設定。", facts: s => [['step', M.STEPS[M.buildAt(at(s, 'build')).step]]] },
  ping: { text: "驗證:ping 傳送 ICMP 封包;閘道器回應。", facts: () => [['target', M.GW1]] },
  ssids: { text: "一個 WAP,兩個 SSID:內部和訪客,各有自己的密碼和加密。", facts: () => M.SSIDS.map(s => [s.name, s.sec]) },
  guestnet: { text: "一位訪客的手機:可以連出去上網,但在內部網路被擋回。", facts: s => { const g = M.guestAt(at(s, 'guest')); return [['internet', g.a > 0.9 ? 'reached' : "途中"], ["內部伺服器", g.bounce > 0.5 ? 'blocked' : '—']]; } },
  internal: { text: "內部網路:最先設定,WPA3,WPS 關閉。", facts: () => [['SSID', M.SSIDS[0].name]] },
  guestcfg: { text: "訪客網路的額外限制。", facts: () => [["裝置上限", M.GUEST.devices], ['hours', M.GUEST.hours], ["強制入口網站", 'on'], ["內部存取", 'off']] },
  segs: { text: "三個區段:訪客、使用者和管理者,各有自己的範圍。", facts: () => [['segments', 3]] },
  intruder: { text: "未使用的連接埠上有一台不明裝置,接著經由寬鬆規則橫向移動。", facts: s => [['port', M.threatAt(at(s, 'threat')).ctl > 0.5 ? "設為關閉" : "啟用(未使用)"]] },
  walls: { text: "區段之間的邊界。設定錯誤時會留下漏洞;預設拒絕補上它,只有必要的服務能跨越。", facts: s => { const t = M.threatAt(at(s, 'threat')); return [["子網路之間", t.ctl > 0.5 ? "預設拒絕" : "漏洞:寬鬆的規則"], ["允許通過", t.ctl > 0.5 ? "只限列印" : 'anything']]; } },
  grid: { text: `${SB.net}/${SB.p}: ${SB.total} addresses, one tile each. Red: network addresses. Blue: broadcast addresses.`, facts: s => { const k = M.subnetAt(at(s, 'subnet')).k; return k === 0 ? [['addresses', SB.total], ['usable', SB.usable]] : k === 1 ? [['mask', `/${SB.half}`], ['subnets', 2], ["各自可用", M.usable(32 - SB.half)]] : [['A', `${A.net}/${A.p}: ${M.usable(A.n)} usable for ${A.h}`], ['B', `${B.net}/${B.p}: ${M.usable(B.n)} usable for ${B.h}`]]; } },
  camsw: { text: "一台交換器:三台已知主機,以及連接埠 4 上的一名攻擊者。", facts: () => M.CAM.legit.map(([p, m]) => [`port ${p}`, m]) },
  cam: { text: `CAM 表:MAC 位址 → 連接埠。這裡有 ${M.CAM.size} 筆項目。`, facts: s => { const m = M.macAt(at(s, 'mac')); return [['entries', `${M.camRows(m).length} of ${M.CAM.size}`], ['state', m.sec > 0.5 ? "連接埠 4 已過濾" : m.flood > 0.99 ? "已滿:fail-open" : 'normal']]; } },
  flood: { text: "來自連接埠 4 的訊框,每個都來自捏造的 MAC 位址。", facts: () => [["來自連接埠", M.CAM.attacker]] },
  perimeter: { text: "邊界防火牆:位於網際網路與內部網路之間;第一道防線,對所有流量套用範圍廣的規則。", facts: () => [["典型類型", "狀態檢測式或 NGFW"]] },
  dmz: { text: "受檢子網路(DMZ):安全性較低、用來放置對外服務的區域。", facts: () => [['hosts', "公開的網頁伺服器"]] },
  internalfw: { text: "內部防火牆:隔離敏感的區域網路,阻止從受檢子網路發動的橫向移動。", facts: () => [["從 DMZ 到區域網路", 'denied']] },
  hostfw: { text: "主機型防火牆:裝在會在不同網路間移動的筆電上的軟體。", facts: () => [['protects', "一台裝置"]] },
  aclwall: { text: "防火牆對進入的流量套用 ACL。", facts: s => { const a = M.aclAt(at(s, 'acl')), [pr, p] = M.ACL_PK[a.k], r = M.ACL[M.firstMatch(M.ACL, pr, p)]; return [['packet', `${pr} ${p}`], ['result', r[1]]]; } },
  aclrules: { text: "ACL 由上往下讀;第一條符合的規則決定結果。", facts: s => { const a = M.aclAt(at(s, 'acl')), [pr, p, nm] = M.ACL_PK[a.k], r = M.ACL[M.firstMatch(M.ACL, pr, p)]; return [['packet', `${nm}: ${pr} ${p}`], ["第一個符合的", `rule ${r[0]}`], ['action', r[1]]]; } },
  aclpk: { text: "進入的封包,每個對應一種服務。", facts: () => M.ACL_PK.map(([pr, p, n]) => [n, `${pr} ${p}`]) },
  fixdhcp: { text: `位址池已滿:下一台主機會給自己一個 APIPA 位址。把位址池擴大 ${M.FIX_POOL.grow} 就能解決。`, facts: () => [['before', M.APIPA], ['after', M.add(M.POOL.first, M.POOL.size)]] },
  fixwifi: { text: `牆後的一台筆電:${M.neg(M.SIGNAL.far)} dBm,低於 ${M.neg(M.SIGNAL.limit)}。移動 WAP 後升到 ${M.neg(M.SIGNAL.moved)} dBm。`, facts: s => { const f = M.fixAt(at(s, 'fix')); return [['signal', `${M.neg(f.k === 1 && f.fix > 0.5 ? M.SIGNAL.moved : M.SIGNAL.far)} dBm`], ["弱於", `${M.neg(M.SIGNAL.limit)} dBm`]]; } },
  fixpower: { text: `一個 ${M.POWER.nominal} V 迴路的電力日誌,每秒一筆讀數;UPS 使它穩定。`, facts: () => [["超出範圍的下降", M.POWER.dips], ['range', `${M.POWER.lo}–${M.POWER.hi} V`]] },
};
function network(a) { return M.network(a, TR.p); }
