// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Every number comes from model.js, where the hypothetical company's books are built and checked.
import * as M from './model.js';
import { ST } from './world.js';

const $ = v => (v < -0.5 ? '−' : '') + '$' + Math.round(Math.abs(v)).toLocaleString('en-US');
const $2 = v => '$' + v.toFixed(2);
const pc = (v, n = 1) => `${(v * 100).toFixed(n)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (key, { dx = 0, dy = 0.4, az = -4, el = 4, dist = 31 } = {}) => ({ target: [ST[key] + dx, dy, 0], az, el, dist });
const { Y1, Y2, Y3, BS1, BS2, CF2, HH } = M;
const N = M.NAME;
const L = (a, k) => a.find(r => r[0] === k)?.[1];

const startTable = tbl(["costo de arranque", 'kind', 'amount'], M.STARTUP.map(s => [s.what, s.kind === 'one' ? 'one-time' : "gasto inicial", $(s.v)]).concat([["<b>total</b>", '', `<b>${$(M.STARTUP_TOTAL)}</b>`]]));
const costTable = tbl(['', 'fixed', 'variable'], [
  ["<b>directos</b> (costo de los bienes vendidos)", `alquiler del taller ${$(M.RENT)} al mes`, `${M.VAR.map(([n, v]) => `${n} ${$(v)}`).join(', ')}: ${$(M.VC)} por taza`],
  ["<b>indirectos</b> (gastos operativos)", `${M.OPEX_M.map(([n, v]) => `${n} ${$(v)}`).join(', ')}: ${$(M.OPEX)} al mes`, "pocos: envío y comisiones de tarjeta, como mucho"],
]);
const isRow = (n, k, b) => [b ? `<b>${n}</b>` : n, ...[Y1, Y2].map(y => (b ? `<b>${$(y[k])}</b>` : $(y[k])))];
const isTable = tbl(['', "Año 1", "Año 2"], [
  isRow("Ingresos", 'rev', 1), isRow("Costo de los bienes vendidos", 'cogs'), isRow("Utilidad bruta", 'gp', 1),
  ...Y2.opex.map(([n], i) => [`&nbsp;&nbsp;${n}`, $(Y1.opex[i][1]), $(Y2.opex[i][1])]), ["&nbsp;&nbsp;cuotas de arranque (no recurrentes)", $(Y1.fees), $(Y2.fees)],
  isRow("Gastos operativos", 'opexT'), isRow("Utilidad operativa", 'op', 1), isRow("Gasto por intereses", 'interest'), isRow("Ingreso antes de impuestos", 'pretax', 1),
  isRow(`Impuestos (${pc(M.TAX, 0)})`, 'tax'), isRow("Utilidad neta", 'net', 1)]);
const mTable = tbl(['', "Año 1", "Año 2", 'change'], [["margen de utilidad bruta", 'gpm'], ["margen de utilidad operativa", 'opm'], ["margen de utilidad neta", 'npm']].map(([n, k]) => [n, pc(Y1[k]), pc(Y2[k]), `${((Y2[k] - Y1[k]) * 100).toFixed(1)} points`]));
const projTable = tbl(['', "Año 2 real", "Año 3 proyectado", 'basis'], [
  ["tazas vendidas", Y2.mugs.toLocaleString('en-US'), Y3.mugs.toLocaleString('en-US'), "investigación de mercado: dos nuevas tiendas mayoristas"],
  ['price', $(M.PRICE), $(M.PRICE3), "estrategia de precios"], ['revenue', $(Y2.rev), $(Y3.rev), ''],
  ["costo de los bienes vendidos", $(Y2.cogs), $(Y3.cogs), `cotizaciones de proveedores: ${$(Y3.vc)} por taza; alquiler sin cambios`],
  ["gastos operativos", $(Y2.opexT), $(Y3.opexT), "sueldos, marketing e I+D planeados"],
  ['interest', $(Y2.interest), $(Y3.interest), "un saldo de préstamo menor"], ["utilidad neta", $(Y2.net), $(Y3.net), `impuestos al ${pc(M.TAX, 0)}`]]);
const budgetTable = tbl(["presupuesto mensual", 'amount'], [["<b>pago neto esperado</b>", `<b>${$(M.NETPAY)}</b>`], ...M.BUDGET.map(([n, v]) => [n, $(v)])]);
const bsRows = (h, k) => [`<b>${h}</b>`, `<b>${$(BS1[k])}</b>`, `<b>${$(BS2[k])}</b>`];
const line = (a, b) => a.map(([n, v], i) => [`&nbsp;&nbsp;${n}`, $(v), $(b[i][1])]);
const bsTable = tbl(['', "fin del Año 1", "fin del Año 2"], [
  bsRows("Activos corrientes", 'CA'), ...line(BS1.ca, BS2.ca), bsRows("Activos a largo plazo", 'LA'), ...line(BS1.la, BS2.la), bsRows("Activos intangibles", 'IA'), ...line(BS1.ia, BS2.ia),
  bsRows("Total de activos", 'A'),
  bsRows("Pasivos corrientes", 'CL'), ...line(BS1.cl, BS2.cl), bsRows("Pasivos a largo plazo", 'LL'), ...line(BS1.ll, BS2.ll), bsRows("Total de pasivos", 'L'),
  bsRows("Patrimonio de los dueños", 'EQ'), ...line(BS1.eq, BS2.eq), ["<b>Pasivos + patrimonio de los dueños</b>", `<b>${$(BS1.L + BS1.EQ)}</b>`, `<b>${$(BS2.L + BS2.EQ)}</b>`]]);
const nwTable = tbl(['assets', '', 'liabilities', ''], Array.from({ length: Math.max(M.HH_A.length, M.HH_L.length) }, (_, i) => [M.HH_A[i]?.[0] ?? '', M.HH_A[i] ? $(M.HH_A[i][1]) : '', M.HH_L[i]?.[0] ?? '', M.HH_L[i] ? $(M.HH_L[i][1]) : ''])
  .concat([["<b>total</b>", `<b>${$(HH.A)}</b>`, "<b>total</b>", `<b>${$(HH.L)}</b>`]]));
const cfTable = tbl(["Año 2", "efectivo que entra (+) o sale (−)"], [["<b>efectivo al inicio del año</b>", `<b>${$(M.CASH1)}</b>`], ...M.CFS.map(([n, v]) => [n, (v > 0 ? '+' : '') + $(v)]),
  ["<b>flujo de efectivo neto</b>", `<b>${$(CF2.net)}</b>`], ["<b>efectivo al final del año</b>", `<b>${$(M.CASH2)}</b>`]]);
const bridgeTable = tbl(["de la utilidad neta al cambio en el efectivo", "Año 2"], M.BRIDGE.map(([n, v], i) => [n, (v > 0 && i ? '+' : '') + $(v)]).concat([["<b>cambio en el efectivo</b>", `<b>${$(CF2.net)}</b>`]]));
const S = M.SHARE, Bd = M.BOND;

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Finanzas y contabilidad empresarial", sub: "costos, capital y los tres estados financieros",
    body: `
      <p class="lede">Todo negocio funciona con números que anota. Tres estados financieros dicen si gana dinero, cuánto vale y si puede pagar sus cuentas.</p>
      <p>Este capítulo sigue a un negocio hipotético desde su primer dólar: <b>${N}</b>, un estudio de dos personas que hace tazas artesanales y las vende a ${$(M.PRICE)} cada una. Sumamos lo que costó abrirlo, cómo lo pagó la fundadora y lo que ganó, tuvo, debió y gastó en sus dos primeros años.</p>
      <p>La figura muestra sus tres estados financieros del Año 2, avanzando uno a la vez:</p>
      <ul>
        <li>el <b>estado de resultados</b>, los ingresos menos los costos durante un período: ${N} obtuvo una utilidad neta de ${$(Y2.net)};</li>
        <li>el <b>balance general</b>, una instantánea de lo que posee frente a lo que debe: activos de ${$(BS2.A)}, iguales a pasivos de ${$(BS2.L)} más patrimonio de los dueños de ${$(BS2.EQ)};</li>
        <li>el <b>estado de flujo de efectivo</b>, el dinero que entra y sale durante el período: su efectivo bajó ${$(-CF2.net)} en el año en que obtuvo esa utilidad.</li>
      </ul>
      <p>Esa última línea es la advertencia del capítulo: utilidad y efectivo no son lo mismo. En el camino aparecen los costos de iniciar y operar un negocio, el punto de equilibrio, de dónde sale el capital financiero y qué ganan los prestamistas e inversionistas, los márgenes de utilidad, los presupuestos y el patrimonio neto de los hogares, y por qué importan los libros honestos.</p>
      <p>Esta es la Unidad 3, Parte 2, de AP Business with Personal Finance. La Unidad 3 en conjunto vale entre el 25 y el 35% de la sección de opción múltiple, y la pregunta de respuesta abierta Business Decision del examen te pide aplicar criterios financieros tomados de estos estados.</p>`,
    cam: cam('cover', { dy: 0.2, dist: 64, el: 6 }), lit: 'is', look: {}, scene: 'cover',
    fig: "Tres estados financieros, un negocio",
  },
  {
    kicker: '3.3', title: "Por qué las empresas llevan el control del dinero", sub: "transacciones y la ecuación contable",
    body: `
      <p class="lede">Las empresas compran recursos, reciben pagos de los clientes, reparten utilidades a los dueños, ahorran y piden prestado. Cada una de estas <b>transacciones financieras</b> cambia lo que la empresa posee, lo que debe o lo que vale para sus dueños.</p>
      <ul>
        <li><b>Activos</b>: todo lo de valor que posee la empresa, desde el efectivo hasta un horno de cerámica.</li>
        <li><b>Pasivos</b>: lo que debe a otros, como un préstamo o una factura sin pagar.</li>
        <li><b>Patrimonio de los dueños</b>: el valor de la empresa para sus dueños, lo que quedaría si se vendieran todos los activos y se pagaran todas las deudas.</li>
      </ul>
      <p>Los tres están unidos: <b>activos = pasivos + patrimonio de los dueños</b>. La figura registra las primeras transacciones de ${N}. Las acciones vendidas a la fundadora y a un inversionista suben a la vez el efectivo y el patrimonio; un préstamo sube el efectivo y los pasivos; comprar equipo al contado cambia un activo por otro; la arcilla comprada a crédito suma inventario y una deuda con el proveedor; un mes con utilidades suma efectivo y patrimonio. Tras cada una, los dos lados quedan al mismo nivel, hasta terminar en ${$(M.LEDGER.at(-1)[0])} = ${$(M.LEDGER.at(-1)[1])} + ${$(M.LEDGER.at(-1)[2])}.</p>
      <p>Las empresas registran <b>todas</b> sus transacciones y las resumen en informes y estados financieros. Estos sirven para vigilar la salud financiera del negocio, orientar decisiones, dar información exacta a accionistas, inversionistas y prestamistas, y cumplir las leyes y normas de información. Los <b>principios de contabilidad generalmente aceptados (GAAP)</b> exigen a las corporaciones que venden acciones al público divulgar de forma uniforme toda la información financiera, positiva y negativa, de cada período de reporte: normalmente cada trimestre (tres meses) o cada año.</p>
      <p>Los consumidores también hacen transacciones (reciben ingresos, compran, ahorran, piden prestado) que cambian sus propios activos, pasivos y <b>patrimonio neto</b>. Nadie les exige registrarlas, pero un sistema ordenado, como un <b>presupuesto</b>, les ayuda a vigilar sus finanzas y a tomar decisiones acordes con sus metas.</p>`,
    cam: cam('ledger', { dx: -0.6, dy: 0.8, dist: 44 }), lit: 'equals', look: {}, scene: 'ledger',
    fig: "Activos = pasivos + patrimonio de los dueños",
  },
  {
    kicker: '3.3', title: "Los departamentos de contabilidad y de finanzas", sub: "quién prepara los números y quién los usa",
    body: `
      <p class="lede">El <b>departamento de contabilidad</b> identifica y registra cada transacción financiera de un período y prepara los estados financieros. Su trabajo atiende a dos públicos.</p>
      <ul>
        <li>Los <b>contadores gerenciales</b> dan información y análisis financiero a los gerentes y a otros grupos de interés <b>internos</b>, para planificar y decidir: cuánto cuesta producir cada artículo, qué línea es rentable, cómo se compara este mes con el presupuesto.</li>
        <li>Los <b>contadores financieros</b> dan información y análisis financiero sobre todo a los grupos de interés <b>externos</b>: accionistas, inversionistas y prestamistas, que ven los estados publicados.</li>
      </ul>
      <p>El <b>departamento de finanzas</b> analiza los datos que reúnen los contadores y recomienda estrategias para mantener o mejorar el desempeño financiero de la empresa: cómo financiar el crecimiento, cuánto efectivo conservar, qué costos recortar. La contabilidad mira atrás, a lo que pasó; las finanzas lo usan para planificar lo que viene.</p>
      <p>En un estudio de dos personas como ${N} una sola dueña hace todo esto, con un tenedor de libros o un contador externo a la hora de los impuestos. Una gran corporación tiene departamentos enteros para cada tarea.</p>
      <p>Los hogares tienen la misma necesidad en menor escala. Los consumidores pueden contratar <b>asesores financieros</b> o <b>contadores</b> que les ayuden con la planificación y las decisiones financieras y con sus impuestos.</p>`,
    cam: cam('depts', { dx: -1.8, dy: -0.4, dist: 58 }), lit: 'acct', look: {}, scene: 'depts',
    fig: "De las transacciones a los estados y a sus usuarios",
  },
  {
    kicker: '3.4', title: "Costos de arranque", sub: "lo que cuesta abrir",
    body: `
      <p class="lede">Los <b>costos de arranque</b> son los gastos únicos de lanzar un negocio o producto nuevo, más los gastos iniciales de ponerlo en marcha.</p>
      <ul>
        <li>Los <b>gastos únicos</b> incluyen honorarios legales, cuotas de constitución y licencias y, en algunos casos, la compra de equipo (rojo en la figura).</li>
        <li>Los <b>gastos iniciales</b> incluyen ocupación (alquiler), investigación y desarrollo, marketing, seguros y la producción o compra del primer inventario (azul). Todos ellos pasan a ser costos <b>continuos</b> cuando el negocio empieza a operar.</li>
      </ul>
      <p>La fundadora de ${N} anotó los suyos antes de firmar el contrato de arrendamiento:</p>
      ${startTable}
      <p>Son ${$(M.ONE_TIME)} de gastos únicos y ${$(M.INITIAL)} de gastos iniciales: ${$(M.STARTUP_TOTAL)} antes de vender la primera taza. Una parte compra cosas que el estudio conserva (el horno, la marca, la arcilla en el estante), que aparecerán en su balance general como activos; el resto se gasta y pasa a formar parte de los gastos del primer año.</p>`,
    cam: cam('startup', { dy: 0.5, dist: 50 }), lit: 'onetime', look: {}, scene: 'startup',
    fig: "Los costos de arranque, sumados",
  },
  {
    kicker: '3.4', title: "Costos recurrentes", sub: "directos o indirectos, fijos o variables",
    body: `
      <p class="lede">Una vez abierto, un negocio paga <b>costos recurrentes</b> y los clasifica de dos maneras.</p>
      <ul>
        <li>Los <b>costos directos</b> están ligados a la producción o entrega de bienes o servicios específicos. Los <b>costos indirectos</b>, también llamados <b>gastos operativos</b>, son los costos de hacer funcionar el negocio.</li>
        <li>Los <b>costos fijos</b> no cambian con el nivel de producción o servicio. Los <b>costos variables</b> suben cuando sube la producción o el servicio.</li>
      </ul>
      <p>Un negocio que fabrica bienes llama a sus costos directos el <b>costo de los bienes vendidos (COGS)</b>: materias primas, insumos de producción, sueldos y prestaciones de producción, y el costo de operar la planta de producción. El COGS puede ser fijo o variable: el alquiler de una fábrica es fijo, las materias primas son variables. Un negocio que presta servicios llama a sus costos directos el <b>costo de ventas</b>: mano de obra directa, viajes y materiales usados para prestar el servicio.</p>
      ${costTable}
      <p>Los gastos operativos (ocupación, sueldos y prestaciones de oficina y ventas, marketing y publicidad, insumos, servicios públicos, mantenimiento, seguros) suelen ser fijos. En la figura, los costos fijos de ${N} se mantienen en ${$(M.FIXED)} al mes mientras que sus costos totales suben ${$(M.VC)} con cada taza.</p>
      <p>El <b>seguro</b> protege a las empresas y a los consumidores contra pérdidas financieras por accidentes, lesiones o daños a la propiedad. Algunos seguros son obligatorios, como el <b>seguro de compensación para trabajadores</b>, que las leyes estatales exigen a la mayoría de los empleadores; gran parte es opcional. Las empresas y los consumidores difieren en cuánto riesgo están dispuestos a aceptar y cuánto pagarán por reducirlo.</p>`,
    cam: cam('costs', { dx: 0.4, dy: 0.1, dist: 54 }), lit: 'tc', look: {}, scene: 'costs',
    fig: "Costos fijos y variables",
  },
  {
    kicker: '3.5', title: "Alcanzar el equilibrio", sub: "y por qué un negocio nuevo busca capital",
    body: `
      <p class="lede">Muchos emprendedores financian primero el arranque con <b>bootstrapping</b> (sus propios ahorros), préstamos bancarios personales o crédito personal. Que alcance depende de dos números: los costos de arranque y cuánto tardará en alcanzar el <b>punto de equilibrio</b>.</p>
      <p>Un negocio alcanza el equilibrio cuando vende justo lo suficiente en un período para cubrir todos sus costos de ese período. Cada taza se vende a ${$(M.PRICE)} y cuesta ${$(M.VC)} en costos variables, así que aporta ${$(M.CM)} a los costos fijos de ${$(M.FIXED)} al mes:</p>
      <p class="eq">cantidad de equilibrio = costos fijos ÷ (precio − costo variable por unidad) = ${$(M.FIXED)} ÷ ${$(M.CM)} = <b>${M.BE} tazas al mes</b></p>
      <p>Por debajo de ${M.BE} tazas el estudio pierde dinero (rojo en la figura); por encima, cada taza adicional suma ${$(M.CM)} de utilidad (azul).</p>
      <p>Un emprendedor compara los fondos personales con las necesidades iniciales del negocio y busca <b>capital financiero externo</b> (efectivo de otros) si no puede pagar los costos de arranque y los costos de operación el tiempo suficiente para llegar al equilibrio. La fundadora de ${N} tenía ${$(M.OWNER)} de ahorros frente a ${$(M.STARTUP_TOTAL)} de costos de arranque: le faltaban ${$(M.SHORT)} antes de operar un solo mes.</p>
      <p>Las empresas <b>consolidadas</b> también buscan capital: para desarrollar productos nuevos, reponer activos fijos y aumentar el volumen de ventas y los ingresos. Tanto las empresas nuevas como las consolidadas piden prestado para manejar el <b>flujo de efectivo</b>, porque los ingresos pueden llegar de forma irregular mientras que los gastos siempre hay que pagarlos.</p>`,
    cam: cam('breakeven', { dx: 0.4, dy: 0.1, dist: 54 }), lit: 'be', look: {}, scene: 'breakeven',
    fig: "Los ingresos igualan los costos totales",
  },
  {
    kicker: '3.5', title: "Préstamos y capital propio", sub: "de dónde sale el capital financiero",
    body: `
      <p class="lede">La mayor parte del capital financiero es un <b>préstamo</b> o <b>financiamiento mediante capital</b>.</p>
      <ul>
        <li>Un <b>préstamo comercial</b>, como un préstamo personal, debe pagarse con intereses. El interés es un gasto del negocio, y una tasa más alta o un préstamo mayor encarece el costo de endeudarse.</li>
        <li>El <b>financiamiento mediante capital</b> consiste en emitir (vender) <b>acciones</b> de propiedad. El negocio cede parte del control de las decisiones y una porción de las utilidades futuras a los inversionistas, que se vuelven copropietarios.</li>
      </ul>
      <p>Quién puede aportar cada tipo depende de la antigüedad del negocio:</p>
      <ul>
        <li>Las <b>empresas nuevas</b>, normalmente con menos de dos años, suelen pedir prestado a amigos y familiares de los dueños, o vender acciones a amigos, familiares o inversionistas externos.</li>
        <li>Las <b>empresas consolidadas</b>, normalmente con al menos dos años, con ingresos comprobados y capacidad de pago, pueden obtener préstamos de bancos comerciales.</li>
        <li>Las <b>corporaciones</b> pueden emitir <b>bonos</b> o <b>acciones</b>. Un bono es un préstamo de un inversionista a la empresa. Una acción es una parte de la propiedad, que puede venderse de forma privada o pública.</li>
      </ul>
      <p>${N} necesitaba ${$(M.NEED)}: ${$(M.STARTUP_TOTAL)} de costos de arranque y una reserva de efectivo de ${$(M.RESERVE)} para sostenerse hasta que las ventas pasaran el punto de equilibrio. La fundadora aportó sus ${$(M.OWNER)} de ahorros a cambio de acciones; un inversionista ángel pagó ${$(M.INVESTOR)} por el ${pc(M.STAKE, 0)} de las acciones; y la tía de la fundadora prestó ${$(M.LOAN)} al ${pc(M.RATE, 0)} anual, de los cuales ${$(M.REPAY)} se devolverían al final de cada año. Un banco aún no era opción: el estudio no tenía historial de ingresos.</p>`,
    cam: cam('capital', { dy: 0.4, dist: 50 }), lit: 'investor', look: {}, scene: 'capital',
    fig: "Lo que necesita el arranque y quién lo pagó",
  },
  {
    kicker: '3.5', title: "Lo que obtienen prestamistas e inversionistas", sub: "ingresos, ganancias de capital, tasa de rendimiento y riesgo",
    body: `
      <p class="lede">A cambio de su capital, los prestamistas y los inversionistas reciben <b>activos financieros</b>: préstamos (incluidos los bonos) o acciones. Estos pueden revenderse a otros en un <b>mercado secundario</b>.</p>
      <ul>
        <li>Los <b>prestamistas</b> ganan intereses. Un bono paga intereses a quien lo tenga; un consumidor que compra un bono corporativo en el mercado secundario se convierte en prestamista de la empresa.</li>
        <li>Los <b>inversionistas</b> pueden recibir <b>dividendos</b>, su parte de las utilidades, aunque algunas corporaciones reinvierten sus ganancias en lugar de pagar dividendos. Un consumidor que compra una acción en el mercado secundario se convierte en accionista.</li>
        <li>Vender un activo por más de lo que se pagó produce una <b>ganancia de capital</b>. Los precios de los bonos y las acciones se mueven con el desempeño del negocio, la demanda de los inversionistas y las fuerzas PESTEL.</li>
      </ul>
      <p class="eq">tasa de rendimiento anual = (ingresos + ganancia de capital) ÷ precio pagado</p>
      <p>Una acción comprada a ${$2(S.buy)} paga un dividendo de ${$2(S.div)} y se vende un año después a ${$2(S.sell)} (la figura, hipotética): (${$2(S.div)} + ${$2(S.gain)}) ÷ ${$2(S.buy)} = <b>${pc(S.ret)}</b>. Un bono de ${$(Bd.face)} que paga ${pc(Bd.coupon, 0)} de interés, comprado a ${$(Bd.buy)} y vendido a ${$(Bd.sell)}: (${$(Bd.int)} + ${$(Bd.gain)}) ÷ ${$(Bd.buy)} = <b>${pc(Bd.ret)}</b>. Una acción comprada a ${$2(M.SHARE_LOSS.buy)} que no paga nada y cae a ${$2(M.SHARE_LOSS.sell)} rinde <b>${pc(M.SHARE_LOSS.ret)}</b>.</p>
      <p>Ambos corren el riesgo de pérdida si al negocio le va mal. Los prestamistas pierden si no puede pagar los intereses o devolver el préstamo; los inversionistas pierden dividendos y valor de las acciones cuando bajan las utilidades, y pueden perder toda su inversión si cierra. Las personas difieren en su <b>tolerancia al riesgo</b>: unas financian ideas riesgosas y sin probar, otras son cautelosas. Todos esperan una <b>tasa de rendimiento más alta por un activo más riesgoso</b>, por eso el capital en una empresa nueva debe prometer mucho más que un préstamo a una empresa consolidada.</p>`,
    cam: cam('returns', { dx: -2.2, dy: 0.2, dist: 70 }), lit: 'rets', look: {}, scene: 'returns',
    fig: "El rendimiento de un año de una acción",
  },
  {
    kicker: '3.5', title: "La presentación", sub: "convencer a prestamistas e inversionistas",
    body: `
      <p class="lede">Los prestamistas e inversionistas suelen pedir un <b>plan de negocios</b> antes de financiar: la propuesta de valor, la investigación de mercado, la estrategia de marketing y las proyecciones financieras que justifican una solicitud, una tasa de rendimiento y un nivel de riesgo concretos. Luego el dueño lo condensa en una <b>presentación</b> pulida.</p>
      <p>Una solicitud tiene más probabilidades de éxito cuando el negocio muestra pruebas de <b>ajuste producto-mercado</b> (los clientes quieren lo que hace) y una base para sus proyecciones. Quienes financian prefieren menor riesgo y mayores rendimientos proyectados. También valoran las cualificaciones del equipo directivo y si la propuesta de valor y la misión del negocio encajan con sus propios objetivos.</p>
      <p>Para una empresa <b>consolidada</b>, los prestamistas e inversionistas se apoyan en sus informes y proyecciones financieras, junto con datos externos de la industria, para estimar una <b>valoración económica</b>: cuánto vale el negocio, y por tanto una parte de él, y si puede devolver un préstamo.</p>
      <p>El inversionista de ${N} pagó ${$(M.INVESTOR)} por el ${pc(M.STAKE, 0)} de las acciones. Ese precio valora todo el estudio, después de la inversión, en ${$(M.INVESTOR)} ÷ ${pc(M.STAKE, 0)} = <b>${$(M.POST)}</b>, mucho más que los ${$(M.STOCK)} pagados por las acciones. La diferencia es lo que el inversionista creyó que valdrían la habilidad de la fundadora, sus diseños y sus primeros clientes.</p>`,
    cam: cam('pitch', { dx: -1.8, dist: 64 }), lit: 'stake', look: {}, scene: 'pitch',
    fig: "El plan y lo que implica la participación",
  },
  {
    kicker: '3.6', title: "El estado de resultados", sub: "ingresos, costos y la última línea",
    body: `
      <p class="lede">Un <b>estado de resultados</b>, o <b>estado de pérdidas y ganancias</b>, compara los ingresos totales de un negocio con sus costos totales durante un período para hallar su utilidad o pérdida neta. Suele mostrar varios períodos lado a lado para compararlos.</p>
      ${isTable}
      <ul>
        <li><b>Ingresos</b>: lo que entra por las actividades centrales del negocio, sus ventas de bienes y servicios.</li>
        <li><b>Utilidad bruta</b> = ingresos − costo de los bienes vendidos: la utilidad después de solo los costos directos de producción.</li>
        <li>Los <b>gastos operativos</b> son los costos indirectos, agrupados en gastos de venta (publicidad, sueldos de vendedores) y gastos generales y administrativos (sueldos de oficina, alquiler de la oficina, seguros). También se incluye la investigación y el desarrollo.</li>
        <li><b>Utilidad operativa</b> = utilidad bruta − gastos operativos: el ingreso antes de intereses e impuestos.</li>
        <li>El <b>gasto por intereses</b> es el costo de endeudarse, mediante préstamos o bonos. <b>Ingreso antes de impuestos</b> = utilidad operativa − gasto por intereses.</li>
        <li>Si el ingreso antes de impuestos es positivo, el negocio debe pagar <b>impuestos</b> sobre él (aquí se supone un ${pc(M.TAX, 0)}).</li>
        <li><b>Utilidad neta</b> (ingreso después de impuestos) = ingreso antes de impuestos − impuestos: la <b>última línea</b> del estado, lo que ganaron los dueños en el período.</li>
      </ul>
      <p>El estado también señala los intereses, los impuestos y los gastos <b>no recurrentes</b>, como los ${$(M.FEES)} de cuotas de arranque de ${N} en el Año 1, que no volverán.</p>`,
    cam: cam('income', { dx: 0.6, dy: 0.3, dist: 52 }), lit: 'net', look: {}, scene: 'income',
    fig: "De los ingresos a la última línea",
  },
  {
    kicker: '3.6', title: "Márgenes de utilidad", sub: "juzgar el desempeño a partir del estado de resultados",
    body: `
      <p class="lede">Gerentes, dueños, prestamistas e inversionistas usan el estado de resultados para seguir las tendencias de ingresos y costos, juzgar la rentabilidad y decidir cómo mejorarla. Tres márgenes ponen cada tipo de utilidad sobre los ingresos.</p>
      <ul>
        <li><b>Margen de utilidad bruta</b> = utilidad bruta ÷ ingresos: qué tan bien el negocio fija precios y maneja sus costos directos.</li>
        <li><b>Margen de utilidad operativa</b> = utilidad operativa ÷ ingresos: qué tan bien comercializa y vende, lleva su administración y controla los gastos operativos.</li>
        <li><b>Margen de utilidad neta</b> = utilidad neta ÷ ingresos: la rentabilidad global, la parte de los ingresos que llega a los dueños como ganancia.</li>
      </ul>
      ${mTable}
      <p>El margen bruto del Año 2 subió aunque la arcilla costó ${$(Y2.vc - Y1.vc)} más por taza, porque el alquiler fijo del taller se repartió entre más tazas. El margen neto subió de ${pc(Y1.npm)} a ${pc(Y2.npm)}, ayudado por el fin de las cuotas únicas de arranque. Los márgenes se <b>comparan</b> con las proyecciones, el desempeño pasado y los competidores para juzgar si el negocio cumple las expectativas.</p>
      <p>Cualquier cambio puede medirse con el <b>cambio porcentual</b>:</p>
      <p class="eq">cambio porcentual = (valor actual − valor inicial) ÷ valor inicial × 100</p>
      <p>Los ingresos de ${N} subieron (${$(Y2.rev)} − ${$(Y1.rev)}) ÷ ${$(Y1.rev)} × 100 = <b>${M.CHG.rev.toFixed(1)}%</b>; su utilidad neta subió ${M.CHG.net.toFixed(0)}%, de ${$(Y1.net)} a ${$(Y2.net)}.</p>`,
    cam: cam('margins', { dx: -0.4, dy: 0.2, dist: 46 }), lit: 'my2', look: {}, scene: 'margins',
    fig: "Tres márgenes, dos años",
  },
  {
    kicker: '3.6', title: "Presupuestos y proyecciones", sub: "planificar ingresos y gastos",
    body: `
      <p class="lede">Las empresas y los consumidores enfrentan incertidumbre financiera: los ingresos y los gastos cambian con las necesidades y deseos, la competencia y las fuerzas PESTEL. Planificar ayuda a ambos a alcanzar sus metas.</p>
      <p>Las empresas elaboran <b>estados de resultados proyectados</b> y <b>presupuestos</b>: estimaciones de cada gasto y de los ingresos de un período, dada la producción y las ventas planeadas. Ayudan al negocio a planificar los costos esperados, detectar cuándo necesitará financiamiento y conservar suficiente efectivo para cumplir sus obligaciones. Para elaborar uno:</p>
      <ul>
        <li>los <b>ingresos</b> se estiman a partir de los precios planeados y de la investigación de mercado sobre la demanda de los clientes y las tendencias del sector;</li>
        <li>el <b>COGS y los gastos operativos</b>, a partir de los procesos de producción planeados, el costo de los insumos de la cadena de suministro y otros costos previstos: ocupación, marketing, sueldos de oficina y ventas, investigación y desarrollo planeados;</li>
        <li>los <b>impuestos</b> se estiman sobre el ingreso proyectado antes de impuestos.</li>
      </ul>
      ${projTable}
      <p>Un <b>presupuesto del consumidor</b> expone el <b>pago neto</b> esperado (el ingreso después de impuestos y otras deducciones) de un mes o un año, y cada ahorro y gasto planeado, incluidos los pagos de deudas. Muestra los patrones de gasto y si el hogar está cumpliendo sus metas: manejar la deuda, ahorrar para gastos futuros, donar a causas que apoya. Uno hipotético:</p>
      ${budgetTable}`,
    cam: cam('plan', { dx: -0.2, dy: 0.2, dist: 47 }), lit: 'proj', look: {}, scene: 'plan',
    fig: "Año 2 real, Año 3 proyectado",
  },
  {
    kicker: '3.7', title: "El balance general", sub: "lo que un negocio posee, debe y vale",
    body: `
      <p class="lede">Un <b>balance general</b> compara los activos de un negocio con sus pasivos y el patrimonio de los dueños en un momento específico. Según la <b>ecuación del balance</b> (la ecuación contable fundamental), activos = pasivos + patrimonio de los dueños.</p>
      <p>Los <b>activos</b> se agrupan por <b>liquidez</b>, es decir, qué tan fácil es convertir cada uno en efectivo:</p>
      <ul>
        <li>los <b>activos corrientes</b> (efectivo, inversiones a corto plazo, <b>cuentas por cobrar</b> (dinero que los clientes deben), inventario) son muy líquidos y financian las operaciones diarias;</li>
        <li>los <b>activos a largo plazo</b> (activos fijos como equipo y plantas, e inversiones a largo plazo) son menos líquidos;</li>
        <li>los <b>activos intangibles</b> (patentes, marcas, marcas registradas) no son físicos pero tienen valor porque representan ingresos potenciales.</li>
      </ul>
      <p>Los <b>pasivos</b> se agrupan según cuándo vencen. Los <b>pasivos corrientes</b> deben pagarse en un año: las <b>cuentas por pagar</b> (dinero que se debe a los proveedores), la deuda a corto plazo, los pagos de este año de la deuda a largo plazo y los gastos operativos devengados (sin pagar). Los <b>pasivos a largo plazo</b> (hipotecas, préstamos bancarios, bonos a largo plazo) vencen después de un año.</p>
      <p>El <b>patrimonio de los dueños</b>, el valor neto del negocio, es activos menos pasivos: normalmente el capital en acciones más las <b>utilidades retenidas</b>, las ganancias que se conservan en lugar de repartirse como dividendos. Las utilidades retenidas de ${N} crecieron por la utilidad neta de ${$(Y2.net)} del Año 2 menos su dividendo de ${$(Y2.div)}.</p>
      ${bsTable}`,
    cam: cam('balance', { dy: 0.6, dist: 50 }), lit: 'bsequal', look: {}, scene: 'balance',
    fig: "Activos = pasivos + patrimonio de los dueños",
  },
  {
    kicker: '3.7', title: "Cómo leer un balance general", sub: "patrimonio neto, capital de trabajo y deuda",
    body: `
      <p class="lede">Los gerentes y dueños dentro del negocio, y los prestamistas e inversionistas fuera de él, leen el balance general para juzgar su condición financiera en un momento dado, como el cierre de un año o trimestre. Compararlo con la misma fecha de años anteriores muestra la tendencia.</p>
      <p>Un balance general muestra:</p>
      <ul>
        <li>si el negocio tiene un <b>patrimonio neto positivo</b> (patrimonio de los dueños mayor que cero): el de ${N} subió de ${$(BS1.EQ)} a ${$(BS2.EQ)};</li>
        <li>si tiene suficiente <b>capital de trabajo</b> para financiar las operaciones diarias, es decir, si los activos corrientes igualan o superan los pasivos corrientes: el de ${N} fue ${$(BS1.CA)} − ${$(BS1.CL)} = ${$(BS1.WC)} al cierre del Año 1 y ${$(BS2.WC)} al cierre del Año 2;</li>
        <li>si su <b>deuda</b> está en línea con la de negocios similares: sus pasivos eran ${$(BS2.L)}, unos ${BS2.DE.toFixed(2)} dólares por cada dólar de patrimonio de los dueños.</li>
      </ul>
      <p>El tercer caso de la figura es un estudio rival hipotético con ${$(M.DISTRESS.CA)} de activos corrientes frente a ${$(M.DISTRESS.CL)} de pasivos corrientes: un capital de trabajo de ${$(M.DISTRESS.WC)}. No puede pagar las cuentas que vencen este año con lo que puede convertir en efectivo este año.</p>
      <p>Cuando un negocio no logra reunir suficientes activos corrientes para financiar sus operaciones, sus dueños pueden cerrarlo o acogerse a la <b>quiebra</b>: un proceso legal mediante el cual un negocio puede liquidar activos, eliminar o pagar deudas, y cerrar o reorganizarse bajo supervisión legal. (En Estados Unidos, el Capítulo 7 del Código de Quiebras cubre la liquidación y el Capítulo 11 la reorganización.)</p>`,
    cam: cam('wc', { dy: 0.6, dist: 42 }), lit: 'cl', look: {}, scene: 'wc',
    fig: "Capital de trabajo",
  },
  {
    kicker: '3.7', title: "Patrimonio neto personal", sub: "un balance general para un hogar",
    body: `
      <p class="lede">Un hogar también tiene un balance general. El <b>patrimonio neto personal</b> suma todos los activos del hogar (ahorros e inversiones, propiedades, pertenencias personales) y resta todos sus pasivos. Suele calcularse para un hogar, que puede incluir a más de una persona.</p>
      ${nwTable}
      <p>El patrimonio neto de este hogar hipotético es ${$(HH.A)} − ${$(HH.L)} = <b>${$(HH.NW)}</b>. Pagar el saldo de ${$(L(M.HH_L, "saldo de tarjeta de crédito"))} de la tarjeta de crédito con ahorros no lo cambiaría (el efectivo y la deuda bajan en la misma cantidad); ahorrar más de cada sueldo, o que suba el valor de la cuenta de jubilación, sí lo cambiaría.</p>
      <p>El patrimonio neto importa sobre todo en dos momentos:</p>
      <ul>
        <li><b>Pedir prestado</b>: los prestamistas pueden pedir el patrimonio neto de un hogar como parte de una solicitud de préstamo, como señal de que podría pagar.</li>
        <li><b>Jubilarse</b>: los consumidores y los planificadores financieros usan el patrimonio neto para juzgar si alguien ha ahorrado lo suficiente para dejar de trabajar.</li>
      </ul>`,
    cam: cam('networth', { dy: 0.5, dist: 48 }), lit: 'nw', look: {}, scene: 'networth',
    fig: "Activos menos pasivos",
  },
  {
    kicker: '3.8', title: "El estado de flujo de efectivo", sub: "efectivo que entra, efectivo que sale, durante un período",
    body: `
      <p class="lede">Un <b>estado de flujo de efectivo</b> muestra cómo el efectivo que entra y sale cambió el saldo de efectivo del negocio durante un período de reporte. Las empresas vigilan de cerca su efectivo para asegurarse de poder pagar los gastos recurrentes (nómina, alquiler), devolver a los prestamistas y afrontar lo inesperado.</p>
      <ul>
        <li>Las <b>entradas de efectivo</b> aumentan el saldo: pagos de los clientes, intereses o dividendos ganados en inversiones, dinero de la venta de activos del negocio y nuevo capital financiero, como un préstamo nuevo.</li>
        <li>Las <b>salidas de efectivo</b> lo reducen: pagos a empleados y proveedores, intereses de préstamos, impuestos, compras de activos, pagos de deudas y dividendos.</li>
      </ul>
      ${cfTable}
      <p>Los estados suelen agrupar las líneas en tres: <b>operación</b> (el negocio del día a día: ${$(CF2.operating)}), <b>inversión</b> (compra o venta de activos a largo plazo: ${$(CF2.investing)}) y <b>financiamiento</b> (préstamos, acciones y dividendos: ${$(CF2.financing)}). El flujo de efectivo neto une los dos balances generales: ${$(M.CASH1)} + (${$(CF2.net)}) = ${$(M.CASH2)}, el efectivo del balance general al cierre del Año 2.</p>
      <p>El flujo de efectivo puede ser positivo o negativo en un período. El de ${N} fue negativo en el Año 2.</p>`,
    cam: cam('cash', { dx: 0.2, dy: 0.2, dist: 46 }), lit: 'cfo', look: {}, scene: 'cash',
    fig: "El efectivo del Año 2, de principio a fin",
  },
  {
    kicker: '3.8', title: "Utilidad no es efectivo", sub: "cómo usan los grupos de interés el estado de flujo de efectivo",
    body: `
      <p class="lede">El estado de flujo de efectivo dice a los grupos de interés si un negocio puede cumplir sus obligaciones: pagar a sus empleados, proveedores, acreedores y accionistas. Un negocio rentable aún puede quedarse sin efectivo.</p>
      <p>${N} ganó ${$(Y2.net)} en el Año 2, pero su efectivo bajó ${$(-CF2.net)}. La figura pasa de una cifra a la otra:</p>
      ${bridgeTable}
      <p>Las ventas a crédito cuentan como ingresos antes de que llegue el efectivo; la arcilla comprada para el estante cuesta efectivo antes de ser un costo de los bienes vendidos; un horno se paga de inmediato pero no es un gasto operativo; y el principal del préstamo y los dividendos salen de la cuenta bancaria sin tocar el estado de resultados.</p>
      <p>El <b>flujo de efectivo negativo</b> puede indicar que un negocio no puede pagar sus gastos corrientes, y puede llevar al cierre o a la quiebra <b>aunque el ingreso neto sea positivo</b>. Para seguir operando, el negocio puede necesitar reunir más fondos, cobrar más rápido sus cuentas por cobrar u obtener mejores condiciones de proveedores y prestamistas. ${N} podría pedir a sus clientes mayoristas que paguen en 15 días en lugar de 30, o pedir al proveedor de arcilla más plazo para pagar.</p>`,
    cam: cam('bridge', { dx: 0.2, dy: 0.0, dist: 48 }), lit: 'bnet', look: {}, scene: 'bridge',
    fig: "De la utilidad neta al cambio en el efectivo",
  },
  {
    kicker: '3.9', title: "Ética e informes financieros", sub: "por qué tienta el fraude y qué lo detiene",
    body: `
      <p class="lede">Las prácticas financieras poco éticas incluyen el <b>mal uso de fondos</b>, la <b>evasión fiscal</b>, la <b>malversación</b> (robar dinero que se tiene a cargo), el <b>soborno</b>, la <b>falta de transparencia</b> y el <b>fraude</b>, que puede incluir falsificar estados financieros.</p>
      <p>¿Por qué alguien lo haría? El acceso a grandes sumas del efectivo de un negocio tienta a malversar, usar mal los fondos o falsificar registros para beneficio personal. Y un negocio o sus gerentes financieros pueden intentar influir en el precio de sus acciones, conseguir mejores condiciones de préstamo o evitar impuestos presentando sus finanzas a los grupos de interés y al gobierno como mejores o peores de lo que son. En la figura, ${$(M.FAKE)} de ventas inventadas elevarían la utilidad neta declarada de ${N} de ${$(Y2.net)} a ${$(M.COOKED.net)} (hipotético), hasta que una auditoría descubra clientes que no existen.</p>
      <p>Lo que fomenta la honestidad:</p>
      <ul>
        <li><b>Las leyes.</b> El mal uso de fondos, la evasión fiscal, la malversación, el soborno y el fraude son ilegales en la mayoría de los países, aunque las leyes y los castigos varían. Según la ley de EE. UU., las corporaciones que cotizan en bolsa deben someter sus registros financieros a una <b>auditoría anual de firmas contables independientes</b>. Las regulaciones de los mercados financieros buscan dar a los inversionistas información exacta y protegerlos del fraude. Tras los fraudes de Enron (quebró en 2001) y WorldCom (2002), el Congreso aprobó la Ley Sarbanes-Oxley de 2002, que obliga a los altos ejecutivos a certificar los informes financieros de sus empresas.</li>
        <li><b>Códigos profesionales.</b> Las organizaciones de contadores y gerentes financieros mantienen códigos de ética que destacan la honestidad, la integridad, la transparencia, la objetividad y la confidencialidad.</li>
        <li><b>Controles internos.</b> Las empresas establecen códigos de conducta, requisitos de auditoría y reglas para manejar el efectivo, como que dos personas cuenten el dinero y que quien registra los pagos sea distinto de quien los hace.</li>
      </ul>`,
    cam: cam('ethics', { dx: 1.2, dy: 0.2, dist: 60 }), lit: 'controls', look: {}, scene: 'ethics',
    fig: "Utilidad real y utilidad declarada",
  },
];

export const PLATES = {
  is: { text: "El estado de resultados: ingresos menos costos durante un período, hasta la utilidad neta.", facts: () => [["ingresos, Año 2", $(Y2.rev)], ["utilidad neta", $(Y2.net)], ["margen de utilidad neta", pc(Y2.npm)]] },
  bs: { text: "El balance general: una instantánea de activos, pasivos y patrimonio de los dueños en una fecha.", facts: () => [['assets', $(BS2.A)], ['liabilities', $(BS2.L)], ["patrimonio de los dueños", $(BS2.EQ)]] },
  cfs: { text: "El estado de flujo de efectivo: el efectivo que entra y sale durante un período, del saldo inicial al final.", facts: () => [["inicio del Año 2", $(M.CASH1)], ["flujo de efectivo neto", $(CF2.net)], ["fin del Año 2", $(M.CASH2)]] },
  ledgerbase: { text: "Los libros: cada transacción se registra para que ambos lados de la ecuación cambien juntos.", facts: () => [["transacciones mostradas", `${M.TXNS.length}`]] },
  assets: { text: "Activos: todo lo de valor que posee el negocio, aquí al principio sobre todo efectivo, luego el horno, la marca y la arcilla.", facts: s => [["activos ahora", $(M.LEDGER[M.txNow(M.clk(s)).k][0])]] },
  liabilities: { text: "Pasivos: lo que debe el negocio, aquí el préstamo y la factura del proveedor.", facts: s => [["pasivos ahora", $(M.LEDGER[M.txNow(M.clk(s)).k][1])]] },
  equity: { text: "Patrimonio de los dueños: el valor del negocio para sus dueños, que aumenta con la venta de acciones y con las utilidades.", facts: s => [["patrimonio ahora", $(M.LEDGER[M.txNow(M.clk(s)).k][2])]] },
  equals: { text: "Activos = pasivos + patrimonio de los dueños, tras cada transacción.", facts: s => { const [A, L2, E] = M.LEDGER[M.txNow(M.clk(s)).k]; return [['assets', $(A)], ["pasivos + patrimonio", `${$(L2)} + ${$(E)}`]]; } },
  records: { text: "Transacciones financieras: comprar recursos, pagos de los clientes, utilidades pagadas a los dueños, ahorrar y pedir prestado.", facts: () => [] },
  acct: { text: "El departamento de contabilidad identifica y registra cada transacción de un período y prepara los estados financieros.", facts: () => [['serves', "gerentes (contadores gerenciales) y personas externas (contadores financieros)"]] },
  statements: { text: "Los estados financieros: el estado de resultados, el balance general y el estado de flujo de efectivo.", facts: () => [["las empresas que cotizan en bolsa informan", "cada trimestre o cada año (GAAP)"]] },
  finance: { text: "El departamento de finanzas analiza los datos de los contadores y recomienda estrategias para mantener o mejorar el desempeño.", facts: () => [] },
  internal: { text: "Los grupos de interés internos, gerentes y dueños, usan la contabilidad gerencial para planificar y decidir.", facts: () => [] },
  external: { text: "Los grupos de interés externos, accionistas, inversionistas y prestamistas, se apoyan en la contabilidad financiera.", facts: () => [] },
  startbase: { text: `Los costos de arranque de ${N}, antes de vender la primera taza.`, facts: () => [['one-time', $(M.ONE_TIME)], ["gastos iniciales", $(M.INITIAL)], ['total', $(M.STARTUP_TOTAL)]] },
  onetime: { text: "Gastos únicos: honorarios legales, cuotas de constitución y licencias, y equipo.", facts: () => M.STARTUP.filter(s => s.kind === 'one').map(s => [s.what, $(s.v)]) },
  initial: { text: "Gastos iniciales, que pasan a ser continuos cuando el negocio opera.", facts: () => M.STARTUP.filter(s => s.kind === 'init').map(s => [s.what, $(s.v)]) },
  fc: { text: "Los costos fijos no cambian con la producción: el alquiler del taller (directo) y los gastos operativos (indirectos).", facts: () => [["alquiler del taller", $(M.RENT)], ["gastos operativos", $(M.OPEX)], ["costos fijos al mes", $(M.FIXED)]] },
  tc: { text: `Costos totales = costos fijos + costo variable por taza × tazas.`, facts: s => { const q = Math.round(M.qAt(M.clk(s))); return [['mugs', `${q}`], ["costos totales", $(M.tc(q))]]; } },
  vc: { text: "Los costos de este mes, divididos en la parte fija y la parte variable, que crece con cada taza.", facts: s => { const q = Math.round(M.qAt(M.clk(s))); return [['fixed', $(M.FIXED)], ['variable', `${q} × ${$(M.VC)} = ${$(q * M.VC)}`]]; } },
  tr: { text: "Ingresos = precio × tazas vendidas.", facts: s => { const q = Math.round(M.qAt(M.clk(s))); return [['mugs', `${q}`], ['revenue', $(M.tr(q))]]; } },
  tc2: { text: "Costos totales: costos fijos más costos variables.", facts: s => { const q = Math.round(M.qAt(M.clk(s))); return [["costos totales", $(M.tc(q))]]; } },
  be: { text: "Punto de equilibrio: la cantidad en la que los ingresos cubren justo todos los costos del período.", facts: () => [["costos fijos ÷ (precio − costo variable)", `${$(M.FIXED)} ÷ ${$(M.CM)}`], ['break-even', `${M.BE} tazas al mes`]] },
  gap: { text: "Utilidad (azul) o pérdida (rojo): ingresos menos costos totales con esta producción.", facts: s => { const q = Math.round(M.qAt(M.clk(s))); return [['mugs', `${q}`], [q < M.BE ? 'loss' : 'profit', $(Math.abs(M.tr(q) - M.tc(q)))]]; } },
  capbase: { text: "Capital financiero: el efectivo que reúne un negocio para arrancar y operar hasta llegar al equilibrio.", facts: () => [['needed', $(M.NEED)], ['raised', $(M.RAISED)]] },
  need: { text: "Lo que necesitó el arranque: los costos de arranque más una reserva de efectivo para cubrir los costos de operación hasta que las ventas pasen el punto de equilibrio.", facts: () => [["costos de arranque", $(M.STARTUP_TOTAL)], ["reserva de efectivo", $(M.RESERVE)]] },
  owner: { text: "Bootstrapping: los ahorros propios de la fundadora, aportados a cambio de acciones.", facts: () => [['savings', $(M.OWNER)], ['ownership', pc(1 - M.STAKE, 0)]] },
  investor: { text: "Financiamiento mediante capital: el inversionista se vuelve copropietario y comparte las utilidades futuras y parte del control.", facts: () => [['paid', $(M.INVESTOR)], ['shares', pc(M.STAKE, 0)]] },
  loan: { text: "Un préstamo de la familia: se paga con intereses, que son un gasto del negocio.", facts: () => [['principal', $(M.LOAN)], ['interest', `${pc(M.RATE, 0)} al año`], ['repaid', `${$(M.REPAY)} al año`]] },
  price: { text: "El precio de una acción durante el año que se conserva (hipotético). Los precios se mueven con el desempeño, la demanda de los inversionistas y las fuerzas PESTEL.", facts: s => { const m = M.monthAt(M.clk(s)); return [['month', m.toFixed(1)], ['price', $2(M.priceAt(m))]]; } },
  rets: { text: "Tasa de rendimiento anual = (ingresos + ganancia de capital) ÷ precio pagado.", facts: () => [['share', `(${$2(S.div)} + ${$2(S.gain)}) ÷ ${$2(S.buy)} = ${pc(S.ret)}`], ['bond', `(${$(Bd.int)} + ${$(Bd.gain)}) ÷ ${$(Bd.buy)} = ${pc(Bd.ret)}`], ["acción que cayó", pc(M.SHARE_LOSS.ret)]] },
  plan: { text: "El plan de negocios: propuesta de valor, investigación de mercado, estrategia de marketing, proyecciones financieras y el equipo que lo respalda.", facts: () => [] },
  stake: { text: "La propiedad tras la inversión. El precio del inversionista implica una valoración de todo el estudio.", facts: () => [['founder', pc(1 - M.STAKE, 0)], ['investor', pc(M.STAKE, 0)], ['valuation', `${$(M.INVESTOR)} ÷ ${pc(M.STAKE, 0)} = ${$(M.POST)}`]] },
  isbars: { text: "Lo que queda en cada etapa: ingresos, utilidad bruta, utilidad operativa.", facts: () => [["utilidad bruta, Año 2", $(Y2.gp)], ["utilidad operativa, Año 2", $(Y2.op)]] },
  isded: { text: "Lo que se lleva cada costo: costo de los bienes vendidos, gastos operativos, intereses, impuestos.", facts: () => [["COGS, Año 2", $(Y2.cogs)], ["gastos operativos", $(Y2.opexT)], ['interest', $(Y2.interest)], ['taxes', $(Y2.tax)]] },
  net: { text: "Utilidad neta, la última línea: ingreso antes de impuestos menos impuestos.", facts: () => [["Año 1", $(Y1.net)], ["Año 2", $(Y2.net)]] },
  my1: { text: "Los márgenes del Año 1.", facts: () => [['gross', pc(Y1.gpm)], ['operating', pc(Y1.opm)], ['net', pc(Y1.npm)]] },
  my2: { text: "Los márgenes del Año 2: todos más altos.", facts: () => [['gross', pc(Y2.gpm)], ['operating', pc(Y2.opm)], ['net', pc(Y2.npm)]] },
  actual: { text: "El Año 2 tal como ocurrió.", facts: () => [['revenue', $(Y2.rev)], ["utilidad neta", $(Y2.net)]] },
  proj: { text: "El Año 3 proyectado: estimaciones a partir de planes de precios, investigación de mercado y costos planeados.", facts: () => [['revenue', $(Y3.rev)], ["utilidad neta", $(Y3.net)], ["margen de utilidad neta", pc(Y3.npm)]] },
  bsbase: { text: `El balance general de ${N} al cierre del Año 1 y del Año 2.`, facts: () => [["total de activos", `${$(BS1.A)} → ${$(BS2.A)}`]] },
  bsa: { text: "Activos por liquidez: corrientes (efectivo, cuentas por cobrar, inventario), a largo plazo (equipo), intangibles (la marca).", facts: () => [['current', $(BS2.CA)], ['long-term', $(BS2.LA)], ['intangible', $(BS2.IA)]] },
  bsl: { text: "Pasivos por fecha de vencimiento: corrientes (en un año) y a largo plazo.", facts: () => [['current', $(BS2.CL)], ['long-term', $(BS2.LL)]] },
  bse: { text: "Patrimonio de los dueños: capital en acciones más utilidades retenidas.", facts: () => [['stock', $(L(BS2.eq, "capital en acciones (acciones de los dueños)"))], ["utilidades retenidas", $(M.RE2)]] },
  bsequal: { text: "La ecuación del balance se cumple en cada fecha.", facts: () => [["fin del Año 1", `${$(BS1.A)} = ${$(BS1.L)} + ${$(BS1.EQ)}`], ["fin del Año 2", `${$(BS2.A)} = ${$(BS2.L)} + ${$(BS2.EQ)}`]] },
  wcbase: { text: "Capital de trabajo = activos corrientes − pasivos corrientes.", facts: () => M.WC_CASES.map(([n, a, b]) => [n, $(a - b)]) },
  ca: { text: "Activos corrientes: efectivo y lo que se convierte en efectivo en un año.", facts: () => M.WC_CASES.map(([n, a]) => [n, $(a)]) },
  cl: { text: "Pasivos corrientes: lo que debe pagarse en un año.", facts: () => M.WC_CASES.map(([n, , b]) => [n, $(b)]) },
  hhbase: { text: "El estado de patrimonio neto de un hogar hipotético.", facts: () => [["patrimonio neto", $(HH.NW)]] },
  hha: { text: "Los activos del hogar: ahorros e inversiones, propiedades, pertenencias.", facts: () => M.HH_A.map(([n, v]) => [n, $(v)]) },
  hhl: { text: "Los pasivos del hogar.", facts: () => M.HH_L.map(([n, v]) => [n, $(v)]) },
  nw: { text: "Patrimonio neto = total de activos − total de pasivos.", facts: () => [['assets', $(HH.A)], ['liabilities', $(HH.L)], ["patrimonio neto", $(HH.NW)]] },
  cashbal: { text: "El saldo de efectivo al inicio y al final del Año 2: las mismas cifras de los dos balances generales.", facts: () => [['start', $(M.CASH1)], ['end', $(M.CASH2)]] },
  cfo: { text: "Flujo de efectivo operativo: el efectivo de los clientes menos el efectivo pagado para operar el negocio.", facts: () => [['customers', $(CF2.customers)], ["proveedores y empleados", $(-CF2.supEmp)], ["intereses e impuestos", $(-CF2.interest - CF2.tax)], ['operating', $(CF2.operating)]] },
  cfi: { text: "Flujo de efectivo de inversión: compra o venta de activos a largo plazo.", facts: () => [["segundo horno", $(CF2.investing)]] },
  cff: { text: "Flujo de efectivo de financiamiento: préstamos, acciones y dividendos.", facts: () => [["principal del préstamo", $(-M.REPAY)], ['dividend', $(-Y2.div)]] },
  bni: { text: "La utilidad neta del estado de resultados: donde empieza el puente.", facts: () => [["utilidad neta", $(Y2.net)]] },
  badj: { text: "Utilidad atrapada en el capital de trabajo: ventas a crédito aún sin cobrar, inventario aún sin vender, menos facturas aún sin pagar.", facts: () => M.BRIDGE.slice(1, 4).map(([n, v]) => [n, $(v)]) },
  bother: { text: "Efectivo que sale sin pasar por el estado de resultados.", facts: () => M.BRIDGE.slice(4).map(([n, v]) => [n, $(v)]) },
  bnet: { text: "El cambio en el efectivo: negativo en un año rentable.", facts: () => [["flujo de efectivo operativo", $(CF2.operating)], ["flujo de efectivo neto", $(CF2.net)]] },
  truth: { text: "Utilidad neta real, de ventas reales.", facts: () => [["utilidad neta", $(Y2.net)], ["margen de utilidad neta", pc(Y2.npm)]] },
  cooked: { text: "Utilidad neta declarada con ventas inventadas: fraude por falsificación de los estados (hipotético).", facts: s => [["ventas inventadas", $(M.FAKE * M.fakeAt(M.clk(s)))], ["utilidad neta declarada", $(Y2.net + (M.COOKED.net - Y2.net) * M.fakeAt(M.clk(s)))]] },
  controls: { text: "Controles internos y revisiones externas que mantienen honestos los libros.", facts: () => M.CONTROLS.map((c, i) => [`${i + 1}`, c]) },
};
