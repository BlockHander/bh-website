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
    kicker: "第 4 章", title: "探险与十三个殖民地", sub: "向西航行，在海岸定居",
    body: `
      <p class="lede">${M.FIRST}年，英国殖民者在弗吉尼亚的詹姆斯敦建了一座堡垒。到${M.LAST}年，英国在大西洋沿岸有了${M.COLONIES.length}个殖民地。</p>
      <p><b>殖民地</b>是由遥远的国家统治的定居地。这些殖民地由英国（后来叫大不列颠）统治。</p>
      <p>这张图按顺序把它们一个一个建立起来。殖民地是按今天的州界画的，这些州界是后来才有的。</p>`,
    cam: COLCAM, lit: 'colonies', look: { reg: 0 }, scene: 'cols',
    fig: "十三个殖民地，一个一个建立起来",
  },
  {
    kicker: "4.1 · 5年级", title: "欧洲人为什么要探险", sub: "去亚洲的更快路线",
    body: `
      <p class="lede">1400 年代，欧洲人想要亚洲的香料、丝绸和黄金。走陆路又长又慢，还很贵。</p>
      <p>水手们希望从海上到达亚洲。新的船和新的工具，比如指南针，帮助他们航行到离陆地更远的地方。</p>
      <p><b>克里斯托弗·哥伦布</b>相信向西航行就能到达亚洲。西班牙出钱资助他。他的三条船，即${M.SAIL.ships.join(', ').replace(/, ([^,]*)$/, ' and $1')}，在${M.SAIL.left}离开西班牙。它们在加那利群岛停留，然后横渡大西洋。</p>
      <p>${M.SAIL.landfall}，他们到达了巴哈马的一座岛。哥伦布以为自己已经靠近亚洲。他其实到了美洲，这片土地欧洲人并不知道，却早已有数百万人生活在那里。</p>`,
    cam: { target: at('voyage', -42, 30), az: 0, el: 60, dist: 84 }, lit: 'voyage', look: { reg: 0 }, scene: 'voyage',
    fig: "哥伦布的第一次航行，1492 年",
  },
  {
    kicker: "4.2 · 5年级", title: "西班牙、法国和英国", sub: "北美洲的三个帝国",
    body: `
      <p class="lede">哥伦布之后，欧洲各国争着在美洲占领土地。</p>
      ${rows(['country', "第一个长久存在的城镇", "它想要什么"], [
        ['Spain', `${S("圣奥古斯丁")[0]}, ${S("圣奥古斯丁")[2]}`, "黄金和白银，还要传播自己的宗教"],
        ['England', `${S("詹姆斯敦")[0]}, ${S("詹姆斯敦")[2]}`, "可耕种的土地，还有可以出售的财富"],
        ['France', `${S("魁北克")[0]}, ${S("魁北克")[2]}`, "毛皮，与原住民部族交易"],
      ])}
      <p>佛罗里达的圣奥古斯丁，是今天美国境内由欧洲人建立的最古老的城市。荷兰人也建了一个殖民地，叫新尼德兰，1664 年英国夺走了它，并把它改名为纽约。</p>`,
    cam: { target: at('emp', -88, 37), az: 0, el: 58, dist: 80 }, lit: 'england', look: { reg: 0 }, scene: 'emp',
    fig: "西班牙、英国和法国在这里定居",
  },
  {
    kicker: "4.3 · 5年级", title: "詹姆斯敦和普利茅斯", sub: "最早的英国殖民地",
    body: `
      <p class="lede">${M.JAMESTOWN.year}年 5 月，大约${M.JAMESTOWN.colonists}名英国殖民者在弗吉尼亚的詹姆斯河边建了一座堡垒。他们把它命名为<b>詹姆斯敦</b>。</p>
      <p>最初几年很艰难。许多殖民者死于饥饿和疾病。住在那里的波瓦坦人和他们交换食物，有时也和他们打仗。</p>
      <p>后来，殖民者开始种植<b>烟草</b>卖到英国，殖民地就发展起来了。${M.JAMESTOWN.assembly}年，弗吉尼亚的殖民者选出了自己的议会来制定法律。同一年，第一批被奴役的非洲人被带到了弗吉尼亚。</p>
      <p>${M.PLYMOUTH.year}年，<b>清教徒</b>乘坐<b>五月花号</b>出发，船上有${M.PLYMOUTH.passengers}名乘客，他们在马萨诸塞建立了普利茅斯。上岸之前，男人们签署了《<b>五月花号公约</b>》，约定一起制定公平的法律。万帕诺亚格人帮助他们学会了耕种这片土地。</p>`,
    cam: { target: [ST.fort, 0.4, 0.6], az: 0, el: 40, dist: 44 }, lit: 'fort', look: { reg: 0 }, scene: 'fort',
    fig: "詹姆斯敦：堡垒、船和烟草",
  },
  {
    kicker: "4.4 · 5年级", title: "三个殖民地地区", sub: "土地如何塑造了每一个地区",
    body: `
      <p class="lede">殖民地发展成了三个地区。每个地区的土地和气候，塑造了人们的生活方式。</p>
      ${rows(['region', "土地和气候", "人们怎样谋生"], M.REGIONS.map(r => [r.name, r.land, r.work]))}
      <p>在新英格兰，城镇召开<b>镇民大会</b>，男人们在会上对地方事务投票。中部殖民地的费城，成了最大的城市。</p>`,
    cam: COLCAM, lit: 'regions', look: { reg: 1 }, scene: 'cols',
    fig: "新英格兰、中部和南部殖民地",
  },
  {
    kicker: "4.5 · 5年级", title: "殖民地的奴隶制", sub: "被束缚的人",
    body: `
      <p class="lede"><b>奴隶制</b>是指一些人被另一些人当作财产拥有，并被迫无偿劳动。</p>
      <p>非洲人被抓走，用锁链锁在船上，运过大西洋。许多人死在途中。活下来的人被卖给殖民者。他们的孩子也成为奴隶。</p>
      <p>十三个殖民地全都允许奴隶制。大多数被奴役的人在南部的种植园里劳动。</p>
      ${rows(['year', "殖民地里的人", "黑人"], M.POP.map(([y, t, b]) => [y, fmt(t), fmt(b)]))}
      <p>到${M.POP[2][0]}年，殖民地里大约每${Math.round(1 / M.SHARE_1750)}个人中就有1个是黑人，其中大多数是被奴役的。被奴役的人用许多方式反抗：他们故意干活慢、逃跑、保留自己的音乐和信仰，有时还起来反抗。</p>`,
    cam: { target: [ST.pop, 2.2, 0], az: 0, el: 14, dist: 40 }, lit: 'black', look: { reg: 0 }, scene: 'pop',
    fig: "殖民地里的人口，1650–1750",
  },
];

const c = s => s.c;
export const PLATES = {
  coast: { text: "北美洲的大西洋沿岸，按今天的州界绘制。", facts: () => [['colonies', String(M.COLONIES.length)]] },
  colonies: { text: "十三个英国殖民地，每个在建立时被点亮。", facts: s => { const y = M.coverYear(c(s)), last = M.COLONIES.filter(k => k[2] <= y).pop(); return [['year', String(Math.round(y))], ['founded', `${M.foundedBy(y)} of ${M.COLONIES.length}`], ...(last ? [['latest', `${last[1]}, ${last[2]}`]] : [])]; } },
  regions: { text: "殖民地的三个地区。", facts: s => { const r = M.REGIONS[M.regionAt(c(s))]; return [['region', r.name], ['land', r.land], ['work', r.work]]; } },
  ocean: { text: "大西洋，位于欧洲、非洲和美洲之间。", facts: () => [["哥伦布横渡过", '1492']] },
  voyage: { text: "1492 年哥伦布的航线：西班牙、加那利群岛，然后向西横渡大西洋。", facts: s => [["离开了西班牙", M.SAIL.left], ['landed', M.SAIL.landfall], ['now', M.leg(M.sail(c(s)))]] },
  empmap: { text: "北美洲，三个欧洲帝国开始在这里占领土地。", facts: () => M.SETTLE.map(r => [r[1], `${r[0]}, ${r[2]}`]) },
  spain: { text: "新西班牙：墨西哥，以及它北面的佛罗里达。", facts: () => [["第一个城镇", "圣奥古斯丁，1565 年"]] },
  france: { text: "新法兰西：沿着圣劳伦斯河。", facts: () => [["第一个城镇", "魁北克，1608 年"]] },
  england: { text: "英属弗吉尼亚，后来还有沿海岸的其他殖民地。", facts: () => [["第一个城镇", "詹姆斯敦，1607 年"]] },
  fort: { text: "詹姆斯堡：詹姆斯河边由高高的木桩围成的三角形堡垒。", facts: () => [['built', String(M.JAMESTOWN.year)], ['colonists', `about ${M.JAMESTOWN.colonists}`]] },
  jship: { text: "殖民者乘三艘小船来到这里。", facts: () => [['arrived', "1607 年 5 月"]] },
  tobacco: { text: "烟草卖到英国，让弗吉尼亚富了起来，也使它需要更多劳动力。", facts: s => [['grown', `${Math.round(100 * M.tobacco(c(s)))}%`]] },
  powhatan: { text: "波瓦坦人在英国人来到之前，早就住在这里了。", facts: () => [['homes', "树皮盖的房子"]] },
  chart: { text: "殖民地里住着多少人。", facts: () => M.POP.map(([y, t]) => [String(y), fmt(t)]) },
  total: { text: "住在十三个殖民地里的所有人（原住民部族不计在内）。", facts: () => M.POP.map(([y, t]) => [String(y), fmt(t)]) },
  black: { text: "殖民地里的黑人。大多数是被奴役的。", facts: () => M.POP.map(([y, , b]) => [String(y), fmt(b)]) },
};
