// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Chords and spellings come from model.js (and ../theory.js); every score is drawn by ../score.js and plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';
import { tex } from '../engine/tex.js';

const { T, rn, spell } = M;
const deg = n => tex.inline(`\\hat{${n}}`);                          // scale degree: 1̂
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sh = n => T.show(n, false);
const kn = k => T.keyName(k);
// a four-voice score: soprano and alto on the treble staff, tenor and bass on the bass staff, numerals under
const satb = (chords, nums, { key, d = 'h', label, bpm = 66, marks = [] } = {}) => score({
  key, play: true, bpm, label, under: nums,
  staves: [{ clef: 'treble', voices: [0, 1].map(v => ({ notes: chords.map((c, i) => c[v] + d + (marks[i]?.[v] ?? '')).join(' '), stem: v ? 'down' : 'up' })) },
    { clef: 'bass', voices: [2, 3].map(v => ({ notes: chords.map((c, i) => c[v] + d + (marks[i]?.[v] ?? '')).join(' '), stem: v === 2 ? 'up' : 'down' })) }],
});
// chords in one staff, one per half note: pairs of applied chord and target
const pairs = (k, nums, { clef = 'treble', label, oct = 4 } = {}) => score({
  clef, key: k, play: true, bpm: 72, label, under: nums,
  notes: nums.map(n => M.tok(T.roman(k, n).notes.map(x => T.note({ ...T.parse(x), oct: T.parse(x).oct - T.parse(T.roman(k, n).notes[0]).oct + oct })), 'h')).join(' '),
});

const { G_PHRASE } = M;
const G_PLAIN = G_PHRASE.satb.map(c => c.map(n => (n === 'C#5' ? 'C5' : n)));
const LAD = M.LADDER;

export const PAGES = [
  {
    kicker: "Bab 7", title: "Fungsi sekunder", sub: "dominan terapan dan akor nada penuntun, serta cara menuliskannya",
    body: `
      <p class="lede">Akor selain tonika bisa dibuat terdengar, sesaat, seperti tonika. Caranya dengan menaruh dominannya sendiri di depannya, yang dipinjam dari kunci akor itu.</p>
      <p>Gambar memainkan sebuah frasa dalam C mayor. Akor ketiganya, D–F♯–A–C, tidak berada dalam kunci: F♯ bersifat kromatis. Ia adalah akor dominan septim dari G, sehingga ia menarik ke G seperti V7 menarik ke I, dan sesaat itu G terdengar seperti rumah. Lalu frasa kembali ke C.</p>
      ${satb(M.OPEN.satb, M.OPEN.nums, { label: "C mayor: I, IV, V enam-lima dari V, V, I dalam empat suara, bass naik F, F kres, G" })}
      <p>Inilah <b>tonikalisasi</b>, dan akor yang melakukannya memiliki <b>fungsi sekunder</b>: <b>dominan sekunder</b> (dominan terapan, V/x atau V7/x) atau <b>akor nada penuntun sekunder</b> (vii°/x, vii°7/x atau viiø7/x). Angka Romawi setelah garis miring menamai akor yang ditonikalisasi: V<sup>6</sup><sub>5</sub>/V dibaca “lima-enam-lima dari lima”.</p>
      <p>Bab ini membahas cara mengeja akor sekunder dalam kunci apa pun, mendengar dan menemukannya dalam musik, membedakan tonikalisasi dari perubahan kunci, dan menuliskannya dalam empat suara.</p>`,
    cam: { target: [ST.open + 0.2, -0.9, 0.6], az: -3, el: 10, dist: 50 }, lit: 'applied', look: { lt: 0 }, scene: 'open',
    fig: "Dominan terapan dan targetnya",
  },
  {
    kicker: '7.1', title: "Tonikalisasi", sub: "tonika sementara, dibuat dengan derajat tangga nada yang diubah",
    body: `
      <p class="lede">Kunci yang memulai dan mengakhiri sebuah karya adalah kunci <b>tonika</b> (utama)-nya. Akor lain bisa dibuat terdengar seolah tonika sementara: proses itu adalah <b>tonikalisasi</b>.</p>
      <p>Agar G terdengar seperti tonika saat berada dalam C mayor, musik memerlukan nada penuntun G, F♯, sebagai ganti F. Derajat tangga nada yang diubah itu (${deg(4)} dinaikkan menjadi ♯${deg(4)}) ditunjukkan dengan tanda kromatik dalam partitur, dan itulah yang pertama kali kamu lihat dan dengar. Pada gambar, F meluncur ke F♯ dan G naik sebagai tonika sementara.</p>
      <p>Tonikalisasi bersifat <b>lokal dan singkat</b>: berlangsung satu atau dua akor, tidak ada kadens yang jelas dalam kunci baru, dan kunci utama tidak berubah. Musik masih dalam C mayor, dan analisisnya tetap dalam C, dengan angka bergaris miring menandai akor pinjaman.</p>
      <p>Bandingkan dua frasa dalam ${kn('G')}. Yang pertama diatonis: I, IV, ii, V. Pada yang kedua, satu not berubah, C menjadi C♯, dan ii menjadi V/V: kadens setengah pada V kini terdengar seperti tibanya sebentar di sebuah tonika.</p>
      ${listen(M.prog(G_PLAIN), { bpm: 66, text: "Diatonis: I IV ii V" })}
      ${satb(G_PHRASE.satb, G_PHRASE.nums, { key: 'G', label: "G mayor: I, IV, V dari V, V dalam empat suara, sopran naik B, C, C kres, D" })}`,
    cam: { target: [ST.tonic + 0.2, 0.9, 0], az: -4, el: 22, dist: 26 }, lit: 'tmp', look: { lt: 0 }, scene: 'tonic',
    fig: "F menjadi F♯; G menjadi tonika",
  },
  {
    kicker: '7.1', title: "Dominan sekunder", sub: "V/x dan V7/x: dominan dari triad mayor atau minor",
    body: `
      <p class="lede">Cara paling umum untuk menonikalisasi sebuah akor adalah mendahuluinya dengan dominannya sendiri: sebuah <b>dominan</b> <b>sekunder</b> (atau <b>terapan</b>). V/V (“lima dari lima”) adalah dominan dari dominan.</p>
      <p>Dalam C mayor, V adalah G–B–D. Dominannya sendiri adalah D–F♯–A (V/V), atau dengan septim D–F♯–A–C (V7/V). Ia diselesaikan ke V persis seperti V diselesaikan ke I, memanfaatkan kekuatan progresi dominan-ke-tonika untuk menegaskan tonika baru yang sementara.</p>
      <p>V adalah akor yang paling sering ditonikalisasi, tetapi <b>triad mayor atau minor apa pun</b> bisa: V/ii diselesaikan ke ii, V/IV ke IV, V/vi ke vi. Triad diminished tidak bisa menjadi tonika, bahkan sesaat, sehingga vii° dalam mayor (dan ii° dalam minor) tidak pernah ditonikalisasi. Gambar menelusuri kelima targetnya dalam C mayor, dengan V7 masing-masing di atasnya.</p>
      ${tbl(['target', 'V/x', 'V7/x'], LAD.map(l => [`${rn(l.t)} (${spell(M.KEY, l.t)})`, `${rn('V/' + l.t)}: ${spell(M.KEY, 'V/' + l.t)}`, `${rn('V7/' + l.t)}: ${spell(M.KEY, 'V7/' + l.t)}`]))}
      ${pairs(M.KEY, LAD.flatMap(l => [`V7/${l.t}`, l.t]), { label: "C mayor: setiap dominan septim terapan diikuti targetnya, ii, iii, IV, V, vi" })}
      <p>V/IV dalam mayor adalah triad tonika itu sendiri; hanya septimnya (B♭ dalam C) yang membuatnya terdengar terapan. Dominan sekunder hampir selalu memerlukan tanda kromatik, dan muncul sebagai triad atau akor dominan septim, dalam inversi apa pun yang sesuai konteks: V<sup>6</sup>/V, V<sup>6</sup><sub>5</sub>/V, V<sup>4</sup><sub>2</sub>/IV.</p>`,
    cam: { target: [ST.ladder, -0.2, 0], az: 0, el: 6, dist: 66 }, lit: 'diatonic', look: { lt: 0 }, scene: 'ladder',
    fig: "Setiap target dan dominannya",
  },
  {
    kicker: '7.1', title: "Mengeja dominan sekunder", sub: "naik kuint, triad mayor, septim minor",
    body: `
      <p class="lede">Untuk mengeja V7/x: cari akar akor target x, naik kuint murni, dan bangun akor dominan septim di sana (triad mayor dan septim minor). Biarkan tanda kromatik jatuh di tempat yang semestinya.</p>
      <ol>
        <li>Cari targetnya: dalam ${kn("Eb")}, V adalah ${spell("Eb", 'V')}.</li>
        <li>Naik kuint murni dari akarnya: ${sh(T.roman("Eb", 'V').notes[0])} → ${sh(T.roman("Eb", 'V7/V').notes[0])}.</li>
        <li>Bangun triad mayor dan septim minor: ${spell("Eb", 'V7/V')}.</li>
      </ol>
      <p>Dua jenis perubahan muncul:</p>
      <ul>
        <li>Terts akor itu adalah <b>nada penuntun sementara</b>, setengah laras di bawah akar target. Biasanya ia nada yang dinaikkan: kres, atau <b>pugar</b> dalam kunci bermol (A♮ dalam V7/V dari E♭ mayor, B♮ dalam V7/vi).</li>
        <li>Septim kadang memerlukan nada yang diturunkan: V7/IV dalam C adalah ${spell('C', 'V7/IV')}, dengan B♭ (mol, atau pugar dalam kunci berkres).</li>
      </ul>
      ${pairs("Eb", ['V7/V', 'V', 'V7/vi', 'vi', 'V7/ii', 'ii'], { label: "E♭ mayor: V7 dari V ke V, V7 dari vi ke vi, V7 dari ii ke ii, dengan pugar dan mol" })}
      <p>Dalam minor, targetnya adalah triad mayor dan minor III, iv, V, VI, dan VII (ii° bersifat diminished). Dalam ${kn('g')}: ${['V7/III', 'V7/iv', 'V7/VI'].map(n => `${rn(n)} = ${spell('g', n)}`).join('; ')}.</p>
      <p>Inversi mengikuti bass: dengan nada penuntun sementara di bass menjadi V<sup>6</sup>/x atau V<sup>6</sup><sub>5</sub>/x; dengan septim di bass, V<sup>4</sup><sub>2</sub>/x.</p>`,
    cam: { target: [ST.ladder + 2, 0.4, 0], az: -2, el: 6, dist: 52 }, lit: 'vx', look: { lt: 0 }, scene: 'ladder',
    fig: "V7/x, dieja di atas setiap target",
  },
  {
    kicker: '7.1', title: "Tonikalisasi atau modulasi?", sub: "mendengar dan menemukan dominan sekunder",
    body: `
      <p class="lede">Tonikalisasi bersifat sekilas: satu atau dua akor, dan tidak ada kadens yang jelas dalam kunci baru. Ketika kunci baru ditegaskan oleh kadens dan musik bertahan di sana, kuncinya telah berubah: itulah <b>modulasi</b>.</p>
      <p>Kedua baris pada gambar dimulai dengan cara yang sama. Pada yang pertama, G ditonikalisasi selama dua akor dan frasa ditutup dengan kadens dalam C: kuncinya tidak pernah berubah. Pada yang kedua, musik menetap di G dan menegaskannya dengan kadens autentik sempurna dalam G.</p>
      ${listen(M.prog(M.MODUL.tonic.nums.map((n, i) => M.voiced(M.MODUL.tonic.keys[i], n)), 'q'), { bpm: 84, text: "Tonikalisasi: kembali ke C" })}
      ${listen(M.prog(M.MODUL.modul.nums.map((n, i) => M.voiced(M.MODUL.modul.keys[i], n)), 'q'), { bpm: 84, text: "Modulasi: kadens dalam G" })}
      <p>Menemukan dominan sekunder:</p>
      <ul>
        <li><b>Dalam partitur</b>, carilah tanda kromatik yang tidak ada dalam tanda mula (dan bukan ${deg(6)} dan ${deg(7)} yang dinaikkan pada minor). Kres atau pugar yang naik setengah laras biasanya adalah nada penuntun sementara; temukan akor yang dituju.</li>
        <li><b>Dengan telinga</b>, dengarkan nada kromatik yang menarik ke atas setengah laras, sering di bass (♯${deg(4)} → ${deg(5)} di bawah V<sup>6</sup>/V → V), dan akor mayor di tempat yang seharusnya minor (ii menjadi V/V, iii menjadi V/vi).</li>
        <li>Lalu namai targetnya: akor tempat akor terapan itu diselesaikan. Akor sekunder adalah V atau V7 darinya.</li>
      </ul>`,
    cam: { target: [ST.modul, -0.3, 0], az: 0, el: 6, dist: 62 }, lit: 'tonicrow', look: { lt: 0 }, scene: 'modul',
    fig: "Dua akor dalam G, atau sisa karya",
  },
  {
    kicker: '7.2', title: "Menulis suara dominan sekunder", sub: "nada penuntun sementara naik; septim turun",
    body: `
      <p class="lede">Dominan sekunder ditulis suaranya seperti dominan mana pun: setiap aturan penggandaan dan penyambungan suara untuk V dan V7 berlaku, diukur dari akor yang ditonikalisasinya.</p>
      <ul>
        <li><b>Nada penuntun sementara</b> (terts dari V/x) diselesaikan <b>naik setengah laras</b> ke akar target, dan <b>tidak pernah digandakan</b>.</li>
        <li><b>Septim akor</b> dari V7/x diselesaikan <b>turun selangkah</b>.</li>
        <li>Seperti V7 → I, V7/x yang lengkap diselesaikan ke target yang tidak lengkap (akar tiga kali, kuint dihilangkan), dan V7/x yang tidak lengkap (kuint dihilangkan, akar digandakan) ke target yang lengkap.</li>
        <li>Hindari kuint dan oktaf paralel, seperti biasa. Pertahankan nada kromatik pada suara yang memiliki bentuk naturalnya (F pada satu suara, F♯ pada suara yang sama berikutnya), alih-alih membiarkan F dan F♯ jatuh pada suara berbeda di akor yang bersebelahan (hubungan silang).</li>
      </ul>
      ${satb(M.SATB72.satb, M.SATB72.nums, { label: "C mayor: I, V7 dari V, V, I dalam empat suara; F kres naik ke G, C turun ke B", marks: [[], ['~', '!', '', ''], ['~', '!', '', '']] })}
      <p>Pada gambar, setiap suara adalah garis melintasi tinggi nada. F♯ pada alto (merah) naik setengah laras ke G; C pada sopran, yaitu septim (biru), turun ke B. Suara lain mengambil not terdekat.</p>`,
    cam: { target: [ST.satb, 2.4, 0], az: -4, el: 8, dist: 50 }, lit: 'lt72', look: { lt: 0 }, scene: 'satb',
    fig: "V7/V → V dalam empat suara",
  },
  {
    kicker: '7.2', title: "Menyiratkan dominan sekunder", sub: "garis bass di bawah ♯4̂ → 5̂",
    body: `
      <p class="lede">Saat kamu menulis garis bass di bawah melodi yang diberikan, kedua garis itu menyiratkan akor. Nada kromatik dalam melodi dapat menyiratkan tonikalisasi.</p>
      <p>Yang paling umum: ♯${deg(4)} naik ke ${deg(5)}. F♯ ke G dalam C mayor adalah nada penuntun G menuju tonikanya, sehingga menyiratkan V/V (atau V7/V) menuju V. Selaraskan F♯ dengan bass pada D (V/V dalam posisi akar), jangan pernah dengan F♯ juga di bass: itu akan menggandakan nada penuntun sementara.</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.BASS72.sop.map((n, i) => n + 'q' + (i === 4 ? '!' : '')).join(' ') }] }, { clef: 'bass', voices: [{ notes: M.BASS72.bass.map(n => n + 'q').join(' ') }] }],
        time: '3/4', under: M.BASS72.nums, play: true, bpm: 76, label: "C mayor, sopran E D C A F kres G di atas bass C B C F D G: I, V6, I, IV, V dari V, V" })}
      <p>Gagasan yang sama berlaku pada bass: garis bass ${deg(4)}, ♯${deg(4)}, ${deg(5)} (F, F♯, G) menaruh nada penuntun sementara di bass, V<sup>6</sup>/V atau V<sup>6</sup><sub>5</sub>/V, seperti pada frasa pembuka bab ini. Nada kromatik lain menunjuk target lain: ♯${deg(1)} → ${deg(2)} menyiratkan V/ii, ♯${deg(5)} → ${deg(6)} menyiratkan V/vi, dan ♭${deg(7)} → ${deg(6)} septim dari V7/IV.</p>
      <p>Beri label harmoni yang tersirat dengan angka Romawi dan Arab, menulis garis miring untuk akor terapan (V/V, V<sup>6</sup>/V).</p>`,
    cam: { target: [ST.bass, 2.4, 0], az: -4, el: 8, dist: 50 }, lit: 'sharp4', look: { lt: 0 }, scene: 'bass',
    fig: "♯4̂ → 5̂ di atas bass",
  },
  {
    kicker: '7.3', title: "Akor nada penuntun sekunder", sub: "vii°/x, vii°7/x, dan viiø7/x",
    body: `
      <p class="lede">Sebuah akor juga bisa ditonikalisasi oleh akor nada penuntunnya sendiri: <b>akor nada penuntun</b> <b>sekunder</b> (terapan), disebut juga akor septim diminished sekunder. Akarnya adalah nada penuntun dari akor yang ditonikalisasi.</p>
      <p>vii°7/V dalam C mayor menonikalisasi G: akarnya adalah nada penuntun G, F♯ (♯${deg(4)} dari C), dan ia menyusun tiga terts minor, ${spell(M.KEY, 'viio7/V')}. vii°7/ii menonikalisasi ii (D minor) dan dibangun di atas C♯, ♯${deg(1)}.</p>
      <ul>
        <li><b>Fully diminished</b> (vii°7/x, tiga terts minor) dapat menonikalisasi triad mayor atau minor <b>apa pun</b>.</li>
        <li><b>Half-diminished</b> (viiø7/x, terts mayor di atas) hanya terjadi secara alami dalam modus mayor, sehingga hanya boleh menonikalisasi triad <b>mayor</b>: viiø7/V (${spell(M.KEY, 'viiø7/V')}) dan viiø7/IV, tidak pernah viiø7/ii.</li>
        <li>Triadnya, vii°/x, dipakai seperti vii° diatonis: hanya dalam <b>inversi pertama</b>, vii°<sup>6</sup>/x. Akor septimnya boleh dalam inversi apa pun yang diperlukan konteks.</li>
      </ul>
      ${pairs(M.KEY, ['viio7/V', 'V', 'viiø7/V', 'V', 'viio6/ii', 'ii'], { label: "C mayor: vii fully diminished tujuh dari V ke V, vii half-diminished tujuh dari V ke V, vii diminished enam dari ii ke ii" })}
      <p>Dengan telinga, akor septim diminished terdengar tegang dan simetris: setiap terts berukuran sama. Dengarkan ketegangan itu diselesaikan ke triad mayor atau minor yang akarnya setengah laras di atas akar akor tersebut.</p>`,
    cam: { target: [ST.lt - 2.6, 1.2, 0], az: -4, el: 14, dist: 44 }, lit: 'dim7', look: { lt: 0 }, scene: 'lt',
    fig: "Tiga terts minor pada F♯",
  },
  {
    kicker: '7.3', title: "Mengeja akor nada penuntun sekunder", sub: "turun setengah laras, lalu susun terts",
    body: `
      <p class="lede">Untuk mengeja vii°7/x: cari akar target, turun sekon minor ke nada penuntunnya, lalu susun tiga terts minor. Untuk viiø7/x jadikan terts terakhir mayor.</p>
      <p>Nada penuntun selalu setengah laras di bawah akar target, ditulis dengan huruf berikutnya ke bawah: untuk E♭ nada penuntunnya adalah D (bukan C♯). Septim diminished di atasnya kemudian adalah terts minor di atas kuint, sering berupa mol: E♭ dalam vii°7/V dari C, D♭ dalam vii°7/IV.</p>
      ${tbl(['target', 'vii°7/x', "viiø7/x (hanya target mayor)"], LAD.map(l => [rn(l.t), spell(M.KEY, 'viio7/' + l.t), l.tgt.quality === 'M' ? spell(M.KEY, 'viiø7/' + l.t) : '—']))}
      <p>Dalam ${kn(M.MINOR)}, bentuk fully diminished melayani setiap target: ${M.minorTargets(M.MINOR).map(n => `${rn('viio7/' + n)} = ${spell(M.MINOR, 'viio7/' + n)}`).join('; ')}.</p>
      ${pairs(M.MINOR, ['viio7/iv', 'iv', 'viio7/V', 'V'], { label: "A minor: vii diminished tujuh dari iv ke iv, vii diminished tujuh dari V ke V", oct: 4 })}
      <p>Gambar kini membawa vii°7/x di atas setiap target. Ia berbagi tiga not dengan V7/x: vii°7/V (F♯ A C E♭) adalah V7/V (D F♯ A C) tanpa akarnya, dengan E♭ ditambahkan di atas. Keduanya menuju target yang sama melalui nada penuntun sementara yang sama.</p>`,
    cam: { target: [ST.ladder + 2, 0.4, 0], az: 2, el: 6, dist: 52 }, lit: 'viix', look: { lt: 1 }, scene: 'ladder',
    fig: "vii°7/x, dieja di atas setiap target",
  },
  {
    kicker: '7.4', title: "Menulis suara akor nada penuntun sekunder", sub: "setiap suara bergerak selangkah",
    body: `
      <p class="lede">Tulislah suara akor nada penuntun sekunder seperti vii° dan vii°7 diatonis, diukur dari targetnya: penggandaan dan resolusi yang sama berlaku.</p>
      <ul>
        <li>Akar, yaitu <b>nada penuntun sementara</b>, naik setengah laras ke akar target. Jangan menggandakannya.</li>
        <li><b>Septim</b> diselesaikan <b>turun selangkah</b> (dalam vii°7/V dari C, E♭ ke D).</li>
        <li>Kuint biasanya turun selangkah; terts boleh naik atau turun (di sini A turun ke G, sehingga nada penuntun C, yaitu B, tidak digandakan pada V).</li>
        <li>vii°<sup>6</sup>/x, triadnya, menggandakan tertsnya (bass), seperti vii°<sup>6</sup>.</li>
      </ul>
      ${satb(M.SATB74.satb, M.SATB74.nums, { label: "C mayor: IV, vii fully diminished tujuh dari V, V, I dalam empat suara; F kres naik ke G, E mol turun ke D", marks: [[], ['', '', '~', '!'], ['', '', '~', '!']] })}
      <p>Pada gambar, setiap suara vii°7/V bergerak selangkah menuju V: F♯ (bass) naik ke G, E♭ (tenor) turun ke D, C (sopran) turun ke B, A (alto) turun ke G.</p>`,
    cam: { target: [ST.ltvl, 2.4, 0], az: -4, el: 8, dist: 50 }, lit: 'lt74', look: { lt: 0 }, scene: 'ltvl',
    fig: "vii°7/V → V dalam empat suara",
  },
  {
    kicker: '7.4', title: "Kesalahan pada akor sekunder", sub: "nada kecenderungan yang tidak diselesaikan, penggandaan, paralel",
    body: `
      <p class="lede">Sebagian besar kesalahan pada akor terapan berasal dari lupa bahwa not-not yang diubah adalah nada kecenderungan.</p>
      <ul>
        <li><b>Nada penuntun sementara tidak naik</b> (di sini F♯ turun ke D), atau digandakan.</li>
        <li><b>Septim tidak turun</b>: ia melompat atau naik (di sini E♭ melompat naik ke G).</li>
        <li><b>Kuint atau oktaf paralel</b>, terutama saat V/x dan targetnya sama-sama dalam posisi akar, akarnya berjarak kuint.</li>
        <li><b>Ejaan yang salah</b>: nada penuntun ditulis secara enharmonik (G♭ untuk F♯) atau akor dibangun di atas not yang salah.</li>
      </ul>
      ${satb(M.ERRORS.wrong, M.ERRORS.nums, { d: 'w', label: "Salah: vii fully diminished tujuh dari V ke V dengan septim melompat naik dan nada penuntun turun", marks: [['', '', '!', '!'], ['', '', '!', '!']] })}
      ${satb(M.ERRORS.right, M.ERRORS.nums, { d: 'w', label: "Benar: septim turun ke D dan nada penuntun naik ke G", marks: [['', '', '~', '!'], ['', '', '~', '!']] })}
      <p>Kedua versi di atas memakai akor yang sama. Dalam ujian, periksa setiap akor terapan: apakah nada penuntunnya setengah laras di bawah akar akor berikutnya, dan apakah ia menuju ke sana? Apakah septimnya turun selangkah?</p>`,
    cam: { target: [ST.errors - 1.4, 2.4, 0], az: -2, el: 8, dist: 54 }, lit: 'wrong', look: { lt: 0 }, scene: 'errors',
    fig: "Benar dan salah",
  },
];

const ladderNum = s => M.LADDER[M.ladderAt(s).k];
export const PLATES = {
  prog: { text: "Sebuah frasa dalam C mayor yang menonikalisasi V sesaat: IV, lalu V⁶₅/V dengan F♯ di bass, lalu V. Bass menanjak F, F♯, G dengan setengah laras.", facts: s => { const n = M.OPEN.nums[M.openAt(s).k]; return [['key', "C mayor"], ['now', n ? rn(n) : 'rest'], ["nada kromatik", 'F♯']]; } },
  applied: { text: "V⁶₅/V adalah akor dominan septim dari G dalam inversi pertama. Tertsnya, F♯, adalah nada penuntun G; septimnya, C, turun ke B.", facts: () => [['notes', spell(M.KEY, 'V65/V')], ['bass', "F♯ (terts)"], ["beresolusi ke", `V: ${spell(M.KEY, 'V')}`]] },
  target: { text: "V, akor yang ditonikalisasi. Didahului dominannya sendiri, ia terdengar sesaat seperti tonika; akor berikutnya, I, mengembalikan C.", facts: () => [['notes', spell(M.KEY, 'V')], ['quality', 'major']] },
  kbo: { text: "Setiap akor dalam frasa pada keyboard. Tuts akor terapan berwarna merah, tuts targetnya biru.", facts: s => { const n = M.OPEN.nums[M.openAt(s).k]; return [['chord', n ? rn(n) : 'rest'], ['keys', n ? M.OPEN.satb[M.openAt(s).k].map(x => T.show(x)).join(' ') : '–']]; } },
  kbt: { text: "C mayor hanya memakai tuts putih. Tuts hitam dalam C mayor adalah nada kromatik: derajat tangga nada yang diubah.", facts: () => [["C mayor", T.keyScale(M.KEY).slice(0, 7).map(sh).join(' ')]] },
  ckey: { text: "Kunci utama: tonika tempat karya dimulai dan berakhir. Tonikalisasi tidak mengubahnya.", facts: () => [['tonic', 'C'], ['signature', "tanpa kres atau mol"]] },
  tmp: { text: "Dengan F dinaikkan menjadi F♯, not-not di sekitar G adalah milik G mayor, dan G terdengar seperti tonika. F♯ adalah ♯4̂ dalam C dan nada penuntun dalam G.", facts: s => [["derajat yang diubah", `${M.TON_ALTER.from} → ${sh(M.TON_ALTER.to + '4')}`], ["tonika sementara", M.TON_LOCAL], ['now', M.tonicAt(s).g > 0.5 ? "G ditonikalisasi" : "C mayor"]] },
  diatonic: { text: "Tujuh triad C mayor. Lima di antaranya, yang mayor dan minor, dapat ditonikalisasi; I sudah tonika, dan vii° bersifat diminished sehingga tidak bisa.", facts: s => [["target sekarang", rn(ladderNum(s).t)], ['tonicizable', M.TARGETS.map(rn).join(' ')], ['not', "vii° (diminished)"]] },
  vx: { text: "V7/x: akor dominan septim yang akarnya berjarak kuint murni di atas akar target. Tertsnya adalah nada penuntun sementara (merah jika memerlukan tanda kromatik).", facts: s => { const l = ladderNum(s); return [['chord', rn('V7/' + l.t)], ['notes', spell(M.KEY, 'V7/' + l.t)], ["beresolusi ke", `${rn(l.t)}: ${spell(M.KEY, l.t)}`]]; } },
  viix: { text: "vii°7/x: akor septim diminished yang akarnya adalah nada penuntun target, setengah laras di bawah akarnya.", facts: s => { const l = ladderNum(s); return [['chord', rn('viio7/' + l.t)], ['notes', spell(M.KEY, 'viio7/' + l.t)], ["beresolusi ke", `${rn(l.t)}: ${spell(M.KEY, l.t)}`]]; } },
  tonicrow: { text: "Tonikalisasi: V7/V dan V dalam C. G terdengar seperti tonika selama dua akor, tetapi tidak ada kadens dalam G; frasa berakhir dengan V7–I dalam C.", facts: () => [['key', "C mayor sepanjang frasa"], ['tonicized', "V (G)"], ['cadence', "dalam C"]] },
  modrow: { text: "Modulasi: setelah V7/V, musik tetap di G dan menegaskannya dengan kadens autentik sempurna dalam G. Kuncinya telah berubah.", facts: () => [['from', "C mayor"], ['to', "G mayor"], ['cadence', "V7–I dalam G"]] },
  satb72: { text: "I, V7/V, V, I dalam empat suara. V7/V yang lengkap diselesaikan ke V yang tidak lengkap (akar tiga kali), seperti V7 yang lengkap diselesaikan ke I.", facts: () => [['V7/V', spell(M.KEY, 'V7/V')], ["kesalahan (vlErrors)", `${T.vlErrors(M.SATB72.satb, M.KEY).length}`]] },
  lt72: { text: "F♯, nada penuntun sementara, naik setengah laras ke G, akar V. Jangan pernah menggandakannya.", facts: () => [['from', "F♯4 (alto)"], ['to', 'G4'], ['interval', T.interval('F#4', 'G4').long]] },
  sev72: { text: "C, septim dari V7/V, turun selangkah ke B, terts V.", facts: () => [['from', "C5 (sopran)"], ['to', 'B4'], ['interval', T.interval('C5', 'B4').long]] },
  twovoice: { text: "Sebuah sopran dan garis bass yang menyiratkan I, V⁶, I, IV, V/V, V: kadens setengah pada V yang ditonikalisasi.", facts: () => [['soprano', M.BASS72.sop.map(x => T.show(x)).join(' ')], ['bass', M.BASS72.bass.map(x => T.show(x)).join(' ')]] },
  sharp4: { text: "♯4̂ → 5̂: dalam C mayor, F♯ ke G. Melodi meminjam nada penuntun G, yang menyiratkan V/V → V.", facts: () => [['♯4̂', 'F♯'], ['5̂', 'G'], ['implied', "V/V → V"]] },
  kblt: { text: "Akor nada penuntun terapan pada keyboard, lalu V. F♯ dan E♭ sama-sama berada di luar C mayor.", facts: s => [['now', M.ltAt(s).half ? rn('viiø7/V') : rn('viio7/V')]] },
  stack: { text: "Tiga not terendah, F♯ A C, adalah triad diminished: dua terts minor pada nada penuntun G.", facts: () => [['root', 'F♯'], ['thirds', "m3 + m3"], ["interval terluar", "kuint diminished"]] },
  dim7: { text: "vii°7/V: tiga terts minor, F♯ A C E♭. Septimnya, E♭, adalah septim diminished di atas akar.", facts: () => [['notes', spell(M.KEY, 'viio7/V')], ['quality', "septim diminuasi penuh"], ['tonicizes', "V (mayor) atau triad minor apa pun"]] },
  half7: { text: "viiø7/V: F♯ A C E, terts mayor di atas. Akor terapan half-diminished hanya menonikalisasi triad mayor.", facts: () => [['notes', spell(M.KEY, 'viiø7/V')], ['quality', "septim setengah-diminuasi"], ['tonicizes', "hanya triad mayor"]] },
  satb74: { text: "IV, vii°7/V, V, I dalam empat suara. Setiap suara akor terapan bergerak selangkah.", facts: () => [['vii°7/V', spell(M.KEY, 'viio7/V')], ["kesalahan (vlErrors)", `${T.vlErrors(M.SATB74.satb, M.KEY).length}`]] },
  lt74: { text: "F♯, di bass, naik setengah laras ke G: nada penuntun sementara menuju akar V.", facts: () => [['from', 'F♯3'], ['to', 'G3']] },
  sev74: { text: "E♭, septim dari vii°7/V, turun setengah laras ke D, kuint V.", facts: () => [['from', "E♭4 (tenor)"], ['to', 'D4'], ['interval', T.interval('Eb4', 'D4').long]] },
  right: { text: "Benar: F♯ naik ke G, E♭ turun ke D, C turun ke B, A turun ke G.", facts: () => [["nada pemimpin", "F♯ → G"], ['seventh', "E♭ → D"]] },
  wrong: { text: "Salah: nada penuntun sementara F♯ turun satu terts ke D, dan septim E♭ melompat naik ke G. Kedua nada kecenderungan dibiarkan tidak terselesaikan.", facts: () => [["nada pemimpin", "F♯ → D (seharusnya naik ke G)"], ['seventh', "E♭ → G (seharusnya turun ke D)"]] },
};
