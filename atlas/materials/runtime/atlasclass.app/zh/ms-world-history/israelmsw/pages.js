// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js. Religious tradition is told as tradition ("according to
// the Hebrew Bible"); dates are historians' and marked "about" where they are approximate.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const yr = M.yr;
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const L0 = { abe: 0, king: 0, exile: 0 };

export const PAGES = [
  {
    kicker: "第 4 章", title: "古以色列与犹太教", sub: "希伯来人与对唯一神的信仰",
    body: `
      <p class="lede">在埃及和美索不达米亚两大河谷之间，沿地中海有一条狭长的土地。古代人们称它为${red("迦南")}。</p>
      <p>那里住着一个小民族，<b>希伯来人</b>，后来被称为<b>以色列人</b>，再后来称为<b>犹太人</b>。他们的王国从来都不大，强大的帝国一次又一次地征服他们。但他们的宗教，<b>犹太教</b>，也就是对唯一神的敬拜，已经延续了约 3,000 年。它影响了另外两大世界宗教，基督教和伊斯兰教。</p>
      <p>我们知道的许多内容来自<b>希伯来圣经</b>，也就是犹太教的圣书。这一章按《圣经》的讲述来讲它的故事，按历史学家和考古学家推定的年代来讲历史。</p>`,
    cam: { target: camAt('map', 38, 32), az: 0, el: 62, dist: 62 }, lit: 'canaan', look: L0, scene: 'map',
    fig: "迦南，位于两个河谷之间",
  },
  {
    kicker: '4.1', title: "亚伯拉罕和希伯来人", sub: "一次旅程和一个应许",
    body: `
      <p class="lede">根据希伯来圣经，希伯来人的故事从<b>亚伯拉罕</b>开始，他是美索不达米亚乌尔城的一个牧人。</p>
      <ul class="rules">
        <li>《创世记》说，神告诉亚伯拉罕离开家乡，前往一片新的土地，${red("迦南")}。亚伯拉罕带着家人和羊群上路，先向北到哈兰，再向南走。</li>
        <li>神与亚伯拉罕立了<b>约</b>，也就是一个有约束力的应许：如果他和他的后代忠于神，神就会把这片土地赐给他们，使他们成为一个伟大的民族。</li>
        <li>亚伯拉罕的孙子雅各也叫<b>以色列</b>。《圣经》说，他的十二个儿子成了以色列十二支派的祖先。</li>
      </ul>
      <p>在《圣经》以外没有发现任何关于亚伯拉罕的记录，所以历史学家无法确定他的年代；传统认为他生活在约 4,000 年前。已知最早提到名叫“以色列”的民族的，是一块埃及石碑，即梅内普塔石碑，约在 ${yr(M.STELE)}。</p>`,
    cam: { target: camAt('map', 40.5, 33.5), az: 0, el: 62, dist: 50 }, lit: 'abraham', look: { ...L0, abe: 1 }, scene: 'map',
    fig: "亚伯拉罕的旅程，按《创世记》所讲述的",
  },
  {
    kicker: '4.2', title: "摩西和十诫", sub: "出埃及",
    body: `
      <p class="lede">希伯来圣经说，在一次饥荒时，雅各一家搬到了埃及。后来以色列人在那里成了奴隶。</p>
      <ul class="rules">
        <li>《出埃及记》讲述了神如何拣选<b>摩西</b>带领他们离开埃及。这次通往自由的旅程叫作<b>出埃及</b>。犹太人每年春天在<b>逾越节</b>纪念它。</li>
        <li>《圣经》说，在路上的西奈山，神把<b>十诫</b>刻在两块石板上交给了摩西。以色列人在旷野漂泊了 40 年，才到达迦南。</li>
      </ul>
      <p>图中显示的是十诫的简写。前几条是关于对神的责任；其余的是关于怎样对待别人。（犹太教和基督教的传统编号略有不同。）考古学家没有找到出埃及的直接证据，历史学家对这个故事有多少是真实发生的也有争论，但它是犹太信仰的核心。</p>`,
    cam: { target: [ST.tab, 2.2, 0], az: 0, el: 12, dist: 21 }, lit: 'law', look: L0, scene: 'tab',
    fig: "两块石板",
  },
  {
    kicker: '4.3', title: "唯一的神和律法书（托拉）", sub: "犹太教的信仰",
    body: `
      <p class="lede">大多数古代民族敬拜许多神。以色列人却只敬拜一位神。相信唯一的神叫作<b>一神教</b>。</p>
      <ul class="rules">
        <li>犹太人相信神是全能的，无处不在，并且关心人们的行为。神是看不见的，所以犹太教禁止制造偶像。</li>
        <li><b>托拉</b>，即摩西五经，包含犹太教的律法和早期历史。它的各卷是${M.BOOKS.join(', ')}。它用手抄写在卷轴上，在<b>犹太会堂</b>（祈祷和学习的场所）里大声朗读。</li>
        <li>托拉是希伯来圣经，即<b>《塔纳赫》</b>（Tanakh）三个部分中的第一部分。</li>
      </ul>
      ${rows(['part', "包含的内容"], M.TANAKH)}
      <p>犹太教教导<b>公义</b>和<b>正直</b>：公平待人，帮助穷人和外乡人，并在第七天<b>安息日</b>休息。以赛亚和耶利米等先知警告那些违反这些律法的统治者。</p>`,
    cam: { target: [ST.scroll + 1, 1.6, 0], az: 0, el: 14, dist: 27 }, lit: 'book', look: L0, scene: 'scroll',
    fig: "一卷律法书（托拉）卷轴",
  },
  {
    kicker: '4.4', title: "以色列王国和犹大王国", sub: "大卫、所罗门，以及一分为二的王国",
    body: `
      <p class="lede">《圣经》说，十二个支派请求立一位王来联合起来对付敌人。第一位是扫罗。接下来的<b>大卫</b>，约在 ${yr(M.DAVID)}，把<b>耶路撒冷</b>定为首都。</p>
      <ul class="rules">
        <li>大卫的儿子<b>所罗门</b>以智慧闻名，约在 ${yr(M.SOLOMON)} 在耶路撒冷建造了第一座宏伟的<b>圣殿</b>，这是以色列人敬拜的中心。</li>
        <li>所罗门去世后，约在 ${yr(M.SPLIT)}，王国一分为二：北边是${blue("以色列")}，首都在撒马利亚；南边是${red("犹大")}，首都是耶路撒冷。“犹太人”这个名字就来自犹大。</li>
        <li>约在 ${yr(M.ASSYRIA)}，亚述帝国征服了以色列，把许多人掳走。他们被记作“十个失落的支派”。</li>
      </ul>
      <p>历史学家和考古学家至今仍在争论大卫和所罗门的王国到底有多大、多富有。它们的年代主要来自《圣经》，并与埃及、亚述和巴比伦的记录对照核实过。</p>`,
    cam: { target: camAt('map', 36.2, 32), az: 0, el: 62, dist: 36 }, lit: 'judah', look: { ...L0, king: 1 }, scene: 'king',
    fig: "一个王国变成两个",
  },
  {
    kicker: '4.5', title: "流亡与回归", sub: "巴比伦与第二圣殿",
    body: `
      <p class="lede">犹大比以色列多延续了一个多世纪。后来巴比伦人来了。</p>
      <ul class="rules">
        <li>${yr(M.EXILE.fall)}，巴比伦国王尼布甲尼撒二世摧毁了耶路撒冷和圣殿，把数千名犹大人掳到巴比伦。这就是<b>巴比伦之囚</b>。</li>
        <li>远离家乡，也没有圣殿，流亡者通过聚在一起祈祷、研读律法和守安息日来保持信仰。犹太教成了一种可以在任何地方实践的宗教。</li>
        <li>${yr(M.EXILE.cyrus)}，波斯国王<b>居鲁士大帝</b>征服了巴比伦，让流亡者回家。许多人回去了，并建造了<b>第二圣殿</b>，约在 ${yr(M.EXILE.temple2)} 建成。</li>
      </ul>
      <p>并不是每个人都回去了。许多犹太人留在巴比伦，那里有一个大的社群，在接下来的 2,500 年里一直在那里生活。</p>`,
    cam: { target: camAt('map', 40, 33.5), az: 0, el: 62, dist: 50 }, lit: 'exile', look: { ...L0, exile: 1 }, scene: 'exile',
    fig: "前往巴比伦，又返回",
  },
  {
    kicker: '4.6', title: "大流散", sub: "远离家乡的犹太社群",
    body: `
      <p class="lede">到罗马时代，犹太人生活在地中海沿岸和东方的各个城市里。生活在故土以外的犹太人叫作<b>大流散</b>（diaspora）的犹太人，这是一个希腊词，意思是“分散”。</p>
      <ul class="rules">
        <li>犹地亚被罗马统治。公元 66 年，犹太人起义。公元 ${M.TEMPLE_FALL} 年，罗马人攻占耶路撒冷，摧毁了第二圣殿。圣殿从此再也没有重建。</li>
        <li>又一次起义失败后（公元 ${M.BAR_KOKHBA[0]}–${M.BAR_KOKHBA[1]} 年），罗马人禁止犹太人进入耶路撒冷，更多的犹太人离开了这片土地。</li>
        <li>没有了圣殿，犹太人的生活以犹太会堂、家庭和<b>拉比</b>（研究犹太律法的学者）的教导为中心。他们的讨论被记录在<b>《塔木德》</b>中。</li>
      </ul>
      <p>无论住在哪里，犹太社群都保持着自己的信仰、律法和祈祷用的希伯来语，延续了近 2,000 年。</p>`,
    cam: { target: camAt('dias', 24, 37), az: 0, el: 62, dist: 80 }, lit: 'diaspora', look: L0, scene: 'dias',
    fig: "大流散",
  },
  {
    kicker: '4.7', title: "犹太教的影响", sub: "对基督教、伊斯兰教和世界的影响",
    body: `
      <p class="lede">犹太教是崇拜亚伯拉罕之唯一神的三大宗教中最古老的。另外两个宗教是从它发展出来的。</p>
      ${rows(['faith', 'began', "与犹太教的联系"], M.FAITHS.map(f => [f.name, f.name === 'Judaism' ? "3,000 多年前" : `about ${yr(f.from)}`, f.what]))}
      <ul class="rules">
        <li><b>基督教</b>起源于犹太人当中。耶稣是一位犹太教师，他最早的追随者是犹太人。基督徒把希伯来圣经保留为自己《圣经》中的<b>《旧约》</b>。</li>
        <li><b>伊斯兰教</b>教导说，亚伯拉罕、摩西和其他希伯来先知是唯一神的使者，《古兰经》讲述了他们的许多故事。</li>
        <li>希伯来圣经中的一些思想，比如每个人都有价值、法律对国王也适用，以及每周有一个休息日，影响了世界上许多地方的法律和信仰。</li>
      </ul>`,
    cam: { target: [ST.roots, 0, -1.8], az: 0, el: 40, dist: 46 }, lit: 'judaism', look: L0, scene: 'roots',
    fig: "同一个根上的三种信仰",
  },
];

export const PLATES = {
  land: { text: "西南亚和埃及：西边是尼罗河，东边是底格里斯河和幼发拉底河，中间是阿拉伯沙漠。", facts: () => [] },
  rivers: { text: "尼罗河，以及幼发拉底河和底格里斯河：最早文明的河谷，位于迦南两侧。", facts: () => [] },
  canaan: { text: "迦南：约旦河和地中海之间的土地，处在埃及和美索不达米亚的十字路口。", facts: () => [] },
  kingdom: { text: "按《圣经》描述的扫罗、大卫和所罗门统一的王国（轮廓经过简化）。", facts: () => [["《大卫》", `about ${yr(M.DAVID)}`], ["第一圣殿", `about ${yr(M.SOLOMON)}`]] },
  israel: { text: "分裂之后，位于北方的以色列王国。", facts: s => [['capital', "撒马利亚"], ['now', M.kingStage(M.kingYear(s.c))], ["被亚述攻陷", `about ${yr(M.ASSYRIA)}`]] },
  judah: { text: "位于南方的犹大王国，有耶路撒冷和圣殿。", facts: s => [['capital', "耶路撒冷"], ['year', `about ${yr(Math.round(M.kingYear(s.c) / 10) * 10)}`], ["被巴比伦攻陷", yr(M.EXILE.fall)]] },
  abraham: { text: "亚伯拉罕从乌尔到迦南的旅程，按《创世记》所讲述的。历史学家在《圣经》之外没有任何相关记录。", facts: () => [['from', "乌尔，位于美索不达米亚"], ["途经", "哈兰"], ['to', "迦南"]] },
  exile: { text: "流亡之路：从耶路撒冷出发，沿新月沃地绕过沙漠，到达巴比伦。", facts: s => { const y = M.exYear(s.c); return [['year', `about ${yr(Math.round(y))}`], ['now', M.exStage(y)]]; } },
  places: { text: "故事和历史中的地方。", facts: () => [["乌尔", "据《创世记》，是亚伯拉罕的家乡城市"], ["耶路撒冷", "大卫和犹大的首都"], ["撒马利亚", "以色列的首都"], ["巴比伦", "流亡者被带到的地方"], ["尼尼微", "亚述的首都"]] },
  sinai: { text: "西奈山，《圣经》说摩西在这里领受了诫命。它具体在哪里，并不能确定。", facts: () => [] },
  tablets: { text: "刻在两块石板上的十诫。", facts: () => M.TEN.map((t, i) => [`${i + 1}`, t]) },
  law: { text: "正在诵读的诫命。", facts: s => [['number', `${M.tabStep(s.c) + 1} of ${M.TEN.length}`], ['commandment', M.TEN[M.tabStep(s.c)]]] },
  scroll: { text: "律法书（托拉）卷轴：摩西五经，用希伯来文手写在羊皮纸上。", facts: () => M.BOOKS.map((b, i) => [`book ${i + 1}`, b]) },
  book: { text: "卷轴翻开的那一卷书。", facts: s => [['book', M.BOOKS[M.bookAt(s.c)]]] },
  tanakh: { text: "希伯来圣经，《塔纳赫》（Tanakh）：它的名字由三个部分的首字母组成。", facts: () => M.TANAKH },
  diasland: { text: "罗马统治下的地中海世界。", facts: () => [] },
  jerusalem: { text: "耶路撒冷，第二圣殿一直矗立在这里，直到被罗马人摧毁。", facts: () => [["圣殿被毁", `${M.TEMPLE_FALL} CE`], ["起义被镇压", `${M.BAR_KOKHBA[1]} CE`]] },
  diaspora: { text: "大流散（diaspora）：生活在故土以外的犹太人，这是一个希腊词，意思是“分散”。", facts: () => [] },
  communities: { text: "罗马时代及其后的一些犹太社群。", facts: () => M.COMMUNITIES.map(([n]) => [n, '']) },
  timeline: { text: "崇拜亚伯拉罕之唯一神的三种信仰，放在同一条时间线上。", facts: s => [['year', yr(Math.round(M.rootsYear(s.c) / 10) * 10)]] },
  judaism: { text: "犹太教：三者中最古老的。", facts: () => [['begins', "3,000 多年前"]] },
  daughters: { text: "基督教和伊斯兰教都是从犹太教对唯一神的信仰发展出来的。", facts: () => M.FAITHS.slice(1).map(f => [f.name, `约始于${yr(f.from)}年`]) },
};
