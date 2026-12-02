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
    kicker: "Bab 7", title: "Alat muzik dan bunyinya", sub: "keluarga, timbre dan dinamik",
    body: `
      <p class="lede">Sebuah orkestra mempunyai ${M.FAMILIES.length} <b>keluarga</b> alat muzik.</p>
      <ul class="rules">${M.FAMILIES.map(f => `<li><b>${f.name[0].toUpperCase() + f.name.slice(1)}</b>: ${f.how}</li>`).join('')}</ul>
      <p>Alat muzik dalam satu keluarga menghasilkan bunyi dengan cara yang sama. Dengar tiga daripadanya memainkan lagu yang sama.</p>
      <p>${listen(TUNE, { bpm: 100, timbre: 'strings', text: "Tali" })} ${listen(up(TUNE, 1), { bpm: 100, timbre: 'flute', text: "Seruling" })} ${listen(TUNE, { bpm: 100, timbre: 'trumpet', text: "Trompet" })}</p>`,
    cam: cam('open', 40, { dy: -0.6, el: 8 }), lit: 'brass', look: {}, scene: 'open',
    fig: "Empat keluarga bermain bergilir-gilir",
  },
  {
    kicker: "7.1 · Gred K–2", title: "Bunyi ialah getaran", sub: "setiap bunyi bermula dengan sesuatu yang bergetar",
    body: `
      <p class="lede">Setiap bunyi bermula dengan sesuatu yang bergoyang ke depan dan ke belakang dengan sangat laju. Ini dipanggil <b>bergetar</b>.</p>
      <p>Petik tali dan ia bergetar. Pukul dram dan kulitnya bergetar.</p>
      <p>Goyangan itu menolak udara. Tolakan itu merebak, seperti riak di kolam, sehingga sampai ke telinga anda. Kemudian anda mendengar bunyi itu.</p>
      <p>Apabila goyangan berhenti, bunyi pun berhenti. Letakkan tangan anda rata pada dram untuk menghentikan dengungannya.</p>`,
    cam: cam('vibrate', 40, { dx: -0.2, dy: -0.4 }), lit: 'string', look: {}, scene: 'vibrate',
    fig: "Sebuah tali dan sebuah dram, bergetar",
  },
  {
    kicker: "7.2 · Gred 2–4", title: "Alat bertali dan alat tiupan kayu", sub: "alat yang lebih besar bermain lebih rendah",
    body: `
      <p class="lede">Keluarga <b>alat bertali</b>: ${list(M.STRINGS.map(s => s.name))}. Pemain menggesek tali dengan busur, atau memetiknya.</p>
      <p>Yang paling kecil, biola, memainkan not paling tinggi. Yang paling besar, bes berganda, memainkan not paling rendah. Alat yang lebih besar mempunyai tali yang lebih panjang dan lebih tebal, dan bunyinya lebih rendah.</p>
      <p>${listen(up("G4q B4q D5q G5h", 0), { bpm: 90, timbre: 'strings', text: "Tinggi, seperti biola" })} ${listen(up("G4q B4q D5q G5h", -2), { bpm: 90, timbre: 'strings', text: "Rendah, seperti bes berganda" })}</p>
      <p><b>Alat tiupan kayu</b> menghasilkan bunyi dengan udara yang ditiup ke dalam tiub. Menekan kekunci atau menutup lubang mengubah not.</p>
      <ul class="rules">${M.WOODWINDS.map(w => `<li><b>${w.name[0].toUpperCase() + w.name.slice(1)}</b>: ${w.reed}</li>`).join('')}</ul>
      <p>Buluh ialah jalur nipis daripada buluh yang bergetar apabila udara melaluinya.</p>`,
    cam: cam('strings', 42, { dx: -0.4, dy: 0.2 }), lit: 'doublebass', look: {}, scene: 'strings',
    fig: "Keluarga biola, dari yang paling kecil hingga paling besar",
  },
  {
    kicker: "7.3 · Gred 2–4", title: "Loyang dan perkusi", sub: "bibir bergetar; memukul, menggoncang, menggesek",
    body: `
      <p class="lede">Pemain <b>loyang</b> menggetarkan bibir mereka ke dalam corong berbentuk cawan. Getaran itu membuat udara dalam tiub bergetar.</p>
      <p>Keluarga loyang: ${list(M.BRASS)}. Injap, atau gelongsor trombon, menjadikan tiub lebih panjang atau lebih pendek. Tiub yang lebih panjang bermain lebih rendah.</p>
      <p>${listen('C4q E4q G4q C5h', { bpm: 100, timbre: 'trumpet', text: "Trompet" })}</p>
      <p>Alat <b>perkusi</b> dimainkan dengan memukul, menggoncang atau menggesekkannya: dram, xilofon, triangle, maraca.</p>
      <p>Ada yang memainkan not dengan nada yang jelas, seperti xilofon. Ada yang tiada nada yang jelas, seperti dram snar. Ia menjaga denyutan.</p>
      <p>${listen('C5q D5q E5q F5q G5h', { bpm: 100, timbre: 'piano', text: "Bar xilofon, dipukul bergilir-gilir" })}</p>`,
    cam: cam('brass', 40, { dx: -0.7 }), lit: 'mallets', look: {}, scene: 'brass',
    fig: "Loyang dan perkusi",
  },
  {
    kicker: "7.4 · Gred 3–5", title: "Timbre", sub: "warna bunyi: mengapa flut dan trompet berbunyi berbeza",
    body: `
      <p class="lede"><b>Timbre</b> (sebut TAM-ber) ialah warna sesuatu bunyi. Itulah yang membuat flut berbunyi seperti flut.</p>
      <p>Mainkan not yang sama, ${M.TONE_NOTE}, pada ${list(M.TIMBRES.map(t => t.name))}. Nadanya sama. Bunyinya tidak.</p>
      <p>${M.TIMBRES.map(t => listen(`${M.TONE_NOTE}w`, { bpm: 80, timbre: t.name, text: t.name[0].toUpperCase() + t.name.slice(1) })).join(' ')}</p>
      <p>Rajah melukis setiap bunyi sebagai gelombang. Ketiga-tiganya menggetarkan udara dengan bilangan kali yang sama sesaat. Tetapi gelombangnya berbeza bentuk. Gelombang flut licin. Gelombang trompet berombak kasar.</p>
      <p>Anda boleh membezakan suara dengan cara yang sama: suara setiap orang mempunyai timbrenya sendiri.</p>`,
    cam: cam('timbre', 33, { dy: -0.2 }), lit: 'wave', look: {}, scene: 'timbre',
    fig: "Satu not, tiga warna bunyi",
  },
  {
    kicker: "7.5 · Gred K–5", title: "Dinamik", sub: "kuat dan lembut: piano, forte, crescendo",
    body: `
      <p class="lede"><b>Dinamik</b> menyatakan betapa kuat atau lembutnya sesuatu dimainkan. Pemuzik menggunakan perkataan Itali, yang ditulis sebagai huruf.</p>
      <table class="data"><tr><th>tanda</th><th>perkataan</th><th>maksud</th></tr>${M.DYN.map(([s, w, m]) => `<tr><td><b><i>${s}</i></b></td><td>${w}</td><td>${m}</td></tr>`).join('')}</table>
      ${score({ clef: 'treble', time: '4/4', notes: "{p} C4q E4q G4h | {f} C4q E4q G4h", play: true, bpm: 90, label: "Sebuah lagu pendek dimainkan secara piano (lembut), kemudian forte (kuat)" })}
      <p><b>Crescendo</b> bermaksud menjadi lebih kuat sedikit demi sedikit. <b>Decrescendo</b> bermaksud menjadi lebih lembut. Ia dilukis sebagai baji, dipanggil hairpin: satu terbuka, satu menutup.</p>
      <p>${listen('{pp} C4q {p} E4q {mp} G4q {mf} C5q {f} E5q {ff} G5h', { bpm: 100, timbre: 'strings', text: "Crescendo" })} ${listen('{ff} G5q {f} E5q {mf} C5q {mp} G4q {p} E4q {pp} C4h', { bpm: 100, timbre: 'strings', text: "Decrescendo" })}</p>`,
    cam: cam('dynamics', 32, { dy: -0.3 }), lit: 'hairpins', look: {}, scene: 'dynamics',
    fig: "Menjadi lebih kuat, kemudian lebih lembut",
  },
];

// breakdowns, one per assembly in world.js
const fam = f => ({ text: `${f.name}: ${f.how}.`, facts: () => [['family', f.name]] });
export const PLATES = {
  ...Object.fromEntries(M.FAMILIES.map(f => [f.key, fam(f)])),
  string: { text: "Tali yang dipetik bergetar, kemudian perlahan-lahan berhenti.", facts: s => [['plucks', `setiap ${M.PLUCK} s`], ["ayunan sekarang", `${Math.round(Math.abs(M.swing(s.c)) * 100)}%`]] },
  drum: { text: "Kulit dram bergetar apabila dipukul.", facts: () => [["dimainkan oleh", 'striking']] },
  waves: { text: "Getaran merebak melalui udara hingga ke telinga anda.", facts: () => [["bergerak dalam", 'air']] },
  ...Object.fromEntries(M.STRINGS.map(k => [k.name.replace(' ', ''), { text: `${k.name}.`, facts: () => [['length', `kira-kira ${k.cm} cm`], ["tali paling rendah", k.low]] }])),
  woodwinds2: { text: "Alat tiupan kayu: udara ditiup ke dalam tiub.", facts: () => M.WOODWINDS.map(w => [w.name, w.reed])},
  brass2: { text: "Loyang: bibir bergetar, tiub panjang, sebuah loceng.", facts: () => [['family', M.BRASS.join(', ')]] },
  lips: { text: "Bibir bergetar ke dalam corong.", facts: () => [['makes', "udara dalam tiub bergetar"]] },
  perc2: { text: "Perkusi: dipukul, digoncang atau digesek.", facts: () => M.PERC.map(p => [p.name, `${p.how}${p.pitched ? ", nada yang jelas" : ''}`]) },
  mallets: { text: "Sebuah pemukul memukul, dan bar atau kulit itu berdering.", facts: () => [["satu pukulan setiap", `${M.HIT} s`]] },
  board: { text: "Bagaimana udara ditolak, dilukis mengikut masa.", facts: () => [['shown', "dua getaran"]] },
  wave: { text: "Not yang sama mempunyai bentuk gelombang yang berbeza pada setiap alat muzik.", facts: s => [['instrument', M.TIMBRES[M.turn(s.c, 3)].name], ['note', M.TONE_NOTE]] },
  ...Object.fromEntries(M.TIMBRES.map(t => [t.name, { text: `${t.name[0].toUpperCase() + t.name.slice(1)}: warna bunyinya sendiri.`, facts: () => [['note', M.TONE_NOTE]] }])),
  board5: { text: "Kekuatan bunyi, dilukis sebagai ketinggian gelombang.", facts: () => [['taller', 'louder']] },
  ghost: { text: "Keseluruhan petikan: lembut, lebih kuat, paling kuat, lebih lembut, lembut.", facts: () => [['from', 'pp'], ['to', 'ff']] },
  now: { text: "Muzik setakat ini.", facts: s => [['now', `${M.dynAt(s.c)[1]} (${M.dynAt(s.c)[0]})`]] },
  hairpins: { text: "Baji yang membuka: crescendo. Baji yang menutup: decrescendo.", facts: () => [['crescendo', "menjadi lebih kuat"], ['decrescendo', "menjadi lebih lembut"]] },
};
