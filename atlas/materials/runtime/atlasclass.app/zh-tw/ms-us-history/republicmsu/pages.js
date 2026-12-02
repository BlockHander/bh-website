// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, NP, AP } from './world.js';

const k = n => n.toLocaleString('en-US');
const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const MAPCAM = { target: NP(-98, 39), az: 0, el: 58, dist: 78 };

export const PAGES = [
  {
    kicker: "第 6 章", title: "早期共和國", sub: '1789–1825',
    body: `
      <p class="lede">憲法只是紙上的計畫。最早的幾任總統必須讓它運作起來,而且過程中讓國家的面積增加了一倍。</p>
      <p>圖中紅色的土地是 1803 年的<b>路易斯安那購地</b>;黑線是劉易斯與克拉克前往太平洋的路線。</p>
      <table class="data"><tr><th>總統</th><th>任期</th><th>政黨</th></tr>${M.PRESIDENTS.map(([n, a, b, p]) => row(n, `${a}–${b}`, p)).join('')}</table>`,
    cam: MAPCAM, lit: 'purchase', look: {}, scene: 'lp',
    fig: "路易斯安那購地,以及劉易斯與克拉克",
  },
  {
    kicker: '6.1', title: "華盛頓樹立先例", sub: '1789–1797',
    body: `
      <p class="lede">喬治·華盛頓在 ${M.INAUG.date},於 ${M.INAUG.city} 宣誓就職。他做的每一件事都樹立了<b>先例</b>,成為後來總統的榜樣。</p>
      <ul class="rules">
        <li><b>內閣。</b>憲法裡沒有提到內閣。華盛頓選了各部門的首長來向他提供建議:${M.CABINET.map(([j, w]) => `${w} (${j})`).join(', ')}。</li>
        <li><b>執行法律。</b>在 ${M.WHISKEY},賓夕法尼亞西部的農民反抗威士忌稅。華盛頓率領民兵平息了這場<b>威士忌叛亂</b>,顯示新政府能夠執行自己的法律,而《條例》之下的舊政府做不到。</li>
        <li><b>兩個任期。</b>他做滿兩個任期就卸任。每一位總統都遵循他的榜樣,直到富蘭克林·羅斯福;第 22 條修正案(1951 年)把它變成了法律。</li>
      </ul>
      <p>在他的<b>告別演說</b>(${M.FAREWELL})中,華盛頓警告美國人,要小心激烈的政黨鬥爭,也要避免和外國結成永久的同盟。</p>`,
    cam: { target: [ST.pres - 5, 1.6, 0.8], az: 0, el: 18, dist: 40 }, lit: 'cabinet', look: {}, scene: 'pres',
    fig: "華盛頓和他的內閣",
  },
  {
    kicker: '6.2', title: "漢密爾頓、傑佛遜和最早的政黨", sub: "對國家的兩種願景",
    body: `
      <p class="lede">華盛頓的警告來得太遲了:他自己的內閣已經分裂,形成了最早的政黨。</p>
      <table class="data"><tr><th></th><th>聯邦黨</th><th>民主共和黨</th></tr>
        ${row('leader', "亞歷山大·漢密爾頓", "湯瑪斯·傑佛遜")}
        ${row("聯邦政府", 'strong', "有限;給各州更多權力")}
        ${row("解讀憲法", "<b>寬鬆</b>:國會可以做“necessary and proper”(必要且適當)的事", "<b>嚴格</b>:只能做憲法明確允許的事")}
        ${row("經濟", "貿易、銀行和製造業", "農民和土地")}
        ${row("支持最強的地方", "新英格蘭和城市", "南部和西部")}</table>
      <p>漢密爾頓的計畫是讓聯邦政府償還各州的戰爭債務,並設立<b>國家銀行</b>(${M.BANK})。傑佛遜主張,憲法並沒有給國會設立銀行的權力。</p>
      <p>在 1800 年的選舉中,傑佛遜擊敗了聯邦黨的總統約翰·亞當斯,權力和平地從一個政黨轉移到另一個政黨。傑佛遜稱它為「1800 年革命」。石板顯示每位總統的政黨:藍色是聯邦黨,紅色是民主共和黨。</p>`,
    cam: { target: [ST.pres, 1.6, 0.4], az: 0, el: 16, dist: 56 }, lit: 'republicans', look: {}, scene: 'pres',
    fig: "前五位總統,依政黨分類",
  },
  {
    kicker: '6.3', title: "Marbury v. Madison", sub: `司法審查,${M.MARBURY.date.split(', ')[1]}`,
    body: `
      <p class="lede">1803 年,最高法院主張它有權推翻與憲法衝突的法律。</p>
      <p>威廉·馬伯里在亞當斯總統卸任的最後幾天,被任命為治安法官,但是他的任命狀始終沒有送到。他請求最高法院命令傑佛遜的國務卿詹姆斯·麥迪遜把它送來。</p>
      <p>首席大法官<b>約翰·馬歇爾</b>裁定,馬伯里應該得到他的任命狀,但是${M.MARBURY.act}中讓他直接向最高法院提出案子的那一部分,超出了憲法所允許的範圍。所以法律的那一部分無效。馬歇爾寫道:</p>
      <blockquote>“${M.SAY}”</blockquote>
      <p>這項權力,也就是<b>司法審查</b>,讓法院成為平等的部門,能夠制衡國會和總統。圖中把它畫成天秤:憲法比任何與它衝突的法律都重。</p>`,
    cam: { target: [ST.court, 2.4, 0], az: 0, el: 10, dist: 30 }, lit: 'constitution', look: {}, scene: 'court',
    fig: "司法審查",
  },
  {
    kicker: '6.4', title: "路易斯安那購地", sub: "以及劉易斯與克拉克,1803–1806 年",
    body: `
      <p class="lede">1803 年,美國從法國手中買下路易斯安那,國土面積幾乎增加了一倍。</p>
      <p>傑佛遜原本只想買下新奧爾良,那是西部農民沿密西西比河運出作物的港口。但是法國統治者拿破崙需要錢來打歐洲的戰爭,就提出把整個路易斯安那賣給美國。條約在 ${M.LP.date} 簽署:約 ${k(M.LP.sqmi)} 平方英里的土地,價格是 $${k(M.LP.cost)},大約每平方英里 $${Math.round(M.perSqMi())},也就是每英畝約 ${Math.round(100 * M.perAcre())} 美分。</p>
      <p>傑佛遜主張嚴格解讀憲法,而憲法並沒有提到買土地。他還是買了,認為這個機會太好,不能錯過。</p>
      <p>他派<b>梅里韋瑟·劉易斯</b>和<b>威廉·克拉克</b>去探索這片土地。他們的探險隊(Corps of Discovery)在 ${M.LC.left} 出發,沿密蘇里河而上,在休休尼族女子<b>莎卡嘉薇亞</b>擔任翻譯的幫助下翻越落磯山脈,並在 ${M.LC.pacific} 抵達太平洋。他們在 ${M.LC.back} 回來,帶回了地圖、動植物的筆記,以及住在那裡的各民族的知識。</p>`,
    cam: MAPCAM, lit: 'lewisclark', look: {}, scene: 'lp',
    fig: "劉易斯與克拉克的路線",
  },
  {
    kicker: '6.5', title: "1812 年戰爭", sub: '1812–1815',
    body: `
      <p class="lede">美國在 ${M.WAR.declared} 又和英國開戰了。</p>
      <p><b>原因。</b>英國正在和法國交戰,攔下美國的船,抓走數千名美國水手去為英國海軍服役(<b>強徵水手</b>)。在西部,移民指責英國給原住民各族提供武器;蕭尼人領袖<b>特庫姆塞</b>正在聯合各族,抵抗美國的擴張。國會裡的“主戰派”(War Hawks)也希望奪取加拿大。</p>
      <p><b>戰爭。</b>美國攻打加拿大失敗了。美國在伊利湖和泰晤士河獲勝,特庫姆塞在那裡陣亡。在 ${M.WAR.burned},英軍燒毀了華盛頓特區,包括白宮。但是麥克亨利堡在巴爾的摩守住了,啟發了法蘭西斯·斯科特·基寫下《星條旗》(“The Star-Spangled Banner”)。</p>
      <p><b>結果。</b>《根特條約》(${M.WAR.ghent})沒有改變任何邊界。在消息傳來之前,安德魯·傑克森打贏了新奧爾良戰役(${M.WAR.orleans})。美國人對自己的國家有了新的驕傲,密西西比河以東的原住民各族則失去了英國這個盟友。</p>
      <p>紅色圖釘是美國的勝利,藍色是英國的勝利。</p>`,
    cam: { target: NP(-82, 38), az: 0, el: 58, dist: 52 }, lit: 'war1812', look: { war: 1 }, scene: 'lp',
    fig: "1812 年戰爭",
  },
  {
    kicker: '6.6', title: "門羅主義", sub: M.MONROE.date,
    body: `
      <p class="lede">戰爭結束後,美國人覺得非常團結,所以詹姆斯·門羅總統的那幾年被稱為“友好時代”(Era of Good Feelings)。聯邦黨也漸漸消失了。</p>
      <p>同時,西班牙在拉丁美洲的大部分殖民地已經贏得獨立。門羅擔心歐洲強權會想把它們奪回去。在他於 ${M.MONROE.date} 給國會的咨文中,他宣布:</p>
      <blockquote>“${M.DOCTRINE}.”</blockquote>
      <p>作為交換,美國不會介入歐洲的戰爭。這項<b>門羅主義</b>在接下來的一個世紀裡指引了美國的外交政策。一開始,美國的海軍不夠強,無法執行它;英國的海軍做到了,因為英國也希望拉丁美洲對貿易開放。</p>`,
    cam: { target: AP(-45, 18), az: 0, el: 58, dist: 84 }, lit: 'usa1823', look: {}, scene: 'doc',
    fig: "1823 年的美洲和歐洲",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  washington: { text: "喬治·華盛頓,1789–1797 年擔任總統。他不屬於任何政黨。", facts: () => [['inaugurated', M.INAUG.date]] },
  federalists: { text: "聯邦黨:強大的聯邦政府、寬鬆解讀憲法、貿易和製造業。", facts: () => [['leader', "亞歷山大·漢密爾頓"], ['president', "約翰·亞當斯,1797–1801 年"]] },
  republicans: { text: "民主共和黨:有限的聯邦政府、嚴格解讀憲法、農民。", facts: () => [['leader', "湯瑪斯·傑佛遜"]] },
  cabinet: { text: "華盛頓的第一屆內閣:向總統提供建議的各部門首長。", facts: () => M.CABINET.map(([j, w]) => [j, w]) },
  scales: { text: "正義的天秤:當一項法律和憲法衝突時,憲法勝出。", facts: () => [['case', "Marbury v. Madison"], ['decided', M.MARBURY.date]] },
  constitution: { text: "憲法,最高的法律。", facts: () => [["首席大法官", M.MARBURY.chief]] },
  law: { text: `${M.MARBURY.act}第 13 節,最高法院認為它超出了憲法所允許的範圍。`, facts: s => [['status', M.struck(s.c) > 0.5 ? 'void' : 'challenged']] },
  na: { text: "北美洲,做成紙的浮雕地形。", facts: () => [] },
  us1803: { text: "1803 年的美國,從大西洋到密西西比河。", facts: () => [] },
  purchase: { text: "路易斯安那購地:1803 年從法國買下。", facts: () => [['area', `約 ${k(M.LP.sqmi)} 平方英里`], ['price', `$${k(M.LP.cost)}`], ["每英畝", `約 ${Math.round(100 * M.perAcre())}¢`]] },
  lewisclark: { text: "劉易斯與克拉克的路線,從聖路易附近到太平洋。", facts: s => [['now', M.trekStep(s.c)]] },
  war1812: { text: "1812 年戰爭的各場戰役。", facts: () => [['declared', M.WAR.declared], ['peace', M.WAR.ghent]] },
  atl: { text: "1823 年的大西洋世界。", facts: () => [] },
  newnations: { text: "拉丁美洲的新國家,脫離西班牙和葡萄牙而獨立,海地則脫離法國而獨立。", facts: () => [] },
  usa1823: { text: "美國,它警告歐洲不要在美洲建立新的殖民地。", facts: () => [["給國會的咨文", M.MONROE.date]] },
  europe: { text: "歐洲強權。這項主義警告它們,不要在美洲建立新的殖民地。", facts: () => [] },
};
