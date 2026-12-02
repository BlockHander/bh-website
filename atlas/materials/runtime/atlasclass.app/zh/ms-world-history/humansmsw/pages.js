// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const k = M.k, bce = y => `${-y < 10000 ? -y : k(-y)} BCE`;
const list = a => a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a.at(-1)}` : a[0];

export const PAGES = [
  {
    kicker: "第1章", title: "早期人类与农业革命", sub: "从最早的人类到最早的城镇",
    body: `
      <p class="lede">在人类历史的几乎全部时间里，没有农场，没有城镇，也没有文字。人们靠狩猎动物、采集野生植物为生，随季节迁徙。</p>
      <p>我们这个物种，智人（<i>Homo sapiens</i>），约 ${k(M.SAPIENS)} 年前出现在非洲。大约在 ${k(M.LEAVE[0])} 到 ${k(M.LEAVE[1])} 年前之间，一小群一小群的人开始走出非洲。渐渐地，他们到达了除南极洲以外的每一块大陆。</p>
      <p>后来，约 ${k(-M.FARMS[0].y + 2000)} 年前，少数几个地方的人开始务农。农业改变了此后的一切：它让人们能够定居在一个地方、储存粮食、建起城镇，最后建起城市和文明。</p>
      <p>图中显示了扩散的过程：<span style="color:var(--blue)">蓝色</span>是非洲，我们这个物种的故乡；<span style="color:var(--red)">红色</span>标出随着年代推移人们到达的土地。</p>`,
    cam: { target: camAt('spread', 10, 10), az: 0, el: 62, dist: 64 }, lit: 'people', look: { city: 0 }, scene: 'spread',
    fig: "我们的物种走出非洲",
  },
  {
    kicker: '1.1', title: "我们怎么知道过去的事", sub: "文物、地层和史料",
    body: `
      <p class="lede">人们还没有书面记录的那段时间叫作<b>史前时期</b>。要了解它，我们研究人们留下的东西。</p>
      <ul class="rules">
        <li><b>考古学家</b>挖掘并研究<b>文物</b>，也就是人们制作的东西，比如工具、陶器和首饰。<b>化石</b>是生物遗体保存下来的部分，比如骨头。</li>
        <li>土壤一层一层地堆积成<b>地层</b>。如果没有被扰动过，地层越深就越古老。图中向下挖过 ${M.LAYERS.length} 层，从今天一直到约 ${k(M.LAYERS.at(-1).ya)} 年前。</li>
        <li>曾经有生命的东西，比如木头、骨头或种子里的<b>碳-14</b>会慢慢衰变。大约 ${k(M.C14)} 年后，它就少了一半，所以剩下的量就能说明这件东西有多古老。</li>
      </ul>
      <p>人们有了文字以后，历史学家还可以阅读<b>第一手史料</b>：当时在场的人留下的记录，比如书信、法律和石刻。<b>第二手史料</b>，比如这本书，则是后来研究过去的人写的。</p>
      <p>年代从<b>公元</b>开始算起。它以前的年份叫<b>公元前</b>（BCE，“公元以前”），数字向着公元逐渐变小：${bce(-3000)}在${bce(-2000)}之前。它以后的年份叫<b>公元后</b>（CE）。</p>`,
    cam: { target: [ST.dig, -2.2, 0], az: 18, el: 16, dist: 30 }, lit: 'newfind', look: { city: 0 }, scene: 'dig',
    fig: "越深越古老",
  },
  {
    kicker: '1.2', title: "旧石器时代", sub: "狩猎采集者",
    body: `
      <p class="lede"><b>旧石器时代</b>（Paleolithic Era）持续到约 ${k(M.ICE_END)} 年前最后一次冰期结束。在这个时期，人们是<b>狩猎采集者</b>。</p>
      <ul class="rules">
        <li>他们生活在几十个人组成的小群体里，跟着兽群迁徙，寻找成熟的植物。</li>
        <li>他们用石头、骨头和木头做工具：矛头、刮削器，还有用来把兽皮缝成衣服的针。</li>
        <li>他们用<b>火</b>来做饭、取暖和驱赶野兽。</li>
        <li>他们有<b>语言</b>，这让他们能够计划狩猎，并把自己知道的传下去。</li>
        <li>他们创作艺术。法国拉斯科洞穴里画着马、鹿和公牛的壁画，约有 ${k(M.LASCAUX)} 年的历史。</li>
      </ul>
      <p>男人和女人常常做不同的工作，但群体中的每个人都要帮忙找食物。当时没有办法储存很多食物，所以很少有富人和穷人之分。</p>`,
    cam: { target: camAt('spread', 30, 5), az: 0, el: 64, dist: 44 }, lit: 'home', look: { city: 0 }, scene: 'spread',
    fig: "非洲，我们这个物种的故乡",
  },
  {
    kicker: '1.3', title: "人类遍布世界", sub: "走出非洲",
    body: `
      <p class="lede">一群群狩猎采集者在数万年间从非洲扩散到世界各地。没有人是有意要穿越一块大陆：每一代人只是跟着动物和海岸线，再往前走一点。</p>
      <table class="data">
        <tr><th>地区</th><th>大约何时有人到达</th></tr>
        ${M.ARRIVE.slice(1).map(([r, y]) => `<tr><td>${r}</td><td>${k(y)} 年前</td></tr>`).join('')}
      </table>
      <p>冰期时，大量的水被冻结成冰，海平面比今天低。一座宽阔的陆桥，<b>白令陆桥</b>，把西伯利亚和阿拉斯加连了起来，人们由此进入美洲。许多科学家把那里最古老的遗址之一，智利的蒙特贝尔德，定在约 ${k(M.ARRIVE.at(-1)[1] - 500)} 年前，不过现在也有人认为它要年轻得多。</p>
      <p>图中的年代是取了近似值的，随着新遗址不断被发现，科学家对其中一些年代仍有争论。</p>`,
    cam: { target: camAt('spread', 10, 10), az: 0, el: 62, dist: 64 }, lit: 'paths', look: { city: 0 }, scene: 'spread',
    fig: "除南极洲以外的每一块大陆",
  },
  {
    kicker: '1.4', title: "农业革命", sub: "新石器时代",
    body: `
      <p class="lede">冰期结束时，少数几个地方的人开始播种、养动物，而不再只是采集和狩猎。这一变化叫作<b>新石器革命</b>（Neolithic 的意思是“新石器时代”）。</p>
      <p>经过许多代，农民选择最好的植物的种子，饲养最温顺的动物。植物和动物变得依赖人类：它们被<b>驯化</b>了。狗被驯化得更早，那时人们还在狩猎。</p>
      <table class="data">
        <tr><th>地点</th><th>大约何时开始</th><th>种什么、养什么</th></tr>
        ${M.FARMS.map(f => `<tr><td>${f.where}</td><td>${bce(f.y)}</td><td>${f.crops}</td></tr>`).join('')}
      </table>
      <p>农业最先出现在西南亚的<b>新月沃地</b>，并在其他地方各自独立地再次被发明。从每个起源地，它又传到邻近的地方。</p>`,
    cam: { target: camAt('farm', 0, 8), az: 0, el: 62, dist: 72 }, lit: 'centers', look: { city: 0 }, scene: 'farm',
    fig: "农业一次又一次地开始",
  },
  {
    kicker: '1.5', title: "村庄和剩余粮食", sub: "在一个地方定居",
    body: `
      <p class="lede">农民必须待在田地附近，所以他们盖起了长久的房子，在<b>村庄</b>里定居下来。</p>
      <p>农业能生产出比一家人需要的更多的粮食。多出来的粮食就是<b>剩余产品</b>。图中，村庄每年收获 ${M.VILLAGE.harvest} 筐粮食，吃掉 ${M.VILLAGE.eat} 筐，所以每年储存 ${M.SURPLUS} 筐（数字是虚构的）。</p>
      <ul class="rules">
        <li>剩余粮食养活了不种地的人，所以有些人可以成为<b>专门从事某项工作的人</b>：陶工、工具匠、织工、祭司。</li>
        <li>村庄用剩余的东西去换自己缺少的东西。恰塔霍裕克位于今天的土耳其，它交易的是一种叫黑曜石的锋利火山玻璃。</li>
        <li>食物多了，人口增长了。有了需要保护的财产，人们修起了城墙：杰里科到约 ${bce(M.JERICHO)} 就有了石墙和塔楼。</li>
      </ul>
      <p>恰塔霍裕克在约 ${bce(M.CATAL)} 有人定居，是几千人的家园。它的泥砖房子挨得那么紧，人们在屋顶上行走，再顺着梯子爬进家门，就像图中那样。</p>`,
    cam: { target: [ST.village - 0.5, 0, 0], az: 0, el: 42, dist: 36 }, lit: 'surplus', look: { city: 0 }, scene: 'village',
    fig: "一个农耕村庄和它的剩余粮食",
  },
  {
    kicker: '1.6', title: "什么构成文明", sub: "从村庄到城市",
    body: `
      <p class="lede">经过数千年，一些农耕村庄发展成了城市。<b>文明</b>是围绕城市建立起来的复杂社会。</p>
      <p>大多数历史学家会寻找这些特征：${list(M.FEATURES)}。</p>
      <p>每一项都源自剩余粮食。需要领导者来组织城墙、运河这样的大工程，并调解纠纷。祭司在神庙里主持祭拜。从事不同工作、拥有不同财富的人形成了<b>社会阶层</b>。记录粮食、税收和贸易，产生了<b>文字</b>，最早可能出现在苏美尔，约在 ${bce(M.WRITING)}。</p>
      <p>文字的出现标志着史前时期的结束。最早的文明出现在肥沃的河谷：底格里斯河和幼发拉底河、尼罗河、印度河和黄河。它们就是接下来的四章。</p>`,
    cam: { target: [ST.village + 2, 0, 0], az: -14, el: 36, dist: 34 }, lit: 'town', look: { city: 1 }, scene: 'village',
    fig: "村庄变成城镇",
  },
];

export const PLATES = {
  land: { text: "带有今天海岸线的世界。冰期时，海平面更低，有些陆桥是干的。", facts: () => [] },
  home: { text: "非洲：我们这个物种最早出现的地方。已知最古老的智人化石出自摩洛哥的杰贝尔·依罗，约有 300,000 年的历史。", facts: () => [["最古老的化石", `约 ${k(M.SAPIENS)} 年前`]] },
  people: { text: "到这个时候人们已经到达的土地。", facts: s => [["年前（取近似值）", M.ya500(M.yaOf(s.c))], ["最近到达的地区", M.regionNow(s.c)]] },
  paths: { text: "扩散路线的简化画法：沿着海岸、河流和陆桥。", facts: s => [["年前（取近似值）", M.ya500(M.yaOf(s.c))]] },
  layers: { text: "土壤的层次随时间堆积。没有被扰动时，越深的一层越古老。", facts: () => M.LAYERS.map(L => [L.name, L.ya ? `约 ${k(L.ya)} 年前` : 'today']) },
  finds: { text: "文物：人们制作并留下的东西。每一件都根据它所在的地层来确定年代，如果曾经是活的东西，还可以用碳-14 测定。", facts: () => M.LAYERS.map(L => [L.name, L.find]) },
  newfind: { text: "现在正在被挖出的发现物。", facts: s => { const L = M.LAYERS[M.digLayer(s.c)]; return [['layer', L.name], ['find', L.find], ['age', L.ya ? `约 ${k(L.ya)} 年` : 'today']]; } },
  archaeologist: { text: "考古学家在取出每件文物之前，都会准确记录它的位置：位置本身就是证据。", facts: () => [] },
  farmland: { text: "世界地图，显示农业在哪些地方独立开始。", facts: () => [] },
  centers: { text: "农业独立发明的地方，以及它传播到的土地。", facts: s => [['year', M.bce(M.farmYear(s.c))], ["目前种植的地方数", `${M.farmsBy(s.c).length}`]] },
  fields: { text: "一片片粮田，每年播种、生长、收割。", facts: s => [['now', M.season(s.c)]] },
  houses: { text: "泥砖房子墙挨着墙，人们从屋顶的梯子进出，就像在恰塔霍裕克那样。", facts: () => [] },
  surplus: { text: "剩余产品：村庄吃不完的粮食，被储存起来或用来交易。", facts: s => [["每年收获", `${M.VILLAGE.harvest} baskets`], ["每年吃掉", `${M.VILLAGE.eat} baskets`], ["现在储存", `${Math.floor(M.stored(s.c) + 1e-6)} baskets`]] },
  farmers: { text: "农民：农耕村庄里的大多数人都在田里干活。", facts: () => [] },
  specialists: { text: "专门从事某项工作的人：由剩余粮食养活，可以自由地制作陶器、工具和布料，或主持祭拜。", facts: () => [["这里的职业", M.JOBS.join(', ')]] },
  town: { text: "村庄发展成城市时，需要城墙、神庙，以及组织工作的领导者。", facts: () => [] },
};
