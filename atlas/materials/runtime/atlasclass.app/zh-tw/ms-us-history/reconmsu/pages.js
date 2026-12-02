// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, NP } from './world.js';

const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const AMC = { target: [ST.amend, 2.4, 0], az: 0, el: 12, dist: 40 };
const MAP = { target: NP(-89, 33), az: 0, el: 58, dist: 64 };
const [A13, A14, A15] = M.AMENDS;

export const PAGES = [
  {
    kicker: "第 10 章", title: "重建", sub: '1865–1877',
    body: `
      <p class="lede">戰爭結束後,國家必須回答幾個難題。南方各州要怎麼回到聯邦?而對四百萬剛剛脫離奴隸身分的人來說,自由又代表什麼?</p>
      <p>從 1865 年到 1877 年這段時間叫做<b>重建時期</b>。它最大的成果是三條憲法修正案,就是圖中的石板:</p>
      <table class="data"><tr><th>修正案</th><th>批准時間</th><th>內容</th></tr>${M.AMENDS.map(([n, , r, w]) => row(n, r, w)).join('')}</table>
      <p>它最大的失敗是,到了 1877 年,這些承諾在南方大多已不再被執行。</p>`,
    cam: AMC, lit: 'a14', look: {}, scene: 'amend',
    fig: "重建時期修正案",
  },
  {
    kicker: '10.1', title: "第十三修正案", sub: "奴隸制的終結,1865 年",
    body: `
      <p class="lede">《解放奴隸宣言》是戰時措施,而且沒有涵蓋邊界州。要永遠終結奴隸制,必須把它寫進憲法。</p>
      <p>國會在 ${A13[1]} 通過第十三修正案,並在 ${A13[2]} 批准:</p>
      <blockquote>“${A13[4]}”</blockquote>
      <p>約有四百萬人現在自由了。許多人出發去尋找被賣到別處的家人、合法結婚、建立教會,並尋求土地和教育。</p>`,
    cam: AMC, lit: 'a13', look: { f13: 1 }, scene: 'amend',
    fig: "第 13 條修正案",
  },
  {
    kicker: '10.2', title: "重建的兩個方案", sub: "總統對抗國會",
    body: `
      <p class="lede">林肯想讓南方快速而溫和地回來。他遇害後,出身南方的總統<b>安德魯·詹森</b>採取了寬鬆的計畫。</p>
      <p>南方各州選出許多前南方邦聯的領袖,還通過了<b>黑人法典</b>(Black Codes),這些法律限制獲得自由的人可以住在哪裡、做什麼工作,逼許多人又回到種植園。</p>
      <p>國會裡的<b>激進共和黨人</b>,例如撒迪厄斯·史蒂文斯,想懲罰叛亂的領袖,並保護獲得自由的人的權利。國會已經設立了<b>被解放奴隸事務局</b>(${M.BUREAU}),提供食物和醫療照顧,並開辦學校。在 ${M.ACTS},國會通過了《重建法案》:南方被分成 ${M.DISTRICTS} 個軍事管區,每個州必須讓黑人男子擁有投票權,並批准第十四修正案,才能回到國會。</p>
      <p>當詹森和國會對抗時,眾議院在 ${M.IMPEACH.year} <b>彈劾</b>了他。參議院的投票結果是 ${M.IMPEACH.guilty} 比 ${M.IMPEACH.notGuilty},差一票沒達到罷免他所需的 ${M.twoThirds(M.IMPEACH.guilty + M.IMPEACH.notGuilty)} 票。</p>
      <p>地圖顯示各州在重新被國會接納時一個一個升起,從 1866 年的田納西,到 1870 年的喬治亞。</p>`,
    cam: MAP, lit: 'readmitted', look: {}, scene: 'south',
    fig: "南方各州重新被接納,1866–1870 年",
  },
  {
    kicker: '10.3', title: "第十四和第十五修正案", sub: "公民身分和投票權",
    body: `
      <p class="lede">另外兩條修正案想讓自由得到保障。</p>
      <p><b>第十四修正案</b>(在 ${A14[2]} 批准)推翻了德雷德·斯科特案的判決:</p>
      <blockquote>“${A14[4]}”</blockquote>
      <p>它還規定,任何州都不得剝奪任何人的“due process of law”(正當法律程序)或“${M.EQUAL}”。從取消學校種族隔離到今天,這些話一直被用來保護美國人的權利。</p>
      <p><b>第十五修正案</b>(在 ${A15[2]} 批准)保護投票權:</p>
      <blockquote>“${A15[4]}.”</blockquote>
      <p>它沒有提到性別。婦女權利領袖,例如伊莉莎白·卡迪·斯坦頓和蘇珊·B·安東尼,非常失望;婦女一直等到第 19 條修正案(1920 年)。</p>`,
    cam: AMC, lit: 'a15', look: { f14: 1 }, scene: 'amend',
    fig: "第 14 和第 15 條修正案",
  },
  {
    kicker: '10.4', title: "新的生活,與分成租佃", sub: "自由,以及它的限制",
    body: `
      <p class="lede">南方的黑人第一次能夠投票並擔任公職。數百人進入州議會,在 ${M.REVELS.date},來自 ${M.REVELS.state} 的<b>海勒姆·雷維爾斯</b>成為美國第一位黑人參議員。</p>
      <p>獲得自由的人建立學校和教會;霍華德大學和費斯克大學等大學也創立了。但是大多數人沒有土地。國會始終沒有給他們許多人希望得到的農場,所以許多人成為<b>分成租佃農</b>:他們耕種地主的土地,用一部分收成來付租。</p>
      <p>圖中追蹤的是一個虛構的例子。一個家庭種出 ${M.SHARE.bales} 包棉花。地主拿走一半,${M.ownerBales()} 包。這個家庭欠商店價值 ${M.SHARE.store} 包棉花的錢,是賒帳買食物和用品的帳。他們留下 ${M.kept()} 包,不夠讓生活變好,所以明年又要再借錢。許多家庭年復一年被困在債務裡。</p>`,
    cam: { target: [ST.share, 1.2, 0], az: 0, el: 26, dist: 40 }, lit: 'family', look: {}, scene: 'share',
    fig: "一個分成租佃農的一年(虛構的例子)",
  },
  {
    kicker: '10.5', title: "重建時期的結束", sub: `1877 年,以及之後`,
    body: `
      <p class="lede">反對重建的南方白人起來對抗它,常常使用暴力。</p>
      <p>像<b>三 K 黨</b>這樣的團體恐嚇黑人選民和他們的白人盟友。國會通過了對付三 K 黨的法律,但是隨著時間過去,北方人失去了興趣,1873 年又開始了經濟蕭條,反對重建的民主黨人一州接一州地奪回了政權。看各州變暗。</p>
      <p>${M.END.election} 年的總統大選有爭議。在<b>${M.END.compromise} 年妥協</b>中,民主黨人讓共和黨的拉瑟福·B·海斯成為總統,聯邦軍隊也撤出南方。重建時期結束了。</p>
      <p>南方各州接著通過了<b>吉姆·克勞</b>(Jim Crow)法律,把黑人和白人隔離開來,並用人頭稅、識字測驗和暴力,不讓黑人男子投票。1896 年,在 Plessy v. Ferguson 案中,最高法院准許“separate but equal”(隔離但平等)的設施。第十四和第十五修正案的承諾,要到 1950 年代和 1960 年代的民權運動,才會在南方被執行。</p>`,
    cam: MAP, lit: 'redeemed', look: { end: 1 }, scene: 'south',
    fig: "重建時期在各州逐一結束",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const am = ([n, p, r, w]) => [`a${n}`, { text: `第 ${n} 條修正案:${w}。`, facts: () => [["由國會通過", p], ['ratified', r]] }];
export const PLATES = {
  ...Object.fromEntries(M.AMENDS.map(am)),
  land: { text: "前南方邦聯各州。", facts: s => [['year', `${Math.floor(M.reYear(s.c))}`]] },
  readmitted: { text: "重新被國會接納的州。", facts: s => [["至目前為止", `${M.readmitted(M.reYear(s.c))} of ${M.STATES.length}`]] },
  redeemed: { text: "反對重建的民主黨人奪回控制權的州。", facts: s => [["至目前為止", `${M.redeemed(M.reYear(s.c))} of ${M.STATES.length}`]] },
  owner: { text: "地主的份額:一半的收成。", facts: () => [['bales', `${M.ownerBales()}`]] },
  store: { text: "商店的份額:這一年賒帳買的食物和用品。", facts: () => [['bales', `${M.SHARE.store}`]] },
  family: { text: "這個家庭留下的。", facts: () => [['bales', `${M.kept()} of ${M.SHARE.bales}`]] },
  crop: { text: "這一年的棉花收成,在一個虛構的例子中。", facts: () => [['bales', `${M.SHARE.bales}`]] },
};
