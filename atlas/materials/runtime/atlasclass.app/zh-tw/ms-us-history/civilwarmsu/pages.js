// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, NP } from './world.js';

const k = n => n.toLocaleString('en-US');
const MAP = { target: NP(-86, 36), az: 0, el: 58, dist: 68 };

export const PAGES = [
  {
    kicker: "第 9 章", title: "南北戰爭", sub: '1861–1865',
    body: `
      <p class="lede">從 1861 年到 1865 年,美國人彼此作戰,打了美國歷史上死傷最慘重的一場戰爭。</p>
      <p>地圖顯示雙方:<b>北方聯邦</b>(藍色)和<b>南方邦聯</b>(紅色,是脫離聯邦的十一個州)。圖釘標出這一章的戰役和地點,藍色是北軍的勝利,紅色是南軍的勝利。</p>
      <p>戰爭一開始,是為了保住聯邦。後來也變成要終結奴隸制的戰爭,最後聯邦重新統一,四百萬人獲得自由。</p>`,
    cam: MAP, lit: 'confederacy', look: {}, scene: 'map',
    fig: "北方聯邦和南方邦聯",
  },
  {
    kicker: '9.1', title: "桑特堡和雙方的實力", sub: "1861 年 4 月",
    body: `
      <p class="lede">在 ${M.SUMTER},南方邦聯的大砲對桑特堡開火。桑特堡是南卡羅來納州查爾斯頓港口裡的一座北軍堡壘。戰爭開始了。</p>
      <p>林肯號召志願兵去平定叛亂,另外四個州:維吉尼亞、阿肯色、北卡羅來納和田納西,加入了南方邦聯。</p>
      <p>北方幾乎所有軍隊需要的東西都比較多:北方約有 ${M.SIDES.unionPop} 百萬人,南方約有 ${M.SIDES.csaPop} 百萬人,其中約 ${M.SIDES.enslaved} 百萬人是奴隸,不被允許參戰。北方生產全國約 ${M.SIDES.unionMfg}% 的工廠產品,也擁有大部分鐵路。</p>
      <p>南方也有別的優勢。南方只需要守住自己的土地,不必去征服別人,而且士兵是為自己的家園而戰。南方有李將軍(<b>Robert E. Lee</b>)這樣優秀的將領,也希望買它棉花的英國會幫助自己。</p>`,
    cam: { target: [ST.sides, 2.8, 0], az: 0, el: 12, dist: 36 }, lit: 'unionres', look: {}, scene: 'sides',
    fig: "1861 年的雙方",
  },
  {
    kicker: '9.2', title: "戰略與早期戰役", sub: '1861–1862',
    body: `
      <p class="lede">北方的計畫是像一條巨大的蛇一樣,把南方越勒越緊:這就是<b>蟒蛇計畫</b>。</p>
      <ul class="rules">
        <li>海軍<b>封鎖</b>南方港口,不讓棉花運出去,也不讓武器運進來(藍色的船)。</li>
        <li>控制<b>密西西比河</b>,把南方邦聯切成兩半(藍色的線)。</li>
        <li>攻下南方邦聯的首都維吉尼亞州里奇蒙。</li>
      </ul>
      <p>戰爭並不快結束。在第一次布爾溪戰役(1861 年 7 月),北軍士兵逃回華盛頓。在馬里蘭州的<b>安提耶坦</b>,${M.PLACES[2][1]},約有 ${k(M.ANTIETAM.casualties)} 人陣亡、受傷或失蹤:這是美國歷史上單日死傷最多的一天。李將軍的軍隊撤回維吉尼亞,這讓林肯等到了他一直在等的機會。</p>`,
    cam: MAP, lit: 'blockade', look: { anaconda: 1 }, scene: 'map',
    fig: "蟒蛇計畫",
  },
  {
    kicker: '9.3', title: "解放奴隸宣言", sub: M.EP.date,
    body: `
      <p class="lede">安提耶坦戰役之後,林肯宣布,在 ${M.EP.date},他會解放仍在叛亂各州的奴隸。</p>
      <p>《宣言》宣布:</p>
      <blockquote>“${M.FREE}.”</blockquote>
      <p>它只適用於南方邦聯各州(紅色)。留在聯邦的邊界州(深色)裡的奴隸沒有被解放,因為林肯不能冒失去這些州的風險。一開始,它解放的人很少,因為北方並沒有控制南方。但是北軍每前進一步,就帶來自由,戰爭也變成了一場反對奴隸制的戰爭。</p>
      <p>它也讓黑人男子可以加入北軍陸軍和海軍。約有 ${k(M.EP.soldiers)} 名黑人士兵在陸軍服役,約占陸軍的 ${M.EP.share}%,例如麻薩諸塞第 54 團。</p>`,
    cam: MAP, lit: 'confederacy', look: { emancip: 1 }, scene: 'map',
    fig: "《宣言》適用的地方",
  },
  {
    kicker: '9.4', title: "蓋茲堡和維克斯堡", sub: "轉捩點,1863 年 7 月",
    body: `
      <p class="lede">1863 年 7 月,北軍在相隔一天的時間裡贏得了兩場大勝利。</p>
      <p>在賓夕法尼亞州的<b>蓋茲堡</b>(${M.PLACES[3][1]}),李將軍侵入北方的行動被擋下,他再也沒有入侵過。在密西西比州的<b>維克斯堡</b>,格蘭特將軍(Ulysses S. Grant)長期的圍城在 ${M.PLACES[4][1]} 結束,北軍控制了整條密西西比河。南方邦聯被切成兩半。</p>
      <p>在 ${M.GA.date},林肯在蓋茲堡新的墓園發表演說。他的演說大約只有兩分鐘。開頭是:</p>
      <blockquote>“${M.SCORE}”</blockquote>
      <p>“Four score and seven years”是 87 年:${1863} − 87 = ${M.scoreYear()},也就是《獨立宣言》發表的那一年。林肯在最後呼籲美國人下定決心:</p>
      <blockquote>“${M.PEOPLE}”</blockquote>`,
    cam: { target: NP(-84, 37), az: 0, el: 58, dist: 54 }, lit: 'battles', look: {}, scene: 'map',
    fig: "蓋茲堡和維克斯堡,1863 年 7 月",
  },
  {
    kicker: '9.5', title: "戰爭的結束", sub: '1864–1865',
    body: `
      <p class="lede">林肯任命格蘭特為所有北軍的總司令。格蘭特在維吉尼亞不停地和李將軍作戰,同時威廉·泰庫姆塞·雪曼將軍(William Tecumseh Sherman)則向喬治亞進軍。</p>
      <p>雪曼在 1864 年 9 月攻下亞特蘭大,幫助林肯在 ${M.END.reelected} 贏得連任。接著他的軍隊向海邊的沙瓦納進軍,一路破壞鐵路、農場和補給:這是<b>全面戰爭</b>,目標是南方作戰的能力,而不只是南方的軍隊(藍色的線)。</p>
      <p>在 ${M.END.appomattox},李將軍在維吉尼亞州的<b>阿波馬托克斯縣府</b>向格蘭特投降。五天後,在 ${M.END.shot},林肯在福特劇院被約翰·威爾克斯·布思開槍射擊,隔天早上去世。</p>
      <p>這場戰爭保住了聯邦,也終結了奴隸制。它的代價非常慘重:依照長期使用的統計,約有 ${k(M.END.deaths)} 名士兵死亡,2011 年的一項研究則估計約有 ${k(M.END.newer)}。南方大部分地區成為廢墟。</p>`,
    cam: { target: NP(-81, 35), az: 0, el: 58, dist: 46 }, lit: 'march', look: { end: 1 }, scene: 'map',
    fig: "雪曼的進軍和阿波馬托克斯",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "北美洲,做成紙的浮雕地形。", facts: () => [] },
  confederacy: { text: "美利堅聯盟國(南方邦聯):脫離聯邦的十一個州。", facts: () => [['states', `${M.SIDES.csaStates}`], ['capital', "維吉尼亞州里奇蒙"], ['president', "傑佛遜·戴維斯"]] },
  union: { text: "北方聯邦:留在聯邦的州,以及西部的準州。", facts: () => [['states', `${M.SIDES.unionStates}`], ['president', "亞伯拉罕·林肯"]] },
  border: { text: "邊界州:留在聯邦的蓄奴州。《解放奴隸宣言》不適用於這些州。", facts: () => [] },
  blockade: { text: "蟒蛇計畫:封鎖海岸,奪取密西西比河。", facts: () => [["密西西比河掌握在北軍手中", M.PLACES[4][1]]] },
  battles: { text: "戰爭中的戰役和地點。", facts: () => M.PLACES.map(([n, d]) => [n, d]) },
  march: { text: "雪曼從亞特蘭大到海邊,再向北穿過兩個卡羅來納州的進軍路線。", facts: () => [['began', "1864 年 11 月"]] },
  resources: { text: "1861 年雙方的人口和工廠產品。", facts: () => [] },
  unionres: { text: "北方聯邦。", facts: () => [['people', `約 ${M.SIDES.unionPop} million`], ["工廠產品", `約 ${M.SIDES.unionMfg}%`]] },
  csares: { text: "南方邦聯。長條中顏色較深的部分是奴隸。", facts: () => [['people', `約 ${M.SIDES.csaPop} million`], ['enslaved', `約 ${M.SIDES.enslaved} million`], ["工廠產品", `約 ${100 - M.SIDES.unionMfg}%`]] },
};
