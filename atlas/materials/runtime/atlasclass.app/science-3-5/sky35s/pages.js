// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const k = n => n.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: 'Chapter 11', title: 'Sun, stars, gravity and shadows', sub: 'what Earth’s spin and orbit show us',
    body: `
      <p class="lede">Every day the Sun seems to cross the sky, and shadows swing around and change length. At night, the stars come out.</p>
      <p>The Sun is not really moving across the sky. Earth is spinning. This chapter shows how Earth’s spin, its trip around the Sun and its gravity explain what we see.</p>`,
    cam: { target: [ST.shadow, 2.5, 0], az: 18, el: 22, dist: 58 }, lit: 'sun3', look: {}, scene: 'shadow',
    fig: 'A post’s shadow through the day',
  },
  {
    kicker: '11.1 · Grade 5', title: 'Gravity pulls down', sub: 'and down means toward Earth’s center',
    body: `
      <p class="lede"><b>Gravity</b> is a pull between objects. Earth’s gravity pulls everything toward Earth’s <b>center</b>.</p>
      <p>Earth is a ball, so “down” is different in different places. In the figure, people stand on four sides of Earth. Each drops a ball, and every ball falls toward the center, onto the ground at that person’s feet.</p>
      <p>That is why people on the other side of the world do not fall off. For them, down is toward Earth’s center too.</p>`,
    cam: { target: [ST.gravity, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'pull1', look: {}, scene: 'gravity',
    fig: 'Down is toward Earth’s center',
  },
  {
    kicker: '11.2 · Grade 5', title: 'The Sun is a star', sub: 'it looks brighter because it is closer',
    body: `
      <p class="lede">The Sun is a <b>star</b>, like the ones we see at night. It looks so much bigger and brighter because it is so much closer to us.</p>
      <p>The Sun is about ${M.SUN_MKM} million km away. Its light takes about ${M.SUN_LIGHT[0]} minutes ${M.SUN_LIGHT[1]} seconds to reach us. The next nearest star, Proxima Centauri, is about ${M.PROXIMA_SHOW} light-years away: its light takes more than ${Math.floor(M.PROXIMA_SHOW)} years to get here. It is about ${k(M.TIMES_FARTHER)} times as far as the Sun.</p>
      <p>You can see the same idea with two lamps that are just alike (made-up example). One is ${M.LAMPS.near} m from you and one is ${M.LAMPS.far} m away. The near one looks much brighter.</p>
      <p class="small">Distances: the astronomical unit (IAU) and Gaia measurements of Proxima Centauri.</p>`,
    cam: { target: [ST.stars + 0.5, 1.6, 0], az: 0, el: 10, dist: 56 }, lit: 'sun2', look: {}, scene: 'stars',
    fig: 'Two stars, near and far',
  },
  {
    kicker: '11.3 · Grade 5', title: 'Shadows through the day', sub: 'they change length and direction',
    body: `
      <p class="lede">A <b>shadow</b> forms where an object blocks sunlight. It always points away from the Sun.</p>
      <p>In the morning the Sun is low in the east, so a post’s shadow is long and points west. At noon the Sun is highest, so the shadow is shortest. In the evening the Sun is low in the west, and the shadow is long again, pointing east.</p>
      <p>Here is a ${M.POST} m post on a made-up day:</p>
      ${rows(['time', 'Sun’s height', 'shadow', 'shadow points'], M.TABLE_H.map(h => [M.clock(h), `${Math.round(M.sunAlt(h))}°`, `${M.r2(M.shadowLen(h)).toFixed(2)} m`, M.way(M.sunAz(h) + 180)]))}`,
    cam: { target: [ST.shadow, 2.5, 0], az: -20, el: 30, dist: 48 }, lit: 'shadow3', look: {}, scene: 'shadow',
    fig: 'The shadow swings and shrinks',
  },
  {
    kicker: '11.4 · Grade 5', title: 'Day and night', sub: 'Earth spins once a day',
    body: `
      <p class="lede">Earth spins around its <b>axis</b> once every ${M.DAY_H} hours. That is one day.</p>
      <p>The Sun lights only the half of Earth facing it. That half has <b>day</b>. The other half has <b>night</b>. As Earth turns, each place is carried from day into night and back.</p>
      <p>Earth turns ${M.DEG_PER_H}° every hour. Because it turns toward the east, the Sun seems to rise in the east and set in the west.</p>`,
    cam: { target: [ST.spin - 2.5, 0, 0], az: 16, el: 20, dist: 38 }, lit: 'person4', look: {}, scene: 'spin',
    fig: 'Earth turning in sunlight',
  },
  {
    kicker: '11.5 · Grade 5', title: 'Stars through the year', sub: 'Earth’s orbit changes the night sky',
    body: `
      <p class="lede">Earth also travels around the Sun. One trip, or <b>orbit</b>, takes a year: about ${M.YEAR_D} days.</p>
      <p>At night we look out from Earth’s dark side, away from the Sun. As Earth moves around its orbit, the night side faces different stars. So some star patterns, called <b>constellations</b>, can be seen only at certain times of year.</p>
      <p>In the Northern Hemisphere, ${M.SKY[0][0]} shines in the evening sky in ${M.SKY[0][1]}. ${M.SKY[1][0]} shines in the evening sky in ${M.SKY[1][1]}.</p>`,
    cam: { target: [ST.orbit, 0, 0], az: 0, el: 28, dist: 62 }, lit: 'earth5', look: {}, scene: 'orbit',
    fig: 'Earth’s orbit and two constellations',
  },
];

export const PLATES = {
  ground3: { text: 'Flat ground, with north, south, east and west marked.', facts: () => [] },
  post3: { text: `A post ${M.POST} m tall. It blocks the sunlight behind it.`, facts: () => [['height', `${M.POST} m`]] },
  shadow3: { text: 'The post’s shadow. It points away from the Sun and is shortest when the Sun is highest.', facts: s => { const h = M.hourOf(s.c); return [['time', M.clock(h)], ['length', M.shadowText(h)], ['points', M.way(M.sunAz(h) + 180)]]; } },
  sun3: { text: 'The Sun on a made-up day: up in the east, highest at noon in the south, down in the west.', facts: s => { const h = M.hourOf(s.c); return [['time', M.clock(h)], ['height', `${Math.round(M.sunAlt(h))}°`]]; } },
  path3: { text: 'The Sun’s path across the sky. Earth’s spin makes it.', facts: () => [['highest', `${M.NOON_ALT}° at noon`]] },
  earth1: { text: 'Earth, a ball. Its gravity pulls toward its center.', facts: () => [] },
  people1: { text: 'People standing on four sides of Earth. For each, down is toward the center.', facts: () => [] },
  balls1: { text: 'Each person’s dropped ball falls toward Earth’s center.', facts: () => [] },
  pull1: { text: 'Gravity’s pull: every arrow points to Earth’s center.', facts: () => [['a falling ball speeds up', `${M.G} m/s each second`]] },
  earth2: { text: 'Earth, where we see the stars from.', facts: () => [] },
  sun2: { text: 'The Sun: a star, and the closest one to us.', facts: () => [['distance', `about ${M.SUN_MKM} million km`], ['light takes', `${M.SUN_LIGHT[0]} min ${M.SUN_LIGHT[1]} s`]] },
  view2: { text: 'How big each star looks from Earth: its size divided by its distance.', facts: () => [] },
  star2: { text: 'A star as big as the Sun, but much farther away, so it looks like a dim dot.', facts: () => [['Proxima Centauri', `${M.PROXIMA_SHOW} light-years`], ['times as far as the Sun', `about ${k(M.TIMES_FARTHER)}`]] },
  light2: { text: 'Light traveling to Earth. Light from far stars takes years to arrive.', facts: () => [] },
  earth4: { text: 'Earth, lit on one side by the Sun.', facts: () => [] },
  axis4: { text: 'Earth’s axis, the line it spins around.', facts: () => [['one turn', `${M.DAY_H} hours`]] },
  equator4: { text: 'The equator, turning with Earth.', facts: () => [['turns', `${M.DEG_PER_H}° an hour`]] },
  person4: { text: 'A person carried around by Earth’s spin, from day into night.', facts: s => [['local time', M.clock(M.hourAt(s.c))]] },
  sun5: { text: 'The Sun, in the middle of Earth’s orbit.', facts: () => [] },
  orbit5: { text: 'Earth’s path around the Sun. One trip is a year.', facts: () => [['one trip', `${M.YEAR_D} days`]] },
  earth5: { text: 'Earth. The arrow shows the way its night side looks.', facts: s => [['night sky shows', M.facing(s.c) < 0 ? 'other stars' : M.SKY[M.facing(s.c)][0]]] },
  stars05: { text: `${M.SKY[0][0]}, a constellation of the winter evening sky in the Northern Hemisphere.`, facts: () => [] },
  stars15: { text: `${M.SKY[1][0]}, a constellation of the summer evening sky in the Northern Hemisphere.`, facts: () => [] },
};
