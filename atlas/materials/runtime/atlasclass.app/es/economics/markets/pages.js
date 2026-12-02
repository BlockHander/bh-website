// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const g = x => +x.toFixed(2);                         // a number as short as it can be: 0.5, 2, 1.33
const usd = v => `$${v.toFixed(2)}`, $ = v => `$${g(v)}`;
const pc = v => `${g(Math.abs(v) * 100).toFixed(1)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const E0 = M.E0, MK = M.MK, G = M.GRP;
const cam1 = (key, az = -3, el = 3) => ({ target: [ST[key] + 0.2, 0.2, 0], az, el, dist: 29 });
const cam2 = (key, az = -3, el = 3) => ({ target: [ST[key], 0.2, 0], az, el, dist: 37 });

const sumP = [2, 4, 6, 8];
const sumTable = tbl(['price', ...sumP.map(usd)], [[G[0].name, ...sumP.map(p => M.qg(0, p))], [G[1].name, ...sumP.map(p => M.qg(1, p))], ['market', ...sumP.map(p => M.qd(p))]]);
const supP = [2, 3, 4, 5, 6];
const supTable = tbl(['price', ...supP.map(usd)], [["cantidad ofrecida", ...supP.map(p => M.qs(p))]]);
const trP = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const trTable = tbl(["<i>P</i>", ...trP.map(p => `$${p}`)], [["<i>Q</i><sub>d</sub>", ...trP.map(p => M.qd(p))], ['TR', ...trP.map(p => M.TR(p))]]);
const [[a1, a2], [m1, m2], [b1, b2]] = M.PED.cases;
const UP = M.UP, CE = M.CEIL, FL = M.FLOOR, TX = M.TX, SB = M.SB, QT = M.QT, FR = M.FREE, TF = M.TARIFF, EX = M.EXPORT;
const tariffP = M.TRD.pw + M.TRD.tariff;
const dwlMake = (tariffP - M.TRD.pw) * (M.qs(tariffP) - M.qs(M.TRD.pw)) / 2, dwlBuy = (tariffP - M.TRD.pw) * (M.qd(M.TRD.pw) - M.qd(tariffP)) / 2;
const incTable = tbl(['good', `cantidad demandada cuando el ingreso sube ${M.INC.dI}%`, "elasticidad ingreso", ''], M.INC.goods.map(([n, q], i) => [n, `${q > 0 ? '+' : '−'}${Math.abs(q)}%`, g(M.INC_E[i]).toString().replace('-', '−'), M.INC_E[i] < 0 ? 'inferior' : M.INC_E[i] > 1 ? "normal, de lujo" : "normal, de primera necesidad"]));
const crossTable = tbl(['good', `cantidad demandada cuando ${M.CROSS.of} sube ${M.CROSS.dP}%`, "elasticidad cruzada", ''], M.CROSS.goods.map(([n, q], i) => [n, q ? `${q > 0 ? '+' : '−'}${Math.abs(q)}%` : '0%', g(M.CROSS_E[i]).toString().replace('-', '−'), M.CROSS_E[i] > 0 ? 'substitute' : M.CROSS_E[i] < 0 ? 'complement' : 'unrelated']));
const surpTable = (rows) => tbl(['', "excedente del consumidor", "excedente del productor", 'government', "pérdida de peso muerto"], rows.map(r => r.map((c, i) => i ? (typeof c === 'number' ? `$${g(c)}` : c) : c)));

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Oferta y demanda", sub: "precios, elasticidad y excedente",
    body: `
      <p class="lede">Nadie fija el precio de mercado, y aun así responde quién recibe el bien y quién lo produce.</p>
      <p>La figura es un mercado hipotético de rebanadas de pizza en un pueblo universitario: el precio en dólares por rebanada, la cantidad en miles de rebanadas por semana. La demanda de los compradores tiene pendiente negativa, la oferta de los vendedores pendiente positiva, y se cruzan en ${usd(E0.P)} y ${E0.Q} mil rebanadas.</p>
      <p>Recorre las rebanadas desde la primera hasta la número ${E0.Q} mil. Cada una valía más para algún comprador que los ${usd(E0.P)} pagados (rojo: <b>excedente del consumidor</b>), y le costó a algún vendedor menos producirla que los ${usd(E0.P)} recibidos (azul: <b>excedente del productor</b>). Las dos áreas son lo que vale el mercado para quienes participan en él.</p>
      <p>Este capítulo construye esa imagen y luego la usa: hasta qué punto responden compradores y vendedores a un precio (<b>elasticidad</b>), qué mueve el equilibrio y qué hacen los impuestos, los controles de precios, los subsidios, las cuotas y los aranceles a las dos áreas. La mayoría de las respuestas se reducen a una sola forma: un triángulo de <b>pérdida de peso muerto</b>.</p>
      <p>Esta es la Unidad 2 de AP Microeconomía, 20–25% de la sección de opción múltiple, y la gráfica en la que se dibujan la mayoría de las preguntas de respuesta libre.</p>`,
    cam: cam1('surplus', -14, 8), lit: 'cs', look: {}, scene: 'surplus',
    fig: "Lo que vale el mercado",
  },
  {
    kicker: '2.1', title: "Demanda", sub: "la ley de la demanda y la demanda de mercado",
    body: `
      <p class="lede">La <b>demanda</b> es la cantidad que los compradores están dispuestos y son capaces de comprar a cada precio, ceteris paribus. La <b>ley de la demanda</b>: un cambio en el precio propio de un bien cambia la cantidad demandada en sentido contrario.</p>
      <p>Los compradores responden a los <b>incentivos</b>, como los precios, dentro de ciertas <b>restricciones</b>: su ingreso, su tiempo y las leyes y reglamentos. Y los mercados necesitan <b>derechos de propiedad</b>: nadie paga por una rebanada que el vendedor no tiene derecho a vender, o que el comprador no tiene derecho a conservar.</p>
      <p>Por qué la curva de demanda tiene pendiente negativa:</p>
      <ul>
        <li><b>Efecto sustitución</b>: una rebanada más cara hace que las hamburguesas y los sándwiches resulten relativamente más baratos, así que los compradores cambian.</li>
        <li><b>Efecto ingreso</b>: una rebanada más cara hace que el mismo ingreso compre menos.</li>
        <li><b>Utilidad marginal decreciente</b>: cada rebanada adicional aporta menos satisfacción que la anterior, así que un comprador paga menos por más. Por eso la curva de demanda también es una curva de <b>beneficio marginal</b>.</li>
      </ul>
      <p>Un cambio en el precio mueve a los compradores <b>a lo largo</b> de la curva: un cambio en la cantidad demandada, nunca un desplazamiento.</p>
      <p>La <b>demanda de mercado</b> es la suma de la demanda de cada comprador: con cada precio, se suman las cantidades en horizontal. La figura suma dos grupos (rojo y azul) con cada precio:</p>
      ${sumTable}`,
    cam: cam1('demand'), lit: 'sum', look: {}, scene: 'demand',
    fig: "Demanda de mercado, sumada",
  },
  {
    kicker: '2.1', title: "Desplazamientos de la demanda", sub: "los determinantes de la demanda",
    body: `
      <p class="lede">Un cambio en cualquier cosa menos el precio propio del bien desplaza toda la curva de demanda: un <b>aumento de la demanda</b> (a la derecha) o una <b>disminución</b> (a la izquierda).</p>
      <p>Los <b>determinantes de la demanda</b>:</p>
      <ul>
        <li>Los <b>gustos</b> y preferencias.</li>
        <li>El <b>ingreso</b>: más ingreso aumenta la demanda de un <b>bien normal</b> y la reduce para un <b>bien inferior</b> (marcas propias de tienda, viajes en autobús).</li>
        <li>Los <b>precios de bienes relacionados</b>: un <b>sustituto</b> más caro aumenta la demanda; un <b>complemento</b> más caro la reduce.</li>
        <li>Las <b>expectativas</b> sobre precios o ingresos futuros.</li>
        <li>El <b>número de compradores</b>.</li>
      </ul>
      <p>En la figura el precio se queda en ${usd(E0.P)} mientras la curva se mueve ${M.DSH.by} mil rebanadas en un sentido o en otro: la cantidad demandada a ${usd(E0.P)} pasa de ${E0.Q} a ${M.qd(E0.P, M.DSH.by)} o a ${M.qd(E0.P, -M.DSH.by)}. La figura nombra la causa cada vez.</p>
      <p>«Demanda» es toda la curva; «cantidad demandada» es un punto de ella. Mantenlas separadas en cada respuesta: un determinante cambia la demanda; el precio cambia la cantidad demandada.</p>`,
    cam: cam1('dshift'), lit: 'd1', look: {}, scene: 'dshift',
    fig: "La curva misma se mueve",
  },
  {
    kicker: '2.2', title: "Oferta", sub: "la ley de la oferta y qué la desplaza",
    body: `
      <p class="lede">La <b>oferta</b> es la cantidad que los vendedores están dispuestos y son capaces de vender a cada precio. La <b>ley de la oferta</b>: un cambio en el precio propio cambia la cantidad ofrecida en el mismo sentido, un movimiento a lo largo de la curva de oferta.</p>
      ${supTable}
      <p>Un precio más alto hace que valga la pena producir más, aunque cada rebanada adicional cueste más producirla. La <b>oferta de mercado</b> es la suma de la oferta de cada vendedor con cada precio, sumada en horizontal como la demanda, y tiene pendiente positiva.</p>
      <p>Los vendedores responden a los incentivos y a la tecnología. Los <b>determinantes de la oferta</b> desplazan la curva:</p>
      <ul>
        <li><b>Precios de los insumos</b>: un queso más caro o salarios más altos desplazan la oferta a la izquierda.</li>
        <li><b>Tecnología</b> y productividad: un horno más rápido la desplaza a la derecha.</li>
        <li><b>Número de vendedores</b>.</li>
        <li><b>Impuestos y subsidios</b> por unidad, y la regulación (2.8).</li>
        <li><b>Precios de otros bienes</b> que el vendedor podría producir con los mismos recursos.</li>
        <li><b>Expectativas</b> sobre precios futuros.</li>
      </ul>
      <p>En la figura el precio se mueve primero (a lo largo de S), luego la curva se desplaza ${M.SUP.shift} mil rebanadas en cada sentido a ${usd(E0.P)}. Un aumento de la oferta es un desplazamiento a la derecha, que en la gráfica también parece un desplazamiento hacia abajo: cada cantidad se ofrece a un precio menor.</p>`,
    cam: cam1('supply'), lit: 's1', look: {}, scene: 'supply',
    fig: "A lo largo, luego desplazada",
  },
  {
    kicker: '2.3', title: "Elasticidad precio de la demanda", sub: "la fórmula del punto medio",
    body: `
      <p class="lede">La <b>elasticidad precio de la demanda</b> mide qué tanto responde la cantidad demandada al precio: el cambio porcentual de la cantidad demandada dividido entre el cambio porcentual del precio.</p>
      <p>Para obtener la misma respuesta sin importar en qué sentido se mueva el precio, AP usa la <b>fórmula del punto medio</b>: cada cambio se toma como porcentaje del promedio de los dos valores.</p>
      <div class="eq"><i>E</i><sub>d</sub> = %Δ<i>Q</i><sub>d</sub> ÷ %Δ<i>P</i></div>
      <p>De $${b1} a $${b2}, la cantidad demandada baja de ${M.qd(b1)} a ${M.qd(b2)}: −${M.qd(b1) - M.qd(b2)} ÷ ${(M.qd(b1) + M.qd(b2)) / 2} = −${pc(M.pct(M.qd(b1), M.qd(b2)))}, contra un alza de precio de 1 ÷ ${(b1 + b2) / 2} = ${pc(M.pct(b1, b2))}. |<i>E</i><sub>d</sub>| = ${g(M.PED_E[2])}. El mismo alza de $1 de $${a1} a $${a2} da ${g(M.PED_E[0])}.</p>
      <p>La elasticidad es negativa para la demanda; se lee por su tamaño. Mayor que 1: <b>elástica</b>; menor que 1: <b>inelástica</b>; exactamente 1: <b>de elasticidad unitaria</b>, con precio y cantidad cambiando en proporción. 0 es <b>perfectamente inelástica</b> (una curva vertical); infinito, <b>perfectamente elástica</b> (horizontal).</p>
      <p><b>La pendiente no es la elasticidad.</b> La recta baja $1 por cada ${MK.b} mil rebanadas en todo su trayecto, y aun así la mitad superior es elástica y la inferior inelástica: arriba en la recta un cambio de $1 es un porcentaje pequeño del precio y un cambio de ${MK.b} mil es un porcentaje grande de una cantidad pequeña. En su punto medio, ${usd(M.PUNIT)}, tiene elasticidad unitaria.</p>
      <p>La demanda es más elástica cuando hay más <b>sustitutos cercanos</b>, cuando el bien ocupa una parte mayor del presupuesto, cuando es un lujo y no una necesidad, y cuanto más tiempo hay para adaptarse.</p>`,
    cam: cam1('ped'), lit: 'step', look: {}, scene: 'ped',
    fig: "Elástica arriba, inelástica abajo",
  },
  {
    kicker: '2.3', title: "La prueba del ingreso total", sub: "qué hace un cambio de precio al gasto",
    body: `
      <p class="lede">El <b>ingreso total</b> es precio × cantidad: lo que reciben los vendedores y lo que gastan los compradores (el <b>gasto total</b>). En qué sentido se mueve cuando cambia el precio depende de la elasticidad de la demanda.</p>
      ${trTable}
      <ul>
        <li>Demanda <b>inelástica</b>: precio e ingreso total se mueven en el <b>mismo</b> sentido. De $${a1} a $${a2}, la cantidad baja proporcionalmente menos de lo que sube el precio, y TR pasa de $${M.TRT[0][0]} a $${M.TRT[0][1]} mil.</li>
        <li>Demanda <b>elástica</b>: se mueven en sentidos <b>opuestos</b>. De $${b1} a $${b2}, TR pasa de $${M.TRT[2][0]} a $${M.TRT[2][1]} mil.</li>
        <li><b>Elasticidad unitaria</b>: un pequeño cambio de precio deja el TR igual, en su máximo: $${M.TRMAX} mil en ${usd(M.PUNIT)}.</li>
      </ul>
      <p>El rectángulo rojo de la figura es el TR: su altura es el precio y su ancho la cantidad. Subir el precio añade altura y quita ancho; cuál gana lo decide la elasticidad. A la derecha, el TR sube mientras las rebanadas vendidas aumentan por el tramo elástico, alcanza su máximo donde la demanda tiene elasticidad unitaria y baja por el tramo inelástico.</p>
      <p>Así que un vendedor con demanda inelástica gana más subiendo el precio; uno con demanda elástica, bajándolo. También es por eso que una cosecha excepcional puede dejar peor a los agricultores: la demanda de alimentos es inelástica.</p>`,
    cam: cam2('tr'), lit: 'trrect', look: {}, scene: 'tr',
    fig: "Precio × cantidad",
  },
  {
    kicker: '2.4', title: "Elasticidad precio de la oferta", sub: "qué tanto responden los vendedores",
    body: `
      <p class="lede">La <b>elasticidad precio de la oferta</b> es el cambio porcentual de la cantidad ofrecida dividido entre el cambio porcentual del precio. Es positiva, pues la oferta tiene pendiente positiva.</p>
      <p>El mismo punto de referencia de 1: por encima la oferta es <b>elástica</b>, por debajo <b>inelástica</b>, en 1 <b>de elasticidad unitaria</b>. En el mercado de pizza un alza de ${usd(M.PES_STEP[0])} a ${usd(M.PES_STEP[1])} eleva la cantidad ofrecida de ${M.qs(M.PES_STEP[0])} a ${M.qs(M.PES_STEP[1])}: con la fórmula del punto medio ${pc(M.pct(M.qs(M.PES_STEP[0]), M.qs(M.PES_STEP[1])))} ÷ ${pc(M.pct(...M.PES_STEP))} = ${g(M.PES_MID)}, elástica.</p>
      <p>La figura gira una recta de oferta alrededor de (${E0.Q}, ${usd(E0.P)}). Vertical, la cantidad no puede cambiar en absoluto: <b>perfectamente inelástica</b> (los asientos de un estadio esta noche). Horizontal, los vendedores ofrecen cualquier cantidad a ese precio y ninguna por debajo: <b>perfectamente elástica</b>. Entre ambas, una recta de oferta tiene elasticidad unitaria si pasa por el origen, es elástica si corta el eje de precios e inelástica si corta el eje de cantidades.</p>
      <p>La oferta es más elástica cuando los vendedores pueden cambiar con facilidad insumos y producción:</p>
      <ul>
        <li>cuando los <b>insumos</b> que necesita están disponibles y pueden sacarse de otros usos sin encarecerlos;</li>
        <li>en un <b>plazo más largo</b>: en una semana una pizzería puede añadir turnos; en un año, hornos y pizzerías enteras nuevas;</li>
        <li>cuando hay capacidad sobrante, o el bien se puede almacenar.</li>
      </ul>`,
    cam: cam1('pes'), lit: 'pivot', look: {}, scene: 'pes',
    fig: "De vertical a horizontal",
  },
  {
    kicker: '2.5', title: "Otras elasticidades", sub: "ingreso y cruzada",
    body: `
      <p class="lede">La elasticidad se puede medir para cualquier determinante de la demanda o la oferta, no solo para el precio propio del bien. Dos importan más.</p>
      <p><b>Elasticidad ingreso de la demanda</b> = % de cambio en la cantidad demandada ÷ % de cambio en el ingreso. Su signo distingue los bienes normales de los inferiores: positivo, un <b>bien normal</b>; negativo, un <b>bien inferior</b>. Mayor que 1, la demanda crece más rápido que el ingreso: un lujo. Una encuesta hipotética, después de que los ingresos suben ${M.INC.dI}%:</p>
      ${incTable}
      <p><b>Elasticidad cruzada de la demanda</b> = % de cambio en la cantidad demandada de un bien ÷ % de cambio en el precio de otro. Positiva: <b>sustitutos</b> (el bien más caro manda compradores a este). Negativa: <b>complementos</b> (se usan juntos, así que uno más caro reduce la demanda de ambos). Cero: <b>no relacionados</b>. Cuando ${M.CROSS.of} sube ${M.CROSS.dP}%:</p>
      ${crossTable}
      <p>Con estas, como con la elasticidad precio, divide el cambio porcentual de la <i>cantidad</i> entre el cambio porcentual de la <i>causa</i>. Aquí solo se conserva el signo: es la respuesta.</p>`,
    cam: { target: [ST.other, 0.1, 0], az: -2, el: 2, dist: 32 }, lit: 'income', look: {}, scene: 'other',
    fig: "Los signos clasifican los bienes",
  },
  {
    kicker: '2.6', title: "Excedente del consumidor y del productor", sub: "el equilibrio y lo que vale el intercambio",
    body: `
      <p class="lede">En el precio de <b>equilibrio</b>, la cantidad demandada es igual a la cantidad ofrecida: los compradores quieren comprar exactamente lo que los vendedores quieren vender, y el mercado se vacía.</p>
      <p>Aquí <i>P</i>* = ${usd(E0.P)} y <i>Q</i>* = ${E0.Q} mil: ${MK.a} − ${MK.b}(${E0.P}) = ${E0.Q} = ${MK.c < 0 ? '−' : ''}${Math.abs(MK.c)} + ${MK.d}(${E0.P}). El precio lleva información: un precio que sube les dice a los vendedores que produzcan más y a los compradores que economicen, dirigiendo los recursos adonde más se valoran.</p>
      <p>El <b>excedente del consumidor</b> es lo que los compradores habrían estado dispuestos a pagar menos lo que pagan: el área bajo la demanda y sobre el precio. La figura recorre las rebanadas: cada línea roja es el excedente de un comprador, la altura de la demanda (lo máximo que pagaría) sobre ${usd(E0.P)}.</p>
      <div class="eq">CS = ½ × ${E0.Q} × (${g(M.CHOKE)} − ${E0.P}) = $${M.CS0} mil</div>
      <p>El <b>excedente del productor</b> es lo que reciben los vendedores menos lo mínimo que aceptarían: el área sobre la oferta y bajo el precio.</p>
      <div class="eq">PS = ½ × ${E0.Q} × (${E0.P} − ${g(M.FLOOR0)}) = $${M.PS0} mil</div>
      <p>La cantidad está en miles de rebanadas por semana, así que las áreas están en miles de dólares por semana. Lee la altura de cada triángulo en el eje de precios: desde el precio hasta donde la curva corta ese eje.</p>`,
    cam: cam1('surplus'), lit: 'ps', look: {}, scene: 'surplus',
    fig: "Excedente, rebanada por rebanada",
  },
  {
    kicker: '2.6', title: "El equilibrio es eficiente", sub: "excedente total y pérdida de peso muerto",
    body: `
      <p class="lede">El <b>excedente total</b>, del consumidor más del productor, es máximo en el equilibrio competitivo. Sin fallas de mercado, un mercado perfectamente competitivo es <b>eficiente</b>.</p>
      <p>Lee la demanda como el <b>beneficio marginal</b> de cada rebanada y la oferta como su <b>costo marginal</b>. Cada rebanada hasta <i>Q</i>* vale más para un comprador de lo que cuesta producirla, y cada una suma al excedente total la diferencia entre las curvas. Pasada <i>Q</i>*, cada rebanada cuesta más de lo que vale.</p>
      <ul>
        <li>En <i>Q</i>* = ${E0.Q}: excedente total de $${M.TS0} mil, el máximo posible.</li>
        <li>En ${M.EFF_LO}, muy pocas: $${g(M.tsAt(M.EFF_LO))} mil. Las rebanadas de ${M.EFF_LO} a ${E0.Q} que habría valido la pena producir no se producen.</li>
        <li>En ${M.EFF_HI}, demasiadas: también $${g(M.tsAt(M.EFF_HI))} mil. Las rebanadas de más destruyen valor.</li>
      </ul>
      <p>El excedente que se pierde en cualquiera de los dos casos, $${g(M.TS0 - M.tsAt(M.EFF_LO))} mil aquí, es la <b>pérdida de peso muerto</b>: el triángulo rojo entre las curvas. No va a nadie. Ese triángulo es como el resto de este capítulo mide lo que cuesta una política.</p>
      <p>Eficiencia aquí significa <b>eficiencia en la asignación</b>: la cantidad en la que el beneficio marginal es igual al costo marginal. No dice nada sobre si el reparto entre compradores y vendedores es justo.</p>`,
    cam: cam1('eff'), lit: 'dwl', look: {}, scene: 'eff',
    fig: "Muy pocas o demasiadas",
  },
  {
    kicker: '2.7', title: "Desequilibrio y cambios en el equilibrio", sub: "escasez, excedentes de oferta y elasticidad",
    body: `
      <p class="lede">Lejos del equilibrio el mercado está en <b>desequilibrio</b>, y las fuerzas del mercado empujan el precio de regreso. Un cambio en un determinante mueve el propio equilibrio.</p>
      <ul>
        <li>Una <b>escasez</b>: con un precio por debajo del equilibrio, la cantidad demandada excede la cantidad ofrecida. Los compradores suben el precio.</li>
        <li>Un <b>excedente de oferta</b>: con un precio por encima, la cantidad ofrecida excede la cantidad demandada. Los vendedores bajan el precio.</li>
      </ul>
      <p>En la figura la demanda sube ${M.CHG.by} mil rebanadas con cada precio en dos mercados. Con el antiguo ${usd(E0.P)} cada uno tiene ahora una escasez de ${M.CHG.by}, y el precio sube hasta que desaparece. Cuánto sube depende de la oferta:</p>
      <ul>
        <li>Oferta <b>elástica</b> (izquierda): los vendedores amplían la producción con facilidad. El precio sube solo a ${usd(M.CHG_EQ[0].P)}; la cantidad crece a ${g(M.CHG_EQ[0].Q)}.</li>
        <li>Oferta <b>inelástica</b> (derecha): el precio sube a ${usd(M.CHG_EQ[1].P)}; la cantidad solo a ${g(M.CHG_EQ[1].Q)}.</li>
      </ul>
      <p>Un desplazamiento también cambia el excedente del consumidor y del productor. Si la demanda de la propia pizza sube ${M.CHG.by}, el equilibrio se mueve a ${usd(UP.P)} y ${UP.Q} mil: el excedente del consumidor pasa de $${M.CS0} a $${g(M.CS_UP)} mil (medido bajo la nueva curva de demanda) y el del productor de $${M.PS0} a $${g(M.PS_UP)} mil.</p>
      <p>En toda gráfica: desplaza la curva, rotula el precio y la cantidad antiguos y nuevos, y lee el cambio en los ejes. El tamaño del cambio depende de las elasticidades de la demanda y la oferta.</p>`,
    cam: cam2('change'), lit: 'shortage', look: {}, scene: 'change',
    fig: "El mismo desplazamiento, dos ofertas",
  },
  {
    kicker: '2.8', title: "Precios máximos y precios mínimos", sub: "un precio legal, y lo que cuesta",
    body: `
      <p class="lede">Un <b>precio máximo</b> es un precio legal máximo; un <b>precio mínimo</b>, un mínimo legal. Cada uno importa solo si es <b>vinculante</b>: un máximo por debajo del precio de equilibrio, un mínimo por encima.</p>
      <p>Un precio máximo de ${usd(M.CTL.ceil)} (el control de rentas es uno): cantidad demandada ${CE.Qd}, cantidad ofrecida ${CE.Qs}, una <b>escasez</b> de ${CE.Qd - CE.Qs}. Solo se venden ${CE.Q} mil rebanadas, pues no se puede obligar a los vendedores a vender más.</p>
      <p>Un precio mínimo de ${usd(M.CTL.floor)} (un salario mínimo es uno, en el mercado de trabajo): cantidad ofrecida ${FL.Qs}, cantidad demandada ${FL.Qd}, un <b>excedente de oferta</b> de ${FL.Qs - FL.Qd}. Solo se compran ${FL.Q} mil.</p>
      ${surpTable([["sin control", M.CS0, M.PS0, '–', 0], [`ceiling ${usd(M.CTL.ceil)}`, CE.cs, CE.ps, '–', CE.dwl], [`floor ${usd(M.CTL.floor)}`, FL.cs, FL.ps, '–', FL.dwl]])}
      <p>El precio máximo ayuda a los compradores que aún consiguen una rebanada (el excedente del consumidor sube de $${M.CS0} a $${g(CE.cs)} mil) a costa de los vendedores, y las rebanadas entre ${CE.Q} y ${E0.Q} mil se pierden: una pérdida de peso muerto de $${g(CE.dwl)} mil. El precio mínimo mueve el excedente en sentido contrario, y pierde $${g(FL.dwl)} mil. (La tabla supone que las rebanadas van a los compradores que más las valoran; las filas y la suerte hacen que un precio máximo cueste más.)</p>
      <p>Aplicado a un mercado que ya produce la cantidad eficiente, un control de precios, un control de cantidades, un impuesto o un subsidio solo pueden <b>reducir</b> la eficiencia en la asignación. La pérdida de peso muerto es esa pérdida, que cargan juntos compradores y vendedores.</p>`,
    cam: cam1('control'), lit: 'ctlgap', look: {}, scene: 'control',
    fig: "Un precio máximo, luego uno mínimo",
  },
  {
    kicker: '2.8', title: "Impuestos", sub: "un impuesto por unidad y su pérdida de peso muerto",
    body: `
      <p class="lede">Un <b>impuesto</b> especial <b>por unidad</b> abre una cuña entre el precio que pagan los compradores y el que se quedan los vendedores. Los impuestos cambian los incentivos: aquí desplazan la oferta.</p>
      <p>Pon un impuesto de ${usd(M.TAX.t)} por rebanada a los vendedores. Para ofrecer cualquier cantidad ahora necesitan ${usd(M.TAX.t)} más, así que la oferta se desplaza <b>hacia arriba</b> en el monto del impuesto. El nuevo equilibrio está donde la curva desplazada corta la demanda:</p>
      <ul>
        <li>la cantidad baja de ${E0.Q} a ${g(TX.Q)} mil;</li>
        <li>los compradores pagan <i>P</i><sub>b</sub> = ${usd(TX.Pb)}, leído en la demanda;</li>
        <li>los vendedores se quedan con <i>P</i><sub>s</sub> = ${usd(TX.Pb)} − ${usd(M.TAX.t)} = ${usd(TX.Ps)}, leído en la oferta original.</li>
      </ul>
      <p>La <b>recaudación fiscal</b> = impuesto × cantidad = ${usd(M.TAX.t)} × ${g(TX.Q)} mil = $${g(TX.gov)} mil, el rectángulo entre los dos precios. El triángulo rojo es la pérdida de peso muerto: ½ × ${M.TAX.t} × (${E0.Q} − ${g(TX.Q)}) = $${g(TX.dwl)} mil.</p>
      ${surpTable([["sin impuesto", M.CS0, M.PS0, '–', 0], [`tax ${usd(M.TAX.t)}`, TX.cs, TX.ps, `+$${g(TX.gov)}`, TX.dwl]])}
      <p>Compruébalo: ${g(TX.cs)} + ${g(TX.ps)} + ${g(TX.gov)} + ${g(TX.dwl)} = ${g(TX.cs + TX.ps + TX.gov + TX.dwl)}, el antiguo excedente total. Los compradores y vendedores pierden más de lo que recauda el gobierno.</p>
      <p>Un impuesto a los compradores en cambio desplaza la demanda hacia abajo en ${usd(M.TAX.t)} y da la misma cantidad, los mismos dos precios y las mismas áreas. Quién firma el cheque no decide quién paga.</p>`,
    cam: cam1('tax'), lit: 'taxs', look: {}, scene: 'tax',
    fig: "La cuña",
  },
  {
    kicker: '2.8', title: "Incidencia de un impuesto", sub: "el lado menos elástico paga más",
    body: `
      <p class="lede">La <b>incidencia</b> de un impuesto, quién carga con él, depende de las elasticidades de la demanda y la oferta. El lado que responde menos al precio, el menos elástico, carga con más del impuesto.</p>
      <p>En el mercado de pizza, del impuesto de ${usd(M.TAX.t)} los compradores pagan ${usd(TX.Pb - E0.P)} más (${usd(E0.P)} → ${usd(TX.Pb)}) y los vendedores se quedan con ${usd(E0.P - TX.Ps)} menos (${usd(E0.P)} → ${usd(TX.Ps)}). Aquí la oferta es la curva más plana, más elástica, así que los compradores cargan con la parte mayor.</p>
      <p>La figura pone el mismo impuesto de ${usd(M.INCID.t)} en dos mercados que parten del mismo punto:</p>
      <ul>
        <li><b>Demanda inelástica</b> (izquierda): los compradores tienen pocos sustitutos y siguen comprando. Pagan ${usd(M.INC_EQ[0].Pb - E0.P)} de él; los vendedores ${usd(E0.P - M.INC_EQ[0].Ps)}.</li>
        <li><b>Demanda elástica</b> (derecha): los compradores se cambian con facilidad, y los vendedores, que no pueden, absorben ${usd(E0.P - M.INC_EQ[1].Ps)}; los compradores pagan ${usd(M.INC_EQ[1].Pb - E0.P)}.</li>
      </ul>
      <p>En los extremos, una demanda perfectamente inelástica pone todo el impuesto en los compradores, y una oferta perfectamente inelástica todo el impuesto en los vendedores; en ambos casos la cantidad no baja y <b>no hay pérdida de peso muerto</b>. Por eso los gobiernos gravan bienes como la gasolina y los cigarros: una demanda inelástica genera recaudación con poca pérdida de intercambios.</p>
      <p>Los subsidios se reparten igual: el lado menos elástico recibe más del beneficio.</p>`,
    cam: { target: [ST.incid - 0.7, 0.2, 0], az: -3, el: 3, dist: 37 }, lit: 'shares', look: {}, scene: 'incid',
    fig: "El mismo impuesto, repartido de dos formas",
  },
  {
    kicker: '2.8', title: "Subsidios y cuotas", sub: "demasiado y muy poco",
    body: `
      <p class="lede">Un <b>subsidio por unidad</b> paga a los vendedores por cada unidad, desplazando la oferta hacia abajo (a la derecha) en el monto del subsidio. Una <b>cuota</b> limita la cantidad que se puede vender.</p>
      <p>Un subsidio de ${usd(M.SUBQ.s)} por rebanada: la cantidad sube a ${g(SB.Q)} mil, los compradores pagan ${usd(SB.Pb)} y los vendedores reciben ${usd(SB.Ps)}. Le cuesta al gobierno ${usd(M.SUBQ.s)} × ${g(SB.Q)} = $${g(-SB.gov)} mil, un costo de la política así como la recaudación fiscal era una ganancia.</p>
      <p>El excedente del consumidor sube a $${g(SB.cs)} y el del productor a $${g(SB.ps)} mil: juntos $${g(SB.cs + SB.ps - M.TS0)} mil más, menos que los $${g(-SB.gov)} mil gastados. La diferencia, $${g(SB.dwl)} mil, es la pérdida de peso muerto: las rebanadas posteriores a ${E0.Q} cuestan más de producir de lo que los compradores las valoran.</p>
      <p>Una cuota de ${M.SUBQ.quota} mil rebanadas: los compradores suben el precio a ${usd(QT.Pb)}, el precio al que quieren solo ${QT.Q}; los vendedores ofrecerían esa cantidad por ${usd(QT.Ps)}. La diferencia por la cantidad, $${g(QT.rent)} mil, va a quien tiene el derecho de vender, como <b>renta de la cuota</b>. La pérdida de peso muerto es de $${g(QT.dwl)} mil, igual que la del impuesto de ${usd(M.TAX.t)}, pues elimina las mismas rebanadas.</p>
      ${surpTable([['subsidy', SB.cs, SB.ps, `−$${g(-SB.gov)}`, SB.dwl], ['quota', QT.cs, QT.ps, '–', QT.dwl]])}
      <p>AP pregunta qué hace una cuota a la cantidad, al precio y al excedente; no te pide graficar una.</p>`,
    cam: cam1('subq'), lit: 'sub', look: {}, scene: 'subq',
    fig: "Un subsidio, luego una cuota",
  },
  {
    kicker: '2.9', title: "Comercio internacional", sub: "el precio mundial, importaciones y exportaciones",
    body: `
      <p class="lede">Abierto al comercio, un país pequeño toma el <b>precio mundial</b> como dado: puede comprar o vender cualquier cantidad a ese precio. La diferencia entre la cantidad demandada y la ofrecida en el país se cubre con el comercio.</p>
      <p>Cerrado al comercio, el mercado de pizza se fija en ${usd(E0.P)}. Ahora un precio mundial de ${usd(M.TRD.pw)}, por debajo de él: el precio interno baja a ${usd(M.TRD.pw)}. Los compradores quieren ${FR.Qd} mil, los vendedores nacionales producen solo ${FR.Qs}, y las <b>importaciones</b> son ${FR.imp} mil.</p>
      <p>Con un precio mundial de ${usd(M.TRD.hi)}, por encima de ${usd(E0.P)}, el precio sube hasta él: los vendedores nacionales producen ${EX.Qs}, los compradores toman ${EX.Qd}, y el país <b>exporta</b> ${-EX.imp}.</p>
      ${surpTable([['closed', M.CS0, M.PS0, '–', '–'], [`importaciones a ${usd(M.TRD.pw)}`, FR.cs, FR.ps, '–', '–'], [`exportaciones a ${usd(M.TRD.hi)}`, EX.cs, EX.ps, '–', '–']])}
      <p>Al importar, los compradores ganan más de lo que pierden los vendedores nacionales: el excedente total sube de $${M.TS0} a $${g(FR.ts)} mil. Al exportar, los vendedores ganan más de lo que pierden los compradores: $${g(EX.ts)} mil. En ambos casos el país en su conjunto gana, aunque un lado del mercado pierde. Por eso se disputa la política comercial.</p>`,
    cam: cam1('trade'), lit: 'imports', look: {}, scene: 'trade',
    fig: "Importaciones, un arancel, exportaciones",
  },
  {
    kicker: '2.9', title: "Aranceles y cuotas", sub: "proteger a los vendedores nacionales, con un costo",
    body: `
      <p class="lede">Un <b>arancel</b> es un impuesto a las importaciones; una <b>cuota</b> de importación es un límite a su cantidad. Ambos elevan el precio interno, ayudan a los vendedores nacionales y les cuestan a los compradores más de lo que ayudan.</p>
      <p>Un arancel de ${usd(M.TRD.tariff)} sobre el precio mundial de ${usd(M.TRD.pw)} eleva el precio interno a ${usd(tariffP)}. La producción nacional sube de ${FR.Qs} a ${TF.Qs}; el consumo baja de ${FR.Qd} a ${TF.Qd}; las importaciones bajan de ${FR.imp} a ${TF.imp}.</p>
      ${surpTable([["libre comercio", FR.cs, FR.ps, '–', '–'], [`tariff ${usd(M.TRD.tariff)}`, TF.cs, TF.ps, `+$${g(TF.gov)}`, M.TARIFF_DWL]])}
      <ul>
        <li>El excedente del consumidor baja $${g(FR.cs - TF.cs)} mil.</li>
        <li>El excedente del productor sube $${g(TF.ps - FR.ps)} mil.</li>
        <li>El gobierno recauda ${usd(M.TRD.tariff)} × ${TF.imp} importaciones = $${g(TF.gov)} mil.</li>
        <li>Los dos triángulos rojos se pierden: $${g(dwlMake)} mil por producir en el país rebanadas que cuestan más que el precio mundial, y $${g(dwlBuy)} mil por rebanadas que los compradores ya no compran. Pérdida de peso muerto de $${g(M.TARIFF_DWL)} mil.</li>
      </ul>
      <p>Una cuota de importación de ${TF.imp} mil subiría el precio al mismo ${usd(tariffP)}, con el mismo cambio en las cantidades y en el excedente del consumidor y total. La diferencia: el rectángulo de $${g(TF.gov)} mil no va al gobierno sino a quien tiene las licencias de importación.</p>`,
    cam: cam1('trade', 4, 5), lit: 'tariff', look: {}, scene: 'trade',
    fig: "Lo que cuesta un arancel",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const demP = s => M.demP(M.clk(s, 'demand'));
const sup = s => M.supAt(M.clk(s, 'supply'));
const ped = s => M.pedAt(M.clk(s, 'ped'));
const trp = s => M.trP(M.clk(s, 'tr'));
const sq = s => M.surpQ(M.clk(s, 'surplus'));
const eq = s => M.effQ(M.clk(s, 'eff'));
const ctl = s => M.control(M.ctlAt(M.clk(s, 'control')).P);
const tw = s => M.wedge(M.TAX.t * M.taxG(M.clk(s, 'tax')));
const trd = s => { const t = M.trdAt(M.clk(s, 'trade')); return M.open(t.P, t.pw); };
const chgFacts = i => s => { const e = M.chgAt(M.clk(s, 'change'), i); return [["elasticidad de la oferta en P*", g(M.CHG_PES[i])], ["precio actual", usd(e.P)], ["termina en", `${usd(M.CHG_EQ[i].P)}, ${g(M.CHG_EQ[i].Q)} mil`]]; };
export const PLATES = {
  groups: { text: `Dos grupos de compradores, cada uno con su propia demanda: ${G[0].name} (Qd = ${G[0].a} − ${G[0].b}P) y ${G[1].name} (Qd = ${G[1].a} − ${G[1].b}P).`, facts: s => G.map((x, i) => [x.name, `${M.qg(i, demP(s)).toFixed(0)} thousand`]) },
  mdemand: { text: `Demanda de mercado: con cada precio, la suma de las cantidades de los grupos. Qd = ${MK.a} − ${MK.b}P.`, facts: s => [['price', usd(demP(s))], ["cantidad demandada", `${M.qd(demP(s)).toFixed(0)} thousand`]] },
  sum: { text: "Suma horizontal: fija el precio, suma las cantidades en horizontal. El rojo es la cantidad de los estudiantes, el azul la de los oficinistas.", facts: s => [['price', usd(demP(s))], ['sum', `${M.qg(0, demP(s)).toFixed(0)} + ${M.qg(1, demP(s)).toFixed(0)} = ${M.qd(demP(s)).toFixed(0)}`]] },
  d0: { text: "La demanda original de rebanadas de pizza.", facts: () => [[`at ${usd(E0.P)}`, `${E0.Q} thousand`]] },
  d1: { text: "Demanda después de que cambia un determinante: gustos, ingreso, precios de bienes relacionados, expectativas o número de compradores.", facts: s => { const e = M.dshAt(M.clk(s, 'dshift')); return [['cause', M.DSH.cases[e.k][1]], ["desplazada en", `${e.sh.toFixed(0)} thousand`]]; } },
  atp: { text: `La cantidad demandada a ${usd(E0.P)}: el precio no ha cambiado; la demanda sí.`, facts: s => [[`at ${usd(E0.P)}`, `${M.qd(E0.P, M.dshAt(M.clk(s, 'dshift')).sh).toFixed(0)} thousand`]] },
  s0: { text: `La oferta original: Qs = ${MK.d}P − ${-MK.c}.`, facts: () => supP.map(p => [usd(p), `${M.qs(p)} thousand`]) },
  s1: { text: "Oferta después de que cambia un determinante: precios de insumos, tecnología, número de vendedores, impuestos y subsidios, precios de otros bienes o expectativas.", facts: s => [["desplazada en", `${sup(s).shift.toFixed(0)} thousand`]] },
  spt: { text: "Precio y cantidad ofrecida: un punto de la curva de oferta.", facts: s => [['price', usd(sup(s).P)], ["cantidad ofrecida", `${M.qs(sup(s).P, sup(s).shift).toFixed(0)} thousand`]] },
  elastic: { text: `La mitad superior de una recta de demanda: por encima de ${usd(M.PUNIT)} la demanda es elástica.`, facts: () => [[`$${b1} → $${b2}`, `|E| = ${g(M.PED_E[2])}`]] },
  inelastic: { text: `La mitad inferior: por debajo de ${usd(M.PUNIT)} la demanda es inelástica, aunque la pendiente es la misma.`, facts: () => [[`$${a1} → $${a2}`, `|E| = ${g(M.PED_E[0])}`]] },
  unit: { text: "El punto medio de una recta de demanda, donde la demanda tiene elasticidad unitaria y el ingreso total es máximo.", facts: () => [['price', usd(M.PUNIT)], ['quantity', `${M.qd(M.PUNIT)} thousand`], ["ingreso total", `$${M.TRMAX} mil`]] },
  step: { text: "Un alza de precio de $1, medida con la fórmula del punto medio: el cambio en la cantidad sobre la cantidad promedio, dividido entre el cambio en el precio sobre el precio promedio.", facts: s => { const e = ped(s); return [['price', `$${e.P1} → $${e.P2}`], ['quantity', `${M.qd(e.P1)} → ${M.qd(e.P2)}`], ['|E|', `${g(M.PED_E[e.k])}: ${M.ELAS(M.PED_E[e.k])}`]]; } },
  trd: { text: `La demanda de rebanadas de pizza: Qd = ${MK.a} − ${MK.b}P.`, facts: s => [['price', usd(trp(s))], ['quantity', `${M.qd(trp(s)).toFixed(0)} thousand`]] },
  trrect: { text: "Ingreso total, el rectángulo bajo el precio hasta la cantidad vendida: precio × cantidad.", facts: s => [["P × Q", `${usd(trp(s))} × ${M.qd(trp(s)).toFixed(0)}`], ['TR', `$${M.TR(trp(s)).toFixed(0)} mil`]] },
  trcurve: { text: "Ingreso total con cada cantidad: sube por el tramo elástico, alcanza su máximo donde la demanda tiene elasticidad unitaria y baja por el tramo inelástico.", facts: s => [["TR actual", `$${M.TR(trp(s)).toFixed(0)} mil`], ['maximum', `$${M.TRMAX} mil a ${usd(M.PUNIT)}`]] },
  unitray: { text: "Una recta que pasa por el origen: a lo largo de ella, la cantidad ofrecida cambia en proporción al precio. Elasticidad unitaria en todas partes.", facts: () => [['elasticity', '1']] },
  pivot: { text: "Una recta de oferta que pasa por un punto y gira. Más empinada es menos elástica en ese punto; vertical es perfectamente inelástica, horizontal perfectamente elástica.", facts: s => { const e = M.pesAt(M.clk(s, 'pes')).e; return [["Es en el punto", e === Infinity ? '∞' : g(e)]]; } },
  pespt: { text: "El punto donde se mide la elasticidad de cada recta de oferta.", facts: () => [['Q', `${E0.Q} thousand`], ['P', usd(E0.P)], ["la oferta propia del mercado de pizza aquí", g(M.PES_MKT)]] },
  income: { text: `Elasticidades ingreso de una encuesta hipotética después de un alza de ${M.INC.dI}% en el ingreso. Positiva: normal. Negativa: inferior. Mayor que 1: de lujo.`, facts: () => M.INC.goods.map(([n], i) => [n, g(M.INC_E[i])]) },
  cross: { text: `Elasticidades cruzadas con ${M.CROSS.of}, después de que su precio sube ${M.CROSS.dP}%. Positiva: sustitutos. Negativa: complementos. Cero: no relacionados.`, facts: () => M.CROSS.goods.map(([n], i) => [n, g(M.CROSS_E[i])]) },
  mkt: { text: `Demanda (Qd = ${MK.a} − ${MK.b}P) y oferta (Qs = ${MK.d}P − ${-MK.c}) de rebanadas de pizza.`, facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} thousand`]] },
  cs: { text: "Excedente del consumidor: por cada rebanada, lo máximo que pagaría un comprador (la altura de la demanda) menos el precio. La línea roja es el de una rebanada.", facts: s => [['slice', `${sq(s).toFixed(0)} thousand`], ["lo que vale para su comprador", usd(M.pd(sq(s)))], ["CS hasta ahora", `$${M.csAt(sq(s), E0.P).toFixed(0)} mil`], ["en total", `$${M.CS0} mil`]] },
  ps: { text: "Excedente del productor: por cada rebanada, el precio menos lo mínimo que aceptaría un vendedor (la altura de la oferta). La línea azul es el de una rebanada.", facts: s => [['slice', `${sq(s).toFixed(0)} thousand`], ["lo que cuesta a su vendedor", usd(M.ps(sq(s)))], ["PS hasta ahora", `$${M.psAt(sq(s), E0.P).toFixed(0)} mil`], ["en total", `$${M.PS0} mil`]] },
  eqpt: { text: "Equilibrio: la cantidad demandada es igual a la cantidad ofrecida, y el mercado se vacía.", facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} thousand`]] },
  effmkt: { text: "La demanda leída como beneficio marginal, la oferta como costo marginal.", facts: () => [["MB = MC en", `${E0.Q} thousand`]] },
  ts: { text: "Excedente total: excedente del consumidor más del productor, la diferencia entre las curvas en cada rebanada intercambiada.", facts: s => [['quantity', `${eq(s).toFixed(0)} thousand`], ["excedente total", `$${M.tsAt(eq(s)).toFixed(0)} mil`], ["el máximo posible", `$${M.TS0} mil`]] },
  dwl: { text: "Pérdida de peso muerto: excedente que nadie obtiene, por intercambiar menos rebanadas que Q* (a su izquierda) o más (a su derecha).", facts: s => [['quantity', `${eq(s).toFixed(0)} thousand`], ["pérdida de peso muerto", `$${(M.TS0 - M.tsAt(eq(s))).toFixed(0)} mil`]] },
  qline: { text: "La cantidad intercambiada, alejada del equilibrio y de regreso.", facts: s => [['Q', `${eq(s).toFixed(0)} thousand`]] },
  shortage: { text: `Después de que la demanda sube ${M.CHG.by} mil, la escasez al precio anterior se cierra: los compradores suben el precio.`, facts: s => [0, 1].map(i => { const e = M.chgAt(M.clk(s, 'change'), i); return [i ? "oferta inelástica" : "oferta elástica", `escasez ${Math.max(0, e.Qd - e.Qs).toFixed(0)} a ${usd(e.P)}`]; }) },
  chg0: { text: "Un mercado con oferta elástica: los vendedores amplían la producción con facilidad, así que un aumento de la demanda sube mucho la cantidad y poco el precio.", facts: chgFacts(0) },
  chg1: { text: "Un mercado con oferta inelástica: la producción es difícil de ampliar, así que un aumento de la demanda sube mucho el precio y poco la cantidad.", facts: chgFacts(1) },
  ctlmkt: { text: "Demanda y oferta de rebanadas de pizza.", facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} thousand`]] },
  ctlsurp: { text: "Excedente del consumidor (azul) y del productor (gris) en las rebanadas que aún se intercambian al precio legal.", facts: s => [['CS', `$${g(ctl(s).cs)} mil`], ['PS', `$${g(ctl(s).ps)} mil`]] },
  ctldwl: { text: "Pérdida de peso muerto: rebanadas que los compradores valoran por encima de su costo y que el precio legal impide intercambiar.", facts: s => [['DWL', `$${g(ctl(s).dwl)} mil`]] },
  ctl: { text: "El precio legal: un máximo por debajo de P* (vinculante), luego un mínimo por encima (vinculante).", facts: s => [['price', usd(ctl(s).P)], ["cantidad demandada", g(ctl(s).Qd)], ["cantidad ofrecida", g(ctl(s).Qs)]] },
  ctlgap: { text: "La brecha que mantiene abierta el precio legal: una escasez bajo un precio máximo, un excedente de oferta sobre un precio mínimo. El precio no puede moverse para cerrarla.", facts: s => { const c = ctl(s), d = c.Qd - c.Qs; return [[d > 0 ? 'shortage' : d < 0 ? 'surplus' : 'gap', `${g(Math.abs(d))} thousand`]]; } },
  taxmkt: { text: "Demanda y oferta antes del impuesto.", facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} thousand`]] },
  taxs: { text: `La oferta más el impuesto: el precio que los vendedores necesitan para ofrecer cada cantidad, más ${usd(M.TAX.t)}.`, facts: s => { const w = tw(s); return [["impuesto actual", usd(w.t)], ["pagan los compradores", usd(w.Pb)], ["se quedan los vendedores", usd(w.Ps)], ['quantity', `${g(w.Q)} thousand`]]; } },
  taxsurp: { text: "Lo que se quedan los compradores (azul) y los vendedores (gris) después del impuesto.", facts: s => [['CS', `$${g(tw(s).cs)} mil`], ['PS', `$${g(tw(s).ps)} mil`]] },
  taxrev: { text: "Recaudación fiscal: el impuesto por la cantidad que aún se vende, entre el precio que pagan los compradores y el que se quedan los vendedores.", facts: s => [['revenue', `$${g(tw(s).gov)} mil`]] },
  taxdwl: { text: "Pérdida de peso muerto: los intercambios que el impuesto detiene, que valen más para los compradores de lo que cuestan a los vendedores.", facts: s => [['DWL', `$${g(tw(s).dwl)} mil`]] },
  shares: { text: "El impuesto se divide en el alza de lo que pagan los compradores (rojo) y la baja de lo que se quedan los vendedores (azul). El lado menos elástico carga con más.", facts: () => M.INCID.cases.map((c, i) => [c.name, `compradores ${usd(M.INC_EQ[i].Pb - E0.P)}, vendedores ${usd(E0.P - M.INC_EQ[i].Ps)}`]) },
  inc0: { text: "Demanda empinada: los compradores casi no reducen su compra cuando sube el precio.", facts: () => [["pagan los compradores", usd(M.INC_EQ[0].Pb)], ["se quedan los vendedores", usd(M.INC_EQ[0].Ps)]] },
  inc1: { text: "Demanda plana: los compradores reducen mucho su compra, así que el precio que pagan apenas sube.", facts: () => [["pagan los compradores", usd(M.INC_EQ[1].Pb)], ["se quedan los vendedores", usd(M.INC_EQ[1].Ps)]] },
  sqmkt: { text: "Demanda y oferta de rebanadas de pizza.", facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} thousand`]] },
  sub: { text: `Un subsidio de ${usd(M.SUBQ.s)} por rebanada: la oferta baja en ese monto. El rectángulo oscuro es lo que paga el gobierno.`, facts: () => [['quantity', `${g(SB.Q)} thousand`], ["pagan los compradores", usd(SB.Pb)], ["los vendedores reciben", usd(SB.Ps)], ['cost', `$${g(-SB.gov)} mil`]] },
  quota: { text: `Una cuota de ${M.SUBQ.quota} mil rebanadas. El rectángulo oscuro es la renta de la cuota, para quien pueda vender.`, facts: () => [["pagan los compradores", usd(QT.Pb)], ["los vendedores aceptarían", usd(QT.Ps)], ["renta de la cuota", `$${g(QT.rent)} mil`]] },
  sqdwl: { text: "Pérdida de peso muerto: con el subsidio, rebanadas que cuestan más de lo que los compradores las valoran; con la cuota, rebanadas que valdría la pena producir y no se producen.", facts: () => [['subsidy', `$${g(SB.dwl)} mil`], ['quota', `$${g(QT.dwl)} mil`]] },
  trdmkt: { text: "Demanda y oferta internas, como antes del comercio.", facts: () => [["P* cerrado", usd(E0.P)], ["Q* cerrado", `${E0.Q} thousand`]] },
  world: { text: "El precio mundial: un país pequeño lo toma como dado. Con un arancel, el precio interno es el precio mundial más el arancel.", facts: s => { const t = M.trdAt(M.clk(s, 'trade')); return [["precio mundial", usd(t.pw)], ["precio interno", usd(t.P)]]; } },
  tsurp: { text: "Excedente del consumidor (azul) y del productor (gris) internos al precio actual.", facts: s => [['CS', `$${g(trd(s).cs)} mil`], ['PS', `$${g(trd(s).ps)} mil`]] },
  imports: { text: "Al precio mundial, la diferencia entre la cantidad demandada y la ofrecida internamente: importaciones por debajo del precio de mercado cerrado, exportaciones por encima.", facts: s => { const o = trd(s); return [["cantidad demandada", g(o.Qd)], ["cantidad ofrecida", g(o.Qs)], [o.imp >= 0 ? 'imports' : 'exports', g(Math.abs(o.imp))]]; } },
  tariff: { text: "El rectángulo de recaudación del arancel y sus dos triángulos de pérdida de peso muerto.", facts: () => [['revenue', `$${g(TF.gov)} mil`], ["pérdida de peso muerto, producción", `$${g(dwlMake)} mil`], ["pérdida de peso muerto, consumo", `$${g(dwlBuy)} mil`]] },
};
