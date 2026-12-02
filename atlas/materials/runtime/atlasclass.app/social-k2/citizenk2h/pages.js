// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every count and year comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.9, dz = 0, az = 0, el = 26 } = {}) => ({ target: [ST[k] + dx, dy, dz], az, el, dist });
const [A, B] = M.CHOICES2;

export const PAGES = [
  {
    kicker: 'Chapter 6', title: 'Being a good citizen', sub: 'voting, leaders and symbols',
    body: `
      <p class="lede">A <b>citizen</b> is a member of a community or a country.</p>
      <p>Good citizens follow the rules, help others and take care of their community.</p>
      <p>At many schools, the flag goes up each morning.</p>`,
    cam: cam('open', 27, { dy: 1.8, dx: 0.8 }), lit: 'flag0', look: {}, scene: 'open',
    fig: 'The flag goes up',
  },
  {
    kicker: '6.1', title: 'A good citizen', sub: 'honest, fair, kind and helpful',
    body: `
      <p class="lede">Good citizens care about other people.</p>
      <ul class="rules">
        <li><b>Honest:</b> tell the truth.</li>
        <li><b>Fair:</b> take turns and share.</li>
        <li><b>Kind:</b> help someone who needs it.</li>
        <li><b>Responsible:</b> do your jobs, and take care of things.</li>
      </ul>
      <p>A classmate dropped ${M.BOOKS1} books. A helper picks them up and gives them back.</p>`,
    cam: cam('help', 17, { dy: 0.5, el: 30 }), lit: 'helper1', look: {}, scene: 'help',
    fig: 'Lending a hand',
  },
  {
    kicker: '6.2', title: 'Voting', sub: 'one person, one vote',
    body: `
      <p class="lede">When a group must choose, people can <b>vote</b>.</p>
      <p>Each person gets <b>one</b> vote. Every vote counts the same.</p>
      <p>This class votes for a class pet: a ${A} or a ${B}. ${M.VOTERS2} children vote. The ${A} gets ${M.VOTES2[0]} votes. The ${B} gets ${M.VOTES2[1]}.</p>
      <p>The choice with the most votes wins: the ${M.CHOICES2[M.WINNER2]}.</p>`,
    cam: cam('vote', 22, { dy: 1.6 }), lit: 'hamster2', look: {}, scene: 'vote',
    fig: `${A} or ${B}?`,
  },
  {
    kicker: '6.3', title: 'Leaders and government', sub: 'town, state and country',
    body: `
      <p class="lede">A <b>government</b> is the group of people who make laws and run a town, a state or a country.</p>
      <ul class="rules">${M.LEVELS3.map(([lvl, who, where]) => `<li>The <b>${who}</b> leads the ${lvl}${lvl === 'country' ? '. The president works in the White House, in Washington, D.C.' : ''}${lvl === 'state' ? `. Our country has ${M.STATES3} states` : ''}.</li>`).join('')}</ul>
      <p>Government also gives services: roads, schools, parks and firefighters.</p>
      <p>Grown-up citizens vote to choose these leaders.</p>`,
    cam: cam('leaders', 31, { dy: 0.6, el: 30 }), lit: 'pin3', look: {}, scene: 'leaders',
    fig: 'Who leads where',
  },
  {
    kicker: '6.4', title: 'Symbols of our country', sub: 'the flag, and more',
    body: `
      <p class="lede">A <b>symbol</b> is a thing that stands for something else.</p>
      <p>The flag of the United States has ${M.STRIPES4} stripes: ${M.RED4} red and ${M.WHITE4} white. They stand for the ${M.STRIPES4} colonies that became the first states.</p>
      <p>It has ${M.STARS4} white stars on blue: one for each of the ${M.STARS4} states.</p>
      <p>Other symbols: the bald eagle, the Statue of Liberty and the Liberty Bell.</p>`,
    cam: cam('flag', 25, { dy: 2.7, el: 8 }), lit: 'flag4', look: {}, scene: 'flag',
    fig: `${M.STRIPES4} stripes, ${M.STARS4} stars`,
  },
  {
    kicker: '6.5', title: 'Independence Day', sub: 'our country’s birthday',
    body: `
      <p class="lede">The United States has a birthday: <b>July 4</b>.</p>
      <p>On July 4, ${M.Y0}, leaders of the ${M.STRIPES4} colonies said they were free from Great Britain. They wrote it in the <b>Declaration of Independence</b>.</p>
      <p>From ${M.Y0} to ${M.Y1} is ${M.YEARS5} years. In ${M.Y1}, the country turns ${M.YEARS5}.</p>`,
    cam: cam('july', 29, { dx: -1, dy: 0.8, el: 8 }), lit: 'now5', look: {}, scene: 'july',
    fig: `${M.Y0} to ${M.Y1}`,
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  school0: { text: 'Our school.', facts: () => [['flag', 'flies each day']] },
  pole0: { text: 'The flag goes up the pole.', facts: s => [['flag', M.raise0(s.c) > 0.95 ? 'at the top' : 'going up']] },
  flag0: { text: 'The flag of the United States.', facts: () => [['stripes', `${M.STRIPES4}`], ['stars', `${M.STARS4}`]] },
  friend1: { text: 'A classmate who needs help.', facts: () => [['dropped', `${M.BOOKS1} books`]] },
  books1: { text: 'The dropped books.', facts: s => [['books', M.give1(s.c) > 0.99 || M.drop1(s.c) < 0.01 ? 'in hand' : 'on the floor']] },
  helper1: { text: 'A good citizen helps.', facts: () => [['is', 'kind and helpful']] },
  votes2: { text: 'One vote each.', facts: s => [['votes cast', `${M.cast2(s.c)} of ${M.VOTERS2}`]] },
  fish2: { text: `Votes for the ${A}.`, facts: s => [['votes', `${M.tally2(M.cast2(s.c))[0]}`]] },
  hamster2: { text: `Votes for the ${B}.`, facts: s => [['votes', `${M.tally2(M.cast2(s.c))[1]}`]] },
  town3: { text: 'The mayor leads a town or city.', facts: () => [['works in', M.LEVELS3[0][2]]] },
  state3: { text: 'The governor leads a state.', facts: () => [['works in', M.LEVELS3[1][2]], ['states', `${M.STATES3}`]] },
  country3: { text: 'The president leads the country.', facts: () => [['works in', 'the White House']] },
  pin3: { text: 'The leader named now.', facts: s => [[M.LEVELS3[M.level3(s.c)][0], M.LEVELS3[M.level3(s.c)][1]]] },
  flag4: { text: 'Stripes for the 13 colonies; stars for the 50 states.', facts: s => [['stripes', `${M.stripes4(s.c)} of ${M.STRIPES4}`], ['stars', `${M.stars4(s.c)} of ${M.STARS4}`]] },
  line5: { text: `From ${M.Y0} to ${M.Y1}.`, facts: () => [['years', `${M.YEARS5}`]] },
  declaration5: { text: 'The Declaration of Independence.', facts: () => [['adopted', `July 4, ${M.Y0}`]] },
  now5: { text: 'The years since 1776.', facts: s => [['year', `${M.year5(s.c)}`], ['years since', `${M.year5(s.c) - M.Y0}`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/citizenk2h.mjs
