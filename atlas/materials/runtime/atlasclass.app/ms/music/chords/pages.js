// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Chords, numerals and figures come from model.js (and ../theory.js); every score is drawn by ../score.js and plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';
import { tex } from '../engine/tex.js';

const { T, sh } = M;
const deg = n => tex.inline(`\\hat{${n}}`);                          // scale degree: 1̂
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ch = (ns, d = 'w') => `[${ns.join(' ')}]${d}`;
const names = ns => ns.map(n => sh(n)).join(' ');
// a Roman numeral for reading: 'V65' → V⁶₅, 'viio7' → vii°⁷
export const rn = num => { const m = /^(.*?)(7|65|43|42|64|6)?$/.exec(num), base = m[1].replace(/o/g, '°'), f = T.figParts(m[2] ?? '');
  return base + (f.length === 2 ? `<sup>${f[0]}</sup><sub>${f[1]}</sub>` : f.length ? `<sup>${f[0]}</sup>` : ''); };
const QN = T.QUALITY_NAMES;
const fig = f => f.join('/');

// the examples the pages play
const G7 = M.STACK, CTRI = T.chord('C4', 'M');
const INV = M.positions(M.INV_TRIAD), INV_NUM = ['i', 'i6', 'i64'];             // E minor as i in E minor
const SEVPOS = M.sevPos;
const DIM43 = { bass: 'F3', q: 'ø7', inv: 2 };                                // spell: a half-diminished 4/3 chord over F
const DIM43_ROOT = T.transpose(DIM43.bass, '-d5'), DIM43_NOTES = T.chord(DIM43_ROOT, DIM43.q);   // F is the fifth: root a d5 below
const DIM43_NUM = T.analyze('C', [DIM43.bass, ...DIM43_NOTES.filter(n => T.name(n) !== T.name(DIM43.bass)).map(n => T.transpose(n, 'P8'))]);

export const PAGES = [
  {
    kicker: "Bab 3", title: "Triad dan kord ketujuh", sub: "kualiti kord, angka Rom, penyongsangan dan bes berangka",
    body: `
      <p class="lede">Kord ialah tiga atau lebih pic yang didengar serentak. Dalam muzik yang dikaji kursus ini, kord dibina dengan menimbun sepertiga, dan empat simbol menamakan mana-mana kord: akarnya, kualitinya, darjah skalanya dalam kunci, dan nota mana yang berada di bes.</p>
      <p>Rajah ini memainkan empat kord dalam C major. Setiap satu ialah timbunan pada paranada (setiap nota di atas garisan atau ruang di atas nota sebelumnya) dan sekumpulan kekunci pada papan kekunci, dengan akar berwarna merah.</p>
      ${score({ clef: 'treble', time: '4/4', notes: `${ch(M.OPEN[0].notes, 'h')} ${ch(M.OPEN[1].notes, 'h')} | ${ch(M.OPEN[2].notes, 'h')} ${ch(M.OPEN[3].notes, 'h')} | ${ch(M.OPEN[0].notes)}`, under: [...M.OPEN_PROG, 'I'], play: true, bpm: 72, label: "I, vi, IV, V7 dan I dalam C major, sebagai nota penuh dan nota separuh yang ditimbun dengan angka Rom" })}
      <p>Bab ini menamakan kord dalam tiga cara. <b>Kualiti</b> (major, minor, diminished, augmented; lima jenis kord ketujuh) menerangkan selang dalam timbunan itu. <b>Angka Rom</b> memberi darjah skala bagi akar dan, melalui huruf besar atau kecil serta simbolnya, kualiti. <b>Angka Arab</b>, daripada singkatan Baroque yang dipanggil bes berangka, menunjukkan ahli kord mana yang berada di bes.</p>
      <p>Peperiksaan meminta ketiga-tiganya, dalam notasi dan secara pendengaran: kira-kira separuh soalan aneka pilihannya ialah soalan dengar, dan soalan dikte harmoni serta bes berangka dijawab dengan angka Rom dan angka biasa.</p>`,
    cam: { target: [ST.open + 0.2, 1.4, 0], az: -4, el: 18, dist: 56 }, lit: 'progression', look: {}, scene: 'open',
    fig: "Empat kord, ditimbun dalam sepertiga",
  },
  {
    kicker: '3.1', title: "Apa itu kord", sub: "sepertiga bertimbun; akar, ketiga, kelima dan ketujuh",
    body: `
      <p class="lede"><b>Kord</b> ialah tiga atau lebih pic yang berbunyi serentak. Istilah ini juga meliputi pic yang didengar satu demi satu tetapi dikumpulkan telinga sebagai satu, selalunya <b>arpeggio</b> (kord yang dimainkan satu nota pada satu masa).</p>
      <p>Muzik Barat menggunakan dua jenis asas, kedua-duanya dibina daripada <b>sepertiga bertimbun</b>: nota pada garisan bersebelahan, atau ruang bersebelahan, pada paranada.</p>
      <ul>
        <li><b>Triad</b> mempunyai tiga pic berbeza: satu sepertiga dan satu sepertiga lagi.</li>
        <li><b>Kord ketujuh</b> mempunyai empat: satu sepertiga lagi di atas.</li>
      </ul>
      <p>Apabila ditimbun begini, setiap <b>ahli kord</b> mempunyai nama. Nota paling bawah, tempat kord dibina, ialah <b>akar</b>; di atasnya datang <b>ketiga</b>, <b>kelima</b> dan, dalam kord ketujuh, <b>ketujuh</b>, dinamakan mengikut selangnya di atas akar. Dalam rajah, ${names(G7)} dibina dari ${sh(G7[0])}: ${M.STACK_IVL.slice(1).map((iv, i) => `${M.ROLES[i + 1]} ${sh(G7[i + 1])} ialah ${iv.long} di atasnya`).join(', ')}.</p>
      ${score({ clef: 'treble', notes: `${CTRI.map(n => n + 'q').join(' ')} ${ch(CTRI, 'h')} | ${G7.map(n => n + 'q').join(' ')} ${ch(G7)}`, under: ['root', 'third', 'fifth', 'triad', 'root', 'third', 'fifth', 'seventh', "kord ketujuh"], play: true, bpm: 88, label: "Triad C major dan kord ketujuh G, masing-masing dimainkan secara arpeggio kemudian berbunyi serentak" })}
      <p>Nama ahli kekal bersama nota walau bagaimana kord itu dihamparkan atau disusun semula: ${sh(G7[0])} ialah akar kord ini dalam mana-mana oktaf dan mana-mana suara. Nota yang digandakan (huruf yang sama dua kali) tidak menambah ahli.</p>`,
    cam: { target: [ST.stack + 0.6, 1.4, 0], az: -4, el: 18, dist: 46 }, lit: 'members', look: {}, scene: 'stack',
    fig: "Akar, ketiga, kelima, ketujuh",
  },
  {
    kicker: '3.1', title: "Kualiti triad", sub: "major, minor, diminished, augmented",
    body: `
      <p class="lede">Dua sepertiga dalam sesuatu triad masing-masing boleh major (empat semiton) atau minor (tiga). Empat gabungan itu ialah empat <b>kualiti</b> triad, dan masing-masing mempunyai bunyinya sendiri.</p>
      ${tbl(['quality', 'symbol', "sepertiga bawah", "sepertiga atas", 'fifth', "pada C"], M.TRIADS.map(t => [t.name, { M: 'M', m: 'm', d: "d atau °", A: "A atau +" }[t.q], t.thirds[0].name, t.thirds[1].name, t.fifth.name, names(t.notes)]))}
      <p>Triad major dan minor berkongsi kelima sempurna dan berbeza pada ketiga: major mempunyai ketiga major di bawah, minor mempunyai ketiga minor. Triad diminished menimbun dua ketiga minor, jadi kelimanya diminished; triad augmented menimbun dua ketiga major, jadi kelimanya augmented. Rajah ini mengekalkan akar pada C dan hanya mengubah sepertiga, yang membesar dan mengecil sebagai blok di sebelah paranada.</p>
      ${score({ clef: 'treble', notes: M.TRIADS.map(t => ch(t.notes, 'h')).join(' '), under: M.TRIADS.map(t => t.name), play: true, bpm: 60, label: "Triad major, minor, diminished dan augmented pada C" })}
      <p>Secara pendengaran: major berbunyi cerah dan mantap; minor lebih suram tetapi masih mantap; diminished tegang, daripada kelimanya yang disonan; augmented tidak tenteram, seolah-olah boleh pergi ke beberapa arah.</p>
      <p>Lembaran utama menamakan triad dengan huruf akarnya dan singkatan bagi kualitinya: ${M.TRIADS.map(t => `<b>${M.leadSym('C', t.q)}</b> (C ${t.name})`).join(', ')}. Triad diminished juga ditulis C°, dan triad augmented Caug.</p>
      ${listen(M.TRIADS.map(t => ch(t.notes, 'h')).reverse().join(' '), { bpm: 60, text: "Empat yang sama, dalam susunan terbalik" })}`,
    cam: { target: [ST.quality - 1.0, 1.2, 0], az: -4, el: 16, dist: 50 }, lit: 'thirds', look: {}, scene: 'quality',
    fig: "Dua sepertiga, empat kualiti",
  },
  {
    kicker: '3.2', title: "Triad diatonik dalam kunci major", sub: "triad pada setiap darjah skala; angka Rom",
    body: `
      <p class="lede">Triad yang dibina pada setiap darjah skala sesuatu kunci, hanya menggunakan nota kunci itu, ialah triad <b>diatonik</b>. Sesuatu kunci mempunyai tujuh daripadanya, dan <b>angka Rom</b> menamakan setiap satu mengikut darjah akarnya.</p>
      <p>Huruf besar atau kecil menunjukkan kualiti: <b>huruf besar</b> untuk triad major, <b>huruf kecil</b> untuk minor; angka huruf kecil dengan ° ialah diminished, huruf besar dengan + ialah augmented. Dalam setiap kunci major coraknya sama:</p>
      ${tbl(['degree', ...M.MAJOR.map(c => deg(c.d))], [['triad', ...M.MAJOR.map(c => rn(c.num))], ['quality', ...M.MAJOR.map(c => c.q)], ["dalam D major", ...M.MAJOR.map(c => names(c.notes))]])}
      ${score({ clef: 'treble', key: M.MAJ_KEY, notes: M.MAJOR.map(c => ch(c.notes, 'h')).join(' '), under: M.MAJOR.map(c => c.num), play: true, bpm: 80, label: "Tujuh triad diatonik D major dengan angka Rom masing-masing" })}
      <p>Tiga major (I, IV, V), tiga minor (ii, iii, vi), satu diminished (vii°). Kualiti datang daripada kedudukan semiton skala, bukan daripada kunci: C major mendapat corak yang sama hanya pada kekunci putih.</p>
      <p>Kord juga dinamakan mengikut darjah skala akarnya: triad <b>tonik</b> (I), <b>supertonik</b> (ii), <b>median</b> (iii), <b>subdominan</b> (IV), <b>dominan</b> (V), <b>submedian</b> (vi) dan triad <b>nada pimpinan</b> (vii°).</p>`,
    cam: { target: [ST.major - 0.2, 1.6, 0], az: -3, el: 16, dist: 62 }, lit: 'majorTriads', look: {}, scene: 'major',
    fig: "Triad dalam D major",
  },
  {
    kicker: '3.2', title: "Triad diatonik dalam kunci minor", sub: "nada pimpinan yang dinaikkan menjadikan V major dan vii° diminished",
    body: `
      <p class="lede">Kunci minor menggunakan lebih daripada satu bentuk skala. Kord pada ${deg(5)} dan ${deg(7)} biasanya mengambil <b>nada pimpinan yang dinaikkan</b> daripada minor harmonik; yang lain datang daripada minor asli.</p>
      ${tbl(['degree', ...M.MINOR.map(c => deg(c.d))], [['triad', ...M.MINOR.map(c => rn(c.num))], ['quality', ...M.MINOR.map(c => c.q)], ["dalam D minor", ...M.MINOR.map(c => names(c.notes))]])}
      ${score({ clef: 'treble', key: M.MIN_KEY, notes: M.MINOR.map(c => ch(c.notes, 'h')).join(' '), under: M.MINOR.map(c => c.num), play: true, bpm: 80, label: "Tujuh triad diatonik D minor, dengan C sharp dalam V dan vii diminished" })}
      <p>Dalam D minor nada pimpinan ialah ${sh(M.LT_MINOR)}, ditulis sebagai aksiden kerana ia tiada dalam tanda kunci. Ia menjadikan dominan <b>major</b> (${names(T.roman(M.MIN_KEY, 'V').notes)}), jadi ia tertarik kepada tonik seperti V dalam kunci major, dan triad pada ${deg(7)} <b>diminished</b> (${names(T.roman(M.MIN_KEY, 'viio').notes)}), iaitu triad nada pimpinan.</p>
      <p>Tanpa nota yang dinaikkan, minor asli memberi <b>v</b> minor (${names(M.NATURAL_V.notes)}) dan <b>VII</b> major pada subtonik ${sh(M.SUBTONIC)} (${names(M.NATURAL_VII.notes)}). Kedua-duanya wujud, tetapi lebih jarang: v minor tiada nada pimpinan, dan VII biasanya menuju ke III.</p>
      ${listen(`${ch(M.NATURAL_V.notes, 'h')} ${ch(T.roman(M.MIN_KEY, 'i').notes, 'h')} ${ch(T.roman(M.MIN_KEY, 'V').notes, 'h')} ${ch(T.roman(M.MIN_KEY, 'i').notes, 'h')}`, { bpm: 72, text: "v–i, kemudian V–i" })}
      <p>Median kekal major (III) kerana ia biasanya menggunakan ${deg(7)} asli; dengan nota yang dinaikkan ia menjadi augmented (${names(M.III_AUG)}), yang jarang. Jadi dalam kunci minor: i, ii°, III, iv, V, VI, vii°.</p>`,
    cam: { target: [ST.minor - 0.2, 1.8, 0], az: -3, el: 16, dist: 62 }, lit: 'minorTriads', look: {}, scene: 'minor',
    fig: "Triad dalam D minor",
  },
  {
    kicker: '3.3', title: "Penyongsangan", sub: "kedudukan akar, penyongsangan pertama, penyongsangan kedua",
    body: `
      <p class="lede">Nota-nota kord boleh disusun dalam sebarang urutan dan jarak. Yang penting ialah <b>bes</b>, nota terendah: ia menentukan <b>kedudukan</b> kord.</p>
      <ul>
        <li><b>Kedudukan akar</b>: akar berada di bes.</li>
        <li><b>Penyongsangan pertama</b>: ketiga berada di bes.</li>
        <li><b>Penyongsangan kedua</b>: kelima berada di bes.</li>
      </ul>
      <p>Rajah ini menyongsangkan triad E minor dengan menaikkan nota terendahnya satu oktaf: ${INV.map((p, i) => `${p.slice().sort((a, b) => T.midi(a) - T.midi(b)).map(sh).join('–')} (${M.INV_NAMES[i]})`).join(', then ')}. Kordnya sama, E minor, setiap kali; hanya bes yang berubah.</p>
      ${score({ clef: 'treble', notes: INV.map(p => ch(p, 'h')).join(' '), under: INV_NUM, play: true, bpm: 72, label: "Triad E minor dalam kedudukan akar, penyongsangan pertama dan penyongsangan kedua" })}
      <p>Hanya bes yang dikira. Nota atas boleh dalam sebarang urutan atau oktaf, dan kord kekal dalam kedudukannya:</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: `${ch(['B4', 'E5'], 'h')} ${ch(['E4', 'B4', 'G5'], 'h')}` }] }, { clef: 'bass', voices: [{ notes: "G2h G3h" }] }], under: ['i6', 'i6'], play: true, bpm: 72, label: "E minor dengan G di bes, disuarakan dalam dua cara: kedua-duanya penyongsangan pertama" })}
      <p>Penyongsangan berbunyi lebih ringan daripada kedudukan akar, dan penyongsangan kedua paling tidak mantap. Untuk mencari kedudukan, eja kord dalam sepertiga untuk mencari akarnya, kemudian tanya ahli mana yang terendah.</p>`,
    cam: { target: [ST.inversion + 0.4, 1.6, 0], az: -4, el: 18, dist: 46 }, lit: 'inv', look: {}, scene: 'inversion',
    fig: "Satu triad, tiga bes",
  },
  {
    kicker: '3.3', title: "Bes berangka", sub: "Angka Arab: selang di atas bes",
    body: `
      <p class="lede">Komposer Baroque hanya menulis garis bes dengan nombor di bawahnya, dan pemain papan kekunci mengisi kordnya. Nombor-nombor itu, iaitu <b>angka</b>, ialah selang di atas bes, dan kita masih menggunakannya untuk melabelkan penyongsangan.</p>
      <p>Setiap angka mengira selang dari bes ke atas hingga ke ahli kord, mengikut huruf. Oktaf tidak penting: kesepuluh dikira sebagai 3, kedua belas sebagai 5 (mana-mana setara oktaf boleh digunakan). Dalam rajah, tiga nota, ${names(M.FIG_UP)}, kekal di tempatnya sementara bes bergerak, dan selangnya di atas bes menjadi angka:</p>
      ${tbl(['bass', ...M.FIG_UP.map(n => `naik ke ${sh(n)}`), 'figure', 'position'], M.FIGS.map((f, i) => [sh(f.bass), ...f.each.map(e => `${e.iv.name} → ${e.fig}`), fig(f.figs), M.INV_NAMES[i]]))}
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.FIG_BASS.map(() => ch(M.FIG_UP, 'h')).join(' ') }] }, { clef: 'bass', voices: [{ notes: M.FIG_BASS.map(b => b + 'h').join(' ') }] }], under: M.FIGS.map(f => fig(f.figs)), play: true, bpm: 66, label: "D, G dan B di atas bes G, kemudian B, kemudian D: angka 5/3, 6/3 dan 6/4" })}
      <p>Angka penuh dipendekkan kepada yang penting sahaja, ditulis selepas angka Rom:</p>
      ${tbl(['position', "angka penuh", 'written', "G major dalam G"], [["kedudukan akar", '5/3', 'none', rn('I')], ["penyongsangan pertama", '6/3', '6', rn('I6')], ["penyongsangan kedua", '6/4', '6/4', rn('I64')]])}
      <p>Jadi satu angka membawa segalanya: V<sup>6</sup> dalam C ialah triad G major (V) dengan ketiganya, B, di bes. Angka Rom dan angka biasa bersama-sama menamakan darjah skala akar, kualiti dan nota bes.</p>`,
    cam: { target: [ST.figures - 1.0, 0.8, 0], az: -3, el: 8, dist: 40 }, lit: 'figs', look: {}, scene: 'figures',
    fig: "Selang di atas bes",
  },
  {
    kicker: '3.3', title: "Merealisasikan bes berangka", sub: "aksiden dalam angka; simbol lembaran utama",
    body: `
      <p class="lede"><b>Merealisasikan</b> bes berangka bermaksud membina setiap kord yang tersirat: baca angka sebagai selang di atas setiap nota bes, dieja dalam kunci itu, dan beri kord itu angka Rom.</p>
      <p>Dua tanda mengubah nota daripada tanda kunci:</p>
      <ul>
        <li>Angka dengan <b>garis condong</b> atau <b>tambah</b> (6+) menaikkan nota itu satu semiton.</li>
        <li><b>Aksiden sahaja</b>, tanpa nombor, terpakai pada <b>ketiga</b> di atas bes: ♯ di bawah A bermaksud C♯.</li>
      </ul>
      <p>Rajah ini merealisasikan garis bes dalam D minor (satu flat) ini, kord demi kord:</p>
      ${score({ clef: 'bass', key: M.REAL_KEY, notes: M.REAL.map(c => c.bass + 'h').join(' '), under: M.REAL.map(c => c.fig === '' ? '' : c.fig), play: true, bpm: 80, label: "Bes berangka dalam D minor: D, E dengan 6 dinaikkan, F dengan 6, G, A dengan sharp, D" })}
      ${tbl(['bass', 'figure', 'means', 'chord', 'numeral'], M.REAL.map(c => [sh(c.bass), c.fig || "tiada (5/3)", c.fig === '6+' ? "3 dan 6 yang dinaikkan" : c.fig === '♯' ? "3 yang dinaikkan dan 5" : c.fig === '6' ? "3 dan 6" : "3 dan 5", names(c.pcs.map(n => n + '4')), rn(c.num)]))}
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.REAL.map(c => ch(c.up, 'h')).join(' ') }] }, { clef: 'bass', voices: [{ notes: M.REAL.map(c => c.bass + 'h').join(' ') }] }], key: M.REAL_KEY, under: M.REAL.map(c => c.num), over: M.REAL.map(c => c.sym), play: true, bpm: 80, label: "Realisasi dalam D minor: i, vii diminished 6, i6, iv, V, i, dengan simbol lembaran utama di atas" })}
      <p>Nota yang dinaikkan ialah nada pimpinan, ${sh(M.LT_MINOR)}: angka membekalkan apa yang diperlukan minor harmonik dan tiada dalam tanda kunci.</p>
      <p><b>Simbol lembaran utama</b>, dicetak di atas melodi dalam muzik popular dan jaz, menamakan kord dengan huruf akarnya dan kualitinya, tanpa merujuk kunci: Dm ialah D minor, A ialah A major. Garis condong menambah bes apabila ia bukan akar: Dm/F ialah triad D minor di atas F, kord yang sama dengan i<sup>6</sup> dalam D minor.</p>`,
    cam: { target: [ST.realize + 0.2, 0.8, 0], az: -2, el: 6, dist: 60 }, lit: 'realization', look: {}, scene: 'realize',
    fig: "Bes berangka, direalisasikan",
  },
  {
    kicker: '3.4', title: "Kualiti kord ketujuh", sub: "ketujuh major, dominan, minor, separa-diminished dan diminished penuh",
    body: `
      <p class="lede">Kord ketujuh ialah triad dengan satu sepertiga lagi di atas, iaitu ketujuh di atas akar. Kualitinya bergantung pada kedua-duanya: kualiti triad dan saiz ketujuh.</p>
      ${tbl(['name', 'symbol', 'triad', 'seventh', "pada E"], M.SEVENTHS.map(c => [c.name, `${M.SEV_ABBR[c.q]}`, QN[c.triad], c.seventh.name, names(c.notes)]))}
      <p>Nama dua huruf dibaca dengan cara yang sama: huruf pertama ialah triad, yang kedua ialah ketujuh. <b>Major-major</b> (MM7, atau M7): triad major dan ketujuh major. <b>Major-minor</b> (Mm7): triad major dan ketujuh minor, dipanggil <b>ketujuh dominan</b> apabila dibina pada ${deg(5)} dan bertindak sebagai dominan. <b>Minor-minor</b> (mm7, atau m7). <b>Separa-diminished</b> (ø7, diminished-minor): triad diminished dengan ketujuh minor. <b>Diminished penuh</b> (°7, diminished-diminished): triad diminished dengan ketujuh diminished, tiga ketiga minor bertimbun.</p>
      ${score({ clef: 'treble', notes: M.SEVENTHS.map(c => ch(c.notes, 'h')).join(' '), under: M.SEVENTHS.map(c => M.SEV_ABBR[c.q]), play: true, bpm: 60, label: "Lima kualiti kord ketujuh pada E" })}
      <p>Secara pendengaran, dengar ketujuh dahulu: ketujuh major ialah disonan yang tajam dan rapat, satu semiton di bawah oktaf, ketujuh minor lebih lembut. Kemudian dengar triad di bawahnya. Ketujuh diminished penuh, yang dibina daripada ketiga minor yang sama, paling tegang dan simetri sekali.</p>`,
    cam: { target: [ST.sevenths - 1.0, 1.0, 0], az: -4, el: 16, dist: 52 }, lit: 'thirds7', look: {}, scene: 'sevenths',
    fig: "Tiga sepertiga, lima kualiti",
  },
  {
    kicker: '3.4', title: "Kord ketujuh diatonik", sub: "ketujuh dominan; ketujuh sebagai disonan",
    body: `
      <p class="lede">Kord ketujuh pada setiap darjah skala memberi kord ketujuh diatonik sesuatu kunci. Ia dinamakan seperti triad, dengan 7 selepas angka.</p>
      ${tbl(['', ...[1, 2, 3, 4, 5, 6, 7].map(deg)], [['major', ...M.SEV_MAJOR.map(c => rn(c.num))], ['quality', ...M.SEV_MAJOR.map(c => M.SEV_ABBR[c.q])], ['minor', ...M.SEV_MINOR.map(c => rn(c.num))], ['quality', ...M.SEV_MINOR.map(c => M.SEV_ABBR[c.q])]])}
      ${score({ clef: 'treble', notes: M.SEV_MAJOR.map(c => ch(c.notes, 'h')).join(' '), under: M.SEV_MAJOR.map(c => c.num), play: true, bpm: 72, label: "Kord ketujuh diatonik C major" })}
      <p>Dalam kedua-dua kunci major dan minor (dengan nada pimpinan yang dinaikkan), kord pada ${deg(5)} ialah ketujuh major-minor: <b>ketujuh dominan</b>, V<sup>7</sup>. Ketujuh nada pimpinan ialah separa-diminished dalam kunci major (vii<sup>ø7</sup>) dan diminished penuh dalam kunci minor (vii<sup>°7</sup>). Ketujuh supertonik ialah minor dalam kunci major (ii<sup>7</sup>) dan separa-diminished dalam kunci minor (ii<sup>ø7</sup>).</p>
      <p>Ketujuh di atas akar ialah disonan, jadi ketujuh kord ialah <b>disonan kord</b>: ahli yang secara semula jadi tertarik untuk <b>beresolusi</b>, biasanya turun secara langkah. Dalam V<sup>7</sup>–I dalam C (rajah), ketujuh ${sh(M.RES_SEVENTH)} jatuh ke ${sh(T.transpose(M.RES_SEVENTH, '-m2'))} sementara nada pimpinan ${sh(M.RES_LT)} naik ke C.</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: `${ch(M.RES_FROM.up, 'h')} ${ch(M.RES_TO.up, 'h')}` }] }, { clef: 'bass', voices: [{ notes: `${M.RES_FROM.bass}h ${M.RES_TO.bass}h` }] }], under: ['V7', 'I'], play: true, bpm: 60, label: "V7 ke I dalam C major: F jatuh ke E, B naik ke C" })}`,
    cam: { target: [ST.resolve - 1.0, 0.6, 0], az: -3, el: 8, dist: 38 }, lit: 'chordal7', look: {}, scene: 'resolve',
    fig: "Ketujuh jatuh",
  },
  {
    kicker: '3.5', title: "Penyongsangan dan angka kord ketujuh", sub: '7, 6/5, 4/3, 4/2',
    body: `
      <p class="lede">Dengan empat ahli, kord ketujuh mempunyai satu kedudukan lebih daripada triad: <b>penyongsangan ketiga</b>, dengan ketujuh di bes.</p>
      ${tbl(['bass', 'position', "angka penuh", 'written', "G7 dalam C"], SEVPOS.map((p, i) => [M.ROLES[i], M.INV_NAMES[i], ['7/5/3', '6/5/3', '6/4/3', '6/4/2'][i], T.figParts(T.SEVENTH_FIGS[i]).join('/'), rn(M.SEV_INV_NUMS[i])]))}
      <p>Angka yang ditulis mengekalkan selang yang mengesan akar dan ketujuh. Dalam penyongsangan pertama, ketujuh ialah <b>5</b> di atas bes dan akar ialah <b>6</b>; dalam yang kedua, ketujuh ialah <b>3</b> dan akar ialah <b>4</b>; dalam yang ketiga, akar ialah <b>2</b> di atas bes (ketujuh itu sendiri) dan ketiga ialah <b>4</b>.</p>
      ${score({ clef: 'bass', notes: SEVPOS.map(p => ch(p, 'h')).join(' '), under: M.SEV_INV_NUMS, play: true, bpm: 66, label: "G7 dalam kedudukan akar, penyongsangan pertama, kedua dan ketiga pada paranada bes" })}
      <p>Rajah ini memutar G7 melalui empat kedudukannya, bes berwarna merah. Perhatikan kedua (F melawan G) yang muncul dalam setiap penyongsangan: ketujuh, apabila diterbalikkan, ialah kedua.</p>
      <p>Oleh sebab ketujuhnya mesti jatuh, V<sup>4</sup><sub>2</sub> (ketujuh di bes) beresolusi kepada I<sup>6</sup>, dengan bes turun langkah ke ketiga triad tonik:</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: `${ch(['B3', 'D4', 'G4'], 'h')} ${ch(['C4', 'E4', 'G4'], 'h')}` }] }, { clef: 'bass', voices: [{ notes: "F2h E2h" }] }], under: ['V42', 'I6'], play: true, bpm: 60, label: "V4/2 beresolusi kepada I6 dalam C: F di bes jatuh ke E" })}`,
    cam: { target: [ST.seventhinv + 0.6, 1.4, 0], az: -4, el: 18, dist: 46 }, lit: 'sevInv', look: {}, scene: 'seventhinv',
    fig: "G7, empat bes",
  },
  {
    kicker: '3.5', title: "Menamakan mana-mana kord", sub: "akar, kualiti, darjah skala dan bes, di atas kertas dan secara pendengaran",
    body: `
      <p class="lede">Setiap label dalam bab ini menjawab soalan yang sama: apakah akarnya, apakah kualitinya, akar berada pada darjah kunci yang mana, dan ahli mana yang berada di bes?</p>
      <p>Daripada nota kepada label:</p>
      <ol>
        <li>Susun semula nota menjadi sepertiga bertimbun (huruf berselang satu garisan atau ruang). Bahagian bawah timbunan ialah <b>akar</b>.</li>
        <li>Ukur sepertiga (dan ketujuh) untuk mendapatkan <b>kualiti</b>.</li>
        <li>Cari darjah akar dalam kunci untuk <b>angka Rom</b>, dengan huruf besar atau kecil mengikut kualiti.</li>
        <li>Lihat ahli mana yang terendah untuk <b>angka biasa</b>.</li>
      </ol>
      <p>Daripada label kepada nota, bekerja ke belakang. Ketujuh separa-diminished dalam kedudukan 4/3 di atas ${sh(DIM43.bass)}: dalam 4/3 bes ialah kelima, jadi akar ialah kelima diminished di bawah, ${sh(DIM43_ROOT)}. Timbun ${names(DIM43_NOTES)} dan letakkan ${sh(DIM43.bass)} di bawah: dalam C major ini ialah ${rn(DIM43_NUM)}.</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: `${ch(['B3', 'D4', 'A4'], 'h')} ${ch(['C4', 'E4', 'G4'], 'h')}` }] }, { clef: 'bass', voices: [{ notes: "F3h E3h" }] }], under: [DIM43_NUM, 'I6'], play: true, bpm: 60, label: "vii separa-diminished 4/3 dalam C, di atas F, bergerak ke I6" })}
      <p>Secara pendengaran, bes ialah garis yang perlu diikuti: nyanyikan nota terendah setiap kord, dan tentukan sama ada ia akar. Kemudian kualiti: major atau minor, dengan atau tanpa ketujuh. Dalam satu progresi, konteks mengecilkan pilihan: dalam kunci major, triad major ialah I, IV atau V.</p>
      ${listen(`${ch(['C3', 'E4', 'G4', 'C5'], 'h')} ${ch(['F3', 'A4', 'C5', 'D5'], 'h')} ${ch(['G3', 'B3', 'D4', 'F4'], 'h')} ${ch(['C3', 'C4', 'E4', 'G4'], 'h')}`, { bpm: 60, text: "Main: I, ii⁶₅, V⁷, I dalam C" })}`,
    cam: { target: [ST.seventhinv + 0.4, 0.2, 0.6], az: 8, el: 26, dist: 42 }, lit: 'keysSI', look: {}, scene: 'seventhinv',
    fig: "Akar, kualiti, bes",
  },
];

export const PLATES = {
  progression: { text: "Empat kord C major, masing-masing ditulis sebagai timbunan sepertiga. Kedudukan akar: akar ialah nota terendah, jadi nama setiap kord berada di bahagian bawah timbunannya.", facts: s => { const c = M.OPEN[M.openAt(s).k]; return [['chord', rn(c.num)], ['notes', names(c.notes)], ['quality', QN[c.quality]]]; } },
  keys0: { text: "Kord yang berbunyi, ditekan: akarnya merah. Sepertiga bertimbun melangkau satu huruf kekunci setiap kali: C, E, G meninggalkan D dan F.", facts: s => { const c = M.OPEN[M.openAt(s).k]; return [['keys', names(c.notes)]]; } },
  members: { text: "Ahli kord, ditimbun dalam sepertiga dari akar. Setiap satu dinamakan mengikut selangnya di atas akar, dalam apa-apa oktaf atau suara.", facts: () => M.STACK.map((n, i) => [M.ROLES[i], `${sh(n)}${i ? ` (${M.STACK_IVL[i].name})` : ''}`]) },
  keysStack: { text: "Pada papan kekunci, timbunan sepertiga menggunakan setiap huruf selang satu: G, B, D, F melangkau A, C dan E.", facts: () => [['letters', M.STACK.map(n => T.name(n)).join(' ')]] },
  triad: { text: "Satu akar, C; hanya ketiga dan kelima yang bergerak. Setiap kualiti ialah pasangan sepertiga yang berbeza.", facts: s => { const c = M.TRIADS[M.qualityAt(s).k]; return [['quality', c.name], ['notes', names(c.notes)], ["lembaran utama", M.leadSym('C', c.q)]]; } },
  thirds: { text: "Dua sepertiga triad sebagai blok, ketinggiannya ialah semiton dalam setiap satu: ketiga major ialah 4, ketiga minor 3. Bersama-sama keduanya membentuk kelima: 7 semiton untuk kelima sempurna, 6 diminished, 8 augmented.", facts: s => { const c = M.TRIADS[M.qualityAt(s).k]; return [["sepertiga bawah", `${c.thirds[0].name} (${c.thirds[0].semis})`], ["sepertiga atas", `${c.thirds[1].name} (${c.thirds[1].semis})`], ['fifth', `${c.fifth.name} (${c.fifth.semis})`]]; } },
  keysQ: { text: "Triad major dan minor berbeza satu kekunci: ketiga, berbeza satu semiton.", facts: s => [['keys', names(M.TRIADS[M.qualityAt(s).k].notes)]] },
  majorTriads: { text: "Tujuh triad D major, pada darjah 1 hingga 7, setiap nota daripada kunci. Angka huruf besar ialah major, huruf kecil minor, ° diminished.", facts: s => { const c = M.MAJOR[M.diatAt(s, 'major').k]; return [['chord', `${rn(c.num)} (${c.degree})`], ['notes', names(c.notes)], ['quality', QN[c.q]], ['pattern', M.MAJOR.map(x => rn(x.num)).join(' ')]]; } },
  keysMaj: { text: "Triad D major pada papan kekunci: F♯ dan C♯ datang daripada tanda kunci.", facts: s => [['keys', names(M.MAJOR[M.diatAt(s, 'major').k].notes)]] },
  minorTriads: { text: "Tujuh triad D minor. V dan vii° mengambil nada pimpinan yang dinaikkan, C♯ (biru), daripada minor harmonik; yang lain menggunakan minor asli.", facts: s => { const c = M.MINOR[M.diatAt(s, 'minor').k]; return [['chord', `${rn(c.num)} (${c.degree})`], ['notes', names(c.notes)], ['quality', QN[c.q]], ['pattern', M.MINOR.map(x => rn(x.num)).join(' ')]]; } },
  keysMin: { text: "D minor: B♭ daripada tanda kunci, C♯ ditambah sebagai aksiden dalam V dan vii°.", facts: s => [['keys', names(M.MINOR[M.diatAt(s, 'minor').k].notes)]] },
  inv: { text: "Triad E minor yang sama dalam tiga kedudukan. Ahli di bes, merah, menamakan kedudukan itu.", facts: s => { const a = M.inversionAt(s, 'inversion', M.INV_TRIAD); return [['position', M.INV_NAMES[a.k]], ['bass', `${sh(a.bass)} (${M.ROLES[a.k]})`], ['figure', ['5/3', '6', '6/4'][a.k]]]; } },
  keysInv: { text: "Bes, kekunci terendah yang ditekan, berwarna merah; selebihnya kord berwarna biru.", facts: s => [['keys', names(M.inversionAt(s, 'inversion', M.INV_TRIAD).now)]] },
  upper: { text: "Tiga nota triad G major yang kekal di tempatnya sementara bes berubah di bawahnya.", facts: () => [['notes', names(M.FIG_UP)]] },
  fbass: { text: "Bes mengambil setiap ahli triad G major secara bergilir: akar, ketiga, kelima.", facts: s => { const k = M.figAt(s).k; return [['bass', sh(M.FIG_BASS[k])], ['member', M.ROLES[k]]]; } },
  figs: { text: "Setiap nota atas diukur ke atas dari bes, mengikut huruf; oktaf diabaikan, jadi kesepuluh ialah 3 dan kedua belas ialah 5. Angka itu menyenaraikan apa yang tinggal.", facts: s => { const f = M.FIGS[M.figAt(s).k]; return [...f.each.map(e => [`${sh(f.bass)} naik ke ${sh(e.n)}`, `${e.iv.long} → ${e.fig}`]), ['figure', fig(f.figs)]]; } },
  fbline: { text: "Yang diberi: garis bes dalam D minor dengan angka di bawahnya. Tiada angka bermaksud kord 5/3; 6+ menaikkan keenam; ♯ sahaja menaikkan ketiga.", facts: () => M.REAL.map(c => [sh(c.bass), c.fig || '(5/3)']) },
  realization: { text: "Setiap kord dibina daripada bes dan angkanya, dalam tiga suara atas. Nota yang dinaikkan (biru) ialah nada pimpinan, C♯.", facts: s => { const c = M.REAL[M.realAt(s).k]; return [["bes, angka", `${sh(c.bass)}, ${c.fig || '5/3'}`], ['chord', names(c.pcs.map(n => n + '4'))], ['numeral', rn(c.num)], ["lembaran utama", c.sym]]; } },
  seventh: { text: "Kord ketujuh pada E: triad dan ketujuh di atas akar. Lima kualiti, satu akar.", facts: s => { const c = M.SEVENTHS[M.seventhAt(s).k]; return [['quality', `${c.name} (${M.SEV_ABBR[c.q]})`], ['notes', names(c.notes)], ['triad', QN[c.triad]], ['seventh', c.seventh.long]]; } },
  thirds7: { text: "Tiga sepertiga kord sebagai blok: major merah (4 semiton), minor biru (3). Rod di sebelahnya ialah ketujuh, 11, 10 atau 9 semiton.", facts: s => { const c = M.SEVENTHS[M.seventhAt(s).k]; return [['thirds', c.thirds.map(t => t.name).join(' + ')], ['seventh', `${c.seventh.name} (${c.seventh.semis} semiton)`]]; } },
  keysS: { text: "Lima kualiti pada kekunci: nota atas meluncur turun satu semiton setiap kali.", facts: s => [['keys', names(M.SEVENTHS[M.seventhAt(s).k].notes)]] },
  v7: { text: "V7 ke I dalam C major. Ketujuh (merah) jatuh satu langkah, nada pimpinan (biru) naik ke tonik, bes melompat dari G ke C.", facts: () => [['V7', names([M.RES_FROM.bass, ...M.RES_FROM.up])], ['I', names([M.RES_TO.bass, ...M.RES_TO.up])]] },
  chordal7: { text: "Ketujuh kord ialah disonan yang tergolong dalam kord itu. Ia dijangka beresolusi, hampir selalu turun secara langkah.", facts: () => [["ketujuh bagi V7", sh(M.RES_SEVENTH)], ["beresolusi kepada", sh(T.transpose(M.RES_SEVENTH, '-m2'))], ["selang di atas G", T.interval(M.RES_FROM.bass, M.RES_SEVENTH).long]] },
  sevInv: { text: "G7 dalam empat kedudukannya. Setiap penyongsangan menaikkan nota terendah satu oktaf; bes (merah) menamakan kedudukan dan angkanya.", facts: s => { const a = M.inversionAt(s, 'seventhinv', M.SEV_INV); return [['position', M.INV_NAMES[a.k]], ['bass', `${sh(a.bass)} (${M.ROLES[a.k]})`], ['numeral', rn(M.SEV_INV_NUMS[a.k])]]; } },
  keysSI: { text: "Kekunci bes berwarna merah: G, B, D, kemudian F, ketujuh kord itu, untuk V⁴₂.", facts: s => [['keys', names(M.inversionAt(s, 'seventhinv', M.SEV_INV).now)]] },
};
