// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'Light and sound', sub: 'shake it to hear it, light it to see it',
    body: `
      <p class="lede">Hit a drum. Its skin shakes. You hear a sound.</p>
      <p>Put some rice on top. The rice jumps each time you hit it.</p>
      <p>The shaking makes the sound. And sound can make things shake.</p>`,
    cam: cam('open', 22, { dy: 2.0, dx: 0.6 }), lit: 'grains0', look: {}, scene: 'open',
    fig: 'A drum and jumping rice',
  },
  {
    kicker: '4.1 · Grade 1', title: 'Shake to make sound', sub: 'a plucked string',
    body: `
      <p class="lede">Pluck a tight string. It shakes back and forth very fast.</p>
      <p>While it shakes, you hear it. When it stops shaking, the sound stops.</p>
      <p>Fast shaking back and forth is called <b>vibrating</b>. Sounds come from things that vibrate.</p>
      <p>Touch your throat and hum. Can you feel it buzz?</p>`,
    cam: cam('string', 22, { dy: 2.0 }), lit: 'string1', look: {}, scene: 'string',
    fig: 'A plucked string',
  },
  {
    kicker: '4.2 · Grade 1', title: 'We see with light', sub: 'a ball in a dark box',
    body: `
      <p class="lede">A ball sits in a closed box. Inside, it is dark. You cannot see the ball.</p>
      <p>Turn on a flashlight. Light shines on the ball. The light bounces off the ball and into your eyes.</p>
      <p>Now you see it. We can only see things when there is <b>light</b>.</p>`,
    cam: cam('see', 22, { dy: 2.0, dx: -0.4 }), lit: 'light2', look: {}, scene: 'see',
    fig: 'Dark, then light',
  },
  {
    kicker: '4.3 · Grade 1', title: 'Through or blocked', sub: 'clear, cloudy and opaque',
    body: `
      <p class="lede">Shine a light at a wall. Put a sheet in the way.</p>
      <ul class="rules">${M.SHEETS3.map(s => `<li><b>${s.name}</b> is ${s.kind}: ${s.pass === 1 ? 'almost all the light goes through' : s.pass > 0 ? 'some light goes through' : 'no light goes through'}.</li>`).join('')}</ul>
      <p>When light is blocked, a dark spot is left behind it. That dark spot is a <b>shadow</b>.</p>`,
    cam: cam('block', 25, { dy: 1.8 }), lit: 'sheet3', look: {}, scene: 'block',
    fig: 'Three sheets in a beam',
  },
  {
    kicker: '4.4 · Grade 1', title: 'Mirrors', sub: 'light bounces',
    body: `
      <p class="lede">Light hits a mirror and bounces off.</p>
      <p>Facing the light, the mirror sends it straight back. Turn the mirror a little. The light goes a new way.</p>
      <p>Turn it just right, and the light lands on the target.</p>`,
    cam: cam('mirror', 25, { dy: 2.0, dx: -0.4 }), lit: 'mirror4', look: {}, scene: 'mirror',
    fig: 'A mirror aims the light',
  },
  {
    kicker: '4.5 · Grade 1', title: 'Talking far away', sub: 'sending a message with sound or light',
    body: `
      <p class="lede">Talk into a cup. Your voice shakes the string. The shaking goes along the string to the other cup.</p>
      <p>Your friend hears you, far away.</p>
      <p>You can send a message with light, too. Blink a flashlight ${M.BLINKS5} times. That could mean “I am here.”</p>
      <p>People made many tools to talk far away, like phones and lights on ships.</p>`,
    cam: cam('phone', 26, { dy: 1.1 }), lit: 'phone5', look: {}, scene: 'phone',
    fig: 'A cup telephone and a flashlight signal',
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  drum0: { text: 'Hit it, and its skin shakes.', facts: s => [['skin', M.shake0(s.c) > 0.1 ? 'shaking' : 'still']] },
  stick0: { text: 'The stick hits the drum.', facts: () => [['hits a loop', `${M.HITS0}`]] },
  grains0: { text: 'Rice on the skin jumps when it shakes.', facts: s => [['rice', M.jump0(s.c) > 0.05 ? 'jumping' : 'resting']] },
  posts1: { text: 'The posts hold the string tight.', facts: () => [] },
  string1: { text: 'Plucked, it vibrates and makes a sound.', facts: s => [['sound', M.sounding1(s.c) ? 'yes' : 'no']] },
  box2: { text: 'Closed up, it is dark inside.', facts: s => [['inside', M.on2(s.c) > 0.5 ? 'lit' : 'dark']] },
  ball2: { text: 'You see it when light bounces off it to your eye.', facts: s => [['can you see it?', M.on2(s.c) > 0.5 ? 'yes' : 'no']] },
  light2: { text: 'A flashlight makes light.', facts: s => [['flashlight', M.on2(s.c) > 0.5 ? 'on' : 'off']] },
  torch3: { text: 'The light shines at the wall.', facts: () => [] },
  wall3: { text: 'Bright where light lands; dark in a shadow.', facts: s => [['spot', M.passNow3(s.c) > 0.9 ? 'bright' : M.passNow3(s.c) > 0.2 ? 'dim' : 'shadow']] },
  sheet3: { text: 'Some sheets let light through. Some block it.', facts: s => [['sheet', M.SHEETS3[M.which3(s.c)].name], ['it is', M.SHEETS3[M.which3(s.c)].kind]] },
  torch4: { text: 'The light shines at the mirror.', facts: () => [] },
  mirror4: { text: 'Light bounces off. Turn it to aim.', facts: s => [['turned', `${Math.round(-M.TURN4(s.c))}°`]] },
  target4: { text: 'The light reaches it when the mirror is turned just right.', facts: s => [['hit?', M.onTarget4(s.c) ? 'yes' : 'no']] },
  phone5: { text: 'Your voice shakes the string. Your friend hears it.', facts: s => [['string', M.talk5(s.c) > 0.1 ? 'shaking' : 'still']] },
  lamp5: { text: 'Blinks of light carry a message.', facts: s => [['blinks', `${M.blinksSeen5(s.c)} of ${M.BLINKS5}`]] },
};
