// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every fact and date comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const W = M.WORK;
const wave = { text: "Ombak: model kertas komposisi cetakan itu, dipermudah.", facts: () => [['color', "Biru Prusia"], ['shape', "puncak melengkung dengan buih seperti cakar"]] };
const boats = { text: `${M.BOATS} bot panjang yang sempit, didayung kuat melalui ombak.`, facts: () => [['boats', `${M.BOATS}`]] };
const fuji = { text: "Gunung Fuji: subjek seluruh siri, dan benda terkecil dalam gambar.", facts: () => [["saiz dalam gambar", 'small'], ['place', "tengah, di bawah lengkungan"]] };

export const PAGES = [
  {
    kicker: "Bab 4", title: "Seni merentas budaya dan masa", sub: "cara melihat, membincangkan dan menilai sebarang karya seni",
    body: `
      <p class="lede">Orang dalam setiap budaya dan setiap zaman telah mencipta seni. Melihatnya dengan teliti, dan menyatakan apa yang anda lihat dengan perkataan, ialah kemahiran yang boleh anda pelajari.</p>
      <p>Pengkritik seni sering bekerja dalam empat langkah, sentiasa mengikut susunan ini:</p>
      ${tbl(['step', "soalan", "apa yang anda lakukan"], M.STEPS.map(([k, q, d], i) => [`${i + 1}. ${k}`, q, d]))}
      <p>Susunan itu penting. Jika anda menilai dahulu (“Saya tidak suka”), anda berhenti melihat. Memerihalkan dan menganalisis dahulu memberi anda bukti, jadi penilaian anda lebih daripada sekadar perasaan.</p>
      <p>Bab ini menjalani keempat-empat langkah pada satu cetakan terkenal dari Jepun, kemudian meletakkannya di sebelah seni dari tempat dan zaman lain.</p>`,
    cam: cam('steps', 46, { dy: 4, el: 8 }), lit: 'step_describe', look: {}, scene: 'steps',
    fig: "Empat langkah",
  },
  {
    kicker: '4.1', title: "Huraikan", sub: "apa yang ada, dan tiada yang lain",
    body: `
      <p class="lede">Karya: <b>${W.title}</b>, sering dipanggil <b>${W.nick}</b>, oleh ${W.artist}, ${W.date}.</p>
      <p>Untuk <b>memerihalkan</b>, senaraikan hanya apa yang boleh dilihat oleh sesiapa sahaja. Belum ada pendapat.</p>
      ${tbl(["anda lihat", 'details'], M.SEE)}
      <p>Perhatikan saiznya: kira-kira ${W.cm[0]} kali ${W.cm[1]} cm, lebih besar daripada sehelai kertas buku nota. Ia dibuat untuk dicetak berkali-kali dan dijual murah, bukan untuk digantung bersendirian di muzium.</p>
      <p>Rajah ini ialah model kertas komposisi cetakan yang dipermudah, bukan cetakan itu sendiri.</p>`,
    cam: cam('wave', 40, { dy: 3, el: 6 }), lit: 'wave1', look: {}, scene: 'wave',
    fig: "The Great Wave, sebagai model kertas",
  },
  {
    kicker: '4.2', title: "Analisis", sub: "bagaimana unsur dan prinsip digunakan",
    body: `
      <p class="lede">Untuk <b>menganalisis</b>, terangkan bagaimana karya seni itu disusun, menggunakan perkataan dalam Bab 1.</p>
      <ul class="rules"><li><b>Pergerakan:</b> mata menunggang naik ke atas ombak, mengelilingi lengkungan seperti cakar, dan jatuh ke Fuji.</li><li><b>Skala dan kontras:</b> ombak yang besar berbanding bot kecil dan gunung kecil.</li><li><b>Penekanan:</b> Fuji kecil, tetapi ia terletak berhampiran tengah, dibingkai dalam lekuk di bawah lengkungan.</li><li><b>Pengulangan:</b> ombak kecil di hadapan mempunyai puncak berbentuk seperti Fuji, gema yang mengikat kedua-duanya.</li><li><b>Warna:</b> palet biru yang terhad, yang menyatukan gambar.</li></ul>
      <p>Setiap perkara menamakan satu unsur atau prinsip dan menyatakan di mana letaknya. Itulah yang menjadikannya analisis, bukan sekadar suka atau tidak suka.</p>`,
    cam: cam('path', 40, { dy: 3, el: 6 }), lit: 'eyepath', look: {}, scene: 'path',
    fig: "Laluan yang diikuti mata",
  },
  {
    kicker: '4.3', title: "Tafsir", sub: "makna, dan konteks yang menerangkannya",
    body: `
      <p class="lede">Untuk <b>mentafsir</b>, nyatakan apa maksud karya itu atau bagaimana rasanya, dan sokong dengan bukti daripada dua langkah pertama.</p>
      <p>Satu tafsiran: laut itu besar dan berbahaya, orang di dalam bot kecil dan bergelut, dan Fuji berdiri tenang dan diam di sebalik semuanya. Kuasa alam, berbanding sesuatu yang kekal.</p>
      <p><b>Konteks</b>, fakta tentang bila, di mana dan mengapa ia dibuat, boleh menguatkan sesuatu tafsiran. Tetapi hanya sebahagian fakta yang <b>berkaitan</b>:</p>
      ${tbl(['fact', "membantu menerangkannya?"], M.CONTEXT.map(([t, r]) => [t, r ? 'yes' : 'no']))}
      <p>Hokusai berumur kira-kira ${M.AGE[0]} apabila dia membuatnya, tinggal di ${W.place}.</p>`,
    cam: cam('context', 48, { dy: 3, el: 10 }), lit: 'cards', look: {}, scene: 'context',
    fig: "Mengasingkan konteks yang berkaitan",
  },
  {
    kicker: '4.4', title: "Nilai", sub: "penilaian yang disokong oleh kriteria",
    body: `
      <p class="lede">Untuk <b>menilai</b>, tentukan sama ada karya itu berjaya, dan nyatakan sebabnya. Penilaian yang baik menggunakan <b>kriteria</b>: piawaian yang anda gunakan sebagai ukuran.</p>
      ${tbl(['criterion', "soalan"], [['composition', "Adakah bahagian-bahagiannya berfungsi bersama untuk memandu mata?"], ['craftsmanship', "Adakah ia dibuat dengan kemahiran dan teliti?"], ['expression', "Adakah ia membuat anda rasa atau berfikir sesuatu?"], ['originality', "Adakah ia idea yang segar atau cara yang segar untuk menunjukkan satu idea?"]])}
      <p>Bar menunjukkan penilaian seorang pemerhati, daripada ${M.MAXR}, sebagai contoh; pemerhati lain mungkin menimbang perkara secara berbeza. Apa yang menjadikan penilaian kukuh bukanlah markahnya, tetapi setiap penilaian menunjuk kembali kepada bukti.</p>
      <p>Anda boleh menilai karya anda sendiri dengan cara yang sama, dan begitulah artis menyemak semula.</p>`,
    cam: cam('judge', 36, { dy: 2.6 }), lit: 'ratings', look: {}, scene: 'judge',
    fig: "Empat kriteria, dinilai",
  },
  {
    kicker: '4.5', title: "Merentas budaya dan masa", sub: "apa yang seni beritahu kita tentang orang yang mencipta",
    body: `
      <p class="lede">Seni menunjukkan bagaimana orang hidup dan apa yang mereka hargai. Empat langkah yang sama berfungsi untuk seni dari mana-mana tempat dan zaman.</p>
      ${tbl(['work', 'where', 'when'], M.TIMELINE.map(([, n, p, d]) => [n, p, d]))}
      <p>Garis masa menyusunnya mengikut tertib, yang tertua dahulu. Ia bukan mengikut skala: jurang dari Lascaux ke piramid sahaja lebih daripada 12,000 tahun.</p>
      <p>Setiap karya menjawab keperluan yang berbeza: makam untuk seorang pemerintah, kuil untuk seorang dewi, cetakan yang mampu dimiliki sesiapa sahaja. Bertanya “siapa yang membuat ini, dan untuk siapa?” ialah sebahagian daripada mentafsirnya. Seni juga berpindah: cetakan Jepun seperti ${W.nick} dikumpulkan oleh pelukis Eropah pada lewat 1800-an, dan Vincent van Gogh menyalin sebahagiannya.</p>`,
    cam: cam('time', 70, { dy: 2.6, el: 8 }), lit: 'works', look: {}, scene: 'time',
    fig: "Garis masa karya",
  },
];

export const PLATES = {
  ...Object.fromEntries(M.STEPS.map(([k, q, d], i) => [`step_${k}`, { text: `Langkah ${i + 1}, ${k}: ${q}`, facts: () => [['you', d]] }])),
  wave1: wave, wave2: wave, boats1: boats, boats2: boats, fuji1: fuji, fuji2: fuji,
  eyepath: { text: "Laluan yang diikuti mata, ditetapkan oleh lengkung ombak.", facts: () => [['from', "kaki kiri ombak"], ['to', "Gunung Fuji"]] },
  frame: { text: "Lekuk di bawah lengkungan berfungsi seperti bingkai di sekeliling Fuji.", facts: () => [['frames', "Gunung Fuji"]] },
  trays: { text: "Dua dulang: konteks yang membantu menerangkan makna, dan konteks yang tidak.", facts: () => [['relevant', `${M.CONTEXT.filter(x => x[1]).length}`], ["tidak berkaitan", `${M.CONTEXT.filter(x => !x[1]).length}`]] },
  cards: { text: "Fakta tentang karya itu, diasingkan satu demi satu.", facts: s => { const [t, r] = M.CONTEXT[M.contextAt(s).k]; return [['fact', t], ['relevant', r ? 'yes' : 'no']]; } },
  criteria: { text: `Empat kriteria, masing-masing skala daripada ${M.MAXR}.`, facts: () => M.CRITERIA.map(([n]) => [n, `daripada ${M.MAXR}`]) },
  ratings: { text: "Penilaian seorang pemerhati, sebagai contoh penilaian dengan kriteria.", facts: () => M.CRITERIA.map(([n, v]) => [n, `${v}`]) },
  timeline: { text: "Garis masa dari kira-kira 17,000 tahun lalu hingga 1889, mengikut tertib tetapi bukan mengikut skala.", facts: () => [['works', `${M.TIMELINE.length}`]] },
  works: { text: "Enam karya daripada enam budaya.", facts: s => { const [, n, p, d] = M.TIMELINE[M.timeAt(s).k]; return [['work', n], ['where', p], ['when', d]]; } },
};
