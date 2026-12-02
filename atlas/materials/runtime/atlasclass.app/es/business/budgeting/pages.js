// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const usd = v => '$' + v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const usd0 = v => '$' + Math.round(v).toLocaleString('en-US');
const pc = (v, n = 1) => `${+(v * 100).toFixed(n)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam1 = (key, az = -3, el = 3) => ({ target: [ST[key] + 0.2, 0.2, 0], az, el, dist: 29 });
const camP = (key, el = 16, y = 0, dist = 28) => ({ target: [ST[key], y, 0], az: -6, el, dist });

const [A, Bp] = M.PLANS, [ana, ben] = M.SAVERS;
const stubTable = tbl(['line', "este cheque de pago", 'kind'], [["pago bruto", usd(M.GROSS), ''],
  ...M.STUB.map(([n, v, k]) => [n, `−${usd(v)}`, k === 'pre' ? "voluntaria, antes de impuestos" : 'mandatory']), ["<b>pago neto</b>", `<b>${usd(M.NET)}</b>`, '']]);
const bracketTable = tbl(["ingreso gravable", "tasa sobre los dólares dentro del tramo"], M.BRACKETS.map(([lo, r], i) => [i + 1 < M.BRACKETS.length ? `${usd0(lo)} to ${usd0(M.BRACKETS[i + 1][0])}` : `over ${usd0(lo)}`, pc(r, 0)]));
const egTax = x => M.BRACKETS.map(([lo, r], i) => { const hi = i + 1 < M.BRACKETS.length ? M.BRACKETS[i + 1][0] : Infinity; return x > lo ? `${pc(r, 0)} × ${usd0(Math.min(x, hi) - lo)}` : null; }).filter(Boolean).join(' + ');
const [x1, x2] = M.BR_EG;
const budgetTable = tbl(['line', "$ al mes", '', ''], [...M.BUDGET.map(([n, v, k, f]) => [n, usd0(v), k, f]), ['saving', usd(M.SAVE), '', ''], ["<b>pago neto</b>", `<b>${usd(M.MONTH_NET)}</b>`, '', '']]);
const planTable = tbl(['', "primas al año", 'deductible', "sin facturas", `${usd0(M.DED_CROSS)} en facturas`, `${usd0(3000)} en facturas`],
  M.PLANS.map(p => [p.name, usd0(12 * p.prem), usd0(p.ded), usd0(M.planCost(p, 0)), usd0(M.planCost(p, M.DED_CROSS)), usd0(M.planCost(p, 3000))]));
const loanTable = tbl(['offer', "costo de $400 por 14 días", "como tasa anual"], M.LOANS.map(l => [l.name, usd(M.loanCost(l)), pc(M.loanApr(l), 0)]));
const collegeTable = tbl(["pagado por", "$ al año"], [...M.COLLEGE.map(([n, v]) => [n, usd0(v)]), ["<b>costo de un año</b>", `<b>${usd0(M.COLLEGE_COST)}</b>`]]);
const mortTable = tbl(['', "pago mensual", 'payments', "interés total"], [[`${M.MORT.terms[0]} years`, usd(M.PAY30), 360, usd0(M.INT30)], [`${M.MORT.terms[1]} years`, usd(M.PAY15), 180, usd0(M.INT15)]]);
const assetTable = tbl(['asset', 'risk', "rendimiento esperado"], M.ASSETS.map(a => [a.name, a.insured ? "ninguno: asegurado" : `±${a.risk} puntos`, `${a.ret}%`]));
const pathTable = tbl(["después del año", ...[3, 10].map(String)], [['stocks', ...[3, 10].map(y => usd0(M.PATHS[0][y]))], ['bonds', ...[3, 10].map(y => usd0(M.PATHS[1][y]))], ["mezcla 60/40", ...[3, 10].map(y => usd0(M.PATHS[2][y]))]]);
const PCT_STOCK_FALL = 1 - M.PATHS[0][3] / M.PATHS[0][2], PCT_MIX_FALL = 1 - M.PATHS[2][3] / M.PATHS[2][2];

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Metas personales, presupuesto e inversión", sub: "de un cheque de pago a un plan",
    body: `
      <p class="lede">Las metas de largo plazo de un hogar, un título, una casa, una jubilación, un regalo, se pagan con los cheques de pago: después de impuestos, después de los gastos y después de que el tiempo haya hecho su trabajo sobre lo ahorrado.</p>
      <p>Este capítulo sigue a una trabajadora hipotética, Maya, desde su talón de pago hasta su plan. Primero, lo que se descuenta de su pago antes de que lo vea: los impuestos sobre el ingreso y la nómina, y los beneficios que elige. Luego, lo que hace con el resto: un presupuesto, un seguro contra las pérdidas que no podría absorber y ahorros invertidos para metas que están a décadas de distancia.</p>
      <p>La figura muestra por qué importa el orden. ${ana.name} ahorra ${usd0(M.CMP.per)} al año de los ${ana.from} a los ${ana.to - 1} y luego se detiene; ${ben.name} ahorra lo mismo de los ${ben.from} a los ${ben.to - 1}. Con un ${pc(M.CMP.rate, 0)} anual hipotético, ${ana.name} aporta ${usd0(M.PUT_IN[0])} y tiene ${usd0(M.AT65[0])} a los ${M.CMP.end}; ${ben.name} aporta ${usd0(M.PUT_IN[1])} y tiene ${usd0(M.AT65[1])}. Diez años tempranos superan a treinta tardíos.</p>
      <p>Esta es la Unidad 5 de AP Business with Personal Finance. No entra en el examen AP y puede enseñarse después de este. Incluye el <b>Financial Advisor Project</b>: actuando como asesores de un hogar ficticio, los estudiantes analizan sus ingresos, impuestos, gastos, seguros e inversiones, y recomiendan un plan para sus metas de educación, vivienda, jubilación y donaciones.</p>
      <p>Cada persona, plan, tasa y rendimiento de este capítulo es hipotético, a menos que se indique una fuente. Nada de lo que aquí aparece es un consejo sobre qué comprar.</p>`,
    cam: cam1('compound', -12, 8), lit: 'ana', look: {}, scene: 'compound',
    fig: "Diez años tempranos, treinta tardíos",
  },
  {
    kicker: '5.1', title: "Los impuestos que pagan las personas", sub: "sobre el ingreso, ganancias de capital, nómina, propiedad, ventas",
    body: `
      <p class="lede">Las personas pagan impuestos a los gobiernos federal, estatal y local. Los tipos, y cuánto se paga, varían de un estado a otro.</p>
      <ul>
        <li><b>Impuesto sobre el ingreso</b>: un porcentaje del ingreso que se paga al gobierno. En el caso de un empleado, una parte de cada cheque de pago se <b>retiene</b> y el empleador la envía. Una vez al año el hogar presenta una <b>declaración de impuestos sobre el ingreso</b>: paga lo que aún debe o, si se retuvo de más, recibe un <b>reembolso</b>. Los trabajadores independientes no tienen un empleador que retenga, así que envían su propio impuesto, normalmente en pagos trimestrales estimados.</li>
        <li><b>Impuesto sobre las ganancias de capital</b>: sobre una <b>ganancia de capital</b>, la utilidad que se obtiene cuando un activo, como una acción o una casa, se vende por más de lo que costó. Se declara en la misma declaración anual, normalmente a una tasa menor que la del ingreso: las tasas federales para activos mantenidos más de un año son ${M.LTCG.join('%, ')}%, según el ingreso.</li>
        <li><b>Impuestos sobre la nómina</b>: se retienen de los salarios para financiar programas específicos de seguro del gobierno (siguiente página).</li>
        <li><b>Impuesto a la propiedad</b>: sobre el valor de una casa, un terreno o, en algunos lugares, un auto, cobrado por un condado o una ciudad. Una casa de ${usd0(M.PROP.value)} con un impuesto de ${pc(M.PROP.rate)} debe ${usd0(M.PROP_TAX)} al año, que se pagan una vez al año, dos veces al año o cada mes (a menudo dentro del pago de la hipoteca).</li>
        <li><b>Impuesto sobre las ventas</b>: sobre el precio de lo que se compra, lo cobra la tienda y lo envía al estado. Con ${pc(M.SALES.rate, 0)}, una chaqueta de ${usd0(M.SALES.price)} cuesta ${usd(M.SALES.price + M.SALES_TAX)}.</li>
      </ul>
      <p>Los estados difieren: algunos, como Texas y Florida, no gravan los salarios; unos pocos, como Oregón y Nuevo Hampshire, no tienen impuesto estatal sobre las ventas. El lugar donde vive un hogar cambia lo que paga.</p>`,
    cam: camP('taxes', 14, 0, 27), lit: 'taxnow', look: {}, scene: 'taxes',
    fig: "Cinco impuestos, cinco recaudadores",
  },
  {
    kicker: '5.1', title: "Impuestos sobre la nómina", sub: "Seguro Social y Medicare",
    body: `
      <p class="lede">Ciertos <b>impuestos sobre la nómina</b> financian programas específicos de seguro del gobierno. Se retienen de cada cheque de pago, y el empleador paga una mitad equivalente.</p>
      <p>En EE. UU., los más grandes son los impuestos FICA (IRS, 2026):</p>
      <ul>
        <li><b>Seguro Social</b>, que paga beneficios de jubilación, discapacidad y sobrevivientes: ${pc(M.FICA.ss)} del salario a cargo del empleado y ${pc(M.FICA.ss)} a cargo del empleador, sobre salarios hasta un límite anual (${usd0(M.FICA.base2026)} en 2026).</li>
        <li><b>Medicare</b>, seguro de salud principalmente para personas de 65 años o más: ${pc(M.FICA.med, 2)} de cada parte, sobre todos los salarios (más ${pc(M.FICA.addMed)} adicional a cargo del empleado sobre salarios superiores a ${usd0(M.FICA.addAt)}).</li>
      </ul>
      <p>Así, un empleado ve retenido el ${pc(M.FICA_EMP, 2)} de su salario, y el empleador paga otro ${pc(M.FICA_EMP, 2)} adicional. El <b>seguro de desempleo</b>, que paga a los trabajadores que pierden su empleo, se financia con impuestos sobre la nómina que los empleadores pagan a los gobiernos federal y estatal.</p>
      <p>Los <b>trabajadores independientes</b> y los contratistas son a la vez empleado y empleador, así que pagan ambas mitades ellos mismos: ${pc(M.FICA.ss * 2)} + ${pc(M.FICA.med * 2)} = ${pc(M.FICA_SELF)}, sobre la mayor parte de sus ganancias netas. Un contratista a quien se le ofrece el mismo pago que a un empleado se lleva menos a casa.</p>
      <p>Del cheque de pago de ${usd0(M.GROSS)} de Maya, el Seguro Social y Medicare se llevan ${usd(M.SS)} y ${usd(M.MED)} (${pc(M.FICA_EMP, 2)} de ${usd0(M.FICA_W)}, no de ${usd0(M.GROSS)}: su prima de salud está exenta, como muestra el talón de pago).</p>`,
    cam: cam1('fica'), lit: 'ss', look: {}, scene: 'fica',
    fig: "Una mitad de ella, una mitad de su empleador",
  },
  {
    kicker: '5.1', title: "Un impuesto progresivo sobre el ingreso", sub: "tasas marginal y promedio",
    body: `
      <p class="lede">El impuesto federal sobre el ingreso de EE. UU., y algunos impuestos estatales, son <b>progresivos</b>: los hogares con ingresos más altos pagan tasas de impuesto más altas.</p>
      <p>El ingreso se grava por <b>tramos</b>. Cada tasa se aplica solo a los dólares dentro de su tramo. La figura usa una escala simplificada e hipotética (la federal real tiene siete tramos, del 10% al 37%, y se ajusta cada año):</p>
      ${bracketTable}
      <p>Un ingreso gravable de ${usd0(x1)} debe ${egTax(x1)} = ${usd0(M.taxOn(x1))}. Uno de ${usd0(x2)} debe ${egTax(x2)} = ${usd0(M.taxOn(x2))}.</p>
      <ul>
        <li>La <b>tasa marginal</b> es la tasa sobre el siguiente dólar: ${pc(M.marginal(x1), 0)} con ${usd0(x1)}, ${pc(M.marginal(x2), 0)} con ${usd0(x2)}. Los escalones rojos.</li>
        <li>La <b>tasa promedio</b> es el impuesto total dividido entre el ingreso gravable: ${pc(M.avgRate(x1))} y ${pc(M.avgRate(x2))}. La curva azul, siempre por debajo de los escalones.</li>
      </ul>
      <p>El impuesto adeudado es el área roja bajo los escalones hasta el ingreso. Un aumento que cruza a un tramo más alto eleva el impuesto solo sobre los dólares por encima de la línea: ganar más nunca deja a un hogar con menos después del impuesto sobre el ingreso.</p>
      <p>Cuánto paga un hogar depende de su ingreso y de sus <b>deducciones</b> y <b>créditos</b> (siguiente página).</p>`,
    cam: cam1('brackets'), lit: 'marg', look: {}, scene: 'brackets',
    fig: "Cada tasa sobre sus propios dólares",
  },
  {
    kicker: '5.1', title: "Deducciones y créditos", sub: "por qué dos ingresos pueden deber impuestos distintos",
    body: `
      <p class="lede">Una <b>deducción de impuestos</b> reduce el ingreso gravable y, con él, el impuesto adeudado. Un <b>crédito fiscal</b> reduce directamente el impuesto adeudado, dólar por dólar.</p>
      <p>Entre las deducciones a las que un hogar puede acceder están los intereses de una hipoteca, las aportaciones a cuentas de jubilación, las donaciones a la caridad, los impuestos estatales y locales pagados y algunos gastos médicos. La mayoría de los hogares toma una <b>deducción estándar</b> fija en lugar de enumerar (detallar) estas, a menos que su total sea mayor.</p>
      <p>Los créditos incluyen el crédito tributario por hijos, el crédito por el cuidado de hijos y dependientes, los créditos educativos para los costos de la universidad y los créditos por compras específicas que el gobierno quiere fomentar.</p>
      <p>Toma un ingreso gravable de ${usd0(M.CR.x)} con la escala simplificada: impuesto ${usd0(M.taxOn(M.CR.x))}.</p>
      <ul>
        <li>Una <b>deducción</b> de ${usd0(M.CR.amt)} (azul) la lleva a ${usd0(M.CR.x - M.CR.amt)} de ingreso gravable. Esos dólares se habrían gravado a su tasa marginal, ${pc(M.marginal(M.CR.x), 0)}, así que el impuesto baja ${pc(M.marginal(M.CR.x), 0)} × ${usd0(M.CR.amt)} = ${usd0(M.CR_DED)}.</li>
        <li>Un <b>crédito</b> de ${usd0(M.CR.amt)} (rojo) no toca el ingreso gravable y resta ${usd0(M.CR_CRED)} directamente del impuesto: ${usd0(M.taxOn(M.CR.x))} − ${usd0(M.CR.amt)} = ${usd0(M.taxOn(M.CR.x) - M.CR.amt)}.</li>
      </ul>
      <p>Un crédito de cierto tamaño vale más que una deducción del mismo tamaño, y una deducción vale más para un hogar en un tramo más alto. Por eso dos hogares con el mismo ingreso pueden deber impuestos muy distintos.</p>`,
    cam: cam1('credits'), lit: 'cred', look: {}, scene: 'credits',
    fig: "A lo largo de la curva, o en línea recta hacia abajo",
  },
  {
    kicker: '5.1', title: "El recibo de pago", sub: "pago bruto, deducciones, pago neto",
    body: `
      <p class="lede">Un <b>talón de pago</b> detalla el <b>pago bruto</b>, las <b>deducciones</b> que se le restan y el <b>pago neto</b>: el monto por el que es el cheque.</p>
      <p>El <b>pago bruto</b> es todo lo ganado en el período de pago. Puede provenir de un salario anual dividido en períodos de pago, de las horas trabajadas por una tarifa por hora, de un monto contratado o de otro esquema, como la comisión. Maya gana ${usd0(M.PAY.salary)} al año, pagados cada dos semanas: ${usd0(M.PAY.salary)} ÷ ${M.PAY.periods} = ${usd(M.GROSS)}.</p>
      ${stubTable}
      <ul>
        <li>Las <b>deducciones obligatorias</b> (rojo) las exige la ley y las retiene el empleador: impuestos federales, estatales y locales sobre el ingreso, e impuestos sobre la nómina. Las suyas: ${usd(M.MANDATORY)}.</li>
        <li>Las <b>deducciones voluntarias</b> (azul) pagan beneficios que ella eligió: seguro de salud, planes de ahorro para salud o cuidado de dependientes, seguro de vida, ahorro para la jubilación, cuotas sindicales. Las suyas: ${usd(M.VOLUNTARY)}.</li>
      </ul>
      <p>Algunas deducciones son <b>antes de impuestos</b>: ese ingreso queda fuera del ingreso gravable. Su aportación de ${usd0(M.K401)} al 401(k) no se grava ahora como ingreso, lo que le ahorra cerca de ${pc(M.marginal(M.YEAR_TAXABLE), 0)} federal más ${pc(M.PAY.state, 0)} estatal sobre ese monto, ${usd(M.K401_SAVE)}: apartar ${usd0(M.K401)} reduce su pago neto en solo ${usd(M.K401 - M.K401_SAVE)}. Ese es el incentivo para ahorrar. (Su prima de salud también está exenta del Seguro Social y de Medicare; el 401(k) no.)</p>
      <p>El <b>pago neto</b>, ${usd(M.NET)}, es el ${pc(M.NET / M.GROSS, 0)} de su pago bruto. Al final del año su declaración salda cuentas: ${M.PAY.periods} × ${usd0(M.FEDW)} = ${usd0(M.YEAR_WITHHELD)} retenidos frente a ${usd(M.YEAR_TAX)} adeudados sobre ${usd0(M.YEAR_TAXABLE)} de ingreso gravable (después de una deducción estándar de ${usd0(M.STD)}), un reembolso de ${usd(M.REFUND)}.</p>`,
    cam: cam1('stub'), lit: 'mand', look: {}, scene: 'stub',
    fig: "Del pago bruto al neto",
  },
  {
    kicker: '5.1', title: "Un presupuesto", sub: "planear un mes de pago neto",
    body: `
      <p class="lede">Un <b>presupuesto</b> planea los gastos y el ahorro a partir del ingreso <b>neto</b>, el dinero que un hogar realmente recibe, no su pago bruto.</p>
      <p>Los ${M.PAY.periods} cheques de pago de ${usd(M.NET)} de Maya suman ${usd(M.MONTH_NET)} al mes (${usd(M.NET)} × ${M.PAY.periods} ÷ 12). Su plan:</p>
      ${budgetTable}
      <ul>
        <li>Las <b>necesidades</b> (renta, comida, transporte, seguros, pagos de deudas) van primero; los <b>deseos</b> se pueden recortar. Sus necesidades son ${usd0(M.NEEDS)}, el ${pc(M.NEEDS / M.MONTH_NET, 0)} del pago neto; sus deseos, ${usd0(M.WANTS)}.</li>
        <li>Los gastos <b>fijos</b> (renta, seguros, pagos de préstamos: ${usd0(M.FIXED)}) son iguales cada mes; los <b>variables</b> cambian y es donde normalmente se recorta un presupuesto.</li>
        <li>Lo que queda, ${usd(M.SAVE)}, es el <b>ahorro</b>, además de los ${usd0(M.K401)} por cheque de pago que ya van a su 401(k). Ahorrar primero, con una transferencia automática el día de pago, evita que se gaste.</li>
      </ul>
      <p>Una regla práctica común, <b>50/30/20</b>, destina el 50% del pago neto a necesidades, el 30% a deseos y el 20% al ahorro. Solo la renta de Maya es el ${pc(M.RENT_SHARE, 0)} de su pago neto, así que sus necesidades superan con creces el 50%: en una ciudad de alto costo la regla es una referencia para comparar, no una ley.</p>
      <p>El ahorro viene en capas: primero un <b>fondo de emergencia</b>, a menudo de 3 a 6 meses de necesidades (${usd0(M.EMERGENCY[0])} a ${usd0(M.EMERGENCY[1])} en su caso), y luego las metas de largo plazo de 5.3.</p>`,
    cam: { target: [ST.budget + 0.1, -0.2, 0], az: -3, el: 3, dist: 27 }, lit: 'saving', look: {}, scene: 'budget',
    fig: "El pago neto, dividido",
  },
  {
    kicker: '5.2', title: "Riesgo asegurable", sub: "riesgo personal, patrimonial y de responsabilidad civil",
    body: `
      <p class="lede">Las personas enfrentan riesgos financieros y físicos: un accidente de auto que causa daños costosos, una enfermedad que les impide trabajar. El seguro traslada parte de ese riesgo a una aseguradora, a cambio de un precio.</p>
      <p>Un <b>riesgo asegurable</b> es una pérdida potencial debida al azar, como un accidente o una tormenta, que además es <b>cuantificable</b> y <b>estadísticamente predecible</b>: una aseguradora puede estimar qué tan probable es una pérdida y cuánto costaría. (Perder dinero en una apuesta o en una inversión no es asegurable: se elige, no es azar.)</p>
      <p>La figura es un grupo hipotético de ${M.POOL.n} conductores. Cada uno tiene un ${pc(M.POOL.p, 0)} de probabilidad de una pérdida de ${usd0(M.POOL.loss)} en un año, así que la pérdida esperada por conductor es ${pc(M.POOL.p, 0)} × ${usd0(M.POOL.loss)} = ${usd0(M.EXP_LOSS)}. Nadie sabe qué conductores chocarán, pero entre ${M.POOL.n} de ellos unos ${M.POOL.n * M.POOL.p} lo harán. Cada uno paga una prima de ${usd0(M.POOL.premium)}: ${usd0(M.POOL_IN)} que entran, ${usd0(M.POOL_OUT)} pagados en reclamaciones, ${usd0(M.POOL_LEFT)} que quedan para los costos y la ganancia de la aseguradora. Cada conductor cambia unos ${usd0(M.POOL.loss)} inciertos por unos ${usd0(M.POOL.premium)} seguros.</p>
      <p>Los riesgos asegurables son de tres tipos:</p>
      <ul>
        ${M.RISKS.map(([k, d]) => `<li><b>Riesgo ${k[0].toUpperCase() + k.slice(1)}</b>: ${d}.</li>`).join('')}
      </ul>
      <p>El riesgo de responsabilidad civil puede ser el mayor: conducir de forma imprudente y dañar un auto estacionado o herir a un peatón hace al conductor responsable de la pérdida de otra persona.</p>`,
    cam: camP('pool', 22, -0.6, 27), lit: 'claims', look: {}, scene: 'pool',
    fig: "Los muchos pagan por los pocos",
  },
  {
    kicker: '5.2', title: "Tipos de seguro", sub: "primas, reclamaciones y cobertura",
    body: `
      <p class="lede">El seguro protege contra la pérdida financiera por riesgos asegurables. El comprador paga una <b>prima</b> (anual, semestral o mensual) por una <b>póliza</b> con un monto de <b>cobertura</b> elegido, y presenta una <b>reclamación</b> para que le reembolsen después de una pérdida.</p>
      <ul>
        <li>El <b>seguro de salud</b> reembolsa la atención médicamente necesaria y, en algunos casos, la atención preventiva. A menudo es un beneficio del empleo: el empleador paga parte o toda la prima.</li>
        <li>El <b>seguro de auto</b> cubre los daños al auto del asegurado y, como cobertura de responsabilidad civil, los daños y las lesiones que el conductor causa a otros.</li>
        <li>El <b>seguro de propietario de vivienda</b> y el <b>seguro de inquilino</b> cubren la vivienda o las pertenencias que hay en ella, y la responsabilidad civil por lesiones a otros, como la caída de un visitante.</li>
        <li>El <b>seguro de vida</b> paga una suma a los <b>beneficiarios</b> designados cuando muere la persona asegurada, para reemplazar el ingreso perdido, pagar los gastos finales o cubrir las necesidades futuras de los dependientes.</li>
        <li>Las <b>garantías extendidas</b> y los contratos de servicio en compras costosas, como autos y electrodomésticos, funcionan como una especie de seguro sobre ese único artículo.</li>
      </ul>
      <p>En la figura cada póliza muestra los riesgos que cubre, en azul: personal, patrimonial, de responsabilidad civil. El auto es el único que cubre los tres.</p>
      <p>Algunos seguros son <b>obligatorios</b>, y las reglas varían según el estado y el país. La mayoría de los estados de EE. UU. exige un seguro de responsabilidad civil para el auto, y un prestamista que otorga una hipoteca exige que el propietario asegure la propiedad.</p>`,
    cam: camP('policies', 14, -0.2, 27), lit: 'polnow', look: {}, scene: 'policies',
    fig: "Lo que cubre cada póliza",
  },
  {
    kicker: '5.2', title: "Elegir la cobertura", sub: "primas, deducibles y tolerancia al riesgo",
    body: `
      <p class="lede">Cuánto seguro necesita un hogar depende de los requisitos legales, de su <b>tolerancia al riesgo</b> y de su número de <b>dependientes</b>. En esencia, decide cuánto riesgo asume por su cuenta.</p>
      <p>El <b>deducible</b> es lo que el asegurado paga de una pérdida antes de que pague la aseguradora. Un deducible más alto significa una prima más baja. Dos planes de salud hipotéticos (simplificados: superado el deducible, el plan paga todo):</p>
      ${planTable}
      <p>Sin facturas, el plan de deducible alto es ${usd0(M.planCost(A, 0) - M.planCost(Bp, 0))} más barato. Con facturas grandes, el plan de deducible bajo es ${usd0(M.planCost(Bp, 3000) - M.planCost(A, 3000))} más barato. Cuestan lo mismo con ${usd0(M.DED_CROSS)} en facturas.</p>
      <ul>
        <li>Alguien con <b>baja tolerancia al riesgo</b> puede comprar una cobertura más completa con una prima más alta para evitar costos sorpresa después.</li>
        <li>Alguien con <b>mayor tolerancia al riesgo</b> (y ahorros para respaldarlo) puede comprar menos cobertura o un deducible más alto, sabiendo que una emergencia podría costarle más de su bolsillo.</li>
        <li>Un hogar con dependientes necesita más: cobertura de salud familiar, más autos que asegurar, más seguro de vida para mantenerlos.</li>
      </ul>
      <p>Las primas bajan con un comportamiento menos riesgoso: un historial de manejo limpio reduce las primas del auto; no fumar reduce las del seguro de vida. Y mentir en una solicitud o inventar una reclamación es <b>fraude de seguros</b>, un delito; también lo es que un vendedor de seguros tergiverse una póliza o sus beneficios.</p>`,
    cam: cam1('deduct'), lit: 'planB', look: {}, scene: 'deduct',
    fig: "Pagar ahora, o pagar si ocurre",
  },
  {
    kicker: '5.2', title: "Protegerse del fraude", sub: "préstamos abusivos, phishing, robo de identidad",
    body: `
      <p class="lede">Los hogares enfrentan riesgos personales y financieros por los <b>préstamos abusivos</b> (engaño y tácticas de venta agresivas) y por el <b>fraude</b>: phishing, robo de identidad y estafas en línea.</p>
      <p>Un préstamo abusivo oculta su costo. Tres formas hipotéticas de pedir prestados ${usd0(M.LOAN.amt)} por ${M.LOAN.days} días:</p>
      ${loanTable}
      <p>La comisión de ${usd0(M.LOANS[2].fee)} del préstamo de día de pago parece pequeña, pero es el ${pc(M.LOANS[2].fee / M.LOAN.amt, 0)} en dos semanas: ${pc(M.LOANS[2].fee / M.LOAN.amt, 0)} × 365 ÷ ${M.LOAN.days} = ${pc(M.PAYDAY_APR, 0)} al año. Si se renueva una y otra vez, las comisiones se acumulan más rápido de lo que se paga el préstamo.</p>
      <p>Para protegerte de los préstamos abusivos: <b>compara las condiciones del préstamo</b> de varias fuentes según su tasa de porcentaje anual (APR), <b>resiste la presión</b> de aceptar rápido y pide consejo a un <b>asesor de crédito sin fines de lucro</b> antes de firmar.</p>
      <p>Para protegerte del fraude:</p>
      <ul>
        <li>Juzga si una oferta es creíble: los rendimientos garantizados, los premios que exigen un pago y los plazos urgentes son señales de alerta.</li>
        <li>No compartas información personal o financiera en respuesta a una llamada, un mensaje o un correo que no esperabas (<b>phishing</b>); comunícate con la empresa por un número que conozcas.</li>
        <li><b>Congela</b> tu crédito en las tres agencias de crédito (gratis por ley), para que nadie pueda abrir una cuenta a tu nombre: <b>robo de identidad</b>.</li>
        <li>Si te estafan, denúncialo y busca asistencia legal.</li>
      </ul>`,
    cam: cam1('fraud'), lit: 'payday', look: {}, scene: 'fraud',
    fig: "Los mismos $400, tres precios",
  },
  {
    kicker: '5.3', title: "Metas: educación y vivienda", sub: "pagar la universidad, rentar o comprar",
    body: `
      <p class="lede">Las metas de largo plazo suelen incluir pagar la <b>educación postsecundaria</b> (la propia o la de un dependiente), <b>comprar una vivienda</b> y ahorrar para la <b>jubilación</b>. Planear con anticipación es lo que las hace asequibles.</p>
      <p>Dónde estudiar y qué estudiar depende de las metas profesionales y del dinero disponible. La universidad suele pagarse con una mezcla de ahorros, préstamos estudiantiles, becas, subvenciones y trabajo-estudio. Un año hipotético:</p>
      ${collegeTable}
      <p>Las subvenciones y las becas no se devuelven; los préstamos sí, con intereses. Los <b>préstamos estudiantiles federales</b> pueden tener tasas de interés más bajas y un reembolso más flexible que los <b>privados</b>, y algunos son <b>subsidiados</b>: el gobierno paga los intereses mientras el estudiante está en la escuela.</p>
      <p>Dónde vivir, y si rentar o comprar, depende de las preferencias y del dinero. Una vivienda se compra con ahorros (el <b>pago inicial</b>) y un préstamo <b>hipotecario</b> para el que el comprador debe calificar. El pago mensual depende del tamaño del préstamo, del plazo de reembolso y de la tasa de interés, que es <b>fija</b> durante toda la vida del préstamo o <b>ajustable</b>. En una vivienda de ${usd0(M.HOME.price)} con ${pc(M.HOME.down, 0)} de pago inicial, ${usd0(M.LOAN_AMT)} prestados al ${pc(M.MORT.eg, 0)}:</p>
      ${mortTable}
      <p>El préstamo a 15 años cuesta ${usd0(M.PAY15 - M.PAY30)} más al mes y ${usd0(M.INT30 - M.INT15)} menos de intereses en total. Cada punto de la tasa cambia el pago en unos ${usd0((M.payment(M.LOAN_AMT, 0.07, 30) - M.payment(M.LOAN_AMT, 0.05, 30)) / 2)} al mes en el préstamo a 30 años.</p>`,
    cam: cam1('house'), lit: 'm30', look: {}, scene: 'house',
    fig: "El pago y la tasa",
  },
  {
    kicker: '5.3', title: "Metas: jubilación y donaciones", sub: "fuentes de ingreso para la jubilación, ahorro automático, beneficencia",
    body: `
      <p class="lede">Cuándo jubilarse, y dónde vivir entonces, depende de las preferencias, de la salud y del dinero disponible. El ingreso de la jubilación suele venir de varias fuentes a la vez.</p>
      <ul>
        <li><b>Seguro Social</b> (en EE. UU.): un beneficio mensual desde los 62 años, mayor cuanto más se retrasa, hasta los 70 años.</li>
        <li><b>Planes patrocinados por el empleador</b>, como un 401(k), financiados con deducción de nómina, a menudo con una aportación equivalente del empleador.</li>
        <li><b>Inversiones personales</b>, como una cuenta individual de jubilación (IRA).</li>
        <li><b>Ingresos continuos</b> por trabajo de medio tiempo.</li>
      </ul>
      <p>La pareja hipotética de la figura recibe ${M.RETIRE.map(([n, v]) => `${usd0(v)} from ${n.replace(/ \(.*\)/, '')}`).join(', ')}: ${usd0(M.RET_TOTAL)} al mes frente a ${usd0(M.RET_NEED)} de gastos. Sin las capas de ahorro, el Seguro Social por sí solo cubriría el ${pc(M.RETIRE[0][1] / M.RET_NEED, 0)}.</p>
      <p>Ahorrar es difícil solo con fuerza de voluntad. La <b>tecnología financiera</b> elimina la decisión: una <b>deducción de nómina</b> hacia un plan de jubilación, o una <b>transferencia automática</b> de, digamos, ${usd0(M.AUTO.per)} cada día de pago a ahorros (${usd0(M.AUTO.per * M.AUTO.periods)} al año, sin sentirlo).</p>
      <p>Las parejas que combinan sus finanzas evitan conflictos al conversar y acordar sus metas de largo plazo antes de comprometer dinero en ellas.</p>
      <p>La <b>donación a organizaciones benéficas</b> también es una meta. A qué organizaciones apoyar, y cómo (donaciones únicas, donaciones recurrentes o donaciones de <b>legado</b> dejadas en un testamento), depende de cómo la misión y el impacto de una organización sin fines de lucro encajen con los valores de quien da. Las donaciones a organizaciones benéficas que califican también pueden ser deducibles de impuestos.</p>`,
    cam: { target: [ST.retire + 0.3, 0.1, 0], az: -8, el: 6, dist: 27 }, lit: 'r401', look: {}, scene: 'retire',
    fig: "Ingreso de cuatro fuentes",
  },
  {
    kicker: '5.3', title: "Activos financieros", sub: "riesgo y rendimiento esperado",
    body: `
      <p class="lede">El dinero ahorrado para metas de largo plazo puede mantenerse en muchos <b>activos financieros</b>, que difieren en su riesgo de pérdida y en su rendimiento esperado. Más rendimiento esperado solo viene con más riesgo.</p>
      <ul>
        <li>Las <b>cuentas de ahorro</b> y los <b>certificados de depósito</b> (CD): riesgo bajo. Los depósitos están asegurados por el gobierno federal (la FDIC en los bancos, la NCUA en las cooperativas de crédito) hasta ${usd0(M.FDIC)} por depositante por institución, y un CD paga una tasa fija por un plazo fijo. Rendimientos bajos.</li>
        <li><b>Bonos</b>: préstamos a un gobierno o a una empresa que pagan intereses. Los bonos del gobierno están entre los más seguros.</li>
        <li><b>Acciones</b>: participaciones de propiedad en una empresa. El valor de una acción depende del éxito del negocio, así que tiene mayor riesgo y un mayor rendimiento esperado.</li>
        <li><b>Fondos mutuos</b>: dinero reunido de muchos inversionistas e invertido en muchas acciones y/o bonos.</li>
      </ul>
      ${assetTable}
      <p>Los números son ilustrativos, no datos: lo real es el orden. Los ahorros asegurados (azul) están en riesgo cero y en los rendimientos más bajos; la acción de una sola empresa es la que más oscila. Un fondo de muchas acciones espera casi el mismo rendimiento que una sola acción con menos de la mitad de oscilación, la primera señal de la diversificación (5.3, última página).</p>
      <p>Comprar acciones o bonos requiere un <b>corredor de bolsa</b>. Las <b>casas de bolsa de descuento</b> cobran comisiones más bajas y dan menos asesoría que las firmas de <b>servicio completo</b>.</p>`,
    cam: cam1('assets'), lit: 'asnow', look: {}, scene: 'assets',
    fig: "Riesgo frente a rendimiento",
  },
  {
    kicker: '5.3', title: "El interés compuesto", sub: "por qué empezar temprano gana",
    body: `
      <p class="lede">Los ahorradores que empiezan jóvenes y mantienen sus activos mucho tiempo ganan más por el <b>interés compuesto</b>: el rendimiento de cada año se gana también sobre los rendimientos de todos los años anteriores.</p>
      <p>Con un ${pc(M.CMP.rate, 0)} anual hipotético, un saldo crece por un factor de 1.07 cada año: ${usd0(1000)} se convierten en ${usd0(1000 * 1.07 ** 10)} en 10 años y en ${usd0(1000 * 1.07 ** 30)} en 30. El crecimiento es lento al principio y rápido al final.</p>
      ${tbl(['', 'saves', "aporta", `tiene a los ${M.CMP.end}`], M.SAVERS.map((s, i) => [s.name, `${usd0(M.CMP.per)} al año, de los ${s.from} a los ${s.to - 1} años`, usd0(M.PUT_IN[i]), usd0(M.AT65[i])]))}
      <p>${ana.name} se detiene a los ${ana.to}, con ${usd0(M.balance(ana, ana.to))}, y no agrega nada más. Se capitaliza durante ${M.CMP.end - ana.to} años: ${usd0(M.balance(ana, ana.to))} × 1.07<sup>${M.CMP.end - ana.to}</sup> = ${usd0(M.AT65[0])}. ${ben.name} aporta tres veces más y termina ${usd0(M.AT65[0] - M.AT65[1])} por detrás: su dinero tiene menos tiempo para crecer.</p>
      <p>Una verificación rápida: a una tasa de <i>r</i>% al año, el dinero se duplica en unos 72 ÷ <i>r</i> años (la <b>regla del 72</b>): con 7%, aproximadamente cada ${+(72 / 7).toFixed(1)} años.</p>
      <p>El interés compuesto actúa en contra de los prestatarios de la misma manera: los intereses impagos de una deuda también generan intereses.</p>`,
    cam: cam1('compound'), lit: 'ana', look: {}, scene: 'compound',
    fig: "El tiempo hace el trabajo",
  },
  {
    kicker: '5.3', title: "Lo que reduce un rendimiento", sub: "comisiones, impuestos, inflación y sesgos",
    body: `
      <p class="lede">Un rendimiento <b>nominal</b> no es lo que el inversionista se queda. Las comisiones, los impuestos y la inflación se llevan cada uno una parte, y los propios sesgos del inversionista pueden llevarse más.</p>
      <ul>
        <li><b>Comisiones</b>: comisiones de transacción por comprar y vender, comisiones de administración de los fondos, comisiones por asesoría profesional. Se descuentan cada año, así que también se capitalizan. Sobre ${usd0(M.DRAG.P)} al ${pc(M.DRAG.ret, 0)} durante ${M.DRAG.years} años, una comisión anual de ${pc(M.DRAG.fee, 0)} reduce ${usd0(M.D30[0])} a ${usd0(M.D30[1])}.</li>
        <li><b>Impuestos</b> sobre los intereses, los dividendos y las ganancias de capital. Los inversionistas comparan si el rendimiento de un activo está gravado, y a qué tasa: los intereses se gravan como ingreso; las ganancias de capital a largo plazo a ${M.LTCG.join(', ')}%; algunas cuentas (como un 401(k) o una IRA) posponen o evitan el impuesto.</li>
        <li>La <b>inflación</b> reduce el poder adquisitivo del dinero. El rendimiento <b>real</b> (ajustado por inflación) es aproximadamente el rendimiento nominal menos la inflación: (1.0${Math.round((M.DRAG.ret - M.DRAG.fee) * 100)} ÷ 1.0${Math.round(M.DRAG.infl * 100)}) − 1 = ${pc(M.REAL_RATE, 2)}. Después de la comisión y de una inflación del ${pc(M.DRAG.infl, 0)}, los ${usd0(M.D30[1])} compran lo que hoy compran ${usd0(M.D30[2])} (rojo).</li>
      </ul>
      <p>Los inversionistas miran tanto los rendimientos nominales como los reales al elegir activos.</p>
      <p>Los <b>sesgos conductuales</b> comunes también dañan los rendimientos. El <b>exceso de confianza</b> lleva a los inversionistas a asumir riesgos innecesarios, como apostar mucho a una sola acción. La <b>aversión a las pérdidas</b>, sentir más una pérdida que una ganancia igual, los lleva a vender en una caída, fijando la pérdida.</p>`,
    cam: cam1('drag'), lit: 'real', look: {}, scene: 'drag',
    fig: "Nominal, después de comisiones, real",
  },
  {
    kicker: '5.3', title: "Un plan de ahorro e inversión", sub: "horizonte de tiempo, tolerancia al riesgo, diversificación",
    body: `
      <p class="lede">Para alcanzar metas de largo plazo, un hogar decide cómo repartir su dinero entre activos financieros. Pondera cuánto costará cada meta, cuánto puede ahorrar en cada período de pago, su <b>horizonte de tiempo</b>, su <b>tolerancia al riesgo</b> y el rendimiento esperado de cada activo.</p>
      <p>La figura sigue ${usd0(10000)} durante 10 años con rendimientos hipotéticos, con una caída en el año 3:</p>
      ${pathTable}
      <ul>
        <li>Un <b>horizonte de tiempo largo</b> puede mantener activos más riesgosos y de mayor rendimiento, porque hay tiempo para esperar que se recuperen tras una caída: después de 10 años el fondo de acciones va adelante.</li>
        <li>Un <b>horizonte de tiempo corto</b> favorece los activos más seguros. El dinero necesario en el año ${M.MIX.need} tendría que venderse justo después de una caída del ${pc(PCT_STOCK_FALL, 0)} de las acciones.</li>
        <li>Una baja tolerancia al riesgo apunta a ahorros asegurados y CD con un rendimiento menor; una tolerancia mayor, a acciones y fondos mutuos.</li>
      </ul>
      <p>La <b>diversificación</b> reparte el dinero entre activos con distintos riesgos y rendimientos esperados. La mezcla ${pc(M.MIX_W, 0)}/${pc(1 - M.MIX_W, 0)} cayó solo ${pc(PCT_MIX_FALL, 0)} en la caída y aun así creció a ${usd0(M.PATHS[2][10])}: mayores rendimientos a largo plazo sin riesgo excesivo.</p>
      <p>Los inversionistas comparan sus resultados con un <b>índice de referencia</b>, como un índice bursátil (el S&amp;P 500, de 500 grandes empresas de EE. UU.) o un índice de bonos. Quienes quieren ayuda eligen a un <b>asesor financiero</b> por su licencia, sus certificaciones (como Certified Financial Planner), su formación, su experiencia y su costo.</p>`,
    cam: cam1('mix'), lit: 'mixp', look: {}, scene: 'mix',
    fig: "En una caída",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const tx = s => M.TAXES[M.taxesAt(M.clk(s, 'taxes')).k];
const brx = s => M.brX(M.clk(s, 'brackets'));
const dl = s => M.dedL(M.clk(s, 'deduct'));
const mr = s => M.mortRate(M.clk(s, 'house'));
const age = s => M.cmpAge(M.clk(s, 'compound'));
const dt = s => M.dragT(M.clk(s, 'drag'));
const mt = s => M.mixT(M.clk(s, 'mix'));
const asset = s => M.ASSETS[M.assetAt(M.clk(s, 'assets')).k];
const pol = s => M.POLICIES[M.polAt(M.clk(s, 'policies')).k];
const taxFacts = { income: () => [["Maya, retenido en un año", usd0(M.YEAR_WITHHELD)], ['owed', usd(M.YEAR_TAX)], ['refund', usd(M.REFUND)]],
  gains: () => [["tasas federales a largo plazo", `${M.LTCG.join(', ')}%`], ["ganancias a corto plazo", "gravadas como ingreso"]],
  payroll: () => [['employee', pc(M.FICA_EMP, 2)], ['employer', pc(M.FICA_EMP, 2)], ['self-employed', pc(M.FICA_SELF)]],
  property: () => [["valor tasado", usd0(M.PROP.value)], ['rate', pc(M.PROP.rate)], ["un año", usd0(M.PROP_TAX)]],
  sales: () => [['price', usd(M.SALES.price)], ['rate', pc(M.SALES.rate, 0)], ['tax', usd(M.SALES_TAX)]] };
export const PLATES = {
  ...Object.fromEntries(M.TAXES.map(t => [`tx-${t.k}`, { text: `${t.name}: sobre ${t.on}; ${t.who}.`, facts: taxFacts[t.k] }])),
  taxnow: { text: "El impuesto al que le toca el turno, elevado de su pedestal.", facts: s => [['tax', tx(s).name], ['on', tx(s).on], ['collected', tx(s).who]] },
  ss: { text: `Seguro Social: ${pc(M.FICA.ss)} del salario a cargo del empleado y lo mismo a cargo del empleador, hasta el límite salarial; ${pc(2 * M.FICA.ss)} para el trabajador independiente.`, facts: () => [["en el cheque de pago de Maya", usd(M.SS)], ["límite salarial, 2026", usd0(M.FICA.base2026)]] },
  med: { text: `Medicare: ${pc(M.FICA.med, 2)} de cada parte sobre todos los salarios; ${pc(2 * M.FICA.med)} para el trabajador independiente.`, facts: () => [["en el cheque de pago de Maya", usd(M.MED)], ["extra por encima de " + usd0(M.FICA.addAt), pc(M.FICA.addMed)]] },
  marg: { text: "La tasa marginal: la tasa sobre cada siguiente dólar de ingreso gravable. Cada tasa se aplica solo dentro de su tramo.", facts: s => [['income', usd0(brx(s))], ["tasa marginal", pc(M.marginal(brx(s)), 0)]] },
  avg: { text: "La tasa promedio: el impuesto total dividido entre el ingreso gravable. Sube con el ingreso, pero se queda por debajo de la tasa marginal más alta pagada.", facts: s => [['income', usd0(brx(s))], ["razón de cambio promedio", pc(M.avgRate(brx(s)))]] },
  taxarea: { text: "El impuesto adeudado: el área bajo los escalones de la tasa marginal, tramo por tramo.", facts: s => [["ingreso gravable", usd0(brx(s))], ['tax', usd0(M.taxOn(brx(s)))]] },
  income: { text: "Ingreso gravable: el ingreso después de las deducciones antes de impuestos y de la deducción estándar o detallada.", facts: s => [['now', usd0(brx(s))]] },
  taxcurve: { text: "Impuesto adeudado según la escala simplificada. Su pendiente es la tasa marginal.", facts: () => [[usd0(M.CR.x), usd0(M.taxOn(M.CR.x))], [usd0(M.CR.x - M.CR.amt), usd0(M.taxOn(M.CR.x - M.CR.amt))]] },
  ded: { text: `Una deducción de ${usd0(M.CR.amt)}: el ingreso gravable baja ${usd0(M.CR.amt)}, así que el impuesto baja la tasa marginal multiplicada por esa cantidad.`, facts: () => [["tasa marginal", pc(M.marginal(M.CR.x), 0)], ["impuesto ahorrado", usd0(M.CR_DED)]] },
  cred: { text: `Un crédito de ${usd0(M.CR.amt)}: el impuesto mismo baja ${usd0(M.CR.amt)}.`, facts: () => [["impuesto antes", usd0(M.taxOn(M.CR.x))], ["impuesto después", usd0(M.taxOn(M.CR.x) - M.CR.amt)]] },
  crball: { text: "Su ingreso gravable y su impuesto, antes y después.", facts: () => [["ingreso gravable", usd0(M.CR.x)], ['tax', usd0(M.taxOn(M.CR.x))]] },
  gross: { text: "Pago bruto: todo lo ganado en el período de pago, antes de cualquier deducción.", facts: () => [['salary', usd0(M.PAY.salary)], ["periodos de pago", M.PAY.periods], ["pago bruto", usd(M.GROSS)]] },
  pre: { text: "Deducciones voluntarias que eligió, ambas antes de impuestos: quedan fuera del ingreso que se grava.", facts: () => [['401(k)', usd(M.K401)], ["seguro de salud", usd(M.HEALTH)], ["impuesto sobre el ingreso que ahorran", usd(r(M.VOLUNTARY * (M.marginal(M.YEAR_TAXABLE) + M.PAY.state)))]] },
  mand: { text: "Deducciones obligatorias, retenidas por ley: impuestos sobre el ingreso e impuestos sobre la nómina.", facts: () => M.STUB.filter(l => l[2] === 'tax').map(([n, v]) => [n, usd(v)]) },
  net: { text: "Pago neto: lo que queda después de todas las deducciones, el monto del cheque de pago.", facts: () => [["pago neto", usd(M.NET)], ["parte del bruto", pc(M.NET / M.GROSS, 0)], ["al mes", usd(M.MONTH_NET)]] },
  plan: { text: "El plan de Maya para un mes de pago neto, línea por línea: necesidades en gris, deseos en azul.", facts: () => M.BUDGET.map(([n, v]) => [n, usd0(v)]) },
  saving: { text: "Ahorro: lo que queda después de los gastos, y lo que apartaría la regla práctica.", facts: () => [["su plan", usd(M.SAVE)], ["20% del pago neto", usd0(M.RULE[2] * M.MONTH_NET)]] },
  rule: { text: "La regla práctica 50/30/20 aplicada a su pago neto.", facts: () => [["necesidades, 50%", usd0(M.RULE[0] * M.MONTH_NET)], ["deseos, 30%", usd0(M.RULE[1] * M.MONTH_NET)], ["ahorro, 20%", usd0(M.RULE[2] * M.MONTH_NET)]] },
  drivers: { text: `${M.POOL.n} conductores, cada uno con la misma pequeña probabilidad de una pérdida grande.`, facts: () => [["probabilidad de una pérdida", pc(M.POOL.p, 0)], ["tamaño de una pérdida", usd0(M.POOL.loss)], ["pérdida esperada de cada uno", usd0(M.EXP_LOSS)], ['premium', usd0(M.POOL.premium)]] },
  claims: { text: "Los conductores que tienen una pérdida este año. El grupo paga sus reclamaciones.", facts: () => [['claims', M.HIT.length], ["pagado", usd0(M.POOL_OUT)]] },
  pool: { text: "El fondo de la aseguradora: primas de todos, reclamaciones para unos pocos. Lo que queda cubre los costos y la ganancia.", facts: () => [["primas que entran", usd0(M.POOL_IN)], ["reclamaciones que salen", usd0(M.POOL_OUT)], ['left', usd0(M.POOL_LEFT)]] },
  ...Object.fromEntries(M.POLICIES.map((p, i) => [`pol-${i}`, { text: `Seguro ${p.name}: ${p.what}. ${p.note[0].toUpperCase() + p.note.slice(1)}.`, facts: () => M.RISKS.map(([r], j) => [`${r} risk`, p.covers[j] ? 'covered' : '–']) }])),
  polnow: { text: "La póliza a la que le toca el turno.", facts: s => [['policy', pol(s).name], ['covers', M.RISKS.filter((_, j) => pol(s).covers[j]).map(r => r[0]).join(', ')]] },
  planA: { text: `Deducible bajo: ${usd0(A.prem)} al mes en primas; ella paga los primeros ${usd0(A.ded)} de facturas.`, facts: s => [['bills', usd0(dl(s))], ["su año", usd0(M.planCost(A, dl(s)))]] },
  planB: { text: `Deducible alto: ${usd0(Bp.prem)} al mes; ella paga los primeros ${usd0(Bp.ded)} de facturas.`, facts: s => [['bills', usd0(dl(s))], ["su año", usd0(M.planCost(Bp, dl(s)))]] },
  cross: { text: "Donde los dos planes cuestan lo mismo. Por debajo, el deducible alto es más barato; por encima, el deducible bajo.", facts: () => [['bills', usd0(M.DED_CROSS)], ["cualquiera de los planes", usd0(M.planCost(A, M.DED_CROSS))]] },
  loss: { text: "Las facturas médicas de este año, de ninguna a grandes.", facts: s => [['bills', usd0(dl(s))], ["plan más barato", M.planCost(A, dl(s)) < M.planCost(Bp, dl(s)) ? A.name : Bp.name]] },
  ...Object.fromEntries(['cu', 'card', 'payday'].map((k, i) => [k, { text: `${M.LOANS[i].name[0].toUpperCase() + M.LOANS[i].name.slice(1)}: ${M.LOANS[i].fee ? `una comisión fija de ${usd0(M.LOANS[i].fee)} por dos semanas` : `${pc(M.LOANS[i].apr, 0)} al año`}.`, facts: () => [["costo de $400, 14 días", usd(M.loanCost(M.LOANS[i]))], ["como tasa anual", pc(M.loanApr(M.LOANS[i]), 0)]] }])),
  m30: { text: `Una hipoteca de tasa fija a ${M.MORT.terms[0]} años sobre ${usd0(M.LOAN_AMT)}.`, facts: s => [['rate', pc(mr(s), 2)], ['payment', usd0(M.payment(M.LOAN_AMT, mr(s), 30))], ["interés total", usd0(M.payment(M.LOAN_AMT, mr(s), 30) * 360 - M.LOAN_AMT)]] },
  m15: { text: `Una hipoteca de tasa fija a ${M.MORT.terms[1]} años sobre ${usd0(M.LOAN_AMT)}.`, facts: s => [['rate', pc(mr(s), 2)], ['payment', usd0(M.payment(M.LOAN_AMT, mr(s), 15))], ["interés total", usd0(M.payment(M.LOAN_AMT, mr(s), 15) * 180 - M.LOAN_AMT)]] },
  rate: { text: "La tasa de interés del préstamo: cuanto más alta, mayor es cada pago.", facts: s => [['rate', pc(mr(s), 2)]] },
  ...Object.fromEntries(['rss', 'r401', 'rira', 'rwork'].map((k, i) => [k, { text: `${M.RETIRE[i][0][0].toUpperCase() + M.RETIRE[i][0].slice(1)}: una fuente del ingreso de jubilación de la pareja.`, facts: () => [["al mes", usd0(M.RETIRE[i][1])], ["parte del ingreso", pc(M.RETIRE[i][1] / M.RET_TOTAL, 0)]] }])),
  rneed: { text: "Lo que la pareja espera gastar cada mes en la jubilación.", facts: () => [['spending', usd0(M.RET_NEED)], ['income', usd0(M.RET_TOTAL)], ["de sobra", usd0(M.RET_TOTAL - M.RET_NEED)]] },
  ...Object.fromEntries(M.ASSETS.map((a, i) => [`as-${i}`, { text: `${a.name[0].toUpperCase() + a.name.slice(1)}${a.insured ? `: asegurado hasta ${usd0(M.FDIC)}` : ''}. Illustrative numbers.`, facts: () => [['risk', a.insured ? 'none' : `±${a.risk} puntos`], ["rendimiento esperado", `${a.ret}%`]] }])),
  asnow: { text: "El activo al que le toca el turno.", facts: s => [['asset', asset(s).name], ["rendimiento esperado", `${asset(s).ret}%`]] },
  ana: { text: `${ana.name} ahorra ${usd0(M.CMP.per)} al año de los ${ana.from} a los ${ana.to - 1}, y luego lo deja crecer.`, facts: s => [['age', Math.floor(age(s))], ['balance', usd0(M.balance(ana, age(s)))], ["aportado", usd0(M.PUT_IN[0])]] },
  ben: { text: `${ben.name} ahorra ${usd0(M.CMP.per)} al año de los ${ben.from} a los ${ben.to - 1}.`, facts: s => [['age', Math.floor(age(s))], ['balance', usd0(M.balance(ben, age(s)))], ["aportado", usd0(M.PUT_IN[1])]] },
  years: { text: "Los años en que cada uno hace depósitos.", facts: () => M.SAVERS.map(sv => [sv.name, `${sv.from} to ${sv.to - 1}`]) },
  nom: { text: `El rendimiento nominal: ${pc(M.DRAG.ret, 0)} al año.`, facts: s => [['year', dt(s).toFixed(0)], ['value', usd0(M.growNom(dt(s)))]] },
  fee: { text: `Después de una comisión anual de ${pc(M.DRAG.fee, 0)}: ${pc(M.DRAG.ret - M.DRAG.fee, 0)} al año.`, facts: s => [['year', dt(s).toFixed(0)], ['value', usd0(M.growFee(dt(s)))]] },
  real: { text: `Después de la comisión y de una inflación de ${pc(M.DRAG.infl, 0)}, en dólares de hoy: ${pc(M.REAL_RATE, 2)} al año.`, facts: s => [['year', dt(s).toFixed(0)], ["compra lo que esto compra hoy", usd0(M.growReal(dt(s)))]] },
  stock: { text: "Un fondo de acciones con rendimientos hipotéticos, con una caída del 30% en el año 3.", facts: s => [['year', mt(s).toFixed(1)], ['value', usd0(M.valAt(0, mt(s)))]] },
  bond: { text: "Un fondo de bonos con rendimientos hipotéticos: menores, más estables.", facts: s => [['year', mt(s).toFixed(1)], ['value', usd0(M.valAt(1, mt(s)))]] },
  mixp: { text: `${pc(M.MIX_W, 0)} en acciones y ${pc(1 - M.MIX_W, 0)} en bonos, reequilibrados cada año: una mezcla diversificada.`, facts: s => [['year', mt(s).toFixed(1)], ['value', usd0(M.valAt(2, mt(s)))]] },
  need3: { text: `Un horizonte de tiempo corto: el dinero se necesita después del año ${M.MIX.need}, justo después de la caída.`, facts: () => [['stocks', usd0(M.PATHS[0][3])], ['bonds', usd0(M.PATHS[1][3])], ['mix', usd0(M.PATHS[2][3])]] },
};
function r(x) { return M.r2(x); }
