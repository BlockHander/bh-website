// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Every number comes from model.js; Juniper Coffee and all its figures are hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const { usd, pc } = M;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);
const F0 = M.FIN[0], F1 = M.FIN[1];
const finTable = tbl(['', F0.yr, F1.yr], [
  ['revenue', usd(F0.rev), usd(F1.rev)],
  ["costo de los bienes vendidos (COGS)", usd(F0.cogs), usd(F1.cogs)],
  ["<b>ganancia bruta</b>", usd(F0.gp), usd(F1.gp)],
  ["margen de utilidad bruta", pc(F0.gpm), pc(F1.gpm)],
  ["gastos operativos", usd(F0.opex), usd(F1.opex)],
  ["<b>ganancia operativa</b>", usd(F0.op), usd(F1.op)],
  ["margen de utilidad operativa", pc(F0.opm), pc(F1.opm)],
  ["flujo de efectivo (cambio en el efectivo)", `+${usd(F0.cash)}`, `−${usd(-F1.cash)}`],
]);
const benchTable = tbl(['KPI', "este año", "el año pasado", 'industry'], M.BENCH.map(b => [b.k, b.fmt(b.v), b.fmt(b.last), b.fmt(b.ind)]));
const payTable = tbl(['scheme', "cómo se fija el pago", `pago a ${M.CROSS} unidades`], [
  ["salario por hora", `$${M.PAY.wage} la hora × ${M.PAY.hours} horas`, usd(M.payHourly())],
  ["salario anual", `${usd(M.PAY.salary)} al año ÷ ${M.PAY.weeks} semanas`, usd(M.paySalary())],
  ["pago por pieza", `$${M.PAY.piece} por unidad producida`, usd(M.payPiece(M.CROSS))],
  ['commission', `$${M.PAY.base} base + $${M.PAY.comm} por unidad vendida`, usd(M.payComm(M.CROSS))],
]);
const compTable = tbl(['', "un año"], [...M.COMP.map(c => [c.k, usd(c.v)]), ["<b>compensación total</b>", `<b>${usd(M.COMP_TOTAL)}</b>`]]);
const roiTable = tbl(['', "costo de la inversión", "utilidad adicional al año", 'ROI'], M.ALT.map(a => [`<b>${a.k}</b>: ${a.name}`, usd(a.cost), usd(a.profit), pc(a.roi)]));
const matTable = tbl(['criterion', 'weight', "A: café", "B: app"], [...M.CRIT.map((c, i) => [c, M.W0[i].toFixed(1), `${M.SCORE.A[i]}`, `${M.SCORE.B[i]}`]),
  ["<b>total ponderado</b>", '1.0', `<b>${M.TOT0.A.toFixed(1)}</b>`, `<b>${M.TOT0.B.toFixed(1)}</b>`]]);
const forceTable = tbl(['force', "intensa cuando", "débil cuando"], M.FORCES.map(f => [f.k, f.strong, f.weak]));
const swotTable = tbl(['', 'helpful', 'harmful'], [
  ["<b>interno</b>", `<b>Fortalezas</b>: ${M.SWOT.filter(f => f.q === 0).map(f => f.k).join('; ')}`, `<b>Debilidades</b>: ${M.SWOT.filter(f => f.q === 1).map(f => f.k).join('; ')}`],
  ["<b>externo</b>", `<b>Oportunidades</b>: ${M.SWOT.filter(f => f.q === 2).map(f => f.k).join('; ')}`, `<b>Amenazas</b>: ${M.SWOT.filter(f => f.q === 3).map(f => f.k).join('; ')}`],
]);

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Gestión y estrategia", sub: "liderar, medir, decidir",
    body: `
      <p class="lede">Lanzar un negocio es solo el comienzo. Una vez en marcha, sus líderes tienen que administrarlo: organizar a las personas que hacen el trabajo, medir cómo le va y decidir hacia dónde llevarlo después.</p>
      <p>Este capítulo sigue a un negocio a lo largo de todo eso: ${M.BIZ}, una tostadora regional hipotética con ${M.CAFES} cafés y una línea de café entregado a oficinas. La figura muestra el ciclo que recorre todo gerente, desde planear hasta evaluar y de vuelta a planear.</p>
      <p>El capítulo tiene cuatro partes, en el orden del curso AP: cómo los gerentes dirigen, contratan, pagan y retienen a los empleados (4.1); cómo los indicadores clave de desempeño y los puntos de referencia muestran si un negocio va por buen camino (4.2); cómo se elige una estrategia y se toma una decisión con el modelo PACED (4.3); y dos marcos para juzgar un mercado y el lugar de un negocio en él, las cinco fuerzas de Porter y el análisis FODA (SWOT) (4.4).</p>`,
    cam: { target: [ST.cycle, 0.6, 0.4], az: 0, el: 50, dist: 46 }, lit: 'work', look: {}, scene: 'cycle',
    fig: "El ciclo de la administración",
  },
  {
    kicker: '4.1', title: "La función de la administración", sub: "planear, organizar, dirigir, evaluar",
    body: `
      <p class="lede">La <b>administración</b> es el proceso de planear, organizar, dirigir y evaluar cómo un negocio usa sus <b>recursos humanos, financieros y físicos</b> para cumplir sus metas y objetivos.</p>
      <ul>${M.FUNCS.map(f => `<li><b>${cap(f.k)}</b>: ${f.what}. En ${M.BIZ}: ${f.eg}.</li>`).join('')}</ul>
      <p>La administración no es el trabajo de una sola persona. Incluye las decisiones, acciones y liderazgo de los gerentes de <b>todos los niveles</b>: los directivos que fijan el rumbo de todo el negocio, los gerentes que dirigen sus departamentos y los supervisores que coordinan el trabajo diario.</p>
      <p>Los gerentes que dirigen <b>departamentos especializados</b> (operaciones, mercadotecnia, finanzas, recursos humanos) coordinan el trabajo de sus empleados para que siga alineado con la <b>visión y la misión</b> del negocio. En la figura, una instrucción baja por un departamento en rojo y un informe sube en azul, bajo la misión a la que sirven todos los departamentos.</p>`,
    cam: { target: [ST.org - 1.2, 4.6, 0], az: 0, el: 6, dist: 60 }, lit: 'heads', look: {}, scene: 'org',
    fig: "Un organigrama",
  },
  {
    kicker: '4.1', title: "Liderazgo y comunicación", sub: "equipos, conflicto, motivación, retroalimentación",
    body: `
      <p class="lede">Los líderes y gerentes pasan buena parte del tiempo hablando con otras personas: ${M.STAKE.slice(0, -1).join(', ')} y ${M.STAKE.at(-1)}. Por eso las empresas valoran las habilidades de liderazgo y comunicación.</p>
      <p>Las principales <b>habilidades de liderazgo</b> incluyen:</p>
      <ul>${M.LEAD_SKILLS.map(k => `<li>${k}</li>`).join('')}</ul>
      <p>La motivación importa porque los <b>empleados motivados</b> son más productivos, tienen más probabilidades de quedarse y de construir relaciones sólidas con clientes, compañeros y equipos. Todo eso se refleja en el desempeño del negocio.</p>
      <p>Las principales <b>habilidades de comunicación</b>, para líderes, gerentes y empleados por igual, incluyen ${M.TALK_SKILLS.slice(0, -1).join(', ')}, y ${M.TALK_SKILLS.at(-1)}. En la figura el gerente envía un mensaje a cada parte interesada por turno (rojo) y recibe su retroalimentación (azul): la comunicación va en ambos sentidos.</p>`,
    cam: { target: [ST.talk, 1.0, 0.4], az: 0, el: 40, dist: 40 }, lit: 'manager', look: {}, scene: 'talk',
    fig: "Un gerente y las partes interesadas",
  },
  {
    kicker: '4.1', title: "Contratar según las competencias centrales", sub: "quién hace el trabajo y cómo lo aprende",
    body: `
      <p class="lede">Los líderes y gerentes contratan empleados para hacer el <b>trabajo diario</b> de un negocio: producir y ofrecer sus productos, hacer mercadotecnia para los clientes, realizar ventas y administrar sus finanzas.</p>
      <p>Como las tareas son distintas, un negocio necesita empleados con una <b>variedad de competencias centrales</b>, experiencias y trayectorias. ${M.BIZ} necesita tostadores que controlen la calidad, baristas que atiendan y un representante de ventas que negocie con oficinas. Algunas tareas pueden <b>subcontratarse</b> a otras empresas, sobre todo las que quedan fuera de las competencias centrales o de las actividades operativas del negocio: en la figura, la nómina y el reparto en vehículo quedan fuera de los muros.</p>
      <p>Contratar o formar empleados capacitados es esencial para la <b>viabilidad</b>. Los empleados sin habilidades o capacitación pueden fabricar productos defectuosos o dar mal servicio, y el negocio puede perder clientes, reputación de marca e ingresos. Algunas habilidades son escasas o requieren mucha capacitación, así que son difíciles de contratar.</p>
      <p>La capacitación puede venir de ${M.TRAINING.slice(0, -1).join(', ')} o de ${M.TRAINING.at(-1)}.</p>`,
    cam: { target: [ST.skills + 1.4, 0.5, 0.8], az: 0, el: 46, dist: 50 }, lit: 'tasks', look: {}, scene: 'skills',
    fig: "El trabajo, dentro y fuera",
  },
  {
    kicker: '4.1', title: "Cómo se paga a los empleados", sub: "modalidades de trabajo y esquemas de compensación",
    body: `
      <p class="lede">Las empresas contratan a algunos empleados de <b>tiempo completo</b> y a otros de <b>medio tiempo</b>, como empleados <b>temporales</b> o por <b>contrato</b>, y les pagan de diferentes maneras.</p>
      ${payTable}
      <p>La figura grafica una semana hipotética. El pago por hora y el salario no cambian con la producción; el pago <b>por pieza</b> (una cantidad fija por cada unidad producida) y la <b>comisión</b> (una parte de lo que vende el empleado) suben con ella, así que premian el esfuerzo, pero pagan poco en una semana lenta. Con estas cifras, el pago por hora, por pieza y por comisión dan ${usd(M.payHourly())} con ${M.CROSS} unidades. El <b>reparto de utilidades</b> paga a los empleados una parte de la utilidad del negocio: ${pc(M.SHARE.pct)} de los ${usd(F1.op)} de utilidad operativa de ${M.BIZ}, repartida entre ${M.SHARE.staff} empleados, sería ${usd(M.SHARE.pct * F1.op / M.SHARE.staff)} para cada uno.</p>
      <p>El esquema que use un negocio depende de la industria, del puesto, de las reglas legales (el salario mínimo federal es de $${M.MIN_WAGE.toFixed(2)} la hora desde 2009; muchos estados fijan uno más alto) y de qué tanto debe <b>superar las ofertas de sus rivales</b> para atraer buenos empleados. En general, los empleadores fijan el pago ponderando la <b>educación, las habilidades y la productividad</b>.</p>`,
    cam: { target: [ST.pay, 0.6, 0], az: 0, el: 4, dist: 54 }, lit: 'piece', look: {}, scene: 'pay',
    fig: "Pago semanal frente a producción",
  },
  {
    kicker: '4.1', title: "Prestaciones y retención", sub: "compensación total, y por qué conservar al personal conviene",
    body: `
      <p class="lede">El pago es más que un sueldo o un salario. La compensación puede incluir <b>prestaciones</b>: aportaciones al seguro médico, a planes de ahorro para el retiro y a planes de ahorro para la salud, seguro de incapacidad, reembolso de estudios y días libres pagados.</p>
      ${compTable}
      <p>Para este gerente de tienda hipotético, las prestaciones suman ${usd(M.BENEFITS)} a un salario de ${usd(M.COMP[0].v)}, además de ${M.PTO_DAYS} días libres pagados.</p>
      <p>Las empresas usan <b>incentivos</b> como aumentos, ascensos y bonos para motivar y conservar a los empleados, porque conservar a un buen empleado suele costar menos que reclutar y capacitar a uno nuevo. En la figura, reemplazar a un gerente cuesta ${usd(M.REPLACE_TOTAL)} (${M.REPLACE.map(r => `${r.k} ${usd(r.v)}`).join(', ')}), mientras que un aumento de ${M.KEEP[0].k.match(/\d+%/)[0]} y un bono cuestan ${usd(M.KEEP_TOTAL)}.</p>
      <p>No toda recompensa es dinero. Las empresas también motivan y retienen a los empleados con ${M.INTANGIBLE.slice(0, -1).join(', ')}, y ${M.INTANGIBLE.at(-1)}.</p>`,
    cam: { target: [ST.benefits + 0.6, 3.4, 0], az: -6, el: 10, dist: 40 }, lit: 'comp', look: {}, scene: 'benefits',
    fig: "Compensación total; reemplazar frente a conservar",
  },
  {
    kicker: '4.2', title: "Indicadores clave de desempeño", sub: "datos que miden el avance hacia las metas",
    body: `
      <p class="lede">Un <b>indicador clave de desempeño</b> (KPI) es un dato que se usa para medir el desempeño de un negocio: su avance hacia metas a corto y largo plazo, y qué tan bien funciona su estrategia.</p>
      <p>Los gerentes eligen KPI ligados a su <b>misión y metas</b>, a la <b>rentabilidad</b> y a mantenerse <b>competitivos y viables</b> a largo plazo. Por eso los KPI cambian de un negocio a otro y de una industria a otra: una tostadora de café da seguimiento a tazas y entregas; una empresa de software, a suscriptores y tiempo de inactividad.</p>
      <p>La figura es el tablero de ${M.BIZ}: un KPI para cada tipo de meta, frente a su objetivo. Los medidores azules cumplen el objetivo; los rojos se quedan cortos.</p>
      ${tbl(['goal', 'KPI', 'result', 'target'], M.DASH.map(d => [d.k, d.kpi, d.fmt(d.v), d.fmt(d.target)]))}
      <p>Un KPI solo es útil si se mide de la misma manera cada vez y alguien actúa en consecuencia: un objetivo no cumplido es una pregunta para la gerencia, no solo un número.</p>`,
    cam: { target: [ST.dash, 2.7, 0], az: 0, el: 6, dist: 54 }, lit: 'dashboard', look: {}, scene: 'dash',
    fig: "Un tablero de KPI",
  },
  {
    kicker: '4.2', title: "KPI financieros", sub: "ingresos, márgenes, flujo de efectivo",
    body: `
      <p class="lede">Las empresas vigilan su <b>salud financiera</b> con KPI como los ingresos, el costo de los bienes vendidos (COGS), la utilidad bruta y el margen de utilidad bruta, los gastos operativos, la utilidad operativa y el margen de utilidad operativa, y el flujo de efectivo.</p>
      ${finTable}
      <p><b>Utilidad bruta</b> = ingresos − COGS; el <b>margen de utilidad bruta</b> la divide entre los ingresos: ${usd(F1.gp)} ÷ ${usd(F1.rev)} = ${pc(F1.gpm)}. La <b>utilidad operativa</b> también resta los gastos operativos (sueldos, renta, mercadotecnia): ${usd(F1.gp)} − ${usd(F1.opex)} = ${usd(F1.op)}, un <b>margen de utilidad operativa</b> de ${pc(F1.opm)}.</p>
      <p>Ambos márgenes subieron este año, así que cada dólar de ventas dejó más utilidad. Pero el <b>flujo de efectivo</b> se volvió negativo, porque ${M.BIZ} pagó ${usd(M.ROASTER)} en efectivo por una segunda tostadora. Un negocio rentable aún puede quedarse corto de efectivo, y por eso los gerentes vigilan ambos.</p>`,
    cam: { target: [ST.fin - 0.6, 0.7, 0], az: 0, el: 4, dist: 42 }, lit: 'opprofit', look: {}, scene: 'fin',
    fig: "Dos años de ingresos, desglosados",
  },
  {
    kicker: '4.2', title: "KPI de clientes y operaciones", sub: "costo de adquisición, valor de vida, entregas a tiempo",
    body: `
      <p class="lede">Las empresas miden el avance hacia sus metas de <b>mercadotecnia y ventas</b> con KPI como el costo de adquisición de clientes, el valor de vida del cliente, las calificaciones de satisfacción, la retención, las ventas totales y la participación de mercado.</p>
      <ul>
        <li><b>Costo de adquisición de clientes</b> (CAC): gasto en mercadotecnia ÷ clientes nuevos = ${usd(M.CUST.spend)} ÷ ${M.CUST.newCust.toLocaleString('en-US')} = ${usd(M.CAC)}.</li>
        <li><b>Valor de vida del cliente</b> (CLV): lo que se espera que un cliente gaste durante la relación, $${M.CUST.order} por pedido × ${M.CUST.visits} pedidos al año × ${M.CUST.years} años = ${usd(M.CLV)}. Un CLV muy superior al CAC significa que vale la pena ganar a cada cliente nuevo.</li>
        <li><b>Retención</b>: ${M.CUST.kept} de ${M.CUST.start.toLocaleString('en-US')} miembros del programa de lealtad siguen comprando un año después, ${pc(M.RETAIN)}; <b>satisfacción</b> ${M.CUST.sat.toFixed(1)} de 5.</li>
        <li><b>Participación de mercado</b>: ${usd(F1.rev)} de un mercado local de ${usd(M.MKT.size)}, ${pc(M.SHARE_MKT)}.</li>
      </ul>
      <p>Las metas de <b>operaciones</b> tienen sus propios KPI: el <b>costo por unidad</b> (COGS ÷ tazas = ${M.usd2(M.UNIT_COST)} por taza), el <b>costo de entrega</b> (${M.usd2(M.DELIV_EACH)} por entrega), la <b>exactitud de los pedidos</b> (${M.OPS.right.toLocaleString('en-US')} de ${M.OPS.orders.toLocaleString('en-US')} correctos, ${pc(M.ACCURACY)}) y el <b>porcentaje de entregas a tiempo</b> (${pc(M.ON_TIME)}: en la figura, ${M.LATE} de cada ${M.GRID} llegan tarde).</p>`,
    cam: { target: [ST.cust - 0.2, 1.6, 0.4], az: 0, el: 32, dist: 44 }, lit: 'clv', look: {}, scene: 'cust',
    fig: "El costo y el valor de un cliente; cincuenta entregas",
  },
  {
    kicker: '4.2', title: "Puntos de referencia", sub: "frente al pasado, frente a la industria",
    body: `
      <p class="lede">Un <b>punto de referencia</b> (benchmark) es una referencia que sirve para comparar datos con un estándar. Puede ser <b>interno</b>, tomado de la propia historia del negocio, o <b>externo</b>, tomado de los estándares de la industria.</p>
      ${benchTable}
      <p>Las empresas comparan los KPI con los puntos de referencia para juzgar el desempeño frente a un estándar conocido, y los dos tipos pueden discrepar. El margen bruto de ${M.BIZ} superó el del año pasado (${pc(F0.gpm)}) pero queda por debajo del ${pc(M.BENCH[0].ind)} de la industria; su tasa de puntualidad bajó respecto al año pasado pero aún supera a la industria. En la figura, la marca de tinta es el año pasado, la marca azul es la industria, y una barra roja está por debajo del punto de referencia de la industria.</p>
      <p>La dirección importa: en la mayoría de los KPI, más alto es mejor, pero en un costo como el costo de adquisición de clientes, más bajo es mejor, así que ${usd(M.CAC)} frente a ${usd(M.BENCH[3].ind)} de la industria es un buen resultado aunque haya subido desde ${usd(M.BENCH[3].last)}.</p>`,
    cam: { target: [ST.bench, 0.4, 0], az: 0, el: 4, dist: 48 }, lit: 'kpis', look: {}, scene: 'bench',
    fig: "Cuatro KPI frente a dos puntos de referencia",
  },
  {
    kicker: '4.3', title: "Estrategia y tácticas", sub: "un plan para alcanzar una meta",
    body: `
      <p class="lede">Una <b>estrategia</b> es un plan o enfoque para lograr una meta. La estrategia empresarial describe cómo un negocio alcanzará metas como la <b>ventaja competitiva</b>, cumplir su misión, aumentar los ingresos, reducir los costos o aumentar la utilidad.</p>
      <p>Las empresas siguen estrategias distintas porque difieren en sus capacidades, su panorama competitivo y su industria. La meta de ${M.BIZ} es subir su margen de utilidad operativa de ${pc(M.GOAL.from)} a ${pc(M.GOAL.to)} en ${M.GOAL.years} años; su estrategia es ${M.STRAT}.</p>
      <p>Una estrategia clara permite a un negocio <b>movilizar y alinear sus recursos</b> en una sola meta o desafío, lo que hace más probable el éxito. La estrategia guía entonces las decisiones y la elección de <b>tácticas</b>, las acciones que la hacen avanzar:</p>
      <ul>${M.TACTICS.map(t => `<li>${t}</li>`).join('')}</ul>
      <p>Para definir una estrategia, juzgar si funciona y cambiarla, las empresas identifican, reúnen y siguen <b>datos</b> sobre ${M.DATA.slice(0, -1).join(', ')} y ${M.DATA.at(-1)}. En la figura, los resultados fluyen de regreso desde cada táctica, a través de los datos, hasta la estrategia.</p>`,
    cam: { target: [ST.strat + 1.0, 3.8, 0], az: 0, el: 12, dist: 52 }, lit: 'tactics', look: {}, scene: 'strat',
    fig: "Meta, estrategia, tácticas, datos",
  },
  {
    kicker: '4.3', title: "El modelo PACED", sub: "una forma deliberada de decidir",
    body: `
      <p class="lede">Los gerentes, y las personas en general, suelen usar un <b>proceso deliberativo</b> para las decisiones importantes: definir el problema, desarrollar alternativas, fijar criterios y evaluar las alternativas para decidir la mejor. El <b>modelo PACED</b> nombra sus cinco pasos.</p>
      <ul>${M.PACED.map(p => `<li><b>${p.k}</b>: ${p.what}</li>`).join('')}</ul>
      <p>El orden importa. Fijar los <b>criterios antes</b> de evaluar evita que un gerente elija primero y busque razones después, y enumerar al menos dos <b>alternativas</b> reales evita que la decisión sea un sí o un no a la primera idea.</p>
      <p>La pregunta de decisión empresarial del examen AP sigue los mismos pasos: presenta un negocio, un problema u oportunidad y dos alternativas, y pide criterios, una comparación con evidencia y una recomendación.</p>`,
    cam: { target: [ST.paced, 0.6, 1.6], az: 0, el: 34, dist: 62 }, lit: 'choice', look: {}, scene: 'paced',
    fig: "Problema, alternativas, criterios, evaluación, decisión",
  },
  {
    kicker: '4.3', title: "Criterios de decisión y ROI", sub: "costos y beneficios cuantificables e intangibles",
    body: `
      <p class="lede">Los <b>criterios de decisión</b> son los costos y beneficios clave que se ponderan al decidir. Algunos son <b>cuantificables</b>, como el efecto en los costos de producción, las ventas totales y la utilidad; otros son <b>intangibles</b>, como el efecto en la reputación, la misión y los valores centrales.</p>
      <p>Los criterios suelen incluir uno financiero: qué opción da el mayor <b>retorno sobre la inversión</b> (ROI), es decir, la utilidad adicional que genera una inversión dividida entre su costo.</p>
      ${roiTable}
      <p>El ROI de A es ${usd(M.ALT[0].profit)} ÷ ${usd(M.ALT[0].cost)} = ${pc(M.ALT[0].roi)}; el de B es ${usd(M.ALT[1].profit)} ÷ ${usd(M.ALT[1].cost)} = ${pc(M.ALT[1].roi)}. A agrega más utilidad en dólares, pero B gana más por cada dólar invertido.</p>
      <p>Otros criterios son:</p>
      <ul>${M.CRIT_KINDS.map(([k, v]) => `<li><b>${k}</b>: ${v}</li>`).join('')}</ul>`,
    cam: { target: [ST.roi - 1.4, 0.6, 0], az: 0, el: 4, dist: 52 }, lit: 'roi', look: {}, scene: 'roi',
    fig: "Costo, utilidad adicional y ROI",
  },
  {
    kicker: '4.3', title: "Cómo ponderar las alternativas", sub: "marcos de análisis, compensaciones y datos imperfectos",
    body: `
      <p class="lede">Los gerentes usan <b>marcos estratégicos</b> para evaluar alternativas: permiten sopesar de forma sistemática las variables internas y externas de cada opción frente a las metas y la estrategia a largo plazo. Una matriz de decisión ponderada es una de las más simples.</p>
      ${matTable}
      <p>Cada calificación se multiplica por el peso de su criterio y los productos se suman: A obtiene ${M.SCORE.A.map((v, i) => `${M.W0[i].toFixed(1)}×${v}`).join(' + ')} = ${M.TOT0.A.toFixed(1)}, y B obtiene ${M.TOT0.B.toFixed(1)}. B gana, por poco.</p>
      <p>Pero los criterios <b>entran en conflicto</b>, y alguien tiene que decidir cuánto vale cada uno. En la figura el peso de marca y misión sube a ${M.W1[1].toFixed(1)} y el del ROI baja a ${M.W1[0].toFixed(1)}: el total de A sube a ${M.TOT1.A.toFixed(1)} y el de B baja a ${M.TOT1.B.toFixed(1)}. La respuesta se invierte más o menos a un tercio del recorrido.</p>
      <p>Con frecuencia los gerentes deben priorizar criterios en conflicto con <b>datos limitados o imperfectos</b>, aquí utilidades proyectadas y calificaciones estimadas, de modo que incluso una decisión cuidadosa puede resultar errada. Un buen proceso hace visible el razonamiento, para poder revisarlo y corregirlo a medida que llegan los datos.</p>`,
    cam: { target: [ST.matrix + 0.6, 2.9, 0], az: 0, el: 6, dist: 50 }, lit: 'weights', look: {}, scene: 'matrix',
    fig: "Una matriz de decisión ponderada",
  },
  {
    kicker: '4.4', title: "Las cinco fuerzas de Porter", sub: "qué tan difícil es obtener utilidades en un mercado",
    body: `
      <p class="lede">Las <b>cinco fuerzas de Porter</b>, expuestas por Michael Porter, de la Harvard Business School, en la <i>Harvard Business Review</i> en 1979, son un marco para juzgar la intensidad competitiva, el atractivo y la rentabilidad potencial de un mercado. Un negocio puede usarlo para decidir a qué mercado nuevo entrar o qué estrategia de precios adoptar.</p>
      <p>Cada fuerza describe cómo el poder de un grupo podría amenazar la capacidad de un negocio para competir:</p>
      <ul>
        <li><b>Rivalidad competitiva</b>: qué tan intensamente compiten los negocios existentes, según el número de rivales, qué tan diferenciados son sus productos y cuánto poder tienen sobre los precios. Suele ser la fuerza más intensa.</li>
        <li><b>Amenaza de nuevos entrantes</b>: qué tan fácil es que entren negocios nuevos, según las <b>barreras de entrada</b>.</li>
        <li><b>Amenaza de sustitutos</b>: productos que satisfacen la misma necesidad del cliente pero no son competidores directos, como lo es preparar café en casa para una cafetería.</li>
        <li><b>Poder de los clientes</b>: la capacidad de los compradores para bajar los precios, determinada por cuántos clientes hay, los costos de adquisición y los <b>costos de cambio</b>, el dinero y el costo psicológico de cambiar de producto o de marca.</li>
        <li><b>Poder de los proveedores</b>: la capacidad de quienes ofrecen recursos para subir los costos de los insumos, los precios de materias primas y piezas. Qué tan competitivo es el mercado de recursos determina cuánto poder tienen los proveedores.</li>
      </ul>`,
    cam: { target: [ST.forces, 0.6, 0.8], az: 0, el: 52, dist: 56 }, lit: 'f-0', look: {}, scene: 'forces',
    fig: "Cinco fuerzas alrededor de un mercado",
  },
  {
    kicker: '4.4', title: "Cómo leer las cinco fuerzas", sub: "fuerzas intensas, un mercado menos atractivo",
    body: `
      <p class="lede">Un mercado es <b>menos atractivo</b> cuando las fuerzas competitivas son intensas, pues reducen la utilidad potencial, y <b>más atractivo</b> cuando son débiles.</p>
      ${forceTable}
      <p>Para juzgar cada fuerza, un negocio se pregunta: ¿cuántos competidores directos hay y qué tan parecidos son sus productos? ¿Qué tan altas son las barreras de entrada? ¿Con qué facilidad pueden los clientes satisfacer la necesidad de otra manera? ¿Cuántos clientes hay, qué parte de las ventas es cada uno y cuánto les cuesta cambiar? ¿Cuántos proveedores podría usar y cuánto costaría cambiar?</p>
      <p>El mercado local de café de ${M.BIZ} califica ${M.FORCES.map(f => `${f.short} ${f.v}`).join(', ')}, sobre 5 cada uno: ${M.FORCE_SUM} de 25. La rivalidad, la entrada y los sustitutos son fuertes; los clientes son muchos y pequeños, así que son débiles; los proveedores quedan en un punto medio. En la figura cada fuerza avanza de débil a fuerte por turno, y el bloque del centro, lo que queda por ganar, se encoge a medida que las fuerzas se suman.</p>`,
    cam: { target: [ST.forces, 0.6, 0.8], az: 18, el: 40, dist: 52 }, lit: 'potential', look: { read: 1 }, scene: 'forces',
    fig: "Cada fuerza, de débil a fuerte",
  },
  {
    kicker: '4.4', title: "Análisis FODA (SWOT)", sub: "fortalezas, debilidades, oportunidades, amenazas",
    body: `
      <p class="lede">El <b>análisis FODA (SWOT)</b> es un marco para evaluar los factores internos y externos que afectan la capacidad de un negocio para lograr sus metas y mantenerse competitivo.</p>
      <ul>
        <li>Las <b>fortalezas</b> son ventajas internas: competencias centrales, reconocimiento de marca, propiedad intelectual, calidad del producto, fondos suficientes, empleados capacitados, una cadena de suministro eficiente.</li>
        <li>Las <b>debilidades</b> son desventajas internas: falta de competencias centrales, bajo reconocimiento de marca, fallas del producto, fondos limitados, dificultad para contratar personal capacitado, mal servicio al cliente, tecnología obsoleta, riesgos en la cadena de suministro.</li>
        <li>Las <b>oportunidades</b> son factores externos fuera del control del negocio que pueden beneficiarlo: crecimiento del mercado, menor competencia, nueva tecnología, cambios favorables en la regulación gubernamental.</li>
        <li>Las <b>amenazas</b> son factores externos fuera de su control que pueden perjudicarlo: alza en el costo de los insumos, desastres naturales, regulación desfavorable e <b>innovación disruptiva</b> que cambia la forma en que los clientes satisfacen sus necesidades.</li>
      </ul>
      <p>La prueba para clasificar un factor son dos preguntas: ¿está dentro del negocio o fuera de él, y ayuda o perjudica? La figura clasifica uno por uno los factores de ${M.BIZ} en la cuadrícula.</p>`,
    cam: { target: [ST.swot, 0.4, 1.2], az: 0, el: 58, dist: 44 }, lit: 'factors', look: {}, scene: 'swot',
    fig: "Una cuadrícula FODA (SWOT)",
  },
  {
    kicker: '4.4', title: "Cómo aplicar el análisis FODA (SWOT)", sub: "de la cuadrícula a una estrategia",
    body: `
      <p class="lede">Un análisis FODA (SWOT) examina las <b>capacidades internas</b> de un negocio (recursos financieros, físicos y humanos, y activos intangibles como el reconocimiento de marca, la reputación y la propiedad intelectual) y decide si cada una es una fortaleza o una debilidad al compararla con los rivales, los estándares de la industria, el desempeño pasado y el entorno externo.</p>
      <p>Juzga los <b>factores externos</b> (el tamaño potencial del mercado, las preferencias de los clientes, los factores <b>PESTEL</b>, es decir, ${M.PESTEL.slice(0, -1).join(', ')} y ${M.PESTEL.at(-1)}, y las cinco fuerzas de Porter) para decidir si el clima es favorable.</p>
      ${swotTable}
      <p>Los resultados guían las decisiones estratégicas: <b>aprovechar</b> las fortalezas, <b>atender</b> las debilidades, <b>capitalizar</b> las oportunidades y <b>responder</b> a las amenazas. Para ${M.BIZ}:</p>
      <ul>${M.QUAD.map((Q, q) => `<li>${cap(Q.act)} ${Q.k.toLowerCase()}: ${M.ACTIONS[q]}.</li>`).join('')}</ul>`,
    cam: { target: [ST.swot, 0.4, 0.8], az: 0, el: 62, dist: 78 }, lit: 'actions', look: { act: 1 }, scene: 'swot',
    fig: "Del FODA (SWOT) a la acción",
  },
];

export const PLATES = {
  functions: { text: "Las cuatro funciones de la administración, como estaciones de un solo circuito: evaluar lleva de vuelta a planear.", facts: s => { const f = M.FUNCS[M.funcNow(M.clk(s)).k]; return [['now', f.k], ['what', f.what]]; } },
  resources: { text: "Lo que dirige la administración: recursos humanos (empleados), recursos financieros (dinero) y recursos físicos (equipo, edificios).", facts: () => M.RESOURCES.map(r => [r, r === 'human' ? 'employees' : r === 'financial' ? "dinero, crédito" : "tostadoras, cafés, camionetas"]) },
  work: { text: "La administración en acción, recorriendo el ciclo.", facts: s => [['function', M.FUNCS[M.funcNow(M.clk(s)).k].k]] },
  ceo: { text: "El director ejecutivo dirige todo el negocio y responde ante sus dueños.", facts: () => [['level', 'executive']] },
  mission: { text: "La visión y la misión con las que se alinea el trabajo de cada departamento.", facts: () => [['mission', M.ORG.mission]] },
  heads: { text: "Los gerentes de departamento dirigen departamentos especializados y coordinan el trabajo de sus empleados.", facts: s => { const d = M.ORG.depts[M.deptNow(M.clk(s)).k]; return [['department', d.k], ['manager', d.head], ['supervises', d.sup.join(', ')]]; } },
  supervisors: { text: "Los supervisores dirigen el trabajo diario de los empleados que les reportan.", facts: () => [['level', "primera línea"]] },
  links: { text: "Líneas de mando: cada persona reporta a un gerente por encima.", facts: () => [] },
  flow: { text: "Una instrucción baja por un departamento (rojo); un informe vuelve a subir (azul).", facts: s => [['department', M.ORG.depts[M.deptNow(M.clk(s)).k].k]] },
  manager: { text: "Un líder se comunica con todas las partes interesadas: habla con claridad y persuasión, escucha y actúa según la retroalimentación.", facts: () => M.LEAD_SKILLS.map((k, i) => [`skill ${i + 1}`, k]) },
  stakeholders: { text: "Las personas con las que tratan los líderes de un negocio.", facts: s => [['now', M.STAKE[M.stakeNow(M.clk(s)).k]]] },
  messages: { text: "Un mensaje de salida (rojo) y retroalimentación de regreso (azul).", facts: () => M.TALK_SKILLS.map((k, i) => [`skill ${i + 1}`, k]) },
  firm: { text: `${M.BIZ}: el trabajo que hace por sí misma es donde están sus competencias centrales.`, facts: () => [["tareas internas", `${M.TASKS.filter(t => !t.out).length}`], ['outsourced', `${M.TASKS.filter(t => t.out).length}`]] },
  tasks: { text: "El trabajo diario, cada tarea con su competencia.", facts: s => { const t = M.TASKS[M.taskNow(M.clk(s)).k]; return [['task', t.k], ["a cargo de", t.who], ['competency', t.comp]]; } },
  staff: { text: "Empleados contratados o capacitados en la competencia que necesita cada tarea.", facts: () => M.TRAINING.map((k, i) => [i ? '' : 'training', k]) },
  outsourced: { text: "Trabajo fuera de las competencias centrales, comprado a otras empresas.", facts: () => M.TASKS.filter(t => t.out).map(t => [t.k, t.who]) },
  paylines: { text: "Pago por hora (tinta), salario (gris) y comisión (azul) en una semana hipotética.", facts: s => { const q = M.payQ(M.clk(s)); return [['output', `${Math.round(q)} units`], ['hourly', usd(M.payHourly())], ['salary', usd(M.paySalary())], ['commission', usd(M.payComm(q))]]; } },
  piece: { text: `Pago por pieza: $${M.PAY.piece} por cada unidad producida. Paga más en una semana muy activa y menos en una lenta.`, facts: s => { const q = M.payQ(M.clk(s)); return [['output', `${Math.round(q)} units`], ['pay', usd(M.payPiece(q))]]; } },
  week: { text: "La producción de la semana, de lenta a muy activa.", facts: s => [['output', `${Math.round(M.payQ(M.clk(s)))} units`]] },
  comp: { text: "Compensación total: salario más prestaciones. Hipotética.", facts: () => M.COMP.map(c => [c.k, usd(c.v)]) },
  replace: { text: "Lo que cuesta reemplazar a un gerente que se va. Hipotético.", facts: () => M.REPLACE.map(c => [c.k, usd(c.v)]) },
  keep: { text: "Lo que cuesta conservarlo: un aumento y un bono. Hipotético.", facts: () => M.KEEP.map(c => [c.k, usd(c.v)]) },
  dashboard: { text: `Los KPI de ${M.BIZ}, uno para cada tipo de meta.`, facts: () => M.DASH.map(d => [d.k, `${d.fmt(d.v)} (objetivo ${d.fmt(d.target)})`]) },
  ...Object.fromEntries(M.DASH.map(d => [`g-${d.k}`, { text: `Una meta de ${d.k}, medida con ${d.kpi}. ${M.met(d) ? "Objetivo cumplido." : "Objetivo no cumplido."}`, facts: () => [['KPI', d.kpi], ['result', d.fmt(d.v)], ['target', d.fmt(d.target)]] }])),
  stacks: { text: "Los ingresos de cada año divididos en COGS, gastos operativos y utilidad operativa.", facts: () => M.FIN.map(y => [y.yr, `ingresos ${usd(y.rev)}, COGS ${usd(y.cogs)}, gastos operativos ${usd(y.opex)}`]) },
  opprofit: { text: "Utilidad operativa: ingresos − COGS − gastos operativos.", facts: () => M.FIN.map(y => [y.yr, `${usd(y.op)}, margen ${pc(y.opm)}`]) },
  cash: { text: "Flujo de efectivo: el cambio en el efectivo durante el año. La utilidad y el efectivo no son lo mismo.", facts: () => M.FIN.map(y => [y.yr, `${y.cash < 0 ? '−' : '+'}${usd(Math.abs(y.cash))}`]) },
  cac: { text: "Costo de adquisición de clientes: gasto en mercadotecnia ÷ clientes nuevos.", facts: () => [['spending', usd(M.CUST.spend)], ["clientes nuevos", M.CUST.newCust.toLocaleString('en-US')], ['CAC', usd(M.CAC)]] },
  clv: { text: "Valor de vida del cliente: pedido promedio × pedidos al año × años, construido aquí año por año.", facts: () => [['order', `$${M.CUST.order}`], ["un año", `${M.CUST.visits}`], ['years', `${M.CUST.years}`], ['CLV', usd(M.CLV)]] },
  deliveries: { text: `Entregas a tiempo, ${M.GRID} a la vez: en rojo las que llegan tarde.`, facts: () => [["a tiempo", pc(M.ON_TIME)], ["exactitud de los pedidos", pc(M.ACCURACY)], ["costo por entrega", M.usd2(M.DELIV_EACH)]] },
  kpis: { text: "Los KPI de este año, cada uno en su propia escala.", facts: s => { const b = M.BENCH[M.benchNow(M.clk(s)).k]; return [['KPI', b.k], ["este año", b.fmt(b.v)], ["vs. el año pasado", M.beats(b, b.last) ? 'better' : 'worse'], ["vs. la industria", M.beats(b, b.ind) ? 'better' : 'worse']]; } },
  internal: { text: "Un punto de referencia interno: el pasado del propio negocio.", facts: () => M.BENCH.map(b => [b.k, b.fmt(b.last)]) },
  external: { text: "Un punto de referencia externo: el estándar de la industria.", facts: () => M.BENCH.map(b => [b.k, b.fmt(b.ind)]) },
  goalflag: { text: "La meta a la que sirve la estrategia.", facts: () => [['now', pc(M.GOAL.from)], ['target', pc(M.GOAL.to)], ['within', `${M.GOAL.years} years`]] },
  strategy: { text: "La estrategia: cómo alcanzará el negocio la meta.", facts: () => [['strategy', M.STRAT]] },
  tactics: { text: "Las tácticas: las acciones que llevan a cabo la estrategia.", facts: s => [['now', M.TACTICS[M.tacNow(M.clk(s)).k]]] },
  data: { text: "Los datos que definen, evalúan y modifican la estrategia.", facts: () => M.DATA.map((d, i) => [i ? '' : 'on', d]) },
  paced: { text: "El modelo PACED: cinco pasos de una decisión deliberada.", facts: () => M.PACED.map(p => [p.k, p.what]) },
  alts: { text: "Las dos alternativas sobre la mesa.", facts: () => M.ALT.map(a => [a.k, a.name]) },
  choice: { text: "La decisión, avanzando por los pasos.", facts: s => { const i = Math.min(Math.floor(M.pacedAt(M.clk(s))), 4); return [['step', M.PACED[i].k]]; } },
  costs: { text: "Lo que cuesta de entrada cada alternativa.", facts: () => M.ALT.map(a => [a.k, usd(a.cost)]) },
  profits: { text: "La utilidad adicional que se proyecta que aporta cada una al año.", facts: () => M.ALT.map(a => [a.k, usd(a.profit)]) },
  roi: { text: "Retorno sobre la inversión: utilidad adicional ÷ costo de la inversión.", facts: () => M.ALT.map(a => [a.k, `${usd(a.profit)} ÷ ${usd(a.cost)} = ${pc(a.roi)}`]) },
  grid: { text: "Cada alternativa calificada de 1 a 5 en cada criterio; 5 es lo mejor (en riesgo, 5 es el menos riesgoso).", facts: () => M.CRIT.map((c, i) => [c, `A ${M.SCORE.A[i]}, B ${M.SCORE.B[i]}`]) },
  weights: { text: "Cuánto vale cada criterio. Pasar peso del ROI a la marca invierte la decisión.", facts: s => { const w = M.wAt(M.weighT(M.clk(s))); return M.CRIT.map((c, i) => [c, w[i].toFixed(2)]); } },
  totals: { text: "Los totales ponderados: el más alto (rojo) gana.", facts: s => { const w = M.wAt(M.weighT(M.clk(s))); return [['A', M.total('A', w).toFixed(2)], ['B', M.total('B', w).toFixed(2)]]; } },
  market: { text: `El mercado local de café de ${M.BIZ}: Juniper (azul) y sus rivales.`, facts: () => [] },
  potential: { text: "La utilidad que las fuerzas dejan por ganar: se encoge a medida que se fortalecen.", facts: () => [['forces', `${M.FORCE_SUM} de 25`]] },
  ...Object.fromEntries(M.FORCES.map((f, i) => [`f-${i}`, { text: `${cap(f.k)}: ${f.why}.`, facts: () => [['rating', `${f.v} de 5`], ["intensa cuando", f.strong], ["débil cuando", f.weak]] }])),
  swotboard: { text: "FODA (SWOT): filas dentro y fuera del negocio, columnas útil y perjudicial.", facts: () => M.QUAD.map(Q => [Q.k, `${Q.side}, ${Q.help ? 'helpful' : 'harmful'}`]) },
  factors: { text: `Los factores de ${M.BIZ}, cada uno clasificado en su cuadrante.`, facts: s => { const f = M.SWOT[M.swotNow(M.clk(s)).k]; return [['factor', f.k], ['quadrant', M.QUAD[f.q].k]]; } },
  actions: { text: "Qué hacer con cada cuadrante.", facts: () => M.QUAD.map((Q, q) => [Q.act, M.ACTIONS[q]]) },
};
