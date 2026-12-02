// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; the economies, baskets and people are hypothetical (the text says
// so). Real-world facts were checked against BEA, BLS and NBER (sources in the chapter's report).
import * as M from './model.js';
import { ST } from './world.js';

const pc = (x, n = 1) => `${(100 * x).toFixed(n)}%`;
const $n = v => Math.round(v).toLocaleString('en-US');
const d1 = v => v.toFixed(1);
const sgn = (v, n = 0) => (v < -1e-9 ? '−' : '') + Math.abs(v).toFixed(n);
const E = M.EX, P = M.PEOPLE, B4 = M.BEFORE, A4 = M.AFTER, L = M.LOAN;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const basketTable = tbl(['item', "año 1", "año 2", "año 3"], [...M.BASKET.map(b => [b[0], ...b[1].map(v => `$${$n(v)}`)]), ["<b>costo</b>", ...M.COST.map(v => `<b>$${$n(v)}</b>`)], ['CPI', ...M.CPI.map(v => v.toFixed(0))]]);
const gdpTable = tbl(['year', "PIB nominal", 'deflator', "PIB real"], M.YEARS.map((y, i) => [y, d1(M.NOM[i]), M.DEFL[i], M.REAL[i]]));
const G4 = M.growth(M.NOM, 3), R4 = M.growth(M.REAL, 3);
const PCAP = M.REAL.map((r, i) => 1000 * r / M.POPN[i]);    // real GDP per person, dollars ($ billions ÷ millions × 1000)
const gapAtTrough = M.gapPct(M.TROUGH.t), uAtTrough = M.ucyc(M.TROUGH.t), gapAtPeak = M.gapPct(M.PEAK.t), uAtPeak = M.ucyc(M.PEAK.t);

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Indicadores económicos y ciclo económico", sub: "cómo medir una economía",
    body: `
      <p class="lede">Para dirigir una economía primero hay que medirla: cuánto produce, cuántas personas quieren trabajar y no encuentran empleo, y qué tan rápido suben los precios.</p>
      <p>La figura es el <b>flujo circular</b>. Los hogares son dueños de los factores de producción y venden sus servicios a las empresas; las empresas los usan para producir bienes y servicios y se los venden de vuelta a los hogares. El dinero (rojo) circula en un sentido; los bienes, los servicios y los factores (azul) circulan en el otro.</p>
      <p>Cada dólar gastado en un bien final es un dólar de ingreso para alguna empresa, y cada dólar de ingreso se paga como ingreso de alguien: salarios, renta, intereses o ganancias. Así, el gasto total, el ingreso total y el valor de la producción total son tres formas de ver un mismo número, el <b>producto interno bruto</b>.</p>
      <p>Este capítulo mide la producción (el <b>PIB</b>, nominal y real), el mercado laboral (la <b>tasa de desempleo</b>) y los precios (el <b>índice de precios al consumidor</b> y la inflación), y luego sigue los tres a lo largo del <b>ciclo económico</b>. En el examen AP, esta unidad vale del 12 al 17% de la sección de opción múltiple.</p>
    `,
    cam: { target: [ST.flow, 0, -1.2], az: -10, el: 48, dist: 46 }, lit: 'money', look: {}, scene: 'flow',
    fig: "El flujo circular",
  },
  {
    kicker: '2.1', title: "El flujo circular", sub: "hogares, empresas, gobierno y el resto del mundo",
    body: `
      <p class="lede">El modelo de flujo circular muestra quién le paga a quién en una economía, y a cambio de qué.</p>
      <p>Hay dos mercados. En el <b>mercado de productos</b>, los hogares compran bienes y servicios a las empresas. En el <b>mercado de factores</b> (mercado de recursos), las empresas compran a los hogares los servicios de trabajo, tierra, capital y capacidad empresarial, y pagan salarios, renta, intereses y ganancias. El dinero fluye en sentido opuesto a los bienes y factores que paga.</p>
      <p>El <b>gobierno</b> se une al circuito: recauda <b>impuestos</b>, compra bienes y servicios (<i>G</i>) en el mercado de productos y paga <b>pagos de transferencia</b>, como el Seguro Social y las prestaciones por desempleo, a los hogares. Las transferencias son ingreso para los hogares, pero no compran producción, así que no forman parte de <i>G</i> ni del PIB.</p>
      <p>El <b>resto del mundo</b> compra nuestras <b>exportaciones</b> (<i>X</i>) y nos vende <b>importaciones</b> (<i>M</i>). El gasto de los extranjeros en bienes hechos aquí es una inyección al flujo; nuestro gasto en bienes hechos en el extranjero es una fuga. El ahorro (a través del sector financiero) también es una fuga; el gasto de inversión, una inyección.</p>
      <p>En una economía hipotética, los hogares gastan $${E.C} mil millones, las empresas invierten $${E.I} mil millones, el gobierno compra $${E.G} mil millones, los extranjeros compran $${E.X} mil millones en exportaciones y la economía importa $${E.M} mil millones. Su PIB es ${E.C} + ${E.I} + ${E.G} + (${E.X} − ${E.M}) = $${M.GDP} mil millones.</p>
    `,
    cam: { target: [ST.flow, 0, -2.4], az: -8, el: 54, dist: 52 }, lit: 'gov', look: { sectors: 1 }, scene: 'flow',
    fig: "Se suman el gobierno y el resto del mundo",
  },
  {
    kicker: '2.1', title: "El PIB, contado de tres maneras", sub: "gasto, ingreso y valor agregado",
    body: `
      <p class="lede">El <b>producto interno bruto</b> es el valor de mercado de todos los bienes y servicios <b>finales</b> producidos dentro de un país en un periodo determinado.</p>
      <p><b>Final</b> significa comprado por el último usuario. Un agricultor vende trigo por $${M.CHAIN[0][2]}, un molinero lo convierte en harina y la vende por $${M.CHAIN[1][2]}, y un panadero la convierte en pan que se vende por $${M.CHAIN[2][2]}. Sumar las tres ventas ($${M.ALL_SALES}) contaría el trigo tres veces. El trigo y la harina son <b>bienes intermedios</b>, que se consumen al hacer el pan.</p>
      <p>Cuenta solo el <b>valor agregado</b> de cada empresa, es decir, sus ventas menos lo que compró a otras empresas: ${M.VA.join(' + ')} = $${M.CHAIN[2][2]}, exactamente el precio del bien final. Este es el enfoque del <b>valor agregado</b> (de la producción).</p>
      <p>El <b>enfoque del gasto</b> suma el gasto en bienes y servicios finales: <b>PIB = <i>C</i> + <i>I</i> + <i>G</i> + <i>X<sub>n</sub></i></b>, es decir, consumo más inversión privada bruta (capital nuevo, viviendas nuevas y aumentos de inventarios) más compras del gobierno más exportaciones netas (exportaciones − importaciones).</p>
      <p>El <b>enfoque del ingreso</b> suma lo que ese gasto paga: salarios, renta, intereses y ganancias, más depreciación e impuestos sobre la producción. Para la economía hipotética, ambos dan $${M.GDP} mil millones. En Estados Unidos, la Oficina de Análisis Económico (BEA) estima el PIB cada trimestre.</p>
    `,
    cam: { target: [ST.three - 0.6, 0.4, 0], az: -4, el: 6, dist: 55 }, lit: 'vastack', look: {}, scene: 'three',
    fig: "Valor agregado, gasto e ingreso",
  },
  {
    kicker: '2.2', title: "Lo que el PIB deja fuera", sub: "y lo que no puede decirte",
    body: `
      <p class="lede">El PIB cuenta solo los bienes y servicios finales y nuevos que se venden en los mercados. Muchas transacciones no cumplen alguna de esas condiciones.</p>
      <ul>
        <li><b>Bienes intermedios</b>: ya están dentro del precio del bien final.</li>
        <li><b>Bienes usados</b>: se contaron el año en que se produjeron. (El servicio del vendedor que los revende es nuevo y sí cuenta.)</li>
        <li><b>Transacciones financieras</b>: comprar acciones o bonos cambia un activo por otro; no se produce nada. (La comisión del corredor sí cuenta.)</li>
        <li><b>Pagos de transferencia</b>: Seguro Social, prestaciones por desempleo, asistencia social. El ingreso se mueve; no se compra nada.</li>
        <li><b>Producción no de mercado</b>: cocinar, limpiar y cuidar niños en casa sin recibir pago.</li>
        <li><b>La economía subterránea</b>: el trabajo no declarado e ilegal es producción real que el PIB no registra.</li>
        <li><b>Importaciones</b>: están en <i>C</i>, <i>I</i> o <i>G</i> cuando se compran, y se restan de nuevo en <i>M</i>, así que la producción extranjera nunca cuenta en nuestro PIB.</li>
      </ul>
      <p>El PIB mide la producción, no el bienestar. Ignora el ocio, la calidad del medio ambiente y cómo se reparte la producción. Además, una población mayor también eleva el PIB, así que para comparar niveles de vida los economistas usan el <b>PIB real per cápita</b>: el PIB real dividido entre la población.</p>
    `,
    cam: { target: [ST.limits - 2.4, -1.0, 0], az: -8, el: 10, dist: 44 }, lit: 'bin', look: {}, scene: 'limits',
    fig: "Contado o excluido",
  },
  {
    kicker: '2.3', title: "Quién cuenta como desempleado", sub: "la fuerza laboral y la tasa de desempleo",
    body: `
      <p class="lede">Estás <b>desempleado</b> solo si no tienes trabajo, estás disponible para trabajar y has buscado trabajo activamente en las últimas cuatro semanas (o estás en suspensión temporal, esperando ser llamado de nuevo).</p>
      <p>La Oficina de Estadísticas Laborales (BLS) lo averigua cada mes con la Encuesta de Población Actual, de unos 60,000 hogares. Parte de la población civil no institucionalizada de 16 años o más (sin contar a quienes están en las fuerzas armadas, prisiones o asilos) y clasifica a cada adulto en uno de tres grupos:</p>
      <ul><li><b>empleados</b>: hicieron algún trabajo remunerado en la semana de la encuesta (incluso una hora, así que cuentan los de tiempo parcial), o tenían empleo y estuvieron ausentes temporalmente;</li>
      <li><b>desempleados</b>: como se explicó arriba;</li><li><b>fuera de la fuerza laboral</b>: todos los demás, como estudiantes de tiempo completo, jubilados y personas que cuidan de su familia en casa.</li></ul>
      <p>La <b>fuerza laboral</b> es la suma de los empleados y los desempleados. En un país hipotético de ${P.pop * P.per} millones de adultos (cada figura equivale a ${P.per} millones), ${P.emp * P.per} millones están empleados y ${P.unemp * P.per} millones desempleados:</p>
      <p>tasa de desempleo = desempleados ÷ fuerza laboral = ${P.unemp} ÷ ${B4.lf} = <b>${pc(B4.rate)}</b>; tasa de participación en la fuerza laboral = fuerza laboral ÷ población adulta = ${pc(B4.lfpr, 0)}.</p>
      <p>Luego ${P.gaveUp * P.per} millones de los desempleados dejan de buscar, convencidos de que no hay empleos disponibles. Estos <b>trabajadores desalentados</b> salen de la fuerza laboral, así que la tasa <i>baja</i>, a ${P.unemp - P.gaveUp} ÷ ${A4.lf} = ${pc(A4.rate)}, aunque nadie encontró trabajo. La tasa oficial (la U-3 de la BLS) también cuenta como empleados a los <b>subempleados</b>, es decir, a quienes trabajan tiempo parcial y quieren tiempo completo; la U-6, más amplia, los vuelve a incluir, junto con los desalentados y otros trabajadores con vínculo marginal.</p>
    `,
    cam: { target: [ST.labor, 0, -0.6], az: -4, el: 42, dist: 46 }, lit: 'unemployed', look: {}, scene: 'labor',
    fig: "Clasificación de los adultos",
  },
  {
    kicker: '2.3', title: "Tipos de desempleo", sub: "friccional, estructural, cíclico y la tasa natural",
    body: `
      <p class="lede">Siempre hay algo de desempleo, incluso en una economía sana; el resto va y viene con el ciclo económico.</p>
      <p><b>Desempleo friccional</b>: personas entre empleos o que apenas entran a la fuerza laboral, en busca de un buen empleo. Un recién graduado que busca su primer trabajo, un trabajador que renunció para encontrar uno mejor.</p>
      <p><b>Desempleo estructural</b>: un desajuste entre las habilidades o la ubicación de los trabajadores y los empleos disponibles, a menudo cuando la tecnología o el comercio transforman una industria. Dura más, y la solución es reentrenarse o mudarse.</p>
      <p><b>Desempleo cíclico</b>: lo causa una caída del gasto total en una recesión. Cuando baja la producción, las empresas necesitan menos trabajadores.</p>
      <p>La <b>tasa natural de desempleo</b> es la friccional más la estructural: la tasa cuando el desempleo cíclico es cero. Entonces la economía está en <b>pleno empleo</b> y produce su producto potencial, aunque la tasa de desempleo no sea cero. En la economía hipotética de la figura, la tasa natural es ${M.KIND.fric}% + ${M.KIND.struct}% = ${M.NATURAL.toFixed(1)}%.</p>
      <p>En una recesión, la tasa real sube por encima de la natural (el desempleo cíclico es positivo). En un auge baja por debajo de ella: el desempleo cíclico es negativo, porque la gente encuentra empleo más rápido de lo normal. La propia tasa natural puede cambiar con el tiempo, según la demografía, políticas como el seguro de desempleo y qué tan bien se emparejan trabajadores y empleos.</p>
    `,
    cam: { target: [ST.types - 1.0, 0.2, 0], az: -6, el: 6, dist: 46 }, lit: 'cyclical', look: {}, scene: 'types',
    fig: "El desempleo a lo largo de un ciclo",
  },
  {
    kicker: '2.4', title: "El índice de precios al consumidor", sub: "valuar una canasta de mercado fija",
    body: `
      <p class="lede">Un <b>índice de precios</b> mide el costo de una <b>canasta de mercado</b> fija de bienes y servicios en un año determinado en relación con su costo en un <b>año base</b>.</p>
      <div class="eq">índice de precios = costo de la canasta este año ÷ costo en el año base × 100</div>
      <p>El índice del año base es 100 por definición. La canasta mensual de un hogar hipotético, con precios de tres años:</p>
      ${basketTable}
      <p>El índice del año 2 es ${$n(M.COST[1])} ÷ ${$n(M.COST[0])} × 100 = ${M.CPI[1].toFixed(0)}: la canasta cuesta ${pc(M.INFL[1], 0)} más que en el año base. El del año 3 es ${M.CPI[2].toFixed(0)}.</p>
      <p>El <b>índice de precios al consumidor</b> (CPI), publicado cada mes por el BLS, mide los precios de los bienes y servicios que compran los consumidores urbanos, un grupo que representa más del 90% de la población de EE. UU. Su base de referencia es 1982–84 = 100, y las ponderaciones de su canasta provienen de encuestas de gasto de los hogares (actualizadas cada año desde 2023).</p>
      <p>El <b>deflactor del PIB</b> (2.6) es un índice distinto: abarca todo lo que está en el PIB, incluidas la inversión y las compras del gobierno, y no las importaciones.</p>
    `,
    cam: { target: [ST.cpi - 1.4, 0, 0], az: -6, el: 6, dist: 38 }, lit: 'year3', look: {}, scene: 'cpi',
    fig: "Una canasta, tres años",
  },
  {
    kicker: '2.4', title: "La inflación, medida", sub: "la tasa de inflación, los salarios reales y los sesgos del CPI",
    body: `
      <p class="lede">La <b>tasa de inflación</b> es el cambio porcentual de un índice de precios de un periodo al siguiente.</p>
      <div class="eq">tasa de inflación = (índice de este año − índice del año pasado) ÷ índice del año pasado × 100</div>
      <p>Del año 2 al año 3: (${M.CPI[2].toFixed(0)} − ${M.CPI[1].toFixed(0)}) ÷ ${M.CPI[1].toFixed(0)} × 100 = ${pc(M.INFL[2], 2)}. No 4%: el cambio se divide entre el índice del año anterior, no entre el del año base. La <b>deflación</b> es una caída del nivel de precios (inflación negativa); la <b>desinflación</b> es una inflación que se desacelera pero sigue siendo positiva.</p>
      <p>Un índice de precios convierte dólares <b>nominales</b> en dólares <b>reales</b> (dólares con el poder adquisitivo del año base): valor real = valor nominal ÷ índice de precios × 100. Un trabajador que ganaba $${$n(M.WAGE.y1)} en el año 1 y $${$n(M.WAGE.y3)} en el año 3 recibió un aumento de ${pc(M.WAGE.y3 / M.WAGE.y1 - 1)}, pero en dólares del año 1 el pago del año 3 es ${$n(M.WAGE.y3)} ÷ ${M.CPI[2].toFixed(0)} × 100 = $${$n(M.REAL_WAGE)}: una reducción del <b>salario real</b>.</p>
      <p>El CPI tiende a <b>sobrestimar</b> el aumento del costo de la vida:</p>
      <ul><li><b>sesgo de sustitución</b>: una canasta fija ignora que la gente compra menos de lo que se encarece;</li>
      <li><b>cambios de calidad</b>: parte de un precio más alto puede comprar un mejor producto;</li>
      <li><b>bienes nuevos</b>: los productos nuevos entran en la canasta solo con retraso.</li></ul>
      <p>El BLS trabaja en cada uno, por ejemplo usando, desde 1999, una fórmula que permite la sustitución dentro de las categorías de artículos (entre tipos de manzanas, por ejemplo).</p>
    `,
    cam: { target: [ST.cpi + 0.4, 0.2, 0], az: 8, el: 8, dist: 32 }, lit: 'baseline', look: {}, scene: 'cpi',
    fig: "Del año 2 al año 3",
  },
  {
    kicker: '2.5', title: "Los costos de la inflación", sub: "quién gana y quién pierde",
    body: `
      <p class="lede">La inflación que la gente espera se puede incorporar a los contratos; la inflación <b>inesperada</b> traslada poder adquisitivo de unas personas a otras.</p>
      <p>La <b>tasa de interés real</b> es lo que gana un préstamo en poder adquisitivo: <b>tasa real = tasa nominal − inflación</b>. Un banco presta $${$n(L.amt)} a una tasa nominal de ${L.i}%, y ambas partes esperan una inflación de ${L.pe}%, así que la tasa real es ${M.EXP_REAL}%.</p>
      <p>Si la inflación resulta de ${L.hi}%, la tasa real es ${sgn(M.realRate(L.hi))}%: los $${$n(L.amt * (1 + L.i / 100))} que se devuelven compran solo $${$n(M.repaidReal(L.hi))} de bienes de hoy. El <b>prestatario gana</b> y el <b>prestamista pierde</b>. Si la inflación es ${L.lo}%, el prestamista gana. La figura recorre la inflación real de ${L.lo}% a ${L.hi}%.</p>
      <p>Así, la inflación inesperada <b>perjudica</b> a prestamistas, ahorradores y personas con ingresos o salarios fijos, y <b>beneficia</b> a los prestatarios y a quienes tienen ingresos que suben con los precios. La <b>deflación</b> inesperada hace lo contrario: aumenta la carga real de las deudas. Los beneficios del Seguro Social y algunos bonos están indexados a un índice de precios para protegerse de esto.</p>
      <p>Incluso la inflación esperada tiene costos: <b>costos de menú</b> (cambiar precios), <b>costos de suela de zapato</b> (esfuerzo por mantener menos efectivo) y <b>costos de unidad de cuenta</b> (el dinero se vuelve una medida menos confiable, lo que distorsiona contratos e impuestos).</p>
    `,
    cam: { target: [ST.costs - 1.4, 0.4, 0], az: -6, el: 6, dist: 46 }, lit: 'seesaw', look: {}, scene: 'costs',
    fig: "Un préstamo y la inflación",
  },
  {
    kicker: '2.6', title: "PIB real y nominal", sub: "eliminar el aumento de precios",
    body: `
      <p class="lede">El <b>PIB nominal</b> valora la producción a los precios del año en que se produjo; el <b>PIB real</b> la valora a los precios de un año base, así que cambia solo cuando cambia la producción.</p>
      <p>El <b>deflactor del PIB</b> es el índice de precios que los vincula:</p>
      <div class="eq">deflactor del PIB = PIB nominal ÷ PIB real × 100 &emsp; por lo tanto &emsp; PIB real = PIB nominal ÷ deflactor × 100</div>
      <p>Una economía hipotética, año base ${M.BASE + 1} (miles de millones de $):</p>
      ${gdpTable}
      <p>En el año base el deflactor es 100 y el PIB real es igual al nominal. Antes, los precios eran más bajos, así que el PIB real está <i>por encima</i> del nominal; después, por debajo.</p>
      <p>Del año 3 al año 4 el PIB nominal subió ${pc(G4)}, pero el PIB real <i>cayó</i> ${pc(-R4)}: todo el aumento fue de precios más altos. El crecimiento se mide en términos reales: la tasa de crecimiento del PIB real = (este año − año pasado) ÷ año pasado. La tasa de inflación según el deflactor en el año 4 es ${pc(M.DEFL[3] / M.DEFL[2] - 1)}.</p>
      <p>Dividido entre la población, el PIB real per cápita pasó de $${$n(PCAP[0])} a $${$n(PCAP[4])} por persona en los cinco años.</p>
    `,
    cam: { target: [ST.real - 0.2, 0.2, 0], az: -5, el: 5, dist: 40 }, lit: 'realgdp', look: {}, scene: 'real',
    fig: "PIB nominal y real",
  },
  {
    kicker: '2.7', title: "El ciclo económico", sub: "expansión, pico, recesión, valle",
    body: `
      <p class="lede">El PIB real no crece de forma uniforme. Sube y baja en torno a una tendencia de largo plazo, la <b>producción potencial</b>: lo que produce la economía con pleno empleo.</p>
      <p>Un <b>ciclo económico</b> tiene cuatro fases:</p>
      <ul><li><b>expansión</b>: el PIB real sube y el desempleo baja;</li>
      <li><b>pico</b>: el punto más alto, donde termina la expansión;</li>
      <li><b>recesión</b> (contracción): el PIB real cae y el desempleo sube;</li>
      <li><b>valle</b>: el punto más bajo, donde empieza la recuperación.</li></ul>
      <p>Una regla práctica común llama recesión a dos trimestres consecutivos de caída del PIB real. Las fechas oficiales de EE. UU. provienen, en cambio, del National Bureau of Economic Research, que define una recesión como “una disminución significativa de la actividad económica que se extiende por toda la economía” y dura más de unos pocos meses, y que observa el empleo, el ingreso y el gasto además del PIB. Fechó la recesión de 2007–09 de diciembre de 2007 a junio de 2009 (18 meses) y la recesión por COVID-19 de febrero a abril de 2020 (dos meses).</p>
      <p>En la economía hipotética de la figura, la producción potencial crece ${M.CY.trend} al año; la producción real oscila en torno a ella. Las recesiones (sombreadas) son más cortas que las expansiones, como lo han sido en EE. UU. desde la Segunda Guerra Mundial.</p>
    `,
    cam: { target: [ST.cycle - 0.3, -0.4, 0], az: -5, el: 5, dist: 46 }, lit: 'actual', look: {}, scene: 'cycle',
    fig: "El PIB real en torno a su tendencia",
  },
  {
    kicker: '2.7', title: "Brechas de producción y desempleo", sub: "por debajo del potencial, por encima del potencial",
    body: `
      <p class="lede">La <b>brecha del producto</b> es el PIB real efectivo menos la producción potencial. Su signo indica en qué punto del ciclo está la economía.</p>
      <p><b>Brecha negativa (recesiva)</b>: producción por debajo del potencial, en rojo en la figura. Hay recursos ociosos: el desempleo cíclico es positivo y la tasa de desempleo está por encima de la tasa natural. En el valle de aquí la brecha es −${pc(-gapAtTrough / 100)} del potencial y el desempleo es ${d1(uAtTrough)}%.</p>
      <p><b>Brecha positiva (inflacionaria)</b>: producción por encima del potencial, en azul. Los trabajadores y las fábricas se usan más intensamente de lo que se puede sostener; el desempleo está por debajo de la tasa natural (${d1(uAtPeak)}% en el pico de aquí, con una brecha de +${pc(gapAtPeak / 100)}) y los precios tienden a subir más rápido.</p>
      <p>Con pleno empleo la brecha es cero y el desempleo es igual a la tasa natural. En la figura, cada punto porcentual de brecha mueve el desempleo ${1 / M.OKUN} punto en sentido contrario, una regla práctica aproximada conocida como ley de Okun.</p>
      <p>En una curva de posibilidades de producción, una economía con brecha recesiva está <b>dentro</b> de la curva: podría producir más de ambos bienes con lo que ya tiene. El crecimiento de la producción potencial, por más recursos o mejor tecnología, desplaza la curva hacia afuera (capítulo 1).</p>
    `,
    cam: { target: [ST.cycle - 0.3, -1.6, 0], az: 5, el: 5, dist: 42 }, lit: 'unemp', look: {}, scene: 'cycle',
    fig: "Brechas y desempleo",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const flowU = s => M.U(s, 'flow');
const lab = s => { const u = M.U(s, 'labor'); return u > M.LAB.quit[1] && u < M.LAB.back[0] ? A4 : B4; };
const tyNow = s => M.tyT(M.U(s, 'types'));
const piNow = s => M.piAt(M.U(s, 'costs'));
const cyNow = s => M.cyT(M.U(s, 'cycle'));
const item = s => { const u = M.U(s, 'limits'), k = Math.min(Math.floor(u / (0.9 / M.ITEMS.length)), M.ITEMS.length - 1); return M.ITEMS[k]; };
export const PLATES = {
  households: { text: "Los hogares son dueños de los factores de producción (trabajo, tierra, capital, capacidad empresarial). Venden sus servicios en el mercado de factores y gastan el ingreso en el mercado de productos.", facts: () => [["gasto (C)", `$${E.C} mil millones`], ["ingreso recibido", `$${M.INC_SUM} mil millones`]] },
  firms: { text: "Las empresas contratan factores en el mercado de factores y venden lo que producen en el mercado de productos. Sus ingresos se pagan como salarios, renta, intereses y ganancias.", facts: () => [["ingresos por ventas finales", `$${M.GDP} mil millones`]] },
  product: { text: "El mercado de productos: bienes y servicios vendidos a los hogares, las empresas (inversión), el gobierno y el extranjero.", facts: () => [["C + I + G + Xn", `$${M.GDP} mil millones`]] },
  factor: { text: "El mercado de factores (recursos): el trabajo recibe salarios, la tierra renta, el capital intereses y la capacidad empresarial ganancias.", facts: () => M.INCOME.slice(0, 4).map(r => [r[1], `$${r[2]} mil millones`]) },
  money: { text: "El flujo de dinero, en sentido horario: gasto → ingresos de las empresas → pagos a los factores → ingresos de los hogares → gasto otra vez.", facts: s => [["gasto acumulado en lo que va del año", `$${$n(flowU(s) * M.GDP)} mil millones`], ["del año", `$${M.GDP} mil millones`]] },
  real: { text: "El flujo real, en sentido contrario: los bienes y servicios van de las empresas a los hogares; el trabajo, la tierra y el capital, de los hogares a las empresas.", facts: () => [["El PIB, el valor de la producción final", `$${M.GDP} mil millones`]] },
  gov: { text: "El gobierno recibe impuestos, compra bienes y servicios (G, parte del PIB) y paga transferencias (que no forman parte del PIB: no se compra nada).", facts: () => [['G', `$${E.G} mil millones`], ['taxes', `$${M.TAX} mil millones`], ['transfers', `$${M.TRANSFER} mil millones`]] },
  world: { text: "El resto del mundo: las exportaciones son el gasto de extranjeros en nuestra producción; las importaciones son nuestro gasto en la suya.", facts: () => [["exportaciones X", `$${E.X} mil millones`], ["importaciones M", `$${E.M} mil millones`], ["exportaciones netas", `$${M.XN} mil millones`]] },
  chain: { text: "El precio de venta de cada empresa: gris, lo que compró a la etapa anterior (bienes intermedios); rojo, su valor agregado.", facts: () => M.CHAIN.map((c, i) => [`${c[0]} (${c[1]})`, `vende $${c[2]}, agrega $${M.VA[i]}`]) },
  vastack: { text: "Las losas rojas, apiladas: el valor agregado en cada etapa suma el precio del bien final. Sumar todas las ventas contaría el trigo tres veces.", facts: () => [["valor agregado", `${M.VA.join(' + ')} = $${M.CHAIN[2][2]}`], ["todas las ventas (doble contabilización)", `$${M.ALL_SALES}`]] },
  spend: { text: "El enfoque del gasto: PIB = C + I + G + (X − M).", facts: () => [...M.SPEND.map(r => [`${r[0]} ${r[1]}`, `$${r[2]} mil millones`]), ['GDP', `$${M.GDP} mil millones`]] },
  income: { text: "El enfoque del ingreso: lo que paga el gasto, más la depreciación y los impuestos a la producción.", facts: () => [...M.INCOME.map(r => [r[1], `$${r[2]} mil millones`]), ['total', `$${M.INC_SUM} mil millones`]] },
  belt: { text: "Las transacciones del año, una por una. El PIB cuenta una transacción solo si compra un bien o servicio final nuevo, producido en el país este año.", facts: s => [['now', item(s)[0]], ['verdict', item(s)[1] ? 'counted' : "no se cuenta"]] },
  bin: { text: "Se cuentan en el PIB: bienes y servicios finales nuevos a precios de mercado, sin importar quién los compre: hogares (C), empresas (I), gobierno (G), extranjeros (X).", facts: () => M.ITEMS.filter(i => i[1]).map(i => [i[0], i[2]]) },
  left: { text: "Excluido del PIB, cada uno por una razón.", facts: () => M.ITEMS.filter(i => !i[1]).map(i => [i[0], i[2]]) },
  adults: { text: "La población civil no institucionalizada de 16 años o más: las personas que clasifica la encuesta. Cada figura representa 2 millones de personas (hipotético).", facts: () => [['adults', `${P.pop * P.per} million`]] },
  nilf: { text: "Fuera de la fuerza laboral: sin empleo y sin buscarlo. Estudiantes, jubilados, personas dedicadas al hogar y trabajadores desalentados.", facts: s => [['people', `${(P.pop - lab(s).lf) * P.per} million`]] },
  employed: { text: "Ocupados: trabajaron al menos una hora a cambio de un pago en la semana de la encuesta, o tenían un empleo y estuvieron ausentes temporalmente. Los trabajadores de tiempo parcial cuentan como ocupados.", facts: () => [['people', `${P.emp * P.per} million`]] },
  unemployed: { text: "Desempleados: sin empleo, disponibles y que buscaron trabajo activamente en las últimas cuatro semanas (o en paro temporal). No es necesario recibir seguro de desempleo.", facts: s => { const l = lab(s); return [['unemployed', `${l.lf - P.emp} of ${l.lf}`], ["tasa de desempleo", pc(l.rate)], ["tasa de participación", pc(l.lfpr, 0)]]; } },
  kinds: { text: "Friccional (oscuro): entre empleos, en búsqueda. Estructural (claro): habilidades o lugares que no coinciden con los empleos. Juntos forman la tasa natural.", facts: () => [['frictional', `${M.KIND.fric}%`], ['structural', `${M.KIND.struct}%`]] },
  natural: { text: "La tasa natural: desempleo friccional + estructural, la tasa en pleno empleo y con el producto potencial.", facts: () => [["tasa natural", `${M.NATURAL.toFixed(1)}%`]] },
  cyclical: { text: "Desempleo cíclico: la tasa real menos la tasa natural. Es positivo en una recesión (rojo) y negativo en un auge (azul).", facts: s => { const t = tyNow(s); return [['year', t.toFixed(1)], ["tasa de desempleo", `${M.urate(t).toFixed(1)}%`], ['cyclical', `${sgn(M.cyc(t), 1)} points`]]; } },
  stack: { text: "La tasa actual, como una pila: friccional + estructural + cíclico. Cuando el cíclico es negativo, se recorta de la parte superior (azul).", facts: s => { const t = tyNow(s); return [['frictional', `${M.KIND.fric}%`], ['structural', `${M.KIND.struct}%`], ['cyclical', `${sgn(M.cyc(t), 1)}%`], ['total', `${M.urate(t).toFixed(1)}%`]]; } },
  base: { text: "La canasta a precios del año base (azul). Su costo es la vara de medir: el índice es 100.", facts: () => [...M.BASKET.map(b => [b[0], `$${$n(b[1][0])}`]), ['cost', `$${$n(M.COST[0])}`]] },
  year2: { text: "La misma canasta a precios del año 2.", facts: () => [['cost', `$${$n(M.COST[1])}`], ['CPI', `${$n(M.COST[1])} ÷ ${$n(M.COST[0])} × 100 = ${M.CPI[1].toFixed(0)}`], ["inflación respecto al año 1", pc(M.INFL[1])]] },
  year3: { text: "La misma canasta a precios del año 3. La gasolina bajó de precio; la canasta en conjunto no.", facts: () => [['cost', `$${$n(M.COST[2])}`], ['CPI', M.CPI[2].toFixed(0)], ["inflación respecto al año 2", pc(M.INFL[2], 2)]] },
  baseline: { text: "El costo del año base, trazado a lo ancho: el índice de cada año es el costo de ese año entre este, × 100.", facts: () => [["costo del año base", `$${$n(M.COST[0])}`], ['index', '100']] },
  rline: { text: "La tasa de interés real del préstamo: la tasa nominal menos la inflación real. Cada punto de inflación le resta un punto.", facts: s => { const p = piNow(s); return [["inflación real", `${p.toFixed(1)}%`], ["tasa real", `${sgn(M.realRate(p), 1)}%`], ["pago, en dólares de hoy", `$${$n(M.repaidReal(p))}`]]; } },
  zones: { text: "La tasa real esperada es la línea horizontal. Una inflación mayor que el 2% esperado deja la tasa real por debajo (el deudor gana, rojo); si es menor que 2%, por encima (el prestamista gana, azul).", facts: () => [["tasa real esperada", `${M.EXP_REAL}%`]] },
  seesaw: { text: "Prestamista (azul) y deudor (rojo): quien gana con la sorpresa de inflación sube.", facts: s => { const p = piNow(s); return [["inflación real − esperada", `${sgn(p - L.pe, 1)} points`], ['gains', Math.abs(p - L.pe) < 0.05 ? 'neither' : p > L.pe ? 'borrower' : 'lender']]; } },
  nominal: { text: "PIB nominal: la producción de cada año a los precios de ese año. Sube con la producción y con los precios.", facts: () => M.YEARS.map((y, i) => [`year ${y}`, `$${d1(M.NOM[i])} mil millones`]) },
  realgdp: { text: "PIB real: PIB nominal ÷ deflactor × 100, la producción de cada año a precios del año base.", facts: () => M.YEARS.map((y, i) => [`year ${y}`, `$${M.REAL[i]} mil millones (deflactor ${M.DEFL[i]})`]) },
  baseyear: { text: "El año base: el deflactor es 100, así que el PIB nominal y el real son iguales.", facts: () => [["año base", `${M.BASE + 1}`], ['GDP', `$${M.REAL[M.BASE]} mil millones`]] },
  potential: { text: "Producto potencial: el PIB real cuando el desempleo está en su tasa natural. Crece con los recursos y la tecnología.", facts: s => [['now', d1(M.potential(cyNow(s)))]] },
  actual: { text: "PIB real efectivo, que se mueve alrededor de su tendencia: expansión hasta un pico, recesión hasta un valle y otra vez expansión.", facts: s => { const t = cyNow(s); return [['year', t.toFixed(1)], ["PIB real", d1(M.actual(t))], ['phase', M.phaseAt(t)]]; } },
  gaps: { text: "Brecha del producto = efectivo − potencial. Rojo, negativa: brecha recesiva. Azul, positiva: brecha inflacionaria.", facts: s => { const t = cyNow(s); return [['gap', `${M.gapPct(t) < 0 ? '−' : '+'}${Math.abs(M.gapPct(t)).toFixed(1)}% del potencial`]]; } },
  recessions: { text: "Cada recesión va de un pico al siguiente valle.", facts: () => [['peak', `year ${M.PEAK.t.toFixed(1)}`], ['trough', `year ${M.TROUGH.t.toFixed(1)}`]] },
  unemp: { text: "El desempleo se mueve en sentido contrario a la producción: por encima de la tasa natural (línea gris) cuando la producción está por debajo del potencial, y por debajo cuando está por encima.", facts: s => { const t = cyNow(s); return [['unemployment', `${M.ucyc(t).toFixed(1)}%`], ["tasa natural", `${M.NATURAL.toFixed(1)}%`]]; } },
};
