// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, D = M.DENS, R = M.ROD, C = M.CONC, S = M.STIFF, P = M.PAN, W = M.WIRE;
const cap = s => s[0].toUpperCase() + s.slice(1);
const [ST_T, AL_T, CF_T] = M.TUBES;
const strain = E => f(M.SIG / E, 2);

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Materiales", sub: "propiedades, clases y selección",
    body: `
      <p class="lede">Todo producto es una elección de materiales. Un cuadro de bicicleta, una taza, una funda de teléfono y una camisa usan cada uno un material elegido por lo que debe hacer, por lo que cuesta y por lo que pasa con él después.</p>
      <p>Quienes diseñan clasifican los materiales en un puñado de <b>clases</b>: metales, polímeros, cerámicas, compuestos, maderas, textiles y materiales inteligentes. Dentro de cada clase los miembros comparten una estructura, y por eso comparten una familia de propiedades.</p>
      <p>Este capítulo mide esas propiedades como lo hace un laboratorio de materiales: <b>densidad</b>, <b>resistencia</b>, <b>rigidez</b>, <b>tenacidad</b>, <b>dureza</b> y <b>conductividad</b>, cada una con un ejemplo resuelto. Luego las usa para <b>seleccionar</b> un material para un producto, con un diagrama de propiedades que pone todas las clases en una sola página, y pondera el resultado frente al costo, la disponibilidad y la sostenibilidad.</p>`,
    cam: { target: [ST.classes, 1.4, 0], az: 0, el: 20, dist: 66 }, lit: 'classmark', look: {}, scene: 'classes',
    fig: "Siete clases de materiales",
  },
  {
    kicker: "A3.1 · IB Design Technology", title: "Clases de materiales", sub: "metales, polímeros, cerámicas, compuestos, maderas, textiles",
    body: `
      ${tbl(['class', 'examples', "propiedades típicas"], [
        ["<b>metales</b>", "ferrosos: acero dulce, acero inoxidable, hierro fundido; no ferrosos: aluminio, cobre, titanio; aleaciones como el latón", "resistentes, rígidos, tenaces, dúctiles; conducen el calor y la electricidad"],
        ["<b>polímeros</b>", "termoplásticos: PP, PET, ABS, PLA, acrílico; termoestables: epoxi, melamina, resina de poliéster", "ligeros, baratos de moldear, aislantes; baja rigidez"],
        ["<b>cerámicas</b>", "cerámica de arcilla, vidrio, alúmina, concreto", "duras, rígidas, resistentes al calor; frágiles; débiles en tensión"],
        ["<b>compuestos</b>", "CFRP, GFRP, concreto reforzado, triplay", "a la medida: las fibras resistentes soportan la carga, la matriz las sostiene"],
        ["<b>maderas</b>", "maderas duras (roble, haya), maderas blandas (pino), tableros manufacturados (MDF, triplay)", "ligeras, renovables; las propiedades dependen de la veta"],
        ["<b>textiles</b>", "fibras naturales (algodón, lana, seda) y sintéticas (poliéster, nailon)", "flexibles, ligeros; tejidos o de punto en láminas"],
      ])}
      <p>La figura calienta dos polímeros. Un <b>termoplástico</b> está hecho de cadenas largas unidas entre sí solo por fuerzas débiles. Al calentarse de ${M.TEMP.room} °C hacia ${M.TEMP.hot} °C, las cadenas se deslizan unas sobre otras, el plástico se ablanda y se puede moldear una y otra vez, por lo que se puede reciclar. Un <b>termoestable</b> se endurece cuando sus cadenas se unen con enlaces cruzados fuertes; el calor no puede deshacerlos, así que permanece rígido (hasta que se carboniza) y no se puede volver a fundir. Por eso los mangos de las teteras y las piezas eléctricas son termoestables.</p>`,
    cam: { target: [ST.plastics, 3, 0], az: 0, el: 12, dist: 58 }, lit: 'xlinks', look: {}, scene: 'plastics',
    fig: "Un termoplástico y un termoestable, calentados",
  },
  {
    kicker: "A3.1 · IB Design Technology", title: "Materiales inteligentes", sub: "propiedades que responden a un estímulo",
    body: `
      <p class="lede">Un <b>material inteligente</b> cambia una de sus propiedades en respuesta a un cambio en su entorno, como la temperatura, la luz, el esfuerzo o un campo eléctrico, y vuelve a cambiar cuando el estímulo desaparece.</p>
      ${tbl(['material', 'stimulus', 'response', "usado en"], [
        ["<b>aleación con memoria de forma</b> (nitinol)", 'temperature', "vuelve a una forma programada", "armazones de lentes, actuadores, endoprótesis (stents)"],
        ["<b>pigmento termocrómico</b>", 'temperature', "changes color", "hervidores, cucharas para bebé, tazas"],
        ["<b>fotocrómico</b>", "luz UV", 'darkens', "lentes que se oscurecen con el sol"],
        ["<b>piezoeléctrico</b>", 'stress', "genera un voltaje (y se deforma bajo uno)", "encendedores de gas, sensores, zumbadores"],
        ["<b>fluidos electro y magnetorreológicos</b>", "campo eléctrico o magnético", "se espesa hasta casi volverse sólido", "amortiguadores de la suspensión de un auto"],
        ["<b>QTC</b> (compuesto de efecto túnel cuántico)", 'pressure', "un aislante se vuelve conductor", "interruptores táctiles"],
      ])}
      <p>En la figura un resorte de nitinol se aplasta en frío y permanece aplastado cuando se le quita la carga. Al calentarlo por encima de su temperatura de <b>fin de austenita</b>, aquí unos ${M.SMA.af} °C, su estructura cristalina vuelve a cambiar y el resorte recupera su longitud entrenada, con fuerza real: la suficiente para mover un pequeño actuador sin motor. La loseta termocrómica de al lado cambia de color con el mismo calentamiento.</p>`,
    cam: { target: [ST.sma, 2, 0], az: 18, el: 14, dist: 42 }, lit: 'spring', look: {}, scene: 'sma',
    fig: "Un resorte con memoria de forma y una loseta termocrómica",
  },
  {
    kicker: "A3.1 · IB Design Technology", title: "Densidad y resistencia", sub: "masa por volumen; el esfuerzo que un material puede soportar",
    body: `
      <p class="lede">La <b>densidad</b> es la masa por unidad de volumen. Un bloque de aluminio de ${D.a} × ${D.b} × ${D.c} mm con una masa de ${D.m} g:</p>
      <div class="eq">${tex(String.raw`\rho = \frac{m}{V} = \frac{${D.m}\ \text{g}}{${D.V}\ \text{cm}^3} = ${f(D.rho, 1)}\ \text{g/cm}^3`)}</div>
      <p>El <b>esfuerzo</b> es la fuerza sobre cada unidad de una sección transversal, σ = <i>F</i>/<i>A</i>, en N/mm² (= MPa). Una varilla de aluminio de ${R.d} mm jalada con ${R.F} N:</p>
      <div class="eq">${tex(String.raw`\sigma = \frac{F}{A} = \frac{${R.F}\ \text{N}}{\pi (${R.d}\ \text{mm})^2/4} = \frac{${R.F}}{${f(R.A, 1)}} = ${f(R.sigma, 1)}\ \text{MPa}`)}</div>
      <p>La <b>resistencia</b> de un material es el esfuerzo que puede soportar antes de fallar, y puede depender de la dirección de la carga. La <b>resistencia a la tensión</b> se opone al jalón; la <b>resistencia a la compresión</b>, al aplastamiento. El concreto es el caso clásico: se aplasta a unos ${C.comp} MPa pero se agrieta a unos ${C.tens} MPa en tensión. En la figura, las dos probetas de ${C.d} mm tienen la misma sección de ${r0(C.A)} mm²; la barra en tensión se agrieta a ${f(C.Ft, 1)} kN, mientras que el cilindro soporta diez veces eso, ${f(C.Fc, 1)} kN, antes de aplastarse. Por eso las vigas de concreto se refuerzan con barras de acero donde se jalan.</p>`,
    cam: { target: [ST.strength - 2, 2.4, 0], az: 12, el: 14, dist: 60 }, lit: 'tensbar', look: {}, scene: 'strength',
    fig: "El concreto en compresión y en tensión",
  },
  {
    kicker: "A3.1 · IB Design Technology", title: "Rigidez", sub: "Módulo de Young, E = σ/ε",
    body: `
      <p class="lede">La <b>rigidez</b> es la resistencia a doblarse o estirarse bajo una carga. Se mide con el <b>módulo de Young</b> <i>E</i>, la razón del esfuerzo a la <b>deformación unitaria</b> mientras el material sigue siendo elástico (recupera su forma al quitar la carga).</p>
      <p>La deformación unitaria es el cambio fraccionario de longitud, ε = Δ<i>L</i>/<i>L</i>, sin unidades. Un tirante de acero de ${S.L} mm de largo se estira ${S.dL} mm bajo un esfuerzo de ${S.sigma} MPa:</p>
      <div class="eq">${tex(String.raw`\varepsilon = \frac{\Delta L}{L} = \frac{${S.dL}}{${S.L}} = ${S.eps}, \qquad E = \frac{\sigma}{\varepsilon} = \frac{${S.sigma}\ \text{MPa}}{${S.eps}} = ${r0(S.E * 1000)}\ \text{MPa} = ${S.E}\ \text{GPa}`)}</div>
      ${tbl(['material', "<i>E</i> (GPa)"], M.MODS.map(([n, e]) => [n, `${e}`]))}
      <p>En la figura tres barras soportan el mismo esfuerzo, que sube hasta ${M.SIG} MPa. En una gráfica de σ contra ε cada material es una recta cuya pendiente es <i>E</i>: cuanto más inclinada, más rígido. A ${M.SIG} MPa el acero se ha deformado ${strain(200)} × 10⁻³, el CFRP ${strain(110)} × 10⁻³ y el aluminio ${strain(70)} × 10⁻³, casi tres veces más que el acero. (El estiramiento de las barras se dibuja ampliado.) La <b>elasticidad</b> es esa recuperación de la forma; más allá del límite elástico un material se deforma con <b>plasticidad</b>, de manera permanente.</p>`,
    cam: { target: [ST.stiff - 0.8, 2.4, 0], az: 0, el: 8, dist: 58 }, lit: 'e_steel', look: {}, scene: 'stiff',
    fig: "Tres materiales bajo un mismo esfuerzo",
  },
  {
    kicker: "A3.1 · IB Design Technology", title: "Tenacidad, ductilidad y dureza", sub: "cómo fallan los materiales",
    body: `
      <p class="lede">La <b>tenacidad</b> es la energía que absorbe un material antes de romperse: el área bajo su curva de esfuerzo–deformación. Un material tenaz resiste grietas e impactos; uno <b>frágil</b> se rompe con poco aviso.</p>
      <p>La figura dibuja dos curvas (valores ilustrativos). Un metal <b>dúctil</b> cede a ${M.DUCT.sy} MPa, se endurece por deformación hasta ${M.DUCT.su} MPa y se estira hasta ${M.PCT_EL}% antes de romperse; la <b>ductilidad</b> es esa capacidad de estirarse (por ejemplo, hasta formar alambre) sin romperse, y se expresa como el porcentaje de alargamiento. Una cerámica se rompe a ${M.BRIT.sf} MPa después de una deformación de solo ${f(M.BRIT.ef * 1000, 2)} × 10⁻³. La cerámica es casi igual de resistente, pero las áreas bajo las curvas son</p>
      <div class="eq">${tex(String.raw`\text{ductile: } \approx ${r0(M.TOUGH_D)}\ \text{MJ/m}^3, \qquad \text{brittle: } \tfrac12 (${M.BRIT.sf})(${f(M.BRIT.ef, 5)}) = ${f(M.TOUGH_B, 2)}\ \text{MJ/m}^3`)}</div>
      <p>así que el metal es unas ${r0(M.TOUGH_D / M.TOUGH_B)} veces más tenaz. La <b>maleabilidad</b> es la capacidad equivalente de ser martillado o laminado hasta darle forma en compresión.</p>
      <p>La <b>dureza</b> es la resistencia al rayado, al desgaste y a la penetración. Se prueba presionando un indentador duro con una carga fija y midiendo la huella:</p>
      ${tbl(['test', "indentador; lo que se mide"], M.HARD.map(([t, d]) => [`<b>${t}</b>`, d]))}`,
    cam: { target: [ST.tough - 2, 2.2, 0], az: 8, el: 10, dist: 58 }, lit: 'toughness', look: {}, scene: 'tough',
    fig: "La tenacidad como área; una prueba de dureza",
  },
  {
    kicker: "A3.1 · IB Design Technology", title: "Conductividad térmica y eléctrica", sub: "qué tan bien pasan el calor y la corriente",
    body: `
      <p class="lede">La <b>conductividad térmica</b> <i>k</i> mide con qué facilidad fluye el calor a través de un material; la <b>resistividad eléctrica</b> ρ mide con qué fuerza se opone a una corriente (su inverso es la conductividad eléctrica).</p>
      ${tbl(['material', "<i>k</i> (W/m K)", "resistividad (Ω m)"], M.COND.map(([n, k, , rho]) => [n, `${k}`, rho < 1 ? `${f(rho * 1e8, 1)} × 10⁻⁸` : `alrededor de 10¹²`]).concat(M.MORE_K.map(([n, k]) => [n, `${k}`, 'insulator'])))}
      <p>En la figura cuatro barras de 200 mm están sobre un mismo bloque caliente. El calor llega aproximadamente a 2√(α<i>t</i>) a lo largo de cada una, donde α es la difusividad térmica. Después de ${M.HEAT_T} s ha avanzado ${M.COND.map(([n, , a]) => `${r0(M.front(a, M.HEAT_T) * 1000)} mm a lo largo del ${n}`).join(', ')}.</p>
      <p>El calor que fluye por la base de una sartén de ${P.L * 1000} mm de espesor y ${P.A} m² de área, con ${P.dT} °C entre sus caras:</p>
      <div class="eq">${tex(String.raw`P = \frac{kA\Delta T}{L} = \frac{${P.k}\times${P.A}\times${P.dT}}{${P.L}} = ${r0(P.P)}\ \text{W}`)}</div>
      <p>y la resistencia de ${W.L} m de alambre de cobre de ${f(W.A * 1e6, 1)} mm² de sección, <i>R</i> = ρ<i>L</i>/<i>A</i>:</p>
      <div class="eq">${tex(String.raw`R = \frac{(1.7\times10^{-8})(${W.L})}{${f(W.A * 1e6, 1)}\times10^{-6}} = ${f(W.R, 3)}\ \Omega`)}</div>
      <p>Por eso las sartenes son de metal y sus mangos de polímero o madera; los cables son de cobre forrado con PVC.</p>`,
    cam: { target: [ST.conduct + 1, 1.8, 0], az: 0, el: 22, dist: 52 }, lit: 'fronts', look: {}, scene: 'conduct',
    fig: "El calor que se propaga por cuatro barras",
  },
  {
    kicker: "B3.1 · IB Design Technology", title: "Gráficas de propiedades", sub: "todos los materiales en una sola página",
    body: `
      <p class="lede">Un <b>diagrama de Ashby</b> grafica una propiedad contra otra para todos los materiales a la vez, en escalas logarítmicas para que quepan tanto las espumas como los aceros. Cada familia de materiales llena una burbuja, porque cada variedad es distinta.</p>
      <p>La figura grafica el módulo de Young contra la densidad. Los metales están arriba a la derecha (rígidos y pesados), los polímeros en el centro, los elastómeros y las espumas abajo a la izquierda. La madera tiene dos burbujas: a lo largo de la veta es más de diez veces más rígida que a través de ella.</p>
      <p>En escalas logarítmicas, una recta de pendiente 1 une materiales con la misma <b>rigidez específica</b> <i>E</i>/ρ. La guía roja barre de <i>E</i>/ρ = ${M.GUIDE.lo} a ${M.GUIDE.hi}; cada burbuja que se vuelve azul por encima de ella es más rígida para su peso que la recta. La rigidez específica, en el centro de cada burbuja:</p>
      ${tbl(['material', "<i>E</i>/ρ (GPa por Mg/m³)"], [0, 1, 2, 4, 6, 9, 11].map(i => [M.ASHBY[i][0], f(M.specific(M.ASHBY[i]), 1)]))}
      <p>El acero, el aluminio y el titanio salen todos cerca de ${r0(M.specific(M.ASHBY[0]))}: a igual peso, son casi igual de rígidos en tensión. El CFRP es más del doble de bueno, y por eso se usa donde cada gramo cuenta. Los diagramas de resistencia, costo, energía incorporada o conductividad se leen igual.</p>`,
    cam: { target: [ST.ashby, 1, 0], az: 0, el: 4, dist: 46 }, lit: 'guide', look: {}, scene: 'ashby',
    fig: "Módulo de Young frente a la densidad",
  },
  {
    kicker: "B3.1 · IB Design Technology", title: "Seleccionar un material", sub: "el tubo diagonal de una bicicleta",
    body: `
      <p class="lede">La selección de materiales parte de lo que debe hacer la pieza. Un tubo de bicicleta debe ser <b>rígido</b> (no flexionarse bajo el ciclista) y <b>ligero</b>, y su diámetro lo fija el diseño del cuadro.</p>
      <p>Para un tubo de pared delgada de diámetro <i>D</i> y espesor de pared <i>t</i>, la rigidez a la flexión es proporcional a <i>E t</i>. Así, para igual rigidez la pared debe ser más gruesa cuanto menor sea <i>E</i>, <i>t</i> ∝ 1/<i>E</i>, y la masa, ρπ<i>DtL</i>, va como ρ/<i>E</i>: el tubo más ligero es el del material con mayor <i>E</i>/ρ, que se lee directamente del diagrama.</p>
      <p>Tomando como referencia un tubo de ${M.TUBE.D} mm, ${M.TUBE.L * 1000} mm con una pared de acero de ${M.TUBE.t0} mm:</p>
      ${tbl(['material', "<i>E</i> (GPa)", "pared (mm)", "masa (g)"], M.TUBES.map(T => [T.n, `${T.E}`, f(T.t, 2), f(T.m * 1000, 0)]))}
      <div class="eq">${tex(String.raw`m_\text{steel} = \rho\pi D t L = ${ST_T.rho}\times\pi\times${M.TUBE.D / 1000}\times${f(ST_T.t / 1000, 3)}\times${M.TUBE.L} = ${f(ST_T.m, 3)}\ \text{kg}`)}</div>
      <p>Los tres tubos se doblan exactamente igual bajo la misma carga. La pared del aluminio es de ${f(AL_T.t, 2)} mm, pero su masa, ${f(AL_T.m * 1000, 0)} g, es casi la misma que la del acero, como predice su igual <i>E</i>/ρ. El tubo de CFRP pesa ${f(CF_T.m * 1000, 0)} g, ${r0(100 * (1 - CF_T.m / ST_T.m))}% menos. (En la práctica los tubos de aluminio se hacen más anchos, lo que los favorece.)</p>`,
    cam: { target: [ST.tubes - 2.6, 2.4, 0], az: 14, el: 10, dist: 58 }, lit: 'tube_CFRP', look: {}, scene: 'tubes',
    fig: "Tres tubos de igual rigidez",
  },
  {
    kicker: "B3.1 · IB Design Technology", title: "Costo, disponibilidad y sustentabilidad", sub: "el resto de la elección",
    body: `
      <p class="lede">Las propiedades acotan la elección; la decisión final pondera también el <b>costo</b>, la <b>disponibilidad</b> y la <b>sostenibilidad</b>.</p>
      <p>Por kilogramo, el CFRP cuesta unas ${CF_T.cost} veces el precio del acero y requiere ${r0(CF_T.ee / ST_T.ee)} veces su <b>energía incorporada</b> (la energía usada para extraerlo y procesarlo). Pero un diseño usa tubos, no kilogramos. Multiplicando por la masa de cada tubo (valores aproximados y típicos):</p>
      ${tbl(['tube', "masa (g)", "energía incorporada (MJ)", "precio ($)"], M.TUBES.map(T => [T.n, f(T.m * 1000, 0), f(T.energy, 1), f(T.price, 2)]))}
      <p>El tubo ligero de CFRP ahora cuesta menos energía que el de aluminio, aunque todavía más que el de acero, y su precio sigue siendo mucho más alto. Una bicicleta urbana podría elegir acero; una de carreras, CFRP.</p>
      <ul>
        <li><b>Costo</b>: la materia prima, más el procesamiento; un material barato pero difícil de darle forma puede costar más al final.</li>
        <li><b>Disponibilidad</b>: formas y tamaños de existencia, suministro desde pocos países (algunos metales son materias primas críticas), tiempos de entrega, pedidos mínimos.</li>
        <li><b>Sostenibilidad</b>: energía y carbono incorporados, si es renovable o reciclable (el acero y el aluminio se reciclan bien; los termoestables y el CFRP casi nada), toxicidad y la vida del producto.</li>
        <li><b>Estética y cultura</b>: cómo se ve, se siente y se percibe; en qué confían los usuarios.</li>
      </ul>`,
    cam: { target: [ST.impact, 1.2, 0], az: 0, el: 4, dist: 56 }, lit: 'pertube', look: {}, scene: 'impact',
    fig: "Por kilogramo y por tubo",
  },
];

const cls = M.CLASSES.reduce((a, [n, sub, ex]) => ({ ...a, [n === 'smart materials' ? 'smart' : n]: { text: `${cap(n)}: ${sub}.`, facts: () => [['sample', ex]] } }), {});
export const PLATES = {
  ...cls,
  classmark: { text: "Un anillo pasa de una clase a la siguiente.", facts: s => [['class', M.CLASSES[M.cycle(s, 'classes', 7).k][0]]] },
  tplastic: { text: "Un termoplástico: cadenas largas unidas por fuerzas débiles. Al calentarse, se deslizan unas sobre otras y la muestra se ablanda y se hunde.", facts: s => [['temperature', `${r0(M.tempAt(M.U(s, 'plastics')))} °C`]] },
  tset: { text: "Un termoestable: las mismas cadenas, con enlaces cruzados. Al calentarse, casi no se mueven.", facts: () => [['remoldable', 'no']] },
  xlinks: { text: "Enlaces cruzados: enlaces covalentes fuertes que se forman al curarse la resina. Por eso un termoestable no se puede volver a fundir.", facts: () => [] },
  hotplate: { text: "Placas calientes bajo ambas muestras.", facts: s => [['temperature', `${r0(M.tempAt(M.U(s, 'plastics')))} °C`], ['range', `${M.TEMP.room}–${M.TEMP.hot} °C`]] },
  spring: { text: "Un resorte de nitinol: deformado en frío, recupera su forma entrenada al calentarse más allá de su transición.", facts: s => [['heat', `${r0(100 * M.smaAt(M.U(s, 'sma')).heat)}%`], ['A_f', `${M.SMA.af} °C`]] },
  press: { text: "Una carga aplasta el resorte frío.", facts: () => [] },
  heater: { text: "Un calefactor bajo el resorte.", facts: () => [] },
  thermo: { text: "Una loseta termocrómica: su pigmento cambia de color al calentarse.", facts: () => [] },
  compcyl: { text: `Un cilindro de concreto de ${C.d} mm de diámetro, en compresión.`, facts: s => [['load', `${r0(C.Fc * M.loadAt(M.U(s, 'strength')))} kN`], ["se aplasta a", `${f(C.Fc, 1)} kN`]] },
  platens: { text: "Los platos de acero de la máquina de ensayo.", facts: () => [] },
  tensbar: { text: `Una barra de concreto de la misma sección en tensión. Se agrieta con una décima parte de la carga.`, facts: () => [["se agrieta a", `${f(C.Ft, 1)} kN`], ["resistencia a la tracción", `${C.tens} MPa`]] },
  loads: { text: "Las cargas: empujan el cilindro, jalan la barra.", facts: () => [['area', `${r0(C.A)} mm²`]] },
  block: { text: "Un bloque de aluminio sobre una báscula.", facts: () => [['volume', `${D.V} cm³`], ['mass', `${D.m} g`], ['density', `${f(D.rho, 1)} g/cm³`]] },
  ...Object.fromEntries(M.ELINES.map(([n, E]) => [`e_${n}`, { text: `${cap(n)}: su recta de esfuerzo–deformación tiene pendiente E = ${E} GPa.`, facts: s => { const sg = M.sweep(M.U(s, 'stiff'), 0, M.SIG); return [['σ', `${r0(sg)} MPa`], ['ε', `${f(sg / E, 2)} × 10⁻³`]]; } }])),
  wall: { text: "Un soporte rígido que sujeta los extremos izquierdos de las barras.", facts: () => [] },
  ductile: { text: "Un metal dúctil (ilustrativo): cedencia, endurecimiento por deformación, estricción, fractura.", facts: () => [['yield', `${M.DUCT.sy} MPa`], ["resistencia a la tracción", `${M.DUCT.su} MPa`], ['elongation', `${M.PCT_EL}%`]] },
  toughness: { text: "El área bajo la curva: la energía absorbida por unidad de volumen.", facts: () => [['ductile', `${r0(M.TOUGH_D)} MJ/m³`], ['brittle', `${f(M.TOUGH_B, 2)} MJ/m³`]] },
  brittle: { text: "Una cerámica frágil: una recta hasta la fractura.", facts: () => [["se rompe a", `${M.BRIT.sf} MPa`], ['strain', `${f(M.BRIT.ef * 1000, 2)} × 10⁻³`]] },
  indenter: { text: "Una prueba Vickers: una pirámide de diamante presionada; las diagonales de la huella dan la dureza.", facts: () => [] },
  hot: { text: "Un bloque caliente que calienta un extremo de cada barra.", facts: () => [] },
  fronts: { text: "Hasta dónde ha llegado el calor a lo largo de cada barra, aproximadamente 2√(αt).", facts: s => { const t = M.HEAT_T * M.smooth(0.02, 0.85, M.U(s, 'conduct')); return M.COND.map(([n, , a]) => [n, `${r0(Math.min(M.front(a, t) * 1000, 200))} mm`]); } },
  ...Object.fromEntries(M.COND.map(([n, k, a, rho], i) => [`bar_${i}`, { text: `Una barra de ${n}, de 200 mm de largo.`, facts: () => [['k', `${k} W/m K`], ['α', `${f(a * 1e6, 2)} mm²/s`]] }])),
  bubbles: { text: "Cada familia de materiales como una burbuja de sus rangos de densidad y módulo.", facts: () => [] },
  beats: { text: "Burbujas por encima de la guía: más rígidas para su peso.", facts: s => { const c = M.guideAt(M.U(s, 'ashby')); return [["supera E/ρ = " + f(c, 0), M.ASHBY.filter(r => M.specific(r) > c).map(r => r[0]).join(', ')]]; } },
  guide: { text: "La guía E/ρ = c, de pendiente 1 en escalas logarítmicas.", facts: s => [['c', f(M.guideAt(M.U(s, 'ashby')), 0)]] },
  supports: { text: "Apoyos bajo los extremos de cada tubo.", facts: () => [['span', `${M.TUBE.L * 1000} mm`]] },
  tload: { text: "La misma carga en el centro de cada tubo; cada uno se dobla lo mismo (dibujado ampliado).", facts: () => [] },
  ...Object.fromEntries(M.TUBES.map(T => [`tube_${T.n}`, { text: `Un tubo de ${T.n}, de ${M.TUBE.D} mm de diámetro.`, facts: () => [['E', `${T.E} GPa`], ['wall', `${f(T.t, 2)} mm`], ['mass', `${f(T.m * 1000, 0)} g`]] }])),
  massbars: { text: "La masa de cada tubo.", facts: () => M.TUBES.map(T => [T.n, `${f(T.m * 1000, 0)} g`]) },
  perkg: { text: "Energía incorporada y precio por kilogramo (valores aproximados y típicos).", facts: () => M.TUBES.map(T => [T.n, `${T.ee} MJ/kg, $${f(T.cost, 1)}/kg`]) },
  pertube: { text: "Por tubo: por kilogramo multiplicado por la masa del tubo.", facts: () => M.TUBES.map(T => [T.n, `${f(T.energy, 1)} MJ, $${f(T.price, 2)}`]) },
};
