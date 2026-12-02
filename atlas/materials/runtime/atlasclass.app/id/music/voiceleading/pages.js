// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Every voicing, numeral, interval and error comes from model.js (computed with ../theory.js); every score is
// drawn by ../score.js and plays. The voice-leading rules are the CED's (PIT-4, PIT-2, PIT-3, FOR-1) and the AP scoring
// guidelines' Definitions of Common Voice-Leading Errors (DCVLE).
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';
import { tex } from '../engine/tex.js';

const { T } = M;
const deg = n => tex.inline(`\\hat{${n}}`);                          // scale degree: 1̂
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sh = n => T.show(n);
const rn = M.rnHTML;
const prog = e => e.nums.map(rn).join('–');
// a four-voice (or soprano–bass) example on a grand staff: soprano and alto on the treble staff, tenor and bass on the
// bass staff; mark(v, i) → '!' (red) or '~' (blue) for voice v's note in chord i
function satb(e, { d = 'h', mark = () => '', under = e.nums, label, bpm = 60, time, over } = {}) {
  const n = e.chords[0].length, dur = i => e.durs?.[i] ?? d, bar = i => e.bars?.includes(i) ? ' |' : '';
  const line = v => e.chords.map((c, i) => c[v] + dur(i) + mark(v, i) + bar(i)).join(' ');
  const staves = n === 4 ? [{ clef: 'treble', voices: [{ notes: line(0), stem: 'up' }, { notes: line(1), stem: 'down' }] }, { clef: 'bass', voices: [{ notes: line(2), stem: 'up' }, { notes: line(3), stem: 'down' }] }]
    : [{ clef: 'treble', voices: [{ notes: line(0) }] }, { clef: 'bass', voices: [{ notes: line(1) }] }];
  return score({ staves, key: e.key, time, under, over, play: true, bpm, label: label ?? `${prog(e).replace(/<[^>]+>/g, '')} dalam ${e.keyName}, ${n === 4 ? "empat suara" : "sopran dan bass"}` });
}
const pairMark = (e, err) => { const vs = err.voices.split('').map(v => 'SATB'.indexOf(v)); return (v, i) => vs.includes(v) ? '!' : ''; };
const tendMark = e => (v, i) => { const t = e.tend.find(x => x.v === v && (x.at === i || x.at + 1 === i)); return t ? (t.kind === 'seventh' ? '!' : '~') : ''; };
const P = M.PHRASE, CP = M.CP, [EA0, , , , EA4] = M.ERRORS_A, [, EB1, EB2] = M.ERRORS_B;
const [PAC, IAC, IAC6, PIC] = M.CAD_A, [HC, PHC, PC, DC] = M.CAD_B, [S0, S1, S2] = M.SEVENTH, [I65, I43, I42] = M.INV_A, [LT7, LT43, LTH] = M.INV_B;
const cpE = { key: M.CP_KEY, keyName: T.keyName(M.CP_KEY), chords: CP.chords, nums: CP.nums };
const motE = { key: 'C', keyName: "C mayor", chords: M.MOTIONS.flatMap(m => m.chords), nums: M.MOTIONS.flatMap(m => [m.name, '']), bars: [1, 3, 5] };
const ivText = e => e.ivs ? e.ivs.map(i => `${i.gen}`) : null;

export const PAGES = [
  {
    kicker: "Bab 4", title: "Fungsi akor, kadens, dan frasa", sub: "kontrapung dan penyambungan suara empat bagian",
    body: `
      <p class="lede">Sebuah akor dalam koral adalah empat melodi yang berbunyi bersamaan: sopran, alto, tenor, dan bass. <b>Penyambungan suara</b> (voice leading) adalah cara setiap melodi itu bergerak ke not berikutnya saat harmoni berubah.</p>
      <p>Gambar memainkan sebuah frasa dalam ${P.keyName}: ${prog(P)}. Setiap suara meluncur ke nada berikutnya dan meninggalkan notanya; batang menghubungkan not-not tiap suara menjadi garis, dan garis sopran, yaitu melodinya, berwarna biru.</p>
      ${satb(P, { label: `Frasa empat suara dalam ${P.keyName}: ${P.nums.join(', ')}` })}
      <p>Akor-akor punya tugas. ${rn('I')} adalah <b>tonika</b>, rumah; ${rn('IV')} adalah <b>predominan</b>, yang menuntun menjauh; ${rn('V')} adalah <b>dominan</b>, yang menarik kembali ke tonika. Frasa berakhir dengan V–I dalam posisi akar dan ${deg(1)} pada sopran: <b>kadens autentik sempurna</b>, cara paling kuat untuk mengakhiri.</p>
      <p>Bab ini mengikuti konvensi penulisan suara abad ke-18 (gaya koral Bach): pertama dua suara, sopran terhadap bass; lalu empat, dengan aturan jarak, penggandaan, dan cara menggerakkannya; kemudian fungsi harmonik dan kadens yang menutup frasa; dan akhirnya akor septim, yang nada kecenderungannya harus diselesaikan.</p>
      <p>Dalam ujian, keterampilan ini diuji langsung: kamu menulis empat suara dari bass berangka dan dari angka Romawi, menambahkan garis bass pada melodi, menotasikan sopran dan bass dari progresi yang kamu dengar, dan menemukan kesalahan penyambungan suara. Setiap kesalahan punya biaya yang sudah ditetapkan, dan bab ini menandai masing-masing dengan warna merah.</p>`,
    cam: { target: [ST.phrase, 2.6, 0], az: -4, el: 8, dist: 58 }, lit: 'chorale', look: {}, scene: 'phrase',
    fig: "Empat suara, satu frasa",
  },
  {
    kicker: '4.1', title: "Penyambungan suara dan gerak", sub: "paralel, searah, miring, berlawanan",
    body: `
      <p class="lede">Penyambungan suara menggambarkan bagaimana setiap suara bergerak dari satu akor ke akor berikutnya. Ia harus mengeja, menjarakkan, dan menggandakan setiap akor dengan benar, menjaga setiap garis tetap mulus, menjaga suara-suara tetap mandiri, dan menyelesaikan nada kecenderungan sesuai harapan gaya itu (septim akor turun selangkah).</p>
      <p>Antara dua suara mana pun, langkah dari satu akor ke akor berikutnya adalah salah satu dari empat jenis gerak:</p>
      <ul>
        <li><b>Paralel</b>: kedua suara bergerak ke arah yang sama dengan interval melodi yang sama.</li>
        <li><b>Searah</b>: keduanya bergerak ke arah yang sama, dengan interval berbeda.</li>
        <li><b>Miring</b>: satu suara menahan notanya sementara yang lain bergerak.</li>
        <li><b>Berlawanan</b>: suara-suara bergerak ke arah berlawanan.</li>
      </ul>
      ${satb(motE, { label: "Sopran dan bass dari C mayor: gerak paralel, searah, miring, dan berlawanan" })}
      <p>Gambar memulai masing-masing dari bunyi C mayor yang sama (${sh(M.MOTIONS[0].s[0])} di atas ${sh(M.MOTIONS[0].b[0])}, sebuah desim) dan menggerakkan kedua suara; panah menunjukkan arah tiap suara.</p>
      <p>Gerak berlawanan dan miring membuat suara-suara terdengar paling mandiri. Gerak paralel boleh dalam terts, sekste, dan desim, tetapi gerak antara suara luar harus bervariasi: jangan lebih dari tiga terts paralel atau tiga sekste paralel berturut-turut. Interval <i>sempurna</i> yang paralel, kuint dan oktaf, adalah kesalahan (4.2): kedua suara melebur menjadi satu.</p>`,
    cam: { target: [ST.motion + 0.4, 2.8, 0], az: -4, el: 8, dist: 40 }, lit: 'motion', look: {}, scene: 'motion',
    fig: "Empat jenis gerak",
  },
  {
    kicker: '4.1', title: "Kontrapung sopran–bass", sub: "dua suara luar yang baik lebih dulu",
    body: `
      <p class="lede">Sopran dan bass adalah suara yang paling baik didengar pendengar: melodi di atas, fondasi harmoni di bawah. Penulisan suara dimulai dengan pasangan suara luar yang kuat.</p>
      ${satb(cpE, { d: 'q', over: CP.ivs.map(i => `${i.gen}`), label: `Sopran dan bass dalam ${T.keyName(M.CP_KEY)}, dengan interval di atas bass pada setiap ketukan`, bpm: 72 })}
      <p>Di atas paranada adalah interval antara kedua suara pada setiap ketukan, interval majemuk yang dikurangi menjadi interval sederhana (sebuah desim dihitung sebagai 3). Konvensinya:</p>
      <ul>
        <li><b>Melodi.</b> Suara atas bergerak sebagian besar selangkah. Interval melodinya adalah sekon dan terts mayor dan minor, kuart murni, dan kuint murni: tidak ada interval augmented atau diminished, tidak ada yang lebih besar dari kuint.</li>
        <li><b>Harmoni.</b> Not melawan not, suara luar membentuk konsonan: terts, sekste, dan desim, dengan kuint dan oktaf murni sebagai variasi. Kuart terhadap bass hanya berfungsi dalam pola enam-empat (kadensial, neighboring, atau passing).</li>
        <li><b>Kemandirian.</b> Variasikan geraknya, dengan banyak gerak berlawanan. Kuint atau oktaf murni tidak boleh bergerak ke interval yang sama di antara suara yang sama, secara paralel atau berlawanan.</li>
        <li><b>Nada penuntun</b> pada sopran atau bass tidak pernah digandakan dan diselesaikan naik selangkah ke tonika.</li>
        <li><b>Nada kromatik</b> boleh dalam konteks, tetapi hindari <b>hubungan silang</b>: not tanpa perubahan (F) pada satu suara tepat sebelum bentuk yang diubah (F♯) pada suara lain.</li>
      </ul>
      <p>Pasangan ini memiliki interval ${CP.ivs.map(i => i.gen).join(', ')}, dan geraknya ${[...new Set(CP.motions)].join(', ')}. Ia berakhir dengan ${deg(2)}–${deg(1)} di atas ${deg(5)}–${deg(1)}: kadens ${CP.cad.name}.</p>`,
    cam: { target: [ST.cp + 1.5, 2.6, 0], az: -3, el: 6, dist: 84 }, lit: 'cpsop', look: {}, scene: 'cp',
    fig: "Dua suara, interval demi interval",
  },
  {
    kicker: '4.1', title: "Garis bass, harmoni tersirat, dan frasa", sub: "apa yang dikatakan garis bass tentang akor; tempat frasa berakhir",
    body: `
      <p class="lede">Garis bass, terutama di bawah sebuah melodi, menyiratkan akor utuh. Angka Romawi menamainya, dengan angka Arab untuk inversi; sebuah analisis hanya benar jika setiap not dapat dijelaskan oleh akor yang disebutkannya.</p>
      ${satb(cpE, { d: 'q', label: `Sopran dan bass yang sama, dengan harmoni yang disiratkannya`, bpm: 72 })}
      <p>Di bawah pasangan di atas, ${CP.b.map((n, i) => `${T.show(n, false)} (${rn(CP.nums[i])})`).join(', ')}: not sopran pada setiap ketukan termasuk dalam akor yang disiratkan bass. Agar progresi tersirat tetap kuat:</p>
      <ul>
        <li>Triad tonika, supertonika, subdominan, dan dominan (${rn('I')}, ${rn('ii')}, ${rn('IV')}, ${rn('V')}) sudah cukup untuk progresi yang dapat diterima.</li>
        <li>Ulangi akor dalam posisi yang sama hanya dari ketukan kuat ke ketukan lemah (frasa boleh dimulai dengan pengulangan pada ketukan lemah).</li>
        <li>Bass melompat lebih banyak daripada suara atas. Lompatan yang diperbolehkan: terts, kuart dan kuint murni, sekste, dan oktaf, serta kuint diminished menurun jika diselesaikan. Setelah lompatan oktaf, ganti arah; dua lompatan ke arah yang sama harus menguraikan triad. Seimbangkan langkah dan lompatan, naik dan turun.</li>
        <li>Not bass yang berulang dimulai pada ketukan kuat (kecuali di awal frasa, atau untuk suspensi).</li>
        <li>Ritme: dalam koral bass bergerak sebagian besar dalam not seperempat, dengan beberapa not setengah dan seperdelapan. Bass 4/4 yang hanya berisi not setengah tidak lazim.</li>
      </ul>
      <p>Musik tersusun dari <b>frasa</b>, gagasan musik yang utuh yang berakhir dengan <b>kadens</b>, titik istirahat yang memberi tanda baca pada musik. Frasa empat dan delapan birama adalah norma. Garis bass menyiratkan kadens pada setiap akhir frasa, dan yang terakhir harus berupa kadens autentik sempurna (4.3).</p>
      <p>Saat melakukan dikte harmonik, tulis sopran pada oktaf yang tepat; bass yang ditulis berbeda satu oktaf tetap diterima. Setiap not yang kamu tulis harus dapat dipertanggungjawabkan dalam angka Romawimu.</p>
      ${listen(CP.b.map(n => n + 'q').join(' '), { bpm: 72, text: "Mainkan garis bass saja" })}`,
    cam: { target: [ST.cp + 1.5, 1.6, 0], az: 3, el: 10, dist: 80 }, lit: 'cpbass', look: {}, scene: 'cp',
    fig: "Bass menyiratkan akor",
  },
  {
    kicker: '4.2', title: "Empat suara: SATB", sub: "wilayah suara, jarak, posisi rapat dan terbuka",
    body: `
      <p class="lede">Garis dinamai menurut posisinya: <b>sopran, alto, tenor, dan bass</b> (SATB), dari tinggi ke rendah. Penyelarasan koral dan latihan bass berangka ditulis dalam tekstur empat suara ini.</p>
      <p>Pada paranada besar, sopran dan alto berbagi paranada treble (tangkai sopran ke atas, alto ke bawah) dan tenor serta bass berbagi paranada bass (tenor ke atas, bass ke bawah). Setiap suara tetap dalam wilayahnya:</p>
      ${tbl(['voice', 'range'], 'SATB'.split('').map(v => [M.VOICE_NAMES[v], M.RANGES[v].map(sh).join('–')]))}
      <p>Dalam wilayah-wilayah itu, komponis bebas membagi nada akor, yang memberi akor yang sama banyak <b>penataan suara</b>. Dua aturan mengaturnya:</p>
      <ul>
        <li><b>Jarak.</b> Suara atas yang bersebelahan (sopran–alto, alto–tenor) berjarak paling jauh satu oktaf. Tenor dan bass boleh berjarak lebih jauh.</li>
        <li><b>Urutan.</b> Jaga sopran di atas alto di atas tenor di atas bass: tidak ada <b>suara bersilangan</b>.</li>
      </ul>
      <p>Pada <b>posisi rapat</b>, ketiga suara atas sedekat mungkin yang diizinkan nada akor: tidak ada nada akor yang muat di antara tetangganya. Jarak lain mana pun adalah <b>posisi terbuka</b>. Gambar menunjukkan ${rn('I')} dalam C dengan kedua cara, dengan celah antara suara atas yang bersebelahan berwarna biru.</p>
      ${satb({ key: 'C', keyName: "C mayor", chords: M.SPACING.map(e => e.chords[0]), nums: ['I', 'I'] }, { under: M.SPACING.map(e => e.name), label: "C mayor dalam posisi rapat, lalu posisi terbuka" })}`,
    cam: { target: [ST.ranges + 0.6, 2.8, 0], az: -4, el: 8, dist: 56 }, lit: 'ranges', look: {}, scene: 'ranges',
    fig: "Empat wilayah suara, dua jarak",
  },
  {
    kicker: '4.2', title: "Ejaan dan penggandaan", sub: "empat suara, tiga nada akor",
    body: `
      <p class="lede">Sebuah triad punya tiga not dan koral punya empat suara, sehingga satu anggota akor <b>digandakan</b>. Yang mana adalah soal konvensi, dan nada penuntun serta septim akor tidak pernah dipilih.</p>
      <p>Ejalah setiap akor dengan benar terlebih dahulu, beserta tanda kromatik yang diperlukan: dalam minor, ${rn('V')} dan ${rn('viio')} memerlukan nada penuntun yang dinaikkan, yang tidak diberikan oleh tanda mula. Lalu gandakan:</p>
      <ul>
        <li>Dalam triad, gandakan <b>akar</b> setiap kali penyambungan suara mengizinkan. Terts atau kuint boleh digandakan jika itu mengalir lebih baik.</li>
        <li>Selalu gandakan <b>nada non-kecenderungan</b>: jangan pernah nada penuntun, jangan pernah septim akor.</li>
        <li>Pada akor <b>enam-empat</b>, gandakan bass.</li>
        <li>Jika kuint dihilangkan dari akor septim posisi akar, gandakan akarnya.</li>
        <li>Setelah V7 posisi akar yang lengkap, tonika boleh memiliki tiga akar dan satu terts, tanpa kuint.</li>
      </ul>
      <p>Kuint (bukan terts) boleh dihilangkan dari triad posisi akar. Setiap akor inversi dieja lengkap.</p>
      ${satb({ key: 'C', keyName: "C mayor", chords: M.DOUBLING.map(e => e.chords[0]), nums: M.DOUBLING.map(e => e.nums[0]) }, { d: 'w', mark: (v, i) => M.tendency(M.DOUBLING[i], M.DOUBLING[i].chords[0][v]) ? '~' : M.DOUBLING[i].count[M.DOUBLING[i].members[v]] > 1 ? '!' : '', bpm: 50, label: "Enam akor dalam C mayor, not yang digandakan merah, nada kecenderungan biru" })}
      <p>Pada gambar, setiap suara jatuh ke wadah anggota akor yang dinyanyikannya. Wadah yang berisi dua suara (merah) adalah anggota yang digandakan; token biru adalah nada kecenderungan, selalu sendirian di wadahnya.</p>
      ${tbl(['chord', "penataan suara (S A T B)", 'members'], M.DOUBLING.map(e => [rn(e.nums[0]), e.chords[0].map(sh).join(' '), M.MEMBERS.map((m, i) => e.count[i] ? `${m}${e.count[i] > 1 ? ` ×${e.count[i]}` : ''}` : '').filter(Boolean).join(', ')]))}`,
    cam: { target: [ST.doubling + 0.6, 3.0, 0], az: -4, el: 10, dist: 52 }, lit: 'members', look: {}, scene: 'doubling',
    fig: "Suara menjadi anggota akor",
  },
  {
    kicker: '4.2', title: "Kuint dan oktaf paralel", sub: "interval sempurna tidak boleh berulang di antara suara yang sama",
    body: `
      <p class="lede">Jika dua suara membentuk kuint murni, keduanya harus bergerak ke interval selain kuint murni lagi; begitu pula untuk oktaf atau unison. Dua konsonan sempurna berturut-turut membuat suara terdengar seperti satu, dan garisnya hilang.</p>
      <p>Aturan ini mencakup tiga kasus, masing-masing adalah hubungan bernilai 0 poin dalam ujian:</p>
      <ul>
        <li><b>Kuint dan oktaf paralel</b>: interval sempurna yang sama, akor demi akor, dengan suara bergerak ke arah yang sama.</li>
        <li><b>Kuint dan oktaf dengan gerak berlawanan</b>: interval yang sama dicapai dengan bergerak ke arah berlawanan (kuint ke interval kedua belas, oktaf ke interval kelima belas).</li>
        <li>Kuint dan oktaf <b>antarketukan</b>: pada ketukan yang berurutan, meskipun ada akor di antaranya.</li>
      </ul>
      ${satb(EA0, { mark: pairMark(EA0, EA0.errors[0]), label: `${EA0.nums.join(' to ')} dengan kuint paralel antara tenor dan bass` })}
      <p>Di atas, ${prog(EA0)} memiliki tenor dan bass dalam kuint dua kali, ${EA0.chords.map(c => `${T.show(c[2])} over ${T.show(c[3])}`).join(', then ')}. Perbaikannya (terakhir pada gambar) mempertahankan nada bersama ${T.show(EA4.chords[0][0], false)} pada sopran dan menggerakkan alto serta tenor selangkah ke not terdekat akor baru, sehingga tenor tiba satu terts di atas bass alih-alih satu kuint:</p>
      ${satb(EA4, { label: `${EA4.nums.join(' to ')} tanpa paralel` })}
      <p>Tiga kebiasaan mencegah sebagian besar paralel: pertahankan nada bersama pada suara yang sama; gerakkan suara atas selangkah ke nada akor terdekat; dan gerakkan melawan (berlawanan arah dengan) bass. Kuint murni boleh bergerak ke kuint diminished, dan kuint yang ditahan tanpa kedua suara bergerak bukanlah paralel.</p>
      <p>Gambar memeriksa setiap contoh seperti kode teori memeriksa setiap penataan suara di buku ini: membandingkan setiap pasangan suara pada kedua akor. ${M.ERRORS_A.filter(e => e.errors.length).map(e => `${e.name}: ${e.errors.map(M.errText).join(', ')}`).join('; ')}.</p>`,
    cam: { target: [ST.errorsA, 3.2, 0], az: -4, el: 8, dist: 46 }, lit: 'errA', look: {}, scene: 'errorsA',
    fig: "Paralel, ditandai",
  },
  {
    kicker: '4.2', title: "Kuint tersembunyi, tumpang tindih, persilangan, dan jarak", sub: "pemeriksaan lain pada setiap hubungan",
    body: `
      <p class="lede">Beyond parallels, a handful of other errors cost points on the exam (each 1 of 2 points for the connection, unless otherwise noted).</p>
      <ul>
        <li><b>Hidden (direct) fifths and octaves.</b> The outer voices move in similar motion into a perfect fifth or octave. Acceptable when the soprano moves by step; an error when the soprano leaps.</li>
        <li><b>Unequal fifths.</b> A diminished fifth moving to a perfect fifth. Rising, it is allowed only between upper voices passing from I to I<sup>6</sup> (I–V<sup>4</sup><sub style="margin-left:-.55em">3</sub>–I<sup>6</sup>, I–vii°<sup>6</sup>–I<sup>6</sup>); falling, it is allowed between upper voices; with the bass, never. A perfect fifth may always move to a diminished one. The diminished fifth's natural resolution is inward, to a third.</li>
        <li><b>Overlapping voices.</b> A voice moves past where its neighbour just was: the lower voice above the upper voice's previous note, or the upper below the lower's.</li>
        <li><b>Crossed voices</b>, within one chord: a lower voice above a higher one.</li>
        <li><b>Spacing</b>: more than an octave between adjacent upper voices.</li>
        <li><b>Melodic leaps</b> that are augmented (an augmented second), a tritone, or larger than a fifth in an upper voice: 0 points.</li>
      </ul>
      ${satb(EB1, { mark: pairMark(EB1, EB1.errors[0]), label: `${EB1.nums.join(' to ')}: oktaf tersembunyi, sopran melompat naik ke oktaf dengan bass` })}
      <p>Above, soprano and bass rise together into an octave, ${EB1.chords.map(c => `${T.show(c[0], false)}/${T.show(c[3], false)}`).join(' to ')}, the soprano by leap: hidden octaves. Below, the alto leaps up to ${T.show(EB2.chords[1][1])}, above the note the soprano just sang (${T.show(EB2.chords[0][0])}): overlapping voices.</p>
      ${satb(EB2, { mark: pairMark(EB2, EB2.errors[0]), label: `${EB2.nums.join(' to ')}: alto bertumpang tindih dengan sopran` })}
      <p>The figure runs five examples, each with exactly one error: ${M.ERRORS_B.map(e => e.name).join(', ')}.</p>`,
    cam: { target: [ST.errorsB, 3.2, 0], az: -4, el: 8, dist: 46 }, lit: 'errB', look: {}, scene: 'errorsB',
    fig: "Kuint tersembunyi, tumpang tindih, persilangan",
  },
  {
    kicker: '4.3', title: "Progresi dan fungsi harmonik", sub: "tonika, predominan, dominan; ritme harmonik",
    body: `
      <p class="lede">Musik bersifat <b>tonal</b> bila nada-nadanya tersusun di sekitar nada pusat, tonika, dan setiap nada lain berhubungan dengannya dalam hierarki yang tetap. Inilah sistem musik Barat dari sekitar 1650 sampai 1900, <b>praktik umum</b> (common practice), dan banyak musik populer, rakyat, dan jazz sesudahnya.</p>
      <p><b>Progresi harmonik</b> adalah urutan akor di bawah suatu bagian, ditulis sebagai angka Romawi (dengan angka Arab untuk inversi). Dalam musik tonal setiap akor memiliki <b>fungsi</b>, perannya dalam progresi:</p>
      ${tbl(['function', "akor (mayor)", 'role'], [["tonika (T)", M.FN_TILES.T.map(rn).join(', '), "stabilitas, rumah"], ["predominan (PD)", M.FN_TILES.PD.map(rn).join(', '), "menuntun ke dominan"], ["dominan (D)", M.FN_TILES.D.map(rn).join(', '), "ketegangan yang diselesaikan ke tonika"]])}
      <p>Progresi paling dasar, yang menegakkan sebuah kunci, adalah <b>tonika–dominan–tonika</b>. Menambahkan predominan menghasilkan model frasa T–PD–D–T. Token pada gambar melompat melalui ${M.FN_PATH.map(rn).join('–')}.</p>
      <p>Progresi praktik umum mengikuti norma-norma ini. Menyimpang darinya, seperti V ke IV (umum dalam sebagian musik populer), disebut <b>retrogresi</b>, dan dihindari.</p>
      <p><b>Ritme harmonik</b> adalah laju pergantian akor. Di bawah, akor berganti sekali per birama, lalu dua kali di birama ketiga: ritme harmonik makin cepat menuju kadens, seperti yang sering terjadi.</p>
      ${satb(M.HR, { time: '4/4', label: `${M.HR.nums.join(', ')} dalam C mayor: satu akor per birama, lalu dua` })}`,
    cam: { target: [ST.function, 0.4, 0], az: -3, el: 8, dist: 56 }, lit: 'fnpath', look: {}, scene: 'function',
    fig: "Tonika, predominan, dominan",
  },
  {
    kicker: '4.3', title: "Kadens autentik", sub: "V ke I: sempurna dan tidak sempurna",
    body: `
      <p class="lede"><b>Kadens</b> adalah titik istirahat yang mengakhiri sebuah frasa, dibuat dengan beberapa rumus akor baku. Kadens bersifat <b>konklusif</b> (autentik sempurna, plagal) atau <b>inkonklusif</b> (setengah, autentik tidak sempurna, deceptive).</p>
      <ul>
        <li><b>Kadens autentik sempurna</b> (PAC): V (atau V7) ke I, keduanya dalam posisi akar, dengan ${deg(1)} pada sopran di akhir. Penutup yang paling kuat; kadens akhir sebuah karya harus berupa ini.</li>
        <li><b>Kadens autentik tidak sempurna</b> (IAC): juga V ke I, tetapi salah satu akor diinversi atau sopran berakhir pada ${deg(3)} atau ${deg(5)}.</li>
      </ul>
      ${satb(PAC, { mark: (v, i) => i === 1 && v === 0 ? '~' : '', label: `Kadens autentik sempurna dalam ${PAC.keyName}` })}
      ${satb(IAC, { mark: (v, i) => i === 1 && v === 0 ? '~' : '', label: `Kadens autentik tidak sempurna dalam ${IAC.keyName}, sopran berakhir pada derajat tangga nada ${IAC.sopDeg}` })}
      <p>Yang kedua berakhir dengan ${deg(IAC.sopDeg)} di atas, dan yang ketiga pada gambar, ${prog(IAC6)}, menaruh dominan dalam inversi pertama: keduanya tidak sempurna. Dengarkan seberapa kurang final bunyinya.</p>
      <p>Karya bernada minor boleh berakhir dengan tonika mayor: <b>terts Picardy</b>, terts yang dinaikkan (${T.show(PIC.chords[1][1], false)} dalam ${PIC.keyName}) mengangkat akor terakhir.</p>
      ${satb(PIC, { mark: (v, i) => i === 1 && v === 1 ? '!' : '', label: `Terts Picardy dalam ${PIC.keyName}: V ke I mayor` })}`,
    cam: { target: [ST.cadA, 3.2, 0], az: -4, el: 8, dist: 46 }, lit: 'cadA', look: {}, scene: 'cadA',
    fig: "V ke I",
  },
  {
    kicker: '4.3', title: "Kadens setengah, plagal, dan deceptive", sub: "berakhir pada V; IV ke I; V ke vi",
    body: `
      <p class="lede">Kadens lainnya berhenti sebelum tonika atau mencapainya dengan cara lain.</p>
      <ul>
        <li><b>Kadens setengah</b> (HC): frasa berakhir pada V, didekati dari akor mana pun (${rn('I')}, ${rn('IV')}, ${rn('ii6')}…). Bunyinya seperti pertanyaan.</li>
        <li><b>Kadens setengah Phrygian</b>: dalam minor, ${rn('iv6')}–${rn('V')}. Bass turun setengah laras, ${deg(6)} ke ${deg(5)}, sementara sopran naik.</li>
        <li><b>Kadens plagal</b> (PC): ${rn('IV')}–${rn('I')} (${rn('iv')}–${rn('i')} dalam minor), sering ditambahkan setelah kadens autentik sempurna: akhir “amin” dalam sebuah himne. Ia bersifat konklusif.</li>
        <li><b>Kadens deceptive</b> (DC): ${rn('V')} menuju ${rn('vi')} (${rn('VI')} dalam minor) alih-alih ${rn('I')}. Nada penuntun tetap naik ke tonika, yang di sini adalah terts dari ${rn('vi')}, sehingga terts itu digandakan; suara atas lainnya turun.</li>
      </ul>
      ${satb(HC, { mark: (v, i) => i === 1 ? '!' : '', label: `Kadens setengah dalam ${HC.keyName}` })}
      ${satb(PHC, { mark: (v, i) => v === 3 ? '~' : '', label: `Kadens setengah Phrygian dalam ${PHC.keyName}` })}
      ${satb(PC, { label: `Kadens plagal dalam ${PC.keyName}` })}
      ${satb(DC, { mark: (v, i) => i === 1 && v === 1 ? '~' : '', label: `Kadens deceptive dalam ${DC.keyName}` })}
      <p>Dari keenamnya, hanya kadens autentik sempurna dan plagal yang konklusif. Kadens menandai akhir frasa, dan cara frasa berakhir membentuk bentuk sebuah karya.</p>`,
    cam: { target: [ST.cadB, 3.2, 0], az: -4, el: 8, dist: 46 }, lit: 'cadB', look: {}, scene: 'cadB',
    fig: "Setengah, plagal, deceptive",
  },
  {
    kicker: '4.4', title: "Akor septim dalam empat suara", sub: "V7: ejaan, penggandaan, kuint yang dihilangkan",
    body: `
      <p class="lede">Akor septim memiliki empat not untuk empat suara, sehingga tidak ada yang perlu digandakan, kecuali saat kuint dihilangkan.</p>
      <ul>
        <li><b>Kuint</b> dari dominan septim posisi akar boleh dihilangkan jika membantu penyambungan suara; maka akarnya digandakan. Jangan pernah menghilangkan terts atau septim.</li>
        <li>Akor septim inversi selalu lengkap (4.5).</li>
        <li>Jangan pernah menggandakan nada kecenderungan: nada penuntun atau septim akor.</li>
      </ul>
      <p>V7 ke I dalam posisi akar memiliki imbal balik bawaan. Ketika septim turun ke ${deg(3)} dan nada penuntun naik ke ${deg(1)}, V7 yang <b>lengkap</b> menuju I yang <b>tidak lengkap</b> (tiga akar dan satu terts), dan V7 yang <b>tidak lengkap</b> (akar digandakan, tanpa kuint) menuju I yang lengkap.</p>
      ${satb(S0, { mark: tendMark(S0), label: `${S0.nums.join(', ')} dalam ${S0.keyName}: V7 tidak lengkap menuju I lengkap` })}
      ${satb(S1, { mark: tendMark(S1), label: `${S1.nums.join(', ')} dalam ${S1.keyName}: V7 lengkap menuju I tidak lengkap` })}
      <p>Dalam partitur ini dan pada gambar, septim dan resolusinya berwarna merah, sedangkan nada penuntun dan resolusinya biru. ${S0.tend.map(t => `${t.kind} ${T.show(t.from, false)} menuju ${T.show(t.to, false)}`).join('; ')}.</p>`,
    cam: { target: [ST.seventh, 3.0, 0], az: -4, el: 8, dist: 50 }, lit: 'v7', look: {}, scene: 'seventh',
    fig: "V7 ke I",
  },
  {
    kicker: '4.4', title: "Mendekati dan menyelesaikan septim", sub: "masuk dengan nada bersama atau selangkah; keluar turun selangkah",
    body: `
      <p class="lede">Septim akor adalah disonan, dan gaya ini menanganinya dengan hati-hati di kedua sisi: bagaimana suara tiba padanya, dan ke mana ia pergi berikutnya.</p>
      <ul>
        <li><b>Dekati</b> dengan nada bersama (not ditahan dari akor sebelumnya, septim yang dipersiapkan) atau selangkah. Jika keduanya tidak memungkinkan, lompatan naik dimungkinkan, atau jarang lompatan terts turun. Lompatan kuart atau lebih turun ke septim mengurangi poin.</li>
        <li><b>Selesaikan</b> dengan turun selangkah. Septim yang tidak diselesaikan, atau diselesaikan dengan cara lain, adalah hubungan bernilai 0 poin.</li>
        <li>Dua pengecualian: dalam ${rn('I')}–${rn('V43')}–${rn('I6')} septim boleh naik selangkah, dalam desim paralel dengan bass; dan septim boleh ditahan ke akor berikutnya sebelum turun (seperti dari ${rn('ii7')} ke enam-empat kadensial).</li>
      </ul>
      ${satb(S2, { mark: tendMark(S2), label: `${S2.nums.join(', ')} dalam ${S2.keyName}: septim dipersiapkan sebagai nada bersama` })}
      <p>Di atas, septim dari ${rn('V7')}, ${T.show(S2.sevenths[0].from, false)}, sudah berbunyi pada ${rn('IV')} (di ${M.VOICE_NAMES['SATB'[S2.sevenths[0].v]]}), dan turun ke ${T.show(S2.sevenths[0].to, false)}.</p>
      <p>Nada penuntun pada suara luar harus naik ke tonika. Pada suara dalam, ia boleh turun ke ${deg(5)} agar akor tonika lengkap.</p>
      ${satb(M.V43_UP, { mark: tendMark(M.V43_UP), label: `${M.V43_UP.nums.join(', ')} dalam ${M.V43_UP.keyName}: septim naik pada sopran` })}
      <p>Pengecualiannya: ${M.V43_UP.chords.map(c => T.show(c[0], false)).join('–')} pada sopran di atas ${M.V43_UP.chords.map(c => T.show(c[3], false)).join('–')} pada bass, septim naik di antara dua akor tonika.</p>`,
    cam: { target: [ST.seventh + 0.4, 3.4, 0], az: 4, el: 10, dist: 44 }, lit: 'v7', look: {}, scene: 'seventh',
    fig: "Septim turun",
  },
  {
    kicker: '4.5', title: "Dominan septim inversi", sub: "V65, V43, V42: bass yang bergerak selangkah",
    body: `
      <p class="lede">Akor septim inversi memungkinkan bass bergerak selangkah di antara akor, sehingga sering muncul dalam progresi yang lebih panjang. Penyambungan suara masuk dan keluar darinya mulus, dengan sedikit atau tanpa lompatan.</p>
      ${tbl(['figure', 'bass', "resolusi biasa"], [[rn('V65'), `terts, ${deg(7)} (nada penuntun)`, `naik ke ${deg(1)}: ${rn('I')}`], [rn('V43'), `kuint, ${deg(2)}`, `ke ${deg(1)} atau ${deg(3)}: ${rn('I')} atau ${rn('I6')}`], [rn('V42'), `septim, ${deg(4)}`, `turun ke ${deg(3)}: ${rn('I6')}`]])}
      <p>Akor septim inversi dieja lengkap, keempat notanya. Nada kecenderungannya muncul masing-masing sekali, tidak pernah digandakan, dan diselesaikan sesuai kecenderungannya: septim turun selangkah, nada penuntun naik.</p>
      ${satb(I65, { mark: tendMark(I65), label: `${I65.nums.join(', ')} dalam ${I65.keyName}` })}
      ${satb(I43, { mark: tendMark(I43), label: `${I43.nums.join(', ')} dalam ${I43.keyName}` })}
      ${satb(I42, { mark: tendMark(I42), label: `${I42.nums.join(', ')} dalam ${I42.keyName}` })}
      <p>Dalam ${rn('V42')} septim berada di bass, sehingga bass harus turun: ${T.show(I42.chords[1][3], false)} ke ${T.show(I42.chords[2][3], false)}, itulah sebabnya ${rn('V42')} menuju ${rn('I6')}. Dalam ${rn('V65')} nada penuntun berada di bass, suara luar, sehingga bass harus naik ke tonika.</p>`,
    cam: { target: [ST.invA, 3.0, 0], az: -4, el: 8, dist: 50 }, lit: 'inv', look: {}, scene: 'invA',
    fig: "Tiga inversi V7",
  },
  {
    kicker: '4.5', title: "Akor septim nada penuntun", sub: "vii°7 dan viiø7",
    body: `
      <p class="lede">Akor septim yang dibangun di atas nada penuntun memiliki dua bentuk: <b>fully diminished</b> (${rn('viio7')}) dan <b>half-diminished</b> (${rn('viiø7')}). Dalam minor, dengan nada penuntun yang dinaikkan, ia fully diminished; dalam mayor ia half-diminished (yang fully diminished dalam mayor meminjam ${tex.inline('\\flat\\hat{6}')} dari minor).</p>
      ${tbl(['key', 'chord', 'notes', 'quality'], [[LT7.keyName, rn('viio7'), T.roman(LT7.key, 'viio7').names.map(n => T.show(n + '4', false)).join(' '), T.QUALITY_NAMES[T.roman(LT7.key, 'viio7').quality]], [LTH.keyName, rn('viiø7'), T.roman(LTH.key, 'viiø7').names.map(n => T.show(n + '4', false)).join(' '), T.QUALITY_NAMES[T.roman(LTH.key, 'viiø7').quality]]])}
      <p>Ia punya dua fungsi:</p>
      <ul>
        <li><b>Dominan</b>: ia menggantikan V atau V7. Ia adalah V7 tanpa akarnya: dalam ${LT7.keyName}, ${T.roman(LT7.key, 'viio7').names.map(n => T.show(n + '4', false)).join(' ')} berbagi tiga not dengan V7 (${T.roman(LT7.key, 'V7').names.map(n => T.show(n + '4', false)).join(' ')}).</li>
        <li><b>Perpanjangan tonika</b>: di antara dua akor tonika, dalam penyambungan suara selangkah demi selangkah, seperti ${rn('i')}–${rn('viio43')}–${rn('i6')}.</li>
      </ul>
      ${satb(LT7, { mark: tendMark(LT7), label: `${LT7.nums.join(', ')} dalam ${LT7.keyName}` })}
      ${satb(LT43, { mark: tendMark(LT43), label: `${LT43.nums.join(', ')} dalam ${LT43.keyName}` })}
      <p>Selesaikan seperti dominan: akar (nada penuntun) naik ke tonika, septim turun selangkah, dan kuint diminished-nya ke dalam menjadi terts. Semua inversi dieja lengkap, nada kecenderungan tidak digandakan.</p>
      <p>Dalam ${rn('viiø7')}–${rn('I')}, perhatikan ${deg(2)} dan ${deg(6)}: jika ${deg(6)} berada satu kuint di atas ${deg(2)} dan keduanya turun, ke ${deg(5)} dan ${deg(1)}, keduanya membentuk kuint paralel. Naikkan ${deg(2)} ke ${deg(3)} sebagai gantinya.</p>
      ${satb(LTH, { mark: tendMark(LTH), label: `${LTH.nums.join(', ')} dalam ${LTH.keyName}` })}`,
    cam: { target: [ST.invB, 3.0, 0], az: -4, el: 8, dist: 50 }, lit: 'ltsev', look: {}, scene: 'invB',
    fig: "Septim nada penuntun",
  },
];

const names = e => e.chords.map(c => c.map(n => T.show(n, false)).join(' ')).join(' → ');
export const PLATES = {
  chorale: { text: `Empat suara melalui ${prog(P)} dalam ${P.keyName}. Setiap suara bergerak ke not terdekat akor berikutnya; sopran naik ${P.chords.map(c => T.show(c[0], false)).join('–')} ke tonika.`, facts: () => [['progression', P.nums.join(' – ')], ['functions', P.fns.join(' – ')], ['cadence', P.cad.name], ['errors', `${P.errors.length}`]] },
  motion: { text: "Dua suara bergerak dari satu akor ke akor berikutnya: paralel (arah sama, interval sama), searah (arah sama), miring (satu menahan), berlawanan (arah berlawanan).", facts: s => { const m = M.pick(s, 'motion', M.MOTIONS).ex; return [['motion', m.name], ['soprano', m.s.map(n => T.show(n)).join(' → ')], ['bass', m.b.map(n => T.show(n)).join(' → ')], ['intervals', m.ivs.map(i => i.long).join(' → ')]]; } },
  cpsop: { text: "Sopran: sebagian besar selangkah, beberapa lompatan terts atau kuart, berakhir 2̂–1̂.", facts: () => [['notes', CP.s.map(n => T.show(n)).join(' ')], ["interval di atas bass", CP.ivs.map(i => i.gen).join(' ')]] },
  cpbass: { text: "Garis bass: lebih banyak lompatan daripada sopran (di sini kuart), dan setiap not adalah akar atau bass dari akor yang tersirat.", facts: () => [['notes', CP.b.map(n => T.show(n)).join(' ')], ['implies', CP.nums.join(' ')], ['cadence', CP.cad.name]] },
  voicing: { text: "Akor tonika yang sama dalam posisi rapat (suara atas sedekat mungkin) dan posisi terbuka.", facts: () => M.SPACING.map(e => [e.name, e.chords[0].map(n => T.show(n)).join(' ')]) },
  ranges: { text: "Setiap suara tetap dalam wilayahnya sendiri; suara atas tetap dalam satu oktaf dari tetangganya.", facts: () => 'SATB'.split('').map(v => [M.VOICE_NAMES[v], M.RANGES[v].map(n => T.show(n)).join('–')]) },
  dchord: { text: "Akor pada paranada, anggota yang digandakan berwarna merah dan nada kecenderungan berwarna biru.", facts: s => { const e = M.pick(s, 'doubling', M.DOUBLING).ex; return [['chord', `${e.nums[0]} dalam C`], ["S A T B", e.chords[0].map(n => T.show(n)).join(' ')]]; } },
  members: { text: "Setiap suara jatuh ke wadah anggota yang dinyanyikannya. Dua dalam satu wadah berarti penggandaan; nada kecenderungan (biru) tidak pernah digandakan.", facts: s => { const e = M.pick(s, 'doubling', M.DOUBLING).ex; return [['rule', e.name], ...M.MEMBERS.map((m, i) => [m, `${e.count[i]}`]).filter(r => r[1] !== '0')]; } },
  errA: { text: "Setiap pasang suara dibandingkan pada kedua akor. Kuint atau oktaf murni yang sama dua kali, dengan suara-suara yang telah bergerak, ke arah yang sama atau berlawanan, adalah kesalahan.", facts: s => { const e = M.pick(s, 'errorsA', M.ERRORS_A).ex; return [['example', e.name], ['chords', names(e)], ['found', e.errors.map(M.errText).join('; ') || 'none']]; } },
  errB: { text: "Pemeriksaan lain: kuint dan oktaf tersembunyi pada suara luar, tumpang tindih, persilangan, jarak.", facts: s => { const e = M.pick(s, 'errorsB', M.ERRORS_B).ex; return [['example', e.name], ['chords', names(e)], ['found', e.errors.map(M.errText).join('; ')]]; } },
  fnT: { text: "Fungsi tonika: I, dan akor yang berbagi not dengannya (vi, iii). Stabilitas.", facts: () => [['chords', M.FN_TILES.T.join(', ')]] },
  fnPD: { text: "Fungsi predominan: IV dan ii, yang menuntun ke dominan.", facts: () => [['chords', M.FN_TILES.PD.join(', ')]] },
  fnD: { text: "Fungsi dominan: V, V7 dan vii°, semuanya memegang nada penuntun, yang menarik ke tonika.", facts: () => [['chords', M.FN_TILES.D.join(', ')]] },
  fnpath: { text: "Sebuah frasa melalui fungsi-fungsi: tonika, predominan, dominan, tonika. Kembali dari D ke PD (V ke IV) adalah retrogresi.", facts: s => { const f = M.fnAt(s), n = M.FN_PATH[f.k]; return [['chord', n], ['function', M.FN_NAMES[M.fnOf(n)]], ['path', M.FN_PATH.map(M.fnOf).join(' ')]]; } },
  cadA: { text: "Kadens autentik: V ke I. Sempurna bila keduanya dalam posisi akar dan sopran berakhir pada 1̂; selain itu tidak sempurna.", facts: s => { const e = M.pick(s, 'cadA', M.CAD_A).ex; return [['key', e.keyName], ['chords', e.nums.join(' – ')], ['cadence', e.name], ["sopran berakhir pada", `${e.sopDeg}̂`]]; } },
  cadB: { text: "Kadens setengah (berakhir pada V), setengah Phrygian (iv6–V dalam minor), plagal (IV–I), dan deceptive (V–vi).", facts: s => { const e = M.pick(s, 'cadB', M.CAD_B).ex; return [['key', e.keyName], ['chords', e.nums.join(' – ')], ['cadence', e.name], ['conclusive', e.cad.conclusive ? 'yes' : 'no']]; } },
  v7: { text: "Dominan septim diselesaikan: septimnya turun selangkah, nada penuntunnya naik ke tonika.", facts: s => { const e = M.pick(s, 'seventh', M.SEVENTH).ex; return [['key', e.keyName], ['chords', e.nums.join(' – ')], ...e.tend.map(t => [t.kind, `${T.show(t.from)} → ${T.show(t.to)}`])]; } },
  inv: { text: "V65, V43, dan V42: lengkap, masing-masing dengan bass bergerak selangkah.", facts: s => { const e = M.pick(s, 'invA', M.INV_A).ex; return [['key', e.keyName], ['chords', e.nums.join(' – ')], ['bass', e.chords.map(c => T.show(c[3])).join(' → ')], ...e.tend.map(t => [t.kind, `${T.show(t.from)} → ${T.show(t.to)}`])]; } },
  ltsev: { text: "Septim nada penuntun: pengganti dominan (atau perpanjangan tonika). Akar naik, septim turun.", facts: s => { const e = M.pick(s, 'invB', M.INV_B).ex; return [['key', e.keyName], ['chords', e.nums.join(' – ')], ...e.tend.map(t => [t.kind, `${T.show(t.from)} → ${T.show(t.to)}`])]; } },
};
