// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every fact and date comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const W = M.WORK;
const wave = { text: "Ombak: model kertas komposisi cetakan itu, yang disederhanakan.", facts: () => [['color', "Biru Prusia"], ['shape', "puncak ombak yang melengkung dengan buih seperti cakar"]] };
const boats = { text: `${M.BOATS} perahu panjang dan sempit, didayung kuat menembus ombak.`, facts: () => [['boats', `${M.BOATS}`]] };
const fuji = { text: "Gunung Fuji: subjek seluruh serial, dan benda terkecil dalam gambar.", facts: () => [["ukuran dalam gambar", 'small'], ['place', "tengah, di bawah lengkungan"]] };

export const PAGES = [
  {
    kicker: "Bab 4", title: "Seni lintas budaya dan zaman", sub: "cara melihat, membicarakan, dan menilai karya seni apa pun",
    body: `
      <p class="lede">Orang di setiap budaya dan setiap zaman membuat karya seni. Mengamatinya dengan saksama, dan menuangkan apa yang kamu lihat ke dalam kata-kata, adalah keterampilan yang bisa dipelajari.</p>
      <p>Para kritikus seni sering bekerja dalam empat langkah, selalu dalam urutan ini:</p>
      ${tbl(['step', "pertanyaannya", "apa yang kamu lakukan"], M.STEPS.map(([k, q, d], i) => [`${i + 1}. ${k}`, q, d]))}
      <p>Urutannya penting. Kalau kamu menilai lebih dulu (“Aku tidak suka”), kamu berhenti mengamati. Mendeskripsikan dan menganalisis lebih dulu memberimu bukti, sehingga penilaianmu lebih dari sekadar perasaan.</p>
      <p>Bab ini menjalani keempat langkah itu pada satu cetakan terkenal dari Jepang, lalu menyandingkannya dengan seni dari tempat dan zaman lain.</p>`,
    cam: cam('steps', 46, { dy: 4, el: 8 }), lit: 'step_describe', look: {}, scene: 'steps',
    fig: "Empat langkah",
  },
  {
    kicker: '4.1', title: "Deskripsikan", sub: "apa yang ada, dan tidak lebih",
    body: `
      <p class="lede">Karyanya: <b>${W.title}</b>, sering disebut <b>${W.nick}</b>, oleh ${W.artist}, ${W.date}.</p>
      <p>Untuk <b>mendeskripsikan</b>, catat hanya apa yang bisa dilihat siapa pun. Belum ada opini.</p>
      ${tbl(["yang kamu lihat", 'details'], M.SEE)}
      <p>Perhatikan ukurannya: sekitar ${W.cm[0]} kali ${W.cm[1]} cm, lebih besar daripada selembar kertas buku tulis. Karya ini dibuat untuk dicetak berkali-kali dan dijual murah, bukan untuk dipajang sendirian di museum.</p>
      <p>Gambar ini adalah model kertas yang disederhanakan dari komposisi cetakan itu, bukan cetakannya sendiri.</p>`,
    cam: cam('wave', 40, { dy: 3, el: 6 }), lit: 'wave1', look: {}, scene: 'wave',
    fig: "Ombak Besar, sebagai model kertas",
  },
  {
    kicker: '4.2', title: "Analisis", sub: "bagaimana unsur dan prinsip dipakai",
    body: `
      <p class="lede">Untuk <b>menganalisis</b>, jelaskan bagaimana karya seni itu tersusun, dengan memakai istilah dari Bab 1.</p>
      <ul class="rules"><li><b>Gerakan:</b> mata naik mengikuti ombak, mengitari lengkungan seperti cakar, lalu jatuh ke Fuji.</li><li><b>Skala dan kontras:</b> ombak yang raksasa berhadapan dengan perahu dan gunung yang mungil.</li><li><b>Penekanan:</b> Fuji kecil, tetapi letaknya dekat pusat, terbingkai di rongga di bawah lengkungan.</li><li><b>Pengulangan:</b> ombak kecil di depan punya puncak yang bentuknya seperti puncak Fuji, gema yang mengikat keduanya.</li><li><b>Warna:</b> palet terbatas berupa warna-warna biru, yang menyatukan gambar.</li></ul>
      <p>Setiap butir menyebut sebuah unsur atau prinsip dan mengatakan letaknya. Itulah yang menjadikannya analisis, bukan sekadar suka atau tidak suka.</p>`,
    cam: cam('path', 40, { dy: 3, el: 6 }), lit: 'eyepath', look: {}, scene: 'path',
    fig: "Jalur yang diikuti mata",
  },
  {
    kicker: '4.3', title: "Tafsirkan", sub: "makna, dan konteks yang menjelaskannya",
    body: `
      <p class="lede">Untuk <b>menafsirkan</b>, katakan apa makna karya itu atau bagaimana rasanya, dan dukung dengan bukti dari dua langkah pertama.</p>
      <p>Satu tafsiran: laut itu raksasa dan berbahaya, orang-orang di perahu kecil dan berjuang, dan Fuji berdiri tenang dan diam di balik semuanya. Kekuatan alam, berhadapan dengan sesuatu yang bertahan lama.</p>
      <p><b>Konteks</b>, yaitu fakta tentang kapan, di mana, dan mengapa karya itu dibuat, dapat memperkuat sebuah tafsiran. Tetapi hanya sebagian fakta yang <b>relevan</b>:</p>
      ${tbl(['fact', "membantu menjelaskannya?"], M.CONTEXT.map(([t, r]) => [t, r ? 'yes' : 'no']))}
      <p>Hokusai berusia sekitar ${M.AGE[0]} ketika membuatnya, dan tinggal di ${W.place}.</p>`,
    cam: cam('context', 48, { dy: 3, el: 10 }), lit: 'cards', look: {}, scene: 'context',
    fig: "Memilah konteks yang relevan",
  },
  {
    kicker: '4.4', title: "Menilai", sub: "penilaian yang didukung kriteria",
    body: `
      <p class="lede">Untuk <b>menilai</b>, putuskan apakah karya itu berhasil, dan katakan alasannya. Penilaian yang baik memakai <b>kriteria</b>: standar yang kamu pakai sebagai ukuran.</p>
      ${tbl(['criterion', "pertanyaannya"], [['composition', "Apakah bagian-bagiannya bekerja bersama menuntun mata?"], ['craftsmanship', "Apakah dibuat dengan keterampilan dan ketelitian?"], ['expression', "Apakah membuatmu merasakan atau memikirkan sesuatu?"], ['originality', "Apakah ini gagasan baru atau cara baru menampilkan sebuah gagasan?"]])}
      <p>Batang-batang itu menunjukkan nilai dari seorang pengamat, dari ${M.MAXR}, sebagai contoh; pengamat lain mungkin menimbang dengan cara berbeda. Yang membuat sebuah penilaian kuat bukan skornya, melainkan bahwa setiap nilai menunjuk kembali ke bukti.</p>
      <p>Kamu bisa menilai karyamu sendiri dengan cara yang sama, dan begitulah seniman merevisi.</p>`,
    cam: cam('judge', 36, { dy: 2.6 }), lit: 'ratings', look: {}, scene: 'judge',
    fig: "Empat kriteria, diberi nilai",
  },
  {
    kicker: '4.5', title: "Lintas budaya dan zaman", sub: "apa yang dikatakan seni tentang orang-orang yang membuatnya",
    body: `
      <p class="lede">Seni menunjukkan bagaimana orang hidup dan apa yang mereka hargai. Empat langkah yang sama berlaku untuk seni dari tempat dan zaman mana pun.</p>
      ${tbl(['work', 'where', 'when'], M.TIMELINE.map(([, n, p, d]) => [n, p, d]))}
      <p>Garis waktu menempatkannya berurutan, yang tertua lebih dulu. Skalanya tidak sebenarnya: jarak dari Lascaux ke piramida saja lebih dari 12,000 tahun.</p>
      <p>Setiap karya menjawab kebutuhan yang berbeda: makam untuk seorang penguasa, kuil untuk seorang dewi, cetakan yang terjangkau siapa saja. Bertanya “siapa yang membuat ini, dan untuk siapa?” adalah bagian dari menafsirkannya. Seni juga berkelana: cetakan Jepang seperti ${W.nick} dikoleksi oleh pelukis Eropa pada akhir 1800-an, dan Vincent van Gogh menyalin beberapa di antaranya.</p>`,
    cam: cam('time', 70, { dy: 2.6, el: 8 }), lit: 'works', look: {}, scene: 'time',
    fig: "Garis waktu karya",
  },
];

export const PLATES = {
  ...Object.fromEntries(M.STEPS.map(([k, q, d], i) => [`step_${k}`, { text: `Langkah ${i + 1}, ${k}: ${q}`, facts: () => [['you', d]] }])),
  wave1: wave, wave2: wave, boats1: boats, boats2: boats, fuji1: fuji, fuji2: fuji,
  eyepath: { text: "Jalur yang diikuti mata, ditentukan oleh lengkung ombak.", facts: () => [['from', "kaki kiri ombak"], ['to', "Gunung Fuji"]] },
  frame: { text: "Rongga di bawah lengkungan bekerja seperti bingkai di sekeliling Fuji.", facts: () => [['frames', "Gunung Fuji"]] },
  trays: { text: "Dua nampan: konteks yang membantu menjelaskan makna, dan konteks yang tidak.", facts: () => [['relevant', `${M.CONTEXT.filter(x => x[1]).length}`], ["tidak relevan", `${M.CONTEXT.filter(x => !x[1]).length}`]] },
  cards: { text: "Fakta tentang karya itu, dipilah satu per satu.", facts: s => { const [t, r] = M.CONTEXT[M.contextAt(s).k]; return [['fact', t], ['relevant', r ? 'yes' : 'no']]; } },
  criteria: { text: `Empat kriteria, masing-masing skala dari ${M.MAXR}.`, facts: () => M.CRITERIA.map(([n]) => [n, `dari ${M.MAXR}`]) },
  ratings: { text: "Nilai dari seorang pengamat, sebagai contoh penilaian dengan kriteria.", facts: () => M.CRITERIA.map(([n, v]) => [n, `${v}`]) },
  timeline: { text: "Garis waktu dari sekitar 17,000 tahun lalu sampai 1889, berurutan tetapi skalanya tidak sebenarnya.", facts: () => [['works', `${M.TIMELINE.length}`]] },
  works: { text: "Enam karya dari enam budaya.", facts: s => { const [, n, p, d] = M.TIMELINE[M.timeAt(s).k]; return [['work', n], ['where', p], ['when', d]]; } },
};
