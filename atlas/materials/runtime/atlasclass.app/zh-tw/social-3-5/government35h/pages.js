// The Constitution and our government, page by page: text on the left; for the figure the camera, the one lit thing and
// which scene's readout shows. Every date, number and rule comes from model.js.
import * as M from './model.js';
import { ST, mapPt } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const BR = { target: [ST.branches, 0.6, 0.2], az: 0, el: 40, dist: 46 };
const [rx, rz] = mapPt(-77, 38.8);

export const PAGES = [
  {
    kicker: "第 6 章", title: "憲法與我們的政府", sub: "三個部門、三個層級,和我們的權利",
    body: `
      <p class="lede"><b>憲法</b>是美國政府的藍圖。它是這個國家最高的法律。</p>
      <p>它把全國政府分成三個<b>部門</b>,這樣就沒有任何一個人或一個團體握有全部的權力:</p>
      ${rows(['branch', 'who', "它的職責"], M.BRANCHES.map(b => [b.name, b.who, b.job]))}
      <p>這張圖依序讓每個部門亮起來。</p>`,
    cam: BR, lit: 'leg', look: { checks: 0 }, scene: 'branches',
    fig: "政府的三個部門",
  },
  {
    kicker: "6.1 · 5 年級", title: "寫下憲法", sub: "為新國家訂出更強的計畫",
    body: `
      <p class="lede">美國的第一個計畫,<b>邦聯條例</b>(Articles of Confederation),讓全國政府很弱。它不能收稅,也沒有總統和全國性的法院。</p>
      <p>${M.CONVENTION.year} 年,${M.CONVENTION.delegates} 位代表在${M.CONVENTION.place}開會,要寫一個新的計畫。他們之中有 ${M.CONVENTION.signers} 位在 ${M.CONVENTION.signed} 簽署了憲法。它的開頭是<b>序言</b>:</p>
      <blockquote>“${M.PREAMBLE}”</blockquote>
      <p>13 個州之中,要有 ${M.NEEDED} 個州<b>批准</b>,也就是同意它。新罕布夏是第 ${M.ord(M.NEEDED)} 個,在 1788 年 6 月。喬治·華盛頓在 1789 年成為第一任總統。</p>`,
    cam: { target: [rx, 0, rz], az: 0, el: 60, dist: 66 }, lit: 'ratified', look: { checks: 0 }, scene: 'ratify',
    fig: "各州一個一個批准",
  },
  {
    kicker: "6.2 · 5 年級", title: "三個部門", sub: "制定、執行和解釋法律",
    body: `
      <ul class="rules">
        ${M.BRANCHES.map(b => `<li><b>${b.name}部門</b>:${b.who}。它${b.job}。它有${b.parts}。</li>`).join('\n        ')}
      </ul>
      <p>國會兩院都通過一個法案,而且總統簽署,這個法案就成為法律。</p>
      <p>每個州有 ${M.SENATE / 50} 位參議員,所以全部有 ${M.SENATE} 位。眾議院有 ${M.HOUSE} 位議員,依各州的人口多寡分配給各州。</p>`,
    cam: BR, lit: 'exe', look: { checks: 0 }, scene: 'branches',
    fig: "國會、總統和法院",
  },
  {
    kicker: "6.3 · 5 年級", title: "制衡", sub: "每個部門都能制止其他部門",
    body: `
      <p class="lede">憲法讓每個部門都有辦法<b>制衡</b>,也就是限制,另外兩個部門。這讓權力保持<b>平衡</b>。</p>
      <ul class="rules">
        ${M.CHECKS.map(k => `<li>${k[2]}</li>`).join('\n        ')}
      </ul>
      <p>圖中的藍色箭頭表示每一項制衡,從使用它的部門,指向被它限制的部門。</p>`,
    cam: BR, lit: 'checks', look: { checks: 1 }, scene: 'branches',
    fig: "制衡在各部門之間傳遞",
  },
  {
    kicker: "6.4 · 3–4 年級", title: "聯邦、州和地方", sub: "政府的三個層級",
    body: `
      <p class="lede">你同時生活在三個層級的政府之下。每個層級都有一位領導人,和一個制定法律的團體。</p>
      ${rows(['level', 'leader', "它做的一些事"], M.LEVELS.map(l => [l.name, l.leader, l.does]))}
      <p>制定法律的人是${M.LEVELS.map(l => `${l.laws} (${l.key})`).join(', ')}。</p>
      <p>每個州都有自己的憲法和三個部門,和全國政府很像。地方政府處理離家最近的事。</p>`,
    cam: { target: [ST.levels, 0.8, 0], az: 0, el: 38, dist: 40 }, lit: 'local', look: { checks: 0 }, scene: 'levels',
    fig: "聯邦、州和地方",
  },
  {
    kicker: "6.5 · 5 年級", title: "權利與責任", sub: "權利法案,以及公民做的事",
    body: `
      <p class="lede"><b>權利法案</b>是憲法最前面的 ${M.BILL.amendments} 條<b>修正案</b>，也就是修改。它們在 ${M.BILL.ratified} 年加入，用來保護人民的權利。</p>
      <p>第一修正案保護五項自由：${M.FREEDOMS.slice(0, -1).join(', ')}和${M.FREEDOMS.at(-1)}。今天憲法共有 ${M.BILL.total} 條修正案。</p>
      <p>公民也有<b>責任</b>：</p>
      <ul class="rules">
        <li>參加選舉投票，從 ${M.BILL.votingAge} 歲開始。</li>
        <li>遵守法律，並且繳稅。</li>
        <li>被選上時，擔任陪審員。</li>
        <li>隨時掌握資訊，並尊重別人的權利。</li>
      </ul>`,
    cam: { target: [ST.rights, 0.6, 0], az: 0, el: 30, dist: 40 }, lit: 'bill', look: { checks: 0 }, scene: 'rights',
    fig: "權利法案的十條修正案",
  },
];

const c = s => s.c;
const branch = k => M.BRANCHES.find(b => b.key === k);
export const PLATES = {
  mall: { text: "國家政府在華盛頓特區開會。", facts: () => [['branches', String(M.BRANCHES.length)]] },
  leg: { text: "國會大廈，國會在這裡開會：參議院在一側，眾議院在另一側。", facts: () => [['job', branch('leg').job], ['senators', String(M.SENATE)], ['representatives', String(M.HOUSE)]] },
  exe: { text: "白宮，總統居住和工作的地方。", facts: () => [['job', branch('exe').job], ['term', `${M.TERM} 年，最多兩任`]] },
  jud: { text: "最高法院，全國最高的法院。", facts: () => [['job', branch('jud').job], ['justices', String(M.JUSTICES)]] },
  checks: { text: "制衡:一個部門限制另一個部門。", facts: s => { const k = M.CHECKS[M.checkAt(c(s))]; return [['from', branch(k[0]).name], ['to', branch(k[1]).name]]; } },
  states: { text: "十三州，各自決定要不要批准。", facts: () => [['needed', `13 個中的 ${M.NEEDED} 個`]] },
  ratified: { text: "依序批准的州。藍色：新罕布夏，第九個，讓憲法開始生效。", facts: s => { const n = M.ratified(c(s)); return [['ratified', `13 個中的 ${n} 個`], ...(n ? [['latest', `${M.RATIFY[n - 1][1]}, ${M.RATIFY[n - 1][2]}`]] : [])]; } },
  federal: { text: "聯邦政府為整個國家服務。", facts: () => [['leader', M.LEVELS[0].leader], ['lawmakers', M.LEVELS[0].laws]] },
  state: { text: "每個州政府為該州的人民服務。", facts: () => [['leader', M.LEVELS[1].leader], ['lawmakers', M.LEVELS[1].laws]] },
  local: { text: "地方政府為一個城市、城鎮或郡服務。", facts: () => [['leader', M.LEVELS[2].leader], ['lawmakers', M.LEVELS[2].laws]] },
  citizens: { text: "每位公民同時生活在這三個層級之下。", facts: () => [['levels', '3']] },
  bill: { text: `權利法案：最前面的 ${M.BILL.amendments} 條修正案，在 ${M.BILL.ratified} 年加入。`, facts: s => { const k = M.rightAt(c(s)); return [['amendment', M.ord(k + 1)], ['protects', M.RIGHTS[k]]]; } },
  vote: { text: "投票：公民的權利，也是責任。", facts: () => [["投票年齡", String(M.BILL.votingAge)], ['since', String(M.BILL.votingYear)]] },
};
