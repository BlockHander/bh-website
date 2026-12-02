// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { SC } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const r0 = x => f(x, 0);
const C = M.CMP, Bd = M.BEND, I = M.ION;
const neg = x => (x < 0 ? '−' + -x : '' + x);

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Cerámicos, polímeros y compuestos", sub: "más allá de los metales",
    body: `
      <p class="lede">Una caña de pescar es de vidrio, pero se dobla por la mitad sin romperse. El truco es un compuesto: fibras de vidrio (rojo) en un plástico.</p>
      <p>Los metales son solo una de las clases principales de materiales. Los <b>cerámicos</b> (óxidos, nitruros, carburos, vidrio) son compuestos de metales y no metales, unidos por enlaces iónicos y covalentes: duros, rígidos, resistentes al calor y frágiles. Los <b>polímeros</b> (plásticos y hules) son cadenas largas de átomos de carbono: ligeros, fáciles de moldear y blandos en comparación con los metales. Los <b>compuestos</b> combinan dos materiales para obtener propiedades que ninguno tiene por sí solo.</p>
      <p>Este capítulo toma cada uno por turno: cómo se empacan los iones en un cristal cerámico y por qué los cerámicos se rompen como lo hacen; qué es una cadena de polímero, cómo su estructura decide si se funde y cómo se comportan los polímeros bajo carga; y cómo la rigidez de un compuesto de fibras se deduce de sus partes.</p>
    `,
    cam: { target: [SC.fibers - 0.7, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'fiber', look: {}, scene: 'fibers',
    fig: "Un compuesto de fibra de vidrio",
  },
  {
    kicker: '6.1', title: "Estructuras cristalinas de los cerámicos", sub: "balance de cargas y razón de radios",
    body: `
      <p class="lede">Un cristal cerámico está formado por iones: <b>cationes</b> positivos (normalmente el metal, y más pequeños) y <b>aniones</b> negativos. Dos cosas deciden cómo se empacan.</p>
      <p>Primero, el cristal debe ser eléctricamente neutro: el NaCl tiene un Na<sup>+</sup> por cada Cl<sup>−</sup>, el CaF<sub>2</sub> un Ca<sup>2+</sup> por cada dos F<sup>−</sup>. Segundo, los tamaños. Un catión es estable cuando toca a todos los aniones que lo rodean, así que cuántos aniones pueden rodearlo, su <b>número de coordinación</b>, depende de la razón de radios <i>r</i><sub>C</sub>/<i>r</i><sub>A</sub>:</p>
      <table class="data"><tr><th><i>r</i><sub>C</sub>/<i>r</i><sub>A</sub></th><th>coordinación</th><th>geometría</th></tr>
        ${M.CN_RULES.map(([a, b, n, g]) => `<tr><td>${a === 0 ? '< ' + b.toFixed(3) : a.toFixed(3) + '–' + b.toFixed(3)}</td><td>${n}</td><td>${g}</td></tr>`).join('')}</table>
      <p>Para el cloruro de sodio, ${I['Na⁺']}/${I['Cl⁻']} = ${f(M.R_NACL, 3)}: cada Na<sup>+</sup> está en un octaedro de seis Cl<sup>−</sup>, la estructura de la <b>sal de roca</b> (a la izquierda en la figura; el MgO y el FeO la comparten). El cesio es más grande: ${I['Cs⁺']}/${I['Cl⁻']} = ${f(M.R_CSCL, 3)}, coordinación 8, y el CsCl adopta un arreglo cúbico simple de Cl<sup>−</sup> con el Cs<sup>+</sup> en el centro (a la derecha).</p>
      <p>La densidad se deduce de la celda. En la sal de roca los iones se tocan a lo largo de la arista del cubo, así que <i>a</i> = 2(<i>r</i><sub>Na</sub> + <i>r</i><sub>Cl</sub>) = ${f(M.NACL_A, 3)} nm, y cada celda contiene cuatro unidades de NaCl:</p>
      <div class="eq">${tex(String.raw`\rho = \frac{n'(A_C + A_A)}{V_C N_A} = \frac{4(${M.A_NA} + ${M.A_CL})}{(${f(M.NACL_A, 3)}\times10^{-7}\ \text{cm})^3(6.022\times10^{23})} = ${f(M.NACL_RHO)}\ \text{g/cm}^3`)}</div>
      <p>El valor medido es ${M.NACL_RHO_MEAS} g/cm<sup>3</sup>.</p>
    `,
    cam: { target: [SC.ionic + 0.4, 0, 0], az: 24, el: 14, dist: 34 }, lit: 'naclcation', look: {}, scene: 'ionic',
    fig: "Sal de roca y cloruro de cesio",
  },
  {
    kicker: '6.2', title: "Comportamiento mecánico de los cerámicos", sub: "resistentes, rígidos y frágiles",
    body: `
      <p class="lede">A temperatura ambiente, los cerámicos casi siempre se rompen antes de deformarse plásticamente. En los cristales iónicos funcionan pocos sistemas de deslizamiento, porque el deslizamiento acercaría iones de la misma carga.</p>
      <p>Los ensayos de tensión en cerámicos son difíciles de hacer (se rompen en las mordazas y cualquier desalineación los flexiona), así que la resistencia se mide a la <b>flexión</b>. Una barra de sección rectangular descansa sobre dos apoyos y se carga en el centro hasta que se rompe. La cara inferior se estira (roja) y la grieta empieza ahí, en un defecto. La <b>resistencia a la flexión</b> es</p>
      <div class="eq">${tex(String.raw`\sigma_{fs} = \frac{3F_fL}{2bd^2}`)}</div>
      <p><b>Ejemplo.</b> Una barra hipotética de alúmina, de <i>b</i> = ${Bd.b} mm de ancho y <i>d</i> = ${Bd.d} mm de profundidad, sobre apoyos separados ${Bd.L} mm, se rompe a ${Bd.F} N:</p>
      <div class="eq">${tex(String.raw`\sigma_{fs} = \frac{3(${Bd.F})(${Bd.L})}{2(${Bd.b})(${Bd.d})^2} = ${r0(M.BEND_S)}\ \text{MPa}`)}</div>
      <p>Las resistencias medidas varían mucho, porque cada probeta se rompe en su peor defecto. Los cerámicos son unas diez veces más resistentes a la compresión que a la tensión: la compresión cierra las grietas en lugar de abrirlas.</p>
      <p>Los poros también son defectos, y reducen la rigidez. Para la alúmina (<i>E</i><sub>0</sub> = ${M.POR.E0} GPa) con una fracción <i>P</i> = ${M.POR.P} de poros, <i>E</i> = <i>E</i><sub>0</sub>(1 − 1.9<i>P</i> + 0.9<i>P</i><sup>2</sup>) = ${r0(M.POR_E)} GPa.</p>
    `,
    cam: { target: [SC.flex, 0.6, 0], az: 14, el: 12, dist: 30 }, lit: 'tensionface', look: {}, scene: 'flex',
    fig: "Un ensayo de flexión en tres puntos",
  },
  {
    kicker: '6.3', title: "Moléculas de polímero", sub: "unidades repetitivas y peso molecular",
    body: `
      <p class="lede">Un polímero es una molécula formada por miles de unidades pequeñas idénticas en una cadena. El polietileno, el plástico más común, es etileno, C<sub>2</sub>H<sub>4</sub>, unido extremo con extremo.</p>
      <p>Cada carbono forma enlaces covalentes con dos carbonos de la cadena y dos hidrógenos. La pieza repetitiva más pequeña de la cadena es la <b>unidad repetitiva</b> (roja), —CH<sub>2</sub>—CH<sub>2</sub>— en el polietileno. Si cambias un hidrógeno por cloro, la cadena es poli(cloruro de vinilo), PVC; si cambias los cuatro por flúor, es teflón, PTFE.</p>
      <p>Las cadenas de una muestra no tienen todas la misma longitud, así que el peso molecular es un promedio. El <b>promedio en número</b> pondera cada intervalo de tamaños por cuántas cadenas hay en él; el <b>promedio en peso</b>, por la masa que hay en él:</p>
      <div class="eq">${tex(String.raw`\bar M_n = \sum x_i M_i,\qquad \bar M_w = \sum w_i M_i`)}</div>
      <p>Para la distribución de una muestra en siete intervalos, estos dan ${r0(M.MN)} y ${r0(M.MWW)} g/mol. El <b>grado de polimerización</b> es el número promedio de unidades repetitivas en una cadena:</p>
      <div class="eq">${tex(String.raw`DP = \frac{\bar M_n}{m}`)}</div>
      <p><b>Ejemplo.</b> Un polietileno hipotético con <i>M̄<sub>n</sub></i> = ${M.PE_MN.toLocaleString('en-US')} g/mol. La unidad repetitiva es 2(${M.AW.C}) + 4(${M.AW.H}) = ${f(M.MER.polyethylene)} g/mol, así que <i>DP</i> = ${r0(M.PE_DP)}. Las cadenas más largas se enredan más, lo que sube el punto de fusión y la resistencia.</p>
    `,
    cam: { target: [SC.chain - 0.4, 0, 0], az: 0, el: 18, dist: 32 }, lit: 'mer', look: {}, scene: 'chain',
    fig: "Una cadena de polietileno",
  },
  {
    kicker: '6.4', title: "Estructura molecular", sub: "termoplásticos y termofijos",
    body: `
      <p class="lede">Importa tanto a qué están unidas las cadenas como de qué están hechas.</p>
      <ul><li>Las cadenas <b>lineales</b> están unidas solo extremo con extremo. Las vecinas se sostienen con fuerzas débiles de van der Waals y puentes de hidrógeno, así que pueden deslizarse (la figura las agita).</li>
        <li>Las cadenas <b>ramificadas</b> tienen cadenas laterales que las mantienen separadas y reducen la densidad: el polietileno de baja densidad es ramificado, el de alta densidad es casi lineal.</li>
        <li>Las cadenas <b>entrecruzadas</b> están atadas a sus vecinas por enlaces covalentes (rojos). El hule se entrecruza con azufre cuando se <b>vulcaniza</b>.</li>
        <li>Los polímeros de <b>red</b> tienen unidades con tres o más enlaces activos y forman una sola malla 3D, como las resinas epóxicas y el fenol-formaldehído.</li></ul>
      <p>Esto divide a los polímeros según cómo responden al calor. Los <b>termoplásticos</b> (lineales o ramificados) se ablandan al calentarse y se endurecen al enfriarse, una y otra vez, así que pueden moldearse y reciclarse. Los <b>termofijos</b> (muy entrecruzados o de red) quedan fijos para siempre al curarse: calentarlos no los ablanda, y demasiado calor rompe los enlaces y los carboniza. Los termofijos suelen ser más duros, más resistentes y más estables a la temperatura.</p>
    `,
    cam: { target: [SC.structures, 0, 0], az: 0, el: 8, dist: 44 }, lit: 'crosslinked', look: {}, scene: 'structures',
    fig: "Lineales, ramificados, entrecruzados y de red",
  },
  {
    kicker: '6.5', title: "Cristalinidad, fusión y transición vítrea", sub: "T_g y T_m",
    body: `
      <p class="lede">Las cadenas de polímero pueden alinearse y plegarse en cristales ordenados, pero una cadena larga y enredada pocas veces lo logra en todas partes. La mayoría de los polímeros son <b>semicristalinos</b>: regiones cristalinas dentro de una región amorfa.</p>
      <p>Las cadenas lineales con grupos laterales pequeños y regulares cristalizan con más facilidad; las ramificadas, entrecruzadas o irregulares, con menos. Más cristalinidad significa mayor densidad, rigidez y resistencia.</p>
      <p>Calienta un polímero y observa su <b>volumen específico</b> (volumen por gramo). Un cristal se funde a una <b>temperatura de fusión</b> <i>T<sub>m</sub></i>, con un salto. Un polímero amorfo no tiene salto; en su <b>temperatura de transición vítrea</b> <i>T<sub>g</sub></i> cambia su pendiente al pasar de un vidrio rígido a un sólido gomoso. Un polímero semicristalino (rojo) muestra ambas. (Las curvas son hipotéticas.)</p>
      <table class="data"><tr><th>polímero</th><th><i>T<sub>g</sub></i> (°C)</th><th><i>T<sub>m</sub></i> (°C)</th></tr>
        ${M.TGM.map(([n, g, m]) => `<tr><td>${n}</td><td>${neg(g)}</td><td>${m}</td></tr>`).join('')}</table>
      <p>Por eso el polietileno es flexible a temperatura ambiente (por encima de su <i>T<sub>g</sub></i>) y el poliestireno es vítreo y frágil (por debajo de ella). Las cadenas rígidas, los grupos laterales voluminosos y los grupos polares elevan ambas temperaturas.</p>
    `,
    cam: { target: [SC.polyT, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'semi', look: {}, scene: 'polyT',
    fig: "Volumen específico contra temperatura",
  },
  {
    kicker: '6.6', title: "Comportamiento mecánico de los polímeros", sub: "frágiles, plásticos y elastoméricos",
    body: `
      <p class="lede">Los polímeros se ensayan como los metales, pero sus curvas tienen tres formas, y todas cambian mucho con la temperatura y con la rapidez con que se estiran.</p>
      <ul><li>Los polímeros <b>frágiles</b> (azul) se comportan como los cerámicos: casi lineales hasta la fractura.</li>
        <li>Los polímeros <b>plásticos</b> (rojo) ceden y luego forman un cuello. En un metal el cuello sigue estrechándose; en un polímero las cadenas del cuello se alinean y se refuerzan, así que el cuello se extiende a lo largo de la probeta y el esfuerzo vuelve a subir antes de la fractura.</li>
        <li>Los <b>elastómeros</b> (negro) son cadenas ligeramente entrecruzadas por encima de su <i>T<sub>g</sub></i>. Al estirar, las cadenas se desenrollan; los entrecruzamientos las jalan de vuelta. Se estiran varias veces su longitud y se recuperan.</li></ul>
      <p>Los módulos de los polímeros van de unos 7 MPa a 4 GPa (metales: 48 a 410 GPa) y las resistencias a la tensión, de unos 10 a 100 MPa. Calentar un polímero, o estirarlo más despacio, reduce su módulo y su resistencia y aumenta su ductilidad. (Las tres curvas son hipotéticas.)</p>
    `,
    cam: { target: [SC.pss, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'plastic', look: {}, scene: 'pss',
    fig: "Tres tipos de curva esfuerzo–deformación de polímeros",
  },
  {
    kicker: '6.7', title: "Compuestos reforzados con fibras", sub: "la regla de las mezclas",
    body: `
      <p class="lede">Un <b>compuesto</b> es la combinación de dos o más materiales: una <b>matriz</b> continua y una <b>fase dispersa</b> dentro de ella. El concreto es grava en cemento; la fibra de vidrio son fibras de vidrio en un polímero.</p>
      <p>Si estiras un compuesto a lo largo de fibras continuas alineadas, las fibras y la matriz se estiran juntas (<b>isodeformación</b>). Cada una soporta esfuerzo en proporción a su módulo, y el módulo del compuesto es el promedio ponderado por volumen, la <b>regla de las mezclas</b>:</p>
      <div class="eq">${tex(String.raw`E_{cl} = E_mV_m + E_fV_f`)}</div>
      <p><b>Ejemplo.</b> Fibras de vidrio (<i>E<sub>f</sub></i> = ${C.Ef} GPa) al ${C.Vf * 100} % en volumen en poliéster (<i>E<sub>m</sub></i> = ${C.Em} GPa):</p>
      <div class="eq">${tex(String.raw`E_{cl} = (${C.Em})(${C.Vm.toFixed(1)}) + (${C.Ef})(${C.Vf}) = ${f(M.E_CL, 1)}\ \text{GPa},\qquad \frac{F_f}{F_m} = \frac{E_fV_f}{E_mV_m} = ${f(M.LOAD_RATIO, 1)}`)}</div>
      <p>Las fibras soportan ${f(M.LOAD_RATIO, 1)} veces la carga que soporta la matriz. Si se estira a través de las fibras, ambas soportan el mismo esfuerzo (<b>isoesfuerzo</b>) y el módulo es mucho menor:</p>
      <div class="eq">${tex(String.raw`E_{ct} = \frac{E_mE_f}{V_mE_f + V_fE_m} = ${f(M.E_CT)}\ \text{GPa}`)}</div>
      <p>Las dos rectas de la gráfica acotan el módulo para cualquier dirección de carga. Los compuestos de fibras alineadas son muy rígidos en un sentido y débiles en el otro, así que las piezas se hacen con capas colocadas en ángulos distintos.</p>
    `,
    cam: { target: [SC.fibers - 0.7, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'upper', look: {}, scene: 'fibers',
    fig: "Módulos longitudinal y transversal",
  },
  {
    kicker: '6.8', title: "Longitud de la fibra y la matriz", sub: "por qué las fibras deben ser lo bastante largas",
    body: `
      <p class="lede">La carga entra a la fibra a través de la matriz, por cortante a lo largo de la superficie de la fibra. Cerca de cada extremo de una fibra no hay longitud suficiente para acumular el esfuerzo completo.</p>
      <p>Una fibra alcanza su resistencia completa solo si es más larga que una <b>longitud crítica</b>:</p>
      <div class="eq">${tex(String.raw`l_c = \frac{\sigma_f^*d}{2\tau_c}`)}</div>
      <p>σ<sub><i>f</i></sub>* es la resistencia de la fibra, <i>d</i> su diámetro y τ<sub><i>c</i></sub> la resistencia al cortante de la unión entre la fibra y la matriz (o de la matriz, si es menor). Para una fibra de vidrio hipotética con σ<sub><i>f</i></sub>* = ${M.LC.sf} MPa y <i>d</i> = ${M.LC.d * 1000} µm en una matriz con τ<sub><i>c</i></sub> = ${M.LC.tau} MPa,</p>
      <div class="eq">${tex(String.raw`l_c = \frac{(${M.LC.sf})(${M.LC.d})}{2(${M.LC.tau})} = ${f(M.LC_L, 3)}\ \text{mm}`)}</div>
      <p>Las fibras mucho más largas que <i>l<sub>c</sub></i> (más de unas 15 veces) se consideran <b>continuas</b> y soportan casi toda su parte; las mucho más cortas apenas refuerzan. Dentro de un compuesto la matriz también une las fibras, protege sus superficies de rayones que iniciarían grietas y evita que una grieta de una fibra pase a la siguiente.</p>
      <p>Elegir entre todas estas clases es un compromiso: metales por la tenacidad, cerámicos por la dureza y el calor, polímeros por la ligereza y la facilidad de darles forma, y compuestos para obtener más de una cosa.</p>
    `,
    cam: { target: [SC.fibers - 5.2, 0, 0], az: 30, el: 18, dist: 20 }, lit: 'matrix', look: {}, scene: 'fibers',
    fig: "La matriz transmite la carga a las fibras",
  },
];

export const PLATES = {
  nacl: { text: "Sal de roca: aniones Cl⁻ (papel) en una red cúbica centrada en las caras, con los Na⁺ en los huecos octaédricos entre ellos.", facts: () => [['a', `${f(M.NACL_A, 3)} nm`], ["NaCl por celda", '4'], ['ρ', `${f(M.NACL_RHO)} g/cm³`]] },
  naclcation: { text: "Iones de sodio: cada uno toca seis iones cloruro, en los vértices de un octaedro.", facts: () => [['r_Na⁺', `${I['Na⁺']} nm`], ['r_C/r_A', f(M.R_NACL, 3)], ['coordination', '6']] },
  cscl: { text: "Cloruro de cesio: Cl⁻ en los vértices de un cubo, Cs⁺ en su centro. No es BCC: los dos sitios contienen iones distintos.", facts: () => [['a', `${f(M.CSCL_A, 3)} nm`]] },
  csclcation: { text: "El ion cesio: lo bastante grande para tocar ocho iones cloruro.", facts: () => [['r_Cs⁺', `${I['Cs⁺']} nm`], ['r_C/r_A', f(M.R_CSCL, 3)], ['coordination', '8']] },
  bar: { text: "Una barra cerámica rectangular, cargada en flexión de tres puntos.", facts: () => [['b', `${Bd.b} mm`], ['d', `${Bd.d} mm`]] },
  supports: { text: "Dos rodillos bajo la barra, separados una distancia L.", facts: () => [['L', `${Bd.L} mm`]] },
  bendload: { text: "La carga, presionada hacia abajo en el centro del claro.", facts: () => [["F en la fractura", `${Bd.F} N`]] },
  tensionface: { text: "La cara inferior, en tensión. El esfuerzo es mayor aquí, en el centro del claro, y la grieta empieza en un defecto de esta cara.", facts: () => [['σ_fs', `${r0(M.BEND_S)} MPa`]] },
  carbons: { text: "El esqueleto de carbono, en zigzag: el ángulo C–C–C es de unos 109°.", facts: () => [['C', `${M.AW.C} g/mol`]] },
  hydrogens: { text: "Dos átomos de hidrógeno en cada carbono.", facts: () => [['H', `${M.AW.H} g/mol`]] },
  mer: { text: "Una unidad repetitiva del polietileno: dos carbonos y cuatro hidrógenos.", facts: () => [['m', `${f(M.MER.polyethylene)} g/mol`], ["DP a 100 000 g/mol", r0(M.PE_DP)]] },
  linear: { text: "Cadenas lineales: solo fuerzas débiles entre ellas.", facts: () => [['examples', "HDPE, PVC, nailon"]] },
  branched: { text: "Cadenas ramificadas: las ramas laterales impiden que se empaquen bien.", facts: () => [['example', 'LDPE']] },
  crosslinked: { text: "Cadenas entrecruzadas: los enlaces covalentes (rojos) entre vecinas impiden que se deslicen.", facts: () => [['example', "hule vulcanizado"]] },
  network: { text: "Una red: cada unidad enlazada en tres dimensiones.", facts: () => [['examples', "resinas epóxicas, fenólicas"]] },
  amorphous: { text: "Un polímero amorfo: sin salto de fusión, solo un cambio de pendiente en la transición vítrea.", facts: () => [['T_g', `${M.SV.tg} °C`]] },
  semi: { text: "Un polímero semicristalino: un quiebre en T_g y luego un salto gradual alrededor de T_m al fundirse sus cristales. Hipotético.", facts: s => { const t = M.polyTAt(M.U(s, 'polyT')); return [['T', `${r0(t)} °C`], ['v', `${f(M.vSemi(t), 3)} cm³/g`], ['state', t < M.SV.tg ? 'glassy' : t < M.SV.tm - 15 ? "gomoso, parcialmente cristalino" : t < M.SV.tm + 15 ? 'melting' : 'liquid']]; } },
  crystalline: { text: "Un polímero idealizado totalmente cristalino: un salto abrupto en el punto de fusión.", facts: () => [['T_m', `${M.SV.tm} °C`]] },
  brittle: { text: "Un polímero frágil: rígido, casi lineal, se rompe con unos pocos por ciento de deformación. Hipotético.", facts: () => [['fracture', `${M.PSS.brittle.at(-1)[1]} MPa a ${M.PSS.brittle.at(-1)[0] * 100}%`]] },
  plastic: { text: "Un polímero plástico: cede, forma un cuello, el cuello se extiende al alinearse las cadenas, y luego se rompe. Hipotético.", facts: () => [['yield', `${M.PSS.plastic[2][1]} MPa`], ["deformación de fractura", `${M.PSS.plastic.at(-1)[0] * 100}%`]] },
  elastomer: { text: "Un elastómero: blando y elástico, se recupera al soltarlo. Hipotético.", facts: () => [["deformación de fractura", `${M.PSS.elastomer.at(-1)[0] * 100}%`]] },
  matrix: { text: "La matriz: mantiene las fibras en su sitio, les transmite la carga por cortante y las protege.", facts: () => [['E_m', `${C.Em} GPa`], ['V_m', C.Vm.toFixed(1)]] },
  fiber: { text: "Fibras de vidrio continuas y alineadas: mucho más rígidas y resistentes que la matriz.", facts: () => [['E_f', `${C.Ef} GPa`], ['V_f', `${C.Vf}`], ["l_c (6.8)", `${f(M.LC_L, 3)} mm`]] },
  fload: { text: "La carga, a lo largo de las fibras y luego a través de ellas.", facts: s => [['now', M.fiberAt(M.U(s, 'fibers')).trans > 0.5 ? 'transverse' : 'longitudinal']] },
  upper: { text: "Módulo longitudinal: la regla de las mezclas. Las fibras y la matriz comparten la deformación.", facts: () => [["E_cl con V_f = 0.4", `${f(M.E_CL, 1)} GPa`], ['F_f/F_m', f(M.LOAD_RATIO, 1)]] },
  lower: { text: "Módulo transversal: las fibras y la matriz comparten el esfuerzo, y domina la matriz blanda.", facts: () => [["E_ct con V_f = 0.4", `${f(M.E_CT)} GPa`]] },
};
