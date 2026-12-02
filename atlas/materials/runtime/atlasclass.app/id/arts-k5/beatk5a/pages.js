// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every beat, value and tempo comes from model.js; every example plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const beats = n => `${n} beat${n === 1 ? '' : ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '')}`;
const BUNS_SCORE = "E4q D4q C4h | E4q D4q C4h | C4e C4e C4e C4e D4e D4e D4e D4e | E4q D4q C4h";
const BUNS_WORDS = ["Panas", 'cross', 'buns,', 'hot', 'cross', 'buns,', "Satu", 'a', 'pen-', 'ny,', 'two', 'a', 'pen-', 'ny,', 'hot', 'cross', 'buns'];

export const PAGES = [
  {
    kicker: "Bab 5", title: "Ketukan dan ritme", sub: "denyut yang tetap, dan bunyi panjang dan pendek di atasnya",
    body: `
      <p class="lede">Musik bergerak dalam waktu. Di bawah hampir setiap lagu ada <b>ketukan</b> yang tetap.</p>
      <p>Dengarkan. Drum mengetuk satu kali untuk setiap ketukan: ${M.BPM} ketukan dalam satu menit. Tepuk lututmu mengikutinya.</p>
      ${listen(Array(8).fill('C5q').join(' '), { bpm: M.BPM, text: "Mainkan ketukannya" })}
      <p>Dalam bab ini: ketukan, ritme, cara membaca not dan rest, ketukan dalam kelompok, serta cepat dan lambat.</p>`,
    cam: cam('open', 34, { dx: 0.6, dy: 0.2, el: 8 }), lit: 'beats', look: {}, scene: 'open',
    fig: "Ketukan yang tetap",
  },
  {
    kicker: "5.1 · Kelas K–2", title: "Ketukan", sub: "tetap, seperti detak jantung",
    body: `
      <p class="lede"><b>Ketukan</b> adalah denyut tetap yang kamu rasakan dalam musik.</p>
      <p>Ketukan berjalan terus, dengan jarak yang sama, seperti detak jantungmu atau detak jam. Kamu bisa menepuknya, mengetuknya, atau berbaris mengikutinya.</p>
      <p><b>Metronom</b> menjaga ketukan tetap. Ia berayun satu kali untuk setiap ketukan. Di sini ia diatur pada ${M.BPM} ketukan per menit.</p>
      <p>Kita sering menghitung ketukan dalam empat: 1, 2, 3, 4, 1, 2, 3, 4.</p>`,
    cam: cam('beat', 32, { dx: -0.4, dy: 0.2 }), lit: 'steady', look: {}, scene: 'beat',
    fig: "Sebuah metronom dan ketukan",
  },
  {
    kicker: "5.2 · Kelas K–2", title: "Irama", sub: "bunyi panjang dan pendek di atas ketukan",
    body: `
      <p class="lede"><b>Ritme</b> adalah pola bunyi panjang dan pendek dalam musik.</p>
      <p>Ucapkan “Hot cross buns” sesuai ketukan. “Hot” dan “cross” masing-masing berlangsung satu ketukan. “Buns” lebih panjang: berlangsung ${beats(M.VAL.h)}.</p>
      <p>Ketukan tetap sama (biru). Ritme berubah-ubah (merah). Bersama-sama, kata-katanya memakan ${M.total(M.BUNS)} ketukan.</p>
      ${score({ clef: 'treble', time: '4/4', notes: BUNS_SCORE, under: BUNS_WORDS, play: true, bpm: 100, label: "Hot Cross Buns: E D C, E D C, lalu delapan nada cepat, lalu E D C" })}
      <p>Kata-kata sebuah lagu biasanya mengikuti ritmenya. Tepuk kata-katanya dan kamu sedang menepuk ritme.</p>`,
    cam: cam('rhythm', 30, { dy: 0.2 }), lit: 'words', look: {}, scene: 'rhythm',
    fig: "Hot cross buns, di atas ketukan",
  },
  {
    kicker: "5.3 · Kelas 1–3", title: "Not dan rest", sub: "berapa lama setiap bunyi berlangsung",
    body: `
      <p class="lede">Bentuk sebuah not menunjukkan berapa lama ia berlangsung.</p>
      <ul class="rules">
        <li><b>Not seperempat</b> berlangsung ${beats(M.VAL.q)}. Ucapkan “ta.”</li>
        <li>Dua <b>not seperdelapan</b> berbagi satu ketukan: masing-masing berlangsung setengah ketukan. Ucapkan “ti-ti.”</li>
        <li><b>Not setengah</b> berlangsung ${beats(M.VAL.h)}.</li>
        <li><b>Not utuh</b> berlangsung ${beats(M.VAL.w)}.</li>
        <li><b>Rest seperempat</b> adalah ${beats(1)} hening.</li>
      </ul>
      ${score({ clef: 'treble', time: '4/4', notes: "C5q C5e C5e C5h | C5q rq C5h | C5w", play: true, bpm: M.BPM, label: "Seperempat, dua seperdelapan, setengah; seperempat, rest seperempat, setengah; utuh" })}
      <p>Rest juga bagian dari ritme: ketukan tetap berjalan meskipun tidak ada yang bermain.</p>`,
    cam: cam('notes', 30, { dy: 0.4 }), lit: 'eighths', look: {}, scene: 'notes',
    fig: "Lima nilai, masing-masing di atas ketukannya",
  },
  {
    kicker: "5.4 · Kelas 2–4", title: "Ketukan dalam kelompok", sub: "birama, garis birama, dan metrum",
    body: `
      <p class="lede">Ketukan datang dalam kelompok. Ketukan pertama dari setiap kelompok adalah ketukan <b>kuat</b>.</p>
      <p>Di atas kertas, <b>garis birama</b> membagi musik menjadi <b>birama</b>. Setiap birama berisi satu kelompok.</p>
      <p>Dalam ukuran <b>4/4</b> ada ${M.METERS[0][0]} ketukan dalam satu birama: KUAT, lemah, lemah, lemah. Mars sering memakai hitungan 4.</p>
      <p>Dalam ukuran <b>3/4</b> ada ${M.METERS[1][0]}: KUAT, lemah, lemah. Waltz memakai hitungan 3.</p>
      ${listen(Array.from({ length: 8 }, (_, i) => i % 4 ? 'C5q' : "C5q>").join(' '), { bpm: 120, text: "Mainkan 4/4" })}
      ${listen(Array.from({ length: 9 }, (_, i) => i % 3 ? 'C5q' : "C5q>").join(' '), { bpm: 120, text: "Mainkan 3/4" })}
      <p>Angka atas pada tanda birama menunjukkan berapa banyak ketukan dalam setiap birama.</p>`,
    cam: cam('meter', 32, { dy: -0.4 }), lit: 'three', look: {}, scene: 'meter',
    fig: "Kelompok 4 dan kelompok 3",
  },
  {
    kicker: "5.5 · Kelas K–3", title: "Cepat dan lambat", sub: 'tempo',
    body: `
      <p class="lede"><b>Tempo</b> adalah seberapa cepat atau lambat ketukan berjalan.</p>
      <p>Pemusik menghitung tempo dalam ketukan per menit. Makin besar angkanya, makin cepat ketukannya.</p>
      <ul class="rules">${M.TEMPI.map(([t, m, b]) => `<li><b><i>${t[0].toUpperCase() + t.slice(1)}</i></b>: ${m}, sekitar ${b} ketukan per menit</li>`).join('')}</ul>
      <p>Dalam ${M.RUN} detik, metronom yang lambat berayun ${M.beatsIn(M.TEMPI[0][2], M.RUN)} kali dan yang cepat ${M.beatsIn(M.TEMPI[2][2], M.RUN)} kali.</p>
      ${listen(BUNS_SCORE.replace(/\|/g, ''), { bpm: 60, text: "Hot cross buns, lambat" })}
      ${listen(BUNS_SCORE.replace(/\|/g, ''), { bpm: 160, text: "Hot cross buns, cepat" })}
      <p>Lagu yang sama bisa dimainkan cepat atau lambat. Tempo cepat bisa terasa riang atau sibuk; tempo lambat, tenang atau sedih.</p>`,
    cam: cam('tempo', 30, { dy: -0.6 }), lit: 'allegro', look: {}, scene: 'tempo',
    fig: "Largo, andante, allegro",
  },
];

// breakdowns, one per assembly in world.js
const val = (v, more) => ({ text: more, facts: () => [['lasts', v === 'e' ? "masing-masing setengah ketukan" : v === 'r' ? "1 ketukan hening" : beats(M.VAL[v])]] });
export const PLATES = {
  drum: { text: "Satu ketukan untuk setiap ketukan.", facts: () => [["ketukan per menit", `${M.BPM}`]] },
  beats: { text: "Setiap balok adalah satu ketukan. Yang merah sedang berbunyi sekarang.", facts: s => [['beat', `${M.beatAt(s.c).b % 8 + 1} dari 8`]] },
  metronome: { text: "Ia berayun satu kali untuk setiap ketukan.", facts: () => [["ketukan per menit", `${M.BPM}`], ["satu ketukan", `${M.BEAT} s`]] },
  steady: { text: "Tetap: setiap ketukan berjarak sama.", facts: s => [['count', `${M.beatAt(s.c).b % 4 + 1}`]] },
  beatRow: { text: "Ketukan terus berjalan, tetap, di bawah kata-kata.", facts: () => [['beats', `${M.total(M.BUNS)}`]] },
  words: { text: "Bunyi panjang dan pendek: ritme kata-kata.", facts: () => [["pendek (1 ketukan)", `${M.BUNS.filter(b => b[1] === 'q').length}`], ["panjang (2 ketukan)", `${M.BUNS.filter(b => b[1] === 'h').length}`]] },
  playhead: { text: "Posisi lagu sekarang.", facts: s => [['beat', `${M.beatAt(s.c).b % M.total(M.BUNS) + 1}`]] },
  quarter: val('q', "Not seperempat: “ta.”"),
  eighths: val('e', "Dua not seperdelapan dalam satu ketukan: “ti-ti.”"),
  half: val('h', "Not setengah: ditahan selama dua ketukan."),
  rest: val('r', "Rest seperempat: satu ketukan hening."),
  whole: val('w', "Not utuh: ditahan selama empat ketukan."),
  playhead2: { text: "Menghitung bersama, satu ketukan demi satu ketukan.", facts: () => [["ketukan seluruhnya", `${M.READ_BEATS}`]] },
  four: { text: "4/4: empat ketukan dalam satu birama.", facts: () => [['strong', "ketukan 1"], ['weak', "ketukan 2, 3, 4"]] },
  three: { text: "3/4: tiga ketukan dalam satu birama.", facts: () => [['strong', "ketukan 1"], ['weak', "ketukan 2, 3"]] },
  ...Object.fromEntries(M.TEMPI.map(([t, m, b]) => [t, { text: `${t[0].toUpperCase() + t.slice(1)}: ${m}.`, facts: () => [["ketukan per menit", `${b}`], [`ketukan dalam ${M.RUN} s`, `${M.beatsIn(b, M.RUN)}`]] }])),
};
