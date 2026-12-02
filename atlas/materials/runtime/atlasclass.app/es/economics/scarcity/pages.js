// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const g = x => +x.toFixed(2);                         // a number as short as it can be: 0.5, 2, 0.75
const usd = v => `$${v.toFixed(2)}`;
const T = M.TABLE, TR = M.TR, E0 = M.E0;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// the island's table, with the opportunity cost of each step
const ppcTable = tbl(['point', ...T.map(p => p.name)], [["pescado (miles de t)", ...T.map(p => p.fish)], ['boats', ...T.map(p => p.boats)], ["barcos sacrificados", '–', ...M.OC]]);
const outTable = tbl(['', 'wheat', 'cloth'], [["País A", TR.A.wheat, TR.A.cloth], ["País B", TR.B.wheat, TR.B.cloth]]);
const inTable = tbl(["horas por unidad", 'wheat', 'cloth'], [["País A", g(M.HRS.A.wheat), g(M.HRS.A.cloth)], ["País B", g(M.HRS.B.wheat), g(M.HRS.B.cloth)]]);
const ocTable = tbl(["costo de oportunidad", "de 1 de trigo", "de 1 de tela"], [["País A", `${g(M.OCW.A)} cloth`, `${g(M.OCC.A)} wheat`], ["País B", `${g(M.OCW.B)} cloth`, `${g(M.OCC.B)} wheat`]]);
const gainTable = tbl(['', "sin comercio", "con comercio", 'gain'], [
  ["País A", `${TR.aut.A[0]} trigo, ${TR.aut.A[1]} tela`, `${M.CONS.A[0]} trigo, ${M.CONS.A[1]} tela`, `+${M.CONS.A[0] - TR.aut.A[0]} trigo, +${M.CONS.A[1] - TR.aut.A[1]} tela`],
  ["País B", `${TR.aut.B[0]} trigo, ${TR.aut.B[1]} tela`, `${M.CONS.B[0]} trigo, ${M.CONS.B[1]} tela`, `+${M.CONS.B[0] - TR.aut.B[0]} trigo, +${M.CONS.B[1] - TR.aut.B[1]} tela`]]);
const mktTable = tbl(["precio ($ por taza)", ...[1.5, 2, 2.5, 3, 3.5, 4, 4.5].map(p => p.toFixed(2))], [["cantidad demandada", ...[1.5, 2, 2.5, 3, 3.5, 4, 4.5].map(p => M.qd(p))], ["cantidad ofrecida", ...[1.5, 2, 2.5, 3, 3.5, 4, 4.5].map(p => M.qs(p))]]);
const HI = E0.P + 1, LO = E0.P - 1;
const SE = M.SHIFT_END, DE = M.DBL_END;
const dblTable = tbl(["ambas se desplazan", 'P', 'Q'], [["demanda ↑, oferta ↑", '?', '↑'], ["demanda ↓, oferta ↓", '?', '↓'], ["demanda ↑, oferta ↓", '↑', '?'], ["demanda ↓, oferta ↑", '↓', '?']]);

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Conceptos económicos básicos", sub: "escasez, elección, comercio y mercados",
    body: `
      <p class="lede">Nunca hay suficiente de todo. La economía estudia cómo las personas eligen qué hacer con lo que tienen.</p>
      <p>La figura muestra una isla hipotética que puede pescar o construir barcos con los mismos trabajadores, tierra y herramientas. La curva es cada mejor combinación que puede producir. Recórrela de A a F: cada mil toneladas más de pescado cuestan barcos, y cada una cuesta más barcos que la anterior. Las barras rojas de la derecha son esos costos, ${M.OC.join(', ')}: aumentan.</p>
      <p>Esa imagen contiene el capítulo. Los recursos son <b>escasos</b>, así que elegir una cosa significa renunciar a otra: su <b>costo de oportunidad</b>. Personas y países distintos tienen costos de oportunidad distintos, por lo que ganan al <b>especializarse y comerciar</b>. Y en un mercado, las decisiones de compradores y vendedores se encuentran como <b>demanda</b> y <b>oferta</b>, y se fijan en un precio.</p>
      <p>Esta es la Unidad 1 de AP Macroeconomics, 5–10% de la sección de opción múltiple. Es breve, pero todas las unidades posteriores se apoyan en ella: la demanda y la oferta agregadas (Unidad 3), el mercado de dinero (Unidad 4) y el mercado de divisas (Unidad 6) se dibujan y se desplazan como este capítulo dibuja y desplaza un mercado.</p>`,
    cam: { target: [ST.ppc - 1.4, 0.1, 0], az: -16, el: 9, dist: 38 }, lit: 'ocbars', look: {}, scene: 'ppc',
    fig: "Cada pescado cuesta más barcos",
  },
  {
    kicker: '1.1', title: "Escasez", sub: "recursos limitados, deseos ilimitados",
    body: `
      <p class="lede">La <b>escasez</b> significa que los deseos son ilimitados, pero los recursos para satisfacerlos son limitados. Por eso toda decisión tiene un costo.</p>
      <p>Los economistas clasifican los recursos en cuatro <b>factores de producción</b>, cada uno con su pago:</p>
      <ul>
        <li><b>Tierra</b>: recursos naturales, desde campos hasta reservas de peces y petróleo. Se paga con <b>renta</b>.</li>
        <li><b>Trabajo</b>: esfuerzo humano, físico y mental. Se paga con <b>salarios</b>. Las habilidades y la educación son <b>capital humano</b>.</li>
        <li><b>Capital</b>: cosas hechas para hacer otras cosas: herramientas, máquinas, edificios. Se paga con <b>intereses</b>. El dinero no es capital en este sentido; compra capital.</li>
        <li><b>Capacidad empresarial</b>: organizar los otros tres y asumir el riesgo de un nuevo negocio. Se paga con <b>ganancia</b>.</li>
      </ul>
      <p>La figura le da a la isla ${M.TOK.n} unidades de recursos. Cada una trabaja en la pesca o en la construcción de barcos, no en ambas. Mover una unidad a la pesca (rojo) produce más pescado y menos barcos. Sin importar la división, la producción nunca alcanza lo que quieren los isleños (gris): ${M.WANT.fish} miles de toneladas de pescado y ${M.WANT.boats} barcos. Esa brecha nunca se cierra. Es la escasez.</p>
      <p>La escasez no es pobreza: un país rico también la enfrenta, porque sus deseos crecen con sus medios. Y tampoco es un faltante, que es la brecha temporal de un mercado a un precio dado (1.6).</p>`,
    cam: { target: [ST.scarce - 0.4, -0.6, 0], az: -10, el: 10, dist: 37 }, lit: 'factors', look: {}, scene: 'scarce',
    fig: "Los recursos se reparten de dos maneras",
  },
  {
    kicker: '1.1', title: "Quién decide", sub: "sistemas económicos y cómo discuten los economistas",
    body: `
      <p class="lede">Como los recursos son escasos, toda sociedad responde tres preguntas: <b>qué</b> producir, <b>cómo</b> producirlo y <b>para quién</b>.</p>
      <ul>
        <li>En una <b>economía de mercado</b> las responden los individuos y las empresas, mediante precios, con propiedad privada e intercambio voluntario. <i>La riqueza de las naciones</i> (1776), de Adam Smith, sostenía que las personas que persiguen su propio interés en los mercados son llevadas, como por una <b>mano invisible</b>, a servir a los demás.</li>
        <li>En una <b>economía dirigida</b> decide el gobierno: es dueño de los recursos y planea la producción.</li>
        <li>Toda economía real es una <b>economía mixta</b>: sobre todo mercados, con un gobierno que provee algunos bienes, fija reglas y redistribuye el ingreso. Las economías difieren en la mezcla.</li>
      </ul>
      <p>La <b>microeconomía</b> estudia las decisiones de hogares, empresas y mercados individuales; la <b>macroeconomía</b>, que es este curso, estudia la economía en su conjunto: producción total, desempleo, inflación, crecimiento.</p>
      <p>Un enunciado <b>positivo</b> dice lo que es y se puede comprobar: «un salario mínimo más alto reduce el empleo de los adolescentes». Un enunciado <b>normativo</b> dice lo que debería ser: «se debería subir el salario mínimo». Palabras como <i>debería</i>, <i>justo</i> o <i>demasiado</i> marcan uno normativo.</p>
      <p>Los modelos económicos también mantienen todo lo demás constante, <b>ceteris paribus</b>, para ver una causa a la vez. Todas las curvas de este capítulo se dibujan así.</p>`,
    cam: { target: [ST.scarce - 0.4, -0.6, 0], az: 7, el: 6, dist: 37 }, lit: 'trays', look: {}, scene: 'scarce',
    fig: "Qué, cómo y para quién",
  },
  {
    kicker: '1.2', title: "Costo de oportunidad", sub: "la curva de posibilidades de producción",
    body: `
      <p class="lede">El <b>costo de oportunidad</b> de una decisión es el valor de la mejor alternativa a la que se renuncia.</p>
      <p>Una <b>curva de posibilidades de producción</b> (PPC) muestra lo máximo que una economía puede producir de dos bienes, con sus recursos y tecnología fijos y plenamente utilizados. La de la isla:</p>
      ${ppcTable}
      <p>Pasar de C a D gana 1 mil toneladas de pescado y cuesta ${T[2].boats} − ${T[3].boats} = ${M.OC[2]} barcos. El costo de oportunidad de ese pescado es de ${M.OC[2]} barcos. En sentido contrario, de D a C, el costo de oportunidad de cada uno de esos ${M.OC[2]} barcos es 1/${M.OC[2]} de mil toneladas de pescado: uno es el recíproco del otro.</p>
      <p>La figura dibuja cada paso: azul, una unidad más de pescado; rojo, los barcos sacrificados. Entre dos puntos, el costo de oportunidad es la pendiente de la curva (sin considerar su signo): lo que baja en el eje vertical por cada unidad ganada en el horizontal.</p>
      <p>Los pasos rojos crecen, ${M.OC.join(', ')}: <b>costo de oportunidad creciente</b>. Los primeros recursos que se pasan a la pesca son los mejores para pescar y los peores para construir barcos; los últimos son hábiles carpinteros de ribera, que pescan poco y dejan muchos barcos sin construir. Como los recursos no son igualmente adecuados para ambos bienes, la PPC es <b>convexa hacia afuera</b> (cóncava respecto al origen).</p>`,
    cam: { target: [ST.ppc - 1.0, 0.1, 0], az: -3, el: 3, dist: 37 }, lit: 'stairs', look: {}, scene: 'ppc',
    fig: "Barcos sacrificados por pescado",
  },
  {
    kicker: '1.2', title: "Sobre la curva, dentro y fuera de ella", sub: "eficiencia y costo constante",
    body: `
      <p class="lede">La posición de un punto respecto a la PPC indica qué tan bien usa sus recursos la economía.</p>
      <ul>
        <li><b>Sobre</b> la curva: <b>eficiencia productiva</b>. Producir más de un bien implica producir menos del otro.</li>
        <li><b>Dentro</b> de ella: <b>ineficiente</b>, o con recursos <b>desempleados</b>. En (${M.STOPS[0].fish}, ${M.STOPS[0].boats}) la isla podría producir ${M.STOPS[1].boats - M.STOPS[0].boats} barcos más sin costo en pescado. Una recesión coloca a una economía aquí; no desplaza la curva.</li>
        <li><b>Fuera</b> de ella: <b>inalcanzable</b> con los recursos y la tecnología actuales, como (${M.STOPS[2].fish}, ${M.STOPS[2].boats}). El crecimiento o el comercio (1.3) pueden alcanzarlo.</li>
      </ul>
      <p>Todos los puntos de la curva son productivamente eficientes, pero no son igual de buenos. El único punto que produce la mezcla que la sociedad más valora tiene <b>eficiencia asignativa</b>.</p>
      <p>Cuando los recursos son igual de buenos para ambos bienes, el costo de oportunidad es el mismo en cada paso y la PPC es una <b>línea recta</b>: <b>costo de oportunidad constante</b>. En la gráfica pequeña, cada unidad de pescado siempre cuesta ${M.LIN_OC} barcos, la pendiente de la recta. Las preguntas AP usan PPC rectas para la ventaja comparativa (1.3) y curvas para el costo creciente.</p>`,
    cam: { target: [ST.eff - 0.9, 0.3, 0], az: -3, el: 3, dist: 38 }, lit: 'mover', look: {}, scene: 'eff',
    fig: "Alcanzable y no alcanzable",
  },
  {
    kicker: '1.2', title: "Desplazar la curva", sub: "crecimiento económico",
    body: `
      <p class="lede">El <b>crecimiento económico</b> es un desplazamiento hacia afuera de la PPC: la economía puede producir más de ambos bienes.</p>
      <p>La PPC se dibuja para recursos y tecnología dados, así que solo un cambio en ellos la desplaza:</p>
      <ul>
        <li><b>Hacia afuera</b>: más recursos (una fuerza laboral mayor, más capital, nuevos recursos naturales), más capital humano o mejor tecnología.</li>
        <li><b>Giro</b>: mejor tecnología para un solo bien. Mejores redes mueven hacia afuera el extremo del pescado; el extremo de los barcos se queda donde estaba, porque la producción de solo barcos no cambió. Aun así, la isla ahora puede tener más barcos también: producir su pescado requiere menos recursos y sobran más para los barcos.</li>
        <li><b>Hacia adentro</b>: recursos destruidos o perdidos, por una guerra, un desastre natural o la emigración.</li>
      </ul>
      <p>No son desplazadores: el desempleo y las recesiones (un punto dentro de la curva) y los cambios en lo que la gente quiere (un movimiento a lo largo de ella).</p>
      <p>La decisión de hoy mueve la curva de mañana. Los barcos son <b>bienes de capital</b>; el pescado es un <b>bien de consumo</b>. Una isla que construye más barcos ahora come menos ahora, pero con más barcos su PPC se desplaza más hacia afuera después. Una economía que elige más bienes de capital crece más rápido.</p>`,
    cam: { target: [ST.grow - 0.4, 0, 0], az: -3, el: 3, dist: 28 }, lit: 'ppc1', look: {}, scene: 'grow',
    fig: "Hacia fuera, giro, hacia dentro",
  },
  {
    kicker: '1.3', title: "Ventaja comparativa", sub: "quién debe producir qué",
    body: `
      <p class="lede">Un productor tiene una <b>ventaja comparativa</b> en un bien cuando puede producirlo con un costo de oportunidad menor que otro productor. El comercio sigue la ventaja comparativa, no la ventaja absoluta.</p>
      <p>Dos países hipotéticos, cada uno con todos sus recursos (una tabla de <b>producción</b>):</p>
      ${outTable}
      <p>El país A tiene una <b>ventaja absoluta</b> en ambos bienes: con sus recursos produce más de cada uno. Eso no define quién debe producir qué. Los costos de oportunidad sí. A renuncia a ${TR.A.cloth} de tela por ${TR.A.wheat} de trigo, así que 1 de trigo le cuesta ${TR.A.cloth}/${TR.A.wheat} = ${g(M.OCW.A)} de tela. Con datos de producción, divide el <i>otro</i> bien entre el bien que estás costeando («el otro sobre»).</p>
      ${ocTable}
      <p>A produce trigo a menor costo (${g(M.OCW.A)} frente a ${g(M.OCW.B)} de tela): A tiene la ventaja comparativa en trigo. B produce tela a menor costo (${g(M.OCC.B)} frente a ${g(M.OCC.A)} de trigo): B la tiene en tela. Los costos de oportunidad son recíprocos, así que cada país siempre tiene ventaja comparativa en un bien (salvo que sus costos sean iguales).</p>
      <p>Los mismos datos como tabla de <b>insumos</b>, las horas que cada país necesita para una unidad (con ${TR.hours} horas de trabajo):</p>
      ${inTable}
      <p>Menos horas es la ventaja absoluta. Ahora divide las horas del propio bien entre las del otro («insumo: el propio sobre»): 1 de trigo le cuesta a A ${g(M.HRS.A.wheat)}/${g(M.HRS.A.cloth)} = ${g(M.OCW.A)} de tela. Las mismas respuestas.</p>
      <p>David Ricardo defendió esta idea en 1817 con el mismo giro: Portugal necesitaba menos hombres que Inglaterra tanto para el vino como para la tela, y aun así ambos ganaron cuando Portugal produjo vino e Inglaterra tela.</p>`,
    cam: { target: [ST.trade, 0, 0], az: -3, el: 3, dist: 50 }, lit: 'ppcA', look: {}, scene: 'trade',
    fig: "Absoluta y comparativa",
  },
  {
    kicker: '1.3', title: "Ganancias del comercio", sub: "especializarse, comerciar y consumir más allá de la curva",
    body: `
      <p class="lede">Cuando cada país se especializa en el bien en que tiene ventaja comparativa y comercian, ambos pueden consumir una combinación fuera de su propia PPC.</p>
      <p>Sin comercio, cada país consume lo que produce, un punto sobre su propia PPC: A en (${TR.aut.A.join(', ')}), B en (${TR.aut.B.join(', ')}), primero el trigo. Juntos: ${TR.aut.A[0] + TR.aut.B[0]} de trigo y ${TR.aut.A[1] + TR.aut.B[1]} de tela.</p>
      <p>Ahora A produce solo trigo (${TR.A.wheat}) y B solo tela (${TR.B.cloth}). Juntos: ${TR.A.wheat} de trigo y ${TR.B.cloth} de tela, más de ambos. A envía a B ${TR.sent} de trigo por ${M.GOT} de tela: ${TR.terms} de tela por trigo.</p>
      ${gainTable}
      <p>Cada punto rojo queda fuera de la PPC de su país. A solo podría producir ${M.onPPC('A', M.CONS.A[1])} de trigo con ${M.CONS.A[1]} de tela por sí solo; B solo ${M.onPPC('B', M.CONS.B[1])}.</p>
      <p>Los <b>términos de intercambio</b>, el precio de un bien en términos del otro, deben estar entre los dos costos de oportunidad, aquí entre ${g(M.OCW.A)} y ${g(M.OCW.B)} de tela por trigo. A ${TR.terms}, A recibe más tela por su trigo que los ${g(M.OCW.A)} a los que renunciaría produciendo la tela él mismo, y B paga menos que los ${g(M.OCW.B)} de tela que le costaría ese trigo en casa. Fuera de ese rango, un país preferiría producir el bien por sí mismo.</p>`,
    cam: { target: [ST.trade, -0.2, 0], az: 4, el: 6, dist: 50 }, lit: 'consume', look: {}, scene: 'trade',
    fig: "Ambos consumen más allá de sus curvas",
  },
  {
    kicker: '1.4', title: "Demanda", sub: "la ley de la demanda",
    body: `
      <p class="lede">La <b>demanda</b> es la cantidad que los compradores están dispuestos y pueden comprar a cada precio, manteniendo lo demás constante. La <b>ley de la demanda</b>: cuando el precio sube, la cantidad demandada baja.</p>
      <p>Un mercado hipotético de café, con la cantidad en miles de tazas al día:</p>
      ${mktTable}
      <p>La curva de demanda tiene pendiente negativa por tres razones:</p>
      <ul>
        <li><b>Efecto sustitución</b>: un precio más alto hace que otros bienes sean relativamente más baratos, así que los compradores cambian a ellos.</li>
        <li><b>Efecto ingreso</b>: un precio más alto hace que el mismo ingreso alcance para menos.</li>
        <li><b>Utilidad marginal decreciente</b>: cada taza adicional da menos satisfacción que la anterior, así que los compradores pagan menos por más.</li>
      </ul>
      <p>En la figura el precio se mueve primero de ${usd(LO)} a ${usd(HI)}: el punto se desliza <b>a lo largo</b> de la curva. Eso es un <b>cambio en la cantidad demandada</b>, de ${M.qd(LO)} a ${M.qd(HI)}. Un cambio en el precio del propio bien nunca desplaza su curva de demanda.</p>`,
    cam: { target: [ST.demand + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'demandpt', look: {}, scene: 'demand',
    fig: "A lo largo de la curva y luego desplazada",
  },
  {
    kicker: '1.4', title: "Desplazamiento de la demanda", sub: "un cambio en la demanda",
    body: `
      <p class="lede">Un <b>cambio en la demanda</b> desplaza toda la curva: a cada precio, los compradores quieren más (derecha) o menos (izquierda). Solo lo provoca un cambio en algo distinto del precio del propio bien.</p>
      <p>Los <b>determinantes de la demanda</b>:</p>
      <ul>
        <li><b>Gustos</b> y preferencias: un informe de que el café es saludable desplaza la demanda a la derecha.</li>
        <li><b>Ingreso</b>: en un <b>bien normal</b>, más ingreso aumenta la demanda; en un <b>bien inferior</b> (viajes en autobús, marcas genéricas), más ingreso la disminuye.</li>
        <li><b>Precios de bienes relacionados</b>: un aumento en el precio de un <b>sustituto</b> (el té) aumenta la demanda de café; un aumento en el precio de un <b>complemento</b> (pan dulce, cafeteras) la disminuye.</li>
        <li><b>Expectativas</b>: los compradores que esperan que suban los precios o sus ingresos compran más ahora.</li>
        <li><b>Número de compradores</b>: más personas en el mercado, más demanda.</li>
      </ul>
      <p>En la figura el precio se queda en ${usd(E0.P)} y la curva misma se mueve, ${M.ALONG.shift} mil tazas a la derecha y luego a la izquierda: la cantidad a ${usd(E0.P)} pasa de ${E0.Q} a ${M.qd(E0.P, M.ALONG.shift)} y luego a ${M.qd(E0.P, -M.ALONG.shift)}.</p>
      <p>No confundas los términos. «Demanda» es toda la curva; «cantidad demandada» es un punto sobre ella. Un cambio de precio causa un cambio en la cantidad demandada; un determinante causa un cambio en la demanda.</p>`,
    cam: { target: [ST.demand + 0.2, 0.2, 0], az: 4, el: 5, dist: 29 }, lit: 'demand1', look: {}, scene: 'demand',
    fig: "La curva misma se mueve",
  },
  {
    kicker: '1.5', title: "Oferta", sub: "la ley de la oferta y qué la desplaza",
    body: `
      <p class="lede">La <b>oferta</b> es la cantidad que los vendedores están dispuestos y pueden vender a cada precio, manteniendo lo demás constante. La <b>ley de la oferta</b>: cuando el precio sube, la cantidad ofrecida aumenta.</p>
      <p>Un precio más alto hace más rentable cada taza y cubre el mayor costo de producir más: producir más unidades suele costar más por unidad (costo marginal creciente), como mostró la PPC curvada hacia afuera. Por eso la curva de oferta tiene pendiente positiva. En la figura, un aumento del precio de ${usd(LO)} a ${usd(HI)} eleva la cantidad ofrecida de ${M.qs(LO)} a ${M.qs(HI)}: un movimiento a lo largo de la curva.</p>
      <p>Los <b>determinantes de la oferta</b> desplazan toda la curva:</p>
      <ul>
        <li><b>Precios de los insumos</b>: granos de café más caros o salarios más altos desplazan la oferta a la izquierda.</li>
        <li><b>Tecnología</b> y productividad: una máquina más rápida la desplaza a la derecha.</li>
        <li><b>Número de vendedores</b>: más cafeterías, más oferta.</li>
        <li><b>Impuestos y subsidios</b>: un impuesto por unidad desplaza la oferta a la izquierda; un subsidio, a la derecha. Lo mismo hace la regulación, que eleva los costos.</li>
        <li><b>Expectativas</b> de los vendedores: si esperan un precio más alto después, pueden retener oferta ahora.</li>
        <li><b>Precios de otros bienes</b> que el vendedor podría producir: si el té paga mejor, una cafetería ofrece menos café.</li>
      </ul>
      <p>Un desplazamiento a la derecha es un <b>aumento de la oferta</b>: se ofrece más a cada precio. En la gráfica eso también es hacia <i>abajo</i>: cada cantidad se ofrece ahora a un precio menor. Di «derecha» e «izquierda», nunca «arriba», para evitar confusiones.</p>`,
    cam: { target: [ST.supply + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'supply1', look: {}, scene: 'supply',
    fig: "Oferta, a lo largo de la curva y desplazada",
  },
  {
    kicker: '1.6', title: "Equilibrio de mercado", sub: "escasez, excedente y el precio que vacía el mercado",
    body: `
      <p class="lede">Un mercado está en <b>equilibrio</b> al precio en que la cantidad demandada es igual a la cantidad ofrecida. Ahí, el mercado se vacía.</p>
      <p>En el mercado del café eso es <i>P</i>* = ${usd(E0.P)} y <i>Q</i>* = ${E0.Q} mil tazas: en la tabla a ${usd(E0.P)}, ambas son ${E0.Q}.</p>
      <p>Si mantienes el precio en cualquier otro nivel, el mercado está en <b>desequilibrio</b>:</p>
      <ul>
        <li><b>Por encima</b> del equilibrio, a ${usd(HI)}: los vendedores ofrecen ${M.qs(HI)} pero los compradores toman ${M.qd(HI)}. Un <b>excedente</b> de ${M.qs(HI) - M.qd(HI)}: café sin vender. Los vendedores bajan el precio.</li>
        <li><b>Por debajo</b>, a ${usd(LO)}: los compradores quieren ${M.qd(LO)} pero los vendedores ofrecen ${M.qs(LO)}. Una <b>escasez</b> de ${M.qd(LO) - M.qs(LO)}: filas y anaqueles vacíos. Los compradores suben el precio.</li>
      </ul>
      <p>La barra roja es la brecha, medida horizontalmente, en cantidad; la flecha es la presión sobre el precio. En ambos casos el precio se empuja hacia ${usd(E0.P)} y la brecha se cierra. Un precio máximo legal fijado por debajo del equilibrio (un <b>precio tope</b>) mantiene una escasez; un mínimo legal por encima (un <b>precio piso</b>) mantiene un excedente.</p>
      <p>La cantidad que realmente se vende es la menor de las dos: a ${usd(HI)} solo se compran ${M.qd(HI)}, a ${usd(LO)} solo se venden ${M.qs(LO)}.</p>`,
    cam: { target: [ST.eq + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'gap', look: {}, scene: 'eq',
    fig: "El precio mantenido fuera del equilibrio",
  },
  {
    kicker: '1.6', title: "Cambios en el equilibrio", sub: "una curva se desplaza",
    body: `
      <p class="lede">Cuando la demanda o la oferta se desplaza, el equilibrio se mueve a lo largo de la otra curva hacia un nuevo precio y una nueva cantidad.</p>
      <p>Resuélvelo en tres pasos y dibújalo: (1) qué curva se desplaza y por qué; (2) en qué dirección; (3) lee la nueva intersección frente a la anterior. Rotula los ejes <i>P</i> y <i>Q</i>, las curvas D y S, el equilibrio inicial <i>P</i><sub>1</sub>, <i>Q</i><sub>1</sub> y el nuevo <i>P</i><sub>2</sub>, <i>Q</i><sub>2</sub>, con una flecha para el desplazamiento.</p>
      <ul>
        <li>La demanda <b>aumenta</b> (derecha): <i>P</i> ↑, <i>Q</i> ↑. Aquí ${M.SHIFT.by} mil tazas: ${usd(E0.P)} → ${usd(SE[0].P)}, ${E0.Q} → ${SE[0].Q}.</li>
        <li>La demanda <b>disminuye</b> (izquierda): <i>P</i> ↓, <i>Q</i> ↓: ${usd(SE[1].P)}, ${SE[1].Q}.</li>
        <li>La oferta <b>aumenta</b> (derecha): <i>P</i> ↓, <i>Q</i> ↑: ${usd(SE[2].P)}, ${SE[2].Q}.</li>
        <li>La oferta <b>disminuye</b> (izquierda): <i>P</i> ↑, <i>Q</i> ↓: ${usd(SE[3].P)}, ${SE[3].Q}.</li>
      </ul>
      <p>Los desplazamientos de la demanda mueven el precio y la cantidad en el <i>mismo</i> sentido; los de la oferta los mueven en sentidos <i>opuestos</i>.</p>
      <p>Cuidado con la trampa: cuando la demanda sube, el precio sube y los vendedores ofrecen más. Eso es un movimiento <i>a lo largo</i> de la curva de oferta, un aumento en la cantidad ofrecida, no un aumento de la oferta. La curva de oferta no se ha movido.</p>`,
    cam: { target: [ST.shift + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'neweq', look: {}, scene: 'shift',
    fig: "El equilibrio se desliza",
  },
  {
    kicker: '1.6', title: "Cuando se desplazan ambas curvas", sub: "un cambio es seguro, el otro es indeterminado",
    body: `
      <p class="lede">Cuando la demanda y la oferta se desplazan al mismo tiempo, el precio o la cantidad tiene una dirección segura; la otra depende de cuál desplazamiento sea mayor, y es <b>indeterminada</b> sin conocer los tamaños.</p>
      ${dblTable}
      <p>Toma cada desplazamiento por separado. Más demanda sube <i>P</i> y <i>Q</i>; más oferta baja <i>P</i> y sube <i>Q</i>. Ambos empujan <i>Q</i> hacia arriba, así que <i>Q</i> sube con seguridad. Jalan <i>P</i> en sentidos opuestos, así que <i>P</i> puede ir en cualquier dirección.</p>
      <p>La figura corre cada caso dos veces. Con la demanda desplazándose ${M.DBL.big} y la oferta ${M.DBL.small}, y luego al revés. En el primer caso, <i>Q</i> sube a ${DE[0][0].Q} las dos veces, pero <i>P</i> va a ${usd(DE[0][0].P)} y luego a ${usd(DE[0][1].P)}: primero sube, luego baja.</p>
      <p>En un examen, una respuesta que afirma un cambio definido en la variable indeterminada es incorrecta. Si la pregunta no da los tamaños, la respuesta correcta dice que es «indeterminada» o que «no se puede determinar».</p>`,
    cam: { target: [ST.double - 0.25, 0, 0], az: -3, el: 3, dist: 38 }, lit: 'dbl0', look: {}, scene: 'double',
    fig: "Cuatro dobles desplazamientos",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const px = s => M.ppcX(M.clk(s, 'ppc'));
const tok = s => M.tokN(M.clk(s, 'scarce'));
const alongFacts = (key, isD) => s => { const a = M.alongAt(M.clk(s, key)), q = isD ? M.qd(a.P, a.shift) : M.qs(a.P, a.shift); return [['price', usd(a.P)], [isD ? "cantidad demandada" : "cantidad ofrecida", q.toFixed(0)], ["curva desplazada en", `${f(a.shift, 0)} mil tazas`]]; };
const held = s => M.heldP(M.clk(s, 'eq'));
const sh = s => M.shiftAt(M.clk(s, 'shift'));
export const PLATES = {
  frontier: { text: "La frontera de posibilidades de producción: el máximo de botes que la isla puede construir por cada cantidad de pescado, con sus recursos y tecnología fijos y plenamente empleados. Es cóncava hacia afuera, porque cada pescado adicional cuesta más botes.", facts: () => M.TABLE.map(p => [p.name, `${p.fish} pescado, ${p.boats} botes`]) },
  stairs: { text: "Entre cada par de puntos de la tabla: una unidad más de pescado (azul) y los botes sacrificados por ella (rojo). Los escalones rojos se alargan: costo de oportunidad creciente.", facts: () => M.OC.map((b, k) => [`${M.TABLE[k].name} → ${M.TABLE[k + 1].name}`, `${b} boat${b > 1 ? 's' : ''}`]) },
  walker: { text: "La combinación que elige la isla, al moverse sobre la curva. Cada punto es productivamente eficiente: más pescado significa menos botes.", facts: s => [['fish', `${f(px(s), 1)} mil t`], ['boats', f(M.boats(px(s)), 1)]] },
  ocbars: { text: "El costo de oportunidad de cada mil toneladas adicionales de pescado, en botes. Cada uno es mayor que el anterior: los recursos que se mueven al final son los peores para pescar.", facts: () => M.OC.map((b, k) => [`unit ${k + 1}`, `${b} boats`]) },
  trays: { text: "Los dos usos a los que se pueden destinar los recursos de la isla. Cada unidad trabaja en uno u otro: para hacer más de uno, hay que quitarle recursos al otro.", facts: s => [["en la pesca", `${Math.floor(tok(s))} of ${M.TOK.n}`], ["en la construcción de barcos", `${M.TOK.n - Math.floor(tok(s))} of ${M.TOK.n}`]] },
  factors: { text: "Los cuatro factores de producción: tierra (baldosas), trabajo (cilindros), capital (cubos) y capacidad empresarial (conos). El que se mueve es rojo.", facts: () => M.FACTORS.map((x, i) => [x, `paid ${M.PAYS[i]}`]) },
  outputs: { text: "Lo que producen los recursos: pescado con los que pescan, botes con el resto. Más de uno siempre significa menos del otro.", facts: s => [['fish', `${f(M.fishOf(tok(s)), 1)} mil t`], ['boats', f(M.boats(M.fishOf(tok(s))), 1)]] },
  wants: { text: "Lo que los isleños quisieran. Ninguna división de los recursos lo alcanza: los deseos superan a los recursos. Eso es la escasez.", facts: () => [["pescado deseado", `${M.WANT.fish} mil t (máximo posible ${M.MAXF})`], ["barcos deseados", `${M.WANT.boats} (máximo posible ${M.MAXB})`]] },
  effcurve: { text: "La FPP y las combinaciones alcanzables sobre ella o dentro de ella (sombreadas). Fuera es inalcanzable con los recursos y la tecnología de hoy.", facts: () => [["todo pescado", `${M.MAXF} mil t`], ["todos barcos", `${M.MAXB}`]] },
  mover: { text: "Un punto de producción. Dentro: recursos ociosos o mal usados. Sobre la curva: eficiente. Fuera: inalcanzable por ahora.", facts: s => { const a = M.effAt(M.clk(s, 'eff')); return [['fish', f(a.fish, 1)], ['boats', f(a.boats, 1)], ['', M.STOPS[a.k].kind]]; } },
  constant: { text: "Una FPP recta: recursos igual de buenos para ambos bienes, así que cada unidad de pescado cuesta el mismo número de botes.", facts: () => [["costo de oportunidad de 1 pescado", `${M.LIN_OC} boats`], ["de 1 barco", `${g(1 / M.LIN_OC)} fish`]] },
  ppc0: { text: "La FPP con los recursos y la tecnología de hoy.", facts: () => [["todo pescado", `${M.MAXF}`], ["todos barcos", `${M.MAXB}`]] },
  ppc1: { text: "La FPP después de un cambio en los recursos o la tecnología. Hacia afuera: crecimiento. Un giro: tecnología para un solo bien. Hacia adentro: recursos perdidos.", facts: s => { const g0 = M.growAt(M.clk(s, 'grow')); return [['now', M.GROW.cases[g0.k].name], ["todo pescado", f(M.MAXF * g0.kx, 1)], ["todos barcos", f(M.MAXB * g0.ky, 1)]]; } },
  ppcA: { text: `La FPP recta del país A: ${TR.A.wheat} de trigo o ${TR.A.cloth} de tela. Tiene la ventaja absoluta en ambos bienes y la ventaja comparativa en el trigo.`, facts: () => [["1 de trigo cuesta", `${g(M.OCW.A)} cloth`], ["1 de tela cuesta", `${g(M.OCC.A)} wheat`]] },
  ppcB: { text: `La FPP recta del país B: ${TR.B.wheat} de trigo o ${TR.B.cloth} de tela. Su ventaja comparativa está en la tela.`, facts: () => [["1 de trigo cuesta", `${g(M.OCW.B)} cloth`], ["1 de tela cuesta", `${g(M.OCC.B)} wheat`]] },
  consume: { text: "Lo que consume cada país. Gris: sin comercio, sobre su propia FPP. Rojo: al especializarse y luego comerciar, termina más allá de su FPP.", facts: s => { const t = M.tradeAt(M.clk(s, 'trade')); return [['now', t.phase], ['A', `${t.A[0].toFixed(0)} trigo, ${t.A[1].toFixed(0)} tela`], ['B', `${t.B[0].toFixed(0)} trigo, ${t.B[1].toFixed(0)} tela`]]; } },
  crates: { text: `El intercambio: A envía ${TR.sent} de trigo; B envía ${M.GOT} de tela a cambio.`, facts: () => [['terms', `${TR.terms} de tela por trigo`], ["A envía", `${TR.sent} wheat`], ["B envía", `${M.GOT} cloth`]] },
  terms: { text: "El rango de términos de intercambio que ambos aceptan: entre los costos de oportunidad del trigo de los dos países. El punto rojo es el precio que acuerdan.", facts: () => [["costo del trigo para A", `${g(M.OCW.A)} cloth`], ["costo del trigo para B", `${g(M.OCW.B)} cloth`], ['agreed', `${TR.terms} cloth`]] },
  demand0: { text: `La demanda original de café: Qd = ${M.MK.d0} − ${M.MK.dp}P.`, facts: () => [["a $2", `${M.qd(2)}`], ["a $4", `${M.qd(4)}`]] },
  demand1: { text: "La demanda actual. Un cambio en un determinante (gustos, ingreso, precios de bienes relacionados, expectativas, número de compradores) la desplaza; un cambio en el precio no.", facts: alongFacts('demand', true) },
  demandpt: { text: "Precio y cantidad demandada: un punto de la curva de demanda.", facts: alongFacts('demand', true) },
  supply0: { text: `La oferta original de café: Qs = ${M.MK.sp}P − ${-M.MK.s0}.`, facts: () => [["a $2", `${M.qs(2)}`], ["a $4", `${M.qs(4)}`]] },
  supply1: { text: "La oferta actual. Un cambio en los precios de los insumos, la tecnología, el número de vendedores, los impuestos o subsidios, las expectativas o los precios de otros bienes la desplaza.", facts: alongFacts('supply', false) },
  supplypt: { text: "Precio y cantidad ofrecida: un punto de la curva de oferta.", facts: alongFacts('supply', false) },
  mkt: { text: "Demanda y oferta en el mercado del café.", facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} mil tazas`]] },
  eqpt: { text: "Equilibrio: el único precio al que la cantidad demandada es igual a la cantidad ofrecida.", facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q}`]] },
  gap: { text: "Al precio fijado, la diferencia entre la cantidad demandada y la ofrecida: un excedente por encima del equilibrio, una escasez por debajo. La flecha es la presión sobre el precio.", facts: s => { const P = held(s), d = M.qs(P) - M.qd(P); return [['price', usd(P)], ["Qd", M.qd(P).toFixed(0)], ["Qs", M.qs(P).toFixed(0)], [d > 0 ? 'surplus' : 'shortage', Math.abs(d).toFixed(0)]]; } },
  pline: { text: "El precio fijado y el punto donde cruza cada curva: cantidad demandada y cantidad ofrecida.", facts: s => [['price', usd(held(s))]] },
  ghosts: { text: "Las curvas y el equilibrio antes del desplazamiento.", facts: () => [['P₁', usd(E0.P)], ['Q₁', `${E0.Q}`]] },
  dshift: { text: "Demanda: en rojo mientras se desplaza.", facts: s => [["desplazada en", `${f(sh(s).a, 0)} mil tazas`]] },
  sshift: { text: "Oferta: en rojo mientras se desplaza.", facts: s => [["desplazada en", `${f(sh(s).b, 0)} mil tazas`]] },
  neweq: { text: "El equilibrio, deslizándose sobre la curva que no se desplazó hasta donde se cruzan ahora las dos.", facts: s => { const e = sh(s); return [['P₂', usd(e.P)], ['Q₂', e.Q.toFixed(1)], ["P₁, Q₁", `${usd(E0.P)}, ${E0.Q}`]]; } },
  ...Object.fromEntries(M.DBL.cases.map((_, i) => [`dbl${i}`, { text: `${M.dblNames[i]}: ${M.dblSure[i]} Demanda en rojo, oferta en azul; cada desplazamiento se corre dos veces, primero con la demanda desplazándose más y luego la oferta.`, facts: s => { const e = M.dblAt(M.clk(s, 'double'), i); return [['P', `${usd(E0.P)} → ${usd(e.P)}`], ['Q', `${E0.Q} → ${e.Q.toFixed(0)}`], ["la demanda termina en", `${usd(DE[i][0].P)}, ${DE[i][0].Q}`], ["la oferta termina en", `${usd(DE[i][1].P)}, ${DE[i][1].Q}`]]; } }])),
};
