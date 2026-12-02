// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every price and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.8, dz = 0, az = 0, el = 26 } = {}) => ({ target: [ST[k] + dx, dy, dz], az, el, dist });
const $ = M.money;

export const PAGES = [
  {
    kicker: "第 5 章", title: "需要、想要、商品與服務", sub: "錢、選擇和儲蓄",
    body: `
      <p class="lede">人們用<b>錢</b>買東西。</p>
      <p>在這裡，一顆蘋果要 ${$(M.PRICE0)}。買的人給賣的人一枚 quarter。賣的人給買的人一顆蘋果。</p>
      <p>價錢就是一樣東西要花多少錢。（這一章的價錢都是編出來的。）</p>`,
    cam: cam('open', 20), lit: 'apple0', look: {}, scene: 'open',
    fig: `一顆蘋果 ${$(M.PRICE0)}`,
  },
  {
    kicker: '5.1', title: "需要與想要", sub: "我們一定要有的，和我們想要的",
    body: `
      <p class="lede"><b>需要</b>是我們一定要有才能活下去的東西。</p>
      <p>食物、水、衣服和房子是需要。</p>
      <p class="lede"><b>想要</b>是我們希望擁有的東西。沒有它們，我們也能活。</p>
      <p>玩具和電玩是想要。</p>
      <p>先照顧需要。然後再想想想要。</p>`,
    cam: cam('needs', 26, { el: 34 }), lit: 'wants1', look: {}, scene: 'needs',
    fig: "把需要和想要分類",
  },
  {
    kicker: '5.2', title: "商品與服務", sub: "我們買的東西，和別人為我們做的事",
    body: `
      <p class="lede"><b>商品</b>是你可以摸到、可以使用的東西。麵包、蘋果和鞋子是商品。</p>
      <p class="lede"><b>服務</b>是別人為你做的工作。油漆柵欄、剪頭髮和教書是服務。</p>
      <p><b>生產者</b>製造商品，或提供服務。<b>消費者</b>購買並使用它們。你就是消費者！</p>`,
    cam: cam('goods', 27), lit: 'fence2', look: {}, scene: 'goods',
    fig: "一位麵包師傅和一位油漆工",
  },
  {
    kicker: '5.3', title: "做選擇", sub: "錢不夠買所有東西",
    body: `
      <p class="lede">我們不能擁有所有想要的東西。所以我們必須<b>選擇</b>。</p>
      <p>我有 ${$(M.HAVE3)}。球要 ${$(M.BALL3)}。書要 ${$(M.BOOK3)}。</p>
      <p>${$(M.HAVE3)} 只夠買一樣，不夠買兩樣。如果我買球，就要放棄書。</p>
      <p>每個選擇都表示要放棄一些東西。</p>`,
    cam: cam('choice', 19), lit: 'ball3', look: {}, scene: 'choice',
    fig: "球還是書",
  },
  {
    kicker: '5.4', title: "賺錢", sub: "人們工作賺取收入",
    body: `
      <p class="lede">人們在工作上<b>工作</b>來賺錢。他們賺到的錢叫做<b>收入</b>。</p>
      <p>這位工人把箱子搬進一間商店。工資是每個箱子 ${$(M.PAY4)}。搬了 ${M.BOXES4} 個箱子後，工人賺了 ${$(M.BOXES4 * M.PAY4)}。</p>
      <p>人們用收入買需要和想要的東西。</p>`,
    cam: cam('earn', 27), lit: 'pay4', look: {}, scene: 'earn',
    fig: `${M.BOXES4} 個箱子，${$(M.BOXES4 * M.PAY4)}`,
  },
  {
    kicker: '5.5', title: "儲蓄", sub: "把錢留著以後用",
    body: `
      <p class="lede"><b>儲蓄</b>就是把錢留著，以後再用。</p>
      <p>一隻風箏要 ${$(M.KITE5)}。每週放 ${$(M.SAVE5)} 進罐子裡。${M.WEEKS5} 週後有 ${$(M.KITE5)}：夠買風箏了。</p>
      <p>人們也把錢存在<b>銀行</b>。銀行把錢保管得很安全。</p>`,
    cam: cam('save', 20, { dy: 1.0 }), lit: 'coins5', look: {}, scene: 'save',
    fig: "為風箏存錢",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  stand0: { text: "賣的人賣蘋果。", facts: () => [['price', `${$(M.PRICE0)} each`]] },
  buyer0: { text: "買的人付錢買商品。", facts: () => [['pays', $(M.PRICE0)]] },
  apple0: { text: "蘋果是商品。", facts: () => [['price', $(M.PRICE0)]] },
  coin0: { text: "一枚 quarter。", facts: () => [['worth', `${M.VALUE.quarter}¢`]] },
  needs1: { text: "需要：我們一定要有，才能活下去。", facts: () => M.NEEDS1.map(n => [n, 'need']) },
  wants1: { text: "想要：有了很好。", facts: () => M.WANTS1.map(n => [n, 'want']) },
  baker2: { text: "麵包師傅是商品的生產者。", facts: s => [['loaves', `${M.loaves2(s.c)}`]] },
  bread2: { text: "麵包是商品。", facts: s => [['made', `${M.loaves2(s.c)} of ${M.LOAVES2}`]] },
  painter2: { text: "油漆工提供服務。", facts: s => [["已漆的木板", `${M.painted2(s.c)}`]] },
  fence2: { text: "油漆柵欄是服務。", facts: s => [['painted', `${M.painted2(s.c)} of ${M.BOARDS2}`]] },
  shelf3: { text: "我想要的兩樣東西。", facts: () => [['ball', $(M.BALL3)], ['book', $(M.BOOK3)]] },
  ball3: { text: "我的選擇。", facts: () => [['costs', $(M.BALL3)]] },
  book3: { text: "我放棄的東西。", facts: () => [['costs', $(M.BOOK3)]] },
  money3: { text: "只夠買一樣東西。", facts: () => [["我有", $(M.HAVE3)], ["兩樣合起來要", $(M.BALL3 + M.BOOK3)]] },
  work4: { text: "一份工作：搬箱子。", facts: s => [["搬好的箱子", `${M.moved4(s.c)} of ${M.BOXES4}`]] },
  worker4: { text: "工人賺到收入。", facts: s => [['earned', $(M.earned4(s.c))]] },
  pay4: { text: `每個箱子 ${$(M.PAY4)}。`, facts: s => [['earned', $(M.earned4(s.c))]] },
  jar5: { text: "存錢的罐子。", facts: s => [['saved', $(M.saved5(s.c))]] },
  coins5: { text: "每週一枚 quarter。", facts: s => [['week', `${M.week5(s.c)}`], ['saved', $(M.saved5(s.c))]] },
  kite5: { text: "目標。", facts: () => [['costs', $(M.KITE5)]] },
  bank5: { text: "銀行把錢保管得很安全。", facts: () => [['money', "保管得很安全"]] },
};
export const PRACTICE = {};   // the paid questions are in problems/goodsk2h.mjs
