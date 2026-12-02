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
    kicker: "Bab 7", title: "Fungsi sekunder", sub: "dominan gunaan dan kord nada pemimpin, dan cara menulisnya",
    body: `
      <p class="lede">Kord selain tonik boleh dibuat kedengaran, seketika, seperti tonik. Anda melakukannya dengan meletakkan dominannya sendiri di hadapannya, dipinjam daripada kunci kord itu.</p>
      <p>Rajah ini memainkan frasa dalam C major. Kord ketiganya, D–F♯–A–C, tiada dalam kunci itu: F♯ ialah kromatik. Ia kord ketujuh dominan bagi G, jadi ia menarik ke G seperti V7 menarik ke I, dan pada saat itu G kedengaran seperti rumah. Kemudian frasa kembali ke C.</p>
      ${satb(M.OPEN.satb, M.OPEN.nums, { label: "C major: I, IV, V enam-lima daripada V, V, I dalam empat suara, bes naik F, F kres, G" })}
      <p>Inilah <b>tonikisasi</b>, dan kord yang melakukannya mempunyai <b>fungsi sekunder</b>: <b>dominan sekunder</b> (dominan gunaan, V/x atau V7/x) atau <b>kord nada pemimpin sekunder</b> (vii°/x, vii°7/x atau viiø7/x). Angka selepas garis condong menamakan kord yang ditonikkan: V<sup>6</sup><sub>5</sub>/V dibaca “lima-enam-lima daripada lima”.</p>
      <p>Bab ini merangkumi mengeja kord sekunder dalam mana-mana kunci, mendengar dan mencarinya dalam muzik, membezakan tonikisasi daripada perubahan kunci, dan menulis suaranya dalam empat suara.</p>`,
    cam: { target: [ST.open + 0.2, -0.9, 0.6], az: -3, el: 10, dist: 50 }, lit: 'applied', look: { lt: 0 }, scene: 'open',
    fig: "Dominan gunaan dan sasarannya",
  },
  {
    kicker: '7.1', title: "Tonikisasi", sub: "tonik sementara, dibuat dengan darjah skala yang diubah",
    body: `
      <p class="lede">Kunci yang memulakan dan mengakhiri sesebuah karya ialah kunci <b>tonik</b> (utama)nya. Kord lain boleh dibuat kedengaran seolah-olah tonik sementara: proses itu ialah <b>tonikisasi</b>.</p>
      <p>Untuk menjadikan G kedengaran seperti tonik semasa dalam C major, muzik memerlukan nada pemimpin G, F♯, menggantikan F. Darjah skala yang diubah itu (${deg(4)} dinaikkan kepada ♯${deg(4)}) ditunjukkan dengan tanda kromatik dalam skor, dan itulah yang anda lihat dan dengar dahulu. Dalam rajah, F menggelongsor ke F♯ dan G naik sebagai tonik sementara.</p>
      <p>Tonikisasi bersifat <b>setempat dan ringkas</b>: ia bertahan satu atau dua kord, tiada kadens yang jelas dalam kunci baharu, dan kunci utama tidak berubah. Muzik masih dalam C major, dan analisis kekal dalam C, dengan angka bergaris condong menandakan kord yang dipinjam.</p>
      <p>Bandingkan dua frasa dalam ${kn('G')}. Yang pertama diatonik: I, IV, ii, V. Dalam yang kedua, satu not berubah, C kepada C♯, dan ii menjadi V/V: kadens separuh pada V kini kedengaran seperti ketibaan kecil pada tonik.</p>
      ${listen(M.prog(G_PLAIN), { bpm: 66, text: "Diatonik: I IV ii V" })}
      ${satb(G_PHRASE.satb, G_PHRASE.nums, { key: 'G', label: "G major: I, IV, V daripada V, V dalam empat suara, soprano naik B, C, C kres, D" })}`,
    cam: { target: [ST.tonic + 0.2, 0.9, 0], az: -4, el: 22, dist: 26 }, lit: 'tmp', look: { lt: 0 }, scene: 'tonic',
    fig: "F menjadi F♯; G menjadi tonik",
  },
  {
    kicker: '7.1', title: "Dominan sekunder", sub: "V/x dan V7/x: dominan bagi triad major atau minor",
    body: `
      <p class="lede">Cara paling biasa untuk menonikkan sesuatu kord ialah mendahuluinya dengan dominannya sendiri: <b>dominan</b> <b>sekunder</b> (atau <b>gunaan</b>). V/V (“lima daripada lima”) ialah dominan bagi dominan.</p>
      <p>Dalam C major, V ialah G–B–D. Dominannya sendiri ialah D–F♯–A (V/V), atau dengan ketujuh D–F♯–A–C (V7/V). Ia diselesaikan kepada V tepat seperti V diselesaikan kepada I, menggunakan kekuatan kemajuan dominan-ke-tonik untuk menegaskan tonik sementara yang baharu.</p>
      <p>V ialah kord yang paling kerap ditonikkan, tetapi <b>mana-mana triad major atau minor</b> boleh: V/ii diselesaikan kepada ii, V/IV kepada IV, V/vi kepada vi. Triad diminished tidak boleh menjadi tonik, walaupun seketika, jadi vii° dalam major (dan ii° dalam minor) tidak pernah ditonikkan. Rajah ini melalui lima sasaran dalam C major, dengan V7 setiap satu di atasnya.</p>
      ${tbl(['target', 'V/x', 'V7/x'], LAD.map(l => [`${rn(l.t)} (${spell(M.KEY, l.t)})`, `${rn('V/' + l.t)}: ${spell(M.KEY, 'V/' + l.t)}`, `${rn('V7/' + l.t)}: ${spell(M.KEY, 'V7/' + l.t)}`]))}
      ${pairs(M.KEY, LAD.flatMap(l => [`V7/${l.t}`, l.t]), { label: "C major: setiap dominan ketujuh gunaan diikuti sasarannya, ii, iii, IV, V, vi" })}
      <p>V/IV dalam major ialah triad tonik itu sendiri; hanya ketujuh (B♭ dalam C) yang menjadikannya kedengaran gunaan. Dominan sekunder hampir selalu memerlukan tanda kromatik, dan ia muncul sebagai triad atau kord ketujuh dominan, dalam sebarang balikan yang sesuai dengan konteks: V<sup>6</sup>/V, V<sup>6</sup><sub>5</sub>/V, V<sup>4</sup><sub>2</sub>/IV.</p>`,
    cam: { target: [ST.ladder, -0.2, 0], az: 0, el: 6, dist: 66 }, lit: 'diatonic', look: { lt: 0 }, scene: 'ladder',
    fig: "Setiap sasaran dan dominannya",
  },
  {
    kicker: '7.1', title: "Mengeja dominan sekunder", sub: "naik satu kelima, triad major, ketujuh minor",
    body: `
      <p class="lede">Untuk mengeja V7/x: cari akar kord sasaran x, naik satu kelima sempurna, dan bina kord ketujuh dominan di situ (triad major dan ketujuh minor). Biarkan tanda kromatik jatuh di mana ia perlu.</p>
      <ol>
        <li>Cari sasaran: dalam ${kn("Eb")}, V ialah ${spell("Eb", 'V')}.</li>
        <li>Naik satu kelima sempurna dari akarnya: ${sh(T.roman("Eb", 'V').notes[0])} → ${sh(T.roman("Eb", 'V7/V').notes[0])}.</li>
        <li>Bina triad major dan ketujuh minor: ${spell("Eb", 'V7/V')}.</li>
      </ol>
      <p>Dua jenis perubahan muncul:</p>
      <ul>
        <li>Ketiga kord itu ialah <b>nada pemimpin sementara</b>, separuh nada di bawah akar sasaran. Biasanya ia not yang dinaikkan: kres, atau <b>natural</b> dalam kunci mol (A♮ dalam V7/V bagi E♭ major, B♮ dalam V7/vi).</li>
        <li>Ketujuh kadangkala memerlukan not yang diturunkan: V7/IV dalam C ialah ${spell('C', 'V7/IV')}, dengan B♭ (mol, atau natural dalam kunci kres).</li>
      </ul>
      ${pairs("Eb", ['V7/V', 'V', 'V7/vi', 'vi', 'V7/ii', 'ii'], { label: "E mol major: V7 daripada V ke V, V7 daripada vi ke vi, V7 daripada ii ke ii, dengan natural dan mol" })}
      <p>Dalam minor, sasarannya ialah triad major dan minor III, iv, V, VI dan VII (ii° ialah diminished). Dalam ${kn('g')}: ${['V7/III', 'V7/iv', 'V7/VI'].map(n => `${rn(n)} = ${spell('g', n)}`).join('; ')}.</p>
      <p>Balikan mengikut bes: dengan nada pemimpin sementara pada bes ia ialah V<sup>6</sup>/x atau V<sup>6</sup><sub>5</sub>/x; dengan ketujuh pada bes, V<sup>4</sup><sub>2</sub>/x.</p>`,
    cam: { target: [ST.ladder + 2, 0.4, 0], az: -2, el: 6, dist: 52 }, lit: 'vx', look: { lt: 0 }, scene: 'ladder',
    fig: "V7/x, dieja di atas setiap sasaran",
  },
  {
    kicker: '7.1', title: "Tonikisasi atau modulasi?", sub: "mendengar dan mencari dominan sekunder",
    body: `
      <p class="lede">Tonikisasi bersifat sekejap: satu atau dua kord, dan tiada kadens yang jelas dalam kunci baharu. Apabila kunci baharu disahkan oleh kadens dan muzik kekal di situ, kunci telah berubah: itulah <b>modulasi</b>.</p>
      <p>Dua baris rajah ini bermula sama. Dalam yang pertama, G ditonikkan selama dua kord dan frasa ditutup dengan kadens dalam C: kunci tidak pernah berubah. Dalam yang kedua, muzik menetap dalam G dan mengesahkannya dengan kadens autentik sempurna dalam G.</p>
      ${listen(M.prog(M.MODUL.tonic.nums.map((n, i) => M.voiced(M.MODUL.tonic.keys[i], n)), 'q'), { bpm: 84, text: "Tonikisasi: kembali ke C" })}
      ${listen(M.prog(M.MODUL.modul.nums.map((n, i) => M.voiced(M.MODUL.modul.keys[i], n)), 'q'), { bpm: 84, text: "Modulasi: kadens dalam G" })}
      <p>Mencari dominan sekunder:</p>
      <ul>
        <li><b>Dalam skor</b>, cari tanda kromatik yang tiada dalam tanda kunci (dan bukan ${deg(6)} dan ${deg(7)} minor yang dinaikkan). Kres atau natural yang naik separuh nada biasanya nada pemimpin sementara; cari kord yang dituju.</li>
        <li><b>Dengan telinga</b>, dengar not kromatik yang menarik ke atas separuh nada, sering pada bes (♯${deg(4)} → ${deg(5)} di bawah V<sup>6</sup>/V → V), dan kord major di tempat kord minor dijangka (ii menjadi V/V, iii menjadi V/vi).</li>
        <li>Kemudian namakan sasarannya: kord yang diselesaikan oleh kord gunaan itu. Kord sekunder ialah V atau V7 daripadanya.</li>
      </ul>`,
    cam: { target: [ST.modul, -0.3, 0], az: 0, el: 6, dist: 62 }, lit: 'tonicrow', look: { lt: 0 }, scene: 'modul',
    fig: "Dua kord dalam G, atau selebihnya karya",
  },
  {
    kicker: '7.2', title: "Menulis suara dominan sekunder", sub: "nada pemimpin sementara naik; ketujuh turun",
    body: `
      <p class="lede">Dominan sekunder ditulis suaranya seperti mana-mana dominan: setiap peraturan penggandaan dan pimpinan suara untuk V dan V7 terpakai, diukur dari kord yang ditonikkannya.</p>
      <ul>
        <li><b>Nada pemimpin sementara</b> (ketiga V/x) diselesaikan <b>naik separuh nada</b> ke akar sasaran, dan <b>tidak pernah digandakan</b>.</li>
        <li><b>Ketujuh kord</b> V7/x diselesaikan <b>turun selangkah</b>.</li>
        <li>Seperti V7 → I, V7/x yang lengkap diselesaikan kepada sasaran tidak lengkap (akar tiga kali, kelima ditinggalkan), dan V7/x tidak lengkap (kelima ditinggalkan, akar digandakan) kepada yang lengkap.</li>
        <li>Elakkan kelima dan oktaf selari, seperti biasa. Kekalkan not kromatik dalam suara yang mempunyai bentuk natural (F dalam satu suara, F♯ dalam suara yang sama seterusnya), dan bukan membiarkan F dan F♯ jatuh dalam suara berlainan bagi kord berjiran (hubungan silang).</li>
      </ul>
      ${satb(M.SATB72.satb, M.SATB72.nums, { label: "C major: I, V7 daripada V, V, I dalam empat suara; F kres naik ke G, C turun ke B", marks: [[], ['~', '!', '', ''], ['~', '!', '', '']] })}
      <p>Dalam rajah, setiap suara ialah garisan melalui nada. F♯ alto (merah) naik separuh nada ke G; C soprano, ketujuh (biru), turun ke B. Suara lain mengambil not yang paling hampir.</p>`,
    cam: { target: [ST.satb, 2.4, 0], az: -4, el: 8, dist: 50 }, lit: 'lt72', look: { lt: 0 }, scene: 'satb',
    fig: "V7/V → V dalam empat suara",
  },
  {
    kicker: '7.2', title: "Menyiratkan dominan sekunder", sub: "garis bes di bawah ♯4̂ → 5̂",
    body: `
      <p class="lede">Apabila anda menulis garis bes di bawah melodi yang diberi, kedua-dua garisan itu menyiratkan kord. Nada kromatik dalam melodi boleh menyiratkan tonikisasi.</p>
      <p>Yang paling biasa: ♯${deg(4)} naik ke ${deg(5)}. F♯ ke G dalam C major ialah nada pemimpin G menuju ke toniknya, jadi ia menyiratkan V/V (atau V7/V) menuju ke V. Harmonikan F♯ dengan bes pada D (V/V dalam kedudukan akar), jangan sekali-kali dengan F♯ pada bes juga: itu akan menggandakan nada pemimpin sementara.</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.BASS72.sop.map((n, i) => n + 'q' + (i === 4 ? '!' : '')).join(' ') }] }, { clef: 'bass', voices: [{ notes: M.BASS72.bass.map(n => n + 'q').join(' ') }] }],
        time: '3/4', under: M.BASS72.nums, play: true, bpm: 76, label: "C major, soprano E D C A F kres G di atas bes C B C F D G: I, V6, I, IV, V daripada V, V" })}
      <p>Idea yang sama berfungsi pada bes: garis bes ${deg(4)}, ♯${deg(4)}, ${deg(5)} (F, F♯, G) meletakkan nada pemimpin sementara pada bes, V<sup>6</sup>/V atau V<sup>6</sup><sub>5</sub>/V, seperti frasa pembuka bab ini. Not kromatik lain menunjuk ke sasaran lain: ♯${deg(1)} → ${deg(2)} menyiratkan V/ii, ♯${deg(5)} → ${deg(6)} menyiratkan V/vi, dan ♭${deg(7)} → ${deg(6)} ketujuh V7/IV.</p>
      <p>Labelkan harmoni yang tersirat dengan angka Rom dan Arab, menulis garis condong untuk kord gunaan (V/V, V<sup>6</sup>/V).</p>`,
    cam: { target: [ST.bass, 2.4, 0], az: -4, el: 8, dist: 50 }, lit: 'sharp4', look: { lt: 0 }, scene: 'bass',
    fig: "♯4̂ → 5̂ di atas bes",
  },
  {
    kicker: '7.3', title: "Kord nada pemimpin sekunder", sub: "vii°/x, vii°7/x dan viiø7/x",
    body: `
      <p class="lede">Sesuatu kord juga boleh ditonikkan oleh kord nada pemimpinnya sendiri: <b>sekunder</b> (gunaan) <b>kord nada pemimpin</b>, juga dipanggil kord ketujuh diminished sekunder. Akarnya ialah nada pemimpin kord yang ditonikkan.</p>
      <p>vii°7/V dalam C major menonikkan G: akarnya ialah nada pemimpin G iaitu F♯ (♯${deg(4)} bagi C), dan ia menindan tiga ketiga minor, ${spell(M.KEY, 'viio7/V')}. vii°7/ii menonikkan ii (D minor) dan dibina pada C♯, ♯${deg(1)}.</p>
      <ul>
        <li><b>Diminished penuh</b> (vii°7/x, tiga ketiga minor) boleh menonikkan <b>mana-mana</b> triad major atau minor.</li>
        <li><b>Setengah diminished</b> (viiø7/x, ketiga major di atas) wujud secara semula jadi dalam mod major sahaja, jadi ia hanya boleh menonikkan triad <b>major</b>: viiø7/V (${spell(M.KEY, 'viiø7/V')}) dan viiø7/IV, tidak pernah viiø7/ii.</li>
        <li>Triad, vii°/x, digunakan seperti vii° diatonik: dalam <b>balikan pertama</b> sahaja, vii°<sup>6</sup>/x. Kord ketujuh boleh dalam sebarang balikan yang diperlukan konteks.</li>
      </ul>
      ${pairs(M.KEY, ['viio7/V', 'V', 'viiø7/V', 'V', 'viio6/ii', 'ii'], { label: "C major: vii ketujuh diminished penuh daripada V ke V, vii ketujuh setengah diminished daripada V ke V, vii enam diminished daripada ii ke ii" })}
      <p>Dengan telinga, kord ketujuh diminished mempunyai bunyi tegang dan simetri: setiap ketiga sama saiz. Dengar ketegangan itu diselesaikan kepada triad major atau minor yang akarnya separuh nada di atas akar kord itu.</p>`,
    cam: { target: [ST.lt - 2.6, 1.2, 0], az: -4, el: 14, dist: 44 }, lit: 'dim7', look: { lt: 0 }, scene: 'lt',
    fig: "Tiga ketiga minor pada F♯",
  },
  {
    kicker: '7.3', title: "Mengeja kord nada pemimpin sekunder", sub: "turun separuh nada, kemudian tindan ketiga",
    body: `
      <p class="lede">Untuk mengeja vii°7/x: cari akar sasaran, turun sela kedua minor ke nada pemimpinnya, dan tindan tiga ketiga minor. Untuk viiø7/x jadikan ketiga terakhir major.</p>
      <p>Nada pemimpin sentiasa separuh nada di bawah akar sasaran, ditulis dengan huruf seterusnya ke bawah: untuk E♭ nada pemimpinnya ialah D (bukan C♯). Ketujuh diminished di atasnya ialah ketiga minor di atas kelima, sering mol: E♭ dalam vii°7/V bagi C, D♭ dalam vii°7/IV.</p>
      ${tbl(['target', 'vii°7/x', "viiø7/x (sasaran major sahaja)"], LAD.map(l => [rn(l.t), spell(M.KEY, 'viio7/' + l.t), l.tgt.quality === 'M' ? spell(M.KEY, 'viiø7/' + l.t) : '—']))}
      <p>Dalam ${kn(M.MINOR)}, bentuk diminished penuh berfungsi untuk setiap sasaran: ${M.minorTargets(M.MINOR).map(n => `${rn('viio7/' + n)} = ${spell(M.MINOR, 'viio7/' + n)}`).join('; ')}.</p>
      ${pairs(M.MINOR, ['viio7/iv', 'iv', 'viio7/V', 'V'], { label: "A minor: vii ketujuh diminished daripada iv ke iv, vii ketujuh diminished daripada V ke V", oct: 4 })}
      <p>Rajah kini membawa vii°7/x di atas setiap sasaran. Ia berkongsi tiga not dengan V7/x: vii°7/V (F♯ A C E♭) ialah V7/V (D F♯ A C) tanpa akarnya, dengan E♭ ditambah di atas. Kedua-duanya menuju ke sasaran yang sama melalui nada pemimpin sementara yang sama.</p>`,
    cam: { target: [ST.ladder + 2, 0.4, 0], az: 2, el: 6, dist: 52 }, lit: 'viix', look: { lt: 1 }, scene: 'ladder',
    fig: "vii°7/x, dieja di atas setiap sasaran",
  },
  {
    kicker: '7.4', title: "Menulis suara kord nada pemimpin sekunder", sub: "setiap suara bergerak selangkah",
    body: `
      <p class="lede">Tulis suara kord nada pemimpin sekunder seperti vii° dan vii°7 diatonik, diukur dari sasaran: penggandaan dan penyelesaian yang sama terpakai.</p>
      <ul>
        <li>Akar, <b>nada pemimpin sementara</b>, naik separuh nada ke akar sasaran. Jangan gandakannya.</li>
        <li><b>Ketujuh</b> diselesaikan <b>turun selangkah</b> (dalam vii°7/V bagi C, E♭ ke D).</li>
        <li>Kelima biasanya turun selangkah; ketiga boleh naik atau turun (di sini A turun ke G, jadi nada pemimpin C, iaitu B, tidak digandakan dalam V).</li>
        <li>vii°<sup>6</sup>/x, triad, menggandakan ketiganya (bes), seperti vii°<sup>6</sup>.</li>
      </ul>
      ${satb(M.SATB74.satb, M.SATB74.nums, { label: "C major: IV, vii ketujuh diminished penuh daripada V, V, I dalam empat suara; F kres naik ke G, E mol turun ke D", marks: [[], ['', '', '~', '!'], ['', '', '~', '!']] })}
      <p>Dalam rajah, setiap suara vii°7/V bergerak selangkah ke V: F♯ (bes) naik ke G, E♭ (tenor) turun ke D, C (soprano) turun ke B, A (alto) turun ke G.</p>`,
    cam: { target: [ST.ltvl, 2.4, 0], az: -4, el: 8, dist: 50 }, lit: 'lt74', look: { lt: 0 }, scene: 'ltvl',
    fig: "vii°7/V → V dalam empat suara",
  },
  {
    kicker: '7.4', title: "Kesilapan dengan kord sekunder", sub: "nada kecenderungan tidak diselesaikan, penggandaan, selari",
    body: `
      <p class="lede">Kebanyakan kesilapan dengan kord gunaan datang daripada lupa bahawa not yang diubahnya ialah nada kecenderungan.</p>
      <ul>
        <li><b>Nada pemimpin sementara tidak naik</b> (di sini F♯ turun ke D), atau ia digandakan.</li>
        <li><b>Ketujuh tidak turun</b>: ia melompat atau naik (di sini E♭ melompat naik ke G).</li>
        <li><b>Kelima atau oktaf selari</b>, terutamanya apabila V/x dan sasarannya kedua-duanya dalam kedudukan akar, akarnya berjarak satu kelima.</li>
        <li><b>Ejaan yang salah</b>: nada pemimpin ditulis secara enharmonik (G♭ untuk F♯) atau kord dibina pada not yang salah.</li>
      </ul>
      ${satb(M.ERRORS.wrong, M.ERRORS.nums, { d: 'w', label: "Salah: vii ketujuh diminished penuh daripada V ke V dengan ketujuh melompat naik dan nada pemimpin turun", marks: [['', '', '!', '!'], ['', '', '!', '!']] })}
      ${satb(M.ERRORS.right, M.ERRORS.nums, { d: 'w', label: "Betul: ketujuh turun ke D dan nada pemimpin naik ke G", marks: [['', '', '~', '!'], ['', '', '~', '!']] })}
      <p>Kedua-dua versi di atas menggunakan kord yang sama. Dalam peperiksaan, semak setiap kord gunaan: adakah nada pemimpinnya separuh nada di bawah akar kord seterusnya, dan adakah ia menuju ke sana? Adakah ketujuhnya turun selangkah?</p>`,
    cam: { target: [ST.errors - 1.4, 2.4, 0], az: -2, el: 8, dist: 54 }, lit: 'wrong', look: { lt: 0 }, scene: 'errors',
    fig: "Betul dan salah",
  },
];

const ladderNum = s => M.LADDER[M.ladderAt(s).k];
export const PLATES = {
  prog: { text: "Frasa dalam C major yang menonikkan V seketika: IV, kemudian V⁶₅/V dengan F♯ pada bes, kemudian V. Bes mendaki F, F♯, G dengan separuh nada.", facts: s => { const n = M.OPEN.nums[M.openAt(s).k]; return [['key', "C major"], ['now', n ? rn(n) : 'rest'], ["not kromatik", 'F♯']]; } },
  applied: { text: "V⁶₅/V ialah kord ketujuh dominan bagi G dalam balikan pertama. Ketiganya, F♯, ialah nada pemimpin G; ketujuhnya, C, turun ke B.", facts: () => [['notes', spell(M.KEY, 'V65/V')], ['bass', "F♯ (ketiga)"], ["beresolusi kepada", `V: ${spell(M.KEY, 'V')}`]] },
  target: { text: "V, kord yang ditonikkan. Didahului dominannya sendiri, ia kedengaran seketika seperti tonik; kord seterusnya, I, mengembalikan C.", facts: () => [['notes', spell(M.KEY, 'V')], ['quality', 'major']] },
  kbo: { text: "Setiap kord frasa pada papan kekunci. Kekunci kord gunaan berwarna merah, sasarannya biru.", facts: s => { const n = M.OPEN.nums[M.openAt(s).k]; return [['chord', n ? rn(n) : 'rest'], ['keys', n ? M.OPEN.satb[M.openAt(s).k].map(x => T.show(x)).join(' ') : '–']]; } },
  kbt: { text: "C major hanya menggunakan kekunci putih. Kekunci hitam dalam C major ialah not kromatik: darjah skala yang diubah.", facts: () => [["C major", T.keyScale(M.KEY).slice(0, 7).map(sh).join(' ')]] },
  ckey: { text: "Kunci utama: tonik tempat karya bermula dan berakhir. Tonikisasi tidak mengubahnya.", facts: () => [['tonic', 'C'], ['signature', "tiada sharp atau flat"]] },
  tmp: { text: "Dengan F dinaikkan kepada F♯, not di sekitar G ialah milik G major, dan G kedengaran seperti tonik. F♯ ialah ♯4̂ dalam C dan nada pemimpin dalam G.", facts: s => [["darjah diubah", `${M.TON_ALTER.from} → ${sh(M.TON_ALTER.to + '4')}`], ["tonik sementara", M.TON_LOCAL], ['now', M.tonicAt(s).g > 0.5 ? "G ditonikkan" : "C major"]] },
  diatonic: { text: "Tujuh triad C major. Lima daripadanya, yang major dan minor, boleh ditonikkan; I sudah tonik, dan vii° ialah diminished dan tidak boleh.", facts: s => [["sasaran kini", rn(ladderNum(s).t)], ['tonicizable', M.TARGETS.map(rn).join(' ')], ['not', "vii° (diminished)"]] },
  vx: { text: "V7/x: kord ketujuh dominan yang akarnya satu kelima sempurna di atas akar sasaran. Ketiganya ialah nada pemimpin sementara (merah apabila ia memerlukan tanda kromatik).", facts: s => { const l = ladderNum(s); return [['chord', rn('V7/' + l.t)], ['notes', spell(M.KEY, 'V7/' + l.t)], ["beresolusi kepada", `${rn(l.t)}: ${spell(M.KEY, l.t)}`]]; } },
  viix: { text: "vii°7/x: kord ketujuh diminished yang akarnya nada pemimpin sasaran, separuh nada di bawah akarnya.", facts: s => { const l = ladderNum(s); return [['chord', rn('viio7/' + l.t)], ['notes', spell(M.KEY, 'viio7/' + l.t)], ["beresolusi kepada", `${rn(l.t)}: ${spell(M.KEY, l.t)}`]]; } },
  tonicrow: { text: "Tonikisasi: V7/V dan V dalam C. G kedengaran seperti tonik selama dua kord, tetapi tiada kadens dalam G; frasa berakhir dengan V7–I dalam C.", facts: () => [['key', "C major sepanjang masa"], ['tonicized', "V (G)"], ['cadence', "dalam C"]] },
  modrow: { text: "Modulasi: selepas V7/V, muzik kekal dalam G dan mengesahkannya dengan kadens autentik sempurna dalam G. Kunci telah berubah.", facts: () => [['from', "C major"], ['to', "G major"], ['cadence', "V7–I dalam G"]] },
  satb72: { text: "I, V7/V, V, I dalam empat suara. V7/V yang lengkap diselesaikan kepada V yang tidak lengkap (akar tiga kali), seperti V7 yang lengkap diselesaikan kepada I.", facts: () => [['V7/V', spell(M.KEY, 'V7/V')], ["kesilapan (vlErrors)", `${T.vlErrors(M.SATB72.satb, M.KEY).length}`]] },
  lt72: { text: "F♯, nada pemimpin sementara, naik separuh nada ke G, akar V. Jangan gandakannya.", facts: () => [['from', "F♯4 (alto)"], ['to', 'G4'], ['interval', T.interval('F#4', 'G4').long]] },
  sev72: { text: "C, ketujuh V7/V, turun selangkah ke B, ketiga V.", facts: () => [['from', "C5 (soprano)"], ['to', 'B4'], ['interval', T.interval('C5', 'B4').long]] },
  twovoice: { text: "Soprano dan garis bes yang menyiratkan I, V⁶, I, IV, V/V, V: kadens separuh pada V yang ditonikkan.", facts: () => [['soprano', M.BASS72.sop.map(x => T.show(x)).join(' ')], ['bass', M.BASS72.bass.map(x => T.show(x)).join(' ')]] },
  sharp4: { text: "♯4̂ → 5̂: dalam C major, F♯ ke G. Melodi meminjam nada pemimpin G, yang menyiratkan V/V → V.", facts: () => [['♯4̂', 'F♯'], ['5̂', 'G'], ['implied', "V/V → V"]] },
  kblt: { text: "Kord nada pemimpin gunaan pada papan kekunci, kemudian V. F♯ dan E♭ kedua-duanya di luar C major.", facts: s => [['now', M.ltAt(s).half ? rn('viiø7/V') : rn('viio7/V')]] },
  stack: { text: "Tiga not bawah, F♯ A C, ialah triad diminished: dua ketiga minor pada nada pemimpin G.", facts: () => [['root', 'F♯'], ['thirds', "m3 + m3"], ["sela luar", "kelima diminished"]] },
  dim7: { text: "vii°7/V: tiga ketiga minor, F♯ A C E♭. Ketujuh, E♭, ialah ketujuh diminished di atas akar.", facts: () => [['notes', spell(M.KEY, 'viio7/V')], ['quality', "ketujuh diminished penuh"], ['tonicizes', "V (major) atau mana-mana triad minor"]] },
  half7: { text: "viiø7/V: F♯ A C E, ketiga major di atas. Kord gunaan setengah diminished hanya menonikkan triad major.", facts: () => [['notes', spell(M.KEY, 'viiø7/V')], ['quality', "ketujuh separa-diminished"], ['tonicizes', "triad major sahaja"]] },
  satb74: { text: "IV, vii°7/V, V, I dalam empat suara. Setiap suara kord gunaan bergerak selangkah.", facts: () => [['vii°7/V', spell(M.KEY, 'viio7/V')], ["kesilapan (vlErrors)", `${T.vlErrors(M.SATB74.satb, M.KEY).length}`]] },
  lt74: { text: "F♯, pada bes, naik separuh nada ke G: nada pemimpin sementara ke akar V.", facts: () => [['from', 'F♯3'], ['to', 'G3']] },
  sev74: { text: "E♭, ketujuh vii°7/V, turun separuh nada ke D, kelima V.", facts: () => [['from', "E♭4 (tenor)"], ['to', 'D4'], ['interval', T.interval('Eb4', 'D4').long]] },
  right: { text: "Betul: F♯ naik ke G, E♭ turun ke D, C turun ke B, A turun ke G.", facts: () => [["nada pimpinan", "F♯ → G"], ['seventh', "E♭ → D"]] },
  wrong: { text: "Salah: nada pemimpin sementara F♯ turun satu ketiga ke D, dan ketujuh E♭ melompat naik ke G. Kedua-dua nada kecenderungan tidak diselesaikan.", facts: () => [["nada pimpinan", "F♯ → D (sepatutnya naik ke G)"], ['seventh', "E♭ → G (sepatutnya turun ke D)"]] },
};
