// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const winter = M.HOURS5[11], summer = M.HOURS5[5];

export const PAGES = [
  {
    kicker: 'Chapter 6', title: 'Patterns in the sky', sub: 'the Sun, the Moon and the stars',
    body: `
      <p class="lede">Every morning the Sun comes up. Every evening it goes down.</p>
      <p>It comes up in the <b>east</b>. It is high in the sky at midday. It goes down in the <b>west</b>.</p>
      <p>The sky has patterns. Things happen again and again, so we can tell what comes next.</p>
      <p class="note">Never look straight at the Sun. It can hurt your eyes.</p>`,
    cam: cam('open', 34, { dy: 2.6 }), lit: 'sun0', look: {}, scene: 'open',
    fig: 'The Sun’s path in one day',
  },
  {
    kicker: '6.1 · Grade 1', title: 'Shadows through the day', sub: 'long, short, long',
    body: `
      <p class="lede">A post stands in the sun. Its shadow points away from the Sun.</p>
      <p>In the morning the Sun is low. The shadow is long.</p>
      <p>At midday the Sun is high. The shadow is short.</p>
      <p>In the evening the Sun is low again. The shadow is long again, but now it points the other way.</p>`,
    cam: cam('shadow', 31, { dy: 2.4 }), lit: 'shadow1', look: {}, scene: 'shadow',
    fig: 'A post’s shadow through the day',
  },
  {
    kicker: '6.2 · Grade 1', title: 'Day and night', sub: 'the Earth turns',
    body: `
      <p class="lede">The Sun lights one half of the Earth. That half has day. The other half has night.</p>
      <p>The Earth turns all the way around once every ${M.HOURS} hours. As it turns, your home moves into the light, then out of it.</p>
      <p>So the Sun seems to rise and set. It is really the Earth that turns.</p>`,
    cam: cam('spin', 32, { dy: 0.8, dx: -1.6, el: 14 }), lit: 'you2', look: {}, scene: 'spin',
    fig: 'The Earth turns from day to night',
  },
  {
    kicker: '6.3 · Grade 1', title: 'The Moon’s shapes', sub: 'a pattern each month',
    body: `
      <p class="lede">The Moon seems to change shape. It does not really change.</p>
      <p>The Sun always lights half of the Moon. As the Moon goes around the Earth, we see more or less of the lit half.</p>
      <p>It goes from a thin <b>crescent</b>, to a <b>half</b>, to a round <b>full Moon</b>, and back. It takes about ${M.MONTH} days. Then it starts again.</p>`,
    cam: cam('moon', 30, { dy: 1.6 }), lit: 'moon3', look: {}, scene: 'moon',
    fig: 'The Moon’s shapes in a month',
  },
  {
    kicker: '6.4 · Grade 1', title: 'Stars', sub: 'out all the time',
    body: `
      <p class="lede">At night you can see many stars. In the day you cannot.</p>
      <p>The stars are still there in the day. The Sun’s light is so bright that it hides them.</p>
      <p>The Sun is a star, too. It is the star closest to us.</p>`,
    cam: cam('stars', 31, { dy: 3.0 }), lit: 'stars4', look: {}, scene: 'stars',
    fig: 'Stars come out at night',
  },
  {
    kicker: '6.5 · Grade 1', title: 'Long days, short days', sub: 'daylight through the year',
    body: `
      <p class="lede">Some days have more daylight than others.</p>
      <p>The bars show the hours of daylight in Chicago on one day of each month.</p>
      <p>In December there are only about ${winter} hours of daylight. In June there are about ${summer} hours.</p>
      <p>Winter days are short. Summer days are long. The pattern comes back every year.</p>`,
    cam: cam('year', 32, { dy: 2.8, dx: -0.3 }), lit: 'chart5', look: {}, scene: 'year',
    fig: 'Hours of daylight in Chicago',
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  land0: { text: 'We face south. East is left. West is right.', facts: () => [['sunrise', 'east'], ['sunset', 'west']] },
  sun0: { text: 'Up in the east, down in the west.', facts: s => [['time', M.clockText(s.c)], ['part of the day', M.part(s.c)]] },
  post1: { text: 'It blocks the sunlight and makes a shadow.', facts: () => [['height', `${M.POST} m`]] },
  sun1: { text: 'Low in the morning and evening, high at midday.', facts: s => [['height in the sky', M.night(s.c) ? 'down' : `${Math.round(M.alt(s.c))}°`]] },
  shadow1: { text: 'Long when the Sun is low. Short when it is high.', facts: s => [['time', M.clockText(s.c)], ['shadow', M.night(s.c) || !isFinite(M.shadow(s.c)) ? '—' : `${M.shadow(s.c).toFixed(1)} m`]] },
  sun2: { text: 'It lights the half of the Earth that faces it.', facts: () => [['lights', 'half the Earth']] },
  earth2: { text: 'It turns once a day.', facts: () => [['one turn', `${M.HOURS} hours`]] },
  you2: { text: 'Your home turns into the day, then into the night.', facts: s => [['now', M.facing2(s.c) ? 'day' : 'night']] },
  row3: { text: 'The shapes go in order, then start again.', facts: () => [['all the shapes', `about ${M.MONTH} days`]] },
  moon3: { text: 'We see more or less of its lit half.', facts: s => [['shape', M.PHASES[M.phase3(s.c)]], ['days since new Moon', `${M.day3(s.c)}`]] },
  sky4: { text: 'Bright in the day. Dark at night.', facts: s => [['now', M.dark4(s.c) > 0.6 ? 'night' : 'day']] },
  stars4: { text: 'Always there. Hidden by sunlight in the day.', facts: () => [['stars drawn', `${M.STARS}`]] },
  sun4: { text: 'The closest star. Its light hides the others.', facts: () => [] },
  chart5: { text: 'More daylight in summer, less in winter.', facts: s => [[M.MONTHS[M.month5(s.c)], `about ${M.HOURS5[M.month5(s.c)]} hours`], ['December', `about ${winter} hours`], ['June', `about ${summer} hours`]] },
};
