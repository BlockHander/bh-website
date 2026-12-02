// Economics, page by page: text on the left; for the figure the camera, the one lit thing and which scene's readout
// shows. Every number comes from model.js; the people and prices are made up.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (k, dist = 40, el = 36) => ({ target: [ST[k], 0.7, 0.2], az: 0, el, dist: dist * 0.72 });

export const PAGES = [
  {
    kicker: "第 7 章", title: "經濟學", sub: "生產者、消費者、選擇和交易",
    body: `
      <p class="lede"><b>經濟學</b>是在說人們怎麼用自己有的東西,來得到需要和想要的東西。</p>
      <p>在這條街上,麵包師傅做麵包,一個賣 $${M.PRICE}。顧客排隊、付錢,把一個麵包帶回家。隔壁,理髮師在剪頭髮。</p>
      <p>每一天,人們都要決定做什麼、買什麼、存什麼。這一章要看看這些選擇。</p>`,
    cam: cam('market', 44), lit: 'bakery', look: {}, scene: 'market',
    fig: "一條市場街",
  },
  {
    kicker: "7.1 · 3 年級", title: "商品與服務", sub: "生產者製造它們;消費者使用它們",
    body: `
      <p class="lede"><b>商品</b>是你摸得到的東西,像一個麵包。<b>服務</b>是別人為你做的事,像剪頭髮。</p>
      <ul class="rules">
        <li><b>生產者</b>製造商品或提供服務:麵包師傅、理髮師。</li>
        <li><b>消費者</b>購買並使用它們:顧客。</li>
      </ul>
      <p>大部分的人兩種都是。麵包師傅工作的時候是生產者,到理髮店的時候是消費者。</p>`,
    cam: cam('market', 44), lit: 'barber', look: {}, scene: 'market',
    fig: "一個商品和一項服務",
  },
  {
    kicker: "7.2 · 3 年級", title: "資源", sub: "做出一樣東西需要什麼",
    body: `
      <p class="lede">為了製造商品或提供服務,生產者要用<b>資源</b>。資源有三種:</p>
      ${rows(['kind', "它是什麼", "做一張桌子"], M.RESOURCES)}
      <p>這張圖跟著一根木頭,從森林,經過工坊,變成一張完成的桌子。</p>`,
    cam: cam('res', 42), lit: 'human', look: {}, scene: 'res',
    fig: "從樹到桌子",
  },
  {
    kicker: "7.3 · 3 年級", title: "稀少性與選擇", sub: "你不可能什麼都有",
    body: `
      <p class="lede">人們想要的東西,比他們能得到的還多。金錢、時間和資源都是有限的。這叫做<b>稀少性</b>。</p>
      <p>所以人們必須做出<b>選擇</b>。瑪雅有 $${M.MONEY}。一本書 $${M.BOOK},一個風箏 $${M.KITE}。她只能買一樣,不能兩樣都買。</p>
      <p>她選了書。風箏是她放棄的東西:她的<b>機會成本</b>,也就是你做選擇的時候,放棄的那個次好的東西。</p>`,
    cam: cam('choice', 34, 34), lit: 'kite', look: {}, scene: 'choice',
    fig: "一個選擇,和放棄的東西",
  },
  {
    kicker: "7.4 · 4 年級", title: "專業分工與交易", sub: "做你最擅長的,然後交換",
    body: `
      <p class="lede">安娜和班製作手鍊和卡片。每個人各有一樣做得比較快:</p>
      ${rows(["一小時內", 'bracelets', 'cards'], [["Ana", M.ANA.bracelets, M.ANA.cards], ["Ben", M.BEN.bracelets, M.BEN.cards]])}
      <p>如果每個人各花半小時做兩樣,他們一起可以做出 ${M.HALF.bracelets} 個手鍊和 ${M.HALF.cards} 張卡片。</p>
      <p>如果每個人把整整一小時都花在自己最擅長的事上,他們可以做出 ${M.SPEC.bracelets} 個手鍊和 ${M.SPEC.cards} 張卡片。然後他們<b>交易</b>:${M.TRADE} 個手鍊換 ${M.TRADE} 張卡片。兩個人最後都得到更多。</p>
      <p>把一件工作做好,叫做<b>專業分工</b>。地區和國家也會專業分工和交易。</p>`,
    cam: cam('trade', 38), lit: 'bracelets', look: {}, scene: 'trade',
    fig: "專業分工,然後交易",
  },
  {
    kicker: "7.5 · 4 年級", title: "金錢與儲蓄", sub: "讓交易更容易,也能為以後存起來",
    body: `
      <p class="lede">很久以前,人們用<b>以物易物</b>:拿商品換商品。但是想要鞋子的麵包師傅,得找到一個想要麵包的鞋匠。</p>
      <p><b>金錢</b>讓交易變得更容易。每個人都接受它,所以你可以賣給一個人,再向另一個人買。</p>
      <p>現在不花的錢就是<b>儲蓄</b>。如果你每週存 $${M.WEEKLY},存 ${M.WEEKS} 週,你就有 ${M.WEEKS} × $${M.WEEKLY} = $${M.SAVED}。</p>
      <p><b>銀行</b>把儲蓄保管得很安全。它多給一點錢,叫做<b>利息</b>,也把錢借給人和公司。</p>`,
    cam: cam('money', 32, 30), lit: 'saved', look: {}, scene: 'money',
    fig: "一週一週地存錢",
  },
];

const c = s => s.c;
export const PLATES = {
  street: { text: "一條商店街:生產者把東西賣給消費者。", facts: () => [['shops', '2']] },
  bakery: { text: "麵包店製造商品:麵包。", facts: s => [['price', `一個麵包 $${M.PRICE}`], ['sold', `${M.sold(c(s))} of ${M.BUYERS}`], ["收入", `$${M.PRICE * M.sold(c(s))}`]] },
  barber: { text: "理髮師提供服務:剪頭髮。", facts: () => [['kind', 'service']] },
  workshop: { text: "一間製作桌子的工坊。", facts: () => [["資源的種類", String(M.RESOURCES.length)]] },
  natural: { text: "自然資源來自大自然:樹木、水、土壤。", facts: () => [['here', "樹木"]] },
  human: { text: "人力資源是人的工作和技能。", facts: () => [['here', "木匠"]] },
  capital: { text: "資本資源是為了製造其他東西而做出來的東西:工具、機器、建築。", facts: () => [['here', "鋸子和工坊"]] },
  table: { text: "資源做出來的商品。", facts: s => [['made', `${Math.round(100 * M.made(c(s)))}%`]] },
  wallet: { text: `瑪雅的錢:$${M.MONEY}。`, facts: () => [['money', `$${M.MONEY}`]] },
  book: { text: "書:她選的東西。", facts: () => [['price', `$${M.BOOK}`]] },
  kite: { text: "風箏:次好的選擇,被放棄了。這就是機會成本。", facts: () => [['price', `$${M.KITE}`]] },
  tables: { text: "安娜和班,各自做自己最擅長的。", facts: () => [["安娜,一小時", `${M.ANA.bracelets} 個手鍊或 ${M.ANA.cards} 張卡片`], ["班,一小時", `${M.BEN.bracelets} 個手鍊或 ${M.BEN.cards} 張卡片`]] },
  bracelets: { text: `安娜把一小時花在手鍊上:${M.SPEC.bracelets}。她拿 ${M.TRADE} 個和班交換。`, facts: () => [['made', String(M.SPEC.bracelets)], ['traded', String(M.TRADE)]] },
  cards: { text: `班把一小時花在卡片上:${M.SPEC.cards}。他拿 ${M.TRADE} 張和安娜交換。`, facts: () => [['made', String(M.SPEC.cards)], ['traded', String(M.TRADE)]] },
  jar: { text: "一個存錢罐。", facts: () => [["每週", `$${M.WEEKLY}`]] },
  saved: { text: "到目前為止存的錢。", facts: s => [['week', String(M.week(c(s)))], ['saved', `$${M.week(c(s)) * M.WEEKLY}`]] },
  bank: { text: "銀行保管金錢、支付儲蓄的利息,也發放貸款。", facts: () => [['pays', 'interest']] },
};
