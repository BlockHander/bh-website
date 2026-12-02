// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Families, sizes, notes and dynamics come from model.js; every example plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const TUNE = 'C4q C4q G4q G4q A4q A4q G4h';            // the opening of “Twinkle, Twinkle, Little Star” (traditional)
const up = (s, n) => s.replace(/([A-G])(\d)/g, (_, l, o) => l + (+o + n));   // the same tune n octaves higher or lower
const list = xs => xs.slice(0, -1).join(', ') + ' and ' + xs.at(-1);

export const PAGES = [
  {
    kicker: 'Chapter 7', title: 'Instruments and their sounds', sub: 'families, timbre and dynamics',
    body: `
      <p class="lede">An orchestra has ${M.FAMILIES.length} <b>families</b> of instruments.</p>
      <ul class="rules">${M.FAMILIES.map(f => `<li><b>${f.name[0].toUpperCase() + f.name.slice(1)}</b>: ${f.how}</li>`).join('')}</ul>
      <p>Instruments in one family make their sound the same way. Listen to three of them play the same tune.</p>
      <p>${listen(TUNE, { bpm: 100, timbre: 'strings', text: 'Strings' })} ${listen(up(TUNE, 1), { bpm: 100, timbre: 'flute', text: 'Flute' })} ${listen(TUNE, { bpm: 100, timbre: 'trumpet', text: 'Trumpet' })}</p>`,
    cam: cam('open', 40, { dy: -0.6, el: 8 }), lit: 'brass', look: {}, scene: 'open',
    fig: 'Four families take turns',
  },
  {
    kicker: '7.1 · Grades K–2', title: 'Sound is a shake', sub: 'every sound starts with something vibrating',
    body: `
      <p class="lede">Every sound starts with something that shakes back and forth, very fast. This is called <b>vibrating</b>.</p>
      <p>Pluck a string and it vibrates. Hit a drum and its skin vibrates.</p>
      <p>The shaking pushes the air. The pushes spread out, like ripples in a pond, until they reach your ears. Then you hear the sound.</p>
      <p>When the shaking stops, the sound stops. Put your hand flat on a drum to stop it ringing.</p>`,
    cam: cam('vibrate', 40, { dx: -0.2, dy: -0.4 }), lit: 'string', look: {}, scene: 'vibrate',
    fig: 'A string and a drum, shaking',
  },
  {
    kicker: '7.2 · Grades 2–4', title: 'Strings and woodwinds', sub: 'bigger instruments play lower',
    body: `
      <p class="lede">The <b>string</b> family: the ${list(M.STRINGS.map(s => s.name))}. Players rub the strings with a bow, or pluck them.</p>
      <p>The smallest, the violin, plays the highest notes. The biggest, the double bass, plays the lowest. Bigger instruments have longer, thicker strings, and they sound lower.</p>
      <p>${listen(up('G4q B4q D5q G5h', 0), { bpm: 90, timbre: 'strings', text: 'High, like a violin' })} ${listen(up('G4q B4q D5q G5h', -2), { bpm: 90, timbre: 'strings', text: 'Low, like a double bass' })}</p>
      <p><b>Woodwinds</b> make sound with air blown into a tube. Pressing keys or covering holes changes the note.</p>
      <ul class="rules">${M.WOODWINDS.map(w => `<li><b>${w.name[0].toUpperCase() + w.name.slice(1)}</b>: ${w.reed}</li>`).join('')}</ul>
      <p>A reed is a thin strip of cane that shakes when air goes past it.</p>`,
    cam: cam('strings', 42, { dx: -0.4, dy: 0.2 }), lit: 'doublebass', look: {}, scene: 'strings',
    fig: 'The violin family, smallest to biggest',
  },
  {
    kicker: '7.3 · Grades 2–4', title: 'Brass and percussion', sub: 'buzzing lips; striking, shaking, scraping',
    body: `
      <p class="lede"><b>Brass</b> players buzz their lips into a cup-shaped mouthpiece. The buzz sets the air in the tube shaking.</p>
      <p>The brass family: the ${list(M.BRASS)}. Valves, or the trombone’s slide, make the tube longer or shorter. A longer tube plays lower.</p>
      <p>${listen('C4q E4q G4q C5h', { bpm: 100, timbre: 'trumpet', text: 'Trumpet' })}</p>
      <p><b>Percussion</b> instruments are played by striking, shaking or scraping them: drums, the xylophone, the triangle, maracas.</p>
      <p>Some play notes with a clear pitch, like the xylophone. Some have no clear pitch, like a snare drum. They keep the beat.</p>
      <p>${listen('C5q D5q E5q F5q G5h', { bpm: 100, timbre: 'piano', text: 'Bars of a xylophone, struck in turn' })}</p>`,
    cam: cam('brass', 40, { dx: -0.7 }), lit: 'mallets', look: {}, scene: 'brass',
    fig: 'Brass and percussion',
  },
  {
    kicker: '7.4 · Grades 3–5', title: 'Timbre', sub: 'tone color: why a flute and a trumpet sound different',
    body: `
      <p class="lede"><b>Timbre</b> (say TAM-ber) is the color of a sound. It is what makes a flute sound like a flute.</p>
      <p>Play the same note, ${M.TONE_NOTE}, on a ${list(M.TIMBRES.map(t => t.name))}. The pitch is the same. The sound is not.</p>
      <p>${M.TIMBRES.map(t => listen(`${M.TONE_NOTE}w`, { bpm: 80, timbre: t.name, text: t.name[0].toUpperCase() + t.name.slice(1) })).join(' ')}</p>
      <p>The figure draws each sound as a wave. All three shake the air the same number of times a second. But their waves have different shapes. The flute’s wave is smooth. The trumpet’s is bumpy.</p>
      <p>You can tell voices apart the same way: every person’s voice has its own timbre.</p>`,
    cam: cam('timbre', 33, { dy: -0.2 }), lit: 'wave', look: {}, scene: 'timbre',
    fig: 'One note, three tone colors',
  },
  {
    kicker: '7.5 · Grades K–5', title: 'Dynamics', sub: 'loud and soft: piano, forte, crescendo',
    body: `
      <p class="lede"><b>Dynamics</b> tell how loud or soft to play. Musicians use Italian words, written as letters.</p>
      <table class="data"><tr><th>sign</th><th>word</th><th>means</th></tr>${M.DYN.map(([s, w, m]) => `<tr><td><b><i>${s}</i></b></td><td>${w}</td><td>${m}</td></tr>`).join('')}</table>
      ${score({ clef: 'treble', time: '4/4', notes: '{p} C4q E4q G4h | {f} C4q E4q G4h', play: true, bpm: 90, label: 'A short tune played piano (soft), then forte (loud)' })}
      <p>A <b>crescendo</b> means get louder little by little. A <b>decrescendo</b> means get softer. They are drawn as wedges, called hairpins: one opens, one closes.</p>
      <p>${listen('{pp} C4q {p} E4q {mp} G4q {mf} C5q {f} E5q {ff} G5h', { bpm: 100, timbre: 'strings', text: 'Crescendo' })} ${listen('{ff} G5q {f} E5q {mf} C5q {mp} G4q {p} E4q {pp} C4h', { bpm: 100, timbre: 'strings', text: 'Decrescendo' })}</p>`,
    cam: cam('dynamics', 32, { dy: -0.3 }), lit: 'hairpins', look: {}, scene: 'dynamics',
    fig: 'Getting louder, then softer',
  },
];

// breakdowns, one per assembly in world.js
const fam = f => ({ text: `The ${f.name}: ${f.how}.`, facts: () => [['family', f.name]] });
export const PLATES = {
  ...Object.fromEntries(M.FAMILIES.map(f => [f.key, fam(f)])),
  string: { text: 'A plucked string shakes, then slowly stops.', facts: s => [['plucks', `every ${M.PLUCK} s`], ['swing now', `${Math.round(Math.abs(M.swing(s.c)) * 100)}%`]] },
  drum: { text: 'The drum skin shakes when it is hit.', facts: () => [['played by', 'striking']] },
  waves: { text: 'The shaking spreads through the air to your ears.', facts: () => [['travels in', 'air']] },
  ...Object.fromEntries(M.STRINGS.map(k => [k.name.replace(' ', ''), { text: `The ${k.name}.`, facts: () => [['length', `about ${k.cm} cm`], ['lowest string', k.low]] }])),
  woodwinds2: { text: 'Woodwinds: air blown into a tube.', facts: () => M.WOODWINDS.map(w => [w.name, w.reed])},
  brass2: { text: 'Brass: buzzing lips, a long tube, a bell.', facts: () => [['family', M.BRASS.join(', ')]] },
  lips: { text: 'The lips buzz into the mouthpiece.', facts: () => [['makes', 'the air in the tube shake']] },
  perc2: { text: 'Percussion: struck, shaken or scraped.', facts: () => M.PERC.map(p => [p.name, `${p.how}${p.pitched ? ', clear pitch' : ''}`]) },
  mallets: { text: 'A mallet strikes, and the bar or skin rings.', facts: () => [['a stroke every', `${M.HIT} s`]] },
  board: { text: 'How the air is pushed, drawn over time.', facts: () => [['shown', 'two shakes']] },
  wave: { text: 'The same note has a different wave shape on each instrument.', facts: s => [['instrument', M.TIMBRES[M.turn(s.c, 3)].name], ['note', M.TONE_NOTE]] },
  ...Object.fromEntries(M.TIMBRES.map(t => [t.name, { text: `${t.name[0].toUpperCase() + t.name.slice(1)}: its own tone color.`, facts: () => [['note', M.TONE_NOTE]] }])),
  board5: { text: 'Loudness, drawn as how tall the wave is.', facts: () => [['taller', 'louder']] },
  ghost: { text: 'The whole passage: soft, louder, loudest, softer, soft.', facts: () => [['from', 'pp'], ['to', 'ff']] },
  now: { text: 'The music so far.', facts: s => [['now', `${M.dynAt(s.c)[1]} (${M.dynAt(s.c)[0]})`]] },
  hairpins: { text: 'Opening wedge: crescendo. Closing wedge: decrescendo.', facts: () => [['crescendo', 'getting louder'], ['decrescendo', 'getting softer']] },
};
