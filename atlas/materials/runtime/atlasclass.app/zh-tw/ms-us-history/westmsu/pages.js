// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, NP } from './world.js';

const k = n => n.toLocaleString('en-US');
const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const MAP = { target: NP(-97, 38), az: 0, el: 58, dist: 78 };

export const PAGES = [
  {
    kicker: "第 7 章", title: "西進擴張與改革", sub: '1820–1860',
    body: `
      <p class="lede">從 1783 年到 1853 年,美國的版圖從大西洋一路擴張到太平洋。</p>
      <p>看看地圖:每一塊新土地加入時會以紅色升起,然後與其他土地一起變成藍色。</p>
      <table class="data"><tr><th>年份</th><th>土地</th><th>方式</th></tr>${M.ACQ.map(([, n, y, h]) => row(y, n, h)).join('')}</table>
      <p>這樣的擴張是有代價的:原住民部族被迫離開自己的土地,美國還與墨西哥打了一場戰爭。同一時期,美國人修建運河、工廠與鐵路,改革者則努力改變美國社會本身。</p>`,
    cam: MAP, lit: 'louisiana', look: {}, scene: 'grow',
    fig: "美國的擴張,1783–1853 年",
  },
  {
    kicker: '7.1', title: "傑克遜與印第安人遷移", sub: "血淚之路",
    body: `
      <p class="lede">安德魯·傑克遜在 1828 年當選,是第一位來自西部的總統,深受一般白人農民與工人愛戴。但對美國東南部的原住民部族來說,他是一場災難。</p>
      <p>切羅基、克里克、喬克托、契卡索和塞米諾爾各族擁有的土地,是移民與棉花種植園主想要的。切羅基人有自己的文字、報紙和憲法,他們轉而求助法院。在<b>伍斯特訴喬治亞州案</b>(Worcester v. Georgia,${M.REMOVAL.worcester})中,最高法院裁定喬治亞的法律在切羅基族的土地上無效。傑克遜卻不執行這項裁決。</p>
      <p><b>印第安人遷移法</b>(Indian Removal Act,${M.REMOVAL.act})讓總統能用西部的土地,交換各部族的家園。${M.REMOVAL.trail},士兵強迫約 ${k(M.REMOVAL.removed)} 名切羅基人離開家園,關進營地,再向西送到<b>印第安領地</b>(Indian Territory),也就是今天的奧克拉荷馬。歷史學家估計,約有 ${k(M.REMOVAL.died)} 人死於疾病、寒冷和飢餓。切羅基人稱之為<b>血淚之路</b>(Trail of Tears)。</p>`,
    cam: { target: NP(-89, 36), az: 0, el: 58, dist: 46 }, lit: 'trail', look: { trail: 1 }, scene: 'grow',
    fig: "血淚之路,1838–1839 年",
  },
  {
    kicker: '7.2', title: "天命論", sub: "德克薩斯與奧勒岡",
    body: `
      <p class="lede">1845 年,報紙編輯約翰·奧沙利文寫道,擴張到整個大陸是美國的“manifest destiny”(天命)。許多美國人相信這個說法。</p>
      <p><b>德克薩斯。</b>美國人移居墨西哥的德克薩斯,許多人還帶著被奴役的人。${M.WAR.alamo},他們起而反抗;在阿拉莫戰敗後,他們在聖哈辛托贏得獨立。德克薩斯共和國在 1845 年加入美國。</p>
      <p><b>奧勒岡。</b>成千上萬的家庭走上<b>奧勒岡小徑</b>(Oregon Trail),乘馬車約五個月,到西北部耕種。英國與美國原本共管奧勒岡地區,1846 年雙方以北緯 49 度線劃分。</p>
      <p>對相信的人來說,天命論代表傳播民主。對墨西哥人與原住民部族來說,它代表失去土地。</p>`,
    cam: MAP, lit: 'texas', look: { tx: 1, or: 1 }, scene: 'grow',
    fig: "德克薩斯(1845 年)與奧勒岡(1846 年)",
  },
  {
    kicker: '7.3', title: "對墨西哥的戰爭,與黃金", sub: `${M.WAR.from}–${M.WAR.ca}`,
    body: `
      <p class="lede">墨西哥從未承認德克薩斯獨立,兩國對邊界的看法也不一致。</p>
      <p>${M.WAR.from},在格蘭德河沿岸交戰之後,美國宣戰。美軍攻下加利福尼亞與新墨西哥,並占領墨西哥城。有些美國人,像年輕的亞伯拉罕·林肯,反對這場戰爭,認為這是奪地的藉口。</p>
      <p>在<b>瓜達露佩–伊達戈條約</b>(Treaty of Guadalupe Hidalgo,${M.WAR.treaty})中,墨西哥割讓了<b>墨西哥割讓地</b>(Mexican Cession):加利福尼亞、內華達、猶他,以及另外四個州的部分土地。美國支付了 ${M.WAR.paid} 百萬美元。連同德克薩斯,墨西哥失去了約一半的土地。1853 年,美國以 ${M.WAR.gadsden} 百萬美元買下亞利桑那與新墨西哥南部的一塊狹長土地,稱為<b>加茲登購地</b>(Gadsden Purchase)。</p>
      <p>條約簽訂前幾天,${M.WAR.gold},加利福尼亞的薩特磨坊發現了黃金。在 1849 年的<b>淘金熱</b>中,成千上萬的人從世界各地湧來。加利福尼亞在 ${M.WAR.ca} 成為一州,也引出一個會撕裂國家的問題:新的土地是否容許奴隸制?</p>`,
    cam: MAP, lit: 'cession', look: { mc: 1 }, scene: 'grow',
    fig: "墨西哥割讓地與加茲登購地",
  },
  {
    kicker: '7.4', title: "運河、工廠與鐵路", sub: "市場經濟",
    body: `
      <p class="lede">運送貨物與製造貨物的新方法,改變了美國人的生活與工作方式。</p>
      <p><b>伊利運河</b>(Erie Canal)在 ${M.ERIE.opened} 通航。它橫越紐約州,從哈德遜河通到伊利湖,長 ${M.ERIE.miles} 英里,經過 ${M.ERIE.locks} 座船閘爬升約 ${M.ERIE.rise} 英尺,每座約 ${M.perLock().toFixed(1)} 英尺。五大湖與紐約市之間運送貨物的費用大幅下降,紐約成為全國最大的港口。圖中示範船閘如何運作:船駛入,閘門關上,水注入船閘,船就升到下一個水位。</p>
      <p><b>工廠。</b>在麻薩諸塞州的洛厄爾,紡織廠雇用農家的年輕女子,稱為「工廠女孩」(mill girls),操作紡紗與織布機器。在北方,越來越多人靠領薪水工作。</p>
      <p><b>鐵路</b>迅速擴展;到 1860 年,美國約有 ${k(M.RAIL.miles1860)} 英里的鐵軌,大部分在北方。</p>
      <p><b>移民</b>填補了新的工作,其中許多是逃避 1840 年代後期大饑荒的愛爾蘭人,以及逃避艱困時局與失敗革命的德國人。</p>`,
    cam: { target: [ST.canal, 2.0, 0.5], az: 0, el: 16, dist: 50 }, lit: 'boat', look: {}, scene: 'canal',
    fig: "伊利運河的船閘",
  },
  {
    kicker: '7.5', title: "改革的時代", sub: "廢奴、婦女權利等",
    body: `
      <p class="lede">一場宗教復興運動,即<b>第二次大覺醒</b>(Second Great Awakening),教導人們可以改善自己與社會。許多美國人開始著手改正他們眼中的錯誤。</p>
      <table class="data"><tr><th>改革</th><th>領導人與目標</th></tr>${M.REFORMS.map(([a, b]) => row(a, b)).join('')}</table>
      <p><b>廢奴主義者</b>(Abolitionists)要求結束奴隸制。${M.LIBERATOR},威廉·洛伊德·加里森創辦報紙《<i>The Liberator</i>》(解放者)。曾逃離奴隸制的弗雷德里克·道格拉斯,成為最有力的演說者。哈麗特·塔布曼透過地下鐵路(Underground Railroad)帶領被奴役的人走向自由。</p>
      <p>參與廢奴運動的女性發現,她們自己也缺少權利。${M.SENECA.dates},約 300 人在紐約的<b>塞內卡瀑布鎮</b>(Seneca Falls)集會。伊莉莎白·卡迪·斯坦頓仿照《獨立宣言》,寫了一份<b>情感宣言</b>(Declaration of Sentiments):</p>
      <blockquote>“${M.SENTIMENTS}.”</blockquote>
      <p>它要求賦予女性各項權利,包括投票權。共有 ${M.SIGNERS} 人簽署:${M.SENECA.women} 位女性與 ${M.SENECA.men} 位男性,其中有弗雷德里克·道格拉斯。</p>`,
    cam: { target: [ST.seneca, 3.2, 0], az: 0, el: 8, dist: 44 }, lit: 'women', look: {}, scene: 'seneca',
    fig: "情感宣言,1848 年",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const acq = ([key, name, year, how]) => [key, { text: `${name} (${year}): ${how}.`, facts: () => [['added', `${year}`]] }];
export const PLATES = {
  land: { text: "以今日各州界線繪製的北美洲紙雕地形圖。", facts: s => [['year', `${Math.floor(M.growYear(s.c))}`]] },
  ...Object.fromEntries(M.ACQ.map(acq)),
  territory: { text: "印第安領地,即今天的奧克拉荷馬:被迫遷移的部族被送往的地方。", facts: () => [] },
  trail: { text: "血淚之路:切羅基人在 1838–1839 年被迫向西遷移。", facts: s => [['removed', `about ${k(M.REMOVAL.removed)}`], ['died', `about ${k(M.REMOVAL.died)}`], ['now', M.stepOfTrail(s.c)]] },
  canal: { text: "伊利運河,從哈德遜河通到伊利湖。", facts: () => [['opened', M.ERIE.opened], ['length', `${M.ERIE.miles} miles`], ['locks', `${M.ERIE.locks}`], ['rise', `約 ${M.ERIE.rise} 英尺`]] },
  locks: { text: "船閘:兩端各有閘門的水室。注水能把船抬高,排水則讓船降低。", facts: () => [["每座船閘的抬升高度", `約 ${M.perLock().toFixed(1)} 英尺`]] },
  boat: { text: "運河船,由騾子或馬在纖道上行走拉動。", facts: s => [['lock', `已畫 ${Math.min(M.STEPS_DRAWN, Math.floor(M.boatAt(s.c)) + 1)} / ${M.STEPS_DRAWN}`]] },
  sentiments: { text: "情感宣言,主要由伊莉莎白·卡迪·斯坦頓撰寫。", facts: () => [['signed', M.SENECA.dates]] },
  women: { text: "簽署情感宣言的女性。", facts: s => [["目前已簽署", `${Math.min(M.signedN(s.c), M.SENECA.women)} of ${M.SENECA.women}`]] },
  men: { text: "簽署的男性,另外列出,其中有弗雷德里克·道格拉斯。", facts: s => [["目前已簽署", `${Math.max(0, M.signedN(s.c) - M.SENECA.women)} of ${M.SENECA.men}`]] },
};
