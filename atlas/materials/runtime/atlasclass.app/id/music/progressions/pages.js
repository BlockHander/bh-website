// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Every chord and numeral comes from model.js (and ../theory.js); every four-part example is one model.js
// progression (checked with T.vlErrors), drawn by ../score.js on a grand staff and played.
import * as M from './model.js';
import { ST, rnHtml } from './world.js';
import { score, listen } from '../score.js';
import { tex } from '../engine/tex.js';

const { T } = M;
const deg = n => tex.inline(`\\hat{${n}}`);                          // scale degree: 1̂
const sh = n => T.show(n, false);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const KEY = k => T.keyName(k);
const spell = (k, rn) => T.roman(k, rn).names.map(n => sh(n + '4')).join('–');
const R = rnHtml;
const prog = p => p.chords.map(c => R(c.rn)).join(' – ');
// a progression on a grand staff (S and A in the treble, T and B in the bass), each chord one value of `durs`,
// barlines where the meter's measures end
function satb(p, { durs = p.chords.map(() => 'w'), time = null, under = p.chords.map(c => c.rn), label, bpm = 72 } = {}) {
  const bar = time ? T.meter(time).bar : 4, len = d => T.DUR[d[0]] * (d.endsWith('.') ? 1.5 : 1);
  const line = v => { let t = 0; return p.chords.map((c, i) => { t += len(durs[i]); const end = i < p.chords.length - 1 && Math.abs(t % bar) < 1e-6; return `${c.n[v]}${durs[i]}${end ? ' |' : ''}`; }).join(' '); };
  return score({ key: p.key, time, staves: [{ clef: 'treble', voices: [{ notes: line(0), stem: 'up' }, { notes: line(1), stem: 'down' }] }, { clef: 'bass', voices: [{ notes: line(2), stem: 'up' }, { notes: line(3), stem: 'down' }] }],
    under, play: true, bpm, label: label ?? `${KEY(p.key)}: ${p.chords.map(c => c.rn).join(', ')}, dalam empat suara` });
}
const fnOf = rn => ({ I: 'tonic', i: 'tonic', vi: "tonika atau predominan", VI: "tonika atau predominan", iii: "tonika (jarang)", III: "mayor relatifnya", IV: 'predominant', iv: 'predominant', ii: 'predominant', iio: 'predominant', V: 'dominant', viio: 'dominant' })[rn];
// the triads that hold a scale degree (major key): for harmonizing a soprano note
const HARM_KEY = 'C', TRIADS = ['I', 'ii', 'iii', 'IV', 'V', 'vi'];
const holders = d => { const n = T.name(T.keyScale(HARM_KEY)[d - 1]); return TRIADS.filter(rn => M.holds(HARM_KEY, rn).includes(n)); };
const Q7 = (k, rn) => T.QUALITY_NAMES[T.roman(k, rn).quality];

export const PAGES = [
  {
    kicker: "Bab 5", title: "Progresi akor", sub: "fungsi predominan, vi dan iii, kadens, dan akor enam-empat",
    body: `
      <p class="lede">Akor-akor dalam sebuah kunci punya tugas masing-masing. Tonika adalah rumah; dominan menarik kembali ke sana; <b>predominan</b> menuntun ke dominan. Frasa bergerak melewatinya dengan urutan itu: tonika, predominan, dominan, tonika (T–PD–D–T).</p>
      <p>Gambar memetakan akor-akor ${KEY(M.MAP_KEY)} menurut fungsinya, dalam empat kolom, dan menelusuri empat frasa melintasinya: ${M.PHRASES.map(p => p.path.map(([, rn]) => R(rn)).join(' – ')).join('; ')}. Setiap gerakan menuju ke kanan, atau tetap di kolomnya: progresi bergaya abad ke-18 jarang bergerak mundur dari dominan ke predominan.</p>
      ${tbl(['function', "akor (mayor)", "akor (minor)"], [["tonika (T)", `${R('I')}; ${R('vi')} sebagai pengganti; ${R('iii')} (jarang)`, `${R('i')}; ${R('VI')}; ${R('III')}`], ["predominan (PD)", `${R('IV')}, ${R('ii')} (dan akor septimnya); ${R('vi')} (lemah)`, `${R('iv')}, ${R('iio6')}`], ["dominan (D)", `${R('V')}, ${R('V7')}, ${R('viio')}`, `${R('V')}, ${R('V7')}, ${R('viio')}`]])}
      ${listen(M.PHRASES.map(ph => ph.path.map(([, rn]) => `[${M.tileNotes(rn).map(n => T.transpose(n, '-P8')).join(' ')}]q`).join(' ') + ' rq').join(' '), { bpm: 84, text: "Mainkan keempat frasa" })}
      <p>Bab ini menambahkan akor predominan pada frasa tonika–dominan di bab sebelumnya: IV dan ii, akor septimnya, submedian dan mediant, kadens yang memakai predominan, dan empat cara triad inversi kedua, yaitu <b>akor enam-empat</b>, dapat muncul.</p>`,
    cam: { target: [ST.map, -0.6, 0], az: -4, el: 10, dist: 66 }, lit: 'map', look: {}, scene: 'map',
    fig: "Tonika, predominan, dominan, tonika",
  },
  {
    kicker: '5.1', title: "Fungsi predominan", sub: "IV dan ii menuntun ke dominan",
    body: `
      <p class="lede">Sebuah frasa bisa langsung dari tonika ke dominan lalu kembali (T–D–T). Menyisipkan <b>predominan</b> sebelum dominan (T–PD–D–T) lebih dulu menjauh dari tonika, sehingga kembalinya melalui dominan menegaskan kunci dengan lebih kuat.</p>
      <p>Dua akor predominan adalah <b>subdominan</b>, ${R('IV')} (${spell('C', 'IV')} dalam C mayor), dan <b>supertonika</b>, ${R('ii')} (${spell('C', 'ii')}). Keduanya berbagi ${deg(4)} dan ${deg(6)}, dan biasanya sama-sama menaruh ${deg(4)} di bass, yang kemudian naik selangkah ke ${deg(5)} di bawah dominan: ${R('IV')} dalam posisi akar, ${R('ii')} dalam inversi pertama sebagai ${R('ii6')}.</p>
      ${satb(M.PREDOM, { label: "C mayor: I, IV, ii6, V, I dalam empat suara" })}
      <p>Di sini area predominan memuat dua akor: ${R('IV')} bergerak ke ${R('ii6')} di atas bass F yang sama, hanya sopran yang berubah (C ke D). Beginilah komponis bekerja: <b>latar belakang</b> T–PD–D–T diperkaya di <b>permukaan</b> (latar depan) dengan lebih banyak akor, setiap area diperluas dalam banyak kombinasi yang mengikuti konvensi musik tonal.</p>
      <ul>
        <li>${R('IV')}–${R('V')} tidak punya nada bersama: gerakkan suara atas turun, berlawanan dengan bass yang naik, untuk menghindari kuint dan oktaf paralel.</li>
        <li>Pada ${R('ii6')}, gandakan bass (${deg(4)}), yaitu terts akor itu.</li>
        <li>Urutan adalah intinya: dominan biasanya tidak bergerak kembali ke predominan (${R('V')}–${R('IV')} adalah <b>retrogresi</b>, yang dihindari dalam gaya abad ke-18).</li>
      </ul>`,
    cam: { target: [ST.predom, 6.0, 0], az: -4, el: 6, dist: 44 }, lit: 'pdMajor', look: {}, scene: 'predom',
    fig: "Predominan dalam C mayor",
  },
  {
    kicker: '5.1', title: "Predominan dalam minor, dan di bawah sebuah melodi", sub: "iv dan ii°⁶; memilih predominan untuk not sopran",
    body: `
      <p class="lede">Dalam minor, predominannya adalah <b>${R('iv')}</b>, triad minor, dan <b>${R('iio')}</b>, triad diminished. ${R('iio')} hampir selalu dipakai dalam inversi pertama, ${R('iio6')}, yang menjaga kuint diminished-nya tidak berada di bass.</p>
      ${satb(M.IV_MINOR, { label: "A minor: i, iv, V, i dalam empat suara" })}
      ${satb(M.PREDOM_MINOR, { label: "A minor: i, ii°6, V, i dalam empat suara" })}
      <p>Dalam ${KEY('a')}, ${R('iv')} adalah ${spell('a', 'iv')} dan ${R('iio6')} adalah ${spell('a', 'iio')} di atas D. Keduanya menahan ${deg(6)}, F, yang turun setengah laras ke ${deg(5)}, E, pada dominan (biru pada gambar). Jangan pernah menaikkan ${deg(6)} ke nada penuntun yang dinaikkan, G♯: sekon augmented melodis itu adalah kesalahan penyambungan suara.</p>
      <p><b>Menyelaraskan sebuah melodi.</b> Pilih predominan yang memuat not sopran. Dalam kunci mayor:</p>
      ${tbl(['soprano', "predominan yang memuatnya", "triad lain"], [4, 6, 2, 1].map(d => [deg(d), holders(d).filter(r => ['IV', 'ii'].includes(r)).map(R).join(', ') || '–', holders(d).filter(r => !['IV', 'ii'].includes(r)).map(R).join(', ')]))}
      <p>Sopran ${deg(4)} atau ${deg(6)} sebelum dominan wajar memakai ${R('IV')} atau ${R('ii')}; ${deg(2)} memakai ${R('ii')}; ${deg(1)} memakai ${R('IV')}. Lalu bass, biasanya ${deg(4)}, naik ke ${deg(5)} untuk V.</p>`,
    cam: { target: [ST.predom, -5.4, 0], az: -4, el: 6, dist: 44 }, lit: 'pdMinor', look: {}, scene: 'predom',
    fig: "ii°⁶ dalam A minor",
  },
  {
    kicker: '5.2', title: "Submedian", sub: "vi: pengganti tonika atau predominan lemah",
    body: `
      <p class="lede">Triad submedian, ${R('vi')} (${R('VI')} dalam minor), berbagi dua not dengan tonika dan dua dengan subdominan. Ia bisa menggantikan tonika, atau menuntun ke predominan sambil menjadi predominan yang lebih lemah.</p>
      ${tbl(['chord', `in ${KEY('G')}`, "dimiliki bersama vi"], ['I', 'vi', 'IV'].map(rn => [R(rn), spell('G', rn), rn === 'vi' ? '–' : M.holds('G', rn).filter(n => M.holds('G', 'vi').includes(n)).map(n => sh(n + '4')).join(', ')]))}
      <p>Tempat lazimnya adalah di antara tonika dan predominan, dengan bass turun dalam terts, ${deg(1)}–${deg(6)}–${deg(4)}: ${prog(M.VI)}.</p>
      ${satb(M.VI, { label: "G mayor: I, vi, IV, V, I dalam empat suara" })}
      <p>Dari ${R('I')} ke ${R('vi')}, dua suara atas mempertahankan nada bersamanya dan satu naik selangkah; dari ${R('vi')} ke ${R('IV')}, dua suara kembali bertahan. Dalam minor, ${R('VI')} adalah triad mayor pada ${deg(6)} yang diturunkan (${spell('a', 'VI')} dalam A minor) dan bekerja dengan cara yang sama.</p>
      <p>Karena ${R('vi')} bisa terdengar sebagai tonika, dominan yang menuju ke sana alih-alih ke ${R('I')} terdengar seperti kejutan: halaman berikutnya.</p>`,
    cam: { target: [ST.vi, 1.8, 0], az: -4, el: 6, dist: 40 }, lit: 'viProg', look: {}, scene: 'vi',
    fig: "I – vi – IV – V – I",
  },
  {
    kicker: '5.2', title: "Progresi deceptive", sub: "V ke vi, bukan V ke I",
    body: `
      <p class="lede">Beberapa progresi cukup khas untuk diberi nama. Pada <b>progresi deceptive</b> (menipu), dominan menuju akor selain tonika, hampir selalu submedian: ${R('V')}–${R('vi')} dalam mayor, ${R('V')}–${R('VI')} dalam minor.</p>
      ${satb(M.DECEPTIVE, { label: "D mayor: I, IV, V, vi dalam empat suara" })}
      <p>Bass, yang seharusnya turun dari ${deg(5)} ke ${deg(1)}, justru naik selangkah ke ${deg(6)} (merah pada gambar); akor bayangan adalah ${R('I')} yang diharapkan telinga. Suara-suara atas berperilaku seolah tonika yang datang:</p>
      <ul>
        <li>nada penuntun naik ke ${deg(1)} (biru), dan ${deg(2)} turun ke ${deg(1)};</li>
        <li>suara yang tersisa bergerak turun, sehingga <b>terts</b> dari ${R('vi')} (not tonika) digandakan;</li>
        <li>suara atas bergerak berlawanan dengan bass yang naik, sehingga menghindari kuint dan oktaf paralel.</li>
      </ul>
      <p>Dalam minor, terts yang digandakan lebih penting: membawa nada penuntun ke mana pun selain naik ke tonika akan menghasilkan sekon augmented.</p>
      ${satb(M.DECEPTIVE_MINOR, { label: "A minor: i, iv, V, VI dalam empat suara" })}`,
    cam: { target: [ST.deceptive + 0.6, 1.8, 0], az: -4, el: 6, dist: 42 }, lit: 'decProg', look: {}, scene: 'deceptive',
    fig: "V – vi, dan I yang tidak datang",
  },
  {
    kicker: '5.3', title: "Akor septim predominan", sub: "ii⁷ dan IV⁷: septim yang dipersiapkan dan turun",
    body: `
      <p class="lede">Septim yang ditambahkan pada triad predominan tidak mengubah fungsinya. ${R('ii7')} dan inversi pertamanya ${R('ii65')} (dengan ${deg(4)} di bass, seperti ${R('IV')} dan ${R('ii6')}) adalah yang paling umum; ${R('IV7')} juga ada.</p>
      ${tbl(['chord', "dalam kunci mayor", "dalam kunci minor"], [['ii7', 'iiø7'], ['IV7', 'iv7']].map(([maj, min]) => [`${R(maj)} / ${R(min.replace('ø7', 'ø7'))}`, `${Q7('F', maj)}: ${spell('F', maj)} dalam F`, `${Q7('a', min)}: ${spell('a', min)} dalam A minor`]))}
      <p>Seperti kebanyakan akor septim, <b>septim akor turun selangkah</b>. Biasanya ia juga <b>dipersiapkan</b>: nada yang sama berbunyi pada suara yang sama di akor sebelumnya. Dalam contoh ini F pada tenor ditahan dari ${R('I')} dan turun ke E pada ${R('V')}.</p>
      ${satb(M.SEVENTH, { label: "F mayor: I, ii65, V, I dalam empat suara; F pada tenor ditahan, lalu turun ke E" })}
      <p>Septim juga bisa <b>ditahan</b>: dipertahankan pada suara yang sama ke akor berikutnya sebelum diselesaikan. Ini terjadi saat ${R('ii7')} atau ${R('ii65')} bergerak ke enam-empat kadensial, tempat septim menjadi kuart di atas bass lalu turun (5.6):</p>
      ${satb(M.RETAINED, { durs: ['h', 'h', 'h', 'h', 'w'], time: '4/4', under: ['I', 'ii65', 'V64', '5/3', 'I'], label: "C mayor: I, ii65, V enam-empat lima-tiga, I; C pada sopran ditahan, lalu turun ke B" })}`,
    cam: { target: [ST.seventh, 1.8, 0], az: -4, el: 6, dist: 38 }, lit: 'sevProg', look: {}, scene: 'seventh',
    fig: "ii⁶₅: septim ditahan, lalu turun",
  },
  {
    kicker: '5.4', title: "Mediant", sub: "iii, jarang dalam mayor; III, mayor relatif dalam minor",
    body: `
      <p class="lede">Triad mediant jarang dipakai dalam progresi abad ke-18. Dalam mayor, ${R('iii')} (${spell('C', 'iii')} dalam C) berbagi dua not dengan tonika dan dua dengan dominan, sehingga ia tidak jelas meninggalkan rumah dan tidak pula mendorong menujunya.</p>
      <p>Saat ${R('iii')} muncul, biasanya ia menyelaraskan ${deg(7)} ketika sopran turun dari ${deg(1)} menuju ${deg(6)}, lalu berlanjut ke ${R('IV')} atau ${R('vi')} (biru pada gambar):</p>
      ${satb(M.MEDIANT, { label: "C mayor: I, iii, IV, V, I dalam empat suara" })}
      <p>Dalam minor, mediant lebih umum. ${R('III')} adalah triad mayor pada ${deg(3)} yang diturunkan, dibangun dengan ${deg(7)} natural (${spell('a', 'III')} dalam A minor, G natural, bukan G♯), dan ia adalah triad tonika dari <b>mayor relatif</b>. Frasa kunci minor yang bergerak ke ${R('III')} condong ke kunci itu.</p>
      ${satb(M.MEDIANT_MINOR, { label: "A minor: i, III, iv, V, i dalam empat suara" })}`,
    cam: { target: [ST.mediant, -0.6, 0], az: -4, el: 6, dist: 68 }, lit: 'iiiMajor', look: {}, scene: 'mediant',
    fig: "iii dalam C mayor; III dalam A minor",
  },
  {
    kicker: '5.5', title: "Kadens dan fungsi predominan", sub: "kadens plagal, half Phrygian, dan deceptive",
    body: `
      <p class="lede">Kadens autentik (${R('V')}–${R('I')}) dan kadens setengah (berakhir pada ${R('V')}) menutup frasa dengan dominan. Tiga kadens lain melibatkan predominan atau menggantikan tonika.</p>
      <ul>
        <li><b>Kadens plagal</b>: ${R('IV')}–${R('I')} (${R('iv')}–${R('i')} dalam minor). Predominan langsung menuju tonika; ia sering mengikuti kadens autentik sebagai perpanjangan singkat.</li>
        <li><b>Kadens setengah Phrygian</b>: ${R('iv6')}–${R('V')}, <b>hanya pada kunci minor</b>. Bass turun setengah laras, ${deg(6)} ke ${deg(5)}, sementara sopran sering naik ke ${deg(5)}, suara-suara luar bergerak keluar dari sekste menuju oktaf. Penurunan setengah laras pada bass mengingatkan pada mode Phrygian, karena itulah namanya.</li>
        <li><b>Kadens deceptive</b>: ${R('V')}–${R('vi')} (${R('V')}–${R('VI')}) pada akhir frasa. Ia menghindari ${R('V')}–${R('I')} pada kadens autentik dengan menaruh akor non-tonika di tempat tonika seharusnya berada, sehingga frasa harus berlanjut.</li>
      </ul>
      ${M.CADENCES.map(c => satb(c.p, { label: `Kadens ${c.name} dalam ${KEY(c.p.key)}: ${c.p.chords.map(x => x.rn).join(', ')}` })).join(' ')}
      <p>Dalam ujian, namai kadens dari dua akor terakhirnya: dengarkan bassnya. Turun kuint (atau naik kuart) ke tonika adalah autentik; ${deg(4)} ke ${deg(1)} adalah plagal; turun setengah laras ke ${deg(5)} dalam minor adalah Phrygian; naik selangkah dari ${deg(5)} ke ${deg(6)} adalah deceptive.</p>`,
    cam: { target: [ST.cadences, 1.8, 0], az: -4, el: 6, dist: 44 }, lit: 'cadences', look: {}, scene: 'cadences',
    fig: "Plagal, half Phrygian, deceptive",
  },
  {
    kicker: '5.6', title: "Enam-empat kadensial", sub: "V⁶₄–⁵₃: suspensi ganda di atas dominan",
    body: `
      <p class="lede">Triad dalam inversi kedua, atau <b>akor enam-empat</b>, memiliki kuint di bass dan kuart di atasnya. Karena kuart itu disonan terhadap bass, akor enam-empat hanya muncul dalam empat konteks: <b>kadensial</b>, <b>pedal</b> (neighboring), <b>passing</b>, dan <b>arpeggiated</b>.</p>
      <p><b>Enam-empat kadensial</b> datang tepat sebelum dominan, sering pada kadens. Not-notnya adalah not triad tonika, tetapi ia tidak bertindak sebagai tonika: di atas not bass milik dominan itu sendiri, sekste dan kuartnya turun selangkah ke kuint dan terts dari ${R('V')}. Ia adalah hiasan bagi dominan, suspensi ganda.</p>
      ${satb(M.CAD64, { durs: ['h', 'h', 'h', 'h', 'w'], time: '4/4', under: ['I', 'IV', 'V64', '5/3', 'I'], label: "G mayor: I, IV, V enam-empat lima-tiga, I; bass D ditahan sementara B turun ke A dan G ke F kres" })}
      <p>Dalam ${KEY('G')}, di atas bass D yang ditahan: sekste, ${sh(M.SUSP[0].from)}, turun ke ${sh(M.SUSP[0].to)}; kuart, ${sh(M.SUSP[1].from)}, turun ke ${sh(M.SUSP[1].to)}. Karena itulah labelnya, ${R('V')} dengan angka <sup>6</sup><sub>4</sub>–<sup>5</sup><sub>3</sub>: satu dominan yang suara-suara atasnya bergerak.</p>
      <p>Ia berada pada <b>ketukan yang lebih kuat</b> daripada ${R('V')} yang diselesaikannya: di sini pada ketukan 1, dengan ${R('V')} pada ketukan 3.</p>`,
    cam: { target: [ST.cad64, 6.0, 0], az: -4, el: 6, dist: 44 }, lit: 'susp', look: {}, scene: 'cad64',
    fig: "Enam ke lima, empat ke tiga",
  },
  {
    kicker: '5.6', title: "Menulis enam-empat kadensial", sub: "pendekatan, penggandaan, resolusi, bass berangka",
    body: `
      <p class="lede">Enam-empat kadensial mengikuti predominan (${R('IV')}, ${R('ii6')}, ${R('ii65')}) dan diselesaikan ke ${R('V')} atau ${R('V7')} di atas not bass yang sama.</p>
      <ul>
        <li><b>Gandakan bass</b>, ${deg(5)}, not yang ditahan sampai ke ${R('V')}.</li>
        <li><b>Sekste dan kuart di atas bass selalu turun selangkah</b>, ke kuint dan terts; suara yang menggandakan bass biasanya bertahan.</li>
        <li>Tempatkan pada ketukan yang lebih kuat daripada ${R('V')}.</li>
        <li>Dalam <b>bass berangka</b> (figured bass), <sup>6</sup><sub>4</sub>–<sup>5</sup><sub>3</sub> di bawah satu not bass menyatakan persis ini: angka 6 bergerak ke 5 dan angka 4 ke 3.</li>
      </ul>
      ${satb(M.RETAINED, { durs: ['h', 'h', 'h', 'h', 'w'], time: '4/4', under: ['I', 'ii65', 'V64', '5/3', 'I'], label: "C mayor: I, ii65, V enam-empat lima-tiga, I dalam empat suara" })}
      <p>Dari ${R('ii65')} septim akor, C, dapat ditahan ke enam-empat, tempat ia menjadi kuart di atas G, lalu turun ke B bersama resolusi lainnya (merah pada gambar). Septim tetap turun selangkah; ia hanya ditunda.</p>
      <p>Kesalahan umum: enam-empat pada ketukan lemah yang diikuti ${R('V')} pada ketukan kuat; kuart bergerak naik, bukan turun; dan memperlakukan enam-empat sebagai tonika, lalu berlanjut ke ${R('IV')} atau ${R('vi')} alih-alih ke ${R('V')}.</p>`,
    cam: { target: [ST.cad64, -5.4, 0], az: -4, el: 6, dist: 44 }, lit: 'retained', look: {}, scene: 'cad64',
    fig: "ii⁶₅ menuju V⁶₄–⁵₃",
  },
  {
    kicker: '5.7', title: "Enam-empat passing", sub: "menyelaraskan nada lewat di bass",
    body: `
      <p class="lede"><b>Enam-empat passing</b> menyelaraskan not tengah dari potongan tangga nada tiga not di bass, menaik atau menurun: not bass itu adalah nada lewat, dan akor enam-empat dibangun di atasnya.</p>
      ${satb(M.PASSING, { durs: ['h', 'q', 'h.'], time: '3/4', label: "C mayor: I, V enam-empat, I6; bass naik C, D, E" })}
      <p>Dalam ${prog(M.PASSING)} bass menaiki ${M.PASSING.chords.map(c => sh(c.n[3])).join('–')} di bawah tonika yang berganti inversi; ${R('V64')} (${spell('C', 'V')}) mengisi celahnya. Sebaliknya, ${R('I6')}–${R('V64')}–${R('I')}, menurun.</p>
      <ul>
        <li>Ia jatuh pada <b>ketukan lemah</b>.</li>
        <li><b>Gandakan kuint</b> akor itu: bass.</li>
        <li><b>Semua suara bergerak selangkah</b> (atau mempertahankan nada bersama).</li>
      </ul>
      <p>Nada lewat bass yang sama dapat diselaraskan dengan ${R('viio6')} sebagai gantinya: ${R('I')}–${R('viio6')}–${R('I6')}.</p>`,
    cam: { target: [ST.passing, 1.8, 0], az: -4, el: 6, dist: 32 }, lit: 'passing', look: {}, scene: 'passing',
    fig: "Enam-empat di atas bass lewat",
  },
  {
    kicker: '5.7', title: "Enam-empat pedal", sub: "gerak tetangga di atas bass yang ditahan",
    body: `
      <p class="lede">Pada <b>pedal</b> (atau <b>neighboring</b>) <b>enam-empat</b>, bass tetap di tempatnya sementara terts dan kuint triad posisi akar naik selangkah ke tetangga atasnya lalu kembali.</p>
      ${satb(M.PEDAL, { durs: ['q', 'q', 'h'], time: '4/4', label: "C mayor: I, IV enam-empat, I di atas C yang ditahan" })}
      <p>Di atas tonika C, E naik ke F dan G ke A, membentuk ${R('IV64')} (${spell('C', 'IV')} dengan C di bass), lalu keduanya turun kembali. Di atas bass dominan, gerak yang sama menghasilkan ${R('V')}–${R('I64')}–${R('V')}.</p>
      <ul>
        <li>Enam-empat biasanya jatuh pada <b>ketukan lemah</b>, di antara dua pernyataan akor yang sama.</li>
        <li>Bass ditahan (pedal point), dan digandakan dalam enam-empat.</li>
        <li>Hanya dua suara tetangga yang bergerak; suara atas lainnya bertahan.</li>
      </ul>`,
    cam: { target: [ST.pedal, 1.8, 0], az: -4, el: 6, dist: 32 }, lit: 'pedal', look: {}, scene: 'pedal',
    fig: "Tetangga di atas pedal",
  },
  {
    kicker: '5.7', title: "Enam-empat arpeggiated", sub: "bass mengarpeggiokan satu akor",
    body: `
      <p class="lede"><b>Enam-empat arpeggiated</b> adalah hasil sampingan dari bass yang menguraikan triad sementara suara atas bertahan: saat bass mencapai kuint, akor sesaat berada dalam inversi kedua, tetapi tidak ada harmoni baru yang tiba.</p>
      ${satb(M.ARPEG, { durs: ['q', 'q', 'q', 'q'], time: '4/4', label: "C mayor: I, I6, I enam-empat, I; bass mengarpeggiokan C, E, G" })}
      <p>Bass dapat mengarpeggiokan seluruh triad, seperti di atas, atau bergantian antara akar dan kuint, seperti dalam iringan waltz atau mars:</p>
      ${score({ key: 'C', time: '3/4', staves: [{ clef: 'treble', voices: [{ notes: "rq [E4 G4 C5]q [E4 G4 C5]q | rq [E4 G4 C5]q [E4 G4 C5]q | rq [F4 G4 B4]q [F4 G4 B4]q | rq [E4 G4 C5]h" }] }, { clef: 'bass', voices: [{ notes: "C3q rq rq | G2q rq rq | G2q rq rq | C3q rh" }] }], under: ['I', '', '', 'I64', '', '', 'V7', '', '', 'I'], play: true, bpm: 132, label: "Sebuah waltz: bass bergantian C dan G di bawah akor C mayor, lalu V7 ke I" })}
      <p>Keempat akor enam-empat, berdampingan:</p>
      ${tbl(['type', 'bass', 'beat', "suara atas"], [['cadential', "ditahan ke V (5̂)", 'strong', "6 dan 4 turun ke 5 dan 3"], ['passing', "nada lewat (selangkah, selangkah)", 'weak', "selangkah; kuint digandakan"], ["pedal (neighboring)", 'held', 'weak', "tetangga atas lalu kembali"], ['arpeggiated', "lompatan dalam satu akor", 'any', 'hold']].map(r => [`<b>${r[0]}</b>`, r[1].replace('5̂', deg(5)), r[2], r[3]]))}`,
    cam: { target: [ST.arpeggiated, 1.8, 0], az: -4, el: 6, dist: 34 }, lit: 'arpeggiated', look: {}, scene: 'arpeggiated',
    fig: "Satu akor, bassnya diarpeggiokan",
  },
];

// the chord sounding in a scene's progression, for the plates
const nowIn = (s, key, p, from = 0, span = 0.75) => { const k = M.colAt(s, key, p.chords.length, from, span).k; return k >= 0 ? p.chords[k] : null; };
const nowFacts = (s, key, p, from, span) => { const c = nowIn(s, key, p, from, span); return c ? [['now', R(c.rn)], ["not (S A T B)", c.n.map(sh).join(' ')], ['function', /64$/.test(c.rn) ? "sebuah enam-empat: menghias" : fnOf(c.rn.replace(/\d+$/, '')) ?? '–']] : [['now', 'rest']]; };
const progFacts = p => [['key', KEY(p.key)], ['progression', prog(p)], ["kesalahan penyambungan suara", `${M.errors(p).length}`]];
export const PLATES = {
  map: { text: "Akor-akor C mayor menurut fungsinya. Akor tonika adalah rumah; akor predominan menjauh dan menuju dominan; akor dominan kembali ke tonika. vi berada di kolom tonika tetapi dapat berlanjut sebagai predominan lemah; iii jarang dipakai. Sebuah frasa bergerak dari kiri ke kanan, berakhir pada I, atau pada vi dalam progresi deceptive.", facts: s => { const a = M.phraseAt(s); return [['phrase', a.p.name], ['now', a.j >= 0 ? R(a.p.path[a.j][1]) : 'rest'], ['notes', a.j >= 0 ? T.roman(M.MAP_KEY, a.p.path[a.j][1]).names.map(n => sh(n + '4')).join(' ') : '–']]; } },
  flow: { text: "Urutan fungsi yang lazim: tonika, predominan, dominan, tonika. Bergerak di dalam satu kolom tidak masalah; bergerak mundur dari dominan ke predominan (retrogresi) dihindari dalam gaya abad ke-18.", facts: () => [['order', "T → PD → D → T"], ['avoided', "D → PD"]] },
  pdMajor: { text: "Dua predominan berturut-turut: IV, lalu ii⁶ di atas bass F yang sama (hanya sopran yang bergerak, C ke D), lalu V dan I. Pada ii⁶ bass, yaitu terts akor, digandakan.", facts: s => [...nowFacts(s, 'predom', M.PREDOM, 0, 0.375), ...progFacts(M.PREDOM)] },
  pdMinor: { text: "ii°⁶ dalam A minor: B D F di atas D, tertsnya digandakan. F pada alto, 6̂, turun setengah laras ke E pada V.", facts: s => [...nowFacts(s, 'predom', M.PREDOM_MINOR, 0.5, 0.375), ...progFacts(M.PREDOM_MINOR)] },
  viProg: { text: "I – vi – IV – V – I dalam G mayor. Bass turun dalam terts dari G ke E ke C; pada setiap langkah dua suara atas mempertahankan nada bersamanya.", facts: s => [...nowFacts(s, 'vi', M.VI), ...progFacts(M.VI)] },
  decProg: { text: "Progresi deceptive. V menuju vi: bass naik selangkah alih-alih turun kuint; nada penuntun tetap naik ke tonika, dan terts vi, D, digandakan. Bayangannya adalah I yang diharapkan.", facts: s => [...nowFacts(s, 'deceptive', M.DECEPTIVE), ["digandakan pada vi", sh(M.DECEPTIVE.chords[3].n[0]) + " (terts)"]] },
  sevProg: { text: "ii⁶₅ dalam F mayor: G B♭ D F di atas B♭. Septim, F, dipersiapkan pada tenor (ditahan dari I) dan turun selangkah ke E pada V.", facts: s => [...nowFacts(s, 'seventh', M.SEVENTH), ['seventh', `${sh(M.SEVENTH.chords[1].n[M.SEV_VOICE])} → ${sh(M.SEVENTH.chords[2].n[M.SEV_VOICE])}`], ['quality', Q7('F', 'ii7')]] },
  iiiMajor: { text: "iii menyelaraskan nada penuntun saat sopran turun C, B, A; ia berlanjut ke IV. Jarang dalam gaya abad ke-18.", facts: s => [...nowFacts(s, 'mediant', M.MEDIANT, 0, 0.375), ['iii', spell('C', 'iii')]] },
  iiiMinor: { text: "III dalam A minor adalah C mayor: tonika dari mayor relatif, dibangun dengan 7̂ natural (G, bukan G♯).", facts: s => [...nowFacts(s, 'mediant', M.MEDIANT_MINOR, 0.5, 0.375), ['III', spell('a', 'III')], ["mayor relatif", KEY(T.relative('a'))]] },
  cadences: { text: "Tiga kadens: plagal IV–I dalam C mayor; half Phrygian iv⁶–V dalam A minor (bass F ke E, setengah laras, merah); deceptive V–vi dalam C mayor (bass G naik ke A, biru).", facts: s => { const all = M.CADENCES.flatMap(c => c.p.chords.map(x => ({ ...x, name: c.name }))), k = M.colAt(s, 'cadences', all.length).k; return [['now', k >= 0 ? `${R(all[k].rn)} (${all[k].name})` : 'rest'], ...M.CADENCES.map(c => [c.name, prog(c.p)])]; } },
  cad64: { text: "I – IV – V⁶₄–⁵₃ – I dalam G mayor. Not-not enam-empat adalah G, B, dan D, triad tonika, tetapi di atas D ia bertindak sebagai dominan yang dihias.", facts: s => [...nowFacts(s, 'cad64', M.CAD64, 0, 0.375), ...progFacts(M.CAD64)] },
  susp: { text: "Suspensi ganda: di atas bass D yang ditahan, sekste (B) turun ke kuint (A) dan kuart (G) ke terts (F♯). Keduanya turun selangkah.", facts: () => [...M.SUSP.map(x => [`${x.fig} → ${x.res}`, `${sh(x.from)} → ${sh(x.to)}`]), ['bass', `${sh(M.CAD64.chords[M.CAD].n[3])}, ditahan dan digandakan`]] },
  retained: { text: "ii⁶₅ menuju enam-empat kadensial dalam C mayor: C pada sopran, septim dari ii⁶₅, ditahan sebagai kuart di atas G lalu turun ke B.", facts: s => [...nowFacts(s, 'cad64', M.RETAINED, 0.5, 0.375), ...progFacts(M.RETAINED)] },
  passing: { text: "Enam-empat passing: I – V⁶₄ – I⁶. Bass melewati C–D–E; enam-empat berada pada nada lewat, kuintnya (D) digandakan, setiap suara selangkah atau bertahan.", facts: s => [...nowFacts(s, 'passing', M.PASSING), ['bass', M.PASSING.chords.map(c => sh(c.n[3])).join(' – ')]] },
  pedal: { text: "Enam-empat pedal: I – IV⁶₄ – I di atas C yang ditahan. E dan G naik selangkah ke F dan A lalu kembali.", facts: s => [...nowFacts(s, 'pedal', M.PEDAL), ['bass', `${sh(M.PEDAL.chords[0].n[3])}, ditahan`]] },
  arpeggiated: { text: "Enam-empat arpeggiated: satu akor tonika, bassnya melompat C–E–G sementara suara atas bertahan. Enam-empat hanyalah saat bass mencapai G.", facts: s => [...nowFacts(s, 'arpeggiated', M.ARPEG), ['bass', M.ARPEG.chords.map(c => sh(c.n[3])).join(' – ')]] },
};
