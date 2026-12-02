// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, L = M.LEVER, Bl = M.BELL, S = M.SPUR, C = M.COMP, W = M.WORM, Rk = M.RACK, Bt = M.BELT, Bk = M.BIKE, Tk = M.TACKLE, Gb = M.GEARBOX, Cr = M.CAR;
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Mecanismos", sub: "cambiar el movimiento y la fuerza",
    body: `
      <p class="lede">Un mecanismo toma un movimiento y una fuerza de entrada y los convierte en la salida que un producto necesita: más rápida o más lenta, más fuerte o más débil, circular o recta, en un sentido o en otro.</p>
      <p>Este capítulo empieza con los cuatro tipos de <b>movimiento</b>, luego el mecanismo más simple, la <b>palanca</b>, y las ideas que todo mecanismo comparte: la <b>ventaja mecánica</b>, la <b>relación de velocidades</b> y la <b>eficiencia</b>.</p>
      <p>Continúa con los <b>eslabonamientos</b>, los <b>engranes</b> (rectos, locos, compuestos, de tornillo sin fin, de cremallera y piñón, cónicos), las <b>bandas y cadenas</b> y las <b>levas</b>, cada uno con un ejemplo resuelto, y termina eligiendo un mecanismo para un producto.</p>`,
    cam: { target: [ST.motion, 2.6, 0], az: 10, el: 14, dist: 54 }, lit: 'rotary', look: {}, scene: 'motion',
    fig: "Cuatro tipos de movimiento",
  },
  {
    kicker: "A3.3 · IB Design Technology HL", title: "Tipos de movimiento", sub: "lineal, rotatorio, alternativo, oscilante",
    body: `
      ${tbl(['motion', "qué es", 'examples'], M.MOTIONS.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <p>La mayoría de las máquinas reciben un tipo de movimiento y entregan otro. Un motor eléctrico da movimiento <b>rotatorio</b>; un mecanismo podría convertirlo en el movimiento <b>alternativo</b> de la hoja de una sierra caladora (una manivela y un deslizador), el movimiento <b>lineal</b> del vidrio de un auto (una cremallera y un piñón) o el barrido <b>oscilante</b> de un limpiaparabrisas (una manivela y un balancín).</p>
      <p>Todo mecanismo también intercambia fuerza por distancia. Puede hacer que la fuerza de salida sea mayor que la de entrada, pero solo haciendo que se mueva una distancia menor, así que el trabajo aplicado, fuerza × distancia, nunca es menor que el trabajo obtenido.</p>`,
    cam: { target: [ST.motion, 2.6, 0], az: 0, el: 8, dist: 50 }, lit: 'reciprocating', look: {}, scene: 'motion',
    fig: "Lineal, rotatorio, alternativo y oscilante",
  },
  {
    kicker: "A3.3 · IB Design Technology HL", title: "Palancas", sub: "ventaja mecánica y relación de velocidades",
    body: `
      <p class="lede">Una <b>palanca</b> es una barra rígida que gira en torno a un pivote, el <b>fulcro</b>. El <b>esfuerzo</b> aplicado en un punto mueve una <b>carga</b> en otro.</p>
      ${tbl(['class', 'arrangement', 'examples'], M.CLASSES.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <p>Tomando momentos respecto al fulcro, esfuerzo × su distancia = carga × su distancia. Un pie de cabra con ${L.a} m del lado del esfuerzo y ${L.b} m del lado de la carga levanta una carga de ${L.load} N con</p>
      <div class="eq">${tex(String.raw`E = \frac{${L.load}\times${L.b}}{${L.a}} = ${f(L.effort, 0)}\ \text{N}, \qquad \text{MA} = \frac{\text{load}}{\text{effort}} = \frac{${L.load}}{${f(L.effort, 0)}} = ${f(L.MA, 0)}`)}</div>
      <p>La <b>ventaja mecánica</b> (VM) es carga ÷ esfuerzo. La <b>relación de velocidades</b> (RV) es la distancia que se mueve el esfuerzo ÷ la distancia que se mueve la carga: aquí el extremo del esfuerzo recorre ${f(L.MA, 0)} veces más, así que RV = ${f(L.MA, 0)} también. Sin fricción VM = RV; en los mecanismos reales VM es menor.</p>
      <p>Las palancas de clase 2 siempre tienen VM mayor que 1. Las de clase 3 tienen VM menor que 1: renuncian a fuerza para ganar distancia y velocidad, como lo hace tu antebrazo.</p>`,
    cam: { target: [ST.lever + 1.6, 4.4, 0], az: 0, el: 8, dist: 44 }, lit: 'effort', look: {}, scene: 'lever',
    fig: "Una palanca de clase 1, con las clases 2 y 3",
  },
  {
    kicker: "A3.3 · IB Design Technology HL", title: "Articulaciones", sub: "palancas acodadas y movimiento paralelo",
    body: `
      <p class="lede">Un <b>eslabonamiento</b> es un conjunto de eslabones rígidos unidos por pivotes. Lleva un movimiento adonde se necesita y puede cambiar su dirección, su tamaño o su fuerza.</p>
      ${tbl(['linkage', "qué hace", 'examples'], M.LINKS.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <p>Una <b>palanca acodada</b> es una palanca en forma de L con el pivote en la esquina. En la figura el brazo de entrada mide ${Bl.a} mm y el de salida ${Bl.b} mm. Un empuje de ${Bl.F} N que se mueve ${Bl.x} mm da</p>
      <div class="eq">${tex(String.raw`F_\text{out} = ${Bl.F}\times\frac{${Bl.a}}{${Bl.b}} = ${f(Bl.Fout, 0)}\ \text{N}, \qquad x_\text{out} = ${Bl.x}\times\frac{${Bl.b}}{${Bl.a}} = ${f(Bl.xout, 0)}\ \text{mm}`)}</div>
      <p>en ángulo recto con la entrada. El trabajo de entrada y el de salida son iguales, ${Bl.F} × ${Bl.x} = ${f(Bl.Fout, 0)} × ${f(Bl.xout, 0)} N mm, si se ignora la fricción.</p>
      <p>El <b>paralelogramo articulado</b> de la derecha usa dos eslabones iguales con pivotes a la misma distancia en ambos extremos: los cuatro pivotes siempre forman un paralelogramo, así que la bandeja se mantiene nivelada al salir de la caja.</p>`,
    cam: { target: [ST.link, 3.4, 0], az: 0, el: 8, dist: 56 }, lit: 'bellcrank', look: {}, scene: 'link',
    fig: "Una palanca acodada y una articulación paralela",
  },
  {
    kicker: "A3.3 · IB Design Technology HL", title: "Engranajes", sub: "relación de velocidades, engranajes intermedios y par",
    body: `
      <p class="lede">Los <b>engranes rectos</b> son ruedas dentadas en ejes paralelos. Los dientes que engranan no pueden resbalar, así que la transmisión es exacta, y los dos engranes giran en sentidos opuestos.</p>
      <p>Cada diente del motriz empuja un diente del conducido, así que sus velocidades están en proporción inversa a sus dientes:</p>
      <div class="eq">${tex(String.raw`\text{VR} = \frac{\text{teeth on driven}}{\text{teeth on driver}} = \frac{${S.z2}}{${S.z1}} = ${f(S.VR, 0)}, \qquad n_\text{out} = \frac{${S.n1}}{${f(S.VR, 0)}} = ${r0(S.n2)}\ \text{rpm}`)}</div>
      <p>La salida gira ${f(S.VR, 0)} veces más lento y, sin considerar la fricción, con ${f(S.VR, 0)} veces el <b>par</b> (fuerza de giro): un engrane pequeño que mueve uno grande reduce la velocidad para ganar fuerza; uno grande que mueve uno pequeño la aumenta para ganar velocidad.</p>
      <p>El engrane de ${S.zi} dientes que está entre ellos es un <b>engrane loco</b>. Gira a ${r0(S.ni)} rpm pero se cancela en la razón (${S.zi}/${S.z1} × ${S.z2}/${S.zi} = ${S.z2}/${S.z1}). Se usa para que el engrane conducido gire en el <b>mismo</b> sentido que el motriz, o para salvar la distancia entre ejes.</p>`,
    cam: { target: [ST.gears + 1.2, 4.2, 0], az: 0, el: 6, dist: 52 }, lit: 'driven', look: {}, scene: 'gears',
    fig: "Un engranaje motriz, uno intermedio y uno conducido",
  },
  {
    kicker: "B3.3 · IB Design Technology HL", title: "Trenes de engranajes compuestos", sub: "grandes relaciones en un espacio pequeño",
    body: `
      <p class="lede">Un par de engranes rectos rara vez da más de 6:1 sin que el engrane conducido se vuelva enorme. Un <b>tren compuesto</b> pone dos engranes en un mismo eje para que las razones se multipliquen.</p>
      <p>En la figura, el piñón A del motor (${C.A} dientes) mueve a B (${C.B} dientes). Fijo al eje de B está C (${C.C} dientes), que mueve a D (${C.D} dientes). B y C giran juntos.</p>
      <div class="eq">${tex(String.raw`\text{VR} = \frac{B}{A}\times\frac{D}{C} = \frac{${C.B}}{${C.A}}\times\frac{${C.D}}{${C.C}} = ${f(C.VR1, 0)}\times${f(C.VR2, 0)} = ${f(C.VR, 0)}`)}</div>
      <div class="eq">${tex(String.raw`n_D = \frac{${C.n}\ \text{rpm}}{${f(C.VR, 0)}} = ${r0(C.nD)}\ \text{rpm}`)}</div>
      <p>El eje intermedio gira a ${C.n} ÷ ${f(C.VR1, 0)} = ${r0(C.nB)} rpm. Un solo par necesitaría un engrane de ${C.A * C.VR} dientes para la misma razón. Cada par que engrana invierte el sentido, así que después de dos pares D gira en el mismo sentido que el motor. Los relojes, las batidoras, los destornilladores eléctricos y las cajas de velocidades son trenes compuestos.</p>`,
    cam: { target: [ST.compound + 1.5, 4.6, 0], az: 20, el: 10, dist: 54 }, lit: 'gBC', look: {}, scene: 'compound',
    fig: "Un tren compuesto de dos etapas",
  },
  {
    kicker: "A3.3 · IB Design Technology HL", title: "Tornillos sin fin, cremalleras y engranajes cónicos", sub: "engranes que cambian el eje o el movimiento",
    body: `
      ${tbl(['gear', "qué hace", "usado en"], [
        ["<b>tornillo sin fin y rueda</b>", "un tornillo sin fin, parecido a un tornillo, mueve una rueda en un eje a 90°; una reducción enorme en una sola etapa; normalmente no se puede mover en sentido inverso (autobloqueante)", "clavijas de afinación de guitarra, portones, polipastos"],
        ["<b>cremallera y piñón</b>", "un piñón que gira contra una barra dentada: rotatorio ↔ lineal", "la dirección de un auto, un taladro de columna, portones corredizos"],
        ["<b>engranes cónicos</b>", "engranes en forma de cono en ejes que forman un ángulo, normalmente de 90°", "taladros manuales, el diferencial de un auto"],
      ])}
      <p>Un <b>tornillo sin fin</b> de una entrada avanza la rueda un diente por vuelta, así que con una rueda de ${W.z} dientes</p>
      <div class="eq">${tex(String.raw`\text{VR} = \frac{\text{teeth on wheel}}{\text{starts on worm}} = \frac{${W.z}}{${W.starts}} = ${W.VR}, \qquad ${W.n}\ \text{rpm} \to ${r0(W.nout)}\ \text{rpm}`)}</div>
      <p>El precio es la eficiencia: el tornillo sin fin resbala sobre los dientes de la rueda, y gran parte de la entrada se pierde como calor.</p>
      <p>Una <b>cremallera y piñón</b> mueve la cremallera una circunferencia del círculo primitivo del piñón por vuelta. Un piñón de ${Rk.z} dientes con módulo de ${Rk.m} mm tiene un diámetro primitivo de ${Rk.z} × ${Rk.m} = ${Rk.d} mm:</p>
      <div class="eq">${tex(String.raw`\text{travel per turn} = \pi d = \pi\times${Rk.d} = ${f(Rk.travel, 1)}\ \text{mm}`)}</div>`,
    cam: { target: [ST.special - 1, 3.8, 0], az: 14, el: 10, dist: 60 }, lit: 'worm', look: {}, scene: 'special',
    fig: "Un tornillo sin fin con rueda, una cremallera con piñón, un par cónico",
  },
  {
    kicker: "A3.3 · IB Design Technology HL", title: "Poleas, bandas y cadenas", sub: "transmisiones entre ejes distantes",
    body: `
      <p class="lede">Una <b>banda</b> une dos poleas en ejes separados cierta distancia. Los dos bordes se mueven a la velocidad de la banda, así que sus velocidades de giro están en proporción inversa a sus diámetros.</p>
      <div class="eq">${tex(String.raw`\text{VR} = \frac{\text{driven diameter}}{\text{driver diameter}} = \frac{${Bt.d2}}{${Bt.d1}} = ${f(Bt.VR, 0)}, \qquad n_\text{out} = \frac{${Bt.n1}}{${f(Bt.VR, 0)}} = ${r0(Bt.n2)}\ \text{rpm}`)}</div>
      <p>Las bandas son silenciosas, baratas, no necesitan lubricación y absorben los golpes; una banda plana o en V puede <b>resbalar</b> si se sobrecarga, lo que protege la máquina pero hace inexacta la razón. Una banda dentada (de sincronización) no puede resbalar, así que se usa donde los ejes deben mantenerse sincronizados, como en una impresora 3D.</p>
      <p>Una <b>cadena con catarinas</b> funciona igual con dientes, así que tampoco puede resbalar. En una bicicleta, un plato de ${Bk.ring} dientes que mueve una catarina de ${Bk.sprocket} dientes hace girar la rueda trasera ${f(Bk.turns, 0)} veces por cada vuelta de los pedales; una rueda de ${Bk.wheel} m recorre entonces</p>
      <div class="eq">${tex(String.raw`${f(Bk.turns, 0)}\times\pi\times${Bk.wheel} = ${f(Bk.dist, 2)}\ \text{m per turn of the pedals}`)}</div>
      <p>Aquí la razón es de <i>aumento</i> de velocidad: se gana velocidad a costa de fuerza.</p>`,
    cam: { target: [ST.belt - 0.2, 3.6, 0], az: 0, el: 6, dist: 38 }, lit: 'belt', look: {}, scene: 'belt',
    fig: "Una transmisión por banda",
  },
  {
    kicker: "A3.3 · IB Design Technology HL", title: "Levas y seguidores", sub: "movimiento rotatorio convertido en una subida y bajada sincronizadas",
    body: `
      <p class="lede">Una <b>leva</b> es un disco con forma en un eje giratorio. Un <b>seguidor</b> apoyado en su borde sube y baja al girar, convirtiendo el movimiento rotatorio en movimiento alternativo con cualquier sincronía que dibuje quien diseña.</p>
      ${tbl(['cam', "movimiento del seguidor"], [["<b>excéntrica</b> (un círculo descentrado)", "una subida y bajada suave y continua"], ["<b>de pera</b>", "una <b>detención</b> larga (sin movimiento), luego una subida y una bajada"], ["<b>de caracol (de caída)</b>", "una subida lenta, luego una caída repentina; solo puede girar en un sentido"], ["<b>de corazón</b>", "una subida y una bajada constantes, a velocidad uniforme"]])}
      <p>La leva de pera de la figura tiene un círculo base de ${M.CAM.R0} mm y una nariz que levanta ${M.CAM.lift} mm un seguidor de <b>punta de cuchilla</b>. Su <b>gráfica de desplazamiento</b> muestra la elevación del seguidor contra el ángulo de la leva: una detención de 180°, una subida en 90° y una bajada en 90°. Una vuelta de la leva es un ciclo.</p>
      <p>Los seguidores pueden ser de <b>punta de cuchilla</b> (precisos pero se desgastan rápido), de <b>rodillo</b> (poca fricción, para levas rápidas) o <b>planos</b>. Se mantienen sobre la leva por gravedad o con un resorte. Las levas sincronizan las válvulas de un motor de auto y mueven muchos autómatas y juguetes.</p>`,
    cam: { target: [ST.cam + 1.5, 4.2, 0], az: 0, el: 6, dist: 54 }, lit: 'cam', look: {}, scene: 'cam',
    fig: "Una leva en forma de pera y su gráfica de desplazamiento",
  },
  {
    kicker: "A3.3 · IB Design Technology HL", title: "Eficiencia", sub: "trabajo de salida entre trabajo de entrada",
    body: `
      <p class="lede">La fricción, la flexión y el deslizamiento desperdician parte del trabajo que se aplica a todo mecanismo, sobre todo como calor. La <b>eficiencia</b> es la fracción que sale como trabajo útil:</p>
      <div class="eq">${tex(String.raw`\eta = \frac{\text{useful work out}}{\text{work in}} = \frac{\text{MA}}{\text{VR}}`)}</div>
      <p>El polipasto de la figura tiene ${Tk.n} tramos de cuerda que sostienen el bloque móvil, así que RV = ${Tk.VR}. Levanta ${Tk.load} N con un esfuerzo de ${Tk.effort} N:</p>
      <div class="eq">${tex(String.raw`\text{MA} = \frac{${Tk.load}}{${Tk.effort}} = ${f(Tk.MA, 1)}, \qquad \eta = \frac{${f(Tk.MA, 1)}}{${Tk.VR}} = ${r0(Tk.eff * 100)}\%`)}</div>
      <p>Levantar la carga ${Tk.h} m significa jalar ${f(Tk.n * Tk.h, 1)} m de cuerda: trabajo de entrada ${Tk.effort} × ${f(Tk.n * Tk.h, 1)} = ${r0(Tk.win)} J, trabajo útil de salida ${Tk.load} × ${Tk.h} = ${r0(Tk.wout)} J. Los otros ${r0(Tk.win - Tk.wout)} J calientan los cojinetes de las poleas y la cuerda.</p>
      <p>Lo mismo vale para la potencia: una caja de engranes que recibe ${Gb.pin} W y entrega ${Gb.pout} W tiene una eficiencia de ${r0(Gb.eff * 100)}%. La lubricación, los cojinetes de bolas y menos etapas aumentan la eficiencia.</p>`,
    cam: { target: [ST.eff - 0.5, 5, 0], az: 0, el: 6, dist: 52 }, lit: 'work', look: {}, scene: 'eff',
    fig: "Un polipasto y su trabajo",
  },
  {
    kicker: "B3.3 · IB Design Technology HL", title: "Elegir un mecanismo", sub: "la caja de engranajes de un auto de juguete",
    body: `
      <p class="lede">Elegir un mecanismo parte del movimiento que necesita el producto y del movimiento disponible: el tipo de movimiento, la velocidad y la fuerza, la dirección, el espacio, el costo, el ruido y la eficiencia.</p>
      <p>El motor pequeño de un carrito de juguete gira a ${Cr.motor} rpm; sus ruedas deben girar a unas ${Cr.wheel} rpm. Necesita</p>
      <div class="eq">${tex(String.raw`\text{VR} = \frac{${Cr.motor}}{${Cr.wheel}} = ${f(Cr.VR, 0)}`)}</div>
      ${tbl(['option', 'for', 'against'], [
        [`<b>tornillo sin fin y rueda</b>, ${f(Cr.VR, 0)} dientes`, "una etapa, compacto, gira la transmisión 90° hacia el eje", `baja eficiencia (alrededor de ${r0(Cr.worm * 100)}%, típica), gasta las pilas`],
        [`<b>engranes rectos compuestos</b>, ${Cr.p}→${Cr.g1} y ${Cr.p}→${Cr.g2}`, `${Cr.VR1} × ${Cr.VR2} = ${f(Cr.VR1 * Cr.VR2, 0)}; eficiencia de alrededor de ${r0(Cr.eff2 * 100)}% (${r0(Cr.spur * 100)}% por etapa, típica)`, "más piezas; requiere ejes paralelos"],
        ["<b>banda</b>", "silenciosa, barata, protege el motor al resbalar", `una polea de ${f(Cr.VR, 0)}:1 sería demasiado grande`],
      ])}
      <p>El tren compuesto gana en un juguete de pilas: dos etapas moldeadas baratas dan la razón y desperdician poca energía. En cambio, un tornillo sin fin serviría para una transmisión lenta y autobloqueante, como la de un portón de garaje o un gato de elevación, donde importa más evitar que la carga se regrese que la eficiencia.</p>`,
    cam: { target: [ST.choose + 1.4, 4.4, 0], az: 14, el: 8, dist: 48 }, lit: 'stage2', look: {}, scene: 'choose',
    fig: "Una caja de engranajes de dos etapas que mueve una rueda",
  },
];

const Lth = s => M.leverAt(M.U(s, 'lever'));
export const PLATES = {
  ...Object.fromEntries(M.MOTIONS.map(([n, d, e]) => [n, { text: `Movimiento ${cap(n)}: ${d}.`, facts: () => [['examples', e]] }])),
  fulcrum: { text: "El fulcro: el pivote.", facts: () => [] },
  crowbar: { text: "Una palanca de clase 1: el fulcro entre el esfuerzo y la carga.", facts: s => [['tilt', `${f(Lth(s) * 180 / Math.PI, 0)}°`], ["VM = RV", f(L.MA, 0)]] },
  lload: { text: "La carga, cerca del fulcro.", facts: () => [['load', `${L.load} N`], ['arm', `${L.b} m`]] },
  effort: { text: "El esfuerzo, lejos del fulcro: la sexta parte de la fuerza, seis veces la distancia.", facts: () => [['effort', `${f(L.effort, 0)} N`], ['arm', `${L.a} m`]] },
  classes: { text: "Clase 2 (carga en el medio) y clase 3 (esfuerzo en el medio).", facts: () => M.CLASSES.slice(1).map(([n, , e]) => [n, e]) },
  bellcrank: { text: "Una palanca acodada: una palanca en forma de L. Cambia el movimiento 90°.", facts: () => [['arms', `${Bl.a} mm, ${Bl.b} mm`], ['force', `× ${f(Bl.a / Bl.b, 1)}`], ['distance', `× ${f(Bl.b / Bl.a, 0)}`]] },
  bellin: { text: "El empuje de entrada.", facts: () => [['force', `${Bl.F} N`], ['travel', `${Bl.x} mm`]] },
  bellout: { text: "La elevación de salida.", facts: () => [['force', `${f(Bl.Fout, 0)} N`], ['travel', `${f(Bl.xout, 0)} mm`]] },
  parallel: { text: "Un paralelogramo articulado: los cuatro pivotes siempre forman un paralelogramo, así que la bandeja se mantiene nivelada.", facts: () => [] },
  driver: { text: "El engranaje motriz, en el eje del motor.", facts: () => [['teeth', `${S.z1}`], ['speed', `${S.n1} rpm`]] },
  idler: { text: "Un engrane loco: invierte el sentido del engrane conducido pero no cambia la razón.", facts: () => [['teeth', `${S.zi}`], ['speed', `${r0(S.ni)} rpm`]] },
  driven: { text: "El engrane conducido: el triple de dientes, una tercera parte de la velocidad.", facts: () => [['teeth', `${S.z2}`], ['speed', `${r0(S.n2)} rpm`], ['VR', f(S.VR, 0)]] },
  gframe: { text: "El bastidor que sostiene los ejes.", facts: () => [] },
  gA: { text: "Engranaje A, el piñón del motor.", facts: () => [['teeth', `${C.A}`], ['speed', `${C.n} rpm`]] },
  gBC: { text: "Los engranes B y C comparten un eje, así que giran juntos: las razones se multiplican.", facts: () => [['B', `${C.B} teeth`], ['C', `${C.C} teeth`], ['speed', `${r0(C.nB)} rpm`]] },
  gD: { text: "Engranaje D, la salida.", facts: () => [['teeth', `${C.D}`], ['speed', `${r0(C.nD)} rpm`], ['VR', f(C.VR, 0)]] },
  shafts: { text: "Los ejes y el motor.", facts: () => [] },
  worm: { text: "Un tornillo sin fin con rueda: un diente de la rueda por vuelta de un tornillo de una entrada.", facts: () => [['VR', `${W.VR}`], ['speed', `${W.n} → ${r0(W.nout)} rpm`]] },
  rack: { text: "Una cremallera y piñón: el movimiento rotatorio se vuelve lineal.", facts: () => [["diámetro primitivo", `${Rk.d} mm`], ["desplazamiento por vuelta", `${f(Rk.travel, 1)} mm`]] },
  bevel: { text: "Un par cónico: dos engranes en forma de cono cambian la transmisión 90°.", facts: () => [['teeth', `${M.BEVEL.z} and ${M.BEVEL.z}`], ['VR', '1']] },
  pdriver: { text: "La polea motriz pequeña en el motor.", facts: () => [['diameter', `${Bt.d1} mm`], ['speed', `${Bt.n1} rpm`]] },
  pdriven: { text: "La polea conducida grande.", facts: () => [['diameter', `${Bt.d2} mm`], ['speed', `${r0(Bt.n2)} rpm`]] },
  belt: { text: "La banda: una sola velocidad en todo el recorrido, así que los dos bordes se mueven igual de rápido.", facts: () => [['VR', f(Bt.VR, 0)]] },
  cam: { text: "Una leva de pera: una detención, luego una subida y una bajada.", facts: s => [['angle', `${r0(360 * M.U(s, 'cam'))}°`]] },
  follower: { text: "Un seguidor de punta de cuchilla, guiado para moverse recto hacia arriba y hacia abajo.", facts: s => [['lift', `${f(M.camTop(2 * Math.PI * M.U(s, 'cam')), 1)} mm`]] },
  liftgraph: { text: "La gráfica de desplazamiento: la elevación del seguidor contra el ángulo de la leva.", facts: () => [['dwell', '180°'], ['rise', '90°'], ['fall', '90°']] },
  upper: { text: "El bloque fijo: dos poleas colgadas de la viga.", facts: () => [] },
  lower: { text: "El bloque móvil y su carga, sostenidos por cuatro tramos de cuerda.", facts: s => [['lifted', `${f(Tk.h * M.hoistAt(M.U(s, 'eff')), 2)} m`]] },
  rope: { text: "Cuatro tramos comparten la carga, así que el extremo libre se mueve cuatro veces más que la carga: RV = 4.", facts: () => [['VR', `${Tk.VR}`]] },
  teffort: { text: "El esfuerzo en el extremo libre de la cuerda.", facts: () => [['effort', `${Tk.effort} N`], ['MA', f(Tk.MA, 1)]] },
  work: { text: "Trabajo de entrada (esfuerzo × distancia jalada) frente al trabajo útil de salida (carga × altura).", facts: s => { const w = M.hoistAt(M.U(s, 'eff')); return [['in', `${r0(Tk.win * w)} J`], ['out', `${r0(Tk.wout * w)} J`], ['efficiency', `${r0(Tk.eff * 100)}%`]]; } },
  motor: { text: "Un motor pequeño de CD con un piñón de 10 dientes.", facts: () => [['speed', `${Cr.motor} rpm`]] },
  stage1: { text: "La primera etapa, y el piñón en el mismo eje.", facts: () => [['VR', `${Cr.VR1}`], ['speed', `${r0(Cr.motor / Cr.VR1)} rpm`]] },
  stage2: { text: "La segunda etapa hace girar el eje y las ruedas.", facts: () => [['VR', `${Cr.VR2}`], ['overall', f(Cr.VR, 0)], ['speed', `${Cr.wheel} rpm`]] },
};
