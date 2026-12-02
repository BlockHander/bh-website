// The chapter, page by page (IB Physics B.2, the greenhouse effect): text on the left, and for the figure on the
// right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);           // true minus sign
const exp10 = x => Math.floor(Math.log10(Math.abs(x)));
// 3.83 × 10²⁶ as HTML, and as tex
const sci = (x, n = 2) => { const e = exp10(x); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const tsci = (x, n = 2) => { const e = exp10(x); return String.raw`${(x / 10 ** e).toFixed(n)} \times 10^{${e}}`; };
const W2 = x => `${x.toFixed(0)} W/m²`;
const S = M.SUN, Ea = M.EARTH, al = Ea.albedo;

export const PAGES = [
  {
    kicker: "Capítulo 20", title: "Efecto invernadero", sub: "radiación que entra, radiación que sale",
    body: `
      <p class="lede">La luz solar atraviesa el aire y calienta el suelo. El suelo caliente brilla a su vez, en el infrarrojo, y gran parte de ese brillo nunca llega al espacio: unos cuantos gases del aire lo absorben y devuelven una parte hacia abajo.</p>
      <p>En la figura, las cuentas rojas son la luz solar que llega; las cuentas azules son el infrarrojo, que sube desde la superficie, queda atrapado en la capa de aire y se vuelve a emitir hacia arriba y hacia abajo. La superficie termina más caliente de lo que estaría sin aire, en unos ${f(Ea.Tobs - M.T_BARE, 0)} K.</p>
      <p>Este capítulo, para IB Physics, construye ese cuadro a partir de sus partes: cómo irradia todo cuerpo caliente, las leyes de la radiación del cuerpo negro, la emisividad y el albedo, la luz solar que llega a la Tierra, el balance de energía del planeta, cómo absorben el infrarrojo los gases de efecto invernadero y qué ocurre al añadir más de ellos.</p>`,
    cam: { target: [ST.atmos, 0.7, 0], az: 12, el: 10, dist: 38 }, lit: 'irPaths', look: {}, scene: 'atmos',
    fig: "Entra la luz solar, queda atrapado el infrarrojo",
  },
  {
    kicker: "B.2 · IB Physics", title: "Radiación térmica y cuerpos negros", sub: "todo lo que está caliente brilla",
    body: `
      <p class="lede">Todo objeto por encima del cero absoluto emite radiación electromagnética. Sus partículas cargadas vibran con el movimiento térmico, y las cargas aceleradas irradian. Esto es la <b>radiación térmica</b>.</p>
      <p>Los objetos más calientes emiten más, y a longitudes de onda más cortas. El aro de una estufa a unos cientos de kelvin brilla solo en el infrarrojo, que se siente pero no se ve; si se calienta más, brilla en rojo opaco y luego en naranja. Las personas, el suelo y los océanos, cerca de 300 K, emiten casi por completo en el infrarrojo.</p>
      <p>Los objetos también absorben la radiación que les llega. Un <b>cuerpo negro</b> es un objeto ideal que absorbe <i>toda</i> la radiación que incide sobre él, en cada longitud de onda, sin reflejar nada. También es el mejor emisor posible: a una temperatura dada, ninguna superficie irradia más. La radiación que emite depende solo de su temperatura, no de aquello de lo que está hecho.</p>
      <p>Un pequeño orificio en la pared de una cavidad cerrada es casi un cuerpo negro. La luz que entra rebota en el interior y se absorbe un poco en cada rebote antes de poder encontrar de nuevo el orificio.</p>
      <p><b>Ejemplo.</b> Si la pared interior absorbe la mitad de la luz en cada rebote, después de ${M.CAV.bounces} rebotes la fracción que queda es (½)<sup>${M.CAV.bounces}</sup> = 1/${1 / M.CAV_LEFT}, alrededor de ${f(100 * M.CAV_LEFT)}%. Casi nada vuelve a salir: el orificio se ve negro. Si se calienta la cavidad, el orificio brilla con una radiación determinada solo por la temperatura de la pared.</p>
      <p>El Sol es casi un cuerpo negro a unos ${S.T} K. La superficie de la Tierra, a unos ${Ea.Tobs} K, se comporta como uno en el infrarrojo.</p>`,
    cam: { target: [ST.body + 0.2, 0.2, 0], az: 14, el: 10, dist: 26 }, lit: 'ray', look: {}, scene: 'body',
    fig: "Una cavidad atrapa un rayo de luz",
  },
  {
    kicker: "B.2 · IB Physics", title: "La ley de Stefan–Boltzmann", sub: "la potencia crece con la cuarta potencia de la temperatura",
    body: `
      <p class="lede">La potencia total que irradia un cuerpo negro, en todas las longitudes de onda, es proporcional a su área superficial y a la cuarta potencia de su temperatura absoluta:</p>
      <div class="eq">${tex(String.raw`L = \sigma A T^4`)}</div>
      <p><i>L</i> es la potencia emitida (para una estrella, su <b>luminosidad</b>), <i>A</i> su área superficial, <i>T</i> en kelvin, y σ = ${sci(M.SIGMA)} W m<sup>−2</sup> K<sup>−4</sup> es la <b>constante de Stefan–Boltzmann</b>. La cuarta potencia es muy pronunciada: si se duplica la temperatura, la potencia se multiplica por 2<sup>4</sup> = 16.</p>
      <p><b>Ejemplo.</b> Una esfera negra de ${f(M.BALL.r * 100)} cm de radio se mantiene a ${M.BALL.hi} K. Su área es 4π<i>r</i><sup>2</sup> = ${f(M.BALL_A, 4)} m², así que</p>
      <div class="eq">${tex(String.raw`\begin{aligned}L &= (${tsci(M.SIGMA)})(${f(M.BALL_A, 4)})(${M.BALL.hi})^4 \\ &= ${f(M.BALL_P, 0)}\ \text{W}\end{aligned}`)}</div>
      <p>A ${M.BALL.lo} K, la mitad de la temperatura, irradia ${f(M.BALL_P_LO)} W, una dieciseisava parte.</p>
      <p><b>Ejemplo.</b> El Sol tiene un radio de ${sci(S.R)} m y una temperatura superficial de ${S.T} K:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}L &= \sigma (4\pi R^2) T^4 \\ &= (${tsci(M.SIGMA)})\,4\pi(${tsci(S.R)})^2(${S.T})^4 \\ &= ${tsci(M.SUN_L)}\ \text{W}\end{aligned}`)}</div>
      <p>Un objeto también absorbe radiación de su entorno. Un cuerpo negro a <i>T</i> en un entorno a <i>T</i><sub>s</sub> pierde potencia a un ritmo neto de σ<i>A</i>(<i>T</i><sup>4</sup> − <i>T</i><sub>s</sub><sup>4</sup>), que es cero cuando las dos temperaturas son iguales.</p>`,
    cam: { target: [ST.sb - 1.2, 0.1, 0], az: 6, el: 6, dist: 32 }, lit: 'rays', look: {}, scene: 'sb',
    fig: "El doble de temperatura, dieciséis veces la potencia",
  },
  {
    kicker: "B.2 · IB Physics", title: "La ley del desplazamiento de Wien", sub: "los cuerpos más calientes tienen su pico a longitudes de onda más cortas",
    body: `
      <p class="lede">Un cuerpo negro no irradia por igual en todas las longitudes de onda. Su espectro sube desde casi nada en las longitudes de onda cortas hasta un pico, y luego decae en una larga cola.</p>
      <p>Al subir la temperatura, la curva crece en todas las longitudes de onda (su área, la potencia total por metro cuadrado, es σ<i>T</i><sup>4</sup>), y su pico se desplaza hacia longitudes de onda más cortas. La <b>ley del desplazamiento de Wien</b> da el pico:</p>
      <div class="eq">${tex(String.raw`\lambda_\text{max}\,T = b = 2.9 \times 10^{-3}\ \text{m K}`)}</div>
      <p><b>Ejemplo.</b> El Sol, a ${S.T} K:</p>
      <div class="eq">${tex(String.raw`\lambda_\text{max} = \frac{2.9 \times 10^{-3}}{${S.T}} = ${tsci(M.LMAX_SUN)}\ \text{m} = ${f(M.LMAX_SUN * 1e9, 0)}\ \text{nm}`)}</div>
      <p>Eso está en medio de la banda visible, y la mayor parte de la potencia del Sol está entre el ultravioleta cercano y el infrarrojo cercano: radiación de <b>onda corta</b>.</p>
      <p>La superficie de la Tierra, a ${Ea.Tobs} K, tiene su pico en 2.9 × 10<sup>−3</sup>/${Ea.Tobs} = ${f(M.LMAX_EARTH * 1e6)} µm, en lo profundo del infrarrojo: radiación de <b>onda larga</b>. Los dos espectros casi no se traslapan, y de esa diferencia depende el efecto invernadero.</p>
      <p>Leído al revés, el pico da la temperatura. Una estrella cuyo espectro tiene su pico en ${f(M.STAR_LMAX * 1e9, 0)} nm tiene <i>T</i> = 2.9 × 10<sup>−3</sup>/(${sci(M.STAR_LMAX, 1)}) = ${f(M.STAR_T, 0)} K: blanco azulada.</p>`,
    cam: { target: [ST.planck - 0.5, -0.2, 0], az: 0, el: 4, dist: 28 }, lit: 'peak', look: {}, scene: 'planck',
    fig: "Espectros del cuerpo negro",
  },
  {
    kicker: "B.2 · IB Physics", title: "Emisividad y albedo", sub: "las superficies reales emiten menos y reflejan parte",
    body: `
      <p class="lede">Las superficies reales no son cuerpos negros perfectos. Dos números dicen cuánto se quedan cortas: la emisividad para lo que emiten, el albedo para lo que reflejan.</p>
      <p>La <b>emisividad</b> <i>e</i> es la potencia que irradia una superficie dividida entre la potencia que irradiaría un cuerpo negro de la misma área a la misma temperatura. Va de 0 a 1 (1 para un cuerpo negro), y la ley de Stefan–Boltzmann queda</p>
      <div class="eq">${tex(String.raw`L = e\sigma A T^4`)}</div>
      <p><b>Ejemplo.</b> A ${M.EM.T} K un cuerpo negro irradia σ<i>T</i><sup>4</sup> = ${W2(M.EM_BLACK)}; un cuerpo gris con <i>e</i> = ${f(M.EM.e, 2)} irradia ${f(M.EM.e, 2)} × ${M.EM_BLACK.toFixed(0)} = ${W2(M.EM_GREY)}. Un buen absorbente es un buen emisor: una superficie que absorbe bien una longitud de onda también la emite bien.</p>
      <p>El <b>albedo</b> α es la fracción de la radiación que incide sobre una superficie que se dispersa (se refleja) de regreso, sin absorberse:</p>
      <div class="eq">${tex(String.raw`\alpha = \frac{\text{total scattered power}}{\text{total incident power}}`)}</div>
      <table class="data">
        <tr><th>superficie</th>${M.SURF.map(s => `<td>${s.name}</td>`).join('')}</tr>
        <tr><th>albedo (típico)</th>${M.SURF.map(s => `<td>${s.a.toFixed(2)}</td>`).join('')}</tr>
      </table>
      <p><b>Ejemplo.</b> ${M.ALB.I} W/m² de luz solar caen sobre nieve fresca: dispersa ${f(M.SURF[0].a * M.ALB.I, 0)} W/m² y absorbe solo ${f((1 - M.SURF[0].a) * M.ALB.I, 0)} W/m². En el océano absorbe ${f((1 - M.SURF[3].a) * M.ALB.I, 0)} W/m².</p>
      <p>El albedo de la Tierra, promediado sobre todo el planeta y todo el año, es de alrededor de ${f(al, 2)}. Las nubes, el hielo y la nieve lo aumentan; los océanos y los bosques lo reducen. Cambia con las estaciones, la nubosidad y la latitud.</p>`,
    cam: { target: [ST.albedo - 1.1, -0.3, 0], az: 6, el: 10, dist: 40 }, lit: 'light', look: {}, scene: 'albedo',
    fig: "Cuatro superficies, cuatro albedos",
  },
  {
    kicker: "B.2 · IB Physics", title: "La constante solar", sub: "la potencia del Sol, repartida sobre una esfera",
    body: `
      <p class="lede">El Sol envía su potencia por igual en todas direcciones. A una distancia <i>d</i> se reparte sobre una esfera de área 4π<i>d</i><sup>2</sup>, así que la <b>intensidad</b> (potencia por unidad de área, también llamada brillo aparente) es</p>
      <div class="eq">${tex(String.raw`I = \frac{L}{4\pi d^2}`)}</div>
      <p>Esta es una ley del inverso del cuadrado. Al doble de distancia, la misma potencia cruza cuatro veces el área: la cuarta parte de la intensidad.</p>
      <p>La <b>constante solar</b> <i>S</i> es la intensidad de la luz solar a la distancia media de la Tierra al Sol, ${sci(S.d, 3)} m, sobre una superficie orientada hacia el Sol, por encima de la atmósfera:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}S &= \frac{${tsci(S.L)}}{4\pi(${tsci(S.d, 3)})^2} \\ &= ${f(M.S0, 0)}\ \text{W m}^{-2}\end{aligned}`)}</div>
      <p>No es del todo constante: la emisión del Sol varía cerca de 0.1% en su ciclo de 11 años, y la distancia de la Tierra cerca de 3% a lo largo del año.</p>
      <p><b>Ejemplo.</b> Marte orbita a ${sci(M.MARS_D, 2)} m. La intensidad de la luz solar allí es de ${f(M.S_MARS, 0)} W/m², ${f(M.S_MARS / M.S0, 2)} de la de la Tierra: (${f(S.d / 1e11, 3)}/${f(M.MARS_D / 1e11, 2)})<sup>2</sup>.</p>`,
    cam: { target: [ST.solar - 5.2, 0.3, 0], az: 22, el: 12, dist: 30 }, lit: 'square', look: {}, scene: 'solar',
    fig: "La ley del inverso del cuadrado",
  },
  {
    kicker: "B.2 · IB Physics", title: "Luz solar sobre una esfera que gira", sub: "un disco la intercepta, una esfera la reparte",
    body: `
      <p class="lede">La Tierra intercepta la luz solar sobre su sección transversal, un disco de área π<i>R</i><sup>2</sup>: la sombra que proyecta. Pero gira, y esa energía se reparte sobre toda su superficie, una esfera de área 4π<i>R</i><sup>2</sup>, cuatro veces mayor.</p>
      <p>Así, la intensidad media de la luz solar, promediada sobre toda la superficie y sobre el día y la noche, es una cuarta parte de la constante solar:</p>
      <div class="eq">${tex(String.raw`\frac{S\,\pi R^2}{4\pi R^2} = \frac{S}{4} = \frac{${f(M.S0, 0)}}{4} = ${f(M.S_MEAN, 0)}\ \text{W m}^{-2}`)}</div>
      <p>El lado nocturno no recibe nada, los polos reciben la luz solar en sesgo, y el punto bajo el Sol recibe los ${f(M.S0, 0)} W/m² completos; ${f(M.S_MEAN, 0)} W/m² es el promedio.</p>
      <p>De eso, una fracción α es dispersada directamente de regreso al espacio por las nubes, el hielo y la superficie. Lo que absorbe la Tierra, por metro cuadrado de su superficie, es</p>
      <div class="eq">${tex(String.raw`(1-\alpha)\frac{S}{4} = (1 - ${f(al, 2)})(${f(M.S_MEAN, 0)}) = ${f(M.S_ABS, 0)}\ \text{W m}^{-2}`)}</div>
      <p><b>Ejemplo.</b> La Tierra entera (<i>R</i> = ${sci(Ea.R, 2)} m) intercepta <i>S</i>π<i>R</i><sup>2</sup> = ${sci(M.P_EARTH, 2)} W de luz solar.</p>`,
    cam: { target: [ST.solar + 6.4, 0, 0], az: 30, el: 12, dist: 19 }, lit: 'disc', look: {}, scene: 'solar',
    fig: "El disco y la esfera",
  },
  {
    kicker: "B.2 · IB Physics", title: "El balance de energía de la Tierra", sub: "lo que entra es igual a lo que sale",
    body: `
      <p class="lede">La temperatura de un planeta se estabiliza donde la potencia que absorbe del Sol es igual a la potencia que irradia al espacio. Si está demasiado frío, irradia menos de lo que absorbe, así que se calienta; si está demasiado caliente, irradia más y se enfría.</p>
      <p>Por metro cuadrado de superficie, la luz solar absorbida (1 − α)<i>S</i>/4 debe ser igual al infrarrojo emitido <i>e</i>σ<i>T</i><sup>4</sup>:</p>
      <div class="eq">${tex(String.raw`(1-\alpha)\frac{S}{4} = e\sigma T^4`)}</div>
      <p><b>Ejemplo.</b> Se trata la Tierra como un cuerpo negro (<i>e</i> = 1) sin atmósfera, pero con el mismo albedo:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T &= \left(\frac{${f(M.S_ABS, 1)}}{${tsci(M.SIGMA)}}\right)^{1/4} \\ &= ${f(M.T_BARE, 0)}\ \text{K}\end{aligned}`)}</div>
      <p>Eso es ${f(M.T_BARE - 273, 0)} °C: todo el planeta congelado. La temperatura media medida de la superficie es de unos ${Ea.Tobs} K (${Ea.Tobs - 273} °C), ${f(Ea.Tobs - M.T_BARE, 0)} K más cálida. La diferencia es el efecto invernadero de la atmósfera.</p>
      <p>Una superficie a ${Ea.Tobs} K irradia σ<i>T</i><sup>4</sup> = ${W2(M.OUT_OBS)}, mucho más que los ${W2(M.S_ABS)} absorbidos. El modelo se equilibra si la <b>emisividad efectiva</b> de la Tierra, vista desde el espacio, es ${f(M.S_ABS, 0)}/${f(M.OUT_OBS, 0)} = ${f(M.E_EFF, 2)}: solo esa fracción del infrarrojo de la superficie escapa.</p>
      <p>El albedo también importa: una Tierra que no reflejara nada estaría a ${f(M.T_NOALB, 0)} K en este modelo.</p>`,
    cam: { target: [ST.balance - 0.7, 0.1, 0], az: 4, el: 6, dist: 40 }, lit: 'trial', look: {}, scene: 'balance',
    fig: "Absorbida frente a emitida",
  },
  {
    kicker: "B.2 · IB Physics", title: "Cómo absorben el infrarrojo los gases de efecto invernadero", sub: "moléculas que vibran a la frecuencia adecuada",
    body: `
      <p class="lede">El nitrógeno y el oxígeno, 99% del aire seco, dejan pasar el infrarrojo sin problema. Unos pocos gases presentes en pequeñas cantidades lo absorben con fuerza: el vapor de agua, el dióxido de carbono, el metano, el óxido nitroso y el ozono. Estos son los <b>gases de efecto invernadero</b>.</p>
      <p>Los átomos de una molécula están unidos por enlaces que se comportan como resortes, así que la molécula tiene frecuencias naturales de vibración: de estiramiento, de flexión. La radiación infrarroja es un campo eléctrico oscilante. Si su frecuencia coincide con una frecuencia natural de la molécula, y la vibración mueve carga (cambia el dipolo eléctrico de la molécula), el campo impulsa la vibración en <b>resonancia</b> y el fotón se absorbe.</p>
      <p>La molécula excitada vuelve entonces a emitir un fotón de la misma frecuencia, en una dirección aleatoria, o pasa la energía a moléculas vecinas en colisiones, calentando el aire. De cualquier forma, el infrarrojo que se dirigía al espacio se desvía.</p>
      <p>El N<sub>2</sub> y el O<sub>2</sub> son dos átomos idénticos: al estirarlos no se mueve carga, así que no pueden absorber de esta manera.</p>
      <p><b>Ejemplo.</b> La vibración de flexión del dióxido de carbono coincide con el infrarrojo de longitud de onda ${f(M.CO2_LAM * 1e6)} µm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}f &= \frac{c}{\lambda} = \frac{${tsci(M.C)}}{${tsci(M.CO2_LAM, 1)}} = ${tsci(M.CO2_F, 1)}\ \text{Hz} \\ E &= hf = ${tsci(M.PHOTON_E)}\ \text{J}\end{aligned}`)}</div>
      <p>${f(M.CO2_LAM * 1e6, 0)} µm está cerca del pico de la emisión de la Tierra (${f(M.LMAX_EARTH * 1e6)} µm), y la luz solar, con su pico en ${f(M.LMAX_SUN * 1e9, 0)} nm, casi no tiene nada allí. Los gases absorben en bandas repartidas por el infrarrojo; entre ${f(M.WINDOW[0], 0)} y ${f(M.WINDOW[1])} µm está la <b>ventana atmosférica</b>, donde escapa la mayor parte de la radiación de la superficie.</p>`,
    cam: { target: [ST.absorb - 0.8, 0.0, 0], az: 4, el: 6, dist: 38 }, lit: 'co2', look: {}, scene: 'absorb',
    fig: "Resonancia en una molécula de CO₂",
  },
  {
    kicker: "B.2 · IB Physics", title: "El efecto invernadero", sub: "el aire devuelve parte del calor hacia abajo",
    body: `
      <p class="lede">La atmósfera es casi transparente a la radiación de onda corta del Sol, pero absorbe gran parte del infrarrojo de onda larga del suelo. Esa diferencia mantiene cálida la superficie.</p>
      <ul><li>La luz solar atraviesa el aire y es absorbida por la superficie, que se calienta.</li>
      <li>La superficie emite infrarrojo. Los gases de efecto invernadero absorben la mayor parte.</li>
      <li>Reemiten infrarrojo en todas direcciones: parte hacia arriba, hacia el espacio, parte de regreso hacia la superficie.</li>
      <li>La superficie recibe ahora luz solar <i>e</i> infrarrojo del aire, así que se calienta hasta irradiar lo suficiente para equilibrar ambos.</li></ul>
      <p><b>Ejemplo.</b> A ${Ea.Tobs} K la superficie emite ${W2(M.OUT_OBS)}. En equilibrio, solo los ${W2(M.S_ABS)} absorbidos del Sol pueden salir por la parte superior de la atmósfera. En este modelo sencillo (sin convección, evaporación ni luz solar absorbida en el aire) la superficie debe recibir ${f(M.OUT_OBS, 0)} − ${f(M.S_ABS, 0)} = ${f(M.BACK, 0)} W/m² de regreso desde la atmósfera.</p>
      <p><b>Un modelo de una capa.</b> Supongamos que el aire absorbiera <i>todo</i> el infrarrojo de la superficie e irradiara σ<i>T</i><sub>a</sub><sup>4</sup> tanto hacia arriba como hacia abajo. En la parte superior, σ<i>T</i><sub>a</sub><sup>4</sup> = ${f(M.S_ABS, 0)} W/m², así que <i>T</i><sub>a</sub> = ${f(M.T_BARE, 0)} K. En la superficie, σ<i>T</i><sub>s</sub><sup>4</sup> = ${f(M.S_ABS, 0)} + σ<i>T</i><sub>a</sub><sup>4</sup>, el doble, de modo que</p>
      <div class="eq">${tex(String.raw`T_s = 2^{1/4}\,T_a = ${f(M.T_ONE, 0)}\ \text{K}`)}</div>
      <p>El aire real deja pasar algo de infrarrojo por la ventana, así que la superficie real, a ${Ea.Tobs} K, queda entre ${f(M.T_BARE, 0)} K y ${f(M.T_ONE, 0)} K. Sin el efecto invernadero natural, la Tierra estaría congelada.</p>`,
    cam: { target: [ST.atmos + 0.3, 0.7, 0], az: 8, el: 8, dist: 36 }, lit: 'layer', look: {}, scene: 'atmos',
    fig: "Entra la luz solar, el infrarrojo sube y regresa",
  },
  {
    kicker: "B.2 · IB Physics", title: "El efecto invernadero intensificado", sub: "más gas, una superficie más cálida",
    body: `
      <p class="lede">La actividad humana está añadiendo gases de efecto invernadero al aire más rápido de lo que los procesos naturales los eliminan. Eso refuerza el efecto natural: el <b>efecto invernadero intensificado</b>.</p>
      <ul><li><b>Dióxido de carbono</b>: quema de carbón, petróleo y gas; fabricación de cemento; tala de bosques.</li>
      <li><b>Metano</b>: ganadería, arrozales, rellenos sanitarios, fugas de pozos y ductos de gas.</li>
      <li><b>Óxido nitroso</b>: fertilizantes nitrogenados.</li></ul>
      <p>Antes de la industria, el aire contenía unas ${M.CO2_PRE} partes por millón de CO<sub>2</sub> (medidas en burbujas de aire atrapadas en núcleos de hielo). En Mauna Loa promedió ${f(M.KEELING[0][1], 0)} ppm en ${M.KEELING[0][0]} y ${f(M.CO2_NOW, 0)} ppm en ${M.KEELING[M.KEELING.length - 1][0]}: ${f(100 * M.CO2_RISE, 0)}% por encima del nivel preindustrial.</p>
      <p>Más gas absorbente significa que el infrarrojo que llega al espacio viene de aire más alto y más frío, así que escapa menos: durante un tiempo la Tierra absorbe más de lo que emite. Se calienta hasta que el infrarrojo saliente vuelve a igualar la luz solar absorbida.</p>
      <p><b>Ejemplo.</b> En el modelo de balance, supongamos que la emisividad efectiva cae ${f(M.E_DROP, 2)}, de ${f(M.E_EFF, 3)} a ${f(M.E_EFF - M.E_DROP, 3)}, con los mismos ${f(M.S_ABS, 0)} W/m² absorbidos:</p>
      <div class="eq">${tex(String.raw`T = \left(\frac{${f(M.S_ABS, 1)}}{(${f(M.E_EFF - M.E_DROP, 3)})(${tsci(M.SIGMA)})}\right)^{1/4} = ${f(M.T_DROP, 1)}\ \text{K}`)}</div>
      <p>unos ${f(M.T_DROP - Ea.Tobs, 1)} K más cálido. Las retroalimentaciones lo cambian aún más: el aire más cálido contiene más vapor de agua, que es en sí un gas de efecto invernadero; el hielo y la nieve que se derriten reducen el albedo, así que se absorbe más luz solar. Ambos amplifican el calentamiento.</p>`,
    cam: { target: [ST.enhanced - 1.3, 0.1, 0], az: 6, el: 6, dist: 38 }, lit: 'keeling', look: {}, scene: 'enhanced',
    fig: "El dióxido de carbono en aumento",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const K = x => `${x.toFixed(0)} K`;
export const PLATES = {
  cavity: { text: "Una caja cerrada con un orificio pequeño. La luz que entra se absorbe un poco en cada rebote antes de poder encontrar la salida, así que el orificio absorbe casi todo: un cuerpo negro.", facts: () => [["reflejada de vuelta hacia afuera", "casi ninguno"], ["lo que emite depende de", "solo su temperatura"]] },
  ray: { text: `Un rayo que entra por el orificio. La pared interior opaca absorbe la mitad de lo que la golpea en cada rebote.`, facts: () => [["rebotes dibujados", `${M.CAV.bounces}`], ["lo que queda después de ellos", `1/${1 / M.CAV_LEFT} = ${f(100 * M.CAV_LEFT)}%`]] },
  glow: { text: "Al calentarse, las paredes irradian, y lo que sale por el orificio es radiación de cuerpo negro: su espectro lo fija solo la temperatura.", facts: () => [["el Sol", `cercano a un cuerpo negro a ${S.T} K`]] },
  sphere: { text: `Una esfera negra de ${f(M.BALL.r * 100)} cm de radio, cuya temperatura recorre de ${M.BALL.lo} K a ${M.BALL.hi} K.`, facts: s => [['T', K(M.ballT(s.c))], ["área 4πr²", `${f(M.BALL_A, 4)} m²`]] },
  rays: { text: "La potencia que irradia, σAT⁴. Las flechas crecen con la cuarta potencia de la temperatura.", facts: s => [["L ahora", `${f(M.power(M.ballT(s.c), M.BALL_A), 1)} W`], [`a ${M.BALL.lo} K`, `${f(M.BALL_P_LO)} W`], [`a ${M.BALL.hi} K`, `${f(M.BALL_P, 0)} W`]] },
  t4: { text: "Potencia por metro cuadrado contra temperatura: σT⁴. Cada duplicación de T la multiplica por 16.", facts: s => [['T', K(M.ballT(s.c))], ['σT⁴', `${f(M.power(M.ballT(s.c)), 0)} W/m²`]] },
  visible: { text: "La banda de longitudes de onda que puede ver el ojo, de 0.38 µm (violeta) a 0.75 µm (rojo).", facts: () => [["el máximo del Sol", `${f(M.LMAX_SUN * 1e9, 0)} nm, dentro de ella`]] },
  fixed: { text: "Espectros de cuerpo negro a 4000, 5000 y 6000 K, dibujados a una misma escala. La curva más caliente es más alta en todas las longitudes de onda.", facts: () => M.PL.fixed.map(T => [`pico a ${T} K`, `${f(M.lmax(T) * 1e9, 0)} nm`]) },
  live: { text: "Un cuerpo negro cuya temperatura sube y baja. Más caliente: toda la curva sube y su pico se mueve a la izquierda.", facts: s => [['T', K(M.plT(s.c))], ['λmax', `${f(M.lmax(M.plT(s.c)) * 1e9, 0)} nm`]] },
  peak: { text: "La longitud de onda de máxima intensidad, según la ley de Wien: λmáx = 2.9 × 10⁻³ m K / T.", facts: s => [['λmax', `${f(M.lmax(M.plT(s.c)) * 1e9, 0)} nm`], ["λmáx T", "2.9 × 10⁻³ m K"]] },
  light: { text: `La misma luz solar sobre cuatro superficies. Las cuentas que rebotan son la parte dispersada, el albedo; el resto se absorbe.`, facts: () => [["incidente sobre cada una", `${M.ALB.I} W/m²`]] },
  ...Object.fromEntries(M.SURF.map(s => [s.key, { text: `${s.name[0].toUpperCase()}${s.name.slice(1)}: albedo ${s.a.toFixed(2)}. La barra de debajo es la parte absorbida.`, facts: () => [['scattered', `${f(s.a * M.ALB.I, 0)} W/m²`], ['absorbed', `${f((1 - s.a) * M.ALB.I, 0)} W/m²`]] }])),
  black: { text: `Un cuerpo negro a ${M.EM.T} K: emisividad 1, lo máximo que puede irradiar una superficie a esa temperatura.`, facts: () => [['σT⁴', W2(M.EM_BLACK)]] },
  grey: { text: `Un cuerpo gris a los mismos ${M.EM.T} K con emisividad ${f(M.EM.e, 2)}: irradia esa fracción de la potencia de un cuerpo negro.`, facts: () => [['eσT⁴', W2(M.EM_GREY)]] },
  sun: { text: "El Sol, que irradia su potencia por igual en todas direcciones.", facts: () => [['luminosity', `${sci(S.L)} W`], ["temperatura de la superficie", `${S.T} K`]] },
  fronts: { text: "La potencia del Sol cruzando esferas de radio creciente. La misma potencia sobre un área mayor: una intensidad menor.", facts: () => [['I', 'L/4πd²']] },
  square: { text: "Los rayos que cruzan un cuadrado a la distancia d cruzan cuatro cuadrados del mismo tamaño a 2d: la cuarta parte de la intensidad.", facts: () => [["a una distancia d", 'I'], ["a 2d", 'I/4'], ["a 3d", 'I/9']] },
  earth: { text: "La Tierra girando bajo la luz solar. El día y la noche se reparten lo que recibe la mitad iluminada.", facts: () => [["constante solar S", W2(M.S0)], ["media sobre la esfera, S/4", W2(M.S_MEAN)]] },
  disc: { text: "La sombra de la Tierra: el área πR² que bloquea la luz solar, la cuarta parte de la superficie de la esfera 4πR².", facts: () => [["potencia interceptada", `${sci(M.P_EARTH, 2)} W`]] },
  planet: { text: "La Tierra con su albedo pero sin atmósfera, fijada a una temperatura de prueba para ver hacia dónde iría.", facts: s => [['T', K(M.balT(s.c))]] },
  inflow: { text: `La luz solar promediada sobre la esfera, S/4. ${f(100 * al, 0)}% se dispersa (el albedo); el resto se absorbe.`, facts: () => [['S/4', W2(M.S_MEAN)], ["absorbida, (1 − α)S/4", W2(M.S_ABS)]] },
  outflow: { text: "Infrarrojo emitido por la superficie, σT⁴ para un cuerpo negro. Crece rápidamente con la temperatura.", facts: s => [['σT⁴', W2(M.power(M.balT(s.c)))]] },
  absLine: { text: "Potencia absorbida por metro cuadrado. No depende de la temperatura del planeta.", facts: () => [["(1 − α)S/4", W2(M.S_ABS)]] },
  emitCurve: { text: "Potencia emitida por metro cuadrado por un cuerpo negro a la temperatura T.", facts: () => [["a 255 K", W2(M.power(255))], [`a ${Ea.Tobs} K`, W2(M.OUT_OBS)]] },
  eq: { text: "Donde se cruzan las curvas: lo absorbido es igual a lo emitido. Sin atmósfera, la Tierra se estabilizaría aquí.", facts: () => [['T', `${f(M.T_BARE, 1)} K`], ['observed', `${Ea.Tobs} K`]] },
  trial: { text: "La diferencia entre lo absorbido y lo emitido a la temperatura de prueba: la potencia neta. Por debajo del equilibrio es hacia adentro y el planeta se calienta; por encima, hacia afuera y se enfría.", facts: s => [['T', K(M.balT(s.c))], ["neta que entra", `${f(M.net(M.balT(s.c)), 0)} W/m²`]] },
  co2: { text: "O=C=O. En su vibración de flexión el carbono se mueve en un sentido y los oxígenos en el otro, así que el dipolo eléctrico de la molécula oscila: puede absorber infrarrojo a esa frecuencia.", facts: () => [["resonancia de flexión", `${f(M.CO2_LAM * 1e6)} µm`], ['frequency', `${sci(M.CO2_F, 1)} Hz`]] },
  n2: { text: "N≡N. Dos átomos idénticos: estirar el enlace no mueve carga, así que el infrarrojo pasa de largo.", facts: () => [["¿absorbe infrarrojo?", 'no']] },
  photons: { text: "Fotones infrarrojos del suelo. Uno que coincide con la vibración se absorbe, la molécula vibra con más fuerza y se reemite un fotón en una dirección aleatoria.", facts: () => [["energía del fotón hf", `${sci(M.PHOTON_E)} J`]] },
  spectrum: { text: `El infrarrojo que emite una superficie a ${Ea.Tobs} K, contra la longitud de onda, con su pico cerca de ${f(M.LMAX_EARTH * 1e6, 0)} µm.`, facts: () => [['λmax', `${f(M.LMAX_EARTH * 1e6)} µm`]] },
  bands: { text: "Las principales bandas de absorción de los gases de efecto invernadero (aproximadas). Entre ellas, la ventana atmosférica deja escapar la radiación.", facts: () => M.BANDS.filter((b, i) => i !== 5).map(b => [b.gas, `${f(b.a)}–${f(b.b)} µm`]) },
  ground: { text: "La superficie absorbe luz solar e infrarrojo del aire, e irradia como un cuerpo negro cerca de 288 K.", facts: () => [['σT⁴', W2(M.OUT_OBS)]] },
  layer: { text: "La atmósfera: casi transparente a la luz solar, pero sus gases de efecto invernadero absorben la mayor parte del infrarrojo y lo reemiten, hacia arriba y hacia abajo.", facts: () => [["de vuelta a la superficie", W2(M.BACK)], ["una capa opaca daría", `${f(M.T_ONE, 0)} K`]] },
  sunIn: { text: "La luz solar de onda corta atraviesa el aire hasta la superficie.", facts: () => [["absorbida, por m²", W2(M.S_ABS)]] },
  irPaths: { text: "Infrarrojo de onda larga: sube desde la superficie, se absorbe en el aire, se reemite en ambos sentidos. Un poco escapa directamente por la ventana.", facts: () => [["la superficie emite", W2(M.OUT_OBS)], ["llega al espacio", W2(M.S_ABS)]] },
  space: { text: "La parte superior de la atmósfera. En equilibrio, lo que sale aquí es igual a la luz solar absorbida.", facts: () => [['out', W2(M.S_ABS)]] },
  keeling: { text: "CO₂ medio anual en el Observatorio de Mauna Loa, Hawái, medido de forma continua desde 1958 (NOAA).", facts: s => [['year', `${M.enhYear(s.c).toFixed(0)}`], ['CO₂', `${M.co2At(M.enhYear(s.c)).toFixed(0)} ppm`]] },
  pre: { text: "El nivel antes de la industria, según burbujas de aire antiguo atrapadas en el hielo antártico.", facts: () => [['CO₂', `${M.CO2_PRE} ppm`], [`sube ${M.KEELING[M.KEELING.length - 1][0]}`, `${f(100 * M.CO2_RISE, 0)}%`]] },
  column: { text: "Una columna de aire. A medida que se acumula el CO₂, se absorbe más infrarrojo de la superficie y parte se reemite hacia abajo.", facts: s => [['CO₂', `${M.co2At(M.enhYear(s.c)).toFixed(0)} ppm`]] },
  thermo: { text: "La superficie se calienta hasta que el infrarrojo saliente vuelve a equilibrar la luz solar absorbida.", facts: () => [["e disminuye en 0.01", `T sube ${f(M.T_DROP - Ea.Tobs, 1)} K`]] },
};
