// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "El citoesqueleto", sub: "filamentos, inestabilidad dinámica y motores",
    body: `
      <p class="lede">Una célula tiene un esqueleto, pero no uno fijo. Tres tipos de filamentos de proteína se construyen y se desarman continuamente, lo que permite a la célula mantener su forma, cambiarla, reptar, dividirse y llevar cosas de un lugar a otro.</p>
      <p>Dos de ellos, los filamentos de actina y los microtúbulos, son polares y dinámicos, y las proteínas motoras caminan sobre ellos. El tercero, los filamentos intermedios, son cuerdas que soportan tensión. Este capítulo construye cada uno a partir de sus subunidades y luego les pone encima los motores.</p>`,
    cam: { target: [ST.fil, 0.2, 0], az: -18, el: 10, dist: 26 }, lit: 'mt', look: {}, scene: 'fil',
    fig: "Tres filamentos, a escala",
  },
  {
    kicker: '5.1', title: "Tres filamentos", sub: "actina, filamentos intermedios, microtúbulos",
    body: `
      <p class="lede">Cada filamento es un polímero de un solo tipo de subunidad proteica, mantenido por muchos enlaces débiles, de modo que se pueden añadir y perder subunidades en los extremos sin romper el filamento por el medio.</p>
      <table class="data">
        <tr><th>filamento</th><th>ancho</th><th>subunidad</th><th>polar</th><th>motores</th></tr>
        ${M.FILAMENTS.map(x => `<tr><td>${x.name}</td><td>${x.d} nm</td><td>${x.sub}</td><td>${x.polar}</td><td>${x.motor}</td></tr>`).join('')}
      </table>
      <p>Los <b>filamentos de actina</b> son dos hebras de actina globular enroscadas una alrededor de la otra, a ${M.ACTIN_RISE} nm por subunidad a lo largo del filamento: unas ${big(M.ACTIN_PER_UM)} subunidades en un micrómetro. Forman el córtex bajo la membrana plasmática, las microvellosidades, el borde delantero de una célula que repta y el anillo contráctil que la divide.</p>
      <p>Los <b>microtúbulos</b> son tubos huecos de ${M.MT.pf} protofilamentos, cada uno una línea de dímeros de αβ-tubulina de ${M.MT.dimer} nm de largo. Un micrómetro contiene ${M.MT.pf} × 1,000/${M.MT.dimer} = ${big(M.MT_PER_UM)} dímeros. Todos los dímeros apuntan en el mismo sentido, con la β-tubulina hacia el <b>extremo más</b>, así que el tubo es polar. Irradian desde el centrosoma, forman el huso mitótico y son las vías del transporte a larga distancia.</p>
      <p>Los <b>filamentos intermedios</b> son cuerdas de proteínas largas de espiral enrollada, escalonadas de modo que la cuerda no tiene polaridad ni motores. Son los más resistentes: las queratinas en la piel y el cabello, los neurofilamentos en los axones y las laminas nucleares bajo la envoltura nuclear. Las mutaciones en la queratina 5 o 14 hacen que la piel de la epidermólisis ampollosa simple se ampolle al menor roce; las mutaciones en la lamina A causan progeria.</p>`,
    cam: { target: [ST.fil, 0.2, 0], az: -10, el: 8, dist: 25 }, lit: 'mt', look: {}, scene: 'fil',
    fig: "Actina, un filamento intermedio, un microtúbulo",
  },
  {
    kicker: '5.2', title: "Ensamblaje de la actina", sub: "concentración crítica y treadmilling",
    body: `
      <p class="lede">El extremo de un filamento gana subunidades a una velocidad proporcional a la concentración de monómeros libres <i>c</i>, y las pierde a una velocidad constante. La diferencia es qué tan rápido crece:</p>
      <div class="eq">${tex(String.raw`\frac{dn}{dt} = k_{\text{on}}\,c - k_{\text{off}}, \qquad C_c = \frac{k_{\text{off}}}{k_{\text{on}}}`)}</div>
      <p>Por encima de la <b>concentración crítica</b> <i>C</i><sub>c</sub> el extremo crece; por debajo, se acorta. Para la actina-ATP (Pollard, 1986):</p>
      <table class="data">
        <tr><th>extremo</th><th><i>k</i><sub>on</sub> (µM⁻¹ s⁻¹)</th><th><i>k</i><sub>off</sub> (s⁻¹)</th><th><i>C</i><sub>c</sub></th></tr>
        <tr><td>más (con púas)</td><td>${M.ENDS.plus.kon}</td><td>${M.ENDS.plus.koff}</td><td>${f(M.CC_PLUS, 2)} µM</td></tr>
        <tr><td>menos (puntiagudo)</td><td>${M.ENDS.minus.kon}</td><td>${M.ENDS.minus.koff}</td><td>${f(M.CC_MINUS, 2)} µM</td></tr>
      </table>
      <p>Los dos extremos difieren porque una subunidad hidroliza su ATP poco después de unirse. Entre las dos concentraciones críticas el extremo más crece mientras el extremo menos se acorta. A una concentración intermedia, la ganancia iguala exactamente la pérdida, y el filamento conserva su longitud mientras sus subunidades fluyen a través de él: es el <b>treadmilling</b>.</p>
      <div class="eq">${tex(String.raw`k^+_{\text{on}}c - k^+_{\text{off}} = k^-_{\text{off}} - k^-_{\text{on}}c \;\Rightarrow\; c = \frac{${M.ENDS.plus.koff} + ${M.ENDS.minus.koff}}{${M.ENDS.plus.kon} + ${M.ENDS.minus.kon}} = ${f(M.C_TREAD, 2)}\ \mu\text{M}`)}</div>
      <p>donde cada extremo recambia ${f(M.FLUX, 2)} subunidades por segundo. En las células, algunas proteínas dirigen este proceso: la profilina lleva monómeros a los extremos más, el complejo Arp2/3 inicia ramas a 70°, las forminas construyen cables largos sin ramificar, la cofilina corta los filamentos viejos de ADP y la proteína de cubierta detiene los extremos más. En el frente de una célula que repta, una red ramificada que polimeriza contra la membrana la empuja hacia adelante.</p>`,
    cam: { target: [ST.tread, 0.4, 0], az: 0, el: 3, dist: 26 }, lit: 'treadmill', look: {}, scene: 'tread',
    fig: "La velocidad de cada extremo, y el treadmilling",
  },
  {
    kicker: '5.3', title: "Inestabilidad dinámica", sub: "microtúbulos que crecen y colapsan",
    body: `
      <p class="lede">Un microtúbulo no se estabiliza en una longitud constante. Crece de manera estable durante un tiempo, luego se acorta de repente y rápidamente, y puede ser rescatado y volver a crecer. Tim Mitchison y Marc Kirschner llamaron a esto <b>inestabilidad dinámica</b> en 1984.</p>
      <p>El interruptor es el GTP. Los dímeros de tubulina se unen con GTP y lo hidrolizan poco después. Mientras el crecimiento supera a la hidrólisis, el extremo conserva una <b>cubierta de GTP</b> y se mantiene recto. Si se pierde la cubierta, la tubulina-GDP de abajo, que tiende a curvarse, se desprende hacia afuera y el microtúbulo se desmorona: una <b>catástrofe</b>. Recuperar una cubierta es un <b>rescate</b>.</p>
      <p>Las velocidades típicas en una célula en interfase son del orden de ${M.DYN.grow} µm/min al crecer y ${M.DYN.shrink} µm/min al acortarse (el registro de la figura las usa, inventadas en el detalle). Crecer a ${M.DYN.grow} µm/min añade</p>
      <div class="eq">${tex(String.raw`\frac{${M.DYN.grow}\,000\ \text{nm/min}}{60\ \text{s/min} \times ${M.MT.dimer}\ \text{nm}} \times ${M.MT.pf} = ${big(M.DIMERS_S)}\ \text{dimers per second}`)}</div>
      <p>El azar es el punto: los microtúbulos de un centrosoma exploran la célula en todas direcciones y sobreviven solo donde algo estabiliza sus extremos, como un cinetocoro durante la mitosis. Varios fármacos contra el cáncer actúan congelando o bloqueando este proceso:</p>
      <table class="data">
        <tr><th>fármaco</th><th>acción</th><th>uso</th></tr>
        ${M.DRUGS.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
      <p>Las células en división son las más afectadas, porque un huso que no puede cambiar de longitud no puede separar los cromosomas.</p>`,
    cam: { target: [ST.dyn, 0, 0], az: 0, el: 3, dist: 26 }, lit: 'lengthRecord', look: {}, scene: 'dyn',
    fig: "La vida de un microtúbulo",
  },
  {
    kicker: '5.4', title: "Proteínas motoras", sub: "cinesina, dineína y miosina",
    body: `
      <p class="lede">Las proteínas motoras convierten el ATP en pasos a lo largo de un filamento. Cada una se une a su vía, cambia de forma cuando hidroliza ATP y se suelta, una y otra vez, siempre en una sola dirección.</p>
      <table class="data">
        <tr><th>motor</th><th>vía</th><th>dirección</th><th>función</th></tr>
        <tr><td>cinesinas (la mayoría)</td><td>microtúbulos</td><td>hacia el extremo más</td><td>hacia afuera por los axones; el huso</td></tr>
        <tr><td>dineínas</td><td>microtúbulos</td><td>hacia el extremo menos</td><td>de regreso al cuerpo celular; cilios</td></tr>
        <tr><td>miosinas</td><td>actina</td><td>(en su mayoría) hacia el extremo más</td><td>contracción; transporte de vesículas</td></tr>
      </table>
      <p>La <b>cinesina-1</b> camina paso a paso, mano sobre mano. Sus dos cabezas se turnan: la cabeza trasera se balancea hacia adelante pasando a la que está unida, 16 nm, mientras la carga avanza ${M.KIN.step} nm, exactamente un dímero de tubulina, por cada ATP. A unos ${M.KIN.speed} µm/s eso es</p>
      <div class="eq">${tex(String.raw`\frac{${M.KIN.speed * 1000}\ \text{nm/s}}{${M.KIN.step}\ \text{nm per step}} = ${M.STEPS_S}\ \text{steps (and ATP) per second}`)}</div>
      <p>Los motores importan más en las células largas. El axón de una motoneurona de la pierna puede medir ${M.AXON.length / 1000} m de largo, y casi todas sus proteínas se fabrican en el cuerpo celular. El transporte axonal rápido por cinesina lleva vesículas unos ${M.AXON.fast} mm al día: ${f(M.FAST_DAYS)} días para recorrer toda la longitud. El transporte lento de las proteínas del citoesqueleto, unos ${M.AXON.slow} mm al día, tarda unos ${f(M.SLOW_YEARS)} años.</p>
      <p>Una sola cinesina puede dar unos cien pasos antes de soltarse, así que un solo motor puede llevar una vesícula varios micrómetros a lo largo de un microtúbulo. La dineína, más grande y menos regular, a menudo trabaja en equipo.</p>`,
    cam: { target: [ST.kin, 0.6, 0], az: -10, el: 8, dist: 25 }, lit: 'kinesin', look: {}, scene: 'kin',
    fig: "La cinesina camina hacia el extremo más",
  },
  {
    kicker: '5.5', title: "Cilios", sub: "el axonema 9 + 2",
    body: `
      <p class="lede">Los cilios y los flagelos son látigos de microtúbulos. Su núcleo, el <b>axonema</b>, es el mismo en los protistas, los espermatozoides y las vías respiratorias: ${M.CIL.doublets} microtúbulos dobles alrededor de un par central, el arreglo «9 + 2».</p>
      <p>Cada doblete lleva filas de brazos de <b>dineína axonemal</b> que caminan sobre el doblete vecino hacia su extremo menos. Si los dobletes estuvieran libres, se deslizarían unos sobre otros; como están unidos por nexina y anclados en la base, no pueden, así que el deslizamiento se convierte en flexión. Las flexiones en lados alternos producen el latido: un golpe de potencia rígido y un golpe de recuperación curvado.</p>
      <p>Una célula que reviste las vías respiratorias tiene unos ${M.CILIA_PER_CELL} cilios que laten unas ${M.CIL.beat} veces por segundo, en ondas, y arrastran una capa de moco con el polvo y las bacterias atrapados hasta la garganta.</p>
      <p>En la <b>discinesia ciliar primaria</b> (síndrome de Kartagener) los brazos de dineína son defectuosos. Los pacientes tienen infecciones crónicas de los senos paranasales y de los pulmones, los hombres suelen ser infértiles porque sus espermatozoides no pueden nadar, y cerca de la mitad tiene los órganos del lado opuesto, como en un espejo (situs inversus), porque los cilios del embrión temprano determinan qué lado es el izquierdo.</p>
      <p>Casi todas las células humanas tienen además un solo <b>cilio primario</b> (9 + 0, sin par central ni motores) que no late sino que percibe: reúne receptores de señales como Hedgehog y, en los túbulos del riñón, percibe el flujo. Sus defectos causan la enfermedad renal poliquística.</p>`,
    cam: { target: [ST.cil, 0, 0], az: 0, el: 4, dist: 25 }, lit: 'axoneme', look: {}, scene: 'cil',
    fig: "El axonema y un latido",
  },
];

export const PLATES = {
  actin: { text: "Dos hebras de subunidades de actina enroscadas una alrededor de la otra, con el extremo más (con púas) a la derecha.", facts: () => [['width', "7 nm"], ["por µm", `≈ ${big(M.ACTIN_PER_UM)} subunidades`]] },
  ifil: { text: "Ocho tetrámeros de espiral enrollada trenzados en una cuerda: sin polaridad, sin motores, con gran resistencia a la tracción.", facts: () => [['width', "10 nm"], ['examples', "queratinas, vimentina, laminas"]] },
  mt: { text: "Trece protofilamentos de αβ-tubulina (α gris, β blanca) alrededor de un núcleo hueco, con el extremo más a la derecha.", facts: () => [['width', "25 nm"], ['protofilaments', `${M.MT.pf}`], ["dímeros por µm", big(M.MT_PER_UM)]] },
  plusEnd: { text: "La velocidad de crecimiento del extremo con púas frente a la actina-ATP libre: se une y se separa rápido, con una concentración crítica baja.", facts: () => [['k_on', `${M.ENDS.plus.kon} µM⁻¹s⁻¹`], ['k_off', `${M.ENDS.plus.koff} s⁻¹`], ["Cc", `${f(M.CC_PLUS, 2)} µM`]] },
  minusEnd: { text: "El extremo puntiagudo: se une más despacio, con una concentración crítica mayor.", facts: () => [['k_on', `${M.ENDS.minus.kon} µM⁻¹s⁻¹`], ['k_off', `${M.ENDS.minus.koff} s⁻¹`], ["Cc", `${f(M.CC_MINUS, 2)} µM`]] },
  treadmill: { text: "A la concentración de treadmilling, una subunidad (roja, actina-ATP) se une al extremo más cada vez que una sale del extremo menos: el filamento conserva su longitud y se desplaza.", facts: () => [['concentration', `${f(M.C_TREAD, 2)} µM`], ['flux', `${f(M.FLUX, 2)} subunits/s`]] },
  centrosome: { text: "El centrosoma: un par de centriolos en una nube de complejos de anillo de γ-tubulina que inician los microtúbulos y sujetan sus extremos menos.", facts: () => [['nucleator', "complejo de anillo de γ-tubulina"]] },
  dynMT: { text: "Un microtúbulo que crece con una cubierta de GTP (roja); sin ella, los protofilamentos se curvan hacia afuera y se acorta rápidamente.", facts: s => { const u = M.phase(s.c, M.DYN.run); return [['state', M.growing(u) ? 'growing' : M.lengthAt(u) > 0 ? 'shrinking' : 'gone'], ['length', `${f(M.lengthAt(u), 2)} µm`]]; } },
  lengthRecord: { text: "Su longitud a lo largo de una corrida: crecimiento, una catástrofe, acortamiento rápido, un rescate, crecimiento y un colapso final.", facts: () => [['growth', `${M.DYN.grow} µm/min`], ['shrinkage', `${M.DYN.shrink} µm/min`]] },
  track: { text: "Una vía de microtúbulo, con líneas que marcan cada dímero de tubulina de 8 nm.", facts: () => [["extremo más", 'right']] },
  kinesin: { text: "Cinesina-1: dos cabezas unidas por un tallo de espiral enrollada; cada ATP mueve la cabeza trasera 16 nm y la carga 8 nm.", facts: s => [["pasos dados", `${M.kinStepAt(s.c) % 8}`], ['speed', `${M.KIN.speed} µm/s`], ["pasos por segundo", `${M.STEPS_S}`]] },
  cargoVes: { text: "Una vesícula transportada hacia el extremo más, como en el transporte axonal rápido.", facts: () => [["transporte rápido", `${M.AXON.fast} mm/day`], ["por un axón de 1 m", `${f(M.FAST_DAYS)} days`]] },
  axoneme: { text: "Nueve dobletes (un túbulo A y uno B) alrededor de dos microtúbulos centrales, dentro de la membrana ciliar.", facts: () => [['pattern', '9 + 2'], ["cilio primario", '9 + 0']] },
  dyneinArms: { text: "Los brazos de dineína externos e internos de cada doblete caminan sobre el siguiente; los dobletes unidos se flexionan en lugar de deslizarse.", facts: () => [['direction', "hacia el extremo menos"]] },
  beat: { text: "Un cilio móvil: un golpe de potencia recto y luego un golpe de recuperación curvado, que desplazan el moco.", facts: () => [["latidos por segundo", `≈ ${M.CIL.beat}`], ["cilios por célula de las vías respiratorias", `≈ ${M.CILIA_PER_CELL}`]] },
};
