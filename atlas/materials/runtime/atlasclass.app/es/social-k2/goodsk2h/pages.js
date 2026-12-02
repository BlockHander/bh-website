// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every price and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.8, dz = 0, az = 0, el = 26 } = {}) => ({ target: [ST[k] + dx, dy, dz], az, el, dist });
const $ = M.money;

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Necesidades, deseos, bienes y servicios", sub: "dinero, decisiones y ahorro",
    body: `
      <p class="lede">La gente compra cosas con <b>dinero</b>.</p>
      <p>Aquí una manzana cuesta ${$(M.PRICE0)}. El comprador le da al vendedor un quarter. El vendedor le da al comprador una manzana.</p>
      <p>El precio es cuánto dinero cuesta algo. (Los precios de este capítulo son inventados.)</p>`,
    cam: cam('open', 20), lit: 'apple0', look: {}, scene: 'open',
    fig: `Una manzana por ${$(M.PRICE0)}`,
  },
  {
    kicker: '5.1', title: "Necesidades y deseos", sub: "lo que debemos tener y lo que nos gustaría",
    body: `
      <p class="lede">Las <b>necesidades</b> son las cosas que debemos tener para vivir.</p>
      <p>La comida, el agua, la ropa y una casa son necesidades.</p>
      <p class="lede">Los <b>deseos</b> son las cosas que nos gustaría tener. Podemos vivir sin ellas.</p>
      <p>Un juguete y un videojuego son deseos.</p>
      <p>Primero atiende las necesidades. Luego piensa en los deseos.</p>`,
    cam: cam('needs', 26, { el: 34 }), lit: 'wants1', look: {}, scene: 'needs',
    fig: "Clasificar necesidades y deseos",
  },
  {
    kicker: '5.2', title: "Bienes y servicios", sub: "las cosas que compramos y el trabajo que hacen por nosotros",
    body: `
      <p class="lede">Los <b>bienes</b> son cosas que puedes tocar y usar. El pan, las manzanas y los zapatos son bienes.</p>
      <p class="lede">Los <b>servicios</b> son trabajos que otras personas hacen por ti. Pintar una cerca, cortar el pelo y enseñar son servicios.</p>
      <p>Un <b>productor</b> hace bienes o da servicios. Un <b>consumidor</b> los compra y los usa. ¡Tú eres un consumidor!</p>`,
    cam: cam('goods', 27), lit: 'fence2', look: {}, scene: 'goods',
    fig: "Un panadero y un pintor",
  },
  {
    kicker: '5.3', title: "Tomar decisiones", sub: "no hay dinero para todo",
    body: `
      <p class="lede">No podemos tener todo lo que queremos. Así que tenemos que <b>elegir</b>.</p>
      <p>Tengo ${$(M.HAVE3)}. La pelota cuesta ${$(M.BALL3)}. El libro cuesta ${$(M.BOOK3)}.</p>
      <p>${$(M.HAVE3)} alcanza para uno, no para los dos. Si compro la pelota, renuncio al libro.</p>
      <p>Cada decisión significa renunciar a algo.</p>`,
    cam: cam('choice', 19), lit: 'ball3', look: {}, scene: 'choice',
    fig: "La pelota o el libro",
  },
  {
    kicker: '5.4', title: "Ganar dinero", sub: "las personas trabajan para ganar un ingreso",
    body: `
      <p class="lede">Las personas <b>trabajan</b> en empleos para ganar dinero. El dinero que ganan se llama <b>ingreso</b>.</p>
      <p>Este trabajador lleva cajas a una tienda. Le pagan ${$(M.PAY4)} por cada caja. Después de ${M.BOXES4} cajas, el trabajador ha ganado ${$(M.BOXES4 * M.PAY4)}.</p>
      <p>La gente usa su ingreso para comprar necesidades y deseos.</p>`,
    cam: cam('earn', 27), lit: 'pay4', look: {}, scene: 'earn',
    fig: `${M.BOXES4} cajas, ${$(M.BOXES4 * M.PAY4)}`,
  },
  {
    kicker: '5.5', title: "Ahorrar", sub: "guardar dinero para usarlo después",
    body: `
      <p class="lede"><b>Ahorrar</b> es guardar dinero para usarlo después.</p>
      <p>Un papalote cuesta ${$(M.KITE5)}. Pon ${$(M.SAVE5)} en un frasco cada semana. Después de ${M.WEEKS5} semanas hay ${$(M.KITE5)}: alcanza para el papalote.</p>
      <p>La gente también ahorra dinero en un <b>banco</b>. Un banco guarda el dinero seguro.</p>`,
    cam: cam('save', 20, { dy: 1.0 }), lit: 'coins5', look: {}, scene: 'save',
    fig: "Ahorrar para un papalote",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  stand0: { text: "Un vendedor vende manzanas.", facts: () => [['price', `${$(M.PRICE0)} each`]] },
  buyer0: { text: "Un comprador paga dinero por bienes.", facts: () => [['pays', $(M.PRICE0)]] },
  apple0: { text: "Una manzana es un bien.", facts: () => [['price', $(M.PRICE0)]] },
  coin0: { text: "Un quarter.", facts: () => [['worth', `${M.VALUE.quarter}¢`]] },
  needs1: { text: "Necesidades: debemos tenerlas para vivir.", facts: () => M.NEEDS1.map(n => [n, 'need']) },
  wants1: { text: "Deseos: es bueno tenerlos.", facts: () => M.WANTS1.map(n => [n, 'want']) },
  baker2: { text: "El panadero es un productor de bienes.", facts: s => [['loaves', `${M.loaves2(s.c)}`]] },
  bread2: { text: "El pan es un bien.", facts: s => [['made', `${M.loaves2(s.c)} of ${M.LOAVES2}`]] },
  painter2: { text: "El pintor da un servicio.", facts: s => [["tablas pintadas", `${M.painted2(s.c)}`]] },
  fence2: { text: "Pintar la cerca es un servicio.", facts: s => [['painted', `${M.painted2(s.c)} of ${M.BOARDS2}`]] },
  shelf3: { text: "Dos cosas que quiero.", facts: () => [['ball', $(M.BALL3)], ['book', $(M.BOOK3)]] },
  ball3: { text: "Mi decisión.", facts: () => [['costs', $(M.BALL3)]] },
  book3: { text: "A lo que renuncio.", facts: () => [['costs', $(M.BOOK3)]] },
  money3: { text: "Alcanza para una cosa.", facts: () => [["Tengo", $(M.HAVE3)], ["los dos cuestan", $(M.BALL3 + M.BOOK3)]] },
  work4: { text: "Un trabajo: mover cajas.", facts: s => [["cajas movidas", `${M.moved4(s.c)} of ${M.BOXES4}`]] },
  worker4: { text: "El trabajador gana un ingreso.", facts: s => [['earned', $(M.earned4(s.c))]] },
  pay4: { text: `${$(M.PAY4)} por cada caja.`, facts: s => [['earned', $(M.earned4(s.c))]] },
  jar5: { text: "Un frasco para ahorrar.", facts: s => [['saved', $(M.saved5(s.c))]] },
  coins5: { text: "Un quarter cada semana.", facts: s => [['week', `${M.week5(s.c)}`], ['saved', $(M.saved5(s.c))]] },
  kite5: { text: "La meta.", facts: () => [['costs', $(M.KITE5)]] },
  bank5: { text: "Un banco guarda el dinero seguro.", facts: () => [['money', "guardado a salvo"]] },
};
export const PRACTICE = {};   // the paid questions are in problems/goodsk2h.mjs
