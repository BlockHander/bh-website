// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; the economy is hypothetical throughout.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const n0 = v => (v < -1e-9 ? '−' : '') + Math.round(Math.abs(v)).toLocaleString('en-US');
const d = v => `$${n0(v)} mil millones`;
const pc = (v, n = 0) => `${v.toFixed(n)}%`;
const EC = M.EC, CH = M.CH, R = M.RECESS, B = M.BOOM, P = M.PTS, LF0 = M.LF0, LF1 = M.LF1;
const TAXM = CH.mpc / (1 - CH.mpc);                      // the tax multiplier, in size
const DG = M.AD_SHIFT / M.MULT, DT = M.AD_SHIFT / TAXM;  // the spending rise, or tax cut, that moves AD far enough
const ph = M.philAt(0.25), pl = M.philAt(0.75);           // the swing's two ends
const Q = M.QT, QS = M.qtmAt(0.4);
const D = M.DEBT, SUR = D.def.findIndex(v => v < 0);
const G1 = M.growthOf(0), G2 = M.growthOf(M.LF.bMax), Y20a = M.pathY(0, M.LF.years), Y20b = M.pathY(M.LF.bMax, M.LF.years);
const KMAX = 1 + M.GR.each * M.GR.steps.length;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Consecuencias a largo plazo de las políticas de estabilización", sub: "lo que la política hace ahora y lo que deja después",
    body: `
      <p class="lede">La política fiscal y la monetaria pueden sacar a una economía de una recesión o enfriar un auge. Este capítulo sigue cada política más allá del corto plazo, hasta lo que provoca en la inflación, la deuda nacional y el crecimiento a largo plazo.</p>
      <p>La figura muestra una política como una cadena de gráficas vinculadas: el mercado de dinero y la inversión arriba, la demanda y la oferta agregadas abajo. Una economía hipotética está en recesión: el PIB real es ${d(R.y)}, menor que su producto de pleno empleo de ${d(EC.yf)}. El banco central compra bonos, así que la oferta monetaria sube (rojo) y la tasa de interés baja (azul). El crédito más barato eleva la inversión, y la demanda agregada se mueve a la derecha hasta que se cierra la brecha.</p>
      <p>Cada pregunta de examen de esta unidad es una cadena como esta: una causa, una curva que se desplaza y su efecto en la siguiente gráfica. Dibuja cada gráfica, rotula los ejes y las curvas, y muestra la dirección de cada cambio.</p>
      <p>Luego, el largo plazo. La <b>curva de Phillips</b> intercambia inflación por desempleo solo hasta que las expectativas se ajustan. El crecimiento del dinero, a largo plazo, solo eleva los precios. Los déficits se suman a la <b>deuda nacional</b> y pueden <b>desplazar</b> la inversión privada que construye capital y, con él, el crecimiento futuro. Las últimas páginas preguntan qué hace crecer a una economía y qué puede hacer la política al respecto.</p>`,
    cam: { target: [ST.chain - 0.6, 0.5, 0], az: -8, el: 5, dist: 47 }, lit: 'ad', look: {}, scene: 'chain',
    fig: "Una política, tres gráficas",
  },
  {
    kicker: '5.1', title: "Acciones de política en el corto plazo", sub: "de la herramienta de política al producto y al nivel de precios",
    body: `
      <p class="lede">En el corto plazo, tanto la política fiscal como la monetaria actúan desplazando la <b>demanda agregada</b>.</p>
      <p>La <b>política monetaria expansiva</b>, paso a paso, en la figura:</p>
      <ol>
        <li>El banco central compra bonos del gobierno (una <b>compra en mercado abierto</b>). Las reservas bancarias aumentan y la oferta monetaria crece de ${d(CH.m0)} a ${d(CH.m1)}: <i>MS</i> se desplaza a la derecha.</li>
        <li>En el mercado de dinero, la tasa de interés nominal baja de ${pc(CH.i0)} a ${pc(M.I1)}.</li>
        <li>La inversión, que es sensible a la tasa de interés, sube de ${d(CH.inv0)} a ${d(M.INV1)}.</li>
        <li>Con una propensión marginal a consumir de ${CH.mpc}, el multiplicador del gasto es 1/(1 − ${CH.mpc}) = ${M.MULT}, así que AD se desplaza a la derecha ${M.DINV} × ${M.MULT} = ${d(M.AD_SHIFT)}.</li>
        <li>El PIB real sube de ${d(R.y)} a ${d(EC.yf)}, el desempleo baja y el nivel de precios sube de ${R.p} a ${EC.p0}.</li>
      </ol>
      <p>La producción aumenta menos que el desplazamiento de AD (${n0(EC.yf - R.y)}, no ${n0(M.AD_SHIFT)}) porque SRAS tiene pendiente positiva: parte del gasto adicional se convierte en precios más altos.</p>
      <p>Las otras herramientas dan la misma cadena: una <b>tasa de descuento</b> más baja o una <b>tasa de interés sobre las reservas</b> más baja. La Reserva Federal paga intereses sobre las reservas desde 2008 y, desde 2019, aplica un esquema de <b>reservas abundantes</b>: controla las tasas de corto plazo sobre todo con las tasas que fija ella misma, principalmente la tasa de interés sobre los saldos de reserva, y no cambiando la cantidad de reservas. El <b>encaje legal</b> es de 0% desde el 26 de marzo de 2020. La política <b>contractiva</b> (vender bonos, subir esas tasas) invierte todas las flechas.</p>
      <p>La <b>política fiscal</b> desplaza AD directamente: más compras del gobierno (<i>G</i>), menos impuestos o más transferencias la aumentan; lo contrario la reduce.</p>`,
    cam: { target: [ST.chain - 0.7, 4.4, 0], az: -3, el: 3, dist: 33 }, lit: 'ms', look: {}, scene: 'chain',
    fig: "Dinero, tasa de interés, inversión, producción",
  },
  {
    kicker: '5.1', title: "Cerrar una brecha", sub: "qué política, cuánto y qué tan rápido",
    body: `
      <p class="lede">La política se elige según la brecha: expansiva para una brecha recesiva, contractiva para una brecha inflacionaria.</p>
      <p>A la izquierda, la producción es ${d(R.y)}, por debajo del pleno empleo en ${d(EC.yf)}: una <b>brecha recesiva</b> de ${d(EC.yf - R.y)}, con desempleo por encima de su tasa natural. Cerrarla requiere un desplazamiento de AD de ${d(M.AD_SHIFT)}, mayor que la brecha, porque el nivel de precios sube en el camino. Con una PMC de ${CH.mpc}, eso equivale a ${d(DG)} más en compras del gobierno (× ${M.MULT}), o a una reducción de impuestos de ${d(DT)} (× ${TAXM}, el multiplicador de los impuestos, que es menor porque parte de una reducción de impuestos se ahorra).</p>
      <p>A la derecha, la producción es ${d(B.y)}: una <b>brecha inflacionaria</b>. La política contractiva (menor <i>G</i>, impuestos más altos, una venta en mercado abierto) mueve AD a la izquierda, y el nivel de precios baja de ${B.p} a ${EC.p0}.</p>
      <p><b>Combinaciones de políticas.</b> Se pueden combinar. Ambas expansivas: AD sube con certeza, pero la tasa de interés es incierta (la expansión fiscal aumenta la demanda de dinero y la tasa; la expansión monetaria la reduce). Fiscal expansiva con monetaria contractiva: la tasa de interés sube con certeza y el cambio de AD es incierto.</p>
      <p><b>Rezagos.</b> La política actúa tarde. Toma tiempo ver un problema en los datos (un <b>rezago de reconocimiento</b>), decidir y aprobar una política (el Congreso es lento; el Comité Federal de Mercado Abierto se reúne ocho veces al año) y que el gasto responda. Un estímulo que llega cuando la economía ya se recuperó la empuja a una brecha inflacionaria. Los <b>estabilizadores automáticos</b> (impuestos sobre el ingreso, seguro de desempleo) actúan sin rezago de decisión.</p>`,
    cam: { target: [ST.gap - 0.4, 0.3, 0], az: -2, el: 3, dist: 46 }, lit: 'gapL', look: {}, scene: 'gap',
    fig: "Mover la AD al pleno empleo",
  },
  {
    kicker: '5.2', title: "La curva de Phillips", sub: "la relación de corto plazo entre inflación y desempleo",
    body: `
      <p class="lede">La <b>curva de Phillips de corto plazo</b> (SRPC) muestra una relación negativa entre la tasa de inflación y la tasa de desempleo.</p>
      <p>Es el modelo AD–AS visto de otra manera. A la izquierda, AD oscila a la derecha y a la izquierda a lo largo de una SRAS fija. A la derecha, la misma economía se grafica como desempleo contra inflación.</p>
      <ul>
        <li>AD se mueve a la derecha: el PIB real sube a ${d(ph.y)}, las empresas contratan, el desempleo baja a ${pc(ph.u, 1)} y los precios suben más rápido: inflación ${pc(ph.pi, 1)}. Un movimiento <b>hacia arriba y a la izquierda a lo largo de</b> la SRPC.</li>
        <li>AD se mueve a la izquierda: producción ${d(pl.y)}, desempleo ${pc(pl.u, 1)}, inflación ${pc(pl.pi, 1)}. Un movimiento <b>hacia abajo y a la derecha a lo largo de</b> ella.</li>
      </ul>
      <p>Así, un <b>cambio en AD es un movimiento a lo largo de la SRPC</b>. La política expansiva compra menos desempleo con más inflación, en el corto plazo.</p>
      <p>La <b>curva de Phillips de largo plazo</b> (LRPC) es vertical en la <b>tasa natural de desempleo</b>, aquí ${pc(EC.un)}: desempleo friccional más estructural, la tasa con producción de pleno empleo. Es la LRAS de esta gráfica. Donde la SRPC la cruza, la inflación es igual a la inflación que la gente espera (${pc(EC.pe)} aquí).</p>
      <p>En el examen, rotula los ejes (tasa de desempleo, tasa de inflación), las curvas (SRPC, LRPC) y la tasa natural en el eje horizontal.</p>`,
    cam: { target: [ST.phil - 0.2, 0.3, 0], az: -2, el: 3, dist: 46 }, lit: 'philSRPC', look: {}, scene: 'phil',
    fig: "AD se mueve; la economía se desliza a lo largo de la SRPC",
  },
  {
    kicker: '5.2', title: "Expectativas y el largo plazo", sub: "por qué la disyuntiva no dura",
    body: `
      <p class="lede">La SRPC se desplaza cuando cambia la <b>inflación esperada</b> o cuando hay un choque de oferta agregada. En el largo plazo la economía regresa a la tasa natural, con la inflación que la gente ha llegado a esperar.</p>
      <p>La figura muestra cuatro pasos, iguales en ambas gráficas:</p>
      ${tbl(['', "PIB real", "nivel de precios", 'unemployment', 'inflation'], Object.entries(P).map(([k, q]) => [k, d(q.y).replace(' billion', ' bn'), q.p, pc(q.u), pc(q.pi)]))}
      <ul>
        <li><b>A → B</b>: la política expansiva mueve AD a la derecha. A lo largo de SRPC<sub>1</sub> el desempleo baja a ${pc(P.B.u)} y la inflación sube a ${pc(P.B.pi)}.</li>
        <li><b>B → C</b>: los trabajadores llegan a esperar una inflación ${pc(M.EXP.pe1)} y consiguen salarios nominales más altos. SRAS se desplaza a la izquierda, de vuelta al pleno empleo con un nivel de precios más alto; la SRPC se desplaza hacia arriba (a la derecha) a SRPC<sub>2</sub>. El desempleo vuelve a ${pc(EC.un)}, la inflación se queda en ${pc(P.C.pi)}.</li>
        <li><b>C → D</b>: la política contractiva regresa AD. A lo largo de SRPC<sub>2</sub> el desempleo sube a ${pc(P.D.u)} mientras la inflación baja a ${pc(P.D.pi)}: la <b>desinflación</b> cuesta una recesión.</li>
        <li><b>D → A</b>: las expectativas bajan, SRAS se desplaza a la derecha y la SRPC regresa hacia abajo.</li>
      </ul>
      <p>Por eso la LRPC es vertical: en el largo plazo, la política que desplaza AD solo cambia la inflación, no el desempleo.</p>
      <p>Un <b>choque de oferta negativo</b> (un alza del precio del petróleo) desplaza SRAS a la izquierda y la SRPC a la derecha: mayor inflación y mayor desempleo a la vez, <b>estanflación</b>, como en las crisis petroleras de 1973–74 y 1978–79. Un cambio en la propia tasa natural (por ejemplo, mejor emparejamiento laboral) desplaza la LRPC.</p>`,
    cam: { target: [ST.expect - 0.2, 0.3, 0], az: -2, el: 3, dist: 46 }, lit: 'expectSRPC', look: {}, scene: 'expect',
    fig: "A → B → C → D → A",
  },
  {
    kicker: '5.3', title: "Crecimiento del dinero e inflación", sub: "la teoría cuantitativa del dinero",
    body: `
      <p class="lede">En el largo plazo, la inflación es causada por una oferta monetaria que crece más rápido que la producción real.</p>
      <div class="eq">${tex(String.raw`M \times V = P \times Q`)}</div>
      <p><i>M</i> es la oferta monetaria; <i>V</i>, la <b>velocidad del dinero</b>, es cuántas veces al año se gasta cada dólar en bienes finales; <i>P</i> es el nivel de precios; <i>Q</i> es la producción real, así que <i>P</i> × <i>Q</i> es el PIB nominal. La ecuación es verdadera por definición: la velocidad se mide como PIB nominal ÷ <i>M</i>. En una economía hipotética, ${d(Q.m0)} de dinero y un PIB nominal de ${d(Q.m0 * Q.v)} dan <i>V</i> = ${Q.v}.</p>
      <p>La <b>teoría cuantitativa del dinero</b> agrega dos supuestos: la velocidad es estable y, en el largo plazo, la producción real la determinan factores reales (trabajo, capital, tecnología) en pleno empleo, no el dinero. Entonces <i>P</i> debe moverse con <i>M</i>.</p>
      <p>En la figura, la oferta monetaria se duplica a ${d(2 * Q.m0)}. El bloque azul (<i>M</i> × <i>V</i>) duplica su área, así que el rojo (<i>P</i> × <i>Q</i>) también debe hacerlo. Por un tiempo la producción sube por encima del potencial (${d(QS.q)}, nivel de precios ${QS.p.toFixed(2)}): el dinero no es neutral en el corto plazo. Luego la producción regresa a ${d(Q.q0)} y solo cambia el nivel de precios: de ${Q.p0.toFixed(2)} a ${(2 * Q.p0).toFixed(2)}.</p>
      <p>Eso es la <b>neutralidad del dinero en el largo plazo</b>: los cambios en la oferta monetaria cambian las variables nominales (precios, salarios nominales, PIB nominal), pero no las reales (PIB real, desempleo, tasa de interés real).</p>`,
    cam: { target: [ST.qtm - 2.0, 0.6, 0], az: -8, el: 7, dist: 40 }, lit: 'pq', look: {}, scene: 'qtm',
    fig: "Si M se duplica, en el largo plazo P se duplica",
  },
  {
    kicker: '5.3', title: "Crecimiento del dinero, en tasas", sub: "de la teoría cuantitativa a la tasa de inflación",
    body: `
      <p class="lede">Escrita en tasas de crecimiento, la ecuación cuantitativa indica qué inflación traerá una tasa dada de crecimiento del dinero.</p>
      <div class="eq">${tex(String.raw`\%\Delta M + \%\Delta V \approx \%\Delta P + \%\Delta Y`)}</div>
      <p>Las barras de la derecha: si la oferta monetaria crece ${pc(M.RATES.m)} al año, la velocidad es constante (${pc(M.RATES.v)}) y el PIB real crece ${pc(M.RATES.y)}, entonces la inflación es aproximadamente ${M.RATES.m} + ${M.RATES.v} − ${M.RATES.y} = ${pc(M.RATES.p)}. Un crecimiento del dinero acorde con el crecimiento real mantiene los precios más o menos estables; un crecimiento del dinero mayor es inflación.</p>
      <p>La <b>hiperinflación</b>, inflación de cientos o miles de por ciento al año, siempre ha venido con un gobierno que imprime dinero para pagar su gasto cuando no puede cobrar impuestos ni endeudarse lo suficiente.</p>
      <p>La inflación esperada también entra en las tasas de interés: la tasa de interés nominal es aproximadamente la tasa real más la inflación esperada. En el largo plazo, un crecimiento más rápido del dinero significa tasas de interés nominales más altas, no más bajas; la caída de las tasas en el corto plazo (5.1) no dura.</p>
      <p>Dos advertencias. En la práctica la velocidad no es fija; cambia con la tecnología financiera y con las tasas de interés, así que el vínculo entre dinero y precios es débil de un año a otro. La teoría trata del largo plazo.</p>`,
    cam: { target: [ST.qtm + 3.0, 0.4, 0], az: 3, el: 4, dist: 44 }, lit: 'rates', look: {}, scene: 'qtm',
    fig: "Crecimiento del dinero menos crecimiento de la producción",
  },
  {
    kicker: '5.4', title: "Déficits del gobierno y deuda nacional", sub: "un flujo y la reserva que llena",
    body: `
      <p class="lede">Un <b>déficit presupuestario</b> es la cantidad en que el gasto de un gobierno supera sus ingresos fiscales en un año. La <b>deuda nacional</b> es el total que el gobierno debe: todos los déficits pasados, menos los superávits.</p>
      ${tbl(['', "un año", "a lo largo del tiempo"], [["déficit o superávit", "un <b>flujo</b>: por año", "suma a la deuda o resta de ella"], ["deuda nacional", "un <b>acervo</b>: en un momento dado", "la acumulación de endeudamiento"]])}
      <p>En la figura, un gobierno hipotético parte de una deuda de ${d(D.d0)}. El déficit de cada año es un bloque rojo que se vierte en el tanque; en el año ${SUR + 1} tiene un <b>superávit</b> de ${d(-D.def[SUR])} (azul) y la deuda baja. Después de ${D.def.length} años, la deuda es ${d(M.DEBT_END)}: ${d(D.d0)} más la suma de los déficits menos el superávit.</p>
      <p>Un déficit se financia con deuda: el Tesoro vende bonos (valores del Tesoro) al público, a los bancos y a compradores extranjeros. La deuda son esos bonos en circulación, y genera <b>intereses</b>, que son a su vez gasto del gobierno. Nota: el gobierno federal de EE. UU. tuvo un superávit por última vez en 2001 y ha tenido déficit todos los años desde entonces.</p>
      <p>Los déficits se amplían en las recesiones sin que cambie ninguna ley: los ingresos fiscales caen y las transferencias aumentan (estabilizadores automáticos). Un déficit <b>estructural</b>, que persiste en pleno empleo, es el que hace que la deuda crezca más rápido que la economía. Lo que importa para la carga es la deuda en comparación con la economía que debe sostenerla, la razón deuda/PIB, y aquello que se pagó con el endeudamiento.</p>`,
    cam: { target: [ST.debt - 1.8, 0.6, 0], az: -4, el: 5, dist: 38 }, lit: 'stock', look: {}, scene: 'debt',
    fig: "Los déficits llenan la deuda",
  },
  {
    kicker: '5.5', title: "Efecto expulsión", sub: "endeudamiento del gobierno y tasa de interés real",
    body: `
      <p class="lede"><b>Efecto expulsión</b> (crowding out): el endeudamiento del gobierno eleva la tasa de interés real y la inversión privada cae.</p>
      <p>El gobierno financia su déficit en el <b>mercado de fondos prestables</b>. En la figura pide prestado ${d(M.LF.bMax)}:</p>
      <ol>
        <li>La demanda de fondos prestables se desplaza a la derecha en ${d(M.LF.bMax)} (arriba a la izquierda).</li>
        <li>La tasa de interés real sube de ${pc(LF0.r, 1)} a ${pc(LF1.r, 1)} (azul).</li>
        <li>La cantidad de fondos prestados sube de ${d(LF0.q)} a ${d(LF1.q)}: la tasa más alta atrae más ahorro.</li>
        <li>Pero los prestatarios privados, ante la tasa más alta, se contraen: la inversión privada cae de ${d(LF0.inv)} a ${d(LF1.inv)} (arriba a la derecha). Se expulsa ${d(LF0.inv - LF1.inv)} de la inversión.</li>
      </ol>
      <p>El mismo resultado suele dibujarse de otra manera: un déficit es ahorro público negativo, así que el ahorro nacional baja y la <b>oferta</b> de fondos prestables se desplaza a la izquierda. Cualquiera de las dos gráficas muestra una tasa de interés real más alta y menos inversión privada; dibuja la que describa la pregunta y sé consistente.</p>
      <p>Un aumento de la tasa de interés real también atrae fondos extranjeros, lo que aprecia la moneda y reduce las exportaciones netas (Capítulo 6).</p>
      <p>El efecto expulsión compensa en parte una política fiscal expansiva: el desplazamiento de AD es menor que el que daría el multiplicador por sí solo. Es pequeño en una recesión profunda, cuando el endeudamiento privado es débil y el ahorro está ocioso; es mayor cerca del pleno empleo.</p>
      `,
    cam: { target: [ST.crowd - 0.7, 4.4, 0], az: -3, el: 3, dist: 33 }, lit: 'lf', look: {}, scene: 'crowd',
    fig: "Endeudarse eleva la tasa real",
  },
  {
    kicker: '5.5', title: "El costo de largo plazo del desplazamiento de la inversión privada", sub: "menos capital, menor crecimiento",
    body: `
      <p class="lede">La inversión es lo que construye el acervo de capital. El efecto expulsión de hoy significa menos capital, y menos producción, más adelante.</p>
      <p>Sigue la cadena hasta el final: un déficit → tasa de interés real más alta → menos inversión privada → un acervo menor de capital físico → crecimiento más lento del producto potencial: LRAS se desplaza a la derecha más despacio de lo que habría ocurrido.</p>
      <p>La gráfica inferior es ilustrativa. Sin el déficit, el producto potencial crece ${pc(G1, 1)} al año y llega a ${d(Y20a)} después de ${M.LF.years} años. Si el ${d(LF0.inv - LF1.inv)} de inversión expulsada frena el crecimiento a ${pc(G2, 1)}, llega a ${d(Y20b)}: ${d(Y20a - Y20b)} menos, cada año a partir de entonces. Las pequeñas diferencias en las tasas de crecimiento se acumulan (5.6).</p>
      <p>Tres cosas pueden cambiar ese veredicto:</p>
      <ul>
        <li><b>Lo que compra el endeudamiento.</b> El gasto en capital público (carreteras, investigación) o en capital humano (educación) puede elevar la productividad lo suficiente para compensar el capital privado perdido.</li>
        <li><b>El estado de la economía.</b> Con recursos ociosos, el efecto expulsión es pequeño; el endeudamiento puede aumentar la producción sin desplazar mucha inversión.</li>
        <li><b>La carga de intereses.</b> Una deuda mayor significa mayores pagos de intereses, que financian los contribuyentes futuros y que dejan menos margen en los presupuestos futuros.</li>
      </ul>
      `,
    cam: { target: [ST.crowd - 0.6, 0.4, 0], az: 3, el: 3, dist: 47 }, lit: 'paths', look: {}, scene: 'crowd',
    fig: "Menos inversión, una trayectoria más baja",
  },
  {
    kicker: '5.6', title: "Crecimiento económico", sub: "más capacidad: la PPC y la LRAS se desplazan hacia afuera",
    body: `
      <p class="lede">El <b>crecimiento económico</b> es un aumento sostenido del PIB real per cápita, a medida que aumenta la capacidad de la economía para producir.</p>
      <p>Sus fuentes son los recursos de la economía y qué tan bien los usa:</p>
      <ul>
        <li><b>Capital físico</b>: máquinas, edificios, caminos, las herramientas que usan los trabajadores.</li>
        <li><b>Capital humano</b>: los conocimientos y habilidades de los trabajadores, que vienen de la educación y la capacitación.</li>
        <li><b>Tecnología</b>: mejores formas de combinar los insumos, que vienen de la investigación y la invención.</li>
        <li>También los recursos naturales y el tamaño de la fuerza laboral.</li>
      </ul>
      <p>La <b>productividad</b>, la producción por trabajador (o por hora trabajada), es la clave: más capital por trabajador, más habilidad y mejor tecnología la aumentan, y es lo que permite que crezca el PIB real per cápita.</p>
      <p>El crecimiento se ve en dos gráficas. La <b>curva de posibilidades de producción</b> se desplaza hacia afuera. <b>La LRAS se desplaza a la derecha</b>: en la figura, cada una de las tres fuentes agrega ${pc(100 * M.GR.each)} de capacidad, y el producto potencial pasa de ${d(EC.yf)} a ${d(EC.yf * KMAX)}.</p>
      <p>No confundas el crecimiento con el ciclo económico. Una recuperación después de una recesión lleva a la economía desde el interior de la PPC hasta su borde, y de regreso hacia la LRAS; el crecimiento desplaza la PPC y la LRAS mismas.</p>
      <p>Las decisiones que se toman hoy impulsan el crecimiento: una economía que produce más bienes de capital hoy (un punto más alto en su PPC) renuncia a consumo ahora y tendrá una PPC más alejada después.</p>`,
    cam: { target: [ST.growth - 0.6, -0.9, 0], az: -3, el: 4, dist: 44 }, lit: 'ppc', look: {}, scene: 'growth',
    fig: "La PPC y la LRAS se desplazan hacia afuera",
  },
  {
    kicker: '5.6', title: "Las tasas de crecimiento se acumulan", sub: "la regla del 70",
    body: `
      <p class="lede">El crecimiento se compone: el crecimiento de cada año se aplica a una base mayor. Pequeñas diferencias en las tasas de crecimiento se vuelven grandes diferencias en el nivel de vida.</p>
      <p>La <b>tasa de crecimiento</b> del PIB real per cápita es su cambio porcentual de un año al siguiente. El PIB real per cápita crece aproximadamente a la tasa de crecimiento del PIB real menos la tasa de crecimiento de la población.</p>
      <p>La <b>regla del 70</b> estima cuánto tarda una cantidad en duplicarse:</p>
      <div class="eq">${tex(String.raw`\text{years to double} \approx \frac{70}{\text{annual growth rate (\%)}}`)}</div>
      ${tbl(["crecimiento por año", "regla del 70", 'exactly', `después de ${M.R70.years} años`], M.R70.g.map(g => [pc(g, g % 1 ? 1 : 0), `${M.rule70(g).toFixed(0)} years`, `${M.doubling(g).toFixed(1)} years`, `× ${((1 + g / 100) ** M.R70.years).toFixed(1)}`]))}
      <p>La figura dibuja las tres a lo largo de ${M.R70.years} años, con una bola en cada duplicación. A ${pc(M.R70.g[0])}, el PIB real per cápita se duplica una vez en una vida; a ${pc(M.R70.g[2], 1)}, se duplica tres veces o más.</p>
      <p>La regla también sirve para cualquier otra cosa que crezca a una tasa constante: los precios con una tasa de inflación constante (al 7%, el nivel de precios se duplica en unos ${M.rule70(7).toFixed(0)} años), o los ahorros con una tasa de interés constante.</p>`,
    cam: { target: [ST.rule70 - 0.4, 0.2, 0], az: -2, el: 3, dist: 29 }, lit: 'fast', look: {}, scene: 'rule70',
    fig: "Duplicar, y duplicar otra vez",
  },
  {
    kicker: '5.7', title: "Política pública y crecimiento económico", sub: "políticas que elevan la capacidad",
    body: `
      <p class="lede">Las políticas que aumentan la productividad, o los incentivos para trabajar, ahorrar e invertir, desplazan la LRAS a la derecha. A menudo se les llama políticas <b>del lado de la oferta</b>.</p>
      <ul>
        <li><b>Inversión en capital humano</b>: educación pública, capacitación laboral, becas para estudiantes.</li>
        <li><b>Infraestructura</b>: caminos, puertos, banda ancha, redes eléctricas: capital público que hace más productivo al capital privado.</li>
        <li><b>Investigación y desarrollo</b>: investigación pública, y subsidios o créditos fiscales para la investigación privada.</li>
        <li><b>Incentivos para ahorrar e invertir</b>: menores impuestos al ahorro o a la inversión, un <b>crédito fiscal a la inversión</b>; menores tasas impositivas marginales sobre el ingreso, para aumentar la recompensa de trabajar (se debate qué tan grandes son estos efectos).</li>
        <li><b>Instituciones</b>: derechos de propiedad seguros, contratos exigibles y reglas estables, que hacen valiosa la inversión a largo plazo.</li>
      </ul>
      <p>Estas políticas actúan en ambos lados del modelo. En la figura, el gasto mismo eleva primero la AD (azul): el producto sube a ${d(M.POL1.y)} y el nivel de precios a ${M.POL1.p}, por encima del pleno empleo. Conforme el nuevo capital, las habilidades y la tecnología entran en uso, la LRAS y la SRAS se desplazan a la derecha en ${d(M.POL.dyf)}, y la economía se estabiliza en ${d(M.POL2.y)} con el nivel de precios de vuelta en ${M.POL2.p}.</p>
      <p>Ese es el contraste con la política del lado de la demanda: desplazar solo la AD eleva el producto en el corto plazo y solo los precios en el largo plazo. Desplazar la LRAS eleva el producto de forma permanente, y puede hacerlo sin inflación.</p>
      <p>Las políticas cuestan algo: impuestos para pagarlas ahora, o deuda que puede desplazar la inversión privada (5.5). Que una política aumente el crecimiento en conjunto depende de qué tan productivo sea aquello que financia.</p>`,
    cam: { target: [ST.policy - 0.3, 0.3, 0], az: -3, el: 3, dist: 34 }, lit: 'polAS', look: {}, scene: 'policy',
    fig: "Primero la demanda, luego la capacidad",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const ch = s => M.chainAt(M.uOf(s, 'chain'));
const ex = s => M.expectAt(M.uOf(s, 'expect'));
const pp = s => M.philAt(M.uOf(s, 'phil'));
const cr = s => M.crowdAt(M.uOf(s, 'crowd'));
const qt = s => M.qtmAt(M.uOf(s, 'qtm'));
const db = s => M.debtAt(M.uOf(s, 'debt'));
const gr = s => M.growthAt(M.uOf(s, 'growth'));
const po = s => M.policyAt(M.uOf(s, 'policy'));
const gp = s => M.gapAt(M.uOf(s, 'gap'));
const eqFacts = q => [["PIB real", d(q.y)], ["nivel de precios", q.p.toFixed(1)], ["brecha del producto", d(q.y - EC.yf)]];
const ppFacts = p => [['unemployment', pc(p.u, 1)], ['inflation', pc(p.pi, 1)], ["inflación esperada", pc(p.pe, 1)]];
const asText = "La SRAS tiene pendiente positiva: con los salarios nominales fijos por un tiempo, los precios más altos hacen rentable producir más. La LRAS es vertical en el producto de pleno empleo: a largo plazo, el producto lo determinan los recursos y la tecnología.";
export const PLATES = {
  ms: { text: "La oferta monetaria, fijada por el banco central. Una compra de bonos en mercado abierto agrega reservas a los bancos y la oferta monetaria aumenta: MS se desplaza a la derecha.", facts: s => { const c = ch(s); return [["oferta monetaria", d(c.m)], ["tasa de interés", pc(c.i, 2)]]; } },
  md: { text: "Demanda de dinero: la cantidad de dinero que la gente quiere mantener. Una tasa de interés nominal más alta hace más costoso mantener dinero, así que se mantiene menos.", facts: () => [['at ' + d(CH.m0), pc(CH.i0)], ['at ' + d(CH.m1), pc(M.I1)]] },
  inv: { text: "Demanda de inversión: las empresas invierten en proyectos que rinden más que la tasa de interés. Una tasa más baja hace que más proyectos valgan la pena.", facts: s => { const c = ch(s); return [["tasa enfrentada", pc(c.ib, 2)], ['investment', d(c.inv)], ['change', d(c.inv - CH.inv0)]]; } },
  rate: { text: "La tasa de interés fijada en el mercado de dinero es la que enfrentan las empresas cuando piden prestado para invertir: lleva la política monetaria al gasto.", facts: s => [["tasa de interés", pc(ch(s).i, 2)]] },
  ad: { text: "Demanda agregada. Más inversión, multiplicada a través del consumo, desplaza la AD a la derecha en el cambio del gasto por el multiplicador.", facts: s => { const c = ch(s); return [['multiplier', `${M.MULT}`], ["desplazamiento total", d(M.AD_SHIFT)], ...eqFacts(c)]; } },
  as1: { text: asText, facts: () => [["producción de pleno empleo", d(EC.yf)]] },
  gapL: { text: "Una brecha recesiva: el producto está por debajo del pleno empleo. La política fiscal o monetaria expansiva desplaza la AD a la derecha.", facts: s => eqFacts(gp(s).left) },
  gapLS: { text: asText, facts: () => [["producción de pleno empleo", d(EC.yf)]] },
  gapR: { text: "Una brecha inflacionaria: el producto está por encima del pleno empleo y los precios suben. La política contractiva desplaza la AD a la izquierda.", facts: s => eqFacts(gp(s).right) },
  gapRS: { text: asText, facts: () => [["producción de pleno empleo", d(EC.yf)]] },
  philAD: { text: "La AD oscilando a la derecha y a la izquierda: lo que hacen la política expansiva y la contractiva en el corto plazo.", facts: s => eqFacts(pp(s)) },
  philAS: { text: asText, facts: () => [["producción de pleno empleo", d(EC.yf)]] },
  philSRPC: { text: "La curva de Phillips de corto plazo, para una tasa de inflación esperada dada. Los cambios en la AD mueven la economía a lo largo de ella.", facts: s => ppFacts(pp(s)) },
  philLRPC: { text: "La curva de Phillips de largo plazo: vertical en la tasa natural de desempleo, donde la economía está en el producto de pleno empleo.", facts: () => [["tasa natural", pc(EC.un)]] },
  expectAD: { text: "AD: a la derecha de A a B, de regreso de C a D.", facts: s => [['point', ex(s).at], ...eqFacts(ex(s))] },
  expectAS: { text: "La SRAS se desplaza a la izquierda cuando trabajadores y empresas llegan a esperar precios más altos (B → C), y de regreso a la derecha cuando las expectativas bajan (D → A). La línea gris es donde empezó.", facts: s => [['point', ex(s).at], ["nivel de precios", ex(s).p.toFixed(1)]] },
  expectSRPC: { text: "La SRPC se desplaza hacia arriba cuando sube la inflación esperada y hacia abajo cuando baja. Cruza la LRPC en la tasa de inflación esperada.", facts: s => [['point', ex(s).at], ...ppFacts(ex(s))] },
  expectLRPC: { text: "Vertical en la tasa natural: en el largo plazo, el desempleo regresa aquí sea cual sea la tasa de inflación.", facts: () => [["tasa natural", pc(EC.un)]] },
  mv: { text: "Dinero por velocidad: el total gastado en bienes finales en un año. Ancho M, altura V.", facts: s => { const q = qt(s); return [['M', d(q.m)], ['V', `${q.v}`], ["M × V", d(q.m * q.v)]]; } },
  pq: { text: "El nivel de precios por el producto real: el PIB nominal. Ancho Q, altura P. Su área siempre es igual a M × V.", facts: s => { const q = qt(s); return [['P', q.p.toFixed(3)], ['Q', d(q.q)], ["P × Q", d(q.p * q.q)]]; } },
  rates: { text: "La ecuación cuantitativa en tasas de crecimiento: %ΔM + %ΔV ≈ %ΔP + %ΔY.", facts: () => [["crecimiento del dinero", pc(M.RATES.m)], ['velocity', pc(M.RATES.v)], ["crecimiento real", pc(M.RATES.y)], ['inflation', pc(M.RATES.p)]] },
  flow: { text: "El balance presupuestario de cada año: un déficit (gasto mayor que ingresos) o, en algún año, un superávit. Es un flujo, medido por año.", facts: s => { const a = db(s); return a.k < D.def.length ? [['year', `${a.k + 1}`], [D.def[a.k] > 0 ? 'deficit' : 'surplus', d(Math.abs(D.def[a.k]))]] : [["déficits, todos los años", d(D.def.filter(v => v > 0).reduce((x, y) => x + y, 0))], ['surplus', d(-D.def[SUR])]]; } },
  stock: { text: "La deuda nacional: el saldo de bonos del gobierno en circulación, la suma de los déficits pasados menos los superávits.", facts: s => [["deuda actual", d(db(s).debt)], ["al inicio", d(D.d0)], ["después de 8 años", d(M.DEBT_END)]] },
  year: { text: "El endeudamiento de este año, que se suma a la deuda. Un superávit paga una parte.", facts: s => { const a = db(s); return a.k < D.def.length ? [['year', `${a.k + 1}`], ['balance', d(-D.def[a.k])]] : [['', "todos los años incluidos"]]; } },
  lf: { text: "Demanda de fondos prestables: los prestatarios privados, más el gobierno cuando tiene déficit. Su endeudamiento desplaza la demanda a la derecha.", facts: s => { const c = cr(s); return [["endeudamiento del gobierno", d(c.b)], ["tasa de interés real", pc(c.r, 2)], ["fondos prestados", d(c.q)]]; } },
  lfS: { text: "La oferta de fondos prestables: el ahorro. Se ahorra y se presta más a una tasa de interés real más alta.", facts: s => [['saving', d(cr(s).saving)]] },
  pinv: { text: "Demanda de inversión privada. A la tasa real más alta, las empresas piden menos prestado: la inversión se desplaza.", facts: s => { const c = cr(s); return [["inversión privada", d(c.inv)], ["desplazado (efecto expulsión)", d(LF0.inv - c.inv)]]; } },
  rrate: { text: "La tasa de interés real, la misma para todos los prestatarios del mercado.", facts: s => [["tasa real", pc(cr(s).r, 2)]] },
  paths: { text: "Producto potencial a 20 años, ilustrativo: gris sin el déficit, rojo con la inversión que este desplaza.", facts: s => { const c = cr(s); return [['growth', pc(M.growthOf(c.b), 2)], [`después de ${M.LF.years} años`, d(M.pathY(c.b, M.LF.years))], ["sin el déficit", d(Y20a)]]; } },
  ppc: { text: "La curva de posibilidades de producción: lo máximo que la economía puede producir de bienes de capital y bienes de consumo. El crecimiento la desplaza hacia afuera.", facts: s => [['capacity', `× ${gr(s).k.toFixed(2)}`]] },
  sources: { text: "Tres fuentes de crecimiento, sumadas una tras otra: capital físico, capital humano, tecnología.", facts: s => M.GR.steps.map((n, i) => [n, `+${(100 * M.GR.each * gr(s).st[i]).toFixed(0)}%`]) },
  lras: { text: "Oferta agregada de largo plazo, vertical en el producto potencial. El crecimiento la desplaza a la derecha.", facts: s => [["producto potencial", d(EC.yf * gr(s).k)]] },
  slow: { text: `Crecimiento de ${M.R70.g[0]}% al año: se duplica en unos ${M.rule70(M.R70.g[0]).toFixed(0)} años.`, facts: () => [['exactly', `${M.doubling(M.R70.g[0]).toFixed(1)} years`], [`after ${M.R70.years}`, `× ${((1 + M.R70.g[0] / 100) ** M.R70.years).toFixed(2)}`]] },
  mid: { text: `Crecimiento de ${M.R70.g[1]}% al año: se duplica en unos ${M.rule70(M.R70.g[1]).toFixed(0)} años.`, facts: () => [['exactly', `${M.doubling(M.R70.g[1]).toFixed(1)} years`], [`after ${M.R70.years}`, `× ${((1 + M.R70.g[1] / 100) ** M.R70.years).toFixed(2)}`]] },
  fast: { text: `Crecimiento de ${M.R70.g[2]}% al año: se duplica en unos ${M.rule70(M.R70.g[2]).toFixed(0)} años.`, facts: () => [['exactly', `${M.doubling(M.R70.g[2]).toFixed(1)} years`], [`after ${M.R70.years}`, `× ${((1 + M.R70.g[2] / 100) ** M.R70.years).toFixed(2)}`]] },
  cursor: { text: "Los años transcurridos: cada curva es el PIB real per cápita, como múltiplo de su valor inicial.", facts: s => { const t = M.r70At(M.uOf(s, 'rule70')); return [['year', t.toFixed(0)], ...M.R70.g.map(g => [`${g}%`, `× ${((1 + g / 100) ** t).toFixed(2)}`])]; } },
  polAD: { text: "La AD, que sube primero por el gasto en carreteras, escuelas e investigación.", facts: s => eqFacts(po(s)) },
  polAS: { text: "La LRAS y la SRAS, desplazadas a la derecha cuando el nuevo capital, las habilidades y la tecnología elevan la capacidad. Las líneas grises son donde empezaron.", facts: s => { const p = po(s); return [["producto potencial", d(p.yf)], ["PIB real", d(p.y)], ["nivel de precios", p.p.toFixed(1)]]; } },
};
