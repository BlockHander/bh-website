// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every price and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.8, dz = 0, az = 0, el = 26 } = {}) => ({ target: [ST[k] + dx, dy, dz], az, el, dist });
const $ = M.money;

export const PAGES = [
  {
    kicker: "第 5 章", title: "需要、想要、商品与服务", sub: "钱、选择和储蓄",
    body: `
      <p class="lede">人们用<b>钱</b>买东西。</p>
      <p>这里，一个苹果的价钱是 ${$(M.PRICE0)}。买家给卖家 1 枚 quarter 硬币。卖家给买家一个苹果。</p>
      <p>价格就是一样东西要花多少钱。（这一章里的价格都是编出来的。）</p>`,
    cam: cam('open', 20), lit: 'apple0', look: {}, scene: 'open',
    fig: `${$(M.PRICE0)}买一个苹果`,
  },
  {
    kicker: '5.1', title: "需要和想要", sub: "我们必须有的，和我们希望有的",
    body: `
      <p class="lede"><b>需要</b>是我们为了生存必须有的东西。</p>
      <p>食物、水、衣服和住所是需要。</p>
      <p class="lede"><b>想要</b>是我们希望拥有的东西。没有它们我们也能活。</p>
      <p>玩具和电子游戏是想要。</p>
      <p>先满足需要，再想想想要。</p>`,
    cam: cam('needs', 26, { el: 34 }), lit: 'wants1', look: {}, scene: 'needs',
    fig: "把需要和想要分类",
  },
  {
    kicker: '5.2', title: "商品和服务", sub: "我们买的东西，和别人为我们做的事",
    body: `
      <p class="lede"><b>商品</b>是你能摸到、能用的东西。面包、苹果和鞋子是商品。</p>
      <p class="lede"><b>服务</b>是别人为你做的事。刷栅栏、理发和教书是服务。</p>
      <p><b>生产者</b>制造商品或提供服务。<b>消费者</b>购买并使用它们。你就是一位消费者！</p>`,
    cam: cam('goods', 27), lit: 'fence2', look: {}, scene: 'goods',
    fig: "一位面包师和一位油漆工",
  },
  {
    kicker: '5.3', title: "做选择", sub: "钱不够买所有东西",
    body: `
      <p class="lede">我们不能拥有想要的一切。所以必须<b>选择</b>。</p>
      <p>我有 ${$(M.HAVE3)}。球的价钱是 ${$(M.BALL3)}。书的价钱是 ${$(M.BOOK3)}。</p>
      <p>${$(M.HAVE3)} 够买一样，不够买两样。如果我买球，就要放弃书。</p>
      <p>每个选择都意味着放弃一些东西。</p>`,
    cam: cam('choice', 19), lit: 'ball3', look: {}, scene: 'choice',
    fig: "买球还是买书",
  },
  {
    kicker: '5.4', title: "赚钱", sub: "人们工作来赚取收入",
    body: `
      <p class="lede">人们做<b>工作</b>来赚钱。他们赚到的钱叫<b>收入</b>。</p>
      <p>这位工人把箱子搬进商店。每搬一个箱子，报酬是 ${$(M.PAY4)}。搬了 ${M.BOXES4} 个箱子后，工人赚了 ${$(M.BOXES4 * M.PAY4)}。</p>
      <p>人们用收入来买需要的和想要的东西。</p>`,
    cam: cam('earn', 27), lit: 'pay4', look: {}, scene: 'earn',
    fig: `${M.BOXES4} 个箱子，${$(M.BOXES4 * M.PAY4)}`,
  },
  {
    kicker: '5.5', title: "储蓄", sub: "把钱留着以后用",
    body: `
      <p class="lede"><b>储蓄</b>就是把钱留着以后用。</p>
      <p>一只风筝的价钱是 ${$(M.KITE5)}。每周往罐子里放 ${$(M.SAVE5)}。过了 ${M.WEEKS5} 周，罐子里有 ${$(M.KITE5)}：够买风筝了。</p>
      <p>人们也把钱存在<b>银行</b>里。银行帮人把钱保管好。</p>`,
    cam: cam('save', 20, { dy: 1.0 }), lit: 'coins5', look: {}, scene: 'save',
    fig: "为一只风筝存钱",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  stand0: { text: "卖家卖苹果。", facts: () => [['price', `${$(M.PRICE0)} each`]] },
  buyer0: { text: "买家付钱买商品。", facts: () => [['pays', $(M.PRICE0)]] },
  apple0: { text: "苹果是一种商品。", facts: () => [['price', $(M.PRICE0)]] },
  coin0: { text: "1 枚 quarter 硬币。", facts: () => [['worth', `${M.VALUE.quarter}¢`]] },
  needs1: { text: "需要：我们为了生存必须有。", facts: () => M.NEEDS1.map(n => [n, 'need']) },
  wants1: { text: "想要：有了更好。", facts: () => M.WANTS1.map(n => [n, 'want']) },
  baker2: { text: "面包师是商品的生产者。", facts: s => [['loaves', `${M.loaves2(s.c)}`]] },
  bread2: { text: "面包是一种商品。", facts: s => [['made', `${M.loaves2(s.c)} of ${M.LOAVES2}`]] },
  painter2: { text: "油漆工提供一项服务。", facts: s => [["已刷的木板", `${M.painted2(s.c)}`]] },
  fence2: { text: "刷栅栏是一项服务。", facts: s => [['painted', `${M.painted2(s.c)} of ${M.BOARDS2}`]] },
  shelf3: { text: "我想要的两样东西。", facts: () => [['ball', $(M.BALL3)], ['book', $(M.BOOK3)]] },
  ball3: { text: "我的选择。", facts: () => [['costs', $(M.BALL3)]] },
  book3: { text: "我放弃的。", facts: () => [['costs', $(M.BOOK3)]] },
  money3: { text: "只够买一样东西。", facts: () => [["我有", $(M.HAVE3)], ["两样一共要", $(M.BALL3 + M.BOOK3)]] },
  work4: { text: "一份工作：搬箱子。", facts: s => [["已搬的箱子", `${M.moved4(s.c)} of ${M.BOXES4}`]] },
  worker4: { text: "工人赚到了收入。", facts: s => [['earned', $(M.earned4(s.c))]] },
  pay4: { text: `每个箱子 ${$(M.PAY4)}。`, facts: s => [['earned', $(M.earned4(s.c))]] },
  jar5: { text: "一个存钱的罐子。", facts: s => [['saved', $(M.saved5(s.c))]] },
  coins5: { text: "每周 1 枚 quarter 硬币。", facts: s => [['week', `${M.week5(s.c)}`], ['saved', $(M.saved5(s.c))]] },
  kite5: { text: "目标。", facts: () => [['costs', $(M.KITE5)]] },
  bank5: { text: "银行帮人把钱保管好。", facts: () => [['money', "保管好"]] },
};
export const PRACTICE = {};   // the paid questions are in problems/goodsk2h.mjs
