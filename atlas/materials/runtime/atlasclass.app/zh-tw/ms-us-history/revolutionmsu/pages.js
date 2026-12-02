// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, EP, NP } from './world.js';

const k = n => n.toLocaleString('en-US');
const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;

export const PAGES = [
  {
    kicker: "第 3 章", title: "美國革命", sub: '1775–1783',
    body: `
      <p class="lede">1776 年,殖民地宣布自己是自由獨立的州。接下來又打了七年的仗,才讓它成為事實。</p>
      <p>圖中是<b>《獨立宣言》</b>。它的第一部分(紅色)說明關於政府的想法,美國人從那時起一直為這些想法爭論,也一直引用它們。它很長的中間部分(藍色)列出殖民地居民對國王喬治三世的各項控訴。下方是簽署者的名字,一個一個填進去。</p>
      <p>這一章跟著獨立革命走:從決定獨立,經過戰爭,到承認一個新國家的和平。</p>`,
    cam: { target: [ST.decl, 4.4, 0], az: 0, el: 6, dist: 44 }, lit: 'preamble', look: {}, scene: 'decl',
    fig: "《獨立宣言》",
  },
  {
    kicker: '3.1', title: "《常識》和《獨立宣言》", sub: "從抗議到獨立,1776 年",
    body: `
      <p class="lede">萊辛頓戰役之後一年,大多數殖民地居民還是希望和國王和平相處。一本小冊子幫忙改變了他們的想法。</p>
      <p>湯瑪斯·潘恩寫的《<i>常識</i>》(Common Sense)在 ${M.DECL.cs} 出版。它用淺白的話主張,一座島統治一整個大陸是沒有道理的,國王只是靠繼承來統治,不是靠正當的權利。人們在酒館裡把它大聲朗讀,到處都有賣。</p>
      <p>在 ${M.DECL.lee},第二屆大陸會議投票贊成獨立。在 ${M.DECL.adopted},會議通過了《宣言》,主要由<b>湯瑪斯·傑佛遜</b>執筆。它最有名的一句話說明了政府的目的:</p>
      <blockquote>“${M.TRUTHS}”</blockquote>
      <blockquote>“${M.CONSENT}”</blockquote>
      <p>這些想法來自啟蒙運動,特別是約翰·洛克:人有<b>天賦人權</b>;政府的存在是為了保護這些權利;政府的權力來自<b>被統治者的同意</b>;而且當一個政府破壞人民的權利時,人民可以改變它。有 ${M.DECL.signers} 位代表簽署了它,大多數在 ${M.DECL.signed} 簽署。</p>
      <p>“all men are created equal”(人人生而平等)這句話當時還不適用於每個人。殖民地約有五分之一的人是奴隸,婦女也不能投票。但是後來的美國人,包括廢奴主義者和爭取婦女權利的改革者,就是用這些話來要求自己的權利。</p>`,
    cam: { target: [ST.decl, 5.2, 0], az: 0, el: 6, dist: 34 }, lit: 'preamble', look: {}, scene: 'decl',
    fig: "序言",
  },
  {
    kicker: '3.2', title: "愛國者和效忠派", sub: "一個分裂的民族",
    body: `
      <p class="lede">不是每個殖民地居民都想要獨立。獨立革命同時也是美國人之間的一場內戰。</p>
      <ul class="rules">
        <li><b>愛國者</b>支持獨立。許多人是農民、工匠、商人和種植園主,不滿英國的稅和控制。</li>
        <li><b>效忠派</b>仍然忠於國王。有些人是王室官員,或是和英國做生意的商人;有些人只是害怕戰爭和混亂。戰爭結束時,有數萬人去了加拿大或英國。</li>
        <li>許多人保持<b>中立</b>,等著看誰會贏,有些人隨著軍隊來來去去而換邊。</li>
      </ul>
      <p>其他美國人選擇了似乎能給他們最多好處的一邊。在 ${M.SIDES.dunmore.split(', ')[1]},維吉尼亞的王室總督鄧莫爾勛爵(Lord Dunmore)承諾,被愛國者奴役的人如果加入英軍就能得到自由。戰爭期間,數千名奴隸逃到英軍的陣線。估計有 ${k(M.SIDES.blackPatriots)} 名黑人士兵,有自由人也有奴隸,在愛國者這一邊作戰。大多數美洲原住民各族站在英國這一邊,因為英國曾經試著不讓移民進入他們的土地。</p>
      <p>圖是示意圖,不是人數統計:沒有人數過雙方各有多少人。</p>`,
    cam: { target: [ST.people, 0.6, 0.4], az: 0, el: 30, dist: 46 }, lit: 'patriots', look: {}, scene: 'people',
    fig: "愛國者、效忠派和未決定的人",
  },
  {
    kicker: '3.3', title: "轉動的點", sub: "特倫頓、薩拉托加、福吉谷和法國",
    body: `
      <p class="lede">英國有比較強的陸軍和海軍。愛國者必須避免輸掉,直到英國放棄。</p>
      <p>戰爭一開始進行得不順利。英軍在 1776 年佔領了紐約,華盛頓的軍隊穿過紐澤西撤退。接著,在 ${M.TURN.trenton} 的夜裡,華盛頓渡過結冰的德拉瓦河,在<b>特倫頓</b>出其不意地攻擊敵軍,這場小勝利讓軍隊和他們的希望繼續活著。</p>
      <p>1777 年,一支從加拿大向南進軍的英軍,在紐約州的<b>薩拉托加</b>被包圍,並在 ${M.TURN.saratoga} 投降。薩拉托加是<b>轉捩點</b>:它讓法國相信美國人有可能獲勝。在 ${M.TURN.france},法國和美國簽訂同盟條約,並派出士兵、金錢和海軍。</p>
      <p>那年冬天,在賓夕法尼亞的<b>福吉谷</b>,約 ${k(M.TURN.valley.of)} 名士兵中,有將近 ${k(M.TURN.valley.died)} 人死於疾病和寒冷。普魯士軍官馮·施托伊本男爵(Baron von Steuben)把倖存的人訓練成一支訓練更好的軍隊。</p>
      <p>紅色圖釘是愛國者的勝利;藍色圖釘是英軍的勝利。</p>`,
    cam: { target: EP(-75.5, 40.5), az: 0, el: 58, dist: 46 }, lit: 'pwins', look: {}, scene: 'war',
    fig: "北方的戰爭,1775–1778 年",
  },
  {
    kicker: '3.4', title: "約克鎮", sub: "南方的戰爭,以及愛國者為什麼獲勝",
    body: `
      <p class="lede">1778 年,英國把戰爭轉到南方,希望那裡的效忠派會起來幫助它。</p>
      <p>英軍佔領了沙瓦納和查爾斯頓,在卡姆登獲勝。但是愛國者民兵在國王山獲勝,大陸軍在考彭斯獲勝。英軍的康華里將軍進入維吉尼亞,在海岸邊的<b>約克鎮</b>紮營,等待海軍。</p>
      <p>法國艦隊先到了,封鎖了切薩皮克灣(深色的船)。華盛頓的軍隊和法國軍隊包圍了約克鎮。在 ${M.YORK.date},康華里帶著約 ${k(M.YORK.surrendered)} 名士兵和水手投降。有些地方還在打,但英國已經放棄想要贏得戰爭。</p>
      <table class="data"><tr><th>愛國者為什麼獲勝</th><th></th></tr>
        ${row("他們在自己的家園作戰", "他們熟悉土地,而且每個地區都有民兵")}
        ${row('leadership', "華盛頓在一次次失敗中,讓軍隊保持團結")}
        ${row("外國的援助", "法國派出軍隊、金錢和海軍;西班牙和荷蘭也和英國作戰")}
        ${row("戰鬥的理由", "他們是在保衛自己的家園和自己的理念")}
        ${row('distance', "英國必須把士兵和補給品運送 3,000 英里")}</table>`,
    cam: { target: EP(-79, 36), az: 0, el: 58, dist: 44 }, lit: 'fleet', look: {}, scene: 'war',
    fig: "南方的戰爭,1778–1781 年",
  },
  {
    kicker: '3.5', title: "《巴黎條約》,1783 年", sub: "地圖上的一個新國家",
    body: `
      <p class="lede">和平條約在 ${M.PEACE.date} 於巴黎簽署。</p>
      <p>英國承認美國是一個獨立的國家。這個新國家向西延伸到<b>密西西比河</b>,北到英屬加拿大,南到佛羅里達,而佛羅里達被英國還給了西班牙。美國人贏得在紐芬蘭外海捕魚的權利,雙方也承諾償還債務,並公平對待效忠派。</p>
      <p>看地圖:這個新國家比十三個殖民地大得多。看它從海岸向西一直填滿到那條河。阿帕拉契山脈以西的大部分土地,仍然是美洲原住民各族的家園,他們沒有被邀請參加和談。英國沒有問過他們,就把他們的土地讓出去,移民很快就湧向西部。</p>`,
    cam: { target: NP(-84, 39), az: 0, el: 58, dist: 74 }, lit: 'usa', look: {}, scene: 'treaty',
    fig: "1783 年之後的北美洲",
  },
  {
    kicker: '3.6', title: "誰贏得了什麼", sub: "婦女、非裔美國人和原住民各族",
    body: `
      <p class="lede">獨立革命是為了自由和平等而戰,但是它並沒有把它們帶給每一個人。</p>
      <p>男人去打仗的時候,<b>婦女</b>經營農場和事業、募款、製作補給品,還像廚師和護士一樣跟隨軍隊;少數人,像黛博拉·桑普森,偽裝起來上戰場。1776 年,艾比該·亞當斯寫信給她的丈夫約翰,他是國會議員:</p>
      <blockquote>“${M.LADIES}”</blockquote>
      <p>新的各州並沒有讓婦女投票(紐澤西讓一部分婦女投票,直到 1807 年)。</p>
      <p><b>非裔美國人</b>在雙方都有人作戰,希望能得到自由。在北方,各州開始終結奴隸制:1777 年的佛蒙特,接著是賓夕法尼亞、麻薩諸塞和其他州。在南方,奴隸制還是繼續存在。</p>
      <p><b>美洲原住民各族</b>失去最多。英國離開之後,他們面對的是一個渴望得到他們土地的新國家。</p>
      <p>不過,獨立革命的理念,也就是人人平等、政府的權力來自被統治者的同意,成了承諾,後來的美國人努力要讓它們對所有人都成真。</p>`,
    cam: { target: [ST.people, 0.6, 0.4], az: 0, el: 30, dist: 46 }, lit: 'undecided', look: {}, scene: 'people',
    fig: "一個分裂的民族",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  decl: { text: "《獨立宣言》:殖民地為什麼脫離英國。", facts: () => [['adopted', M.DECL.adopted], ["主要執筆者", "湯瑪斯·傑佛遜"]] },
  preamble: { text: "序言:人人生而平等,擁有生命、自由和追求幸福的權利;政府的權力來自被統治者的同意。", facts: () => [["這些想法的來源", "啟蒙運動、約翰·洛克"]] },
  grievances: { text: "控訴:國王做錯的事的清單,從未經同意的課稅,到在和平時期駐紮軍隊。", facts: () => [['charges', `${M.DECL.grievances}`]] },
  signers: { text: "簽署者:第二屆大陸會議中十三個州的代表。", facts: s => [["目前已簽署", `${M.signed(s.c)} of ${M.DECL.signers}`], ["大多數人簽署於", M.DECL.signed]] },
  colonists: { text: "一個分裂民族的示意圖。沒有人數過雙方各有多少人。", facts: () => [] },
  patriots: { text: "愛國者:支持獨立的殖民地居民。", facts: () => [["愛國者這一邊的黑人士兵", `about ${k(M.SIDES.blackPatriots)}`]] },
  undecided: { text: "中立和未決定的人:許多人等著看誰會贏,有些人換了邊。", facts: () => [] },
  loyalists: { text: "效忠派:仍然忠於國王的殖民地居民。", facts: () => [["戰爭之後", "數萬人離開"]] },
  seaboard: { text: "十三個州,大部分戰鬥發生的地方。", facts: s => [['date', M.monthOf(M.warYear(s.c))]] },
  pwins: { text: "愛國者(以及在約克鎮的法國)的勝利。", facts: s => [["至目前為止", `${M.wins(s.c, 'P')}`]] },
  bwins: { text: "英軍的勝利:英國佔領了最大的城市,卻無法掌握鄉間。", facts: s => [["至目前為止", `${M.wins(s.c, 'B')}`]] },
  fleet: { text: "封鎖切薩皮克灣的法國艦隊,把康華里困在約克鎮。", facts: () => [['surrender', M.YORK.date]] },
  na: { text: "北美洲,做成紙的浮雕地形。", facts: () => [] },
  usa: { text: "1783 年的美國:從大西洋到密西西比河,從加拿大到佛羅里達。", facts: () => [["條約簽署", M.PEACE.date]] },
  canada: { text: "英屬北美洲:加拿大仍是英國的,許多效忠派搬到那裡。", facts: () => [] },
  spainna: { text: "西屬美洲:密西西比河以西的路易斯安那,以及被英國還給西班牙的佛羅里達。", facts: () => [] },
};
