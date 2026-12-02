// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Notes and counts come from model.js (and ../theory.js); every example plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const { T, sh } = M;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const bar = tune => { let b = 0; return tune.map(([n, d], i) => { const t = (b > 0 && b % 4 === 0 ? '| ' : '') + n + { 0.5: 'e', 1: 'q', 1.5: 'q.', 2: 'h' }[d]; b += d; return t; }).join(' '); };

export const PAGES = [
  {
    kicker: "Bab 7", title: "Melodi, harmoni, dan tekstur", sub: "lagunya, apa yang ada di bawahnya, dan bagaimana lapisan-lapisan itu bertumpuk",
    body: `
      <p class="lede"><b>Melodi</b> adalah garis not tunggal yang terdengar satu demi satu sebagai sebuah lagu: bagian yang kamu senandungkan.</p>
      <p>Ini adalah tema “Ode to Joy” dari Simfoni Kesembilan Beethoven (1824). Tarik garis melewati not-notnya dan kamu melihat <b>kontur</b>-nya, yaitu bentuknya: naik, turun, naik lagi, lalu tenang.</p>
      ${score({ clef: 'treble', time: '4/4', notes: bar(M.ODE), play: true, bpm: 110, label: "Ode to Joy, dalam C mayor" })}
      <p>Melodi dikelompokkan menjadi <b>frasa</b>, kalimat musik. Melodi ini satu frasa sepanjang ${M.beats(M.ODE) / 4} birama; berakhir dengan berhenti pada ${sh(M.ODE.at(-1)[0])}, seakan mengambil napas.</p>
      <p>Bab ini tentang melodi dan apa yang menyertainya: <b>harmoni</b> (akor di bawahnya), <b>tekstur</b> (berapa lapis bunyi yang terdengar sekaligus), dan <b>timbre</b> (warna setiap bunyi).</p>`,
    cam: cam('melody', 72, { dx: 0, dy: 3 }), lit: 'contour', look: {}, scene: 'melody',
    fig: "Kontur “Ode to Joy”",
  },
  {
    kicker: '7.1', title: "Gerak setingkat dan lompatan", sub: "bagaimana melodi bergerak",
    body: `
      <p class="lede">Dari satu not ke not berikutnya, melodi dapat <b>berulang</b>, bergerak <b>setingkat</b> (ke nama huruf berikutnya), atau <b>melompat</b> (melewati satu atau lebih).</p>
      ${tbl(['tune', 'repeats', 'steps', 'leaps'], [["“Ode to Joy”", M.countOf(M.ODE, 'repeat'), M.countOf(M.ODE, 'step'), M.countOf(M.ODE, 'leap')], ["“Twinkle, Twinkle”", M.countOf(M.TWINKLE, 'repeat'), M.countOf(M.TWINKLE, 'step'), M.countOf(M.TWINKLE, 'leap')]])}
      <p>Melodi yang kebanyakan bergerak setingkat disebut <b>konjungtif</b>: halus dan mudah dinyanyikan. Melodi dengan banyak lompatan disebut <b>disjungtif</b>: melonjak-lonjak dan dramatis.</p>
      <p>“Twinkle, Twinkle” dibuka dengan lompatan interval ${M.biggestLeap(M.TWINKLE)}, dari ${sh(M.TWINKLE[1][0])} naik ke ${sh(M.TWINKLE[2][0])}, lalu berjalan turun setingkat demi setingkat. Lompatan sering diikuti gerak setingkat ke arah sebaliknya, yang menyeimbangkan garis melodi.</p>
      ${listen(M.tokens(M.TWINKLE), { bpm: 110, text: "“Twinkle, Twinkle”" })}`,
    cam: cam('steps', 52, { dy: 3.2 }), lit: 'twinkle', look: {}, scene: 'steps',
    fig: "Gerak setingkat dan lompatan",
  },
  {
    kicker: '7.2', title: "Harmoni", sub: "akor di bawah melodi",
    body: `
      <p class="lede"><b>Harmoni</b> adalah dua not atau lebih yang berbunyi pada saat yang sama, dan cara akor bergerak di bawah melodi.</p>
      <p>“Twinkle, Twinkle” dapat diharmonisasi hanya dengan tiga akor utama dari Bab 6, I, IV, dan V. Setiap not melodi termasuk dalam akor di bawahnya:</p>
      ${tbl(['chord', 'notes'], Object.entries(M.CHORDS).map(([k, ns]) => [k, ns.map(sh).join(' ')]))}
      <p>Not yang berpadu halus disebut <b>konsonan</b>. Not yang bertabrakan dan ingin bergerak lebih lanjut disebut <b>disonan</b>. Disonan tidak buruk: ia menciptakan ketegangan, dan <b>resolusi</b>-nya ke konsonan terasa seperti sebuah kedatangan.</p>
      ${listen(`${M.tokens(M.TWINKLE)} ||| ${M.harmonyTokens()}`, { bpm: 100, text: "Melodi dan akor bersama" })}`,
    cam: cam('harmony', 50, { dx: 0.5, dy: 3 }), lit: 'chords', look: {}, scene: 'harmony',
    fig: "Akor di bawah “Twinkle”",
  },
  {
    kicker: '7.3', title: "Tekstur", sub: "berapa lapis, dan bagaimana hubungannya",
    body: `
      <p class="lede">Dalam musik, <b>tekstur</b> adalah cara lapisan-lapisan bunyi menyatu. Ada tiga jenis utama:</p>
      ${tbl(['texture', "yang kamu dengar", 'example'], M.TEXTURES.map(([n, d], i) => [n, d, ["satu orang bernyanyi sendirian", "penyanyi dengan gitar yang memetik akor", "kanon, setiap suara punya garisnya sendiri"][i]]))}
      <p>Dalam kanon “Row, Row, Row Your Boat”, ${M.ROUND_VOICES} kelompok menyanyikan melodi yang sama, masing-masing mulai ${M.ROUND_WAIT} birama setelah kelompok sebelumnya. Setiap suara adalah melodi utuh, sehingga teksturnya polifonik.</p>
      ${listen(M.ROW, { bpm: 150, text: "Satu suara" })} ${listen(M.round(), { bpm: 150, text: `Kanon dalam ${M.ROUND_VOICES} suara` })}
      <p>Tekstur tipis terdengar jernih dan sederhana; tekstur tebal terdengar kaya dan ramai. Komponis sering mengubah tekstur untuk menandai bagian baru.</p>`,
    cam: cam('texture', 58, { dx: 3, dy: 4 }), lit: 'tex_polyphonic', look: {}, scene: 'texture',
    fig: "Satu, dua, dan tiga lapis",
  },
  {
    kicker: '7.4', title: "Warna bunyi", sub: "warna sebuah bunyi",
    body: `
      <p class="lede"><b>Timbre</b> (dibaca “TAM-ber”) adalah yang membuat seruling dan terompet terdengar berbeda walaupun memainkan not yang sama dengan kekerasan yang sama.</p>
      <p>Alat musik orkestra terbagi menjadi empat keluarga, menurut cara menghasilkan bunyi:</p>
      ${tbl(['family', "menghasilkan bunyi dengan", 'instruments'], M.FAMILIES.map(([n, eg], i) => [n, ["busur atau jari yang membuat dawai bergetar", "udara yang ditiupkan melintasi lubang atau melalui lidah buluh", "bibir pemain yang bergetar pada corong berbentuk cangkir", "dipukul, digoyang, atau digesek"][i], eg]))}
      <p>Gambar ini menggambar gelombang sederhana untuk masing-masing. Gelombang yang mulus terdengar murni dan lembut; gelombang dengan banyak lekukan tajam terdengar cerah dan berdengung.</p>
      ${listen('C5q E5q G5q C6h', { bpm: 100, timbre: 'flute', text: "Flute" })} ${listen('C5q E5q G5q C6h', { bpm: 100, timbre: 'trumpet', text: "Trompet" })} ${listen('C5q E5q G5q C6h', { bpm: 100, timbre: 'strings', text: "Tali" })}`,
    cam: cam('timbre', 50, { dy: 3.4 }), lit: 'wave', look: {}, scene: 'timbre',
    fig: "Empat keluarga, empat gelombang",
  },
];

export const PLATES = {
  staff7: { text: "Sebuah paranada kunci G.", facts: () => [['lines', '5']] },
  ode: { text: "Tema “Ode to Joy”, dalam nada dasar C mayor.", facts: () => [['notes', `${M.ODE.length}`], ['beats', `${M.beats(M.ODE)}`], ['leaps', `${M.countOf(M.ODE, 'leap')}`]] },
  contour: { text: "Kontur: garis yang melewati nada-nada, menunjukkan bentuk melodi.", facts: () => { const [lo, hi] = M.range(M.ODE); return [['lowest', T.show(M.ODE.find(([n]) => T.midi(n) === lo)[0])], ['highest', T.show(M.ODE.find(([n]) => T.midi(n) === hi)[0])]]; } },
  odeSteps: { text: "“Ode to Joy” sebagai tinggi nada terhadap waktu.", facts: () => [['steps', `${M.countOf(M.ODE, 'step')}`], ['leaps', `${M.countOf(M.ODE, 'leap')}`], ['repeats', `${M.countOf(M.ODE, 'repeat')}`]] },
  twinkle: { text: "“Twinkle, Twinkle” sebagai tinggi nada terhadap waktu.", facts: () => [['steps', `${M.countOf(M.TWINKLE, 'step')}`], ['leaps', `${M.countOf(M.TWINKLE, 'leap')}`], ["lompatan terbesar", `interval ke-${M.biggestLeap(M.TWINKLE)}`]] },
  tune: { text: "Melodi, satu balok untuk setiap nada; balok yang lebih tinggi berarti nada yang lebih tinggi.", facts: () => [['notes', `${M.TWINKLE.length}`]] },
  chords: { text: "Akor di bawah melodi: I, IV, dan V.", facts: () => Object.entries(M.CHORDS).map(([k, ns]) => [k, ns.map(sh).join(' ')]) },
  ...Object.fromEntries(M.TEXTURES.map(([n, d, l]) => [`tex_${n}`, { text: `${n[0].toUpperCase() + n.slice(1)}: ${d}.`, facts: () => [["lapisan dalam gambar", `${l}`]] }])),
  ...Object.fromEntries(M.FAMILIES.map(([n, eg]) => [`fam_${n}`, { text: `${n}.`, facts: () => [['includes', eg]] }])),
  wave: { text: "Gelombang sederhana dari keluarga yang berbunyi: halus untuk seruling, lebih tajam untuk alat tiup logam.", facts: s => [['family', M.FAMILIES[M.famAt(s).k][0]]] },
};
