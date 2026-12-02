// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, EP, AP } from './world.js';

const k = n => n.toLocaleString('en-US');
const list = r => M.inRegion(r).map(c => `${c[0]} (${c[2]})`).join(', ');
const ALL = { ne: 1, mid: 1, ches: 1, south: 1 };

export const PAGES = [
  {
    kicker: "第 1 章", title: "十三個殖民地", sub: `${M.COLONIES[0][2]}–${M.COLONIES[12][2]}`,
    body: `
      <p class="lede">在 ${M.COLONIES[0][2]} 到 ${M.COLONIES[12][2]} 之間,英國在北美洲的大西洋沿岸建立了十三個殖民地。</p>
      <p>圖中的年份從 ${M.FOUND.y0} 走到 ${M.FOUND.y1}。每個殖民地建立時就升起來,並用圖釘標出第一個城鎮。殖民地是用今天各州的界線畫的,所以緬因屬於麻薩諸塞,西維吉尼亞屬於維吉尼亞,就像當時一樣。</p>
      <p>這片土地並不是空的。北美洲住著數百萬美洲原住民,分屬數百個民族,殖民地就是在他們的家園上成長起來的,方式有貿易、條約,也有戰爭。</p>
      <p>歷史學家把殖民地分成幾個區域。每個區域的土地、氣候、人民和謀生方式都不一樣:</p>
      <ul class="rules">
        <li><b>新英格蘭:</b>${list('ne')}。</li>
        <li><b>中部殖民地:</b>${list('mid')}。</li>
        <li><b>南部殖民地:</b>切薩皮克,${list('ches')};再往南,${list('south')}。</li>
      </ul>`,
    cam: { target: EP(-77.5, 38.5), az: 0, el: 60, dist: 70 }, lit: 'ches', look: ALL, scene: 'map',
    fig: "十三殖民地的建立",
  },
  {
    kicker: '1.1', title: "詹姆斯鎮和切薩皮克", sub: "菸草、第一個議會,和奴隸制",
    body: `
      <p class="lede">第一個存續下來的英國殖民地是維吉尼亞的詹姆斯鎮,在 ${M.JAMES.year} 5 月建立。</p>
      <p>${M.JAMES.settlers} 名男人和男孩登陸。他們是來找黃金、發大財的,不是來種田的。許多人死於疾病和飢餓,殖民地最初幾年能撐下來,靠的是向波瓦坦人交易或奪取來的食物。</p>
      <p>是<b>菸草</b>救了它。約翰·羅爾夫在 ${M.JAMES.tobacco} 運出第一批菸草,在英國賣得很好。種植園主想要更多的土地和更多的工人。一開始大多數工人是<b>契約僕役</b>,他們要工作好幾年,來抵付船費。</p>
      <p>${M.JAMES.burgesses} 在兩方面都是轉捩點:</p>
      <ul class="rules">
        <li><b>維吉尼亞議會</b>(House of Burgesses)開會,是英國殖民地中第一個選舉產生的議會。自治從這裡開始。</li>
        <li>第一批有紀錄的非洲人抵達英屬維吉尼亞。在接下來的幾十年,奴隸制成為法律,被奴役的非洲人取代契約僕役,成為切薩皮克種植園的主要勞動力。</li>
      </ul>
      <p>馬里蘭在 ${M.COLONIES[3][2]} 建立,是英國天主教徒的避難地。1649 年的《宗教寬容法案》保護所有基督徒的禮拜。</p>`,
    cam: { target: EP(-77.5, 38), az: 0, el: 58, dist: 44 }, lit: 'ches', look: { ches: 1 }, scene: 'map',
    fig: "切薩皮克:維吉尼亞和馬里蘭",
  },
  {
    kicker: '1.2', title: "新英格蘭", sub: "朝聖者、清教徒和城鎮會議",
    body: `
      <p class="lede">新英格蘭是由因為宗教理由而來的家庭開墾的。</p>
      <p><b>朝聖者</b>(Pilgrims)想脫離英國國教會。在 ${M.NE.compact},有 ${M.NE.passengers} 名乘客搭乘<i>五月花號</i>出航。在普利茅斯登陸之前,${M.NE.signers} 名男子簽署了<b>五月花號公約</b>,約定制定公平的法律並且遵守。這是人們同意自己治理自己的早期例子。</p>
      <p><b>清教徒</b>(Puritans)想從內部淨化教會。從 ${M.NE.bay} 開始,數千人在麻薩諸塞灣殖民地定居。每個城鎮在<b>城鎮會議</b>中處理自己的事務,城鎮也興建學校,讓孩子能讀《聖經》。哈佛學院在 ${M.NE.harvard} 開辦。</p>
      <p>並不是每個人都同意清教徒領袖。<b>羅傑·威廉斯</b>被放逐,在 ${M.COLONIES[5][2]} 建立了羅德島的普羅維登斯,那裡的教會和政府是分開的。安妮·哈欽森也被放逐。</p>
      <p>土壤多石頭,冬天又長,所以新英格蘭人靠小農場、漁業、木材、造船和貿易維生。</p>`,
    cam: { target: EP(-71.5, 43), az: 0, el: 58, dist: 40 }, lit: 'ne', look: { ne: 1 }, scene: 'map',
    fig: "新英格蘭",
  },
  {
    kicker: '1.3', title: "中部殖民地", sub: "許多民族、許多信仰、許多小麥",
    body: `
      <p class="lede">在三個區域中,中部殖民地的人口組成最多元。</p>
      <p>荷蘭人在哈得遜河沿岸建立了新尼德蘭。英國人在 ${M.MID.taken} 奪取它之後,它變成了紐約和紐澤西。瑞典人曾在德拉瓦定居。德意志人、蘇格蘭-愛爾蘭人、荷蘭人、英國人和非洲人(有自由人,也有奴隸)比鄰而居。</p>
      <p>貴格會教徒<b>威廉·賓</b>在 ${M.MID.penn} 獲得賓夕法尼亞。他稱它是一場“神聖的實驗”:任何信仰的移民都受歡迎,而且賓用條約向萊納普人買土地。費城成為殖民地中最大的城市。</p>
      <p>肥沃的土壤和比較溫和的氣候,讓這個區域成為殖民地的<b>糧倉</b>。農民種小麥和玉米,並從紐約和費城運出麵粉。</p>
      <table class="data">
        <tr><th>區域</th><th>土地和氣候</th><th>人們怎麼謀生</th></tr>
        <tr><td>新英格蘭</td><td>多石的土壤,寒冷的冬天</td><td>小農場、漁業、造船、貿易</td></tr>
        <tr><td>中部</td><td>肥沃的土壤,較溫和</td><td>小麥和其他穀物、貿易</td></tr>
        <tr><td>南部</td><td>肥沃的土壤,漫長溫暖的夏天</td><td>菸草、稻米和靛藍的種植園</td></tr>
      </table>`,
    cam: { target: EP(-75.5, 41), az: 0, el: 58, dist: 40 }, lit: 'mid', look: { mid: 1 }, scene: 'map',
    fig: "中部殖民地",
  },
  {
    kicker: '1.4', title: "南部殖民地", sub: "種植園和奴隸勞動",
    body: `
      <p class="lede">在南部,溫暖的氣候和漫長的生長季,讓<b>種植園</b>有利可圖。</p>
      <p>卡羅來納在 ${M.COLONIES[7][2]} 獲得特許。在南卡羅來納,種植園主靠被奴役的非洲人的勞動種植<b>稻米</b>和<b>靛藍</b>(一種藍色染料),其中許多人在西非就已經會種稻。到 1700 年代初,那裡被奴役的人比自由的殖民者還多。1739 年的斯托諾叛亂中,被奴役的人起來反抗,向南朝著西班牙佛羅里達的自由前進,最後被阻止了。</p>
      <p>最後一個殖民地<b>喬治亞</b>,在 ${M.COLONIES[12][2]} 獲得特許。詹姆斯·奧格爾索普把它規劃成貧窮英國人重新開始的地方,也當作南卡羅來納和西班牙佛羅里達之間的緩衝區。它一開始禁止奴隸制,1751 年又准許了。</p>
      <p>十三個殖民地全都容許奴隸制。但是奴隸制是南部經濟的基礎,這個區域最富有的人就是擁有許多奴隸的種植園主。</p>`,
    cam: { target: EP(-80.5, 34), az: 0, el: 58, dist: 46 }, lit: 'south', look: { south: 1 }, scene: 'map',
    fig: "卡羅來納與喬治亞",
  },
  {
    kicker: '1.5', title: "中間航程", sub: "大西洋奴隸貿易",
    body: `
      <p class="lede">被奴役的非洲人被運過大西洋,走的是<b>中間航程</b>,也就是三角貿易的中間一段。</p>
      <p>從 ${M.SLAVE.from} 到 ${M.SLAVE.to},約有 ${M.SLAVE.embarked} 百萬名非洲人被強迫送上運奴船。約有 ${M.SLAVE.landed} 百萬人撐過了航程;約有 ${M.pctLost()}% 死在海上,死因是疾病、飢餓,以及擁擠船艙裡的殘酷對待。</p>
      <p>大多數人被帶到加勒比海地區和巴西。約有 ${k(M.SLAVE.mainland)} 被直接運到北美洲大陸。在那裡,被奴役的人口主要靠出生而增加,奴隸身分從父母傳給孩子。</p>
      <p>被奴役的非洲人讓自己文化的一部分繼續活著:音樂、食物、故事和信仰。他們用放慢工作、逃跑,有時還用反抗來抵抗。</p>
      <p>紅色的路線是中間航程,從西非到西印度群島。</p>`,
    cam: { target: AP(-38, 26), az: 0, el: 58, dist: 82 }, lit: 'passage', look: {}, scene: 'trade',
    fig: "中間航程",
  },
  {
    kicker: '1.6', title: "貿易與自治", sub: "重商主義,以及殖民地管理自己的事務",
    body: `
      <p class="lede">英國認為,殖民地存在的目的,是讓母國富裕。</p>
      <p>這個想法叫做<b>重商主義</b>。殖民地把原料(菸草、稻米、毛皮、木材)送到英國,再買英國的製成品(布料、工具)。從 1651 年起的《<b>航海法</b>》規定,許多殖民地產品只能用英國或殖民地的船運到英國。</p>
      <p>新英格蘭的商人還航行<b>三角貿易</b>:把蘭姆酒運到西非,把被奴役的非洲人運到西印度群島,再把糖和糖蜜運回新英格蘭,做更多的蘭姆酒。</p>
      <p>英國離得很遠,常常沒有嚴格執行貿易法律。歷史學家稱這種情況為<b>有益的忽視</b>。同時,每個殖民地都選出一個<b>議會</b>,制定法律、投票決定稅收,就像維吉尼亞議會和新英格蘭的城鎮會議一樣。只有一部分殖民者可以投票,通常是擁有財產的白人男子。不過,殖民者已經習慣自己治理自己,當英國想要加強控制時,這個習慣就變得很重要。</p>`,
    cam: { target: AP(-40, 32), az: 0, el: 58, dist: 86 }, lit: 'england', look: {}, scene: 'trade',
    fig: "殖民地的貿易路線",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const reg = r => ({ text: `${M.REGIONS[r][0].toUpperCase()}${M.REGIONS[r].slice(1)}: ${M.inRegion(r).map(c => c[0]).join(', ')}.`, facts: s => M.inRegion(r).map(c => [c[0], M.foundYear(s.c) >= c[2] ? `founded ${c[2]}` : `尚未建立(${c[2]})`]) });
export const PLATES = {
  land: { text: "北美洲的大西洋海岸,做成紙的浮雕地形。殖民地是用今天各州的界線畫的。", facts: s => [['year', `${Math.floor(M.foundYear(s.c))}`], ["建立的殖民地", `13 個中的 ${M.foundedBy(M.foundYear(s.c))} 個`]] },
  ne: reg('ne'), mid: reg('mid'), ches: reg('ches'), south: reg('south'),
  atlantic: { text: "大西洋世界:殖民地和英國、西印度群島、西非進行貿易。", facts: () => [] },
  passage: { text: "中間航程:被奴役的非洲人從西非被運到美洲。", facts: () => [["被強迫送上船,1501–1866 年", `約 ${M.SLAVE.embarked} million`], ["撐過航程", `約 ${M.SLAVE.landed} million`], ["前往北美洲大陸", `about ${k(M.SLAVE.mainland)}`]] },
  triangle: { text: "三角貿易:蘭姆酒運到非洲,被奴役的人運到西印度群島,糖蜜運到新英格蘭。", facts: s => [["目前航行的路段", `${M.legOn(s.c)} / 3`]] },
  england: { text: "重商主義:原料運到英國,製成品運回殖民地。", facts: () => [["運往英國", "菸草、稻米、毛皮、木材"], ["運往殖民地", "布料、工具、其他貨物"]] },
};
