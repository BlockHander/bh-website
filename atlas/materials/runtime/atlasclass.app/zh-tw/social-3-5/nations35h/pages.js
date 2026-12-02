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
    kicker: "第 3 章", title: "北美原住民族", sub: "土地如何塑造每一種生活方式",
    body: `
      <p class="lede">在歐洲人到來之前，人們已經在北美洲生活了好幾千年。他們組成數百個<b>民族</b>，每個民族都有自己的語言、信仰和政府。</p>
      <p>住在同一類地方的民族，生活方式常常很相似。歷史學家把它們分成<b>文化區</b>。每個文化區的土地、水和氣候，塑造了那裡的房屋、食物和衣服。</p>
      ${rows(["文化區", "其中一些民族"], M.AREAS.map(a => [a.name, a.nations.join(', ')]))}
      <p>圖上一次點亮一個文化區。它們的邊界只是大略畫出來的。</p>`,
    cam: MAPCAM, lit: 'area', look: { today: 0 }, scene: 'areas',
    fig: "北美洲的文化區",
  },
  {
    kicker: "3.1 · 5 年級", title: "東部林地", sub: "長屋與三姊妹",
    body: `
      <p class="lede">東部林地有茂密的森林、許多河流和寒冷的冬天。</p>
      <p><b>易洛魁人</b>（Haudenosaunee）住在<b>長屋</b>裡，長屋是用木桿搭成、外面蓋著榆樹皮。同一個氏族的許多家庭共用一棟長屋。氏族母親負責選出首領。</p>
      <p>他們把<b>三姊妹</b>種在一起：玉米長得高，豆子攀著玉米莖往上爬，寬大的南瓜葉遮住土壤。圖上種下一座菜園，並讓它長大。</p>
      <p>五個民族，也就是${M.NATIONS5.slice(0, -1).join(', ')}和${M.NATIONS5.at(-1)}，在大和平法之下聯合起來，組成<b>易洛魁聯盟</b>。塔斯卡羅拉族在大約 ${M.TUSCARORA} 年加入，變成六個民族。</p>`,
    cam: DIO('woodlands'), lit: 'sisters', look: { today: 0 }, scene: 'woodlands',
    fig: "一棟長屋和一座三姊妹菜園",
  },
  {
    kicker: "3.2 · 5 年級", title: "大平原", sub: "野牛與馬",
    body: `
      <p class="lede">大平原是一片草海。巨大的<b>野牛</b>群曾經在這裡漫遊。</p>
      <p>拉科塔、夏安和柯曼契等民族跟著野牛群移動。他們的家是<b>圓錐帳篷</b>：用桿子撐起，蓋上野牛皮，很快就能拆下來帶走。</p>
      <p>他們把野牛的每個部分都用上：</p>
      ${rows(['part', "用於"], M.BISON_USES)}
      <p>西班牙殖民者把馬帶到美洲。到了 1700 年代，許多平原民族騎馬打獵和旅行。</p>`,
    cam: DIO('plains'), lit: 'bison', look: { today: 0 }, scene: 'plains',
    fig: "一個圓錐帳篷營地和一群野牛",
  },
  {
    kicker: "3.3 · 5 年級", title: "西南部", sub: "乾燥土地上的普韋布洛",
    body: `
      <p class="lede">西南部又熱又乾，雨很少。</p>
      <p><b>普韋布洛</b>人，例如霍皮族和祖尼族，用<b>土坯</b>蓋房子：土坯是用泥和稻草做成、在太陽下曬乾的磚。厚厚的土坯牆白天保持涼爽，夜晚保持溫暖。</p>
      <p>房屋一層一層往上疊，每一層都比下面一層往後縮。人們爬<b>梯子</b>到屋頂。他們種玉米、豆子和南瓜，而且小心使用每一滴水。</p>
      <p><b>迪內族</b>（納瓦霍族）蓋圓形的房子，叫做<b>霍根屋</b>，門朝東，面向升起的太陽。</p>`,
    cam: DIO('southwest'), lit: 'pueblo', look: { today: 0 }, scene: 'southwest',
    fig: "一座普韋布洛和一間霍根屋",
  },
  {
    kicker: "3.4 · 5 年級", title: "西北海岸", sub: "雪松與鮭魚",
    body: `
      <p class="lede">西北海岸多雨，有高大的雪松林，河裡滿是魚。</p>
      <p>每年<b>鮭魚</b>都會逆流而上，游進河裡。特林吉特、海達和奇努克等民族捕撈並曬乾足夠吃一整年的魚。</p>
      <p>因為附近有這麼多食物，他們可以住在同一個地方。他們用雪松蓋大型<b>木板屋</b>，用整棵雪松刻出獨木舟，還豎起<b>圖騰柱</b>，上面刻著動物，訴說一個家族的歷史。</p>
      <p>在<b>誇富宴</b>上，一個家族舉辦宴會並送出禮物，來紀念重要的事。</p>`,
    cam: DIO('northwest'), lit: 'totem', look: { today: 0 }, scene: 'northwest',
    fig: "一棟木板屋、一根圖騰柱和洄游的鮭魚",
  },
  {
    kicker: "3.5 · 5 年級", title: "今天的原住民族", sub: "擁有自己的政府",
    body: `
      <p class="lede">原住民族不只屬於過去。今天有數百萬原住民住在美國。</p>
      <p>美國承認 ${M.TRIBES} 個部族。每一個都是<b>主權</b>國家：有自己的政府，制定自己的法律，經營自己的學校、法院和警察。</p>
      <p>納瓦霍族國的土地最大，在亞利桑那州、新墨西哥州和猶他州，約有 ${M.NAVAJO_MI2.toLocaleString('en-US')} 平方英里。圖上標出三個民族的首府：</p>
      ${rows(['nation', 'capital'], M.CAPS.map(c => [c[0], c[1]]))}`,
    cam: MAPCAM, lit: 'today', look: { today: 1 }, scene: 'areas',
    fig: "今天三個原住民族的首府",
  },
];

const c = s => s.c;
export const PLATES = {
  namap: { text: "北美洲，數千年來都是原住民族的家園。", facts: () => [["顯示的文化區", String(M.AREAS.length)]] },
  area: { text: "文化區：土地讓他們有相似生活方式的民族。", facts: s => { const a = M.AREAS[M.areaAt(c(s))]; return [['area', a.name], ['nations', a.nations.join(', ')]]; } },
  today: { text: `今天美國承認 ${M.TRIBES} 個部族，每一個都有自己的政府。`, facts: s => { const k = M.CAPS[M.capAt(c(s))]; return [['nation', k[0]], ['capital', k[1]]]; } },
  longhouse: { text: "長屋：把桿子彎成拱形，外面蓋上榆樹皮。一個氏族的家庭沿著長屋居住，每家有自己的火堆。", facts: () => [['people', "易洛魁(Haudenosaunee)"], ['material', "木頭和榆樹皮"]] },
  sisters: { text: "三姊妹：玉米撐住豆子，南瓜遮住雜草。", facts: s => [['now', M.stage(c(s))]] },
  camp: { text: "圓錐帳篷：桿子和野牛皮，很快就能收起來，跟著野牛群搬走。", facts: () => [['people', "拉科塔族"], ['material', "桿子和野牛皮"]] },
  bison: { text: "野牛提供食物、衣服、住處和工具。", facts: s => { const u = M.BISON_USES[M.useAt(c(s))]; return [[u[0], u[1]]]; } },
  rider: { text: "馬從西班牙殖民地傳來，往北散布到大平原上。", facts: () => [['by', "1700 年代"]] },
  pueblo: { text: "普韋布洛：土坯房子一層一層往上疊，要用梯子上去。", facts: () => [['stories', String(M.STORIES)], ['material', "土坯（太陽曬乾的泥和稻草）"]] },
  climber: { text: "梯子從一個屋頂通到另一個屋頂。", facts: s => [['story', String(Math.min(M.STORIES, Math.floor(M.climb(c(s))) + 1))]] },
  hogan: { text: "迪內族的霍根屋：圓形，用原木和泥土蓋成，門朝東。", facts: () => [["門朝向", 'east']] },
  plankhouse: { text: "木板屋：雪松木板蓋在雪松框架上。", facts: () => [['material', 'cedar']] },
  totem: { text: "圖騰柱，用雪松刻成，上面的動物訴說一個家族的故事。", facts: () => [['material', 'cedar']] },
  salmon: { text: "鮭魚每年逆流而上。曬乾後，整個冬天都能讓人吃飽。", facts: () => [["顯示的魚", String(M.SALMON)]] },
  canoe: { text: "用一整棵雪松刻成的獨木舟。", facts: () => [['material', "一根雪松原木"]] },
};
