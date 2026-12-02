// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, NP } from './world.js';

const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const BAL = { target: [ST.balance, 3.2, 0], az: 0, el: 10, dist: 44 };
const MAP = { target: NP(-92, 37), az: 0, el: 58, dist: 70 };

export const PAGES = [
  {
    kicker: "第8章", title: "地区对立与奴隶制", sub: '1820–1861',
    body: `
      <p class="lede">到 1820 年代，北方和南方越来越疏远。<b>地区主义</b>是指忠于自己所在的地区，而不是整个国家。</p>
      <p>最深的分歧是奴隶制。每增加一个新州，都会引出同一个问题：它是自由州，还是蓄奴州？这幅图是一架天平：每有一个自由州，左盘就加一块蓝色方块；每有一个蓄奴州，右盘就加一块红色方块。在参议院里，每个州有两票，保持平衡就意味着任何一方都无法压倒另一方。</p>
      <p>这一章讲述把平衡维持了四十年的各次妥协，以及它们最终为什么失败。</p>`,
    cam: BAL, lit: 'scales', look: {}, scene: 'balance',
    fig: "自由州和蓄奴州，1789–1861 年",
  },
  {
    kicker: '8.1', title: "两种经济", sub: "北方有工厂，南方有棉花",
    body: `
      <p class="lede">北方和南方谋生的方式不同，这决定了双方各自希望政府怎么做。</p>
      <table class="data"><tr><th></th><th>北方</th><th>南方</th></tr>
        ${row('work', "农场、工厂、商店、贸易", "农场和种植园")}
        ${row('labor', "自由的工人，其中许多是移民", "到 1860 年有近 4 百万被奴役的人")}
        ${row("城市和铁路", 'many', 'few')}
        ${row("向国会要求什么", "用关税保护自己的工厂", "低关税；保护奴隶制")}</table>
      <p>${M.GIN}，伊莱·惠特尼的<b>轧棉机</b>使清除棉花籽变得很快。种棉花变得利润丰厚，种植园主向西迁到亚拉巴马、密西西比、路易斯安那和得克萨斯。奴隶制没有消亡，反而扩大了。条形图显示每次人口普查中被奴役的人口：从 ${M.ENSLAVED[0][0]} 年的约 ${M.ENSLAVED[0][1]} 百万，增加到 ${M.ENSLAVED.at(-1)[0]} 年的约 ${M.ENSLAVED.at(-1)[1]} 百万，是原来的 ${Math.floor(M.growth())} 倍多。成千上万的人被卖到新的棉花产区，与家人分离。</p>
      <p>被奴役的人奋起反抗：他们逃跑，故意放慢干活的速度，保住自己的家庭和信仰，有时还发动起义，比如 1831 年纳特·特纳在弗吉尼亚领导的起义。</p>`,
    cam: { target: [ST.census, 3.2, 0], az: 0, el: 12, dist: 40 }, lit: 'census', look: {}, scene: 'census',
    fig: "被奴役的人口，按人口普查",
  },
  {
    kicker: '8.2', title: "密苏里妥协", sub: `${M.MISSOURI.year}`,
    body: `
      <p class="lede">1819 年有 ${M.MISSOURI.before} 个自由州和 ${M.MISSOURI.before} 个蓄奴州。密苏里要求以蓄奴州的身份加入，这会打破平衡。</p>
      <p>肯塔基的亨利·克莱帮助达成了<b>密苏里妥协</b>（${M.MISSOURI.year}）：</p>
      <ul class="rules">
        <li>密苏里以蓄奴州身份加入。</li>
        <li>从马萨诸塞分出来的缅因以自由州身份加入，保持了平衡：${M.MISSOURI.before + 1} 对 ${M.MISSOURI.before + 1}。</li>
        <li>在路易斯安那购地的其余部分，北纬 36°30′ 以北禁止奴隶制。</li>
      </ul>
      <p>年迈的托马斯·杰斐逊称这场危机是“黑夜里的火警钟声”：他担心它预示着更深的分裂即将到来。</p>`,
    cam: BAL, lit: 'slave', look: {}, scene: 'balance',
    fig: "1820 年的平衡",
  },
  {
    kicker: '8.3', title: "1850 年妥协", sub: "加利福尼亚和《逃亡奴隶法》",
    body: `
      <p class="lede">从墨西哥夺得的土地让这个问题再次出现。1850 年，加利福尼亚要求以自由州的身份加入，这会使自由州达到 ${M.countBy(1850, 'F')} 个，蓄奴州是 ${M.countBy(1850, 'S')} 个。</p>
      <p>已经年老的克莱又提出一项交易，即<b>1850 年妥协</b>：</p>
      <table class="data"><tr><th>给北方的</th><th>给南方的</th></tr>
        ${row("加利福尼亚以自由州身份加入", "一部严厉的<b>《逃亡奴隶法》</b>")}
        ${row("华盛顿特区废除奴隶贸易", "新墨西哥和犹他领地自己决定是否实行奴隶制（<b>人民主权</b>）")}</table>
      <p>《逃亡奴隶法》要求北方人协助抓捕逃出奴役的人，还不允许被指控者由陪审团审判。这激怒了许多原本并不关心奴隶制的北方人。${M.C1850.tom}，哈丽雅特·比彻·斯托的小说《<i>汤姆叔叔的小屋</i>》向成千上万的读者展示了奴隶制的残酷。</p>`,
    cam: BAL, lit: 'free', look: {}, scene: 'balance',
    fig: "天平倾斜",
  },
  {
    kicker: '8.4', title: "流血的堪萨斯与德雷德·斯科特案", sub: '1854–1859',
    body: `
      <p class="lede">1850 年代，妥协走到了尽头。</p>
      <p><b>《堪萨斯—内布拉斯加法》</b>（${M.KN}）让堪萨斯和内布拉斯加的定居者投票决定是否实行奴隶制，废除了密苏里妥协线。支持奴隶制和反对奴隶制的定居者涌入堪萨斯，并发生了冲突，史称“流血的堪萨斯”。反对奴隶制扩张的北方人组成了<b>共和党</b>。</p>
      <p><b>德雷德·斯科特</b>是一名被奴役的男子，他因曾在自由领地居住而起诉要求获得自由。${M.DRED.date}，最高法院以 ${M.DRED.vote} 的投票作出对他不利的裁决：黑人不能成为公民，国会也不能禁止在领地内实行奴隶制。</p>
      <p>${M.DEBATES}，亚伯拉罕·林肯在伊利诺伊竞选参议员时警告说：“${M.HOUSE_DIVIDED}”他输给了斯蒂芬·道格拉斯，但这些辩论使他出了名。${M.BROWN}，废奴主义者<b>约翰·布朗</b>袭击了弗吉尼亚哈珀斯费里的联邦军火库，希望引发被奴役者的起义。他被处以绞刑；许多北方人称他为烈士，南方人则大为震惊。</p>`,
    cam: MAP, lit: 'kansas', look: { kansas: 1 }, scene: 'map',
    fig: "自由州和蓄奴州，以及堪萨斯",
  },
  {
    kicker: '8.5', title: "林肯当选与各州脱离联邦", sub: '1860–1861',
    body: `
      <p class="lede">${M.ELECTION}，共和党人亚伯拉罕·林肯当选总统。他没有得到南方的一张选举人票就获得了胜利。</p>
      <p>林肯承诺不会在奴隶制已存在的地方废除它，只是不让它扩散。许多南方白人认为，奴隶制和他们的生活方式无法继续下去。${M.SECEDE[0][1]}，南卡罗来纳<b>宣布脱离</b>联邦，声明自己已退出联邦。到 ${M.SECEDE[6][1]}，已有 ${M.seceded(M.SECEDE[6][2])} 个州宣布脱离。它们组成了<b>美利坚联盟国</b>，杰斐逊·戴维斯任总统。</p>
      <p>林肯说脱离是非法的：联邦不能被拆散。战争打响后，1861 年春天又有四个州离开。位于边界的四个蓄奴州，${M.BORDER.join(', ')}，留在了联邦内。看着脱离的各州按先后顺序升起。</p>`,
    cam: MAP, lit: 'confederacy', look: { secede: 1 }, scene: 'map',
    fig: "脱离联邦，1860 年 12 月至 1861 年 6 月",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  scales: { text: "自由州和蓄奴州之间的平衡。在参议院里，每个州有两票。", facts: s => { const y = M.balYear(s.c); return [['year', `${Math.floor(y)}`], ['free', `${M.countBy(y, 'F')}`], ['slave', `${M.countBy(y, 'S')}`]]; } },
  free: { text: "自由州：奴隶制被禁止或正在被废除的州。", facts: s => [['now', `${M.countBy(M.balYear(s.c), 'F')}`], ["1861 年", `${M.countBy(1862, 'F')}`]] },
  slave: { text: "蓄奴州：奴隶制合法的州。", facts: s => [['now', `${M.countBy(M.balYear(s.c), 'S')}`], ["1861 年", `${M.countBy(1862, 'S')}`]] },
  census: { text: "美国被奴役的人口，按每次人口普查（单位：百万，四舍五入）。", facts: () => M.ENSLAVED.map(([y, v]) => [`${y}`, `${v} million`]) },
  gin: { text: "伊莱·惠特尼的轧棉机（1793 年）使棉花和奴隶制的利润大增。", facts: () => [] },
  land: { text: "北美洲的纸质浮雕图。", facts: () => [] },
  freestates: { text: "1861 年的自由州。", facts: () => [] },
  slavestates: { text: "留在联邦内的蓄奴州：边界州。", facts: () => [["边境州", M.BORDER.join(', ')]] },
  kansas: { text: "堪萨斯，自由州和支持奴隶制的定居者曾在这里交战。1861 年 1 月，它以自由州身份加入联邦。", facts: () => [["开放者：", `《堪萨斯—内布拉斯加法》，${M.KN}`]] },
  confederacy: { text: "脱离联邦并组成联盟国的十一个州。", facts: s => [["目前已脱离", `${M.seceded(M.secYear(s.c))} of ${M.SECEDE.length}`], ['first', `南卡罗来纳，${M.SECEDE[0][1]}`]] },
  line: { text: "密苏里妥协线，北纬 36°30′，位于路易斯安那购地之内。", facts: () => [['drawn', `${M.MISSOURI.year}`], ['repealed', `${M.KN}`]] },
};
