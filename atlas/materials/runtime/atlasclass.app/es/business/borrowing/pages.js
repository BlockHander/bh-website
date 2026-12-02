// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const { money, pc } = M;
const m2 = v => money(v, 2);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam1 = (key, az = -3, el = 3) => ({ target: [ST[key] + 0.2, 0.2, 0], az, el, dist: 29 });
const cap = s => s[0].toUpperCase() + s.slice(1);
const P = M.PAY, S = M.SI, I = M.INC, L = M.LIFE, F = M.INF, G = M.GOAL, LN = M.LOAN, C = M.CARD;

const apyTable = tbl(['compounded', ...M.FREQ.map(([n]) => n)], [["APY con una APR de 6%", ...M.APYS.map(a => pc(a, 3))]]);
const dblTable = tbl(['rate', ...M.DBL.map(r => pc(r, 0))], [["regla del 72", ...M.DBL72.map(y => `${y} years`)], ['exactly', ...M.DBL.map(r => `${M.dblExact(r).toFixed(1)} years`)]]);
const vehTable = tbl(['', ...M.VEH.map(v => v.name)], [
  ['APY', ...M.VEH.map(v => pc(v.apy, 2))],
  ["mínimo para abrir", ...M.VEH.map(v => money(v.min))],
  ["comisión mensual", ...M.VEH.map(v => v.fee ? `${money(v.fee)} below ${money(v.waive)}` : 'none')],
  ['access', "retiro en cualquier momento", "retiro en cualquier momento, algunos cheques", `bloqueado ${M.VEH[2].lock} meses; penalización por retiro anticipado`],
  [`un año con ${money(M.VEH_BIG)}`, ...M.VEH.map(v => `${money(M.vehNet(v, M.VEH_BIG), 2)}`)],
  [`un año con ${money(M.VEH_SMALL)}`, ...M.VEH.map(v => `${M.vehNet(v, M.VEH_SMALL) < 0 ? '−' : ''}${money(Math.abs(M.vehNet(v, M.VEH_SMALL)), 2)}`)]]);
const kindTable = tbl(['loan', 'APR', `interés en el primer año sobre ${money(M.KIND_PRINC)}`], M.KINDS.map(([n, r, s]) => [`${n} (${s ? 'secured' : 'unsecured'})`, pc(r, 1), money(M.kindInt(r))]));
const tierTable = tbl(["puntaje FICO", ...M.TIERS.map(t => `${t[0]}–${t[1] - 1}`)], [['range', ...M.TIERS.map(t => t[2])], ["APR ofrecida", ...M.TIERS.map(t => pc(t[3], 0))]]);
const termTable = tbl(['term', "pago mensual", "interés total"], M.TERMS.map(t => [`${t.n} months`, m2(t.pay), m2(t.int)]));
const cardTable = tbl(['paying', "primer pago", "meses para liquidarlo", "interés total"], [
  [`el mínimo (${pc(C.minPct, 0)}, al menos ${money(C.floor)})`, m2(M.CARD_M1), `${M.CARD_MIN.months} (${Math.floor(M.CARD_MIN.months / 12)} años ${M.CARD_MIN.months % 12} meses)`, m2(M.CARD_MIN.interest)],
  [`${money(C.fixed)} al mes`, m2(C.fixed), `${M.CARD_FIX.months}`, m2(M.CARD_FIX.interest)]]);
const carTable = tbl(['', "pago inicial", 'borrowed', 'APR', "pago mensual", "interés total"], M.CAR_CASES.map(c => [c.name, money(c.down), money(c.P), pc(c.r, 0), m2(c.pay), m2(c.int)]));

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Ahorro y préstamos personales", sub: "interés ganado, interés pagado",
    body: `
      <p class="lede">El interés es el precio del dinero en el tiempo. Un ahorrador lo cobra; un prestatario lo paga. La misma aritmética funciona en ambos sentidos.</p>
      <p>La figura pone ${money(M.OPEN.d)} al mes en una cuenta que paga ${pc(M.OPEN.apr, 0)} al año, capitalizado mensualmente, durante ${M.OPEN.years} años. Los depósitos suman ${money(M.OPEN_IN)} (azul). El saldo llega a ${money(M.OPEN_END)}: los otros ${money(M.OPEN_INT)} son intereses (rojo), la mayoría intereses ganados sobre intereses anteriores.</p>
      <p>Al revés, el saldo de una tarjeta de crédito al ${pc(C.apr, 0)} crece del mismo modo contra el prestatario: pagar solo el mínimo de ${money(C.B)} toma ${Math.floor(M.CARD_MIN.months / 12)} años y cuesta ${money(M.CARD_MIN.interest)} en intereses.</p>
      <p>Este capítulo sigue a un consumidor por el sistema financiero: primero como <b>ahorrador</b>, eligiendo cuánto ahorrar y dónde guardarlo; luego como <b>prestatario</b>, eligiendo préstamos, construyendo crédito y manejando deudas.</p>
      <p>Esta es la Unidad 3, Parte 1 de AP Business with Personal Finance. Las Partes 1 y 2 de la Unidad 3 juntas valen entre el 25 y el 35% de la sección de opción múltiple, y la pregunta de respuesta abierta de Personal Finance pide leer las cifras de un hogar y recomendar cómo alcanza sus metas.</p>`,
    cam: cam1('open', -10, 6), lit: 'interest', look: {}, scene: 'open',
    fig: "Depósitos y los intereses que generan",
  },
  {
    kicker: '3.1', title: "Por qué la gente ahorra", sub: "ingresos, gastos y metas",
    body: `
      <p class="lede">La mayoría de los consumidores <b>ganan ingresos</b> trabajando para una organización: una empresa, una organización sin fines de lucro o un gobierno. Otros los obtienen del trabajo por cuenta propia, de propiedades en alquiler, de programas del gobierno, de inversiones o de cuentas de jubilación.</p>
      <p>El ingreso se gasta en productos que atienden problemas, necesidades y deseos, y lo que no se gasta puede <b>ahorrarse</b>. La figura divide el pago neto de un mes hipotético de ${money(P.net)}: ${money(P.spend)} gastados y ${money(M.SAVE)} ahorrados, el ${pc(M.SAVE_RATE, 0)}.</p>
      <p>La gente ahorra para:</p>
      <ul>
        <li><b>compras importantes en el futuro</b>: un auto, una casa, la matrícula universitaria;</li>
        <li><b>emergencias</b>: perder el empleo, una enfermedad, la reparación de un auto;</li>
        <li><b>la jubilación</b>: una fuente de ingresos cuando dejan de trabajar.</li>
      </ul>
      <p>Los ${money(M.SAVE)} se reparten entre las tres cada mes: ${P.goals.map(([n, a]) => `${money(a)} a la ${n}`).join(', ')}. Después de ${P.months} meses son ${P.goals.map(([n, a]) => `${money(a * P.months)}`).join(', ')}.</p>
      <p>Ahorrar con una meta en mente es más fácil que ahorrar lo que sobre: la meta fija un monto, una fecha y una razón para seguir.</p>`,
    cam: { target: [ST.save - 0.4, 0, 0], az: -8, el: 14, dist: 40 }, lit: 'saving', look: {}, scene: 'save',
    fig: "El sueldo de un mes y tres metas",
  },
  {
    kicker: '3.1', title: "Interés simple y compuesto", sub: "ahorrar construye un activo que gana",
    body: `
      <p class="lede">El dinero ahorrado es un <b>activo</b> personal, y puede ganar <b>intereses</b>: un pago del banco o de la cooperativa de crédito por el uso del dinero, y una fuente de ingresos actuales o futuros.</p>
      <p>El interés que gana un ahorrador depende de la <b>tasa de interés</b>, la <b>cantidad ahorrada</b>, el <b>tipo de instrumento de ahorro</b> (más adelante en este capítulo) y las <b>condiciones de la economía</b>, que suben y bajan las tasas.</p>
      <p>El <b>interés simple</b> se paga solo sobre el principal: ${money(S.P)} al ${pc(S.r, 0)} gana ${money(S.P * S.r)} cada año, ${money(M.SI_SIMPLE)} después de ${S.years} años.</p>
      <p>El <b>interés compuesto</b> se paga sobre todo el saldo, incluido el interés ya ganado. En el primer año ${money(S.P)} ganan ${money(S.P * S.r)}, hasta ${m2(M.SI_Y1)}; en el segundo ganan ${m2(M.SI_Y1 * S.r)}, hasta ${m2(M.SI_Y2)}. Después de ${S.years} años:</p>
      <div class="eq">${money(S.P)} × (1 + ${S.r})<sup>${S.years}</sup> = ${m2(M.SI_COMP)}</div>
      <p>En general, <i>A</i> = <i>P</i>(1 + <i>r</i>/<i>n</i>)<sup><i>nt</i></sup>, donde <i>P</i> es el principal, <i>r</i> la tasa anual, <i>n</i> el número de veces al año que se capitaliza el interés y <i>t</i> los años. La franja roja es el interés sobre interés: ${m2(M.SI_COMP - M.SI_SIMPLE)} al año ${S.years}. El tiempo hace casi todo el trabajo, por eso importa empezar temprano.</p>`,
    cam: cam1('interest'), lit: 'compound', look: {}, scene: 'interest',
    fig: "Simple frente a compuesto",
  },
  {
    kicker: '3.1', title: "APR, APY y el tiempo", sub: "cada cuánto se capitaliza el interés y cuánto tarda el dinero en duplicarse",
    body: `
      <p class="lede">La tasa de una cuenta puede expresarse de dos maneras. La <b>APR</b> (tasa porcentual anual) es la tasa anual antes de capitalizar. El <b>APY</b> (rendimiento porcentual anual) es lo que el saldo gana realmente en un año, con la capitalización incluida.</p>
      <div class="eq">APY = (1 + APR/<i>n</i>)<sup><i>n</i></sup> − 1</div>
      ${apyTable}
      <p>Cuanto más a menudo se capitaliza el interés, mayor es el APY para la misma APR. Las cuentas de ahorro y los certificados de depósito (CD) anuncian su APY, así que las ofertas se comparan directamente; los préstamos y las tarjetas de crédito se cotizan por APR.</p>
      <p>La <b>regla del 72</b> estima cuánto tarda el dinero en duplicarse: 72 dividido entre la tasa anual en porcentaje. La figura hace crecer ${money(S.P)} a tres tasas:</p>
      ${dblTable}
      <p>Duplicar la tasa reduce aproximadamente a la mitad el tiempo de duplicación. En una vida laboral la diferencia es grande: al ${pc(M.DBL[1], 0)} el dinero se duplica unas cuatro veces en ${4 * M.DBL72[1]} años, dieciséis veces el inicial; al ${pc(M.DBL[0], 0)}, solo dos.</p>`,
    cam: cam1('apy'), lit: 'r1', look: {}, scene: 'apy',
    fig: "Duplicarse al 3, 6 y 9 por ciento",
  },
  {
    kicker: '3.1', title: "Incentivos para ahorrar", sub: "planes automáticos, planes de jubilación, cuentas de ahorro para la salud",
    body: `
      <p class="lede">Los programas pueden hacer que ahorrar sea más fácil o más barato.</p>
      <ul>
        <li>Los <b>planes de ahorro automático</b> mueven una cantidad fija del ingreso al ahorro en cada período de pago, antes de que pueda gastarse.</li>
        <li>Los <b>planes de ahorro para la jubilación</b>, como un 401(k) del empleador o una IRA, permiten a las personas ahorrar en impuestos cuando ahorran para el retiro. Muchos empleadores añaden una <b>aportación equivalente</b> (matching).</li>
        <li>Las <b>cuentas de ahorro para la salud</b> (HSA) permiten a las personas ahorrar en impuestos sobre el dinero reservado para gastos de salud.</li>
      </ul>
      <p>En un caso hipotético, un trabajador pone ${money(I.contrib)} de cada cheque de pago en un plan de jubilación antes de impuestos. No se cobra impuesto sobre la renta del ${pc(I.tax, 0)} sobre esos ${money(I.contrib)}, así que el pago neto baja solo ${money(M.INC_TAKE)}: ${money(I.contrib)} − ${pc(I.tax, 0)} × ${money(I.contrib)}.</p>
      <p>El empleador iguala el ${pc(I.match, 0)} de la aportación, ${money(M.INC_MATCH)}. Así que ${money(M.INC_TOTAL)} van al ahorro por ${money(M.INC_TAKE)} de pago neto: casi ${(M.INC_TOTAL / M.INC_TAKE).toFixed(1)} dólares ahorrados por cada dólar al que se renuncia.</p>
      <p>Un aporte equivalente que no se aprovecha es dinero que se deja sobre la mesa, por eso un hogar con algo de margen en su presupuesto suele aportar al menos lo suficiente para obtener el aporte completo.</p>`,
    cam: cam1('incent'), lit: 'match', look: {}, scene: 'incent',
    fig: "Una aportación de $200",
  },
  {
    kicker: '3.1', title: "Obstáculos para ahorrar", sub: "ingresos, gastos y la mente",
    body: `
      <p class="lede">Algunos obstáculos para ahorrar tienen que ver con el dinero: los <b>ingresos irregulares</b> (trabajo estacional, trabajos por encargo, comisiones) o los <b>gastos recurrentes que superan los ingresos</b>, que no dejan nada para ahorrar.</p>
      <p>Otros son psicológicos:</p>
      <ul>
        <li><b>Gratificación instantánea</b>: una recompensa ahora se siente mayor que una más grande después.</li>
        <li><b>Compra impulsiva</b>: compras no planeadas que desplazan al plan.</li>
        <li><b>Inflación del estilo de vida</b>: el gasto sube cuando sube el ingreso, así que un aumento nunca se convierte en ahorro.</li>
      </ul>
      <p>La figura sigue a un trabajador hipotético que gana ${money(L.inc0)} al año, con aumentos del ${pc(L.g, 0)} anual. El gasto empieza en ${money(L.spend0)}. Si el gasto sigue el ritmo del ingreso (rojo), el trabajador ahorra ${money(L.inc0 - L.spend0)} el primer año y ${money(M.LIFE_SAVED_A)} en ${L.years} años. Si el gasto se limita a un crecimiento del ${pc(L.held, 0)} (azul), más o menos el ritmo de los precios, la mayor parte de cada aumento se ahorra: ${money(M.LIFE_SAVED_B)} en esos mismos ${L.years} años.</p>
      <p>Automatizar el ahorro, fijar metas y esperar antes de las compras no planeadas ayudan a contrarrestar estas fuerzas.</p>`,
    cam: cam1('barrier'), lit: 'lifestyle', look: {}, scene: 'barrier',
    fig: "Inflación del estilo de vida",
  },
  {
    kicker: '3.1', title: "Factores PESTEL y el ahorro", sub: "la economía, la inflación, los impuestos y la ley",
    body: `
      <p class="lede">Los factores externos al hogar cambian tanto cuánto vale ahorrar como lo difícil que es.</p>
      <p><b>Económicos.</b> La estabilidad y el desempeño de la economía afectan los ingresos y el costo de vida. En una economía débil las personas pueden perder ingresos; en una fuerte el costo de vida puede subir. Ambas cosas pueden dejar menos para ahorrar después de los gastos necesarios.</p>
      <p><b>La inflación</b>, una subida de los precios de bienes y servicios, erosiona el <b>poder adquisitivo</b> de los ahorros: los mismos dólares compran menos después. La figura mantiene ${money(F.P)} en una cuenta que paga ${pc(F.rate, 0)} mientras los precios suben ${pc(F.infl, 0)} al año. Después de ${F.years} años el saldo es ${money(M.INF_NOM)} (azul), pero compra lo que hoy compran ${money(M.INF_REAL)} (rojo). La pérdida esperada puede desalentar el ahorro o empujar a los ahorradores hacia instrumentos que pagan más.</p>
      <p><b>Políticos.</b> La política fiscal del gobierno puede fomentar el ahorro: las personas pueden excluir del ingreso gravable lo que aportan a cuentas designadas para la jubilación, la salud, el cuidado infantil u otros fines.</p>
      <p><b>Legales.</b> Los organismos del gobierno regulan las instituciones financieras, como los bancos comerciales y las cooperativas de crédito, para proteger a los consumidores y mantener la estabilidad de las instituciones. La FDIC asegura los depósitos en los bancos, la NCUA en las cooperativas de crédito, y la Consumer Financial Protection Bureau (Oficina para la Protección Financiera del Consumidor) hace cumplir la ley de finanzas del consumidor.</p>`,
    cam: cam1('pestel'), lit: 'real', look: {}, scene: 'pestel',
    fig: "Dólares y lo que compran",
  },
  {
    kicker: '3.1', title: "Un plan de ahorro", sub: "cuánto, para qué, para cuándo",
    body: `
      <p class="lede">Cuánto ahorra un consumidor depende de las <b>metas</b> personales y financieras y de los <b>ingresos y gastos</b> actuales. Es probable que las personas con metas definidas y menos obstáculos ahorren más.</p>
      <p>Un plan convierte una meta en una cantidad mensual. Un ahorrador hipotético quiere ${money(G.amt)} para el pago inicial de un auto en ${G.months} meses, en una cuenta que paga ${pc(G.apr, 0)} de APR capitalizado mensualmente. Con un interés de ${pc(G.apr, 0)} ÷ 12 al mes, el depósito de cada mes es</p>
      <div class="eq">${money(G.amt)} × <i>i</i> ÷ ((1 + <i>i</i>)<sup>${G.months}</sup> − 1) = ${m2(M.GOAL_DEP)}</div>
      <p>Los depósitos suman ${m2(M.GOAL_IN)} (azul); los intereses aportan ${m2(M.GOAL_INT)} (rojo). Sin intereses se necesitarían ${m2(G.amt / G.months)} al mes. Un plazo corto deja poco que hacer al interés: la mayor parte de una meta a corto plazo son los depósitos del propio ahorrador.</p>
      <p>Un <b>fondo de emergencia</b> suele ir primero. Una regla práctica común es de ${M.EMERG.lo} a ${M.EMERG.hi} meses de gastos esenciales: con ${money(M.EMERG.essentials)} al mes de gastos esenciales, de ${money(M.EMERG.lo * M.EMERG.essentials)} a ${money(M.EMERG.hi * M.EMERG.essentials)}, guardados donde se pueda acceder a ellos rápido y con seguridad.</p>
      <p>Luego el plan revisa el presupuesto: ¿pueden salir ${m2(M.GOAL_DEP)} al mes del ingreso después de los gastos? Si no, hay que cambiar el monto de la meta, su fecha o los gastos.</p>`,
    cam: cam1('plan'), lit: 'pdep', look: {}, scene: 'plan',
    fig: "Depósitos hacia una meta",
  },
  {
    kicker: '3.1', title: "Instrumentos de ahorro", sub: "cuentas de ahorro, cuentas del mercado monetario y certificados de depósito",
    body: `
      <p class="lede">Los consumidores eligen cómo y dónde guardar sus ahorros según cuánto ahorran, sus metas, su plazo, los factores PESTEL y los beneficios y costos de los <b>instrumentos de ahorro</b> que ofrecen los bancos y las cooperativas de crédito.</p>
      <ul>
        <li>Una <b>cuenta de ahorros</b> es una cuenta de depósito que normalmente paga intereses. Puede cobrar una comisión mensual.</li>
        <li>Una <b>cuenta del mercado monetario</b> es similar, pero puede exigir un depósito mínimo mayor, cobrar comisiones mensuales más altas, pagar una tasa más alta y dar acceso más fácil al efectivo.</li>
        <li>Un <b>certificado de depósito</b> (CD) normalmente paga la tasa más alta de los tres y no cobra comisión mensual, pero el dinero queda bloqueado un tiempo fijo, por lo general de un mes a cinco años, y suele exigirse un depósito mínimo mayor.</li>
      </ul>
      <p>Condiciones hipotéticas en un banco:</p>
      ${vehTable}
      <p>La disyuntiva: más interés viene con mínimos más altos o menos acceso. Con ${money(M.VEH_BIG)}, el CD gana más. Con ${money(M.VEH_SMALL)}, por debajo del mínimo de la cuenta del mercado monetario, sus comisiones superan sus intereses, y gana la cuenta de ahorros, a menos que el dinero pueda bloquearse.</p>
      <p>Los consumidores también sopesan el riesgo, la ubicación, la comodidad y la reputación. Las tres están <b>aseguradas a nivel federal</b>: si el banco quiebra, el depositante no pierde el depósito, hasta ${money(M.FDIC.limit)} por depositante, por banco, por categoría de titularidad. Quien tenga ${money(M.FDIC.bal)} a su nombre en un banco tiene ${money(M.FDIC_OVER)} sin asegurar.</p>`,
    cam: cam1('vehicles'), lit: 'v-mma', look: {}, scene: 'vehicles',
    fig: "Los intereses de un año, menos comisiones",
  },
  {
    kicker: '3.1', title: "Cuenta corriente, apps de pago y criptomonedas", sub: "dónde está el resto del dinero",
    body: `
      <p class="lede">El dinero que no se ahorra puede guardarse en <b>efectivo</b> o en una <b>cuenta corriente</b> (checking), una cuenta de depósito que también está asegurada a nivel federal.</p>
      <p>Las cuentas corrientes están hechas para transacciones frecuentes: depósitos, retiros, compras con tarjeta de débito y pagos. Normalmente pagan poco o ningún interés y pueden cobrar comisiones, como cuotas mensuales de mantenimiento y <b>comisiones por sobregiro</b> por gastar más que el saldo. Los consumidores eligen una según sus comisiones, su acceso (cajeros automáticos, banca en línea) y su comodidad para el gasto diario.</p>
      <p>Algunas personas guardan ahorros en:</p>
      <ul>
        <li><b>cuentas de pago móvil</b>, que hacen fácil gastar el dinero;</li>
        <li><b>cuentas de criptomonedas</b>, que los usuarios esperan que ganen valor como activo, aunque su precio también puede caer en picada.</li>
      </ul>
      <p>A menos que las ofrezca una institución financiera asegurada, estas <b>no están aseguradas a nivel federal</b> y normalmente no pagan intereses.</p>
      <p>La figura ubica dónde puede estar el dinero según qué tan fácil es acceder a él y cuánto interés paga: azul asegurado, rojo no. Ningún instrumento es el mejor en ambas cosas: a más acceso, menos interés. Un hogar suele repartir su dinero: la cuenta corriente para gastar, una cuenta de ahorros para el fondo de emergencia, CD o una cuenta del mercado monetario para el dinero que no necesitará pronto.</p>`,
    cam: cam1('access'), lit: 'uninsured', look: {}, scene: 'access',
    fig: "Acceso frente a interés",
  },
  {
    kicker: '3.2', title: "Por qué se pide prestado y quién presta", sub: "bancos, cooperativas de crédito y otros prestamistas",
    body: `
      <p class="lede">Los consumidores suelen pedir prestado para comprar bienes o servicios que cuestan más que su ingreso y ahorros actuales: un auto, una casa, la matrícula universitaria. También pueden pedir prestado para afrontar una emergencia, para mantener intactos sus ahorros mientras compran o por comodidad.</p>
      <p>Los <b>bancos comerciales</b> y las <b>cooperativas de crédito</b> prestan a consumidores, empresas, organizaciones sin fines de lucro y gobiernos con los depósitos que reciben de los ahorradores. En la figura, los depósitos entran de los ahorradores (azul) y salen como préstamos a los prestatarios (rojo). Los prestatarios pagan con intereses; el banco paga a los ahorradores una tasa menor y se queda con la diferencia.</p>
      <p>Con ${money(M.BANK.amt)} de depósitos prestados, un banco hipotético que paga ${pc(M.BANK.dep, 0)} y cobra ${pc(M.BANK.loan, 0)} paga a los ahorradores ${money(M.BANK_PAYS)} al año y cobra ${money(M.BANK_EARNS)}: un margen de ${money(M.BANK_SPREAD)} para cubrir sus costos, sus pérdidas por préstamos no pagados y su utilidad.</p>
      <p>Otros prestamistas:</p>
      <ul>
        <li><b>las compañías de tarjetas de crédito</b>;</li>
        <li><b>las tiendas minoristas</b>, con tarjetas de la tienda y financiamiento en la caja;</li>
        <li><b>los prestamistas hipotecarios</b>, para viviendas;</li>
        <li><b>los servicios financieros alternativos</b>: préstamos de día de pago (payday), servicios de cambio de cheques y adelantos de reembolsos de impuestos, que adelantan dinero a un costo alto.</li>
      </ul>`,
    cam: { target: [ST.lend, 0.4, -1], az: -6, el: 30, dist: 42 }, lit: 'bank', look: {}, scene: 'lend',
    fig: "Los depósitos se vuelven préstamos",
  },
  {
    kicker: '3.2', title: "Deuda garantizada y no garantizada", sub: "pasivo, interés y garantía",
    body: `
      <p class="lede">Pedir prestado crea un <b>pasivo</b> personal, o deuda. El préstamo debe pagarse con intereses.</p>
      <p>La tasa de interés y las condiciones de pago varían según:</p>
      <ul>
        <li>el <b>prestamista</b>;</li>
        <li>el <b>tipo de préstamo</b>;</li>
        <li>el <b>monto prestado</b>;</li>
        <li>el <b>historial crediticio</b> del prestatario.</li>
      </ul>
      <p>Los préstamos para cosas que pueden servir de <b>garantía</b> (collateral), como autos y casas, son <b>préstamos garantizados</b>: si el prestatario no paga, el prestamista puede quedarse con el auto o la casa. El prestamista arriesga menos, así que los préstamos garantizados normalmente cobran tasas más bajas que los préstamos generales al consumidor, que son <b>no garantizados</b>.</p>
      <p>APR hipotéticas para un prestatario con buen crédito:</p>
      ${kindTable}
      <p>Los mismos ${money(M.KIND_PRINC)} cuestan ${money(M.kindInt(M.KINDS[0][1]))} al año como hipoteca y ${money(M.kindInt(M.KINDS[3][1]))} como saldo de tarjeta de crédito. Esa diferencia es la razón por la que pagar una compra grande con tarjeta y arrastrar el saldo es una de las formas más caras de pedir prestado.</p>`,
    cam: cam1('secured'), lit: 'secured', look: {}, scene: 'secured',
    fig: "APR según el tipo de préstamo",
  },
  {
    kicker: '3.2', title: "Protección del consumidor", sub: "condiciones claras, cobranza justa, acceso igualitario",
    body: `
      <p class="lede">Las leyes de protección del consumidor exigen a los prestamistas indicar las condiciones del crédito de forma clara y explícita, regulan cómo se cobran las deudas y prohíben los préstamos discriminatorios.</p>
      <ul>
        <li>La <b>Truth in Lending Act</b> (Ley de Veracidad en los Préstamos, 1968) exige a los prestamistas revelar el costo del crédito antes de que el prestatario firme, en un recuadro estándar. Para un préstamo de auto hipotético de ${money(LN.P)} al ${pc(LN.apr, 0)} a ${LN.n} meses, la figura lo muestra: la <b>APR</b> ${pc(LN.apr, 2)}, el <b>cargo financiero</b> ${m2(M.LOAN_INT)}, el <b>monto financiado</b> ${m2(LN.P)} y el <b>total de pagos</b> ${m2(M.LOAN_TOTAL)}.</li>
        <li>La <b>Fair Debt Collection Practices Act</b> (Ley de Prácticas Justas de Cobro de Deudas, 1977) limita lo que pueden hacer los cobradores de deudas: sin acoso, amenazas ni declaraciones falsas, y sin llamadas a horas poco razonables.</li>
        <li>La <b>Equal Credit Opportunity Act</b> (Ley de Igualdad de Oportunidades de Crédito, 1974, ampliada en 1976) prohíbe a los prestamistas discriminar por raza, color, religión, origen nacional, sexo, estado civil o edad, o porque el ingreso provenga de asistencia pública.</li>
      </ul>
      <p>La divulgación hace comparables las ofertas: dos préstamos por el mismo monto pueden ponerse lado a lado por sus APR y cargos financieros, sean cuales sean sus comisiones y condiciones.</p>`,
    cam: { target: [ST.protect, -0.4, 0], az: -4, el: 14, dist: 37 }, lit: 'apr', look: {}, scene: 'protect',
    fig: "El recuadro de la Truth in Lending",
  },
  {
    kicker: '3.2', title: "Solvencia crediticia", sub: "cómo juzga un prestamista el riesgo de incumplimiento",
    body: `
      <p class="lede">Un prestamista corre el riesgo de que el prestatario <b>incumpla</b>: no pague el préstamo. Por eso los prestamistas prefieren prestar a personas que representan menos riesgo: poca deuda existente, ingresos y ahorros altos, y un historial de pagar los préstamos a tiempo.</p>
      <p>Para juzgar la <b>solvencia crediticia</b> de un prestatario, los prestamistas reúnen información sobre ingresos, ahorros y deudas existentes, y leen el <b>informe de crédito</b> del prestatario, el registro del uso pasado del crédito.</p>
      <p>Una medida es la <b>razón deuda-ingreso</b>: los pagos mensuales de deudas entre el ingreso bruto mensual. Un prestatario que paga ${money(M.DTI.debt)} al mes en deudas con ${money(M.DTI.gross)} al mes de ingresos tiene una razón de ${pc(M.DTI_R, 0)}. Cuanto más baja, más margen tiene el prestatario para asumir un nuevo pago.</p>
      <p>Los prestamistas dispuestos a prestar a prestatarios de mayor riesgo cobran tasas más altas. La figura muestra tasas hipotéticas de préstamos de auto según los rangos de puntaje FICO:</p>
      ${tierTable}
      <p>Los servicios financieros alternativos prestan a los prestatarios más riesgosos, al costo más alto. Un préstamo de día de pago con una comisión de ${money(M.PAYDAY.fee)} por cada ${money(M.PAYDAY.per)} prestados durante ${M.PAYDAY.days} días cuesta una APR de ${M.PAYDAY.fee} ÷ ${M.PAYDAY.per} × 365 ÷ ${M.PAYDAY.days} = ${pc(M.PAYDAY_APR, 0)}.</p>`,
    cam: cam1('credit'), lit: 'you', look: {}, scene: 'credit',
    fig: "Un mejor puntaje, una tasa más baja",
  },
  {
    kicker: '3.2', title: "Informes y puntajes de crédito", sub: "lo que registran las agencias y quién lo ve",
    body: `
      <p class="lede">Las <b>agencias de crédito</b> (agencias de informes de crédito) crean los informes de crédito. Las tres agencias nacionales son Equifax, Experian y TransUnion.</p>
      <p>Reúnen información cada vez que un consumidor trata con una institución financiera: abrir una cuenta, pedir un préstamo bancario, solicitar una tarjeta de crédito, hacer un pago (o no hacerlo). Un informe enumera las cuentas del consumidor, sus saldos, límites de crédito, historial de pagos y solicitudes recientes de crédito.</p>
      <p>Un informe incluye, o es la base de, un <b>puntaje de crédito</b> que resume el uso pasado del crédito del consumidor. El más usado, el puntaje FICO, va de 300 a 850. Los pesos generales de FICO para sus cinco factores:</p>
      <ul>${M.FICO.map(([n, w]) => `<li><b>${n}</b>: ${pc(w, 0)}</li>`).join('')}</ul>
      <p>Los “montos adeudados” incluyen la <b>utilización del crédito</b>: saldos entre límites de crédito. Un saldo de ${money(M.UTIL.bal)} con un límite de ${money(M.UTIL.limit)} es una utilización de ${pc(M.UTIL_R, 0)}; pagarlo reduce la razón y tiende a subir el puntaje.</p>
      <p>Los informes pueden compartirse con posibles <b>prestamistas</b>, <b>empleadores</b>, <b>arrendadores</b>, <b>compañías de seguros</b> y <b>agencias del gobierno</b>. Los consumidores pueden obtener gratis sus propios informes de cada agencia, hasta una vez por semana, en AnnualCreditReport.com y disputar los errores que contengan.</p>`,
    cam: { target: [ST.score, 0.2, 0], az: -3, el: 4, dist: 31 }, lit: 'f0', look: {}, scene: 'score',
    fig: "Qué forma un puntaje FICO",
  },
  {
    kicker: '3.2', title: "Pagos de un préstamo", sub: "amortización y el peso de la deuda",
    body: `
      <p class="lede">Un préstamo <b>amortizado</b> se paga en cuotas mensuales iguales. Cada pago cubre primero los intereses del mes sobre el saldo que aún se debe; el resto reduce el principal.</p>
      <div class="eq">pago = <i>P</i> × <i>i</i> ÷ (1 − (1 + <i>i</i>)<sup>−<i>n</i></sup>)</div>
      <p>con <i>P</i> el monto prestado, <i>i</i> la APR ÷ 12 y <i>n</i> el número de meses. Para ${money(LN.P)} al ${pc(LN.apr, 0)} a ${LN.n} meses el pago es ${m2(M.LOAN_PAY)}. El interés del primer mes es ${money(LN.P)} × ${pc(LN.apr, 0)} ÷ 12 = ${m2(M.LOAN_FIRST.int)}, así que solo ${m2(M.LOAN_FIRST.prin)} reducen el saldo; en el último pago, el interés es ${m2(M.LOAN_LAST.int)}. En total el prestatario paga ${m2(M.LOAN_TOTAL)}, de los cuales ${m2(M.LOAN_INT)} son intereses.</p>
      <p><b>Las deudas mayores y las tasas más altas exigen pagos mensuales más altos</b>: con el doble del préstamo, ${m2(M.LOAN_X2)} al mes; el mismo préstamo al ${pc(M.LOAN_HI.apr, 0)}, ${m2(M.LOAN_HI.pay)}. Un plazo más largo baja el pago pero sube el interés total:</p>
      ${termTable}
      <p>Los niveles altos de deuda perjudican las finanzas de un hogar: los pagos se llevan ingresos que podrían ahorrarse o gastarse en otros gastos. Los prestatarios pueden tener dificultades para pagar cuando pierden ingresos o cuando los pagos superan lo que pueden permitirse.</p>`,
    cam: { target: [ST.loan + 0.1, 0, 0], az: -3, el: 3, dist: 42 }, lit: 'lint', look: {}, scene: 'loan',
    fig: "Cada pago y el saldo",
  },
  {
    kicker: '3.2', title: "Tarjetas de crédito", sub: "pagos mínimos y pagar primero la deuda de tasa alta",
    body: `
      <p class="lede">Una tarjeta de crédito es un préstamo rotativo: el titular puede pedir prestado hasta un límite, pagar y volver a pedir prestado. Un saldo que se arrastra más allá de la fecha de vencimiento paga intereses, normalmente a una tasa alta y sin garantía.</p>
      <p>La tarjeta solo pide un <b>pago mínimo</b>. Para un saldo hipotético de ${money(C.B)} con una APR de ${pc(C.apr, 0)} (${pc(M.CARD_I, 0)} al mes), con un mínimo de ${pc(C.minPct, 0)} del saldo o ${money(C.floor)}, lo que sea mayor, y sin compras nuevas:</p>
      ${cardTable}
      <p>El interés del primer mes es ${money(M.CARD_INT1)}, así que la mayor parte de un mínimo de ${m2(M.CARD_M1)} se va en intereses, y a medida que baja el saldo también baja el mínimo. Pagar ${money(C.fixed)} al mes lo liquida en ${M.CARD_FIX.months} meses y ahorra ${m2(M.CARD_MIN.interest - M.CARD_FIX.interest)} en intereses.</p>
      <p>Los prestatarios manejan el impacto de la deuda manteniendo un puntaje de crédito alto, buscando mejores condiciones y <b>pagando la deuda de interés alto</b>, como los saldos de tarjetas de crédito, <b>lo más rápido posible</b>. Con varias deudas, poner el dinero extra en la de tasa más alta primero (el método de la <b>avalancha</b>) cuesta menos interés.</p>`,
    cam: cam1('card'), lit: 'minpay', look: {}, scene: 'card',
    fig: "El mínimo frente a $150 al mes",
  },
  {
    kicker: '3.2', title: "Mejores condiciones y una salida", sub: "puntajes de crédito, pagos iniciales, alivio de deudas",
    body: `
      <p class="lede">Un consumidor puede mejorar su puntaje de crédito <b>pagando las cuentas a tiempo</b>, <b>liquidando la deuda existente</b> y <b>usando poco las tarjetas de crédito</b>.</p>
      <p>Mejores condiciones (tasas y comisiones más bajas) vienen de un mejor puntaje, de <b>comparar ofertas</b> de varios prestamistas y de un <b>pago inicial</b> en una compra importante como un auto o una casa: ingresos o ahorros pagados sobre el precio, de modo que se pide prestado menos y el prestamista arriesga menos. Un auto hipotético de ${money(M.CAR.price)} a ${M.CAR.n} meses:</p>
      ${carTable}
      <p>Un mejor puntaje ahorra ${money(M.CAR_CASES[0].int - M.CAR_CASES[1].int)} en intereses; un pago inicial del ${pc(M.CAR.down, 0)} además ahorra ${money(M.CAR_CASES[1].int - M.CAR_CASES[2].int)} más y baja el pago en ${m2(M.CAR_CASES[1].pay - M.CAR_CASES[2].pay)} al mes.</p>
      <p>La deuda inmanejable tiene consecuencias: cargos por mora, cobranza, un puntaje en caída y propiedades embargadas, como un auto recuperado por el prestamista. Los prestatarios pueden buscar <b>asistencia para manejar la deuda</b>, por ejemplo de un consejero de crédito sin fines de lucro que organiza un solo pago mensual, a veces con tasas más bajas.</p>
      <p>Como último recurso, la <b>quiebra</b> es un proceso legal que elimina algunas deudas y establece un plan de pago para otras: el Capítulo 7 vende algunos activos y cancela la mayoría de las deudas restantes; el Capítulo 13 fija un plan de pago de tres a cinco años. Algunas deudas, como la mayoría de los préstamos estudiantiles y la manutención de menores, normalmente sobreviven a ella, y una quiebra puede permanecer en un informe de crédito hasta diez años.</p>`,
    cam: cam1('terms'), lit: 'tint', look: {}, scene: 'terms',
    fig: "El costo de un auto",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const c = s => M.clk(s);
const yrOf = (s, n, a = 0.04, b = 0.8) => n * M.grow(c(s), a, b);
export const PLATES = {
  deposits: { text: `${money(M.OPEN.d)} depositados cada mes: ${money(M.OPEN.d * 12)} al año. Cada barra es el saldo al final de un tramo de ${M.OPEN.step} años, y la parte azul son los depósitos que contiene.`, facts: s => { const y = yrOf(s, M.OPEN.years); return [['year', y.toFixed(1)], ["depositado hasta ahora", money(M.openIn(y))]]; } },
  interest: { text: "Intereses: pagados sobre los depósitos y sobre los intereses ya ganados. Después de unos 25 años superan a los depósitos.", facts: s => { const y = yrOf(s, M.OPEN.years); return [["interés hasta ahora", money(M.openBal(y) - M.openIn(y))], [`después de ${M.OPEN.years} años`, money(M.OPEN_INT)]]; } },
  balance: { text: `El saldo: depósitos más intereses, con una APR de ${pc(M.OPEN.apr, 0)} capitalizada mensualmente.`, facts: s => { const y = yrOf(s, M.OPEN.years); return [['balance', money(M.openBal(y))], [`después de ${M.OPEN.years} años`, money(M.OPEN_END)]]; } },
  pay: { text: "Pago neto: lo que queda de los ingresos después de impuestos y otras deducciones.", facts: () => [["al mes", money(P.net)]] },
  spend: { text: "Gasto en necesidades y deseos. Todo lo que no se gasta puede ahorrarse.", facts: () => [["al mes", money(P.spend)], ['share', pc(P.spend / P.net, 0)]] },
  saving: { text: "La parte del sueldo de cada mes que se aparta, dividida entre tres metas.", facts: () => [["al mes", money(M.SAVE)], ["proporción del pago neto", pc(M.SAVE_RATE, 0)], ...P.goals.map(([n, a]) => [n, money(a)])] },
  ...Object.fromEntries(P.goals.map(([n, a], i) => [`g${i}`, { text: `Ahorros hacia el ${n}, que crecen mes a mes. El vaso es un año de ahorro.`, facts: s => { const m = Math.min(P.months, Math.floor(P.months * M.grow(c(s), 0.03, 0.85) + 1e-6)); return [["al mes", money(a)], ["ahorrado hasta ahora", money(a * m)], [`después de ${P.months} meses`, money(a * P.months)]]; } }])),
  simple: { text: `Interés simple: ${pc(S.r, 0)} de los ${money(S.P)} originales cada año, nunca de los intereses.`, facts: s => { const y = yrOf(s, S.years); return [['year', y.toFixed(1)], ['balance', m2(M.simple(S.P, S.r, y))]]; } },
  compound: { text: `Interés compuesto: ${pc(S.r, 0)} de todo el saldo cada año, intereses incluidos.`, facts: s => { const y = yrOf(s, S.years); return [['year', y.toFixed(1)], ['balance', m2(M.fv(S.P, S.r, 1, y))]]; } },
  ioi: { text: "Interés ganado sobre intereses anteriores: la diferencia entre compuesto y simple.", facts: s => { const y = yrOf(s, S.years); return [["brecha actual", m2(M.fv(S.P, S.r, 1, y) - M.simple(S.P, S.r, y))], [`al año ${S.years}`, m2(M.SI_COMP - M.SI_SIMPLE)]]; } },
  ...Object.fromEntries(M.DBL.map((r, i) => [`r${i}`, { text: `${money(S.P)} creciendo al ${pc(r, 0)} anual, capitalizado anualmente.`, facts: () => [["regla del 72", `${M.DBL72[i]} years`], ["tiempo exacto de duplicación", `${M.dblExact(r).toFixed(2)} years`], ["después de 24 años", m2(S.P * (1 + r) ** 24)]] }])),
  take: { text: "El dinero propio del trabajador: la aportación menos el impuesto sobre la renta que ahorra. Es lo que baja el pago neto.", facts: () => [['contribution', money(I.contrib)], ["el pago neto baja", money(M.INC_TAKE)]] },
  taxsave: { text: `Impuesto sobre la renta no pagado: la aportación se excluye del ingreso gravable, a una tasa de ${pc(I.tax, 0)}.`, facts: () => [["impuesto ahorrado", money(M.INC_TAXSAVE)]] },
  match: { text: `La aportación equivalente del empleador: ${pc(I.match, 0)} de lo que pone el trabajador.`, facts: () => [['match', money(M.INC_MATCH)], ["total ahorrado", money(M.INC_TOTAL)], ["ahorrado por cada $1 al que se renuncia", `$${(M.INC_TOTAL / M.INC_TAKE).toFixed(2)}`]] },
  income: { text: `Ingreso: ${money(L.inc0)} al año, con aumentos de ${pc(L.g, 0)} al año.`, facts: s => { const y = yrOf(s, L.years); return [['year', y.toFixed(1)], ['income', money(M.lifeInc(y))]]; } },
  lifestyle: { text: "Gasto que sube con cada aumento: inflación del estilo de vida. La franja roja es lo que se ahorra.", facts: s => { const y = yrOf(s, L.years); return [['spending', money(M.lifeA(y))], ["ahorro de este año", money(M.lifeInc(y) - M.lifeA(y))], [`ahorrado en ${L.years} años`, money(M.LIFE_SAVED_A)]]; } },
  held: { text: `Gasto limitado a un crecimiento de ${pc(L.held, 0)}. La franja azul es lo que los aumentos suman al ahorro.`, facts: s => { const y = yrOf(s, L.years); return [['spending', money(M.lifeB(y))], ["ahorro de este año", money(M.lifeInc(y) - M.lifeB(y))], [`ahorrado en ${L.years} años`, money(M.LIFE_SAVED_B)]]; } },
  nominal: { text: `El saldo en dólares: ${money(F.P)} que ganan ${pc(F.rate, 0)} al año.`, facts: s => { const y = yrOf(s, F.years); return [['year', y.toFixed(1)], ['balance', money(M.infNom(y))]]; } },
  real: { text: `Lo que compra el saldo, en dólares de hoy, con precios que suben ${pc(F.infl, 0)} al año.`, facts: s => { const y = yrOf(s, F.years); return [["poder adquisitivo", money(M.infReal(y))], [`después de ${F.years} años`, money(M.INF_REAL)]]; } },
  lost: { text: "Poder adquisitivo perdido: los precios suben más rápido que el interés ganado.", facts: s => { const y = yrOf(s, F.years); return [["perdido hasta ahora", money(M.infNom(y) - M.infReal(y))]]; } },
  pdep: { text: "Los depósitos del propio ahorrador, uno al mes.", facts: s => { const m = Math.floor(yrOf(s, G.months) + 1e-6); return [['deposit', m2(M.GOAL_DEP)], ["depositado hasta ahora", m2(M.GOAL_DEP * m)]]; } },
  pint: { text: `Intereses con una APR de ${pc(G.apr, 0)}, capitalizados mensualmente, sobre el saldo.`, facts: s => { const m = Math.floor(yrOf(s, G.months) + 1e-6); return [["interés hasta ahora", m2(M.goalBal(m) - M.GOAL_DEP * m)], [`después de ${G.months} meses`, m2(M.GOAL_INT)]]; } },
  goal: { text: "La meta: un pago inicial para un auto.", facts: () => [['amount', money(G.amt)], ['time', `${G.months} months`], ["depósito necesario", `${m2(M.GOAL_DEP)} al mes`]] },
  ...Object.fromEntries(M.VEH.map(v => [`v-${v.key}`, { text: `Un ${v.name}: los intereses de un año menos comisiones, con ${money(M.VEH_BIG)} y con ${money(M.VEH_SMALL)}.`, facts: () => [['APY', pc(v.apy, 2)], ["mínimo para abrir", money(v.min)], ["comisión mensual", v.fee ? `${money(v.fee)} below ${money(v.waive)}` : 'none'], [`on ${money(M.VEH_BIG)}`, m2(M.vehNet(v, M.VEH_BIG))], [`on ${money(M.VEH_SMALL)}`, `${M.vehNet(v, M.VEH_SMALL) < 0 ? '−' : ''}${m2(Math.abs(M.vehNet(v, M.VEH_SMALL)))}`]] }])),
  insured: { text: `Depósitos asegurados a nivel federal: una cuenta corriente, cuenta de ahorros, cuenta del mercado monetario o CD en un banco o cooperativa de crédito asegurados, hasta ${money(M.FDIC.limit)} por depositante, por institución, por categoría de titularidad.`, facts: () => M.SPOTS.filter(p => p.ins).map(p => [p.name, 'insured']) },
  uninsured: { text: "Sin seguro federal, y normalmente sin pagar intereses: efectivo, saldos en cuentas de pago móvil y criptomonedas, a menos que estén en una institución asegurada.", facts: () => M.SPOTS.filter(p => !p.ins).map(p => [p.name, "no asegurado"]) },
  savers: { text: "Los ahorradores depositan dinero y cobran intereses por él.", facts: () => [["tasa pagada", pc(M.BANK.dep, 0)], [`un año con ${money(M.BANK.amt)}`, money(M.BANK_PAYS)]] },
  borrowers: { text: "Los prestatarios reciben préstamos y los pagan con intereses.", facts: () => [["tasa cobrada", pc(M.BANK.loan, 0)], [`un año con ${money(M.BANK.amt)}`, money(M.BANK_EARNS)]] },
  bank: { text: "Un banco o cooperativa de crédito presta los depósitos que recibe. El margen entre las tasas cubre sus costos, pérdidas y utilidad.", facts: () => [['spread', money(M.BANK_SPREAD)], ["sobre depósitos de", money(M.BANK.amt)]] },
  others: { text: "Otros prestamistas: compañías de tarjetas de crédito, tiendas minoristas, prestamistas hipotecarios y servicios financieros alternativos (préstamos de día de pago, cambio de cheques, adelantos de reembolsos de impuestos), en gris.", facts: () => M.LENDERS.map(n => [n, '']) },
  secured: { text: "Préstamos garantizados, respaldados por una garantía (collateral): el prestamista puede quedarse con la casa o el auto si el préstamo no se paga.", facts: () => M.KINDS.filter(k => k[2]).map(([n, r]) => [n, pc(r, 1)]) },
  unsecured: { text: "Préstamos no garantizados, respaldados solo por la promesa del prestatario, por lo que cobran más.", facts: () => M.KINDS.filter(k => !k[2]).map(([n, r]) => [n, pc(r, 1)]) },
  apr: { text: "Tasa porcentual anual (APR): el costo del crédito como una tasa anual, comisiones incluidas. La cifra con la que se comparan las ofertas.", facts: () => [['APR', pc(LN.apr, 2)]] },
  fincharge: { text: "Cargo financiero: el monto en dólares que costará el crédito, todos los intereses y comisiones.", facts: () => [["cargo financiero", m2(M.LOAN_INT)]] },
  financed: { text: "Monto financiado: el crédito realmente otorgado.", facts: () => [["monto financiado", m2(LN.P)]] },
  totalpay: { text: "Total de pagos: lo que habrá pagado el prestatario tras cada pago programado.", facts: () => [['payments', `${LN.n} × ${m2(M.LOAN_PAY)}`], ['total', m2(M.LOAN_TOTAL)]] },
  laws: { text: "Leyes federales de crédito al consumidor: la Truth in Lending Act (1968), la Equal Credit Opportunity Act (1974) y la Fair Debt Collection Practices Act (1977).", facts: () => [["revelar las condiciones", "Truth in Lending Act"], ["cobrar con justicia", "Fair Debt Collection Practices Act"], ["sin discriminación", "Equal Credit Opportunity Act"]] },
  tiers: { text: "APR hipotéticas de préstamos de auto según los cinco rangos de puntaje FICO: cuanto más riesgoso el prestatario, más alta la tasa.", facts: () => M.TIERS.map(t => [`${t[2]} (${t[0]}–${t[1] - 1})`, pc(t[3], 0)]) },
  you: { text: "Un prestatario que sube por los rangos de puntaje.", facts: s => { const sc = 300 + 549 * M.grow(c(s), 0.04, 0.8), t = M.TIERS.find(x => sc < x[1]) || M.TIERS.at(-1); return [['score', `${Math.round(sc)}`], ['range', t[2]], ["APR ofrecida", pc(t[3], 0)]]; } },
  ...Object.fromEntries(M.FICO.map(([n, w], i) => [`f${i}`, { text: `${cap(n)}: ${["si las cuentas pasadas se pagaron a tiempo; los pagos atrasados, las cobranzas y las quiebras cuentan en contra", "cuánto se debe y qué parte del crédito disponible se usa", "cuánto tiempo llevan abiertas las cuentas", "cuántas cuentas se abrieron o solicitaron recientemente", "la variedad de crédito: tarjetas, préstamos a plazos, una hipoteca"][i]}.`, facts: () => [['weight', pc(w, 0)]] }])),
  lprin: { text: "La parte de cada pago que reduce el saldo. Pequeña al principio, crece a medida que el interés se reduce.", facts: s => { const r = M.LS.rows[Math.max(0, Math.ceil(yrOf(s, LN.n)) - 1)]; return [['month', `${r.k}`], ['principal', m2(r.prin)]]; } },
  lint: { text: `Interés: la APR ÷ 12 sobre el saldo que aún se debe, ${pc(M.LOAN_I, 3)} al mes.`, facts: s => { const r = M.LS.rows[Math.max(0, Math.ceil(yrOf(s, LN.n)) - 1)]; return [['month', `${r.k}`], ['interest', m2(r.int)], ["en total", m2(M.LOAN_INT)]]; } },
  lbal: { text: "El saldo adeudado, que baja despacio al principio y más rápido a medida que más de cada pago va al principal.", facts: s => { const r = M.LS.rows[Math.max(0, Math.ceil(yrOf(s, LN.n)) - 1)]; return [["después del mes", `${r.k}`], ['balance', m2(r.bal)]]; } },
  minpay: { text: `Pagando solo el mínimo: ${pc(C.minPct, 0)} del saldo, al menos ${money(C.floor)}. A medida que baja el saldo, baja también el pago.`, facts: () => [['months', `${M.CARD_MIN.months}`], ["interés total", m2(M.CARD_MIN.interest)]] },
  fixpay: { text: `Pagando ${money(C.fixed)} cada mes.`, facts: () => [['months', `${M.CARD_FIX.months}`], ["interés total", m2(M.CARD_FIX.interest)]] },
  down: { text: "Un pago inicial con ahorros: menos que pedir prestado y menos interés.", facts: () => M.CAR_CASES.map(k => [k.name, money(k.down)]) },
  borrowed: { text: "El monto prestado: el precio menos el pago inicial.", facts: () => M.CAR_CASES.map(k => [k.name, money(k.P)]) },
  tint: { text: `Los intereses pagados en ${M.CAR.n} meses.`, facts: () => M.CAR_CASES.map(k => [k.name, `${m2(k.int)} at ${pc(k.r, 0)}`]) },
};
