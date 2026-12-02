// Chapter 4, page by page: machines and surges in water systems (hydropower, turbines, pumps, cavitation at the
// inlet, water hammer). Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample } from '../flow.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const PL = M.PLANT, PE = M.PELTON, OP = M.OP, NP = M.NPSH, HM = M.HAMMER;

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Bombas, turbinas y transitorios", sub: "máquinas que intercambian carga",
    body: `
      <p class="lede">Los sistemas de agua funcionan con <b>carga</b>: energía por unidad de peso, medida en metros de columna de agua. Una turbina saca carga del flujo y la convierte en trabajo en el eje; una bomba la agrega. Ambas obedecen la ecuación de la energía de Fluidos, con un término más para la máquina.</p>
      <p>La figura es una central hidroeléctrica: un embalse ${PL.H} m por encima del agua de descarga y una tubería de presión que lleva ${f(PL.Q, 0)} m³/s hasta una turbina y su generador.</p>
      <p>Este capítulo dimensiona esa central, elige la turbina adecuada para una carga, encuentra dónde trabajará una bomba en su sistema de tuberías, evita que su entrada hierva y muestra por qué cerrar una válvula de golpe puede reventar un tubo.</p>`,
    cam: cam('dam', 22, { az: -10, el: 6 }), lit: 'plant', look: {}, scene: 'dam',
    fig: "Un embalse, una tubería de presión y una turbina",
  },
  {
    kicker: '4.1', title: "Hidroeléctrica", sub: "P = ηρgQH",
    body: `
      <p class="lede">Cada segundo una masa ρ<i>Q</i> de agua cae a través de la carga <i>H</i> y cede ρ<i>gQH</i> de energía potencial. La turbina y el generador convierten una fracción η de ella en electricidad:</p>
      <div class="eq">${tex(String.raw`P = \eta\,\rho g Q H`)}</div>
      <p>Con <i>H</i> = ${PL.H} m, <i>Q</i> = ${f(PL.Q, 0)} m³/s y η = ${PL.eta}: el agua ofrece ${f(PL.Pin / 1e6, 2)} MW y la central entrega ${f(PL.P / 1e6, 2)} MW. Funcionando todo el año, eso son unos ${f(PL.year / 1000, 1)} GWh.</p>
      <p>La carga y el gasto se compensan: la misma potencia sale de ${f(PL.Q / 2, 0)} m³/s a través de ${PL.H * 2} m, o de ${PL.Q * 10} m³/s a través de ${PL.H / 10} m. Las turbinas modernas grandes alcanzan eficiencias de más del 90%.</p>
      <p>En rigor, <i>H</i> es la <b>carga neta</b>: la caída bruta menos las pérdidas por fricción en la tubería de presión (Darcy–Weisbach, de Fluidos), que un diseñador mantiene en unos cuantos por ciento.</p>`,
    cam: cam('dam', 20, { az: -6, el: 4, dx: 0.6 }), lit: 'head', look: {}, scene: 'dam',
    fig: "La carga con la que trabaja la turbina",
  },
  {
    kicker: '4.2', title: "Turbinas y carga", sub: "Pelton, Francis, Kaplan",
    body: `
      <p class="lede">Las cargas altas producen chorros rápidos y poco gasto; las cargas bajas, flujos lentos y enormes. Cada caso pide un rodete distinto:</p>
      <table class="data"><tr><th></th><th>sirve para</th><th>cómo</th></tr>
        ${M.TURBINES.map(([n, w, h]) => `<tr><td>${n}</td><td>${w}</td><td>${h}</td></tr>`).join('')}</table>
      <p>Una <b>rueda Pelton</b> convierte la carga en un chorro libre. Bajo ${PE.H} m el chorro sale a ${tex.inline(String.raw`v = \sqrt{2gH}`)} = ${f(PE.v, 1)} m/s. Cada cangilón devuelve el chorro casi sobre sí mismo; la fuerza sobre él es proporcional a <i>v</i> − <i>u</i>, y la potencia a <i>u</i>(<i>v</i> − <i>u</i>), que es máxima cuando los cangilones se mueven a la mitad de la rapidez del chorro:</p>
      <div class="eq">${tex(String.raw`u = \frac{v}{2} = ${f(PE.u, 1)}\text{ m/s}`)}</div>
      <p>Entonces el agua sale del cangilón casi sin rapidez: toda su energía se quedó ahí. Con un radio de ${PE.R} m eso son ${f(PE.rpm, 0)} rpm.</p>
      <div class="charts">${chart({ x0: 0, x1: 1, y0: 0, y1: 0.3, xlabel: "rapidez del cangilón u / rapidez del chorro v", ylabel: "potencia, u(v − u) / v²", label: "Potencia en los cangilones contra rapidez del cangilón: una parábola con su máximo en la mitad de la rapidez del chorro", h: 130,
        series: [{ pts: sample(r => r * (1 - r), 0, 1) }], marks: [[0.5, 0.25, "u = v/2", 6, -6]] })}</div>
      <p class="hintline">La rueda se muestra girando muy despacio.</p>`,
    cam: cam('pelton', 15, { az: -8, el: 6 }), lit: 'jet', look: {}, scene: 'pelton',
    fig: "Un chorro que mueve una rueda Pelton",
  },
  {
    kicker: '4.3', title: "Bomba y sistema", sub: "donde se cruzan las curvas",
    body: `
      <p class="lede">Una bomba centrífuga da menos carga mientras más gasto entrega: su <b>curva de la bomba</b> baja desde la carga a válvula cerrada. El sistema de tuberías necesita más carga mientras más gasto lleva: la elevación estática más las pérdidas por fricción y accesorios, que crecen como <i>Q</i>²:</p>
      <div class="eq">${tex(String.raw`H_\text{pump} = ${M.PUMP.H0} - ${M.PUMP.a}Q^2, \qquad H_\text{system} = ${M.SYS.z} + ${M.SYS.k}\,Q^2`)}</div>
      <p>La bomba trabaja donde ambas se cruzan, el <b>punto de operación</b>: <i>Q</i> = ${f(OP.Q, 3)} m³/s con <i>H</i> = ${f(OP.H, 1)} m. No hay otra posibilidad: con cualquier otro gasto la bomba daría más o menos carga de la que piden las tuberías, y el flujo cambiaría hasta que coincidieran.</p>
      <p>Cerrar parcialmente una válvula agrega pérdida, hace más empinada la curva del sistema y desliza el punto hacia arriba y a la izquierda: menos gasto, más carga. Así se estrangula el flujo, y por eso desperdicia energía.</p>
      <p class="hintline">La válvula se cierra un poco y se vuelve a abrir.</p>`,
    cam: cam('curves', 20, { az: -6, el: 4 }), lit: 'op', look: {}, scene: 'curves',
    fig: "Una curva de bomba, una curva del sistema y donde se cruzan",
  },
  {
    kicker: '4.4', title: "Cavitación en la entrada", sub: "carga neta positiva de succión",
    body: `
      <p class="lede">Una bomba que succiona agua desde abajo baja la presión en su propia entrada. Si cae hasta la presión de vapor, el agua hierve ahí y la bomba cavita: pierde carga y se come su impulsor (Capítulo 3). La carga disponible por encima de la presión de vapor en la entrada es la <b>NPSH</b>:</p>
      <div class="eq">${tex(String.raw`\mathrm{NPSH}_A = \frac{p_\text{atm} - p_v}{\rho g} - z_s - h_{L}`)}</div>
      <p>La atmósfera aporta ${f(NP.atm)} m de agua; la presión de vapor a 20 °C se lleva ${f(NP.vap, 3)} m. Con la bomba ${NP.lift} m por encima del cárcamo y ${NP.loss} m de pérdida en la succión, NPSH<sub>A</sub> = ${f(NP.avail)} m. El fabricante dice que esta bomba necesita NPSH<sub>R</sub> = ${f(NP.req, 1)} m, así que es segura, pero solo hasta una elevación de ${f(NP.maxLift)} m.</p>
      <p>Ninguna bomba de succión, por potente que sea, puede subir agua fría más de unos ${f(NP.atm - NP.vap, 0)} m: quien empuja es la atmósfera. En los pozos profundos la bomba se pone en el fondo.</p>`,
    cam: cam('npsh', 19, { az: -6, el: 4 }), lit: 'margin', look: {}, scene: 'npsh',
    fig: "Una elevación de succión y su balance de carga",
  },
  {
    kicker: '4.5', title: "Golpe de ariete", sub: "detener una columna de agua",
    body: `
      <p class="lede">Si se cierra al instante una válvula al final de un tubo largo, el agua contra ella se detiene en seco. La detención no puede llegar de inmediato al resto del tubo: viaja aguas arriba como una onda de presión a la rapidez del sonido en el tubo, <i>a</i>, y eleva la presión con el salto de <b>Joukowsky</b>:</p>
      <div class="eq">${tex(String.raw`\Delta p = \rho\, a\, \Delta V, \qquad \Delta H = \frac{a\,\Delta V}{g}`)}</div>
      <p>Para agua a ${HM.V} m/s en una tubería de acero donde <i>a</i> ≈ ${HM.a} m/s (menos que los ${HM.aWater} m/s del agua sola, porque la pared del tubo se estira), Δ<i>p</i> = ${f(HM.dp / 1e6, 2)} MPa, unas ${f(HM.atm, 0)} atmósferas, o ${f(HM.dH, 0)} m de carga.</p>
      <p>La onda llega al embalse después de <i>L</i>/<i>a</i> = ${f(HM.L / HM.a, 1)} s, se refleja como una caída y regresa: la presión oscila con periodo 4<i>L</i>/<i>a</i> = ${f(HM.period, 0)} s hasta que la fricción la amortigua. Cerrar más lento que 2<i>L</i>/<i>a</i> = ${f(HM.tc, 0)} s deja que la onda de alivio regrese antes de que la válvula esté cerrada, y el transitorio es menor; por eso las válvulas grandes se cierran despacio y por eso los sistemas tienen tanques de oscilación.</p>
      <p class="hintline">Se muestra ${HM.slow}× más lento, sin fricción.</p>`,
    cam: cam('hammer', 25, { az: -6, el: 4 }), lit: 'surge', look: {}, scene: 'hammer',
    fig: "Un transitorio de presión que recorre una tubería",
  },
];

export const PLATES = {
  plant: { text: `El agua cae del embalse por la tubería de presión hasta la turbina y luego sale al agua de descarga. El generador está en el eje de la turbina.`,
    facts: () => [['Q', `${f(PL.Q, 0)} m³/s`], ['H', `${PL.H} m`], ['η', PL.eta], ['P', `${f(PL.P / 1e6, 2)} MW`]] },
  head: { text: `La carga es la caída de una superficie libre a la otra. Cada metro vale ρg = ${f(PL.rho * M.G, 0)} J por metro cúbico de agua.`,
    facts: () => [['ρgQH', `${f(PL.Pin / 1e6, 2)} MW`], ["× η", `${f(PL.P / 1e6, 2)} MW`], ["un año a plena potencia", `${f(PL.year / 1000, 1)} GWh`]] },
  wheel: { text: `Los cangilones están divididos en dos por una cresta que parte el chorro y devuelve cada mitad hacia atrás.`,
    facts: () => [['buckets', PE.buckets], ["rapidez del cangilón u", `${f(PE.u, 1)} m/s`], ['radius', `${PE.R} m`], ['rpm', f(PE.rpm, 0)]] },
  jet: { text: `La boquilla convierte toda la carga en rapidez (sin contar su pequeña pérdida).`,
    facts: () => [['H', `${PE.H} m`], ["v = √(2gH)", `${f(PE.v, 2)} m/s`], ["½v² = gH", `${f(PE.v ** 2 / 2, 0)} J/kg`]] },
  pump: { text: `La curva de esta bomba: la carga que da con cada gasto.`,
    facts: () => [["carga a válvula cerrada", `${M.PUMP.H0} m`], ["a 0.05 m³/s", `${f(M.pumpH(0.05), 1)} m`], ["a 0.10 m³/s", `${f(M.pumpH(0.1), 1)} m`]] },
  system: { text: `La carga que necesitan las tuberías: la elevación hasta el tanque de arriba, más pérdidas que crecen como Q².`,
    facts: () => [["elevación estática", `${M.SYS.z} m`], ["k (válvula abierta)", M.SYS.k], ["a 0.10 m³/s", `${f(M.sysH(0.1), 1)} m`]] },
  op: { text: `Donde bomba y sistema coinciden. Estrangular lo desplaza por la curva de la bomba.`,
    facts: () => [['Q', `${f(OP.Q, 3)} m³/s`], ['H', `${f(OP.H, 1)} m`], ["con k = 3000", `${f(M.operating(3000).Q, 3)} m³/s a ${f(M.operating(3000).H, 1)} m`]] },
  suction: { text: `La bomba está sobre el cárcamo; la atmósfera empuja el agua por el tubo de succión hasta ella.`,
    facts: () => [["elevación (lección)", `${NP.lift} m`], ["pérdida en la succión", `${NP.loss} m`]] },
  margin: { text: `La barra azul es la NPSH disponible; la línea roja es lo que necesita la bomba. Sube la bomba y la barra se achica hasta que cavita.`,
    facts: () => [['(p_atm)/ρg', `${f(NP.atm, 3)} m`], ['p_v/ρg', `${f(NP.vap, 3)} m`], ["NPSH_A a 4 m", `${f(NP.avail, 2)} m`], ["mayor elevación segura", `${f(NP.maxLift, 2)} m`]] },
  main: { text: `Una tubería larga de acero de un embalse a una válvula. Antes de que la válvula se cierre, el agua fluye a ${HM.V} m/s.`,
    facts: () => [['L', `${HM.L} m`], ['a', `${HM.a} m/s`], ['V', `${HM.V} m/s`], ['L/a', `${f(HM.L / HM.a, 2)} s`]] },
  surge: { text: `La línea roja es el cambio de carga a lo largo del tubo. Detrás de cada frente el agua se detuvo (o se invirtió); el frente lleva la noticia a la rapidez a.`,
    facts: () => [["ΔH = aV/g", `${f(HM.dH, 1)} m`], ["Δp = ρaV", `${f(HM.dp / 1e6, 3)} MPa`], ["periodo 4L/a", `${f(HM.period, 1)} s`]] },
};
