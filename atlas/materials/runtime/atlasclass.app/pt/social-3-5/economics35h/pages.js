// Economics, page by page: text on the left; for the figure the camera, the one lit thing and which scene's readout
// shows. Every number comes from model.js; the people and prices are made up.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (k, dist = 40, el = 36) => ({ target: [ST[k], 0.7, 0.2], az: 0, el, dist: dist * 0.72 });

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Economia", sub: "produtores, consumidores, escolhas e troca",
    body: `
      <p class="lede">A <b>economia</b> trata de como as pessoas usam o que têm para conseguir o que precisam e o que querem.</p>
      <p>Nesta rua, um padeiro faz pão e o vende por $${M.PRICE} cada pão. Os clientes fazem fila, pagam e levam um pão para casa. Ao lado, um barbeiro corta cabelo.</p>
      <p>Todo dia, as pessoas decidem o que fazer, o que comprar e o que guardar. Este capítulo olha para essas escolhas.</p>`,
    cam: cam('market', 44), lit: 'bakery', look: {}, scene: 'market',
    fig: "Uma rua de comércio",
  },
  {
    kicker: "7.1 · 3º ano", title: "Bens e serviços", sub: "os produtores os fazem; os consumidores os usam",
    body: `
      <p class="lede">Um <b>bem</b> é uma coisa em que você pode tocar, como um pão. Um <b>serviço</b> é um trabalho que alguém faz para você, como um corte de cabelo.</p>
      <ul class="rules">
        <li>Um <b>produtor</b> faz bens ou presta serviços: o padeiro, o barbeiro.</li>
        <li>Um <b>consumidor</b> compra e usa os bens e serviços: os clientes.</li>
      </ul>
      <p>A maioria das pessoas é as duas coisas. O padeiro é produtor no trabalho e consumidor na barbearia.</p>`,
    cam: cam('market', 44), lit: 'barber', look: {}, scene: 'market',
    fig: "Um bem e um serviço",
  },
  {
    kicker: "7.2 · 3º ano", title: "Recursos", sub: "o que é preciso para fazer algo",
    body: `
      <p class="lede">Para fazer um bem ou prestar um serviço, os produtores usam <b>recursos</b>. Há três tipos:</p>
      ${rows(['kind', "o que é", "fazendo uma mesa"], M.RESOURCES)}
      <p>A figura segue uma tora desde a floresta, passando pela oficina, até uma mesa pronta.</p>`,
    cam: cam('res', 42), lit: 'human', look: {}, scene: 'res',
    fig: "Da árvore à mesa",
  },
  {
    kicker: "7.3 · 3º ano", title: "Escassez e escolhas", sub: "você não pode ter tudo",
    body: `
      <p class="lede">As pessoas querem mais coisas do que podem ter. O dinheiro, o tempo e os recursos são limitados. Isso se chama <b>escassez</b>.</p>
      <p>Por isso as pessoas precisam fazer <b>escolhas</b>. Maya tem $${M.MONEY}. Um livro custa $${M.BOOK} e uma pipa custa $${M.KITE}. Ela pode comprar um, não os dois.</p>
      <p>Ela escolhe o livro. A pipa é o que ela deixou de lado: o <b>custo de oportunidade</b> dela, a melhor opção seguinte que você deixa de lado quando escolhe.</p>`,
    cam: cam('choice', 34, 34), lit: 'kite', look: {}, scene: 'choice',
    fig: "Uma escolha e aquilo a que se renunciou",
  },
  {
    kicker: "7.4 · 4º ano", title: "Especialização e troca", sub: "faça o que você faz melhor, depois troque",
    body: `
      <p class="lede">Ana e Ben fazem pulseiras e cartões. Cada um é mais rápido numa coisa:</p>
      ${rows(["em uma hora", 'bracelets', 'cards'], [["Ana", M.ANA.bracelets, M.ANA.cards], ["Ben", M.BEN.bracelets, M.BEN.cards]])}
      <p>Se cada um gasta meia hora em cada coisa, juntos eles fazem ${M.HALF.bracelets} pulseiras e ${M.HALF.cards} cartões.</p>
      <p>Se cada um gasta a hora toda no que faz melhor, eles fazem ${M.SPEC.bracelets} pulseiras e ${M.SPEC.cards} cartões. Depois eles <b>trocam</b>: ${M.TRADE} pulseiras por ${M.TRADE} cartões. Os dois ficam com mais.</p>
      <p>Fazer bem um só trabalho se chama <b>especialização</b>. Regiões e países também se especializam e trocam.</p>`,
    cam: cam('trade', 38), lit: 'bracelets', look: {}, scene: 'trade',
    fig: "Especializar, depois trocar",
  },
  {
    kicker: "7.5 · 4º ano", title: "Dinheiro e poupança", sub: "trocar mais fácil e guardar para depois",
    body: `
      <p class="lede">Antigamente, as pessoas faziam <b>escambo</b>: trocavam bens por bens. Mas um padeiro que queria sapatos tinha de achar um sapateiro que quisesse pão.</p>
      <p>O <b>dinheiro</b> facilita a troca. Todos o aceitam, então você pode vender para uma pessoa e comprar de outra.</p>
      <p>O dinheiro que você não gasta agora é <b>poupança</b>. Se você guarda $${M.WEEKLY} por semana durante ${M.WEEKS} semanas, você tem ${M.WEEKS} × $${M.WEEKLY} = $${M.SAVED}.</p>
      <p>Um <b>banco</b> guarda a poupança com segurança. Ele paga um pouco a mais, chamado <b>juros</b>, e empresta dinheiro a pessoas e empresas.</p>`,
    cam: cam('money', 32, 30), lit: 'saved', look: {}, scene: 'money',
    fig: "Poupando semana a semana",
  },
];

const c = s => s.c;
export const PLATES = {
  street: { text: "Uma rua de lojas: produtores vendendo para consumidores.", facts: () => [['shops', '2']] },
  bakery: { text: "A padaria faz um bem: o pão.", facts: s => [['price', `$${M.PRICE} cada pão`], ['sold', `${M.sold(c(s))} of ${M.BUYERS}`], ["recebido", `$${M.PRICE * M.sold(c(s))}`]] },
  barber: { text: "O barbeiro presta um serviço: um corte de cabelo.", facts: () => [['kind', 'service']] },
  workshop: { text: "Uma oficina onde se fazem mesas.", facts: () => [["tipos de recursos", String(M.RESOURCES.length)]] },
  natural: { text: "Os recursos naturais vêm da natureza: árvores, água, solo.", facts: () => [['here', "as árvores"]] },
  human: { text: "Os recursos humanos são o trabalho e as habilidades das pessoas.", facts: () => [['here', "o carpinteiro"]] },
  capital: { text: "Os recursos de capital são coisas feitas para fazer outras coisas: ferramentas, máquinas, prédios.", facts: () => [['here', "a serra e a oficina"]] },
  table: { text: "O bem que os recursos fizeram.", facts: s => [['made', `${Math.round(100 * M.made(c(s)))}%`]] },
  wallet: { text: `O dinheiro da Maya: $${M.MONEY}.`, facts: () => [['money', `$${M.MONEY}`]] },
  book: { text: "O livro: a coisa que ela escolheu.", facts: () => [['price', `$${M.BOOK}`]] },
  kite: { text: "A pipa: a segunda melhor opção, deixada de lado. Esse é o custo de oportunidade.", facts: () => [['price', `$${M.KITE}`]] },
  tables: { text: "Ana e Ben, cada um fazendo o que faz melhor.", facts: () => [["Ana, uma hora", `${M.ANA.bracelets} pulseiras ou ${M.ANA.cards} cartões`], ["Ben, uma hora", `${M.BEN.bracelets} pulseiras ou ${M.BEN.cards} cartões`]] },
  bracelets: { text: `Ana gasta a hora em pulseiras: ${M.SPEC.bracelets}. Ela troca ${M.TRADE} com o Ben.`, facts: () => [['made', String(M.SPEC.bracelets)], ['traded', String(M.TRADE)]] },
  cards: { text: `Ben gasta a hora em cartões: ${M.SPEC.cards}. Ele troca ${M.TRADE} com a Ana.`, facts: () => [['made', String(M.SPEC.cards)], ['traded', String(M.TRADE)]] },
  jar: { text: "Um cofrinho de poupança.", facts: () => [["a cada semana", `$${M.WEEKLY}`]] },
  saved: { text: "O dinheiro guardado até agora.", facts: s => [['week', String(M.week(c(s)))], ['saved', `$${M.week(c(s)) * M.WEEKLY}`]] },
  bank: { text: "Um banco guarda o dinheiro com segurança, paga juros sobre a poupança e faz empréstimos.", facts: () => [['pays', 'interest']] },
};
