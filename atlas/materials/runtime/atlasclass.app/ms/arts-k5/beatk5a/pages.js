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
    kicker: "Bab 5", title: "Rentak dan irama", sub: "denyutan yang tetap, dan bunyi panjang dan pendek di atasnya",
    body: `
      <p class="lede">Muzik bergerak mengikut masa. Di bawah hampir setiap lagu ada <b>denyutan</b> yang tetap.</p>
      <p>Dengar. Dram mengetuk sekali bagi setiap denyutan: ${M.BPM} ketukan dalam seminit. Tepuk lutut anda mengikutnya.</p>
      ${listen(Array(8).fill('C5q').join(' '), { bpm: M.BPM, text: "Mainkan denyutan" })}
      <p>Dalam bab ini: denyutan, rentak, cara membaca not dan rehat, denyutan dalam kumpulan, serta laju dan perlahan.</p>`,
    cam: cam('open', 34, { dx: 0.6, dy: 0.2, el: 8 }), lit: 'beats', look: {}, scene: 'open',
    fig: "Denyutan yang tetap",
  },
  {
    kicker: "5.1 · Gred K–2", title: "Rentak", sub: "tetap, seperti degupan jantung",
    body: `
      <p class="lede"><b>Denyutan</b> ialah nadi tetap yang anda rasa dalam muzik.</p>
      <p>Ia berterusan, dengan jarak yang sama, seperti degupan jantung anda atau detik jam. Anda boleh menepuknya, mengetuknya atau berarak mengikutnya.</p>
      <p>Sebuah <b>metronom</b> menjaga denyutan yang tetap. Ia berayun sekali bagi setiap denyutan. Di sini ia ditetapkan pada ${M.BPM} denyutan seminit.</p>
      <p>Kita sering mengira denyutan dalam empat: 1, 2, 3, 4, 1, 2, 3, 4.</p>`,
    cam: cam('beat', 32, { dx: -0.4, dy: 0.2 }), lit: 'steady', look: {}, scene: 'beat',
    fig: "Sebuah metronom dan denyutan",
  },
  {
    kicker: "5.2 · Gred K–2", title: "Irama", sub: "bunyi panjang dan pendek di atas denyutan",
    body: `
      <p class="lede"><b>Rentak</b> ialah corak bunyi panjang dan pendek dalam muzik.</p>
      <p>Sebut “Hot cross buns” mengikut denyutan. “Hot” dan “cross” masing-masing mengambil satu denyutan. “Buns” lebih panjang: ia bertahan selama ${beats(M.VAL.h)}.</p>
      <p>Denyutan kekal tetap (biru). Rentak berubah (merah). Bersama-sama, perkataan itu mengambil ${M.total(M.BUNS)} denyutan.</p>
      ${score({ clef: 'treble', time: '4/4', notes: BUNS_SCORE, under: BUNS_WORDS, play: true, bpm: 100, label: "Hot Cross Buns: E D C, E D C, kemudian lapan not pantas, kemudian E D C" })}
      <p>Kata-kata sesebuah lagu biasanya mengikut rentaknya. Tepuk kata-kata itu dan anda menepuk rentaknya.</p>`,
    cam: cam('rhythm', 30, { dy: 0.2 }), lit: 'words', look: {}, scene: 'rhythm',
    fig: "Hot cross buns, di atas denyutan",
  },
  {
    kicker: "5.3 · Gred 1–3", title: "Not dan rehat", sub: "berapa lama setiap bunyi bertahan",
    body: `
      <p class="lede">Bentuk sesuatu not menunjukkan berapa lama ia bertahan.</p>
      <ul class="rules">
        <li>Sebuah <b>not kuarter</b> bertahan selama ${beats(M.VAL.q)}. Sebut “ta.”</li>
        <li>Dua <b>not kelapan</b> berkongsi satu denyutan: setiap satu bertahan setengah denyutan. Sebut “ti-ti.”</li>
        <li>Sebuah <b>not separuh</b> bertahan selama ${beats(M.VAL.h)}.</li>
        <li>Sebuah <b>not penuh</b> bertahan selama ${beats(M.VAL.w)}.</li>
        <li>Sebuah <b>rehat kuarter</b> ialah ${beats(1)} senyap.</li>
      </ul>
      ${score({ clef: 'treble', time: '4/4', notes: "C5q C5e C5e C5h | C5q rq C5h | C5w", play: true, bpm: M.BPM, label: "Kuarter, dua kelapan, separuh; kuarter, rehat kuarter, separuh; penuh" })}
      <p>Rehat juga sebahagian daripada rentak: denyutan terus berjalan walaupun tiada yang bermain.</p>`,
    cam: cam('notes', 30, { dy: 0.4 }), lit: 'eighths', look: {}, scene: 'notes',
    fig: "Lima nilai, masing-masing di atas denyutannya",
  },
  {
    kicker: "5.4 · Gred 2–4", title: "Denyutan dalam kumpulan", sub: "birama, garis bar dan meter",
    body: `
      <p class="lede">Denyutan datang dalam kumpulan. Denyutan pertama setiap kumpulan ialah denyutan yang <b>kuat</b>.</p>
      <p>Di atas kertas, <b>garis bar</b> membahagikan muzik kepada <b>birama</b>. Setiap birama memuatkan satu kumpulan.</p>
      <p>Dalam masa <b>4/4</b> terdapat ${M.METERS[0][0]} denyutan dalam satu birama: KUAT, lemah, lemah, lemah. Perarakan selalunya dalam 4.</p>
      <p>Dalam masa <b>3/4</b> terdapat ${M.METERS[1][0]}: KUAT, lemah, lemah. Waltz dalam 3.</p>
      ${listen(Array.from({ length: 8 }, (_, i) => i % 4 ? 'C5q' : "C5q>").join(' '), { bpm: 120, text: "Mainkan 4/4" })}
      ${listen(Array.from({ length: 9 }, (_, i) => i % 3 ? 'C5q' : "C5q>").join(' '), { bpm: 120, text: "Mainkan 3/4" })}
      <p>Nombor atas tanda birama menyatakan berapa banyak denyutan dalam setiap birama.</p>`,
    cam: cam('meter', 32, { dy: -0.4 }), lit: 'three', look: {}, scene: 'meter',
    fig: "Kumpulan 4 dan kumpulan 3",
  },
  {
    kicker: "5.5 · Gred K–3", title: "Laju dan perlahan", sub: 'tempo',
    body: `
      <p class="lede"><b>Tempo</b> ialah betapa lajunya atau perlahannya denyutan berjalan.</p>
      <p>Pemuzik mengira tempo dalam denyutan seminit. Semakin besar nombornya, semakin laju denyutannya.</p>
      <ul class="rules">${M.TEMPI.map(([t, m, b]) => `<li><b><i>${t[0].toUpperCase() + t.slice(1)}</i></b>: ${m}, kira-kira ${b} denyutan seminit</li>`).join('')}</ul>
      <p>Dalam ${M.RUN} saat, metronom yang perlahan berayun ${M.beatsIn(M.TEMPI[0][2], M.RUN)} kali dan yang laju ${M.beatsIn(M.TEMPI[2][2], M.RUN)} kali.</p>
      ${listen(BUNS_SCORE.replace(/\|/g, ''), { bpm: 60, text: "Hot cross buns, perlahan" })}
      ${listen(BUNS_SCORE.replace(/\|/g, ''), { bpm: 160, text: "Hot cross buns, laju" })}
      <p>Lagu yang sama boleh laju atau perlahan. Tempo yang laju boleh terasa gembira atau sibuk; tempo yang perlahan, tenang atau sedih.</p>`,
    cam: cam('tempo', 30, { dy: -0.6 }), lit: 'allegro', look: {}, scene: 'tempo',
    fig: "Largo, andante, allegro",
  },
];

// breakdowns, one per assembly in world.js
const val = (v, more) => ({ text: more, facts: () => [['lasts', v === 'e' ? "setengah denyutan setiap satu" : v === 'r' ? "1 denyutan senyap" : beats(M.VAL[v])]] });
export const PLATES = {
  drum: { text: "Satu ketukan bagi setiap denyutan.", facts: () => [["denyutan seminit", `${M.BPM}`]] },
  beats: { text: "Setiap blok ialah satu denyutan. Yang merah ialah sekarang.", facts: s => [['beat', `${M.beatAt(s.c).b % 8 + 1} daripada 8`]] },
  metronome: { text: "Ia berayun sekali bagi setiap denyutan.", facts: () => [["denyutan seminit", `${M.BPM}`], ["satu denyutan", `${M.BEAT} s`]] },
  steady: { text: "Tetap: setiap denyutan berjarak sama.", facts: s => [['count', `${M.beatAt(s.c).b % 4 + 1}`]] },
  beatRow: { text: "Denyutan terus berjalan, tetap, di bawah kata-kata.", facts: () => [['beats', `${M.total(M.BUNS)}`]] },
  words: { text: "Bunyi panjang dan pendek: rentak kata-kata.", facts: () => [["pendek (1 denyutan)", `${M.BUNS.filter(b => b[1] === 'q').length}`], ["panjang (2 denyutan)", `${M.BUNS.filter(b => b[1] === 'h').length}`]] },
  playhead: { text: "Di mana lagu itu sekarang.", facts: s => [['beat', `${M.beatAt(s.c).b % M.total(M.BUNS) + 1}`]] },
  quarter: val('q', "Sebuah not kuarter: “ta.”"),
  eighths: val('e', "Dua not kelapan dalam satu denyutan: “ti-ti.”"),
  half: val('h', "Sebuah not separuh: ditahan selama dua denyutan."),
  rest: val('r', "Sebuah rehat kuarter: satu denyutan senyap."),
  whole: val('w', "Sebuah not penuh: ditahan selama empat denyutan."),
  playhead2: { text: "Mengira bersama, satu denyutan pada satu masa.", facts: () => [["denyutan kesemuanya", `${M.READ_BEATS}`]] },
  four: { text: "4/4: empat denyutan dalam satu birama.", facts: () => [['strong', "denyutan 1"], ['weak', "denyutan 2, 3, 4"]] },
  three: { text: "3/4: tiga denyutan dalam satu birama.", facts: () => [['strong', "denyutan 1"], ['weak', "denyutan 2, 3"]] },
  ...Object.fromEntries(M.TEMPI.map(([t, m, b]) => [t, { text: `${t[0].toUpperCase() + t.slice(1)}: ${m}.`, facts: () => [["denyutan seminit", `${b}`], [`denyut dalam ${M.RUN} s`, `${M.beatsIn(b, M.RUN)}`]] }])),
};
