// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The article and every sentence quoted come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;
const article = M.ARTICLE.map(p => q(p.join(' '))).join('');
const S = i => M.SENTENCES[i];

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Leer textos informativos", sub: "idea central, evidencia y estructura",
    body: `
      <p class="lede">Los textos informativos explican cómo funciona el mundo. Leerlos bien significa encontrar la idea principal, los datos que la apoyan y la forma en que el autor los organizó.</p>
      <p>Este capítulo lee un artículo breve, “${M.TITLE}”:</p>
      ${article}`,
    cam: { target: [ST.dance + 0.2, 0, 0], az: -10, el: 12, dist: 50 }, lit: 'waggle', look: {}, scene: 'dance',
    fig: "The waggle dance, and the flight it points to",
  },
  {
    kicker: "4.1 · 6.º grado", title: "Idea central y detalles de apoyo", sub: "de qué trata principalmente el texto",
    body: `
      <p class="lede">La <b>idea central</b> (o idea principal) es el punto más importante de un texto. Los <b>detalles de apoyo</b> son los datos, ejemplos y explicaciones que la desarrollan.</p>
      <p>La idea central del artículo: “${M.CENTRAL}” Cada párrafo posterior la apoya: ${M.DETAILS.map(d => d.text).join('; ')}.</p>
      <p>Para encontrar una idea central, pregunta qué tienen en común todos los párrafos. El primer párrafo suele señalarla (“She has told them where to go with a dance”). Luego comprueba: ¿cada detalle ayuda a explicarla? Si un detalle no ayuda, no forma parte de la idea central.</p>`,
    cam: { target: [ST.central, 0.2, 0], az: -6, el: 8, dist: 40 }, lit: 'idea', look: {}, scene: 'central',
    fig: "Una idea central sobre cuatro apoyos",
  },
  {
    kicker: "4.2 · 7.º grado", title: "Citar evidencia del texto", sub: "el apoyo más fuerte, citado",
    body: `
      <p class="lede">Una afirmación sobre un texto necesita <b>evidencia</b>: palabras del texto que muestran que es verdadera. Algunas evidencias son más fuertes que otras.</p>
      <p>Afirmación: “${M.CLAIM}” En la figura se prueban tres oraciones, una por una.</p>
      <p>“${S(M.EVIDENCE[0].s)}” es la <b>más fuerte</b>: ${M.EVIDENCE[0].why}. “${S(M.EVIDENCE[1].s)}” da <b>algo</b> de apoyo: ${M.EVIDENCE[1].why}. “${S(M.EVIDENCE[2].s)}” está <b>fuera del tema</b>: ${M.EVIDENCE[2].why}.</p>
      <p>Cita la evidencia copiando las palabras exactas entre comillas y explica cómo apoyan tu afirmación. Usa varias citas cuando una no sea suficiente.</p>`,
    cam: { target: [ST.cite + 1.6, -0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'evidence', look: {}, scene: 'cite',
    fig: "Tres oraciones, una afirmación",
  },
  {
    kicker: "4.3 · 6.º grado", title: "Estructura del texto", sub: "cómo organiza la información un autor",
    body: `
      <p class="lede">La <b>estructura del texto</b> es el patrón que usa un autor para organizar las ideas. Cinco son comunes.</p>
      <table class="data"><tr><th>estructura</th><th>palabras clave</th></tr>${M.STRUCTURES.map(s => `<tr><td>${s.name}</td><td><i>${s.signal}</i></td></tr>`).join('')}</table>
      <p>“${M.TITLE}” es sobre todo <b>descripción</b>: describe el baile y lo que significa cada parte. Dentro de él, el segundo párrafo usa <b>secuencia</b> (“Then she circles back”). Los autores suelen mezclar estructuras; nombra la que organiza la mayor parte.</p>
      <p>Conocer la estructura te ayuda a tomar notas: una secuencia se vuelve una lista numerada, una comparación se vuelve una tabla de dos columnas.</p>`,
    cam: { target: [ST.structures, 0, 0], az: 0, el: 8, dist: 48 }, lit: 'pointer', look: {}, scene: 'structures',
    fig: "Cinco estructuras",
  },
  {
    kicker: "4.4 · 8.º grado", title: "Cómo un párrafo construye una idea", sub: "cada oración tiene una función",
    body: `
      <p class="lede">En un párrafo bien construido, cada oración cumple una función para desarrollar una idea clave.</p>
      ${q(M.ARTICLE[M.PARA].join(' '))}
      <p>${M.ARTICLE[M.PARA].map((t, i) => `${M.ROLES[i].role}: “${t}”, ${M.ROLES[i].does}.`).join(' ')}</p>
      <p>Cuando analices un párrafo, di qué aporta cada oración: ¿enuncia la idea, define un término, da un ejemplo o explica una causa? Quita una y mira qué pierde el párrafo.</p>`,
    cam: { target: [ST.para, 0.2, 0], az: 0, el: 8, dist: 44 }, lit: 'topic', look: {}, scene: 'para',
    fig: "Tres oraciones, apiladas",
  },
  {
    kicker: "4.5 · 6.º grado", title: "Texto e imágenes juntos", sub: "un diagrama dice lo que las palabras no pueden",
    body: `
      <p class="lede">Los textos informativos suelen añadir <b>características del texto</b>: títulos, fotos, pies de foto, mapas y diagramas. Cada una aporta información que las palabras solas no dan.</p>
      <p>La figura es un diagrama del artículo. A la izquierda, el panal: el recorrido con meneo de la abeja se inclina ${M.ANGLE}° a la derecha de la vertical. A la derecha, el suelo visto desde arriba: las flores están ${M.ANGLE}° a la derecha del Sol. Las palabras dicen que los ángulos coinciden; el diagrama te deja verlo.</p>
      <p>Para usar una imagen, léela junto con el texto: ¿qué representa cada parte y qué oración explica? Aquí el diagrama ilustra una oración: “${S(8)}”</p>
      <p>El artículo termina con el científico que lo descubrió, Karl von Frisch, quien compartió el Premio Nobel de ${M.NOBEL.year} en ${M.NOBEL.prize} con ${M.NOBEL.with.join(' and ')}.</p>`,
    cam: { target: [ST.dance + 0.2, 0, 0], az: -18, el: 16, dist: 44 }, lit: 'flight', look: {}, scene: 'dance',
    fig: "Un diagrama del baile",
  },
];

export const PLATES = {
  comb: { text: "El panal: una pared vertical dentro de la colmena oscura. En él, hacia arriba representa el Sol.", facts: () => [] },
  waggle: { text: "El recorrido con meneo: su ángulo respecto a la vertical es el ángulo del vuelo respecto al Sol.", facts: () => [['angle', `${M.ANGLE}° a la derecha de la vertical`]] },
  bee: { text: "La abeja que baila, meneándose en el recorrido recto y volviendo en un giro.", facts: s => { const b = M.bee(M.U(s, 'dance')); return [['now', b.run ? "recorrido con meneo" : `giro de regreso, ${b.side < 0 ? 'left' : 'right'}`]]; } },
  field: { text: "Afuera, visto desde arriba: la colmena, la dirección del Sol y las flores.", facts: () => [['flowers', `${M.ANGLE}° a la derecha del Sol`]] },
  flight: { text: "El vuelo que describe el baile.", facts: () => [['direction', `${M.ANGLE}° a la derecha del Sol`], ['distance', "se indica con la longitud del recorrido"]] },
  pillars: { text: "Los detalles de apoyo, uno de cada párrafo posterior.", facts: () => M.DETAILS.map(d => [`paragraph ${d.para + 1}`, d.text]) },
  idea: { text: "La idea central de todo el artículo.", facts: () => [['idea', M.CENTRAL]] },
  article: { text: "El artículo, una barra por oración.", facts: () => [['sentences', `${M.SENTENCES.length}`], ['paragraphs', `${M.ARTICLE.length}`]] },
  claim: { text: "Una afirmación sobre el artículo que necesita evidencia.", facts: () => [['claim', M.CLAIM]] },
  evidence: { text: "Oraciones ofrecidas como evidencia, de la más fuerte a la que no tiene relación.", facts: s => { const e = M.EVIDENCE[M.citeAt(M.U(s, 'cite'))]; return [["esta", e.strength]]; } },
  shapes: { text: "Cinco estructuras de texto, cada una dibujada como la forma de sus partes.", facts: () => [] },
  pointer: { text: "La estructura que se muestra.", facts: s => { const st = M.STRUCTURES[M.structAt(M.U(s, 'structures'))]; return [['structure', st.name], ["palabras de señal", st.signal]]; } },
  paragraph: { text: "El tercer párrafo, con sus oraciones apilándose en orden.", facts: () => [['sentences', `${M.ARTICLE[M.PARA].length}`]] },
  topic: { text: "La oración temática: la idea que desarrolla el párrafo.", facts: () => [['sentence', M.ARTICLE[M.PARA][0]]] },
};
