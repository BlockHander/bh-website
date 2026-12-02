// Economics, page by page: text on the left; for the figure the camera, the one lit thing and which scene's readout
// shows. Every number comes from model.js; the people and prices are made up.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (k, dist = 40, el = 36) => ({ target: [ST[k], 0.7, 0.2], az: 0, el, dist: dist * 0.72 });

export const PAGES = [
  {
    kicker: "第 7 章", title: "经济学", sub: "生产者、消费者、选择和交易",
    body: `
      <p class="lede"><b>经济学</b>研究人们怎样使用自己拥有的东西，来得到自己需要和想要的东西。</p>
      <p>在这条街上，面包师做面包，每个面包卖 $${M.PRICE}。顾客排着队，付钱，然后把面包带回家。隔壁，理发师在剪头发。</p>
      <p>每一天，人们都要决定做什么、买什么、存什么。这一章就来看这些选择。</p>`,
    cam: cam('market', 44), lit: 'bakery', look: {}, scene: 'market',
    fig: "一条市场街",
  },
  {
    kicker: "7.1 · 3年级", title: "商品和服务", sub: "生产者制造它们；消费者使用它们",
    body: `
      <p class="lede"><b>商品</b>是你能摸到的东西，比如一个面包。<b>服务</b>是别人为你做的事，比如理发。</p>
      <ul class="rules">
        <li><b>生产者</b>制造商品或提供服务：面包师、理发师。</li>
        <li><b>消费者</b>购买并使用它们：顾客。</li>
      </ul>
      <p>大多数人两种身份都有。面包师工作时是生产者，到理发店时是消费者。</p>`,
    cam: cam('market', 44), lit: 'barber', look: {}, scene: 'market',
    fig: "一种商品和一种服务",
  },
  {
    kicker: "7.2 · 3年级", title: "资源", sub: "制造东西需要什么",
    body: `
      <p class="lede">要制造商品或提供服务，生产者要使用<b>资源</b>。资源有三种：</p>
      ${rows(['kind', "它是什么", "做一张桌子"], M.RESOURCES)}
      <p>这张图跟着一根原木，从森林出发，经过作坊，变成一张做好的桌子。</p>`,
    cam: cam('res', 42), lit: 'human', look: {}, scene: 'res',
    fig: "从树到桌子",
  },
  {
    kicker: "7.3 · 3年级", title: "稀缺和选择", sub: "你不可能什么都有",
    body: `
      <p class="lede">人们想要的东西比他们能得到的多。金钱、时间和资源都是有限的。这叫作<b>稀缺</b>。</p>
      <p>所以人们必须做出<b>选择</b>。玛雅有 $${M.MONEY}。一本书 $${M.BOOK}，一个风筝 $${M.KITE}。她只能买一样，不能两样都买。</p>
      <p>她选了书。风筝就是她放弃的东西：这是她的<b>机会成本</b>，也就是你做选择时放弃的、次好的那样东西。</p>`,
    cam: cam('choice', 34, 34), lit: 'kite', look: {}, scene: 'choice',
    fig: "一个选择，和被放弃的东西",
  },
  {
    kicker: "7.4 · 4年级", title: "专业化和交易", sub: "做你最擅长的，然后交换",
    body: `
      <p class="lede">安娜和本做手链和卡片。他们各有一样做得更快：</p>
      ${rows(["一小时内", 'bracelets', 'cards'], [["安娜", M.ANA.bracelets, M.ANA.cards], ["本", M.BEN.bracelets, M.BEN.cards]])}
      <p>如果每人在每样上各花半小时，两人一共做出${M.HALF.bracelets}条手链和${M.HALF.cards}张卡片。</p>
      <p>如果每人把整个小时都花在自己最擅长的事上，就能做出${M.SPEC.bracelets}条手链和${M.SPEC.cards}张卡片。然后他们进行<b>交易</b>：${M.TRADE}条手链换${M.TRADE}张卡片。两人最后都得到更多。</p>
      <p>把一份工作做好，叫作<b>专业化</b>。地区和国家也会专业化，也会交易。</p>`,
    cam: cam('trade', 38), lit: 'bracelets', look: {}, scene: 'trade',
    fig: "先专业化，再交易",
  },
  {
    kicker: "7.5 · 4年级", title: "金钱和储蓄", sub: "交易更方便，也能为以后存钱",
    body: `
      <p class="lede">很久以前，人们<b>以物易物</b>：用商品换商品。但是，想要鞋子的面包师，得找到想要面包的鞋匠。</p>
      <p><b>货币</b>让交易变得更容易。人人都接受它，所以你可以把东西卖给一个人，再向另一个人买东西。</p>
      <p>现在不花的钱就是<b>储蓄</b>。如果你每周存 $${M.WEEKLY}，存${M.WEEKS}周，你就有 ${M.WEEKS} × $${M.WEEKLY} = $${M.SAVED}。</p>
      <p><b>银行</b>替你保管储蓄。它会多付给你一点钱，叫作<b>利息</b>，还会把钱借给个人和企业。</p>`,
    cam: cam('money', 32, 30), lit: 'saved', look: {}, scene: 'money',
    fig: "一周一周地存钱",
  },
];

const c = s => s.c;
export const PLATES = {
  street: { text: "一条商店街：生产者把东西卖给消费者。", facts: () => [['shops', '2']] },
  bakery: { text: "面包店制造商品：面包。", facts: s => [['price', `一个面包 $${M.PRICE}`], ['sold', `${M.sold(c(s))} of ${M.BUYERS}`], ["收入", `$${M.PRICE * M.sold(c(s))}`]] },
  barber: { text: "理发师提供服务：理发。", facts: () => [['kind', 'service']] },
  workshop: { text: "一个制作桌子的作坊。", facts: () => [["资源的种类", String(M.RESOURCES.length)]] },
  natural: { text: "自然资源来自大自然：树木、水、土壤。", facts: () => [['here', "树木"]] },
  human: { text: "人力资源是人们的劳动和技能。", facts: () => [['here', "木匠"]] },
  capital: { text: "资本资源是为了制造其他东西而制造出来的东西：工具、机器、建筑。", facts: () => [['here', "锯子和作坊"]] },
  table: { text: "资源制造出来的商品。", facts: s => [['made', `${Math.round(100 * M.made(c(s)))}%`]] },
  wallet: { text: `玛雅的钱：$${M.MONEY}。`, facts: () => [['money', `$${M.MONEY}`]] },
  book: { text: "书：她选择的东西。", facts: () => [['price', `$${M.BOOK}`]] },
  kite: { text: "风筝：次好的选择，被放弃了。这就是机会成本。", facts: () => [['price', `$${M.KITE}`]] },
  tables: { text: "安娜和本，各做自己最擅长做的东西。", facts: () => [["安娜，一小时", `${M.ANA.bracelets}条手链或${M.ANA.cards}张卡片`], ["本，一小时", `${M.BEN.bracelets}条手链或${M.BEN.cards}张卡片`]] },
  bracelets: { text: `安娜把这一小时花在手链上：${M.SPEC.bracelets}条。她把${M.TRADE}条换给本。`, facts: () => [['made', String(M.SPEC.bracelets)], ['traded', String(M.TRADE)]] },
  cards: { text: `本把这一小时花在卡片上：${M.SPEC.cards}张。他把${M.TRADE}张换给安娜。`, facts: () => [['made', String(M.SPEC.cards)], ['traded', String(M.TRADE)]] },
  jar: { text: "一个存钱罐。", facts: () => [["每周", `$${M.WEEKLY}`]] },
  saved: { text: "到现在为止存下的钱。", facts: s => [['week', String(M.week(c(s)))], ['saved', `$${M.week(c(s)) * M.WEEKLY}`]] },
  bank: { text: "银行替人保管钱，给储蓄付利息，也发放贷款。", facts: () => [['pays', 'interest']] },
};
