// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The project comes from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ex = t => `<p style="font: italic 16px/1.5 var(--serif); color: var(--strong); padding-left: 14px; border-left: 2px solid var(--red)">${t}</p>`;

export const PAGES = [
  {
    kicker: "Bab 8", title: "Riset dan presentasi", sub: "pertanyaan, catatan, sumber, dan berbicara",
    body: `
      <p class="lede">Riset berarti mencari tahu jawaban sebuah pertanyaan yang nyata, lalu membagikan apa yang kamu pelajari.</p>
      ${ex(M.QUESTION)}
      <p>Gambar ini adalah siklus riset. Token merah adalah proyeknya, yang berputar: bertanya, mencari, membuat catatan, membagikan. Sering kali jawabannya memunculkan pertanyaan baru, dan siklus dimulai lagi.</p>`,
    cam: cam('cycle', 9, { az: -6, el: 6 }), lit: 'cyProject', look: {}, scene: 'cycle',
    fig: "Siklus riset",
  },
  {
    kicker: "8.1 · Kelas 3–5", title: "Proyek riset singkat", sub: "dari pertanyaan ke jawaban",
    body: `
      <p class="lede">Proyek riset singkat dimulai dengan pertanyaan yang benar-benar ingin kamu jawab, dan selesai ketika kamu bisa menjawabnya.</p>
      ${rows(['step', "apa yang kamu lakukan"], M.CYCLE)}
      <p>Pertanyaan riset yang baik tidak terlalu besar (“What are birds?”) dan tidak terlalu kecil (“What color is a hummingbird?”). Pertanyaan itu perlu beberapa fakta untuk menjawabnya.</p>
      <p>Pakailah beberapa sumber, supaya kamu bisa memeriksa apakah sumber-sumber itu sepakat.</p>`,
    cam: cam('cycle', 9, { az: 6, el: 4 }), lit: 'cyStations', look: {}, scene: 'cycle',
    fig: "Bertanya, mencari, membuat catatan, membagikan",
  },
  {
    kicker: "8.2 · Kelas 3–5", title: "Membuat catatan", sub: "mengumpulkan fakta dan memilahnya",
    body: `
      <p class="lede">Catatan itu singkat: hanya fakta yang kamu perlukan, dalam beberapa kata. Pilahlah ke dalam kelompok sambil jalan.</p>
      ${rows(['note', 'group'], M.NOTES)}
      <p>Tulis dari mana setiap fakta berasal. Di akhir, buat daftar <b>sumber</b>mu:</p>
      <ul class="rules">${M.SOURCES.map(([, s]) => `<li>${s}</li>`).join('')}</ul>
      <p>Periksa apakah sebuah sumber bisa dipercaya. Siapa yang membuatnya? Apakah mereka menguasai topiknya? Apakah isinya mutakhir?</p>`,
    cam: cam('notes', 11.5, { az: -6, el: 4, dx: -1 }), lit: 'ntCards', look: {}, scene: 'notes',
    fig: "Catatan dari sumber, sudah dipilah",
  },
  {
    kicker: "8.3 · Kelas 4–5", title: "Memparafrasekan atau mengutip", sub: "memakai gagasan sebuah sumber dengan jujur",
    body: `
      <p class="lede">Ketika kamu memakai apa yang dikatakan sebuah sumber, tuliskan dengan kata-katamu sendiri atau kutip persis. Bagaimanapun caranya, sebutkan sumbernya.</p>
      ${ex(M.SOURCE3.join(' '))}
      <p><b>Parafrasa</b> mempertahankan faktanya tetapi mengganti kata-katanya: <i>${M.PARA3.join(' ')}</i></p>
      <p><b>Kutipan</b> memakai kata-kata yang persis sama, di dalam tanda kutip:</p>
      ${ex(M.QUOTE3)}
      <p>Menyalin kata-kata orang lain lalu mengakuinya sebagai milikmu adalah <b>plagiarisme</b>. Itu salah satu bentuk kecurangan.</p>`,
    cam: cam('para', 15, { az: 6, el: 4, dy: 0.2 }), lit: 'paNew', look: {}, scene: 'para',
    fig: "Fakta yang sama, dengan kata-kata baru",
  },
  {
    kicker: "8.4 · Kelas 3–5", title: "Diskusi", sub: "berbicara dan mendengarkan dalam kelompok",
    body: `
      <p class="lede">Dalam diskusi yang baik, setiap orang mendapat giliran, dan masing-masing mengembangkan apa yang dikatakan orang lain.</p>
      <ul class="rules">${M.RULES4.map(r => `<li>${r}</li>`).join('')}</ul>
      <p>Awal kalimat bisa membantu:</p>
      <ul class="rules">${M.STEMS.map(s => `<li><i>${s}</i></li>`).join('')}</ul>
      <p>Di akhir, simpulkan apa yang diputuskan kelompok dan apa yang masih dipertanyakan.</p>`,
    cam: cam('circle', 8, { az: 6, el: 18, dy: 0.2 }), lit: 'dsToken', look: {}, scene: 'circle',
    fig: "Bergiliran",
  },
  {
    kicker: "8.5 · Kelas 3–5", title: "Presentasi", sub: "berbicara di depan kelompok, dengan alat peraga visual",
    body: `
      <p class="lede">Presentasi membagikan apa yang kamu pelajari. Sampaikan secara berurutan, dengan fakta dan detail, dan bantu hadirin membayangkannya.</p>
      ${rows(["yang perlu dilakukan", 'how'], M.TIPS)}
      <p><b>Tampilan visual</b>, seperti poster, diagram, atau video pendek, harus membuat gagasan utama lebih jelas, bukan sekadar hiasan. Pada gambar, setiap panel menyala saat pembicara sampai ke panel itu.</p>
      <p>Berlatihlah dulu dengan suara keras. Hitung waktumu.</p>`,
    cam: cam('present', 11.5, { az: 10, el: 8, dx: 0.6, dy: 0.4 }), lit: 'prSpeaker', look: {}, scene: 'present',
    fig: "Seorang pembicara, sebuah poster, hadirin",
  },
  {
    kicker: "8.6 · Kelas 3–5", title: "Menyimak", sub: "mendengar alasan dan bukti pembicara",
    body: `
      <p class="lede">Pendengar yang baik tidak sekadar mendengar. Mereka memilah apa yang dikatakan pembicara menjadi <b>alasan</b> dan <b>bukti</b>nya.</p>
      ${rows(['heard', "ia adalah"], M.TALK.map(([k, t]) => [t, k]))}
      <p>Lalu ajukan pertanyaan tentang apa yang kamu dengar: “Where did you find that?” atau “Can you give an example?”</p>
      <p>Perhatikan alasan yang tidak diikuti bukti. Di situlah tempat bertanya.</p>`,
    cam: cam('listen', 12.5, { az: -6, el: 6, dx: 0.8, dy: 0.4 }), lit: 'lsPoints', look: {}, scene: 'listen',
    fig: "Alasan dan bukti, dipilah",
  },
];

export const PLATES = {
  cyStations: { text: "Empat langkah proyek riset.", facts: () => M.CYCLE },
  cyProject: { text: "Proyek yang berputar mengikuti siklus.", facts: s => [['now', M.CYCLE[Math.floor(M.lap1(s.c)) % M.CYCLE.length][0]], ['question', M.QUESTION]] },
  ntSources: { text: "Dari mana fakta berasal.", facts: () => M.SOURCES },
  ntCards: { text: "Satu fakta pada setiap kartu, dipilah ke dalam kelompok.", facts: () => M.NOTES },
  paSource: { text: "Kata-kata persis dari sumber.", facts: () => [['source', M.SOURCE3.join(' ')]] },
  paNew: { text: "Fakta yang sama dengan kata-kata baru. Hanya kata-kata biru yang dipertahankan.", facts: () => [['paraphrase', M.PARA3.join(' ')], ['kept', M.KEPT.join(', ')]] },
  dsTable: { text: "Kelompok diskusi.", facts: () => [['students', String(M.N4)]] },
  dsToken: { text: "Token bicara: siapa yang memegangnya, dia yang berbicara.", facts: s => [['speaker', `student ${M.talk4(s.c) + 1}`]] },
  prSpeaker: { text: "Pembicara.", facts: () => M.TIPS.slice(0, 3) },
  prPoster: { text: "Tampilan visual, panel demi panel.", facts: s => [['panel', M.PANELS[M.panel5(s.c)]]] },
  prAudience: { text: "Hadirin.", facts: () => [['listeners', '8']] },
  lsSpeaker: { text: "Pembicara yang menyampaikan pidato singkat.", facts: () => [['reasons', '2'], ['evidence', '2']] },
  lsListener: { text: "Pendengar, yang memilah apa yang didengar.", facts: () => [["dipilah menjadi", "alasan, bukti"]] },
  lsPoints: { text: "Apa yang dikatakan pembicara, dipilah.", facts: () => M.TALK.map(([k, t]) => [k, t]) },
};
