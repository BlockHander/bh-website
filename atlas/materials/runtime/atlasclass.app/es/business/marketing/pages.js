// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Every number comes from model.js; every business in it is hypothetical except New Coke.
import * as M from './model.js';
import { ST } from './world.js';

const { usd, pct } = M;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);
const list = a => a.length < 3 ? a.join(' and ') : `${a.slice(0, -1).join(', ')} and ${a.at(-1)}`;
const cam = (key, { x = 0, y = 1, z = 0, az = 0, el = 24, dist = 34 } = {}) => ({ target: [ST[key] + x, y, z], az, el, dist });

const segTable = tbl(['', ...M.SEG_RIDE], M.SEG_AGE.map((a, i) => [a, ...M.SEG_RIDE.map((_, j) => `${M.SEGS.find(s => s.age === i && s.ride === j).n}`)]));
const cacTable = tbl(['advertising', 'marketing', 'sales', "clientes nuevos", 'CAC'], [[usd(M.ACQ.ads), usd(M.ACQ.marketing), usd(M.ACQ.sales), `${M.ACQ.customers}`, usd(M.CAC)]]);
const abTable = tbl(['page', 'visitors', 'orders', "tasa de pedidos"], [['A', M.AB.a, M.AB.A], ['B', M.AB.b, M.AB.B]].map(([k, what, n]) => [`${k}: ${what}`, M.AB.visitors.toLocaleString('en-US'), `${n}`, pct(n / M.AB.visitors)]));
const sampTable = tbl(['', ...M.POP.map(p => p.k)], [['town', ...M.POP.map(p => `${p.n} (${pct(p.n / M.POP_N, 0)})`)], ["muestra de la cafetería", ...M.SKEWED.map(String)], ["muestra justa", ...M.FAIR.map(String)]]);
const stratTable = tbl(['strategy', 'price', "ganancia por unidad"], M.STRATS.map(s => [s.k, usd(s.price), usd(s.price - M.UNIT)]));
const powTable = tbl(['', 'price', "unidades vendidas", 'revenue'], [['before', usd(M.POW.P0), M.POW.Q0.toLocaleString('en-US'), usd(M.REV.before)], ["después, clientes sensibles", usd(M.POW.P1), `${M.POW.elastic}`, usd(M.REV.elastic)], ["después, clientes menos sensibles", usd(M.POW.P1), `${M.POW.inelastic}`, usd(M.REV.inelastic)]]);
const chanTable = tbl(['channel', "el fabricante recibe por unidad", 'units', "ganancia del fabricante"], [["directo (sitio web propio)", `${usd(M.DIRECT.price)} − ${usd(M.DIRECT.cost)} = ${usd(M.DIRECT_KEEP)}`, M.DIRECT.units.toLocaleString('en-US'), usd(M.DIRECT_PROFIT)], ["indirecto (mayorista, minoristas)", usd(M.CHAIN[0][1]), M.INDIRECT.units.toLocaleString('en-US'), usd(M.INDIRECT_PROFIT)]]);

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Marketing", sub: "clientes, investigación y las cuatro P",
    body: `
      <p class="lede">Cada año las empresas llevan miles de productos nuevos al mercado. Algunos dominan sus mercados; otros desaparecen sin hacer ruido. Gran parte de la diferencia es el marketing.</p>
      <p>El <b>marketing</b> es todo lo que hace una empresa para descubrir los problemas, las necesidades y los deseos de los clientes, y para promover, vender y entregarles productos. Empieza con el cliente, no con el producto: quién comprará, por qué y cuánto pagaría.</p>
      <p>La figura pone a un <b>cliente objetivo</b> en el centro y las cuatro decisiones que los especialistas en marketing toman a su alrededor, a menudo llamadas las cuatro P: el <b>producto</b>, su <b>precio</b>, la <b>plaza</b> donde los clientes lo consiguen y la <b>promoción</b> que les informa sobre él. Cada una se define pensando en ese cliente.</p>
      <p>Este capítulo sigue el orden del curso: quiénes son los clientes y qué datos los describen (2.1), cómo deciden qué comprar (2.2), cómo las empresas investigan un mercado y ponen a prueba sus suposiciones (2.3), y luego las cuatro P una por una (2.4–2.7).</p>
      <p>Esta es la Unidad 2 de AP Business with Personal Finance, el 20–30% de la sección de opción múltiple del examen. Sus preguntas vienen con datos que hay que leer: resultados de encuestas, tablas de ventas, gráficas y anuncios.</p>`,
    cam: cam('mix', { y: 0.8, el: 36, dist: 40 }), lit: 'target', look: {}, scene: 'mix',
    fig: "La mezcla de marketing",
  },
  {
    kicker: '2.1', title: "Los clientes y sus datos", sub: "a quién atender, y el riesgo de conocerlos",
    body: `
      <p class="lede">Los datos de los clientes ayudan a los especialistas en marketing a decidir a qué clientes atender, qué productos fabricar y cómo comercializarlos de forma eficaz y rentable.</p>
      <p>Los especialistas en marketing recopilan dos tipos de características:</p>
      <ul>
        <li><b>Demográficas</b>: cualidades medibles que describen a una población, como ${list(M.DEMO)}.</li>
        <li><b>Psicográficas</b>: factores cognitivos y conductuales, como ${list(M.PSYCHO)} de las personas.</li>
      </ul>
      <p>Los datos provienen de herramientas digitales (${list(M.SOURCES.filter(s => s.kind === 'digital').map(s => s.k))}), de la investigación tradicional (${list(M.SOURCES.filter(s => s.kind === 'traditional').map(s => s.k))}) y de otras empresas, que los venden.</p>
      <p>En la figura, los registros fluyen desde los clientes, a través de cada fuente, hacia un solo almacén: las etiquetas azules son demográficas y las rojas, psicográficas.</p>
      <p><b>El riesgo.</b> Recopilar, reunir y almacenar ${list(M.SENSITIVE)} puede violar la privacidad de los clientes, sobre todo cuando no saben que se recopilan sus datos ni cómo se usarán. Los datos que no están bien protegidos pueden filtrarse en una <b>violación de datos</b> (los registros rojos que salen del almacén en la figura), y exponer a los clientes al <b>fraude</b> y al <b>robo de identidad</b>.</p>
      <p>Por eso una empresa sopesa los beneficios de usar los datos frente a sus propios riesgos: la pérdida de clientes, la violación de sus valores fundamentales y el daño a su reputación.</p>
      <p><b>Para tu propio dinero:</b> comparte solo los datos que una compra necesita, usa una contraseña fuerte y distinta para cada cuenta y revisa los estados de cuenta del banco y de las tarjetas por si hay cargos que no hiciste.</p>`,
    cam: cam('data', { x: -1.5, y: 1.2, el: 32, dist: 64 }), lit: 'store', look: {}, scene: 'data',
    fig: "Registros que entran, registros que salen",
  },
  {
    kicker: '2.1', title: "Segmentos y clientes objetivo", sub: "segmentación de mercado y perfil del cliente",
    body: `
      <p class="lede">La <b>segmentación de mercado</b> agrupa a los clientes potenciales en <b>segmentos de mercado</b> según características demográficas y psicográficas compartidas, para que una empresa vea qué necesita y qué quiere cada grupo y cómo podría satisfacerlos su producto.</p>
      <p>Una tienda de bicicletas hipotética encuestó a ${M.SEG_N} compradores y los clasificó por edad (demográfica) y por la razón por la que andan en bicicleta (psicográfica):</p>
      ${segTable}
      <p>La tienda elige a sus <b>clientes objetivo</b>: los compradores con más probabilidad de adquirir un producto específico por sus deseos, necesidades y preferencias. Para un candado resistente de uso diario y llantas a prueba de pinchazos, son los jóvenes que se desplazan al trabajo, ${M.SEGS[M.TARGET].n} de ${M.SEG_N}.</p>
      <p>Un <b>perfil del cliente</b> personifica al cliente objetivo: una descripción ficticia de un cliente de muestra, con datos demográficos y psicográficos y sus deseos, necesidades y preferencias. El de la tienda es ${M.PROFILE.name}, ${M.PROFILE.age}: ${list(M.PROFILE.lines)}.</p>
      <p>Diseñar el producto, la marca, el precio y los anuncios para ${M.PROFILE.name} suele ser más eficaz y menos costoso que intentar atraer a todos a la vez.</p>`,
    cam: cam('seg', { y: 1, el: 44, dist: 52 }), lit: 'targetseg', look: {}, scene: 'seg',
    fig: "Clasificados en segmentos",
  },
  {
    kicker: '2.1', title: "Relaciones con los clientes", sub: "costo de adquisición y valor de por vida",
    body: `
      <p class="lede">Las empresas construyen relaciones con los clientes mediante un servicio personalizado, <b>programas de recompensas</b> para los compradores frecuentes y oportunidades para dar <b>retroalimentación</b>, como las encuestas de satisfacción. Las redes sociales e internet facilitan las tres cosas.</p>
      <p>Las relaciones sólidas aumentan las ganancias de dos maneras.</p>
      <p>El <b>costo de adquisición de clientes (CAC)</b> baja, porque los clientes satisfechos refieren a otros nuevos. El CAC es el total de los costos de marketing, publicidad y ventas para adquirir clientes, dividido entre el número de clientes adquiridos. El año de una tostadora de café hipotética:</p>
      ${cacTable}
      <p>${usd(M.ACQ_COST)} ÷ ${M.ACQ.customers} = ${usd(M.CAC)} por cliente. Si las referencias traen ${M.ACQ.referred} más sin costo adicional, el CAC baja a ${usd(M.ACQ_COST)} ÷ ${M.ACQ.customers + M.ACQ.referred} = ${usd(M.CAC_REF)}.</p>
      <p>El <b>valor de por vida</b> sube: la cantidad estimada que un cliente gastará en los productos de la empresa con el tiempo. Los clientes satisfechos son más <b>leales a la marca</b> y vuelven a comprar. Un cliente que compra una bolsa de ${usd(M.LTV.bag)} al mes gasta ${usd(M.YEAR_SPEND)} al año. Si se queda ${M.LTV.loyal} años, su valor de por vida es ${usd(M.LTV_LOYAL)}; si se va después de ${M.LTV.once}, es ${usd(M.LTV_ONCE)}.</p>
      <p>La figura dibuja ambos: la barra del costo dividida entre los clientes nuevos y el gasto de cada cliente que sube año tras año, en rojo el cliente leal y en azul el que compra una sola vez.</p>`,
    cam: cam('cac', { x: -2, y: 0.6, el: 4, dist: 68 }), lit: 'loyal', look: {}, scene: 'cac',
    fig: "Costo de ganar, valor de conservar",
  },
  {
    kicker: '2.2', title: "Cómo deciden los consumidores", sub: "compra racional y habitual, y lo que la moldea",
    body: `
      <p class="lede">Los consumidores compran bienes y servicios para satisfacer necesidades y deseos básicos. Cuando productos rivales satisfacen la misma necesidad, la elección depende de ${list(M.RIVAL_BY)}.</p>
      <p>Algunas decisiones, sobre todo las de peso, como comprar una casa, siguen un <b>proceso racional</b>: ${list(M.RATIONAL)}, de forma sistemática. Encuentra el producto que mejor se ajusta a las necesidades y los deseos del comprador, pero tiene costos, sobre todo el tiempo dedicado a reunir información. Muchas decisiones más pequeñas, como un café camino al trabajo, son <b>habituales</b> o rutinarias. En la figura el comprador toma el camino largo para la casa y el corto para el café.</p>
      <p>Cuatro tipos de factores moldean cada compra, las flechas que llegan al comprador:</p>
      <ul>${M.INFLUENCES.map(f => `<li><b>${cap(f.k)}</b> (${f.eg}) determinan ${f.how}.</li>`).join('')}</ul>
      <p>Un comprador con un presupuesto ajustado (personal) que confía en el consejo de un amigo (social) aun así puede comprar la marca con la que creció (aprendizaje, un factor psicológico) porque es la única en el estante ese día (situacional).</p>`,
    cam: cam('decide', { y: 1, el: 34, dist: 64 }), lit: 'buyer', look: {}, scene: 'decide',
    fig: "Camino largo, camino corto",
  },
  {
    kicker: '2.2', title: "Patrones de compra", sub: "cómo los cambian las leyes y la tecnología",
    body: `
      <p class="lede">Un <b>patrón de compra</b> es la rutina típica de un consumidor para comprar: el <b>momento</b>, la <b>frecuencia</b> y la <b>cantidad</b> de las compras.</p>
      <p>Los patrones dependen de dónde vive y trabaja una persona, de su ingreso y de los patrones de su familia y sus amigos. La figura sigue a un hogar hipotético durante ${M.WEEKS} semanas: cada punto es una compra y su tamaño, el número de paquetes.</p>
      <p>La <b>tecnología</b> y la innovación hacen accesibles nuevos productos y nuevas formas de comprar. Cuando ${M.EVENTS[0][1]}, el hogar pasa de un paquete cada semana en una tienda a dos paquetes cada dos semanas en línea: nuevo momento, nueva frecuencia y nueva cantidad. A mayor escala, internet en la década de 1990 y los teléfonos inteligentes en la de 2010 cambiaron la forma en que la gente compra, busca información y encuentra entretenimiento.</p>
      <p>Las <b>leyes</b> regulan lo que los consumidores pueden comprar, y cuándo y dónde. Las <b>leyes de protección al consumidor</b> ayudan a evitar productos fraudulentos o inseguros. Cuando ${M.EVENTS[1][1]}, el hogar recurre a un <b>sustituto</b>: los límites legales a menudo dan lugar a productos sustitutos, pues los consumidores encuentran nuevas formas de satisfacer las mismas necesidades y deseos.</p>`,
    cam: cam('pattern', { x: -1.2, y: 0.2, el: 4, dist: 62 }), lit: 'buys', look: {}, scene: 'pattern',
    fig: "Doce semanas de compras",
  },
  {
    kicker: '2.2', title: "Los principios de influencia", sub: "los siete de Cialdini y las tácticas construidas sobre ellos",
    body: `
      <p class="lede">El psicólogo Robert Cialdini describió los <b>principios de influencia</b>: factores psicológicos que llevan a las personas a acceder a una petición. Los especialistas en marketing construyen tácticas de venta sobre ellos.</p>
      ${tbl(['principle', "las personas tienden a…", "la táctica de un especialista en marketing"], M.CIALDINI.map(p => [`<b>${p.k}</b>`, p.rule, p.tactic]))}
      <p>En el examen, nombra el principio a partir de la táctica. Un letrero de “última oportunidad” es escasez, no consenso; un dentista que recomienda una pasta dental es autoridad, no simpatía. La figura ilumina un principio a la vez.</p>
      <p><b>Como comprador</b>, la misma lista es una defensa: la urgencia, los regalos gratis y una multitud de reseñas de cinco estrellas están diseñados para acelerar una decisión. Detenerse a comparar el precio y las características de productos rivales es el proceso racional de 2.2.</p>`,
    cam: cam('cialdini', { y: 1, el: 32, dist: 50 }), lit: 'principles', look: {}, scene: 'cialdini',
    fig: "Siete palancas",
  },
  {
    kicker: '2.3', title: "Por qué las empresas hacen estudios de mercado", sub: "deseable, factible y viable",
    body: `
      <p class="lede">El <b>estudio de mercado</b> es la recopilación de información detallada sobre los mercados, los productos y el comportamiento de los clientes para orientar las decisiones de marketing.</p>
      <p>Los investigadores recopilan dos tipos de datos:</p>
      <ul>
        <li><b>Cuantitativos</b>: números que se pueden medir y analizar. Responden cuántos, cuánto, con qué frecuencia: en la encuesta de un fabricante de botellas hipotético, ${pct(M.QUANT.share, 0)} de los compradores pagaría más por una botella más ligera.</li>
        <li><b>Cualitativos</b>: descripciones en palabras e imágenes. Responden por qué y cómo: uno de los mismos compradores escribió: “${M.QUANT.quote}”</li>
      </ul>
      <p>Antes de comprometer recursos importantes en un <b>producto nuevo</b>, una empresa usa la investigación para poner a prueba tres cosas, los tres círculos de la figura:</p>
      <ul>${M.DFV.map(d => `<li><b>${cap(d.k)}</b>: ${d.test}.</li>`).join('')}</ul>
      <p>Un producto que vale la pena lanzar está donde los tres se superponen. Un aparato que los clientes adoran y que cuesta más fabricar de lo que pagarán es deseable y factible, pero no viable.</p>
      <p>Las empresas con <b>productos existentes</b> también investigan: para seguir las necesidades y los deseos cambiantes de los clientes, detectar oportunidades de innovar y planear cómo mantener o aumentar la <b>participación de mercado</b>.</p>`,
    cam: cam('dfv', { y: 0.6, el: 52, dist: 44 }), lit: 'overlap', look: {}, scene: 'dfv',
    fig: "Donde se superponen los tres",
  },
  {
    kicker: '2.3', title: "Poner a prueba una hipótesis", sub: "investigación secundaria y primaria",
    body: `
      <p class="lede">Las empresas aprenden sobre los clientes, los competidores y el panorama del mercado, incluidos sus factores <b>PESTEL</b>, a partir de dos tipos de investigación.</p>
      <p>La <b>investigación de fuentes secundarias</b> reúne información que otros ya publicaron: publicaciones y bases de datos gubernamentales, comerciales y académicas. Abarca el tamaño del mercado (en dólares y en clientes), las tendencias, los segmentos y lo que impulsa las decisiones de los clientes, incluidos detalles sobre las empresas rivales. Como es más barata que una investigación primaria extensa, las empresas suelen empezar aquí para juzgar la viabilidad potencial de un producto.</p>
      <p>La <b>investigación de fuentes primarias</b> recopila datos nuevos para poner a prueba una <b>hipótesis de negocio</b>: una suposición sobre un cliente, un producto o un mercado, puesta a prueba antes de que la empresa se comprometa con un curso de acción. El método sigue a los datos que se necesitan:</p>
      <ul>
        <li><b>Encuestas</b>: muchos datos cuantitativos que reflejan las opiniones de una población.</li>
        <li><b>Grupos focales</b> y <b>entrevistas</b> individuales: datos cualitativos a fondo de unos pocos clientes comprometidos, con preguntas de seguimiento.</li>
        <li><b>Experimentos</b> y <b>observaciones</b>: lo que los clientes hacen, no lo que dicen, en un entorno controlado o natural.</li>
        <li>Las <b>pruebas A/B</b>, un tipo de experimento: las respuestas de clientes reales a dos alternativas viables.</li>
      </ul>
      <p>Una tienda en línea hipotética supuso que el envío gratis vende mejor que un descuento, y mostró a la mitad de sus visitantes cada versión de la página de pago:</p>
      ${abTable}
      <p>La versión B convirtió al ${pct(M.AB_RATE.B)} de los visitantes frente al ${pct(M.AB_RATE.A)}: la evidencia respalda la hipótesis.</p>`,
    cam: cam('research', { x: -1, y: 0.8, el: 30, dist: 68 }), lit: 'abbars', look: {}, scene: 'research',
    fig: "Seis formas de preguntar",
  },
  {
    kicker: '2.3', title: "Datos sesgados", sub: "muestras, preguntas neutrales y los límites de la investigación",
    body: `
      <p class="lede">La investigación solo ayuda si los datos reflejan a las personas que le importan a la empresa. Dos cosas la sesgan.</p>
      <p><b>La muestra.</b> Debe ser lo bastante grande y estar compuesta como la población que se estudia. El pueblo de un bar de jugos hipotético tiene ${M.POP_N} clientes habituales. Encuestar a ${M.SAMPLE} personas en una cafetería del campus, la primera muestra de la figura, encuentra casi solo estudiantes; una muestra justa de ${M.SAMPLE} toma cada grupo en proporción:</p>
      ${sampTable}
      <p><b>La pregunta.</b> Una formulación neutral evita empujar a los encuestados hacia una respuesta. “${M.LEADING.bad}” invita a un sí; “${M.LEADING.good}” no.</p>
      <p><b>Incluso una buena investigación puede fallar.</b> En ${M.NEWCOKE.year} Coca-Cola reemplazó su fórmula por otra más dulce que había ganado grandes pruebas de sabor a ciegas. Muchos clientes se enfurecieron: las pruebas habían medido un sorbo, no su apego a la marca que conocían. En julio de ${M.NEWCOKE.year}, menos de tres meses después del cambio, regresó la original como Coca-Cola Classic.</p>
      <p>Las empresas no siempre pueden predecir cómo responderán los clientes y los mercados. A menudo tienen que innovar y actuar con datos limitados, poco claros o contradictorios, y seguir poniendo a prueba.</p>`,
    cam: cam('bias', { x: -2.4, y: 0.8, el: 36, dist: 76 }), lit: 'sample', look: {}, scene: 'bias',
    fig: "Una muestra como su pueblo",
  },
  {
    kicker: '2.3', title: "Visualizaciones de datos", sub: "la gráfica adecuada para cada idea",
    body: `
      <p class="lede">Las gráficas ayudan a las partes interesadas a ver patrones, tendencias y conclusiones en los datos de una investigación, y a tomar decisiones basadas en evidencia. Una empresa elige la gráfica que mejor muestra su punto.</p>
      <p>La figura muestra un mismo mercado hipotético de jugos de cuatro maneras:</p>
      <ul>${M.VIZ.map(v => `<li><b>${cap(v.k)}</b>: ${v.shows}. Aquí, ${v.what}.</li>`).join('')}</ul>
      <p>Lee cada una por lo que puede mostrar. La gráfica de barras dice que Citrus Co. obtuvo los mayores ingresos el año pasado, ${usd(M.RIVALS[0][1] * 1000)}. La de barras apiladas dice que nuestras ventas totales subieron de ${usd(M.LINE_TOT[0] * 1000)} a ${usd(M.LINE_TOT.at(-1) * 1000)}, y que los licuados crecieron más rápido, de ${usd(M.LINES[1][1][0] * 1000)} a ${usd(M.LINES[1][1].at(-1) * 1000)}. La gráfica de líneas muestra a los clientes subiendo cada año, de ${M.CUSTOMERS[0].toLocaleString('en-US')} a ${M.CUSTOMERS.at(-1).toLocaleString('en-US')}. La circular muestra nuestra participación de mercado: ${usd(M.RIVALS[1][1] * 1000)} de ${usd(M.RIVAL_TOT * 1000)}, ${pct(M.SHARE[1][1])}.</p>
      <p>Una gráfica circular no puede mostrar el cambio a lo largo del tiempo, y una gráfica de líneas es una mala manera de comparar cuatro empresas en un solo año.</p>`,
    cam: cam('viz', { x: -1.8, y: -1.8, el: 4, dist: 74 }), lit: 'stacked', look: {}, scene: 'viz',
    fig: "Un mercado, cuatro gráficas",
  },
  {
    kicker: '2.4', title: "Desarrollo de productos", sub: "seis etapas, de la idea al lanzamiento",
    body: `
      <p class="lede">El <b>desarrollo de productos</b> crea o mejora un producto mediante la investigación y la iteración, normalmente en seis etapas, los pedestales de la figura.</p>
      <ol>
        <li><b>Ideación</b>: generar ideas para productos nuevos o mejorados mediante estudios de mercado, investigación y desarrollo (I+D) técnicos y lluvia de ideas.</li>
        <li><b>Validación</b>: poner a prueba la idea con clientes potenciales, a menudo con un <b>producto mínimo viable (MVP)</b>, una versión básica hecha para saber si el producto puede alcanzar el <b>ajuste producto-mercado</b>: una demanda de clientes lo bastante grande para generar ganancias.</li>
        <li><b>Diseño</b>: conseguir materiales, construir <b>prototipos</b>, estimar los costos de producción y entrega, y definir las características clave: la funcionalidad (cómo funciona), la experiencia del usuario, y el tamaño, el color y la calidad. La retroalimentación sobre los prototipos muestra quién probablemente comprará y cómo reacciona a las características.</li>
        <li><b>Mensaje</b>: la estrategia general de marketing. Una <b>propuesta de valor</b> dice a quién sirve el producto, qué problema o necesidad atiende y cómo supera a las alternativas, con base en la investigación. El <b>posicionamiento del producto</b> da forma a cómo lo ven los clientes en relación con sus rivales.</li>
        <li><b>Producción</b>: fabricarlo con la retroalimentación del diseño; definir el proceso de producción y la cadena de suministro; ajustar la producción a la demanda.</li>
        <li><b>Lanzamiento</b>: recibir pedidos, distribuir el producto final y comercializarlo en el segmento objetivo.</li>
      </ol>`,
    cam: cam('dev', { x: 0.8, y: 1, el: 30, dist: 66 }), lit: 'mvp', look: {}, scene: 'dev',
    fig: "Seis etapas",
  },
  {
    kicker: '2.4', title: "Marcas y el ciclo de vida del producto", sub: "identidad, genéricos y marketing en cada etapa",
    body: `
      <p class="lede">El <b>branding</b> desarrolla una identidad, una <b>marca</b>, para una empresa o un producto: lo distingue de la competencia, aumenta el conocimiento de marca y genera lealtad.</p>
      <p>La identidad de una marca se desprende de la visión de la empresa o de la propuesta de valor del producto: un servicio de entrega que promete rapidez podría elegir un nombre y un logotipo que sugieran movimiento. Se expresa con un nombre, una idea, un término, un símbolo o un diseño, a menudo protegido como <b>marca registrada</b>. A algunos clientes les importa más ahorrar que las marcas, así que las empresas también venden productos <b>genéricos</b>: en el estante de la figura, ${usd(M.BRAND.generic)} frente a los ${usd(M.BRAND.brand)} de la marca.</p>
      <p>El <b>ciclo de vida del producto</b> sigue a un producto desde su introducción, el fin del desarrollo, hasta su declive, a medida que cambia la demanda de los clientes. En cada etapa, el marketing se adapta para enfrentar a los competidores y mantener o aumentar la participación de mercado:</p>
      ${tbl(['stage', 'sales', "enfoque de marketing"], M.PHASES.map(p => [`<b>${p.k}</b>`, p.sales, p.focus]))}
      <p>En el crecimiento, las ventas suben a un ritmo creciente, la producción aumenta y entran rivales. En la madurez el mercado está saturado y la empresa defiende su participación. En el declive, los clientes se pasan a productos rivales o a nuevos sustitutos.</p>`,
    cam: cam('plc', { x: -0.3, y: 0.6, el: 6, dist: 82 }), lit: 'cycle', look: {}, scene: 'plc',
    fig: "Ascenso, meseta, declive",
  },
  {
    kicker: '2.5', title: "Estrategias de precios", sub: "costo, valor, rivales y penetración",
    body: `
      <p class="lede">Una <b>estrategia de precios</b> decide cuánto cobrar. El precio correcto es decisivo para la viabilidad de una empresa: atrae y retiene clientes y genera ingresos y ganancias.</p>
      <p>Toda estrategia parte del <b>costo por unidad</b> de producir y distribuir el producto. Un precio bajo puede ganar participación de mercado, pero un producto no es rentable si el precio es igual o inferior al costo por unidad. Una botella de agua hipotética cuesta ${usd(M.UNIT)} la unidad:</p>
      ${stratTable}
      <ul>
        <li>La <b>fijación de precios basada en el costo</b> establece el precio para obtener una ganancia por unidad elegida (el precio menos el costo por unidad), sin considerar el valor percibido por los clientes ni los precios de los rivales. Es adecuada para empresas con costos por unidad claros que pueden explicar, como los contratistas de construcción.</li>
        <li>La <b>fijación de precios competitiva</b> establece el precio según los precios de los rivales (igualar precios). Una empresa que cree que su producto está muy diferenciado puede cobrar un sobreprecio; una cuyo producto no lo está puede fijar precios iguales o inferiores a los de los rivales para ganar participación a costa de la ganancia por unidad.</li>
        <li>La <b>fijación de precios basada en el valor</b> establece el precio según lo que los clientes creen que vale el producto. Los productos muy diferenciados o de valor único son los que más la usan.</li>
        <li>La <b>fijación de precios de penetración</b> establece un precio bajo, posiblemente por debajo del costo por unidad, con el plan de subirlo más adelante (aquí a ${usd(M.PEN.later)}), para atraer a clientes sensibles al precio de la competencia y aumentar rápido la participación de mercado.</li>
      </ul>`,
    cam: cam('price', { x: 1, y: 0.6, el: 4, dist: 52 }), lit: 'pricebar', look: {}, scene: 'price',
    fig: "Cuatro precios, un costo",
  },
  {
    kicker: '2.5', title: "El poder de fijar precios y la ley", sub: "clientes sensibles y lo que es ilegal",
    body: `
      <p class="lede">El <b>poder de fijar precios</b> es la capacidad de subir los precios sin arriesgar la participación de mercado.</p>
      <p>Las empresas de mercados muy competitivos con poca diferenciación tienen poco de él y quizá deban mantener los precios lo más bajos posible. Las de mercados menos competitivos, o con productos muy diferenciados, tienen más y pueden fijar precios con mayor rentabilidad.</p>
      <p>El poder de fijar precios también depende de qué tan fuerte responden los clientes al precio, lo que mide la <b>elasticidad precio de la demanda</b>. Con una demanda elástica (sensible), una subida de precio puede reducir los ingresos porque los clientes compran mucho menos; una baja de precio puede vender más, pero no lo suficiente para compensar el precio menor. Con una demanda inelástica (menos sensible), la empresa puede subir su precio con más seguridad. Dos vendedores hipotéticos suben el mismo precio un 10%:</p>
      ${powTable}
      <p>El ingreso es precio × unidades: los rectángulos de la figura. El vendedor de los clientes sensibles pierde ${usd(M.REV.before - M.REV.elastic)}; el otro gana ${usd(M.REV.inelastic - M.REV.before)}. (El examen no te pide calcular la elasticidad.)</p>
      <p><b>La ley limita el poder de fijar precios:</b></p>
      <ul>${M.LAWS.map(l => `<li><b>${cap(l.k)}</b>, ${l.what}, es ${l.when}.</li>`).join('')}</ul>`,
    cam: cam('power', { y: 0.6, el: 4, dist: 62 }), lit: 'revel', look: {}, scene: 'power',
    fig: "El mismo aumento, dos respuestas",
  },
  {
    kicker: '2.6', title: "Plaza y canales", sub: "directos e indirectos, y cómo elegir",
    body: `
      <p class="lede">La <b>plaza</b> es dónde y cómo los clientes consiguen un producto: en tiendas minoristas, en tiendas propias de la empresa, mediante membresías de club o en línea.</p>
      <p>La plaza se define con los <b>canales de marketing</b> (o canales de distribución) de la empresa, la etapa final de una cadena de suministro: todas las personas y empresas necesarias para entregar un producto terminado al cliente final. Los productos de consumo recorren canales de <b>empresa a consumidor (B2C)</b>, como los sitios web y las tiendas minoristas; los productos para empresas recorren canales de <b>empresa a empresa (B2B)</b>, como los distribuidores industriales. Algunos productos, como los medicamentos con receta y los que presentan riesgos para la salud o la seguridad, deben pasar por ley por canales específicos.</p>
      <p>Un <b>canal directo</b> conecta a una empresa con sus clientes sin intermediarios. Un <b>canal indirecto</b> pasa por intermediarios como <b>mayoristas</b> y <b>minoristas</b>, cada uno de los cuales compra barato y vende más caro. Un fabricante de mochilas hipotético produce una mochila de ${usd(M.CHAIN.at(-1)[1])} por ${usd(M.MAKE)}:</p>
      ${chanTable}
      <p>Las empresas eligen comparando los costos y la ganancia potencial de cada canal, la experiencia que da al cliente y si llega a los clientes objetivo. Los canales directos conservan el control del precio y de la experiencia del cliente, pero pueden costar más de montar, llegar a menos personas y requerir experiencia en ventas y distribución. Los canales indirectos aprovechan la experiencia y las redes de los socios, reducen costos y llegan a más clientes, aunque los distribuidores y el espacio en los estantes quizá ya estén dominados por los rivales.</p>`,
    cam: cam('place', { y: 0.8, el: 32, dist: 66 }), lit: 'indirect', look: {}, scene: 'place',
    fig: "Dos caminos hacia el cliente",
  },
  {
    kicker: '2.7', title: "Promoción", sub: "la mezcla promocional y el marketing digital",
    body: `
      <p class="lede">Una <b>campaña de marketing</b> es un esfuerzo coordinado para promover un producto con algunas o todas las cinco herramientas de la <b>mezcla promocional</b>. Cada una comunica mensajes que diferencian productos, generan lealtad a la marca y aumentan las ventas y los ingresos.</p>
      ${tbl(['tool', "por ejemplo", "elegida para"], M.TOOLS.map(t => [`<b>${t.k}</b>`, t.eg, t.when]))}
      <p>Las herramientas siguen la manera en que los clientes deciden. Una compra de peso puede requerir una interacción detallada y personal: un <b>discurso de ventas</b> es una presentación breve de la propuesta de valor del producto. Una compra rutinaria puede hacerse a partir de un anuncio en medios masivos o de un volante.</p>
      <p>El <b>marketing digital</b> usa internet y las herramientas digitales (${list(M.DIGITAL)}) para conectar con los clientes y atenderlos. A principios del siglo 21, las empresas trasladaron el dinero de marketing de los anuncios en periódicos, revistas, radio y TV hacia las herramientas digitales. Llegan a audiencias globales o a segmentos específicos con más personalización y a menor costo.</p>
      <p>También recopilan <b>macrodatos</b> (big data): cómo responden los clientes y qué los hace más propensos a comprar. Un correo electrónico hipotético enviado a ${M.EMAIL.sent.toLocaleString('en-US')} clientes informa ${M.EMAIL.opened.toLocaleString('en-US')} aperturas, ${M.EMAIL.clicked} clics y ${M.EMAIL.bought} pedidos. La venta personal permitía esto a pequeña escala; un anuncio de TV o un espectacular nunca pudo.</p>`,
    cam: cam('promo', { y: 1, el: 32, dist: 66 }), lit: 'tools', look: {}, scene: 'promo',
    fig: "Cinco formas de llegar a un cliente",
  },
];

// ---------- breakdowns: one per assembly ----------
const dat = s => M.dataNow(M.clk(s));
export const PLATES = {
  target: { text: "El cliente objetivo: el comprador en torno al cual se diseña toda la mezcla.", facts: () => [['decisions', M.MIX.map(m => m.k).join(', ')]] },
  mix: { text: "Las cuatro P, cada una un conjunto de decisiones tomadas pensando en el cliente objetivo.", facts: s => { const m = M.MIX[M.mixNow(M.clk(s)).k]; return [['now', m.k], ['decides', m.what], ['topic', m.topic]]; } },
  customers: { text: "Clientes, cada uno un registro de características demográficas y psicográficas.", facts: () => [['demographic', M.DEMO.join(', ')], ['psychographic', M.PSYCHO.join(', ')]] },
  sources: { text: "De dónde provienen los datos de los clientes: herramientas digitales, investigación tradicional y otras empresas que los venden.", facts: s => [['now', dat(s).src.k], ['kind', dat(s).src.kind]] },
  store: { text: "El almacén de datos de clientes de la empresa. Protegido, orienta el marketing; sin protección, puede filtrarse en una violación de datos.", facts: s => [['state', dat(s).leak > 0.05 ? "violado: registros que se filtran" : 'collecting']] },
  leak: { text: "Una violación de datos: registros sustraídos de un almacén sin protección, expuestos al fraude y al robo de identidad.", facts: () => [["en riesgo", M.SENSITIVE.join(', ')]] },
  shoppers: { text: `Los ${M.SEG_N} compradores encuestados por la tienda de bicicletas, clasificados por edad (demográfica) y por qué andan en bicicleta (psicográfica).`, facts: () => M.SEGS.map(x => [`${M.SEG_AGE[x.age]}, ${M.SEG_RIDE[x.ride]}`, `${x.n}`]) },
  targetseg: { text: "El segmento objetivo: los compradores con más probabilidad de comprar un candado y llantas para uso diario.", facts: () => [['segment', `${M.SEG_AGE[0]}, ${M.SEG_RIDE[0]}`], ['size', `${M.SEGS[M.TARGET].n} of ${M.SEG_N}`]] },
  profile: { text: "El perfil del cliente: un cliente de muestra ficticio que representa al segmento objetivo.", facts: () => [['name', `${M.PROFILE.name}, ${M.PROFILE.age}`], ...M.PROFILE.lines.map((l, i) => [i ? '' : 'notes', l])] },
  costs: { text: "Los costos del año para adquirir clientes: publicidad, marketing y ventas.", facts: () => [['advertising', usd(M.ACQ.ads)], ['marketing', usd(M.ACQ.marketing)], ['sales', usd(M.ACQ.sales)], ['total', usd(M.ACQ_COST)]] },
  cacline: { text: "Costo de adquisición de clientes: total de los costos de adquisición ÷ clientes adquiridos.", facts: () => [['CAC', `${usd(M.ACQ_COST)} ÷ ${M.ACQ.customers} = ${usd(M.CAC)}`], ["con referencias", `${usd(M.ACQ_COST)} ÷ ${M.ACQ.customers + M.ACQ.referred} = ${usd(M.CAC_REF)}`]] },
  loyal: { text: `El gasto de un cliente leal, año por año: ${usd(M.YEAR_SPEND)} al año durante ${M.LTV.loyal} años.`, facts: s => { const t = M.ltvT(M.clk(s)); return [['year', t.toFixed(1)], ["gastado hasta ahora", usd(Math.round(M.spendAt(t, M.LTV.loyal)))], ["valor de por vida", usd(M.LTV_LOYAL)]]; } },
  once: { text: "Un cliente de una sola compra, que se va después del primer año.", facts: () => [["valor de por vida", usd(M.LTV_ONCE)]] },
  buyer: { text: "Un consumidor decidiendo: de forma sistemática en una compra grande, por hábito en una pequeña.", facts: s => { const d = M.decideNow(M.clk(s)); return [['now', d.half ? "un café: habitual" : "una casa: racional"]]; } },
  rational: { text: "El proceso racional: sistemático y mejor ajustado a las necesidades, pero costoso en tiempo.", facts: () => M.RATIONAL.map((r, i) => [`${i + 1}`, r]) },
  habit: { text: "La compra habitual: un solo paso, sin búsqueda.", facts: () => [['e.g.', "un café camino al trabajo"]] },
  influences: { text: "Cuatro tipos de factores que moldean lo que compra un consumidor.", facts: s => { const f = M.INFLUENCES[M.decideNow(M.clk(s)).inf.k]; return [['now', f.k], ["como", f.eg], ['shape', f.how]]; } },
  buys: { text: "Cada compra: su semana (momento), con qué frecuencia (frecuencia) y su tamaño (cantidad).", facts: s => { const w = M.weekAt(M.clk(s)); return [['week', `${Math.min(M.WEEKS, Math.max(1, Math.round(w)))}`], ['buying', M.ROWS[M.stretch(w)]]]; } },
  events: { text: "Dos cambios externos: una nueva tecnología y luego una nueva ley.", facts: () => M.EVENTS.map(e => [e[2], e[1]]) },
  principles: { text: "Los siete principios de influencia de Cialdini.", facts: s => { const p = M.CIALDINI[M.cialNow(M.clk(s)).k]; return [['principle', p.k], ['people', p.rule], ['tactic', p.tactic]]; } },
  shopper: { text: "El consumidor al que apuntan las tácticas.", facts: () => [] },
  circles: { text: "Tres pruebas de un producto nuevo.", facts: () => M.DFV.map(d => [d.k, d.test]) },
  overlap: { text: "Un producto que vale la pena lanzar: deseable, factible y viable a la vez.", facts: () => [] },
  secondary: { text: "Fuentes secundarias: publicaciones y bases de datos gubernamentales, comerciales y académicas.", facts: () => [['gives', "tamaño del mercado, tendencias, segmentos, rivales"], ['cost', "menor que la investigación primaria"]] },
  methods: { text: "Métodos de investigación primaria, ubicados según los datos que dan: opiniones o conducta, pocas personas a fondo o muchas.", facts: s => { const m = M.METHODS[M.methNow(M.clk(s)).k]; return [['method', m.k], ['gives', m.data]]; } },
  hyp: { text: "La hipótesis: el envío gratis (B) vende mejor que un descuento (A).", facts: () => [["puesta a prueba con", "una prueba A/B"]] },
  abbars: { text: "La prueba A/B: cada versión mostrada a la mitad de los visitantes.", facts: () => [['A', `${M.AB.A} de ${M.AB.visitors} = ${pct(M.AB_RATE.A)}`], ['B', `${M.AB.B} de ${M.AB.visitors} = ${pct(M.AB_RATE.B)}`]] },
  town: { text: `Los ${M.POP_N} clientes del pueblo: ${M.POP.map(p => `${p.n} ${p.k}`).join(', ')}.`, facts: () => M.POP.map(p => [p.k, pct(p.n / M.POP_N, 0)]) },
  sample: { text: "Una muestra de 10: primero de una sola cafetería (sesgada), luego en proporción (justa).", facts: s => { const h = M.sampNow(M.clk(s)).half, v = h ? M.FAIR : M.SKEWED; return [['sample', h ? 'fair' : 'café'], ...M.POP.map((p, i) => [p.k, `${v[i]}`])]; } },
  bar: { text: M.VIZ[0].what, facts: () => M.RIVALS.map(([k, v]) => [k, usd(v * 1000)]) },
  stacked: { text: M.VIZ[1].what, facts: () => M.YEARS.map((y, i) => [`${y}`, `${M.LINES.map(([k, v]) => `${k} ${v[i]}`).join(', ')}: ${M.LINE_TOT[i]} mil`]) },
  line: { text: M.VIZ[2].what, facts: () => M.YEARS.map((y, i) => [`${y}`, M.CUSTOMERS[i].toLocaleString('en-US')]) },
  pie: { text: M.VIZ[3].what, facts: () => M.SHARE.map(([k, v]) => [k, pct(v)]) },
  stages: { text: "Las seis etapas típicas del desarrollo de un producto.", facts: s => { const t = M.STAGES[M.devNow(M.clk(s)).k]; return [['stage', t.k], ['focus', t.focus]]; } },
  mvp: { text: "El producto tomando forma: un MVP en la validación, un prototipo en el diseño, unidades terminadas en la producción.", facts: s => [['stage', M.STAGES[M.devNow(M.clk(s)).k].k]] },
  cycle: { text: "Ventas a lo largo del ciclo de vida del producto (hipotéticas, miles de unidades al año).", facts: s => { const t = M.plcT(M.clk(s)), p = M.phaseAt(t); return [['year', t.toFixed(1)], ['sales', `${Math.round(M.sales(t))} thousand`], ['stage', p.k], ['focus', p.focus]]; } },
  brand: { text: "Una marca: un nombre y un símbolo que distinguen al producto y generan lealtad.", facts: () => [['price', usd(M.BRAND.brand)]] },
  generic: { text: "Un genérico: el mismo tipo de producto sin la marca, para los clientes que ponen el ahorro primero.", facts: () => [['price', usd(M.BRAND.generic)], ['saves', usd(M.SAVE)]] },
  unitcost: { text: "El costo por unidad de producir y distribuir una botella. Un precio igual o inferior a él no deja ganancia.", facts: () => [["costo por unidad", usd(M.UNIT)]] },
  pricebar: { text: "El precio que fija cada estrategia; el rojo por encima de la línea del costo es ganancia por unidad, y por debajo, una pérdida.", facts: s => { const t = M.STRATS[M.priceNow(M.clk(s)).k]; return [['strategy', t.k], ["fijado por", t.why], ['price', usd(t.price)], ["ganancia por unidad", usd(t.price - M.UNIT)]]; } },
  revel: { text: "Ingresos antes (gris) y después de una subida del 10%, cuando los clientes son sensibles (elásticos).", facts: () => [['before', usd(M.REV.before)], ['after', usd(M.REV.elastic)]] },
  revin: { text: "La misma subida cuando los clientes son menos sensibles (inelásticos).", facts: () => [['before', usd(M.REV.before)], ['after', usd(M.REV.inelastic)]] },
  maker: { text: `El fabricante: ${usd(M.MAKE)} para fabricar cada mochila.`, facts: () => [["ganancia directa", usd(M.DIRECT_PROFIT)], ["ganancia indirecta", usd(M.INDIRECT_PROFIT)]] },
  direct: { text: "Un canal directo: el sitio web del propio fabricante, directo al cliente.", facts: () => [['price', usd(M.DIRECT.price)], ["costo del canal", `${usd(M.DIRECT.cost)} la unidad`], ['units', M.DIRECT.units.toLocaleString('en-US')]] },
  indirect: { text: "Un canal indirecto: un mayorista y minoristas entre el fabricante y el cliente.", facts: () => M.CHAIN.map(([k, p]) => [`${k} vende a`, usd(p)]) },
  buyers: { text: "Los clientes finales.", facts: () => [] },
  launchbuyers: { text: "El segmento objetivo, los primeros clientes del producto lanzado.", facts: () => [] },
  biz: { text: "La empresa que realiza la campaña.", facts: () => [] },
  tools: { text: "Las cinco herramientas de la mezcla promocional.", facts: s => { const t = M.TOOLS[M.toolNow(M.clk(s)).k]; return [['tool', t.k], ['e.g.', t.eg], ['for', t.when]]; } },
  audience: { text: "Clientes potenciales.", facts: () => [["correo enviado", M.EMAIL.sent.toLocaleString('en-US')], ['opened', M.EMAIL.opened.toLocaleString('en-US')], ['clicked', `${M.EMAIL.clicked}`], ['bought', `${M.EMAIL.bought}`]] },
};
