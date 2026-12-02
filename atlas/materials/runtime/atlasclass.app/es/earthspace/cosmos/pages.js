// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const pct = x => `${Math.round(100 * x)}%`;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "El Big Bang", sub: "la evidencia de que el universo comenzó caliente, denso y en expansión",
    body: `
      <p class="lede">Hace unos ${M.AGE} mil millones de años el universo era extremadamente caliente y denso, y desde entonces se ha ido expandiendo y enfriando. Esa es la <b>teoría del Big Bang</b>, y se apoya en tres líneas principales de evidencia.</p>
      <p>Primero, la luz de las galaxias lejanas está estirada hacia el rojo, y cuanto más lejos está la galaxia, más estirada: las galaxias se alejan unas de otras y el espacio se está expandiendo. Segundo, todo el cielo brilla tenuemente en microondas, los restos enfriados del calor del universo primitivo. Tercero, las estrellas y el gas más antiguos son casi todos hidrógeno y helio, justo en la proporción que habría producido el universo primitivo caliente.</p>
      <p>La figura muestra la primera: una lámina de galaxias que se separan. Elige cualquiera como origen (en rojo) y todas las demás galaxias se alejan de ella, más rápido cuanto más lejos están.</p>`,
    cam: { target: [ST.expand, 0, 0], az: 0, el: 52, dist: 30 }, lit: 'home', look: {}, scene: 'expand',
    fig: "Un universo en expansión",
  },
  {
    kicker: '2.1', title: "La luz de las galaxias lejanas", sub: "espectros, y cuánto se desplazan sus líneas",
    body: `
      <p class="lede">Si separas la luz de una estrella en un espectro, lo cruzan líneas oscuras donde los átomos absorben ciertas longitudes de onda. Cada elemento tiene su propio patrón, como un código de barras, así que las líneas muestran de qué está hecha una estrella o una galaxia.</p>
      <p><b>La figura.</b> La franja de arriba es hidrógeno en un laboratorio, con sus líneas en sus longitudes de onda en reposo: Hα en ${M.LINES[0][1]} nm, Hβ en ${M.LINES[1][1]} nm y así sucesivamente. La franja de abajo es una galaxia. Su patrón es el mismo, así que es el mismo hidrógeno, pero todas las líneas están en una longitud de onda mayor. La luz se ha estirado hacia el extremo rojo: un <b>corrimiento al rojo</b>.</p>
      <p>El corrimiento se mide con</p>
      <div class="eq">${tex(String.raw`z = \frac{\lambda_{\text{seen}} - \lambda_{\text{rest}}}{\lambda_{\text{rest}}}`)}</div>
      <p>y todas las líneas de una misma galaxia tienen la misma <i>z</i>. Para galaxias que no están demasiado lejos, la rapidez con la que la galaxia se aleja de nosotros es aproximadamente ${tex.inline(String.raw`v \approx cz`)}.</p>
      <p><b>Ejemplo</b> (una galaxia hipotética). Hα, que en el laboratorio está en ${M.EX.rest} nm, se observa en ${M.EX.seen} nm:</p>
      <div class="eq">${tex(String.raw`z = \frac{${M.EX.seen} - ${M.EX.rest}}{${M.EX.rest}} = ${M.EX_Z.toFixed(4)}`)}</div>
      <div class="eq">${tex(String.raw`v \approx ${M.EX_Z.toFixed(4)} \times ${k(M.C_KMS)}\ \text{km/s} \approx ${k(M.EX_V)}\ \text{km/s}`)}</div>
      <p>Unas pocas galaxias cercanas, como Andrómeda, tienen corrimiento al azul: se acercan a nosotros. Pero casi todas las galaxias más allá de nuestro grupo local tienen corrimiento al rojo.</p>`,
    cam: { target: [ST.spectra - 1.6, 0, 0], az: 0, el: 4, dist: 34 }, lit: 'shift', look: {}, scene: 'spectra',
    fig: "Un espectro desplazado hacia el rojo",
  },
  {
    kicker: '2.2', title: "La ley de Hubble", sub: "cuanto más lejos está la galaxia, más rápido se aleja",
    body: `
      <p class="lede">En 1929, Edwin Hubble, apoyándose en los corrimientos al rojo medidos por Vesto Slipher y en las distancias obtenidas con el método de Henrietta Leavitt para estrellas variables, graficó las rapideces de las galaxias contra sus distancias. Quedaron sobre una recta que pasa por el origen.</p>
      <div class="eq">${tex(String.raw`v = H_0\, d`)}</div>
      <p>La pendiente <i>H</i><sub>0</sub> es la <b>constante de Hubble</b>. Las distancias a las galaxias se miden en megaparsecs (1 Mpc ≈ ${(M.MPC_LY / 1e6).toFixed(2)} millones de años luz), y las mediciones actuales dan una <i>H</i><sub>0</sub> de entre ${M.H0_LO} y ${M.H0_HI} km/s por Mpc; este capítulo usa ${M.H0}. (El valor del propio Hubble era cercano a ${M.H_1929}: sus distancias eran demasiado pequeñas.)</p>
      <p><b>Ejemplo.</b> La galaxia de la página 2.1, que se aleja a unos ${k(M.EX_V)} km/s, está a unos ${k(M.EX_V)} ÷ ${M.H0} ≈ ${k(M.EX_D)} Mpc, aproximadamente ${k(M.EX_D * M.MPC_LY / 1e6)} millones de años luz.</p>
      <p><b>Al revés en el tiempo.</b> Si cada galaxia se ha movido siempre con su rapidez actual, el tiempo desde que estaban juntas es la distancia entre la rapidez, <i>d</i>/<i>v</i> = 1/<i>H</i><sub>0</sub>, igual para todas:</p>
      <div class="eq">${tex(String.raw`\frac{1}{H_0} = \frac{${(M.MPC_KM / 1e19).toFixed(3)} \times 10^{19}\ \text{km}}{${M.H0}\ \text{km/s}} \approx ${F(M.AGE_H)}\ \text{Gyr}`)}</div>
      <p>La expansión no ha sido constante (la gravedad la frenó, y la energía oscura la ha acelerado durante los últimos miles de millones de años), pero el cálculo cuidadoso da un resultado cercano: unos ${M.AGE} mil millones de años.</p>`,
    cam: { target: [ST.hubble, 0, 0], az: 0, el: 4, dist: 33 }, lit: 'fit', look: {}, scene: 'hubble',
    fig: "La ley de Hubble",
  },
  {
    kicker: '2.3', title: "Un universo en expansión", sub: "sin centro y sin borde: el espacio mismo se estira",
    body: `
      <p class="lede">La ley de Hubble no significa que estemos en el centro. Es exactamente lo que se vería desde <i>cualquier</i> galaxia si el espacio mismo se expande de manera uniforme.</p>
      <p><b>La figura.</b> Una cuadrícula de galaxias sobre una lámina que se estira hasta que cada distancia se duplica. Una galaxia que estaba a un paso del origen termina a dos pasos: se movió un paso. Una galaxia a dos pasos termina a cuatro: se movió dos pasos en el mismo tiempo, así que fue el doble de rápido. La rapidez es proporcional a la distancia, que es la ley de Hubble. Si tomas cualquier otra galaxia como origen, las flechas se ven igual.</p>
      <p>Piensa en las pasas de una masa de pan que crece, o en los puntos de un globo que se infla: ninguna pasa es el centro, y cada una ve alejarse a todas las demás.</p>
      <p>El corrimiento al rojo viene de este estiramiento. La luz que viaja por un espacio en expansión se estira junto con él, así que cuanto más ha viajado, más ha crecido su longitud de onda. Las galaxias mismas, y las estrellas y planetas que contienen, se mantienen unidas por la gravedad y no se expanden.</p>
      <p><b>El Big Bang</b> no fue una explosión en un punto del espacio. Fue el estado caliente y denso de todo el espacio, en todas partes a la vez, hace unos ${M.AGE} mil millones de años.</p>`,
    cam: { target: [ST.expand, 0, 0], az: 0, el: 52, dist: 30 }, lit: 'gals', look: {}, scene: 'expand',
    fig: "Cada galaxia alejándose de todas las demás",
  },
  {
    kicker: '2.4', title: "El fondo cósmico de microondas", sub: "el resplandor residual del universo primitivo caliente",
    body: `
      <p class="lede">En 1965, Arno Penzias y Robert Wilson detectaron un tenue zumbido de microondas que llegaba por igual desde todas las direcciones del cielo. Era el calor residual del Big Bang, predicho años antes: el <b>fondo cósmico de microondas</b> (CMB).</p>
      <p><b>De dónde viene.</b> Durante sus primeros ${k(M.REC_YR)} años más o menos, el universo fue una niebla luminosa de partículas cargadas que dispersaban la luz. Cuando se enfrió hasta unos ${k(M.T_REC)} K, los electrones y los núcleos se unieron en átomos, la niebla se despejó y la luz quedó libre. Desde entonces el universo se ha expandido cerca de ${k(Math.round(M.STRETCH / 100) * 100)} veces, y esa luz se ha estirado con él:</p>
      <div class="eq">${tex(String.raw`T_{\text{today}} = \frac{${k(M.T_REC)}\ \text{K}}{${k(Math.round(M.STRETCH / 100) * 100)}} \approx ${M.T_CMB}\ \text{K}`)}</div>
      <p><b>La figura</b> muestra el espectro de un cuerpo incandescente a cada temperatura (un <b>cuerpo negro</b>). Conforme el universo se enfría, la curva se desplaza hacia longitudes de onda más largas, según la ley de Wien ${tex.inline(String.raw`\lambda_{\text{peak}} = b/T`)}, del infrarrojo cercano a ${k(M.T_REC)} K a las microondas de hoy, con un máximo cerca de ${M.peakMM(M.T_CMB).toFixed(2)} mm. En 1990, el satélite COBE midió el espectro del CMB y encontró que coincide casi perfectamente con el de un cuerpo negro a ${M.T_CMB} K.</p>
      <p>El CMB es igual en todas las direcciones con una precisión de cerca de 1 parte en ${k(M.RIPPLE)}. Esas diminutas ondulaciones son las semillas de las galaxias y los cúmulos que la gravedad formó después.</p>`,
    cam: { target: [ST.cmb, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'today', look: {}, scene: 'cmb',
    fig: "La radiación de fondo enfriándose",
  },
  {
    kicker: '2.5', title: "Los primeros elementos", sub: "tres cuartas partes de hidrógeno, una cuarta parte de helio",
    body: `
      <p class="lede">En los primeros minutos el universo estaba lo bastante caliente para que protones y neutrones se fusionaran, pero se enfriaba tan rápido que la fusión se detuvo después de unos ${M.BBN.end} minutos. Casi nada más pesado que el helio tuvo tiempo de formarse.</p>
      <p>Hacia los ${M.BBN.minutes} minutos, cuando los núcleos ya podían sobrevivir, había cerca de un neutrón por cada siete protones. Casi todos los neutrones quedaron entonces atrapados en helio-4 (2 protones y 2 neutrones). <b>La figura</b> toma ${M.NP.n} neutrones y ${M.NP.p} protones: los ${M.NP.n} neutrones se unen a ${M.NP.n} protones en un núcleo de helio, y ${M.NP.p - M.NP.n} protones quedan como hidrógeno. En masa,</p>
      <div class="eq">${tex(String.raw`\text{helium} = \frac{4}{${M.NP.n + M.NP.p}} = ${pct(M.HE_MASS).replace('%', '\\%')}, \qquad \text{hydrogen} = ${pct(1 - M.HE_MASS).replace('%', '\\%')}`)}</div>
      <p>Contado por átomos y no por masa, es cerca de 1 helio por cada ${Math.round(1 / M.HE_NUM)} de hidrógeno, porque un núcleo de helio pesa cuatro veces más.</p>
      <p><b>La evidencia.</b> Las nubes de gas y las estrellas más antiguas, que se formaron antes de que muchas estrellas hubieran añadido sus propios elementos, son cerca de ${pct(1 - M.OBS_HE)} hidrógeno y ${pct(M.OBS_HE)} helio en masa, con una traza de litio, tal como predice la teoría del Big Bang. Todo lo más pesado se formó después, en las estrellas (capítulo 1).</p>
      <p>En conjunto, los corrimientos al rojo de las galaxias, el fondo cósmico de microondas y las cantidades de los elementos más ligeros apuntan a la misma historia: un universo que comenzó caliente y denso hace unos ${M.AGE} mil millones de años y desde entonces se ha ido expandiendo y enfriando.</p>`,
    cam: { target: [ST.abund + 0.2, 0, 0], az: 0, el: 6, dist: 36 }, lit: 'helium', look: {}, scene: 'abund',
    fig: "Los primeros minutos",
  },
];

export const PLATES = {
  // 2.1
  lab: { text: "Las líneas visibles del hidrógeno medidas en un laboratorio, donde el gas no se mueve: sus longitudes de onda en reposo.", facts: () => M.LINES.map(([n, l]) => [n, `${l} nm`]) },
  galaxy: { text: "Las mismas líneas en la luz de una galaxia lejana, todas desplazadas hacia longitudes de onda mayores, más rojas.", facts: s => [["Hα observada en", `${F(M.shifted(M.LINES[0][1], M.zAt(s.c)))} nm`]] },
  shift: { text: "El corrimiento al rojo z: el cambio de longitud de onda de cada línea dividido entre su longitud de onda en reposo. Todas las líneas de una galaxia dan la misma z.", facts: s => { const z = M.zAt(s.c); return [['z', z.toFixed(3)], ["rapidez de alejamiento ≈ cz", `${k(z * M.C_KMS)} km/s`]]; } },
  far: { text: "Una galaxia que se aleja de nosotros: su luz nos llega estirada a longitudes de onda mayores.", facts: () => [] },
  // 2.2
  data: { text: "Cada punto es una galaxia: su distancia (por el brillo de estrellas o supernovas de potencia conocida) y su rapidez (por su corrimiento al rojo). Datos hipotéticos.", facts: () => [['galaxies', `${M.SURVEY.length}`]] },
  fit: { text: "La mejor recta que pasa por el origen. Su pendiente es la constante de Hubble.", facts: () => [['H₀', `${M.H0} km/s por Mpc`], ['1/H₀', `${F(M.AGE_H)} mil millones de años`]] },
  probe: { text: "Una galaxia sobre la recta: su rapidez es H₀ por su distancia.", facts: s => { const d = M.hubD(s.c); return [['distance', `${k(d)} Mpc`], ['speed', `${k(M.H0 * d)} km/s`]]; } },
  // 2.3
  space: { text: "Un corte bidimensional del espacio, que se estira de manera uniforme en todas partes.", facts: s => [["distancias ×", F(M.scale(s.c), 2)]] },
  gals: { text: "Galaxias que se separan conforme el espacio se estira. Cada flecha es proporcional a la distancia de la galaxia al origen.", facts: () => [] },
  home: { text: "Origen: cualquier galaxia. Desde cada una, todas las demás se alejan, más rápido cuanto más lejos están.", facts: () => [] },
  // 2.4
  spectrum: { text: "El espectro de un cuerpo negro a la temperatura que tenía entonces el universo. Más caliente significa un máximo en longitudes de onda más cortas.", facts: s => { const T = M.tempAt(s.c); return [['temperature', `${T >= 10 ? k(T) : T.toFixed(2)} K`], ['peak', `${M.peakMM(T) < 0.01 ? `${F(M.peakMM(T) * 1000, 2)} μm` : `${F(M.peakMM(T), 2)} mm`}`]]; } },
  today: { text: "El fondo cósmico de microondas medido hoy: un cuerpo negro casi perfecto.", facts: () => [['temperature', `${M.T_CMB} K`], ['peak', `${M.peakMM(M.T_CMB).toFixed(2)} mm`]] },
  // 2.5
  particles: { text: "Protones y neutrones libres en los primeros minutos. Un neutrón libre se desintegra en unos 15 minutos, así que los que sobraron quedaron atrapados rápidamente en el helio.", facts: () => [["neutrones : protones", `${M.NP.n} : ${M.NP.p}`]] },
  helium: { text: "Un núcleo de helio-4: dos protones y dos neutrones, unidos con la fuerza suficiente para sobrevivir.", facts: () => [["proporción en masa", pct(M.HE_MASS)]] },
  share: { text: "La mezcla resultante en masa, que coincide con lo que se observa en el gas y las estrellas más antiguos.", facts: () => [['hydrogen', pct(1 - M.HE_MASS)], ['helium', pct(M.HE_MASS)]] },
};
