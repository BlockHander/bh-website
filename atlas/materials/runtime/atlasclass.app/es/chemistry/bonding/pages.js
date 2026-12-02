// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const sgn = x => x > 0 ? `+${x}` : x < 0 ? `−${-x}` : '0';
const L = k => M.LATTICE.find(x => x.f === k);
const NaF = L('NaF'), MgO = L('MgO'), RATIO = M.coulomb(MgO) / M.coulomb(NaF);
const sub = s => s.replace(/(\d+)/g, '<sub>$1</sub>');

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Estructura y propiedades de los compuestos", sub: "los enlaces y las formas que originan",
    body: `
      <p class="lede">Los átomos se enlazan porque los electrones atraídos por dos núcleos a la vez tienen menos energía que los retenidos por uno solo. La disposición de los electrones decide lo demás: el tipo de enlace, la forma de la molécula y el comportamiento de la sustancia.</p>
      <p>Los electrones pueden compartirse por igual, compartirse de forma desigual, pasar de un átomo a otro o repartirse entre todo un trozo de metal. Esos son el enlace covalente, covalente polar, iónico y metálico.</p>
      <p>En una molécula, los pares de electrones alrededor de cada átomo se separan lo más posible. Eso determina la forma. La figura recorre un átomo central a través de ${M.SHAPES.length} moléculas: al agregar o cambiar enlaces y pares libres (rojo), la forma cambia.</p>
      <p>Este capítulo trata los tipos de enlace, la curva de energía que da su longitud a un enlace, los sólidos iónicos y metálicos, los diagramas de Lewis, la resonancia y la carga formal, y las formas, la polaridad y la hibridación que se derivan de ellos.</p>`,
    cam: { target: [ST.vsepr, -0.6, 0], az: 18, el: 14, dist: 15 }, lit: 'lone', look: {}, scene: 'vsepr',
    fig: "Dominios de electrones y forma molecular",
  },
  {
    kicker: '2.1', title: "Tipos de enlaces químicos", sub: "compartidos, desplazados, cedidos",
    body: `
      <p class="lede">Un enlace es la atracción de dos núcleos por los mismos electrones. El tipo de enlace que se forma depende de qué tan fuerte atrae cada átomo a esos electrones.</p>
      <p>La <b>electronegatividad</b> es la atracción de un átomo sobre los electrones de un enlace. Aumenta a lo largo de un periodo y disminuye al bajar por un grupo; el flúor tiene la más alta. Valores en la escala de Pauling:</p>
      <table class="data">
        <tr>${['H', 'C', 'N', 'O', 'F', "Na", "Cl"].map(e => `<th>${e}</th>`).join('')}</tr>
        <tr>${['H', 'C', 'N', 'O', 'F', "Na", "Cl"].map(e => `<td>${M.EN[e].toFixed(2)}</td>`).join('')}</tr>
      </table>
      <p>Dos átomos idénticos comparten el par por igual: un enlace <b>covalente no polar</b>. Entre dos no metales distintos, el par queda más cerca del átomo más electronegativo, que tiene una carga parcial negativa, δ−; el otro tiene δ+. Ese es un enlace <b>covalente polar</b>. Entre un metal y un no metal el electrón se transfiere en la práctica, y quedan un catión y un anión unidos por su atracción: un enlace <b>iónico</b>.</p>
      <table class="data">
        <tr><th>enlace</th><th>ΔEN</th><th>tipo</th></tr>
        ${M.BONDS.map(B => `<tr><td>${B.a}–${B.b}</td><td>${f(M.dEN(B.a, B.b))}</td><td>${B.kind}</td></tr>`).join('')}
      </table>
      <p>A mayor diferencia, enlace más polar; no hay una línea nítida entre covalente polar e iónico. Como regla práctica, metal con no metal es iónico y no metal con no metal es covalente, pero la mejor evidencia son las propiedades de la sustancia. Los átomos metálicos enlazados entre sí comparten sus electrones de valencia por todo el trozo: enlace <b>metálico</b> (2.4).</p>`,
    cam: { target: [ST.types, -0.2, 0], az: 0, el: 6, dist: 22 }, lit: 'cloud', look: {}, scene: 'types',
    fig: "Dónde se ubica el par de enlace",
  },
  {
    kicker: '2.2', title: "Fuerza intramolecular y energía potencial", sub: "por qué un enlace tiene una longitud",
    body: `
      <p class="lede">Cuando dos átomos de hidrógeno se acercan, cada electrón es atraído por ambos núcleos y la energía disminuye. Si se acercan más, los dos núcleos se repelen y la energía sube bruscamente.</p>
      <p>La gráfica muestra la energía potencial frente a la distancia <i>r</i> entre los núcleos; el cero corresponde a los dos átomos muy separados. El fondo del pozo es donde la atracción y la repulsión se equilibran:</p>
      <ul>
        <li>su distancia es la <b>longitud de enlace</b>, ${M.H2.re} pm para el H<sub>2</sub>;</li>
        <li>su profundidad es la <b>energía de enlace</b>, ${M.H2.De} kJ/mol: la energía necesaria para separar los átomos.</li>
      </ul>
      <p>Las flechas rojas sobre los átomos muestran la fuerza neta: hacia dentro más allá de ${M.H2.re} pm, hacia fuera por dentro de esa distancia.</p>
      <p><b>Por enlace.</b> ${tex.inline(String.raw`\dfrac{${M.H2.De}\,000\ \text{J/mol}}{6.022\times10^{23}\ \text{mol}^{-1}} = ${(M.perBond(M.H2.De) * 1e19).toFixed(2)}\times10^{-19}\ \text{J}`)} para un enlace H–H.</p>
      <p>El Cl<sub>2</sub> (azul) tiene átomos más grandes: su pozo está más lejos, en ${M.CL2.re} pm, y es menos profundo, ${M.CL2.De} kJ/mol. Más pares compartidos entre los mismos dos átomos dan un enlace más corto y más fuerte:</p>
      <table class="data">
        <tr><th>enlace</th><th>orden</th><th>longitud (pm)</th><th>energía (kJ/mol)</th></tr>
        ${M.ORDER.map(b => `<tr><td>${b.name}</td><td>${b.order}</td><td>${b.len}</td><td>${b.E}</td></tr>`).join('')}
      </table>
      <p>Entre iones la atracción sigue la ley de Coulomb, ${tex.inline(String.raw`F \propto \dfrac{q_1 q_2}{r^2}`)}: cargas mayores e iones más pequeños se atraen con más fuerza.</p>`,
    cam: { target: [ST.pe + 0.3, 0.1, 0], az: 0, el: 3, dist: 37 }, lit: 'h2curve', look: {}, scene: 'pe',
    fig: "Energía de dos átomos de H según la distancia",
  },
  {
    kicker: '2.3', title: "Estructura de los sólidos iónicos", sub: "una red de cargas alternas",
    body: `
      <p class="lede">Un sólido iónico no tiene moléculas. Los cationes y aniones se apilan en una <b>red</b> tridimensional repetitiva, dispuestos de modo que cada ion queda rodeado de iones de carga opuesta.</p>
      <p>En el cloruro de sodio, cada Na<sup>+</sup> tiene seis vecinos Cl<sup>−</sup> y cada Cl<sup>−</sup> seis Na<sup>+</sup>, a ${M.NACL_D} pm de distancia. Esta disposición mantiene la atracción lo más alta y la repulsión lo más baja posible. El Cl<sup>−</sup> (${M.ION['Cl−']} pm) es mucho más grande que el Na<sup>+</sup> (${M.ION['Na+']} pm): agregar un electrón hace un anión más grande que su átomo, y quitar uno hace un catión más pequeño.</p>
      <p>La fuerza de la red sigue la ley de Coulomb según las cargas de los iones y la distancia entre sus centros:</p>
      <table class="data">
        <tr><th>sólido</th><th>cargas</th><th><i>d</i> (pm)</th><th>energía reticular (kJ/mol)</th></tr>
        ${M.LATTICE.map(x => `<tr><td>${sub(x.f)}</td><td>±${x.q}</td><td>${M.dIon(x)}</td><td>${x.U}</td></tr>`).join('')}
      </table>
      <p><b>Ejemplo.</b> MgO frente a NaF: las distancias son parecidas (${M.dIon(MgO)} y ${M.dIon(NaF)} pm), pero las cargas son el doble:</p>
      <div class="eq">${tex(String.raw`\frac{F_\text{MgO}}{F_\text{NaF}} = \frac{2\cdot2/${M.dIon(MgO)}^2}{1\cdot1/${M.dIon(NaF)}^2} = ${RATIO.toFixed(1)}`)}</div>
      <p>Por eso el MgO se funde a una temperatura mucho más alta (${MgO.mp} °C frente a ${NaF.mp} °C del NaF). La carga importa más que el tamaño.</p>
      <p>La misma imagen explica las propiedades. Los sólidos iónicos son duros y tienen puntos de fusión altos. Son <b>quebradizos</b>: si se desplaza una capa un ion, cargas iguales quedan frente a frente, se repelen y el cristal se fractura. No conducen la electricidad como sólidos, porque los iones están fijos; fundidos o disueltos, los iones se mueven y transportan corriente.</p>`,
    cam: { target: [ST.ionic, 0.3, 0], az: 24, el: 18, dist: 28 }, lit: 'cations', look: {}, scene: 'ionic',
    fig: "Cloruro de sodio, deslizado",
  },
  {
    kicker: '2.4', title: "Estructura de los metales y las aleaciones", sub: "cationes en un mar de electrones",
    body: `      <p class="lede">En un metal, los electrones de valencia abandonan sus átomos y se mueven por todo el sólido. El metal es una red de cationes unidos por este <b>mar de electrones deslocalizados</b>.</p>
      <p>Esto explica las propiedades de los metales. <b>Conducen</b> la electricidad y el calor, porque los electrones se mueven libremente. Son <b>maleables</b> y <b>dúctiles</b>: una capa de cationes puede deslizarse sobre la siguiente sin que nada se rompa, ya que los electrones la acompañan y nunca se enfrentan cargas iguales. Compara con el cristal iónico en 2.3.</p>
      <p>Una <b>aleación</b> es una mezcla de un metal con otros elementos y conserva las propiedades metálicas.</p>
      <ul>
        <li>En una <b>aleación sustitucional</b> los átomos son de tamaño similar y uno reemplaza al otro en los sitios de la red. Latón: zinc (${M.RAD.Zn} pm) en cobre (${M.RAD.Cu} pm), con radios que difieren en ${(M.radiusDiff("Cu", "Zn") * 100).toFixed(1)}%. Su densidad queda entre las de los dos metales.</li>
        <li>En una <b>aleación intersticial</b> átomos mucho más pequeños llenan los huecos entre los más grandes. Acero: carbono (${M.RAD.C} pm) en hierro (${M.RAD.Fe} pm). Los átomos pequeños se enlazan con la red y traban las capas, por lo que el acero es más rígido, y menos maleable y dúctil, que el hierro.</li>
      </ul>
      <p>En la figura, las filas superiores se desplazan un átomo hacia un lado: el cobre y el latón se deslizan; el acero se atora.</p>`,
    cam: { target: [ST.metal, 0.2, 0], az: 0, el: 8, dist: 41 }, lit: 'sea', look: {}, scene: 'metal',
    fig: "Cobre, latón y acero",
  },
  {
    kicker: '2.5', title: "Diagramas de Lewis", sub: "colocar los electrones de valencia",
    body: `      <p class="lede">Un <b>diagrama de Lewis</b> muestra todos los electrones de valencia de una molécula o un ion, como pares de enlace (líneas) entre átomos y pares libres (puntos) sobre un átomo.</p>
      <p>Dibujemos CO<sub>2</sub>, paso a paso:</p>
      <ol>
        <li><b>Cuenta</b> los electrones de valencia: ${tex.inline(String.raw`4 + 2\times6 = ${M.CO2_E}`)}. Suma uno por cada carga negativa de un ion; resta uno por cada carga positiva.</li>
        <li><b>Conecta</b> los átomos con enlaces sencillos. El átomo menos electronegativo va en el centro; el H nunca es central. Se usan ${4} electrones.</li>
        <li><b>Completa</b> los átomos externos hasta ocho con pares libres. Se usan los ${M.CO2_E}, pero el carbono tiene solo cuatro.</li>
        <li>Si al átomo central le faltan electrones, <b>mueve</b> pares libres de los átomos externos hacia enlaces. Con dos movimientos se obtiene O=C=O, y todos los átomos tienen octeto.</li>
      </ol>
      <p>En un octeto, los pares de enlace cuentan para ambos átomos. El hidrógeno tiene dos electrones, no ocho.</p>
      <p><b>Ejemplo.</b> El NH<sub>3</sub> tiene ${tex.inline(String.raw`5 + 3\times1 = ${M.NH3_E}`)} electrones de valencia: tres enlaces N–H usan seis, y los dos últimos son un par libre en el N.</p>
      <p>No todas las moléculas cumplen la regla del octeto. El boro en BF<sub>3</sub> tiene seis electrones. El NO tiene un número impar, 11, así que a un átomo le faltan electrones. Los átomos del periodo 3 en adelante pueden tener más de ocho, como el S en SF<sub>6</sub> (doce) y el P en PCl<sub>5</sub> (diez).</p>`,
    cam: { target: [ST.lewis, 0.1, 0], az: 0, el: 6, dist: 19 }, lit: 'moved', look: {}, scene: 'lewis',
    fig: "Dibujar el CO₂",
  },
  {
    kicker: '2.6', title: "Resonancia y carga formal", sub: "elegir y combinar diagramas de Lewis",
    body: `      <p class="lede">Algunas moléculas e iones tienen más de un diagrama de Lewis válido. La carga formal elige el mejor; la resonancia combina los equivalentes.</p>
      <p>La <b>carga formal</b> es la carga que tendría un átomo si cada par de enlace se compartiera exactamente por igual:</p>
      <div class="eq">${tex(String.raw`\text{FC} = V - L - \tfrac12 B`)}</div>
      <p>donde <i>V</i> son los electrones de valencia del átomo, <i>L</i> sus electrones en pares libres y <i>B</i> sus electrones de enlace. Las cargas formales suman la carga de la especie. El mejor diagrama tiene cargas formales lo más cercanas a cero posible y coloca cualquier carga formal negativa en el átomo más electronegativo.</p>
      <table class="data">
        <tr><th>CO<sub>2</sub></th><th>O</th><th>C</th><th>O</th></tr>
        <tr><td>O=C=O</td>${M.CO2_FC.double.map(v => `<td>${sgn(v)}</td>`).join('')}</tr>
        <tr><td>O≡C–O</td>${M.CO2_FC.triple.map(v => `<td>${sgn(v)}</td>`).join('')}</tr>
      </table>
      <p>O=C=O gana: todo ceros.</p>
      <p><b>Resonancia.</b> El nitrato, NO<sub>3</sub><sup>−</sup>, tiene ${M.NO3_E} electrones de valencia. Encajan tres diagramas, iguales salvo por cuál O tiene el doble enlace. En cada uno, el N tiene carga formal ${sgn(M.FC_NO3.N)}, el O con doble enlace ${sgn(M.FC_NO3.Od)} y los O con enlace sencillo ${sgn(M.FC_NO3.Os)}: total −1.</p>
      <p>El ion no es ninguno de ellos. Es el <b>híbrido de resonancia</b>, el promedio: el par π está <b>deslocalizado</b> en los tres enlaces. Cada enlace N–O tiene orden (2 + 1 + 1)/3 = 4/3, los tres tienen la misma longitud, entre la de un enlace sencillo y la de uno doble, y cada O lleva −⅔. El ion no alterna entre las estructuras.</p>`,
    cam: { target: [ST.res, -0.1, 0], az: 0, el: 5, dist: 19 }, lit: 'pis', look: {}, scene: 'res',
    fig: "Nitrato: tres estructuras, un híbrido",
  },
  {
    kicker: '2.7', title: "TRePEV y forma molecular", sub: "los dominios de electrones se separan",
    body: `      <p class="lede">Los pares de electrones alrededor de un átomo central se repelen y se separan tanto como pueden. Esto es la <b>repulsión de los pares de electrones de la capa de valencia</b>, RPECV (VSEPR).</p>
      <p>Cuenta los <b>dominios de electrones</b> del átomo central: cada par libre es uno, y cada enlace es uno, sea sencillo, doble o triple. El número de dominios fija su disposición; la <b>forma molecular</b> se nombra solo por los átomos.</p>
      <table class="data">
        <tr><th></th><th>dominios</th><th>pares libres</th><th>forma</th><th>ángulo</th></tr>
        ${M.SHAPES.map(S => `<tr><td>${S.f}</td><td>${S.n}</td><td>${S.lone.length}</td><td>${S.shape}</td><td>${S.angle}</td></tr>`).join('')}
      </table>
      <p>Un par libre es atraído por un solo núcleo y se extiende más que un par de enlace, así que comprime los enlaces: CH<sub>4</sub>, NH<sub>3</sub> y H<sub>2</sub>O tienen cuatro dominios, pero sus ángulos bajan de 109.5° a 107° y a 104.5°.</p>
      <p>Con cinco dominios, los pares libres ocupan las posiciones ecuatoriales, donde tienen más espacio. Con seis, dos pares libres quedan opuestos.</p>`,
    cam: { target: [ST.vsepr, -0.3, 0], az: 10, el: 12, dist: 20 }, lit: 'bonded', look: {}, scene: 'vsepr',
    fig: "Las formas de la TRePEV",
  },
  {
    kicker: '2.7', title: "Polaridad molecular", sub: "los dipolos de enlace se suman o se cancelan",
    body: `      <p class="lede">Una molécula es <b>polar</b> si su carga está desequilibrada: un extremo δ+ y el otro δ−. Para ello se necesitan enlaces polares y una forma en la que no se cancelen.</p>
      <p>Cada enlace polar tiene un <b>dipolo de enlace</b>, dibujado como una flecha hacia el átomo más electronegativo. El <b>dipolo neto</b> de la molécula es su suma como vectores.</p>
      <ul>
        <li>El CO<sub>2</sub> es lineal. Sus dos dipolos C=O son iguales y opuestos, así que es <b>no polar</b>, aunque ambos enlaces son polares. El BF<sub>3</sub> (trigonal plana) y el CH<sub>4</sub> y el CCl<sub>4</sub> (tetraédricos) se cancelan igual.</li>
        <li>El H<sub>2</sub>O es angular. Sus dos dipolos O–H apuntan en parte en la misma dirección y se suman en un dipolo neto hacia el O: es <b>polar</b>. También lo es el NH<sub>3</sub>, una pirámide con su par libre arriba.</li>
        <li>Cualquier átomo cambiado en una forma simétrica rompe el equilibrio: el CH<sub>2</sub>Cl<sub>2</sub> es polar.</li>
      </ul>
      <p>Entre placas cargadas, una molécula polar siente una fuerza que la hace girar. El agua gira para apuntar su extremo O a la placa positiva y su extremo H a la negativa. El CO<sub>2</sub> no siente una fuerza de giro neta y sigue girando libremente.</p>
      <p>Un par libre en el átomo central suele significar una molécula polar, salvo que la forma siga siendo simétrica, como en XeF<sub>2</sub> (lineal) y XeF<sub>4</sub> (cuadrada plana).</p>`,
    cam: { target: [ST.polar, 0, 0], az: 0, el: 6, dist: 22 }, lit: 'dipole', look: {}, scene: 'polar',
    fig: "Polares y no polares en un campo",
  },
  {
    kicker: '2.7', title: "Hibridación, enlaces σ y π", sub: "de qué está hecho un enlace doble",
    body: `      <p class="lede">El primer enlace entre dos átomos es un <b>enlace σ (sigma)</b>: los orbitales se traslapan de frente, sobre la línea entre los núcleos. Un segundo o tercer enlace es un <b>enlace π (pi)</b>: los orbitales p se traslapan lado a lado, arriba y abajo de esa línea.</p>
      <table class="data">
        <tr><th></th><th>C–C</th><th>σ</th><th>π</th><th>cada C</th><th>ángulo</th></tr>
        ${M.SIGMA.map(m => `<tr><td>${m.f}</td><td>${m.cc}</td><td>${m.sigma}</td><td>${m.pi}</td><td>${m.hyb}</td><td>${m.angle}</td></tr>`).join('')}
      </table>
      <p>Un enlace sencillo es un σ; un enlace doble es un σ y un π; un enlace triple es un σ y dos π. Todo enlace C–H es σ.</p>
      <p>Un enlace σ es simétrico alrededor de su eje, así que los dos extremos del etano giran libremente. Un enlace π necesita que sus dos orbitales p estén paralelos: girar un extremo lo rompería, por eso el eteno es plano y un enlace C=C no gira.</p>
      <p>La <b>hibridación</b> clasifica al átomo central según su número de dominios de electrones: dos dominios <b>sp</b> (lineal, 180°), tres <b>sp²</b> (trigonal plana, 120°), cuatro <b>sp³</b> (tetraédrica, 109.5°). En el nitrato (2.6) el N tiene tres dominios: sp². El examen AP solo pide sp, sp² y sp³, no cómo se obtienen los orbitales híbridos.</p>`,
    cam: { target: [ST.sigma, 0, 0], az: 20, el: 12, dist: 27 }, lit: 'pi', look: {}, scene: 'sigma',
    fig: "los enlaces σ giran; los π se mantienen fijos",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const now21 = s => M.typesNow(M.tOf(s, 'types'));
const nowS = s => M.vseprNow(M.tOf(s, 'vsepr'));
export const PLATES = {
  pair: { text: "Dos átomos unidos por un par de enlace. El de la izquierda tiene menor electronegatividad; el par se dibuja desplazado hacia el de la derecha.", facts: s => { const B = now21(s); return [['bond', `${B.a}–${B.b}`], [`EN de ${B.a}`, M.EN[B.a].toFixed(2)], [`EN de ${B.b}`, M.EN[B.b].toFixed(2)]]; } },
  cloud: { text: "Los dos electrones de enlace y la región donde es probable encontrarlos. Una atracción igual los mantiene centrados; una desigual los desplaza y produce cargas parciales; con una gran diferencia entre un metal y un no metal pasan a un solo átomo: iones.", facts: s => { const B = now21(s); return [['ΔEN', f(M.dEN(B.a, B.b))], ['type', B.kind]]; } },
  scale: { text: "Diferencia de electronegatividad, desde 0 (átomos idénticos) hacia arriba. Es un continuo: el covalente polar pasa al iónico sin una línea nítida.", facts: s => [["este enlace", f(M.dEN(now21(s).a, now21(s).b))]] },
  h2curve: { text: "Energía potencial de dos átomos de hidrógeno frente a la distancia entre sus núcleos. Lejos, cero; más cerca, más baja, porque ambos núcleos atraen a ambos electrones; demasiado cerca, mucho más alta, porque los núcleos se repelen.", facts: () => [["longitud de enlace", `${M.H2.re} pm`], ["energía de enlace", `${M.H2.De} kJ/mol`]] },
  cl2curve: { text: "La misma curva para el Cl₂. Átomos más grandes: un enlace más largo y un pozo menos profundo.", facts: () => [["longitud de enlace", `${M.CL2.re} pm`], ["energía de enlace", `${M.CL2.De} kJ/mol`]] },
  well: { text: "El mínimo: su distancia es la longitud de enlace y su profundidad bajo cero es la energía de enlace, la energía necesaria para separar los átomos.", facts: () => [["r en el mínimo", `${M.H2.re} pm`], ['depth', `${M.H2.De} kJ/mol`], ["por enlace", `${(M.perBond(M.H2.De) * 1e19).toFixed(2)} × 10⁻¹⁹ J`]] },
  ball: { text: "La energía del par a su distancia actual.", facts: s => { const r = M.peR(M.tOf(s, 'pe')); return [['r', `${r.toFixed(0)} pm`], ['E', `${f(M.EH2(r), 0)} kJ/mol`]]; } },
  atoms: { text: "Dos átomos de H, cada uno con un núcleo (un protón) y un electrón. Las flechas rojas muestran la fuerza neta sobre cada núcleo: los acerca si están más allá de la longitud de enlace y los separa si están dentro de ella.", facts: s => { const r = M.peR(M.tOf(s, 'pe')); return [['r', `${r.toFixed(0)} pm`], ["fuerza neta", Math.abs(r - M.H2.re) < 3 ? "ninguna: equilibrada" : r > M.H2.re ? 'attraction' : 'repulsion']]; } },
  anions: { text: "Iones cloruro, Cl⁻. Cada uno está rodeado por seis Na⁺.", facts: () => [['radius', `${M.ION['Cl−']} pm`], ["vecinos más cercanos", "6 Na⁺"], ["distancia Na–Cl", `${M.NACL_D} pm`]] },
  cations: { text: "Iones sodio, Na⁺. Más pequeños que el átomo de Na (ha perdido su capa externa), cada uno está rodeado por seis Cl⁻.", facts: () => [['radius', `${M.ION['Na+']} pm`], ["vecinos más cercanos", "6 Cl⁻"]] },
  slip: { text: "Desliza las capas superiores un ion y cada ion queda sobre otro de la misma carga. La repulsión parte el cristal: por eso los sólidos iónicos son quebradizos.", facts: s => { const h = M.shearAt(M.tOf(s, 'ionic')); return [['slip', `${h.s.toFixed(2)} ion`], ["cargas iguales enfrentadas", h.s > 0.95 ? 'yes' : 'no']]; } },
  sea: { text: "Electrones de valencia que pertenecen a todo el metal y se mueven entre los cationes. Transportan la corriente y el calor, y mantienen unidos a los cationes sea cual sea su arreglo.", facts: () => [['in', "igual en cobre, latón y acero"]] },
  cu: { text: "Cobre puro: un solo tamaño de catión. Una fila desplazada un átomo queda en un arreglo idéntico, así que el metal se dobla en vez de romperse.", facts: () => [["radio del Cu", `${M.RAD.Cu} pm`]] },
  brass: { text: "Latón: los átomos de zinc reemplazan a átomos de cobre en los sitios de la red. Los tamaños son parecidos, así que la red casi no cambia.", facts: () => [["radio del Zn", `${M.RAD.Zn} pm`], ["diferencia con el Cu", `${(M.radiusDiff("Cu", "Zn") * 100).toFixed(1)}%`]] },
  steel: { text: "Acero: átomos de carbono en los huecos entre los átomos de hierro. Traban las capas, así que la fila no puede deslizarse: el acero es más resistente y duro que el hierro, y menos maleable.", facts: () => [["radio del C", `${M.RAD.C} pm`], ["radio del Fe", `${M.RAD.Fe} pm`]] },
  atomsL: { text: "O, C, O. El carbono es el menos electronegativo, así que va en el centro.", facts: () => [["electrones de valencia", `4 + 6 + 6 = ${M.CO2_E}`]] },
  bondpairs: { text: "Pares de enlace: cada uno cuenta para el octeto de los dos átomos que une. Es una línea en un diagrama de Lewis.", facts: () => [["en el CO₂", "4 pares: dos enlaces dobles"]] },
  lonepairs: { text: "Pares libres: electrones de un solo átomo.", facts: () => [["en cada O, por fin", "2 pares"]] },
  moved: { text: "Después de colocar los pares libres, el carbono tiene solo cuatro electrones. Un par libre de cada oxígeno se convierte en un segundo enlace, y cada átomo queda con ocho.", facts: s => [['step', `${M.lewisAt(M.tOf(s, 'lewis')).i + 1} of ${M.LEWIS.steps}`]] },
  nitrogen: { text: "El nitrógeno: un enlace doble y dos sencillos en cada estructura, ocho electrones de enlace y ningún par libre.", facts: () => [["carga formal", `5 − 0 − 8/2 = ${sgn(M.FC_NO3.N)}`]] },
  oxygens: { text: "Los tres oxígenos. Carga formal 0 con enlace doble, −1 con enlace sencillo; en el híbrido, −⅔ cada uno.", facts: () => [["con enlace doble", `6 − 4 − 4/2 = ${sgn(M.FC_NO3.Od)}`], ["con enlace sencillo", `6 − 6 − 2/2 = ${sgn(M.FC_NO3.Os)}`]] },
  sigmas: { text: "Los tres enlaces σ N–O, presentes en todas las estructuras de resonancia.", facts: () => [["enlaces σ", '3']] },
  pis: { text: "Un par π. En cada estructura está en un enlace N–O; en el ion real se reparte entre los tres, un tercio en cada uno.", facts: s => { const c = M.tOf(s, 'res'); return [0, 1, 2].map(k => [`orden de enlace ${k + 1}`, (1 + M.piWeight(c, k)).toFixed(2)]); } },
  centre: { text: "El átomo central. Sus dominios de electrones, tanto enlaces como pares libres, se separan lo más posible.", facts: s => { const S = nowS(s); return [['molecule', M.plain(S.f)], ['domains', `${S.n}`], ['hybridization', S.hyb || "más allá de sp³: no entra en el examen"]]; } },
  bonded: { text: "Los átomos enlazados al centro. La forma se nombra según dónde están estos; los pares libres no aparecen en el nombre.", facts: s => { const S = nowS(s); return [["átomos enlazados", `${S.n - S.lone.length}`], ['shape', S.shape], ['angle', S.angle]]; } },
  lone: { text: "Pares libres en el átomo central. Cada uno ocupa un dominio y más espacio que un par de enlace, y acerca más los enlaces.", facts: s => { const S = nowS(s); return [["pares libres", `${S.lone.length}`], ['molecule', M.plain(S.f)]]; } },
  plates: { text: "Dos placas con cargas opuestas: un campo eléctrico entre ellas, de + a −.", facts: () => [] },
  water: { text: "Agua: angular, 104.5°. Los dipolos de sus enlaces O–H se suman en un dipolo neto, así que el campo la gira hasta que el O queda frente a la placa positiva.", facts: s => [["inclinación respecto al campo", `${(M.waterTilt(M.tOf(s, 'polar')) * 180 / Math.PI).toFixed(0)}°`]] },
  dipole: { text: "El dipolo neto del agua, hacia el oxígeno δ−. Una molécula polar se alinea así respecto a la dirección del campo.", facts: () => [['polar', 'yes']] },
  co2: { text: "Dióxido de carbono: lineal. Sus dos enlaces polares se cancelan; sin dipolo neto, el campo no puede girarla.", facts: () => [['polar', 'no']] },
  bonddip: { text: "Los dos dipolos de enlace del CO₂, cada uno hacia el O. Iguales y opuestos: suman cero sin importar cómo esté orientada la molécula.", facts: () => [["dipolo neto", '0']] },
  pi: { text: "Enlaces π: dos orbitales p que se traslapan lado a lado, un lóbulo arriba y otro abajo del enlace σ. Solo se traslapan mientras los orbitales permanecen paralelos.", facts: s => { const tw = M.etheneTwist(M.tOf(s, 'sigma')); return [["torsión del eteno", `${(tw * 180 / Math.PI).toFixed(0)}°`], ["traslape π, cos θ", Math.cos(tw).toFixed(2)]]; } },
  ethane: { text: "Etano: todos sus enlaces son σ. Los dos extremos CH₃ giran libremente alrededor del enlace C–C.", facts: () => [['σ', '7'], ['π', '0'], ["cada C", 'sp³']] },
  ethene: { text: "Eteno: C=C, un σ y un π. Es plano, con 120° en cada C; el enlace π se resiste a la torsión.", facts: () => [['σ', '5'], ['π', '1'], ["cada C", 'sp²']] },
  ethyne: { text: "Etino: C≡C, un σ y dos π en ángulo recto. Lineal.", facts: () => [['σ', '3'], ['π', '2'], ["cada C", 'sp']] },
};
