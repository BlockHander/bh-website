// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every hue and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const names = is => is.map(i => M.HUES[i]).join(', ');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Teoría del color", sub: "el círculo, el valor, los esquemas y la temperatura",
    body: `
      <p class="lede">Un <b>círculo cromático</b> pone los matices en un círculo, en el orden del arcoíris, para que veas cómo se relacionan.</p>
      <p>Este es el círculo del pintor, de ${M.N} matices. Sus tres <b>colores primarios</b> son ${names(M.PRIMARY)}: no se pueden mezclar con otras pinturas, pero con ellos se puede mezclar casi cualquier otro matiz.</p>
      <p>La teoría del color es un conjunto de herramientas para elegir colores a propósito: cuáles se mezclan, cuáles chocan, cuáles se sienten tranquilos y cuáles saltan hacia delante.</p>`,
    cam: cam('open', 42, { dy: 2.6, el: 8 }), lit: 'primaries', look: {}, scene: 'open',
    fig: "El círculo cromático de doce matices",
  },
  {
    kicker: '2.1', title: "Primarios, secundarios y terciarios", sub: "qué se mezcla con qué",
    body: `
      <p class="lede">Mezcla dos primarios y obtienes un <b>color secundario</b>, a la mitad entre ellos en el círculo.</p>
      ${tbl(['mix', 'makes'], M.MIXES.map(([a, b, c]) => [`${M.HUES[a]} + ${M.HUES[b]}`, M.HUES[c]]))}
      <p>Mezcla un primario con el secundario que tiene al lado y obtienes un <b>color terciario</b>. Su nombre pone primero el primario: ${names(M.TERTIARY)}.</p>
      <p>Eso da ${M.PRIMARY.length} primarios, ${M.SECONDARY.length} secundarios y ${M.TERTIARY.length} terciarios: ${M.N} matices en total.</p>
      <p>La pintura se mezcla distinto que la luz. Las pantallas mezclan luz roja, verde y azul; las impresoras usan tinta cian, magenta y amarilla. El círculo rojo, amarillo y azul del pintor es el que se usa para mezclar pintura en el salón de arte.</p>`,
    cam: cam('mix', 40, { dy: 0.8 }), lit: 'mixed', look: {}, scene: 'mix',
    fig: "Dos primarios forman un secundario",
  },
  {
    kicker: '2.2', title: "Valor: tintes, sombras y tonos", sub: "más claro, más oscuro, más opaco",
    body: `
      <p class="lede">Todo color tiene también un <b>valor</b>: qué tan claro u oscuro es.</p>
      <ul class="rules"><li><b>Tinte:</b> un matiz más blanco. El rosa es un tinte del rojo.</li><li><b>Sombra:</b> un matiz más negro. El granate es una sombra del rojo.</li><li><b>Tono:</b> un matiz más gris. Es más opaco y más tranquilo.</li></ul>
      <p>La figura le agrega ${M.LEVELS.map(x => `${x * 100}%`).join(', ')} de blanco, negro o gris al rojo.</p>
      <p>Los matices puros también tienen valores distintos. En el círculo, ${M.HUES[M.LIGHTEST]} es el más claro y ${M.HUES[M.DARKEST]} el más oscuro. Si tomas una foto de una pintura en blanco y negro, solo ves sus valores.</p>`,
    cam: cam('value', 44, { dy: 2.4 }), lit: 'tints', look: {}, scene: 'value',
    fig: "Tintes, sombras y tonos del rojo",
  },
  {
    kicker: '2.3', title: "Esquemas de color", sub: "planes para decidir qué colores van juntos",
    body: `
      <p class="lede">Un <b>esquema de color</b> es un plan para elegir colores del círculo. La figura parte de ${M.HUES[M.BASE]} cada vez.</p>
      ${tbl(['scheme', "lo que elige", `from ${M.HUES[M.BASE]}`], M.SCHEMES.map(([n, d, f]) => [n, d, names(f(M.BASE))]))}
      <p>Los colores <b>complementarios</b> están opuestos entre sí. Uno junto al otro hacen que cada uno se vea más brillante, por eso los usan los equipos deportivos y los letreros. Mezclados, se anulan y dan un café o un gris opaco.</p>
      <p>Los colores <b>análogos</b> se sienten tranquilos y naturales, como un atardecer o un bosque. Un esquema <b>monocromático</b> es el más unificado de todos.</p>`,
    cam: cam('schemes', 42, { dy: 2.2, el: 8 }), lit: 'picked', look: {}, scene: 'schemes',
    fig: "Cinco esquemas a partir del rojo",
  },
  {
    kicker: '2.4', title: "Cálido y frío", sub: "temperatura del color, ambiente y profundidad",
    body: `
      <p class="lede">La mitad del círculo se siente <b>cálida</b>, como el fuego y el sol: ${names(M.WARM)}. La otra mitad se siente <b>fría</b>, como el agua y la sombra: ${names(M.COOL)}.</p>
      <p>Los colores cálidos parecen venir <b>hacia delante</b>; los colores fríos parecen hundirse <b>hacia atrás</b>. Los pintores de paisajes lo aprovechan: los cerros lejanos se pintan más azules, y un establo rojo y cálido resalta en un campo verde.</p>
      <p>La temperatura también marca el ambiente. Los colores cálidos se sienten enérgicos o enojados; los fríos se sienten tranquilos o tristes. ${M.HUES[5][0].toUpperCase() + M.HUES[5].slice(1)} y ${M.HUES[11]} están en medio y pueden inclinarse hacia cualquier lado.</p>`,
    cam: cam('temp', 42, { dy: 2.4, az: 28, el: 10 }), lit: 'warm', look: {}, scene: 'temp',
    fig: "Lo cálido, adelante; lo frío, atrás",
  },
];

export const PLATES = {
  primaries: { text: "Los tres primarios de la pintura. Están a la misma distancia en el círculo.", facts: () => [['hues', names(M.PRIMARY)], ['spacing', `cada ${M.N / 3} matices`]] },
  secondaries: { text: "Cada secundario está a la mitad entre dos primarios y se mezcla con ellos.", facts: () => M.MIXES.map(([a, b, c]) => [M.HUES[c], `${M.HUES[a]} + ${M.HUES[b]}`]) },
  tertiaries: { text: "Los seis terciarios: un primario y el secundario que tiene al lado, con el primario nombrado primero.", facts: () => [['count', `${M.TERTIARY.length}`], ['example', M.HUES[1]]] },
  paints: { text: "Dos pinturas primarias, a punto de mezclarse.", facts: s => { const [a, b] = M.MIXES[M.mixAt(s).k]; return [['paints', `${M.HUES[a]} and ${M.HUES[b]}`]]; } },
  mixed: { text: "Su mezcla: el secundario que está entre ellas en el círculo.", facts: s => { const [, , c] = M.MIXES[M.mixAt(s).k]; return [['makes', M.HUES[c]], ['kind', 'secondary']]; } },
  pure: { text: "Rojo, directo del tubo.", facts: () => [['added', 'nothing']] },
  tints: { text: "Tintes: rojo con blanco agregado. Más claros en valor.", facts: () => M.LEVELS.map(o => [`${o * 100}% de blanco`, 'tint']) },
  shades: { text: "Sombras: rojo con negro agregado. Más oscuras en valor.", facts: () => M.LEVELS.map(o => [`${o * 100}% de negro`, 'shade']) },
  tones: { text: "Tonos: rojo con gris agregado. Más opacos, con el valor cambiando menos.", facts: () => M.LEVELS.map(o => [`${o * 100}% de gris`, 'tone']) },
  wheel2: { text: "El círculo de doce matices, usado para elegir un esquema.", facts: () => [['hues', `${M.N}`], ["partir de", M.HUES[M.BASE]]] },
  picked: { text: "Los matices que elige el esquema.", facts: s => { const [n, , f] = M.SCHEMES[M.schemeAt(s).k]; return [['scheme', n], ['hues', names(f(M.BASE))]]; } },
  warm: { text: "La mitad cálida del círculo: parece venir hacia ti.", facts: () => [['hues', names(M.WARM)]] },
  cool: { text: "La mitad fría: parece hundirse y alejarse.", facts: () => [['hues', names(M.COOL)]] },
  between: { text: "Los dos matices en el límite entre lo cálido y lo frío.", facts: () => [['hues', `${M.HUES[5]}, ${M.HUES[11]}`]] },
};
