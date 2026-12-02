// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, EP } from './world.js';

const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const BR = { target: [ST.branches, 2.4, 0], az: 0, el: 14, dist: 74 };

export const PAGES = [
  {
    kicker: "第 4 章", title: "宪法", sub: '1781–1790',
    body: `
      <p class="lede">1787 年写成的宪法,至今仍在治理美国。它是今天仍在使用的最古老的成文国家宪法。</p>
      <blockquote>“${M.PREAMBLE}”</blockquote>
      <p>它开头的几个字“我们人民”,说明了政府的权力来自哪里。其余的部分把这个权力分开:分给三个部门,它们互相制衡(大厅和红色箭头);也分给国家政府和各州。</p>
      <p>这一章先从宪法之前的政府方案讲起,看它为什么失败了。</p>`,
    cam: BR, lit: 'checks', look: {}, scene: 'branches',
    fig: "三个部门,以及它们之间的制衡",
  },
  {
    kicker: '4.1', title: "《邦联条例》", sub: "软弱的国家政府,1781–1789 年",
    body: `
      <p class="lede">第一个国家政府是由<b>《邦联条例》</b>建立的,从 ${M.ART.inForce} 年起生效。</p>
      <p>美国人刚刚打完一场反对强大中央政府的战争,所以故意把新政府设计得很弱。国会只有一院,不管州的大小,每个州都只有<b>一票</b>。没有总统来执行法律,也没有国家法院。</p>
      <p>图里显示了两次表决。一部重要法律需要 ${M.ART.states} 个州里的 ${M.ART.pass} 个州同意,所以少数几个州就能把它拦下来。修改《条例》需要 ${M.ART.amend} 个州全部同意:罗得岛对征收全国进口税说了不,这次修改就失败了。</p>
      <table class="data"><tr><th>在《条例》之下,国会不能</th><th>结果</th></tr>
        ${row("征税", "它只能向各州要钱,而各州常常给得很少")}
        ${row("控制各州之间的贸易", "各州对彼此的货物征税")}
        ${row("强迫各州遵守它的法律", "它的法律常常被无视")}</table>
      <p>《条例》做成了一件大事:<b>《西北法令》</b>(${M.ART.nwo} 年)规定了西部领地成为平等的州的办法,并在那里禁止奴隶制。</p>
      <p>${M.ART.shays} 年,马萨诸塞的农民债台高筑,他们关闭法院,不让人夺走他们的农场,这就是<b>谢斯起义</b>。国会没有军队可以帮忙。乔治·华盛顿和詹姆斯·麦迪逊等领袖认定,国家政府必须更强大。</p>`,
    cam: { target: [ST.articles, 1.2, -1.2], az: 0, el: 30, dist: 54 }, lit: 'states', look: {}, scene: 'articles',
    fig: "十三个州,各有一票",
  },
  {
    kicker: '4.2', title: "制宪会议", sub: "大妥协,1787 年",
    body: `
      <p class="lede">从 ${M.CONV.opened} 起,${M.CONV.delegates} 名代表在费城开会。他们是被派来修改《条例》的,结果却写出了一部新宪法。</p>
      <p>乔治·华盛顿担任会议主席。弗吉尼亚的詹姆斯·麦迪逊为宪法设计了很大一部分,被称为“宪法之父”。最难的问题是各州在国会里怎样有代表:</p>
      <ul class="rules">
        <li><b>弗吉尼亚方案</b>:两院,都按人口来分。大州喜欢它。</li>
        <li><b>新泽西方案</b>:一院,每州一票,和《条例》一样。小州喜欢它。</li>
        <li><b>大妥协</b>(又叫康涅狄格妥协):两院。<b>众议院</b>的席位按人口来分,<b>参议院</b>里每个州有两名参议员。</li>
      </ul>
      <p>图里依次显示每个方案,用的是宪法在第一次人口普查之前分给各州的众议院席位:众议院共 ${M.HOUSE} 席,参议院共 ${M.SENATE} 席。弗吉尼亚有 ${M.STATES[9][2]} 名众议员,特拉华有 ${M.STATES[7][2]} 名。在参议院里,每个州都是 2 名。</p>
      <p>${M.CONV.signed},${M.CONV.signers} 名代表签署了宪法。</p>`,
    cam: { target: [ST.congress, 1.8, 0], az: 0, el: 18, dist: 52 }, lit: 'senate', look: {}, scene: 'congress',
    fig: "三个方案之下的国会",
  },
  {
    kicker: '4.3', title: "关于奴隶制的妥协", sub: "五分之三、奴隶贸易和逃亡者",
    body: `
      <p class="lede">代表们还就奴隶制讨价还价。原来的宪法里没有出现“奴隶制”这个词,但它影响了其中的三条规则。</p>
      <ul class="rules">
        <li><b>五分之三妥协。</b>南方各州希望在分配众议院席位时把奴隶算进人口,以获得更多席位;北方各州不同意。最后他们同意每 ${M.FIFTHS.of} 个奴隶里计入 ${M.FIFTHS.counted} 个。奴隶没有选举权,但这样一算,蓄奴州在国会里的权力更大了。</li>
        <li><b>奴隶贸易。</b>在 ${M.FIFTHS.tradeUntil} 年之前,国会不能禁止把奴隶带进这个国家。(国会一有可能就禁止了这项贸易,从 1808 年 1 月 1 日起生效。)</li>
        <li><b>逃亡者。</b>从奴隶制中逃到另一个州的人,必须被送回去。</li>
      </ul>
      <p>许多代表不喜欢奴隶制,有些人希望它自己消亡。但他们担心,如果联盟威胁到奴隶制,南方各州就会拒绝加入。这些妥协让各州保持在一起,却把奴隶制问题留给后来的美国人去争斗。</p>`,
    cam: { target: [ST.congress + 2.5, 1.8, 0.8], az: 0, el: 18, dist: 40 }, lit: 'house', look: {}, scene: 'congress',
    fig: "众议院的席位",
  },
  {
    kicker: '4.4', title: "三权分立", sub: "三个部门",
    body: `
      <p class="lede">宪法把国家政府的权力分给三个部门,这样就没有哪一个人或哪一个团体拥有全部权力。</p>
      <table class="data"><tr><th>部门</th><th>由谁组成</th><th>职责</th><th>条款</th></tr>
        ${row('legislative', "国会:众议院和参议院", "制定法律", 'I')}
        ${row('executive', "总统", "执行法律,保证法律实施", 'II')}
        ${row('judicial', "最高法院和下级法院", "决定法律的含义,解决争端", 'III')}</table>
      <p>这个想法来自法国作家孟德斯鸠,他认为政府的权力分开时,自由最安全。制宪者们见过一个统治者掌握全部权力会做出什么事:他们刚刚打完一场反对国王的战争。</p>
      <p>每个部门的产生方式都不同:众议员由选民每两年选一次,参议员每六年选一次(1913 年之前由州议会选),总统每四年通过选举人团选一次,法官由总统提名、参议院同意,在品行良好期间任职。</p>`,
    cam: BR, lit: 'executive', look: {}, scene: 'branches',
    fig: "三个部门",
  },
  {
    kicker: '4.5', title: "制衡", sub: "每个部门都能限制其他部门",
    body: `
      <p class="lede">只把权力分开还不够。制宪者还让每个部门有办法<b>制约</b>(限制)其他部门,让它们的权力保持<b>平衡</b>。</p>
      <p>看红色箭头怎样从一个部门传到另一个部门:</p>
      <ul class="rules">${M.CHECKS.map(([f, t, x]) => `<li>${x}.</li>`).join('')}</ul>
      <p>推翻否决故意设得很难。现在众议院有 ${M.OVERRIDE.house} 名议员,参议院有 ${M.OVERRIDE.senate} 名,所以推翻否决需要众议院 ${M.need(M.OVERRIDE.house)} 票、参议院 ${M.need(M.OVERRIDE.senate)} 票(如果每个议员都投票)。</p>
      <p>法院裁定一项法律违宪的权力叫<b>司法审查</b>,宪法里并没有写。最高法院在 1803 年的 <i>Marbury v. Madison</i> 一案中提出了这项权力(第 6 章)。</p>`,
    cam: BR, lit: 'checks', look: {}, scene: 'branches',
    fig: "制衡",
  },
  {
    kicker: '4.6', title: "联邦制", sub: "权力由国家和各州共享",
    body: `
      <p class="lede">宪法还把权力分给国家政府和州政府,这叫<b>联邦制</b>。</p>
      <ul class="rules">
        <li><b>授予的权力</b>属于国家政府:${M.POWERS.national.join(', ')}。</li>
        <li><b>保留的权力</b>属于各州:${M.POWERS.state.join(', ')}。第十修正案规定,没有授予国家的权力,保留给各州或人民。</li>
        <li><b>共有的权力</b>由两者共享:${M.POWERS.shared.join(', ')}。</li>
      </ul>
      <p>当州法律和宪法或国家法律冲突时,国家法律优先。第六条把宪法和国家法律称为“the supreme Law of the Land”(国家的最高法律)。这就是<b>最高条款</b>。</p>`,
    cam: { target: [ST.federal, 0, 0.6], az: 0, el: 64, dist: 50 }, lit: 'shared', look: {}, scene: 'federal',
    fig: "国家权力、共有权力和州权力",
  },
  {
    kicker: '4.7', title: "批准", sub: "联邦党人和反联邦党人,1787–1790 年",
    body: `
      <p class="lede">13 个州里有 ${M.NEEDED} 个州批准(同意)后,宪法就会生效,每个州都在专门召开的会议上批准。</p>
      <p>美国人为此争论了好几个月。<b>联邦党人</b>支持宪法:国家需要一个更强的政府才能生存。亚历山大·汉密尔顿、詹姆斯·麦迪逊和约翰·杰伊写了 ${M.FEDERALIST} 篇报纸文章为它辩护,这些文章现在叫做<i>《联邦党人文集》</i>。<b>反联邦党人</b>,比如帕特里克·亨利,担心强大的国家政府会压垮各州和人民的自由。最重要的是,他们反对宪法里没有<b>权利法案</b>。</p>
      <p>特拉华州最先批准,在 ${M.RATIFY[0][1]}。新罕布什尔州是第九个,在 ${M.RATIFY[8][1]},宪法生效。但是弗吉尼亚和纽约这两个又大又有影响的州还在考虑;联邦党人答应增加权利法案之后,它们才批准。罗得岛州最后一个批准,在 ${M.RATIFY[12][1]}。</p>
      <p>看各州每批准一次,就变红一块。</p>`,
    cam: { target: EP(-76.5, 39), az: 0, el: 60, dist: 68 }, lit: 'ratified', look: {}, scene: 'ratify',
    fig: "逐州批准",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  legislative: { text: "国会,立法部门(第一条):众议院和参议院制定法律。", facts: () => [["今天的众议院", `${M.OVERRIDE.house} members`], ["今天的参议院", `${M.OVERRIDE.senate} members`]] },
  executive: { text: "总统,行政部门(第二条):执行法律,统率军队。", facts: () => [['term', "4 年"]] },
  judicial: { text: "最高法院,司法部门(第三条):裁决案件,决定法律和宪法的含义。", facts: () => [["法官任职", "在品行良好期间"]] },
  checks: { text: "制衡:每个部门都能限制另外两个部门。", facts: s => [['now', M.CHECKS[M.checkAt(s.c)][2]]] },
  confed: { text: "邦联国会:只有一院,每州一票。", facts: () => [["重要法律需要", `${M.ART.pass} of ${M.ART.states}`], ["修改需要", `${M.ART.amend} of ${M.ART.states}`]] },
  states: { text: "十三个州,在《条例》之下不论大小一律平等。", facts: s => { const v = M.vote(s.c); return [["正在表决", v.half ? "一项修正案" : "一部重要法律"], ['yes', `需要 ${v.need} 中的 ${v.yes}`]]; } },
  chamber: { text: "十三个州,按宪法列出的顺序,从北到南。", facts: s => [["显示的方案", M.stepOfPlan(s.c).split(':')[0]]] },
  house: { text: "众议院:席位按人口分配。", facts: () => [["第一届众议院", `${M.HOUSE} seats`], ["弗吉尼亚", `${M.STATES[9][2]}`], ["特拉华", `${M.STATES[7][2]}`]] },
  senate: { text: "参议院:每个州两名参议员。", facts: () => [["第一届参议院", `${M.SENATE} seats`]] },
  national: { text: "授予的权力,由国家政府行使。", facts: () => M.POWERS.national.slice(0, 3).map(p => ['', p]) },
  statepw: { text: "保留的权力,由各州行使。", facts: () => M.POWERS.state.slice(0, 3).map(p => ['', p]) },
  shared: { text: "共有的权力,两者都行使。", facts: () => M.POWERS.shared.map(p => ['', p]) },
  land: { text: "十三个州。每个州都召开会议,表决是否批准宪法。", facts: s => [['date', M.monthOf(M.ratYear(s.c))]] },
  ratified: { text: "已经批准宪法的州。", facts: s => [["到目前为止", `13 个中的 ${M.ratifiedBy(M.ratYear(s.c))} 个`], ['needed', `${M.NEEDED}`]] },
  notyet: { text: "还在考虑的州。", facts: s => [['left', `${13 - M.ratifiedBy(M.ratYear(s.c))}`]] },
};
