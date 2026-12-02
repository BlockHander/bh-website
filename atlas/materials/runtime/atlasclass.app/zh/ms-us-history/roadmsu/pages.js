// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, NP } from './world.js';

const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const yr = y => Math.floor(y);
const acts = kind => M.ACTS.filter(r => r[2] === kind);

export const PAGES = [
  {
    kicker: "第 2 章", title: "通往革命之路", sub: '1754–1775',
    body: `
      <p class="lede">1763 年，大多数殖民地居民为自己是英国人而自豪。十二年后，殖民地民兵却向英国士兵开了枪。</p>
      <p>发生了什么变化？英国打赢了一场漫长的战争，为了偿还战费，议会开始直接向殖民地征税。殖民地居民回答说，只有他们自己选出的议会才有权向他们征税。</p>
      <p>时间线显示了这个规律。前面每个红色方块是英国的一项法令，大多是议会的法律；后面每个蓝色方块是殖民地的一次回应。法令，回应，更强硬的法令，更强硬的回应：从 ${M.TL.y0} 到 ${yr(M.ACTS.at(-1)[0])}，一步步走向了战争。</p>`,
    cam: { target: [ST.acts, 1.4, 0.4], az: 0, el: 22, dist: 66 }, lit: 'timeline', look: {}, scene: 'acts',
    fig: "法令与回应,1763–1775",
  },
  {
    kicker: '2.1', title: "法印战争", sub: `${M.WAR.y0}–${M.WAR.y1}`,
    body: `
      <p class="lede">英国和法国都声称俄亥俄河谷是自己的。两国为它而战，最后演变成一场世界大战。</p>
      <p>${M.WAR.y0}，弗吉尼亚的一位年轻军官<b>乔治·华盛顿</b>在俄亥俄附近与法军交战，被迫在尼塞西蒂堡投降。殖民地居民把随后的战争称为<b>法印战争</b>，因为法国人是与许多美洲印第安人部族并肩作战的。</p>
      <p>同一年，本杰明·富兰克林提出了<b>奥尔巴尼联盟计划</b>，打算设立一个委员会，把各殖民地联合起来共同防御。各殖民地议会都拒绝了：每个殖民地都想保住自己的权力。</p>
      <p>早期失利之后，英国派来更多军队，投入更多资金。英军攻占了杜肯堡（1758 年）、魁北克（1759 年）和蒙特利尔（1760 年）。在《<b>巴黎条约</b>》（${M.WAR.paris}）中，法国把加拿大和密西西比河以东的土地让给英国；法国此前已把河西的路易斯安那交给西班牙。看这幅地图：蓝色的新法兰西变成了红色。</p>
      <p><b>影响。</b>英国赢得了一个帝国，但国债几乎翻了一番，从约 ${M.DEBT.before} 百万英镑增加到约 ${M.DEBT.after} 百万英镑。议会认为，殖民地居民应该出一份力，分担自己的防务费用。</p>`,
    cam: { target: NP(-84, 40), az: 0, el: 58, dist: 80 }, lit: 'britain', look: {}, scene: 'na',
    fig: "北美,1754 年和 1763 年",
  },
  {
    kicker: '2.2', title: "1763 年公告", sub: "沿山脉划出的一条线",
    body: `
      <p class="lede">法国退出后，美洲印第安人部族再也没有可以借来制衡英国的欧洲盟友了。</p>
      <p>1763 年，渥太华部族的首领<b>庞蒂亚克</b>率领五大湖地区的各部族攻击英国要塞。为了维持和平，避免再打一场耗费巨大的战争，国王乔治三世发布了《<b>1763 年公告</b>》：殖民地居民不得到阿巴拉契亚山脉以西定居（黑线）。</p>
      <p>同一条线，从不同的角度看，意义不同：</p>
      <ul class="rules">
        <li>对原住民部族来说，它在一段时间内保护了他们的一部分家园。</li>
        <li>对英国政府来说，它是维持边疆和平的一个省钱办法。</li>
        <li>对殖民地居民，尤其是投机买地的人和曾为俄亥俄河谷而战的农民来说，它夺走了他们赢得的战利品。许多人不理会它，照样向西迁移。</li>
      </ul>`,
    cam: { target: NP(-82, 38), az: 0, el: 60, dist: 60 }, lit: 'proc', look: { proc: 1 }, scene: 'na',
    fig: "1763 年的《皇家公告》分界线",
  },
  {
    kicker: '2.3', title: "无代表，不纳税", sub: "《印花税法》和《汤森法》",
    body: `
      <p class="lede">殖民地居民说，议会无权向他们征税，因为他们没有选举任何议会议员。</p>
      <p>《<b>印花税法</b>》（1765 年）向印刷品征税：报纸、执照、法律文件，连扑克牌也要交。殖民地居民纷纷抗议。${M.STAMP.congress} 个殖民地的代表在<b>《印花税法》大会</b>上聚首，这是各殖民地第一次联合起来反对英国的法律。商人们同意<b>抵制</b>英货，拒绝购买英国商品。自由之子吓得卖印花的人纷纷辞职。</p>
      <p>议会在 1766 年废除了《印花税法》，但同时通过《<b>宣示法</b>》，声明自己有权“在任何情况下”为殖民地立法。1767 年，《<b>汤森法</b>》对玻璃、铅、颜料、纸和茶叶征税。抵制运动再次兴起，<b>自由之女</b>自己纺布，称为土布，不再购买英国布料。</p>
      <table class="data"><tr><th>年份</th><th>英国的法令</th></tr>${acts('act').map(r => row(yr(r[0]), r[1])).join('')}</table>`,
    cam: { target: [ST.acts - 4.5, 1.2, 0.4], az: 0, el: 22, dist: 40 }, lit: 'acts', look: {}, scene: 'acts',
    fig: "英国的法令",
  },
  {
    kicker: '2.4', title: "波士顿惨案与茶党事件", sub: "1770 年和 1773 年",
    body: `
      <p class="lede">1768 年，英国军队被派到波士顿维持秩序。紧张的气氛不断升级。</p>
      <p>${M.MASSACRE.date}，一群人在国王街向士兵投掷雪球，还大声辱骂。士兵开了枪，${M.MASSACRE.killed} 名殖民地居民被打死，其中有克里斯普斯·阿塔克斯，他是一名非洲裔和原住民血统的水手。保罗·里维尔刻的“波士顿惨案”版画，使愤怒传遍各殖民地。然而，爱国者一方的律师约翰·亚当斯却在法庭上为士兵辩护，因为他相信每个人都应得到公平的审判。</p>
      <p>1773 年，《<b>茶税法</b>》允许东印度公司在殖民地低价卖茶，但税仍包含在内。殖民地居民认为，这是想骗他们承认议会有权征税。${M.TEA.date} 夜里，一些人扮成莫霍克印第安人，登上停在波士顿的三艘船，把 ${M.TEA.chests} 箱茶叶倒进海港：这就是<b>波士顿倾茶事件</b>。</p>`,
    cam: { target: [ST.tea, 1.2, 0.4], az: 16, el: 26, dist: 58 }, lit: 'chests', look: {}, scene: 'tea',
    fig: "波士顿港，1773 年 12 月 16 日",
  },
  {
    kicker: '2.5', title: "《不可容忍法令》", sub: "英国惩罚波士顿，各殖民地团结起来",
    body: `
      <p class="lede">议会用严厉的法律回应倾茶事件，殖民地居民称它们为<b>《不可容忍法令》</b>（1774 年）。</p>
      <ul class="rules">
        <li>波士顿港被关闭，直到赔偿茶叶损失为止。</li>
        <li>马萨诸塞失去了大部分自治权；市镇会议受到限制。</li>
        <li>英国士兵可以住进殖民地居民的空置房屋。</li>
      </ul>
      <p>这些法令本想孤立波士顿，结果其他殖民地反而给它送去粮食和支持。<b>通讯委员会</b>，也就是各殖民地之间互相通信的团体，把消息传了出去。</p>
      <p>${M.FCC.year} 年 9 月，13 个殖民地中的 ${M.FCC.colonies} 个（除佐治亚以外）的代表在费城召开会议，称为<b>第一届大陆会议</b>。他们向国王请愿，同意抵制英货，并敦促殖民地居民训练民兵。</p>
      <table class="data"><tr><th>年份</th><th>殖民地居民的回应</th></tr>${acts('answer').map(r => row(yr(r[0]), r[1])).join('')}</table>`,
    cam: { target: [ST.acts + 4.5, 1.6, -0.2], az: 0, el: 22, dist: 40 }, lit: 'answers', look: {}, scene: 'acts',
    fig: "殖民地居民的回应",
  },
  {
    kicker: '2.6', title: "列克星敦和康科德", sub: M.ROAD.date,
    body: `
      <p class="lede">英国士兵从波士顿出发，要去康科德没收民兵的武器，战争就这样开始了。</p>
      <p>1775 年 4 月 18 日夜里，保罗·里维尔和威廉·道斯策马飞奔，提醒各镇英国正规军来了。${M.ROAD.date} 黎明，英军正规军在列克星敦草地上遇到了民兵。枪声响起，八名民兵被打死。在康科德的北桥，民兵开火还击，英军掉头退回波士顿。一路上，周围各镇的民兵躲在树后和墙后向他们射击。</p>
      <p>几十年后，诗人拉尔夫·沃尔多·爱默生把康科德的第一枪称为“响彻世界的枪声”。</p>
      <p>${M.ROAD.second}，<b>第二届大陆会议</b>召开。会议任命乔治·华盛顿为新组建的大陆军总司令。${M.ROAD.bunker}，在邦克山战役中，殖民地居民表明他们能够抵挡英国正规军。各殖民地已处于战争状态，不过大多数人仍希望与国王和解。</p>`,
    cam: { target: [ST.road, 0.4, 0.6], az: 0, el: 34, dist: 54 }, lit: 'regulars', look: {}, scene: 'road',
    fig: "通往康科德之路，1775 年 4 月 19 日",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  na: { text: "纸质浮雕北美地图：战争前后，各方宣称拥有的土地。", facts: s => [['year', `${yr(M.warYear(s.c))}`]] },
  britain: { text: "英属北美：十三个殖民地、新斯科舍和哈德逊湾；战后，加拿大和直到密西西比河的土地。", facts: () => [["战前的国债", `约 ${M.DEBT.before} 百万英镑`], ["战后的国债", `约 ${M.DEBT.after} 百万英镑`]] },
  france: { text: "新法兰西和路易斯安那：定居者很少，要塞和贸易站很多，原住民盟友也很多。", facts: () => [['lost', `它所有的大陆领土，${M.WAR.paris}`]] },
  spain: { text: "西属美洲。1763 年西班牙把佛罗里达输给了英国，却得到了密西西比河以西的路易斯安那。", facts: () => [] },
  proc: { text: "1763 年公告线，沿阿巴拉契亚山脊划定：这条线以西不准殖民地居民定居。", facts: () => [["颁布者", "国王乔治三世"], ['year', `${M.WAR.proclamation}`]] },
  battles: { text: "法印战争中的战役，从华盛顿投降到蒙特利尔陷落。", facts: () => [] },
  timeline: { text: "1763 年到 1776 年的时间线，每一格是一年。", facts: s => [['year', `${yr(M.tlYear(s.c))}`], ['latest', M.lastAct(s.c)?.[1] ?? '']] },
  acts: { text: "英国的法令：伦敦为殖民地制定的法律和措施，以及驻在波士顿的英军。", facts: s => [["到目前为止", `${M.count(s.c, 'act')} of ${acts('act').length}`]] },
  answers: { text: "殖民地居民的回应：请愿、抵制、会议和民众行动。", facts: s => [["到目前为止", `${M.count(s.c, 'answer')} of ${acts('answer').length}`]] },
  harbor: { text: "波士顿的格里芬码头，三艘运茶船停靠在这里。", facts: () => [['date', M.TEA.date]] },
  ships: { text: `运茶船：${M.TEA.ships.join(', the ')}。`, facts: () => [['ships', `${M.TEA.ships.length}`]] },
  chests: { text: "东印度公司的茶叶箱，被砸开后倒进海港。", facts: s => [["目前已倒掉", `${M.dumped(s.c)}`], ["总共", `${M.TEA.chests}`]] },
  road: { text: "从波士顿向西通往列克星敦和康科德的道路。", facts: s => [['now', M.roadStep(s.c)]] },
  towns: { text: "马萨诸塞的波士顿、列克星敦和康科德。", facts: () => [] },
  regulars: { text: "英军正规军，奉命前去没收民兵在康科德的武器和火药。", facts: s => [['now', M.roadStep(s.c)]] },
  militia: { text: "民兵和“一分钟人”，来自各镇的公民士兵，一分钟内就能应召出发。", facts: () => [['date', M.ROAD.date]] },
};
