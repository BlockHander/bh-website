// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Every number comes from model.js. Kestrel Bottles and every other business, town, survey and score here are
// hypothetical, made up to teach with.
import * as M from './model.js';
import { ST } from './world.js';

const $ = M.usd, pc = v => `${Math.round(100 * v)}%`, sgn = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);
const K = M.CO;
const scoreTable = tbl(['factor', M.TOWNS[0], M.TOWNS[1]], [...M.SCORES.map(r => [r.f, `${sgn(r.a)} (${r.why[0]})`, `${sgn(r.b)} (${r.why[1]})`]), ["<b>total</b>", `<b>${sgn(M.TOTAL[0])}</b>`, `<b>${sgn(M.TOTAL[1])}</b>`]]);
const orgTable = tbl(['', 'revenue', 'costs', "utilidad o excedente"], M.ORGS.map((o, i) => [`<b>${o.k}</b>`, $(o.rev), $(o.cost), $(M.PROFIT[i])]));
const ethicsTable = tbl(['stakeholder', ...M.OPTIONS.map((o, i) => (i ? "vender discretamente" : 'recall'))], [...M.STAKE.map((k, i) => [`${k.k} (${k.in ? 'internal' : 'external'})`, ...M.OPTIONS.map(o => sgn(o.v[i]))]), ["<b>total</b>", ...M.NET.map(v => `<b>${sgn(v)}</b>`)]]);
const formTable = tbl(['', "quién decide", "¿los dueños responden con su patrimonio personal?", "acceso a financiamiento"], M.FORMS.map(f => [`<b>${f.k}</b>`, f.control, f.shield ? 'no' : 'yes', f.funding >= 5 ? 'greatest' : 'limited']));
const supplierTable = tbl(['', "precio por tapa", "tasa de defectos", "plazo de entrega", "riesgo principal"], M.SUPPLIERS.map(s => [`<b>${s.k}</b>`, $(s.cost), `${s.defect}%`, `${s.lead} days`, s.risk]));
const makeTable = tbl(['', "botellas al día", "al mes", "costo por botella"], M.MAKE.map(m => [`<b>${m.k}</b>`, m.per.toLocaleString('en-US'), (m.per * M.DAYS).toLocaleString('en-US'), $(m.cost)]));
const SB = M.SCALE.before, SA = M.SCALE.after;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Empresas, competencia y nuevas ideas", sub: "de un problema a una empresa",
    body: `
      <p class="lede">Todo negocio, desde una tienda de barrio hasta una corporación global, nace como una idea y sobrevive solo vendiendo productos que resuelven los problemas de los clientes, satisfacen sus necesidades o sus deseos.</p>
      <p>Este capítulo sigue ese camino: qué es un negocio y cómo crea valor; cómo funcionan los mercados y cómo compiten en ellos las empresas; las fuerzas externas que hacen que un mercado sea atractivo o riesgoso; de dónde vienen las ideas nuevas y cómo se ponen a prueba; la visión, las metas y la ética que guían las decisiones; cómo se organiza un negocio; y cómo fabrica y entrega sus productos.</p>
      <p>El <b>Business Canvas Project</b> del curso, elaborado a lo largo de las Unidades 1–4, te pide desarrollar una idea de producto propia en seis componentes: ${M.CANVAS.slice(0, -1).join(', ').toLowerCase()} y ${M.CANVAS.at(-1).toLowerCase()}. La figura deja caer sobre el lienzo, uno por uno, los siete entregables de la Unidad 1. El día del examen, la primera pregunta de respuesta libre te pide presentar ese producto y defenderlo con tu propia evidencia.</p>
      <p>Un ejemplo recorre todo el capítulo: <b>${K}</b>, una empresa emergente hipotética que fabrica una botella de agua aislante y a prueba de fugas para estudiantes.</p>`,
    cam: { target: [ST.canvas, 0, 0.8], az: 0, el: 58, dist: 60 }, lit: 'cards', look: {}, scene: 'canvas',
    fig: "El Business Canvas, Unidad 1",
  },
  {
    kicker: '1.1', title: "¿Qué es un negocio?", sub: "clientes, consumidores y ajuste entre problema y solución",
    body: `
      <p class="lede">Un <b>negocio</b> es una organización que produce y distribuye <b>productos</b>: bienes, servicios o ambos. Puede ser de cualquier tamaño, medido por su alcance geográfico, su número de empleados o sus ingresos, y puede atender a los clientes en persona o de forma virtual.</p>
      <p>Un <b>cliente</b> es una persona o empresa que compra un bien o servicio. Un <b>consumidor</b> es una persona que lo usa, lo haya comprado o no. En la figura ${M.BUYER.customer} compra una botella de ${K} y ${M.BUYER.consumer} la lleva a la escuela: el padre es el cliente y el hijo es el consumidor.</p>
      <p>Las empresas buscan los problemas, necesidades y deseos de los clientes, llamados <b>oportunidades de mercado</b>, y desarrollan bienes y servicios para atenderlos. Un producto que responde a la oportunidad logra el <b>ajuste entre problema y solución</b>.</p>
      <p>Ningún negocio puede satisfacer a todos los clientes potenciales. Debe elegir en qué problemas, necesidades y deseos concentrarse, y a qué clientes atender. ${K} sopesa tres grupos:</p>
      <ul>${M.GROUPS.map(g => `<li><b>${g.k}</b>: ${g.need}${g.served ? " (el grupo que elige)" : ''};</li>`).join('')}</ul>
      <p>Elige el primero, cuyo problema resuelve su tapa a prueba de fugas, y deja los otros a los rivales.</p>`,
    cam: { target: [ST.fit - 0.4, 1.2, 0.6], az: 0, el: 20, dist: 82 }, lit: 'target', look: {}, scene: 'fit',
    fig: "Elegir a quién atender",
  },
  {
    kicker: '1.1', title: "Creación y captura de valor", sub: "valor, precio y costo",
    body: `
      <p class="lede">El <b>valor</b> es el mérito o beneficio de un producto para sus clientes. Crearlo y capturarlo son cosas distintas.</p>
      <p>La <b>creación de valor</b> ocurre cuando un negocio ofrece un producto que responde a los problemas, necesidades y deseos de los clientes. Un estudiante cuyos libros se mantienen secos recibe algo por lo que vale la pena pagar.</p>
      <p>La <b>captura de valor</b> ocurre cuando el negocio puede cobrar a los clientes un precio más alto por el producto que lo que costó producirlo. La figura apila una botella de ${K} (cifras hipotéticas):</p>
      <ul>
        <li>cuesta ${$(M.VAL.cost)} producirla (gris);</li>
        <li>se vende en ${$(M.VAL.price)}, así que el negocio captura ${$(M.VAL.price)} − ${$(M.VAL.cost)} = <b>${$(M.CAPTURE)}</b> por botella (rojo);</li>
        <li>un cliente típico juzga que vale ${$(M.VAL.worth)}, así que el cliente se queda con ${$(M.VAL.worth)} − ${$(M.VAL.price)} = ${$(M.KEEP)} de valor por encima del precio (azul).</li>
      </ul>
      <p>Un negocio puede crear valor y no lograr capturarlo: un producto que los clientes adoran pero que cuesta más producir de lo que están dispuestos a pagar crea valor pero no captura nada. Subir el precio captura más, pero solo mientras los clientes sigan juzgando que el producto vale más de lo que les cuesta.</p>`,
    cam: { target: [ST.value + 1.6, 4.4, 0], az: -8, el: 8, dist: 40 }, lit: 'capture', look: {}, scene: 'value',
    fig: "El valor de una botella",
  },
  {
    kicker: '1.2', title: "Los mercados y el precio de mercado", sub: "compradores y vendedores en un intercambio voluntario",
    body: `
      <p class="lede">Las empresas operan dentro de <b>mercados</b>, que pueden ser locales, regionales o globales. Un mercado es cualquier espacio físico o virtual donde las empresas (los vendedores) interactúan con sus clientes (los compradores).</p>
      <p>El intercambio en un mercado es <b>voluntario</b>: nadie está obligado a comprar ni a vender. Cada operación genera <b>ingresos</b> para el vendedor y crea valor para el comprador, que obtiene un producto que necesita o desea.</p>
      <p>Los vendedores buscan precios más altos, para obtener utilidades; los compradores buscan precios más bajos, para ahorrar. En un <b>mercado competitivo</b> estas dos presiones se encuentran y tienden a establecer un <b>precio de mercado vigente</b>.</p>
      <p>La figura es un mercado de agricultores hipotético de pintas de fresas. Los vendedores empiezan pidiendo ${M.ASKS.map(a => $(a)).join(', ')}; los compradores empiezan ofreciendo ${M.OFFERS.map(a => $(a)).join(', ')}. Un vendedor que pide mucho más que los demás no vende nada, y un comprador que ofrece mucho menos que los demás no compra nada, así que los precios pedidos bajan y las ofertas suben hasta que se hacen operaciones a unos <b>${$(M.PRICE)}</b>.</p>
      <p>La economía dibuja este encuentro como curvas de oferta y demanda; dibujar esas gráficas queda fuera de este examen, que te pide explicar la interacción con palabras.</p>`,
    cam: { target: [ST.market + 0.6, 3.9, 0], az: 0, el: 8, dist: 48 }, lit: 'price', look: {}, scene: 'market',
    fig: "Surge un precio",
  },
  {
    kicker: '1.2', title: "Ventaja competitiva", sub: "qué tan competitivos son los mercados y cómo ganan en ellos las empresas",
    body: `
      <p class="lede">La <b>ventaja competitiva</b> es la capacidad de superar a los <b>rivales</b> (otros negocios del mismo mercado). Lleva a una mayor <b>participación de mercado</b> y, potencialmente, a mayores utilidades.</p>
      <p>Los mercados difieren en qué tan competitivos son, según el número de negocios y productos rivales, hasta qué punto las empresas crean <b>productos diferenciados</b> (con rasgos distintivos) y qué tan fácil es que los rivales ofrezcan productos idénticos o similares a un precio menor. Esa competitividad determina qué estrategias usa un negocio. La figura envía una empresa nueva a cuatro mercados:</p>
      <ul>
        <li><b>Productos básicos (commodities).</b> Los mercados de muchos bienes agrícolas y otros productos básicos tienden a ser muy competitivos: el trigo es trigo. Allí las empresas buscan ventaja produciendo con la mayor eficiencia posible, para cobrar el precio más bajo posible.</li>
        <li><b>Rivales diferenciados.</b> Donde los productos son distintos, los negocios muestran a los clientes que el suyo es superior: mayor calidad, rasgos únicos, mejor servicio al cliente, precios más bajos o mercadotecnia más eficaz.</li>
        <li><b>Barreras de entrada.</b> Las empresas pueden crear o reforzar obstáculos que dificultan la competencia de las empresas nuevas: ${M.BARRIERS.slice(0, -1).join(', ')} y ${M.BARRIERS.at(-1)}. Una patente de utilidad de EE. UU., por ejemplo, suele durar ${M.PATENT_YEARS} años desde su fecha de presentación.</li>
        <li><b>Monopolio.</b> Un mercado con un solo negocio que produce un bien o servicio único no tiene competencia. Un monopolio no tiene que competir por clientes, y puede proteger esa posición manteniendo sus barreras de entrada.</li>
      </ul>`,
    cam: { target: [ST.compete, 1.0, 1.2], az: 0, el: 32, dist: 92 }, lit: 'entrant', look: {}, scene: 'compete',
    fig: "Cuatro mercados, un nuevo participante",
  },
  {
    kicker: '1.3', title: "Factores PESTEL", sub: "seis fuerzas externas sobre todo negocio",
    body: `
      <p class="lede">Los <b>factores PESTEL</b> son las fuerzas políticas, económicas, sociales, tecnológicas, ambientales y legales que dan forma al panorama empresarial y deciden qué tipos de negocio son viables en un mercado. La figura presiona a ${K} con cada una por turno, en azul una oportunidad y en rojo una amenaza.</p>
      <ul>
        <li><b>Políticos</b>: políticas y dinámicas políticas como la política comercial, los impuestos y subsidios, los mandatos, las prohibiciones y la estabilidad política. Fomentan unas actividades y desalientan otras: los subsidios y mandatos apoyan una actividad, las prohibiciones la limitan, y los impuestos financian al gobierno y también pueden limitar lo que se grava. (${cap(M.PESTEL[0].ex)}.)</li>
        <li><b>Económicos</b>: estabilidad económica, ingresos de los hogares, inflación, desempleo y tasas de interés. La estabilidad y el desempeño de la economía determinan cuánto gastan los consumidores, las empresas y el gobierno, y en qué. A la mayoría de los negocios les va mejor en una economía fuerte y estable, pero algunos prosperan atendiendo necesidades en una economía débil, como las tiendas de descuento y los talleres de reparación. (${cap(M.PESTEL[1].ex)}.)</li>
        <li><b>Sociales</b>: tendencias de la sociedad y la cultura, como la demografía, las normas culturales, las tendencias de estilo de vida y el crecimiento de la población. Los negocios de consumo sobreviven atendiendo las necesidades y deseos que estas tendencias moldean. (${cap(M.PESTEL[2].ex)}.)</li>
        <li><b>Tecnológicos</b>: acceso a internet, producción automatizada y ritmo de la innovación. Los sistemas de producción, distribución y comunicación con los clientes dependen de la tecnología disponible. (${cap(M.PESTEL[3].ex)}.)</li>
        <li><b>Ambientales</b>: geografía, acceso a recursos renovables y no renovables, políticas de manejo de residuos y opiniones ambientales de los consumidores. El clima, los recursos y los desastres naturales pueden limitar la producción y la distribución, y las opiniones de los clientes moldean lo que compran. (${cap(M.PESTEL[4].ex)}.)</li>
        <li><b>Legales</b>: leyes laborales, de protección al consumidor, de salud y seguridad, ambientales, de propiedad intelectual y antimonopolio. Cambian los costos de operación y deciden si ciertas operaciones son siquiera legales. (${cap(M.PESTEL[5].ex)}.)</li>
      </ul>`,
    cam: { target: [ST.pestel, 0.5, 1.0], az: 0, el: 50, dist: 50 }, lit: 'factors', look: {}, scene: 'pestel',
    fig: "Seis fuerzas sobre un negocio",
  },
  {
    kicker: '1.3', title: "Cómo evaluar un mercado con PESTEL", sub: "atractivo, riesgo y carreras",
    body: `
      <p class="lede">Un negocio evalúa una oportunidad de mercado con el <b>marco PESTEL</b>: identifica los factores que importan para su producto o idea y valora cómo cada uno hace al mercado más atractivo o más riesgoso.</p>
      <p>Es más probable que un negocio entre a un mercado cuyos factores PESTEL encajen con su modelo de negocio: sus recursos y procesos de producción, además de sus clientes potenciales. Un negocio tecnológico busca internet de alta velocidad barato y electricidad; un restaurante de la granja a la mesa busca clientes que valoren los alimentos cultivados localmente. La figura califica dos pueblos hipotéticos para un restaurante así, de −2 (un riesgo) a +2 (atractivo):</p>
      ${scoreTable}
      <p>${M.TOWNS[0]} obtiene ${sgn(M.TOTAL[0])} frente a ${sgn(M.TOTAL[1])} de ${M.TOWNS[1]}: los clientes con más recursos de ${M.TOWNS[1]} importan menos para este restaurante que las granjas cercanas y los comensales que quieren comida local. Un negocio distinto ponderaría de otra manera los mismos pueblos.</p>
      <p>Los factores también dan forma a las <b>carreras</b>. Los empleos disponibles en un lugar dependen de qué negocios son viables allí. Y cuando los factores PESTEL cambian, el panorama y los empleos cambian con ellos: algunos empleados son despedidos en una recesión económica. Un cambio también puede arruinar a un negocio ya presente en un mercado, al cambiar lo que sus clientes necesitan, desean o pueden pagar, los sistemas de producción y distribución de los que depende, o su acceso a recursos.</p>`,
    cam: { target: [ST.score - 0.4, 1.0, 0], az: 0, el: 4, dist: 40 }, lit: 'totals', look: {}, scene: 'score',
    fig: "Un tablero PESTEL",
  },
  {
    kicker: '1.4', title: "De dónde vienen las ideas de negocio", sub: "emprendedores, riesgo y recompensa",
    body: `
      <p class="lede">Un <b>emprendedor</b> es una persona que desarrolla un negocio nuevo y asume sus riesgos y sus posibles recompensas.</p>
      <p>Los emprendedores y las empresas existentes generan ideas de productos nuevos de varias maneras: observando, entrevistando y encuestando a clientes potenciales para encontrar necesidades; invirtiendo en investigación técnica y de mercado para encontrar vacíos en un mercado; y desarrollando nuevas capacidades mediante la experimentación.</p>
      <p>Llevar un producto nuevo al mercado es <b>arriesgado</b>. Requiere recursos financieros, físicos y humanos, todos los cuales cuestan dinero, y nada garantiza que el producto genere ingresos suficientes para cubrir esos costos, y mucho menos una utilidad. El lanzamiento de ${K} (hipotético) necesita:</p>
      <ul>${M.LAUNCH.map(r => `<li>recursos <b>${r.k}</b>: ${r.what}, ${$(r.v)};</li>`).join('')}</ul>
      <p>Son ${$(M.FIXED)} antes de la primera venta. Cada botella vendida a ${$(M.VAL.price)} deja ${$(M.MARGIN)} después de su costo de producción de ${$(M.VAL.cost)}, así que hay que vender ${M.COVER} botellas solo para cubrir el lanzamiento. La figura recorre dos primeros años: vender ${M.CASES[0].units} botellas da una utilidad de ${$(M.result(M.CASES[0].units))}; vender ${M.CASES[1].units} deja al negocio ${$(-M.result(M.CASES[1].units))} corto.</p>
      <p>¿Por qué asumir el riesgo? Por ${M.INCENTIVES[0]}, ${M.INCENTIVES[1]} o ${M.INCENTIVES[2]}.</p>`,
    cam: { target: [ST.risk + 1.0, 3.6, 0], az: 0, el: 4, dist: 36 }, lit: 'gap', look: {}, scene: 'risk',
    fig: "Costos de lanzamiento frente a ventas",
  },
  {
    kicker: '1.4', title: "Pensamiento de diseño", sub: "validar el problema y luego el producto",
    body: `
      <p class="lede">Un <b>proceso emprendedor de pensamiento de diseño</b> empieza con los clientes, no con el producto. La ficha de la figura recorre el ciclo una vez.</p>
      <ol>
        <li><b>Identificar y validar el problema.</b> Observa, entrevista o encuesta a clientes potenciales. Validar aquí significa reunir evidencia de que el problema, la necesidad o el deseo existe, se puede definir con claridad y lo experimentan varios clientes potenciales. La fundadora de ${K} entrevistó a ${M.INTERVIEW.n} estudiantes que llevan una botella en la mochila; ${M.INTERVIEW.yes} (${pc(M.share(M.INTERVIEW))}) tuvieron una fuga en el último mes, más del ${pc(M.INTERVIEW.bar)} que pedía su hipótesis.</li>
        <li><b>Desarrollar una solución.</b> Lluvia de ideas, bocetos y prototipo de una idea de producto.</li>
        <li><b>Validar la idea</b> reuniendo comentarios tempranos sobre un <b>producto mínimo viable</b> (MVP): la versión más simple de la idea, con solo sus funciones básicas. Puede ser un boceto, una descripción o un modelo. Kestrel mostró ${M.MVP.what} a ${M.MVP.n} estudiantes; ${M.MVP.yes} (${pc(M.share(M.MVP))}) dijeron que lo comprarían a ${$(M.VAL.price)}, por encima del ${pc(M.MVP.bar)} que esperaba.</li>
      </ol>
      <p>Cada paso es una <b>prueba de hipótesis</b>: una afirmación, la evidencia reunida y una decisión. Si menos del ${pc(M.INTERVIEW.bar)} hubiera reportado fugas, el problema no se habría validado y la fundadora habría vuelto al inicio del ciclo. El Business Canvas Project pide la misma evidencia, y el examen te pide explicarla.</p>`,
    cam: { target: [ST.design, 0.8, 0.6], az: 0, el: 44, dist: 44 }, lit: 'loop', look: {}, scene: 'design',
    fig: "El ciclo del pensamiento de diseño",
  },
  {
    kicker: '1.5', title: "Valores, competencias, visión y misión", sub: "lo que guía las decisiones de un negocio",
    body: `
      <p class="lede">Los <b>valores centrales</b> son las creencias y principios que definen y guían las acciones de una persona o de un negocio: por ejemplo, ${M.VALUES.join(', ')}. Las empresas los comunican para alinear a los empleados con un propósito compartido y para orientar a quienes toman decisiones hacia cursos de acción coherentes con esas creencias.</p>
      <p>Las <b>competencias centrales</b> son las capacidades, habilidades y conocimientos que permiten a una persona o negocio superar a sus rivales y lograr ventaja competitiva: por ejemplo, ${M.COMPETENCIES.join(', ')}. Las empresas las consideran al decidir qué oportunidades perseguir y cómo asignar recursos para atender las necesidades de los clientes. En la figura, ${K}, fuerte en ${M.COMPETENCIES[M.OWN[0]]} y ${M.COMPETENCIES[M.OWN[1]]}, abre las puertas que se apoyan en ellas y descarta ${M.OPPS[1].k}.</p>
      <p>Las personas hacen lo mismo: tus propios valores y competencias moldean qué educación, carreras y empleos buscas.</p>
      <p>Una <b>declaración de visión</b> es una descripción concisa de los valores centrales y las aspiraciones de un negocio. Una <b>declaración de misión</b> describe lo que hace el negocio y cómo alcanzará sus metas a largo plazo. Las de Kestrel (hipotéticas):</p>
      <ul><li>Visión: “${M.VISION}”</li><li>Misión: “${M.MISSION}”</li></ul>
      <p>Ambas declaraciones indican a empleados y gerentes las metas y los valores a largo plazo que deben guiar sus decisiones, dándoles un propósito compartido. También dicen a clientes e inversionistas potenciales lo que representa el negocio.</p>`,
    cam: { target: [ST.values - 1.0, 1.0, 3.2], az: 0, el: 42, dist: 56 }, lit: 'opps', look: {}, scene: 'values',
    fig: "Valores, competencias, oportunidades",
  },
  {
    kicker: '1.5', title: "Metas: utilidad y propósito", sub: "empresas, empresas sociales, organizaciones sin fines de lucro",
    body: `
      <p class="lede">Las empresas buscan lograr y aumentar sus utilidades, cumplir sus misiones y metas declaradas, y mantenerse competitivas y viables a largo plazo. La utilidad es los ingresos menos los costos, así que un negocio la mejora subiendo los ingresos, recortando los costos o ambas cosas.</p>
      <p>La figura compara tres organizaciones durante un año (cifras hipotéticas):</p>
      ${orgTable}
      <ul>
        <li><b>Una empresa</b> se queda con su utilidad para sus dueños. Cuando ${K} recorta sus costos en ${$(M.LIFT)}, su utilidad sube de ${$(M.PROFIT[0])} a ${$(M.PROFIT[0] + M.LIFT)}; subir los ingresos en la misma cantidad haría lo mismo.</li>
        <li><b>Una empresa social</b> genera utilidad y al mismo tiempo persigue un objetivo social. Su impacto en un desafío social puede venir de sus productos, sus operaciones o su modelo financiero: aquí, ${M.ORGS[1].who}.</li>
        <li><b>Una organización sin fines de lucro</b> sirve al bien público en lugar de generar utilidad para sus dueños. Por ley, cualquier excedente (ingresos por encima de los costos) debe reinvertirse en la organización. Las organizaciones sin fines de lucro suelen depender de subvenciones y donaciones: ${M.NP_SOURCES.map(([k, v]) => `${$(v)} in ${k}`).join(', ')} forman los ${$(M.ORGS[2].rev)} de este banco de alimentos.</li>
      </ul>`,
    cam: { target: [ST.goals + 0.2, 4.2, 0], az: 0, el: 4, dist: 46 }, lit: 'profit', look: {}, scene: 'goals',
    fig: "Tres tipos de meta",
  },
  {
    kicker: '1.6', title: "Ética empresarial", sub: "fomentar la conducta ética; enfrentar dilemas",
    body: `
      <p class="lede">La conducta no ética, como falsificar u ocultar información, usar mal los bienes de la empresa o dañar a empleados o clientes, puede darse en todos los niveles de un negocio. Las <b>estructuras de incentivos</b> pueden tentar a las personas a obtener beneficios propios de forma no ética: un bono pagado solo por ventas puede premiar el ocultar las fallas de un producto.</p>
      <p>Las empresas fomentan la conducta ética con <b>códigos de conducta</b>, capacitación en lineamientos éticos, consecuencias internas por las violaciones éticas y líderes que dan ejemplo de conducta ética. Las prácticas éticas también atraen clientes y empleados y generan lealtad a la marca, y la forma en que un negocio responde a la conducta no ética o a un dilema afecta sus relaciones con clientes y empleados, su imagen pública y sus utilidades.</p>
      <p>Un <b>dilema ético</b> surge cuando un valor central como la transparencia, la justicia o la empatía choca con otro valor o con las metas del negocio. ${K} (hipotéticamente) descubre que 1 de cada ${1 / M.LIDS.bad} tapas de un lote de ${M.LIDS.n.toLocaleString('en-US')} es defectuosa: unas ${M.BAD} botellas gotearían. Reemplazar todas las tapas costaría ${$(M.RECALL)}.</p>
      <p>Los líderes sopesan el impacto de cada respuesta en las <b>partes interesadas internas</b> (las personas directamente involucradas en las operaciones, decisiones y resultados del negocio: dueños, gerentes, empleados) y en las <b>partes interesadas externas</b> (las personas ajenas con un interés legítimo en sus decisiones: clientes, agencias gubernamentales, miembros de la comunidad), y en su reputación y cultura. Un enfoque es sopesar los beneficios y costos para cada grupo y elegir la respuesta con el mayor beneficio total o el menor daño total:</p>
      ${ethicsTable}
      <p>Otro es elegir la respuesta más coherente con la visión y las metas del negocio. Aquí ambos enfoques apuntan al retiro del producto.</p>`,
    cam: { target: [ST.ethics - 2.4, 2.0, 0], az: 0, el: 12, dist: 66 }, lit: 'weigh', look: {}, scene: 'ethics',
    fig: "Sopesar un dilema",
  },
  {
    kicker: '1.7', title: "Formas de organización empresarial", sub: "control, responsabilidad y financiamiento",
    body: `
      <p class="lede">Los principales tipos de organización empresarial son la <b>empresa unipersonal (sole proprietorship)</b>, la <b>sociedad (partnership)</b>, la <b>sociedad de responsabilidad limitada</b> (LLC) y la <b>corporación</b>.</p>
      ${formTable}
      <ul>
        <li>Organizados como empresa unipersonal, sociedad o LLC, los dueños conservan el control de las decisiones y de las utilidades. Pero estos negocios tienen menos acceso a financiamiento, lo que puede limitar hasta dónde crecen.</li>
        <li>Los propietarios únicos y los socios tienen <b>responsabilidad personal</b> por todas las deudas y obligaciones del negocio: un acreedor puede reclamar sus propios ahorros y bienes. Organizarse como LLC evita esa responsabilidad personal. En la figura una deuda (roja) alcanza a los dueños a menos que un escudo de responsabilidad limitada (azul) la detenga.</li>
        <li>Cuando un negocio se convierte en corporación, sus dueños ceden el control de las decisiones a los <b>accionistas</b> y a un <b>consejo de administración</b> electo. Las corporaciones suelen tener el mayor acceso a financiamiento y más margen para crecer, y la propia empresa, no sus dueños individuales, controla las utilidades y responde por las deudas.</li>
      </ul>
      <p>El dueño de una empresa unipersonal, sociedad o LLC obtiene ingresos de la utilidad del negocio, y por eso asume su riesgo.</p>`,
    cam: { target: [ST.forms + 0.6, 1.0, 1.0], az: 0, el: 30, dist: 90 }, lit: 'shield', look: {}, scene: 'forms',
    fig: "Quién responde",
  },
  {
    kicker: '1.7', title: "Funciones y departamentos", sub: "de todos los sombreros a un organigrama",
    body: `
      <p class="lede">Un <b>propietario único</b> tiene la responsabilidad principal de cada parte del negocio y puede desempeñar muchas funciones: ${M.HATS.join(', ')}. Los <b>socios</b> comparten esa responsabilidad y también desempeñan muchas funciones, generalmente divididas según las fortalezas e intereses de cada socio.</p>
      <p>A medida que un negocio crece, necesita más empleados con habilidades específicas, y muchos organizan las funciones en <b>departamentos especializados</b> (o equipos). Los <b>directivos</b>, como un director general (CEO), son responsables de la visión general, las operaciones, la estrategia y el desempeño; los <b>gerentes</b> dirigen los departamentos y les reportan; y en una corporación los directivos reportan al consejo de administración y a los accionistas. Los departamentos desarrollan experiencia en sus áreas funcionales, lo que ayuda al negocio a atender las necesidades de los clientes de forma eficiente y eficaz:</p>
      <ul>${M.DEPTS.map(d => `<li><b>${cap(d.k)}</b>: ${d.does}.</li>`).join('')}</ul>
      <p>Con más precisión, ventas y mercadotecnia atraen y conservan clientes; investigación y desarrollo innova para satisfacer mejor sus necesidades; operaciones dirige el proceso técnico de fabricar los bienes o desarrollar los servicios y hacerlos llegar a los clientes; contabilidad vigila la salud financiera; finanzas recomienda estrategias para mejorar el desempeño; y recursos humanos se asegura de que el personal tenga los conocimientos, habilidades y capacidades para fabricar el producto, promoverlo, venderlo y administrar el dinero.</p>
      <p>Un negocio puede <b>subcontratar</b> una función a otro negocio cuando es probable que eso aumente la eficiencia o reduzca los costos, por ejemplo cuando carece de empleados con las habilidades adecuadas o sus propios costos laborales son altos. ${K} subcontrata ${M.OUTSOURCE}.</p>`,
    cam: { target: [ST.org - 0.8, 3.0, 0], az: 0, el: 8, dist: 70 }, lit: 'depts', look: {}, scene: 'org',
    fig: "Una organización crece",
  },
  {
    kicker: '1.8', title: "Procesos de producción", sub: "producción artesanal o en masa",
    body: `
      <p class="lede">Las empresas establecen procesos para producir y distribuir sus bienes y servicios. Las empresas que fabrican bienes eligen entre dos tipos generales.</p>
      <ul>
        <li>Los <b>procesos artesanales</b> requieren mano de obra calificada y atención al detalle.</li>
        <li>Los <b>procesos de producción en masa</b> suelen usar tecnología, líneas de ensamblaje y maquinaria para fabricar una mayor cantidad de bienes.</li>
      </ul>
      <p>La figura pone los dos lado a lado para ${K} (cifras hipotéticas, con ${M.DAYS} días laborales al mes):</p>
      ${makeTable}
      <p>Al elegir un proceso, un negocio sopesa las prioridades de sus clientes (calidad, precio, personalización), sus propias competencias centrales y el panorama competitivo. Los clientes que quieren un regalo grabado y único pueden pagar ${$(M.MAKE[0].cost)} o más por la botella artesanal; los estudiantes que comparan precios en línea quieren la botella de ${$(M.VAL.price)} que hace posible la producción en masa, a ${$(M.MAKE[1].cost)} cada una.</p>`,
    cam: { target: [ST.make + 0.5, 1.2, 0], az: 0, el: 22, dist: 70 }, lit: 'line', look: {}, scene: 'make',
    fig: "Producción artesanal y en masa",
  },
  {
    kicker: '1.8', title: "Cadenas de suministro", sub: "de las materias primas al cliente",
    body: `
      <p class="lede">Una <b>cadena de suministro</b> conecta a todos los que participan en la producción y distribución de un producto, desde la obtención de materias primas hasta su entrega al cliente final. Puede ser local, regional o global.</p>
      <p>En el caso de un <b>bien</b>, las materias primas y los componentes (como los chips de computadora, o el acero y las tapas de Kestrel) se obtienen y se transportan a las plantas de manufactura, donde trabajadores y equipos los convierten en bienes terminados. Estos pueden ir a un almacén, luego a un centro de distribución o una tienda minorista, y luego a los clientes. El pedido de la figura tarda ${M.TRANSIT} días (hipotético). En el caso de un <b>servicio</b>, el negocio obtiene los empleados, recursos y sistemas de entrega necesarios para prestarlo en persona o de forma virtual.</p>
      <p>Al elegir proveedores, las empresas sopesan costo, calidad, eficiencia, conveniencia y riesgo. Los desastres naturales, la inestabilidad política, la escasez de recursos, los errores de producción y la reputación de un proveedor pueden retrasar las entregas o subir los costos, y amenazar la ventaja competitiva y las utilidades: en la figura, ${M.DELAY.what}, lo que agrega ${M.DELAY.days} días.</p>
      ${supplierTable}
      <p>La estrategia de ventaja competitiva de una empresa da forma a su cadena:</p>
      <ul>
        <li><b>Precios bajos</b>: producción en masa y una cadena construida para reducir costos, con recursos más baratos y procesos más eficientes. Algunas empresas <b>escalan</b>, construyendo cadenas nuevas, de mayor capacidad o más eficientes, para que los ingresos suban más que el costo. La nueva línea de Kestrel lleva los ingresos de ${$(SB.rev)} a ${$(SA.rev)} (un aumento de ${$(SA.rev - SB.rev)}) mientras que los costos suben ${$(SA.cost - SB.cost)}.</li>
        <li><b>Alta calidad</b>, por producción artesanal o en masa: recursos y métodos de producción de alta calidad, como la menor tasa de defectos del Proveedor B.</li>
        <li><b>Barreras de entrada</b>: acuerdos exclusivos o restrictivos, como un proveedor que no puede vender la pieza a los rivales, o un minorista que no puede tener en existencia productos de los rivales.</li>
      </ul>`,
    cam: { target: [ST.chain, 1.4, 1.0], az: 0, el: 24, dist: 84 }, lit: 'parcel', look: {}, scene: 'chain',
    fig: "La cadena de suministro de un bien",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const C = s => M.clk(s);
export const PLATES = {
  canvas: { text: "Los seis componentes del Business Canvas Project. Las Unidades 1–4 del curso los van llenando, unidad por unidad.", facts: () => M.CANVAS.map((k, i) => [`${i + 1}`, k]) },
  cards: { text: "Los entregables de la Unidad 1, cada uno colocado en su componente.", facts: s => { const d = M.DELIV[M.delivNow(s.reduced ? M.CANVAS_STILL : s.c).k]; return [['now', d.k], ['component', M.CANVAS[d.on]], ['topic', d.topic]]; } },
  groups: { text: "Clientes potenciales que el negocio no elige atender, cada uno con su propio problema.", facts: () => M.GROUPS.slice(1).map(g => [g.k, g.need]) },
  target: { text: "Los clientes que el negocio elige: su problema es el que resuelve su producto.", facts: () => [['who', M.GROUPS[0].k], ['problem', M.GROUPS[0].need]] },
  bottle: { text: `El producto de ${M.CO}: una botella aislante y a prueba de fugas (hipotética).`, facts: () => [['price', $(M.VAL.price)], ["costo de producción", $(M.VAL.cost)]] },
  buyer: { text: "El cliente compra; el consumidor usa. Aquí son personas distintas.", facts: () => [['customer', M.BUYER.customer], ['consumer', M.BUYER.consumer]] },
  cost: { text: "Lo que le cuesta al negocio producir una botella.", facts: () => [['cost', $(M.VAL.cost)]] },
  capture: { text: "Valor capturado: el precio por encima del costo de producción.", facts: () => [['price', $(M.VAL.price)], ['cost', $(M.VAL.cost)], ['captured', $(M.CAPTURE)]] },
  keep: { text: "El valor que obtiene el cliente por encima de lo que paga.", facts: () => [['worth', $(M.VAL.worth)], ['price', $(M.VAL.price)], ['kept', $(M.KEEP)]] },
  scale: { text: "Dólares por botella, con marcas en el costo, el precio y el valor.", facts: () => [['cost', $(M.VAL.cost)], ['price', $(M.VAL.price)], ['worth', $(M.VAL.worth)]] },
  ladder: { text: "Precios de una pinta de fresas, un dólar por escalón (hipotético).", facts: () => [] },
  sellers: { text: "Los vendedores buscan precios más altos, para obtener utilidades.", facts: s => M.ASKS.map((a, i) => [`seller ${i + 1}`, $(+M.quote(a, C(s)).toFixed(2))]) },
  buyers: { text: "Los compradores buscan precios más bajos, para ahorrar.", facts: s => M.OFFERS.map((a, i) => [`buyer ${i + 1}`, $(+M.quote(a, C(s)).toFixed(2))]) },
  price: { text: "El precio de mercado vigente, donde se encuentran las presiones de compradores y vendedores.", facts: () => [['price', $(M.PRICE)]] },
  markets: { text: "Cuatro mercados, del más al menos competitivo.", facts: () => M.MARKETS.map(m => [m.k, m.eg]) },
  walls: { text: "Barreras de entrada: obstáculos que dificultan la competencia de las empresas nuevas.", facts: () => M.BARRIERS.map((b, i) => [`${i + 1}`, b]) },
  entrant: { text: "Una empresa nueva que intenta entrar.", facts: s => { const m = M.MARKETS[M.mktNow(C(s)).k]; return [['market', m.k], ["la empresa nueva", m.entry], ["cómo ganan las empresas", m.how]]; } },
  firm: { text: `${M.CO}, dentro de su entorno empresarial (hipotético).`, facts: () => [] },
  factors: { text: "Los seis factores PESTEL, cada uno una fuerza externa al negocio.", facts: s => { const p = M.PESTEL[M.pestelNow(C(s)).k]; return [['factor', p.f], ['example', p.ex], ['effect', p.s > 0 ? "una oportunidad" : "una amenaza"]]; } },
  push: { text: "El empuje del factor: en azul una oportunidad, en rojo una amenaza.", facts: s => { const p = M.PESTEL[M.pestelNow(C(s)).k]; return [['factor', p.f], ['effect', p.s > 0 ? 'opportunity' : 'threat']]; } },
  scorecard: { text: "Las calificaciones PESTEL de un restaurante de la granja a la mesa para dos pueblos, de −2 a +2 (hipotéticas).", facts: s => { const r = M.SCORES[M.scoreNow(C(s)).k]; return [['factor', r.f], [M.TOWNS[0], `${sgn(r.a)}: ${r.why[0]}`], [M.TOWNS[1], `${sgn(r.b)}: ${r.why[1]}`]]; } },
  totals: { text: "La suma de las seis calificaciones de cada pueblo.", facts: () => M.TOWNS.map((t, i) => [t, sgn(M.TOTAL[i])]) },
  costs: { text: "Lo que necesita el lanzamiento antes de la primera venta: recursos financieros, físicos y humanos.", facts: () => [...M.LAUNCH.map(r => [r.k, `${r.what}, ${$(r.v)}`]), ['total', $(M.FIXED)]] },
  margin: { text: `Cada botella vendida aporta ${$(M.MARGIN)} para los costos de lanzamiento.`, facts: s => { const c = M.CASES[M.caseNow(C(s)).k]; return [['case', c.k], ['bottles', `${c.units}`], ["aporta", $(c.units * M.MARGIN)]]; } },
  gap: { text: "La diferencia: utilidad si las ventas cubren los costos, faltante si no.", facts: () => M.CASES.map(c => [c.k, $(M.result(c.units))]) },
  loop: { text: "El proceso de pensamiento de diseño: validar el problema, desarrollar una solución, validarla con un MVP y volver a empezar si la evidencia así lo indica.", facts: () => M.STAGES.map((k, i) => [`${i + 1}`, k]) },
  token: { text: "La idea, avanzando por el proceso.", facts: s => [['stage', M.STAGES[Math.min(Math.floor(M.stageAt(C(s))), M.STAGES.length - 1)]]] },
  evidence: { text: "El resultado de cada prueba frente a la proporción que pedía su hipótesis (hipotético).", facts: () => [['problem', `${M.INTERVIEW.yes} de ${M.INTERVIEW.n} (${pc(M.share(M.INTERVIEW))}); meta ${pc(M.INTERVIEW.bar)}`], ['MVP', `${M.MVP.yes} de ${M.MVP.n} (${pc(M.share(M.MVP))}); meta ${pc(M.MVP.bar)}`]] },
  values: { text: "Valores centrales: las creencias y principios que guían las acciones.", facts: () => M.VALUES.map((v, i) => [`${i + 1}`, v]) },
  competencies: { text: "Competencias centrales: capacidades que permiten a un negocio superar a sus rivales. Azul: las propias de Kestrel.", facts: () => M.OWN.map(i => ["Kestrel", M.COMPETENCIES[i]]) },
  opps: { text: "Oportunidades que sopesa el negocio.", facts: s => { const o = M.OPPS[M.oppNow(C(s)).k]; return [['opportunity', o.k], ["se apoya en", o.uses >= 0 ? M.COMPETENCIES[o.uses] : "ninguna de sus competencias"]]; } },
  pointer: { text: "La elección: perseguir una oportunidad que aproveche lo que el negocio hace mejor.", facts: () => [] },
  revenue: { text: "Ingresos durante el año (hipotéticos).", facts: () => M.ORGS.map(o => [o.k, $(o.rev)]) },
  spend: { text: "Costos durante el año (hipotéticos).", facts: () => M.ORGS.map(o => [o.k, $(o.cost)]) },
  profit: { text: "Ingresos por encima de los costos: utilidad para los dueños, o el excedente de una organización sin fines de lucro, reinvertido por ley.", facts: () => M.ORGS.map((o, i) => [o.k, `${$(M.PROFIT[i])}, a ${o.to}`]) },
  firm2: { text: `${M.CO}, ante un lote defectuoso (hipotético).`, facts: () => [['lids', M.LIDS.n.toLocaleString('en-US')], ['faulty', `about ${M.BAD}`], ["costo del retiro", $(M.RECALL)]] },
  internal: { text: "Partes interesadas internas: directamente involucradas en las operaciones, decisiones y resultados del negocio.", facts: () => M.STAKE.filter(k => k.in).map(k => ['', k.k]) },
  external: { text: "Partes interesadas externas: ajenas al negocio, con un interés legítimo en sus decisiones.", facts: () => M.STAKE.filter(k => !k.in).map(k => ['', k.k]) },
  weigh: { text: "El beneficio o daño de cada respuesta para cada grupo de partes interesadas: un juicio, de −3 a +3.", facts: s => { const o = M.OPTIONS[M.optNow(C(s)).k]; return M.STAKE.map((k, i) => [k.k, sgn(o.v[i])]); } },
  net: { text: "El total entre las partes interesadas: con este enfoque gana el mayor beneficio total, o el menor daño total.", facts: () => M.OPTIONS.map((o, i) => [o.k, sgn(M.NET[i])]) },
  forms: { text: "Los cuatro principales tipos de organización empresarial.", facts: () => M.FORMS.map(f => [f.k, `control: ${f.control}`]) },
  owners: { text: "Los dueños: un propietario único, socios, miembros de una LLC o muchos accionistas.", facts: s => { const f = M.FORMS[M.formNow(C(s)).k]; return [['form', f.k], ['decides', f.control]]; } },
  shield: { text: "Responsabilidad limitada: el negocio, no sus dueños, responde por sus deudas (LLC y corporaciones).", facts: () => M.FORMS.map(f => [f.k, f.shield ? "responsabilidad limitada" : "responsabilidad personal"]) },
  funding: { text: "Acceso a financiamiento: las corporaciones tienen el mayor (alturas ilustrativas).", facts: () => [] },
  debt: { text: "Una deuda del negocio y hasta dónde llega el reclamo de un acreedor.", facts: s => { const f = M.FORMS[M.formNow(C(s)).k]; return [['form', f.k], ["alcanza a los dueños", f.shield ? 'no' : 'yes']]; } },
  founder: { text: "Un propietario único se pone todos los sombreros.", facts: () => M.HATS.map((h, i) => [`${i + 1}`, h]) },
  exec: { text: "La dirección ejecutiva: el CEO, que responde ante el consejo de administración y los accionistas.", facts: () => [] },
  depts: { text: "Departamentos especializados, cada uno dirigido por un gerente que reporta a los directivos.", facts: s => { const d = M.DEPTS[M.deptNow(C(s)).k]; return [['department', d.k], ['does', d.does]]; } },
  outsource: { text: "Una función entregada a otro negocio, por eficiencia o menor costo.", facts: () => [['outsourced', M.OUTSOURCE]] },
  artisan: { text: "Un proceso artesanal: mano de obra calificada y atención al detalle (cifras hipotéticas).", facts: () => [["un día", `${M.MAKE[0].per}`], ["costo por botella", $(M.MAKE[0].cost)]] },
  line: { text: "Producción en masa: tecnología, una línea de ensamblaje y maquinaria (cifras hipotéticas).", facts: () => [["un día", M.MAKE[1].per.toLocaleString('en-US')], ["costo por botella", $(M.MAKE[1].cost)]] },
  stations: { text: "La cadena de suministro de un bien, de las materias primas al cliente (días hipotéticos).", facts: () => M.LEG_DAYS.map((d, i) => [`${M.CHAIN[i]} → ${M.CHAIN[i + 1]}`, `${d} days`]) },
  parcel: { text: "Un pedido recorriendo la cadena.", facts: s => { const p = M.parcelAt(C(s)); return [['at', M.CHAIN[Math.min(Math.round(p.s), M.CHAIN.length - 1)]], ['trip', p.k ? `con interrupción: ${M.TRANSIT + M.DELAY.days} días` : `${M.TRANSIT} days`]]; } },
  disrupt: { text: "Un riesgo de la cadena de suministro: retraso y costo.", facts: () => [['event', M.DELAY.what], ['delay', `${M.DELAY.days} days`]] },
};
