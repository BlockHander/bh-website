// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { SC } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const r0 = x => f(x, 0);
const S = M.SCH, G = M.GRIF, K = M.KX, CH = M.CHARPY, FT = M.FAT;
const hp100 = M.hallPetch(M.HP_D[0]), hp10 = M.hallPetch(M.HP_D[1]);
const steelKnee = M.lifeAt(M.SN.steel.limit, 'steel');

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Endurecimiento y falla", sub: "deslizamiento, fractura, fatiga y termofluencia",
    body: `
      <p class="lede">Una grieta de un milímetro de largo puede derribar una placa diseñada para soportar muchas veces la carga que lleva. ¿Por qué?</p>
      <p>Las líneas de fuerza atraviesan una placa cargada como el agua por un canal. Una grieta es un hueco que no pueden cruzar, así que se amontonan alrededor de sus extremos (rojo), y el esfuerzo ahí sube muy por encima del esfuerzo que soporta la placa en general. La figura tira de una placa con una grieta afilada.</p>
      <p>Este capítulo tiene dos mitades. La primera trata de cómo se deforman plásticamente los metales, por deslizamiento, y de las formas en que los ingenieros dificultan ese deslizamiento: granos más pequeños, aleaciones, trabajo en frío y cómo el calor deshace el trabajo en frío. La segunda trata de cómo se rompen los materiales: la fractura y el esfuerzo en una grieta, la tenacidad a la fractura, los ensayos de impacto y la transición de dúctil a frágil, la fatiga bajo cargas repetidas y la termofluencia a alta temperatura.</p>`,
    cam: { target: [SC.crack, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'flow', look: {}, scene: 'crack',
    fig: "Líneas de fuerza alrededor de una grieta",
  },
  {
    kicker: '4.1', title: "Sistemas de deslizamiento", sub: "los planos y las direcciones por los que se mueven las dislocaciones",
    body: `
      <p class="lede">Un metal se deforma plásticamente por <b>deslizamiento</b>: planos enteros de átomos se desplazan unos sobre otros, una dislocación a la vez (capítulo 2). La figura tira de un monocristal y sus capas se deslizan a lo largo de un plano inclinado.</p>
      <p>El deslizamiento no ocurre en cualquier plano. Prefiere los planos más densamente empaquetados y, dentro de ellos, las direcciones más densamente empaquetadas, donde los átomos tienen que dar el paso más corto. Un plano junto con una dirección contenida en él es un <b>sistema de deslizamiento</b>.</p>
      <table class="data"><tr><th>estructura</th><th>ejemplos</th><th>plano</th><th>dirección</th><th>sistemas</th></tr>
        ${M.SLIP.map(([s, ex, p, d, n]) => `<tr><td>${s}</td><td>${ex}</td><td>${p}</td><td>${d}</td><td>${n}</td></tr>`).join('')}</table>
      <p>Los metales FCC y BCC tienen 12 o más sistemas de deslizamiento (los BCC también se deslizan en otros planos), así que un grano con casi cualquier orientación tiene uno listo para deslizarse: en general son dúctiles. Los metales HCP se deslizan con facilidad solo en el plano basal, con 3 sistemas, y tienden a ser más frágiles.</p>`,
    cam: { target: [SC.slip, 0, 0], az: 18, el: 10, dist: 30 }, lit: 'slipband', look: {}, scene: 'slip',
    fig: "Un monocristal que se desliza",
  },
  {
    kicker: '4.2', title: "Esfuerzo cortante resuelto", sub: "solo la parte de la carga que va a lo largo del sistema de deslizamiento empuja",
    body: `
      <p class="lede">Una dislocación se mueve bajo cortante, pero un ensayo de tracción tira en línea recta a lo largo de la barra. La parte de esa tracción que actúa como cortante sobre un sistema de deslizamiento es el <b>esfuerzo cortante resuelto</b>:</p>
      <div class="eq">${tex(String.raw`\tau_R = \sigma\cos\varphi\cos\lambda`)}</div>
      <p>φ es el ángulo entre la carga y la normal al plano de deslizamiento (rojo), y λ el ángulo entre la carga y la dirección de deslizamiento (azul). El producto cos φ cos λ es el <b>factor de Schmid</b>; su mayor valor posible es ${f(M.SCHMID_MAX, 1)}, cuando φ = λ = 45°. El deslizamiento comienza cuando τ<sub><i>R</i></sub> en algún sistema alcanza el <b>esfuerzo cortante resuelto crítico</b> τ<sub>crss</sub>, una propiedad del metal.</p>
      <p><b>Ejemplo.</b> Un cristal de hierro BCC se estira a lo largo de [010] con σ = ${S.sigma} MPa. El deslizamiento ocurre en el plano (110) en la dirección [1̄11], y τ<sub>crss</sub> = ${S.crss} MPa.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\cos\varphi &= \frac{(0,1,0)\cdot(1,1,0)}{1\cdot\sqrt2} = ${f(M.COS_PHI, 3)}\quad(\varphi = ${r0(M.PHI)}^\circ)\\ \cos\lambda &= \frac{(0,1,0)\cdot(-1,1,1)}{1\cdot\sqrt3} = ${f(M.COS_LAM, 3)}\quad(\lambda = ${f(M.LAM, 1)}^\circ)\\ \tau_R &= (${S.sigma})(${f(M.COS_PHI, 3)})(${f(M.COS_LAM, 3)}) = ${f(M.TAU_R, 1)}\ \text{MPa}\end{aligned}`)}</div>
      <p>Eso está por debajo de τ<sub>crss</sub>, así que esta carga no hace deslizar el cristal. El deslizamiento comienza cuando σ llega a τ<sub>crss</sub>/(cos φ cos λ) = ${f(M.SIGMA_Y, 1)} MPa, el esfuerzo de fluencia de este cristal.</p>`,
    cam: { target: [SC.slip + 0.6, 0.4, 0], az: 0, el: 6, dist: 27 }, lit: 'angles', look: { angles: 1 }, scene: 'slip',
    fig: "Los ángulos de Schmid φ y λ",
  },
  {
    kicker: '4.3', title: "Endurecimiento por tamaño de grano", sub: "los límites de grano detienen las dislocaciones",
    body: `
      <p class="lede">La regla del ingeniero para hacer más resistente un metal: dificultar el movimiento de las dislocaciones. La primera forma es con granos más pequeños.</p>
      <p>Una dislocación que llega a un límite de grano encuentra un cristal orientado de otra manera: su plano de deslizamiento no continúa al otro lado. Las dislocaciones se apilan en el límite, y cuanto más límite hay por volumen, mayor es el esfuerzo necesario para mantener el flujo plástico. Muchos metales siguen la <b>ecuación de Hall–Petch</b>:</p>
      <div class="eq">${tex(String.raw`\sigma_y = \sigma_0 + k_y\,d^{-1/2}`)}</div>
      <p><i>d</i> es el diámetro medio del grano, y σ<sub>0</sub>, <i>k<sub>y</sub></i> son constantes del metal. Para un latón hipotético con σ<sub>0</sub> = ${M.HP.s0} MPa y <i>k<sub>y</sub></i> = ${M.HP.ky} MPa·m<sup>½</sup>, afinar los granos de ${M.HP_D[0] * 1e6} µm a ${M.HP_D[1] * 1e6} µm eleva el esfuerzo de fluencia de ${r0(hp100)} a ${r0(hp10)} MPa (puntos azules).</p>
      <p>A diferencia de la mayoría de los otros métodos de endurecimiento, el afinamiento del grano a menudo mejora también la tenacidad. Se logra controlando la rapidez de la solidificación y mediante deformación plástica seguida de tratamiento térmico (4.5).</p>`,
    cam: { target: [SC.hp, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'hpline', look: {}, scene: 'hp',
    fig: "Esfuerzo de fluencia según el tamaño de grano",
  },
  {
    kicker: '4.4', title: "Endurecimiento por solución sólida y por deformación", sub: "aleaciones y trabajo en frío",
    body: `
      <p class="lede">Dos formas más de bloquear las dislocaciones: poner átomos extraños en su camino, o llenar el metal de tantas dislocaciones que se estorben entre sí.</p>
      <p><b>Endurecimiento por solución sólida.</b> Un átomo de soluto de otro tamaño deforma la red a su alrededor (capítulo 2). El campo de deformación propio de una dislocación se combina con el del soluto y baja la energía, así que los solutos se reúnen en las dislocaciones y las fijan. Los metales puros casi siempre son más blandos que sus aleaciones: agregar níquel al cobre aumenta tanto su esfuerzo de fluencia como su resistencia a la tracción.</p>
      <p>El <b>endurecimiento por deformación</b> (trabajo en frío) es el endurecimiento que mostró el ensayo de tracción: deformación plástica a una temperatura muy inferior al punto de fusión. La deformación multiplica las dislocaciones, desde unos 10<sup>${Math.log10(M.RHO.annealed)}</sup> mm de línea de dislocación por mm<sup>3</sup> en un metal recocido hasta unos 10<sup>${Math.log10(M.RHO.worked)}</sup> en uno muy trabajado, y se enredan (rojo, después de los rodillos). La cantidad de trabajo en frío se mide por el cambio de área:</p>
      <div class="eq">${tex(String.raw`\%\text{CW} = \frac{A_0 - A_d}{A_0}\times100`)}</div>
      <p><b>Ejemplo.</b> Una varilla de cobre de ${M.CW.d0} mm de diámetro se estira hasta ${M.CW.dd} mm. En secciones circulares las áreas son proporcionales al cuadrado del diámetro:</p>
      <div class="eq">${tex(String.raw`\%\text{CW} = \frac{${M.CW.d0}^2 - ${M.CW.dd}^2}{${M.CW.d0}^2}\times100 = ${f(M.CW_PCT, 1)}\%`)}</div>
      <p>El trabajo en frío da resistencia y dureza a costa de la ductilidad.</p>`,
    cam: { target: [SC.cold, 0, 0], az: 18, el: 16, dist: 34 }, lit: 'disloc', look: {}, scene: 'cold',
    fig: "El laminado en frío multiplica las dislocaciones",
  },
  {
    kicker: '4.5', title: "Recuperación, recristalización y crecimiento de grano", sub: "el calor deshace el trabajo en frío",
    body: `
      <p class="lede">Calienta un metal trabajado en frío y su energía de deformación almacenada se libera en tres etapas.</p>
      <p><b>Recuperación.</b> Los átomos se difunden con más facilidad, las dislocaciones se reacomodan en disposiciones de menor energía y parte del esfuerzo interno se relaja. Los granos se ven igual; la conductividad eléctrica y térmica se recupera.</p>
      <p><b>Recristalización.</b> Nuevos granos libres de deformación nacen dentro de los deformados (rojo en la figura) y crecen hasta reemplazarlos. La resistencia y la dureza bajan hacia los valores del metal recocido y la ductilidad regresa. La <b>temperatura de recristalización</b> es aquella en la que esto termina en cerca de una hora, normalmente de un tercio a la mitad de la temperatura de fusión en kelvin (cerca de 0.3 para metales puros, hasta 0.7 para algunas aleaciones):</p>
      <table class="data"><tr><th>metal</th><th><i>T<sub>R</sub></i> (°C)</th><th><i>T<sub>m</sub></i> (°C)</th></tr>
        ${M.TRX.map(([n, tr, tm]) => `<tr><td>${n}</td><td>${tr < 0 ? '−' + -tr : tr}</td><td>${tm}</td></tr>`).join('')}</table>
      <p>El plomo se recristaliza por debajo de la temperatura ambiente, por lo que no se puede trabajar en frío a temperatura ambiente. Deformar por encima de <i>T<sub>R</sub></i> es <b>trabajo en caliente</b>: el metal se mantiene blando y dúctil todo el tiempo.</p>
      <p><b>Crecimiento de grano.</b> Si se mantiene caliente más tiempo, los granos grandes crecen a costa de los pequeños para reducir el área total de límites de grano. Granos más grandes significan un metal más débil (4.3), por eso se controlan los tiempos de recocido.</p>`,
    cam: { target: [SC.anneal, 0, 0], az: 0, el: 6, dist: 28 }, lit: 'newgrains', look: {}, scene: 'anneal',
    fig: "Granos nuevos que reemplazan a los trabajados",
  },
  {
    kicker: '4.6', title: "Fractura", sub: "dúctil y frágil, y el esfuerzo en una grieta",
    body: `
      <p class="lede">La <b>fractura</b> es la separación en pedazos bajo esfuerzo. Es de dos tipos: <b>dúctil</b>, con gran deformación plástica y crecimiento lento de la grieta, y <b>frágil</b>, con poca deformación y una grieta que avanza rápido.</p>
      <p>La fractura dúctil avisa, y absorbe mucha más energía. Un metal dúctil forma un cuello, se abren pequeñas cavidades dentro del cuello y se unen en una grieta, y el último anillo de metal se corta a unos 45°: la fractura de <b>copa y cono</b>. La fractura frágil atraviesa los granos (transgranular, a lo largo de planos de clivaje) o sigue los límites de grano (intergranular), con caras planas.</p>
      <p>Las resistencias a la fractura medidas en materiales frágiles son muy inferiores a lo que permitirían los enlaces atómicos, porque todo material real tiene defectos diminutos. En la punta de una grieta elíptica de longitud <i>a</i> (una grieta superficial, o la mitad de una interna) y radio de punta ρ<sub><i>t</i></sub>, el esfuerzo sube hasta</p>
      <div class="eq">${tex(String.raw`\sigma_m = 2\sigma_0\left(\frac{a}{\rho_t}\right)^{1/2}`)}</div>
      <p>donde σ<sub>0</sub> es el esfuerzo aplicado. Para una grieta superficial hipotética de ${G.a} mm de profundidad con un radio de punta de ${G.rho * 1000} µm bajo ${G.s0} MPa, el <b>factor de concentración de esfuerzos</b> es <i>K<sub>t</sub></i> = σ<sub><i>m</i></sub>/σ<sub>0</sub> = ${r0(M.KT)}: la punta soporta ${r0(M.SIGMA_TIP)} MPa. En un metal dúctil la punta fluye y se embota, lo que reduce la concentración; en un material frágil no puede.</p>`,
    cam: { target: [SC.crack, 0, 0], az: 0, el: 6, dist: 28 }, lit: 'tips', look: {}, scene: 'crack',
    fig: "Esfuerzo concentrado en las puntas de la grieta",
  },
  {
    kicker: '4.7', title: "Tenacidad a la fractura", sub: "qué tamaño de grieta puede tolerar un material",
    body: `
      <p class="lede">Toda estructura tiene grietas. La pregunta es si la que tiene va a crecer. La <b>tenacidad a la fractura</b> lo responde.</p>
      <p>Una grieta crece cuando el esfuerzo cerca de su punta supera un nivel crítico, lo que da una combinación crítica de esfuerzo y longitud de grieta:</p>
      <div class="eq">${tex(String.raw`K_c = Y\sigma_c\sqrt{\pi a}`)}</div>
      <p><i>Y</i> es un número cercano a 1 que depende de la geometría de la grieta y de la pieza. En una placa tan gruesa que el material en la punta no puede contraerse hacia los lados (<b>deformación plana</b>), <i>K<sub>c</sub></i> llega a un valor mínimo, la <b>tenacidad a la fractura en deformación plana</b> <i>K</i><sub>Ic</sub>, una propiedad del material:</p>
      <table class="data"><tr><th>material</th><th><i>K</i><sub>Ic</sub> (MPa√m)</th></tr>
        ${M.KIC.map(([n, k]) => `<tr><td>${n}</td><td>${k}</td></tr>`).join('')}</table>
      <p><b>Ejemplo.</b> Una placa ancha de una aleación de aluminio hipotética con <i>K</i><sub>Ic</sub> = ${K.Kic} MPa√m y σ<sub><i>y</i></sub> = ${K.sy} MPa se diseña para soportar ${r0(K.frac * 100)}% de su esfuerzo de fluencia, ${f(K.s, 1)} MPa, con <i>Y</i> = ${K.Y}. La grieta superficial más larga que tolera:</p>
      <div class="eq">${tex(String.raw`a_c = \frac{1}{\pi}\left(\frac{K_{Ic}}{Y\sigma}\right)^2 = \frac{1}{\pi}\left(\frac{${K.Kic}}{${f(K.s, 1)}}\right)^2 = ${f(M.KX_A * 1000, 1)}\ \text{mm}`)}</div>
      <p>En la gráfica, las grietas a la izquierda de <i>a<sub>c</sub></i> son seguras al esfuerzo de diseño (azul); las más largas crecen. La inspección debe encontrar cualquier grieta más corta que esa.</p>`,
    cam: { target: [SC.kic, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'critical', look: {}, scene: 'kic',
    fig: "La longitud crítica de grieta",
  },
  {
    kicker: '4.8', title: "Ensayo de impacto", sub: "el ensayo Charpy y la transición de dúctil a frágil",
    body: `
      <p class="lede">Algunos aceros que se doblan en un ensayo de tracción se hacen añicos al recibir un golpe en un día frío. Un ensayo de impacto lo detecta.</p>
      <p>En el <b>ensayo Charpy</b>, un péndulo pesado se suelta desde una altura <i>h</i><sub>0</sub>, baja oscilando y rompe una barra con muesca en la parte inferior de su arco. La energía que absorbe la barra es la que perdió el péndulo: solo sube hasta <i>h<sub>f</sub></i>.</p>
      <div class="eq">${tex(String.raw`E = mg(h_0 - h_f)`)}</div>
      <p>Para un martillo hipotético de ${CH.m} kg que se suelta desde ${CH.h0} m y sube hasta ${M.CH_HF} m después de la ruptura, <i>E</i> = (${CH.m})(${CH.g})(${f(CH.h0 - M.CH_HF, 1)}) = ${r0(M.CH_E)} J.</p>
      <p>Repetir el ensayo a muchas temperaturas da la curva de la derecha. Los metales BCC, entre ellos los aceros de baja resistencia, muestran una <b>transición de dúctil a frágil</b>: tenaces por encima de un intervalo de temperatura y frágiles por debajo. Los metales FCC como el aluminio y las aleaciones de cobre siguen siendo dúctiles y no muestran ninguna. Los barcos de acero soldado se partieron en dos en aguas frías durante la Segunda Guerra Mundial porque su acero estaba por debajo de su temperatura de transición. Las estructuras deben trabajar por encima de ella.</p>`,
    cam: { target: [SC.charpy + 1.2, 0, 0], az: 0, el: 4, dist: 44 }, lit: 'dbtt', look: {}, scene: 'charpy',
    fig: "El péndulo de Charpy y la curva de transición",
  },
  {
    kicker: '4.9', title: "Fatiga", sub: "falla bajo cargas repetidas",
    body: `
      <p class="lede">Dobla un clip de un lado a otro y se rompe con una carga que podría haber soportado una vez sin problema. Eso es <b>fatiga</b>, la causa de cerca de 90% de las fallas de metales, a menudo sin aviso.</p>
      <p>Un esfuerzo fluctuante se describe con su máximo y su mínimo, de los que salen el <b>esfuerzo medio</b>, el <b>intervalo</b>, la <b>amplitud</b> y la <b>razón de esfuerzos</b>:</p>
      <div class="eq">${tex(String.raw`\sigma_m = \frac{\sigma_{max} + \sigma_{min}}{2},\quad \sigma_r = \sigma_{max} - \sigma_{min},\quad \sigma_a = \frac{\sigma_r}{2},\quad R = \frac{\sigma_{min}}{\sigma_{max}}`)}</div>
      <p>Para el ciclo hipotético de la figura, σ<sub><i>max</i></sub> = ${FT.smax} MPa y σ<sub><i>min</i></sub> = ${FT.smin < 0 ? '−' + -FT.smin : FT.smin} MPa: σ<sub><i>m</i></sub> = ${FT.sm} MPa, σ<sub><i>r</i></sub> = ${FT.sr} MPa, σ<sub><i>a</i></sub> = ${FT.sa} MPa, <i>R</i> = ${f(FT.R, 1)}.</p>
      <p>Los ensayos con muchas amplitudes dan la <b>curva S–N</b>: amplitud del esfuerzo contra ciclos hasta la falla, en escala logarítmica. Los aceros y el titanio se estabilizan en un <b>límite de fatiga</b> (aquí ${M.SN.steel.limit} MPa, que se alcanza cerca de ${f(steelKnee / 1e6, 1)} millones de ciclos): por debajo de él nunca fallan por fatiga. El aluminio y las aleaciones de cobre no lo tienen, así que se indican con una <b>resistencia a la fatiga</b> para una vida determinada, aquí ${r0(M.AL_S)} MPa a 10<sup>8</sup> ciclos. (Ambas curvas son hipotéticas.)</p>
      <p>Una grieta de fatiga nace en un defecto superficial o en un concentrador de esfuerzos, crece un poco en cada ciclo y deja marcas de playa y estrías; luego la sección restante se rompe rápido. Las superficies lisas, las esquinas redondeadas y el esfuerzo de compresión en la superficie (granallado) alargan la vida a la fatiga.</p>`,
    cam: { target: [SC.fatigue - 1.2, 0, 0], az: 0, el: 4, dist: 42 }, lit: 'snsteel', look: {}, scene: 'fatigue',
    fig: "Un ciclo de esfuerzo y dos curvas S–N",
  },
  {
    kicker: '4.10', title: "Termofluencia", sub: "estiramiento lento bajo una carga constante en caliente",
    body: `
      <p class="lede">Los álabes de turbina, las tuberías de vapor y las piezas de calderas soportan cargas constantes a alta temperatura y se estiran lentamente. Esa deformación que depende del tiempo es la <b>termofluencia</b>. En los metales importa por encima de cerca de 0.4 de la temperatura de fusión en kelvin.</p>
      <p>Mantén una barra caliente bajo una carga constante y grafica su deformación contra el tiempo: la <b>curva de termofluencia</b>. Después de un estiramiento elástico instantáneo vienen tres etapas:</p>
      <p>Termofluencia <b>primaria</b>: la rapidez baja, porque el endurecimiento por deformación supera a la recuperación. Termofluencia <b>secundaria</b> (de estado estacionario): el endurecimiento y la recuperación se equilibran y la rapidez es constante; es la etapa más larga y su pendiente, la <b>rapidez de termofluencia en estado estacionario</b>, es el dato principal de diseño para piezas de larga vida. Termofluencia <b>terciaria</b>: la rapidez aumenta cuando se abren huecos, se separan los límites de grano o la barra forma un cuello, y termina en la <b>ruptura</b>.</p>
      <p>Para la aleación hipotética de la figura, la rapidez en estado estacionario es ${f(M.CREEP.rate * 1e4, 1)} × 10<sup>−4</sup> por hora, y se rompe después de unas ${r0(M.CREEP_TF)} horas. Aumentar el esfuerzo o la temperatura aumenta la rapidez en estado estacionario y acorta la vida hasta la ruptura. Las aleaciones resistentes a la termofluencia usan puntos de fusión altos, soluciones sólidas, precipitados finos y granos grandes o monocristales (menos límites de grano por donde deslizarse).</p>`,
    cam: { target: [SC.creep - 0.3, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'creepcurve', look: {}, scene: 'creep',
    fig: "Un ensayo de termofluencia y su curva",
  },
];

export const PLATES = {
  plate: { text: "Una placa estirada por ambos extremos. Lejos de la grieta, el esfuerzo es la carga entre el área.", facts: () => [["esfuerzo aplicado", 'σ₀']] },
  crackline: { text: "Una grieta interna afilada, perpendicular a la carga, de 2a de largo. En sus extremos se concentra el esfuerzo.", facts: () => [['length', '2a'], ["radio de punta", 'ρ_t']] },
  flow: { text: "Las líneas de fuerza que habrían pasado por la grieta tienen que rodearla y se amontonan en sus puntas.", facts: () => [["K_t (4.6)", r0(M.KT)]] },
  far: { text: "Líneas de fuerza lejos de la grieta, igualmente espaciadas: ahí el esfuerzo es solo el esfuerzo aplicado.", facts: () => [['stress', 'σ₀']] },
  load: { text: "La carga de tracción sobre la placa.", facts: s => [['now', `${f(0.5 + 0.5 * M.sweep(M.U(s, 'crack'), 0, 1), 2)} × la carga total`]] },
  tips: { text: "Las puntas de la grieta, donde el esfuerzo es mayor. Para la grieta de 4.6 es 2(a/ρ_t)^½ veces el esfuerzo aplicado.", facts: () => [['a', `${G.a} mm`], ['ρ_t', `${G.rho * 1000} µm`], ["σ_m con σ₀ = " + G.s0 + ' MPa', `${r0(M.SIGMA_TIP)} MPa`]] },
  crystal: { text: "Un monocristal estirado a lo largo de su eje. Se deforma por capas que se deslizan unas sobre otras en un conjunto de planos de deslizamiento.", facts: s => [['slip', `${f(M.slipAt(M.U(s, 'slip')), 2)} del total`]] },
  slipband: { text: "La dirección de deslizamiento: cada capa se mueve en este sentido a lo largo de su plano de deslizamiento, en una dirección compacta.", facts: () => [['FCC', '{111}⟨110⟩'], ['BCC', '{110}⟨111⟩'], ['HCP', '{0001}⟨112̄0⟩']] },
  tension: { text: "La carga de tracción a lo largo del eje del cristal.", facts: () => [["σ (4.2)", `${S.sigma} MPa`]] },
  angles: { text: "El eje de la carga (negro), la normal al plano de deslizamiento (rojo) a φ de él, y la dirección de deslizamiento (azul) a λ.", facts: () => [['φ', `${r0(M.PHI)}°`], ['λ', `${f(M.LAM, 1)}°`], ["Factor de Schmid", f(M.SCHMID, 3)], ['τ_R', `${f(M.TAU_R, 1)} MPa`]] },
  hpline: { text: "La recta de Hall–Petch para un latón hipotético: el esfuerzo de fluencia aumenta con el inverso de la raíz cuadrada del tamaño de grano.", facts: s => { const x = M.hpDinv(M.U(s, 'hp')); return [['σ₀', `${M.HP.s0} MPa`], ['k_y', `${M.HP.ky} MPa·m^½`], ["d actual", `${r0(1e6 / x ** 2)} µm`], ["σ_y actual", `${r0(M.HP.s0 + M.HP.ky * x)} MPa`]]; } },
  hpmark: { text: "Dos tamaños de grano del mismo latón.", facts: () => [["100 µm", `${r0(hp100)} MPa`], ["10 µm", `${r0(hp10)} MPa`]] },
  rolls: { text: "Dos rodillos aplastan la placa a temperatura ambiente: laminado en frío.", facts: () => [] },
  slab: { text: "La placa, antes y después de los rodillos. Su volumen se mantiene igual, así que se alarga al hacerse más delgada.", facts: () => [["%CW del ejemplo de la varilla", `${f(M.CW_PCT, 1)}%`]] },
  disloc: { text: "Dislocaciones, pocas en el metal recocido y muchas después del laminado. Se estorban entre sí, así que el metal trabajado es más difícil de seguir deformando.", facts: () => [['annealed', "~10⁵ mm/mm³"], ["muy trabajado", "~10¹⁰ mm/mm³"]] },
  worked: { text: "Los granos trabajados en frío, aplanados por el laminado y llenos de dislocaciones.", facts: () => [] },
  newgrains: { text: "Granos nuevos, libres de deformación, que nacen en el metal trabajado y crecen hasta reemplazarlo. Si se mantienen más tiempo, se engrosan.", facts: s => { const a = M.annealAt(M.U(s, 'anneal')); return [['stage', a.grow > 0.05 ? "crecimiento de grano" : a.recrys > 0.98 ? 'recrystallized' : a.recrys > 0.02 ? 'recrystallizing' : 'cold-worked']]; } },
  kcurve: { text: "El esfuerzo con el que crece una grieta de cada longitud, para la placa hipotética de 4.7.", facts: s => { const a = M.kicA(M.U(s, 'kic')); return [['K_Ic', `${K.Kic} MPa√m`], ["a actual", `${f(a * 1000, 1)} mm`], ["σ_c actual", `${r0(M.sigmaC(K.Kic, K.Y, a))} MPa`]]; } },
  design: { text: "El esfuerzo de diseño, una fracción del esfuerzo de fluencia.", facts: () => [['σ_y', `${K.sy} MPa`], ['σ', `${f(K.s, 1)} MPa`]] },
  critical: { text: "La longitud crítica de grieta: al esfuerzo de diseño, una grieta de esta longitud crece.", facts: () => [['a_c', `${f(M.KX_A * 1000, 1)} mm`]] },
  pendulum: { text: "El péndulo: soltado desde h₀, rompe la probeta y sube hasta h_f. La energía que perdió se fue en la ruptura.", facts: () => [['m', `${CH.m} kg`], ['h₀', `${CH.h0} m`], ['h_f', `${M.CH_HF} m`], ['E', `${r0(M.CH_E)} J`]] },
  specimen: { text: "Una barra cuadrada con muesca en V, apoyada en dos soportes y golpeada en la cara opuesta a la muesca.", facts: () => [] },
  dbtt: { text: "Energía de impacto contra temperatura para un acero BCC hipotético: alta y dúctil en caliente, baja y frágil en frío.", facts: s => { const tc = M.sweep(M.U(s, 'charpy'), -90, 90); return [["T ahora", `${r0(tc)} °C`], ['energy', `${r0(M.dbtt(tc))} J`]]; } },
  fcc: { text: "Una aleación de aluminio FCC hipotética: absorbe una energía moderada a toda temperatura, sin transición.", facts: () => [] },
  snsteel: { text: "Amplitud del esfuerzo contra ciclos hasta la falla para un acero hipotético. Por debajo del límite de fatiga nunca falla por fatiga.", facts: () => [["límite de fatiga", `${M.SN.steel.limit} MPa`], ["se alcanza a", `${f(steelKnee / 1e6, 1)} × 10⁶ ciclos`]] },
  snal: { text: "Una aleación de aluminio hipotética: su curva sigue bajando, así que acaba fallando con cualquier amplitud de esfuerzo.", facts: () => [["a 10⁸ ciclos", `${r0(M.AL_S)} MPa`]] },
  cycle: { text: "El esfuerzo a lo largo de tres ciclos, entre un máximo de tracción y un mínimo de compresión.", facts: () => [['σ_m', `${FT.sm} MPa`], ['σ_a', `${FT.sa} MPa`], ['R', f(FT.R, 1)]] },
  creepbar: { text: "Una barra mantenida a alta temperatura bajo un peso colgante. Sigue estirándose con carga constante.", facts: s => [['strain', f(M.creepE(M.creepT(M.U(s, 'creep'))), 3)]] },
  creepcurve: { text: "Deformación contra tiempo para una aleación hipotética: una etapa primaria rápida, una etapa secundaria larga y recta, una etapa terciaria y la ruptura.", facts: s => { const t = M.creepT(M.U(s, 'creep')); return [['t', `${r0(t)} h`], ['ε', f(M.creepE(t), 3)], ['rupture', `${r0(M.CREEP_TF)} h`]]; } },
  rate: { text: "La rapidez de termofluencia en estado estacionario, la pendiente de la etapa secundaria.", facts: () => [['ε̇_s', `${f(M.CREEP.rate * 1e4, 1)} × 10⁻⁴ por hora`]] },
};
