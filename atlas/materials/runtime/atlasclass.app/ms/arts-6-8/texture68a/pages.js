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
    kicker: "Bab 7", title: "Melodi, harmoni dan tekstur", sub: "melodi, apa yang di bawahnya, dan bagaimana lapisan bertindan",
    body: `
      <p class="lede"><b>Melodi</b> ialah garis not tunggal yang didengar satu demi satu sebagai lagu: bahagian yang anda dendangkan.</p>
      <p>Ini ialah tema “Ode to Joy” daripada Simfoni Kesembilan Beethoven (1824). Lukis garis melalui notnya dan anda nampak <b>kontur</b>nya, bentuknya: ia mendaki, jatuh, mendaki lagi dan tenang.</p>
      ${score({ clef: 'treble', time: '4/4', notes: bar(M.ODE), play: true, bpm: 110, label: "Ode to Joy, dalam C major" })}
      <p>Melodi dikumpulkan kepada <b>frasa</b>, ayat muzik. Yang ini ialah satu frasa sebanyak ${M.beats(M.ODE) / 4} ukuran; ia berakhir dengan berehat pada ${sh(M.ODE.at(-1)[0])}, seolah-olah untuk bernafas.</p>
      <p>Bab ini tentang melodi dan apa yang menyambungnya: <b>harmoni</b> (kord di bawahnya), <b>tekstur</b> (berapa lapisan berbunyi serentak) dan <b>timbre</b> (warna setiap bunyi).</p>`,
    cam: cam('melody', 72, { dx: 0, dy: 3 }), lit: 'contour', look: {}, scene: 'melody',
    fig: "Kontur “Ode to Joy”",
  },
  {
    kicker: '7.1', title: "Langkah dan lompatan", sub: "bagaimana melodi bergerak",
    body: `
      <p class="lede">Dari satu not ke not seterusnya, melodi boleh <b>berulang</b>, bergerak secara <b>langkah</b> (ke nama huruf seterusnya), atau <b>melompat</b> (melangkau satu atau lebih).</p>
      ${tbl(['tune', 'repeats', 'steps', 'leaps'], [["“Ode to Joy”", M.countOf(M.ODE, 'repeat'), M.countOf(M.ODE, 'step'), M.countOf(M.ODE, 'leap')], ["“Twinkle, Twinkle”", M.countOf(M.TWINKLE, 'repeat'), M.countOf(M.TWINKLE, 'step'), M.countOf(M.TWINKLE, 'leap')]])}
      <p>Melodi yang kebanyakannya bergerak secara langkah dipanggil <b>konjungt</b>: lancar dan mudah dinyanyikan. Melodi dengan banyak lompatan ialah <b>disjungt</b>: melompat-lompat dan dramatik.</p>
      <p>“Twinkle, Twinkle” bermula dengan lompatan selang ke-${M.biggestLeap(M.TWINKLE)}, dari ${sh(M.TWINKLE[1][0])} naik ke ${sh(M.TWINKLE[2][0])}, kemudian berjalan turun secara langkah. Lompatan sering diikuti dengan langkah ke arah sebaliknya, yang mengimbangkan garis itu.</p>
      ${listen(M.tokens(M.TWINKLE), { bpm: 110, text: "“Twinkle, Twinkle”" })}`,
    cam: cam('steps', 52, { dy: 3.2 }), lit: 'twinkle', look: {}, scene: 'steps',
    fig: "Langkah dan lompatan",
  },
  {
    kicker: '7.2', title: "Harmoni", sub: "kord di bawah melodi",
    body: `
      <p class="lede"><b>Harmoni</b> ialah dua atau lebih not yang berbunyi pada masa yang sama, dan bagaimana kord bergerak di bawah melodi.</p>
      <p>“Twinkle, Twinkle” boleh diharmonikan dengan hanya tiga kord utama dalam Bab 6, I, IV dan V. Setiap not melodi tergolong dalam kord di bawahnya:</p>
      ${tbl(['chord', 'notes'], Object.entries(M.CHORDS).map(([k, ns]) => [k, ns.map(sh).join(' ')]))}
      <p>Not yang bercampur dengan lancar ialah <b>konsonan</b>. Not yang bertembung dan mahu bergerak ialah <b>disonan</b>. Disonan tidak buruk: ia mencipta ketegangan, dan <b>peleraiannya</b> kepada konsonan terasa seperti ketibaan.</p>
      ${listen(`${M.tokens(M.TWINKLE)} ||| ${M.harmonyTokens()}`, { bpm: 100, text: "Melodi dan kord bersama" })}`,
    cam: cam('harmony', 50, { dx: 0.5, dy: 3 }), lit: 'chords', look: {}, scene: 'harmony',
    fig: "Kord di bawah “Twinkle”",
  },
  {
    kicker: '7.3', title: "Tekstur", sub: "berapa lapisan, dan bagaimana ia berkaitan",
    body: `
      <p class="lede">Dalam muzik, <b>tekstur</b> ialah bagaimana lapisan bunyi bersesuaian bersama. Ada tiga jenis utama:</p>
      ${tbl(['texture', "apa yang anda dengar", 'example'], M.TEXTURES.map(([n, d], i) => [n, d, ["seorang menyanyi bersendirian", "penyanyi dengan gitar memetik kord", "satu sahutan, setiap suara garisnya sendiri"][i]]))}
      <p>Dalam sahutan “Row, Row, Row Your Boat”, ${M.ROUND_VOICES} kumpulan menyanyikan melodi yang sama, masing-masing bermula ${M.ROUND_WAIT} ukuran selepas yang terakhir. Setiap suara ialah melodi penuh, jadi teksturnya polifonik.</p>
      ${listen(M.ROW, { bpm: 150, text: "Satu suara" })} ${listen(M.round(), { bpm: 150, text: `Sahutan dalam ${M.ROUND_VOICES} suara` })}
      <p>Tekstur nipis kedengaran jelas dan mudah; yang tebal kedengaran kaya dan sibuk. Komposer sering mengubah tekstur untuk menandakan bahagian baharu.</p>`,
    cam: cam('texture', 58, { dx: 3, dy: 4 }), lit: 'tex_polyphonic', look: {}, scene: 'texture',
    fig: "Satu, dua dan tiga lapisan",
  },
  {
    kicker: '7.4', title: "Timbre", sub: "warna sesuatu bunyi",
    body: `
      <p class="lede"><b>Timbre</b> (sebut “TAM-ber”) ialah yang menjadikan seruling dan trompet kedengaran berbeza walaupun ia memainkan not yang sama, sama kuat.</p>
      <p>Alat muzik orkestra terbahagi kepada empat keluarga, mengikut cara ia menghasilkan bunyi:</p>
      ${tbl(['family', "menghasilkan bunyi dengan", 'instruments'], M.FAMILIES.map(([n, eg], i) => [n, ["busur atau jari menggetarkan tali", "udara ditiup melintasi lubang atau melalui buluh", "bibir pemain bergetar ke dalam corong bentuk cawan", "dipukul, digoncang atau digesek"][i], eg]))}
      <p>Rajah ini melukis gelombang yang dipermudah bagi setiap satu. Gelombang yang licin kedengaran tulen dan lembut; gelombang dengan banyak liku tajam kedengaran terang dan berdengung.</p>
      ${listen('C5q E5q G5q C6h', { bpm: 100, timbre: 'flute', text: "Seruling" })} ${listen('C5q E5q G5q C6h', { bpm: 100, timbre: 'trumpet', text: "Trompet" })} ${listen('C5q E5q G5q C6h', { bpm: 100, timbre: 'strings', text: "Tali" })}`,
    cam: cam('timbre', 50, { dy: 3.4 }), lit: 'wave', look: {}, scene: 'timbre',
    fig: "Empat keluarga, empat gelombang",
  },
];

export const PLATES = {
  staff7: { text: "Satu staf treble.", facts: () => [['lines', '5']] },
  ode: { text: "Tema “Ode to Joy”, dalam C major.", facts: () => [['notes', `${M.ODE.length}`], ['beats', `${M.beats(M.ODE)}`], ['leaps', `${M.countOf(M.ODE, 'leap')}`]] },
  contour: { text: "Kontur: garis melalui not, yang menunjukkan bentuk melodi.", facts: () => { const [lo, hi] = M.range(M.ODE); return [['lowest', T.show(M.ODE.find(([n]) => T.midi(n) === lo)[0])], ['highest', T.show(M.ODE.find(([n]) => T.midi(n) === hi)[0])]]; } },
  odeSteps: { text: "“Ode to Joy” sebagai nada melawan masa.", facts: () => [['steps', `${M.countOf(M.ODE, 'step')}`], ['leaps', `${M.countOf(M.ODE, 'leap')}`], ['repeats', `${M.countOf(M.ODE, 'repeat')}`]] },
  twinkle: { text: "“Twinkle, Twinkle” sebagai nada melawan masa.", facts: () => [['steps', `${M.countOf(M.TWINKLE, 'step')}`], ['leaps', `${M.countOf(M.TWINKLE, 'leap')}`], ["lompatan terbesar", `sela ke-${M.biggestLeap(M.TWINKLE)}`]] },
  tune: { text: "Melodi, satu blok bagi setiap not, blok yang lebih tinggi bernada lebih tinggi.", facts: () => [['notes', `${M.TWINKLE.length}`]] },
  chords: { text: "Kord di bawah melodi: I, IV dan V.", facts: () => Object.entries(M.CHORDS).map(([k, ns]) => [k, ns.map(sh).join(' ')]) },
  ...Object.fromEntries(M.TEXTURES.map(([n, d, l]) => [`tex_${n}`, { text: `${n[0].toUpperCase() + n.slice(1)}: ${d}.`, facts: () => [["lapisan dalam rajah", `${l}`]] }])),
  ...Object.fromEntries(M.FAMILIES.map(([n, eg]) => [`fam_${n}`, { text: `${n}.`, facts: () => [['includes', eg]] }])),
  wave: { text: "Gelombang ringkas bagi keluarga yang sedang berbunyi: licin untuk flut, lebih tajam untuk loyang.", facts: s => [['family', M.FAMILIES[M.famAt(s).k][0]]] },
};
