// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const g = x => `${+x.toFixed(2)}`;                   // a number as short as it can be: 0.5, 2, 7.17
const usd = v => `$${v.toFixed(2)}`;
const k = v => `$${g(v)} mil`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const T = M.TABLE.slice(3, 10);
const mrTable = tbl(["<i>Q</i> (miles)", ...T.map(r => r.Q)], [["<i>P</i> ($)", ...T.map(r => r.P)], ["TR (miles de $)", ...T.map(r => r.TR)], ['MR', ...T.map(r => r.MR)]]);
const S5 = M.step(5);
const structTable = tbl(['', 'firms', 'product', 'entry', "ganancia de largo plazo"], [
  ["competencia perfecta", 'many', 'identical', 'free', 'zero'], ["competencia monopolística", 'many', 'differentiated', 'easy', 'zero'],
  ['oligopoly', "unas pocas", "idénticos o diferenciados", "barreras altas", "puede durar"], ['monopoly', 'one', "sin sustitutos cercanos", 'blocked', "puede durar"]]);
const welTable = tbl(["miles de $", 'competitive', 'monopoly'], [
  ["<i>Q</i>, <i>P</i>", `${M.QC}, ${usd(M.PC)}`, `${M.QM}, ${usd(M.PM)}`], ["excedente del consumidor", g(M.CS_C), g(M.CS_M)], ["excedente del productor", g(M.PS_C), g(M.PS_M)],
  ["pérdida de peso muerto", 0, g(M.DWL)], ["excedente total", g(M.TS), g(M.CS_M + M.PS_M)]]);
const [NU, NF, NO] = M.NSTOPS;
const natTable = tbl(['', "<i>Q</i>", "<i>P</i>", 'ATC', "ganancia (miles de $)"], M.NSTOPS.map(s => [s.name, g(s.Q), usd(s.P), usd(s.ATC), g(s.profit).replace('-', '−')]));
const pdTable = tbl(["miles de $", "un solo precio", "discriminación perfecta"], [
  ["<i>Q</i>", M.QM, M.QC], ["excedente del consumidor", g(M.CS_M), 0], ["pérdida de peso muerto", g(M.DWL), 0], ['profit', g(M.PROFIT), g(M.PROFIT_PD)]]);
const SR = M.SR, LR = M.LR, L = M.SRL;
const P = M.PAY, OS = M.OSTOPS;
const pay = (a, b) => `${P[a][b][0]}, ${P[a][b][1]}`;
const gameTable = tbl(['', "B coluden", "B hace trampa"], [["<b>A colude</b>", pay(0, 0), pay(0, 1)], ["<b>A hace trampa</b>", pay(1, 0), pay(1, 1)]]);
const [N0, N1] = M.NEED;

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Competencia imperfecta", sub: "monopolio, oligopolio y juegos",
    body: `
      <p class="lede">La mayoría de las empresas no son tomadoras de precios. Una empresa que puede fijar su precio vende menos, cobra más y deja una brecha entre lo que los compradores pagarían y lo que cuesta la última unidad.</p>
      <p>La figura es un medicamento hipotético bajo patente. Un mercado competitivo vendería donde el precio es igual al costo marginal: ${M.QC} mil dosis a ${usd(M.PC)}. La única empresa autorizada para venderlo elige ${M.QM} mil dosis a ${usd(M.PM)}. Los compradores pierden excedente, la empresa gana parte de él y el triángulo rojo, que vale ${k(M.DWL)} al mes, no va a nadie: dosis que los compradores valoran por encima de su costo y que nunca se producen.</p>
      <p>Ese triángulo es el tema del capítulo. Cada estructura de mercado aquí, el <b>monopolio</b>, la <b>competencia monopolística</b> y el <b>oligopolio</b>, maximiza la ganancia donde el ingreso marginal es igual al costo marginal, como lo hace una empresa competitiva. Pero como cada una enfrenta una curva de demanda de pendiente negativa, su precio queda por encima del costo marginal, y el mercado es <b>ineficiente</b>.</p>
      <p>Esta es la Unidad 4 de AP Microeconomía, 15–22% de la sección de opción múltiple, y un clásico de la sección de respuesta libre: espera dibujar un monopolio o un competidor monopolístico, sombrear la ganancia y la pérdida de peso muerto, y leer una matriz de pagos.</p>`,
    cam: { target: [ST.welfare + 0.2, 0.2, 0], az: -14, el: 8, dist: 31 }, lit: 'dwl', look: {}, scene: 'welfare',
    fig: "El excedente que destruye un monopolio",
  },
  {
    kicker: '4.1', title: "Mercados de competencia imperfecta", sub: "pocos vendedores y barreras de entrada",
    body: `
      <p class="lede">Un mercado es de <b>competencia imperfecta</b> cuando las empresas tienen cierto poder sobre el precio. En los mercados de productos hay tres estructuras así: <b>monopolio</b>, <b>oligopolio</b> y <b>competencia monopolística</b>. En los mercados de factores está el <b>monopsonio</b>, un solo comprador de trabajo (Capítulo 5).</p>
      ${structTable}
      <p>Lo que sostiene el poder de mercado son las <b>barreras de entrada</b>, que mantienen fuera a las empresas nuevas aun cuando las ganancias son altas:</p>
      <ul>
        <li><b>Costos fijos o de arranque altos</b>: una acería, una red eléctrica o un nuevo avión comercial cuestan miles de millones antes de la primera venta.</li>
        <li><b>Barreras legales</b>: patentes, derechos de autor, licencias y concesiones del gobierno. Una patente de Estados Unidos dura 20 años a partir de su solicitud.</li>
        <li><b>Propiedad exclusiva de un recurso clave</b>: una empresa dueña de la única mina de un mineral.</li>
      </ul>
      <p>En la figura una empresa nueva (roja) prueba cada mercado por turno. Entra sin problema en los dos primeros; las barreras la rechazan en los dos últimos. Donde entra, la entrada acaba con la ganancia a largo plazo; donde se le impide, la ganancia puede durar.</p>
      <p>Dos consecuencias atraviesan el resto del capítulo. Cada una de estas empresas debe <b>bajar su precio para vender más</b> (4.1, a continuación). Y termina cobrando un <b>precio por encima del costo marginal</b>: los compradores que valoran una unidad en más de lo que cuesta producirla se quedan sin ella, así que el mercado es ineficiente en la asignación.</p>`,
    cam: { target: [ST.spectrum, -0.3, 0], az: -4, el: 6, dist: 43 }, lit: 'barriers', look: {}, scene: 'spectrum',
    fig: "Cuatro estructuras de mercado",
  },
  {
    kicker: '4.1', title: "Ingreso marginal", sub: "por qué queda por debajo de la demanda",
    body: `
      <p class="lede">Una empresa que enfrenta una curva de demanda de pendiente negativa debe bajar su precio para vender una unidad más y (como cobra un solo precio a todos) lo baja en todas las unidades. Así que el ingreso adicional de una unidad más, el <b>ingreso marginal</b>, es menor que su precio.</p>
      <p>La demanda del medicamento es <i>P</i> = ${M.D.a} − <i>Q</i> (miles de dosis, dólares por dosis):</p>
      ${mrTable}
      <p>Al pasar de 5 a 6 mil dosis, el precio baja de ${usd(M.pd(5))} a ${usd(M.pd(6))}. La empresa gana ${k(S5.gain)} con las nuevas mil dosis, pero pierde $1 en cada una de las 5 mil dosis que ya vendía, ${k(S5.loss)}: MR = ${S5.gain} − ${S5.loss} = ${S5.mr} miles de dólares por las mil dosis, ${usd(S5.mr)} por dosis, contra un precio de ${usd(M.pd(6))}. La figura suma las unidades de una en una: en azul el ingreso de la nueva unidad, en rojo la rebaja de precio en todas las demás.</p>
      <p>Para una curva de demanda lineal <i>P</i> = <i>a</i> − <i>bQ</i>, la curva de MR parte del mismo precio y cae <b>al doble de pendiente</b>: MR = <i>a</i> − 2<i>bQ</i>, aquí ${M.D.a} − 2<i>Q</i>. Corta el eje de cantidades a la mitad del camino hacia la intersección de la demanda. (En la tabla, cada MR queda entre dos cantidades: el MR de ${S5.mr} de la 6.ª unidad es el valor de la recta en 5.5.)</p>
      <p>Una empresa perfectamente competitiva es la excepción: puede vender todo lo que quiera al precio de mercado, así que su curva de demanda es plana y MR = <i>P</i>.</p>`,
    cam: { target: [ST.mr + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'loss', look: {}, scene: 'mr',
    fig: "Una rebaja de precio en cada unidad",
  },
  {
    kicker: '4.2', title: "Monopolio", sub: "producción donde MR = MC, precio según la demanda",
    body: `
      <p class="lede">Un <b>monopolio</b> es el único vendedor de un bien sin sustitutos cercanos, protegido por barreras de entrada. Es el mercado, así que enfrenta toda la curva de demanda del mercado.</p>
      <p>Como toda empresa, maximiza la ganancia en la cantidad donde <b>MR = MC</b>. Por debajo de esa cantidad, una unidad más suma más al ingreso que al costo (MR &gt; MC): prodúcela. Por encima, la última unidad costó más de lo que aportó (MR &lt; MC): no la produzcas. La figura prueba cantidades a ambos lados y se detiene donde se cierra la brecha roja.</p>
      <p>Para el medicamento, MC = ${M.COST.c} + <i>Q</i>. Al plantear ${M.D.a} − 2<i>Q</i> = ${M.COST.c} + <i>Q</i> resulta <i>Q</i> = ${M.QM} mil dosis. Luego viene el paso que se les escapa a los estudiantes: el <b>precio sale de la curva de demanda</b>, en línea recta hacia arriba desde esa cantidad, no del punto MR = MC. Los compradores pagarán <i>P</i> = ${M.D.a} − ${M.QM} = ${usd(M.PM)} por ${M.QM} mil dosis.</p>
      <p>Así que en un monopolio <b><i>P</i> &gt; MR = MC</b>: aquí ${usd(M.PM)} contra ${usd(M.MCM)}. Un monopolio no tiene curva de oferta: no toma un precio y elige una cantidad, escoge el punto de la demanda que más le conviene.</p>
      <p>En una gráfica de examen: rotula D, MR, MC y ATC; marca <i>Q</i><sub>m</sub> donde MR cruza a MC; sube hasta D y cruza al eje de precios para hallar <i>P</i><sub>m</sub>.</p>`,
    cam: { target: [ST.mono + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'tryq', look: {}, scene: 'mono',
    fig: "MR = MC, luego hacia arriba hasta la demanda",
  },
  {
    kicker: '4.2', title: "Ganancia del monopolio", sub: "el rectángulo (P − ATC) × Q",
    body: `
      <p class="lede">La ganancia es el precio menos el costo total promedio, por la cantidad: en la gráfica, un <b>rectángulo</b> desde el ATC hasta <i>P</i>, tan ancho como <i>Q</i>.</p>
      <p>Con ${M.QM} mil dosis, ATC = ${M.COST.F}/${M.QM} + ${M.COST.c} + ${M.QM}/2 = ${usd(M.ATCM)} por dosis. La ganancia es (${usd(M.PM)} − ${usd(M.ATCM)}) × ${M.QM} mil = ${k(M.PROFIT)} al mes. O, por el camino largo: ingreso total ${usd(M.PM)} × ${M.QM} = ${k(M.TRM)}, costo total ${usd(M.ATCM)} × ${M.QM} = ${k(M.TCM)}.</p>
      <p>Como las barreras mantienen fuera a los rivales, esta <b>ganancia económica puede durar a largo plazo</b>, a diferencia de la competencia perfecta o monopolística.</p>
      <p>A un monopolio no se le garantiza una ganancia. Si la demanda es tan débil que el ATC queda por encima de la demanda en todas las cantidades, lo mejor que puede hacer todavía pierde dinero; la pérdida es el mismo rectángulo, con el ATC por encima de <i>P</i>. A corto plazo sigue produciendo mientras el precio cubra el costo variable promedio, exactamente como una empresa competitiva, y cierra si no lo cubre.</p>
      <p>Cuidado con dos trampas. La ganancia por unidad es <i>P</i> − ATC, leída en la cantidad elegida, no en el punto más bajo de la curva de ATC. Y un monopolio no cobra el precio más alto posible: podría vender 1 mil dosis a ${usd(M.pd(1))}, pero su ganancia es mayor a ${usd(M.PM)}.</p>`,
    cam: { target: [ST.mono + 0.2, 0.2, 0], az: 6, el: 5, dist: 28 }, lit: 'profit', look: { prof: 1 }, scene: 'mono',
    fig: "Ganancia: (P − ATC) × Q",
  },
  {
    kicker: '4.2', title: "Monopolio y eficiencia", sub: "excedente del consumidor, excedente del productor y pérdida de peso muerto",
    body: `
      <p class="lede">En comparación con un mercado competitivo con los mismos costos, un monopolio produce menos, cobra más y crea una <b>pérdida de peso muerto</b>.</p>
      <p>Si el medicamento lo produjeran muchas empresas competitivas, la curva de MC sería la oferta del mercado y el mercado se fijaría donde <i>P</i> = MC: ${M.QC} mil dosis a ${usd(M.PC)}. La figura pasa de ahí a las ${M.QM} del monopolio a ${usd(M.PM)}:</p>
      ${welTable}
      <ul>
        <li>El <b>excedente del consumidor</b> (azul), el triángulo bajo la demanda y sobre el precio, se reduce de ${g(M.CS_C)} a ½ × ${M.QM} × (${M.D.a} − ${M.PM}) = ${g(M.CS_M)}.</li>
        <li>El <b>excedente del productor</b> (gris), sobre el MC y bajo el precio, crece de ${g(M.PS_C)} a ${g(M.PS_M)}: parte de él se lo quita a los compradores el precio más alto.</li>
        <li>La <b>pérdida de peso muerto</b> (rojo) es el triángulo entre la demanda y el MC de ${M.QM} a ${M.QC}: ½ × (${M.QC} − ${M.QM}) × (${M.PM} − ${M.MCM}) = ${g(M.DWL)}. Esas dosis valen más para los compradores de lo que cuesta producirlas, pero el monopolio no las produce.</li>
      </ul>
      <p>El monopolio es <b>ineficiente en la asignación</b> (<i>P</i> &gt; MC) y en general también <b>ineficiente en la producción</b>: no tiene por qué producir en el mínimo del ATC. Por eso los gobiernos limitan el monopolio con leyes antimonopolio (en Estados Unidos, empezando con la Ley Sherman de 1890), y por eso expiran las patentes, que crean monopolios a propósito para recompensar la invención.</p>`,
    cam: { target: [ST.welfare + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'cs', look: {}, scene: 'welfare',
    fig: "Excedente, antes y después",
  },
  {
    kicker: '4.2', title: "El rango elástico", sub: "dónde vende un monopolio sobre la demanda",
    body: `
      <p class="lede">Un monopolio que maximiza la ganancia siempre produce donde la demanda es <b>elástica</b>, porque solo ahí el ingreso marginal es positivo.</p>
      <p>Recorre hacia abajo la curva de demanda del medicamento y observa el ingreso total debajo de ella. En la parte superior, una rebaja de precio aumenta la cantidad en un porcentaje mayor: la demanda es elástica, el ingreso total sube, MR &gt; 0. En el punto medio, <i>Q</i> = ${M.QU}, <i>P</i> = ${usd(M.PU)}, la demanda tiene elasticidad unitaria, MR = 0 y el ingreso total llega a su máximo, ${k(M.TRMAX)}. Por debajo del punto medio la demanda es inelástica: una rebaja de precio reduce el ingreso total y MR &lt; 0.</p>
      <p>Esta es de nuevo la prueba del ingreso total: a lo largo de una curva de demanda lineal, la elasticidad disminuye al bajar por ella, aunque la pendiente sea la misma.</p>
      <p>El costo marginal nunca es negativo, así que MR = MC solo puede ocurrir donde MR &gt; 0: en el rango elástico. El monopolio del medicamento vende ${M.QM} mil dosis, muy por debajo de ${M.QU}, donde |<i>E</i><sub>d</sub>| = ${g(M.elast(M.QM))}. Vender en el rango inelástico sería un error: subir el precio ahí traería más ingreso y ahorraría costos, pues se producen menos unidades.</p>
      <p>Una empresa que quisiera el mayor <i>ingreso</i>, no la mayor ganancia, vendería donde MR = 0. Solo una empresa con costo marginal cero elegiría el mismo punto.</p>`,
    cam: { target: [ST.elastic + 0.2, 0.1, 0], az: -3, el: 3, dist: 33 }, lit: 'edemand', look: {}, scene: 'elastic',
    fig: "Ingreso a lo largo de la demanda",
  },
  {
    kicker: '4.2', title: "Monopolio natural", sub: "una empresa es la más barata, y cómo regularla",
    body: `
      <p class="lede">En un <b>monopolio natural</b>, las economías de escala de largo plazo de una sola empresa se mantienen en todo el rango de la demanda del mercado: el costo total promedio sigue bajando donde la demanda corta el eje de cantidades, así que una sola empresa puede abastecer el mercado más barato que dos o más.</p>
      <p>El agua, la distribución de electricidad y los gasoductos son los casos clásicos: la red es un costo fijo enorme y cada cliente adicional cuesta poco. Para la empresa de agua hipotética, MC = ${usd(M.NAT.c)} y ATC = ${M.NAT.F}/<i>Q</i> + ${M.NAT.c}. Una empresa que produce ${g(NF.Q)} tiene un ATC de ${usd(NF.ATC)}; dos empresas que produjeran ${g(NF.Q / 2)} cada una tendrían un ATC de ${usd(M.NTWO)}.</p>
      ${natTable}
      <p>La figura visita tres precios:</p>
      <ul>
        <li><b>Sin regulación</b>: MR = MC en ${g(NU.Q)}, con el precio sobre la demanda, ${usd(NU.P)}: una ganancia de ${k(NU.profit)} al día, y una pérdida de peso muerto.</li>
        <li><b>Precio de rendimiento justo</b>, <i>P</i> = ATC: ${usd(NF.P)} por ${g(NF.Q)}. Ganancia económica cero (un rendimiento normal), más producción, un precio menor, pero todavía <i>P</i> &gt; MC.</li>
        <li><b>Precio socialmente óptimo</b>, <i>P</i> = MC: ${usd(NO.P)} por ${g(NO.Q)}. Eficiente en la asignación, pero el ATC ahí es ${usd(NO.ATC)}, por encima del precio: una pérdida de ${k(-NO.profit)}. La empresa se iría a menos que el gobierno pague un <b>subsidio</b> que la cubra.</li>
      </ul>
      <p>Como el MC queda por debajo del ATC dondequiera que el ATC baja, fijar el precio en el MC siempre significa pérdida para un monopolio natural. Los reguladores suelen elegir el rendimiento justo.</p>`,
    cam: { target: [ST.natural + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'nreg', look: {}, scene: 'natural',
    fig: "Tres precios regulados",
  },
  {
    kicker: '4.3', title: "Discriminación de precios", sub: "precios distintos por el mismo bien",
    body: `
      <p class="lede">La <b>discriminación de precios</b> es cobrar a distintos compradores precios distintos por el mismo bien, por razones ajenas al costo. Una empresa con poder de mercado la usa para elevar su ganancia capturando excedente del consumidor.</p>
      <p>Funciona solo bajo tres condiciones:</p>
      <ul>
        <li>La empresa tiene <b>poder de mercado</b>: una curva de demanda de pendiente negativa. Una tomadora de precios no puede cobrarle a nadie más que el precio de mercado.</li>
        <li>Puede <b>identificar y separar a los compradores</b> con distinta disposición a pagar (distintas elasticidades): por edad, por cuándo reservan, por cuánto compran.</li>
        <li>Puede <b>impedir la reventa</b>. Si los compradores baratos pudieran revender a los caros, todos comprarían al precio bajo.</li>
      </ul>
      <p>Ejemplos: boletos de estudiante y de adulto mayor, tarifas aéreas que suben conforme se acerca el vuelo, cupones y descuentos por volumen. Los servicios, que no se pueden revender, son los más fáciles de fijar así. Un grupo de compradores con demanda más elástica obtiene el precio más bajo.</p>
      <p>En la figura, el monopolio de precio único cobra ${usd(M.PM)} a todos. Los escalones rojos lo reemplazan con un precio para cada bloque de compradores, cada uno lo máximo que ese bloque pagará. Cada escalón suma ingreso que un solo precio dejaba a los compradores como excedente del consumidor, y los escalones más allá de ${M.QM} mil dosis venden a compradores a quienes el precio único dejó fuera.</p>`,
    cam: { target: [ST.pd + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'stairs', look: {}, scene: 'pd',
    fig: "Un precio para cada comprador",
  },
  {
    kicker: '4.3', title: "Discriminación perfecta de precios", sub: "cada unidad a su precio máximo para su comprador",
    body: `
      <p class="lede">Un monopolio con <b>discriminación perfecta de precios</b> cobra a cada comprador exactamente lo máximo que pagará. Produce donde el precio es igual al costo marginal, igual que un mercado competitivo, pero se queda con todo el excedente.</p>
      <p>Vender una unidad más ya no significa bajar el precio de las demás, así que el precio de cada unidad nueva es su ingreso marginal: <b>la curva de MR es la curva de demanda</b>. La empresa fija MR = MC donde la demanda corta al MC: ${M.QC} mil dosis, la cantidad competitiva, con la última dosis vendida a ${usd(M.PC)}.</p>
      ${pdTable}
      <ul>
        <li>El <b>excedente del consumidor es cero</b>: cada comprador paga toda su disposición a pagar.</li>
        <li>La <b>pérdida de peso muerto es cero</b>: se produce cada dosis que vale más de lo que cuesta. El resultado es eficiente en la asignación.</li>
        <li>Todo el excedente, ${k(M.TS)} por encima del costo marginal, va a la empresa: su ganancia sube de ${k(M.PROFIT)} a ${k(M.PROFIT_PD)}.</li>
      </ul>
      <p>Eficiente no es lo mismo que justo: el mercado produce la cantidad eficiente, pero los compradores no se quedan con nada de la ganancia. Las empresas reales solo se acercan a la discriminación perfecta, clasificando a los compradores en unos pocos grupos.</p>`,
    cam: { target: [ST.pd + 0.2, 0.2, 0], az: 6, el: 5, dist: 28 }, lit: 'pdend', look: {}, scene: 'pd',
    fig: "MR es la curva de demanda",
  },
  {
    kicker: '4.4', title: "Competencia monopolística", sub: "muchas empresas, productos diferenciados",
    body: `
      <p class="lede">En la <b>competencia monopolística</b>, muchas empresas venden <b>productos diferenciados</b>, y la entrada y la salida son fáciles. Los restaurantes, las estéticas, las marcas de ropa y las cafeterías son ejemplos.</p>
      <p>El producto de cada empresa es un poco distinto, en calidad, ubicación, estilo o imagen de marca, así que cada una tiene un pequeño monopolio sobre su propia versión y una curva de demanda de pendiente negativa. Los sustitutos cercanos hacen esa demanda bastante elástica. Las empresas compiten en algo más que el precio: la <b>publicidad</b> y las marcas intentan que el producto parezca más distinto, elevando la demanda y volviéndola menos elástica.</p>
      <p>A corto plazo una empresa puede ganar una ganancia, una pérdida o cero. Fija MR = MC y cobra el precio de su curva de demanda, igual que un monopolio. La cafetería hipotética, con demanda <i>P</i> = ${SR.A} − <i>Q</i>, vende ${g(SR.Q)} centenas de tazas al día a ${usd(SR.P)}; el ATC ahí es ${usd(SR.ATC)}, así que su ganancia es (${usd(SR.P)} − ${usd(SR.ATC)}) × ${g(SR.Q)} = $${g(SR.profit)} cientos al día.</p>
      <p>Luego, la entrada. La ganancia atrae nuevos negocios al pueblo; cada uno le quita clientes a esta cafetería, y su demanda se desplaza a la izquierda hasta que la ganancia desaparece. Si en cambio la demanda cayera a <i>P</i> = ${L.A} − <i>Q</i>, perdería $${g(-L.profit)} cientos al día; algunas cafeterías cerrarían, y la demanda de las sobrevivientes se desplazaría a la derecha. La figura muestra ambos casos.</p>`,
    cam: { target: [ST.mcomp + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'cdemand', look: {}, scene: 'mcomp',
    fig: "La entrada y la salida mueven la demanda",
  },
  {
    kicker: '4.4', title: "El largo plazo", sub: "ganancia cero y capacidad ociosa",
    body: `
      <p class="lede">La libre entrada y salida llevan la ganancia económica de una empresa monopolísticamente competitiva a <b>cero en el largo plazo</b>, donde su curva de demanda es <b>tangente</b> a su curva de ATC.</p>
      <p>La cafetería termina con la demanda <i>P</i> = ${LR.A} − <i>Q</i>. MR = MC en ${LR.Q} centenas de tazas (ambos ${usd(LR.MC)}), el precio es ${usd(LR.P)} y el ATC ahí también es ${usd(LR.ATC)}: la curva de demanda apenas toca el ATC, y en cualquier otra cantidad el ATC queda por encima de la demanda. <i>P</i> = ATC: ganancia económica cero, un rendimiento normal.</p>
      <p>Pero la tangencia está en la parte de <b>pendiente negativa</b> del ATC, así que quedan dos ineficiencias:</p>
      <ul>
        <li><b>Capacidad ociosa</b>: la cafetería produce ${LR.Q} centenas de tazas, mientras que el ATC es más bajo, ${usd(M.ATCMIN)}, en ${g(M.QMIN)} centenas. Podría reducir su costo promedio produciendo más, así que <b>no es eficiente en la producción</b>. La diferencia, ${g(M.QMIN - LR.Q)} centenas de tazas, es la capacidad ociosa (rojo).</li>
        <li><b>Precio por encima del costo marginal</b>: ${usd(LR.P)} contra ${usd(LR.MC)}, así que <b>no es eficiente en la asignación</b>.</li>
      </ul>
      <p>Compara con el largo plazo en competencia perfecta: <i>P</i> = MC = ATC mínimo, ambos eficientes. La capacidad ociosa es el costo de la variedad: muchas cafeterías ligeramente distintas, cada una un poco demasiado pequeña.</p>`,
    cam: { target: [ST.mcomp + 0.2, 0.2, 0], az: 6, el: 5, dist: 28 }, lit: 'excess', look: { lr: 1 }, scene: 'mcomp',
    fig: "Tangencia y capacidad ociosa",
  },
  {
    kicker: '4.5', title: "Oligopolio", sub: "pocas empresas interdependientes y cárteles",
    body: `
      <p class="lede">Un <b>oligopolio</b> es un mercado de unas pocas empresas tras barreras de entrada altas, cuyas decisiones son <b>interdependientes</b>: el mejor precio o producción de cada empresa depende de lo que hagan sus rivales. Un mercado de dos es un <b>duopolio</b>.</p>
      <p>Los fabricantes de aviones comerciales, las compañías de telefonía móvil y los refrescos son oligopolios. Sus productos pueden ser idénticos (acero, petróleo) o diferenciados (autos).</p>
      <p>Las empresas tienen un incentivo para <b>coludirse</b>: acordar restringir la producción y subir el precio, actuando juntas como un solo monopolio. Un acuerdo formal es un <b>cártel</b>; la OPEP, que fija cuotas de producción de petróleo a sus miembros, es el más conocido. En Estados Unidos, la colusión en precios o producción es ilegal según la ley antimonopolio.</p>
      <p>En el duopolio hipotético, dos empresas venden petróleo con MC = ATC = ${usd(M.OL.c)}. Como cártel actúan como un monopolio: MR = MC en ${M.CARTEL.Q} mil barriles, ${M.OL.collude} cada una, a ${usd(M.CARTEL.P)}. Pero cada empresa gana si produce más en silencio. Si A produce ${M.OL.cheat}, el precio baja a ${usd(OS[1].P)}; si ambas lo hacen, a ${usd(OS[2].P)}.</p>
      <p>Por eso los cárteles tienden a romperse, y los resultados del oligopolio quedan entre el monopolio y la competencia (azul): <b>precios más altos y producción menor que en competencia perfecta</b> (${usd(M.COMP.P)} y ${M.COMP.Q} aquí), pero a menudo precios menores que los que cobraría un monopolio. Las páginas siguientes explican la ruptura con la teoría de juegos.</p>`,
    cam: { target: [ST.olig + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'opoint', look: {}, scene: 'olig',
    fig: "Entre el monopolio y la competencia",
  },
  {
    kicker: '4.5', title: "Juegos", sub: "matrices de pagos, estrategias dominantes y equilibrio de Nash",
    body: `
      <p class="lede">Un <b>juego</b> es una situación en la que el pago de cada jugador depende tanto de su propia elección como de las elecciones de los demás. Los oligopolistas son jugadores de un juego.</p>
      <p>Una <b>estrategia</b> es un plan de acción completo. La <b>forma normal</b> de un juego es una <b>matriz de pagos</b>: una fila por cada estrategia de un jugador, una columna por cada estrategia del otro, y en cada celda los pagos de ambos, primero el del jugador de la fila. La del duopolio, en miles de dólares de ganancia al día, con los precios de la última página:</p>
      ${gameTable}
      <p>Para resolverla, toma un jugador a la vez y mantén fija la elección del otro. Si B colude, A gana ${P[0][0][0]} coludiendo o ${P[1][0][0]} haciendo trampa: haz trampa. Si B hace trampa, A gana ${P[0][1][0]} o ${P[1][1][0]}: haz trampa otra vez. Hacer trampa es mejor para A <i>haga lo que haga B</i>: una <b>estrategia dominante</b>. El juego es simétrico, así que hacer trampa también es la estrategia dominante de B. La figura marca cada mejor respuesta con una ficha: roja para A, azul para B.</p>
      <p>Un <b>equilibrio de Nash</b> es un conjunto de elecciones en el que ningún jugador puede mejorar su pago cambiando solo su propia elección, dadas las de los demás. Se encuentra marcando todas las mejores respuestas: una celda donde están marcados los pagos de ambos jugadores es un equilibrio de Nash. Aquí es (trampa, trampa), ${pay(1, 1)}. Cuando ambos jugadores tienen una estrategia dominante, jugarlas es el equilibrio de Nash; pero un juego puede tener un equilibrio de Nash aunque un jugador no tenga estrategia dominante.</p>
      <p>El examen AP usa solo juegos de dos jugadores con dos estrategias cada uno, elegidas al mismo tiempo.</p>`,
    cam: { target: [ST.game + 0.3, 0.1, 0], az: -3, el: 4, dist: 30 }, lit: 'gbest', look: {}, scene: 'game',
    fig: "Una matriz de pagos",
  },
  {
    kicker: '4.5', title: "El dilema del prisionero", sub: "por qué se rompen los cárteles",
    body: `
      <p class="lede">En un <b>dilema del prisionero</b>, la estrategia dominante de cada jugador lleva a un resultado peor para ambos que si hubieran cooperado.</p>
      <p>El nombre viene de dos sospechosos interrogados por separado. A cada uno se le ofrece una condena más ligera por confesar; haga lo que haga el otro, confesar es mejor; así que ambos confiesan, y ambos cumplen más tiempo que si los dos hubieran callado.</p>
      <p>El duopolio es el mismo juego. Si ambas coluden, cada una gana ${P[0][0][0]}. Pero hacer trampa es dominante, así que ambas hacen trampa y cada una gana ${P[1][1][0]}. Cada jugador hace lo mejor que puede dado el otro, y ambos terminan peor: el equilibrio de Nash (elevado en la figura) no es el resultado cooperativo.</p>
      <p>¿Por qué no pueden simplemente ponerse de acuerdo? Porque en (colusión, colusión) cada una tiene un incentivo para romper el trato: hacer trampa sola gana ${P[1][0][0]}, más que ${P[0][0][0]}. Una promesa de coludirse no es creíble cuando romperla conviene, y un acuerdo de cártel no se puede hacer cumplir ante un tribunal. Por eso los oligopolistas tienen dificultad para lograr el resultado del monopolio, y por eso los precios en el oligopolio suelen estar por debajo del precio de monopolio, aunque por encima del competitivo.</p>
      <p>La misma lógica aparece fuera de los mercados: una guerra publicitaria en la que ambas empresas se anuncian y ninguna gana clientes, una carrera armamentista o la sobrepesca de un lago compartido.</p>`,
    cam: { target: [ST.game + 0.3, 0.1, 0], az: 6, el: 6, dist: 29 }, lit: 'gnash', look: { nash: 1 }, scene: 'game',
    fig: "Ambas hacen trampa, ambas pierden",
  },
  {
    kicker: '4.5', title: "Cambiar los incentivos", sub: "qué tan grande debe ser un pago para cambiar una estrategia dominante",
    body: `
      <p class="lede">Una estrategia dominante cambia cuando los pagos cambian lo suficiente. El incentivo necesario es del tamaño de la brecha que debe cerrar, en <i>cada</i> columna.</p>
      <p>Supón que las empresas del duopolio pudieran multar a cualquier miembro sorprendido haciendo trampa (o que quien hace trampa espere ser castigado después). Una multa <i>x</i> reduce en <i>x</i> los pagos de cada empresa por hacer trampa y deja intactos los de coludirse. Para A:</p>
      <ul>
        <li>Si B colude, hacer trampa supera a coludirse por ${P[1][0][0]} − ${P[0][0][0]} = ${N0}. Coludirse es la mejor respuesta de A en cuanto <i>x</i> &gt; ${N0}.</li>
        <li>Si B hace trampa, hacer trampa supera a coludirse por ${P[1][1][0]} − ${P[0][1][0]} = ${N1}. Coludirse es mejor en cuanto <i>x</i> &gt; ${N1}.</li>
      </ul>
      <p>Para que coludirse sea la estrategia <b>dominante</b> de A, debe ganar en ambas columnas: la multa debe superar la brecha mayor, $${g(M.FINE.need)} mil. La figura sube la multa a $${M.FINE.max} mil y la baja de nuevo. Entre ${N1} y ${N0}, ninguna empresa tiene estrategia dominante (a cada una le va mejor haciendo lo contrario de la otra), y hay dos equilibrios de Nash. Por encima de ${N0}, coludirse es dominante para ambas, y (colusión, colusión) se convierte en el único equilibrio de Nash.</p>
      <p>En el examen, «¿cuál es la multa (o bonificación) mínima que cambiaría la estrategia dominante?» es este cálculo: halla la brecha que debe cerrar el incentivo para cada una de las elecciones del otro jugador, y toma la mayor. Una bonificación por coludirse funciona igual, sumada a los pagos de coludirse en lugar de restada.</p>`,
    cam: { target: [ST.change + 0.4, 0, 0], az: -3, el: 4, dist: 32 }, lit: 'fine', look: {}, scene: 'change',
    fig: "Una multa por hacer trampa",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const wel = s => M.welAt(M.clk(s, 'welfare'));
const mono = s => M.monoAt(M.clk(s, 'mono')).q;
const nat = s => M.natAt(M.clk(s, 'natural'));
const comp = s => M.mcAt(M.clk(s, 'mcomp'));
const fine = s => M.fineAt(M.clk(s, 'change'));
const gfacts = () => [[`A colude, B colude`, pay(0, 0)], ["A colude, B hace trampa", pay(0, 1)], ["A hace trampa, B colude", pay(1, 0)], ["A hace trampa, B hace trampa", pay(1, 1)]];
export const PLATES = {
  wcurves: { text: `El mercado del medicamento. Demanda P = ${M.D.a} − Q; el ingreso marginal cae al doble de velocidad; costo marginal MC = ${M.COST.c} + Q.`, facts: () => [['competitive', `${M.QC} at ${usd(M.PC)}`], ['monopoly', `${M.QM} at ${usd(M.PM)}`]] },
  cs: { text: "Excedente del consumidor: lo que los compradores habrían pagado por cada dosis, menos el precio que pagan. Se reduce cuando sube el precio.", facts: s => { const w = wel(s); return [['price', usd(w.P)], ["excedente del consumidor", k(w.Q * (M.D.a - w.P) / 2)]]; } },
  ps: { text: "Excedente del productor: el precio, menos el costo marginal de cada dosis. Aquí un monopolio se queda con parte del excedente del consumidor.", facts: s => { const w = wel(s); return [["excedente del productor", k((w.P - M.COST.c) * w.Q - M.COST.k * w.Q * w.Q / 2)]]; } },
  dwl: { text: "Pérdida de peso muerto: dosis que los compradores valoran por encima de su costo marginal y que el monopolio no produce. Excedente que nadie obtiene.", facts: () => [["con la producción del monopolio", k(M.DWL)], ["unidades no producidas", `${M.QC - M.QM} thousand`]] },
  wpoint: { text: "El resultado de mercado: competitivo donde P = MC (gris), el del monopolio donde MR = MC con el precio sobre la demanda (rojo).", facts: s => { const w = wel(s); return [['Q', g(w.Q)], ['P', usd(w.P)], ['MC', usd(M.mc(w.Q))]]; } },
  markets: { text: "Las cuatro estructuras de mercado, de muchas empresas tomadoras de precios a una sola.", facts: () => M.KINDS.map(K => [K.name, K.firms]) },
  firms: { text: "Las empresas de cada mercado: muchas pequeñas e idénticas, muchas con sus propias variedades, unas pocas grandes, una.", facts: () => M.KINDS.map(K => [K.name, K.firms]) },
  barriers: { text: "Barreras de entrada: costos fijos o de arranque altos, barreras legales (patentes, licencias), control exclusivo de un recurso clave. Permiten que la ganancia dure.", facts: () => M.KINDS.map(K => [K.name, K.barrier]) },
  entrant: { text: "Un posible entrante, atraído por la ganancia. Donde entra, la entrada reduce la ganancia a cero en el largo plazo.", facts: s => { const K = M.KINDS[M.specAt(M.clk(s, 'spectrum')).k]; return [['trying', K.name], ["entra", K.enters ? 'yes' : 'no']]; } },
  mrcurves: { text: `Demanda P = ${M.D.a} − Q e ingreso marginal MR = ${M.D.a} − 2Q: la misma ordenada al origen, el doble de pendiente.`, facts: () => [["MR = 0 en", `Q = ${M.QU}`], ["la demanda corta el eje Q en", `${M.D.a / M.D.b}`]] },
  revenue: { text: "Ingreso total de las unidades ya vendidas: precio × cantidad.", facts: s => { const q = Math.floor(M.mrAt(M.clk(s, 'mr')).Q + 1e-6); return [['Q', q], ['TR', k(M.tr(q))]]; } },
  gain: { text: "Lo que se gana al vender una unidad más: su precio.", facts: s => { const q = Math.floor(M.mrAt(M.clk(s, 'mr')).Q + 1e-6); return [["la nueva unidad se vende en", usd(M.step(q).gain)]]; } },
  loss: { text: "Lo que se pierde al vender una unidad más: la rebaja de precio, en cada unidad ya vendida.", facts: s => { const q = Math.floor(M.mrAt(M.clk(s, 'mr')).Q + 1e-6); return [["unidades ya vendidas", q], ['lost', usd(M.step(q).loss)]]; } },
  mrdot: { text: "Ingreso marginal: ganancia menos pérdida. Trazado a la mitad de la unidad, queda sobre la recta de MR.", facts: s => { const q = Math.floor(M.mrAt(M.clk(s, 'mr')).Q + 1e-6), st = M.step(q); return [['MR', `${st.gain} − ${st.loss} = ${st.mr}`]]; } },
  dmr: { text: "La demanda del monopolio, la de todo el mercado, y su ingreso marginal, debajo de ella.", facts: () => [['demand', `P = ${M.D.a} − Q`], ['MR', `${M.D.a} − 2Q`]] },
  costs: { text: `Costo marginal MC = ${M.COST.c} + Q corta al costo total promedio en su mínimo. Costo fijo $${M.COST.F} mil al mes.`, facts: () => [[`ATC con Q = ${M.QM}`, usd(M.ATCM)], [`MC con Q = ${M.QM}`, usd(M.MCM)]] },
  tryq: { text: "Probando una producción. MR por encima de MC: una unidad más suma ganancia. Por debajo: una menos la suma. La brecha roja se cierra en MR = MC.", facts: s => { const q = mono(s); return [['Q', g(q)], ['MR', usd(M.mr(q))], ['MC', usd(M.mc(q))]]; } },
  mpoint: { text: "La elección del monopolio: la cantidad donde MR = MC, y el precio sobre la curva de demanda justo encima.", facts: () => [['Q', `${M.QM} thousand`], ['P', usd(M.PM)], ['MC', usd(M.MCM)]] },
  profit: { text: "Ganancia: (P − ATC) × Q. Las barreras de entrada permiten que dure en el largo plazo.", facts: () => [["P − ATC", usd(M.PM - M.ATCM)], ["× Q", M.QM], ['profit', k(M.PROFIT)]] },
  edemand: { text: "La demanda es elástica por encima de su punto medio (rojo), de elasticidad unitaria en él e inelástica por debajo. MR es positivo solo en el rango elástico.", facts: s => { const Q = M.elAt(M.clk(s, 'elastic')); return [['Q', g(Q)], ['|Ed|', M.elast(Q).toFixed(2)], ['MR', usd(M.mr(Q))]]; } },
  trcurve: { text: "Ingreso total P × Q. Sube mientras la demanda es elástica y baja cuando es inelástica.", facts: () => [['highest', `${k(M.TRMAX)} con Q = ${M.QU}`]] },
  ewalk: { text: "Un punto que baja por la demanda, y el ingreso total a ese precio.", facts: s => { const Q = M.elAt(M.clk(s, 'elastic')); return [['P', usd(M.pd(Q))], ['TR', k(M.tr(Q))]]; } },
  emono: { text: "Dónde vende el monopolio: en el rango elástico, pues ahí MR = MC > 0.", facts: () => [['Q', M.QM], ['|Ed|', g(M.elast(M.QM))]] },
  ncurves: { text: `El mercado del agua: demanda P = ${M.NAT.a} − Q y su ingreso marginal.`, facts: () => [["MR = MC en", `Q = ${g(NU.Q)}`]] },
  ncosts: { text: `ATC = ${M.NAT.F}/Q + ${M.NAT.c} baja a lo largo de toda la demanda: economías de escala para una empresa en todo el mercado. MC es plano en ${usd(M.NAT.c)}.`, facts: () => [["una empresa, Q = " + g(NF.Q), usd(NF.ATC)], ["dos empresas, " + g(NF.Q / 2) + ' each', usd(M.NTWO)]] },
  nreg: { text: "El precio cobrado: sin regulación (MR = MC), el rendimiento justo (P = ATC), el precio socialmente óptimo (P = MC).", facts: s => { const n = nat(s); return [['now', M.NSTOPS[n.k].name], ['Q', g(n.Q)], ['P', usd(n.P)]]; } },
  npl: { text: "Ganancia o pérdida, (P − ATC) × Q. Con P = MC la empresa pierde dinero y necesita un subsidio para quedarse.", facts: () => M.NSTOPS.map(s => [s.name, k(s.profit).replace('$-', '−$')]) },
  pcurves: { text: "El mercado del medicamento: demanda, costo marginal y (gris) el MR que enfrenta un monopolio de precio único.", facts: () => [["precio único", `${M.QM} at ${usd(M.PM)}`]] },
  oneprice: { text: `Un precio para todos: los compradores conservan el excedente del consumidor (azul); las dosis más allá de ${M.QM} mil son una pérdida de peso muerto (gris).`, facts: () => [["excedente del consumidor", k(M.CS_M)], ["pérdida de peso muerto", k(M.DWL)]] },
  stairs: { text: "Un precio para cada bloque de compradores, lo máximo que pagarán. Cada escalón es ingreso que se queda la empresa.", facts: s => { const n = M.pdAt(M.clk(s, 'pd')).n; return [["unidades con precio", `${g(n)} thousand`]]; } },
  pdend: { text: "La discriminación perfecta de precios termina donde la demanda corta al MC: la cantidad competitiva, sin excedente del consumidor ni pérdida de peso muerto.", facts: () => [['Q', `${M.QC} thousand`], ["último precio", usd(M.PC)], ['profit', k(M.PROFIT_PD)]] },
  ccosts: { text: `Los costos de la cafetería: MC = ${M.MC4.c} + ${g(2 * M.MC4.k)}Q, y ATC, el más bajo en Q = ${g(M.QMIN)}.`, facts: () => [["ATC mínimo", usd(M.ATCMIN)], ["en Q", g(M.QMIN)]] },
  cdemand: { text: "La demanda propia de la cafetería. La entrada la desplaza a la izquierda; la salida, a la derecha; se estabiliza tocando el ATC.", facts: s => [['demand', `P = ${g(comp(s).A)} − Q`]] },
  cpoint: { text: "La producción de la cafetería (MR = MC) y su precio (sobre su demanda).", facts: s => { const f = comp(s); return [['Q', g(f.Q)], ['P', usd(f.P)], ['ATC', usd(f.ATC)]]; } },
  cprofit: { text: "Ganancia (azul) o pérdida (rojo): (P − ATC) × Q. Cualquiera de las dos pone en marcha la entrada o la salida.", facts: s => { const f = comp(s); return [['profit', `$${g(f.profit)} cientos al día`]]; } },
  excess: { text: "Capacidad ociosa: la producción de largo plazo, por debajo de la producción donde el ATC es más bajo.", facts: () => [["Q de largo plazo", g(M.LR.Q)], ["Q de ATC mínimo", g(M.QMIN)], ["capacidad ociosa", g(M.QMIN - M.LR.Q)]] },
  ocurves: { text: `Demanda de mercado del petróleo del duopolio, P = ${M.OL.a} − Q, con MC = ATC = ${usd(M.OL.c)}. MR en gris: el del cártel, que actúa como un solo monopolio.`, facts: () => [['cartel', `${M.CARTEL.Q} at ${usd(M.CARTEL.P)}`], ['competitive', `${M.COMP.Q} at ${usd(M.COMP.P)}`]] },
  orange: { text: "Dónde caen los resultados del oligopolio: precio por encima del nivel competitivo, a menudo por debajo del nivel de monopolio.", facts: () => [["precio de monopolio (cártel)", usd(M.CARTEL.P)], ["precio competitivo", usd(M.COMP.P)]] },
  opoint: { text: "El precio, fijado por la producción combinada de las dos empresas.", facts: s => OS.map(o => [o.name, `${o.Q} at ${usd(o.P)}`]) },
  oshares: { text: `La producción de cada empresa: ${M.OL.collude} si respeta el trato, ${M.OL.cheat} si hace trampa (rojo).`, facts: s => { const o = OS[M.olAt(M.clk(s, 'olig')).k]; return [['A', o.a ? 'cheats' : 'colludes'], ['B', o.b ? 'cheats' : 'colludes']]; } },
  gcells: { text: "La matriz de pagos: ganancia en miles de $ al día para cada par de elecciones, primero la de la empresa A.", facts: gfacts },
  gnash: { text: "El equilibrio de Nash: ambas hacen trampa. Ninguna puede ganar cambiando sola, y sin embargo a ambas les iría mejor coludiéndose.", facts: () => [["cada una gana", k(P[1][1][0])], ["coludirse pagaría", k(P[0][0][0])]] },
  gbest: { text: "Mejores respuestas: rojo, la mejor elección de A para cada una de B; azul, la de B para cada una de A. Hacer trampa gana siempre: una estrategia dominante.", facts: () => [["estrategia dominante de A", M.ACTS[M.bestA(0)]], ["estrategia dominante de B", M.ACTS[M.bestB(0)]]] },
  gfocus: { text: "La elección de la otra empresa, mantenida fija mientras una empresa compara sus dos pagos.", facts: () => [] },
  ccells: { text: "La misma matriz, menos una multa a los pagos de cada empresa por hacer trampa.", facts: s => { const x = fine(s); return [0, 1].flatMap(a => [0, 1].map(b => [`A ${M.ACTS[a]}, B ${M.ACTS[b]}`, M.payoff(a, b, x).map(v => g(v)).join(', ')])); } },
  cnash: { text: "La celda elevada es un equilibrio de Nash para la multa mostrada.", facts: s => [['equilibria', M.nash(fine(s)).map(([a, b]) => `(${M.ACTS[a]}, ${M.ACTS[b]})`).join(', ')]] },
  cbest: { text: "La mejor respuesta de cada empresa a cada elección de la otra, con la multa.", facts: s => { const x = fine(s); return [["A si B colude", M.ACTS[M.bestA(0, x)]], ["A si B hace trampa", M.ACTS[M.bestA(1, x)]]]; } },
  fine: { text: `La multa a quien hace trampa. Por encima de $${N1} mil, coludirse es la mejor respuesta cuando la otra hace trampa; por encima de $${N0} mil, es mejor en ambos casos: dominante.`, facts: s => [['fine', k(fine(s))], ['needed', `más de ${k(M.FINE.need)}`]] },
};
