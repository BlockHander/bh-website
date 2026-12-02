// Native nations of North America, page by page: text on the left; for the figure the camera, the one lit thing and
// which scene's readout shows. Every number and place comes from model.js.
import * as M from './model.js';
import { ST, mapPt } from './world.js';

const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const MAPCAM = { target: at('areas', -97, 38.5), az: 0, el: 56, dist: 76 };
const DIO = k => ({ target: [ST[k], 0.6, 0.4], az: 0, el: 34, dist: 42 });

export const PAGES = [
  {
    kicker: "第 3 章", title: "北美原住民族", sub: "土地怎样塑造了每一种生活方式",
    body: `
      <p class="lede">在欧洲人到来之前，人们已经在北美洲生活了许多个千年。他们组成了几百个<b>民族</b>，每个民族都有自己的语言、信仰和政府。</p>
      <p>住在同一类地方的民族，生活方式往往相似。历史学家把它们分成不同的<b>文化区</b>。每个文化区的土地、水源和气候，塑造了那里的住房、食物和衣服。</p>
      ${rows(["文化区", "其中的一些民族"], M.AREAS.map(a => [a.name, a.nations.join(', ')]))}
      <p>这张图一次点亮一个文化区。它们的边界只是大致画出来的。</p>`,
    cam: MAPCAM, lit: 'area', look: { today: 0 }, scene: 'areas',
    fig: "北美洲的文化区",
  },
  {
    kicker: "3.1 · 5年级", title: "东部林地", sub: "长屋和“三姐妹”",
    body: `
      <p class="lede">东部林地有茂密的森林、许多河流，冬天很冷。</p>
      <p><b>豪德诺索尼人</b>（易洛魁人）住在<b>长屋</b>里，长屋用木杆搭成，外面盖着榆树皮。同一个氏族的许多家庭共住一座长屋。氏族的母亲们选出酋长。</p>
      <p>他们把<b>“三姐妹”</b>种在一起：玉米长得高，豆子顺着玉米秆往上爬，宽大的南瓜叶遮住泥土。这张图种下一片菜园，看着它长大。</p>
      <p>5 个民族，即${M.NATIONS5.slice(0, -1).join(', ')}和${M.NATIONS5.at(-1)}，根据《大和平法》联合起来，组成<b>豪德诺索尼联盟</b>。图斯卡洛拉人大约在 ${M.TUSCARORA} 年加入，联盟于是有 6 个民族。</p>`,
    cam: DIO('woodlands'), lit: 'sisters', look: { today: 0 }, scene: 'woodlands',
    fig: "一座长屋和一片“三姐妹”菜园",
  },
  {
    kicker: "3.2 · 5年级", title: "大平原", sub: "野牛和马",
    body: `
      <p class="lede">大平原是一片草的海洋。从前，成群的<b>野牛</b>（美洲野牛）在这里奔跑。</p>
      <p>拉科塔人、夏延人和科曼奇人等民族跟着牛群迁移。他们的家是<b>圆锥形帐篷</b>：用杆子撑起，外面盖着野牛皮，很快就能拆下来带走。</p>
      <p>野牛的每一部分，他们都用上了：</p>
      ${rows(['part', "用于"], M.BISON_USES)}
      <p>西班牙殖民者把马带到了美洲。到 1700 年代，许多平原民族骑马打猎、出行。</p>`,
    cam: DIO('plains'), lit: 'bison', look: { today: 0 }, scene: 'plains',
    fig: "一片圆锥形帐篷营地和一群野牛",
  },
  {
    kicker: "3.3 · 5年级", title: "西南部", sub: "干旱土地上的普韦布洛村落",
    body: `
      <p class="lede">西南部又热又干，雨很少。</p>
      <p>霍皮人和祖尼人等<b>普韦布洛</b>各民族，用<b>土坯</b>盖房子：土坯是用泥和稻草做成、在太阳下晒干的砖。厚厚的土坯墙白天保持凉爽，夜里保持温暖。</p>
      <p>房屋一层一层叠起来，每一层都比下面一层往里退。人们爬<b>梯子</b>上屋顶。他们种玉米、豆子和南瓜，每一滴水都小心地用。</p>
      <p><b>迪内人</b>（纳瓦霍人）盖圆形的房子，叫<b>霍根屋</b>，门朝东，面向升起的太阳。</p>`,
    cam: DIO('southwest'), lit: 'pueblo', look: { today: 0 }, scene: 'southwest',
    fig: "一座普韦布洛村落和一座霍根屋",
  },
  {
    kicker: "3.4 · 5年级", title: "西北海岸", sub: "雪松和鲑鱼",
    body: `
      <p class="lede">西北海岸多雨，有高大的雪松林，河里到处是鱼。</p>
      <p>每年，<b>鲑鱼</b>都会逆流而上。特林吉特人、海达人和奇努克人等民族捕捉并晒干足够吃一整年的鱼。</p>
      <p>附近有这么多食物，他们就能定居在一处。他们用雪松建造大型<b>木板屋</b>，用整棵雪松凿出独木舟，还竖起<b>图腾柱</b>，上面刻着动物，讲述一个家族的历史。</p>
      <p>在<b>夸富宴</b>上，一个家族举办宴会并送出礼物，来纪念一件重要的事。</p>`,
    cam: DIO('northwest'), lit: 'totem', look: { today: 0 }, scene: 'northwest',
    fig: "一座木板屋、一根图腾柱和洄游的鲑鱼",
  },
  {
    kicker: "3.5 · 5年级", title: "今天的原住民民族", sub: "有自己的政府",
    body: `
      <p class="lede">原住民民族不只属于过去。今天，有几百万原住民生活在美国。</p>
      <p>美国承认 ${M.TRIBES} 个部落。每一个都是<b>主权</b>民族：有自己的政府，制定自己的法律，办自己的学校、法院和警察。</p>
      <p>纳瓦霍族的土地最大，约 ${M.NAVAJO_MI2.toLocaleString('en-US')} 平方英里，分布在亚利桑那州、新墨西哥州和犹他州。这张图标出了 3 个民族的首府：</p>
      ${rows(['nation', 'capital'], M.CAPS.map(c => [c[0], c[1]]))}`,
    cam: MAPCAM, lit: 'today', look: { today: 1 }, scene: 'areas',
    fig: "今天 3 个原住民民族的首府",
  },
];

const c = s => s.c;
export const PLATES = {
  namap: { text: "北美洲，原住民民族在这里生活了许多个千年。", facts: () => [["个文化区已显示", String(M.AREAS.length)]] },
  area: { text: "文化区：土地让它们有相似生活方式的各个民族。", facts: s => { const a = M.AREAS[M.areaAt(c(s))]; return [['area', a.name], ['nations', a.nations.join(', ')]]; } },
  today: { text: `今天，美国承认 ${M.TRIBES} 个部落，每个部落都有自己的政府。`, facts: s => { const k = M.CAPS[M.capAt(c(s))]; return [['nation', k[0]], ['capital', k[1]]]; } },
  longhouse: { text: "长屋：把杆子弯成拱形，外面盖上榆树皮。一个氏族的各个家庭沿着长屋居住，每家有自己的火塘。", facts: () => [['people', "易洛魁（豪德诺索尼）"], ['material', "木头和榆树皮"]] },
  sisters: { text: "“三姐妹”：玉米撑住豆子，南瓜遮住杂草。", facts: s => [['now', M.stage(c(s))]] },
  camp: { text: "圆锥形帐篷：杆子和野牛皮，很快就能收起来，跟着牛群搬走。", facts: () => [['people', "拉科塔人"], ['material', "杆子和野牛皮"]] },
  bison: { text: "野牛提供了食物、衣服、住处和工具。", facts: s => { const u = M.BISON_USES[M.useAt(c(s))]; return [[u[0], u[1]]]; } },
  rider: { text: "马来自西班牙殖民地，向北传遍了平原。", facts: () => [['by', "1700 年代"]] },
  pueblo: { text: "普韦布洛村落：土坯房一层层叠起，靠梯子上下。", facts: () => [['stories', String(M.STORIES)], ['material', "土坯（晒干的泥和稻草）"]] },
  climber: { text: "梯子从一个屋顶通到另一个屋顶。", facts: s => [['story', String(Math.min(M.STORIES, Math.floor(M.climb(c(s))) + 1))]] },
  hogan: { text: "迪内人的霍根屋：圆形，用原木和泥土建成，门朝东。", facts: () => [["门朝向", 'east']] },
  plankhouse: { text: "木板屋：雪松木板盖在雪松木架上。", facts: () => [['material', 'cedar']] },
  totem: { text: "图腾柱，用雪松雕成，上面的动物讲述一个家族的故事。", facts: () => [['material', 'cedar']] },
  salmon: { text: "鲑鱼每年逆流而上。晒干后，它们让人们整个冬天都有饭吃。", facts: () => [["条鱼已显示", String(M.SALMON)]] },
  canoe: { text: "用整棵雪松凿成的独木舟。", facts: () => [['material', "1 根雪松原木"]] },
};
