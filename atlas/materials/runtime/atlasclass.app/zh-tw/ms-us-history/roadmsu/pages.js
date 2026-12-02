// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, NP } from './world.js';

const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const yr = y => Math.floor(y);
const acts = kind => M.ACTS.filter(r => r[2] === kind);

export const PAGES = [
  {
    kicker: "第2章", title: "通往革命之路", sub: '1754–1775',
    body: `
      <p class="lede">1763 年時,大多數殖民地居民以身為英國人為榮。十二年後,殖民地民兵卻向英國士兵開槍。</p>
      <p>是什麼改變了?英國打贏了一場長期戰爭,為了支付戰費,國會開始直接向殖民地徵稅。殖民地居民回應說,只有他們自己選出的議會才能向他們徵稅。</p>
      <p>時間軸顯示了這個模式。前面每一個紅色方塊是一項英國法令,大多是國會通過的法律;後面每一個藍色方塊是殖民地的一項回應。法令、回應、更強硬的法令、更強硬的回應:從 ${M.TL.y0} 到 ${yr(M.ACTS.at(-1)[0])},一步步走向戰爭。</p>`,
    cam: { target: [ST.acts, 1.4, 0.4], az: 0, el: 22, dist: 66 }, lit: 'timeline', look: {}, scene: 'acts',
    fig: "法案與回應,1763–1775",
  },
  {
    kicker: '2.1', title: "法國與印第安戰爭", sub: `${M.WAR.y0}–${M.WAR.y1}`,
    body: `
      <p class="lede">英國和法國都宣稱擁有俄亥俄河谷。兩國為此爆發的戰爭,後來演變成一場世界大戰。</p>
      <p>${M.WAR.y0},一位年輕的維吉尼亞軍官<b>喬治·華盛頓</b>在俄亥俄附近與法軍交火,並在必要堡(Fort Necessity)被迫投降。殖民地居民把接下來的戰爭稱為<b>法國與印第安戰爭</b>(French and Indian War),因為法國與許多美洲原住民部族並肩作戰。</p>
      <p>同一年,班傑明·富蘭克林提出<b>奧爾巴尼聯盟計畫</b>(Albany Plan of Union),打算成立一個議會,讓各殖民地聯合防衛。各殖民地議會否決了這項計畫:每個殖民地都想保有自己的權力。</p>
      <p>經過早期的挫敗後,英國派來更多軍隊並投入更多金錢。英軍攻下杜肯堡(1758 年)、魁北克(1759 年)和蒙特婁(1760 年)。在<b>巴黎條約</b>(${M.WAR.paris})中,法國把加拿大和密西西比河以東的土地讓給英國;而河西的路易斯安那,法國早已交給西班牙。看看地圖:藍色的新法蘭西變成了紅色。</p>
      <p><b>影響。</b>英國贏得了一個帝國,但國債幾乎增加一倍,從約 ${M.DEBT.before} 百萬英鎊增加到約 ${M.DEBT.after} 百萬英鎊。國會決定,殖民地居民應該幫忙負擔自己的防衛費用。</p>`,
    cam: { target: NP(-84, 40), az: 0, el: 58, dist: 80 }, lit: 'britain', look: {}, scene: 'na',
    fig: "北美洲，1754 與 1763",
  },
  {
    kicker: '2.2', title: "1763 年公告", sub: "沿著山脈劃下的界線",
    body: `
      <p class="lede">法國離開後,美洲原住民部族再也沒有可以用來牽制英國的歐洲盟友。</p>
      <p>1763 年,渥太華族領袖<b>龐蒂亞克</b>(Pontiac)率領五大湖地區的部族攻擊英軍堡壘。為了維持和平,避免再打一場花錢的戰爭,英王喬治三世頒布了<b>1763 年公告</b>:殖民地居民不得在阿帕拉契山脈以西定居(黑線)。</p>
      <p>同一條界線,從不同的立場看,意義也不同:</p>
      <ul class="rules">
        <li>對原住民部族來說,它暫時保護了他們的一部分家園。</li>
        <li>對英國政府來說,它是以低成本維持邊疆和平的辦法。</li>
        <li>對殖民地居民來說,尤其是土地投機者和曾為俄亥俄河谷作戰的農民,它奪走了他們贏得的戰利品。許多人不理會它,照樣往西遷移。</li>
      </ul>`,
    cam: { target: NP(-82, 38), az: 0, el: 60, dist: 60 }, lit: 'proc', look: { proc: 1 }, scene: 'na',
    fig: "1763 年的《皇家公告》界線",
  },
  {
    kicker: '2.3', title: "無代表,不納稅", sub: "印花稅法與湯森法案",
    body: `
      <p class="lede">殖民地居民說,國會無權向他們徵稅,因為他們沒有選出任何國會議員。</p>
      <p><b>印花稅法</b>(1765 年)對印刷用紙徵稅:報紙、執照、法律文件,甚至撲克牌。殖民地居民起而抗議。${M.STAMP.congress} 個殖民地的代表在<b>印花稅法大會</b>(Stamp Act Congress)聚會,這是殖民地第一次聯合起來反對英國的法律。商人同意進行<b>抵制</b>(boycott),拒買英國貨。自由之子(Sons of Liberty)嚇得印花賣家紛紛辭職。</p>
      <p>國會在 1766 年廢除了印花稅法,但在<b>宣示法</b>(Declaratory Act)中宣稱,它可以“in all cases whatsoever”為殖民地立法。1767 年,<b>湯森法案</b>(Townshend Acts)對玻璃、鉛、油漆、紙張和茶葉徵稅。抵制運動再度出現,<b>自由之女</b>(Daughters of Liberty)自己紡織布料,稱為家織布,不買英國布。</p>
      <table class="data"><tr><th>年份</th><th>英國法令</th></tr>${acts('act').map(r => row(yr(r[0]), r[1])).join('')}</table>`,
    cam: { target: [ST.acts - 4.5, 1.2, 0.4], az: 0, el: 22, dist: 40 }, lit: 'acts', look: {}, scene: 'acts',
    fig: "英國的法令",
  },
  {
    kicker: '2.4', title: "波士頓大屠殺與茶黨事件", sub: "1770 年與 1773 年",
    body: `
      <p class="lede">1768 年,英軍被派到波士頓維持秩序。緊張情勢升高。</p>
      <p>${M.MASSACRE.date},一群人在國王街向士兵丟雪球、辱罵。士兵開火,${M.MASSACRE.killed} 名殖民地居民死亡,其中有克里斯平·阿塔克斯(Crispus Attucks),他是一名有非洲與原住民血統的水手。保羅·里維爾(Paul Revere)刻的「波士頓大屠殺」版畫,讓憤怒傳遍各殖民地。然而愛國者律師約翰·亞當斯卻在法庭上為這些士兵辯護,因為他相信每個人都應該得到公平的審判。</p>
      <p>1773 年,<b>茶稅法</b>(Tea Act)讓東印度公司能以低價在殖民地賣茶,但稅仍然包含在內。殖民地居民認為這是個詭計,要讓他們接受國會有權徵稅。${M.TEA.date}的夜晚,一些人偽裝成莫霍克族印第安人,登上停在波士頓的三艘船,把 ${M.TEA.chests} 箱茶葉倒進港裡:這就是<b>波士頓茶黨事件</b>(Boston Tea Party)。</p>`,
    cam: { target: [ST.tea, 1.2, 0.4], az: 16, el: 26, dist: 58 }, lit: 'chests', look: {}, scene: 'tea',
    fig: "波士頓港,1773 年 12 月 16 日",
  },
  {
    kicker: '2.5', title: "不可容忍法令", sub: "英國懲罰波士頓,各殖民地團結起來",
    body: `
      <p class="lede">國會為了回應茶黨事件,通過了嚴厲的法律,殖民地居民稱之為<b>不可容忍法令</b>(Intolerable Acts,1774 年)。</p>
      <ul class="rules">
        <li>波士頓港被封閉,直到茶葉的損失獲得賠償為止。</li>
        <li>麻薩諸塞失去大部分自治權;鎮民大會受到限制。</li>
        <li>英國士兵可以住進殖民地居民空著的建築。</li>
      </ul>
      <p>這些法令原本要孤立波士頓。結果其他殖民地反而送來食物並給予支持。<b>通訊委員會</b>(Committees of correspondence)是各殖民地之間互相通信的團體,他們散播了消息。</p>
      <p>${M.FCC.year}年 9 月,13 個殖民地中有 ${M.FCC.colonies} 個(除喬治亞以外)的代表在費城集會,稱為<b>第一次大陸會議</b>(First Continental Congress)。他們向國王請願,同意抵制英國貨,並呼籲殖民地居民訓練民兵。</p>
      <table class="data"><tr><th>年份</th><th>殖民地居民的回應</th></tr>${acts('answer').map(r => row(yr(r[0]), r[1])).join('')}</table>`,
    cam: { target: [ST.acts + 4.5, 1.6, -0.2], az: 0, el: 22, dist: 40 }, lit: 'answers', look: {}, scene: 'acts',
    fig: "殖民地居民的回應",
  },
  {
    kicker: '2.6', title: "萊辛頓與康科德", sub: M.ROAD.date,
    body: `
      <p class="lede">戰爭是從英軍離開波士頓、前往康科德奪取民兵的武器時開始的。</p>
      <p>1775 年 4 月 18 日夜晚,保羅·里維爾和威廉·道斯騎馬通報各鎮,英軍正規軍來了。${M.ROAD.date}黎明,英軍正規軍在列克星敦草地遇上民兵。槍聲響起,八名民兵被殺。在康科德的北橋,民兵開火還擊,英軍轉身退回波士頓。一路上,附近各鎮的民兵躲在樹木和石牆後面,從背後向他們射擊。</p>
      <p>幾十年後,詩人拉爾夫·沃爾多·愛默生把康科德的第一槍稱為“the shot heard round the world”。</p>
      <p>${M.ROAD.second},<b>第二次大陸會議</b>(Second Continental Congress)召開。它任命喬治·華盛頓為新成立的大陸軍總司令。${M.ROAD.bunker},在邦克山戰役中,殖民地居民證明他們能與英軍正規軍對抗。各殖民地已經在作戰,不過大多數人仍希望與國王議和。</p>`,
    cam: { target: [ST.road, 0.4, 0.6], az: 0, el: 34, dist: 54 }, lit: 'regulars', look: {}, scene: 'road',
    fig: "通往康科德之路,1775 年 4 月 19 日",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  na: { text: "北美洲的紙雕地形圖:戰爭前後,各方宣稱擁有哪些土地。", facts: s => [['year', `${yr(M.warYear(s.c))}`]] },
  britain: { text: "英屬北美:十三個殖民地、新斯科細亞和哈德遜灣;戰後則包括加拿大和密西西比河以東的土地。", facts: () => [["戰前的債務", `約 ${M.DEBT.before} 百萬英鎊`], ["戰後的債務", `約 ${M.DEBT.after} 百萬英鎊`]] },
  france: { text: "新法蘭西與路易斯安那:移民很少,堡壘與貿易站很多,原住民盟友很多。", facts: () => [['lost', `所有大陸土地,${M.WAR.paris}`]] },
  spain: { text: "西屬美洲。西班牙在 1763 年把佛羅里達輸給英國,但取得了密西西比河以西的路易斯安那。", facts: () => [] },
  proc: { text: "1763 年公告界線,沿著阿帕拉契山脈分水嶺:界線以外不得有殖民地居民定居。", facts: () => [["頒布者", "英王喬治三世"], ['year', `${M.WAR.proclamation}`]] },
  battles: { text: "法國與印第安戰爭的戰役,從華盛頓投降到蒙特婁陷落。", facts: () => [] },
  timeline: { text: "1763 年到 1776 年的時間軸,每一個刻度代表一年。", facts: s => [['year', `${yr(M.tlYear(s.c))}`], ['latest', M.lastAct(s.c)?.[1] ?? '']] },
  acts: { text: "英國的法令:倫敦為殖民地制定的法律與措施,以及駐在波士頓的英軍。", facts: s => [["至目前為止", `${M.count(s.c, 'act')} of ${acts('act').length}`]] },
  answers: { text: "殖民地居民的回應:請願、抵制、大會與群眾行動。", facts: s => [["至目前為止", `${M.count(s.c, 'answer')} of ${acts('answer').length}`]] },
  harbor: { text: "波士頓的格里芬碼頭,三艘茶葉船停靠的地方。", facts: () => [['date', M.TEA.date]] },
  ships: { text: `茶葉船:${M.TEA.ships.join(', the ')}。`, facts: () => [['ships', `${M.TEA.ships.length}`]] },
  chests: { text: "東印度公司的茶葉箱,被砸開後倒進港裡。", facts: s => [["目前已倒掉", `${M.dumped(s.c)}`], ["總共", `${M.TEA.chests}`]] },
  road: { text: "從波士頓向西通往列克星敦與康科德的道路。", facts: s => [['now', M.roadStep(s.c)]] },
  towns: { text: "麻薩諸塞州的波士頓、列克星敦與康科德。", facts: () => [] },
  regulars: { text: "英軍正規軍,奉命到康科德奪取民兵的武器與火藥。", facts: s => [['now', M.roadStep(s.c)]] },
  militia: { text: "民兵與即時民兵(minutemen),是來自各鎮的公民士兵,接到通知一分鐘內就能集合。", facts: () => [['date', M.ROAD.date]] },
};
