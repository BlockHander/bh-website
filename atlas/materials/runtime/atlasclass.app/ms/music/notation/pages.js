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
    kicker: "Bab 1", title: "Asas muzik I", sub: "kenyaringan nada, skala major dan kunci, ritma, metrum, dan ungkapan",
    body: `
      <p class="lede">Muzik ialah bunyi yang disusun dalam dua dimensi: kenyaringan nada (tinggi atau rendah) dan masa (bila, dan untuk berapa lama). Notasi menulis kedua-duanya serentak.</p>
      <p>Rajah ini memainkan skala C major. Setiap not naik satu langkah pada staf apabila kekuncinya ditekan pada papan kekunci: lebih tinggi pada halaman bermakna nada lebih tinggi, lebih ke kanan bermakna lebih lewat dalam masa.</p>
      ${score({ clef: 'treble', time: '4/4', notes: `${q(M.C_SCALE.slice(0, 4).join(' '))} | ${q(M.C_SCALE.slice(4).join(' '))}`, under: M.C_SCALE.map(n => sh(n)), play: true, bpm: 100, label: "Skala C major, C4 hingga C5, dalam not suku" })}
      <p>Bab ini merangkumi asas yang menjadi dasar kepada seluruh kursus: membaca nada pada staf, separuh nada dan nada penuh, skala major dan tanda kunci, nilai not, metrum dan tanda masa, corak ritma, serta tanda ungkapan untuk tempo, dinamik dan artikulasi.</p>
      <p>Peperiksaan AP separuh daripadanya ialah mendengar: anda mendengar muzik dan mengenal pasti atau menulis apa yang anda dengar. Setiap contoh dalam buku ini boleh dimainkan. Tekan <b>Play</b>, dan buka rincian dalam rajah untuk mendengarnya.</p>`,
    cam: { target: [ST.keys + 0.4, 2.4, 0], az: -6, el: 16, dist: 54 }, lit: 'cscale', look: {}, scene: 'keys',
    fig: "Naik pada staf, naik pada papan kekunci",
  },
  {
    kicker: '1.1', title: "Nada dan staf", sub: "nama huruf, kunci, staf besar",
    body: `
      <p class="lede">Nada ialah bunyi dengan frekuensi tertentu. Pada staf, kedudukannya pada garisan dan ruang menunjukkannya, dan kunci menentukan huruf yang diwakili oleh setiap garisan.</p>
      <p>Nada menggunakan tujuh nama huruf, <b>A B C D E F G</b>, kemudian berulang. Jarak dari satu nada ke nada seterusnya yang sama hurufnya ialah satu <b>oktaf</b>; yang lebih tinggi mempunyai frekuensi dua kali ganda (A4 ialah ${M.A4_HZ} Hz, A5 ${2 * M.A4_HZ} Hz).</p>
      <ul>
        <li><b>Kunci treble</b> (kunci G): lengkungnya mengelilingi garisan kedua, G4. Garisan dari bawah: ${M.LINES.treble.map(sh).join(' ')}; ruang: ${M.SPACES.treble.map(sh).join(' ')}.</li>
        <li><b>Kunci bes</b> (kunci F): dua titiknya mengapit garisan keempat, F3. Garisan: ${M.LINES.bass.map(sh).join(' ')}; ruang: ${M.SPACES.bass.map(sh).join(' ')}.</li>
      </ul>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: q(M.LINES.treble.join(' ')) }] }], under: M.LINES.treble.map(sh), play: true, label: "Lima garisan staf treble: E G B D F" })}
      ${score({ staves: [{ clef: 'bass', voices: [{ notes: q(M.LINES.bass.join(' ')) }] }], under: M.LINES.bass.map(sh), play: true, label: "Lima garisan staf bes: G B D F A" })}
      <p>Not di luar staf terletak pada <b>garisan tambahan</b> yang pendek. C tengah, C4, menggunakan satu garisan tambahan di bawah staf treble atau satu di atas staf bes: ia nada yang sama, kekunci yang sama. Dua staf yang dirangkai bersama ialah <b>staf besar</b> bagi muzik piano.</p>
      <p>Rajah ini membawa satu not naik pada staf treble dan turun pada staf bes. Labelnya memberikan namanya dalam notasi nada saintifik: huruf, sebarang tanda kromatik, dan nombor oktaf, yang naik pada setiap C (B3 betul-betul di bawah C4).</p>`,
    cam: { target: [ST.clefs + 2.6, 0.6, 0], az: -4, el: 10, dist: 60 }, lit: 'walker', look: {}, scene: 'clefs',
    fig: "Satu nada, dua kunci",
  },
  {
    kicker: '1.1', title: "Tanda kromatik dan kunci C", sub: "kres, mol, natural, enharmonik; kunci alto dan tenor",
    body: `
      <p class="lede">Tanda kromatik menaikkan atau menurunkan nada sesuatu huruf: <b>kres</b> (♯) menaikkannya separuh nada, <b>mol</b> (♭) menurunkannya separuh nada, dan <b>natural</b> (♮) membatalkan kedua-duanya.</p>
      <p>Tanda kromatik ditulis di <b>sebelah kiri</b> kepala not, pada garisan atau ruang yang sama, walaupun kita menyebutnya selepas huruf (F♯, B♭). Ia kekal berkuat kuasa untuk garisan atau ruang itu sehingga garis bar.</p>
      ${score({ clef: 'treble', time: '4/4', notes: "F4q F#4q F#4q Fn4q | Bb4q B4q Bb4h", play: true, label: "F, F kres, F kres, F natural; B mol, B natural, B mol" })}
      <p><b>Setara enharmonik</b> ialah satu nada yang dieja dua cara: C♯ dan D♭, F♯ dan G♭, E♯ dan F. Ejaan yang betul bergantung pada konteks (kunci, skala, kord).</p>
      <p><b>Kunci C</b> berpusat pada C tengah. <b>Kunci alto</b> meletakkan C4 pada garisan tengah (muzik viola); <b>kunci tenor</b> meletakkannya pada garisan keempat (bahagian cello tinggi, bassoon dan trombon). Dalam rajah, not penuh biru pada staf alto ialah C tengah, nada yang sama dengan C garisan tambahan antara staf treble dan bes.</p>
      ${score({ clef: 'alto', notes: q(M.LINES.alto.join(' ')), under: M.LINES.alto.map(sh), play: true, timbre: 'strings', label: "Lima garisan staf alto: F A C E G" })}
      <p>Dalam peperiksaan, not dinamakan mengikut huruf (dan tanda kromatik) dan diletakkan dalam oktaf yang betul: menulis melodi satu oktaf terlalu tinggi ialah nada yang berbeza.</p>`,
    cam: { target: [ST.clefs + 10.5, 3.2, 0], az: 4, el: 8, dist: 24 }, lit: 'alto', look: {}, scene: 'clefs',
    fig: "C tengah, dalam tiga kunci",
  },
  {
    kicker: '1.2', title: "Nilai ritma", sub: "not dan rehat, titik dan ikatan",
    body: `
      <p class="lede">Bentuk sesuatu not menentukan tempohnya. Setiap nilai separuh daripada yang sebelumnya: satu not penuh sama lama dengan dua not separuh, empat not suku, lapan not per lapan atau enam belas not per enam belas.</p>
      ${tbl(['note', "relatif kepada not penuh", "denyut dalam 4/4"], M.VALUES.map(v => [v.name, v.n === 1 ? '1' : `1/${v.n}`, `${v.beats}`]))}
      <p>Not penuh ialah kepala kosong; not separuh menambah batang; not suku mengisi kepala; not per lapan menambah satu bendera, not per enam belas dua. Bendera pada not berjiran bercantum sebagai <b>palang</b>. Setiap nilai mempunyai <b>rehat</b> yang sepadan, iaitu kesenyapan dengan tempoh yang sama.</p>
      ${score({ clef: 'treble', time: '4/4', notes: "C5w | C5h C5h | C5q C5q C5q C5q | C5e C5e C5e C5e C5e C5e C5e C5e", play: true, bpm: 72, label: "Satu bar setiap not penuh, separuh, suku dan per lapan" })}
      <p>Dua cara untuk memanjangkan not:</p>
      <ul>
        <li><b>Titik</b> menambah separuh nilai not itu sendiri: not separuh bertitik ialah 2 + 1 = ${M.dotted('h')} denyut; not suku bertitik ialah ${M.dotted('q')}. <b>Titik berganda</b> menambah separuh kemudian suku: not separuh bertitik berganda ialah ${M.doubleDotted('h')} denyut.</li>
        <li><b>Ikatan</b> menyambung dua not yang sama nada menjadi satu bunyi yang sepanjang kedua-duanya, dan boleh melintasi garis bar, yang tidak dapat dilakukan oleh titik.</li>
      </ul>
      ${score({ clef: 'treble', time: '3/4', notes: "G4h. | G4q. A4e B4q | C5h_ C5e B4e | A4h. ", play: true, bpm: 88, label: "Not separuh bertitik, not suku bertitik dan per lapan, dan satu ikatan" })}`,
    cam: { target: [ST.values - 1.0, 2.6, 0], az: -2, el: 6, dist: 50 }, lit: 'quarter', look: {}, scene: 'values',
    fig: "Satu not penuh, dibahagi",
  },
  {
    kicker: '1.3', title: "Separuh nada dan nada penuh", sub: "jarak terkecil dalam muzik Barat",
    body: `
      <p class="lede"><b>Separuh nada</b> (semiton) ialah jarak terkecil antara dua nada: dari mana-mana kekunci pada papan kekunci ke kekunci seterusnya, hitam atau putih. <b>Nada penuh</b> (whole tone) ialah dua separuh nada.</p>
      <p>Kebanyakan kekunci putih yang berjiran mempunyai kekunci hitam di antaranya, jadi jaraknya satu nada penuh: C–D, F–G. Dua pasangan tidak begitu: <b>E–F</b> dan <b>B–C</b> ialah separuh nada, tanpa kekunci hitam di antaranya. Setiap kekunci hitam berjarak separuh nada daripada kekunci putih di kedua-dua sisinya.</p>
      ${score({ clef: 'treble', notes: "E4h F4h | B4h C5h | C4h D4h | F#4h G#4h", play: true, under: ['half', '', 'half', '', 'whole', '', 'whole', ''], label: "Separuh nada E–F dan B–C; nada penuh C–D dan F kres–G kres" })}
      <p>Rajah ini menunjukkan setiap langkah secara bergilir: lengkung merah untuk separuh nada, biru untuk nada penuh. Perhatikan bahawa E ke F♯ ialah nada penuh walaupun menggunakan kekunci hitam, kerana terdapat dua separuh nada (E–F, F–F♯) di dalamnya.</p>
      <p>Separuh nada boleh ditulis dengan dua huruf (E–F, dipanggil <b>diatonik</b>) atau dengan satu huruf dan tanda kromatik (F–F♯, <b>kromatik</b>). Kedua-duanya kedengaran sama.</p>`,
    cam: { target: [ST.steps + 0.5, 1.8, 0], az: -4, el: 26, dist: 30 }, lit: 'step', look: {}, scene: 'steps',
    fig: "Separuh nada, nada penuh",
  },
  {
    kicker: '1.4', title: "Skala major", sub: "penuh, penuh, separuh, penuh, penuh, penuh, separuh",
    body: `
      <p class="lede">Skala major ialah lapan not dari tonik hingga oktafnya, setiap huruf digunakan sekali, dengan nada penuh di mana-mana kecuali antara not ke-3 dan ke-4 serta not ke-7 dan ke-8.</p>
      ${tex(M.PATTERN.join('\\;'))}
      <p>Pada C, corak ini jatuh pada kekunci putih sahaja. Jika bermula pada not lain, ia memerlukan kres atau mol untuk mengekalkan kedudukan separuh nada. Rajah ini membina D major: D–E nada penuh, E–F♯ nada penuh (jadi F mesti dinaikkan), F♯–G separuh nada, kemudian G–A, A–B, B–C♯ nada penuh (jadi C mesti dinaikkan), dan C♯–D separuh nada.</p>
      ${score({ clef: 'treble', notes: q(M.SCALE.join(' ')), under: M.PATTERN.map(w => w === 'H' ? 'half' : 'whole').concat(['']).map((w, i) => i ? M.PATTERN[i - 1] === 'H' ? 'H' : 'W' : ''), play: true, bpm: 120, label: "Skala D major dengan nada penuh dan separuh nadanya" })}
      <p>Untuk mengeja skala major pada mana-mana tonik: tulis tujuh huruf mengikut urutan, kemudian tambah kres atau mol sehingga setiap langkah sepadan dengan corak. Setiap huruf muncul sekali, jadi anda tidak akan mencampurkan G♭ dan G dalam satu skala.</p>`,
    cam: { target: [ST.scale + 2.2, 2.0, -0.6], az: -4, el: 22, dist: 46 }, lit: 'pattern', look: {}, scene: 'scale',
    fig: "D major, langkah demi langkah",
  },
  {
    kicker: '1.4', title: "Darjah skala", sub: "tonik, supertonik, mediant, subdominan, dominan, submediant, nada pemimpin",
    body: `
      <p class="lede">Setiap not dalam skala mempunyai nombor dan nama bagi kedudukannya di atas <b>tonik</b>, nada pusat yang menjadi tempat muzik kembali.</p>
      ${tbl(['degree', 'name', "dalam D major"], T.DEGREES.map((d, i) => [deg(i + 1), d, sh(M.SCALE[i])]))}
      <p>Nama-nama itu menerangkan kedudukan setiap darjah. <b>Dominan</b> (${deg(5)}) ialah kelima di atas tonik, <b>subdominan</b> (${deg(4)}) kelima di bawahnya; <b>mediant</b> (${deg(3)}) berada di pertengahan dari tonik naik ke dominan dan <b>submediant</b> (${deg(6)}) di pertengahan dari tonik turun ke subdominan. <b>Nada pemimpin</b> (${deg(7)}) berada separuh nada di bawah tonik dan tertarik naik kepadanya.</p>
      ${score({ clef: 'treble', notes: `${q(M.SCALE.slice(0, 7).join(' '))} D5h`, under: ['1', '2', '3', '4', '5', '6', '7', '1'], play: true, bpm: 100, label: "D major dengan nombor darjah skala" })}
      <p>Apabila ${deg(7)} berada satu nada penuh di bawah tonik, seperti dalam minor asli (bab seterusnya), ia dipanggil <b>subtonik</b>.</p>
      <p>Dengar tarikan itu: mainkan skala dan berhenti pada ${deg(7)}. Nada pemimpin kedengaran belum selesai sehingga tonik menyusul.</p>
      ${listen(`${q(M.SCALE.slice(0, 7).join(' '))} rh`, { bpm: 100, text: "Main, berhenti pada nada pemimpin" })}`,
    cam: { target: [ST.scale + 2.2, 1.4, 0.2], az: 2, el: 26, dist: 40 }, lit: 'dscale', look: {}, scene: 'scale',
    fig: "Tujuh darjah, satu tonik",
  },
  {
    kicker: '1.5', title: "Kunci major dan tanda kunci", sub: "urutan kres dan mol; bulatan kelima",
    body: `
      <p class="lede">Muzik yang dibina atas skala major berada <b>dalam kunci itu</b>. Daripada menulis setiap kres atau mol setiap kali, skor menetapkannya sekali, pada permulaan setiap staf, sebagai <b>tanda kunci</b>.</p>
      <p>Kres sentiasa ditambah mengikut urutan <b>${T.SHARPS.join(' ')}</b>, dan mol mengikut urutan terbalik, <b>${T.FLATS.join(' ')}</b>. Kunci dengan tiga kres mempunyai tiga yang pertama: F♯, C♯, G♯.</p>
      ${score({ clef: 'treble', key: 'E', notes: q(T.scale('E4').join(' ')), play: true, bpm: 120, label: "E major: empat kres dalam tanda kunci, dan skalanya" })}
      <p>Membaca tanda kunci:</p>
      <ul>
        <li><b>Kres</b>: kunci major ialah separuh nada di atas kres terakhir. Kres terakhir G♯ → A major (${SIG('A')}).</li>
        <li><b>Mol</b>: kunci major ialah mol kedua dari akhir. Mol B♭ E♭ A♭ → E♭ major. Satu mol ialah F major.</li>
      </ul>
      <p>Not dalam kunci ialah <b>diatonik</b>; not di luarnya, yang memerlukan tanda kromatik dalam muzik, ialah <b>kromatik</b>.</p>
      <p><b>Bulatan kelima</b> menyusun kunci supaya setiap kunci ikut arah jam lebih tinggi satu kelima dan mempunyai satu kres lebih banyak (atau satu mol lebih sedikit). Kunci yang bersebelahan berkongsi semua not kecuali satu; begitulah rapatnya hubungan mereka. Di bahagian bawah, F♯ dan G♭ (enam kres, enam mol) ialah enharmonik: kunci yang sama pada piano.</p>
      ${tbl(['sharps', ...[1, 2, 3, 4, 5, 6, 7].map(String)], [["kunci major", ...[1, 2, 3, 4, 5, 6, 7].map(n => sh(T.fromCount(n)))]])}
      ${tbl(['flats', ...[1, 2, 3, 4, 5, 6, 7].map(String)], [["kunci major", ...[1, 2, 3, 4, 5, 6, 7].map(n => sh(T.fromCount(-n)))]])}`,
    cam: { target: [ST.circle, 0.3, 0], az: 0, el: 4, dist: 48 }, lit: 'circle', look: {}, scene: 'circle',
    fig: "Bulatan kelima",
  },
  {
    kicker: '1.6', title: "Pembahagian denyut mudah dan majmuk", sub: "satu denyut dalam dua, satu denyut dalam tiga",
    body: `
      <p class="lede"><b>Denyut</b> ialah nadi yang anda ketuk dengan kaki. Nadi yang lebih laju membahagikannya; yang lebih perlahan mengumpulkannya. Bersama-sama, ia ialah <b>metrum</b>: tiga kelajuan nadi serentak, pembahagian, denyut dan bar.</p>
      <ul>
        <li>Metrum <b>mudah</b>: setiap denyut dibahagi kepada <b>dua</b>. Dalam 2/4 denyutnya ialah not suku, dibahagi kepada dua not per lapan.</li>
        <li>Metrum <b>majmuk</b>: setiap denyut dibahagi kepada <b>tiga</b>. Dalam 6/8 denyutnya ialah not suku bertitik, dibahagi kepada tiga not per lapan.</li>
      </ul>
      <p>Kedua-dua baris dalam rajah mempunyai denyut yang sama (merah); hanya pembahagiannya yang berbeza (biru). Hitung dengan kuat: "satu-dan, dua-dan" berbanding "satu-dan-a, dua-dan-a".</p>
      ${score({ clef: 'treble', time: '2/4', notes: "C5e C5e G4e G4e | C5q G4q", play: true, bpm: 72, label: "Duple mudah: denyut dibahagi dua" })}
      ${score({ clef: 'treble', time: '6/8', notes: "C5e C5e C5e G4e G4e G4e | C5q. G4q.", play: true, bpm: 72, label: "Duple majmuk: denyut dibahagi tiga" })}
      <p>Dalam peperiksaan anda mendengar petikan dan menyatakan sama ada denyutnya dibahagi dua atau tiga. Dengar melangkaui ritma melodi untuk mendengar pembahagian stabil di bawahnya.</p>`,
    cam: { target: [ST.division, 0.6, 0], az: -2, el: 6, dist: 40 }, lit: 'compound', look: {}, scene: 'division',
    fig: "Dua setiap denyut, tiga setiap denyut",
  },
  {
    kicker: '1.7', title: "Metrum dan tanda masa", sub: "duple, triple, kuadruple; maksud dua nombor itu",
    body: `
      <p class="lede">Denyut dikumpulkan dalam bar, dan denyut pertama setiap bar, iaitu <b>denyut turun</b>, paling kuat. Dua denyut setiap bar ialah <b>duple</b>, tiga ialah <b>triple</b>, empat ialah <b>kuadruple</b>.</p>
      <p>Sesuatu metrum mempunyai dua nama: mudah atau majmuk (bagaimana denyut dibahagi) dan duple, triple atau kuadruple (bagaimana denyut dikumpulkan). 3/4 ialah triple mudah; 6/8 ialah duple majmuk.</p>
      <p><b>Tanda masa</b> mengekodkan kedua-duanya:</p>
      <ul>
        <li>Nombor atas <b>2, 3 atau 4</b>: metrum mudah, dan ia mengira denyut. Nombor bawah ialah not yang mendapat denyut (4 ialah suku, 8 per lapan, 2 separuh).</li>
        <li>Nombor atas <b>6, 9 atau 12</b>: metrum majmuk. Bahagikan dengan tiga untuk mendapatkan denyut (2, 3, 4). Nombor bawah ialah <i>pembahagian</i>; denyut ialah tiga daripadanya, iaitu not bertitik.</li>
      </ul>
      ${tbl(["tanda masa", 'meter', "denyut setiap bar", "denyut"], M.METERS.map(m => [m.ts, `${m.kind} ${m.type}`, `${m.beats}`, m.kind === 'compound' ? (m.d === 8 ? "suku bertitik" : m.d === 4 ? "separuh bertitik" : "per lapan bertitik") : (m.d === 4 ? 'quarter' : m.d === 8 ? 'eighth' : 'half')]))}
      <p><b>C</b> (masa lazim) bermaksud 4/4; <b>masa potong</b>, iaitu C dengan garisan menembusinya, bermaksud 2/2.</p>
      <p>Dalam rajah, ketinggian blok ialah kekuatan setiap denyut: denyut turun paling kuat, dan dalam 4/4 denyut 3 sedikit lebih kuat daripada 2 dan 4.</p>
      ${score({ clef: 'treble', time: '3/4', notes: "C5q> G4q G4q | C5q> G4q G4q", play: true, bpm: 100, label: "Tiga-empat: kuat, lemah, lemah" })}`,
    cam: { target: [ST.meter - 0.6, 0.8, 0], az: -2, el: 8, dist: 38 }, lit: 'meter', look: {}, scene: 'meter',
    fig: "Denyut kuat dan lemah",
  },
  {
    kicker: '1.8', title: "Corak ritma", sub: "mengisi satu denyut; pembaris yang menunjukkan denyut; swing",
    body: `
      <p class="lede">Satu denyut hanya boleh diisi dengan beberapa cara. Pelajari dengan melihat dan mendengar, dan membaca serta menulis ritma menjadi mengenal corak.</p>
      <p>Dalam metrum mudah, dengan denyut not suku: satu not suku; dua not per lapan; empat not per enam belas; satu per lapan dan dua per enam belas (atau dua per enam belas dan satu per lapan); dan <b>ritma bertitik</b>, per lapan bertitik dan satu per enam belas (panjang, pendek).</p>
      ${score({ clef: 'treble', time: '4/4', notes: "C5q C5e C5e C5s C5s C5s C5s C5e. C5s | C5e C5s C5s C5s C5s C5e C5s C5e. C5q", play: true, bpm: 72, label: "Corak denyut metrum mudah" })}
      <p>Dalam metrum majmuk, dengan denyut not suku bertitik: satu suku bertitik; suku dan per lapan; per lapan dan suku; tiga per lapan; dan per lapan bertitik, per enam belas dan per lapan.</p>
      ${score({ clef: 'treble', time: '6/8', notes: "C5q. C5q C5e | C5e C5q C5e C5e C5e | C5e. C5s C5e C5q.", play: true, bpm: 66, label: "Corak denyut metrum majmuk" })}
      <p>Apabila anda menulis ritma, cantumkan dengan palang dan kumpulkan supaya setiap denyut dapat dilihat: palang dalam satu denyut, bukan melintasinya, dan jangan sekali-kali melintasi tengah bar 4/4 (denyut 2 dan 3).</p>
      <p><b>Swing</b> ialah gaya persembahan yang menyimpang daripada notasi: dua not per lapan yang ditulis sama rata dimainkan panjang-pendek, yang kedua lewat. Dalam baris bawah rajah, pasangan yang ditulis ialah sama rata manakala pasangan berayun lebih hampir kepada dua pertiga dan satu pertiga denyut.</p>
      ${listen('C5e C5e C5e C5e C5e C5e C5e C5e', { bpm: 120, text: "Per lapan sama rata" })} ${listen('C5q3 C5e3 C5q3 C5e3 C5q3 C5e3 C5q3 C5e3', { bpm: 120, text: "Per lapan berayun" })}`,
    cam: { target: [ST.patterns, 0.6, 0], az: -2, el: 6, dist: 40 }, lit: 'beats8', look: {}, scene: 'patterns',
    fig: "Cara mengisi satu denyut",
  },
  {
    kicker: '1.9', title: "Tempo", sub: "istilah Itali, tanda metronom, perubahan kelajuan",
    body: `
      <p class="lede">Tempo ialah kelajuan denyut. Ia ditandakan dengan perkataan, nombor metronom, atau kedua-duanya, biasanya pada permulaan karya atau bahagian.</p>
      ${tbl(['speed', 'terms'], M.TEMPOS.map(t => [t.group, t.terms.map(x => `<i>${x}</i>`).join(', ')]))}
      <p><b>Tanda metronom</b> menamakan not denyut dan bilangan denyut seminit: “not suku = 88” bermaksud 88 denyut seminit. Rajah ini mendetikkan tiga tanda dalam ${M.RUN.tempo} saat yang sama: ${M.TEMPO_SHOW.map(t => `${M.tempoBeats(t.bpm)} denyut pada ${t.bpm}`).join(', ')}.</p>
      <p>Perubahan tempo:</p>
      <ul>${M.CHANGES.map(([it, en]) => `<li><i>${it}</i>: ${en}</li>`).join('')}</ul>
      ${score({ clef: 'treble', time: '4/4', notes: "C5q D5q E5q F5q | G5h G5h", play: true, bpm: 52, label: "Sebuah melodi pada tempo perlahan" })}
      ${listen('C5q D5q E5q F5q G5h G5h', { bpm: 152, text: "Yang sama pada allegro" })}`,
    cam: { target: [ST.tempo - 1.2, 0.4, 0], az: -2, el: 6, dist: 40 }, lit: 'andante', look: {}, scene: 'tempo',
    fig: "Tiga tempo, dua belas saat",
  },
  {
    kicker: '1.10', title: "Dinamik dan artikulasi", sub: "seberapa kuat; bagaimana setiap not bermula dan berakhir",
    body: `
      <p class="lede"><b>Dinamik</b> menyatakan seberapa kuat atau lembut, sentiasa relatif kepada muzik di sekelilingnya.</p>
      ${tbl(['mark', "Itali", 'meaning'], M.DYNAMICS.map(([m, it, en]) => [`<b><i>${m}</i></b>`, `<i>${it}</i>`, en]))}
      <ul>
        <li>Perubahan beransur-ansur: <i>crescendo</i> (lebih kuat) dan <i>decrescendo</i> atau <i>diminuendo</i> (lebih lembut), ditulis sebagai perkataan, singkatan (<i>cresc.</i>, <i>dim.</i>) atau tanda hairpin (&lt; &gt;).</li>
        <li>Perubahan mendadak: <i>subito</i> ("tiba-tiba"), seperti dalam <i>subito p</i>. <b>Dinamik berteras</b> melompat antara petikan kuat dan lembut tanpa perubahan beransur-ansur, seperti dalam banyak muzik Baroque.</li>
        <li><b>Aksen dinamik</b> pada satu not: <i>sf</i> atau <i>sfz</i> (<i>sforzando</i>).</li>
      </ul>
      ${score({ clef: 'treble', time: '4/4', notes: "{pp} C5q D5q E5q F5q | {f} G5q A5q G5q F5q | {p} E5w", play: true, bpm: 96, label: "Frasa bertanda pianissimo, kemudian forte, kemudian piano" })}
      <p><b>Artikulasi</b> ialah bagaimana sesuatu not bermula (serangannya) dan berakhir, dan sejauh mana not berjiran bersambung: <b>slur</b> atau <b>legato</b> menyambungnya dengan lancar; titik <b>staccato</b> menjadikannya pendek dan terpisah; garisan <b>tenuto</b> menahan setiap satu pada nilai penuhnya; <b>aksen</b> (&gt;) dan <b>marcato</b> (^) yang lebih kuat memulakannya dengan lebih keras. <b>Tremolo</b> ialah ulangan pantas satu nada.</p>
      ${score({ clef: 'treble', time: '4/4', notes: "C5q' D5q' E5q' F5q' | G5q> F5q> E5q- D5q- | C5w", play: true, bpm: 100, label: "Not suku staccato, beraksen dan tenuto" })}
      <p>Dalam rajah, lebar setiap blok ialah berapa lama not berbunyi dan ketinggiannya ialah seberapa keras ia bermula.</p>`,
    cam: { target: [ST.dynamics, 1.0, 0], az: -2, el: 6, dist: 46 }, lit: 'dyn', look: {}, scene: 'dynamics',
    fig: "Kuat, lembut, dan bagaimana not bermula",
  },
];

const f1 = x => x.toFixed(1);
export const PLATES = {
  keyboard: { text: "Setiap kekunci ialah satu nada. Kekunci putih ialah tujuh nama huruf; setiap kekunci hitam terletak antara dua kekunci putih yang berjarak satu nada penuh dan dinamakan mengikut kedua-duanya (C♯ atau D♭). Corak dua kekunci hitam dan tiga kekunci hitam berulang setiap oktaf.", facts: () => [["kekunci setiap oktaf", "12 (7 putih, 5 hitam)"], ['shown', "C3 to C6"]] },
  staff: { text: "Lima garisan dan empat ruang. Setiap garisan dan ruang ialah satu langkah skala; kunci menentukan huruf yang mana di mana.", facts: () => [['lines', '5'], ['spaces', '4'], ['clef', "treble (kunci G)"]] },
  cscale: { text: "C major hanya menggunakan kekunci putih. Separuh nadanya jatuh di tempat kekunci putih tidak mempunyai kekunci hitam di antaranya: E–F dan B–C.", facts: s => { const a = M.openAt(s); return [['now', a.k >= 0 ? T.show(M.C_SCALE[a.k]) : 'rest'], ['frequency', a.k >= 0 ? `${f1(T.freq(M.C_SCALE[a.k]))} Hz` : '–']]; } },
  treble: { text: "Kunci treble atau kunci G ialah huruf G yang digayakan dengan lengkungnya mengelilingi garisan yang dinamakannya: G4, G di atas C tengah. Digunakan untuk suara dan alat yang lebih tinggi (soprano, biola, flut, tangan kanan piano).", facts: () => [['names', "G4 (garisan kedua)"], ['lines', M.LINES.treble.map(sh).join(' ')]] },
  bass: { text: "Kunci bes atau kunci F ialah huruf F yang digayakan dengan dua titiknya mengapit F3, F di bawah C tengah. Digunakan untuk suara dan alat yang lebih rendah (bes, cello, tuba, tangan kiri piano).", facts: () => [['names', "F3 (garisan keempat)"], ['lines', M.LINES.bass.map(sh).join(' ')]] },
  alto: { text: "Kunci C menandakan C tengah di tempat dua lengkungnya bertemu. Sebagai kunci alto ia terletak pada garisan tengah, kunci viola; apabila dialihkan ke garisan keempat ia menjadi kunci tenor.", facts: () => [["alto: garisan tengah", 'C4'], ["tenor: garisan keempat", 'C4'], ["garisan alto", M.LINES.alto.map(sh).join(' ')]] },
  walker: { text: "Satu nada, dibaca tiga cara: kedudukannya pada staf, namanya dalam notasi nada saintifik (huruf, tanda kromatik, oktaf), dan frekuensinya. Nombor oktaf naik pada setiap C.", facts: s => { const a = M.walkAt(s); return [['note', T.show(a.n)], ['frequency', `${f1(M.hz(a.n))} Hz`], ['staff', T.parse(a.n).dia >= T.parse('C4').dia && a.k < 5 ? 'treble' : 'bass']]; } },
  kb11: { text: "Nada yang sama sebagai kekunci. C tengah terletak di tengah papan kekunci piano; ia ialah C4.", facts: () => [["C tengah", `C4, ${f1(T.freq('C4'))} Hz`], ['A4', `${M.A4_HZ} Hz`]] },
  ...Object.fromEntries(M.VALUES.map(v => [v.d === 'w' ? 'whole' : v.d === 'h' ? 'half' : v.d === 'q' ? 'quarter' : v.d === 'e' ? 'eighth' : 'sixteenth',
    { text: `${v.name} bertahan ${v.n === 1 ? "empat denyut not suku" : `1/${v.n} not penuh`}. Rehatnya ialah kesenyapan dengan tempoh yang sama.`, facts: () => [["dalam satu not penuh", `${v.n}`], ["denyut (denyut not suku)", `${v.beats}`], ['dotted', `${v.beats * 1.5} beats`]] }])),
  kb13: { text: "Dua belas separuh nada membentuk satu oktaf. Antara E dan F, dan antara B dan C, tiada kekunci hitam: kekunci putih itu berjarak separuh nada.", facts: () => [["semiton setiap oktaf", '12'], ["separuh nada kekunci putih", "E–F, B–C"]] },
  step: { text: "Separuh nada: satu kekunci ke kekunci seterusnya. Nada penuh: dua separuh nada, melangkau satu kekunci.", facts: s => { const p = M.STEPS[M.stepAt(s).k]; return [['from', T.show(p.a)], ['to', T.show(p.b)], ["semiton", `${M.semis(p.a, p.b)}`], ['so', `langkah ${p.kind}`]]; } },
  kb14: { text: "D major memerlukan dua kekunci hitam, F♯ dan C♯, untuk mengekalkan separuh nadanya antara darjah 3–4 dan 7–8.", facts: () => [['sharps', "F♯, C♯"]] },
  dscale: { text: "D major: setiap huruf sekali, dari D ke D, dengan corak langkah major. Dua kresnya ialah tanda kuncinya.", facts: s => { const a = M.scaleAt(s); return [['note', T.show(M.SCALE[a.k])], ['degree', `${a.k % 7 + 1} (${T.DEGREES[a.k % 7]})`]]; } },
  pattern: { text: "Langkah skala major: W W H W W W H. Separuh nada antara 3 dan 4, dan antara 7 dan 8.", facts: () => [['pattern', M.PATTERN.join(' ')], ["semiton", `${M.PATTERN.filter(x => x === 'H').length}`], ["tona penuh", `${M.PATTERN.filter(x => x === 'W').length}`]] },
  circle: { text: "Ikut arah jam, setiap kunci ialah kelima sempurna di atas yang sebelumnya dan bertambah satu kres; lawan arah jam, kelima di bawah, bertambah satu mol. Kunci berjiran berbeza satu tanda kromatik.", facts: s => { const k = M.CIRCLE[M.circleAt(s).k]; return [['key', T.keyName(k)], ['signature', SIG(k)], ["satu kelima ke atas", T.keyName(M.CIRCLE[(M.CIRCLE.indexOf(k) + 1) % 12])]]; } },
  sig: { text: "Tanda kunci menyenaraikan kresnya mengikut urutan F C G D A E B, atau molnya mengikut urutan B E A D G C F, pada garisan dan ruang tempat ia jatuh dalam kunci itu.", facts: s => { const k = M.CIRCLE[M.circleAt(s).k]; return [['key', T.keyName(k)], ['accidentals', T.signature(k).map(a => sh(a + '4')).join(' ') || 'none']]; } },
  simple: { text: "Metrum mudah: denyut dibahagi kepada dua bahagian sama rata. 2/4, 3/4, 4/4.", facts: () => [['example', '2/4'], ['beat', 'quarter'], ['division', "dua per lapan"]] },
  compound: { text: "Metrum majmuk: denyut dibahagi kepada tiga. Denyut ialah not bertitik. 6/8, 9/8, 12/8.", facts: () => [['example', '6/8'], ['beat', "suku bertitik"], ['division', "tiga per lapan"]] },
  meter: { text: "Metrum: pembahagian, denyut dan bar berdenyut bersama. Denyut turun paling kuat.", facts: s => { const m = M.meterAt(s).m; return [["tanda masa", m.ts], ['meter', `${m.kind} ${m.type}`], ['beats', `${m.beats}`]]; } },
  beats8: { text: "Empat isian biasa bagi denyut not suku. Setiap satu berjumlah satu denyut.", facts: () => M.PATTERNS.simple.slice(0, 4).map(p => [p.map(v => (v.endsWith('.') ? 'dotted ' : '') + M.VALUES.find(x => x.d === v[0]).name).join(' + '), `${M.patternLen(p)} beat`]) },
  swing: { text: "Swing: not per lapan ditulis sama rata, dimainkan panjang-pendek. Nisbah tepatnya bergantung pada gaya dan tempo.", facts: () => [['written', "½ + ½ of the beat"], ["berayun (kira-kira)", "⅔ + ⅓ denyut"]] },
  ...Object.fromEntries(M.TEMPO_SHOW.map(t => [t.it, { text: `${t.it[0].toUpperCase() + t.it.slice(1)} pada not suku = ${t.bpm}: ${t.bpm} denyut seminit, satu setiap ${(60 / t.bpm).toFixed(2)} saat.`, facts: () => [["denyutan seminit", `${t.bpm}`], [`denyut dalam ${M.RUN.tempo} s`, `${M.tempoBeats(t.bpm)}`]] }])),
  dyn: { text: "Kenyaringan dari semasa ke semasa: pianissimo, crescendo ke fortissimo, piano mendadak (subito), dan diminuendo kembali ke pianissimo. Ketinggian adalah relatif, bukan desibel.", facts: s => [['now', M.dynWord(M.U(s, 'dynamics'))]] },
  artic: { text: "Artikulasi membentuk setiap not: legato menyambung, tenuto menahan sepanjang nilai penuh, staccato memendekkan, aksen dan marcato menyerang lebih keras.", facts: () => M.ARTIC.map(a => [a.name, a.len >= 0.95 ? "panjang penuh" : a.len < 0.5 ? 'short' : "sedikit terpisah"]) },
};
