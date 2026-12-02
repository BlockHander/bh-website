// Economics, page by page: text on the left; for the figure the camera, the one lit thing and which scene's readout
// shows. Every number comes from model.js; the people and prices are made up.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (k, dist = 40, el = 36) => ({ target: [ST[k], 0.7, 0.2], az: 0, el, dist: dist * 0.72 });

export const PAGES = [
  {
    kicker: "7장", title: "경제", sub: "생산자, 소비자, 선택, 무역",
    body: `
      <p class="lede"><b>경제</b>는 사람들이 가진 것을 써서 필요한 것과 원하는 것을 얻는 방법에 대한 이야기예요.</p>
      <p>이 거리에서 빵집 주인은 빵을 만들어 한 개에 $${M.PRICE}에 팔아요. 손님들이 줄을 서서 값을 내고 빵을 집으로 가져가요. 옆집에서는 이발사가 머리를 잘라요.</p>
      <p>사람들은 날마다 무엇을 만들지, 무엇을 살지, 무엇을 모을지 정해요. 이 단원에서는 그런 선택을 살펴봐요.</p>`,
    cam: cam('market', 44), lit: 'bakery', look: {}, scene: 'market',
    fig: "시장 거리",
  },
  {
    kicker: "7.1 · 3학년", title: "재화와 서비스", sub: "생산자가 만들고, 소비자가 써요",
    body: `
      <p class="lede"><b>재화</b>는 빵 한 덩이처럼 만질 수 있는 물건이에요. <b>서비스</b>는 머리 자르기처럼 누군가가 나를 위해 해 주는 일이에요.</p>
      <ul class="rules">
        <li><b>생산자</b>는 재화를 만들거나 서비스를 제공해요: 빵집 주인, 이발사.</li>
        <li><b>소비자</b>는 그것을 사서 써요: 손님들.</li>
      </ul>
      <p>대부분의 사람은 둘 다예요. 빵집 주인은 일할 때는 생산자이고, 이발소에서는 소비자예요.</p>`,
    cam: cam('market', 44), lit: 'barber', look: {}, scene: 'market',
    fig: "재화와 서비스",
  },
  {
    kicker: "7.2 · 3학년", title: "자원", sub: "무언가를 만들려면 필요한 것",
    body: `
      <p class="lede">재화를 만들거나 서비스를 하려고 생산자는 <b>자원</b>을 써요. 자원에는 세 가지가 있어요.</p>
      ${rows(['kind', "정의", "탁자 만들기"], M.RESOURCES)}
      <p>그림은 통나무 하나를 숲에서 작업장을 거쳐 완성된 탁자가 될 때까지 따라가요.</p>`,
    cam: cam('res', 42), lit: 'human', look: {}, scene: 'res',
    fig: "나무에서 탁자까지",
  },
  {
    kicker: "7.3 · 3학년", title: "희소성과 선택", sub: "모든 것을 가질 수는 없어요",
    body: `
      <p class="lede">사람들은 가질 수 있는 것보다 더 많은 것을 원해요. 돈, 시간, 자원은 한정되어 있어요. 이것을 <b>희소성</b>이라고 해요.</p>
      <p>그래서 사람들은 <b>선택</b>을 해야 해요. 마야에게 $${M.MONEY}가 있어요. 책은 $${M.BOOK}이고 연은 $${M.KITE}예요. 둘 중 하나만 살 수 있고, 둘 다는 못 사요.</p>
      <p>마야는 책을 골라요. 연은 포기한 것이에요. 이것이 마야의 <b>기회비용</b>이에요. 기회비용은 선택할 때 포기하는 것 중 가장 좋은 것이에요.</p>`,
    cam: cam('choice', 34, 34), lit: 'kite', look: {}, scene: 'choice',
    fig: "하나의 선택과 포기한 것",
  },
  {
    kicker: "7.4 · 4학년", title: "전문화와 무역", sub: "가장 잘하는 일을 하고, 서로 바꿔요",
    body: `
      <p class="lede">애나와 벤은 팔찌와 카드를 만들어요. 두 사람은 각자 한 가지를 더 빨리 만들어요.</p>
      ${rows(["한 시간 동안", 'bracelets', 'cards'], [["Ana", M.ANA.bracelets, M.ANA.cards], ["Ben", M.BEN.bracelets, M.BEN.cards]])}
      <p>두 사람이 각각 한 시간의 절반씩 두 가지를 모두 만들면, 함께 팔찌 ${M.HALF.bracelets}개와 카드 ${M.HALF.cards}장을 만들어요.</p>
      <p>각자 한 시간 내내 가장 잘하는 일만 하면, 팔찌 ${M.SPEC.bracelets}개와 카드 ${M.SPEC.cards}장을 만들어요. 그런 다음 <b>무역</b>을 해요. 팔찌 ${M.TRADE}개와 카드 ${M.TRADE}장을 맞바꿔요. 두 사람 모두 더 많이 갖게 돼요.</p>
      <p>한 가지 일을 잘하는 것을 <b>전문화</b>라고 해요. 지역과 나라도 전문화하고 무역해요.</p>`,
    cam: cam('trade', 38), lit: 'bracelets', look: {}, scene: 'trade',
    fig: "전문화한 다음 무역해요",
  },
  {
    kicker: "7.5 · 4학년", title: "돈과 저축", sub: "더 쉬운 거래, 그리고 나중을 위한 저축",
    body: `
      <p class="lede">아주 오래전 사람들은 <b>물물교환</b>을 했어요. 물건을 물건과 맞바꾸었어요. 하지만 신발이 필요한 빵집 주인은 빵을 원하는 신발 가게 주인을 찾아야 했어요.</p>
      <p><b>돈</b>은 거래를 더 쉽게 해 줘요. 누구나 돈을 받으니까 한 사람에게 팔고 다른 사람에게서 살 수 있어요.</p>
      <p>지금 쓰지 않은 돈은 <b>저축</b>이에요. 일주일에 $${M.WEEKLY}씩 ${M.WEEKS}주 동안 저축하면 ${M.WEEKS} × $${M.WEEKLY} = $${M.SAVED}가 돼요.</p>
      <p><b>은행</b>은 저축한 돈을 안전하게 지켜 줘요. <b>이자</b>라는 약간의 돈을 더 주고, 사람과 회사에 돈을 빌려줘요.</p>`,
    cam: cam('money', 32, 30), lit: 'saved', look: {}, scene: 'money',
    fig: "한 주 한 주 저축하기",
  },
];

const c = s => s.c;
export const PLATES = {
  street: { text: "가게가 늘어선 거리: 생산자가 소비자에게 팔아요.", facts: () => [['shops', '2']] },
  bakery: { text: "빵집은 재화인 빵을 만들어요.", facts: s => [['price', `빵 한 개에 $${M.PRICE}`], ['sold', `${M.sold(c(s))} of ${M.BUYERS}`], ["들어온 돈", `$${M.PRICE * M.sold(c(s))}`]] },
  barber: { text: "이발사는 머리 자르기라는 서비스를 해요.", facts: () => [['kind', 'service']] },
  workshop: { text: "탁자를 만드는 작업장이에요.", facts: () => [["자원의 종류", String(M.RESOURCES.length)]] },
  natural: { text: "자연 자원은 자연에서 얻어요: 나무, 물, 흙.", facts: () => [['here', "나무"]] },
  human: { text: "인적 자원은 사람의 일과 기술이에요.", facts: () => [['here', "목수"]] },
  capital: { text: "자본 자원은 다른 것을 만들려고 만든 것이에요: 도구, 기계, 건물.", facts: () => [['here', "톱과 작업장"]] },
  table: { text: "자원으로 만든 재화예요.", facts: s => [['made', `${Math.round(100 * M.made(c(s)))}%`]] },
  wallet: { text: `마야의 돈: $${M.MONEY}.`, facts: () => [['money', `$${M.MONEY}`]] },
  book: { text: "책: 마야가 고른 것이에요.", facts: () => [['price', `$${M.BOOK}`]] },
  kite: { text: "연: 두 번째로 좋은 선택이고, 포기했어요. 이것이 기회비용이에요.", facts: () => [['price', `$${M.KITE}`]] },
  tables: { text: "애나와 벤이 각자 가장 잘 만드는 것을 만들어요.", facts: () => [["애나, 한 시간", `팔찌 ${M.ANA.bracelets}개 또는 카드 ${M.ANA.cards}장`], ["벤, 한 시간", `팔찌 ${M.BEN.bracelets}개 또는 카드 ${M.BEN.cards}장`]] },
  bracelets: { text: `애나는 한 시간 동안 팔찌를 만들어요: ${M.SPEC.bracelets}개. 벤에게 ${M.TRADE}개를 줘요.`, facts: () => [['made', String(M.SPEC.bracelets)], ['traded', String(M.TRADE)]] },
  cards: { text: `벤은 한 시간 동안 카드를 만들어요: ${M.SPEC.cards}장. 애나에게 ${M.TRADE}장을 줘요.`, facts: () => [['made', String(M.SPEC.cards)], ['traded', String(M.TRADE)]] },
  jar: { text: "저금통이에요.", facts: () => [["주마다", `$${M.WEEKLY}`]] },
  saved: { text: "지금까지 모은 돈이에요.", facts: s => [['week', String(M.week(c(s)))], ['saved', `$${M.week(c(s)) * M.WEEKLY}`]] },
  bank: { text: "은행은 돈을 안전하게 지켜 주고, 저축한 돈에 이자를 주고, 대출을 해 줘요.", facts: () => [['pays', 'interest']] },
};
