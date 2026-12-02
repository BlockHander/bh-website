// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Notes, intervals and counts come from model.js (and ../theory.js); every score is drawn by ../score.js and plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';
import { tex } from '../engine/tex.js';

const { T } = M;
const deg = n => tex.inline(`\\hat{${n}}`);                          // scale degree: 1̂
const q = s => s.split(' ').map(n => n + 'q').join(' ');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sh = n => T.show(n, false);
const SIG = k => { const n = T.count(k); return n ? `${Math.abs(n)} ${n > 0 ? 'sharp' : 'flat'}${Math.abs(n) > 1 ? 's' : ''}` : 'none'; };

export const PAGES = [
  {
    kicker: "Bab 1", title: "Dasar-dasar musik I", sub: "tinggi nada, tangga nada mayor dan kunci, ritme, birama, dan ekspresi",
    body: `
      <p class="lede">Musik adalah bunyi yang tersusun dalam dua dimensi: tinggi nada (seberapa tinggi atau rendah) dan waktu (kapan, dan berapa lama). Notasi menuliskan keduanya sekaligus.</p>
      <p>Gambar ini memainkan tangga nada C mayor. Setiap not naik satu langkah di paranada saat tutsnya turun di keyboard: makin tinggi di halaman berarti makin tinggi nadanya, makin ke kanan berarti makin akhir waktunya.</p>
      ${score({ clef: 'treble', time: '4/4', notes: `${q(M.C_SCALE.slice(0, 4).join(' '))} | ${q(M.C_SCALE.slice(4).join(' '))}`, under: M.C_SCALE.map(n => sh(n)), play: true, bpm: 100, label: "Tangga nada C mayor, C4 sampai C5, dalam not seperempat" })}
      <p>Bab ini membahas dasar-dasar yang menjadi fondasi seluruh kursus: membaca tinggi nada di paranada, laras penuh dan setengah laras, tangga nada mayor dan tanda mula, nilai not, birama dan tanda birama, pola ritme, serta tanda ekspresi untuk tempo, dinamika, dan artikulasi.</p>
      <p>Sekitar separuh ujian AP berupa mendengarkan: kamu mendengar musik lalu mengenali atau menuliskan apa yang kamu dengar. Setiap contoh di buku ini bisa diputar. Tekan <b>Play</b>, lalu buka rincian di gambar untuk mendengarnya.</p>`,
    cam: { target: [ST.keys + 0.4, 2.4, 0], az: -6, el: 16, dist: 54 }, lit: 'cscale', look: {}, scene: 'keys',
    fig: "Naik di paranada, naik di keyboard",
  },
  {
    kicker: '1.1', title: "Tinggi nada dan paranada", sub: "nama huruf, kunci, paranada besar",
    body: `
      <p class="lede">Tinggi nada (pitch) adalah bunyi dengan frekuensi tertentu. Di paranada, posisinya pada garis dan spasi menunjukkan nada itu, dan kunci menentukan huruf mana yang diwakili tiap garis.</p>
      <p>Tinggi nada memakai tujuh nama huruf, <b>A B C D E F G</b>, lalu berulang. Jarak dari satu nada ke nada berikutnya dengan huruf yang sama adalah satu <b>oktaf</b>; nada yang lebih tinggi berfrekuensi dua kali lipat (A4 adalah ${M.A4_HZ} Hz, A5 ${2 * M.A4_HZ} Hz).</p>
      <ul>
        <li><b>Kunci G</b> (treble): lengkungnya melingkari garis kedua, G4. Garis dari bawah: ${M.LINES.treble.map(sh).join(' ')}; spasi: ${M.SPACES.treble.map(sh).join(' ')}.</li>
        <li><b>Kunci F</b> (bass): kedua titiknya mengapit garis keempat, F3. Garis: ${M.LINES.bass.map(sh).join(' ')}; spasi: ${M.SPACES.bass.map(sh).join(' ')}.</li>
      </ul>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: q(M.LINES.treble.join(' ')) }] }], under: M.LINES.treble.map(sh), play: true, label: "Kelima garis paranada treble: E G B D F" })}
      ${score({ staves: [{ clef: 'bass', voices: [{ notes: q(M.LINES.bass.join(' ')) }] }], under: M.LINES.bass.map(sh), play: true, label: "Kelima garis paranada bass: G B D F A" })}
      <p>Not di luar paranada ditulis pada <b>garis bantu</b> yang pendek. Middle C, C4, memakai satu garis bantu di bawah paranada treble atau satu garis bantu di atas paranada bass: nadanya sama, tutsnya sama. Dua paranada yang disatukan dengan kurung adalah <b>paranada besar</b> (grand staff) untuk musik piano.</p>
      <p>Gambar ini membawa satu not naik di paranada treble dan turun di bass. Labelnya memberi nama not dalam notasi tinggi nada ilmiah: huruf, tanda kromatik jika ada, dan nomor oktaf, yang naik di setiap C (B3 tepat di bawah C4).</p>`,
    cam: { target: [ST.clefs + 2.6, 0.6, 0], az: -4, el: 10, dist: 60 }, lit: 'walker', look: {}, scene: 'clefs',
    fig: "Satu nada, dua kunci",
  },
  {
    kicker: '1.1', title: "Tanda kromatik dan kunci C", sub: "kres, mol, pugar, enharmonik; kunci alto dan tenor",
    body: `
      <p class="lede">Tanda kromatik (accidental) menaikkan atau menurunkan nada sebuah huruf: <b>kres</b> (♯) menaikkannya setengah laras, <b>mol</b> (♭) menurunkannya setengah laras, dan <b>pugar</b> (♮) membatalkan keduanya.</p>
      <p>Tanda ini ditulis di <b>sebelah kiri</b> kepala not, pada garis atau spasi yang sama, tetapi kita menyebutnya setelah huruf (F♯, B♭). Tanda itu berlaku untuk garis atau spasi tersebut sampai garis birama.</p>
      ${score({ clef: 'treble', time: '4/4', notes: "F4q F#4q F#4q Fn4q | Bb4q B4q Bb4h", play: true, label: "F, F kres, F kres, F pugar; B mol, B pugar, B mol" })}
      <p><b>Padanan enharmonik</b> adalah satu nada yang ditulis dua cara: C♯ dan D♭, F♯ dan G♭, E♯ dan F. Penulisan mana yang benar bergantung pada konteksnya (kunci, tangga nada, akor).</p>
      <p><b>Kunci C</b> berpusat pada middle C. <b>Kunci alto</b> menaruh C4 di garis tengah (musik viola); <b>kunci tenor</b> menaruhnya di garis keempat (bagian cello tinggi, bassoon, dan trombon). Pada gambar, not penuh biru di paranada alto adalah middle C, nada yang sama dengan C pada garis bantu di antara paranada treble dan bass.</p>
      ${score({ clef: 'alto', notes: q(M.LINES.alto.join(' ')), under: M.LINES.alto.map(sh), play: true, timbre: 'strings', label: "Kelima garis paranada alto: F A C E G" })}
      <p>Dalam ujian, not dinamai dengan huruf (dan tanda kromatik) lalu ditempatkan di oktaf yang benar: menulis melodi satu oktaf terlalu tinggi berarti nada yang berbeda.</p>`,
    cam: { target: [ST.clefs + 10.5, 3.2, 0], az: 4, el: 8, dist: 24 }, lit: 'alto', look: {}, scene: 'clefs',
    fig: "Middle C, dalam tiga kunci",
  },
  {
    kicker: '1.2', title: "Nilai ritme", sub: "not dan tanda diam, titik dan ikatan",
    body: `
      <p class="lede">Bentuk sebuah not menunjukkan lamanya. Setiap nilai separuh dari nilai sebelumnya: satu not penuh sama lamanya dengan dua not setengah, empat not seperempat, delapan not seperdelapan, atau enam belas not seperenambelas.</p>
      ${tbl(['note', "relatif terhadap not penuh", "ketukan dalam 4/4"], M.VALUES.map(v => [v.name, v.n === 1 ? '1' : `1/${v.n}`, `${v.beats}`]))}
      <p>Not penuh berkepala kosong; not setengah menambahkan tangkai; not seperempat berkepala penuh; not seperdelapan menambahkan satu bendera, seperenambelas dua bendera. Bendera pada not yang bersebelahan bergabung menjadi <b>balok</b>. Setiap nilai punya <b>tanda diam</b> (rest) yang sepadan, yaitu hening dengan panjang yang sama.</p>
      ${score({ clef: 'treble', time: '4/4', notes: "C5w | C5h C5h | C5q C5q C5q C5q | C5e C5e C5e C5e C5e C5e C5e C5e", play: true, bpm: 72, label: "Satu birama masing-masing untuk not penuh, setengah, seperempat, dan seperdelapan" })}
      <p>Dua cara membuat not lebih panjang:</p>
      <ul>
        <li><b>Titik</b> menambahkan setengah nilai not itu sendiri: not setengah bertitik adalah 2 + 1 = ${M.dotted('h')} ketukan; not seperempat bertitik adalah ${M.dotted('q')}. <b>Titik ganda</b> menambahkan setengah lalu seperempat: not setengah bertitik ganda adalah ${M.doubleDotted('h')} ketukan.</li>
        <li><b>Ikatan</b> (tie) menggabungkan dua not bernada sama menjadi satu bunyi sepanjang keduanya, dan bisa melewati garis birama, yang tidak bisa dilakukan titik.</li>
      </ul>
      ${score({ clef: 'treble', time: '3/4', notes: "G4h. | G4q. A4e B4q | C5h_ C5e B4e | A4h. ", play: true, bpm: 88, label: "Not setengah bertitik, not seperempat bertitik dengan not seperdelapan, dan sebuah ikatan" })}`,
    cam: { target: [ST.values - 1.0, 2.6, 0], az: -2, el: 6, dist: 50 }, lit: 'quarter', look: {}, scene: 'values',
    fig: "Satu not penuh, dibagi",
  },
  {
    kicker: '1.3', title: "Setengah laras dan laras penuh", sub: "jarak terkecil dalam musik Barat",
    body: `
      <p class="lede"><b>Setengah laras</b> (semiton) adalah jarak terkecil antara dua nada: dari tuts mana pun di keyboard ke tuts berikutnya, hitam atau putih. <b>Laras penuh</b> (whole tone) adalah dua setengah laras.</p>
      <p>Kebanyakan tuts putih yang bersebelahan diselingi tuts hitam, jadi jaraknya satu laras penuh: C–D, F–G. Dua pasang tidak demikian: <b>E–F</b> dan <b>B–C</b> berjarak setengah laras, tanpa tuts hitam di antaranya. Setiap tuts hitam berjarak setengah laras dari tuts putih di kedua sisinya.</p>
      ${score({ clef: 'treble', notes: "E4h F4h | B4h C5h | C4h D4h | F#4h G#4h", play: true, under: ['half', '', 'half', '', 'whole', '', 'whole', ''], label: "Setengah laras E–F dan B–C; laras penuh C–D dan F kres–G kres" })}
      <p>Gambar menunjukkan tiap jarak secara bergantian: busur merah untuk setengah laras, biru untuk laras penuh. Perhatikan bahwa E ke F♯ adalah laras penuh meskipun memakai tuts hitam, karena di dalamnya ada dua setengah laras (E–F, F–F♯).</p>
      <p>Setengah laras bisa ditulis dengan dua huruf (E–F, disebut <b>diatonis</b>) atau dengan satu huruf dan tanda kromatik (F–F♯, <b>kromatis</b>). Keduanya terdengar sama.</p>`,
    cam: { target: [ST.steps + 0.5, 1.8, 0], az: -4, el: 26, dist: 30 }, lit: 'step', look: {}, scene: 'steps',
    fig: "Setengah laras, laras penuh",
  },
  {
    kicker: '1.4', title: "Tangga nada mayor", sub: "penuh, penuh, setengah, penuh, penuh, penuh, setengah",
    body: `
      <p class="lede">Tangga nada mayor terdiri dari delapan not dari sebuah tonika naik sampai oktafnya, tiap huruf dipakai sekali, dengan laras penuh di mana-mana kecuali antara not ke-3 dan ke-4 serta not ke-7 dan ke-8.</p>
      ${tex(M.PATTERN.join('\\;'))}
      <p>Pada C, pola ini jatuh hanya pada tuts putih. Jika dimulai dari not lain, diperlukan kres atau mol agar setengah laras tetap pada tempatnya. Gambar membangun D mayor: D–E penuh, E–F♯ penuh (jadi F harus dinaikkan), F♯–G setengah, lalu G–A, A–B, B–C♯ penuh (jadi C harus dinaikkan), dan C♯–D setengah.</p>
      ${score({ clef: 'treble', notes: q(M.SCALE.join(' ')), under: M.PATTERN.map(w => w === 'H' ? 'half' : 'whole').concat(['']).map((w, i) => i ? M.PATTERN[i - 1] === 'H' ? 'H' : 'W' : ''), play: true, bpm: 120, label: "Tangga nada D mayor dengan laras penuh dan setengah larasnya" })}
      <p>Untuk menuliskan tangga nada mayor pada tonika apa pun: tulis tujuh huruf berurutan, lalu tambahkan kres atau mol sampai setiap jarak sesuai pola. Tiap huruf muncul sekali, jadi kamu tidak pernah mencampur G♭ dan G dalam satu tangga nada.</p>`,
    cam: { target: [ST.scale + 2.2, 2.0, -0.6], az: -4, el: 22, dist: 46 }, lit: 'pattern', look: {}, scene: 'scale',
    fig: "D mayor, selangkah demi selangkah",
  },
  {
    kicker: '1.4', title: "Derajat tangga nada", sub: "tonika, supertonika, mediant, subdominan, dominan, submedian, nada penuntun",
    body: `
      <p class="lede">Setiap not dalam tangga nada punya nomor dan nama untuk posisinya di atas <b>tonika</b>, nada pusat tempat musik kembali pulang.</p>
      ${tbl(['degree', 'name', "dalam D mayor"], T.DEGREES.map((d, i) => [deg(i + 1), d, sh(M.SCALE[i])]))}
      <p>Nama-nama itu menggambarkan letak tiap derajat. <b>Dominan</b> (${deg(5)}) berjarak kuint di atas tonika, <b>subdominan</b> (${deg(4)}) berjarak kuint di bawahnya; <b>mediant</b> (${deg(3)}) berada di tengah-tengah dari tonika naik ke dominan dan <b>submedian</b> (${deg(6)}) di tengah-tengah dari tonika turun ke subdominan. <b>Nada penuntun</b> (leading tone, ${deg(7)}) berjarak setengah laras di bawah tonika dan menarik naik kepadanya.</p>
      ${score({ clef: 'treble', notes: `${q(M.SCALE.slice(0, 7).join(' '))} D5h`, under: ['1', '2', '3', '4', '5', '6', '7', '1'], play: true, bpm: 100, label: "D mayor dengan nomor derajat tangga nada" })}
      <p>Jika ${deg(7)} berjarak laras penuh di bawah tonika, seperti pada minor natural (bab berikutnya), namanya menjadi <b>subtonika</b>.</p>
      <p>Dengarkan tarikannya: mainkan tangga nada lalu berhenti di ${deg(7)}. Nada penuntun terdengar belum selesai sampai tonika menyusul.</p>
      ${listen(`${q(M.SCALE.slice(0, 7).join(' '))} rh`, { bpm: 100, text: "Mainkan, berhenti di nada penuntun" })}`,
    cam: { target: [ST.scale + 2.2, 1.4, 0.2], az: 2, el: 26, dist: 40 }, lit: 'dscale', look: {}, scene: 'scale',
    fig: "Tujuh derajat, satu tonika",
  },
  {
    kicker: '1.5', title: "Kunci mayor dan tanda mula", sub: "urutan kres dan mol; lingkaran kuint",
    body: `
      <p class="lede">Musik yang dibangun di atas tangga nada mayor berada <b>dalam kunci itu</b>. Alih-alih menulis setiap kres atau mol berulang kali, partitur menetapkannya sekali, di awal setiap paranada, sebagai <b>tanda mula</b> (key signature).</p>
      <p>Kres selalu ditambahkan dengan urutan <b>${T.SHARPS.join(' ')}</b>, dan mol dengan urutan terbalik, <b>${T.FLATS.join(' ')}</b>. Kunci dengan tiga kres memiliki tiga yang pertama: F♯, C♯, G♯.</p>
      ${score({ clef: 'treble', key: 'E', notes: q(T.scale('E4').join(' ')), play: true, bpm: 120, label: "E mayor: empat kres pada tanda mula, dan tangga nadanya" })}
      <p>Cara membaca tanda mula:</p>
      <ul>
        <li><b>Kres</b>: kunci mayornya setengah laras di atas kres terakhir. Kres terakhir G♯ → A mayor (${SIG('A')}).</li>
        <li><b>Mol</b>: kunci mayornya adalah mol kedua dari belakang. Mol B♭ E♭ A♭ → E♭ mayor. Satu mol adalah F mayor.</li>
      </ul>
      <p>Not yang ada dalam kunci bersifat <b>diatonis</b>; not di luarnya, yang memerlukan tanda kromatik dalam musiknya, bersifat <b>kromatis</b>.</p>
      <p><b>Lingkaran kuint</b> menata kunci-kunci sehingga setiap kunci searah jarum jam berjarak kuint lebih tinggi dan punya satu kres lebih banyak (atau satu mol lebih sedikit). Kunci yang bersebelahan memiliki semua not yang sama kecuali satu; begitulah dekatnya hubungan mereka. Di bagian bawah, F♯ dan G♭ (enam kres, enam mol) bersifat enharmonik: tuts yang sama di piano.</p>
      ${tbl(['sharps', ...[1, 2, 3, 4, 5, 6, 7].map(String)], [["kunci mayor", ...[1, 2, 3, 4, 5, 6, 7].map(n => sh(T.fromCount(n)))]])}
      ${tbl(['flats', ...[1, 2, 3, 4, 5, 6, 7].map(String)], [["kunci mayor", ...[1, 2, 3, 4, 5, 6, 7].map(n => sh(T.fromCount(-n)))]])}`,
    cam: { target: [ST.circle, 0.3, 0], az: 0, el: 4, dist: 48 }, lit: 'circle', look: {}, scene: 'circle',
    fig: "Lingkaran kuint",
  },
  {
    kicker: '1.6', title: "Pembagian ketukan sederhana dan majemuk", sub: "satu ketukan jadi dua, satu ketukan jadi tiga",
    body: `
      <p class="lede"><b>Ketukan</b> (beat) adalah denyut yang kamu ikuti dengan ketukan kaki. Denyut yang lebih cepat membaginya; yang lebih lambat mengelompokkannya. Bersama-sama mereka membentuk <b>meter</b>: tiga kecepatan denyut sekaligus, yaitu pembagian, ketukan, dan birama.</p>
      <ul>
        <li>Meter <b>sederhana</b>: tiap ketukan terbagi menjadi <b>dua</b>. Dalam 2/4 ketukannya adalah not seperempat, dibagi menjadi dua not seperdelapan.</li>
        <li>Meter <b>majemuk</b>: tiap ketukan terbagi menjadi <b>tiga</b>. Dalam 6/8 ketukannya adalah not seperempat bertitik, dibagi menjadi tiga not seperdelapan.</li>
      </ul>
      <p>Kedua baris pada gambar punya ketukan yang sama (merah); hanya pembagiannya yang berbeda (biru). Hitung dengan lantang: "satu-dan, dua-dan" dibandingkan "satu-dan-a, dua-dan-a".</p>
      ${score({ clef: 'treble', time: '2/4', notes: "C5e C5e G4e G4e | C5q G4q", play: true, bpm: 72, label: "Duple sederhana: ketukan dibagi dua" })}
      ${score({ clef: 'treble', time: '6/8', notes: "C5e C5e C5e G4e G4e G4e | C5q. G4q.", play: true, bpm: 72, label: "Duple majemuk: ketukan dibagi tiga" })}
      <p>Dalam ujian kamu mendengar sebuah kutipan lalu menyebutkan apakah ketukannya terbagi dua atau tiga. Dengarkan lebih dalam dari ritme melodinya, yaitu pembagian yang stabil di bawahnya.</p>`,
    cam: { target: [ST.division, 0.6, 0], az: -2, el: 6, dist: 40 }, lit: 'compound', look: {}, scene: 'division',
    fig: "Dua per ketukan, tiga per ketukan",
  },
  {
    kicker: '1.7', title: "Meter dan tanda birama", sub: "duple, triple, kuadrupel; arti kedua angka",
    body: `
      <p class="lede">Ketukan berkelompok menjadi birama, dan ketukan pertama tiap birama, yaitu <b>downbeat</b>, adalah yang terkuat. Dua ketukan per birama disebut <b>duple</b>, tiga <b>triple</b>, empat <b>kuadrupel</b>.</p>
      <p>Sebuah meter punya dua nama: sederhana atau majemuk (bagaimana ketukan terbagi) dan duple, triple, atau kuadrupel (bagaimana ketukan berkelompok). 3/4 adalah triple sederhana; 6/8 adalah duple majemuk.</p>
      <p><b>Tanda birama</b> (time signature) menyandikan keduanya:</p>
      <ul>
        <li>Angka atas <b>2, 3, atau 4</b>: meter sederhana, dan angka itu menghitung ketukan. Angka bawah menunjukkan not yang mendapat satu ketukan (4 seperempat, 8 seperdelapan, 2 setengah).</li>
        <li>Angka atas <b>6, 9, atau 12</b>: meter majemuk. Bagi tiga untuk mendapat jumlah ketukan (2, 3, 4). Angka bawah adalah <i>pembagian</i>; satu ketukan adalah tiga pembagian itu, yaitu not bertitik.</li>
      </ul>
      ${tbl(["tanda birama", 'meter', "ketukan per birama", "ketukan"], M.METERS.map(m => [m.ts, `${m.kind} ${m.type}`, `${m.beats}`, m.kind === 'compound' ? (m.d === 8 ? "not seperempat bertitik" : m.d === 4 ? "not setengah bertitik" : "not seperdelapan bertitik") : (m.d === 4 ? 'quarter' : m.d === 8 ? 'eighth' : 'half')]))}
      <p><b>C</b> (common time) berarti 4/4; <b>cut time</b>, huruf C yang dicoret garis, berarti 2/2.</p>
      <p>Pada gambar, tinggi balok menunjukkan seberapa kuat tiap ketukan: downbeat paling kuat, dan dalam 4/4 ketukan 3 sedikit lebih kuat daripada ketukan 2 dan 4.</p>
      ${score({ clef: 'treble', time: '3/4', notes: "C5q> G4q G4q | C5q> G4q G4q", play: true, bpm: 100, label: "Tiga per empat: kuat, lemah, lemah" })}`,
    cam: { target: [ST.meter - 0.6, 0.8, 0], az: -2, el: 8, dist: 38 }, lit: 'meter', look: {}, scene: 'meter',
    fig: "Ketukan kuat dan lemah",
  },
  {
    kicker: '1.8', title: "Pola ritme", sub: "mengisi satu ketukan; balok yang menunjukkan ketukan; swing",
    body: `
      <p class="lede">Satu ketukan hanya bisa diisi dengan beberapa cara. Pelajari cara-cara itu lewat penglihatan dan pendengaran, maka membaca dan menulis ritme menjadi soal mengenali pola.</p>
      <p>Dalam meter sederhana, dengan ketukan not seperempat: satu not seperempat; dua not seperdelapan; empat not seperenambelas; satu not seperdelapan dan dua not seperenambelas (atau dua not seperenambelas dan satu not seperdelapan); serta <b>ritme bertitik</b>, not seperdelapan bertitik dan satu not seperenambelas (panjang, pendek).</p>
      ${score({ clef: 'treble', time: '4/4', notes: "C5q C5e C5e C5s C5s C5s C5s C5e. C5s | C5e C5s C5s C5s C5s C5e C5s C5e. C5q", play: true, bpm: 72, label: "Pola ketukan meter sederhana" })}
      <p>Dalam meter majemuk, dengan ketukan not seperempat bertitik: satu not seperempat bertitik; not seperempat dan not seperdelapan; not seperdelapan dan not seperempat; tiga not seperdelapan; serta not seperdelapan bertitik, not seperenambelas, dan not seperdelapan.</p>
      ${score({ clef: 'treble', time: '6/8', notes: "C5q. C5q C5e | C5e C5q C5e C5e C5e | C5e. C5s C5e C5q.", play: true, bpm: 66, label: "Pola ketukan meter majemuk" })}
      <p>Saat menulis ritme, kelompokkan dengan balok agar setiap ketukan terlihat: beri balok di dalam satu ketukan, jangan melintasinya, dan jangan pernah melintasi bagian tengah birama 4/4 (antara ketukan 2 dan 3).</p>
      <p><b>Swing</b> adalah gaya permainan yang menyimpang dari notasi: dua not seperdelapan yang ditulis sama panjang dimainkan panjang-pendek, dengan yang kedua terlambat. Pada baris bawah gambar, pasangan yang tertulis sama panjang dan pasangan swing lebih mendekati dua pertiga dan sepertiga ketukan.</p>
      ${listen('C5e C5e C5e C5e C5e C5e C5e C5e', { bpm: 120, text: "Not seperdelapan rata" })} ${listen('C5q3 C5e3 C5q3 C5e3 C5q3 C5e3 C5q3 C5e3', { bpm: 120, text: "Not seperdelapan swing" })}`,
    cam: { target: [ST.patterns, 0.6, 0], az: -2, el: 6, dist: 40 }, lit: 'beats8', look: {}, scene: 'patterns',
    fig: "Cara mengisi satu ketukan",
  },
  {
    kicker: '1.9', title: "Tempo", sub: "istilah Italia, tanda metronom, perubahan kecepatan",
    body: `
      <p class="lede">Tempo adalah kecepatan ketukan. Tempo ditandai dengan sebuah kata, angka metronom, atau keduanya, biasanya di awal karya atau bagian.</p>
      ${tbl(['speed', 'terms'], M.TEMPOS.map(t => [t.group, t.terms.map(x => `<i>${x}</i>`).join(', ')]))}
      <p><b>Tanda metronom</b> menyebutkan not yang menjadi ketukan dan berapa ketukan per menit: “not seperempat = 88” berarti 88 ketukan per menit. Gambar menggerakkan tiga tanda selama ${M.RUN.tempo} detik yang sama: ${M.TEMPO_SHOW.map(t => `${M.tempoBeats(t.bpm)} ketukan pada ${t.bpm}`).join(', ')}.</p>
      <p>Perubahan tempo:</p>
      <ul>${M.CHANGES.map(([it, en]) => `<li><i>${it}</i>: ${en}</li>`).join('')}</ul>
      ${score({ clef: 'treble', time: '4/4', notes: "C5q D5q E5q F5q | G5h G5h", play: true, bpm: 52, label: "Sebuah melodi dengan tempo lambat" })}
      ${listen('C5q D5q E5q F5q G5h G5h', { bpm: 152, text: "Melodi yang sama dengan allegro" })}`,
    cam: { target: [ST.tempo - 1.2, 0.4, 0], az: -2, el: 6, dist: 40 }, lit: 'andante', look: {}, scene: 'tempo',
    fig: "Tiga tempo, dua belas detik",
  },
  {
    kicker: '1.10', title: "Dinamika dan artikulasi", sub: "seberapa keras; bagaimana tiap not dimulai dan diakhiri",
    body: `
      <p class="lede"><b>Dinamika</b> menyatakan seberapa keras atau lembut, selalu relatif terhadap musik di sekitarnya.</p>
      ${tbl(['mark', "Italia", 'meaning'], M.DYNAMICS.map(([m, it, en]) => [`<b><i>${m}</i></b>`, `<i>${it}</i>`, en]))}
      <ul>
        <li>Perubahan bertahap: <i>crescendo</i> (makin keras) dan <i>decrescendo</i> atau <i>diminuendo</i> (makin lembut), ditulis sebagai kata, singkatan (<i>cresc.</i>, <i>dim.</i>), atau tanda jepit (&lt; &gt;).</li>
        <li>Perubahan mendadak: <i>subito</i> (“tiba-tiba”), seperti pada <i>subito p</i>. <b>Dinamika berundak</b> (terraced) melompat antara bagian keras dan lembut tanpa perubahan bertahap, seperti pada banyak musik Barok.</li>
        <li><b>Aksen dinamika</b> pada satu not: <i>sf</i> atau <i>sfz</i> (<i>sforzando</i>).</li>
      </ul>
      ${score({ clef: 'treble', time: '4/4', notes: "{pp} C5q D5q E5q F5q | {f} G5q A5q G5q F5q | {p} E5w", play: true, bpm: 96, label: "Sebuah frasa bertanda pianissimo, lalu forte, lalu piano" })}
      <p><b>Artikulasi</b> adalah cara sebuah not dimulai (serangannya) dan diakhiri, serta seberapa tersambung not-not yang bersebelahan: <b>slur</b> atau <b>legato</b> menyambungkannya dengan halus; titik <b>staccato</b> membuatnya pendek dan terpisah; garis <b>tenuto</b> menahan masing-masing sepanjang nilai penuhnya; <b>aksen</b> (&gt;) dan <b>marcato</b> (^) yang lebih kuat memulainya dengan lebih keras. <b>Tremolo</b> adalah pengulangan cepat satu nada.</p>
      ${score({ clef: 'treble', time: '4/4', notes: "C5q' D5q' E5q' F5q' | G5q> F5q> E5q- D5q- | C5w", play: true, bpm: 100, label: "Not seperempat staccato, beraksen, dan tenuto" })}
      <p>Pada gambar, lebar setiap balok menunjukkan berapa lama not berbunyi dan tingginya menunjukkan seberapa keras not dimulai.</p>`,
    cam: { target: [ST.dynamics, 1.0, 0], az: -2, el: 6, dist: 46 }, lit: 'dyn', look: {}, scene: 'dynamics',
    fig: "Keras, lembut, dan cara not dimulai",
  },
];

const f1 = x => x.toFixed(1);
export const PLATES = {
  keyboard: { text: "Setiap tuts adalah satu nada. Tuts putih adalah tujuh nama huruf; setiap tuts hitam berada di antara dua tuts putih yang berjarak laras penuh dan dinamai dengan keduanya (C♯ atau D♭). Pola dua tuts hitam dan tiga tuts hitam berulang setiap oktaf.", facts: () => [["tuts per oktaf", "12 (7 putih, 5 hitam)"], ['shown', "C3 sampai C6"]] },
  staff: { text: "Lima garis dan empat spasi. Setiap garis dan spasi adalah satu langkah tangga nada; kunci menentukan huruf mana berada di mana.", facts: () => [['lines', '5'], ['spaces', '4'], ['clef', "treble (kunci G)"]] },
  cscale: { text: "C mayor hanya memakai tuts putih. Setengah larasnya jatuh di tempat tuts putih tidak diselingi tuts hitam: E–F dan B–C.", facts: s => { const a = M.openAt(s); return [['now', a.k >= 0 ? T.show(M.C_SCALE[a.k]) : 'rest'], ['frequency', a.k >= 0 ? `${f1(T.freq(M.C_SCALE[a.k]))} Hz` : '–']]; } },
  treble: { text: "Kunci treble atau kunci G adalah huruf G bergaya yang lengkungnya melingkari garis yang dinamainya: G4, G di atas middle C. Dipakai untuk suara dan alat musik yang lebih tinggi (sopran, biola, flute, tangan kanan piano).", facts: () => [['names', "G4 (garis kedua)"], ['lines', M.LINES.treble.map(sh).join(' ')]] },
  bass: { text: "Kunci bass atau kunci F adalah huruf F bergaya yang kedua titiknya mengapit F3, F di bawah middle C. Dipakai untuk suara dan alat musik yang lebih rendah (bass, cello, tuba, tangan kiri piano).", facts: () => [['names', "F3 (garis keempat)"], ['lines', M.LINES.bass.map(sh).join(' ')]] },
  alto: { text: "Kunci C menandai middle C di tempat kedua lengkungnya bertemu. Sebagai kunci alto, ia berada di garis tengah, kunci untuk viola; jika dipindahkan ke garis keempat, ia menjadi kunci tenor.", facts: () => [["alto: garis tengah", 'C4'], ["tenor: garis keempat", 'C4'], ["garis alto", M.LINES.alto.map(sh).join(' ')]] },
  walker: { text: "Satu nada, dibaca dengan tiga cara: tempatnya di paranada, namanya dalam notasi tinggi nada ilmiah (huruf, tanda kromatik, oktaf), dan frekuensinya. Nomor oktaf naik di setiap C.", facts: s => { const a = M.walkAt(s); return [['note', T.show(a.n)], ['frequency', `${f1(M.hz(a.n))} Hz`], ['staff', T.parse(a.n).dia >= T.parse('C4').dia && a.k < 5 ? 'treble' : 'bass']]; } },
  kb11: { text: "Nada yang sama sebagai sebuah tuts. Middle C berada di dekat tengah keyboard piano; ia adalah C4.", facts: () => [["middle C", `C4, ${f1(T.freq('C4'))} Hz`], ['A4', `${M.A4_HZ} Hz`]] },
  ...Object.fromEntries(M.VALUES.map(v => [v.d === 'w' ? 'whole' : v.d === 'h' ? 'half' : v.d === 'q' ? 'quarter' : v.d === 'e' ? 'eighth' : 'sixteenth',
    { text: `${v.name} berlangsung ${v.n === 1 ? "empat ketukan not seperempat" : `1/${v.n} not penuh`}. Tanda diamnya adalah hening dengan panjang yang sama.`, facts: () => [["dalam satu not penuh", `${v.n}`], ["ketukan (ketukan not seperempat)", `${v.beats}`], ['dotted', `${v.beats * 1.5} beats`]] }])),
  kb13: { text: "Dua belas setengah laras membentuk satu oktaf. Di antara E dan F, serta antara B dan C, tidak ada tuts hitam: tuts putih itu berjarak setengah laras.", facts: () => [["nada setengah per oktaf", '12'], ["setengah laras pada tuts putih", "E–F, B–C"]] },
  step: { text: "Setengah laras: dari satu tuts ke tuts berikutnya. Laras penuh: dua setengah laras, melewati satu tuts.", facts: s => { const p = M.STEPS[M.stepAt(s).k]; return [['from', T.show(p.a)], ['to', T.show(p.b)], ["nada setengah", `${M.semis(p.a, p.b)}`], ['so', `laras ${p.kind}`]]; } },
  kb14: { text: "D mayor memerlukan dua tuts hitam, F♯ dan C♯, agar setengah larasnya tetap berada di antara derajat 3–4 dan 7–8.", facts: () => [['sharps', "F♯, C♯"]] },
  dscale: { text: "D mayor: tiap huruf sekali, dari D ke D, dengan pola jarak tangga nada mayor. Kedua kresnya adalah tanda mulanya.", facts: s => { const a = M.scaleAt(s); return [['note', T.show(M.SCALE[a.k])], ['degree', `${a.k % 7 + 1} (${T.DEGREES[a.k % 7]})`]]; } },
  pattern: { text: "Jarak pada tangga nada mayor: W W H W W W H. Setengah laras antara 3 dan 4, serta antara 7 dan 8.", facts: () => [['pattern', M.PATTERN.join(' ')], ["nada setengah", `${M.PATTERN.filter(x => x === 'H').length}`], ["nada penuh", `${M.PATTERN.filter(x => x === 'W').length}`]] },
  circle: { text: "Searah jarum jam, setiap kunci berjarak kuint murni di atas kunci sebelumnya dan bertambah satu kres; berlawanan arah jarum jam, berjarak kuint di bawahnya dan bertambah satu mol. Kunci bertetangga berbeda satu tanda kromatik.", facts: s => { const k = M.CIRCLE[M.circleAt(s).k]; return [['key', T.keyName(k)], ['signature', SIG(k)], ["satu kuint ke atas", T.keyName(M.CIRCLE[(M.CIRCLE.indexOf(k) + 1) % 12])]]; } },
  sig: { text: "Tanda mula mendaftar kresnya dengan urutan F C G D A E B, atau molnya dengan urutan B E A D G C F, pada garis dan spasi tempat tanda itu jatuh dalam kunci.", facts: s => { const k = M.CIRCLE[M.circleAt(s).k]; return [['key', T.keyName(k)], ['accidentals', T.signature(k).map(a => sh(a + '4')).join(' ') || 'none']]; } },
  simple: { text: "Meter sederhana: ketukan terbagi menjadi dua bagian sama panjang. 2/4, 3/4, 4/4.", facts: () => [['example', '2/4'], ['beat', 'quarter'], ['division', "dua not seperdelapan"]] },
  compound: { text: "Meter majemuk: ketukan terbagi menjadi tiga. Ketukannya adalah not bertitik. 6/8, 9/8, 12/8.", facts: () => [['example', '6/8'], ['beat', "not seperempat bertitik"], ['division', "tiga not seperdelapan"]] },
  meter: { text: "Meter: pembagian, ketukan, dan birama berdenyut bersama. Downbeat adalah yang terkuat.", facts: s => { const m = M.meterAt(s).m; return [["tanda birama", m.ts], ['meter', `${m.kind} ${m.type}`], ['beats', `${m.beats}`]]; } },
  beats8: { text: "Empat isian umum untuk ketukan not seperempat. Masing-masing berjumlah satu ketukan.", facts: () => M.PATTERNS.simple.slice(0, 4).map(p => [p.map(v => (v.endsWith('.') ? 'dotted ' : '') + M.VALUES.find(x => x.d === v[0]).name).join(' + '), `${M.patternLen(p)} beat`]) },
  swing: { text: "Swing: not seperdelapan ditulis rata, dimainkan panjang-pendek. Perbandingan tepatnya bergantung pada gaya dan tempo.", facts: () => [['written', "½ + ½ ketukan"], ["swing (kira-kira)", "⅔ + ⅓ ketukan"]] },
  ...Object.fromEntries(M.TEMPO_SHOW.map(t => [t.it, { text: `${t.it[0].toUpperCase() + t.it.slice(1)} pada not seperempat = ${t.bpm}: ${t.bpm} ketukan per menit, satu ketukan setiap ${(60 / t.bpm).toFixed(2)} detik.`, facts: () => [["denyut per menit", `${t.bpm}`], [`ketukan dalam ${M.RUN.tempo} s`, `${M.tempoBeats(t.bpm)}`]] }])),
  dyn: { text: "Kenyaringan dari waktu ke waktu: pianissimo, crescendo menuju fortissimo, piano mendadak (subito), dan diminuendo kembali ke pianissimo. Tingginya relatif, bukan desibel.", facts: s => [['now', M.dynWord(M.U(s, 'dynamics'))]] },
  artic: { text: "Artikulasi membentuk setiap not: legato menyambungkan, tenuto menahan sepanjang nilainya, staccato memendekkan, aksen dan marcato menyerang lebih keras.", facts: () => M.ARTIC.map(a => [a.name, a.len >= 0.95 ? "panjang penuh" : a.len < 0.5 ? 'short' : "sedikit terpisah"]) },
};
