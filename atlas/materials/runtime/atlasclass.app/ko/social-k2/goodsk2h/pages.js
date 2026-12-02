// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every price and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.8, dz = 0, az = 0, el = 26 } = {}) => ({ target: [ST[k] + dx, dy, dz], az, el, dist });
const $ = M.money;

export const PAGES = [
  {
    kicker: "5장", title: "필요, 욕구, 재화와 서비스", sub: "돈, 선택, 저축",
    body: `
      <p class="lede">사람들은 <b>돈</b>으로 물건을 삽니다.</p>
      <p>여기서 사과 한 개의 값은 ${$(M.PRICE0)}입니다. 손님은 파는 사람에게 쿼터 동전을 줍니다. 파는 사람은 손님에게 사과를 줍니다.</p>
      <p>값은 어떤 것이 얼마의 돈인지를 말합니다. (이 단원의 값은 지어낸 것입니다.)</p>`,
    cam: cam('open', 20), lit: 'apple0', look: {}, scene: 'open',
    fig: `${$(M.PRICE0)}짜리 사과`,
  },
  {
    kicker: '5.1', title: "필요와 욕구", sub: "꼭 있어야 하는 것과 갖고 싶은 것",
    body: `
      <p class="lede"><b>필요</b>는 살아가려면 꼭 있어야 하는 것입니다.</p>
      <p>음식, 물, 옷, 집은 필요입니다.</p>
      <p class="lede"><b>욕구</b>는 갖고 싶은 것입니다. 없어도 살 수 있습니다.</p>
      <p>장난감과 비디오 게임은 욕구입니다.</p>
      <p>필요를 먼저 챙기세요. 그다음에 욕구를 생각하세요.</p>`,
    cam: cam('needs', 26, { el: 34 }), lit: 'wants1', look: {}, scene: 'needs',
    fig: "필요와 욕구 나누기",
  },
  {
    kicker: '5.2', title: "재화와 서비스", sub: "우리가 사는 것, 그리고 우리를 위해 해 주는 일",
    body: `
      <p class="lede"><b>물건</b>은 만지고 쓸 수 있는 것입니다. 빵, 사과, 신발은 물건입니다.</p>
      <p class="lede"><b>서비스</b>는 사람들이 여러분을 위해 해 주는 일입니다. 울타리를 칠하기, 머리를 자르기, 가르치기는 서비스입니다.</p>
      <p><b>생산자</b>는 물건을 만들거나 서비스를 줍니다. <b>소비자</b>는 그것을 사서 씁니다. 여러분은 소비자입니다!</p>`,
    cam: cam('goods', 27), lit: 'fence2', look: {}, scene: 'goods',
    fig: "제빵사와 페인트공",
  },
  {
    kicker: '5.3', title: "선택하기", sub: "모든 것을 사기에는 돈이 모자랍니다",
    body: `
      <p class="lede">우리는 갖고 싶은 것을 다 가질 수는 없습니다. 그래서 <b>선택</b>해야 합니다.</p>
      <p>내가 가진 돈: ${$(M.HAVE3)}. 공의 값: ${$(M.BALL3)}. 책의 값: ${$(M.BOOK3)}.</p>
      <p>${$(M.HAVE3)}(으)로는 하나는 살 수 있지만 둘 다는 살 수 없습니다. 공을 사면 책을 포기해야 합니다.</p>
      <p>선택에는 늘 무언가를 포기하는 일이 따릅니다.</p>`,
    cam: cam('choice', 19), lit: 'ball3', look: {}, scene: 'choice',
    fig: "공이냐 책이냐",
  },
  {
    kicker: '5.4', title: "돈 벌기", sub: "사람들은 소득을 얻으려고 일합니다",
    body: `
      <p class="lede">사람들은 돈을 벌려고 일자리에서 <b>일합니다</b>. 번 돈을 <b>소득</b>이라고 합니다.</p>
      <p>이 일꾼은 상자를 가게로 옮깁니다. 상자 하나마다 받는 돈은 ${$(M.PAY4)}입니다. 상자 ${M.BOXES4}개를 옮기면 일꾼이 번 돈은 ${$(M.BOXES4 * M.PAY4)}입니다.</p>
      <p>사람들은 소득으로 필요한 것과 갖고 싶은 것을 삽니다.</p>`,
    cam: cam('earn', 27), lit: 'pay4', look: {}, scene: 'earn',
    fig: `상자 ${M.BOXES4}개, ${$(M.BOXES4 * M.PAY4)}`,
  },
  {
    kicker: '5.5', title: "저축", sub: "나중에 쓰려고 돈을 모아 두기",
    body: `
      <p class="lede"><b>저축</b>은 나중에 쓰려고 돈을 모아 두는 것입니다.</p>
      <p>연의 값은 ${$(M.KITE5)}입니다. 한 주에 ${$(M.SAVE5)}씩 저금통에 넣습니다. ${M.WEEKS5}주 뒤에 모인 돈: ${$(M.KITE5)}. 연을 사기에 충분합니다.</p>
      <p>사람들은 <b>은행</b>에도 돈을 저축합니다. 은행은 돈을 안전하게 지켜 줍니다.</p>`,
    cam: cam('save', 20, { dy: 1.0 }), lit: 'coins5', look: {}, scene: 'save',
    fig: "연을 사려고 저축하기",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  stand0: { text: "파는 사람은 사과를 팝니다.", facts: () => [['price', `${$(M.PRICE0)} each`]] },
  buyer0: { text: "사는 사람은 물건값으로 돈을 냅니다.", facts: () => [['pays', $(M.PRICE0)]] },
  apple0: { text: "사과는 물건입니다.", facts: () => [['price', $(M.PRICE0)]] },
  coin0: { text: "쿼터 동전 한 개.", facts: () => [['worth', `${M.VALUE.quarter}¢`]] },
  needs1: { text: "필요: 살아가려면 꼭 있어야 합니다.", facts: () => M.NEEDS1.map(n => [n, 'need']) },
  wants1: { text: "욕구: 있으면 좋은 것.", facts: () => M.WANTS1.map(n => [n, 'want']) },
  baker2: { text: "제빵사는 물건을 만드는 생산자입니다.", facts: s => [['loaves', `${M.loaves2(s.c)}`]] },
  bread2: { text: "빵은 물건입니다.", facts: s => [['made', `${M.loaves2(s.c)} of ${M.LOAVES2}`]] },
  painter2: { text: "페인트공은 서비스를 줍니다.", facts: s => [["칠한 판자", `${M.painted2(s.c)}`]] },
  fence2: { text: "울타리 칠하기는 서비스입니다.", facts: s => [['painted', `${M.painted2(s.c)} of ${M.BOARDS2}`]] },
  shelf3: { text: "내가 갖고 싶은 두 가지.", facts: () => [['ball', $(M.BALL3)], ['book', $(M.BOOK3)]] },
  ball3: { text: "내가 한 선택.", facts: () => [['costs', $(M.BALL3)]] },
  book3: { text: "내가 포기하는 것.", facts: () => [['costs', $(M.BOOK3)]] },
  money3: { text: "한 가지를 사기에 충분합니다.", facts: () => [["내가 가진 돈", $(M.HAVE3)], ["둘 다 값은", $(M.BALL3 + M.BOOK3)]] },
  work4: { text: "일자리: 상자 옮기기.", facts: s => [["옮긴 상자", `${M.moved4(s.c)} of ${M.BOXES4}`]] },
  worker4: { text: "일꾼은 소득을 얻습니다.", facts: s => [['earned', $(M.earned4(s.c))]] },
  pay4: { text: `상자 하나에 ${$(M.PAY4)}.`, facts: s => [['earned', $(M.earned4(s.c))]] },
  jar5: { text: "저축할 저금통.", facts: s => [['saved', $(M.saved5(s.c))]] },
  coins5: { text: "한 주에 쿼터 동전 한 개.", facts: s => [['week', `${M.week5(s.c)}`], ['saved', $(M.saved5(s.c))]] },
  kite5: { text: "목표.", facts: () => [['costs', $(M.KITE5)]] },
  bank5: { text: "은행은 돈을 안전하게 지켜 줍니다.", facts: () => [['money', "안전하게 보관됨"]] },
};
export const PRACTICE = {};   // the paid questions are in problems/goodsk2h.mjs
