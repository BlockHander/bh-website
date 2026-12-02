// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const TEN = { target: [ST.ten, 2.0, 0.4], az: 0, el: 12, dist: 56 };
const group = g => M.TEN.filter(t => t[2] === g);

export const PAGES = [
  {
    kicker: "第 5 章", title: "权利法案与公民身份", sub: "权利，以及如何保障权利",
    body: `
      <p class="lede">宪法的前十条修正案称为<b>权利法案</b>。它们列出了政府不得剥夺的自由。</p>
      <p>图中的每块纸板是一条修正案，依次宣读。宪法规定政府如何运作；权利法案则规定政府不能对人民做什么。</p>
      <p>这一章会读这十条修正案，说明一条修正案是怎样加进宪法的，并讨论做一名公民意味着什么：既有权利，也有责任。</p>`,
    cam: TEN, lit: 'first', look: { first: 1, accused: 1, other: 1 }, scene: 'ten',
    fig: "十条修正案",
  },
  {
    kicker: '5.1', title: "增加权利法案", sub: '1789–1791',
    body: `
      <p class="lede">反联邦党人曾要求制定权利法案。联邦党人为了赢得批准，答应制定一部，后来也兑现了承诺。</p>
      <p>1789 年，在第一届国会上，<b>詹姆斯·麦迪逊</b>参考各州宪法和弗吉尼亚权利宣言，起草了若干修正案。${M.BOR.passed}，国会把 ${M.BOR.proposed} 条修正案送交各州。</p>
      <p>当时共有 ${M.BOR.states} 个州，所以需要其中四分之三，即 ${M.needOf(M.BOR.states, 3 / 4)} 个州批准。${M.BOR.ratified}，后来成为权利法案的 ${M.BOR.kept} 条获得批准。（另外两条中，有一条终于在 1992 年获得批准，成为第 27 条修正案。）</p>
      <p>权利法案起初只限制联邦政府。内战之后，第十四修正案规定，任何一州都不得“未经正当法律程序”就剥夺生命、自由或财产，后来法院又把权利法案的大部分内容也适用于各州。</p>`,
    cam: TEN, lit: 'other', look: { first: 1, accused: 1, other: 1 }, scene: 'ten',
    fig: "权利法案，1791 年批准",
  },
  {
    kicker: '5.2', title: "第一修正案", sub: "五项自由",
    body: `
      <p class="lede">第一修正案用一句话保护了五项自由：</p>
      <blockquote>“${M.FIRST}”</blockquote>
      <table class="data"><tr><th>自由</th><th>保护什么</th></tr>
        ${row('religion', "政府不得设立官方教会，也不得阻止人们信仰自己的宗教")}
        ${row('speech', "说出自己的想法，包括批评政府")}
        ${row('press', "报纸等媒体可以不经政府批准就发表内容")}
        ${row('assembly', "和平地聚集，比如开会或游行抗议")}
        ${row('petition', "请求政府解决问题")}</table>
      <p>这些权利是有限度的。例如，法院裁定，政府可以惩处威胁使用暴力的言论，散布谎言损害他人名誉的人也可能被起诉。但政府不能仅仅因为人们持有不受欢迎的想法就惩罚他们。</p>`,
    cam: { target: [ST.five, 2.2, 0], az: 0, el: 12, dist: 46 }, lit: 'freedoms', look: {}, scene: 'five',
    fig: "五项自由",
  },
  {
    kicker: '5.3', title: "被控犯罪者的权利", sub: "第四、第五、第六和第八修正案",
    body: `
      <p class="lede">十条修正案中有四条保护被政府怀疑或指控犯罪的人。殖民地居民还记得英国士兵搜查民宅，以及没有陪审团的审判。</p>
      <ul class="rules">${group('accused').map(([n, w]) => `<li><b>${n}:</b> ${w}.</li>`).join('')}</ul>
      <p>第五修正案规定，任何人不得“未经正当法律程序而被剥夺生命、自由或财产”：政府必须遵守公平、固定的程序。第八修正案是这样写的：</p>
      <blockquote>“${M.EIGHTH}”</blockquote>
      <p>这些权利属于每一个被控告的人，不论有罪还是无罪。审判决定是否有罪；在此之前，被告被视为无罪。</p>`,
    cam: TEN, lit: 'accused', look: { accused: 1 }, scene: 'ten',
    fig: "被告的权利",
  },
  {
    kicker: '5.4', title: "其他权利", sub: "第二、第三、第七、第九和第十修正案",
    body: `
      <ul class="rules">${group('other').map(([n, w]) => `<li><b>${n}:</b> ${w}.</li>`).join('')}</ul>
      <p>第九修正案回应了麦迪逊的一个担忧：只列出一些权利，可能让人以为人民没有别的权利。它说明这份清单并不完整。</p>
      <p>第十修正案概括了联邦制：</p>
      <blockquote>“${M.TENTH}”</blockquote>`,
    cam: TEN, lit: 'other', look: { other: 1 }, scene: 'ten',
    fig: "其他权利",
  },
  {
    kicker: '5.5', title: "修改宪法", sub: "第五条",
    body: `
      <p class="lede">制宪者知道宪法将来需要修改，所以第五条规定了修宪的办法。他们把门槛定得很高，只有得到广泛支持的修改才能通过。</p>
      <ol>
        <li><b>提出：</b>国会两院各以三分之二票数赞成（或者三分之二的州要求召开全国制宪会议，但这从未发生过）。</li>
        <li><b>批准：</b>四分之三的州同意。</li>
      </ol>
      <p>如今这意味着众议员 ${M.AMEND.house} 人中要有 ${M.NEED.house} 人，参议员 ${M.AMEND.senate} 人中要有 ${M.NEED.senate} 人，以及 ${M.AMEND.states} 个州中要有 ${M.NEED.states} 个州同意。自 1789 年以来只增加了 ${M.AMEND.total} 条修正案。后来的几条如下：</p>
      <table class="data"><tr><th>修正案</th><th>批准时间</th><th>作用</th></tr>${M.LATER.map(([n, y, w]) => row(n, y, w)).join('')}</table>`,
    cam: { target: [ST.amend - 2.5, 3.2, 0], az: 0, el: 14, dist: 54 }, lit: 'states50', look: {}, scene: 'amend',
    fig: "先三分之二,再四分之三",
  },
  {
    kicker: '5.6', title: "公民：权利与责任", sub: "出生取得，或归化取得",
    body: `
      <p class="lede">任何在美国出生的人都是公民（第十四修正案）。移民可以通过<b>归化</b>成为公民。</p>
      <p>要归化，一个人通常必须年满 ${M.NAT.age} 岁，以永久居民身份在美国居住 ${M.NAT.years} 年（与公民结婚的为 ${M.NAT.married} 年），通过英语和公民知识考试，并宣读效忠誓词。图中走的就是这条路。</p>
      <table class="data"><tr><th>公民必须</th><th>好公民还会</th></tr>
        ${row("遵守法律", "在选举中投票")}
        ${row("纳税", "关注各种议题")}
        ${row("被召唤时担任陪审员", "帮助自己的社区，并勇于发声")}
        ${row("登记服兵役（18–25 岁的男性）", "尊重他人的权利和意见")}</table>
      <p>宪法的承诺，要靠行使权利并尽到本分的公民来实现。投票就是最清楚的例子：自第 26 条修正案（1971 年）起，公民年满 18 岁就可以投票。</p>`,
    cam: { target: [ST.citizen + 1, 1.4, 0], az: 0, el: 20, dist: 46 }, lit: 'newcitizen', look: {}, scene: 'citizen',
    fig: "成为公民",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  first: { text: "第一修正案：宗教、言论、新闻、集会和请愿。", facts: () => [['ratified', M.BOR.ratified]] },
  accused: { text: "被控犯罪者的权利：第四、第五、第六和第八修正案。", facts: () => group('accused').map(([n, w]) => [n, w]) },
  other: { text: "其他权利：第二、第三、第七、第九和第十修正案。", facts: () => group('other').map(([n, w]) => [n, w]) },
  beam: { text: "第一修正案：一句话，五项自由。", facts: () => [] },
  freedoms: { text: "第一修正案的五项自由。", facts: s => [['now', M.FIVE[M.fiveAt(s.c)]]] },
  congress: { text: "国会以两院各三分之二的票数提出修正案。", facts: () => [["众议院", `${M.NEED.house} of ${M.AMEND.house}`], ["参议院", `${M.NEED.senate} of ${M.AMEND.senate}`]] },
  states50: { text: "修正案必须得到四分之三的州批准。", facts: s => [["目前已批准", `${M.statesN(s.c)}`], ['needed', `${M.NEED.states} of ${M.AMEND.states}`]] },
  path: { text: "归化：移民成为公民所走的步骤。", facts: () => M.STEPS.map((t, i) => [`step ${i + 1}`, t]) },
  newcitizen: { text: "移民成为公民。", facts: s => [["已完成的步骤", `${Math.min(M.stepNow(s.c), M.STEPS.length)} of ${M.STEPS.length}`]] },
  born: { text: "出生取得公民身份：所有在美国出生的人（第十四修正案）。", facts: () => [] },
};
