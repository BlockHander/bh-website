// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Notes and counts come from model.js (and ../theory.js); every score is drawn by
// ../score.js and plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const { T } = M;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const q = ns => ns.map(n => n + 'q').join(' ');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const L = ns => ns.map(M.letter).join(' ');
const beatsW = b => `${b} beat${b === 1 ? '' : ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '')}`;

export const PAGES = [
  {
    kicker: "Bab 5", title: "Membaca notasi musik", sub: "tinggi nada dan ritme di atas kertas",
    body: `
      <p class="lede">Musik tertulis adalah sebuah grafik: <b>ke atas</b> pada halaman berarti nada makin tinggi, dan <b>dari kiri ke kanan</b> adalah waktu.</p>
      <p>Gambar ini memainkan tangga nada C mayor. Setiap not berada satu langkah lebih tinggi pada paranada, dan tutsnya adalah tuts putih berikutnya di sebelah kanan pada keyboard.</p>
      ${score({ clef: 'treble', time: '4/4', notes: `${q(M.C_SCALE.slice(0, 4))} | ${q(M.C_SCALE.slice(4))}`, under: M.C_SCALE.map(M.letter), play: true, bpm: 100, label: "Tangga nada C mayor, C4 sampai C5, dalam not seperempat" })}
      <p>Musik hanya memakai tujuh nama huruf, ${T.LETTERS.split('').join(' ')}, lalu mulai lagi. Not kedelapan tangga nada adalah C lagi, satu <b>oktaf</b> lebih tinggi.</p>
      <p>Bab ini membahas paranada dan kunci, berapa lama not berbunyi, birama, kres dan mol, serta kata-kata untuk kecepatan dan kekerasan bunyi. Tekan <b>Putar</b> untuk mendengar contoh mana pun, atau buka salah satu bagian gambar.</p>`,
    cam: cam('open', 52, { dx: 0.4, dy: 2.4, az: -6, el: 16 }), lit: 'cscale', look: {}, scene: 'open',
    fig: "Naik di paranada, naik di keyboard",
  },
  {
    kicker: '5.1', title: "Paranada dan kunci", sub: "garis, spasi, kunci G dan kunci F",
    body: `
      <p class="lede"><b>Paranada</b> punya lima garis dan empat spasi. Setiap garis atau spasi adalah satu huruf. <b>Kunci</b> di awal menyatakan yang mana.</p>
      ${tbl(['clef', "garis (dari bawah)", "spasi (dari bawah)"], [['treble', `${L(M.LINES.treble)}: “${M.SAYINGS.treble[0]}”`, `${L(M.SPACES.treble)}: “${M.SAYINGS.treble[1]}”`], ['bass', `${L(M.LINES.bass)}: “${M.SAYINGS.bass[0]}”`, `${L(M.SPACES.bass)}: “${M.SAYINGS.bass[1]}”`]])}
      <p><b>Kunci G</b> (treble) untuk bunyi yang lebih tinggi: seruling, biola, melodi penyanyi, tangan kanan pemain piano. <b>Kunci F</b> (bass) untuk bunyi yang lebih rendah: tuba, selo, tangan kiri pemain piano. Keduanya bersama membentuk <b>paranada besar</b> (grand staff).</p>
      <p><b>C tengah</b> terletak pada garis tambahan yang pendek, yaitu <b>garis bantu</b>, tepat di bawah paranada kunci G dan tepat di atas paranada kunci F.</p>`,
    cam: cam('staff', 42, { dy: 3.4, el: 6 }), lit: 'walker', look: {}, scene: 'staff',
    fig: "Garis dan spasi pada kedua kunci",
  },
  {
    kicker: '5.2', title: "Nilai not", sub: "berapa lama setiap not berbunyi",
    body: `
      <p class="lede">Bentuk sebuah not menyatakan berapa lama ia berbunyi, dihitung dalam <b>ketukan</b>. Bila not seperempat bernilai satu ketukan:</p>
      ${tbl(['note', 'beats', "berapa banyak yang memenuhi satu not penuh"], M.VALUES.map(v => [v.name, `${v.beats}`, `${M.count(v)}`]))}
      <p>Setiap nilai adalah setengah dari nilai sebelumnya. Sebuah <b>titik</b> di belakang not menambah setengah dari nilainya lagi: not setengah bertitik berbunyi selama ${M.dotted(2)} ketukan.</p>
      <p>Setiap nilai not punya <b>tanda diam</b> yang sepadan, yaitu hening dengan panjang yang sama.</p>
      ${listen('C5w', { bpm: 90, text: "Sebuah not penuh" })} ${listen('C5q C5q C5q C5q', { bpm: 90, text: "Empat not seperempat" })} ${listen('C5e C5e C5e C5e C5e C5e C5e C5e', { bpm: 90, text: "Delapan not seperdelapan" })}`,
    cam: cam('values', 48, { dx: -1.5, dy: 3.6, el: 6 }), lit: 'v_q', look: {}, scene: 'values',
    fig: "Sebuah not penuh, dibagi",
  },
  {
    kicker: '5.3', title: "Meter dan tanda birama", sub: "ketukan yang dikelompokkan menjadi birama",
    body: `
      <p class="lede">Ketukan datang dalam kelompok yang disebut <b>birama</b>, dibatasi oleh garis birama. <b>Tanda birama</b> di awal menyatakan bagaimana ketukan itu dikelompokkan.</p>
      <ul class="rules"><li><b>Angka atas:</b> berapa ketukan dalam setiap birama.</li><li><b>Angka bawah:</b> not mana yang bernilai satu ketukan (4 berarti not seperempat).</li></ul>
      ${tbl(["tanda birama", "ketukan dalam satu birama", "terasa seperti"], [['2/4', '2', "mars: KUAT lemah"], ['3/4', '3', "waltz: KUAT lemah lemah"], ['4/4', '4', "kebanyakan lagu pop: KUAT lemah sedang lemah"]])}
      <p>Ketukan pertama setiap birama, yaitu <b>ketukan jatuh</b> (downbeat), adalah yang terkuat. Pada gambar ini, ${M.BEATS_RUN} ketukan membentuk ${M.MEASURES.join(', ')} birama 2/4, 3/4, dan 4/4.</p>
      ${score({ clef: 'treble', time: '3/4', notes: "C5q> G4q G4q | C5q> G4q G4q", play: true, bpm: 120, label: "Dua birama 3/4, ketukan jatuh diberi aksen" })}`,
    cam: cam('meter', 46, { dx: -2.5, dy: 3.2, el: 6 }), lit: 'm_3', look: {}, scene: 'meter',
    fig: "Birama berisi 2, 3, dan 4 ketukan",
  },
  {
    kicker: '5.4', title: "Kres, mol, dan tanda kunci", sub: "menggeser sebuah not setengah langkah",
    body: `
      <p class="lede"><b>Setengah langkah</b> adalah jarak dari satu tuts ke tuts berikutnya pada keyboard, hitam atau putih.</p>
      <ul class="rules"><li><b>Kres (♯):</b> menaikkan sebuah not setengah langkah. F♯ adalah tuts hitam tepat di kanan F.</li><li><b>Mol (♭):</b> menurunkan sebuah not setengah langkah. B♭ adalah tuts hitam tepat di kiri B.</li><li><b>Pengembali (♮):</b> membatalkan kres atau mol.</li></ul>
      <p>Kres atau mol yang ditulis di samping sebuah not disebut <b>tanda kromatik</b> (accidental); berlaku sampai akhir birama.</p>
      <p><b>Tanda kunci</b> menaruh kres atau mol di awal setiap baris, sehingga berlaku untuk seluruh karya:</p>
      ${tbl(['key', "tanda kunci"], M.SIGS.map(k => [T.keyName(k), M.sigText(k)]))}`,
    cam: cam('acc', 50, { dy: 3, el: 8 }), lit: 'changed', look: {}, scene: 'acc',
    fig: "Tanda kromatik dan tanda kunci",
  },
  {
    kicker: '5.5', title: "Tempo dan dinamika", sub: "seberapa cepat dan seberapa keras",
    body: `
      <p class="lede"><b>Tempo</b> adalah kecepatan ketukan. Komponis menuliskannya dengan kata-kata Italia, atau dengan ketukan per menit.</p>
      ${tbl(['word', 'means', "contohnya"], M.TEMPOS.map(([w, d, b]) => [w, d, `${b} ketukan per menit`]))}
      <p><b>Dinamika</b> adalah seberapa keras atau lembut memainkannya:</p>
      ${tbl(['sign', "Italia", 'means'], M.DYN)}
      <p><b>Crescendo</b> berarti makin lama makin keras; <b>decrescendo</b> (atau diminuendo) berarti makin lama makin lembut.</p>
      ${listen('{p} C5q {mp} D5q {mf} E5q {f} F5q {f} G5q {mf} F5q {mp} E5q {p} D5q', { bpm: 90, text: "Sebuah crescendo, lalu sebuah decrescendo" })}`,
    cam: cam('expr', 50, { dy: 3, el: 6 }), lit: 'dynamics', look: {}, scene: 'expr',
    fig: "Tempo dan dinamika",
  },
];

export const PLATES = {
  keyboard: { text: "Tujuh tuts putih dalam satu oktaf, dinamai A sampai G, dengan lima tuts hitam di antaranya.", facts: () => [["tuts putih per oktaf", '7'], ["tuts hitam per oktaf", '5']] },
  staff0: { text: "Paranada kunci G.", facts: () => [['lines', '5'], ['spaces', '4']] },
  cscale: { text: "Tangga nada C mayor, dari C ke C.", facts: s => { const a = M.openAt(s); return [['notes', `${M.C_SCALE.length}`], ['now', a.k >= 0 ? T.show(M.C_SCALE[a.k]) : '—']]; } },
  treble: { text: "Kunci G, untuk not yang lebih tinggi.", facts: () => [['lines', L(M.LINES.treble)], ['spaces', L(M.SPACES.treble)]] },
  bass: { text: "Kunci F, untuk not yang lebih rendah.", facts: () => [['lines', L(M.LINES.bass)], ['spaces', L(M.SPACES.bass)]] },
  walker: { text: "Sebuah not pada paranada: garis atau spasinya menentukan hurufnya.", facts: s => { const [c, n, kind] = M.WALK[M.walkAt(s).k]; return [['clef', c], ["on a", kind], ['letter', M.letter(n)]]; } },
  ...Object.fromEntries(M.VALUES.map(v => [`v_${v.d}`, { text: `${v.name[0].toUpperCase() + v.name.slice(1)}: ${M.count(v)} memenuhi satu not penuh.`, facts: () => [["ketukan masing-masing", `${v.beats}`], ["untuk satu not penuh", `${M.count(v)}`]] }])),
  ...Object.fromEntries(M.METERS.map((m, i) => [`m_${m.beats}`, { text: `${m.ts}: ${m.beats} ketukan dalam setiap birama, yang pertama kuat.`, facts: s => [['now', `ketukan ${M.beatAt(s).b % m.beats + 1} dari ${m.beats}`], ["birama pada gambar", `${M.MEASURES[i]}`]] }])),
  staff4: { text: "Sebuah paranada kunci G.", facts: () => [['clef', 'treble']] },
  kb4: { text: "Satu oktaf tuts, dari C ke C. Setiap tuts berjarak setengah langkah dari tuts berikutnya.", facts: () => [["setengah langkah dalam satu oktaf", '12']] },
  changed: { text: "Not itu, diubah oleh tanda kromatik.", facts: s => { const [n, d] = M.ACC[M.accAt(s).k]; return [['note', T.show(n)], ['why', d]]; } },
  ...Object.fromEntries(M.SIGS.map(k => [`sig_${k}`, { text: `Tanda kunci ${T.keyName(k)}.`, facts: () => [['signature', M.sigText(k)]] }])),
  tempo: { text: "Tiga ketukan pada tiga tempo.", facts: () => M.TEMPOS.map(([w, , b]) => [w, `${b} per menit`]) },
  dynamics: { text: "Delapan not, makin keras, lalu makin lembut.", facts: () => [['from', 'p'], ['to', 'f'], ["kembali ke", 'p']] },
};
