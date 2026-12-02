// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const bce = M.bce, k = M.k;
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第 5 章", title: "古印度", sub: "從印度河城市到孔雀王朝",
    body: `
      <p class="lede">印度的第一個文明在 ${blue("印度河")} 沿岸興起,位於今天的巴基斯坦和印度西北部。它的 ${red("規劃過的城市")} 大約從 ${bce(M.INDUS_AGE.from)} 興盛到 ${bce(M.INDUS_AGE.to)},與蘇美和古王國時期的埃及同一時代。</p>
      <p>後來,在恆河沿岸,出現了發展成<b>印度教</b>的信仰和生活方式、<b>佛陀</b>的教導,以及第一個統治次大陸大部分地區的帝國:<b>孔雀王朝</b>。古印度的思想傳遍亞洲及更遠的地方,包括世界上兩大宗教,以及你每天書寫的數字。</p>`,
    cam: { target: camAt(78, 22), az: 0, el: 62, dist: 58 }, lit: 'indusland', look: { emp: 0, mon: 0 }, scene: 'map',
    fig: "印度次大陸",
  },
  {
    kicker: '5.1', title: "一片有山、有河、有季風的土地", sub: "次大陸的地理",
    body: `
      <p class="lede">印度是一塊<b>次大陸</b>:一大片屬於亞洲的陸地,被山脈和海洋隔開。</p>
      <ul class="rules">
        <li>北方聳立著<b>喜馬拉雅山</b>,是地球上最高的山脈(聖母峰高 ${k(M.EVEREST)} 公尺)。再加上西北方的興都庫什山脈,它們把印度和亞洲大部分地區隔開,不過山口還是讓商人和入侵者通過。</li>
        <li>山上的雪和雨水養育了兩條大河,<b>印度河</b>和<b>恆河</b>。就像底格里斯河、幼發拉底河和尼羅河一樣,它們會氾濫,並留下肥沃的淤泥。</li>
        <li>印度的一年由<b>季風</b>決定,這是一種隨季節改變方向的風。夏天,${blue("來自海洋的濕潤風")}在 6 月到 9 月帶來大雨。冬天,乾燥的風從陸地吹來。</li>
      </ul>
      <p>農民要靠夏季季風。如果它來得晚,或雨下得太少,作物就歉收;如果雨下得太多,河水就氾濫。</p>`,
    cam: { target: camAt(78, 21), az: 0, el: 62, dist: 58 }, lit: 'monsoon', look: { emp: 0, mon: 1 }, scene: 'map',
    fig: "季風",
  },
  {
    kicker: '5.2', title: "印度河的城市", sub: "哈拉帕和摩亨佐-達羅",
    body: `
      <p class="lede">考古學家已經發現一千多處印度河流域的聚落,從村落到城市都有。其中最大的兩座,哈拉帕和摩亨佐-達羅,在 1920 年代由考古學家首次發掘。</p>
      <ul class="rules">
        <li>這些城市經過仔細<b>規劃</b>。寬闊的主要街道以方格狀交叉,兩旁是用標準大小的燒磚蓋的房子。</li>
        <li>許多房子有浴室和水井。街道下的 ${red("有蓋的排水溝")} 把汙水排走,這套系統比幾千年後的許多城市還要好。</li>
        <li>一座高起的<b>衛城</b>上有大型公共建築,例如 ${blue("大浴場")},一座防水的磚造水池。</li>
        <li>商人使用標準的砝碼和蓋印的黏土印章,貿易遠達美索不達米亞。</li>
      </ul>
      <p>摩亨佐-達羅可能住了 ${k(M.MOHENJO_POP)} 人。印度河的人用約 ${M.SCRIPT_SIGNS} 個符號書寫,但至今沒有人能讀懂他們的文字,所以關於他們還有很多謎,包括為什麼他們的城市在約 ${bce(M.INDUS_AGE.to)} 之後被棄置。河流改道和長期乾旱可能是原因之一。</p>`,
    cam: { target: [ST.city + 1.8, 0, 0], az: -12, el: 44, dist: 40 }, lit: 'drains', look: { emp: 0, mon: 0 }, scene: 'city',
    fig: "一座規劃過的城市",
  },
  {
    kicker: '5.3', title: "吠陀時代與印度教", sub: "吠陀、種姓(瓦爾那)與輪迴",
    body: `
      <p class="lede">歷史學家認為,從約 ${bce(M.VEDIC)} 起,自稱雅利安人的人定居在印度北部。他們的神聖頌歌,也就是<b>吠陀</b>,靠記憶流傳了好幾個世紀,才用<b>梵語</b>寫下來。最古老的是《梨俱吠陀》。</p>
      <p>吠陀社會分成四個稱為<b>瓦爾那</b>的群體:</p>
      ${rows(['varna', "傳統的工作"], M.VARNAS)}
      <p>隨著時間,人們也出生在許多更小的群體裡,稱為 <i>jati</i>(閣提),決定他們的工作和可以跟誰結婚。後來歐洲人把這稱為<b>種姓制度</b>。有些人完全被排除在瓦爾那之外,被當作「不可接觸者」。印度憲法在 ${M.UNTOUCH_BAN} 廢除了不可接觸制。</p>
      <p>吠陀的信仰發展成<b>印度教</b>,今天有超過十億人信仰:</p>
      ${rows(['idea', 'meaning'], M.BELIEFS)}`,
    cam: { target: [ST.ideas - 6, 0.4, 0], az: 0, el: 40, dist: 17 }, lit: 'soul', look: { emp: 0, mon: 0 }, scene: 'ideas',
    fig: "輪迴的循環",
  },
  {
    kicker: '5.4', title: "佛陀和他的教導", sub: "四聖諦和八正道",
    body: `
      <p class="lede">根據傳統,悉達多·喬達摩出生為喜馬拉雅山山麓的一位王子,時間在公元前 500 年代或 400 年代(歷史學家對年代有爭論)。他為所見到的苦難而煩惱,於是離開王宮,尋找苦的原因。</p>
      <p>經過多年尋找,他在菩提伽耶的一棵樹下禪修,達到了<b>覺悟</b>:對生命深刻的理解。從那時起,他被稱為<b>佛陀</b>,意思是「覺悟的人」。他教導<b>四聖諦</b>:</p>
      <ol>${M.TRUTHS.map(t => `<li>${t}</li>`).join('')}</ol>
      <p>${red("八正道")}是 ${M.PATH8.join(', ')}。遵循這條介於奢華與嚴苛自我克制之間的「中道」,就能到達<b>涅槃</b>:苦的止息,以及從輪迴中解脫。</p>
      <p>佛陀教導說,任何人,不論屬於哪個瓦爾那,都可以達到覺悟。佛教傳遍印度,又傳到斯里蘭卡、東南亞、中國、韓國和日本。</p>`,
    cam: { target: [ST.ideas + 3, 2.0, 0.5], az: 0, el: 14, dist: 22 }, lit: 'spoke', look: { emp: 0, mon: 0 }, scene: 'ideas',
    fig: "教法之輪",
  },
  {
    kicker: '5.5', title: "孔雀王朝", sub: "旃陀羅笈多與阿育王",
    body: `
      <p class="lede">約在 ${bce(M.MAURYA.from)},<b>旃陀羅笈多·孔雀</b>奪取了恆河流域的摩揭陀王國,並開始征服印度北部。${red("孔雀王朝")}成為第一個統治次大陸大部分地區的政權,首都在華氏城。</p>
      <p>他的孫子<b>阿育王</b>(約在 ${bce(M.ASHOKA.from)}–${bce(M.ASHOKA.to)} 統治)起初用戰爭擴張帝國。約在 ${bce(M.ASHOKA.kalinga)} 征服羯陵伽之後,他寫道有 ${k(M.ASHOKA.killed)} 人被殺死。他充滿悔恨,轉而信奉佛教。</p>
      <ul class="rules">
        <li>他把自己的主張刻成 ${blue('edicts')},立在帝國各地的岩石和石柱上,勸人仁慈、誠實、尊重所有宗教,並愛護動物。</li>
        <li>他修築道路,沿途有水井和驛站,也為人和動物提供醫療照顧。</li>
        <li>他派佛教教師到國外去,傳統說,其中包括他的兒子前往斯里蘭卡。</li>
      </ul>
      <p>他其中一根石柱頂上的獅子,就是今天印度的國徽。帝國在他死後約 50 年,約在 ${bce(M.MAURYA.to)} 瓦解。</p>`,
    cam: { target: camAt(78, 22), az: 0, el: 62, dist: 58 }, lit: 'maurya', look: { emp: 1, mon: 0 }, scene: 'map',
    fig: "孔雀王朝擴張",
  },
  {
    kicker: '5.6', title: "笈多王朝的黃金時代", sub: "數字、科學與藝術",
    body: `
      <p class="lede">經過幾個世紀的分裂,<b>笈多王朝</b>從約 ${M.GUPTA.from} 到 ${M.GUPTA.to} CE 再度統一了印度北部。它帶來的和平與貿易,開啟了學術與藝術的<b>黃金時代</b>。</p>
      <ul class="rules">
        <li>印度的數學家使用<b>位值制</b>:九個數字和一個代表 ${red('zero')} 的符號,數字的值取決於它所在的位置。零佔住一個空位,所以 205 不會被讀成 25。婆羅摩笈多在 ${M.BRAHMAGUPTA} CE 訂出了用零計算的規則。</li>
        <li>這些數字傳到伊斯蘭世界,再傳到歐洲。我們稱它們為<b>印度-阿拉伯數字</b>,就是你現在使用的數字。</li>
        <li>天文學家<b>阿耶波多</b>(生於 ${M.ARYABHATA.born} CE)寫道地球繞著自己的軸轉動,解釋了日食和月食,並給出圓周率約為 3.1416。</li>
        <li>迦梨陀娑等作家用梵語寫下戲劇和詩。</li>
      </ul>`,
    cam: { target: [ST.ideas + 12.5, 0.9, 0.4], az: 0, el: 26, dist: 14 }, lit: 'zero', look: { emp: 0, mon: 0 }, scene: 'ideas',
    fig: "零佔住位置",
  },
];

export const PLATES = {
  land: { text: "南亞:印度次大陸,位於阿拉伯海和孟加拉灣之間。", facts: () => [] },
  himalaya: { text: "喜馬拉雅山:地球上最高的山脈,是印度北邊的一道牆。", facts: () => [["最高峰", `聖母峰,${k(M.EVEREST)} m`]] },
  rivers: { text: "印度河流向阿拉伯海,恆河流向孟加拉灣。兩條河都從喜馬拉雅山帶來融雪和淤泥。", facts: () => [] },
  indusland: { text: "印度河文明的土地(輪廓經過簡化)。", facts: () => [["成熟的城市", `約${bce(M.INDUS_AGE.from)}–${bce(M.INDUS_AGE.to)}歲`]] },
  places: { text: "古印度的一些地方。", facts: () => M.PLACES.map(p => [p.name, p.what]) },
  monsoon: { text: "季風:夏天,來自海洋的濕潤風;冬天,來自陸地的乾燥風。", facts: s => [['now', M.monStep(s.c)]] },
  maurya: { text: "孔雀王朝,從恆河流域的摩揭陀向外擴展(輪廓經過簡化)。", facts: s => [['year', bce(Math.round(M.mauryaYear(s.c)))], ['ruler', M.rulerAt(M.mauryaYear(s.c))]] },
  edicts: { text: "阿育王的敕令刻在岩石和石柱上的一些地點。", facts: () => M.EDICTS.map(([, , nm]) => [nm, '']) },
  houses: { text: "用標準大小的燒磚蓋的房子,許多有浴室和水井。", facts: () => [] },
  drains: { text: "有蓋的排水溝:街道下的磚砌水道,把汙水排出城外。", facts: () => [] },
  citadel: { text: "衛城:一座高起的磚造平台,上面有大型公共建築。", facts: () => [] },
  bath: { text: "摩亨佐-達羅的大浴場:用瀝青封住的磚造水池,也許用於宗教的沐浴。", facts: () => [] },
  people: { text: "城裡的人走在規劃過的城市的筆直街道上。", facts: () => [["摩亨佐-達羅的人民", `perhaps ${k(M.MOHENJO_POP)}`]] },
  samsara: { text: "輪迴(Samsara):生、死和再生的循環。", facts: s => [['now', M.ringStep(s.c)]] },
  soul: { text: "靈魂,也稱阿特曼。印度教徒相信,業,也就是一個人行為的後果,塑造每一次新的生命,直到靈魂得到解脫(moksha)。", facts: s => [['now', M.ringStep(s.c)]] },
  wheel: { text: "法輪,佛陀教導的象徵:它的八根輻條就是八正道。", facts: () => M.PATH8.map((p, i) => [`${i + 1}`, p]) },
  spoke: { text: "八正道的其中一步。", facts: s => [['step', M.PATH8[M.spoke(s.c)]]] },
  stupa: { text: "佛塔:一座圓頂的佛教聖殿,裡面供奉聖物。阿育王建了許多,像桑奇那座。", facts: () => [] },
  placevalue: { text: "位值:每一欄的值都是它右邊那一欄的十倍。", facts: s => { const n = M.numNow(s.c), d = M.digits(n); return [['number', `${n}`], ["千、百、十、個", d.join(', ')]]; } },
  zero: { text: "零:表示這個位置是空的符號。", facts: s => [['number', `${M.numNow(s.c)}`]] },
};
