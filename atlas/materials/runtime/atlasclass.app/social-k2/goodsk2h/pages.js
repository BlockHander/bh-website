// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every price and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.8, dz = 0, az = 0, el = 26 } = {}) => ({ target: [ST[k] + dx, dy, dz], az, el, dist });
const $ = M.money;

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'Needs, wants, goods and services', sub: 'money, choices and saving',
    body: `
      <p class="lede">People buy things with <b>money</b>.</p>
      <p>Here an apple costs ${$(M.PRICE0)}. The buyer gives the seller a quarter. The seller gives the buyer an apple.</p>
      <p>The price is how much money something costs. (The prices in this chapter are made up.)</p>`,
    cam: cam('open', 20), lit: 'apple0', look: {}, scene: 'open',
    fig: `An apple for ${$(M.PRICE0)}`,
  },
  {
    kicker: '5.1', title: 'Needs and wants', sub: 'what we must have, and what we would like',
    body: `
      <p class="lede"><b>Needs</b> are things we must have to live.</p>
      <p>Food, water, clothes and a home are needs.</p>
      <p class="lede"><b>Wants</b> are things we would like to have. We can live without them.</p>
      <p>A toy and a video game are wants.</p>
      <p>Take care of needs first. Then think about wants.</p>`,
    cam: cam('needs', 26, { el: 34 }), lit: 'wants1', look: {}, scene: 'needs',
    fig: 'Sorting needs and wants',
  },
  {
    kicker: '5.2', title: 'Goods and services', sub: 'things we buy, and work done for us',
    body: `
      <p class="lede"><b>Goods</b> are things you can touch and use. Bread, apples and shoes are goods.</p>
      <p class="lede"><b>Services</b> are jobs people do for you. Painting a fence, cutting hair and teaching are services.</p>
      <p>A <b>producer</b> makes goods or gives services. A <b>consumer</b> buys and uses them. You are a consumer!</p>`,
    cam: cam('goods', 27), lit: 'fence2', look: {}, scene: 'goods',
    fig: 'A baker and a painter',
  },
  {
    kicker: '5.3', title: 'Making choices', sub: 'not enough money for everything',
    body: `
      <p class="lede">We cannot have everything we want. So we must <b>choose</b>.</p>
      <p>I have ${$(M.HAVE3)}. The ball costs ${$(M.BALL3)}. The book costs ${$(M.BOOK3)}.</p>
      <p>${$(M.HAVE3)} is enough for one, not both. If I buy the ball, I give up the book.</p>
      <p>Every choice means giving something up.</p>`,
    cam: cam('choice', 19), lit: 'ball3', look: {}, scene: 'choice',
    fig: 'The ball or the book',
  },
  {
    kicker: '5.4', title: 'Earning money', sub: 'people work to earn an income',
    body: `
      <p class="lede">People <b>work</b> at jobs to earn money. The money they earn is called <b>income</b>.</p>
      <p>This worker moves boxes into a store. The pay is ${$(M.PAY4)} for each box. After ${M.BOXES4} boxes, the worker has earned ${$(M.BOXES4 * M.PAY4)}.</p>
      <p>People use their income to buy needs and wants.</p>`,
    cam: cam('earn', 27), lit: 'pay4', look: {}, scene: 'earn',
    fig: `${M.BOXES4} boxes, ${$(M.BOXES4 * M.PAY4)}`,
  },
  {
    kicker: '5.5', title: 'Saving', sub: 'keeping money to use later',
    body: `
      <p class="lede">To <b>save</b> is to keep money to use later.</p>
      <p>A kite costs ${$(M.KITE5)}. Put ${$(M.SAVE5)} in a jar each week. After ${M.WEEKS5} weeks there is ${$(M.KITE5)}: enough for the kite.</p>
      <p>People also save money in a <b>bank</b>. A bank keeps money safe.</p>`,
    cam: cam('save', 20, { dy: 1.0 }), lit: 'coins5', look: {}, scene: 'save',
    fig: 'Saving for a kite',
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  stand0: { text: 'A seller sells apples.', facts: () => [['price', `${$(M.PRICE0)} each`]] },
  buyer0: { text: 'A buyer pays money for goods.', facts: () => [['pays', $(M.PRICE0)]] },
  apple0: { text: 'An apple is a good.', facts: () => [['price', $(M.PRICE0)]] },
  coin0: { text: 'One quarter.', facts: () => [['worth', `${M.VALUE.quarter}¢`]] },
  needs1: { text: 'Needs: we must have them to live.', facts: () => M.NEEDS1.map(n => [n, 'need']) },
  wants1: { text: 'Wants: nice to have.', facts: () => M.WANTS1.map(n => [n, 'want']) },
  baker2: { text: 'The baker is a producer of goods.', facts: s => [['loaves', `${M.loaves2(s.c)}`]] },
  bread2: { text: 'Bread is a good.', facts: s => [['made', `${M.loaves2(s.c)} of ${M.LOAVES2}`]] },
  painter2: { text: 'The painter gives a service.', facts: s => [['boards painted', `${M.painted2(s.c)}`]] },
  fence2: { text: 'Painting the fence is a service.', facts: s => [['painted', `${M.painted2(s.c)} of ${M.BOARDS2}`]] },
  shelf3: { text: 'Two things I want.', facts: () => [['ball', $(M.BALL3)], ['book', $(M.BOOK3)]] },
  ball3: { text: 'My choice.', facts: () => [['costs', $(M.BALL3)]] },
  book3: { text: 'What I give up.', facts: () => [['costs', $(M.BOOK3)]] },
  money3: { text: 'Enough for one thing.', facts: () => [['I have', $(M.HAVE3)], ['both cost', $(M.BALL3 + M.BOOK3)]] },
  work4: { text: 'A job: moving boxes.', facts: s => [['boxes moved', `${M.moved4(s.c)} of ${M.BOXES4}`]] },
  worker4: { text: 'The worker earns income.', facts: s => [['earned', $(M.earned4(s.c))]] },
  pay4: { text: `${$(M.PAY4)} for each box.`, facts: s => [['earned', $(M.earned4(s.c))]] },
  jar5: { text: 'A jar to save in.', facts: s => [['saved', $(M.saved5(s.c))]] },
  coins5: { text: 'One quarter each week.', facts: s => [['week', `${M.week5(s.c)}`], ['saved', $(M.saved5(s.c))]] },
  kite5: { text: 'The goal.', facts: () => [['costs', $(M.KITE5)]] },
  bank5: { text: 'A bank keeps money safe.', facts: () => [['money', 'kept safe']] },
};
export const PRACTICE = {};   // the paid questions are in problems/goodsk2h.mjs
