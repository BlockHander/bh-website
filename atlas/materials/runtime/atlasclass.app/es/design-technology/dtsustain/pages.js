// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, O = M.OBS, K = M.KET, C = M.CAN, F = M.FLOW, D = M.DIS, Fz = M.FAST, L = M.LCA, E = M.ECO;
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Diseño sustentable", sub: "responsabilidad, economía circular y ciclos de vida",
    body: `
      <p class="lede">Todo producto tiene una vida: sus materiales se extraen o se cultivan, se fabrica, se transporta, se usa y, por último, se tira, se reutiliza o se recicla. La mayor parte de lo que ocurre en cada etapa se decide en el tablero de diseño.</p>
      <p>Este capítulo empieza con la <b>responsabilidad de quien diseña</b>: hacia los usuarios, hacia las personas que fabrican el producto y hacia el planeta, incluyendo cuánto tiempo debe durar un producto y si se puede reparar. Luego vienen las estrategias del <b>diseño sostenible</b> y la <b>economía circular</b>, que buscan mantener en uso los productos y los materiales en lugar de enviarlos al relleno sanitario.</p>
      <p>Por último, las herramientas para juzgar un diseño: el <b>análisis de producto</b> frente a criterios, con usuarios reales, y, en HL, el <b>análisis del ciclo de vida</b>, que suma los impactos de un producto de la cuna a la tumba. Un producto recorre esas páginas: una botella de bebida.</p>`,
    cam: { target: [ST.life, 0.5, 0], az: 0, el: 34, dist: 62 }, lit: 'bottle', look: {}, scene: 'life',
    fig: "El ciclo de vida de una botella",
  },
  {
    kicker: "C1.1 · IB Design Technology", title: "La responsabilidad del diseñador", sub: "ética y obsolescencia programada",
    body: `
      <p class="lede">Las decisiones de quien diseña llegan mucho más allá del producto: a las personas que lo usan, a las que lo fabrican y al entorno del que se obtiene y en el que termina.</p>
      <p>El <b>diseño ético</b> significa productos seguros y honestos sobre lo que hacen; que incluyan a personas de distintas capacidades, edades y culturas; que se fabriquen sin explotar a los trabajadores; y que respeten la privacidad y los datos de los usuarios. Quienes diseñan también eligen si diseñar o no: algunos planteamientos deberían cuestionarse.</p>
      <p>La <b>obsolescencia programada</b> consiste en diseñar un producto con una vida útil limitada, para que se reemplace antes. Toma varias formas:</p>
      ${tbl(['kind', "cómo termina la vida de un producto"], [["<b>funcional</b>", "piezas que se desgastan pronto, baterías que no se pueden reemplazar"], ["<b>tecnológica</b>", "actualizaciones de software que se detienen, nuevos estándares que los productos viejos no pueden cumplir"], ["<b>percibida</b> (de estilo)", "la moda y la mercadotecnia hacen que un producto que funciona parezca pasado de moda"]])}
      <p>Vende más productos, pero cada uno carga con el impacto de su fabricación. En la figura, en ${O.years} años, un teléfono diseñado para durar ${O.short} años se compra ${O.nShort} veces y uno diseñado para durar ${O.long} años, ${O.nLong} veces. A unos ${O.co2} kg de CO₂e por fabricar cada uno (hipotético), eso es ${O.cShort} kg frente a ${O.cLong} kg: la mitad de las emisiones de fabricar teléfonos, para el mismo uso.</p>`,
    cam: { target: [ST.obsolete + 1.8, 1.0, 0], az: 0, el: 6, dist: 48 }, lit: 'short', look: {}, scene: 'obsolete',
    fig: "Dos teléfonos a lo largo de diez años",
  },
  {
    kicker: "C1.1 · IB Design Technology", title: "El derecho a reparar", sub: "productos diseñados para poder repararse",
    body: `
      <p class="lede">El <b>derecho a reparar</b> es la idea de que los dueños, y los reparadores independientes, deben poder arreglar los productos que compran, con acceso a piezas, herramientas e información.</p>
      <p>Leyes de la UE y de varios estados de EE. UU. exigen ahora a algunos fabricantes que suministren refacciones y manuales de reparación durante varios años. Desde 2021, Francia exige que muchos productos electrónicos muestren un <b>índice de reparabilidad</b> sobre 10, construido con criterios como estos, cada uno calificado sobre 10:</p>
      ${tbl(['criterion', "teléfono A", "teléfono B"], M.RCRIT.map((c, i) => [c, M.RSCORE.A[i], M.RSCORE.B[i]]).concat([["<b>índice</b> (la media)", `<b>${f(M.RIX.A, 1)}</b>`, `<b>${f(M.RIX.B, 1)}</b>`]]))}
      <div class="eq">${tex(String.raw`\text{A: } \frac{${M.RSCORE.A.join('+')}}{${M.RCRIT.length}} = ${f(M.RIX.A, 1)} \qquad \text{B: } \frac{${M.RSCORE.B.join('+')}}{${M.RCRIT.length}} = ${f(M.RIX.B, 1)}`)}</div>
      <p>(Los teléfonos y las puntuaciones son hipotéticos; el índice real pondera sus criterios y subcriterios.) En la figura, el teléfono A se desarma con cuatro tornillos estándar: la batería y la pantalla se pueden cambiar en minutos. La pantalla y la batería del teléfono B están pegadas; abrirlo haciendo palanca corre el riesgo de romper la pantalla. Diseñar para reparar significa sujetadores estándar en lugar de adhesivo, piezas modulares, refacciones a la venta y manuales publicados.</p>`,
    cam: { target: [ST.repair, 1.4, 0], az: 0, el: 30, dist: 44 }, lit: 'phoneA', look: {}, scene: 'repair',
    fig: "Un teléfono atornillado y uno pegado",
  },
  {
    kicker: "C2.1 · IB Design Technology", title: "Diseño para la sustentabilidad", sub: "los tres pilares",
    body: `
      <p class="lede">El <b>desarrollo sostenible</b> satisface las necesidades del presente sin comprometer la capacidad de las generaciones futuras de satisfacer las suyas. Un producto sostenible lo hace de tres maneras a la vez.</p>
      ${tbl(['pillar', "un diseñador se pregunta"], [["<b>ambiental</b>", "¿Cuánto material y energía usa? ¿Qué emite? ¿Qué pasa con él al final?"], ["<b>social</b>", "¿Es seguro y justo para quienes lo fabrican, lo usan y lo desechan? ¿Atiende sus necesidades?"], ["<b>económico</b>", "¿Se puede fabricar y vender a un precio que mantenga a flote el negocio y a sus trabajadores?"]])}
      <p>Un producto que satisface solo uno o dos pilares no es sostenible: un producto barato y reciclable hecho por trabajadores explotados no pasa la prueba social; un producto ético y de bajo impacto que nadie puede pagar no pasa la económica. La figura desliza los tres juntos; la sostenibilidad está donde se traslapan. Las empresas que informan sobre los tres hablan del <b>triple balance</b>: personas, planeta, ganancias.</p>
      <p>El <b>ecodiseño</b> convierte el pilar ambiental en estrategias aplicadas en cada etapa del ciclo de vida: elegir materiales de bajo impacto, usar menos cantidad, hacer eficiente la producción, reducir el empaque y el transporte, reducir la energía y los consumibles durante el uso, hacer que el producto dure y planear su fin de vida.</p>`,
    cam: { target: [ST.pillars, 2.2, 0], az: 0, el: 0, dist: 46 }, lit: 'core', look: {}, scene: 'pillars',
    fig: "Ambiental, social, económico",
  },
  {
    kicker: "C2.1 · IB Design Technology", title: "Menos material, mayor duración, menos energía", sub: "desmaterialización, durabilidad, energía durante el uso",
    body: `
      <p class="lede">La <b>desmaterialización</b> entrega la misma función con menos material. Una lata de aluminio para bebidas que pesaba unos ${f(C.m0, 1)} g a principios de la década de 1970 (unas ${C.then} por libra) pesa hoy unos ${f(C.m1, 1)} g (unas ${C.now} por libra): ${r0(C.cut)}% menos metal para la misma bebida. Llevado más lejos, un producto se vuelve un servicio: música en streaming en lugar de discos, un auto compartido en lugar de propio.</p>
      <p>La <b>durabilidad</b> reparte el impacto de fabricar un producto entre más años de uso. Un producto que dura el doble reduce a la mitad el impacto de fabricarlo por año.</p>
      <p>En los productos que usan energía, la etapa de <b>uso</b> suele ser la que más importa. Una tetera eléctrica de ${K.P / 1000} kW calienta agua de ${K.t0} °C a ${K.t1} °C:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}Q_\text{full} &= mc\Delta T = ${K.full}\times${K.c}\times${K.dT} = ${r0(K.Qfull / 1000)}\ \text{kJ}\\ Q_\text{mug} &= ${K.cup}\times${K.c}\times${K.dT} = ${r0(K.Qcup / 1000)}\ \text{kJ}\end{aligned}`)}</div>
      <p>Hervir solo lo necesario ahorra ${f(K.save, 3)} kWh cada vez; con ${K.boils} hervidos al día eso son unos ${r0(K.year)} kWh al año con una sola tetera. En la figura el agua de una taza hierve en ${r0(K.tCup)} s, la tetera llena en ${r0(K.tFull)} s. El diseño puede influir en el hábito: un indicador de nivel claro, una marca mínima de una taza, una tetera que calienta solo lo que se sirve.</p>`,
    cam: { target: [ST.energy - 1.5, 2.6, 0], az: 0, el: 10, dist: 52 }, lit: 'ebars', look: {}, scene: 'energy',
    fig: "Una tetera llena y la cantidad para una taza",
  },
  {
    kicker: "C2.2 · IB Design Technology", title: "La economía circular", sub: "lineal y circular",
    body: `
      <p class="lede">La mayoría de los productos siguen una <b>economía lineal</b>: se toman materiales, se fabrica un producto, se usa y se desecha. Cada producto nuevo necesita material nuevo, y el viejo se vuelve residuo.</p>
      <p>Una <b>economía circular</b> diseña para eliminar los residuos. Sus tres principios, según los plantea la Fundación Ellen MacArthur, son eliminar los residuos y la contaminación, hacer circular los productos y los materiales con su mayor valor y regenerar los sistemas naturales.</p>
      <p>En la figura se fabrican ${F.n} productos uno tras otro. En la línea, cada uno toma una carga nueva de material y termina en el relleno sanitario: ${F.n} cargas en total. En el círculo, se recupera ${r0(F.r * 100)}% de cada producto y se usa para el siguiente:</p>
      <div class="eq">${tex(String.raw`\text{new material} = 1 + (${F.n} - 1)(1 - ${F.r}) = ${f(F.virgin, 2)}\ \text{loads}`)}</div>
      <p>una tercera parte de la cifra lineal, con ${f(F.n - F.virgin, 2)} cargas que no llegan al relleno sanitario. La recuperación real nunca es completa: los materiales se pierden, se degradan o se contaminan, así que una economía circular también necesita productos que usen menos desde el principio y que duren más.</p>`,
    cam: { target: [ST.flow + 0.5, 1.4, 0], az: 0, el: 6, dist: 54 }, lit: 'circular', look: {}, scene: 'flow',
    fig: "Lineal y circular",
  },
  {
    kicker: "C2.2 · IB Design Technology", title: "El diagrama de mariposa", sub: "ciclos técnicos y biológicos",
    body: `
      <p class="lede">El <b>diagrama de la mariposa</b> de la Fundación Ellen MacArthur muestra cómo fluyen los materiales en una economía circular. Por el centro corre la cadena de valor, de los materiales a las piezas, los productos, los servicios y los usuarios. Los ciclos de cada lado son sus alas.</p>
      <p>El <b>ciclo técnico</b> es para los materiales que no se agotan con el uso: metales, plásticos, electrónicos. Sus ciclos, de adentro hacia afuera:</p>
      ${tbl(['loop', "qué ocurre"], [["<b>mantener, reparar</b>", "el usuario mantiene el producto funcionando"], ["<b>reutilizar, redistribuir</b>", "pasa a otro usuario tal como está"], ["<b>reacondicionar, refabricar</b>", "se restaura, o se reconstruye con piezas usadas hasta dejarlo como nuevo"], ["<b>reciclar</b>", "se descompone en sus materiales"]])}
      <p>El ciclo más interno conserva más valor: reparar un producto ahorra toda la energía y el trabajo de sus piezas, mientras que reciclar ahorra solo el material, a costa de reprocesarlo. Por eso quienes diseñan buscan el ciclo más corto posible.</p>
      <p>El <b>ciclo biológico</b> es para los materiales que se consumen, como los alimentos, el algodón y la madera. Se <b>encadenan en cascada</b> por usos de valor decreciente (de la madera al aglomerado y al combustible), se les extraen sustancias bioquímicas y regresan al suelo mediante composta o digestión anaerobia, que también produce biogás. Los productos que mezclan los dos, como las mezclas de algodón y poliéster, no pertenecen a ninguno de los ciclos.</p>`,
    cam: { target: [ST.butterfly, 1.5, 0], az: 0, el: 4, dist: 52 }, lit: 'inner', look: {}, scene: 'butterfly',
    fig: "Ciclos técnicos y biológicos",
  },
  {
    kicker: "C2.2 · IB Design Technology", title: "Diseño para el desmontaje", sub: "y la refabricación",
    body: `
      <p class="lede">El <b>diseño para el desensamble</b> hace que un producto se pueda desarmar rápido, para repararlo, mejorarlo, refabricarlo o clasificarlo en materiales puros para reciclarlo.</p>
      <ul>
        <li>menos piezas y menos tipos de material;</li>
        <li>tornillos y encajes a presión en lugar de adhesivo, soldaduras o remaches; cabezas de sujetadores estándar;</li>
        <li>módulos que se desconectan: una batería con un conector, no soldada;</li>
        <li>materiales marcados con su tipo (como los códigos de resina de los plásticos).</li>
      </ul>
      <p>En la figura, el diseño A se desarma con ${D.A.screw} tornillos, ${D.A.snap} encajes a presión y un conector enchufable. Con tiempos por sujetador de ${Fz.screw} s, ${Fz.snap} s y ${Fz.plug} s (hipotéticos), y ${Fz.glue} s por cada unión pegada que hay que calentar y separar haciendo palanca:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t_A &= ${D.A.screw}(${Fz.screw}) + ${D.A.snap}(${Fz.snap}) + ${D.A.plug}(${Fz.plug}) = ${D.tA}\ \text{s}\\ t_B &= ${D.B.screw}(${Fz.screw}) + ${D.B.glue}(${Fz.glue}) + ${D.B.plug}(${Fz.plug}) = ${D.tB}\ \text{s}\end{aligned}`)}</div>
      <p>La <b>refabricación</b> devuelve un producto usado a su condición de nuevo, con garantía: se desarma, se limpia, se inspecciona, se reemplazan las piezas desgastadas y se reconstruye. Los motores y cajas de cambios de autos, los cartuchos de impresora y los muebles de oficina se refabrican de forma rutinaria, con una fracción del material y la energía de uno nuevo. Solo conviene si el producto se desarma con facilidad.</p>`,
    cam: { target: [ST.disasm + 1.5, 1.8, 0], az: 16, el: 18, dist: 46 }, lit: 'battery', look: {}, scene: 'disasm',
    fig: "Un producto desarmado contra el reloj",
  },
  {
    kicker: "C3.1 · IB Design Technology", title: "Análisis y evaluación de productos", sub: "criterios y pruebas con usuarios",
    body: `
      <p class="lede">El <b>análisis de producto</b> juzga un producto existente frente a un conjunto de criterios: para aprender de él, para compararlo con sus rivales o para evaluar un prototipo frente a su especificación.</p>
      <p>Los criterios típicos son función, ergonomía, estética, durabilidad, costo, materiales y fabricación, seguridad y sostenibilidad. La evidencia viene de varios métodos: <b>ensayos con usuarios</b>, en los que las personas usan el producto en su entorno real y opinan sobre él; <b>pruebas de desempeño</b> (pruebas de caída, tareas cronometradas, mediciones); <b>evaluación por expertos</b>; y <b>benchmarking</b> frente a productos competidores.</p>
      <p>Aquí un panel de cinco usuarios calificó dos botellas de 1 a 5 en seis criterios (hipotético). La figura grafica las medias:</p>
      ${tbl(['criterion', "botella X", "botella Y"], M.ACRIT.map((c, i) => [c, f(M.MEANS.X[i], 1), f(M.MEANS.Y[i], 1)]).concat([["<b>total</b>", `<b>${f(M.OVERALL.X, 2)}</b>`, `<b>${f(M.OVERALL.Y, 2)}</b>`]]))}
      <p>X gana en función y apariencia; Y en ergonomía, durabilidad y sostenibilidad, y en el total. Un diagrama de radar muestra esta forma de un vistazo. La evaluación debe decir qué tan confiable es la evidencia: cinco usuarios son una muestra pequeña, quizá no representativa; las puntuaciones son subjetivas; y los criterios podrían merecer pesos distintos.</p>`,
    cam: { target: [ST.analysis, 1.8, 0], az: 0, el: 0, dist: 46 }, lit: 'prodX', look: {}, scene: 'analysis',
    fig: "Dos botellas según seis criterios",
  },
  {
    kicker: "C3.2 · IB Design Technology HL", title: "Análisis del ciclo de vida", sub: "de la cuna a la tumba",
    body: `
      <p class="lede">Un <b>análisis del ciclo de vida</b> (ACV) mide los impactos ambientales de un producto durante toda su vida, para poder comparar diseños y hallar sus peores etapas.</p>
      <p>Estandarizado en la norma ISO 14040, tiene cuatro fases: <b>objetivo y alcance</b> (qué se compara, y la <b>unidad funcional</b>, como una bebida transportada); <b>análisis de inventario</b> (cada entrada de material y energía y cada salida de emisiones y residuos en cada etapa); <b>evaluación de impacto</b> (lo que causan esos flujos: calentamiento global, acidificación, agotamiento de recursos); e <b>interpretación</b>.</p>
      <p>Las etapas son materias primas, fabricación, distribución, uso y fin de vida. Un estudio que se detiene en la puerta de la fábrica es <b>de la cuna a la puerta</b>; uno que llega hasta el desecho es <b>de la cuna a la tumba</b>; uno en el que los materiales se vuelven un producto nuevo es <b>de la cuna a la cuna</b>.</p>
      <p>La figura construye el inventario de energía de una botella desechable de PET de ${M.PET.m * 1000} g (valores aproximados y típicos), etapa por etapa:</p>
      ${tbl(['stage', "energía (MJ)"], M.STAGES.map((s, i) => [s, f(L.pet[i], 2)]).concat([["<b>total</b>", `<b>${f(L.petEach, 2)}</b>`]]))}
      <p>La materia prima, ${M.PET.m * 1000} g a unos ${M.PET.ee} MJ/kg, es ${r0(L.pet[0] / L.petEach * 100)}% del total. Así que una botella más ligera, o de PET reciclado, ataca la etapa más grande.</p>`,
    cam: { target: [ST.stages, 2.6, 0], az: 0, el: 12, dist: 54 }, lit: 'stagebars', look: {}, scene: 'stages',
    fig: "La energía de una botella de PET, etapa por etapa",
  },
  {
    kicker: "C3.2 · IB Design Technology HL", title: "Comparación de dos botellas", sub: "una comparación de ACV",
    body: `
      <p class="lede">Un ACV es más útil como comparación. Aquí la unidad funcional es un llenado de una botella de 500 mL, y las opciones son una botella nueva de PET desechable cada vez, o una botella reutilizable de acero inoxidable que se lava después de cada uso.</p>
      ${tbl(['stage', "PET (MJ)", "acero (MJ)"], M.STAGES.map((s, i) => [s, f(L.pet[i], 2), i === 3 ? `${f(L.steel[i], 2)} por uso` : f(L.steel[i], 2)]))}
      <p>La botella de acero (${M.STEEL.m * 1000} g a unos ${M.STEEL.ee} MJ/kg) empieza ${f(L.steelFixed, 1)} MJ atrás, y luego agrega solo ${L.steelUse} MJ por uso por el lavado; el PET agrega ${f(L.petEach, 2)} MJ en cada uso. Alcanzan el equilibrio cuando</p>
      <div class="eq">${tex(String.raw`${f(L.steelFixed, 1)} + ${L.steelUse}n = ${f(L.petEach, 2)}n \;\Rightarrow\; n = \frac{${f(L.steelFixed, 1)}}{${f(L.petEach, 2)} - ${L.steelUse}} = ${f(L.even, 1)}`)}</div>
      <p>así que a partir del uso ${Math.ceil(L.even)}, la botella de acero ha gastado menos energía. La respuesta depende de los supuestos (aquí valores aproximados y típicos): si se lava a mano con agua fría el equilibrio llega antes; si se pierde después de diez usos, nunca llega. Un buen ACV declara sus supuestos y prueba qué tan sensible es el resultado a ellos.</p>`,
    cam: { target: [ST.compare + 0.5, 2.0, 0], az: 0, el: 4, dist: 52 }, lit: 'even', look: {}, scene: 'compare',
    fig: "Energía frente al número de usos",
  },
  {
    kicker: "C3.2 · IB Design Technology HL", title: "Ecoindicadores", sub: "un solo número para muchos impactos",
    body: `
      <p class="lede">Un ACV completo da muchos impactos por separado. Un método de <b>eco-indicador</b> los pondera en una sola puntuación, para que quien diseña pueda comparar opciones con rapidez.</p>
      <p>El <b>Eco-indicator 99</b>, por ejemplo, modela el daño a la salud humana, a los ecosistemas y a los recursos, pondera los tres, y da puntuaciones en <b>milipuntos</b> (mPt) por kilogramo de material, por kilovatio-hora y por tonelada-kilómetro de transporte. Quien diseña multiplica cada cantidad por su indicador y suma.</p>
      <p>Con indicadores ilustrativos de ${M.EI.pet} mPt/kg para el PET y ${M.EI.steel} mPt/kg para el acero inoxidable:</p>
      ${tbl(['stage', "PET (mPt)", "acero (mPt)"], M.STAGES.map((s, i) => [s, f(E.pet[i], 1), i === 3 ? `${f(E.steel[i], 1)} por uso` : f(E.steel[i], 1)]).concat([["<b>para fabricar y entregar</b>", `<b>${f(E.petEach, 1)}</b> por botella`, `<b>${f(E.steelFixed, 1)}</b>`]]))}
      <div class="eq">${tex(String.raw`n = \frac{${f(E.steelFixed, 1)}}{${f(E.petEach, 1)} - ${E.steelUse}} = ${f(E.even, 1)}\ \text{uses}`)}</div>
      <p>La puntuación única coloca el equilibrio en unos ${r0(E.even)} usos, no ${r0(L.even)}: la puntuación única cuenta los impactos del material del acero más de lo que sugiere solo su energía. Los eco-indicadores son rápidos y fáciles de comparar, pero la ponderación es un juicio de valor, y un solo número oculta qué impactos lo determinan; sirven mejor para las decisiones tempranas de diseño que para las afirmaciones finales.</p>`,
    cam: { target: [ST.eco + 1, 2.0, 0], az: 0, el: 6, dist: 46 }, lit: 'ecobars', look: {}, scene: 'eco',
    fig: "Ecopuntos a medida que aumentan los usos",
  },
];

export const PLATES = {
  ring: { text: "El ciclo de vida: cinco etapas, y de vuelta al principio si la botella se recicla.", facts: () => [] },
  ...Object.fromEntries(M.STAGES.map((s, i) => [`st_${i}`, { text: `${cap(s)}.`, facts: () => [] }])),
  bottle: { text: "Una botella de PET para bebidas que recorre su vida.", facts: s => [['stage', M.STAGES[M.cycle(s, 'life', 5).k]]] },
  short: { text: `Un teléfono diseñado para durar ${O.short} años.`, facts: () => [["teléfonos en 10 años", `${O.nShort}`], ["CO₂e para fabricarlos", `${O.cShort} kg`]] },
  long: { text: `Un teléfono diseñado para durar ${O.long} años.`, facts: () => [["teléfonos en 10 años", `${O.nLong}`], ["CO₂e para fabricarlos", `${O.cLong} kg`]] },
  cursor: { text: "Los años que pasan.", facts: s => [['year', f(O.years * M.smooth(0.03, 0.85, M.U(s, 'obsolete')), 1)]] },
  phoneA: { text: "Teléfono A: la pantalla, la placa, la batería y la tapa se separan.", facts: () => [['repairability', `${f(M.RIX.A, 1)}/10`]] },
  phoneB: { text: "Teléfono B: pegado; la pantalla apenas se levanta.", facts: () => [['repairability', `${f(M.RIX.B, 1)}/10`]] },
  screws: { text: "Cuatro tornillos estándar mantienen unido al teléfono A.", facts: () => [] },
  glue: { text: "Adhesivo alrededor de la pantalla del teléfono B.", facts: () => [] },
  pboard: { text: "Los tres pilares de la sustentabilidad.", facts: () => [] },
  env: { text: "Ambiental: recursos, energía, emisiones, residuos.", facts: () => [] },
  soc: { text: "Social: salud, seguridad, trabajo justo, comunidades.", facts: () => [] },
  econ: { text: "Económico: costo, ganancia, empleos.", facts: () => [] },
  core: { text: "Donde las tres coinciden: diseño sostenible.", facts: () => [] },
  kfull: { text: `Una tetera llena hasta ${K.full} L.`, facts: () => [["energía para hervir", `${r0(K.Qfull / 1000)} kJ`], ['time', `${r0(K.tFull)} s`]] },
  kcup: { text: `Una tetera con ${K.cup} L, una taza y el mínimo.`, facts: () => [["energía para hervir", `${r0(K.Qcup / 1000)} kJ`], ['time', `${r0(K.tCup)} s`]] },
  ebars: { text: "Energía transferida al agua hasta ahora, Q = mcΔT.", facts: () => [["ahorrada por cada hervor", `${f(K.save, 3)} kWh`], ["un año", `${r0(K.year)} kWh`]] },
  linear: { text: "Extraer, fabricar, usar, desechar.", facts: () => [["material nuevo", `${F.n} cargas para ${F.n} productos`]] },
  landfill: { text: "Relleno sanitario, que crece con cada producto.", facts: () => [] },
  circular: { text: `Un ciclo que recupera ${r0(F.r * 100)}% de cada producto.`, facts: () => [["material nuevo", `${f(F.virgin, 2)} cargas para ${F.n} productos`]] },
  spine: { text: "La cadena de valor: materiales, piezas, producto, servicio, usuario.", facts: () => [] },
  inner: { text: "Mantener y reparar: el ciclo más corto.", facts: () => [] },
  tech: { text: "Ciclos técnicos: reutilizar, refabricar, reciclar.", facts: () => [] },
  bio: { text: "Ciclos biológicos: cascadas, sustancias bioquímicas, composta y biogás.", facts: () => [] },
  housing: { text: "La carcasa: una base y una tapa.", facts: () => [] },
  fixings: { text: "Las sujeciones, que se sueltan en orden.", facts: () => [['screws', `${D.A.screw} × ${Fz.screw} s`], ['snap-fits', `${D.A.snap} × ${Fz.snap} s`], ['connector', `${D.A.plug} × ${Fz.plug} s`]] },
  battery: { text: "La batería, la pieza que más a menudo se reemplaza.", facts: () => [["se saca tras", `${D.tA} s`]] },
  dbars: { text: "Tiempo para sacar la batería.", facts: () => [['A', `${D.tA} s`], ["B (pegado)", `${D.tB} s`]] },
  radar: { text: "Seis criterios, calificados de 1 a 5; anillos en cada puntuación.", facts: () => [] },
  prodX: { text: "Botella X: puntuaciones medias del panel.", facts: () => M.ACRIT.map((c, i) => [c, f(M.MEANS.X[i], 1)]) },
  prodY: { text: "Botella Y: puntuaciones medias del panel.", facts: () => M.ACRIT.map((c, i) => [c, f(M.MEANS.Y[i], 1)]) },
  stations: { text: "Las cinco etapas del ciclo de vida.", facts: () => [] },
  petbottle: { text: `Una botella de PET de ${M.PET.m * 1000} g.`, facts: () => [['material', `${M.PET.ee} MJ/kg`]] },
  stagebars: { text: "Energía en cada etapa, MJ por botella (valores aproximados y típicos).", facts: () => M.STAGES.map((s, i) => [s, f(L.pet[i], 2)]) },
  petline: { text: "PET de un solo uso: una botella nueva en cada uso.", facts: () => [["por uso", `${f(L.petEach, 2)} MJ`]] },
  steelline: { text: "Una botella reutilizable de acero, lavada en cada uso.", facts: () => [["para fabricar y entregar", `${f(L.steelFixed, 1)} MJ`], ["por uso", `${L.steelUse} MJ`]] },
  even: { text: "El número de usos del punto de equilibrio.", facts: () => [['n', f(L.even, 1)]] },
  ecobars: { text: "Puntos de eco-indicador a medida que aumentan los usos (valores ilustrativos).", facts: () => [['break-even', `${f(E.even, 1)} uses`]] },
};
