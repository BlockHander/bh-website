// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const k = M.k, yr = M.yr, span = M.span;
const B = Object.fromEntries(M.BATTLES.map(b => [b.key, b]));

export const PAGES = [
  {
    kicker: "第 7 章", title: "古希腊", sub: "城邦、民主和伟大的思想",
    body: `
      <p class="lede">古希腊从来不是一个国家。它由数百个独立的小城邦组成，这些城邦有共同的语言、神、故事和奥林匹克运动会，彼此之间也常常打仗。</p>
      <p>大约在公元前 800 年到前 300 年之间，这些小城市产生了世界至今仍在使用的思想：<b>民主</b>、写历史、戏剧、哲学，以及新的科学、艺术和建筑。</p>
      <p>图中用<span style="color:var(--red)">红色</span>显示希腊世界：希腊本土、爱琴海的岛屿和小亚细亚（今天的土耳其）的海岸，还有载着移民前往新殖民地的船只。</p>`,
    cam: { target: camAt('sea', 19.5, 38.8), az: 0, el: 62, dist: 58 }, lit: 'greeks', look: { war: 0 }, scene: 'sea',
    fig: "希腊世界",
  },
  {
    kicker: '7.1', title: "山、海和城邦", sub: "为什么希腊是许多城市，而不是一个",
    body: `
      <p class="lede">希腊是一片多石山、短河流、平坦农田很少，还有数百个岛屿的土地。山和海把各个群体隔开，所以每个群体都发展成自己的<b>城邦</b>（polis）。</p>
      <ul class="rules">
        <li>一个城邦包括一座城市和它周围的农田，有自己的政府、法律和军队。城邦的中心是一座高处设防的山丘，叫<b>卫城</b>，还有一处集市和集会的地方，叫<b>广场</b>（agora）。</li>
        <li>由于好农田很少，希腊人转向大海，捕鱼，并贩卖橄榄油、葡萄酒和陶器。</li>
        <li>城邦人口太拥挤时，就会派移民到地中海和黑海沿岸建立<b>殖民地</b>，比如叙拉古（约${yr(M.COLONIES[0].y)}）和拜占庭（约${yr(M.COLONIES[3].y)}）。</li>
      </ul>
      <p>更早的民族也曾在这里生活：克里特岛上的<b>米诺斯人</b>（约${span(...M.EARLY.minoan)}）和大陆上好战的<b>迈锡尼人</b>（约${span(...M.EARLY.mycenae)}）。后来的希腊人讲述他们那个时代的故事，比如荷马的<i>《伊利亚特》</i>中的特洛伊战争。按照传统，第一届奥林匹克运动会在${yr(M.OLYMPICS)}举行。</p>`,
    cam: { target: camAt('sea', 18, 39), az: 0, el: 62, dist: 56 }, lit: 'colonies', look: { war: 0 }, scene: 'sea',
    fig: "城邦和殖民地",
  },
  {
    kicker: '7.2', title: "雅典", sub: "第一个民主制度",
    body: `
      <p class="lede">早期的希腊城邦先由国王统治，后来由少数富有的家族统治。${yr(M.ATHENS.cleisthenes)}，雅典的一位领袖<b>克利斯提尼</b>把权力交给了公民。这就是<b>民主</b>（“人民的统治”）的开端。</p>
      <ul class="rules">
        <li>这是<b>直接民主</b>：公民在<b>公民大会</b>上亲自对法律投票，大会每年在一座叫普尼克斯的小山上召开约 ${M.ATHENS.meetings} 次。任何公民都可以发言。</li>
        <li>由 <b>${M.ATHENS.council} 人组成的议事会</b>从 ${M.ATHENS.tribes} 个部落中每年抽签选出，负责准备公民大会的议程。由数百名公民组成的陪审团审理案件。</li>
        <li>每年一次，如果至少投出 ${k(M.ATHENS.quorum)} 张票，公民大会可以对一位危险的领袖实行<b>陶片放逐</b>，把他赶走十年。</li>
      </ul>
      <p>但只有父母是雅典人的自由成年男子（${yr(M.ATHENS.citizenLaw)} 年以后，要求父母双方都是雅典人）才是公民。女人、奴隶和住在雅典的外邦人加起来占了人口的大多数，他们不能投票。图中，<span style="color:var(--red)">红色</span>的公民在投票；他们身后的人不能投票。</p>`,
    cam: { target: [ST.polis - 5.5, 0.4, 0.4], az: 0, el: 34, dist: 24 }, lit: 'hands', look: { war: 0 }, scene: 'athens',
    fig: "公民大会投票",
  },
  {
    kicker: '7.3', title: "斯巴达", sub: "为战争而建的城邦",
    body: `
      <p class="lede">斯巴达位于希腊南部，它把自己打造成希腊最强的军队，并把整个生活方式都围绕军队建立起来。</p>
      <ul class="rules">
        <li>斯巴达由 <b>${M.SPARTA.kings} 位国王</b>统治，他们率领军队；还有一个由 ${M.SPARTA.elders} 位年满 ${M.SPARTA.elderAge} 岁的<b>长老组成的长老会</b>；以及每年选出的 <b>${M.SPARTA.ephors} 位监察官</b>，负责日常事务。斯巴达男子组成的大会批准或否决长老会的计划。</li>
        <li>男孩到 ${M.SPARTA.school} 岁就离开家去接受军事训练。他们过着艰苦的生活，吃得很少，以此变得坚强而服从。男人一生中大部分时间都在军队服役。</li>
        <li>斯巴达的女子被要求身体健康、强壮。她们可以拥有土地，比雅典的女子自由。</li>
        <li>干活的是<b>希洛人</b>，他们是为斯巴达耕种土地的奴隶。他们的人数远远多于斯巴达人，斯巴达人害怕他们造反。</li>
      </ul>
      <p>雅典重视贸易、艺术和辩论；斯巴达重视纪律、服从和战争。</p>`,
    cam: { target: [ST.polis + 5.5, 0.4, 0], az: 0, el: 34, dist: 24 }, lit: 'kings', look: { war: 0 }, scene: 'sparta',
    fig: "国王、长老、士兵和希洛人",
  },
  {
    kicker: '7.4', title: "与波斯的战争，以及彼此之间的战争", sub: `${span(B.marathon.y, M.WAR.pelop[1])}`,
    body: `
      <p class="lede"><b>波斯帝国</b>是当时最大的帝国，统治着小亚细亚的希腊城邦。这些城邦在雅典的帮助下反叛时，波斯入侵了希腊。</p>
      <ul class="rules">
        <li><b>马拉松</b>，${yr(B.marathon.y)}：大流士国王的军队在雅典附近登陆，人数较少的雅典人打败了它。传说有一位跑者把消息送回了雅典。</li>
        <li><b>温泉关</b>，${yr(B.thermopylae.y)}：大流士的儿子薛西斯率领一支庞大的军队入侵。在一处狭窄的隘口，约 300 名斯巴达人和他们的盟友挡住了它好几天，最后全部战死。</li>
        <li><b>萨拉米斯</b>，${yr(B.salamis.y)}：雅典海军围困并击沉了波斯的大部分舰队。一年后，在普拉提亚，希腊人在陆地上获胜，波斯放弃了进攻。</li>
      </ul>
      <p>此后，雅典领导了一个城邦联盟，即<b>提洛同盟</b>（${yr(M.WAR.league)}），并因此变得富有而强大。斯巴达和它的盟友害怕雅典，${yr(M.WAR.pelop[0])}，<b>伯罗奔尼撒战争</b>爆发。战争一直持续到 ${yr(M.WAR.pelop[1])}，以斯巴达获胜告终。这场漫长的战争使希腊城邦变得衰弱。</p>`,
    cam: { target: camAt('sea', 25, 39), az: 0, el: 62, dist: 38 }, lit: 'battles', look: { war: 1 }, scene: 'war',
    fig: "波斯战争",
  },
  {
    kicker: '7.5', title: "黄金时代", sub: "伯里克利、帕特农神庙和哲学家",
    body: `
      <p class="lede">波斯战争之后的那些年，在领袖<b>伯里克利</b>（他约从 ${span(...M.PARTH.pericles)} 起领导雅典）的带领下，雅典迎来了黄金时代。</p>
      <ul class="rules">
        <li>雅典重建了神庙。供奉雅典娜的<b>帕特农神庙</b>建于 ${span(...M.PARTH.built)}，每个短边有 ${M.PARTH.cols} 根柱子，每个长边有 ${M.PARTH.side} 根，如图所示。</li>
        <li>作家们为戏剧创造了<b>悲剧</b>和<b>喜剧</b>。希罗多德写了最早的历史著作之一，记述波斯战争；希波克拉底则教导说，疾病有自然的原因，而不是诅咒。</li>
      </ul>
      <p>希腊的<b>哲学家</b>（“爱智慧的人”）用理性来探问人应当怎样生活：</p>
      <table class="data">
        <tr><th>人物</th><th>生活年代</th><th>以什么闻名</th></tr>
        ${M.TEACHERS.slice(0, 3).map(([n, l, w]) => `<tr><td>${n}</td><td>${l}</td><td>${w}</td></tr>`).join('')}
      </table>
      <p>${yr(-399)}，苏格拉底受审并被判处死刑。他的学生柏拉图记下了他的思想，而柏拉图的学生亚里士多德又教导了马其顿的一位年轻王子：亚历山大。</p>`,
    cam: { target: [ST.golden + 1, 0.8, 0], az: -16, el: 28, dist: 40 }, lit: 'newcol', look: { war: 0 }, scene: 'golden',
    fig: "帕特农神庙拔地而起",
  },
  {
    kicker: '7.6', title: "亚历山大大帝", sub: "希腊文化向东传播",
    body: `
      <p class="lede">希腊以北是<b>马其顿</b>王国。它的国王腓力二世在 ${yr(M.ALEX.chaeronea)} 的喀罗尼亚战役中征服了衰弱的希腊城邦。</p>
      <p>他的儿子<b>亚历山大</b>20 岁成为国王，在位 ${span(...M.ALEX.reign)}。${yr(M.MARCH[0][3])}，他入侵波斯帝国。经过约十年的战争，他征服了从埃及到印度边缘的全部土地，从未打过败仗。他疲惫的士兵拒绝再往前走，他于 ${yr(M.ALEX.reign[1])} 在巴比伦去世，终年 ${M.ALEX.age} 岁。</p>
      <p>他的将军们把帝国分成了几个王国，但希腊文化传遍了这些地方。这种希腊、波斯、埃及和印度风格的融合，叫作<b>希腊化</b>文化。它最伟大的城市是埃及的<b>亚历山大城</b>，那里有一座巨大的图书馆，欧几里得就在这里写下了他的几何学著作。</p>`,
    cam: { target: camAt('alex', 48, 32), az: 0, el: 62, dist: 62 }, lit: 'march', look: { war: 0 }, scene: 'alex',
    fig: "亚历山大的远征",
  },
];

export const PLATES = {
  sealand: { text: "地中海东部：山、岛屿和海。", facts: () => [] },
  greeks: { text: "希腊的土地：大陆、爱琴海诸岛和小亚细亚海岸。", facts: () => [['city-states', "数百个，各自独立"]] },
  persia: { text: "波斯帝国，从小亚细亚和埃及一直统治到印度。", facts: () => [["入侵希腊的国王", "大流士一世、薛西斯"]] },
  poleis: { text: "几个主要的城邦。", facts: () => M.POLEIS.map(([n]) => [n, '']) },
  colonies: { text: "希腊殖民地：由老城邦的移民建立的新城市。", facts: () => M.COLONIES.map(c => [c.name, `始于 ${c.from}，约 ${yr(c.y)}`]) },
  armies: { text: "波斯的入侵：公元前 490 年大流士走海路，公元前 480 年薛西斯水陆并进。", facts: () => [] },
  battles: { text: "波斯战争中的几场大战役。", facts: () => M.BATTLES.map(b => [`${b.name}, ${yr(b.y)}`, b.win]) },
  voters: { text: "公民：父母是雅典人的自由成年男子。只有他们能在公民大会上投票。", facts: () => [["公民大会的会议", `每年约${M.ATHENS.meetings}箱`]] },
  speaker: { text: "任何公民都可以在讲台上向公民大会发言。", facts: () => [] },
  hands: { text: "公民大会用举手的方式表决；多数人说了算。", facts: s => { const v = M.voteCount(s.c); return v ? [['for', `${v.yes}`], ['against', `${v.no}`], ['result', v.yes > v.no ? 'passed' : 'failed']] : [['now', 'debate']]; } },
  nonvoters: { text: "女人、奴隶和外邦人：占了雅典人口的大多数，而他们都不能投票。", facts: () => [] },
  kings: { text: "斯巴达同时有两位国王，来自两个王室家族。他们率领军队。", facts: () => [['kings', `${M.SPARTA.kings}`]] },
  elders: { text: "长老会提出法律，并审判重大案件。", facts: () => [['members', `${M.SPARTA.elders} 位年满 ${M.SPARTA.elderAge} 岁的男子，加上国王`]] },
  ephors: { text: "监察官每年选出，负责日常事务，甚至可以审判国王。", facts: () => [['ephors', `${M.SPARTA.ephors}`]] },
  soldiers: { text: "斯巴达的重装步兵，他们是以紧密的方阵作战的步兵。", facts: () => [["开始训练的年龄", `${M.SPARTA.school}`]] },
  helots: { text: "希洛人：为斯巴达生产粮食的奴隶农民，人数远远多于斯巴达人。", facts: () => [] },
  parthenon: { text: "帕特农神庙，雅典娜的神庙，位于雅典卫城。", facts: s => [['built', span(...M.PARTH.built)], ["已立起的柱子（图）", `${M.colsUp(s.c)} of ${M.COLS}`]] },
  newcol: { text: "一根正在升起的柱子，由叠起来的大理石鼓形石块建成。", facts: s => [["已立起的柱子", `${M.colsUp(s.c)} of ${M.COLS}`]] },
  roof: { text: "檐壁、山墙和屋顶，在雕刻家菲狄亚斯的主持下刻上了神和英雄。", facts: () => [] },
  teachers: { text: "一条师生链：每一位都教了下一位。", facts: () => M.TEACHERS.map(([n, l]) => [n, l]) },
  alexland: { text: "从希腊到印度的土地。", facts: () => [] },
  persempire: { text: "被亚历山大征服之前的波斯帝国。", facts: () => [] },
  empire: { text: "亚历山大的帝国，随着他的进军不断扩大。", facts: s => { const st = M.stopAt(M.marchU(s.c)); return [['reached', st[0]], ['year', yr(st[3])]]; } },
  march: { text: "亚历山大的远征，从马其顿到印度，再回到巴比伦。", facts: () => [['reign', span(...M.ALEX.reign)], ["去世时的年龄", `${M.ALEX.age}`]] },
  alexcities: { text: "沿途的城市。亚历山大建立了许多叫亚历山大城的城市。", facts: () => [] },
};
