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
    kicker: "Bab 3", title: "Triad dan akor septim", sub: "kualitas akor, angka Romawi, pembalikan, dan bas berangka",
    body: `
      <p class="lede">Akor adalah tiga nada atau lebih yang terdengar bersamaan. Dalam musik yang dipelajari mata pelajaran ini, akor dibangun dengan menumpuk terts, dan empat simbol menamai akor apa pun: prima-nya, kualitasnya, derajat tangga nadanya dalam tonalitas, dan nada mana yang ada di bas.</p>
      <p>Figur memainkan empat akor dalam C mayor. Masing-masing berupa tumpukan pada paranada (setiap not berada satu garis atau satu spasi di atas not sebelumnya) dan sekumpulan tuts pada keyboard, dengan prima berwarna merah.</p>
      ${score({ clef: 'treble', time: '4/4', notes: `${ch(M.OPEN[0].notes, 'h')} ${ch(M.OPEN[1].notes, 'h')} | ${ch(M.OPEN[2].notes, 'h')} ${ch(M.OPEN[3].notes, 'h')} | ${ch(M.OPEN[0].notes)}`, under: [...M.OPEN_PROG, 'I'], play: true, bpm: 72, label: "I, vi, IV, V7, dan I dalam C mayor, sebagai not penuh dan not setengah yang ditumpuk dengan angka Romawi" })}
      <p>Bab ini menamai akor dengan tiga cara. <b>Kualitas</b> (mayor, minor, diminuasi, augmentasi; lima jenis akor septim) menggambarkan interval dalam tumpukan. <b>Angka Romawi</b> memberi derajat tangga nada dari prima dan, lewat huruf besar-kecilnya serta simbolnya, kualitasnya. <b>Angka Arab</b>, dari singkatan Barok yang disebut bas berangka, menunjukkan anggota akor mana yang ada di bas.</p>
      <p>Ujian menanyakan ketiganya, baik dalam notasi maupun lewat pendengaran: sekitar separuh soal pilihan gandanya diperdengarkan, dan soal dikte harmoni serta bas berangka dijawab dengan angka Romawi dan angka bas.</p>`,
    cam: { target: [ST.open + 0.2, 1.4, 0], az: -4, el: 18, dist: 56 }, lit: 'progression', look: {}, scene: 'open',
    fig: "Empat akor, ditumpuk dalam terts",
  },
  {
    kicker: '3.1', title: "Apa itu akor", sub: "terts yang ditumpuk; prima, terts, kuint, dan septim",
    body: `
      <p class="lede"><b>Akor</b> adalah tiga nada atau lebih yang berbunyi bersamaan. Istilah ini juga mencakup nada yang terdengar berurutan tetapi dikelompokkan telinga sebagai satu, paling sering <b>arpeggio</b> (akor yang dimainkan satu nada demi satu nada).</p>
      <p>Musik Barat memakai dua jenis dasar, keduanya dibangun dari <b>terts yang ditumpuk</b>: not pada garis yang bersebelahan, atau spasi yang bersebelahan, pada paranada.</p>
      <ul>
        <li><b>Triad</b> memiliki tiga nada berbeda: sebuah terts dan sebuah terts lagi.</li>
        <li><b>Akor septim</b> memiliki empat: satu terts lagi di atasnya.</li>
      </ul>
      <p>Ditumpuk seperti ini, setiap <b>anggota akor</b> punya nama. Nada paling bawah, tempat akor dibangun, adalah <b>prima</b>; di atasnya ada <b>terts</b>, <b>kuint</b>, dan, pada akor septim, <b>septim</b>, yang dinamai menurut intervalnya di atas prima. Pada figur, ${names(G7)} dibangun dari ${sh(G7[0])}: ${M.STACK_IVL.slice(1).map((iv, i) => `${M.ROLES[i + 1]} ${sh(G7[i + 1])} adalah ${iv.long} di atasnya`).join(', ')}.</p>
      ${score({ clef: 'treble', notes: `${CTRI.map(n => n + 'q').join(' ')} ${ch(CTRI, 'h')} | ${G7.map(n => n + 'q').join(' ')} ${ch(G7)}`, under: ['root', 'third', 'fifth', 'triad', 'root', 'third', 'fifth', 'seventh', "akor septim"], play: true, bpm: 88, label: "Triad C mayor dan akor septim G, masing-masing diarpeggiokan lalu dibunyikan bersamaan" })}
      <p>Nama anggota tetap melekat pada nadanya, bagaimanapun akor itu disebar atau disusun ulang: ${sh(G7[0])} adalah prima akor ini di oktaf dan suara mana pun. Nada yang digandakan (huruf yang sama dua kali) tidak menambah anggota.</p>`,
    cam: { target: [ST.stack + 0.6, 1.4, 0], az: -4, el: 18, dist: 46 }, lit: 'members', look: {}, scene: 'stack',
    fig: "Prima, terts, kuint, septim",
  },
  {
    kicker: '3.1', title: "Kualitas triad", sub: "mayor, minor, diminuasi, augmentasi",
    body: `
      <p class="lede">Dua terts dalam sebuah triad masing-masing bisa mayor (empat nada setengah) atau minor (tiga). Keempat kombinasinya adalah empat <b>kualitas</b> triad, dan masing-masing punya bunyinya sendiri.</p>
      ${tbl(['quality', 'symbol', "terts bawah", "terts atas", 'fifth', "pada C"], M.TRIADS.map(t => [t.name, { M: 'M', m: 'm', d: "d atau °", A: "A atau +" }[t.q], t.thirds[0].name, t.thirds[1].name, t.fifth.name, names(t.notes)]))}
      <p>Triad mayor dan minor memiliki kuint murni yang sama dan berbeda pada terts: mayor memiliki terts mayor di bawah, minor terts minor di bawah. Triad diminuasi menumpuk dua terts minor, sehingga kuint-nya diminuasi; triad augmentasi menumpuk dua terts mayor, sehingga kuint-nya augmentasi. Figur menjaga prima tetap di C dan hanya mengubah terts, yang membesar dan mengecil sebagai balok di samping paranada.</p>
      ${score({ clef: 'treble', notes: M.TRIADS.map(t => ch(t.notes, 'h')).join(' '), under: M.TRIADS.map(t => t.name), play: true, bpm: 60, label: "Triad mayor, minor, diminuasi, dan augmentasi pada C" })}
      <p>Lewat pendengaran: mayor terdengar cerah dan stabil; minor lebih gelap tetapi tetap stabil; diminuasi tegang, karena kuint-nya disonan; augmentasi tidak tenang, seakan bisa menuju beberapa arah.</p>
      <p>Lead sheet menamai triad dengan huruf prima dan singkatan kualitasnya: ${M.TRIADS.map(t => `<b>${M.leadSym('C', t.q)}</b> (C ${t.name})`).join(', ')}. Triad diminuasi juga ditulis C°, triad augmentasi Caug.</p>
      ${listen(M.TRIADS.map(t => ch(t.notes, 'h')).reverse().join(' '), { bpm: 60, text: "Keempatnya yang sama, dalam urutan terbalik" })}`,
    cam: { target: [ST.quality - 1.0, 1.2, 0], az: -4, el: 16, dist: 50 }, lit: 'thirds', look: {}, scene: 'quality',
    fig: "Dua terts, empat kualitas",
  },
  {
    kicker: '3.2', title: "Triad diatonis dalam mayor", sub: "satu triad pada setiap derajat tangga nada; angka Romawi",
    body: `
      <p class="lede">Triad yang dibangun pada setiap derajat tangga nada sebuah tonalitas, hanya memakai nada-nada tonalitas itu, adalah triad <b>diatonis</b>. Sebuah tonalitas memiliki tujuh triad, dan <b>angka Romawi</b> menamai masing-masing menurut derajat primanya.</p>
      <p>Huruf besar-kecil menunjukkan kualitas: <b>huruf besar</b> untuk triad mayor, <b>huruf kecil</b> untuk minor; angka huruf kecil dengan ° adalah diminuasi, angka huruf besar dengan + adalah augmentasi. Pada setiap tonalitas mayor polanya sama:</p>
      ${tbl(['degree', ...M.MAJOR.map(c => deg(c.d))], [['triad', ...M.MAJOR.map(c => rn(c.num))], ['quality', ...M.MAJOR.map(c => c.q)], ["dalam D mayor", ...M.MAJOR.map(c => names(c.notes))]])}
      ${score({ clef: 'treble', key: M.MAJ_KEY, notes: M.MAJOR.map(c => ch(c.notes, 'h')).join(' '), under: M.MAJOR.map(c => c.num), play: true, bpm: 80, label: "Tujuh triad diatonis D mayor dengan angka Romawinya" })}
      <p>Tiga mayor (I, IV, V), tiga minor (ii, iii, vi), satu diminuasi (vii°). Kualitas berasal dari letak nada setengah pada tangga nada, bukan dari tonalitasnya: C mayor mendapat pola yang sama hanya dengan tuts putih.</p>
      <p>Akor juga dinamai menurut derajat tangga nada primanya: triad <b>tonika</b> (I), <b>supertonika</b> (ii), <b>mediant</b> (iii), <b>subdominan</b> (IV), <b>dominan</b> (V), <b>submediant</b> (vi), dan triad <b>nada pemimpin</b> (vii°).</p>`,
    cam: { target: [ST.major - 0.2, 1.6, 0], az: -3, el: 16, dist: 62 }, lit: 'majorTriads', look: {}, scene: 'major',
    fig: "Triad-triad D mayor",
  },
  {
    kicker: '3.2', title: "Triad diatonis dalam minor", sub: "nada pemimpin yang dinaikkan membuat V mayor dan vii° diminuasi",
    body: `
      <p class="lede">Tonalitas minor memakai lebih dari satu bentuk tangga nada. Akor pada ${deg(5)} dan ${deg(7)} biasanya memakai <b>nada pemimpin yang dinaikkan</b> dari minor harmonis; sisanya berasal dari minor natural.</p>
      ${tbl(['degree', ...M.MINOR.map(c => deg(c.d))], [['triad', ...M.MINOR.map(c => rn(c.num))], ['quality', ...M.MINOR.map(c => c.q)], ["dalam D minor", ...M.MINOR.map(c => names(c.notes))]])}
      ${score({ clef: 'treble', key: M.MIN_KEY, notes: M.MINOR.map(c => ch(c.notes, 'h')).join(' '), under: M.MINOR.map(c => c.num), play: true, bpm: 80, label: "Tujuh triad diatonis D minor, dengan C kres pada V dan vii diminuasi" })}
      <p>Dalam D minor nada pemimpinnya adalah ${sh(M.LT_MINOR)}, ditulis sebagai tanda kromatis karena tidak ada pada tanda kunci. Nada ini membuat dominan menjadi <b>mayor</b> (${names(T.roman(M.MIN_KEY, 'V').notes)}), sehingga ia tertarik ke tonika seperti V dalam mayor, dan triad pada ${deg(7)} menjadi <b>diminuasi</b> (${names(T.roman(M.MIN_KEY, 'viio').notes)}), yaitu triad nada pemimpin.</p>
      <p>Tanpa nada yang dinaikkan, minor natural memberi <b>v</b> minor (${names(M.NATURAL_V.notes)}) dan <b>VII</b> mayor pada subtonika ${sh(M.SUBTONIC)} (${names(M.NATURAL_VII.notes)}). Keduanya muncul, tetapi lebih jarang: v minor tidak punya nada pemimpin, dan VII biasanya menuju III.</p>
      ${listen(`${ch(M.NATURAL_V.notes, 'h')} ${ch(T.roman(M.MIN_KEY, 'i').notes, 'h')} ${ch(T.roman(M.MIN_KEY, 'V').notes, 'h')} ${ch(T.roman(M.MIN_KEY, 'i').notes, 'h')}`, { bpm: 72, text: "v–i, lalu V–i" })}
      <p>Mediant tetap mayor (III) karena biasanya memakai ${deg(7)} natural; dengan nada yang dinaikkan ia akan menjadi augmentasi (${names(M.III_AUG)}), yang jarang. Jadi dalam minor: i, ii°, III, iv, V, VI, vii°.</p>`,
    cam: { target: [ST.minor - 0.2, 1.8, 0], az: -3, el: 16, dist: 62 }, lit: 'minorTriads', look: {}, scene: 'minor',
    fig: "Triad-triad D minor",
  },
  {
    kicker: '3.3', title: "Pembalikan", sub: "posisi dasar, pembalikan pertama, pembalikan kedua",
    body: `
      <p class="lede">Nada-nada sebuah akor bisa disusun dalam urutan dan jarak apa pun. Yang penting adalah <b>bas</b>, nada terendah: bas menentukan <b>posisi</b> akor.</p>
      <ul>
        <li><b>Posisi dasar</b>: prima ada di bas.</li>
        <li><b>Pembalikan pertama</b>: terts ada di bas.</li>
        <li><b>Pembalikan kedua</b>: kuint ada di bas.</li>
      </ul>
      <p>Figur membalik triad E minor dengan menaikkan nada terendahnya satu oktaf: ${INV.map((p, i) => `${p.slice().sort((a, b) => T.midi(a) - T.midi(b)).map(sh).join('–')} (${M.INV_NAMES[i]})`).join(', then ')}. Akornya sama, E minor, setiap kali; hanya bas yang berubah.</p>
      ${score({ clef: 'treble', notes: INV.map(p => ch(p, 'h')).join(' '), under: INV_NUM, play: true, bpm: 72, label: "Triad E minor dalam posisi dasar, pembalikan pertama, dan pembalikan kedua" })}
      <p>Hanya bas yang dihitung. Nada-nada atas bisa dalam urutan atau oktaf apa pun, dan akor tetap pada posisinya:</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: `${ch(['B4', 'E5'], 'h')} ${ch(['E4', 'B4', 'G5'], 'h')}` }] }, { clef: 'bass', voices: [{ notes: "G2h G3h" }] }], under: ['i6', 'i6'], play: true, bpm: 72, label: "E minor dengan G di bas, disusun dalam dua cara: keduanya pembalikan pertama" })}
      <p>Pembalikan terdengar lebih ringan daripada posisi dasar, dan pembalikan kedua paling tidak stabil. Untuk menentukan posisi, eja akor dalam terts untuk menemukan primanya, lalu tanyakan anggota mana yang terendah.</p>`,
    cam: { target: [ST.inversion + 0.4, 1.6, 0], az: -4, el: 18, dist: 46 }, lit: 'inv', look: {}, scene: 'inversion',
    fig: "Satu triad, tiga bas",
  },
  {
    kicker: '3.3', title: "Bas berangka", sub: "Angka Arab: interval di atas bas",
    body: `
      <p class="lede">Komponis Barok hanya menulis garis bas dengan angka di bawahnya, dan pemain keyboard mengisi akornya. Angka-angka itu, yaitu <b>angka bas</b>, adalah interval di atas bas, dan kita masih memakainya untuk melabeli pembalikan.</p>
      <p>Setiap angka menghitung interval dari bas ke atas sampai anggota akor, menurut huruf. Oktaf tidak berpengaruh: desim dihitung 3, duodesim dihitung 5 (padanan oktaf mana pun boleh). Pada figur, tiga nada, ${names(M.FIG_UP)}, tetap di tempat sementara bas bergerak, dan interval di atasnya menjadi angka bas:</p>
      ${tbl(['bass', ...M.FIG_UP.map(n => `naik ke ${sh(n)}`), 'figure', 'position'], M.FIGS.map((f, i) => [sh(f.bass), ...f.each.map(e => `${e.iv.name} → ${e.fig}`), fig(f.figs), M.INV_NAMES[i]]))}
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.FIG_BASS.map(() => ch(M.FIG_UP, 'h')).join(' ') }] }, { clef: 'bass', voices: [{ notes: M.FIG_BASS.map(b => b + 'h').join(' ') }] }], under: M.FIGS.map(f => fig(f.figs)), play: true, bpm: 66, label: "D, G, dan B di atas bas G, lalu B, lalu D: angka bas 5/3, 6/3, dan 6/4" })}
      <p>Angka lengkap dipersingkat menjadi bagian pentingnya saja, ditulis setelah angka Romawi:</p>
      ${tbl(['position', "angka lengkap", 'written', "G mayor dalam G"], [["posisi dasar", '5/3', 'none', rn('I')], ["pembalikan pertama", '6/3', '6', rn('I6')], ["pembalikan kedua", '6/4', '6/4', rn('I64')]])}
      <p>Jadi satu angka Romawi membawa semuanya: V<sup>6</sup> dalam C adalah triad G mayor (V) dengan terts-nya, B, di bas. Angka Romawi dan angka bas bersama-sama menamai derajat tangga nada prima, kualitas, dan nada bas.</p>`,
    cam: { target: [ST.figures - 1.0, 0.8, 0], az: -3, el: 8, dist: 40 }, lit: 'figs', look: {}, scene: 'figures',
    fig: "Interval di atas bas",
  },
  {
    kicker: '3.3', title: "Merealisasikan bas berangka", sub: "tanda kromatis pada angka bas; simbol lead sheet",
    body: `
      <p class="lede">Untuk <b>merealisasikan</b> bas berangka berarti membangun setiap akor yang tersirat: baca angka sebagai interval di atas setiap nada bas, dieja menurut tonalitas, dan beri akor itu angka Romawi.</p>
      <p>Dua tanda mengubah sebuah nada dari tanda kunci:</p>
      <ul>
        <li>Angka dengan <b>garis miring</b> atau <b>tanda plus</b> (6+) menaikkan nada itu setengah nada.</li>
        <li><b>Tanda kromatis saja</b>, tanpa angka, berlaku untuk <b>terts</b> di atas bas: ♯ di bawah A berarti C♯.</li>
      </ul>
      <p>Figur merealisasikan garis bas dalam D minor (satu mol) ini, akor demi akor:</p>
      ${score({ clef: 'bass', key: M.REAL_KEY, notes: M.REAL.map(c => c.bass + 'h').join(' '), under: M.REAL.map(c => c.fig === '' ? '' : c.fig), play: true, bpm: 80, label: "Bas berangka dalam D minor: D, E dengan 6 yang dinaikkan, F dengan 6, G, A dengan kres, D" })}
      ${tbl(['bass', 'figure', 'means', 'chord', 'numeral'], M.REAL.map(c => [sh(c.bass), c.fig || "tidak ada (5/3)", c.fig === '6+' ? "interval 3 dan 6 yang dinaikkan" : c.fig === '♯' ? "interval 3 yang dinaikkan dan 5" : c.fig === '6' ? "interval 3 dan 6" : "interval 3 dan 5", names(c.pcs.map(n => n + '4')), rn(c.num)]))}
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.REAL.map(c => ch(c.up, 'h')).join(' ') }] }, { clef: 'bass', voices: [{ notes: M.REAL.map(c => c.bass + 'h').join(' ') }] }], key: M.REAL_KEY, under: M.REAL.map(c => c.num), over: M.REAL.map(c => c.sym), play: true, bpm: 80, label: "Realisasi dalam D minor: i, vii diminuasi 6, i6, iv, V, i, dengan simbol lead sheet di atasnya" })}
      <p>Nada yang dinaikkan adalah nada pemimpin, ${sh(M.LT_MINOR)}: angka bas menyediakan apa yang dibutuhkan minor harmonis dan tidak ada pada tanda kunci.</p>
      <p><b>Simbol lead sheet</b>, dicetak di atas melodi dalam musik populer dan jazz, menamai akor dengan huruf prima dan kualitasnya, tanpa mengacu pada tonalitas: Dm adalah D minor, A adalah A mayor. Garis miring menambahkan bas jika bukan prima: Dm/F adalah triad D minor di atas F, akor yang sama dengan i<sup>6</sup> dalam D minor.</p>`,
    cam: { target: [ST.realize + 0.2, 0.8, 0], az: -2, el: 6, dist: 60 }, lit: 'realization', look: {}, scene: 'realize',
    fig: "Bas berangka, direalisasikan",
  },
  {
    kicker: '3.4', title: "Kualitas akor septim", sub: "septim mayor, dominan, minor, setengah-diminuasi, dan diminuasi penuh",
    body: `
      <p class="lede">Akor septim adalah triad dengan satu terts lagi di atasnya, yaitu septim di atas prima. Kualitasnya bergantung pada keduanya: kualitas triad dan ukuran septim.</p>
      ${tbl(['name', 'symbol', 'triad', 'seventh', "pada E"], M.SEVENTHS.map(c => [c.name, `${M.SEV_ABBR[c.q]}`, QN[c.triad], c.seventh.name, names(c.notes)]))}
      <p>Nama dua huruf dibaca dengan cara yang sama: huruf pertama adalah triad, huruf kedua septim. <b>Mayor-mayor</b> (MM7, atau M7): triad mayor dan septim mayor. <b>Mayor-minor</b> (Mm7): triad mayor dan septim minor, disebut <b>septim dominan</b> bila dibangun pada ${deg(5)} dan berfungsi sebagai dominan. <b>Minor-minor</b> (mm7, atau m7). <b>Setengah-diminuasi</b> (ø7, diminuasi-minor): triad diminuasi dengan septim minor. <b>Diminuasi penuh</b> (°7, diminuasi-diminuasi): triad diminuasi dengan septim diminuasi, tiga terts minor yang ditumpuk.</p>
      ${score({ clef: 'treble', notes: M.SEVENTHS.map(c => ch(c.notes, 'h')).join(' '), under: M.SEVENTHS.map(c => M.SEV_ABBR[c.q]), play: true, bpm: 60, label: "Lima kualitas akor septim pada E" })}
      <p>Lewat pendengaran, dengarkan septim lebih dulu: septim mayor adalah disonansi tajam dan rapat, setengah nada di bawah oktaf, septim minor lebih lembut. Lalu dengarkan triad di bawahnya. Septim diminuasi penuh, yang tersusun dari terts minor yang sama, paling tegang dan paling simetris dari semuanya.</p>`,
    cam: { target: [ST.sevenths - 1.0, 1.0, 0], az: -4, el: 16, dist: 52 }, lit: 'thirds7', look: {}, scene: 'sevenths',
    fig: "Tiga terts, lima kualitas",
  },
  {
    kicker: '3.4', title: "Akor septim diatonis", sub: "septim dominan; septim sebagai disonansi",
    body: `
      <p class="lede">Akor septim pada setiap derajat tangga nada menghasilkan akor septim diatonis sebuah tonalitas. Penamaannya seperti triad, dengan angka 7 setelah angka Romawi.</p>
      ${tbl(['', ...[1, 2, 3, 4, 5, 6, 7].map(deg)], [['major', ...M.SEV_MAJOR.map(c => rn(c.num))], ['quality', ...M.SEV_MAJOR.map(c => M.SEV_ABBR[c.q])], ['minor', ...M.SEV_MINOR.map(c => rn(c.num))], ['quality', ...M.SEV_MINOR.map(c => M.SEV_ABBR[c.q])]])}
      ${score({ clef: 'treble', notes: M.SEV_MAJOR.map(c => ch(c.notes, 'h')).join(' '), under: M.SEV_MAJOR.map(c => c.num), play: true, bpm: 72, label: "Akor septim diatonis C mayor" })}
      <p>Baik dalam mayor maupun minor (dengan nada pemimpin yang dinaikkan), akor pada ${deg(5)} adalah septim mayor-minor: <b>septim dominan</b>, V<sup>7</sup>. Septim nada pemimpin adalah setengah-diminuasi dalam mayor (vii<sup>ø7</sup>) dan diminuasi penuh dalam minor (vii<sup>°7</sup>). Septim supertonika adalah minor dalam mayor (ii<sup>7</sup>) dan setengah-diminuasi dalam minor (ii<sup>ø7</sup>).</p>
      <p>Septim di atas prima adalah disonansi, sehingga septim akor adalah <b>disonansi akor</b>: anggota dengan tarikan alami untuk <b>beresolusi</b>, biasanya turun satu langkah. Pada V<sup>7</sup>–I dalam C (figur), septim ${sh(M.RES_SEVENTH)} turun ke ${sh(T.transpose(M.RES_SEVENTH, '-m2'))} sementara nada pemimpin ${sh(M.RES_LT)} naik ke C.</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: `${ch(M.RES_FROM.up, 'h')} ${ch(M.RES_TO.up, 'h')}` }] }, { clef: 'bass', voices: [{ notes: `${M.RES_FROM.bass}h ${M.RES_TO.bass}h` }] }], under: ['V7', 'I'], play: true, bpm: 60, label: "V7 ke I dalam C mayor: F turun ke E, B naik ke C" })}`,
    cam: { target: [ST.resolve - 1.0, 0.6, 0], az: -3, el: 8, dist: 38 }, lit: 'chordal7', look: {}, scene: 'resolve',
    fig: "Septim turun",
  },
  {
    kicker: '3.5', title: "Pembalikan dan angka bas akor septim", sub: '7, 6/5, 4/3, 4/2',
    body: `
      <p class="lede">Dengan empat anggota, akor septim memiliki satu posisi lebih banyak daripada triad: <b>pembalikan ketiga</b>, dengan septim di bas.</p>
      ${tbl(['bass', 'position', "angka lengkap", 'written', "G7 dalam C"], SEVPOS.map((p, i) => [M.ROLES[i], M.INV_NAMES[i], ['7/5/3', '6/5/3', '6/4/3', '6/4/2'][i], T.figParts(T.SEVENTH_FIGS[i]).join('/'), rn(M.SEV_INV_NUMS[i])]))}
      <p>Angka yang tertulis mempertahankan interval yang menentukan letak prima dan septim. Pada pembalikan pertama septim berjarak <b>5</b> di atas bas dan prima <b>6</b>; pada pembalikan kedua septim <b>3</b> dan prima <b>4</b>; pada pembalikan ketiga prima berjarak <b>2</b> di atas bas (septim itu sendiri) dan terts <b>4</b>.</p>
      ${score({ clef: 'bass', notes: SEVPOS.map(p => ch(p, 'h')).join(' '), under: M.SEV_INV_NUMS, play: true, bpm: 66, label: "G7 dalam posisi dasar, pembalikan pertama, kedua, dan ketiga pada paranada bas" })}
      <p>Figur memutar G7 melalui keempat posisinya, bas berwarna merah. Perhatikan sekunda (F terhadap G) yang muncul di setiap pembalikan: septim, bila dibalik, menjadi sekunda.</p>
      <p>Karena septimnya harus turun, V<sup>4</sup><sub>2</sub> (septim di bas) beresolusi ke I<sup>6</sup>, dengan bas turun satu langkah ke terts triad tonika:</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: `${ch(['B3', 'D4', 'G4'], 'h')} ${ch(['C4', 'E4', 'G4'], 'h')}` }] }, { clef: 'bass', voices: [{ notes: "F2h E2h" }] }], under: ['V42', 'I6'], play: true, bpm: 60, label: "V4/2 beresolusi ke I6 dalam C: F di bas turun ke E" })}`,
    cam: { target: [ST.seventhinv + 0.6, 1.4, 0], az: -4, el: 18, dist: 46 }, lit: 'sevInv', look: {}, scene: 'seventhinv',
    fig: "G7, empat bas",
  },
  {
    kicker: '3.5', title: "Menamai akor apa pun", sub: "prima, kualitas, derajat tangga nada, dan bas, di atas kertas dan lewat pendengaran",
    body: `
      <p class="lede">Setiap label dalam bab ini menjawab pertanyaan yang sama: apa primanya, apa kualitasnya, pada derajat tonalitas yang mana prima itu berada, dan anggota mana yang ada di bas?</p>
      <p>Dari nada ke label:</p>
      <ol>
        <li>Susun ulang nada menjadi terts bertumpuk (huruf berjarak satu garis atau spasi). Dasar tumpukan adalah <b>prima</b>.</li>
        <li>Ukur terts (dan septim) untuk menentukan <b>kualitas</b>.</li>
        <li>Cari derajat prima dalam tonalitas untuk <b>angka Romawi</b>, dengan huruf besar-kecil sesuai kualitas.</li>
        <li>Lihat anggota mana yang terendah untuk <b>angka bas</b>.</li>
      </ol>
      <p>Dari label ke nada, bekerjalah mundur. Akor septim setengah-diminuasi dalam posisi 4/3 di atas ${sh(DIM43.bass)}: dalam 4/3 bas adalah kuint, jadi prima berada satu kuint diminuasi di bawahnya, ${sh(DIM43_ROOT)}. Tumpuk ${names(DIM43_NOTES)} dan letakkan ${sh(DIM43.bass)} di dasar: dalam C mayor ini adalah ${rn(DIM43_NUM)}.</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: `${ch(['B3', 'D4', 'A4'], 'h')} ${ch(['C4', 'E4', 'G4'], 'h')}` }] }, { clef: 'bass', voices: [{ notes: "F3h E3h" }] }], under: [DIM43_NUM, 'I6'], play: true, bpm: 60, label: "vii setengah-diminuasi 4/3 dalam C, di atas F, bergerak ke I6" })}
      <p>Lewat pendengaran, bas adalah garis yang diikuti: nyanyikan nada terendah setiap akor, dan putuskan apakah itu prima. Lalu kualitasnya: mayor atau minor, dengan atau tanpa septim. Dalam sebuah progresi, konteks mempersempit pilihan: dalam tonalitas mayor, triad mayor adalah I, IV, atau V.</p>
      ${listen(`${ch(['C3', 'E4', 'G4', 'C5'], 'h')} ${ch(['F3', 'A4', 'C5', 'D5'], 'h')} ${ch(['G3', 'B3', 'D4', 'F4'], 'h')} ${ch(['C3', 'C4', 'E4', 'G4'], 'h')}`, { bpm: 60, text: "Mainkan: I, ii⁶₅, V⁷, I dalam C" })}`,
    cam: { target: [ST.seventhinv + 0.4, 0.2, 0.6], az: 8, el: 26, dist: 42 }, lit: 'keysSI', look: {}, scene: 'seventhinv',
    fig: "Prima, kualitas, bas",
  },
];

export const PLATES = {
  progression: { text: "Empat akor C mayor, masing-masing ditulis sebagai tumpukan terts. Posisi dasar: prima adalah nada terendah, jadi nama setiap akor ada di dasar tumpukannya.", facts: s => { const c = M.OPEN[M.openAt(s).k]; return [['chord', rn(c.num)], ['notes', names(c.notes)], ['quality', QN[c.quality]]]; } },
  keys0: { text: "Akor yang berbunyi, tutsnya ditekan: primanya merah. Terts yang ditumpuk melewati satu huruf nada setiap kali: C, E, G melewatkan D dan F.", facts: s => { const c = M.OPEN[M.openAt(s).k]; return [['keys', names(c.notes)]]; } },
  members: { text: "Anggota akor, ditumpuk dalam terts dari prima. Masing-masing dinamai menurut intervalnya di atas prima, di oktaf atau suara mana pun.", facts: () => M.STACK.map((n, i) => [M.ROLES[i], `${sh(n)}${i ? ` (${M.STACK_IVL[i].name})` : ''}`]) },
  keysStack: { text: "Pada keyboard, tumpukan terts memakai huruf selang-seling: G, B, D, F melewatkan A, C, dan E.", facts: () => [['letters', M.STACK.map(n => T.name(n)).join(' ')]] },
  triad: { text: "Satu prima, C; hanya terts dan kuint yang bergerak. Setiap kualitas adalah sepasang terts yang berbeda.", facts: s => { const c = M.TRIADS[M.qualityAt(s).k]; return [['quality', c.name], ['notes', names(c.notes)], ["lead sheet", M.leadSym('C', c.q)]]; } },
  thirds: { text: "Dua terts triad sebagai balok, tingginya adalah jumlah nada setengah di dalamnya: terts mayor 4, terts minor 3. Bersama-sama keduanya membentuk kuint: 7 nada setengah untuk kuint murni, 6 diminuasi, 8 augmentasi.", facts: s => { const c = M.TRIADS[M.qualityAt(s).k]; return [["terts bawah", `${c.thirds[0].name} (${c.thirds[0].semis})`], ["terts atas", `${c.thirds[1].name} (${c.thirds[1].semis})`], ['fifth', `${c.fifth.name} (${c.fifth.semis})`]]; } },
  keysQ: { text: "Triad mayor dan minor berbeda satu tuts: terts, yang berjarak setengah nada.", facts: s => [['keys', names(M.TRIADS[M.qualityAt(s).k].notes)]] },
  majorTriads: { text: "Tujuh triad D mayor, pada derajat 1 sampai 7, setiap nada dari tonalitasnya. Angka huruf besar adalah mayor, huruf kecil minor, ° diminuasi.", facts: s => { const c = M.MAJOR[M.diatAt(s, 'major').k]; return [['chord', `${rn(c.num)} (${c.degree})`], ['notes', names(c.notes)], ['quality', QN[c.q]], ['pattern', M.MAJOR.map(x => rn(x.num)).join(' ')]]; } },
  keysMaj: { text: "Triad D mayor pada keyboard: F♯ dan C♯ berasal dari tanda kunci.", facts: s => [['keys', names(M.MAJOR[M.diatAt(s, 'major').k].notes)]] },
  minorTriads: { text: "Tujuh triad D minor. V dan vii° memakai nada pemimpin yang dinaikkan, C♯ (biru), dari minor harmonis; sisanya memakai minor natural.", facts: s => { const c = M.MINOR[M.diatAt(s, 'minor').k]; return [['chord', `${rn(c.num)} (${c.degree})`], ['notes', names(c.notes)], ['quality', QN[c.q]], ['pattern', M.MINOR.map(x => rn(x.num)).join(' ')]]; } },
  keysMin: { text: "D minor: B♭ dari tanda kunci, C♯ ditambahkan sebagai tanda kromatis pada V dan vii°.", facts: s => [['keys', names(M.MINOR[M.diatAt(s, 'minor').k].notes)]] },
  inv: { text: "Triad E minor yang sama dalam tiga posisi. Anggota di bas, berwarna merah, menamai posisinya.", facts: s => { const a = M.inversionAt(s, 'inversion', M.INV_TRIAD); return [['position', M.INV_NAMES[a.k]], ['bass', `${sh(a.bass)} (${M.ROLES[a.k]})`], ['figure', ['5/3', '6', '6/4'][a.k]]]; } },
  keysInv: { text: "Bas, tuts terendah yang ditekan, berwarna merah; sisa akor berwarna biru.", facts: s => [['keys', names(M.inversionAt(s, 'inversion', M.INV_TRIAD).now)]] },
  upper: { text: "Tiga nada triad G mayor yang tetap di tempatnya sementara bas berubah di bawahnya.", facts: () => [['notes', names(M.FIG_UP)]] },
  fbass: { text: "Bas mengambil setiap anggota triad G mayor secara bergantian: prima, terts, kuint.", facts: s => { const k = M.figAt(s).k; return [['bass', sh(M.FIG_BASS[k])], ['member', M.ROLES[k]]]; } },
  figs: { text: "Setiap nada atas diukur dari bas ke atas, menurut huruf; oktaf dibuang, jadi desim menjadi 3 dan duodesim menjadi 5. Figur mendaftar apa yang tersisa.", facts: s => { const f = M.FIGS[M.figAt(s).k]; return [...f.each.map(e => [`${sh(f.bass)} naik ke ${sh(e.n)}`, `${e.iv.long} → ${e.fig}`]), ['figure', fig(f.figs)]]; } },
  fbline: { text: "Yang diberikan: garis bas dalam D minor dengan angka di bawahnya. Tanpa angka berarti akor 5/3; 6+ menaikkan sekta; ♯ saja menaikkan terts.", facts: () => M.REAL.map(c => [sh(c.bass), c.fig || '(5/3)']) },
  realization: { text: "Setiap akor dibangun dari bas dan angkanya, dalam tiga suara atas. Nada yang dinaikkan (biru) adalah nada pemimpin, C♯.", facts: s => { const c = M.REAL[M.realAt(s).k]; return [["bas, angka bas", `${sh(c.bass)}, ${c.fig || '5/3'}`], ['chord', names(c.pcs.map(n => n + '4'))], ['numeral', rn(c.num)], ["lead sheet", c.sym]]; } },
  seventh: { text: "Akor septim pada E: triad dan septim di atas prima. Lima kualitas, satu prima.", facts: s => { const c = M.SEVENTHS[M.seventhAt(s).k]; return [['quality', `${c.name} (${M.SEV_ABBR[c.q]})`], ['notes', names(c.notes)], ['triad', QN[c.triad]], ['seventh', c.seventh.long]]; } },
  thirds7: { text: "Tiga terts akor sebagai balok: merah mayor (4 nada setengah), biru minor (3). Batang di sampingnya adalah septim, 11, 10, atau 9 nada setengah.", facts: s => { const c = M.SEVENTHS[M.seventhAt(s).k]; return [['thirds', c.thirds.map(t => t.name).join(' + ')], ['seventh', `${c.seventh.name} (${c.seventh.semis} nada setengah)`]]; } },
  keysS: { text: "Kelima kualitas pada tuts: nada-nada atas turun setengah nada demi setengah nada.", facts: s => [['keys', names(M.SEVENTHS[M.seventhAt(s).k].notes)]] },
  v7: { text: "V7 ke I dalam C mayor. Septim (merah) turun satu langkah, nada pemimpin (biru) naik ke tonika, bas melompat dari G ke C.", facts: () => [['V7', names([M.RES_FROM.bass, ...M.RES_FROM.up])], ['I', names([M.RES_TO.bass, ...M.RES_TO.up])]] },
  chordal7: { text: "Septim akor adalah disonansi yang menjadi bagian akor. Ia diharapkan beresolusi, hampir selalu turun satu langkah.", facts: () => [["septim dari V7", sh(M.RES_SEVENTH)], ["beresolusi ke", sh(T.transpose(M.RES_SEVENTH, '-m2'))], ["interval di atas G", T.interval(M.RES_FROM.bass, M.RES_SEVENTH).long]] },
  sevInv: { text: "G7 dalam empat posisinya. Setiap pembalikan menaikkan nada terendah satu oktaf; bas (merah) menamai posisi dan angka bas.", facts: s => { const a = M.inversionAt(s, 'seventhinv', M.SEV_INV); return [['position', M.INV_NAMES[a.k]], ['bass', `${sh(a.bass)} (${M.ROLES[a.k]})`], ['numeral', rn(M.SEV_INV_NUMS[a.k])]]; } },
  keysSI: { text: "Tuts bas berwarna merah: G, B, D, lalu F, septim akor, untuk V⁴₂.", facts: s => [['keys', names(M.inversionAt(s, 'seventhinv', M.SEV_INV).now)]] },
};
