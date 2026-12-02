// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every organization, person, log and dollar figure is hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const usd = v => `$${v.toLocaleString('en-US')}`;
const R = M.RESP;
const cap = s => s[0].toUpperCase() + s.slice(1);
const pre = lines => `<pre class="code">${lines.join('\n')}</pre>`;
const logLines = M.DOORLOG.map(([t, b, s], i) => (M.FLAGGED.includes(i) ? `<span class="r">${t}  door SRV-1  badge ${b}  open ${s.toFixed(1)} s</span>` : `${t}  door SRV-1  badge ${b}  open ${s.toFixed(1)} s`));
const flagged = M.FLAGGED.map(i => M.DOORLOG[i]);
const [rHigh, rMod, rLow] = M.PRISK;

export const PAGES = [
  {
    kicker: "第2章", title: "保護空間", sub: "風險、控制措施與實體安全",
    body: `
      <p class="lede">能接觸到裝置的攻擊者，可以繞過許多保護該裝置的技術控制措施。保護實體空間是第一層防禦。</p>
      <p>圖中是一間辦公室（假設）。一名員工從大廳刷卡進門；攻擊者緊跟在後，在門關上之前走了進去。沒有人看著走廊，伺服器機房的門也沒有鎖。在 ${M.ADV[M.ADV.length - 2][0]} 秒內，攻擊者就站在伺服器前了，既沒有猜密碼，也沒有突破防火牆。</p>
      <p>要看出一個空間的弱點，就要像攻擊者一樣思考：這裡有什麼值錢的東西、誰會想要它，以及哪個弱點能讓他們得手？</p>
      <p>本章是 AP 網路安全的第 2 單元，保護空間。它先列出整門課都會用到的概念（2.1）：誰在攻擊以及如何攻擊、如何評估與管理風險，以及如何選擇安全控制措施。接著把它們應用到一棟建築上：實體攻擊與漏洞（2.2）、保護空間（2.3），以及偵測實體入侵（2.4）。考試依技能而非單元配分：分析風險、降低風險與偵測攻擊，各占選擇題部分的 25–40%。</p>`,
    cam: { target: [ST.plan, 0, 0.4], az: -4, el: 58, dist: 54 }, lit: 'people', look: {}, scene: 'plan',
    fig: "尾隨進入辦公室",
  },
  {
    kicker: '2.1', title: "社交工程", sub: "刻意施加的壓力",
    body: `
      <p class="lede">社交工程者利用心理手段操縱目標採取想要的行動：洩漏密碼、扶住門、插上隨身碟。</p>
      <p>圖中的訊息（假設）使用了七種手法，一次亮起一個：</p>
      <ul>
        <li><b>編造藉口（Pretexting）</b>：一個令人信服的聯絡目標的理由（信箱搬遷）。</li>
        <li><b>權威（Authority）</b>：冒充對目標有權力的人，或轉達那個人的指示（資訊長）。</li>
        <li><b>恐嚇（Intimidation）</b>：說明要求沒有達成時的負面後果（被鎖定並通報）。</li>
        <li><b>從眾（Consensus）</b>：社會壓力，讓目標相信其他人都在這麼做。</li>
        <li><b>稀缺（Scarcity）</b>：數量有限的感覺（只剩 10 個名額）。</li>
        <li><b>熟悉感（Familiarity）</b>：假裝是目標身邊親近的人，或假裝認識這樣的人，以借用信任。</li>
        <li><b>緊迫（Urgency）</b>：需要迅速採取行動以避免負面後果的期限（今天下午 3 點）。</li>
      </ul>
      <p>這些手法會合作運作。緊迫與恐嚇讓人沒有時間查證；權威與熟悉感則讓查證顯得失禮。</p>`,
    cam: { target: [ST.pressure + 1.2, 1.6, 0], az: -2, el: 8, dist: 34 }, lit: 'cue', look: {}, scene: 'pressure',
    fig: "一則訊息中的七種手法",
  },
  {
    kicker: '2.1', title: "攻擊者", sub: "誰在攻擊，以及為什麼",
    body: `
      <p class="lede">知道誰可能攻擊、為什麼攻擊，能讓防禦者知道他們會鎖定什麼目標、會多麼努力。</p>
      <p><b>腳本小子</b>是低技能的攻擊者，他們使用他人開發的工具，卻不了解這些工具如何運作。他們的動機通常是貪婪或渴望被認可。</p>
      <p><b>駭客行動主義者</b>的動機是社會、政治或個人的理念。他們入侵電腦與網路，以支持自己的理念或阻止他們認為的傷害，相信自己的目標可以為非法手段辯護。</p>
      <p><b>內部人員</b>是獨特的威脅，因為他們已經擁有合法的憑證，並能存取系統和資料：圖中內部人員站在牆內。他們可能被惡意的第三方招募，動機也可能是貪婪或報復。</p>
      <p><b>網路恐怖分子</b>的動機是政治或信仰，試圖擾亂整個社區、地區或國家，例如攻擊電網、水處理廠或其他民生基礎設施。他們獨立行動，或為政府或犯罪組織行動。</p>
      <p><b>跨國犯罪組織</b>追求財務利益，主要是部署勒索軟體，以及竊取企業智慧財產（IP）到非法市場出售。</p>`,
    cam: { target: [ST.foes + 0.4, 0.6, 0.6], az: -4, el: 30, dist: 44 }, lit: 'foes', look: {}, scene: 'foes',
    fig: "五種攻擊者",
  },
  {
    kicker: '2.1', title: "攻擊的階段", sub: "從窺探到不留痕跡",
    body: `
      <p class="lede">網路攻擊的目的是中斷、傷害、竊取或摧毀裝置、網路或資料。攻擊者分階段行動，不過並非每次攻擊都會用到所有階段。</p>
      ${tbl(['phase', "攻擊者做了什麼"], M.PHASES.map(([p, d]) => [cap(p), d]))}
      <p>在<b>偵察</b>階段，攻擊者盡可能蒐集目標的資訊，通常是開源情報（OSINT）：員工頁面、社群媒體貼文、徵才廣告。在<b>初始存取</b>階段，他們在一台電腦上建立立足點，通常透過社交工程或遭入侵或薄弱的憑證。</p>
      <p>為了維持這個存取權而不必重新取得，他們建立<b>持久性</b>，通常使用遠端存取木馬（RAT）或 rootkit 這類惡意軟體，利用指揮與控制（C2）協定接收指令並回傳輸出。</p>
      <p>在<b>橫向移動</b>階段，他們透過取得具有較高權限的電腦與帳號來提升權限。在<b>採取行動</b>階段，他們蒐集目標資料並外傳、中斷服務或破壞資料。最後，許多人會試圖<b>躲避偵測</b>，方法是移除或編輯日誌檔，並清除自己植入的檔案。</p>`,
    cam: { target: [ST.phases + 0.2, 0, -0.4], az: -4, el: 40, dist: 46 }, lit: 'intrusion', look: {}, scene: 'phases',
    fig: "逐階段的攻擊",
  },
  {
    kicker: '2.1', title: "資產、威脅與漏洞", sub: "什麼構成風險",
    body: `
      <p class="lede">當威脅能夠利用漏洞來危害資產時，就產生<b>風險</b>。</p>
      <p><b>資產</b>是任何有價值的東西：${M.ASSETS.slice(0, -1).join(', ')} 和 ${M.ASSETS[M.ASSETS.length - 1]}。這裡是一台存放客戶資料的伺服器。</p>
      <p><b>威脅</b>是可能造成傷害的來源：人類攻擊者，或自然災害。<b>漏洞</b>是可能讓資產遭到危害的弱點或缺陷：這裡是一扇沒有鎖的門。</p>
      <p>圖的前半段，三者都對上了：威脅穿過沒上鎖的門，到達伺服器。後半段，一把鎖消除了漏洞，同樣的威脅就在門口停下。資產的價值跟之前一樣，攻擊者的決心也一樣，但這條路被關上了。</p>
      <p>所以風險評估從列出資產、對每項資產的威脅，以及威脅可能對它們利用的具體漏洞開始。</p>`,
    cam: { target: [ST.triple + 0.2, 0.4, 0.2], az: -6, el: 42, dist: 28 }, lit: 'vuln', look: {}, scene: 'triple',
    fig: "一個威脅、一個漏洞、一項資產",
  },
  {
    kicker: '2.1', title: "可能性與嚴重程度", sub: "風險評估的兩個因素",
    body: `
      <p class="lede">風險評估考慮兩個因素：針對特定漏洞發動攻擊的<b>可能性</b>，以及如果發生，預估損害的<b>嚴重程度</b>。</p>
      <p>可能性取決於<b>目標的價值</b>（攻擊者會鎖定他們認為有價值的東西）、<b>所需的技能</b>（有完整文件的漏洞利用所需技能較少，所以更多攻擊者能執行）以及<b>可能的攻擊者之動機與能力</b>（有技術且有動機的攻擊者能執行更複雜的漏洞利用）。</p>
      <p>嚴重程度通常以<b>財務成本</b>衡量，其中可以包括聲譽與營運方面的影響。</p>
      <p><b>質性</b>評估以文字為每項風險評級。圖中將一家獸醫診所（假設）的 ${M.RISKS.length} 項風險放在可能性對嚴重程度的方格上；每個格子的評級結合兩者，從 ${M.RATINGS[0]} 到 ${M.RATINGS[M.RATINGS.length - 1]}：</p>
      ${tbl(['risk', 'likelihood', 'severity', 'rating'], M.RISKS.map(r => [`${r.n}. ${r.name}`, M.LIKE[r.l], M.SEV[r.s], r.rate]))}
      <p>即使沒有利潤，動機也會提高可能性：反對診所政策的駭客行動主義者竄改它的網站得不到任何好處，但對他們來說，它仍是高價值的目標。</p>`,
    cam: { target: [ST.matrix + 0.6, 2.2, 0], az: -2, el: 10, dist: 34 }, lit: 'risks', look: { quant: 0 }, scene: 'matrix',
    fig: "質性風險矩陣",
  },
  {
    kicker: '2.1', title: "為風險評級並記錄", sub: "質性或量化",
    body: `
      <p class="lede">風險評估的結果可以是<b>質性</b>的（低、中、高、嚴重；或「可能、高影響」），也可以是<b>量化</b>的：量表上的一個數字，例如 1–10，或可量化的影響，例如每年的金錢損失。</p>
      <p>圖中對同樣的 ${M.RISKS.length} 項風險給出量化評級，也就是每年的預估損失（假設），以每根長條的高度表示。數字讓風險容易比較與排序：</p>
      ${tbl(['risk', 'qualitative', 'quantitative'], M.RISKS_BY_LOSS.map(r => [`${r.n}. ${r.name}`, r.rate, `每年 ${usd(r.loss)}`]))}
      <p>風險評估文件應包含：</p>
      <ul>
        <li>有漏洞的資產及其價值；</li>
        <li>對資產的可能威脅之描述；</li>
        <li>針對特定資產的特定漏洞之細節，以及它們會如何被利用；</li>
        <li>如果資產遭到危害，對損害嚴重程度（財務、營運、聲譽）的說明，以及該危害發生的可能性；</li>
        <li>每項風險的最終評級，量化或質性皆可。</li>
      </ul>`,
    cam: { target: [ST.matrix + 0.6, 2.4, 0], az: -14, el: 22, dist: 36 }, lit: 'losses', look: { quant: 1 }, scene: 'matrix',
    fig: "同樣的風險，換成金額",
  },
  {
    kicker: '2.1', title: "管理風險", sub: "規避、轉移、緩解、接受",
    body: `
      <p class="lede">風險一旦被辨識並評估，組織有四種選擇：<b>規避</b>、<b>轉移</b>、<b>緩解</b>或<b>接受</b>。</p>
      <p>圖中追蹤一項風險（假設）：存放客戶紀錄的員工筆電，因遭竊每年預估損失 ${usd(R.start)}。</p>
      <p><b>規避</b>是停止產生風險的活動。員工需要筆電才能工作，而如果一項活動是組織使命的關鍵部分，就不可能規避。</p>
      <p><b>轉移</b>是把負擔放到另一個實體身上，例如保險公司、政府或消費者。一份保單吸收了其中的 ${usd(R.transfer)}。</p>
      <p><b>緩解</b>是實施安全控制措施，以降低風險的可能性或影響。加密與纜線鎖消除了 ${usd(R.mitigate)}。</p>
      <p>剩下的 ${usd(R.start)} − ${usd(R.transfer)} − ${usd(R.mitigate)} = ${usd(R.residual)}，就是<b>剩餘風險</b>：組織願意<b>接受</b>的風險水準。接受是承認絕對的安全是無法達成的。</p>
      <p>為了節省金錢與人力時間，組織偏好具成本效益、容易安裝與維護的控制措施。<b>具成本效益</b>的控制措施，其安裝與維護成本低於攻擊造成的預期損失：這裡的控制措施每年花費 ${usd(R.control)}，並消除了 ${usd(R.mitigate)} 的預期損失。</p>`,
    cam: { target: [ST.respond + 0.2, 1.4, 0], az: -4, el: 16, dist: 44 }, lit: 'riskcol', look: {}, scene: 'respond',
    fig: "一項風險，四種因應",
  },
  {
    kicker: '2.1', title: "CIA 三要素", sub: "控制措施保護什麼",
    body: `
      <p class="lede">每項安全控制措施至少處理三項原則之一：<b>機密性</b>、<b>完整性</b>與<b>可用性</b>。</p>
      ${tbl(['principle', "確保", "沒有它"], M.CIA.map(([p, a, b]) => [cap(p), a, b]))}
      <p>圖中拿一筆客戶紀錄，依序破壞每項原則。當一份副本流向無權查看的人，機密性就失效了。當某個值被更改，完整性就失效了：餘額從 ${M.CIA_VAL[0]} 變成 ${M.CIA_VAL[1]}，這筆紀錄再也不能信任。當紀錄還在，但授權使用者卻連不上它，可用性就失效了。</p>
      <p>指出受影響的原則，有助於選擇控制措施：加密保護機密性，雜湊檢查偵測完整性的喪失，備用電源保護可用性。</p>`,
    cam: { target: [ST.cia, 0.8, 0.2], az: -4, el: 30, dist: 30 }, lit: 'cia', look: {}, scene: 'cia',
    fig: "機密性、完整性、可用性",
  },
  {
    kicker: '2.1', title: "控制措施的類型與功能", sub: "控制措施是什麼，以及它做什麼",
    body: `
      <p class="lede">安全控制措施可以依<b>類型</b>（它們是什麼）和<b>功能</b>（它們做什麼）來分類。</p>
      <p>依類型：<b>實體</b>控制在實體空間中提供安全（鎖、圍籬、攝影機、護欄柱、保全警衛）；<b>技術</b>控制在數位空間中提供安全（防火牆、防惡意軟體程式、加密）；<b>管理</b>控制是規定應該有哪些安全措施的規則、準則、政策與程序（密碼政策、定期存取審查、事件回應計畫，IRP）。</p>
      <p>依功能：<b>預防型</b>控制處理潛在的漏洞，以阻止攻擊者發動攻擊（鎖、加密）；<b>偵測型</b>控制幫助在攻擊發生時辨識出來（入侵偵測系統 IDS、攝影機、資安資訊與事件管理 SIEM 系統）；<b>矯正型</b>控制修復問題並協助將系統恢復到可運作的狀態（修補漏洞、修理壞掉的讀卡機、入侵防禦系統 IPS）。</p>
      <p>每項控制措施都同時有類型與功能。攝影機是實體的、偵測型的；加密是技術的、預防型的。圖中在每個格子各放了一個例子。</p>`,
    cam: { target: [ST.grid + 0.6, 1.8, 0], az: -2, el: 8, dist: 36 }, lit: 'ctl', look: {}, scene: 'grid',
    fig: "依類型與功能分類的控制措施",
  },
  {
    kicker: '2.1', title: "縱深防禦", sub: "分層防護，一處失效並不代表結束",
    body: `
      <p class="lede"><b>縱深防禦</b>策略，或稱分層防禦，使用多種類型的安全控制措施來保護敏感資料與系統。</p>
      <p>這些層可以包括 ${M.LAYERS.slice(0, -1).join(', ')} 與 ${M.LAYERS[M.LAYERS.length - 1]}。圖中資料位於中心，每個環是一層。</p>
      <p>攻擊者通過了前 ${M.STOP}：當 ${M.PASS[0]} 時，人員層失效；一旦他們 ${M.PASS[1]}，就通過了實體層；當攻擊者 ${M.PASS[2]} 時，就通過了網路層。${M.LAYERS[M.STOP]}層（${M.STOPPED_BY}）擋住了他們，而應用程式層和資料層從未被碰觸。</p>
      <p>分層是必要的，原因有兩個。不同的威脅各需要最適合緩解它們的控制措施：警衛對網路釣魚毫無作用，垃圾郵件過濾器對尾隨者也毫無作用。而當一項控制措施被繞過時，另一項可能仍能阻止存取或限制損害：這個策略是<b>有韌性</b>的。</p>`,
    cam: { target: [ST.rings, 0, 0.6], az: -4, el: 46, dist: 36 }, lit: 'rings', look: {}, scene: 'rings',
    fig: "資料周圍的六層",
  },
  {
    kicker: '2.2', title: "搭便車與尾隨", sub: "穿過別人開啟的門",
    body: `
      <p class="lede">攻擊者常在實體攻擊中使用社交工程。有兩種攻擊能讓他們穿過已獲授權者打開的門。</p>
      <p><b>尾隨（Tailgating）</b>是緊跟在授權人員後面，在<b>對方沒有察覺或不知情</b>的情況下，取得進入受限區域的未授權存取。圖的前半段，員工刷卡進門後從不回頭看。</p>
      <p><b>搭便車（Piggybacking）</b>則利用社交工程，操縱授權人員<b>同意</b>讓他進入。後半段，攻擊者抱著一個大箱子，員工便幫他扶住門。</p>
      <p>常見的搭便車手法：搬著大東西，讓授權人員把門扶著；假裝是忘了帶門禁憑證的授權人員；或假裝是需要進入某區域做檢查或維修的維修人員。</p>
      <p>差別在於授權人員知不知情：不知情是尾隨；被說服是搭便車。</p>`,
    cam: { target: [ST.door - 1.8, 0.6, 0], az: -8, el: 34, dist: 30 }, lit: 'pawns', look: {}, scene: 'door',
    fig: "先是尾隨，再是搭便車",
  },
  {
    kicker: '2.2', title: "肩窺、翻垃圾桶、卡片複製", sub: "竊取留在視線內的東西",
    body: `
      <p class="lede">另外三種實體攻擊，蒐集的是目標暴露在外的東西。</p>
      <p><b>肩窺（Shoulder surfing）</b>：攻擊者在使用者存取敏感資訊時看著，以便日後使用。有時他們會用攝影機錄下目標，之後再分析。圖中，攻擊者讀出在桌前輸入的 PIN。</p>
      <p><b>翻垃圾桶（Dumpster diving）</b>：攻擊者翻找目標的實體垃圾，尋找有助於達成目標的資訊：貼在便利貼上的密碼、組織圖、可用於編造藉口的廠商發票。</p>
      <p><b>卡片複製（Card cloning）</b>：攻擊者複製授權使用者的門禁卡，這樣就能存取該使用者有權存取的所有資源。副本帶有相同的卡號 ${M.BADGE_ID}，所以門無法分辨副本和原卡。</p>`,
    cam: { target: [ST.snoop, 0.6, 0.6], az: -4, el: 26, dist: 38 }, lit: 'surf', look: {}, scene: 'snoop',
    fig: "竊取視線內物品的三種方式",
  },
  {
    kicker: '2.2', title: "實體漏洞", sub: "損失、損壞、中斷、破壞",
    body: `
      <p class="lede"><b>威脅</b>包括企圖造成傷害或中斷的人類攻擊者，以及自然災害。<b>漏洞</b>是可能讓資產遭到危害的弱點或缺陷。</p>
      <p>常見的危害：未經授權存取敏感資料或受限的實體空間；服務中斷；竊取或破壞數位或實體資源；以及未經授權修改資料。</p>
      <p><b>連接埠。</b>有了對裝置及其連接埠的實體存取權，攻擊者可以插上鍵盤記錄器，或含有惡意軟體的外接硬碟，這可能蒐集使用者的資料，甚至讓他們控制裝置。他們也可以實體破壞裝置，使它、它的資料和它的服務都無法使用。</p>
      <p><b>電力。</b>當攻擊者中斷裝置的電力，裝置及其服務就無法使用。他們可能破壞電箱中的保險絲或斷路器、拔掉或剪斷電線，或破壞變電所和變壓器。</p>
      <p><b>災害。</b>自然災害可能損壞或毀掉電腦與資料，並中斷電腦所提供的數位服務。</p>
      <p>而到達存放敏感資訊區域的攻擊者，可以直接偷走或複製這些資訊。</p>`,
    cam: { target: [ST.ports - 0.9, 0.8, 0.4], az: -6, el: 26, dist: 36 }, lit: 'workstation', look: {}, scene: 'ports',
    fig: "一個連接埠、一個斷路器、一場水災",
  },
  {
    kicker: '2.2', title: "評估實體風險", sub: "高、中、低",
    body: `
      <p class="lede">對裝置的實體存取，可讓攻擊者繞過許多技術控制與安全層。所以實體漏洞要像其他風險一樣被評估並記錄。</p>
      <p><b>高</b>風險出現在敏感資訊或系統暴露於實體空間，卻沒有足夠受限與受控的存取時。在辦公室裡：${rHigh[2]}。</p>
      <p><b>中</b>風險出現在組織中不重要或不敏感的部分未受保護，且可能讓攻擊者取得初始存取其他資源的立足點時。在辦公室裡：${rMod[2]}。</p>
      <p><b>低</b>風險出現在有漏洞的資產價值低，且漏洞不太可能被利用時。在辦公室裡：${rLow[2]}。</p>
      <p>接待人員的電腦裡沒有重要的東西，但它是一條通路：讓它屬於中風險的，是它所連接的東西。</p>`,
    cam: { target: [ST.plan, 0, 0.4], az: -4, el: 64, dist: 54 }, lit: 'riskzones', look: { risk: 1 }, scene: 'planrisk',
    fig: "辦公室裡的實體風險",
  },
  {
    kicker: '2.3', title: "管理控制", sub: "訓練與工作站政策",
    body: `
      <p class="lede">許多實體保護屬於管理層面：人們遵守的規則。其中兩項最重要。</p>
      <p><b>資安意識訓練</b>教導員工如何為安全做出貢獻：偵測網路釣魚這類社交工程企圖、不刷卡帶其他人進入受限區域，以及防止裝置被偷。</p>
      <p><b>工作站安全政策</b>規定保護實體工作場所的措施。它可以依工作站處理的資料類型分層。圖中，桌面違反了每一條規則，接著政策被一條一條套用：</p>
      <ul>${M.POLICY.map(([r]) => `<li>${cap(r)}${r.startsWith('clear') ? " （有時稱為桌面淨空政策）" : r.startsWith('a privacy') ? "，或其他實體屏障，讓其他人無法看到螢幕" : r.startsWith('lock') ? " 無人看管時，以防止未經授權的存取" : ''}.</li>`).join('')}</ul>`,
    cam: { target: [ST.desk + 0.2, 1.2, 0.4], az: -8, el: 22, dist: 22 }, lit: 'policy', look: {}, scene: 'desk',
    fig: "套用政策前後的工作站",
  },
  {
    kicker: '2.3', title: "實體控制措施", sub: "嚇阻、預防，並讓人一次進一個",
    body: `
      <p class="lede">要選擇控制措施，防禦者會考慮攻擊者可能如何利用漏洞發動攻擊，以及如何預防、偵測或矯正該攻擊。</p>
      <p>建築物周圍的<b>圍籬、大門與護欄柱</b>嚇阻攻擊者企圖實體進入。門、伺服器機櫃和電腦上的<b>鎖</b>防止裝置被存取或偷走。<b>讀卡機</b>記錄哪些證件在何時被用在哪些入口，並拒絕未經授權的證件。</p>
      <p><b>門禁隔間</b>（兩道門，一次只開一道）與<b>旋轉閘門</b>防止授權人員有意或無意地放行未經授權的人。圖中兩個人刷一張卡一起走進去；內門在裡面有兩個人時不會打開，攻擊者只好離開。</p>
      <p>組織可以<b>停用 USB 連接埠</b>，讓外接硬碟無法載入惡意軟體。<b>不斷電系統</b>（UPS）在停電時為裝置提供備用電力；<b>發電機</b>為建築物或一組關鍵裝置供電。</p>
      <p>緩解措施依風險的<b>嚴重程度</b>與緩解措施的<b>成本</b>排定優先順序（假設的數字）：</p>
      ${tbl(['risk', 'severity', 'mitigation', 'cost'], M.MITIGATIONS.map(m => [m.risk, M.SEV_WORD[m.sev], m.fix, m.cost ? usd(m.cost) : 'none']))}`,
    cam: { target: [ST.site - 1.6, 0.4, 0.4], az: -6, el: 46, dist: 36 }, lit: 'vestibule', look: {}, scene: 'site',
    fig: "一個門禁隔間讓人一次進一個",
  },
  {
    kicker: '2.4', title: "偵測實體攻擊", sub: "攝影機、感測器、警衛與人員",
    body: `
      <p class="lede">偵測型控制措施只有放在對的地方才有用。</p>
      <p><b>攝影機</b>擷取攻擊者活動的影像紀錄；影像應被錄下並受到監看，而錄影有助於事後調查。要為涵蓋範圍和角度來擺放，放在攻擊者碰不到的地方，並能拍到有用的東西。出入口通常會被監看：這裡是入口、後門出口和伺服器機房。</p>
      <p><b>動作感測器</b>在有動靜時警示保全。要放在預期不該有人走動的地方，例如伺服器機房，或放置敏感物品、很少人能進入的地方。在繁忙的區域，它們會引發太多誤報，使真正的警報較不容易被認真看待。它們<b>與攝影機搭配</b>效果最好：當伺服器機房的感測器觸發，伺服器機房的攝影機就確認入侵。</p>
      <p><b>保全警衛</b>監看一個區域並做出回應。<b>固定式</b>警衛為某個區域、入口或高價值物品提供持續的保護，在人流匯聚處（入口大門、主要入口與大廳、通往更安全區域的入口）最有效。<b>巡邏式</b>警衛較難被預先規避，會製造時間壓力，適合周界與室外區域。</p>
      <p>在空間中工作的<b>員工</b>常是第一個注意到不屬於這裡的人的人，並可通知保全。</p>`,
    cam: { target: [ST.plan + 0.8, 0, 0.4], az: -4, el: 60, dist: 60 }, lit: 'motion', look: { detect: 1 }, scene: 'plandetect',
    fig: "攝影機、一個動作感測器、兩名警衛",
  },
  {
    kicker: '2.4', title: "日誌中的偵測", sub: "門開太久",
    body: `
      <p class="lede">當員工必須刷卡才能打開受限的門時，感測器可以記錄門保持開啟多久。門開的時間比正常長，是搭便車或尾隨的跡象。</p>
      <p>伺服器機房的門一天的日誌（假設）：</p>
      ${pre(logLines)}
      <p>一次典型的開啟約持續 ${M.NORMAL_OPEN.toFixed(1)} 秒（中位數）。有 ${flagged.length === 2 ? "兩個" : flagged.length} 次開啟（在 ${flagged.map(r => r[0]).join(' and ')}）持續了 ${flagged.map(r => `${r[2].toFixed(1)} s`).join(' and ')}，超過為審查設定的 ${M.OPEN_LIMIT} 秒上限，而且兩次都使用證件 ${flagged[0][1]}：一張證件，卻有不止一個人通過的時間。</p>
      <p>接著防禦者轉向攝影機。即時與錄製的影像，可在偵測到入侵後追蹤攻擊者的路徑與行動，而搭配臉部辨識軟體的攝影機，可在未經授權的人進入管制區域時發出警報。</p>`,
    cam: { target: [ST.doorlog + 0.4, 2.2, 0], az: -2, el: 6, dist: 32 }, lit: 'logbars', look: {}, scene: 'doorlog',
    fig: "刷卡日誌中的門開啟時間",
  },
];

const at = (s, k) => M.T(s, k);
const where = t => M.inServerRoom(M.kf(M.ADV, t)) ? "伺服器機房" : "途中";
export const PLATES = {
  office: { text: "一間辦公室（假設）：大廳、刷卡門後的開放式辦公區、走廊、檔案室與伺服器機房。", facts: () => [['rooms', M.ROOMS.length], ['desks', M.DESKS.length]] },
  serverroom: { text: "資產：存放客戶資料的伺服器。它的門沒有鎖，門外的走廊也沒有被監看。", facts: () => [['racks', M.RACKS.length], ["門鎖", 'none']] },
  badgedoor: { text: "一道刷卡門：一張卡就能打開它，但它看不出有幾個人走過去。", facts: s => [['door', M.kf(M.D1_OPEN, at(s, 'plan'))[0] > 0.05 ? 'open' : 'shut']] },
  people: { text: "一名員工（藍色），與緊跟在後而沒被發現的攻擊者（紅色）。", facts: s => [['now', M.planPhase(at(s, 'plan'))]] },
  riskzones: { text: "CED 的三個實體風險等級，放在這間辦公室中。", facts: () => M.PRISK.map(([lvl, room]) => [room, lvl]) },
  cameras: { text: "設在出入口與伺服器機房的攝影機，各有地板上的視野範圍。", facts: s => { const t = at(s, 'plandetect'), p = M.kf(M.ADV, t); return M.CAMS.map(c => [c[0], M.inCam(c, p) ? "看到攻擊者" : '—']); } },
  motion: { text: "動作感測器設在不應該有人走動的地方：伺服器機房。它與該房間的攝影機配對，用來驗證警報。", facts: s => { const t = at(s, 'plandetect'); return [['sensor', t >= M.T_MOTION && t < M.PLAN_FADE[1] ? "偵測到動作" : 'quiet'], ['camera', t >= M.T_VERIFY && t < M.PLAN_FADE[1] ? "入侵已確認" : '—']]; } },
  guards: { text: "固定式警衛位於人流匯聚處，巡邏式警衛在周界。", facts: () => [['stationary', 'lobby'], ['patrolling', "在外面，每圈巡邏一輪"]] },
  message: { text: "一則由社交工程手法組成的訊息（假設）。", facts: () => [['tactics', M.CUES.length]] },
  cue: { text: "亮起的那一行所用的手法。", facts: s => { const p = M.pressureAt(at(s, 'pressure')), c = M.PRESSURE[p.line]; return [['tactic', c[0]], ['how', c[2]]]; } },
  org: { text: "組織：牆內的一切只能憑憑證進入。", facts: () => [['inside', "內部人員"]] },
  foes: { text: "五種攻擊者，各有典型的動機。", facts: s => { const f = M.FOES[M.foesAt(at(s, 'foes')).k]; return [['type', f[0]], ['motive', f[1]], ['note', f[2]]]; } },
  netp: { text: "一個小型網路（假設）：路由器後面有兩台工作站、一台管理伺服器、一台資料伺服器與一台日誌伺服器。", facts: () => [['devices', Object.keys(M.NETP.at).length - 1]] },
  intrusion: { text: "攻擊者的進展，一次一個階段。", facts: s => { const p = M.phasesAt(at(s, 'phases')); return [['phase', `${M.PHASES.length} 中的 ${p.k + 1}：${M.PHASES[p.k][0]}`], ['doing', M.PHASES[p.k][1]]]; } },
  logs: { text: "日誌伺服器對所發生之事的紀錄，直到攻擊者把它改掉。", facts: () => [['entries', M.LOGS.length]] },
  asset: { text: "資產：一台存放客戶資料的伺服器。", facts: () => [['asset', 'data']] },
  vuln: { text: "漏洞：一扇沒有鎖的門。裝上鎖，這條路就被關上。", facts: s => [['door', M.tripleAt(at(s, 'triple')).open ? "沒有鎖" : 'locked']] },
  threat: { text: "威脅：一名想要這些資料的攻擊者。", facts: s => [["到達資產", M.tripleAt(at(s, 'triple')).hit ? "是：風險成真" : 'no']] },
  lock: { text: "一把鎖：消除漏洞的預防型實體控制措施。", facts: () => [['type', 'physical'], ['function', 'preventative']] },
  matrix: { text: "橫軸是可能性，縱軸是嚴重程度。每個格子的質性評級結合了兩者。", facts: () => [['scale', M.RATINGS.join(', ')]] },
  risks: { text: "一家獸醫診所（假設）的風險，每項依其可能性與嚴重程度擺放。", facts: s => { const r = M.RISKS[M.matrixAt(at(s, 'matrix')).lit]; return [['risk', `${r.n}. ${r.name}`], ['likelihood', M.LIKE[r.l]], ['severity', M.SEV[r.s]], ['rating', r.rate]]; } },
  losses: { text: "量化評級：每項風險每年的預估損失（假設），以其長條的高度表示。", facts: () => M.RISKS_BY_LOSS.map(r => [`${r.n}. ${r.name}`, `${usd(r.loss)}`]) },
  stations: { text: "管理風險的四種方式，依到達剩餘風險的順序排列。", facts: () => [['options', M.RESPONSES.join(', ')]] },
  riskcol: { text: `風險：每年預估 ${usd(R.start)}（假設）。它的高度就是剩下的部分。`, facts: s => { const r = M.respondAt(at(s, 'respond')); return [['at', M.RESPONSES[r.station]], ["剩餘風險", `每年 ${usd(Math.round(r.left / 1000) * 1000)}`]]; } },
  insurer: { text: "轉移：由保險公司承擔一部分負擔。", facts: () => [['transferred', usd(R.transfer)]] },
  control: { text: "緩解：加密與纜線鎖。", facts: () => [['removes', usd(R.mitigate)], ['costs', `每年 ${usd(R.control)}`], ["具成本效益", M.COST_EFFECTIVE ? 'yes' : 'no']] },
  record: { text: "一筆客戶紀錄（假設）。", facts: () => [['balance', M.CIA_VAL[0]]] },
  cia: { text: "機密性、完整性與可用性，一次被破壞一項。", facts: s => { const c = M.CIA[M.ciaAt(at(s, 'cia')).k]; return [['principle', c[0]], ['ensures', c[1]], ["沒有它", c[2]]]; } },
  ctlgrid: { text: "左側是三種類型的控制措施，上方是三種功能。", facts: () => [['types', M.TYPES.join(', ')], ['functions', M.FUNCS.join(', ')]] },
  ctl: { text: "每種類型與功能各一個例子。", facts: s => { const c = M.CONTROLS[M.gridAt(at(s, 'grid')).k]; return [['control', c[2]], ['type', M.TYPES[c[0]]], ['function', M.FUNCS[c[1]]]]; } },
  rings: { text: "資料周圍的六層防禦。", facts: () => M.LAYERS.map((l, i) => [`${i + 1}`, l]) },
  intruder: { text: "攻擊者，由外向內推進。", facts: s => { const r = M.ringsAt(at(s, 'rings')); return [["已通過的層", `${Math.min(r.crossed, M.STOP)} of ${M.LAYERS.length}`], ["被擋下於", r.halted ? `${M.LAYERS[M.STOP]}層` : '—']]; } },
  door1: { text: "通往受限區域的刷卡門，與它的讀卡機。", facts: s => [['door', M.doorAt(at(s, 'door')).door > 0.05 ? 'open' : 'shut']] },
  pawns: { text: "員工（藍色）與攻擊者（紅色）。", facts: s => { const d = M.doorAt(at(s, 'door')); return [['attack', d.piggy ? 'piggybacking' : 'tailgating'], ['employee', d.piggy ? "扶住門：被說服" : 'unaware']]; } },
  surf: { text: "肩窺：讀取使用者輸入或看到的內容。", facts: () => [["所見的內容", `PIN ${M.PIN}`]] },
  dumpster: { text: "翻垃圾桶：垃圾裡仍然有資訊。", facts: () => [['found', "貼在便利貼上的密碼"]] },
  clone: { text: "卡片複製：讀取卡號並寫入空白卡。", facts: () => [["卡號", M.BADGE_ID], ["副本可開啟", "原卡能開的一切"]] },
  workstation: { text: "一台 USB 連接埠外露的工作站。", facts: s => [["已插上", M.portsAt(at(s, 'ports')).k === 0 ? "一支帶有惡意軟體的 USB 隨身碟" : '—']] },
  power: { text: "供電給一台伺服器的電箱。", facts: s => { const p = M.portsAt(at(s, 'ports')); return [['server', p.k === 1 && p.on > 0.5 ? "無法使用：沒有電" : 'running']]; } },
  flood: { text: "自然災害：水淹到設備。", facts: () => [['threat', "自然災害"]] },
  desk: { text: "開放式辦公區中的一張桌子。", facts: () => [['rules', M.POLICY.length]] },
  policy: { text: "工作站安全政策，一條規則一條規則地套用。", facts: s => { const d = M.deskAt(at(s, 'desk')); return M.POLICY.map(([r], i) => [r, d.fix[i] > 0.5 ? 'done' : "尚未"]); } },
  perimeter: { text: "圍籬、大門與護欄柱：具嚇阻作用的實體控制措施。", facts: () => [['function', "嚇阻、預防"]] },
  vestibule: { text: "門禁隔間：只有在外門關上、且裡面只有一人時，內門才會打開。", facts: s => { const v = M.vestAt(at(s, 'site')); return [['inside', v.two ? "兩個人：內門保持鎖住" : "一個人或沒有人"]]; } },
  vestpeople: { text: "員工（藍色）與攻擊者（紅色）試圖用同一張證件一起通過。", facts: () => [['badges', 1]] },
  logbars: { text: "每次刷卡時，伺服器機房的門開了多久（假設）。紅色：超過審查上限。", facts: () => [['openings', M.DOORLOG.length], ['flagged', M.FLAGGED.length], ['median', `${M.NORMAL_OPEN.toFixed(1)} s`]] },
  limit: { text: `審查上限：${M.OPEN_LIMIT} 秒。`, facts: () => [['limit', `${M.OPEN_LIMIT} s`]] },
};
