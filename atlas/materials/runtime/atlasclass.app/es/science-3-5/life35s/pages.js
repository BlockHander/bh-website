// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const arrowList = l => l.join(' → ');

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Ciclos de vida y características", sub: "cómo crecen, heredan y sobreviven los seres vivos",
    body: `
      <p class="lede">Todo ser vivo nace, crece, tiene crías y muere. Ese ciclo es su <b>ciclo de vida</b>.</p>
      <p>Los seres vivos también reciben <b>características</b> de sus padres, y algunas los ayudan a sobrevivir donde viven. Este capítulo empieza con una mariposa que recorre su ciclo de vida.</p>`,
    cam: { target: [ST.cycle, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'now1', look: {}, scene: 'cycle',
    fig: "El ciclo de vida de una mariposa",
  },
  {
    kicker: "2.1 · 3.er grado", title: "Ciclos de vida", sub: "nacer, crecer, reproducirse, morir",
    body: `
      <p class="lede">La vida de una mariposa tiene ${M.BUTTERFLY.length} etapas: ${arrowList(M.BUTTERFLY)}.</p>
      <ul class="rules">
        <li><b>Huevo:</b> un adulto lo pone en una hoja.</li>
        <li><b>Oruga</b> (larva): sale del huevo, come hojas y crece rápido.</li>
        <li><b>Crisálida</b> (pupa): por dentro, su cuerpo se transforma en mariposa.</li>
        <li><b>Adulto:</b> la mariposa vuela, se aparea y pone huevos. El ciclo vuelve a empezar.</li>
      </ul>
      <p>Otros seres vivos tienen etapas distintas, pero todo ciclo de vida tiene nacimiento, crecimiento, reproducción y muerte.</p>
      ${rows(['frog', "planta de frijol"], M.FROG.map((f, i) => [f, M.BEAN[i]]))}`,
    cam: { target: [ST.cycle, 0, 0], az: 14, el: 10, dist: 36 }, lit: 'pupa1', look: {}, scene: 'cycle',
    fig: "Cuatro etapas, una y otra vez",
  },
  {
    kicker: "2.2 · 3.er grado", title: "Características de los padres", sub: "parecidos, pero no iguales",
    body: `
      <p class="lede">Una <b>característica</b> es algo de un ser vivo, como el color del pelo, el color de los ojos o la forma de una hoja.</p>
      <p>Muchas características son <b>heredadas</b>: pasan de los padres a sus crías. En la figura, una gata gris y un gato blanco tienen ${M.KITTENS} gatitos. Algunos gatitos son grises como su mamá, y otros son blancos como su papá.</p>
      <p>Las crías se parecen a sus padres, pero no son idénticas. Los hermanos también son distintos entre sí. Estas diferencias se llaman <b>variación</b>.</p>
      <p>Algunas cosas se aprenden y no se heredan. Un gato aprende dónde está su plato de comida; una persona aprende a andar en bicicleta.</p>`,
    cam: { target: [ST.traits, 1.2, 0], az: -10, el: 16, dist: 26 }, lit: 'lines2', look: {}, scene: 'traits',
    fig: "Una familia de gatos",
  },
  {
    kicker: "2.3 · 3.er grado", title: "Características y ambiente", sub: "el lugar donde vives también te cambia",
    body: `
      <p class="lede">El <b>ambiente</b> puede cambiar las características de un ser vivo.</p>
      <p>Dos semillas de frijol vienen del mismo paquete. Las dos están en la misma ventana soleada, en la misma tierra. Una se riega todos los días; la otra casi nunca. Después de ${M.WEEKS} semanas (resultados inventados):</p>
      ${rows(['plant', 'height'], [["regada todos los días", `${M.WET_CM} cm`], ["casi sin regar", `${M.DRY_CM} cm`]])}
      <p>La planta regada es ${M.GAP_CM} cm más alta. Solo el agua fue distinta, así que el agua hizo la diferencia.</p>
      <p>Los animales también cambian. Un perro que come demasiado y no corre se pone gordo. Una planta con muy poca luz crece delgada y pálida.</p>`,
    cam: { target: [ST.plants, 3.6, 0], az: 8, el: 8, dist: 28 }, lit: 'wet3', look: {}, scene: 'plants',
    fig: "Dos plantas de frijol, una regada",
  },
  {
    kicker: "2.4 · 3.er grado", title: "Vivir en grupos", sub: "más seguros y más fuertes juntos",
    body: `
      <p class="lede">Algunos animales viven en <b>grupos</b>. Estar en un grupo los ayuda a sobrevivir.</p>
      <ul class="rules">
        <li><b>Mantenerse a salvo:</b> un banco de peces nada junto. Al cazador le cuesta elegir un solo pez, y muchos ojos vigilan el peligro.</li>
        <li><b>Encontrar comida:</b> los lobos cazan en manada, así que pueden atrapar animales más grandes que lo que un lobo solo podría.</li>
        <li><b>Repartir el trabajo:</b> en un hormiguero o en una colmena, cada insecto tiene su tarea.</li>
        <li><b>Mantenerse calientes:</b> los pingüinos se juntan muy cerca cuando hace frío.</li>
      </ul>`,
    cam: { target: [ST.school + 1.5, 0.6, 0], az: 0, el: 34, dist: 34 }, lit: 'school4', look: {}, scene: 'school',
    fig: "Un banco de peces y un cazador",
  },
  {
    kicker: "2.5 · 3.er grado", title: "Diferencias que ayudan a sobrevivir", sub: "la variación puede ser una ventaja",
    body: `
      <p class="lede">Los seres vivos de una misma especie no son todos iguales. A veces una diferencia ayuda a sobrevivir.</p>
      <p>Unas polillas descansan en un árbol de corteza oscura. Las aves se comen las polillas que pueden ver. Al empezar un verano hay ${M.MOTHS.dark} polillas oscuras y ${M.MOTHS.light} claras (números inventados). Al final:</p>
      ${rows(['moths', 'start', 'end'], [['dark', M.MOTHS.dark, M.LEFT.dark], ['light', M.MOTHS.light, M.LEFT.light]])}
      <p>Las polillas oscuras se confunden con la corteza. Esto es <b>camuflaje</b>, así que sobreviven más y ponen huevos.</p>
      <p>Otras diferencias útiles: una planta con espinas más largas es comida menos; un conejo que corre más rápido escapa más veces.</p>`,
    cam: { target: [ST.moths, 4.2, 0], az: 12, el: 8, dist: 38 }, lit: 'count5', look: {}, scene: 'moths',
    fig: "Polillas en corteza oscura",
  },
  {
    kicker: "2.6 · 3.er grado", title: "Fósiles y hábitats que cambian", sub: "pistas del pasado, y qué pasa cuando un lugar cambia",
    body: `
      <p class="lede">Un <b>fósil</b> es lo que queda de un ser vivo de hace mucho tiempo, guardado en la roca.</p>
      <p>Los fósiles nos dicen cómo eran los lugares. Las conchas marinas en la roca de una colina seca muestran que un mar la cubrió alguna vez. Los árboles fósiles que se encuentran en la Antártida muestran que allí hubo un tiempo en que hacía suficiente calor para tener bosques.</p>
      <p>En cualquier hábitat, algunos seres vivos sobreviven bien, otros menos bien y otros no pueden sobrevivir. En un desierto caliente y seco:</p>
      ${rows(["ser vivo", "en el desierto"], M.DESERT.map(([a, b]) => [a, b]))}
      <p>Cuando un hábitat cambia, como un estanque que se seca, algunos seres vivos se van, otros mueren y llegan otros nuevos.</p>`,
    cam: { target: [ST.fossils, 2.4, 0], az: -14, el: 12, dist: 34 }, lit: 'shells6', look: {}, scene: 'fossils',
    fig: "Conchas marinas en una colina seca",
  },
];

export const PLATES = {
  ring1: { text: "El ciclo de vida: cuatro etapas, y luego vuelve a empezar.", facts: () => [['stages', String(M.BUTTERFLY.length)]] },
  egg1: { text: "Un huevo, puesto en una hoja que la oruga pequeña pueda comer.", facts: () => [['stage', "1 de 4"]] },
  larva1: { text: "La oruga, o larva: come y crece.", facts: () => [['stage', "2 de 4"]] },
  pupa1: { text: "La crisálida, o pupa: por dentro, el cuerpo se rehace como mariposa.", facts: () => [['stage', "3 de 4"]] },
  adult1: { text: "La mariposa adulta: se aparea y pone huevos.", facts: () => [['stage', "4 de 4"]] },
  now1: { text: "El marcador rojo recorre el ciclo, una etapa a la vez.", facts: s => [["etapa actual", M.BUTTERFLY[M.stageAt(s.c)]]] },
  floor2: { text: "El piso donde está la familia de gatos.", facts: () => [] },
  parents2: { text: "Los padres: una mamá gris y un papá blanco.", facts: () => [] },
  kittens2: { text: `${M.KITTENS} gatitos. Cada uno se parece a uno de los padres en el color del pelo, y cada uno es un poco distinto en tamaño.`, facts: s => [["gatitos hasta ahora", String(M.kitShown(s.c))]] },
  lines2: { text: "Las líneas rojas muestran de cuál de los padres recibió cada gatito el color de su pelo.", facts: () => [["gatitos grises", String(M.KIT_FUR.filter(p => p === 'dark').length)], ["gatitos blancos", String(M.KIT_FUR.filter(p => p === 'paper').length)]] },
  table3: { text: "Un alféizar soleado: las dos plantas reciben la misma luz.", facts: () => [] },
  wet3: { text: "La planta regada todos los días (resultados inventados).", facts: s => [['week', String(M.weekAt(s.c))], ['height', `${Math.round(M.grow(s.c) * M.WET_CM)} cm`]] },
  dry3: { text: "La planta casi sin regar (resultados inventados).", facts: s => [['week', String(M.weekAt(s.c))], ['height', `${Math.round(M.grow(s.c) * M.DRY_CM)} cm`]] },
  water3: { text: "El agua: lo único que fue distinto.", facts: () => [] },
  sea4: { text: "Aguas abiertas, sin dónde esconderse.", facts: () => [] },
  school4: { text: "Un banco de peces nadando como uno solo. Un cazador no puede elegir un solo pez.", facts: () => [['fish', String(M.FISH)]] },
  hunter4: { text: "Un pez grande de caza. Se acerca y luego se rinde.", facts: () => [] },
  tree5: { text: "Un árbol de corteza oscura, donde descansan las polillas.", facts: () => [] },
  dark5: { text: "Polillas oscuras: difíciles de ver para las aves sobre la corteza oscura.", facts: s => [['left', `${M.alive('dark', s.c)} of ${M.MOTHS.dark}`]] },
  light5: { text: "Polillas claras: fáciles de ver para las aves.", facts: s => [['left', `${M.alive('light', s.c)} of ${M.MOTHS.light}`]] },
  count5: { text: "Cuántas polillas quedan conforme pasa el verano (números inventados).", facts: s => [['dark', String(M.alive('dark', s.c))], ['light', String(M.alive('light', s.c))]] },
  rock6: { text: "Capas de roca. Las capas más bajas son las más antiguas.", facts: () => [] },
  shells6: { text: "Conchas marinas fósiles. Muestran que este lugar estuvo bajo el mar.", facts: () => [] },
  sea6: { text: "El mar que cubría este lugar hace mucho tiempo.", facts: () => [] },
  land6: { text: "Hoy el lugar es tierra seca, con pasto encima.", facts: () => [] },
};
