// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every price and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.8, dz = 0, az = 0, el = 26 } = {}) => ({ target: [ST[k] + dx, dy, dz], az, el, dist });
const $ = M.money;

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Necessidades, desejos, bens e serviços", sub: "dinheiro, escolhas e economia",
    body: `
      <p class="lede">As pessoas compram coisas com <b>dinheiro</b>.</p>
      <p>Aqui uma maçã custa ${$(M.PRICE0)}. O comprador dá um quarter ao vendedor. O vendedor dá uma maçã ao comprador.</p>
      <p>O preço é quanto dinheiro uma coisa custa. (Os preços deste capítulo são inventados.)</p>`,
    cam: cam('open', 20), lit: 'apple0', look: {}, scene: 'open',
    fig: `Uma maçã por ${$(M.PRICE0)}`,
  },
  {
    kicker: '5.1', title: "Necessidades e desejos", sub: "o que precisamos ter e o que gostaríamos de ter",
    body: `
      <p class="lede">As <b>necessidades</b> são coisas que precisamos ter para viver.</p>
      <p>Comida, água, roupas e uma casa são necessidades.</p>
      <p class="lede">Os <b>desejos</b> são coisas que gostaríamos de ter. Podemos viver sem elas.</p>
      <p>Um brinquedo e um videogame são desejos.</p>
      <p>Cuide primeiro das necessidades. Depois pense nos desejos.</p>`,
    cam: cam('needs', 26, { el: 34 }), lit: 'wants1', look: {}, scene: 'needs',
    fig: "Separando necessidades e desejos",
  },
  {
    kicker: '5.2', title: "Bens e serviços", sub: "coisas que compramos e trabalho feito para nós",
    body: `
      <p class="lede">Os <b>bens</b> são coisas que você pode tocar e usar. Pão, maçãs e sapatos são bens.</p>
      <p class="lede">Os <b>serviços</b> são trabalhos que as pessoas fazem para você. Pintar uma cerca, cortar cabelo e ensinar são serviços.</p>
      <p>Um <b>produtor</b> faz bens ou presta serviços. Um <b>consumidor</b> compra e usa. Você é um consumidor!</p>`,
    cam: cam('goods', 27), lit: 'fence2', look: {}, scene: 'goods',
    fig: "Um padeiro e um pintor",
  },
  {
    kicker: '5.3', title: "Fazer escolhas", sub: "não há dinheiro para tudo",
    body: `
      <p class="lede">Não podemos ter tudo o que queremos. Então precisamos <b>escolher</b>.</p>
      <p>Eu tenho ${$(M.HAVE3)}. A bola custa ${$(M.BALL3)}. O livro custa ${$(M.BOOK3)}.</p>
      <p>${$(M.HAVE3)} dá para um, não para os dois. Se eu comprar a bola, abro mão do livro.</p>
      <p>Toda escolha quer dizer abrir mão de alguma coisa.</p>`,
    cam: cam('choice', 19), lit: 'ball3', look: {}, scene: 'choice',
    fig: "A bola ou o livro",
  },
  {
    kicker: '5.4', title: "Ganhar dinheiro", sub: "as pessoas trabalham para ganhar uma renda",
    body: `
      <p class="lede">As pessoas <b>trabalham</b> em empregos para ganhar dinheiro. O dinheiro que ganham se chama <b>renda</b>.</p>
      <p>Este trabalhador leva caixas para dentro de uma loja. O pagamento é ${$(M.PAY4)} por caixa. Depois de ${M.BOXES4} caixas, o trabalhador ganhou ${$(M.BOXES4 * M.PAY4)}.</p>
      <p>As pessoas usam a renda para comprar necessidades e desejos.</p>`,
    cam: cam('earn', 27), lit: 'pay4', look: {}, scene: 'earn',
    fig: `${M.BOXES4} caixas, ${$(M.BOXES4 * M.PAY4)}`,
  },
  {
    kicker: '5.5', title: "Poupança", sub: "guardar dinheiro para usar depois",
    body: `
      <p class="lede"><b>Economizar</b> é guardar dinheiro para usar depois.</p>
      <p>Uma pipa custa ${$(M.KITE5)}. Coloque ${$(M.SAVE5)} num pote toda semana. Depois de ${M.WEEKS5} semanas há ${$(M.KITE5)}: o bastante para a pipa.</p>
      <p>As pessoas também guardam dinheiro num <b>banco</b>. Um banco mantém o dinheiro seguro.</p>`,
    cam: cam('save', 20, { dy: 1.0 }), lit: 'coins5', look: {}, scene: 'save',
    fig: "Economizando para uma pipa",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  stand0: { text: "Um vendedor vende maçãs.", facts: () => [['price', `${$(M.PRICE0)} each`]] },
  buyer0: { text: "Um comprador paga dinheiro por bens.", facts: () => [['pays', $(M.PRICE0)]] },
  apple0: { text: "Uma maçã é um bem.", facts: () => [['price', $(M.PRICE0)]] },
  coin0: { text: "Um quarter.", facts: () => [['worth', `${M.VALUE.quarter}¢`]] },
  needs1: { text: "Necessidades: precisamos delas para viver.", facts: () => M.NEEDS1.map(n => [n, 'need']) },
  wants1: { text: "Desejos: bom de ter.", facts: () => M.WANTS1.map(n => [n, 'want']) },
  baker2: { text: "O padeiro é um produtor de bens.", facts: s => [['loaves', `${M.loaves2(s.c)}`]] },
  bread2: { text: "O pão é um bem.", facts: s => [['made', `${M.loaves2(s.c)} of ${M.LOAVES2}`]] },
  painter2: { text: "O pintor presta um serviço.", facts: s => [["tábuas pintadas", `${M.painted2(s.c)}`]] },
  fence2: { text: "Pintar a cerca é um serviço.", facts: s => [['painted', `${M.painted2(s.c)} of ${M.BOARDS2}`]] },
  shelf3: { text: "Duas coisas que eu quero.", facts: () => [['ball', $(M.BALL3)], ['book', $(M.BOOK3)]] },
  ball3: { text: "Minha escolha.", facts: () => [['costs', $(M.BALL3)]] },
  book3: { text: "Aquilo de que abro mão.", facts: () => [['costs', $(M.BOOK3)]] },
  money3: { text: "O bastante para uma coisa.", facts: () => [["Eu tenho", $(M.HAVE3)], ["os dois custam", $(M.BALL3 + M.BOOK3)]] },
  work4: { text: "Um trabalho: levar caixas.", facts: s => [["caixas levadas", `${M.moved4(s.c)} of ${M.BOXES4}`]] },
  worker4: { text: "O trabalhador ganha uma renda.", facts: s => [['earned', $(M.earned4(s.c))]] },
  pay4: { text: `${$(M.PAY4)} por caixa.`, facts: s => [['earned', $(M.earned4(s.c))]] },
  jar5: { text: "Um pote para economizar.", facts: s => [['saved', $(M.saved5(s.c))]] },
  coins5: { text: "Um quarter por semana.", facts: s => [['week', `${M.week5(s.c)}`], ['saved', $(M.saved5(s.c))]] },
  kite5: { text: "A meta.", facts: () => [['costs', $(M.KITE5)]] },
  bank5: { text: "Um banco mantém o dinheiro seguro.", facts: () => [['money', "guardado em segurança"]] },
};
export const PRACTICE = {};   // the paid questions are in problems/goodsk2h.mjs
