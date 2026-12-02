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
    kicker: "Bab 5", title: "Membaca muzik", sub: "nada dan rentak di atas kertas",
    body: `
      <p class="lede">Muzik bertulis ialah graf: <b>ke atas</b> halaman bermaksud nada lebih tinggi, dan <b>kiri ke kanan</b> ialah masa.</p>
      <p>Rajah ini memainkan skala C major. Setiap not terletak satu langkah lebih tinggi pada staf, dan kekuncinya ialah kekunci putih seterusnya di sebelah kanan pada papan kekunci.</p>
      ${score({ clef: 'treble', time: '4/4', notes: `${q(M.C_SCALE.slice(0, 4))} | ${q(M.C_SCALE.slice(4))}`, under: M.C_SCALE.map(M.letter), play: true, bpm: 100, label: "Skala C major, C4 hingga C5, dalam not suku" })}
      <p>Muzik menggunakan hanya tujuh nama huruf, ${T.LETTERS.split('').join(' ')}, kemudian bermula semula. Not kelapan skala itu ialah C lagi, satu <b>oktaf</b> lebih tinggi.</p>
      <p>Bab ini merangkumi staf dan kunci, berapa lama not berbunyi, meter, kres dan mol, serta perkataan untuk kelajuan dan kenyaringan. Tekan <b>Main</b> untuk mendengar sebarang contoh, atau buka sebahagian rajah.</p>`,
    cam: cam('open', 52, { dx: 0.4, dy: 2.4, az: -6, el: 16 }), lit: 'cscale', look: {}, scene: 'open',
    fig: "Naik pada staf, naik pada papan kekunci",
  },
  {
    kicker: '5.1', title: "Staf dan kunci", sub: "garisan, ruang, treble dan bes",
    body: `
      <p class="lede"><b>Staf</b> mempunyai lima garisan dan empat ruang. Setiap garisan atau ruang ialah satu huruf. <b>Kunci</b> di permulaan menyatakan yang mana.</p>
      ${tbl(['clef', "garisan (dari bawah ke atas)", "ruang (dari bawah ke atas)"], [['treble', `${L(M.LINES.treble)}: “${M.SAYINGS.treble[0]}”`, `${L(M.SPACES.treble)}: “${M.SAYINGS.treble[1]}”`], ['bass', `${L(M.LINES.bass)}: “${M.SAYINGS.bass[0]}”`, `${L(M.SPACES.bass)}: “${M.SAYINGS.bass[1]}”`]])}
      <p><b>Kunci treble</b> untuk bunyi yang lebih tinggi: seruling, biola, melodi penyanyi, tangan kanan pemain piano. <b>Kunci bes</b> untuk bunyi yang lebih rendah: tuba, selo, tangan kiri pemain piano. Bersama, ia membentuk <b>staf besar</b>.</p>
      <p><b>C tengah</b> terletak pada garisan tambahan pendek, <b>garisan tambahan</b>, tepat di bawah staf treble dan tepat di atas staf bes.</p>`,
    cam: cam('staff', 42, { dy: 3.4, el: 6 }), lit: 'walker', look: {}, scene: 'staff',
    fig: "Garisan dan ruang bagi kedua-dua kunci",
  },
  {
    kicker: '5.2', title: "Nilai not", sub: "berapa lama setiap not berbunyi",
    body: `
      <p class="lede">Bentuk sesuatu not menyatakan berapa lama ia berbunyi, dikira dalam <b>ketukan</b>. Apabila not suku mendapat satu ketukan:</p>
      ${tbl(['note', 'beats', "berapa banyak memenuhi satu not penuh"], M.VALUES.map(v => [v.name, `${v.beats}`, `${M.count(v)}`]))}
      <p>Setiap nilai ialah separuh daripada nilai sebelumnya. <b>Titik</b> selepas sesuatu not menambah separuh lagi nilainya: not separuh bertitik berbunyi selama ${M.dotted(2)} ketukan.</p>
      <p>Setiap nilai not mempunyai <b>rehat</b> yang sepadan, kesenyapan dengan panjang yang sama.</p>
      ${listen('C5w', { bpm: 90, text: "Satu not penuh" })} ${listen('C5q C5q C5q C5q', { bpm: 90, text: "Empat not suku" })} ${listen('C5e C5e C5e C5e C5e C5e C5e C5e', { bpm: 90, text: "Lapan not kelapan" })}`,
    cam: cam('values', 48, { dx: -1.5, dy: 3.6, el: 6 }), lit: 'v_q', look: {}, scene: 'values',
    fig: "Satu not penuh, dipecahkan",
  },
  {
    kicker: '5.3', title: "Metrum dan tanda masa", sub: "ketukan dikumpulkan ke dalam ukuran",
    body: `
      <p class="lede">Ketukan datang dalam kumpulan yang dipanggil <b>ukuran</b>, ditandakan dengan garis bar. <b>Isyarat masa</b> di permulaan menyatakan bagaimana ia dikumpulkan.</p>
      <ul class="rules"><li><b>Nombor atas:</b> berapa banyak ketukan dalam setiap ukuran.</li><li><b>Nombor bawah:</b> not mana yang mendapat satu ketukan (4 bermaksud not suku).</li></ul>
      ${tbl(["tanda masa", "ketukan dalam satu ukuran", "terasa seperti"], [['2/4', '2', "perarakan: KUAT lemah"], ['3/4', '3', "waltz: KUAT lemah lemah"], ['4/4', '4', "kebanyakan lagu pop: KUAT lemah sederhana lemah"]])}
      <p>Ketukan pertama setiap ukuran, <b>ketukan turun</b>, ialah yang paling kuat. Dalam rajah, ${M.BEATS_RUN} ketukan membentuk ${M.MEASURES.join(', ')} ukuran 2/4, 3/4 dan 4/4.</p>
      ${score({ clef: 'treble', time: '3/4', notes: "C5q> G4q G4q | C5q> G4q G4q", play: true, bpm: 120, label: "Dua ukuran 3/4, ketukan turun diberi penekanan" })}`,
    cam: cam('meter', 46, { dx: -2.5, dy: 3.2, el: 6 }), lit: 'm_3', look: {}, scene: 'meter',
    fig: "Ukuran 2, 3 dan 4 ketukan",
  },
  {
    kicker: '5.4', title: "Kres, mol dan isyarat kunci", sub: "menggerakkan not sebanyak separuh langkah",
    body: `
      <p class="lede"><b>Separuh langkah</b> ialah jarak dari satu kekunci ke kekunci seterusnya pada papan kekunci, hitam atau putih.</p>
      <ul class="rules"><li><b>Kres (♯):</b> menaikkan not separuh langkah. F♯ ialah kekunci hitam tepat di kanan F.</li><li><b>Mol (♭):</b> menurunkan not separuh langkah. B♭ ialah kekunci hitam tepat di kiri B.</li><li><b>Pugar (♮):</b> membatalkan kres atau mol.</li></ul>
      <p>Kres atau mol yang ditulis di sebelah not ialah <b>tanda kebetulan</b>; ia kekal sehingga akhir ukuran.</p>
      <p><b>Isyarat kunci</b> meletakkan kres atau mol di permulaan setiap baris sebaliknya, supaya ia terpakai kepada keseluruhan karya:</p>
      ${tbl(['key', "isyarat kunci"], M.SIGS.map(k => [T.keyName(k), M.sigText(k)]))}`,
    cam: cam('acc', 50, { dy: 3, el: 8 }), lit: 'changed', look: {}, scene: 'acc',
    fig: "Tanda kebetulan dan isyarat kunci",
  },
  {
    kicker: '5.5', title: "Tempo dan dinamik", sub: "betapa pantas dan betapa kuat",
    body: `
      <p class="lede"><b>Tempo</b> ialah kelajuan ketukan. Komposer menulisnya dalam perkataan Itali, atau dalam ketukan seminit.</p>
      ${tbl(['word', 'means', "contohnya"], M.TEMPOS.map(([w, d, b]) => [w, d, `${b} ketukan seminit`]))}
      <p><b>Dinamik</b> ialah betapa kuat atau lembut untuk bermain:</p>
      ${tbl(['sign', "Itali", 'means'], M.DYN)}
      <p><b>Crescendo</b> bermaksud menjadi semakin kuat; <b>decrescendo</b> (atau diminuendo) bermaksud menjadi semakin lembut.</p>
      ${listen('{p} C5q {mp} D5q {mf} E5q {f} F5q {f} G5q {mf} F5q {mp} E5q {p} D5q', { bpm: 90, text: "Satu crescendo, kemudian satu decrescendo" })}`,
    cam: cam('expr', 50, { dy: 3, el: 6 }), lit: 'dynamics', look: {}, scene: 'expr',
    fig: "Tempo dan dinamik",
  },
];

export const PLATES = {
  keyboard: { text: "Tujuh kekunci putih untuk satu oktaf, dinamakan A hingga G, dengan lima kekunci hitam di antaranya.", facts: () => [["kekunci putih setiap oktaf", '7'], ["kekunci hitam setiap oktaf", '5']] },
  staff0: { text: "Staf treble.", facts: () => [['lines', '5'], ['spaces', '4']] },
  cscale: { text: "Skala C major, C ke C.", facts: s => { const a = M.openAt(s); return [['notes', `${M.C_SCALE.length}`], ['now', a.k >= 0 ? T.show(M.C_SCALE[a.k]) : '—']]; } },
  treble: { text: "Kunci treble, untuk not yang lebih tinggi.", facts: () => [['lines', L(M.LINES.treble)], ['spaces', L(M.SPACES.treble)]] },
  bass: { text: "Kunci bes, untuk not yang lebih rendah.", facts: () => [['lines', L(M.LINES.bass)], ['spaces', L(M.SPACES.bass)]] },
  walker: { text: "Satu not pada staf: garisan atau ruangnya memberikan hurufnya.", facts: s => { const [c, n, kind] = M.WALK[M.walkAt(s).k]; return [['clef', c], ["on a", kind], ['letter', M.letter(n)]]; } },
  ...Object.fromEntries(M.VALUES.map(v => [`v_${v.d}`, { text: `${v.name[0].toUpperCase() + v.name.slice(1)}: ${M.count(v)} memenuhi satu not penuh.`, facts: () => [["ketukan setiap satu", `${v.beats}`], ["untuk satu not penuh", `${M.count(v)}`]] }])),
  ...Object.fromEntries(M.METERS.map((m, i) => [`m_${m.beats}`, { text: `${m.ts}: ${m.beats} ketukan dalam setiap ukuran, yang pertama kuat.`, facts: s => [['now', `ketukan ${M.beatAt(s).b % m.beats + 1} daripada ${m.beats}`], ["ukuran dalam rajah", `${M.MEASURES[i]}`]] }])),
  staff4: { text: "Satu staf treble.", facts: () => [['clef', 'treble']] },
  kb4: { text: "Satu oktaf kekunci, C ke C. Setiap kekunci berjarak separuh langkah daripada yang seterusnya.", facts: () => [["separuh langkah dalam satu oktaf", '12']] },
  changed: { text: "Not itu, diubah oleh tanda kebetulan.", facts: s => { const [n, d] = M.ACC[M.accAt(s).k]; return [['note', T.show(n)], ['why', d]]; } },
  ...Object.fromEntries(M.SIGS.map(k => [`sig_${k}`, { text: `Isyarat kunci ${T.keyName(k)}.`, facts: () => [['signature', M.sigText(k)]] }])),
  tempo: { text: "Tiga ketukan pada tiga tempo.", facts: () => M.TEMPOS.map(([w, , b]) => [w, `${b} seminit`]) },
  dynamics: { text: "Lapan not, menjadi semakin kuat, kemudian semakin lembut.", facts: () => [['from', 'p'], ['to', 'f'], ["kembali ke", 'p']] },
};
