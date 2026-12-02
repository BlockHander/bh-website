// Economics, page by page: text on the left; for the figure the camera, the one lit thing and which scene's readout
// shows. Every number comes from model.js; the people and prices are made up.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (k, dist = 40, el = 36) => ({ target: [ST[k], 0.7, 0.2], az: 0, el, dist: dist * 0.72 });

export const PAGES = [
  {
    kicker: 'Chapter 7', title: 'Economics', sub: 'producers, consumers, choices and trade',
    body: `
      <p class="lede"><b>Economics</b> is about how people use what they have to get what they need and want.</p>
      <p>On this street, a baker makes bread and sells it for $${M.PRICE} a loaf. Customers line up, pay and take a loaf home. Next door, a barber cuts hair.</p>
      <p>Every day, people decide what to make, what to buy and what to save. This chapter looks at those choices.</p>`,
    cam: cam('market', 44), lit: 'bakery', look: {}, scene: 'market',
    fig: 'A market street',
  },
  {
    kicker: '7.1 · Grade 3', title: 'Goods and services', sub: 'producers make them; consumers use them',
    body: `
      <p class="lede">A <b>good</b> is a thing you can touch, like a loaf of bread. A <b>service</b> is work someone does for you, like a haircut.</p>
      <ul class="rules">
        <li>A <b>producer</b> makes goods or provides services: the baker, the barber.</li>
        <li>A <b>consumer</b> buys and uses them: the customers.</li>
      </ul>
      <p>Most people are both. The baker is a producer at work, and a consumer at the barbershop.</p>`,
    cam: cam('market', 44), lit: 'barber', look: {}, scene: 'market',
    fig: 'A good and a service',
  },
  {
    kicker: '7.2 · Grade 3', title: 'Resources', sub: 'what it takes to make something',
    body: `
      <p class="lede">To make a good or give a service, producers use <b>resources</b>. There are three kinds:</p>
      ${rows(['kind', 'what it is', 'making a table'], M.RESOURCES)}
      <p>The figure follows one log from the forest, through the workshop, to a finished table.</p>`,
    cam: cam('res', 42), lit: 'human', look: {}, scene: 'res',
    fig: 'From tree to table',
  },
  {
    kicker: '7.3 · Grade 3', title: 'Scarcity and choices', sub: 'you can’t have everything',
    body: `
      <p class="lede">People want more things than they can have. Money, time and resources are limited. This is called <b>scarcity</b>.</p>
      <p>So people must make <b>choices</b>. Maya has $${M.MONEY}. A book costs $${M.BOOK} and a kite costs $${M.KITE}. She can buy one, not both.</p>
      <p>She chooses the book. The kite is what she gave up: her <b>opportunity cost</b>, the next best thing you give up when you choose.</p>`,
    cam: cam('choice', 34, 34), lit: 'kite', look: {}, scene: 'choice',
    fig: 'One choice, and the thing given up',
  },
  {
    kicker: '7.4 · Grade 4', title: 'Specialization and trade', sub: 'do what you do best, then swap',
    body: `
      <p class="lede">Ana and Ben make bracelets and cards. Each is faster at one thing:</p>
      ${rows(['in one hour', 'bracelets', 'cards'], [['Ana', M.ANA.bracelets, M.ANA.cards], ['Ben', M.BEN.bracelets, M.BEN.cards]])}
      <p>If each spends half an hour on each, together they make ${M.HALF.bracelets} bracelets and ${M.HALF.cards} cards.</p>
      <p>If each spends the whole hour on what they do best, they make ${M.SPEC.bracelets} bracelets and ${M.SPEC.cards} cards. Then they <b>trade</b>: ${M.TRADE} bracelets for ${M.TRADE} cards. Both end up with more.</p>
      <p>Doing one job well is called <b>specialization</b>. Regions and countries specialize and trade too.</p>`,
    cam: cam('trade', 38), lit: 'bracelets', look: {}, scene: 'trade',
    fig: 'Specialize, then trade',
  },
  {
    kicker: '7.5 · Grade 4', title: 'Money and saving', sub: 'easier trading, and saving for later',
    body: `
      <p class="lede">Long ago, people <b>bartered</b>: they traded goods for goods. But a baker who wanted shoes had to find a shoemaker who wanted bread.</p>
      <p><b>Money</b> makes trading easier. Everyone accepts it, so you can sell to one person and buy from another.</p>
      <p>Money you don’t spend now is <b>savings</b>. If you save $${M.WEEKLY} a week for ${M.WEEKS} weeks, you have ${M.WEEKS} × $${M.WEEKLY} = $${M.SAVED}.</p>
      <p>A <b>bank</b> keeps savings safe. It pays a little extra, called <b>interest</b>, and lends money to people and businesses.</p>`,
    cam: cam('money', 32, 30), lit: 'saved', look: {}, scene: 'money',
    fig: 'Saving week by week',
  },
];

const c = s => s.c;
export const PLATES = {
  street: { text: 'A street of shops: producers selling to consumers.', facts: () => [['shops', '2']] },
  bakery: { text: 'The bakery makes a good: bread.', facts: s => [['price', `$${M.PRICE} a loaf`], ['sold', `${M.sold(c(s))} of ${M.BUYERS}`], ['taken in', `$${M.PRICE * M.sold(c(s))}`]] },
  barber: { text: 'The barber provides a service: a haircut.', facts: () => [['kind', 'service']] },
  workshop: { text: 'A workshop where tables are made.', facts: () => [['kinds of resources', String(M.RESOURCES.length)]] },
  natural: { text: 'Natural resources come from nature: trees, water, soil.', facts: () => [['here', 'the trees']] },
  human: { text: 'Human resources are people’s work and skills.', facts: () => [['here', 'the carpenter']] },
  capital: { text: 'Capital resources are things made to make other things: tools, machines, buildings.', facts: () => [['here', 'the saw and the workshop']] },
  table: { text: 'The good the resources made.', facts: s => [['made', `${Math.round(100 * M.made(c(s)))}%`]] },
  wallet: { text: `Maya’s money: $${M.MONEY}.`, facts: () => [['money', `$${M.MONEY}`]] },
  book: { text: 'The book: the thing she chose.', facts: () => [['price', `$${M.BOOK}`]] },
  kite: { text: 'The kite: the next best choice, given up. That is the opportunity cost.', facts: () => [['price', `$${M.KITE}`]] },
  tables: { text: 'Ana and Ben, each making what they make best.', facts: () => [['Ana, one hour', `${M.ANA.bracelets} bracelets or ${M.ANA.cards} cards`], ['Ben, one hour', `${M.BEN.bracelets} bracelets or ${M.BEN.cards} cards`]] },
  bracelets: { text: `Ana spends the hour on bracelets: ${M.SPEC.bracelets}. She trades ${M.TRADE} to Ben.`, facts: () => [['made', String(M.SPEC.bracelets)], ['traded', String(M.TRADE)]] },
  cards: { text: `Ben spends the hour on cards: ${M.SPEC.cards}. He trades ${M.TRADE} to Ana.`, facts: () => [['made', String(M.SPEC.cards)], ['traded', String(M.TRADE)]] },
  jar: { text: 'A savings jar.', facts: () => [['each week', `$${M.WEEKLY}`]] },
  saved: { text: 'The money saved so far.', facts: s => [['week', String(M.week(c(s)))], ['saved', `$${M.week(c(s)) * M.WEEKLY}`]] },
  bank: { text: 'A bank keeps money safe, pays interest on savings and makes loans.', facts: () => [['pays', 'interest']] },
};
