// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const g = x => +x.toFixed(2);                         // a number as short as it can be: 61.44, 24, 0.5
const usd = v => `${v < -1e-9 ? '−' : ''}$${g(Math.abs(v))}`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const W = M.WORK, C = M.COST, K = M.CASES, [PR, BE, LO, SH] = K;
const n0 = M.MK.n0 * 1000, n1 = M.MK.n1 * 1000, farms = n => n.toLocaleString('en-US');
// the bakery's table, the farm's cost tables, and the profit table at the high price
const workTable = tbl(["trabajadores <i>L</i>", ...W.map(r => r.L)], [["producto total", ...W.map(r => r.tp)], ["producto marginal", '–', ...W.slice(1).map(r => f(r.mp, 0))], ["producto promedio", '–', ...W.slice(1).map(r => g(r.ap))]]);
const totTable = tbl(["<i>Q</i> (cajas)", 'TFC', 'TVC', 'TC'], C.map(r => [r.q, r.fc, r.vc, r.tc]));
const avgTable = tbl(["<i>Q</i>", 'MC', 'AFC', 'AVC', 'ATC'], C.slice(1).map(r => [r.q, r.mc, g(r.afc), g(r.avc), g(r.atc)]));
const maxRows = C.slice(5).map(r => [r.q, M.MAXP * r.q, r.tc, M.MAXP * r.q - r.tc, M.MAXP, r.mc]);
const maxTable = tbl(["<i>Q</i>", 'TR', 'TC', 'profit', 'MR', 'MC'], maxRows);
const profTable = tbl(['price', `$${PR.P}`, `$${g(BE.P)}`, `$${LO.P}`], [['output', PR.q, BE.q, LO.q], ["ingreso total", PR.tr, BE.tr, LO.tr], ["costos explícitos", PR.explicit, BE.explicit, LO.explicit], ["costos implícitos", M.IMP, M.IMP, M.IMP],
  ["ganancia contable", f(PR.acct, 0), f(BE.acct, 0), f(LO.acct, 0)], ["ganancia económica", f(PR.profit, 0), f(BE.profit, 0), f(LO.profit, 0)]]);
const mcw = L => M.PF.wage / W[L].mp;                 // the bakery's marginal cost of a loaf, hiring worker L

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Producción, costos y el modelo de competencia perfecta", sub: "costos y la empresa competitiva",
    body: `
      <p class="lede">Una empresa convierte insumos en producción, los paga y elige cuánto producir. En un mercado perfectamente competitivo no elige su precio: lo fija el mercado.</p>
      <p>La figura muestra un mercado hipotético de fresas a la izquierda y una de sus ${farms(n0)} granjas idénticas a la derecha. La oferta y la demanda del mercado fijan el precio, ${usd(BE.P)} por caja; la línea azul discontinua lo lleva hasta la granja, que puede vender todas las cajas que quiera a ese precio y ni una a un precio mayor. La granja produce ${BE.q} cajas al día, donde el precio corta a su costo marginal (rojo).</p>
      <p>Entonces sube la demanda. El precio salta a ${usd(PR.P)}, la granja produce más y obtiene una ganancia económica (el rectángulo rojo). La ganancia atrae granjas nuevas, la oferta se desplaza a la derecha y el precio vuelve a ${usd(BE.P)}, el punto más bajo del costo total promedio de la granja. Cuando baja la demanda, las pérdidas sacan granjas hasta que el precio vuelve a regresar.</p>
      <p>Este capítulo construye esa imagen desde cero: qué aporta un trabajador más a la producción (3.1), cuánto cuesta producir a corto plazo (3.2) y a largo plazo (3.3), qué entienden los economistas por ganancia (3.4), cómo elige una empresa su producción (3.5), cuándo cierra o se va (3.6) y por qué un mercado perfectamente competitivo termina siendo eficiente (3.7). Todos los costos de estas páginas salen del programa de costos de una granja, así que los números coinciden de página a página. Esta es la Unidad 3 de AP Microeconomía, 22–25% de la sección de opción múltiple, la unidad más grande del examen.</p>`,
    cam: { target: [ST.side + 0.6, 0.2, 0], az: -4, el: 4, dist: 49 }, lit: 'frect', look: {}, scene: 'side',
    fig: "El mercado fija el precio; la granja lo toma",
  },
  {
    kicker: '3.1', title: "La función de producción", sub: "entran insumos, sale producción",
    body: `
      <p class="lede">Una <b>función de producción</b> dice cuánta producción obtiene una empresa con cada combinación de insumos.</p>
      <p>Los economistas dividen el tiempo según lo que una empresa puede cambiar:</p>
      <ul>
        <li>En el <b>corto plazo</b> al menos un insumo es <b>fijo</b>, normalmente el capital: el edificio, las máquinas. La empresa cambia la producción cambiando sus insumos <b>variables</b>, como el trabajo.</li>
        <li>En el <b>largo plazo</b> todos los insumos son variables: la empresa puede construir una planta mayor, o cerrar una. No hay insumo fijo.</li>
      </ul>
      <p>El corto plazo no es un número de meses. Un puesto de comida puede duplicar su cocina en una semana; una acería necesita años.</p>
      <p>Una panadería hipotética tiene una cocina y sus hornos (fijos) y contrata panaderos (variable). El <b>producto total</b> (TP) es su producción con cada número de trabajadores:</p>
      ${workTable}
      <p>La figura recorre el TP, contratando un trabajador a la vez (el escalón rojo es lo que aporta ese trabajador). La producción sube con fuerza al principio, luego más despacio, llega a su máximo de ${M.TPMAX.tp} hogazas con ${M.TPMAX.L} trabajadores y baja cuando el trabajador ${M.TPMAX.L + 1} satura la cocina.</p>`,
    cam: { target: [ST.prod + 0.2, -0.4, 0], az: -4, el: 4, dist: 35 }, lit: 'tp', look: {}, scene: 'prod',
    fig: "Producto total al contratar trabajadores",
  },
  {
    kicker: '3.1', title: "Producto marginal y promedio", sub: "rendimientos marginales decrecientes",
    body: `
      <p class="lede">El <b>producto marginal</b> (MP) es la producción adicional de una unidad más de un insumo: MP = ΔTP ÷ ΔL. El <b>producto promedio</b> (AP) es la producción por unidad de insumo: AP = TP ÷ L.</p>
      <p>El trabajador 1 de la panadería aporta ${W[1].mp} hogazas, el 2 aporta ${W[2].mp}, el 3 aporta ${W[3].mp}: el MP sube mientras los trabajadores se <b>especializan</b>, uno mezcla, otro da forma, otro atiende los hornos. El trabajador ${M.DMR} aporta solo ${W[M.DMR].mp}, luego ${W[M.DMR + 1].mp}, ${W[M.DMR + 2].mp} y ${f(W[M.DMR + 3].mp, 0)}.</p>
      <p>Esa caída son los <b>rendimientos marginales decrecientes</b>: al agregar una empresa más de un insumo manteniendo fijos los demás, cada unidad adicional termina aportando menos producción que la anterior. Los trabajadores comparten la misma cocina y los mismos hornos. Es una idea de corto plazo; a largo plazo la panadería podría construir una segunda cocina.</p>
      <p>En la gráfica inferior el MP (rojo) se traza a medio camino entre los números de trabajadores, pues el MP de cada trabajador es el cambio entre ellos. Tres cosas que se leen en ella:</p>
      <ul>
        <li>Mientras el MP es positivo, el TP sube; el TP es máximo donde el MP llega a cero; un MP negativo (el trabajador ${M.PF.n}, ${f(W[M.PF.n].mp, 0)}) hace bajar el TP.</li>
        <li>Cuando el MP está por encima del AP, lo jala hacia arriba; por debajo, hacia abajo. Así que el <b>MP corta al AP en el máximo del AP</b>: ${g(M.APMAX.ap)} hogazas por trabajador con ${M.APMAX.L} trabajadores.</li>
        <li>Los rendimientos marginales decrecientes empiezan donde el MP alcanza su máximo, no donde se vuelve negativo.</li>
      </ul>`,
    cam: { target: [ST.prod + 0.2, -0.6, 0], az: 3, el: 3, dist: 35 }, lit: 'mp', look: {}, scene: 'prod',
    fig: "El MP sube, luego decrece, y corta al AP en su máximo",
  },
  {
    kicker: '3.2', title: "Costo fijo, variable y total", sub: "cuánto cuesta producir a corto plazo",
    body: `
      <p class="lede">A corto plazo el <b>costo total</b> de una empresa es su <b>costo fijo</b> más su <b>costo variable</b>: TC = TFC + TVC.</p>
      <ul>
        <li>Los <b>costos fijos</b> no cambian con la producción: la renta de la tierra, el seguro, el préstamo de la bodega de empaque. Son los mismos con cualquier producción, <i>incluida la cero</i>: una granja que no cosecha nada igual los paga.</li>
        <li>Los <b>costos variables</b> aumentan con la producción: salarios de pizcadores, cajas, combustible. Producción cero, costo variable cero.</li>
      </ul>
      <p>De aquí en adelante, una granja hipotética de fresas. Sus costos diarios:</p>
      ${totTable}
      <p>El TFC es una línea plana en ${usd(M.C.fc)}. El TVC empieza en cero y sube, despacio al principio, luego más rápido. El TC es el TVC elevado en ${usd(M.C.fc)}: las dos curvas tienen la misma forma y la misma pendiente con cualquier producción, y la diferencia entre ellas siempre es el TFC. La barra de la figura apila las dos partes en la producción que la granja está haciendo.</p>
      <p>A largo plazo no hay costos fijos: todos los costos son variables (3.3).</p>`,
    cam: { target: [ST.costs + 0.4, 0.1, 0], az: -4, el: 4, dist: 49 }, lit: 'totals', look: {}, scene: 'costs',
    fig: "El TC es el TVC elevado en el TFC",
  },
  {
    kicker: '3.2', title: "Costo promedio y marginal", sub: "El MC corta al AVC y al ATC en sus puntos más bajos",
    body: `
      <p class="lede">El <b>costo marginal</b> es el costo adicional de una unidad más: MC = ΔTC ÷ ΔQ. Los <b>costos promedio</b> son costos por unidad: AFC = TFC ÷ Q, AVC = TVC ÷ Q, ATC = TC ÷ Q = AFC + AVC.</p>
      ${avgTable}
      <p>Como el TFC nunca cambia, el MC también es ΔTVC ÷ ΔQ: al pasar de ${C[7].q} a ${C[8].q} cajas, el TC sube ${C[7].tc} → ${C[8].tc} y el TVC ${C[7].vc} → ${C[8].vc}, ambos en ${C[8].mc}.</p>
      <ul>
        <li>El <b>AFC</b> baja con cualquier producción: los mismos ${usd(M.C.fc)} repartidos entre más cajas.</li>
        <li>El <b>MC</b> baja y luego sube: su punto más bajo está en ${M.MCMIN.q} cajas (${usd(M.MCMIN.c)} en la curva). Los puntos rojos son el MC de la tabla, trazado a medio camino entre las producciones.</li>
        <li>El <b>AVC</b> y el <b>ATC</b> tienen forma de U. La diferencia entre ellos es el AFC, así que se reduce al crecer la producción.</li>
      </ul>
      <p>El marginal jala al promedio. Mientras el MC está por debajo de un promedio, lo arrastra hacia abajo; una vez que está por encima, lo jala hacia arriba. Así que el <b>MC corta al AVC y al ATC en sus mínimos</b>: el del AVC en ${M.SHUT.q} cajas, ${usd(M.SHUT.c)}; el del ATC en ${M.BE.q} cajas, ${usd(M.BE.c)}. Dibújalo así en el examen: el MC subiendo a través del fondo de cada U, con el fondo del AVC a la izquierda y por debajo del del ATC.</p>`,
    cam: { target: [ST.costs + 0.4, 0.1, 0], az: 3, el: 3, dist: 49 }, lit: 'mc', look: {}, scene: 'costs',
    fig: "El MC pasa por los fondos del AVC y del ATC",
  },
  {
    kicker: '3.2', title: "Por qué sube el costo marginal", sub: "y qué desplaza las curvas de costos",
    body: `
      <p class="lede">El costo marginal es la imagen en espejo del producto marginal. Los rendimientos marginales decrecientes hacen que la curva de MC tenga pendiente positiva.</p>
      <p>De vuelta en la panadería, cada trabajador cuesta ${usd(M.PF.wage)} al día. El costo adicional de una hogaza es el salario dividido entre las hogazas que aporta ese trabajador, MC = <i>w</i> ÷ MP:</p>
      <ul>
        <li>contratar al trabajador 3 (MP ${W[3].mp}): ${M.PF.wage} ÷ ${W[3].mp} = ${usd(mcw(3))} por hogaza;</li>
        <li>el trabajador 5 (MP ${W[5].mp}): ${M.PF.wage} ÷ ${W[5].mp} = ${usd(mcw(5))};</li>
        <li>el trabajador 6 (MP ${W[6].mp}): ${M.PF.wage} ÷ ${W[6].mp} = ${usd(mcw(6))}.</li>
      </ul>
      <p>Cuando el MP sube, el MC baja: esa es la parte descendente del MC, por la <b>especialización y la división del trabajo</b>, con trabajadores que hacen cada uno bien una tarea. Cuando el MP decrece, el MC sube.</p>
      <p>Las curvas de costos se desplazan cuando cambia el costo de un insumo o su productividad. La figura corre tres casos contra las curvas de la granja (gris):</p>
      <ul>
        <li><b>Un insumo variable cuesta más</b> (salarios arriba ${f(100 * (M.SHIFTS.cases[0].k - 1), 0)}%): el MC, el AVC y el ATC se desplazan hacia arriba. El AFC no se mueve.</li>
        <li><b>Sube un costo fijo</b> (renta arriba ${usd(M.SHIFTS.cases[1].df)} al día): solo el AFC y el ATC se desplazan hacia arriba. El MC y el AVC no se mueven, pues cuentan solo el costo variable.</li>
        <li><b>Sube la productividad</b> (mejor tecnología, trabajadores más capacitados): cada caja requiere menos insumo, así que el MC, el AVC y el ATC se desplazan hacia abajo.</li>
      </ul>
      <p>El segundo caso es un favorito de AP: un impuesto de suma fija o una cuota de licencia es un costo fijo, así que deja el MC sin cambio, y con él la producción que maximiza la ganancia (3.5).</p>`,
    cam: { target: [ST.shift + 0.4, 0.1, 0], az: -3, el: 3, dist: 28 }, lit: 'shifted', look: {}, scene: 'shift',
    fig: "Salarios, renta, tecnología",
  },
  {
    kicker: '3.3', title: "Costos de largo plazo", sub: "economías de escala y escala mínima eficiente",
    body: `
      <p class="lede">A largo plazo una empresa puede cambiar todos los insumos, así que todos los costos son variables. Elige el tamaño de su planta.</p>
      <p>Cada tamaño de planta tiene su propia curva de ATC de corto plazo (gris). La curva de <b>costo total promedio de largo plazo</b> (LRATC, rojo) es el menor costo por unidad con cada producción cuando la empresa puede elegir cualquier tamaño: pasa por debajo de todas, tocando cada una.</p>
      <p>Su forma viene de los <b>rendimientos a escala</b>, lo que pasa con la producción cuando todos los insumos crecen en la misma proporción:</p>
      <ul>
        <li><b>Rendimientos crecientes a escala</b>: duplica todos los insumos, la producción más que se duplica. El costo por unidad baja: <b>economías de escala</b>. Las empresas más grandes pueden especializar trabajadores y gerentes, usar máquinas más grandes y eficientes y comprar insumos al mayoreo.</li>
        <li><b>Rendimientos constantes a escala</b>: la producción se duplica; el LRATC es plano.</li>
        <li><b>Rendimientos decrecientes a escala</b>: la producción menos que se duplica. El costo por unidad sube: <b>deseconomías de escala</b>. Una empresa muy grande es difícil de coordinar; los gerentes pierden la pista de lo que pasa debajo de ellos.</li>
      </ul>
      <p>La menor producción con la que el LRATC llega a su punto más bajo es la <b>escala mínima eficiente</b> (MES): aquí ${M.LR.mes} cajas al día, a ${usd(M.LR.min)} la caja. La planta propia de la granja (azul, de su programa de costos) toca el LRATC justo ahí.</p>
      <p>La MES ayuda a fijar cuántas empresas caben en un mercado. Los compradores quieren ${M.E0.Q.toFixed(0)} mil cajas al día a ${usd(M.LR.min)}, suficiente para ${farms(n0)} granjas a escala mínima eficiente: muchas empresas pequeñas, como necesita la competencia perfecta. Donde la MES es grande comparada con la demanda de todo el mercado, como en la fabricación de aviones, solo unas pocas empresas pueden producir a bajo costo, y el mercado se concentra (Capítulo 4).</p>`,
    cam: { target: [ST.long + 0.2, 0, 0], az: -3, el: 3, dist: 28 }, lit: 'lratc', look: {}, scene: 'long',
    fig: "LRATC bajo cada tamaño de planta",
  },
  {
    kicker: '3.4', title: "Tipos de ganancia", sub: "contable, económica y normal",
    body: `
      <p class="lede">La ganancia es el ingreso menos el costo, pero ¿cuáles costos? Los contadores restan los <b>costos explícitos</b>, el dinero que se paga. Los economistas también restan los <b>costos implícitos</b>: el costo de oportunidad de los recursos que el dueño ya tiene.</p>
      <ul>
        <li><b>Ganancia contable</b> = ingreso total − costos explícitos.</li>
        <li><b>Ganancia económica</b> = ingreso total − costos explícitos − costos implícitos = ganancia contable − costos implícitos.</li>
      </ul>
      <p>La dueña de la granja la trabaja ella misma, renunciando a un empleo de ${usd(M.IMPLICIT.wage)} al día en otro lugar, y tiene en ella ahorros que ganarían ${usd(M.IMPLICIT.interest)} al día en intereses. Sus costos implícitos, ${usd(M.IMP)} al día, son parte del costo fijo de la granja. Con tres precios:</p>
      ${profTable}
      <p>Con ${usd(BE.P)} la ganancia contable de la granja, ${usd(BE.acct)}, paga exactamente sus costos implícitos: la ganancia económica es cero. Esa es la <b>ganancia normal</b>, el rendimiento que justo mantiene a la dueña en este negocio y no en el siguiente mejor. Una empresa con ganancia económica cero le va tan bien como le iría en cualquier otro lugar.</p>
      <p>Las empresas responden a la ganancia <b>económica</b>, no a la contable. Con ${usd(LO.P)} la granja muestra una pérdida contable de ${usd(-LO.acct)}, pero su pérdida económica, ${usd(-LO.profit)}, es lo que le dice a la dueña que le iría mejor en otro lado. Un negocio puede mostrar una ganancia contable y aun así perder dinero en sentido económico; sus dueños lo dejarán a largo plazo (3.6).</p>`,
    cam: { target: [ST.profit, 0.5, 0], az: -3, el: 3, dist: 27 }, lit: 'econ', look: {}, scene: 'profit',
    fig: "Ingreso, costos y dos tipos de ganancia",
  },
  {
    kicker: '3.5', title: "Maximización de la ganancia", sub: "produce donde MR = MC",
    body: `
      <p class="lede">Una empresa obtiene la mayor ganancia con la producción donde el <b>ingreso marginal es igual al costo marginal</b>: MR = MC.</p>
      <p>El <b>ingreso marginal</b> es el ingreso adicional de una unidad más, ΔTR ÷ ΔQ. Una granja en un mercado competitivo vende cada caja al precio de mercado, así que su MR es el precio, aquí ${usd(M.MAXP)}.</p>
      <p>Piensa en una caja a la vez. Si la siguiente caja suma más al ingreso que al costo (MR &gt; MC), producirla aumenta la ganancia: prodúcela. Si suma más al costo (MR &lt; MC), reduce la ganancia: no la produzcas. Así que expande hasta MR = MC.</p>
      ${maxTable}
      <p>La caja ${C[9].q} cuesta ${usd(C[9].mc)} y trae ${usd(M.MAXP)}: prodúcela. La caja ${C[10].q} cuesta ${usd(C[10].mc)}: la ganancia baja de ${usd(maxRows[4][3])} a ${usd(maxRows[5][3])}. Con una tabla, produce la última unidad para la que MR ≥ MC.</p>
      <p>La gráfica izquierda muestra la misma respuesta en totales: la ganancia es la diferencia entre TR y TC (rojo), máxima en ${PR.q} cajas, donde las dos curvas son paralelas: la pendiente del TR es el MR, la pendiente del TC es el MC.</p>
      <p>MR = MC encuentra la <i>mejor</i> producción; no promete una ganancia. La mejor puede ser una pérdida, si el precio es bajo (3.6). Y MR = MC se cumple donde el MC sube: donde el MC baja al cruzar el MR, una unidad más todavía suma ganancia.</p>`,
    cam: { target: [ST.max + 0.5, 0, 0], az: -3, el: 3, dist: 48 }, lit: 'mprobe', look: {}, scene: 'max',
    fig: "La mayor diferencia está donde MR = MC",
  },
  {
    kicker: '3.6', title: "Producir o cerrar", sub: "la decisión de corto plazo",
    body: `
      <p class="lede">A corto plazo una empresa sigue produciendo mientras el precio cubra su costo variable promedio. Si el precio baja del AVC mínimo, cierra.</p>
      <p>Una empresa que <b>cierra</b> no produce nada pero aun así paga sus costos fijos: su pérdida es el TFC. Así que la pregunta es si producir pierde menos que eso. Lo hace siempre que el ingreso cubre el costo variable (TR ≥ TVC, o P ≥ AVC): cada dólar por encima del AVC va a pagar el costo fijo.</p>
      <ul>
        <li><b>P &gt; ATC</b> (${usd(PR.P)}): ganancia económica. Produce ${PR.q} cajas.</li>
        <li><b>P = ATC mín.</b> (${usd(BE.P)}): el <b>punto de equilibrio</b>, ${BE.q} cajas. Ganancia normal, ganancia económica cero.</li>
        <li><b>AVC mín. ≤ P &lt; ATC</b> (${usd(LO.P)}): una pérdida, pero se sigue produciendo. Con ${LO.q} cajas el ingreso es ${usd(LO.tr)} contra un costo variable de ${usd(C[LO.q].vc)}, lo que deja ${usd(LO.tr - C[LO.q].vc)} para el costo fijo de ${usd(M.C.fc)}. La pérdida, ${usd(-LO.profit)}, es mejor que la ${usd(M.C.fc)} del cierre.</li>
        <li><b>P &lt; AVC mín.</b> (${usd(SH.P)}): <b>cierre</b>. Ninguna producción cubre el costo variable; cada caja profundiza la pérdida. Pierde los ${usd(M.C.fc)} y no más.</li>
      </ul>
      <p>El <b>punto de cierre</b> es el mínimo del AVC, (${M.SHUT.q} cajas, ${usd(M.SHUT.c)}). Así que la <b>curva de oferta de corto plazo</b> de la empresa es su curva de MC por encima del AVC mínimo: con cada precio ofrece donde P = MC, y nada por debajo de ${usd(M.SHUT.c)}. Sumar el MC de todas las granjas da la curva de oferta del mercado.</p>`,
    cam: { target: [ST.firm + 0.6, 0.1, 0], az: -3, el: 3, dist: 28 }, lit: 'kpoints', look: {}, scene: 'firm',
    fig: "Ganancia, equilibrio, pérdida, cierre",
  },
  {
    kicker: '3.6', title: "Entrar o salir", sub: "la decisión de largo plazo",
    body: `
      <p class="lede">A largo plazo, sin barreras de entrada ni de salida, las empresas entran a un mercado donde hay ganancia económica y salen de uno donde esperan pérdidas económicas.</p>
      <p>Observa el ciclo de la figura, con todas las granjas iguales a la nuestra:</p>
      <ol>
        <li>El mercado empieza en equilibrio de largo plazo: ${farms(n0)} granjas, precio ${usd(M.E0.P)}, ${M.E0.Q.toFixed(0)} mil cajas al día. Cada granja está en equilibrio.</li>
        <li>La demanda sube ${M.MK.s} mil cajas con cada precio. A corto plazo el número de granjas es fijo, así que el precio sube a ${usd(M.ESR.P)} y cada granja produce ${PR.q} cajas con una ganancia económica de ${usd(PR.profit)} al día.</li>
        <li>Esa ganancia es una señal: los recursos ganan más aquí que en otras partes. <b>Entran</b> granjas nuevas, la oferta del mercado se desplaza a la derecha y el precio baja, hasta volver a ${usd(M.ELR.P)}, el mínimo del ATC, y la ganancia desaparece. Ahora ${farms(n1)} granjas producen ${M.ELR.Q.toFixed(0)} mil cajas.</li>
        <li>La demanda vuelve a bajar. Con la industria mayor, el precio cae a ${usd(M.ELO.P)}: cada granja pierde ${usd(-LO.profit)} al día, pero cubre el AVC, así que sigue produciendo por ahora.</li>
        <li>A largo plazo, las pérdidas empujan a las granjas a <b>salir</b>. La oferta se desplaza a la izquierda hasta que el precio vuelve a ser ${usd(M.E0.P)}.</li>
      </ol>
      <p>La entrada y la salida mueven la <b>curva de oferta del mercado</b>; cada empresa solo se desliza a lo largo de su propio MC. Se detienen solo cuando la ganancia económica es cero, así que una empresa competitiva gana solo ganancia normal a largo plazo.</p>`,
    cam: { target: [ST.side + 0.6, 0.2, 0], az: 3, el: 5, dist: 49 }, lit: 'msup', look: {}, scene: 'side',
    fig: "La ganancia atrae entrada; las pérdidas provocan salida",
  },
  {
    kicker: '3.7', title: "Competencia perfecta", sub: "tomadoras de precios: P = MR = AR = D",
    body: `
      <p class="lede">Un mercado <b>perfectamente competitivo</b> tiene muchas empresas pequeñas que venden un producto idéntico, sin barreras de entrada ni de salida. Ninguna empresa tiene poder de mercado.</p>
      <ul>
        <li><b>Muchos vendedores</b>, cada uno demasiado pequeño para cambiar el precio de mercado; y muchos compradores.</li>
        <li>Un <b>producto idéntico (estandarizado)</b>: las fresas de una granja son tan buenas como las de otra.</li>
        <li><b>Libre entrada y salida</b>, y compradores y vendedores que conocen el precio.</li>
      </ul>
      <p>Así que cada empresa es <b>tomadora de precios</b>. Puede vender todo lo que quiera al precio de mercado, y nada por encima: los compradores se irían a la granja de al lado. Su curva de demanda es <b>perfectamente elástica</b>, una línea horizontal en el precio de mercado.</p>
      <p>Cada caja se vende al mismo precio, así que cada una suma ese precio al ingreso (MR = P) y el ingreso por caja también es ese precio (AR = TR ÷ Q = P). Para una empresa competitiva, <b>P = MR = AR = D</b>: una sola línea.</p>
      <p>El examen AP lo pide como <b>gráficas lado a lado</b>, como en la figura. El mercado (izquierda) tiene una demanda descendente y una oferta ascendente; su cruce fija el precio. Lleva ese precio a la empresa (derecha) como la línea horizontal MR = D, y luego marca la producción donde corta al MC. Rotula la cantidad del mercado <i>Q</i><sub>M</sub> y la de la empresa <i>Q</i><sub>F</sub>: las ${BE.q} cajas de la granja son una parte minúscula de las ${M.E0.Q.toFixed(0)} mil del mercado.</p>
      <p>Los precios transmiten información: el precio de mercado le dice a cada granja a cuánto valoran los compradores una caja más, y la granja produce hasta que su costo marginal lo alcanza. Ninguna granja necesita saber nada más.</p>`,
    cam: { target: [ST.side + 0.6, 0.2, 0], az: -2, el: 3, dist: 49 }, lit: 'fprice', look: {}, scene: 'side',
    fig: "Lado a lado: mercado y empresa",
  },
  {
    kicker: '3.7', title: "Ganancia y pérdida en la gráfica", sub: "un rectángulo: (P − ATC) × Q",
    body: `
      <p class="lede">En la gráfica de la empresa, la ganancia o pérdida económica es un rectángulo: su altura es la diferencia entre el precio y el ATC en la producción elegida, su ancho la producción.</p>
      <p>Ganancia = TR − TC = (P × Q) − (ATC × Q) = <b>(P − ATC) × Q</b>. Para sombrearlo: halla Q donde MR = MC; sube hasta el ATC en ese Q; el rectángulo va entre la línea de precio y ese ATC, desde cero hasta Q.</p>
      <ul>
        <li>Con ${usd(PR.P)}: ${PR.q} cajas, ATC ${usd(PR.atc)}. Ganancia (${usd(PR.P)} − ${usd(PR.atc)}) × ${PR.q} = ${usd(PR.profit)}, igual que TR − TC = ${PR.tr} − ${PR.tc}. El rectángulo queda por encima del ATC, por debajo del precio.</li>
        <li>Con ${usd(BE.P)}: ${BE.q} cajas, ATC ${usd(BE.atc)}. Sin rectángulo: ganancia económica cero.</li>
        <li>Con ${usd(LO.P)}: ${LO.q} cajas, ATC ${usd(LO.atc)}. Pérdida (${usd(LO.atc)} − ${usd(LO.P)}) × ${LO.q} = ${usd(-LO.profit)}. El rectángulo queda por debajo del ATC, por encima del precio.</li>
      </ul>
      <p>Los errores comunes: usar la producción donde P = ATC o donde el ATC es más bajo (la empresa produce donde MR = MC); medir la altura hasta el AVC en lugar del ATC; o leer el ATC en la producción equivocada.</p>
      <p>Con una pérdida, la granja aun así produce cuando P ≥ AVC. Con ${usd(LO.P)}, el AVC con ${LO.q} cajas es ${usd(LO.avc)}, por debajo del precio, así que producir pierde ${usd(-LO.profit)} donde cerrar perdería ${usd(M.C.fc)}.</p>`,
    cam: { target: [ST.firm + 0.6, 0.1, 0], az: 3, el: 3, dist: 28 }, lit: 'krect', look: {}, scene: 'firm',
    fig: "El rectángulo de ganancia o pérdida",
  },
  {
    kicker: '3.7', title: "Equilibrio de largo plazo y eficiencia", sub: "P = MC = ATC mín.",
    body: `
      <p class="lede">En el equilibrio de largo plazo, un mercado perfectamente competitivo es <b>eficiente en la asignación</b> y <b>eficiente en la producción</b>, y cada empresa gana ganancia económica cero.</p>
      <ul>
        <li><b>Eficiencia en la asignación</b>: el mercado produce la cantidad que la sociedad más valora, donde el beneficio marginal de la última unidad es igual a su costo marginal. La demanda mide el beneficio marginal de los compradores; la oferta, el costo marginal de las empresas. En el equilibrio el precio es igual a ambos: <b>P = MB = MC</b>, aquí ${usd(M.E0.P)} con ${M.E0.Q.toFixed(0)} mil cajas. Lejos de él, la barra roja es la diferencia: más allá del equilibrio una caja cuesta más de lo que vale para los compradores; antes de él, una caja que vale más de lo que cuesta no se produce.</li>
        <li><b>Eficiencia en la producción</b>: bienes producidos al menor costo posible, en el mínimo del ATC. A largo plazo la entrada y la salida fuerzan el precio al ATC mínimo, y cada empresa produce ahí: <b>P = ATC mín.</b>, ${BE.q} cajas a ${usd(BE.atc)}. Con cualquier otra producción (la barra roja en la granja) cada caja costaría más.</li>
        <li><b>Ganancia económica cero</b>: P = ATC. Solo ganancia normal.</li>
      </ul>
      <p>Las tres se cumplen juntas en un punto: <b>P = MR = MC = ATC mín.</b> La eficiencia en la asignación también se cumple en el equilibrio de corto plazo, pues cada empresa ya produce donde P = MC; la eficiencia en la producción espera al largo plazo, cuando la entrada y la salida llevan el precio al ATC mínimo.</p>`,
    cam: { target: [ST.eff + 0.6, 0.2, 0], az: -3, el: 3, dist: 49 }, lit: 'elost', look: {}, scene: 'eff',
    fig: "P = MB = MC = ATC mín.",
  },
  {
    kicker: '3.7', title: "Costo constante, creciente y decreciente", sub: "la curva de oferta de largo plazo",
    body: `
      <p class="lede">Dónde se estabiliza el precio tras la entrada depende de si el crecimiento de la industria cambia los costos de sus empresas. La <b>curva de oferta de largo plazo</b> (LRS) une los equilibrios de largo plazo.</p>
      <p>En la figura la demanda sube de D<sub>0</sub> a D<sub>1</sub>. El precio primero salta a lo largo de la oferta de corto plazo hasta ${usd(M.ESR.P)}; luego entran empresas. Dónde termina depende de la industria:</p>
      <ul>
        <li><b>Industria de costo constante</b>: la entrada no cambia los precios de los insumos, así que el ATC de cada empresa no se mueve y el precio vuelve a ${usd(M.LRS.P[0])}. La LRS es <b>horizontal</b>; la producción sube a ${M.LRS_Q[0].toFixed(0)} mil cajas.</li>
        <li><b>Industria de costo creciente</b>: las empresas nuevas encarecen insumos escasos (tierras de cultivo, pizcadores), desplazando hacia arriba las curvas de costos de todas las empresas. El nuevo precio de largo plazo es mayor, ${usd(M.LRS.P[1])}. La LRS tiene <b>pendiente positiva</b>; producción ${M.LRS_Q[1].toFixed(0)} mil.</li>
        <li><b>Industria de costo decreciente</b>: una industria mayor reduce los costos de sus empresas, por ejemplo cuando los proveedores de insumos especializados crecen y se abaratan. El nuevo precio es menor, ${usd(M.LRS.P[2])}. La LRS tiene <b>pendiente negativa</b>; producción ${M.LRS_Q[2].toFixed(0)} mil.</li>
      </ul>
      <p>En cada caso las empresas terminan en el mínimo de su (nuevo) ATC con ganancia económica cero: el precio de largo plazo lo fija el punto de sus costos de largo plazo en el que opera la industria. Casi todo este capítulo supuso costo constante; muchas industrias que usan un insumo escaso son de costo creciente.</p>`,
    cam: { target: [ST.lrs + 0.4, 0.1, 0], az: -3, el: 3, dist: 28 }, lit: 'lrs', look: {}, scene: 'lrs',
    fig: "Horizontal, creciente, decreciente",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const side = s => M.sideAt(M.clk(s, 'side'));
const firmP = s => M.firmP(M.clk(s, 'firm'));
const out = (P) => { const q = M.qStar(P); return [['price', usd(P)], ['output', `${f(q, 1)} crates`], ['profit', usd(M.profitAt(P, q))]]; };
const firmPlates = (K, P) => ({
  [`${K}cost`]: { text: `Las curvas de costos de la granja, a partir de su programa de costos. El MC (rojo) corta al AVC en su mínimo (${M.SHUT.q} cajas, ${usd(M.SHUT.c)}) y al ATC en su mínimo (${M.BE.q} cajas, ${usd(M.BE.c)}).`, facts: () => [["AVC mín.", usd(M.SHUT.c)], ["ATC mín.", usd(M.BE.c)], ["costo fijo", usd(M.C.fc)]] },
  [`${K}price`]: { text: "El precio que la granja toma del mercado: su demanda, ingreso marginal e ingreso promedio, una sola línea horizontal. Produce donde la línea corta al MC.", facts: s => out(P(s)) },
  [`${K}rect`]: { text: "Ganancia o pérdida económica: (P − ATC) × Q en la producción donde P = MC. Por encima del ATC es una ganancia; por debajo, una pérdida.", facts: s => { const p = P(s), q = M.qStar(p); return [["P − ATC", q ? usd(p - M.atc(q)) : '–'], ["× Q", f(q, 1)], ["= ganancia", usd(M.profitAt(p, q))]]; } },
});
export const PLATES = {
  ...firmPlates('f', s => side(s).P), ...firmPlates('k', firmP), ...firmPlates('g', () => M.BE.c),
  mdem: { text: `Demanda de mercado de fresas: Qd = ${M.MK.A} − P, en miles de cajas al día, que se desplaza cuando cambian los gustos, los ingresos u otros determinantes.`, facts: s => [["desplazada en", `${f(side(s).s, 0)} mil cajas`]] },
  msup: { text: "Oferta de mercado de corto plazo: el MC de cada granja por encima del AVC mínimo, por el número de granjas. La entrada la desplaza a la derecha; la salida, a la izquierda.", facts: s => { const a = side(s); return [['farms', farms(Math.round(a.n * 1000))], ["cada una produce", `${f(a.q, 1)} crates`]]; } },
  meq: { text: "El equilibrio de mercado: el precio que toma cada granja.", facts: s => { const a = side(s); return [['price', usd(a.P)], ['quantity', `${f(a.Q, 0)} mil cajas`], ['now', a.phase]]; } },
  edem: { text: "Demanda de mercado: lo que los compradores pagarán por una caja más, su beneficio marginal.", facts: () => [["en el equilibrio", usd(M.E0.P)]] },
  esup: { text: `Oferta de mercado: los costos marginales de las ${farms(n0)} granjas sumados.`, facts: () => [["en el equilibrio", usd(M.E0.P)]] },
  eeq: { text: "Equilibrio de largo plazo: P = MB = MC, la cantidad eficiente en la asignación.", facts: () => [['price', usd(M.E0.P)], ['quantity', `${M.E0.Q.toFixed(0)} mil cajas`]] },
  elost: { text: "Una sonda lejos del equilibrio. En el mercado, la diferencia entre el beneficio marginal y el costo marginal; en la granja, cuánto está el ATC por encima de su mínimo.", facts: s => { const u = M.effU(M.clk(s, 'eff')), Q = M.E0.Q + M.EFF.dQ * u, q = M.BE.q + M.EFF.dq * u; return [["Q del mercado", f(Q, 0)], ["MB − MC", usd((M.MK.A - Q) - M.pS(Q, M.MK.n0))], ["Q de la granja", f(q, 1)], ['ATC', usd(M.atc(q))]]; } },
  tp: { text: "Producto total: la producción de la panadería con cada número de trabajadores, con su cocina fija.", facts: () => W.slice(1).map(r => [`${r.L} worker${r.L > 1 ? 's' : ''}`, `${r.tp} loaves`]) },
  mp: { text: "Producto marginal: las hogazas adicionales de un trabajador más. Sube, luego decrece y se vuelve negativo.", facts: () => W.slice(1).map(r => [`worker ${r.L}`, f(r.mp, 0)]) },
  ap: { text: "Producto promedio: hogazas por trabajador. El MP lo corta en su máximo.", facts: () => [["AP máximo", `${g(M.APMAX.ap)} con ${M.APMAX.L} trabajadores`]] },
  workers: { text: "El insumo variable: panaderos, contratados de uno en uno en una cocina de tamaño fijo.", facts: s => [['workers', f(M.prodL(M.clk(s, 'prod')), 1)], ['wage', `${usd(M.PF.wage)} al día`]] },
  totals: { text: `Costo fijo, variable y total. El TC y el TVC tienen la misma forma, separados por ${usd(M.C.fc)}.`, facts: () => [['TFC', usd(M.C.fc)], ["TVC con 8", usd(C[8].vc)], ["TC con 8", usd(C[8].tc)]] },
  stack: { text: "Costo total en la producción actual: costo variable (azul) bajo el costo fijo (gris).", facts: s => { const q = M.costQ(M.clk(s, 'costs')); return [['Q', f(q, 1)], ['TVC', usd(M.vc(q))], ['TFC', usd(M.C.fc)], ['TC', usd(M.tc(q))]]; } },
  mc: { text: "Costo marginal: la pendiente del TC (y del TVC). Puntos rojos: el MC de la tabla, a medio camino entre producciones.", facts: () => [["MC mínimo", `${usd(M.MCMIN.c)} con ${M.MCMIN.q} cajas`], ["corta al AVC", `${M.SHUT.q} crates`], ["corta al ATC", `${M.BE.q} crates`]] },
  avgs: { text: "ATC (tinta), AVC (azul) y AFC (gris). La diferencia entre el ATC y el AVC es el AFC.", facts: s => { const q = Math.max(M.costQ(M.clk(s, 'costs')), 1); return [['Q', f(q, 1)], ['ATC', usd(M.atc(q))], ['AVC', usd(M.avc(q))], ['AFC', usd(M.afc(q))]]; } },
  mins: { text: "El MC corta al AVC y al ATC en sus puntos más bajos.", facts: () => [["AVC mín.", `${usd(M.SHUT.c)} at ${M.SHUT.q}`], ["ATC mín.", `${usd(M.BE.c)} at ${M.BE.q}`]] },
  probe: { text: "Todos los costos por unidad en la producción actual.", facts: s => { const q = M.costQ(M.clk(s, 'costs')); return [['Q', f(q, 1)], ['MC', usd(M.mc(q))]]; } },
  ghost: { text: "Las curvas de costos de la granja antes de cualquier cambio.", facts: () => [["AVC mín.", usd(M.SHUT.c)], ["ATC mín.", usd(M.BE.c)]] },
  shifted: { text: "Las curvas de costos después del cambio. El precio de un insumo variable mueve el MC, el AVC y el ATC; un costo fijo mueve solo el AFC y el ATC.", facts: s => { const a = M.shiftAt(M.clk(s, 'shift')); return [['now', M.SHIFTS.cases[a.i].name], ["MC con 8 cajas", usd(M.mc(8, a.k))], ["ATC con 8 cajas", usd(M.atc(8, a.k, a.df))]]; } },
  lratc: { text: "Costo total promedio de largo plazo: el menor costo por caja con cada producción cuando todos los insumos pueden cambiar.", facts: () => [['lowest', usd(M.LR.min)], ['from', `${M.LR.mes} cajas (MES)`], ['to', `${M.LR.flat} crates`]] },
  plants: { text: "Las curvas de ATC de corto plazo de otros tamaños de planta. El LRATC toca cada una desde abajo.", facts: () => [["plantas dibujadas", M.LR.plants.join(', ')]] },
  farmplant: { text: "El ATC de corto plazo de esta granja, a partir de su programa de costos: su fondo toca el LRATC en la escala mínima eficiente.", facts: () => [["ATC mín.", `${usd(M.BE.c)} con ${M.BE.q} cajas`]] },
  mes: { text: "Escala mínima eficiente: la menor producción con el menor costo promedio de largo plazo.", facts: () => [['MES', `${M.LR.mes} cajas al día`], ['cost', usd(M.LR.min)]] },
  lrwalk: { text: "Una empresa que se mueve a lo largo del LRATC: economías de escala, luego rendimientos constantes, luego deseconomías.", facts: s => { const q = M.lrQ(M.clk(s, 'long')); return [['output', f(q, 1)], ['LRATC', usd(M.lratc(q))], ['', M.scaleOf(q)]]; } },
  revenue: { text: "Ingreso total: precio × cantidad.", facts: () => K.slice(0, 3).map(c => [`at ${usd(c.P)}`, usd(c.tr)]) },
  costbars: { text: "Costos económicos: costos explícitos pagados, más costos implícitos (el salario y el interés a los que renuncia la dueña).", facts: () => [['implicit', usd(M.IMP)], ["explícitos a $87", usd(PR.explicit)]] },
  acct: { text: "Ganancia contable: ingreso menos solo los costos explícitos.", facts: () => K.slice(0, 3).map(c => [`at ${usd(c.P)}`, usd(c.acct)]) },
  econ: { text: "Ganancia económica: ingreso menos los costos explícitos e implícitos. Cero es la ganancia normal.", facts: () => K.slice(0, 3).map(c => [`at ${usd(c.P)}`, usd(c.profit)]) },
  trtc: { text: `Ingreso total (una recta, pendiente ${usd(M.MAXP)}) y costo total.`, facts: () => [["TR con 9", usd(PR.tr)], ["TC con 9", usd(PR.tc)]] },
  gap: { text: "Ganancia: la diferencia vertical entre el TR y el TC, mayor donde sus pendientes, MR y MC, son iguales.", facts: s => { const q = M.maxQ(M.clk(s, 'max')); return [['Q', f(q, 1)], ['profit', usd(M.profitAt(M.MAXP, q))]]; } },
  mrmc: { text: "Ingreso marginal (el precio) y costo marginal. Produce donde se cortan, sobre el MC creciente.", facts: () => [['MR', usd(M.MAXP)], ["MC = MR en", `${PR.q} crates`]] },
  mprobe: { text: "Una caja más: vale la pena producirla mientras MR ≥ MC.", facts: s => { const q = M.maxQ(M.clk(s, 'max')); return [['Q', f(q, 1)], ['MR', usd(M.MAXP)], ['MC', usd(M.mc(q))]]; } },
  kpoints: { text: "El punto de equilibrio (ATC mín.) y el punto de cierre (AVC mín.).", facts: () => [['break-even', `${usd(M.BE.c)}, ${M.BE.q} cajas`], ['shutdown', `${usd(M.SHUT.c)}, ${M.SHUT.q} cajas`]] },
  ldem: { text: "Demanda de mercado antes y después de subir.", facts: () => [['shift', `${M.MK.s} mil cajas`]] },
  lsup: { text: "Oferta de corto plazo con las granjas originales. La demanda que sube a lo largo de ella lleva primero el precio hacia arriba.", facts: () => [["precio de corto plazo", usd(M.ESR.P)]] },
  lrs: { text: "Oferta de largo plazo: a través de los equilibrios de largo plazo antes y después de la entrada.", facts: s => { const a = M.lrsAt(M.clk(s, 'lrs')); return [['now', M.LRS.name[a.i]], ["precio de largo plazo", usd(M.LRS.P[a.i])], ['output', `${M.LRS_Q[a.i]} thousand`]]; } },
};
