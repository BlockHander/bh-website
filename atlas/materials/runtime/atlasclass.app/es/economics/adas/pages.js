// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const E = M.E, YF = E.YF, P0 = E.P0;
const n0 = v => Math.abs(v) < 1e-9 ? '0' : (v < 0 ? '−' : '') + Math.abs(v).toFixed(0);
const n1 = v => (v < 0 ? '−' : '') + (+Math.abs(v).toFixed(1)).toString();
const LO = M.LOW, HI = M.HIGH, ST2 = M.STAG, BOON = M.BOON, LR2 = M.LR2, B2 = M.BOOM2;
const KS = M.KS.toFixed(0), KT = n0(M.KT), MPC = M.MPC.toFixed(1), MPS = M.MPS.toFixed(1);
const D = p => M.demand(p);
// real GDP demanded at three price levels, part by part
const demandTable = `<table class="data"><tr><th>nivel de precios</th><th>C</th><th>I</th><th>G</th><th>NX</th><th>PIB real demandado</th></tr>
  ${[M.WHY.lo, P0, M.WHY.hi].map(p => `<tr><td>${p}</td><td>${D(p).C.toFixed(0)}</td><td>${D(p).I.toFixed(0)}</td><td>${D(p).G}</td><td>${D(p).NX.toFixed(1)}</td><td>${M.yOf(p).toFixed(0)}</td></tr>`).join('')}</table>`;
const rounds = (r, k) => Array.from({ length: k }, (_, i) => n1(r(i))).join(' + ');

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Ingreso nacional y determinación de precios", sub: "demanda agregada y oferta agregada",
    body: `
      <p class="lede">¿Qué determina el producto total de la economía y su nivel de precios, y qué los aleja de donde deberían estar?</p>
      <p>El <b>modelo DA–OA</b> responde con tres curvas en una gráfica: el <b>nivel de precios</b> en el eje vertical y el <b>PIB real</b> en el horizontal. La <b>demanda agregada</b> (AD) es lo que todos juntos quieren comprar a cada nivel de precios; la <b>oferta agregada de corto plazo</b> (SRAS) es lo que producen las empresas a cada nivel de precios mientras los salarios están fijos; la <b>oferta agregada de largo plazo</b> (LRAS) está en el <b>producto de pleno empleo</b>.</p>
      <p>La figura muestra una economía hipotética con un producto de pleno empleo de $${YF} mil millones. El gasto cae y la AD se desplaza a la izquierda: el equilibrio baja por la SRAS hasta $${LO.y} mil millones, y el tramo rojo es una <b>brecha recesiva</b> de $${n0(-LO.gap)} mil millones. El gasto se recupera y luego se pasa: el producto sube más allá del pleno empleo hasta $${HI.y} mil millones, una <b>brecha inflacionaria</b>.</p>
      <p>El capítulo construye cada curva (3.1–3.4), las junta (3.5–3.6), muestra cómo la economía cierra una brecha por sí sola en el largo plazo (3.7) y cómo el gasto público y los impuestos pueden cerrarla antes (3.8–3.9). En el examen dibujarás esta gráfica más que cualquier otra.</p>`,
    cam: { target: [ST.open + 0.4, 0.1, 0], az: -16, el: 9, dist: 34 }, lit: 'gap', look: {}, scene: 'open',
    fig: "Demanda y oferta agregadas",
  },
  {
    kicker: '3.1', title: "Demanda agregada", sub: "por qué la curva tiene pendiente negativa",
    body: `
      <p class="lede">La <b>demanda agregada</b> es la cantidad total de PIB real que los hogares, las empresas, el gobierno y los extranjeros quieren comprar a cada nivel de precios: <i>C</i> + <i>I</i> + <i>G</i> + <i>NX</i>.</p>
      <p>La AD tiene pendiente negativa, pero no por la misma razón que la demanda de un solo producto: no hay un sustituto más barato para <i>todo</i>. Tres efectos hacen que el gasto baje cuando sube todo el nivel de precios:</p>
      <ul>
        <li><b>Efecto riqueza real.</b> Un nivel de precios más alto reduce lo que se puede comprar con el dinero y los ahorros, así que la gente consume menos (<i>C</i> baja).</li>
        <li><b>Efecto de la tasa de interés.</b> Con precios más altos se necesita más dinero para las mismas compras; se pide más prestado y se presta menos, así que suben las tasas de interés y baja el gasto sensible a ellas (sobre todo <i>I</i>).</li>
        <li><b>Efecto del tipo de cambio</b> (efecto de las compras al exterior). Los bienes nacionales se encarecen frente a los extranjeros, así que las exportaciones bajan y las importaciones suben (<i>NX</i> baja).</li>
      </ul>
      <p>En la economía hipotética (en miles de millones de $):</p>
      ${demandTable}
      <p>El punto rojo se desliza a lo largo de la AD: un cambio en el nivel de precios es un <b>movimiento a lo largo</b> de la AD, nunca un desplazamiento de ella.</p>`,
    cam: { target: [ST.why + 0.2, -0.6, 0], az: -8, el: 6, dist: 40 }, lit: 'spend', look: {}, scene: 'why',
    fig: "El gasto responde al nivel de precios",
  },
  {
    kicker: '3.1', title: "Qué desplaza la demanda agregada", sub: "un cambio en el gasto a cada nivel de precios",
    body: `
      <p class="lede">La AD <b>se desplaza</b> cuando cambia <i>C</i>, <i>I</i>, <i>G</i> o <i>NX</i> por cualquier motivo distinto del nivel de precios.</p>
      <ul>
        <li><b>Consumo</b>: riqueza de los hogares (precios de acciones y viviendas), confianza y expectativas de los consumidores, deuda de los hogares, impuestos sobre el ingreso personal y pagos de transferencia.</li>
        <li><b>Inversión</b>: tasas de interés (fijadas por el mercado de dinero, capítulo 4), confianza empresarial y utilidades esperadas, impuestos a las empresas, nueva tecnología, cuánta capacidad ociosa tienen las empresas.</li>
        <li><b>Compras del gobierno</b>: gasto en bienes y servicios de todos los niveles de gobierno.</li>
        <li><b>Exportaciones netas</b>: ingreso en el exterior (socios comerciales más ricos compran más de nuestras exportaciones), tipos de cambio (un dólar más fuerte reduce <i>NX</i>), gustos.</li>
      </ul>
      <p>Más gasto a cada nivel de precios mueve la AD a la <b>derecha</b>; menos gasto la mueve a la <b>izquierda</b>. En la figura la AD se mueve $${M.SHIFT} mil millones en cada sentido: a la izquierda, como cuando la caída de la confianza reduce el consumo y la inversión, y a la derecha, como en un auge del gasto.</p>
      <p>Cuidado con las palabras de dirección: un dólar más fuerte es una <i>disminución</i> de la AD; tasas de interés más bajas, un <i>aumento</i>.</p>`,
    cam: { target: [ST.open + 0.6, 0.1, 0], az: -4, el: 4, dist: 30 }, lit: 'ad', look: {}, scene: 'open',
    fig: "AD se desplaza a la izquierda y a la derecha",
  },
  {
    kicker: '3.2', title: "El multiplicador del gasto", sub: "un dólar de gasto nuevo se convierte en varios de ingreso",
    body: `
      <p class="lede">El gasto nuevo es ingreso de alguien. Esa persona gasta una parte, que es ingreso de alguien más, y así sucesivamente: el gasto total aumenta en un múltiplo del cambio inicial.</p>
      <p>La <b>propensión marginal a consumir</b>, PMC = Δ<i>C</i>/Δ<i>DI</i>, es la parte de cada dólar adicional de ingreso disponible que se gasta; la <b>propensión marginal a ahorrar</b>, PMA, es la parte que se ahorra. Cada dólar adicional es una cosa o la otra, así que PMC + PMA = 1.</p>
      <p>Con PMC = ${MPC}, el gobierno compra $${M.DG} mil millones más. Las rondas de gasto, en la figura como barras:</p>
      <p class="data">${rounds(M.roundG, 5)} + …</p>
      <p>Cada una es ${MPC} de la anterior. Apiladas, se acercan a</p>
      <div class="eq">Δ PIB real = Δ<i>G</i> × 1/(1 − PMC) = ${M.DG} × ${KS} = ${M.DY_G.toFixed(0)}</div>
      <p>El <b>multiplicador del gasto</b> es 1/(1 − PMC) = 1/PMA = ${KS}. Se aplica a cualquier cambio inicial del gasto: inversión, consumo o exportaciones netas, además de <i>G</i>. Una PMC mayor significa rondas posteriores mayores y un multiplicador mayor.</p>
      <p>El multiplicador da el desplazamiento de la AD: el cambio en el PIB real si el nivel de precios se quedara igual. Es el cambio <i>máximo</i> que puede tener el PIB real (3.8).</p>`,
    cam: { target: [ST.mult - 7.2, 0.2, 0], az: -6, el: 6, dist: 30 }, lit: 'gspend', look: {}, scene: 'mult',
    fig: "Cada ronda es la PMC por la anterior",
  },
  {
    kicker: '3.2', title: "Multiplicadores de impuestos y de presupuesto equilibrado", sub: "un cambio en impuestos empieza una ronda más pequeño",
    body: `
      <p class="lede">Un recorte de impuestos aumenta el ingreso disponible, no el gasto. Los hogares ahorran una parte antes de que empiece la primera ronda, así que su multiplicador es menor.</p>
      <p>Se recortan los impuestos en $${M.DT} mil millones con PMC = ${MPC}: los hogares gastan ${MPC} × ${M.DT} = $${(M.MPC * M.DT).toFixed(0)} mil millones y ahorran $${(M.MPS * M.DT).toFixed(0)} mil millones (gris). De ahí en adelante las rondas son como antes, así que el total es ${(M.MPC * M.DT).toFixed(0)} × ${KS} = $${M.DY_T.toFixed(0)} mil millones.</p>
      <div class="eq">multiplicador de impuestos = −PMC/(1 − PMC) = −PMC/PMA = −${MPC}/${MPS} = ${KT}</div>
      <p>Es negativo: un <i>aumento</i> de impuestos reduce el PIB real. Su valor absoluto siempre es una unidad menor que el multiplicador del gasto (${KS} frente a ${n0(-M.KT)}). Un cambio en los <b>pagos de transferencia</b> (seguro de desempleo, Seguro Social) funciona como un cambio de impuestos con el signo invertido: transferencias que suben $${M.DT} mil millones aumentan el PIB real en $${M.DY_T.toFixed(0)} mil millones.</p>
      <p><b>Presupuesto equilibrado.</b> Se aumentan <i>G</i> y los impuestos en los mismos $${M.DG} mil millones: +${M.DY_G.toFixed(0)} por el gasto, −${M.DY_T.toFixed(0)} por los impuestos, así que el PIB real sube $${M.DY_BB.toFixed(0)} mil millones, exactamente el cambio en <i>G</i>. El <b>multiplicador del presupuesto equilibrado</b> es 1.</p>`,
    cam: { target: [ST.mult + 5.6, 0.2, 0], az: 3, el: 6, dist: 44 }, lit: 'taxcut', look: {}, scene: 'mult',
    fig: "Una baja de impuestos, en parte ahorrada",
  },
  {
    kicker: '3.3', title: "Oferta agregada de corto plazo", sub: "los salarios rígidos hacen que tenga pendiente positiva",
    body: `
      <p class="lede">La <b>oferta agregada de corto plazo</b> es la cantidad de PIB real que producen las empresas a cada nivel de precios, en un periodo en que algunos precios de los insumos, sobre todo los salarios nominales, están fijos.</p>
      <p>Los salarios se fijan por contratos y cambian despacio: son <b>rígidos</b>. Cuando el nivel de precios sube de ${P0} a ${M.SR.hi}, las empresas venden a un precio mayor mientras el salario nominal sigue en ${M.W0}. Cada unidad es más rentable y el trabajo es más barato en relación con lo que produce (el <b>salario real</b> baja a ${M.realW(M.SR.hi).toFixed(1)}), así que las empresas contratan y producen más: $${M.srY(M.SR.hi).toFixed(0)} mil millones en lugar de $${YF} mil millones. Cuando los precios bajan, ocurre lo contrario.</p>
      <p>La SRAS <b>se desplaza</b> cuando cambia el costo de producir cualquier nivel de producción:</p>
      <ul>
        <li><b>Precios de los insumos</b>: salarios nominales, energía, materias primas. Costos más altos desplazan la SRAS a la izquierda.</li>
        <li><b>Productividad</b>: más producción por trabajador reduce el costo por unidad; la SRAS se desplaza a la derecha.</li>
        <li><b>Expectativas de inflación</b>: si los trabajadores esperan precios más altos, negocian salarios más altos; la SRAS se desplaza a la izquierda.</li>
        <li><b>Acción del gobierno sobre los productores</b>: impuestos a las empresas y regulación (izquierda), subsidios (derecha).</li>
      </ul>
      <p>Un desplazamiento repentino es un <b>choque de oferta</b> (3.6). Un desplazamiento a la izquierda es una <i>disminución</i> de la SRAS, aunque la curva se vea más alta.</p>`,
    cam: { target: [ST.sras + 0.2, 0.1, 0], az: -6, el: 6, dist: 42 }, lit: 'wages', look: {}, scene: 'sras',
    fig: "Los precios se mueven; el salario queda fijo",
  },
  {
    kicker: '3.4', title: "Oferta agregada de largo plazo", sub: "vertical en el producto de pleno empleo",
    body: `
      <p class="lede">En el largo plazo todos los precios, incluidos los salarios, tienen tiempo de ajustarse. Entonces el nivel de precios ya no cambia cuánto se produce: la <b>LRAS</b> es vertical.</p>
      <p>Su posición es la <b>producción de pleno empleo</b> (producción potencial, <i>Y</i><sub>F</sub>): lo que produce la economía con sus recursos y su tecnología cuando el desempleo está en su <b>tasa natural</b>. Aquí $${YF} mil millones. Si se duplican todos los precios y todos los salarios, las empresas no tienen razón para producir más.</p>
      <p>La LRAS y la <b>curva de posibilidades de producción</b> (capítulo 1) dicen lo mismo. Un punto sobre la PPC usa todos los recursos por completo: producción en la LRAS. Un punto dentro de la PPC deja recursos ociosos: producción a la izquierda de la LRAS, una brecha recesiva.</p>
      <p>Lo que desplaza la PPC hacia afuera desplaza la LRAS a la derecha: más o mejor <b>trabajo</b> (población, educación y capacitación: capital humano), más <b>capital físico</b>, mejor <b>tecnología</b>, más <b>recursos naturales</b>. En la figura, la producción potencial crece ${(100 * M.GROW).toFixed(0)}%, de $${YF} a $${M.YF2.toFixed(0)} mil millones. Esto es <b>crecimiento económico</b>; el capítulo 5 vuelve a sus causas.</p>
      <p>Los cambios en la AD o en la SRAS mueven la producción de corto plazo; solo los cambios en la capacidad de la economía mueven la LRAS.</p>`,
    cam: { target: [ST.lras - 0.2, 0.2, 0], az: -4, el: 5, dist: 50 }, lit: 'growth', look: {}, scene: 'lras',
    fig: "Crecimiento: la FPP se expande, LRAS a la derecha",
  },
  {
    kicker: '3.5', title: "Equilibrio en el modelo AD–AS", sub: "corto plazo y largo plazo, y la brecha de producción",
    body: `
      <p class="lede">El <b>equilibrio de corto plazo</b> está donde AD cruza SRAS: determina el nivel de precios y el PIB real. Cuando ese punto también está sobre LRAS, la economía está en <b>equilibrio de largo plazo</b>.</p>
      <p>La economía parte de ahí: nivel de precios ${P0}, PIB real $${YF} mil millones, desempleo en su tasa natural. Entonces:</p>
      <ul>
        <li>Producto de equilibrio <b>por debajo</b> de <i>Y</i><sub>F</sub>: una <b>brecha del producto</b> <b>recesiva</b> (negativa). Con $${LO.y} mil millones la brecha es ${LO.y} − ${YF} = −$${n0(-LO.gap)} mil millones, ${n0(-100 * LO.gap / YF)}% del potencial. El desempleo está por encima de la tasa natural.</li>
        <li>Producto de equilibrio <b>por encima</b> de <i>Y</i><sub>F</sub>: una brecha <b>inflacionaria</b> (positiva). Con $${HI.y} mil millones, +$${n0(HI.gap)} mil millones. El desempleo está por debajo de la tasa natural y los precios sufren presión al alza.</li>
      </ul>
      <p><b>Cómo dibujarlo en el examen.</b> Rotula los ejes (nivel de precios; PIB real o producto real), las curvas AD, SRAS y LRAS, y el nivel de precios y el producto de equilibrio en los ejes (PL<sub>1</sub>, <i>Y</i><sub>1</sub>), con <i>Y</i><sub>F</sub> bajo LRAS. Una brecha recesiva muestra <i>Y</i><sub>1</sub> a la izquierda de <i>Y</i><sub>F</sub>; una brecha inflacionaria, a la derecha.</p>`,
    cam: { target: [ST.open - 0.2, -0.4, 0], az: 8, el: 12, dist: 32 }, lit: 'gap', look: {}, scene: 'open',
    fig: "La brecha respecto al pleno empleo",
  },
  {
    kicker: '3.6', title: "Choques de demanda", sub: "la AD se mueve; los precios y la producción se mueven juntos",
    body: `
      <p class="lede">Cuando la AD se desplaza, el equilibrio se desliza a lo largo de la SRAS: el nivel de precios y el PIB real se mueven en la <b>misma</b> dirección.</p>
      <table class="data"><tr><th></th><th>nivel de precios</th><th>PIB real</th><th>desempleo</th></tr>
        <tr><td>AD a la izquierda (cae el gasto)</td><td>${P0} → ${LO.p}</td><td>${YF} → ${LO.y}</td><td>sube</td></tr>
        <tr><td>AD a la derecha (sube el gasto)</td><td>${P0} → ${HI.p}</td><td>${YF} → ${HI.y}</td><td>baja</td></tr></table>
      <p>Un aumento de la AD que empuja los precios al alza es <b>inflación de demanda</b>. Observa que la AD se movió $${M.SHIFT} mil millones, pero el PIB real solo $${n0(HI.gap)} mil millones: como la SRAS tiene pendiente positiva, parte del gasto adicional se va a precios más altos.</p>
      <p>Responde las preguntas de AD–AS como una cadena: el suceso → qué curva y hacia dónde → el nuevo nivel de precios, PIB real y desempleo. Caída de la bolsa de valores: baja la riqueza → baja el consumo → AD a la izquierda → nivel de precios baja, PIB real baja, desempleo sube.</p>
      <p>En el corto plazo, la inflación y el desempleo se mueven en direcciones opuestas después de un choque de demanda; el capítulo 5 lo dibuja como la curva de Phillips de corto plazo.</p>`,
    cam: { target: [ST.open + 0.2, 0, 0], az: -10, el: 5, dist: 31 }, lit: 'ad', look: {}, scene: 'open',
    fig: "Precios y producto, juntos",
  },
  {
    kicker: '3.6', title: "Choques de oferta", sub: "la SRAS se mueve; los precios y la producción se mueven en sentidos opuestos",
    body: `
      <p class="lede">Cuando la SRAS se desplaza, el equilibrio se desliza a lo largo de la AD: el nivel de precios y el PIB real se mueven en direcciones <b>opuestas</b>.</p>
      <p>Un <b>choque de oferta negativo</b>, como un salto en los precios del petróleo, eleva los costos a cada nivel de producción: la SRAS se desplaza a la izquierda. En la figura el nivel de precios sube de ${P0} a ${ST2.p} mientras el PIB real cae a $${ST2.y} mil millones. Precios que suben y producción que cae al mismo tiempo es <b>estanflación</b>; la inflación es <b>de costos</b>.</p>
      <p>El caso más conocido: el embargo petrolero árabe contra Estados Unidos comenzó en octubre de 1973, y para enero de 1974 el petróleo costaba casi cuatro veces más. Una recesión duró de noviembre de 1973 a marzo de 1975, con inflación de dos dígitos en 1974; el desempleo llegó a 9.0% en mayo de 1975.</p>
      <p>Un <b>choque de oferta positivo</b> (energía más barata, un salto en la productividad) desplaza la SRAS a la derecha: precios más bajos <i>y</i> más producción, aquí ${BOON.p} y $${BOON.y} mil millones.</p>
      <p><b>Ambas curvas a la vez.</b> Si la AD se desplaza a la derecha mientras la SRAS se desplaza a la izquierda, el nivel de precios sube con seguridad, pero el PIB real puede subir o bajar: depende de cuál desplazamiento sea mayor. Cuando los dos efectos sobre una variable se contraponen, el cambio es <b>indeterminado</b> sin más información.</p>`,
    cam: { target: [ST.shock + 0.3, 0.1, 0], az: -12, el: 7, dist: 33 }, lit: 'shsras', look: {}, scene: 'shock',
    fig: "Estanflación",
  },
  {
    kicker: '3.7', title: "Autoajuste de largo plazo", sub: "los salarios se ajustan y la economía regresa a la LRAS",
    body: `
      <p class="lede">Si se la deja sola, una economía en una brecha regresa a la producción de pleno empleo, porque en el largo plazo los salarios nominales y otros precios de los insumos se ajustan.</p>
      <p><b>Una brecha recesiva.</b> La AD cae; la producción es de $${LO.y} mil millones y el desempleo es alto. Con muchos trabajadores buscando empleo, los salarios nominales terminan bajando. Los costos más bajos desplazan la SRAS a la derecha, hasta que el equilibrio vuelve a la LRAS: PIB real de $${LR2.y} mil millones otra vez, con un nivel de precios menor, ${LR2.p}.</p>
      <p><b>Una brecha inflacionaria.</b> Después la AD se recupera: desde la nueva SRAS, la producción se pasa hasta $${B2.y} mil millones. El trabajo escasea, así que los salarios nominales suben; la SRAS se desplaza a la izquierda hasta que la producción regresa a $${YF} mil millones, con el nivel de precios en ${P0}.</p>
      <p>De cualquier modo, el largo plazo termina en la LRAS. Un choque de demanda cambia el nivel de precios de forma permanente, pero no la producción real.</p>
      <p>El problema es el tiempo. Los salarios bajan despacio: los trabajadores se resisten a los recortes y los contratos duran años, así que una recesión puede durar mucho antes de corregirse sola. Ese retraso es el argumento a favor de la política económica (3.8).</p>`,
    cam: { target: [ST.adj + 0.3, 0.1, 0], az: -8, el: 6, dist: 33 }, lit: 'adjsras', look: {}, scene: 'adj',
    fig: "SRAS se desliza de regreso a LRAS",
  },
  {
    kicker: '3.8', title: "Política fiscal", sub: "el gasto y los impuestos del gobierno, dirigidos a la brecha",
    body: `
      <p class="lede">La <b>política fiscal</b> es el uso de las compras del gobierno, los impuestos y las transferencias para desplazar la AD. La política fiscal <b>discrecional</b> es un cambio deliberado, hecho mediante una nueva ley: en Estados Unidos, por el Congreso y el presidente.</p>
      <ul>
        <li><b>Expansiva</b>, para una brecha recesiva: aumentar <i>G</i>, reducir impuestos, aumentar transferencias. La AD se desplaza a la derecha: el PIB real sube, el desempleo baja, el nivel de precios sube.</li>
        <li><b>Contractiva</b>, para una brecha inflacionaria: reducir <i>G</i>, aumentar impuestos, reducir transferencias. La AD se desplaza a la izquierda: el nivel de precios baja (o la inflación es menor), el PIB real baja.</li>
      </ul>
      <p>En la figura la economía empieza en una brecha recesiva con $${LO.y} mil millones. Las compras del gobierno aumentan $${M.POLICY_G.toFixed(0)} mil millones; con un multiplicador de ${KS}, la AD se desplaza a la derecha ${KS} × ${M.POLICY_G.toFixed(0)} = $${M.SHIFT} mil millones, de vuelta al pleno empleo. Más tarde un auge abre una brecha inflacionaria, y un recorte de <i>G</i> del mismo tamaño la cierra.</p>
      <p>La política expansiva suele aumentar el <b>déficit presupuestario</b> del gobierno (gasto menos ingresos fiscales) o reducir un superávit; la política contractiva hace lo contrario.</p>`,
    cam: { target: [ST.fis - 0.8, 0.1, 0], az: -8, el: 6, dist: 40 }, lit: 'fisad', look: {}, scene: 'fis',
    fig: "La política desplaza AD hasta LRAS",
  },
  {
    kicker: '3.8', title: "¿Qué tan grande es el cambio?", sub: "la brecha dividida entre el multiplicador",
    body: `      <p class="lede">Para cerrar una brecha, el cambio en el gasto o en los impuestos es la brecha dividida entre el multiplicador correcto.</p>
      <p>Una brecha recesiva de $${n0(-LO.gap)} mil millones, PMC = ${MPC}:</p>
      <ul>
        <li><b>Con <i>G</i></b>: ${n0(-LO.gap)} ÷ ${KS} = un aumento de $${M.GAP_MIN.toFixed(0)} mil millones.</li>
        <li><b>Con impuestos</b>: ${n0(-LO.gap)} ÷ ${n0(-M.KT)} = una reducción de $${(-LO.gap / -M.KT).toFixed(0)} mil millones. Se necesita un cambio mayor, porque parte de una reducción de impuestos se ahorra.</li>
      </ul>
      <p>Estas son las respuestas que espera el examen AP, y con frecuencia pide el cambio <b>mínimo</b>. Esa palabra importa: el multiplicador supone que el nivel de precios no cambia. Con una SRAS de pendiente positiva, parte del desplazamiento de la AD sube los precios en lugar de la producción, así que la AD de la figura tiene que moverse $${M.SHIFT} mil millones (Δ<i>G</i> = $${M.POLICY_G.toFixed(0)} mil millones) para aumentar el PIB real en $${n0(-LO.gap)} mil millones. Por la misma razón, el multiplicador da el cambio <b>máximo</b> del PIB real ante un cambio en el gasto.</p>
      <p><b>Los rezagos</b> debilitan la política discrecional: toma tiempo ver la brecha, aprobar una ley y que se realice el gasto. Para entonces la brecha puede haber cambiado.</p>`,
    cam: { target: [ST.fis - 0.6, 0.1, 0], az: 6, el: 6, dist: 42 }, lit: 'gcol', look: {}, scene: 'fis',
    fig: "ΔG y el desplazamiento que logra",
  },
  {
    kicker: '3.9', title: "Estabilizadores automáticos", sub: "política fiscal que no requiere una nueva ley",
    body: `      <p class="lede">Los <b>estabilizadores automáticos</b> son impuestos y transferencias que se mueven por sí solos en contra del ciclo económico, según leyes ya vigentes.</p>
      <ul>
        <li><b>Impuestos progresivos sobre el ingreso.</b> Al subir los ingresos, se grava una parte mayor de cada dólar adicional, así que la recaudación sube más rápido que el ingreso en un auge y cae más rápido en una recesión.</li>
        <li><b>Pagos de transferencia</b> como el seguro de desempleo y la asistencia alimentaria (SNAP): más personas califican en una recesión, menos en un auge.</li>
      </ul>
      <p>En una recesión los impuestos bajan y las transferencias suben, así que el ingreso disponible, y el gasto que depende de él, cae menos que la producción. En un auge ocurre lo contrario y se frena el gasto. Cada ronda del multiplicador se fuga en impuestos o regresa como transferencias, por lo que el multiplicador es menor y cada oscilación es más suave.</p>
      <p>En la figura, un ciclo hipotético: el gris muestra cuánto oscilaría el PIB real sin los estabilizadores; el negro, cuánto oscila con ellos. Cuando la economía cae por debajo de <i>Y</i><sub>F</sub>, los impuestos recaudados (rojo) bajan y las transferencias (azul) suben.</p>
      <p>Actúan sin rezago de decisión, pero solo <b>suavizan</b> una brecha; no la cierran. También hacen que el déficit presupuestario crezca en las recesiones y se reduzca en los auges sin ninguna votación.</p>`,
    cam: { target: [ST.stab - 4.0, -0.4, 0], az: -6, el: 5, dist: 40 }, lit: 'stabilizers', look: {}, scene: 'stab',
    fig: "Contrarrestar el ciclo",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const eqFacts = q => [["PIB real", `$${q.y.toFixed(0)} mil millones`], ["nivel de precios", q.p.toFixed(1)], ["brecha del producto", `${n0(q.gap)} ($ mil millones)`]];
const at = (s, key, a, b) => M.eq(a(M.clk(s, key)), b(M.clk(s, key)));
const open = s => at(s, 'open', M.openA, () => 0), shock = s => at(s, 'shock', () => 0, M.shockS), adj = s => at(s, 'adj', M.adjA, M.adjS), fis = s => at(s, 'fis', M.fisA, () => 0);
const lrasPlate = { text: `Oferta agregada de largo plazo: vertical en la producción de pleno empleo. En el largo plazo los salarios y los precios se ajustan por completo, así que la producción depende de los recursos y la tecnología, no del nivel de precios.`, facts: () => [['Y_F', `$${YF} mil millones`], ['unemployment', "a la tasa natural"]] };
const adPlate = sA => [["desplazamiento de AD", `${n0(sA / E.b)} ($ mil millones)`]];
const srPlate = sS => [["desplazamiento de SRAS", `${n0(-sS / E.d)} ($ mil millones)`]];
export const PLATES = {
  lras: lrasPlate, shlras: lrasPlate, adjlras: lrasPlate, fislras: lrasPlate,
  ad: { text: "Demanda agregada. Se desplaza a la izquierda cuando el gasto baja a cada nivel de precios (menor riqueza o confianza, un dólar más fuerte) y a la derecha cuando sube.", facts: s => adPlate(M.openA(M.clk(s, 'open'))) },
  sras: { text: "Oferta agregada de corto plazo, sin cambios en esta página: los choques aquí son de demanda.", facts: () => [['slope', `${E.d} por $ mil millones`]] },
  gap: { text: "El equilibrio de corto plazo (azul) donde la AD cruza la SRAS; en rojo, su distancia a la producción de pleno empleo: la brecha de producción. El intervalo azul en el eje de precios es el cambio del nivel de precios respecto a 100.", facts: s => eqFacts(open(s)) },
  adcurve: { text: "Demanda agregada: el PIB real demandado a cada nivel de precios. Tiene pendiente negativa por los efectos de riqueza, de tasa de interés y de tipo de cambio.", facts: () => [["con un NP de 100", `$${M.yOf(100).toFixed(0)} mil millones`], ["cada punto del NP", `−$${(1 / E.b).toFixed(0)} mil millones`]] },
  slide: { text: "Un movimiento a lo largo de la AD: solo cambió el nivel de precios. Un desplazamiento de la AD requiere un cambio en el gasto a cada nivel de precios.", facts: s => { const p = M.whyP(M.clk(s, 'why')); return [["nivel de precios", p.toFixed(1)], ["PIB real demandado", `$${M.yOf(p).toFixed(0)} mil millones`]]; } },
  spend: { text: "El PIB real demandado, componente por componente. G es fijo; C baja con el nivel de precios por el efecto riqueza, I por el efecto de la tasa de interés y NX por el efecto del tipo de cambio.", facts: s => { const d = D(M.whyP(M.clk(s, 'why'))); return [['C', d.C.toFixed(0)], ['I', d.I.toFixed(0)], ['G', `${d.G}`], ['NX', d.NX.toFixed(1)]]; } },
  gspend: { text: `El gobierno compra $${M.DG} mil millones más (rojo). Eso es ingreso para alguien, que gasta ${MPC} de él; y así sucesivamente, cada ronda ${MPC} de la anterior. La pila se acerca a ${M.DG}/(1 − ${MPC}) = ${M.DY_G.toFixed(0)}.`, facts: s => { const n = Math.min(Math.ceil(M.multN(M.clk(s, 'mult')) - 0.4), M.ROUNDS); return [['rounds', `${Math.max(n, 0)}`], ["total hasta ahora", `$${M.sumG(Math.max(n, 0)).toFixed(1)} mil millones`], ['multiplier', KS]]; } },
  taxcut: { text: `Una reducción de impuestos de $${M.DT} mil millones. Los hogares ahorran ${MPS} (gris) y gastan ${(M.MPC * M.DT).toFixed(0)}; luego siguen las rondas como en el caso del gasto. La pila se acerca a ${M.DY_T.toFixed(0)}.`, facts: s => { const n = Math.min(Math.ceil(M.multN(M.clk(s, 'mult')) - 0.4), M.ROUNDS); return [['rounds', `${Math.max(n, 0)}`], ["total hasta ahora", `$${M.sumT(Math.max(n, 0)).toFixed(1)} mil millones`], ["multiplicador de impuestos", KT]]; } },
  balanced: { text: `G y los impuestos suben ambos $${M.DG} mil millones: el gasto suma ${M.DY_G.toFixed(0)}, los impuestos restan ${M.DY_T.toFixed(0)}. El PIB real aumenta en el cambio de G: un multiplicador de presupuesto equilibrado de 1.`, facts: () => [["desde G", `+${M.DY_G.toFixed(0)}`], ["desde los impuestos", `−${M.DY_T.toFixed(0)}`], ['net', `+${M.DY_BB.toFixed(0)}`]] },
  srcurve: { text: "Oferta agregada de corto plazo: ascendente, porque los salarios nominales y algunos otros precios de los insumos son fijos por un tiempo.", facts: () => [['slope', `${E.d} por $ mil millones`], ["con un NP de 100", `$${YF} mil millones`]] },
  srlras: lrasPlate,
  srpoint: { text: "Un movimiento a lo largo de la SRAS: el nivel de precios cambia mientras el salario nominal no, así que cambia la producción.", facts: s => { const p = M.srP(M.clk(s, 'sras')); return [["nivel de precios", p.toFixed(1)], ["PIB real ofrecido", `$${M.srY(p).toFixed(0)} mil millones`]]; } },
  wages: { text: "Lo que las empresas cobran por sus productos (azul) y lo que pagan a sus trabajadores (gris). En el corto plazo el salario está fijo, así que el salario real, W/P, se mueve en sentido contrario al nivel de precios.", facts: s => { const p = M.srP(M.clk(s, 'sras')); return [["nivel de precios", p.toFixed(1)], ["salario nominal", `${M.W0}`], ["salario real", M.realW(p).toFixed(1)]]; } },
  ppc: { text: "La frontera de posibilidades de producción. Un punto sobre ella usa todos los recursos por completo, la versión de la PPC de la producción en la LRAS.", facts: () => [["sobre la curva", "pleno empleo"], ["dentro de ella", "una brecha recesiva"]] },
  growth: { text: "Crecimiento: más trabajo, capital, capital humano, recursos naturales o mejor tecnología desplazan la PPC hacia afuera y la LRAS hacia la derecha a la vez.", facts: s => { const u = M.lrU(M.clk(s, 'lras')); return [["producto potencial", `$${(YF + (M.YF2 - YF) * u).toFixed(0)} mil millones`], ['growth', `${(100 * M.GROW * u).toFixed(1)}%`]]; } },
  lrcurve: lrasPlate,
  shad: { text: "Demanda agregada, sin cambios: un choque de oferta mueve el equilibrio a lo largo de ella.", facts: () => [["con un NP de 100", `$${YF} mil millones`]] },
  shsras: { text: "SRAS, desplazada por un choque de oferta: a la izquierda cuando los costos suben (un salto en el precio del petróleo), a la derecha cuando bajan.", facts: s => srPlate(M.shockS(M.clk(s, 'shock'))) },
  sheq: { text: "Un choque de oferta negativo: mayor nivel de precios y menor producción, estanflación. Uno positivo: menor nivel de precios y mayor producción.", facts: s => eqFacts(shock(s)) },
  adjad: { text: "Demanda agregada: cae y abre una brecha recesiva; después se recupera y abre una brecha inflacionaria.", facts: s => adPlate(M.adjA(M.clk(s, 'adj'))) },
  adjsras: { text: "La SRAS se mueve conforme se ajustan los salarios nominales: a la derecha cuando el desempleo es alto y los salarios bajan, a la izquierda cuando escasea la mano de obra y los salarios suben. Se detiene cuando la producción vuelve al pleno empleo.", facts: s => srPlate(M.adjS(M.clk(s, 'adj'))) },
  adjeq: { text: "El equilibrio. Todo ajuste termina en la LRAS; lo único que queda cambiado es el nivel de precios.", facts: s => eqFacts(adj(s)) },
  fisad: { text: `Demanda agregada, movida por la política: cada $1 de G la mueve $${KS}. La política busca llevar el equilibrio a la LRAS.`, facts: s => adPlate(M.fisA(M.clk(s, 'fis'))) },
  fissras: { text: "Oferta agregada de corto plazo, sin cambios por la política fiscal aquí.", facts: () => [['slope', `${E.d} por $ mil millones`]] },
  fiseq: { text: "El equilibrio y su brecha: la política fiscal desplaza la AD hasta cerrar la brecha.", facts: s => eqFacts(fis(s)) },
  gcol: { text: `El cambio en las compras del gobierno. +${M.POLICY_G.toFixed(0)} es expansivo, −${M.POLICY_G.toFixed(0)} es contractivo.`, facts: s => [['ΔG', `${n0(M.fisG(M.clk(s, 'fis')))} ($ mil millones)`], ['now', M.fisPhase(M.clk(s, 'fis'))]] },
  cycle: { text: "PIB real durante un ciclo económico hipotético. Gris: las oscilaciones sin estabilizadores automáticos. Negro: con ellos, más suaves.", facts: () => [["oscilación sin", `±$${M.STAB.amp} mil millones`], ["oscilación con", `±$${(M.STAB.amp * M.STAB.damp).toFixed(0)} mil millones`]] },
  now: { text: "Dónde está ahora la economía en el ciclo: su brecha de producción determina los impuestos y las transferencias.", facts: s => [["brecha del producto", `${n0(M.gapAt(M.stabT(M.clk(s, 'stab'))))} ($ mil millones)`]] },
  stabilizers: { text: "Impuestos recaudados (rojo) y transferencias pagadas (azul), como cambios respecto al pleno empleo. En una recesión los impuestos bajan y las transferencias suben; en un auge, lo contrario. No hace falta ninguna ley nueva.", facts: s => { const g = M.gapAt(M.stabT(M.clk(s, 'stab'))); return [['taxes', `${n1(M.taxes(g) - M.taxes(0))} ($ mil millones)`], ['transfers', `${n1(M.transfers(g) - M.transfers(0))} ($ mil millones)`]]; } },
};
