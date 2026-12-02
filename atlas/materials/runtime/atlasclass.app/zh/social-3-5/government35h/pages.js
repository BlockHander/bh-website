// The Constitution and our government, page by page: text on the left; for the figure the camera, the one lit thing and
// which scene's readout shows. Every date, number and rule comes from model.js.
import * as M from './model.js';
import { ST, mapPt } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const BR = { target: [ST.branches, 0.6, 0.2], az: 0, el: 40, dist: 46 };
const [rx, rz] = mapPt(-77, 38.8);

export const PAGES = [
  {
    kicker: "第 6 章", title: "宪法与我们的政府", sub: "三个分支、三个层级，和我们的权利",
    body: `
      <p class="lede"><b>宪法</b>是美国政府的蓝图。它是这个国家最高的法律。</p>
      <p>它把联邦政府分成三个<b>分支</b>，这样就没有哪一个人或哪一个团体掌握全部权力：</p>
      ${rows(['branch', 'who', "职责"], M.BRANCHES.map(b => [b.name, b.who, b.job]))}
      <p>这张图依次点亮每个分支。</p>`,
    cam: BR, lit: 'leg', look: { checks: 0 }, scene: 'branches',
    fig: "政府的三个分支",
  },
  {
    kicker: "6.1 · 5年级", title: "写出宪法", sub: "为新国家制定的更强有力的计划",
    body: `
      <p class="lede">美国的第一份计划，《<b>邦联条例</b>》，让联邦政府很弱。它不能征税，也没有总统，没有全国性的法院。</p>
      <p>${M.CONVENTION.year}年，${M.CONVENTION.delegates}名代表在${M.CONVENTION.place}开会，起草新的计划。其中${M.CONVENTION.signers}人在${M.CONVENTION.signed}签署了宪法。它以<b>序言</b>开头：</p>
      <blockquote>“${M.PREAMBLE}”</blockquote>
      <p>13 个州中必须有${M.NEEDED}个州<b>批准</b>，也就是同意它。新罕布什尔是第${M.ord(M.NEEDED)}个，在 1788 年 6 月。乔治·华盛顿在 1789 年成为第一任总统。</p>`,
    cam: { target: [rx, 0, rz], az: 0, el: 60, dist: 66 }, lit: 'ratified', look: { checks: 0 }, scene: 'ratify',
    fig: "各州一个一个地批准",
  },
  {
    kicker: "6.2 · 5年级", title: "三个部门", sub: "制定、执行和解释法律",
    body: `
      <ul class="rules">
        ${M.BRANCHES.map(b => `<li><b>${b.name}分支</b>：${b.who}。它${b.job}。它有${b.parts}。</li>`).join('\n        ')}
      </ul>
      <p>一项法案要成为法律，必须国会两院都通过，并由总统签署。</p>
      <p>每个州有${M.SENATE / 50}名参议员，所以一共有${M.SENATE}名。众议院有${M.HOUSE}名议员，按每个州的人口多少分配给各州。</p>`,
    cam: BR, lit: 'exe', look: { checks: 0 }, scene: 'branches',
    fig: "国会、总统和法院",
  },
  {
    kicker: "6.3 · 5年级", title: "制衡", sub: "每个部门都能制约其他部门",
    body: `
      <p class="lede">宪法给每个分支一些办法来<b>制衡</b>，也就是限制另外两个分支。这使权力保持<b>平衡</b>。</p>
      <ul class="rules">
        ${M.CHECKS.map(k => `<li>${k[2]}</li>`).join('\n        ')}
      </ul>
      <p>图中的蓝色箭头表示每一项制衡，从使用它的分支指向被它限制的分支。</p>`,
    cam: BR, lit: 'checks', look: { checks: 1 }, scene: 'branches',
    fig: "制衡在各分支之间传递",
  },
  {
    kicker: "6.4 · 3–4年级", title: "联邦、州和地方", sub: "三个层级的政府",
    body: `
      <p class="lede">你同时生活在三个层级的政府之下。每个层级都有一位领导人和一个制定法律的团体。</p>
      ${rows(['level', 'leader', "它做的一些事情"], M.LEVELS.map(l => [l.name, l.leader, l.does]))}
      <p>立法者是${M.LEVELS.map(l => `${l.laws} (${l.key})`).join(', ')}。</p>
      <p>每个州都有自己的宪法和三个分支，和联邦政府很像。地方政府处理离家最近的事情。</p>`,
    cam: { target: [ST.levels, 0.8, 0], az: 0, el: 38, dist: 40 }, lit: 'local', look: { checks: 0 }, scene: 'levels',
    fig: "联邦、州和地方",
  },
  {
    kicker: "6.5 · 5年级", title: "权利和责任", sub: "《权利法案》，以及公民要做的事",
    body: `
      <p class="lede"><b>《权利法案》</b>是宪法最初的 ${M.BILL.amendments} 条<b>修正案</b>，也就是对宪法的修改。它们在 ${M.BILL.ratified} 年加入宪法，用来保护人民的权利。</p>
      <p>第一修正案保护5 项自由：${M.FREEDOMS.slice(0, -1).join(', ')}和${M.FREEDOMS.at(-1)}。今天，宪法一共有 ${M.BILL.total} 条修正案。</p>
      <p>公民也有<b>责任</b>：</p>
      <ul class="rules">
        <li>参加选举投票，从 ${M.BILL.votingAge} 岁起。</li>
        <li>遵守法律，依法纳税。</li>
        <li>被召集时，担任陪审员。</li>
        <li>关注时事，尊重他人的权利。</li>
      </ul>`,
    cam: { target: [ST.rights, 0.6, 0], az: 0, el: 30, dist: 40 }, lit: 'bill', look: { checks: 0 }, scene: 'rights',
    fig: "《权利法案》的 10 条修正案",
  },
];

const c = s => s.c;
const branch = k => M.BRANCHES.find(b => b.key === k);
export const PLATES = {
  mall: { text: "国家政府设在华盛顿特区。", facts: () => [['branches', String(M.BRANCHES.length)]] },
  leg: { text: "国会大厦，国会在这里开会：参议院在一侧，众议院在另一侧。", facts: () => [['job', branch('leg').job], ['senators', String(M.SENATE)], ['representatives', String(M.HOUSE)]] },
  exe: { text: "白宫，总统在这里生活和工作。", facts: () => [['job', branch('exe').job], ['term', `${M.TERM} 年，最多连任 2 届`]] },
  jud: { text: "最高法院，全国最高的法院。", facts: () => [['job', branch('jud').job], ['justices', String(M.JUSTICES)]] },
  checks: { text: "一项制衡：一个部门限制另一个部门。", facts: s => { const k = M.CHECKS[M.checkAt(c(s))]; return [['from', branch(k[0]).name], ['to', branch(k[1]).name]]; } },
  states: { text: "13 个州，每个州都要决定是否批准。", facts: () => [['needed', `13 个中的 ${M.NEEDED} 个`]] },
  ratified: { text: "按顺序批准的州。蓝色：新罕布什尔州，第 9 个批准的州，使宪法生效。", facts: s => { const n = M.ratified(c(s)); return [['ratified', `13 个中的 ${n} 个`], ...(n ? [['latest', `${M.RATIFY[n - 1][1]}, ${M.RATIFY[n - 1][2]}`]] : [])]; } },
  federal: { text: "联邦政府为整个国家服务。", facts: () => [['leader', M.LEVELS[0].leader], ['lawmakers', M.LEVELS[0].laws]] },
  state: { text: "每个州政府为本州的人民服务。", facts: () => [['leader', M.LEVELS[1].leader], ['lawmakers', M.LEVELS[1].laws]] },
  local: { text: "地方政府为一座城市、一个城镇或一个县服务。", facts: () => [['leader', M.LEVELS[2].leader], ['lawmakers', M.LEVELS[2].laws]] },
  citizens: { text: "每个公民同时生活在这三个层级的政府之下。", facts: () => [['levels', '3']] },
  bill: { text: `《权利法案》：最初的 ${M.BILL.amendments} 条修正案，于 ${M.BILL.ratified} 年加入宪法。`, facts: s => { const k = M.rightAt(c(s)); return [['amendment', M.ord(k + 1)], ['protects', M.RIGHTS[k]]]; } },
  vote: { text: "投票：公民的权利，也是责任。", facts: () => [["投票年龄", String(M.BILL.votingAge)], ['since', String(M.BILL.votingYear)]] },
};
