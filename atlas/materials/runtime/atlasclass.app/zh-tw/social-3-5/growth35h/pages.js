// A growing nation, page by page: text on the left; for the figure the camera, the one lit thing and which scene's
// readout shows. Every date, number and place comes from model.js.
import * as M from './model.js';
import { mapPt } from './world.js';

const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const fmt = n => n.toLocaleString('en-US');
const cam = (which, lon = -96, lat = 37) => ({ target: at(which, lon, lat), az: 0, el: 56, dist: 70 });

export const PAGES = [
  {
    kicker: "第 8 章", title: "不斷成長的國家", sub: "向西到太平洋，還有來自遠方的人",
    body: `
      <p class="lede">1783 年，美國向西只到密西西比河。到了 1853 年，它已經延伸到太平洋。</p>
      <p>圖上依序加入每一塊土地：</p>
      ${rows(['year', 'land', 'from'], M.ACQ.map(([y, n, f]) => [y, n, f]))}
      <p>這些土地大部分原本是原住民族的家園。隨著國家擴張，他們失去了大部分的土地。</p>`,
    cam: cam('grow'), lit: 'land', look: { route: 0, lp: 0 }, scene: 'grow',
    fig: "美國的擴張,1783–1853 年",
  },
  {
    kicker: "8.1 · 5 年級", title: "路易斯安那購地", sub: "國土面積加倍",
    body: `
      <p class="lede">${M.LOUISIANA.year} 年，${M.LOUISIANA.president}總統向${M.LOUISIANA.from}買下路易斯安那領地，價格是 $${M.LOUISIANA.price} 百萬。</p>
      <p>它從密西西比河一直延伸到洛磯山脈，約有 ${fmt(M.LOUISIANA.mi2)} 平方英里，幾乎和當時整個國家一樣大（${fmt(M.LOUISIANA.before)}），所以美國的國土差不多變成兩倍。</p>
      <p>這次購地讓美國得到紐奧良港，農民就能把農作物沿著密西西比河運到海上。</p>`,
    cam: cam('grow'), lit: 'purchase', look: { route: 0, lp: 1 }, scene: 'grow',
    fig: "路易斯安那購地，1803 年",
  },
  {
    kicker: "8.2 · 5 年級", title: "劉易斯與克拉克", sub: "探索西部，1804–1806",
    body: `
      <p class="lede">傑佛遜派梅里韋瑟·路易斯和威廉·克拉克去探索新土地，並找出通往太平洋的路。</p>
      <p>他們的隊伍叫做<b>探索軍團</b>，在 ${M.LC.left} 從聖路易附近出發。他們沿著密蘇里河向上划船，並翻越洛磯山脈。</p>
      <p><b>薩卡加維亞</b>是一位萊姆希肖尼族的女子，和他們同行。她幫助他們和肖尼人溝通，並取得馬匹翻越山脈。</p>
      <p>他們在 ${M.LC.pacific} 抵達太平洋，並在 ${M.LC.back} 回到聖路易。他們帶回了地圖，以及對土地、植物、動物和所遇見的民族的紀錄。</p>`,
    cam: cam('routes', -106, 43), lit: 'lewis', look: { route: 0, lp: 0 }, scene: 'routes',
    fig: "劉易斯與克拉克的路線",
  },
  {
    kicker: "8.3 · 5 年級", title: "西行小徑與淘金熱", sub: "篷車與四九年淘金客",
    body: `
      <p class="lede">1840 年代，成千上萬的家庭裝好<b>篷車</b>，沿著<b>俄勒岡小徑</b>向西出發。</p>
      <p>這條小徑長約 ${fmt(M.TRAIL.miles)} 英里，從密蘇里州的獨立城通到俄勒岡。旅程要走 ${M.TRAIL.months} 個月。人們是為了肥沃的農地而來。</p>
      <p>${M.TRAIL.gold}，人們在加州的薩特磨坊發現黃金。${M.TRAIL.rush} 年，湧向那裡的人非常多，被稱為<b>四九年淘金客</b>。加州快速成長，在 1850 年成為一州。</p>`,
    cam: cam('routes', -106, 41.5), lit: 'oregon', look: { route: 1, lp: 0 }, scene: 'routes',
    fig: "俄勒岡小徑，以及加州的黃金",
  },
  {
    kicker: "8.4 · 5 年級", title: "原住民族被迫西遷", sub: "血淚之路",
    body: `
      <p class="lede">隨著移民想要更多土地，政府把原住民族趕離他們的土地。</p>
      <p>${M.REMOVAL.act} 年的<b>印第安人遷移法案</b>由安德魯·傑克遜總統簽署，導致${M.REMOVAL.nations.slice(0, -1).join(', ')}和${M.REMOVAL.nations.at(-1)}等民族被強制從東南部遷到印第安領地，也就是今天的奧克拉荷馬州。</p>
      <p>${M.REMOVAL.march} 年，士兵強迫卻洛奇人在冬天向西步行。約有 ${fmt(M.REMOVAL.died)} 名卻洛奇人死亡。這段旅程叫做<b>血淚之路</b>。</p>
      <p>卻洛奇族在奧克拉荷馬重建了自己的政府，今天他們的首府就在那裡。</p>`,
    cam: cam('routes', -89, 36), lit: 'tears', look: { route: 2, lp: 0 }, scene: 'routes',
    fig: "血淚之路，1838–39 年",
  },
  {
    kicker: "8.5 · 5 年級", title: "鐵路與移民", sub: "把國家連在一起",
    body: `
      <p class="lede">${M.RAIL.act} 年，國會出錢請兩家公司修築橫貫全國的鐵路。中央太平洋鐵路公司從沙加緬度向東修，聯合太平洋鐵路公司從奧馬哈向西修。</p>
      <p>成千上萬的華工修建了中央太平洋鐵路的大部分，穿過陡峭的內華達山脈。許多愛爾蘭工人修建了聯合太平洋鐵路。兩條路線在 ${M.RAIL.met} 於${M.RAIL.place}會合。以前橫越全國要好幾個月，現在大約只要一星期。</p>
      <p>數百萬<b>移民</b>為了工作和自由來到美國。從 ${M.ELLIS.open} 年到 ${M.ELLIS.close} 年，其中超過 ${M.ELLIS.millions} 百萬人先在紐約港的<b>艾利斯島</b>登陸。</p>`,
    cam: cam('routes', -96, 40), lit: 'rail', look: { route: 3, lp: 0 }, scene: 'routes',
    fig: "橫貫大陸鐵路與艾利斯島",
  },
];

const c = s => s.c;
export const PLATES = {
  namap: { text: "北美洲，隨著美國向西擴張。", facts: () => [['from', '1783'], ['to', '1853']] },
  land: { text: "美國擁有的土地；最新的一塊以紅色立起。", facts: s => { const a = M.acqAt(M.coverYear(c(s))); return a ? [['year', String(a[0])], ['latest', a[1]], ['from', a[2]]] : [['year', "1783 年以前"]]; } },
  purchase: { text: "路易斯安那購地：從密西西比河到洛磯山脈。", facts: () => [['year', String(M.LOUISIANA.year)], ['price', `$${M.LOUISIANA.price} million`], ['size', `約 ${fmt(M.LOUISIANA.mi2)} 平方英里`]] },
  routemap: { text: "今天的美國，上面有一條 1800 年代的路線。", facts: () => [['routes', String(M.ROUTES.length)]] },
  lewis: { text: "探索軍團：沿密蘇里河而上，翻越洛磯山脈，再順著哥倫比亞河而下到太平洋。", facts: () => [['left', M.LC.left], ["抵達太平洋", M.LC.pacific], ['back', M.LC.back]] },
  oregon: { text: "俄勒岡小徑，人們走在篷車旁邊。", facts: () => [['length', `約 ${fmt(M.TRAIL.miles)} 英里`], ['time', `${M.TRAIL.months} months`], ["發現黃金", M.TRAIL.gold]] },
  tears: { text: "血淚之路：卻洛奇人被迫離開家園，前往印第安領地。", facts: () => [['when', M.REMOVAL.march], ['died', `about ${fmt(M.REMOVAL.died)}`]] },
  rail: { text: "兩條鐵路互相朝對方修築，直到會合。", facts: () => [['met', M.RAIL.met], ['where', M.RAIL.place], ["艾利斯島", `${M.ELLIS.open}–${M.ELLIS.close}`]] },
};
