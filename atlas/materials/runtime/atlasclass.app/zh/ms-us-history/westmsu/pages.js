// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, NP } from './world.js';

const k = n => n.toLocaleString('en-US');
const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const MAP = { target: NP(-97, 38), az: 0, el: 58, dist: 78 };

export const PAGES = [
  {
    kicker: "第 7 章", title: "西进扩张与改革", sub: '1820–1860',
    body: `
      <p class="lede">从 1783 年到 1853 年，美国的国土从大西洋一直扩展到了太平洋。</p>
      <p>看这幅地图：每一块新土地加入时先以红色升起，然后与其余部分一起变成蓝色。</p>
      <table class="data"><tr><th>年份</th><th>土地</th><th>方式</th></tr>${M.ACQ.map(([, n, y, h]) => row(y, n, h)).join('')}</table>
      <p>这样的扩张是有代价的：原住民部族被赶出自己的土地，还与墨西哥打了一场战争。与此同时，美国人修建了运河、工厂和铁路，改革者们则努力改变美国社会本身。</p>`,
    cam: MAP, lit: 'louisiana', look: {}, scene: 'grow',
    fig: "美国的扩张，1783–1853 年",
  },
  {
    kicker: '7.1', title: "杰克逊与印第安人迁移", sub: "血泪之路",
    body: `
      <p class="lede">1828 年当选的安德鲁·杰克逊是第一位来自西部的总统，是普通白人农民和工人心中的英雄。对美国东南部的印第安部族来说，他却是一场灾难。</p>
      <p>切罗基、克里克、乔克托、奇克索和塞米诺尔等部族拥有的土地，正是定居者和棉花种植园主想要的。切罗基人有自己的文字、报纸和宪法，他们求助于法院。在<b>伍斯特诉佐治亚州案</b>（${M.REMOVAL.worcester}）中，最高法院裁定佐治亚州的法律对切罗基部族无效。杰克逊没有执行这一裁决。</p>
      <p>《<b>印第安人迁移法</b>》（${M.REMOVAL.act}）允许总统用西部的土地交换这些部族的家园。${M.REMOVAL.trail}，士兵把大约 ${k(M.REMOVAL.removed)} 名切罗基人从家中赶进营地，再驱赶他们向西前往<b>印第安领地</b>，即今天的俄克拉何马。历史学家估计，约有 ${k(M.REMOVAL.died)} 人死于疾病、寒冷和饥饿。切罗基人称之为<b>血泪之路</b>。</p>`,
    cam: { target: NP(-89, 36), az: 0, el: 58, dist: 46 }, lit: 'trail', look: { trail: 1 }, scene: 'grow',
    fig: "血泪之路，1838–1839 年",
  },
  {
    kicker: '7.2', title: "天定命运", sub: "得克萨斯与俄勒冈",
    body: `
      <p class="lede">1845 年，报纸编辑约翰·奥沙利文写道，美国注定要扩展到整个大陆，这是“天定命运”。许多美国人相信了这一点。</p>
      <p><b>得克萨斯。</b>美国人迁入墨西哥的得克萨斯，许多人还带着被奴役的人。${M.WAR.alamo}，他们起来反叛；在阿拉莫失败之后，他们在圣哈辛托赢得了独立。得克萨斯共和国于 1845 年加入美国。</p>
      <p><b>俄勒冈。</b>成千上万个家庭沿着<b>俄勒冈小道</b>步行，坐篷车走约五个月，到西北部去种地。英国和美国曾共同占有俄勒冈地区；1846 年，两国在北纬 49 度线把它分开。</p>
      <p>对相信天定命运的人来说，它意味着传播民主。对墨西哥人和原住民部族来说，它意味着失去土地。</p>`,
    cam: MAP, lit: 'texas', look: { tx: 1, or: 1 }, scene: 'grow',
    fig: "得克萨斯（1845 年）和俄勒冈（1846 年）",
  },
  {
    kicker: '7.3', title: "对墨西哥的战争与黄金", sub: `${M.WAR.from}–${M.WAR.ca}`,
    body: `
      <p class="lede">墨西哥从未承认得克萨斯的独立，两国对它的边界也有分歧。</p>
      <p>${M.WAR.from}，在格兰德河沿岸交火之后，美国宣战。美军攻占了加利福尼亚和新墨西哥，并占领了墨西哥城。一些美国人，比如年轻的亚伯拉罕·林肯，反对这场战争，认为它不过是夺取土地的借口。</p>
      <p>在《<b>瓜达卢佩—伊达尔戈条约</b>》（${M.WAR.treaty}）中，墨西哥放弃了<b>墨西哥割让地</b>：加利福尼亚、内华达、犹他，以及另外四个州的一部分。美国付给墨西哥 ${M.WAR.paid} 百万美元。连同得克萨斯，墨西哥失去了约一半的国土。1853 年，美国又以 ${M.WAR.gadsden} 百万美元买下了亚利桑那南部和新墨西哥的一条狭长土地，称为<b>加兹登购地</b>。</p>
      <p>条约签订前几天，${M.WAR.gold}，加利福尼亚的萨特磨坊发现了黄金。在 1849 年的<b>淘金热</b>中，成千上万的人从世界各地涌来。${M.WAR.ca}，加利福尼亚成为一个州，也引出一个会撕裂国家的问题：新土地是否允许奴隶制？</p>`,
    cam: MAP, lit: 'cession', look: { mc: 1 }, scene: 'grow',
    fig: "墨西哥割让地与加兹登购地",
  },
  {
    kicker: '7.4', title: "运河、工厂和铁路", sub: "市场经济",
    body: `
      <p class="lede">运送货物和制造货物的新方式，改变了美国人的生活和工作。</p>
      <p><b>伊利运河</b>于 ${M.ERIE.opened} 通航。它横穿纽约州，从哈德逊河通到伊利湖，全长 ${M.ERIE.miles} 英里，通过 ${M.ERIE.locks} 座船闸爬升约 ${M.ERIE.rise} 英尺，每座约 ${M.perLock().toFixed(1)} 英尺。五大湖地区和纽约市之间的货运费用大幅下降，纽约成为全国最大的港口。图中显示了船闸如何工作：船驶入，闸门关闭，水注满闸室，船升到下一级水位。</p>
      <p><b>工厂。</b>在马萨诸塞的洛厄尔，纺织厂雇用来自农家的年轻女子，也就是“女工”，来操作纺纱和织布机器。在北方，越来越多的人靠工资生活。</p>
      <p><b>铁路</b>发展很快；到 1860 年，美国的铁路约有 ${k(M.RAIL.miles1860)} 英里，大部分在北方。</p>
      <p><b>移民</b>填补了新的工作岗位，其中许多是逃避 1840 年代末大饥荒的爱尔兰人，以及逃避艰难时世和失败革命的德国人。</p>`,
    cam: { target: [ST.canal, 2.0, 0.5], az: 0, el: 16, dist: 50 }, lit: 'boat', look: {}, scene: 'canal',
    fig: "伊利运河上的船闸",
  },
  {
    kicker: '7.5', title: "改革的时代", sub: "废奴、女权等",
    body: `
      <p class="lede">一场宗教复兴运动，即<b>第二次大觉醒</b>，教导人们可以改善自己和社会。许多美国人着手纠正他们认为不对的事情。</p>
      <table class="data"><tr><th>改革</th><th>领袖和目标</th></tr>${M.REFORMS.map(([a, b]) => row(a, b)).join('')}</table>
      <p><b>废奴主义者</b>要求终结奴隶制。${M.LIBERATOR}，威廉·劳埃德·加里森创办了他的报纸《<i>解放者</i>》。曾逃出奴役的弗雷德里克·道格拉斯成为最有力的演说家。哈丽雅特·塔布曼通过“地下铁路”带领被奴役的人走向自由。</p>
      <p>废奴运动中的女性发现，她们自己也没有权利。${M.SENECA.dates}，约 300 人在纽约的<b>塞内卡福尔斯</b>聚会。伊丽莎白·卡迪·斯坦顿仿照《独立宣言》写了一份《<b>情感宣言</b>》：</p>
      <blockquote>“${M.SENTIMENTS}.”</blockquote>
      <p>它要求给予女性各项权利，包括投票权。有 ${M.SIGNERS} 人签了名：${M.SENECA.women} 名女性和 ${M.SENECA.men} 名男性，其中包括弗雷德里克·道格拉斯。</p>`,
    cam: { target: [ST.seneca, 3.2, 0], az: 0, el: 8, dist: 44 }, lit: 'women', look: {}, scene: 'seneca',
    fig: "《情感宣言》，1848 年",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const acq = ([key, name, year, how]) => [key, { text: `${name} (${year}): ${how}.`, facts: () => [['added', `${year}`]] }];
export const PLATES = {
  land: { text: "纸质浮雕北美地图，按今天的州界绘制。", facts: s => [['year', `${Math.floor(M.growYear(s.c))}`]] },
  ...Object.fromEntries(M.ACQ.map(acq)),
  territory: { text: "印第安领地，即今天的俄克拉何马：被迁移的部族被送到这里。", facts: () => [] },
  trail: { text: "血泪之路：1838–1839 年，切罗基人被迫向西迁移。", facts: s => [['removed', `about ${k(M.REMOVAL.removed)}`], ['died', `about ${k(M.REMOVAL.died)}`], ['now', M.stepOfTrail(s.c)]] },
  canal: { text: "伊利运河，从哈德逊河到伊利湖。", facts: () => [['opened', M.ERIE.opened], ['length', `${M.ERIE.miles} miles`], ['locks', `${M.ERIE.locks}`], ['rise', `约 ${M.ERIE.rise} 英尺`]] },
  locks: { text: "船闸：两端都有闸门的水室。灌水可以把船抬高，放水则把船降低。", facts: () => [["每座船闸的升高量", `约 ${M.perLock().toFixed(1)} 英尺`]] },
  boat: { text: "运河船，由骡子或马在纤道上拉着走。", facts: s => [['lock', `已画出 ${M.STEPS_DRAWN} 中的 ${Math.min(M.STEPS_DRAWN, Math.floor(M.boatAt(s.c)) + 1)}`]] },
  sentiments: { text: "《情感宣言》，主要由伊丽莎白·卡迪·斯坦顿撰写。", facts: () => [['signed', M.SENECA.dates]] },
  women: { text: "在《情感宣言》上签名的女性。", facts: s => [["目前已签署", `${Math.min(M.signedN(s.c), M.SENECA.women)} of ${M.SENECA.women}`]] },
  men: { text: "在宣言上签名的男性，单独列出，其中有弗雷德里克·道格拉斯。", facts: s => [["目前已签署", `${Math.max(0, M.signedN(s.c) - M.SENECA.women)} of ${M.SENECA.men}`]] },
};
