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
      <p class="lede">Setiap bunyi muzik mempunyai <b>nada</b>: betapa tinggi atau rendahnya.</p>
      <p><b>Melodi</b> ialah garis nada, satu demi satu: bahagian lagu yang anda nyanyikan atau dendangkan.</p>
      <p>Rajah melukis “Twinkle, Twinkle, Little Star” sebagai titik. Titik yang lebih tinggi ialah not yang lebih tinggi. Garis merah menyambungkannya.</p>
      ${score({ clef: 'treble', time: '4/4', notes: bars(M.TWINKLE), under: M.TWINKLE_WORDS, play: true, bpm: 100, label: "Twinkle, Twinkle, Little Star: C C G G A A G, F F E E D D C" })}`,
    cam: cam('open', 32, { dy: -0.2, el: 8 }), lit: 'tuneLine', look: {}, scene: 'open',
    fig: "Sebuah melodi, sebagai titik",
  },
  {
    kicker: "6.1 · Gred K–1", title: "Tinggi dan rendah", sub: 'pitch',
    body: `
      <p class="lede"><b>Nada</b> ialah betapa tinggi atau rendahnya sesuatu bunyi.</p>
      <p>Kicauan burung tinggi. Dentuman dram besar rendah.</p>
      <p>Pada xilofon, bar yang <b>pendek</b> berbunyi <b>tinggi</b> dan bar yang <b>panjang</b> berbunyi <b>rendah</b>. Ini ada ${M.BARS.length} bar, dari ${sh(M.BARS[0])} naik ke ${sh(M.BARS.at(-1))} yang seterusnya.</p>
      ${listen(q(M.STRIKES), { bpm: 120, text: "Naik bar dan kembali turun" })}
      <p>Alat muzik yang besar biasanya berbunyi lebih rendah daripada yang kecil: tuba lebih rendah daripada trompet, selo lebih rendah daripada biola.</p>`,
    cam: cam('high', 30, { dy: 0.2, el: 10 }), lit: 'xylo', look: {}, scene: 'high',
    fig: "Bar lebih pendek, bunyi lebih tinggi",
  },
  {
    kicker: "6.2 · Gred 1–2", title: "Melodi bergerak", sub: "naik, turun, atau sama",
    body: `
      <p class="lede">Dari satu not ke not seterusnya, melodi <b>naik</b>, <b>turun</b>, atau kekal <b>sama</b>.</p>
      <p>Nyanyikan “Mary Had a Little Lamb.” Ia bermula dengan turun: ${M.MARY.slice(0, 3).map(o => sh(o.n)).join(', ')}. Kemudian ia naik semula. Kemudian ia mengulang satu not: ${M.MARY.slice(4, 7).map(o => sh(o.n)).join(', ')}.</p>
      ${score({ clef: 'treble', time: '4/4', notes: bars(M.MARY), under: M.MARY_WORDS, play: true, bpm: 100, label: "Mary Had a Little Lamb: E D C D E E E, D D D, E G G" })}
      <p>Bentuk yang dibuat oleh not-not itu, naik dan turun, ialah <b>kontur</b> melodi. Garis merah melukisnya.</p>
      <p>Anda boleh menunjukkan kontur dengan tangan anda: tinggi untuk not tinggi, rendah untuk not rendah.</p>`,
    cam: cam('contour', 34, { dy: 0.2 }), lit: 'contour', look: {}, scene: 'contour',
    fig: "Kontur sebuah lagu",
  },
  {
    kicker: "6.3 · Gred 2–3", title: "Staf", sub: "lima garis, empat ruang",
    body: `
      <p class="lede">Muzik ditulis pada <b>staf</b>: ${M.LINES.length} garis dan ${M.SPACES.length} ruang.</p>
      <p>Sebuah not boleh terletak <b>pada garis</b> (garis melalui not itu) atau <b>dalam ruang</b> (di antara dua garis). Semakin tinggi pada staf, semakin tinggi nadanya.</p>
      <p><b>Kunci treble</b> di permulaan memberitahu kita namanya. Dari bawah:</p>
      <ul class="rules">
        <li>Garis: <b>${M.LINES.map(sh).join(' ')}</b>, “Every Good Boy Does Fine.”</li>
        <li>Ruang: <b>${M.SPACES.map(sh).join(' ')}</b>, yang mengeja FACE.</li>
      </ul>
      ${score({ clef: 'treble', notes: q(M.LINES) + ' | ' + q(M.SPACES), under: M.WALK.map(sh), play: true, bpm: 90, label: "Not garis E G B D F, kemudian not ruang F A C E" })}
      <p>Muzik menggunakan tujuh huruf, A hingga G, kemudian bermula semula.</p>`,
    cam: cam('staff', 30, { dy: 0.2 }), lit: 'walker', look: {}, scene: 'staff',
    fig: "Garis dan ruang",
  },
  {
    kicker: "6.4 · Gred 2–4", title: "Langkah, langkauan dan lompatan", sub: "sejauh mana melodi bergerak",
    body: `
      <p class="lede">Melodi boleh bergerak sedikit atau banyak.</p>
      <ul class="rules">
        <li><b>Langkah</b> menuju ke not yang betul-betul seterusnya: garis ke ruang, atau ruang ke garis. ${sh(M.MOVES[0][1])} ke ${sh(M.MOVES[0][2])} ialah satu langkah.</li>
        <li><b>Langkauan</b> melompati satu not: garis ke garis, atau ruang ke ruang. ${sh(M.MOVES[1][1])} ke ${sh(M.MOVES[1][2])} ialah satu langkauan.</li>
        <li><b>Lompatan</b> melompat lebih jauh. ${sh(M.MOVES[2][1])} naik ke ${sh(M.MOVES[2][2])} ialah satu lompatan.</li>
      </ul>
      ${score({ clef: 'treble', notes: M.MOVES.map(([, a, b]) => `${a}h ${b}h`).join(' | '), under: M.MOVES.flatMap(([k]) => [k, '']), play: true, bpm: 90, label: "Satu langkah E ke F, satu langkauan E ke G, satu lompatan E ke C" })}
      <p>Banyak lagu bergerak kebanyakannya dengan langkah, dengan beberapa langkauan dan lompatan untuk kejutan.</p>`,
    cam: cam('steps', 32, { dy: 0.2 }), lit: 'skip', look: {}, scene: 'steps',
    fig: "Satu langkah, satu langkauan, satu lompatan",
  },
  {
    kicker: "6.5 · Gred 3–5", title: "Skala", sub: "do, re, mi",
    body: `
      <p class="lede"><b>Skala</b> ialah satu set not mengikut urutan, seperti tangga.</p>
      <p>Ini skala C major: ${M.SCALE.map(sh).join(' ')}. Penyanyi menamakan langkahnya <b>${M.SOLFA.join(' ')}</b>.</p>
      ${score({ clef: 'treble', notes: q(M.SCALE), under: M.SOLFA, play: true, bpm: 100, label: "Skala C major dengan do re mi fa sol la ti do" })}
      <p>Not pertama, <b>do</b>, terasa seperti rumah. Banyak melodi berakhir di situ. Apabila dinyanyikan sepenuhnya, “Twinkle” dan “Mary Had a Little Lamb” kedua-duanya berakhir pada ${sh(M.SCALE[0])}, iaitu do.</p>
      <p>Not terakhir skala ialah do lagi, ${M.SOLFA.length - 1} langkah lebih tinggi: huruf yang sama, satu <b>oktaf</b> ke atas.</p>`,
    cam: cam('scale', 26, { dy: -0.4, el: 14 }), lit: 'climber', look: {}, scene: 'scale',
    fig: "Do ke do",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  melody: { text: "Sebuah melodi: satu not selepas yang lain.", facts: () => [['notes', `${M.TWINKLE.length}`], ['lowest', sh('C4')], ['highest', sh('A4')]] },
  tuneLine: { text: "Garis itu menyambungkan not: naik, turun, naik.", facts: s => { const k = M.at(M.TWINKLE, s.c); return [['now', sh(M.TWINKLE[Math.max(k, 0)].n)]]; } },
  xylo: { text: "Bar pendek berbunyi tinggi; bar panjang berbunyi rendah.", facts: () => [['bars', `${M.BARS.length}`], ['from', sh(M.BARS[0])], ['to', sh(M.BARS.at(-1))]] },
  mallet: { text: "Satu pukulan pada setiap denyutan.", facts: s => [['struck', sh(M.STRIKES[M.strikeAt(s.c)])]] },
  staff62: { text: "Lebih tinggi pada staf bermakna nada lebih tinggi.", facts: () => [['lines', '5'], ['spaces', '4']] },
  mary: { text: "“Mary Had a Little Lamb”: turun, naik, kemudian sama.", facts: () => [['notes', `${M.MARY.length}`], ['beats', '16']] },
  contour: { text: "Kontur: bentuk yang dibuat oleh melodi.", facts: s => { const k = M.at(M.MARY, s.c); return [['now', sh(M.MARY[Math.max(k, 0)].n)], ['move', k > 0 ? M.way(M.move(M.MARY[k - 1].n, M.MARY[k].n)) : 'start']]; } },
  staff63: { text: "Lima garis dan empat ruang.", facts: () => [['lines', M.LINES.map(sh).join(' ')], ['spaces', M.SPACES.map(sh).join(' ')]] },
  walker: { text: "Satu not, berjalan naik garis, kemudian ruang.", facts: s => { const n = M.WALK[M.walkAt(s.c)]; return [['note', sh(n)], ['on', M.LINES.includes(n) ? "satu garis" : "satu ruang"]]; } },
  staff64: { text: "Setiap pergerakan bermula pada E, garis paling bawah.", facts: () => [['start', sh('E4')]] },
  ...Object.fromEntries(M.MOVES.map(([k, a, b]) => [k, { text: `Satu ${k}: ${sh(a)} ke ${sh(b)}.`, facts: () => [["huruf yang dilalui", `${M.move(a, b)}`]] }])),
  keys: { text: "Kekunci putih dari C ke C.", facts: () => [['keys', `${M.SCALE.length}`]] },
  stairs: { text: "Skala: tangga not.", facts: () => [["langkah ke atas", `${M.SCALE.length - 1}`]] },
  climber: { text: "Naik dari do ke do, dan kembali ke rumah.", facts: s => { const k = M.climbAt(s.c); return [['now', `${M.SOLFA[k]} (${sh(M.SCALE[k])})`]]; } },
};
