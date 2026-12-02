// Economics, page by page: text on the left; for the figure the camera, the one lit thing and which scene's readout
// shows. Every number comes from model.js; the people and prices are made up.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (k, dist = 40, el = 36) => ({ target: [ST[k], 0.7, 0.2], az: 0, el, dist: dist * 0.72 });

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Economía", sub: "productores, consumidores, decisiones e intercambio",
    body: `
      <p class="lede">La <b>economía</b> trata de cómo las personas usan lo que tienen para conseguir lo que necesitan y quieren.</p>
      <p>En esta calle, un panadero hace pan y lo vende a $${M.PRICE} la hogaza. Los clientes hacen fila, pagan y se llevan una hogaza a casa. En la puerta de al lado, un peluquero corta el pelo.</p>
      <p>Todos los días, las personas deciden qué hacer, qué comprar y qué ahorrar. Este capítulo trata de esas decisiones.</p>`,
    cam: cam('market', 44), lit: 'bakery', look: {}, scene: 'market',
    fig: "Una calle de mercado",
  },
  {
    kicker: "7.1 · 3.er grado", title: "Bienes y servicios", sub: "los producen los productores; los usan los consumidores",
    body: `
      <p class="lede">Un <b>bien</b> es algo que puedes tocar, como una hogaza de pan. Un <b>servicio</b> es un trabajo que alguien hace por ti, como un corte de pelo.</p>
      <ul class="rules">
        <li>Un <b>productor</b> hace bienes o da servicios: el panadero, el peluquero.</li>
        <li>Un <b>consumidor</b> los compra y los usa: los clientes.</li>
      </ul>
      <p>La mayoría de las personas son ambas cosas. El panadero es productor en su trabajo y consumidor en la peluquería.</p>`,
    cam: cam('market', 44), lit: 'barber', look: {}, scene: 'market',
    fig: "Un bien y un servicio",
  },
  {
    kicker: "7.2 · 3.er grado", title: "Recursos", sub: "lo que se necesita para hacer algo",
    body: `
      <p class="lede">Para hacer un bien o dar un servicio, los productores usan <b>recursos</b>. Hay tres tipos:</p>
      ${rows(['kind', "qué es", "hacer una mesa"], M.RESOURCES)}
      <p>La figura sigue un tronco desde el bosque, pasando por el taller, hasta una mesa terminada.</p>`,
    cam: cam('res', 42), lit: 'human', look: {}, scene: 'res',
    fig: "Del árbol a la mesa",
  },
  {
    kicker: "7.3 · Grado 3", title: "Escasez y decisiones", sub: "no puedes tenerlo todo",
    body: `
      <p class="lede">Las personas quieren más cosas de las que pueden tener. El dinero, el tiempo y los recursos son limitados. Esto se llama <b>escasez</b>.</p>
      <p>Por eso las personas tienen que tomar <b>decisiones</b>. Maya tiene $${M.MONEY}. Un libro cuesta $${M.BOOK} y un papalote cuesta $${M.KITE}. Puede comprar uno, no los dos.</p>
      <p>Elige el libro. El papalote es lo que dejó: su <b>costo de oportunidad</b>, la siguiente mejor opción a la que renuncias cuando eliges.</p>`,
    cam: cam('choice', 34, 34), lit: 'kite', look: {}, scene: 'choice',
    fig: "Una decisión y lo que se deja",
  },
  {
    kicker: "7.4 · 4.º grado", title: "Especialización e intercambio", sub: "haz lo que mejor haces y luego intercambia",
    body: `
      <p class="lede">Ana y Ben hacen pulseras y tarjetas. Cada uno es más rápido en una cosa:</p>
      ${rows(["en una hora", 'bracelets', 'cards'], [["Ana", M.ANA.bracelets, M.ANA.cards], ["Ben", M.BEN.bracelets, M.BEN.cards]])}
      <p>Si cada uno dedica media hora a cada cosa, entre los dos hacen ${M.HALF.bracelets} pulseras y ${M.HALF.cards} tarjetas.</p>
      <p>Si cada uno dedica toda la hora a lo que mejor hace, hacen ${M.SPEC.bracelets} pulseras y ${M.SPEC.cards} tarjetas. Luego <b>intercambian</b>: ${M.TRADE} pulseras por ${M.TRADE} tarjetas. Los dos terminan con más.</p>
      <p>Hacer bien un solo trabajo se llama <b>especialización</b>. Las regiones y los países también se especializan e intercambian.</p>`,
    cam: cam('trade', 38), lit: 'bracelets', look: {}, scene: 'trade',
    fig: "Especializarse y luego intercambiar",
  },
  {
    kicker: "7.5 · 4.º grado", title: "El dinero y el ahorro", sub: "intercambiar es más fácil, y se ahorra para después",
    body: `
      <p class="lede">Hace mucho, las personas hacían <b>trueque</b>: intercambiaban bienes por bienes. Pero un panadero que quería zapatos tenía que encontrar a un zapatero que quisiera pan.</p>
      <p>El <b>dinero</b> hace más fácil el intercambio. Todos lo aceptan, así que puedes vender a una persona y comprar a otra.</p>
      <p>El dinero que no gastas ahora son <b>ahorros</b>. Si ahorras $${M.WEEKLY} a la semana durante ${M.WEEKS} semanas, tienes ${M.WEEKS} × $${M.WEEKLY} = $${M.SAVED}.</p>
      <p>Un <b>banco</b> guarda los ahorros a salvo. Paga un poco extra, llamado <b>interés</b>, y presta dinero a personas y negocios.</p>`,
    cam: cam('money', 32, 30), lit: 'saved', look: {}, scene: 'money',
    fig: "Ahorrar semana tras semana",
  },
];

const c = s => s.c;
export const PLATES = {
  street: { text: "Una calle de tiendas: los productores venden a los consumidores.", facts: () => [['shops', '2']] },
  bakery: { text: "La panadería hace un bien: pan.", facts: s => [['price', `$${M.PRICE} la hogaza`], ['sold', `${M.sold(c(s))} of ${M.BUYERS}`], ["lo que entró", `$${M.PRICE * M.sold(c(s))}`]] },
  barber: { text: "El peluquero da un servicio: un corte de pelo.", facts: () => [['kind', 'service']] },
  workshop: { text: "Un taller donde se hacen mesas.", facts: () => [["tipos de recursos", String(M.RESOURCES.length)]] },
  natural: { text: "Los recursos naturales vienen de la naturaleza: árboles, agua, suelo.", facts: () => [['here', "los árboles"]] },
  human: { text: "Los recursos humanos son el trabajo y las habilidades de las personas.", facts: () => [['here', "el carpintero"]] },
  capital: { text: "Los recursos de capital son cosas hechas para fabricar otras cosas: herramientas, máquinas, edificios.", facts: () => [['here', "la sierra y el taller"]] },
  table: { text: "El bien que hicieron los recursos.", facts: s => [['made', `${Math.round(100 * M.made(c(s)))}%`]] },
  wallet: { text: `El dinero de Maya: $${M.MONEY}.`, facts: () => [['money', `$${M.MONEY}`]] },
  book: { text: "El libro: lo que eligió.", facts: () => [['price', `$${M.BOOK}`]] },
  kite: { text: "El papalote: la siguiente mejor opción, a la que renunció. Ese es el costo de oportunidad.", facts: () => [['price', `$${M.KITE}`]] },
  tables: { text: "Ana y Ben, cada uno haciendo lo que mejor hace.", facts: () => [["Ana, una hora", `${M.ANA.bracelets} pulseras o ${M.ANA.cards} tarjetas`], ["Ben, una hora", `${M.BEN.bracelets} pulseras o ${M.BEN.cards} tarjetas`]] },
  bracelets: { text: `Ana dedica la hora a las pulseras: ${M.SPEC.bracelets}. Le intercambia ${M.TRADE} a Ben.`, facts: () => [['made', String(M.SPEC.bracelets)], ['traded', String(M.TRADE)]] },
  cards: { text: `Ben dedica la hora a las tarjetas: ${M.SPEC.cards}. Le intercambia ${M.TRADE} a Ana.`, facts: () => [['made', String(M.SPEC.cards)], ['traded', String(M.TRADE)]] },
  jar: { text: "Un frasco de ahorros.", facts: () => [["cada semana", `$${M.WEEKLY}`]] },
  saved: { text: "El dinero ahorrado hasta ahora.", facts: s => [['week', String(M.week(c(s)))], ['saved', `$${M.week(c(s)) * M.WEEKLY}`]] },
  bank: { text: "Un banco guarda el dinero a salvo, paga intereses sobre los ahorros y hace préstamos.", facts: () => [['pays', 'interest']] },
};
