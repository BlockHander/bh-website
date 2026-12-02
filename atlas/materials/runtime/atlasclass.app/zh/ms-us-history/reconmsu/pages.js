// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, NP } from './world.js';

const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const AMC = { target: [ST.amend, 2.4, 0], az: 0, el: 12, dist: 40 };
const MAP = { target: NP(-89, 33), az: 0, el: 58, dist: 64 };
const [A13, A14, A15] = M.AMENDS;

export const PAGES = [
  {
    kicker: "第 10 章", title: "重建", sub: '1865–1877',
    body: `
      <p class="lede">战争结束后,国家必须回答一些难题。南方各州怎样回到联邦?对四百万曾被奴役的人来说,自由意味着什么?</p>
      <p>从 1865 年到 1877 年的这些年叫做<b>重建时期</b>。它最大的成果是宪法的三条修正案,也就是图里的三块石板:</p>
      <table class="data"><tr><th>修正案</th><th>批准时间</th><th>内容</th></tr>${M.AMENDS.map(([n, , r, w]) => row(n, r, w)).join('')}</table>
      <p>它最大的失败是:到 1877 年,这些承诺大多数在南方已经不再被执行。</p>`,
    cam: AMC, lit: 'a14', look: {}, scene: 'amend',
    fig: "重建时期的修正案",
  },
  {
    kicker: '10.1', title: "第十三修正案", sub: "奴隶制的终结,1865 年",
    body: `
      <p class="lede">《解放奴隶宣言》是一项战时措施,并不包括边境州。要永远结束奴隶制,就必须把它写进宪法。</p>
      <p>国会在 ${A13[1]} 通过了第十三修正案,它在 ${A13[2]} 获得批准:</p>
      <blockquote>“${A13[4]}”</blockquote>
      <p>约四百万人现在自由了。许多人出发去寻找被卖走的亲人,依法结婚,建立教会,并寻求土地和教育。</p>`,
    cam: AMC, lit: 'a13', look: { f13: 1 }, scene: 'amend',
    fig: "第 13 修正案",
  },
  {
    kicker: '10.2', title: "重建的两个方案", sub: "总统对抗国会",
    body: `
      <p class="lede">林肯想让南方快一点、温和一点地回来。他被刺杀后,总统<b>安德鲁·约翰逊</b>是南方人,采取了一个宽大的方案。</p>
      <p>南方各州选出了许多前邦联的领导人,还通过了<b>《黑人法典》</b>,这些法律限制被解放的人在哪里居住和工作,并迫使许多人回到种植园。</p>
      <p>国会里的<b>激进共和党人</b>,比如撒迪厄斯·史蒂文斯,想惩罚叛乱的领导人,并保护被解放的人的权利。国会已经设立了<b>被解放奴隶管理局</b>(${M.BUREAU}),它提供食物和医疗,还开办学校。${M.ACTS},国会通过了《重建法案》:南方被分成 ${M.DISTRICTS} 个军事区,每个州都必须给予黑人男子选举权,并批准第十四修正案,才能回到国会。</p>
      <p>约翰逊和国会对抗时,众议院在 ${M.IMPEACH.year} <b>弹劾</b>了他。参议院的表决结果是 ${M.IMPEACH.guilty} 比 ${M.IMPEACH.notGuilty},比罢免他所需的 ${M.twoThirds(M.IMPEACH.guilty + M.IMPEACH.notGuilty)} 票少了一票。</p>
      <p>地图显示每个州被重新接纳进国会时升起,从 1866 年的田纳西到 1870 年的佐治亚。</p>`,
    cam: MAP, lit: 'readmitted', look: {}, scene: 'south',
    fig: "南方各州被重新接纳,1866–1870 年",
  },
  {
    kicker: '10.3', title: "第十四和第十五修正案", sub: "公民身份和选举权",
    body: `
      <p class="lede">又有两条修正案想让自由有保障。</p>
      <p><b>第十四修正案</b>(${A14[2]} 批准)推翻了德雷德·斯科特案的判决:</p>
      <blockquote>“${A14[4]}”</blockquote>
      <p>它还规定,任何州都不得剥夺任何人的“due process of law”(正当法律程序)或“${M.EQUAL}”。从取消学校种族隔离,到今天,这些话一直被用来保护美国人的权利。</p>
      <p><b>第十五修正案</b>(${A15[2]} 批准)保护选举权:</p>
      <blockquote>“${A15[4]}.”</blockquote>
      <p>它没有提到性别。妇女权利领袖,比如伊丽莎白·卡迪·斯坦顿和苏珊·B·安东尼,非常失望;妇女一直等到第 19 修正案(1920 年)才获得选举权。</p>`,
    cam: AMC, lit: 'a15', look: { f14: 1 }, scene: 'amend',
    fig: "第 14 和第 15 修正案",
  },
  {
    kicker: '10.4', title: "新的生活,和佃农制", sub: "自由,以及它的局限",
    body: `
      <p class="lede">南方的黑人第一次能投票、担任公职。数以百计的黑人进入州议会,${M.REVELS.date},来自 ${M.REVELS.state} 的<b>海勒姆·雷维尔斯</b>成为美国第一位黑人联邦参议员。</p>
      <p>被解放的人建起学校和教会;霍华德大学和菲斯克大学这样的学院创办了。但大多数人没有土地。国会始终没有给他们许多人盼望的农场,于是许多人成了<b>佃农</b>:他们耕种地主的土地,用一部分收成来付租。</p>
      <p>图里用的是一个虚构的例子。一户人家种出 ${M.SHARE.bales} 包棉花。地主拿走一半,也就是 ${M.ownerBales()} 包。这家人欠商店相当于 ${M.SHARE.store} 包棉花的钱,是赊账买的食物和用品。他们自己只留下 ${M.kept()} 包,不够改善生活,所以明年又得借钱。许多家庭年复一年陷在债务里。</p>`,
    cam: { target: [ST.share, 1.2, 0], az: 0, el: 26, dist: 40 }, lit: 'family', look: {}, scene: 'share',
    fig: "一个佃农的一年(虚构的例子)",
  },
  {
    kicker: '10.5', title: "重建时期的结束", sub: `1877 年和以后`,
    body: `
      <p class="lede">反对重建的南方白人常常用暴力来对抗它。</p>
      <p><b>三K党</b>这样的团体恐吓黑人选民和他们的白人盟友。国会通过了反对三K党的法律,但时间一长,北方人失去了兴趣,1873 年又开始了经济萧条,反对重建的民主党人一个州一个州地夺回了政权。看各州一个个变暗。</p>
      <p>${M.END.election} 年的总统选举有争议。在<b>${M.END.compromise} 年妥协</b>中,民主党人让共和党人拉瑟福德·B·海斯当总统,联邦军队从南方撤出。重建结束了。</p>
      <p>南方各州随后通过了<b>吉姆·克劳法</b>,把黑人和白人隔离开,还用人头税、识字测试和暴力不让黑人男子投票。1896 年,在 Plessy v. Ferguson 一案中,最高法院允许“separate but equal”(隔离但平等)的设施。第十四和第十五修正案的承诺,直到 1950 年代和 1960 年代的民权运动,才在南方得到执行。</p>`,
    cam: MAP, lit: 'redeemed', look: { end: 1 }, scene: 'south',
    fig: "重建一州一州地结束",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const am = ([n, p, r, w]) => [`a${n}`, { text: `第 ${n} 条修正案:${w}。`, facts: () => [["国会已通过", p], ['ratified', r]] }];
export const PLATES = {
  ...Object.fromEntries(M.AMENDS.map(am)),
  land: { text: "前邦联各州。", facts: s => [['year', `${Math.floor(M.reYear(s.c))}`]] },
  readmitted: { text: "被重新接纳进国会的州。", facts: s => [["到目前为止", `${M.readmitted(M.reYear(s.c))} of ${M.STATES.length}`]] },
  redeemed: { text: "反对重建的民主党人已夺回控制权的州。", facts: s => [["到目前为止", `${M.redeemed(M.reYear(s.c))} of ${M.STATES.length}`]] },
  owner: { text: "地主的份额:一半收成。", facts: () => [['bales', `${M.ownerBales()}`]] },
  store: { text: "商店的份额:一年里赊账买的食物和用品。", facts: () => [['bales', `${M.SHARE.store}`]] },
  family: { text: "这家人留下的部分。", facts: () => [['bales', `${M.kept()} of ${M.SHARE.bales}`]] },
  crop: { text: "一年的棉花收成,是个虚构的例子。", facts: () => [['bales', `${M.SHARE.bales}`]] },
};
