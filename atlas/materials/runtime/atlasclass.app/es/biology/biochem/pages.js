// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, LIVE } from './world.js';

const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const f2 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(2);
const H2O = "H<sub>2</sub>O";
const capRows = M.CAP.radii.map(r => [r, M.capHeight(r)]);
const tEnd = M.HEAT.tEnd, TwEnd = M.temp(M.HEAT.cWater, tEnd), TeEnd = M.temp(M.HEAT.cEthanol, tEnd);
const qHeat = M.HEAT.P * tEnd;                                   // J delivered to each liquid
const maltose = M.polymerMass(2), hexa = M.polymerMass(M.POLY.n);
const fatG = M.STORE / M.ENERGY.fat, carbG = M.STORE / M.ENERGY.carb;
const CH = M.CHARGAFF;
const HB = M.HELIX.seq;
const elRow = el => M.CLASSES.map(C => `<td>${C.els.includes(el) ? (el === 'P' && C.key === 'lipid' ? '✓*' : '✓') : ''}</td>`).join('');

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Química de la vida", sub: "las moléculas que lo hacen funcionar",
    body: `
      <p class="lede">Un ser vivo está construido con unos pocos tipos de átomos, organizados en unos pocos tipos de moléculas grandes, todo ello bañado en agua.</p>
      <p>La figura es agua líquida. Cada molécula tiene un oxígeno (rojo) y dos hidrógenos (blancos). Los enlaces azules son <b>puentes de hidrógeno</b>: atracciones débiles entre el hidrógeno de una molécula y el oxígeno de la siguiente. Se forman y se rompen constantemente mientras las moléculas se mueven.</p>
      <p>Esos enlaces explican por qué el agua se adhiere a sí misma y a las superficies, y por qué resiste los cambios de temperatura.</p>
      <p>Este capítulo empieza con el agua, sigue con los elementos de la vida y luego con las reacciones que unen moléculas pequeñas para formar moléculas grandes. Termina con las cuatro clases de macromoléculas biológicas: <b>carbohidratos</b>, <b>lípidos</b>, <b>ácidos nucleicos</b> y <b>proteínas</b>. En cada una, el orden y la forma de las partes determinan lo que hace la molécula.</p>`,
    cam: { target: [ST.water, 0, 0], az: 14, el: 10, dist: 24 }, lit: null, look: {}, scene: 'water',
    fig: "Agua líquida",
  },
  {
    kicker: '1.1', title: "El agua es polar", sub: "y los puentes de hidrógeno la mantienen unida",
    body: `
      <p class="lede">El oxígeno atrae los electrones compartidos con más fuerza que el hidrógeno. Ese reparto desigual hace polar al agua, y la polaridad produce los puentes de hidrógeno.</p>
      <p>Cada enlace O–H del agua es un <b>enlace covalente</b>: los átomos comparten un par de electrones. El oxígeno es más <b>electronegativo</b> (${M.EN.O} en la escala de Pauling, frente a ${M.EN.H} del hidrógeno), así que los electrones compartidos pasan más tiempo cerca del oxígeno. El enlace es un <b>enlace covalente polar</b>.</p>
      <p>El resultado es una <b>carga parcial negativa</b> (δ−) en el oxígeno y una <b>carga parcial positiva</b> (δ+) en cada hidrógeno. La molécula es angular, con ${M.WATER.HOH}°, así que las cargas no se cancelan: el agua es una <b>molécula polar</b>.</p>
      <p>Un <b>puente de hidrógeno</b> es la atracción entre un hidrógeno δ+ y un átomo δ− (oxígeno o nitrógeno) de otra molécula, o de otra parte de la misma molécula grande. Es mucho más débil que un enlace covalente. Cada molécula de agua puede formar puentes de hidrógeno con hasta cuatro vecinas; en el líquido, los puentes duran solo fracciones de nanosegundo y luego se vuelven a formar.</p>
      <table class="data">
        <tr><th></th>${M.HYDRIDES.map(h => `<td>${h.f}</td>`).join('')}</tr>
        <tr><th>masa molar (g/mol)</th>${M.HYDRIDES.map(h => `<td>${h.M}</td>`).join('')}</tr>
        <tr><th>punto de ebullición (°C)</th>${M.HYDRIDES.map(h => `<td>${f1(h.bp)}</td>`).join('')}</tr>
      </table>
      <p>Moléculas de tamaño parecido, con puntos de ebullición muy distintos. El agua hierve ${f1(M.HYDRIDES[0].bp - M.HYDRIDES[3].bp)} °C por encima del metano porque, para hervir, hay que romper sus puentes de hidrógeno. Los puentes de hidrógeno también mantienen unidas las dos cadenas del ADN y ayudan a plegar las proteínas.</p>`,
    cam: { target: [ST.water, 0, 0], az: -8, el: 6, dist: 21 }, lit: 'hbonds', look: {}, scene: 'water',
    fig: "Puentes de hidrógeno: se forman y se rompen",
  },
  {
    kicker: '1.1', title: "Cohesión y adhesión", sub: "el agua atrae al agua y a las superficies",
    body: `
      <p class="lede">Los puentes de hidrógeno entre moléculas de agua vecinas le dan al agua cohesión, adhesión y tensión superficial.</p>
      <p>La <b>cohesión</b> es la atracción del agua hacia el agua: los puentes de hidrógeno mantienen unidas las moléculas. La <b>adhesión</b> es la atracción del agua hacia otra superficie polar o con carga, como el vidrio o la pared celular de una planta. La <b>tensión superficial</b> es la cohesión en una superficie: la capa superior de moléculas es atraída hacia adentro y hacia los lados, así que la superficie actúa como una película estirada. Sostiene a un zapatero de agua.</p>
      <p>En la figura, tres tubos de vidrio están dentro del agua. La adhesión jala el agua hacia arriba por el vidrio y curva la superficie (el <b>menisco</b>); la cohesión arrastra el resto de la columna detrás. Cuanto más estrecho es el tubo, más pared hay por cada gramo de agua, y más alto sube el agua:</p>
      <table class="data">
        <tr><th>radio del tubo (mm)</th>${capRows.map(([r]) => `<td>${r}</td>`).join('')}</tr>
        <tr><th>altura del ascenso (mm)</th>${capRows.map(([, h]) => `<td>${f1(h)}</td>`).join('')}</tr>
      </table>
      <p>Si el radio se reduce a la mitad, la altura se duplica. Este ascenso es la <b>acción capilar</b>.</p>
      <p><b>En una planta.</b> El agua se evapora de las hojas y la columna de agua del xilema sube detrás de ella. La columna se mantiene unida por cohesión y se adhiere a las paredes del xilema por adhesión, así que un árbol puede subir agua decenas de metros sin bomba.</p>`,
    cam: { target: [ST.cap, 0.5, 0], az: 10, el: 8, dist: 27 }, lit: 'columns', look: {}, scene: 'cap',
    fig: "Ascenso capilar en tres tubos",
  },
  {
    kicker: '1.1', title: "El agua retiene calor", sub: "alto calor específico, alto calor de vaporización",
    body: `
      <p class="lede">El calor tiene que romper puentes de hidrógeno antes de poder acelerar las moléculas de agua. Por eso el agua se calienta despacio y solo se evapora si se lleva consigo mucho calor.</p>
      <p>El <b>calor específico</b> es la energía necesaria para elevar 1 g de una sustancia 1 °C. El del agua es ${M.HEAT.cWater} J/(g·°C), alto para un líquido. En la figura, calentadores iguales de ${M.HEAT.P} W funcionan durante ${tEnd} s bajo ${M.HEAT.m} g de agua y ${M.HEAT.m} g de etanol, y cada uno parte de ${M.HEAT.T0} °C:</p>
      <table class="data">
        <tr><th></th><th>calor específico (J/(g·°C))</th><th>después de ${tEnd} s (°C)</th></tr>
        <tr><td>agua</td><td>${M.HEAT.cWater}</td><td>${f1(TwEnd)}</td></tr>
        <tr><td>etanol</td><td>${M.HEAT.cEthanol}</td><td>${f1(TeEnd)}</td></tr>
      </table>
      <p><b>Ejemplo resuelto.</b> Cada líquido recibe ${M.HEAT.P} W × ${tEnd} s = ${qHeat} J. Para el agua, Δ<i>T</i> = <i>q</i>/(<i>mc</i>) = ${qHeat}/(${M.HEAT.m} × ${M.HEAT.cWater}) = ${f1(TwEnd - M.HEAT.T0)} °C. El mismo calor calienta el etanol ${f1(TeEnd - M.HEAT.T0)} °C.</p>
      <p>Un calor específico alto permite que un organismo, un lago o una costa mantengan una temperatura estable mientras el aire a su alrededor cambia: es parte del mantenimiento de la <b>homeostasis</b>.</p>
      <p>El <b>calor de vaporización</b> es la energía necesaria para evaporar 1 g de líquido. El del agua es ${M.VAP.water37} kJ/g a la temperatura corporal (el del etanol, ${M.VAP.ethanol} kJ/g). Las moléculas que escapan se llevan ese calor: es el <b>enfriamiento por evaporación</b>. Si una persona de ${M.BODY.mass} kg evapora ${M.BODY.sweat} g de sudor, este se lleva ${M.BODY.sweat} × ${M.VAP.water37} = ${Math.round(M.sweatHeat)} kJ, suficiente para enfriar el cuerpo unos ${f1(M.sweatCool)} °C.</p>`,
    cam: { target: [ST.heat - 0.2, 0, 0], az: 0, el: 4, dist: 34 }, lit: 'heatWater', look: {}, scene: 'heat',
    fig: "El mismo calor, dos líquidos",
  },
  {
    kicker: '1.2', title: "Los elementos de la vida", sub: "átomos del entorno, incorporados a moléculas nuevas",
    body: `
      <p class="lede">Un organismo construye sus moléculas con los átomos que toma del entorno. El carbono, el hidrógeno y el oxígeno forman la mayor parte de toda molécula biológica; el nitrógeno, el fósforo y el azufre están en algunas clases y en otras no.</p>
      <table class="data">
        <tr><th></th>${M.CLASSES.map(C => `<th>${C.name.toLowerCase()}</th>`).join('')}</tr>
        ${M.ELEMS.map(el => `<tr><td>${el}</td>${elRow(el)}</tr>`).join('')}
      </table>
      <p>* El fósforo está en los <b>fosfolípidos</b>, los lípidos de las membranas (cuyas cabezas a menudo también llevan nitrógeno); las grasas y los esteroides son solo C, H y O.</p>
      <ul>
        <li>El <b>nitrógeno</b> está en las proteínas (todo aminoácido tiene un grupo amino) y en los ácidos nucleicos (todas las bases).</li>
        <li>El <b>fósforo</b> está en los ácidos nucleicos (el fosfato de cada nucleótido) y en los fosfolípidos. Las proteínas y los carbohidratos no tienen.</li>
        <li>El <b>azufre</b> está en las proteínas (en los grupos R de dos aminoácidos), pero no en los ácidos nucleicos.</li>
      </ul>
      <p>Esa diferencia es una herramienta. Un trazador de azufre radiactivo marca las proteínas de una célula y no su ADN; el fósforo radiactivo marca su ADN y ARN, y no sus proteínas.</p>
      <p>Los átomos vienen del entorno: una planta toma el carbono del CO<sub>2</sub>, el hidrógeno y el oxígeno del agua, y el nitrógeno, el fósforo y el azufre de los iones del suelo. Un animal los obtiene como alimento. Por masa, un ser humano es ${M.BODY_PCT.slice(0, 4).map(([e, p]) => `${p}% ${e}`).join(', ')}.</p>`,
    cam: { target: [ST.elem, 0.2, 0], az: 0, el: 6, dist: 30 }, lit: 'build', look: {}, scene: 'elem',
    fig: "Los elementos de cada clase",
  },
  {
    kicker: '1.3', title: "Construir y romper polímeros", sub: "síntesis por deshidratación e hidrólisis",
    body: `
      <p class="lede">Las moléculas biológicas grandes son <b>polímeros</b>: cadenas de subunidades pequeñas, los <b>monómeros</b>, unidas por enlaces covalentes. Cada enlace se forma al quitar una molécula de agua y se rompe al añadir una.</p>
      <p><b>Síntesis por deshidratación.</b> Se quita un grupo hidroxilo (–OH) de un monómero y un hidrógeno del otro. Los dos monómeros se unen por un enlace covalente, y el OH y el H salen juntos como una ${H2O}. Unir muchos monómeros de este modo es la <b>polimerización</b>.</p>
      <p>La <b>hidrólisis</b> («ruptura por agua») es lo inverso. Se añade agua en el enlace entre dos monómeros: el H va a un monómero, el OH al otro, y el enlace covalente se rompe. La digestión es hidrólisis.</p>
      <p>La figura pasa la misma película hacia adelante (sale agua) y hacia atrás (entra agua). Una cadena de <i>n</i> monómeros tiene <i>n</i> − 1 enlaces, así que liberó <i>n</i> − 1 moléculas de agua al formarse y toma <i>n</i> − 1 para descomponerse.</p>
      <p><b>Ejemplo resuelto.</b> La glucosa tiene una masa molar de ${M.MASS.glucose} g/mol; el agua, ${M.MASS.water}. Dos glucosas unidas: 2 × ${M.MASS.glucose} − ${M.MASS.water} = ${f2(maltose)} g/mol. La cadena de ${M.POLY.n} de la figura: ${M.POLY.n} × ${M.MASS.glucose} − ${M.POLY.n - 1} × ${M.MASS.water} = ${f2(hexa)} g/mol.</p>
      <p>Las células usan enzimas para acelerar ambas reacciones. Construir polímeros requiere energía; la hidrólisis la libera.</p>`,
    cam: { target: [ST.poly, 0.2, 0], az: 0, el: 6, dist: 31 }, lit: 'released', look: {}, scene: 'poly',
    fig: "Sale agua, entra agua",
  },
  {
    kicker: '1.4', title: "Carbohidratos", sub: "azúcares y cadenas de azúcares",
    body: `
      <p class="lede">Los <b>monosacáridos</b>, azúcares simples como la glucosa y la fructosa, son los monómeros de los carbohidratos. Los enlaces covalentes los unen en <b>polisacáridos</b>, carbohidratos complejos que pueden ser lineales o ramificados.</p>
      <p>Dos monosacáridos forman un <b>disacárido</b> (sacarosa, lactosa, maltosa); cientos o miles forman un polisacárido. Los carbohidratos están hechos solo de C, H y O.</p>
      <p>La forma sigue a la función:</p>
      <table class="data">
        <tr><th>polisacárido</th><th>forma</th><th>función</th></tr>
        <tr><td>celulosa</td><td>lineal</td><td>paredes celulares de las plantas: las cadenas quedan lado a lado, unidas por puentes de hidrógeno en fibras resistentes</td></tr>
        <tr><td>almidón</td><td>lineal y ramificado</td><td>reserva de energía en las plantas</td></tr>
        <tr><td>glucógeno</td><td>muy ramificado</td><td>reserva de energía en los animales (hígado, músculo)</td></tr>
        <tr><td>quitina</td><td>lineal</td><td>paredes celulares de los hongos, exoesqueletos de los insectos</td></tr>
      </table>
      <p>En la figura, ambas cadenas añaden un azúcar por cada extremo en crecimiento en cada paso. La cadena lineal tiene un extremo. La ramificada tiene un extremo en cada rama, así que en el mismo tiempo gana muchos más azúcares, y una enzima puede quitarlos con la misma rapidez. Por eso el glucógeno, muy ramificado, es la reserva a la que un animal recurre con urgencia.</p>
      <p>Incluso un pequeño cambio en la forma de unir los monómeros cambia la molécula: los humanos digerimos el almidón, pero ninguna enzima humana hidroliza la celulosa.</p>`,
    cam: { target: [ST.carb - 0.1, -0.3, 0], az: 0, el: 5, dist: 29 }, lit: 'branched', look: {}, scene: 'carb',
    fig: "Un extremo o muchos",
  },
  {
    kicker: '1.5', title: "Grasas saturadas e insaturadas", sub: "cómo un pliegue en la cola funde una grasa",
    body: `
      <p class="lede">Los <b>lípidos</b> son moléculas en su mayoría no polares, <b>hidrofóbicas</b>: no se mezclan con el agua. Lo que hace un lípido depende de cómo se ensamblan sus partes.</p>
      <p>Muchos lípidos se construyen a partir de <b>ácidos grasos</b>: cadenas largas de hidrocarburo con un grupo carboxilo en un extremo. Una grasa (un <b>triglicérido</b>) son tres ácidos grasos unidos al glicerol por síntesis por deshidratación.</p>
      <p>Un ácido graso <b>saturado</b> tiene solo enlaces sencillos entre sus carbonos: contiene todos los hidrógenos que puede y su cadena es recta. Un ácido graso <b>insaturado</b> tiene al menos un doble enlace carbono–carbono, que dobla la cadena. Cuantos más dobles enlaces, más insaturado es.</p>
      <p>Las cadenas rectas se empaquetan bien y se atraen a lo largo de toda su longitud, por eso las grasas saturadas son sólidas a temperatura ambiente (mantequilla, manteca). Las cadenas dobladas no se pueden empaquetar, así que las grasas insaturadas son líquidas (aceite de oliva). Cuatro ácidos grasos de 18 carbonos:</p>
      <table class="data">
        <tr><th>ácido graso</th><th>enlaces C=C</th><th>punto de fusión (°C)</th></tr>
        ${M.FATTY.map(F => `<tr><td>${F.name}</td><td>${F.db}</td><td>${f1(F.mp)}</td></tr>`).join('')}
      </table>
      <p>Cuanto más insaturado es un lípido, más líquido es a una temperatura dada. Las membranas ricas en colas insaturadas se mantienen fluidas en el frío.</p>`,
    cam: { target: [ST.fat + 1.2, 0.5, 0], az: 0, el: 5, dist: 34 }, lit: 'double', look: {}, scene: 'fat',
    fig: "Las colas rectas se empaquetan; las dobladas no",
  },
  {
    kicker: '1.5', title: "Qué hacen los lípidos", sub: "almacenan energía, envían señales y construyen membranas",
    body: `
      <p class="lede">Las grasas, los esteroides y los fosfolípidos son todos lípidos, y cada uno cumple una función distinta.</p>
      <p>Las <b>grasas</b> almacenan energía y apoyan el funcionamiento de la célula; bajo la piel de los mamíferos también aíslan. Un gramo de grasa produce unos ${M.ENERGY.fat} kJ, más del doble de los ${M.ENERGY.carb} kJ de un gramo de carbohidrato. Almacenar ${M.STORE} kJ requiere ${Math.round(fatG)} g de grasa, pero ${Math.round(carbG)} g de carbohidrato.</p>
      <p>Los <b>esteroides</b> son lípidos formados por cuatro anillos de carbono fusionados. Muchos son hormonas (testosterona, estrógeno, cortisol) que regulan el crecimiento y el desarrollo, el metabolismo energético y la homeostasis.</p>
      <p>El <b>colesterol</b> es un esteroide que se ubica entre las colas de las membranas de las células animales (azul en la figura) y les da estabilidad estructural.</p>
      <p>Un <b>fosfolípido</b> tiene dos colas de ácido graso y una cabeza que lleva un grupo fosfato. La cabeza es polar, <b>hidrofílica</b>; las colas son no polares, hidrofóbicas. Una molécula con ambos tipos de extremo es <b>anfipática</b>.</p>
      <p>En agua, los fosfolípidos se agrupan en una <b>bicapa lipídica</b>: dos láminas, con las cabezas hacia el agua a ambos lados y las colas ocultas en medio. La membrana plasmática de toda célula, y las membranas de sus organelos, son una bicapa así. Las moléculas pequeñas no polares pueden atravesar su interior; los iones y las moléculas polares grandes no.</p>`,
    cam: { target: [ST.bilayer, 0, 0], az: 8, el: 6, dist: 31 }, lit: 'heads', look: {}, scene: 'bilayer',
    fig: "Una bicapa de fosfolípidos",
  },
  {
    kicker: '1.6', title: "Ácidos nucleicos", sub: "una cadena de nucleótidos, con dos extremos distintos",
    body: `
      <p class="lede">El ADN y el ARN almacenan información biológica como una secuencia de monómeros llamados <b>nucleótidos</b>.</p>
      <p>Cada nucleótido tiene tres partes:</p>
      <ul>
        <li>un <b>azúcar</b> de cinco carbonos: <b>desoxirribosa</b> en el ADN, <b>ribosa</b> en el ARN;</li>
        <li>un grupo <b>fosfato</b>;</li>
        <li>una <b>base nitrogenada</b>: adenina (A), guanina (G), citosina (C) y timina (T) en el ADN, o uracilo (U) en el ARN.</li>
      </ul>
      <p>Los enlaces covalentes unen el fosfato de un nucleótido con el azúcar del siguiente y forman un <b>esqueleto de azúcar y fosfato</b> con las bases hacia afuera. El orden de las bases a lo largo de él es la información.</p>
      <p>La cadena tiene dirección. Los carbonos de sus azúcares están numerados y los dos extremos son distintos: el <b>extremo 5′</b> (“cinco prima”) tiene un fosfato libre en el carbono 5′ del azúcar; el <b>extremo 3′</b> tiene un hidroxilo libre en el carbono 3′ del azúcar.</p>
      <p>Cuando se forma un ácido nucleico, cada nucleótido nuevo se une al <b>extremo 3′</b> de la cadena en crecimiento, como en la figura. Por eso las cadenas siempre crecen en dirección 5′ → 3′, y una secuencia se escribe en ese sentido: 5′-${M.STRAND.seq}-3′.</p>
    `,
    cam: { target: [ST.strand - 0.4, 0, 0], az: 10, el: 5, dist: 26 }, lit: 'incoming', look: {}, scene: 'strand',
    fig: "Una cadena crece por su extremo 3′",
  },
  {
    kicker: '1.6', title: "La doble hélice", sub: "cadenas antiparalelas, bases apareadas",
    body: `
      <p class="lede">El ADN son dos cadenas enrolladas en una <b>doble hélice</b>, que corren en sentidos opuestos y se mantienen unidas por puentes de hidrógeno entre sus bases.</p>
      <p>Las cadenas son <b>antiparalelas</b>: una va de 5′ → 3′ hacia arriba de la hélice y la otra de 5′ → 3′ hacia abajo. Los esqueletos de azúcar y fosfato están por fuera; las bases se aparean en el centro.</p>
      <p>El apareamiento es específico. La <b>adenina se aparea con la timina</b> (A–T), con dos puentes de hidrógeno; la <b>guanina se aparea con la citosina</b> (G–C), con tres. Así, cada cadena determina la secuencia de la otra: son <b>complementarias</b>. En el ARN, la adenina se aparea con el uracilo (A–U).</p>
      <p>Como A siempre se aparea con T y G con C, el ADN de doble cadena tiene tanta A como T y tanta G como C. Chargaff midió el ADN humano:</p>
      <table class="data">
        <tr><th>base</th><td>A</td><td>T</td><td>G</td><td>C</td></tr>
        <tr><th>% molar</th><td>${CH.A}</td><td>${CH.T}</td><td>${CH.G}</td><td>${CH.C}</td></tr>
      </table>
      <p><b>Ejemplo resuelto.</b> Si una muestra de ADN tiene 30% de A, también tiene 30% de T; el otro 40% es G y C en partes iguales, 20% cada una.</p>
      <p>Los ${HB.length} pares de la figura, ${HB}, son ${f1(M.gcPercent(HB))}% G–C, unidos por ${M.hbTotal(HB)} puentes de hidrógeno. Más pares G–C significan más puentes de hidrógeno y una temperatura más alta para separar las cadenas.</p>
      <table class="data">
        <tr><th></th><th>ADN</th><th>ARN</th></tr>
        <tr><td>azúcar</td><td>desoxirribosa</td><td>ribosa</td></tr>
        <tr><td>bases</td><td>A, T, G, C</td><td>A, U, G, C</td></tr>
        <tr><td>cadenas</td><td>generalmente dos</td><td>generalmente una</td></tr>
      </table>
    `,
    cam: { target: [ST.helix, 0, 0], az: 0, el: 8, dist: 23 }, lit: 'pairs', look: {}, scene: 'helix',
    fig: "La doble hélice",
  },
  {
    kicker: '1.7', title: "Proteínas: cadenas de aminoácidos", sub: "enlaces peptídicos y grupos R",
    body: `
      <p class="lede">Una proteína es una o más cadenas lineales de <b>aminoácidos</b>, unidos por <b>enlaces peptídicos</b> covalentes. Una cadena es un <b>polipéptido</b>.</p>
      <p>Todo aminoácido tiene un carbono central unido a cuatro cosas: un hidrógeno, un <b>grupo amino</b> (–NH<sub>2</sub>), un <b>grupo carboxilo</b> (–COOH) y un <b>grupo R</b> (cadena lateral) variable. Los veinte aminoácidos se diferencian solo por sus grupos R.</p>
      <p>Un enlace peptídico se forma por síntesis por deshidratación entre el carboxilo de un aminoácido y el amino del siguiente, y libera una ${H2O}. La cadena tiene un <b>extremo N</b> (un amino libre) y un <b>extremo C</b> (un carboxilo libre), y crece por el extremo C, como en la figura.</p>
      <p>Los grupos R se dividen en tres tipos según su propiedad química:</p>
      <table class="data">
        <tr><th>grupo R</th><th>comportamiento en agua</th></tr>
        <tr><td>no polar (gris)</td><td>hidrofóbico: se agrupa lejos del agua</td></tr>
        <tr><td>polar (azul)</td><td>hidrofílico: forma puentes de hidrógeno con el agua</td></tr>
        <tr><td>con carga, iónico (rojo)</td><td>hidrofílico: atrae cargas opuestas</td></tr>
      </table>
      <p>La forma en que interactúan los grupos R decide la forma, y por lo tanto la función, de cada región de la proteína.</p>
      <p><b>Ejemplo resuelto.</b> Un polipéptido de 300 aminoácidos tiene 299 enlaces peptídicos; con residuos de unos ${M.RESIDUE.avg} daltons en promedio, tiene una masa de unos 300 × ${M.RESIDUE.avg} = ${300 * M.RESIDUE.avg / 1000} kDa.</p>
    `,
    cam: { target: [ST.peptide + 0.4, -0.2, 0], az: 0, el: 5, dist: 31 }, lit: 'rgroups', look: {}, scene: 'peptide',
    fig: "Un polipéptido crece",
  },
  {
    kicker: '1.7', title: "Cuatro niveles de estructura de las proteínas", sub: "primaria, secundaria, terciaria, cuaternaria",
    body: `
      <p class="lede">La secuencia de aminoácidos decide cómo se pliega una cadena, y la forma plegada decide lo que hace la proteína.</p>
      <p>La <b>estructura primaria</b> es la secuencia de aminoácidos, unidos por enlaces peptídicos. Determina todos los niveles superiores.</p>
      <p>La <b>estructura secundaria</b> es el plegamiento local, mantenido por puentes de hidrógeno entre átomos del <b>esqueleto</b> (no de los grupos R): espirales llamadas <b>hélices α</b> y <b>láminas plegadas β</b>.</p>
      <p>La <b>estructura terciaria</b> es la forma tridimensional de toda la cadena, mantenida por interacciones entre grupos R: puentes de hidrógeno, <b>interacciones hidrofóbicas</b> (grupos R no polares agrupados en el interior, lejos del agua), enlaces iónicos entre grupos R con carga y <b>puentes disulfuro</b> covalentes entre dos cisteínas (en rojo en la figura).</p>
      <p>La <b>estructura cuaternaria</b> es la disposición de dos o más polipéptidos en una proteína. La hemoglobina tiene cuatro: dos cadenas α de ${M.HEMOGLOBIN.alpha} aminoácidos y dos cadenas β de ${M.HEMOGLOBIN.beta}.</p>
      <p>Los cuatro niveles juntos dan a la proteína su función. El calor, un pH extremo o algunas sustancias químicas rompen los enlaces débiles de los niveles superiores, y la proteína se despliega y deja de funcionar: se <b>desnaturaliza</b>. Los enlaces peptídicos de la estructura primaria se conservan.</p>
      <p>Si cambias un aminoácido, el plegamiento puede cambiar. En la hemoglobina de la anemia falciforme, un grupo R con carga se sustituye por uno no polar, y la proteína se pega a las vecinas.</p>
    `,
    cam: { target: [ST.fold, 0.2, 0], az: 12, el: 8, dist: 30 }, lit: 'chainA', look: {}, scene: 'fold',
    fig: "Una proteína se pliega y luego se desnaturaliza",
  },
];

const W = M.WATER;
export const PLATES = {
  waters: { text: "Agua líquida: las moléculas se empujan y dan vueltas, cada una unida por puentes de hidrógeno a algunas de sus vecinas en cada instante.", facts: () => [["Distancia O–O", `unos ${W.OO} Å`], ["Puentes de H por molécula", "hasta 4"]] },
  water: { text: "Una molécula de agua. Dos enlaces covalentes polares O–H, con un ángulo de 104.5°. El oxígeno atrae hacia sí los electrones compartidos, por lo que tiene una carga parcial negativa y cada hidrógeno una carga parcial positiva.", facts: () => [["Enlace O–H", `${W.OH} Å`], ["Ángulo H–O–H", `${W.HOH}°`], ["electronegatividad de O, H", `${M.EN.O}, ${M.EN.H}`]] },
  hbonds: { text: "Puentes de hidrógeno: cada uno une el hidrógeno δ+ de una molécula con el oxígeno δ− de otra. Son débiles y de corta duración, pero hay tantos que juntos mantienen unida el agua líquida.", facts: () => [["en pantalla ahora", `${LIVE.hb}`], ["se dibuja cuando H···O es menor que", `${W.hbMax} Å`]] },
  dish: { text: "El depósito. El agua de cada tubo es continua con él.", facts: () => [] },
  tubes: { text: "El vidrio es polar, así que el agua se adhiere a él. Cuanto más estrecho es el tubo, más vidrio hay por cada gramo de agua que contiene.", facts: () => M.CAP.radii.map(r => [`radio ${r} mm`, `sube ${f1(M.capHeight(r))} mm`]) },
  columns: { text: "La adhesión atrae el agua por el vidrio en el borde; la cohesión atrae tras ella el resto de la columna, hasta que el peso de la columna equilibra la atracción.", facts: s => M.CAP.radii.map(r => [`r = ${r} mm`, `${f1(M.capHeight(r) * M.capRise(s.c))} mm`]) },
  heatWater: { text: "Agua: 4.18 joules elevan 1 °C un gramo. Gran parte del calor se usa en romper puentes de hidrógeno en lugar de acelerar las moléculas, por lo que la temperatura sube despacio.", facts: s => { const t = M.heatTime(s.c); return [['time', `${Math.round(t)} s`], ["calor suministrado", `${Math.round(M.HEAT.P * t)} J`], ['temperature', `${f1(M.temp(M.HEAT.cWater, t))} °C`]]; } },
  heatEthanol: { text: "Etanol: menos puentes de hidrógeno por molécula y menor calor específico. El mismo calor lo calienta unas 1.7 veces más.", facts: s => { const t = M.heatTime(s.c); return [['time', `${Math.round(t)} s`], ['temperature', `${f1(M.temp(M.HEAT.cEthanol, t))} °C`]]; } },
  tiles: { text: "Los seis elementos que forman la mayor parte de la masa de los seres vivos. Cada uno viene del entorno: el carbono del CO₂; el nitrógeno, el fósforo y el azufre, de iones del suelo o del agua, o de los alimentos.", facts: () => M.BODY_PCT.map(([e, p]) => [`${e}, % de la masa corporal`, `${p}`]) },
  build: { text: "Cada clase de macromolécula usa su propio conjunto de elementos. Observa qué mosaicos envían átomos: P solo para los ácidos nucleicos y los fosfolípidos, S solo para las proteínas.", facts: s => { const C = M.CLASSES[M.elemClass(s.c)]; return [["en construcción ahora", C.name.toLowerCase()], ['elements', C.els.join(', ') + (C.note ? ` (${C.note})` : '')]]; } },
  monomers: { text: "Monómeros: las subunidades con las que se construye un polímero. Cada uno tiene aquí un –OH en un extremo y un –H en un oxígeno en el otro.", facts: s => [["en la cadena", `${M.polyJoined(s.c) + 1}`]] },
  released: { text: "Agua. La síntesis por deshidratación toma un OH de un monómero y un H del siguiente: una molécula de agua por cada enlace formado. La hidrólisis gasta una molécula de agua por cada enlace roto.", facts: s => [['reaction', M.polyBuilding(s.c) ? "síntesis por deshidratación" : 'hydrolysis'], ['bonds', `${M.polyJoined(s.c)}`], ["agua liberada hasta ahora", `${M.polyJoined(s.c)}`]] },
  links: { text: "Los enlaces covalentes entre monómeros, cada uno a través de un oxígeno. Se forman quitando agua y se rompen añadiéndola.", facts: s => [['bonds', `${M.polyJoined(s.c)}`]] },
  linear: { text: "Un polisacárido lineal, como la celulosa. Un solo extremo en crecimiento: un azúcar añadido por paso.", facts: () => [['sugars', `${LIVE.lin}`], ['ends', '1']] },
  branched: { text: "Un polisacárido ramificado, como el glucógeno. Cada rama tiene un extremo, y cada extremo puede ganar o perder un azúcar a la vez.", facts: () => [['sugars', `${LIVE.br}`], ['ends', `${LIVE.ends}`]] },
  saturated: { text: "Ácidos grasos saturados: solo enlaces sencillos, cadenas rectas. Se empaquetan muy juntos, por lo que las grasas formadas con ellos son sólidas a temperatura ambiente.", facts: () => [["Enlaces C=C", '0'], ["el ácido esteárico se funde a", `${M.FATTY[0].mp} °C`]] },
  unsaturated: { text: "Ácidos grasos insaturados: cada uno tiene un doble enlace que dobla la cadena. No pueden empaquetarse, así que la grasa sigue líquida.", facts: () => [["Enlaces C=C", "1 cada uno"], ["el ácido oleico se funde a", `${M.FATTY[1].mp} °C`]] },
  double: { text: "Un doble enlace carbono–carbono cis. No puede girar, así que la cadena permanece doblada ahí.", facts: () => [["pliegue (dibujado)", `${M.KINK}°`]] },
  heads: { text: "Las cabezas llevan un grupo fosfato y son polares, por lo que miran hacia el agua a ambos lados de la membrana.", facts: () => [["por fosfolípido", "una cabeza, dos colas"]] },
  tails: { text: "Dos colas de ácido graso por fosfolípido, no polares. Quedan ocultas del agua en el centro de la bicapa. Las colas insaturadas dobladas mantienen fluida la membrana.", facts: () => [] },
  chol: { text: "El colesterol, un esteroide. Su pequeño hidroxilo queda entre las cabezas y sus anillos rígidos entre las colas, lo que da estabilidad a la membrana de una célula animal.", facts: () => [] },
  bwater: { text: "Agua a ambos lados: el citoplasma por dentro y el líquido por fuera de la célula.", facts: () => [] },
  phosphates: { text: "Los fosfatos unen azúcar con azúcar: el carbono 3′ de uno con el carbono 5′ del siguiente. Junto con los azúcares forman el esqueleto.", facts: s => [["nucleótidos añadidos", `${M.strandCycle(s.c)}`]] },
  sugars: { text: "Desoxirribosa, un azúcar de cinco carbonos. Su carbono 5′ lleva el fosfato; su carbono 3′ lleva el hidroxilo al que se une el siguiente nucleótido.", facts: () => [["en el ARN", 'ribose']] },
  bases: { text: "Las bases llevan la información: la secuencia a lo largo de la cadena.", facts: () => [["secuencia (repetida)", `5′-${M.STRAND.seq}-3′`]] },
  incoming: { text: "El siguiente nucleótido. Se une al hidroxilo 3′ libre en la parte superior de la cadena, por lo que la cadena crece en dirección 5′ → 3′.", facts: s => [["siguiente base", M.STRAND.seq[(M.strandCycle(s.c) + 1) % 8]]] },
  strand1: { text: "Una cadena: un esqueleto de azúcar y fosfato con las bases orientadas hacia adentro, que va de 5′ → 3′ hacia arriba de la hélice.", facts: () => [['sequence', `5′-${HB}-3′`]] },
  strand2: { text: "La otra cadena, complementaria y antiparalela: 5′ → 3′ hacia abajo de la hélice.", facts: () => [['sequence', `5′-${[...HB].reverse().map(b => M.PAIR[b]).join('')}-3′`]] },
  pairs: { text: "Pares de bases: A con T por dos puentes de hidrógeno (las esferas blancas), G con C por tres.", facts: () => [["pares de bases", `${HB.length}`], ['G–C', `${f1(M.gcPercent(HB))}%`], ["puentes de hidrógeno", `${M.hbTotal(HB)}`], ["por vuelta", `${M.HELIX.perTurn} bp`]] },
  backbone: { text: "El esqueleto repite nitrógeno del grupo amino, carbono central y carbono del grupo carboxilo. Los enlaces peptídicos (rojos) unen el carbono carboxilo de un aminoácido con el nitrógeno del siguiente.", facts: s => [["aminoácidos añadidos", `${M.peptideCycle(s.c)}`]] },
  rgroups: { text: "Los grupos R, uno por aminoácido: lo que hace diferente a cada uno de los veinte. Gris no polar, azul polar, rojo con carga.", facts: () => Object.entries(M.RCLASS).map(([k, v]) => [{ N: 'grey', P: 'blue', C: 'red' }[k], v]) },
  pwater: { text: "Cada enlace peptídico se forma por síntesis por deshidratación: una molécula de agua por enlace.", facts: () => [] },
  incomingAA: { text: "El siguiente aminoácido. Su grupo amino se une al carboxilo en el extremo C-terminal de la cadena.", facts: () => [] },
  chainA: { text: "Un polipéptido. Su secuencia es la estructura primaria; se enrolla y se pliega en láminas (secundaria), se pliega en una forma (terciaria) y aquí se une con una segunda cadena (cuaternaria).", facts: s => [['now', M.FOLD.names[M.foldStage(s.c)]], ["aminoácidos", `${M.FOLD.n}`]] },
  chainB: { text: "Un segundo polipéptido. Dos o más cadenas en una proteína forman su estructura cuaternaria.", facts: () => [] },
  hbonds2: { text: "Puentes de hidrógeno entre átomos del esqueleto: cada cuarto aminoácido en la hélice y entre las dos cadenas de la lámina. Forman la estructura secundaria.", facts: () => [] },
  disulfide: { text: "Un puente disulfuro: un enlace covalente entre los átomos de azufre de los grupos R de dos cisteínas, un tipo de enlace que mantiene la estructura terciaria.", facts: () => [] },
};
export const PRACTICE = {};   // the paid questions are in problems/biochem.mjs
