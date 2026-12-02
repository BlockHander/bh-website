// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const $ = (v, n = 0) => '$' + v.toLocaleString('en-US', { minimumFractionDigits: n, maximumFractionDigits: n });
const pc = (v, n = 0) => (v < -1e-9 ? '−' : '') + (Math.abs(v) * 100).toFixed(n) + '%';
const p2 = v => v.toFixed(2) + '%';
const C = M.CHAIN, T = M.TACCT, Bd = M.BOND, R = M.REAL, S = M.MSTOCK, MM = M.MM, RS = M.RS, LF = M.LF;
const bn = v => `$${v.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} mil millones`;
const P8 = M.bondPrice(0.08), P2 = M.bondPrice(0.02);
const I_LO = M.md(MM.q0 + MM.sh);
const LFq = q => $(q * 100, Number.isInteger(Math.round(q * 1000) / 10) ? 0 : 1), lfr = r => `${r.toFixed(2)}%`;
const mstockTable = `<table class="data"><tr><th></th><th>$ miles de millones</th></tr>
  <tr><th>efectivo</th><td>${S.cur.toFixed(1)}</td></tr><tr><th>depósitos a la vista</th><td>${S.dd.toFixed(1)}</td></tr>
  <tr><th>otros depósitos líquidos (incl. ahorro)</th><td>${S.old.toFixed(1)}</td></tr><tr><th>M1</th><td>${S.m1.toFixed(1)}</td></tr>
  <tr><th>depósitos a plazo pequeños, fondos de dinero minoristas (neto)</th><td>${S.rest.toFixed(1)}</td></tr><tr><th>M2</th><td>${S.m2.toFixed(1)}</td></tr></table>`;
const tacctTable = `<table class="data"><tr><th>Activos</th><th></th><th>Pasivos</th><th></th></tr>
  <tr><td>reservas requeridas</td><td>+${$(T.req)}</td><td>depósitos a la vista</td><td>+${$(T.dep)}</td></tr>
  <tr><td>reservas excedentes</td><td>+${$(T.exc)}</td><td></td><td></td></tr></table>`;

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "El sector financiero", sub: "el dinero, los bancos y la Fed",
    body: `
      <p class="lede">El dinero casi nunca son monedas y billetes. Son depósitos bancarios, y los bancos lo crean cuando prestan.</p>
      <p>Supón que el banco central compra ${$(C.d0)} en bonos y paga con un nuevo depósito en el Banco 1 (un ejemplo hipotético, en el que cada banco guarda ${pc(C.rr)} de sus depósitos como reservas). El Banco 1 guarda ${$(C.rr * C.d0)} (azul) y presta ${$((1 - C.rr) * C.d0)} (rojo). El prestatario lo gasta, el vendedor lo deposita en el Banco 2, y el Banco 2 hace lo mismo. Cada depósito es ${pc(1 - C.rr)} del anterior.</p>
      <p>Después de ${C.n} bancos, los nuevos depósitos suman ${$(M.SUM_N)}; si siguen para siempre llegan a ${$(C.d0)} × 1/${C.rr} = ${$(M.MAXD)}, mientras que las reservas guardadas suman el ${$(C.d0)} original.</p>
      <p>Este capítulo es la Unidad 4 de AP Macroeconomics: los activos que la gente posee y las tasas de interés que ganan (4.1–4.2), qué es el dinero y cómo se mide (4.3), cómo lo expanden los bancos (4.4), el mercado de dinero y cómo la Reserva Federal fija las tasas de interés (4.5–4.6), y el mercado de fondos prestables que vincula el ahorro con la inversión (4.7).</p>`,
    cam: { target: [ST.chain - 2.8, -0.4, 0], az: -16, el: 9, dist: 42 }, lit: 'banks', look: {}, scene: 'chain',
    fig: "Depósitos, prestados y vueltos a depositar",
  },
  {
    kicker: '4.1', title: "Activos financieros", sub: "liquidez, rendimiento y riesgo",
    body: `
      <p class="lede">Un <b>activo financiero</b> es un derecho sobre ingresos o valor futuros: dinero, un depósito bancario, un bono, una acción.</p>
      <p>La <b>liquidez</b> es qué tan fácil es convertir un activo en dinero para gastar, sin perder valor. El dinero es el activo más líquido que existe. Un depósito es casi igual de líquido. Un bono o una acción se pueden vender, pero su precio puede haber cambiado cuando vendas.</p>
      <p>La <b>tasa de rendimiento</b> es lo que gana el activo, como porcentaje de su precio. El <b>riesgo</b> es qué tan incierto es ese rendimiento. La gente solo mantiene activos más riesgosos si espera un mayor rendimiento, y renuncia a rendimiento para tener activos líquidos. La figura ordena cuatro activos (un orden, no datos): la liquidez baja a medida que suben el riesgo y el rendimiento esperado.</p>
      <p>Un <b>bono</b> es un préstamo: el comprador le presta a una empresa o a un gobierno, que promete pagos de interés fijos y devolver el valor nominal al vencimiento. Una <b>acción</b> es propiedad: una parte de las ganancias de una empresa, sin ningún pago prometido.</p>
      <p>El efectivo no gana intereses. Por eso la <b>tasa de interés es el costo de oportunidad de mantener dinero</b>: lo que sacrificas al tener tu riqueza en dinero en lugar de un activo que paga intereses. Por eso la gente mantiene menos dinero cuando las tasas son altas (4.5).</p>`,
    cam: { target: [ST.assets, -0.4, 0], az: -10, el: 12, dist: 40 }, lit: 'assetbars', look: {}, scene: 'assets',
    fig: "Cuatro activos, ordenados",
  },
  {
    kicker: '4.1', title: "Precios de los bonos y tasas de interés", sub: "un subibaja",
    body: `
      <p class="lede">Cuando las tasas de interés del mercado suben, los precios de los bonos existentes bajan; cuando las tasas bajan, los precios de los bonos suben.</p>
      <p>Tomemos un bono hipotético a un año, emitido por ${$(Bd.face)} cuando la tasa de mercado era ${pc(Bd.coupon / Bd.face)}: en un año paga ${$(Bd.face)} más ${$(Bd.coupon)} de intereses, ${$(Bd.face + Bd.coupon)} en total.</p>
      <p>Ahora las tasas de mercado suben a 8%. Un bono nuevo de ${$(Bd.face)} paga ${$(Bd.face * 0.08)}, así que nadie pagará ${$(Bd.face)} por el bono viejo. Su precio baja hasta que también rinde 8%: ${$(Bd.face + Bd.coupon)} ÷ 1.08 = ${$(P8, 2)}. Si las tasas bajan a 2%, el bono viejo vale más: ${$(Bd.face + Bd.coupon)} ÷ 1.02 = ${$(P2, 2)}.</p>
      <p>La figura recorre la tasa de mercado de ${pc(Bd.lo)} a ${pc(Bd.hi)}: el precio se desliza por la curva y el sube y baja se inclina. Los pagos prometidos del bono nunca cambian; solo cambia lo que la gente está dispuesta a pagar por ellos.</p>
      <p>El mismo vínculo funciona en sentido contrario. Cuando muchos compradores pujan por bonos, los precios de los bonos suben y la tasa de interés que rinden baja. Así es como las compras de bonos de la Fed hacen bajar las tasas de interés (4.6).</p>`,
    cam: { target: [ST.bond, -0.8, 0], az: -8, el: 6, dist: 36 }, lit: 'bondnow', look: {}, scene: 'bond',
    fig: "Precio del bono frente a la tasa de interés",
  },
  {
    kicker: '4.2', title: "Tasas de interés nominal y real", sub: "lo que la inflación se lleva",
    body: `
      <p class="lede">La <b>tasa de interés nominal</b> es la tasa indicada en un préstamo, en dólares. La <b>tasa de interés real</b> es lo que ese préstamo compra después de la inflación: real = nominal − inflación.</p>
      <p>Un préstamo hipotético se pacta al ${pc(R.i)}. Prestamista y prestatario esperan una inflación de ${pc(R.pe)}, así que esperan una tasa real de ${pc(R.i)} − ${pc(R.pe)} = ${pc(M.REAL_EXP)}. Los prestamistas incluyen la inflación esperada en las tasas nominales que piden.</p>
      <p>La figura deja variar la inflación real. Con ${pc(R.pe)} la tasa real es la ${pc(M.REAL_EXP)} que ambos esperaban. Con 6% es ${pc(M.realRate(R.i, 0.06))}; con 9% es ${pc(M.realRate(R.i, 0.09))}: al prestamista le pagan con dólares que compran menos de lo que prestó.</p>
      <p>Así, la <b>inflación inesperada</b> traslada poder adquisitivo de los prestamistas a los prestatarios cuando la tasa nominal es fija: <b>los prestatarios ganan, los prestamistas pierden</b>. Una inflación menor a la esperada hace lo contrario. Una inflación totalmente esperada no perjudica a ninguno, porque ya estaba incluida en el precio.</p>
      <p>El mercado de dinero (4.5) fija una tasa nominal; el mercado de fondos prestables (4.7) y las decisiones de inversión dependen de la tasa real.</p>`,
    cam: { target: [ST.real - 0.1, 0.9, 0], az: -10, el: 6, dist: 32 }, lit: 'realrate', look: {}, scene: 'real',
    fig: "Nominal, inflación, real",
  },
  {
    kicker: '4.3', title: "Qué es el dinero", sub: "sus funciones, y M1 y M2",
    body: `
      <p class="lede">El <b>dinero</b> es cualquier activo que la gente acepta generalmente como pago. Cumple tres funciones: <b>medio de intercambio</b>, <b>unidad de cuenta</b> y <b>depósito de valor</b>.</p>
      <p>Como medio de intercambio elimina la necesidad de la doble coincidencia de deseos del trueque. Como unidad de cuenta es la medida en que se expresan los precios. Como depósito de valor lleva poder adquisitivo hacia el futuro, aunque la inflación lo erosiona.</p>
      <p>El <b>dinero mercancía</b> tiene valor propio, como el oro. El <b>dinero fiduciario</b> tiene valor porque el gobierno lo declara de curso legal y la gente lo acepta; los dólares estadounidenses son dinero fiduciario.</p>
      <p>La Reserva Federal mide la oferta monetaria de dos maneras. <b>M1</b> es el efectivo en manos del público, los depósitos a la vista (cuentas de cheques) y otros depósitos líquidos. <b>M2</b> es M1 más los depósitos a plazo pequeños (menos de $100,000) y los fondos del mercado de dinero minoristas: <b>cuasidinero</b>, menos líquido pero que se convierte rápido en M1.</p>
      <p>Desde ${M.FED.savingsInM1} la Fed cuenta los <b>depósitos de ahorro en M1</b>, después de eliminar el límite de retiros mensuales que los distinguía; muchos libros más antiguos los incluyen solo en M2. De cualquier modo, están en M2. Las tarjetas de crédito no son dinero: una compra con tarjeta es un préstamo que se paga con dinero.</p>
      ${mstockTable}
      <p>Comunicado H.6 de la Reserva Federal del ${S.released}, cifras de ${S.month}, ajustadas por estacionalidad: M1 fue ${pc(M.M1_SHARE)} de M2.</p>`,
    cam: { target: [ST.mstock - 0.3, 0.2, 0], az: -14, el: 8, dist: 38 }, lit: 'm1', look: {}, scene: 'mstock',
    fig: "M1 dentro de M2",
  },
  {
    kicker: '4.4', title: "El balance de un banco", sub: "la cuenta T y las reservas fraccionarias",
    body: `
      <p class="lede">El <b>balance en T</b> de un banco enumera sus <b>activos</b> (lo que posee o le deben) a la izquierda y sus <b>pasivos</b> (lo que debe) y el capital a la derecha.</p>
      <p>Los activos de un banco son sus <b>reservas</b> (el efectivo en su bóveda y sus depósitos en la Fed), sus préstamos y los bonos que posee. Su principal pasivo son los depósitos de sus clientes: dinero que les debe a la vista.</p>
      <p>Los bancos guardan solo una fracción de los depósitos como reservas: <b>banca de reservas fraccionarias</b>. <b>Reservas requeridas</b> = coeficiente de reservas × depósitos. Las reservas por encima de eso son <b>reservas excedentes</b>, y un solo banco puede prestar sus reservas excedentes.</p>
      <p>Un cliente deposita ${$(T.dep)} en efectivo, con un coeficiente de reservas hipotético de ${pc(T.rr)}:</p>
      ${tacctTable}
      <p>El banco presta sus ${$(T.exc)} de reservas excedentes. El depósito en sí no cambió la oferta monetaria: ${$(T.dep)} de efectivo se convirtieron en ${$(T.dep)} de depósitos, ambos en M1. El préstamo de ${$(T.exc)} es dinero nuevo.</p>
      <p>En Estados Unidos la Fed redujo los coeficientes de reservas requeridas a <b>0% a partir del ${M.FED.rrSince}</b>, así que ningún banco tiene ahora reservas requeridas. El examen AP todavía pregunta sobre los requisitos de reservas, con coeficientes hipotéticos como este, porque la lógica del multiplicador (página siguiente) se basa en ellos.</p>`,
    cam: { target: [ST.tacct - 0.4, 0, 0], az: -10, el: 8, dist: 40 }, lit: 'resv', look: {}, scene: 'tacct',
    fig: "Un depósito de $1,000 en la cuenta T",
  },
  {
    kicker: '4.4', title: "Cómo los bancos expanden la oferta monetaria", sub: "el multiplicador monetario",
    body: `
      <p class="lede">El préstamo de un banco se convierte en el depósito de otro, así que el sistema bancario puede convertir reservas nuevas en un múltiplo de ellas en depósitos.</p>
      <p>La Fed compra ${$(C.d0)} en bonos a un operador, quien deposita el pago en el Banco 1. Ese depósito de ${$(C.d0)} es dinero nuevo. Con un coeficiente de reservas de ${pc(C.rr)}, el Banco 1 guarda ${$(C.rr * C.d0)} y presta ${$((1 - C.rr) * C.d0)}, que se vuelve depósito del Banco 2, y así sucesivamente: ${$(C.d0)} + ${$(M.dep(1))} + ${$(M.dep(2))} + …</p>
      <p>La suma es ${$(C.d0)} × 1/${C.rr}. El <b>multiplicador monetario</b> es 1 ÷ coeficiente de reservas = ${M.MULT}. En la figura las barras se reducen en ${pc(1 - C.rr)} cada vez; el total sube hacia ${$(M.MAXD)} mientras todas las reservas guardadas suman los ${$(C.d0)} que puso la Fed.</p>
      <p><b>Cambio máximo en los depósitos</b> = reservas excedentes × multiplicador monetario. Observa dónde están los primeros dólares:</p>
      <p>La Fed compra bonos al público: los depósitos suben ${$(C.d0)} de inmediato, más ${$((1 - C.rr) * C.d0)} × ${M.MULT} = ${$((1 - C.rr) * C.d0 * M.MULT)}: hasta ${$(M.MAXD)}. La Fed compra bonos a un banco: sus reservas suben ${$(C.d0)}, todas excedentes: hasta ${$(C.d0 * M.MULT)}. Alguien deposita ${$(C.d0)} en efectivo: al principio la oferta monetaria no cambia, y los préstamos pueden sumar hasta ${$((1 - C.rr) * C.d0 * M.MULT)}.</p>
      <p>Eso es un máximo. Cuando los bancos mantienen reservas excedentes o los prestatarios conservan algo de efectivo, se redeposita menos y el multiplicador real es menor. Sin requisito de reservas desde 2020, el multiplicador simple no describe hoy a Estados Unidos; sigue siendo el modelo del examen.</p>`,
    cam: { target: [ST.chain - 2.8, -0.4, 0], az: -4, el: 4, dist: 42 }, lit: 'totals', look: {}, scene: 'chain',
    fig: "El multiplicador monetario",
  },
  {
    kicker: '4.5', title: "El mercado de dinero", sub: "la tasa de interés nominal",
    body: `
      <p class="lede">En el <b>mercado de dinero</b>, la demanda de dinero y la oferta de dinero fijan la <b>tasa de interés nominal</b>.</p>
      <p>La <b>demanda de dinero</b> (<i>MD</i>) tiene pendiente negativa. La gente mantiene dinero para <b>transacciones</b> y como <b>activo</b>. La tasa de interés es el costo de oportunidad de mantenerlo: con tasas más altas la gente mantiene menos dinero y más bonos.</p>
      <p>La <b>oferta de dinero</b> (<i>MS</i>) es vertical: la fija el banco central, sea cual sea la tasa de interés.</p>
      <p>Donde se cruzan está la tasa de equilibrio, aquí ${p2(M.MM_I0)} (números hipotéticos). Por debajo, la gente quiere más dinero del que hay; vende bonos, los precios de los bonos bajan y la tasa vuelve a subir. Por encima, compra bonos y la tasa baja.</p>
      <p>La figura desplaza <i>MS</i> a la derecha, como cuando la Fed compra bonos: la tasa baja a ${p2(I_LO)}. Si la desplazas a la izquierda (la Fed vende bonos), la tasa sube.</p>`,
    cam: { target: [ST.mm - 0.2, -0.2, 0], az: -6, el: 4, dist: 31 }, lit: 'ms', look: { md: 0 }, scene: 'mm',
    fig: "El mercado de dinero",
  },
  {
    kicker: '4.5', title: "Cuando cambia la demanda de dinero", sub: "precios, producción y la tasa",
    body: `
      <p class="lede">La demanda de dinero se desplaza cuando la gente necesita más o menos dinero con la misma tasa de interés.</p>
      <p>La demanda de dinero para transacciones depende del <b>PIB nominal</b>. Un <b>nivel de precios</b> más alto o un <b>PIB real</b> más alto significa más gasto que pagar, así que <i>MD</i> se desplaza a la derecha; con la oferta de dinero fija, la tasa de interés nominal sube (aquí a ${p2(M.MM_IHI)}). Una caída de cualquiera de los dos desplaza <i>MD</i> a la izquierda y la tasa baja.</p>
      <p>También importan los cambios en la forma de pagar: cuando es más fácil mantener la riqueza en otros activos y cambiar rápido (transferencias en línea, tarjetas), la gente mantiene menos dinero y <i>MD</i> se desplaza a la izquierda.</p>
      <p>Un cambio en la propia tasa de interés es un movimiento a lo largo de <i>MD</i>, no un desplazamiento.</p>
      <p>Lee la gráfica preguntando qué se movió: <i>MS</i> a la derecha o <i>MD</i> a la izquierda bajan la tasa; <i>MS</i> a la izquierda o <i>MD</i> a la derecha la suben.</p>`,
    cam: { target: [ST.mm - 0.2, -0.2, 0], az: -6, el: 4, dist: 31 }, lit: 'md', look: { md: 1 }, scene: 'mm',
    fig: "Cambios en la demanda de dinero",
  },
  {
    kicker: '4.6', title: "Política monetaria", sub: "del mercado de dinero a la demanda agregada",
    body: `
      <p class="lede">La <b>política monetaria</b> es el uso que hace el banco central de las tasas de interés y la oferta de dinero para estabilizar los precios y la producción. En Estados Unidos la determina el Comité Federal de Mercado Abierto de la Reserva Federal.</p>
      <p>La tasa de política de la Fed es la <b>tasa de fondos federales</b>, la que los bancos se cobran entre sí por préstamos de reservas a un día; el Comité fija un rango objetivo para ella.</p>
      <p>En una recesión, política <b>expansiva</b>: la Fed compra bonos, la oferta de dinero sube y la tasa nominal baja (aquí ${p2(M.MM_I0)} → ${p2(I_LO)}). El crédito más barato aumenta la inversión (aquí ${M.inv(M.MM_I0).toFixed(1)} → ${M.inv(I_LO).toFixed(1)}, en miles de millones de $) y el consumo sensible a las tasas. <b>AD se desplaza a la derecha</b>: el PIB real sube hacia el pleno empleo y el nivel de precios sube.</p>
      <p>Contra la inflación, la política <b>contractiva</b> recorre la cadena al revés: vender bonos, tasas arriba, inversión abajo, AD a la izquierda.</p>
      <p>En el examen, escribe toda la cadena: instrumento → oferta de dinero (o la tasa) → tasa de interés → inversión → AD → PIB real y nivel de precios.</p>`,
    cam: { target: [ST.policy + 0.2, -0.2, 0], az: -4, el: 4, dist: 42 }, lit: 'pinv', look: {}, scene: 'policy',
    fig: "Tasas, inversión, demanda agregada",
  },
  {
    kicker: '4.6', title: "Política con reservas limitadas", sub: "tres herramientas",
    body: `
      <p class="lede">Cuando las reservas son escasas, la Fed mueve la tasa de los fondos federales al cambiar la cantidad de reservas.</p>
      <p>En el <b>mercado de reservas</b>, la demanda de reservas de los bancos tiene pendiente negativa. Con reservas limitadas, la Fed mantiene la oferta en el tramo con pendiente, así que pequeños cambios en la oferta mueven la tasa. La figura mueve la oferta a la derecha (la tasa baja a ${p2(M.RS_LIM[1])}) y a la izquierda (sube a ${p2(M.RS_LIM[2])}), con números hipotéticos.</p>
      <p>Tres herramientas cambian así la oferta monetaria.</p>
      <p><b>Operaciones de mercado abierto</b>: la Fed compra bonos del gobierno para agregar reservas (expansiva) o los vende para retirar reservas (contractiva). Era la herramienta que la Fed más usaba.</p>
      <p><b>La tasa de descuento</b>: la tasa que la Fed cobra a los bancos por préstamos de reservas (hoy, su tasa de crédito primario). Bajarla hace más barato pedir reservas prestadas: expansiva.</p>
      <p><b>El coeficiente de reservas obligatorias</b>: bajarlo convierte reservas requeridas en reservas excedentes y aumenta el multiplicador monetario: expansivo. Subirlo es contractivo. (En EE. UU. ha sido 0% desde ${M.FED.rrSince}.)</p>
    `,
    cam: { target: [ST.reserves + 0.2, -0.3, 0], az: -6, el: 4, dist: 32 }, lit: 'rsupply', look: { ample: 0 }, scene: 'reserves',
    fig: "El mercado de reservas: escasas",
  },
  {
    kicker: '4.6', title: "Política con reservas abundantes", sub: "tasas administradas",
    body: `
      <p class="lede">Desde la crisis financiera de 2008, la Fed ha suministrado reservas en abundancia y dirige la tasa por lo que paga, no por cuántas reservas hay.</p>
      <p>La Fed paga <b>intereses sobre los saldos de reservas</b> (IORB). Ningún banco prestará reservas a un día por menos de lo que la Fed le paga por mantenerlas, así que la demanda de reservas se vuelve plana en la tasa IORB. En 2019 el Comité dijo que seguiría aplicando la política con una oferta <b>amplia</b> de reservas.</p>
      <p>Con reservas amplias, la oferta queda muy a la derecha, en el tramo plano. La figura la mueve a la derecha y de vuelta: la tasa de los fondos federales no cambia. Las operaciones de mercado abierto ya no fijan la tasa día a día.</p>
      <p>En cambio, la Fed usa <b>tasas administradas</b>. Mueve la tasa IORB, el tramo plano se mueve y la tasa de los fondos federales se mueve con él (aquí, con tasas hipotéticas, ${p2(RS.iorb)} → ${p2(RS.iorb - RS.cut)}). La facilidad de <b>acuerdos de recompra inversa a un día</b> (ON RRP), abierta a prestamistas como los fondos del mercado de dinero que no pueden ganar IORB, fija un piso para las tasas. La tasa de descuento (de crédito primario), lo que la Fed cobra a los bancos por prestarles, está fijada en el límite superior del rango objetivo desde marzo de 2020: si las tasas de mercado subieran por encima de ella, los bancos podrían pedir prestado a la Fed, así que ayuda a evitar que las tasas suban más allá del rango.</p>
      <p>La tasa IORB única entró en vigor ${M.FED.iorbSince} y sustituyó a las tasas separadas para reservas requeridas y excedentes. La cadena de política desde la tasa hasta la DA (4.6) es la misma en ambos casos.</p>
    `,
    cam: { target: [ST.reserves + 0.2, -0.3, 0], az: -6, el: 4, dist: 32 }, lit: 'admin', look: { ample: 1 }, scene: 'reserves',
    fig: "El mercado de reservas: abundantes",
  },
  {
    kicker: '4.7', title: "El mercado de fondos prestables", sub: "ahorro, endeudamiento y tasa de interés real",
    body: `
      <p class="lede">En el <b>mercado de fondos prestables</b>, los ahorradores ofrecen fondos y los prestatarios los demandan, y la <b>tasa de interés real</b> iguala ambos.</p>
      <p>La <b>oferta</b> es el ahorro: de los hogares, de las empresas, de los gobiernos con superávit y de los extranjeros que prestan aquí. Tiene pendiente positiva: una tasa real más alta atrae más ahorro. La <b>demanda</b> es el endeudamiento: de las empresas para invertir y de los gobiernos para cubrir déficits. Tiene pendiente negativa: con tasas más altas, menos proyectos son rentables.</p>
      <p>Un gobierno con déficit pide prestado más: <b>aumenta la demanda</b>. En la figura (números hipotéticos, miles de millones de $) la tasa real sube de ${lfr(M.LF0.r)} a ${lfr(M.LF1.r)}, y los préstamos suben de ${LFq(M.LF0.q)} a ${LFq(M.LF1.q)}. El endeudamiento privado a la tasa más alta baja de ${LFq(M.LF0.q)} a ${LFq(M.LF_PRIV)}: ${LFq(M.LF0.q - M.LF_PRIV)} de inversión queda <b>desplazada</b>. Menos inversión ahora significa menos capital y un crecimiento más lento después.</p>
      <p>Algunos libros dibujan el déficit como menos ahorro público, una caída de la oferta; la tasa real sube en ambos casos. Más ahorro privado, o una entrada de capital, desplaza la oferta a la derecha y baja la tasa; un crédito fiscal a la inversión, u optimismo sobre las ganancias, desplaza la demanda a la derecha y la sube.</p>
      <p>El mercado de dinero fija la tasa nominal a corto plazo; los fondos prestables fijan la tasa real a la que responden el ahorro y la inversión.</p>
    `,
    cam: { target: [ST.lf - 0.3, -0.2, 0], az: -6, el: 4, dist: 31 }, lit: 'lfd', look: {}, scene: 'lf',
    fig: "Fondos prestables y un déficit",
  },
];

const chainN = s => M.chainN(M.U(s, 'chain'));
export const PLATES = {
  banks: { text: `Cada banco conserva ${pc(C.rr)} de su nuevo depósito como reservas (azul) y presta el resto (rojo), que se gasta y se deposita en el siguiente banco. Cada barra es ${pc(1 - C.rr)} de la anterior.`, facts: s => [["bancos hasta ahora", `${Math.min(C.n, Math.floor(chainN(s)))} of ${C.n}`], ["primer depósito", $(C.d0)], ["coeficiente de reservas", pc(C.rr)]] },
  loan: { text: "El préstamo sale de un banco como gasto y llega al siguiente como depósito. El dinero se crea cuando se presta, no cuando se imprime.", facts: () => [["préstamo del Banco 1", $(M.dep(1))], ["préstamo del Banco 2", $(M.dep(2))]] },
  totals: { text: `Todos los nuevos depósitos hasta ahora (rojo), rumbo a ${$(C.d0)} × 1/${C.rr}, y todas las reservas conservadas (azul), rumbo a los ${$(C.d0)} que se pusieron al inicio.`, facts: s => [["depósitos hasta ahora", $(M.depSoFar(chainN(s)))], ["reservas hasta ahora", $(C.rr * M.depSoFar(chainN(s)))], ["multiplicador del dinero", `1/${C.rr} = ${M.MULT}`], ['limit', $(M.MAXD)]] },
  shelf: { text: "Cuatro activos financieros, del más líquido al menos líquido. Es un orden para mostrar la disyuntiva, no datos medidos.", facts: () => M.ASSETS.map((a, i) => [`${i + 1}`, a.name]) },
  assetbars: { text: "Azul: liquidez, qué tan fácilmente el activo se convierte en dinero gastable sin pérdida. Rojo: riesgo y rendimiento esperado. Para ganar más, las personas aceptan menos liquidez y más riesgo.", facts: () => [["más líquido", M.ASSETS[0].name], ["mayor rendimiento esperado", M.ASSETS[3].name]] },
  pick: { text: "El activo que muestra la figura.", facts: s => { const k = M.assetsAt(M.U(s, 'assets')).k; return [['asset', k >= 0 ? M.ASSETS[k].name : '—']]; } },
  pricecurve: { text: `Lo que vale hoy un bono que paga ${$(Bd.face + Bd.coupon)} en un año, a cada tasa de mercado: ${$(Bd.face + Bd.coupon)} ÷ (1 + tasa). Baja cuando la tasa sube.`, facts: () => [["al 2%", $(P2, 2)], ["al 5%", $(Bd.face)], ["al 8%", $(P8, 2)]] },
  bondnow: { text: "El precio del bono antiguo a la tasa de mercado de hoy. Su precio se ajusta hasta que rinde la tasa de mercado, como cualquier bono nuevo.", facts: s => { const i = M.bondI(M.U(s, 'bond')); return [["tasa de mercado", pc(i, 1)], ['price', $(M.bondPrice(i), 2)], ["su rendimiento", pc(M.bondYield(M.bondPrice(i)), 1)]]; } },
  seesaw: { text: "Las tasas de interés y los precios de los bonos en un sube y baja: cuando uno sube, el otro baja.", facts: s => { const i = M.bondI(M.U(s, 'bond')); return [['rate', pc(i, 1)], ['price', $(M.bondPrice(i), 2)]]; } },
  nominal: { text: "La tasa nominal escrita en el préstamo: fija en dólares, sin importar cuál resulte ser la inflación.", facts: () => [["tasa nominal", pc(R.i)]] },
  inflation: { text: "La inflación real, variable; la línea marca la inflación que ambas partes esperaban cuando acordaron el préstamo.", facts: s => [['actual', pc(M.realPi(M.U(s, 'real')), 1)], ['expected', pc(R.pe)]] },
  realrate: { text: "La tasa real: la nominal menos la inflación real. Por debajo de la línea esperada, el prestamista pierde y el prestatario gana; por encima, al revés.", facts: s => { const pi = M.realPi(M.U(s, 'real')); return [["tasa real", pc(M.realRate(R.i, pi), 1)], ["tasa real esperada", pc(M.REAL_EXP)]]; } },
  mbase: { text: `La masa monetaria de EE. UU., del comunicado H.6 de la Reserva Federal de ${S.released}: ${S.month}, con ajuste estacional.`, facts: () => [['M1', bn(S.m1)], ['M2', bn(S.m2)]] },
  m1: { text: `M1: efectivo en poder del público, depósitos a la vista y otros depósitos líquidos, que desde ${M.FED.savingsInM1} incluyen los depósitos de ahorro.`, facts: () => [['currency', bn(S.cur)], ["depósitos a la vista", bn(S.dd)], ["otros depósitos líquidos", bn(S.old)], ['M1', bn(S.m1)]] },
  m2: { text: "M2: todo M1 (rojo), más depósitos a plazo pequeños y fondos del mercado de dinero minoristas, sin cuentas de retiro (azul): cuasidinero.", facts: () => [['M1', bn(S.m1)], ["añadido en M2", bn(S.rest)], ['M2', bn(S.m2)], ["proporción de M1", pc(M.M1_SHARE, 1)]] },
  tframe: { text: "Una cuenta T: activos a la izquierda, pasivos y capital contable a la derecha. Aquí, solo los cambios de un depósito.", facts: () => [['deposit', $(T.dep)], ["coeficiente de reservas", pc(T.rr)]] },
  liab: { text: "El depósito del cliente es un pasivo: el banco debe devolverlo a la vista.", facts: () => [["depósitos a la vista", `+${$(T.dep)}`]] },
  resv: { text: "El efectivo se convierte en reservas. La parte requerida se queda; el excedente se puede prestar y, cuando se presta, se convierte en un préstamo, un activo del banco.", facts: s => { const a = M.tacctAt(M.U(s, 'tacct')); return [['required', $(T.req)], ['excess', a.lend > 0.5 ? "$0 (prestado)" : $(T.exc)], ['loans', a.lend > 0.5 ? $(T.exc) : '$0']]; } },
  mmghost: { text: "Las curvas antes del desplazamiento.", facts: () => [["tasa antes", p2(M.MM_I0)]] },
  ms: { text: "Oferta monetaria: vertical, porque el banco central fija la cantidad sin importar la tasa de interés. Se desplaza a la derecha cuando la Fed compra bonos.", facts: () => [["tasa después de que MS se desplaza a la derecha", p2(I_LO)]] },
  md: { text: "Demanda de dinero: transacciones más demanda como activo. Tiene pendiente negativa porque la tasa de interés es el costo de oportunidad de mantener dinero; se desplaza con el nivel de precios y el PIB real.", facts: () => [["tasa después de que MD se desplaza a la derecha", p2(M.MM_IHI)]] },
  mmeq: { text: "Equilibrio: la tasa de interés nominal a la que las personas quieren mantener exactamente el dinero que hay.", facts: s => { const sh = MM.sh * M.mmShift(M.U(s, 'mm')); return [["MS o MD se desplazó en", sh.toFixed(2)]]; } },
  pmm: { text: "La Fed compra bonos: la oferta monetaria se desplaza a la derecha y la tasa de interés nominal baja.", facts: s => { const q = MM.q0 + MM.sh * M.policyAt(M.U(s, 'policy')).ms; return [["tasa de interés", p2(M.md(q))]]; } },
  pinv: { text: "Demanda de inversión: con una tasa de interés más baja, más proyectos valen la pena para pedir prestado. Un movimiento a lo largo de la curva, desde la tasa fijada en el mercado de dinero.", facts: () => [['at ' + p2(M.MM_I0), `$${M.inv(M.MM_I0).toFixed(1)} mil millones`], ['at ' + p2(I_LO), `$${M.inv(I_LO).toFixed(1)} mil millones`]] },
  pad: { text: "Más inversión (y consumo sensible a la tasa de interés) desplaza la DA a la derecha: el PIB real sube hacia el pleno empleo y el nivel de precios sube.", facts: s => { const y = M.eqY(M.AS.s0 * (1 - M.policyAt(M.U(s, 'policy')).ad)); return [["PIB real", `${y.toFixed(1)} (pleno empleo ${M.AS.yf})`], ["nivel de precios", M.srasP(y).toFixed(1)]]; } },
  rdemand: { text: "Demanda de reservas de los bancos: empinada donde las reservas son escasas, plana en la tasa IORB donde son amplias.", facts: () => [["tasa IORB", p2(RS.iorb)], ["después de una reducción", p2(RS.iorb - RS.cut)]] },
  rsupply: { text: "La oferta de reservas: la fija la Fed, sobre todo comprando y vendiendo valores. Vertical.", facts: () => [["escasas: tasa antes", p2(M.RS_LIM[0])]] },
  admin: { text: "Con reservas amplias, la Fed fija la tasa con sus tasas administradas: interés sobre los saldos de reservas (IORB) y la tasa de recompra inversa a un día (ON RRP) como piso, dentro del rango objetivo (sombreado).", facts: () => [["rango objetivo", `${p2(RS.rrp)}–${p2(RS.top)}`], ['IORB', p2(RS.iorb)], ["ON RRP", p2(RS.rrp)], ["después de una reducción", `−${RS.cut.toFixed(2)} cada uno`]] },
  ffr: { text: "La tasa de los fondos federales: donde la oferta de reservas se encuentra con la demanda.", facts: () => [["reservas escasas", `${p2(M.RS_LIM[2])} to ${p2(M.RS_LIM[1])}`], ["reservas abundantes", `${p2(RS.iorb)}, o ${p2(RS.iorb - RS.cut)} después del recorte`]] },
  lfs: { text: "Oferta de fondos prestables: el ahorro. Aumenta con la tasa de interés real.", facts: () => [["equilibrio antes", `${lfr(M.LF0.r)}, ${LFq(M.LF0.q)} mil millones`]] },
  lfd: { text: "Demanda de fondos prestables: endeudamiento para inversión y de un gobierno con déficit. Un déficit la desplaza a la derecha.", facts: () => [["endeudamiento por déficit", `${LFq(LF.def)} bn`], ["equilibrio después", `${lfr(M.LF1.r)}, ${LFq(M.LF1.q)} mil millones`]] },
  lfeq: { text: "Equilibrio: la tasa de interés real a la que el ahorro es igual al endeudamiento.", facts: s => { const e = M.lfEq(LF.def * M.lfShift(M.U(s, 'lf'))); return [["tasa real", lfr(e.r)], ['quantity', `${LFq(e.q)} bn`]]; } },
  crowd: { text: "Efecto expulsión: la inversión privada que se deja de hacer porque el endeudamiento del gobierno subió la tasa de interés real.", facts: () => [["endeudamiento privado antes", `${LFq(M.LF0.q)} bn`], ['after', `${LFq(M.LF_PRIV)} bn`], ["desplazado (efecto expulsión)", `${LFq(M.LF0.q - M.LF_PRIV)} bn`]] },
};
