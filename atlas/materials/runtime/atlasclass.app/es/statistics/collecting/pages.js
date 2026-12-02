// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, MY } from './world.js';
import { tex } from '../engine/tex.js';

const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2), f3 = x => x.toFixed(3);
const n = M.POP.n, ph = "<i>p̂</i>";
const lic = g => M.ALL.filter(i => M.gradeOf(i) === g && M.LIC[i]).length;
const FRAME_LIC = M.FRAME.filter(i => M.LIC[i]).length;
const SHOWN = M.TRIPLES.slice(0, M.DIG.show), FIRST = SHOWN.filter(x => x.why === 'use').map(x => x.v);
const groups5 = M.DIGITS.slice(0, 3 * M.DIG.show).match(/.{1,5}/g);
const pad3 = v => String(v).padStart(3, '0');
const [SA, SB, SC] = M.STRIPS;
const R_LO = Math.min(...M.RDIFFS), R_HI = Math.max(...M.RDIFFS);
const CAF_FIRST = M.PAIR_ORDER.first;
const BL_D = M.BLOCK.drinkers, BL_N = M.BLOCK.n - M.BLOCK.drinkers;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Recolección de datos", sub: "muestras, experimentos y sesgo",
    body: `
      <p class="lede">Lo que los datos pueden decirte depende de cómo se recolectaron. Una buena muestra te permite hablar de toda una población; un buen experimento te permite hablar de causa y efecto.</p>
      <p>La figura es una escuela de ${M.N} estudiantes, una bola por cada uno. Las oscuras tienen licencia de conducir: ${M.COUNT} de ellos, una proporción de ${M.P}. Quien hace una encuesta no conocería ese número. Preguntaría a una muestra.</p>
      <p>Una computadora elige al azar a ${n} estudiantes (en rojo), y su proporción con licencia, ${ph}, cae en el diagrama de puntos. Cada muestra da una respuesta distinta, pero las respuestas se acumulan alrededor del valor verdadero.</p>
      <p>Este capítulo trata de obtener datos en los que puedas confiar: cómo elegir a quién medir, las formas en que una muestra falla, cómo diseñar un experimento y qué conclusiones permite cada tipo de estudio.</p>`,
    cam: { target: [ST.pop, 0.6, 0], az: 0, el: 4, dist: 40 }, lit: 'sample', look: {}, scene: 'pop',
    fig: "Muestreo de una escuela",
  },
  {
    kicker: '3.1', title: "Introducción a la estadística", sub: "¿los datos que recolectamos dicen la verdad?",
    body: `
      <p class="lede">Los datos varían. Dos muestras aleatorias de la misma población dan respuestas distintas, y la estadística es el estudio de esa variación.</p>
      <p>Las ${M.KPOP} muestras de tamaño ${n} dieron valores de ${ph} desde ${f2(M.PH_LO)} hasta ${f2(M.PH_HI)}. Ninguna se hizo mal: esto es <b>variabilidad muestral</b>, la variación por azar de las muestras aleatorias. Los valores se centran en ${f3(M.PH_MEAN)}, cerca del valor verdadero ${M.P}, y su desviación estándar es ${f3(M.PH_SD)}.</p>
      <p>Así que la respuesta de una muestra es una estimación, no la verdad. Antes de confiar en un número, pregunta cómo se obtuvo:</p>
      <table class="data">
        <tr><th>pregunta</th><th>por qué importa</th></tr>
        <tr><td>¿A quiénes se midió y cómo se eligieron?</td><td>Solo una muestra aleatoria habla por una población.</td></tr>
        <tr><td>¿Se impuso un tratamiento y quién decidió quién lo recibía?</td><td>Solo la asignación aleatoria muestra causa y efecto.</td></tr>
        <tr><td>¿Qué se midió y cómo se preguntó?</td><td>Una pregunta tendenciosa o una mala medición engañan, sin importar cómo se eligió la muestra.</td></tr>
        <tr><td>¿Podría el azar por sí solo explicar el resultado?</td><td>Siempre hay algo de variación; un patrón debe ser mayor de lo que produciría el azar.</td></tr>
      </table>
      <p>Las dos primeras son este capítulo. La última es el resto del curso: si un resultado es mayor de lo que la variación aleatoria produciría de forma plausible.</p>`,
    cam: { target: [ST.pop, -2.7, 0], az: 0, el: 3, dist: 31 }, lit: 'dotplot', look: {}, scene: 'pop',
    fig: "Cada muestra, una respuesta distinta",
  },
  {
    kicker: '3.2', title: "Introducción a la planeación de un estudio", sub: "población, muestra y censo",
    body: `
      <p class="lede">La <b>población</b> es el grupo completo del que quieres saber algo. Una <b>muestra</b> es la parte que realmente mides.</p>
      <p>Nombra la población con exactitud: “los ${M.N} estudiantes de esta escuela”, no “los adolescentes”. Una conclusión llega solo hasta la población de la que se tomó la muestra.</p>
      <p>Un <b>censo</b> mide a todos los miembros de la población. Para una escuela es posible; para un país es lento y costoso, y para algunas preguntas es imposible (probar cada foco hasta que se funde no deja ninguno para vender). Una muestra bien elegida es más barata y rápida, y casi siempre basta.</p>
      <p>Un <b>parámetro</b> es un número que describe la población; un <b>estadístico</b> describe una muestra y se usa para estimar el parámetro:</p>
      <div class="eq">${tex(String.raw`p = \frac{${M.COUNT}}{${M.N}} = ${M.P} \qquad \hat{p} = \frac{${Math.round(M.PHATS[0] * n)}}{${n}} = ${f2(M.PHATS[0])}\ \text{(sample 1)}`)}</div>
      <p>Los parámetros suelen ser desconocidos y fijos; los estadísticos se conocen y varían de una muestra a otra. Las proporciones son <i>p</i> y ${ph}; las medias son μ y <i>x̄</i>.</p>
      <p><b>Generalizar.</b> Un resultado puede extenderse de una muestra a una población solo si la muestra se eligió al azar de esa población. Los datos de quien estaba a la mano describen solo a esas personas.</p>`,
    cam: { target: [ST.pop - 0.5, 4.9, 0], az: 0, el: 3, dist: 37 }, lit: 'population', look: {}, scene: 'pop',
    fig: "La población",
  },
  {
    kicker: '3.2', title: "Estudios observacionales y experimentos", sub: "observar, o intervenir",
    body: `
      <p class="lede">Un <b>estudio observacional</b> registra lo que sus sujetos ya hacen, sin cambiar nada. Un <b>experimento</b> impone deliberadamente un <b>tratamiento</b> y mide la respuesta.</p>
      <p>¿Ayuda tomar café antes de un examen? Los mismos ${M.OBS.n} estudiantes se agrupan dos veces. Las bolas oscuras durmieron 8 horas o más.</p>
      <p><b>Arriba: observacional.</b> Los estudiantes eligieron. Los cansados buscan café, así que el grupo del café tiene ${M.OBS_COUNTS.obs[0]} de 12 bien descansados y el otro grupo ${M.OBS_COUNTS.obs[1]} de 12. Si los grupos obtienen calificaciones distintas, ¿es por el café o por el sueño? No podemos saberlo.</p>
      <p>El sueño es una <b>variable de confusión</b>: está asociada con la variable explicativa (el café) y afecta la respuesta (la calificación), así que los dos efectos no se pueden separar.</p>
      <p><b>Abajo: experimento.</b> Una mezcla aleatoria decidió, y el sueño no tuvo voz: ${M.OBS_COUNTS.exp[0]} y ${M.OBS_COUNTS.exp[1]} bien descansados. La asignación aleatoria tiende a equilibrar entre los grupos todas las demás variables, las que conoces y las que no.</p>
      <p>Así, un estudio observacional puede mostrar una <b>asociación</b>, nunca causa y efecto. Un estudio <b>retrospectivo</b> revisa registros del pasado; uno <b>prospectivo</b> sigue a sus sujetos hacia adelante y registra conforme avanza. Las encuestas por muestreo también son estudios observacionales.</p>
      <p>La regla de todo el capítulo: generalizar a una población requiere <b>muestreo aleatorio</b>; concluir causa y efecto requiere <b>asignación aleatoria</b>.</p>`,
    cam: { target: [ST.obs, 0.0, 0], az: 0, el: 3, dist: 41 }, lit: 'obsStudy', look: {}, scene: 'obs',
    fig: "Elegidos, o asignados al azar",
  },
  {
    kicker: '3.3', title: "Muestreo aleatorio y recolección de datos", sub: "la muestra aleatoria simple",
    body: `
      <p class="lede">Una <b>muestra aleatoria simple</b> (MAS) de tamaño <i>n</i> se elige de modo que cada conjunto de <i>n</i> individuos de la población tenga la misma probabilidad de ser la muestra.</p>
      <p><b>Con una tabla de dígitos aleatorios:</b></p>
      <p>1. <b>Etiqueta</b> a cada estudiante con un número distinto de tres dígitos, de 001 a ${M.N}.<br>2. <b>Lee</b> los dígitos de tres en tres.<br>3. <b>Omite</b> 000, los números mayores que ${M.N} y las repeticiones, hasta elegir a ${n} estudiantes.</p>
      <table class="data"><tr>${groups5.map(g => `<td>${g}</td>`).join('')}</tr></table>
      <table class="data">
        <tr><th>dígitos</th>${SHOWN.map(x => `<td>${x.t}</td>`).join('')}</tr>
        <tr><th></th>${SHOWN.map(x => `<td>${x.why === 'use' ? '✓' : x.why === 'repeat' ? 'rep.' : '–'}</td>`).join('')}</tr>
      </table>
      <p>Los primeros ${FIRST.length} estudiantes elegidos son ${FIRST.map(pad3).join(', ')}. Siguiendo por la tabla, ${M.TRIPLES.length} grupos de tres dan los ${n}. En esta muestra ${Math.round(M.SRS_PHAT * n)} de ${n} tienen licencia: ${ph} = ${f2(M.SRS_PHAT)}.</p>
      <p><b>Con un generador de números aleatorios:</b> genera números enteros de 1 a ${M.N}, ignorando repeticiones, hasta tener ${n}. O escribe cada nombre en una papeleta idéntica, mézclalas bien en un sombrero y saca ${n}.</p>
      <p>Las muestras de personas se toman <b>sin reemplazo</b>: una vez elegido, un estudiante no puede elegirse de nuevo. Extraer <b>con reemplazo</b> devuelve a cada uno, así que podría salir dos veces.</p>
      <p>En una MAS la probabilidad de que cada estudiante sea elegido es <i>n</i>/<i>N</i> = ${n}/${M.N} = ${n / M.N}. Pero que los individuos tengan probabilidades iguales no basta: los métodos de la página siguiente dan a cada estudiante la misma ${n / M.N}, pero no todos los conjuntos de ${n} son posibles.</p>`,
    cam: { target: [ST.methods - 0.6, MY.srs + 0.7, 0], az: 0, el: 3, dist: 36 }, lit: 'srs', look: {}, scene: 'srs',
    fig: "Una muestra aleatoria simple",
  },
  {
    kicker: '3.3', title: "Muestras estratificadas, por conglomerados y sistemáticas", sub: "el azar, paso a paso",
    body: `
      <p class="lede">Otros métodos aleatorios usan el azar por etapas. Cada uno puede ser más barato que una MAS, o más preciso.</p>
      <p><b>Muestra aleatoria estratificada.</b> Divide la población en grupos de individuos parecidos, los <b>estratos</b>; toma una MAS de cada uno y combínalas. Aquí los estratos son los grados, ${M.STRAT_N} estudiantes de cada uno.</p>
      <table class="data">
        <tr><th>grado</th>${M.POP.grades.map(g => `<td>${g}</td>`).join('')}</tr>
        <tr><th>con licencia</th>${M.POP.grades.map((_, g) => `<td>${lic(g)} de ${M.PER}</td>`).join('')}</tr>
      </table>
      <p>Los estratos deben ser parecidos por dentro y distintos entre sí, como lo son aquí los grados. Así cada grado recibe su parte de la muestra, y la estimación varía menos de una muestra a otra que una MAS del mismo tamaño. Esta dio ${ph} = ${f2(M.STRAT_PHAT)}.</p>
      <p><b>Muestra por conglomerados.</b> Divide la población en grupos, normalmente por ubicación (salones, calles, cajas): los <b>conglomerados</b>. Elige algunos al azar y toma a todos los que están en ellos. Aquí ${M.CLUSTER.take} de los ${M.POP.cols} grupos de asesoría, con los ${M.CL_IDX.length} estudiantes que hay en ellos: ${ph} = ${f3(M.CL_PHAT)}. Los conglomerados funcionan mejor cuando cada uno es heterogéneo, como una copia pequeña de la población; su ventaja es el costo: una visita por conglomerado.</p>
      <p>No los confundas: una muestra estratificada toma <b>algunos de cada</b> estrato; una muestra por conglomerados toma <b>a todos de algunos</b> conglomerados.</p>
      <p><b>Muestra aleatoria sistemática.</b> Toma cada <i>k</i>-ésimo individuo de una lista, con un inicio aleatorio entre los primeros <i>k</i>. Aquí <i>k</i> = ${M.N}/${n} = ${M.SYS.k}, y el inicio es ${M.SYS.start}: estudiantes ${M.SYS_LABELS.slice(0, 3).join(', ')}, …, ${M.SYS_LABELS.at(-1)}, lo que da ${ph} = ${f2(M.SYS_PHAT)}. Es rápida, y funciona bien salvo que la lista repita un patrón cada <i>k</i> lugares.</p>`,
    cam: { target: [ST.methods, -3.3, 0], az: 0, el: 3, dist: 55 }, lit: 'strat', look: {}, scene: 'strat',
    fig: "Estratos, conglomerados, uno de cada 10",
  },
  {
    kicker: '3.4', title: "Posibles problemas del muestreo", sub: "los tipos de sesgo",
    body: `
      <p class="lede">Un método de muestreo tiene <b>sesgo</b> si favorece sistemáticamente ciertos resultados: a lo largo de muchas muestras, su estadístico se aleja del parámetro siempre en la misma dirección.</p>
      <p>El portal de la escuela incluye solo de 10.º a 12.º grado; el 9.º grado todavía no aparece. La lista de la que realmente se extrae una muestra es el <b>marco muestral</b>, y dejar fuera a una parte de la población es <b>subcobertura</b>. En la lista, ${FRAME_LIC} de ${M.FRAME.length} tienen licencia, ${f3(M.P_FRAME)} frente a ${M.P} de toda la escuela, así que las muestras de esa lista sobrestiman la proporción.</p>
      <table class="data">
        <tr><th>sesgo</th><th>cómo ocurre</th></tr>
        <tr><td>subcobertura</td><td>una parte de la población tiene menos probabilidad (o ninguna) de ser elegida</td></tr>
        <tr><td>respuesta voluntaria</td><td>las personas se eligen a sí mismas (una encuesta en línea, una llamada al programa); responden más quienes tienen opiniones fuertes, a menudo negativas</td></tr>
        <tr><td>conveniencia</td><td>se elige a quienes son más fáciles de alcanzar: una encuesta repartida en el estacionamiento de la escuela encuentra sobre todo a conductores</td></tr>
        <tr><td>no respuesta</td><td>las personas elegidas no pueden ser localizadas o no quieren responder, y son distintas de las que sí responden</td></tr>
        <tr><td>sesgo de respuesta</td><td>las respuestas no son verdaderas: mentir sobre conductas incómodas, querer complacer al entrevistador, recordar mal</td></tr>
        <tr><td>redacción de la pregunta</td><td>una pregunta tendenciosa o confusa orienta la respuesta: «¿No estás de acuerdo en que…?»</td></tr>
      </table>
      <p>La no respuesta es un problema de quienes fueron elegidos pero no responden; la respuesta voluntaria es de quienes nunca fueron elegidos y respondieron de todos modos.</p>
      <p>En el examen, nombra el sesgo, explica cómo surge en este contexto y di hacia dónde empuja la estimación y por qué.</p>`,
    cam: { target: [ST.bias - 0.6, 7.0, 0], az: 0, el: 3, dist: 36 }, lit: 'frame', look: {}, scene: 'bias',
    fig: "Un marco muestral que deja gente fuera",
  },
  {
    kicker: '3.4', title: "Sesgo y variabilidad", sub: "fuera del blanco, y disperso",
    body: `
      <p class="lede">El sesgo y la variabilidad son fallas distintas. El sesgo es una falla del método; la variabilidad muestral viene con toda muestra aleatoria.</p>
      <p>Cuarenta muestras por cada método, con el parámetro <i>p</i> = ${M.P} en azul:</p>
      <table class="data">
        <tr><th>método</th><th>media de ${ph}</th><th>DE de ${ph}</th></tr>
        ${M.STRIPS.map(S => `<tr><td>${S.name}</td><td>${f3(S.m)}</td><td>${f3(S.s)}</td></tr>`).join('')}
      </table>
      <p><b>Arriba:</b> centradas en <i>p</i>: sin sesgo, pero las respuestas se dispersan. <b>En medio</b> (rojo): extraídas de la lista del portal, se centran cerca de ${f2(SB.m)}. Todas las muestras fallan en la misma dirección; eso es sesgo. <b>Abajo:</b> muestras de ${SC.n}, centradas en <i>p</i> y con menos de la mitad de la dispersión de las muestras de ${SA.n}.</p>
      <p>Una muestra aleatoria más grande reduce la variabilidad. No hace nada contra el sesgo: ${SC.n} estudiantes de la lista del portal se centrarían igualmente cerca de ${f3(M.P_FRAME)}, solo que de forma más concentrada. El remedio contra el sesgo es un mejor método; el remedio contra la variabilidad es una muestra más grande.</p>
      <p>Un error común: «la muestra era demasiado pequeña, por eso tenía sesgo». Una muestra aleatoria pequeña es variable, no sesgada.</p>`,
    cam: { target: [ST.bias, -6.6, 0], az: 0, el: 3, dist: 41 }, lit: 'stripB', look: {}, scene: 'bias',
    fig: "Sesgado, variable, ambos, ninguno",
  },
  {
    kicker: '3.5', title: "Introducción al diseño de experimentos", sub: "unidades, tratamientos, factores y respuesta",
    body: `
      <p class="lede">Un experimento hace algo a sus sujetos a propósito y mide cómo responden.</p>
      <p>¿La cafeína acelera las reacciones? ${M.EXP.n} voluntarios toman cada uno una pastilla, esperan y luego presionan una tecla cuando se enciende una luz.</p>
      <table class="data">
        <tr><th>término</th><th>significado</th><th>aquí</th></tr>
        <tr><td><b>unidades experimentales</b></td><td>aquello a lo que se aplican los tratamientos; las personas son <b>sujetos</b></td><td>los ${M.EXP.n} voluntarios</td></tr>
        <tr><td><b>factor</b> (variable explicativa)</td><td>lo que el experimentador cambia</td><td>cafeína</td></tr>
        <tr><td><b>niveles</b></td><td>los valores a los que se fija un factor</td><td>una pastilla de cafeína, un placebo</td></tr>
        <tr><td><b>tratamiento</b></td><td>la condición que recibe una unidad: un nivel de cada factor</td><td>2 tratamientos</td></tr>
        <tr><td><b>variable de respuesta</b></td><td>lo que se mide en cada unidad</td><td>tiempo de reacción (ms)</td></tr>
      </table>
      <p>Con dos factores, los tratamientos son las combinaciones de sus niveles: cafeína (sí, no) y sueño (4 h, 8 h) darían 2 × 2 = 4 tratamientos.</p>
      <p>Los voluntarios se mezclaron al azar en dos grupos de ${M.EXP.n / 2}: un <b>diseño completamente aleatorizado</b>. El <b>grupo de control</b> tomó el placebo; muestra lo que pasa sin el tratamiento. Tiempos de reacción medios: cafeína ${f1(M.MCAF)} ms, placebo ${f1(M.MPLA)} ms.</p>
      <p>Los voluntarios no son una muestra aleatoria de nadie: los experimentos casi siempre usan a quienes aceptan participar. Eso limita hasta dónde llega el resultado (3.7).</p>`,
    cam: { target: [ST.exp, 1.8, 0], az: 0, el: 3, dist: 37 }, lit: 'units', look: {}, scene: 'exp',
    fig: "El experimento de la cafeína",
  },
  {
    kicker: '3.5', title: "Los principios del diseño de experimentos", sub: "comparación, asignación aleatoria, control, replicación",
    body: `
      <p class="lede">Un experimento bien diseñado se apoya en cuatro principios.</p>
      <p><b>1. Comparación.</b> Al menos dos tratamientos, o un tratamiento y un grupo de control. El tiempo de reacción con cafeína no significa nada sin el tiempo de reacción sin ella.</p>
      <p><b>2. Asignación aleatoria.</b> Las unidades se asignan a los tratamientos por azar. Esto equilibra entre los grupos las demás variables que afectan la respuesta (sueño, edad, práctica), de modo que una diferencia restante se debe al tratamiento o al azar, no a la <b>confusión</b>.</p>
      <p><b>3. Control.</b> Mantén todo lo demás igual para cada unidad: la misma hora del día, la misma pantalla, las mismas instrucciones. Así se eliminan fuentes de variación y de confusión.</p>
      <p><b>4. Replicación.</b> Suficientes unidades en cada grupo para que las diferencias debidas al azar entre ellos tiendan a compensarse. Un voluntario por grupo podría mostrar cualquier cosa.</p>
      <p><b>Placebo y cegamiento.</b> Las personas responden por el solo hecho de ser tratadas: el <b>efecto placebo</b>. Un <b>placebo</b> es un tratamiento falso que se ve igual que el real, de modo que ambos grupos esperan lo mismo. En un experimento <b>simple ciego</b>, los sujetos (o quienes los miden) no saben quién recibió qué; en uno <b>doble ciego</b>, ninguno de los dos lo sabe.</p>
      <p><b>Describir la asignación aleatoria</b> (una tarea frecuente en el examen): numera a los voluntarios del 1 al ${M.EXP.n}, escribe los números en papelitos idénticos, mézclalos en un sombrero y saca ${M.EXP.n / 2}; esos reciben cafeína y el resto, el placebo. Di cómo, con qué y quién recibe qué.</p>`,
    cam: { target: [ST.exp, 2.0, 0], az: 0, el: 3, dist: 36 }, lit: 'groups', look: {}, scene: 'exp',
    fig: "Asignados con una mezcla al azar",
  },
  {
    kicker: '3.6', title: "Selección de un diseño experimental", sub: "diseños completamente aleatorizados y de bloques aleatorizados",
    body: `
      <p class="lede">Un <b>diseño completamente aleatorizado</b> asigna todas las unidades a los tratamientos al azar. Un <b>diseño de bloques aleatorizados</b> primero las agrupa en <b>bloques</b> de unidades similares y luego asigna al azar dentro de cada bloque.</p>
      <p>Quienes toman café con regularidad quizá casi no respondan a una dosis más. Si, por azar, la mayoría de ellos quedara en el grupo de cafeína, el efecto se vería menor. Por eso se forman bloques según el hábito de tomar café:</p>
      <table class="data">
        <tr><th>bloque</th><th>unidades</th><th>cafeína</th><th>placebo</th></tr>
        <tr><td>bebedores de café</td><td>${BL_D}</td><td>${BL_D / 2}</td><td>${BL_D / 2}</td></tr>
        <tr><td>no bebedores</td><td>${BL_N}</td><td>${BL_N / 2}</td><td>${BL_N / 2}</td></tr>
      </table>
      <p>Cada bloque es un pequeño experimento completamente aleatorizado, y los tratamientos se comparan dentro de cada bloque. La variación causada por el hábito de tomar café se elimina de la comparación, así que el efecto del tratamiento se estima con más precisión.</p>
      <p>Forma bloques según una variable que esperes que afecte la respuesta. El bloqueo es a los experimentos lo que la estratificación es a las muestras: primero agrupa unidades similares y luego usa el azar dentro de cada grupo. Los bloques se forman antes de la asignación aleatoria, y un bloque no es un tratamiento.</p>
      <p>«Controla lo que puedas, forma bloques con lo que no puedas controlar, aleatoriza el resto».</p>`,
    cam: { target: [ST.block, 1.5, 0], az: 0, el: 3, dist: 35 }, lit: 'blocks', look: {}, scene: 'block',
    fig: "Formar bloques, luego aleatorizar",
  },
  {
    kicker: '3.6', title: "Diseño de pares emparejados", sub: "bloques de dos",
    body: `
      <p class="lede">Un <b>diseño de pares apareados</b> compara dos tratamientos en pares de unidades muy parecidas, o en una unidad que recibe ambos tratamientos.</p>
      <p>Aquí cada uno de los ${M.PAIRS.n} voluntarios se evalúa dos veces, una después de cada pastilla, en días distintos. Un volado decide el orden: ${CAF_FIRST} tomaron cafeína primero y ${M.PAIRS.n - CAF_FIRST} el placebo primero. Las personas se vuelven más rápidas con la práctica, así que un orden fijo mezclaría el efecto de la cafeína con el de la práctica; aleatorizar el orden lo equilibra.</p>
      <table class="data">
        <tr><th>voluntario</th>${M.PAIR_DATA.map((_, j) => `<td>${j + 1}</td>`).join('')}</tr>
        <tr><th>cafeína</th>${M.PAIR_DATA.map(p => `<td>${p.caf}</td>`).join('')}</tr>
        <tr><th>placebo</th>${M.PAIR_DATA.map(p => `<td>${p.pla}</td>`).join('')}</tr>
        <tr><th>diferencia</th>${M.PAIR_DATA.map(p => `<td>${p.d}</td>`).join('')}</tr>
      </table>
      <p>El análisis usa las <b>diferencias</b>, placebo menos cafeína, una por voluntario: media ${f1(M.PD_MEAN)} ms, desviación estándar ${f1(M.PD_SD)} ms. Cada voluntario sirve como su propio control, así que las grandes diferencias de tiempo de reacción entre personas desaparecen.</p>
      <p>Los pares también pueden ser dos unidades muy parecidas: gemelos, dos mitades de un campo, dos estudiantes con la misma calificación. Entonces un volado decide cuál de los dos recibe cada tratamiento.</p>`,
    cam: { target: [ST.pairs, 2.2, 0], az: 0, el: 3, dist: 33 }, lit: 'subjects', look: {}, scene: 'pairs',
    fig: "Cada voluntario, dos veces",
  },
  {
    kicker: '3.7', title: "Inferencia y experimentos", sub: "¿la diferencia es estadísticamente significativa?",
    body: `
      <p class="lede">Una diferencia entre grupos de tratamiento es <b>estadísticamente significativa</b> cuando es demasiado grande para explicarse de manera plausible solo por el azar de la asignación aleatoria.</p>
      <p>En el experimento de la cafeína (3.5):</p>
      <div class="eq">${tex(String.raw`\bar{x}_{\text{placebo}} - \bar{x}_{\text{caffeine}} = ${f1(M.MPLA)} - ${f1(M.MCAF)} = ${f1(M.DIFF)}\ \text{ms}`)}</div>
      <p>Aunque la cafeína no hiciera nada, los dos grupos de ${M.EXP.n / 2} diferirían un poco, según quién haya quedado en cada uno. ¿Cuánto? Supón que cada voluntario habría tenido el mismo tiempo de reacción con cualquiera de las dos pastillas. Reparte de nuevo al azar los ${M.EXP.n} en dos grupos de ${M.EXP.n / 2} y calcula la diferencia de medias. Hazlo ${M.RAND.R} veces.</p>
      <p>Solo por azar se obtuvieron diferencias de ${f1(R_LO)} a ${f1(R_HI)} ms, centradas cerca de 0; ${M.AS_BIG === 0 ? 'none' : M.AS_BIG} de las ${M.RAND.R} fue tan grande como ${f1(M.DIFF)} ms. Por lo tanto, es muy poco probable que una diferencia tan grande ocurra solo por azar: es estadísticamente significativa y da evidencia convincente de que la cafeína acorta el tiempo de reacción en voluntarios como estos.</p>
      <p>Significativo quiere decir «no atribuible de manera plausible al azar», no «grande» ni «importante». Y una diferencia que no es significativa no demuestra que el tratamiento no tenga efecto; quizá el estudio es demasiado pequeño para detectarlo.</p>`,
    cam: { target: [ST.rand, 0.4, 0], az: 0, el: 3, dist: 34 }, lit: 'randDist', look: {}, scene: 'rand',
    fig: "Lo que hace el azar por sí solo",
  },
  {
    kicker: '3.7', title: "El alcance de la inferencia", sub: "qué conclusiones permite sacar el diseño de un estudio",
    body: `
      <p class="lede">La selección aleatoria permite generalizar a la población de la que salió la muestra. La asignación aleatoria permite concluir causa y efecto. Cada una cumple una función distinta.</p>
      <table class="data">
        <tr><th></th><th>asignación aleatoria</th><th>sin asignación aleatoria</th></tr>
        <tr><th>selección aleatoria</th><td>causa y efecto, para la población</td><td>solo asociación, para la población</td></tr>
        <tr><th>sin selección aleatoria</th><td>causa y efecto, para unidades como las estudiadas</td><td>solo asociación, para las unidades estudiadas</td></tr>
      </table>
      <p><b>El experimento de la cafeína</b> (lit): voluntarios, asignados al azar. La cafeína causó las reacciones más rápidas, pero solo en personas como estos voluntarios.</p>
      <p><b>La encuesta sobre la licencia</b>: una MAS de la escuela, sin tratamiento. La proporción de la muestra estima la de la escuela; no dice nada sobre causa.</p>
      <p><b>El estudio del café en el que los estudiantes elegían</b> (3.2): ninguna de las dos. Muestra una asociación entre esos estudiantes, que el sueño puede explicar.</p>
      <p>Errores comunes: afirmar que un experimento aleatorizado con voluntarios se aplica a todos; afirmar causa a partir de una encuesta aleatoria grande. Una muestra grande no reemplaza la asignación aleatoria, y la asignación aleatoria no reemplaza la selección aleatoria.</p>`,
    cam: { target: [ST.scope + 0.2, 0.2, 0], az: 0, el: 3, dist: 40 }, lit: 'scopeAsg', look: {}, scene: 'scope',
    fig: "Selección y asignación",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const popNow = s => { const st = M.popAt(M.clk(s, 'pop')); return Math.min(st.k, M.KPOP - 1); };
const shown = (key, s) => M.shownOf(key, M.clk(s, key));
const scopeText = {
  scopeBoth: "Una muestra aleatoria, asignada al azar a los tratamientos: el diseño más sólido. Una diferencia significativa muestra causa y efecto, y la conclusión se extiende a la población muestreada.",
  scopeSel: "Una muestra aleatoria, sin tratamientos impuestos (una encuesta). Los resultados se generalizan a la población, pero solo muestran una asociación.",
  scopeAsg: "Voluntarios, asignados al azar: la mayoría de los experimentos. Una diferencia significativa muestra causa y efecto, pero solo para unidades como las del estudio.",
  scopeNone: "Voluntarios, grupos tal como se dan: nada es aleatorio. Los datos describen solo a estos sujetos y muestran solo asociación.",
};
export const PLATES = {
  population: { text: `Cada estudiante de la escuela, una bola por cada uno: la población. Las bolas oscuras tienen licencia de conducir. El parámetro p es su proporción: ${M.COUNT}/${M.N}.`,
    facts: () => [['students', `${M.N}`], ["con licencia de conducir", `${M.COUNT}`], ['p', `${M.P}`]] },
  sample: { text: `Los ${n} estudiantes de esta muestra, primero los que tienen licencia. Cada conjunto de ${n} estudiantes tuvo la misma probabilidad de ser el elegido.`,
    facts: s => { const k = popNow(s); return [['sample', `${k + 1}`], ["con licencia de conducir", `${Math.round(M.PHATS[k] * n)} of ${n}`], ['p̂', f2(M.PHATS[k])]]; } },
  dotplot: { text: "Un punto por cada p̂ de cada muestra. Se dispersan alrededor de p por azar: variabilidad muestral.", facts: () => [['samples', `${M.KPOP}`], ["media de p̂", f3(M.PH_MEAN)], ["DE de p̂", f3(M.PH_SD)]] },
  param: { text: "El parámetro: la proporción de toda la escuela con licencia. Es fijo y, en la práctica, desconocido.", facts: () => [['p', `${M.P}`]] },
  obsStudy: { text: "Los estudiantes eligieron por sí mismos. Los cansados eligieron café, así que el sueño se mezcla con el café: una variable de confusión.", facts: () => [["bien descansados, café", `${M.OBS_COUNTS.obs[0]} de 12`], ["bien descansados, sin café", `${M.OBS_COUNTS.obs[1]} de 12`]] },
  expStudy: { text: "Una mezcla aleatoria decidió. El sueño queda más o menos equilibrado entre los grupos, así que no puede explicar una diferencia entre ellos.", facts: () => [["bien descansados, café", `${M.OBS_COUNTS.exp[0]} de 12`], ["bien descansados, sin café", `${M.OBS_COUNTS.exp[1]} de 12`]] },
  srs: { text: `Estudiantes numerados del 001 al ${M.N}, elegidos leyendo dígitos aleatorios de tres en tres, omitiendo repeticiones y números fuera de rango.`, facts: s => [['chosen', `${M.SRS_IDX.slice(0, shown('srs', s)).length} of ${n}`], ['p̂', f2(M.SRS_PHAT)]] },
  strat: { text: `Una MAS de ${M.STRAT_N} dentro de cada grado. La tenencia de licencia difiere mucho entre grados, así que esto da una estimación más estable que una MAS.`, facts: () => M.POP.grades.map((g, k) => [`grade ${g}`, `${M.STRAT[k].filter(i => M.LIC[i]).length} de ${M.STRAT_N} con licencia`]) },
  cluster: { text: `${M.CLUSTER.take} grupos de asesoría elegidos al azar y todos sus estudiantes incluidos. Cada grupo tiene dos estudiantes de cada grado, así que cada uno es una pequeña copia de la escuela.`, facts: () => [['groups', M.CL_GROUPS.map(g => g + 1).join(', ')], ['students', `${M.CL_IDX.length}`], ['p̂', f3(M.CL_PHAT)]] },
  sys: { text: `Un inicio aleatorio entre los primeros ${M.SYS.k}, y luego cada ${M.SYS.k}.º estudiante de la lista.`, facts: () => [['start', `${M.SYS.start}`], ['k', `${M.SYS.k}`], ['p̂', f2(M.SYS_PHAT)]] },
  frame: { text: "La lista de la que se sacan las muestras. Le falta el grado 9: subcobertura. Nunca pueden ser elegidos, y pocos de ellos conducen.", facts: () => [["en la lista", `${M.FRAME.length} of ${M.N}`], ["proporción con licencia", f3(M.P_FRAME)], ["toda la escuela", `${M.P}`]] },
  stripA: { text: "Muestras de 20 de toda la escuela: centradas en p (sin sesgo), pero dispersas.", facts: () => [["media de p̂", f3(SA.m)], ['SD', f3(SA.s)]] },
  stripB: { text: "Muestras de 20 de la lista del portal: se centran demasiado arriba. Sesgo: todas las muestras fallan del mismo modo.", facts: () => [["media de p̂", f3(SB.m)], ['SD', f3(SB.s)], ["proporción de la lista", f3(M.P_FRAME)]] },
  stripC: { text: "Muestras de 80 de toda la escuela: siguen centradas en p y con menos dispersión. Una muestra aleatoria más grande reduce la variabilidad, no el sesgo.", facts: () => [["media de p̂", f3(SC.m)], ['SD', f3(SC.s)]] },
  biasParam: { text: "El parámetro al que las muestras intentan acertar.", facts: () => [['p', `${M.P}`]] },
  units: { text: `Las unidades experimentales: ${M.EXP.n} voluntarios. A cada uno se le asigna un tratamiento al azar y se le mide.`, facts: () => [['subjects', `${M.EXP.n}`], ['caffeine', `${M.EXP.n / 2}`], ['placebo', `${M.EXP.n / 2}`]] },
  groups: { text: "Los dos grupos de tratamiento, formados por una mezcla aleatoria. El grupo del placebo es el grupo de control.", facts: () => [['treatments', "cafeína, placebo"], ["unidades en cada uno", `${M.EXP.n / 2}`]] },
  responses: { text: "La variable de respuesta, el tiempo de reacción, de cada voluntario, por grupo; las líneas son las medias de los grupos.", facts: () => [["media con cafeína", `${f1(M.MCAF)} ms`], ["media con placebo", `${f1(M.MPLA)} ms`], ['difference', `${f1(M.DIFF)} ms`]] },
  blocks: { text: "Los voluntarios se ordenaron primero por hábito de café (oscuro: bebedores habituales) y luego se dividieron al azar dentro de cada bloque: a la izquierda cafeína, a la derecha placebo.", facts: () => [["bebedores de café", `${BL_D / 2} + ${BL_D / 2}`], ['non-drinkers', `${BL_N / 2} + ${BL_N / 2}`]] },
  subjects: { text: "Cada columna es un voluntario, evaluado dos veces. Rojo: cafeína, azul: placebo. Un lanzamiento de moneda decidió el orden.", facts: () => [["primero cafeína", `${CAF_FIRST}`], ["primero placebo", `${M.PAIRS.n - CAF_FIRST}`]] },
  pdiffs: { text: "Tiempo con placebo menos tiempo con cafeína para cada voluntario. En su mayoría positivo: más rápido con cafeína.", facts: () => [["diferencia de medias", `${f1(M.PD_MEAN)} ms`], ['SD', `${f1(M.PD_SD)} ms`]] },
  shuffle: { text: "Los 24 tiempos de reacción, sin cambios, repartidos de nuevo al azar en dos grupos de 12 (rojo y azul). Las líneas son las medias de los dos grupos.", facts: s => { const st = M.randAt(M.clk(s, 'rand')); return [['reshuffle', st.held ? "según la asignación" : `${Math.min(st.k, M.RAND.R - 1) + 1}`]]; } },
  randDist: { text: "Las diferencias de medias producidas solo por azar, un punto por cada nueva mezcla. Centradas cerca de 0.", facts: () => [['reshuffles', `${M.RAND.R}`], ['range', `${f1(R_LO)} a ${f1(R_HI)} ms`], ["tan grande como la observada", `${M.AS_BIG}`]] },
  observed: { text: "La diferencia que realmente encontró el experimento. Más allá de casi todo lo que produjo el azar: estadísticamente significativa.", facts: () => [['observed', `${f1(M.DIFF)} ms`]] },
  ...Object.fromEntries(M.SCOPE.map(c => [c.key, { text: scopeText[c.key], facts: () => [["generalizar a la población", c.sel ? 'yes' : 'no'], ["causa y efecto", c.asg ? 'yes' : 'no']] }])),
};
