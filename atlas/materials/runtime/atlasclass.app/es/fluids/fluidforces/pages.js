// Chapter 3, page by page: the forces still water puts on walls, gates and floating things, and water that moves
// as a solid. Text on the left page; on the right, the camera, the one lit thing and the readout. Numbers from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';
import { rows, f, big } from '../charts.js';

const cam = (k, dist, { dx = 0, dy = 0, az = -12, el = 10 } = {}) => ({ target: [SPOT[k] + dx, dy, 0], az, el, dist: dist * 5 });
const kN = (F, n = 1) => `${f(F / 1000, n)} kN`;
const ph = (k, s) => M.phase(k, s);
const Q = M.GATE, R = M.ARC.R;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Fuerzas sobre superficies y flotación", sub: "sumar la presión",
    body: `
      <p class="lede">El capítulo 2 dio la presión en cada punto del agua en reposo. Un ingeniero que diseña una presa, una compuerta o un casco necesita el total: una sola fuerza, qué tan grande es y dónde actúa.</p>
      <p>En un muro vertical de ${M.WALL.b} m de ancho que contiene agua de ${M.WALL.H} m de profundidad, la presión crece de cero en la superficie a γ<i>H</i> = ${f(M.GAMMA * M.WALL.H / 1000, 1)} kPa en el fondo. Dibujada con flechas, forma un triángulo: el <b>prisma de presión</b>. Su volumen es la fuerza, y la fuerza actúa a través de su centroide:</p>
      <div class="eq">${tex(String.raw`F_R = \tfrac12(\gamma H)(H)(b) = ${f(M.wallF() / 1000, 1)}\ \text{kN}`)}</div>
      <p>El centroide de un triángulo está a un tercio de la altura desde su extremo ancho, así que <i>F<sub>R</sub></i> actúa ${f(M.WALL.H / 3, 0)} m por encima del fondo, ${f(M.wallYR(M.WALL.H), 0)} m por debajo de la superficie. La fuerza crece con el <i>cuadrado</i> de la profundidad: el doble de agua, cuatro veces la fuerza, y por eso las presas son más gruesas en la base.</p>
      <p>La atmósfera se deja fuera porque empuja ambos lados del muro y se cancela: todas las presiones de este capítulo son manométricas.</p>`,
    cam: cam('prism', 3.4, { dy: 1.4, dx: -0.6, az: -28, el: 12 }), lit: 'prismP', look: {}, scene: 'prism',
    fig: "Un muro y su prisma de presión",
  },
  {
    kicker: '3.1', title: "Fuerza sobre una superficie plana", sub: "F = γ h_c A",
    body: `
      <p class="lede">Para cualquier superficie plana, a cualquier ángulo, suma <i>p dA</i> = γ<i>h dA</i> sobre ella. La integral de <i>h dA</i> es el área por la profundidad de su centroide, así que la respuesta es simple:</p>
      <div class="eq">${tex(String.raw`F_R = \gamma\,h_c\,A`)}</div>
      <p>La magnitud es la presión en el centroide por el área, sin importar la forma ni la inclinación. La dirección es normal a la superficie.</p>
      <p>La compuerta mide ${Q.L} m por ${Q.b} m en un muro con una pendiente de ${Q.theta}°, con su borde superior a ${Q.y1} m pendiente abajo. Su centroide está a ${f(M.gateYc(), 2)} m pendiente abajo, así que</p>
      <div class="eq">${tex(String.raw`h_c = ${f(M.gateYc(), 2)}\sin ${Q.theta}^\circ = ${f(M.gateHc(), 3)}\ \text{m}, \qquad F_R = ${big(M.GAMMA)}(${f(M.gateHc(), 3)})(${f(M.gateA(), 1)}) = ${f(M.gateF() / 1000, 1)}\ \text{kN}`)}</div>
      <p>Cuando el nivel del agua sube y baja, <i>h<sub>c</sub></i> lo sigue uno a uno, y la fuerza también.</p>`,
    cam: cam('plane', 3.2, { dy: 1.7, dx: -1.2, az: -26, el: 12 }), lit: 'gate', look: {}, scene: 'plane',
    fig: "Una compuerta inclinada",
  },
  {
    kicker: '3.2', title: "El centro de presión", sub: "dónde actúa la fuerza",
    body: `
      <p class="lede">La fuerza no está en el centroide. La presión crece con la profundidad, así que la parte inferior de una superficie recibe un empuje mayor, y la resultante actúa más abajo, en el <b>centro de presión</b>. Al equilibrar los momentos respecto a la línea de la superficie se obtiene</p>
      <div class="eq">${tex(String.raw`y_R = y_c + \frac{I_{xc}}{y_c A}`)}</div>
      <p>donde <i>y</i> se mide a lo largo del plano de la superficie desde la superficie libre e <i>I<sub>xc</sub></i> es el segundo momento del área respecto a un eje horizontal que pasa por su centroide (<i>bh</i>³/12 para un rectángulo).</p>
      ${rows(["parte superior de la compuerta", 'y_c', 'y_R', "y_R − y_c"], [0, 0.5, 1.5, 3].map(d => [`${f(d, 1)} m hacia abajo`, `${f(M.copYc(d), 2)} m`, `${f(M.copYR(d), 3)} m`, `${f((M.copYR(d) - M.copYc(d)) * 100, 1)} cm`]))}
      <p>Una compuerta de ${M.COP.h} m en la superficie tiene su centro de presión a dos tercios de la profundidad. Si la bajas, la presión sobre ella se vuelve más uniforme: la separación se cierra, como 1/<i>y<sub>c</sub></i>. Para la compuerta inclinada de 3.1, <i>y<sub>R</sub></i> = ${f(M.gateYR(), 3)} m pendiente abajo, ${f((M.gateYR() - M.gateYc()) * 100, 1)} cm por debajo de su centroide.</p>`,
    cam: cam('cop', 3.4, { dy: 2.4, dx: -0.4, az: -22, el: 6 }), lit: 'gate2', look: {}, scene: 'cop',
    fig: "Una compuerta que se hunde más",
  },
  {
    kicker: '3.3', title: "Superficies curvas", sub: "dividir la fuerza en dos partes",
    body: `
      <p class="lede">En una superficie curva las flechas de presión apuntan en todas direcciones, así que se suman por partes. Dibuja un cuerpo libre del agua que toca la superficie y equilíbralo:</p>
      <ul>
        <li>La <b>parte horizontal</b> <i>F<sub>H</sub></i> es igual a la fuerza sobre la proyección vertical de la superficie: un rectángulo plano de ${R} m × ${M.ARC.b} m, ${kN(M.arcFH(), 2)}.</li>
        <li>La <b>parte vertical</b> <i>F<sub>V</sub></i> es igual al peso del agua sobre la superficie, hasta la superficie libre: un cuarto de círculo de agua, γ(π<i>R</i>²/4)<i>b</i> = ${kN(M.arcFV(), 2)}.</li>
      </ul>
      <div class="eq">${tex(String.raw`F_R = \sqrt{F_H^2 + F_V^2} = ${f(M.arcF() / 1000, 1)}\ \text{kN}, \qquad \tan\theta = \frac{F_V}{F_H} \Rightarrow \theta = ${f(M.arcAngle() * 180 / Math.PI, 1)}^\circ`)}</div>
      <p>Para una compuerta circular hay un atajo para saber dónde actúa: cada flecha de presión apunta a lo largo de un radio, así que la resultante pasa por el centro del círculo. Por eso las compuertas curvas (Tainter) de los vertedores giran sobre un pasador en su centro: el empuje del agua no produce momento respecto a él.</p>`,
    cam: cam('curved', 3.6, { dy: 1.4, dx: -0.4, az: -18, el: 8 }), lit: 'comps', look: {}, scene: 'curved',
    fig: "Una compuerta de cuarto de círculo",
  },
  {
    kicker: '3.4', title: "Flotación", sub: "Principio de Arquímedes",
    body: `
      <p class="lede">Cada superficie de un cuerpo sumergido recibe el empuje de la presión, y el fondo está más profundo que la parte superior, así que el empuje total es hacia arriba. Su magnitud es exactamente el peso del fluido que el cuerpo desplaza:</p>
      <div class="eq">${tex(String.raw`F_B = \gamma V_\text{displaced}`)}</div>
      <p>y actúa a través del centroide del volumen desplazado, el <b>centro de flotación</b>. (Imagina el cuerpo reemplazado por agua: esa agua flotaría en su lugar, así que la presión que la rodea debe sostener exactamente su peso.)</p>
      <p>La esfera de concreto mide ${f(M.BALL.r * 200, 0)} cm de diámetro: ${f(M.ballV(), 4)} m³, con un peso de ${f(M.ballW(), 0)} N. Totalmente sumergida, desplaza ${f(M.ballV() * M.RHO_W, 1)} kg de agua, así que <i>F<sub>B</sub></i> = ${f(M.buoyF(2 * M.BALL.r), 0)} N y el cable soporta solo ${f(M.tension(2 * M.BALL.r), 0)} N, el ${f(M.tension(2 * M.BALL.r) / M.ballW() * 100, 0)}% de su peso.</p>
      <p>Parcialmente sumergida, el volumen desplazado es un casquete esférico, π<i>s</i>²(3<i>r</i> − <i>s</i>)/3 para una profundidad <i>s</i>, y la fuerza de flotación crece despacio, luego rápido y luego despacio otra vez. Una vez totalmente sumergida, deja de crecer: la profundidad no importa.</p>`,
    cam: cam('buoy', 2.6, { dy: 1.0, el: 8 }), lit: 'sphere', look: {}, scene: 'buoy',
    fig: "Una esfera que se baja al agua",
  },
  {
    kicker: '3.5', title: "Estabilidad", sub: "por qué algunas cosas flotan derechas",
    body: `
      <p class="lede">Un cuerpo flotante está en equilibrio cuando su peso, que pasa por el centro de gravedad G, y la fuerza de flotación, que pasa por el centro de flotación B, son iguales y están en una misma línea vertical. Que sea <i>estable</i> depende de lo que ocurra cuando se inclina.</p>
      <p>Si escoras la caja, el agua que desplaza cambia de forma: más del lado bajo, menos del lado alto, así que B se mueve hacia el lado bajo. La línea de la fuerza de flotación cruza ahora el eje central en el <b>metacentro</b> M. Si M está por encima de G, el peso y la flotación forman un par que hace volver la caja a la posición vertical.</p>
      <div class="eq">${tex(String.raw`\overline{GM} = \overline{KB} + \frac{I}{V} - \overline{KG}`)}</div>
      <p>donde <i>I</i> es el segundo momento del área de la línea de flotación respecto al eje de balanceo y <i>V</i> el volumen desplazado. Para esta caja, de ${M.BARGE.B} m de ancho y flotando a ${f(M.draft(), 1)} m de profundidad: <i>BM</i> = <i>B</i>²/(12<i>d</i>) = ${f(M.BM(), 3)} m, <i>KB</i> = ${f(M.KB(), 2)} m, <i>KG</i> = ${f(M.KG(), 2)} m, así que <i>GM</i> = ${f(M.GM(), 3)} m: estable.</p>
      <p>Una línea de flotación ancha hace que <i>I</i> sea grande: por eso una balsa es difícil de volcar y un tronco rueda con facilidad.</p>`,
    cam: cam('stability', 2.6, { dy: 1.3, el: 4, az: -6 }), lit: 'barge', look: {}, scene: 'stability',
    fig: "Una caja flotante, balanceándose",
  },
  {
    kicker: '3.6', title: "Movimiento de cuerpo rígido: aceleración", sub: "una superficie libre inclinada",
    body: `
      <p class="lede">La estática de fluidos también cubre el fluido que se mueve sin cizallarse: todas las partículas con la misma aceleración, como si estuvieran congeladas. Entonces la segunda ley de Newton para un elemento de fluido reemplaza al equilibrio hidrostático:</p>
      <div class="eq">${tex(String.raw`\frac{\partial p}{\partial x} = -\rho a_x, \qquad \frac{\partial p}{\partial z} = -\rho(g + a_z)`)}</div>
      <p>Las líneas de presión constante, incluida la superficie libre, se inclinan hasta ser perpendiculares a la gravedad efectiva <b>g</b> − <b>a</b>:</p>
      <div class="eq">${tex(String.raw`\tan\theta = \frac{a_x}{g + a_z}`)}</div>
      <p>Con <i>a<sub>x</sub></i> = ${M.CART.a} m/s² la superficie se inclina ${f(M.surfDeg(M.CART.a), 1)}°, y en un tanque de ${M.CART.w} m el agua sube ${f(M.rearRise(M.CART.a) * 100, 1)} cm por la pared trasera. Ese es el margen que necesita un camión cisterna para frenar sin derramar.</p>`,
    cam: cam('accel', 2.4, { dy: 0.8, el: 8 }), lit: 'cart', look: {}, scene: 'accel',
    fig: "Un tanque sobre un carrito que acelera",
  },
  {
    kicker: '3.7', title: "Movimiento de cuerpo rígido: rotación", sub: "una superficie libre en forma de paraboloide",
    body: `
      <p class="lede">Haz girar un bote de agua a ritmo constante y, cuando las paredes la hayan arrastrado hasta alcanzar la rapidez, gira como un sólido: cada partícula describe un círculo, con aceleración hacia el eje de <i>rω</i>². La presión debe aumentar hacia afuera para producirla, ∂<i>p</i>/∂<i>r</i> = ρ<i>rω</i>², y la superficie libre se convierte en un paraboloide:</p>
      <div class="eq">${tex(String.raw`z = z_0 + \frac{\omega^2 r^2}{2g}`)}</div>
      <p>A ${M.SPIN.w} rad/s (${f(M.rpm(M.SPIN.w), 0)} rpm) en un bote de radio ${f(M.SPIN.R * 100, 0)} cm, el agua en la pared queda ${f(M.paraRise(M.SPIN.w) * 100, 1)} cm por encima del agua en el centro. Un paraboloide contiene exactamente la mitad del volumen del cilindro que lo rodea, así que el centro baja la mitad de eso, ${f(M.paraRise(M.SPIN.w) * 50, 1)} cm, y la pared sube la otra mitad.</p>
      <p>Si haces girar una tina de vidrio fundido o de mercurio, la superficie es un espejo parabólico perfecto: así se fabrican los telescopios de espejo líquido.</p>`,
    cam: cam('spin', 2.0, { dy: 0.55, el: 22 }), lit: 'spin', look: {}, scene: 'spin',
    fig: "Un bote de agua que gira",
  },
];

export const PLATES = {
  wall: { text: "El muro soporta todo el prisma de presión. Su momento flector en la base es F_R por H/3, que crece con el cubo de la profundidad.", facts: s => { const h = M.wallLevel(ph('prism', s)); return [['depth', `${f(h, 2)} m`], ["F_R = γh²b/2", kN(M.wallF(h))], ["momento en la base", `${f(M.wallF(h) * h / 3 / 1000, 1)} kN·m`]]; } },
  prismP: { text: "El prisma de presión: γh a cada profundidad, dibujado con flechas. Su volumen es la fuerza; su centroide, a un tercio de la altura, es donde actúa.", facts: s => { const h = M.wallLevel(ph('prism', s)); return [["presión en el fondo γh", `${f(M.GAMMA * h / 1000, 1)} kPa`], ['F_R', kN(M.wallF(h))], ["actúa a la profundidad", `${f(M.wallYR(h), 2)} m`]]; } },
  gate: { text: "La compuerta: presión normal a ella en todas partes, creciente pendiente abajo. El total es la presión en su centroide por su área.", facts: s => { const q = M.gateAt(ph('plane', s)); return [['h_c', `${f(M.gateHc(q), 3)} m`], ['A', `${f(M.gateA(q), 2)} m²`], ['F_R', kN(M.gateF(q), 2)], ['y_R', `${f(M.gateYR(q), 3)} m pendiente abajo`]]; } },
  gate2: { text: "El centroide (tinta) y el centro de presión (rojo). La separación entre ellos es I/(y_c A), y se reduce a medida que la compuerta se hunde.", facts: s => { const d = M.copTop(ph('cop', s)); return [["profundidad del borde superior", `${f(d, 2)} m`], ['F_R', kN(M.copF(d), 2)], ['y_c', `${f(M.copYc(d), 3)} m`], ['y_R', `${f(M.copYR(d), 3)} m`]]; } },
  arc: { text: "La presión sobre la compuerta, con cada flecha a lo largo de un radio. Se suman en una sola fuerza que pasa por el centro del círculo.", facts: () => [['radius', `${R} m`], ['width', `${M.ARC.b} m`], ["presión en el fondo", `${f(M.GAMMA * R / 1000, 1)} kPa`]] },
  comps: { text: "F_H es la fuerza sobre la proyección vertical; F_V es el peso del cuarto de círculo de agua sobre la compuerta. Su resultante pasa por el centro.", facts: () => [["F_H = γ(R/2)(Rb)", kN(M.arcFH(), 2)], ["F_V = γ(πR²/4)b", kN(M.arcFV(), 2)], ['F_R', kN(M.arcF(), 2)], ["ángulo bajo la horizontal", `${f(M.arcAngle() * 180 / Math.PI, 1)}°`]] },
  sphere: { text: "Las fuerzas sobre la esfera: peso hacia abajo, tensión y flotación hacia arriba. Se equilibran a cualquier profundidad, así que la tensión del cable es el peso menos la fuerza de flotación.", facts: s => { const sk = M.sunk(ph('buoy', s)); return [['sunk', `${f(Math.min(Math.max(sk, 0), 2 * M.BALL.r) * 100, 1)} cm de ${f(M.BALL.r * 200, 0)}`], ["V desplazado", `${f(M.capV(sk) * 1000, 1)} L`], ['F_B', `${f(M.buoyF(sk), 0)} N`], ["T = W − F_B", `${f(M.tension(sk), 0)} N`]]; } },
  barge: { text: "G se queda fijo en la caja; B se mueve hacia el lado bajo al escorar; la línea de la fuerza de flotación cruza el eje central en M, por encima de G, así que el par endereza la caja.", facts: s => { const t = M.rollDeg(ph('stability', s)) * Math.PI / 180; return [['heel', `${f(t * 180 / Math.PI, 1)}°`], ['GM', `${f(M.GM(), 3)} m`], ["B se movió hacia un lado", `${f(M.bShift(t).y * 100, 1)} cm`], ["brazo adrizante GZ", `${f(M.rightingArm(Math.abs(t)) * 100, 1)} cm`]]; } },
  cart: { text: "La superficie libre es perpendicular a g − a, la gravedad que siente el agua en el tanque que acelera.", facts: s => { const a = M.accelAt(ph('accel', s)); return [['a_x', `${f(a, 2)} m/s²`], ["tan θ = a/g", f(M.slope(a), 3)], ['θ', `${f(M.surfDeg(a), 1)}°`], ["elevación en la parte trasera", `${f(M.rearRise(a) * 100, 1)} cm`]]; } },
  spin: { text: "Cada partícula describe un círculo; la presión que aumenta hacia afuera aporta su aceleración centrípeta, y la superficie libre sigue a la presión.", facts: s => { const w = M.omegaAt(ph('spin', s)); return [['ω', `${f(w, 2)} rad/s`], ["pared sobre el centro", `${f(M.paraRise(w) * 100, 1)} cm`], ["profundidad en el centro", `${f(M.surfaceAt(0, w) * 100, 1)} cm`], ["profundidad en la pared", `${f(M.surfaceAt(M.SPIN.R, w) * 100, 1)} cm`]]; } },
};
