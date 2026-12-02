// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, NP } from './world.js';

const k = n => n.toLocaleString('en-US');
const MAP = { target: NP(-86, 36), az: 0, el: 58, dist: 68 };

export const PAGES = [
  {
    kicker: 'Chapter 9', title: 'The Civil War', sub: '1861–1865',
    body: `
      <p class="lede">From 1861 to 1865 Americans fought each other in the deadliest war in the nation’s history.</p>
      <p>The map shows the sides: the <b>Union</b> (blue), the <b>Confederacy</b> (red), the eleven states that seceded. The pins mark the battles and places in this chapter, blue for Union victories and red for Confederate ones.</p>
      <p>The war began as a fight to save the Union. It became a war to end slavery too, and it ended with the Union restored and four million people free.</p>`,
    cam: MAP, lit: 'confederacy', look: {}, scene: 'map',
    fig: 'The Union and the Confederacy',
  },
  {
    kicker: '9.1', title: 'Fort Sumter and the two sides', sub: 'April 1861',
    body: `
      <p class="lede">On ${M.SUMTER}, Confederate guns fired on Fort Sumter, a Union fort in the harbor of Charleston, South Carolina. The war had begun.</p>
      <p>Lincoln called for volunteers to put down the rebellion, and four more states, Virginia, Arkansas, North Carolina and Tennessee, joined the Confederacy.</p>
      <p>The North had more of almost everything an army needs: about ${M.SIDES.unionPop} million people against about ${M.SIDES.csaPop} million in the South, of whom about ${M.SIDES.enslaved} million were enslaved and would not be allowed to fight. It made about ${M.SIDES.unionMfg}% of the nation’s factory goods and had most of its railroads.</p>
      <p>The South had other advantages. It only had to defend its own land, not conquer, and its soldiers fought for their homes. It had skilled generals such as <b>Robert E. Lee</b>. And it hoped Britain, which bought its cotton, would help it.</p>`,
    cam: { target: [ST.sides, 2.8, 0], az: 0, el: 12, dist: 36 }, lit: 'unionres', look: {}, scene: 'sides',
    fig: 'The two sides, 1861',
  },
  {
    kicker: '9.2', title: 'Strategies and early battles', sub: '1861–1862',
    body: `
      <p class="lede">The Union’s plan was to squeeze the South like a giant snake: the <b>Anaconda Plan</b>.</p>
      <ul class="rules">
        <li>A navy <b>blockade</b> of Southern ports, to stop cotton going out and weapons coming in (the blue ships).</li>
        <li>Control of the <b>Mississippi River</b>, to split the Confederacy in two (the blue line).</li>
        <li>Capture Richmond, Virginia, the Confederate capital.</li>
      </ul>
      <p>The war was not quick. At the first Battle of Bull Run (July 1861), Union soldiers fled back to Washington. At <b>Antietam</b>, Maryland, on ${M.PLACES[2][1]}, about ${k(M.ANTIETAM.casualties)} men were killed, wounded or missing: the bloodiest single day in American history. Lee’s army retreated to Virginia, and that gave Lincoln the chance he had been waiting for.</p>`,
    cam: MAP, lit: 'blockade', look: { anaconda: 1 }, scene: 'map',
    fig: 'The Anaconda Plan',
  },
  {
    kicker: '9.3', title: 'The Emancipation Proclamation', sub: M.EP.date,
    body: `
      <p class="lede">After Antietam, Lincoln announced that on ${M.EP.date} he would free the enslaved people in the states still in rebellion.</p>
      <p>The Proclamation declared that</p>
      <blockquote>“${M.FREE}.”</blockquote>
      <p>It applied only to the Confederate states (red). It did not free enslaved people in the border states that stayed loyal (dark), because Lincoln could not risk losing them. At first it freed few people, since the Union did not control the South. But every advance of the Union army now brought freedom, and the war became a fight against slavery.</p>
      <p>It also let Black men join the Union army and navy. About ${k(M.EP.soldiers)} Black soldiers served in the army, about ${M.EP.share}% of it, such as the 54th Massachusetts.</p>`,
    cam: MAP, lit: 'confederacy', look: { emancip: 1 }, scene: 'map',
    fig: 'Where the Proclamation applied',
  },
  {
    kicker: '9.4', title: 'Gettysburg and Vicksburg', sub: 'the turning point, July 1863',
    body: `
      <p class="lede">In July 1863 the Union won two great victories, a day apart.</p>
      <p>At <b>Gettysburg</b>, Pennsylvania (${M.PLACES[3][1]}), Lee’s invasion of the North was stopped; he never invaded again. At <b>Vicksburg</b>, Mississippi, Ulysses S. Grant’s long siege ended on ${M.PLACES[4][1]}, and the Union controlled the whole Mississippi River. The Confederacy was cut in two.</p>
      <p>On ${M.GA.date}, Lincoln spoke at the new cemetery at Gettysburg. His speech took about two minutes. It began:</p>
      <blockquote>“${M.SCORE}”</blockquote>
      <p>“Four score and seven years” is 87 years: ${1863} − 87 = ${M.scoreYear()}, the Declaration of Independence. Lincoln ended by asking Americans to resolve</p>
      <blockquote>“${M.PEOPLE}”</blockquote>`,
    cam: { target: NP(-84, 37), az: 0, el: 58, dist: 54 }, lit: 'battles', look: {}, scene: 'map',
    fig: 'Gettysburg and Vicksburg, July 1863',
  },
  {
    kicker: '9.5', title: 'The end of the war', sub: '1864–1865',
    body: `
      <p class="lede">Lincoln made Grant commander of all the Union armies. Grant fought Lee in Virginia without letup, while General William Tecumseh Sherman marched through Georgia.</p>
      <p>Sherman took Atlanta in September 1864, helping Lincoln win reelection in ${M.END.reelected}. Then his army marched to the sea at Savannah, destroying railroads, farms and supplies: <b>total war</b>, aimed at the South’s ability to fight, not just its armies (the blue line).</p>
      <p>On ${M.END.appomattox}, Lee surrendered to Grant at <b>Appomattox Court House</b>, Virginia. Five days later, on ${M.END.shot}, Lincoln was shot by John Wilkes Booth at Ford’s Theatre; he died the next morning.</p>
      <p>The war saved the Union and ended slavery. Its cost was terrible: about ${k(M.END.deaths)} soldiers died by the long-used count, and a 2011 study estimated about ${k(M.END.newer)}. Much of the South lay in ruins.</p>`,
    cam: { target: NP(-81, 35), az: 0, el: 58, dist: 46 }, lit: 'march', look: { end: 1 }, scene: 'map',
    fig: 'Sherman’s march and Appomattox',
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: 'North America as paper relief.', facts: () => [] },
  confederacy: { text: 'The Confederate States of America: eleven states that seceded.', facts: () => [['states', `${M.SIDES.csaStates}`], ['capital', 'Richmond, Virginia'], ['president', 'Jefferson Davis']] },
  union: { text: 'The Union: the states that stayed loyal, and the western territories.', facts: () => [['states', `${M.SIDES.unionStates}`], ['president', 'Abraham Lincoln']] },
  border: { text: 'The border states: slave states that stayed in the Union. The Emancipation Proclamation did not apply there.', facts: () => [] },
  blockade: { text: 'The Anaconda Plan: blockade the coast and take the Mississippi.', facts: () => [['Mississippi in Union hands', M.PLACES[4][1]]] },
  battles: { text: 'Battles and places of the war.', facts: () => M.PLACES.map(([n, d]) => [n, d]) },
  march: { text: 'Sherman’s march from Atlanta to the sea, and north through the Carolinas.', facts: () => [['began', 'November 1864']] },
  resources: { text: 'People and factory goods on each side in 1861.', facts: () => [] },
  unionres: { text: 'The Union.', facts: () => [['people', `about ${M.SIDES.unionPop} million`], ['factory goods', `about ${M.SIDES.unionMfg}%`]] },
  csares: { text: 'The Confederacy. The dark part of its bar is enslaved people.', facts: () => [['people', `about ${M.SIDES.csaPop} million`], ['enslaved', `about ${M.SIDES.enslaved} million`], ['factory goods', `about ${100 - M.SIDES.unionMfg}%`]] },
};
