// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const bce = M.bce, k = M.k;
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第 3 章", title: "古埃及与库什", sub: "尼罗河上的王国",
    body: `
      <p class="lede">埃及大部分是沙漠。但有 ${blue("尼罗河")} 穿过它，河岸两边是一条狭长的 ${red("肥沃的农田")}。就在这条狭长的地带上，诞生了世界上延续最久的文明之一。</p>
      <p>埃及的国王叫<b>法老</b>，统治了大约 3,000 年。他们建造的金字塔和神庙至今仍然矗立，他们的抄写员用<b>象形文字</b>书写。沿河向南，在努比亚，兴起了另一个伟大的王国：<b>库施</b>，它是埃及的贸易伙伴和对手，一度还成为埃及的统治者。</p>`,
    cam: { target: camAt(32, 24), az: 0, el: 62, dist: 60 }, lit: 'upper', look: { unite: 0, kush: 0 }, scene: 'map',
    fig: "尼罗河与它的河谷",
  },
  {
    kicker: '3.1', title: "尼罗河的馈赠", sub: "洪水、黑土地和红土地",
    body: `
      <p class="lede">尼罗河长约 ${k(M.NILE_KM)} 千米，是地球上最长的两条河流之一。它向<b>北</b>流，从东非的山区流到地中海。</p>
      <p>每年夏天，远在南方的降雨使河水上涨，漫过河岸。水退以后，留下一层深色的肥沃淤泥。希腊历史学家希罗多德称埃及为“河流的赠礼”。</p>
      ${rows(['season', "发生了什么"], [["阿赫特", "泛滥季，6 月到 9 月"], ["佩雷特", "在湿润的淤泥里播种和生长"], ["舍姆", "河水水位低时收获"]])}
      <p>埃及人称自己的农田为<b>凯麦特</b>，意思是“黑土地”，因为土壤是黑色的，而把周围的沙漠称为“红土地”。沙漠也保护埃及不受入侵者侵扰。旱季里，一种叫<b>吊杆</b>的工具，也就是一根带水桶的杆子，把河水提到田里。</p>`,
    cam: { target: [ST.nile, 0.4, 0.4], az: 0, el: 30, dist: 26 }, lit: 'inundation', look: { unite: 0, kush: 0 }, scene: 'nile',
    fig: "尼罗河的一年",
  },
  {
    kicker: '3.2', title: "法老与统一的埃及", sub: "上埃及和下埃及合而为一",
    body: `
      <p class="lede">起初有两个王国：${red("上埃及")}，南方狭长的河谷，以及 ${blue("下埃及")}，北方宽阔的三角洲。（它们是按河流来命名的：上游是“上”。）大约 ${bce(M.UNITE)}，上埃及的一位国王统一了它们，他被后人记作纳尔迈或美尼斯。</p>
      <p>从那时起，埃及的国王戴上了双重王冠。后来他们被称为<b>法老</b>，意思是“大房子”。埃及人相信法老是地上的神，他维持秩序，也让尼罗河泛滥。同一家族的一系列统治者称为一个<b>王朝</b>。</p>
      ${rows(["从上往下看", 'role'], M.CLASSES)}
      <p>大多数埃及人是农民。他们用粮食纳税，河水淹没田地时，就去为法老的建筑工程干活。</p>`,
    cam: { target: camAt(31.5, 27.6), az: 0, el: 62, dist: 36 }, lit: 'lower', look: { unite: 1, kush: 0 }, scene: 'map',
    fig: "两片土地合而为一",
  },
  {
    kicker: '3.3', title: "宗教与来世", sub: "众多的神、木乃伊和称量心脏",
    body: `
      <p class="lede">埃及人崇拜许多神，相信人死后生命还会继续，来世的样子很像埃及本身。</p>
      ${rows(['god', 'who'], M.GODS)}
      <ul class="rules">
        <li>要想继续活下去，身体必须保存下来。祭司制作<b>木乃伊</b>：取出内脏，用一种叫泡碱的盐把身体弄干，再用亚麻布裹起来。这大约需要 ${M.MUMMY_DAYS} 天。</li>
        <li>坟墓里放满了给来世用的食物、家具和财宝，墙上还画着祈祷文和咒语。</li>
        <li>在来世，神阿努比斯把死者的 ${red('heart')}（记录着他们的所作所为）与真理女神 ${blue("玛特之羽")} 的羽毛放在天平上称量。心脏不比羽毛重的人，就能进入幸福的来世。</li>
      </ul>`,
    cam: { target: [ST.pyr + 9.5, 1.6, 0], az: 0, el: 14, dist: 13 }, lit: 'heart', look: { unite: 0, kush: 0 }, scene: 'pyr',
    fig: "称量心脏",
  },
  {
    kicker: '3.4', title: "金字塔", sub: "法老的陵墓",
    body: `
      <p class="lede">金字塔是古王国法老的陵墓。第一座，即左塞尔王的阶梯金字塔，大约建于 ${bce(M.DJOSER)}。</p>
      <p>最大的是吉萨的<b>大金字塔</b>，大约在 ${bce(M.KHUFU.y)} 为胡夫而建。它约 ${M.KHUFU.h} 米高，每边的底边约 ${M.KHUFU.base} 米，用大约 ${(M.KHUFU.blocks / 1e6).toFixed(1)} 百万块石头垒成。在近 4,000 年里，人类建造的东西没有比它更高的。</p>
      <ul class="rules">
        <li>工匠把石块一层一层地砌起来，每一层叫一个<b>层级</b>，石块放在木橇上，沿斜坡拖上去（图中画了 ${M.BUILD.courses} 层，而不是200 多层）。</li>
        <li>建成之后，光滑的白色外层石板盖住了台阶。</li>
        <li>建造者不是奴隶，这和人们曾经的想法不同。专家估计，有 ${k(M.KHUFU.workers[0])} 到 ${k(M.KHUFU.workers[1])} 名拿报酬的工人和农民，吃着面包、喝着啤酒，用大约 20 年建成了它。</li>
      </ul>
      <p>这样大的工程显示出法老的权力有多大：规划它，并为工人提供饭食、组织他们，需要一个强大的政府。</p>`,
    cam: { target: [ST.pyr + 1, 1.4, 0.6], az: 24, el: 28, dist: 34 }, lit: 'course', look: { unite: 0, kush: 0 }, scene: 'pyr',
    fig: "逐层砌筑",
  },
  {
    kicker: '3.5', title: "象形文字与三个王国", sub: "文字，以及 3,000 年的历史",
    body: `
      <p class="lede">埃及的抄写员用<b>象形文字</b>书写，那是几百个图画符号，写在石头上和<b>纸莎草纸</b>上，纸莎草纸是用尼罗河芦苇做成的纸。</p>
      <p>一千多年来，没有人能读懂它们。${M.ROSETTA.found}，法国士兵发现了<b>罗塞塔石碑</b>：${M.ROSETTA.scripts.join(', ')} 的 ${bce(M.ROSETTA.decree)} 一份法令。让-弗朗索瓦·商博良利用上面的希腊文，在 ${M.ROSETTA.read} 破译了象形文字。</p>
      ${rows(['period', 'about', "以……闻名"], M.KINGDOMS.map(K => [K.name, `${bce(K.from)}–${bce(K.to)}`, K.what]))}
      <p>新王国的统治者中有<b>哈特谢普苏特</b>（约 ${bce(M.HATSHEPSUT.from)}–${bce(M.HATSHEPSUT.to)}），她是为数不多的女法老之一，还有建造了阿布辛拜勒神庙的<b>拉美西斯二世</b>（${bce(M.RAMSES.from)}–${bce(M.RAMSES.to)}）。</p>`,
    cam: { target: [ST.time + 1.8, 1.2, 0], az: 0, el: 22, dist: 56 }, lit: 'rosetta', look: { unite: 0, kush: 0 }, scene: 'time',
    fig: "三个王国和一块石碑",
  },
  {
    kicker: '3.6', title: "库施王国", sub: "努比亚，沿尼罗河向上游",
    body: `
      <p class="lede">在埃及以南，越过叫做瀑布的急流，就是<b>努比亚</b>。${red("库施")} 王国在那里靠黄金、象牙、乌木和沿河贸易富裕起来。</p>
      <ul class="rules">
        <li>埃及和库施几个世纪里既通商，也交战。在新王国时期，埃及征服了库施，库施人接受了许多埃及的习俗和神灵。</li>
        <li>后来形势逆转。约 ${bce(M.KUSH.piye)}，库施国王皮耶向北进军，征服了 ${blue("埃及")}。库施的国王作为法老统治埃及，即第 25 王朝，直到公元前 600 年代亚述人把他们赶回南方。</li>
        <li>库施把都城迁到南方的<b>麦罗埃</b>，那里是冶铁中心。库施建造的金字塔比埃及还多，并发展出自己的文字。</li>
      </ul>
      <p>库施一直延续到约公元 ${M.KUSH.end} 年，也就是离开埃及后约一千年。</p>`,
    cam: { target: camAt(32, 23), az: 0, el: 62, dist: 56 }, lit: 'kush', look: { unite: 0, kush: 1 }, scene: 'map',
    fig: "库施征服埃及",
  },
];

export const PLATES = {
  land: { text: "东北非洲：河流两侧都是沙漠。", facts: () => [] },
  nile: { text: "尼罗河，向北流入地中海。", facts: () => [['length', `约${k(M.NILE_KM)}公里`]] },
  upper: { text: "上埃及：南方狭长的河谷，在上游。", facts: () => [] },
  lower: { text: "下埃及：北方宽阔湿润的三角洲，河流在入海前在这里分成许多支流。", facts: s => [['now', M.united(s.c) > 0.5 ? "与上埃及合并" : "一个独立的王国"], ['united', `about ${bce(M.UNITE)}`]] },
  egypt: { text: "埃及，在公元前 700 年代被库施征服。", facts: () => [] },
  kush: { text: "库施，在埃及以南的努比亚：盛产黄金，后来以冶铁闻名。", facts: () => [["征服了埃及", `about ${bce(M.KUSH.piye)}`], ["延续到", `约公元 ${M.KUSH.end} 年`]] },
  places: { text: "尼罗河沿岸的一些著名地方。", facts: () => M.PLACES.map(p => [p.name, p.what]) },
  desert: { text: "红土地：几乎不下雨的沙漠。它保护埃及不受入侵者侵扰。", facts: () => [] },
  blackland: { text: "黑土地：凯麦特，河边的深色农田。", facts: () => [] },
  silt: { text: "淤泥：洪水留下的泥，每年让土壤焕然一新。", facts: () => [] },
  river: { text: "处于平常水位的尼罗河。", facts: () => [] },
  inundation: { text: "洪水：尼罗河每年夏天上涨，淹没田地。", facts: s => [['now', M.season(s.c)]] },
  crops: { text: "小麦、大麦和亚麻，在洪水退去时种在湿润的淤泥里。", facts: () => [] },
  shaduf: { text: "吊杆：立柱上的一根长杆，一端挂水桶，另一端挂重物，用来提水。", facts: () => [] },
  pyramid: { text: "吉萨的胡夫大金字塔。", facts: () => [['built', `about ${bce(M.KHUFU.y)}`], ['height', `约 ${M.KHUFU.h} m`], ['base', `每边约 ${M.KHUFU.base} 米`], ['blocks', `约 ${(M.KHUFU.blocks / 1e6).toFixed(1)} 百万`]] },
  course: { text: "正在铺的一层：一层石块先铺好，再铺下一层。", facts: s => [['course', `${M.BUILD.courses} 中的 ${Math.min(M.BUILD.courses, Math.floor(M.laid(s.c)) + 1)}(已画出)`]] },
  ramp: { text: "一条用泥砖和碎石筑成的斜坡，随着金字塔升高而加高。人们用木橇把每块石头拖上去。", facts: () => [] },
  scales: { text: "称量心脏，出自《亡灵书》：阿努比斯神掌管天平。", facts: () => [] },
  heart: { text: "心脏，埃及人相信它记录着一个人的行为和思想。", facts: () => [] },
  feather: { text: "玛特之羽：象征真理、正义和正当的秩序。", facts: () => [] },
  timeline: { text: "埃及的历史，从约公元前 3200 年开始。", facts: s => [['year', bce(Math.round(M.tlYear(s.c) / 10) * 10)]] },
  kingdoms: { text: "古王国、中王国和新王国：统治强大、国家统一的漫长时期。", facts: () => M.KINGDOMS.map(K => [K.name, `约${bce(K.from)}—${bce(K.to)}`]) },
  events: { text: "埃及历史上的一些大事。", facts: () => M.EVENTS.map(e => [`${e.c ? 'about ' : ''}${bce(e.y)}`, e.text]) },
  cursor: { text: "时间线走到的年份。", facts: s => [['year', bce(Math.round(M.tlYear(s.c) / 10) * 10)]] },
  rosetta: { text: "罗塞塔石碑：同一份法令用三种文字写了三遍，即象形文字、世俗体和希腊文。", facts: () => [['decree', bce(M.ROSETTA.decree)], ['found', `${M.ROSETTA.found}`], ['deciphered', `${M.ROSETTA.read}，由商博良破译`]] },
};
