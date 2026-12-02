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
    kicker: "Bab 8", title: "Mod dan bentuk", sub: "tujuh mod; frasa, period dan seksyen sesebuah karya",
    body: `
      <p class="lede">Mainkan kekunci putih dari C ke C dan anda mendengar skala major. Mainkan kekunci yang sama dari D ke D dan anda mendengar sesuatu yang lain: semiton telah berpindah, jadi skala mempunyai bentuk dan bunyi yang berbeza.</p>
      <p>Tujuh skala itu, satu daripada setiap kekunci putih, ialah <b>mod</b>. Rajah ini membawa tonik menaiki kekunci putih: semiton (biru) kekal antara E–F dan B–C, tetapi ia jatuh antara darjah yang berbeza dalam setiap mod.</p>
      ${score({ clef: 'treble', notes: q(M.whiteScale('ionian')), under: ['1', '2', '3', '4', '5', '6', '7', '8'], play: true, bpm: 120, label: "C ke C pada kekunci putih: C Ionian, skala major" })}
      ${score({ clef: 'treble', notes: q(M.whiteScale('dorian')), under: ['1', '2', '3', '4', '5', '6', '7', '8'], play: true, bpm: 120, label: "D ke D pada kekunci putih: D Dorian" })}
      <p>Separuh kedua bab ini tentang <b>bentuk</b>: bagaimana frasa berkaitan antara satu sama lain (huruf a, a′, b), bagaimana dua frasa membentuk <b>period</b>, dan nama seksyen keseluruhan karya, dari pengenalan hingga koda.</p>
      <p>Peperiksaan menanyakan kedua-duanya dalam muzik yang didengar dan yang ditulis. Tekan <b>Main</b> pada setiap contoh, dan buka huraian dalam rajah untuk mendengarnya.</p>`,
    cam: { target: [ST.ladder - 0.6, 2.2, 0.6], az: -4, el: 20, dist: 66 }, lit: 'ladder', look: {}, scene: 'ladder',
    fig: "Tujuh tonik, satu set kekunci",
  },
  {
    kicker: '8.1', title: "Tujuh mod", sub: "Ionian, Dorian, Phrygian, Lydian, Mixolydian, Aeolian, Locrian",
    body: `
      <p class="lede"><b>Mod</b> ialah skala tujuh nota dengan corak tona penuh dan semiton tersendiri. Tujuh mod ialah tujuh cara memulakan skala kekunci putih.</p>
      ${tbl(['mode', "kekunci putih", 'steps', 'third'], M.MODES.map(m => [N(m), `${M.WHITE[M.MODES.indexOf(m)]} to ${M.WHITE[M.MODES.indexOf(m)]}`, M.steps(M.whiteScale(m)).join(' '), M.family(m)]))}
      <p>Dua yang biasa: <b>Ionian</b> ialah skala major dan <b>Aeolian</b> minor asli. Setiap mod mempunyai tepat dua semiton; yang berubah ialah darjah mana yang diselangi semiton itu.</p>
      <p>Dengar mod kekunci putih satu demi satu:</p>
      <p>${M.MODES.map(m => listen(q(M.whiteScale(m)), { bpm: 150, text: N(m) })).join(' ')}</p>
      <p>Mana-mana mod boleh bermula pada mana-mana pic. Mod pada tonik lain menggunakan nota skala major yang mana ia ialah darjah yang sama: Dorian ialah skala dari ${deg(2)} kunci major, jadi G Dorian mempunyai nota ${sh(M.parentMajor('G4', 'dorian') + '4')} major (satu flat), dan E Mixolydian, skala dari ${deg(5)}, mempunyai nota ${sh(M.parentMajor('E4', 'mixolydian') + '4')} major.</p>
      ${score({ clef: 'treble', notes: q(M.modeScale('G4', 'dorian')), play: true, bpm: 120, label: "G Dorian: G A B flat C D E F G" })}
      <p>Jadi tanda kunci sahaja tidak menamakan mod: satu flat boleh jadi F major, D minor, G Dorian atau mana-mana yang lain. Tonik yang menentukan.</p>`,
    cam: { target: [ST.ladder - 0.2, 1.0, 2.6], az: 0, el: 34, dist: 50 }, lit: 'whitekeys', look: {}, scene: 'ladder',
    fig: "Tonik mendaki; semiton kekal",
  },
  {
    kicker: '8.1', title: "Mod dengan ketiga major", sub: "Ionian, Lydian, Mixolydian, berbanding skala major",
    body: `
      <p class="lede">Tiga mod mempunyai ketiga major di atas tonik, jadi berbunyi major. Setiap satu paling mudah dipelajari sebagai skala major dengan paling banyak satu darjah diubah.</p>
      ${tbl(['mode', "berbanding major", `on ${sh(M.BRIGHT.tonic)}`], M.BRIGHT.modes.map(m => [N(m), M.altered(m).length ? altWords(m) : "sama", T.scale(M.BRIGHT.tonic, m).slice(0, 7).map(sh).join(' ')]))}
      <p><b>Lydian</b> menaikkan ${deg(4)}: dari tonik naik ke ${deg(4)} ialah keempat augmented, bunyi cerah yang terapung.</p>
      ${score({ clef: 'treble', notes: marked(M.BRIGHT.tonic, 'lydian'), play: true, bpm: 120, label: "C Lydian dengan darjah keempat yang dinaikkan, F sharp, berwarna merah" })}
      <p><b>Mixolydian</b> merendahkan ${deg(7)}: tiada nada pimpinan, dan kord pada ketujuh yang direndahkan (♭VII) sering bergerak terus ke I, bunyi lazim dalam muzik rakyat dan rock.</p>
      ${score({ clef: 'treble', notes: marked(M.BRIGHT.tonic, 'mixolydian'), play: true, bpm: 120, label: "C Mixolydian dengan darjah ketujuh yang direndahkan, B flat, berwarna merah" })}
      <p>Melodi dalam G Mixolydian: dengar F♮ di tempat G major mempunyai F♯.</p>
      ${score({ clef: 'treble', time: '4/4', notes: "G4q B4q D5q B4q | C5q E5q D5q B4q | A4q F4q! G4q A4q | F4q! D4q G4h", play: true, bpm: 104, label: "Melodi dalam G Mixolydian; F natural-nya berwarna merah" })}
      <p>Dalam rajah, paranada atas ialah C major dan yang bawah ialah mod itu; darjah yang berbeza berwarna merah, dan nota yang digantikannya biru.</p>`,
    cam: { target: [ST.bright - 0.8, 1.0, 0], az: -2, el: 6, dist: 62 }, lit: 'brightMode', look: {}, scene: 'bright',
    fig: "Lydian dan Mixolydian berbanding major",
  },
  {
    kicker: '8.1', title: "Mod dengan ketiga minor", sub: "Aeolian, Dorian, Phrygian, Locrian, berbanding minor asli",
    body: `
      <p class="lede">Empat mod mempunyai ketiga minor di atas tonik dan berbunyi minor. Bandingkan setiap satu dengan skala minor asli (Aeolian) pada tonik yang sama.</p>
      ${tbl(['mode', "berbanding minor asli", `on ${sh(M.DARK.tonic)}`], M.DARK.modes.map(m => [N(m), M.altered(m).length ? altWords(m) : "sama", T.scale(M.DARK.tonic, m).slice(0, 7).map(sh).join(' ')]))}
      <p><b>Dorian</b> menaikkan ${deg(6)}: skala minor dengan keenam major, lebih cerah daripada minor asli.</p>
      ${score({ clef: 'treble', notes: marked(M.DARK.tonic, 'dorian'), play: true, bpm: 120, label: "A Dorian dengan darjah keenam yang dinaikkan, F sharp, berwarna merah" })}
      <p><b>Phrygian</b> merendahkan ${deg(2)}: satu semiton tepat di atas tonik, bunyi gelap yang didengar dalam banyak muzik Sepanyol dan flamenco.</p>
      ${score({ clef: 'treble', notes: marked(M.DARK.tonic, 'phrygian'), play: true, bpm: 120, label: "A Phrygian dengan darjah kedua yang direndahkan, B flat, berwarna merah" })}
      <p><b>Locrian</b> merendahkan kedua-dua ${deg(2)} dan ${deg(5)}. Triad toniknya diminished, jadi ia mod yang paling tidak mantap dan paling jarang dalam muzik sebenar.</p>
      ${score({ clef: 'treble', notes: marked(M.DARK.tonic, 'locrian'), play: true, bpm: 120, label: "A Locrian dengan darjah kedua dan kelima yang direndahkan, B flat dan E flat, berwarna merah" })}
      <p>Disusun dari yang paling cerah ke yang paling gelap, setiap mod merendahkan satu lagi darjah: ${M.BY_BRIGHT.map(N).join(', ')}.</p>`,
    cam: { target: [ST.dark - 0.8, 1.0, 0], az: -2, el: 6, dist: 62 }, lit: 'darkMode', look: {}, scene: 'dark',
    fig: "Dorian, Phrygian, Locrian berbanding minor",
  },
  {
    kicker: '8.1', title: "Menamakan mod sesebuah melodi", sub: "tonik, ketiga, darjah penentu",
    body: `
      <p class="lede">Untuk menamakan mod sesuatu petikan, didengar atau ditulis, cari tiga perkara mengikut urutan.</p>
      <ol>
        <li><b>Tonik.</b> Pic tempat melodi mereda: biasanya nota terakhirnya, selalunya yang pertama, dan yang terus dikembalinya.</li>
        <li><b>Ketiga.</b> Ketiga major di atas tonik bermaksud Ionian, Lydian atau Mixolydian; ketiga minor, Aeolian, Dorian, Phrygian atau Locrian.</li>
        <li><b>Darjah penentu.</b> Bandingkan dengan major selari atau minor asli: ${deg(4)} yang dinaikkan ialah Lydian, ${deg(7)} yang direndahkan Mixolydian, ${deg(6)} yang dinaikkan Dorian, ${deg(2)} yang direndahkan Phrygian.</li>
      </ol>
      ${score({ clef: 'treble', time: '4/4', notes: M.FIND.notes.split(' ').map(t => t === '|' ? t : M.degOf(parseVoice(t)[0].notes[0], M.FIND.tonic) === 6 ? t + '!' : t).join(' '), under: M.FIND_NOTES.map(n => `${M.degOf(n, M.FIND.tonic)}`), play: true, bpm: 100, label: "Melodi pada D dengan B natural berwarna merah" })}
      <p>Melodi ini bermula dan berakhir pada D, dan D–F ialah ketiga minor: mod minor. D minor asli akan mempunyai B♭; di sini setiap B natural (merah), ${deg(6)} yang dinaikkan. Modnya ialah D ${N(M.FIND_MODE[0])}.</p>
      <p>Perhatikan tanda kunci: muzik modal sering ditulis dengan tanda kunci skala major yang notanya digunakan, atau dengan tanda kunci major atau minor biasa tonik dan aksiden. Dalam kedua-dua cara, tonik dan darjah yang menentukan, bukan tanda kunci.</p>
      ${score({ clef: 'treble', key: 'F', time: '3/4', notes: "G4q A4q Bb4q | D5h C5q | Bb4q A4q F4q | G4h.", play: true, bpm: 96, label: "Melodi dengan satu flat yang berpusat pada G: G Dorian" })}
      <p>Satu flat, tetapi melodi berpusat pada G dan berakhir di situ, dengan B♭ (ketiga minor) dan E♮ (${deg(6)} yang dinaikkan terhadap G minor): G Dorian.</p>`,
    cam: { target: [ST.find + 0.4, 1.6, 0], az: -2, el: 6, dist: 70 }, lit: 'melody', look: {}, scene: 'find',
    fig: "Cari final, kemudian nota penentu",
  },
  {
    kicker: '8.2', title: "Frasa dan hurufnya", sub: "a a, a a′, a b",
    body: `
      <p class="lede"><b>Frasa</b> ialah buah fikiran muzik yang berakhir dengan kadens. Frasa yang berbunyi serupa menjadikan muzik padu dan mudah diingati; frasa yang berbeza memberinya kepelbagaian dan kontras.</p>
      <p>Frasa dibandingkan melalui melodinya dan dilabel dengan huruf kecil:</p>
      <ul>
        <li><b>a a</b>: frasa dan ulangannya secara harfiah.</li>
        <li><b>a a′</b> (“a prime”): frasa dan ulangan yang diubah, biasanya permulaan yang sama dengan pengakhiran yang berubah.</li>
        <li><b>a b</b>: dua frasa yang kontras secara melodi.</li>
      </ul>
      ${phrases(M.ROW.slice(0, 2), "Frasa a, kemudian a prime: birai pertama yang sama, pengakhiran baharu")}
      ${phrases(M.ROW.slice(2), "Frasa b, kemudian a sekali lagi")}
      <p>Empat frasa dalam rajah berhuruf ${M.ROW_L.map(l => `<i>${l}</i>`).join(' ')}. Frasa 2 bermula seperti frasa 1 tetapi berakhir berbeza, jadi ia <i>a′</i>; frasa 3 mempunyai melodi baharu, <i>b</i>; frasa 4 mengulang frasa 1 dengan tepat, jadi ia <i>a</i> semula.</p>
      <p>Huruf menerangkan melodi. Dua frasa boleh berkongsi melodi tetapi berakhir dengan kadens berbeza (a a′), atau berkongsi kadens dan masih a b.</p>`,
    cam: { target: [ST.letters, 0.6, 0], az: -2, el: 6, dist: 84 }, lit: 'ph1', look: {}, scene: 'letters',
    fig: "a, a′, b, a",
  },
  {
    kicker: '8.2', title: "Period", sub: "anteseden dan konsekuen",
    body: `
      <p class="lede">Dua frasa boleh bergabung menjadi <b>period</b>: yang pertama, <b>anteseden</b>, berakhir dengan kadens tidak muktamad; yang kedua, <b>konsekuen</b>, menjawabnya dengan kadens muktamad.</p>
      <p>Seperti soalan dan jawapannya, anteseden berhenti pada bunyi yang belum selesai, selalunya <b>kadens separuh</b> pada V, dan konsekuen berehat dengan kadens autentik, selalunya <b>kadens autentik sempurna</b>.</p>
      ${phrases(M.PARALLEL, "Period dalam C major: anteseden berakhir pada V, kadens separuh; konsekuen berakhir V7 ke I, kadens autentik sempurna")}
      <p>Di sini anteseden berakhir pada V (${M.PHRASES.a.chords.slice(-2).join('–')}): ${M.CAD_NAME[M.cadence('a')]}. Konsekuen berakhir ${M.PHRASES.a2.chords.slice(-2).join('–')} dengan ${deg(1)} dalam melodi: ${M.CAD_NAME[M.cadence('a2')]}. Kadens kedua lebih kuat daripada yang pertama, jadi kedua-dua frasa membentuk satu period.</p>
      <p>Ujiannya ialah kadens. Jika kedua-dua frasa berakhir secara muktamad, atau yang kedua berakhir lebih lemah daripada yang pertama, kedua-dua frasa itu bukan period.</p>
      <p>Dalam rajah setiap frasa membawa kadensnya: biru untuk tidak muktamad, merah untuk muktamad.</p>`,
    cam: { target: [ST.period, 4.0, 0], az: -2, el: 6, dist: 58 }, lit: 'parallel', look: {}, scene: 'period',
    fig: "Soalan, kemudian jawapan",
  },
  {
    kicker: '8.2', title: "Period selari dan kontras", sub: "bandingkan permulaannya",
    body: `
      <p class="lede">Period adalah <b>selari</b> apabila kedua-dua frasanya serupa secara melodi, dan <b>kontras</b> apabila berbeza secara melodi.</p>
      <ul>
        <li>Dalam <b>period selari</b> konsekuen bermula seperti anteseden, kemudian berubah untuk mencapai kadens yang lebih kuat: <i>a a′</i>.</li>
        <li>Dalam <b>period kontras</b> konsekuen mempunyai melodi yang berbeza: <i>a b</i>.</li>
      </ul>
      ${phrases(M.CONTRAST, "Period kontras: konsekuen bermula dengan melodi baharu dan berakhir dengan kadens autentik sempurna")}
      <p>Konsekuen ini bermula pada A dan jatuh, di tempat anteseden naik dari E ke C: melodi baharu, jadi period ini ${M.periodKind(M.CONTRAST)}. Kadensnya sama dengan period selari: ${M.cadence('a')}, kemudian ${M.cadence('b')}.</p>
      <p>Dengar satu atau dua birai pertama setiap frasa: jika konsekuen bermula dengan lagu anteseden, period itu selari. Pengakhirannya akan berbeza dalam kedua-dua kes, kerana kadens mestilah begitu.</p>`,
    cam: { target: [ST.period, -0.6, 0], az: -2, el: 6, dist: 70 }, lit: 'contrasting', look: {}, scene: 'period',
    fig: "Selari di atas, kontras di bawah",
  },
  {
    kicker: '8.2', title: "Kumpulan frasa dan period berganda", sub: "apabila frasa saling berkaitan tetapi bukan satu period",
    body: `
      <p class="lede">Bukan setiap pasangan atau set frasa ialah period. Kumpulan yang lebih besar dinamakan dengan ujian yang sama, kekuatan kadens.</p>
      <ul>
        <li><b>Kumpulan frasa</b> ialah tiga atau lebih frasa yang saling berkaitan tetapi tidak berpasangan sebagai anteseden dan konsekuen: selalunya beberapa kadens tidak muktamad sebelum satu kadens muktamad di hujung.</li>
        <li><b>Period berganda</b> ialah empat frasa dalam dua pasangan, tempat kadens yang mengakhiri frasa kedua lebih lemah daripada yang mengakhiri frasa keempat: keseluruhannya ialah period yang terdiri daripada separuh dua frasa.</li>
        <li>Dua frasa yang kedua-duanya berakhir secara muktamad ialah <b>pasangan frasa</b>, bukan period: yang pertama tidak bertanya soalan.</li>
      </ul>
      ${phrases(M.GROUP, "Tiga frasa: kadens separuh, kadens separuh, kadens autentik sempurna")}
      <p>Tiga frasa ini berakhir dengan ${M.GROUP.map(k => M.cadence(k)).join(', ')}: dua pengakhiran tidak muktamad, kemudian satu kadens muktamad. Ia berhuruf ${M.GROUP_L.map(l => `<i>${l}</i>`).join(' ')}, dan bersama-sama membentuk kumpulan frasa.</p>
      <p>Buku teks berbeza pendapat tentang sebahagian nama ini; peperiksaan meminta anda mengenal pasti period (selari dan kontras) dan huruf a, a′, b.</p>`,
    cam: { target: [ST.group, 0.6, 0], az: -2, el: 6, dist: 74 }, lit: 'group', look: {}, scene: 'group',
    fig: "Tiga frasa, satu kesimpulan",
  },
  {
    kicker: '8.3', title: "Seksyen sesebuah lagu", sub: "pengenalan, rangkap, korus, refrain, interlud, jambatan",
    body: `
      <p class="lede">Karya yang lebih panjang dibina daripada seksyen, dan yang lazim mempunyai nama. Dalam peperiksaan, nama-nama ini menunjuk anda ke suatu tempat dalam petikan (“dalam jambatan…”); anda tidak akan diminta melabel seksyen sendiri.</p>
      <ul>
        <li><b>Pengenalan</b>: petikan pembukaan sebelum bahan utama, menetapkan kunci, tempo dan suasana.</li>
        <li><b>Rangkap</b>: seksyen yang muziknya kembali dengan kata-kata baharu setiap kali.</li>
        <li><b>Korus</b>: seksyen yang kembali dengan muzik dan kata-kata yang sama, biasanya idea utama lagu.</li>
        <li><b>Refrain</b>: satu atau dua baris teks dan muzik yang kembali di hujung setiap rangkap; perkataan ini juga digunakan untuk seluruh korus.</li>
        <li><b>Interlud</b>: petikan antara seksyen utama, selalunya instrumental.</li>
        <li><b>Jambatan</b>: seksyen yang kontras, biasanya didengar sekali, yang membawa kembali kepada bahan yang biasa.</li>
      </ul>
      ${score({ clef: 'treble', time: '4/4', key: 'G', notes: "D4q G4q G4q A4q | B4q A4q G4q E4q | D4q E4q G4q A4q | B4h A4h | B4q D5q D5q B4q | G4w", over: ['verse', ...Array(13).fill(''), 'refrain'], play: true, bpm: 104, label: "Rangkap yang berakhir dengan refrain dua birai" })}
      <p>Lagu dalam rajah mempunyai ${M.count(M.SONG, 'verse')} rangkap, ${M.count(M.SONG, 'chorus')} korus (biru: seksyen yang kembali), interlud, jambatan dan koda, ${M.bars(M.SONG)} birai kesemuanya; blok merah ialah seksyen yang sedang dimainkan.</p>`,
    cam: { target: [ST.form, 2.0, 0], az: -2, el: 6, dist: 82 }, lit: 'song', look: {}, scene: 'form',
    fig: "Lagu, seksyen demi seksyen",
  },
  {
    kicker: '8.3', title: "Koda dan kodeta", sub: "pengakhiran sesuatu seksyen dan sesebuah karya",
    body: `
      <p class="lede">Dua seksyen menutup sesuatu. <b>Koda</b> (Itali, “ekor”) mengakhiri seluruh karya atau pergerakan; <b>kodeta</b> (“ekor kecil”) mengakhiri satu seksyen di dalamnya.</p>
      <ul>
        <li><b>Kodeta</b> datang selepas kadens akhir sesuatu seksyen dan mengesahkannya, selalunya dengan mengulang kadens atau menahan tonik, sebelum seksyen seterusnya atau ulangan.</li>
        <li><b>Koda</b> datang selepas seksyen utama terakhir dan kadens struktur akhir karya. Ia boleh berupa beberapa kord atau petikan panjang, tetapi tidak menambah seksyen utama baharu.</li>
      </ul>
      ${score({ key: M.KEY, time: '4/4', staves: [{ clef: 'treble', voices: [{ notes: `${M.PHRASES.a2.mel} | B4h C5h | B4h C5h | C5w` }] }, { clef: 'bass', voices: [{ notes: `${M.PHRASES.a2.bass} | G2h C3h | G2h C3h | C3w` }] }],
        under: ['I', '', '', '', 'V7', '', 'I', 'V', 'I', 'V', 'I', 'I'], over: ['', '', '', '', '', '', 'PAC', 'codetta'], play: true, bpm: 100, label: "Frasa yang berakhir dengan kadens autentik sempurna, kemudian kodeta yang mengulang V ke I" })}
      <p>Frasa ditutup dengan kadens autentik sempurna; tiga birai selepasnya tidak menambah apa-apa yang baharu, ia hanya mengulang V–I dan mereda pada tonik: kodeta.</p>
      <p>Garis masa bawah dalam rajah ialah karya dua seksyen, ${M.PIECE.map(([n]) => n).join(', ')}: seksyen A pertamanya berakhir dengan kodeta, dan kembalinya A diikuti oleh koda, ${M.bars(M.PIECE)} birai kesemuanya.</p>`,
    cam: { target: [ST.form, -2.6, 0], az: -2, el: 6, dist: 74 }, lit: 'piece', look: {}, scene: 'form',
    fig: "Kodeta mengakhiri seksyen; koda mengakhiri karya",
  },
];

const cmp = key => s => { const a = M.cmpAt(s, key); return [['mode', `${sh(a.C.tonic)} ${N(a.m)}`], ["berbanding", M.refName(a.m)], ["berbeza pada", M.altText(a.m) || "tiada darjah"], ['notes', T.scale(a.C.tonic, a.m).slice(0, 7).map(sh).join(' ')]]; };
const ph = (ks, ls) => () => [...ks.map((k, i) => [`frasa ${i + 1} (${ls[i]})`, M.CAD_NAME[M.cadence(k)]])];
export const PLATES = {
  whitekeys: { text: "Kekunci putih mempunyai dua semiton pada tempat tetap, E–F dan B–C. Kekunci mana pun yang anda panggil tonik, semiton itu kekal di tempatnya, jadi setiap kekunci permulaan memberi corak langkah yang berbeza: mod yang berbeza.", facts: () => [["semiton", "E–F, B–C"], ["kekunci putih setiap oktaf", '7']] },
  ladder: { text: "Lapan kekunci putih dari setiap tonik: C Ionian, D Dorian, E Phrygian, F Lydian, G Mixolydian, A Aeolian, B Locrian. Langkah berubah kerana semiton jatuh pada darjah yang berbeza.", facts: s => { const a = M.ladderAt(s); return [['mode', `${sh(a.sc[0])} ${N(a.m)}`], ['steps', M.steps(a.sc).join(' ')], ['third', a.m && M.family(a.m)]]; } },
  brightRef: { text: "C major, rujukan bagi mod dengan ketiga major: Ionian sama, Lydian menaikkan 4̂, Mixolydian merendahkan 7̂.", facts: () => [['notes', T.scale(M.BRIGHT.tonic, 'major').slice(0, 7).map(sh).join(' ')]] },
  brightMode: { text: "Mod ketiga major pada C, dengan darjah yang berbeza daripada C major berwarna merah.", facts: cmp('bright') },
  darkRef: { text: "A minor asli (Aeolian), rujukan bagi mod dengan ketiga minor: Dorian menaikkan 6̂, Phrygian merendahkan 2̂, Locrian merendahkan 2̂ dan 5̂.", facts: () => [['notes', T.scale(M.DARK.tonic, 'natural').slice(0, 7).map(sh).join(' ')]] },
  darkMode: { text: "Mod ketiga minor pada A, dengan darjah yang berbeza daripada A minor asli berwarna merah.", facts: cmp('dark') },
  melody: { text: "Melodi bermula dan berakhir pada D (biru), ketiganya F (minor), dan B-nya natural (merah), 6̂ yang dinaikkan terhadap D minor: D Dorian.", facts: () => [['final', sh(M.FIND.tonic)], ['third', T.interval(M.FIND.tonic, 'F4').long], ["darjah penentu", "B♮, 6̂ dinaikkan"], ['mode', `D ${N(M.FIND_MODE[0])}`]] },
  ...Object.fromEntries(M.ROW.map((k, i) => [`ph${i}`, { text: "Satu frasa, melodinya dilukis sebagai garis (lebih tinggi bermaksud pic lebih tinggi) dan kadensnya sebagai tag di hujung. Hurufnya membandingkan melodinya dengan yang lain.", facts: () => [['letter', M.ROW_L[i]], ['cadence', M.CAD_NAME[M.cadence(k)]], ['chords', M.PHRASES[k].chords.join(' ')]] }])),
  parallel: { text: "Period selari: anteseden berakhir dengan kadens separuh, konsekuen bermula dengan cara yang sama dan berakhir dengan kadens autentik sempurna.", facts: ph(M.PARALLEL, M.letters(M.PARALLEL)) },
  contrasting: { text: "Period kontras: kadens yang sama, tetapi konsekuen mempunyai melodi baharu.", facts: ph(M.CONTRAST, M.letters(M.CONTRAST)) },
  group: { text: "Tiga frasa yang saling berkaitan, dengan hanya kadens terakhir yang muktamad: kumpulan frasa, bukan period.", facts: ph(M.GROUP, M.GROUP_L) },
  song: { text: "Bentuk lagu: pengenalan, rangkap dan korus dua kali (dengan interlud di antara), jambatan, korus terakhir dan koda. Korus (biru) kembali dengan kata-kata dan muzik yang sama.", facts: s => { const a = M.sectionAt(M.SONG, M.U(s, 'form')); return [['now', M.SONG[a.i][0]], ['measures', `${M.SONG[a.i][1]}`], ['total', `${M.bars(M.SONG)} measures`]]; } },
  piece: { text: "Karya dua seksyen: A, ditutup dengan kodeta; B yang kontras; A sekali lagi, ditutup dengan koda yang mengakhiri karya.", facts: s => { const a = M.sectionAt(M.PIECE, M.U(s, 'form')); return [['now', M.PIECE[a.i][0]], ['measures', `${M.PIECE[a.i][1]}`], ['total', `${M.bars(M.PIECE)} measures`]]; } },
};
