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
    kicker: "Bab 2", title: "Dasar-dasar musik II", sub: "tangga nada minor, interval, melodi, warna bunyi, tekstur, dan piranti ritme",
    body: `
      <p class="lede">Bab 1 membangun tangga nada mayor dari nada penuh dan nada setengah. Bab ini menambahkan modus minor, mengukur jarak antara dua nada apa pun dengan tepat, lalu menyimak cara musik dibuat: melodinya, instrumennya, lapisannya, dan ritme yang menarik melawan birama.</p>
      <p>Figur memainkan melodi pendek dalam D minor. Setiap perpindahan dari satu not ke not berikutnya adalah sebuah <b>interval</b>, dinamai menurut ukuran dan kualitasnya: ${M.OPEN_IV.slice(0, 3).map(iv => `${iv} (${M.longIv(iv)})`).join(', ')} dan seterusnya.</p>
      ${score({ clef: 'treble', key: M.MINOR_KEY, time: '4/4', notes: `${q(M.OPEN_MEL.slice(0, 4))} | ${q(M.OPEN_MEL.slice(4, 8))} | ${M.OPEN_MEL[8]}h ${M.OPEN_MEL[9]}h`, over: ['', ...M.OPEN_IV], play: true, bpm: 96, label: "Melodi dalam D minor dengan interval antara tiap pasangan not tertulis di atasnya" })}
      <p>Bab ini membahas tangga nada dan tonalitas minor, hubungan antartonalitas, tangga nada lain, interval dan pembalikannya, instrumen transposisi, warna bunyi, melodi, tekstur, dan piranti ritme seperti sinkopasi dan hemiola. Ujian meminta kamu mendengar semuanya dan juga membacanya, jadi setiap contoh dapat diputar.</p>`,
    cam: { target: [ST.open + 0.4, 2.2, 0], az: -6, el: 16, dist: 56 }, lit: 'omel', look: {}, scene: 'open',
    fig: "Sebuah melodi, interval demi interval",
  },
  {
    kicker: '2.1', title: "Tangga nada minor natural", sub: "W H W W H W W; tanda kunci minor",
    body: `
      <p class="lede">Tangga nada minor adalah delapan not dari tonika sampai oktafnya, setiap huruf dipakai sekali, seperti tangga nada mayor, tetapi dengan pola langkah yang berbeda. Bentuk dasarnya adalah tangga nada <b>minor natural</b>.</p>
      ${tex(ws(nat).join('\\;'))}
      <p>Nada setengahnya jatuh antara ${deg(2)} dan ${deg(3)}, serta antara ${deg(5)} dan ${deg(6)}. Dibandingkan dengan tangga nada mayor pada tonika yang sama, minor natural menurunkan ${degs(lowered)} setengah nada: D mayor memiliki ${dMaj.map(sh).join(' ')}; D minor memiliki ${nat.map(sh).join(' ')}.</p>
      ${score({ clef: 'treble', key: M.MINOR_KEY, notes: q(nat), under: nat.map((_, i) => `${i % 7 + 1}`), play: true, bpm: 120, label: "Tangga nada D minor natural, satu mol pada tanda kunci" })}
      <p>Derajat tangga nada mempertahankan namanya (tonika, supertonika, mediant …), dengan satu perubahan: dalam minor natural ${deg(7)} berada satu nada penuh di bawah tonika, jadi ia <b>subtonika</b>, bukan nada pemimpin.</p>
      <p>Setiap tonalitas minor memakai tanda kunci yang dibutuhkan tangga nada minor naturalnya: D minor memiliki ${M.sigText('d')} (B♭), C minor ${M.sigText('c')}, E minor ${M.sigText('e')}. Dengarkan perbedaan yang dibuat ${deg(3)} yang diturunkan:</p>
      ${listen(`${q(dMaj.slice(0, 5))} D4h`, { bpm: 110, text: "D mayor: 1 2 3 4 5 1" })} ${listen(`${q(nat.slice(0, 5))} D4h`, { bpm: 110, text: "D minor: 1 2 3 4 5 1" })}`,
    cam: { target: [ST.minor, 1.8, 0], az: -4, el: 16, dist: 66 }, lit: 'mscale', look: {}, scene: 'minor',
    fig: "D minor, tiga bentuk",
  },
  {
    kicker: '2.1', title: "Minor harmonis dan melodis", sub: "menaikkan 7̂, serta 6̂ dan 7̂, untuk mendapatkan nada pemimpin",
    body: `
      <p class="lede">Musik dalam tonalitas minor sering meminjam nada pemimpin dari tangga nada mayor. Dua bentuk ubahan dari minor natural melakukan hal ini, dan melodi memakai ketiga bentuk.</p>
      <ul>
        <li><b>Minor harmonis</b> menaikkan ${deg(7)} setengah nada (dalam D minor, C menjadi C♯). ${deg(7)} yang dinaikkan adalah nada pemimpin, ${M.longIv(M.LT('harmonic'))} di bawah tonika. Antara ${deg(6)} dan ${deg(7)} ia meninggalkan <b>sekunda augmentasi</b> (B♭–C♯, ${M.halfSteps('Bb4', 'C#5')} nada setengah), bunyi khas tangga nada ini.</li>
        <li><b>Minor melodis</b> menaikkan ${deg(6)} dan ${deg(7)} saat naik (B♮ dan C♯), menghaluskan sekunda augmentasi; saat turun ia kembali ke minor natural (C♮, B♭), karena garis menurun tidak membutuhkan nada pemimpin.</li>
      </ul>
      ${score({ clef: 'treble', key: M.MINOR_KEY, notes: q(harm), under: ws(harm).concat('').map((w, i) => i ? ws(harm)[i - 1] : ''), play: true, bpm: 120, label: "D minor harmonis dengan langkah-langkahnya; sekunda augmentasi antara B mol dan C kres" })}
      ${score({ clef: 'treble', key: M.MINOR_KEY, notes: q(M.formNotes('melodic')), play: true, bpm: 132, label: "D minor melodis menaik dengan B natural dan C kres, menurun dengan C natural dan B mol" })}
      <p>Nada yang dinaikkan ditulis sebagai tanda kromatis dalam musiknya; tanda kunci tetap milik minor natural. Figur memainkan D minor dalam tiap bentuk, naik dan turun, dengan nada yang dinaikkan berwarna biru.</p>
      ${tbl(['form', 'up', 'down'], [['natural', T.scale(M.MINOR_TONIC, 'natural').map(sh).join(' '), "sama"], ['harmonic', harm.map(sh).join(' '), "sama"], ['melodic', mel.map(sh).join(' '), nat.slice().reverse().map(sh).join(' ')]])}`,
    cam: { target: [ST.minor + 0.6, 1.2, 0.6], az: 6, el: 24, dist: 58 }, lit: 'mkb', look: {}, scene: 'minor',
    fig: "Natural, harmonis, melodis",
  },
  {
    kicker: '2.2', title: "Tonalitas relatif", sub: "satu tanda kunci, satu tonalitas mayor dan satu minor",
    body: `
      <p class="lede">Setiap tanda kunci melayani dua tonalitas: tonalitas mayor dan <b>minor relatif</b>-nya. Keduanya berbagi ketujuh not tetapi memiliki tonika yang berbeda. D mayor dan B minor sama-sama memiliki dua kres; tonikanya D dan B.</p>
      <p>Tonika minor relatif adalah ${deg(6)} dari tangga nada mayor, satu terts minor di bawah tonika mayor. Figur memainkan G mayor lalu E minor: tujuh tuts yang sama, satu kres, tetapi nada rumah yang berbeda.</p>
      ${score({ clef: 'treble', key: M.REL_MAJOR, time: '4/4', notes: "G4q B4q D5q B4q | C5q A4q F#4q A4q | G4h. rq", play: true, bpm: 100, label: "Frasa dalam G mayor: satu kres, berakhir pada G" })}
      ${score({ clef: 'treble', key: M.REL_MINOR, time: '4/4', notes: "E4q G4q B4q G4q | A4q F#4q D#4q F#4q | E4h. rq", play: true, bpm: 100, label: "Frasa dalam E minor: satu kres yang sama, D kres yang dinaikkan, berakhir pada E" })}
      <p>Jadi tanda kunci saja tidak menamai tonalitas. Lihat di mana musik menetap, terutama not dan akor pertama serta terakhirnya, dan carilah ${deg(7)} yang dinaikkan pada tonalitas minor: D♯ dalam karya satu kres menunjuk ke E minor.</p>
      ${tbl(['signature', ...[0, 1, 2, 3, 4].map(n => n ? `${n}♯` : 'none'), ...[1, 2, 3, 4].map(n => `${n}♭`)], [['major', ...[0, 1, 2, 3, 4, -1, -2, -3, -4].map(n => sh(T.fromCount(n) + '4'))], ["minor relatif", ...[0, 1, 2, 3, 4, -1, -2, -3, -4].map(n => sh(T.key(T.fromCount(n, 'minor')).tonic + '4').toLowerCase())]])}
      <p>Tanda kunci minor ditulis persis seperti tanda kunci mayor relatifnya: C minor dengan tiga mol, F♯ minor dengan tiga kres.</p>
      ${score({ clef: 'bass', key: 'c', notes: q(T.keyScale('c', 'natural', 2).slice(0, 5)) + ' C3h', play: true, bpm: 110, label: "C minor pada kunci bas: tiga mol" })}
      <p>Mayor dan minor adalah dua <b>modus</b> dari sebuah tonalitas. Beralih dari G mayor ke G minor adalah <b>perubahan modus</b>; beralih ke minor relatif adalah perubahan tonalitas. Pada bagian mendengarkan dalam ujian, kamu mungkin ditanya apakah musik berpindah dari mayor ke minor relatifnya, tetapi tidak pernah diminta menamai tonalitasnya.</p>`,
    cam: { target: [ST.relative - 0.4, 1.4, 0], az: -4, el: 12, dist: 56 }, lit: 'rmin', look: {}, scene: 'relative',
    fig: "Dua tonalitas, satu tanda kunci",
  },
  {
    kicker: '2.3', title: "Hubungan antartonalitas", sub: "paralel, berkerabat dekat, berkerabat jauh",
    body: `
      <p class="lede">Saat musik berpindah ke tonalitas baru, hubungan tonalitas baru itu dengan yang lama menentukan seberapa jauh terasa perjalanannya. Tanda kunci memberi tahu kamu.</p>
      <ul>
        <li><b>Tonalitas paralel</b> berbagi tonika tetapi tidak tanda kunci: D mayor (${M.sigText('D')}) dan D minor (${M.sigText('d')}).</li>
        <li><b>Tonalitas berkerabat dekat</b> memiliki tanda kunci yang berbeda paling banyak satu tanda kromatis dari yang asli. Untuk D mayor: ${M.closeOf('D').map(kn).join(', ')}. Inilah tonalitas yang paling sering dituju musik. Tonalitas relatif selalu termasuk salah satunya.</li>
        <li><b>Tonalitas berkerabat jauh</b> berbeda lebih dari satu tanda kromatis. Tonalitas paralel selalu berkerabat jauh: D mayor ke D minor berbeda tiga tanda kromatis.</li>
      </ul>
      <p>Cara kedua menemukan tonalitas berkerabat dekat: itulah tonalitas yang triad tonikanya adalah triad mayor dan minor dari tonalitas asli. Dalam D mayor, itu berada pada ${M.CLOSE_DEG.map(c => `${deg(c.d)} (${kn(c.key)})`).join(', ')}.</p>
      ${tbl(["dari D mayor ke", 'signature', 'difference', 'relationship'], M.TARGETS.map(t => { const r = M.relation(M.HOME, t); return [kn(t), M.sigText(t), `${r.d}`, `${r.kind ? r.kind + ', ' : ''}${r.close ? 'closely' : 'distantly'} related`]; }))}
      <p>Pada figur, tonalitas mayor berderet di atas menurut tanda kuncinya, minor relatif di bawahnya; D mayor berwarna biru, dan pita berbayang memuat setiap tonalitas dalam satu tanda kromatis darinya. Tonalitas minor bekerja dengan cara sama: tonalitas berkerabat dekat A minor adalah ${M.closeOf('a').map(kn).join(', ')}.</p>
      ${listen(`D4q F#4q A4q D5q A4q F#4q D4h ${q(['D4', 'F4', 'A4', 'D5', 'A4', 'F4'])} D4h`, { bpm: 120, text: "D mayor, lalu D minor: perubahan modus" })}`,
    cam: { target: [ST.related - 0.6, 0.0, 0], az: -2, el: 6, dist: 54 }, lit: 'rtiles', look: {}, scene: 'related',
    fig: "Tonalitas di sekitar D mayor",
  },
  {
    kicker: '2.4', title: "Tangga nada lain", sub: "kromatis, whole-tone, pentatonik",
    body: `
      <p class="lede">Selain mayor dan minor, tiga tangga nada lain sering menyediakan melodi.</p>
      <ul>
        <li><b>Tangga nada kromatis</b> memiliki kedua belas nada, masing-masing berjarak setengah nada dari berikutnya. Biasanya dieja dengan kres saat naik dan mol saat turun.</li>
        <li><b>Tangga nada whole-tone</b> memiliki enam not, masing-masing berjarak satu nada penuh dari berikutnya. Tanpa nada setengah, tidak ada not yang terdengar seperti tonika, sehingga musiknya seakan melayang.</li>
        <li><b>Tangga nada pentatonik</b> memiliki lima nada yang diambil dari tangga nada mayor atau minor. <b>Pentatonik mayor</b> adalah ${degs([1, 2, 3, 5, 6])} dari tangga nada mayor; <b>pentatonik minor</b> adalah ${degs([1, 3, 4, 5, 7])} dari minor natural. Tanpa nada setengah, ini adalah tangga nada banyak lagu rakyat. Tuts hitam piano adalah salah satunya: ${T.scale('Gb4', 'pentatonic').slice(0, 5).map(sh).join(' ')}.</li>
      </ul>
      ${M.OTHER.map(o => score({ clef: 'treble', notes: q(o.notes, 'e'), beam: false, play: true, bpm: 132, label: `Tangga nada ${o.title.toLowerCase()} pada C` }) + `<p style="margin-top:-6px"><b>${o.title}</b> on C: ${o.notes.slice(0, -1).map(sh).join(' ')} (${ws(o.notes).join(' ')})</p>`).join('')}`,
    cam: { target: [ST.scales - 0.2, 1.8, 0], az: -4, el: 16, dist: 50 }, lit: 'oscale', look: {}, scene: 'scales',
    fig: "Empat tangga nada lain pada C",
  },
  {
    kicker: '2.5', title: "Ukuran dan kualitas interval", sub: "hitung hurufnya; hitung nada setengahnya",
    body: `
      <p class="lede"><b>Interval</b> adalah jarak antara dua nada, dinamai menurut <b>ukuran</b> (sekunda, terts, kuint …) dan <b>kualitas</b> (murni, mayor, minor, augmentasi, atau diminuasi): sekunda mayor, septim diminuasi.</p>
      <p><b>Ukuran</b>: hitung nama huruf dari not bawah ke not atas, keduanya termasuk. C naik ke E adalah C, D, E: terts, apa pun tanda kromatisnya. Pada figur, titik biru menghitung garis dan spasi.</p>
      <p><b>Kualitas</b>: hitung nada setengahnya. Prima, kuart, kuint, dan oktaf adalah <b>murni</b>; sekunda, terts, sekta, dan septim adalah <b>mayor</b> atau <b>minor</b> (lebih kecil setengah nada). Satu nada setengah lebih besar dari murni atau mayor adalah <b>augmentasi</b>; satu lebih kecil dari murni atau minor adalah <b>diminuasi</b>.</p>
      ${tbl(['notes', 'interval', 'name', 'letters', "nada setengah"], IV.map(ivRow))}
      <p>Jalan pintas: setiap not tangga nada mayor di atas not bawah adalah interval mayor atau murni di atasnya (C ke ${T.scale('C4').slice(1).map(sh).join(', ')}: ${M.MAJOR_ABOVE.slice(1).join(', ')}). Bandingkan not atas dengan tangga nadanya, lalu sesuaikan.</p>
      ${score({ clef: 'treble', notes: IV.map(v => `[${M.IVL_LOW} ${v.hi}]h`).join(' '), over: IV.map(v => v.iv), play: true, bpm: 100, label: "Tiga belas interval di atas C tengah, dari sekunda minor sampai oktaf" })}
      <p>Beberapa interval punya nama sendiri: <b>prima</b>, dua not pada nada yang sama, dan <b>tritonus</b>, enam nada setengah, kuart augmentasi atau kuint diminuasi. Keduanya adalah <b>padanan enharmonis</b>: terdengar sama tetapi dieja berbeda. D naik ke G♯ adalah ${M.longIv(M.ivName('D4', 'G#4'))}; D naik ke A♭ adalah ${M.longIv(M.ivName('D4', 'Ab4'))}.</p>`,
    cam: { target: [ST.ivl - 0.4, 1.2, 0], az: -4, el: 14, dist: 46 }, lit: 'istaff', look: {}, scene: 'ivl',
    fig: "Ukuran dan kualitas di atas C",
  },
  {
    kicker: '2.5', title: "Interval harmonis dan melodis; konsonansi", sub: "bersamaan atau bergantian; langkah dan lompatan; stabil dan tidak stabil",
    body: `
      <p class="lede"><b>Interval harmonis</b> membunyikan kedua notanya bersamaan; <b>interval melodis</b> membunyikannya satu demi satu.</p>
      ${score({ clef: 'treble', notes: "C4h E4h [C4 E4]w", under: ['melodic', '', 'harmonic'], play: true, bpm: 80, label: "Terts mayor, melodis lalu harmonis" })}
      <p>Interval melodis ada dua jenis: <b>langkah</b> bergerak ke nama huruf berikutnya (C naik ke D), dan <b>lompatan</b> adalah yang lebih besar dari itu (C naik ke E).</p>
      <p>Interval <b>konsonan</b> bersifat stabil: tidak punya kecenderungan alami untuk bergerak. Interval <b>disonan</b> tidak stabil dan cenderung bergerak, atau <b>beresolusi</b>, ke bunyi yang lebih stabil.</p>
      ${tbl(['', 'intervals'], [["konsonansi murni", "prima, kuint murni, oktaf"], ["konsonansi tak murni", "terts dan sekta mayor dan minor"], ['dissonances', "sekunda, septim, interval augmentasi dan diminuasi (tritonus)"], ['depends', "kuart murni: disonan di atas bas, konsonan di antara suara-suara atas"]])}
      <p>Tritonus memperlihatkan tarikan sebuah disonansi. Pada figur, kuint diminuasi (${M.RESOLVE[0].from.map(sh).join('–')}) beresolusi <b>ke dalam</b>, tiap not setengah nada, menjadi terts (${M.RESOLVE[0].to.map(sh).join('–')}); pembaliknya, kuart augmentasi (${M.RESOLVE[1].from.map(sh).join('–')}), beresolusi <b>ke luar</b> menjadi sekta (${M.RESOLVE[1].to.map(sh).join('–')}).</p>
      ${score({ clef: 'treble', notes: M.RESOLVE.flatMap(r => [`[${r.from.join(' ')}]h!`, `[${r.to.join(' ')}]h~`]).join(' '), under: M.RESOLVE.flatMap(r => [M.ivName(...r.from), M.ivName(...r.to)]), play: true, bpm: 60, label: "Kuint diminuasi beresolusi ke dalam menjadi terts mayor; kuart augmentasi beresolusi ke luar menjadi sekta minor" })}`,
    cam: { target: [ST.conso, 1.0, 0], az: -4, el: 14, dist: 52 }, lit: 'cdis', look: {}, scene: 'conso',
    fig: "Tritonus beresolusi",
  },
  {
    kicker: '2.6', title: "Pembalikan dan interval majemuk", sub: "ukuran yang berjumlah sembilan; interval di luar oktaf",
    body: `
      <p class="lede">Untuk <b>membalik</b> sebuah interval, naikkan not bawahnya satu oktaf (atau turunkan not atasnya satu oktaf). Interval dan pembaliknya bersama-sama membentuk satu oktaf murni.</p>
      <ul>
        <li>Ukurannya selalu berjumlah <b>sembilan</b>: sekunda dibalik menjadi septim, terts menjadi sekta, kuart menjadi kuint.</li>
        <li>Kualitasnya bertukar: ${M.INV_RULES.map(([a, b]) => a === b ? `<b>${a}</b> tetap ${b}` : `<b>${a}</b> menjadi ${b}`).join(', ')}.</li>
      </ul>
      ${tbl(['interval', 'inversion', 'sizes'], M.INV_STAGES.filter(g => g.kind === 'invert').map(g => [`${sh(g.lo)}–${sh(g.hi)}: ${M.longIv(g.iv)}`, `${sh(g.hi)}–${sh(g.lo)}: ${M.longIv(g.inv)}`, `${T.ivl(g.iv).size} + ${T.ivl(g.inv).size} = 9`]))}
      ${score({ clef: 'treble', notes: M.INV_STAGES.filter(g => g.kind === 'invert').map(g => `[${g.lo} ${g.hi}]h [${g.hi} ${T.transpose(g.lo, 'P8')}]h`).join(' | '), over: M.INV_STAGES.filter(g => g.kind === 'invert').flatMap(g => [g.iv, g.inv]), play: true, bpm: 80, label: "Empat interval di atas C tengah dan pembaliknya" })}
      <p>Pembalikan adalah cara cepat menamai interval besar: C naik ke A sulit dihitung, tetapi pembaliknya A naik ke C adalah terts minor, jadi C–A adalah sekta mayor.</p>
      <p>Interval sampai satu oktaf disebut <b>sederhana</b>. Tambahkan satu oktaf dan interval menjadi <b>majemuk</b>: ukurannya bertambah tujuh dan kualitasnya tetap. Terts mayor ditambah oktaf adalah <b>${M.longIv(M.INV_STAGES[4].inv)}</b>; kuint murni ditambah oktaf adalah ${M.longIv(T.interval('C4', 'G5').name)}; sekunda mayor ditambah oktaf adalah ${M.longIv(T.interval('C4', 'D5').name)}. Interval majemuk memuat kelas nada yang sama dengan bentuk sederhananya, di oktaf yang berbeda, sehingga keduanya terdengar mirip.</p>
      ${score({ clef: 'treble', notes: `[${M.COMPOUND.lo} ${M.COMPOUND.hi}]h [${M.COMPOUND.lo} ${T.transpose(M.COMPOUND.hi, 'P8')}]h`, over: [M.INV_STAGES[4].iv, M.INV_STAGES[4].inv], play: true, bpm: 70, label: "Terts mayor dan desim mayor di atas C tengah" })}`,
    cam: { target: [ST.invert, 3.6, 0], az: -3, el: 8, dist: 50 }, lit: 'inv', look: {}, scene: 'invert',
    fig: "Naik satu oktaf",
  },
  {
    kicker: '2.7', title: "Instrumen transposisi", sub: "nada tertulis dan nada yang berbunyi (konser)",
    body: `
      <p class="lede"><b>Instrumen transposisi</b> membunyikan nada yang berbeda dari yang tertulis pada partnya. Partitur band dan orkestra sering memuat beberapa di antaranya, sehingga not-nya harus diubah ke <b>nada konser</b> sebelum kamu menganalisis harmoninya.</p>
      <p>${cl.name.replace('Clarinet', 'clarinet')} berbunyi ${M.longIv(cl.iv)} di bawah not yang tertulis: tertulis ${T.show(M.WRITTEN)} berbunyi ${T.show(cl.sounds)}. Untuk menemukan nada konser, turunkan setiap not tertulis sebesar transposisinya; untuk menulis part dari nada konser, naikkan setiap not. Tanda kunci ikut bergeser.</p>
      ${tbl(['instrument', 'sounds', "C5 tertulis berbunyi"], [...M.TRANSPOSERS.map(t => [`${t.name} (juga ${t.also})`, `${M.longIv(t.iv)} lebih rendah`, T.show(t.sounds)])])}
      <p>Nama instrumen adalah nada konser dari C tertulisnya. Beberapa instrumen bertransposisi hanya dalam oktaf: ${M.OCTAVE_T.slice(0, 3).map(([i, d]) => `${i} sounds ${d}`).join(', ')} dari yang tertulis.</p>
      <p>Klarinet B♭ yang memainkan melodi C mayor nada konser ini membacanya satu sekunda mayor lebih tinggi, dalam ${kn(T.name(M.toWrite('C4', cl.iv)))}:</p>
      ${score({ clef: 'treble', key: 'C', time: '4/4', notes: M.MT_TUNE, play: true, bpm: 110, timbre: 'clarinet', label: "Melodi pada nada konser dalam C mayor" })}
      ${score({ clef: 'treble', key: T.name(M.toWrite('C4', cl.iv)), time: '4/4', notes: M.transTokens(M.MT_TUNE, cl.iv), label: "Melodi yang sama ditulis untuk klarinet dalam B mol, satu sekunda mayor lebih tinggi, dalam D mayor" })}
      ${listen(M.MT_TUNE, { bpm: 110, timbre: 'clarinet', text: "Part klarinet, sebagaimana berbunyi" })}
      <p>Part tertulis dan melodi nada konser terdengar sama. Dalam ujian, transposisinya selalu dinyatakan (misalnya, “Klarinet dalam B♭, berbunyi satu sekunda mayor di bawah nada yang tertulis”); kamu tidak perlu menghafalnya, hanya menerapkannya, meskipun instrumen yang bertransposisi satu oktaf (seperti kontrabas) mungkin tidak ditandai.</p>`,
    cam: { target: [ST.transpose, 1.6, 0], az: -3, el: 12, dist: 58 }, lit: 'tsound', look: {}, scene: 'transpose',
    fig: "C tertulis, tiga bunyi",
  },
  {
    kicker: '2.8', title: "Warna bunyi", sub: "warna sebuah bunyi; keluarga instrumen dan ansambel",
    body: `
      <p class="lede"><b>Warna bunyi</b> (timbre) adalah kualitas yang membuat flute dan trompet terdengar berbeda pada nada yang sama. Ia berasal dari cara bunyi dihasilkan: senar yang digesek, lidah yang bergetar, bibir yang berdengung, senar yang dipukul.</p>
      <p>Setiap bunyi bernada adalah campuran nada dasar dan <b>parsial</b> yang lebih tinggi; campuran itu, serta cara bunyi dimulai dan meluruh, membentuk warna bunyi. Figur memperlihatkan resep yang dipakai sintesiser buku ini untuk keenam warna bunyinya. Ini adalah <b>pendekatan sintesis</b>, bukan rekaman: cukup dekat untuk mendengar bahwa warna bunyi berbeda, bukan seperti bunyi orkestra sungguhan.</p>
      <p>${M.TIMBRES.map(tb => listen(M.TIMBRE_TUNE, { bpm: 96, timbre: tb.key, text: tb.name })).join(' ')}</p>
      ${tbl(['family', 'members'], M.FAMILIES.map(([f, m]) => [f, m]))}
      <p><b>Alat tiup</b> adalah alat tiup kayu dan tiup logam bersama-sama. <b>Seksi ritme</b> (inti ansambel jazz) adalah instrumen harmoni seperti piano atau gitar, instrumen bas (biasanya kontrabas), dan biasanya satu set drum. Dalam <b>basso continuo</b> Barok, instrumen harmoni (sering klavesin) dan instrumen bas (seperti cello) menyediakan inti bunyi. Suara manusia juga memiliki warna bunyi: sopran, alto, tenor, dan bas, dari tinggi ke rendah.</p>
      <p>Beberapa <b>media penampilan</b> standar: orkestra gesek, kuartet gesek (dua biola, viola, cello), paduan suara SATB, kuintet tiup logam, trio jazz, piano solo.</p>
      <p>Warna bunyi juga berubah menurut <b>register</b>, bagian jangkauan instrumen yang dipakai. Register yang paling nyaman disebut <b>tessitura</b>; komponis kadang menuju ekstrem untuk efek tertentu.</p>
      ${listen(M.transTokens(M.TIMBRE_TUNE, '-P8'), { bpm: 96, timbre: 'clarinet', text: "Klarinet, register rendah" })} ${listen(M.TIMBRE_TUNE, { bpm: 96, timbre: 'clarinet', text: "Klarinet, register tengah" })}`,
    cam: { target: [ST.timbre, 0.4, 0], az: -2, el: 4, dist: 58 }, lit: 'tclarinet', look: {}, scene: 'timbre',
    fig: "Enam warna bunyi, parsial demi parsial",
  },
  {
    kicker: '2.9', title: "Ciri-ciri melodi", sub: "kontur, konjungt dan disjungt, register dan jangkauan, motif, penyuaraan teks",
    body: `
      <p class="lede"><b>Melodi</b> adalah tinggi nada dan ritme bersama-sama: rangkaian nada dalam waktu yang membentuk pernyataan musikal. Melodi berasal dari tangga nada dan modus dan biasanya dibangun dari motif dan frasa.</p>
      ${score({ clef: 'treble', key: M.MEL_KEY, time: '4/4', notes: M.MELODY.split(' | ').slice(0, 4).join(' | '), label: "Melodi buatan kita sendiri dalam G mayor, birama 1 sampai 4" })}
      ${score({ clef: 'treble', key: M.MEL_KEY, notes: M.MELODY.split(' | ').slice(4).join(' | '), play: true, bpm: 110, label: "Birama 5 sampai 7; Putar membunyikan seluruh melodi" }).replace(/data-play="[^"]*"/, `data-play="${M.MELODY}"`)}
      <ul>
        <li><b>Kontur</b> adalah bentuknya: naik turunnya nada. Yang ini mendaki ke titik tertingginya, ${T.show(M.MEL_HI)}, pada birama 3, lalu turun kembali.</li>
        <li>Gerak <b>konjungt</b> bergerak dengan langkah; <b>disjungt</b> dengan lompatan. Melodi ini kebanyakan konjungt: ${M.STEPS_N} langkah dan ${M.LEAPS_N} lompatan (biru dan merah pada figur).</li>
        <li><b>Register</b> adalah seberapa tinggi atau rendah melodi, atau sebagiannya, berada; <b>jangkauan</b> adalah rentang dari not terendah ke tertinggi: di sini ${T.show(M.MEL_LO)} sampai ${T.show(M.MEL_HI)}, sebuah ${M.longIv(M.MEL_RANGE)}.</li>
        <li><b>Motif</b> adalah gagasan pendek yang berulang dan dikembangkan. Birama 1 (${M.MOTIVE.map(sh).join(' ')}) kembali satu kuart lebih tinggi pada birama 3 (${M.MOTIVE_UP.map(sh).join(' ')}) dan sekali lagi pada birama 5. Motif bisa dikembangkan pada tinggi nadanya saja, ritmenya saja, atau keduanya.</li>
      </ul>
      <p>Dalam musik vokal, teks disetel pada melodi. Satu not untuk setiap suku kata disebut <b>silabis</b>; beberapa not pada satu suku kata disebut <b>melismatis</b>, dan setiap bagian seperti itu adalah <b>melisma</b>.</p>
      ${score({ clef: 'treble', key: M.MEL_KEY, time: '4/4', notes: "G4q A4q B4q G4q | D5h B4h", under: ["Nyanyikan", 'we', 'a', 'new', 'song', 'now'], play: true, bpm: 100, label: "Silabis: satu not per suku kata" })}
      ${score({ clef: 'treble', key: M.MEL_KEY, time: '4/4', notes: "G4e A4e B4e C5e D5e C5e B4e A4e | B4h G4h", under: ['Glo—', '', '', '', '', '', '', '', 'ri-', 'a'], play: true, bpm: 100, label: "Melismatis: delapan not pada suku kata Glo" })}`,
    cam: { target: [ST.melody + 1.0, 0.6, 0], az: -3, el: 4, dist: 62 }, lit: 'mel', look: {}, scene: 'melody',
    fig: "Kontur, langkah, dan lompatan",
  },
  {
    kicker: '2.10', title: "Transposisi melodis", sub: "lagu yang sama pada tingkat nada baru",
    body: `
      <p class="lede"><b>Mentransposisi</b> melodi berarti memindahkannya ke tingkat nada baru sambil mempertahankan interval dan ritmenya. Lagunya sama, lebih tinggi atau lebih rendah, dan biasanya dalam tonalitas baru.</p>
      <p>Melodi C mayor yang ditransposisi naik satu nada penuh (sekunda mayor) berada dalam D mayor:</p>
      ${score({ clef: 'treble', key: M.MT_KEY, time: '4/4', notes: M.MT_TUNE, play: true, bpm: 110, label: "Melodi dalam C mayor" })}
      ${score({ clef: 'treble', key: M.MT_KEY2, time: '4/4', notes: M.MT_UP, play: true, bpm: 110, label: "Melodi yang sama ditransposisi naik satu sekunda mayor ke D mayor" })}
      <p>Setiap interval antara not yang bersebelahan tidak berubah (${M.MT_IVS.join(', ')}), sehingga lagunya jelas dikenali sebagai lagu yang sama.</p>
      <p>Metode yang pasti:</p>
      <ol>
        <li>Tulis tanda kunci baru (naik sekunda mayor dari C: ${kn(M.MT_KEY2)}, ${M.sigText(M.MT_KEY2)}).</li>
        <li>Geser setiap not sebanyak nama huruf yang sama (sekunda: naik satu huruf), pertahankan ritmenya.</li>
        <li>Periksa setiap tanda kromatis: not yang dinaikkan pada aslinya dinaikkan pada salinannya. ${sh('F#4')} dalam C menjadi ${sh(T.transpose('F#4', M.MT_IV))} dalam D.</li>
      </ol>
      <p>Melodi yang sama turun satu terts minor berada dalam ${kn(T.name(T.transpose('C4', '-m3')))}:</p>
      ${score({ clef: 'treble', key: T.name(T.transpose('C4', '-m3')), time: '4/4', notes: M.transTokens(M.MT_TUNE, '-m3'), play: true, bpm: 110, label: "Melodi ditransposisi turun satu terts minor ke A mayor" })}`,
    cam: { target: [ST.mtrans + 0.6, 3.2, 0], az: -3, el: 8, dist: 54 }, lit: 'td', look: {}, scene: 'mtrans',
    fig: "Naik satu nada penuh",
  },
  {
    kicker: '2.11', title: "Jenis tekstur", sub: "monofoni, homofoni, polifoni, heterofoni",
    body: `
      <p class="lede"><b>Tekstur</b> adalah cara lapisan-lapisan musik bergabung menjadi satu bunyi. Ia bergantung pada berapa banyak garis yang ada, jenis garis apa itu, dan bagaimana semuanya menyatu; warna bunyi, kepadatan dan jarak antarnada, serta jangkauan yang dicakup juga membentuknya.</p>
      <ul>
        <li><b>Monofoni</b>: satu garis melodis, sendirian atau digandakan dalam unison atau oktaf.</li>
        <li><b>Homofoni</b>: satu melodi yang ditopang akor. Dalam <b>homofoni akordal</b> setiap suara bergerak dalam ritme yang sama, seperti dalam himne; dalam <b>melodi dengan iringan</b> akor bergerak dalam polanya sendiri di bawah lagu.</li>
        <li><b>Polifoni</b>: dua garis melodis mandiri atau lebih sekaligus. Ia <b>imitatif</b> bila garis-garisnya bergiliran mengambil gagasan yang sama, <b>nonimitatif</b> bila tidak. Menggubah musik polifonik, dan tekstur yang dihasilkan, disebut <b>kontrapung</b> (kontrapuntal).</li>
        <li><b>Heterofoni</b>: dua pemain atau lebih memainkan versi melodi yang sama pada saat yang sama, salah satunya mungkin dihias.</li>
      </ul>
      <p>Istilah-istilah ini berupa kata benda dan kata sifat: homofoni, bagian homofonik. <b>Kanon</b> adalah imitasi ketat sepanjang karya; <b>panggil dan jawab</b> menyilihkan frasa pemimpin dengan jawaban kelompok.</p>
      ${M.TEXTURES.map(x => score({ staves: x.voices.length === 3 ? [{ clef: 'treble', voices: [{ notes: x.voices[0], stem: 'up' }, { notes: x.voices[1], stem: 'down' }] }, { clef: 'bass', voices: [{ notes: x.voices[2] }] }] : [{ clef: 'treble', voices: x.voices.map((v, i) => ({ notes: v, stem: x.voices.length > 1 ? (i ? 'down' : 'up') : 'auto' })) }], time: '4/4', play: true, bpm: 100, label: `${x.name}: ${x.sub}` }) + `<p style="margin-top:-6px"><b>${x.name}</b>: ${x.sub}</p>`).join('')}`,
    cam: { target: [ST.texture - 0.6, 0.4, 0], az: -2, el: 4, dist: 58 }, lit: 'xhomo', look: {}, scene: 'texture',
    fig: "Satu lagu, empat tekstur",
  },
  {
    kicker: '2.12', title: "Piranti tekstur", sub: "Bas Alberti, bas berjalan, ostinato, imitasi, dan lainnya",
    body: `
      <p class="lede">Selain jenisnya, tekstur dijelaskan oleh piranti yang membangunnya.</p>
      <ul>
        <li><b>Bas Alberti</b>: iringan yang memecah setiap akor menjadi pola rendah, tinggi, tengah, tinggi, umum dalam musik keyboard Klasik.</li>
        <li><b>Bas berjalan</b>: garis bas dari not-not yang stabil dan rata (biasanya not seperempat), kebanyakan bergerak bertahap, khas jazz dan banyak musik Barok.</li>
        <li><b>Ostinato</b>: pola pendek yang diulang terus-menerus, sering di bas.</li>
        <li><b>Imitasi</b>: satu suara mengulang gagasan yang baru saja dinyatakan suara lain; <b>kanon</b> mempertahankannya sepanjang karya. <b>Kontramelodi</b> adalah melodi kedua yang dihadapkan pada melodi utama.</li>
        <li><b>Penggandaan</b>: dua part memainkan garis yang sama, dalam unison atau oktaf. <b>Solo</b> adalah satu pemain; <b>soli</b> satu seksi yang bermain bersama sebagai kelompok unggulan; <b>tutti</b> semuanya. <b>Iringan</b> adalah bahan yang menopang melodi.</li>
      </ul>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.DEVICES[0].voices[0] }] }, { clef: 'treble', voices: [{ notes: M.DEVICES[0].voices[1] }] }], time: '4/4', play: true, bpm: 100, label: "Bas Alberti: C G E G di bawah melodi" })}
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.DEVICES[1].voices[0] }] }, { clef: 'bass', voices: [{ notes: M.DEVICES[1].voices[1] }] }], time: '4/4', play: true, bpm: 100, label: "Bas berjalan dalam not seperempat di bawah akor yang ditahan" })}
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.DEVICES[2].voices[0] }] }, { clef: 'bass', voices: [{ notes: M.DEVICES[2].voices[1] }] }], time: '4/4', play: true, bpm: 100, label: "Sebuah ostinato: figur bas satu birama yang sama dua kali" })}
      <p><i>Frère Jacques</i>, lagu bulat rakyat Prancis, adalah kanon: suara kedua masuk satu birama kemudian dengan lagu yang sama.</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.DEVICES[3].voices[0] }] }, { clef: 'treble', voices: [{ notes: M.DEVICES[3].voices[1] }] }], time: '4/4', play: true, bpm: 100, label: "Frère Jacques sebagai kanon: suara kedua masuk satu birama kemudian, satu oktaf lebih rendah" })}`,
    cam: { target: [ST.devices - 0.6, 0.4, 0], az: -2, el: 4, dist: 58 }, lit: 'dalb', look: {}, scene: 'devices',
    fig: "Empat piranti tekstur",
  },
  {
    kicker: '2.13', title: "Sinkopasi, hemiola, dan poliritme", sub: "ritme yang menarik melawan birama",
    body: `
      <p class="lede">Beberapa piranti ritme menghidupkan musik dengan menantang keteraturan biramanya.</p>
      <p><b>Sinkopasi</b> meletakkan aksen pada ketukan lemah atau bagian lemah dari ketukan.</p>
      ${score({ clef: 'treble', time: '4/4', notes: "C5e G4q> G4q> G4q> C5e | C5q G4e> G4q> G4e> C5q", play: true, bpm: 96, label: "Sinkopasi: not beraksen yang dimulai di luar ketukan" })}
      <p><b>Hemiola</b> adalah pengaturan ritme dan birama dengan perbandingan 3 banding 2: tiga not sama dalam waktu dua, atau dua dalam waktu tiga. Ia biasa muncul sebagai</p>
      <ul>
        <li>dua birama triple yang diaksen kuat-lemah, kuat-lemah, kuat-lemah, bukan kuat-lemah-lemah, kuat-lemah-lemah (tiga not setengah melintasi dua birama 3/4: baris kedua figur), sering tepat sebelum kadens; atau</li>
        <li>birama dupel majemuk (6/8) di samping birama yang terdengar seperti triple sederhana (3/4), dengan denyut not delapan tetap sama.</li>
      </ul>
      ${score({ clef: 'treble', time: '3/4', notes: "C5q> G4q G4q | C5q> G4q G4q | C5h> A4q_ | A4q F4h> | G4h.", play: true, bpm: 100, label: "Dua birama 3/4, lalu hemiola: tiga not setengah melintasi dua birama" })}
      ${score({ clef: 'treble', time: '6/8', notes: "C5e> G4e G4e C5e> G4e G4e | C5e> G4e C5e> G4e C5e> G4e", play: true, bpm: 180, label: "Enam not delapan dikelompokkan dalam dua tiga, lalu dalam tiga dua" })}
      <p>Bila didengar bersamaan alih-alih satu demi satu, kedua pengelompokan itu membentuk <b>poliritme</b> (atau <b>ritme silang</b>): dua ritme atau lebih sekaligus yang tidak berasal satu sama lain dan tidak berakar pada birama yang sama. Tiga lawan dua adalah yang paling umum.</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: "C5q3 C5q3 C5q3 | C5q3 C5q3 C5q3" }] }, { clef: 'bass', voices: [{ notes: "C3q C3q | C3q C3q" }] }], time: '2/4', play: true, bpm: 72, label: "Tiga lawan dua: triol not seperempat di atas not seperempat" })}`,
    cam: { target: [ST.hemiola - 0.6, -0.4, 0], az: -2, el: 4, dist: 56 }, lit: 'hhem', look: {}, scene: 'hemiola',
    fig: "Aksen melawan birama",
  },
  {
    kicker: '2.13', title: "Aksen, anakrusis, fermata; ritme tak beraturan", sub: "aksen agogik, anakrusis, fermata, pembagian pinjaman, birama asimetris dan berubah",
    body: `
      <p class="lede">Tiga piranti lagi membentuk bagaimana sebuah ritme dirasakan.</p>
      <ul>
        <li><b>Aksen agogik</b> adalah penekanan yang didapat sebuah not hanya karena lebih panjang daripada not di sekitarnya.</li>
        <li><b>Anakrusis</b> (pickup) adalah satu not atau lebih sebelum hitungan kuat pertama sebuah frasa.</li>
        <li><b>Fermata</b> (𝄐) di atas not atau tanda diam berarti tahan lebih lama dari nilainya.</li>
      </ul>
      ${score({ clef: 'treble', key: M.MEL_KEY, time: '3/4', notes: "D4q | G4q G4e A4e B4q | A4h. | B4e C5e D5h | G4h.^", play: true, bpm: 100, label: "Melodi yang diawali pickup satu ketukan, dengan not panjang sebagai aksen agogik, berakhir pada fermata" })}
      <p>Ketukan itu sendiri dapat dibagi atau dikelompokkan secara tak beraturan:</p>
      <ul>
        <li><b>Pembagian pinjaman</b>: pembagian majemuk dalam birama sederhana, tiga dalam waktu dua (<b>triol</b>), atau pembagian sederhana dalam birama majemuk, dua dalam waktu tiga (<b>duol</b>). Ketukan utuh juga dapat dipinjam: tiga triol not seperempat dalam waktu dua not seperempat. Ketukan yang dibagi lima, tujuh, dan seterusnya adalah <b>pembagian tak beraturan</b>.</li>
        <li>Dalam <b>birama simetris</b>, aksen berulang teratur pada setiap tingkat denyut. <b>Birama asimetris</b> (tak beraturan) memiliki ketukan dengan panjang tak sama: 5/8 mengelompokkan not delapannya 3 + 2 atau 2 + 3.</li>
        <li>Tanda birama yang sering berubah, seperti satu birama 3/4 lalu satu birama 4/4, membentuk birama <b>berubah</b> (campuran).</li>
      </ul>
      ${score({ clef: 'treble', time: '2/4', notes: "C5e G4e C5e3 G4e3 G4e3 | C5e3 G4e3 G4e3 C5q", play: true, bpm: 72, label: "Triol yang dipinjam ke dalam 2/4" })}
      ${score({ clef: 'treble', time: '6/8', notes: "C5e G4e G4e C5e. G4e. | C5q. C5q.", play: true, bpm: 150, label: "Duol yang dipinjam ke dalam 6/8: dua not delapan bertitik dalam waktu tiga not delapan" })}
      ${score({ clef: 'treble', time: '5/8', notes: "C5e> G4e G4e C5e> G4e | C5e> G4e G4e C5e> G4e", beam: false, play: true, bpm: 200, label: "Lima-delapan, dikelompokkan tiga tambah dua" })}`,
    cam: { target: [ST.irregular - 0.6, -0.4, 0], az: -2, el: 4, dist: 56 }, lit: 'q58', look: {}, scene: 'irregular',
    fig: "Ketukan tak beraturan",
  },
];

export const PLATES = {
  okb: { text: "Dua belas tuts dalam satu oktaf: setiap tuts berjarak setengah nada dari tetangganya, sehingga nada setengah sebuah interval dapat dihitung tuts demi tuts.", facts: () => [["jangkauan yang ditampilkan", "C4 sampai E5"], ["nada setengah per oktaf", '12']] },
  omel: { text: "Melodi buatan kita sendiri dalam D minor, memakai nada pemimpin yang dinaikkan (C♯) dari minor harmonis.", facts: s => { const a = M.openAt(s); return [['now', a.k >= 0 ? T.show(M.OPEN_MEL[a.k]) : 'rest'], ['key', kn(M.MINOR_KEY)], ['signature', M.sigText(M.MINOR_KEY)]]; } },
  oiv: { text: "Interval menamai jarak dari satu not ke not berikutnya: ukurannya menurut nama huruf, kualitasnya menurut nada setengah.", facts: s => { const a = M.openAt(s); return a.k > 0 ? [['from', T.show(M.OPEN_MEL[a.k - 1])], ['to', T.show(M.OPEN_MEL[a.k])], ['interval', M.longIv(M.OPEN_IV[a.k - 1])], ["nada setengah", `${Math.abs(M.halfSteps(M.OPEN_MEL[a.k - 1], M.OPEN_MEL[a.k]))}`]] : [['intervals', M.OPEN_IV.join(' ')]]; } },
  mscale: { text: "D minor dalam tiga bentuknya. Minor natural mempertahankan nada tanda kunci; harmonis menaikkan 7̂ (C♯); melodis menaikkan 6̂ dan 7̂ (B♮, C♯) saat naik dan natural saat turun.", facts: s => { const a = M.minorAt(s), f = M.MINOR_SHOW[a.f]; return [['form', M.FORMS[a.f]], ['note', a.k >= 0 ? T.show(f.notes[a.k]) : 'rest'], ["6̂ dan 7̂ saat naik", M.sixSeven(M.FORMS[a.f]).map(sh).join(', ')], ["7̂ ke 1̂", M.longIv(M.LT(M.FORMS[a.f]))]]; } },
  mkb: { text: "Nada yang dinaikkan pada minor harmonis dan melodis berwarna biru: B♮ dan C♯. 7̂ yang dinaikkan adalah nada pemimpin, setengah nada di bawah tonika.", facts: () => [["6̂, 7̂ natural", M.sixSeven('natural').map(sh).join(', ')], ["6̂, 7̂ yang dinaikkan", M.sixSeven('melodic').map(sh).join(', ')], ["B♭ ke C♯", M.longIv(M.ivName('Bb4', 'C#5'))]] },
  rmaj: { text: "G mayor: satu kres, F♯; tonikanya G.", facts: () => [['scale', M.REL_SCALES[0].map(sh).join(' ')], ['signature', M.sigText(M.REL_MAJOR)]] },
  rmin: { text: "E minor, minor relatif G mayor: satu kres yang sama, tonikanya E, satu terts minor di bawah G.", facts: () => [['scale', M.REL_SCALES[1].map(sh).join(' ')], ['signature', M.sigText(M.REL_MINOR)], ["G turun ke E", M.longIv(M.ivName('E4', 'G4'))]] },
  rkb: { text: "Kedua tangga nada memakai tujuh tuts yang sama; hanya tonika, tempat musik beristirahat, yang berbeda.", facts: s => { const a = M.relAt(s); return [['playing', kn(a.h ? M.REL_MINOR : M.REL_MAJOR)], ['note', a.k >= 0 ? T.show(M.REL_SCALES[a.h][a.k]) : 'rest']]; } },
  rband: { text: "Setiap tonalitas yang tanda kuncinya berbeda paling banyak satu tanda kromatis dari D mayor (satu, dua, atau tiga kres), tonalitas yang paling sering dituju bagian dalam D mayor.", facts: () => [["berkerabat dekat", M.CLOSE.map(kn).join(', ')]] },
  rtiles: { text: "Tonalitas menurut urutan tanda kuncinya: mayor di atas, minor relatif di bawahnya. Jarak sepanjang baris adalah jarak dalam tanda kromatis.", facts: s => { const t = M.TARGETS[M.relatedAt(s).k], r = M.relation(M.HOME, t); return [['key', kn(t)], ['signature', M.sigText(t)], ["dari D mayor", `${r.d} accidental${r.d === 1 ? '' : 's'}`], ['so', `${r.close ? 'closely' : 'distantly'} related${r.kind ? ` (${r.kind})` : ''}`]]; } },
  rhome: { text: "D mayor, tonalitas asal: dua kres. Minor paralelnya, D minor, memiliki satu mol; minor relatifnya, B minor, dua kres.", facts: () => [['signature', M.sigText(M.HOME)], ['relative', kn(T.relative(M.HOME))], ['parallel', kn(T.parallel(M.HOME))]] },
  oscale: { text: "Kromatis: setiap nada setengah. Whole-tone: setiap nada penuh. Pentatonik: lima not dari tangga nada mayor atau minor, tanpa nada setengah.", facts: s => { const o = M.OTHER[M.scalesAt(s).k]; return [['scale', o.title], ['notes', `${o.notes.length - 1}`], ['steps', ws(o.notes).join(' ')]]; } },
  skb: { text: "Satu oktaf, C ke C: dua belas nada setengah.", facts: () => [["nada setengah", '12'], ["nada penuh", '6']] },
  istaff: { text: "Ukuran sebuah interval adalah jumlah nama huruf yang dihitung, kedua not termasuk: titik biru. Tanda kromatis tidak mengubah ukurannya.", facts: s => { const v = IV[M.ivlAt(s).k]; return [['notes', `${T.show(M.IVL_LOW)}–${T.show(v.hi)}`], ['letters', `${M.letters(M.IVL_LOW, v.hi)}`], ['interval', M.longIv(v.iv)]]; } },
  ikb: { text: "Kualitas bergantung pada nada setengah: hitung tuts dari not bawah ke not atas.", facts: s => { const v = IV[M.ivlAt(s).k]; return [["nada setengah", `${M.halfSteps(M.IVL_LOW, v.hi)}`], ['interval', v.iv]]; } },
  cdis: { text: "Tritonus (kuart augmentasi atau kuint diminuasi) bersifat disonan: tidak stabil, cenderung beresolusi. Setiap not bergerak setengah nada.", facts: () => M.RESOLVE.map(r => [`${r.from.map(sh).join('–')} (${M.ivName(...r.from)})`, `→ ${r.to.map(sh).join('–')} (${M.ivName(...r.to)})`]) },
  ccon: { text: "Terts dan sekta adalah konsonansi tak murni: bunyi stabil yang tidak perlu bergerak.", facts: () => [['consonant', M.CONSO.join(', ')]] },
  ckb: { text: "Setiap suara beresolusi setengah nada: ke dalam dari kuint diminuasi, ke luar dari kuart augmentasi.", facts: s => { const k = M.consoAt(s).k, d = M.RESOLVE.flatMap(r => [r.from, r.to])[k]; return [['now', d.map(sh).join('–')], ['interval', M.longIv(M.ivName(...d))]]; } },
  inv: { text: "Pembalikan: not bawah naik satu oktaf. Murni tetap murni, mayor dan minor bertukar, augmentasi dan diminuasi bertukar, dan ukurannya berjumlah sembilan. Majemuk: tambah satu oktaf, tambah tujuh pada ukurannya.", facts: s => { const g = M.INV_STAGES[M.invAt(s).k]; return [['interval', M.longIv(g.iv)], [g.kind === 'invert' ? 'inversion' : "ditambah satu oktaf", M.longIv(g.inv)], ["nada setengah", `${T.interval(g.lo, g.hi).semis} → ${g.kind === 'invert' ? 12 - T.interval(g.lo, g.hi).semis : T.interval(g.lo, g.hi).semis + 12}`]]; } },
  twrit: { text: "Part menunjukkan nada tertulis: apa yang dibaca dan dijarikan pemain.", facts: () => [['written', T.show(M.WRITTEN)]] },
  tsound: { text: "Nada konser adalah yang berbunyi: not tertulis yang diturunkan sesuai transposisi instrumen.", facts: s => { const t = M.TRANSPOSERS[M.transposeAt(s).k]; return [['instrument', t.name], ['written', T.show(M.WRITTEN)], ['sounds', T.show(t.sounds)], ['transposition', `${M.longIv(t.iv)} lower`]]; } },
  tkb: { text: "Tonalitas tertulis berwarna merah; tonalitas yang berbunyi berwarna biru, di bawahnya sebesar transposisi.", facts: s => { const t = M.TRANSPOSERS[M.transposeAt(s).k]; return [["nada setengah ke bawah", `${M.halfSteps(t.sounds, M.WRITTEN)}`]]; } },
  ...Object.fromEntries(M.TIMBRES.map(tb => ['t' + tb.key, { text: `${tb.name.toLowerCase()} sintesis buku ini: ${tb.p.length} parsial dengan kekuatan relatif ini, ${tb.decay ? "serangan cepat dan peluruhan, seperti senar yang dipukul" : "ditahan pada kekuatan penuh selama not berbunyi"}. Sebuah pendekatan, bukan rekaman.`,
    facts: () => [['family', tb.family], ['partials', `${tb.p.length}`], ['strongest', `partial ${tb.p.indexOf(Math.max(...tb.p)) + 1}`], ['attack', `${(tb.a * 1000).toFixed(0)} ms`]] }])),
  mel: { text: "Melodi digambar sebagai tinggi nada terhadap waktu: konturnya. Penghubung biru adalah langkah (konjungt), yang merah lompatan (disjungt).", facts: s => { const q = M.melodyAt(s), e = M.MEL.find(x => q >= x.t && q < x.t + x.d); return [['now', e ? T.show(e.n) : 'rest'], ['steps', `${M.STEPS_N}`], ['leaps', `${M.LEAPS_N}`], ['range', `${T.show(M.MEL_LO)}–${T.show(M.MEL_HI)}`]]; } },
  mrange: { text: "Jangkauan: rentang dari not terendah ke tertinggi.", facts: () => [['lowest', T.show(M.MEL_LO)], ['highest', T.show(M.MEL_HI)], ['span', M.longIv(M.MEL_RANGE)]] },
  mmotive: { text: "Motif (lompatan naik satu kuart, lalu langkah naik) dinyatakan, diulang satu kuart lebih tinggi, dan dinyatakan lagi.", facts: () => [["birama 1", M.MOTIVE.map(sh).join(' ')], ["birama 3", M.MOTIVE_UP.map(sh).join(' ')], ["digeser sebesar", M.longIv(M.ivName(M.MOTIVE[0], M.MOTIVE_UP[0]))]] },
  tc: { text: "Lagu dalam C mayor.", facts: () => [['notes', M.MT_NOTES.map(sh).join(' ')]] },
  td: { text: "Ditransposisi naik satu sekunda mayor: setiap not satu huruf lebih tinggi, tonalitasnya kini D mayor, setiap interval dan ritme tidak berubah.", facts: s => { const a = M.mtransAt(s); return [['notes', M.MT_NOTES2.map(sh).join(' ')], ['intervals', M.MT_IVS.join(' ')], ['now', a.k >= 0 ? T.show((a.h ? M.MT_NOTES2 : M.MT_NOTES)[a.k]) : 'rest']]; } },
  ...Object.fromEntries([...M.TEXTURES, ...M.DEVICES].map(x => [x.key, { text: `${x.name}: ${x.sub}. Merah adalah melodi yang sedang berbunyi, biru suara-suara lainnya.`, facts: () => [['voices', `${x.voices.length}`], ['notes', `${x.roll.notes.length}`]] }])),
  ...Object.fromEntries(M.HEMIOLA.map(h => [h.key, { text: `${h.name}: ${h.sub}. Balok yang lebih tinggi beraksen.`, facts: () => [['notes', `${h.cells.length}${h.cells2 ? ` against ${h.cells2.length}` : ''}`], ['span', "dua birama 3/4"]] }])),
  ...Object.fromEntries(M.IRREG.map(g => [g.key, { text: `${g.name}: ${g.sub}. Atas: ketukan; bawah: pembagiannya.`, facts: () => [['beats', g.beats.map(b => +b.toFixed(2)).join(' + ') + ' eighths'], ['divisions', `${g.divs.length}`]] }])),
};
