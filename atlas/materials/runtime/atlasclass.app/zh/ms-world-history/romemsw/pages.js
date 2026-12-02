// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const k = M.k, yr = M.yr, span = M.span;

export const PAGES = [
  {
    kicker: "第8章", title: "古罗马", sub: "从一座城市到一个帝国",
    body: `
      <p class="lede">罗马起初只是意大利半岛中部台伯河边七座山丘上的一个农民小镇。罗马传说中说，孪生兄弟罗慕路斯和雷穆斯在 ${yr(M.FOUNDED)} 年建立了它。</p>
      <p>意大利的位置帮助它成长。半岛位于地中海中央，有良好的农田，北边的阿尔卑斯山也提供了一些保护。罗马向邻居学习：北边曾一度统治它的伊特鲁里亚人，以及南边的希腊殖民地。</p>
      <p>在接下来的几个世纪里，罗马从一座由国王统治的城市，变成<b>共和国</b>，又变成环绕地中海的<b>帝国</b>，罗马人称地中海为<i>mare nostrum</i>，意思是“我们的海”。图中罗马的土地以<span style="color:var(--red)">红色</span>显示，不断扩大，直到 ${yr(M.GROW.to)} 年最大。</p>`,
    cam: { target: camAt('map', 18, 40), az: 0, el: 62, dist: 64 }, lit: 'rome', look: { hannibal: 0, paul: 0, emp: 0 }, scene: 'map',
    fig: "罗马的疆土扩大",
  },
  {
    kicker: '8.1', title: "罗马共和国", sub: "权力分享并相互制衡",
    body: `
      <p class="lede">${yr(M.REPUBLIC)} 年，罗马人赶走了最后一位国王，建立了<b>共和国</b>，即由公民选举领导人来替他们治理的政府。</p>
      <ul class="rules">
        <li>两位<b>执政官</b>，任期一年，领导政府和军队。每个人都可以用<b>否决权</b>（veto，拉丁语“我禁止”）阻止对方，所以谁也不能成为国王。</li>
        <li><b>元老院</b>约有 ${M.SENATE} 名终身任职的成员，为执政官出谋划策并掌管开支。遇到紧急情况，可以授予一位<b>独裁官</b>全部权力，最长六个月。</li>
        <li>公民在<b>公民大会</b>上投票。起初，担任官职的是<b>贵族</b>，即古老的贵族家族。<b>平民</b>，即普通公民，争取到了发言权，并选出自己的官员<b>保民官</b>（从 ${yr(M.TRIBUNES)} 年起），他们可以否决对平民不利的法律。</li>
        <li>约 ${yr(M.TABLES)} 年，罗马的法律被写在<b>十二铜表</b>上，立在广场上，让人人都能知道。</li>
      </ul>
      <p>制衡、元老院、否决权和成文法：美国宪法的起草者研究过罗马共和国。</p>`,
    cam: { target: [ST.gov + 1, 0.6, -0.6], az: 0, el: 30, dist: 40 }, lit: 'consuls', look: { hannibal: 0, paul: 0, emp: 0 }, scene: 'gov',
    fig: "执政官、元老院、保民官和十二铜表法",
  },
  {
    kicker: '8.2', title: "罗马扩张", sub: "布匿战争",
    body: `
      <p class="lede">到 ${yr(M.PUNIC[0][0])} 年，罗马统治了意大利大部分地区。它把战败的民族变成盟友，有时还给予公民权，而且它由受过训练的公民士兵组成的军队，即<b>军团</b>，不断获胜。</p>
      <p>罗马的大对手是<b>迦太基</b>，北非的一座贸易城市。两国打了三次<b>布匿战争</b>：</p>
      <ul class="rules">
        <li>${span(...M.PUNIC[0])} 年：罗马建立了海军，并赢得了西西里岛。</li>
        <li>${span(...M.PUNIC[1])} 年：迦太基将军<b>汉尼拔</b>带着军队和战象从西班牙出发翻越阿尔卑斯山（如图所示），并在 ${yr(-216)} 年的坎尼战役中击溃罗马人。但罗马不肯放弃。一支罗马军队进攻迦太基城本身，西庇阿在 ${yr(-202)} 年的扎马战役中打败了汉尼拔。</li>
        <li>${span(...M.PUNIC[2])} 年：罗马彻底毁灭了迦太基。</li>
      </ul>
      <p>同一时期，罗马还征服了希腊和西班牙的大部分地区。财富和被奴役的俘虏大量涌入，但小农民的土地被富有的地主夺走，贫富差距越来越大。</p>`,
    cam: { target: camAt('map', 8, 41), az: 0, el: 62, dist: 40 }, lit: 'hannibal', look: { hannibal: 1, paul: 0, emp: 0 }, scene: 'hannibal',
    fig: "汉尼拔翻越阿尔卑斯山",
  },
  {
    kicker: '8.3', title: "从共和国到帝国", sub: "尤利乌斯·凯撒与奥古斯都",
    body: `
      <p class="lede">在公元前 1 世纪，拥有忠于自己的军队的罗马将军们为争夺权力而发动内战。</p>
      <ul class="rules">
        <li><b>尤利乌斯·凯撒</b>征服了高卢（今天的法国），并在 ${yr(M.GOV.rubicon)} 年率军渡过卢比孔河进入意大利，开始了内战。他获胜后被任命为终身独裁官。</li>
        <li>担心他会自立为王的元老们，在 ${yr(M.GOV.caesar)} 年 3 月 15 日，即“三月望日”，把他刺死。</li>
        <li>他的养子兼继承人屋大维在 ${yr(M.GOV.actium)} 年的亚克兴战役中打败了对手马克·安东尼和克利奥帕特拉。${yr(M.GOV.augustus[0])} 年，元老院授予他<b>奥古斯都</b>的称号，意思是“受尊敬的人”。</li>
      </ul>
      <p>奥古斯都保留了元老院和执政官，但他掌控军队并做出决定：他是罗马的第一位<b>皇帝</b>。他统治到 ${yr(M.GOV.augustus[1])} 年。图中展示了这种变化：旧的官职仍在，但有一个人站在它们之上。</p>`,
    cam: { target: [ST.gov, 1.0, -1.2], az: 0, el: 30, dist: 40 }, lit: 'emperor', look: { hannibal: 0, paul: 0, emp: 1 }, scene: 'emp',
    fig: "一人凌驾于共和国之上",
  },
  {
    kicker: '8.4', title: "罗马和平", sub: "道路、引水渠和拱门",
    body: `
      <p class="lede">从奥古斯都到皇帝马可·奥勒留去世，约 ${span(...M.ENG.pax)}，帝国享有大约 200 年的和平与秩序，称为<b>罗马和平</b>（Pax Romana，“罗马的和平”）。贸易增长，一套法律和一种货币把帝国维系在一起。</p>
      <ul class="rules">
        <li><b>道路</b>：约 ${k(M.ENG.roads)} 千米的主干道分层铺成，把帝国连在一起，运送军队、商人和消息。</li>
        <li><b>引水渠</b>：石砌的水槽和桥靠重力把水从泉水和河流向下引到城市。${M.ENG.aqueducts}为罗马城供水。</li>
        <li><b>拱门</b>能承受重载：楔形的石块互相挤压，被顶上的<b>拱心石</b>锁住，如图所示。罗马人用坚固的罗马<b>混凝土</b>，靠拱、拱顶和穹顶建造了巨大的建筑。</li>
        <li><b>斗兽场</b>在 ${yr(M.ENG.colosseum)} 年开放，可容纳约 ${k(M.ENG.crowd)} 人。<b>万神殿</b>的混凝土穹顶直径约 ${M.ENG.pantheon} 米，至今仍屹立。</li>
      </ul>
      <p>罗马的语言<b>拉丁语</b>发展成了意大利语、西班牙语、法语、葡萄牙语和罗马尼亚语，并给英语带来了数以千计的单词。</p>`,
    cam: { target: [ST.eng - 1.5, 1.6, 0.8], az: 0, el: 22, dist: 46 }, lit: 'keystone', look: { hannibal: 0, paul: 0, emp: 0 }, scene: 'eng',
    fig: "拱门、引水渠和道路",
  },
  {
    kicker: '8.5', title: "基督教的兴起", sub: "从犹地亚到整个帝国",
    body: `
      <p class="lede">基督教始于拿撒勒的<b>耶稣</b>，他是罗马犹地亚行省的一位犹太教师。他教导人们要爱上帝、爱邻人，并要宽恕。约 ${yr(M.FAITH.jesus[1])} 年，罗马总督把他钉死在十字架上。他的追随者相信他从死里复活，并且是弥赛亚，也就是基督。</p>
      <ul class="rules">
        <li>使徒<b>保罗</b>约在 ${span(...M.PAUL.years)} 年走遍东部帝国，建立教会并给教会写信，后来作为囚犯被带到罗马。罗马的道路和和平使这样的旅行成为可能。</li>
        <li>因为基督徒不肯崇拜罗马的神或皇帝，一些皇帝迫害他们，从 ${yr(M.FAITH.nero)} 年的尼禄开始。</li>
        <li>皇帝<b>君士坦丁</b>成为基督徒。他的<b>米兰敕令</b>（${yr(M.FAITH.milan)} 年）允许基督徒自由礼拜。${yr(M.FAITH.official)} 年，基督教成为帝国的官方宗教。</li>
      </ul>
      <p>教会仿照帝国的方式组织自己，罗马主教（后来称为<b>教皇</b>）是西部教会的领袖。</p>`,
    cam: { target: camAt('map', 25, 37.5), az: 0, el: 62, dist: 42 }, lit: 'paul', look: { hannibal: 0, paul: 1, emp: 0 }, scene: 'paul',
    fig: "保罗的旅程",
  },
  {
    kicker: '8.6', title: "罗马的陷落与拜占庭", sub: "西部灭亡；东部延续",
    body: `
      <p class="lede">公元 ${M.ENG.pax[1]} 年之后，帝国衰弱了。在一次危机（${span(...M.FALL.crisis)}）中，大约 50 年里有超过 20 位皇帝在位，其中大多数被杀。</p>
      <ul class="rules">
        <li><b>内部</b>：物价上涨、赋税沉重、官员腐败，而且帝国太大，无法防守。</li>
        <li><b>外部</b>：哥特人和汪达尔人等日耳曼民族，在来自亚洲的匈人的驱赶下，越过了边境。</li>
      </ul>
      <p>君士坦丁建造了新的首都<b>君士坦丁堡</b>，于 ${yr(M.FALL.constantinople)} 年落成。${yr(M.FALL.split)} 年，帝国永久分裂为西、东两部分。西哥特人在 ${yr(M.FALL.sacks[0])} 年洗劫了罗马，汪达尔人在 ${yr(M.FALL.sacks[1])} 年洗劫了罗马。${yr(M.FALL.end)} 年，一位日耳曼将军废黜了最后一位西罗马皇帝：历史学家常把这称为<b>罗马的陷落</b>。</p>
      <p>东罗马帝国，后来称为<b>拜占庭帝国</b>，又延续了近 1,000 年，直到公元 ${M.FALL.last} 年。它的皇帝<b>查士丁尼</b>（${span(...M.FALL.justinian)} 在位）夺回了意大利和北非，建造了圣索菲亚大教堂，并让人把罗马的法律汇编成<b>《查士丁尼法典》</b>，它是今天欧洲许多地方法律的基础。</p>`,
    cam: { target: camAt('fall', 18, 40), az: 0, el: 62, dist: 64 }, lit: 'east', look: { hannibal: 0, paul: 0, emp: 0 }, scene: 'fall',
    fig: "西部与东部",
  },
];

export const PLATES = {
  mapland: { text: "地中海世界，意大利在中央。", facts: () => [] },
  rome: { text: "罗马统治的土地，随着年代推移不断扩大。", facts: s => { const y = M.growYear(s.c); return [['year', yr(y)], ["罗马是", M.eraOf(y) === 'kings' ? "由国王统治" : `a ${M.eraOf(y).toLowerCase()}`]]; } },
  hannibal: { text: "汉尼拔从西班牙出发，翻越阿尔卑斯山，进入意大利的行军路线。", facts: () => [["出发", yr(M.HANNIBAL.from)], ["坎尼", yr(-216)]] },
  paul: { text: "保罗的旅程，以及他作为囚犯前往罗马的航程。", facts: () => [['journeys', `about ${span(...M.PAUL.years)}`]] },
  places: { text: "本页中的城市和战场。", facts: () => [] },
  consuls: { text: "两位执政官，每年选举产生，领导政府和军队。每人都可以否决对方。", facts: () => [['consuls', `${M.GOV.consuls}`], ['term', `${M.GOV.term} year`]] },
  senate: { text: "元老院：约 300 名终身任职的成员，为执政官出谋划策并掌管开支。", facts: () => [['members', `about ${M.SENATE}`]] },
  people: { text: "公民：贵族和平民，在公民大会上投票。", facts: () => [] },
  tribunes: { text: "保民官，由平民选出以保护他们，有否决权。", facts: () => [['from', yr(M.TRIBUNES)]] },
  tables: { text: "十二铜表法：罗马第一部成文法，立在广场上让所有人看到。", facts: s => [['written', `about ${yr(M.TABLES)}`], ["所示的一块铜表", `12 人中 ${M.TABLET(s.c) + 1} 人`]] },
  emperor: { text: "皇帝：从奥古斯都起，一个人掌握了真正的权力。", facts: () => [["奥古斯都", span(...M.GOV.augustus)]] },
  arch: { text: "拱门：楔形石块互相挤压，把重量向下传到桥墩上。", facts: s => [['now', M.archStep(s.c)]] },
  keystone: { text: "最后装在顶上的拱心石把拱锁住，所以没有木架它也能撑住。", facts: () => [] },
  frame: { text: "在拱心石装上之前，一个木架托着石块。", facts: () => [] },
  aqueduct: { text: "引水渠：拱门托着一条通向城市、略向下倾斜的水槽。", facts: () => [["通往罗马的引水渠", `${M.ENG.aqueducts}`]] },
  water: { text: "水只靠重力流动，一路向下。", facts: () => [] },
  road: { text: "一条分层的罗马道路：夯实的泥土、大石块、碎石和石灰，顶上是铺路石。", facts: () => [["主干道", `约${k(M.ENG.roads)}公里`]] },
  fallland: { text: "帝国分裂，自公元 395 年起。", facts: () => [] },
  west: { text: "西罗马帝国，在公元 400 年代被日耳曼民族攻占。", facts: s => { const y = M.fallYear(s.c); return [['year', yr(y)], ['latest', M.fallEvent(y)]]; } },
  east: { text: "东罗马帝国，即拜占庭帝国，以君士坦丁堡为首都。", facts: s => { const y = M.fallYear(s.c); return [['year', yr(y)], ["延续到", `${M.FALL.last} CE`]]; } },
  capitals: { text: "罗马，以及东部的新首都君士坦丁堡。", facts: () => [["君士坦丁堡落成", yr(M.FALL.constantinople)]] },
};
