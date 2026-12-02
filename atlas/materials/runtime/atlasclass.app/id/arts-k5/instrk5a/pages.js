// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Families, sizes, notes and dynamics come from model.js; every example plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const TUNE = "C4q C4q G4q G4q A4q A4q G4h";            // the opening of “Twinkle, Twinkle, Little Star” (traditional)
const up = (s, n) => s.replace(/([A-G])(\d)/g, (_, l, o) => l + (+o + n));   // the same tune n octaves higher or lower
const list = xs => xs.slice(0, -1).join(', ') + ' and ' + xs.at(-1);

export const PAGES = [
  {
    kicker: "Bab 7", title: "Alat musik dan bunyinya", sub: "keluarga alat musik, warna bunyi, dan dinamika",
    body: `
      <p class="lede">Sebuah orkestra punya ${M.FAMILIES.length} <b>keluarga</b> alat musik.</p>
      <ul class="rules">${M.FAMILIES.map(f => `<li><b>${f.name[0].toUpperCase() + f.name.slice(1)}</b>: ${f.how}</li>`).join('')}</ul>
      <p>Alat musik dalam satu keluarga menghasilkan bunyi dengan cara yang sama. Dengarkan tiga di antaranya memainkan lagu yang sama.</p>
      <p>${listen(TUNE, { bpm: 100, timbre: 'strings', text: "Tali" })} ${listen(up(TUNE, 1), { bpm: 100, timbre: 'flute', text: "Flute" })} ${listen(TUNE, { bpm: 100, timbre: 'trumpet', text: "Trompet" })}</p>`,
    cam: cam('open', 40, { dy: -0.6, el: 8 }), lit: 'brass', look: {}, scene: 'open',
    fig: "Empat keluarga bergiliran",
  },
  {
    kicker: "7.1 · Kelas K–2", title: "Bunyi adalah getaran", sub: "setiap bunyi berawal dari sesuatu yang bergetar",
    body: `
      <p class="lede">Setiap bunyi berawal dari sesuatu yang bergoyang maju mundur dengan sangat cepat. Ini disebut <b>bergetar</b>.</p>
      <p>Petik sebuah dawai dan ia bergetar. Pukul sebuah drum dan membrannya bergetar.</p>
      <p>Getaran itu mendorong udara. Dorongannya menyebar, seperti riak di kolam, sampai tiba di telingamu. Lalu kamu mendengar bunyinya.</p>
      <p>Ketika getaran berhenti, bunyi pun berhenti. Letakkan telapak tanganmu di atas drum untuk menghentikan dengungnya.</p>`,
    cam: cam('vibrate', 40, { dx: -0.2, dy: -0.4 }), lit: 'string', look: {}, scene: 'vibrate',
    fig: "Sebuah dawai dan sebuah drum, bergetar",
  },
  {
    kicker: "7.2 · Kelas 2–4", title: "Alat gesek dan alat tiup kayu", sub: "alat musik yang lebih besar berbunyi lebih rendah",
    body: `
      <p class="lede">Keluarga <b>alat musik dawai</b>: ${list(M.STRINGS.map(s => s.name))}. Pemain menggesek dawainya dengan busur, atau memetiknya.</p>
      <p>Yang terkecil, biola, memainkan nada tertinggi. Yang terbesar, kontrabas, memainkan nada terendah. Alat musik yang lebih besar punya dawai yang lebih panjang dan lebih tebal, dan bunyinya lebih rendah.</p>
      <p>${listen(up("G4q B4q D5q G5h", 0), { bpm: 90, timbre: 'strings', text: "Tinggi, seperti biola" })} ${listen(up("G4q B4q D5q G5h", -2), { bpm: 90, timbre: 'strings', text: "Rendah, seperti kontrabas" })}</p>
      <p><b>Alat tiup kayu</b> menghasilkan bunyi dari udara yang ditiupkan ke dalam tabung. Menekan tuts atau menutup lubang mengubah nadanya.</p>
      <ul class="rules">${M.WOODWINDS.map(w => `<li><b>${w.name[0].toUpperCase() + w.name.slice(1)}</b>: ${w.reed}</li>`).join('')}</ul>
      <p>Lidah buluh (reed) adalah potongan tipis dari buluh yang bergetar ketika udara melewatinya.</p>`,
    cam: cam('strings', 42, { dx: -0.4, dy: 0.2 }), lit: 'doublebass', look: {}, scene: 'strings',
    fig: "Keluarga biola, dari yang terkecil sampai yang terbesar",
  },
  {
    kicker: "7.3 · Kelas 2–4", title: "Alat tiup logam dan perkusi", sub: "bibir yang bergetar; memukul, menggoyang, menggesek",
    body: `
      <p class="lede">Pemain <b>alat tiup logam</b> menggetarkan bibir mereka pada corong berbentuk cangkir. Getaran itu membuat udara di dalam tabung bergetar.</p>
      <p>Keluarga alat tiup logam: ${list(M.BRASS)}. Katup, atau slide pada trombon, membuat tabung lebih panjang atau lebih pendek. Tabung yang lebih panjang berbunyi lebih rendah.</p>
      <p>${listen('C4q E4q G4q C5h', { bpm: 100, timbre: 'trumpet', text: "Trompet" })}</p>
      <p>Alat musik <b>perkusi</b> dimainkan dengan dipukul, digoyang, atau digesek: drum, xilofon, segitiga, marakas.</p>
      <p>Sebagian memainkan nada dengan tinggi nada yang jelas, seperti xilofon. Sebagian tidak punya tinggi nada yang jelas, seperti drum snare. Mereka menjaga ketukan.</p>
      <p>${listen('C5q D5q E5q F5q G5h', { bpm: 100, timbre: 'piano', text: "Bilah-bilah xilofon, dipukul bergiliran" })}</p>`,
    cam: cam('brass', 40, { dx: -0.7 }), lit: 'mallets', look: {}, scene: 'brass',
    fig: "Alat tiup logam dan perkusi",
  },
  {
    kicker: "7.4 · Kelas 3–5", title: "Warna bunyi", sub: "warna bunyi: mengapa seruling dan terompet terdengar berbeda",
    body: `
      <p class="lede"><b>Timbre</b> (dibaca TAM-ber) atau warna bunyi adalah “warna” dari sebuah bunyi. Itulah yang membuat seruling terdengar seperti seruling.</p>
      <p>Mainkan nada yang sama, ${M.TONE_NOTE}, pada ${list(M.TIMBRES.map(t => t.name))}. Tinggi nadanya sama. Bunyinya tidak.</p>
      <p>${M.TIMBRES.map(t => listen(`${M.TONE_NOTE}w`, { bpm: 80, timbre: t.name, text: t.name[0].toUpperCase() + t.name.slice(1) })).join(' ')}</p>
      <p>Gambar ini menggambarkan setiap bunyi sebagai gelombang. Ketiganya menggetarkan udara dalam jumlah yang sama setiap detik. Tetapi gelombangnya berbentuk berbeda. Gelombang seruling halus. Gelombang terompet bergerigi.</p>
      <p>Kamu bisa membedakan suara orang dengan cara yang sama: suara setiap orang punya timbre-nya sendiri.</p>`,
    cam: cam('timbre', 33, { dy: -0.2 }), lit: 'wave', look: {}, scene: 'timbre',
    fig: "Satu nada, tiga warna bunyi",
  },
  {
    kicker: "7.5 · Kelas K–5", title: "Dinamika", sub: "keras dan lembut: piano, forte, crescendo",
    body: `
      <p class="lede"><b>Dinamika</b> menunjukkan seberapa keras atau lembut sesuatu dimainkan. Pemusik memakai kata-kata Italia, yang ditulis dengan huruf.</p>
      <table class="data"><tr><th>tanda</th><th>kata</th><th>artinya</th></tr>${M.DYN.map(([s, w, m]) => `<tr><td><b><i>${s}</i></b></td><td>${w}</td><td>${m}</td></tr>`).join('')}</table>
      ${score({ clef: 'treble', time: '4/4', notes: "{p} C4q E4q G4h | {f} C4q E4q G4h", play: true, bpm: 90, label: "Sebuah lagu pendek dimainkan piano (lembut), lalu forte (keras)" })}
      <p><b>Crescendo</b> berarti makin lama makin keras. <b>Decrescendo</b> berarti makin lembut. Keduanya digambar sebagai baji, yang disebut tanda garpu: yang satu membuka, yang satu menutup.</p>
      <p>${listen('{pp} C4q {p} E4q {mp} G4q {mf} C5q {f} E5q {ff} G5h', { bpm: 100, timbre: 'strings', text: "Crescendo" })} ${listen('{ff} G5q {f} E5q {mf} C5q {mp} G4q {p} E4q {pp} C4h', { bpm: 100, timbre: 'strings', text: "Decrescendo" })}</p>`,
    cam: cam('dynamics', 32, { dy: -0.3 }), lit: 'hairpins', look: {}, scene: 'dynamics',
    fig: "Makin keras, lalu makin lembut",
  },
];

// breakdowns, one per assembly in world.js
const fam = f => ({ text: `${f.name}: ${f.how}.`, facts: () => [['family', f.name]] });
export const PLATES = {
  ...Object.fromEntries(M.FAMILIES.map(f => [f.key, fam(f)])),
  string: { text: "Dawai yang dipetik bergetar, lalu perlahan berhenti.", facts: s => [['plucks', `setiap ${M.PLUCK} detik`], ["ayunan sekarang", `${Math.round(Math.abs(M.swing(s.c)) * 100)}%`]] },
  drum: { text: "Membran drum bergetar ketika dipukul.", facts: () => [["dimainkan oleh", 'striking']] },
  waves: { text: "Getaran itu menyebar lewat udara sampai ke telingamu.", facts: () => [["merambat di", 'air']] },
  ...Object.fromEntries(M.STRINGS.map(k => [k.name.replace(' ', ''), { text: `${k.name}.`, facts: () => [['length', `sekitar ${k.cm} cm`], ["dawai terendah", k.low]] }])),
  woodwinds2: { text: "Alat tiup kayu: udara yang ditiupkan ke dalam tabung.", facts: () => M.WOODWINDS.map(w => [w.name, w.reed])},
  brass2: { text: "Alat tiup logam: bibir yang bergetar, tabung panjang, corong lebar di ujung.", facts: () => [['family', M.BRASS.join(', ')]] },
  lips: { text: "Bibir bergetar pada corong.", facts: () => [['makes', "udara di dalam tabung bergetar"]] },
  perc2: { text: "Perkusi: dipukul, digoyang, atau digesek.", facts: () => M.PERC.map(p => [p.name, `${p.how}${p.pitched ? ", tinggi nada jelas" : ''}`]) },
  mallets: { text: "Pemukul memukul, dan bilah atau membrannya berdering.", facts: () => [["satu pukulan setiap", `${M.HIT} s`]] },
  board: { text: "Bagaimana udara didorong, digambar menurut waktu.", facts: () => [['shown', "dua getaran"]] },
  wave: { text: "Nada yang sama punya bentuk gelombang yang berbeda pada setiap alat musik.", facts: s => [['instrument', M.TIMBRES[M.turn(s.c, 3)].name], ['note', M.TONE_NOTE]] },
  ...Object.fromEntries(M.TIMBRES.map(t => [t.name, { text: `${t.name[0].toUpperCase() + t.name.slice(1)}: warna bunyinya sendiri.`, facts: () => [['note', M.TONE_NOTE]] }])),
  board5: { text: "Keras lembutnya bunyi, digambar sebagai tinggi gelombang.", facts: () => [['taller', 'louder']] },
  ghost: { text: "Seluruh bagian: lembut, lebih keras, paling keras, lebih lembut, lembut.", facts: () => [['from', 'pp'], ['to', 'ff']] },
  now: { text: "Musik sejauh ini.", facts: s => [['now', `${M.dynAt(s.c)[1]} (${M.dynAt(s.c)[0]})`]] },
  hairpins: { text: "Baji yang membuka: crescendo. Baji yang menutup: decrescendo.", facts: () => [['crescendo', "makin keras"], ['decrescendo', "makin lembut"]] },
};
