// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; Home and all its numbers are hypothetical.
import * as M from './model.js';
import { ST, NOW } from './world.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const sg = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(Math.round(v));
const b = v => `$${Math.abs(v)} mil millones`;
const pc = (x, n = 0) => `${(100 * Math.abs(x)).toFixed(n)}%`;
const V = M.BOPV, E0 = M.E0, ED = M.ED, ES = M.ES;
const eu = e => `€${e.toFixed(2)}`, us = v => `$${v.toFixed(2)}`;
// the ledger as a table
const bopTable = `<table class="data"><tr><th>Home, un año (miles de millones de dólares)</th><th>crédito +</th><th>débito −</th></tr>
  ${M.BOP.map(e => `<tr><td>${e.name}</td><td>${e.v > 0 ? e.v : ''}</td><td>${e.v < 0 ? -e.v : ''}</td></tr>`).join('')}
  <tr><th>cuenta corriente (CC)</th><td colspan="2">${sg(M.CA)}</td></tr><tr><th>cuenta de capital y financiera (CCF)</th><td colspan="2">${sg(M.CFA)}</td></tr></table>`;
const Qs1 = M.Qs(M.DISEQ.hi), Qd1 = M.Qd(M.DISEQ.hi), Qs2 = M.Qs(M.DISEQ.lo), Qd2 = M.Qd(M.DISEQ.lo);
const xa = M.exportsAt, ma = M.importsAt, nx = M.nxAt;
const AD_DOWN = M.adEq(M.MULT * nx(ED.e));

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Economía abierta: comercio y finanzas internacionales", sub: "la balanza de pagos, los tipos de cambio y los flujos de capital",
    body: `
      <p class="lede">Ninguna economía está cerrada. Vende al resto del mundo, le compra, le pide prestado y le presta, y cada uno de esos pagos pasa de una moneda a otra.</p>
      <p>La figura es el registro de un año de esos pagos de <b>Home</b>, una economía hipotética cuya moneda es el dólar. El dinero que entra es un crédito, a la derecha; el dinero que sale es un débito, a la izquierda. Home gasta más en el exterior en bienes, servicios y transferencias de lo que gana allí: un déficit de cuenta corriente de ${b(M.CA)}, en rojo. Paga la diferencia vendiendo activos a extranjeros: un superávit de la cuenta de capital y financiera de ${b(M.CFA)}, en azul. Los dos suman cero, cada año, en todos los países.</p>
      <p>El capítulo sigue el dinero: la <b>balanza de pagos</b> (6.1), el <b>tipo de cambio</b> que da precio a una moneda en otra (6.2), el mercado que lo fija (6.3), lo que mueve ese mercado (6.4), lo que hace una moneda más cara o más barata a las exportaciones netas y a la demanda agregada (6.5), y cómo un cambio en las tasas de interés reales envía capital financiero a través de las fronteras y pone en marcha toda la cadena (6.6).</p>
      <p>Esta unidad es el 10–13% del examen de AP Macroeconomics. Su gráfica, el mercado de divisas, es una que debes saber dibujar.</p>
    `,
    cam: { target: [ST.bop + 0.4, 0, 0], az: -8, el: 6, dist: 46 }, lit: 'cabar', look: {}, scene: 'bop',
    fig: "Cada pago, de entrada y de salida",
  },
  {
    kicker: '6.1', title: "La cuenta corriente", sub: "comercio, ingresos y transferencias",
    body: `
      <p class="lede">La <b>balanza de pagos</b> (BP) registra todas las transacciones de un país con el resto del mundo durante un periodo, por lo general un año. Tiene dos partes: la cuenta corriente y la cuenta de capital y financiera.</p>
      <p>Toda transacción que trae dinero al país es un <b>crédito</b> (+); toda la que lo envía fuera es un <b>débito</b> (−).</p>
      <p>La <b>cuenta corriente</b> (CC) registra tres cosas:</p>
      <ul>
        <li><b>Exportaciones netas</b> de bienes y servicios, la <b>balanza comercial</b>: exportaciones (créditos) menos importaciones (débitos). Home: ${V.x} − ${-V.m} = ${sg(M.NX0)}, un déficit comercial.</li>
        <li><b>Ingreso neto del exterior</b>: intereses, dividendos y salarios que los residentes de Home ganan en el exterior, menos lo que ganan los extranjeros en Home. Home: ${sg(V.inc)}.</li>
        <li><b>Transferencias unilaterales netas</b>: pagos en un solo sentido sin que se compre nada, como el dinero que los trabajadores envían a su familia en el exterior, los regalos y la ayuda externa. Home: ${sg(V.tr)}.</li>
      </ul>
      <p>Así, la cuenta corriente de Home es ${sg(M.NX0)} ${V.inc >= 0 ? '+' : '−'} ${Math.abs(V.inc)} ${V.tr >= 0 ? '+' : '−'} ${Math.abs(V.tr)} = <b>${sg(M.CA)}</b>, un déficit. La balanza comercial es solo una parte de la cuenta corriente, y cualquiera de las dos puede estar en superávit o en déficit.</p>
      <p>Clasifica según adónde va el dinero. Una tienda francesa que compra jeans de Home: un crédito de la CC (una exportación). Una familia de Home que compra un auto alemán: un débito de la CC (una importación). Una trabajadora de Home que envía dinero a sus padres en México: un débito de la CC (una transferencia).</p>
    `,
    cam: { target: [ST.bop - 0.2, 1.6, 0], az: -8, el: 6, dist: 38 }, lit: 'caentries', look: {}, scene: 'bop',
    fig: "Comercio, ingresos, transferencias",
  },
  {
    kicker: '6.1', title: "La cuenta de capital y financiera", sub: "activos comprados y vendidos a través de la frontera",
    body: `
      <p class="lede">La <b>cuenta de capital y financiera</b> (CCF) registra las transferencias de capital financiero y las compras y ventas de activos entre países.</p>
      <p>Los activos son acciones, bonos, depósitos bancarios, bienes raíces y empresas completas (una empresa extranjera que construye una fábrica es <b>inversión extranjera directa</b>). Ningún bien cruza la frontera, pero el dinero sí, así que se aplica la misma regla:</p>
      <ul>
        <li>Un extranjero compra un activo de Home: entra dinero, un <b>crédito</b>, una <b>entrada de capital financiero</b>. Un banco japonés que compra bonos del gobierno de Home es un ejemplo.</li>
        <li>Un residente de Home compra un activo extranjero: sale dinero, un <b>débito</b>, una <b>salida de capital financiero</b>. Una empresa de Home que compra una fábrica en México es un ejemplo.</li>
      </ul>
      <p>Home vendió ${b(V.in)} en activos a extranjeros y compró ${b(V.out)} en activos extranjeros: su CCF es ${V.in} − ${-V.out} = <b>${sg(M.CFA)}</b>, un superávit, una entrada neta de capital. Un déficit de la CCF es una salida neta.</p>
      <p>No confundas un activo con lo que produce. Comprar un bono extranjero es un débito de la CCF; el interés que paga cada año después es un crédito de la CC (ingreso del exterior).</p>
      <p>Las compras y ventas de moneda extranjera de un banco central (reservas oficiales) también son transacciones de activos: la Oficina de Análisis Económico de EE. UU. (BEA) las registra en su cuenta financiera, y en el curso AP, cuya balanza de pagos solo tiene la CC y la CCF, pertenecen a la CCF. La BEA informa una pequeña cuenta de capital separada y una cuenta financiera; el curso AP las combina en una.</p>`,
    cam: { target: [ST.bop - 0.2, -1.6, 0], az: -8, el: 6, dist: 38 }, lit: 'cfaentries', look: {}, scene: 'bop',
    fig: "Activos vendidos, activos comprados",
  },
  {
    kicker: '6.1', title: "Por qué las cuentas cuadran", sub: "CA + CFA = 0",
    body: `
      <p class="lede">La suma de todos los créditos coincide con la suma de todos los débitos. Un déficit de cuenta corriente siempre se compensa con un superávit de la cuenta de capital y financiera del mismo tamaño, y viceversa.</p>
      ${bopTable}
      <p>Los créditos de Home suman ${M.CREDITS} y sus débitos ${M.DEBITS}: CC + CCF = ${sg(M.CA)} + ${M.CFA} = 0. En la figura, el total acumulado, arrastrado fila por fila, termina donde empezó, en cero.</p>
      <p>Por qué debe ser así: Home pagó ${b(V.m)} por importaciones. Los extranjeros que recibieron esos dólares deben hacer algo con ellos. Compran exportaciones de Home (un crédito de la CC) o activos de Home (un crédito de la CCF). Los dólares gastados en activos de Home son dólares que no se gastan en sus bienes, así que mientras más se endeuda Home y vende activos en el exterior, más puede importar por encima de sus exportaciones.</p>
      <p>Para calcular: CC = exportaciones netas + ingreso neto del exterior + transferencias netas. Como CC + CCF = 0, si una pregunta da la CC, la CCF es su negativo. Los datos medidos nunca suman exactamente cero: la BEA informa una discrepancia estadística por lo que no registra.</p>
      <p>Un caso real: Estados Unidos ha tenido un déficit de cuenta corriente cada año desde ${M.US.lastSurplus + 1}; en 2024 fue de unos $${(M.US.deficit2024 / 1000).toFixed(1)} billones (BEA). Se compensa con una entrada financiera neta: los extranjeros compran, en términos netos, activos estadounidenses, como bonos del Tesoro y acciones.</p>`,
    cam: { target: [ST.bop + 0.4, -0.2, 0], az: -5, el: 5, dist: 45 }, lit: 'sum', look: {}, scene: 'bop',
    fig: "De vuelta a cero",
  },
  {
    kicker: '6.2', title: "Tipos de cambio", sub: "el precio de una moneda en otra",
    body: `
      <p class="lede">En el mercado de divisas se intercambia una moneda por otra. El precio de una moneda en términos de la otra es el <b>tipo de cambio</b>.</p>
      <p>Si un dólar se cambia por ${eu(M.EX.e1)}, el tipo de cambio es ${M.EX.e1.toFixed(2)} <b>euros por dólar</b>: el precio de un dólar, en euros. El mismo tipo de cambio invertido es el precio de un euro en dólares: 1 ÷ ${M.EX.e1.toFixed(2)} = ${us(1 / M.EX.e1)} por euro. Lee las unidades: la moneda que va después de <i>por</i> es la que se está valuando.</p>
      <p>Una moneda se <b>aprecia</b> cuando se vuelve más valiosa en términos de la otra: compra más de ella. Se <b>deprecia</b> cuando compra menos.</p>
      <p>La figura sigue un año hipotético. Arriba, el precio de un dólar sube de ${eu(M.eAtMonth(0))} a ${eu(M.eAtMonth(6))} y vuelve a bajar: mientras sube, el dólar se aprecia. Abajo, el precio de un euro en dólares se mueve al revés: mientras el dólar se aprecia, el euro se deprecia. Una moneda no puede apreciarse frente a otra sin que la otra se deprecie frente a ella.</p>
      <p>Cuando ambas monedas flotan, como el dólar y el euro, estos precios los fijan la demanda y la oferta en el mercado de divisas (6.3) y cambian de un minuto a otro.</p>`,
    cam: { target: [ST.rate - 0.6, -0.2, 0], az: -4, el: 4, dist: 38 }, lit: 'eur', look: {}, scene: 'rate',
    fig: "El dólar en euros, el euro en dólares",
  },
  {
    kicker: '6.2', title: "Cálculos con tipos de cambio", sub: "precios al cruzar la frontera y cuánto se movió una moneda",
    body: `
      <p class="lede">Para poner precio a un bien en la otra moneda, multiplica o divide por el tipo de cambio, según lo pidan las unidades.</p>
      <p>Los jeans de Home cuestan $${M.TAGS.usGood}. Para un europeo, a ${eu(M.EX.e1)} por dólar, cuestan $${M.TAGS.usGood} × ${M.EX.e1.toFixed(2)} €/$ = ${eu(M.inEuros(M.TAGS.usGood, M.EX.e1))}. Si el dólar se aprecia a ${eu(M.EX.e2)}, los mismos jeans cuestan ${eu(M.inEuros(M.TAGS.usGood, M.EX.e2))}.</p>
      <p>Un queso europeo cuesta €${M.TAGS.euGood}. Para un comprador de Home, a ${eu(M.EX.e1)} por dólar, cuesta €${M.TAGS.euGood} ÷ ${M.EX.e1.toFixed(2)} €/$ = ${us(M.inDollars(M.TAGS.euGood, M.EX.e1))}; después de que el dólar se aprecia, ${us(M.inDollars(M.TAGS.euGood, M.EX.e2))}.</p>
      <p>Así, un dólar que se aprecia encarece los bienes de Home en el exterior y abarata los bienes extranjeros en Home: la etiqueta roja sube mientras la azul baja. Eso es todo el tema 6.5 en una línea.</p>
      <p><b>¿Cuánto se movió?</b> El dólar pasó de ${eu(M.EX.e1)} a ${eu(M.EX.e2)}: se apreció (${M.EX.e2.toFixed(2)} − ${M.EX.e1.toFixed(2)}) ÷ ${M.EX.e1.toFixed(2)} = ${pc(M.pctChange(M.EX.e1, M.EX.e2))}. El euro pasó de ${us(1 / M.EX.e1)} a ${us(1 / M.EX.e2)}: se depreció ${pc(M.pctChange(1 / M.EX.e1, 1 / M.EX.e2))}. Los dos porcentajes difieren, porque cada uno se mide desde su propio precio inicial.</p>`,
    cam: { target: [ST.rate + 0.8, -0.6, 0], az: 6, el: 5, dist: 40 }, lit: 'tags', look: {}, scene: 'rate',
    fig: "Dos etiquetas de precio",
  },
  {
    kicker: '6.3', title: "El mercado de divisas", sub: "demanda y oferta de una moneda",
    body: `
      <p class="lede">El <b>mercado de divisas</b> es donde se intercambian las monedas. Grafica el mercado de una moneda como cualquier otro mercado, con su precio, en la otra moneda, en el eje vertical.</p>
      <p>El mercado de dólares: el eje vertical es el precio de un dólar, <b>euros por dólar</b>; el eje horizontal es la <b>cantidad de dólares</b>.</p>
      <ul>
        <li>La <b>demanda de dólares</b> surge de la demanda de bienes, servicios y activos financieros de Home. Un europeo que compra jeans o bonos de Home primero debe comprar dólares. Tiene pendiente negativa: mientras más barato el dólar, más baratos son los bienes y activos de Home para los europeos, y más dólares quieren.</li>
        <li>La <b>oferta de dólares</b> surge de los pagos que los residentes de Home hacen en otras monedas. Para comprar un queso o un bono europeo, un comprador de Home vende dólares por euros. Tiene pendiente positiva: mientras más caro el dólar, más baratos son los bienes europeos para Home, y más dólares se ofrecen.</li>
      </ul>
      <p>Para Home, ambas se cruzan en <i>e</i>* = ${eu(E0.e)} por dólar, con ${b(E0.q)} intercambiados.</p>
      <p>En el examen, rotula todo: ambos ejes (nombrando las dos monedas), <i>D</i><sub>$</sub> y <i>S</i><sub>$</sub>, y el tipo de cambio y la cantidad de equilibrio, <i>e</i><sub>1</sub> y <i>Q</i><sub>1</sub>. El ejemplo del College Board dibuja el mercado de euros: dólares por euro contra la cantidad de euros.</p>`,
    cam: { target: [ST.fx, 0, 0], az: -4, el: 4, dist: 31 }, lit: 'dd', look: {}, scene: 'fx',
    fig: "El mercado de dólares",
  },
  {
    kicker: '6.3', title: "Equilibrio en el mercado de divisas", sub: "excedentes y escasez de una moneda",
    body: `
      <p class="lede">En el <b>tipo de cambio de equilibrio</b>, la cantidad demandada de una moneda es igual a la cantidad ofrecida. Con cualquier otro tipo de cambio hay un excedente o una escasez, y el tipo de cambio se mueve hasta que desaparece.</p>
      <p>Supón que el dólar se cambiara a ${eu(M.DISEQ.hi)}. Los residentes de Home ofrecerían ${b(Qs1)} por euros, pero los europeos querrían solo ${b(Qd1)}: un <b>excedente</b> de ${b(Qs1 - Qd1)}, la brecha roja. Los vendedores de dólares aceptan menos euros por cada uno, y el tipo de cambio baja a ${eu(E0.e)}.</p>
      <p>A ${eu(M.DISEQ.lo)}, los europeos querrían ${b(Qd2)}, pero solo se ofrecerían ${b(Qs2)}: una <b>escasez</b> de ${b(Qd2 - Qs2)}. Los compradores suben el precio del dólar, de vuelta a ${eu(E0.e)}.</p>
      <p>Este es un tipo de cambio <b>flexible</b> (flotante): las fuerzas del mercado lo llevan hacia el equilibrio, como en cualquier mercado. Un gobierno que quiere mantener su moneda a otro tipo de cambio debe comprar o vender la moneda para cubrir la brecha, usando sus reservas.</p>`,
    cam: { target: [ST.fx + 0.6, 0, 0], az: 3, el: 4, dist: 31 }, lit: 'gap', look: {}, scene: 'fx',
    fig: "Muy cara, muy barata",
  },
  {
    kicker: '6.4', title: "Cambios en la demanda de una moneda", sub: "y su reflejo en el mercado de la otra moneda",
    body: `
      <p class="lede">Todo lo que cambie cuánto quieren los extranjeros de los bienes, servicios o activos de un país desplaza la demanda de su moneda y cambia el tipo de cambio de equilibrio.</p>
      <p>La demanda de dólares <b>aumenta</b> (se desplaza a la derecha) cuando:</p>
      <ul>
        <li>los <b>gustos</b> de los europeos se inclinan hacia los bienes de Home;</li>
        <li>los <b>ingresos</b> de Europa suben, y los europeos compran más importaciones, incluidos bienes de Home;</li>
        <li>el <b>nivel de precios</b> de Home sube más lento que el de Europa, y los bienes de Home se vuelven relativamente más baratos;</li>
        <li>la <b>tasa de interés real</b> de Home sube en relación con la de Europa, y los bonos de Home pagan relativamente más (6.6);</li>
        <li>los operadores <b>esperan</b> que el dólar se aprecie y lo compran ahora.</li>
      </ul>
      <p>En la figura, la demanda de dólares aumenta en ${b(M.FX.shift)} a cada tipo de cambio. El dólar se <b>aprecia</b> de ${eu(E0.e)} a ${eu(ED.e)}, y la cantidad intercambiada sube de ${b(E0.q)} a ${b(ED.q)}.</p>
      <p>El mercado de euros, abajo, cuenta la misma historia desde el otro lado. Para comprar dólares, los europeos venden euros: la <b>oferta de euros</b> aumenta y el euro se <b>deprecia</b>, de ${us(1 / E0.e)} a ${us(1 / ED.e)}. Cuando una pregunta se refiere a ambos mercados, dibuja ambos: un aumento en la demanda de una moneda es un aumento en la oferta de la otra.</p>`,
    cam: { target: [ST.shift - 0.2, -0.2, 0], az: -4, el: 4, dist: 41 }, lit: 'dmove', look: { supply: 0 }, scene: 'shift',
    fig: "Más demanda de dólares",
  },
  {
    kicker: '6.4', title: "Cambios en la oferta de una moneda", sub: "cuando el país local quiere más del exterior",
    body: `
      <p class="lede">Todo lo que cambie la cantidad de bienes, servicios o activos de otros países que quieren los residentes de un país desplaza la oferta de su moneda.</p>
      <p>La oferta de dólares <b>aumenta</b> (se desplaza a la derecha) cuando los residentes del país local quieren más de Europa:</p>
      <ul>
        <li>Los <b>ingresos</b> del país local aumentan, así que compra más importaciones;</li>
        <li>Los gustos del país local se inclinan hacia los bienes europeos;</li>
        <li>El nivel de precios del país local sube más rápido que el de Europa, así que los bienes europeos resultan relativamente más baratos (la demanda de dólares también cae);</li>
        <li>La tasa de interés real de Europa sube en relación con la del país local, así que los ahorradores locales compran bonos europeos.</li>
      </ul>
      <p>En la figura la oferta de dólares aumenta en ${b(M.FX.shift)}: el dólar se <b>deprecia</b> de ${eu(E0.e)} a ${eu(ES.e)}. En el espejo, los compradores del país local demandan más euros: la demanda de euros aumenta y el euro se aprecia, de ${us(1 / E0.e)} a ${us(1 / ES.e)}.</p>
      <p><b>Aranceles y cuotas.</b> Si el país local pone un arancel o una cuota a los bienes europeos, compra menos de ellos, así que ofrece menos dólares: la oferta de dólares <b>disminuye</b> (se desplaza a la izquierda) y el dólar se aprecia.</p>
      <p>Resuelve cada caso en dos pasos: quién quiere ahora comprar o vender qué moneda, y luego qué curva es esa.</p>`,
    cam: { target: [ST.shift - 0.2, -0.2, 0], az: -4, el: 4, dist: 41 }, lit: 'dmove', look: { supply: 1 }, scene: 'shift',
    fig: "Más oferta de dólares",
  },
  {
    kicker: '6.4', title: "Política y tipo de cambio", sub: "la política monetaria y la fiscal también mueven las monedas",
    body: `
      <p class="lede">La política fiscal y la monetaria cambian la demanda agregada, la producción, el nivel de precios y las tasas de interés, y a través de ellos el tipo de cambio.</p>
      <p><b>Política monetaria.</b> Una política contractiva (el banco central sube su tasa de política o vende bonos) eleva las tasas de interés en el corto plazo. Los activos del país local pagan más, así que los extranjeros compran más: la demanda de dólares aumenta (y los ahorradores locales envían menos al exterior, así que la oferta de dólares disminuye). El dólar se aprecia. Una política expansiva baja las tasas de interés y el dólar se deprecia.</p>
      <p><b>Política fiscal.</b> Una política fiscal expansiva financiada con deuda aumenta la demanda de fondos prestables y la tasa de interés real: los ahorradores extranjeros compran bonos del país local, la demanda de dólares aumenta y el dólar se aprecia (se sigue en 6.6). La política fiscal contractiva funciona al revés.</p>
      <table class="data"><tr><th>en el país local</th><th>dólares</th><th>el dólar</th></tr>
        <tr><td>la tasa de interés real sube</td><td>demanda ↑ (oferta ↓)</td><td>se aprecia</td></tr>
        <tr><td>el nivel de precios sube más rápido que en el exterior</td><td>demanda ↓, oferta ↑</td><td>se deprecia</td></tr>
        <tr><td>el ingreso sube</td><td>oferta ↑</td><td>se deprecia</td></tr>
        <tr><td>arancel a las importaciones</td><td>oferta ↓</td><td>se aprecia</td></tr>
        <tr><td>los ingresos extranjeros suben</td><td>demanda ↑</td><td>se aprecia</td></tr></table>
      <p>Una expansión también aumenta el ingreso del país local y, con él, sus importaciones, un efecto en sentido contrario. A menos que la pregunta apunte a ese canal, sigue la tasa de interés.</p>`,
    cam: { target: [ST.shift + 0.2, -3.7, 0], az: -4, el: 4, dist: 28 }, lit: 'emkt', look: { supply: 0 }, scene: 'shift',
    fig: "El mismo movimiento, visto en euros",
  },
  {
    kicker: '6.5', title: "Tipos de cambio y exportaciones netas", sub: "una moneda más cara se vende menos en el exterior",
    body: `
      <p class="lede">Cuando una moneda se aprecia, las exportaciones del país caen y sus importaciones suben, así que sus exportaciones netas caen. Cuando se deprecia, las exportaciones netas suben.</p>
      <p>Un dólar más caro hace que los bienes del país local sean más caros para los europeos (los jeans en 6.2) y que los bienes europeos sean más baratos para los compradores locales. Los europeos compran menos bienes del país local; este compra más de Europa.</p>
      <table class="data"><tr><th>euros por dólar</th><th>exportaciones</th><th>importaciones</th><th>exportaciones netas</th></tr>
        ${[M.NXRANGE.lo, M.TRADE.e0, M.NXRANGE.hi].map(e => `<tr><td>${e.toFixed(2)}</td><td>${xa(e)}</td><td>${ma(e)}</td><td>${sg(nx(e))}</td></tr>`).join('')}</table>
      <p>(Miles de millones de dólares al año, hipotético.) Conforme el tipo de cambio de la figura oscila entre ${eu(M.NXRANGE.lo)} y ${eu(M.NXRANGE.hi)}, las exportaciones netas del país local oscilan entre ${sg(nx(M.NXRANGE.lo))} y ${sg(nx(M.NXRANGE.hi))}.</p>
      <p>Júntalo con 6.4: todo lo que haga que una moneda se aprecie reduce las exportaciones netas, y todo lo que la haga depreciarse las aumenta. Un aumento de los ingresos extranjeros es una excepción que hay que vigilar: eleva directamente la demanda de las exportaciones del país local, aunque el dólar se aprecie.</p>`,
    cam: { target: [ST.nx - 1.6, 0, 0], az: -4, el: 5, dist: 36 }, lit: 'nxbar', look: {}, scene: 'nx',
    fig: "Un dólar más caro se vende menos",
  },
  {
    kicker: '6.5', title: "Exportaciones netas y demanda agregada", sub: "el tipo de cambio llega a la producción y a los precios",
    body: `
      <p class="lede">Las exportaciones netas son parte de la demanda agregada (<i>C</i> + <i>I</i> + <i>G</i> + <i>X</i><sub>n</sub>). Una caída de las exportaciones netas desplaza la AD a la izquierda; un aumento la desplaza a la derecha.</p>
      <p>El desplazamiento es mayor que el cambio en las exportaciones netas: las ventas de exportación perdidas son ingresos perdidos, y estos reducen a su vez el gasto. Con una propensión marginal al consumo de ${M.MPC}, el multiplicador del gasto es 1 ÷ (1 − ${M.MPC}) = ${M.MULT}.</p>
      <p>Cuando el dólar se aprecia a ${eu(M.NXRANGE.hi)}, las exportaciones netas del país local caen en ${b(nx(M.NXRANGE.hi))}, y la AD se desplaza a la izquierda ${M.MULT} × ${Math.abs(nx(M.NXRANGE.hi))} = ${b(M.MULT * nx(M.NXRANGE.hi))} en cada nivel de precios. En el corto plazo el PIB real cae (a ${AD_DOWN.y.toFixed(0)} desde ${M.ADAS.yf} en la figura), el nivel de precios baja (a ${AD_DOWN.p.toFixed(1)} desde ${M.ADAS.p0}) y el desempleo sube.</p>
      <p>Una depreciación hace lo contrario: las exportaciones netas suben, la AD se desplaza a la derecha, y la producción y el nivel de precios aumentan. Un país en recesión se beneficia de una moneda más débil; uno cerca del pleno empleo recibe presión inflacionaria.</p>
      <p>En el examen, lleva la cadena hasta el final que pide la pregunta: moneda → exportaciones netas → AD → producción real, nivel de precios y desempleo.</p>`,
    cam: { target: [ST.nx + 0.2, 0, 0], az: 3, el: 4, dist: 38 }, lit: 'adshift', look: {}, scene: 'nx',
    fig: "Las exportaciones netas desplazan AD",
  },
  {
    kicker: '6.6', title: "Tasas de interés reales y flujos de capital", sub: "el ahorro va a donde rinde más",
    body: `
      <p class="lede">El capital financiero fluye hacia el país con la tasa de interés real relativamente más alta.</p>
      <p>En una economía abierta, los ahorradores pueden comprar activos en cualquier lugar. Una diferencia en las tasas de interés reales entre países cambia el valor relativo de los activos nacionales y extranjeros: cuando la tasa real del país local sube de ${M.R0.r}% a ${M.R1.r}% mientras la de Europa no cambia, los bonos del país local se vuelven la mejor compra.</p>
      <p>Los ahorradores europeos los compran, una <b>entrada de capital financiero</b> al país local: un crédito en su cuenta de capital y financiera. Para pagar, primero deben comprar dólares, así que la <b>demanda de dólares aumenta</b> y el dólar se <b>aprecia</b>, aquí de ${eu(E0.e)} a ${eu(ED.e)}. (Los ahorradores locales también dejan más de sus ahorros en casa, así que la oferta de dólares baja, lo que empuja en el mismo sentido.)</p>
      <p>Una caída de la tasa real relativa del país local hace lo contrario: el capital sale, la demanda de dólares baja y el dólar se deprecia.</p>
      <p>Los bancos centrales pueden influir en la tasa de interés interna en el corto plazo, y con ella en la entrada neta de capital. Cuando la Fed sube su tasa de política, las tasas de interés de EE. UU. suben en relación con las de otros países y el dólar tiende a apreciarse.</p>`,
    cam: { target: [ST.chain + 0.8, 0.6, 0], az: -3, el: 5, dist: 56 }, lit: 'inflow', look: {}, scene: 'chain',
    fig: "Entran flujos de capital",
  },
  {
    kicker: '6.6', title: "Fondos prestables en una economía abierta", sub: "una entrada de capital aumenta la oferta de fondos",
    body: `
      <p class="lede">Una entrada de capital es ahorro extranjero prestado en el país local: aumenta la oferta de fondos prestables allí. Una salida la disminuye.</p>
      <p>En la gráfica de fondos prestables (tasa de interés real contra cantidad de fondos prestables), el gobierno del país local pide prestado ${b(M.LF.borrow)} más: la demanda de fondos prestables se desplaza a la derecha y la tasa de interés real sube de ${M.R0.r}% a ${M.R1.r}%.</p>
      <p>La tasa más alta atrae ${b(M.LF.inflow)} de ahorro extranjero: la oferta de fondos prestables se desplaza a la derecha, en azul. La tasa se estabiliza en ${M.R2.r}%, más baja de lo que sería en una economía cerrada, y la cantidad de fondos prestados sube de ${b(M.R0.q)} a ${b(M.R2.q)}.</p>
      <p>El capital vino del exterior, así que la oferta de fondos prestables de Europa cae y su tasa de interés real sube un poco. Los flujos continúan hasta que la brecha que los inició se reduce.</p>
      <p>Una pregunta puede pedirte mostrar cualquiera de estos: el mercado de fondos prestables (la tasa), el mercado de divisas (la moneda), o ambos. Nombra el factor de desplazamiento en cada uno: aquí el endeudamiento del gobierno desplaza la demanda de fondos prestables; la entrada desplaza la oferta de fondos prestables y la demanda de dólares.</p>`,
    cam: { target: [ST.chain - 4.0, 2.8, 0], az: -4, el: 5, dist: 23 }, lit: 'lf', look: {}, scene: 'chain',
    fig: "Ahorro extranjero prestado en el país local",
  },
  {
    kicker: '6.6', title: "La cadena completa", sub: "de la tasa de interés a la demanda agregada",
    body: `
      <p class="lede">Un cambio, cuatro gráficas. Las preguntas AP suelen pedir que lo sigas hasta el final.</p>
      <ol>
        <li><b>Fondos prestables.</b> El gobierno del país local gasta ${b(M.SPEND)} más y pide prestado para pagarlo: la demanda de fondos prestables sube y la tasa de interés real sube de ${M.R0.r}% (a ${M.R2.r}% cuando llega el ahorro extranjero).</li>
        <li><b>El mercado de dólares.</b> El capital financiero entra; los extranjeros compran dólares para comprar bonos del país local. La demanda de dólares sube y el dólar se aprecia de ${eu(E0.e)} a ${eu(ED.e)}.</li>
        <li><b>Exportaciones netas.</b> Las exportaciones caen de ${xa(E0.e)} a ${xa(ED.e)} y las importaciones suben de ${ma(E0.e)} a ${ma(ED.e)}: las exportaciones netas caen en ${b(M.NXC)}.</li>
        <li><b>Demanda agregada.</b> El gasto empuja la AD a la derecha en ${M.MULT} × ${M.SPEND} = ${b(M.PUSH)}; la caída de las exportaciones netas la jala de regreso en ${M.MULT} × ${Math.abs(M.NXC)} = ${b(M.DROP)}. La AD termina ${b(M.PUSH + M.DROP)} a la derecha de donde empezó.</li>
      </ol>
      <p>Parte de la expansión fiscal se pierde por el dólar más fuerte: las exportaciones netas se desplazan, igual que la inversión privada por la tasa de interés más alta (que la figura omite para mostrar solo las exportaciones netas).</p>
      <p>La política monetaria expansiva recorre la cadena en sentido contrario y se refuerza a sí misma: tasas de interés más bajas, salida de capital, un dólar más débil, mayores exportaciones netas, y la AD se desplaza aún más a la derecha.</p>`,
    cam: { target: [ST.chain + 0.6, -0.2, 0], az: -3, el: 4, dist: 55 }, lit: 'adc', look: {}, scene: 'chain',
    fig: "Tasa, capital, moneda, comercio, producción",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const bopA = s => M.bopAt(M.uOf(s, 'bop'));
const fxE = s => M.fxRate(M.uOf(s, 'fx'));
const shiftNow = s => { const u = M.shiftU(M.uOf(s, 'shift')), w = NOW.supply; return M.fxEq(u * (1 - w), u * w); };
const chain = s => M.chainVals(M.chainAt(M.uOf(s, 'chain')));
export const PLATES = {
  caentries: { text: "Las entradas de la cuenta corriente, en el orden en que caen: exportaciones (un crédito), importaciones (un débito), ingreso neto del exterior, transferencias unilaterales netas. Cada una empieza donde terminó la anterior: el total acumulado.", facts: () => [['exports', `+${V.x}`], ['imports', `${sg(V.m)}`], ["ingreso neto", sg(V.inc)], ["transferencias netas", sg(V.tr)]] },
  cfaentries: { text: "Los activos vendidos a extranjeros traen dinero, un crédito (una entrada); los activos comprados en el exterior mandan dinero fuera, un débito (una salida).", facts: () => [["compras extranjeras de activos del país local", `+${V.in}`], ["compras del país local de activos extranjeros", sg(V.out)]] },
  cabar: { text: "El saldo de la cuenta corriente: exportaciones netas + ingreso neto del exterior + transferencias netas. Por debajo de cero, hay déficit.", facts: () => [["balanza comercial", sg(M.NX0)], ["cuenta corriente", sg(M.CA)]] },
  cfabar: { text: "El saldo de la cuenta de capital y financiera: un superávit, una entrada neta de capital financiero, exactamente igual al déficit de la cuenta corriente.", facts: () => [['CFA', sg(M.CFA)], ['CA', sg(M.CA)]] },
  sum: { text: "La balanza de pagos: cada crédito se compensa con un débito, así que CA + CFA = 0. El total acumulado vuelve a cero.", facts: s => { const a = bopA(s); return [["asientos en", `${M.bopShown(M.uOf(s, 'bop'))} of ${M.BOP.length}`], ['credits', `${M.CREDITS}`], ['debits', `${M.DEBITS}`], ["CC + CCF", a.sum > 0.5 ? '0' : '…']]; } },
  eur: { text: "El precio de un dólar en euros a lo largo de un año hipotético. Si sube, el dólar se aprecia. Si baja, se deprecia.", facts: s => { const e = M.eAtMonth(M.monthAt(s)); return [["euros por dólar", e.toFixed(3)]]; } },
  usd: { text: "El precio de un euro en dólares: el recíproco de los euros por dólar. Siempre se mueve en sentido contrario.", facts: s => { const e = M.eAtMonth(M.monthAt(s)); return [["dólares por euro", (1 / e).toFixed(3)], ["producto de ambos", '1']]; } },
  tags: { text: `Los jeans de $${M.TAGS.usGood} del país local expresados en euros (× euros por dólar) y el queso europeo de €${M.TAGS.euGood} expresado en dólares (÷ euros por dólar).`, facts: s => { const e = M.eAtMonth(M.monthAt(s)); return [["jeans en euros", eu(M.inEuros(M.TAGS.usGood, e))], ["queso en dólares", us(M.inDollars(M.TAGS.euGood, e))]]; } },
  dd: { text: "Demanda de dólares: los europeos que quieren los bienes, servicios y activos del país local deben comprar dólares. Tiene pendiente negativa: un dólar más barato hace que todo eso les resulte más barato.", facts: () => [["Qd", `${M.FX.d0} − ${M.FX.ds}e`], ["en e*", `${E0.q}`]] },
  ss: { text: "Oferta de dólares: los residentes del país local venden dólares por euros para comprar bienes, servicios y activos europeos. Tiene pendiente positiva: un dólar más caro les hace más baratas las cosas europeas.", facts: () => [["Qs", `${M.FX.s0} + ${M.FX.ss}e`], ["en e*", `${E0.q}`]] },
  gap: { text: "Con un tipo de cambio por encima del de equilibrio se ofrecen más dólares de los que se quieren, hay un excedente, y el tipo baja; por debajo, hay escasez y el tipo sube.", facts: s => { const e = fxE(s); return [["tipo de cambio actual", eu(e)], ["cantidad demandada", M.Qd(e).toFixed(0)], ["cantidad ofrecida", M.Qs(e).toFixed(0)], ['gap', f(M.Qs(e) - M.Qd(e), 0)]]; } },
  eq: { text: "Donde se cruzan la demanda y la oferta: el tipo de cambio de equilibrio y la cantidad de dólares intercambiados.", facts: () => [['e*', eu(E0.e)], ['Q*', b(E0.q)]] },
  dmkt: { text: "El mercado de dólares antes del cambio: la demanda D$1 y la oferta S$1 se cruzan en e1.", facts: () => [['e1', eu(E0.e)], ['Q1', `${E0.q}`]] },
  dmove: { text: "La curva que se desplaza, en rojo. Más demanda de dólares eleva su precio: el dólar se aprecia. Más oferta lo reduce: el dólar se deprecia.", facts: s => { const q = shiftNow(s); return [["euros por dólar", q.e.toFixed(3)], ["cantidad de dólares", q.q.toFixed(0)]]; } },
  apprec: { text: "La flecha sobre el eje de precios: cuánto se ha movido el precio del dólar en euros.", facts: s => { const q = shiftNow(s); return [['from', eu(E0.e)], ['to', eu(q.e)], ['change', `${q.e >= E0.e ? '+' : '−'}${pc(M.pctChange(E0.e, q.e), 1)}`]]; } },
  emkt: { text: "El mercado de euros, con precio en dólares por euro: el reflejo del mercado de dólares. Los europeos que compran dólares ofrecen euros; los residentes del país local que compran euros los demandan. Su precio siempre es 1 ÷ (euros por dólar).", facts: s => { const q = shiftNow(s); return [["dólares por euro", (1 / q.e).toFixed(3)], ['before', (1 / E0.e).toFixed(3)]]; } },
  gauge: { text: "El tipo de cambio, oscilando entre un dólar débil y uno fuerte.", facts: s => [["euros por dólar", M.nxRate(s).toFixed(3)]] },
  trade: { text: "Las exportaciones del país local caen cuando el dólar se encarece; sus importaciones suben.", facts: s => { const e = M.nxRate(s); return [['exports', xa(e).toFixed(0)], ['imports', ma(e).toFixed(0)]]; } },
  nxbar: { text: "Exportaciones netas: exportaciones menos importaciones. Bajan cuando el dólar se aprecia y suben cuando se deprecia.", facts: s => [["exportaciones netas", sg(nx(M.nxRate(s)))]] },
  adas: { text: "La demanda y la oferta agregadas del país local. AD1 es donde estaría AD con exportaciones netas iguales a cero.", facts: () => [["producción de pleno empleo", `${M.ADAS.yf}`], ["nivel de precios en AD1", `${M.ADAS.p0}`]] },
  adshift: { text: "AD ahora: desplazada por el cambio en las exportaciones netas por el multiplicador del gasto.", facts: s => { const n = nx(M.nxRate(s)), q = M.adEq(M.MULT * n); return [["cambio en las exportaciones netas", sg(n)], ["desplazamiento de AD", sg(M.MULT * n)], ["PIB real", q.y.toFixed(0)], ["nivel de precios", q.p.toFixed(1)]]; } },
  lf: { text: "Fondos prestables en el país local. El endeudamiento del gobierno desplaza la demanda a la derecha (rojo); la entrada de capital desplaza la oferta a la derecha (azul).", facts: s => { const v = chain(s); return [["tasa de interés real", `${v.r.toFixed(2)}%`], ["fondos prestados", v.q.toFixed(0)]]; } },
  inflow: { text: "Ahorro extranjero atraído por la mayor tasa de interés real del país local: una entrada de capital financiero, un crédito en la CFA del país local.", facts: () => [['inflow', b(M.LF.inflow)], ["Tipo de cambio del país", `${M.R0.r}% → ${M.R1.r}%`]] },
  fxc: { text: "Los extranjeros que compran bonos del país local deben comprar dólares: la demanda de dólares aumenta y el dólar se aprecia.", facts: s => [["euros por dólar", chain(s).e.toFixed(3)]] },
  nxc: { text: "El dólar más caro: las exportaciones caen, las importaciones suben y las exportaciones netas bajan.", facts: s => { const v = chain(s); return [['exports', v.x.toFixed(0)], ['imports', v.m.toFixed(0)], ["exportaciones netas", sg(v.nx)]]; } },
  adc: { text: "El gasto empuja AD a la derecha y la caída de las exportaciones netas la hace retroceder en parte.", facts: s => { const v = chain(s), q = M.adEq(v.shift); return [["desplazamiento de AD", sg(v.shift)], ["PIB real", q.y.toFixed(0)], ["nivel de precios", q.p.toFixed(1)]]; } },
};
