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
    kicker: 'Chapter 10', title: 'Reconstruction', sub: '1865–1877',
    body: `
      <p class="lede">After the war, the nation had to answer hard questions. How would the Southern states return to the Union? And what would freedom mean for four million people who had been enslaved?</p>
      <p>The years from 1865 to 1877 are called <b>Reconstruction</b>. Its greatest results were three amendments to the Constitution, the tablets in the figure:</p>
      <table class="data"><tr><th>amendment</th><th>ratified</th><th>what it did</th></tr>${M.AMENDS.map(([n, , r, w]) => row(n, r, w)).join('')}</table>
      <p>Its greatest failure was that, by 1877, most of these promises were no longer enforced in the South.</p>`,
    cam: AMC, lit: 'a14', look: {}, scene: 'amend',
    fig: 'The Reconstruction amendments',
  },
  {
    kicker: '10.1', title: 'The Thirteenth Amendment', sub: 'the end of slavery, 1865',
    body: `
      <p class="lede">The Emancipation Proclamation was a war measure, and it did not cover the border states. To end slavery for good, it had to be written into the Constitution.</p>
      <p>Congress passed the Thirteenth Amendment on ${A13[1]}, and it was ratified on ${A13[2]}:</p>
      <blockquote>“${A13[4]}”</blockquote>
      <p>About four million people were now free. Many set out to find family members who had been sold away, married legally, started churches, and sought land and schooling.</p>`,
    cam: AMC, lit: 'a13', look: { f13: 1 }, scene: 'amend',
    fig: 'The 13th Amendment',
  },
  {
    kicker: '10.2', title: 'Two plans for Reconstruction', sub: 'the president against Congress',
    body: `
      <p class="lede">Lincoln wanted to bring the South back quickly and gently. After his murder, President <b>Andrew Johnson</b>, a Southerner, followed a lenient plan.</p>
      <p>Southern states elected many former Confederate leaders and passed <b>Black Codes</b>, laws that limited where freed people could live and work and forced many back onto plantations.</p>
      <p>The <b>Radical Republicans</b> in Congress, such as Thaddeus Stevens, wanted to punish the leaders of the rebellion and protect the rights of freed people. Congress had already created the <b>Freedmen’s Bureau</b> (${M.BUREAU}), which gave food and medical care and founded schools. In ${M.ACTS}, Congress passed the Reconstruction Acts: the South was divided into ${M.DISTRICTS} military districts, and each state had to give Black men the vote and ratify the Fourteenth Amendment before it could return to Congress.</p>
      <p>When Johnson fought Congress, the House <b>impeached</b> him in ${M.IMPEACH.year}. The Senate vote was ${M.IMPEACH.guilty} to ${M.IMPEACH.notGuilty}, one vote short of the ${M.twoThirds(M.IMPEACH.guilty + M.IMPEACH.notGuilty)} needed to remove him.</p>
      <p>The map shows each state rising as it was readmitted to Congress, from Tennessee in 1866 to Georgia in 1870.</p>`,
    cam: MAP, lit: 'readmitted', look: {}, scene: 'south',
    fig: 'The Southern states readmitted, 1866–1870',
  },
  {
    kicker: '10.3', title: 'The Fourteenth and Fifteenth Amendments', sub: 'citizenship and the vote',
    body: `
      <p class="lede">Two more amendments tried to make freedom secure.</p>
      <p>The <b>Fourteenth</b> (ratified ${A14[2]}) overturned the Dred Scott decision:</p>
      <blockquote>“${A14[4]}”</blockquote>
      <p>It also says no state may deny any person “due process of law” or “${M.EQUAL}.” These words have been used ever since to protect the rights of Americans, from school desegregation to today.</p>
      <p>The <b>Fifteenth</b> (ratified ${A15[2]}) protected the vote:</p>
      <blockquote>“${A15[4]}.”</blockquote>
      <p>It did not mention sex. Women’s rights leaders such as Elizabeth Cady Stanton and Susan B. Anthony were bitterly disappointed; women waited until the 19th Amendment (1920).</p>`,
    cam: AMC, lit: 'a15', look: { f14: 1 }, scene: 'amend',
    fig: 'The 14th and 15th Amendments',
  },
  {
    kicker: '10.4', title: 'New lives, and sharecropping', sub: 'freedom and its limits',
    body: `
      <p class="lede">For the first time, Black Southerners voted and held office. Hundreds served in state legislatures, and on ${M.REVELS.date}, <b>Hiram Revels</b> of ${M.REVELS.state} became the first Black United States senator.</p>
      <p>Freed people built schools and churches; colleges such as Howard and Fisk were founded. But most had no land. Congress never gave them the farms many hoped for, so many became <b>sharecroppers</b>: they farmed a landowner’s land and paid with a share of the crop.</p>
      <p>The figure follows a made-up example. A family grows ${M.SHARE.bales} bales of cotton. The landowner takes half, ${M.ownerBales()} bales. The family owes the store ${M.SHARE.store} bales’ worth for food and supplies bought on credit. They keep ${M.kept()}, not enough to get ahead, so next year they borrow again. Many families were trapped in debt year after year.</p>`,
    cam: { target: [ST.share, 1.2, 0], az: 0, el: 26, dist: 40 }, lit: 'family', look: {}, scene: 'share',
    fig: 'A sharecropper’s year (made-up example)',
  },
  {
    kicker: '10.5', title: 'The end of Reconstruction', sub: `1877, and after`,
    body: `
      <p class="lede">White Southerners who opposed Reconstruction fought it, often with violence.</p>
      <p>Groups such as the <b>Ku Klux Klan</b> terrorized Black voters and their white allies. Congress passed laws against the Klan, but over time Northerners lost interest, an economic depression began in 1873, and Democrats who opposed Reconstruction won back state after state. Watch the states turn dark.</p>
      <p>The presidential election of ${M.END.election} was disputed. In the <b>Compromise of ${M.END.compromise}</b>, Democrats let Republican Rutherford B. Hayes become president, and federal troops were withdrawn from the South. Reconstruction was over.</p>
      <p>Southern states then passed <b>Jim Crow</b> laws that segregated Black and white people, and used poll taxes, literacy tests and violence to keep Black men from voting. In 1896, in Plessy v. Ferguson, the Supreme Court allowed “separate but equal” facilities. The promises of the Fourteenth and Fifteenth Amendments would not be enforced in the South until the civil rights movement of the 1950s and 1960s.</p>`,
    cam: MAP, lit: 'redeemed', look: { end: 1 }, scene: 'south',
    fig: 'Reconstruction ends, state by state',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const am = ([n, p, r, w]) => [`a${n}`, { text: `The ${n}th Amendment: ${w}.`, facts: () => [['passed by Congress', p], ['ratified', r]] }];
export const PLATES = {
  ...Object.fromEntries(M.AMENDS.map(am)),
  land: { text: 'The former Confederate states.', facts: s => [['year', `${Math.floor(M.reYear(s.c))}`]] },
  readmitted: { text: 'States readmitted to Congress.', facts: s => [['so far', `${M.readmitted(M.reYear(s.c))} of ${M.STATES.length}`]] },
  redeemed: { text: 'States where Democrats who opposed Reconstruction had won back control.', facts: s => [['so far', `${M.redeemed(M.reYear(s.c))} of ${M.STATES.length}`]] },
  owner: { text: 'The landowner’s share: half the crop.', facts: () => [['bales', `${M.ownerBales()}`]] },
  store: { text: 'The store’s share: food and supplies bought on credit during the year.', facts: () => [['bales', `${M.SHARE.store}`]] },
  family: { text: 'What the family keeps.', facts: () => [['bales', `${M.kept()} of ${M.SHARE.bales}`]] },
  crop: { text: 'The year’s cotton crop, in a made-up example.', facts: () => [['bales', `${M.SHARE.bales}`]] },
};
