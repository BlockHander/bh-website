// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Notes, intervals, keys and rhythms come from model.js (and ../theory.js); every score is drawn by ../score.js
// and plays. Melodies are our own unless named.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';
import { tex } from '../engine/tex.js';

const { T } = M;
const deg = n => tex.inline(`\\hat{${n}}`);                          // scale degree: 1̂
const degs = ns => ns.map(deg).join(', ');
const q = (ns, d = 'q') => ns.map(n => n + d).join(' ');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sh = n => T.show(n, false);
const kn = k => T.keyName(k);
const ws = ns => M.steps(ns).map(x => x === 1 ? 'H' : x === 2 ? 'W' : 'W+H');
const nat = T.scale(M.MINOR_TONIC, 'natural'), harm = T.scale(M.MINOR_TONIC, 'harmonic'), mel = T.scale(M.MINOR_TONIC, 'melodic');
const dMaj = T.scale('D4', 'major');
const lowered = dMaj.map((n, i) => n !== nat[i] ? i + 1 : 0).filter(Boolean);       // 3, 6, 7
const IV = M.IVL_SHOW;
const ivRow = v => [`${sh(M.IVL_LOW)}–${sh(v.hi)}`, `<b>${v.iv}</b>`, M.longIv(v.iv), `${M.letters(M.IVL_LOW, v.hi)}`, `${M.halfSteps(M.IVL_LOW, v.hi)}`];
const cl = M.TRANSPOSERS[0];

export const PAGES = [
  {
    kicker: "Bab 2", title: "Asas muzik II", sub: "kunci minor, selang, melodi, timbre, tekstur dan alat irama",
    body: `
      <p class="lede">Bab 1 membina skala major daripada tona penuh dan semiton. Bab ini menambah mod minor, mengukur jarak antara mana-mana dua pic dengan tepat, kemudian mendengar bagaimana muzik dibuat: melodinya, alat-alatnya, lapisannya, dan irama yang menarik melawan meter.</p>
      <p>Rajah ini memainkan melodi pendek dalam D minor. Setiap pergerakan dari satu nota ke nota seterusnya ialah <b>selang</b>, dinamakan mengikut saiz dan kualitinya: ${M.OPEN_IV.slice(0, 3).map(iv => `${iv} (${M.longIv(iv)})`).join(', ')} dan seterusnya.</p>
      ${score({ clef: 'treble', key: M.MINOR_KEY, time: '4/4', notes: `${q(M.OPEN_MEL.slice(0, 4))} | ${q(M.OPEN_MEL.slice(4, 8))} | ${M.OPEN_MEL[8]}h ${M.OPEN_MEL[9]}h`, over: ['', ...M.OPEN_IV], play: true, bpm: 96, label: "Melodi dalam D minor dengan selang antara setiap pasangan nota ditulis di atas" })}
      <p>Bab ini merangkumi skala dan kunci minor, bagaimana kunci berkait, skala lain, selang dan penyongsangannya, alat transposisi, timbre, melodi, tekstur, dan alat irama seperti sinkopasi dan hemiola. Peperiksaan meminta anda mendengar semua ini serta membacanya, jadi setiap contoh dimainkan.</p>`,
    cam: { target: [ST.open + 0.4, 2.2, 0], az: -6, el: 16, dist: 56 }, lit: 'omel', look: {}, scene: 'open',
    fig: "Melodi, selang demi selang",
  },
  {
    kicker: '2.1', title: "Skala minor asli", sub: "W H W W H W W; tanda kunci minor",
    body: `
      <p class="lede">Skala minor ialah lapan nota dari tonik hingga oktafnya, setiap huruf digunakan sekali, seperti skala major, tetapi dengan corak langkah yang berbeza. Bentuk asasnya ialah skala <b>minor asli</b>.</p>
      ${tex(ws(nat).join('\\;'))}
      <p>Semitonnya jatuh antara ${deg(2)} dan ${deg(3)}, dan antara ${deg(5)} dan ${deg(6)}. Berbanding skala major pada tonik yang sama, minor asli merendahkan ${degs(lowered)} satu semiton: D major mempunyai ${dMaj.map(sh).join(' ')}; D minor mempunyai ${nat.map(sh).join(' ')}.</p>
      ${score({ clef: 'treble', key: M.MINOR_KEY, notes: q(nat), under: nat.map((_, i) => `${i % 7 + 1}`), play: true, bpm: 120, label: "Skala minor asli D, satu flat dalam tanda kunci" })}
      <p>Darjah skala mengekalkan namanya (tonik, supertonik, median …), dengan satu perubahan: dalam minor asli ${deg(7)} terletak satu tona penuh di bawah tonik, jadi ia ialah <b>subtonik</b>, bukan nada pimpinan.</p>
      <p>Setiap kunci minor menggunakan tanda kunci yang diperlukan skala minor aslinya: D minor mempunyai ${M.sigText('d')} (B♭), C minor ${M.sigText('c')}, E minor ${M.sigText('e')}. Dengar perbezaan yang dibuat oleh ${deg(3)} yang direndahkan:</p>
      ${listen(`${q(dMaj.slice(0, 5))} D4h`, { bpm: 110, text: "D major: 1 2 3 4 5 1" })} ${listen(`${q(nat.slice(0, 5))} D4h`, { bpm: 110, text: "D minor: 1 2 3 4 5 1" })}`,
    cam: { target: [ST.minor, 1.8, 0], az: -4, el: 16, dist: 66 }, lit: 'mscale', look: {}, scene: 'minor',
    fig: "D minor, tiga bentuk",
  },
  {
    kicker: '2.1', title: "Minor harmonik dan melodik", sub: "menaikkan 7̂, serta 6̂ dan 7̂, untuk nada pimpinan",
    body: `
      <p class="lede">Muzik dalam kunci minor sering meminjam nada pimpinan skala major. Dua bentuk ubahan minor asli melakukan ini, dan melodi menggunakan ketiga-tiga bentuk.</p>
      <ul>
        <li><b>Minor harmonik</b> menaikkan ${deg(7)} satu semiton (dalam D minor, C kepada C♯). ${deg(7)} yang dinaikkan ialah nada pimpinan, ${M.longIv(M.LT('harmonic'))} di bawah tonik. Antara ${deg(6)} dan ${deg(7)} ia meninggalkan <b>kedua augmented</b> (B♭–C♯, ${M.halfSteps('Bb4', 'C#5')} semiton), bunyi ciri skala itu.</li>
        <li><b>Minor melodik</b> menaikkan kedua-dua ${deg(6)} dan ${deg(7)} semasa naik (B♮ dan C♯), melicinkan kedua augmented; semasa turun ia kembali kepada minor asli (C♮, B♭), kerana garis menurun tidak memerlukan nada pimpinan.</li>
      </ul>
      ${score({ clef: 'treble', key: M.MINOR_KEY, notes: q(harm), under: ws(harm).concat('').map((w, i) => i ? ws(harm)[i - 1] : ''), play: true, bpm: 120, label: "D minor harmonik dengan langkahnya; kedua augmented antara B flat dan C sharp" })}
      ${score({ clef: 'treble', key: M.MINOR_KEY, notes: q(M.formNotes('melodic')), play: true, bpm: 132, label: "D minor melodik menaik dengan B natural dan C sharp, menurun dengan C natural dan B flat" })}
      <p>Nota yang dinaikkan ditulis sebagai aksiden dalam muzik; tanda kunci kekal sebagai minor asli. Rajah ini memainkan D minor dalam setiap bentuk, naik dan turun, dengan nota yang dinaikkan berwarna biru.</p>
      ${tbl(['form', 'up', 'down'], [['natural', T.scale(M.MINOR_TONIC, 'natural').map(sh).join(' '), "sama"], ['harmonic', harm.map(sh).join(' '), "sama"], ['melodic', mel.map(sh).join(' '), nat.slice().reverse().map(sh).join(' ')]])}`,
    cam: { target: [ST.minor + 0.6, 1.2, 0.6], az: 6, el: 24, dist: 58 }, lit: 'mkb', look: {}, scene: 'minor',
    fig: "Asli, harmonik, melodik",
  },
  {
    kicker: '2.2', title: "Kunci relatif", sub: "satu tanda kunci, satu kunci major dan satu kunci minor",
    body: `
      <p class="lede">Setiap tanda kunci melayani dua kunci: kunci major dan <b>minor relatifnya</b>. Keduanya berkongsi ketujuh-tujuh nota tetapi mempunyai tonik berbeza. D major dan B minor kedua-duanya mempunyai dua sharp; tonik mereka ialah D dan B.</p>
      <p>Tonik minor relatif ialah ${deg(6)} skala major, satu ketiga minor di bawah tonik major. Rajah ini memainkan G major kemudian E minor: tujuh kekunci yang sama, satu sharp, tetapi nota asal yang berbeza.</p>
      ${score({ clef: 'treble', key: M.REL_MAJOR, time: '4/4', notes: "G4q B4q D5q B4q | C5q A4q F#4q A4q | G4h. rq", play: true, bpm: 100, label: "Frasa dalam G major: satu sharp, berakhir pada G" })}
      ${score({ clef: 'treble', key: M.REL_MINOR, time: '4/4', notes: "E4q G4q B4q G4q | A4q F#4q D#4q F#4q | E4h. rq", play: true, bpm: 100, label: "Frasa dalam E minor: satu sharp yang sama, D sharp yang dinaikkan, berakhir pada E" })}
      <p>Jadi tanda kunci sahaja tidak menamakan kunci. Lihat tempat muzik itu mereda, terutamanya nota dan kord pertama serta terakhirnya, dan untuk ${deg(7)} yang dinaikkan dalam kunci minor: D♯ dalam karya satu sharp menunjuk kepada E minor.</p>
      ${tbl(['signature', ...[0, 1, 2, 3, 4].map(n => n ? `${n}♯` : 'none'), ...[1, 2, 3, 4].map(n => `${n}♭`)], [['major', ...[0, 1, 2, 3, 4, -1, -2, -3, -4].map(n => sh(T.fromCount(n) + '4'))], ["minor relatif", ...[0, 1, 2, 3, 4, -1, -2, -3, -4].map(n => sh(T.key(T.fromCount(n, 'minor')).tonic + '4').toLowerCase())]])}
      <p>Tanda kunci minor ditulis sama seperti major relatifnya: C minor dengan tiga flat, F♯ minor dengan tiga sharp.</p>
      ${score({ clef: 'bass', key: 'c', notes: q(T.keyScale('c', 'natural', 2).slice(0, 5)) + ' C3h', play: true, bpm: 110, label: "C minor dalam kunci bes: tiga flat" })}
      <p>Major dan minor ialah dua <b>mod</b> bagi sesuatu kunci. Beralih daripada G major kepada G minor ialah <b>perubahan mod</b>; beralih kepada minor relatif ialah perubahan kunci. Dalam bahagian mendengar peperiksaan anda mungkin ditanya sama ada muzik beralih daripada major kepada minor relatifnya, tetapi tidak pernah diminta menamakan kunci.</p>`,
    cam: { target: [ST.relative - 0.4, 1.4, 0], az: -4, el: 12, dist: 56 }, lit: 'rmin', look: {}, scene: 'relative',
    fig: "Dua kunci, satu tanda kunci",
  },
  {
    kicker: '2.3', title: "Hubungan kunci", sub: "selari, berkait rapat, berkait jauh",
    body: `
      <p class="lede">Apabila muzik beralih ke kunci baharu, hubungan kunci baharu itu dengan yang lama menentukan sejauh mana ia seolah-olah bergerak. Tanda kunci memberitahu anda.</p>
      <ul>
        <li><b>Kunci selari</b> berkongsi tonik tetapi bukan tanda kunci: D major (${M.sigText('D')}) dan D minor (${M.sigText('d')}).</li>
        <li><b>Kunci berkait rapat</b> mempunyai tanda kunci dalam lingkungan satu aksiden daripada yang asal. Bagi D major: ${M.closeOf('D').map(kn).join(', ')}. Ini ialah kunci yang paling kerap dituju muzik. Kunci relatif sentiasa salah satunya.</li>
        <li><b>Kunci berkait jauh</b> berbeza lebih daripada satu aksiden. Kunci selari sentiasa berkait jauh: D major ke D minor berbeza tiga aksiden.</li>
      </ul>
      <p>Cara kedua untuk mencari kunci berkait rapat: ia ialah kunci yang triad toniknya ialah triad major dan minor bagi kunci asal. Dalam D major, itu ialah pada ${M.CLOSE_DEG.map(c => `${deg(c.d)} (${kn(c.key)})`).join(', ')}.</p>
      ${tbl(["dari D major ke", 'signature', 'difference', 'relationship'], M.TARGETS.map(t => { const r = M.relation(M.HOME, t); return [kn(t), M.sigText(t), `${r.d}`, `${r.kind ? r.kind + ', ' : ''}${r.close ? 'closely' : 'distantly'} related`]; }))}
      <p>Dalam rajah, kunci major berjalan di bahagian atas mengikut susunan tanda kunci, minor relatif di bawahnya; D major berwarna biru, dan jalur berlorek memuatkan setiap kunci dalam lingkungan satu aksiden daripadanya. Kunci minor berfungsi dengan cara yang sama: kunci berkait rapat A minor ialah ${M.closeOf('a').map(kn).join(', ')}.</p>
      ${listen(`D4q F#4q A4q D5q A4q F#4q D4h ${q(['D4', 'F4', 'A4', 'D5', 'A4', 'F4'])} D4h`, { bpm: 120, text: "D major, kemudian D minor: perubahan mod" })}`,
    cam: { target: [ST.related - 0.6, 0.0, 0], az: -2, el: 6, dist: 54 }, lit: 'rtiles', look: {}, scene: 'related',
    fig: "Kunci sekitar D major",
  },
  {
    kicker: '2.4', title: "Skala lain", sub: "kromatik, tona penuh, pentatonik",
    body: `
      <p class="lede">Selain major dan minor, tiga skala lain sering membekalkan melodi.</p>
      <ul>
        <li><b>Skala kromatik</b> mempunyai kesemua dua belas pic, masing-masing satu semiton daripada yang seterusnya. Ia biasanya dieja dengan sharp semasa naik dan flat semasa turun.</li>
        <li><b>Skala tona penuh</b> mempunyai enam nota, masing-masing satu tona penuh daripada yang seterusnya. Tanpa semiton, tiada nota yang berbunyi seperti tonik, jadi muzik seolah-olah terapung.</li>
        <li><b>Skala pentatonik</b> mempunyai lima pic yang diambil daripada skala major atau minor. <b>Pentatonik major</b> ialah ${degs([1, 2, 3, 5, 6])} skala major; <b>pentatonik minor</b> ialah ${degs([1, 3, 4, 5, 7])} minor asli. Tanpa semiton, ia ialah skala bagi banyak lagu rakyat. Kekunci hitam piano membentuk satu: ${T.scale('Gb4', 'pentatonic').slice(0, 5).map(sh).join(' ')}.</li>
      </ul>
      ${M.OTHER.map(o => score({ clef: 'treble', notes: q(o.notes, 'e'), beam: false, play: true, bpm: 132, label: `Skala ${o.title.toLowerCase()} pada C` }) + `<p style="margin-top:-6px"><b>${o.title}</b> on C: ${o.notes.slice(0, -1).map(sh).join(' ')} (${ws(o.notes).join(' ')})</p>`).join('')}`,
    cam: { target: [ST.scales - 0.2, 1.8, 0], az: -4, el: 16, dist: 50 }, lit: 'oscale', look: {}, scene: 'scales',
    fig: "Empat lagi skala pada C",
  },
  {
    kicker: '2.5', title: "Saiz dan kualiti selang", sub: "kira huruf; kira semiton",
    body: `
      <p class="lede"><b>Selang</b> ialah jarak antara dua pic, dinamakan mengikut <b>saiz</b> (kedua, ketiga, kelima …) dan <b>kualiti</b> (perfect, major, minor, augmented atau diminished): kedua major, ketujuh diminished.</p>
      <p><b>Saiz</b>: kira nama huruf dari nota bawah ke nota atas, kedua-duanya termasuk. C naik ke E ialah C, D, E: sepertiga, apa pun aksidennya. Dalam rajah, titik biru mengira garisan dan ruang.</p>
      <p><b>Kualiti</b>: kira semiton. Unison, keempat, kelima dan oktaf ialah <b>perfect</b>; kedua, ketiga, keenam dan ketujuh ialah <b>major</b> atau <b>minor</b> (lebih kecil satu semiton). Satu semiton lebih besar daripada perfect atau major ialah <b>augmented</b>; satu semiton lebih kecil daripada perfect atau minor ialah <b>diminished</b>.</p>
      ${tbl(['notes', 'interval', 'name', 'letters', "semiton"], IV.map(ivRow))}
      <p>Pintasan: setiap nota skala major di atas nota bawah ialah selang major atau perfect di atasnya (C ke ${T.scale('C4').slice(1).map(sh).join(', ')}: ${M.MAJOR_ABOVE.slice(1).join(', ')}). Bandingkan nota atas dengan skala, dan laraskan.</p>
      ${score({ clef: 'treble', notes: IV.map(v => `[${M.IVL_LOW} ${v.hi}]h`).join(' '), over: IV.map(v => v.iv), play: true, bpm: 100, label: "Tiga belas selang di atas C tengah, dari kedua minor hingga oktaf" })}
      <p>Sesetengah selang mempunyai nama tersendiri: <b>unison</b> (atau prima), dua nota pada pic yang sama, dan <b>tritone</b>, enam semiton, keempat augmented atau kelima diminished. Kedua-duanya ialah <b>setara enharmonik</b>: berbunyi sama tetapi dieja berbeza. D naik ke G♯ ialah ${M.longIv(M.ivName('D4', 'G#4'))}; D naik ke A♭ ialah ${M.longIv(M.ivName('D4', 'Ab4'))}.</p>`,
    cam: { target: [ST.ivl - 0.4, 1.2, 0], az: -4, el: 14, dist: 46 }, lit: 'istaff', look: {}, scene: 'ivl',
    fig: "Saiz dan kualiti di atas C",
  },
  {
    kicker: '2.5', title: "Selang harmonik dan melodik; konsonan", sub: "serentak atau bergilir; langkah dan lompatan; mantap dan tidak mantap",
    body: `
      <p class="lede"><b>Selang harmonik</b> membunyikan kedua-dua notanya serentak; <b>selang melodik</b> membunyikannya satu demi satu.</p>
      ${score({ clef: 'treble', notes: "C4h E4h [C4 E4]w", under: ['melodic', '', 'harmonic'], play: true, bpm: 80, label: "Ketiga major, melodik kemudian harmonik" })}
      <p>Selang melodik terdiri daripada dua jenis: <b>langkah</b> bergerak ke nama huruf seterusnya (C naik ke D), dan <b>lompatan</b> ialah apa-apa yang lebih besar (C naik ke E).</p>
      <p>Selang <b>konsonan</b> adalah mantap: ia tidak mempunyai kecenderungan semula jadi untuk bergerak. Selang <b>disonan</b> tidak mantap dan cenderung bergerak, atau <b>beresolusi</b>, kepada bunyi yang lebih mantap.</p>
      ${tbl(['', 'intervals'], [["konsonan sempurna", "unison, kelima perfect, oktaf"], ["konsonan tidak sempurna", "ketiga dan keenam major dan minor"], ['dissonances', "kedua, ketujuh, selang augmented dan diminished (tritone)"], ['depends', "keempat perfect: disonan di atas bes, konsonan antara suara atas"]])}
      <p>Tritone menunjukkan tarikan disonan. Dalam rajah, kelima diminished (${M.RESOLVE[0].from.map(sh).join('–')}) beresolusi <b>ke dalam</b>, setiap nota satu semiton, kepada sepertiga (${M.RESOLVE[0].to.map(sh).join('–')}); penyongsangannya, keempat augmented (${M.RESOLVE[1].from.map(sh).join('–')}), beresolusi <b>ke luar</b> kepada seperenam (${M.RESOLVE[1].to.map(sh).join('–')}).</p>
      ${score({ clef: 'treble', notes: M.RESOLVE.flatMap(r => [`[${r.from.join(' ')}]h!`, `[${r.to.join(' ')}]h~`]).join(' '), under: M.RESOLVE.flatMap(r => [M.ivName(...r.from), M.ivName(...r.to)]), play: true, bpm: 60, label: "Kelima diminished beresolusi ke dalam kepada ketiga major; keempat augmented beresolusi ke luar kepada keenam minor" })}`,
    cam: { target: [ST.conso, 1.0, 0], az: -4, el: 14, dist: 52 }, lit: 'cdis', look: {}, scene: 'conso',
    fig: "Tritone beresolusi",
  },
  {
    kicker: '2.6', title: "Penyongsangan dan selang kompaun", sub: "saiz yang berjumlah sembilan; selang melebihi oktaf",
    body: `
      <p class="lede">Untuk <b>menyongsangkan</b> selang, alihkan nota bawahnya naik satu oktaf (atau nota atasnya turun satu oktaf). Selang dan penyongsangannya bersama-sama membentuk oktaf perfect.</p>
      <ul>
        <li>Saiznya sentiasa berjumlah <b>sembilan</b>: kedua disongsangkan menjadi ketujuh, ketiga menjadi keenam, keempat menjadi kelima.</li>
        <li>Kualiti bertukar: ${M.INV_RULES.map(([a, b]) => a === b ? `<b>${a}</b> kekal ${b}` : `<b>${a}</b> menjadi ${b}`).join(', ')}.</li>
      </ul>
      ${tbl(['interval', 'inversion', 'sizes'], M.INV_STAGES.filter(g => g.kind === 'invert').map(g => [`${sh(g.lo)}–${sh(g.hi)}: ${M.longIv(g.iv)}`, `${sh(g.hi)}–${sh(g.lo)}: ${M.longIv(g.inv)}`, `${T.ivl(g.iv).size} + ${T.ivl(g.inv).size} = 9`]))}
      ${score({ clef: 'treble', notes: M.INV_STAGES.filter(g => g.kind === 'invert').map(g => `[${g.lo} ${g.hi}]h [${g.hi} ${T.transpose(g.lo, 'P8')}]h`).join(' | '), over: M.INV_STAGES.filter(g => g.kind === 'invert').flatMap(g => [g.iv, g.inv]), play: true, bpm: 80, label: "Empat selang di atas C tengah dan penyongsangannya" })}
      <p>Penyongsangan ialah cara pantas menamakan selang besar: C naik ke A sukar dikira, tetapi penyongsangannya A naik ke C ialah ketiga minor, jadi C–A ialah keenam major.</p>
      <p>Selang hingga satu oktaf ialah <b>ringkas</b>. Tambah satu oktaf dan selang itu menjadi <b>kompaun</b>: saiznya bertambah tujuh dan kualitinya kekal. Ketiga major ditambah oktaf ialah <b>${M.longIv(M.INV_STAGES[4].inv)}</b>; kelima perfect ditambah oktaf ialah ${M.longIv(T.interval('C4', 'G5').name)}; kedua major ditambah oktaf ialah ${M.longIv(T.interval('C4', 'D5').name)}. Selang kompaun mengandungi kelas pic yang sama dengan bentuk ringkasnya, dalam oktaf berbeza, jadi keduanya berbunyi serupa.</p>
      ${score({ clef: 'treble', notes: `[${M.COMPOUND.lo} ${M.COMPOUND.hi}]h [${M.COMPOUND.lo} ${T.transpose(M.COMPOUND.hi, 'P8')}]h`, over: [M.INV_STAGES[4].iv, M.INV_STAGES[4].inv], play: true, bpm: 70, label: "Ketiga major dan kesepuluh major di atas C tengah" })}`,
    cam: { target: [ST.invert, 3.6, 0], az: -3, el: 8, dist: 50 }, lit: 'inv', look: {}, scene: 'invert',
    fig: "Naik satu oktaf",
  },
  {
    kicker: '2.7', title: "Alat transposisi", sub: "pic tertulis dan pic berbunyi (konsert)",
    body: `
      <p class="lede"><b>Alat transposisi</b> membunyikan pic yang berbeza daripada yang ditulis dalam bahagiannya. Skor untuk kugiran dan orkestra sering mengandungi beberapa alat, jadi notanya mesti ditukar kepada <b>pic konsert</b> sebelum anda menganalisis harmoni.</p>
      <p>${cl.name.replace('Clarinet', 'clarinet')} berbunyi ${M.longIv(cl.iv)} di bawah nota tertulis: ${T.show(M.WRITTEN)} tertulis berbunyi ${T.show(cl.sounds)}. Untuk mencari pic konsert, alihkan setiap nota tertulis turun mengikut transposisi; untuk menulis bahagian daripada pic konsert, alihkan setiap nota naik. Tanda kunci juga berubah.</p>
      ${tbl(['instrument', 'sounds', "C5 tertulis berbunyi"], [...M.TRANSPOSERS.map(t => [`${t.name} (juga ${t.also})`, `${M.longIv(t.iv)} lebih rendah`, T.show(t.sounds)])])}
      <p>Nama alat ialah pic konsert bagi C tertulisnya. Sesetengah alat bertransposisi dengan oktaf sahaja: ${M.OCTAVE_T.slice(0, 3).map(([i, d]) => `${i} sounds ${d}`).join(', ')} daripada yang ditulis.</p>
      <p>Klarinet B♭ yang memainkan melodi C major pic konsert ini membacanya satu kedua major lebih tinggi, dalam ${kn(T.name(M.toWrite('C4', cl.iv)))}:</p>
      ${score({ clef: 'treble', key: 'C', time: '4/4', notes: M.MT_TUNE, play: true, bpm: 110, timbre: 'clarinet', label: "Melodi pada pic konsert dalam C major" })}
      ${score({ clef: 'treble', key: T.name(M.toWrite('C4', cl.iv)), time: '4/4', notes: M.transTokens(M.MT_TUNE, cl.iv), label: "Melodi yang sama ditulis untuk klarinet dalam B flat, satu kedua major lebih tinggi, dalam D major" })}
      ${listen(M.MT_TUNE, { bpm: 110, timbre: 'clarinet', text: "Bahagian klarinet, seperti yang berbunyi" })}
      <p>Bahagian tertulis dan melodi pic konsert berbunyi sama. Dalam peperiksaan, transposisi sentiasa dinyatakan (contohnya, “Klarinet dalam B♭, berbunyi satu kedua major di bawah pic ternota”); anda tidak perlu menghafalnya, hanya menggunakannya, walaupun alat yang bertransposisi dengan satu oktaf (seperti bes dua) mungkin tidak ditandakan.</p>`,
    cam: { target: [ST.transpose, 1.6, 0], az: -3, el: 12, dist: 58 }, lit: 'tsound', look: {}, scene: 'transpose',
    fig: "C tertulis, tiga bunyi",
  },
  {
    kicker: '2.8', title: "Timbre", sub: "warna bunyi; keluarga alat dan ensembel",
    body: `
      <p class="lede"><b>Timbre</b> ialah kualiti yang membuatkan seruling dan trompet berbunyi berbeza pada pic yang sama. Ia datang daripada cara bunyi dihasilkan: dawai yang digesek, buluh yang bergetar, bibir yang berdengung, dawai yang dipukul.</p>
      <p>Setiap bunyi berpic ialah campuran asas dan <b>separa</b> yang lebih tinggi; campuran itu, dan cara bunyi bermula serta pudar, membentuk timbre. Rajah ini menunjukkan resipi yang digunakan sintesis buku ini untuk enam timbrenya. Ia adalah <b>hampiran sintesis</b>, bukan rakaman: cukup hampir untuk mendengar bahawa timbre berbeza, bukan bunyi orkestra sebenar.</p>
      <p>${M.TIMBRES.map(tb => listen(M.TIMBRE_TUNE, { bpm: 96, timbre: tb.key, text: tb.name })).join(' ')}</p>
      ${tbl(['family', 'members'], M.FAMILIES.map(([f, m]) => [f, m]))}
      <p><b>Alat tiup</b> ialah alat tiup kayu dan loyang bersama-sama. <b>Seksyen irama</b> (teras ensembel jaz) ialah alat harmoni seperti piano atau gitar, alat bes (biasanya bes dua) dan biasanya set dram. Dalam <b>basso continuo</b> Baroque, alat harmoni (selalunya harpsikord) dan alat bes (seperti cello) menyediakan teras bunyi. Suara juga mempunyai timbre: soprano, alto, tenor dan bes, dari tinggi ke rendah.</p>
      <p>Beberapa <b>media persembahan</b> piawai: orkestra dawai, kuartet dawai (dua biola, viola, cello), korus SATB, kuintet loyang, trio jaz, piano solo.</p>
      <p>Timbre juga berubah mengikut <b>daftar</b>, bahagian julat alat yang digunakan. Daftarnya yang paling selesa ialah <b>tessitura</b>; komposer kadangkala pergi ke hujung ekstrem untuk kesan.</p>
      ${listen(M.transTokens(M.TIMBRE_TUNE, '-P8'), { bpm: 96, timbre: 'clarinet', text: "Klarinet, daftar rendah" })} ${listen(M.TIMBRE_TUNE, { bpm: 96, timbre: 'clarinet', text: "Klarinet, daftar tengah" })}`,
    cam: { target: [ST.timbre, 0.4, 0], az: -2, el: 4, dist: 58 }, lit: 'tclarinet', look: {}, scene: 'timbre',
    fig: "Enam timbre, separa demi separa",
  },
  {
    kicker: '2.9', title: "Ciri melodi", sub: "kontur, konjunkt dan disjunkt, daftar dan julat, motif, penetapan teks",
    body: `
      <p class="lede"><b>Melodi</b> ialah pic dan irama bersama-sama: urutan pic dalam masa yang membuat pernyataan muzik. Melodi datang daripada skala dan mod dan biasanya dibina daripada motif dan frasa.</p>
      ${score({ clef: 'treble', key: M.MEL_KEY, time: '4/4', notes: M.MELODY.split(' | ').slice(0, 4).join(' | '), label: "Melodi kita sendiri dalam G major, birai 1 hingga 4" })}
      ${score({ clef: 'treble', key: M.MEL_KEY, notes: M.MELODY.split(' | ').slice(4).join(' | '), play: true, bpm: 110, label: "Birai 5 hingga 7; Main membunyikan keseluruhan melodi" }).replace(/data-play="[^"]*"/, `data-play="${M.MELODY}"`)}
      <ul>
        <li><b>Kontur</b> ialah bentuknya: naik turun pic. Yang ini mendaki ke titik tertingginya, ${T.show(M.MEL_HI)}, dalam birai 3, kemudian jatuh kembali.</li>
        <li>Gerakan <b>konjunkt</b> bergerak secara langkah; <b>disjunkt</b> secara lompatan. Melodi ini kebanyakannya konjunkt: ${M.STEPS_N} langkah dan ${M.LEAPS_N} lompatan (biru dan merah dalam rajah).</li>
        <li><b>Daftar</b> ialah betapa tinggi atau rendah melodi, atau sebahagiannya, terletak; <b>julat</b> ialah rentangnya dari nota terendah ke tertinggi: di sini ${T.show(M.MEL_LO)} hingga ${T.show(M.MEL_HI)}, iaitu ${M.longIv(M.MEL_RANGE)}.</li>
        <li><b>Motif</b> ialah idea pendek yang berulang dan dikembangkan. Birai 1 (${M.MOTIVE.map(sh).join(' ')}) kembali satu keempat lebih tinggi dalam birai 3 (${M.MOTIVE_UP.map(sh).join(' ')}) dan sekali lagi dalam birai 5. Motif boleh dikembangkan dalam picnya sahaja, iramanya sahaja, atau kedua-duanya.</li>
      </ul>
      <p>Dalam muzik vokal, teks ditetapkan kepada melodi. Satu nota bagi setiap suku kata ialah <b>silabik</b>; beberapa nota pada satu suku kata ialah <b>melismatik</b>, dan setiap petikan sedemikian ialah <b>melisma</b>.</p>
      ${score({ clef: 'treble', key: M.MEL_KEY, time: '4/4', notes: "G4q A4q B4q G4q | D5h B4h", under: ["Nyanyi", 'we', 'a', 'new', 'song', 'now'], play: true, bpm: 100, label: "Silabik: satu nota bagi setiap suku kata" })}
      ${score({ clef: 'treble', key: M.MEL_KEY, time: '4/4', notes: "G4e A4e B4e C5e D5e C5e B4e A4e | B4h G4h", under: ['Glo—', '', '', '', '', '', '', '', 'ri-', 'a'], play: true, bpm: 100, label: "Melismatik: lapan nota pada suku kata Glo" })}`,
    cam: { target: [ST.melody + 1.0, 0.6, 0], az: -3, el: 4, dist: 62 }, lit: 'mel', look: {}, scene: 'melody',
    fig: "Kontur, langkah dan lompatan",
  },
  {
    kicker: '2.10', title: "Transposisi melodi", sub: "lagu yang sama pada aras pic baharu",
    body: `
      <p class="lede"><b>Mentransposisikan</b> melodi bermaksud mengalihkannya ke aras pic baharu sambil mengekalkan selang dan iramanya. Ia lagu yang sama, lebih tinggi atau lebih rendah, dan biasanya dalam kunci baharu.</p>
      <p>Melodi C major yang ditransposisi naik satu tona penuh (kedua major) berada dalam D major:</p>
      ${score({ clef: 'treble', key: M.MT_KEY, time: '4/4', notes: M.MT_TUNE, play: true, bpm: 110, label: "Melodi dalam C major" })}
      ${score({ clef: 'treble', key: M.MT_KEY2, time: '4/4', notes: M.MT_UP, play: true, bpm: 110, label: "Melodi yang sama ditransposisi naik satu kedua major ke D major" })}
      <p>Setiap selang antara nota berjiran tidak berubah (${M.MT_IVS.join(', ')}), jadi lagu itu jelas sama.</p>
      <p>Kaedah yang pasti:</p>
      <ol>
        <li>Tulis tanda kunci baharu (naik satu kedua major dari C: ${kn(M.MT_KEY2)}, ${M.sigText(M.MT_KEY2)}).</li>
        <li>Alihkan setiap nota dengan bilangan nama huruf yang sama (kedua: naik satu huruf), mengekalkan irama.</li>
        <li>Semak setiap aksiden: nota yang dinaikkan dalam yang asal dinaikkan dalam salinan. ${sh('F#4')} dalam C menjadi ${sh(T.transpose('F#4', M.MT_IV))} dalam D.</li>
      </ol>
      <p>Melodi yang sama turun satu ketiga minor berada dalam ${kn(T.name(T.transpose('C4', '-m3')))}:</p>
      ${score({ clef: 'treble', key: T.name(T.transpose('C4', '-m3')), time: '4/4', notes: M.transTokens(M.MT_TUNE, '-m3'), play: true, bpm: 110, label: "Melodi ditransposisi turun satu ketiga minor ke A major" })}`,
    cam: { target: [ST.mtrans + 0.6, 3.2, 0], az: -3, el: 8, dist: 54 }, lit: 'td', look: {}, scene: 'mtrans',
    fig: "Naik satu tona penuh",
  },
  {
    kicker: '2.11', title: "Jenis tekstur", sub: "monofoni, homofoni, polifoni, heterofoni",
    body: `
      <p class="lede"><b>Tekstur</b> ialah cara lapisan muzik bergabung menjadi satu bunyi. Ia bergantung pada berapa banyak garis yang ada, jenis garis itu, dan bagaimana ia bersesuaian; timbre, ketumpatan dan jarak nota, dan julat yang diliputinya juga membentuknya.</p>
      <ul>
        <li><b>Monofoni</b>: satu garis melodi, bersendirian atau digandakan dalam unison atau oktaf.</li>
        <li><b>Homofoni</b>: satu melodi disokong oleh kord. Dalam <b>homofoni berkord</b> setiap suara bergerak dalam irama yang sama, seperti dalam himne; dalam <b>melodi dengan iringan</b> kord bergerak dalam coraknya sendiri di bawah lagu.</li>
        <li><b>Polifoni</b>: dua atau lebih garis melodi bebas serentak. Ia <b>imitatif</b> apabila garis mengambil idea yang sama secara bergilir, <b>bukan imitatif</b> apabila tidak. Menggubah muzik polifonik, dan tekstur yang terhasil, ialah <b>kontrapunta</b> (kontrapuntal).</li>
        <li><b>Heterofoni</b>: dua atau lebih pemain memainkan versi melodi yang sama pada masa yang sama, satu mungkin dihias.</li>
      </ul>
      <p>Istilah ini ialah kata nama dan kata sifat: homofoni, petikan homofonik. <b>Kanon</b> ialah imitasi ketat sepanjang masa; <b>seru dan balas</b> berselang-seli antara frasa pemimpin dengan jawapan kumpulan.</p>
      ${M.TEXTURES.map(x => score({ staves: x.voices.length === 3 ? [{ clef: 'treble', voices: [{ notes: x.voices[0], stem: 'up' }, { notes: x.voices[1], stem: 'down' }] }, { clef: 'bass', voices: [{ notes: x.voices[2] }] }] : [{ clef: 'treble', voices: x.voices.map((v, i) => ({ notes: v, stem: x.voices.length > 1 ? (i ? 'down' : 'up') : 'auto' })) }], time: '4/4', play: true, bpm: 100, label: `${x.name}: ${x.sub}` }) + `<p style="margin-top:-6px"><b>${x.name}</b>: ${x.sub}</p>`).join('')}`,
    cam: { target: [ST.texture - 0.6, 0.4, 0], az: -2, el: 4, dist: 58 }, lit: 'xhomo', look: {}, scene: 'texture',
    fig: "Satu lagu, empat tekstur",
  },
  {
    kicker: '2.12', title: "Alat tekstur", sub: "bes Alberti, bes berjalan, ostinato, imitasi dan banyak lagi",
    body: `
      <p class="lede">Selain jenisnya, tekstur diterangkan melalui alat yang membinanya.</p>
      <ul>
        <li><b>Bes Alberti</b>: iringan yang memecahkan setiap kord kepada corak rendah, tinggi, tengah, tinggi, lazim dalam muzik papan kekunci Klasik.</li>
        <li><b>Bes berjalan</b>: garis bes nota yang tetap dan sekata (biasanya not suku), kebanyakannya secara langkah, tipikal jaz dan banyak muzik Baroque.</li>
        <li><b>Ostinato</b>: corak pendek yang diulang-ulang, selalunya di bes.</li>
        <li><b>Imitasi</b>: satu suara mengulang idea yang baru dinyatakan oleh suara lain; <b>kanon</b> mengekalkannya sepanjang masa. <b>Kontramelodi</b> ialah melodi kedua yang diletakkan melawan melodi utama.</li>
        <li><b>Penggandaan</b>: dua bahagian memainkan garis yang sama, dalam unison atau oktaf. <b>Solo</b> ialah seorang pemain; <b>soli</b> satu seksyen bermain bersama sebagai kumpulan menonjol; <b>tutti</b> semua orang. <b>Iringan</b> ialah bahan yang menyokong melodi.</li>
      </ul>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.DEVICES[0].voices[0] }] }, { clef: 'treble', voices: [{ notes: M.DEVICES[0].voices[1] }] }], time: '4/4', play: true, bpm: 100, label: "Bes Alberti: C G E G di bawah melodi" })}
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.DEVICES[1].voices[0] }] }, { clef: 'bass', voices: [{ notes: M.DEVICES[1].voices[1] }] }], time: '4/4', play: true, bpm: 100, label: "Bes berjalan dalam not suku di bawah kord yang ditahan" })}
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.DEVICES[2].voices[0] }] }, { clef: 'bass', voices: [{ notes: M.DEVICES[2].voices[1] }] }], time: '4/4', play: true, bpm: 100, label: "Ostinato: figura bes satu birai yang sama dua kali" })}
      <p><i>Frère Jacques</i>, lagu bulat rakyat Perancis, ialah kanon: suara kedua masuk satu birai kemudian dengan lagu yang sama.</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.DEVICES[3].voices[0] }] }, { clef: 'treble', voices: [{ notes: M.DEVICES[3].voices[1] }] }], time: '4/4', play: true, bpm: 100, label: "Frère Jacques sebagai kanon: suara kedua masuk satu birai kemudian, satu oktaf lebih rendah" })}`,
    cam: { target: [ST.devices - 0.6, 0.4, 0], az: -2, el: 4, dist: 58 }, lit: 'dalb', look: {}, scene: 'devices',
    fig: "Empat alat tekstur",
  },
  {
    kicker: '2.13', title: "Sinkopasi, hemiola dan poliirama", sub: "irama yang menarik melawan meter",
    body: `
      <p class="lede">Sesetengah alat irama menghidupkan muzik dengan mencabar keteraturan meternya.</p>
      <p><b>Sinkopasi</b> meletakkan aksen pada ketukan lemah atau bahagian lemah sesuatu ketukan.</p>
      ${score({ clef: 'treble', time: '4/4', notes: "C5e G4q> G4q> G4q> C5e | C5q G4e> G4q> G4e> C5q", play: true, bpm: 96, label: "Sinkopasi: nota beraksen bermula di luar ketukan" })}
      <p><b>Hemiola</b> ialah apa-apa susunan irama dan meter dalam nisbah 3 kepada 2: tiga nota sama dalam masa dua, atau dua dalam masa tiga. Ia biasanya muncul sebagai</p>
      <ul>
        <li>dua birai meter triple dengan aksen kuat-lemah, kuat-lemah, kuat-lemah dan bukannya kuat-lemah-lemah, kuat-lemah-lemah (tiga not separuh merentasi dua birai 3/4: baris kedua rajah), selalunya sebelum kadens; atau</li>
        <li>birai duple kompaun (6/8) bersebelahan birai yang berbunyi seperti triple ringkas (3/4), denyutan not lapan kekal sama.</li>
      </ul>
      ${score({ clef: 'treble', time: '3/4', notes: "C5q> G4q G4q | C5q> G4q G4q | C5h> A4q_ | A4q F4h> | G4h.", play: true, bpm: 100, label: "Dua birai 3/4, kemudian hemiola: tiga not separuh merentasi dua birai" })}
      ${score({ clef: 'treble', time: '6/8', notes: "C5e> G4e G4e C5e> G4e G4e | C5e> G4e C5e> G4e C5e> G4e", play: true, bpm: 180, label: "Enam not lapan dikelompokkan dalam dua tiga, kemudian dalam tiga dua" })}
      <p>Apabila didengar bersama dan bukannya satu demi satu, kedua-dua pengelompokan membentuk <b>poliirama</b> (atau <b>irama silang</b>): dua atau lebih irama serentak yang tidak berasal antara satu sama lain dan tidak berakar dalam meter yang sama. Tiga lawan dua yang paling lazim.</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: "C5q3 C5q3 C5q3 | C5q3 C5q3 C5q3" }] }, { clef: 'bass', voices: [{ notes: "C3q C3q | C3q C3q" }] }], time: '2/4', play: true, bpm: 72, label: "Tiga lawan dua: triplet not suku di atas not suku" })}`,
    cam: { target: [ST.hemiola - 0.6, -0.4, 0], az: -2, el: 4, dist: 56 }, lit: 'hhem', look: {}, scene: 'hemiola',
    fig: "Aksen melawan meter",
  },
  {
    kicker: '2.13', title: "Aksen, nota ambil, fermata; irama tidak sekata", sub: "aksen agogik, anakrusis, fermata, pembahagian yang dipinjam, meter tidak simetri dan berubah",
    body: `
      <p class="lede">Tiga lagi alat membentuk bagaimana irama dirasai.</p>
      <ul>
        <li><b>Aksen agogik</b> ialah penekanan yang diperoleh sesuatu nota semata-mata kerana lebih panjang daripada yang di sekelilingnya.</li>
        <li><b>Anakrusis</b> (nota ambil) ialah satu nota atau beberapa nota sebelum ketukan turun pertama sesuatu frasa.</li>
        <li><b>Fermata</b> (𝄐) di atas nota atau rehat bermaksud tahan lebih lama daripada nilainya.</li>
      </ul>
      ${score({ clef: 'treble', key: M.MEL_KEY, time: '3/4', notes: "D4q | G4q G4e A4e B4q | A4h. | B4e C5e D5h | G4h.^", play: true, bpm: 100, label: "Melodi bermula dengan nota ambil satu ketukan, dengan nota panjang sebagai aksen agogik, berakhir pada fermata" })}
      <p>Ketukan itu sendiri boleh dibahagi atau dikelompokkan secara tidak sekata:</p>
      <ul>
        <li><b>Pembahagian yang dipinjam</b>: pembahagian kompaun dalam meter ringkas, tiga dalam masa dua (<b>triplet</b>), atau pembahagian ringkas dalam meter kompaun, dua dalam masa tiga (<b>duplet</b>). Ketukan penuh juga boleh dipinjam: tiga triplet not suku dalam masa dua not suku. Ketukan yang dibahagi kepada lima, tujuh dan seterusnya ialah <b>pembahagian tidak sekata</b>.</li>
        <li>Dalam <b>meter simetri</b>, aksen berulang secara tetap pada setiap peringkat denyutan. Meter <b>tidak simetri</b> (tidak sekata) mempunyai ketukan dengan panjang tidak sama: 5/8 mengelompokkan not lapannya 3 + 2 atau 2 + 3.</li>
        <li>Tanda masa yang kerap berubah, seperti satu birai 3/4 kemudian satu birai 4/4, membentuk meter <b>berubah</b> (bercampur).</li>
      </ul>
      ${score({ clef: 'treble', time: '2/4', notes: "C5e G4e C5e3 G4e3 G4e3 | C5e3 G4e3 G4e3 C5q", play: true, bpm: 72, label: "Triplet dipinjam ke dalam 2/4" })}
      ${score({ clef: 'treble', time: '6/8', notes: "C5e G4e G4e C5e. G4e. | C5q. C5q.", play: true, bpm: 150, label: "Duplet dipinjam ke dalam 6/8: dua not lapan bertitik dalam masa tiga not lapan" })}
      ${score({ clef: 'treble', time: '5/8', notes: "C5e> G4e G4e C5e> G4e | C5e> G4e G4e C5e> G4e", beam: false, play: true, bpm: 200, label: "Lima-lapan, dikelompokkan tiga tambah dua" })}`,
    cam: { target: [ST.irregular - 0.6, -0.4, 0], az: -2, el: 4, dist: 56 }, lit: 'q58', look: {}, scene: 'irregular',
    fig: "Ketukan tidak sekata",
  },
];

export const PLATES = {
  okb: { text: "Dua belas kekunci setiap oktaf: setiap kekunci berjarak satu semiton daripada jirannya, jadi semiton sesuatu selang boleh dikira kekunci demi kekunci.", facts: () => [["julat ditunjukkan", "C4 hingga E5"], ["semiton setiap oktaf", '12']] },
  omel: { text: "Melodi kita sendiri dalam D minor, menggunakan nada pimpinan yang dinaikkan (C♯) bagi minor harmonik.", facts: s => { const a = M.openAt(s); return [['now', a.k >= 0 ? T.show(M.OPEN_MEL[a.k]) : 'rest'], ['key', kn(M.MINOR_KEY)], ['signature', M.sigText(M.MINOR_KEY)]]; } },
  oiv: { text: "Selang menamakan jarak dari satu nota ke nota seterusnya: saiznya mengikut nama huruf, kualitinya mengikut semiton.", facts: s => { const a = M.openAt(s); return a.k > 0 ? [['from', T.show(M.OPEN_MEL[a.k - 1])], ['to', T.show(M.OPEN_MEL[a.k])], ['interval', M.longIv(M.OPEN_IV[a.k - 1])], ["semiton", `${Math.abs(M.halfSteps(M.OPEN_MEL[a.k - 1], M.OPEN_MEL[a.k]))}`]] : [['intervals', M.OPEN_IV.join(' ')]]; } },
  mscale: { text: "D minor dalam tiga bentuknya. Minor asli mengekalkan nota tanda kunci; harmonik menaikkan 7̂ (C♯); melodik menaikkan 6̂ dan 7̂ (B♮, C♯) semasa naik dan asli semasa turun.", facts: s => { const a = M.minorAt(s), f = M.MINOR_SHOW[a.f]; return [['form', M.FORMS[a.f]], ['note', a.k >= 0 ? T.show(f.notes[a.k]) : 'rest'], ["6̂ dan 7̂ semasa naik", M.sixSeven(M.FORMS[a.f]).map(sh).join(', ')], ["7̂ ke 1̂", M.longIv(M.LT(M.FORMS[a.f]))]]; } },
  mkb: { text: "Nota yang dinaikkan bagi minor harmonik dan melodik berwarna biru: B♮ dan C♯. 7̂ yang dinaikkan ialah nada pimpinan, satu semiton di bawah tonik.", facts: () => [["6̂, 7̂ asli", M.sixSeven('natural').map(sh).join(', ')], ["6̂, 7̂ dinaikkan", M.sixSeven('melodic').map(sh).join(', ')], ["B♭ ke C♯", M.longIv(M.ivName('Bb4', 'C#5'))]] },
  rmaj: { text: "G major: satu sharp, F♯; toniknya ialah G.", facts: () => [['scale', M.REL_SCALES[0].map(sh).join(' ')], ['signature', M.sigText(M.REL_MAJOR)]] },
  rmin: { text: "E minor, minor relatif G major: satu sharp yang sama, toniknya E, satu ketiga minor di bawah G.", facts: () => [['scale', M.REL_SCALES[1].map(sh).join(' ')], ['signature', M.sigText(M.REL_MINOR)], ["G turun ke E", M.longIv(M.ivName('E4', 'G4'))]] },
  rkb: { text: "Kedua-dua skala menggunakan tujuh kekunci yang sama; hanya tonik, tempat muzik berehat, yang berbeza.", facts: s => { const a = M.relAt(s); return [['playing', kn(a.h ? M.REL_MINOR : M.REL_MAJOR)], ['note', a.k >= 0 ? T.show(M.REL_SCALES[a.h][a.k]) : 'rest']]; } },
  rband: { text: "Setiap kunci yang tanda kuncinya dalam lingkungan satu aksiden daripada D major (satu, dua atau tiga sharp), kunci yang paling kerap dituju oleh petikan dalam D major.", facts: () => [["berkait rapat", M.CLOSE.map(kn).join(', ')]] },
  rtiles: { text: "Kunci mengikut susunan tanda kuncinya: major di atas, minor relatif di bawah. Jarak sepanjang baris ialah jarak dalam aksiden.", facts: s => { const t = M.TARGETS[M.relatedAt(s).k], r = M.relation(M.HOME, t); return [['key', kn(t)], ['signature', M.sigText(t)], ["dari D major", `${r.d} accidental${r.d === 1 ? '' : 's'}`], ['so', `${r.close ? 'closely' : 'distantly'} related${r.kind ? ` (${r.kind})` : ''}`]]; } },
  rhome: { text: "D major, kunci asal: dua sharp. Minor selarinya, D minor, mempunyai satu flat; minor relatifnya, B minor, dua sharp.", facts: () => [['signature', M.sigText(M.HOME)], ['relative', kn(T.relative(M.HOME))], ['parallel', kn(T.parallel(M.HOME))]] },
  oscale: { text: "Kromatik: setiap semiton. Tona penuh: setiap tona penuh. Pentatonik: lima nota daripada skala major atau minor, tiada semiton.", facts: s => { const o = M.OTHER[M.scalesAt(s).k]; return [['scale', o.title], ['notes', `${o.notes.length - 1}`], ['steps', ws(o.notes).join(' ')]]; } },
  skb: { text: "Satu oktaf, C ke C: dua belas semiton.", facts: () => [["semiton", '12'], ["tona penuh", '6']] },
  istaff: { text: "Saiz selang ialah kiraan nama huruf, kedua-dua nota termasuk: titik biru. Aksiden tidak mengubah saiz.", facts: s => { const v = IV[M.ivlAt(s).k]; return [['notes', `${T.show(M.IVL_LOW)}–${T.show(v.hi)}`], ['letters', `${M.letters(M.IVL_LOW, v.hi)}`], ['interval', M.longIv(v.iv)]]; } },
  ikb: { text: "Kualiti bergantung pada semiton: kira kekunci dari nota bawah ke nota atas.", facts: s => { const v = IV[M.ivlAt(s).k]; return [["semiton", `${M.halfSteps(M.IVL_LOW, v.hi)}`], ['interval', v.iv]]; } },
  cdis: { text: "Tritone (keempat augmented atau kelima diminished) ialah disonan: tidak mantap, cenderung beresolusi. Setiap nota bergerak satu semiton.", facts: () => M.RESOLVE.map(r => [`${r.from.map(sh).join('–')} (${M.ivName(...r.from)})`, `→ ${r.to.map(sh).join('–')} (${M.ivName(...r.to)})`]) },
  ccon: { text: "Ketiga dan keenam ialah konsonan tidak sempurna: bunyi mantap yang tidak perlu bergerak.", facts: () => [['consonant', M.CONSO.join(', ')]] },
  ckb: { text: "Setiap suara beresolusi satu semiton: ke dalam daripada kelima diminished, ke luar daripada keempat augmented.", facts: s => { const k = M.consoAt(s).k, d = M.RESOLVE.flatMap(r => [r.from, r.to])[k]; return [['now', d.map(sh).join('–')], ['interval', M.longIv(M.ivName(...d))]]; } },
  inv: { text: "Penyongsangan: nota bawah naik satu oktaf. Perfect kekal perfect, major dan minor bertukar, augmented dan diminished bertukar, dan saiz berjumlah sembilan. Kompaun: tambah oktaf, tambah tujuh pada saiz.", facts: s => { const g = M.INV_STAGES[M.invAt(s).k]; return [['interval', M.longIv(g.iv)], [g.kind === 'invert' ? 'inversion' : "ditambah satu oktaf", M.longIv(g.inv)], ["semiton", `${T.interval(g.lo, g.hi).semis} → ${g.kind === 'invert' ? 12 - T.interval(g.lo, g.hi).semis : T.interval(g.lo, g.hi).semis + 12}`]]; } },
  twrit: { text: "Bahagian ini menunjukkan pic tertulis: apa yang dibaca dan dijari pemain.", facts: () => [['written', T.show(M.WRITTEN)]] },
  tsound: { text: "Pic konsert ialah apa yang berbunyi: nota tertulis dialihkan turun mengikut transposisi alat.", facts: s => { const t = M.TRANSPOSERS[M.transposeAt(s).k]; return [['instrument', t.name], ['written', T.show(M.WRITTEN)], ['sounds', T.show(t.sounds)], ['transposition', `${M.longIv(t.iv)} lower`]]; } },
  tkb: { text: "Kunci tertulis berwarna merah; kunci yang berbunyi berwarna biru, di bawahnya mengikut transposisi.", facts: s => { const t = M.TRANSPOSERS[M.transposeAt(s).k]; return [["semiton ke bawah", `${M.halfSteps(t.sounds, M.WRITTEN)}`]]; } },
  ...Object.fromEntries(M.TIMBRES.map(tb => ['t' + tb.key, { text: `${tb.name.toLowerCase()} sintesis buku ini: ${tb.p.length} separa dengan kekuatan relatif ini, ${tb.decay ? "serangan pantas dan pudar, seperti dawai yang dipukul" : "ditahan pada kekuatan penuh selagi nota berbunyi"}. Satu hampiran, bukan rakaman.`,
    facts: () => [['family', tb.family], ['partials', `${tb.p.length}`], ['strongest', `partial ${tb.p.indexOf(Math.max(...tb.p)) + 1}`], ['attack', `${(tb.a * 1000).toFixed(0)} ms`]] }])),
  mel: { text: "Melodi dilukis sebagai pic melawan masa: konturnya. Pautan biru ialah langkah (konjunkt), yang merah lompatan (disjunkt).", facts: s => { const q = M.melodyAt(s), e = M.MEL.find(x => q >= x.t && q < x.t + x.d); return [['now', e ? T.show(e.n) : 'rest'], ['steps', `${M.STEPS_N}`], ['leaps', `${M.LEAPS_N}`], ['range', `${T.show(M.MEL_LO)}–${T.show(M.MEL_HI)}`]]; } },
  mrange: { text: "Julat: rentang dari nota terendah ke tertinggi.", facts: () => [['lowest', T.show(M.MEL_LO)], ['highest', T.show(M.MEL_HI)], ['span', M.longIv(M.MEL_RANGE)]] },
  mmotive: { text: "Motif (lompatan naik satu keempat, kemudian langkah naik) dinyatakan, diulang satu keempat lebih tinggi, dan dinyatakan sekali lagi.", facts: () => [["birai 1", M.MOTIVE.map(sh).join(' ')], ["birai 3", M.MOTIVE_UP.map(sh).join(' ')], ["dialihkan sebanyak", M.longIv(M.ivName(M.MOTIVE[0], M.MOTIVE_UP[0]))]] },
  tc: { text: "Lagu dalam C major.", facts: () => [['notes', M.MT_NOTES.map(sh).join(' ')]] },
  td: { text: "Ditransposisi naik satu kedua major: setiap nota satu huruf lebih tinggi, kunci kini D major, setiap selang dan irama tidak berubah.", facts: s => { const a = M.mtransAt(s); return [['notes', M.MT_NOTES2.map(sh).join(' ')], ['intervals', M.MT_IVS.join(' ')], ['now', a.k >= 0 ? T.show((a.h ? M.MT_NOTES2 : M.MT_NOTES)[a.k]) : 'rest']]; } },
  ...Object.fromEntries([...M.TEXTURES, ...M.DEVICES].map(x => [x.key, { text: `${x.name}: ${x.sub}. Merah ialah melodi yang kini berbunyi, biru suara-suara lain.`, facts: () => [['voices', `${x.voices.length}`], ['notes', `${x.roll.notes.length}`]] }])),
  ...Object.fromEntries(M.HEMIOLA.map(h => [h.key, { text: `${h.name}: ${h.sub}. Blok yang lebih tinggi beraksen.`, facts: () => [['notes', `${h.cells.length}${h.cells2 ? ` against ${h.cells2.length}` : ''}`], ['span', "dua birai 3/4"]] }])),
  ...Object.fromEntries(M.IRREG.map(g => [g.key, { text: `${g.name}: ${g.sub}. Atas: ketukan; bawah: pembahagiannya.`, facts: () => [['beats', g.beats.map(b => +b.toFixed(2)).join(' + ') + ' eighths'], ['divisions', `${g.divs.length}`]] }])),
};
