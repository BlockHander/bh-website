// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const TEN = { target: [ST.ten, 2.0, 0.4], az: 0, el: 12, dist: 56 };
const group = g => M.TEN.filter(t => t[2] === g);

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'The Bill of Rights and citizenship', sub: 'rights, and how they are kept',
    body: `
      <p class="lede">The first ten amendments to the Constitution are called the <b>Bill of Rights</b>. They list freedoms the government may not take away.</p>
      <p>Each tablet in the figure is one amendment, read in turn. The Constitution says how the government works; the Bill of Rights says what it must not do to the people.</p>
      <p>This chapter reads the ten, shows how any amendment is added, and asks what it means to be a citizen, with rights and responsibilities.</p>`,
    cam: TEN, lit: 'first', look: { first: 1, accused: 1, other: 1 }, scene: 'ten',
    fig: 'The ten amendments',
  },
  {
    kicker: '5.1', title: 'Adding a Bill of Rights', sub: '1789–1791',
    body: `
      <p class="lede">The Anti-Federalists had demanded a bill of rights. Federalists promised one to win ratification, and kept the promise.</p>
      <p>In 1789, in the first Congress, <b>James Madison</b> drafted amendments drawn from state constitutions and from Virginia’s Declaration of Rights. On ${M.BOR.passed}, Congress sent ${M.BOR.proposed} amendments to the states.</p>
      <p>By then there were ${M.BOR.states} states, so three-fourths of them, ${M.needOf(M.BOR.states, 3 / 4)}, had to ratify. On ${M.BOR.ratified}, the ${M.BOR.kept} that became the Bill of Rights were ratified. (One of the other two was finally ratified in 1992, as the 27th Amendment.)</p>
      <p>The Bill of Rights first limited only the national government. After the Civil War, the Fourteenth Amendment said no state may take away life, liberty or property “without due process of law,” and the courts later applied most of the Bill of Rights to the states too.</p>`,
    cam: TEN, lit: 'other', look: { first: 1, accused: 1, other: 1 }, scene: 'ten',
    fig: 'The Bill of Rights, ratified 1791',
  },
  {
    kicker: '5.2', title: 'The First Amendment', sub: 'five freedoms',
    body: `
      <p class="lede">The First Amendment protects five freedoms in one sentence:</p>
      <blockquote>“${M.FIRST}”</blockquote>
      <table class="data"><tr><th>freedom</th><th>what it protects</th></tr>
        ${row('religion', 'the government may not set up an official church, or stop people from practicing their faith')}
        ${row('speech', 'saying what you think, even criticizing the government')}
        ${row('press', 'newspapers and other media publishing without the government’s approval')}
        ${row('assembly', 'gathering peacefully, as in a meeting or a protest march')}
        ${row('petition', 'asking the government to fix a problem')}</table>
      <p>These rights have limits. Courts have ruled, for example, that the government may punish speech that threatens violence, and people can be sued for lies that damage someone’s reputation. But it may not punish people simply for unpopular ideas.</p>`,
    cam: { target: [ST.five, 2.2, 0], az: 0, el: 12, dist: 46 }, lit: 'freedoms', look: {}, scene: 'five',
    fig: 'Five freedoms',
  },
  {
    kicker: '5.3', title: 'Rights of people accused of crimes', sub: 'Amendments IV, V, VI and VIII',
    body: `
      <p class="lede">Four of the ten protect people the government suspects or accuses of a crime. The colonists remembered British soldiers searching homes and trials without juries.</p>
      <ul class="rules">${group('accused').map(([n, w]) => `<li><b>${n}:</b> ${w}.</li>`).join('')}</ul>
      <p>The Fifth Amendment says no one may be “deprived of life, liberty, or property, without due process of law”: the government must follow fair, set procedures. The Eighth reads:</p>
      <blockquote>“${M.EIGHTH}”</blockquote>
      <p>These rights belong to everyone accused, guilty or innocent. A trial decides guilt; until then, the accused is presumed innocent.</p>`,
    cam: TEN, lit: 'accused', look: { accused: 1 }, scene: 'ten',
    fig: 'Rights of the accused',
  },
  {
    kicker: '5.4', title: 'The other rights', sub: 'Amendments II, III, VII, IX and X',
    body: `
      <ul class="rules">${group('other').map(([n, w]) => `<li><b>${n}:</b> ${w}.</li>`).join('')}</ul>
      <p>The Ninth answers a worry of Madison’s: that listing some rights might suggest people had no others. It says the list is not complete.</p>
      <p>The Tenth sums up federalism:</p>
      <blockquote>“${M.TENTH}”</blockquote>`,
    cam: TEN, lit: 'other', look: { other: 1 }, scene: 'ten',
    fig: 'The other rights',
  },
  {
    kicker: '5.5', title: 'Amending the Constitution', sub: 'Article V',
    body: `
      <p class="lede">The framers knew the Constitution would need changes, so Article V says how to amend it. They made it hard, so that only changes with wide support would pass.</p>
      <ol>
        <li><b>Propose:</b> two-thirds of both houses of Congress vote for it (or two-thirds of the states ask for a national convention, which has never happened).</li>
        <li><b>Ratify:</b> three-fourths of the states approve it.</li>
      </ol>
      <p>Today that means ${M.NEED.house} of ${M.AMEND.house} representatives, ${M.NEED.senate} of ${M.AMEND.senate} senators, and ${M.NEED.states} of ${M.AMEND.states} states. Only ${M.AMEND.total} amendments have been added since 1789. Some later ones:</p>
      <table class="data"><tr><th>amendment</th><th>ratified</th><th>what it did</th></tr>${M.LATER.map(([n, y, w]) => row(n, y, w)).join('')}</table>`,
    cam: { target: [ST.amend - 2.5, 3.2, 0], az: 0, el: 14, dist: 54 }, lit: 'states50', look: {}, scene: 'amend',
    fig: 'Two-thirds, then three-fourths',
  },
  {
    kicker: '5.6', title: 'Citizens: rights and responsibilities', sub: 'by birth or by naturalization',
    body: `
      <p class="lede">Anyone born in the United States is a citizen (the Fourteenth Amendment). Immigrants can become citizens by <b>naturalization</b>.</p>
      <p>To be naturalized, a person must usually be at least ${M.NAT.age}, have lived in the US as a permanent resident for ${M.NAT.years} years (${M.NAT.married} if married to a citizen), pass tests in English and in civics, and take the Oath of Allegiance. The figure walks the path.</p>
      <table class="data"><tr><th>citizens must</th><th>good citizens also</th></tr>
        ${row('obey the laws', 'vote in elections')}
        ${row('pay taxes', 'stay informed about issues')}
        ${row('serve on a jury when called', 'help their community, and speak up')}
        ${row('register for the Selective Service (men 18–25)', 'respect others’ rights and opinions')}</table>
      <p>The Constitution’s promises depend on citizens who use their rights and do their part. The vote is the clearest example: since the 26th Amendment (1971), citizens can vote at 18.</p>`,
    cam: { target: [ST.citizen + 1, 1.4, 0], az: 0, el: 20, dist: 46 }, lit: 'newcitizen', look: {}, scene: 'citizen',
    fig: 'Becoming a citizen',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  first: { text: 'The First Amendment: religion, speech, press, assembly and petition.', facts: () => [['ratified', M.BOR.ratified]] },
  accused: { text: 'Rights of people accused of crimes: Amendments IV, V, VI and VIII.', facts: () => group('accused').map(([n, w]) => [n, w]) },
  other: { text: 'The other rights: Amendments II, III, VII, IX and X.', facts: () => group('other').map(([n, w]) => [n, w]) },
  beam: { text: 'The First Amendment: one sentence, five freedoms.', facts: () => [] },
  freedoms: { text: 'The five freedoms of the First Amendment.', facts: s => [['now', M.FIVE[M.fiveAt(s.c)]]] },
  congress: { text: 'Congress proposes an amendment by a two-thirds vote of each house.', facts: () => [['House', `${M.NEED.house} of ${M.AMEND.house}`], ['Senate', `${M.NEED.senate} of ${M.AMEND.senate}`]] },
  states50: { text: 'Three-fourths of the states must ratify an amendment.', facts: s => [['ratified so far', `${M.statesN(s.c)}`], ['needed', `${M.NEED.states} of ${M.AMEND.states}`]] },
  path: { text: 'Naturalization: the steps an immigrant takes to become a citizen.', facts: () => M.STEPS.map((t, i) => [`step ${i + 1}`, t]) },
  newcitizen: { text: 'An immigrant becoming a citizen.', facts: s => [['steps done', `${Math.min(M.stepNow(s.c), M.STEPS.length)} of ${M.STEPS.length}`]] },
  born: { text: 'Citizens by birth: everyone born in the United States (Fourteenth Amendment).', facts: () => [] },
};
