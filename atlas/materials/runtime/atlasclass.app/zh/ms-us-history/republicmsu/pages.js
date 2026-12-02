// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, NP, AP } from './world.js';

const k = n => n.toLocaleString('en-US');
const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const MAPCAM = { target: NP(-98, 39), az: 0, el: 58, dist: 78 };

export const PAGES = [
  {
    kicker: "第 6 章", title: "早期共和国", sub: '1789–1825',
    body: `
      <p class="lede">宪法只是纸上的一个方案。最早的几位总统必须让它运转起来,在这个过程中,他们让国家的面积扩大了一倍。</p>
      <p>图中红色的土地是 1803 年的<b>路易斯安那购地</b>;黑线是刘易斯和克拉克去太平洋的路线。</p>
      <table class="data"><tr><th>总统</th><th>任期</th><th>政党</th></tr>${M.PRESIDENTS.map(([n, a, b, p]) => row(n, `${a}–${b}`, p)).join('')}</table>`,
    cam: MAPCAM, lit: 'purchase', look: {}, scene: 'lp',
    fig: "路易斯安那购地和刘易斯与克拉克",
  },
  {
    kicker: '6.1', title: "华盛顿树立先例", sub: '1789–1797',
    body: `
      <p class="lede">乔治·华盛顿在 ${M.INAUG.date} 于 ${M.INAUG.city} 宣誓就职。他做的每一件事都树立了一个<b>先例</b>,给以后的总统做榜样。</p>
      <ul class="rules">
        <li><b>内阁。</b>宪法里没有提到内阁。华盛顿选了几位部门首长来给他出主意:${M.CABINET.map(([j, w]) => `${w} (${j})`).join(', ')}。</li>
        <li><b>执行法律。</b>${M.WHISKEY},宾夕法尼亚西部的农民反抗一项威士忌酒税。华盛顿率领民兵平息了<b>威士忌酒叛乱</b>,表明新政府能够执行它的法律,而在《条例》之下的旧政府做不到。</li>
        <li><b>两个任期。</b>他做了两届总统就卸任。此后每位总统都遵循他的榜样,直到富兰克林·罗斯福;第 22 条修正案(1951 年)把它定成了法律。</li>
      </ul>
      <p>在他的<b>《告别演说》</b>(${M.FAREWELL})中,华盛顿告诫美国人要警惕激烈的政党之争,也要警惕和外国结成永久同盟。</p>`,
    cam: { target: [ST.pres - 5, 1.6, 0.8], az: 0, el: 18, dist: 40 }, lit: 'cabinet', look: {}, scene: 'pres',
    fig: "华盛顿和他的内阁",
  },
  {
    kicker: '6.2', title: "汉密尔顿、杰斐逊和最早的政党", sub: "对国家的两种设想",
    body: `
      <p class="lede">华盛顿的警告来得太晚了:他自己的内阁已经分裂成最早的政党。</p>
      <table class="data"><tr><th></th><th>联邦党</th><th>民主共和党</th></tr>
        ${row('leader', "亚历山大·汉密尔顿", "托马斯·杰斐逊")}
        ${row("联邦政府", 'strong', "有限;给各州更多权力")}
        ${row("对宪法的解读", "<b>宽松</b>:国会可以做“necessary and proper”(必要且适当)的事", "<b>严格</b>:只做宪法明确允许的事")}
        ${row("经济", "贸易、银行和制造业", "农民和土地")}
        ${row("支持最强的地方", "新英格兰和城市", "南部和西部")}</table>
      <p>汉密尔顿的计划是让国家政府偿还各州的战争债务,并建立<b>国家银行</b>(${M.BANK})。杰斐逊认为宪法没有授予国会设立银行的权力。</p>
      <p>在 1800 年的选举中,杰斐逊击败了联邦党人总统约翰·亚当斯,权力和平地从一个政党转到了另一个政党。杰斐逊把它称为“1800 年革命”。石板显示每位总统所属的政党:蓝色是联邦党,红色是民主共和党。</p>`,
    cam: { target: [ST.pres, 1.6, 0.4], az: 0, el: 16, dist: 56 }, lit: 'republicans', look: {}, scene: 'pres',
    fig: "前五位总统,按政党分",
  },
  {
    kicker: '6.3', title: "Marbury v. Madison", sub: `司法审查,${M.MARBURY.date.split(', ')[1]}`,
    body: `
      <p class="lede">1803 年,最高法院提出了一项权力:可以推翻和宪法相冲突的法律。</p>
      <p>威廉·马伯里在任期最后几天被亚当斯总统任命为治安法官,但他的任命状始终没有送到。他请求最高法院命令杰斐逊的国务卿詹姆斯·麦迪逊把它送来。</p>
      <p>首席大法官<b>约翰·马歇尔</b>裁定,马伯里应当得到他的任命状,但是${M.MARBURY.act}里让他直接把案子交给最高法院的那一部分,超出了宪法允许的范围。所以法律的那一部分无效。马歇尔写道:</p>
      <blockquote>“${M.SAY}”</blockquote>
      <p>这项权力叫<b>司法审查</b>,它让法院成为平等的一个部门,能够制约国会和总统。图里用天平来表示:宪法比任何与它冲突的法律都重。</p>`,
    cam: { target: [ST.court, 2.4, 0], az: 0, el: 10, dist: 30 }, lit: 'constitution', look: {}, scene: 'court',
    fig: "司法审查",
  },
  {
    kicker: '6.4', title: "路易斯安那购地", sub: "以及刘易斯和克拉克,1803–1806 年",
    body: `
      <p class="lede">1803 年,美国从法国手里买下了路易斯安那,国土面积几乎翻了一倍。</p>
      <p>杰斐逊本来只想买下新奥尔良,西部的农民把粮食沿密西西比河运到这个港口。但是法国统治者拿破仑需要钱在欧洲打仗,就提出把整个路易斯安那卖给美国。条约在 ${M.LP.date} 签订:约 ${k(M.LP.sqmi)} 平方英里,价格 $${k(M.LP.cost)},平均每平方英里约 $${Math.round(M.perSqMi())},也就是每英亩约 ${Math.round(100 * M.perAcre())} 美分。</p>
      <p>杰斐逊主张严格地解读宪法,而宪法里没有提到买地。他还是买了,认为这个机会太好,不能错过。</p>
      <p>他派<b>梅里韦瑟·刘易斯</b>和<b>威廉·克拉克</b>去探索这片土地。他们的探险队在 ${M.LC.left} 出发,沿密苏里河而上,在肖肖尼族女子<b>萨卡加维娅</b>(她担任翻译)的帮助下翻越落基山脉,并在 ${M.LC.pacific} 到达太平洋。他们在 ${M.LC.back} 返回,带回了地图、动植物笔记,以及对生活在那里的各个民族的了解。</p>`,
    cam: MAPCAM, lit: 'lewisclark', look: {}, scene: 'lp',
    fig: "刘易斯和克拉克的路线",
  },
  {
    kicker: '6.5', title: "1812 年战争", sub: '1812–1815',
    body: `
      <p class="lede">美国在 ${M.WAR.declared} 再次对英国开战。</p>
      <p><b>原因。</b>英国在和法国打仗,它拦截美国船只,抓走数千名美国水手为英国海军服役(<b>强征水手</b>)。在西部,移民责怪英国给印第安人各民族提供武器;肖尼人首领<b>特库姆塞</b>正在联合各民族抵抗美国扩张。国会里的“战争鹰派”还希望夺取加拿大。</p>
      <p><b>战争过程。</b>美国对加拿大的进攻失败了。美国人在伊利湖和泰晤士河战役中获胜,特库姆塞在泰晤士河战役中阵亡。${M.WAR.burned},英军烧毁了华盛顿特区,包括白宫。但是麦克亨利堡在巴尔的摩守住了,这激励弗朗西斯·斯科特·基写下《星条旗》。</p>
      <p><b>结果。</b>《根特条约》(${M.WAR.ghent})没有改变任何边界。消息传来之前,安德鲁·杰克逊赢得了新奥尔良战役(${M.WAR.orleans})。美国人对自己的国家产生了新的自豪感,密西西比河以东的印第安人各民族则失去了英国这个盟友。</p>
      <p>红色图钉是美国的胜仗,蓝色是英国的。</p>`,
    cam: { target: NP(-82, 38), az: 0, el: 58, dist: 52 }, lit: 'war1812', look: { war: 1 }, scene: 'lp',
    fig: "1812 年战争",
  },
  {
    kicker: '6.6', title: "门罗主义", sub: M.MONROE.date,
    body: `
      <p class="lede">战后,美国人觉得非常团结,以至于詹姆斯·门罗总统的那些年被称为“和睦时期”。联邦党渐渐消失了。</p>
      <p>与此同时,西班牙在拉丁美洲的大多数殖民地已经赢得独立。门罗担心欧洲列强会想把它们夺回去。他在 ${M.MONROE.date} 给国会的咨文中宣布:</p>
      <blockquote>“${M.DOCTRINE}.”</blockquote>
      <p>作为交换,美国也不会插手欧洲的战争。这个<b>门罗主义</b>指导了美国此后一个世纪的外交政策。起初,美国还没有强大到足以执行它的海军;英国海军也希望拉丁美洲向贸易开放,是它来执行的。</p>`,
    cam: { target: AP(-45, 18), az: 0, el: 58, dist: 84 }, lit: 'usa1823', look: {}, scene: 'doc',
    fig: "1823 年的美洲和欧洲",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  washington: { text: "乔治·华盛顿,总统,1789–1797 年。他不属于任何政党。", facts: () => [['inaugurated', M.INAUG.date]] },
  federalists: { text: "联邦党:强大的国家政府,宽松地解读宪法,重视贸易和制造业。", facts: () => [['leader', "亚历山大·汉密尔顿"], ['president', "约翰·亚当斯,1797–1801 年"]] },
  republicans: { text: "民主共和党:有限的国家政府,严格地解读宪法,代表农民。", facts: () => [['leader', "托马斯·杰斐逊"]] },
  cabinet: { text: "华盛顿的第一届内阁:给总统出主意的各部门首长。", facts: () => M.CABINET.map(([j, w]) => [j, w]) },
  scales: { text: "正义的天平:法律和宪法冲突时,宪法获胜。", facts: () => [['case', "Marbury v. Madison"], ['decided', M.MARBURY.date]] },
  constitution: { text: "宪法,最高的法律。", facts: () => [["首席大法官", M.MARBURY.chief]] },
  law: { text: `${M.MARBURY.act}第 13 节,最高法院认为它超出了宪法的范围。`, facts: s => [['status', M.struck(s.c) > 0.5 ? 'void' : 'challenged']] },
  na: { text: "北美洲,做成纸质浮雕。", facts: () => [] },
  us1803: { text: "1803 年的美国,从大西洋到密西西比河。", facts: () => [] },
  purchase: { text: "路易斯安那购地:1803 年从法国买下。", facts: () => [['area', `约 ${k(M.LP.sqmi)} 平方英里`], ['price', `$${k(M.LP.cost)}`], ["每英亩", `约 ${Math.round(100 * M.perAcre())}¢`]] },
  lewisclark: { text: "刘易斯和克拉克的路线,从圣路易斯附近到太平洋。", facts: s => [['now', M.trekStep(s.c)]] },
  war1812: { text: "1812 年战争的各次战役。", facts: () => [['declared', M.WAR.declared], ['peace', M.WAR.ghent]] },
  atl: { text: "1823 年的大西洋世界。", facts: () => [] },
  newnations: { text: "拉丁美洲的新国家,脱离了西班牙和葡萄牙而独立,海地则脱离了法国。", facts: () => [] },
  usa1823: { text: "美国,它警告欧洲不要在美洲建立新的殖民地。", facts: () => [["给国会的咨文", M.MONROE.date]] },
  europe: { text: "欧洲列强。这项主义警告它们不要在美洲建立新的殖民地。", facts: () => [] },
};
