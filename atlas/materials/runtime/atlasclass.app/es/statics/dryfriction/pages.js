// Chapter 7 of Statics, page by page: dry friction (the Coulomb model and the angle of friction, slipping or tipping,
// a ladder, wedges, and a rope wrapped round a post). Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const TI = M.TILT, TP = M.TIP, LA = M.LAD, WE = M.WED, BE = M.BELT;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -8, el: o.el ?? 8, dist: o.dist ?? 14 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const at75 = M.ladderNeeds(75);

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Fricción", sub: "una fuerza que solo responde con lo estrictamente necesario",
    body: `
      <p class="lede">Apoya un bloque sobre una tabla e inclina la tabla. Durante un rato no pasa nada: la superficie empuja a lo largo de la pendiente justo lo necesario para sostener el bloque. Luego, de golpe, se desliza.</p>
      <p>Eso es la <b>fricción seca</b>. Mientras el bloque se sostiene, la fuerza de fricción <i>F</i> es la que el equilibrio necesita, hasta un límite fijado por la fuerza normal <i>N</i>:</p>
      <div class="eq">${tex(String.raw`F \le \mu_s N \quad\text{(holding)}, \qquad F = \mu_k N \quad\text{(sliding)}`)}</div>
      <p><i>μ</i><sub>s</sub> es el <b>coeficiente de fricción estática</b>; <i>μ</i><sub>k</sub>, para una superficie que ya se desliza, suele ser una cuarta parte menor. Ninguno depende de cuánta área esté en contacto. La madera sobre madera ronda de 0.3 a 0.7.</p>
      <p>En el plano, <i>F</i> = <i>W</i> sen <i>θ</i> y <i>N</i> = <i>W</i> cos <i>θ</i>. El deslizamiento comienza cuando <i>F</i> = <i>μ</i><sub>s</sub><i>N</i>, en el <b>ángulo de fricción estática</b>:</p>
      <div class="eq">${tex(String.raw`\tan\phi_s = \mu_s`)}</div>
      <p>Este bloque de ${TI.m} kg (<i>W</i> = ${f(TI.W)} N) tiene <i>μ</i><sub>s</sub> = ${TI.mus}, así que se desliza a ${f(TI.phi, 1)}°, sin importar cuánto pese. Ahí <i>N</i> = ${f(TI.W * Math.cos(M.rad(TI.phi)))} N y <i>F</i> = ${f(TI.W * Math.sin(M.rad(TI.phi)))} N, justo el límite.</p>`,
    cam: cam('tilt', 1.5, { dist: 13.5 }), lit: 'tilt', scene: 'tilt', look: {},
    fig: "Un bloque sobre un plano que se inclina hasta el ángulo de fricción",
  },
  {
    kicker: '7.1', title: "Deslizar o volcar", sub: "dos maneras de perder el equilibrio",
    body: `
      <p class="lede">Si empujas una caja de lado, puede fallar de dos maneras: puede <b>deslizarse</b> o <b>volcarse</b> sobre su arista delantera. Encuentra el empuje para cada caso; sucede el que sea menor.</p>
      <p>Esta caja pesa ${TP.W} N, mide ${TP.b} m de ancho y se empuja a ${TP.h} m de altura en su costado, con <i>μ</i><sub>s</sub> = ${TP.mus}.</p>
      <p><b>Deslizamiento:</b> <i>N</i> = <i>W</i>, y la fricción alcanza su límite cuando</p>
      <div class="eq">${tex(String.raw`P = \mu_s W = 0.4(500) = 200\ \text{N}`)}</div>
      <p><b>Volcadura:</b> a punto de volcarse, el piso solo toca en la arista delantera, así que <i>N</i> y <i>F</i> actúan ahí. Momentos respecto a esa arista:</p>
      <div class="eq">${tex(String.raw`P(0.8) = 500(0.5) \;\Rightarrow\; P = 312.5\ \text{N}`)}</div>
      <p>Los 200 N llegan primero, así que se desliza. Fíjate en <i>N</i>: al crecer el empuje, su línea de acción se mueve hacia el frente una distancia <i>x</i> = <i>Ph</i>/<i>W</i>, y llega a ${f(TP.Pslip * TP.h / TP.W, 2)} m con 200 N, todavía dentro de la mitad del ancho, 0.5 m.</p>
      <p>Si empujas más arriba de ${TP.hEq} m, el empuje de volcadura baja de 200 N: entonces se vuelca primero. Por eso una caja alta se empuja abajo.</p>`,
    cam: cam('tip', 1.1, { dist: 13 }), lit: 'tip', scene: 'tip', look: {},
    fig: "Una caja empujada de lado",
  },
  {
    kicker: '7.2', title: "Una escalera recargada", sub: "¿qué tan tendida puede estar antes de resbalar?",
    body: `
      <p class="lede">Una escalera de ${LA.L} m que pesa ${LA.W} N se recarga en una pared lisa. La pared solo puede empujar en dirección perpendicular, así que solo la fricción del piso evita que la base se resbale.</p>
      <p>Tres ecuaciones, tres incógnitas: <i>N</i><sub>A</sub> y <i>F</i><sub>A</sub> en la base, <i>N</i><sub>B</sub> en la pared.</p>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ N_A = 150\ \text{N}, \qquad \Sigma M_A = 0:\ N_B\,L\sin\theta = W\,\tfrac{L}{2}\cos\theta`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_x = 0:\ F_A = N_B = \frac{W}{2\tan\theta}`)}</div>
      <p>A 75° la base necesita solo ${f(at75.F)} N de los ${f(at75.Fmax, 0)} N que puede dar el piso (<i>μ</i> = ${LA.mu}). Si la tiendes más, la necesidad aumenta. Iguala el límite cuando</p>
      <div class="eq">${tex(String.raw`\tan\theta = \frac{1}{2\mu} \;\Rightarrow\; \theta_\text{min} = 59.0^\circ`)}</div>
      <p>La longitud y el peso se cancelan: solo <i>μ</i> fija el ángulo. Las escaleras reales se colocan cerca de 75° (una subida de 4 por 1 de avance), bastante lejos de ese límite.</p>`,
    cam: cam('ladder', 2.2, { dist: 20 }), lit: 'ladder', scene: 'ladder', look: {},
    fig: "Una escalera cada vez más tendida hasta que resbala",
  },
  {
    kicker: '7.3', title: "Cuñas", sub: "un empujón pequeño, un levantamiento grande",
    body: `
      <p class="lede">Una <b>cuña</b> convierte un empuje lateral en un levantamiento grande. Aquí una cuña de ${WE.a}° se clava bajo un bloque de ${WE.W} kN sostenido en una guía vertical lisa, con <i>μ</i><sub>s</sub> = ${WE.mu} en las dos caras de la cuña.</p>
      <p>Dibuja el bloque y la cuña por separado. La fricción en cada cara se opone al deslizamiento que está por ocurrir. El bloque solo, en vertical:</p>
      <div class="eq">${tex(String.raw`N_2\cos 10^\circ - 0.25\,N_2\sin 10^\circ = 8 \;\Rightarrow\; N_2 = 8.50\ \text{kN}`)}</div>
      <p>La cuña, en vertical, da la <i>N</i><sub>3</sub> del piso = ${f(WE.N3, 0)} kN; en horizontal, el empuje que necesita:</p>
      <div class="eq">${tex(String.raw`P = N_2(\sin 10^\circ + 0.25\cos 10^\circ) + 0.25\,N_3 = 5.57\ \text{kN}`)}</div>
      <p>Con caras lisas solo haría falta ${f(WE.P0, 2)} kN; la fricción se lleva casi todo el esfuerzo. Pero lo devuelve: si quitas el empuje, la cuña se queda en su lugar. Sacarla requiere un jalón de ${f(-WE.Pout, 2)} kN. La cuña es <b>autoblocante</b>, por eso funciona un tope de puerta.</p>`,
    cam: cam('wedge', 1.5, { dist: 15 }), lit: 'wedge', scene: 'wedge', look: {},
    fig: "Una cuña clavada bajo un bloque en una guía",
  },
  {
    kicker: '7.4', title: "Fricción en bandas", sub: "cada vuelta multiplica el agarre",
    body: `
      <p class="lede">Enrolla una cuerda alrededor de un poste y jala. La tensión cambia a lo largo del enrollado, porque la fricción sostiene un poco en cada punto. Al sumar esas partes se obtiene</p>
      <div class="eq">${tex(String.raw`T_2 = T_1\,e^{\mu\beta}`)}</div>
      <p><i>T</i><sub>2</sub> es la tensión mayor, del lado hacia el que la cuerda está a punto de resbalar, y <i>β</i> es el ángulo de enrollado <b>en radianes</b>. El radio del poste no aparece.</p>
      ${tbl(['wrap', "<i>β</i>", "sujeción <i>T</i><sub>1</sub>"], [["media vuelta", 'π', `${f(M.holdOf(Math.PI))} N`], ["una vuelta", '2π', `${f(M.BELT_1)} N`], ["vuelta y media", '3π', `${f(M.BELT_15)} N`]])}
      <p>Con una carga de ${BE.T2} N y <i>μ</i> = ${BE.mu}, cada media vuelta divide la fuerza de sujeción entre <i>e</i><sup>0.3π</sup> = ${f(Math.exp(BE.mu * Math.PI), 2)}. Con unas cuantas vueltas, una mano sostiene un barco: así funciona la cornamusa de un marinero o el noray de un muelle. La misma ley fija qué tanto puede arrastrar una banda a una polea antes de resbalar.</p>`,
    cam: cam('belt', 1.8, { dist: 11 }), lit: 'belt', scene: 'belt', look: {},
    fig: "Una cuerda enrollada en un poste",
  },
];

export const PLATES = {
  tilt: { text: "La fricción (en rojo) crece con la inclinación hasta alcanzar su límite μsN, en el ángulo de fricción.",
    facts: s => { const p = M.tiltAt(M.T(s, 'tilt')); return [["<i>θ</i>", `${f(p.th)}°`], ["<i>F</i> necesaria", `${f(p.F)} N`], ["<i>μ</i><sub>s</sub><i>N</i>", `${f(p.Fmax)} N`], ["se desliza a", `${f(TI.phi)}°`]]; } },
  tip: { text: "Al crecer el empuje, la fuerza normal se mueve hacia la arista delantera. La fricción se agota primero.",
    facts: s => { const p = M.tipAt(M.T(s, 'tip')); return [["<i>P</i>", `${f(p.P)} N`], ["<i>x</i>", `${f(p.x, 2)} m`], ["se desliza a", `${f(TP.Pslip, 0)} N`], ["vuelca en", `${f(TP.Ptip)} N`]]; } },
  ladder: { text: "La fricción que necesita el pie (en rojo) frente al límite μN (la marca). Coinciden en 59°.",
    facts: s => { const th = M.ladderAt(M.T(s, 'ladder')), r = M.ladderNeeds(th); return [["<i>θ</i>", `${f(th)}°`], ["<i>F</i><sub>A</sub> necesaria", `${f(r.F)} N`], ["<i>μN</i><sub>A</sub>", `${f(r.Fmax, 0)} N`], ["<i>θ</i><sub>min</sub>", `${f(LA.thMin)}°`]]; } },
  wedge: { text: "El bloque y la cuña, con fricción en las tres caras de deslizamiento oponiéndose al movimiento.",
    facts: () => [["<i>N</i><sub>2</sub>", `${f(WE.N2, 2)} kN`], ["<i>P</i>", `${f(WE.P, 2)} kN`], ['smooth', `${f(WE.P0, 2)} kN`], ["para sacarla", `${f(-WE.Pout, 2)} kN`]] },
  belt: { text: "La cuerda, el poste y la carga. Cada radián de enrollado reduce la fuerza de sujeción en un factor e^(−0.3).",
    facts: s => { const b = M.beltAt(M.T(s, 'belt')); return [["<i>β</i>", `${f(b / Math.PI, 2)}π`], ["<i>T</i><sub>2</sub>", `${BE.T2} N`], ["<i>T</i><sub>1</sub>", `${f(M.holdOf(b))} N`]]; } },
};
