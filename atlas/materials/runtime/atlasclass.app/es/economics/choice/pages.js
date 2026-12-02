// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const g = x => +x.toFixed(2);                         // a number as short as it can be: 0.5, 2, 0.75
const T = M.TABLE, TR = M.TR, G = M.GIG, B = M.BEST;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sg = v => (v < 0 ? '−' : '') + Math.abs(v);
// the town's table, with the opportunity cost of each step
const ppcTable = tbl(['point', ...T.map(p => p.name)], [["bicicletas (centenas)", ...T.map(p => p.bikes)], ["pan (miles de hogazas)", ...T.map(p => p.bread)], ["pan al que se renuncia", '–', ...M.OC]]);
const shapeTable = tbl(["pan al que se renuncia por cada 100 bicicletas", '1st', '2nd', '3rd', '4th', '5th'], M.SHAPES.map(s => [s.name, ...s.oc]));
const outTable = tbl(["toneladas, todos los recursos en un solo bien", 'corn', 'steel'], [["Alta", TR.Alta.corn, TR.Alta.steel], ["Bora", TR.Bora.corn, TR.Bora.steel]]);
const ocTable = tbl(["costo de oportunidad", "de 1 tonelada de maíz", "de 1 tonelada de acero"], [["Alta", `${g(M.OCC.Alta)} steel`, `${g(M.OCS.Alta)} corn`], ["Bora", `${g(M.OCC.Bora)} steel`, `${g(M.OCS.Bora)} corn`]]);
const gainTable = tbl(['', "sin comercio", "con comercio", 'gain'], [["Alta", TR.aut.Alta, M.CONS.Alta], ["Bora", TR.aut.Bora, M.CONS.Bora]].map(([k, a, c]) => [k, `${a[0]} maíz, ${a[1]} acero`, `${c[0]} maíz, ${c[1]} acero`, `+${c[0] - a[0]} maíz, +${c[1] - a[1]} acero`]));
const crewTable = tbl(['crews', ...M.TB.map((_, i) => i)], [["beneficio total", ...M.TB], ["costo total", ...M.TC], ["beneficio neto", ...M.NB.map(sg)]]);
const margTable = tbl(['crew', ...M.MB.map((_, i) => i + 1)], [["beneficio marginal", ...M.MB], ["costo marginal", ...M.MC]]);
const tacoTable = tbl(['tacos', ...M.TUX.map((_, i) => i)], [["utilidad total", ...M.TUX], ["utilidad marginal", '–', ...M.MUX.map(sg)]]);
const muTable = tbl(['unit', 1, 2, 3, 4, 5, 6], [["MU de los tacos", ...M.MUX.slice(0, M.NX)], [`MU por $ (÷ ${M.PX})`, ...M.MUPX], ["MU de los licuados", ...M.MUY], [`MU por $ (÷ ${M.PY})`, ...M.MUPY]]);
const name = b => b.g === 'x' ? `taco ${b.k}` : `smoothie ${b.k}`;
const buyList = M.BUYS.map((b, i) => `${name(b)} (${b.mup}, $${b.spent})`).join(', ');
const NBF = M.NB.map(v => v - M.FIXED);

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Conceptos económicos básicos", sub: "escasez, elección y margen",
    body: `
      <p class="lede">Nunca hay suficiente de todo, así que toda elección renuncia a algo. La microeconomía estudia esas elecciones: cómo deciden las personas, las empresas y los mercados qué hacer con lo que tienen.</p>
      <p>La figura muestra la herramienta sobre la que corre todo este curso. Un pueblo hipotético decide cuántas cuadrillas de limpieza contratar. Cada cuadrilla adicional aporta menos al pueblo que la anterior (azul: ${M.MB.join(', ')} miles de dólares al mes) y cuesta más (rojo: ${M.MC.join(', ')}). Tómalas de una en una: contrata mientras el beneficio adicional cubra el costo adicional. Eso significa ${M.QSTAR} cuadrillas. La ${M.QSTAR + 1}.ª aportaría $${M.MB[M.QSTAR]} mil y costaría $${M.MC[M.QSTAR]} mil.</p>
      <p>El capítulo construye esa idea. Los recursos son <b>escasos</b>, así que elegir una cosa tiene un <b>costo de oportunidad</b>, que se dibuja como una <b>curva de posibilidades de producción</b>. Productores distintos tienen costos de oportunidad distintos, por lo que ganan al <b>especializarse y comerciar</b>. Y una decisión racional compara costos y beneficios <b>en el margen</b>: una cuadrilla más, un taco más, un dólar más.</p>
      <p>Esta es la Unidad 1 de AP Microeconomía, 12–15% de la sección de opción múltiple. Todas las unidades siguientes usan su regla marginal: las empresas producen donde el ingreso marginal es igual al costo marginal (Unidades 3 y 4), contratan donde el ingreso del producto marginal de un trabajador es igual al costo marginal del recurso (Unidad 5), y la sociedad está mejor donde el beneficio social marginal es igual al costo social marginal (Unidad 6).</p>`,
    cam: { target: [ST.margin + 0.2, 0.2, 0], az: -14, el: 9, dist: 26 }, lit: 'stop', look: {}, scene: 'margin',
    fig: "Una cuadrilla más, o no",
  },
  {
    kicker: '1.1', title: "Escasez", sub: "recursos limitados, deseos ilimitados",
    body: `
      <p class="lede"><b>Escasez</b>: los deseos y necesidades de la sociedad son mayores que los recursos disponibles para satisfacerlos. Como los recursos son escasos, usarlos de una manera significa no usarlos de otra. Toda elección es un <b>intercambio</b>.</p>
      <p>Los recursos son los <b>factores de producción</b>, y cada uno recibe su propio tipo de ingreso:</p>
      <ul>
        <li><b>Tierra</b>: recursos naturales, desde tierras de cultivo hasta agua y minerales. Se paga con <b>renta</b>.</li>
        <li><b>Trabajo</b>: esfuerzo humano, físico y mental. Se paga con <b>salarios</b>. Las habilidades y la capacitación de los trabajadores son <b>capital humano</b>.</li>
        <li><b>Capital</b>: bienes hechos para hacer otros bienes: hornos, máquinas, edificios. Se paga con <b>intereses</b>. Aquí el dinero no es capital; compra capital.</li>
        <li><b>Capacidad empresarial</b>: combinar los demás y asumir el riesgo de un negocio. Se paga con <b>ganancias</b>.</li>
      </ul>
      <p>La figura da a un pueblo hipotético ${M.RES.n} unidades de recursos. Cada unidad trabaja en la panadería o en la fábrica de bicicletas, nunca en ambas: pasa una a las bicicletas (rojo) y el pan baja. Sea cual sea la división, la producción nunca alcanza lo que la gente quiere (gris): ${M.WANT.bread} miles de hogazas y ${M.WANT.bikes} centenas de bicicletas, cuando lo máximo que el pueblo puede hacer es ${M.MAXY} y ${M.MAXX}.</p>
      <p>La mayoría de los factores son escasos, pero no todos los recursos lo son. La receta del pan es <b>conocimiento establecido</b>: la panadería que la usa la deja completa para la fábrica de bicicletas y para todos los demás. El conocimiento es <b>no rival</b>, así que no tiene por qué ser escaso. La hoja azul está en ambos talleres a la vez.</p>`,
    cam: { target: [ST.scarce - 0.4, -0.7, 0], az: -10, el: 9, dist: 33 }, lit: 'factors', look: {}, scene: 'scarce',
    fig: "Los recursos se reparten de dos maneras",
  },
  {
    kicker: '1.2', title: "Asignación de recursos y sistemas económicos", sub: "qué, cómo y para quién",
    body: `
      <p class="lede">Los recursos escasos hay que asignarlos. Toda sociedad responde tres preguntas: <b>qué</b> bienes y servicios producir, <b>cómo</b> producirlos y <b>quién</b> los consume.</p>
      <p>Las respuestas dependen de su <b>sistema económico</b>. Cada sistema tiene sus propias instituciones y su propia manera de coordinar quién hace qué con los recursos y quién recibe la producción:</p>
      <ul>
        <li><b>Economía de mando</b>: el gobierno es dueño de la mayoría de los recursos y decide mediante un plan central. En la Unión Soviética, un organismo de planeación, el Gosplan, fijaba metas de producción a las fábricas. El plan coordina.</li>
        <li><b>Economía de mercado</b>: individuos y empresas deciden, con propiedad privada e intercambio voluntario. Los precios coordinan: un precio que sube les dice a los productores que produzcan más y a los compradores que usen menos. Nadie tiene que planearlo.</li>
        <li><b>Economía mixta</b>: los mercados deciden la mayoría de las cosas, y el gobierno provee algunos bienes, fija reglas y redistribuye el ingreso. Toda economía real es mixta; difieren en la mezcla.</li>
      </ul>
      <p>En la figura, cada barra es una de las tres preguntas: gris donde la responde un plan, azul donde la responden los precios. El marcador rojo pasa de la economía de mando a la de mercado. En la economía mixta las barras difieren: un gobierno que redistribuye el ingreso se queda con más de «para quién» que de «cómo».</p>
      <p>El resto de este curso estudia cómo los mercados responden las tres preguntas, y cuándo las responden mal (Unidad 6).</p>`,
    cam: { target: [ST.systems + 0.6, 0, 0], az: -8, el: 8, dist: 26 }, lit: 'pointer', look: {}, scene: 'systems',
    fig: "Plan o precios",
  },
  {
    kicker: '1.3', title: "La curva de posibilidades de producción", sub: "costo de oportunidad, dibujado",
    body: `
      <p class="lede">El <b>costo de oportunidad</b> de una elección es el valor de la mejor alternativa siguiente a la que se renuncia. Una <b>curva de posibilidades de producción</b> (PPC) muestra el intercambio entre dos bienes.</p>
      <p>La PPC muestra lo máximo que una economía puede producir de dos bienes cuando usa todos sus recursos, con recursos y tecnología fijos. La del pueblo, en centenas de bicicletas y miles de hogazas por semana:</p>
      ${ppcTable}
      <p>Pasar de C a D gana 1 centena de bicicletas y cuesta ${T[2].bread} − ${T[3].bread} = ${M.OC[2]} miles de hogazas. Ese pan es el costo de oportunidad de las bicicletas. Al volver de D a C, cada millar de hogazas cuesta 1/${M.OC[2]} de una centena de bicicletas, es decir, ${g(100 / M.OC[2])} bicicletas. Cada costo de oportunidad es el recíproco del otro.</p>
      <p>La figura dibuja cada paso: azul, cien bicicletas más; rojo, el pan al que se renuncia. Entre dos puntos, el costo de oportunidad es la pendiente de la curva, sin su signo menos: el cambio en el eje vertical por unidad del eje horizontal.</p>
      <p>El costo de oportunidad no tiene que ser dinero. Elegir más de un bien significa tener menos del otro, así que incluso una elección gratuita tiene un costo. Los puntos de la curva muestran la <b>escasez</b>: el pueblo no puede tener más de ambos.</p>`,
    cam: { target: [ST.ppc + 0.2, 0.1, 0], az: -4, el: 3, dist: 25 }, lit: 'steps', look: {}, scene: 'ppc',
    fig: "Pan al que se renuncia por cada cien bicicletas",
  },
  {
    kicker: '1.3', title: "Eficiente e ineficiente", sub: "sobre la curva, dentro y fuera",
    body: `
      <p class="lede">Dónde queda un punto respecto a la PPC indica qué tan bien usa la economía sus recursos.</p>
      <ul>
        <li><b>Sobre</b> la curva: <b>eficiente en la producción</b>. Todos los recursos están en uso, así que más de un bien significa menos del otro.</li>
        <li><b>Dentro</b> de ella: <b>ineficiente</b>. Los recursos están <b>subutilizados</b>: desempleados, o usados donde rinden peor. En (${M.STOPS[0].bikes}, ${M.STOPS[0].bread}) el pueblo podría hornear ${M.STOPS[1].bread - M.STOPS[0].bread} miles de hogazas más sin renunciar a una sola bicicleta. Dentro de la curva, más de un bien no tiene costo de oportunidad.</li>
        <li><b>Fuera</b> de ella: <b>inalcanzable</b> con los recursos y la tecnología del pueblo, como (${M.STOPS[2].bikes}, ${M.STOPS[2].bread}). Con ${M.STOPS[2].bikes} centenas de bicicletas solo puede hacer ${M.bread(M.STOPS[2].bikes)} miles de hogazas. El crecimiento (1.3) o el comercio (1.4) pueden llevarlo ahí.</li>
      </ul>
      <p>Los puntos de la curva son todos eficientes en la producción, pero no igual de deseados. El punto que produce la combinación que la sociedad más valora es <b>eficiente en la asignación</b>. La PPC sola no puede decir cuál es: eso requiere lo que la gente quiere, que los mercados revelan (Unidad 2).</p>
      <p>Un aumento del desempleo mueve la economía hacia el interior de su PPC; no desplaza la curva. Los recursos siguen ahí, solo ociosos.</p>`,
    cam: { target: [ST.eff + 0.2, 0.3, 0], az: -4, el: 3, dist: 25 }, lit: 'mover', look: {}, scene: 'eff',
    fig: "Alcanzable y no alcanzable",
  },
  {
    kicker: '1.3', title: "La forma de la curva", sub: "costo constante, creciente o decreciente",
    body: `
      <p class="lede">La forma de una PPC muestra cómo cambian sus costos de oportunidad: constantes, crecientes o decrecientes.</p>
      <p>La figura dibuja tres economías que pueden hacer cada una ${M.MAXY} miles de hogazas o ${M.MAXX} centenas de bicicletas, y cada punto se recorre un paso a la vez:</p>
      ${shapeTable}
      <ul>
        <li><b>Costo de oportunidad constante</b>: una línea recta. Cada cien bicicletas cuestan siempre ${M.SHAPES[0].oc[0]} miles de hogazas, la pendiente de la recta. Los recursos son igual de buenos para ambos bienes. Las preguntas de ventaja comparativa (1.4) usan PPC rectas.</li>
        <li><b>Costo de oportunidad creciente</b>: arqueada hacia afuera, <i>cóncava</i> respecto al origen, el caso usual. Los primeros recursos que pasan a las bicicletas son los mejores para bicicletas y los peores para hornear; los últimos son maestros panaderos que hacen pocas bicicletas y dejan mucho pan sin hornear. Los recursos <b>no son igual de aptos</b> para ambos bienes.</li>
        <li><b>Costo de oportunidad decreciente</b>: arqueada hacia adentro, <i>convexa</i> respecto al origen. Cada unidad adicional cuesta menos que la anterior, como cuando producir más de un bien hace a sus productores mejores en ello. Es raro en la práctica, pero el examen puede dibujarlo.</li>
      </ul>
      <p>Para leer la forma, calcula el costo de oportunidad de cada paso a partir de la tabla. Si los pasos son iguales, la PPC es recta; si crecen, se arquea hacia afuera; si disminuyen, se arquea hacia adentro.</p>`,
    cam: { target: [ST.shapes - 0.6, 0.2, 0], az: -3, el: 3, dist: 34 }, lit: 'increasing', look: {}, scene: 'shapes',
    fig: "Recta, arqueada hacia afuera, arqueada hacia adentro",
  },
  {
    kicker: '1.3', title: "Crecimiento y contracción", sub: "desplazar la curva",
    body: `
      <p class="lede">El <b>crecimiento económico</b> es un desplazamiento de la PPC hacia afuera: la economía puede producir más de ambos bienes. Un desplazamiento hacia adentro es una <b>contracción</b>.</p>
      <p>La PPC se dibuja con factores de producción y tecnología dados, así que solo un cambio en ellos la desplaza:</p>
      <ul>
        <li><b>Hacia afuera</b>: más recursos (una fuerza laboral mayor, más capital, tierras o minerales nuevos), más capital humano, o mejor productividad y tecnología para ambos bienes.</li>
        <li><b>Pivote hacia afuera</b>: mejor tecnología para un solo bien. Un soldador de cuadros más rápido mueve hacia afuera el extremo de las bicicletas; el extremo del pan se queda igual, pues un pueblo que solo hace pan no hace más pan. Aun así, el pueblo ahora puede tener más de ambos: sus bicicletas necesitan menos recursos, y eso deja más para hornear.</li>
        <li><b>Pivote hacia adentro</b>: una pérdida que afecta a un solo bien, como cuando una inundación arruina las tierras de cultivo y solo se mueve hacia adentro el extremo del pan.</li>
        <li><b>Hacia adentro</b>: recursos perdidos en general, por guerra, desastre o emigración.</li>
      </ul>
      <p>No son desplazadores: el desempleo (un punto dentro de la curva) y un cambio en lo que la gente quiere (un movimiento a lo largo de ella).</p>
      <p>La elección de hoy mueve la curva de mañana. Una economía que produce más <b>bienes de capital</b> (máquinas, herramientas, edificios) y menos <b>bienes de consumo</b> ahora renuncia a algo de consumo hoy, pero su PPC se desplaza más hacia afuera después.</p>`,
    cam: { target: [ST.grow + 0.2, 0, 0], az: -3, el: 3, dist: 26 }, lit: 'ppc1', look: {}, scene: 'grow',
    fig: "Hacia fuera, giro, hacia dentro",
  },
  {
    kicker: '1.4', title: "Ventaja absoluta y comparativa", sub: "quién debe producir qué",
    body: `
      <p class="lede">Un productor tiene una <b>ventaja absoluta</b> en un bien cuando puede producir más de él que otro productor con los mismos recursos. Tiene una <b>ventaja comparativa</b> cuando puede producir el bien con un costo de oportunidad menor.</p>
      <p>Dos países hipotéticos, cada uno con la misma cantidad de recursos, ponen todos en un solo bien (una tabla de <b>producción</b>):</p>
      ${outTable}
      <p>Alta tiene la ventaja absoluta en ambos: ${TR.Alta.corn} toneladas de maíz frente a las ${TR.Bora.corn} de Bora, y ${TR.Alta.steel} de acero frente a ${TR.Bora.steel}. Eso no decide quién debe producir qué. Lo deciden los costos de oportunidad. Alta renuncia a ${TR.Alta.steel} de acero por ${TR.Alta.corn} de maíz, así que 1 tonelada de maíz le cuesta ${TR.Alta.steel}/${TR.Alta.corn} = ${g(M.OCC.Alta)} toneladas de acero. Con cifras de producción, divide el <i>otro</i> bien entre el bien al que le estás poniendo precio.</p>
      ${ocTable}
      <p>El maíz es más barato en Alta (${g(M.OCC.Alta)} de acero frente a ${g(M.OCC.Bora)}): Alta tiene la ventaja comparativa en maíz. El acero es más barato en Bora (${g(M.OCS.Bora)} de maíz frente a ${g(M.OCS.Alta)}): Bora la tiene en acero, aunque Alta produce más acero. Los dos costos de oportunidad de un país son recíprocos, así que, a menos que sus costos sean iguales, cada país tiene la ventaja comparativa en un bien.</p>
      <p>Cuando una tabla da <b>insumos</b> (horas o trabajadores para hacer una unidad), menos horas es la ventaja absoluta, y el costo de oportunidad de un bien es sus propias horas divididas entre las horas del otro bien.</p>`,
    cam: { target: [ST.trade, 0, 0], az: -3, el: 3, dist: 52 }, lit: 'ppcA', look: {}, scene: 'trade',
    fig: "Absoluta y comparativa",
  },
  {
    kicker: '1.4', title: "Ganancias del comercio", sub: "especializarse, comerciar y consumir más allá de la curva",
    body: `
      <p class="lede">Cuando cada productor se especializa en el bien de su ventaja comparativa y comercian en términos que quedan entre sus costos de oportunidad, ambos pueden consumir más allá de su propia PPC.</p>
      <p>Sin comercio, cada país consume lo que produce, un punto de su propia PPC: Alta (${TR.aut.Alta.join(', ')}) y Bora (${TR.aut.Bora.join(', ')}), primero el maíz. Juntos: ${TR.aut.Alta[0] + TR.aut.Bora[0]} toneladas de maíz y ${TR.aut.Alta[1] + TR.aut.Bora[1]} de acero.</p>
      <p>Ahora Alta produce solo maíz (${TR.Alta.corn}) y Bora solo acero (${TR.Bora.steel}): más de ambos en total. Alta envía ${TR.sent} toneladas de maíz y recibe ${M.GOT} toneladas de acero a cambio, ${TR.terms} de acero por tonelada de maíz.</p>
      ${gainTable}
      <p>Ambos terminan más allá de su propia PPC. Con ${M.CONS.Alta[1]} toneladas de acero, Alta por su cuenta solo habría podido tener ${M.onPPC(TR.Alta, M.CONS.Alta[1])} toneladas de maíz, no ${M.CONS.Alta[0]}. Con ${M.CONS.Bora[1]} de acero, Bora habría podido tener ${M.onPPC(TR.Bora, M.CONS.Bora[1])} de maíz, no ${M.CONS.Bora[0]}.</p>
      <p>Los <b>términos de intercambio</b> deben quedar entre los dos costos de oportunidad, aquí entre ${g(M.OCC.Alta)} y ${g(M.OCC.Bora)} toneladas de acero por tonelada de maíz. A ${TR.terms}, Alta obtiene más acero por su maíz que los ${g(M.OCC.Alta)} a los que habría renunciado para producir ese acero, y Bora paga menos que los ${g(M.OCC.Bora)} a los que habría renunciado para cultivar el maíz. Fuera de ese rango, uno de los dos preferiría producir el bien por su cuenta, y no hay trato.</p>`,
    cam: { target: [ST.trade, -0.2, 0], az: 4, el: 6, dist: 52 }, lit: 'consume', look: {}, scene: 'trade',
    fig: "Ambos consumen más allá de sus curvas",
  },
  {
    kicker: '1.5', title: "Costos explícitos e implícitos", sub: "el costo de oportunidad completo de una elección",
    body: `
      <p class="lede">El costo económico de una elección es todo su costo de oportunidad: los costos <b>explícitos</b> que se pagan en dinero, más los costos <b>implícitos</b> de aquello a lo que se renuncia, aunque no cambie dinero de manos.</p>
      <p>Sam, un estudiante hipotético, decide si va a un concierto. El boleto cuesta $${G.ticket} y el transporte de ida y vuelta $${G.travel}: $${M.EXPLICIT} de costos explícitos. Para ir, también tendría que faltar a un turno de trabajo que paga $${G.shift}. Ese pago es un costo implícito: nunca lo entrega, pero renuncia a él de todos modos.</p>
      <p>El concierto vale $${G.worth} para él: lo máximo que pagaría por ir.</p>
      <ul>
        <li>Contando solo el dinero: $${G.worth} de beneficio contra $${M.EXPLICIT}, así que va.</li>
        <li>Contando todo el costo de oportunidad: $${G.worth} contra $${M.EXPLICIT} + $${G.shift} = $${M.ECON}, así que se queda a trabajar. Esa es la elección racional.</li>
      </ul>
      <p>Un tomador de decisiones racional cuenta ambos tipos de costo. Los costos implícitos de una empresa incluyen el sueldo al que renuncia su dueño para dirigirla y el interés que el dinero del dueño podría ganar en otra parte.</p>
      <p>Del lado del beneficio, el beneficio total de un consumidor se mide como <b>utilidad</b>, la satisfacción de consumir (1.6). El de una empresa es su <b>ingreso total</b>.</p>`,
    cam: { target: [ST.cost, 0, 0], az: -10, el: 8, dist: 24 }, lit: 'implicit', look: {}, scene: 'cost',
    fig: "El costo que nadie paga en efectivo",
  },
  {
    kicker: '1.5', title: "Beneficio total y costo total", sub: "la elección óptima maximiza el beneficio neto",
    body: `
      <p class="lede">La mejor elección hace que el <b>beneficio neto total</b>, el beneficio total menos el costo total, sea lo más grande posible.</p>
      <p>Otra vez las cuadrillas de limpieza del pueblo, en miles de dólares al mes:</p>
      ${crewTable}
      <p>El beneficio neto sube hasta $${M.NB[M.QSTAR]} mil con ${M.QSTAR} cuadrillas y luego baja: con ${M.QSTAR + 1} cuadrillas el beneficio es mayor (${M.TB[M.QSTAR + 1]}), pero el costo ha crecido más. ${M.QSTAR} cuadrillas es la elección óptima. No es la elección con el mayor beneficio total (esa es de ${M.NC} cuadrillas), ni la de menor costo (ninguna).</p>
      <p>En la figura, el azul es el beneficio total y el rojo el costo total; la barra negra es la diferencia entre ambos, y las barras de la derecha son esa diferencia con cada número de cuadrillas.</p>
      <p>Se puede contratar una cuadrilla a la vez, así que la misma respuesta sale de comparar una cuadrilla a la vez (1.6). Algunas decisiones no se pueden dividir en incrementos: un puente se construye o no se construye. Entonces se comparan los totales. Un puente que vale $${M.BRIDGE.tb} mil para el pueblo y cuesta $${M.BRIDGE.tc} mil debe construirse: beneficio neto de $${M.BRIDGE.tb - M.BRIDGE.tc} mil.</p>`,
    cam: { target: [ST.net - 0.6, 0, 0], az: -3, el: 3, dist: 40 }, lit: 'nb', look: {}, scene: 'net',
    fig: "La mayor diferencia",
  },
  {
    kicker: '1.6', title: "Utilidad total y marginal", sub: "utilidad marginal decreciente",
    body: `
      <p class="lede">La <b>utilidad</b> es la satisfacción que obtiene un consumidor al consumir. La <b>utilidad total</b> (TU) es la de todas las unidades; la <b>utilidad marginal</b> (MU) es la adicional de una unidad más: MU = ΔTU ÷ ΔQ.</p>
      <p>Jo, un consumidor hipotético, come tacos. La utilidad se cuenta en unidades inventadas, los útiles:</p>
      ${tacoTable}
      <p>Cada taco aporta menos que el anterior: <b>utilidad marginal decreciente</b>. El primero, comido con hambre, aporta ${M.MUX[0]} útiles; el cuarto, ${M.MUX[3]}. Esto vale para casi todo lo que la gente consume, y es una razón por la que la curva de demanda tiene pendiente negativa: los compradores pagan menos por más.</p>
      <p>La utilidad total sigue subiendo mientras la MU sea positiva, solo que cada vez más despacio, como muestran los escalones de la figura. Llega a su máximo, ${M.TUMAX}, con ${M.SATED} tacos; el ${M.SATED + 1}.º aporta ${M.MUX[M.SATED]}, y el ${M.SATED + 2}.º quita ${-M.MUX[M.SATED + 1]} (rojo). La utilidad total es máxima donde la utilidad marginal baja a cero.</p>
      <p>Así que, si los tacos fueran gratis, Jo se detendría en ${M.SATED}. No son gratis: cada uno cuesta dinero que podría comprar otra cosa. Las dos páginas siguientes les ponen precio.</p>`,
    cam: { target: [ST.utility - 0.2, 0.2, 0], az: -3, el: 3, dist: 38 }, lit: 'mu', look: {}, scene: 'utility',
    fig: "Cada taco aporta menos",
  },
  {
    kicker: '1.6', title: "Gastar un presupuesto", sub: "utilidad marginal por dólar",
    body: `
      <p class="lede">Un consumidor con ingreso limitado obtiene la mayor utilidad gastando cada dólar donde más aporta: en el bien con la mayor <b>utilidad marginal por dólar</b>, MU ÷ P.</p>
      <p>La teoría de la elección del consumidor supone que los consumidores son racionales: buscan que su utilidad total sea lo más grande posible, dadas restricciones que no pueden cambiar, su ingreso y los precios que enfrentan. Y su utilidad marginal es decreciente.</p>
      <p>Jo tiene $${M.INCOME}. Los tacos cuestan $${M.PX}, los licuados $${M.PY}:</p>
      ${muTable}
      <p>Comparar solo las utilidades marginales sería un error: el primer licuado da ${M.MUY[0]} útiles, pero cuesta el doble que un taco. Por dólar, da ${M.MUPY[0]}.</p>
      <p>Así que Jo gasta unidad por unidad, siempre en lo que tenga mayor MU por dólar: ${buyList}. Cada paso está dibujado en la figura; la barra roja es el presupuesto gastado. Después de la compra ${M.BUYS.length}.ª se acaban los $${M.INCOME}, con ${B.x} tacos y ${B.y} licuados.</p>
      <p>El primer taco llega en segundo lugar, aunque sus ${M.MUX[0]} útiles son menos que los ${M.MUY[1]} del segundo licuado: por dólar, ${M.MUPX[0]} supera a ${M.MUPY[1]}.</p>`,
    cam: { target: [ST.budget - 2.1, 0.2, 0], az: -3, el: 3, dist: 36 }, lit: 'wallet', look: {}, scene: 'budget',
    fig: "Cada dólar donde más aporta",
  },
  {
    kicker: '1.6', title: "La regla que maximiza la utilidad", sub: "MU por dólar igual entre los bienes",
    body: `
      <p class="lede">La utilidad total es máxima cuando se gasta todo el ingreso y la utilidad marginal por dólar de la última unidad es la misma para cada bien:</p>
      <p><b>MU<sub>x</sub> / P<sub>x</sub> = MU<sub>y</sub> / P<sub>y</sub></b>, con P<sub>x</sub> × Q<sub>x</sub> + P<sub>y</sub> × Q<sub>y</sub> = ingreso.</p>
      <p>Jo termina con ${B.x} tacos y ${B.y} licuados. El último taco: ${M.MUX[B.x - 1]} ÷ ${M.PX} = ${M.MUPX[B.x - 1]}. El último licuado: ${M.MUY[B.y - 1]} ÷ ${M.PY} = ${M.MUPY[B.y - 1]}. Iguales (la línea negra de la figura). Gasto: ${B.x} × $${M.PX} + ${B.y} × $${M.PY} = $${B.x * M.PX + B.y * M.PY}, todo. Utilidad total: ${M.TUX[B.x]} + ${M.TUY[B.y]} = ${M.TU(B.x, B.y)}.</p>
      <p>Cualquier otra manera de gastar exactamente $${M.INCOME} da menos. ${M.ALT[0][0]} tacos y ${M.ALT[0][1]} licuados dan ${M.TU(...M.ALT[0])}; ${M.ALT[1][0]} tacos y ${M.ALT[1][1]} licuados dan ${M.TU(...M.ALT[1])}.</p>
      <p>Cuando las razones no son iguales, mueve el gasto hacia el bien con mayor MU por dólar. Con ${M.ALT[1][0]} tacos y ${M.ALT[1][1]} licuados, el último taco da ${M.MUPX[M.ALT[1][0] - 1]} por dólar y el último licuado ${M.MUPY[M.ALT[1][1] - 1]}. Renunciar a ese licuado pierde ${M.MUY[M.ALT[1][1] - 1]} útiles y libera $${M.PY}, suficiente para dos tacos más que valen ${M.MUX[2]} + ${M.MUX[3]} = ${M.MUX[2] + M.MUX[3]}. Comprar más tacos baja su MU; comprar menos licuados sube la suya, hasta que las dos sean iguales.</p>
      <p>Si MU<sub>x</sub>/P<sub>x</sub> &gt; MU<sub>y</sub>/P<sub>y</sub>: compra más x y menos y. La regla también da la ley de la demanda: un precio menor de los tacos sube su MU por dólar, así que Jo compra más de ellos.</p>`,
    cam: { target: [ST.budget - 2.1, 0.2, 0], az: 4, el: 5, dist: 36 }, lit: 'level', look: {}, scene: 'budget',
    fig: "Los últimos dólares, iguales",
  },
  {
    kicker: '1.6', title: "Análisis marginal", sub: "beneficio marginal y costo marginal",
    body: `
      <p class="lede">El <b>análisis marginal</b> compara el beneficio adicional de hacer un poco más de algo con el costo adicional. Haz más mientras el <b>beneficio marginal</b> (MB) sea mayor que el <b>costo marginal</b> (MC); haz menos si el MB es menor que el MC; detente donde son iguales.</p>
      ${margTable}
      <p>La cuadrilla 1 aporta $${M.MB[0]} mil de beneficio por $${M.MC[0]} mil de costo: contrata. Las cuadrillas 2 y 3 también cubren su costo. La cuadrilla ${M.QSTAR + 1} aportaría $${M.MB[M.QSTAR]} mil por $${M.MC[M.QSTAR]} mil: reduce el beneficio neto en $${M.MC[M.QSTAR] - M.MB[M.QSTAR]} mil. Así que detente en ${M.QSTAR}, la misma respuesta que dieron los totales (1.5), donde el beneficio neto fue mayor.</p>
      <p>Con curvas suaves el óptimo está exactamente donde MB = MC. En una tabla, toma cada unidad cuyo MB sea al menos su MC y detente antes de la primera que falle.</p>
      <p>El MB de cada paso es el cambio en el beneficio total, y cada MC el cambio en el costo total: ${M.TB[M.QSTAR]} − ${M.TB[M.QSTAR - 1]} = ${M.MB[M.QSTAR - 1]}, ${M.TC[M.QSTAR]} − ${M.TC[M.QSTAR - 1]} = ${M.MC[M.QSTAR - 1]}. Cuando algo no cuesta nada en el margen, MC = 0, así que la regla dice que sigas hasta que MB = 0, donde el beneficio total es máximo, como con los tacos gratis de Jo.</p>
      <p>Así decide una persona, una empresa o un gobierno racional si aumenta, disminuye o deja igual una actividad.</p>`,
    cam: { target: [ST.margin + 0.2, 0.2, 0], az: -3, el: 3, dist: 24 }, lit: 'mc', look: {}, scene: 'margin',
    fig: "Contrata mientras el MB cubra el MC",
  },
  {
    kicker: '1.6', title: "Costos hundidos", sub: "lo que ya se gastó no cambia el margen",
    body: `
      <p class="lede">La cantidad óptima no depende de los <b>costos hundidos</b>, costos fijos ya pagados que ninguna elección actual puede cambiar, ni de los beneficios fijos ya decididos por elecciones pasadas.</p>
      <p>Supón que el pueblo ya compró un camión para las cuadrillas, $${M.FIXED} mil, y no puede recuperar el dinero. Cada costo total de la tabla sube $${M.FIXED} mil, y cada beneficio neto baja la misma cantidad:</p>
      ${tbl(['crews', ...M.NB.map((_, i) => i)], [["beneficio neto antes", ...M.NB.map(sg)], ["después del camión", ...NBF.map(sg)]])}
      <p>El mejor número de cuadrillas sigue siendo ${M.QSTAR}. El camión no añade nada al costo de una cuadrilla más, así que no cambia ningún costo marginal, ni tampoco ningún beneficio marginal. En la figura la línea del costo total sube $${M.FIXED} mil, paralela a sí misma; todas las barras se hunden, y la más alta sigue en ${M.QSTAR}.</p>
      <p>La <b>falacia del costo hundido</b> es dejar que el dinero ya gastado dirija una decisión: quedarse en una mala película porque ya se pagó el boleto, o una empresa que sigue invirtiendo en un proyecto fallido porque ya ha invertido mucho. El boleto se perdió de cualquier manera; solo puede cambiar lo que viene.</p>`,
    cam: { target: [ST.net - 0.6, 0, 0], az: 4, el: 5, dist: 40 }, lit: 'tc', look: { fixed: 1 }, scene: 'net',
    fig: "Toda la línea de costos sube",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const mq = s => Math.min(M.NC, Math.max(1, Math.round(M.margQ(M.clk(s, 'margin')) + 0.4)));
const rn = s => M.resN(M.clk(s, 'scarce'));
const px = s => M.ppcX(M.clk(s, 'ppc'));
const nq = s => M.netQ(M.clk(s, 'net'));
const lin = (a, x) => { const i = Math.min(Math.floor(x), a.length - 2); return a[i] + (a[i + 1] - a[i]) * (x - i); };
const eat = s => Math.min(M.MUX.length, Math.max(1, Math.round(M.eatN(M.clk(s, 'utility')))));
const bought = s => { const n = Math.floor(M.buyN(M.clk(s, 'budget'))); return n ? M.BUYS[Math.min(n, M.BUYS.length) - 1] : null; };
const cases = M.SHAPES.map(sh => [sh.key, { text: { constant: "Costo de oportunidad constante: cada cien bicicletas cuestan el mismo pan. Una línea recta.", increasing: "Costo de oportunidad creciente: cada cien bicicletas cuestan más pan que las anteriores. Arqueada hacia afuera (cóncava respecto al origen).", decreasing: "Costo de oportunidad decreciente: cada cien bicicletas cuestan menos pan que las anteriores. Arqueada hacia adentro (convexa respecto al origen)." }[sh.key],
  facts: () => sh.oc.map((h, k) => [`${k + 1}${['st', 'nd', 'rd', 'th', 'th'][k]} hundred`, `${h} miles de hogazas`]) }]);
export const PLATES = {
  mb: { text: "El beneficio marginal de cada cuadrilla: lo que aporta al beneficio total del pueblo. Cada una aporta menos que la anterior, porque las calles más sucias se limpian primero.", facts: () => M.MB.map((v, i) => [`crew ${i + 1}`, `$${v} mil`]) },
  mc: { text: "El costo marginal de cada cuadrilla: lo que añade al costo total. Cada una cuesta más que la anterior. Las barras tenues son cuadrillas que no vale la pena contratar.", facts: () => M.MC.map((v, i) => [`crew ${i + 1}`, `$${v} mil`]) },
  stop: { text: "El número óptimo de cuadrillas: contrata cada cuadrilla cuyo beneficio marginal cubra su costo marginal, y detente antes de la primera que no.", facts: s => { const k = mq(s); return [['optimal', `${M.QSTAR} crews`], [`crew ${k}`, `MB ${M.MB[k - 1]}, MC ${M.MC[k - 1]}`], ["beneficio neto en el óptimo", `$${M.NB[M.QSTAR]} mil`]]; } },
  shops: { text: "Los dos usos de los recursos del pueblo. Cada unidad trabaja en uno u otro: para hacer más bicicletas, quita recursos a la panadería.", facts: s => [["en la fábrica de bicicletas", `${Math.floor(rn(s))} of ${M.RES.n}`], ["en la panadería", `${M.RES.n - Math.floor(rn(s))} of ${M.RES.n}`]] },
  factors: { text: "Los factores de producción: tierra (losetas), trabajo (cilindros), capital (cubos) y capacidad empresarial (conos). El que se mueve es rojo.", facts: () => M.FACTORS.map((x, i) => [x, `paid ${M.PAYS[i]}`]) },
  knowhow: { text: "Conocimiento establecido, como una receta o un método. Usarlo en un lugar no lo agota en otro: es no rival, así que no tiene por qué ser escaso.", facts: () => [["usado por", "ambos talleres a la vez"], ["agotado", 'never']] },
  outputs: { text: "Lo que hacen los recursos: pan los de la panadería, bicicletas los de la fábrica de bicicletas. Más de uno significa menos del otro.", facts: s => { const x = M.bikesOf(rn(s)); return [['bread', `${x ? (M.bread(x)).toFixed(1) : M.MAXY} miles de hogazas`], ['bicycles', `${x.toFixed(1)} hundred`]]; } },
  wants: { text: "Lo que quieren los habitantes del pueblo. Ninguna división de los recursos lo alcanza: los deseos superan a los recursos. Eso es escasez.", facts: () => [["pan deseado", `${M.WANT.bread} (máximo posible ${M.MAXY})`], ["bicicletas deseadas", `${M.WANT.bikes} (máximo posible ${M.MAXX})`]] },
  plan: { text: "Gris: la parte de cada pregunta que responde un plan del gobierno.", facts: () => [["coordinada por", "un plan central"], ["recursos propiedad de", "sobre todo el gobierno"]] },
  prices: { text: "Azul: la parte de cada pregunta que responden los mercados, mediante los precios.", facts: () => [["coordinada por", 'prices'], ["se apoya en", "propiedad privada, intercambio voluntario"]] },
  spectrum: { text: "Sistemas económicos, desde el de mando (todo planeado) hasta el de mercado (todo en manos de los precios). Las economías reales son todas mixtas.", facts: () => M.SYS.names.map((n, i) => [['left', 'middle', 'right'][i], n]) },
  pointer: { text: "La economía mostrada: de mando, mixta o de mercado. En la economía mixta cada pregunta se responde en parte con un plan y en parte con precios.", facts: s => [['now', M.SYS.names[M.sysAt(M.clk(s, 'systems')).k]]] },
  frontier: { text: "La curva de posibilidades de producción: el máximo de pan que el pueblo puede hornear con cada número de bicicletas, con todos sus recursos en uso y su tecnología fija.", facts: () => M.TABLE.map(p => [p.name, `${p.bikes} centenas de bicicletas, ${p.bread} miles de hogazas`]) },
  steps: { text: "Entre cada par de puntos: cien bicicletas más (azul) y el pan al que se renuncia por ellas (rojo), el costo de oportunidad.", facts: () => M.OC.map((b, k) => [`${M.TABLE[k].name} → ${M.TABLE[k + 1].name}`, `${b} miles de hogazas`]) },
  walker: { text: "La combinación que elige el pueblo, moviéndose a lo largo de la curva. Cada punto de ella es eficiente en la producción.", facts: s => [['bicycles', `${px(s).toFixed(1)} hundred`], ['bread', `${M.bread(px(s)).toFixed(1)} miles de hogazas`]] },
  effcurve: { text: "La PPC y las combinaciones alcanzables sobre ella o dentro de ella (sombreadas). Fuera es inalcanzable con los recursos y la tecnología de hoy.", facts: () => [["todo pan", `${M.MAXY} miles de hogazas`], ["todo bicicletas", `${M.MAXX} hundred`]] },
  mover: { text: "Un punto de producción. Dentro: recursos ociosos o mal usados. Sobre la curva: eficiente en la producción. Fuera: inalcanzable por ahora.", facts: s => { const a = M.effAt(M.clk(s, 'eff')); return [['bicycles', a.bikes.toFixed(1)], ['bread', a.bread.toFixed(1)], ['', M.STOPS[a.k].kind]]; } },
  waste: { text: "Desde un punto dentro de la curva, el pan que los recursos ociosos podrían añadir sin renunciar a ninguna bicicleta.", facts: () => [['at', `(${M.STOPS[0].bikes}, ${M.STOPS[0].bread})`], ["podría añadir", `${M.bread(M.STOPS[0].bikes) - M.STOPS[0].bread} miles de hogazas`]] },
  ...Object.fromEntries(cases),
  ppc0: { text: "La FPP con los recursos y la tecnología de hoy.", facts: () => [["todo pan", `${M.MAXY}`], ["todo bicicletas", `${M.MAXX}`]] },
  ppc1: { text: "La PPC después de un cambio en los recursos o la tecnología. Hacia afuera: crecimiento. Un pivote: un cambio para un solo bien. Hacia adentro: contracción.", facts: s => { const c = M.growAt(M.clk(s, 'grow')); return [['now', M.GROW.cases[c.k].name], ["todo bicicletas", (M.MAXX * c.kx).toFixed(1)], ["todo pan", (M.MAXY * c.ky).toFixed(1)]]; } },
  ppcA: { text: `PPC recta de Alta: ${TR.Alta.corn} toneladas de maíz o ${TR.Alta.steel} de acero. Tiene la ventaja absoluta en ambos, la ventaja comparativa en maíz.`, facts: () => [["1 de maíz cuesta", `${g(M.OCC.Alta)} steel`], ["1 de acero cuesta", `${g(M.OCS.Alta)} corn`]] },
  ppcB: { text: `PPC recta de Bora: ${TR.Bora.corn} toneladas de maíz o ${TR.Bora.steel} de acero. Su ventaja comparativa es el acero.`, facts: () => [["1 de maíz cuesta", `${g(M.OCC.Bora)} steel`], ["1 de acero cuesta", `${g(M.OCS.Bora)} corn`]] },
  consume: { text: "Lo que consume cada país. Gris: sin comercio, sobre su propia PPC. Negro: después de especializarse y comerciar, más allá de ella.", facts: s => { const t = M.tradeAt(M.clk(s, 'trade')); return [['now', t.phase], ["Alta", `${t.Alta[0].toFixed(0)} maíz, ${t.Alta[1].toFixed(0)} acero`], ["Bora", `${t.Bora[0].toFixed(0)} maíz, ${t.Bora[1].toFixed(0)} acero`]]; } },
  crates: { text: `El comercio: Alta envía ${TR.sent} toneladas de maíz; Bora devuelve ${M.GOT} toneladas de acero.`, facts: () => [['terms', `${TR.terms} de acero por maíz`], ["Alta envía", `${TR.sent} corn`], ["Bora envía", `${M.GOT} steel`]] },
  terms: { text: "Términos de intercambio que aceptan ambos países: entre sus costos de oportunidad del maíz. El punto es el precio que acuerdan.", facts: () => [["Costo del maíz en Alta", `${g(M.OCC.Alta)} steel`], ["Costo del maíz en Bora", `${g(M.OCC.Bora)} steel`], ['agreed', `${TR.terms} steel`]] },
  explicit: { text: "Costos explícitos: el dinero que Sam realmente paga para ir.", facts: () => [['ticket', `$${G.ticket}`], ['travel', `$${G.travel}`], ["total explícito", `$${M.EXPLICIT}`]] },
  implicit: { text: "El costo implícito: el pago del turno al que Sam renuncia. No cambia dinero de manos, pero es parte del costo de oportunidad.", facts: () => [["turno al que se renuncia", `$${G.shift}`], ["costo económico", `$${M.ECON}`]] },
  benefit: { text: "Lo que vale el concierto para Sam: lo máximo que pagaría por ir.", facts: () => [['benefit', `$${G.worth}`], ["contra el costo explícito", `+$${G.worth - M.EXPLICIT}`], ["contra el costo económico", `−$${M.ECON - G.worth}`]] },
  tb: { text: "Beneficio total de las cuadrillas para el pueblo: sube, cada vez más despacio.", facts: () => M.TB.slice(1).map((v, i) => [`${i + 1} crews`, `$${v} mil`]) },
  tc: { text: "Costo total de las cuadrillas: sube cada vez más rápido. Un costo hundido levanta toda la línea la misma cantidad.", facts: () => M.TC.slice(1).map((v, i) => [`${i + 1} crews`, `$${v} mil`]) },
  tc0: { text: "Costo total antes del camión hundido. Cada punto es más bajo en la misma cantidad, así que cada paso, cada costo marginal, es el mismo.", facts: () => [["costo hundido", `$${M.FIXED} mil`]] },
  nb: { text: "Beneficio neto, beneficio total menos costo total, con cada número de cuadrillas. La barra más alta es la elección óptima.", facts: () => M.NB.map((v, i) => [`${i} crews`, `$${sg(v)} mil`]) },
  cursor: { text: "Un número de cuadrillas, y la diferencia entre el beneficio total y el costo total ahí.", facts: s => { const q = nq(s); return [['crews', q.toFixed(1)], ["beneficio total", lin(M.TB, q).toFixed(0)], ["costo total", lin(M.TC, q).toFixed(0)]]; } },
  tu: { text: "Utilidad total de Jo, taco por taco: cada bloque nuevo es la utilidad marginal de ese taco, apilada sobre todos los anteriores.", facts: s => { const k = eat(s); return [['tacos', `${k}`], ["utilidad total", `${M.TUX[k]}`]]; } },
  mu: { text: "Utilidad marginal de cada taco: decreciente, utilidad marginal decreciente. Por debajo de cero, un taco más deja peor a Jo.", facts: s => { const k = eat(s); return [['taco', `${k}`], ["utilidad marginal", sg(M.MUX[k - 1])]]; } },
  tacos: { text: `Tacos a $${M.PX}: utilidad marginal por dólar de cada uno. Azul una vez comprado.`, facts: () => M.MUPX.map((v, i) => [`taco ${i + 1}`, `${M.MUX[i]} ÷ ${M.PX} = ${v}`]) },
  smoothies: { text: `Licuados a $${M.PY}: utilidad marginal por dólar de cada uno. Azul una vez comprado.`, facts: () => M.MUPY.map((v, i) => [`smoothie ${i + 1}`, `${M.MUY[i]} ÷ ${M.PY} = ${v}`]) },
  wallet: { text: `Los $${M.INCOME} de Jo, que se llenan de rojo al gastarse.`, facts: s => { const b = bought(s); return [['spent', `$${b ? b.spent : 0}`], ['bought', b ? `${b.x} tacos, ${b.y} licuados` : "aún nada"]]; } },
  level: { text: "La utilidad marginal por dólar de la última compra, dibujada a través de ambos bienes. Al final coincide con el último taco y el último licuado a la misma altura.", facts: () => [["último taco", `${M.MUPX[B.x - 1]} por $`], ["último licuado", `${M.MUPY[B.y - 1]} por $`], ["utilidad total", `${M.TU(B.x, B.y)}`]] },
};
