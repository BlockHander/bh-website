// Exploration and the thirteen colonies, page by page: text on the left; for the figure the camera, the one lit thing
// and which scene's readout shows. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, mapPt } from './world.js';

const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const fmt = n => n.toLocaleString('en-US');
const S = n => M.SETTLE.find(s => s[0] === n);
const COLCAM = { target: at('cols', -77, 38.2), az: 0, el: 60, dist: 76 };

export const PAGES = [
  {
    kicker: "第 4 章", title: "探險與十三個殖民地", sub: "向西航行,在海岸定居",
    body: `
      <p class="lede">${M.FIRST} 年,英國殖民者在維吉尼亞的詹姆斯鎮蓋了一座堡壘。到了 ${M.LAST} 年,英國在大西洋沿岸已有 ${M.COLONIES.length} 個殖民地。</p>
      <p><b>殖民地</b>是由遙遠的國家統治的定居地。這些殖民地由英國(後來稱為大不列顛)統治。</p>
      <p>這張圖按照順序,一個一個建立它們。殖民地畫在今天的州界上,不過州界是後來才有的。</p>`,
    cam: COLCAM, lit: 'colonies', look: { reg: 0 }, scene: 'cols',
    fig: "十三個殖民地,一個一個建立",
  },
  {
    kicker: "4.1 · 5 年級", title: "歐洲人為什麼探險", sub: "一條通往亞洲的更快路線",
    body: `
      <p class="lede">1400 年代,歐洲人想要亞洲的香料、絲綢和黃金。走陸路的旅程又長、又慢、又貴。</p>
      <p>水手們希望從海上到達亞洲。新的船和工具,像是羅盤,幫助他們航行到離陸地更遠的地方。</p>
      <p><b>哥倫布</b>(Christopher Columbus)相信向西航行就能到達亞洲。西班牙出錢讓他出航。他的三艘船,${M.SAIL.ships.join(', ').replace(/, ([^,]*)$/, ' and $1')},在 ${M.SAIL.left} 離開西班牙。他們在加那利群島停靠,然後橫渡大西洋。</p>
      <p>${M.SAIL.landfall},他們到達巴哈馬的一座島。哥倫布以為自己快到亞洲了。他其實到了美洲,一塊歐洲人不知道的土地,但那裡早已住著數百萬人。</p>`,
    cam: { target: at('voyage', -42, 30), az: 0, el: 60, dist: 84 }, lit: 'voyage', look: { reg: 0 }, scene: 'voyage',
    fig: "哥倫布的第一次航行,1492 年",
  },
  {
    kicker: "4.2 · 5 年級", title: "西班牙、法國和英國", sub: "北美洲的三個帝國",
    body: `
      <p class="lede">哥倫布之後,歐洲國家競相在美洲占領土地。</p>
      ${rows(['country', "第一個長久存在的城鎮", "它想要什麼"], [
        ['Spain', `${S("聖奧古斯丁")[0]}, ${S("聖奧古斯丁")[2]}`, "黃金和白銀,還有傳播它的宗教"],
        ['England', `${S("詹姆斯鎮")[0]}, ${S("詹姆斯鎮")[2]}`, "可以耕種的土地,和可以賣的財富"],
        ['France', `${S("魁北克")[0]}, ${S("魁北克")[2]}`, "毛皮,和原住民族交易"],
      ])}
      <p>佛羅里達的聖奧古斯丁,是歐洲人在今天美國這塊土地上建立的最古老的城市。荷蘭人也建立了一個殖民地,叫新尼德蘭,1664 年被英國奪走,改名為紐約。</p>`,
    cam: { target: at('emp', -88, 37), az: 0, el: 58, dist: 80 }, lit: 'england', look: { reg: 0 }, scene: 'emp',
    fig: "西班牙、英國和法國定居",
  },
  {
    kicker: "4.3 · 5 年級", title: "詹姆斯鎮和普利茅斯", sub: "最早的英國殖民地",
    body: `
      <p class="lede">${M.JAMESTOWN.year} 年 5 月,大約 ${M.JAMESTOWN.colonists} 位英國殖民者在維吉尼亞的詹姆斯河邊蓋了一座堡壘。他們把它取名為<b>詹姆斯鎮</b>。</p>
      <p>最初幾年很艱難。很多殖民者因為飢餓和疾病死去。住在那裡的波瓦坦人(Powhatan)和他們交換食物,有時也和他們打仗。</p>
      <p>後來殖民者開始種<b>菸草</b>,賣到英國,殖民地就成長起來。${M.JAMESTOWN.assembly} 年,維吉尼亞的殖民者選出自己的議會來制定法律。同一年,第一批被奴役的非洲人被帶到維吉尼亞。</p>
      <p>${M.PLYMOUTH.year} 年,<b>朝聖者</b>(Pilgrims)搭乘<b>五月花號</b>(Mayflower),載著 ${M.PLYMOUTH.passengers} 位乘客,在麻薩諸塞建立了普利茅斯。上岸之前,男人們簽下了<b>五月花號公約</b>,同意一起制定公平的法律。萬帕諾亞格人(Wampanoag)幫助他們學會耕種這片土地。</p>`,
    cam: { target: [ST.fort, 0.4, 0.6], az: 0, el: 40, dist: 44 }, lit: 'fort', look: { reg: 0 }, scene: 'fort',
    fig: "詹姆斯鎮:堡壘、船和菸草",
  },
  {
    kicker: "4.4 · 5 年級", title: "三個殖民地區域", sub: "土地如何塑造每一個區域",
    body: `
      <p class="lede">殖民地發展成三個區域。每個區域的土地和氣候,塑造了人們的生活方式。</p>
      ${rows(['region', "土地和氣候", "人們怎麼謀生"], M.REGIONS.map(r => [r.name, r.land, r.work]))}
      <p>在新英格蘭,城鎮召開<b>市鎮會議</b>,讓男人們為地方事務投票。中部殖民地的費城,成為最大的城市。</p>`,
    cam: COLCAM, lit: 'regions', look: { reg: 1 }, scene: 'cols',
    fig: "新英格蘭、中部和南方殖民地",
  },
  {
    kicker: "4.5 · 5 年級", title: "殖民地的奴隸制", sub: "被奴役的人",
    body: `
      <p class="lede"><b>奴隸制</b>是指有些人被別人擁有,被強迫工作,卻拿不到報酬。</p>
      <p>非洲人被抓走,用鐵鍊鎖在船上,運過大西洋。很多人在路上死去。活下來的人被賣給殖民者。他們的孩子也是被奴役的人。</p>
      <p>十三個殖民地都允許奴隸制。大部分被奴役的人在南方的大農園工作。</p>
      ${rows(['year', "殖民地裡的人", "黑人"], M.POP.map(([y, t, b]) => [y, fmt(t), fmt(b)]))}
      <p>到了 ${M.POP[2][0]} 年,殖民地裡大約每 ${Math.round(1 / M.SHARE_1750)} 人就有 1 位是黑人,而且大部分是被奴役的人。被奴役的人用很多方式反抗:放慢工作、逃跑、保留自己的音樂和信仰,有時也起來反抗。</p>`,
    cam: { target: [ST.pop, 2.2, 0], az: 0, el: 14, dist: 40 }, lit: 'black', look: { reg: 0 }, scene: 'pop',
    fig: "殖民地裡的人,1650–1750",
  },
];

const c = s => s.c;
export const PLATES = {
  coast: { text: "北美洲的大西洋沿岸,畫在今天的州界上。", facts: () => [['colonies', String(M.COLONIES.length)]] },
  colonies: { text: "十三個英國殖民地,每一個在成立時亮起來。", facts: s => { const y = M.coverYear(c(s)), last = M.COLONIES.filter(k => k[2] <= y).pop(); return [['year', String(Math.round(y))], ['founded', `${M.foundedBy(y)} of ${M.COLONIES.length}`], ...(last ? [['latest', `${last[1]}, ${last[2]}`]] : [])]; } },
  regions: { text: "殖民地的三個區域。", facts: s => { const r = M.REGIONS[M.regionAt(c(s))]; return [['region', r.name], ['land', r.land], ['work', r.work]]; } },
  ocean: { text: "大西洋,在歐洲和非洲與美洲之間。", facts: () => [["哥倫布橫渡過", '1492']] },
  voyage: { text: "哥倫布 1492 年的路線:西班牙、加那利群島,然後向西橫渡大西洋。", facts: s => [["離開西班牙", M.SAIL.left], ['landed', M.SAIL.landfall], ['now', M.leg(M.sail(c(s)))]] },
  empmap: { text: "北美洲,三個歐洲帝國開始占領它的時候。", facts: () => M.SETTLE.map(r => [r[1], `${r[0]}, ${r[2]}`]) },
  spain: { text: "新西班牙:墨西哥,以及北邊的佛羅里達。", facts: () => [["第一個城鎮", "聖奧古斯丁,1565 年"]] },
  france: { text: "新法蘭西:沿著聖勞倫斯河。", facts: () => [["第一個城鎮", "魁北克,1608 年"]] },
  england: { text: "英國的維吉尼亞,後來還有沿岸的其他殖民地。", facts: () => [["第一個城鎮", "詹姆斯鎮,1607 年"]] },
  fort: { text: "詹姆斯堡:詹姆斯河邊,由高大木柱圍成的三角形。", facts: () => [['built', String(M.JAMESTOWN.year)], ['colonists', `about ${M.JAMESTOWN.colonists}`]] },
  jship: { text: "殖民者搭三艘小船來到這裡。", facts: () => [['arrived', "1607 年 5 月"]] },
  tobacco: { text: "菸草賣到英國,讓維吉尼亞變富有,也讓它需要更多工人。", facts: s => [['grown', `${Math.round(100 * M.tobacco(c(s)))}%`]] },
  powhatan: { text: "在英國人到來之前很久,波瓦坦人就住在這裡了。", facts: () => [['homes', "樹皮蓋的房子"]] },
  chart: { text: "殖民地裡住了多少人。", facts: () => M.POP.map(([y, t]) => [String(y), fmt(t)]) },
  total: { text: "住在十三個殖民地的所有人(不包括原住民族)。", facts: () => M.POP.map(([y, t]) => [String(y), fmt(t)]) },
  black: { text: "殖民地裡的黑人。大部分是被奴役的人。", facts: () => M.POP.map(([y, , b]) => [String(y), fmt(b)]) },
};
