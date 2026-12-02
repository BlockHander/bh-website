// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const bce = M.bce, k = M.k;
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第 5 章", title: "古印度", sub: "从印度河城市到孔雀帝国",
    body: `
      <p class="lede">印度的第一个文明沿着${blue("印度河")}兴起，位于今天的巴基斯坦和印度西北部。它的${red("规划整齐的城市")}大约在 ${bce(M.INDUS_AGE.from)} 到 ${bce(M.INDUS_AGE.to)} 之间繁荣，与苏美尔和古王国时期的埃及同时。</p>
      <p>后来，在恒河沿岸，产生了发展成<b>印度教</b>的信仰和生活方式、<b>佛陀</b>的教导，以及第一个统治次大陆大部分地区的帝国：<b>孔雀帝国</b>。古印度的思想，包括世界上两大宗教，以及你每天书写的数字，传遍了亚洲及更远的地方。</p>`,
    cam: { target: camAt(78, 22), az: 0, el: 62, dist: 58 }, lit: 'indusland', look: { emp: 0, mon: 0 }, scene: 'map',
    fig: "印度次大陆",
  },
  {
    kicker: '5.1', title: "山、河和季风之地", sub: "次大陆的地理",
    body: `
      <p class="lede">印度是一个<b>次大陆</b>：亚洲的一大块陆地，被山脉和海洋隔开。</p>
      <ul class="rules">
        <li>北面耸立着<b>喜马拉雅山</b>，是地球上最高的山脉（珠穆朗玛峰高 ${k(M.EVEREST)} 米）。再加上西北的兴都库什山，它们把印度与亚洲大部分地区隔开，不过有些山口能让商人和入侵者通过。</li>
        <li>山上的雪和雨水滋养了两条大河，<b>印度河</b>和<b>恒河</b>。像底格里斯河、幼发拉底河和尼罗河一样，它们泛滥后会留下肥沃的淤泥。</li>
        <li>印度的一年由<b>季风</b>决定，这种风会随季节改变方向。夏天，${blue("来自海洋的湿润风")}在 6 月到 9 月带来大雨。冬天，干燥的风从陆地吹来。</li>
      </ul>
      <p>农民依靠夏季的季风。如果它来晚了，或者雨水太少，庄稼就会歉收；如果雨水太多，河水就会泛滥。</p>`,
    cam: { target: camAt(78, 21), az: 0, el: 62, dist: 58 }, lit: 'monsoon', look: { emp: 0, mon: 1 }, scene: 'map',
    fig: "季风",
  },
  {
    kicker: '5.2', title: "印度河的城市", sub: "哈拉帕和摩亨佐·达罗",
    body: `
      <p class="lede">考古学家已经发现了一千多处印度河流域的聚落，有村庄，也有城市。其中最大的两座，哈拉帕和摩亨佐·达罗，在 1920 年代由考古学家首次发掘。</p>
      <ul class="rules">
        <li>这些城市经过精心<b>规划</b>。宽阔的主街纵横成网格，街两旁是用标准尺寸的烧砖建成的房屋。</li>
        <li>许多房子里有浴室和水井。街道下的${red("有盖的排水沟")}把污水排走，这套系统比数千年后的许多城市还要好。</li>
        <li>一座高起的<b>卫城</b>上建有大型公共建筑，比如${blue("大浴场")}，一个不漏水的砖砌水池。</li>
        <li>商人使用标准的砝码和印有图案的泥印章，贸易远及美索不达米亚。</li>
      </ul>
      <p>摩亨佐·达罗可能有 ${k(M.MOHENJO_POP)} 人。印度河的人用大约 ${M.SCRIPT_SIGNS} 个符号书写，但至今没有人能读懂他们的文字，所以关于他们还有许多未解之谜，包括他们的城市为什么在约 ${bce(M.INDUS_AGE.to)} 之后被遗弃。河流改道和长期干旱可能起了作用。</p>`,
    cam: { target: [ST.city + 1.8, 0, 0], az: -12, el: 44, dist: 40 }, lit: 'drains', look: { emp: 0, mon: 0 }, scene: 'city',
    fig: "一座规划整齐的城市",
  },
  {
    kicker: '5.3', title: "吠陀时代与印度教", sub: "吠陀、种姓（瓦尔那）与轮回",
    body: `
      <p class="lede">历史学家认为，从约 ${bce(M.VEDIC)} 起，自称雅利安人的一群人在印度北部定居下来。他们的神圣颂歌<b>吠陀</b>靠记忆口耳相传了几个世纪，之后才用<b>梵文</b>写下来。最古老的是《梨俱吠陀》。</p>
      <p>吠陀社会分为四个称为<b>瓦尔那</b>的群体：</p>
      ${rows(['varna', "传统职业"], M.VARNAS)}
      <p>久而久之，人们还生来就属于许多更小的群体，叫作 <i>jati</i>，它决定了人们从事的工作和可以和谁结婚。后来欧洲人把这称为<b>种姓制度</b>。有些人被完全排除在瓦尔那之外，被当作“不可接触者”。印度宪法在 ${M.UNTOUCH_BAN} 宣布不可接触制为非法。</p>
      <p>吠陀的信仰发展成了<b>印度教</b>，如今有超过十亿人信奉：</p>
      ${rows(['idea', 'meaning'], M.BELIEFS)}`,
    cam: { target: [ST.ideas - 6, 0.4, 0], az: 0, el: 40, dist: 17 }, lit: 'soul', look: { emp: 0, mon: 0 }, scene: 'ideas',
    fig: "轮回",
  },
  {
    kicker: '5.4', title: "佛陀和他的教导", sub: "四圣谛和八正道",
    body: `
      <p class="lede">根据传说，悉达多·乔达摩出生在喜马拉雅山脚下，是一位王子，生活在公元前 500 年代或前 400 年代（历史学家对年代有争论）。他为所见到的苦难感到困扰，离开王宫去寻找苦难的原因。</p>
      <p>经过多年的寻找，他在菩提伽耶的一棵树下静坐冥想，达到了<b>觉悟</b>：对生命的深刻理解。从此他被称为<b>佛陀</b>，意思是“觉悟的人”。他教导了<b>四圣谛</b>：</p>
      <ol>${M.TRUTHS.map(t => `<li>${t}</li>`).join('')}</ol>
      <p>${red("八正道")}是${M.PATH8.join(', ')}。遵循这条介于奢华与严酷苦行之间的“中道”，就能达到<b>涅槃</b>：苦的终结，以及从轮回中解脱。</p>
      <p>佛陀教导说，任何人，不论属于哪个瓦尔那，都可以达到觉悟。佛教传遍了印度，又传到斯里兰卡、东南亚、中国、朝鲜和日本。</p>`,
    cam: { target: [ST.ideas + 3, 2.0, 0.5], az: 0, el: 14, dist: 22 }, lit: 'spoke', look: { emp: 0, mon: 0 }, scene: 'ideas',
    fig: "法轮",
  },
  {
    kicker: '5.5', title: "孔雀帝国", sub: "旃陀罗笈多和阿育王",
    body: `
      <p class="lede">约在 ${bce(M.MAURYA.from)}，<b>旃陀罗笈多·孔雀</b>夺取了恒河流域的摩揭陀王国，开始征服印度北部。${red("孔雀帝国")}成为第一个统治次大陆大部分地区的政权，首都设在华氏城。</p>
      <p>他的孙子<b>阿育王</b>（约 ${bce(M.ASHOKA.from)}–${bce(M.ASHOKA.to)} 在位）起初靠战争扩大帝国。约在 ${bce(M.ASHOKA.kalinga)} 征服羯陵伽之后，他写道有 ${k(M.ASHOKA.killed)} 人被杀。他满怀悔恨，转而信奉佛教。</p>
      <ul class="rules">
        <li>他让人把自己的思想刻成${blue('edicts')}，立在帝国各地的岩石和石柱上，劝人仁慈、诚实、尊重一切宗教、爱护动物。</li>
        <li>他修建了带水井和驿站的道路，并为人和动物提供医疗。</li>
        <li>他派佛教僧人到国外传教，据传说，其中包括他的儿子，被派到斯里兰卡。</li>
      </ul>
      <p>他的一根石柱顶上的狮子，如今是印度的国徽。帝国在他死后约 50 年瓦解，约在 ${bce(M.MAURYA.to)}。</p>`,
    cam: { target: camAt(78, 22), az: 0, el: 62, dist: 58 }, lit: 'maurya', look: { emp: 1, mon: 0 }, scene: 'map',
    fig: "孔雀帝国的扩张",
  },
  {
    kicker: '5.6', title: "笈多王朝的黄金时代", sub: "数字、科学和艺术",
    body: `
      <p class="lede">经过数百年的分裂，<b>笈多帝国</b>在约 ${M.GUPTA.from} 到公元 ${M.GUPTA.to} 之间再次统一了印度北部。和平与贸易带来了学术和艺术的<b>黄金时代</b>。</p>
      <ul class="rules">
        <li>印度的数学家使用<b>位值制</b>：九个数字和一个表示${red('zero')}的符号，数字的值取决于它所在的位置。零占住一个空位，所以 205 不会被读成 25。婆罗摩笈多在公元 ${M.BRAHMAGUPTA} 提出了用零计算的法则。</li>
        <li>这些数字传到了伊斯兰世界，再传到欧洲。我们称它们为<b>印度-阿拉伯数字</b>，它们就是你现在使用的数字。</li>
        <li>天文学家<b>阿耶波多</b>（生于公元 ${M.ARYABHATA.born}）写道，地球绕轴自转，他解释了日食和月食，并给出圆周率约为 3.1416。</li>
        <li>迦梨陀娑等作家用梵文写下了戏剧和诗歌。</li>
      </ul>`,
    cam: { target: [ST.ideas + 12.5, 0.9, 0.4], az: 0, el: 26, dist: 14 }, lit: 'zero', look: { emp: 0, mon: 0 }, scene: 'ideas',
    fig: "零占住位置",
  },
];

export const PLATES = {
  land: { text: "南亚：印度次大陆，位于阿拉伯海和孟加拉湾之间。", facts: () => [] },
  himalaya: { text: "喜马拉雅山：地球上最高的山脉，是印度北面的一堵墙。", facts: () => [["最高峰", `珠穆朗玛峰，${k(M.EVEREST)} 米`]] },
  rivers: { text: "印度河流入阿拉伯海，恒河流入孟加拉湾。两条河都带着来自喜马拉雅山的融雪和淤泥。", facts: () => [] },
  indusland: { text: "印度河文明的土地（轮廓经过简化）。", facts: () => [["成熟期的城市", `约${bce(M.INDUS_AGE.from)}—${bce(M.INDUS_AGE.to)}`]] },
  places: { text: "古印度的一些地方。", facts: () => M.PLACES.map(p => [p.name, p.what]) },
  monsoon: { text: "季风：夏天，来自海洋的湿润风；冬天，来自陆地的干燥风。", facts: s => [['now', M.monStep(s.c)]] },
  maurya: { text: "孔雀帝国，从恒河上的摩揭陀向外扩展（轮廓经过简化）。", facts: s => [['year', bce(Math.round(M.mauryaYear(s.c)))], ['ruler', M.rulerAt(M.mauryaYear(s.c))]] },
  edicts: { text: "阿育王敕令刻在岩石和石柱上的一些地方。", facts: () => M.EDICTS.map(([, , nm]) => [nm, '']) },
  houses: { text: "用标准尺寸的烧砖建成的房屋，许多有浴室和水井。", facts: () => [] },
  drains: { text: "有盖的排水沟：街道下的砖砌水道把污水排出城外。", facts: () => [] },
  citadel: { text: "卫城：一座高起的砖砌平台，上面有大型公共建筑。", facts: () => [] },
  bath: { text: "摩亨佐·达罗的大浴场：一个用沥青封住的砖砌水池，可能用于宗教沐浴。", facts: () => [] },
  people: { text: "市民走在规划整齐的城市的笔直街道上。", facts: () => [["摩亨佐·达罗的居民", `perhaps ${k(M.MOHENJO_POP)}`]] },
  samsara: { text: "轮回（samsara）：生、死和再生的循环。", facts: s => [['now', M.ringStep(s.c)]] },
  soul: { text: "灵魂，也叫阿特曼。印度教徒相信，业，也就是一个人行为的后果，决定每一次新的生命，直到灵魂得到解脱（moksha）。", facts: s => [['now', M.ringStep(s.c)]] },
  wheel: { text: "法轮，佛陀教导的象征：它的八根辐条就是八正道。", facts: () => M.PATH8.map((p, i) => [`${i + 1}`, p]) },
  spoke: { text: "八正道的一步。", facts: s => [['step', M.PATH8[M.spoke(s.c)]]] },
  stupa: { text: "佛塔：一座有圆顶的佛教圣所，里面存放着圣物。阿育王修建了许多，比如在桑奇。", facts: () => [] },
  placevalue: { text: "位值：每一列的值是它右边一列的十倍。", facts: s => { const n = M.numNow(s.c), d = M.digits(n); return [['number', `${n}`], ["千位、百位、十位、个位", d.join(', ')]]; } },
  zero: { text: "零：表示某个位置是空的符号。", facts: s => [['number', `${M.numNow(s.c)}`]] },
};
