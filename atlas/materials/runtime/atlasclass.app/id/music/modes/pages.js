// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Scales, steps, altered degrees, cadences and letters come from model.js (and ../theory.js); every score is
// drawn by ../score.js and plays. The examples are written for this book.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen, parseVoice } from '../score.js';
import { tex } from '../engine/tex.js';

const { T } = M;
const deg = n => tex.inline(`\\hat{${n}}`);                          // scale degree: 1̂
const q = ns => ns.map(n => n + 'q').join(' ');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sh = n => T.show(n, false);
const N = M.NAME;
// a scale with its altered degrees marked red (the ! mark)
const marked = (tonic, m) => { const alt = new Set(M.altered(m).map(a => a.deg)); return T.scale(tonic, m).map((n, i) => `${n}w${alt.has(i % 7 + 1) ? '!' : ''}`).join(' '); };
const altWords = m => M.altered(m).map(a => `${a.dir > 0 ? 'raised' : 'lowered'} ${deg(a.deg)}`).join(' and ');
// phrases on a grand staff: melody over bass, the chords under each half-note onset, letters and cadences over the phrase
function phrases(ks, label, { bpm = 100 } = {}) {
  const mel = ks.map(k => M.PHRASES[k].mel).join(' | '), bass = ks.map(k => M.PHRASES[k].bass).join(' | '), ls = M.letters(ks);
  const on = src => { let t = 0; return parseVoice(src).filter(e => !e.bar).map(e => { const o = t; t += e.dur; return o; }); };
  const cols = [...new Set([...on(mel), ...on(bass)])].sort((a, b) => a - b), P = M.PHRASE_LEN;
  const chords = ks.flatMap(k => M.PHRASES[k].chords);
  const under = cols.map(t => t % 2 === 0 ? chords[t / 2] : '');
  const over = cols.map((t, i) => t % P === 0 ? ls[t / P] : (cols[i + 1] ?? Infinity) % P === 0 || i === cols.length - 1 ? M.cadence(ks[Math.floor(t / P)]) : '');
  return score({ key: M.KEY, time: '4/4', staves: [{ clef: 'treble', voices: [{ notes: mel }] }, { clef: 'bass', voices: [{ notes: bass }] }], under, over, play: true, bpm, label });
}

export const PAGES = [
  {
    kicker: "Bab 8", title: "Mode dan bentuk", sub: "tujuh modus; frasa, periode, dan bagian-bagian sebuah karya",
    body: `
      <p class="lede">Mainkan tuts putih dari C ke C dan kamu mendengar tangga nada mayor. Mainkan tuts yang sama dari D ke D dan kamu mendengar sesuatu yang lain: nada setengahnya telah bergeser, sehingga tangga nada itu memiliki bentuk dan bunyi yang berbeda.</p>
      <p>Tujuh tangga nada itu, satu dari setiap tuts putih, adalah <b>modus</b>. Figur menggerakkan tonika naik di sepanjang tuts putih: nada setengah (biru) tetap berada di antara E–F dan B–C, tetapi jatuh di antara derajat yang berbeda pada tiap modus.</p>
      ${score({ clef: 'treble', notes: q(M.whiteScale('ionian')), under: ['1', '2', '3', '4', '5', '6', '7', '8'], play: true, bpm: 120, label: "C ke C pada tuts putih: C Ionia, tangga nada mayor" })}
      ${score({ clef: 'treble', notes: q(M.whiteScale('dorian')), under: ['1', '2', '3', '4', '5', '6', '7', '8'], play: true, bpm: 120, label: "D ke D pada tuts putih: D Dorian" })}
      <p>Separuh kedua bab ini membahas <b>bentuk</b>: bagaimana frasa-frasa berhubungan satu sama lain (huruf a, a′, b), bagaimana dua frasa membentuk <b>periode</b>, dan nama bagian-bagian sebuah karya utuh, dari pengantar sampai koda.</p>
      <p>Ujian menanyakan keduanya dalam musik yang didengar maupun yang tertulis. Tekan <b>Putar</b> pada setiap contoh, dan buka uraian pada figur untuk mendengarnya.</p>`,
    cam: { target: [ST.ladder - 0.6, 2.2, 0.6], az: -4, el: 20, dist: 66 }, lit: 'ladder', look: {}, scene: 'ladder',
    fig: "Tujuh tonika, satu set tuts",
  },
  {
    kicker: '8.1', title: "Tujuh modus", sub: "Ionia, Dorian, Frigia, Lidia, Miksolidia, Aeolia, Lokria",
    body: `
      <p class="lede"><b>Modus</b> adalah tangga nada tujuh not dengan pola nada penuh dan nada setengahnya sendiri. Tujuh modus adalah tujuh cara memulai tangga nada tuts putih.</p>
      ${tbl(['mode', "tuts putih", 'steps', 'third'], M.MODES.map(m => [N(m), `${M.WHITE[M.MODES.indexOf(m)]} to ${M.WHITE[M.MODES.indexOf(m)]}`, M.steps(M.whiteScale(m)).join(' '), M.family(m)]))}
      <p>Dua di antaranya sudah dikenal: <b>Ionia</b> adalah tangga nada mayor dan <b>Aeolia</b> adalah minor natural. Setiap modus memiliki tepat dua nada setengah; yang berubah adalah di antara derajat mana keduanya jatuh.</p>
      <p>Dengarkan modus-modus tuts putih satu demi satu:</p>
      <p>${M.MODES.map(m => listen(q(M.whiteScale(m)), { bpm: 150, text: N(m) })).join(' ')}</p>
      <p>Modus apa pun dapat dimulai pada nada apa pun. Modus pada tonika lain memakai not tangga nada mayor tempat modus itu merupakan derajat yang sama: Dorian adalah tangga nada dari ${deg(2)} sebuah tonalitas mayor, jadi G Dorian memiliki not ${sh(M.parentMajor('G4', 'dorian') + '4')} mayor (satu mol), dan E Miksolidia, tangga nada dari ${deg(5)}, memiliki not ${sh(M.parentMajor('E4', 'mixolydian') + '4')} mayor.</p>
      ${score({ clef: 'treble', notes: q(M.modeScale('G4', 'dorian')), play: true, bpm: 120, label: "G Dorian: G A B mol C D E F G" })}
      <p>Jadi tanda kunci saja tidak menamai sebuah modus: satu mol bisa berarti F mayor, D minor, G Dorian, atau yang lainnya. Tonikalah yang menentukan.</p>`,
    cam: { target: [ST.ladder - 0.2, 1.0, 2.6], az: 0, el: 34, dist: 50 }, lit: 'whitekeys', look: {}, scene: 'ladder',
    fig: "Tonika naik; nada setengah tetap",
  },
  {
    kicker: '8.1', title: "Modus dengan terts mayor", sub: "Ionia, Lidia, Miksolidia, dibandingkan dengan tangga nada mayor",
    body: `
      <p class="lede">Tiga modus memiliki terts mayor di atas tonika, sehingga terdengar mayor. Masing-masing paling mudah dipelajari sebagai tangga nada mayor dengan paling banyak satu derajat yang diubah.</p>
      ${tbl(['mode', "dibandingkan dengan mayor", `on ${sh(M.BRIGHT.tonic)}`], M.BRIGHT.modes.map(m => [N(m), M.altered(m).length ? altWords(m) : "sama", T.scale(M.BRIGHT.tonic, m).slice(0, 7).map(sh).join(' ')]))}
      <p><b>Lidia</b> menaikkan ${deg(4)}: dari tonika naik ke ${deg(4)} adalah kuart augmentasi, bunyi yang cerah dan melayang.</p>
      ${score({ clef: 'treble', notes: marked(M.BRIGHT.tonic, 'lydian'), play: true, bpm: 120, label: "C Lidia dengan derajat keempat yang dinaikkan, F kres, berwarna merah" })}
      <p><b>Miksolidia</b> menurunkan ${deg(7)}: tidak ada nada pemimpin, dan akor pada septim yang diturunkan (♭VII) sering langsung bergerak ke I, bunyi yang umum dalam musik rakyat dan rok.</p>
      ${score({ clef: 'treble', notes: marked(M.BRIGHT.tonic, 'mixolydian'), play: true, bpm: 120, label: "C Miksolidia dengan derajat ketujuh yang diturunkan, B mol, berwarna merah" })}
      <p>Melodi dalam G Miksolidia: dengarkan F♮ di tempat G mayor akan memiliki F♯.</p>
      ${score({ clef: 'treble', time: '4/4', notes: "G4q B4q D5q B4q | C5q E5q D5q B4q | A4q F4q! G4q A4q | F4q! D4q G4h", play: true, bpm: 104, label: "Melodi dalam G Miksolidia; F natural-nya berwarna merah" })}
      <p>Pada figur, paranada atas adalah C mayor dan yang bawah adalah modusnya; derajat yang berbeda berwarna merah, dan not yang digantikannya berwarna biru.</p>`,
    cam: { target: [ST.bright - 0.8, 1.0, 0], az: -2, el: 6, dist: 62 }, lit: 'brightMode', look: {}, scene: 'bright',
    fig: "Lidia dan Miksolidia dibandingkan dengan mayor",
  },
  {
    kicker: '8.1', title: "Modus dengan terts minor", sub: "Aeolia, Dorian, Frigia, Lokria, dibandingkan dengan minor natural",
    body: `
      <p class="lede">Empat modus memiliki terts minor di atas tonika dan terdengar minor. Bandingkan masing-masing dengan tangga nada minor natural (Aeolia) pada tonika yang sama.</p>
      ${tbl(['mode', "dibandingkan dengan minor natural", `on ${sh(M.DARK.tonic)}`], M.DARK.modes.map(m => [N(m), M.altered(m).length ? altWords(m) : "sama", T.scale(M.DARK.tonic, m).slice(0, 7).map(sh).join(' ')]))}
      <p><b>Dorian</b> menaikkan ${deg(6)}: tangga nada minor dengan sekta mayor, lebih cerah daripada minor natural.</p>
      ${score({ clef: 'treble', notes: marked(M.DARK.tonic, 'dorian'), play: true, bpm: 120, label: "A Dorian dengan derajat keenam yang dinaikkan, F kres, berwarna merah" })}
      <p><b>Frigia</b> menurunkan ${deg(2)}: nada setengah tepat di atas tonika, bunyi gelap yang terdengar dalam banyak musik Spanyol dan flamenco.</p>
      ${score({ clef: 'treble', notes: marked(M.DARK.tonic, 'phrygian'), play: true, bpm: 120, label: "A Frigia dengan derajat kedua yang diturunkan, B mol, berwarna merah" })}
      <p><b>Lokria</b> menurunkan ${deg(2)} dan ${deg(5)} sekaligus. Triad tonikanya diminuasi, sehingga ia modus yang paling tidak stabil dan paling jarang dalam musik sungguhan.</p>
      ${score({ clef: 'treble', notes: marked(M.DARK.tonic, 'locrian'), play: true, bpm: 120, label: "A Lokria dengan derajat kedua dan kelima yang diturunkan, B mol dan E mol, berwarna merah" })}
      <p>Diurutkan dari yang paling cerah ke yang paling gelap, setiap modus menurunkan satu derajat lagi: ${M.BY_BRIGHT.map(N).join(', ')}.</p>`,
    cam: { target: [ST.dark - 0.8, 1.0, 0], az: -2, el: 6, dist: 62 }, lit: 'darkMode', look: {}, scene: 'dark',
    fig: "Dorian, Frigia, Lokria dibandingkan dengan minor",
  },
  {
    kicker: '8.1', title: "Menamai modus sebuah melodi", sub: "tonika, terts, derajat penentu",
    body: `
      <p class="lede">Untuk menamai modus sebuah bagian, didengar maupun tertulis, temukan tiga hal secara berurutan.</p>
      <ol>
        <li><b>Tonika.</b> Nada tempat melodi menetap: biasanya not terakhirnya, sering juga yang pertama, dan yang terus ia kembali.</li>
        <li><b>Terts.</b> Terts mayor di atas tonika berarti Ionia, Lidia, atau Miksolidia; terts minor berarti Aeolia, Dorian, Frigia, atau Lokria.</li>
        <li><b>Derajat penentu.</b> Bandingkan dengan mayor paralel atau minor natural: ${deg(4)} yang dinaikkan adalah Lidia, ${deg(7)} yang diturunkan Miksolidia, ${deg(6)} yang dinaikkan Dorian, ${deg(2)} yang diturunkan Frigia.</li>
      </ol>
      ${score({ clef: 'treble', time: '4/4', notes: M.FIND.notes.split(' ').map(t => t === '|' ? t : M.degOf(parseVoice(t)[0].notes[0], M.FIND.tonic) === 6 ? t + '!' : t).join(' '), under: M.FIND_NOTES.map(n => `${M.degOf(n, M.FIND.tonic)}`), play: true, bpm: 100, label: "Melodi pada D dengan B natural berwarna merah" })}
      <p>Melodi ini dimulai dan berakhir pada D, dan D–F adalah terts minor: sebuah modus minor. D minor natural akan memiliki B♭; di sini setiap B adalah natural (merah), ${deg(6)} yang dinaikkan. Modusnya adalah D ${N(M.FIND_MODE[0])}.</p>
      <p>Perhatikan tanda kunci: musik modal sering ditulis dengan tanda kunci tangga nada mayor yang notanya dipakai, atau dengan tanda kunci mayor atau minor yang lazim untuk tonikanya beserta tanda kromatis. Bagaimanapun, tonika dan derajatlah yang menentukan, bukan tanda kuncinya.</p>
      ${score({ clef: 'treble', key: 'F', time: '3/4', notes: "G4q A4q Bb4q | D5h C5q | Bb4q A4q F4q | G4h.", play: true, bpm: 96, label: "Melodi dengan satu mol yang berpusat pada G: G Dorian" })}
      <p>Satu mol, tetapi melodinya berpusat pada G dan berakhir di sana, dengan B♭ (terts minor) dan E♮ (${deg(6)} yang dinaikkan terhadap G minor): G Dorian.</p>`,
    cam: { target: [ST.find + 0.4, 1.6, 0], az: -2, el: 6, dist: 70 }, lit: 'melody', look: {}, scene: 'find',
    fig: "Temukan finalis, lalu not penentunya",
  },
  {
    kicker: '8.2', title: "Frasa dan hurufnya", sub: "a a, a a′, a b",
    body: `
      <p class="lede"><b>Frasa</b> adalah gagasan musikal yang berakhir dengan kadens. Frasa yang terdengar mirip membuat musik menyatu dan mudah diingat; frasa yang berbeda memberinya variasi dan kontras.</p>
      <p>Frasa dibandingkan menurut melodinya dan dilabeli dengan huruf kecil:</p>
      <ul>
        <li><b>a a</b>: sebuah frasa dan pengulangan harfiahnya.</li>
        <li><b>a a′</b> (“a aksen”): sebuah frasa dan pengulangan yang divariasikan, biasanya awal yang sama dengan akhir yang berubah.</li>
        <li><b>a b</b>: dua frasa yang kontras secara melodis.</li>
      </ul>
      ${phrases(M.ROW.slice(0, 2), "Frasa a, lalu a aksen: birama pertama yang sama, akhir yang baru")}
      ${phrases(M.ROW.slice(2), "Frasa b, lalu a lagi")}
      <p>Keempat frasa pada figur berlabel ${M.ROW_L.map(l => `<i>${l}</i>`).join(' ')}. Frasa 2 dimulai seperti frasa 1 tetapi berakhir berbeda, jadi ia <i>a′</i>; frasa 3 memiliki melodi baru, <i>b</i>; frasa 4 mengulang frasa 1 persis, jadi ia <i>a</i> lagi.</p>
      <p>Huruf menggambarkan melodi. Dua frasa dapat berbagi melodi tetapi berakhir dengan kadens berbeda (a a′), atau berbagi kadens dan tetap a b.</p>`,
    cam: { target: [ST.letters, 0.6, 0], az: -2, el: 6, dist: 84 }, lit: 'ph1', look: {}, scene: 'letters',
    fig: "a, a′, b, a",
  },
  {
    kicker: '8.2', title: "Periode", sub: "anteseden dan konsekuen",
    body: `
      <p class="lede">Dua frasa dapat bergabung menjadi <b>periode</b>: yang pertama, <b>anteseden</b>, berakhir dengan kadens yang belum tuntas; yang kedua, <b>konsekuen</b>, menjawabnya dengan kadens yang tuntas.</p>
      <p>Seperti pertanyaan dan jawabannya, anteseden berhenti pada bunyi yang belum selesai, paling sering <b>kadens setengah</b> pada V, dan konsekuen beristirahat dengan kadens autentik, paling sering <b>kadens autentik sempurna</b>.</p>
      ${phrases(M.PARALLEL, "Periode dalam C mayor: anteseden berakhir pada V, kadens setengah; konsekuen berakhir V7 ke I, kadens autentik sempurna")}
      <p>Di sini anteseden berakhir pada V (${M.PHRASES.a.chords.slice(-2).join('–')}): sebuah ${M.CAD_NAME[M.cadence('a')]}. Konsekuen berakhir ${M.PHRASES.a2.chords.slice(-2).join('–')} dengan ${deg(1)} pada melodi: sebuah ${M.CAD_NAME[M.cadence('a2')]}. Kadens kedua lebih kuat daripada yang pertama, sehingga kedua frasa membentuk satu periode.</p>
      <p>Ujiannya adalah kadens. Jika kedua frasa berakhir tuntas, atau yang kedua berakhir lebih lemah daripada yang pertama, kedua frasa itu bukan periode.</p>
      <p>Pada figur, setiap frasa membawa kadensnya: biru untuk yang belum tuntas, merah untuk yang tuntas.</p>`,
    cam: { target: [ST.period, 4.0, 0], az: -2, el: 6, dist: 58 }, lit: 'parallel', look: {}, scene: 'period',
    fig: "Pertanyaan, lalu jawaban",
  },
  {
    kicker: '8.2', title: "Periode paralel dan kontras", sub: "bandingkan awalnya",
    body: `
      <p class="lede">Sebuah periode bersifat <b>paralel</b> bila kedua frasanya mirip secara melodis, dan <b>kontras</b> bila berbeda secara melodis.</p>
      <ul>
        <li>Dalam <b>periode paralel</b> konsekuen dimulai seperti anteseden, lalu berubah untuk mencapai kadens yang lebih kuat: <i>a a′</i>.</li>
        <li>Dalam <b>periode kontras</b> konsekuen memiliki melodi yang berbeda: <i>a b</i>.</li>
      </ul>
      ${phrases(M.CONTRAST, "Periode kontras: konsekuen dimulai dengan melodi baru dan berakhir dengan kadens autentik sempurna")}
      <p>Konsekuen ini dimulai pada A dan turun, sedangkan anteseden naik dari E ke C: melodi baru, jadi periodenya ${M.periodKind(M.CONTRAST)}. Kadensnya sama dengan periode paralel: ${M.cadence('a')}, lalu ${M.cadence('b')}.</p>
      <p>Dengarkan satu atau dua birama pertama setiap frasa: jika konsekuen dimulai dengan lagu anteseden, periodenya paralel. Akhirnya akan berbeda dalam kedua kasus, karena kadensnya harus berbeda.</p>`,
    cam: { target: [ST.period, -0.6, 0], az: -2, el: 6, dist: 70 }, lit: 'contrasting', look: {}, scene: 'period',
    fig: "Paralel di atas, kontras di bawah",
  },
  {
    kicker: '8.2', title: "Kelompok frasa dan periode ganda", sub: "ketika frasa-frasa saling berkaitan tetapi bukan satu periode",
    body: `
      <p class="lede">Tidak setiap pasangan atau kumpulan frasa adalah periode. Pengelompokan yang lebih besar dinamai dengan ujian yang sama, yaitu kekuatan kadens.</p>
      <ul>
        <li><b>Kelompok frasa</b> adalah tiga frasa atau lebih yang saling berkaitan tetapi tidak berpasangan sebagai anteseden dan konsekuen: sering beberapa kadens yang belum tuntas sebelum satu kadens tuntas di akhir.</li>
        <li><b>Periode ganda</b> adalah empat frasa dalam dua pasangan, ketika kadens yang mengakhiri frasa kedua lebih lemah daripada yang mengakhiri frasa keempat: keseluruhannya adalah periode yang terdiri atas dua bagian berfrasa dua.</li>
        <li>Dua frasa yang sama-sama berakhir tuntas adalah <b>pasangan frasa</b>, bukan periode: yang pertama tidak mengajukan pertanyaan.</li>
      </ul>
      ${phrases(M.GROUP, "Tiga frasa: kadens setengah, kadens setengah, kadens autentik sempurna")}
      <p>Ketiga frasa ini berakhir dengan ${M.GROUP.map(k => M.cadence(k)).join(', ')}: dua akhiran yang belum tuntas, lalu satu kadens tuntas. Berlabel ${M.GROUP_L.map(l => `<i>${l}</i>`).join(' ')}, dan bersama-sama membentuk kelompok frasa.</p>
      <p>Buku teks berbeda dalam beberapa nama ini; ujian meminta kamu mengenali periode (paralel dan kontras) serta huruf a, a′, b.</p>`,
    cam: { target: [ST.group, 0.6, 0], az: -2, el: 6, dist: 74 }, lit: 'group', look: {}, scene: 'group',
    fig: "Tiga frasa, satu kesimpulan",
  },
  {
    kicker: '8.3', title: "Bagian-bagian sebuah lagu", sub: "pengantar, bait, refren, refrain, interlude, jembatan",
    body: `
      <p class="lede">Karya yang lebih panjang dibangun dari bagian-bagian, dan yang umum memiliki nama. Dalam ujian, nama-nama ini menunjuk kamu ke suatu tempat dalam kutipan (“pada jembatan…”); kamu tidak akan diminta melabeli bagian sendiri.</p>
      <ul>
        <li><b>Pengantar</b>: bagian pembuka sebelum materi utama, yang menetapkan tonalitas, tempo, dan suasana.</li>
        <li><b>Bait</b> (verse): bagian yang musiknya kembali dengan kata-kata baru setiap kali.</li>
        <li><b>Refren</b> (chorus): bagian yang kembali dengan musik dan kata-kata yang sama, biasanya gagasan utama lagu.</li>
        <li><b>Refrain</b>: satu atau dua baris teks dan musik yang kembali di akhir setiap bait; kata ini juga dipakai untuk seluruh refren.</li>
        <li><b>Interlude</b>: bagian di antara bagian-bagian utama, sering instrumental.</li>
        <li><b>Jembatan</b> (bridge): bagian yang kontras, biasanya terdengar sekali, yang mengantar kembali ke materi yang dikenal.</li>
      </ul>
      ${score({ clef: 'treble', time: '4/4', key: 'G', notes: "D4q G4q G4q A4q | B4q A4q G4q E4q | D4q E4q G4q A4q | B4h A4h | B4q D5q D5q B4q | G4w", over: ['verse', ...Array(13).fill(''), 'refrain'], play: true, bpm: 104, label: "Sebuah bait yang berakhir dengan refrain dua birama" })}
      <p>Lagu pada figur memiliki ${M.count(M.SONG, 'verse')} bait, ${M.count(M.SONG, 'chorus')} refren (biru: bagian yang kembali), sebuah interlude, sebuah jembatan, dan sebuah koda, ${M.bars(M.SONG)} birama seluruhnya; balok merah adalah bagian yang sedang diputar.</p>`,
    cam: { target: [ST.form, 2.0, 0], az: -2, el: 6, dist: 82 }, lit: 'song', look: {}, scene: 'form',
    fig: "Sebuah lagu, bagian demi bagian",
  },
  {
    kicker: '8.3', title: "Koda dan kodetta", sub: "akhiran sebuah bagian dan sebuah karya",
    body: `
      <p class="lede">Dua bagian menutup segalanya. <b>Koda</b> (Italia, “ekor”) mengakhiri seluruh karya atau satu gerakan; <b>kodetta</b> (“ekor kecil”) mengakhiri satu bagian di dalamnya.</p>
      <ul>
        <li><b>Kodetta</b> datang setelah kadens akhir sebuah bagian dan menegaskannya, sering dengan mengulang kadens atau menahan tonika, sebelum bagian berikutnya atau pengulangan.</li>
        <li><b>Koda</b> datang setelah bagian utama terakhir dan kadens struktural akhir karya. Ia bisa beberapa akor atau bagian yang panjang, tetapi tidak menambah bagian utama baru.</li>
      </ul>
      ${score({ key: M.KEY, time: '4/4', staves: [{ clef: 'treble', voices: [{ notes: `${M.PHRASES.a2.mel} | B4h C5h | B4h C5h | C5w` }] }, { clef: 'bass', voices: [{ notes: `${M.PHRASES.a2.bass} | G2h C3h | G2h C3h | C3w` }] }],
        under: ['I', '', '', '', 'V7', '', 'I', 'V', 'I', 'V', 'I', 'I'], over: ['', '', '', '', '', '', 'PAC', 'codetta'], play: true, bpm: 100, label: "Frasa yang berakhir dengan kadens autentik sempurna, lalu kodetta yang mengulang V ke I" })}
      <p>Frasa ditutup dengan kadens autentik sempurna; tiga birama sesudahnya tidak menambah apa pun yang baru, hanya mengulang V–I dan menetap pada tonika: sebuah kodetta.</p>
      <p>Lini masa bawah pada figur adalah karya dua bagian, ${M.PIECE.map(([n]) => n).join(', ')}: bagian A pertamanya berakhir dengan kodetta, dan kembalinya A diikuti sebuah koda, ${M.bars(M.PIECE)} birama seluruhnya.</p>`,
    cam: { target: [ST.form, -2.6, 0], az: -2, el: 6, dist: 74 }, lit: 'piece', look: {}, scene: 'form',
    fig: "Kodetta mengakhiri sebuah bagian; koda, mengakhiri karya",
  },
];

const cmp = key => s => { const a = M.cmpAt(s, key); return [['mode', `${sh(a.C.tonic)} ${N(a.m)}`], ["dibandingkan dengan", M.refName(a.m)], ["berbeda pada", M.altText(a.m) || "tidak ada derajat"], ['notes', T.scale(a.C.tonic, a.m).slice(0, 7).map(sh).join(' ')]]; };
const ph = (ks, ls) => () => [...ks.map((k, i) => [`frasa ${i + 1} (${ls[i]})`, M.CAD_NAME[M.cadence(k)]])];
export const PLATES = {
  whitekeys: { text: "Tuts putih memiliki dua nada setengah di tempat yang tetap, E–F dan B–C. Tuts mana pun yang kamu sebut tonika, nada setengah itu tetap di tempatnya, sehingga setiap tuts awal memberi pola langkah yang berbeda: modus yang berbeda.", facts: () => [["nada setengah", "E–F, B–C"], ["tuts putih per oktaf", '7']] },
  ladder: { text: "Delapan tuts putih dari setiap tonika: C Ionia, D Dorian, E Frigia, F Lidia, G Miksolidia, A Aeolia, B Lokria. Langkahnya berubah karena nada setengah jatuh pada derajat yang berbeda.", facts: s => { const a = M.ladderAt(s); return [['mode', `${sh(a.sc[0])} ${N(a.m)}`], ['steps', M.steps(a.sc).join(' ')], ['third', a.m && M.family(a.m)]]; } },
  brightRef: { text: "C mayor, acuan untuk modus dengan terts mayor: Ionia identik, Lidia menaikkan 4̂, Miksolidia menurunkan 7̂.", facts: () => [['notes', T.scale(M.BRIGHT.tonic, 'major').slice(0, 7).map(sh).join(' ')]] },
  brightMode: { text: "Modus terts mayor pada C, dengan derajat yang berbeda dari C mayor berwarna merah.", facts: cmp('bright') },
  darkRef: { text: "A minor natural (Aeolia), acuan untuk modus dengan terts minor: Dorian menaikkan 6̂, Frigia menurunkan 2̂, Lokria menurunkan 2̂ dan 5̂.", facts: () => [['notes', T.scale(M.DARK.tonic, 'natural').slice(0, 7).map(sh).join(' ')]] },
  darkMode: { text: "Modus terts minor pada A, dengan derajat yang berbeda dari A minor natural berwarna merah.", facts: cmp('dark') },
  melody: { text: "Melodi dimulai dan berakhir pada D (biru), tertsnya F (minor), dan B-nya natural (merah), 6̂ yang dinaikkan terhadap D minor: D Dorian.", facts: () => [['final', sh(M.FIND.tonic)], ['third', T.interval(M.FIND.tonic, 'F4').long], ["derajat penentu", "B♮, 6̂ dinaikkan"], ['mode', `D ${N(M.FIND_MODE[0])}`]] },
  ...Object.fromEntries(M.ROW.map((k, i) => [`ph${i}`, { text: "Sebuah frasa, melodinya digambar sebagai garis (lebih tinggi berarti nada lebih tinggi) dan kadensnya sebagai label di ujung. Hurufnya membandingkan melodinya dengan yang lain.", facts: () => [['letter', M.ROW_L[i]], ['cadence', M.CAD_NAME[M.cadence(k)]], ['chords', M.PHRASES[k].chords.join(' ')]] }])),
  parallel: { text: "Periode paralel: anteseden berakhir dengan kadens setengah, konsekuen dimulai dengan cara yang sama dan berakhir dengan kadens autentik sempurna.", facts: ph(M.PARALLEL, M.letters(M.PARALLEL)) },
  contrasting: { text: "Periode kontras: kadens yang sama, tetapi konsekuen memiliki melodi baru.", facts: ph(M.CONTRAST, M.letters(M.CONTRAST)) },
  group: { text: "Tiga frasa yang saling berkaitan, hanya kadens terakhir yang tuntas: kelompok frasa, bukan periode.", facts: ph(M.GROUP, M.GROUP_L) },
  song: { text: "Bentuk lagu: pengantar, bait dan refren dua kali (dengan interlude di antaranya), sebuah jembatan, refren terakhir, dan sebuah koda. Refren (biru) kembali dengan kata-kata dan musik yang sama.", facts: s => { const a = M.sectionAt(M.SONG, M.U(s, 'form')); return [['now', M.SONG[a.i][0]], ['measures', `${M.SONG[a.i][1]}`], ['total', `${M.bars(M.SONG)} measures`]]; } },
  piece: { text: "Karya dua bagian: A, ditutup oleh kodetta; B yang kontras; A lagi, ditutup oleh koda yang mengakhiri karya.", facts: s => { const a = M.sectionAt(M.PIECE, M.U(s, 'form')); return [['now', M.PIECE[a.i][0]], ['measures', `${M.PIECE[a.i][1]}`], ['total', `${M.bars(M.PIECE)} measures`]]; } },
};
