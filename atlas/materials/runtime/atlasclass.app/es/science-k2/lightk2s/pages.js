// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Luz y sonido", sub: "agítalo para oírlo, ilumínalo para verlo",
    body: `
      <p class="lede">Golpea un tambor. Su parche se agita. Oyes un sonido.</p>
      <p>Pon un poco de arroz encima. El arroz salta cada vez que golpeas.</p>
      <p>El movimiento rápido produce el sonido. Y el sonido puede hacer que las cosas se muevan.</p>`,
    cam: cam('open', 22, { dy: 2.0, dx: 0.6 }), lit: 'grains0', look: {}, scene: 'open',
    fig: "Un tambor y arroz que salta",
  },
  {
    kicker: "4.1 · 1.er grado", title: "Agita para hacer sonido", sub: "una cuerda pulsada",
    body: `
      <p class="lede">Pulsa una cuerda tensa. Se agita de un lado a otro muy rápido.</p>
      <p>Mientras se agita, la oyes. Cuando deja de agitarse, el sonido se acaba.</p>
      <p>Agitarse rápido de un lado a otro se llama <b>vibrar</b>. Los sonidos vienen de cosas que vibran.</p>
      <p>Toca tu garganta y tararea. ¿Sientes cómo vibra?</p>`,
    cam: cam('string', 22, { dy: 2.0 }), lit: 'string1', look: {}, scene: 'string',
    fig: "Una cuerda pulsada",
  },
  {
    kicker: '4.2 · Grade 1', title: "Vemos con la luz", sub: "una pelota en una caja oscura",
    body: `
      <p class="lede">Una pelota está en una caja cerrada. Adentro está oscuro. No puedes ver la pelota.</p>
      <p>Enciende una linterna. La luz ilumina la pelota. La luz rebota en la pelota y llega a tus ojos.</p>
      <p>Ahora la ves. Solo podemos ver las cosas cuando hay <b>luz</b>.</p>`,
    cam: cam('see', 22, { dy: 2.0, dx: -0.4 }), lit: 'light2', look: {}, scene: 'see',
    fig: "Oscuridad, luego luz",
  },
  {
    kicker: "4.3 · 1.er grado", title: "Pasa o se bloquea", sub: "transparente, nublado y opaco",
    body: `
      <p class="lede">Apunta una luz a una pared. Pon una hoja en el camino.</p>
      <ul class="rules">${M.SHEETS3.map(s => `<li><b>${s.name}</b> es ${s.kind}: ${s.pass === 1 ? "casi toda la luz pasa" : s.pass > 0 ? "pasa un poco de luz" : "no pasa nada de luz"}.</li>`).join('')}</ul>
      <p>Cuando la luz se bloquea, detrás queda un lugar oscuro. Ese lugar oscuro es una <b>sombra</b>.</p>`,
    cam: cam('block', 25, { dy: 1.8 }), lit: 'sheet3', look: {}, scene: 'block',
    fig: "Tres hojas en un haz de luz",
  },
  {
    kicker: "4.4 · 1.er grado", title: "Espejos", sub: "la luz rebota",
    body: `
      <p class="lede">La luz llega a un espejo y rebota.</p>
      <p>Si el espejo mira hacia la luz, la manda de regreso. Gira un poco el espejo. La luz va por otro camino.</p>
      <p>Gíralo justo como debe ser y la luz llega al blanco.</p>`,
    cam: cam('mirror', 25, { dy: 2.0, dx: -0.4 }), lit: 'mirror4', look: {}, scene: 'mirror',
    fig: "Un espejo dirige la luz",
  },
  {
    kicker: "4.5 · 1.er grado", title: "Hablar a lo lejos", sub: "mandar un mensaje con sonido o con luz",
    body: `
      <p class="lede">Habla en un vaso. Tu voz hace vibrar la cuerda. La vibración viaja por la cuerda hasta el otro vaso.</p>
      <p>Tu amigo te oye, desde lejos.</p>
      <p>También puedes mandar un mensaje con luz. Parpadea una linterna ${M.BLINKS5} veces. Eso podría significar “aquí estoy”.</p>
      <p>La gente inventó muchas herramientas para hablar a lo lejos, como los teléfonos y las luces de los barcos.</p>`,
    cam: cam('phone', 26, { dy: 1.1 }), lit: 'phone5', look: {}, scene: 'phone',
    fig: "Un teléfono de vasos y una señal con linterna",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  drum0: { text: "Si lo golpeas, su parche se agita.", facts: s => [['skin', M.shake0(s.c) > 0.1 ? 'shaking' : 'still']] },
  stick0: { text: "La baqueta golpea el tambor.", facts: () => [["golpea en ciclo", `${M.HITS0}`]] },
  grains0: { text: "El arroz sobre el parche salta cuando se agita.", facts: s => [['rice', M.jump0(s.c) > 0.05 ? 'jumping' : 'resting']] },
  posts1: { text: "Los postes mantienen la cuerda tensa.", facts: () => [] },
  string1: { text: "Si la pulsas, vibra y hace un sonido.", facts: s => [['sound', M.sounding1(s.c) ? 'yes' : 'no']] },
  box2: { text: "Cerrada, adentro está oscuro.", facts: s => [['inside', M.on2(s.c) > 0.5 ? 'lit' : 'dark']] },
  ball2: { text: "La ves cuando la luz rebota en ella y llega a tu ojo.", facts: s => [["¿puedes verla?", M.on2(s.c) > 0.5 ? 'yes' : 'no']] },
  light2: { text: "Una linterna produce luz.", facts: s => [['flashlight', M.on2(s.c) > 0.5 ? 'on' : 'off']] },
  torch3: { text: "La luz ilumina la pared.", facts: () => [] },
  wall3: { text: "Brillante donde llega la luz; oscuro en una sombra.", facts: s => [['spot', M.passNow3(s.c) > 0.9 ? 'bright' : M.passNow3(s.c) > 0.2 ? 'dim' : 'shadow']] },
  sheet3: { text: "Algunas hojas dejan pasar la luz. Otras la bloquean.", facts: s => [['sheet', M.SHEETS3[M.which3(s.c)].name], ["es", M.SHEETS3[M.which3(s.c)].kind]] },
  torch4: { text: "La luz ilumina el espejo.", facts: () => [] },
  mirror4: { text: "La luz rebota. Gíralo para apuntar.", facts: s => [['turned', `${Math.round(-M.TURN4(s.c))}°`]] },
  target4: { text: "La luz llega cuando el espejo está girado justo como debe ser.", facts: s => [['hit?', M.onTarget4(s.c) ? 'yes' : 'no']] },
  phone5: { text: "Tu voz hace vibrar la cuerda. Tu amigo la oye.", facts: s => [['string', M.talk5(s.c) > 0.1 ? 'shaking' : 'still']] },
  lamp5: { text: "Los parpadeos de luz llevan un mensaje.", facts: s => [['blinks', `${M.blinksSeen5(s.c)} of ${M.BLINKS5}`]] },
};
