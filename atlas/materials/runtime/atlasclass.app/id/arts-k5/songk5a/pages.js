// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every song and section comes from model.js; every example plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
// a melody written as measures of four beats: barlines put back between the model's notes
const bars = src => { const out = []; let t = 0; for (const tok of src.split(' ')) { if (t && t % 4 === 0) out.push('|'); out.push(tok); t += { w: 4, h: 2, q: 1, e: 0.5 }[tok.at(-1)]; } return out.join(' '); };
const TW = M.PHRASES.map(p => p.play).join(' ');

export const PAGES = [
  {
    kicker: "Bab 8", title: "Bentuk musik", sub: "sama dan berbeda: ulangan, AB, ABA, kanon",
    body: `
      <p class="lede"><b>Bentuk</b> adalah rencana sebuah karya musik: bagian mana yang sama, dan bagian mana yang berbeda.</p>
      <p>Kita menamai bagian-bagiannya dengan huruf. Bagian pertama adalah <b>A</b>. Sesuatu yang baru adalah <b>B</b>. Ketika bagian pertama kembali, ia menjadi <b>A</b> lagi.</p>
      <p>Dengarkan apa yang kembali. Mendengar bagian yang kamu kenal itu seperti bertemu lagi dengan seorang teman.</p>
      <p>${listen(TW, { bpm: 140, text: "“Twinkle, Twinkle, Little Star”: A, B, A" })}</p>`,
    cam: cam('open', 32, { dy: 0.2, el: 8 }), lit: 'openA2', look: {}, scene: 'open',
    fig: "A, B, A",
  },
  {
    kicker: "8.1 · Kelas K–2", title: "Sama dan berbeda", sub: "frasa: kalimat musik",
    body: `
      <p class="lede"><b>Frasa</b> adalah kalimat musik. Frasa berakhir di tempat kamu akan menarik napas.</p>
      <p>“Twinkle, Twinkle, Little Star” punya ${M.PHRASES.length} frasa. Sebagian <b>sama</b>. Sebagian <b>berbeda</b>.</p>
      ${[0, 2, 4].map(i => score({ clef: 'treble', time: i ? null : '4/4', notes: bars(M.PHRASES[i].play + ' ' + M.PHRASES[i + 1].play), under: [M.PHRASES[i].kind, ...Array(6).fill(null), M.PHRASES[i + 1].kind, ...Array(6).fill(null)], play: true, bpm: 140, label: `Frasa ${i + 1} dan ${i + 2}, berlabel ${M.PHRASES[i].kind} dan ${M.PHRASES[i + 1].kind}` })).join('')}
      <p>Frasa ${M.PHRASES.findIndex(p => p.kind === 'c') + 1} dan ${M.PHRASES.findLastIndex(p => p.kind === 'c') + 1} sama satu sama lain. Dua frasa terakhir sama dengan dua frasa pertama.</p>
      <p>Pada gambar, frasa yang sama memiliki manik-manik berwarna sama. Manik-manik yang lebih tinggi adalah nada yang lebih tinggi.</p>`,
    cam: cam('same', 36, { dy: -0.3 }), lit: 'phrase4', look: {}, scene: 'same',
    fig: "Enam frasa “Twinkle, Twinkle”",
  },
  {
    kicker: "8.2 · Kelas 2–3", title: "Tanda ulang", sub: "mainkan lagi",
    body: `
      <p class="lede"><b>Tanda ulang</b> menyuruhmu memainkan satu bagian sekali lagi.</p>
      <p>Bentuknya garis birama tebal dan tipis dengan dua titik. Titik-titik itu menghadap musik yang diulang. Mainkan sampai tanda ulang akhir, kembali ke tanda ulang awal, lalu mainkan bagian itu sekali lagi.</p>
      <p>Pada gambar, birama pertama “Hot Cross Buns” berada di antara tanda ulang. Tiga birama dituliskan, tetapi empat dimainkan.</p>
      ${score({ clef: 'treble', time: '4/4', notes: `${M.HOT.m1} | ${M.HOT.m1} | ${M.HOT.m2} | ${M.HOT.m3}`, play: true, bpm: 110, label: "Hot Cross Buns dituliskan lengkap: birama pertama dua kali, lalu dua birama lagi" })}
      <p>Tanda ulang menghemat penulisan musik yang sama dua kali.</p>`,
    cam: cam('repeat', 44, { dy: 0.4 }), lit: 'repeats', look: {}, scene: 'repeat',
    fig: "Birama 1, dua kali",
  },
  {
    kicker: "8.3 · Kelas 2–4", title: "Bentuk AB", sub: "dua bagian yang berbeda",
    body: `
      <p class="lede">Karya dalam <b>bentuk AB</b> punya dua bagian, dan keduanya berbeda. Bentuk ini juga disebut bentuk <b>biner</b>, dari kata untuk dua.</p>
      <p>Berikut sebuah lagu pendek yang dibuat untuk halaman ini.</p>
      <p>${listen(M.AB.A, { bpm: 110, text: 'A' })} ${listen(M.AB.B, { bpm: 110, text: 'B' })} ${listen(`${M.AB.A} ${M.AB.B}`, { bpm: 110, text: "A lalu B" })}</p>
      <p>Bagian A bergerak mulus dengan ketukan yang rata, naik turun pada tiga nada yang sama. Bagian B berbeda: nada-nada yang lebih cepat dan naik lebih tinggi.</p>
      <p>Dengarkan perubahannya. Bagian baru bisa punya nada baru, ritme baru, atau perasaan baru.</p>`,
    cam: cam('ab', 30), lit: 'sectionB', look: {}, scene: 'ab',
    fig: "A, lalu B",
  },
  {
    kicker: "8.4 · Kelas 2–4", title: "Bentuk ABA", sub: "pergi, lalu kembali ke rumah",
    body: `
      <p class="lede">Dalam <b>bentuk ABA</b>, bagian pertama kembali di akhir. Bentuk ini juga disebut bentuk <b>terner</b>, dari kata untuk tiga.</p>
      <p>“Twinkle, Twinkle, Little Star” berbentuk ABA.</p>
      <ul class="rules">
        <li><b>A</b>: “Twinkle, twinkle, little star, how I wonder what you are!”</li>
        <li><b>B</b>: “Up above the world so high, like a diamond in the sky.”</li>
        <li><b>A</b>: “Twinkle, twinkle, little star, how I wonder what you are!”</li>
      </ul>
      <p>${M.SECTIONS.map(([L, s], i) => listen(s, { bpm: 140, text: `${i + 1}: ${L}` })).join(' ')}</p>
      <p>ABA seperti sebuah perjalanan: berangkat dari rumah, pergi ke tempat baru, lalu pulang kembali.</p>`,
    cam: cam('aba', 32, { dy: -0.5 }), lit: 'home', look: {}, scene: 'aba',
    fig: "Twinkle, Twinkle: A, B, A",
  },
  {
    kicker: "8.5 · Kelas 3–5", title: "Kanon", sub: "satu melodi, dimulai pada waktu yang berbeda",
    body: `
      <p class="lede">Dalam sebuah <b>kanon</b> (round), semua orang menyanyikan melodi yang sama, tetapi mereka mulai pada waktu yang berbeda.</p>
      <p>Dalam “Frère Jacques” (“Are You Sleeping?”), satu suara baru mulai setiap ${M.ENTRY} birama. Ketika satu kelompok menyanyikan “Brother John,” kelompok berikutnya baru mulai “Are you sleeping?”</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.FRERE.slice(0, 4).join(' | ') }] }, { clef: 'treble', voices: [{ notes: `rw | rw | ${M.FRERE.slice(0, 2).join(' | ')}` }] }], time: '4/4', label: "Empat birama pertama Frère Jacques sebagai kanon: suara kedua diam dua birama, lalu mulai" })}
      <p>${listen(M.FRERE.join(' '), { bpm: 120, text: "Satu suara" })} ${listen([`${M.FRERE.join(' ')} rw rw`, `rw rw ${M.FRERE.join(' ')}`], { bpm: 120, text: "Dua suara, sebagai kanon" })}</p>
      <p>Melodinya ditulis sedemikian rupa sehingga bagian-bagiannya cocok ketika bertumpang tindih. Dengan ${M.VOICES} suara, lagu berlangsung ${M.MEASURES} birama, bukan ${M.FRERE.length}.</p>
      <p>“Row, Row, Row Your Boat” juga sebuah kanon.</p>`,
    cam: cam('round', 38, { dx: -0.6, dy: 0.3 }), lit: 'roundhead', look: {}, scene: 'round',
    fig: "“Frère Jacques” dalam tiga suara",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  openA: { text: "Bagian pertama.", facts: () => [['letter', 'A']] },
  openB: { text: "Sesuatu yang baru.", facts: () => [['letter', 'B']] },
  openA2: { text: "Bagian pertama kembali.", facts: () => [['letter', 'A'], ['form', 'ABA']] },
  ...Object.fromEntries(M.PHRASES.map((p, i) => [`phrase${i + 1}`, { text: `“${p.words}”`, facts: () => [['phrase', `${i + 1} of ${M.PHRASES.length}`], ["sama dengan", M.PHRASES.map((q, j) => j !== i && q.kind === p.kind ? `${j + 1}` : null).filter(Boolean).join(', ') || 'none']] }])),
  staff: { text: "“Hot Cross Buns”, dengan birama pertamanya di dalam tanda ulang.", facts: () => [['written', "3 birama"], ['played', "4 birama"]] },
  notes: { text: "Setiap not berubah merah saat berbunyi.", facts: s => [['beat', `${Math.min(Math.floor(M.beatNow(s.c)) + 1, M.PLAYED_BEATS)} of ${M.PLAYED_BEATS}`]] },
  repeats: { text: "Tanda ulang awal dan akhir: titik-titiknya menghadap musik yang diulang.", facts: () => [['repeat', "birama 1"]] },
  playhead: { text: "Posisi pemain sekarang.", facts: s => { const w = M.whereHot(M.beatNow(s.c)); return [['measure', `${w.m}`], ["kali dimainkan", `${w.pass}`]]; } },
  sectionA: { text: "Gagasan pertama.", facts: () => [['beats', `${M.beats(M.AB.A)}`]] },
  sectionB: { text: "Gagasan yang berbeda.", facts: () => [['beats', `${M.beats(M.AB.B)}`]] },
  playhead3: { text: "Posisi musik sekarang.", facts: s => [['in', M.abAt(s.c) * (M.beats(M.AB.A) + M.beats(M.AB.B)) < M.beats(M.AB.A) ? 'A' : 'B']] },
  abaA: { text: "A: bagian pertama.", facts: () => [['phrases', "1 dan 2"]] },
  abaB: { text: "B: bagian tengah, berbeda.", facts: () => [['phrases', "3 dan 4"]] },
  abaA2: { text: "A lagi: sama dengan bagian pertama.", facts: () => [['phrases', "5 dan 6"]] },
  home: { text: "Bagian pertama kembali di akhir.", facts: () => [['form', 'ABA'], ["disebut juga", 'ternary']] },
  ...Object.fromEntries(Array.from({ length: M.VOICES }, (_, v) => [`voice${v + 1}`, { text: `Suara ${v + 1}.`, facts: s => { const m = M.voiceMeasure(v, M.roundAt(s.c)); return [["mulai pada birama", `${M.ENTRY * v + 1}`], ['singing', m < 0 ? "belum" : m >= M.FRERE.length ? 'done' : `measure ${m + 1}`]]; } }])),
  roundhead: { text: "Kata-kata berbeda pada saat yang sama, dan tetap serasi.", facts: s => [['measure', `${Math.min(Math.floor(M.roundAt(s.c)) + 1, M.MEASURES)} of ${M.MEASURES}`]] },
};
