// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 2) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);          // the same, for inside tex
const sg = (x, n = 1) => (x > 1e-9 ? '+' : '') + f(x, n);
const r0 = x => f(x, 0);
const { R, TK } = M;
const TAU = 2 * Math.PI;

export const PAGES = [
  {
    kicker: "Capítulo 10", title: "Transporte en las plantas y potencial hídrico", sub: "xilema, floema y la tracción de la evaporación",
    body: `
      <p class="lede">Una planta no tiene corazón, pero sube agua desde las raíces hasta hojas que están a decenas de metros de altura y envía azúcar adonde hace falta.</p>
      <p>Dos tejidos hacen el transporte. El <b>xilema</b> lleva agua e iones minerales hacia arriba desde las raíces (azul en la figura). El <b>floema</b> lleva azúcar, en forma de sacarosa, desde donde se produce o se almacena hasta donde se usa (rojo), hacia arriba hasta la yema en crecimiento y hacia abajo hasta las raíces.</p>
      <p>Ninguno usa una bomba en el sentido animal. El agua es jalada hacia arriba desde la parte superior, por la evaporación de las hojas. La savia del floema es empujada desde arriba, por la presión que se acumula donde se carga el azúcar.</p>
      <p>Este capítulo sigue el agua por el xilema, la hoja y los tejidos del tallo y la raíz; luego el azúcar por el floema; y por último el <b>potencial hídrico</b>, la magnitud que decide hacia dónde se mueve el agua en todos los casos.</p>`,
    cam: { target: [ST.plant, 0.6, 0], az: 14, el: 8, dist: 31 }, lit: 'water', look: {}, scene: 'plant',
    fig: "El agua sube, el azúcar va en ambos sentidos",
  },
  {
    kicker: "B3.2 · IB Biology", title: "Vasos del xilema", sub: "tubos muertos hechos para llevar agua bajo tensión",
    body: `
      <p class="lede">Un vaso del xilema es una columna de células que murieron y se vaciaron, y dejaron sus paredes como una larga tubería continua.</p>
      <table class="data">
        <tr><th>característica</th><th>por qué ayuda</th></tr>
        <tr><td>paredes terminales disueltas</td><td>un tubo continuo de la raíz a la hoja, así que la columna de agua no se interrumpe</td></tr>
        <tr><td>sin citoplasma ni núcleo (muerto)</td><td>nada estorba el flujo; el propio vaso no gasta energía</td></tr>
        <tr><td>paredes engrosadas con <b>lignina</b> en anillos o espirales</td><td>rígidas: las paredes no se colapsan hacia adentro cuando el agua está bajo tensión; los anillos y espirales aún permiten que un tallo joven se alargue</td></tr>
        <tr><td><b>punteaduras</b>: huecos en la lignina</td><td>el agua pasa de lado al vaso vecino y sale hacia las células de la hoja</td></tr>
        <tr><td>estrecho: de unos ${M.XYL_DIAM[0]} a ${M.XYL_DIAM[1]} µm de ancho</td><td>la adhesión a la pared sostiene una mayor parte de la columna en un tubo estrecho</td></tr>
      </table>
      <p>La lignina es un polímero duro e impermeable que se deposita en la pared de celulosa. Es lo que hace que la madera sea leñosa.</p>
      <p>El flujo en el xilema es en un solo sentido: hacia arriba, de las raíces a las hojas. En la figura la columna (azul) sube por ${M.XYL.elements} elementos de vaso, pasando por los bordes donde antes estaban sus paredes terminales.</p>
      <p>Las coníferas y los helechos transportan agua en <b>traqueidas</b>: células muertas más estrechas, con extremos afilados y con punteaduras, por lo que el agua pasa de una a otra a través de ellas.</p>`,
    cam: { target: [ST.xylem + 0.3, 0, 0], az: 10, el: 10, dist: 27 }, lit: 'lignin', look: {}, scene: 'xylem',
    fig: "Un vaso del xilema, abierto",
  },
  {
    kicker: "B3.2 · IB Biology", title: "Transpiración", sub: "la hoja pierde agua para ganar dióxido de carbono",
    body: `
      <p class="lede">La <b>transpiración</b> es la pérdida de vapor de agua por las hojas y los tallos de una planta. Es el precio de la fotosíntesis: los estomas que dejan entrar CO<sub>2</sub> también dejan salir agua.</p>
      <p>Dentro de la hoja, el agua se <b>evapora</b> de las paredes húmedas de las células del mesófilo esponjoso hacia los espacios de aire. Los espacios de aire están saturados, el aire exterior casi nunca lo está, así que el vapor <b>se difunde</b> hacia afuera por los estomas abiertos. El agua que llega del xilema de las nervaduras, a través de las paredes celulares, la repone.</p>
      <p>La <b>cutícula</b> cerosa impide la mayor parte de la evaporación por el resto de la superficie. Las <b>células guarda</b> abren y cierran cada estoma: más abierto con luz y cerrado en sequía (el estoma de la figura se abre y se estrecha).</p>
      <table class="data">
        <tr><th>factor</th><th>tasa</th><th>porque</th></tr>
        ${M.FACTORS.map(([a, d, w]) => `<tr><td>aumenta ${a}</td><td>${d === 'up' ? 'rises' : 'falls'}</td><td>${w}</td></tr>`).join('')}
      </table>
      <p><b>Cómo medirla.</b> Un <b>potómetro</b> mide el agua que absorbe un tallo cortado, que es casi igual a la que pierde. Una burbuja de aire en un tubo capilar se mueve a medida que entra el agua.</p>
      <p><b>Ejemplo.</b> La burbuja se mueve ${M.POTO.dist} mm en ${M.POTO.min} minutos a lo largo de un capilar de radio ${M.POTO.r} mm. El volumen absorbido es un cilindro:</p>
      <div class="eq">${tex(String.raw`V = \pi r^2 L = \pi(${M.POTO.r})^2(${M.POTO.dist}) = ${M.POTO_VOL.toFixed(1)}\ \text{mm}^3`)}</div>
      <p>por lo que la tasa es ${M.POTO_VOL.toFixed(1)} ÷ ${M.POTO.min} = ${f(M.POTO_RATE)} mm<sup>3</sup> (µL) por minuto. Repetir la medición con un ventilador, una lámpara o una bolsa de plástico sobre el tallo permite probar cada factor.</p>`,
    cam: { target: [ST.leaf + 0.3, -0.6, 0], az: 10, el: 12, dist: 41 }, lit: 'vapor', look: {}, scene: 'leaf',
    fig: "Una hoja en corte",
  },
  {
    kicker: "B3.2 · IB Biology", title: "Cohesión y tensión", sub: "el agua es jalada desde arriba",
    body: `
      <p class="lede">La evaporación en la hoja jala el agua del xilema, y ese jalón llega hasta las raíces, porque el agua se mantiene unida.</p>
      <p><b>Tensión.</b> Al evaporarse el agua de las paredes de las células de la hoja, se extrae más agua del xilema para reponerla. El agua del xilema queda bajo <b>tensión</b>: una presión negativa, un jalón.</p>
      <p><b>Cohesión.</b> Las moléculas de agua son polares y forman puentes de hidrógeno entre sí, así que la columna se mantiene unida y el jalón se transmite a lo largo de ella. La cadena de moléculas de la figura sube un espacio cada ${M.COH.run} s.</p>
      <p><b>Adhesión.</b> El agua también forma puentes de hidrógeno con la celulosa y la lignina hidrofílicas de las paredes, lo que ayuda a sostener la columna y atrae agua a través de las paredes de las células de la hoja.</p>
      <p>La planta no gasta ATP en esto: la energía es la del Sol, que evapora el agua. Las paredes lignificadas importan aquí, pues bajo tensión un tubo blando se aplastaría.</p>
      <p>El potencial hídrico, Ψ (la última página del capítulo), disminuye en cada paso del suelo al aire, y el agua se mueve cuesta abajo por esa pendiente:</p>
      <table class="data">
        <tr>${M.PATH.map(([n]) => `<th>${n}</th>`).join('')}<th>aire, ${Math.round(M.RH * 100)}% de humedad</th></tr>
        <tr>${M.PATH.map(([, v]) => `<td>${f(v, 1)} MPa</td>`).join('')}<td>${f(M.PSI_AIR, 0)} MPa</td></tr>
      </table>
      <p>La mayor caída es de la hoja al aire, por eso la evaporación impulsa el flujo. (Los valores del suelo a la hoja son típicos; el del aire se calcula a partir de su humedad.)</p>
      <p><b>¿Qué tan fuerte es el jalón?</b> Sostener una columna de agua requiere ${f(1 / M.MPA_HEIGHT * 100, 3)} MPa por cada 100 m (1 MPa sostiene ${r0(M.MPA_HEIGHT)} m). El árbol vivo más alto, de unos ${M.TREE} m, necesita una tensión de al menos ${f(M.TREE_MPA)} MPa en su copa solo para vencer la gravedad.</p>`,
    cam: { target: [ST.coh - 0.1, 0, 0], az: 4, el: 6, dist: 37 }, lit: 'chain', look: {}, scene: 'coh',
    fig: "Una columna sostenida por la cohesión",
  },
  {
    kicker: "B3.2 · IB Biology", title: "El tallo en corte", sub: "un anillo de haces vasculares",
    body: `
      <p class="lede">Si se corta transversalmente un tallo joven de dicotiledónea (una planta con flores de hojas anchas), el xilema y el floema quedan juntos en <b>haces vasculares</b>, dispuestos en un anillo.</p>
      <table class="data">
        <tr><th>tejido</th><th>dónde</th><th>función</th></tr>
        <tr><td>epidermis</td><td>la capa externa, de una célula de grosor</td><td>protección; una cutícula cerosa reduce la pérdida de agua</td></tr>
        <tr><td>corteza</td><td>entre la epidermis y los haces</td><td>relleno, sostén, almacenamiento</td></tr>
        <tr><td>floema</td><td>el lado externo de cada haz</td><td>transporta savia: sacarosa, aminoácidos</td></tr>
        <tr><td>cámbium</td><td>entre el floema y el xilema</td><td>células que se dividen y producen xilema y floema nuevos</td></tr>
        <tr><td>xilema</td><td>el lado interno de cada haz</td><td>transporta agua e iones hacia arriba; su lignina también sostiene el tallo</td></tr>
        <tr><td>médula</td><td>el centro</td><td>relleno y almacenamiento</td></tr>
      </table>
      <p>La figura tiene ${M.STEM.bundles} haces: xilema azul, floema rojo. El agua sube por el xilema; la savia del floema se mueve en ambos sentidos.</p>
      <p>Un anillo de haces cerca del exterior resiste la flexión, como lo hace un tubo hueco. En una raíz la disposición es distinta: el xilema está en el centro (página siguiente), lo que resiste la tracción.</p>
      <p><b>Cómo dibujar un diagrama de plano.</b> Muestra solo los contornos de los tejidos, no las células individuales; conserva las proporciones; traza líneas simples y nítidas y rotula con líneas rectas hechas con regla.</p>`,
    cam: { target: [ST.stem, -0.8, 0], az: 16, el: 38, dist: 33 }, lit: 'sxylem', look: {}, scene: 'stem',
    fig: "Un tallo de dicotiledónea, corte transversal",
  },
  {
    kicker: "B3.2 · IB Biology HL", title: "Raíces y presión radicular", sub: "bombear iones para empujar el agua hacia arriba",
    body: `
      <p class="lede">Una raíz absorbe agua e iones minerales del suelo. También puede empujar agua hacia arriba por el xilema desde abajo: la <b>presión radicular</b>.</p>
      <p><b>La raíz en corte.</b> La <b>epidermis</b> forma <b>pelos radiculares</b>, prolongaciones largas y delgadas que multiplican la superficie en contacto con el agua del suelo. Adentro hay una <b>corteza</b> ancha. Después un anillo de <b>endodermis</b>, cuya banda de Caspary, impermeable, obliga al agua y a los iones a pasar por sus células, que controlan lo que entra. En el centro el <b>xilema</b> forma una estrella, con <b>floema</b> entre sus brazos.</p>
      <p><b>Absorción.</b> Los iones minerales como el nitrato y el potasio entran a las células de los pelos radiculares por transporte activo, en contra de su gradiente de concentración, con gasto de ATP. Eso reduce el potencial hídrico del interior, así que el agua los sigue por ósmosis.</p>
      <p><b>Presión radicular.</b> Las células que rodean el xilema bombean iones minerales hacia él de forma activa. Ahora la savia del xilema tiene un potencial hídrico menor que el de las células vecinas, así que el agua entra por ósmosis. El agua solo tiene una salida, hacia arriba, y así se genera una presión positiva.</p>
      <table class="data">
        <tr><th>paso</th><th></th></tr>
        ${M.ROOT_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>La presión radicular importa cuando la transpiración es lenta: de noche, con aire muy húmedo y en primavera antes de que se abran las hojas. Puede empujar agua hacia afuera por los bordes de las hojas en forma de gotas (<b>gutación</b>).</p>
      <p>Una presión radicular típica de ${M.ROOT.pressure} MPa podría sostener una columna de solo ${r0(M.ROOT_H)} m de altura, sin considerar la fricción. Los árboles altos dependen de la cohesión y la tensión.</p>`,
    cam: { target: [ST.root + 1.3, 0.8, 0], az: 0, el: 6, dist: 36 }, lit: 'ions', look: {}, scene: 'root',
    fig: "Una raíz de dicotiledónea, corte transversal",
  },
  {
    kicker: "B3.2 · IB Biology HL", title: "Floema", sub: "tubos cribosos y células acompañantes",
    body: `
      <p class="lede">El floema transporta azúcares y otros compuestos orgánicos en un tubo vivo, formado por dos tipos de células que trabajan en pareja.</p>
      <p>Los <b>elementos de tubo criboso</b> se unen extremo con extremo para formar tubos cribosos. Cada uno está vivo, pero al madurar pierde su núcleo, sus ribosomas y casi todos sus organelos, y conserva una capa delgada de citoplasma pegada a la pared. Así el lumen queda libre para que fluya la savia.</p>
      <p>Sus paredes terminales son <b>placas cribosas</b>, perforadas por poros grandes. La savia pasa por los poros de un elemento al siguiente. Cuando el floema se daña, los poros se sellan rápidamente (con el polisacárido calosa), para que no se pierda savia.</p>
      <p>Cada elemento de tubo criboso tiene a su lado una <b>célula acompañante</b>. La célula acompañante conserva su núcleo, sus ribosomas y muchas mitocondrias, y le suministra proteínas y ATP al elemento de tubo criboso. Sus mitocondrias dan la energía para la <b>carga activa</b> de sacarosa.</p>
      <p>Ambas están unidas por muchos <b>plasmodesmos</b>, canales a través de la pared donde su citoplasma es continuo, por los que pasan sacarosa y proteínas de una a otra.</p>
      <table class="data">
        <tr><th></th><th>vaso del xilema</th><th>tubo criboso</th></tr>
        <tr><td>células</td><td>muertas</td><td>vivas, sin núcleo</td></tr>
        <tr><td>paredes terminales</td><td>ausentes</td><td>placas cribosas</td></tr>
        <tr><td>transporta</td><td>agua, iones minerales</td><td>sacarosa, aminoácidos, hormonas</td></tr>
        <tr><td>dirección</td><td>solo hacia arriba</td><td>hacia arriba o hacia abajo, de la fuente al sumidero</td></tr>
        <tr><td>impulsado por</td><td>tensión (y presión radicular)</td><td>presión por la carga activa</td></tr>
      </table>`,
    cam: { target: [ST.phloem + 0.6, 0, 0], az: 14, el: 10, dist: 28 }, lit: 'companion', look: {}, scene: 'phloem',
    fig: "Tubos cribosos y células acompañantes",
  },
  {
    kicker: "B3.2 · IB Biology HL", title: "Translocación", sub: "flujo masivo de la fuente al sumidero",
    body: `
      <p class="lede">La <b>translocación</b> es el movimiento de la savia por el floema, desde una <b>fuente</b>, donde el azúcar se produce o se libera, hasta un <b>sumidero</b>, donde se usa o se almacena.</p>
      <p>Fuentes: hojas que hacen fotosíntesis y órganos de almacenamiento (un tubérculo de papa, una raíz de betabel) cuando liberan sus reservas. Sumideros: raíces, brotes en crecimiento, flores, frutos, semillas y órganos de almacenamiento mientras se llenan. Un tubérculo es un sumidero en verano y una fuente la primavera siguiente.</p>
      <table class="data">
        <tr><th>paso</th><th></th></tr>
        ${M.FLOW_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p><b>En la fuente</b>, las células acompañantes bombean H<sup>+</sup> hacia afuera con ATP; el H<sup>+</sup> regresa por proteínas cotransportadoras que llevan consigo sacarosa, en contra de su gradiente. La sacarosa pasa a los tubos cribosos por los plasmodesmos. Su potencial de solutos es muy bajo, así que el agua entra por ósmosis desde el xilema cercano y sube la presión.</p>
      <p><b>En el sumidero</b>, la sacarosa se descarga y se usa en la respiración o se convierte en almidón. El potencial hídrico ahí aumenta, el agua sale hacia el xilema y la presión es menor.</p>
      <p>La savia se mueve por <b>flujo masivo</b> de alta presión a baja, y arrastra todo lo que lleva disuelto. Valores ilustrativos, en MPa:</p>
      <table class="data">
        <tr><th>floema</th><th>Ψ<sub>s</sub></th><th>Ψ<sub>p</sub></th><th>Ψ</th><th>xilema contiguo</th></tr>
        <tr><td>extremo de la fuente</td><td>${f(M.SRC.psiS, 1)}</td><td>${sg(M.SRC.psiP)}</td><td>${f(M.SRC_PSI, 1)}</td><td>${f(M.SRC.xylem, 1)}</td></tr>
        <tr><td>extremo del sumidero</td><td>${f(M.SNK.psiS, 1)}</td><td>${sg(M.SNK.psiP)}</td><td>${f(M.SNK_PSI, 1)}</td><td>${f(M.SNK.xylem, 1)}</td></tr>
      </table>
      <p>En la fuente, el Ψ del floema (${f(M.SRC_PSI, 1)}) es menor que el del xilema (${f(M.SRC.xylem, 1)}), así que entra agua; en el sumidero es mayor (${f(M.SNK_PSI, 1)} frente a ${f(M.SNK.xylem, 1)}), así que sale agua. La diferencia de presión que impulsa el flujo es ${f(M.SRC.psiP, 1)} − ${f(M.SNK.psiP, 1)} = ${f(M.DRIVE, 1)} MPa.</p>
      <p><b>Velocidad.</b> Una hoja a la que se le da <sup>14</sup>CO<sub>2</sub> produce sacarosa marcada; el marcador se detecta ${M.TRACER.dist} m más abajo en el tallo ${M.TRACER.min} minutos después: ${M.TRACER.dist} ÷ (${M.TRACER.min}/60) = ${f(M.TRACER_RATE)} m por hora. Los pulgones, cuyo aparato bucal perfora un solo tubo criboso, muestran que la savia está bajo presión: si se corta al pulgón mientras se alimenta, el estilete sigue goteando savia.</p>`,
    cam: { target: [ST.flow - 1.3, 0, 0], az: 6, el: 6, dist: 32 }, lit: 'sucrose', look: {}, scene: 'flow',
    fig: "Fuente, floema, sumidero",
  },
  {
    kicker: "D2.3 · IB Biology", title: "Ósmosis y tonicidad", sub: "el agua se mueve hacia donde hay más soluto",
    body: `
      <p class="lede">El agua es un disolvente: los solutos polares y con carga se disuelven en ella porque las moléculas de agua se agrupan a su alrededor, sujetas por puentes de hidrógeno o atraídas por su carga (<b>solvatación</b>).</p>
      <p>La <b>ósmosis</b> es el movimiento neto de agua a través de una membrana parcialmente permeable, desde una región de menor concentración de solutos hacia una de mayor concentración. Los solutos que no pueden cruzar la membrana determinan la dirección.</p>
      <p>En comparación con una célula, una disolución es <b>hipotónica</b> (menor concentración de solutos: el agua entra en la célula), <b>isotónica</b> (igual: no hay movimiento neto) o <b>hipertónica</b> (mayor: el agua sale). En la figura el baño oscila de ${M.TON.lo} M a ${M.TON.hi} M alrededor de los ${M.TON.C0} M de las células.</p>
      <table class="data">
        <tr><th></th><th>hipotónica</th><th>hipertónica</th></tr>
        <tr><td>célula sin pared (glóbulo rojo)</td><td>se hincha y puede reventar</td><td>se encoge y se arruga</td></tr>
        <tr><td>célula con pared (célula vegetal)</td><td>se hincha hasta que la pared empuja de vuelta: <b>turgente</b></td><td>el protoplasto se separa de la pared: <b>plasmólisis</b></td></tr>
      </table>
      <p>Una célula vegetal en una disolución isotónica está <b>flácida</b>: no gana agua ni empuja contra la pared. Las células turgentes sostienen las hojas y los tallos blandos; una planta se marchita cuando se vuelven flácidas.</p>
      <p>Las células animales no tienen pared, así que su entorno debe mantenerse isotónico: el plasma sanguíneo y el líquido tisular se regulan para que las células no se hinchen ni se encojan. Los protistas de agua dulce, siempre en agua hipotónica, expulsan el exceso con vacuolas contráctiles.</p>
      <p><b>En medicina</b>, los líquidos que tocan los tejidos son isotónicos. La solución salina normal, ${M.SALINE}% de NaCl, es ${f(M.SALINE_M, 3)} mol/L; cada NaCl da dos iones, ${f(M.SALINE_OSM, 2)} mol/L de partículas, aproximadamente lo mismo que el plasma sanguíneo. Se usa en soluciones intravenosas y para enjuagar heridas y ojos, y los órganos para trasplante se conservan en una solución isotónica fría.</p>`,
    cam: { target: [ST.ton, 0, 0], az: 6, el: 8, dist: 37 }, lit: 'proto', look: {}, scene: 'ton',
    fig: "Dos células en un baño que cambia",
  },
  {
    kicker: "D2.3 · IB Biology", title: "Movimiento del agua en el tejido", sub: "cilindros de papa en una serie de sacarosa",
    body: `
      <p class="lede">Un experimento clásico permite hallar la concentración de solutos con la que un tejido vegetal está en equilibrio.</p>
      <p><b>Método.</b> Corta cilindros iguales de papa con un sacabocados, sécalos con papel y pésalos. Pon cada uno en una concentración distinta de sacarosa durante el mismo tiempo y a la misma temperatura; luego sécalos y pésalos otra vez. Calcula el cambio porcentual de masa:</p>
      <div class="eq">${tex(String.raw`\%\ \text{change} = \frac{\text{final} - \text{initial}}{\text{initial}} \times 100`)}</div>
      <p>Se usa el cambio porcentual y no los gramos porque los cilindros empiezan con masas ligeramente distintas. Usa varios cilindros en cada concentración y calcula la media.</p>
      <table class="data">
        <tr><th>sacarosa (M)</th>${M.POT.C.map(c => `<td>${c}</td>`).join('')}</tr>
        <tr><th>cambio medio (%)</th>${M.POT.pct.map(p => `<td>${sg(p)}</td>`).join('')}</tr>
      </table>
      <p>(Datos hipotéticos de un grupo.) En disoluciones diluidas el tejido gana agua por ósmosis; en las concentradas la pierde. La recta de mejor ajuste es</p>
      <div class="eq">${tex(String.raw`\%\ \text{change} = ${f(M.POT_INT)} ${M.POT_SLOPE < 0 ? '-' : '+'} ${f(Math.abs(M.POT_SLOPE), 1)}\,C`)}</div>
      <p>Cruza el cero en <i>C</i> = ${f(M.POT_INT)} ÷ ${f(Math.abs(M.POT_SLOPE), 1)} = <b>${f(M.POT_X0)} M</b>. Una disolución con esa concentración es isotónica con las células de la papa: no hay movimiento neto de agua.</p>
      <p><b>Ejemplo.</b> Un cilindro de ${f(M.POT_MASS)} g en sacarosa ${M.POT.C[6]} M pierde ${f(-M.POT.pct[6], 1)}% de su masa: ${f(M.POT_MASS * -M.POT.pct[6] / 100)} g, y le quedan ${f(M.POT_MASS * (1 + M.POT.pct[6] / 100))} g.</p>
      <p>Variables controladas: la papa, el tamaño de los cilindros, el tiempo, la temperatura y el secado con papel. Secar demasiado o muy poco es la fuente de error más común.</p>`,
    cam: { target: [ST.potato - 0.4, 1.2, 0], az: 0, el: 4, dist: 30 }, lit: 'pcross', look: {}, scene: 'potato',
    fig: "Cambio de masa frente a la concentración",
  },
  {
    kicker: "D2.3 · IB Biology HL", title: "Potencial hídrico", sub: "Ψ = Ψs + Ψp",
    body: `
      <p class="lede">El <b>potencial hídrico</b>, Ψ (psi), es la energía potencial del agua por unidad de volumen, medida respecto al agua pura a presión atmosférica, a la que se asigna Ψ = 0. Su unidad es el kilopascal (kPa) o el megapascal (MPa).</p>
      <p>El agua siempre se mueve del potencial hídrico mayor al menor. Ψ depende de dos factores:</p>
      <div class="eq">${tex(String.raw`\Psi = \Psi_s + \Psi_p`)}</div>
      <p><b>Potencial de solutos</b> Ψ<sub>s</sub>: los solutos disueltos retienen agua y reducen su potencial, así que Ψ<sub>s</sub> es cero para el agua pura y negativo para cualquier disolución; cuanto más soluto, más negativo. <b>Potencial de presión</b> Ψ<sub>p</sub>: la presión lo aumenta. Es positivo en una célula turgente, donde la pared empuja de vuelta sobre el contenido; cero en una célula flácida o plasmolizada; y negativo en el xilema bajo tensión.</p>
      <p>En la figura el brazo derecho contiene sacarosa ${M.OSM.C} M, con Ψ<sub>s</sub> = ${r0(M.OSM_PSIS)} kPa. Sin presión sobre ella, su Ψ es menor que la del agua pura, y el agua cruza la membrana hacia ella. Al presionar el émbolo aumenta su Ψ<sub>p</sub>; pasados ${r0(-M.OSM_PSIS)} kPa, su Ψ es mayor que cero y el agua es empujada de vuelta hacia afuera.</p>
      <p><b>Ejemplo 1.</b> Una célula vegetal tiene Ψ<sub>s</sub> = ${M.EX1.psiS} kPa y Ψ<sub>p</sub> = +${M.EX1.psiP} kPa, así que Ψ = ${M.EX1_PSI} kPa. En una disolución de Ψ = ${M.EX1.bath} kPa pierde agua, pues ${M.EX1_PSI} > ${M.EX1.bath}; pierde turgencia hasta que su Ψ baja y se iguala.</p>
      <p><b>Ejemplo 2.</b> Célula A: Ψ<sub>s</sub> = ${M.EX2.A.psiS}, Ψ<sub>p</sub> = +${M.EX2.A.psiP}, así que Ψ = ${M.EX2_A} kPa. Célula B: Ψ<sub>s</sub> = ${M.EX2.B.psiS}, Ψ<sub>p</sub> = +${M.EX2.B.psiP}, así que Ψ = ${M.EX2_B} kPa. El agua va de A a B, aunque A tiene más soluto: su mayor potencial de presión compensa eso.</p>
      <p><b>A partir de la concentración.</b> Ψ<sub>s</sub> puede estimarse como ${tex.inline(String.raw`\Psi_s = -iCRT`)} (<i>i</i> = 1 para la sacarosa, <i>R</i> = ${R} L·kPa/(mol·K), <i>T</i> en kelvin). A ${TK - 273} °C, la sacarosa ${f(M.POT_X0)} M isotónica de la papa da</p>
      <div class="eq">${tex(String.raw`\Psi_s = -(1)(${t(M.POT_X0)})(${R})(${TK}) = ${t(M.POT_PSI, 0)}\ \text{kPa}`)}</div>
      <p>En esa disolución las células están justo en el punto de plasmólisis, Ψ<sub>p</sub> = 0, así que el potencial hídrico del tejido es de unos ${r0(M.POT_PSI)} kPa.</p>`,
    cam: { target: [ST.osm + 0.3, -0.8, 0], az: 4, el: 6, dist: 29 }, lit: 'piston', look: {}, scene: 'osm',
    fig: "Soluto frente a presión",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cellFacts = s => [['bath', `${f(M.bathC(s.c))} M`], ["frente al valor normal de las células", M.tonicity(M.bathC(s.c))]];
export const PLATES = {
  stem: { text: "El tallo lleva xilema y floema lado a lado en haces vasculares, entre las raíces y las hojas.", facts: () => [['xylem', "agua, iones: hacia arriba"], ['phloem', "sacarosa: de la fuente al sumidero"]] },
  leaves: { text: "En las hojas se pierde la mayor parte del agua (transpiración) y se produce azúcar por fotosíntesis: son una fuente.", facts: () => [['loses', "vapor de agua"], ['exports', 'sucrose']] },
  bud: { text: "Una yema en crecimiento es un sumidero: usa azúcar para la respiración y el crecimiento más rápido de lo que puede producirlo.", facts: () => [["recibe azúcar de", "las hojas, por el floema"]] },
  roots: { text: "Las raíces absorben agua e iones minerales del suelo, y son un sumidero de azúcar, que usan o almacenan.", facts: () => [["absorbe", "agua, iones"], ['receives', 'sucrose']] },
  water: { text: "El agua entra por las raíces, sube por el xilema y sale de las hojas como vapor.", facts: () => [["un ciclo", `${M.PLANT.run} s`]] },
  sugar: { text: "La sacarosa producida en una hoja viaja por el floema hacia los sumideros: aquí, hacia abajo hasta la raíz y hacia arriba hasta la yema.", facts: () => [["desplazado", "flujo masivo bajo presión"]] },
  vessel: { text: "Un vaso del xilema: células que murieron y perdieron su contenido y sus paredes terminales, y dejaron un largo tubo de celulosa y lignina.", facts: () => [['living?', 'no'], ['diameter', `${M.XYL_DIAM[0]}–${M.XYL_DIAM[1]} µm`]] },
  lignin: { text: "La lignina, depositada en anillos o espirales, rigidiza la pared para que no se colapse hacia adentro bajo tensión.", facts: () => [["anillos por elemento (figura)", `${M.XYL.rings - 1}`]] },
  endwall: { text: "Donde un elemento de vaso se une con el siguiente, la pared terminal se ha degradado y solo queda un borde.", facts: () => [["elementos (figura)", `${M.XYL.elements}`]] },
  pits: { text: "Punteaduras: zonas sin lignina por donde el agua pasa de lado entre vasos y sale hacia otras células.", facts: () => [] },
  column: { text: "La columna de agua: continua de la raíz a la hoja, mantenida unida por la cohesión y jalada desde arriba.", facts: () => [["desplazado", "tensión por la transpiración"]] },
  flowup: { text: "El flujo en el xilema va en un solo sentido: hacia arriba.", facts: () => [] },
  epid: { text: "La epidermis y su cutícula cerosa: casi impermeables, así que el agua sale sobre todo por los estomas.", facts: () => [] },
  palisade: { text: "Mesófilo en empalizada: células altas repletas de cloroplastos, el principal sitio de la fotosíntesis.", facts: () => [] },
  spongy: { text: "Mesófilo esponjoso: células poco compactas con paredes húmedas alrededor de grandes espacios de aire. El agua se evapora de estas paredes.", facts: () => [] },
  vein: { text: "Una nervadura: xilema y floema. El xilema trae agua para reponer la que se evapora.", facts: () => [] },
  stoma: { text: "Un estoma: un poro entre dos células guarda, que lo abren con luz (para el CO₂) y lo cierran cuando falta agua.", facts: s => [['aperture', `${Math.round((0.75 + 0.25 * Math.cos(TAU * s.c / M.LEAF.run)) * 100)}% del más ancho`]] },
  vapor: { text: "El vapor de agua se difunde desde los espacios de aire saturados, por el estoma, hacia el aire exterior más seco.", facts: s => [["moléculas que salen (desde el inicio)", `${M.vaporOut(s.c)}`]] },
  ctube: { text: "El vaso: la lignina evita que la tensión interna lo aplaste.", facts: () => [] },
  chain: { text: "Cohesión: cada molécula de agua está unida por puentes de hidrógeno a sus vecinas, así que la columna se mantiene unida y transmite el jalón.", facts: () => [['bond', "puente de hidrógeno"]] },
  adhesion: { text: "Adhesión: las moléculas de agua también forman puentes de hidrógeno con la celulosa y la lignina hidrofílicas de la pared.", facts: () => [] },
  pull: { text: "Tensión, una presión negativa, generada por la evaporación de las células de la hoja: el jalón de la transpiración.", facts: () => [["para sostener 100 m", `${f(100 / M.MPA_HEIGHT, 2)} MPa`]] },
  gradient: { text: "El potencial hídrico disminuye del suelo a la hoja (y mucho más abruptamente hasta el aire), así que el agua se mueve en ese sentido.", facts: () => M.PATH.map(([n, v]) => [n, `${f(v, 1)} MPa`]).concat([['air', `${f(M.PSI_AIR, 0)} MPa`]]) },
  cortex: { text: "La corteza fuera de los haces y la médula dentro de ellos: células de parénquima para relleno y almacenamiento.", facts: () => [] },
  sepid: { text: "La epidermis: una sola capa de células con una cutícula cerosa.", facts: () => [] },
  sxylem: { text: "Xilema: el lado interno de cada haz. Lleva agua hacia arriba y, al estar lignificado, sostiene el tallo.", facts: () => [["haces (figura)", `${M.STEM.bundles}`]] },
  sphloem: { text: "Floema: el lado externo de cada haz. Lleva savia en ambos sentidos.", facts: () => [] },
  cambium: { text: "Cámbium: una capa delgada de células en división. Produce xilema nuevo hacia adentro y floema nuevo hacia afuera, y así el tallo se engrosa.", facts: () => [] },
  srise: { text: "Agua que sube por el xilema cortado; sacarosa que se mueve en ambos sentidos en el floema.", facts: () => [] },
  hair: { text: "La epidermis y sus pelos radiculares: prolongaciones finas y largas que aumentan mucho el área en contacto con el agua del suelo.", facts: () => [] },
  rcortex: { text: "La corteza: el agua y los iones la atraviesan por las paredes celulares y de célula a célula.", facts: () => [] },
  endo: { text: "La endodermis: su banda de Caspary bloquea las paredes celulares, así que el agua y los iones deben pasar por sus membranas.", facts: () => [] },
  stele: { text: "El cilindro central: xilema en una estrella central, con floema entre sus brazos.", facts: () => [] },
  ions: { text: "Iones minerales: absorbidos por transporte activo y bombeados al xilema, lo que reduce su potencial hídrico.", facts: s => [['now', M.rootStep(s.c)]] },
  rwater: { text: "El agua sigue a los iones hacia el xilema por ósmosis, de mayor a menor potencial hídrico.", facts: () => [] },
  rpress: { text: "Presión radicular: el agua que entra al xilema solo tiene una salida, hacia arriba, y así se acumula una presión positiva.", facts: () => [['typical', `${M.ROOT.pressure} MPa`], ["podría elevar", `${r0(M.ROOT_H)} m`]] },
  sieve: { text: "Elementos de tubo criboso: células vivas sin núcleo, unidas extremo con extremo en un tubo de lúmenes abiertos.", facts: () => [['nucleus', "ninguno en la madurez"]] },
  plates: { text: "Placas cribosas: paredes terminales perforadas. La savia fluye por los poros; si hay daño, se sellan.", facts: () => [] },
  companion: { text: "Células acompañantes: núcleo, ribosomas y muchas mitocondrias. Mantienen vivo el tubo criboso y lo cargan de sacarosa.", facts: () => [['loading', "activo: cotransporte H⁺–sacarosa"]] },
  plasmo: { text: "Plasmodesmos: canales a través de las paredes que unen la célula acompañante con el elemento de tubo criboso.", facts: () => [] },
  sap: { text: "Savia del floema: sobre todo sacarosa en agua, con aminoácidos y hormonas, que se mueve bajo presión.", facts: () => [] },
  source: { text: "Una fuente: aquí una célula de hoja que produce sacarosa por fotosíntesis y la carga en el floema.", facts: () => [["Ψp del floema", `${sg(M.SRC.psiP)} MPa`], ["Ψ del floema", `${f(M.SRC_PSI, 1)} MPa`]] },
  sink: { text: "Un sumidero: aquí una célula de raíz que usa sacarosa en la respiración o la almacena como almidón.", facts: () => [["Ψp del floema", `${sg(M.SNK.psiP)} MPa`], ["Ψ del floema", `${f(M.SNK_PSI, 1)} MPa`]] },
  phl: { text: "El tubo criboso entre ambos: alta presión en el extremo de la fuente, menor en el del sumidero.", facts: () => [["diferencia de presión", `${f(M.DRIVE, 1)} MPa`]] },
  xyl: { text: "El xilema a su lado: de él entra agua al floema en la fuente y a él regresa en el sumidero.", facts: () => [] },
  sucrose: { text: "Sacarosa: se carga en la fuente, se transporta por flujo masivo y se descarga en el sumidero.", facts: s => [['now', M.flowStep(s.c)]] },
  fwater: { text: "Agua: sigue a la sacarosa hacia el floema por ósmosis y vuelve a salir en el sumidero.", facts: () => [] },
  massflow: { text: "Flujo masivo: toda la savia se mueve en conjunto, siguiendo el gradiente de presión.", facts: () => [["velocidad (trazador)", `${f(M.TRACER_RATE)} m/h`]] },
  tbath: { text: "El baño: cuantos más puntos de tinta, mayor es su concentración de solutos.", facts: cellFacts },
  twall: { text: "La pared celular: de celulosa, lo bastante fuerte para resistir la presión de un protoplasto hinchado.", facts: s => [["presión sobre ella", `${r0(M.plantPsiP(s.c))} kPa`]] },
  proto: { text: "El protoplasto: membrana, citoplasma y vacuola (azul). Llena la pared cuando está turgente y se separa de ella cuando se plasmoliza.", facts: s => [['state', M.plantState(s.c)], ['volume', `${f(M.plantVol(s.c))} × lleno`], ["Ψp", `${r0(M.plantPsiP(s.c))} kPa`]] },
  rbc: { text: "Un glóbulo rojo no tiene pared: se hincha en un baño hipotónico y se encoge en uno hipertónico.", facts: s => [['volume', `${f(M.rbcVol(s.c))} × normal`], ...cellFacts(s)] },
  tflow: { text: "Movimiento neto de agua: por ósmosis, hacia la mayor concentración de solutos.", facts: s => [['now', M.cellC(s.c) > M.bathC(s.c) + 0.005 ? "hacia el interior de las células" : M.cellC(s.c) < M.bathC(s.c) - 0.005 ? "hacia el exterior de las células" : 'none']] },
  pdata: { text: "Cada punto: el cambio porcentual medio de masa de los cilindros en una concentración (datos hipotéticos de un grupo).", facts: () => M.POT.C.map((c, i) => [`${c} M`, `${sg(M.POT.pct[i])}%`]) },
  pfit: { text: "La recta de mínimos cuadrados que pasa por las medias.", facts: () => [['intercept', `${sg(M.POT_INT)}%`], ['slope', `${f(M.POT_SLOPE, 1)}% por M`]] },
  pcross: { text: "Donde la recta cruza el cero: el tejido no gana ni pierde agua. Esa disolución es isotónica con él.", facts: () => [['concentration', `${f(M.POT_X0)} M`], ["Ψ (HL)", `${r0(M.POT_PSI)} kPa`]] },
  cores: { text: "Los cilindros, antes y después de remojarse (cambio de longitud exagerado): más largos en disoluciones diluidas, más cortos en las concentradas.", facts: () => [] },
  utube: { text: "Un osmómetro: agua pura y una disolución de sacarosa separadas por una membrana.", facts: () => [] },
  membrane: { text: "Una membrana parcialmente permeable: el agua la cruza; la sacarosa no.", facts: () => [] },
  purewater: { text: "Agua pura a presión atmosférica: Ψ = 0 por definición.", facts: () => [['Ψ', "0 kPa"]] },
  solution: { text: "La disolución de sacarosa: sus solutos reducen Ψs; la presión del émbolo aumenta Ψp.", facts: s => [["Ψs", `${r0(M.OSM_PSIS)} kPa`], ["Ψp", `${sg(M.osmPsiP(s.c), 0)} kPa`], ['Ψ', `${r0(M.osmPsi(s.c))} kPa`]] },
  piston: { text: "El émbolo: presión aplicada a la disolución, un potencial de presión positivo, como el que la pared celular aplica a una célula turgente.", facts: s => [["Ψp", `${sg(M.osmPsiP(s.c), 0)} kPa`]] },
  omove: { text: "El agua va de mayor Ψ a menor: hacia la disolución mientras su Ψ es menor que cero, y hacia afuera cuando el émbolo la lleva por encima.", facts: s => [['now', M.osmPsi(s.c) < -5 ? "hacia la disolución" : M.osmPsi(s.c) > 5 ? "fuera de la disolución" : "sin movimiento neto"]] },
};
