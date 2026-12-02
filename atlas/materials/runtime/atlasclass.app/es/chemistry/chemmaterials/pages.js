// The chapter, page by page (IB Chemistry Structure 2.4, from models to materials): text on the left, and for the
// figure on the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const S = k => M.SUBS.find(s => s.a + s.b === k);
const NaCl = S('NaCl'), AlCl = S('AlCl'), CuZn = S('CuZn');
const sol = k => M.SOLIDS.find(s => s.key === k);
const yes = b => b ? 'yes' : 'no';

export const PAGES = [
  {
    kicker: "Capítulo 10", title: "De los modelos a los materiales", sub: "el enlace en un triángulo y lo que construye",
    body: `
      <p class="lede">El enlace iónico, el covalente y el metálico son modelos, límites idealizados. Las sustancias reales se ubican en algún punto entre ellos, y el lugar donde se ubica una sustancia explica cómo se comporta como material.</p>
      <p>La figura es un mapa de ese terreno intermedio: el <b>triángulo de enlace</b>. El lugar de cada sustancia se halla con dos números: el promedio de las electronegatividades de sus elementos y la diferencia entre ellas. El marcador rojo va de la sal al latón.</p>
      <p>Este capítulo, para Química del IB, interpreta el triángulo, relaciona el enlace con las propiedades y luego pasa a dos tipos de materiales construidos a propósito: las aleaciones, que mezclan metales, y los polímeros, cadenas largas formadas a partir de moléculas pequeñas, por adición y (HL) por condensación.</p>`,
    cam: { target: [ST.tri + 0.2, 1.0, 0], az: 0, el: 6, dist: 29 }, lit: 'marker', look: {}, scene: 'tri',
    fig: "El triángulo de enlace",
  },
  {
    kicker: "Structure 2.4 · IB Chemistry", title: "El triángulo de enlace", sub: "un continuo, no tres casillas",
    body: `
      <p class="lede">El enlace se describe mejor como un continuo. El enlace iónico, el covalente y el metálico son sus tres límites, y la mayoría de las sustancias se ubican entre ellos.</p>
      <ul><li><b>Iónico:</b> electrones transferidos; una red de iones. Elementos con electronegatividades muy distintas: un metal y un no metal.</li>
      <li><b>Covalente:</b> electrones compartidos en pares entre átomos. No metales, con electronegatividades altas y semejantes.</li>
      <li><b>Metálico:</b> electrones deslocalizados sobre una red de cationes. Metales, con electronegatividades bajas y semejantes.</li></ul>
      <p>El <b>triángulo de enlace</b> (triángulo de van Arkel–Ketelaar) ubica una sustancia binaria mediante dos coordenadas, ambas obtenidas de las electronegatividades χ de sus dos elementos:</p>
      <div class="eq">${tex(String.raw`\text{across: } \frac{\chi_a + \chi_b}{2} \qquad \text{up: } \Delta\chi = |\chi_a - \chi_b|`)}</div>
      <p>Sus vértices son los extremos. Abajo a la izquierda: el cesio, el elemento menos electronegativo (${f(M.TRI.lo, 1)}), enlace metálico puro. Abajo a la derecha: el flúor, el más electronegativo (${f(M.TRI.hi, 1)}), enlace covalente puro en F<sub>2</sub>. Arriba, el fluoruro de cesio, la mayor diferencia posible (${f(M.TOP[1], 1)}), el más iónico.</p>
      <p>Al subir, el enlace se vuelve más iónico; a lo largo de la base va de metálico a covalente. Las regiones se funden unas con otras: el enlace covalente polar ocupa la franja central. Las líneas de la figura (iónico por encima de Δχ ≈ ${f(M.ZONE.ionic, 1)}) son solo una ayuda de lectura.</p>`,
    cam: { target: [ST.tri + 0.2, 1.0, 0], az: 0, el: 6, dist: 29 }, lit: 'triangle', look: {}, scene: 'tri',
    fig: "Tres extremos, un mapa",
  },
  {
    kicker: "Structure 2.4 · IB Chemistry", title: "Ubicar una sustancia", sub: "dos electronegatividades, un punto",
    body: `
      <p class="lede">Para ubicar un compuesto binario, busca la electronegatividad de cada elemento (el cuadernillo de datos las da con una cifra decimal) y luego calcula su promedio y su diferencia.</p>
      <p><b>Ejemplo.</b> Cloruro de sodio: χ(Na) = ${f(M.EN.Na, 1)}, χ(Cl) = ${f(M.EN.Cl, 1)}.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{average} &= \frac{${f(M.EN.Na, 1)} + ${f(M.EN.Cl, 1)}}{2} = ${f(NaCl.avg, 2)} \\ \Delta\chi &= ${f(M.EN.Cl, 1)} - ${f(M.EN.Na, 1)} = ${f(NaCl.d, 1)}\end{aligned}`)}</div>
      <p>Arriba en el triángulo: iónico.</p>
      <p><b>Ejemplo.</b> Cloruro de aluminio: promedio (${f(M.EN.Al, 1)} + ${f(M.EN.Cl, 1)})/2 = ${f(AlCl.avg, 2)}, Δχ = ${f(AlCl.d, 1)}. Un metal y un no metal, y sin embargo se ubica en la franja covalente polar; de hecho, el AlCl<sub>3</sub> sublima a baja temperatura y forma moléculas de Al<sub>2</sub>Cl<sub>6</sub>: se comporta como una sustancia covalente, no iónica.</p>
      <table class="data">
        <tr><th>sustancia</th><th>χ promedio</th><th>Δχ</th><th>región</th></tr>
        ${M.SUBS.map(s => `<tr><td>${s.f}</td><td>${f(s.avg, 2)}</td><td>${f(s.d, 1)}</td><td>${s.zone}</td></tr>`).join('')}
      </table>
      <p>En un elemento la diferencia es 0 y se ubica en el borde inferior. Una aleación como el latón (${CuZn.f}) se ubica abajo a la izquierda: promedio ${f(CuZn.avg, 2)}, Δχ ${f(CuZn.d, 1)}, metálico.</p>`,
    cam: { target: [ST.tri + 0.6, 1.0, 0], az: 0, el: 4, dist: 27 }, lit: 'marker', look: {}, scene: 'tri',
    fig: "Promedio en horizontal, diferencia en vertical",
  },
  {
    kicker: "Structure 2.4 · IB Chemistry", title: "Propiedades a partir del enlace", sub: "por qué la sal se funde y el cobre conduce",
    body: `
      <p class="lede">Las propiedades de un material se deducen de su enlace y su estructura: qué mantiene unidas sus partículas y si algo en él puede moverse libremente para transportar carga.</p>
      <table class="data">
        <tr><th>sustancia</th><th>enlace y estructura</th><th>p. f. (°C)</th><th>conduce como sólido</th><th>como líquido</th></tr>
        ${M.SOLIDS.map(s => `<tr><td>${s.f}</td><td>${s.type}</td><td>${s.mp}</td><td>${yes(s.solid)}</td><td>${yes(s.liquid)}</td></tr>`).join('')}
      </table>
      <ul><li><b>Covalente molecular</b> (I<sub>2</sub>): enlaces fuertes dentro de cada molécula, fuerzas intermoleculares débiles entre ellas. Punto de fusión bajo, volátil; sin iones ni electrones libres, así que no conduce.</li>
      <li><b>Iónico</b> (NaCl): fuerte atracción electrostática a lo largo de toda la red. Punto de fusión alto; quebradizo. Los iones no pueden moverse en el sólido, así que conduce solo fundido o disuelto.</li>
      <li><b>Metálico</b> (Cu): cationes en un mar de electrones deslocalizados. Conduce como sólido y como líquido; maleable y dúctil.</li>
      <li><b>Red covalente</b> (SiO<sub>2</sub>): cada átomo sujeto por enlaces covalentes fuertes en una sola estructura gigante. Punto de fusión muy alto, duro, insoluble, no conduce.</li></ul>
      <p>En la figura los cuatro se calientan juntos. El yodo se funde primero a ${sol('iodine').mp} °C, el cloruro de sodio a ${sol('salt').mp} °C (y su foco se enciende: los iones ya pueden moverse), el cobre a ${sol('copper').mp} °C (su foco estuvo encendido desde el principio) y el dióxido de silicio solo a ${sol('silica').mp} °C.</p>
      <p>Los materiales suelen elegirse así: la posición en el triángulo predice las propiedades que necesita una aplicación.</p>`,
    cam: { target: [ST.props, 0.4, 0], az: 4, el: 10, dist: 38 }, lit: 'salt', look: {}, scene: 'props',
    fig: "Cuatro sólidos calentados juntos",
  },
  {
    kicker: "Structure 2.4 · IB Chemistry", title: "Aleaciones", sub: "mezclar metales para cambiar sus propiedades",
    body: `
      <p class="lede">Una <b>aleación</b> es una mezcla de un metal con otros metales o con no metales. El enlace metálico la mantiene unida, con sus electrones deslocalizados y todo, así que sigue conduciendo; pero sus propiedades difieren de las del metal puro.</p>
      <p>En un metal puro los cationes son todos del mismo tamaño, empaquetados en capas regulares. Una fuerza puede hacer que una capa se deslice sobre otra sin romper el enlace metálico: el metal es maleable y dúctil, pero blando.</p>
      <p>Los átomos de otro tamaño, en una aleación, distorsionan las capas. Una capa ya no puede deslizarse con suavidad sobre la siguiente: el mismo empujón la mueve solo un poco. Por eso las aleaciones suelen ser <b>más duras y más fuertes</b> que su metal principal. Algunas también resisten mejor la corrosión, y muchas se funden en un intervalo de temperaturas, a menudo más bajas que las del metal puro.</p>
      <table class="data">
        <tr><th>aleación</th><th>formada por</th><th>usos</th></tr>
        ${M.ALLOYS.map(a => `<tr><td>${a.name}</td><td>${a.of}</td><td>${a.use}</td></tr>`).join('')}
      </table>
      <p>Los átomos añadidos pueden ocupar el lugar de algunos de los del propio metal (zinc, radio ${M.RAD.Zn} pm, por cobre, ${M.RAD.Cu} pm, en el latón) o, si son mucho más pequeños, caber en los huecos entre ellos (carbono, ${M.RAD.C} pm, entre átomos de hierro, ${M.RAD.Fe} pm, en el acero). En ambos casos las capas pierden su regularidad.</p>`,
    cam: { target: [ST.alloy, 0, 0], az: 0, el: 6, dist: 31 }, lit: 'alloy', look: {}, scene: 'alloy',
    fig: "Las capas se deslizan, las capas se traban",
  },
  {
    kicker: "Structure 2.4 · IB Chemistry", title: "Polímeros", sub: "cadenas largas de unidades que se repiten",
    body: `
      <p class="lede">Un <b>polímero</b> es una molécula muy grande, una macromolécula, formada por muchas moléculas pequeñas llamadas <b>monómeros</b> unidas por enlaces covalentes. La parte de la cadena que se repite es la <b>unidad repetitiva</b>.</p>
      <p>Los polímeros naturales incluyen las proteínas (de aminoácidos), el almidón y la celulosa (de glucosa) y el ADN. Los polímeros sintéticos, los plásticos, incluyen el poli(eteno), el PVC, el nailon y los poliésteres.</p>
      <p>Una muestra de polímero es una mezcla de cadenas de distinta longitud, así que su masa molecular relativa es un promedio.</p>
      <p><b>Ejemplo.</b> El poli(eteno) se obtiene del eteno, C<sub>2</sub>H<sub>4</sub>, <i>M</i><sub>r</sub> = ${f(M.M_ETHENE, 2)}. Una cadena con <i>M</i><sub>r</sub> = ${M.PE_MR.toLocaleString('en-US')} contiene aproximadamente</p>
      <div class="eq">${tex(String.raw`n = \frac{${M.PE_MR}}{${f(M.M_ETHENE, 2)}} \approx ${(Math.round(M.PE_N / 100) * 100).toLocaleString('en-US').replace(',', '{,}')}\ \text{monomers}`)}</div>
      <p>Las cadenas largas y enredadas, sujetas entre sí por fuerzas intermoleculares, dan a los plásticos sus propiedades útiles: baja densidad, resistencia, flexibilidad, resistencia a los productos químicos y a la corrosión, y aislamiento eléctrico.</p>
      <p>Esa misma estabilidad es un problema: la mayoría de los polímeros sintéticos no son biodegradables. Persisten durante siglos en los rellenos sanitarios y en los océanos, y al quemarlos pueden liberar gases tóxicos. Ayudan a reducir su uso, reutilizarlos y reciclarlos (clasificados por los códigos de identificación de resinas).</p>`,
    cam: { target: [ST.chain, 0, 0], az: 0, el: 8, dist: 26 }, lit: 'chainP', look: {}, scene: 'chain',
    fig: "Los monómeros se unen en una cadena",
  },
  {
    kicker: "Structure 2.4 · IB Chemistry", title: "Polímeros de adición", sub: "los alquenos abren sus dobles enlaces",
    body: `
      <p class="lede">Los monómeros con un doble enlace carbono–carbono pueden unirse sin perder ningún átomo. El enlace π de cada C=C se abre, y sus electrones forman nuevos enlaces σ con los monómeros vecinos: <b>polimerización por adición</b>.</p>
      <div class="eq">${tex(String.raw`n\,\text{CH}_2{=}\text{CH}_2 \longrightarrow \text{–}[\text{CH}_2\text{–CH}_2]_n\text{–}`)}</div>
      <p>El polímero no contiene dobles enlaces C=C: la cadena se mantiene por enlaces simples C–C, y todos los átomos de los monómeros siguen ahí. Así, la unidad repetitiva tiene los mismos átomos, y la misma <i>M</i><sub>r</sub>, que el monómero.</p>
      <table class="data">
        <tr><th>monómero</th><th>sustituyente X en CH<sub>2</sub>=CHX</th><th>polímero</th><th>usos</th></tr>
        ${M.MONOMERS.map(m => `<tr><td>${m.name}</td><td>${m.X}</td><td>${m.poly}</td><td>${m.use}</td></tr>`).join('')}
      </table>
      <p>En la figura tres moléculas de eteno (arriba) y tres de cloroeteno (abajo) polimerizan: cada enlace π (rojo) se abre, el enlace C–C se alarga de ${f(1.34, 2)} Å a ${f(1.54, 2)} Å y nuevos enlaces unen los monómeros.</p>`,
    cam: { target: [ST.add, 2.4, 0], az: 0, el: 6, dist: 19 }, lit: 'piBonds', look: {}, scene: 'add',
    fig: "El eteno se polimeriza",
  },
  {
    kicker: "Structure 2.4 · IB Chemistry", title: "Unidades repetitivas y monómeros", sub: "leer un polímero al revés",
    body: `
      <p class="lede">La unidad repetitiva de un polímero de adición tiene dos átomos de carbono de largo, los dos que estaban unidos por el doble enlace en el monómero, con todos sus sustituyentes. Se dibuja entre corchetes, con los enlaces hacia el resto de la cadena cruzando los corchetes, y un subíndice <i>n</i>.</p>
      <p><b>Del monómero al polímero.</b> Dibuja el monómero con su C=C en horizontal y los sustituyentes arriba y abajo. Convierte el doble enlace en un enlace simple, añade un enlace hacia afuera en cada extremo y ponlo entre corchetes.</p>
      <div class="eq">${tex(String.raw`n\,\text{CH}_2{=}\text{CHCl} \longrightarrow \text{–}[\text{CH}_2\text{–CHCl}]_n\text{–}`)}</div>
      <p><b>Del polímero al monómero.</b> Encuentra un tramo de dos carbonos de la cadena principal que se repita, sácalo con sus sustituyentes y vuelve a poner el doble enlace entre los dos carbonos. Una cadena –CH<sub>2</sub>–CH(CH<sub>3</sub>)–CH<sub>2</sub>–CH(CH<sub>3</sub>)– proviene del propeno, CH<sub>2</sub>=CHCH<sub>3</sub>.</p>
      <p><b>Ejemplo.</b> Una muestra de PVC tiene una <i>M</i><sub>r</sub> promedio de ${M.PVC_MR.toLocaleString('en-US')}. El cloroeteno, C<sub>2</sub>H<sub>3</sub>Cl, tiene <i>M</i><sub>r</sub> = ${f(M.M_VC, 2)}, así que cada cadena contiene en promedio ${M.PVC_MR.toLocaleString('en-US')}/${f(M.M_VC, 2)} = ${f(M.PVC_N, 0)} unidades repetitivas.</p>
      <p>Distintos sustituyentes dan distintas propiedades: los enlaces polares C–Cl del PVC atraen a las cadenas vecinas con más fuerza que las cadenas del poli(eteno) entre sí, así que el PVC es más duro y más rígido.</p>`,
    cam: { target: [ST.add, -2.6, 0], az: 0, el: 6, dist: 19 }, lit: 'repeat', look: {}, scene: 'add',
    fig: "El cloroeteno se polimeriza",
  },
  {
    kicker: "Structure 2.4 · IB Chemistry HL", title: "Polímeros de condensación: poliésteres", sub: "cada unión libera una molécula pequeña",
    body: `
      <p class="lede">En la <b>polimerización por condensación</b>, monómeros con dos grupos funcionales cada uno se unen extremo con extremo, y cada nuevo enlace libera una molécula pequeña, por lo general agua (o HCl, si proviene de un cloruro de acilo).</p>
      <p>Cada monómero debe tener un grupo funcional en <i>ambos</i> extremos, para que la cadena pueda seguir creciendo en ambas direcciones.</p>
      <p>Un <b>poliéster</b> se forma a partir de un <b>ácido dicarboxílico</b> y un <b>diol</b>. El –COOH del ácido y el –OH del alcohol reaccionan: el ácido pierde su OH, el alcohol su H, y salen juntos como agua, mientras un <b>enlace éster</b> –COO– une los monómeros.</p>
      <div class="eq">${tex(String.raw`\text{HOOC–R–COOH} + \text{HO–R'–OH} \longrightarrow \text{–}[\text{OC–R–COO–R'–O}]_n\text{–} + 2n\,\text{H}_2\text{O}`)}</div>
      <p><b>Ejemplo.</b> El PET, usado para botellas de bebidas y fibra de poliéster, se obtiene del ácido benceno-1,4-dicarboxílico (<i>M</i><sub>r</sub> ${f(M.TPA, 2)}) y del etano-1,2-diol (<i>M</i><sub>r</sub> ${f(M.DIOL, 2)}). Cada unidad repetitiva se forma con la pérdida de dos moléculas de agua:</p>
      <div class="eq">${tex(String.raw`M_r(\text{unit}) = ${f(M.TPA, 2)} + ${f(M.DIOL, 2)} - 2(${f(M.M_WATER, 2)}) = ${f(M.PET_UNIT, 2)}`)}</div>
      <p>A diferencia de un polímero de adición, la unidad repetitiva tiene menos átomos que los monómeros que la formaron.</p>`,
    cam: { target: [ST.cond, 1.6, 0], az: 0, el: 6, dist: 22 }, lit: 'water', look: {}, scene: 'cond',
    fig: "Un enlace éster, y agua",
  },
  {
    kicker: "Structure 2.4 · IB Chemistry HL", title: "Poliamidas e hidrólisis", sub: "enlaces amida, formados y rotos",
    body: `
      <p class="lede">Una <b>poliamida</b> se forma a partir de un ácido dicarboxílico y una <b>diamina</b>. El –COOH y el –NH<sub>2</sub> reaccionan, con pérdida de agua, y forman un <b>enlace amida</b> –CONH–.</p>
      <div class="eq">${tex(String.raw`\text{HOOC–R–COOH} + \text{H}_2\text{N–R'–NH}_2 \longrightarrow \text{–}[\text{OC–R–CONH–R'–NH}]_n\text{–} + 2n\,\text{H}_2\text{O}`)}</div>
      <p><b>Ejemplo.</b> El nailon-6,6 se obtiene del ácido hexanodioico (<i>M</i><sub>r</sub> ${f(M.ADIPIC, 2)}) y de la hexano-1,6-diamina (<i>M</i><sub>r</sub> ${f(M.DIAMINE, 2)}); cada uno tiene seis átomos de carbono, de ahí el nombre. Su unidad repetitiva tiene <i>M</i><sub>r</sub> = ${f(M.ADIPIC, 2)} + ${f(M.DIAMINE, 2)} − 2(${f(M.M_WATER, 2)}) = ${f(M.NYLON_UNIT, 2)}, así que una cadena de <i>M</i><sub>r</sub> ${M.NYLON_MR.toLocaleString('en-US')} contiene unas ${f(M.NYLON_N, 0)} de ellas.</p>
      <p>Los puentes de hidrógeno entre el N–H de una cadena y el C=O de la siguiente hacen fuertes a las poliamidas: nailon para cuerdas y telas, Kevlar (con anillos de benceno en sus cadenas) para chalecos protectores.</p>
      <p>Las proteínas son poliamidas naturales: aminoácidos unidos por enlaces amida (peptídicos). El almidón y la celulosa son polímeros de condensación de la glucosa.</p>
      <p>La condensación puede revertirse. La <b>hidrólisis</b>, que añade agua en cada enlace, por lo general con un ácido, una base o una enzima, rompe un poliéster o una poliamida y la devuelve a sus monómeros. La figura la muestra al final de cada ciclo. Así se digieren las proteínas, y por eso los polímeros de condensación pueden degradarse con más facilidad que los de adición.</p>`,
    cam: { target: [ST.cond, -3.2, 0], az: 0, el: 6, dist: 22 }, lit: 'links', look: {}, scene: 'cond',
    fig: "Un enlace amida, formado e hidrolizado",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const now = s => M.triNow(M.tOf(s, 'tri'));
export const PLATES = {
  triangle: { text: "El triángulo de enlace de van Arkel–Ketelaar. Horizontal: la electronegatividad promedio de los dos elementos. Vertical: su diferencia.", facts: () => [["abajo a la izquierda", `Cs (χ ${f(M.TRI.lo, 1)}): metálico`], ["abajo a la derecha", `F (χ ${f(M.TRI.hi, 1)}): covalente`], ['top', `CsF (Δχ ${f(M.TOP[1], 1)}): iónico`]] },
  ionicZone: { text: "Una gran diferencia de electronegatividad: los electrones se transfieren y dan iones en una red.", facts: () => [['roughly', `Δχ por encima de ${f(M.ZONE.ionic, 1)}`]] },
  metalZone: { text: "Promedio bajo y diferencia pequeña: dos metales, o uno. Los electrones están deslocalizados sobre una red de cationes.", facts: () => [['roughly', `promedio por debajo de ${f(M.ZONE.split, 1)}, Δχ por debajo de ${f(M.ZONE.cov, 1)}`]] },
  covZone: { text: "Promedio alto y diferencia pequeña: no metales que comparten pares de electrones.", facts: () => [['roughly', `promedio por encima de ${f(M.ZONE.split, 1)}, Δχ por debajo de ${f(M.ZONE.cov, 1)}`]] },
  subs: { text: "Siete sustancias, cada una ubicada por sus dos elementos.", facts: () => M.SUBS.map(s => [M.plain(s.f), `(${f(s.avg, 2)}, ${f(s.d, 1)}) ${s.zone}`]) },
  marker: { text: "La sustancia en la que está el marcador ahora.", facts: s => { const S = now(s); return [['substance', `${S.name}, ${M.plain(S.f)}`], ["χ promedio", f(S.avg, 2)], ["Δχ", f(S.d, 1)], ['region', S.zone]]; } },
  ionModel: { text: "El límite iónico: cationes y aniones en una red, unidos por atracción electrostática en todas direcciones.", facts: () => [['example', "CsF, NaCl"]] },
  metalModel: { text: "El límite metálico: cationes en un mar de electrones deslocalizados que no pertenecen a ningún átomo.", facts: () => [['example', "Cs, Na"]] },
  covModel: { text: "El límite covalente: un par de electrones compartido por igual entre dos átomos idénticos.", facts: () => [['example', "F₂, Cl₂"]] },
  plate: { text: "Una parrilla caliente bajo las cuatro muestras, con su temperatura subiendo y bajando.", facts: s => [['temperature', `${M.heatT(M.tOf(s, 'props')).toFixed(0)} °C`]] },
  ...Object.fromEntries(M.SOLIDS.map(S => [S.key, { text: `${S.name[0].toUpperCase()}${S.name.slice(1)}: ${S.type}. El foco se enciende cuando conduce.`, facts: s => { const T = M.heatT(M.tOf(s, 'props')); return [["punto de fusión", `${S.mp} °C`], ['now', M.molten(S, T) > 0.5 ? 'liquid' : 'solid'], ["conduce ahora", yes(M.conducts(S, T))]]; } }])),
  force: { text: "La misma fuerza sobre las capas superiores de ambas muestras.", facts: () => [] },
  pure: { text: "Un metal puro: cationes idénticos en capas regulares. Al empujarlas, las capas se deslizan unas sobre otras y el enlace metálico se vuelve a formar: maleable y dúctil.", facts: s => [['slide', `${M.slideAt(M.tOf(s, 'alloy')).toFixed(2)} atom`]] },
  alloy: { text: "Una aleación: átomos de otro tamaño (azul) distorsionan las capas, así que no se deslizan fácilmente unas sobre otras. Más dura y más fuerte.", facts: s => [['slide', `${M.slideAt(M.tOf(s, 'alloy'), M.ALLOY.jam).toFixed(2)} atom`]] },
  chainP: { text: "Un polímero: monómeros unidos en una larga cadena por enlaces covalentes.", facts: s => { const n = M.chainN(M.tOf(s, 'chain')); return [["monómeros unidos", `${n}`], ["Mr (como poli(eteno))", `${(n * M.M_ETHENE).toFixed(0)}`]]; } },
  pool: { text: "Monómeros: moléculas pequeñas (aquí eteno, CH₂=CH₂) que esperan unirse a una cadena.", facts: () => [["Mr del eteno", f(M.M_ETHENE, 2)]] },
  piBonds: { text: "El enlace π de cada doble enlace C=C. En la polimerización por adición se rompe, y sus electrones forman los nuevos enlaces entre monómeros.", facts: s => [["enlace π restante", `${(100 * M.piLeft(M.tOf(s, 'add'))).toFixed(0)}%`]] },
  newBonds: { text: "Nuevos enlaces σ C–C que unen cada monómero con el siguiente.", facts: () => [["longitud C–C", "1.54 Å"], ["longitud C=C", "1.34 Å"]] },
  repeat: { text: "La unidad repetitiva: los dos carbonos de un monómero con sus sustituyentes, entre corchetes, con los enlaces hacia la cadena cruzando los corchetes.", facts: () => [['poly(ethene)', '–[CH₂–CH₂]ₙ–'], ['PVC', '–[CH₂–CHCl]ₙ–']] },
  pe: { text: "El eteno se polimeriza a poli(eteno).", facts: () => [["Mr del monómero", f(M.M_ETHENE, 2)], ["Mr de la unidad repetitiva", f(M.M_ETHENE, 2)]] },
  pvc: { text: "El cloroeteno (cloruro de vinilo) polimerizando a PVC.", facts: () => [["Mr del monómero", f(M.M_VC, 2)], ["Mr de la unidad repetitiva", f(M.M_VC, 2)]] },
  water: { text: "El OH del ácido y un H del alcohol o de la amina salen juntos como una molécula de agua: una condensación.", facts: s => [["agua que se desprende", M.waterOut(M.tOf(s, 'cond')) > 0.3 ? 'yes' : "aún no"], ["Mr del agua", f(M.M_WATER, 2)]] },
  links: { text: "Los enlaces que forma la condensación: un enlace éster –COO– en un poliéster, un enlace amida –CONH– en una poliamida. La hidrólisis los rompe de nuevo.", facts: s => [['link', M.condU(M.tOf(s, 'cond')) > 0.95 ? 'formed' : "no se forma"]] },
  ester: { text: "Un ácido dicarboxílico (gris) y un diol (blanco) forman un enlace éster.", facts: () => [["Mr de la unidad repetitiva del PET", f(M.PET_UNIT, 2)]] },
  amide: { text: "Un ácido dicarboxílico (gris) y una diamina (blanco) forman un enlace amida.", facts: () => [["Mr de la unidad repetitiva del nailon-6,6", f(M.NYLON_UNIT, 2)]] },
};
