// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const g = x => +x.toFixed(2);                         // a number as short as it can be: 0.35, 4, 4.77
const usd = v => `$${g(v)}`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const W = M.WAGE, P = M.PRICE, H = M.HIRE, E0 = M.E0, SE = M.SHIFT_END, MO = M.MONO, CO = M.COMP, B = M.BEST;
const Ls = M.TP.map((_, L) => L);
// the hiring table: every page reads it
const hireTable = tbl(['workers', "producto total", 'MP', "ingreso total", 'MRP'], Ls.map(L => [L, M.TP[L], L ? M.MP[L - 1] : '–', `$${M.TR[L]}`, L ? `$${M.MRP[L - 1]}` : '–']));
const mrTable = tbl(['workers', 'MP', "MR de esas cajas", "MRP = MP × MR", "MP × P"], M.MP.map((m, i) => [i + 1, m, usd(M.MR[i]), `$${M.MRP_MR[i]}`, `$${M.MRP[i]}`]));
const costTable = tbl(['workers', "MP<sub>L</sub>", "MP<sub>L</sub>/<i>W</i>", '', 'machines', "MP<sub>K</sub>", "MP<sub>K</sub>/<i>r</i>"],
  M.MP.map((m, i) => [i + 1, m, g(M.perL[i]), '', i < M.MPK.length ? i + 1 : '', i < M.MPK.length ? M.MPK[i] : '', i < M.MPK.length ? g(M.perK[i]) : '']));
const profitTable = tbl(['workers', "MRP<sub>L</sub>", "MRP<sub>L</sub>/<i>W</i>", '', 'machines', "MRP<sub>K</sub>", "MRP<sub>K</sub>/<i>r</i>"],
  M.MP.map((m, i) => [i + 1, `$${M.MRP[i]}`, g(M.revL[i]), '', i < M.MPK.length ? i + 1 : '', i < M.MPK.length ? `$${M.MRPK[i]}` : '', i < M.MPK.length ? g(M.revK[i]) : '']));
const monoTable = tbl(['workers', "salario (oferta)", "costo total", 'MRC', 'MRP'], M.MRC.map((c, i) => [i + 1, `$${M.sW(i + 1)}`, `$${M.TC[i + 1]}`, `$${c}`, `$${M.MRP[i]}`]));
const F1 = M.FLOOR_END[1], F2 = M.FLOOR_END[2];

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Mercados de factores", sub: "salarios y la demanda de trabajo",
    body: `
      <p class="lede">Las empresas venden bienes, pero también compran: trabajadores, máquinas, tierra. Esas compras ocurren en los <b>mercados de factores</b>, y sus precios son los salarios, el interés y la renta.</p>
      <p>La figura es un mercado hipotético de pizcadores de fresas y una de las ${M.FIRMS} granjas que contratan en él. A la izquierda, la demanda y la oferta de trabajo fijan el salario, ${usd(E0.W)} al día. A la derecha la granja toma ese salario como dado: para ella, el trabajo se ofrece a ${usd(E0.W)}, todos los trabajadores que quiera. Contrata hasta que el siguiente trabajador aportaría menos que el salario: ${H} trabajadores. Cuando más personas quieren trabajo agrícola, la oferta del mercado se desplaza a la derecha, el salario baja y la granja contrata más.</p>
      <p>Ese par de gráficas es el capítulo. Un trabajador vale su <b>ingreso del producto marginal</b>: la producción adicional que genera, multiplicada por el precio al que se vende. Una empresa contrata hasta que eso iguala lo que cuesta el trabajador, el <b>costo marginal del recurso</b>. En un mercado laboral competitivo ese costo es el salario; cuando una sola empresa es el único empleador, un <b>monopsonio</b>, es mayor que el salario, y la empresa contrata menos trabajadores y les paga menos.</p>
      <p>Esta es la Unidad 5 de AP Microeconomía, 10–13% de la sección de opción múltiple. Se apoya en las curvas de costos y el pensamiento marginal de la Unidad 3, con un cambio: ahora la empresa es la compradora.</p>`,
    cam: { target: [ST.side, 0.2, 0], az: -8, el: 6, dist: 42 }, lit: 'firmwage', look: {}, scene: 'side',
    fig: "El mercado fija el salario; la granja lo toma",
  },
  {
    kicker: '5.1', title: "Mercados de factores", sub: "demanda derivada, y quién le paga a quién",
    body: `
      <p class="lede">En un mercado de factores los papeles del mercado de productos se invierten: los <b>hogares venden</b> los factores de producción y las <b>empresas los compran</b>.</p>
      <p>Cada factor gana su propio precio: el <b>trabajo</b> recibe <b>salarios</b>, el <b>capital</b> <b>intereses</b> y la <b>tierra</b> <b>renta</b>. Esos precios son señales. Un salario alto para las enfermeras les dice a los estudiantes que se formen como enfermeras; una renta alta les dice a los dueños de la tierra que la destinen a ese uso.</p>
      <p>Una empresa quiere a un trabajador no por sí mismo sino por lo que produce. Su demanda de trabajo es una <b>demanda derivada</b>: se deriva de la demanda de su producto. Nadie quiere pizcadores de fresas a menos que la gente quiera fresas. La decisión de contratar de una empresa depende de tres cosas: qué tan productivo es el trabajador, el precio de lo que produce y lo que cuesta.</p>
      <p>Como en cualquier mercado, ceteris paribus:</p>
      <ul>
        <li>la cantidad de trabajo <b>demandada</b> baja cuando sube el salario: ahora cada trabajador debe generarle más a la empresa para valer la pena;</li>
        <li>la cantidad de trabajo <b>ofrecida</b> sube con el salario: un salario mayor atrae a personas de otros empleos y del tiempo libre.</li>
      </ul>
      <p>La figura mantiene el salario fuera de su equilibrio, ${usd(E0.W)}. Por encima, más personas quieren trabajar de las que las granjas quieren contratar: un excedente de trabajo, que es desempleo. Por debajo, a las granjas les faltan trabajadores. En ambos casos la diferencia empuja el salario de regreso.</p>`,
    cam: { target: [ST.labor + 0.4, 0.2, 0], az: -3, el: 3, dist: 28 }, lit: 'lgap', look: {}, scene: 'labor',
    fig: "Trabajo demandado y ofrecido",
  },
  {
    kicker: '5.1', title: "Producto total y marginal", sub: "lo que aporta cada trabajador",
    body: `
      <p class="lede">El <b>producto marginal del trabajo</b> (MP) es el cambio en el producto total al contratar un trabajador más, con todos los demás insumos fijos.</p>
      <p>La granja tiene un campo fijo y un equipo fijo. Su tabla de contratación:</p>
      ${hireTable}
      <p>El primer trabajador cosecha ${M.MP[0]} cajas al día. El segundo aporta ${M.MP[1]}: el producto total pasa de ${M.TP[1]} a ${M.TP[2]}. Cada trabajador posterior aporta menos, ${M.MP.join(', ')}. Eso son los <b>rendimientos marginales decrecientes</b> (Unidad 3): con el campo fijo, cada nuevo pizcador tiene menos espacio y menos plantas con qué trabajar.</p>
      <p>La figura recorre el producto total un trabajador a la vez. Azul: un trabajador más. Rojo: las cajas que ese trabajador aporta, cada paso más corto que el anterior. A la derecha esos pasos aparecen como barras: el producto marginal baja, y esa caída es la que hará que la demanda de trabajo tenga pendiente negativa.</p>
      <p>Las dos últimas columnas le ponen precios, tema de la página siguiente.</p>`,
    cam: { target: [ST.tp, 0.3, 0], az: -4, el: 3, dist: 42 }, lit: 'tpsteps', look: {}, scene: 'tp',
    fig: "Cada trabajador aporta menos",
  },
  {
    kicker: '5.1', title: "Ingreso del producto marginal", sub: "MRP = MP × P",
    body: `
      <p class="lede">El <b>ingreso del producto marginal</b> (MRP) de un trabajador es el cambio en el ingreso total al contratarlo: MRP = ΔTR ÷ ΔL. Es igual a su producto marginal por el ingreso marginal, MRP = MP × MR.</p>
      <p>La granja vende en un mercado perfectamente competitivo, a ${usd(P)} la caja sin importar cuántas venda, así que su ingreso marginal es el precio, y MRP = MP × P. (También se le llama <b>valor del producto marginal</b>, VMP<sub>L</sub> = MP<sub>L</sub> × P.)</p>
      <p>El segundo trabajador aporta ${M.MP[1]} cajas: ${M.MP[1]} × ${usd(P)} = ${usd(M.MRP[1])}. Según la tabla, el ingreso total sube de ${usd(M.TR[1])} a ${usd(M.TR[2])}: los mismos ${usd(M.MRP[1])}. El MRP de cada trabajador: ${M.MRP.map(v => usd(v)).join(', ')}.</p>
      <p>La figura convierte las barras azules de producto marginal (cajas) en barras rojas de MRP (dólares) al multiplicar por el precio. La misma forma, otras unidades: el MRP baja porque baja el MP.</p>
      <p>La curva de MRP es la <b>curva de demanda de trabajo</b> de la empresa: dice cuánto vale cada trabajador para la empresa y, por tanto, a cuántos contratará con cada salario. Un precio mayor de las fresas, o trabajadores más productivos, eleva todas las barras.</p>`,
    cam: { target: [ST.mrp, 0.3, 0], az: -4, el: 3, dist: 42 }, lit: 'mrpb', look: { mr: 0 }, scene: 'mrp',
    fig: "MP por el precio",
  },
  {
    kicker: '5.1', title: "Costo marginal del recurso", sub: "lo que cuesta un trabajador más",
    body: `
      <p class="lede">El <b>costo marginal del recurso</b> (MRC, también llamado costo marginal del factor, MFC) es el cambio en el costo total al contratar una unidad más de un factor: MRC = ΔTC ÷ ΔL.</p>
      <p>La granja es una de las ${M.FIRMS} que contratan pizcadores. Es demasiado pequeña para mover el salario: puede contratar a un trabajador o a siete a ${usd(W)} al día. Así que cada trabajador suma exactamente ${usd(W)} a sus costos: MRC = <i>W</i>.</p>
      <p>Compáralos, un trabajador a la vez. La figura señala a cada trabajador por turno:</p>
      <ul>
        <li>trabajador 1: MRP ${usd(M.MRP[0])}, MRC ${usd(W)}. Suma ${usd(M.MRP[0] - W)} a la ganancia: contrata;</li>
        <li>trabajador ${H}: MRP ${usd(M.MRP[H - 1])} = MRC. Contratarlo no cambia la ganancia en nada; por convención la empresa lo contrata, el último trabajador donde MRP ≥ MRC;</li>
        <li>trabajador ${H + 1}: MRP ${usd(M.MRP[H])} &lt; ${usd(W)}. Le haría perder ${usd(W - M.MRP[H])} a la granja: detente.</li>
      </ul>
      <p>Cada barra contratada se divide en dos. Azul, hasta el salario: lo que se le paga al trabajador. Rojo, por encima: lo que añade a la ganancia además de su salario, ${M.MRP.slice(0, H).map(v => usd(v - W)).join(' + ')} = ${usd(M.GAIN)} al día en total.</p>`,
    cam: { target: [ST.hire + 0.6, 0.6, 0], az: -3, el: 3, dist: 29 }, lit: 'hcheck', look: { sweep: 0 }, scene: 'hire',
    fig: "MRP contra MRC, trabajador por trabajador",
  },
  {
    kicker: '5.2', title: "Desplazamientos de la demanda de trabajo", sub: "precios de la producción y productividad",
    body: `
      <p class="lede">Un cambio en el salario mueve a una empresa <b>a lo largo</b> de su curva de demanda de trabajo. Un cambio en cualquier cosa que modifique el MRP con cada salario la <b>desplaza</b>.</p>
      <p>MRP = MP × P, así que la demanda de trabajo se desplaza cuando cambia cualquiera de las dos partes:</p>
      <ul>
        <li><b>El precio de la producción.</b> La demanda de trabajo se deriva de la demanda del producto. Si las fresas se venden a más, sube el MRP de cada pizcador: la demanda de pizcadores se desplaza a la derecha. Si se venden a menos, se desplaza a la izquierda.</li>
        <li><b>La productividad.</b> Mejores herramientas, más capital con qué trabajar, más capacitación: cada trabajador produce más, así que suben el MP y el MRP y la demanda se desplaza a la derecha.</li>
        <li><b>Los precios de otros insumos.</b> Si una máquina que sustituye a los pizcadores se abarata, las granjas usan más máquinas y menos pizcadores (un sustituto). Si se abarata una máquina con la que trabajan los pizcadores, las granjas usan más de ambos (un complemento).</li>
        <li><b>El número de empresas</b> que contratan en el mercado.</li>
      </ul>
      <p>En la figura la demanda se mueve ${M.SH * 100} trabajadores con cada salario. A la derecha: el salario sube a ${usd(SE.dUp.W)} y el empleo a ${SE.dUp.L * 100}. A la izquierda: el salario baja a ${usd(SE.dDown.W)} y el empleo a ${SE.dDown.L * 100}. Cuando la demanda se desplaza, el salario y el empleo se mueven en el <b>mismo</b> sentido.</p>`,
    cam: { target: [ST.ld + 0.4, 0.2, 0], az: -3, el: 3, dist: 28 }, lit: 'ld1', look: {}, scene: 'ld',
    fig: "La demanda de trabajo se desplaza",
  },
  {
    kicker: '5.2', title: "Desplazamientos de la oferta de trabajo", sub: "quién quiere este trabajo",
    body: `
      <p class="lede">La oferta de trabajo se <b>desplaza</b> cuando cambia el número de personas dispuestas a hacer un trabajo con cada salario. Sus determinantes:</p>
      <ul>
        <li>La <b>inmigración</b> y el tamaño de la población en edad de trabajar; su <b>distribución por edades</b> (una oleada de jubilaciones desplaza la oferta a la izquierda).</li>
        <li><b>Educación y capacitación</b>: más enfermeras formadas desplazan la oferta de enfermeras a la derecha.</li>
        <li><b>Condiciones de trabajo</b>: un empleo más seguro o más agradable atrae a más personas con el mismo salario.</li>
        <li><b>Opciones alternativas</b>: si suben los salarios de otros empleos que los trabajadores podrían hacer, la oferta de este se desplaza a la izquierda.</li>
        <li><b>Preferencias por el tiempo libre</b> y <b>expectativas culturales</b> sobre quién trabaja y en qué.</li>
      </ul>
      <p>En la figura la oferta se mueve ${M.SH * 100} trabajadores con cada salario. A la derecha, como cuando más personas quieren trabajo agrícola: el salario baja a ${usd(SE.sUp.W)} y el empleo sube a ${SE.sUp.L * 100}. A la izquierda: el salario sube a ${usd(SE.sDown.W)} y el empleo baja a ${SE.sDown.L * 100}. Cuando la oferta se desplaza, el salario y el empleo se mueven en sentidos <b>opuestos</b>.</p>
      <p>Un cambio en el propio salario no hace ninguna de las dos cosas: es un movimiento a lo largo de la oferta, un cambio en la cantidad de trabajo ofrecida.</p>`,
    cam: { target: [ST.ls + 0.4, 0.2, 0], az: -3, el: 3, dist: 28 }, lit: 'ls1', look: {}, scene: 'ls',
    fig: "La oferta de trabajo se desplaza",
  },
  {
    kicker: '5.3', title: "Un mercado laboral perfectamente competitivo", sub: "el mercado fija el salario; la empresa lo toma",
    body: `
      <p class="lede">En un <b>mercado laboral perfectamente competitivo</b> muchas empresas contratan el mismo tipo de trabajador y muchos trabajadores lo ofrecen. Ninguna empresa puede mover el salario: cada una es <b>tomadora de salario</b>.</p>
      <p>El examen AP lo dibuja como dos gráficas lado a lado. A la izquierda, el mercado: demanda descendente <i>D</i><sub>L</sub>, oferta ascendente <i>S</i><sub>L</sub>, que se cruzan en el salario <i>W</i>* = ${usd(E0.W)} y ${E0.L * 100} trabajadores. A la derecha, una empresa: con ese salario puede contratar a todos los que quiera, así que la oferta de trabajo para la empresa es <b>horizontal</b> en <i>W</i>*, y también es el MRC de la empresa. La etiqueta es <i>S</i> = MRC = <i>W</i>.</p>
      <p>La empresa contrata donde su demanda, el MRP, corta esa línea: <b>MRP = MRC = <i>W</i></b>. Eso son ${H} trabajadores; las ${M.FIRMS} granjas juntas contratan ${M.FIRMS * H}, la cantidad del mercado.</p>
      <p>En la figura la oferta del mercado se desplaza a la derecha: el salario baja a ${usd(SE.sUp.W)}, la línea roja de la granja baja con él, y la granja contrata ${M.lOf(SE.sUp.W)}. Desplazada a la izquierda, el salario sube a ${usd(SE.sDown.W)} y contrata ${M.lOf(SE.sDown.W)}. El mercado cambia el salario; la empresa cambia a cuántos contrata.</p>
      <p>Una empresa puede tomar el salario en su mercado laboral aun cuando fija su precio en su mercado de producción: un monopolio local puede contratar cajeros al salario vigente.</p>`,
    cam: { target: [ST.side, 0.2, 0], az: -3, el: 3, dist: 42 }, lit: 'market', look: {}, scene: 'side',
    fig: "Mercado y empresa lado a lado",
  },
  {
    kicker: '5.3', title: "A cuántos contratar", sub: "el MRP es la demanda de trabajo de la empresa",
    body: `
      <p class="lede">Una empresa en un mercado laboral perfectamente competitivo contrata trabajadores mientras el ingreso del producto marginal del trabajo sea al menos el salario de mercado, y se detiene donde MRP = <i>W</i>.</p>
      <p>La figura varía el salario y deja que la granja elija:</p>
      ${tbl(['wage', ...M.HIRE_STOPS.map(w => usd(w))], [["trabajadores contratados", ...M.HIRE_STOPS.map(w => M.hires(w))]])}
      <p>Con cada salario la granja contrata bajando por sus barras de MRP hasta la última que está en el salario o por encima. Así que el número contratado con cada salario se lee en la curva de MRP: <b>el MRP es la curva de demanda de trabajo de la empresa</b>, y tiene pendiente negativa porque el producto marginal baja.</p>
      <p>Contratar un trabajador menos que esto significa renunciar a un trabajador cuyo MRP excede el salario: ganancia perdida. Contratar uno más suma un trabajador cuyo MRP está por debajo: otra vez ganancia perdida. La regla de maximización de ganancias en un mercado de factores es la misma regla marginal que MR = MC en un mercado de productos (Unidad 3), vista desde el lado del insumo.</p>
      <p>En un examen: encuentra el último trabajador cuyo MRP sea al menos el salario. Con un salario de ${usd(W)} es el trabajador ${H}, cuyo MRP es ${usd(M.MRP[H - 1])}; el del trabajador ${H + 1} es ${usd(M.MRP[H])}.</p>`,
    cam: { target: [ST.hire + 0.6, 0.6, 0], az: -4, el: 4, dist: 29 }, lit: 'hgain', look: { sweep: 1 }, scene: 'hire',
    fig: "El salario baja; la granja contrata más",
  },
  {
    kicker: '5.3', title: "Cuando la empresa fija su precio", sub: "MRP = MP × MR",
    body: `
      <p class="lede">Si una empresa debe bajar su precio para vender más, su ingreso marginal queda por debajo de su precio, y su MRP es MP × MR: menor, y cae más rápido, que MP × P.</p>
      <p>Supón (hipotéticamente) que la granja fuera la única vendedora de su tipo de baya y tuviera que bajar su precio para vender más cajas. Sus trabajadores cosecharían lo mismo, pero cada caja añadida traería menos:</p>
      ${mrTable}
      <p>Las barras rojas son MP × MR; los fantasmas grises, MP × P de antes. Con el salario de mercado de ${usd(W)} la granja ahora contrata solo ${M.HIRE_MR} trabajadores (MRP ${usd(M.MRP_MR[M.HIRE_MR - 1])}) en lugar de ${H}. El precio que recibe por todo lo que vende baja a medida que contrata más, de ${usd(M.TR_MR[1] / M.TP[1])} a ${usd(M.TR_MR[M.HIRE_MR] / M.TP[M.HIRE_MR])} la caja con ${M.HIRE_MR} trabajadores.</p>
      <p>La regla no cambia: contrata donde MRP = MRC. Solo que el MRP se calcula con el MR. Esta empresa sigue siendo tomadora de salario: es imperfectamente competitiva en su mercado de <b>producción</b> y perfectamente competitiva en su mercado <b>laboral</b>, y son dos preguntas distintas.</p>`,
    cam: { target: [ST.mrp + 4.2, 0.3, 0], az: -3, el: 3, dist: 29 }, lit: 'mrb', look: { mr: 1 }, scene: 'mrp',
    fig: "MP por MR",
  },
  {
    kicker: '5.3', title: "La combinación de menor costo", sub: "MP<sub>L</sub>/<i>W</i> = MP<sub>K</sub>/<i>r</i>",
    body: `
      <p class="lede">Para producir al menor costo, una empresa usa los insumos de modo que el último dólar gastado en cada uno aporte el mismo producto marginal: MP<sub>L</sub>/<i>W</i> = MP<sub>K</sub>/<i>r</i>.</p>
      <p>Ahora la granja también puede rentar máquinas cosechadoras, a <i>r</i> = ${usd(M.RENT)} al día. El producto marginal de cada insumo, y su producto marginal por dólar (como los listan las tablas AP, cada uno por separado):</p>
      ${costTable}
      <p>¿Por qué iguales? Supón que MP<sub>L</sub>/<i>W</i> fuera ${g(M.perL[0])} y MP<sub>K</sub>/<i>r</i> ${g(M.perK[2])}. Un dólar pasado de las máquinas a los trabajadores ganaría más cajas de las que perdería: la misma producción, menor costo. Solo cuando el último dólar de cada uno compra la misma producción no queda nada por ganar cambiando.</p>
      <p>La figura baja un nivel a través de ambos insumos y usa cada uno hasta llegar a él. Con ${g(M.COST_STOPS[0])} cajas por dólar: ${M.useAt(M.perL, M.COST_STOPS[0])} trabajadores y ${M.useAt(M.perK, M.COST_STOPS[0])} máquinas. Con ${g(M.COST_STOPS[1])}: ${M.useAt(M.perL, M.COST_STOPS[1])} y ${M.useAt(M.perK, M.COST_STOPS[1])}. Con ${g(M.COST_STOPS[2])}: ${M.useAt(M.perL, M.COST_STOPS[2])} y ${M.useAt(M.perK, M.COST_STOPS[2])}. Cada una es la manera de menor costo de producir esa cantidad. Cuál es la mejor depende del precio de las cajas: la página siguiente.</p>`,
    cam: { target: [ST.cost - 1, 0.5, 0], az: -4, el: 3, dist: 38 }, lit: 'costline', look: {}, scene: 'cost',
    fig: "El último dólar en cada insumo",
  },
  {
    kicker: '5.3', title: "La combinación que maximiza la ganancia", sub: "MRP<sub>L</sub>/<i>W</i> = MRP<sub>K</sub>/<i>r</i> = 1",
    body: `
      <p class="lede">Para maximizar la ganancia, una empresa usa cada insumo hasta que su MRP iguala su precio: MRP<sub>L</sub> = <i>W</i> e MRP<sub>K</sub> = <i>r</i>. Dividiendo, MRP<sub>L</sub>/<i>W</i> = MRP<sub>K</sub>/<i>r</i> = 1.</p>
      <p>Multiplica cada producto marginal por el precio de una caja, ${usd(P)}:</p>
      ${profitTable}
      <p>Una razón mayor que 1 significa que el último dólar gastado en ese insumo devolvió más de un dólar: usa más. Menor que 1, menos. La granja se detiene en 1 en ambos: <b>${B.L} trabajadores</b> (MRP ${usd(M.MRP[B.L - 1])} = el salario) y <b>${B.K} máquinas</b> (MRP ${usd(M.MRPK[B.K - 1])} = la renta).</p>
      <p>Toda combinación que maximiza la ganancia es de menor costo: con ${B.L} trabajadores y ${B.K} máquinas, MP<sub>L</sub>/<i>W</i> = ${M.MP[B.L - 1]}/${W} = ${g(M.perL[B.L - 1])} y MP<sub>K</sub>/<i>r</i> = ${M.MPK[B.K - 1]}/${M.RENT} = ${g(M.perK[B.K - 1])}. Pero no toda combinación de menor costo maximiza la ganancia. Con ${M.useAt(M.perL, M.COST_STOPS[0])} trabajadores y ${M.useAt(M.perK, M.COST_STOPS[0])} máquinas las razones son iguales, a ${g(M.PROFIT_STOPS[0])}: cada insumo todavía rinde más de lo que cuesta, así que la granja debería crecer.</p>`,
    cam: { target: [ST.profit - 1, 0.5, 0], az: -4, el: 3, dist: 38 }, lit: 'profitline', look: {}, scene: 'profit',
    fig: "Cada insumo hasta una razón de 1",
  },
  {
    kicker: '5.4', title: "Monopsonio", sub: "un solo comprador de trabajo",
    body: `
      <p class="lede">Un <b>monopsonio</b> es un mercado con un solo comprador: aquí, el único empleador de un pueblo. Enfrenta toda la oferta de trabajo de pendiente positiva, así que para contratar un trabajador más debe subir el salario, para todos.</p>
      <p>La oferta de trabajo del pueblo, hipotética: para atraer a <i>L</i> trabajadores el empleador debe pagar ${usd(M.SUP.a)} + ${usd(M.SUP.b)} × <i>L</i> al día, a todos ellos.</p>
      ${monoTable}
      <p>El cuarto trabajador necesita ${usd(M.sW(4))}, y los tres que ya están deben subir de ${usd(M.sW(3))} a ${usd(M.sW(4))} también. El costo total pasa de ${usd(M.TC[3])} a ${usd(M.TC[4])}: el MRC del cuarto trabajador es ${usd(M.MRC[3])}, su salario más 3 × ${usd(M.SUP.b)} en aumentos.</p>
      <p>La figura construye cada barra así: azul, el salario del nuevo trabajador según la curva de oferta; rojo encima, los aumentos de todos los demás. Las puntas trazan la <b>curva de MRC</b>, que queda <b>por encima</b> de la curva de oferta y sube al doble de velocidad. Para un monopsonio, el costo marginal del recurso de un trabajador es mayor que su salario.</p>
      <p>(Para el primer trabajador son iguales: no hay nadie más a quien subirle.)</p>`,
    cam: { target: [ST.mono + 0.4, 0.4, 0], az: -3, el: 3, dist: 28 }, lit: 'mraise', look: {}, scene: 'mono',
    fig: "El salario, más el aumento de todos",
  },
  {
    kicker: '5.4', title: "Menos trabajadores, menor salario", sub: "el resultado del monopsonio",
    body: `
      <p class="lede">Un monopsonista contrata donde <b>MRP = MRC</b>, y luego paga el salario más bajo que atrae a esa cantidad de trabajadores, que se lee hacia abajo en la <b>curva de oferta</b>.</p>
      <p>De la tabla de la página anterior (el MRP es el de la granja de antes):</p>
      <ul>
        <li>contrata mientras MRP ≥ MRC: el trabajador ${MO.L} tiene MRP ${usd(M.MRP[MO.L - 1])} y MRC ${usd(MO.mrc)}; el trabajador ${MO.L + 1}, MRP ${usd(M.MRP[MO.L])} pero MRC ${usd(M.MRC[MO.L])}. Así que <i>Q</i><sub>m</sub> = ${MO.L};</li>
        <li>el salario: ${MO.L} trabajadores vienen por ${usd(MO.W)}, así que <i>W</i><sub>m</sub> = ${usd(MO.W)}, no ${usd(MO.mrc)}.</li>
      </ul>
      <p>Un mercado laboral competitivo que enfrentara la misma oferta se fijaría donde el MRP corta la oferta: ${CO.L} trabajadores a ${usd(CO.W)}. El monopsonio contrata <b>menos trabajadores</b> (${MO.L} contra ${CO.L}) a un <b>salario menor</b> (${usd(MO.W)} contra ${usd(CO.W)}). El trabajador ${MO.L} aporta ${usd(M.MRP[MO.L - 1])} y se le paga ${usd(MO.W)}.</p>
      <p>Al dibujarlo: el MRP tiene pendiente negativa; la oferta, positiva; el MRC empieza con la oferta y sube por encima de ella. Marca <i>Q</i><sub>m</sub> bajo MRP = MRC, y luego baja en línea recta hasta la oferta para hallar <i>W</i><sub>m</sub>. El error más común es leer el salario en el MRC o en el MRP.</p>`,
    cam: { target: [ST.monoeq + 0.4, 0.4, 0], az: -3, el: 3, dist: 28 }, lit: 'qmono', look: {}, scene: 'monoeq',
    fig: "MRP = MRC, salario según la oferta",
  },
  {
    kicker: '5.4', title: "Un salario mínimo", sub: "en un monopsonio y en un mercado competitivo",
    body: `
      <p class="lede">Un salario mínimo por encima del salario del monopsonio cambia el MRC del monopsonista: hasta el número dispuesto a trabajar por el mínimo, cada trabajador cuesta solo el mínimo. Bien fijado, eleva el salario <b>y</b> el empleo.</p>
      <p>Con un mínimo de ${usd(M.FLOORS[1])}, el empleador puede contratar hasta ${F1.willing} trabajadores sin subirle el pago a nadie: el MRC es plano en ${usd(M.FLOORS[1])} hasta ahí. Contrata donde el MRP lo corta: <b>${F1.L} trabajadores a ${usd(F1.W)}</b>, más que los ${MO.L} a ${usd(MO.W)} sin él. Ese es el resultado competitivo.</p>
      <p>Fijado demasiado alto, el piso recorta empleos. A ${usd(M.FLOORS[2])}, ${F2.willing} personas quieren trabajar pero el MRP cae por debajo de ${usd(M.FLOORS[2])} después del trabajador ${F2.L}: se contrata a ${F2.L} y ${F2.willing - F2.L} se quedan sin empleo. No se contrata a más que sin ningún piso, aunque se les paga más; un mínimo todavía mayor significaría menos empleos que los que daba el monopsonio. El empleo es máximo con el mínimo en el salario donde el MRP corta la oferta, ${usd(CO.W)}.</p>
      <p>En un mercado laboral <b>perfectamente competitivo</b> no existe tal rango. Un salario mínimo vinculante, por encima del equilibrio (5.1), aumenta la cantidad de trabajo ofrecida y reduce la cantidad demandada: menos empleos y un excedente de trabajo, desempleo.</p>`,
    cam: { target: [ST.minw + 0.4, 0.4, 0], az: -3, el: 3, dist: 28 }, lit: 'ffloor', look: {}, scene: 'minw',
    fig: "Un piso para el salario",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const side = s => M.sideAt(M.U(s, 'side'));
const shiftFacts = (key, isD) => s => { const sh = M.shiftAt(M.U(s, key)), a = M.SH * sh.g * sh.sgn, e = isD ? M.mkt(a, 0) : M.mkt(0, a); return [['wage', usd(e.W)], ['employed', `${g(e.L * 100)}`], ["desplazada en", `${g(a * 100)} workers`]]; };
const hireW = (s, sweep) => sweep ? M.stepThrough(M.U(s, 'hire'), M.HIRE_STOPS).x : W;
const lv = (s, key, stops) => M.stepThrough(M.U(s, key), stops).x;
export const PLATES = {
  market: { text: "El mercado de pizcadores de fresas: la demanda es la suma de las curvas de MRP de las granjas; la oferta es la gente dispuesta a pizcar con cada salario. Donde se cruzan se fija el salario que paga cada granja.", facts: s => { const e = side(s); return [['wage', usd(e.W)], ['employed', `${g(e.L * 100)}`], ["oferta desplazada en", `${g(e.b * 100)} workers`]]; } },
  firmwage: { text: "El salario que toma la granja: horizontal, porque la granja puede contratar a todos los que quiera al salario de mercado. Es la oferta de trabajo para la granja y su costo marginal del recurso.", facts: s => [["S = MRC = W", usd(side(s).W)]] },
  firmmrp: { text: "La demanda de trabajo de la granja: el ingreso del producto marginal de cada trabajador, MP × P. Tiene pendiente negativa porque el producto marginal baja.", facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, usd(v)]) },
  firmhire: { text: "La granja contrata donde MRP = MRC = W.", facts: s => [['wage', usd(side(s).W)], ["trabajadores contratados", g(side(s).l)]] },
  lmkt: { text: "La demanda de trabajo tiene pendiente negativa: un salario mayor debe recuperarse con el MRP de cada trabajador. La oferta tiene pendiente positiva: un salario mayor atrae a más gente a ese trabajo.", facts: () => [["salario de equilibrio", usd(E0.W)], ['employed', `${E0.L * 100}`]] },
  lgap: { text: "Con un salario mantenido por encima del equilibrio, más personas quieren trabajar de las que se contratan: un excedente de trabajo (desempleo). Por debajo, a las empresas les faltan trabajadores. La flecha es la presión sobre el salario.", facts: s => { const w = M.heldW(M.U(s, 'labor')); return [['wage', usd(w)], ["trabajo demandado", `${g(M.qD(w) * 100)}`], ["trabajo ofrecido", `${g(M.qS(w) * 100)}`]]; } },
  lwage: { text: "El salario, mantenido fuera del equilibrio, y dónde corta cada curva.", facts: s => [['wage', usd(M.heldW(M.U(s, 'labor')))]] },
  tpcurve: { text: "Producto total: cajas al día cosechadas con cada número de trabajadores en un campo fijo. Sube, cada vez más despacio.", facts: () => M.TP.map((q, L) => [`${L} workers`, `${q} crates`]) },
  tpsteps: { text: "Entre cada par de puntos: un trabajador más (azul) y las cajas que ese trabajador aporta (rojo), su producto marginal. Los escalones rojos se acortan: rendimientos marginales decrecientes.", facts: () => M.MP.map((m, i) => [`worker ${i + 1}`, `+${m} cajas`]) },
  tpwalker: { text: "La fuerza laboral y la producción de la granja, un trabajador a la vez.", facts: s => { const x = M.tpX(M.U(s, 'tp')); return [['workers', g(x)], ["cajas al día", g(M.tpOf(x))]]; } },
  mpbars: { text: "El producto marginal de cada trabajador, en cajas al día: decreciente.", facts: () => M.MP.map((m, i) => [`worker ${i + 1}`, `${m} crates`]) },
  mpb: { text: "Producto marginal: las cajas que aporta cada trabajador.", facts: () => M.MP.map((m, i) => [`worker ${i + 1}`, `${m} crates`]) },
  mrpb: { text: `Ingreso del producto marginal: el producto marginal de cada trabajador por el precio de una caja, $${P}. El cambio en el ingreso total al contratarlo.`, facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, `${M.MP[i]} × $${P} = ${usd(v)}`]) },
  mrpghost: { text: "MP × P, como cuando la granja vendía a un precio que nunca baja.", facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, usd(v)]) },
  mrb: { text: "MRP cuando la granja debe bajar su precio para vender más: MP × MR, por debajo de MP × P.", facts: () => M.MRP_MR.map((v, i) => [`worker ${i + 1}`, `${M.MP[i]} × ${usd(M.MR[i])} = ${usd(v)}`]) },
  mrwage: { text: "El salario de mercado: contrata mientras el MRP sea al menos este.", facts: () => [['wage', usd(W)], ["contratado, MP × P", `${H}`], ["contratado, MP × MR", `${M.HIRE_MR}`]] },
  hmrp: { text: "La curva de MRP: lo máximo que la granja pagaría a cada trabajador, es decir, su curva de demanda de trabajo.", facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, usd(v)]) },
  hgain: { text: "Por cada trabajador contratado, la parte de su MRP por encima del salario: lo que añade a la ganancia de la granja.", facts: s => { const w = hireW(s, true), n = M.hires(w); return [['wage', usd(w)], ['hired', `${n}`], ["añadido más allá de los salarios", usd(M.MRP.slice(0, n).reduce((a, v) => a + v - w, 0))]]; } },
  hpaid: { text: "Por cada trabajador contratado, la parte de su MRP que se le paga como salario.", facts: () => [["MRC = W", "el salario de mercado, para todos los trabajadores"]] },
  hghost: { text: "Trabajadores no contratados: su MRP está por debajo del salario.", facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, usd(v)]) },
  hwage: { text: "El salario: en un mercado laboral competitivo, el costo marginal del recurso de cada trabajador.", facts: () => [['MRC', "= W"]] },
  hcheck: { text: "El trabajador que se evalúa: contrátalo si su MRP es al menos su MRC.", facts: () => M.MRP.map((v, i) => [`worker ${i + 1}`, `${usd(v)} ${v >= W ? '≥' : '<'} ${usd(W)}`]) },
  ld0: { text: "Demanda, oferta y equilibrio antes del desplazamiento.", facts: () => [['wage', usd(E0.W)], ['employed', `${E0.L * 100}`]] },
  ld1: { text: "Demanda de trabajo: se desplaza con el precio de la producción, la productividad, los precios de otros insumos y el número de empresas.", facts: shiftFacts('ld', true) },
  ldeq: { text: "El nuevo equilibrio: tras un desplazamiento de la demanda, el salario y el empleo se mueven en el mismo sentido.", facts: shiftFacts('ld', true) },
  ls0: { text: "Demanda, oferta y equilibrio antes del desplazamiento.", facts: () => [['wage', usd(E0.W)], ['employed', `${E0.L * 100}`]] },
  ls1: { text: "Oferta de trabajo: se desplaza con la inmigración, la educación, las condiciones de trabajo, la distribución por edades, otras opciones, las preferencias por el tiempo libre y las expectativas culturales.", facts: shiftFacts('ls', false) },
  lseq: { text: "El nuevo equilibrio: tras un desplazamiento de la oferta, el salario y el empleo se mueven en sentidos opuestos.", facts: shiftFacts('ls', false) },
  costL: { text: `El producto marginal de cada trabajador por dólar de salario ($${W}). Rojo: trabajadores usados en este nivel.`, facts: () => M.perL.map((v, i) => [`worker ${i + 1}`, `${M.MP[i]}/${W} = ${g(v)}`]) },
  costK: { text: `El producto marginal de cada máquina por dólar de renta ($${M.RENT}). Azul: máquinas usadas en este nivel.`, facts: () => M.perK.map((v, i) => [`machine ${i + 1}`, `${M.MPK[i]}/${M.RENT} = ${g(v)}`]) },
  costline: { text: "El producto marginal del último dólar, igual para ambos insumos: la regla del menor costo.", facts: s => { const l = lv(s, 'cost', M.COST_STOPS); return [['level', g(l)], ['workers', `${M.useAt(M.perL, l)}`], ['machines', `${M.useAt(M.perK, l)}`]]; } },
  profitL: { text: `El MRP de cada trabajador por dólar de salario ($${W}). Por encima de 1, recupera más de lo que cuesta.`, facts: () => M.revL.map((v, i) => [`worker ${i + 1}`, `${M.MRP[i]}/${W} = ${g(v)}`]) },
  profitK: { text: `El MRP de cada máquina por dólar de renta ($${M.RENT}).`, facts: () => M.revK.map((v, i) => [`machine ${i + 1}`, `${M.MRPK[i]}/${M.RENT} = ${g(v)}`]) },
  profitline: { text: "El ingreso del último dólar gastado en cada insumo. La ganancia es máxima donde es 1 para ambos.", facts: s => { const l = lv(s, 'profit', M.PROFIT_STOPS); return [['level', g(l)], ['workers', `${M.useAt(M.revL, l)}`], ['machines', `${M.useAt(M.revK, l)}`]]; } },
  msup: { text: `La oferta de trabajo para el único empleador del pueblo: para atraer a L trabajadores debe pagar $${M.SUP.a} + $${M.SUP.b}L al día, a todos ellos.`, facts: () => M.MRC.map((_, i) => [`${i + 1} workers`, usd(M.sW(i + 1))]) },
  mmrc: { text: "Costo marginal del recurso: el cambio en la nómina por un trabajador más. Por encima de la oferta, porque cada contratación sube el salario de todos.", facts: () => M.MRC.map((c, i) => [`worker ${i + 1}`, usd(c)]) },
  mwage: { text: "El salario del nuevo trabajador, leído en la curva de oferta.", facts: s => { const n = M.monoN(M.U(s, 'mono')); return [['worker', `${n}`], ["su salario", usd(M.sW(n))]]; } },
  mraise: { text: "Los aumentos pagados a todos los que ya trabajan cuando se contrata a uno más. El salario más estos es el MRC.", facts: s => { const n = M.monoN(M.U(s, 'mono')); return [['worker', `${n}`], ['raises', `${n - 1} × $${M.SUP.b} = ${usd((n - 1) * M.SUP.b)}`], ['MRC', usd(M.MRC[n - 1])]]; } },
  qcurves: { text: "El MRP de la granja (su demanda de trabajo) y la oferta de trabajo del pueblo.", facts: () => [["El MRP corta la oferta", `${CO.L} workers, ${usd(CO.W)}`]] },
  qmrc: { text: "MRC: por encima de la oferta. El monopsonista contrata donde corta el MRP.", facts: () => [["MRP = MRC", `${MO.L} workers, ${usd(MO.mrc)}`]] },
  qmono: { text: "El monopsonio contrata donde MRP = MRC y paga el salario que marca la oferta.", facts: () => [['workers', `${MO.L}`], ['wage', usd(MO.W)], ["MRP del último", usd(M.MRP[MO.L - 1])]] },
  qcomp: { text: "El resultado competitivo con la misma oferta: donde el MRP corta la oferta.", facts: () => [['workers', `${CO.L}`], ['wage', usd(CO.W)]] },
  qmove: { text: "Del resultado competitivo al monopsonio: menos trabajadores con un salario menor.", facts: () => [['workers', `${CO.L} → ${MO.L}`], ['wage', `${usd(CO.W)} → ${usd(MO.W)}`]] },
  fcurves: { text: "El MRP del monopsonio, la oferta de trabajo y, sin piso, el MRC.", facts: () => [["sin piso", `${MO.L} trabajadores a ${usd(MO.W)}`]] },
  ffloor: { text: "El salario mínimo. Hasta donde corta la oferta, cada trabajador cuesta solo el mínimo: el nuevo MRC.", facts: () => M.FLOORS.slice(1).map((w, i) => [`minimum ${usd(w)}`, `${g(M.FLOOR_END[i + 1].L)} hired`]) },
  fgap: { text: "Personas dispuestas a trabajar por el salario mínimo a quienes el empleador no contratará: su MRP está por debajo del mínimo.", facts: () => [[`at ${usd(M.FLOORS[2])}`, `${g(F2.willing - F2.L)} sin empleo`]] },
  fpt: { text: "Empleo y salario pagado, donde el MRP corta el nuevo MRC.", facts: s => { const o = M.floorOut(M.stepThrough(M.U(s, 'minw'), M.FLOORS).x); return [['hired', g(o.L)], ['wage', usd(o.W)]]; } },
};
