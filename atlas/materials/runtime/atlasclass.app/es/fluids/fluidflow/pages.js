// Chapter 4, page by page: fluid in motion, described as a field, held together by conservation of mass, and
// traded between pressure, speed and height by Bernoulli. Text on the left page; on the right, the camera, the one
// lit thing and the readout. Numbers from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';
import { rows, f, big } from '../charts.js';

const cam = (k, dist, { dx = 0, dy = 0, az = -12, el = 10 } = {}) => ({ target: [SPOT[k] + dx, dy, 0], az, el, dist: dist * 10 });
const ph = (k, s) => M.phase(k, s);
const B = M.BERN, N = M.NOZ, J = M.JET, E = M.EGL;
const kPa = (p, n = 1) => `${f(p / 1000, n)} kPa`;

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Campos de flujo y Bernoulli", sub: "el fluido en movimiento",
    body: `
      <p class="lede">Un fluido en movimiento no es un solo objeto con una sola velocidad. Cada punto tiene la suya, así que la mecánica de fluidos describe el flujo como un <b>campo de velocidades</b>: una velocidad en cada punto y en cada instante.</p>
      <div class="eq">${tex(String.raw`\mathbf V(x, y, z, t) = u\,\hat{\mathbf i} + v\,\hat{\mathbf j} + w\,\hat{\mathbf k}`)}</div>
      <p>La figura muestra agua que fluye directo hacia una pared y se desvía: <i>u</i> = <i>kx</i>, <i>v</i> = −<i>ky</i>, con <i>k</i> = ${M.K} s⁻¹. En el origen la velocidad es cero: es un <b>punto de estancamiento</b>. Nada aquí depende del tiempo, así que el flujo es <b>estacionario</b>.</p>
      <p>Una <b>línea de corriente</b> es una línea tangente en todas partes a la velocidad. A lo largo de una, d<i>y</i>/d<i>x</i> = <i>v</i>/<i>u</i> = −<i>y</i>/<i>x</i>, que al integrar da</p>
      <div class="eq">${tex(String.raw`xy = \text{constant}`)}</div>
      <p>una familia de hipérbolas. En flujo estacionario, las líneas de corriente también son las trayectorias que siguen las partículas: los puntos azules viajan sobre ellas, se frenan cerca de la pared y salen disparados hacia los lados.</p>`,
    cam: cam('field', 2.2, { dy: 2.1, el: 4, az: -6 }), lit: 'flow', look: {}, scene: 'field',
    fig: "Flujo hacia una pared",
  },
  {
    kicker: '4.1', title: "Seguir una partícula", sub: "Las vistas de Lagrange y de Euler",
    body: `
      <p class="lede">Hay dos maneras de observar un flujo. Seguir una partícula y registrar lo que le pasa (la vista <b>lagrangiana</b>), o quedarse en un punto y registrar lo que pasa por ahí (la vista <b>euleriana</b>). La mecánica de fluidos usa sobre todo la segunda, porque el campo es lo que se puede medir.</p>
      <p>La sonda en (2, 1) mide siempre la misma velocidad: el flujo es estacionario. Sin embargo, la partícula soltada en (${M.P41.x0}, ${M.P41.y0}) se frena desde ${f(Math.hypot(...M.vel(M.P41.x0, M.P41.y0)), 2)} m/s, da la vuelta y vuelve a acelerar. Acelera porque se <i>mueve</i> a lugares donde la velocidad es distinta. La aceleración de una partícula es la <b>derivada material</b> del campo:</p>
      <div class="eq">${tex(String.raw`\mathbf a = \underbrace{\frac{\partial \mathbf V}{\partial t}}_{\text{local}} + \underbrace{u\frac{\partial \mathbf V}{\partial x} + v\frac{\partial \mathbf V}{\partial y} + w\frac{\partial \mathbf V}{\partial z}}_{\text{convective}}`)}</div>
      <p>Aquí la parte local es cero y la parte convectiva no:</p>
      <div class="eq">${tex(String.raw`a_x = u\frac{\partial u}{\partial x} = k^2x`)}</div>
      <div class="eq">${tex(String.raw`a_y = v\frac{\partial v}{\partial y} = k^2y`)}</div>
      <p>En la sonda, |<b>a</b>| = <i>k</i>²√5 = ${f(Math.hypot(...M.accelAt(2, 1)), 3)} m/s². Flujo estacionario no significa flujo sin aceleración.</p>`,
    cam: cam('accel', 1.9, { dx: 0.2, dy: 2.1, el: 4, az: -8 }), lit: 'particle', look: {}, scene: 'accel',
    fig: "Una partícula y una sonda",
  },
  {
    kicker: '4.2', title: "Conservación de la masa", sub: "lo que entra es lo que sale",
    body: `
      <p class="lede">La masa no se crea ni se destruye, así que en flujo estacionario por una tubería, la masa que pasa por cada sección cada segundo es la misma. Para un líquido, cuya densidad no cambia, el gasto volumétrico también es el mismo:</p>
      <div class="eq">${tex(String.raw`\dot m = \rho A_1V_1 = \rho A_2V_2`)}</div>
      <div class="eq">${tex(String.raw`Q = A_1V_1 = A_2V_2`)}</div>
      <p>donde <i>V</i> es la velocidad promedio a través de la sección. El agua entra a la tobera a ${f(N.V1, 0)} m/s por una tubería de ${f(N.D1 * 100, 0)} cm:</p>
      <div class="eq">${tex(String.raw`Q = \tfrac{\pi}{4}(${N.D1})^2(${f(N.V1, 0)}) = ${f(M.nozQ() * 1000, 2)}\ \text{L/s}`)}</div>
      <div class="eq">${tex(String.raw`V_2 = V_1\left(\frac{D_1}{D_2}\right)^2 = ${f(M.nozV2(), 0)}\ \text{m/s}`)}</div>
      <p>Reducir el diámetro a la mitad reduce el área a la cuarta parte, así que el agua debe ir cuatro veces más rápido. El gasto másico es ρ<i>Q</i> = ${f(M.nozMdot(), 1)} kg/s, en cada sección.</p>
      <p>Observa los puntos: cada rebanada de agua entre dos de ellos contiene el mismo volumen, así que las rebanadas se estiran al entrar en el extremo estrecho. Por eso el agua sale disparada cuando pones el pulgar sobre una manguera.</p>`,
    cam: cam('continuity', 1.25, { dy: 0.9, el: 10, az: -14 }), lit: 'nozzle', look: {}, scene: 'continuity',
    fig: "Agua a través de una tobera",
  },
  {
    kicker: '4.3', title: "La ecuación de Bernoulli", sub: "presión, rapidez y altura, intercambiadas",
    body: `
      <p class="lede">Aplica la segunda ley de Newton a una partícula que se mueve a lo largo de una línea de corriente, sin fricción: las únicas fuerzas son la presión y el peso. Al integrar a lo largo de la línea de corriente, para flujo estacionario e incompresible,</p>
      <div class="eq">${tex(String.raw`p + \tfrac12\rho V^2 + \gamma z = \text{constant}`)}</div>
      <p>a lo largo de una línea de corriente. Dividido entre γ, cada término es una altura, una <b>carga</b>: carga de presión <i>p</i>/γ, carga de velocidad <i>V</i>²/2<i>g</i> y elevación <i>z</i>. Su suma, la carga total, se mantiene igual.</p>
      <p>La tubería se estrecha de ${f(B.D1 * 100, 0)} cm a ${f(B.D2 * 100, 0)} cm mientras sube ${B.z2} m. En 1, <i>p</i> = ${kPa(B.p1, 0)} y <i>V</i> = ${B.V1} m/s; la continuidad da <i>V</i><sub>2</sub> = ${f(M.bernV2(), 0)} m/s, y Bernoulli da</p>
      <div class="eq">${tex(String.raw`p_2 = p_1 + \tfrac12\rho\,(V_1^2 - V_2^2) - \gamma\,\Delta z`)}</div>
      <p>que resulta en ${kPa(M.bernP2(), 1)}. En cargas:</p>
      ${rows(['', 'z', 'p/γ', 'V²/2g', 'total'], [[1, 0, B.p1, B.V1], [2, B.z2, M.bernP2(), M.bernV2()]].map(([i, z, p, V]) => [`station ${i}`, `${f(z, 2)} m`, `${f(p / M.GAMMA, 2)} m`, `${f(V * V / (2 * M.G), 2)} m`, `${f(M.head(p, V, z), 2)} m`]))}
      <p>De los ${f((B.p1 - M.bernP2()) / 1000, 1)} kPa que cae la presión, ${f(M.GAMMA * B.z2 / 1000, 1)} kPa pagan la subida y ${f(M.RHO * (M.bernV2() ** 2 - B.V1 ** 2) / 2000, 1)} kPa la rapidez. Bernoulli es tan bueno como sus supuestos: flujo estacionario, incompresible, sin fricción y a lo largo de una sola línea de corriente.</p>`,
    cam: cam('bernoulli', 2.1, { dx: 0.2, dy: 2.0, el: 6, az: -14 }), lit: 'heads', look: {}, scene: 'bernoulli',
    fig: "Una tubería que se estrecha mientras sube",
  },
  {
    kicker: '4.4', title: "Presión estática, dinámica y de estancamiento", sub: "medir la rapidez con un tubo",
    body: `
      <p class="lede">Donde una línea de corriente llega a la nariz de un cuerpo, el fluido se detiene. Bernoulli entre un punto corriente arriba y ese punto de estancamiento, a la misma altura, da</p>
      <div class="eq">${tex(String.raw`\underbrace{p_3}_{\text{stagnation}} = \underbrace{p}_{\text{static}} + \underbrace{\tfrac12\rho V^2}_{\text{dynamic}}`)}</div>
      <p>Un <b>tubo de Pitot estático</b> mide ambas: el orificio 3 en su nariz da de frente al flujo y siente la presión de estancamiento; los orificios 4 de su costado son paralelos al flujo y sienten la presión estática. Su diferencia da la rapidez:</p>
      <div class="eq">${tex(String.raw`V = \sqrt{\frac{2(p_3 - p_4)}{\rho}}`)}</div>
      <p>En aire a ${M.PITOT.V} m/s (ρ = ${M.RHO_AIR} kg/m³), ½ρ<i>V</i>² = ${f(M.dynP(M.PITOT.V), 0)} Pa, lo que eleva un manómetro de agua ${f(M.manoH(M.PITOT.V) * 1000, 1)} mm. La lectura varía como <i>V</i>²: a ${f(M.PITOT.V / 2, 1)} m/s es la cuarta parte de alta. Todo avión comercial lleva tubos de Pitot para medir su velocidad aérea.</p>
      ${rows(['airspeed', '½ρV²', "columna de agua"], [10, 20, 30].map(v => [`${v} m/s`, `${f(M.dynP(v), 0)} Pa`, `${f(M.manoH(v) * 1000, 1)} mm`]))}`,
    cam: cam('pitot', 1.15, { dx: 0.1, dy: 1.45, el: 6, az: -14 }), lit: 'pitot', look: {}, scene: 'pitot',
    fig: "Un tubo de Pitot estático en una corriente de aire",
  },
  {
    kicker: '4.5', title: "Chorros libres", sub: "Torricelli y la vena contracta",
    body: `
      <p class="lede">Agua que sale de un tanque por un orificio pequeño, ${J.h} m bajo la superficie: toma una línea de corriente desde la superficie (en reposo, atmosférica) hasta el chorro (atmosférico). La presión se cancela y la altura se convierte en rapidez:</p>
      <div class="eq">${tex(String.raw`V = \sqrt{2gh} = ${f(M.jetV(), 2)}\ \text{m/s}`)}</div>
      <p>la rapidez de una piedra soltada desde la misma altura (Torricelli, 1643). Una vez fuera, el chorro está a presión atmosférica en todas partes, así que cada gota es un proyectil. Desde ${J.yh} m de altura cae durante ${f(M.jetFlight(), 3)} s y aterriza a ${f(M.jetRange(), 2)} m de distancia: 2√(<i>hy</i>).</p>
      <p>El gasto no es simplemente el área del orificio por <i>V</i>. Las líneas de corriente no pueden doblar bruscamente en un orificio de bordes afilados, así que el chorro sigue estrechándose justo afuera, hasta la <b>vena contracta</b>, de cerca del ${f(J.Cc * 100, 0)}% del área del orificio. Con <i>A</i>√(2<i>gh</i>) = ${f(M.jetQideal() * 1000, 2)} L/s y <i>C<sub>c</sub></i> = ${J.Cc},</p>
      <div class="eq">${tex(String.raw`Q = C_c\,A\sqrt{2gh} = ${f(M.jetQ() * 1000, 2)}\ \text{L/s}`)}</div>`,
    cam: cam('jet', 1.9, { dx: 0.9, dy: 1.5, el: 6, az: -10 }), lit: 'jet', look: {}, scene: 'jet',
    fig: "Un chorro desde un tanque",
  },
  {
    kicker: '4.6', title: "Medidores de flujo", sub: "el medidor Venturi",
    body: `
      <p class="lede">Estrecha una tubería suavemente hasta una garganta y ábrela de nuevo. El agua acelera en la garganta, así que su presión baja. Mide la caída, y la continuidad más Bernoulli dan el gasto, con β = <i>D</i><sub>2</sub>/<i>D</i><sub>1</sub>:</p>
      <div class="eq">${tex(String.raw`Q = A_2\sqrt{\frac{2(p_1 - p_2)}{\rho\,(1 - \beta^4)}}`)}</div>
      <p>Este medidor pasa de ${f(M.VEN.D1 * 100, 0)} cm a una garganta de ${f(M.VEN.D2 * 100, 1)} cm (β = ${f(M.beta(), 1)}). Una caída de ${kPa(M.VEN.dp, 0)} significa</p>
      <div class="eq">${tex(String.raw`V_2 = \sqrt{\frac{2(${big(M.VEN.dp)})}{${M.RHO}(${f(1 - M.beta() ** 4, 4)})}} = ${f(M.venQ() / M.area(M.VEN.D2), 2)}\ \text{m/s}`)}</div>
      <p>en la garganta, así que <i>Q</i> = <i>A</i><sub>2</sub><i>V</i><sub>2</sub> = ${f(M.venQ() * 1000, 1)} L/s. Un tubo en U con mercurio a través del medidor muestra la caída como Δ<i>h</i> = (<i>p</i><sub>1</sub> − <i>p</i><sub>2</sub>)/[γ(SG<sub>Hg</sub> − 1)] = ${f(M.venHg(M.VEN.dp) * 1000, 0)} mm. La caída de presión varía como <i>Q</i>², así que la mitad del gasto marca la cuarta parte de la caída.</p>
      <p>Un medidor real marca un poco de más, porque se ignora la fricción; un coeficiente de descarga cercano a 0.98 lo corrige. El difusor suave después de la garganta recupera la mayor parte de la presión, y por eso un Venturi desperdicia mucha menos energía que una placa de orificio simple.</p>`,
    cam: cam('venturi', 1.4, { dy: 1.05, el: 8, az: -12 }), lit: 'venturi', look: {}, scene: 'venturi',
    fig: "Un medidor Venturi con un tubo en U de mercurio",
  },
  {
    kicker: '4.7', title: "Líneas de energía y de gradiente hidráulico", sub: "Bernoulli dibujado como una imagen",
    body: `
      <p class="lede">Grafica la carga total a lo largo de una tubería y obtienes la <b>línea de energía</b> (LEE). Si omites la carga de velocidad, obtienes la <b>línea de gradiente hidráulico</b> (LEH): la altura a la que subiría el agua en un tubo conectado a la tubería.</p>
      <div class="eq">${tex(String.raw`\text{EGL} = \frac p\gamma + \frac{V^2}{2g} + z`)}</div>
      <div class="eq">${tex(String.raw`\text{HGL} = \frac p\gamma + z`)}</div>
      <p>Sin fricción, la LEE es plana a la altura de la superficie del depósito, ${E.H} m. La tobera, ${f(E.H - E.z, 0)} m por debajo, fija la rapidez: <i>V</i><sub>chorro</sub> = √(2<i>g</i>·${f(E.H - E.z, 0)}) = ${f(M.eglVexit(), 2)} m/s, así que en la tubería de ${f(E.D * 100, 0)} cm <i>V</i> = ${f(M.eglVpipe(), 2)} m/s y</p>
      <div class="eq">${tex(String.raw`\text{HGL} = ${E.H} - \frac{${f(M.eglVpipe(), 3)}^2}{2(9.81)} = ${f(M.hglPipe(), 2)}\ \text{m}`)}</div>
      <p>Los tubos a lo largo de la tubería se llenan todos hasta esa línea. En la salida de la tobera la presión es atmosférica, así que la LEH baja hasta el propio chorro.</p>
      <p>Donde la tubería sube por encima de la LEH, la presión interior es menor que la atmosférica. Si sube lo suficiente, llega a la presión de vapor (${f(M.PV / 1000, 2)} kPa a 20 °C): el agua hierve, es la <b>cavitación</b>. Aquí eso requeriría una joroba a ${f(M.liftLimit(), 1)} m sobre el nivel de referencia, ${f(M.liftLimit() - M.hglPipe(), 1)} m sobre la LEH. El capítulo 6 añade la fricción, que inclina ambas líneas hacia abajo.</p>`,
    cam: cam('egl', 1.9, { dx: -0.2, dy: 1.4, el: 6, az: -12 }), lit: 'lines', look: {}, scene: 'egl',
    fig: "Un depósito que se vacía por una tobera",
  },
];

export const PLATES = {
  flow: { text: "Líneas de corriente de u = kx, v = −ky: las hipérbolas xy = C. Donde se juntan, el flujo es rápido; cerca del punto de estancamiento se separan y el flujo se frena.", facts: () => [['k', `${M.K} s⁻¹`], ["rapidez en (2, 1)", `${f(Math.hypot(...M.vel(2, 1)), 3)} m/s`], ["rapidez en (0, 0)", "0 (estancamiento)"]] },
  vfield: { text: "Una flecha en cada punto del campo: su dirección es la de la velocidad y su longitud, la rapidez. El campo, no una partícula en particular, es la descripción.", facts: () => [['u', 'kx'], ['v', '−ky'], ['speed', "k√(x² + y²)"]] },
  particle: { text: "La velocidad de la partícula (azul) y su aceleración (roja). Su trayectoria es una línea de corriente, porque el flujo es estacionario.", facts: s => { const [x, y] = M.path(M.P41.x0, M.P41.y0, M.p41t(ph('accel', s))); return [['position', `(${f(x, 2)}, ${f(y, 2)})`], ['speed', `${f(Math.hypot(...M.vel(x, y)), 3)} m/s`], ['acceleration', `${f(Math.hypot(...M.accelAt(x, y)), 3)} m/s²`]]; } },
  probe: { text: "Un punto fijo en el campo. Lo que pasa por él cambia partícula a partícula, pero su lectura de velocidad nunca cambia: ∂V/∂t = 0.", facts: () => [['velocity', `(${f(M.vel(2, 1)[0], 2)}, ${f(M.vel(2, 1)[1], 2)}) m/s`], ['∂V/∂t', '0'], ["a de lo que pasa", `${f(Math.hypot(...M.accelAt(2, 1)), 3)} m/s²`]] },
  nozzle: { text: "El mismo volumen por segundo por cada sección, así que la rapidez varía como 1/D². La figura está dibujada 6 veces más grande que el tamaño real.", facts: () => [['Q', `${f(M.nozQ() * 1000, 2)} L/s`], ['V₁', `${f(N.V1, 1)} m/s`], ['V₂', `${f(M.nozV2(), 1)} m/s`], ['ṁ', `${f(M.nozMdot(), 2)} kg/s`]] },
  bpipe: { text: "La tubería sube 3 m (dibujados al natural) mientras su diámetro (dibujado 3 veces más grande) se reduce a la mitad. La rapidez aumenta 4 veces; la presión baja para pagar ambas cosas.", facts: () => [['V₁', `${B.V1} m/s`], ['V₂', `${f(M.bernV2(), 1)} m/s`], ['p₁', kPa(B.p1, 0)], ['p₂', kPa(M.bernP2(), 1)]] },
  heads: { text: "Cada barra apila la elevación (oscuro), la carga de presión (papel) y la carga de velocidad (azul). Las barras difieren, pero sus extremos superiores quedan sobre una misma línea roja.", facts: () => [["carga total en 1", `${f(M.head(B.p1, B.V1, 0), 2)} m`], ["carga total en 2", `${f(M.head(M.bernP2(), M.bernV2(), B.z2), 2)} m`], ["V²/2g en 2", `${f(M.bernV2() ** 2 / (2 * M.G), 2)} m`]] },
  pitot: { text: "El aire se detiene en la nariz (rojo): su presión es la presión estática más ½ρV². Los orificios laterales ven el aire deslizarse, a presión estática.", facts: s => { const V = M.pitotSpeedAt(ph('pitot', s)); return [['airspeed', `${f(V, 1)} m/s`], ['½ρV²', `${f(M.dynP(V), 0)} Pa`], ["ρ del aire", `${M.RHO_AIR} kg/m³`]]; } },
  pmano: { text: "El manómetro está conectado a los orificios 3 y 4. Su agua se eleva h más del lado estático, con γh = p₃ − p₄. La columna está dibujada 5 veces más grande.", facts: s => { const V = M.pitotSpeedAt(ph('pitot', s)); return [["p₃ − p₄", `${f(M.dynP(V), 0)} Pa`], ['h', `${f(M.manoH(V) * 1000, 1)} mm`], ["V = √(2Δp/ρ)", `${f(M.speedFromDp(M.dynP(V)), 1)} m/s`]]; } },
  tankj: { text: "La superficie está en reposo y a presión atmosférica. Su carga total, h sobre el orificio, se convierte toda en rapidez en el orificio.", facts: () => [["carga h", `${J.h} m`], ['hole', `${f(J.d * 100, 0)} cm`], ["altura del orificio", `${J.yh} m`]] },
  jet: { text: "Un chorro libre: presión atmosférica dentro y fuera, así que solo la gravedad actúa sobre cada gota y el chorro es una parábola.", facts: () => [['V', `${f(M.jetV(), 2)} m/s`], ["tiempo de vuelo", `${f(M.jetFlight(), 3)} s`], ['range', `${f(M.jetRange(), 2)} m`], ["Q (C_c = 0.61)", `${f(M.jetQ() * 1000, 2)} L/s`]] },
  venturi: { text: "Una contracción suave hasta una garganta y una expansión lenta de regreso. El flujo se acelera 4 veces en la garganta (β = 0.5); la presión ahí baja.", facts: s => { const Q = M.venQAt(ph('venturi', s)); return [['Q', `${f(Q * 1000, 1)} L/s`], ['V₁', `${f(Q / M.area(M.VEN.D1), 2)} m/s`], ['V₂', `${f(Q / M.area(M.VEN.D2), 2)} m/s`], ["p₁ − p₂", kPa(M.venDp(Q), 1)]]; } },
  vmano: { text: "Mercurio (oscuro) bajo el agua: la rama de la garganta queda más alta, porque la presión en la garganta es menor. Su altura está dibujada 3 veces más grande.", facts: s => { const Q = M.venQAt(ph('venturi', s)); return [["p₁ − p₂", kPa(M.venDp(Q), 1)], ["Δh del mercurio", `${f(M.venHg(M.venDp(Q)) * 1000, 0)} mm`], ["SG del mercurio", f(M.RHO_HG / M.RHO, 2)]]; } },
  epipe: { text: `Una tubería de ${f(E.D * 100, 0)} cm que termina en una tobera de ${f(E.d * 100, 0)} cm. Los tubos conectados a ella son piezómetros: cada uno se llena hasta la carga de presión de la tubería.`, facts: () => [["V en la tubería", `${f(M.eglVpipe(), 2)} m/s`], ["V en la tobera", `${f(M.eglVexit(), 2)} m/s`], ['Q', `${f(M.eglQ() * 1000, 1)} L/s`]] },
  lines: { text: "La LEE (roja) es la carga total; la LEH (azul) queda V²/2g por debajo. Donde la tubería acelera el flujo, la separación entre ellas crece.", facts: () => [['EGL', `${E.H} m`], ["LEH en la tubería", `${f(M.hglPipe(), 2)} m`], ["carga de presión en la tubería", `${f(M.hglPipe() - E.z, 2)} m`], ["cavitación por encima", `${f(M.liftLimit(), 1)} m`]] },
};
