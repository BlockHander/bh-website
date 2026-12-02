// Chapter 6, page by page: dimensionless groups, models, and flow in pipes, laminar and turbulent, with the losses
// an engineer designs around. Text on the left page; on the right, the camera, the one lit thing and the readout.
// Numbers from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample, rows, f, sci, big } from '../charts.js';

const cam = (k, dist, { dx = 0, dy = 0, az = -12, el = 10 } = {}) => ({ target: [SPOT[k] + dx, dy, 0], az, el, dist: dist * 10 });
const ph = (k, s) => M.phase(k, s);
const S = M.SHIP, P = M.POI, T = M.TURB, N = M.MINOR;

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Análisis dimensional y flujo en tuberías", sub: "laminar o turbulento",
    body: `
      <p class="lede">En 1883, Osborne Reynolds hizo pasar agua de un tanque por una tubería de vidrio e introdujo en ella un fino filamento de colorante. A baja rapidez, el filamento corría recto por la tubería como un hilo. Más rápido, oscilaba. Aún más rápido, se deshacía y toda la tubería se coloreaba.</p>
      <p>Descubrió que lo que lo decide no es solo la rapidez, sino un grupo adimensional, que ahora se llama <b>número de Reynolds</b>:</p>
      <div class="eq">${tex(String.raw`\text{Re} = \frac{\rho V D}{\mu} = \frac{VD}{\nu}`)}</div>
      <p>el cociente entre las fuerzas de inercia y las viscosas. En una tubería circular el flujo suele ser</p>
      <ul>
        <li><b>laminar</b> por debajo de Re ≈ ${big(M.DYE.lam)}: capas suaves que se deslizan unas sobre otras;</li>
        <li><b>de transición</b> de ${big(M.DYE.lam)} a ${big(M.DYE.turb)}: ráfagas de turbulencia que van y vienen;</li>
        <li><b>turbulento</b> por encima de Re ≈ ${big(M.DYE.turb)}: remolinos caóticos que lo mezclan todo.</li>
      </ul>
      <p>Para agua en esta tubería de ${f(M.DYE.D * 100, 0)} cm, Re = ${big(M.DYE.lam)} con solo ${f(M.dyeV(M.DYE.lam) * 100, 1)} cm/s. Casi todos los flujos de agua y de aire en ingeniería son turbulentos.</p>`,
    cam: cam('reynolds', 1.7, { dx: -0.3, dy: 0.9, el: 8, az: -16 }), lit: 'dye', look: {}, scene: 'reynolds',
    fig: "El experimento del colorante de Reynolds",
  },
  {
    kicker: '6.1', title: "Análisis dimensional", sub: "el teorema Pi de Buckingham",
    body: `
      <p class="lede">La caída de presión a lo largo de una tubería depende de seis cosas: el diámetro <i>D</i>, la longitud ℓ, la rugosidad de la pared ε, la rapidez media <i>V</i>, y la ρ y la μ del fluido. Trazar Δ<i>p</i> en función de las seis por medio de experimentos requeriría millones de pruebas.</p>
      <p>El <b>teorema Pi de Buckingham</b> lo reduce. Una ecuación entre <i>k</i> variables construidas a partir de <i>r</i> dimensiones básicas puede reescribirse entre <i>k</i> − <i>r</i> grupos adimensionales. Aquí <i>k</i> = ${M.PI.vars} (Δ<i>p</i> y sus seis) y <i>r</i> = ${M.PI.dims} (masa, longitud, tiempo), así que hay ${M.piGroups()} grupos:</p>
      <div class="eq">${tex(String.raw`\frac{\Delta p}{\rho V^2} = \phi\!\left(\frac{\rho V D}{\mu},\ \frac{\ell}{D},\ \frac{\varepsilon}{D}\right)`)}</div>
      ${rows(['variable', 'dimensions'], [["Δp", "M L⁻¹ T⁻²"], ["D, ℓ, ε", 'L'], ['V', "L T⁻¹"], ['ρ', "M L⁻³"], ['μ', "M L⁻¹ T⁻¹"]])}
      <p>Para hallar un grupo, elige <i>r</i> variables repetidas (aquí ρ, <i>V</i>, <i>D</i>) y multiplica cada una de las otras variables por potencias de ellas hasta que todas las dimensiones se cancelen. Δ<i>p</i> se convierte en Δ<i>p</i>/ρ<i>V</i>², μ se convierte en Re y las longitudes se vuelven cocientes. Y como Δ<i>p</i> debe crecer en proporción a ℓ en una tubería larga, esto se reduce a una función de dos grupos: el factor de fricción <i>f</i>(Re, ε/<i>D</i>), que el resto del capítulo calcula.</p>`,
    cam: cam('pi', 1.45, { dy: 1.1, el: 8, az: -14 }), lit: 'vars', look: {}, scene: 'pi',
    fig: "Una tubería y de qué depende Δp",
  },
  {
    kicker: '6.2', title: "Modelos y semejanza", sub: "probar un barco en un canal",
    body: `
      <p class="lede">Los grupos son lo que hace posibles las pruebas con modelos. Si cada grupo Pi del modelo es igual al del prototipo, sus resultados se escalan exactamente: es la <b>semejanza</b>. Eso requiere la misma forma (semejanza geométrica) y los mismos números adimensionales.</p>
      <p>En un barco, lo que más importa son las olas que produce, y las rige el <b>número de Froude</b>, el cociente entre la inercia y la gravedad:</p>
      <div class="eq">${tex(String.raw`\text{Fr} = \frac{V}{\sqrt{g\ell}}`)}</div>
      <p>Un barco de ${S.L} m a ${S.V} m/s tiene Fr = ${f(M.Fr(S.V, S.L), 3)}. Un modelo a escala 1:${S.scale}, de ${f(M.modelL(), 0)} m de largo, lo iguala con <i>V</i> = ${S.V}/√${S.scale} = ${f(M.modelVFr(), 2)} m/s. Dibujados del mismo tamaño, los dos producen el mismo patrón de olas: las olas miden ${f(M.waveL(S.V), 0)} m y ${f(M.waveL(M.modelVFr()), 1)} m de longitud, en la misma proporción, 1:${S.scale}.</p>
      <p>Pero los números de Reynolds no coinciden: ${sci(M.shipRe(), 1)} para el barco, ${sci(M.modelRe(), 1)} para el modelo. Igualar Re en agua requeriría el modelo a ${f(M.modelVRe(), 0)} m/s. No se pueden cumplir ambos a la vez, así que los arquitectos navales igualan Fr y corrigen la resistencia por fricción por separado. La mayoría de las pruebas con modelos conviven con un compromiso así.</p>`,
    cam: cam('model', 1.55, { dy: 0.8, el: 22, az: -22 }), lit: 'shipmodel', look: {}, scene: 'model',
    fig: "Un barco y su modelo, dibujados del mismo tamaño",
  },
  {
    kicker: '6.3', title: "La región de entrada", sub: "hasta que el flujo está completamente desarrollado",
    body: `
      <p class="lede">El agua entra a una tubería desde un tanque con casi la misma rapidez en toda la sección. En la pared debe detenerse (no hay deslizamiento), así que una <b>capa límite</b> de fluido frenado crece hacia adentro desde la pared. El núcleo acelera para mantener igual <i>Q</i>.</p>
      <p>Donde las capas límite se encuentran en el centro, el perfil deja de cambiar: el flujo está <b>completamente desarrollado</b>. La distancia que requiere, la <b>longitud de entrada</b>, depende de Re:</p>
      <div class="eq">${tex(String.raw`\text{laminar:}\ \ \frac{\ell_e}{D} \approx 0.06\,\text{Re}`)}</div>
      <div class="eq">${tex(String.raw`\text{turbulent:}\ \ \frac{\ell_e}{D} \approx 4.4\,\text{Re}^{1/6}`)}</div>
      ${rows(["Re", 'flow', "ℓ_e / D"], [[1000, 'laminar'], [2000, 'laminar'], [1e4, 'turbulent'], [1e5, 'turbulent'], [1e6, 'turbulent']].map(([r, k]) => [big(r), k, f(k === 'laminar' ? M.entLam(r) : M.entTurb(r), 0)]))}
      <p>Una entrada laminar puede medir más de cien diámetros. Una turbulenta mide de 20 a 45 diámetros, y casi no crece con Re. Más allá, en una tubería recta, el perfil y el gradiente de presión permanecen iguales: el caso que desarrollan las páginas siguientes.</p>`,
    cam: cam('entrance', 1.5, { dx: -0.1, dy: 1.0, el: 6, az: -10 }), lit: 'profiles', look: {}, scene: 'entrance',
    fig: "Flujo que se desarrolla desde la entrada de una tubería",
  },
  {
    kicker: '6.4', title: "Flujo laminar en tuberías", sub: "Hagen–Poiseuille",
    body: `
      <p class="lede">En flujo laminar completamente desarrollado, cada capa se desliza a su propia rapidez constante. Si equilibras la presión sobre un cilindro de fluido con el esfuerzo cortante en su costado, el perfil es una parábola:</p>
      <div class="eq">${tex(String.raw`u(r) = 2V\left(1 - \frac{r^2}{R^2}\right)`)}</div>
      <p>El centro se mueve al doble de la rapidez media. Al integrar se obtiene el gasto, la ley de <b>Hagen–Poiseuille</b>, y con ella el factor de fricción:</p>
      <div class="eq">${tex(String.raw`Q = \frac{\pi D^4\,\Delta p}{128\,\mu\,\ell}`)}</div>
      <div class="eq">${tex(String.raw`f = \frac{64}{\text{Re}}`)}</div>
      <p><i>Q</i> varía como <i>D</i>⁴: si reduces a la mitad el diámetro de un tubo, con la misma caída de presión fluye una dieciseisava parte. Por eso importan tanto las arterias estrechadas.</p>
      <p>Aceite SAE 30 a ${P.V} m/s por un tubo de ${f(P.D * 100, 0)} cm y ${P.L} m de largo: Re = ${f(M.poiRe(), 1)}, laminar. Entonces <i>f</i> = 64/Re = ${f(M.poiF(), 3)} y Δ<i>p</i> = 32μℓ<i>V</i>/<i>D</i>² = ${f(M.poiDp() / 1000, 0)} kPa, o una pérdida de carga de ${f(M.poiHL(), 1)} m de aceite.</p>`,
    cam: cam('poiseuille', 1.45, { dy: 1.0, el: 8, az: -16 }), lit: 'sheet', look: {}, scene: 'poiseuille',
    fig: "Flujo laminar en un tubo",
  },
  {
    kicker: '6.5', title: "Flujo turbulento en tuberías", sub: "la ecuación de Darcy–Weisbach",
    body: `
      <p class="lede">En flujo turbulento, los remolinos llevan fluido rápido hacia la pared y fluido lento lejos de ella. Promediado en el tiempo, el perfil es mucho más plano que una parábola, con una caída pronunciada en una capa delgada junto a la pared. Un buen ajuste es la ley de potencia de un séptimo, <i>u</i> ∝ (1 − <i>r</i>/<i>R</i>)<sup>1/7</sup>, cuya rapidez en el centro es solo ${f(M.uTurb(0), 2)} <i>V</i>.</p>
      <p>El pronunciado gradiente en la pared implica un esfuerzo cortante alto y pérdidas altas. Sea cual sea el régimen, la pérdida de carga en una tubería recta se escribe con el <b>factor de fricción de Darcy</b> <i>f</i>:</p>
      <div class="eq">${tex(String.raw`h_L = f\,\frac{\ell}{D}\,\frac{V^2}{2g}`)}</div>
      <p>Agua a ${T.V} m/s en una tubería de acero comercial de ${f(T.D * 100, 0)} cm (ε = ${f(T.eps * 1000, 3)} mm): Re = ${big(M.turbRe(), 0)}, ε/<i>D</i> = ${sci(T.eps / T.D, 1)}, y la ecuación de Colebrook (en la página siguiente) da <i>f</i> = ${f(M.turbF(), 4)}. En ${T.L} m,</p>
      <div class="eq">${tex(String.raw`h_L = ${f(M.turbF(), 4)}\cdot\frac{${T.L}}{${T.D}}\cdot\frac{${T.V}^2}{2(9.81)} = ${f(M.turbHL(), 2)}\ \text{m}`)}</div>
      <p>una caída de presión de ${f(M.turbDp() / 1000, 1)} kPa. En flujo turbulento, <i>h<sub>L</sub></i> crece casi como <i>V</i>²; en flujo laminar, solo como <i>V</i>.</p>`,
    cam: cam('turbulent', 1.45, { dy: 1.0, el: 8, az: -16 }), lit: 'tprof', look: {}, scene: 'turbulent',
    fig: "Flujo turbulento en una tubería",
  },
  {
    kicker: '6.6', title: "El diagrama de Moody", sub: "el factor de fricción a partir de Re y la rugosidad",
    body: `
      <p class="lede">Para el flujo turbulento no hay una fórmula exacta para <i>f</i>. El ajuste estándar a los experimentos, de Colebrook (1939), es</p>
      <div class="eq">${tex(String.raw`\frac{1}{\sqrt f} = -2.0\log_{10}\!\left(\frac{\varepsilon/D}{3.7} + \frac{2.51}{\text{Re}\sqrt f}\right)`)}</div>
      <p>Tiene <i>f</i> en ambos lados, así que se resuelve por iteración, o se lee en su gráfica, el <b>diagrama de Moody</b> (1944). La fórmula de Haaland da <i>f</i> directamente, con un error de cerca del 2%: para la tubería de acero de 6.5 da ${f(M.haaland(M.turbRe(), T.eps / T.D), 4)} frente a ${f(M.turbF(), 4)}.</p>
      <p>El diagrama muestra tres cosas. A bajo Re, la línea laminar <i>f</i> = 64/Re. En flujo turbulento, cada curva baja con Re, mientras las asperezas de la pared quedan enterradas en la delgada capa viscosa. A alto Re esa capa se adelgaza por debajo de las asperezas, y <i>f</i> se nivela en un valor constante fijado solo por ε/<i>D</i>: flujo <b>completamente rugoso</b>.</p>
      ${rows(['pipe', "ε (mm)"], M.ROUGH.map(([n, e]) => [n, f(e * 1000, 4).replace(/0+$/, '').replace(/\.$/, '')]))}`,
    cam: cam('moody', 1.75, { dx: 0.2, dy: 2.0, el: 2, az: -4 }), lit: 'curves', look: {}, scene: 'moody',
    fig: "El diagrama de Moody",
  },
  {
    kicker: '6.7', title: "Pérdidas menores", sub: "entradas, curvas, válvulas y salidas",
    body: `
      <p class="lede">Cada accesorio agita el flujo y desperdicia algo de energía, que se escribe como un <b>coeficiente de pérdida</b> <i>K</i> por la carga de velocidad:</p>
      <div class="eq">${tex(String.raw`h_L = K\,\frac{V^2}{2g}`)}</div>
      ${rows(['fitting', 'K'], N.K.filter(([n], i) => N.K.findIndex(x => x[0] === n) === i).map(([n, k]) => [n, f(k, 2)]))}
      <p>La salida pierde una carga de velocidad completa: la energía cinética del chorro se disipa en el tanque. Agua a ${N.V} m/s (<i>V</i>²/2<i>g</i> = ${f(M.minorVh(), 3)} m) por ${N.L} m de tubería de acero de ${f(N.D * 100, 0)} cm (<i>f</i> = ${f(M.minorF(), 4)}):</p>
      <div class="eq">${tex(String.raw`h_L = \left(f\frac{\ell}{D} + \sum K\right)\frac{V^2}{2g}`)}</div>
      <div class="eq">${tex(String.raw`h_L = (${f(M.minorF() * N.L / N.D, 2)} + ${f(M.minorK(), 2)})(${f(M.minorVh(), 3)}) = ${f(M.minorTotal(), 2)}\ \text{m}`)}</div>
      <p>Los accesorios cuestan ${f(M.minorMinor(), 2)} m, el ${f(M.minorMinor() / M.minorTotal() * 100, 0)}% del total. Las pérdidas "menores" son menores solo en tuberías largas; en un tramo corto lleno de accesorios, como en un edificio, pueden dominar. Para que la gravedad impulse ${f(M.minorQ() * 1000, 1)} L/s aquí, la superficie del tanque superior debe estar ${f(M.minorTotal(), 2)} m por encima de la del inferior.</p>`,
    cam: cam('minor', 1.7, { dy: 1.2, el: 6, az: -10 }), lit: 'egl6', look: {}, scene: 'minor',
    fig: "Una tubería entre dos tanques",
  },
];

export const PLATES = {
  glass: { text: "El aparato de Reynolds: agua de un tanque en reposo hacia una tubería de vidrio, con la rapidez fijada por una válvula corriente abajo.", facts: () => [['D', `${f(M.DYE.D * 100, 0)} cm`], ["ν (agua, 20 °C)", `${sci(M.NU, 3)} m²/s`]] },
  dye: { text: "El filamento de colorante muestra el régimen: un hilo recto si es laminar, uno ondulante en la transición, una nube si es turbulento.", facts: s => { const re = M.dyeRe(ph('reynolds', s)); return [["Re", big(re, 0)], ['V', `${f(M.dyeV(re) * 100, 1)} cm/s`], ['regime', M.regime(re)]]; } },
  vars: { text: "Todo de lo que puede depender la caída de presión: la D, ℓ y ε de la tubería; la V del flujo; la ρ y μ del fluido.", facts: () => [["variables (con Δp)", `${M.PI.vars}`], ['dimensions', `${M.PI.dims}: M, L, T`], ["grupos Pi", `${M.piGroups()}`]] },
  taps: { text: "Dos piezómetros separados ℓ: la diferencia entre sus niveles de agua es la carga perdida entre ellos.", facts: () => [['Δp/ρV²', "φ(Re, ℓ/D, ε/D)"], ['h_L', "f (ℓ/D) V²/2g"]] },
  ship: { text: `El barco a tamaño real, dibujado a 1:${f(S.L / 2.4, 0)}.`, facts: () => [['length', `${S.L} m`], ['speed', `${S.V} m/s`], ["Fr", f(M.Fr(S.V, S.L), 3)], ["Re", sci(M.shipRe(), 1)]] },
  shipmodel: { text: "El modelo, dibujado a 1:2 para que coincida con el dibujo del barco. Mismo Fr, mismas olas; su agua también pasa √20 veces más rápido en este dibujo, así que una película suya se ralentiza √20 veces para que se vea bien.", facts: () => [['length', `${f(M.modelL(), 0)} m`], ["rapidez (Fr igualado)", `${f(M.modelVFr(), 2)} m/s`], ["Re", sci(M.modelRe(), 1)], ["rapidez para igual Re", `${f(M.modelVRe(), 0)} m/s`]] },
  epipe: { text: "Una tubería alimentada desde un tanque: el flujo entra con un perfil plano y se desarrolla a lo largo de la tubería.", facts: () => [["Re", big(M.ENT.Re)], ['ℓ_e', `${M.entLam(M.ENT.Re)} D`]] },
  bl: { text: "Los bordes de las capas límite (rojo): dentro de ellos, el arrastre de la pared ha frenado el flujo. Se encuentran en la longitud de entrada.", facts: () => [["ℓ_e/D laminar", "0.06 Re"], ["ℓ_e/D turbulento", "4.4 Re^(1/6)"]] },
  profiles: { text: "Perfiles de velocidad a lo largo de la tubería (esquemático): plano en la entrada, luego una capa lenta que crece cerca de la pared y, por último, la parábola.", facts: () => [["en la entrada", 'flat'], ["completamente desarrollado", "u_max = 2V"]] },
  lpipe: { text: "Aceite SAE 30 en un tubo de 2 cm: lo bastante viscoso para mantenerse laminar.", facts: () => [["Re", f(M.poiRe(), 1)], ['Q', `${f(M.poiQ() * 1e6, 0)} cm³/s`], ["Δp en 10 m", `${f(M.poiDp() / 1000, 0)} kPa`]] },
  lprof: { text: "La parábola: cero en la pared, el doble de la media en el centro.", facts: s => { const Vm = M.poiVAt(ph('poiseuille', s)); return [['V', `${f(Vm, 2)} m/s`], ['u_max', `${f(2 * Vm, 2)} m/s`]]; } },
  sheet: { text: "Una lámina plana de colorante, arrastrada por el perfil parabólico: el centro se adelanta, el borde se queda quieto.", facts: () => [["f = 64/Re", f(M.poiF(), 3)], ['h_L', `${f(M.poiHL(), 1)} m de aceite`]] },
  tpipe: { text: "Agua a 2 m/s en una tubería de acero comercial de 10 cm: claramente turbulento.", facts: () => [["Re", big(M.turbRe(), 0)], ['ε/D', sci(T.eps / T.D, 1)], ['f', f(M.turbF(), 4)]] },
  tprof: { text: "El perfil turbulento promediado en el tiempo (azul), más plano que la parábola laminar (gris) con la misma rapidez media.", facts: () => [["u_max / V (ley de 1/7)", f(M.uTurb(0), 3)], ["u_max / V (laminar)", '2']] },
  ghost: { text: "La parábola laminar con la misma rapidez media, para comparar.", facts: () => [["u_max / V", '2']] },
  tdye: { text: "Una lámina de colorante en flujo turbulento: se desplaza casi plana, con sus bordes desgarrados por remolinos que la mezclan a lo ancho de la tubería.", facts: () => [["h_L en 100 m", `${f(M.turbHL(), 2)} m`], ["Δp", `${f(M.turbDp() / 1000, 1)} kPa`]] },
  curves: { text: "f contra Re (escala logarítmica) para tuberías lisas y para ε/D de 0.0001 a 0.05, según Colebrook; la línea laminar a la izquierda.", facts: () => [["lisa, Re = 10⁵", f(M.colebrook(1e5, 0), 4)], ["ε/D = 0.001, Re = 10⁶", f(M.colebrook(1e6, 1e-3), 4)], ["ε/D = 0.05, completamente rugoso", f(M.colebrook(1e8, 0.05), 4)]] },
  point: { text: "Una tubería con ε/D = 0.001: laminar al principio, luego turbulenta, con f bajando hasta que el flujo es completamente rugoso.", facts: s => { const re = M.moodyRe(ph('moody', s)); return [["Re", sci(re, 2)], ['f', f(M.colebrook(re, 1e-3), 4)]]; } },
  tanks: { text: "La diferencia entre las superficies es la carga total perdida entre ellas.", facts: () => [["Δz", `${f(M.minorTotal(), 2)} m`], ['Q', `${f(M.minorQ() * 1000, 1)} L/s`]] },
  fittings: { text: "Una entrada de aristas vivas (K = 0.5), dos curvas (0.3 cada una), una válvula de compuerta abierta (0.15) y la salida (1.0).", facts: () => [['ΣK', f(M.minorK(), 2)], ['V²/2g', `${f(M.minorVh(), 3)} m`], ["pérdidas menores", `${f(M.minorMinor(), 2)} m`]] },
  egl6: { text: "La LEE baja un escalón en cada accesorio y tiene pendiente descendente a lo largo de la tubería por la fricción (dibujada a escala 0.6).", facts: () => [['friction', `${f(M.minorMajor(), 2)} m`], ['fittings', `${f(M.minorMinor(), 2)} m`], ['total', `${f(M.minorTotal(), 2)} m`]] },
};
