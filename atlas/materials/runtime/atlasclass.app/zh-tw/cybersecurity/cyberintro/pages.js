// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every person, message, network and log is hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const sci = v => { const e = Math.floor(Math.log10(v)); return `${(v / 10 ** e).toFixed(1)} × 10<sup>${e}</sup>`; };
const time = s => s < 86400 ? `${(s / 3600).toFixed(1)} hours` : `${sci(s / M.YEAR_S)} years`;
const n0 = v => Math.round(v).toLocaleString('en-US');
const [KP, KF, KR] = M.KINDS;
const lst = a => `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;

export const PAGES = [
  {
    kicker: "第 1 章", title: "資訊安全入門", sub: "社交工程、密碼、公共 Wi-Fi 與 AI",
    body: `
      <p class="lede">攻擊者很少正面攻破系統。它會找最容易的入口：一個可以被說服去行動的人、一個可以被猜到的密碼、一個可以被偽造的網路。</p>
      <p>圖中依序對同一個目標施行三條這樣的途徑。一則為了讓目標點擊而設計的<b>訊息</b>（社交工程）；對弱密碼的一連串<b>猜測</b>（薄弱的身分驗證）；以及一個名稱幾乎和咖啡館相同的<b>假 Wi-Fi 網路</b>，把目標的流量交給攻擊者（公共 Wi-Fi）。</p>
      <p>本章是 AP 網路安全的第 1 單元，在課程架構中約 ${M.PERIODS} 堂課。內容包括社交工程（1.1）、密碼攻擊的跡象與更強的身分驗證（1.2）、攻擊者與對公共網路的攻擊（1.3）、攻擊者如何使用 AI（1.4），以及防禦者如何使用 AI（1.5）。</p>
      <p>本單元開啟了課程的三項技能：說明漏洞如何造成<b>風險</b>、找出<b>降低</b>風險的方法，以及從日誌中可疑活動的跡象（稱為<b>入侵指標</b>，IoC）<b>偵測</b>攻擊。考試是依技能而非單元配分：${lst(M.SKILLS)}各占選擇題部分的 ${M.SKILL_W}。</p>`,
    cam: { target: [ST.open - 0.2, 1.2, -0.6], az: -4, el: 26, dist: 44 }, lit: 'adversary', look: {}, scene: 'open',
    fig: "三條攻擊途徑",
  },
  {
    kicker: '1.1', title: "社交工程", sub: "操縱的是人，不是機器",
    body: `
      <p class="lede"><b>社交工程</b>攻擊利用心理手段操縱使用者，讓他們洩漏敏感資訊、下載惡意檔案，或點擊惡意連結。</p>
      <p>讓目標洩漏資訊稱為<b>誘導套話（elicitation）</b>。另外兩種行動，則是讓攻擊者得以進入目標的裝置，或是引導到一個目標會輸入密碼的頁面。</p>
      <p>社交工程可以當面進行，但更常透過<b>電子郵件</b>、<b>簡訊</b>或<b>社群媒體訊息</b>。圖中在每個管道各送出一則訊息，並顯示它想要的行動：透過 ${M.CHANNELS[0][1]}，${M.ACTIONS[0]}；透過 ${M.CHANNELS[1][1]}，${M.ACTIONS[1]}；透過 ${M.CHANNELS[2][1]}，${M.ACTIONS[2]}。</p>
      <p>不需要任何技術缺陷：只要目標照訊息的要求去做，攻擊就成功了。這就是為什麼防禦要從辨識訊息開始。</p>`,
    cam: { target: [ST.se - 0.2, 2.2, 0], az: -4, el: 8, dist: 40 }, lit: 'channels', look: {}, scene: 'se',
    fig: "三個管道，三種行動",
  },
  {
    kicker: '1.1', title: "恐嚇與緊迫感", sub: "為什麼人會不經思考就行動",
    body: `
      <p class="lede">攻擊者常用兩種心理手段。<b>恐嚇</b>是以負面後果威脅目標，要他們服從。<b>緊迫感</b>則是製造理由，讓目標必須儘快行動。</p>
      <p>兩者都依賴常見的心理原理。恐嚇利用人天生對負面後果的排斥：藉由把注意力引向這些後果，攻擊者用<b>恐懼</b>促使目標行動。緊迫感利用人面對時效性需求時天生快速反應的傾向：感到被逼著回應的目標，<b>不會花時間</b>去想這個行動是否合理或安全。</p>
      <p>圖中依序亮起一封假設的網路釣魚郵件的各個線索：</p>
      ${pre(M.EMAIL)}
      <p>緊迫感：「${M.DEADLINE_H} 小時內」，出現在主旨，正文中又出現一次。恐嚇：帳號被「永久刪除」，檔案「遺失」。還有另外兩項指標：寄件者的網域 <code>papertrai1-support.example</code> 用數字 1 取代字母 l，仿冒真正的 <code>papertrail.example</code>，而連結指向的就是這個仿冒網域。</p>
      <p>安全的做法是慢下來：不要使用訊息中的連結；自己前往真正的網站或應用程式去確認。</p>`,
    cam: { target: [ST.cues + 0.9, 2.4, 0], az: 0, el: 6, dist: 50 }, lit: 'cuetags', look: {}, scene: 'cues',
    fig: "網路釣魚郵件的線索",
  },
  {
    kicker: '1.1', title: "受害者失去什麼", sub: "資訊、驗證碼，以及裝置的控制權",
    body: `
      <p class="lede">社交工程攻擊造成的損害，取決於受害者交出了什麼。</p>
      <p>可能導致冒充的<b>個人資訊</b>：姓名、電話號碼、地址、工作地點、寵物的名字、生日。這些正是許多網站用來驗證身分的<b>驗證問題</b>。圖中受害者的 ${M.INFO.map(([k]) => k).join(', ')} 落到攻擊者手中，攻擊者用「${M.CHALLENGE.a}」回答「${M.CHALLENGE.q}」。</p>
      <p><b>安全資訊</b>，例如<b>一次性密碼</b>（OTP）或登入驗證碼。有了驗證碼 ${M.OTP}，攻擊者就能<b>以受害者的身分</b>登入服務。</p>
      <p><b>惡意軟體。</b>下載或點擊可能在裝置上安裝惡意軟體、竊取網頁瀏覽器中的資訊（這裡是 ${lst(M.STOLEN)}），或把受害者導向一個會擷取其登入憑證的網站。</p>`,
    cam: { target: [ST.impact, 2.2, 0], az: 0, el: 8, dist: 36 }, lit: 'handed', look: {}, scene: 'impact',
    fig: "資訊、驗證碼、惡意軟體",
  },
  {
    kicker: '1.2', title: "密碼攻擊的跡象", sub: "閱讀帳號的登入日誌",
    body: `
      <p class="lede">在<b>線上密碼攻擊</b>中，攻擊者利用常見密碼、常見的密碼模式或被竊的密碼，嘗試登入裝置或服務。</p>
      <p>在登入日誌中的跡象有：<b>短時間內大量失敗嘗試</b>、<b>異常時間</b>的登入嘗試，以及來自<b>陌生裝置</b>的嘗試。</p>
      <p>一個假設帳號的活動：</p>
      ${pre([M.LOG_HEAD, ...M.LOG.map(M.logLine)])}
      <p>擁有者從一台已知的筆電於 ${M.HOME.ip}、週末和晚上登入（圖中的藍色）。接著，在某個週二清晨，一台陌生裝置於 ${M.ATTACK.ip} 發出 ${M.failsFrom(M.ATTACK.ip)} 次失敗嘗試，每次相隔 ${M.ATTACK.every} 秒，從第一次到最後一次共 ${M.BURST_S} 秒：所有跡象同時出現（紅色）。隨後的成功登入是日誌中最糟的一行：攻擊成功了，這個帳號不再只屬於擁有者。</p>
      <p>這麼規律的一波嘗試是腳本，不是人在打字。依 IP 位址與每分鐘統計失敗次數，防禦者就能發現它。</p>`,
    cam: { target: [ST.log - 1.6, 3.2, 0], az: 0, el: 4, dist: 64 }, lit: 'burst', look: {}, scene: 'log',
    fig: "一波失敗的登入",
  },
  {
    kicker: '1.2', title: "薄弱的身分驗證", sub: "模式，以及由一個人的生活建成的字典",
    body: `
      <p class="lede">許多人建立密碼時會使用常見的模式，而攻擊者很清楚這些模式。</p>
      <p>這些模式：以一兩個單字開頭，加上兩位數的數字（常是年份），並在結尾放一個特殊字元；包含家人或寵物的名字；包含對自己有特殊意義的日期。</p>
      <p>所以攻擊者會用蒐集到的目標個人資訊（生日、紀念日、寵物和家人的名字）建立一份可能密碼的<b>字典</b>，再由<b>自動化工具</b>一個接一個地送出。</p>
      <p>圖中攻擊者知道一位假設目標的寵物（${M.TARGET.pet}）、姊妹（${M.TARGET.sister}）以及出生年月（${M.TARGET.month}/${M.TARGET.born}）。${D()} 產生 ${M.DICT.length} 個候選密碼。目標的密碼 ${M.SECRET} 完全符合這個模式：它是第 ${M.HIT + 1} 次猜測。</p>`,
    cam: { target: [ST.dict - 0.9, 2.6, 0], az: 0, el: 6, dist: 52 }, lit: 'dictionary', look: {}, scene: 'dict',
    fig: "由個人資訊建成的字典",
  },
  {
    kicker: '1.2', title: "長、隨機且唯一", sub: "字典找不到的密碼",
    body: `
      <p class="lede">使用者應建立<b>長</b>、<b>隨機</b>且<b>唯一</b>的密碼，並避免使用名字、日期，或其他對個人有意義的單字或數字。</p>
      <p>又長又隨機，會讓猜測變得毫無希望。圖中計算攻擊者必須嘗試的密碼數量（對數刻度），假設每秒猜 ${M.RATE.toLocaleString('en-US')} 次；平均來說，正確的那個會在走到一半時出現：</p>
      ${tbl(['password', 'possible', "平均時間"], M.KINDS.map(k => [`${k.name}<br><code>${esc(k.ex)}</code>`, `${k.how} = ${sci(k.count)}`, time(M.avgSeconds(k))]))}
      <p>這種模式在 ${time(M.avgSeconds(KP))} 內就被攻破，而由目標自己的單字建成的字典還要小得多。五個隨機單字則需要約 ${time(M.avgSeconds(KF))}。</p>
      <p><b>唯一</b>很重要，因為被竊的密碼會被拿去其他網站試：從被入侵的網站重複使用的密碼，根本不是猜測。</p>
      <p><b>密碼管理員</b>可以產生並儲存強密碼（例如那 16 個隨機字元），使用者也可以為自己的帳號建立又長又唯一的<b>密碼短語</b>。</p>`,
    cam: { target: [ST.strength + 0.2, 2.2, 0], az: 0, el: 6, dist: 30 }, lit: 'krandom', look: {}, scene: 'strength',
    fig: "要嘗試多少個密碼",
  },
  {
    kicker: '1.2', title: "多重要素驗證", sub: "光靠密碼是不夠的",
    body: `
      <p class="lede">在可以使用時，使用者應啟用<b>多重要素驗證</b>（MFA），它除了密碼之外，還要求額外的身分證明，例如一次性驗證碼。</p>
      <p>MFA 是額外的一層安全防護：光是猜到、被釣走或被竊的密碼，已經打不開帳號了。</p>
      <p>圖中把同一個登入表單跑兩次。持有被盜密碼的攻擊者通過了第一步，接著被要求輸入傳到擁有者手機的驗證碼，而攻擊者沒有：被拒絕。擁有者輸入同樣的密碼，接著輸入手機上的驗證碼（${M.MFA_CODE}，假設）：登入成功。</p>
      <p>MFA 是 1.1 的攻擊會索取一次性驗證碼的原因之一。把驗證碼唸給攻擊者聽的受害者，連第二個因素也一併交了出去：真正的服務絕不會索取它。</p>`,
    cam: { target: [ST.mfa - 0.2, 2.0, 0], az: 0, el: 8, dist: 28 }, lit: 'factor', look: {}, scene: 'mfa',
    fig: "被盜的密碼，接著是驗證碼",
  },
  {
    kicker: '1.3', title: "攻擊者", sub: "技能與動機",
    body: `
      <p class="lede">攻擊者可以依<b>技能等級</b>來分類。</p>
      <p><b>低技能攻擊者</b>依賴他人製作、可在網路上購買的惡意網路工具。他們使用的工具利用的是<b>已知漏洞</b>。</p>
      <p><b>高技能攻擊者</b>能製作新的惡意網路工具，或修改既有的工具以適應新的防禦技術與工具。他們也能發現尚未公開記載的漏洞，稱為<b>零時差漏洞</b>。</p>
      <p>圖中低技能的攻擊者買了一個工具，用在系統 ${M.KNOWN_VULNS} 個已知漏洞中的一個；高技能的攻擊者則自己打造工具，並找到一個沒有人列出過的漏洞。</p>
      <p>攻擊者也有各式各樣的<b>動機</b>：${lst(M.MOTIVES)}。攻擊者是誰、為什麼這麼做，能讓防禦者知道他們可能攻擊什麼、攻擊得多猛烈。</p>`,
    cam: { target: [ST.adv - 1.4, 2.2, 0], az: 0, el: 10, dist: 50 }, lit: 'highskill', look: {}, scene: 'adv',
    fig: "低技能與高技能",
  },
  {
    kicker: '1.3', title: "邪惡雙子", sub: "一個外觀相似的無線網路",
    body: `
      <p class="lede">在<b>邪惡雙子</b>攻擊中，攻擊者架設自己的無線存取點（WAP），並使用與目標網路相似或相同的服務集識別碼（SSID），也就是網路名稱。</p>
      <p>受害者可能在不知情的情況下選擇並連上邪惡雙子，讓攻擊者得以擷取他們的網路流量。圖中某家咖啡館的網路（假設）叫「${M.SSID.real}」；攻擊者在它旁邊架設的叫「${M.SSID.twin}」。筆電連上了這個雙子，每個封包都經過攻擊者之手。</p>
      <p>攻擊者能讀到什麼，取決於通訊協定。它<b>無法讀取使用 HTTPS 這類加密協定的流量</b>：那些封包仍然保持密封。未加密的 <b>DNS 查詢</b>（筆電詢問 ${M.DNSQ} 在哪裡）則可以被讀取，並顯示受害者造訪了哪些網站。</p>
      <p>防禦方法：確認你要連上的任何無線網路，其名稱和你打算加入的網路名稱<b>完全相符</b>。假網路還可能顯示假的登入頁面（強制入口網頁），要求輸入帳號密碼；千萬不要給它。</p>`,
    cam: { target: [ST.twin - 0.6, 1.2, 0.4], az: -4, el: 30, dist: 44 }, lit: 'eviltwin', look: {}, scene: 'twin',
    fig: "一個邪惡雙子",
  },
  {
    kicker: '1.3', title: "干擾與尋網駕駛", sub: "另外兩種無線攻擊",
    body: `
      <p class="lede">在<b>干擾（jamming）</b>攻擊中，攻擊者以與無線網路相同頻率範圍的強電磁（EM）訊號淹沒某個區域。</p>
      <p>干擾訊號會阻止存取點（AP）與其使用者之間的正常流量。使使用者無法存取資源的攻擊，稱為<b>阻斷服務</b>（DoS）攻擊。圖的左側，干擾器開啟時，使用者的流量就停止了。</p>
      <p>在<b>尋網駕駛（war driving）</b>攻擊中，攻擊者開車或步行繞著目標，試圖偵測無線網路的<b>信標</b>，也就是存取點發出的公告。</p>
      <p>偵測到的訊號讓攻擊者得知所用無線網路的類型（這裡是假設的「${M.BEACON.ssid}」，${M.BEACON.security}），並顯示訊號延伸到<b>實體建築之外</b>的範圍。右側，汽車在繞行一圈中約有 ${Math.round(M.HEARD_FRAC * 100)}% 的時間聽得到員工網路，而且全都在牆外：攻擊者不必進門就能在這些地方下手。</p>`,
    cam: { target: [ST.jam + 1.0, 0.6, 0], az: -2, el: 38, dist: 64 }, lit: 'jammer', look: {}, scene: 'jam',
    fig: "一台干擾器；一輛監聽信標的車",
  },
  {
    kicker: '1.3', title: "在公共 Wi-Fi 上保護資料", sub: "加密與 VPN",
    body: `
      <p class="lede">大多數網際網路協定都經過加密，以保護網路流量。但並非所有流量都有加密，所以個人可以衡量<b>資料的敏感程度</b>，來決定要不要加入未加密的 Wi-Fi 網路。</p>
      <p>有些資料（例如 <b>DNS 查詢</b>）在未加密的網路上可能很脆弱：附近的任何人或網路的擁有者，都可能得知正在造訪哪些網站。</p>
      <p>個人可以考慮使用<b>虛擬私人網路</b>（VPN），它會把所有流量加密後送到 VPN 營運者的系統。圖中，流量在通道內經過咖啡館的存取點與服務供應商，而它們只看得到加密過的資料。</p>
      <p>VPN 並不會讓流量對所有人都隱形。流量會在 VPN 伺服器解密：<b>VPN 供應商看得到流量</b>。VPN 把信任從咖啡館與服務供應商，轉移給了 VPN 營運者。</p>
      <p>綜合起來，這些習慣是：只加入名稱與你想連的網路完全相符的網路，優先使用 HTTPS 等加密連線，並在資料重要時使用 VPN。</p>`,
    cam: { target: [ST.vpn, 0.8, 0], az: -4, el: 20, dist: 50 }, lit: 'tunnel', look: {}, scene: 'vpn',
    fig: "VPN 通道",
  },
  {
    kicker: '1.4', title: "AI 複製的聲音", sub: "冒充，以及共用暗號",
    body: `
      <p class="lede">攻擊者可以使用 AI 驅動的工具，利用某人現有的<b>聲音與影像樣本</b>，製作出那個人的數位分身。</p>
      <p>有了它，攻擊者可以在電話上，甚至在視訊通話中冒充某人，造成財務損失，或導致敏感或私人資訊外洩。隨著越來越多組織採用<b>語音身分驗證</b>，聲音冒充的潛在影響也更大。</p>
      <p>圖中（假設），一位青少年 ${M.VOICE_S} 秒的聲音（來自 ${M.POSTS} 則公開影片貼文）就足以讓工具複製。複製出來的聲音打電話給一位親戚，驚慌地要保釋金。</p>
      <p>防範方法：與親密的朋友和親戚建立<b>共用暗號</b>，也就是只有你們兩人知道的暗語或短句，在高風險的情況下用來互相驗證身分。親戚要求說出暗語，複製的聲音就答不出來。</p>
      <p>並且啟用 <b>MFA</b>：如果攻擊者複製聲音來進入採用語音驗證的系統，要求第二個因素仍能把他們擋在門外。</p>`,
    cam: { target: [ST.clone - 1.4, 2.6, 0], az: 0, el: 6, dist: 50 }, lit: 'fakecall', look: {}, scene: 'clone',
    fig: "複製的聲音打來電話",
  },
  {
    kicker: '1.4', title: "攻擊中的生成式 AI", sub: "網路釣魚、資料洩漏、下毒與偵察",
    body: `
      <p class="lede">生成式 AI 工具，例如<b>大型語言模型</b>（LLM），在幾個方面幫助攻擊者。</p>
      <p><b>用任何語言進行網路釣魚。</b>不自然的語言曾是識破非母語者所寫網路釣魚訊息的線索。有了 LLM，任何目標語言的訊息讀起來都像是母語者寫的，這個線索就消失了。</p>
      <p><b>擷取資訊。</b>攻擊者可以設計提示，從 LLM 擷取安全或敏感的資訊；這些資訊可能來自<b>使用者輸入</b>，也可能來自訓練模型所用的大型資料集。<b>下毒。</b>攻擊者可以發布或修改含有錯誤資訊的網站，使其被納入 LLM 的訓練集，讓模型複述這些錯誤（圖中是一組假的客服專線號碼）。</p>
      <p><b>偵察與程式碼。</b>AI 工具可以掃描網際網路，蒐集目標在社群媒體與公開網站上發布的內容，而 AI 程式設計工具可以協助撰寫新的惡意軟體、修改應用程式程式碼使其帶有惡意，或在大型程式碼庫中找出漏洞。</p>
      <p>防範方法：不要把個人或敏感資料輸入聊天機器人或虛擬助理等 AI 工具（有些會把使用者輸入回饋到訓練中），並仔細評估 AI 的輸出，以信譽良好、穩定、非 AI 的來源加以查證。</p>`,
    cam: { target: [ST.llm - 1.0, 2.8, 0], az: 0, el: 6, dist: 50 }, lit: 'llm', look: {}, scene: 'llm',
    fig: "被拿來對付使用者的 LLM",
  },
  {
    kicker: '1.5', title: "防禦中的 AI，與審查者", sub: "設定、程式碼與偵測規則",
    body: `
      <p class="lede">防禦者也使用 AI 驅動的工具，而且規則每次都一樣：由有專業知識的人先審查建議，才能採用。</p>
      <p>AI 工具可以檢視<b>安全設定</b>（例如防火牆規則和存取控制），並建議更安全的選項：由有專業知識的<b>資安技術員</b>檢查。它們可以分析<b>應用程式程式碼</b>以找出漏洞並建議緩解措施：由有專業知識的<b>程式設計師</b>審查。它們可以建議<b>自動化偵測系統的規則</b>：在加入之前，由有專業知識的<b>偵測工程師</b>審查。</p>
      <p>圖中（假設），一個工具提出 ${M.RECS.length} 項建議：</p>
      ${tbl(['recommendation', "審查者", 'result'], M.RECS.map(r => [`${r.kind}: ${r.text}`, r.who, r.ok ? 'approved' : 'rejected']))}
      <p>其中 ${M.APPLIED} 項是妥當的，會進入正式系統。最後一項會讓所有使用者都無法存取檔案伺服器，所以技術員將它退回。工具很快；審查者則知道系統是拿來做什麼的。</p>`,
    cam: { target: [ST.review - 0.8, 2.2, 0], az: 0, el: 10, dist: 46 }, lit: 'reviewer', look: {}, scene: 'review',
    fig: "每項建議都經過審查",
  },
  {
    kicker: '1.5', title: "更快、更準確的偵測", sub: "數百萬筆事件，少數幾則警報",
    body: `
      <p class="lede">網路上每天發生的數百萬筆數位事件中，有些很可能是攻擊者在動手。人類無法仔細檢查所有事件。</p>
      <p>一個假設的網路每天記錄 ${n0(M.EVENTS)} 筆事件。一位分析師每分鐘仔細看一筆，在 ${M.SHIFT_H} 小時的班次中能看 ${M.PER_SHIFT} 筆：一天的事件需要 ${n0(M.DAYS_ALL)} 個班次。</p>
      <p>AI 驅動的工具可以經過<b>訓練</b>，快速分析數位事件，把可能是惡意的與無害的分開。如果這個工具標記了 ${(M.FLAG_RATE * 100).toFixed(2)}% 的事件，那就是每天 ${n0(M.FLAGGED)} 筆：剛好是一位分析師一個班次的量。</p>
      <p>這些工具可以被設定成在偵測到可能是惡意的活動時，<b>警示</b>人類的網路安全人員，或依活動類型採取<b>特定的矯正行動</b>：圖中是封鎖位址 ${M.BLOCKED_IP}。</p>
      <p>這樣一來，威脅偵測與回應團隊就能抓到惡意活動並迅速介入，防止數位基礎設施與資料遭受損失、傷害、損壞與破壞。</p>`,
    cam: { target: [ST.triage - 2.4, 1.6, 0], az: 0, el: 14, dist: 46 }, lit: 'sorter', look: {}, scene: 'triage',
    fig: "被分類成警報的事件",
  },
];
function D() { return `${M.D_WORDS.length} 個單字 × ${M.D_NUMS.length} 個數字（${M.D_NUMS.join(', ')}）× ${M.D_SYMS.length} 個符號（${M.D_SYMS.join(' ')}）`; }

const at = (s, k) => M.U(s, k);
export const PLATES = {
  target: { text: "目標：一個人與一台筆電。每條途徑都是透過這個人、一個密碼，或網路來進行。", facts: () => [['avenues', M.AVENUES.length]] },
  adversary: { text: "攻擊者：嘗試最容易的入口。", facts: s => [['now', M.AVENUES[M.openAt(at(s, 'open')).k][2]]] },
  msg: { text: "社交工程：一則為了讓目標點擊、下載或洩漏資訊而設計的訊息。", facts: () => [["單元主題", '1.1']] },
  login: { text: "薄弱的身分驗證：自動化工具不斷猜測，直到密碼命中。", facts: () => [["單元主題", '1.2']] },
  wifi: { text: "公共 Wi-Fi：一個名稱和咖啡館相似、由攻擊者經營的網路。", facts: () => [['real', `“${M.SSID.real}”`], ['fake', `“${M.SSID.twin}”`]] },
  seadv: { text: "攻擊者用心理手段影響目標的行為。", facts: () => [['tactics', "恐嚇、緊迫感"]] },
  victim: { text: "目標被要求採取一個行動。", facts: () => M.ACTIONS.map((a, i) => [`${i + 1}`, a]) },
  channels: { text: "社交工程常透過電子郵件、簡訊或社群媒體訊息進行；也可以當面進行。", facts: s => [['now', M.CHANNELS[M.seAt(at(s, 'se')).k][1]]] },
  action: { text: "攻擊者想要的：資訊（誘導套話）、惡意下載，或點擊惡意連結。", facts: s => [['now', M.ACTIONS[M.seAt(at(s, 'se')).k]]] },
  email: { text: "一封假設的網路釣魚郵件。服務與兩個網域都是虛構的（.example 是保留給範例使用的）。", facts: () => [['sender', 'papertrai1-support.example'], ["真正的網域", 'papertrail.example']] },
  cuetags: { text: "指標：緊迫感與恐嚇（手段）、仿冒的寄件者與仿冒的連結。", facts: s => { const c = M.CUES[M.cuesAt(at(s, 'cues')).k]; return [['cue', c.kind], ['what', c.what]]; } },
  clock: { text: "緊迫感：要你現在就行動的理由，讓你來不及停下來檢查。", facts: () => [['deadline', `${M.DEADLINE_H} hours`]] },
  victim2: { text: "受害者交出了某樣東西：資訊、驗證碼，或是執行惡意軟體的一次點擊。", facts: s => [['now', M.IMPACTS[M.impactAt(at(s, 'impact')).k]]] },
  adv2: { text: "然後攻擊者就以受害者的身分行動。", facts: () => [["驗證問題的答案", M.CHALLENGE.a], ["一次性驗證碼", M.OTP]] },
  account: { text: "受害者的帳號：驗證問題與一次性驗證碼擋在帳號與攻擊者之間，直到受害者把它們交出去。", facts: () => [['challenge', M.CHALLENGE.q]] },
  handed: { text: "交出什麼決定了影響：冒充、以受害者身分登入，或是裝置執行惡意軟體。", facts: () => [['information', M.INFO.map(([k]) => k).join(', ')], ['code', M.OTP], ['malware', M.MALWARE]] },
  logbook: { text: "一個假設帳號的登入日誌：日期與時間、IP 位址、裝置、結果。", facts: () => [['entries', M.LOG.length], ['failed', M.LOG.filter(e => !e.ok).length]] },
  burst: { text: "線上密碼攻擊的跡象全部同時出現：短時間內大量失敗、在異常的時間、來自陌生裝置。", facts: () => [["IP 位址", M.ATTACK.ip], ["失敗的嘗試", M.failsFrom(M.ATTACK.ip)], ['over', `${M.BURST_S} s`], ['then', "一次成功"]] },
  known: { text: "擁有者自己的登入：一台已知的筆電，在晚上與週末。", facts: () => [["IP 位址", M.HOME.ip], ['device', "一台已知的筆電"]] },
  personal: { text: "蒐集到的目標個人資訊（假設）。", facts: () => [['pet', M.TARGET.pet], ['sister', M.TARGET.sister], ['born', `${M.TARGET.month}/${M.TARGET.born}`]] },
  pattern: { text: "常見的模式：一兩個單字、兩位數的數字（常是年份）、結尾一個特殊字元。", facts: () => [['example', M.SECRET]] },
  dictionary: { text: "目標的單字、數字與常見符號的所有組合。", facts: () => [['candidates', M.DICT.length], ["正確的那個", `number ${M.HIT + 1}`]] },
  tool: { text: "自動化工具一個接一個送出候選密碼。", facts: s => { const d = M.dictAt(at(s, 'dict')); return [["目前已猜的次數", d.open ? M.HIT + 1 : Math.max(0, d.guess + 1)]]; } },
  tlogin: { text: "目標的登入。猜中相符的那個，它就打開了。", facts: s => [['state', M.dictAt(at(s, 'dict')).open ? `被 ${M.SECRET} 開啟` : 'locked']] },
  kpattern: { text: `常見的模式：${KP.how}。`, facts: () => [['possible', sci(KP.count)], ["平均時間", time(M.avgSeconds(KP))]] },
  kphrase: { text: `由五個隨機單字組成的密碼短語：${KF.how.replace(/<[^>]+>/g, '')}。`, facts: () => [['possible', sci(KF.count)], ["平均時間", time(M.avgSeconds(KF))]] },
  krandom: { text: "十六個隨機字元，就像密碼管理員會產生的那樣。", facts: () => [['possible', sci(KR.count)], ["平均時間", time(M.avgSeconds(KR))]] },
  form: { text: "使用 MFA 的登入：先輸入密碼，再輸入一次性驗證碼。", facts: s => { const m = M.mfaAt(at(s, 'mfa')); return [['who', m.side ? 'owner' : 'adversary'], ['result', m.end > 0.5 ? (m.side ? "已登入" : 'denied') : '…']]; } },
  mfaadv: { text: "持有被盜密碼的攻擊者。沒有第二個因素，光有密碼是不夠的。", facts: () => [['has', 'password'], ['lacks', "驗證碼"]] },
  owner: { text: "擁有者兩個因素都有：密碼，以及接收驗證碼的手機。", facts: () => [['code', M.MFA_CODE]] },
  factor: { text: "第二個因素：傳到擁有者手機的一次性驗證碼，額外的身分證明。", facts: () => [['code', M.MFA_CODE]] },
  system: { text: "一個有已知漏洞的系統，以及一個未公開記載的漏洞。", facts: () => [['known', M.KNOWN_VULNS], ['undocumented', 1]] },
  zeroday: { text: "零時差漏洞：高技能攻擊者發現的未公開記載漏洞。", facts: () => [['documented', 'no']] },
  lowskill: { text: "低技能：依賴他人製作、在網路上購買的工具，這些工具利用的是已知漏洞。", facts: () => [['tool', 'bought'], ['target', "已知漏洞"]] },
  highskill: { text: "高技能：製作或修改工具以適應新的防禦，並且能發現零時差漏洞。", facts: () => [['tool', "自行打造或修改"], ['target', "也包括零時差漏洞"]] },
  twinlaptop: { text: "顧客的筆電：它依名稱連上被告知的網路。", facts: () => M.NEARBY.map((n, i) => [`network ${i + 1}`, n]) },
  realap: { text: "咖啡館真正的存取點（假設）。", facts: () => [['SSID', M.SSID.real]] },
  eviltwin: { text: "邪惡雙子：攻擊者自己的存取點，SSID 與真的相似。透過它傳送的一切都可能被擷取。", facts: () => [['SSID', M.SSID.twin], ["差異在於", "一個連字號"]] },
  internet: { text: "網際網路的其餘部分：雙子會把流量轉送出去，所以受害者什麼都沒察覺。", facts: () => [] },
  traffic: { text: "HTTPS 封包保持密封：攻擊者無法讀取。未加密的 DNS 查詢則可以被讀取。", facts: s => { const u = at(s, 'twin'); let k = -1; for (let j = 0; j < M.TWIN_PK; j++) if (M.twinPacket(u, j) >= 0) k = j; return [['packet', k < 0 ? '—' : M.isHttps(k) ? "HTTPS：無法讀取" : `DNS: ${M.DNSQ}`]]; } },
  jamnet: { text: "一個無線網路：一個存取點，以及使用者的裝置。", facts: s => [['traffic', M.jamAt(at(s, 'jam')).jam > 0.5 ? 'blocked' : 'flowing']] },
  jammer: { text: "干擾器以網路頻率範圍內的強電磁訊號淹沒該區域：阻斷服務。", facts: s => [['jamming', M.jamAt(at(s, 'jam')).jam > 0.5 ? 'on' : 'off']] },
  building: { text: "目標的建築。其員工網路的訊號延伸到牆外（陰影處）。", facts: () => [['SSID', M.BEACON.ssid], ['security', M.BEACON.security]] },
  wardriver: { text: "尋網駕駛者繞著目標開車，監聽信標。", facts: s => { const p = M.lapPoint(at(s, 'jam')); return [['beacon', M.heard(p) ? 'heard' : "未聽到"], ["聽到的路程比例", `${Math.round(M.HEARD_FRAC * 100)}%`]]; } },
  hops: { text: "你的流量前往網站的路徑：咖啡館的存取點、服務供應商、VPN 伺服器。", facts: () => M.VPN_HOPS.map(([, n], i) => [`${i + 1}`, n]) },
  tunnel: { text: "VPN 會加密所有流量，直到 VPN 營運者的系統為止。", facts: () => [["加密範圍超過", "咖啡館、服務供應商"], ["可讀取於", "VPN 伺服器"]] },
  vpnpk: { text: "你的流量：封在通道內，在 VPN 伺服器之後可被讀取，包括被 VPN 供應商讀取。", facts: () => [] },
  posts: { text: "公開影片貼文：任何人都能蒐集的聲音樣本（假設）。", facts: () => [...M.SAMPLE_S.map((v, i) => [`post ${i + 1}`, `${v} s`]), ['total', `${M.VOICE_S} s`]] },
  voicetool: { text: "一個 AI 驅動的工具，能根據樣本建立聲音的數位複本。", facts: () => [] },
  fakecall: { text: "複製的聲音打給一位親戚並要錢。", facts: () => [["聽起來像", "與目標一模一樣"]] },
  relative: { text: "親戚聽到熟悉的聲音，所以聲音本身不能證明什麼。", facts: () => [] },
  secret: { text: "共用暗號：只有兩人知道的字或短句，在高風險的通話中被要求說出來。", facts: () => [["複製的聲音知道它", 'no']] },
  llm: { text: "大型語言模型：以大型資料集訓練，在某些工具中也用使用者的提示來訓練。", facts: s => [['step', M.LLM_STEPS[M.llmAt(at(s, 'llm')).k]]] },
  webpages: { text: "可能成為訓練資料的網頁。其中一個被植入了錯誤資訊。", facts: () => [['planted', M.FALSE_FACT]] },
  prompt: { text: "使用者含有個人資料的提示，有些工具會保留下來做訓練。", facts: () => [['typed', M.PROMPT_SECRET]] },
  llmadv: { text: "攻擊者設計提示，把敏感資訊重新挖出來。", facts: () => [] },
  phish: { text: "由 LLM 寫成的網路釣魚：任何語言都流暢，所以不自然的用詞不再能露出破綻。", facts: () => M.LANGS.map(([l, t]) => [l, t]) },
  aitool: { text: "一個 AI 驅動的工具，正在檢視防火牆規則、存取控制、程式碼與偵測規則。", facts: () => [['recommendations', M.RECS.length]] },
  reviewer: { text: "一位有專業知識的人在採用之前檢查每項建議。", facts: s => { const r = M.RECS[M.reviewAt(at(s, 'review')).k]; return [['reviewer', r.who], ['decision', r.ok ? 'approved' : 'rejected']]; } },
  production: { text: "正式系統：只有經過審查、核准的變更才會進入。", facts: () => [['applied', `${M.APPLIED} of ${M.RECS.length}`]] },
  rec: { text: "一項正在傳遞中的建議。", facts: s => { const r = M.RECS[M.reviewAt(at(s, 'review')).k]; return [[r.kind, r.text]]; } },
  events: { text: "網路所記錄的事件：登入、連線、檔案讀取（假設的數字）。", facts: () => [["一天", n0(M.EVENTS)], ["讀完全部所需的分析師班次", n0(M.DAYS_ALL)]] },
  sorter: { text: "一個 AI 驅動的工具，經過訓練，能快速把可能是惡意的事件與無害的事件分開。", facts: () => [['flagged', `${(M.FLAG_RATE * 100).toFixed(2)}%`], ["每日警報數", n0(M.FLAGGED)]] },
  alerts: { text: "被分類為可能是惡意的事件，作為警報送出。", facts: () => [["一天", n0(M.FLAGGED)]] },
  analyst: { text: "資安分析師：一個班次能檢查幾百筆事件，而不是數百萬筆。", facts: () => [["每班次", M.PER_SHIFT]] },
  response: { text: "工具針對某一類活動自行採取的矯正行動：封鎖來源。", facts: () => [['blocked', M.BLOCKED_IP]] },
};
