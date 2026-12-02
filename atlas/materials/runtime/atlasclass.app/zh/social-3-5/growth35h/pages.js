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
    kicker: "第8章", title: "不断成长的国家", sub: "向西到太平洋，还有来自远方的人们",
    body: `
      <p class="lede">1783 年，美国向西只到密西西比河。到 1853 年，它已经一直延伸到太平洋。</p>
      <p>这张图依次加上每一块土地：</p>
      ${rows(['year', 'land', 'from'], M.ACQ.map(([y, n, f]) => [y, n, f]))}
      <p>这片土地上的大部分，原本是原住民各民族的家园。随着国家扩大，他们失去了其中的大部分。</p>`,
    cam: cam('grow'), lit: 'land', look: { route: 0, lp: 0 }, scene: 'grow',
    fig: "美国的扩张，1783–1853 年",
  },
  {
    kicker: "8.1 · 5年级", title: "路易斯安那购地", sub: "国土面积翻了一番",
    body: `
      <p class="lede">${M.LOUISIANA.year} 年，${M.LOUISIANA.president}总统从${M.LOUISIANA.from}手中买下了路易斯安那领地，花了 $${M.LOUISIANA.price} million。</p>
      <p>这片领地从密西西比河一直延伸到落基山脉。它大约有 ${fmt(M.LOUISIANA.mi2)} 平方英里，几乎和当时整个国家一样大（${fmt(M.LOUISIANA.before)}），所以美国的面积差不多增加了一倍。</p>
      <p>这次购买让美国得到了新奥尔良港，农民可以把粮食沿密西西比河运到大海。</p>`,
    cam: cam('grow'), lit: 'purchase', look: { route: 0, lp: 1 }, scene: 'grow',
    fig: "路易斯安那购地，1803 年",
  },
  {
    kicker: "8.2 · 5年级", title: "刘易斯和克拉克", sub: "探索西部，1804–1806 年",
    body: `
      <p class="lede">杰斐逊派梅里韦瑟·刘易斯和威廉·克拉克去探索新土地，寻找通往太平洋的道路。</p>
      <p>他们的队伍叫<b>探索军团</b>，${M.LC.left}从圣路易斯附近出发。他们逆密苏里河而上，翻越了落基山脉。</p>
      <p>一位名叫<b>萨卡加维亚</b>的肖肖尼族妇女（属于莱姆希肖肖尼人）与他们同行。她帮助他们与肖肖尼人交谈，还换来了翻山用的马。</p>
      <p>他们在 ${M.LC.pacific} 年到达太平洋，并在 ${M.LC.back} 回到圣路易斯。他们带回了地图，还有关于土地、植物、动物和所遇各民族的记录。</p>`,
    cam: cam('routes', -106, 43), lit: 'lewis', look: { route: 0, lp: 0 }, scene: 'routes',
    fig: "刘易斯和克拉克的路线",
  },
  {
    kicker: "8.3 · 5年级", title: "西进小道与淘金热", sub: "篷车和四九年淘金者",
    body: `
      <p class="lede">1840 年代，成千上万个家庭装好<b>篷车</b>，沿着<b>俄勒冈小道</b>向西出发。</p>
      <p>这条小道长约 ${fmt(M.TRAIL.miles)} 英里，从密苏里州的独立城通到俄勒冈。旅程要走 ${M.TRAIL.months} 个月。人们是为了肥沃的农田而来。</p>
      <p>${M.TRAIL.gold}，人们在加利福尼亚的萨特磨坊发现了黄金。${M.TRAIL.rush} 年，涌向那里的人太多了，他们被称为<b>四九年淘金者</b>。加利福尼亚发展很快，1850 年成为一个州。</p>`,
    cam: cam('routes', -106, 41.5), lit: 'oregon', look: { route: 1, lp: 0 }, scene: 'routes',
    fig: "俄勒冈小道，以及加利福尼亚的黄金",
  },
  {
    kicker: "8.4 · 5年级", title: "原住民各民族被迫向西迁移", sub: "血泪之路",
    body: `
      <p class="lede">定居者想要更多土地，政府就把原住民各民族赶出他们的家园。</p>
      <p>${M.REMOVAL.act} 年的<b>《印第安人迁移法》</b>由安德鲁·杰克逊总统签署，导致${M.REMOVAL.nations.slice(0, -1).join(', ')}和${M.REMOVAL.nations.at(-1)}等民族被强行从东南部迁到印第安领地，也就是今天的俄克拉何马州。</p>
      <p>${M.REMOVAL.march} 年，士兵逼迫切罗基人冒着严冬向西步行。大约有 ${fmt(M.REMOVAL.died)} 名切罗基人死去。这段旅程被称为<b>眼泪之路</b>。</p>
      <p>切罗基族在俄克拉何马州重建了自己的政府，今天它的首府就在那里。</p>`,
    cam: cam('routes', -89, 36), lit: 'tears', look: { route: 2, lp: 0 }, scene: 'routes',
    fig: "眼泪之路，1838–39 年",
  },
  {
    kicker: "8.5 · 5年级", title: "铁路与移民", sub: "把国家连在一起",
    body: `
      <p class="lede">${M.RAIL.act} 年，国会出钱请 2 家公司修一条横贯全国的铁路。中央太平洋铁路公司从萨克拉门托向东修，联合太平洋铁路公司从奥马哈向西修。</p>
      <p>成千上万的华工修建了中央太平洋铁路的大部分路段，穿过陡峭的内华达山脉。许多爱尔兰工人修建了联合太平洋铁路。2 条铁路在 ${M.RAIL.place} 会合，时间是 ${M.RAIL.met}。以前横穿全国要走几个月，现在大约一个星期就够了。</p>
      <p>数以百万计的<b>移民</b>为了工作和自由来到美国。从 ${M.ELLIS.open} 年到 ${M.ELLIS.close} 年，其中有超过 ${M.ELLIS.millions} 百万人第一次踏上的土地是纽约港的<b>埃利斯岛</b>。</p>`,
    cam: cam('routes', -96, 40), lit: 'rail', look: { route: 3, lp: 0 }, scene: 'routes',
    fig: "横贯大陆的铁路，以及埃利斯岛",
  },
];

const c = s => s.c;
export const PLATES = {
  namap: { text: "北美洲，随着美国向西扩大。", facts: () => [['from', '1783'], ['to', '1853']] },
  land: { text: "美国拥有的土地；最新的一块用红色立起来。", facts: s => { const a = M.acqAt(M.coverYear(c(s))); return a ? [['year', String(a[0])], ['latest', a[1]], ['from', a[2]]] : [['year', "1783 年以前"]]; } },
  purchase: { text: "路易斯安那购地：从密西西比河到落基山脉。", facts: () => [['year', String(M.LOUISIANA.year)], ['price', `$${M.LOUISIANA.price}百万`], ['size', `大约 ${fmt(M.LOUISIANA.mi2)} 平方英里`]] },
  routemap: { text: "今天的美国，上面画着一条 1800 年代的路线。", facts: () => [['routes', String(M.ROUTES.length)]] },
  lewis: { text: "探索军团：沿密苏里河而上，翻越落基山脉，顺哥伦比亚河而下到太平洋。", facts: () => [['left', M.LC.left], ["到达太平洋", M.LC.pacific], ['back', M.LC.back]] },
  oregon: { text: "俄勒冈小道，人们走在篷车旁边。", facts: () => [['length', `大约 ${fmt(M.TRAIL.miles)} 英里`], ['time', `${M.TRAIL.months} months`], ["发现黄金", M.TRAIL.gold]] },
  tears: { text: "眼泪之路：切罗基人被迫离开家园，前往印第安领地。", facts: () => [['when', M.REMOVAL.march], ['died', `about ${fmt(M.REMOVAL.died)}`]] },
  rail: { text: "2 条铁路相向修建，直到会合。", facts: () => [['met', M.RAIL.met], ['where', M.RAIL.place], ["埃利斯岛", `${M.ELLIS.open}–${M.ELLIS.close}`]] },
};
