// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every tune and note comes from model.js; every example plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const { T } = M;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const sh = n => T.show(n, false);
// a tune as score tokens, with a bar line every 4 beats
const bars = tn => tn.map(o => o.n + o.d + ((o.t + o.len) % 4 === 0 && o.t + o.len < 16 ? ' |' : '')).join(' ');
const q = ns => ns.map(n => n + 'q').join(' ');

export const PAGES = [
  {
    kicker: "Bab 6", title: "Nada dan melodi", sub: "tinggi dan rendah, naik dan turun, langkah dan lompatan",
    body: `
      <p class="lede">Setiap bunyi musik punya <b>tinggi nada</b>: seberapa tinggi atau rendah bunyi itu.</p>
      <p><b>Melodi</b> adalah garis nada, satu demi satu: bagian lagu yang kamu nyanyikan atau senandungkan.</p>
      <p>Gambar ini menggambarkan “Twinkle, Twinkle, Little Star” sebagai titik-titik. Titik yang lebih tinggi adalah nada yang lebih tinggi. Garis merah menghubungkannya.</p>
      ${score({ clef: 'treble', time: '4/4', notes: bars(M.TWINKLE), under: M.TWINKLE_WORDS, play: true, bpm: 100, label: "Twinkle, Twinkle, Little Star: C C G G A A G, F F E E D D C" })}`,
    cam: cam('open', 32, { dy: -0.2, el: 8 }), lit: 'tuneLine', look: {}, scene: 'open',
    fig: "Sebuah melodi, sebagai titik-titik",
  },
  {
    kicker: "6.1 · Kelas K–1", title: "Tinggi dan rendah", sub: 'pitch',
    body: `
      <p class="lede"><b>Tinggi nada</b> adalah seberapa tinggi atau rendah sebuah bunyi.</p>
      <p>Kicau burung itu tinggi. Dentum drum besar itu rendah.</p>
      <p>Pada xilofon, bilah yang <b>pendek</b> berbunyi <b>tinggi</b> dan bilah yang <b>panjang</b> berbunyi <b>rendah</b>. Di sini ada ${M.BARS.length} bilah, dari ${sh(M.BARS[0])} naik sampai ${sh(M.BARS.at(-1))} berikutnya.</p>
      ${listen(q(M.STRIKES), { bpm: 120, text: "Naik melewati bilah-bilah lalu turun lagi" })}
      <p>Alat musik besar biasanya berbunyi lebih rendah daripada yang kecil: tuba lebih rendah daripada terompet, selo lebih rendah daripada biola.</p>`,
    cam: cam('high', 30, { dy: 0.2, el: 10 }), lit: 'xylo', look: {}, scene: 'high',
    fig: "Bilah lebih pendek, bunyi lebih tinggi",
  },
  {
    kicker: "6.2 · Kelas 1–2", title: "Melodi bergerak", sub: "naik, turun, atau tetap",
    body: `
      <p class="lede">Dari satu nada ke nada berikutnya, melodi bisa <b>naik</b>, <b>turun</b>, atau tetap <b>sama</b>.</p>
      <p>Nyanyikan “Mary Had a Little Lamb.” Lagu itu dimulai dengan turun: ${M.MARY.slice(0, 3).map(o => sh(o.n)).join(', ')}. Lalu naik lagi. Lalu mengulang satu nada: ${M.MARY.slice(4, 7).map(o => sh(o.n)).join(', ')}.</p>
      ${score({ clef: 'treble', time: '4/4', notes: bars(M.MARY), under: M.MARY_WORDS, play: true, bpm: 100, label: "Mary Had a Little Lamb: E D C D E E E, D D D, E G G" })}
      <p>Bentuk yang dibuat nada-nada itu, naik dan turun, adalah <b>kontur</b> melodi. Garis merah menggambarkannya.</p>
      <p>Kamu bisa menunjukkan kontur dengan tanganmu: tinggi untuk nada tinggi, rendah untuk nada rendah.</p>`,
    cam: cam('contour', 34, { dy: 0.2 }), lit: 'contour', look: {}, scene: 'contour',
    fig: "Kontur sebuah lagu",
  },
  {
    kicker: "6.3 · Kelas 2–3", title: "Paranada", sub: "lima garis, empat spasi",
    body: `
      <p class="lede">Musik ditulis pada <b>paranada</b>: ${M.LINES.length} garis dan ${M.SPACES.length} spasi.</p>
      <p>Sebuah not bisa berada <b>pada garis</b> (garis melewatinya) atau <b>pada spasi</b> (di antara dua garis). Makin tinggi posisinya pada paranada, makin tinggi tinggi nadanya.</p>
      <p><b>Kunci G</b> di awal memberi tahu nama-namanya. Dari bawah:</p>
      <ul class="rules">
        <li>Garis: <b>${M.LINES.map(sh).join(' ')}</b>, “Every Good Boy Does Fine.”</li>
        <li>Spasi: <b>${M.SPACES.map(sh).join(' ')}</b>, yang membentuk kata FACE.</li>
      </ul>
      ${score({ clef: 'treble', notes: q(M.LINES) + ' | ' + q(M.SPACES), under: M.WALK.map(sh), play: true, bpm: 90, label: "Not-not pada garis E G B D F, lalu not-not pada spasi F A C E" })}
      <p>Musik memakai tujuh huruf, A sampai G, lalu mulai lagi.</p>`,
    cam: cam('staff', 30, { dy: 0.2 }), lit: 'walker', look: {}, scene: 'staff',
    fig: "Garis dan spasi",
  },
  {
    kicker: "6.4 · Kelas 2–4", title: "Langkah, lompatan kecil, dan lompatan besar", sub: "seberapa jauh sebuah melodi bergerak",
    body: `
      <p class="lede">Melodi bisa bergerak sedikit atau banyak.</p>
      <ul class="rules">
        <li><b>Langkah</b> menuju nada yang tepat berikutnya: dari garis ke spasi, atau dari spasi ke garis. ${sh(M.MOVES[0][1])} ke ${sh(M.MOVES[0][2])} adalah sebuah langkah.</li>
        <li><b>Lompatan kecil</b> melewati satu nada: dari garis ke garis, atau dari spasi ke spasi. ${sh(M.MOVES[1][1])} ke ${sh(M.MOVES[1][2])} adalah lompatan kecil.</li>
        <li><b>Lompatan besar</b> melompat lebih jauh. ${sh(M.MOVES[2][1])} naik ke ${sh(M.MOVES[2][2])} adalah lompatan besar.</li>
      </ul>
      ${score({ clef: 'treble', notes: M.MOVES.map(([, a, b]) => `${a}h ${b}h`).join(' | '), under: M.MOVES.flatMap(([k]) => [k, '']), play: true, bpm: 90, label: "Sebuah langkah E ke F, sebuah lompatan kecil E ke G, sebuah lompatan besar E ke C" })}
      <p>Banyak lagu bergerak terutama dengan langkah, dengan beberapa lompatan kecil dan besar untuk memberi kejutan.</p>`,
    cam: cam('steps', 32, { dy: 0.2 }), lit: 'skip', look: {}, scene: 'steps',
    fig: "Sebuah langkah, lompatan kecil, lompatan besar",
  },
  {
    kicker: "6.5 · Kelas 3–5", title: "Skala", sub: "do, re, mi",
    body: `
      <p class="lede"><b>Tangga nada</b> adalah sekumpulan nada yang berurutan, seperti anak tangga.</p>
      <p>Inilah tangga nada C mayor: ${M.SCALE.map(sh).join(' ')}. Penyanyi menamai langkah-langkahnya <b>${M.SOLFA.join(' ')}</b>.</p>
      ${score({ clef: 'treble', notes: q(M.SCALE), under: M.SOLFA, play: true, bpm: 100, label: "Tangga nada C mayor dengan do re mi fa sol la ti do" })}
      <p>Nada pertama, <b>do</b>, terasa seperti rumah. Banyak melodi berakhir di sana. Jika dinyanyikan sampai selesai, “Twinkle” dan “Mary Had a Little Lamb” sama-sama berakhir pada ${sh(M.SCALE[0])}, yaitu do.</p>
      <p>Nada terakhir tangga nada adalah do lagi, ${M.SOLFA.length - 1} langkah lebih tinggi: huruf yang sama, satu <b>oktaf</b> di atasnya.</p>`,
    cam: cam('scale', 26, { dy: -0.4, el: 14 }), lit: 'climber', look: {}, scene: 'scale',
    fig: "Dari do ke do",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  melody: { text: "Sebuah melodi: satu nada demi satu nada.", facts: () => [['notes', `${M.TWINKLE.length}`], ['lowest', sh('C4')], ['highest', sh('A4')]] },
  tuneLine: { text: "Garis menghubungkan nada-nada: naik, turun, naik.", facts: s => { const k = M.at(M.TWINKLE, s.c); return [['now', sh(M.TWINKLE[Math.max(k, 0)].n)]]; } },
  xylo: { text: "Bilah pendek berbunyi tinggi; bilah panjang berbunyi rendah.", facts: () => [['bars', `${M.BARS.length}`], ['from', sh(M.BARS[0])], ['to', sh(M.BARS.at(-1))]] },
  mallet: { text: "Satu pukulan pada setiap ketukan.", facts: s => [['struck', sh(M.STRIKES[M.strikeAt(s.c)])]] },
  staff62: { text: "Makin tinggi pada paranada, makin tinggi tinggi nadanya.", facts: () => [['lines', '5'], ['spaces', '4']] },
  mary: { text: "“Mary Had a Little Lamb”: turun, naik, lalu sama.", facts: () => [['notes', `${M.MARY.length}`], ['beats', '16']] },
  contour: { text: "Kontur: bentuk yang dibuat melodi.", facts: s => { const k = M.at(M.MARY, s.c); return [['now', sh(M.MARY[Math.max(k, 0)].n)], ['move', k > 0 ? M.way(M.move(M.MARY[k - 1].n, M.MARY[k].n)) : 'start']]; } },
  staff63: { text: "Lima garis dan empat spasi.", facts: () => [['lines', M.LINES.map(sh).join(' ')], ['spaces', M.SPACES.map(sh).join(' ')]] },
  walker: { text: "Satu nada, berjalan naik melewati garis-garis, lalu spasi-spasi.", facts: s => { const n = M.WALK[M.walkAt(s.c)]; return [['note', sh(n)], ['on', M.LINES.includes(n) ? "sebuah garis" : "sebuah spasi"]]; } },
  staff64: { text: "Setiap gerakan dimulai dari E, garis paling bawah.", facts: () => [['start', sh('E4')]] },
  ...Object.fromEntries(M.MOVES.map(([k, a, b]) => [k, { text: `Sebuah ${k}: ${sh(a)} ke ${sh(b)}.`, facts: () => [["huruf yang dilewati", `${M.move(a, b)}`]] }])),
  keys: { text: "Tuts putih dari C ke C.", facts: () => [['keys', `${M.SCALE.length}`]] },
  stairs: { text: "Tangga nada: tangga dari nada-nada.", facts: () => [["langkah naik", `${M.SCALE.length - 1}`]] },
  climber: { text: "Naik dari do ke do, lalu kembali ke rumah.", facts: s => { const k = M.climbAt(s.c); return [['now', `${M.SOLFA[k]} (${sh(M.SCALE[k])})`]]; } },
};
