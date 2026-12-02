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
    kicker: "Bab 8", title: "Bentuk muzik", sub: "sama dan berbeza: ulang, AB, ABA, round",
    body: `
      <p class="lede"><b>Bentuk</b> ialah rancangan sesebuah karya muzik: bahagian mana yang sama, dan bahagian mana yang berbeza.</p>
      <p>Kita menamakan bahagian dengan huruf. Bahagian pertama ialah <b>A</b>. Sesuatu yang baharu ialah <b>B</b>. Apabila bahagian pertama kembali, ia ialah <b>A</b> lagi.</p>
      <p>Dengar apa yang kembali. Mendengar bahagian yang anda kenal seperti bertemu rakan semula.</p>
      <p>${listen(TW, { bpm: 140, text: "“Twinkle, Twinkle, Little Star”: A, B, A" })}</p>`,
    cam: cam('open', 32, { dy: 0.2, el: 8 }), lit: 'openA2', look: {}, scene: 'open',
    fig: "A, B, A",
  },
  {
    kicker: "8.1 · Gred K–2", title: "Sama dan berbeza", sub: "frasa: ayat muzik",
    body: `
      <p class="lede"><b>Frasa</b> ialah ayat muzik. Ia berakhir di tempat anda akan menarik nafas.</p>
      <p>“Twinkle, Twinkle, Little Star” mempunyai ${M.PHRASES.length} frasa. Ada yang <b>sama</b>. Ada yang <b>berbeza</b>.</p>
      ${[0, 2, 4].map(i => score({ clef: 'treble', time: i ? null : '4/4', notes: bars(M.PHRASES[i].play + ' ' + M.PHRASES[i + 1].play), under: [M.PHRASES[i].kind, ...Array(6).fill(null), M.PHRASES[i + 1].kind, ...Array(6).fill(null)], play: true, bpm: 140, label: `Frasa ${i + 1} dan ${i + 2}, berhuruf ${M.PHRASES[i].kind} dan ${M.PHRASES[i + 1].kind}` })).join('')}
      <p>Frasa ${M.PHRASES.findIndex(p => p.kind === 'c') + 1} dan ${M.PHRASES.findLastIndex(p => p.kind === 'c') + 1} sama antara satu sama lain. Dua frasa terakhir sama dengan dua frasa pertama.</p>
      <p>Dalam rajah, frasa yang sepadan mempunyai manik berwarna sama. Manik yang lebih tinggi ialah not yang lebih tinggi.</p>`,
    cam: cam('same', 36, { dy: -0.3 }), lit: 'phrase4', look: {}, scene: 'same',
    fig: "Enam frasa “Twinkle, Twinkle”",
  },
  {
    kicker: "8.2 · Gred 2–3", title: "Tanda ulang", sub: "mainkan sekali lagi",
    body: `
      <p class="lede"><b>Tanda ulang</b> memberitahu anda supaya memainkan sesuatu bahagian sekali lagi.</p>
      <p>Ia ialah garis bar tebal dan nipis dengan dua titik. Titik-titik itu menghadap muzik yang hendak diulang. Mainkan hingga tanda ulang akhir, kembali ke tanda ulang permulaan, dan mainkan bahagian itu sekali lagi.</p>
      <p>Dalam rajah, birama pertama “Hot Cross Buns” terletak di antara tanda ulang. Tiga birama ditulis, tetapi empat dimainkan.</p>
      ${score({ clef: 'treble', time: '4/4', notes: `${M.HOT.m1} | ${M.HOT.m1} | ${M.HOT.m2} | ${M.HOT.m3}`, play: true, bpm: 110, label: "Hot Cross Buns ditulis sepenuhnya: birama pertama dua kali, kemudian dua lagi" })}
      <p>Tanda ulang menjimatkan penulisan muzik yang sama dua kali.</p>`,
    cam: cam('repeat', 44, { dy: 0.4 }), lit: 'repeats', look: {}, scene: 'repeat',
    fig: "Birama 1, dua kali",
  },
  {
    kicker: "8.3 · Gred 2–4", title: "Bentuk AB", sub: "dua bahagian yang berbeza",
    body: `
      <p class="lede">Sebuah karya dalam <b>bentuk AB</b> mempunyai dua bahagian, dan keduanya berbeza. Ia juga dipanggil bentuk <b>binari</b>, daripada perkataan untuk dua.</p>
      <p>Ini sebuah lagu pendek yang dibuat untuk halaman ini.</p>
      <p>${listen(M.AB.A, { bpm: 110, text: 'A' })} ${listen(M.AB.B, { bpm: 110, text: 'B' })} ${listen(`${M.AB.A} ${M.AB.B}`, { bpm: 110, text: "A kemudian B" })}</p>
      <p>Bahagian A bergerak dengan licin dalam denyutan yang sekata, naik dan turun pada tiga not yang sama. Bahagian B berbeza: not yang lebih pantas yang mendaki lebih tinggi.</p>
      <p>Dengar perubahan itu. Bahagian baharu boleh mempunyai not baharu, rentak baharu, atau perasaan baharu.</p>`,
    cam: cam('ab', 30), lit: 'sectionB', look: {}, scene: 'ab',
    fig: "A, kemudian B",
  },
  {
    kicker: "8.4 · Gred 2–4", title: "Bentuk ABA", sub: "pergi, dan kembali ke rumah",
    body: `
      <p class="lede">Dalam <b>bentuk ABA</b>, bahagian pertama kembali pada penghujung. Ia juga dipanggil bentuk <b>ternari</b>, daripada perkataan untuk tiga.</p>
      <p>“Twinkle, Twinkle, Little Star” ialah dalam bentuk ABA.</p>
      <ul class="rules">
        <li><b>A</b>: “Twinkle, twinkle, little star, how I wonder what you are!”</li>
        <li><b>B</b>: “Up above the world so high, like a diamond in the sky.”</li>
        <li><b>A</b>: “Twinkle, twinkle, little star, how I wonder what you are!”</li>
      </ul>
      <p>${M.SECTIONS.map(([L, s], i) => listen(s, { bpm: 140, text: `${i + 1}: ${L}` })).join(' ')}</p>
      <p>ABA seperti satu perjalanan: tinggalkan rumah, pergi ke tempat baharu, dan pulang ke rumah.</p>`,
    cam: cam('aba', 32, { dy: -0.5 }), lit: 'home', look: {}, scene: 'aba',
    fig: "Twinkle, Twinkle: A, B, A",
  },
  {
    kicker: "8.5 · Gred 3–5", title: "Round", sub: "satu melodi, bermula pada masa yang berbeza",
    body: `
      <p class="lede">Dalam sebuah <b>round</b>, semua orang menyanyikan melodi yang sama, tetapi mereka bermula pada masa yang berbeza.</p>
      <p>Dalam “Frère Jacques” (“Are You Sleeping?”), suara baharu bermula setiap ${M.ENTRY} birama. Semasa satu kumpulan menyanyikan “Brother John,” kumpulan seterusnya sedang memulakan “Are you sleeping?”</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.FRERE.slice(0, 4).join(' | ') }] }, { clef: 'treble', voices: [{ notes: `rw | rw | ${M.FRERE.slice(0, 2).join(' | ')}` }] }], time: '4/4', label: "Empat birama pertama Frère Jacques sebagai round: suara kedua berehat dua birama, kemudian bermula" })}
      <p>${listen(M.FRERE.join(' '), { bpm: 120, text: "Satu suara" })} ${listen([`${M.FRERE.join(' ')} rw rw`, `rw rw ${M.FRERE.join(' ')}`], { bpm: 120, text: "Dua suara, sebagai round" })}</p>
      <p>Melodi itu ditulis supaya bahagian-bahagiannya sesuai bersama apabila bertindih. Dengan ${M.VOICES} suara, lagu itu berlangsung ${M.MEASURES} birama dan bukannya ${M.FRERE.length}.</p>
      <p>“Row, Row, Row Your Boat” juga sebuah round.</p>`,
    cam: cam('round', 38, { dx: -0.6, dy: 0.3 }), lit: 'roundhead', look: {}, scene: 'round',
    fig: "“Frère Jacques” dalam tiga suara",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  openA: { text: "Bahagian pertama.", facts: () => [['letter', 'A']] },
  openB: { text: "Sesuatu yang baharu.", facts: () => [['letter', 'B']] },
  openA2: { text: "Bahagian pertama kembali.", facts: () => [['letter', 'A'], ['form', 'ABA']] },
  ...Object.fromEntries(M.PHRASES.map((p, i) => [`phrase${i + 1}`, { text: `“${p.words}”`, facts: () => [['phrase', `${i + 1} of ${M.PHRASES.length}`], ["sama dengan", M.PHRASES.map((q, j) => j !== i && q.kind === p.kind ? `${j + 1}` : null).filter(Boolean).join(', ') || 'none']] }])),
  staff: { text: "“Hot Cross Buns”, dengan birama pertamanya di dalam tanda ulang.", facts: () => [['written', "3 birama"], ['played', "4 birama"]] },
  notes: { text: "Setiap not bertukar merah apabila ia berbunyi.", facts: s => [['beat', `${Math.min(Math.floor(M.beatNow(s.c)) + 1, M.PLAYED_BEATS)} of ${M.PLAYED_BEATS}`]] },
  repeats: { text: "Tanda ulang permulaan dan akhir: titik-titik menghadap muzik yang hendak diulang.", facts: () => [['repeat', "birai 1"]] },
  playhead: { text: "Tempat pemain sekarang.", facts: s => { const w = M.whereHot(M.beatNow(s.c)); return [['measure', `${w.m}`], ["kali melalui", `${w.pass}`]]; } },
  sectionA: { text: "Idea pertama.", facts: () => [['beats', `${M.beats(M.AB.A)}`]] },
  sectionB: { text: "Idea yang berbeza.", facts: () => [['beats', `${M.beats(M.AB.B)}`]] },
  playhead3: { text: "Tempat muzik sekarang.", facts: s => [['in', M.abAt(s.c) * (M.beats(M.AB.A) + M.beats(M.AB.B)) < M.beats(M.AB.A) ? 'A' : 'B']] },
  abaA: { text: "A: bahagian pertama.", facts: () => [['phrases', "1 dan 2"]] },
  abaB: { text: "B: bahagian tengah, berbeza.", facts: () => [['phrases', "3 dan 4"]] },
  abaA2: { text: "A lagi: sama dengan bahagian pertama.", facts: () => [['phrases', "5 and 6"]] },
  home: { text: "Bahagian pertama kembali pada penghujung.", facts: () => [['form', 'ABA'], ["juga dipanggil", 'ternary']] },
  ...Object.fromEntries(Array.from({ length: M.VOICES }, (_, v) => [`voice${v + 1}`, { text: `Suara ${v + 1}.`, facts: s => { const m = M.voiceMeasure(v, M.roundAt(s.c)); return [["bermula pada birama", `${M.ENTRY * v + 1}`], ['singing', m < 0 ? "belum" : m >= M.FRERE.length ? 'done' : `measure ${m + 1}`]]; } }])),
  roundhead: { text: "Perkataan yang berbeza pada masa yang sama, dan ia sesuai.", facts: s => [['measure', `${Math.min(Math.floor(M.roundAt(s.c)) + 1, M.MEASURES)} of ${M.MEASURES}`]] },
};
