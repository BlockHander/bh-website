// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const r0 = Math.round;
const H = `${M.HIGH[0]}–${M.HIGH[1]}%`;
const S = M.STORE, L = M.LOCK;
const sup = n => [...String(n)].map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).join('');
const sci = x => { const e = Math.floor(Math.log10(x)); return `${(x / 10 ** e).toFixed(1)} × 10${sup(e)}`; };
const span = M.span;
const pwRows = M.PWS.map(p => [`<code>${p}</code>`, p.length, `${M.poolOf(p)}${sup(p.length)} ≈ ${sci(M.combos(p))}`, span(M.worst(p))]);
const procRows = M.PROCS.map(([n, c, r]) => [n, `${c}%`, `${r.toFixed(1)} GB`]);

export const PAGES = [
  {
    kicker: "第 1 章", title: "管理我的連線", sub: "單一裝置:修復、連線、保護",
    body: `
      <p class="lede">你打開筆電,想完成一份專題,同時串流播放一部影集。應用程式很慢,影片一直在緩衝。你要從哪裡下手?</p>
      <p>不是用猜的。這張圖會逐一檢查筆電的各項讀數:CPU ${M.G0.cpu}%、RAM ${M.G0.ram}%、可用儲存空間 ${M.G0.free}%、Wi-Fi 4 格中的 ${M.G0.bars} 格(假設的數值)。只有 RAM 超出正常範圍。關掉不需要的應用程式後降到 ${M.G0.ramFixed}%,影片就能播放了。</p>
      <p>這就是本章的主線:用診斷工具找出根本原因,用最簡單可行的方法修復,再確認修好了。</p>
      <p>這是 AP Networking 的第 1 單元<b>管理我的連線</b>,四個單元中的第一個。每個單元都把規模放大一層:這裡是單一裝置,接著是多人共用的小型辦公室或家用網路(第 2 單元)、由許多連線組成的網路(第 3 單元),以及網路與網路之間的全球連線(第 4 單元)。每個單元都在各自的規模上做疑難排解、設定與保護。</p>
      <p>第 1 單元有四個主題:裝置的疑難排解(1.1)、把裝置連上無線網路並發揮最佳效能(1.2)、裝置的安全可能出什麼問題(1.3),以及如何鎖緊防護(1.4)。</p>
`,
    cam: { target: [ST.device - 0.9, 3.4, 0], az: -4, el: 22, dist: 50 }, lit: 'gauges0', look: {}, scene: 'device',
    fig: "檢查一台變慢的筆電",
  },
  {
    kicker: '1.1', title: "疑難排解的流程", sub: "蒐集、推論、排序、實作、驗證",
    body: `
      <p class="lede">使用者常會碰到變慢或連不上的裝置與網路。原因很少一眼就看得出來,因為電腦與網路是由許多層彼此依賴的硬體和軟體組成的。</p>
      <p><b>先做快速修復。</b>許多問題用簡單又常見的辦法就能解決,例如重新啟動或檢查實體連線。在啟動完整流程之前先試試這些:可以節省時間、精力與資源。</p>
      <p><b>1. 蒐集資訊</b>以確認問題:使用者回報了什麼、什麼東西不能用了,以及問題在什麼情況下發生。</p>
      <p><b>2. 建立可能原因的理論</b>,運用診斷工具與技巧。縮小原因的範圍,解決方案的範圍也隨之縮小。許多裝置內建疑難排解工具,可以檢查各項設定。</p>
      <p><b>3. 依時間、難度與費用排列可能的解決方案</b>,並先測試簡單、不會造成中斷的方案:</p>
      ${tbl(['solution', 'time', 'difficulty', 'expense'], M.RANKED)}
      <p><b>4. 實作</b>選定的解決方案,然後<b>5. 驗證</b>裝置或系統是否已恢復正常運作。</p>
      <p>如果沒有,可能是<b>不只一個問題</b>,或是找錯了根本原因。繼續進行:實作下一個解決方案、<b>記錄</b>每個步驟、再次驗證。圖中,靠近存取點還不夠;主機的大型更新也在占用頻寬。</p>
`,
    cam: { target: [ST.process, 4.0, 0], az: -4, el: 24, dist: 42 }, lit: 'case', look: {}, scene: 'process',
    fig: "疑難排解一個案例",
  },
  {
    kicker: '1.1', title: "AI 作為疑難排解工具", sub: "很有幫助,而且一定要查證",
    body: `
      <p class="lede">AI 工具可以讓疑難排解更快,但它們是與傳統診斷方法及人的判斷<b>並肩</b>運作,而不是取而代之。</p>
      <p>AI 工具可以用來:</p>
      <ul>
        <li><b>提出可能的原因</b>,依據錯誤訊息和使用者回報的模式;</li>
        <li><b>找出適當的解決方案</b>,方法是分析診斷資料、錯誤訊息與系統行為;</li>
        <li><b>協助實作</b>常見問題的解決方案,依診斷資料提出建議及驗證的方式。</li>
      </ul>
      <p>圖中(假設情境)一個修圖軟體當掉,讀數顯示磁碟機剩下 ${r0(M.FREE_PCT)}% 可用(${S.size} GB 中的 ${S.free} GB)。AI 工具讀取錯誤訊息和讀數,認為原因是儲存空間不足,並建議修復方式:刪除暫存檔,把照片移到雲端儲存空間。</p>
      <p>建議在<b>人工查證</b>之前,還不算修好。釋出 ${S.temp} GB 的暫存檔並移走 ${S.moved} GB 的照片後,磁碟機有 ${S.after} GB 可用,也就是 ${r0(M.AFTER_PCT)}%,使用者確認編輯軟體能正常開啟檔案。</p>
`,
    cam: { target: [ST.ai, 3.4, 0.6], az: -4, el: 14, dist: 46 }, lit: 'aitool', look: {}, scene: 'ai',
    fig: "一項 AI 建議,經過查證",
  },
  {
    kicker: '1.1', title: "CPU 與 RAM", sub: "讀懂工作管理員",
    body: `
      <p class="lede">終端裝置的常見問題:網路連線很慢或完全沒有、檔案開啟緩慢,以及應用程式反應慢、凍結或當機。</p>
      <p>常見的解決方法通常有效:<b>重新啟動裝置</b>、<b>關閉不必要的應用程式</b>,或<b>中斷網路後重新連線</b>。如果沒用,再蒐集診斷資訊。</p>
      <p><b>CPU</b>(中央處理器,即處理器)或 <b>RAM</b>(隨機存取記憶體,即短期記憶體)使用率過高,可能讓應用程式變慢或沒有回應。<b>工作管理員</b>會顯示每個程序用了多少:</p>
      <ul>
        <li>CPU 使用率持續高於 ${H}:處理器過載。</li>
        <li>RAM 使用率持續高於 ${H}:能讓應用程式順暢運作的短期記憶體所剩無幾。</li>
      </ul>
      <p>圖中(一台假設的筆電,RAM 為 ${M.RAM_GB} GB)有個影片編輯軟體已經沒有回應:</p>
      ${tbl(['process', 'CPU', 'RAM'], procRows)}
      <p>合計:CPU ${M.CPU_ALL}%,RAM 為 ${M.RAM_GB} GB 中的 ${M.RAM_ALL} GB,即 ${M.RAM_ALL_PCT}%。CPU 過高的解法是<b>結束高使用率或沒有回應的工作</b>。結束編輯軟體後,CPU 剩 ${M.CPU_END}%,RAM 為 ${M.RAM_END} GB,即 ${r0(M.RAM_END_PCT)}%。</p>
      <p>RAM 使用率過高的解法包括刪除暫存檔,若問題持續,則<b>加裝更多 RAM</b>。</p>
`,
    cam: { target: [ST.taskmgr - 0.6, 3.8, 0], az: -4, el: 14, dist: 34 }, lit: 'cpu', look: {}, scene: 'taskmgr',
    fig: "一個工作管理員",
  },
  {
    kicker: '1.1', title: "儲存空間、訊號與熱度", sub: "另外三個原因與它們的修復方式",
    body: `
      <p class="lede">不是每次變慢都怪處理器。還有三項讀數要檢查,各有各的修復方法。</p>
      <p><b>儲存空間。</b>可用儲存空間太少,會拖慢檔案存取並使應用程式效能下降。系統儲存空間可用量低於 <b>${M.LOW_STORE}%</b>,表示裝置可能沒有足夠空間穩定運作。修復方式:刪除暫存檔及不用的檔案和應用程式;把檔案移到外接儲存裝置或雲端儲存空間;若問題持續,就加裝更多儲存空間。</p>
      <p><b>無線訊號。</b>訊號微弱,或與存取點的連線中斷,會讓應用程式載入不了內容或無法同步資料。通知列上的<b>網路圖示</b>會顯示訊號強度與連線狀態。修復方式:確認網路名稱和密碼;靠近無線存取點。圖中,筆電越移越遠,訊號格數隨之減少(距離為假設值)。</p>
      <p><b>熱度。</b>過熱的裝置可能變慢、意外關機或失去連線,以保護自己。原因:通風不良、處理器長時間過載、放在炎熱或太陽直射的地方。許多裝置會發出溫度警告,或降低效能來散熱。修復方式:檢查通風是否良好、結束高使用率的工作、把裝置移到較涼爽或避開陽光直射的地方。</p>
      <p>任何修復之後都要<b>驗證</b>:應用程式能正常回應,而且網際網路和網路資源都連得到。</p>
`,
    cam: { target: [ST.meters + 0.2, 3.8, 0.6], az: -4, el: 22, dist: 46 }, lit: 'signal', look: {}, scene: 'meters',
    fig: "儲存空間、訊號、熱度",
  },
  {
    kicker: '1.2', title: "加入無線網路", sub: "網路卡、SSID、密碼、檢查",
    body: `
      <p class="lede">四個步驟就能讓裝置進入無線網路,最後一步是檢查。</p>
      <p><b>1. 啟用無線功能。</b>開啟 Wi-Fi,或確認無線網路卡已啟用。</p>
      <p><b>2. 找到網路。</b>你需要它的名稱,也就是<b>服務集識別碼(SSID)</b>,若有設密碼,還要有密碼。可用的網路會列在裝置的網路設定中,通常可從通知區或設定選單開啟。只連線到<b>可信任的</b>網路:不明或沒有防護的網路,可能讓別人存取你的資料或裝置。</p>
      <p><b>3. 連線。</b>從清單中選擇該 SSID。如果網路有防護,裝置會要求輸入密碼。密碼<b>區分大小寫</b>:圖中「${M.WRONG}」被拒絕,「${M.PASS}」則被接受。</p>
      <p><b>4. 驗證。</b>檢查網路圖示有沒有錯誤,並確認能連到網際網路和網路資源。</p>
`,
    cam: { target: [ST.join + 0.2, 3.8, 0], az: -4, el: 20, dist: 36 }, lit: 'ssids', look: {}, scene: 'join',
    fig: "加入 HomeNet",
  },
  {
    kicker: '1.2', title: "為任務配置速度", sub: "頻寬、訊號強度、裝置效能",
    body: `
      <p class="lede">工作、串流和玩遊戲,對裝置與網路的要求各不相同。使用者可以採取一些步驟,改善限制自己的這三件事。</p>
      <p><b>頻寬</b>是指在特定時間內能通過網路的資料量;它決定連線的快慢。使用者可以<b>中斷其他裝置的連線</b>,並<b>暫停大型更新或下載</b>來釋出頻寬。圖中(假設情境,且簡化成平均分配),一條 ${M.LINK} Mbps 的連線由 ${M.SHARE_DEV.length} 台裝置共用,每台分到 ${M.SHARE_ALL} Mbps;暫停更新並關掉手機後,筆電可得到 ${M.SHARE_FEW} Mbps。</p>
      <p><b>連線強度</b>關係到穩定度:訊號弱就會延遲。改善方法有:靠近路由器或無線存取點、減少牆壁等實心物體造成的干擾,或在有網路線可用時改用<b>有線乙太網路</b>連線。</p>
      <p><b>裝置的處理能力與儲存空間</b>在高使用率的工作中很重要。改善方法:關閉沒在用的應用程式和瀏覽器分頁,並刪除不用的或暫存的檔案和應用程式。</p>
`,
    cam: { target: [ST.share + 1.6, 3.0, 0], az: -4, el: 34, dist: 42 }, lit: 'lanes', look: {}, scene: 'share',
    fig: "一條連線,大家共用",
  },
  {
    kicker: '1.3', title: "一次攻擊的代價", sub: "資料、金錢、名譽、裝置本身",
    body: `
      <p class="lede">數位與實體攻擊都瞄準同一件事:對帳號、資料或裝置的<b>未經授權存取</b>。</p>
      <p>未經授權的存取可能洩漏敏感或個人資訊:財務紀錄、健康資料和<b>個人可識別資訊(PII)</b>。外洩的資料可能被公開或賣掉。</p>
      <p>從被入侵的帳號或外洩的憑證取得的資訊,可被用來進行<b>詐欺</b>、購物或申請貸款。受害者可能信用評分受損、背上自己沒借的債務,或長期被冒用身分。</p>
      <p>對<b>小型企業或組織</b>而言,未經授權的存取可能損害聲譽並擾亂營運。客戶資料外洩、從其帳號寄出不專業的訊息,或服務中斷,都會導致信任流失、負面報導和客戶流失。</p>
      <p><b>惡意軟體</b>會讓裝置行為異常、變慢、當機或無法使用。它可以讓攻擊者存取檔案、監視活動,或遠端控制裝置。受感染的裝置還可能把惡意軟體傳播到其他系統,就像圖中那樣。</p>
`,
    cam: { target: [ST.attack, 3.2, 0.8], az: -4, el: 30, dist: 44 }, lit: 'stolen', look: {}, scene: 'attack',
    fig: "資料外流,惡意軟體入侵",
  },
  {
    kicker: '1.3', title: "安全控制措施", sub: "每個弱點都有對應的控制措施",
    body: `
      <p class="lede"><b>安全控制措施</b>是用來減輕弱點造成的風險。要選哪一個,得先知道裝置具體的弱點,以及它可能導致什麼後果。</p>
      ${tbl(['vulnerability', 'controls'], [
        ["薄弱的驗證", "更強、更難猜的密碼;<b>多重要素驗證(MFA)</b>,在密碼之外增加層層驗證;<b>生物辨識</b>,例如指紋掃描和臉部辨識,運用獨一無二的身體特徵"],
        ['phishing', "電子郵件過濾,封鎖惡意郵件;訓練使用者辨識並通報網路釣魚"],
        ["肩窺(偷看螢幕)", "防窺螢幕,讓顯示器只有從正前方才看得見;把螢幕擺在遠離人來人往之處"],
        ['malware', "防毒與防惡意軟體軟體,安裝後定期更新;作業系統與應用程式保持更新,以修補已知弱點"],
      ])}
      <p><b>網路釣魚</b>是指敵對者發送欺騙性的通訊,例如偽造的電子郵件、假網站或緊急訊息,誘騙使用者透露憑證或下載惡意軟體。</p>
      <p><b>肩窺</b>是指未經授權的人觀看或記錄使用者的螢幕或鍵盤,以蒐集資訊。</p>
      <p>圖中,沒有控制措施時,每種威脅都會到達筆電。為每一種威脅各設一項控制措施後,每種威脅都被擋下。</p>
`,
    cam: { target: [ST.controls - 2.0, 3.2, 0], az: -4, el: 34, dist: 46 }, lit: 'walls', look: {}, scene: 'controls',
    fig: "四種威脅,四種控制措施",
  },
  {
    kicker: '1.4', title: "高強度密碼", sub: "複雜度與長度",
    body: `
      <p class="lede"><b>複雜</b>密碼至少要含有常被要求的四種字元集中每一種的一個字元:大寫字母(A–Z,${M.SETS.upper.length})、小寫字母(a–z,${M.SETS.lower.length})、數字(0–9,${M.SETS.digit.length})和特殊字元(<code>${M.SETS.special.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</code>,${M.SETS.special.length})。</p>
      <p>含有每一種字元集的密碼,比只用一兩種字元集的密碼難猜得多。<b>最小長度</b>規定每個密碼至少要有一定數量的字元。密碼越長、越複雜,自動化工具就要花越久才能找到。</p>
      <p>圖中把它算了出來。長度為 <i>n</i>、字元取自 <i>s</i> 種可能字元的密碼,有 <i>s</i><sup><i>n</i></sup> 種組合。假設有一個工具每秒嘗試 ${sci(M.RATE)} 次猜測,最壞情況是:</p>
      ${tbl(['password', 'length', 'combinations', "最壞情況"], pwRows)}
      <p>還有一條規則:高強度密碼不包含<b>常見或容易猜到的字詞</b>,也不含生日、寵物名字或使用者名稱等個人資訊。“sunshine” 是常見單字,所以依字詞清單猜測的工具會立刻找到它,遠早於它的字母組合所需的 ${span(M.worst('sunshine'))}。</p>
`,
    cam: { target: [ST.pw - 2.0, 3.0, 0], az: -2, el: 8, dist: 36 }, lit: 'pwbars', look: {}, scene: 'pw',
    fig: "各密碼的組合數",
  },
  {
    kicker: '1.4', title: "鎖定與密語", sub: "拖慢猜密碼的速度",
    body: `
      <p class="lede">在無效登入嘗試達到一定次數後設定<b>鎖定期間</b>,可阻止敵對者持續不斷地猜密碼。</p>
      <p>許多組織在 ${M.LOCK_RANGE[0]}–${M.LOCK_RANGE[1]} 次無效嘗試後鎖定帳號。鎖定時間長短不一。圖中(假設情境)帳號在 ${L.after} 次錯誤後鎖定 ${L.minutes} 分鐘,所以猜密碼的人一天最多只能猜 ${L.after} × ${24 * 60 / L.minutes} = ${M.PER_DAY} 次。要試完所有 ${M.PIN.toLocaleString('en-US')} 組四位數 PIN,最多需要 ${(M.PIN / M.PER_DAY).toFixed(1)} 天,而不是幾秒鐘。</p>
      <p>圖中的工具會先嘗試常見密碼和使用者自己的名字,這就是密碼不可以包含它們的原因。</p>
      <p><b>密語</b>(passphrase)是一串單字或一個句子,使用者容易記住,敵對者卻很難猜到,例如「${M.PWS[M.PWS.length - 1]}」。密語通常比密碼長,這會增加可能組合的總數,使它們更能抵擋自動化攻擊(上一頁表格的最後一列)。</p>
`,
    cam: { target: [ST.lock, 3.8, 0], az: -4, el: 18, dist: 38 }, lit: 'padlock', look: {}, scene: 'lock',
    fig: "錯五次就鎖定",
  },
  {
    kicker: '1.4', title: "每個帳號的安全習慣", sub: "網路釣魚、網路、更新、重複使用、預設值、設定",
    body: `
      <p class="lede">裝置與帳號層面的習慣,可預防網路釣魚、憑證遭竊和資料遺失。</p>
      <p><b>網路釣魚。</b>確認訊息來源,對電子郵件或訊息要小心,尤其是索取敏感資訊的:檢查寄件者的電子郵件地址、點擊前先<b>把游標停在連結上</b>看它通往哪裡,並透過官方網站或電話直接聯絡該機構。</p>
      <p><b>不可信任的網路。</b>傳輸敏感資料要用安全的連線:透過<b>虛擬私人網路(VPN)</b>等安全網路連線、避開不明的公共網路,並確保網站使用會加密流量的 <b>HTTPS</b>。</p>
      <p><b>更新。</b>讓軟體(應用程式與作業系統)和<b>韌體</b>(控制硬體元件的嵌入式軟體)保持最新,並啟用自動更新,使已知弱點得到修補。</p>
      <p><b>重複使用。</b>每個帳號都使用高強度且<b>獨一無二的密碼</b>,這樣一組憑證被盜,也不會打開其他任何帳號。圖中遊戲網站遭到入侵:如果到處都用同一組密碼,外洩的密碼連電子郵件和銀行也一併打開。</p>
      <p><b>預設值。</b>設定時要更改預設的使用者名稱和密碼,路由器和攝影機尤其如此。智慧音箱、溫控器等物聯網(IoT)裝置,出廠時往往帶有不安全的預設設定。</p>
      <p><b>設定。</b>啟用 MFA;啟用螢幕鎖定並使用高強度的 PIN、密碼或生物辨識;關閉自動連線到開放或公共無線網路的功能;應用程式權限不使用時就關閉。</p>
`,
    cam: { target: [ST.reuse - 0.8, 3.8, 0.4], az: -4, el: 18, dist: 38 }, lit: 'leak', look: {}, scene: 'reuse',
    fig: "一次外洩,三個帳號",
  },
  {
    kicker: '1.4', title: "保護無線網路", sub: "加密、WPS、SSID、密碼",
    body: `
      <p class="lede">無線網路很方便,但在範圍內的任何人都可以嘗試加入,或擷取其中傳送的內容:未經授權的存取與資料攔截。</p>
      <p>在資料送出前先做<b>加密</b>,能讓敵對者更難讀取被擷取的資料。請把路由器或無線存取點設定為<b>可用的最高加密等級</b>:</p>
      ${tbl(["安全模式", "要用嗎?"], M.MODES.map(([m, ok], i) => [m, ok ? (M.MODE_NOTE[i] === 'recommended' ? "<b>建議使用</b>" : "最低要求") : "不要:不安全"]))}
      <p><b>Wi-Fi 保護設定(WPS)</b>應該停用。</p>
      <p><b>獨特的 SSID</b> 與高強度驗證,能避免未經授權的使用者藉由破解密碼闖入;受密碼保護的網路則應使用<b>長、複雜且獨一無二的</b>密碼。</p>
      <p>圖中,竊聽者依序在每種模式下擷取同一段流量的副本。沒有加密,或使用 WEP 或 WPA 時,裡面的登入資料看得出來;使用 WPA2 或 WPA3 時,副本只是雜訊。</p>
`,
    cam: { target: [ST.wpa - 0.8, 4.0, 0.4], az: -4, el: 22, dist: 44 }, lit: 'wpaset', look: {}, scene: 'wpa',
    fig: "有加密,或沒加密",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  laptop0: { text: "出問題的裝置:應用程式反應很慢,影片一直在緩衝。", facts: s => [['now', M.deviceAt(at(s, 'device')).spin ? 'buffering' : "播放順暢"]] },
  ap0: { text: "筆電連線所用的無線存取點。它的訊號在這裡沒問題:4 格中有 3 格。", facts: () => [['Wi-Fi', `4 格中有 ${M.G0.bars} 格`]] },
  gauges0: { text: `逐一檢查的診斷讀數。CPU 和 RAM 持續高於 ${H} 就算偏高;儲存空間可用量低於 ${M.LOW_STORE}% 就算偏低。`, facts: s => { const f = M.deviceAt(at(s, 'device')).fix; return [['CPU', `${M.G0.cpu}%`], ['RAM', `${r0(M.G0.ram + (M.G0.ramFixed - M.G0.ram) * f)}%`], ["可用儲存空間", `${M.G0.free}%`]]; } },
  steps: { text: "先做快速修復;然後蒐集資訊、建立可能原因的理論、排列解決方案、實作一個,再驗證。", facts: () => [['steps', M.STEPS.length - 1], ["之前", "快速修復"]] },
  case: { text: "依流程處理的一個案例:一部一直在緩衝的影片。原因有兩個。", facts: s => { const p = M.processAt(at(s, 'process')); return [['step', M.STEPS[p.at]], ["最後一則筆記", M.NOTES[Math.max(0, p.notes - 1)]]]; } },
  notes: { text: "記錄:每個步驟及其結果,讓下一個解決方案從已知的事情出發。", facts: s => [['notes', `${Math.min(M.processAt(at(s, 'process')).notes, M.NOTES.length)} of ${M.NOTES.length}`]] },
  loopback: { text: "如果驗證失敗:可能不只一個問題,或是原因判斷錯了。實作下一個解決方案,再驗證一次。", facts: () => [["第二個原因", "另一台裝置上的大型更新"]] },
  log: { text: "診斷資料:錯誤訊息與讀數,是 AI 工具進行判斷的輸入資料。", facts: () => [["可用儲存空間", `${r0(M.FREE_PCT)}%`]] },
  aitool: { text: "AI 工具依診斷資料提出可能的原因與解決方案。它只是協助,不做決定。", facts: () => [["建議的原因", "儲存空間不足"]] },
  human: { text: "人的判斷:建議的修復方式要先套用,並由人工檢查,才能結案。", facts: () => [["修復後的可用儲存空間", `${r0(M.AFTER_PCT)}%`], ['verified', "由人執行"]] },
  procs: { text: "工作管理員列出每個執行中的程序,以及它使用的 CPU 和 RAM。選取一個,然後結束該工作。", facts: s => { const t = M.taskAt(at(s, 'taskmgr')); return [['VideoEdit', t.on > 0.02 ? "沒有回應" : 'ended']]; } },
  cpu: { text: `CPU 使用率:持續高於 ${H},處理器就過載。修復:結束高使用率或沒有回應的工作。`, facts: s => [['CPU', `${r0(M.taskAt(at(s, 'taskmgr')).cpu)}%`]] },
  ram: { text: `RAM 使用率:持續高於 ${H},短期記憶體所剩無幾。修復:刪除暫存檔;若問題持續,加裝 RAM。`, facts: s => [['RAM', `${r0(M.taskAt(at(s, 'taskmgr')).ram)}%(共 ${M.RAM_GB} GB)`]] },
  storage: { text: `可用儲存空間低於 ${M.LOW_STORE}%:檔案存取變慢、應用程式效能下降。修復:刪除暫存檔和不用的檔案、把檔案移到外接或雲端儲存空間、增加儲存空間。`, facts: s => [['free', `${r0(M.metersAt(at(s, 'meters')).free)}%`]] },
  signal: { text: "訊號強度會隨距離增加以及牆壁阻擋而減弱。修復:靠近存取點,或確認網路名稱和密碼。", facts: s => { const m = M.metersAt(at(s, 'meters')); return [['distance', `${m.d.toFixed(1)} m(假設值)`], ['bars', `4 個中的 ${m.bars} 個`]]; } },
  heat: { text: "過熱:裝置會變慢或關機以保護自己。修復:改善通風、結束高使用率的工作、移到較涼爽的地方。", facts: s => [['vent', M.metersAt(at(s, 'meters')).vent > 0.5 ? 'clear' : 'blocked']] },
  ap: { text: "存取點廣播它的 SSID,也就是網路的名稱,讓裝置找得到。", facts: () => [['SSID', M.SSIDS[0][0]], ['protected', 'yes']] },
  ssids: { text: "可用的網路,列在網路設定中。選擇可信任的網路;避開不明或開放的網路。", facts: () => M.SSIDS.map(([n, sec]) => [n, sec ? 'secured' : 'open']) },
  joiner: { text: "筆電:無線網路卡已開啟、已選取 SSID、密碼輸入完全正確(區分大小寫)、連線已驗證。", facts: s => { const j = M.joinAt(at(s, 'join')); return [['status', j.verify > 0.5 ? "已連線,已驗證" : j.wrong > 0.5 ? "密碼錯誤" : j.on > 0.5 ? "Wi-Fi 開啟" : "Wi-Fi 關閉"]]; } },
  router1: { text: `家用路由器與它 ${M.LINK} Mbps 的連線(假設值):每台裝置共用的頻寬。`, facts: () => [['connection', `${M.LINK} Mbps`]] },
  lanes: { text: "每台使用中的裝置都分走一部分頻寬。裝置越少、沒有大型下載,留給重要工作的就越多。", facts: s => { const n = M.shareAt(at(s, 'share')).n; return [["使用中的裝置", r0(n)], ["筆電的份額", `${r0(M.LINK / n)} Mbps`]]; } },
  hogs: { text: "其他的需求:一台正在下載大型更新的主機,以及一支目前用不到網路的手機。", facts: () => [['fix', "暫停更新,中斷手機的連線"]] },
  victim: { text: "裝置與其上的資料:帳號、檔案與個人資訊。", facts: () => M.DATA.map((d, i) => [`${i + 1}`, d]) },
  stolen: { text: "外洩資料的副本被公開或賣掉,然後被用來以受害者的名義進行詐欺、購物或貸款。", facts: () => [['harm', "信用受損、債務、身分被冒用"]] },
  attacker: { text: "取得未經授權存取的敵對者,方式可能是數位的,也可能是實體的。", facts: () => [['goal', "帳號、資料、裝置"]] },
  malware: { text: "惡意軟體:行為異常、變慢、當機;存取檔案、監視、遠端控制;傳播到其他系統。", facts: s => [['spread', M.attackAt(at(s, 'attack')).spread > 0.99 ? "另外兩台裝置" : "尚未"]] },
  threats: { text: "對一台裝置的四種常見威脅。", facts: () => M.THREATS.map(([a], i) => [`${i + 1}`, a]) },
  walls: { text: "每個弱點都有一項安全控制措施:先知道弱點是什麼、可能導致什麼後果,再來挑選。", facts: () => M.THREATS.map(([a, c]) => [a, c]) },
  protected: { text: "由這些控制措施保護的裝置。", facts: s => [['controls', M.controlsAt(at(s, 'controls')).walls > 0.5 ? "就定位" : 'none']] },
  charsets: { text: "四種字元集:複雜密碼每一種至少要有一個。", facts: () => Object.keys(M.SETS).map(k => [M.SET_NAMES[k], M.SETS[k].length]) },
  pwbars: { text: "組合數:可用字元的種類數,取長度次方。十的次方:往右每一格是 10¹⁰ 倍。", facts: s => { const p = M.PWS[M.pwAt(at(s, 'pw')).k]; return [['password', p], ['combinations', sci(M.combos(p))], ["最壞情況", span(M.worst(p))]]; } },
  guesses: { text: "自動化猜測工具:先猜常見密碼和個人資料。", facts: s => [["猜中次數", M.lockAt(at(s, 'lock')).hits]] },
  login: { text: `登入頁面會計算無效嘗試次數,達到 ${L.after} 次就鎖定。`, facts: s => [["無效嘗試", `${M.lockAt(at(s, 'lock')).tried} of ${L.after}`]] },
  padlock: { text: `鎖定:${L.minutes} 分鐘內不能再猜(假設值),所以一天最多 ${M.PER_DAY} 次。`, facts: s => [['account', M.lockAt(at(s, 'lock')).locked ? 'locked' : "開放嘗試"]] },
  accounts: { text: "三個帳號。全部用同一組密碼時,一個被入侵就等於全部被入侵;使用各自獨立的密碼,就只會影響一個。", facts: s => [['passwords', M.reuseAt(at(s, 'reuse')).unique ? 'unique' : "三個都一樣"]] },
  leak: { text: "從遭入侵的網站外洩的密碼,被敵對者拿去嘗試登入使用者的其他帳號。", facts: s => [['opens', M.reuseAt(at(s, 'reuse')).unique ? "只有遊戲網站" : "三個帳號全部"]] },
  air: { text: "無線流量在空氣中傳送:範圍內的任何人都能擷取一份副本。", facts: () => [['between', "存取點與筆電"]] },
  snoop: { text: "竊聽者的副本:網路開放或使用 WEP、WPA 時看得懂,使用 WPA2 或 WPA3 時只是雜訊。", facts: s => { const k = M.wpaAt(at(s, 'wpa')).k; return [['mode', M.MODES[k][0]], ['readable', M.MODES[k][1] ? 'no' : 'yes']]; } },
  wpaset: { text: "路由器的無線安全設定:可用的最高加密(WPA3;至少 WPA2)、關閉 WPS、獨特的 SSID、長而複雜的密碼。", facts: s => { const k = M.wpaAt(at(s, 'wpa')).k; return [['mode', M.MODES[k][0]], ['verdict', M.MODE_NOTE[k]]]; } },
};
