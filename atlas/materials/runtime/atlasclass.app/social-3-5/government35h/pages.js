// The Constitution and our government, page by page: text on the left; for the figure the camera, the one lit thing and
// which scene's readout shows. Every date, number and rule comes from model.js.
import * as M from './model.js';
import { ST, mapPt } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const BR = { target: [ST.branches, 0.6, 0.2], az: 0, el: 40, dist: 46 };
const [rx, rz] = mapPt(-77, 38.8);

export const PAGES = [
  {
    kicker: 'Chapter 6', title: 'The Constitution and our government', sub: 'three branches, three levels, and our rights',
    body: `
      <p class="lede">The <b>Constitution</b> is the plan for the government of the United States. It is the highest law in the land.</p>
      <p>It splits the national government into three <b>branches</b>, so that no one person or group holds all the power:</p>
      ${rows(['branch', 'who', 'its job'], M.BRANCHES.map(b => [b.name, b.who, b.job]))}
      <p>The figure lights each branch in turn.</p>`,
    cam: BR, lit: 'leg', look: { checks: 0 }, scene: 'branches',
    fig: 'The three branches of government',
  },
  {
    kicker: '6.1 · Grade 5', title: 'Writing the Constitution', sub: 'a stronger plan for a new nation',
    body: `
      <p class="lede">The first plan for the United States, the <b>Articles of Confederation</b>, made the national government weak. It could not collect taxes, and it had no president and no national courts.</p>
      <p>In ${M.CONVENTION.year}, ${M.CONVENTION.delegates} delegates met in ${M.CONVENTION.place} to write a new plan. ${M.CONVENTION.signers} of them signed the Constitution on ${M.CONVENTION.signed}. It begins with the <b>Preamble</b>:</p>
      <blockquote>“${M.PREAMBLE}”</blockquote>
      <p>${M.NEEDED} of the 13 states had to <b>ratify</b>, or approve, it. New Hampshire was the ${M.ord(M.NEEDED)}, in June 1788. George Washington became the first President in 1789.</p>`,
    cam: { target: [rx, 0, rz], az: 0, el: 60, dist: 66 }, lit: 'ratified', look: { checks: 0 }, scene: 'ratify',
    fig: 'The states ratify, one by one',
  },
  {
    kicker: '6.2 · Grade 5', title: 'Three branches', sub: 'make, carry out, and explain the laws',
    body: `
      <ul class="rules">
        ${M.BRANCHES.map(b => `<li><b>${b.name} branch</b>: ${b.who}. It ${b.job}. It has ${b.parts}.</li>`).join('\n        ')}
      </ul>
      <p>A bill becomes a law when both houses of Congress pass it and the President signs it.</p>
      <p>Every state has ${M.SENATE / 50} senators, so ${M.SENATE} in all. The House has ${M.HOUSE} members, split among the states by how many people live in each.</p>`,
    cam: BR, lit: 'exe', look: { checks: 0 }, scene: 'branches',
    fig: 'Congress, the President and the Court',
  },
  {
    kicker: '6.3 · Grade 5', title: 'Checks and balances', sub: 'each branch can stop the others',
    body: `
      <p class="lede">The Constitution gives each branch ways to <b>check</b>, or limit, the other two. This keeps the power <b>balanced</b>.</p>
      <ul class="rules">
        ${M.CHECKS.map(k => `<li>${k[2]}</li>`).join('\n        ')}
      </ul>
      <p>The blue arrow in the figure shows each check, from the branch that uses it to the branch it limits.</p>`,
    cam: BR, lit: 'checks', look: { checks: 1 }, scene: 'branches',
    fig: 'Checks pass between the branches',
  },
  {
    kicker: '6.4 · Grades 3–4', title: 'Federal, state and local', sub: 'three levels of government',
    body: `
      <p class="lede">You live under three levels of government at once. Each level has a leader and a group that makes its laws.</p>
      ${rows(['level', 'leader', 'some things it does'], M.LEVELS.map(l => [l.name, l.leader, l.does]))}
      <p>The lawmakers are ${M.LEVELS.map(l => `${l.laws} (${l.key})`).join(', ')}.</p>
      <p>Every state has a constitution and three branches of its own, much like the national government. Local governments handle the things closest to home.</p>`,
    cam: { target: [ST.levels, 0.8, 0], az: 0, el: 38, dist: 40 }, lit: 'local', look: { checks: 0 }, scene: 'levels',
    fig: 'Federal, state and local',
  },
  {
    kicker: '6.5 · Grade 5', title: 'Rights and responsibilities', sub: 'the Bill of Rights, and what citizens do',
    body: `
      <p class="lede">The <b>Bill of Rights</b> is the first ${M.BILL.amendments} <b>amendments</b>, or changes, to the Constitution. They were added in ${M.BILL.ratified} to protect people’s rights.</p>
      <p>The First Amendment protects five freedoms: ${M.FREEDOMS.slice(0, -1).join(', ')} and ${M.FREEDOMS.at(-1)}. Today the Constitution has ${M.BILL.total} amendments.</p>
      <p>Citizens have <b>responsibilities</b> too:</p>
      <ul class="rules">
        <li>Vote in elections, from age ${M.BILL.votingAge}.</li>
        <li>Obey the laws, and pay taxes.</li>
        <li>Serve on a jury when called.</li>
        <li>Stay informed, and respect the rights of others.</li>
      </ul>`,
    cam: { target: [ST.rights, 0.6, 0], az: 0, el: 30, dist: 40 }, lit: 'bill', look: { checks: 0 }, scene: 'rights',
    fig: 'The ten amendments of the Bill of Rights',
  },
];

const c = s => s.c;
const branch = k => M.BRANCHES.find(b => b.key === k);
export const PLATES = {
  mall: { text: 'The national government meets in Washington, D.C.', facts: () => [['branches', String(M.BRANCHES.length)]] },
  leg: { text: 'The Capitol, where Congress meets: the Senate in one wing, the House in the other.', facts: () => [['job', branch('leg').job], ['senators', String(M.SENATE)], ['representatives', String(M.HOUSE)]] },
  exe: { text: 'The White House, where the President lives and works.', facts: () => [['job', branch('exe').job], ['term', `${M.TERM} years, at most two`]] },
  jud: { text: 'The Supreme Court, the highest court in the country.', facts: () => [['job', branch('jud').job], ['justices', String(M.JUSTICES)]] },
  checks: { text: 'A check: one branch limiting another.', facts: s => { const k = M.CHECKS[M.checkAt(c(s))]; return [['from', branch(k[0]).name], ['to', branch(k[1]).name]]; } },
  states: { text: 'The thirteen states, each deciding whether to ratify.', facts: () => [['needed', `${M.NEEDED} of 13`]] },
  ratified: { text: 'States that have ratified, in order. Blue: New Hampshire, the ninth, which put the Constitution in force.', facts: s => { const n = M.ratified(c(s)); return [['ratified', `${n} of 13`], ...(n ? [['latest', `${M.RATIFY[n - 1][1]}, ${M.RATIFY[n - 1][2]}`]] : [])]; } },
  federal: { text: 'The federal government serves the whole country.', facts: () => [['leader', M.LEVELS[0].leader], ['lawmakers', M.LEVELS[0].laws]] },
  state: { text: 'Each state government serves the people of one state.', facts: () => [['leader', M.LEVELS[1].leader], ['lawmakers', M.LEVELS[1].laws]] },
  local: { text: 'Local government serves one city, town or county.', facts: () => [['leader', M.LEVELS[2].leader], ['lawmakers', M.LEVELS[2].laws]] },
  citizens: { text: 'Every citizen lives under all three levels at once.', facts: () => [['levels', '3']] },
  bill: { text: `The Bill of Rights: the first ${M.BILL.amendments} amendments, added in ${M.BILL.ratified}.`, facts: s => { const k = M.rightAt(c(s)); return [['amendment', M.ord(k + 1)], ['protects', M.RIGHTS[k]]]; } },
  vote: { text: 'Voting: a citizen’s right and responsibility.', facts: () => [['voting age', String(M.BILL.votingAge)], ['since', String(M.BILL.votingYear)]] },
};
